// Dependency-free supervised baseline. It trains real weights from data/*.jsonl.
// This is NOT MuRIL and is not a speech or concept model.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const load = split => fs.readFileSync(path.join(root, 'data', `intent_${split}.jsonl`), 'utf8')
  .trim().split(/\r?\n/).map(line => JSON.parse(line));
const train = load('train'), val = load('val'), test = load('test');
const labels = [...new Set(train.map(row => row.label))].sort();
const labelIndex = Object.fromEntries(labels.map((label, index) => [label, index]));

function features(text) {
  const clean = text.toLowerCase().replace(/[\d०-९]+(?:\.\d+)?/gu, ' <num> ');
  const words = clean.match(/[\p{L}]+|<num>/gu) || [];
  const output = new Set(words.map(word => `w:${word}`));
  for (const word of words) {
    if (word.length < 4 || word === '<num>') continue;
    const padded = `^${word}$`;
    for (let i = 0; i + 3 <= padded.length; i++) output.add(`c:${padded.slice(i, i + 3)}`);
  }
  return [...output];
}
const vocabulary = [...new Set(train.flatMap(row => features(row.text)))].sort();
const featureIndex = Object.fromEntries(vocabulary.map((feature, index) => [feature, index]));
const vector = row => features(row.text).map(feature => featureIndex[feature]).filter(index => index !== undefined);
const xTrain = train.map(vector), xVal = val.map(vector), xTest = test.map(vector);
const weights = labels.map(() => new Float64Array(vocabulary.length));
const bias = new Float64Array(labels.length);

function predictIndices(indices) {
  const scores = labels.map((_, k) => bias[k] + indices.reduce((sum, j) => sum + weights[k][j], 0));
  const peak = Math.max(...scores);
  const exp = scores.map(score => Math.exp(score - peak));
  const total = exp.reduce((a, b) => a + b, 0);
  const probabilities = exp.map(value => value / total);
  const ranked = probabilities.map((p, k) => ({ label: labels[k], probability: p }))
    .sort((a, b) => b.probability - a.probability);
  return { label: ranked[0].label, confidence: ranked[0].probability, margin: ranked[0].probability - ranked[1].probability };
}

// Deterministic SGD: fixed example order, seed-free initialization, no shuffling.
for (let epoch = 0; epoch < 35; epoch++) {
  const learningRate = 0.08 / (1 + epoch * 0.08);
  for (let i = 0; i < train.length; i++) {
    const indices = xTrain[i];
    const scores = labels.map((_, k) => bias[k] + indices.reduce((sum, j) => sum + weights[k][j], 0));
    const peak = Math.max(...scores);
    const exp = scores.map(score => Math.exp(score - peak));
    const total = exp.reduce((a, b) => a + b, 0);
    for (let k = 0; k < labels.length; k++) {
      const error = exp[k] / total - Number(k === labelIndex[train[i].label]);
      bias[k] -= learningRate * error;
      for (const j of indices) weights[k][j] -= learningRate * (error + 0.0005 * weights[k][j]);
    }
  }
}

const context = { window: {} }; context.window = context;
vm.createContext(context);
for (const file of ['src/commands.js', 'src/intent-model.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context);
}
function shippedDecision(text) {
  const parsed = context.BoloCommands.parse(text);
  if (parsed.type === 'set') return parsed.field;
  if (parsed.type !== 'unknown') return 'unknown';
  const learned = context.BoloIntent.predict(text);
  return learned.confident ? learned.label : 'unknown';
}
function metrics(rows, decisions) {
  const byLanguage = {};
  let correct = 0, unsafe = 0;
  const perLabel = {};
  labels.forEach(label => { perLabel[label] = { tp: 0, fp: 0, fn: 0 }; });
  rows.forEach((row, i) => {
    const predicted = decisions[i];
    const language = byLanguage[row.language] ||= { total: 0, correct: 0 };
    language.total++;
    if (predicted === row.label) { correct++; language.correct++; perLabel[row.label].tp++; }
    else { perLabel[row.label].fn++; perLabel[predicted].fp++; }
    if (row.label === 'unknown' && predicted !== 'unknown') unsafe++;
  });
  const f1 = Object.fromEntries(labels.map(label => {
    const { tp, fp, fn } = perLabel[label];
    return [label, 2 * tp / Math.max(1, 2 * tp + fp + fn)];
  }));
  const valid = rows.map((row, i) => ({ row, i })).filter(item => item.row.label !== 'unknown');
  return { accuracy: correct / rows.length,
    macro_f1: Object.values(f1).reduce((a, b) => a + b, 0) / labels.length,
    valid_command_recovery: valid.filter(({row,i}) => decisions[i] === row.label).length / valid.length,
    false_action_predictions_on_unknown: unsafe, per_label_f1: f1,
    by_language: Object.fromEntries(Object.entries(byLanguage).map(([key, v]) =>
      [key, { ...v, accuracy: v.correct / v.total }])) };
}

// Calibrate using validation only. Unknown commands must produce no actions.
const thresholds = [0.45, 0.55, 0.65, 0.75, 0.85, 0.95];
const choices = thresholds.map(threshold => {
  const decisions = xVal.map((indices, i) => {
    const result = predictIndices(indices);
    return result.confidence >= threshold ? result.label : 'unknown';
  });
  return { threshold, metrics: metrics(val, decisions) };
});
const acceptable = choices.filter(choice => choice.metrics.false_action_predictions_on_unknown === 0);
const selected = (acceptable.length ? acceptable : choices)
  .sort((a, b) => b.metrics.macro_f1 - a.metrics.macro_f1)[0];
const modelDecision = indices => {
  const result = predictIndices(indices);
  return result.confidence >= selected.threshold ? result.label : 'unknown';
};
const modelPredictions = xTest.map(modelDecision);
const shippedPredictions = test.map(row => shippedDecision(row.text));
const localMetrics = metrics(test, modelPredictions);
const shippedMetrics = metrics(test, shippedPredictions);
const recoveryGain = localMetrics.valid_command_recovery - shippedMetrics.valid_command_recovery;
const report = {
  model: 'local_word_character_linear_softmax',
  training_examples: train.length, validation_examples: val.length, test_examples: test.length,
  labels, vocabulary_size: vocabulary.length, selected_threshold: selected.threshold,
  validation: selected.metrics,
  test: localMetrics,
  shipped_baseline_test: shippedMetrics,
  valid_command_recovery_gain: recoveryGain,
  passes_app_gate: localMetrics.macro_f1 >= 0.85 && localMetrics.false_action_predictions_on_unknown === 0 && recoveryGain >= 0.10,
  shipped_baseline_decisions: shippedPredictions,
  local_model_decisions: modelPredictions,
  errors: test.flatMap((row, i) => modelPredictions[i] === row.label ? [] :
    [{ text: row.text, language: row.language, expected: row.label, predicted: modelPredictions[i] }]),
  limits: 'Team-authored templates with numeric variants; no student speakers or real ASR transcripts.'
};
const artifactDir = path.join(root, 'artifacts');
fs.mkdirSync(artifactDir, { recursive: true });
fs.writeFileSync(path.join(artifactDir, 'intent-local-model.json'), JSON.stringify({
  labels, vocabulary, weights: weights.map(row => [...row]), bias: [...bias], threshold: selected.threshold
}));
fs.writeFileSync(path.join(root, 'data', 'intent-local-report.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ validation: report.validation, test: report.test,
  shipped_baseline_test: report.shipped_baseline_test, selected_threshold: selected.threshold }, null, 2));

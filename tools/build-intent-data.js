// Generates reproducible, team-authored training/evaluation data.
// No learner recordings or private transcripts are included.
const fs = require('fs');
const path = require('path');
const corpus = require('./intent-corpus');

const out = path.join(__dirname, '..', 'data');
const rows = { train: [], val: [], test: [] };
const seen = new Set();

for (const [label, group] of Object.entries(corpus)) {
  if (group.train.length !== 10 || group.test.length !== 10 || group.values.length !== 3) {
    throw Error(`${label} needs ten train templates, ten test templates and three values`);
  }
  for (const split of ['train', 'test']) {
    group[split].forEach(([language, template], index) => {
      if (!['en', 'hi', 'hinglish'].includes(language) || !template.includes('{n}')) {
        throw Error(`Invalid ${label} ${split} template ${index}`);
      }
      const normalized = template.toLowerCase().replace('{n}', '#').replace(/\s+/g, ' ');
      if (seen.has(normalized)) throw Error(`Repeated phrase template: ${template}`);
      seen.add(normalized);
      const values = split === 'train' ? group.values : [group.values[index % 3]];
      const target = split === 'test' ? 'test' : [1, 5, 8].includes(index) ? 'val' : 'train';
      values.forEach(value => rows[target].push({
        text: template.replace('{n}', value), label, language,
        topic: group.topic, template_id: `${label}_${split}_${index + 1}`,
        provenance: 'team_authored_template'
      }));
    });
  }
}

fs.mkdirSync(out, { recursive: true });
for (const split of ['train', 'val', 'test']) {
  fs.writeFileSync(path.join(out, `intent_${split}.jsonl`),
    rows[split].map(row => JSON.stringify(row)).join('\n') + '\n', 'utf8');
}
const manifest = {
  created: '2026-11-29', provenance: 'Team-authored templates expanded with numeric values; no student data',
  model_task: 'One of nine setting fields or unknown; numeric extraction stays deterministic',
  counts: Object.fromEntries(Object.entries(rows).map(([key, value]) => [key, value.length])),
  warnings: [
    'Numeric variants of a template are correlated; validation and test use different templates.',
    'The test set has no independent student speakers or speech recognition errors.',
    'These results must not be described as real-world bilingual accuracy.'
  ]
};
fs.writeFileSync(path.join(out, 'intent_manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(JSON.stringify(manifest.counts));

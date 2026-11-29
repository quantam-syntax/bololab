(function (global) {
  'use strict';

  // Small supervised intent model. Examples are authored for this prototype;
  // the evaluation examples below are held out from training.
  const examples = [
    ['force', 'push the block with eight newtons'],
    ['force', 'apply seven newtons to the block'],
    ['force', 'block ko nine newton se dhakka do'],
    ['force', 'give it six newtons of push'],
    ['force', 'धक्का सात न्यूटन का लगाओ'],
    ['friction', 'make the surface roughness 0.4'],
    ['friction', 'set the roughness to 0.3'],
    ['friction', 'gharsan 0.5 kar do'],
    ['friction', 'surface ko rough 0.6 karo'],
    ['friction', 'सतह का घर्षण 0.4 रखो'],
    ['pull', 'tug the rope with twelve newtons'],
    ['pull', 'rope ko fourteen newton se kheencho'],
    ['pull', 'pull the hanging block with eleven newtons'],
    ['pull', 'tension ko thirteen newtons karo'],
    ['pull', 'रस्सी को बारह न्यूटन से खींचो'],
    ['strength', 'make the rope break at twenty newtons'],
    ['strength', 'rope capacity ko sixteen newtons karo'],
    ['strength', 'set the breaking limit to eighteen newtons'],
    ['strength', 'string ki taakat twenty newton rakho'],
    ['strength', 'रस्सी की मजबूती बीस न्यूटन करो'],
    ['mass', 'make the block weigh two kilograms'],
    ['mass', 'block ka wajan three kg karo'],
    ['mass', 'set the weight to four kg'],
    ['mass', 'hanging block ko two kilo karo'],
    ['mass', 'ब्लॉक का द्रव्यमान दो किलो करो']
  ];

  const heldOut = [
    ['force', 'push it with ten newtons'],
    ['friction', 'gharsan ko 0.4 kar do'],
    ['pull', 'tug with fifteen newtons'],
    ['strength', 'breaking limit 19 newtons'],
    ['mass', 'block weight 3 kg']
  ];

  const labels = [...new Set(examples.map(row => row[0]))];
  const anchors = {
    force: /\b(push|dhakka)\b|धक्का/u,
    friction: /\b(roughness|rough|gharsan)\b|घर्षण/u,
    pull: /\b(tug|kheencho)\b|खींच/u,
    strength: /\b(break|breaking|capacity|taakat)\b|मजबूती/u,
    mass: /\b(weight|wajan|weigh|kilo)\b|द्रव्यमान/u
  };
  const tokenize = phrase => (phrase.toLowerCase().match(/[\p{L}]+/gu) || [])
    .filter(token => token.length > 1);
  const documents = examples.map(([label, phrase]) => ({ label, tokens: [...new Set(tokenize(phrase))] }));
  const documentFrequency = new Map();
  for (const doc of documents) for (const token of doc.tokens) {
    documentFrequency.set(token, (documentFrequency.get(token) || 0) + 1);
  }
  const weight = token => Math.log(1 + documents.length / (1 + (documentFrequency.get(token) || 0)));
  const vectors = documents.map(doc => ({
    label: doc.label,
    tokens: new Set(doc.tokens),
    norm: Math.sqrt(doc.tokens.reduce((sum, token) => sum + weight(token) ** 2, 0))
  }));

  function predict(phrase) {
    const tokens = [...new Set(tokenize(phrase))].filter(token => documentFrequency.has(token));
    const norm = Math.sqrt(tokens.reduce((sum, token) => sum + weight(token) ** 2, 0));
    const scores = Object.fromEntries(labels.map(label => [label, 0]));
    if (!norm) return { label: null, score: 0, margin: 0, confident: false };
    for (const vector of vectors) {
      const dot = tokens.reduce((sum, token) => sum + (vector.tokens.has(token) ? weight(token) ** 2 : 0), 0);
      scores[vector.label] = Math.max(scores[vector.label], dot / (norm * vector.norm));
    }
    const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const score = ranked[0][1];
    const margin = score - ranked[1][1];
    const label = ranked[0][0];
    const safePhrase = phrase.toLowerCase();
    const anchored = anchors[label].test(safePhrase);
    const negated = /\b(don't|do not|never|mat)\b|मत\s/u.test(safePhrase);
    return { label, score, margin, confident: score >= 0.38 && margin >= 0.12 && anchored && !negated };
  }

  function evaluate() {
    return heldOut.map(([expected, phrase]) => ({ expected, phrase, ...predict(phrase) }));
  }

  global.BoloIntent = Object.freeze({ predict, evaluate, trainingCount: examples.length, heldOutCount: heldOut.length });
})(window);

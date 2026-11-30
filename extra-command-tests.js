(function (global) {
  'use strict';
  const parse = global.BoloExtraCommands.parse;
  const cases = [
    ['English dilution topic', 'Open dilution topic', 'string', { type: 'topic', topic: 'dilution' }],
    ['Hindi dilution topic', 'तनुकरण वाला प्रयोग', 'string', { type: 'topic', topic: 'dilution' }],
    ['English buoyancy topic', 'Open buoyancy topic', 'string', { type: 'topic', topic: 'buoyancy' }],
    ['Hindi buoyancy topic', 'उत्प्लावन वाला प्रयोग', 'string', { type: 'topic', topic: 'buoyancy' }],
    ['Stock concentration', 'Set stock concentration to 1 molar', 'dilution', { type: 'set', field: 'stock', value: 1 }],
    ['Stock volume', 'Set stock volume to 100 milliliters', 'dilution', { type: 'set', field: 'stockVolume', value: 100 }],
    ['Water addition', 'Add 400 milliliters of water', 'dilution', { type: 'set', field: 'water', value: 400 }],
    ['Hindi water addition', 'पानी २०० मिली डालो', 'dilution', { type: 'set', field: 'water', value: 200 }],
    ['Water correction', 'No, add 200 milliliters', 'dilution', { type: 'set', field: 'water', value: 200 }],
    ['Hinglish water correction', 'No, paani 200 ml karo', 'dilution', { type: 'set', field: 'water', value: 200 }],
    ['Spoken decimal', 'Set stock concentration to zero point four molar', 'dilution', { type: 'set', field: 'stock', value: 0.4 }],
    ['Object mass', 'Set object mass to 120 grams', 'buoyancy', { type: 'set', field: 'objectMass', value: 120 }],
    ['Hindi object mass', 'ब्लॉक का द्रव्यमान 120 ग्राम करो', 'buoyancy', { type: 'set', field: 'objectMass', value: 120 }],
    ['Object volume', 'Set block volume to 100 cm3', 'buoyancy', { type: 'set', field: 'volume', value: 100 }],
    ['Liquid density', 'Set liquid density to 1.2', 'buoyancy', { type: 'set', field: 'liquidDensity', value: 1.2 }],
    ['Liquid density with unit', 'Set liquid density to 1 grams per cubic centimeter', 'buoyancy', { type: 'set', field: 'liquidDensity', value: 1 }],
    ['Liquid density with cm3', 'Set liquid density to 1 g/cm3', 'buoyancy', { type: 'set', field: 'liquidDensity', value: 1 }],
    ['Hindi liquid density', 'तरल घनत्व 1.2 करो', 'buoyancy', { type: 'set', field: 'liquidDensity', value: 1.2 }],
    ['Buoyancy mass correction', 'No, mass 60 grams', 'buoyancy', { type: 'set', field: 'objectMass', value: 60 }],
    ['Run remains legacy', 'Run again and compare', 'buoyancy', { type: 'unknown' }],
    ['Legacy block mass untouched', 'Set block mass to 2 kilograms', 'string', { type: 'unknown' }],
    ['Legacy friction untouched', 'Set friction to 0.4', 'friction', { type: 'unknown' }]
  ];
  const results = cases.map(([name, utterance, topic, expected]) => {
    const actual = parse(utterance, topic);
    return { name, pass: Object.entries(expected).every(([key, value]) => actual[key] === value) };
  });
  const clarify = [
    ['Water needs amount', 'Increase water', 'dilution'],
    ['Mass needs amount', 'Increase mass', 'buoyancy'],
    ['Negative water request', "Don't add water", 'dilution'],
    ['Keep water unchanged', 'Keep water the same at 200', 'dilution'],
    ['Multiple setting values', 'Water 200 and stock volume 50', 'dilution'],
    ['Water range', 'Add 500 milliliters water', 'dilution'],
    ['Mass unit', 'Set mass to 1 kilogram', 'buoyancy'],
    ['Liquid density range', 'Set liquid density to 3', 'buoyancy'],
    ['Ambiguous density', 'Set density to 1.2', 'buoyancy']
  ];
  for (const [name, utterance, topic] of clarify) {
    results.push({ name, pass: parse(utterance, topic).type === 'clarify' });
  }
  global.BoloExtraCommandChecks = Object.freeze(results);
})(window);

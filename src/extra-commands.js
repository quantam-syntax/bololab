(function (global) {
  'use strict';

  const words = Object.freeze({
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5,
    six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
    ek: 1, do: 2, teen: 3, char: 4, paanch: 5,
    cheh: 6, saat: 7, aath: 8, nau: 9, das: 10,
    'शून्य': 0, 'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4,
    'पांच': 5, 'पाँच': 5, 'दस': 10
  });

  function oneNumber(raw) {
    let text = raw.replace(/[०-९]/g, char => String(char.charCodeAt(0) - 0x966))
      .replace(/(?:cm|सेंटीमीटर)\s*(?:\^?3|³)/giu, 'cubic centimetres');
    const values = [];
    const decimal = /\b([a-z]+|\d+)\s+(?:point|dot)\s+([a-z]+|\d+)\b/giu;
    text = text.replace(decimal, (match, left, right) => {
      const whole = Object.prototype.hasOwnProperty.call(words, left) ? words[left] : Number(left);
      const part = Object.prototype.hasOwnProperty.call(words, right) ? words[right] : Number(right);
      if (Number.isInteger(whole) && Number.isInteger(part) && part >= 0 && part <= 9) {
        values.push(Number(`${whole}.${part}`));
        return ' ';
      }
      return match;
    });
    for (const match of text.matchAll(/(^|[^\w])-?\d+(?:\.\d+)?(?=$|[^\w])/gu)) {
      const value = Number(match[0].trim());
      if (Number.isFinite(value)) values.push(value);
    }
    for (const token of text.toLowerCase().split(/[\s,;]+/u)) {
      if (Object.prototype.hasOwnProperty.call(words, token)) values.push(words[token]);
    }
    return values.length === 1 ? values[0] : null;
  }

  function parse(raw, currentTopic) {
    const text = String(raw || '').trim().toLowerCase();
    if (!text) return { type: 'unknown' };

    const dilutionTopic = /\b(?:dilution|dilute|chemistry)\b|तनुकरण|पतला\s+घोल/u.test(text);
    const buoyancyTopic = /\b(?:buoyancy|floating|floatation)\b|उत्प्लावन|तैरने\s+वाला/u.test(text);
    const topicVerb = /\b(?:open|switch|show|choose|topic|lab|experiment)\b|(?:वाला|विषय|प्रयोग)/u.test(text);
    if (dilutionTopic && buoyancyTopic) return { type: 'clarify', message: 'Choose one topic: dilution or buoyancy.' };
    if (topicVerb && dilutionTopic) return { type: 'topic', topic: 'dilution' };
    if (topicVerb && buoyancyTopic) return { type: 'topic', topic: 'buoyancy' };

    const inDilution = currentTopic === 'dilution';
    const inBuoyancy = currentTopic === 'buoyancy';
    const hasWater = /\bwater\b|\bpaani\b|पानी|जल/u.test(text);
    const hasStock = /\bstock\b|\bsolution\b|मूल\s*घोल|घोल/u.test(text);
    const hasVolume = /\bvolume\b|\bcubic\b|\bcm\s*(?:\^?3|³)\b|आयतन|घन\s*सेंटीमीटर/u.test(text);
    const hasConcentration = /\bconcentration\b|\bmolar\b|सांद्रता/u.test(text);
    const hasMass = /\bmass\b|\bweight\b|\bgrams?\b|द्रव्यमान|वजन|ग्राम/u.test(text);
    const hasObject = /\b(?:object|block)\b|वस्तु|ब्लॉक/u.test(text);
    const hasDensity = /\bdensity\b|घनत्व/u.test(text);
    const hasLiquid = /\b(?:liquid|fluid)\b|तरल/u.test(text);
    const hasAdd = /\b(?:add|pour)\b|डालो|डालें|मिलाओ/u.test(text);
    const hasMillilitres = /\b(?:ml|millilit(?:er|re)s?)\b|मिली(?:लीटर)?/u.test(text);

    const fields = [];
    if (hasStock && hasVolume) fields.push('stockVolume');
    else if ((hasStock && hasConcentration) || (inDilution && hasConcentration && !hasWater)) fields.push('stock');
    else if (inDilution && hasStock && !hasWater && !hasVolume) fields.push('stock');
    if (hasWater && !hasDensity) fields.push('water');
    else if (inDilution && hasAdd && hasMillilitres && !hasStock) fields.push('water');
    if (hasDensity && (hasLiquid || hasWater)) fields.push('liquidDensity');
    else if (inBuoyancy && hasDensity) {
      return { type: 'clarify', message: 'Do you mean liquid density? Name the liquid density and one value.' };
    }
    if ((inBuoyancy || buoyancyTopic) && hasMass && !hasDensity) fields.push('objectMass');
    if ((inBuoyancy || buoyancyTopic) && hasVolume && !hasStock && !hasMass && !hasDensity) fields.push('volume');

    const unique = [...new Set(fields)];
    if (unique.length === 0) return { type: 'unknown' };
    if (unique.length > 1) return { type: 'clarify', message: 'Please change one setting at a time.' };
    if (/^(?:please\s+)?(?:leave|keep)\b|वही\s+रखो/u.test(text)) {
      return { type: 'clarify', message: 'I left that setting unchanged. Say a new value if you want to change it.' };
    }
    if (/\b(?:don't|do not|never|not|mat)\b|मत(?:\s|$)/u.test(text)) {
      return { type: 'clarify', message: 'I heard a negative instruction, so settings were not changed. Say the value you want.' };
    }
    const field = unique[0];
    const value = oneNumber(text);
    if (value === null) return { type: 'clarify', message: `What ${field} value should I set? Say one number.` };

    if (field === 'objectMass' && /\b(?:kg|kilograms?)\b/u.test(text)) {
      return { type: 'clarify', message: 'Use grams for object mass.' };
    }
    if (field === 'water' && /\b(?:liters?|litres?)\b/u.test(text)) {
      return { type: 'clarify', message: 'Use millilitres for added water.' };
    }
    const valid = {
      stock: value > 0 && value <= 2,
      stockVolume: value > 0 && value <= 100,
      water: value >= 0 && value <= 400,
      objectMass: value >= 1 && value <= 500,
      volume: value >= 10 && value <= 500,
      liquidDensity: value >= 0.5 && value <= 2
    }[field];
    if (!valid) {
      const ranges = {
        stock: 'Stock concentration must be above 0 and at most 2 molar.',
        stockVolume: 'Stock volume must be above 0 and at most 100 millilitres.',
        water: 'Added water must be from 0 to 400 millilitres.',
        objectMass: 'Object mass must be from 1 to 500 grams.',
        volume: 'Object volume must be from 10 to 500 cubic centimetres.',
        liquidDensity: 'Liquid density must be from 0.5 to 2 grams per cubic centimetre.'
      };
      return { type: 'clarify', message: ranges[field] };
    }
    return { type: 'set', field, value };
  }

  global.BoloExtraCommands = Object.freeze({ parse, oneNumber });
})(window);

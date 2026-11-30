(function (global) {
  'use strict';
  function run() {
    const p = global.BoloExtraPhysics;
    if (!p) throw Error('Load src/extra-physics.js first');
    const results = [];
    const check = (name, pass) => results.push({ name, pass: Boolean(pass) });
    const close = (a, b) => Math.abs(a - b) < 1e-9;
    const throws = fn => { try { fn(); return false; } catch { return true; } };

    const a = p.simulateDilution(p.DILUTION_DEFAULTS);
    const b = p.simulateDilution({ ...p.DILUTION_DEFAULTS, water: 400 });
    check('No water gives 1.00 M', close(a.concentration, 1) && close(a.dilutionFactor, 1));
    check('400 mL water gives 0.20 M in 500 mL', close(b.concentration, 0.2) && close(b.totalVolume, 500));
    check('Dilution comparison is 0.80 M lower', close(p.compareDilution(a, b).concentrationDifference, -0.8));
    check('Saved Run A settings stay unchanged', a.settings.water === 0 && Object.isFrozen(a.settings));
    check('Dilution midpoint uses same formula', close(p.dilutionState(b, 0.5).concentration, 1 / 3));
    check('Dilution endpoint equals run result', close(p.dilutionState(b, 1).concentration, b.concentration));
    check('2 M and equal volumes give 1 M', close(p.simulateDilution({ stock: 2, stockVolume: 50, water: 50 }).concentration, 1));
    check('Invalid dilution settings are rejected', throws(() => p.simulateDilution({ stock: 1, stockVolume: 100, water: NaN })) && throws(() => p.simulateDilution({ stock: 0, stockVolume: 100, water: 0 })) && throws(() => p.simulateDilution({ stock: 1, stockVolume: 100, water: 401 })));

    const float = p.simulateBuoyancy(p.BUOYANCY_DEFAULTS);
    const sink = p.simulateBuoyancy({ ...p.BUOYANCY_DEFAULTS, mass: 120 });
    check('60 g block in water floats 60 percent submerged', float.behavior === 'floats' && close(float.submergedFraction, 0.6));
    check('120 g block in water sinks', sink.behavior === 'sinks' && close(sink.submergedFraction, 1));
    check('Weight and maximum buoyant force use newtons', close(float.weight, 0.588) && close(float.maxBuoyantForce, 0.98));
    check('Buoyancy comparison uses saved results', close(p.compareBuoyancy(float, sink).submergedFractionDifference, 0.4) && p.compareBuoyancy(float, sink).behaviorChanged);
    check('Buoyancy animation ends at calculated fraction', close(p.buoyancyState(float, 1).submergedFraction, float.submergedFraction) && close(p.buoyancyState(sink, 1).depthFraction, 1));
    check('Equal densities are neutral', p.simulateBuoyancy({ mass: 100, volume: 100, liquidDensity: 1 }).behavior === 'neutral');
    check('Saved buoyancy settings remain frozen', Object.isFrozen(float.settings) && float.settings.mass === 60);
    check('Invalid buoyancy settings are rejected', throws(() => p.simulateBuoyancy({ mass: 0, volume: 100, liquidDensity: 1 })) && throws(() => p.simulateBuoyancy({ mass: 60, volume: 0, liquidDensity: 1 })) && throws(() => p.simulateBuoyancy({ mass: 60, volume: 100, liquidDensity: Infinity })));
    return results;
  }
  global.BoloExtraPhysicsChecks = Object.freeze({ run });
})(window);

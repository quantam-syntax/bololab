(function (global) {
  'use strict';

  // Dilution assumes additive volumes and instantaneous, uniform mixing.
  const DILUTION_DEFAULTS = Object.freeze({ stock: 1, stockVolume: 100, water: 0 });
  // Buoyancy is an equilibrium model for a uniform block in a still liquid.
  // Mass is in g, volume in cm^3 and density in g/cm^3.
  const BUOYANCY_DEFAULTS = Object.freeze({ mass: 60, volume: 100, liquidDensity: 1 });
  const GRAVITY = 9.8;

  function simulateDilution(settings) {
    const s = { ...settings };
    if (!Number.isFinite(s.stock) || s.stock <= 0 || s.stock > 2 ||
        !Number.isFinite(s.stockVolume) || s.stockVolume <= 0 || s.stockVolume > 100 ||
        !Number.isFinite(s.water) || s.water < 0 || s.water > 400 ||
        s.stockVolume + s.water > 500) {
      throw Error('Invalid dilution settings');
    }
    const totalVolume = s.stockVolume + s.water;
    const concentration = s.stock * s.stockVolume / totalVolume;
    return Object.freeze({
      topic: 'dilution', settings: Object.freeze(s), totalVolume,
      concentration, dilutionFactor: totalVolume / s.stockVolume
    });
  }

  // Progress is display progress, not measured mixing time.
  function dilutionState(run, progress) {
    if (!run || run.topic !== 'dilution' || !Number.isFinite(progress) || progress < 0) {
      throw Error('Invalid dilution state request');
    }
    const fraction = Math.min(1, progress);
    const addedWater = run.settings.water * fraction;
    const volume = run.settings.stockVolume + addedWater;
    return Object.freeze({
      progress: fraction, addedWater, volume,
      concentration: run.settings.stock * run.settings.stockVolume / volume,
      dilutionFactor: volume / run.settings.stockVolume
    });
  }

  function compareDilution(a, b) {
    if (!a || !b || a.topic !== 'dilution' || b.topic !== 'dilution') {
      throw Error('Two dilution runs required');
    }
    return Object.freeze({
      concentrationDifference: b.concentration - a.concentration,
      volumeDifference: b.totalVolume - a.totalVolume,
      factorDifference: b.dilutionFactor - a.dilutionFactor
    });
  }

  function simulateBuoyancy(settings) {
    const s = { ...settings };
    if (!Number.isFinite(s.mass) || s.mass < 1 || s.mass > 500 ||
        !Number.isFinite(s.volume) || s.volume < 10 || s.volume > 500 ||
        !Number.isFinite(s.liquidDensity) || s.liquidDensity < 0.5 || s.liquidDensity > 2) {
      throw Error('Invalid buoyancy settings');
    }
    const objectDensity = s.mass / s.volume;
    const densityRatio = objectDensity / s.liquidDensity;
    const submergedFraction = Math.min(1, densityRatio);
    const sinks = objectDensity > s.liquidDensity;
    const neutral = objectDensity === s.liquidDensity;
    const behavior = sinks ? 'sinks' : neutral ? 'neutral' : 'floats';
    const weight = s.mass / 1000 * GRAVITY;
    const maxBuoyantForce = s.liquidDensity * s.volume / 1000 * GRAVITY;
    return Object.freeze({
      topic: 'buoyancy', settings: Object.freeze(s), objectDensity,
      submergedFraction, sinks, neutral, behavior, weight, maxBuoyantForce,
      netForceAtFullSubmergence: maxBuoyantForce - weight
    });
  }

  // A visual transition toward equilibrium, not a time-accurate fluid trajectory.
  function buoyancyState(run, progress) {
    if (!run || run.topic !== 'buoyancy' || !Number.isFinite(progress) || progress < 0) {
      throw Error('Invalid buoyancy state request');
    }
    const fraction = Math.min(1, progress);
    return Object.freeze({
      progress: fraction,
      submergedFraction: run.submergedFraction * fraction,
      equilibriumSubmergedFraction: run.submergedFraction,
      depthFraction: run.sinks ? fraction : 0,
      behavior: run.behavior
    });
  }

  function compareBuoyancy(a, b) {
    if (!a || !b || a.topic !== 'buoyancy' || b.topic !== 'buoyancy') {
      throw Error('Two buoyancy runs required');
    }
    return Object.freeze({
      densityDifference: b.objectDensity - a.objectDensity,
      submergedFractionDifference: b.submergedFraction - a.submergedFraction,
      behaviorChanged: a.behavior !== b.behavior,
      weightDifference: b.weight - a.weight
    });
  }

  global.BoloExtraPhysics = Object.freeze({
    DILUTION_DEFAULTS, BUOYANCY_DEFAULTS, simulateDilution, dilutionState,
    compareDilution, simulateBuoyancy, buoyancyState, compareBuoyancy
  });
})(window);

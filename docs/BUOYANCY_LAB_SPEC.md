# Density and buoyancy lab specification

**Created 2026-11-30. Status: implemented and deterministic checks passed; browser and microphone review pending.** The learner asks whether a uniform block floats or sinks and compares two settings.

Inputs: object mass `m` in grams (`1–500`), object volume `V` in cm³ (`10–500`), liquid density `ρL` in g/cm³ (`0.5–2`). Object density is `ρO = m/V`. In this idealised still-liquid model, `ρO < ρL` floats at submerged fraction `ρO/ρL`, equal densities are neutral at full submergence, and `ρO > ρL` sinks. The force readouts use `g = 9.8 m/s²`, with grams/cm³ converted to SI units. There is no viscosity, drag, surface tension, turbulence or timed trajectory.

For 60 g / 100 cm³ in 1 g/cm³ liquid, object density is 0.6 g/cm³ and 60% is submerged. At 120 g / 100 cm³ it sinks. The animation moves a block toward an equilibrium drawing; its progress is a visual transition, **not** elapsed fluid time. The waterline and final endpoint reflect the calculated fraction or bottom. Run snapshots and A/B differences come from `src/extra-physics.js`; known values, validation and snapshots are checked in `extra-tests.js`.

Voice/text commands can set object mass, volume and liquid density, including Hindi/Hinglish phrases. A correction changes only its named field; an increase without a number asks for clarification. Browser speech recognition and physical plausibility of the illustration still need device review.

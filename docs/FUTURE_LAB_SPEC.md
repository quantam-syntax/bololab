# Chemistry dilution lab specification

**Updated 2026-11-30. Status: implemented and deterministic checks passed; browser and microphone review pending.** The learner asks how adding water changes concentration, then saves and compares two runs.

The idealised model assumes additive volumes, immediate uniform mixing, no reaction and constant temperature. For stock concentration `c1` M, stock volume `v1` mL and added water `vw` mL, final concentration is `c2 = c1 × v1 / (v1 + vw)`. Allowed values: `0 < c1 ≤ 2`, `0 < v1 ≤ 100`, `0 ≤ vw ≤ 400`, and total volume no more than 500 mL. The shipped controls use narrower slider steps. This is a calculation, not wet-lab safety guidance.

`src/extra-physics.js` calculates a frozen run snapshot, the intermediate pour state and numerical A/B differences. The beaker level and relative tint follow that same intermediate calculation; the finished readout follows the saved endpoint. With 1 M, 100 mL and 0 mL water, the result is 1.00 M; adding 400 mL yields 0.20 M and a 5× dilution. Run B is 0.80 M lower. Test these values, invalid ranges, immutable A/B snapshots and monotonic concentration in `extra-tests.js`.

`src/extra-commands.js` handles English, Hindi and Hinglish setting phrases, corrections, topic switching, negation and missing-value clarification. The React panel and original text fallback both drive the same command path. The shipped small intent classifier is unchanged and is not claimed to understand chemistry. The new lab has not yet been independently tested with a live microphone, screen reader or phone.

# Future lab spec: chemistry dilution (proposed)

**Owner:** Hrishi. **Date:** 2026-11-30. **Status:** draft for agreement with Ganesh; no code written, no completion claimed. Start after the Round 2 submission.

This is the first candidate for the handoff in `docs/HRISHI_TASKS.md`. It follows the same keyless pattern as the four existing physics labs: deterministic calculation, matching animation, voice/text commands with correction and clarification, and a saved A/B comparison.

## 1. Learner question and scope

**Question:** “If I add water to a stock solution, what happens to its concentration, and by how much?”

A learner sets a stock concentration and volume, adds water, sees the beaker fill and pale, and compares two saved dilutions. This extends the existing cause-and-effect voice flow from mechanics to a chemistry calculation that uses the same one-variable-at-a-time teaching pattern. It is not a chemistry tutor, wet-lab simulator or safety tool.

## 2. Assumptions and safe input ranges

- **Idealisation:** volumes are additive, mixing is instantaneous and uniform, no reaction, dissociation or activity effects, constant room temperature. Concentration is in mol/L (M), volumes in millilitres (mL).
- **Governing relation:** `c2 = c1 × v1 / (v1 + vw)`, where `c1` is stock concentration, `v1` stock volume and `vw` added water.
- **Variables:**
  - `stock` — c1, 0.1–2.0 M (step 0.1). Command validation: 0 < c1 ≤ 2.
  - `stockVolume` — v1, 10–100 mL (step 10). Command validation: 0 < v1 ≤ 100.
  - `water` — vw, 0–400 mL (step 10). Command validation: 0 ≤ vw ≤ 400 and v1 + vw ≤ 500 mL (beaker capacity).
- **Rejected inputs:** non-finite numbers, zero/negative stock or volume, negative water, total volume above 500 mL. Invalid values prompt a clarification rather than changing settings.
- Disclose these simplifications in the app's assumptions line and README, as the friction and spring labs already do.

## 3. Known-value tests (before any animation work)

| Settings | Expected result |
|---|---|
| c1=1.0 M, v1=100 mL, vw=0 | total 100 mL, c2=1.00 M, factor 1 |
| c1=1.0 M, v1=100 mL, vw=400 | total 500 mL, c2=0.20 M, factor 5 |
| c1=2.0 M, v1=50 mL, vw=50 | total 100 mL, c2=1.00 M, factor 2 |
| A: vw=0 vs B: vw=400 (c1=1, v1=100) | B is 0.80 M lower than A |
| c1=0.5 M, v1=20 mL, vw=30 mL | total 50 mL, c2=0.20 M, factor 2.5 |

Also test: frozen settings snapshots, unchanged Run A after Run B, `0 ≤ c2 ≤ c1`, more water never raises c2, and validation failures throw or clarify.

## 4. Calculation and animation contract

- Add `simulateDilution`, `compareDilution` and `dilutionState(run, progress)` with the existing `Object.freeze` snapshot pattern in `src/physics.js` (or justify a separate chemistry module).
- `dilutionState` interpolates water from 0 to `vw`: `volume(t) = v1 + vw × progress`, `concentration(t) = c1 × v1 / volume(t)`. The beaker level and tint must use this single function, so the moving picture and the reported final value cannot disagree.
- Scene: beaker, measured stock volume, pouring water stream, dashed predicted level/tint marker, live readout (`Volume: … mL · concentration: … M`). `prefers-reduced-motion` jumps to the endpoint; replay uses the saved run, not current settings.
- Keep the existing force-flow/steps pattern: show `c1`, `v1`, `vw`, total volume, dilution factor and final concentration as causal steps.

## 5. Commands and React controls

- **Strict parser fields:** `stock` (“set stock concentration to 1 molar”), `stockVolume` (“set stock volume to 100 milliliters”), `water` (“add 400 milliliters of water”). Hindi/Hinglish variants such as “पानी 200 मिली डालो” and “solution ko 1 molar karo”.
- **Safety:** correction (“No, add 200 milliliters”) changes only water; “increase water” asks how many millilitres and leaves settings unchanged; “don't add water” is rejected as negation; unrelated fields do not change the dilution. Topic switching clears the old A/B pair.
- **Intent model:** the shipped 25-example classifier only knows five physics labels. Either extend it with chemistry examples and a fresh held-out check, or rely on the strict parser and document the limit. Do not claim broader command accuracy without a re-evaluation.
- **React panel:** sliders for stock, stock volume and water; presets “No water · 1.00 M” and “400 mL water · 0.20 M”; Run/Compare/Reset; preview text derived from `simulateDilution`. Legacy controls and text fallback remain when the CDN or microphone is unavailable.

## 6. Comparison and evidence gates

- Comparison derived from saved runs: “Run B ended 0.80 M lower than Run A. A: 1.00 M; B: 0.20 M.” plus dilution factors; Hindi equivalent required.
- Add browser-run checks to `tests.html`/`tests.js` and `integration.html`/`integration.js`: previews are unsaved, A/B snapshots are immutable, correction and ambiguity behave, and the endpoint matches the animation.
- Before calling the lab complete: record real browser/device and voice results (including correction and ambiguity), keyboard, screen-reader, reduced-motion and no-microphone checks in `docs/TEST_PLAN_AND_RESULTS.md`; update README, project brief and progress docs.
- No claim of completion, learning outcome or model accuracy without this evidence. The Round 2 submission stays the priority.

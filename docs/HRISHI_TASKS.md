# Hrishi tasks and handoff

**Updated 2026-11-30.** Ganesh asked Codex to implement the two extra labs directly because the deadline is close. Hrishi does not need to code dilution or buoyancy again. The implementation is in `src/extra-physics.js`, `src/extra-commands.js` and the six-topic app; it still needs an independent real-browser and device review.

## Immediate review for Hrishi

1. From a fresh clone, run `docker compose up` without keys. Open `/`, `/tests.html` and `/integration.html`. Record the counts and any error.
2. Review dilution against `docs/FUTURE_LAB_SPEC.md`: 1 M stock, 100 mL stock volume, 400 mL water must yield 0.20 M; changing only water must preserve the other settings and saved Run A.
3. Review buoyancy against `docs/BUOYANCY_LAB_SPEC.md`: 60 g / 100 cm³ in 1 g/cm³ liquid floats 60% submerged; 120 g / 100 cm³ sinks. Check that the block moves to the calculated endpoint.
4. In desktop Chrome and a phone if available, test text and real microphone input separately. Try `पानी २०० मिली डालो`, `Set liquid density to 1.2 grams per cubic centimeter`, a correction, and an ambiguous command with no number. Capture the transcript, readback, visible result and spoken response. Do not infer microphone quality from parser tests.
5. Inspect narrow-screen layout, keyboard navigation, screen-reader labels and reduced-motion behavior. Report issues and fixes to Ganesh before new topics are shown in the required demo.

**Acceptance:** the two new labs load from a keyless fresh clone; each can change one variable, preview, save A/B, compare calculated values, correct and clarify; the original four labs still work. Record actual browser/device evidence in `docs/TEST_PLAN_AND_RESULTS.md`. If time is short, review the already reported friction voice flow and submission assets first.

## Prior verified work

Hrishi previously reported a Pop!_OS Docker build and live-container browser checks for the earlier four-topic version: 54/54 deterministic tests, 19/19 interaction checks, working string Run A, text fallback and TTS. Those results do **not** verify the six-topic revision. The one-speaker voice-data pilot is not evidence of model accuracy across students. Additional chemistry or physics topics remain outside this deadline's scope.

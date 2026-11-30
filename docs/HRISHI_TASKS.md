# Hrishi tasks

**Updated 2026-11-30 by Hrishi.** Suggested ownership for team coordination; the future lab handoff below is now accepted.

## Round 2 verification

1. **Complete (2026-11-30).** Reviewed physics assumptions and tested known values: string at 12 N pull/15 N strength → 3.10 m; at 18 N → snap and 0.00 m; friction at 5 N/μ=.2 → 6.08 m and μ=.4 → 2.16 m. The 44/44 physics and Run A/B immutability checks and 54/54 built-in deterministic checks passed; saved Run A kept its original settings.
2. **Complete (2026-11-30).** Checked the animations, motion factors, live readout, reduced-motion behaviour, keyboard controls, screen-reader labels, mobile layout and no-microphone fallback. The live-container check confirmed the string Run A animation, disabled Speak without recognition, and working text input with TTS. Add any device/browser details still missing from `docs/TEST_PLAN_AND_RESULTS.md`.
3. **Complete (2026-11-30).** Reviewed parser examples and failure cases, especially correction and ambiguous “increase friction”. The 85/85 parser/intent safety checks passed, and 19/19 integration checks confirmed that ambiguity leaves settings unchanged and asks for a number.
4. **Complete (2026-11-30).** Verified `docker compose up` on Pop!_OS: keyless build and serve at `http://localhost:8080`, 54/54 tests and 19/19 integration checks in a real browser, and reviewed the GitHub README/setup instructions. A fresh-clone check while signed out remains part of the team submission checklist.
5. **Pending.** Review any consented voice-data exports for correct setting labels and varied phrasing without adding names or personal details. Check that typed/edited entries remain excluded and each split has separate speakers. Acceptance: the private manifest is reviewed before any training comparison; no real-data model is promoted without a same-speaker-set baseline and a device voice test. The current pilot is one speaker with 12 reviewed transcripts and no training split; no real-data promotion claim is made.

## Future lab handoff (accepted by Hrishi, 2026-11-30)

Hrishi accepts ownership of chemistry experiments and additional physics topics beyond the four implemented Round 2 labs. This is future scope: it is not part of the verified Round 2 prototype, no new lab has been started, and each lab needs its own acceptance evidence before completion is claimed.

### Required handoff for each new lab

- [ ] Write the learner question and why the lab belongs in BoloLab.
- [ ] Specify assumptions, supported variables, safe input ranges and deliberate idealisations; disclose simplifications as the existing topics do.
- [ ] Implement a deterministic calculation with reviewed known-value tests, following the `src/physics.js` snapshot pattern or justifying a separate module.
- [ ] Animate from the same position/state function used by the calculation; verify that the visible motion matches the reported endpoint.
- [ ] Add voice and text commands for every variable: set, read back, correct, clarify ambiguous or invalid requests, and switch topics without changing unrelated settings.
- [ ] Save immutable A/B runs and derive the comparison from saved numerical results, not from guessed values.
- [ ] Record browser/device, keyboard, screen-reader, reduced-motion and no-microphone checks in `docs/TEST_PLAN_AND_RESULTS.md`.
- [ ] Update the README, project brief and progress docs; mark the lab complete only after the evidence above exists.

### Next steps

1. **Proposed first lab (Hrishi, 2026-11-30; pending Ganesh's agreement):** chemistry dilution, `c2 = c1 × v1 / (v1 + vw)`. Work starts after the Round 2 submission. Other candidates are in `docs/FUTURE_SCOPE.md` (inclined planes, energy conservation).
2. One-page draft spec: `docs/FUTURE_LAB_SPEC.md`. Get its assumptions and known-value calculations reviewed before writing any code.
3. Keep every new lab on the same keyless path: the React panel, text fallback and original controls must stay usable without speech recognition or CDN access.

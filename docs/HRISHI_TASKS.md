# Hrishi tasks

**Updated 2026-11-30.** Hrishi owns additional lab topics while Ganesh prepares the product video. The completed Round 2 checks below are Hrishi's reported work; new topics remain pending until implemented and verified.

## Active handoff: add two topics

Work on a separate branch from the latest `main` (for example `hrishi/new-labs`) and send Ganesh the branch or pull request. Keep the current four labs, voice journey, text fallback and keyless Docker startup working. Add one complete topic at a time; do not present a draft topic as a working feature in the demo.

| Order | Topic | Learner question | First deliverable |
|---|---|---|---|
| 1 | **Chemistry: dilution** | “If I add water, how much does concentration fall?” | Review and implement `docs/FUTURE_LAB_SPEC.md`. The known result for 1.0 M stock, 100 mL stock volume and 400 mL water is 0.20 M. |
| 2 | **Physics: density and buoyancy** | “Will this block float or sink, and how much is submerged?” | Write `docs/BUOYANCY_LAB_SPEC.md` with a simple idealised model, ranges and known-value examples before coding. Use a visible waterline and block animation driven by calculated buoyancy. |

For buoyancy, start with a uniform block in a still liquid. A reasonable first model uses object density `mass / volume`, liquid density, and equilibrium submerged fraction `min(1, objectDensity / liquidDensity)`. If object density exceeds liquid density, the block sinks. Document the depth and boundary assumptions so the animation does not claim more precision than the model supports. Get the spec reviewed before implementation. **Do not add an organic chemistry topic until its underlying calculation and learning question are equally clear.**

### Exact code and evidence handoff for each topic

1. **Model:** add pure calculation, validation, saved settings snapshot and A/B comparison functions in `src/physics.js` (or a clearly named topic module). Add known-value and invalid-input checks to `tests.js`.
2. **Commands:** add English and at least one Hindi/Hinglish command per changed variable in `src/commands.js`; cover correction, missing value, negation and topic switching. Extend `src/intent-model.js` only if a measured test justifies it.
3. **Visible lab:** add the topic selector and scene in `index.html`, calculated animation and readout in `src/app.js`, and React controls in `src/react-ui.js`. Put styles in the relevant stylesheet without breaking narrow screens, keyboard order or reduced motion.
4. **Integration:** extend `integration.js` with a full topic flow: change one variable, unsaved preview, Run A, change one variable, Run B, numerical comparison, correction and ambiguous command. Verify the displayed endpoint equals the model result.
5. **Run path:** update `README.md`, `Dockerfile` and `serve.ps1` if new files are required. Confirm `docker compose up` starts without keys and both `tests.html` and `integration.html` pass in a browser.
6. **Evidence:** record the browser/device, commands, exact outputs, accessibility checks and any limitations in `docs/TEST_PLAN_AND_RESULTS.md`; update `docs/PROGRESS.md` and `docs/COMPLETED.md` only for work actually verified.

**Acceptance:** Ganesh can select the topic, say or type a setting change, watch matching calculated motion, save A and B, hear and read a comparison derived from saved values, correct a value, and receive a clarification for an ambiguous command. The original four labs still pass their checks. Send the spec and test output with the branch/PR for review before merging.

## Round 2 verification

1. **Complete (2026-11-30).** Reviewed physics assumptions and tested known values: string at 12 N pull/15 N strength → 3.10 m; at 18 N → snap and 0.00 m; friction at 5 N/μ=.2 → 6.08 m and μ=.4 → 2.16 m. The 44/44 physics and Run A/B immutability checks and 54/54 built-in deterministic checks passed; saved Run A kept its original settings.
2. **Complete (2026-11-30).** Checked the animations, motion factors, live readout, reduced-motion behaviour, keyboard controls, screen-reader labels, mobile layout and no-microphone fallback. The live-container check confirmed the string Run A animation, disabled Speak without recognition, and working text input with TTS. Add any device/browser details still missing from `docs/TEST_PLAN_AND_RESULTS.md`.
3. **Complete (2026-11-30).** Reviewed parser examples and failure cases, especially correction and ambiguous “increase friction”. The 85/85 parser/intent safety checks passed, and 19/19 integration checks confirmed that ambiguity leaves settings unchanged and asks for a number.
4. **Complete (2026-11-30).** Verified `docker compose up` on Pop!_OS: keyless build and serve at `http://localhost:8080`, 54/54 tests and 19/19 integration checks in a real browser, and reviewed the GitHub README/setup instructions. A fresh-clone check while signed out remains part of the team submission checklist.
5. **Pending.** Review any consented voice-data exports for correct setting labels and varied phrasing without adding names or personal details. Check that typed/edited entries remain excluded and each split has separate speakers. Acceptance: the private manifest is reviewed before any training comparison; no real-data model is promoted without a same-speaker-set baseline and a device voice test. The current pilot is one speaker with 12 reviewed transcripts and no training split; no real-data promotion claim is made.

## Future lab handoff (accepted by Hrishi, 2026-11-30)

Hrishi accepts ownership of chemistry experiments and additional physics topics beyond the four implemented Round 2 labs. The active handoff above authorises starting the work on a separate branch now. These topics are not part of the verified Round 2 prototype until their implementation and checks are reviewed and merged.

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

1. **First lab approved by Ganesh for Hrishi's branch (2026-11-30):** chemistry dilution, `c2 = c1 × v1 / (v1 + vw)`. Additional candidates remain in `docs/FUTURE_SCOPE.md`.
2. One-page draft spec: `docs/FUTURE_LAB_SPEC.md`. Get its assumptions and known-value calculations reviewed before writing any code.
3. Keep every new lab on the same keyless path: the React panel, text fallback and original controls must stay usable without speech recognition or CDN access.

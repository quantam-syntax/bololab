# Hrishi tasks

**As of 2026-11-29.** Suggested ownership for team coordination; confirm internally.

1. Review physics assumptions and test known values: string at 12 N pull/15 N strength → 3.10 m; at 18 N → snap and 0.00 m; friction at 5 N/μ=.2 → 6.08 m and μ=.4 → 2.16 m. Check saved Run A after changing settings.
2. Check both animations, mobile layout, reduced-motion preference, keyboard flow, screen reader labels and no-microphone fallback. Record device/browser and issues in the test plan. Acceptance: all controls can be reached and used without a pointer or voice, and animated positions match reported values.
3. Review parser examples and failure cases, especially correction and ambiguous “increase friction”. Acceptance: ambiguity leaves settings unchanged and asks for a number.
4. Verify Docker Compose startup on a machine with Docker and review the GitHub README. Acceptance: fresh clone starts with one command and no keys.
5. Review any consented voice-data exports for correct setting labels and varied phrasing without adding names or personal details. Check that typed/edited entries remain excluded and each split has separate speakers. Acceptance: the private manifest is reviewed before any training comparison; no real-data model is promoted without a same-speaker-set baseline and a device voice test.

## Future lab handoff (proposed, pending Hrishi's agreement)

Hrishi is the proposed owner for chemistry experiments and additional physics topics beyond the four planned labs. This is future scope; it is not part of the verified Round 2 prototype and no acceptance or completion by Hrishi has been recorded.

For each proposed lab, Hrishi should first specify the learner question, assumptions, supported variables and safe input ranges. Acceptance requires a reviewed, deterministic calculation with known-value tests; an animation whose motion or state matches the calculated result; voice commands that name and change the relevant variables, read back changes, allow corrections and clarify ambiguous requests; and an A/B comparison derived from saved runs. Record device/browser voice tests and accessibility checks before calling any new lab complete.

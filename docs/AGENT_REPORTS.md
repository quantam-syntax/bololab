# Agent reports and main decisions

## 2026-11-30 six-topic handoff

- **Physics/testing agent:** implemented pure dilution and buoyancy calculations, frozen snapshots, intermediate visual-state functions and comparison helpers in `src/extra-physics.js`. Its 16 isolated checks passed; the main agent integrated the modules and expanded the full suite to 101/101 deterministic checks. It warned that buoyancy progress depicts equilibrium, not physical time. Adopted and disclosed that limit.
- **Voice/accessibility agent:** implemented strict extra-topic English/Hindi/Hinglish commands in `src/extra-commands.js` with correction, negation and clarification checks. The main agent fixed a liquid-density phrase that could also be read as object mass or volume, then added regression checks. Live microphone and screen-reader behavior remain unverified.
- **Brag/submission agent:** prepared `docs/BRAG_PROMPT.md`, a 22-second script for actual friction footage and optional user-owned physical footage. The main agent kept the new labs out of the promo pending browser review. After Ganesh supplied a recording, the main agent used its actual moments to render a 42.3-second local cut with Windows MediaComposition; Brag CLI was unavailable. No upload occurred.

**Decision:** Ganesh asked Codex to take over the two lab implementations; Hrishi now reviews them rather than duplicating their code. The deadline path prioritises the already reported friction voice comparison and truthful working-product demo.

**2026-11-29.** Three bounded sub-agents worked in parallel; the main agent owns the implementation and decisions. No fourth slot was available.

## Physics and testing agent

Recommended a 1 kg block, 2 s force, g=9.8 m/s², friction μmg, and zero motion when F≤μmg. Independently calculated 6.08 m at 5 N/μ=.2 and 2.16 m at 5 N/μ=.4; difference −3.92 m. Asked for snapshot, threshold, correction, ambiguity and reset tests. Later code review caught multiple-number parsing, finite-constant validation and force-margin wording; all were fixed. **Decision:** adopted this deliberately simplified model and wrote deterministic assertions. Browser test remains outstanding.

## Voice and accessibility agent

Found [SpeechRecognition limited availability](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), possible server recognition, one language tag per session and device-dependent TTS voices. Recommended transcript, clear status, text fallback, keyboard access and a live error announcement. Caught an error message that onend would hide and a missing live region. **Decision:** fixed both; added Hindi reply strings and Hindi TTS language when selected. Hindi/Hinglish microphone accuracy, voice quality and screen reader behavior remain unverified.

## Research and product critic

Verified [DrawDynamics](https://devpost.com/software/drawdynamics) and [PhET](https://phet.colorado.edu/en/simulations/forces-and-motion-basics) already cover important nearby ground. Confirmed Wispr Pro documentation does not establish included app API access. Suggested a truthful 2:30 demo and text-rich deck. **Decision:** frame the narrower multilingual A/B flow as a design hypothesis, not proven novelty or impact, and document Wispr as a team dictation tool only.

## Disagreements / open questions

The physics agent preferred a clearly disclosed friction simplification; adopted. The voice agent warned that `en-IN` is not proven Hinglish recognition; adopted this limitation. There was no unresolved disagreement requiring consensus before implementation. The biggest open question is actual device recognition quality, which cannot be inferred from parser tests.

## 2026-11-29 follow-up

The physics agent implemented idealised projectile and spring models with independent position functions and comparison logic. It reported the default projectile range as 10.2041 m and default spring period as π s; the expanded deterministic suite passed in a JavaScript VM. The main agent connected the models to four-topic UI and preview animation and added a small supervised command classifier, with extra safety gates after finding an unrelated-setting misclassification. The research agent updated the proposed Hrishi handoff for chemistry and other future topics. No claim is made that Hrishi has accepted or completed that work.

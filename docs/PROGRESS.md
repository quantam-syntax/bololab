# Progress

## 2026-11-29

- Workspace initially empty, no Git repository. Static keyless app, Compose file, README, browser tests and documentation created.
- Physics model and expected results defined by physics agent. Browser speech and accessibility risks reviewed by voice agent. Existing-product and Wispr claims reviewed by research agent.
- User supplied dashboard requirements: public GitHub, `docker-compose.yml`, no-key startup, roughly 300+ lines of own code, YouTube ≤3 minutes, text-rich PDF pitch, optional live link.
- Browser UI host was unavailable during this session. No live microphone or phone test is claimed. Docker, Node and Python were unavailable on the command path. A JavaScript runtime tool executed 16/16 initial assertions and a simulated-DOM interaction check; the PDF draft was generated and structurally checked there. Docker startup and visual PDF review remain outstanding.
- User requested animated topic selection and a breakable-string block. Added string physics, rise/fall/snap animation, calculated endpoint preview, topic switching, force diagram, causal steps, live readout, replay and topic-specific comparisons. Expanded checks to **29/29 passed** in a JS VM; simulated-DOM checks covered the two A/B paths, animation frames and replay. Browser animation remains unverified visually. The five-page PDF draft was regenerated and structurally checked for the two-topic version; visual review remains outstanding.
- Temporary local HTTP serving returned 200 for the homepage and required assets without keys. Docker/Nginx startup and visual browser testing remain outstanding because the respective tools were unavailable.
- Changed Compose to build a selective Nginx image with `Dockerfile`; it copies only app, tests, README and docs, leaving local environment files outside the served image. Docker startup remains unverified.
- Added `integration.html` with 12 checks for app state, animated preview state and visible comparisons. The test logic passed in a simulated DOM; browser execution remains outstanding because the browser access host is unavailable.
- User reported that typing changed distance without moving the block and that Chrome `file://` voice input did not work. Setting a variable now animates an unsaved preview and scrolls the scene into view; running still saves A/B. Speech input/output have separate status, explicit no-speech and permission/network errors, and spoken replies wait for recognition to end. Added and tested a keyless Windows localhost launcher. Actual microphone recognition still requires a device test.
- User reported localhost was unreachable. No listener was present; a foreground `serve.ps1` session was started and verified with HTTP 200 at `127.0.0.1:8080`, and the user confirmed localhost opens. Added a React 18 control panel with sliders, presets and Run/Compare controls using pinned CDN scripts, preserving the original controls if the CDN fails. React source parsed and its mock-rendered controls issued the expected command; CDN loading in Chrome is awaiting user confirmation.
- Added projectile motion and spring-mass as two more idealised topics. Physics agent implemented and checked the deterministic models. Four-topic UI, parser commands, calculated preview animation, saved A/B comparisons and React controls are wired. A small supervised intent classifier trains locally on 25 authored command examples; its five held-out examples passed, and a Hinglish phrase missing from the parser changed friction in a simulated DOM. Safety checks reject unrelated and negated requests. **52/52** deterministic tests and **18/18** simulated-DOM interaction checks passed. Actual Chrome animation, React CDN and microphone behavior still need device verification.
- Expanded command training data from team-authored templates: 210 train, 90 validation and 100 held-out examples across ten labels. Trained a local word/character linear model; it scored 0.661 macro F1 with three false action predictions on `unknown` commands, failing the 0.85 F1/zero-false-action gate. Kept it out of the app. The existing parser/classifier scored 0.654 macro F1 with zero such predictions after a negation fix. Current code checks: **54/54** deterministic and **19/19** interaction checks in a simulated DOM.
- After the user ran the setup command, PyTorch/Transformers and pretrained MuRIL weights became available. Fine-tuned MuRIL on the local RTX 5060 for 10 epochs; the best checkpoint and calibrated test report were saved. Test macro F1 was 0.460, valid-command recovery 0.411, and false action predictions on `unknown` were zero. This is below the shipped baseline, so the checkpoint is not connected to the app.
- Added a separate local voice-data collector with consent, anonymous speaker codes, reviewed browser transcripts and JSON export. Narrowed the first collection round to force, friction and unclear/no change. Added a private preparation tool that excludes typed/edited entries and requires speaker-disjoint splits with these three labels.
- Received an initial consented export with nine reviewed browser transcripts from one speaker, all marked English. Moved it into ignored `data/private/exports/` and prepared a one-speaker pilot audit set. Six of nine labels matched the shipped parser/classifier in an isolated transcript check; this is not a real-world accuracy estimate or full app voice-flow test. Added a pilot mode and a third preparation check. A later Hinglish-marked export is recorded below.
- Added an explicit Hinglish choice to the main app and collector recognition selectors after the user could not find one. It maps to browser `en-IN` recognition and is labelled experimental; it does not imply dedicated Hinglish ASR support. Both pages served the option and their JavaScript passed syntax checks.
- Received a second export with three reviewed browser transcripts marked Hinglish. All three mapped to the intended parser behavior: force 5 N, friction 0.4, and clarification for friction without a number. Moved the primary export to ignored private storage and archived an identical extra copy. The two anonymous codes came from the same person, so a private alias keeps them in one speaker group. Rebuilt the pilot manifest: 12 entries, one speaker, `training_ready: false`; four preparation checks pass.
- User reported the main app accepted the spoken Hinglish force command, displayed 5 N and animated the sliding block. A later message confirmed the saved A/B comparison; exact device details remain unrecorded.
- User then reported the spoken flow saved Run A and Run B and compared them successfully on their device, including a repeat check. They reported recording a distance of 16-something metres; the exact digits and run label were not supplied. Device/browser details remain unrecorded; this was not independently observed in this workspace.
- On 2026-11-30, the user checked the hackathon dashboard and reported the Round 2 date as 30 November. The exact closing time remains unverified; the public page still lists 29 November. Submission assets are now the immediate priority.

## 2026-11-30 UI revision

- Reordered the working screen so the live experiment and voice console lead, with the React sliders below them. Added a compact speak/watch/compare guide, clearer section labels, a larger simulation stage, and a visible listening state.
- The local server returned HTTP 200 for `/` and `/style-v3.css`, and HTTP 404 for `/.env`. The browser access host was unavailable, so this revision has not had visual or microphone QA in this workspace. Ganesh should check desktop and phone before recording.
- Reviewed current video agent tools: Brag makes a short code-driven launch clip, while demovie focuses on captures from a running app. The required hackathon video still needs a real working voice demonstration.
## 2026-11-30 (Hrishi review & Docker verification)

- Verified physics known values and Run A/B immutability (**44/44** checks), parser and intent-model safety (**85/85** checks), built-in deterministic tests in Node (**54/54**), and voice-data preparation tests (**4/4** in `tools/test_prepare_real_data.py`).
- Verified `docker compose up` on Pop!_OS: built `bololab-bololab:latest` cleanly in 12.6s with no keys and served `http://localhost:8080` via `nginx:1.27-alpine`.
- Opened `/tests.html` (**54/54 passed**) and `/integration.html` (**19/19 passed**) in a real browser against the live container.
- Verified `/` in the live container: React panel loaded, Hanging block + string Run A (`12 N` pull / `15 N` strength) ended at `3.10 m`, and no-microphone fallback disabled **Speak** while text fallback (`"Run the experiment"`) and TTS succeeded.
- Fixed a horizontal overflow on `#language` `<select>` inside `.voice-card` (`style-v2.css`) and confirmed the dropdown renders cleanly after rebuild.

## 2026-11-30 layout integration

- Merged Hrishi's documentation, Docker/browser verification, and language-selector width fix with the local UI revision. The narrow-screen fixed microphone dock was moved back into the voice card because it could cover the experiment and results while scrolling. React CDN fallback and legacy topic controls now receive separate grid rows so they cannot occupy the same space. Visual browser verification of this combined layout remains outstanding in this workspace.
- A user-provided PNG then showed the voice console covering the React panel and results on desktop during scroll. Removed the desktop `position: sticky` rule that kept the console over later grid rows. The revised stylesheet is served locally; a fresh browser screenshot after reload remains to be checked.

## 2026-11-30 six-topic implementation

- At Ganesh's request, Codex took over Hrishi's two planned topics and implemented chemistry dilution and density/buoyancy. Pure calculation, validated command parsing, calculated scene animation, six-topic controls, A/B comparison, correction and ambiguity are integrated. Known values: dilution 1.00→0.20 M when 400 mL water is added to 100 mL of 1 M stock; buoyancy 60 g/100 cm³ floats 60% submerged in 1 g/cm³ liquid, while 120 g sinks.
- The expanded deterministic suite passed **101/101** in a JavaScript VM. The integration suite passed **28/28** with a simulated DOM. These do not verify live browser layout or microphone recognition. The last independent Docker/browser check was for the four-topic version.
- `docs/BRAG_PROMPT.md` now contains a paste-ready 22-second promo prompt centered on the previously demonstrated Force + friction voice flow. No source footage has been supplied and no Brag video was rendered. New topics are excluded from that promo until browser/device review.
- The updated Windows launcher served the six-topic homepage and all new assets at `http://localhost:8081/` (HTTP 200); `/.env` remained 404. An older process still occupies 8080 with its previous test-file allowlist. The Git commit is local; `git push origin main` failed because this shell could not reach GitHub port 443. Public remote availability and push must be checked from Ganesh's normal PowerShell.

## Decisions

- Ganesh later asked Codex to implement chemistry dilution and density/buoyancy directly. `docs/HRISHI_TASKS.md` now asks Hrishi to review those topics and run an independent fresh-clone/browser check.
- `docs/BRAG_VIDEO_PLAN.md` now contains a 22-second truthful promo brief. Ganesh's original physical-project footage and a clean real voice screen recording have not been supplied; Brag, Node.js 22+, FFmpeg and Hyperframes have not been run in this workspace. No video output or upload is claimed.

- Browser Web Speech API for optional microphone input and spoken responses; deterministic parser and physics for the actual experiment.
- One variable at a time; unspecified increases ask for a coefficient.
- Small supervised intent model for parser fallback; no fine-tuned LLM, custom speech model, RL or Wispr API integration.

## Blockers

- No accessible browser test host or Docker executable in the inspected shell. Public GitHub, YouTube and dashboard submission require team action and are not done.
- Model accuracy on team-authored held-out templates is below the promotion gate. The trained checkpoint is local only; no production inference service or real-dictation evaluation exists.
- This Codex shell still cannot reach the package or model hosts directly. The user's normal PowerShell run populated the local virtual environment and MuRIL cache, allowing an offline fine-tuning run here.

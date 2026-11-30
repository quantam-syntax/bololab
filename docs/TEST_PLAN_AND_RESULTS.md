# Test plan and results

## Six-topic revision, 2026-11-30

`extra-tests.js` covers dilution, buoyancy, invalid inputs, intermediate states, immutable snapshots and comparison values. `extra-command-tests.js` covers English/Hindi/Hinglish fields, correction, negation and missing values. Together with the original checks, **101/101 deterministic checks passed in a JavaScript VM**. `integration.js` added new lab topic, preview, A/B, correction and ambiguity checks; **28/28 passed in a simulated DOM**. In an additional simulated app path, dilution A/B were 1.00/0.20 M and buoyancy A/B were floats/sinks; Hindi `पानी २०० मिली डालो` set 200 mL water and calculated 0.33 M. This is source-level interaction evidence only.

The earlier Pop!_OS Docker and live-browser check below covered the **four-topic** version. For this revision, rerun Docker and both test pages in a real browser, visually inspect the beaker fill and buoyancy endpoint, check mobile/keyboard/reduced motion, then test real microphone commands and spoken comparison separately. Record device, browser, exact recognised transcript and outputs. No six-topic voice or visual browser result is claimed yet.

**As of 2026-11-29.** `tests.html` contains **54 deterministic checks across four topics, the parser and the small intent model**. Its script ran in a JavaScript VM with a minimal DOM stub: **54/54 passed**. This does not verify browser rendering or microphone behavior. The physics agent implemented and checked the new projectile and spring values.

The new 400-example training corpus contains 210 training, 90 validation and 100 held-out, team-authored template examples. Validation and test use templates distinct from training; numeric variants within a template remain correlated. A local linear word/character model trained on this corpus achieved **0.661 macro F1** and **0.633 valid-command recovery** on the test set, but predicted a setting for **three of ten `unknown` test commands**. The shipped parser/classifier achieved **0.654 macro F1**, **0.600 valid-command recovery**, and **zero such predictions** after the negation fix. These are classifier decisions, not observed app state updates. The local model fails all three promotion criteria (0.85 F1, +0.10 recovery, zero false actions) and is not used by the app. Per-language and per-label results plus mistakes are in `data/intent-local-report.json`.

After the user ran the setup command in a normal PowerShell window, PyTorch 2.11 CUDA, Transformers 4.57.6 and MuRIL weights became available. The first 3-epoch MuRIL run made only 42 optimizer steps and selected a confidence cutoff that rejected every test command. We then trained from the cached base model for 10 epochs with batch size 4, 530 optimizer steps, learning rate 5e-5 and fixed seed 42. The best validation checkpoint was calibrated using validation data only. At threshold 0.12, it achieved **0.460 macro F1**, **0.411 valid-command recovery** and **zero false action predictions** on the untouched 100-example test set. The shipped baseline remained better at 0.654 F1 and 0.600 recovery. The checkpoint failed the promotion gate and is not used by the app. Full results, per-language accuracy, threshold scan and mistakes are in `data/intent-muril-report.json`; weights are in ignored `artifacts/muril-intent-v2/best`. This tests team-authored templates only, not real speech recognition or learner commands.

The separate `/collect.html` page passed JavaScript syntax validation and a localhost response check (HTTP 200 for the HTML and JS; HTTP 404 for `data/private/...`). Preparation tests confirmed that typed/edited entries are excluded, speaker groups remain disjoint, and two speakers cannot produce a training split. Direct microphone, mobile browser and screen-reader testing in this workspace remains outstanding.
On 2026-11-29, one participant first added an export with nine consented, reviewed browser recognition transcripts (force 4, friction 3, unclear/no change 2; all selected language `en`). The private one-speaker pilot manifest was generated. An isolated transcript check against the shipped parser/classifier matched 6/9 intended labels; the mismatches were a force phrase lacking a number and two friction follow-ups without an explicit setting name. This was a diagnostic check on reviewed transcripts, **not** a full microphone-to-app test or an independent accuracy estimate. A later Hinglish-marked export is recorded below.
After adding an explicit Hinglish option, localhost served both main and collector pages with `value="hinglish"`, and `src/app.js` and `src/collect.js` passed JavaScript syntax checks. The option maps to `en-IN` browser recognition. Actual recognition of a Hinglish command remains to be tested by a user on a supported browser.
The user later supplied a second export with three consented, reviewed browser transcripts marked Hinglish. An isolated parser check returned the intended outcomes for all three: force 5 N, friction 0.4, and clarification for an unquantified friction request. This shows the parser can handle those resulting transcripts; the microphone session itself was not directly observed in this workspace. An identical extra export copy was archived privately and not counted. The two speaker codes were linked privately as one person, so the rebuilt pilot manifest reports 12 entries, one speaker, and `training_ready: false`. Four preparation checks pass, including alias grouping.
The user subsequently reported that, in the main app with **Force + friction** and **Hinglish** selected, saying “Force paanch newton karo” set the visible force to **5 N** and animated the block. This is user-reported device evidence, not a browser observation from this workspace. At that point, the saved Run A/B voice comparison had not yet been reconfirmed; the follow-up is recorded below.
The user later confirmed that the spoken force change, saving Run A and Run B, and the comparison all worked again on their device; they had also tested Run B and comparison earlier. They reported recording a displayed distance of **16-something metres** but did not give the exact digits or identify which run that value belongs to. This remains a user-reported end-to-end voice check. Device/browser version, microphone permission behaviour, correction, and ambiguity outcomes were not supplied for this session.

The projectile model gives 10.2041 m range and 2.5510 m peak height for a 10 m/s, 45° ground launch with no drag. The spring model gives a π s period for 1 kg on a 4 N/m spring, and π/2 s when stiffness rises to 16 N/m. These known values and position samples are covered by the test script. A simulated DOM checked four-topic navigation and saved A/B comparisons. For projectile, changing 45° to 30° showed Run B landing 1.37 m closer; for spring, changing 4 to 16 N/m showed Run B's period 1.57 s shorter. The React component mock exposed four topic buttons and two projectile controls. Visual rendering in Chrome remains unverified.

The model trained on 25 authored phrases and classified five held-out phrases correctly in a JS VM. It is a small, nonrepresentative test set. Simulated app interaction confirmed `gharsan ko 0.4 kar do` changed friction to 0.4, while `set charge to 2` did not change settings. The test page also checks negated model input. More real bilingual phrasing and speech transcription errors must be evaluated before claiming robust accuracy.

| Check | Expected | Status |
|---|---|---|
| 5 N, μ=.2 | 6.08 m | Passed in JS VM |
| 5 N, μ=.4 | 2.16 m | Passed in JS VM |
| Run B − Run A | −3.92 m | Passed in JS VM |
| 1 N, μ=.2 | 0 m | Passed in JS VM |
| English parser | 5 N | Passed in JS VM |
| Hindi/Hinglish parser | μ=.4 | Passed in JS VM |
| Correction | force 10 N | Passed in JS VM |
| Ambiguous input | clarification, no change | Passed in JS VM |

A simulated-DOM interaction check also exercised force set → Run A → friction-only update → Run B/compare → ambiguity → correction → reset. It produced distances 6.08 m and 2.16 m, kept state unchanged on ambiguity, retained μ=.4 after correcting force to 10 N, and reset to defaults with zero runs. This is a code-path check, not a browser or speech test.

A second simulated-DOM check exercised the new default string topic: 12 N pull produced 3.10 m final height; 18 N snapped the 15 N string and ended at 0.00 m; Run B was reported 3.10 m lower. Correction changed pull to 10 N. Switching to friction cleared the prior pair and retained the original 6.08 m / 2.16 m friction results. A controlled animation-frame check sampled the string readout at 2.00 m, 2.27 m and 3.10 m. A snap run reached 0.00 m; replay used saved 18 N settings after current pull changed to 10 N. These checks exercised code paths in a simulated DOM, not visual quality or microphone speech in a browser.

An ephemeral local HTTP server served `/`, the stylesheet, all three app scripts, `/tests.html` and `/tests.js` with HTTP 200 and nonempty bodies. This checks file presence and serving, not Nginx/Docker or actual browser rendering.

`integration.html` now provides a browser-run test using the actual app in a same-origin iframe. Its expanded checks passed **19/19** in a simulated DOM, including a negated-command state check. The page has not been run in a browser. It covers preview without saving, dynamic friction scale, separate run snapshots, string snap and comparison, ambiguity, correction, four topic run pairs, a learned Hinglish command and restart. It does not test speech recognition.

The Windows `serve.ps1` launcher ran on `http://localhost:8080`: `/`, `/style.css`, `/src/app.js`, `/tests.html` and `/integration.html` returned HTTP 200 with nonempty bodies, while `/.env` returned HTTP 404. This is a real local-server check, not a browser-rendering or Docker check.

A simulated browser-recognition event sequence checked that a recognised English force command updates the transcript and setting, queues spoken output while the microphone is active, and invokes speech synthesis after recognition ends. A simulated `not-allowed` error displayed microphone permission advice. These tests do **not** prove Chrome can recognise Ganesh's microphone on his device.

After the user's report, a simulated text submission of `Set force to ten newtons` in the friction topic started an **unsaved** animation preview, requested a scroll to the scene, used a 20 m display scale, and advanced the live readout to **16.08 m**. A subsequent simulated voice result updated the transcript and setting. The local browser rendering and actual microphone still need verification.

The user then reported `localhost` unreachable. No process was listening on 8080. A foreground `serve.ps1` session started successfully, returned HTTP 200 for the page and React scripts, and the user confirmed the page opens. This server session may not persist after the Codex task; use the README launch command for repeatable testing.

React panel source parsed and rendered with a mock React runtime: three string sliders, seven buttons and the correct 3.10 m prediction were produced; the 18 N preset issued the expected command. The existing engine emitted state updates for the panel. The loader's simulated failure path tried unpkg, then jsDelivr, then loaded the local React UI script. Actual CDN loading and layout in Chrome remain unverified.

The physics agent's code review caught and prompted fixes for multiple-number commands (which previously could select the first number), non-finite model constants, and the force-margin wording at rest. Additional assertions cover the first two cases.

On 2026-11-30, the UI revision's new stylesheet was served through the Windows launcher with HTTP 200, while `/.env` remained HTTP 404. Source inspection confirmed the string scene retains at least 330 px of height on small screens, allowing the existing calculated block-position animation to fit. After Hrishi's branch was fetched, the fixed mobile microphone dock was removed and the React fallback/topic controls were assigned separate rows. The browser host was unavailable, so layout, animation smoothness, focus order and microphone feedback after this combined revision still need visual QA.
The user supplied `image.png` showing the desktop voice console overlapping the React controls and results during scroll. Source inspection traced this to `.voice-card { position: sticky }` in `style-v3.css`; the rule was removed and the local stylesheet returned HTTP 200. The screenshot is evidence of the defect before this last fix, not proof that the new layout has been visually verified.

## Manual interaction procedure

1. Start with `docker compose up` or the Windows `serve.ps1` launcher, open localhost:8080, and record page load. Open `/tests.html` and `/integration.html`; record exact pass counts and any failure.
2. In text fallback, set 5 N, run A, set μ=.4, run B and compare. Confirm each run's settings remain fixed and the difference says 3.92 m less.
   Also test the default hanging-string journey: run at 12 N, change pull to 18 N, run B and compare. Confirm the string visibly snaps and the block reaches the floor. Check the dashed preview, force diagram, causal steps, live readout and replay.
3. Type `No, force ten newtons`; confirm friction stays .4. Type `Increase friction`; confirm it asks for a coefficient and settings do not change. Restart and confirm defaults and cleared runs.
   In projectile, set 45°, run, change to 30°, run and compare the landing point and range. In spring, run at 4 N/m, change to 16 N/m, run and compare the two cycles and periods.
4. Repeat on a supported browser with a real microphone: English, Hindi, Hinglish, correction and ambiguity. Record device, browser/version, selected language, exact recognised transcript, permission/network behavior, result and TTS behavior. Do not substitute text input for this check.
5. Test denied microphone, keyboard-only navigation, screen reader status messages and a narrow mobile viewport.

## Known unverified gates

- Browser UI and real microphone speech on a Web Speech API-enabled browser (e.g., Chrome) remain to be tested live.
- Phone viewport and screen reader (TalkBack/VoiceOver/NVDA) were not yet tested on physical hardware.

## Verified Docker & browser check (2026-11-30, Hrishi — Pop!_OS)

- `docker compose up` built `bololab-bololab:latest` cleanly in 12.6s with no API keys and served `http://localhost:8080` via `nginx:1.27-alpine`.
- `/tests.html` passed **54/54** in the live container.
- `/integration.html` passed **19/19** interaction checks in the live container.
- On `/`, the React Interactive Lab panel loaded (`1/2 saved runs`), Hanging block + string Run A (`12.00 N` pull / `15.00 N` strength / `1.00 kg` mass) held and ended at `3.10 m`, and the no-microphone fallback disabled **Speak** with the unavailable-recognition notice while text fallback (`"Run the experiment"`) and speech synthesis (`"Finished speaking."`) succeeded.
- Fixed a minor horizontal overflow on `#language` `<select>` inside `.voice-card` (`style-v2.css`).

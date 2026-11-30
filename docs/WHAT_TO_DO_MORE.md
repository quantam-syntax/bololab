# What to do next

## Immediate deadline handoff, 2026-11-30

- Codex implemented the dilution and buoyancy topics. Hrishi's immediate role is an independent fresh-clone, browser and device review using `docs/HRISHI_TASKS.md`; he should not rebuild the same topics.
- Ganesh supplied the real Force + friction screen recording. Review the 42.3-second local cut at `../video-assets/output/bololab-brag.mp4` **with sound**; edit notes are beside it. A physical-setup opening is still optional and absent. The cut was made without the Brag CLI and is not uploaded. The required YouTube video must demonstrate the working app in no more than three minutes; the original 1:50 recording may serve after review.
- Also review the 74-second animated six-mode explainer at `../video-assets/output/bololab-six-modes-explainer.mp4`. It labels the six opening scenes as illustrations and uses the real Chrome voice run at the end. It is under three minutes, but its audio and suitability as the required working-product demo still need Ganesh's review. Notes are at `../video-assets/output/EXPLAINER_NOTES.md`.
- **Chosen submission video plan:** Ganesh records and presents the YouTube demo himself using `docs/DEMO_SCRIPT.md`. It gives all six labs a visible moment, with one full spoken Force + friction A/B comparison. Rehearse, record under three minutes, review with sound, and verify YouTube playback while signed out. The Brag promo is dropped.
- Confirm the new six-topic version in Chrome: `/tests.html` and `/integration.html`, mobile layout, dilution fill, buoyancy equilibrium, text correction and ambiguous command, then live microphone and TTS. The current 101/101 and 28/28 results are simulated, not a substitute for this check.

## Earlier parallel work

- Hrishi: review the implemented labs using `docs/HRISHI_TASKS.md` and send any defects with browser/device evidence.
- Ganesh: place original physical-project footage and a clean real Chrome voice-flow recording in the workspace's `video-assets/raw/` folder. Follow `docs/BRAG_VIDEO_PLAN.md` for the short promo. The required under-three-minute YouTube demo still needs its own real working-product recording.

**Model result:** MuRIL training ran on the local RTX 5060, but the calibrated checkpoint scored 0.460 macro F1 and 0.411 valid-command recovery on the 100 held-out team-authored templates. It failed the acceptance gate and remains outside the app. Review `data/intent-muril-report.json`; collect consented Hindi, English and Hinglish speech transcripts for a genuinely independent later evaluation. Increase varied training data before another fine-tuning attempt, and compare against the shipped parser/classifier. Do not present the checkpoint as a reliable command model.

**Real data next step:** A one-person pilot now has 12 reviewed transcripts: nine marked English and three Hinglish. Continue collecting varied phrasing with the intended setting named in each command; when possible, add at least two more consenting speakers, each covering force, friction and unclear/no-change commands. Use the same anonymous code on return visits; the current two codes are linked privately as one person. Keep exports in ignored `data/private/exports/`, run `tools/prepare_real_data.py`, inspect its private manifest, then consider another MuRIL run on the private split. Evaluate the shipped baseline on the *same* speaker test set before any promotion claim. See `VOICE_DATA_COLLECTION.md`.

1. For immediate Windows use, run `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\start.ps1` from the project folder; it chooses a free port and opens the app. The local-clone check passed, but the public GitHub push is still pending. From normal PowerShell in `submission/`, run `git push -u origin main`, verify the repository while signed out, then clone its URL into a new empty folder and run `docker compose up --build` on a Docker-equipped machine. If Docker is unavailable, use the included Windows launcher and record that Docker itself remains unverified.
2. Run both `/tests.html` and `/integration.html` in a browser, then manually exercise the React sliders and presets, all six animated A/B journeys, correction, ambiguity, topic switching, replay and reset. Confirm predicted and final values agree with the animation. Check that the React panel appears when online and legacy controls remain if both CDNs fail. Record evidence in `TEST_PLAN_AND_RESULTS.md`.
3. Test a real microphone in desktop Chrome/Edge and, if possible, Android Chrome on localhost or HTTPS. Test `en-IN` and `hi-IN` separately. Document actual transcript, errors, animation and TTS voice behavior.
4. Review the mobile layout, keyboard navigation and screen reader announcements.
5. Review the updated five-page PDF pitch deck at `output/pdf/BoloLab-pitch-deck.pdf` for team approval, then upload it through the dashboard. Page rendering and text checks passed in this workspace; upload has not occurred.
6. Record and upload a truthful ≤3-minute YouTube demo, public or unlisted.
7. Create a public GitHub repository, check it starts with no keys, and verify the link while signed out. A live link is optional.
8. Team lead submits the GitHub, YouTube and PDF links in the hackathon dashboard and records confirmation. Verify any additional dashboard rules.
9. After submission, decide whether to expand chemistry and physics further. Every new lab needs reviewed assumptions, known-value tests, calculated animation, voice correction/clarification and saved-run comparison. Organic chemistry is future scope.

# What to do next

## Parallel work started 2026-11-30

- Hrishi: follow `docs/HRISHI_TASKS.md` on a separate branch, starting with the reviewed dilution spec, then a density/buoyancy spec and lab. Send the branch and test output for review; new topics are not yet in the demo.
- Ganesh: place original physical-project footage and a clean real Chrome voice-flow recording in the workspace's `video-assets/raw/` folder. Follow `docs/BRAG_VIDEO_PLAN.md` for the short promo. The required under-three-minute YouTube demo still needs its own real working-product recording.

**Model result:** MuRIL training ran on the local RTX 5060, but the calibrated checkpoint scored 0.460 macro F1 and 0.411 valid-command recovery on the 100 held-out team-authored templates. It failed the acceptance gate and remains outside the app. Review `data/intent-muril-report.json`; collect consented Hindi, English and Hinglish speech transcripts for a genuinely independent later evaluation. Increase varied training data before another fine-tuning attempt, and compare against the shipped parser/classifier. Do not present the checkpoint as a reliable command model.

**Real data next step:** A one-person pilot now has 12 reviewed transcripts: nine marked English and three Hinglish. Continue collecting varied phrasing with the intended setting named in each command; when possible, add at least two more consenting speakers, each covering force, friction and unclear/no-change commands. Use the same anonymous code on return visits; the current two codes are linked privately as one person. Keep exports in ignored `data/private/exports/`, run `tools/prepare_real_data.py`, inspect its private manifest, then consider another MuRIL run on the private split. Evaluate the shipped baseline on the *same* speaker test set before any promotion claim. See `VOICE_DATA_COLLECTION.md`.

1. For immediate Windows voice testing, run `powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\serve.ps1` from the project folder and open `http://localhost:8080` in Chrome instead of `file://`. Also run `docker compose up` on a Docker-equipped machine and confirm the home page loads from that path.
2. Run both `/tests.html` and `/integration.html` in a browser, then manually exercise the React sliders and presets, all four animated A/B journeys, correction, ambiguity, topic switching, replay and reset. Confirm the predicted trajectory or endpoint, motion factors, causal steps, live readout and animation agree with the numerical outcome. Check that the React panel appears when online and the legacy controls remain if both CDNs fail. Record evidence in `TEST_PLAN_AND_RESULTS.md`.
3. Test a real microphone in desktop Chrome/Edge and, if possible, Android Chrome on localhost or HTTPS. Test `en-IN` and `hi-IN` separately. Document actual transcript, errors, animation and TTS voice behavior.
4. Review the mobile layout, keyboard navigation and screen reader announcements.
5. Open and visually review the generated PDF pitch deck. Check text extraction in a PDF viewer and revise any layout issue before submission.
6. Record and upload a truthful ≤3-minute YouTube demo, public or unlisted.
7. Create a public GitHub repository, check it starts with no keys, and verify the link while signed out. A live link is optional.
8. Team lead submits the GitHub, YouTube and PDF links in the hackathon dashboard and records confirmation. Verify any additional dashboard rules.
9. After the Round 2 core flow is verified, confirm with Hrishi whether he will own chemistry and additional physics topics beyond the four implemented physics labs. For each new lab, require reviewed assumptions and known-value calculation tests, animation consistent with results, voice variable changes with correction and clarification, and a calculated saved-run comparison. Keep this as proposed future work until ownership and implementation are confirmed.

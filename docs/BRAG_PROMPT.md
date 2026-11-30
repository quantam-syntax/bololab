# Brag prompt for BoloLab

**Prepared 2026-11-30.** This is the original paste-ready Brag brief. Ganesh then supplied a 1:50 Chrome recording in the workspace root. A **42.3-second local MP4** was rendered from that actual recording at `../video-assets/output/bololab-brag.mp4`, with cut notes at `../video-assets/output/EDIT_NOTES.md`. The Brag CLI was unavailable, so Windows MediaComposition produced the file. It has not been approved, uploaded or submitted. This brief remains available if the team later wants a Brag CLI remake. The short promo is separate from the required YouTube working-product demo (three minutes or less).

## Assets to select before running

- **Required:** a clean landscape screen recording of the actual BoloLab Chrome session showing the selected Force + friction topic, microphone result/transcript, setting readback, moving block, Run A, a friction-only change, Run B and the comparison. The actual voice should be audible if captured.
- **Optional:** Ganesh's original 4–8 second landscape clip or photo of his block/string or buoyancy apparatus, and a one-sentence description of what it depicts. Use at most three seconds in the opening. Do not imply that it is a recording of the force-and-friction simulation.
- Place raw assets in `../video-assets/raw/` relative to the public `submission/` project. Never copy private transcripts, recordings of other people, secrets or unrelated desktop media into the composition. Do not use `image.png`, which records an old UI overlap.

If the real app recording is absent, **do not render a final product video**. If the physical clip is absent or does not fit visually, open on the BoloLab title instead.

## Paste into the agent running the full `/brag` workflow

```text
/brag --full --tone polished --format landscape --duration 22 --title "BoloLab"

Create a 22-second, 16:9 BoloLab promo using this public project as the source of product facts. Use the real Chrome screen recording in ../video-assets/raw/ for the working product scenes. If Ganesh has supplied and identified his own physical setup clip there, use up to three seconds of it as the opening. If the full Brag workflow cannot place that video clip faithfully, render the app portion and leave a clearly named three-second opening slot for a later manual edit; never substitute stock or generated footage as his real project.

Story: a student speaks a Hinglish change; BoloLab shows what Chrome actually transcribed, updates only force, animates the calculated block motion, saves two runs, and compares the real saved values. The main proof is the existing Force + friction journey. Do not showcase chemistry dilution or buoyancy as working until their code and browser checks are complete.

Timing:
00:00-00:03  User-owned physical setup clip, if supplied, or clean BoloLab title. Text: "Physics starts with a question." No claim that the physical shot is the simulated experiment.
00:03-00:08  Actual Chrome recording of the spoken "Force paanch newton karo" moment. Show the real recognised transcript, the 5 N readback and the microphone state. Preserve the actual voice; do not replace the transcript with the intended phrase.
00:08-00:13  Actual calculated block animation and live distance readout from that same recording. Text: "Say a change. See the motion."
00:13-00:18  Run A, the friction-only update, Run B and the on-screen comparison. Text: "Compare what changed." Crop or zoom only if all settings and results remain legible.
00:18-00:22  BoloLab title over a clean frame from the app. Text: "BoloLab — say it, see it move."

Visual direction: polished and warm, not flashy. Use the app's deep navy/teal, mint and coral palette and its existing type treatment. Make captions readable on a phone, use one restrained music bed below the real voice, and avoid fast cuts that hide motion or numbers. Do not add AI narration unless Ganesh approves a reviewed script.

Truth gate: use only transcript and numerical values visible in the selected real recording. The known default model can produce 6.08 m at friction 0.2 and 2.16 m at friction 0.4 with 5 N force, 1 kg and 2 seconds; still verify these values against the captured UI. No fake UI states, invented user reaction, proven-learning claim, Wispr API claim, trained-model claim, or unimplemented topic. Label any purely illustrative graphic as illustration. Do not publish or upload the output.

Deliver brag.mp4, the composition plan, a poster frame and share copy for review. Before handoff, inspect the whole video at normal speed and paused frames: readable transcript, true numbers, actual motion, clean crops, no overlap, balanced audio, no private data and exactly 22 seconds.
```

The official Brag README documents the `/brag` workflow, output folder and Node.js 22+/FFmpeg/Hyperframes prerequisites: https://github.com/latent-spaces/brag#readme. If the installed version does not accept `--full`, omit only that flag and retain this brief; `--full` is intended to keep the classic Hyperframes workflow where the skill supports an automatic slim dispatch.

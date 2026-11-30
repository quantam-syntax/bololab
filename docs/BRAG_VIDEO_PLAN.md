# BoloLab Brag video brief

**Archived for submission planning:** Ganesh decided to drop Brag and record the required YouTube demo himself. Use [DEMO_SCRIPT.md](DEMO_SCRIPT.md) as the current video plan. The existing local promo files remain for reference; no upload is claimed.

**Status (2026-11-30):** Ganesh supplied a real Chrome recording. A 42.3-second local promo cut is at `../video-assets/output/bololab-brag.mp4`; `../video-assets/output/EDIT_NOTES.md` records the source moments. It was rendered with Windows MediaComposition because the Brag CLI was unavailable. Visual sample frames and video/audio tracks were checked; a full sound review and Ganesh's approval remain. No upload or submission is claimed. This short promo is separate from the required YouTube demo that must show the real app working in no more than three minutes.

Ganesh then requested an animated overview of the modes followed by the real recording. The **74-second six-mode explainer** is at `../video-assets/output/bololab-six-modes-explainer.mp4`, with a scene timeline and review notes at `../video-assets/output/EXPLAINER_NOTES.md`. The six mode scenes are labelled illustrations; the final app footage is real. The current app has six modes, rather than five. The animated section uses on-screen captions and original instrumental music, with no spoken narration.

The **paste-ready command and earlier 22-second shot script** are in [BRAG_PROMPT.md](BRAG_PROMPT.md). The actual cut is 42.3 seconds because it preserves more of the real voice commands, motion and comparison. The new dilution and buoyancy labs are implemented but awaiting independent browser/device review, so the video stays with the demonstrated Force + friction voice journey.

## One-sentence story

A student says a physics change in Hinglish, sees the calculated block move, then compares two real saved runs. BoloLab makes that cause and effect visible and spoken back.

## Source and truth rules

- Use the public-only `submission/` app code as the Brag source. Do not scan or display `data/private/`, voice exports, model checkpoints, secrets, or unrelated desktop files.
- Show actual app UI or explicitly labelled concept graphics. Do not recreate a fake transcript, invented run result, fake learning outcome, or an unverified new lab.
- Use only the user's own physical-project photo/clip if they supply it and confirm what it shows. If none is available, use app visuals only. Do not label stock or generated imagery as the user's project.
- Show a short, legible Hinglish example and the resulting animation. Any number in the final video must match the actual recorded app state. The default friction example is 5 N force, mass 1 kg, two seconds, friction 0.2 versus 0.4: 6.08 m versus 2.16 m, but recheck visible values in the selected footage before rendering.
- The browser microphone uses Web Speech recognition. Wispr Flow Pro is a building tool, not the app's speech API. Do not say the app is powered by Wispr or that the experimental MuRIL checkpoint runs in production.

## Cut: 22 seconds, 16:9, polished

| Time | Picture | On-screen text / sound |
|---|---|---|
| 0:00–0:03 | User-owned real-world clip or photo of the actual learning setup, if supplied; otherwise BoloLab title on a clean dark background. | “What if physics could answer your voice?” One quiet music rise. |
| 0:03–0:08 | Real app screen: microphone, recognised Hinglish command and force changing to 5 N. | Show the transcript as Chrome actually heard it. Preserve the user's recorded voice if supplied. |
| 0:08–0:13 | Calculated block animation and live distance readout, framed large enough to read. | “Say a change. See the motion.” |
| 0:13–0:18 | Run A and Run B cards and the calculated comparison from the same recording. | “Compare what changed.” Highlight one variable and the two result values. |
| 0:18–0:22 | BoloLab mark, actual app interface in background. | “BoloLab — say it, see it move.” Music resolves; no unsupported claim. |

Use restrained transitions and music below the user's real voice. Keep captions readable on a phone. Avoid hiding the command or values with decorative effects. If the physical footage does not visually belong with the app shot, make a clean two-part video: physical opening followed by actual screen recording.

## Real-world assets requested from Ganesh

Place originals outside the public `submission/` repository, in `video-assets/raw/` at the workspace root. The minimum useful material is:

1. **One landscape 4–8 second clip** showing the real apparatus or learning setup that Ganesh wants to connect to BoloLab. A still photo is acceptable if video is unavailable.
2. **One 15–30 second screen recording** of BoloLab on Chrome: actual speech transcript, moving block, saved A/B runs and comparison. Keep browser notifications and personal tabs out of the frame.
3. **Optional 4–8 second clip** of Ganesh speaking the command next to the setup, with clear audio. This is useful for the opening but not required.

Tell the editor what each file depicts and which people appear. A photo of unrelated stock equipment is unnecessary. The existing `image.png` documents a UI overlap and must not be used in the promo.

## Render and review gates

The official `/brag` skill reads project code and writes `brag-output/brag.mp4` plus a plan and share copy. Its full workflow requires Node.js 22+, FFmpeg on `PATH`, and Hyperframes CLI. Those tools were unavailable in the inspected Codex shell; the local cut uses Windows MediaComposition instead. [Official Brag README](https://github.com/latent-spaces/brag#readme).

Before rendering: confirm the app is visually clean after the overlap fix, capture the real voice flow, and identify the approved physical asset. After rendering: watch the full MP4, check every frame for legible text, verify the transcript and numbers against the recording, inspect audio level and ending, and ensure it stays under 25 seconds. Do not use the Brag clip alone as the hackathon working-product demo.

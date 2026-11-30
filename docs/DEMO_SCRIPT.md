# Ganesh's live BoloLab demo

**Prepared 2026-11-30. Target: 2 minutes 20 seconds; hard maximum: 3 minutes.** This is a script to record yourself, with the actual app on screen. The app has **six** idealised labs. Show the topic buttons briefly, then demonstrate one complete, reliable voice flow in Force + friction. Use the values the screen actually shows. This guide is not evidence that a new recording or upload has happened.

## Before recording: 5-minute setup

1. Open Chrome at **`http://localhost:8081/`**. If it does not load, open PowerShell in the workspace and run `powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\serve.ps1 -Port 8081`; keep that window open. If 8081 is occupied by an older app copy, close that server and restart the current `serve.ps1`.
2. Maximise Chrome, set zoom so the **voice console and moving block are readable together**, and close personal tabs and notifications. Use a quiet room and headphones if the app's reply could feed back into your microphone.
3. Select **Force + friction**, select **Hinglish (experimental)**, and press **Restart lab**. Check that force is 5 N, friction is 0.20, mass is 1 kg, and both run cards are empty. The 2-second run and idealised assumptions should be visible.
4. Make a **five-second test recording** with the same recorder you will use for the final take. Play it back. Confirm the screen text, your microphone, and the app's spoken reply are audible. Record a landscape 16:9 screen if possible.
5. Rehearse the four speech commands below once. Press **Speak** for each one, wait for the listening state, say the command once, then pause. Wait for recognition and the app's reply to finish before your next line. The browser may transcribe Hinglish imperfectly; show the real transcript.

## Read-aloud and action script

**Narration** is said to the video audience. **Command** is said only after you press the app's Speak button. Do not narrate while it is listening.

| Target time | Your action | What to say |
|---|---|---|
| 0:00–0:15 | Show your face briefly if convenient, then the app title and six topic buttons. | **Narration:** “Hi, I'm Ganesh. This is BoloLab, a voice-first science lab. It has six idealised topics, from strings and motion to dilution and buoyancy. I'll show one complete experiment.” |
| 0:15–0:30 | Select **Force + friction**. Point to force, friction, mass, time and the idealised-model note. Keep the moving block in view. | **Narration:** “Here a one-kilogram block is pushed for two seconds. BoloLab calculates its motion, so the animation and comparison use the same numbers.” |
| 0:30–0:52 | Press **Speak**. Wait for “Listening”. Speak, then let the app show its actual transcript and animated preview. | **Command:** “Force paanch newton karo.” **After its reply:** “It understood five newtons, and the block moves to the calculated distance.” |
| 0:52–1:12 | Press **Speak**, say the command and let the run finish. Show the Run A card. | **Command:** “Run the experiment.” **After its reply:** “Run A is saved with these exact settings.” |
| 1:12–1:37 | Press **Speak**. Show the friction value changing while force remains 5 N; allow the unsaved preview to move. | **Command:** “Friction zero point four karo.” **After its reply:** “Only friction changed. Force stayed the same. The new preview travels less far.” |
| 1:37–2:05 | Press **Speak**. Wait for Run B, then scroll to show both saved cards and the comparison bar. Keep this screen visible for at least five seconds. | **Command:** “Run again and compare.” **After its reply:** “Run A travelled 6.08 metres; Run B travelled 2.16 metres. With more friction, it travelled 3.92 metres less.” Say these numbers **only if they match the displayed cards**. |
| 2:05–2:20 | Show the comparison, text fallback, and idealised-model label. | **Narration:** “The calculation runs without an API key. The microphone uses browser speech recognition, and there is a text fallback. BoloLab lets a student say a change, see its effect, and compare saved runs.” |

**Optional 10-second extra, only if the take is under 2:40 and you rehearsed it:** say “Increase friction” with no number. Show that BoloLab asks for a value and does not change the setting. Skip this if it disrupts the clean comparison shot.

## If something goes wrong during a take

- **Chrome mishears a command:** pause, point to the displayed transcript, and retry the same command once. If it fails again, restart the take. Do not replace the visible transcript with a fake caption.
- **Microphone permission or network error:** show the error and use the labelled text fallback. Say, “Speech recognition is unavailable in this browser session, so I am using the text fallback.” Do not call that a successful voice demo.
- **Displayed numbers differ:** read the actual Run A, Run B and difference from the screen. The 6.08/2.16/3.92 m example assumes 5 N, friction 0.20 then 0.40, 1 kg and 2 seconds.
- **You run out of time:** skip the optional clarification and shorten the opening. Keep the live command, animation, both saved runs and calculated comparison.

## After recording

1. Watch the whole file with sound. Verify the real commands, recognised transcript, moving block, Run A/B settings and calculated difference are visible and readable. Remove any personal notification or tab from the frame.
2. Check the exported duration is **at most 3:00** and that it plays from start to finish. A continuous take is ideal; simple cuts are fine if they do not fake a result.
3. Upload to YouTube as **public or unlisted**. Open the link while signed out and confirm playback. Do this only when the team is ready to publish. The short animated explainer is optional supporting material; the required video must show the product working.
4. Save the YouTube link for the Round 2 dashboard alongside the public GitHub link and PDF pitch deck. Do not mark submission complete until the dashboard confirms it.

**Accuracy:** The first four topics were independently checked in a browser earlier. The new dilution and buoyancy labs have deterministic and simulated interaction checks but still need independent real-browser/microphone review. Wispr Flow Pro is a team dictation aid, not the app's microphone API. No trained MuRIL checkpoint runs in this app.

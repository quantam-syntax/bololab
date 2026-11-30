# Ganesh's all-six-labs YouTube demo

**Updated 2026-11-30. Target 2:40; hard maximum 3:00.** Record and present this yourself. The app has **six** idealised labs. Give five a short visual preview, then prove the complete voice journey in **Force + friction**. The Brag promo is dropped from the submission plan. This script is prepared; no new recording, YouTube upload or dashboard submission is claimed.

## Prepare the screen

1. Open **`http://localhost:8081/`** in Chrome. If it is unavailable, start the current app from the workspace with `powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File .\serve.ps1 -Port 8081` and keep that PowerShell window open.
2. Maximise Chrome. Set zoom so the controls and animation are readable. Close personal tabs and notifications. Record landscape screen and microphone audio; the app's spoken reply should also be captured.
3. Make a five-second test recording and play it back with sound. Check the microphone, app audio and readable values. Rehearse the quick topic buttons and four voice commands once before recording the final take.
4. Start at **Hanging string**. The React panel needs internet to load; if it does not appear, use the original topic buttons and type the listed preset command into the labelled text fallback. The actual simulation does not require the React CDN.
5. For the short tour, clicking a **Try a change** preset starts an unsaved calculated preview. Let the visible animation move, then switch topics. Do **not** run and compare every topic. If app speech slows the tour, turn **Voice off** for these previews and turn it back **on** before the friction voice demonstration.

## Exact recording sequence

**Narration** goes to the judges. **Command** is spoken only after pressing the app's **Speak** button and seeing “Listening”. Keep your narration quiet while the microphone is active.

| Time | On-screen action | Say this to the judges |
|---|---|---|
| **0:00–0:10** | Show the BoloLab title and topic choices. | “Hi, I'm Ganesh. BoloLab is a voice-first science lab. It has six idealised experiments. I'll show each question briefly, then one complete voice-controlled comparison.” |
| **0:10–0:20** | **Hanging string:** click **String snaps - 18 N**. Show the falling block. Text fallback if needed: `Set pull to 18 newtons`. | “For a hanging load, we can change the pull and see whether the string holds or breaks.” |
| **0:20–0:29** | **Projectile:** click **30 degree launch**. Show the ball's arc and landing marker. Text: `Set angle to 30 degrees`. | “For a thrown ball, change the launch angle and see its path and range.” |
| **0:29–0:38** | **Spring + mass:** click **Stiff spring - 16 N/m**. Show oscillation and period. Text: `Set stiffness to 16`. | “For a spring, stiffness changes how quickly the mass oscillates.” |
| **0:38–0:47** | **Dilution:** click **Add 400 mL water**. Show the beaker fill and concentration readout. Text: `Add 400 milliliters of water`. | “In dilution, adding water increases volume and lowers concentration.” |
| **0:47–0:58** | **Buoyancy:** click **Floats - 60 g**, then **Sinks - 120 g**. Show the block's two endpoints. Text commands if needed: `Set object mass to 60 grams`, then `Set object mass to 120 grams`. | “In buoyancy, object and liquid density decide whether the block floats or sinks.” |
| **0:58–1:08** | Select **Force + friction**, press **Reset/Restart lab**, choose **Hinglish**, and turn **Voice on**. Show the 1 kg, 2 s idealised assumptions. | “Now here's the complete voice journey: same push, two friction settings, and a calculated comparison.” |
| **1:08–1:27** | Press **Speak**. Wait for “Listening”, then speak the command. Show the actual transcript, 5 N readback and moving block. | **Command:** “Force paanch newton karo.” After the reply: “BoloLab shows what it heard and animates the predicted motion.” |
| **1:27–1:44** | Press **Speak**; let Run A finish and show its saved card. | **Command:** “Run the experiment.” After the reply: “Run A is saved with these settings.” |
| **1:44–2:06** | Press **Speak**; show friction become 0.40 while force stays 5 N. Let the unsaved preview move. | **Command:** “Friction zero point four karo.” After the reply: “Only friction changed; the force stayed the same.” |
| **2:06–2:32** | Press **Speak**; let Run B finish. Scroll to both saved cards and the comparison bar. Hold them on screen for five seconds. | **Command:** “Run again and compare.” After the reply: “Run A travelled 6.08 metres, Run B 2.16 metres: 3.92 metres less with more friction.” Say those numbers **only if the cards show them**. |
| **2:32–2:45** | Leave the comparison and text fallback visible. | “The calculation runs without an API key. Browser speech recognition controls the experiment, with a text fallback when speech isn't available. The animations are idealised teaching models.” |

This leaves about 15 seconds for natural pauses while staying under 3:00. If narration or app replies take longer, shorten the five-topic tour; keep the real voice command, animation, saved Run A/B and comparison.

## If a take goes wrong

- **Speech misheard:** show the real transcript and retry once. Restart the take if needed. Do not edit in a cleaner transcript or fabricated result.
- **Microphone unavailable:** show the error, use the clearly labelled text fallback, and say that speech recognition was unavailable in this browser session. Do not call that a working voice demo.
- **Different numbers:** read the actual saved values. The 6.08/2.16/3.92 m example assumes 5 N, friction 0.20 then 0.40, mass 1 kg and time 2 seconds.
- **React panel missing:** use the original topic buttons and type the preset commands above. Mention that the React controls need CDN access only if it matters in the take.
- **Time over 3:00:** cut tour narration or one preview. Do not cut away the main comparison proof.

## After recording

1. Watch the exported video from beginning to end **with sound**. Verify all six topics are visible, the previews move, the voice transcript is genuine, the force stays fixed across the A/B comparison, and the three numbers match the screen. Remove any personal tab or notification.
2. Check the file is **3:00 or shorter**. A continuous take is best; simple edits are acceptable if they do not misrepresent the working app.
3. Upload this working-product demo to YouTube as **public or unlisted**, then open the link while signed out. Save that link for the Round 2 dashboard with the public GitHub link and PDF deck. The prior Brag and animated promo files are optional local artifacts and are **not** the submission video plan.

**Accuracy limits:** The new dilution and buoyancy labs have deterministic and simulated interaction checks but still need independent real-browser/microphone review. In this demo they get short button-driven visual previews; the complete spoken flow is Force + friction. Wispr Flow Pro is a team dictation aid, not this app's microphone API. The unpromoted MuRIL checkpoint is not used by the app.

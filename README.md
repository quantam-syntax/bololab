# BoloLab

BoloLab is a voice-first, animated science prototype for the Scaler × Wispr Flow “India Runs on Voice” hackathon. Choose **Hanging block + string**, **Force + friction**, **Projectile motion**, **Spring + mass**, **Chemistry: dilution**, or **Density + buoyancy**; change a variable, watch the calculated visual state, and compare two saved runs. A React control panel adds sliders, presets and Run/Compare buttons; deterministic calculation and animation remain local JavaScript. A small supervised intent classifier handles selected Hinglish phrases missed by the strict parser in the original physics labs. It has English, Hindi and experimental Hinglish choices plus a text fallback. Speech recognition depends on the browser and device; one user reported that the spoken Hinglish force change, animation and Run A/B comparison worked on their device. Broader microphone support, including the two new labs, is unverified.

## Start in one command, without keys

**Windows PowerShell (no Docker needed):** From this project folder, run:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\start.ps1
```

The built-in launcher picks a free localhost port (starting at 8080), opens the app in your default browser, and prints its URL. Keep that PowerShell window open while using BoloLab; `Ctrl+C` stops it. This runs the real app, not a mock voice recognizer. Chrome microphone permission and network access may still be needed for speech recognition. If the browser does not open automatically, visit the URL printed by the launcher.

For a clean checkout on the same computer, use a new empty folder outside your current copy:

```powershell
git clone https://github.com/quantam-syntax/bololab.git bololab-fresh
cd bololab-fresh
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\start.ps1
```

The public GitHub link must contain the latest commit for this to test the submitted code. If you have Docker, use `docker compose up --build` instead of the final PowerShell command; that is the evaluator's one-command path. The Windows launcher is a convenience for local use and auto-opens the browser after the server binds.

**Docker Compose (the hackathon build path):** Install Docker Desktop or another Docker Compose implementation. From this folder, run:

```sh
docker compose up --build
```

Open `http://localhost:8080`. No API key, account, separate build step, package install inside the project, or backend is required. Stop with `Ctrl+C`. Compose builds a small Nginx image containing only the app, tests, README and docs; local `.env` files are not served. A live deployment needs HTTPS for reliable microphone permissions. The app does not use Wispr Flow's API.

The React control panel loads pinned React 18.3.1 UMD scripts from unpkg, with jsDelivr as a second source, so **that enhancement needs internet access**. If both CDNs fail, the app displays a fallback notice and keeps the original topic/settings controls, voice, text and simulation available. This dependency has no API key or subscription.

The Windows launcher calls the included `serve.ps1`, which serves only an explicit list of app files. It was tested locally with HTTP 200 for the app and assets and HTTP 404 for `.env`. If another program is already on 8080, use the port printed by `start.ps1` for the test and collector URLs below.

Opening `index.html` as `file://` can show text results while microphone recognition fails or behaves inconsistently. Use localhost or HTTPS for voice testing. Speech recognition may still need network access and browser support. If Speak fails, read the input status/error shown next to the transcript; if only spoken output fails, press **Hear reply again** and read the output status.

## Try the hanging-string journey

1. Choose the speech language and press **Speak**, or type into the text fallback.
2. Say/type `Set pull to 12 newtons`. The block immediately animates a preview and reads back pull, strength and mass. The run is not saved until you say `Run`.
3. Say/type `Run the experiment`. Run A rises from 2.00 m to **3.10 m**.
4. Say/type `Set pull to 18 newtons`. The preview predicts a snap because strength is 15 N.
5. Say/type `Run again and compare`. Run B snaps and falls to **0.00 m**; BoloLab says it ended **3.10 m lower** and identifies which run snapped.
6. Try `No, pull ten newtons` for a correction. `Increase pull` asks for a number without changing the settings.

The **Replay latest run** button replays the last saved result without changing current settings. The force diagram and event steps show the saved run during replay. A third run begins a new A/B pair.

**String model:** A 1 kg block begins 2 m above the floor in a 4 m tall stage. An ideal winch applies constant upward string tension for 1 second. Gravity is 9.8 m/s². If pull exceeds the selected breaking strength, the string snaps immediately and the block free-falls. Otherwise acceleration is `(pull − mass × gravity) / mass`. Position is calculated as `initialHeight + ½at²`, capped at the floor/ceiling; impact stops the block with no bounce. This is a teaching simplification, not a general rope simulator.

## Try force and friction

Select the second topic, or say/type `Open friction topic`. Say/type `Apply a force of five newtons`, run A (**6.08 m**), set `friction 0.4`, then run and compare B (**2.16 m**, **3.92 m less**). A 1 kg block starts at rest on a level surface for 2 seconds with gravity 9.8 m/s² and friction μmg. If force does not exceed friction, it stays still; otherwise acceleration is `(F−μmg)/m` and distance is `½at²`. Static and kinetic friction are deliberately treated alike.

## Try projectile motion and spring + mass

Choose **Projectile motion**, or type `Open projectile topic`. Run the default 10 m/s, 45° launch, then type `Set angle to 30 degrees` and `Run again and compare`. The idealised no-drag projectile launches and lands at ground level. The calculated default range is **10.20 m**, and the 30° run lands about **8.84 m** away. The dashed trajectory and moving ball use the same position function.

Choose **Spring + mass**, or type `Open spring topic`. Run with the default 1 kg mass, 4 N/m stiffness and 0.5 m amplitude. Type `Set stiffness to 16`, then `Run again and compare`. The idealised undamped period changes from **3.14 s** to **1.57 s**. The block animates two cycles using `x(t) = A cos(√(k/m)t)`.

## Try dilution and buoyancy

Choose **Chemistry: dilution** or type `Open dilution topic`. With 1 M stock solution and 100 mL stock volume, run A at 0 mL added water (1.00 M), then type `Add 400 milliliters of water` and `Run again and compare`. Run B is 0.20 M, 0.80 M lower. The beaker height and colour use the same calculated intermediate state. This model assumes additive volumes, instant uniform mixing and no chemical reaction. It is not wet-lab guidance.

Choose **Density + buoyancy** or type `Open buoyancy topic`. A 60 g, 100 cm³ uniform block in a liquid of density 1 g/cm³ floats with 60% submerged. Type `Set object mass to 120 grams`, run A (sinks), then `No, object mass 60 grams` and run B (floats). The visible waterline and block endpoint represent idealised equilibrium, not a timed fluid simulation. A block sinks when its density exceeds the liquid density; otherwise its submerged fraction is object density divided by liquid density. Both labs use strict deterministic commands with English, Hindi and Hinglish examples, correction and clarification. Their microphone behavior still needs a real browser/device check.

The supervised intent model in `src/intent-model.js` trains locally from **25 authored command examples** and was checked against **five held-out examples**. It acts only when the strict parser returns unknown, and uncertain or invalid commands do not change settings. It is a small command classifier, not a physics tutor or custom speech recognizer. See [the ML decision](docs/ML_RL_DECISION.md).

## Train and evaluate command understanding

The separate experimental training corpus is generated from team-authored English, Hindi and Hinglish templates. It has **210 training, 90 validation and 100 held-out test examples** across nine setting labels plus `unknown`. Numeric variants of one template are correlated; validation and test use different templates. This is **not student data** or evidence of real microphone accuracy.

With Node.js installed, regenerate and evaluate the dependency-free local baseline:

```sh
node tools/build-intent-data.js
node tools/train-intent-local.js
```

Results go to `data/intent-local-report.json`; weights go to ignored `artifacts/`. The latest local model reached **0.661 macro F1** on the held-out templates and predicted a setting for **three `unknown` commands**, so it is **not connected to the app**. These are classifier errors, not observed app updates. The currently shipped parser/classifier remains the keyless path. A negated-command bug exposed by this corpus was fixed and has regression checks.

The pretrained-model experiment uses Google's [MuRIL base](https://huggingface.co/google/muril-base-cased). On Windows, open a normal PowerShell window in this folder and run:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\train-muril.ps1
```

If the 8 GB GPU runs out of memory, rerun with `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\train-muril.ps1 -BatchSize 2`. On a fresh machine, install Python 3.11+ and run `python -m venv .venv` first. The script checks for CUDA, fine-tunes only setting intent, selects its confidence threshold using validation data, evaluates the untouched test set, and writes `data/intent-muril-report.json` plus an ignored checkpoint. If the model is already cached but this shell cannot reach Hugging Face, run `$env:HF_HUB_OFFLINE='1'; .\.venv\Scripts\python tools/train_muril.py` to train without network checks. The app will use a new model only after at least **0.85 macro F1**, **10 percentage points more valid-command recovery** than the shipped baseline, and **zero false action predictions on `unknown` commands** in the held-out set. The team must then test real dictated commands on a supported device. MuRIL was fine-tuned on the 210 team-authored training examples using the local RTX 5060, but the calibrated checkpoint reached only **0.460 macro F1**, **0.411 valid-command recovery**, and **zero false action predictions** on the 100 held-out examples. It fails the promotion gate and is not connected to the app. See `data/intent-muril-report.json` for the reproducible evaluation and limitations.

## Test

Open `http://localhost:8080/tests.html` for deterministic physics, chemistry, buoyancy, parser and intent-model checks, then `http://localhost:8080/integration.html` for interaction checks in a real browser DOM. The integration page tests all six run pairs, correction, ambiguity, topic switching, learned Hinglish input and visible comparisons without using a microphone. The expanded suites passed 101/101 deterministic and 28/28 simulated-DOM interaction checks; the new labs have not yet had an independent real-browser or microphone pass. For manual interaction and speech testing, follow [the test plan](docs/TEST_PLAN_AND_RESULTS.md).

## Collect real voice commands

Open `http://localhost:8080/collect.html` on a browser with speech recognition. This is a separate local research page focused on **force, friction and unclear/no-change commands**, not part of the main lab journey. Each consenting speaker uses an anonymous code, speaks commands, reviews the browser transcript and downloads a JSON export. No audio is saved by BoloLab; the browser's recognition service may process audio online. Keep exports in ignored `data/private/exports/`, never in the public repository. With at least three speakers covering those three choices, prepare speaker-disjoint data and run an **experimental** private training job:

```powershell
.\.venv\Scripts\python tools/prepare_real_data.py
.\.venv\Scripts\python tools/train_muril.py --data-dir data/private/real-v1
```

The collector excludes manually typed or edited entries from the real-speech dataset. Preparation fails if speakers or labels are insufficient. The private training job cannot pass the app promotion gate until the shipped baseline is evaluated on the same private test speakers. See [collection instructions](docs/VOICE_DATA_COLLECTION.md). One speaker has provided a reviewed browser recognition export, but we have not directly observed the microphone session in this workspace.
For a single speaker, run `.\.venv\Scripts\python tools/prepare_real_data.py --pilot` to create an ignored audit set without train/validation/test splits. A one-speaker pilot is useful for finding recognition and command failures, but cannot establish cross-speaker accuracy.

## Project documents

See [docs](docs/PROJECT_BRIEF.md) for scope, [voice and accessibility](docs/VOICE_AND_ACCESSIBILITY.md), [ML/RL decision](docs/ML_RL_DECISION.md), [submission checklist](docs/SUBMISSION_CHECKLIST.md), and [current progress](docs/PROGRESS.md).

The text-readable [Round 2 pitch deck](output/pdf/BoloLab-pitch-deck.pdf) is included for review and upload. It is not a submitted deck until the team uploads it through the dashboard.

No secrets are needed. Public GitHub availability, video upload, deployment and dashboard submission still need team verification.

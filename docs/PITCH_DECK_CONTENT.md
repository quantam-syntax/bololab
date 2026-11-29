# BoloLab pitch deck source text

Draft for a text-readable, five-page PDF. Claims reflect the prototype as of 2026-11-29.

## 1. BoloLab: India Runs on Voice / Inclusive Education

Speak a variable, preview calculated movement and hear the difference between two runs. Four idealised topics: hanging string, force/friction, projectile motion and spring/mass. Team: Ganesh and Hrishi.

## 2. Problem and solution

Target: Hindi/English-speaking science learners who want to explore cause and effect by stating a change aloud. This user need is a hypothesis for testing, not a proven outcome. BoloLab immediately animates an unsaved calculated preview when a setting changes, reads back settings, asks for a number when ambiguous, saves Run A/B on Run, and speaks a comparison calculated from the simulation. Text fallback remains available.

## 3. Users and potential reach

Initial pilot proposal: two classrooms of about 30 students each, with teachers observing. That is a planned 60-student test, not usage. India had 24.80 crore students in the UDISE+ ecosystem in 2023-24, according to the Ministry of Education's 2024-25 annual report. This broad context is not BoloLab's addressable market; grade, curriculum, language, device access and school interest must be validated.

Source: https://www.education.gov.in/sites/upload_files/mhrd/files/document-reports/MoE_AR_En.pdf

## 4. Dependencies, costs and failure plan

Static HTML/CSS/JavaScript with a React control panel loaded from pinned CDN scripts, Nginx via Docker Compose, browser SpeechRecognition and speechSynthesis, deterministic physics/parser and a small local supervised command classifier trained on 25 authored examples. No API key. If React CDN fails, original controls remain. Browser recognition may be unsupported, network-dependent or server-processed. If recognition fails, text drives all experiments. No offline speech claim or Wispr API integration. Models: idealised string, friction, no-drag projectile and undamped spring.

## 5. Launch plan and evidence

First: run a fresh-clone Docker check and real device voice/animation tests. Then invite two teachers to a small classroom pilot, collect consented command transcripts/error rates and short feedback, and revise vocabulary/accessibility. Next: share a hosted HTTPS prototype with educators and expand only after measured use. Current evidence: 52 deterministic checks passed in a JS VM; real microphone, browser animation, phone, Docker startup and classroom impact are unverified. DrawDynamics and PhET are existing related products; BoloLab's multilingual animated A/B flow is a design hypothesis.

# Ganesh tasks

**As of 2026-11-29.** Suggested ownership for team coordination; confirm internally.

1. Test microphone recognition on a real supported browser, starting at `http://localhost:8080` or an HTTPS deployment. Try English, Hindi and Hinglish separately. Record device, browser, exact transcript and outcome in the test plan. Acceptance: the full spoken A/B path and a correction succeed, or limitations are shown honestly in the demo.
2. Use Wispr Flow Pro for dictating prompts, bug reports and demo narration. It is a building aid, not the app's microphone service.
3. Review the PDF pitch text and capture an honest screen recording under three minutes. Acceptance: it shows actual working input and calculated output, labels any text fallback, and has no untested voice claim.
4. As team lead, create the public GitHub repository after checking no secrets, upload the public/unlisted YouTube video, and submit the GitHub, YouTube and PDF links in the dashboard. Acceptance: links open in a signed-out browser and dashboard receipt/status is saved.
5. For the optional model research, recruit at least three consenting speakers in total, each using `/collect.html` with a distinct anonymous code for force, friction and unclear/no-change commands. Keep exports under ignored `data/private/exports/`. Acceptance: each person reviews and exports their own browser transcripts, no private file is committed, and `tools/prepare_real_data.py` produces a speaker-disjoint manifest. No collection has been verified yet.

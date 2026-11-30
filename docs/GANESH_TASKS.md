# Ganesh tasks

**Updated 2026-11-30.** Ganesh supplied a real 1:50 Chrome recording. A local 42.3-second promo cut is ready at `../video-assets/output/bololab-brag.mp4`; it still needs his full audio review. The Brag CLI was unavailable, so the cut was made with Windows MediaComposition. No upload or submission is claimed.

An additional 74-second **six-mode animated explainer** is ready at `../video-assets/output/bololab-six-modes-explainer.mp4`. Its first section uses labelled illustrations and captions; the last section uses the real app recording. See `../video-assets/output/EXPLAINER_NOTES.md`. Review both files with sound and choose which one best serves the judges. The uninterrupted 1:50 recording remains available for a straightforward working-product demo.

Ganesh chose to present the product himself and drop Brag from the submission plan. Follow the revised [all-six-labs YouTube demo script](DEMO_SCRIPT.md): five quick visual previews, then the full Force + friction voice comparison. It targets 2:45 and stays under the three-minute limit with a small pause buffer.

1. Watch the local promo cut with sound. Confirm the source voice and app reply are audible, the cuts are clean, and the displayed browser transcript and 6.08/2.16/3.92 m values are readable. Acceptance: approve the cut for sharing or send precise timestamps to revise. The original 1:50 recording can serve as the required under-three-minute product demo after review.
2. Test microphone recognition for the new labs on a real supported browser, starting at `http://localhost:8081` or an HTTPS deployment. Try English, Hindi and Hinglish separately. Record device, browser, exact transcript and outcome in the test plan. Acceptance: the full spoken A/B path and a correction succeed, or limitations are shown honestly in the demo.
3. Use Wispr Flow Pro for dictating prompts, bug reports and demo narration. It is a building aid, not the app's microphone service.
4. Review the PDF pitch text. Acceptance: the deck's words accurately describe the product, dependencies and launch plan.
5. As team lead, push the local `submission/` repository from normal PowerShell, verify it is public and keyless, upload the public/unlisted YouTube demo, and submit the GitHub, YouTube and PDF links in the dashboard. Acceptance: links open in a signed-out browser and dashboard receipt/status is saved.
6. For optional model research after submission, recruit at least three consenting speakers in total, each using `/collect.html` with a distinct anonymous code for force, friction and unclear/no-change commands. Keep exports under ignored `data/private/exports/`. The current one-speaker pilot is insufficient for speaker-disjoint evaluation.

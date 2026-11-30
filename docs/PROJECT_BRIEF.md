# Project brief

**Updated:** 2026-11-30. **Theme:** Inclusive Education. **Team:** Ganesh and Hrishi.

## Learner and problem

Target learner: a Hindi/English-speaking student exploring cause and effect in school science. This is a design hypothesis, not a measured claim about learning outcomes or market size. A learner can state a variable change and hear its consequence. Accessibility needs user testing.

## Prototype

BoloLab now has six idealised topics: a hanging block pulled by a breakable string, a block sliding against friction, a launched projectile, a mass on a spring, dilution of a stock solution, and density/buoyancy of a block in liquid. A student can select a topic, speak a variable change, see a calculated preview, run an animation, and hear a comparison of two saved results. A React panel adds sliders and presets while voice remains the primary path. A small supervised model trained on authored commands supplements the deterministic parser for selected physics phrasing; the new labs use strict commands. Text and original controls remain when speech recognition or the React CDN is unavailable. A general tutor, account and analytics are outside this prototype.

## Acceptance target

The app should start from the repository with `docker compose up` and no keys, perform the English and Hindi/Hinglish text commands in the README, animate from calculated states, save immutable Run A/B snapshots, and derive each topic's difference from its numerical results. Docker was verified on the earlier four-topic version; the new six-topic build and live microphone use still need device/browser verification.

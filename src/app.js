(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const defaults = topic => ({
    string: BoloPhysics.STRING_DEFAULTS,
    friction: BoloPhysics.DEFAULTS,
    projectile: BoloPhysics.PROJECTILE_DEFAULTS,
    spring: BoloPhysics.SPRING_DEFAULTS
  })[topic];
  const state = {
    topic: 'string',
    settings: { ...BoloPhysics.STRING_DEFAULTS },
    runs: [],
    muted: false,
    recognition: null,
    recognitionActive: false,
    heardResult: false,
    recognitionError: null,
    pendingSpeech: null,
    lastReply: 'Set a variable, then run the experiment.',
    speechSequence: 0,
    visualScale: 10,
    animation: null
  };
  const fmt = number => Number(number).toFixed(2);
  const isHindi = () => $('language').value === 'hi-IN';

  function notifyState() {
    if (typeof CustomEvent === 'undefined' || typeof window.dispatchEvent !== 'function') return;
    window.dispatchEvent(new CustomEvent('bololab:state', {
      detail: { topic: state.topic, settings: { ...state.settings }, runs: [...state.runs] }
    }));
  }

  function speak(message) {
    if (state.muted) {
      $('speech-status').textContent = 'Voice output is off. Press Voice on or Hear reply again.';
      return;
    }
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      $('speech-status').textContent = 'Speech output is unavailable in this browser. The written reply remains available.';
      return;
    }
    const engine = window.speechSynthesis;
    const sequence = ++state.speechSequence;
    const utterance = new SpeechSynthesisUtterance(message);
    const language = isHindi() ? 'hi-IN' : 'en-IN';
    utterance.lang = language;
    utterance.rate = 0.95;
    const voices = typeof engine.getVoices === 'function' ? engine.getVoices() : [];
    const voice = voices.find(item => item.lang.toLowerCase() === language.toLowerCase())
      || voices.find(item => item.lang.toLowerCase().startsWith(language.slice(0, 2).toLowerCase()));
    if (voice) utterance.voice = voice;
    utterance.onstart = () => {
      if (sequence === state.speechSequence) $('speech-status').textContent = 'Speaking the reply…';
    };
    utterance.onend = () => {
      if (sequence === state.speechSequence) $('speech-status').textContent = 'Finished speaking.';
    };
    utterance.onerror = event => {
      if (sequence === state.speechSequence) {
        $('speech-status').textContent = `Speech output failed: ${event.error || 'unknown error'}. Read the reply above or try Hear reply again.`;
      }
    };
    try {
      engine.cancel();
      if (engine.paused && typeof engine.resume === 'function') engine.resume();
      engine.speak(utterance);
      $('speech-status').textContent = voice
        ? `Reply queued with ${voice.lang} voice. If silent, press Hear reply again.`
        : `No matching ${language} voice was listed; trying the browser default. If silent, use the written reply.`;
    } catch (error) {
      $('speech-status').textContent = `Could not speak: ${error.message}. The written reply remains available.`;
    }
  }

  function respond(english, hindi) {
    const message = isHindi() && hindi ? hindi : english;
    $('reply').textContent = message;
    state.lastReply = message;
    if (state.recognitionActive) {
      state.pendingSpeech = message;
      $('speech-status').textContent = 'Waiting for the microphone to stop before speaking the reply.';
    } else speak(message);
  }

  function currentPrediction() {
    return ({ string: BoloPhysics.simulateString, friction: BoloPhysics.simulate,
      projectile: BoloPhysics.simulateProjectile, spring: BoloPhysics.simulateSpring })[state.topic](state.settings);
  }

  function outcome(run) {
    if (state.topic === 'projectile') return `range ${fmt(run.range)} m, peak height ${fmt(run.maxHeight)} m, flight time ${fmt(run.flightTime)} s.`;
    if (state.topic === 'spring') return `period ${fmt(run.period)} s; position after 1 s ${fmt(run.position)} m from equilibrium.`;
    return state.topic === 'string' ? stringSummary(run) : `distance ${fmt(run.distance)} m.`;
  }

  function metric(run) {
    return state.topic === 'projectile' ? run.range : state.topic === 'spring' ? run.period
      : state.topic === 'string' ? run.finalHeight : run.distance;
  }

  function stringSummary(run, hindi = false) {
    const status = run.broken
      ? (hindi ? 'डोरी टूट गई' : 'the string snapped')
      : run.motion === 'rose'
        ? (hindi ? 'ब्लॉक ऊपर गया' : 'the block rose')
        : run.motion === 'fell'
          ? (hindi ? 'ब्लॉक नीचे गया' : 'the block fell')
          : (hindi ? 'ब्लॉक वहीं रहा' : 'the block stayed still');
    return hindi
      ? `${status}। अंतिम ऊँचाई ${fmt(run.finalHeight)} मीटर है।`
      : `${status}; final height ${fmt(run.finalHeight)} m.`;
  }

  function comparisonText(hindi = false) {
    if (state.runs.length < 2) {
      return hindi ? 'तुलना के लिए प्रयोग दो बार चलाएं।' : 'Run the experiment twice before comparing.';
    }
    if (state.topic === 'projectile') {
      const difference = BoloPhysics.compareProjectile(...state.runs).rangeDifference;
      return Math.abs(difference) < 1e-9 ? `Both runs landed ${fmt(state.runs[0].range)} m away.`
        : `Run B landed ${fmt(Math.abs(difference))} m ${difference > 0 ? 'farther' : 'closer'} than Run A. A: ${fmt(state.runs[0].range)} m; B: ${fmt(state.runs[1].range)} m.`;
    }
    if (state.topic === 'spring') {
      const difference = BoloPhysics.compareSpring(...state.runs).periodDifference;
      return Math.abs(difference) < 1e-9 ? `Both runs have a ${fmt(state.runs[0].period)} s period.`
        : `Run B's oscillation period is ${fmt(Math.abs(difference))} s ${difference > 0 ? 'longer' : 'shorter'} than Run A. A: ${fmt(state.runs[0].period)} s; B: ${fmt(state.runs[1].period)} s.`;
    }
    if (state.topic === 'string') {
      const difference = BoloPhysics.compareString(...state.runs).heightDifference;
      const status = state.runs[0].broken === state.runs[1].broken
        ? ''
        : (hindi
          ? ` रन A में डोरी ${state.runs[0].broken ? 'टूटी' : 'नहीं टूटी'} और रन B में ${state.runs[1].broken ? 'टूटी' : 'नहीं टूटी'}।`
          : ` The string ${state.runs[0].broken ? 'snapped' : 'held'} in A and ${state.runs[1].broken ? 'snapped' : 'held'} in B.`);
      if (Math.abs(difference) < 1e-9) {
        return (hindi ? 'दोनों रन की अंतिम ऊँचाई समान है।' : 'Both runs ended at the same height.') + status;
      }
      return (hindi
        ? `रन B की अंतिम ऊँचाई रन A से ${fmt(Math.abs(difference))} मीटर ${difference > 0 ? 'अधिक' : 'कम'} है।`
        : `Run B ended ${fmt(Math.abs(difference))} m ${difference > 0 ? 'higher' : 'lower'} than Run A.`) + status;
    }
    const difference = BoloPhysics.compare(...state.runs).distanceDifference;
    if (Math.abs(difference) < 1e-9) {
      return hindi ? 'दोनों रन में दूरी समान है।' : 'Both runs travelled the same distance.';
    }
    return hindi
      ? `रन B, रन A से ${fmt(Math.abs(difference))} मीटर ${difference > 0 ? 'ज़्यादा' : 'कम'} चला।`
      : `Run B travelled ${fmt(Math.abs(difference))} m ${difference > 0 ? 'farther' : 'less far'} than Run A.`;
  }

  function stopAnimation() {
    if (state.animation !== null && 'cancelAnimationFrame' in window) {
      window.cancelAnimationFrame(state.animation);
    }
    state.animation = null;
  }

  function paintString(height, broken) {
    const pixelBottom = 12 + height / 4 * 244;
    $('string-block').style.bottom = `${pixelBottom}px`;
    $('rope').style.height = `${Math.max(0, 320 - pixelBottom - 52 - 12)}px`;
    $('rope').classList.toggle('snapped', broken);
    $('rope-break').classList.toggle('visible', broken);
    $('motion-readout').textContent = `Current height: ${fmt(height)} m`;
  }

  function paintFriction(distance) {
    $('sliding-block').style.left = `${5 + Math.min(distance / state.visualScale, 1) * 65}%`;
    $('motion-readout').textContent = `Distance travelled: ${fmt(distance)} m`;
  }

  function paintProjectile(run, elapsed) {
    const position = BoloPhysics.projectilePosition(run, elapsed);
    const scaleX = Math.max(12, Math.ceil(run.range / 5) * 5);
    const scaleY = Math.max(4, Math.ceil(run.maxHeight / 2) * 2);
    $('projectile-ball').style.left = `${6 + Math.min(position.x / scaleX, 1) * 82}%`;
    $('projectile-ball').style.bottom = `${25 + Math.min(position.y / scaleY, 1) * 230}px`;
    $('motion-readout').textContent = `Flight: ${fmt(position.x)} m across, ${fmt(position.y)} m high`;
  }

  function paintSpring(run, elapsed) {
    const position = BoloPhysics.springPosition(run, elapsed);
    const percent = 52 + position / 2 * 28;
    $('spring-block').style.left = `calc(${percent}% - 35px)`;
    $('spring-coil').style.width = `calc(${percent}% - 70px)`;
    $('motion-readout').textContent = `Position: ${fmt(position)} m from equilibrium; period ${fmt(run.period)} s`;
  }

  function setFrictionScale(distance) {
    state.visualScale = Math.max(10, Math.ceil(distance / 5) * 5);
    $('slide-scale').textContent = `${state.visualScale} m`;
  }

  function showForceFlow(predicted) {
    if (state.topic === 'projectile') {
      $('force-one-label').textContent = '→ Speed';
      $('force-two-label').textContent = '↑ Speed';
      $('force-one-value').textContent = `${fmt(predicted.horizontalSpeed)} m/s`;
      $('force-two-value').textContent = `${fmt(predicted.verticalSpeed)} m/s`;
      $('force-one-bar').style.width = `${predicted.settings.speed ? predicted.horizontalSpeed / predicted.settings.speed * 100 : 0}%`;
      $('force-two-bar').style.width = `${predicted.settings.speed ? predicted.verticalSpeed / predicted.settings.speed * 100 : 0}%`;
      $('force-explanation').textContent = `Launch velocity splits into horizontal ${fmt(predicted.horizontalSpeed)} m/s and upward ${fmt(predicted.verticalSpeed)} m/s. Gravity changes only the vertical velocity.`;
      return;
    }
    if (state.topic === 'spring') {
      $('force-one-label').textContent = 'Spring k';
      $('force-two-label').textContent = 'Mass';
      $('force-one-value').textContent = `${fmt(predicted.settings.stiffness)} N/m`;
      $('force-two-value').textContent = `${fmt(predicted.settings.mass)} kg`;
      $('force-one-bar').style.width = `${predicted.settings.stiffness / 100 * 100}%`;
      $('force-two-bar').style.width = `${predicted.settings.mass / 20 * 100}%`;
      $('force-explanation').textContent = `A stiffer spring shortens the period; a heavier mass lengthens it. Period = 2π√(mass/stiffness) = ${fmt(predicted.period)} s.`;
      return;
    }
    const string = state.topic === 'string';
    const settings = predicted.settings;
    const first = string ? settings.pull : settings.force;
    const second = string
      ? settings.mass * settings.gravity
      : predicted.frictionForce;
    const scale = Math.max(1, first, second, string ? settings.strength : 0);
    $('force-one-label').textContent = string ? '↑ Pull' : '→ Force';
    $('force-two-label').textContent = string ? '↓ Weight' : '← Friction';
    $('force-one-value').textContent = `${fmt(first)} N`;
    $('force-two-value').textContent = `${fmt(second)} N`;
    $('force-one-bar').style.width = `${first / scale * 100}%`;
    $('force-two-bar').style.width = `${second / scale * 100}%`;
    if (string) {
      $('force-explanation').textContent = predicted.broken
        ? `Requested pull ${fmt(first)} N exceeds string strength ${fmt(settings.strength)} N. The string snaps immediately; only gravity acts after the snap.`
        : `The string holds up to ${fmt(settings.strength)} N. ${first > second ? 'Pull exceeds weight, so the block rises.' : first < second ? 'Weight exceeds pull, so the block falls.' : 'Pull balances weight, so the block stays level.'}`;
    } else {
      $('force-explanation').textContent = first <= second
        ? 'Applied force does not overcome friction, so the block remains still.'
        : `Applied force exceeds maximum friction by ${fmt(first - second)} N, so the block accelerates right.`;
    }
  }

  function showSteps(predicted) {
    const settings = predicted.settings;
    const steps = state.topic === 'projectile'
      ? [
        `Launch at ${fmt(settings.speed)} m/s and ${fmt(settings.angle)}° above horizontal.`,
        `The projectile reaches ${fmt(predicted.maxHeight)} m; gravity is ${fmt(settings.gravity)} m/s².`,
        `It lands after ${fmt(predicted.flightTime)} s at ${fmt(predicted.range)} m.`
      ]
      : state.topic === 'spring'
        ? [
          `Release a ${fmt(settings.mass)} kg mass from ${fmt(settings.amplitude)} m displacement.`,
          `Spring stiffness is ${fmt(settings.stiffness)} N/m; no damping or friction.`,
          `One cycle takes ${fmt(predicted.period)} s; position at 1 s is ${fmt(predicted.position)} m.`
        ]
      : state.topic === 'string'
      ? [
        `Start ${fmt(settings.initialHeight)} m above the floor. Pull: ${fmt(settings.pull)} N; weight: ${fmt(settings.mass * settings.gravity)} N.`,
        predicted.broken
          ? `Pull exceeds ${fmt(settings.strength)} N strength: the string snaps at the start.`
          : `String holds. Acceleration: ${fmt(predicted.acceleration)} m/s² ${predicted.acceleration >= 0 ? 'upward' : 'downward'}.`,
        `After ${fmt(settings.time)} s: ${fmt(predicted.finalHeight)} m above the floor${predicted.hitBoundary ? ', stopped at a boundary' : ''}.`
      ]
      : [
        `Start from rest. Force: ${fmt(settings.force)} N; maximum friction: ${fmt(predicted.frictionForce)} N.`,
        predicted.acceleration === 0
          ? 'Force cannot overcome friction. The block stays still.'
          : `Net acceleration: ${fmt(predicted.acceleration)} m/s² to the right.`,
        `After ${fmt(settings.time)} s: distance ${fmt(predicted.distance)} m; speed ${fmt(predicted.finalSpeed)} m/s.`
      ];
    const list = $('visual-steps');
    list.replaceChildren();
    for (const step of steps) {
      const item = document.createElement('li');
      item.textContent = step;
      list.appendChild(item);
    }
  }

  function showPreview() {
    stopAnimation();
    const predicted = currentPrediction();
    showForceFlow(predicted);
    showSteps(predicted);
    if (state.topic === 'string') {
      paintString(state.settings.initialHeight, false);
      $('ghost-block').style.bottom = `${12 + predicted.finalHeight / 4 * 244}px`;
      $('motion-arrow').textContent = predicted.broken ? '↓' : predicted.motion === 'rose' ? '↑' : predicted.motion === 'fell' ? '↓' : '•';
      $('visual-status').textContent = `Preview: ${stringSummary(predicted)} The dashed block marks the predicted finish.`;
    } else if (state.topic === 'friction') {
      setFrictionScale(predicted.distance);
      paintFriction(0);
      $('slide-ghost').style.left = `${5 + Math.min(predicted.distance / state.visualScale, 1) * 65}%`;
      $('visual-status').textContent = `Preview: the block will travel ${fmt(predicted.distance)} m. The dashed block marks the predicted finish on a ${state.visualScale} m scale.`;
    } else if (state.topic === 'projectile') {
      paintProjectile(predicted, 0);
      const scaleX = Math.max(12, Math.ceil(predicted.range / 5) * 5);
      const scaleY = Math.max(4, Math.ceil(predicted.maxHeight / 2) * 2);
      const points = Array.from({length:41},(_,index) => {
        const p = BoloPhysics.projectilePosition(predicted,predicted.flightTime*index/40);
        return `${60 + Math.min(p.x/scaleX,1)*820},${275 - Math.min(p.y/scaleY,1)*230}`;
      });
      $('projectile-path').setAttribute('points',points.join(' '));
      $('projectile-target').style.left = `${6 + Math.min(predicted.range / scaleX, 1) * 82}%`;
      $('visual-status').textContent = `Preview: ${outcome(predicted)} The outlined circle marks the landing point.`;
    } else {
      paintSpring(predicted, 0);
      $('visual-status').textContent = `Preview: ${outcome(predicted)} The center line marks equilibrium.`;
    }
  }

  function animateRun(run, label, replay = false, preview = false) {
    stopAnimation();
    showForceFlow(run);
    showSteps(run);
    if (state.topic === 'friction') {
      setFrictionScale(run.distance);
      $('slide-ghost').style.left = `${5 + Math.min(run.distance / state.visualScale, 1) * 65}%`;
    } else if (state.topic === 'string') {
      $('ghost-block').style.bottom = `${12 + run.finalHeight / 4 * 244}px`;
    }
    if (state.topic === 'string') paintString(run.settings.initialHeight, run.broken);
    else if (state.topic === 'friction') paintFriction(0);
    else if (state.topic === 'projectile') paintProjectile(run, 0);
    else paintSpring(run, 0);
    $('visual-status').textContent = preview
      ? `Animating a preview: ${outcome(run)} Say Run to save this result.`
      : `${replay ? 'Replaying saved' : 'Playing'} Run ${label}: ${outcome(run)}`;
    if (!('requestAnimationFrame' in window)) {
      if (state.topic === 'string') paintString(run.finalHeight, run.broken);
      else if (state.topic === 'friction') paintFriction(run.distance);
      else if (state.topic === 'projectile') paintProjectile(run, run.flightTime);
      else paintSpring(run, run.period * 2);
      $('visual-status').textContent = preview
        ? `Preview finished: ${outcome(run)} Say Run to save it.`
        : `Run ${label} finished: ${outcome(run)}`;
      return;
    }
    const start = performance.now();
    const duration = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1600;
    function frame(now) {
      const progress = duration === 0 ? 1 : Math.min(1, (now - start) / duration);
      if (state.topic === 'string') {
        const height = BoloPhysics.stringPosition(run, progress * run.settings.time);
        paintString(height, run.broken);
      } else if (state.topic === 'friction') {
        const elapsed = progress * run.settings.time;
        const distance = 0.5 * run.acceleration * elapsed * elapsed;
        paintFriction(distance);
      } else if (state.topic === 'projectile') {
        paintProjectile(run, progress * run.flightTime);
      } else {
        paintSpring(run, progress * run.period * 2);
      }
      if (progress < 1) state.animation = window.requestAnimationFrame(frame);
      else {
        state.animation = null;
        $('visual-status').textContent = preview
          ? `Preview finished: ${outcome(run)} Say Run to save it.`
          : `Run ${label} finished: ${outcome(run)}`;
      }
    }
    state.animation = window.requestAnimationFrame(frame);
  }

  function renderResults() {
    $('replay').disabled = state.runs.length === 0;
    const maxValue = Math.max(1, ...state.runs.map(metric));
    ['a', 'b'].forEach((key, index) => {
      const run = state.runs[index];
      const resultNode = $(`run-${key}`);
      resultNode.replaceChildren();
      if (!run) {
        resultNode.textContent = 'No run yet.';
        $(`bar-${key}`).style.width = '0%';
        $(`bar-${key}-label`).textContent = '—';
        return;
      }
      const lines = state.topic === 'projectile'
        ? [`Launch speed: ${fmt(run.settings.speed)} m/s`, `Angle: ${fmt(run.settings.angle)}°`, `Range: ${fmt(run.range)} m`, `Peak height: ${fmt(run.maxHeight)} m`, `Flight time: ${fmt(run.flightTime)} s`]
        : state.topic === 'spring'
          ? [`Mass: ${fmt(run.settings.mass)} kg`, `Stiffness: ${fmt(run.settings.stiffness)} N/m`, `Amplitude: ${fmt(run.settings.amplitude)} m`, `Period: ${fmt(run.period)} s`, `Position after 1 s: ${fmt(run.position)} m`]
        : state.topic === 'string'
        ? [
          `Pull: ${fmt(run.settings.pull)} N`,
          `Strength: ${fmt(run.settings.strength)} N`,
          `Mass: ${fmt(run.settings.mass)} kg`,
          `String: ${run.broken ? 'snapped' : 'held'}`,
          `Final height: ${fmt(run.finalHeight)} m`
        ]
        : [
          `Force: ${fmt(run.settings.force)} N`,
          `Friction μ: ${fmt(run.settings.friction)}`,
          `Distance: ${fmt(run.distance)} m`,
          `Final speed: ${fmt(run.finalSpeed)} m/s`
        ];
      for (const line of lines) {
        const item = document.createElement('div');
        item.textContent = line;
        resultNode.appendChild(item);
      }
      const value = metric(run);
      $(`bar-${key}`).style.width = `${value / maxValue * 100}%`;
      $(`bar-${key}-label`).textContent = `${fmt(value)} ${state.topic === 'spring' ? 's' : 'm'}`;
    });
    $('comparison').textContent = state.runs.length === 2
      ? comparisonText()
      : ({string:'Run twice to compare final height.',friction:'Run twice to compare distance.',projectile:'Run twice to compare landing range.',spring:'Run twice to compare period.'})[state.topic];
    if (state.runs.length === 2) {
      const [a, b] = state.runs;
      const names = ({string:['pull','strength','mass'],friction:['force','friction'],projectile:['speed','angle'],spring:['mass','stiffness','amplitude']})[state.topic];
      const changed = names.filter(name => a.settings[name] !== b.settings[name]);
      $('physics-note').textContent = `Changed between runs: ${changed.join(' and ') || 'nothing'}. The comparison uses saved results, not guessed values.`;
    } else {
      $('physics-note').textContent = ({string:'The animation follows calculated vertical position over one second.',friction:'Each run uses the same mass and time. Change one setting to see its effect.',projectile:'The ball follows the calculated parabolic trajectory until landing.',spring:'The block follows two calculated undamped cycles; compare the period.'})[state.topic];
    }
  }

  function render() {
    const string = state.topic === 'string';
    const topic = state.topic;
    for (const key of ['string','friction','projectile','spring']) {
      $(`topic-${key}`).classList.toggle('active', topic === key);
      $(`topic-${key}`).setAttribute('aria-pressed', String(topic === key));
      $(`${key}-scene`).hidden = topic !== key;
    }
    $('setting-three-wrap').hidden = topic === 'friction' || topic === 'projectile';
    $('experiment-title').textContent = ({string:'Hanging block + string',friction:'Force + friction',projectile:'Projectile motion',spring:'Spring + mass'})[topic];
    $('assumptions').textContent = ({
      string:'A block begins 2 m above the floor. A string pulls upward for 1 second. Gravity is 9.8 m/s². If pull exceeds string strength, it snaps immediately and the block falls. Floor and ceiling are 4 m apart. The rope acts like an ideal winch while intact.',
      friction:'A 1 kg block starts at rest on a level surface. A constant force acts for 2 seconds. Gravity is 9.8 m/s². Friction is μ × mass × gravity; the block stays still if force cannot overcome friction. μ is between 0 and 1.',
      projectile:'Launch from ground level with no air drag. Gravity is 9.8 m/s². Set speed in m/s and angle above horizontal from 0° to 90°. The ball follows a calculated parabola until it returns to ground.',
      spring:'A mass attached to an ideal horizontal spring is released from rest at the chosen displacement. No damping or friction. Stiffness is in N/m; the animation shows two full calculated cycles.'
    })[topic];
    const cards = {
      string:[['Pull force',`${fmt(state.settings.pull)} N`],['String strength',`${fmt(state.settings.strength)} N`],['Block mass',`${fmt(state.settings.mass)} kg`]],
      friction:[['Applied force',`${fmt(state.settings.force)} N`],['Friction coefficient (μ)',fmt(state.settings.friction)]],
      projectile:[['Launch speed',`${fmt(state.settings.speed)} m/s`],['Launch angle',`${fmt(state.settings.angle)}°`]],
      spring:[['Mass',`${fmt(state.settings.mass)} kg`],['Spring stiffness',`${fmt(state.settings.stiffness)} N/m`],['Amplitude',`${fmt(state.settings.amplitude)} m`]]
    }[topic];
    cards.forEach(([label,value], index) => {
      const suffix = ['one','two','three'][index];
      $(`setting-${suffix}-label`).textContent = label;
      $(`setting-${suffix}`).textContent = value;
    });
    if (string) $('string-block').textContent = `${fmt(state.settings.mass)} kg`;
    if (topic === 'spring') $('spring-block').textContent = `${fmt(state.settings.mass)} kg`;
    $('example-commands').textContent = ({
      string:'Try “Set pull to 12 newtons”, “Run”, “Set pull to 18 newtons”, then “Run again and compare”.',
      friction:'Try “Apply a force of five newtons”, “Run”, “Set friction to 0.4”, then “Run again and compare”.',
      projectile:'Try “Set angle to 45 degrees”, “Run”, “Set angle to 30 degrees”, then “Run again and compare”.',
      spring:'Try “Set stiffness to 4”, “Run”, “Set stiffness to 16”, then “Run again and compare”.'
    })[topic];
    renderResults();
    showPreview();
  }

  function chooseTopic(topic) {
    if (state.topic === topic) return;
    state.topic = topic;
    state.settings = { ...defaults(topic) };
    state.runs = [];
    render();
    notifyState();
    respond(
      `${({string:'Hanging block and string',friction:'Force and friction',projectile:'Projectile motion',spring:'Spring and mass'})[topic]} topic selected. Previous runs cleared.`,
      `${({string:'लटकता ब्लॉक और डोरी',friction:'बल और घर्षण',projectile:'प्रक्षेप्य गति',spring:'स्प्रिंग और द्रव्यमान'})[topic]} प्रयोग चुना गया। पुराने रन साफ़ हुए।`
    );
  }

  function showScene(source) {
    if (!source) return;
    const scene = $(`${state.topic}-scene`);
    if (typeof scene.scrollIntoView !== 'function') return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scene.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  }

  function handle(raw, source) {
    $('transcript').textContent = raw;
    let command = BoloCommands.parse(raw);
    if (command.type === 'unknown' && window.BoloIntent) {
      const prediction = BoloIntent.predict(raw);
      if (prediction.confident) {
        const value = BoloCommands.numberFrom(raw.replace(/\bkar do\b/gi, 'kar'));
        const field = prediction.label;
        const valid = field === 'friction' ? value >= 0 && value <= 1
          : field === 'mass' ? value > 0 && value <= 20
            : value >= 0 && value <= 100;
        command = value === null || !valid
          ? { type: 'clarify', message: `I heard ${field}. What valid value should I use? Say one number.` }
          : { type: 'set', field, value };
      }
    }
    if (command.type === 'topic') return chooseTopic(command.topic);
    if (command.type === 'clarify') {
      respond(command.message, 'कृपया एक बार में एक सही मान बताएं।');
      return;
    }
    if (command.type === 'unknown') {
      respond('I did not understand. Say a setting, run, compare, or choose a topic.', 'समझ नहीं आया। कोई मान, प्रयोग चलाओ, तुलना, या विषय चुनो कहें।');
      return;
    }
    if (command.type === 'reset') {
      state.settings = { ...defaults(state.topic) };
      state.runs = [];
      render();
      notifyState();
      respond('Lab restarted with default settings and no runs.', 'प्रयोग फिर से शुरू हुआ। पुराने रन साफ़ हुए।');
      return;
    }
    if (command.type === 'set') {
      let field = command.field;
      if (state.topic === 'string' && field === 'force') field = 'pull';
      const allowed = ({string:['pull','strength','mass'],friction:['force','friction'],projectile:['speed','angle'],spring:['mass','stiffness','amplitude']})[state.topic];
      if (!allowed.includes(field)) {
        respond(`This topic does not use ${field}. Choose a topic that uses it or name a visible setting.`, 'इस प्रयोग में यह मान नहीं है। दूसरा विषय चुनें या दिख रहा मान बताएं।');
        return;
      }
      state.settings[field] = command.value;
      render();
      notifyState();
      const values = Object.entries(state.settings)
        .filter(([key]) => allowed.includes(key))
        .map(([key,value]) => `${key} ${fmt(value)}${({pull:' N',strength:' N',mass:' kg',force:' N',friction:'',speed:' m/s',angle:' degrees',stiffness:' N/m',amplitude:' m'})[key]}`)
        .join(', ');
      const valuesHindi = state.topic === 'string'
        ? `खींच ${fmt(state.settings.pull)} न्यूटन, डोरी की ताकत ${fmt(state.settings.strength)} न्यूटन, वज़न ${fmt(state.settings.mass)} किलोग्राम`
        : state.topic === 'friction' ? `बल ${fmt(state.settings.force)} न्यूटन, घर्षण ${fmt(state.settings.friction)}`
          : values;
      const predicted = currentPrediction();
      animateRun(predicted, null, false, true);
      showScene(source);
      const outcomeHindi = state.topic === 'string'
        ? `अनुमान: ${stringSummary(predicted, true)}`
        : state.topic === 'friction' ? `अनुमान: ब्लॉक ${fmt(predicted.distance)} मीटर चलेगा।`
          : `अनुमान: ${outcome(predicted)}`;
      respond(`${field} set to ${command.value}. Current settings: ${values}. ${$('visual-status').textContent}`,
        `${field} ${command.value} किया। अभी ${valuesHindi}। ${outcomeHindi}`);
      return;
    }
    if (command.type === 'run') {
      const run = currentPrediction();
      if (state.runs.length === 2) state.runs = [];
      state.runs.push(run);
      renderResults();
      notifyState();
      const label = state.runs.length === 1 ? 'A' : 'B';
      animateRun(run, label);
      showScene(source);
      const result = state.topic === 'string' ? stringSummary(run)
        : state.topic === 'friction' ? `the block travelled ${fmt(run.distance)} m and reached ${fmt(run.finalSpeed)} m/s.`
          : outcome(run);
      const resultHindi = state.topic === 'string'
        ? stringSummary(run, true)
        : state.topic === 'friction' ? `ब्लॉक ${fmt(run.distance)} मीटर चला। अंतिम गति ${fmt(run.finalSpeed)} मीटर प्रति सेकंड रही।`
          : outcome(run);
      respond(`Run ${label}: ${result}${state.runs.length === 2 ? ' ' + comparisonText() : ''}`,
        `रन ${label}: ${resultHindi}${state.runs.length === 2 ? ' ' + comparisonText(true) : ''}`);
      return;
    }
    if (command.type === 'compare') respond(comparisonText(), comparisonText(true));
  }

  $('topic-string').addEventListener('click', () => chooseTopic('string'));
  $('topic-friction').addEventListener('click', () => chooseTopic('friction'));
  $('topic-projectile').addEventListener('click', () => chooseTopic('projectile'));
  $('topic-spring').addEventListener('click', () => chooseTopic('spring'));
  $('command-form').addEventListener('submit', event => {
    event.preventDefault();
    const input = $('command');
    handle(input.value, 'text');
    input.value = '';
  });
  $('restart').addEventListener('click', () => handle('restart'));
  $('replay').addEventListener('click', () => {
    if (!state.runs.length) return;
    const label = state.runs.length === 1 ? 'A' : 'B';
    animateRun(state.runs[state.runs.length - 1], label, true);
  });
  $('mute').addEventListener('click', () => {
    state.muted = !state.muted;
    if (state.muted && 'speechSynthesis' in window) {
      state.speechSequence++;
      window.speechSynthesis.cancel();
    }
    $('mute').textContent = state.muted ? '🔇 Voice off' : '🔊 Voice on';
    $('mute').setAttribute('aria-pressed', String(state.muted));
    $('speech-status').textContent = state.muted
      ? 'Voice output is off. Written replies remain available.'
      : 'Voice output is on. Press Hear reply again to test it.';
  });
  $('hear-reply').addEventListener('click', () => {
    if (state.muted) {
      state.muted = false;
      $('mute').textContent = '🔊 Voice on';
      $('mute').setAttribute('aria-pressed', 'false');
    }
    speak(state.lastReply);
  });
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    $('hear-reply').disabled = true;
    $('speech-status').textContent = 'Speech output is unavailable in this browser. Written replies still work.';
  }

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (window.isSecureContext === false) {
    $('mic').disabled = true;
    $('voice-availability').textContent = 'Microphone recognition needs localhost or HTTPS. Open the app at http://localhost:8080 or an HTTPS site.';
  } else if (!Recognition) {
    $('mic').disabled = true;
    $('voice-availability').textContent = 'Speech recognition is unavailable in this browser. Use the text fallback or try a supported browser.';
  } else {
    const recognition = new Recognition();
    state.recognition = recognition;
    recognition.continuous = false;
    recognition.interimResults = false;
    $('voice-availability').textContent = window.location?.protocol === 'file:'
      ? 'This page is open as a file. For more reliable microphone access, serve it on localhost or HTTPS. Recognition may also need a network.'
      : 'Recognition may use an online service. Choose a language, then allow microphone access if prompted.';
    recognition.onstart = () => {
      state.recognitionActive = true;
      document.body.classList.add('is-listening');
      state.heardResult = false;
      state.recognitionError = null;
      state.pendingSpeech = null;
      $('listening').textContent = 'Listening…';
      $('voice-availability').textContent = `Listening in ${recognition.lang}. Speak one command, then pause.`;
      $('mic').disabled = true;
      $('mic').setAttribute('aria-label', 'Listening');
      $('stop').disabled = false;
    };
    recognition.onend = () => {
      state.recognitionActive = false;
      document.body.classList.remove('is-listening');
      $('listening').textContent = state.recognitionError
        ? 'Recognition stopped with an error. See the message above.'
        : state.heardResult
          ? 'Command received. Press Speak for another.'
          : 'No words recognised. Try again, speak clearly, or use the text fallback.';
      $('mic').disabled = false;
      $('mic').setAttribute('aria-label', 'Start voice recognition');
      $('stop').disabled = true;
      if (state.pendingSpeech) {
        const message = state.pendingSpeech;
        state.pendingSpeech = null;
        speak(message);
      }
    };
    recognition.onerror = event => {
      state.recognitionError = event.error;
      state.pendingSpeech = null;
      const advice = event.error === 'not-allowed' || event.error === 'service-not-allowed'
        ? 'Allow microphone access for this site, then try again.'
        : event.error === 'network'
          ? 'Recognition may need an internet connection. Check the network or use text input.'
          : event.error === 'no-speech'
            ? 'No speech was detected. Move closer to the microphone and try again.'
            : 'Check microphone permission, browser support and network, or use text input.';
      $('voice-availability').textContent = `Recognition error: ${event.error}. ${advice}`;
    };
    recognition.onnomatch = () => {
      $('voice-availability').textContent = 'Speech was heard but no words were recognised. Try a shorter command or use text input.';
    };
    recognition.onresult = event => {
      state.heardResult = true;
      const transcript = event.results[0][0].transcript;
      $('listening').textContent = `Heard: ${transcript}. Applying command…`;
      handle(transcript, 'voice');
    };
    $('mic').addEventListener('click', () => {
      recognition.lang = $('language').value === 'hinglish' ? 'en-IN' : $('language').value;
      if ('speechSynthesis' in window) {
        state.speechSequence++;
        window.speechSynthesis.cancel();
      }
      $('listening').textContent = 'Starting microphone…';
      try { recognition.start(); }
      catch (error) { $('listening').textContent = `Could not start recognition: ${error.message}`; }
    });
    $('stop').addEventListener('click', () => recognition.stop());
  }

  render();
  window.BoloLabTest = {
    handle,
    chooseTopic,
    getState: () => ({ topic: state.topic, settings: { ...state.settings }, runs: [...state.runs] })
  };
})();

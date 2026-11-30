(function () {
  'use strict';
  const frame = document.getElementById('lab-frame');
  const output = document.getElementById('integration-results');
  const checks = [];
  const close = (actual, expected) => Math.abs(actual - expected) < 1e-9;

  function check(name, passes) {
    checks.push({ name, passes: Boolean(passes) });
  }

  function display() {
    output.replaceChildren();
    const heading = document.createElement('strong');
    heading.textContent = `${checks.filter(item => item.passes).length}/${checks.length} interaction checks passed`;
    output.appendChild(heading);
    for (const item of checks) {
      const row = document.createElement('p');
      row.textContent = `${item.passes ? 'PASS' : 'FAIL'} — ${item.name}`;
      row.style.color = item.passes ? '#155840' : '#a01818';
      output.appendChild(row);
    }
  }

  frame.addEventListener('load', () => {
    try {
      const appWindow = frame.contentWindow;
      const api = appWindow.BoloLabTest;
      const lab = frame.contentDocument;
      if (!api) throw Error('App test hook is unavailable');

      lab.getElementById('mute').click();
      api.handle('Set pull to 12 newtons');
      check('Setting a value starts a visible preview without saving a run',
        api.getState().runs.length === 0
        && lab.getElementById('visual-status').textContent.toLowerCase().includes('preview'));
      api.handle('Run the experiment');
      api.handle('Set pull to 18 newtons');
      api.handle('Run again and compare');
      const stringRuns = api.getState();
      check('String runs save separate values', stringRuns.runs.length === 2
        && stringRuns.runs[0].settings.pull === 12
        && stringRuns.runs[1].settings.pull === 18);
      check('Rising run ends at 3.10 m', close(stringRuns.runs[0].finalHeight, 3.1));
      check('Second run snaps and reaches the floor', stringRuns.runs[1].broken
        && close(stringRuns.runs[1].finalHeight, 0));
      check('Visible comparison uses calculated result', lab.getElementById('comparison').textContent.includes('3.10 m lower'));

      api.handle('Increase pull');
      check('Ambiguous command leaves settings unchanged', api.getState().settings.pull === 18);
      api.handle('No, pull ten newtons');
      check('Correction changes only pull', api.getState().settings.pull === 10
        && api.getState().settings.strength === 15);

      api.chooseTopic('friction');
      check('Changing topic resets the run pair', api.getState().topic === 'friction'
        && api.getState().runs.length === 0);
      api.handle('Set force to ten newtons');
      check('Friction preview scales to the calculated distance',
        lab.getElementById('slide-scale').textContent === '20 m'
        && api.getState().runs.length === 0);
      api.handle('Set force to five newtons');
      api.handle('Run the experiment');
      api.handle('Set friction to 0.4');
      api.handle('Run again and compare');
      const frictionRuns = api.getState();
      check('Friction run pair keeps calculated distances', close(frictionRuns.runs[0].distance, 6.08)
        && close(frictionRuns.runs[1].distance, 2.16));
      check('Friction comparison is visible', lab.getElementById('comparison').textContent.includes('3.92 m less'));
      api.chooseTopic('projectile');
      api.handle('Run');
      api.handle('Set angle to 30 degrees');
      api.handle('Run again and compare');
      const projectileRuns=api.getState();
      check('Projectile run pair saves changed angle', projectileRuns.runs.length===2
        && projectileRuns.runs[0].settings.angle===45
        && projectileRuns.runs[1].settings.angle===30);
      check('Projectile comparison uses landing range', lab.getElementById('comparison').textContent.includes('m closer'));
      api.chooseTopic('spring');
      api.handle('Run');
      api.handle('Set stiffness to 16');
      api.handle('Run again and compare');
      const springRuns=api.getState();
      check('Spring period halves when stiffness quadruples',springRuns.runs.length===2
        && close(springRuns.runs[1].period,springRuns.runs[0].period/2));
      check('Spring comparison shows calculated change',lab.getElementById('comparison').textContent.includes('1.57 s shorter'));
      api.handle('Open dilution topic');
      check('Voice command opens dilution and clears old runs', api.getState().topic === 'dilution' && api.getState().runs.length === 0);
      api.handle('Run');
      api.handle('Add 400 milliliters of water');
      check('Dilution preview keeps A frozen and marks final beaker level', api.getState().runs.length === 1
        && close(api.getState().runs[0].concentration, 1)
        && lab.getElementById('beaker-target').style.bottom === '100%');
      api.handle('Run again and compare');
      const dilutionRuns = api.getState();
      check('Dilution comparison uses 1.00 M and 0.20 M', dilutionRuns.runs.length === 2
        && close(dilutionRuns.runs[1].concentration, 0.2)
        && lab.getElementById('comparison').textContent.includes('0.80 M lower'));
      api.handle('Increase water');
      check('Ambiguous water request changes nothing', api.getState().settings.water === 400);
      api.handle('No, add 200 milliliters');
      check('Water correction changes only water', api.getState().settings.water === 200
        && api.getState().settings.stock === 1);
      api.handle('Open buoyancy topic');
      api.handle('Run');
      api.handle('Set object mass to 120 grams');
      check('Buoyancy preview keeps A and marks a sinking endpoint', api.getState().runs.length === 1
        && close(api.getState().runs[0].submergedFraction, 0.6)
        && lab.getElementById('buoyancy-ghost').style.bottom === '20px');
      api.handle('Run again and compare');
      const buoyancyRuns = api.getState();
      check('Buoyancy comparison reflects float then sink', buoyancyRuns.runs.length === 2
        && buoyancyRuns.runs[0].behavior === 'floats'
        && buoyancyRuns.runs[1].behavior === 'sinks'
        && lab.getElementById('comparison').textContent.includes('Run B sinks'));
      api.handle('Increase mass');
      check('Ambiguous mass request changes nothing', api.getState().settings.mass === 120);
      api.handle('No, mass 80 grams');
      check('Buoyancy correction keeps liquid density', api.getState().settings.mass === 80
        && api.getState().settings.liquidDensity === 1);
      api.chooseTopic('friction');
      api.handle('gharsan ko 0.4 kar do');
      check('Learned Hinglish phrase changes friction', api.getState().settings.friction===0.4);
      api.handle('set charge to 2');
      check('Unrelated setting cannot change friction', api.getState().settings.friction===0.4);
      api.handle('Set force to ten newtons');
      api.handle('Do not set force to five newtons');
      check('Negated command leaves force unchanged', api.getState().settings.force===10);
      api.handle('restart');
      check('Restart clears runs and restores defaults', api.getState().runs.length === 0
        && api.getState().settings.force === 5
        && api.getState().settings.friction === 0.2);
      display();
    } catch (error) {
      output.textContent = `Could not run interaction checks: ${error.message}. Serve this folder on localhost and retry.`;
    }
  }, { once: true });
})();

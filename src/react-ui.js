(function () {
  'use strict';
  if (!window.React || !window.ReactDOM || !window.BoloLabTest) {
    const fallback = document.getElementById('react-root');
    if (fallback) {
      fallback.hidden = false;
      fallback.className = 'react-fallback';
      fallback.textContent = 'Interactive React controls could not load. Check internet access; the voice, text and experiment controls below still work.';
    }
    return;
  }

  const React = window.React;
  const h = React.createElement;
  const { useEffect, useState } = React;
  const root = document.getElementById('react-root');

  function Control({ label, value, min, max, step, unit, field, topic }) {
    const rangeMax = Math.max(max, Number(value));
    const command = next => {
      const phrase = topic === 'dilution' && field === 'stock' ? `Set stock concentration to ${next} molar`
        : topic === 'dilution' && field === 'stockVolume' ? `Set stock volume to ${next} milliliters`
        : topic === 'dilution' && field === 'water' ? `Add ${next} milliliters of water`
        : topic === 'buoyancy' && field === 'mass' ? `Set object mass to ${next} grams`
        : topic === 'buoyancy' && field === 'volume' ? `Set object volume to ${next} cubic centimeters`
        : topic === 'buoyancy' && field === 'liquidDensity' ? `Set liquid density to ${next} grams per cubic centimeter`
        : field === 'friction'
        ? `Set friction to ${next}`
        : field === 'mass'
          ? `Set mass to ${next} kilograms`
          : field === 'angle' ? `Set angle to ${next} degrees`
            : field === 'speed' ? `Set speed to ${next} meters per second`
              : field === 'stiffness' ? `Set stiffness to ${next}`
                : field === 'amplitude' ? `Set amplitude to ${next}`
          : `Set ${field} to ${next} newtons`;
      window.BoloLabTest.handle(phrase, 'react');
    };
    return h('div', { className: 'react-control', key: field },
      h('div', { className: 'react-control-head' },
        h('label', { htmlFor: `react-${topic}-${field}` }, label),
        h('output', null, `${Number(value).toFixed(field === 'friction' ? 2 : 1)} ${unit}`)
      ),
      h('input', {
        id: `react-${topic}-${field}`,
        type: 'range', min, max: rangeMax, step, value,
        'aria-label': label,
        onChange: event => command(event.target.value)
      }),
      h('div', { className: 'react-range-labels', 'aria-hidden': 'true' },
        h('span', null, `${min} ${unit}`), h('span', null, `${rangeMax} ${unit}`)
      )
    );
  }

  function App() {
    const [lab, setLab] = useState(() => window.BoloLabTest.getState());
    useEffect(() => {
      const update = event => setLab(event.detail);
      window.addEventListener('bololab:state', update);
      return () => window.removeEventListener('bololab:state', update);
    }, []);

    const string = lab.topic === 'string';
    const topic = lab.topic;
    const settings = lab.settings;
    const prediction = ({string:window.BoloPhysics.simulateString,friction:window.BoloPhysics.simulate,projectile:window.BoloPhysics.simulateProjectile,spring:window.BoloPhysics.simulateSpring,dilution:window.BoloExtraPhysics.simulateDilution,buoyancy:window.BoloExtraPhysics.simulateBuoyancy})[topic](settings);
    const nextRun = lab.runs.length === 0 ? 'Run A' : lab.runs.length === 1 ? 'Run B' : 'Start new pair';
    const send = (command, scroll = false) => window.BoloLabTest.handle(command, scroll ? 'react' : undefined);
    const outcome = topic === 'dilution' ? `Final concentration ${prediction.concentration.toFixed(2)} M in ${prediction.totalVolume.toFixed(0)} mL`
      : topic === 'buoyancy' ? `Block ${prediction.behavior}${prediction.sinks ? '' : ` · ${(prediction.submergedFraction * 100).toFixed(0)}% submerged`}`
      : topic === 'projectile' ? `Projectile lands ${prediction.range.toFixed(2)} m away`
      : topic === 'spring' ? `One oscillation takes ${prediction.period.toFixed(2)} s`
      : string
      ? prediction.broken
        ? `String snaps · block falls to ${prediction.finalHeight.toFixed(2)} m`
        : `String holds · block ${prediction.motion === 'rose' ? 'rises' : prediction.motion === 'fell' ? 'falls' : 'stays'} to ${prediction.finalHeight.toFixed(2)} m`
      : `Block travels ${prediction.distance.toFixed(2)} m in 2 seconds`;

    const controlDefinitions = {
      string:[['Pull force','pull',0,30,1,'N'],['String strength','strength',0,30,1,'N'],['Block mass','mass',0.5,5,0.5,'kg']],
      friction:[['Applied force','force',0,20,1,'N'],['Friction coefficient','friction',0,1,0.1,'μ']],
      projectile:[['Launch speed','speed',1,30,1,'m/s'],['Launch angle','angle',0,90,1,'°']],
      spring:[['Mass','mass',0.5,5,0.5,'kg'],['Spring stiffness','stiffness',1,30,1,'N/m'],['Amplitude','amplitude',0.1,2,0.1,'m']],
      dilution:[['Stock concentration','stock',0.1,2,0.1,'M'],['Stock volume','stockVolume',10,100,10,'mL'],['Added water','water',0,400,10,'mL']],
      buoyancy:[['Object mass','mass',1,500,1,'g'],['Object volume','volume',10,500,10,'cm³'],['Liquid density','liquidDensity',0.5,2,0.1,'g/cm³']]
    };
    const topicNames = {string:'Hanging string',friction:'Force + friction',projectile:'Projectile',spring:'Spring + mass',dilution:'Dilution',buoyancy:'Buoyancy'};

    return h('section', { className: 'react-panel', 'aria-label': 'Interactive physics controls' },
      h('div', { className: 'react-panel-top' },
        h('div', null,
          h('span', { className: 'react-eyebrow' }, 'INTERACTIVE LAB'),
          h('h2', null, 'Choose, change, watch.')
        ),
        h('span', { className: 'react-run-count' }, `${lab.runs.length}/2 saved runs`)
      ),
      h('div', { className: 'react-tabs', role: 'group', 'aria-label': 'Physics topic' },
        ...Object.entries(topicNames).map(([key,name]) => h('button', {
          type: 'button', key, className: topic === key ? 'selected' : '',
          'aria-pressed': topic === key,
          onClick: () => window.BoloLabTest.chooseTopic(key)
        }, name))
      ),
      h('div', { className: 'react-controls-grid' },
        ...controlDefinitions[topic].map(([label,field,min,max,step,unit]) =>
          h(Control, {label,field,min,max,step,unit,topic,value:settings[field],key:field}))
      ),
      h('div', { className: 'react-prediction', role: 'status', 'aria-live': 'polite' },
        h('span', { className: `react-prediction-dot ${string && prediction.broken ? 'danger' : ''}`, 'aria-hidden': 'true' }),
        h('span', null, `Preview · ${outcome}`)
      ),
      h('div', { className: 'react-presets', 'aria-label': 'Try an example' },
        h('span', null, 'Try a change:'),
        topic === 'dilution' ? [
          h('button', { type:'button', key:'dry', onClick:()=>send('Add 0 milliliters of water',true) }, 'No added water'),
          h('button', { type:'button', key:'dilute', onClick:()=>send('Add 400 milliliters of water',true) }, 'Add 400 mL water')
        ] : topic === 'buoyancy' ? [
          h('button', { type:'button', key:'float', onClick:()=>send('Set object mass to 60 grams',true) }, 'Floats · 60 g'),
          h('button', { type:'button', key:'sink', onClick:()=>send('Set object mass to 120 grams',true) }, 'Sinks · 120 g')
        ] : topic === 'projectile' ? [
          h('button', { type:'button', key:'45', onClick:()=>send('Set angle to 45 degrees',true) }, '45° launch'),
          h('button', { type:'button', key:'30', onClick:()=>send('Set angle to 30 degrees',true) }, '30° launch')
        ] : topic === 'spring' ? [
          h('button', { type:'button', key:'soft', onClick:()=>send('Set stiffness to 4',true) }, 'Soft spring · 4 N/m'),
          h('button', { type:'button', key:'stiff', onClick:()=>send('Set stiffness to 16',true) }, 'Stiff spring · 16 N/m')
        ] : string
          ? [
            h('button', { type: 'button', key: 'hold', onClick: () => send('Set pull to 12 newtons', true) }, 'String holds · 12 N'),
            h('button', { type: 'button', key: 'snap', onClick: () => send('Set pull to 18 newtons', true) }, 'String snaps · 18 N')
          ]
          : [
            h('button', { type: 'button', key: 'low', onClick: () => send('Set friction to 0.2', true) }, 'Less friction · 0.2'),
            h('button', { type: 'button', key: 'high', onClick: () => send('Set friction to 0.4', true) }, 'More friction · 0.4')
          ]
      ),
      h('div', { className: 'react-actions' },
        h('button', { type: 'button', className: 'primary', onClick: () => send('Run the experiment', true) }, nextRun),
        h('button', { type: 'button', disabled: lab.runs.length < 2, onClick: () => send('Compare the runs') }, 'Compare'),
        h('button', { type: 'button', className: 'quiet', onClick: () => send('Restart') }, 'Reset')
      ),
      h('p', { className: 'react-helper' }, 'Speaking or typing a command updates these controls too. Moving a slider animates an unsaved preview.')
    );
  }

  window.ReactDOM.createRoot(root).render(h(App));
  root.hidden = false;
  document.body.classList.add('react-ready');
})();

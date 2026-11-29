(function(global){
  'use strict';
  const DEFAULTS=Object.freeze({force:5,friction:0.2,mass:1,time:2,gravity:9.8});
  const STRING_DEFAULTS=Object.freeze({pull:12,strength:15,mass:1,time:1,gravity:9.8,initialHeight:2,ceilingHeight:4});
  // Projectile: no air drag, ground-level launch and landing, angle above horizontal.
  const PROJECTILE_DEFAULTS=Object.freeze({speed:10,angle:45,time:1,gravity:9.8});
  // Spring: horizontal, undamped oscillation, released from rest at +amplitude.
  const SPRING_DEFAULTS=Object.freeze({mass:1,stiffness:4,amplitude:0.5,time:1});
  function simulate(settings){
    const {force,friction,mass,time,gravity}=settings;
    if(!Number.isFinite(force)||force<0||force>100||!Number.isFinite(friction)||friction<0||friction>1||!Number.isFinite(mass)||mass<=0||!Number.isFinite(time)||time<=0||!Number.isFinite(gravity)||gravity<=0) throw Error('Invalid experiment settings');
    const frictionForce=friction*mass*gravity;
    const acceleration=force<=frictionForce?0:(force-frictionForce)/mass;
    return Object.freeze({settings:Object.freeze({...settings}),frictionForce,acceleration,distance:0.5*acceleration*time*time,finalSpeed:acceleration*time});
  }
  function compare(a,b){if(!a||!b)throw Error('Two runs required');return Object.freeze({distanceDifference:b.distance-a.distance,speedDifference:b.finalSpeed-a.finalSpeed});}
  function stringPosition(run,elapsed){
    const s=run.settings;
    const t=Math.max(0,Math.min(s.time,elapsed));
    const acceleration=run.broken?-s.gravity:(s.pull-s.mass*s.gravity)/s.mass;
    return Math.max(0,Math.min(s.ceilingHeight,s.initialHeight+0.5*acceleration*t*t));
  }
  function simulateString(settings){
    const s={...settings};
    if(!Number.isFinite(s.pull)||s.pull<0||s.pull>100||!Number.isFinite(s.strength)||s.strength<0||s.strength>100||!Number.isFinite(s.mass)||s.mass<=0||s.mass>20||!Number.isFinite(s.time)||s.time<=0||!Number.isFinite(s.gravity)||s.gravity<=0||!Number.isFinite(s.initialHeight)||s.initialHeight<0||!Number.isFinite(s.ceilingHeight)||s.ceilingHeight<=s.initialHeight)throw Error('Invalid string experiment settings');
    const broken=s.pull>s.strength;
    const acceleration=broken?-s.gravity:(s.pull-s.mass*s.gravity)/s.mass;
    const rawHeight=s.initialHeight+0.5*acceleration*s.time*s.time;
    const finalHeight=Math.max(0,Math.min(s.ceilingHeight,rawHeight));
    const hitBoundary=rawHeight<=0||rawHeight>=s.ceilingHeight;
    const displacement=finalHeight-s.initialHeight;
    const finalSpeed=hitBoundary?0:acceleration*s.time;
    const motion=broken?'snapped':displacement>1e-9?'rose':displacement< -1e-9?'fell':'stayed';
    return Object.freeze({topic:'string',settings:Object.freeze(s),broken,acceleration,finalHeight,displacement,distance:Math.abs(displacement),finalSpeed,motion,hitBoundary});
  }
  function compareString(a,b){if(!a||!b||a.topic!=='string'||b.topic!=='string')throw Error('Two string runs required');return Object.freeze({heightDifference:b.finalHeight-a.finalHeight,displacementDifference:b.displacement-a.displacement,breakChanged:a.broken!==b.broken});}
  function projectilePosition(run,elapsed){
    if(!run||run.topic!=='projectile'||!Number.isFinite(elapsed)||elapsed<0)throw Error('Invalid projectile time');
    const t=Math.min(elapsed,run.flightTime);
    return Object.freeze({x:run.horizontalSpeed*t,y:Math.max(0,run.verticalSpeed*t-0.5*run.settings.gravity*t*t)});
  }
  function simulateProjectile(settings){
    const s={...settings};
    if(!Number.isFinite(s.speed)||s.speed<0||s.speed>100||!Number.isFinite(s.angle)||s.angle<0||s.angle>90||!Number.isFinite(s.time)||s.time<0||s.time>60||!Number.isFinite(s.gravity)||s.gravity<=0||s.gravity>100)throw Error('Invalid projectile settings');
    const radians=s.angle*Math.PI/180;
    const horizontalSpeed=s.speed*Math.cos(radians);
    const verticalSpeed=s.speed*Math.sin(radians);
    const flightTime=2*verticalSpeed/s.gravity;
    const range=horizontalSpeed*flightTime;
    const maxHeight=verticalSpeed*verticalSpeed/(2*s.gravity);
    const run={topic:'projectile',settings:Object.freeze(s),horizontalSpeed,verticalSpeed,flightTime,range,maxHeight};
    return Object.freeze({...run,position:projectilePosition(run,s.time)});
  }
  function compareProjectile(a,b){
    if(!a||!b||a.topic!=='projectile'||b.topic!=='projectile')throw Error('Two projectile runs required');
    return Object.freeze({rangeDifference:b.range-a.range,heightDifference:b.maxHeight-a.maxHeight,flightTimeDifference:b.flightTime-a.flightTime});
  }
  function springPosition(run,elapsed){
    if(!run||run.topic!=='spring'||!Number.isFinite(elapsed)||elapsed<0)throw Error('Invalid spring time');
    return run.settings.amplitude*Math.cos(run.angularFrequency*elapsed);
  }
  function simulateSpring(settings){
    const s={...settings};
    if(!Number.isFinite(s.mass)||s.mass<=0||s.mass>100||!Number.isFinite(s.stiffness)||s.stiffness<=0||s.stiffness>1000||!Number.isFinite(s.amplitude)||s.amplitude<0||s.amplitude>10||!Number.isFinite(s.time)||s.time<0||s.time>60)throw Error('Invalid spring settings');
    const angularFrequency=Math.sqrt(s.stiffness/s.mass);
    const period=2*Math.PI/angularFrequency;
    const run={topic:'spring',settings:Object.freeze(s),angularFrequency,period,frequency:1/period};
    return Object.freeze({...run,position:springPosition(run,s.time)});
  }
  function compareSpring(a,b){
    if(!a||!b||a.topic!=='spring'||b.topic!=='spring')throw Error('Two spring runs required');
    return Object.freeze({periodDifference:b.period-a.period,positionDifference:b.position-a.position});
  }
  global.BoloPhysics={DEFAULTS,STRING_DEFAULTS,PROJECTILE_DEFAULTS,SPRING_DEFAULTS,simulate,simulateString,simulateProjectile,simulateSpring,stringPosition,projectilePosition,springPosition,compare,compareString,compareProjectile,compareSpring};
})(window);

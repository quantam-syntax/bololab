(function(global){
  'use strict';
  const words={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,half:.5,ek:1,do:2,teen:3,char:4,paanch:5,cheh:6,saat:7,aath:8,nau:9,das:10,'एक':1,'दो':2,'तीन':3,'चार':4,'पांच':5,'पाँच':5,'दस':10};
  function numberFrom(text){
    const digits=[...text.matchAll(/\b\d+(?:\.\d+)?\b|[०-९]+(?:\.[०-९]+)?/gu)].map(match=>Number(match[0].replace(/[०-९]/g,c=>String(c.charCodeAt(0)-0x966))));
    const spelled=text.toLowerCase().split(/[\s,]+/).filter(token=>Object.prototype.hasOwnProperty.call(words,token)).map(token=>words[token]);
    const candidates=[...digits,...spelled];
    return candidates.length===1?candidates[0]:null;
  }
  function parse(raw){const text=raw.toLowerCase().trim();if(!text)return {type:'unknown'};
    if(/\b(don't|do not|never|not|mat)\b|मत(?:\s|$)/u.test(text))return {type:'clarify',message:'I heard a negative instruction, so settings were not changed. Say the value you want.'};
    if(/^(?:please\s+)?(?:leave|keep)\b/u.test(text))return {type:'clarify',message:'I left the settings unchanged. Say a new value if you want to change one.'};
    if(/\b(open|switch|show|choose|topic)\b.{0,25}\b(string|rope|hanging)\b|रस्सी वाला प्रयोग|डोरी वाला प्रयोग/u.test(text))return {type:'topic',topic:'string'};
    if(/\b(open|switch|show|choose|topic)\b.{0,25}\b(friction|horizontal)\b|घर्षण वाला प्रयोग/u.test(text))return {type:'topic',topic:'friction'};
    if(/\b(open|switch|show|choose|topic)\b.{0,25}\b(projectile|launch|trajectory)\b|प्रक्षेप्य वाला प्रयोग/u.test(text))return {type:'topic',topic:'projectile'};
    if(/\b(open|switch|show|choose|topic)\b.{0,25}\b(spring|oscillation)\b|स्प्रिंग वाला प्रयोग/u.test(text))return {type:'topic',topic:'spring'};
    let hasForce=/\bforce\b|\bnewtons?\b|\bbal\b|बल/u.test(text);
    const hasFriction=/\bfriction\b|\bmu\b|घर्षण/u.test(text);
    const hasStrength=/\bstrength\b|\bbreaking\b|\bcapacity\b|मजबूती|ताकत/u.test(text);
    const hasMass=/\bmass\b|\bkg\b|\bkilograms?\b|वज़न|वजन|द्रव्यमान/u.test(text);
    const hasPull=/\bpull\b|\btension\b|खींच/u.test(text);
    const hasAngle=/\bangle\b|\bdegrees?\b|कोण/u.test(text);
    const hasSpeed=/\bspeed\b|\bvelocity\b|\bmetres? per second\b|\bmeters? per second\b|गति/u.test(text);
    const hasStiffness=/\bstiffness\b|\bspring constant\b|\bnewtons? per met(?:er|re)\b|कठोरता/u.test(text);
    const hasAmplitude=/\bamplitude\b|\bstretch\b|\bdisplacement\b|आयाम/u.test(text);
    if(hasStrength||hasMass||hasPull||hasStiffness||hasSpeed)hasForce=false;
    if(hasFriction&&/\bkeep\b.{0,20}\bforce\b.{0,12}\bsame\b|\bforce\b.{0,12}\bsame\b|बल.{0,12}समान/u.test(text))hasForce=false;
    const wantsRun=/\brun\b|\bstart\b|\bchalao\b|\bchala\b|चलाओ|चलाएं|प्रयोग/u.test(text);
    const wantsCompare=/\bcompar(e|ison)\b|\bcompare\b|\btulana\b|तुलना/u.test(text);
    const number=numberFrom(text);
    const fields=[hasForce&&'force',hasFriction&&'friction',hasStrength&&'strength',hasMass&&'mass',hasPull&&'pull',hasAngle&&'angle',hasSpeed&&'speed',hasStiffness&&'stiffness',hasAmplitude&&'amplitude'].filter(Boolean);
    if(fields.length>1)return {type:'clarify',message:'Please change one setting at a time.'};
    if(fields.length===1){
      const field=fields[0];
      if(number===null)return {type:'clarify',message:`What ${field} value should I set? Say one number.`};
      const valid=field==='friction'?number>=0&&number<=1:field==='mass'?number>0&&number<=20:field==='angle'?number>=0&&number<=90:field==='speed'?number>0&&number<=50:field==='stiffness'?number>0&&number<=100:field==='amplitude'?number>0&&number<=2:number>=0&&number<=100;
      if(!valid)return {type:'clarify',message:field==='friction'?'Use a friction coefficient from 0 to 1.':field==='mass'?'Use a mass above 0 and at most 20 kilograms.':field==='angle'?'Use an angle from 0 to 90 degrees.':field==='speed'?'Use a speed above 0 and at most 50 metres per second.':field==='stiffness'?'Use stiffness above 0 and at most 100 newtons per metre.':field==='amplitude'?'Use amplitude above 0 and at most 2 metres.':'Use a value from 0 to 100 newtons.'};
      return {type:'set',field,value:number};
    }
    if(wantsRun)return {type:'run',compare:wantsCompare};
    if(wantsCompare)return {type:'compare'};
    if(/\brestart\b|\breset\b|फिर से शुरू/u.test(text))return {type:'reset'};
    if(/\b(go|move)\b.{0,18}\b(up|down)\b|\bbreak\b.{0,15}\b(string|rope)\b|ऊपर जाओ|नीचे जाओ|डोरी तोड़/u.test(text))return {type:'clarify',message:'What pull force in newtons should I use? The animation will show whether it rises, falls, or snaps.'};
    return {type:'unknown'};
  }
  global.BoloCommands={parse,numberFrom};
})(window);

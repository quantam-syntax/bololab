// Team-authored templates, not learner data. {n} is filled with a valid value.
// Test templates are written separately from train/validation templates.
module.exports = {
  force: {
    topic: 'friction', values: ['3', '5', '10'],
    train: [
      ['en','push the block with {n} newtons'], ['en','apply {n} newtons of force'],
      ['en','make the pushing force {n} newtons'], ['en','set the force on the block to {n}'],
      ['hi','ब्लॉक पर {n} न्यूटन बल लगाओ'], ['hi','बल को {n} न्यूटन करो'],
      ['hi','{n} न्यूटन का धक्का दो'], ['hinglish','block ko {n} newton se dhakka do'],
      ['hinglish','force {n} newton kar do'], ['hinglish','{n} newton ka bal lagao']
    ],
    test: [
      ['en','give the block a {n} newton shove'], ['en','change applied force to {n} N'],
      ['en','use a push of {n} newtons'], ['en','put {n} N on the sliding block'],
      ['hi','लागू बल {n} न्यूटन रखो'], ['hi','ब्लॉक को {n} न्यूटन से धकेलो'],
      ['hi','धक्का बढ़ाकर {n} न्यूटन कर दो'], ['hinglish','sliding block pe {n} newton lagao'],
      ['hinglish','dhakka {n} N rakhna'], ['hinglish','applied force {n} karna']
    ]
  },
  friction: {
    topic: 'friction', values: ['0.2', '0.4', '0.6'],
    train: [
      ['en','set friction to {n}'], ['en','make the friction coefficient {n}'],
      ['en','change surface roughness to {n}'], ['en','use mu equal to {n}'],
      ['hi','घर्षण गुणांक {n} करो'], ['hi','घर्षण को {n} रखो'],
      ['hi','सतह का घर्षण {n} कर दो'], ['hinglish','friction {n} kar do'],
      ['hinglish','gharsan ko {n} rakho'], ['hinglish','surface roughness {n} karo']
    ],
    test: [
      ['en','the coefficient of friction should be {n}'], ['en','set mu on the floor at {n}'],
      ['en','make this surface {n} friction'], ['en','use roughness level {n}'],
      ['hi','घर्षण का मान {n} होना चाहिए'], ['hi','सतह को {n} घर्षण पर रखो'],
      ['hi','ब्लॉक का घर्षण {n} सेट करो'], ['hinglish','gharsan {n} karna'],
      ['hinglish','floor ka friction {n} karo'], ['hinglish','mu value {n} rakhna']
    ]
  },
  pull: {
    topic: 'string', values: ['8', '12', '18'],
    train: [
      ['en','pull the rope with {n} newtons'], ['en','set upward pull to {n} N'],
      ['en','tug the hanging block with {n} newtons'], ['en','make the rope tension {n} newtons'],
      ['hi','रस्सी को {n} न्यूटन से खींचो'], ['hi','ऊपर की खींच {n} न्यूटन करो'],
      ['hi','डोरी का खिंचाव {n} न्यूटन रखो'], ['hinglish','rassi ko {n} newton se kheencho'],
      ['hinglish','pull {n} newton kar do'], ['hinglish','rope tension {n} rakho']
    ],
    test: [
      ['en','apply a {n} newton upward tug'], ['en','change the winch pull to {n}'],
      ['en','pull upward at {n} N'], ['en','use {n} newtons on this rope'],
      ['hi','डोरी को ऊपर {n} न्यूटन से खींचना'], ['hi','खींचने वाला बल {n} न्यूटन रखो'],
      ['hi','रस्सी की खींच {n} कर दो'], ['hinglish','upar wali pull {n} newton karo'],
      ['hinglish','rassi pe {n} N ka pull do'], ['hinglish','winch ka tension {n} rakhna']
    ]
  },
  strength: {
    topic: 'string', values: ['10', '15', '20'],
    train: [
      ['en','set string strength to {n} newtons'], ['en','make the breaking limit {n} N'],
      ['en','rope capacity should be {n} newtons'], ['en','the rope can hold {n} newtons'],
      ['hi','डोरी की मजबूती {n} न्यूटन करो'], ['hi','रस्सी की ताकत {n} रखो'],
      ['hi','टूटने की सीमा {n} न्यूटन रखो'], ['hinglish','string strength {n} karo'],
      ['hinglish','rassi ki taakat {n} newton karo'], ['hinglish','breaking limit {n} rakho']
    ],
    test: [
      ['en','let the rope snap above {n} newtons'], ['en','give this string a {n} N limit'],
      ['en','raise rope durability to {n}'], ['en','set maximum tension before breaking to {n}'],
      ['hi','रस्सी {n} न्यूटन पर टूटे'], ['hi','डोरी की सीमा {n} न्यूटन होना चाहिए'],
      ['hi','ताकत {n} न्यूटन कर दो'], ['hinglish','rope {n} newton tak hi jhele'],
      ['hinglish','string ki capacity {n} set karo'], ['hinglish','snap limit {n} N karo']
    ]
  },
  mass: {
    topic: 'spring', values: ['1', '2', '4'],
    train: [
      ['en','set block mass to {n} kilograms'], ['en','make the mass {n} kg'],
      ['en','use a {n} kilogram block'], ['en','the attached weight is {n} kg'],
      ['hi','ब्लॉक का द्रव्यमान {n} किलो करो'], ['hi','वजन {n} किलोग्राम रखो'],
      ['hi','स्प्रिंग पर {n} किलो का ब्लॉक लगाओ'], ['hinglish','block ka mass {n} kg karo'],
      ['hinglish','wajan {n} kilo rakhna'], ['hinglish','spring pe {n} kg mass rakho']
    ],
    test: [
      ['en','change the attached mass to {n} kg'], ['en','put a {n} kilo mass on the spring'],
      ['en','use {n} kilograms for the moving block'], ['en','make it weigh {n} kg'],
      ['hi','इस पिंड का द्रव्यमान {n} किलोग्राम रखो'], ['hi','लगा हुआ वजन {n} किलो कर दो'],
      ['hi','ब्लॉक {n} किलो का होना चाहिए'], ['hinglish','attached mass {n} kg set karo'],
      ['hinglish','spring block ka wajan {n} karo'], ['hinglish','is block ko {n} kilo banao']
    ]
  },
  speed: {
    topic: 'projectile', values: ['8', '10', '15'],
    train: [
      ['en','set launch speed to {n} meters per second'], ['en','fire at {n} m per second'],
      ['en','make initial velocity {n} m/s'], ['en','launch the ball at speed {n}'],
      ['hi','शुरुआती गति {n} मीटर प्रति सेकंड करो'], ['hi','गेंद को {n} की गति से फेंको'],
      ['hi','प्रक्षेपण गति {n} रखो'], ['hinglish','launch speed {n} karo'],
      ['hinglish','ball ko {n} meter per second se pheko'], ['hinglish','starting velocity {n} rakhna']
    ],
    test: [
      ['en','give the projectile {n} m/s at launch'], ['en','change takeoff velocity to {n}'],
      ['en','send the ball off at {n} meters a second'], ['en','initial speed should be {n}'],
      ['hi','फेंकने की रफ्तार {n} करो'], ['hi','गेंद की आरंभिक गति {n} रखो'],
      ['hi','प्रक्षेप्य को {n} मीटर प्रति सेकंड दो'], ['hinglish','ball ki shuru ki speed {n} karo'],
      ['hinglish','projectile ko {n} mps pe launch karo'], ['hinglish','throw speed {n} rakhna']
    ]
  },
  angle: {
    topic: 'projectile', values: ['30', '45', '60'],
    train: [
      ['en','set launch angle to {n} degrees'], ['en','aim at {n} degrees'],
      ['en','change the throw angle to {n}'], ['en','make the trajectory angle {n} degrees'],
      ['hi','प्रक्षेपण कोण {n} डिग्री करो'], ['hi','गेंद को {n} डिग्री पर फेंको'],
      ['hi','फेंकने का कोण {n} रखो'], ['hinglish','launch angle {n} karo'],
      ['hinglish','ball ko {n} degree pe pheko'], ['hinglish','aim {n} degree rakho']
    ],
    test: [
      ['en','tilt the launch to {n} degrees'], ['en','use a {n} degree takeoff'],
      ['en','point the launcher {n} degrees up'], ['en','throw direction should be {n} degrees'],
      ['hi','ऊपर की ओर {n} डिग्री का कोण रखो'], ['hi','लॉन्चर {n} डिग्री पर लगाओ'],
      ['hi','उड़ान का कोण {n} कर दो'], ['hinglish','launcher ko {n} degree upar karo'],
      ['hinglish','throw ka angle {n} set karo'], ['hinglish','{n} degree ki direction mein pheko']
    ]
  },
  stiffness: {
    topic: 'spring', values: ['4', '8', '16'],
    train: [
      ['en','set spring stiffness to {n} newtons per meter'], ['en','make the spring constant {n}'],
      ['en','change k to {n} N per meter'], ['en','use spring stiffness {n}'],
      ['hi','स्प्रिंग की कठोरता {n} करो'], ['hi','स्प्रिंग स्थिरांक {n} रखो'],
      ['hi','इस स्प्रिंग को {n} न्यूटन प्रति मीटर करो'], ['hinglish','spring stiffness {n} karo'],
      ['hinglish','spring constant {n} rakhna'], ['hinglish','k value {n} kar do']
    ],
    test: [
      ['en','make the spring harder with k equal to {n}'], ['en','set spring resistance to {n} N/m'],
      ['en','let this spring have stiffness {n}'], ['en','change the coil constant to {n}'],
      ['hi','कुंडली की कठोरता {n} रखो'], ['hi','स्प्रिंग का k {n} कर दो'],
      ['hi','लचक का स्थिरांक {n} करो'], ['hinglish','coil ki stiffness {n} set karo'],
      ['hinglish','spring ko {n} N per meter karo'], ['hinglish','spring ka k {n} rakho']
    ]
  },
  amplitude: {
    topic: 'spring', values: ['0.3', '0.5', '1'],
    train: [
      ['en','set spring amplitude to {n} meters'], ['en','stretch the mass {n} meters'],
      ['en','start at displacement {n} m'], ['en','make the oscillation amplitude {n}'],
      ['hi','स्प्रिंग का आयाम {n} मीटर करो'], ['hi','ब्लॉक को {n} मीटर खींचकर छोड़ो'],
      ['hi','शुरुआती विस्थापन {n} रखो'], ['hinglish','amplitude {n} meter karo'],
      ['hinglish','spring ko {n} meter stretch karo'], ['hinglish','starting displacement {n} rakho']
    ],
    test: [
      ['en','pull the spring mass back {n} m before release'], ['en','begin {n} meters from the middle'],
      ['en','use a {n} m starting stretch'], ['en','set maximum displacement to {n}'],
      ['hi','बीच से {n} मीटर दूर शुरू करो'], ['hi','दोलन का आयाम {n} रखो'],
      ['hi','छोड़ने से पहले {n} मीटर खींचो'], ['hinglish','mass ko center se {n} meter hatao'],
      ['hinglish','initial stretch {n} m rakhna'], ['hinglish','oscillation amplitude {n} set karo']
    ]
  },
  unknown: {
    topic: 'friction', values: ['2', '5', '10'],
    train: [
      ['en','do not change force to {n}'], ['en','what happens if gravity becomes {n}'],
      ['en','set electric charge to {n}'], ['en','can you explain energy in {n} words'],
      ['hi','बल {n} मत करो'], ['hi','गुरुत्वाकर्षण {n} होने पर क्या होगा'],
      ['hi','तापमान {n} करो'], ['hinglish','force {n} mat karo'],
      ['hinglish','gravity {n} karne se kya hoga'], ['hinglish','charge {n} set karo']
    ],
    test: [
      ['en','never set friction to {n}'], ['en','please leave the pull at {n}'],
      ['en','make the voltage {n}'], ['en','why is the answer {n}'],
      ['hi','घर्षण {n} मत रखना'], ['hi','चुंबकीय क्षेत्र {n} करो'],
      ['hi','क्या दूरी {n} होगी'], ['hinglish','friction ko {n} mat badlo'],
      ['hinglish','voltage {n} kar do'], ['hinglish','yeh {n} kyun hai']
    ]
  }
};

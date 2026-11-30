// Generate a text-readable PDF deck with no package dependency.
// Run: node tools/build-deck.js
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'output', 'pdf', 'BoloLab-pitch-deck.pdf');
const WIDTH = 960;
const HEIGHT = 540;
const pages = [];

function escapeText(value) {
  return value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function color(hex) {
  return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).join(' ');
}

function text(content, x, y, size, hex, font = 'F1') {
  return `${color(hex)} rg BT /${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${escapeText(content)}) Tj ET\n`;
}

function rect(x, y, width, height, hex) {
  return `${color(hex)} rg ${x} ${y} ${width} ${height} re f\n`;
}

function wrap(content, maxChars) {
  const words = content.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    if ((line + ' ' + word).trim().length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = (line + ' ' + word).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

function paragraph(content, x, y, maxChars = 92, size = 18, gap = 27) {
  let stream = '';
  for (const line of wrap(content, maxChars)) {
    stream += text(line, x, y, size, '#263c42');
    y -= gap;
  }
  return { stream, y };
}

function base(number, heading, subtitle) {
  let stream = rect(0, 0, WIDTH, HEIGHT, '#eef5f3');
  stream += rect(0, 0, 14, HEIGHT, '#f18d55');
  stream += rect(0, 476, WIDTH, 64, '#0b2c3b');
  stream += text('BOLOLAB  /  INCLUSIVE EDUCATION', 52, 498, 13, '#baf0df', 'F2');
  stream += text(heading, 52, 422, 32, '#102a36', 'F2');
  stream += text(subtitle, 52, 388, 17, '#48615b');
  stream += text(`ROUND 2 PITCH  |  PREPARED 30 NOV 2026  |  ${number}/5`, 52, 28, 12, '#48615b');
  return stream;
}

let s = base(1, 'BoloLab', 'Speak a change. See calculated science. Compare saved runs.');
s += rect(52, 125, 856, 214, '#d8f1e8');
s += text('Six visual labs. One complete voice journey.', 78, 281, 27, '#11695c', 'F2');
s += paragraph('String, force/friction, projectile, spring, dilution and buoyancy. Students change a variable, watch an idealised calculated preview, then save and compare runs. The showcased Hindi/Hinglish voice flow is force and friction. Built by Ganesh and Hrishi.', 78, 238, 67, 20, 29).stream;
s += text('Calculated Run A / Run B comparison, with a text fallback.', 52, 103, 19, '#263c42');
pages.push(s);

s = base(2, 'Problem and solution', 'A focused cause-and-effect workflow for science learners');
s += text('USER HYPOTHESIS', 52, 338, 15, '#1b6d52', 'F2');
let p = paragraph('Hindi- and English-speaking learners may benefit from stating a variable change aloud and hearing what it changed. This has not yet been tested with learners.', 52, 308, 83); s += p.stream;
s += text('WORKING PROTOTYPE', 52, p.y - 18, 15, '#1b6d52', 'F2');
p = paragraph('Choose a lab. Speak or type a variable change. Watch an unsaved calculated preview, then save Run A/B and hear the numerical comparison. The demo keeps force fixed while friction changes. Ambiguous requests ask for a number.', 52, p.y - 47, 83); s += p.stream;
pages.push(s);

s = base(3, 'Users and possible reach', 'A measured pilot first; national enrolment is broad context');
s += text('FIRST USERS', 52, 338, 15, '#1b6d52', 'F2');
p = paragraph('Proposed pilot: two classrooms of about 30 students each, with teacher feedback. Sixty is a recruitment target, not actual usage.', 52, 307, 83); s += p.stream;
s += text('CONTEXT, NOT MARKET SIZE', 52, p.y - 18, 15, '#1b6d52', 'F2');
p = paragraph('India had 24.80 crore students in the UDISE+ ecosystem in 2023-24. Grade, curriculum, language, devices and school interest narrow the relevant audience.', 52, p.y - 47, 83); s += p.stream;
s += text('Source: Ministry of Education Annual Report 2024-25, p. UDISE+ section', 52, 94, 12, '#48615b');
s += text('education.gov.in/sites/upload_files/mhrd/files/document-reports/MoE_AR_En.pdf', 52, 74, 11, '#48615b');
pages.push(s);

s = base(4, 'Dependencies and failure plan', 'No secrets required to open the main screen');
let y = 339;
for (const [label, body] of [
  ['APP', 'Static JavaScript simulation; optional React controls from a pinned CDN; Nginx via Docker Compose. Pilot measures hosting and bandwidth costs.'],
  ['VOICE', 'Browser SpeechRecognition and speechSynthesis. Recognition may depend on network and browser services.'],
  ['FALLBACK', 'If the CDN fails, original controls remain. If recognition fails or costs change, text runs all six labs.'],
  ['MODEL', 'Deterministic parser plus a small local physics-command fallback. MuRIL failed its gate; no paid API or Wispr API.']
]) {
  s += text(label, 52, y, 14, '#1b6d52', 'F2');
  const item = paragraph(body, 170, y, 72, 16, 23); s += item.stream;
  y = item.y - 20;
}
pages.push(s);

s = base(5, 'Launch plan and evidence', 'Test the voice journey before claiming impact');
y = 340;
for (const [label, body] of [
  ['01  VERIFY', 'Fresh-clone six-lab Docker and browser checks; test microphone, keyboard, mobile and screen reader.'],
  ['02  PILOT', 'Invite two teachers and about 60 students; measure transcripts, errors and feedback with consent.'],
  ['03  GROW', 'Revise vocabulary and accessibility; share HTTPS with educators, then expand only after measured use.'],
  ['TODAY', '101 deterministic and 28 simulated-DOM checks pass. One user reported a Hinglish A/B voice run. Earlier four-lab Docker/browser checks passed; six-lab device review is pending.']
]) {
  s += text(label, 52, y, 14, '#1b6d52', 'F2');
  const item = paragraph(body, 170, y, 72, 16, 23); s += item.stream;
  y = item.y - 20;
}
pages.push(s);

// A small PDF writer: catalog, pages tree, two standard fonts, page/content pairs.
const objects = [];
const add = body => { objects.push(body); return objects.length; };
const catalogId = add('<< /Type /Catalog /Pages 2 0 R >>');
const kids = pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ');
add(`<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`);
add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
for (const stream of pages) {
  const contentId = objects.length + 2;
  add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${WIDTH} ${HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`);
  add(`<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}endstream`);
}
let pdf = '%PDF-1.4\n';
const offsets = [0];
objects.forEach((body, index) => {
  offsets.push(Buffer.byteLength(pdf, 'latin1'));
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf, 'latin1');
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, pdf, 'latin1');
console.log(`Wrote ${OUT} (${pages.length} pages)`);

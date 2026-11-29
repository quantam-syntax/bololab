(() => {
  'use strict';
  const labels = [
    ['force', 'Push force', 'Sliding block: change the push in newtons.'],
    ['friction', 'Friction', 'Sliding block: change the friction coefficient.'],
    ['unknown', 'Unclear or no change', 'Ask a question, negate a change, or mention an unsupported setting.']
  ];
  const $ = id => document.getElementById(id);
  const entries = [];
  let recognition = null;
  let source = 'manual';
  let recognizedText = '';
  let recording = false;
  const status = message => { $('status').textContent = message; };
  const speakerCode = () => `speaker-${Array.from(crypto.getRandomValues(new Uint8Array(4)),
    byte => byte.toString(16).padStart(2, '0')).join('')}`;
  $('speaker').value = speakerCode();
  for (const [key, name] of labels) {
    const option = document.createElement('option');
    option.value = key; option.textContent = name; $('label').append(option);
  }
  function updateHint() {
    $('task-hint').textContent = labels.find(row => row[0] === $('label').value)[2];
  }
  function updateCount() {
    $('count').textContent = String(entries.length);
    $('entries').replaceChildren();
    entries.forEach(entry => {
      const li = document.createElement('li');
      li.textContent = `${entry.label} · ${entry.language} · ${entry.source}: ${entry.text}`;
      $('entries').append(li);
    });
  }
  function resetDraft() {
    $('transcript').value = '';
    $('meaning').checked = false;
    source = 'manual'; recognizedText = '';
  }
  $('label').addEventListener('change', updateHint);
  updateHint();
  $('language').addEventListener('change', () => {
    $('recognition-language').value = ({ hi: 'hi-IN', hinglish: 'hinglish', en: 'en-IN' })[$('language').value];
  });
  $('transcript').addEventListener('input', () => {
    if ($('transcript').value.trim() !== recognizedText) source = 'manual_edited';
  });
  $('speak').addEventListener('click', () => {
    if (!$('consent').checked) { status('Read and check the consent box first.'); $('consent').focus(); return; }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) { status('Speech recognition is unavailable in this browser. You can type, but typed text is not real speech data.'); return; }
    if (recording) return;
    resetDraft();
    recognition = new Recognition();
    recognition.lang = $('recognition-language').value === 'hinglish' ? 'en-IN' : $('recognition-language').value;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = event => {
      recognizedText = Array.from(event.results).map(result => result[0].transcript).join(' ').trim();
      $('transcript').value = recognizedText;
      source = 'browser_speech_recognition';
      status('Review the recognised words and intended setting, then save.');
    };
    recognition.onerror = event => status(`Recognition error: ${event.error}. Check microphone permission, browser support and network.`);
    recognition.onend = () => { recording = false; $('speak').disabled = false; $('stop').disabled = true; };
    try {
      recognition.start(); recording = true;
      $('speak').disabled = true; $('stop').disabled = false;
      status('Listening for one command…');
    } catch (error) { status(`Could not start recognition: ${error.message}`); recognition = null; }
  });
  $('stop').addEventListener('click', () => { if (recognition && recording) recognition.stop(); });
  $('save').addEventListener('click', () => {
    if (!$('consent').checked) { status('Consent is required before saving.'); return; }
    const speaker = $('speaker').value.trim();
    if (!/^[a-zA-Z0-9_-]{4,40}$/.test(speaker)) { status('Use a 4–40 character speaker code with letters, numbers, _ or -.'); $('speaker').focus(); return; }
    const value = $('transcript').value.trim().replace(/\s+/g, ' ');
    if (value.length < 4 || value.length > 300) { status('Enter a command between 4 and 300 characters.'); return; }
    if (!$('meaning').checked) { status('Confirm that the transcript and intended setting match before saving.'); return; }
    entries.push({
      id: `${speaker}-${Date.now()}-${entries.length}`, speaker_id: speaker,
      text: value, label: $('label').value, language: $('language').value,
      recognition_language: $('recognition-language').value === 'hinglish' ? 'en-IN' : $('recognition-language').value, source,
      meaning_preserved: true, consent: true, created_at: new Date().toISOString()
    });
    $('speaker').readOnly = true;
    updateCount(); resetDraft(); status('Saved locally. Export the JSON before closing this tab.');
  });
  $('next').addEventListener('click', () => {
    $('label').selectedIndex = ($('label').selectedIndex + 1) % labels.length;
    updateHint(); resetDraft(); $('label').focus();
  });
  $('export').addEventListener('click', () => {
    if (!entries.length) { status('Save at least one reviewed entry first.'); return; }
    const payload = { schema_version: 1, exported_at: new Date().toISOString(),
      notice: 'Browser transcripts only; no audio; no automated upload.', entries };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url;
    link.download = `bololab-voice-${$('speaker').value.trim() || 'session'}.json`;
    link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    status('JSON downloaded. Keep it under data/private/exports/; do not put private transcripts in the public repository.');
  });
  $('clear').addEventListener('click', () => {
    if (recognition && recording) recognition.abort();
    entries.length = 0; resetDraft(); updateCount();
    $('speaker').readOnly = false;
    status('Session entries cleared from this page. Previously downloaded files are separate.');
  });
})();

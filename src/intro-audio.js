#!/usr/bin/env node
/* Joins the first-shift intro's eight recordings into two files, one per language (22 Dec 2026, to free six artifact files for the
   new bone figures): app/audio/intro-en.mp3 and intro-ms.mp3, as journey-audio.js does for the journey's stops. Each screen's take is
   decoded to PCM, the takes are joined with GAP seconds of silence between them, and the whole is encoded once as the sources are
   (MP3, 24 kHz, mono, 64 kb/s). Prints INTRO_AUDIO for engine.js: each screen's start and length in seconds, from the decoded
   sample counts, and checks the joined file's length against their sum.
   Sources: narration/read-aloud/intro-joined/intro-<n>-<lang>.mp3 (the takes as published, copied there by this script the first
   time from app/audio/, before those are removed; the WAV masters are in narration/read-aloud/intro-en/ and intro-ms/).
   Run: node intro-audio.js  (needs ffmpeg and ffprobe on PATH) */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), APP = path.join(ROOT, 'app', 'audio'), KEEP = path.join(ROOT, 'narration', 'read-aloud', 'intro-joined');
const RATE = 24000, GAP = 0.3, N = 4, TMP = path.join(require('os').tmpdir(), 'gz-intro-audio');
fs.mkdirSync(KEEP, {recursive:true}); fs.mkdirSync(TMP, {recursive:true});
const run = (cmd, args) => execFileSync(cmd, args, {stdio:['ignore', 'pipe', 'pipe']}).toString();
const out = {};
for (const lang of ['en', 'ms']) {
  const parts = [], segs = [];
  let at = 0;
  for (let i = 1; i <= N; i++) {
    const name = `intro-${i}-${lang}.mp3`, master = path.join(KEEP, name);
    if (!fs.existsSync(master)) fs.copyFileSync(path.join(APP, name), master);
    const raw = path.join(TMP, `${lang}-${i}.raw`);
    run('ffmpeg', ['-v', 'error', '-y', '-i', master, '-ac', '1', '-ar', String(RATE), '-f', 's16le', raw]);
    const n = fs.statSync(raw).size / 2, dur = n / RATE;
    segs.push({at:+at.toFixed(3), dur:+dur.toFixed(3)});
    parts.push(fs.readFileSync(raw));
    at += dur;
    if (i < N) { const g = Math.round(GAP * RATE); parts.push(Buffer.alloc(g * 2)); at += g / RATE; }
  }
  const pcm = path.join(TMP, `${lang}.raw`), mp3 = path.join(APP, `intro-${lang}.mp3`);
  fs.writeFileSync(pcm, Buffer.concat(parts));
  run('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', String(RATE), '-ac', '1', '-i', pcm, '-c:a', 'libmp3lame', '-b:a', '64k', '-ar', String(RATE), '-ac', '1', mp3]);
  const total = fs.statSync(pcm).size / 2 / RATE;
  const dec = path.join(TMP, `${lang}-check.raw`);
  run('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-f', 's16le', '-ac', '1', '-ar', String(RATE), dec]);
  const decoded = fs.statSync(dec).size / 2 / RATE;
  console.log(`${lang}: ${fs.statSync(mp3).size} bytes; PCM ${total.toFixed(3)} s; decoded ${decoded.toFixed(3)} s`);
  if (Math.abs(decoded - total) > 0.06) throw new Error(lang + ': the joined file decodes to ' + decoded + ' s, not ' + total);
  out[lang] = segs;
}
console.log('const INTRO_AUDIO = ' + JSON.stringify({en:{src:'audio/intro-en.mp3', s:out.en}, ms:{src:'audio/intro-ms.mp3', s:out.ms}}) + ';');

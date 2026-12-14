/* IV antibiotic memo film: the narration as scripted (SPEC.md), word times and the levelled voice.
   node work/prep.cjs
   Reads work/vo-raw/sNN.wav (the VoiceStudio takes as saved) and work/sNN.json (whisper.cpp, -ml 1 -sow -oj, on a 16 kHz copy),
   aligns whisper's words to the script's words (a word whisper heard differently, such as "50" for "fifty", takes the time of
   the word it heard in its place, else it is spread between its neighbours), writes work/timing.json, and writes the voice
   levelled as one: every take gets the same gain, so the whole narration measures -16 LUFS (assets/vo/sNN.wav). */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const MS = process.argv[2] === 'ms';
/* `node work/prep.cjs ms`: the Malay take (script-ms.json, vo-raw-ms/, ms/sNN.json) into timing-ms.json and assets/vo-ms/; the English files are left alone */
const SCRIPT = MS ? require('./script-ms.json').lines.map(l => [l[0], l[1]]) : require('./script.cjs');
const RAW = MS ? 'vo-raw-ms' : 'vo-raw', JS = MS ? 'ms' : '.', VO = MS ? 'vo-ms' : 'vo', TIMING = MS ? 'timing-ms.json' : 'timing.json';
/* Malay only: a looser match, since whisper spells some Malay words its own way (kemah for khemah, AEV for IV) */
const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
const same = (a, b) => a === b || (MS && a.length >= 4 && b.length >= 4 && (lev(a, b) <= 1 || a.startsWith(b) || b.startsWith(a)));
const ff = a => execFileSync('ffmpeg', ['-hide_banner', '-y', ...a], { stdio: ['ignore', 'pipe', 'pipe'] });
const dur = f => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const norm = w => w.toLowerCase().replace(/[^a-z0-9]/g, '');
const out = [];
for (const [id, text] of SCRIPT) {
  const raw = path.join(__dirname, RAW, id + '.wav');
  const J = JSON.parse(fs.readFileSync(path.join(__dirname, JS, id + '.json'), 'utf8'));
  const heard = J.transcription.map(s => ({ w: s.text.trim(), s: s.offsets.from / 1000, e: s.offsets.to / 1000 })).filter(x => norm(x.w))
    .flatMap(x => { if (!MS || !/-/.test(x.w)) return [x]; const ps = x.w.split('-').filter(q => norm(q)), d = (x.e - x.s) / ps.length; return ps.map((w, i) => ({ w, s: +(x.s + d * i).toFixed(3), e: +(x.s + d * (i + 1)).toFixed(3) })); });
  const words = text.split(/\s+/).map(w => ({ w, s: null, e: null }));
  let j = 0;
  for (const x of words) {
    const k = heard.slice(j, j + (MS ? 5 : 3)).findIndex(h => same(norm(h.w), norm(x.w)));
    if (k >= 0) { Object.assign(x, { s: heard[j + k].s, e: heard[j + k].e }); j += k + 1; }
  }
  /* words whisper heard differently: take the time of the unmatched word(s) between matched neighbours, else spread evenly */
  for (let i = 0; i < words.length; i++) {
    if (words[i].s !== null) continue;
    let a = i; while (a < words.length && words[a].s === null) a++;
    const t0 = i ? words[i - 1].e : (heard[0] ? heard[0].s : 0), t1 = a < words.length ? words[a].s : heard[heard.length - 1].e;
    const n = a - i;
    for (let q = 0; q < n; q++) { words[i + q].s = +(t0 + (t1 - t0) * q / n).toFixed(3); words[i + q].e = +(t0 + (t1 - t0) * (q + 1) / n).toFixed(3); words[i + q].guessed = true; }
    i = a - 1;
  }
  out.push({ id, text, dur: +dur(raw).toFixed(3), heard: heard.map(h => h.w).join(' '), words });
}
/* one gain for the whole narration */
const list = path.join(__dirname, 'vo-list.txt');
fs.writeFileSync(list, out.map(o => `file '${RAW}/${o.id}.wav'`).join('\n'));
const joined = path.join(__dirname, 'vo-joined.wav');
ff(['-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', joined]);
const r = require('child_process').spawnSync('ffmpeg', ['-hide_banner', '-i', joined, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' });
const I = Number((/I:\s+(-?[\d.]+) LUFS/.exec(r.stderr.split('Summary:').pop()) || [])[1]);
const gain = -16 - I;
fs.mkdirSync(path.join(ROOT, 'assets', VO), { recursive: true });
for (const o of out) ff(['-i', path.join(__dirname, RAW, o.id + '.wav'), '-af', `volume=${gain.toFixed(2)}dB`, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', path.join(ROOT, 'assets', VO, o.id + '.wav')]);
fs.writeFileSync(path.join(__dirname, TIMING), JSON.stringify({ voiceLUFS: I, gainDb: +gain.toFixed(2), sentences: out }, null, 1));
for (const o of out) console.log(o.id, o.dur + ' s', '| heard:', o.heard, o.words.some(w => w.guessed) ? '| guessed: ' + o.words.filter(w => w.guessed).map(w => w.w).join(' ') : '');
console.log('voice', I, 'LUFS; gain', gain.toFixed(2), 'dB');

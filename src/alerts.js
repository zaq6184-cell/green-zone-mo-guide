#!/usr/bin/env node
/* The current alerts, on their own (27 Dec 2026). The lines are in parts/alerts.json, each with a note on where it was read.

   node alerts.js                 checks them and writes app/data/alerts.json, the small file the web app reads when it opens
   node alerts.js --use <file>    takes a new list first (the draft watch.js writes, sources/watch/alerts-draft.json), if it passes

   To publish a new week's figures: run this, then commit src/parts/alerts.json and app/data/alerts.json and push, at Krishna's word
   (rule 1). No build is needed: a phone shows the newer list the next time it opens the guide with a signal. The next full build puts
   the same list in the page. The claude.ai copy shows a new list only when it is published again.

   As a module, build.js, watch.js and the test use load, clean, served and faults. The check itself is the page's own (alertsOk in
   parts/engine.js), so the page and this script cannot disagree. */
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, 'parts', 'alerts.json'), OUT = path.join(__dirname, '..', 'app', 'data', 'alerts.json');

const load = f => JSON.parse(fs.readFileSync(f || FILE, 'utf8'));
const clean = j => ({at: j.at, lines: j.lines.map(({_note, ...l}) => l)}); /* the notes stay here */
const served = j => JSON.stringify(clean(j)) + '\n';
const ok = (() => {
  const src = fs.readFileSync(path.join(__dirname, 'parts', 'engine.js'), 'utf8');
  const cut = (a, b) => { const i = src.indexOf(a), j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error('alerts.js: ' + a + ' is not in engine.js'); return src.slice(i, j + b.length); };
  return new Function(cut('const AL_MAP = ', '};\n') + cut('function alertsOk(j){', '\n}\n') + 'return alertsOk;')();
})();
/* What is wrong with a list, in words: [] when nothing is. ids: the guide's entries, so a line cannot open a page that is not there */
function faults(j, ids){
  const out = [];
  if (!ok(clean(j))) out.push((j.lines || []).filter(l => !ok({at: '2026-01-01', lines: [clean({at: '', lines: [l]}).lines[0]]})).map(l => `the ${l.k || '?'} line is not whole`).join(', ') || 'the list is not whole (its date, or two lines of one name)');
  for (const l of j.lines || []){
    if (!l._note) out.push(`the ${l.k} line does not say where it was read (_note)`);
    if (/\u2014/.test(JSON.stringify(l))) out.push(`the ${l.k} line has an em dash`);
    const id = String(l.at || '').slice(1).split('--')[0];
    if (ids && !ids.includes(id)) out.push(`the ${l.k} line opens ${l.at}, which is not in the guide`);
    const f = l.fig;
    if (f && f.k === 'trend'){ const end = new Date(Date.parse(f.d0) + (f.v.length * 7 - 1) * 864e5).toISOString().slice(0, 10), wk = f.w0 + f.v.length - 1; if (!l.t.includes('Week ' + (wk > 52 ? wk - 52 : wk)) || l.until < end) out.push(`the ${l.k} line's words and its chart end on different weeks`); }
  }
  return out;
}
/* The dengue line for the next week, from page 1 of JKN Selangor's own report as pdftotext gives it. Every figure is read from the report's
   sentence and then checked: against its table, against its own sums, and against the line it follows. One check that fails, and there is no line. */
const BM = {januari:0, februari:1, mac:2, april:3, mei:4, jun:5, julai:6, ogos:7, september:8, oktober:9, november:10, disember:11}, MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], KEEP = 15;
function dengue(line, text, href, today){
  const t = text.replace(/\s+/g, ' '), num = s => +String(s).replace(/,/g, ''), n = x => x.toLocaleString('en-GB'), bad = [], pc = (x, y) => (Math.abs(x - y) / y * 100).toFixed(1), iso = d => d.toISOString().slice(0, 10);
  const W = t.match(/bagi tempoh (\d+) (\w+)(?: (\d{4}))? hingga (\d+) (\w+) (\d{4}), sebanyak ([\d,]+) kes demam denggi telah dilaporkan di Negeri Selangor, iaitu (penurunan|peningkatan) sebanyak ([\d.]+)% \(([\d,]+) kes\) berbanding ([\d,]+) kes pada ME ?(\d+)\/(\d+)/i);
  const C = t.match(/dari ME ?0?1\/(\d+) sehingga ME ?(\d+)\/(\d+), ([\d,]+) kes demam denggi telah dilaporkan,? iaitu (peningkatan|penurunan) sebanyak ([\d.]+)% \(([\d,]+) kes\) berbanding tempoh yang sama pada tahun (\d+) \(([\d,]+) kes\)/i);
  const D = t.match(/\((\d+)\) kes kematian denggi dilaporkan.{0,90}? berbanding \D{0,40}\((\d+)\) kes kematian/i);
  const tab = ' ' + t.slice(Math.max(0, t.indexOf('Jadual 1'))) + ' ', has = x => tab.includes(' ' + x + ' '); /* the table's own order changes from week to week, so each figure is looked for in it */
  if (!W || !C || !D) return {bad: ['the first page does not read as usual: ' + [!W && 'the week', !C && 'the total', !D && 'the deaths'].filter(Boolean).join(', ')]};
  const week = num(C[2]), year = num(C[3]), wk = num(W[7]), prev = num(W[11]), cum = num(C[4]), was = num(C[9]), f = line.fig, last = f.v[f.v.length - 1];
  const end = new Date(Date.UTC(+W[6], BM[W[5].toLowerCase()], +W[4])), start = new Date(end.getTime() - 6 * 864e5), next = new Date(Date.parse(f.d0) + f.v.length * 7 * 864e5);
  const old = line.t.match(/: ([\d,]+) cases in weeks? (?:1 to )?(\d+) of (\d+)/), same = old && +old[3] === year;
  const need = (ok, why) => { if (!ok) bad.push(why); };
  need(prev === last, `the week before is ${n(prev)} in the report and ${n(last)} in the guide`);
  need(iso(start) === iso(next), `the report's week starts on ${iso(start)}, and the next one due starts on ${iso(next)}`);
  need(start.getUTCDate() === +W[1] && start.getUTCMonth() === BM[W[2].toLowerCase()], 'the dates of the week do not make seven days');
  need(same ? num(old[1]) + wk === cum && week === +old[2] + 1 : week === 1 && cum === wk, `the total does not add up: ${old ? old[1] : '?'} and ${n(wk)} against ${n(cum)}`);
  need(pc(wk, prev) === (+W[9]).toFixed(1) && Math.abs(wk - prev) === num(W[10]) && (wk < prev) === /^penu/i.test(W[8]), 'the change on the week before does not work out');
  need(pc(cum, was) === (+C[6]).toFixed(1) && Math.abs(cum - was) === num(C[7]) && (cum < was) === /^penu/i.test(C[5]), 'the change on last year does not work out');
  need(t.includes('Jadual 1') && [prev, wk, was, cum].every(x => has(n(x))) && has((wk < prev ? '-' : '') + W[9] + '%') && has((cum < was ? '-' : '') + C[6] + '%'), 'the table does not print the sentence\'s figures');
  if (bad.length) return {bad};
  const cut = Math.max(0, f.v.length + 1 - KEEP), v = [...f.v, wk].slice(cut), yr = f.wks || 52, w0 = f.w0 + cut, turn = w0 > yr, d0 = iso(new Date(Date.parse(f.d0) + cut * 7 * 864e5));
  const day = (d, y) => `${d.getUTCDate()} ${MO[d.getUTCMonth()]}${y ? ' ' + d.getUTCFullYear() : ''}`, oneY = start.getUTCFullYear() === end.getUTCFullYear(), oneM = oneY && start.getUTCMonth() === end.getUTCMonth();
  const w1 = turn ? w0 - yr : w0, y0 = turn || w0 + v.length - 1 <= yr ? year : year - 1;
  return {bad, line: {...line, _note: `Read by watch.js on ${today}, page 1 of the report with pdftotext; the report's sentence, its table, its sums and the line before it agree (${n(cum - wk)} + ${n(wk)} = ${n(cum)}). fig.v: each week's cases as its own JKN Selangor report prints them; week ${w1} starts on ${d0}.`,
    t: `Dengue in Selangor: ${n(cum)} cases in week${week === 1 ? ' 1' : 's 1 to ' + week} of ${year}, ${(+C[6]).toFixed(1)}% ${cum < was ? 'fewer' : 'more'} than the same week${week === 1 ? '' : 's'} of ${C[8]}, and ${D[1]} death${D[1] === '1' ? '' : 's'} against ${D[2]}. Week ${week} had ${n(wk)}, ${wk < prev ? 'down' : 'up'} ${(+W[9]).toFixed(1)}% on the week before.`,
    d: `Week ${week}, ${oneM ? start.getUTCDate() : day(start, !oneY)} to ${day(end, true)}`, src: `JKN Selangor, situation report ME${week}/${year}`, href, until: iso(new Date(end.getTime() + 15 * 864e5)),
    fig: {...f, w0: w1, d0, v, ...(turn ? {wks: undefined} : {}), src: `JKN Selangor situation reports ME${w1}${y0 === year ? '' : '/' + y0} to ME${week}/${year}`}}};
}
module.exports = {load, clean, served, faults, ok, dengue, FILE, OUT};

if (require.main === module){
  const i = process.argv.indexOf('--use'), from = i > 0 ? path.resolve(process.argv[i + 1] || '') : null, now = load(), next = from ? load(from) : now;
  const bad = faults(next);
  if (bad.length){ console.error('Not used: ' + bad.join('; ')); process.exit(1); }
  if (from && next.at <= now.at){ console.error(`Not used: its date, ${next.at}, is not after the list's, ${now.at}. A page shows a list only when it is newer.`); process.exit(1); }
  if (from) fs.writeFileSync(FILE, JSON.stringify(next, null, 1) + '\n');
  fs.writeFileSync(OUT, served(next));
  console.log(`${next.lines.length} alerts, checked ${next.at}: ${next.lines.map(l => l.s + ' until ' + l.until).join('; ')}`);
  console.log('Wrote app/data/alerts.json' + (from ? ' and src/parts/alerts.json' : '') + '. To publish, at Krishna\'s word: commit both files and push.');
}

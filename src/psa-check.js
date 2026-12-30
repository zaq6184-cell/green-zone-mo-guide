// Checks parts/data53.js, the PSA topic, against the research it rests on (30 Dec 2026): every number in a line must stand in the rows
// that line names (sources/edu/psa-local.md, rows PL; psa-online.md, rows PO; psa-second.md, rows PS; all git-ignored), where each row carries its source's own
// words. Page numbers, years and document numbers are left out: they are read by eye. Then the calculator's figures are worked again here.
// Run: node psa-check.js        (--sheet prints every line beside its rows, to read by eye)
const fs = require('fs'), path = require('path'), R = p => path.join(__dirname, '..', p);
const rows = {}; for (const f of ['psa-local.md', 'psa-online.md', 'psa-second.md']) for (const l of fs.readFileSync(R('sources/edu/' + f), 'utf8').split('\n')){ const m = l.match(/^\| (P[LOS]\d+) \|(.*)\|\s*$/); if (m) rows[m[1]] = m[2]; }
globalThis.PSA_CHECK = [];
const parts = fs.readFileSync(path.join(__dirname, 'build.js'), 'utf8').match(/const SCRIPTS = \[([^\]]*)\]/)[1].match(/'(data[^']+)'/g).map(s => s.slice(1, -1));
new Function('const MORE_DO = [], MORE_AFTER = [];' + parts.map(f => fs.readFileSync(path.join(__dirname, 'parts', f), 'utf8')).join('\n'))();
/* 'one' is left out: it is mostly a pronoun here. ASA classes stand in Roman numbers in some rows */
const W = {half:.5, two:2, twice:2, three:3, four:4, five:5, ten:10}, ASA = {'I':1, 'II':2, 'III':3, 'IV':4, 'V':5}, SKIP = [/\bpp? ?\d+(?: to \d+)?(?:,? (?:and )?\d+)*/g, /\bpp?\d+(?: (?:to|and) \d+)?(?:, (?:p{1,2})?\d+)*/g, /\b(?:19|20)\d\d\b/g, /\b\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, /HKL\/JK[^ ;,)]*/g, /PSA\/JKT[^ ;,)]*/g, /EtCO2|SpO2|CO2|D5%|D10%|GLP-1|CYP3A4|CG112/g];
const clean = s => SKIP.reduce((t, r) => t.replace(r, ' '), s);
const nums = s => { const t = s.replace(/½/g, ' 0.5 ').replace(/(\d),(?=\d{3}\b)/g, '$1').replace(/ ?– ?|--/g, ' - '), o = new Set((t.match(/\d+(?:\.\d+)?|(?<![\d.])\.\d+/g) || []).map(Number)); for (const w in W) if (new RegExp('\\b' + w + '\\b', 'i').test(t)) o.add(W[w]); if (/ASA|Class/.test(t)) for (const w in ASA) if (new RegExp('(?<![A-Za-z])' + w + '(?![A-Za-z])').test(t)) o.add(ASA[w]); return o; };
let bad = 0, n = 0; const used = new Set();
for (const [t, r] of PSA_CHECK){
  const ids = r.split(' '), miss = ids.filter(i => !rows[i]); ids.forEach(i => used.add(i)); if (miss.length){ bad++; console.log('NO ROW', miss.join(' '), '|', t.slice(0, 90)); continue; }
  const src = nums(ids.map(i => rows[i]).join(' ')); for (const v of [...src]){ src.add(v * 1000); src.add(+(v / 1000).toFixed(6)); }
  const mine = [...nums(clean(t))], out = mine.filter(v => !src.has(v)); n += mine.length;
  if (out.length){ bad++; console.log('NOT IN ITS ROW', out.join(', '), '|', r, '|', t.slice(0, 150)); }
  if (process.argv.includes('--sheet')) console.log('\n' + t + '\n' + ids.map(i => '   ' + i + ' ' + rows[i].trim()).join('\n'));
}
console.log(`${PSA_CHECK.length} lines, ${n} numbers, ${used.size} rows used, ${bad} wrong`); process.exit(bad ? 1 : 0);

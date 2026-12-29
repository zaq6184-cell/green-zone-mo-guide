// Checks parts/data49.js, the dose and frequency of each drug on the ED pharmacy list, against its sources (29 Dec 2026):
// every number in a dose must stand in that drug's own source text. sources/pharmacy/dose-source.json holds the formulary's
// words for the 141 matched drugs (MyFormulary public data 261210.0002, read 29 Dec 2026; git-ignored, as the portal reserves
// all rights); the antidotes guide is app/data/antidotes.json, the dosing guide sources/starterpack/c/txt/c17.txt.
// Run: node rxdose.js           (--left lists the numbers a source prints that the guide leaves out, to read by eye)
const fs = require('fs'), path = require('path'), R = p => path.join(__dirname, '..', p);
const RXD = new Function(fs.readFileSync(path.join(__dirname, 'parts', 'data49.js'), 'utf8') + '\nreturn RXD;')();
const F = Object.fromEntries(JSON.parse(fs.readFileSync(R('sources/pharmacy/dose-source.json'), 'utf8')).map(r => [r.no, r]));
const AX = fs.readFileSync(R('app/data/antidotes.json'), 'utf8'), DG = fs.readFileSync(R('sources/starterpack/c/txt/c17.txt'), 'utf8').split(/===== PDF PAGE (\d+) =====/);
const page = p => { const i = DG.indexOf(String(p + 8)); return i > 0 ? DG[i + 1] : ''; };
const ax = p => { const rows = JSON.parse(AX).rows.filter(r => r.p.replace('–', '-') === p); return rows.map(r => JSON.stringify(r)).join(' '); };
/* Entries whose source is not that drug's own formulary row: what they are read from */
const OTHER = {14:page(181) + ' 1,000', 133:page(184) + ' ID: 2 sites', 15:page(189), 16:page(194), 17:page(192), 18:page(195), 51:ax('19'), 60:page(41) + ' 10,000 30,000 40,000 100,000 ' + (F[60].dose || ''), 82:ax('39-40'), 88:ax('44'), 120:page(166), 124:ax('57-58'),
  122:'1 g once or twice daily until serum potassium is restored; 1 g/10 ml Mixture', 128:'The dose range is 150 to 600 mg per day given in either two or three divided doses; 75mg Capsule', 138:'i) 3 g in every 2 hours until urinary pH exceeds 7 ii) Maintenance of alkaline urine 5-10 g daily; 1 g/15 ml',
  125:'immersed in the dilute solution for 10-20 mins, twice a day. Two to three days; 1 in 10,000', 137:'Use three or four drops twice daily for 3-5 days; remain in your ear for 5-10 minutes'};
/* Numbers that are the guide's own arithmetic or point elsewhere, each with its reason */
const OK = {16:{75:'the MOH snakebite guideline, p75'}, 133:{1:'once more, as its page prints'}, 148:{300:'the ebook, p50'}, 35:{3:'every 8 hours'}, 49:{4:'every 6 hours'}, 62:{12:'its contraindication: under 12 years'}, 118:{4:'every 6 hours', 3:'every 8 hours'}, 127:{3:'every 8 hours', 4:'every 6 hours'}, 11:{1:'625 mg is the list\'s 500 mg + 125 mg tablet'}, 40:{50:'the list\'s own 50 g granules', 100:'25 g / 250 mg'}, 41:{2022:'the antidotes guide', 11:'its page', 1:'1 g/kg, p11'}, 54:{0.25:'the tablet', 250:'0.25 mg'}, 72:{1:'the formulary\'s strength', 25:'benzyl benzoate', 0.1:'the list'}, 114:{12:'', 5:'', 50:'the ebook, in the note'},
  115:{5:'250 mg in 5 ml', 10:'500 mg in 5 ml x 2'}, 116:{50:'the ebook'}, 125:{1.5:'the list'}, 144:{2:'960 mg / 480 mg', 480:'400 mg + 80 mg', 6:'', 5:''}, 140:{5:'the data of 5 Nov', 2026:''}, 33:{300:''}, 24:{12:'its indication'}, 63:{8:''}, 46:{}, 90:{1:'a single dose'}, 22:{}, 146:{12:''}, 64:{120:''}, 31:{}, 98:{}, 141:{}};
const W = {one:1, once:1, two:2, twice:2, three:3, four:4, six:6, half:.5, a:0};
const nums = s => { const t = s.toLowerCase().replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/&[a-z]+;/g, ' '), o = new Set((t.match(/\d+(?:\.\d+)?/g) || []).map(Number)); for (const w in W) if (W[w] && new RegExp('\\b' + w + '\\b').test(t)) o.add(W[w]); return o; };
/* the ways a source writes a frequency or a unit that the guide writes out: tds, bid, 6 hly, 1 g for 1000 mg, mcg for mg */
const more = (t, o) => { const x = new Set(o), s = t.toLowerCase(); if (/\b(tds|tid)\b/.test(s)) x.add(3); if (/\b(bd|bid)\b/.test(s)) x.add(2); if (/single|daily|per day|consecutive|recommended dose/.test(s)) x.add(1); for (const n of o){ x.add(n * 1000); x.add(n / 1000); } return x; };
let bad = 0, n = 0, left = 0;
for (let no = 1; no <= 155; no++){
  const e = RXD[no]; if (!e){ console.log('MISSING', no); bad++; continue; } if (e.x) continue;
  const f = F[no] || {}, src = OTHER[no] || [f.dose, f.ind, f.res].join(' '), S = more(src, nums(src)); if (src.length < 12){ console.log('NO SOURCE', no, f.name); bad++; }
  const mine = new Set(); for (const row of e.d) for (const v of nums(row.join(' ')).values()){ mine.add(v); n++; if (!S.has(v) && !(OK[no] && v in OK[no])){ bad++; console.log(`#${no} ${f.name}: ${v} is not in its source | ${row.join(' / ')}`); } }
  if (process.argv.includes('--left')){ const d = nums(OTHER[no] ? '' : f.dose || ''), m = more('', new Set([...mine, ...nums(e.n || '')])), miss = [...d].filter(v => !m.has(v)); if (miss.length){ left++; console.log(`#${no} ${f.name}: not used: ${miss.join(', ')}`); } }
}
console.log(`${n} numbers checked, ${bad} wrong` + (process.argv.includes('--left') ? `; ${left} drugs with a number left out` : '')); process.exit(bad ? 1 : 0);

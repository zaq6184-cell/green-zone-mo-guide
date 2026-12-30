#!/usr/bin/env node
/* Check the guide's content before every build.

   Loads parts/data.js, data2.js, data3.js, data4.js, data5.js, data6.js, data7.js, data8.js, data9.js, data10.js, data11.js, data12.js and data13.js and checks every entry in P:
   - the start node exists, and every option and "next" points to a node that exists;
   - every node is a question (opts), a step (step + next) or an outcome (end + items);
   - every node can be reached from the start;
   - every link (node links, "see also") points to an entry, a step (#entry--node), a view of the app, or a source PDF in Google Drive;
   - a scored checklist (check:'score') has a suggest function.

   Expected result since the starter pack round (12 Nov 2026): "65 entries; rules: 23" and "no errors".
   Usage: node check-data.js [folder with the data files]     (npm run check) */
const fs = require('fs');
const path = require('path');

const dir = path.resolve(process.argv[2] || path.join(__dirname, 'parts'));
const parts = ['data.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'data6.js', 'data7.js', 'data8.js', 'data9.js', 'data10.js', 'data11.js', 'data12.js', 'data13.js', 'data14.js', 'data15.js', 'data16.js', 'data17.js', 'data18.js', 'data19.js', 'data20.js', 'data21.js', 'data22.js', 'data23.js', 'data24.js', 'data25.js', 'data26.js', 'data27.js', 'data28.js', 'data30.js', 'data31.js', 'data32.js', 'data33.js', 'data34.js', 'data35.js', 'data36.js', 'data37.js', 'data38.js', 'data39.js', 'data40.js', 'data41.js', 'data42.js', 'data43.js', 'data44.js', 'data45.js', 'data46.js', 'data47.js', 'data48.js', 'data49.js', 'data50.js', 'data51.js', 'data52.js', 'data53.js'].filter(f => fs.existsSync(path.join(dir, f)));
const src = parts.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') + '\nmodule.exports = P; module.drip = DRIP; module.resus = RESUS; module.rxd = RXD; module.edrx = EDRX; module.see = SEE; module.dis = DIS;';
const m = {exports: {}};
new Function('module', src)(m);
const P = m.exports;

/* Views of the app that a link may point to (see the route list at the top of engine.js) */
const VIEWS = ['top', 'home', 'search', 'tour', 'video', 'journey', 'learn', 'rules', 'pathways', 'saved', 'quiz', 'numbers', 'links', 'tools', 'poster', 'new', 'about', 'intro', 'install', 'pharmacy', 'dilution', 'share', 'guidelines', 'antidotes', 'antibiotics', 'abbreviations', 'arrest'];
/* Every calculator the engine defines: the keys of its CALCS object */
const CALC_IDS = (() => { const e = fs.readFileSync(path.join(dir, 'engine.js'), 'utf8'), b = e.slice(e.indexOf('const CALCS = {'), e.indexOf('\n};', e.indexOf('const CALCS = {'))); return [...b.matchAll(/^  ([a-z0-9]+):\{t:'/gm)].map(m => m[1]); })();
/* 'dg:49' opens printed page 49 of the ED dosing and dilution guide (data46.js): its picture is app/sp/c17-p<49 + 8>.webp */
const SP = path.join(__dirname, '..', 'app', 'sp'), dgOk = p => p >= 1 && p <= 227 && (!fs.existsSync(SP) || fs.existsSync(path.join(SP, `c17-p${p + 8}.webp`)));
const okHref = h => {
  if (/^dg:\d+$/.test(h)) return dgOk(+h.slice(3));
  if (/^https:\/\/drive\.google\.com\/(file\/d\/[\w-]+\/view|uc\?export=download&id=[\w-]+)$/.test(h)) return true; /* a source document's PDF in Drive, to open or download */
  if (/^https:\/\/linktr\.ee\/(hkldoctors_starterpack|pusat_sumber_farmasi|medsafehkl)$/.test(h) || h === 'https://sites.google.com/moh.gov.my/mers-bapfkkm/home') return true; /* the hospital's own link pages (starter pack round, 12 Nov 2026) and MOH's error reporting (its current page since 30 Nov 2026: mers.moh.gov.my no longer exists) */
  if (/^https:\/\/sites\.google\.com\/moh\.gov\.my\/nag\/contents\/section-[a-c]-[\w-]+(?:\/[\w-]+)?$/.test(h) || /^https:\/\/sites\.google\.com\/moh\.gov\.my\/nag\/appendices\/[\w-]+$/.test(h)) return true; /* the National Antimicrobial Guideline's topic pages: links only (26 Nov 2026) */
  if (/^https:\/\/www\.moh\.gov\.my\/en\/publications-and-reports\/circulars\/list-of-circulars\/[\w-]+$/.test(h)) return true; /* an MOH circular's own page (the Nipah guideline, 26 Nov 2026) */
  const x = h.slice(1);
  if (P[x]) return true;
  const mm = x.match(/^([\w-]+?)--(\w+)$/);
  if (mm && P[mm[1]] && P[mm[1]].nodes[mm[2]]) return true;
  if (/^journey-[1-5]$/.test(x)) return true;
  if (x === 'calc' || (/^calc-([a-z0-9]+)$/.test(x) && CALC_IDS.includes(x.slice(5)))) return true;
  { const s = /^calc-(drip|resus)-([a-z0-9]+)$/.exec(x); if (s) return (s[1] === 'drip' ? m.drip : m.resus).some(d => d.k === s[2]); } /* one drip, or one emergency's drugs (data47.js) */
  return VIEWS.includes(x);
};

const errs = [];
for (const [id, p] of Object.entries(P)) {
  if (!p.nodes[p.start]) errs.push(id + ': bad start');
  for (const [k, n] of Object.entries(p.nodes)) {
    (n.opts || []).forEach(o => { if (!p.nodes[o[1]]) errs.push(`${id}.${k}: option -> ${o[1]} missing`); });
    if (n.step && !p.nodes[n.next]) errs.push(`${id}.${k}: next ${n.next} missing`);
    if (!n.end && !n.step && !n.opts) errs.push(`${id}.${k}: no options`);
    if (n.end && !n.items) errs.push(`${id}.${k}: outcome without items`);
    [...(n.links || []), ...(n.pl || [])].forEach(l => { if (!okHref(l[0])) errs.push(`${id}.${k}: bad link ${l[0]}`); });
    if (n.check === 'score' && typeof n.suggest !== 'function') errs.push(`${id}.${k}: score without suggest`);
  }
  (p.see || []).forEach(l => { if (!okHref(l[0])) errs.push(`${id}: bad see-also link ${l[0]}`); });
  [...(p.dept || []), ...(p.tables || []), ...(p.notes || []).flatMap(t => t.notes)].forEach(t => (t.pl || []).forEach(l => { if (!okHref(l[0])) errs.push(`${id}: bad link ${l[0]} beside "${t.h || t.title}"`); }));
  const seen = new Set(), stack = [p.start];
  while (stack.length) {
    const k = stack.pop();
    if (seen.has(k)) continue;
    seen.add(k);
    const n = p.nodes[k];
    if (!n) continue;
    (n.opts || []).forEach(o => stack.push(o[1]));
    if (n.next) stack.push(n.next);
  }
  Object.keys(p.nodes).forEach(k => { if (!seen.has(k)) errs.push(`${id}.${k}: unreachable`); });
}

/* Dose and frequency (data49.js, 29 Dec 2026): every drug on the ED pharmacy list has a row, with a dose or the words that none was found */
const RXD = m.rxd, ED = m.edrx.items;
ED.forEach(([n, t]) => {
  const e = RXD[n]; if (!e) return errs.push(`dose ${n} ${t}: no row`);
  if (!e.x === !(e.d && e.d.length)) errs.push(`dose ${n} ${t}: needs a dose, or x:1 with none`);
  (e.d || []).forEach(d => { if (d.length !== 3 || !d[2]) errs.push(`dose ${n} ${t}: a row without its dose`); });
  if (e.x && !/Ask the pharmacist/.test(e.n || '')) errs.push(`dose ${n} ${t}: no dose, and no way on`);
  (e.l || []).forEach(l => { if (!okHref(l[0]) && !/^https:\/\/(dermnetnz\.org|patient\.info|calculators\.dermnetnz\.org)\//.test(l[0])) errs.push(`dose ${n} ${t}: bad link ${l[0]}`); });
});
Object.keys(RXD).forEach(n => { if (!ED.some(i => i[0] === +n)) errs.push(`dose ${n}: no such drug on the list`); });
/* See it done (data50.js): each step exists, and each film has its site, its kind and a safe address. node moves.js asks the sites themselves */
Object.entries(m.see).forEach(([s, l]) => {
  const [id, k] = s.split('--'); if (!P[id] || !P[id].nodes[k]) errs.push(`see it done: no step ${s}`);
  if (!l.length) errs.push(`see it done ${s}: nothing to see`);
  const seen = new Set();
  l.forEach(([name, links, pics]) => { if (!name || !links || !links.length) errs.push(`see it done ${s}: ${name || 'no name'} has no link`);
    (links || []).forEach(([u, by, kind, mins]) => { if (!/^https:\/\/[\w.-]+\//.test(u) || seen.has(u + name)) errs.push(`see it done ${s}: bad or repeated link ${u}`); seen.add(u + name); if (!by || !/^(video|animation|pictures)$/.test(kind)) errs.push(`see it done ${s}: ${u} needs its site and kind`); if (mins && !/^\d+:\d\d$/.test(mins)) errs.push(`see it done ${s}: length "${mins}"`); });
    (pics || []).forEach(p => { if (p.length !== 6 || !/^https:\/\//.test(p[3]) || !fs.existsSync(path.join(__dirname, '..', 'app', 'see', p[0] + '.webp'))) errs.push(`see it done ${s}: picture ${p[0]}`); }); });
});

/* The dislocations drawn on real bones (data51.js, from joint-spec.json): each film is there, is shown on a step, and its steps cover every frame once */
{ const DIS = m.dis, figs = new Set(); Object.entries(P).forEach(([id, p]) => Object.entries(p.nodes || {}).forEach(([k, n]) => { if (/^dis-/.test(n.fig || '')){ figs.add(n.fig.slice(4)); if (!DIS[n.fig.slice(4)]) errs.push(`${id}--${k}: no drawing ${n.fig}`); } }));
  const spec = JSON.parse(fs.readFileSync(path.join(__dirname, 'joint-spec.json'), 'utf8'));
  Object.entries(spec).forEach(([k, s]) => { if (k[0] === '_') return; const d = DIS[k]; if (!d) return errs.push(`drawing ${k}: not packed (joint-pack.py)`);
    if (!figs.has(k)) errs.push(`drawing ${k}: on no step`);
    const f = path.join(__dirname, '..', 'app', 'dis', k + '.mp4'); if (!fs.existsSync(f) || fs.statSync(f).size !== d.b) errs.push(`drawing ${k}: film missing or not the packed one`);
    const S = d.types ? d.types.map(x => [x[2], x[3]]) : d.steps; S.forEach((x, i) => { if (x[0] !== (i ? S[i - 1][1] + 1 : 0) || x[1] < x[0]) errs.push(`drawing ${k}: step ${i + 1} does not follow`); }); if (S[S.length - 1][1] !== d.n - 1) errs.push(`drawing ${k}: the steps do not reach the last frame`);
    (s.steps || []).forEach((x, i) => { if (x[1] !== d.steps[i][2]) errs.push(`drawing ${k}: step ${i + 1} differs from joint-spec.json`); if (!x[2].length) errs.push(`drawing ${k}: step ${i + 1} has no source row`); });
    if ((s.np || []).join() !== d.np.join() || (s.say || '') !== (d.say || '')) errs.push(`drawing ${k}: a note differs from joint-spec.json`); if (s.say && !(s.sr || []).length) errs.push(`drawing ${k}: its warning has no source row`); }); }

console.log(Object.keys(P).length + ' entries; rules: ' + Object.values(P).filter(p => p.grp === 'rules').length);
console.log(errs.length ? errs.join('\n') : 'no errors');
process.exitCode = errs.length ? 1 : 0;


/* ================= 27 Dec 2026: a child's medicines by mouth, from the MOH protocol and PEMCalc =================
   At Krishna's "please copy from PEMCalc it is from credible sourse. just put disclamer" and "especially the Paediatric Oral Drug
   Dosage Calculator" (27 Dec 2026). That admits PEMCalc (pemcalc.com) as a named source of facts under standing rule 8. It states no
   licence for reuse, and a disclaimer is not one, so none of its wording, code or layout is here: the numbers are facts, the words and
   the code are the guide's own, each number carries its source, and PEMCalc is credited and linked, with a disclaimer.
   The MOH Paediatric Protocols, 5th edition (2025) stand first wherever they print a dose by mouth, read on their page images on
   27 Dec 2026 (cited only, standing rule 3); PEMCalc's dose stands beside it, and where they differ both show and the choice is under
   Still to confirm. Antibiotics have been links to the National Antimicrobial Guideline only since 26 Nov 2026; this calculator, which
   Krishna asked for by name, gives the dose of a medicine already chosen and never picks one: the choice stays with the NAG link.
   PO is the one table that the calculator (CALCS.poral), the steps, the table and the drug finder card all read. In the second part.
   A row: l what it is for; lo, hi mg/kg (a dose, or a day when day is set); n times a day; t those times in words, when n is not enough;
   max the most in a dose and dmax in a day, in mg; nomax when the source prints none; fix, fixhi a dose that does not go by weight;
   pd a dose whose times a day are not printed; ad an amount for a day whose doses are not; by a dose by weight band, its first end not counted when it is marked 1; from, to the weights a row is for; a the ages it is for; inf a baby's row, left out over INF_KG until an age is chosen; dur how long; pg the protocol's page; note. */
const PEMC_KG = 80; /* PEMCalc works doses out on no more than 80 kg */
const INF_KG = 15; /* the end of the protocol's first oseltamivir band from 1 year (p197): over it, with no age chosen, a baby's row would only mislead ("under 9 months: 147 mg" at 49 kg) */
const PEM_NONE = 'no maximum for a dose, only a top weight of ' + PEMC_KG + ' kg'; /* said of PEMCalc's rows (they carry no page) */
const PO_G = [['abx', 'Antibiotics'], ['av', 'Antivirals'], ['ot', 'Fever, stomach, steroid and sedation']];
const PO_AGE = {osel:[['a', 'Under 3 months'], ['b', '3 to 5 months'], ['c', '6 to 8 months'], ['d', '9 to 11 months'], ['e', '1 to 12 years'], ['f', 'Over 12 years']],
  pred:[['a', 'Under 2 years'], ['b', '2 to 5 years'], ['c', '6 to 11 years'], ['d', '12 years and over']]};
const PO_PNEU = {l:'Mild pneumonia at home', day:1, n:2, dur:'5 to 7 days', pg:199, nomax:1}, PO_IMP = {l:'Impetigo, extensive or bullous', dur:'7 days, up to 14', pg:558, nomax:1};
const PO_GAS = 'Only when an injection is not possible: IM benzathine penicillin is first line';
const PO_ODD = 'PEMCalc says its source does not make clear whether that maximum is for a dose or a day; it uses it for each dose';
const PO = [
  {k:'amox', n:'Amoxicillin', g:'abx', rx:[12],
    m:[{...PO_PNEU, lo:80, hi:90}, {l:'Group A strep in rheumatic fever', lo:25, n:3, max:1000, dur:'10 days', pg:238, note:PO_GAS}],
    p:[{l:'Usual dose', lo:25, hi:30, n:3, max:1000}]},
  {k:'coamox', n:'Amoxicillin + clavulanate', b:'Augmentin, co-amoxiclav', g:'abx', rx:[11],
    m:[{...PO_PNEU, lo:45}, {l:'Upper urinary infection, 3 months and over', lo:15, hi:25, n:2, dur:'7 to 10 days', pg:382, nomax:1}, {...PO_IMP, lo:25, n:1, pd:1, note:'Counted as amoxicillin. The page also says divided dose, and prints no times a day: ask the pharmacy'}],
    p:[{l:'Syrup, under 40 kg', lo:20, hi:30, n:2, max:1000, to:40}, {l:'Tablet, 40 kg and over', fix:625, n:3, from:40}],
    say:['The protocol counts the dose as amoxicillin for impetigo; for pneumonia and urinary infection it does not say, and PEMCalc says its source does not either']},
  {k:'ampi', n:'Ampicillin', g:'abx', rx:[], m:[], p:[{l:'Usual dose', lo:25, n:4, max:500, note:'At most 2,000 mg a day'}]},
  {k:'unasyn', n:'Ampicillin + sulbactam', b:'Unasyn, sultamicillin', g:'abx', rx:[13], m:[],
    p:[{l:'Under 30 kg', lo:25, hi:50, day:1, n:2, max:375, to:30}, {l:'30 kg and over', fix:375, fixhi:750, n:2, from:30}]},
  {k:'azith', n:'Azithromycin', g:'abx', rx:[22],
    m:[{l:'Pneumonia, 5 days: day 1', lo:10, n:1, dmax:500, pg:199}, {l:'Then days 2 to 5', lo:5, n:1, dmax:250, pg:199}, {l:'Or pneumonia, 3 days', lo:10, n:1, dur:'3 days', pg:199, nomax:1, note:'The 5-day course holds the same dose at 500 mg a day'}],
    p:[{l:'Atypical infection: day 1', lo:15, n:1, max:500}, {l:'Then days 2 to 5', lo:7.5, n:1, max:250}, {l:'Or one dose throughout', lo:15, n:1, max:500, dur:'3 to 7 days'},
      {l:'Whooping cough, under 5 months', lo:10, n:1, dur:'5 to 7 days', nomax:1, inf:1}, {l:'Whooping cough, over 6 months: day 1', lo:10, n:1, max:500}, {l:'Then days 2 to 5 (whooping cough)', lo:5, n:1, max:250}],
    say:['For whooping cough PEMCalc gives no dose from 5 to 6 months']},
  {k:'cefur', n:'Cefuroxime', g:'abx', rx:[36], m:[{...PO_PNEU, lo:30}, {...PO_IMP, lo:15, n:2}], p:[{l:'Usual dose', lo:15, n:2, max:500}], say:[PO_ODD]},
  {k:'ceph', n:'Cephalexin', g:'abx', rx:[38],
    m:[{l:'Upper urinary infection, 3 months and over', lo:10, hi:15, n:3, dur:'7 to 10 days', pg:382, nomax:1}, {...PO_IMP, lo:25, n:2}, {...PO_IMP, l:'Or impetigo, 4 times a day', lo:12.5, n:4}, {l:'Preventing urinary infection (not routine)', lo:12.5, n:1, t:'at night', max:125, pg:383}],
    p:[{l:'Skin or urinary infection', lo:12.5, n:4, max:500}, {l:'Or twice a day', lo:25, n:2, max:500}, {l:'Preventing urinary infection', lo:5, n:1, t:'at night', nomax:1}]},
  {k:'cipro', n:'Ciprofloxacin', g:'abx', rx:[46], m:[], p:[{l:'Usual dose', lo:10, hi:20, n:2, max:500}], say:[PO_ODD]},
  {k:'clari', n:'Clarithromycin', g:'abx', rx:[], m:[], p:[{l:'Usual dose', lo:7.5, hi:15, n:2, max:500}], say:[PO_ODD]},
  {k:'cloxa', n:'Cloxacillin', g:'abx', rx:[49],
    m:[{...PO_IMP, lo:25, hi:50, n:4}, {l:'Infected eczema, when extensive', lo:15, day:1, n:4, dur:'7 to 14 days', pg:554, nomax:1, note:'Printed as 15 mg/kg a day, every 6 hours'}],
    p:[{l:'Usual dose', lo:15, n:4, max:1000}],
    say:['For infected eczema the protocol prints 15 mg/kg a day in all, a quarter of PEMCalc\'s 15 mg/kg a dose. Ask the pharmacy before using it']},
  {k:'cotri', n:'Co-trimoxazole', b:'Bactrim, trimethoprim + sulphamethoxazole', g:'abx', rx:[144], u:'mg of trimethoprim',
    m:[{l:'Lower urinary infection (cystitis)', lo:4, n:2, dur:'3 days', pg:382, nomax:1, note:'Trimethoprim given alone is held at 300 mg a day on the same page'}, {l:'Preventing urinary infection (not routine)', lo:2, n:1, t:'at night', pg:383, nomax:1, note:'Trimethoprim given alone is held at 100 mg a dose on the same page'}],
    p:[{l:'Treating an infection', lo:4, n:2, max:160}, {l:'Preventing urinary infection', lo:2, n:1, t:'at night', max:80}, {l:'Preventing pneumocystis pneumonia', lo:5, n:1, t:'once a day, 3 days a week', nomax:1}],
    say:['Every dose here is counted as trimethoprim, not the two drugs together. The ED\'s tablet holds 80 mg of it']},
  {k:'ery', n:'Erythromycin ethylsuccinate', b:'EES', g:'abx', rx:[63],
    m:[{...PO_PNEU, lo:30, hi:50}, {l:'Group A strep in rheumatic fever, penicillin allergy', lo:10, n:4, max:500, dur:'10 days', pg:238, note:'With a documented allergy, when an injection is not possible'}],
    p:[{l:'Usual dose', lo:20, n:2, max:400}], say:[PO_ODD]},
  {k:'metro', n:'Metronidazole', g:'abx', rx:[103], m:[],
    p:[{l:'Over 4 weeks old: first dose', lo:15, n:1, t:'once', max:1000}, {l:'Then', lo:7.5, n:3, nomax:1}, {l:'C. difficile', lo:10, n:3, nomax:1}],
    say:['The protocol names metronidazole by mouth for pseudomembranous colitis (p496) but prints no dose']},
  {k:'penv', n:'Penicillin V', b:'phenoxymethylpenicillin', g:'abx', rx:[118], m:[{l:'Group A strep in rheumatic fever', lo:15, n:4, max:500, dur:'10 days', pg:238, note:PO_GAS}], p:[{l:'Usual dose', lo:15, n:4, max:500}]},
  {k:'acic', n:'Acyclovir', b:'aciclovir', g:'av', rx:[4, 5], m:[],
    p:[{l:'Chickenpox', lo:20, n:4, max:800}, {l:'Herpes simplex', lo:40, hi:80, day:1, n:4, dmax:1000, note:'In 3 or 4 doses: worked out here for 4'}, {l:'Shingles, over 12 years', fix:800, n:5}],
    say:['The protocol names acyclovir by mouth (p356, p436) but prints no dose']},
  {k:'osel', n:'Oseltamivir', b:'Tamiflu', g:'av', rx:[112],
    m:[{l:'Influenza, under 9 months', lo:3, n:2, dur:'5 days', pg:197, nomax:1, a:'abc', inf:1}, {l:'Influenza, 9 to 11 months', lo:3.5, n:2, dur:'5 days', pg:197, nomax:1, a:'d', inf:1},
      {l:'Influenza, 1 to 12 years', by:[[15, 30], [23, 45], [40, 60], [0, 75]], shared:1, n:2, dur:'5 days', pg:197, a:'e'}],
    p:[{l:'Influenza, under 3 months', fix:12, n:2, dur:'5 days', a:'a', inf:1}, {l:'Influenza, 3 to 5 months', fix:20, n:2, dur:'5 days', a:'b', inf:1}, {l:'Influenza, 6 to 11 months', fix:25, n:2, dur:'5 days', a:'cd', inf:1},
      {l:'Influenza, 1 year and over', by:[[15, 30, 1], [23, 45], [40, 60], [0, 75]], n:2, dur:'5 days', a:'ef'}],
    say:['To prevent influenza PEMCalc says once a day, and gives no amounts']},
  {k:'pcm', n:'Paracetamol', b:'Panadol', g:'ot', rx:[115, 114, 116],
    m:[{l:'Fever, for comfort', lo:15, n:4, t:'every 6 hours', pg:278, nomax:1, note:'From the chapter on febrile seizures'}, {l:'Dengue, at home', lo:10, n:4, t:'no more than 3 to 4 times in 24 hours', pg:536, nomax:1}],
    p:[{l:'Usual dose', lo:15, n:4, max:1000, note:'At most 4,000 mg a day'}, {l:'Hepatitis', lo:10, n:4, max:1000}, {l:'Suppository', lo:20, hi:30, pd:1, n:1, max:1000, note:'At most 4,000 mg a day. PEMCalc prints no times a day'}],
    say:['The suppository dose is PEMCalc\'s alone: the protocol gives 15 mg/kg by mouth or as a suppository (p278)'], see:[['#calc-ppcm', 'Paracetamol in ml']]},
  {k:'pred', n:'Prednisolone', g:'ot', rx:[127],
    m:[['Under 2 years', 10, '10', 'a'], ['2 to 5 years', 20, '20', 'b'], ['6 to 11 years', 40, '30 to 40', 'c'], ['12 years and over', 50, '40 to 50', 'd']].map(([l, dmax, cap, a]) => ({l:'Asthma, ' + l.charAt(0).toLowerCase() + l.slice(1), lo:1, hi:2, day:1, n:1, ad:1, dmax, cap, dur:a === 'd' ? '5 to 7 days' : '3 to 7 days', pg:187, a, ...(a === 'a' ? {note:'It works poorly in the first year of life (p184)'} : {})}))
      .concat([{l:'Croup, mild', lo:1, hi:2, n:1, t:'once', pg:194, nomax:1, note:'When dexamethasone, which the protocol prefers, is not used'}]),
    p:[{l:'Usual dose', lo:1, n:1, max:50, note:'In asthma, usually 3 days'}],
    say:['For asthma the protocol does not print how many doses a day (p187), and also says usually 3 to 5 days for children and 5 to 7 from 12 years (p183)', 'PEMCalc adds that the Royal Children\'s Hospital, Melbourne, holds steroids back at first in moderate asthma at 1 to 5 years'], see:[['#calc-pas', 'Asthma score and doses'], ['#calc-croup', 'Croup score and doses']]},
  {k:'omep', n:'Omeprazole', g:'ot', rx:[110], m:[], p:[{l:'Once a day', lo:.4, hi:.8, n:1, max:40}, {l:'Or split in two', lo:.4, hi:.8, day:1, n:2, max:40}], say:['PEMCalc reads its range as the amount for a day, and halves it for twice a day', 'The protocol finds once a day enough for most children with reflux disease, and twice a day not routine (p446)']},
  {k:'domp', n:'Domperidone', b:'Motilium', g:'ot', rx:[], m:[], p:[{l:'Usual dose', lo:.2, hi:.5, n:3, t:'3 or 4 times a day', max:10}],
    say:['PEMCalc names no use for it. The protocol finds too little evidence to use it routinely for reflux disease (p446), and advises against antiemetics in gastroenteritis (p79)']},
  {k:'chlo', n:'Chloral hydrate', g:'ot', rx:[], m:[{l:'Sedation for a procedure', lo:25, hi:50, n:1, t:'once', max:2000, pg:744, note:'Works in 15 to 30 minutes and lasts 2 to 3 hours. Above 50 mg/kg, ask a paediatrician or anaesthetist'}],
    p:[{l:'Sedation, under 12 months', lo:50, n:1, t:'once', max:1000, note:'The most in all, repeats included'}, {l:'Sedation, 12 months and over', lo:50, n:1, t:'once', max:2000, note:'The most in all, repeats included'}],
    say:['Sedation for a procedure, not a medicine to take home. The protocol asks for at least a senior medical officer and a nurse who can monitor and resuscitate, with oxygen, suction, resuscitation equipment and monitors (p741, p742)']}
];
const PO_T = ['', 'once a day', 'twice a day', '3 times a day', '4 times a day', '5 times a day'];
const PO_BY = Object.fromEntries(PO.map(d => [d.k, d]));
const poN = x => x >= 1000 ? String(x).replace(/\B(?=(\d{3})+$)/g, ',') : String(x);
/* The rule in words, the most, and the whole line, for the steps, the table, the calculator and Copy */
const poBands = by => by.map(([k, mg, lt], i) => (!k ? 'over ' + by[i - 1][0] : !i ? (lt ? 'under ' : 'up to ') + k : by[i - 1][0] + ' to ' + k) + ' kg ' + mg + ' mg').join('; ');
const poHow = r => r.by ? poBands(r.by) + '; each ' + PO_T[r.n]
  : r.fix ? (r.fixhi ? r.fix + ' to ' + r.fixhi : poN(r.fix)) + ' mg, ' + (r.t || PO_T[r.n])
  : (r.hi ? r.lo + ' to ' + r.hi : r.lo) + ' mg/kg' + (r.pd ? ' a dose' : r.ad ? ' a day' : r.day ? ' a day' + (r.n > 1 ? ' in ' + r.n + ' doses' : ', ' + (r.t || PO_T[r.n])) : ', ' + (r.t || PO_T[r.n]));
const poCap = r => r.max ? 'at most ' + poN(r.max) + ' mg a dose' : r.dmax ? 'at most ' + (r.cap || poN(r.dmax)) + ' mg a day' : r.nomax ? (r.pg ? 'no maximum printed' : PEM_NONE) : '';
const poLine = r => r.l + ': ' + [poHow(r), poCap(r), r.dur ? 'for ' + r.dur : ''].filter(Boolean).join(', ') + (r.pg ? ' (p' + r.pg + ')' : '') + (r.note ? '. ' + r.note : '');
/* The dose in mg for a weight: [least, most, held at the maximum]. Two bands that share an end (23 kg) give both of their doses */
function poMg(r, w, pem){
  const x = pem ? Math.min(w, PEMC_KG) : w;
  if (r.fix) return [r.fix, r.fixhi || r.fix, false];
  if (r.by){ const i = r.by.findIndex(([k,, lt]) => !k || (lt ? x < k : x <= k)), b = r.by[i][1], next = r.shared && x === r.by[i][0] && i < 2 ? r.by[i + 1][1] : b; return [b, next, false]; }
  const f = k => { let d = k * x; if (r.day){ if (r.dmax) d = Math.min(d, r.dmax); d /= r.n; } else if (r.dmax) d = Math.min(d, r.dmax); return Math.min(d, r.max || Infinity); };
  const raw = (r.hi || r.lo) * x / (r.day ? r.n : 1), a = f(r.lo), b = f(r.hi || r.lo);
  return [a, b, b < raw - 1e-9];
}
/* The rows that fit a weight and an age: a row for another weight or age is left out once they are known */
const poFits = (r, w, a) => (!w || ((!r.from || w >= r.from) && (!r.to || w < r.to))) && (a ? !r.a || r.a.includes(a) : !(r.inf && w > INF_KG));

const poPages = d => [...new Set([...d.m.map(r => r.pg), ...[...(d.say || []), ...d.m.map(r => r.note || '')].flatMap(s => (s.match(/\bp\d{2,3}\b/g) || []).map(x => +x.slice(1)))])].sort((x, y) => x - y).map(x => 'p' + x).join(', ');
const PEM_ORAL = 'https://pemcalc.com/oral.html';
const PO_DISC = 'PEMCalc is a reference tool by Dr Kiran Nesarajah (pemcalc.com). Its numbers are used here as facts, in this guide\'s own words; it has not checked this guide. Check the drug, the dose, the maximum and the child\'s kidneys and liver against your hospital\'s own protocol and the pharmacy before you prescribe.';
P['paeds-oral'] = {
  title:'Children: medicines by mouth', grp:'cpg', own:true, kinds:{neutral:'The dose'},
  src:'MOH Paediatric Protocols, 5th edition (2025), and PEMCalc (read 27 Dec 2026)',
  lead:'A child\'s dose by mouth for ' + PO.length + ' medicines: the MOH protocol\'s dose first, and PEMCalc\'s beside it. It gives the dose of a medicine you have already chosen; it does not choose one.',
  start:'menu',
  nodes:Object.fromEntries([['menu', {calc:'poral', calcT:'Work out a dose from the weight', q:'Which medicine?', hint:'The calculator works every one of these out from the child\'s weight. At 3 months and under the protocol admits pneumonia, whatever its severity (p197), and under 3 months it treats an upper urinary infection by vein (p382).', opts:PO.map(d => ['Child\'s ' + d.n.charAt(0).toLowerCase() + d.n.slice(1) + (d.b ? ' (' + d.b.split(',')[0] + ')' : ''), d.k])}],
    ...PO.map(d => [d.k, {end:'neutral', title:'Child\'s ' + d.n.charAt(0).toLowerCase() + d.n.slice(1) + ' by mouth' + (d.b ? ' (' + d.b + ')' : ''), calc:'poral', po:d.k, fig:'po-' + d.k, figOnly:true,
      items:[...d.m.map(r => 'MOH protocol. ' + poLine(r)), ...d.p.map(r => 'PEMCalc. ' + poLine(r)), ...(d.say || [])],
      links:[...(d.see || []), ...(d.g === 'ot' ? [] : [['https://sites.google.com/moh.gov.my/nag/contents/section-b-paediatrics', 'Which one: National Antimicrobial Guideline, children']])],
      gap:'Source: ' + (poPages(d) ? 'MOH, Paediatric Protocols, 5th edition (2025), ' + poPages(d) + '; ' : '') + 'PEMCalc, Paediatric Oral Drug Dosage Calculator, read 27 Dec 2026. In the guide\'s own words.'}])]),
  tables:[{title:'Every dose', head:['Medicine', 'For', 'Dose', 'Maximum', 'Source'], rows:PO.flatMap(d => [...d.m.map(r => [r, 'MOH p' + r.pg]), ...d.p.map(r => [r, 'PEMCalc'])].map(([r, s]) => [d.n, r.l, poHow(r) + (r.dur ? ', for ' + r.dur : ''), (poCap(r) || 'Fixed dose').replace(/^at most /, '').replace(/^no m/, 'No m'), s]))}],
  notes:[
    {l:'Where they differ', notes:[
      {h:'Antibiotics', src:'MOH Paediatric Protocols, 5th edition (2025), and PEMCalc', items:[
        'Azithromycin: for pneumonia the protocol gives 10 mg/kg on day 1, then 5 mg/kg (p199); for what it calls atypical infection PEMCalc gives 15 mg/kg on day 1, then 7.5 mg/kg',
        'Amoxicillin for pneumonia: the protocol gives 80 to 90 mg/kg a day in 2 doses and prints no maximum (p199). PEMCalc\'s oral page has one dose, for no named use: 25 to 30 mg/kg 3 times a day, at most 1,000 mg a dose',
        'Co-amoxiclav: 22.5 mg/kg twice a day for pneumonia (p199) and 15 to 25 mg/kg twice a day for an upper urinary infection (p382), against 20 to 30 mg/kg twice a day',
        'Cephalexin for a urinary infection: 10 to 15 mg/kg 3 times a day (p382), against 12.5 mg/kg 4 times or 25 mg/kg twice. To prevent one: 12.5 mg/kg at night, at most 125 mg (p383), against 5 mg/kg',
        'Cloxacillin: 25 to 50 mg/kg a dose 4 times a day for impetigo (p558) but 15 mg/kg a day in all for infected eczema (p554), against 15 mg/kg a dose 4 times a day',
        'Erythromycin: 15 to 25 mg/kg twice a day for pneumonia (p199), or 10 mg/kg 4 times a day (p238), against 20 mg/kg twice a day, at most 400 mg',
        'The same in both: penicillin V 15 mg/kg 4 times a day, cefuroxime 15 mg/kg twice a day, co-trimoxazole 4 mg/kg of trimethoprim twice a day. For the last two only PEMCalc prints a maximum (500 mg, which it uses for each dose though its source is unclear, and 160 mg a dose)']},
      {h:'Other medicines', src:'MOH Paediatric Protocols, 5th edition (2025), and PEMCalc', items:[
        'Oseltamivir under 1 year: 3 mg/kg, or 3.5 mg/kg from 9 months (p197), against a fixed 12, 20 or 25 mg by age. From 1 year the bands agree, but the protocol\'s overlap at 15 kg (30 or 45 mg) and 23 kg (45 or 60 mg), and stop at 12 years',
        'Prednisolone for asthma: 1 to 2 mg/kg a day with a most by age (p187), against 1 mg/kg, at most 50 mg',
        'Paracetamol as a suppository: 15 mg/kg (p278), against 20 to 30 mg/kg',
        'Chloral hydrate: 25 to 50 mg/kg, at most 2,000 mg (p744), against 50 mg/kg, at most 1,000 mg under 12 months']}]},
    {l:'About PEMCalc', notes:[
      {h:'What this is, and what it is not', src:'pemcalc.com, read 27 Dec 2026', items:[
        PO_DISC,
        'Its doses by mouth come from Hospital Tunku Azizah\'s own paediatric oral dosing table (the Women and Children\'s Hospital, Kuala Lumpur), with the BNF for Children, the European Medicines Agency for domperidone and Drugs.com for chloral hydrate, by its References page. The guide has not seen that table: only what PEMCalc gives from it',
        'Its oral page says it gives estimates only, for a clinician who then checks the indication, contraindications, age limits and maximum doses. It says where the table is unclear, and the guide repeats each doubt beside the dose: the hospital\'s pharmacy could settle them',
        'It works doses out on no more than 80 kg, so the guide does too for its rows'], refs:[['PEMCalc: Paediatric Oral Drug Dosage Calculator', PEM_ORAL], ['PEMCalc: references', 'https://pemcalc.com/references.html'], ['PEMCalc: about and disclaimer', 'https://pemcalc.com/about.html']]}]},
    {l:'Sources', notes:[
      {h:'Read on their pages, 27 Dec 2026', src:'Facts in the guide\'s own words; no page or table is reproduced', refs:[
        ['MOH, Paediatric Protocols for Malaysian Hospitals, 5th edition (2025)', 'https://mpaeds.my/paediatric-protocols-for-malaysian-hospital-5th-edition/'],
        ['PEMCalc: Paediatric Oral Drug Dosage Calculator', PEM_ORAL],
        ['National Antimicrobial Guideline, Section B, Paediatrics (for the choice of antibiotic: a link only)', 'https://sites.google.com/moh.gov.my/nag/contents/section-b-paediatrics']]}]}],
  notesFoot:'In the guide\'s own words, each dose with its source. Not a department protocol, and none of this replaces the ebook.',
  see:[['#paeds-scores', 'Children: scores, signs and doses'], ['#calc-ppcm', 'Paracetamol for fever, in ml'], ['#pharmacy', 'ED pharmacy drug list']],
  refs:['MOH, Paediatric Protocols for Malaysian Hospitals, 5th edition (2025)', 'PEMCalc, Dr Kiran Nesarajah, pemcalc.com, read 27 Dec 2026']
};
P['children'].see = [...(P['children'].see || []), ['#paeds-oral', 'Children: medicines by mouth']]; // @light

/* ---- PEMCalc's other tools that a Green Zone doctor would open (27 Dec 2026), as topics of "Children: scores, signs and doses" ----
   Sodium and sedation start from the MOH protocol (p66, p67, p741 to p744, read on their page images), the infant fever rules and the
   Bacterial Meningitis Score from their papers' abstracts, with PEMCalc's numbers beside them under its name; low calcium and magnesium
   are PEMCalc's alone, since the protocol prints no general dose. The protocol's morphine for sedation (p744: 200 to 500 micrograms/kg
   over 1 year) is up to two and a half times its own p232 and p747 and PEMCalc (0.1 to 0.2 mg/kg), so no morphine dose is given and the
   question is under Still to confirm. Left as links, for Krishna to decide: resuscitation doses, newborn resuscitation, blood products,
   vasoactive infusions, ventilator settings, growth and blood pressure centiles, and PRAM, which needs its author's permission. */
const PEMC_SRC = 'PEMCalc (Dr Kiran Nesarajah, pemcalc.com), read 27 Dec 2026';
const pdsrc7 = (pp, pem) => 'Source: ' + PD5 + ', ' + pp + (pem ? '; PEMCalc (Dr Kiran Nesarajah, pemcalc.com)' : '') + '. In the guide\'s own words, read 27 Dec 2026.';
const pemsrc = more => 'Source: ' + (more ? more + '; ' : '') + PEMC_SRC + '. In the guide\'s own words.';
/* A drug row: l its name and route; lo, hi by kg; u the unit; max the most in a dose, tot a limit printed for all the doses together; t how often; pg the protocol's page;
   f painful p, painless n, reversal r; over what another source gives as one dose, said when this one passes it; ad what to use from 50 kg, where no maximum for a dose is printed (p744, read again on its page image on 27 Dec 2026) */
const PD_SED = [
  {l:'Chloral hydrate, by mouth', lo:25, hi:50, u:'mg', max:2000, pg:744, f:'n', note:'Works in 15 to 30 minutes, lasts 2 to 3 hours. Above 50 mg/kg, ask a paediatrician or anaesthetist'},
  {l:'Fentanyl, IV', lo:1, hi:2, u:'micrograms', pg:744, f:'p', note:'Works in 2 to 3 minutes, lasts 20 to 60 minutes'},
  {l:'Midazolam, IV', lo:.05, hi:.1, u:'mg', max:5, pg:744, f:'pn', note:'May be repeated: in all at most 0.4 mg/kg, and never more than 10 mg. Works in 1 to 2 minutes, lasts 30 to 60'},
  {l:'Diazepam, IV', lo:.1, hi:.2, u:'mg', pg:744, f:'p', note:'Works in 2 to 3 minutes, lasts 30 to 90 minutes'},
  {l:'Ketamine, IV', lo:.5, hi:2, u:'mg', pg:744, f:'pn', note:'By a senior doctor, better with an anaesthetist there (p743). Works in 1 to 2 minutes, lasts 15 to 60'},
  {l:'Naloxone, IV (reverses an opioid given for sedation, when breathing slows)', lo:1, hi:10, u:'micrograms', t:'every 1 to 2 minutes', pg:744, f:'r', over:[400, 'PEMCalc\'s maximum for a dose, 400 micrograms'],
    ad:'The page prints no maximum, so no figure is worked out from 50 kg. The ED dosing guide gives 0.1 mg up to 0.4 mg every 1 to 2 minutes, until the patient wakes or breathes faster than 10 a minute (p135)', note:'Repeat small doses. To dilute: one 0.4 mg ampoule made up to 4 ml with 0.9% saline is 100 micrograms/ml (ED dosing guide, p135). For after sedation only: for an opioid overdose the protocol starts higher (p721)'},
  {l:'Flumazenil, IV (reverses a benzodiazepine, when breathing slows)', lo:.01, hi:.02, u:'mg', t:'every 1 to 2 minutes', pg:744, f:'r', tot:'At most 1 mg in all', over:[.2, '0.2 mg (200 micrograms), PEMCalc\'s maximum for a dose and the ED dosing guide\'s dose (p62)'],
    ad:'The page\'s maximum, 1 mg, is for all the doses together, so no figure for one dose is worked out from 50 kg. The ED dosing guide gives 0.2 mg over 30 seconds, again each minute if needed, at most 1 mg in all (p62)', note:'Over 30 seconds, undiluted (ED dosing guide, p62). Sedation can come back: keep watching'}
];
const PD_SEDP = [
  {l:'Ketamine, IV', lo:1, hi:1.5, u:'mg', f:'p', note:'Slowly, over 30 to 60 seconds; then 0.5 to 1 mg/kg every 5 to 10 minutes if needed. Never under 3 months'},
  {l:'Ketamine, IM', lo:4, u:'mg', f:'p', note:'2 to 4 mg/kg more after 10 minutes if it is not enough. Never under 3 months'},
  {l:'Fentanyl, into the nose', lo:1.5, u:'micrograms', max:100, f:'p', note:'50 micrograms/ml, by atomiser, half in each nostril. 0.5 to 1 microgram/kg more after 10 minutes if needed, at most 3 micrograms/kg in all'},
  {l:'Midazolam, into the nose', lo:.3, u:'mg', max:10, f:'pn', note:'For anxiety, not pain. 5 mg/ml undiluted, split between the nostrils. It stings. Works in 5 to 10 minutes'},
  {l:'Midazolam, by mouth', lo:.5, u:'mg', max:20, f:'pn', note:'For anxiety, not pain. 20 to 30 minutes before'},
  {l:'Dexmedetomidine, into the nose', lo:2, hi:3, u:'micrograms', max:200, f:'n', note:'100 micrograms/ml undiluted. No pain relief. Works in 25 to 40 minutes; watch for a slow heart and a low blood pressure'},
  {l:'Naloxone, IV (reverses an opioid given for sedation, when breathing slows)', lo:10, u:'micrograms', max:400, t:'every 2 to 3 minutes', f:'r'},
  {l:'Naloxone, IV, full reversal in an arrest', lo:.1, u:'mg', max:2, f:'r', note:'0.1 mg/kg is 100 micrograms/kg'},
  {l:'Flumazenil, IV (reverses a benzodiazepine, when breathing slows)', lo:10, u:'micrograms', max:200, t:'every minute', f:'r', note:'At most 1 mg in all. Avoid it in a seizure disorder'}
];
const PD_CAMG = [
  {l:'Calcium gluconate 10%, IV', lo:.07, hi:.14, u:'mmol', max:4.4, ml:.22, note:'For symptoms, or a corrected calcium under 1.8 mmol/L. Over 10 to 60 minutes into a large vein, on an ECG monitor; every 4 to 6 hours if needed. It damages tissue if it leaks, and never goes with bicarbonate or phosphate'},
  {l:'Calcium by mouth, under 12 years', lo:10, hi:20, u:'mg of elemental calcium', t:'4 times a day', a:'u', note:'For a mildly low level, or after the IV dose'},
  {l:'Magnesium sulphate, IV', lo:.1, hi:.2, u:'mmol', max:8, ml:2, mlt:'of 50%, diluted', note:'With specialist advice, for symptoms or under 0.5 mmol/L. Over 2 to 4 hours, or 10 to 20 minutes for torsades or a fit; up to 0.4 mmol/kg, less in kidney disease; watch the blood pressure, reflexes and breathing'},
  {l:'Magnesium by mouth', lo:.1, hi:.2, u:'mmol', t:'3 times a day', note:'For a mildly low level with no symptoms'}
];
const pdRule = r => (r.hi ? r.lo + ' to ' + r.hi : r.lo) + ' ' + r.u.replace(/^(\w+)/, '$1/kg') + (r.t ? ' ' + r.t : ''), pdCap = r => r.max ? 'At most ' + poN(r.max) + ' ' + r.u + ' a dose' : r.tot || '';
const pdNone = r => r.pg ? 'No maximum printed' : PEM_NONE.replace(/^./, c => c.toUpperCase());
const pdHow = r => pdRule(r) + ', ' + (pdCap(r) || pdNone(r)).replace(/^./, c => c.toLowerCase());
const pdLine = r => r.l + ': ' + pdHow(r) + (r.pg ? ' (p' + r.pg + ')' : '') + (r.note ? '. ' + r.note : '');
const PD_BMS = [['Bacteria on the CSF Gram stain', 2], ['CSF neutrophils of 1,000 cells/µL or more', 1], ['CSF protein of 0.8 g/L (80 mg/dL) or more', 1], ['Blood neutrophils of 10 ×10⁹/L (10,000/µL) or more', 1], ['A seizure at or before arrival', 1]];
(function(){
  const S = P['paeds-scores'], sc = '#paeds-scores--';
  S.src = 'MOH Paediatric Protocols, 5th edition (2025), each score\'s own paper, and PEMCalc';
  S.nodes.menu.opts.push(['Child\'s low or high sodium', 'na'], ['Child\'s sedation for a procedure: who, what to have ready, doses', 'sed'], ['Fever in the first 60 days of life: three rules', 'finf'], ['Bacterial Meningitis Score, after a lumbar puncture', 'bms'],
    ['Child\'s low calcium or low magnesium', 'camg'], ['Corrected age of a baby born early', 'cage']);
  Object.assign(S.nodes, {
    na:{q:'Which way is the sodium out?', hint:'Normal is 135 to 145 mmol/L (p66).', opts:[['Under 135 mmol/L: low', 'nalo'], ['Over 150 mmol/L: high', 'nahi'], ['146 to 150 mmol/L', 'namid']]},
    nalo:{end:'refer', title:'Low sodium in a child (under 135 mmol/L)', items:[
        'When the sodium has fallen fast (acute), headache, nausea, vomiting, confusion, irritability, drowsiness, a fit, coma or apnoea are an emergency: expert help at once, such as the paediatric intensive care team (p67)',
        'Acute, with symptoms: check the fluid status, get that advice, and consider 3% saline 2 ml/kg, at most 100 ml, over 10 to 15 minutes; the same again if symptoms are still there; then check the sodium and consider a third (p67)',
        'In status epilepticus (a fit past 5 minutes) the protocol\'s own chapter treats a sodium under 125 mmol/L with 3 ml/kg of 3% saline. It prints no maximum and no time, where p67 holds each bolus at 100 ml over 10 to 15 minutes: ask the paediatric team (p275)',
        'With symptoms: the sodium at least every hour, less often as they settle, and never fluid restriction alone (p67)',
        'Once symptoms settle: a rise of no more than 12 mmol/L in 24 hours (p67). PEMCalc allows no more than 8 mmol/L',
        'Sodium needed in mmol = (135 − sodium) × 0.6 × weight; 3% saline holds 513 mmol/L and 0.9% saline 154 mmol/L (p67)',
        'No symptoms: no 3% saline. If dehydrated, fluids by mouth or 0.9% saline by vein; if the volume is normal or raised, half to two thirds of maintenance (p67)',
        'In diabetic ketoacidosis, follow that protocol instead (p67)'],
      links:[['#calc-pna', 'Sodium calculator'], ['#electrolytes--na1', 'Low sodium in an adult']], gap:pdsrc7('p67 and p275', 1)},
    nahi:{end:'refer', title:'High sodium in a child (over 150 mmol/L)', items:[
        '150 to 160 mmol/L is moderate, over 160 severe (p66)',
        'Look for irritability, doughy skin, unsteadiness, tremor, brisk reflexes, a fit or coma. The child may look sicker than the dehydration, and shock comes late (p66)',
        'In shock: boluses of 0.9% saline (p66)',
        'Correct the deficit slowly, over 48 to 72 hours: a fall of at most 0.5 mmol/L an hour, and less than 10 to 12 mmol/L a day. Faster can cause brain swelling, fits and death (p66)',
        'Water deficit in litres (PEMCalc) = 0.6 × weight × (sodium ÷ 145 − 1)',
        'Give 0.9% saline, with maintenance and ongoing losses; go slower if it has been high for more than 5 days (p66)',
        'Urea and electrolytes every 6 hours until stable, and every 4 to 6 hours in the first 24 hours; check the calcium and glucose (p66)',
        'Worse or no better after the deficit, or not dehydrated and on an isotonic fluid: consider a hypotonic one, such as 0.45% saline with dextrose (p66)',
        'From central diabetes insipidus: ask endocrinology (p66)'],
      links:[['#calc-pna', 'Sodium calculator'], ['#calc-pfluid', 'Maintenance and deficit']], gap:pdsrc7('p66', 1)},
    namid:{end:'neutral', title:'146 to 150 mmol/L: above normal, not yet hypernatraemia', items:['Normal is 135 to 145 mmol/L, and the protocol counts hypernatraemia as over 150 (p66). It gives no treatment for the gap between them', 'The causes it lists for a higher sodium are worth looking for: water lost in diarrhoea, diabetes insipidus, or sodium given (p66)'], links:[['#calc-pna', 'Sodium calculator']], gap:pdsrc7('p66')},

    sed:{q:'Is there a reason not to sedate this child here?', check:'any', hint:'For a healthy child, or one with a mild illness that does not limit them (ASA Class I or II) (p741).', items:[
        'Blocked airway, large tonsils or adenoids included', 'Raised pressure in the brain', 'Already drowsy or less conscious', 'Failing breathing or circulation', 'Neuromuscular disease', 'Too distressed: may need deeper sedation or an anaesthetic',
        'No senior medical officer and nurse who can monitor and resuscitate', 'No oxygen, suction, monitors, resuscitation equipment or defibrillator to hand'],
      opts:[['Yes, one or more', 'sedno'], ['None of these', 'seddo']], pn:'Read on p741 and p742.'},
    sedno:{end:'refer', title:'Do not sedate this child here', items:['Ask a senior and the anaesthetist. Some children are so distressed that they need a general anaesthetic even for a short procedure (p741)', 'Avoid deep sedation, where the child loses the reflexes that protect the airway (p741)'], links:[['#referral-rules', 'Referral rules']], gap:pdsrc7('p741 and p742')},
    seddo:{end:'neutral', title:'Sedation for a child\'s procedure: what to have ready, and the doses', items:[
        'Staff: a senior medical officer or above, ideally with PLS or APLS training, and a nurse who can monitor and resuscitate. Take consent (p741)',
        'Ready: oxygen, suction, resuscitation equipment, a defibrillator, and pulse oximeter, ECG and blood pressure monitors (p742)',
        'Fasting for a major procedure: 6 hours for solids and 4 for milk; an infant may have clear fluids until 2 hours before (p742). PEMCalc\'s usual minimum before elective sedation is 6 hours after formula or cow\'s milk and 4 after breast milk, and it does not hold up an urgent procedure for fasting alone: weigh the urgency, how deep the sedation is and the risk of aspiration',
        'Painless procedure: comfort the child first, then chloral hydrate by mouth. No opioid; benzodiazepines and ketamine with caution, only by an experienced senior medical officer (p742)',
        'Painful procedure: local anaesthetic first, such as EMLA for 60 minutes; then fentanyl, a benzodiazepine or ketamine (p743)',
        ...PD_SED.map(r => 'MOH protocol. ' + pdLine(r)), 'PEMCalc\'s doses are for ASA Class I or II children, by trained staff, with no difficult airway expected and no active cold or stridor', ...PD_SEDP.map(r => 'PEMCalc. ' + pdLine(r)),
        'Breathing slows: bag and mask while the reversal works (p743)',
        'Home when the vital signs and SpO2 are normal and the child is rousable, talks and follows commands as before, and sits alone if old enough (p743); after a reversal drug, no sooner than 30 minutes after its last dose (PEMCalc). RCEM (2022, p14) waits 2 hours, and so does RCEMLearning for an adult, since the reversal may wear off first. Which the department uses is under Still to confirm'],
      links:[['#calc-psed', 'Doses by weight']], gap:pdsrc7('p741 to p744', 1) + ' No morphine dose is given: p744 prints 200 to 500 micrograms/kg over 1 year, against 100 to 200 on the protocol\'s own p232 (hypercyanotic spell) and p747 (intubation) and on PEMCalc. It is under Still to confirm.'},

    finf:{end:'refer', title:'Fever in the first 60 days of life: three rules', items:[
        'For a well infant born at term, with a fever of 38.0°C or more. Not under 7 days old, within 48 hours of a vaccine, with a focal infection or bronchiolitis, or with an underlying condition (PEMCalc)',
        'One that looks ill has the full work-up, antibiotics and admission, whatever a rule says (PEMCalc)',
        'PECARN rule, 60 days and under: low risk of a serious bacterial infection if the urine test is negative, the neutrophils are 4.09 ×10⁹/L or less and the procalcitonin is 1.71 ng/mL or less. It caught 97.7% of them, and its authors asked for more validation before use (Kuppermann 2019)',
        'Step-by-Step, 90 days and under, in this order: looks ill, 21 days old or under, white cells in the urine, or procalcitonin 0.5 ng/mL or more is high risk; CRP over 20 mg/L or neutrophils over 10 ×10⁹/L is intermediate; the rest are low risk (PEMCalc). It caught 92.0% of invasive infections (Gomez 2016)',
        'American guideline 2021, 8 to 60 days: at 8 to 21 days, urine, blood culture, blood markers and a lumbar puncture, then admit and treat; at 22 to 28 and at 29 to 60 days the markers decide the lumbar puncture, and the markers and the urine decide the antibiotics. A marker counts as abnormal above 38.5°C, procalcitonin 0.5 ng/mL, CRP 20 mg/L or neutrophils 4.0 ×10⁹/L (PEMCalc)',
        'In Singapore, 86 of 258 infants of 90 days or under with a fever had a serious bacterial infection; Step-by-Step caught 97.7% of them (Sutiman 2022)',
        'Two of the rules allow care at home for some low-risk babies. A rule supports the paediatric team\'s decision and never replaces it'],
      links:[['#calc-pfinf', 'Run the three rules'], ['#calc-psepsis', 'Sepsis check'], ['#children--pat', 'Where to send a child']], gap:'Source: Kuppermann N et al., JAMA Pediatr 2019; Gomez B et al., Pediatrics 2016; Pantell RH et al., Pediatrics 2021; Sutiman N et al., Ann Acad Med Singap 2022 (abstracts); the steps of the last two rules from ' + PEMC_SRC + '. The MOH protocol prints no rule for this.'},

    bms:{q:'Bacterial Meningitis Score: what is present?', check:'score', items:PD_BMS, suggest:s => s >= 2 ? 2 : s, hint:'For a child whose CSF has 10 white cells/µL or more, 2 months to 18 years old, given no antibiotic for 48 hours beforehand. Not if critically ill, with purpura, a shunt, recent brain surgery or a weak immune system (PEMCalc).',
      opts:[['None of them: very low risk', 'bms0'], ['A score of 1', 'bms1'], ['A score of 2 or more: high risk', 'bms1']]},
    bms0:{end:'refer', title:'Score 0: very low risk, not no risk', items:['Of 1,714 children who scored 0, two had bacterial meningitis, both under 2 months old (Nigrovic 2007)', 'Over eight studies the score caught 99.3% of bacterial meningitis (Nigrovic 2012)', 'The paediatric team decides: the first paper says care at home may be considered in this group (Nigrovic 2002)'],
      links:[['#calc-bms', 'Add it up']], gap:'Source: Nigrovic LE et al., Pediatrics 2002, JAMA 2007 and Arch Dis Child 2012 (abstracts); ' + PEMC_SRC + '.'},
    bms1:{end:'admit', title:'Score 1 or more: treat as possible bacterial meningitis', items:['IV antibiotics and admission (PEMCalc)', 'A score of 2 or more is high risk (Nigrovic 2002)'],
      links:[['https://sites.google.com/moh.gov.my/nag/contents/section-b-paediatrics/b2-central-nervous-infections', 'Which antibiotic: National Antimicrobial Guideline, children'], ['#calc-bms', 'Add it up']], gap:'Source: Nigrovic LE et al., Pediatrics 2002 and JAMA 2007 (abstracts); ' + PEMC_SRC + '.'},

    camg:{end:'refer', title:'Low calcium or low magnesium in a child', items:[
        'Low calcium: total under 2.2 mmol/L, corrected for the albumin, or ionised under 1.0 mmol/L. Symptoms usually start under 1.8 mmol/L',
        'Corrected calcium = total calcium + 0.02 × (40 − albumin in g/L)',
        'Low magnesium: under 0.7 mmol/L; IV under 0.5 mmol/L or with symptoms. Check it whenever the calcium is low, because a low magnesium makes a low calcium resist treatment',
        'Treat by vein for tetany, a fit, laryngospasm, a long QT or an arrhythmia',
        ...PD_CAMG.map(pdLine), 'Calcium by mouth from 12 years: 1 to 2 g of elemental calcium a day, in 3 or 4 doses',
        'Not for a newborn under 1 month'],
      links:[['#calc-pcamg', 'Doses by weight']], gap:pemsrc() + ' The MOH protocol prints no general dose for either.'},

    cage:{end:'neutral', title:'Corrected age of a baby born early', items:[
        'Corrected age = age from birth less the weeks born early, counted to 40 weeks (PEMCalc)',
        'Until term, use the weeks at birth plus the age from birth',
        'Used for growth and development until about 2 years (PEMCalc)',
        'Vaccines go by the age from birth, not the corrected age, except hepatitis B (p104)'],
      links:[['#calc-pcage', 'Work it out']], gap:pdsrc7('p104', 1)}
  });
  const src = S.notes.find(n => n.l === 'Sources'), dif = S.notes.find(n => n.l === 'Where sources differ');
  dif.notes.push({h:'Sodium', src:PD5 + ', p66 and p67; PEMCalc', items:['Low sodium: a rise of at most 12 mmol/L in 24 hours (protocol) or 8 mmol/L (PEMCalc)', 'High sodium: corrected over 48 to 72 hours (protocol), or 48 hours, and several days from 170 mmol/L (PEMCalc)', '3% saline: in status epilepticus 3 ml/kg under 125 mmol/L, with no maximum printed (protocol, p275); for acute symptoms 2 ml/kg, at most 100 ml (p67 and PEMCalc)']},
    {h:'Sedation', src:PD5 + ', p744; PEMCalc', items:['Ketamine by vein: 0.5 to 2 mg/kg (protocol) or 1 to 1.5 mg/kg (PEMCalc)', 'Naloxone: 1 to 10 micrograms/kg every 1 to 2 minutes (protocol) or 10 micrograms/kg every 2 to 3 minutes, at most 400 micrograms a dose (PEMCalc)', 'Flumazenil: 0.01 to 0.02 mg/kg a dose, at most 1 mg in all (protocol, p744); 10 micrograms/kg, at most 200 micrograms a dose and 1 mg in all (PEMCalc); 0.2 mg over 30 seconds, again each minute if needed, at most 1 mg in all (ED dosing and dilution guide, 3rd edition, January 2026, p62)', 'Fasting after milk: 4 hours before a major procedure, no kind named (protocol, p742); before elective sedation, 4 after breast milk and 6 after formula or cow\'s milk (PEMCalc)', 'Morphine: for sedation over 1 year, 200 to 500 micrograms/kg (protocol, p744); 100 to 200 on the protocol\'s own p232 (hypercyanotic spell) and p747 (intubation), and on PEMCalc, at most 10 mg. No dose is given in the guide']});
  src.notes.push({h:'Rules for a young infant\'s fever, and the Bacterial Meningitis Score', src:'Abstracts, read 27 Dec 2026', refs:[
      ['Kuppermann N, Dayan PS, Levine DA, et al. A clinical prediction rule to identify febrile infants 60 days and younger at low risk for serious bacterial infections. JAMA Pediatr 2019;173:342-51.', 'https://pubmed.ncbi.nlm.nih.gov/30776077/'],
      ['Gomez B, Mintegi S, Bressan S, et al. Validation of the "Step-by-Step" approach. Pediatrics 2016;138:e20154381.', 'https://pubmed.ncbi.nlm.nih.gov/27382134/'],
      ['Pantell RH, Roberts KB, Adams WG, et al. Evaluation and management of well-appearing febrile infants 8 to 60 days old. Pediatrics 2021;148:e2021052228.', 'https://pubmed.ncbi.nlm.nih.gov/34281996/'],
      ['Sutiman N, Khoo ZX, Ong GYK, et al. Validation and comparison of the PECARN rule, Step-by-Step approach and Lab-score. Ann Acad Med Singap 2022;51:595-604.', 'https://pubmed.ncbi.nlm.nih.gov/36317570/'],
      ['Nigrovic LE, Kuppermann N, Malley R. Development and validation of a multivariable predictive model. Pediatrics 2002;110:712-9.', 'https://pubmed.ncbi.nlm.nih.gov/12359784/'],
      ['Nigrovic LE, Kuppermann N, Macias CG, et al. Clinical prediction rule for CSF pleocytosis. JAMA 2007;297:52-60.', 'https://pubmed.ncbi.nlm.nih.gov/17200475/'],
      ['Nigrovic LE, Malley R, Kuppermann N. Meta-analysis of bacterial meningitis score validation studies. Arch Dis Child 2012;97:799-805.', 'https://pubmed.ncbi.nlm.nih.gov/22764093/']]},
    {h:'PEMCalc', src:'pemcalc.com, read 27 Dec 2026', items:[PO_DISC], refs:[['PEMCalc: Paediatric Emergency Medicine reference calculators', 'https://pemcalc.com/']]});
  S.refs.push(PEMC_SRC, 'Kuppermann N et al. JAMA Pediatr 2019;173:342-51', 'Gomez B et al. Pediatrics 2016;138:e20154381', 'Pantell RH et al. Pediatrics 2021;148:e2021052228', 'Sutiman N et al. Ann Acad Med Singap 2022;51:595-604', 'Nigrovic LE et al. Pediatrics 2002;110:712-9, JAMA 2007;297:52-60 and Arch Dis Child 2012;97:799-805');
})();

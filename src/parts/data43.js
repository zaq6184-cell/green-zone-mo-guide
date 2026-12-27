/* ================= 26 Dec 2026: the PEWS+ score and the Malaysian Triage Scale 2022 =================
   At Krishna's "search pews score for pedoatric and add into the" app and, with a photo of the chart, "this pews score".
   PEWS below is that chart, every cell read twice on enlarged crops of the photo (sources/pews/, git-ignored). It prints no issuer
   and no date, so it is a department note (standing rule 6) dated by the day it was given. The national triage course's own PEWS
   chart (version 1/2024, a draft) differs in places: the differences are under Still to confirm, and the chart he gave leads.
   MTS_CHILD and MTS_TIME are the Malaysian Triage Scale for Emergency and Trauma Departments (New Revised Version 2022), read on
   its page images; the Ministry's letter KM.600-27/12/1 (9)GLO.15 of 17 Apr 2023 puts it in place of the 2011 category in every
   MOH emergency department. Its wording here is the guide's own, its numbers as printed.
   In the first part of the page: triage is asked for in a hurry. The calculators pews and mtsv read these constants. */
const PEWS_SRC = 'PEWS+ Score chart (Paediatrics Early Warning History, Symptoms & Signs), given by the guide owner on 26 Dec 2026';
const PEWS = {
  cols:[3, 2, 1, 0, 1, 2, 3], /* the score printed over each column; '' below is a grey cell */
  rows:[['RR', 'Breathing rate', '/min'], ['RE', 'Respiratory effort', ''], ['O2T', 'Oxygen', ''], ['SpO2', 'SpO2', '%'], ['SBP', 'Systolic BP', 'mmHg'], ['HR', 'Heart rate', '/min'], ['CRT', 'Capillary refill', ''], ['AVPU', 'AVPU', '']],
  all:{RE:['', '', '', 'normal', 'mild', 'mod', 'severe'], O2T:['', '', '≤2L', '', '', '>2L', ''], SpO2:['≤85', '86–89', '90–93', '≥94', '', '', ''], CRT:['', '', '>2 sec', '≤2 sec', '', '', ''], AVPU:['', '', '', 'A', 'V', '', 'P/U']},
  bands:[
    ['0–3 months', {RR:['<15', '<20', '<30', '30–60', '>60', '>70', '>80'], SBP:['<45', '<50', '<60', '60–80', '>80', '>100', '>110'], HR:['<80', '<90', '<110', '110–150', '>150', '>180', '>190']}],
    ['4–11 months', {RR:['<15', '', '<30', '30–50', '>50', '>60', '>70'], SBP:['<60', '<70', '<80', '80–100', '>100', '>110', '>120'], HR:['', '', '<110', '110–150', '>150', '>170', '>180']}],
    ['1–4 years', {RR:['<15', '', '<20', '20–40', '>40', '>50', '>60'], SBP:['<70', '<80', '<90', '90–110', '>110', '>120', '>130'], HR:['', '', '<80', '80–130', '>130', '>150', '>170']}],
    ['5–11 years', {RR:['<10', '', '<15', '15–30', '>30', '>40', '>50'], SBP:['<80', '', '<90', '90–120', '>120', '>130', '>140'], HR:['', '', '<70', '70–110', '>110', '>130', '>150']}],
    ['12+ years', {RR:['<10', '', '<15', '15–20', '>20', '>25', '>30'], SBP:['<90', '', '<110', '110–120', '>120', '>130', '>150'], HR:['<40', '', '<60', '60–100', '>100', '>120', '>140']}]
  ],
  hx:['Neonate, ex-premature or congenital abnormality', 'Diabetic, or on a steroid for more than 2 weeks', 'Oncology', 'Possible dengue', 'Recurrent health care visits for this illness'],
  sx:['Not able to eat or drink (no vomiting)', 'Not active to play, or school or sleep not as usual', 'Not able to pass urine as usual']
};

{
  const C = P['children'].nodes, at = C.menu.opts.findIndex(o => o[1] === 'pat');
  C.menu.opts.splice(at + 1, 0, ['PEWS+ score: which zone?', 'pews']);
  C.pews = {q:'PEWS+ score: what does it add up to?', calc:'pews', fig:'pewschart',
    hint:'Score the eight signs for the child\'s age, then add the plus: 1 for any tick under History and 1 for any tick under Symptoms. The calculator does it from the numbers you type. ' + PEWS_SRC + '.',
    info:['History, any one tick scores 1: ' + PEWS.hx.map(x => x.charAt(0).toLowerCase() + x.slice(1)).join('; '),
      'Symptoms, any one tick scores 1: ' + PEWS.sx.map(x => x.charAt(0).toLowerCase() + x.slice(1)).join('; '),
      'The eight signs: breathing rate, respiratory effort, oxygen given, SpO2, systolic blood pressure, heart rate, capillary refill and AVPU'],
    opts:[['PEWS 1 to 3', 'pews13'], ['PEWS 4 or 5', 'pews45'], ['PEWS 6 to 8, or higher', 'pews68'], ['PEWS 0', 'pews0']]};
  const cl = [['#calc-pews', 'PEWS+ calculator']], gap = more => 'Source: ' + PEWS_SRC + '. It prints no issuer, no date, and no rule for a sign that could not be measured.' + (more ? ' ' + more : '');
  C.pews0 = {end:'neutral', title:'PEWS 0: the chart prints no zone for it', items:[
      'The chart\'s first zone starts at PEWS 1 and is "Safe to be seen in non-critical zone"',
      'A tick under History or Symptoms (+1 or +2): "note to take further history"',
      'The HKKV2 minutes count PEWS 0 to 2 as stable, for an OSCC case under 18 from 1 Jan 2027 (7.3 ii)'], links:[...cl, ['#children--ped', 'PED HTA and the 1 Jan 2027 rule']], gap:gap()};
  C.pews13 = {end:'neutral', title:'PEWS 1 to 3: “Safe to be seen in non-critical zone”', items:[
      'The chart\'s words for PEWS 1 to 3 with +0, +1 or +2',
      '+1 or +2 from history and symptoms: "note to take further history"',
      'Score again if the child changes: any one sign can move the total to the next zone',
      'The HKKV2 minutes count PEWS 0 to 2 as stable, for an OSCC case under 18 from 1 Jan 2027 (7.3 ii)'], links:[...cl, ['#children--ped', 'PED HTA and the 1 Jan 2027 rule'], ['#mts-2022--child', 'MTS 2022: a child\'s vital signs']], gap:gap()};
  C.pews45 = {end:'refer', title:'PEWS 4 or 5: “Semi-critical and get paediatric medical/surgical opinion”', items:[
      'The chart\'s words for PEWS 4 and 5, with +1 or +2 noted beside it',
      'Uptriage: speak to the team leader of the receiving zone'], links:[...cl, ['#gz-rules--uphow', 'Uptriage: who to tell']], gap:gap()};
  C.pews68 = {end:'refer', title:'PEWS 6 to 8: “Consider critical zone and immediate paediatric referral”', items:[
      'The chart\'s words for PEWS 6 to 8, with +1 or +2 noted beside it',
      'Above 8 the chart prints nothing: a higher score is not a lower zone, so treat it as at least this one',
      'Uptriage now: speak to the team leader of the receiving zone'], links:[...cl, ['#gz-rules--uphow', 'Uptriage: who to tell'], ['#code-blue', 'Code Blue']], gap:gap('The eight signs can add up to 21.')};
  P['children'].kw = ((P['children'].kw || '') + ' pews pews+ child triage score').trim();
  P['children'].refs.push(PEWS_SRC + ' (no issuer or date printed)');
}

/* ---------- The Malaysian Triage Scale 2022 ---------- */
const MTS = 'Malaysian Triage Scale for Emergency and Trauma Departments (New Revised Version 2022), MOH';
const MTS_TIME = [['Level 1', 'Resuscitation', '0 minutes'], ['Level 2', 'Emergency', 'under 10 minutes'], ['Level 3', 'Urgent', 'under 30 minutes'], ['Level 4', 'Early Care', 'under 60 minutes'], ['Level 5', 'Routine', 'under 90 minutes']];
/* Vital signs (paediatrics), p13, as printed: [age group, Level 1, Level 2, Level 3, Level 4] */
const MTS_CHILD = {
  RR:[['< 3 months', '>60, <20', '>50', '45–50, 20–25', '25–40'], ['< 1 year', '>60, <15', '>50', '40–50, 15–20', '20–40'], ['< 8 years', '>60, <12', '>45', '30–45, 12–20', '20–30'], ['< 12 years', '>60, <12', '>40', '25–40, 12–15', '15–25']],
  HR:[['< 3 months', '>180, <80', '80–100', '160–180, 100–120', '120–160'], ['< 1 year', '>180, <80', '80–100', '150–180, 100–110', '110–150'], ['< 8 years', '>180, <60', '150–180, 60–80', '130–150', '80–130'], ['< 12 years', '>180, <60', '150–180', '120–150, 60–70', '70–120']],
  SBP:[['< 1 year', '<60', '60–70', '>100', '70–100'], ['< 5 years', '<70', '70–90', '>110', '90–110'], ['< 12 years', '<80', '80–90', '>130', '90–130']],
  SpO2:[['All ages', '<92', '92–94', '94–96', '>96']],
  Temp:[['All ages', '>40, <36', '39–40', '37.5–39, 36.0–36.5', '36.5–37.5']],
  Pain:[['Child over 5 years', '>7', '>4', 'little pain', 'no pain']]
};
P['mts-2022'] = {
  isnew:true, title:'Malaysian Triage Scale 2022', src:'MOH, MTS 2022', grp:'rules', sub:'protocol',
  lead:'The five triage levels and how soon each is seen, the vital signs that set a level in adults and in children, and what makes Level 1, 2 or 3 at the first look.',
  kw:'mts triage level levels triage scale malaysian triage category zone resuscitation emergency urgent early care routine waiting time to treatment first look uptriage vital signs level 1 2 3 4 5 tahap triaj saringan',
  start:'menu',
  nodes:{
    menu:{q:'What do you need from the triage scale?', hint:'MTS 2022, five levels. In HKL the Green Zone takes Levels 4 and 5.', opts:[
      ['The five levels and how soon each is seen', 'levels'], ['Adult vital signs: which level?', 'adult'], ['Child\'s vital signs: which level?', 'child'], ['First look: Level 1, 2 or 3 at the door', 'look'], ['A child\'s first look: the assessment triangle', 'tri'], ['Children and Level 5', 'age']]},
    levels:{end:'neutral', title:'The five levels and how soon each is seen', items:[
        'Level 1, Resuscitation: 0 minutes, with a rapid team activation mechanism',
        'Level 2, Emergency: under 10 minutes',
        'Level 3, Urgent: under 30 minutes',
        'Level 4, Early Care: under 60 minutes',
        'Level 5, Routine: under 90 minutes',
        'The time runs from registration to when the treating doctor first sees the patient',
        'Not seen by a doctor yet: assess again every hour, and triage again when symptoms are new, worse or changing',
        'Zones differ between hospitals; the triage levels stay the same'], links:[['#calc-mtsv', 'Level from the vital signs'], ['#gz-rules--uptri', 'Does this patient need more than the Green Zone?']],
      gap:'Source: MTS 2022, p2. The Ministry\'s letter KM.600-27/12/1 (9)GLO.15, 17 Apr 2023, puts this scale in place of the Malaysian Triage Category (2011) in every MOH emergency department.'},
    adult:{end:'neutral', title:'Adult vital signs, level by level', items:[
        'Level 2: systolic BP under 90; heart rate over 120; breathing rate over 30; SpO2 under 92%; BP over 220/130 with symptoms; temperature over 39 or under 36; looks septic or ill; immunocompromised; pain 8 to 10; GCS under 13 or a drop of more than 2',
        'Level 3: heart rate 100 to 120; breathing rate 20 to 30; SpO2 92 to 94%; BP over 220/130 without symptoms, or over 180/110 with mild symptoms; temperature 37.5 to 39; pain 4 to 7; looks unwell',
        'Level 4: vital signs within normal limits; BP over 180/110 without symptoms; a history of fever with none measured',
        'Level 5: vital signs within normal limits, no fever and no pain',
        'Glucose under 2.5 or over 18 mmol/L: Level 2 with symptoms, Level 3 without; 2.5 to 4.0, or 12 to 18: Level 4',
        'ECG, Level 2: wide complex tachycardia, narrow complex tachycardia over 150, bradycardia under 40, ST elevation or depression. Level 3: atrial fibrillation over 100, frequent ectopics, blocks or sinus pauses, tall tented T waves. Level 4: no ECG finding but the chest pain goes on',
        'When the signs do not separate two levels, take the higher one. The final level also weighs the first look, the complaint and the first tests'], links:[['#calc-mtsv', 'Level from the vital signs'], ['#gz-rules--down', 'Down-triage: only the EP can allow it']],
      gap:'Source: MTS 2022, p6. The table starts at Level 2, since Level 1 is decided at the first look (p3). It prints no lower limit for the heart or breathing rate except bradycardia under 40 on the ECG, no level for pain 1 to 3, and none for a GCS of 13 or 14.'},
    child:{end:'neutral', title:'A child\'s vital signs, level by level', items:[
        'For children under 12 the scale has its own table, by age: open it in the tab below, or type the numbers into the calculator',
        'Level 1 at any age under 12: breathing rate over 60, heart rate over 180, SpO2 under 92%, temperature over 40 or under 36',
        'Systolic BP that is Level 1: under 60 below 1 year, under 70 below 5 years, under 80 below 12 years',
        'Pain in a child over 5: a score over 7 is Level 1, over 4 is Level 2, little pain Level 3, no pain Level 4',
        'When the signs do not separate two levels, take the higher one (p6)',
        'The department\'s PEWS+ chart scores the same signs another way: see Children in the ED'], links:[['#calc-mtsv', 'Level from the vital signs'], ['#calc-pews', 'PEWS+ calculator']],
      gap:'Source: MTS 2022, p13. Under 3 months the table prints no level for a breathing rate of 41 to 44. A child of 12 or over is not in it: the adult table applies (paediatric triage is for under-12s, p2).'},
    look:{end:'neutral', title:'First look: Level 1, 2 or 3 at the door', items:[
        'Level 1: cardiac arrest, not breathing, major trauma in shock, severe respiratory distress',
        'Level 2: not responding to a call, severe chest pain, severe pain, ongoing seizures',
        'Level 3: altered mental state, cannot communicate, cannot sit or stand unsupported',
        'Breathing. Level 1: abnormal sounds, excessive work with sweating, one-word replies, confused or lethargic, needs assisted breathing, SpO2 under 90% on air. Level 2: difficulty breathing, short phrases only, agitated or anxious, SpO2 90 to 92% on air. Level 3: wheeze with an intact airway, SpO2 92 to 94% on air, needs oxygen',
        'Shock. Level 1: pale, cyanosed or cold peripheries, severe tachycardia or bradycardia, no radial pulse. Level 2: tachycardia with weak pulses, confused, septic or toxic, capillary refill over 2 seconds. Level 3: warm with a normal refill, but cannot stand or walk unsupported',
        'Consciousness. Level 1: unresponsive, airway unprotected. Level 2: confused, agitated or disoriented, an obvious neurological deficit, ongoing seizures, abnormal posturing. Level 3: not fully conscious, cannot sit unsupported',
        'Bleeding. Level 1: arterial limb bleeding, active uncontrolled bleeding, massive vaginal bleeding, severe facial or pelvic injury. Level 2: vomiting or coughing blood, suspected vascular injury, suspected bleeding in the abdomen, ectopic pregnancy or AAA, compartment syndrome. Level 3: bleeding from fractures, dislocations, joints or wounds, menorrhagia, ENT bleeding, an expanding haematoma, bleeding disorders',
        'None of these: registration, then secondary triage with vital signs, the complaint and first tests'], links:[['#gz-rules--uphow', 'Uptriage: who to tell'], ['#code-blue', 'Code Blue']],
      gap:'Source: MTS 2022, p3 and p4. At the first look an SpO2 under 90% on air is Level 1; the adult vital signs table (p6) puts everything under 92% at Level 2.'},
    tri:{end:'neutral', title:'A child\'s first look: the assessment triangle', items:[
        'Appearance. Level 1: limp or flaccid, unresponsive or lethargic, no cry or a very weak one, a blank stare, no speech. Level 2: weak or little movement, not interested in surroundings or play, crying or agitated and not settled by reassurance, gaze fixed on a face, a weak or high-pitched cry. Level 3: good tone, alert, can be consoled, looks around',
        'Work of breathing. Level 1: snoring, muffled or hoarse speech, stridor, grunting or wheezing, a sniffing or tripod position, head bobbing in an infant. Level 2: difficulty swallowing, wheezing, drooling, cannot walk, refuses to lie down, supraclavicular, intercostal or substernal retractions, nasal flaring, accessory muscles. Level 3: tachypnoea alone',
        'Circulation. Level 1: patchy or bluish skin, cold peripheries, capillary refill over 5 seconds. Level 2: pale mucous membranes, soles or palms, capillary refill over 2 seconds',
        'Any danger sign: move the child to resuscitation, immediate emergency care or urgent attention'], links:[['#children--pat', 'Where to triage a child at HKL'], ['#calc-pews', 'PEWS+ calculator']],
      gap:'Source: MTS 2022, p11 and p12. The table prints wheezing under both Level 1 and Level 2.'},
    age:{end:'neutral', title:'Children and Level 5', items:[
        'Paediatric triage is for under-12s (p2). Children are generally triaged higher than adults, to shorten their wait (p11)',
        'Children should not be routinely triaged away (p12)',
        'Generally a child, above all one under 8 years, should not be Level 5 (p12)',
        'An infant under 1 year is Level 4 or higher (p12)',
        'At HKL a stable infant under 1 year can go to PED HTA, never to a KK or UCC (HKKV2 minutes, 27 Nov 2026, 7.3 i)'], links:[['#children--ped', 'Triage to PED HTA'], ['#gz-rules--kk', 'Redirection to a KK']],
      gap:'Source: MTS 2022, p2, p11 and p12; HKKV2 minutes, Bil. 1/2026, 27 Nov 2026.'}
  },
  tables:[
    {title:'Child\'s vital signs (p13)', head:['Sign', 'Age', 'Level 1', 'Level 2', 'Level 3', 'Level 4'],
      rows:Object.entries(MTS_CHILD).flatMap(([k, rows]) => rows.map(r => [{RR:'Breathing rate (/min)', HR:'Heart rate (/min)', SBP:'Systolic BP (mmHg)', SpO2:'SpO2 (%)', Temp:'Temperature, axillary (°C)', Pain:'Pain score'}[k], ...r]))},
    {title:'Time to be seen (p2)', head:['Level', 'Name', 'Seen within'], rows:MTS_TIME}
  ],
  see:[['#calc-mtsv', 'Level from the vital signs'], ['#calc-pews', 'PEWS+ calculator'], ['#gz-rules--glance', 'The Green Zone at a glance'], ['#gz-rules--uptri', 'Uptriage check']],
  refs:[MTS + ', Appendix 8, 17 pages', 'Ministry of Health letter KM.600-27/12/1 (9)GLO.15, 17 Apr 2023: the MTS 2022 replaces the Malaysian Triage Category (2011)', 'HKKV2 minutes, Bil. 1/2026, 27 Nov 2026, minute 7.3']
};

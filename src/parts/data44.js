/* ================= 26 Dec 2026: children's scores, signs and doses from their own sources =================
   At Krishna's "https://pemcalc.com/ extract the calculator into the app". PEMCalc states no licence (its pages are (c) 2026 its
   author, and credit the scores to their own sources), so nothing here is copied from it: as for MDCalc on 16 Nov 2026, each tool is
   rebuilt from its own source in the guide's own words (standing rule 8). The list of its tools, and what became of each, is in
   CALC-RESEARCH.md. The main source is the MOH Paediatric Protocols for Malaysian Hospitals, 5th edition (2025), every number
   read on the page image named on its step, 26 Dec 2026; it is cited only, with no page or picture (standing rule 3). With it: the
   MPA Guidelines on the Management of Acute Diarrhoea in Children (2026: facts only, its terms forbid copying), and for PECARN and
   Kocher the papers' own abstracts, with one open-access validation (Lorton 2016, CC BY). None of this replaces the ebook (rule 5)
   or a department poster; where they differ, both are named and the choice is under Still to confirm. In the page's second part.
   The PD_ constants are the printed tables the calculators read (CALCS in engine.js, with CALC_FACTS). */
const PD5 = 'MOH, Paediatric Protocols for Malaysian Hospitals, 5th edition (2025)';
const pdsrc = (pp, more) => 'Source: ' + PD5 + ', ' + pp + (more ? '; ' + more : '') + '. In the guide\'s own words, read 26 Dec 2026.';
const EDDG_T = 'ED dosing and dilution guide, 3rd edition (January 2026)';
const PD_MPA = 'Malaysian Paediatric Association, Guidelines on the Management of Acute Diarrhoea in Children, 2nd edition (2026)';
/* Normal values, p2: [age, guide weight, breathing rate and heart rate from the 5th to the 95th centile] */
const PD_VITALS = [['Birth', 3.5, '25–50', '120–170'], ['1 month', 4, '25–50', '120–170'], ['3 months', 5, '25–45', '115–160'], ['6 months', 8, '20–40', '110–160'], ['12 months', 10, '20–40', '110–160'],
  ['2 years', 12, '20–30', '100–150'], ['3 years', 14, '20–30', '90–140'], ['4 years', 16, '20–30', '80–135'], ['5 years', 18, '20–30', '80–135'], ['6 years', 20, '20–30', '80–130'], ['7 years', 22, '20–30', '80–130'],
  ['8 years', 25, '15–25', '70–120'], ['9 years', 28, '15–25', '70–120'], ['10 years', 32, '15–25', '70–120'], ['11 years', 35, '15–25', '70–120'], ['12 years', 43, '12–24', '65–115'], ['14 years', 50, '12–24', '60–110']];
/* Modified GCS, p298: [part, [score, infant, child]...] */
const PD_GCS = [
  ['Eye opening', [[4, 'Opens on their own', 'Opens on their own'], [3, 'Opens to a voice', 'Opens to a voice'], [2, 'Opens to pain only', 'Opens to pain only'], [1, 'No response', 'No response']]],
  ['Verbal response', [[5, 'Coos and babbles', 'Oriented, appropriate'], [4, 'Irritable cries', 'Confused'], [3, 'Cries to pain', 'Inappropriate words'], [2, 'Moans to pain', 'Incomprehensible words or sounds'], [1, 'No response', 'No response']]],
  ['Motor response', [[6, 'Moves spontaneously, with purpose', 'Obeys commands'], [5, 'Withdraws to touch', 'Localises pain'], [4, 'Withdraws to pain', 'Withdraws to pain'], [3, 'Abnormal flexion to pain (decorticate)', 'Abnormal flexion to pain (decorticate)'], [2, 'Abnormal extension to pain (decerebrate)', 'Abnormal extension to pain (decerebrate)'], [1, 'No response', 'No response']]]
];
/* Paediatric Asthma Score, Table 12, p185: the breathing rate by age as printed, then the four signs with their 1, 2 and 3 points */
const PD_PAS_RR = [['2 to 3 years', '≤34', '35–39', '>40'], ['4 to 5 years', '≤30', '31–35', '>36'], ['6 to 12 years', '≤26', '27–30', '>31'], ['Over 12 years', '≤23', '24–27', '>28']];
const PD_PAS = [
  ['Oxygen need', ['SpO2 over 95% on air', 'SpO2 90 to 95% on air', 'SpO2 under 90% on air, or any oxygen']],
  ['Retractions', ['None, or intercostal', 'Intercostal and subcostal', 'Intercostal, subcostal and suprasternal or supraclavicular']],
  ['Breathlessness', ['Speaks in sentences', 'Speaks in partial sentences', 'Single words, short phrases or a grunt']],
  ['Auscultation', ['Normal, or end-expiratory rhonchi only', 'Expiratory rhonchi', 'Inspiratory and expiratory rhonchi, to diminished breath sounds']]
];
/* Westley croup score, p193: [sign, [points, words]...] */
const PD_CROUP = [
  ['Level of consciousness', [[0, 'Normal, including asleep'], [5, 'Disoriented']]],
  ['Cyanosis', [[0, 'None'], [4, 'With agitation'], [5, 'At rest']]],
  ['Stridor', [[0, 'None'], [1, 'With agitation'], [2, 'At rest']]],
  ['Air entry', [[0, 'Normal'], [1, 'Decreased'], [2, 'Markedly decreased']]],
  ['Retractions', [[0, 'None'], [1, 'Mild'], [2, 'Moderate'], [3, 'Severe']]]
];
/* The dehydration table, p72: [sign, no dehydration, moderate, severe]. Sunken eyes stand in both the moderate and the severe column */
const PD_DEHY = [
  ['General condition', 'Well, alert', 'Restless or irritable', 'Lethargic or unconscious'],
  ['Eyes', 'Not sunken', 'Sunken', ''],
  ['Offer a drink', 'Drinks normally', 'Drinks eagerly, thirsty', 'Cannot drink, or drinks poorly'],
  ['Skin pinch on the abdomen', 'Goes back at once', 'Goes back slowly', 'Goes back very slowly, over 2 seconds']
];
/* Plan B by weight, p74: [from kg, to kg, ml from, ml to] */
const PD_PLANB = [[0, 6, 200, 400], [6, 10, 400, 700], [10, 12, 700, 900], [12, 19, 900, 1400]];
/* The Alder Hey triage pain score, p740: [response, 0, 1, 2] */
const PD_ALDER = [
  ['Cry or voice', 'No complaint or cry, normal conversation', 'Consolable; not talking, negative', 'Inconsolable, complaining of pain'],
  ['Face: grimace', 'Normal', 'Short grimace, under half the time', 'Long grimace, over half the time'],
  ['Posture', 'Normal', 'Touching, rubbing, sparing or limping', 'Defensive or tense'],
  ['Movement', 'Normal', 'Reduced or restless', 'Immobile or thrashing'],
  ['Colour', 'Normal', 'Pale', 'Very pale or “green”']
];

P['paeds-scores'] = {
  isnew:true, title:'Children: scores, signs and doses', grp:'cpg', own:true,
  src:'MOH Paediatric Protocols, 5th edition (2025), and each score\'s own paper',
  lead:'What a child\'s numbers mean and what to do next: normal values by age, fever, asthma, croup, bronchiolitis, pneumonia, gastroenteritis and fluids, fits, head injury, sepsis, a limp, pain, anaphylaxis and overdose. Each has its calculator. Where to send the child is on Children in the ED.',
  kw:'paeds pemcalc',
  start:'menu',
  nodes:{
    menu:{q:'What does the child need?', hint:'From the MOH Paediatric Protocols, 5th edition (2025), in the guide\'s own words, each step with its page. For children who stay in ED HKL; where to send a child is on Children in the ED.', opts:[
      ['Child\'s normal heart rate, breathing rate, blood pressure and weight by age', 'pvit'],
      ['Child\'s fever: paracetamol by weight', 'pcmf'],
      ['Child\'s asthma: the Paediatric Asthma Score and treatment', 'pas'],
      ['Croup: the Westley score and treatment', 'croup'],
      ['Bronchiolitis: home or hospital', 'bronch'],
      ['Child\'s pneumonia: severity, home or hospital', 'ppneu'],
      ['Child\'s diarrhoea and vomiting: dehydration, Plans A, B and C', 'dehy'],
      ['Child\'s fluids: maintenance, deficit, bolus, low sugar', 'fluid'],
      ['Febrile seizure: simple or complex', 'feb'],
      ['Child fitting for 5 minutes or more: drug doses', 'fit1'],
      ['Child\'s Glasgow Coma Scale (GCS), and an infant\'s', 'pgcs'],
      ['Child\'s head injury: the PECARN rule', 'pecarn'],
      ['Child\'s sepsis check: two or more signs', 'psep'],
      ['Kawasaki disease: the criteria', 'kawa'],
      ['Limping child: the Kocher criteria', 'kocher'],
      ['Child\'s pain: the Alder Hey triage score', 'alder'],
      ['Child\'s anaphylaxis: doses', 'anaph'],
      ['Child\'s paracetamol overdose', 'pcmod'],
      ['Child\'s high potassium', 'hyperk']]},

    /* ---- Normal values ---- */
    pvit:{end:'neutral', title:'Normal values by age', items:[
        'Breathing rate, 5th to 95th centile at rest: birth to 1 month 25 to 50; 3 months 25 to 45; 6 to 12 months 20 to 40; 2 to 7 years 20 to 30; 8 to 11 years 15 to 25; 12 years and over 12 to 24 (p2)',
        'Heart rate, 5th to 95th centile: birth to 1 month 120 to 170; 3 months 115 to 160; 6 to 12 months 110 to 160; 2 years 100 to 150; 3 years 90 to 140; 4 to 5 years 80 to 135; 6 to 7 years 80 to 130; 8 to 11 years 70 to 120; 12 years 65 to 115; 14 years 60 to 110 (p2)',
        'Blood pressure, 5th centile: under 1 year 65 to 75; 1 to 2 years 70 to 75; 2 to 3 years 70 to 80; 4 to 11 years 80 to 90; 12 years and over 90 to 105 mmHg. Below the 5th centile is a danger sign (p2)',
        'Expected 5th centile systolic: 65 + 2 × age in years (p2); the hypotension chapter prints 70 + 2 × age for a child over 1 year (p85)',
        'Hypotension: systolic under 60 in a term neonate, under 70 at 1 to 12 months, under the 5th centile for age, or under 90/50 from 10 years (p85)',
        'Weight when the child cannot be weighed: infants (age in months × 0.5) + 4; 1 to 10 years (age in years + 4) × 2 (p7)'],
      links:[['#calc-pvit', 'Normal values by age'], ['#calc-mtsv', 'MTS 2022: level from vital signs'], ['#calc-vitals', 'Fleming centiles'], ['#calc-wtage', 'Weight from age']], gap:pdsrc('p2, p7 and p85')},

    /* ---- Fever ---- */
    pcmf:{end:'neutral', title:'Paracetamol for a child\'s fever', items:[
        'Paracetamol 15 mg/kg every 6 hours, as a syrup or a suppository, for comfort (p278, febrile seizures)',
        'Possible dengue: 10 mg/kg a dose, no more than 3 to 4 times in 24 hours (p536)',
        'Possible dengue: no aspirin, mefenamic acid, ibuprofen or other NSAID, and no steroid (p536)',
        'The ED pharmacy list has paracetamol syrup 250 mg in 5 ml, so 1 ml is 50 mg, and a 250 mg suppository (list of 14 Apr 2025)',
        'Parents\' own bottle may be another strength: read its label before you give a dose in ml',
        'Take off extra clothing; bringing the fever down does not lower the risk of another febrile seizure (p278)'],
      links:[['#calc-ppcm', 'Paracetamol by weight'], ['#pharmacy', 'ED pharmacy list']], gap:pdsrc('p278 and p536') + ' These pages print no maximum single or daily dose.'},

    /* ---- Asthma: PAS ---- */
    pas:{calc:'pas', q:'Paediatric Asthma Score (PAS): which band?', hint:'For 2 to 18 years. Five signs score 1 to 3 points each, so the lowest total is 5 (p185). The calculator adds them.', info:[
        'Breathing rate for 1, 2 and 3 points: 2 to 3 years, 34 or less, 35 to 39, over 40; 4 to 5 years, 30 or less, 31 to 35, over 36; 6 to 12 years, 26 or less, 27 to 30, over 31; over 12 years, 23 or less, 24 to 27, over 28',
        ...PD_PAS.map(([h, o]) => h + ' for 1, 2 and 3 points: ' + o.map(x => x.replace(/^[A-Z](?=[a-z])/, m => m.toLowerCase())).join('; '))],
      opts:[['5 to 7: mild', 'pasmi'], ['8 to 11: moderate', 'pasmo'], ['12 to 15: severe', 'passe'], ['Lethargy, cyanosis, tiring or a rising pCO2: life-threatening', 'pasli']]},
    pasmi:{end:'neutral', title:'Mild asthma attack (PAS 5 to 7)', items:[
        'Salbutamol by MDI and spacer now, then every 60 minutes as needed, or nebulised salbutamol; and an oral steroid',
        'All of it within 60 minutes of triage; vital signs and PAS every 60 minutes',
        'PAS still 5 to 7: consider discharge, with a discharge plan and a short course of prednisolone',
        'PAS up to 8 to 11: treat as moderate',
        'Before discharge (p184): stable on 4-hourly inhaled bronchodilators, eating and sleeping well, PAS 7 or less, SpO2 over 94% on air, and peak flow over 70% of best or predicted after a bronchodilator; an Asthma Action Plan; primary care within two weeks and a paediatric asthma clinic within one to two months',
        'Admit instead (p184): no answer to standard home treatment or to nebulised salbutamol, or a relapse within 4 hours of it'],
      links:[['#calc-pas', 'PAS with doses'], ['#children--asthma', 'The department\'s asthma poster'], ['#asthma-zone', 'Asthma Zone flow']], gap:pdsrc('p184 to p187')},
    pasmo:{end:'observe', title:'Moderate asthma attack (PAS 8 to 11)', items:[
        'Salbutamol by MDI and spacer, 3 doses 20 minutes apart, the first now; or oxygen-driven nebulised salbutamol',
        'Oxygen to keep SpO2 at 94 to 98%',
        'Oral steroid as soon as possible after the first salbutamol, within 60 minutes of triage',
        'Vital signs and PAS every 30 to 60 minutes',
        'PAS down to 5 to 7: consider discharge, with a plan and a short course of prednisolone',
        'PAS the same: consider admission and the severe pathway. PAS 12 to 15: treat as severe',
        'Admit (p184): no answer to nebulised salbutamol, or a relapse within 4 hours of it'],
      links:[['#calc-pas', 'PAS with doses'], ['#children--asthma', 'The department\'s asthma poster']], gap:pdsrc('p184, p186 and p187')},
    passe:{end:'admit', title:'Severe asthma attack (PAS 12 to 15)', items:[
        'Oxygen to keep SpO2 at 94 to 98%',
        'Oxygen-driven nebulised salbutamol, ipratropium and steroid: 3 doses, 20 minutes apart, the first now',
        'Oral or IV steroid as soon as possible after the first dose, within 20 minutes of triage; consider IV access or a blood gas',
        'Vital signs and PAS every 20 to 30 minutes',
        'PAS the same: nebulised salbutamol and ipratropium every 20 minutes for 3 more, and IV magnesium sulphate or SC terbutaline',
        'PAS up: treat as life-threatening. PAS down to 8 to 11: treat as moderate',
        'Severe asthma is a reason to admit (p184)'],
      links:[['#calc-pas', 'PAS with doses'], ['#gz-rules--uphow', 'Uptriage: who to tell']], gap:pdsrc('p184, p186 and p187')},
    pasli:{end:'admit', title:'Life-threatening asthma: respiratory failure', items:[
        'See the child at once: 100% oxygen, support the ventilation without over-ventilating, continuous cardiopulmonary monitoring',
        'Oxygen-driven nebulised salbutamol (consider it neat, p187), ipratropium and steroid: 3 doses, 20 minutes apart, back to back or continuous',
        'Systemic steroid as soon as possible after the first nebuliser, within 20 minutes of triage',
        'IV magnesium sulphate (it can lower the blood pressure) or SC terbutaline 5 to 10 micrograms/kg, at most 0.5 mg (p187); IV access and a blood gas',
        'No better: add IV salbutamol, one bolus of 5 to 15 micrograms/kg over 10 minutes, then 1 to 5 micrograms/kg a minute (p187), on continuous ECG monitoring; IV fluid, a chest X-ray, and PICU or PHDU'],
      links:[['#calc-pas', 'PAS with doses'], ['#gz-rules--uphow', 'Uptriage: who to tell']], gap:pdsrc('p186 and p187')},

    /* ---- Croup: Westley ---- */
    croup:{calc:'croup', q:'Westley croup score: which band?', hint:'Five signs, 0 to 17 points (p193). The calculator adds them. Keep the child calm: a blood gas does not help and may distress the child.', info:PD_CROUP.map(([h, o]) => h + ': ' + o.map(([n, t]) => t.replace(/^[A-Z]/, m => m.toLowerCase()) + ' ' + n).join(', ')),
      opts:[['2 or less: mild', 'crmi'], ['3 to 7: moderate', 'crmo'], ['8 to 11: severe', 'crse'], ['Over 12: impending respiratory failure', 'crif']]},
    crmi:{end:'discharge', title:'Mild croup (2 or less): treat as an outpatient', items:[
        'Dexamethasone 0.15 mg/kg once, by mouth or injection: the preferred drug. It may be repeated at 12 and 24 hours',
        'Or oral prednisolone 1 to 2 mg/kg once; or, if vomiting, nebulised budesonide 2 mg once',
        'Better: home. No better, or worse: nebulised adrenaline 1:1000, 0.5 ml/kg, at most 5 ml, which the chart places under moderate croup, an admission',
        'Admit instead if under 6 months, drinking poorly, looking toxic or sick, or living far away without reliable transport (p193)'],
      links:[['#calc-croup', 'Westley score with doses'], ['#children--croup', 'The department\'s croup notes']], gap:pdsrc('p193 and p194')},
    crmo:{end:'admit', title:'Moderate croup (3 to 7): admit', items:[
        'Dexamethasone 0.3 to 0.6 mg/kg once, by mouth or injection (a footnote still advises 0.6 mg/kg), and/or nebulised budesonide 2 mg, then 1 mg every 12 hours',
        'No better, or worse: nebulised adrenaline 1:1000, 0.5 ml/kg, at most 5 ml',
        'Antibiotics only if a bacterial infection on top is strongly suspected or the child is very ill; IV fluids only if the child cannot drink (p193)'],
      links:[['#calc-croup', 'Westley score with doses'], ['#children--pat', 'Where to send a child']], gap:pdsrc('p193 and p194')},
    crse:{end:'admit', title:'Severe croup (8 to 11)', items:[
        'All of these: nebulised adrenaline 1:1000, 0.5 ml/kg, at most 5 ml; dexamethasone 0.6 mg/kg by injection; nebulised budesonide 2 mg, then 1 mg every 12 hours; oxygen',
        'No better, or worse: the emergency physician, paediatrician, ORL surgeon and anaesthetist at once, and intubation in the operating theatre or ICU with a tracheostomy on standby'],
      links:[['#calc-croup', 'Westley score with doses'], ['#gz-rules--uphow', 'Uptriage: who to tell']], gap:pdsrc('p194')},
    crif:{end:'admit', title:'Croup over 12: impending respiratory failure', items:[
        'The emergency physician, paediatrician, ORL surgeon and anaesthetist at once; intubation in the operating theatre or ICU with a tracheostomy on standby',
        'While that is prepared: nebulised adrenaline 1:1000, 0.5 ml/kg, at most 5 ml; dexamethasone 0.6 mg/kg by injection; nebulised budesonide 2 mg, then 1 mg every 12 hours; high-flow oxygen 15 L/min'],
      links:[['#calc-croup', 'Westley score with doses'], ['#code-blue', 'Code Blue']], gap:pdsrc('p193 and p194') + ' The bands stop at 11 and start again above 12: a total of 12 itself is not printed.'},

    /* ---- Bronchiolitis ---- */
    bronch:{calc:'bronch', check:'any', q:'Bronchiolitis: any reason for hospital?', hint:'Under 2 years, most often in the first year: a runny nose, low-grade fever and cough, then fast breathing, recession and wheeze. A clinical diagnosis (p188).', items:[
        'Under 3 months old', 'Looks toxic', 'Moderate or severe chest recession', 'Grunting', 'Central cyanosis', 'Not feeding adequately', 'Apnoea', 'SpO2 under 95%', 'High risk: under 12 weeks, born premature, heart or lung disease, immunodeficiency or a neuromuscular disorder'],
      opts:[['Yes, any', 'bradm'], ['None of these', 'brhome']]},
    bradm:{end:'admit', title:'Bronchiolitis: hospital management', items:[
        'SpO2 on arrival, kept at 94 to 98% with oxygen if needed (p189)',
        'Watch for exhaustion, repeated apnoea, and an SpO2 that will not hold on oxygen: impending respiratory failure (p189)',
        'No routine blood count, bacterial tests or chest X-ray. Consider a film for severe distress, unusual features, heart or chronic lung disease, or intensive care; a capillary gas for severe, worsening distress (p189)',
        'Think of pneumonia with a fever over 39°C, crackles that stay in one place, or severe distress (p189)'],
      links:[['#calc-bronch', 'Bronchiolitis check'], ['#children--pat', 'Where to send a child']], gap:pdsrc('p188 and p189')},
    brhome:{end:'discharge', title:'Bronchiolitis: home management', items:[
        'Home fits only when every line of the table is met: 3 months or older, not toxic, mild recession at most, no grunting, cyanosis or apnoea, feeding well, SpO2 95% or more, and not high risk (p188)',
        'Wheeze and crackles alone do not decide it: both columns have them (p188)',
        'A baby under 6 weeks may have apnoea with no other sign (p188)',
        'Wheeze that keeps coming back, wheeze without crackles, or a personal or family history of atopy: think of viral wheeze or asthma (p189)'],
      links:[['#calc-bronch', 'Bronchiolitis check']], gap:pdsrc('p188 and p189')},

    /* ---- Pneumonia ---- */
    ppneu:{calc:'ppneu', check:'any', q:'Child\'s pneumonia: any feature of severe disease?', hint:'Fast breathing is over 60 a minute under 2 months, over 50 at 2 to 12 months, and over 40 from 12 months to 5 years (p195).', items:[
        'Fast breathing for age, or a rate that is dropping as the child tires, with moderate to severe respiratory distress', 'Altered mental state, more irritable or lethargic', 'Cyanosis or severe hypoxaemia', 'Marked tachycardia or bradycardia, with or without poor perfusion', 'Cannot drink or feed', 'Marked use of accessory muscles', 'Empyema'],
      opts:[['Yes, any', 'ppsev'], ['None of these', 'ppq']]},
    ppq:{check:'any', q:'Any other reason to admit?', hint:'The protocol\'s guide for admission (p197).', items:[
        'Aged 3 months or under, whatever the severity', 'Fever over 38.5°C, refusing feeds and vomiting', 'Fast breathing, with or without cyanosis', 'Signs of illness beyond the chest', 'Antibiotics already taken and failed', 'Recurrent pneumonia', 'Persistent pneumonia', 'A severe underlying disorder, such as immunodeficiency'],
      opts:[['Yes, any', 'ppadm'], ['None of these', 'pphome']]},
    ppsev:{end:'admit', title:'Consider severe pneumonia', items:[
        'Pneumonia with one or more of these features should be considered severe (p195)',
        'Blood culture in severe pneumonia, or after a poor response to the first antibiotic (p196)',
        'Pulse oximetry: a good guide to severity (p196)',
        'Antibiotic: by the National Antimicrobial Guideline and the child\'s age'],
      links:[['#calc-ppneu', 'Pneumonia check'], ['#gz-rules--uphow', 'Uptriage: who to tell']], gap:pdsrc('p195 and p196')},
    ppadm:{end:'admit', title:'Child\'s pneumonia: a reason to admit', items:[
        'The protocol lists it as a sign of severity to guide admission (p197)', 'Influenza found: consider oral oseltamivir for 5 days (p197)'],
      links:[['#calc-ppneu', 'Pneumonia check'], ['#children--pat', 'Where to send a child']], gap:pdsrc('p197')},
    pphome:{end:'discharge', title:'Mild pneumonia: can be treated at home', items:[
        'Mild community-acquired pneumonia can be treated at home (p197)', 'A chest film is not always needed when it is mild (p196)', 'CRP is not a routine test in every pneumonia (p196)', 'Antibiotic: by the National Antimicrobial Guideline and the child\'s age'],
      links:[['#calc-ppneu', 'Pneumonia check']], gap:pdsrc('p196 and p197')},

    /* ---- Gastroenteritis ---- */
    dehy:{calc:'pdehy', q:'Child\'s dehydration: which column has two or more signs?', hint:'Look for shock first: a fast heart rate, weak pulses, capillary refill over 2 seconds, cold hands and feet, or a depressed mental state. Any child in shock goes straight to Plan C (p72).', info:[
        'Severe, over 10%: lethargic or unconscious; sunken eyes; cannot drink or drinks poorly; the skin pinch goes back very slowly, over 2 seconds (p72)',
        'Moderate, 5 to 10%: restless or irritable; sunken eyes; thirsty, drinks eagerly; the skin pinch goes back slowly (p72)',
        'The most useful signs: a prolonged capillary refill, less skin turgor and an abnormal breathing pattern (MPA 2026, p21)',
        'Admit whatever the signs (p77): ORS has failed; vomiting without diarrhoea; under 6 months; bilious vomiting; past bowel surgery or a complex history; pallor, irritability or altered behaviour; an abnormal abdomen; or no safe care or way back from home. The threshold is lower in an obese or undernourished child, whose dehydration is easy to underestimate'],
      opts:[['Shock, or two or more severe signs', 'planc'], ['Two or more moderate signs', 'planb'], ['Fewer than two', 'plana']]},
    plana:{end:'discharge', title:'Plan A: treat the diarrhoea at home (under 5%)', items:[
        'ORS 10 ml/kg after each loose stool, on top of usual drinks; without a weight, 50 to 100 ml up to 2 years and 100 to 200 ml from 2 years (p73)',
        'Give 8 sachets of ORS and show how to mix it, in small sips from a cup or spoon (p73)',
        'If the child vomits, wait 10 minutes, then go on more slowly (p73)',
        'Keep feeding: breastfeed often, usual formula and usual food, but little that is high in sugar (p73)',
        'Not suitable for rehydration: cola, apple juice, young coconut water, chicken broth, tea, and isotonic drinks such as 100 Plus (MPA 2026, p30)',
        'Come back if the child cannot drink or drinks poorly, gets sicker, has a fever or has blood in the stool (p73)',
        'Back to childcare or school 48 hours after the last diarrhoea or vomiting (MPA 2026, p44)'],
      links:[['#calc-pdehy', 'Dehydration check with volumes'], ['#children--dehyd', 'The department\'s SOAP check']], gap:pdsrc('p72 and p73', PD_MPA + ', p30 and p44')},
    planb:{end:'observe', title:'Plan B: ORS over 4 hours (5 to 10%)', items:[
        'ORS about 75 ml/kg over 4 hours (p74); the 2026 guideline gives 50 to 100 ml/kg over 4 hours (MPA 2026, p27)',
        'By weight: under 6 kg 200 to 400 ml; 6 to 10 kg 400 to 700 ml; 10 to 12 kg 700 to 900 ml; 12 to 19 kg 900 to 1,400 ml (p74)',
        'Small sips, often; if the child vomits, wait 10 minutes, then go on more slowly (p74)',
        'At 4 hours assess again, choose Plan A, B or C, and start feeding; watch for at least 6 hours after rehydration if you can (p74)',
        'Cannot take ORS by mouth: a nasogastric tube before a drip, 40 to 50 ml/kg over 3 to 6 hours or a 24-hour regimen (p77)',
        'Vomiting that will not stop, from 6 months of age: one oral dose of ondansetron may be considered, 0.15 mg/kg; or 2 mg at 8 to 15 kg, 4 mg at 15 to 30 kg, 6 to 8 mg over 30 kg (MPA 2026, p34)',
        'Not domperidone, metoclopramide or dimenhydrinate (MPA 2026, p34)'],
      links:[['#calc-pdehy', 'Dehydration check with volumes'], ['#children--pat', 'Where to send a child']], gap:pdsrc('p74 and p77', PD_MPA + ', p27 and p34')},
    planc:{end:'admit', title:'Plan C: shock or severe dehydration (over 10%)', items:[
        'Airway, breathing, circulation and oxygen; IV or IO access at once; ORS by mouth meanwhile if the child can drink (p75)',
        'Shock: 10 ml/kg of 0.9% saline or Hartmann\'s as a rapid bolus, repeated as needed; review after each and stop if fluid overload is suspected (p75)',
        'Electrolytes, urea, creatinine and glucose for every child on IV fluid (p75)',
        'Then the deficit, weight in kg × % dehydrated × 10 ml, as an isotonic fluid over 12 to 24 hours, with maintenance and ongoing losses (p75)',
        'Sodium 150 or more: correct over 48 to 72 hours, by 0.5 mmol/L an hour at most (p75)',
        'No access: ORS 20 ml/kg an hour for 6 hours by mouth or tube while the child is sent to the nearest centre that can get it (p76)',
        'Go more carefully under 6 months, with heart or kidney disease, severe anaemia or malnutrition, or a very abnormal sodium (p76)'],
      links:[['#calc-pdehy', 'Dehydration check with volumes'], ['#calc-pfluid', 'Fluids by weight'], ['#gz-rules--uphow', 'Uptriage: who to tell']], gap:pdsrc('p75 and p76')},

    /* ---- Fluids ---- */
    fluid:{end:'neutral', title:'Fluids for a child', items:[
        'Maintenance (Holliday-Segar): 100 ml/kg a day for the first 10 kg, 50 ml/kg for the second 10 kg, 20 ml/kg for every kg after that. A child of 29 kg needs 1,680 ml a day, 70 ml an hour (p63)',
        'Use the ideal weight in an obese child (p63); at most 2.5 L a day for a male and 2 L for a female (p64)',
        'Start with an isotonic fluid, sodium 131 to 154 mmol/L; electrolytes and glucose at the start and at 24 hours (p64)',
        'At risk of holding water from excess antidiuretic hormone: consider 50 to 80% of maintenance (p64)',
        'Deficit: weight in kg × % dehydrated × 10 ml. A 10 kg child who is 5% dry is short of 500 ml, 21 ml an hour over 24 hours (p65)',
        'Shock: 10 to 20 ml/kg over 10 to 20 minutes, looking for fluid overload after each; 5 ml/kg in some, such as heart disease; over 30 minutes to 1 hour in diabetic ketoacidosis and dengue shock (p62). In gastroenteritis (p75) and sepsis (p80), 10 ml/kg',
        'No hypotonic or glucose-containing fluid as a bolus, and no starch (p62)',
        'Low sugar: 2 to 3 ml/kg of 10% dextrose, then 5 to 10% dextrose as the maintenance fluid (p62)'],
      links:[['#calc-pfluid', 'Fluids by weight'], ['#calc-pdehy', 'Dehydration check']], gap:pdsrc('p62 to p65, p75 and p80')},

    /* ---- Febrile seizure ---- */
    feb:{calc:'pfeb', check:'any', q:'Febrile seizure: any complex feature?', hint:'A seizure with a fever between 6 months and 5 years of age, with no sign of disease in the brain or a metabolic upset (p278). Still fitting? Go to the drug doses.', items:[
        'Lasted over 15 minutes', 'Focal features', 'More than one seizure in this illness', 'A deficit left behind afterwards, such as Todd\'s paralysis'],
      opts:[['Yes, any: complex', 'febc'], ['None: simple', 'febs']]},
    febs:{end:'neutral', title:'Simple febrile seizure', items:[
        'Under 15 minutes, generalised, and not repeated in this illness (p278)',
        'Not every child needs admission. The main reasons: to exclude an infection in the brain, fear of another seizure, to find and treat the cause of the fever, and worried parents, above all those who live far away (p278)',
        'Lumbar puncture must be done, unless contraindicated, for any sign of a brain infection, or a child who stays lethargic and does not interact fully. Consider it under 12 months, above all without Hib and pneumococcal vaccines, and after antibiotics (p278)',
        'Paracetamol 15 mg/kg every 6 hours is for comfort: it does not lower the risk of another seizure (p278)',
        'Teach the parents first aid for a seizure, and that the outlook is good (p278)',
        'Another one: under 15% with no risk factor, over 30% with 2 or more, over 60% with 3 or more. The factors: febrile seizures in the family, under 18 months, a fever under 40°C at the first seizure, and under 1 hour from fever to seizure (p279)'],
      links:[['#calc-pfeb', 'Febrile seizure check'], ['#paeds-scores--pcmf', 'Paracetamol by weight']], gap:pdsrc('p278 and p279') + ' It prints no figure for one risk factor.'},
    febc:{end:'neutral', title:'Complex febrile seizure', items:[
        'Over 15 minutes, focal, repeated in the illness, or a deficit left behind (p278)',
        'Lumbar puncture must be done, unless contraindicated, for any sign of a brain infection, or a child who stays lethargic and does not interact fully. Consider it under 12 months and after antibiotics (p278)',
        'An EEG is not needed, even after several or complex seizures (p278)',
        'High risk of another, or febrile status epilepticus: the parents get rectal diazepam 0.5 mg/kg, for a seizure that lasts over 5 minutes (p278)',
        'Later epilepsy is more likely after a complex seizure, with epilepsy in the family, or with a neurodevelopmental abnormality (p279)'],
      links:[['#calc-pfeb', 'Febrile seizure check'], ['#calc-pfit', 'Seizure drug doses']], gap:pdsrc('p278 and p279')},

    /* ---- Seizure over 5 minutes ---- */
    fit1:{calc:'pfit', step:'Fitting for 5 minutes: the first drug', items:[
        'Airway, breathing, circulation, high-flow oxygen; IV access and bloods, above all glucose and electrolytes',
        'The child\'s own emergency plan comes first, and doses given before hospital count',
        'With IV access: midazolam 0.2 mg/kg, at most 10 mg; or diazepam 0.15 to 0.2 mg/kg, at most 5 mg in an infant and 10 mg in a child; each at 2 mg a minute (p277)',
        'No IV access: rectal diazepam 0.5 mg/kg under 5 years, 0.3 mg/kg at 6 to 11 years, 0.2 mg/kg over 12 years, at most 10 mg',
        'Or midazolam, at most 10 mg: buccal 0.2 to 0.5 mg/kg, intranasal 0.2 mg/kg, or intramuscular 0.2 mg/kg (5 mg at 13 to 40 kg, 10 mg over 40 kg)',
        'Check again 5 minutes after the first dose: still fitting, go on', pdsrc('p276 and p277')], next:'fit2'},
    fit2:{step:'Still fitting 5 minutes after the first dose', items:[
        'Check airway, breathing and circulation, then give a second benzodiazepine dose: 2 doses at most, counting any before hospital',
        'Get the second-line drug ready now', 'Check again 5 minutes after the second dose: still fitting, go on', pdsrc('p276')], next:'fit3'},
    fit3:{calc:'pfit', step:'Still fitting 5 minutes after the second dose (10 to 30 minutes)', items:[
        'Any one of: levetiracetam 40 mg/kg over 5 to 10 minutes, no maximum printed; phenytoin 20 mg/kg over 20 to 30 minutes on a cardiac monitor, at most 1.25 g; phenobarbitone 20 mg/kg over 20 to 30 minutes, at most 1 g; sodium valproate 20 mg/kg over 5 to 10 minutes, at most 1.25 g; or midazolam 0.2 mg/kg, at most 10 mg, at 2 mg a minute, then an infusion of 1 to 5 micrograms/kg a minute (p276), or 3 to 5 and at most 15 (p277)',
        'After 2 doses of a benzodiazepine, change quickly to a drug that is not one (p276)',
        'The two pages differ on speed. Levetiracetam: over 5 to 10 minutes, or 10. Phenobarbitone: over 20 to 30 minutes, or at 25 to 50 mg a minute. Valproate: over 5 to 10 minutes (p276), or 1 to 5 minutes at 20 to 50 mg a minute (p277), a rate that takes much longer than that in all but a small child: ask the paediatric team how fast',
        'Phenytoin goes in 0.9% saline, 10 mg/ml at most (p277)',
        'Already on phenytoin: use another one, unless the child\'s plan says otherwise',
        'Prepare for intubation: past 30 minutes it is likely', pdsrc('p276 and p277')], next:'fit4'},
    fit4:{end:'admit', title:'Still fitting at 30 minutes: refractory status epilepticus', items:[
        'Another second-line drug, then a coma induced with an anaesthetic infusion; in children, midazolam', 'Critical care with EEG monitoring', 'Consult the paediatric neurologist and tell PICU'],
      links:[['#calc-pfit', 'Seizure drug doses'], ['#code-blue', 'Code Blue']], gap:pdsrc('p276 and p277') + ' The two pages differ on speeds and on the midazolam infusion: the step before this lists them.'},

    /* ---- Child GCS ---- */
    pgcs:{end:'neutral', title:'Glasgow Coma Scale for infants and children', items:[
        ...PD_GCS.flatMap(([h, rows]) => [h + ', infant: ' + rows.map(([n, a]) => n + ' ' + a.toLowerCase()).join('; '), h + ', child: ' + rows.map(([n, , b]) => n + ' ' + b.toLowerCase()).join('; ')]),
        'A GCS under 8, or falling, is one of the signs of raised pressure in the brain, with unequal or fixed pupils, an abnormal doll\'s eye reflex, abnormal posturing and abnormal breathing: two of them make it likely, and so does papilloedema'],
      links:[['#calc-pgcs', 'Child\'s GCS calculator'], ['#calc-gcs', 'The adult GCS']], gap:pdsrc('p298')},

    /* ---- PECARN ---- */
    pecarn:{q:'Child\'s head injury, GCS 14 or 15: how old?', hint:'The PECARN rule finds children at very low risk of a clinically important brain injury, who can do without a CT. For children under 18 seen within 24 hours of the injury (Kuppermann 2009).', opts:[['Under 2 years', 'pecu'], ['2 years and over', 'peco']]},
    pecu:{calc:'pecarn', check:'any', q:'Under 2 years: any of these six?', hint:'Severe mechanism (Lorton 2016): a motor vehicle crash with the patient ejected, another passenger killed or a rollover; on foot or on a bicycle without a helmet and struck by a motor vehicle; a fall of more than 0.9 m; or a high-impact object to the head.', items:[
        'GCS 14, or altered mental status', 'A palpable skull fracture', 'A scalp haematoma that is not frontal', 'Loss of consciousness for 5 seconds or more', 'A severe mechanism of injury', 'Not acting normally, the parent says'],
      opts:[['Yes, any', 'pecy'], ['None of the six', 'pecn']]},
    peco:{calc:'pecarn', check:'any', q:'2 years and over: any of these six?', hint:'Severe mechanism (Lorton 2016): as for a younger child, but a fall of more than 1.5 m.', items:[
        'GCS 14, or altered mental status', 'Signs of a basilar skull fracture', 'Any loss of consciousness', 'Vomiting', 'A severe mechanism of injury', 'A severe headache'],
      opts:[['Yes, any', 'pecy'], ['None of the six', 'pecn']]},
    pecn:{end:'neutral', title:'None of the six: very low risk', items:[
        'CT can routinely be avoided in this group (Kuppermann 2009)',
        'In the validation children with none of the six, a clinically important brain injury was missed in none of 1,176 under 2 years and 2 of 3,800 aged 2 and over; none needed neurosurgery',
        'In the French validation these children went home, and the parents had written advice to watch them for 48 hours (Lorton 2016)'],
      links:[['#calc-pecarn', 'PECARN calculator'], ['#children--pat', 'Where to send a child']], gap:'Sources: Kuppermann N et al., Lancet 2009;374:1160-70 (abstract); Lorton F et al., Scand J Trauma Resusc Emerg Med 2016;24:98 (CC BY). Read 26 Dec 2026. The head injury CPG 2015 is for adults.'},
    pecy:{end:'neutral', title:'One or more of the six: not very low risk', items:[
        'High risk: altered mental status (GCS 14), or a sign of a skull fracture. In the French validation these children had a CT (Lorton 2016)',
        'Intermediate risk: any of the other findings. They were watched in hospital, with a CT for several findings, for symptoms that got worse, or under 3 months old (Lorton 2016)',
        'The rule finds who can do without a CT. A finding does not by itself mean a CT: in that study 458 of 1,499 children were at intermediate or high risk, and 76 had one (Lorton 2016)'],
      links:[['#calc-pecarn', 'PECARN calculator'], ['#children--pat', 'Where to send a child']], gap:'Sources: Kuppermann N et al., Lancet 2009;374:1160-70 (abstract); Lorton F et al., Scand J Trauma Resusc Emerg Med 2016;24:98 (CC BY). Read 26 Dec 2026. Who decides on the CT, and where it is done, is not in the papers.'},

    /* ---- Sepsis ---- */
    psep:{calc:'psepsis', check:'score', q:'Child with a suspected or proven infection: how many of these?', hint:'Two or more: treat as sepsis or septic shock (p80).', items:[
        ['Core temperature under 36.0 or over 38.5°C (over 38.0 if immunocompromised)', 1], ['White cell count high or low for age', 1], ['A heart rate or breathing rate too fast for the situation', 1], ['Altered mental state: irritable, lethargic or floppy', 1], ['Poor peripheral perfusion or a prolonged capillary refill', 1]],
      suggest:s => s >= 2 ? 0 : 1, opts:[['Two or more', 'psepy'], ['Fewer than two', 'psepn']]},
    psepy:{end:'admit', title:'Treat as sepsis or septic shock', items:[
        'IV or IO access, blood culture, a blood gas and lactate, and empirical IV antibiotics early: within 1 hour of diagnosis in septic shock, and never held up for the culture (p80)',
        'No fluid bolus without signs of shock (p80)',
        'Septic shock: 10 ml/kg boluses of a balanced crystalloid, or 0.9% saline, assessing the child after each (p80)',
        'Inotropes if shock persists after 40 ml/kg, or sooner with signs of overload; a peripheral line is safe to start them (p80)',
        'A low blood pressure comes late: shock can be there without it (p80)'],
      links:[['#gz-rules--sepsis', 'Sepsis in the Green Zone: uptriage'], ['#calc-psepsis', 'Child\'s sepsis check'], ['#calc-pfluid', 'Fluids by weight']], gap:pdsrc('p80')},
    psepn:{end:'neutral', title:'Fewer than two signs', items:[
        'Vital signs change, so assess the child again and often (p80)', 'Warm and cold shock are hard to tell apart in a child from the signs alone (p80)'],
      links:[['#calc-pews', 'PEWS+ score'], ['#calc-psepsis', 'Child\'s sepsis check']], gap:pdsrc('p80')},

    /* ---- Kawasaki ---- */
    kawa:{calc:'kawa', check:'score', q:'Fever for 5 days or more: how many of these five signs?', hint:'Kawasaki disease usually affects children under 5 (p247).', items:[
        ['Red eyes on both sides, without pus', 1], ['Mouth: a red throat, red or cracked lips, or a strawberry tongue', 1], ['Hands or feet: swollen or red, or peeling around the nails', 1], ['A rash, usually widespread and maculopapular', 1], ['A lymph node in the neck over 1.5 cm', 1]],
      suggest:s => s >= 4 ? 0 : 1, opts:[['Four or five', 'kawy'], ['Fewer than four', 'kawn']]},
    kawy:{end:'refer', title:'Meets the criteria for Kawasaki disease', items:[
        'Fever for 5 days or more with at least 4 of the 5 signs (p247)',
        'Refer Paediatrics: IV immunoglobulin 2 g/kg works best early, preferably within 10 days of the start of the illness (p249)',
        'The danger is a coronary artery aneurysm: 20 to 25% untreated, 1 to 2% with immunoglobulin (p248)',
        'Full blood count, ESR, CRP, liver function, urine and an ECG (p248); an echocardiogram at diagnosis (p249)'],
      links:[['#calc-kawa', 'Kawasaki criteria'], ['#children--pat', 'Where to send a child']], gap:pdsrc('p247 to p249')},
    kawn:{end:'neutral', title:'Fewer than four signs: it can still be Kawasaki disease', items:[
        'Incomplete Kawasaki disease has suggestive features and fewer than 4 signs, often under 12 months. Think of it in a young infant with a long, unexplained fever and raised inflammatory markers (p248)',
        'Keep a low threshold for an echocardiogram (p248): a coronary artery abnormality makes the diagnosis with fewer than 4 signs (p247)',
        'Other pointers: irritability, a red or hard BCG scar, pus cells in sterile urine, diarrhoea, vomiting or abdominal pain, and joint pain (p247)'],
      links:[['#calc-kawa', 'Kawasaki criteria'], ['#children--pat', 'Where to send a child']], gap:pdsrc('p247 and p248')},

    /* ---- Kocher ---- */
    kocher:{calc:'kocher', check:'score', q:'Acutely irritable hip: how many of these four?', hint:'Kocher\'s four predictors tell septic arthritis from transient synovitis of the hip in a child (Kocher 1999, 2004).', items:[
        ['A history of fever', 1], ['Cannot bear weight', 1], ['ESR 40 mm/hour or more', 1], ['White cell count over 12.0 × 10⁹/L', 1]],
      suggest:s => s >= 2 ? 1 : 0, opts:[['None or one', 'kocl'], ['Two, three or four', 'koch']]},
    kocl:{end:'neutral', title:'None or one of the four', items:[
        'Predicted probability of septic arthritis: under 0.2% with none, 3.0% with one (Kocher 1999)',
        'A low count does not exclude it: in new patients the rule did less well, with an area under the curve of 0.86 against 0.96 (Kocher 2004)',
        'An oral temperature over 38.5°C was the best single predictor, then CRP; a CRP over 20 mg/L was a strong one on its own (Caird 2006)'],
      links:[['#calc-kocher', 'Kocher criteria'], ['#xray-guide', 'Reading X-rays']], gap:'Sources: Kocher MS et al., J Bone Joint Surg Am 1999;81:1662-70 and 2004;86:1629-35; Caird MS et al., J Bone Joint Surg Am 2006;88:1251-7 (abstracts, read 26 Dec 2026). They do not say when a child may go home.'},
    koch:{end:'refer', title:'Two or more of the four: septic arthritis is a real possibility', items:[
        'Predicted probability of septic arthritis: 40.0% with two, 93.1% with three, 99.6% with four (Kocher 1999)',
        'In new patients the rule did less well, but still very well: an area under the curve of 0.86 against 0.96 (Kocher 2004)',
        'The papers settled it by the fluid from the joint: its white cell count and culture, with a blood culture'],
      links:[['#calc-kocher', 'Kocher criteria'], ['#referral-rules--ortho', 'Orthopaedic referral']], gap:'Sources: Kocher MS et al., J Bone Joint Surg Am 1999;81:1662-70 and 2004;86:1629-35 (abstracts, read 26 Dec 2026). The papers give no referral route.'},

    /* ---- Pain ---- */
    alder:{end:'neutral', title:'The Alder Hey triage pain score', items:[
        ...PD_ALDER.map(([h, a, b, c]) => h + ': 0 ' + a.charAt(0).toLowerCase() + a.slice(1) + '; 1 ' + b.charAt(0).toLowerCase() + b.slice(1) + '; 2 ' + c.charAt(0).toLowerCase() + c.slice(1)),
        'The five add up to 0 to 10; score again to guide more pain relief',
        'Over 3 years the child can choose a face; over 8 years, a number from 0 to 10'],
      links:[['#calc-alder', 'Alder Hey calculator'], ['#calc-pain', 'FLACC, PAINAD and CPOT'], ['#mts-2022--child', 'What the score means at triage']], gap:pdsrc('p740') + ' It prints no band that says which score needs which drug.'},

    /* ---- Anaphylaxis ---- */
    anaph:{end:'neutral', title:'Anaphylaxis in a child: doses', items:[
        'Call for help, remove the allergen, oxygen, and IM adrenaline (p739)',
        'Adrenaline IM 10 micrograms/kg: 0.01 ml/kg of 1:1000 in an older child, or 0.1 ml/kg of 1:10,000 in an infant or young child; repeat after 5 minutes if no better (p738)',
        'By age, as printed for pre-hospital staff: up to 6 years 150 micrograms (0.15 ml of 1:1000), 6 to 12 years 300 micrograms (0.3 ml), over 12 years 500 micrograms (0.5 ml) (p738)',
        'Crystalloid 20 ml/kg (p738)',
        'Hydrocortisone IM or slow IV: under 6 months 25 mg, 6 months to 6 years 50 mg, 6 to 12 years 100 mg, over 12 years 200 mg (p738)',
        'Stridor: nebulised adrenaline, every 10 minutes as needed. Wheeze: nebulised salbutamol (p739)',
        'No answer to adrenaline in a child on a beta-blocker: glucagon 20 to 30 micrograms/kg, at most 1 mg, over 5 minutes, then an infusion at 5 to 15 micrograms/min (p738)',
        'Adrenaline infusion: start at 0.1 microgram/kg/min, up to 5 (p738)',
        'Watch for 6 to 24 hours by severity: the reaction can come back as the adrenaline wears off (p738)'],
      links:[['#calc-panaph', 'Child\'s anaphylaxis doses'], ['#anaphylaxis', 'The ebook\'s anaphylaxis pathway'], ['#gz-rules--uphow', 'Uptriage: who to tell']], gap:pdsrc('p738 and p739') + ' The ebook\'s table gives no child doses.'},

    /* ---- Paracetamol overdose ---- */
    pcmod:{calc:'ppod', q:'Child\'s paracetamol overdose: how long since a single dose?', hint:'A single dose over 150 mg/kg can be toxic, and an unknown dose is treated the same way (p696). Under 2 years is a risk factor of its own (p697).', info:[
        'N-acetylcysteine (NAC), IV: 200 mg/kg over 4 hours, then 100 mg/kg over 16 hours or more, in 5% dextrose (p700)',
        'Volumes: 40 kg and over, 500 ml then 1,000 ml; 20 to under 40 kg, 250 ml then 500 ml; under 20 kg, 7 ml/kg then 14 ml/kg (p700)',
        'A level over 300 micrograms/ml after a single dose, or more than 30 g taken: talk to a toxicologist (p697)'],
      opts:[['Under 4 hours', 'pod4'], ['4 to 8 hours', 'pod48'], ['Over 8 hours, or symptoms', 'pod8'], ['Repeated doses, or the time is not known', 'podr']]},
    pod4:{end:'observe', title:'Under 4 hours: take the level at 4 hours', items:[
        'Paracetamol level at 4 hours, plotted on the Rumack-Matthew nomogram; treat if indicated (p696)',
        'Repeat the level 4 hours after the first: some cross the treatment line late, above all after extended-release tablets (p697)',
        'AST, liver function and a coagulation profile when the child arrives (p697)'],
      links:[['#calc-ppod', 'Child\'s overdose calculator'], ['#paracetamol-overdose', 'The ebook\'s overdose pathway']], gap:pdsrc('p696 and p697')},
    pod48:{end:'admit', title:'4 to 8 hours: level now, and start NAC on the history', items:[
        'Paracetamol level now; start NAC on the history alone (p696)', 'Plot the level on the nomogram, and carry on with NAC if indicated (p696)', 'Repeat the level 4 hours after the first (p697)'],
      links:[['#calc-ppod', 'NAC by weight'], ['#paracetamol-overdose', 'The ebook\'s overdose pathway']], gap:pdsrc('p696 and p697')},
    pod8:{end:'admit', title:'Over 8 hours, or symptoms: start NAC now', items:[
        'Level, AST and liver function now, and start NAC without waiting (p696)',
        'Level above the treatment line: carry on. Below it with a normal AST: stop. Below it with a raised AST: ask for advice (p696)',
        'Over 24 hours and well: level, AST and liver function. Start NAC if the AST is raised, or if the level is over 10 mg/dl as the chart prints it (p696); the text uses 10 micrograms/ml, ten times lower (p697)',
        'A normal AST early does not rule out liver damage, which usually shows after 24 hours (p697)'],
      links:[['#calc-ppod', 'NAC by weight'], ['#paracetamol-overdose', 'The ebook\'s overdose pathway']], gap:pdsrc('p696 and p697') + ' Which of the two levels is meant is under Still to confirm.'},
    podr:{end:'admit', title:'Repeated doses or an unknown time: the nomogram does not apply', items:[
        'Think of it after over 200 mg/kg a day for 24 hours, over 150 mg/kg a day for 48 hours, or, under 6 years, over 100 mg/kg a day for 72 hours or more (p699)',
        'Level, AST and liver function at once (p699)',
        'Start NAC if the AST is raised, whatever the level, or if the level is over 10 micrograms/ml (p697, p699)'],
      links:[['#calc-ppod', 'NAC by weight'], ['#paracetamol-overdose', 'The ebook\'s overdose pathway']], gap:pdsrc('p697 and p699')},

    /* ---- High potassium ---- */
    hyperk:{end:'neutral', title:'High potassium in a child (over 5.5 mmol/L)', items:[
        'Stop potassium and any drug that raises it, put the child on a cardiac monitor, and repeat it on a venous sample to exclude a false high',
        'Unstable or symptomatic, an abnormal ECG, or over 7.0: discuss dialysis; IV calcium, nebulised salbutamol, insulin with glucose, IV bicarbonate, with or without resonium',
        'Stable with a normal ECG, over 6 and up to 7: nebulised salbutamol and insulin with glucose, with or without bicarbonate for acidosis and resonium',
        'Stable with a normal ECG, 5.5 to 6.0: consider salbutamol, bicarbonate for acidosis, and resonium',
        'Calcium 0.1 mmol/kg: calcium gluconate 10% 0.5 ml/kg, at most 20 ml, or calcium chloride 0.2 ml/kg, at most 10 ml; over 2 to 5 minutes if unstable, 15 to 20 minutes if stable, on a cardiac monitor',
        'Salbutamol 2.5 to 5 mg nebulised, repeated as needed',
        'Glucose 10% at 5 ml/kg an hour, or 20% at 2.5 ml/kg an hour; once the sugar is over 10 mmol/L and the potassium is not falling, add IV insulin 0.05 units/kg an hour, adjusted to the glucose',
        'Sodium bicarbonate 1 to 2 mmol/kg, over 5 minutes if severe, 30 minutes if mild to moderate; calcium resonium 0.3 to 0.6 g/kg (adult 15 to 30 g) every 6 hours by mouth or rectum'],
      links:[['#calc-phyperk', 'Doses by weight'], ['#electrolytes', 'High potassium in an adult']], gap:pdsrc('p70')}
  },
  tables:[
    {title:'Normal values (p2)', head:['Age', 'Guide weight (kg)', 'Breathing rate (/min)', 'Heart rate (/min)'], rows:PD_VITALS.map(r => r.map(String))},
    {title:'Asthma drug doses (p187)', head:['Drug', 'Route', 'Dose'], rows:[
      ['Salbutamol', 'MDI and spacer', '6 years and under 4 to 6 puffs; over 6 years 8 to 10 puffs; may be given every 20 minutes for 3 doses'],
      ['Salbutamol', 'Nebulised', '0.15 mg/kg; 5 years and under 2.5 mg; over 5 years 5 mg'],
      ['Salbutamol', 'IV', 'One bolus of 5 to 15 mcg/kg over 10 minutes, then 1 to 5 mcg/kg/min'],
      ['Terbutaline', 'Nebulised', '0.2 to 0.3 mg/kg a dose; or under 20 kg 2.5 mg, 20 kg and over 5 mg'],
      ['Terbutaline', 'SC', '5 to 10 mcg/kg a dose, at most 0.5 mg'],
      ['Ipratropium', 'Nebulised, with salbutamol', 'Under 6 years 125 to 250 mcg; 6 years and over 250 to 500 mcg; every 20 minutes for 3 doses in the first hour, can repeat in the second hour, then 6-hourly'],
      ['Ipratropium', 'MDI and spacer (20 mcg a puff)', 'Under 6 years 2 puffs, 6 to 12 years 4 to 8 puffs, 12 years and over 8 puffs, every 20 minutes for 3 doses'],
      ['Magnesium sulphate 50%', 'IV', '0.1 ml/kg (50 mg/kg) over 20 minutes; no maximum printed'],
      ['Prednisolone', 'Oral', '1 to 2 mg/kg/day for 3 to 7 days; most in a day: under 2 years 10 mg, 2 to 5 years 20 mg, 6 to 11 years 30 to 40 mg, 12 years and over 40 to 50 mg for 5 to 7 days'],
      ['Hydrocortisone', 'IV', '4 to 5 mg/kg a dose every 6 hours, at most 100 mg'],
      ['Methylprednisolone', 'IV', '1 mg/kg every 6 hours on day 1, every 12 hours on day 2, then every 24 hours'],
      ['Budesonide', 'Nebulised', '0.5 mg a dose for 3 doses in the first hour, at most 2 mg a day; it can be mixed with salbutamol and ipratropium'],
      ['Dexamethasone', 'Oral', '0.6 mg/kg a dose, at most 16 mg, once a day for 1 to 2 days'],
      ['Dexamethasone', 'IM', '0.3 to 0.6 mg/kg once, at most 15 mg']]}
  ],
  notes:[
    {l:'Where sources differ', notes:[
      {h:'Croup steroid', src:PD5 + ', p187 and p194; Paediatrics 101 notes', items:['For croup the protocol prints no maximum for dexamethasone or prednisolone (p194). In asthma its most is dexamethasone 16 mg by mouth or 15 mg by IM injection, and prednisolone 10 to 50 mg a day by age (p187)', 'Mild croup: the protocol gives dexamethasone 0.15 mg/kg; the department\'s teaching notes give 0.3 to 0.6 mg/kg and name no severity']},
      {h:'Asthma', src:PD5 + ', p187; the department\'s paediatric asthma posters', items:[
        'Prednisolone: 1 to 2 mg/kg/day for 3 to 7 days, or 5 to 7 from 12 years, with a most by age (protocol); 1 mg/kg/day for 3 days, at most 30 to 40 mg (poster)',
        'Ipratropium by MDI in a severe attack: 2 puffs under 6 years, 4 to 8 at 6 to 12 and 8 from 12 (protocol); 4 puffs under 6 and 8 puffs over 6 (poster)',
        'Magnesium by vein: 50 mg/kg over 20 minutes, no maximum printed (protocol, p187); 2.47 g over 20 minutes once, one ampoule made up to 20 ml with 0.9% saline (' + EDDG_T + ', p117 and p119); in adults, a single 2 g over 20 minutes (asthma in adults CPG, p41)']},
      {h:'Levetiracetam in status epilepticus', src:PD5 + ', p276 and p277; ' + EDDG_T + ', p113', items:['40 mg/kg over 5 to 10 minutes, no maximum printed (protocol); 1,000 to 3,000 mg, or 40 to 60 mg/kg with at most 4,500 mg in one dose, by pump over 15 minutes unless Neurology asks for faster; marked for Neuromedical and Neurosurgical only (ED dosing guide, p113)']},
      {h:'Bicarbonate for a high potassium', src:PD5 + ', p70; ' + EDDG_T + ', p197', items:['1 to 2 mmol/kg over 5 minutes if severe, 30 minutes if mild to moderate, no maximum printed (protocol); 150 mEq in 1 L of 5% dextrose over 2 to 4 hours with metabolic acidosis, and 50 mEq (50 ml of 8.4%) over 5 minutes in cardiac arrest (ED dosing guide, p197)']},
      {h:'Diarrhoea and vomiting', src:PD5 + ', p74; ' + PD_MPA + ', p27 and p34', items:[
        'ORS for moderate dehydration: 75 ml/kg (protocol) or 50 to 100 ml/kg (2026 guideline), both over 4 hours',
        'One oral dose of ondansetron may be considered (2026 guideline, p34); the protocol advises against antiemetics, as possibly harmful (p79)']},
      {h:'Low blood pressure', src:PD5 + ', p2 and p85', items:['The 5th centile systolic is 65 + 2 × age on p2 and 70 + 2 × age on p85: a 5-year-old, 75 or 80 mmHg']},
      {h:'NAC in a small child', src:PD5 + ', p700; HKL NAC circular, 10 Jan 2022', items:['The mg/kg are the same. The hospital\'s two-bag regimen under 40 kg uses 250 ml then 500 ml; the protocol gives a child under 20 kg 7 ml/kg then 14 ml/kg (a 10 kg child: 70 ml then 140 ml)']}]},
    {l:'Sources', notes:[
      {h:'Paediatric Protocols and the 2026 diarrhoea guideline', src:'Read on their pages, 26 Dec 2026', refs:[
        [PD5 + '. Facts in the guide\'s own words; no page or table is reproduced.', 'https://mpaeds.my/paediatric-protocols-for-malaysian-hospital-5th-edition/'],
        [PD_MPA + ', with MySPGHAN and the College of Paediatrics. Facts only: it may not be reproduced without its authors\' permission.', 'https://mpaeds.my/wp-content/uploads/2026/06/guideline-on-the-management-of-acute-diarrhoea-in-children-2026-1.pdf']]},
      {h:'Scores from their own papers', src:'Abstracts, and one open-access paper', refs:[
        ['Kuppermann N, Holmes JF, Dayan PS, et al. Children at very low risk of clinically-important brain injuries after head trauma. Lancet 2009;374:1160-70.', 'https://pubmed.ncbi.nlm.nih.gov/19758692/'],
        ['Lorton F, Poullaouec C, Legallais E, et al. Validation of the PECARN rule for children with minor head trauma. Scand J Trauma Resusc Emerg Med 2016;24:98 (CC BY).', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4973103/'],
        ['Kocher MS, Zurakowski D, Kasser JR. Septic arthritis and transient synovitis of the hip in children. J Bone Joint Surg Am 1999;81:1662-70.', 'https://pubmed.ncbi.nlm.nih.gov/10608376/'],
        ['Kocher MS, Mandiga R, Zurakowski D, et al. Validation of the rule. J Bone Joint Surg Am 2004;86:1629-35.', 'https://pubmed.ncbi.nlm.nih.gov/15292409/'],
        ['Caird MS, Flynn JM, Leung YL, et al. Factors distinguishing septic arthritis from transient synovitis of the hip. J Bone Joint Surg Am 2006;88:1251-7.', 'https://pubmed.ncbi.nlm.nih.gov/16757758/']]}]}],
  notesFoot:'In the guide\'s own words, each step with its page. Not a department protocol: the department\'s posters and notes on Children in the ED stay the department\'s own, and none of this replaces the ebook.',
  see:[['#children', 'Children in the ED: where to send the child'], ['#calc-pews', 'PEWS+ score'], ['#mts-2022', 'Malaysian Triage Scale 2022'], ['#fb-children-cpg', 'Swallowed foreign body']],
  refs:[PD5, PD_MPA, 'Kuppermann N et al. Lancet 2009;374:1160-70', 'Lorton F et al. Scand J Trauma Resusc Emerg Med 2016;24:98', 'Kocher MS et al. J Bone Joint Surg Am 1999;81:1662-70 and 2004;86:1629-35', 'Caird MS et al. J Bone Joint Surg Am 2006;88:1251-7']
};
/* The department's own children's steps point to the protocol's score beside them, and stay as written */
P['children'].see = [...(P['children'].see || []), ['#paeds-scores', 'Children: scores, signs and doses']]; // @light
P['children'].nodes.asthma.links = [['#calc-pas', 'Paediatric Asthma Score, with the MOH protocol\'s doses']]; // @light
P['children'].nodes.croup.links = [['#calc-croup', 'Westley croup score, with the MOH protocol\'s doses']]; // @light
P['children'].nodes.dehyd.links = [['#calc-pdehy', 'Dehydration check, Plans A, B and C']]; // @light

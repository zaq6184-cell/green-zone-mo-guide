/* ================= The 22 Dec 2026 round: eight Green Zone topics from open educational sources =================
   At Krishna's choice of 22 Dec 2026 (all eight topics put to him: potassium and sodium, urticaria and angioedema, early
   pregnancy, urinary infection, needlestick, shingles, shoulder dislocation, abscess drainage), from WikEM, RCEMLearning, LITFL
   and St Emlyn's (admitted 26 Nov 2026, "Open-licence sites") as sources of facts only (rule 8): every line in the guide's own
   words, each number read on the page its step names (sources/edu/<topic>.md, and every line of each entry checked against the
   fetched pages by a second reader, sources/edu/<topic>-entry-check.md). A Malaysian or department source leads where it speaks
   (KPK circular Bil. 9/2024 on early pregnancy; HKL's needle stick documents, as hospital notes; the department's orthopaedic
   route for a dislocation; the dosing and dilution guide's pages). Where the sources differ each is given with its source, and the
   department's choice is under Still to confirm (CONFIRM in engine.js). Antibiotics and antivirals: the National Antimicrobial
   Guideline by section name and link only. In the page's second part, after data35.js, whose esrc, eduSteps and NAG_A7 these use.
   None of this replaces the ebook (rule 5). */

/* ---------- Potassium and sodium on a result (sources/edu/electrolytes-entry.js, checked in electrolytes-entry-check.md) ---------- */
const esrc22 = t => 'Source: ' + t + '. In the guide\'s own words; read 22 Dec 2026.';
const EL_WHK = 'WikEM, Hyperkalemia', EL_WLK = 'WikEM, Hypokalemia', EL_WNA = 'WikEM, Hyponatremia';
const EL_LHKE = 'LITFL ECG Library, Hyperkalaemia (E Burns, R Buttner, 2024)', EL_LHKM = 'LITFL CCC, Hyperkalaemia management (C Nickson, 2025)';
const EL_LLKE = 'LITFL ECG Library, Hypokalaemia (E Burns, R Buttner, 2024)', EL_LLK = 'LITFL CCC, Hypokalaemia (C Nickson, 2025)';
const EL_LNA = 'LITFL CCC, Hyponatraemia (C Nickson, 2025)', EL_LNA2 = 'LITFL CCC, Hyponatraemia (M Cadogan, 2022)';
const EL_RK = 'RCEMLearning, Disorders of Potassium Balance (A Parfitt, E Townsend, 2023)', EL_RIND = 'RCEMLearning, Induction Book 2: medical emergencies, item 8';
const EL_DG = 'ED dosing and dilution guide, 3rd edition, January 2026 (Pharmacy Department HKL), quoted as printed';

P['electrolytes'] = {
  title:'High or low potassium, low sodium', grp:'cpg', own:true,
  src:'WikEM, RCEMLearning and LITFL, in the guide\'s own words; the department\'s dosing and dilution guide (2026)',
  lead:'What to do with a high potassium, a low potassium or a low sodium on a routine result: is it real, the ECG, treatment, and who can go home. From open educational sources read on 22 Dec 2026. No Malaysian guideline read covers these in the ED; the department\'s dosing and dilution guide leads on its own drug pages, and its dialysis form and clinic criteria on where the patient goes.',
  kw:'potassium hyperkalaemia hyperkalemia high potassium hypokalaemia hypokalemia low potassium k+ kalium kalium tinggi kalium rendah sodium hyponatraemia hyponatremia low sodium natrium natrium rendah electrolyte electrolytes elektrolit haemolysed hemolysed pseudohyperkalaemia peaked t lytic cocktail u wave',
  start:'menu',
  nodes:{
    menu:{q:'Which result?', hint:'A stable adult with an abnormal result. A patient with a dangerous rhythm, fits or coma does not belong in the Green Zone: one who needs more critical care moves to a more suitable zone (department policy, The Green Zone at a glance).', opts:[
      ['High potassium','kreal'],
      ['Low potassium','lk1'],
      ['Low sodium','na1']]},

    kreal:{step:'High potassium: is the result real?', items:[
      'Where the line is: above 5.5 mEq/L (WikEM); above 5.2 mmol/L (LITFL), graded mild 5.3 to 6.0, moderate 6.0 to 6.9, severe 7.0 or more; the laboratory range is typically 3.5 to 5 mmol/L (RCEM)',
      'The commonest cause of a high result is a haemolysed sample: pseudohyperkalaemia (WikEM)',
      'Most patients with a high potassium have some kidney dysfunction (RCEM); in a new slow rhythm or AV block, suspect it, especially with kidney failure, on haemodialysis, or with ACE inhibitors, potassium-sparing diuretics and potassium supplements in any combination (LITFL)',
      'Drugs to look for: ACE inhibitors, ARBs, NSAIDs, beta-blockers, potassium supplements and potassium-sparing diuretics (RCEM); trimethoprim and spironolactone (WikEM)',
      'Patients often look well, and symptoms may be absent or vague, such as lethargy and weakness, so the level itself is needed (RCEM)',
      'A level rising fast is more serious than one rising slowly (RCEM)',
      'The guide\'s own figures: an ACE inhibitor is contraindicated with K over 5.5 (ebook, hypertensive urgency table); consider reducing or stopping a newly started ACE inhibitor or ARB at 5.6 mmol/L or more (CKD CPG, p14)'],
      gap:esrc22(EL_WHK + '; ' + EL_LHKE + '; ' + EL_RK), next:'kecg'},
    kecg:{step:'The ECG, in every case', items:[
      'Look at the ECG: if it suggests a high potassium, treat at once (RCEM)',
      'But ECG changes appear in only about 50% of patients, so do not rely on it to diagnose (RCEM), and the ECG alone does not tell how severe it is (RCEM)',
      'Changes usually start from 6.0 mmol/L, the first a taller T wave (LITFL)',
      'WikEM\'s bands: 6.5 to 7.5 mEq/L peaked T waves, a long PR, a short QT; 7.5 to 8.0 a wide QRS and flat P waves; 10 to 12 a sine wave, VF or heart block; the changes do not always come in that order',
      'Also: wide or flat P waves, a long PR, a wide and bizarre QRS, slow rhythms; any new bradycardia or AV block should make you think of it (LITFL)',
      'The PR interval: prolonged (WikEM, LITFL); RCEM\'s list prints it as shortening',
      'A fairly normal ECG does not protect: sudden hyperkalaemic cardiac arrest can still happen (LITFL)',
      'Department: a blood gas for ECG changes suggesting a potassium problem, or ESRF with ECG changes or missed dialysis; otherwise send the potassium to the lab, unless there is an unstable arrhythmia or an arrest; the EP decides in every case (Indications of ABG/VBG in ETD HKL, Jun 2026; the step "Blood gas: run one or not?" under Blood tests)'],
      gap:esrc22(EL_RIND + '; ' + EL_RK + '; ' + EL_LHKE + '; ' + EL_WHK), next:'kq'},
    kq:{q:'What does the ECG show?', hint:'RCEM: with a normal ECG, go back over the history; if a high potassium is possible and the result is probably real, start treatment, or ask a senior if you cannot start it yourself at once.',
      opts:[
        ['A change: peaked T waves, a wide QRS, a sine wave, a slow rhythm, AV block or an arrhythmia','kcal'],
        ['Normal, and a high potassium fits the patient','kcal'],
        ['Normal, and the patient is well with normal kidney function: it may be spurious','kspur']]},
    kcal:{step:'Calcium: when, and how much', items:[
      'When: any ECG change or arrhythmia, and consider it above 7 mEq/L even without one (WikEM); a wide QRS, a sine wave, an arrhythmia or a cardiac arrest (RCEM). Peaked T waves alone call for it by WikEM\'s wording, not by RCEM\'s; a normal ECG calls for it only by WikEM\'s level',
      'Department: the dosing and dilution guide gives calcium gluconate 10% for "Hyperkalaemia (as part of lytic cocktail)": "IV: (Use undiluted) 1 g over 5 minutes via peripheral line (maximum rate 200 mg/minute)"; for "Cardiac arrest or cardiotoxicity in the presence of hyperkalaemia", "IV/IO: (Use undiluted) 1.5 – 3 g as rapid bolus via central line" (printed p21). It names no potassium level or ECG sign',
      'The educational doses, all of the 10% solution: 10 ml (1 g) over 5 to 10 minutes (WikEM); 10 ml of gluconate or chloride (LITFL); 10 to 20 ml over 5 to 10 minutes (RCEM)',
      'Gluconate is gentler on veins, so the better choice through a peripheral line (RCEM)',
      'Calcium does not lower the potassium (LITFL); it works for 30 to 60 minutes (WikEM); further doses can be given until the ECG returns to normal (RCEM)',
      'In a hyperkalaemic cardiac arrest, few survive unless the potassium is lowered during resuscitation (RCEM): out of the Green Zone, by the department\'s rules',
      'The MOH Antidotes Quick Guide\'s calcium gluconate entry is for poisoning (calcium channel blocker, beta-blocker, hydrofluoric acid), not for hyperkalaemia'],
      gap:esrc22(EL_WHK + '; ' + EL_RK + '; ' + EL_LHKM) + ' Department: ' + EL_DG + '.', next:'kshift'},
    kshift:{step:'Shift the potassium into cells, then remove it', items:[
      'RCEM\'s aims: protect the heart, drive potassium into the cells, remove it from the body, and treat the cause',
      'Department: insulin regular (Actrapid) for "Hyperkalaemia (as part of lytic cocktail)": "Administer after IV Calcium Gluconate"; "IV bolus: 10 units (0.1 ml), followed by IV D50% 50 ml over 5 minutes"; "Consider omitting D50% if blood glucose is ≥ 13.9 mmol/L" (dosing and dilution guide, printed p98)',
      'The educational doses: 10 units of short-acting insulin in 50 ml of 50% dextrose over 15 to 30 minutes (RCEM); 10 units of Actrapid with 50 ml of 50% glucose, lowering the potassium by 0.65 to 1 mmol/L an hour (LITFL); 5 units with 25 to 50 g of 50% dextrose (WikEM, whose page also speaks of 10 units)',
      'Consider less insulin (5 units) or more dextrose (50 g) where low glucose is likelier: kidney injury or CKD, no diabetes, under 60 kg, or a woman (WikEM; its pre-treatment glucose risk factor is left out, as its unit is not printed)',
      'Glucose already high: the dextrose may be left out, above 300 mg/dl (>17 mmol/L) by WikEM, with close glucose checks (RCEM); the department\'s figure is the 13.9 above',
      'After insulin, check the glucose every 15 minutes for an hour, then hourly for the next 5 hours (RCEM)',
      'Salbutamol, nebulised: 10 to 20 mg (RCEM); 20 mg (LITFL). Never on its own: as many as 40% seem not to respond to it (RCEM). The dosing and dilution guide has salbutamol only as an injection (printed p188)',
      'Bicarbonate: only with a metabolic acidosis, not when the bicarbonate is normal (RCEM); generally only below pH 7.1 (WikEM); ask ICU or nephrology first, especially for a dialysis patient (RCEM). Sodium bicarbonate 8.4% is in the dosing and dilution guide (printed pp197 to 199)',
      'Furosemide 40 to 80 mg IV, useful with fluid overload (RCEM); make sure there is urine output first (WikEM). Frusemide injection is in the dosing and dilution guide (printed pp70 to 71)',
      'Potassium binders (calcium resonium): little or no evidence they lower the potassium (RCEM), slow acting and unsuitable for an emergency (LITFL). WikEM marks sodium polystyrene sulfonate (Kayexalate) very controversial, with a high risk of bowel perforation. The ED pharmacy list has calcium polystyrene sulphonate 5 g powder',
      'Fluids, if needed: a balanced crystalloid rather than 0.9% saline (RCEM; WikEM, even in kidney failure)'],
      gap:esrc22(EL_RK + '; ' + EL_LHKM + '; ' + EL_WHK) + ' Department: ' + EL_DG + '.', next:'kdisp'},
    kdisp:{end:'neutral', title:'Treated: monitoring, and the kidney team where needed', items:[
      'Consider ICU for frequent electrolyte checks and close cardiac monitoring (WikEM)',
      'Dialysis is the definitive treatment, particularly when the potassium does not respond to treatment, or the patient is acidotic, oligo- or anuric, or already on dialysis (RCEM)',
      'Department: the Nephrology haemodialysis form (HKL/NEFRO/090) lists severe hyperkalaemia unresponsive to medical management, "CKD/ESRF K+ > 6.5 mmol and AKI > 6mmol" as printed (Nephrology letter, 15 Jan 2025)',
      'CKD CPG: life-threatening hyperkalaemia needs immediate discussion with a nephrologist; it prints no level for it (p25)',
      'Check the drug chart: consider stopping potassium-sparing or potassium-containing drugs, and a low-potassium diet (RCEM)'],
      links:[['#yellow-zone--hd','Haemodialysis in the ED: the Nephrology form'],['#ckd-cpg--imm','CKD CPG: immediate discussion with a nephrologist']],
      gap:esrc22(EL_WHK + '; ' + EL_RK) + ' Not in the sources read: where the patient goes by level, or when a treated patient may go home. Where a treated patient goes at HKL is under Still to confirm.'},
    kspur:{end:'neutral', title:'Repeat the sample before you act', items:[
      'A raised potassium in a well patient with normal kidney function: take a repeat sample to check the first was not falsely raised (RCEM)',
      'A result that does not fit the patient: repeat it, by blood gas if possible for speed (RCEM); the department sends electrolytes to the lab, not a gas, unless there is an unstable arrhythmia or an arrest (ETD HKL, Jun 2026)',
      'Do not wait for the repeat before treating when the clinical picture fits (RCEM)',
      'The repeat is high: treat it (the first link below)',
      'On an ACE inhibitor or ARB: the CKD CPG\'s 5.6 and the ebook\'s 5.5 are on the first step'],
      links:[['#electrolytes--kcal','Treatment: calcium if indicated, then shift'],['#blood-tests--gas','Blood gas: run one or not? (department)'],['#ckd-cpg--acei','CKD CPG: ACE inhibitor or ARB and potassium'],['#outpatient-referral','Clinic referrals: the MAU FAST clinic table']],
      gap:esrc22(EL_RK) + ' Not in the sources read: when a well patient with a mildly raised, real potassium and a normal ECG may go home, when to recheck, or a level for that. The department\'s clinic table lists "Incidental electrolyte disturbance, asymptomatic and corrected" for the MAU FAST clinic (draft criteria); whether it covers this is under Still to confirm.'},

    lk1:{step:'Low potassium: how low, and why', items:[
      'Below 3.5 mEq/L: mild 3.0 to 3.5, moderate 2.5 to 3.0, severe under 2.5 (WikEM); in mmol/L, mild 3.0 to 3.4, moderate 2.5 to 2.9, severe 2.4 or less (LITFL)',
      'Commonest causes: losses from the gut, and diuretics, the commonest drug cause (WikEM)',
      'Even a severe low potassium may cause no symptoms; muscle weakness, constipation and ileus are common (RCEM)',
      'Under 2.5 mmol/l it can cause rhabdomyolysis; under 2.0, an ascending paralysis ending in respiratory arrest (RCEM)',
      'ECG: usually no change when mild (RCEM); changes from about 2.5 to 2.9 mmol/L (LITFL); flat T waves first (WikEM); then widespread ST depression, flat or inverted T waves, prominent U waves (best in V2 to V3) and an apparent long QT where T and U waves run together (LITFL)',
      'Arrhythmias are far likelier with heart failure, ventricular hypertrophy or ischaemic heart disease, and in a patient taking digoxin (RCEM)',
      'Check the magnesium: a low magnesium must be corrected first, or the potassium will not come up (RCEM, WikEM)',
      'DKA: WikEM does not start insulin below 3.3; the guide\'s T2DM CPG line holds it below 3.5, and so does the dosing and dilution guide ("Ensure serum K+ ≥3.5 mmol/L before initiation", printed p98)'],
      gap:esrc22(EL_WLK + '; ' + EL_LLKE + '; ' + EL_RK), next:'lkq'},
    lkq:{q:'Any of WikEM\'s reasons to admit, and how low is it?', hint:'WikEM admits below 2.5, or with symptoms, ECG changes, an arrhythmia or losses still going on. RCEM gives no admission list, but notes that inpatient mortality is tenfold higher with a low potassium, and that correction, with or without supplementation, and careful monitoring must be achieved before discharge.',
      opts:[['One or more of WikEM\'s reasons','lkadm'],['None, and the potassium is 3.0 to 3.5','lkdc'],['None, but the potassium is 2.5 to 3.0','lkmid']]},
    lkadm:{end:'admit', title:'Admit: IV potassium on a monitor', items:[
      'IV replacement for a severe low potassium, ECG changes, or a patient nil by mouth (WikEM)',
      'Never as a bolus; on a cardiac monitor; at most 20 mmol an hour (RCEM)',
      'WikEM: 10 to 20 mEq an hour through a peripheral line, no stronger than 40 mEq/L there; up to 40 mEq an hour through a central line, on a monitor. LITFL: 10 to 20 mmol an hour when it is not acute',
      'Department: potassium chloride 1 g/10 ml ("1g KCl contains 13.4 mmol of K+"): "Serum K+ = 2.5 – 3.0 mml/L" (as printed), "IV infusion: 1 – 1.5g over 1 hour"; "Serum K+ = <2.5 mmol/L or life-threatening hypokalaemia", "IV infusion: 1 – 3g over 1 hour"; peripheral line, "Maximum 1 g over 1 hour"; "ClCr <30 ml/min or HD: reduce dose by 50% with frequent serum K+ monitoring to avoid overcorrection"; "DO NOT administer undiluted or by IV Push" (dosing and dilution guide, printed p167)',
      'Magnesium, for a severe low potassium: 5 ml of 50% over 30 minutes (RCEM); magnesium sulphate 2 g IV, given without waiting for the level when it has not been checked (WikEM). Magnesium sulphate 50% is in the dosing and dilution guide (printed pp117 to 120)',
      'A low potassium from a shift into the cells can swing quickly to a high one (RCEM)',
      'Continuous ECG monitoring below 3.0, or with ECG changes (WikEM)'],
      links:[['#dilution','ED dosing and dilution guide: potassium chloride, magnesium']],
      gap:esrc22(EL_WLK + '; ' + EL_RK + '; ' + EL_LLK) + ' Department: ' + EL_DG + '. Where an admitted patient goes at HKL is under Still to confirm.'},
    lkmid:{end:'neutral', title:'2.5 to 3.0 with no other reason: the sources do not settle it', items:[
      'WikEM grades 2.5 to 3.0 as moderate, monitors the ECG continuously below 3.0, and its discharge rule covers 3.0 to 3.5 only',
      'ECG changes generally appear from 2.5 to 2.9 mmol/L (LITFL)',
      'Department: potassium chloride injection is for "Symptomatic or severe hypokalaemia", with a band for "Serum K+ = 2.5 – 3.0 mml/L" (as printed): "IV infusion: 1 – 1.5g over 1 hour" (dosing and dilution guide, printed p167)',
      'RCEM: correction, with or without supplementation, and careful monitoring before discharge',
      'Check the magnesium (RCEM, WikEM)'],
      links:[['#electrolytes--lkadm','IV potassium on a monitor'],['#dilution','ED dosing and dilution guide: potassium chloride']],
      gap:esrc22(EL_WLK + '; ' + EL_LLKE + '; ' + EL_RK) + ' Department: ' + EL_DG + '. Not in the sources read: whether a patient at 2.5 to 3.0 with no symptoms and a normal ECG is admitted, replaced by mouth or sent home. Under Still to confirm.'},
    lkdc:{end:'discharge', title:'3.0 to 3.5, no reason to admit: by mouth, and a recheck', items:[
      'Most with a mild low potassium and no symptoms need no urgent correction, unless they have heart disease; dietary supplements and monitoring may be enough (RCEM)',
      'By mouth when possible: better tolerated and less risky (WikEM). WikEM\'s dose is in US units: KCl 20 to 40 mEq every 2 to 4 hours, typically 40 to 100 mEq a day. The ED pharmacy list has potassium chloride 600 mg SR tablets and potassium chloride powder 1 g',
      'WikEM sends home: mild (3.0 to 3.5), no symptoms, a clear cause that can be corrected, oral replacement tolerated, a normal ECG; recheck in 24 to 48 hours',
      'RCEM: correction, with or without supplementation, and careful monitoring before discharge',
      'The department\'s clinic table lists "Incidental electrolyte disturbance, asymptomatic and corrected" for the MAU FAST clinic (draft criteria): whether it covers this is the department\'s call'],
      links:[['#outpatient-referral','Clinic referrals: the MAU FAST clinic table'],['#pharmacy','ED pharmacy list: potassium chloride']],
      gap:esrc22(EL_RK + '; ' + EL_WLK) + ' Not in the sources read: a Malaysian discharge rule, or where the recheck is done; both are under Still to confirm.'},

    na1:{step:'Low sodium: how low, how fast, and why', items:[
      'Below 135 (WikEM; LITFL, Nickson); below 130 (LITFL, Cadogan). LITFL grades it mild 125 to 134, moderate 120 to 124, severe under 120 mmol/L',
      'How fast the sodium dropped matters more than the level (LITFL); most have no symptoms above 125 mmol/L (LITFL), or often not until below 120 mEq/L, higher if the fall was abrupt (WikEM)',
      'By level: above 125 no symptoms; 115 to 125 lethargy, confusion, poor appetite, nausea, vomiting; below 115 cramps and weakness, fits, coma (LITFL, Cadogan)',
      'WikEM\'s severity table: not severe, unsteady walking, falls, poor concentration, cognitive problems; moderately severe, nausea without vomiting, confusion, headache; severe, vomiting, cardiorespiratory distress, deep drowsiness, fits, coma (GCS under 8)',
      'Ask about: thiazides and other drugs (SSRIs, ecstasy), a tea-and-toast diet or beer potomania, heart failure, cirrhosis, nephrotic syndrome, hypothyroidism (LITFL)',
      'A high glucose lowers the measured sodium, and the corrections differ: 2.4 mEq/L for every 100 mg/dL of glucose above 100 (WikEM); 0.3 mmol/L for every 1 mmol/L rise in glucose (LITFL, Nickson); measured sodium plus (glucose minus 5) divided by 4 (LITFL, Cadogan)',
      'Before treating, send urine sodium, serum osmolality, TSH and cortisol (WikEM); examining the volume status is not sensitive (LITFL)'],
      gap:esrc22(EL_WNA + '; ' + EL_LNA + '; ' + EL_LNA2), next:'naq'},
    naq:{q:'Severe symptoms: vomiting, deep drowsiness, fits or coma?', hint:'WikEM\'s severe group. WikEM treats its moderately severe group (nausea without vomiting, confusion, headache) apart from the mild, and admits any patient with symptoms.', opts:[['Yes','nasev'],['Moderately severe: nausea without vomiting, confusion, headache','naadm'],['No: mild symptoms or none','natx']]},
    nasev:{end:'admit', title:'Severe symptoms: not the Green Zone', items:[
      'Move the patient to a more suitable zone, by the department\'s rules (The Green Zone at a glance)',
      'Hypertonic (3%) saline: 150 ml over 20 minutes (WikEM); 100 ml, which raises the sodium by 2 to 3 mmol/L, every 10 minutes until the fits stop (LITFL, Nickson)',
      'No hypertonic saline is listed in the department\'s dosing and dilution guide'],
      links:[['#gz-rules--glance','The Green Zone at a glance']],
      gap:esrc22(EL_WNA + '; ' + EL_LNA) + ' What the department stocks and gives is under Still to confirm.'},
    natx:{step:'Mild or no symptoms: treat the cause, slowly', items:[
      'WikEM, for patients without severe or moderately severe symptoms: find and treat the cause; check the sodium again after 4 hours',
      'Aim for a rise of 5 mmol/l in 24 hours; no more than 10 in the first 24 hours, then 8 in each 24 hours after, until the sodium reaches 130 (WikEM)',
      'Correcting too fast (over 10 mmol/L a day), especially when it is chronic, risks osmotic demyelination (WikEM)',
      'Other limits: 10 mmol/L a day for a chronic low sodium with symptoms (LITFL, Nickson); with no symptoms, 0.5 an hour, at most 12 in 24 hours (LITFL, Cadogan)',
      'Low in volume: normal saline, without raising the sodium more than 10 mmol/L a day (WikEM)',
      'Normal or high in volume: restrict water (WikEM), under 800 ml a day (LITFL), and treat the cause'],
      gap:esrc22(EL_WNA + '; ' + EL_LNA + '; ' + EL_LNA2), next:'naq2'},
    naq2:{q:'Is the sodium over 125, with no symptoms?', hint:'WikEM admits with symptoms or a sodium under 125 mEq/L. The department\'s clinic criteria (draft) send mild symptomless hyponatraemia, Na over 125, to the MAU FAST clinic.',
      opts:[['Yes: over 125, no symptoms','nafast'],['No: 125 or under, or symptoms','naadm']]},
    naadm:{end:'admit', title:'Admit', items:[
      'Admit with symptoms or a sodium under 125 mEq/L (WikEM)',
      'The department\'s clinic table gives "admit MAU" as the other choice for hyponatraemia (draft criteria)',
      'Confusion: the department\'s work instruction AK-07 puts a confused patient out of the Green Zone (The Green Zone at a glance)'],
      links:[['#gz-rules--glance','The Green Zone at a glance'],['#mau-admission','MAU admission'],['#outpatient-referral','Clinic referrals: the MAU FAST clinic table']],
      gap:esrc22(EL_WNA) + ' The department\'s clinic table: MAU FAST clinic referral criteria (draft), MO Drive, Aug 2023, as in the guide. A sodium of exactly 125 falls in neither line.'},
    nafast:{end:'refer', title:'Over 125, no symptoms: the MAU FAST clinic', items:[
      'Department: mild asymptomatic hyponatraemia (Na over 125): "MAU FAST clinic if needed (paired samples for hyponatraemia), or admit MAU" (MAU FAST clinic referral criteria, draft)',
      'This fits WikEM, which admits only under 125 or with symptoms',
      'Send copies of the ECG, the CXR and the lab results with the patient (MAU FAST clinic criteria)'],
      links:[['#outpatient-referral','Clinic referrals: safe to discharge, and the MAU FAST clinic']],
      gap:'Source: MAU FAST clinic referral criteria (draft), MO Drive, Aug 2023, as in the guide. ' + esrc22(EL_WNA) + ' Not in the sources read: what to tell the patient going home, or when to recheck the sodium.'}
  },
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'Potassium', src:'Read 22 Dec 2026', items:[
        'High potassium: above 5.5 mEq/L (WikEM), above 5.2 mmol/L (LITFL); the guide\'s own 5.5 (ebook), 5.6 (CKD CPG) and the dialysis form\'s 6.5 and 6',
        'Calcium: any ECG change, and consider above 7 (WikEM), against a wide QRS, sine wave, arrhythmia or arrest (RCEM); the department\'s guide names no trigger',
        'Calcium gluconate 10%: 1 g undiluted over 5 minutes (department), 10 ml over 5 to 10 minutes (WikEM), 10 ml (LITFL), 10 to 20 ml over 5 to 10 minutes (RCEM)',
        'Insulin: 10 units (department, RCEM, LITFL) against 5 units (WikEM); 50 ml of 50% dextrose over 5 minutes (department) or over 15 to 30 minutes (RCEM), or 25 to 50 g (WikEM); dextrose may be left out at 13.9 mmol/L or more (department, "Consider omitting") or above 17 (WikEM)',
        'PR interval: prolonged (WikEM, LITFL), shortening (RCEM\'s list)',
        'Low potassium grades: mild 3.0 to 3.5 and severe under 2.5 (WikEM), mild 3.0 to 3.4 and severe 2.4 or less (LITFL)',
        'IV potassium: 1 to 1.5 g or 1 to 3 g over 1 hour by level, peripheral maximum 1 g an hour (department); at most 20 mmol an hour (RCEM); 10 to 20 mEq an hour peripherally, up to 40 central (WikEM); 10 to 20 mmol an hour when not acute (LITFL)',
        'Magnesium: 5 ml of 50% over 30 minutes (RCEM), 2 g IV (WikEM)',
        'Insulin in DKA: held below 3.3 (WikEM), below 3.5 (T2DM CPG line; the department\'s guide)']},
      {h:'Sodium', src:'Read 22 Dec 2026', items:[
        'Low sodium: below 135 (WikEM; LITFL, Nickson), below 130 (LITFL, Cadogan)',
        'Symptoms: usually only below 125 (LITFL) or 120 (WikEM)',
        'Glucose correction: 2.4 per 100 mg/dL above 100 (WikEM), 0.3 per 1 mmol/L (LITFL, Nickson), (glucose minus 5) divided by 4 (LITFL, Cadogan)',
        'Correction limit: 10 in the first 24 hours, then 8 (WikEM); 10 a day (LITFL, Nickson); with no symptoms, 0.5 an hour, 12 in 24 hours (LITFL, Cadogan)',
        '3% saline: 150 ml over 20 minutes (WikEM), 100 ml every 10 minutes (LITFL, Nickson)']}]},
    {l:'Sources', notes:[
      {h:'Educational sources (facts only, read 22 Dec 2026)', src:'Read 22 Dec 2026', items:[
        'WikEM: Hyperkalemia; Hypokalemia; Hyponatremia. wikem.org, CC BY-SA 4.0',
        'RCEMLearning (Royal College of Emergency Medicine): Disorders of Potassium Balance; Induction Book 2, medical emergencies. rcemlearning.co.uk, CC BY-NC 3.0',
        'LITFL: Hyperkalaemia and Hypokalaemia (ECG Library); Hyperkalaemia management; Hypokalaemia; Hyponatraemia (two pages). litfl.com, CC BY-NC-SA 4.0',
        'Each in the guide\'s own words, credited to its source; none endorses this guide'],
        refs:[['WikEM, Hyperkalemia','https://wikem.org/wiki/Hyperkalemia'],['WikEM, Hypokalemia','https://wikem.org/wiki/Hypokalemia'],['WikEM, Hyponatremia','https://wikem.org/wiki/Hyponatremia'],['LITFL ECG Library, Hyperkalaemia','https://litfl.com/hyperkalaemia-ecg-library/'],['LITFL, Hyperkalaemia management','https://litfl.com/hyperkalaemia-management/'],['LITFL ECG Library, Hypokalaemia','https://litfl.com/hypokalaemia-ecg-library/'],['LITFL, Hypokalaemia','https://litfl.com/hypokalaemia/'],['LITFL, Hyponatraemia (Nickson)','https://litfl.com/hyponatraemia/'],['LITFL, Hyponatraemia (Cadogan)','https://litfl.com/hyponatraemia-ccc/'],['RCEMLearning, Disorders of Potassium Balance','https://www.rcemlearning.co.uk/reference/disorders-of-potassium-balance/'],['RCEMLearning, Induction Book 2: medical emergencies','https://www.rcemlearning.co.uk/foamed/induction-book-2-medical-emergencies/'],['The department\'s dosing and dilution guide: calcium gluconate, insulin, potassium chloride','#dilution']]},
      {h:'Malaysian and department sources', src:'MOH; HKL', items:[
        'ED dosing and dilution guide, 3rd edition, January 2026 (Pharmacy Department HKL): calcium gluconate 10% (printed p21), insulin regular (p98) and potassium chloride (p167) quoted as printed; other pages by pointer only',
        'Nephrology letter HKL/NEFR/98/182/10/11 (15 Jan 2025) with form HKL/NEFRO/090, on the Yellow Zone\'s haemodialysis step',
        'MAU FAST clinic referral criteria (draft), MO Drive, Aug 2023, on Clinic referrals from the ED',
        'Indications of ABG/VBG (POCT) in ETD HKL (Jun 2026), on Blood tests',
        'CPG Management of CKD, 2nd edition (MaHTAS, 2018), the CPG Management of Type 2 Diabetes, 6th edition (2020) DKA line, and the ebook\'s hypertensive urgency table, as already in the guide',
        'ED pharmacy drug list (14 Apr 2025): calcium polystyrene sulphonate and potassium chloride named, no dose copied',
        'MOH Antidotes Quick Guide (2022): named only to say its calcium gluconate entry is for poisoning',
        'No Malaysian guideline read covers high or low potassium or low sodium in the ED']}]}],
  notesFoot:'Facts from open educational sources in the guide\'s own words, each credited on its step (rule 8, read 22 Dec 2026); the department\'s dosing and dilution guide quoted as printed with its page. Where they differ, each is given with its source; the department\'s choice is under Still to confirm. Not a department protocol, and none of it replaces the ebook.'
};
P['electrolytes'].kinds = {neutral:'What the sources say'};
eduSteps('electrolytes');

/* ---------- Hives and swelling (sources/edu/urticaria-entry.js, checked in urticaria-entry-check.md) ---------- */
const UR_WAAR = 'WikEM, Acute allergic reaction (WikEM\'s Urticaria page)', UR_WAE = 'WikEM, Angioedema', UR_WCU = 'WikEM, Chronic urticaria', UR_WANA = 'WikEM, Anaphylaxis';
const UR_LAE = 'LITFL CCC, Angioedema (C Nickson, 2024)', UR_LANA = 'LITFL CCC, Anaphylaxis (C Nickson, 2020)';
const UR_RAE = 'RCEMLearning, Angioedema (K Adham; reviewed 23 Nov 2023)', UR_RANA = 'RCEMLearning, Anaphylaxis (M Hemavathi; reviewed 11 Aug 2025)';
const UR_SICA = 'St Emlyn\'s, Icatibant for ACE inhibitor induced angio-oedema (R Body, 2017)', UR_SHAE = 'St Emlyn\'s, Are you sure that\'s allergic? Angioedema in Scarbrough (A Volans, guest, 2012)';
const UR_DG = 'ED dosing and dilution guide, 3rd edition, January 2026 (Pharmacy Department HKL), quoted as printed';

P['urticaria'] = {
  title:'Urticaria and angioedema short of anaphylaxis', grp:'cpg', own:true,
  src:'WikEM, RCEMLearning, LITFL and St Emlyn\'s, in the guide\'s own words; the ebook\'s anaphylaxis pathway leads',
  lead:'Hives and facial swelling that are not anaphylaxis: how to tell, what to give, ACE inhibitor and hereditary angioedema, and who can go home. From open educational sources read on 22 Dec 2026. No Malaysian guideline read covers urticaria or angioedema; the ebook\'s anaphylaxis pathway (pp15 to 16) stays the department\'s route, and its "not anaphylaxis" branch prints no steps.',
  kw:'urticaria angioedema hives wheals itch itching itchy rash gatal ruam ruam gatal biduran bengkak bibir bengkak muka angio-oedema hereditary hae c1 esterase icatibant chronic urticaria',
  start:'menu',
  nodes:{
    menu:{q:'What is it?', hint:'If it might be anaphylaxis, the ebook\'s pathway leads (pp15 to 16): the first choice below checks.', opts:[
      ['Hives (urticaria), with or without swelling','ana'],
      ['Swelling of the face, lips or tongue, without hives','ae1'],
      ['Going home: who, and what to say','dc']]},

    ana:{check:'any', q:'Could it be anaphylaxis, or is the airway at risk? Any of these?', hint:'RCEM (Resuscitation Council UK): anaphylaxis needs all three: a sudden onset and progression, skin or mucosal changes, and a life-threatening airway, breathing or circulation problem; skin or mucosal changes alone are not anaphylaxis. LITFL and WikEM use criteria where any one of three is enough. Skin signs can be absent in up to 20% of anaphylaxis (RCEM; about 10 to 20%, WikEM).',
      items:[
        'Signs of airway involvement in angioedema: breathlessness, difficulty or pain swallowing, a change of voice, stridor, hoarseness, drooling (LITFL)',
        'A life-threatening breathing or circulation problem (RCEM)',
        'In an adult, systolic BP under 90 mm Hg, or more than 30% below the patient\'s own baseline, after a known allergen (LITFL, WikEM)',
        'Crampy abdominal pain or vomiting that persists, coming on within minutes to hours of a likely allergen (counted by the criteria LITFL and WikEM use, not by RCEM\'s)'],
      opts:[['One or more','anaref'],['None: the skin only','urt']]},
    ae1:{q:'Swelling without hives: which fits?', hint:'Angioedema alone, about 10% of cases, should make you think of a non-allergic cause (RCEM); 90% of attacks are allergic (RCEM). The bradykinin kind tends to be worse and longer, and responds less to adrenaline (LITFL). A drug started in recent months suggests a drug cause (RCEM).',
      opts:[
        ['Airway signs: a change of voice, stridor, drooling or trouble swallowing','anaref'],
        ['On an ACE inhibitor, or switched from one to an ARB','acei'],
        ['Earlier unexplained attacks, or no response to antihistamines','hae'],
        ['None of these','urt']]},
    anaref:{end:'neutral', title:'Possible anaphylaxis or an airway threat: the ebook\'s pathway now', items:[
      'Treat by the department\'s anaphylaxis pathway (ebook, pp15 to 16): IM adrenaline first',
      'In a severe attack of allergic angioedema, as in anaphylaxis, IM adrenaline is the first-line treatment (RCEM)',
      'The airway is usually the immediate threat; pulse oximetry and capnography show airway compromise only late, so do not rely on them alone (LITFL)',
      'Uptriage by the department\'s rules',
      'On a beta-blocker: the ebook\'s shock step considers IV glucagon'],
      links:[['#anaphylaxis--first','Anaphylaxis (ebook): immediate treatment'],['#anaphylaxis','Anaphylaxis (ebook): the drug table']],
      gap:'Source: the ebook\'s anaphylaxis pathway (pp15 to 16) leads. ' + esrc22(UR_RANA + '; ' + UR_LANA + '; ' + UR_WANA + '; ' + UR_RAE + '; ' + UR_LAE) + ' Which criteria the department uses, RCEM\'s three together or any one of three, is under Still to confirm.'},

    urt:{step:'Hives, or mild allergic swelling: an antihistamine', items:[
      'Hives alone are unlikely to be life-threatening; with no airway compromise, give an H1 antihistamine such as chlorpheniramine (RCEM)',
      'Antihistamines are also first line for mild allergic angioedema (RCEM)',
      'WikEM prefers the less sedating ones (fexofenadine, loratadine, cetirizine) when appropriate; the ED pharmacy list has loratadine 10 mg tablets and chlorpheniramine 4 mg tablets',
      'Department: chlorpheniramine maleate 10 mg/ml injection for "Allergic conditions": "IV bolus (over 1 minute), IM, SC", "10 – 20 mg, repeat if required (max. 40 mg/day)" (dosing and dilution guide, printed p24); the ebook\'s anaphylaxis table prints 10 to 20 mg IV over 1 minute',
      'Adding an H2 blocker: one trial found faster early relief (RCEM); it helps hives but not swelling at 2 hours (WikEM). The ebook\'s table names ranitidine; the ED pharmacy list has famotidine 20 mg tablets',
      'Steroids: WikEM considers one for an allergic reaction, with a 5-day course at home, but its drugs and doses are American (prednisone, methylprednisolone; neither is on the ED lists). RCEM notes the Resuscitation Council UK no longer advises routine steroids in anaphylaxis',
      'Hives coming back at least twice a week for 6 weeks are chronic urticaria; WikEM treats them with H1 and H2 blockers',
      'The oral antihistamine dose for hives, and how long to take it at home: not in the sources read'],
      gap:esrc22(UR_RAE + '; ' + UR_WAAR + '; ' + UR_WCU + '; ' + UR_RANA) + ' Department: ' + UR_DG + '; the ED pharmacy list (14 Apr 2025).', next:'obs'},

    acei:{step:'ACE inhibitor angioedema', items:[
      'Up to 1% of patients on an ACE inhibitor (LITFL); 0.1 to 2.2% (WikEM)',
      'A class effect, not dose dependent: from a few hours to 10 years after the first dose (LITFL); likeliest in the first month, but 40% present months to years later (WikEM)',
      'It can happen after a switch to an ARB (LITFL); RCEM believes cross-reactivity is low, and says an ARB may be tried',
      'Bradykinin swelling often does not respond to adrenaline, antihistamines or steroids (RCEM); give them anyway when the cause is uncertain and anaphylaxis is possible (LITFL); WikEM says to consider them',
      'Many are managed by observation alone, and most resolve over 24 to 48 hours (LITFL). In LITFL\'s source, no patient with a normal larynx on fibreoptic examination went on to need emergency intubation: airway symptoms call for that look, outside the Green Zone',
      'Drug angioedema that threatens the airway or life: early specialist advice; icatibant, Berinert, tranexamic acid or FFP may be considered (RCEM). Icatibant: faster resolution in a trial WikEM cites (a phase 2 trial, St Emlyn\'s says), no difference from placebo in the phase 3 trial of 121 patients (St Emlyn\'s). Tranexamic acid injection is in the dosing and dilution guide (printed pp220 to 221)',
      'Stop the ACE inhibitor for good and replace it with another antihypertensive (RCEM); the ebook\'s hypertensive urgency table makes previous angioneurotic oedema a contraindication to an ACE inhibitor'],
      gap:esrc22(UR_LAE + '; ' + UR_WAE + '; ' + UR_RAE + '; ' + UR_SICA), next:'obs'},
    hae:{step:'Possible hereditary angioedema', items:[
      'Clues: earlier unexplained attacks without itch, or attacks that do not respond to antihistamines (RCEM); recurrent swelling with abdominal pain, starting before 15 in 75% (WikEM)',
      'St Emlyn\'s guest author: no allergic trigger, a burning pain, slow growth then a speeding up, one side first, no response to adrenaline and antihistamine; known triggers include injury (dental work among them), infection, oestrogens (HRT and the pill), NSAIDs and ACE inhibitors',
      'Swelling of the bowel wall can cause colicky pain, vomiting and diarrhoea (RCEM)',
      'C4 may be low where the cause is C1 inhibitor deficiency (RCEM)',
      'A patient with known hereditary angioedema may carry a printed treatment plan; an attack is treated with icatibant or C1 esterase inhibitor, or, if these are not available, two units of FFP (RCEM): outside the Green Zone',
      'Allergy clinic follow-up for suspected hereditary angioedema, and consider an adrenaline pen (RCEM)'],
      gap:esrc22(UR_RAE + '; ' + UR_WAE + '; ' + UR_SHAE) + ' Who treats an attack at HKL, and whether icatibant or C1 esterase inhibitor is stocked, is under Still to confirm.', next:'obs'},

    obs:{check:'any', q:'Any reason to admit rather than send home?', hint:'LITFL\'s list for angioedema. How long to watch swelling of the face or lips alone: 4 to 6 hours (WikEM), 4 to 8 hours (LITFL), 24 hours if adrenaline was given (WikEM). Hives alone may go home with no formal follow-up (RCEM); WikEM suggests a brief observation in the ED.',
      items:['Angioedema before','Swelling of the tongue','Swelling of the palate or uvula','Not improving in the ED'],
      opts:[['One or more','aeadm'],['None','dc']]},
    aeadm:{end:'admit', title:'Admit, rather than watch in the ED', items:[
      'LITFL prefers admission to hospital, rather than the ED, with: angioedema before, swelling of the tongue, swelling of the palate or uvula, or no improvement during the ED stay',
      'Airway symptoms call for a fibreoptic look at the larynx (LITFL): outside the Green Zone',
      'WikEM gives a staging of angioedema by the sites swollen (Ishoo staging, from a retrospective study) that may help decide where the patient goes'],
      links:[['#anaphylaxis','Anaphylaxis (ebook)']],
      gap:esrc22(UR_LAE + '; ' + UR_WAE) + ' Which team admits angioedema at HKL is under Still to confirm.'},
    dc:{end:'discharge', title:'Home: who, and what to tell them', items:[
      'Hives alone: no formal follow-up needed; avoid the trigger if known, and take oral antihistamines for further attacks (RCEM)',
      'The same for mild to moderate angioedema that needed only antihistamines (RCEM)',
      'Face or lips only, no airway swelling, improving: WikEM considers discharge after 4 to 6 hours of observation, 24 hours if adrenaline was given; LITFL usually observes 4 to 8 hours, then discharges',
      'Adrenaline pen: WikEM sends every acute allergic reaction home with an emergency plan and an autoinjector; RCEM would consider one after a severe attack that needed adrenaline, or for suspected hereditary angioedema, with allergy clinic follow-up; where one is given, prescribe two (RCEM)',
      'Angioedema: follow up with an allergist or immunologist, stop the ACE inhibitor, and come back if it recurs (LITFL)',
      'The ebook sends a patient home after anaphylaxis with TCA EM Watch in 1 to 2 days; whether hives alone need it is the department\'s call',
      'Give the advice (the Advice tab)'],
      links:[['#anaphylaxis--d6','Anaphylaxis (ebook): discharge after 6 hours'],['#em-watch','EM Watch']],
      gap:esrc22(UR_RAE + '; ' + UR_WAAR + '; ' + UR_WAE + '; ' + UR_LAE + '; ' + UR_RANA) + ' Not in the sources read: the oral antihistamine dose and how long to take it at home, or warnings beyond "come back if it recurs". The ebook\'s anaphylaxis advice lists what should bring a patient back after anaphylaxis.'}
  },
  advice:[
    'Avoid whatever set it off, if you know what it was.',
    'If the hives come back, take the antihistamine tablets you were given.',
    'Come back if the swelling returns.',
    'If your blood pressure tablet (an ACE inhibitor) was stopped, do not take it again; your doctor will give you another.'],
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'Anaphylaxis or not, and what to give', src:'Read 22 Dec 2026', items:[
        'Anaphylaxis: three together (RCEM) against any one of three (LITFL, WikEM); hives with persisting vomiting after a likely allergen count by the second only',
        'Steroids: IV hydrocortisone in the ebook\'s anaphylaxis pathway; not routine in anaphylaxis (RCEM, Resuscitation Council UK); a 5-day course at home for an allergic reaction (WikEM, US drugs)',
        'Antihistamine: chlorpheniramine as the example (RCEM), less sedating ones preferred (WikEM), a non-sedating one once stable in anaphylaxis (RCEM)',
        'H2 blockers: faster early relief (RCEM) against hives only, not swelling, at 2 hours (WikEM)',
        'Adrenaline: 0.5 mg (RCEM, LITFL, ebook), 0.3 mg (WikEM, Angioedema), 0.3 to 0.5 mg (WikEM, Anaphylaxis)']},
      {h:'Observation and going home', src:'Read 22 Dec 2026', items:[
        'Face or lip swelling alone: 4 to 6 hours (WikEM), 4 to 8 hours (LITFL), 24 hours after adrenaline (WikEM)',
        'After anaphylaxis: 4 to 6 hours after the last adrenaline (WikEM), at least 6 hours in most cases (LITFL), after resolution, 6 hours after two IM doses or a previous biphasic reaction and 12 hours after more than two doses, severe asthma or severe breathing compromise (RCEM); the ebook\'s 6 hours for a good response to a single dose, and 12 hours for 2 or more doses or a previous biphasic reaction',
        'Adrenaline pen: every acute allergic reaction (WikEM) against a severe attack or suspected hereditary angioedema (RCEM)',
        'An ARB after ACE inhibitor angioedema: may recur (LITFL), may be tried (RCEM)',
        'Icatibant: faster in the trial WikEM cites (phase 2, St Emlyn\'s says), no difference in phase 3 (St Emlyn\'s)',
        'ACE inhibitor angioedema: up to 1% (LITFL), 0.1 to 2.2% (WikEM)']}]},
    {l:'Sources', notes:[
      {h:'Educational sources (facts only, read 22 Dec 2026)', src:'Read 22 Dec 2026', items:[
        'WikEM: Acute allergic reaction (its Urticaria page); Angioedema; Chronic urticaria; Anaphylaxis. wikem.org, CC BY-SA 4.0',
        'RCEMLearning (Royal College of Emergency Medicine): Angioedema; Anaphylaxis. rcemlearning.co.uk, CC BY-NC 3.0',
        'LITFL: Angioedema; Anaphylaxis. litfl.com, CC BY-NC-SA 4.0',
        'St Emlyn\'s: Icatibant for ACE inhibitor induced angio-oedema (2017); Are you sure that\'s allergic? (2012). stemlynsblog.org, CC BY-NC-SA 4.0',
        'Each in the guide\'s own words, credited to its source; none endorses this guide'],
        refs:[['WikEM, Acute allergic reaction','https://wikem.org/wiki/Acute_allergic_reaction'],['WikEM, Angioedema','https://wikem.org/wiki/Angioedema'],['WikEM, Chronic urticaria','https://wikem.org/wiki/Chronic_urticaria'],['WikEM, Anaphylaxis','https://wikem.org/wiki/Anaphylaxis'],['LITFL, Angioedema','https://litfl.com/angioedema/'],['LITFL, Anaphylaxis','https://litfl.com/anaphylaxis/'],['RCEMLearning, Angioedema','https://www.rcemlearning.co.uk/reference/angioedema/'],['RCEMLearning, Anaphylaxis','https://www.rcemlearning.co.uk/reference/anaphylaxis/'],['St Emlyn\'s, Icatibant for ACE inhibitor induced angio-oedema','https://www.stemlynsblog.org/icatibant-for-ace-inhibitor-induced-angio-oedema/'],['St Emlyn\'s, Are you sure that\'s allergic?','https://www.stemlynsblog.org/are-you-sure-thats-allergic-angioedema-in-scarbrough/'],['The department\'s dosing and dilution guide: chlorpheniramine','#dilution']]},
      {h:'Malaysian and department sources', src:'HKL; MOH', items:[
        'The ebook\'s anaphylaxis pathway (pp15 to 16) and its hypertensive urgency table: the department\'s route, unchanged',
        'ED dosing and dilution guide, 3rd edition, January 2026 (Pharmacy Department HKL): chlorpheniramine injection (printed p24) quoted as printed; tranexamic acid by pointer only',
        'ED pharmacy drug list (14 Apr 2025): loratadine, chlorpheniramine and famotidine tablets named, no dose copied',
        'No Malaysian guideline read covers urticaria or angioedema']}]}],
  notesFoot:'Facts from open educational sources in the guide\'s own words, each credited on its step (rule 8, read 22 Dec 2026); the department\'s dosing and dilution guide quoted as printed with its page. Where they differ, each is given with its source; the department\'s choice is under Still to confirm. Not a department protocol, and none of it replaces the ebook\'s anaphylaxis pathway.'
};
P['urticaria'].kinds = {neutral:'What the sources say'};
eduSteps('urticaria');

/* ---------- Early pregnancy: bleeding, pain and vomiting (sources/edu/pregnancy-entry.js, checked in pregnancy-entry-check.md) ---------- */
/* ---------- Early pregnancy: bleeding or pain (ectopic not to miss), and hyperemesis (sources/edu/pregnancy.md) ----------
   Open educational sources read on 22 Dec 2026, admitted under rule 8 on 26 Nov 2026 (facts only, in the guide's own words).
   The KPK circular Bil. 9/2024 leads: a UPT-positive patient without a scan-confirmed intrauterine pregnancy goes to O&G at once,
   and no branch of this entry sends her home. The hCG and discriminatory-zone material is background on its own node. */
const EP_KPK = 'KPK circular Bil. 9/2024, KKM.600-30/3/1 Jld.6 (57), 13 Jun 2024';
const EP_WECT = 'WikEM, Ectopic pregnancy', EP_WVB = 'WikEM, Vaginal bleeding in pregnancy (less than 20 weeks)', EP_WFTA = 'WikEM, First trimester abortion', EP_WAT = 'WikEM, Abortion types', EP_WHCG = 'WikEM, Beta-HCG', EP_WRPT = 'WikEM, Repeat B-hCG levels', EP_WRHO = 'WikEM, Rho(D) immune globulin (relaying ACOG 2024)', EP_WUS = 'WikEM, Ultrasound: pelvic', EP_WSEP = 'WikEM, Septic abortion', EP_WMOL = 'WikEM, Molar pregnancy';
const EP_WHG = 'WikEM, Hyperemesis gravidarum', EP_WOND = 'WikEM, Ondansetron', EP_WWK = 'WikEM, Wernicke-Korsakoff syndrome';
const EP_RB = 'RCEMLearning, Bleeding in Pregnancy (G Kelly, reviewed 6 Mar 2026)', EP_RHG = 'RCEMLearning, Hyperemesis Gravidarum (J Walsh, E Formoy-Walsh, 2025; relaying RCOG Green-top Guideline No. 69)';
const EP_LVB = 'LITFL, Vaginal bleeding: early pregnancy', EP_LMC = 'LITFL, Vaginal bleeding: miscarriage', EP_LECT = 'LITFL, Ectopic pregnancy', EP_LBH = 'LITFL, BHCG, Rhesus D and Progesterone', EP_LAD = 'LITFL, Rhesus D immunoglobulin', EP_LHG = 'LITFL, Hyperemesis gravidarum';
const EP_SEPI = 'St Emlyn\'s, Problems in Early Pregnancy (N May, 2015, modified 2026)', EP_SLP = 'St Emlyn\'s lesson plan, Pain and bleeding in early pregnancy (2026; relaying NICE)';
const EP_KPKSRC = 'Source: ' + EP_KPK + ', quoted as printed, as the guide\'s Abdominal pain department notes carry it.';

P['early-pregnancy'] = {
  title:'Early pregnancy: ectopic, miscarriage and hyperemesis', grp:'cpg', own:true,
  src:'WikEM, RCEMLearning, LITFL and St Emlyn\'s, in the guide\'s own words; the KPK circular Bil. 9/2024 leads',
  lead:'Bleeding or pain in early pregnancy, with the ectopic pregnancy not to miss, miscarriage, anti-D and hyperemesis, from open educational sources read on 22 Dec 2026. The KPK circular Bil. 9/2024 leads: a positive UPT without a scan-confirmed intrauterine pregnancy goes to O&G at once.',
  kw:'ectopic pregnancy ectopic miscarriage keguguran gugur hamil mengandung kehamilan upt hcg threatened anti-d rhesus rhogam hyperemesis gravidarum nvp',
  kinds:{neutral:'What the sources say'},
  start:'menu',
  nodes:{
    menu:{q:'What is it?', hint:'The KPK circular Bil. 9/2024 leads: any girl or woman aged 15 to 49 with lower abdominal pain or vaginal bleeding has a UPT, and a positive UPT without a scan-confirmed intrauterine pregnancy goes to O&G at once. Nothing in this entry offers a way home around it.', opts:[
      ['Bleeding or pain, and she may be pregnant','who'],
      ['Unstable: shocked or bleeding heavily','unst'],
      ['Hyperemesis (vomiting in pregnancy)','hgq'],
      ['Rhesus negative: anti-D','antid'],
      ['Background: hCG and the discriminatory zone (teaching only)','hcg']]},

    who:{step:'Who to test, and what to ask', items:[
      'The KPK circular (Lampiran 1): any girl or woman aged 15 to 49 with lower abdominal pain, vaginal bleeding or both: take the history with the LNMP, examine, and do a urine pregnancy test (UPT), even if she is unmarried, denies sex or has no amenorrhoea',
      'Every woman of reproductive age with lower abdominal pain or PV bleeding should have a pregnancy test (RCEM); consider ectopic in every woman of childbearing age with abdominal or pelvic pain (WikEM)',
      'Ectopic can present as shoulder tip pain, collapse or fainting, diarrhoea or an upset stomach, urinary symptoms or rectal pressure: test these patients too (RCEM)',
      'Contraception, or no missed period, does not exclude pregnancy (St Emlyn\'s lesson plan)',
      'Ask (RCEM): the LMP, gravidity and parity and how earlier pregnancies ended, rhesus status, sexual and contraceptive history, fertility treatment, pelvic surgery',
      'No risk factor does not mean no ectopic: about half have none (WikEM, RCEM); about a third (St Emlyn\'s)',
      'Pregnant after tubal ligation or with an IUD in place: ectopic until proven otherwise, 25 to 50% are (WikEM). After a previous ectopic, recurrence is about 18.5% (RCEM)',
      'Other risk factors (St Emlyn\'s): pelvic inflammatory disease, earlier pelvic surgery, IVF, a coil, the progesterone-only pill',
      'Ectopic: pain usually comes first, then a small bleed; a miscarriage tends to bleed first, then hurt. Pelvic pain in about 90%, usually one side; bleeding in about 70%; over half have no symptoms before rupture; most present about 6 to 8 weeks after the last period (LITFL); about 6 to 7 weeks (St Emlyn\'s)',
      'Measure bleeding in pads: more than one an hour is concerning (WikEM)',
      EP_KPKSRC + ' ' + esrc22(EP_RB + '; ' + EP_WECT + '; ' + EP_SLP + '; ' + EP_SEPI + '; ' + EP_LECT + '; ' + EP_WVB)], next:'stab'},
    stab:{check:'any', q:'Any sign of instability or rupture?', hint:'St Emlyn\'s: collapse, syncope, severe abdominal pain or shoulder tip pain go to gynaecology and do not go home from the ED. WikEM: a slow pulse can occur with significant haemoperitoneum (paradoxical bradycardia).',
      items:['Low blood pressure, with a fast pulse or a relatively slow one (LITFL)','Collapse, a faint or syncope','Severe abdominal pain, or shoulder tip pain','Peritonism or cervical motion tenderness (WikEM: high risk, 29% in its bedside estimate)','Heavy bleeding: more than one pad an hour, which WikEM calls concerning'],
      opts:[['One or more','unst'],['None','upt']]},
    unst:{end:'admit', title:'Unstable or high risk: resuscitate and call O&G now', items:[
      'This patient does not belong in the Green Zone: uptriage by the department\'s rules',
      'The KPK circular (3.2): every suspected ectopic pregnancy is an emergency, handled "dengan kadar SEGERA (urgency)"',
      'High risk on WikEM\'s bedside estimate: contact O&G at once (WikEM)',
      'Heavy bleeding: group and save, with a crossmatch of at least 4 units (RCEM)',
      'Unstable: never sent out of the ED for a scan (LITFL); a positive test or hCG result is not necessarily needed to get her to theatre (St Emlyn\'s); never wait for serial hCG while she deteriorates (St Emlyn\'s lesson plan)',
      'A bedside scan may show free fluid (WikEM: look at the hepatorenal recess), but a negative or unclear scan does not exclude ectopic (St Emlyn\'s lesson plan)',
      'Low blood pressure with a relatively slow pulse may be cervical shock (LITFL): products of conception, blood or a foreign body caught in the os cause a vagal slowing of the pulse and a fall in blood pressure (RCEM)',
      'Cervical shock: remove the tissue from the os with a speculum and sponge forceps (RCEM); this comes first, before IV fluids, blood or tranexamic acid (St Emlyn\'s). A speculum examination is required with heavy bleeding or shock (LITFL), by a clinician competent in it (RCEM)',
      'Tissue obtained: send it to pathology, to rule out trophoblastic disease (WikEM)',
      'Bleeding that goes on once miscarriage is clear: the sources name uterotonics (ergometrine, LITFL; ergometrine and oxytocin, RCEM). Whether the ED gives one, and which, is under Still to confirm; the dosing and dilution guide indexes oxytocin 10 units/ml (printed pp 149 to 150) and Syntometrine (printed p151)',
      'Most ectopic pregnancies are admitted or go to theatre (WikEM); definitive care is the gynaecology team\'s (RCEM)'],
      links:[['#abdominal-pain','The KPK circular: Abdominal pain, Dept notes'],['#abdo-handbook--pg0','Handbook: resuscitate, crossmatch, call O&G'],['#gz-rules--glance','The Green Zone at a glance']],
      gap:'Source: ' + EP_KPK + ', 3.2, quoted as printed. ' + esrc22(EP_WECT + '; ' + EP_RB + '; ' + EP_LECT + '; ' + EP_LMC + '; ' + EP_LVB + '; ' + EP_SEPI + '; ' + EP_SLP + '; ' + EP_WUS + '; ' + EP_WVB) + ' The department\'s O&G route, and uterotonics in the ED, are under Still to confirm.'},

    upt:{q:'Urine pregnancy test (UPT)?', hint:'Urine hCG is about 96% sensitive for ectopic, serum close to 100%; 1 to 35% of ectopics have an hCG under 100 units, which a urine test may miss (St Emlyn\'s). Put no blood on a urine-only stick (St Emlyn\'s lesson plan, 2026; its 2015 post accepted it). hCG can stay detectable for 4 to 6 weeks after a pregnancy ends (WikEM).',
      opts:[['Positive','scan'],['Negative','neg']]},
    neg:{end:'neutral', title:'UPT negative: ectopic less likely, not excluded', items:[
      'A urine test is quicker but less reliable than a serum result (LITFL); serum hCG is close to 100% sensitive for ectopic (St Emlyn\'s)',
      'If an urgent serum beta-hCG is sent, tell the core laboratory first (pathology letter, 19 Mar 2026); when to send one is not in the sources read',
      'Not pregnant: the ebook\'s abdominal pain pathway is the department\'s route; its red-flag table lists ectopic pregnancy, miscarriage, ovarian torsion and PID for a woman of childbearing age'],
      links:[['#blood-tests--bhcg','Urgent beta-hCG: call the lab first'],['#abdominal-pain','Abdominal pain (ebook)']],
      gap:esrc22(EP_LECT + '; ' + EP_SEPI) + ' Not in the sources read: when to send a serum hCG after a negative urine test; the department\'s practice is under Still to confirm.'},

    scan:{step:'UPT positive: scan, and refer unless an intrauterine pregnancy is certain', fig:'memo-kpk-ectopic', items:[
      'The KPK circular (Lampiran 1): UPT positive: "Buat pemeriksaan ultrasound (USG)", do an ultrasound',
      'Not an intrauterine pregnancy, or unsure: "Rujuk Hospital / Pakar O&G dengan SEGERA", refer to hospital or the O&G specialist at once. The circular prints no hCG threshold and no wait at home',
      'Why (2.2 b): staff failed to diagnose ectopic pregnancies when ultrasound findings were read as an intrauterine pregnancy',
      'A pseudosac can be mistaken for a true gestational sac in an ectopic pregnancy (WikEM)',
      'An empty uterus with free fluid or an adnexal mass: ectopic (WikEM)',
      'An intrauterine pregnancy without fertility treatment: WikEM counts ectopic ruled out (a heterotopic one under 1 in 30,000); LITFL says it does not absolutely exclude one. Heterotopic pregnancy: about 1 in 4000 generally; after IVF 1 in 100 (WikEM); after assisted reproduction 1 in 100 to 1 in 500 (LITFL)',
      'The department: gynaecology cases in the ED are not sent to HTA for a scan (the guide\'s Other departments step, from the interdepartment referral reminder of 17 May 2022 and memo HKL/JK/98/188/3(17)23 of 1 Sep 2023)',
      EP_KPKSRC + ' ' + esrc22(EP_WUS + '; ' + EP_WVB + '; ' + EP_WECT + '; ' + EP_LECT)], next:'scanq'},
    scanq:{q:'What did the scan show?', hint:'Only a certain intrauterine pregnancy takes the second answer. An empty uterus after bleeding that looks complete is still "not intrauterine" here: without an earlier scan, RCEM confirms a complete miscarriage with a scan and a serum hCG. Whether an intrauterine pregnancy seen on an earlier scan counts is under Still to confirm.',
      opts:[['Not intrauterine, empty, unknown location, or unsure','ref'],['A certain intrauterine pregnancy','mc']]},
    ref:{end:'refer', title:'Refer to O&G at once (SEGERA)', fig:'memo-kpk-ectopic', items:[
      'The KPK circular, Lampiran 1: UPT positive, and the scan shows no intrauterine pregnancy or is unsure: "Rujuk Hospital / Pakar O&G dengan SEGERA"',
      'This guide offers no way home with a repeat hCG here: the circular prints none. The hCG figures in the educational sources are background only',
      'One hCG value cannot locate a pregnancy (WikEM, St Emlyn\'s lesson plan); a negative or unclear bedside scan does not exclude ectopic (St Emlyn\'s lesson plan)',
      'An urgent serum beta-hCG, if O&G ask for one: tell the core laboratory first (pathology letter, 19 Mar 2026)',
      'Rhesus status: see the anti-D step, where the sources differ'],
      links:[['#abdominal-pain','The KPK circular: Abdominal pain, Dept notes'],['#early-pregnancy--hcg','Background: hCG and the discriminatory zone'],['#blood-tests--bhcg','Urgent beta-hCG: call the lab first'],['#referral-rules--dept','Gynaecology cases: no HTA scan'],['#safe-practice--abd','Abdominal pain habits: the LMP'],['#abdo-handbook--pg2','Handbook: pregnancy of unknown location'],['#early-pregnancy--antid','Rhesus negative: anti-D']],
      gap:'Source: ' + EP_KPK + ', Lampiran 1, quoted as printed, as the guide\'s Abdominal pain department notes carry it. ' + esrc22(EP_WRPT + '; ' + EP_SLP) + ' Whether the department ever lets a UPT-positive patient without a scan-confirmed intrauterine pregnancy go home is under Still to confirm.'},

    mc:{step:'Intrauterine pregnancy: which kind of miscarriage, if any', items:[
      'Bleeding in the first trimester is common, in up to 30% of pregnancies, and 50 to 80% go on to a normal pregnancy (RCEM)',
      'Threatened: bleeding or cramping in a continuing pregnancy (RCEM)',
      'Inevitable: bleeding with the cervical os open (St Emlyn\'s)',
      'Incomplete: products of conception left in the uterus and the os open; at risk of haemorrhage and infection (RCEM)',
      'Complete: the os closed (RCEM). An empty uterus is the circular\'s branch: refer, as above',
      'The KPK circular (Lampiran 1), intrauterine pregnancy seen: "Lakukan siasatan termasuk ultrasound untuk mengesan penyebab yang lain sekiranya perlu", look for other causes, with ultrasound if needed. It prints no further route for miscarriage',
      'Open or closed: whether a finger passes the internal os (WikEM); a speculum examination case by case, by a clinician competent in it (RCEM)',
      'Do not tell her she has definitely miscarried without good evidence (St Emlyn\'s); a story of passing "tissue" is unreliable (LITFL)',
      'Septic miscarriage: fever and a foul-smelling discharge (RCEM); she may be unwell with or without fever, with ongoing pain and bleeding, and the pregnancy test may still be positive (St Emlyn\'s)',
      'Where miscarriage ends, by definition: before 20 completed weeks, or under 400 g if the gestation is unknown (LITFL), before 23 completed weeks (RCEM), under 24 weeks (St Emlyn\'s)',
      'Very high hCG (over 100,000 mIU/mL) should raise concern for a molar pregnancy (WikEM)',
      esrc22(EP_RB + '; ' + EP_SEPI + '; ' + EP_WFTA + '; ' + EP_LMC + '; ' + EP_LVB + '; ' + EP_WHCG)], next:'iup'},
    iup:{check:'any', q:'With the intrauterine pregnancy seen: any reason for O&G now?', hint:'WikEM admits with life-threatening bleeding, a surgical abdomen, haemodynamic instability, sepsis or a suspected molar pregnancy. RCEM: an incomplete miscarriage risks haemorrhage and infection.',
      items:['The os open: an inevitable or incomplete miscarriage','Heavy bleeding: more than one pad an hour, which WikEM calls concerning','Fever, a foul discharge, or unwell: possible septic miscarriage','Severe or worsening pain, or a surgical abdomen','Fertility treatment (IVF): a heterotopic pregnancy is commoner','A suspected molar pregnancy'],
      opts:[['One or more','iupog'],['None: os closed, light bleeding, well','threat']]},
    iupog:{end:'refer', title:'Refer to O&G', items:[
      'Admit (WikEM): life-threatening bleeding, a surgical abdomen, haemodynamic instability, sepsis, or suspected trophoblastic disease',
      'Septic miscarriage: an early O&G consult; most need evacuation of any remaining products (WikEM)',
      'Antibiotics for septic miscarriage: WikEM lists a regimen, not copied here; the National Antimicrobial Guideline, A6 section 3 (septic miscarriage), by name',
      'Uterotonics and misoprostol appear in the sources (LITFL, RCEM, WikEM); whether the ED gives either is under Still to confirm',
      'Offer analgesia, sanitary pads, blankets and, if possible, privacy (RCEM)',
      'Rhesus status: see the anti-D step'],
      links:[['#early-pregnancy--antid','Rhesus negative: anti-D'], ['https://sites.google.com/moh.gov.my/nag/contents/section-a-adult/a6-obstetrics-gyneacological-infections', 'National Antimicrobial Guideline, A6: obstetric and gynaecological infections', 1]],
      gap:esrc22(EP_WVB + '; ' + EP_WFTA + '; ' + EP_WSEP + '; ' + EP_RB + '; ' + EP_LMC + '; ' + EP_LVB) + ' Antibiotics: the National Antimicrobial Guideline by section name and link only; no regimen is copied. The KPK circular\'s intrauterine arm says only to look for other causes. The sources read name no ED route for an open os, or for IVF with a pregnancy in the uterus: sending these to O&G is the guide\'s reading, under Still to confirm.'},
    threat:{end:'discharge', title:'Threatened miscarriage, os closed and well: home with early O&G follow-up', items:[
      'After a short observation, if stable: home with pain relief and close O&G follow-up for a repeat scan (WikEM)',
      'Outlook: under 11 weeks with a fetal heartbeat, 90% go to term; at 11 to 20 weeks, 50% (WikEM). About half go on to an inevitable miscarriage (St Emlyn\'s)',
      'Return advice (the Advice tab): heavy bleeding, soaking a pad every 1 to 2 hours, worse pain, or fever and a discharge (WikEM, LITFL); severe pain, collapse or heavy bleeding whatever an earlier test showed (St Emlyn\'s lesson plan)',
      'Name on the advice a service she can actually reach (St Emlyn\'s lesson plan)',
      'If unsure which word to use, use hers for the pregnancy (baby, fetus, pregnancy) (RCEM); many believe a miscarriage is their fault, which it is not (St Emlyn\'s); psychological support may be needed (LITFL)',
      'Rhesus negative: see the anti-D step, where the sources differ'],
      links:[['#early-pregnancy--antid','Rhesus negative: anti-D']],
      gap:esrc22(EP_WFTA + '; ' + EP_WAT + '; ' + EP_SEPI + '; ' + EP_SLP + '; ' + EP_LMC + '; ' + EP_RB) + ' The KPK circular\'s intrauterine arm says only to look for other causes, and prints no follow-up. Which O&G clinic follows her up at HKL, and how soon, is under Still to confirm.'},

    antid:{end:'neutral', title:'Rhesus negative: anti-D, where the sources differ', items:[
      'Timing: as soon as possible and always within 72 hours of the sensitising event (RCEM); given up to 10 days after, it may still give some protection (RCEM, LITFL)',
      'RCEM: under 12 weeks, only after an ectopic or molar pregnancy, a termination, or heavy, repeated or painful bleeding as 12 weeks approaches, at a minimum of 250 IU with no Kleihauer test; a second list on the same page gives it for heavy, repeated or painful bleeding in the first trimester. Dose: 250 IU before 20 weeks, 500 IU after, IM into the deltoid',
      'RCEM: not needed after a complete miscarriage before 12 weeks, for bleeding before 12 weeks with a pregnancy that stays viable, or when already sensitised',
      'WikEM (relaying ACOG 2024): no routine Rh testing or anti-D for pregnancy loss under 12 weeks, with trauma and ectopic as possible exceptions; 50 micrograms IM (citing UpToDate), and the standard 300 micrograms does no harm. WikEM\'s ectopic page still says anti-D for every Rh-negative woman',
      'St Emlyn\'s lesson plan (relaying NICE, June 2026): no anti-D for miscarriage or ectopic up to 11+6 weeks',
      'LITFL (Australian practice): 250 IU (50 micrograms) in the first trimester, 625 IU (125 micrograms) beyond it; the KEMH guideline it cites gives it for threatened miscarriage, while many sources find too little evidence before 12 weeks. LITFL\'s BHCG page gives it for miscarriage and threatened miscarriage after 12 weeks',
      'Before giving it: check Rhesus D antigen and antibody status; anti-D is a blood product, so get informed consent (LITFL)',
      'The department\'s dosing and dilution guide lists Anti RhD Immunoglobulin 1500 IU (300 mcg)/2 ml (printed p13) for incompatible transfusions of Rh(D)-positive red cells, and prints "Not available in HKL": Pharmacy loans it from Hospital Tunku Azizah',
      'None of these figures is the department\'s: who gives anti-D, for which events and how much is under Still to confirm'],
      links:[['#dilution','ED dosing and dilution guide: anti-D']],
      gap:esrc22(EP_RB + '; ' + EP_WRHO + '; ' + EP_WVB + '; ' + EP_WECT + '; ' + EP_SLP + '; ' + EP_LAD + '; ' + EP_LBH + '; ' + EP_LMC) + ' No Malaysian anti-D guidance was found in this search.'},

    hcg:{end:'neutral', title:'Background: hCG and the discriminatory zone (teaching only)', items:[
      'The circular leads: a positive UPT without a scan-confirmed intrauterine pregnancy goes to O&G at once (the Refer step). The circular prints no hCG threshold and no wait at home, and nothing here is a route home',
      'A single hCG cannot tell an intrauterine from an ectopic pregnancy (WikEM, St Emlyn\'s lesson plan); do not use the hCG to decide whether to scan (WikEM)',
      'Below the zone an empty uterus or clear adnexa rule out neither an early normal pregnancy nor an early ectopic (LITFL)',
      'The discriminatory zone (the hCG above which a scan should show a sac) differs by source: over 1,500 to 3,000 mIU/ml, and over 6000 mIU/ml for a transabdominal scan (WikEM, ectopic page); 1,500 to 3,500 mIU/mL depending on institution (WikEM, repeat hCG); over 1500 pelvic and over 3000 abdominal (WikEM, bleeding page); 1000 to 2000 IU/L (RCEM); over 1500 IU/L (LITFL)',
      'A repeat at 48 hours: the minimum rise in a normal pregnancy is 49% from under 1,500, 40% from 1,500 to 3,000 and 33% from over 3,000 mIU/mL (WikEM, repeat hCG); WikEM\'s bleeding and abortion pages print 66%',
      'About 21% of ectopics have a normal rise; a miscarriage is expected to fall by more than 21 to 35% in 48 hours (WikEM)',
      'A rise under 20%, or a fall, at 48 hours is 100% sensitive for a failed pregnancy or an ectopic, but cannot tell them apart; over 50,000, ectopic is very unlikely (LITFL)',
      'WikEM (US practice, not this department\'s): a stable patient with no intrauterine pregnancy seen, an hCG below the zone and little or no pain goes home with close follow-up and a repeat hCG at 48 hours. The circular prints no such path',
      'A known ectopic that gynaecology manage expectantly, usually with a falling hCG, can still rupture (RCEM); pain about a week after methotrexate is common (30 to 60%) but still needs a scan for rupture (WikEM)',
      'Scan signs, for the specialist: of an abnormal pregnancy, a sac over 10 mm without a yolk sac, or over 18 mm without a fetal pole (WikEM); of a failed pregnancy, a crown-rump length over 6 to 10 mm with no heartbeat, or a sac over 20 to 25 mm with no pole (LITFL)',
      'The uterus can be seen on an abdominal scan from about 10 weeks (WikEM); the fetal heart is audible by Doppler from 10 weeks (RCEM)'],
      links:[['#early-pregnancy--ref','Refer to O&G: the circular'],['#abdominal-pain','The KPK circular: Abdominal pain, Dept notes']],
      gap:esrc22(EP_WECT + '; ' + EP_WRPT + '; ' + EP_WVB + '; ' + EP_WFTA + '; ' + EP_WUS + '; ' + EP_RB + '; ' + EP_LECT + '; ' + EP_LBH + '; ' + EP_LVB + '; ' + EP_SLP) + ' Background only: the KPK circular Bil. 9/2024 leads, and the department\'s practice is under Still to confirm.'},

    hgq:{q:'Vomiting in pregnancy: any abdominal pain or vaginal bleeding?', hint:'Abdominal pain is highly unusual in hyperemesis and should prompt another diagnosis (WikEM); ask about pain, urinary symptoms and fever (RCEM). Pain or bleeding in a girl or woman aged 15 to 49 is the circular\'s branch.',
      opts:[['Yes: pain or bleeding','who'],['No','hg1']]},
    hg1:{step:'Is it hyperemesis, and what else could it be?', items:[
      'Nausea and vomiting of pregnancy: starting before 16 weeks, with no other cause; hyperemesis gravidarum is its severe form, interfering with quality of life and normal eating and drinking, in about 0.3 to 3.6% of pregnant women (RCEM)',
      'Other definitions: intractable vomiting with at least one of weight loss, volume depletion, low potassium or ketones in the blood (WikEM); onset before 20 weeks, ketosis, weight loss over 5% of pre-pregnancy weight (LITFL)',
      'Timing: onset in weeks 4 to 7, a peak at week 9, gone by week 20 in 90% (RCEM); LITFL: begins by 9 to 10 weeks, peaks at 11 to 13',
      'A diagnosis of exclusion (LITFL). Other causes include pyelonephritis, appendicitis, a molar pregnancy and thyrotoxicosis (WikEM); a molar pregnancy causes hyperemesis in 10 to 25% (WikEM)',
      'Ask (RCEM): regular medicines and recreational drugs, especially cannabis; conditions made worse by dehydration or missed medicines, such as diabetes or epilepsy',
      'Severity: RCEM uses PUQE (mild, moderate, severe) and HELP (to track the response); their items and points are not in the sources read',
      'Not scanned yet: a pelvic scan may be needed for viability, twins or a molar pregnancy (RCEM). Whether she may go home before a scan is in neither the circular nor the sources read (Still to confirm)',
      esrc22(EP_RHG + '; ' + EP_WHG + '; ' + EP_LHG + '; ' + EP_WMOL)], next:'hgtx'},
    hgtx:{step:'Tests, fluids and thiamine', items:[
      'Tests (RCEM): FBC, U&E, a venous blood gas or bedside glucose, looking for DKA in type 1 diabetes. WikEM: signs of dehydration and low potassium. LITFL: LFTs often raised (abnormal in up to 50%), TSH often suppressed',
      'Urine ketones: RCEM (2025) says they do not show how dehydrated she is and should no longer be used; WikEM and LITFL still use them (LITFL grades by 1+ and 2+)',
      'Many can be treated at home: oral antiemetics, oral fluids, eating little and often, rest and time off work (RCEM)',
      'IV fluid: 0.9% sodium chloride with potassium chloride; no dextrose, which risks Wernicke\'s encephalopathy (RCEM). WikEM (US) uses D5NS with ketonuria. Volume, rate and the potassium dose are not in the sources read',
      'Thiamine before glucose in anyone at risk who needs dextrose (WikEM)',
      'Thiamine to prevent Wernicke\'s: 100 mg by mouth three times a day, or IV Pabrinex (RCEM); 100 mg by mouth daily if vomiting is severe or prolonged (LITFL). WikEM\'s high IV doses are for treating established Wernicke\'s, not prevention',
      'The department\'s dosing and dilution guide has thiamine HCl 200 mg/2 ml injection (printed pp 215 to 216) and Parentrovite, a vitamin B and C injection (printed p130); Pabrinex is on neither it nor the ED pharmacy list, and whether Parentrovite stands in for it is under Still to confirm',
      'Steroids are third line, for O&G to consider, not for the ED to start without specialist input (RCEM; LITFL: only in consultation with O&G)',
      'Also (RCEM): a PPI such as omeprazole for reflux; a pregnancy VTE risk assessment for every patient; ask about mood: in one UK survey 25% with hyperemesis reported suicidal thoughts, 6% regularly',
      esrc22(EP_RHG + '; ' + EP_WHG + '; ' + EP_LHG + '; ' + EP_WWK)], next:'hgdrug'},
    hgdrug:{step:'Antiemetics: what each source lists', items:[
      'The absolute risk of these drugs is low, and the benefit outweighs leaving the vomiting untreated; drugs of different classes can be combined when one is not enough (RCEM)',
      'RCEM first line: cyclizine 50 mg PO, IM or IV 8 hourly; prochlorperazine 5 to 10 mg 6 to 8 hourly PO (or 3 mg buccal), 12.5 mg 8 hourly IM or IV, 25 mg PR daily; promethazine 12.5 to 25 mg 4 to 8 hourly PO, IM or IV; chlorpromazine 10 to 25 mg 4 to 6 hourly PO, IM or IV; doxylamine with pyridoxine (Xonvea) 20/20 mg at night, adding 10/10 mg in the morning and 10/10 mg at lunchtime if needed',
      'RCEM second line: metoclopramide 5 to 10 mg 8 hourly PO, IV, IM or SC; domperidone 10 mg 8 hourly PO, 30 mg 12 hourly PR; ondansetron 4 mg 8 hourly or 8 mg 12 hourly PO, 8 mg over 15 minutes 12 hourly IV, 16 mg daily PR',
      'LITFL lists, for mild cases, pyridoxine 50 mg up to four times a day or 200 mg at night and metoclopramide 10 mg three times a day (at most 30 mg a day, for 5 days or less); for moderate or severe cases, metoclopramide 10 mg IV or IM 8 hourly, ondansetron 4 mg PO, IV or IM 8 to 12 hourly, prochlorperazine 12.5 mg IM 8 hourly and chlorpromazine 25 to 50 mg IV or IM 6 to 8 hourly (at most 75 mg a day, as printed)',
      'WikEM gives a stepwise US list (relaying ACOG 2015), from vitamin B6 and doxylamine up to methylprednisolone or ondansetron: see its page',
      'Ondansetron in the first trimester: a very small rise in orofacial clefts, from 11 to 14 per 10,000 births (RCEM); WikEM: consider avoiding it in the first trimester',
      'Metoclopramide: a small risk of extrapyramidal effects and oculogyric crisis, so second line (RCEM)',
      'In the department: the dosing and dilution guide has metoclopramide 10 mg/2 ml (printed p124), ondansetron 4 mg/2 ml (p147), prochlorperazine 12.5 mg/ml (p172), promethazine 50 mg/2 ml (p173) and pyridoxine 100 mg/2 ml (pp 179 to 180) injections; the ED pharmacy list has metoclopramide 10 mg and prochlorperazine 5 mg tablets',
      'Not on the ED pharmacy list or in the dosing and dilution guide: cyclizine, chlorpromazine, domperidone, doxylamine (Xonvea) and dimenhydrinate',
      'Which drug, in which order, is the department\'s choice: under Still to confirm',
      esrc22(EP_RHG + '; ' + EP_LHG + '; ' + EP_WHG + '; ' + EP_WOND)], next:'hgdisp'},
    hgdisp:{check:'any', q:'Hyperemesis: any reason to admit?', hint:'The sources\' lists, joined. Weight loss differs: over 5% (RCEM) or over 10% of pre-pregnancy weight (WikEM).',
      items:['Cannot keep oral intake down, or intractable vomiting (RCEM, WikEM)','Not responding to treatment in the ED or as an outpatient (RCEM)','Clinically dehydrated (RCEM)','Weight loss over 5% (RCEM) or over 10% (WikEM)','Ketones or electrolytes still abnormal after fluids (WikEM)','Complications, or an illness made worse by the vomiting, such as a UTI, epilepsy, diabetes, HIV, hypoadrenalism or a psychiatric disorder (RCEM)','The diagnosis is uncertain (WikEM)','IV antiemetics still needed (LITFL)'],
      opts:[['One or more','hgadm'],['None, and a scan has already confirmed an intrauterine pregnancy','hgdc'],['None, but no scan yet','scan']]},
    hgadm:{end:'admit', title:'Hyperemesis: admit', items:[
      'RCEM, WikEM and LITFL each admit for the reasons ticked; LITFL: a full ward admission for persistent vomiting, weight loss, or when IV antiemetics are needed',
      'Steroids are for O&G to consider (RCEM, LITFL)',
      'Abdominal pain or bleeding: the early pregnancy route, and the KPK circular with it'],
      links:[['#early-pregnancy--who','Bleeding or pain: who to test']],
      gap:esrc22(EP_RHG + '; ' + EP_WHG + '; ' + EP_LHG) + ' Which team admits hyperemesis at HKL (O&G or medical) is under Still to confirm.'},
    hgdc:{end:'discharge', title:'Hyperemesis, keeping fluids down, intrauterine pregnancy already confirmed on a scan: home', items:[
      'Only once a scan has confirmed an intrauterine pregnancy: this entry keeps the KPK circular\'s scan first for every UPT-positive patient. Not scanned yet: the scan step first; whether she may go home before a scan is in neither the circular nor the sources read (Still to confirm)',
      'A clear diagnosis and keeping oral fluids down (WikEM)',
      'Mild: a trial of IV fluids in the ED and reassessment; home if improved, with GP follow-up (LITFL)',
      'Oral antiemetics, oral fluids, eating little and often, rest and time off work (RCEM)'],
      links:[['#early-pregnancy--scan','UPT positive: scan first']],
      gap:esrc22(EP_WHG + '; ' + EP_LHG + '; ' + EP_RHG) + ' Return advice for hyperemesis is not in the sources read. Going home before a scan has confirmed an intrauterine pregnancy is under Still to confirm.'}
  },
  advice:[
    'Bleeding in early pregnancy: come back at once if you are soaking a pad every 1 to 2 hours, your pain gets worse, or you have a fever and a discharge.',
    'Come back at once with severe pain, fainting or heavy bleeding, even if an earlier test was reassuring.',
    'Bleeding in early pregnancy: keep your follow-up appointment for the repeat scan.'],
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'Ectopic and miscarriage', src:'The sources on each step, read 22 Dec 2026', items:[
        'Going home with a scan that shows no intrauterine pregnancy: WikEM (US) allows a stable patient home with a 48-hour hCG; the KPK circular sends her to O&G at once, and leads',
        'Discriminatory zone: 1,500 to 3,000 or 3,500 mIU/ml, 1500 pelvic or 3000 abdominal, 6000 transabdominal (WikEM pages), 1000 to 2000 IU/L (RCEM), 1500 IU/L (LITFL)',
        'Repeat hCG at 48 hours: 49%, 40% or 33% minimum rise by starting level (WikEM template) against 66% (WikEM bleeding and abortion pages); under 20% or a fall (LITFL)',
        'An intrauterine pregnancy without fertility treatment: ectopic ruled out (WikEM) against not absolutely excluded (LITFL)',
        'Ectopic with no risk factor: about half (WikEM, RCEM), about a third (St Emlyn\'s)',
        'Miscarriage ends: 20 weeks, or 400 g if the gestation is unknown (LITFL), 23 completed weeks (RCEM), 24 weeks (St Emlyn\'s)',
        'Threatened miscarriage: 90% to term under 11 weeks with a heartbeat and 50% at 11 to 20 weeks (WikEM) against about half becoming inevitable (St Emlyn\'s)',
        'Blood on a urine stick: accepted (St Emlyn\'s, 2015) against not (St Emlyn\'s lesson plan, 2026)']},
      {h:'Anti-D before 12 weeks', src:'Read 22 Dec 2026', items:[
        'RCEM: for ectopic, molar, termination and heavy, repeated or painful bleeding (as 12 weeks approaches, in one of its two lists); 250 IU before 20 weeks, 500 IU after',
        'WikEM (relaying ACOG 2024): none routinely, trauma and ectopic possible exceptions; 50 or 300 micrograms. Its ectopic page: every Rh-negative woman',
        'LITFL: 250 IU first trimester, 625 IU beyond (its BHCG page: miscarriage and threatened miscarriage after 12 weeks)',
        'St Emlyn\'s (relaying NICE, June 2026): none for miscarriage or ectopic up to 11+6 weeks']},
      {h:'Hyperemesis', src:'Read 22 Dec 2026', items:[
        'Onset before 16 weeks (RCEM) or 20 weeks (LITFL); peak at 9 weeks (RCEM) or 11 to 13 (LITFL)',
        'Urine ketones: no longer used (RCEM) against used (WikEM, LITFL)',
        'IV fluid: 0.9% saline with KCl, no dextrose (RCEM), against D5NS with ketonuria (WikEM)',
        'Weight loss to admit: over 5% (RCEM) against over 10% (WikEM); LITFL puts over 5% in its definition, not its admission reasons',
        'Ondansetron: second line (RCEM), late in the steps (WikEM), moderate or severe (LITFL)',
        'Thiamine: 100 mg three times a day or IV Pabrinex (RCEM) against 100 mg daily (LITFL)']}]},
    {l:'Sources', notes:[
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read 22 Dec 2026', items:[
        'WikEM: Ectopic pregnancy; Vaginal bleeding in pregnancy (less than 20 weeks); First trimester abortion; Abortion types; Beta-HCG; Repeat B-hCG levels; Rho(D) immune globulin; Ultrasound: pelvic; Septic abortion; Molar pregnancy; Hyperemesis gravidarum; Ondansetron; Wernicke-Korsakoff syndrome. wikem.org, CC BY-SA 4.0',
        'RCEMLearning (Royal College of Emergency Medicine): Bleeding in Pregnancy; Hyperemesis Gravidarum. rcemlearning.co.uk, CC BY-NC 3.0',
        'LITFL: Vaginal bleeding, early pregnancy; Vaginal bleeding, miscarriage; Ectopic pregnancy; BHCG, Rhesus D and Progesterone; Rhesus D immunoglobulin; Hyperemesis gravidarum. litfl.com, CC BY-NC-SA 4.0',
        'St Emlyn\'s: Problems in Early Pregnancy; lesson plan, Pain and bleeding in early pregnancy. stemlynsblog.org, CC BY-NC-SA 4.0',
        'Where a page relays a guideline the guide does not use directly (ACOG, RCOG, NICE, BCSH), its step says so',
        'Each in the guide\'s own words, credited to its source; none endorses this guide'],
        refs:[['WikEM, Ectopic pregnancy','https://wikem.org/wiki/Ectopic_pregnancy'],['WikEM, Vaginal bleeding in pregnancy (less than 20 weeks)','https://wikem.org/wiki/Vaginal_bleeding_in_pregnancy_(less_than_20wks)'],['WikEM, First trimester abortion','https://wikem.org/wiki/First_trimester_abortion'],['WikEM, Abortion types','https://wikem.org/wiki/Template:Abortion_types'],['WikEM, Beta-HCG','https://wikem.org/wiki/Beta-HCG'],['WikEM, Repeat B-hCG levels','https://wikem.org/wiki/Template:Repeat_B-hCG_levels'],['WikEM, Rho(D) immune globulin','https://wikem.org/wiki/Rho(D)_immune_globulin'],['WikEM, Ultrasound: pelvic','https://wikem.org/wiki/Ultrasound:_pelvic'],['WikEM, Septic abortion','https://wikem.org/wiki/Septic_abortion'],['WikEM, Molar pregnancy','https://wikem.org/wiki/Molar_pregnancy'],['WikEM, Hyperemesis gravidarum','https://wikem.org/wiki/Hyperemesis_gravidarum'],['WikEM, Ondansetron','https://wikem.org/wiki/Ondansetron'],['WikEM, Wernicke-Korsakoff syndrome','https://wikem.org/wiki/Wernicke-Korsakoff_syndrome'],['RCEMLearning, Bleeding in Pregnancy','https://www.rcemlearning.co.uk/reference/bleeding-in-pregnancy/'],['RCEMLearning, Hyperemesis Gravidarum','https://www.rcemlearning.co.uk/reference/hyperemesis-gravidarum/'],['LITFL, Vaginal bleeding: early pregnancy','https://litfl.com/vaginal-bleeding-early-pregnancy/'],['LITFL, Vaginal bleeding: miscarriage','https://litfl.com/vaginal-bleeding-miscarriage/'],['LITFL, Ectopic pregnancy','https://litfl.com/ectopic-pregnancy-ffs/'],['LITFL, BHCG, Rhesus D and Progesterone','https://litfl.com/bhcg-rhesus-d-and-progesterone/'],['LITFL, Rhesus D immunoglobulin','https://litfl.com/rhesus-d-immunoglobulin/'],['LITFL, Hyperemesis gravidarum','https://litfl.com/hyperemesis-gravidarum/'],['St Emlyn\'s, Problems in Early Pregnancy','https://www.stemlynsblog.org/problems-early-pregnancy-induction/'],['St Emlyn\'s, Pain and bleeding in early pregnancy (lesson plan)','https://www.stemlynsblog.org/lesson-plan-problems-in-early-pregnancy-induction/'],['The department\'s dosing and dilution guide: anti-D, antiemetics, thiamine','#dilution']]},
      {h:'Malaysian and department sources', src:'MOH; HKL', items:[
        EP_KPK + ': Lampiran 1 and 3.2, quoted as printed; it leads this entry, and its pages are on the guide\'s Abdominal pain department notes',
        'Pathology letter HKL/PAT/98/180/4(39) Jld. 12, 19 Mar 2026: urgent beta-hCG',
        'Interdepartment referral reminder, 17 May 2022, and memo HKL/JK/98/188/3(17)23, 1 Sep 2023 (the guide\'s Other departments step): gynaecology cases are not sent to HTA for a scan',
        'The department\'s dosing and dilution guide (3rd edition, January 2026) and the ED pharmacy list (14 Apr 2025): which drugs are listed, with printed pages',
        'No Malaysian guideline on early pregnancy bleeding, anti-D or hyperemesis was read for this entry; none of the 109 Academy CPGs covers them']}]}],
  notesFoot:'Facts from open educational sources in the guide\'s own words, each credited on its step (rule 8; the sources admitted 26 Nov 2026, these pages read 22 Dec 2026). The KPK circular Bil. 9/2024 leads. Where the sources differ, each is given with its source; the department\'s choice is under Still to confirm. Not a department protocol, and none of it replaces the ebook.'
};
eduSteps('early-pregnancy');

/* ---------- Urinary infection and pyelonephritis (sources/edu/uti-entry.js, checked in uti-entry-check.md) ---------- */
/* ---------- Urinary tract infection and pyelonephritis in adults (sources/edu/uti.md) ----------
   Open educational sources read on 22 Dec 2026, admitted under rule 8 on 26 Nov 2026 (facts only, in the guide's own words).
   No Malaysian source read speaks on diagnosis, dipstick, culture, imaging or who goes home. Antibiotics: the National
   Antimicrobial Guideline by section name and link only (its home page forbids copying); no regimen is copied. The ebook's
   renal colic pathway stays the department's route for stones. */
const UTI_WC = 'WikEM, Acute cystitis', UTI_WP = 'WikEM, Pyelonephritis', UTI_WUA = 'WikEM, Urine analysis', UTI_WEPN = 'WikEM, Emphysematous pyelonephritis', UTI_WPRO = 'WikEM, Prostatitis';
const UTI_LP = 'LITFL, Pyelonephritis (J Rogers, J Hayes, 2025)', UTI_LU = 'LITFL, Urosepsis (C Nickson)';
const UTI_R = 'RCEMLearning, Urinary Tract Infections (A Parfitt, modified 16 Mar 2026)', UTI_RP = 'RCEMLearning, Medical Assessment of the Pregnant Patient in the ED';
const UTI_NAG_A17 = ['https://sites.google.com/moh.gov.my/nag/contents/section-a-adult/a17-urinary-tract-infections', 'National Antimicrobial Guideline, A17: urinary tract infections', 1];
const UTI_NAG_A12 = ['https://sites.google.com/moh.gov.my/nag/contents/section-a-adult/a12-sepsis', 'National Antimicrobial Guideline, A12: sepsis', 1];
const UTI_NAG_C7 = ['https://sites.google.com/moh.gov.my/nag/contents/section-c-clinical-pathways-in-primary-care/c7-urinary-tract-infection-in-non-pregnancy', 'NAG primary care, C7: UTI, not pregnant', 1];
const UTI_NAG_C8 = ['https://sites.google.com/moh.gov.my/nag/contents/section-c-clinical-pathways-in-primary-care/c8-urinary-tract-infection-in-pregnancy-asymptomatic-bacteriuria', 'NAG primary care, C8: pregnancy, asymptomatic bacteriuria', 1];
const UTI_NAG_C9 = ['https://sites.google.com/moh.gov.my/nag/contents/section-c-clinical-pathways-in-primary-care/c9-urinary-tract-infection-in-pregnancy-symptomatic', 'NAG primary care, C9: pregnancy, symptomatic UTI', 1];
const UTI_NAG_AP4 = ['https://sites.google.com/moh.gov.my/nag/appendices/appendix-4-antibiotic-in-pregnancy-lactation', 'NAG, Appendix 4: antibiotics in pregnancy and lactation', 1];
const UTI_NAGNOTE = ' Antibiotics: the National Antimicrobial Guideline by section name and link only; no regimen is copied.';

P['uti'] = {
  title:'Urinary tract infection and pyelonephritis', grp:'cpg', own:true,
  src:'WikEM, RCEMLearning and LITFL, in the guide\'s own words; the National Antimicrobial Guideline by link',
  lead:'Cystitis, pyelonephritis and urosepsis in adults, in pregnancy, in men and in the elderly or catheterised, and how far to trust the dipstick, from open educational sources read on 22 Dec 2026. No Malaysian guideline read covers diagnosis or disposition; the National Antimicrobial Guideline leads on antibiotics, by link only.',
  kw:'uti cystitis pyelonephritis pyelo urosepsis prostatitis cauti bacteriuria nitrite leucocyte dipstick ufeme',
  kinds:{neutral:'What the sources say'},
  start:'menu',
  nodes:{
    menu:{q:'Who is it?', hint:'Adults. A girl or woman aged 15 to 49 with lower abdominal pain or bleeding needs a UPT (KPK circular Bil. 9/2024), and ectopic pregnancy can present with urinary symptoms (RCEM): see Early pregnancy. A stone with fever, urosepsis or pyelonephritis is an urgent urology referral on the ebook\'s renal colic pathway (pp 53 to 54), which stays the department\'s route for stones. Septic or shocked: uptriage by the department\'s rules.', opts:[
      ['A woman, not pregnant: bladder symptoms only','cys'],
      ['Fever, flank pain, rigors or vomiting: possible pyelonephritis','py'],
      ['Pregnant','preg'],
      ['A man','men'],
      ['Elderly, confused or with a catheter','old'],
      ['Reading the dipstick, microscopy and culture','dip']]},

    cys:{step:'Bladder symptoms: is it cystitis?', items:[
      'A UTI is significant bacteriuria with symptoms (WikEM); cystitis is the bladder\'s inflammatory response to infection, pyelonephritis infection of the renal pelvis, kidney tissue and upper ureter (RCEM)',
      'Cystitis: one or more of dysuria, frequency, haematuria, urgency and suprapubic discomfort (RCEM)',
      'Dysuria with frequency, and no vaginal discharge or irritation: a likelihood ratio for UTI of 24.6, from the history alone, in one study (RCEM)',
      'A girl or woman aged 15 to 49 with lower abdominal pain: a UPT (KPK circular Bil. 9/2024, Lampiran 1); ectopic pregnancy can present with urinary symptoms (RCEM, Bleeding in Pregnancy)',
      'Uncomplicated: an otherwise healthy, young, non-pregnant woman with no abnormality of the urinary tract (RCEM)',
      'One study\'s authors held that a woman with uncomplicated cystitis could be treated on the history alone (RCEM)',
      'Many white cells without bacteria: think of TB, Chlamydia or appendicitis (WikEM)',
      'Source: KPK circular Bil. 9/2024, Lampiran 1, as the guide\'s Abdominal pain department notes carry it. ' + esrc22(UTI_R + '; RCEMLearning, Bleeding in Pregnancy; ' + UTI_WC + '; ' + UTI_WP)], next:'cysq'},
    cysq:{check:'any', q:'Anything that makes it complicated?', hint:'RCEM\'s and WikEM\'s lists, joined. Fever, flank pain or vomiting: go back and take the pyelonephritis branch.',
      items:['Over 65 (RCEM, WikEM)','A man','Pregnant','Diabetes or cancer (RCEM)','Symptoms for more than 7 days (WikEM)','A UTI in the past 4 weeks, or a relapse (WikEM)','Recent instrumentation, a catheter or stones (RCEM)','Obstruction or a neurogenic bladder (RCEM)','Spermicide or a diaphragm (WikEM)'],
      opts:[['One or more','comp'],['None','cysdc']]},
    cysdc:{end:'discharge', title:'Uncomplicated cystitis: home', items:[
      'Antibiotic choice: the National Antimicrobial Guideline, A17 section 2 (uncomplicated UTI) and the primary care pathway C7, by name',
      'Cannot keep oral treatment down: admit (WikEM)',
      'More than 3 recurrences in a year: think of a tumour, stones or diabetes (WikEM)'],
      links:[UTI_NAG_A17, UTI_NAG_C7, ['#early-pregnancy--who','Could she be pregnant? Early pregnancy']],
      gap:esrc22(UTI_WC) + UTI_NAGNOTE + ' Return advice: not in the sources read.'},
    comp:{end:'neutral', title:'Complicated cystitis: culture first', items:[
      'Send urine for culture before antibiotics in every complicated UTI (RCEM); WikEM lists complicated cystitis, pregnancy, men and relapse or reinfection for culture',
      'E. coli still leads, but less common, resistant organisms are more likely (RCEM); WikEM names Pseudomonas and Enterococcus; the nitrite test misses Enterococcus, Pseudomonas and Acinetobacter (WikEM)',
      'A hidden (subclinical) pyelonephritis is more likely with symptoms over a week, in men, with diabetes, in pregnancy and with immunosuppression (RCEM)',
      'Investigation is essential in any complicated UTI (RCEM)',
      'Consider admission for observation or to wait for the culture (WikEM); WikEM admits an uncomplicated cystitis that cannot keep oral treatment down',
      'Antibiotics: NAG A17 section 3 (complicated UTI), by name',
      'Pregnant, a man, elderly or catheterised: see their own branches'],
      links:[UTI_NAG_A17, ['#uti--preg','Pregnant'], ['#uti--men','A man'], ['#uti--old','Elderly or catheterised'], ['#early-pregnancy--who','Could she be pregnant? Early pregnancy']],
      gap:esrc22(UTI_R + '; ' + UTI_WC) + UTI_NAGNOTE},

    py:{step:'Possible pyelonephritis: features and tests', items:[
      'Fever with flank pain or tenderness, with or without bladder symptoms (RCEM); cystitis symptoms with fever, chills, nausea or vomiting (WikEM)',
      'Costovertebral angle tenderness is the only examination finding that raises the likelihood of a UTI (WikEM)',
      'In unusual presentations the pain may sit in the epigastrium or either hypochondrium (RCEM)',
      'A younger patient with no fever (under 37.8°C) often has another diagnosis: PID, cholecystitis or renal colic (RCEM). LITFL also lists appendicitis, diverticulitis and paraspinal pain or infection',
      'Investigation is essential (RCEM): urine for culture before antibiotics in every suspected pyelonephritis (RCEM)',
      'Bloods: U&Es and glucose (LITFL). Blood cultures: not indicated, as blood and urine organisms matched 97% of the time (WikEM); if unwell (LITFL), and a septic screen with blood cultures in urosepsis (LITFL)',
      'A stone in the story: the ebook\'s renal colic pathway is the department\'s route',
      esrc22(UTI_R + '; ' + UTI_WP + '; ' + UTI_WC + '; ' + UTI_LP + '; ' + UTI_LU)], next:'pyred'},
    pyred:{check:'any', q:'Any red flag?', hint:'LITFL: the most important step is imaging to rule out obstruction, which can quickly lead to severe sepsis; obstruction needs urgent urology.',
      items:['Sepsis or septic shock (LITFL)','Known or suspected obstruction, such as an obstructing stone (LITFL: obstructed pyelonephritis needs urgent urology)','Diabetic and toxic, or crepitus over the flank: emphysematous pyelonephritis (WikEM)','An infected catheter or ureteric stent (LITFL)','Not better after 3 days of antibiotics (WikEM: consider imaging for an abscess or a stone)'],
      opts:[['One or more','pysep'],['None','pyadm']]},
    pysep:{end:'admit', title:'Red flag: resuscitate, image, urology', items:[
      'Urosepsis is sepsis from the urinary tract or the male genital tract, such as the prostate (LITFL). Septic or shocked: uptriage by the department\'s rules; LITFL refers unwell patients to HDU or ICU',
      'Image for obstruction (LITFL): ultrasound screens for it but is not reliable for stones; CT is preferred if the patient is unwell',
      'Obstructed pyelonephritis: urgent urology review; it may need a nephrostomy (LITFL)',
      'Source control ideally within 6 hours of finding the problem, but it must not delay antibiotics (LITFL)',
      'A catheter or stent: antibiotics may work only briefly unless it is removed or replaced (LITFL)',
      'Emphysematous pyelonephritis: a rare gas-forming infection, nearly always with diabetes and obstruction; CT is definitive (WikEM)',
      'A renal or perinephric abscess: with an obstructed ascending infection, diabetes and stones (WikEM)',
      'The ebook\'s renal colic pathway: fever, urosepsis or pyelonephritis is an urgent indication for urology referral',
      'Antibiotics: NAG A17 section 4 (urosepsis) and A12 (sepsis), by name'],
      links:[['#renal-colic--urgent','Renal colic: urgent urology referral (ebook)'], ['#gz-rules--glance','The Green Zone at a glance'], UTI_NAG_A17, UTI_NAG_A12],
      gap:esrc22(UTI_LU + '; ' + UTI_LP + '; ' + UTI_WEPN + '; ' + UTI_WP) + UTI_NAGNOTE + ' The department\'s imaging route (who scans, and when) is under Still to confirm.'},
    pyadm:{check:'any', q:'No red flag: any reason to admit?', hint:'RCEM: treating at home looks safe when the patient is immunocompetent, has responded to the first treatment and can get back to hospital easily. WikEM\'s list is for considering admission. The age line differs: complicated over 65 (RCEM), admission considered over 60 (WikEM). LITFL counts a fever of 38°C or more as a feature of severe pyelonephritis; RCEM and WikEM treat a well patient with fever at home, so fever alone is not ticked here.',
      items:['Vomiting, or cannot keep oral treatment down (RCEM, WikEM)','Pregnant (RCEM, WikEM)','Over 60 (WikEM)','Diabetes or immunocompromise (WikEM)','Stones, obstruction, a single kidney or other abnormal anatomy (WikEM)','A recent hospital stay or instrumentation (WikEM)','Not responding to the first treatment, cannot easily return, or no support at home (RCEM, LITFL)'],
      opts:[['One or more','pyin'],['None','pyout']]},
    pyin:{end:'admit', title:'Admit, or consider admission', items:[
      'Moderate to severe pyelonephritis: admit for IV antibiotics (LITFL). RCEM names nausea and vomiting, another illness (pregnancy above all) and severe sepsis or shock as the usual reasons to admit',
      'An obstructive lesion: admit to urology (LITFL)',
      'Consider imaging, CT or ultrasound (WikEM): with a history of stones, a poor response to antibiotics, men, the elderly, diabetes, or severe illness',
      'The department\'s MAU flow chart (18 Oct 2022) lists UTI and pyelonephritis among its medical cases',
      'Pregnant: see the pregnancy branch',
      'Antibiotics: NAG A17 section 3 (complicated UTI, which lists pyelonephritis), by name'],
      links:[['#mau-admission','MAU admission'], ['#uti--preg','Pregnant'], UTI_NAG_A17],
      gap:esrc22(UTI_LP + '; ' + UTI_R + '; ' + UTI_WP) + UTI_NAGNOTE + ' WikEM\'s reasons are for considering admission, not a rule. Which team admits at HKL (MAU, urology, or O&G in pregnancy) is under Still to confirm.'},
    pyout:{end:'discharge', title:'Well and low risk: home', items:[
      'A well patient with uncomplicated pyelonephritis can usually start as an outpatient (RCEM); WikEM considers home for one who is young, otherwise healthy and keeping oral treatment down; an adult with no red flags and enough support (LITFL)',
      'Urine sent for culture before the first antibiotic (RCEM)',
      'Imaging: RCEM says pyelonephritis always needs a renal ultrasound, on admission or at follow-up; the same page says most young women with uncomplicated infection need no routine imaging, and that ultrasound for every pyelonephritis is probably best kept for suspected complications, with urgent imaging when severely unwell, not resolving or the diagnosis is uncertain. Not better after 3 days of treatment: consider imaging for an abscess or a stone (WikEM)',
      'Antibiotics: NAG A17 and the primary care pathway C7, by name'],
      links:[UTI_NAG_A17, UTI_NAG_C7],
      gap:esrc22(UTI_R + '; ' + UTI_WP + '; ' + UTI_LP) + UTI_NAGNOTE + ' Follow-up at HKL (who reads the culture, and the imaging) is under Still to confirm. Return advice: not in the sources read.'},

    preg:{end:'neutral', title:'Pregnant: every UTI is complicated', items:[
      'UTIs in pregnancy are complicated; asymptomatic bacteriuria is treated with antibiotics in pregnancy (RCEM). WikEM (relaying ACOG 2023): if asymptomatic, culture and treat only above 100,000 CFU',
      'Urine culture for every pregnant woman with a UTI (WikEM)',
      'Pyelonephritis in pregnancy generally needs admission, even if everything else looks low risk (RCEM, pregnant patient page); WikEM: admit every second-trimester patient, with an O&G consult',
      'Imaging: MRI is the alternative in pregnancy (LITFL)',
      'Vomiting in early pregnancy can be pyelonephritis, not hyperemesis (WikEM lists it among the causes)',
      'The department\'s ureteric colic pathway: pregnant patients with colic are seen by O&G first',
      'Antibiotics: NAG C8 (asymptomatic bacteriuria in pregnancy), C9 (symptomatic UTI in pregnancy) and Appendix 4 (antibiotics in pregnancy and lactation), by name'],
      links:[UTI_NAG_C8, UTI_NAG_C9, UTI_NAG_AP4, ['#early-pregnancy','Early pregnancy and hyperemesis'], ['#renal-colic','Renal colic (ebook)']],
      gap:esrc22(UTI_R + '; ' + UTI_RP + '; ' + UTI_WC + '; ' + UTI_WP + '; ' + UTI_LP) + ' Vomiting in pregnancy: WikEM, Hyperemesis gravidarum.' + UTI_NAGNOTE + ' Who sees a pregnant woman with pyelonephritis at HKL (O&G or medical) is under Still to confirm.'},

    men:{end:'neutral', title:'A man: complicated, and think of the prostate', items:[
      'A UTI in a man is complicated (RCEM, WikEM), and suggests obstruction such as an enlarged prostate or a urethral stricture (RCEM)',
      'Culture every man (WikEM)',
      '1 to 2 white cells with bacteria can be significant in a man, and more likely mean urethritis or prostatitis from an STI (WikEM)',
      'Prostatitis: an exquisitely tender, boggy prostate on rectal examination; urinalysis and culture may be normal (WikEM); pain on sitting and on defecation (LITFL)',
      'Prostatitis: admit a toxic man, or one in urinary retention; with urology follow-up, repeating the urinalysis and culture in 7 days (WikEM)',
      'Antibiotics: NAG A17 section 3 (complicated UTI) and 7.2 (bacterial prostatitis), by name'],
      links:[UTI_NAG_A17],
      gap:esrc22(UTI_R + '; ' + UTI_WC + '; ' + UTI_WPRO + '; ' + UTI_LU) + UTI_NAGNOTE},

    old:{end:'neutral', title:'Elderly or catheterised', items:[
      'Consider a UTI in an older patient with a reduced level of consciousness, lethargy or generalised weakness (RCEM)',
      'In the elderly, 20% with pyelonephritis present with mainly respiratory or gut symptoms, and 33% have no fever (WikEM)',
      'Over 65 makes a UTI complicated (RCEM, WikEM): urine for culture before antibiotics (RCEM)',
      'A catheter or stent: antibiotics may work only briefly unless it is removed or replaced (LITFL)',
      'Antibiotics: NAG A17 section 3 (it lists catheter-associated UTI), by name'],
      links:[UTI_NAG_A17],
      gap:esrc22(UTI_R + '; ' + UTI_WP + '; ' + UTI_WC + '; ' + UTI_LU) + UTI_NAGNOTE + ' RCEM\'s line on low colony counts in catheterised patients is left out: its figure lost its superscript on the page read.'},

    dip:{end:'neutral', title:'Dipstick, microscopy and culture', items:[
      'Nitrite alone is 81% sensitive, leucocyte esterase alone 77%, and both together 94% (RCEM)',
      'Nitrite is 90% specific but 50% sensitive for gram-negative bacteria that turn nitrate into nitrite; a negative does not rule out UTI. Leucocyte esterase is 70% sensitive and 50% specific for white cells (pyuria) (WikEM, urine analysis)',
      'Treating on nitrite and leucocytes alone: an estimated 47% overtreated and 13% undertreated (RCEM)',
      'No nitrite from Enterococcus, Pseudomonas or Acinetobacter (WikEM), or from Staphylococcus saprophyticus (RCEM)',
      'A negative urinalysis does not exclude a UTI (RCEM)',
      'Microscopy: classically more than 10 white cells per mm² fits a UTI (RCEM); more than 5 with the right symptoms is diagnostic (WikEM, no unit printed)',
      'Falsely low white cells: dilute urine, a low white count in the blood, obstruction, or a partly treated infection (WikEM)',
      'Culture: more than 10⁵ per ml confirms significant bacteriuria (RCEM)',
      'Asymptomatic bacteriuria needs no treatment, except in pregnancy (RCEM)'],
      gap:esrc22(UTI_R + '; ' + UTI_WUA + '; ' + UTI_WC)}
  },
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'Diagnosis', src:'Read 22 Dec 2026', items:[
        'Nitrite: 81% sensitive for UTI (RCEM) against 50% sensitive and 90% specific for gram-negative, nitrite-forming bacteria (WikEM, urine analysis): not the same measure',
        'Leucocyte esterase: 77% sensitive for UTI (RCEM) against 70% sensitive and 50% specific for white cells (WikEM, urine analysis), and "high sensitivity, low specificity" (WikEM, cystitis)',
        'Microscopy: more than 10 white cells per mm² (RCEM) against more than 5 with symptoms (WikEM)',
        'A fever: under 37.8°C is no fever (RCEM); 38°C or more marks severe pyelonephritis (LITFL)']},
      {h:'Pyelonephritis and pregnancy', src:'Read 22 Dec 2026', items:[
        'Blood cultures: not indicated (WikEM) against if unwell, and in urosepsis (LITFL)',
        'Imaging: always a renal ultrasound, and also none routinely in young women and ultrasound probably best kept for suspected complications (all RCEM, one page); imaging for obstruction first (LITFL); WikEM\'s list of who to consider imaging',
        'Age: complicated over 65 (RCEM, WikEM cystitis) against admission considered over 60 (WikEM pyelonephritis)',
        'Pregnant pyelonephritis: generally admitted (RCEM) against every second-trimester patient (WikEM)',
        'Asymptomatic bacteriuria in pregnancy: treated (RCEM) against culture and treat above 100,000 CFU (WikEM, relaying ACOG)']}]},
    {l:'Sources', notes:[
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read 22 Dec 2026', items:[
        'WikEM: Acute cystitis; Pyelonephritis; Urine analysis; Emphysematous pyelonephritis; Prostatitis. wikem.org, CC BY-SA 4.0',
        'RCEMLearning (Royal College of Emergency Medicine): Urinary Tract Infections; Medical Assessment of the Pregnant Patient in the ED. rcemlearning.co.uk, CC BY-NC 3.0',
        'LITFL: Pyelonephritis; Urosepsis. litfl.com, CC BY-NC-SA 4.0',
        'Also cited on one step: WikEM, Hyperemesis gravidarum (vomiting in pregnancy), and RCEMLearning, Bleeding in Pregnancy (urinary symptoms in ectopic pregnancy)',
        'St Emlyn\'s has no UTI page; nothing from it is used here',
        'The sources\' antibiotic regimens (US, UK and Australian) are left out',
        'Each in the guide\'s own words, credited to its source; none endorses this guide'],
        refs:[['WikEM, Acute cystitis','https://wikem.org/wiki/Acute_cystitis'],['WikEM, Pyelonephritis','https://wikem.org/wiki/Pyelonephritis'],['WikEM, Urine analysis','https://wikem.org/wiki/Urine_analysis'],['WikEM, Emphysematous pyelonephritis','https://wikem.org/wiki/Emphysematous_pyelonephritis'],['WikEM, Prostatitis','https://wikem.org/wiki/Prostatitis'],['RCEMLearning, Urinary Tract Infections','https://www.rcemlearning.co.uk/reference/urinary-tract-infections/'],['RCEMLearning, Medical Assessment of the Pregnant Patient in the ED','https://www.rcemlearning.co.uk/foamed/medical-assessment-of-the-pregnant-patient-in-the-emergency-department/'],['LITFL, Pyelonephritis','https://litfl.com/pyelonephritis/'],['LITFL, Urosepsis','https://litfl.com/urosepsis/'],['WikEM, Hyperemesis gravidarum','https://wikem.org/wiki/Hyperemesis_gravidarum'],['RCEMLearning, Bleeding in Pregnancy','https://www.rcemlearning.co.uk/reference/bleeding-in-pregnancy/']]},
      {h:'Malaysian sources', src:'MOH; HKL', items:[
        'National Antimicrobial Guideline (MOH, online): A17, A12, C7, C8, C9 and Appendix 4 by name and link only; its site forbids copying without written permission, so no regimen is copied',
        'The ebook\'s renal colic pathway (pp 53 to 54) and the department\'s ureteric colic pathway; the MAU flow chart (18 Oct 2022)',
        'No Malaysian guideline on adult UTI was found: none of the 109 Academy CPGs covers it, and the MOH guideline for AMOs in emergency medicine (Nov 2023) has no UTI section']}]}],
  notesFoot:'Facts from open educational sources in the guide\'s own words, each credited on its step (rule 8; the sources admitted 26 Nov 2026, these pages read 22 Dec 2026). Where they differ, each is given with its source; the department\'s choice is under Still to confirm. Antibiotics: the National Antimicrobial Guideline by link. Not a department protocol, and none of it replaces the ebook.'
};
eduSteps('uti');

/* ---------- Needlestick and body-fluid exposure (sources/edu/needlestick-entry.js, checked in needlestick-entry-check.md) ---------- */
/* ---------- Needlestick and body-fluid exposure of staff (sources/edu/needlestick.md, read 22 Dec 2026) ----------
   Draft entry, 22 Dec 2026. Led by two HKL hospital documents (rule 6: labelled hospital notes, each with its date): the
   "FLOW CHART OF NEEDLE STICK INJURY" (signed by a Medical Department infectious disease physician, 15/3/2018; name and
   registration number not copied) and "HOSPITAL KUALA LUMPUR : SHARPS INJURY ; GUIDLINE [sic] FOR POST EXPOSURE" (undated),
   both on the department's link page, read as page images. Everything else from WikEM, LITFL and St Emlyn's (admitted
   26 Nov 2026), in the guide's own words. No HIV PEP drug is named (the HKL documents leave PEP to the physician) and no
   hepatitis B immunoglobulin dose is given (WikEM's figure is a US one). The HKL documents print nothing on PEP: their route
   ends with the physician. Rule 4: nothing here asks for, or keeps, the
   worker's or the source patient's details.
*/
const NS_W1 = 'WikEM, Healthcare occupational exposure to blood or other body fluids (21 Mar 2021)', NS_W2 = 'WikEM, HIV post-exposure prophylaxis (7 Jun 2022)', NS_W3 = 'WikEM, Template: Hepatitis B post exposure prophylaxis (24 Jan 2020)';
const NS_L1 = 'LITFL, Needlestick Injuries (C Nickson, modified 3 Nov 2020)', NS_L2 = 'LITFL, OSCE: Needlestick Injury (N Long, modified 3 Nov 2020)', NS_S1 = 'St Emlyn\'s, FRCEM Revision Guide, Communication OSCE Stations, Scenario 10: Needlestick injuries (modified 7 Oct 2026)';
const NS_FC = 'Hospital note: HKL, Flow chart of needle stick injury (signed 15 Mar 2018; on the department\'s link page). In the guide\'s own words.';
const NS_GL = 'Hospital note: HKL, Sharps injury: guideline for post exposure (undated; on the department\'s link page). In the guide\'s own words.';
const NS_HKL = NS_FC + ' ' + NS_GL;
const NS_NOTREAD = 'The national MOH guideline on occupational exposures to HIV, HBV and HCV was not read: these lines rest on US (WikEM), Australasian (LITFL) and UK (St Emlyn\'s) practice, which differ.';
P['needlestick'] = {
  title:'Needlestick and body-fluid exposure (staff)', grp:'cpg', own:true,
  src:'HKL\'s needle stick flow chart (15 Mar 2018) and sharps injury guideline (undated), as hospital notes; WikEM, LITFL and St Emlyn\'s, in the guide\'s own words',
  lead:'A colleague with a needlestick, a sharps injury or a blood splash: first aid, the HKL route to report and who to call, the risk, the bloods, the HIV PEP clock, hepatitis B and C, and follow-up. HKL\'s two documents lead; they print nothing on PEP, and their route ends with the physician. Nothing here asks for or keeps anyone\'s details: write them only on the hospital\'s own forms.',
  kw:'needlestick needle stick needle prick needle-stick sharps injury sharp injury body fluid splash blood splash occupational exposure pep hiv pep hepatitis b hepatitis c hbsag anti-hbs hbig wehu ohu-sis osh unit tercucuk jarum jarum cucuk',
  kinds:{neutral:'What the sources say'},
  start:'menu',
  nodes:{
    menu:{q:'What do you need?', hint:'For a health care worker. The HKL documents route the injured worker through their supervisor to the Physician Clinic (office hours) or the Medical Department\'s 3rd on-call MO (after hours).', opts:[
      ['First aid, now','fa'],
      ['Report it, and who to call at HKL','call'],
      ['How risky is it?','risk'],
      ['Bloods: the source and the injured worker','blood'],
      ['HIV PEP: the clock','pep'],
      ['Hepatitis B and C','hep'],
      ['Follow-up and support for the worker','fu']]},

    fa:{step:'First aid, now', items:[
      'HKL flow chart: wash the injured area under running water, then cover it with a waterproof plaster; a splash to the eyes or mouth, rinse well with running water',
      'HKL guideline: clean the wound with soap and water; with no soap and water, use an alcohol-based hand rub or solution',
      'Stop the procedure and keep the patient safe; express blood from the wound, wash it at once with soap and water, and dress it (LITFL)',
      'A sharps wound: encourage a little bleeding, wash it under running water with soap and put on a waterproof dressing; no scrubbing and no sucking (St Emlyn\'s)',
      'Consider a splash onto a mucous membrane or broken skin as well (St Emlyn\'s)',
      'Where the two HKL documents differ (running water, or soap and water) is under Still to confirm',
      NS_HKL + ' ' + esrc22(NS_L1 + '; ' + NS_S1)], next:'call'},

    call:{step:'Report it, and who to call at HKL', items:[
      'Report every needlestick or sharps injury, and tell the immediate supervisor (HKL guideline)',
      'The immediate supervisor fills in the WEHU A1 and A2 and the OHU-SIS 1 (reporting form) (HKL flow chart); the forms are sent to the OSH Unit (HKL guideline)',
      'Office hours: the Physician Clinic, ext 1017/1178 (HKL flow chart) or ext 1017 (HKL guideline); the two documents differ, and it is under Still to confirm',
      'After office hours: the Medical Department\'s 3rd on-call MO, who consults the physician on call; then the Physician Clinic the next working day (HKL flow chart and guideline)',
      'Neither HKL document prints a PEP drug, a time window or a follow-up schedule: their route ends with the physician',
      'Start the workplace injury reporting system, in or out of hours, and document the exposure in detail (LITFL); get the injury assessed urgently and report it (St Emlyn\'s)',
      'The worker\'s details and the source patient\'s go on the hospital\'s own forms only, never into this guide',
      NS_HKL + ' ' + esrc22(NS_L1 + '; ' + NS_S1)], next:'callq'},
    callq:{q:'Is it office hours now?', hint:'The HKL flow chart and guideline split the route by office hours. Ext 1017 / 1178 is also the Animal Bite Clinic\'s number in the guide: the same Physician Clinic.',
      opts:[['Office hours','office'],['After office hours','after']]},
    office:{end:'refer', title:'Office hours: the Physician Clinic', items:[
      'Physician Clinic: ext 1017/1178 (HKL flow chart, 15 Mar 2018); ext 1017 (HKL guideline, undated)',
      'The supervisor\'s forms first: WEHU A1, A2 and OHU-SIS 1 (HKL flow chart), sent to the OSH Unit (HKL guideline)',
      'PEP, its timing and follow-up: the HKL documents print none of these; their route ends with the physician'],
      links:[['#needlestick--pep','HIV PEP: the clock'],['#needlestick--blood','Bloods: the source and the worker']],
      gap:NS_HKL + ' Which extension is current is under Still to confirm.'},
    after:{end:'refer', title:'After office hours: the Medical Department\'s 3rd on-call MO', items:[
      'Call the Medical Department\'s 3rd on-call MO, who consults the physician on call (HKL flow chart and guideline)',
      'Then the Physician Clinic on the next working day: ext 1017/1178 (flow chart) or ext 1017 (guideline)',
      'The supervisor\'s forms: WEHU A1, A2 and OHU-SIS 1 (HKL flow chart), sent to the OSH Unit (HKL guideline)'],
      links:[['#needlestick--pep','HIV PEP: the clock'],['#needlestick--blood','Bloods: the source and the worker']],
      gap:NS_HKL + ' What the Green Zone MO does when the worker comes to the ED is not in either document (Still to confirm).'},

    risk:{step:'How risky is the exposure?', items:[
      'Higher risk: a deep puncture, a large-bore hollow needle, visible blood on the device, a needle used in an artery or vein; lower risk: a solid or blunt needle (WikEM, LITFL)',
      'On a mucous membrane or broken skin, a few drops are lower risk than a major blood splash (WikEM)',
      'Higher-risk source: symptomatic HIV, acute seroconversion, a high viral load; lower-risk exposures: dried blood on an old needle, a human bite (WikEM)',
      'Gloves matter: LITFL asks whether the worker had one glove or two',
      'HIV after one needlestick is about 0.3% (1 in 300), and 0.09% after a mucous membrane exposure (WikEM); LITFL\'s OSCE gives the worker HIV 0.3%, hepatitis C 3% and hepatitis B 30% as the worst case, a source with a viral load',
      'Most occupational HIV exposures do not transmit (WikEM); 65% to 75% of people chronically infected with hepatitis B or C do not know it (WikEM)',
      'Things to ask, not to record here: the time, depth, needle type, visible blood, the procedure and the first aid; the worker\'s hepatitis B vaccination and documented response, conditions, medicines and possible pregnancy; the source\'s known infection, treatment and viral load (St Emlyn\'s)',
      'HKL guideline: the supervisor finds out the source patient\'s status and high-risk behaviours',
      NS_GL + ' ' + esrc22(NS_W1 + '; ' + NS_W2 + '; ' + NS_L1 + '; ' + NS_L2 + '; ' + NS_S1)], next:'call'},

    blood:{end:'neutral', title:'Bloods: the source and the injured worker', items:[
      'HKL guideline, from the source patient: anti-HIV antibody, anti-HCV antibody and HBsAg',
      'HKL guideline, from the exposed worker: anti-HIV antibody, anti-HCV antibody, anti-HBs antibody and HBsAg',
      'The source\'s consent: LITFL names consent for testing and open disclosure; the responsible team asks for it, never the injured worker (St Emlyn\'s)',
      'Usually the only result that changes the day\'s decision is a rapid HIV test on the source (WikEM)',
      'Start indicated PEP without waiting for the source\'s results (St Emlyn\'s)',
      'The worker on the day: some systems test nothing; many send a baseline panel from the ED, followed up next day (WikEM); if PEP is given, before it starts: a rapid HIV test (to confirm the worker does not already have HIV), a blood count, a basic chemistry panel, liver tests and a pregnancy test (WikEM)',
      'The laboratory\'s rule at HKL: HIV screening in its own 1 ml plain tube with its own PER-PAT 301; HBsAg and anti-HCV each in their own tube (the pathology letter of 7 Nov 2024, on Blood tests)'],
      links:[['#blood-tests--forms','Lab request forms: the HIV tube and form'],['#needlestick--call','Who to call at HKL']],
      gap:NS_GL + ' ' + esrc22(NS_W1 + '; ' + NS_L1 + '; ' + NS_S1) + ' Who takes these bloods on the day, the ED or the physician, is under Still to confirm.'},

    pep:{end:'neutral', title:'HIV PEP: the clock', items:[
      'At HKL the route ends with the physician: the Physician Clinic in office hours, the Medical Department\'s 3rd on-call MO after hours; neither HKL document prints a drug, a window or a schedule',
      'When: as soon as possible, aiming within 2 hours, and start if within 72 hours (WikEM); within 2 hours, up to 72 hours (LITFL); ideally within 24 hours and no later than 72 hours (St Emlyn\'s, BASHH)',
      'After 72 hours it is likely less effective, but the point after which it gives no benefit is undefined (WikEM)',
      'A 28-day course (WikEM; St Emlyn\'s); how many drugs differs (WikEM, US 2013: 3 or more for all occupational exposures to HIV; LITFL: Australasia uses 2 or 3 depending on whether the source is HIV positive, most of the world 3, so follow national guidelines). The drugs are the physician\'s',
      'Not recommended for a negligible-risk exposure (WikEM); after a sharps injury, generally not indicated when the source\'s virus has been suppressed for a sustained period: check BASHH\'s criteria and seek specialist advice (St Emlyn\'s, BASHH)',
      'A pregnant worker: expert advice in every case (WikEM)',
      'PEP cuts transmission by about 79% (WikEM)',
      'Do not wait for the source\'s results to start indicated PEP (St Emlyn\'s)'],
      links:[['#needlestick--call','Who to call at HKL']],
      gap:NS_HKL + ' ' + esrc22(NS_W2 + '; ' + NS_L1 + '; ' + NS_L2 + '; ' + NS_S1) + ' ' + NS_NOTREAD},

    hep:{end:'neutral', title:'Hepatitis B and C', items:[
      'Hepatitis B: usually nothing is needed if the worker completed hepatitis B vaccination (WikEM); whether to give the vaccine, and hepatitis B immunoglobulin (HBIG) when it is indicated, turns on the exposure, the source\'s hepatitis B status and the worker\'s documented immunity (St Emlyn\'s)',
      'Generally decided with occupational health and infectious diseases, by the worker\'s vaccination history (WikEM)',
      'WikEM\'s table, an unvaccinated worker: an HBsAg-positive source, HBIG once and start the vaccine, at two separate sites; source unknown and high risk, HBIG once and start the vaccine; an HBsAg-negative source, or unknown and low risk, start the vaccine',
      'WikEM\'s table, a non-responder (anti-HBs under 10 mIU/mL) after one vaccine series: an HBsAg-positive source, or unknown and high risk, HBIG once and start revaccination (a second HBIG at one month is an option); an HBsAg-negative source, nothing',
      'WikEM\'s table, a non-responder after two vaccine series: an HBsAg-positive source, HBIG twice and no more vaccine; an HBsAg-negative source, nothing; source unknown, start the vaccine series',
      'Check the worker\'s antibody level; if it is low, immunoglobulin and a complete booster course spread over 6 months (LITFL OSCE)',
      'The ED pharmacy list has hepatitis B immunoglobulin (human) injection and the hepatitis B vaccine (Senarai Ubat Farmasi Kecemasan HKL, 2025, rows 78 and 79; ED pharmacy drug list)',
      'Hepatitis C: no prophylaxis; test and follow up (WikEM, LITFL, St Emlyn\'s); treatment works well if started early after seroconversion (LITFL OSCE)',
      'Check tetanus as well as hepatitis B status (LITFL OSCE)'],
      links:[['#wounds--tet','Tetanus'],['#pharmacy','ED pharmacy list']],
      gap:esrc22(NS_W1 + '; ' + NS_W3 + '; ' + NS_L1 + '; ' + NS_L2 + '; ' + NS_S1) + ' The HBIG dose is left out: WikEM\'s is a US figure. Neither HKL document gives a hepatitis B step; the department\'s steps are under Still to confirm.'},

    fu:{end:'neutral', title:'Follow-up and support for the worker', items:[
      'HKL: the Physician Clinic, in office hours or on the next working day after an after-hours call',
      'Follow-up testing differs: post-exposure testing at 6 weeks, 3 and 6 months, with or without 1 year (LITFL); HIV testing may end at 4 months with a fourth-generation test, otherwise usually at 6 months, the first visit within 72 hours (WikEM, US 2013); a final test at least 45 days after PEP ends, with no blanket six-month "all clear" (St Emlyn\'s, BASHH)',
      'Hepatitis B and C at 3 and 6 months (LITFL OSCE: it varies by infectious diseases department)',
      'On PEP: monitor for drug toxicity (LITFL)',
      'Safer sex, and no donating blood until the testing is finished (LITFL, St Emlyn\'s)',
      'Ask straight away what worries them; check their well-being and offer time off work (LITFL OSCE); support for distress (St Emlyn\'s)',
      'Afterwards: look for what led to the injury, and review the technique (LITFL); you use the needle, you discard it (the HKL starter pack)'],
      links:[['#new-hkl--sharps','Sharps: proper disposal (HKL)'],['#needlestick--call','Who to call at HKL']],
      gap:esrc22(NS_L1 + '; ' + NS_L2 + '; ' + NS_W2 + '; ' + NS_S1) + ' ' + NS_NOTREAD + ' Not in the sources read: which body fluids count as infectious, whether the worker may keep working, and a needlestick in a member of the public.'}
  },
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'HKL\'s two documents', src:'HKL flow chart (15 Mar 2018); HKL guideline (undated)', items:[
        'First aid: running water and a waterproof plaster (flow chart) against soap and water, or alcohol hand rub when there is none (guideline)',
        'Physician Clinic: ext 1017/1178 (flow chart) against ext 1017 (guideline)']},
      {h:'Educational sources', src:'Read 22 Dec 2026', items:[
        'At the wound: express blood (LITFL) against encourage gentle bleeding, do not scrub or suck (St Emlyn\'s)',
        'HIV PEP: within 2 hours (WikEM, LITFL) against ideally within 24 hours (St Emlyn\'s); all no later than 72 hours, and WikEM calls the outer limit undefined',
        'Number of PEP drugs: 3 or more for all occupational exposures to HIV (WikEM, US 2013); 2 or 3 in Australasia by whether the source is HIV positive, 3 in most of the world (LITFL); and generally no PEP after a sharps injury when the source\'s virus has stayed suppressed, with specialist advice (St Emlyn\'s, BASHH)',
        'Follow-up testing: post-exposure tests at 6 weeks, 3 and 6 months, with or without 1 year (LITFL); HIV testing may end at 4 months, otherwise usually 6 (WikEM); the last HIV test no sooner than 45 days after PEP ends (St Emlyn\'s)',
        'The worker\'s bloods on the day: listed as an immediate action (HKL guideline) against none in some systems (WikEM)']}]},
    {l:'Sources', notes:[
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read 22 Dec 2026', items:[
        'WikEM: Healthcare occupational exposure to blood or other body fluids; HIV post-exposure prophylaxis; Template: Hepatitis B post exposure prophylaxis. wikem.org, CC BY-SA 4.0',
        'LITFL: Needlestick Injuries (CCC); OSCE: Needlestick Injury. litfl.com, CC BY-NC-SA 4.0',
        'St Emlyn\'s: FRCEM Revision Guide, Communication OSCE Stations, Scenario 10. stemlynsblog.org, CC BY-NC-SA 4.0',
        'Each in the guide\'s own words, credited; none endorses this guide. No HIV PEP drug is named, and no immunoglobulin dose is given'],
        refs:[['WikEM, Healthcare occupational exposure to blood or other body fluids','https://wikem.org/wiki/Healthcare_occupational_exposure_to_blood_or_other_body_fluids'],['WikEM, HIV post-exposure prophylaxis','https://wikem.org/wiki/HIV_post-exposure_prophylaxis'],['WikEM, Template: Hepatitis B post exposure prophylaxis','https://wikem.org/wiki/Template:Hepatitis_B_post_exposure_prophylaxis'],['LITFL, Needlestick Injuries','https://litfl.com/needle-stick-injuries/'],['LITFL, OSCE: Needlestick Injury','https://litfl.com/osce-needlestick-injury/'],['St Emlyn\'s, Communication OSCE Stations (Scenario 10)','https://www.stemlynsblog.org/chapter-4-communication-stations/']]},
      {h:'HKL hospital documents (rule 6: labelled notes)', src:'The department\'s link page, NEEDLE PRICK folder', items:[
        'FLOW CHART OF NEEDLE STICK INJURY, signed by a Medical Department infectious disease physician, 15 Mar 2018 (the signer\'s details are not copied)',
        'Hospital Kuala Lumpur: Sharps injury; guideline for post exposure (undated)',
        'Both read as page images on 22 Dec 2026; whether they are current is under Still to confirm']},
      {h:'Not read', src:'MOH', items:['The national MOH guideline on occupational exposures to HIV, HBV and HCV and post-exposure prophylaxis (search result: 2009), and the MOH sharps injury surveillance manual: not opened']}]}],
  notesFoot:'HKL\'s two documents as labelled hospital notes (rule 6), and facts from open educational sources in the guide\'s own words, each credited on its step (rule 8, admitted 26 Nov 2026). Where they differ, each is given with its source; the department\'s choice is under Still to confirm. Not a department protocol.'
};
eduSteps('needlestick');

/* ---------- Shingles (sources/edu/zoster-entry.js, checked in zoster-entry-check.md) ---------- */
/* ---------- Shingles (herpes zoster), zoster near the eye and Ramsay Hunt (sources/edu/zoster.md, read 22 Dec 2026) ----------
   Draft entry, 22 Dec 2026. No Malaysian document read covers zoster care. Facts from WikEM, LITFL and RCEMLearning (admitted
   26 Nov 2026; St Emlyn's has no zoster post), in the guide's own words. Antivirals are treated as antibiotics are in this
   guide: the National Antimicrobial Guideline by section name and link only (A14 7.2 and 7.3, A7 3.8, A5 2.12, A2 1.7), never
   a regimen or a dose; when to start (the windows) goes in with its source. The CKD CPG's antiviral row and the ED
   antimicrobial guide are pointed to, not repeated. Left out: every antiviral dose the sources print (zoster.md rows 37 to 41,
   43, 45's eye ointment, 46, and the dose in row 24), WikEM's line quoted from ALiEM (row 28), WikEM's ambiguous IV-or-oral
   line (row 57), the US VZIG dose for a child (row 74), LITFL's amitriptyline figure (row 51) and UK notification law (row 76).
*/
const HZ_W1 = 'WikEM, Acute herpes zoster (29 Jan 2025)', HZ_W2 = 'WikEM, Herpes zoster ophthalmicus (4 Feb 2026)', HZ_W3 = 'WikEM, Herpes zoster oticus (17 Apr 2024)', HZ_W4 = 'WikEM, Postherpetic neuralgia (29 Jan 2025)', HZ_W5 = 'WikEM, Varicella (12 Jul 2023)';
const HZ_L1 = 'LITFL, A Pox On Your Eye (C Nickson, modified 21 Dec 2025)', HZ_L2 = 'LITFL, Ramsay Hunt Syndrome (T Dean, J Hayes, modified 12 Feb 2026)', HZ_L3 = 'LITFL CCC, Varicella Zoster (C Nickson, modified 3 Nov 2020)';
const HZ_R1 = 'RCEMLearning, Facial Palsy (modified 16 Mar 2026)', HZ_R2 = 'RCEMLearning, 24-Hour Ophthalmic Emergencies, part 1 (modified 6 Nov 2026)', HZ_R3 = 'RCEMLearning, Atraumatic Red Eye (modified 13 Mar 2026)', HZ_R5 = 'RCEMLearning, Vertigo (reviewed 26 Feb 2026)', HZ_R6 = 'RCEMLearning, Chest Pain Syndromes (2019)';
const HZ_PONS = 'The pons and a severe palsy: LITFL, Seventh Cranial Nerve Lesions (modified 13 Jun 2025) and Bell\'s Palsy (modified 20 Oct 2026); WikEM, Stroke (9 Jul 2022) and Facial paralysis (22 Mar 2026); read 27 Dec 2026.';
const HZ_NAGB = 'https://sites.google.com/moh.gov.my/nag/contents/section-a-adult/';
const HZ_NAG_A14 = [HZ_NAGB + 'a14-skin-soft-tissue-infections', 'NAG 2024, A14: skin and soft tissue infections (7.2 varicella zoster, 7.3 herpes zoster)'];
const HZ_NAG_A7 = [NAG_A7[0], 'NAG 2024, A7: ocular infections (3.8 herpes zoster ophthalmicus)'];
const HZ_NAG_A5 = [HZ_NAGB + 'a5-infections-in-immunocompromised-patients', 'NAG 2024, A5: infections in immunocompromised patients (2.12 varicella-zoster virus)'];
const HZ_NAG_A2 = [HZ_NAGB + 'a2-central-nervous-infections', 'NAG 2024, A2: central nervous system infections (1.7 viral encephalitis)'];
const HZ_AV = 'The antiviral and its dose: the NAG by section and link only; oral aciclovir by kidney function is in the CKD CPG\'s Doses tab, IV aciclovir in the ED antimicrobial guides';
P['zoster'] = {
  title:'Shingles, zoster near the eye and Ramsay Hunt', grp:'cpg', own:true,
  src:'WikEM, LITFL and RCEMLearning, in the guide\'s own words; antivirals by the National Antimicrobial Guideline (links only)',
  lead:'Shingles (herpes zoster) in adults: is it zoster, the antiviral window, zoster near the eye and Hutchinson\'s sign, Ramsay Hunt syndrome, the immunocompromised and widespread rash, postherpetic neuralgia and who can catch it. From open educational sources read on 22 Dec 2026; no Malaysian guideline read covers zoster. The antiviral and its dose are the NAG\'s, by link.',
  kw:'shingles zoster herpes zoster hzo zoster ophthalmicus hutchinson hutchinson\'s sign ramsay hunt zoster oticus postherpetic neuralgia phn kayap kayap mata dermatome dermatomal aciclovir acyclovir antiviral disseminated zoster',
  kinds:{neutral:'What the sources say'},
  start:'menu',
  nodes:{
    menu:{q:'Where is the rash, or what is the worry?', hint:'In any red eye, look at the face for a dermatomal rash (RCEMLearning).', opts:[
      ['A band of blisters on the body or a limb','dx'],
      ['On the forehead, around the eye or on the tip of the nose','hzo'],
      ['A facial palsy, severe ear pain, or blisters in or behind the ear','rhq'],
      ['Widespread, or the patient is immunocompromised','imm'],
      ['Pain that stays after the rash has gone','phn'],
      ['Who can catch it','ic']]},

    dx:{step:'Is it shingles?', items:[
      'The chickenpox virus, dormant in a dorsal root ganglion, reactivates; the rash follows a dermatome (WikEM)',
      'It comes as immunity falls: the elderly, the immunosuppressed, after a transplant, HIV (WikEM); LITFL adds stress',
      'Itch, tingling or pain in the dermatome for 2 to 3 days before the rash (WikEM)',
      'Blisters in a dermatomal band, lasting 10 to 15 days; the rash stops at the midline (WikEM, LITFL)',
      'Zoster of the jaw (V3) may first look like toothache (WikEM); zoster and postherpetic neuralgia are on RCEM\'s list of chest pain causes',
      'Usually a clinical diagnosis; PCR of the blister fluid can be considered (WikEM)',
      'Healing may take 4 weeks or more; complications include cellulitis, impetigo, necrotising fasciitis and SIADH (WikEM)',
      esrc22(HZ_W1 + '; ' + HZ_L3 + '; ' + HZ_R6)], next:'win'},
    win:{q:'Is the patient immunocompromised, and is the rash within WikEM\'s window?', hint:'Near the eye or with a facial palsy: use those choices on the first menu. WikEM, for an immunocompetent patient: an antiviral within 72 hours of the rash, or later if new vesicles are still forming. The NAG (A14, 7.3) prints its own window and who to treat: where they differ is under Still to confirm.',
      opts:[['Immunocompromised, widespread, or CNS involvement','imm'],['Within 72 hours, or new blisters are still forming (WikEM\'s window)','winin'],['Over 72 hours, and no new blisters (outside WikEM\'s window)','winout']]},
    winin:{end:'discharge', title:'Within WikEM\'s window: consider an antiviral', items:[
      'Antivirals cut the risk and length of postherpetic neuralgia, but do not treat it once it has developed (WikEM)',
      'WikEM\'s window: within 72 hours of the rash, or later while new vesicles are present or developing; treating within 72 hours of the rash helps prevent postherpetic neuralgia (WikEM)',
      'Which immunocompetent adults benefit (age, how severe the pain or rash, where it is): not in the educational sources read; the NAG (A14, 7.3) prints who to treat',
      HZ_AV,
      'The ED pharmacy list stocks aciclovir tablets in two strengths, one of its top 10 look-alike pairs; valaciclovir and famciclovir are not on it',
      'Prescribe pain relief with the antiviral: WikEM suggests considering a lignocaine patch, NSAIDs, oral opioids or gabapentin',
      'Steroids have not been shown to help ordinary zoster (WikEM)',
      'Infectious until the blisters have crusted over (WikEM)'],
      links:[HZ_NAG_A14,['#ckd-cpg--abx','CKD CPG: antivirals by kidney function (its Doses tab)'],['#pharmacy','ED pharmacy list: aciclovir tablets']],
      gap:esrc22(HZ_W1 + '; ' + HZ_W4) + ' Antiviral choice and dose: NAG A14 (7.3) by name only.'},
    winout:{end:'discharge', title:'Outside WikEM\'s window: check the NAG, and pain relief', items:[
      'Check the NAG (A14, 7.3) before deciding against an antiviral: it prints its own window and who to treat',
      'Over 72 hours with no new vesicles is outside WikEM\'s window for an immunocompetent patient',
      'Antivirals do not treat postherpetic neuralgia once it has developed (WikEM)',
      'Pain relief is very important: WikEM suggests considering a lignocaine patch, NSAIDs, oral opioids or gabapentin',
      'Healing may take 4 weeks or more; infectious until the blisters have crusted over (WikEM)'],
      links:[HZ_NAG_A14,['#zoster--phn','Postherpetic neuralgia']],
      gap:esrc22(HZ_W1 + '; ' + HZ_W4) + ' Not in the sources read: a list of signs for the patient to come back with.'},

    hzo:{step:'Zoster near the eye (herpes zoster ophthalmicus)', items:[
      'Zoster of the ophthalmic division (V1) of the trigeminal nerve; about half have eye involvement (WikEM)',
      'Hutchinson\'s sign: blisters on the tip of the nose; the nasociliary branch of V1 supplies both the side and tip of the nose and the cornea, so it predicts a higher risk to the eye (WikEM, LITFL)',
      'The rash is classically one-sided, stops at the midline and spares the lower lid; pain may come first (LITFL)',
      'Ask about headache, fever, malaise, blurred vision, eye pain and a red eye (LITFL)',
      'Examine: visual acuity (normal as a rule, may be reduced), corneal sensation (may be lost), eye movements (cranial nerve palsies), pressure (may be raised), the slit lamp and the fundus (LITFL)',
      'Slit lamp: punctate keratitis that becomes a pseudodendrite, which stains poorly, unlike the true dendrite of herpes simplex (WikEM); fluorescein can show dendriform keratitis (LITFL)',
      'The eye can be involved with no rash, or days to weeks after it; the cornea even weeks or months later (LITFL)',
      'Under 40: consider immunocompromise, HIV in particular (WikEM, LITFL)',
      esrc22(HZ_W2 + '; ' + HZ_L1)], next:'hzoq'},
    hzoq:{q:'What did the eye examination show?', hint:'RCEM: anyone suspected of any form of keratitis goes to ophthalmology urgently.', opts:[
      ['Severe: the orbit, optic nerve or a cranial nerve involved, or the patient systemically ill','hzoadm'],
      ['The eye is involved: keratitis, uveitis, reduced vision, raised pressure, or you are not sure','hzoeye'],
      ['A normal eye examination, with or without Hutchinson\'s sign','hzono']]},
    hzoadm:{end:'admit', title:'Severe zoster near the eye: admit for IV antiviral', items:[
      'Severe (orbital, optic nerve or cranial nerve involvement) or systemically ill: admit for IV aciclovir (LITFL)',
      'The eye team: ophthalmology referral and close follow-up when the eye is involved (LITFL)',
      'IV aciclovir: its dose by kidney function and how to give it are in the department\'s ED antimicrobial guides; the NAG\'s A7 (3.8) sends the reader to A14, by link'],
      links:[HZ_NAG_A7, HZ_NAG_A14,['#antibiotics','ED antimicrobial guides: IV aciclovir'],['#eye-red--redrefer','Red eye: the eye team, urgently']],
      gap:esrc22(HZ_L1) + ' The department\'s eye route and the admitting team are under Still to confirm.'},
    hzoeye:{end:'refer', title:'The eye is involved: the eye team', items:[
      'Eye involvement: an ophthalmology referral and close follow-up (LITFL)',
      'Any suspected keratitis: urgent referral to ophthalmology; zoster keratitis needs specialist review and systemic antivirals (RCEM)',
      'Steroid drops are the ophthalmologist\'s decision (WikEM, LITFL)',
      'Untreated, it can cause severe inflammation and permanent loss of vision (LITFL)',
      'When to start the antiviral: WikEM, for a rash under 1 week old; LITFL, effective within 72 hours of symptoms but to be considered in almost every case',
      HZ_AV],
      links:[HZ_NAG_A7, HZ_NAG_A14,['#eye-red--redrefer','Red eye: the eye team, urgently'],['#ckd-cpg--abx','CKD CPG: antivirals by kidney function (its Doses tab)']],
      gap:esrc22(HZ_L1 + '; ' + HZ_R2 + '; ' + HZ_R3 + '; ' + HZ_W2) + ' The department\'s eye route is under Still to confirm.'},
    hzono:{end:'neutral', title:'Normal eye examination today', items:[
      'When to start the antiviral: WikEM, for a rash under 1 week old; LITFL, effective within 72 hours of symptoms but to be considered in almost every case',
      HZ_AV,
      'The eye can still be involved days to weeks later, and the cornea weeks or months later (LITFL)',
      'Tell the patient to come back with any new eye symptom or sign (LITFL)',
      'Hutchinson\'s sign predicts a higher risk to the eye (LITFL)',
      'Pain relief by mouth; IV analgesia may be needed, as the first 2 weeks may be very painful (LITFL)'],
      links:[HZ_NAG_A7, HZ_NAG_A14,['#ckd-cpg--abx','CKD CPG: antivirals by kidney function (its Doses tab)']],
      gap:esrc22(HZ_L1 + '; ' + HZ_W2) + ' Not in the sources read: how soon Hutchinson\'s sign with a normal eye examination should see the eye team (same day or the next clinic). Under Still to confirm.'},

    rhq:{q:'Any blisters, or severe ear pain?', info:[
        'First a stroke: a spared forehead, weak or clumsy limbs, double vision or trouble speaking goes to the stroke pathway (RCEM, WikEM)',
        'Then the ear canal: with diabetes or weak immunity, severe ear pain may be malignant otitis externa, an urgent ENT referral (RCEM)',
        'Then blisters: in and behind the ear, the side of the neck, the tongue, the inside of the cheek and the palate (LITFL, RCEM)'],
      pl:[['#stroke-tia','Stroke and TIA'],['#nosebleed-ent--moe','Malignant otitis externa: the check'],['#bells-palsy','Facial weakness: Bell\'s palsy or not']], opts:[['Yes, either one','rhs'],['Neither: a facial palsy alone','rhno']]},
    rhno:{end:'neutral', title:'A facial palsy alone: not Ramsay Hunt so far', items:[
      'A central cause first: ask the patient to close the eyes tightly or wrinkle the forehead. If the forehead is spared the lesion is central, such as a stroke, a subdural haematoma or a tumour, and needs imaging (RCEM): start with the stroke pathway',
      'A weak forehead does not rule a stroke out: one in the pons weakens it too (LITFL). Look for a sixth nerve palsy, vertigo, hearing loss, ataxia and weak limbs on the other side (WikEM)',
      'Come back if a rash develops: in 15% of Ramsay Hunt the blisters appear after the facial weakness (RCEM)',
      'Nothing else in the history or on examination: likely Bell\'s palsy. Go through the first list on its page, linked below, before you say so; its eye care, steroid and follow-up are there too'],
      links:[['#bells-palsy','Facial weakness: Bell\'s palsy or not'],['#stroke-tia','Stroke and TIA'],['#zoster--rhs','Ramsay Hunt: its signs']], gap:esrc22(HZ_R1) + ' ' + HZ_PONS},
    rhs:{step:'Ramsay Hunt syndrome (zoster of the facial nerve)', items:[
      'A facial nerve palsy with a vesicular rash: zoster reactivating in the seventh cranial nerve (RCEM, LITFL)',
      'Look for blisters in every presumed Bell\'s palsy: in and behind the ear, the side of the neck, the tongue, the inside of the cheek and the palate (LITFL, RCEM)',
      'Severe ear pain is a clue: it may come before both the palsy and the blisters (LITFL). Some pain does not rule out Bell\'s palsy: typically little or none (LITFL), but pain in the face or behind the ear, or a full ear, in about half (RCEM)',
      'With diabetes or weak immunity, look in the ear canal first: malignant otitis externa also gives severe ear pain and a facial palsy, and needs urgent ENT referral (RCEM, WikEM)',
      'There may also be tinnitus, hearing loss and vertigo (WikEM); it is on RCEM\'s list of peripheral causes of vertigo. A stroke in the pons also gives a facial palsy with vertigo and hearing loss (WikEM): check the eye movements, the limbs and balance',
      'In 15% the blisters appear after the facial weakness, so a patient diagnosed with Bell\'s palsy must come back if a rash develops (RCEM)',
      'A worse outlook than Bell\'s palsy; poorer over 50 or with complete paralysis (LITFL, WikEM)',
      'In Bell\'s palsy, adding an antiviral to the steroid has not been shown to help (RCEM; WikEM and LITFL consider one when it is severe); in Ramsay Hunt, RCEM\'s best evidence, though high-quality studies are lacking, favours the two together',
      esrc22(HZ_R1 + '; ' + HZ_L2 + '; ' + HZ_W3 + '; ' + HZ_R5) + ' WikEM, Malignant otitis externa (read 28 Dec 2026). ' + HZ_PONS], next:'rhsend'},
    rhsend:{end:'neutral', title:'Ramsay Hunt: antiviral and steroid, and where', items:[
      'An antiviral with a steroid: prednisolone 60 mg daily, the form the ED pharmacy stocks (5 mg tablets), where WikEM names prednisone 60 mg daily for 7 days; how long, 7 days or a taper, is for ORL to say and is under Still to confirm. RCEM, high-dose steroid with aciclovir, on the best evidence there is (high-quality studies are lacking); LITFL, the steroid\'s benefit is less clear but expert consensus favours it',
      'Before the steroid: pregnant, a child, diabetes or another steroid caution (WikEM\'s list, for any use)? Ask a senior first, as on the facial weakness page, linked below',
      'When to start: WikEM says treatment works best started within 3 days of symptoms (its line heads the whole treatment list); LITFL, the antiviral within 72 hours',
      'Severe, with vertigo, tinnitus or hearing loss: first make sure it is not a stroke. WikEM admits severe cases and considers an IV antiviral; LITFL, consider IV first, then oral',
      HZ_AV,
      'Protect the eye. A lid that does not close fully: ophthalmology follow-up (RCEM, for any facial nerve palsy); LITFL says consider it',
      'Where it goes differs. WikEM: primary care follow-up on one page; ENT or neurology follow-up, and admission when severe, on its newer page (Facial paralysis). LITFL: neurology review for every case, and many may need admission'],
      links:[['#bells-palsy--eye','Eye care: drops, ointment and tape'],['#bells-palsy--ster','The steroid: reasons to ask first'],['#zoster--ic','Who can catch it'],HZ_NAG_A14,['#ckd-cpg--abx','CKD CPG: antivirals by kidney function (its Doses tab)'],['#red-flags--dz1','Dizziness or vertigo: red flags']],
      gap:esrc22(HZ_W3 + '; ' + HZ_R1 + '; ' + HZ_L2) + ' WikEM, Facial paralysis (22 Mar 2026) and Prednisone, read 27 Dec 2026. The team that takes it, and how long the steroid runs, are under Still to confirm.'},

    imm:{step:'Widespread zoster, or an immunocompromised patient', items:[
      'Disseminated: more than 20 lesions outside the main and neighbouring dermatomes (WikEM; its footnote adds 3 or more dermatomes); it can spread to the liver, lung and brain',
      'Disseminated, atypical or severe zoster: consider looking for immunocompromise; it may be how HIV first shows (WikEM)',
      'Immunocompromised: consider looking for pneumonitis, hepatitis and encephalitis (WikEM)',
      'Immunocompromised: give the antiviral whatever the time since the rash (WikEM)',
      'Disseminated zoster needs airborne precautions (WikEM)',
      esrc22(HZ_W1 + '; ' + HZ_W4)], next:'immq'},
    immq:{check:'any', q:'Any reason to admit?', hint:'WikEM\'s admission criteria.', items:['Disseminated zoster','CNS involvement','Severely immunosuppressed'],
      opts:[['One or more','immadm'],['None','immout']]},
    immadm:{end:'admit', title:'Admit: disseminated, CNS involvement or severely immunosuppressed', items:[
      'Admit for disseminated zoster, CNS involvement or severe immunosuppression (WikEM)',
      'Airborne precautions for disseminated zoster (WikEM)',
      'Uptriage by the department\'s rules: the patient may not belong in the Green Zone',
      'The antiviral and its route: the NAG by link (A5, 2.12, sends the reader to A14; A2, 1.7 for encephalitis); if IV aciclovir is given, its dose by kidney function and how to give it are in the department\'s ED antimicrobial guides'],
      links:[HZ_NAG_A5, HZ_NAG_A14, HZ_NAG_A2,['#antibiotics','ED antimicrobial guides: IV aciclovir'],['#gz-rules--glance','The Green Zone at a glance'],['#infection-alerts','Infection alerts']],
      gap:esrc22(HZ_W1) + ' Not in the educational sources read: whether these patients need the antiviral IV (WikEM\'s line offers IV or oral and is unclear as printed); the NAG (A14) by link. Where the patient waits under airborne precautions is under Still to confirm.'},
    immout:{end:'neutral', title:'Immunocompromised, not for admission', items:[
      'Give the antiviral whatever the time since the rash (WikEM)',
      HZ_AV,
      'Disseminated, atypical or severe zoster may be how HIV first shows: consider looking for immunocompromise (WikEM)'],
      links:[HZ_NAG_A5, HZ_NAG_A14,['#ckd-cpg--abx','CKD CPG: antivirals by kidney function (its Doses tab)']],
      gap:esrc22(HZ_W1 + '; ' + HZ_W4) + ' Not in the sources read: follow-up for an immunocompromised patient sent home.'},

    phn:{end:'discharge', title:'Postherpetic neuralgia', items:[
      'Pain that lasts beyond 3 months from the blisters is postherpetic neuralgia; the risk rises with age (WikEM)',
      'Antivirals do not treat it once it has developed (WikEM)',
      'In the ED: a gabapentinoid (pregabalin or gabapentin) or a lignocaine 5% patch; for a short flare, ketamine or an IV lignocaine infusion; usually home with pain relief (WikEM)',
      'LITFL: consider amitriptyline or gabapentin',
      'The ED pharmacy list has amitriptyline, gabapentin and pregabalin'],
      links:[['#pharmacy','ED pharmacy list']],
      gap:esrc22(HZ_W4 + '; ' + HZ_W1 + '; ' + HZ_L1) + ' No Malaysian source read gives a dose for postherpetic neuralgia: the department\'s choice is under Still to confirm.'},

    ic:{end:'neutral', title:'Who can catch it', items:[
      'Infectious until the lesions have crusted over (WikEM)',
      'Spread by droplets from the throat in chickenpox, or by contact with blister fluid in chickenpox or shingles (LITFL, WikEM)',
      'Disseminated zoster needs airborne precautions (WikEM)',
      'Contacts who are immunosuppressed, pregnant or newborn: consider varicella-zoster immunoglobulin (WikEM)',
      'The third trimester of pregnancy is on LITFL\'s list of risk factors for pneumonia with chickenpox (LITFL)'],
      links:[['#infection-alerts','Infection alerts']],
      gap:esrc22(HZ_W1 + '; ' + HZ_W5 + '; ' + HZ_L3) + ' Not in the sources read: a pregnant or non-immune staff member exposed to a patient, covering localised lesions, isolating a localised zoster patient in the ED, when a staff member with zoster may work, and whether chickenpox is notifiable in Malaysia. Under Still to confirm.'}
  },
  advice:[
    'You can pass the virus on until every blister has crusted over.',
    'The blisters may take 4 weeks or more to heal.',
    'Shingles near the eye: see a doctor if you notice any new problem with your eye.'],
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'When to start the antiviral', src:'Read 22 Dec 2026', items:[
        'Ordinary zoster: within 72 hours of the rash, or later while new vesicles form; any time if immunocompromised (WikEM). The NAG (A14, 7.3) prints its own window and who to treat, by link',
        'Zoster near the eye: a rash under 1 week old (WikEM) against within 72 hours, but considered in almost every case (LITFL)',
        'Ramsay Hunt: treatment best within 3 days (WikEM, a line over its whole treatment list) or the antiviral within 72 hours (LITFL)']},
      {h:'Ramsay Hunt', src:'Read 22 Dec 2026', items:[
        'Steroid: 60 mg daily for 7 days of prednisone (WikEM; the guide names prednisolone, the form the ED pharmacy stocks), high-dose on the best evidence there is, high-quality studies lacking (RCEM), favoured by expert consensus on less clear evidence (LITFL)',
        'Where it goes: primary care follow-up (WikEM, its zoster page), ENT or neurology follow-up and admission when severe (WikEM, its Facial paralysis page), or neurology review for every case, with many needing admission (LITFL)']},
      {h:'Disseminated zoster', src:'WikEM', items:['More than 20 lesions outside the main and neighbouring dermatomes (WikEM\'s text) against 3 or more dermatomes (its footnote); no other source read defines it']}]},
    {l:'Sources', notes:[
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read 22 Dec 2026', items:[
        'WikEM: Acute herpes zoster; Herpes zoster ophthalmicus; Herpes zoster oticus; Postherpetic neuralgia; Varicella. wikem.org, CC BY-SA 4.0',
        'LITFL: A Pox On Your Eye; Ramsay Hunt Syndrome; Varicella Zoster (CCC). litfl.com, CC BY-NC-SA 4.0',
        'RCEMLearning: Facial Palsy; 24-Hour Ophthalmic Emergencies, part 1; Atraumatic Red Eye; Eye: Initial Assessment; Vertigo; Chest Pain Syndromes. rcemlearning.co.uk, CC BY-NC 3.0',
        'Each in the guide\'s own words, credited; none endorses this guide. No antiviral dose is copied from them'],
        refs:[['WikEM, Acute herpes zoster','https://wikem.org/wiki/Acute_herpes_zoster'],['WikEM, Herpes zoster ophthalmicus','https://wikem.org/wiki/Herpes_zoster_ophthalmicus'],['WikEM, Herpes zoster oticus','https://wikem.org/wiki/Herpes_zoster_oticus'],['WikEM, Postherpetic neuralgia','https://wikem.org/wiki/Postherpetic_neuralgia'],['WikEM, Varicella','https://wikem.org/wiki/Varicella'],['LITFL, A Pox On Your Eye','https://litfl.com/a-pox-on-your-eye/'],['LITFL, Ramsay Hunt Syndrome','https://litfl.com/ramsay-hunt-syndrome/'],['LITFL, Varicella Zoster','https://litfl.com/ccc/varicella-zoster/'],['RCEMLearning, Facial Palsy','https://www.rcemlearning.co.uk/reference/facial-palsy/'],['RCEMLearning, 24-Hour Ophthalmic Emergencies, part 1','https://www.rcemlearning.co.uk/foamed/24-hour-ophthalmic-emergencies-part-1-acute-red-eye/'],['RCEMLearning, Atraumatic Red Eye','https://www.rcemlearning.co.uk/reference/atraumatic-red-eye/'],['RCEMLearning, Eye: Initial Assessment','https://www.rcemlearning.co.uk/reference/eye-initial-assessment/'],['RCEMLearning, Vertigo','https://www.rcemlearning.co.uk/reference/vertigo/'],['RCEMLearning, Chest Pain Syndromes','https://www.rcemlearning.co.uk/reference/chest-pain-syndromes/']]},
      {h:'Malaysian sources', src:'MOH; MaHTAS; the department', items:[
        'National Antimicrobial Guideline 2024 (MOH, online): A14 (7.2, 7.3), A7 (3.8), A5 (2.12) and A2 (1.7) by name and link only; no regimen, window or criterion is copied',
        'CPG Management of Chronic Kidney Disease, 2nd edition (MaHTAS 2018), Appendix 3: the antiviral row, on the guide\'s CKD CPG entry (not repeated here)',
        'The ED antimicrobial guides (2nd edition, Feb 2024) and the ED pharmacy list (14 Apr 2025), on the guide\'s own pages',
        'No Malaysian guideline on zoster was found in what was searched: 32 of the 109 Academy CPGs (as text), and the MOH AMO guidelines in ophthalmology and in emergency medicine, which do not mention it']}]}],
  notesFoot:'Facts from open educational sources in the guide\'s own words, each credited on its step (rule 8, admitted 26 Nov 2026). Antivirals: the NAG by name and link only. Where the sources differ, each is given with its source; the department\'s choice is under Still to confirm. Not a department protocol.'
};
eduSteps('zoster');

/* ---------- Shoulder dislocation (sources/edu/shoulder-entry.js, checked in shoulder-entry-check.md) ---------- */
/* ================= 22 Dec 2026: anterior shoulder dislocation (draft entry, from sources/edu/shoulder.md) =================
   Teaching facts from the open-licence sites admitted on 26 Nov 2026 (WikEM, RCEMLearning, LITFL, St Emlyn's), in the
   guide's own words, each credited, every number read on its page on 22 Dec 2026 (sources/edu/shoulder.md, rows 1 to 113).
   The department leads: every joint dislocation, the shoulder included, goes to the on-call orthopaedic team before or after
   reduction, not to the clinic (referral-rules--ortho, --orthoc). Pain relief, sedation and reduction techniques are teaching
   background from the sources, never the department's procedure; who reduces is already under Still to confirm (the
   orthopaedic memo's point 2.1.1). The MOH SPG for AMOs in Emergency Medicine and Trauma Services is cited only (rule 3).
   The CoA and MSA anaesthesia medication guideline (MY_ANS, data35.js) was not read for sedation: nothing here comes from it.
   24 Dec 2026, at Krishna's "Yes, pass all seven on" (the dose review, his Claude Doc "Green Zone guide: doses to confirm"):
   the sedation step takes its doses from the department's dosing and dilution guide (pp 105, 125), the MOH ETD pain
   guideline, 2nd ed., 2020 (pp 28, 37, 40; in the guide's own words, as its copyright reserves all rights; rule 3
   applies to its advisor, so it is cited only) and the RCEM Best Practice Guideline on procedural sedation (Aug 2022, p31),
   each read on its page that day. The lignocaine maximum stays under Still to confirm, for Pharmacy.
   No advice array: return advice after a reduction is not in the sources read (row 114). */
const SH_READ = '22 Dec 2026';
const SH_WA = 'WikEM, Anterior shoulder dislocation', SH_WS = 'WikEM, Shoulder dislocation', SH_WP = 'WikEM, Posterior shoulder dislocation', SH_WI = 'WikEM, Inferior shoulder dislocation', SH_WX = 'WikEM, Axillary neuropathy', SH_WSED = 'WikEM, Sedative agents (the table on its Procedural sedation page)';
const SH_R = 'RCEMLearning, Shoulder and Brachial Plexus Injury (reviewed 30 Oct 2025)', SH_RA = 'RCEMLearning module, Anterior/Inferior Gleno-humeral Dislocation (a module page that prints no licence)', SH_RM = 'RCEMLearning module, Medico-legal and Other Considerations (a module page that prints no licence)', SH_RN = 'RCEMLearning FOAMed, Which shoulder relocation technique is best? (May 2023)', SH_RP = 'RCEMLearning, Safe Sedation Procedures in Adults (reviewed 8 Sep 2025)';
const SH_LP = 'LITFL, Posterior Shoulder Dislocation (M Cadogan)', SH_LF = 'LITFL, FARES method for Shoulder Reduction (C Nickson)', SH_LC = 'LITFL, Cunningham Shoulder Technique (C Nickson)', SH_LS = 'LITFL, Spaso technique (N Long)', SH_LB = 'LITFL, Bankart Lesion', SH_LH = 'LITFL, Hill-Sachs defect', SH_LA = 'LITFL, Axillary Nerve Lesions (R Buttner, J Hayes)', SH_LW = 'LITFL, Dislocated? Put your shoulder into it! (J Hensley; a wilderness setting)';
const SH_SP = 'St Emlyn\'s, FRCEM revision guide: procedure stations', SH_SN = 'St Emlyn\'s, NEM Conference 2018 (a conference report)';
const SH_MOH = 'MOH Standard Practice Guidelines for Assistant Medical Officers in Emergency Medicine and Trauma Services (Nov 2023), Chapter 18, pp 44 to 45, and Appendix 16, p101';
const SH_DEPT = 'Department: joint dislocation reminder, 26 Jun 2023; Orthopaedic Department letter, 17 Jan 2018; orthopaedic referral memo HKL/JK/98/188/3(8)24, 17 May 2024 (the guide\'s referral rules).';
const SH_DEPT_LINE = 'The department: every joint dislocation, the shoulder included, goes to the ortho MO on call 1 or 2, before or after reduction, not to the orthopaedic clinic';
const SH_DOSE = 'the department\'s dosing and dilution guide (3rd ed., Jan 2026), printed pp 105, 125, 126 and 174; MOH, Pain Management in Emergency & Trauma Department, 2nd ed., 2020, printed pp 28, 37 and 40 (in the guide\'s own words: its copyright reserves all rights); RCEM Best Practice Guideline, Procedural Sedation in the Emergency Department (Aug 2022), p31; ' + SH_RP + '. Doses read 24 and 30 Dec 2026';
/* "All joints" (Krishna, 30 Dec 2026): how, not who */
const SH_PSA = 'The department: when a joint is reduced, the shoulder included, it is under PSA (the guide owner, 30 Dec 2026)';
const SH_REF = [['#referral-rules--orthoc','Refer to the orthopaedic team on call'],['#referral-rules--ortho','Orthopaedics: on call or clinic?']];
const SH_XR = [['#xray-guide--sh','Shoulder films: two views'],['#xray-guide--sh2','Where is the humeral head? (the shoulder in 3D)'],['#xray-guide--sh3','Do not miss a posterior dislocation']];

P['shoulder-dislocation'] = {
  title:'Shoulder dislocation: teaching notes', grp:'cpg', own:true,
  src:'WikEM, RCEMLearning, LITFL and St Emlyn\'s, in the guide\'s own words; the department\'s referral rules lead',
  lead:'Recognising an anterior dislocation and the posterior one that is missed, the nerve and vessel check, the films before and after, and what the sources say on pain relief, sedation and the reduction techniques, read on 22 Dec 2026. The department\'s route leads: every shoulder dislocation goes to the orthopaedic MO on call, before or after reduction. The techniques here are teaching background, not the department\'s procedure.',
  kw:'shoulder dislocation dislocated shoulder shoulder reduction reduction bahu terkehel terkehel luxatio erecta glenohumeral anterior posterior relocation relocate fares cunningham davos snowbird spaso kocher milch stimson countertraction hill-sachs bankart axillary nerve military patch intra-articular entonox penthrox sling immobiliser',
  start:'menu',
  nodes:{
    menu:{q:'What do you need?', hint:'The department\'s route: refer every joint dislocation, the shoulder included, to the on-call orthopaedic team (the ortho MO on call 1 or 2), before or after reduction, not to the clinic. When it is reduced, it is under PSA (the guide owner, 30 Dec 2026). Who reduces when the orthopaedic team cannot do it at once (the orthopaedic memo\'s point 2.1.1) is under Still to confirm. The pain relief and technique steps are teaching background from the sources.', opts:[
      ['Is it dislocated, and which way?','rec'],
      ['Nerves and vessels: before and after','nv'],
      ['Films: before and after','film'],
      ['Pain relief and sedation: what the sources print','sed'],
      ['Reduction techniques: see each one move','tech'],
      ['After reduction: sling, follow-up, recurrence','aft'],
      ['Refer: the department\'s route','ref']]},

    rec:{step:'Recognise an anterior dislocation', items:[
      'The shoulder accounts for 50% of all major joint dislocations, and 90 to 98% of shoulder dislocations are anterior (WikEM)',
      'Mostly trauma, such as a fall onto the hand (FOOSH) or a road crash (WikEM); often forced external rotation of the arm (RCEM)',
      'The arm is held abducted and externally rotated; the shoulder looks squared off, its rounded outline lost; pain makes it hard to bring the hand to the other shoulder (WikEM)',
      'From behind, the acromion becomes the most lateral point of the shoulder (RCEM module)',
      esrc22(SH_WA + '; ' + SH_R + '; ' + SH_RA)], next:'recq'},
    recq:{q:'Which way does it look?', hint:'About half of posterior dislocations are missed at first presentation (LITFL). ' + esrc22(SH_LP),
      opts:[['Held out and turned out, squared off: anterior','nv'],['Held in and turned in, cannot turn out, or after a fit or an electric shock: think posterior','post'],['Arm straight up, the hand on or behind the head: inferior','inf']]},

    post:{step:'Posterior dislocation: do not miss it', items:[
      '2 to 4% of shoulder dislocations (WikEM); about half go undiagnosed at first presentation (LITFL)',
      'It goes with seizures and electrocution (RCEM); WikEM adds lightning strikes, and to think of it in alcohol withdrawal even without a clear story of injury',
      'About 15% are bilateral (LITFL); keep a low threshold to film both shoulders in these settings (RCEM)',
      'The shoulder can look surprisingly normal, and typically the patient cannot externally rotate (RCEM); the arm is held in internal rotation and adduction (LITFL); the back of the shoulder is prominent and the front flattened (WikEM)',
      'An AP film alone cannot rule it out: it is often normal or near normal (LITFL). Signs on the AP: the light bulb, the rim sign (a widened joint space), an empty-looking front of the glenoid, and the trough sign, a vertical line from an impression fracture of the front of the humeral head (LITFL)',
      'The second view: RCEM sees these injuries best on the axillary (or modified axial) view, says that without it injuries will be missed, and does not recommend the Y view; on WikEM\'s Y view the head lies behind, without the normal overlap of head and glenoid',
      'An impaction fracture of the anteromedial humeral head (a reverse Hill-Sachs lesion) may go with it (LITFL)',
      esrc22(SH_WP + '; ' + SH_LP + '; ' + SH_R + '; ' + SH_RM)], next:'postend'},
    postend:{end:'refer', title:'Shoulder dislocation, posterior: refer to the orthopaedic team on call', items:[
      SH_DEPT_LINE,
      'How it is reduced differs: WikEM, most need procedural sedation, with the arm adducted, traction along the humerus while an assistant pushes the head forward, and films afterwards; LITFL, a closed reduction under general anaesthetic where the impression fracture is under 25% of the humeral head and it is diagnosed within 6 weeks of injury',
      'Afterwards: WikEM, a sling (with or without a swathe) or immobiliser in adduction and internal rotation until orthopaedic follow-up, and, among its reasons for surgery, an articular defect over 25% or a dislocation over 3 weeks; LITFL, immobilised in a neutral or externally rotated position for 4 weeks',
      SH_PSA + '. It does not mention a general anaesthetic, which some sources ask for here'],
      links:[...SH_REF, SH_XR[2], SH_XR[0]], gap:SH_DEPT + ' ' + esrc22(SH_WP + '; ' + SH_LP) + ' Where they differ is under Still to confirm.'},

    inf:{end:'refer', title:'Shoulder dislocation, inferior (luxatio erecta): refer', items:[
      'Under 1% of shoulder dislocations: the humerus fully abducted, the hand on or behind the head (WikEM)',
      'The humeral head can be felt in the axilla or on the side of the chest wall (WikEM)',
      'WikEM\'s page lists a humeral neck or shaft fracture and a suspected major vascular injury as contraindications to closed reduction; a closed reduction that fails may be buttonholed through the capsule: orthopaedics, for open reduction (WikEM)',
      SH_DEPT_LINE],
      links:[...SH_REF], gap:SH_DEPT + ' ' + esrc22(SH_WS + '; ' + SH_WI)},

    nv:{step:'Nerves and vessels: check and record, before and after', items:[
      'Reassess and record the neurovascular status before and after a reduction, a splint or a plaster (St Emlyn\'s); WikEM calls the nerve check before and after critical',
      'Axillary nerve: the commonest finding is numbness over the deltoid, the "military patch" (WikEM), over its lower half (LITFL); weak abduction from 15 to 90 degrees (WikEM); RCEM: deltoid and teres minor weak, with numbness over a small part of the lateral upper arm; teres minor weakness usually goes unnoticed (LITFL)',
      'How often: WikEM\'s background says it may be present in 42% of anterior dislocations (a figure WikEM takes from StatPearls, a source this guide does not use); the same page\'s complications section says up to 14%, usually recovering by itself',
      'Brachial plexus: test elbow flexion (C5-6), wrist extension (C6) and finger abduction and adduction (C8-T1) (WikEM)',
      'Most nerve injuries are stretch injuries (neuropraxia); a cut nerve is rare (WikEM)',
      'An axillary artery injury is rare, but rule it out (WikEM)',
      'MOH (the AMO emergency guideline): a nerve injury from a fracture or dislocation threatens the limb; immobilise the limb and assess the seven P\'s (pain, pulse, paraesthesia, pallor, paralysis, capillary refill, poikilothermia); check pulse, movement and sensation before and after a splint, with analgesia if indicated',
      esrc22(SH_SP + '; ' + SH_WA + '; ' + SH_LA + '; ' + SH_WX + '; ' + SH_R) + ' Malaysia: ' + SH_MOH + ', cited only.'], next:'film'},

    film:{step:'Films: before and after', items:[
      'Which views: at least three, the AP, an orthogonal view and a modified axillary (WikEM, anterior dislocation page); the AP, scapular Y and axillary (WikEM, shoulder dislocation page); RCEM always asks for two, the AP and a modified axial, the axial preferred to the Y view as less likely to be misread. The guide\'s own film steps use the Y view (Reading X-rays)',
      'WikEM: the axillary or Y view helps tell an anterior from a posterior dislocation',
      'Look for associated fractures: a Hill-Sachs or Bankart lesion (WikEM), a fracture of the greater tuberosity (WikEM)',
      'Before reduction: WikEM lists when imaging may be skipped (age under 40, no trauma, several past dislocations, clinically certain) and does not say whether all or any must apply; RCEM FOAMed (May 2023), the reviewer\'s clinical bottom line: always film first in older patients or with any hint of trauma',
      'Bedside ultrasound can show both the dislocation and a successful reduction (WikEM)',
      'After reduction: a film to confirm it (WikEM)',
      'A normal film with a strong clinical concern: treat on clinical grounds (RCEM)',
      esrc22(SH_WA + '; ' + SH_WS + '; ' + SH_R + '; ' + SH_RN)], next:'noq'},
    noq:{check:'any', q:'Any of WikEM\'s reasons to involve orthopaedics before or instead of an ED reduction?', hint:'WikEM\'s anterior dislocation page. With a fracture: a greater tuberosity fracture alone may be reduced under sedation, a surgical neck fracture not in the ED (one Irish ED audit, 2026; see Before you reduce). WikEM lists a humeral neck or shaft fracture as a contraindication to closed reduction only on its inferior dislocation page. The department refers every dislocation to the on-call orthopaedic team either way. ' + esrc22(SH_WA + '; ' + SH_WI),
      items:['Dislocated for over 4 weeks (chronic)','Dislocated for 3 to 4 weeks','An associated humeral fracture','A subacute dislocation','A reduction that has failed'],
      opts:[['One or more','noed'],['None','ref']]},
    noed:{end:'refer', title:'Shoulder dislocation: WikEM involves orthopaedics', items:[
      'A chronic dislocation (over 4 weeks): do not reduce it in the ED, for the risk of arterial injury (WikEM)',
      'Dislocated for 3 to 4 weeks: reduce only with orthopaedics, and likely in theatre (WikEM)',
      'An associated humeral fracture, a subacute dislocation, or a reduction by the emergency physician that has failed: WikEM indicates an orthopaedic consult',
      SH_DEPT_LINE],
      links:[...SH_REF, SH_XR[0]], gap:SH_DEPT + ' ' + esrc22(SH_WA) + ' WikEM\'s pages give over 4 weeks, 3 to 4 weeks and (posterior) over 3 weeks: the cut-off is under Still to confirm. With a fracture: see Before you reduce; the department\'s choice is under Still to confirm.'},
    ref:{end:'refer', title:'Shoulder dislocation: refer to the orthopaedic team on call', items:[
      SH_DEPT_LINE,
      'Make a formal referral: "opinion only" referrals are not accepted (the orthopaedic memo)',
      'Who reduces a shoulder when the orthopaedic team cannot do it at once (the orthopaedic memo\'s point 2.1.1) is not yet in the guide: it is under Still to confirm',
      SH_PSA + '. It does not say who reduces it',
      'Check and record nerves and vessels before and after any reduction (St Emlyn\'s; WikEM)',
      'The pain relief, sedation and technique steps of this entry are teaching background from the sources, not the department\'s procedure'],
      links:[...SH_REF, ['#referral-rules--orthmemo','The orthopaedic memo\'s other points'], ...SH_XR], gap:SH_DEPT + ' ' + esrc22(SH_SP + '; ' + SH_WA)},

    sed:{end:'neutral', title:'Shoulder dislocation: pain relief and sedation in the sources', items:[
      SH_PSA + '. The orthopaedic memo has the ED team give the PSA for a closed manual reduction, CMR (its point 2.1.3). Who reduces a dislocation (2.1.1) is under Still to confirm. Entonox, Penthrox or lignocaine into the joint alone, below: ask the EP whether the rule allows it',
      'The sooner it is diagnosed, the easier it is to reduce, often under Entonox or Penthrox alone (RCEM). Neither is on the ED pharmacy list or in the department\'s dosing and dilution guide',
      'Procedural sedation is often needed (WikEM); it should follow a locally approved policy, with monitoring (RCEM)',
      'Where: reducing a dislocation of a major joint under these drugs belongs in a monitored clinical area, with enough staff, by clinicians with advanced airway skills and training in these drugs (MOH ETD pain guideline, 2nd edition, 2020, p28)',
      'Midazolam, adult IV: 0.5 to 2.5 mg as a slow bolus over 1 to 2 minutes, repeated every 2 to 5 minutes as needed; usual total 5 mg (dosing guide, printed p125). 65 and over: 0.02 mg/kg, then 0.01 mg/kg (MOH, Table 6, printed p40), or consider a dose 20 to 50% lower (dosing guide, printed p126), or 0.5 mg at a time (RCEM, Aug 2022, p33). Over 60, or chronically ill or debilitated: start at 0.5 to 1 mg, then 0.5 mg doses, a total under 3.5 mg (RCEMLearning)',
      'Ketamine, adult IV: start at 1 mg/kg, where the dosing guide\'s 1 to 2 mg/kg over 1 to 2 minutes (printed p105; repeat 0.5 to 1 mg/kg every 5 to 10 minutes) and the MOH guideline\'s 0.5 to 1 mg/kg (then 0.25 to 0.5 mg/kg) meet. 65 and over: 0.25 to 0.5 mg/kg, then 0.25 mg/kg (MOH, Table 6, printed p40), or 10 to 30 mg (RCEM, p33)',
      'Propofol, adult IV: 0.5 to 1 mg/kg, then 0.25 to 0.5 mg/kg every 1 to 3 minutes as needed (dosing guide, printed p174), or 0.5 to 1 mg/kg over 1 minute, then 0.5 mg/kg (MOH). 65 and over: 0.5 mg/kg over 3 minutes, then 0.25 mg/kg (MOH, Table 6, printed p40), or 10 to 20 mg slowly, then the same again (RCEM, p33). Never a fast push at that age (US label)',
      'Fentanyl with midazolam: the MOH guideline lists the pair for closed manual reduction of a fracture or dislocation, beside ketamine with or without midazolam and fentanyl with propofol (printed p37). Give fentanyl first, a few minutes before the sedative, and no more than 0.5 mcg/kg a dose with another sedative (RCEM Best Practice Guideline, Aug 2022, p31)',
      'Where the sources differ on the pair: RCEMLearning says an opioid with a benzodiazepine together is not regarded as safe practice, and that an opioid, when needed, goes first and is given time to work fully before the sedative; WikEM pairs fentanyl with midazolam, fentanyl first',
      'Propofol is often used for orthopaedic reductions for its muscle relaxation, but can depress breathing and lower the blood pressure; ketamine needs caution in the elderly and with known heart disease; etomidate\'s myoclonus is unwelcome for a reduction (WikEM). RCEMLearning lists airway instability or tracheal disease among ketamine\'s relative contraindications',
      'The department\'s dosing and dilution guide has fentanyl (printed pp 59 to 60), ketamine (pp 105 to 107), midazolam (pp 125 to 127), propofol (pp 174 to 176) and lignocaine (pp 115 to 116), all on the hospital\'s 2026 high alert list: it leads on the drug, the dose and the dilution',
      'Staff and monitoring (RCEM, UK practice): three people for IV moderate sedation, a doctor sedating, an operator and a nurse; heart rate, blood pressure, respiratory rate, oxygen saturation and continuous waveform capnography',
      'Fasting: no clear evidence that breaking elective fasting rules raises the risk of aspiration (RCEM); home with written advice after sedation, and a responsible adult (RCEM)',
      'Intra-articular lignocaine instead of sedation: 20 ml of 1% (200 mg), with fewer complications, equal pain control and a shorter stay than sedation (WikEM, shoulder page, from a trial it cites); RCEM: reported to be useful, though at operation on an acute dislocation the injection is often found misplaced',
      'Check the strength: the dosing guide\'s lignocaine is 2% (100 mg in 5 ml, printed p115), and 20 ml of 2% is 400 mg, twice that dose. The maximum for this use is under Still to confirm with Pharmacy; check the dose against the calculator and know the toxicity step',
      'A UK department set up a "shoulder bench" after finding it sedated more than half its patients and did not meet RCEM\'s standard of 75% within 2 hours (St Emlyn\'s, a conference report)'],
      links:[['#dilution','ED dosing and dilution guide'],['#calc-lamax','Local anaesthetic: maximum dose calculator'],['#wounds--la','Local anaesthetic: how much'],['#wounds--last','Local anaesthetic toxicity'],SH_REF[0]],
      gap:esrc22(SH_R + '; ' + SH_WA + '; ' + SH_WS + '; ' + SH_WSED + '; ' + SH_RA + '; ' + SH_RP + '; ' + SH_SN) + ' Doses: ' + SH_DOSE + '. The Malaysian anaesthesia medication guideline (' + MY_ANS + ') is cited in this guide for local anaesthetic only (Wounds), and was not read for sedation. Who in the ED team sedates, with what staff, and the lignocaine maximum for this use are under Still to confirm.'},

    tech:{step:'Reduction techniques: background from the sources', items:[
      'No technique is proven better than another (RCEM). A network meta-analysis of 14 studies and 1189 patients found no significant difference in success against Kocher, the reference method (RCEM FOAMed)',
      'In it, FARES hurt less than Kocher, and FARES, Spaso, external rotation and Milch were more effective than Stimson. One humeral neck fracture was reported, in an 85-year-old woman, from Kocher with added traction: be cautious with rotation in the elderly (RCEM FOAMed)',
      'Usually without sedation (WikEM): FARES, Cunningham, Davos, Snowbird. Usually with sedation (WikEM): Kocher, Milch, scapular manipulation, Stimson, traction-countertraction',
      SH_PSA,
      'Who reduces in the Green Zone is under Still to confirm: these are not the department\'s procedure',
      esrc22(SH_R + '; ' + SH_RN + '; ' + SH_WA)], next:'risk'}, /* risk and the one-method steps are in data52.js */
    techq:{q:'Which techniques?', opts:[['FARES, Cunningham, Davos, Snowbird and Spaso','tno'],['Kocher, Milch, scapular manipulation, Stimson and traction-countertraction','tsed']]},
    tno:{end:'neutral', title:'Shoulder dislocation: FARES, Cunningham, Davos, Snowbird, Spaso', items:[
      'FARES (WikEM; LITFL): the patient supine, hold the wrist; gently oscillate the arm up and down with gentle traction and slowly abduct; at 90 degrees externally rotate; it is usually reduced by about 120 degrees of abduction. LITFL\'s own case was a child, reduced with nitrous oxide',
      'Cunningham (LITFL): the patient sitting upright, the arm adducted at the side, the elbow at 90 degrees so the forearm points forward; the operator squats or kneels beside; never pull, only very gentle traction downward, the weight of the operator\'s forearm, stopping for spasm or pain; massage trapezius, deltoid and biceps in turn; it often reduces with no clear sign, so keep checking. WikEM adds: ask the patient to bring the shoulder back and the chest out',
      'Davos (WikEM): sitting, the knee on the injured side fully flexed and both wrists tied together around it; sit on the patient\'s foot; with the elbows kept in, the patient slowly leans the head back and lets the shoulder roll forward. A retrospective series LITFL reviewed: 86 of 100 reduced',
      'Snowbird (WikEM): seated, the arm adducted and the elbow at 90 degrees, a loop of stockinette over the elbow; an assistant behind gives countertraction, arms under the axillae; the operator\'s foot in the loop presses down',
      'Spaso (RCEM; WikEM does not group it): the arm held externally rotated, in traction, then gradually flexed, up to 180 degrees if needed; RCEM calls it safe and easy. Described in 1998 by Spaso Miljesic, a nurse specialist (LITFL)'],
      links:[SH_REF[0]], gap:esrc22(SH_WA + '; ' + SH_LF + '; ' + SH_LC + '; ' + SH_LW + '; ' + SH_R + '; ' + SH_LS) + ' Teaching background, not the department\'s procedure.'},
    tsed:{end:'neutral', title:'Shoulder dislocation: Kocher, Milch, scapular, Stimson, traction', items:[
      SH_PSA,
      'Kocher (WikEM): adduct, the elbow at 90 degrees; externally rotate (70 to 85 degrees) until resistance is felt; lift the arm forward as far as it goes; then internally rotate, the hand toward the other shoulder. RCEM: it carries a risk of an intra-articular or spiral humeral shaft fracture. A modified Kocher reduces by external rotation alone (WikEM)',
      'Milch (WikEM): slowly abduct and externally rotate the arm to overhead, then push the humeral head up and out with the free hand',
      'Scapular manipulation (WikEM): from behind the patient, push the lower tip of the scapula toward the midline and back with the thumbs',
      'Stimson (WikEM): prone, the arm hanging with a 5 kg weight, for 20 to 30 minutes as needed; WikEM calls it not ideal, as a sedated patient lies face down and may suffocate',
      'Traction-countertraction (WikEM): supine, a sheet round the chest under the affected axilla; an assistant pulls the sheet while you pull along the arm. RCEM: safe, so long as the countertraction puts no local force in the axilla'],
      links:[SH_REF[0], ['#shoulder-dislocation--sed','Pain relief and sedation']], gap:esrc22(SH_WA + '; ' + SH_RA + '; ' + SH_R) + ' Teaching background, not the department\'s procedure.'},

    aft:{end:'neutral', title:'Shoulder dislocation: after reduction', items:[
      'A film to confirm the reduction (WikEM), and recheck nerves and vessels (St Emlyn\'s)',
      SH_DEPT_LINE + '. WikEM\'s model (US) is home after an uncomplicated reduction and a confirming film, with orthopaedic follow-up within 1 week: the department\'s rule leads',
      'Immobilise: WikEM, a sling (with or without a swathe) or immobiliser in adduction and internal rotation until the orthopaedic review; after 1 to 3 weeks, if pain free, a slow return to activity; daily range of motion exercises, leaving out abduction with external rotation, against a frozen shoulder. RCEM: traditionally a sling for three weeks; MR studies favour an external rotation splint for the labrum',
      'Recurrence after a traumatic dislocation: 39% (WikEM); by age, about 90% under 20, 72% under 23 and 27% over 30 (WikEM, two pages); as high as 90% under 20 and 30% over 30 (RCEM)',
      'Older patients have more pain, often from the rotator cuff (RCEM)',
      'Hill-Sachs: a dent in the posterolateral humeral head from impaction on the glenoid (LITFL), always present with recurrent dislocation (RCEM). Bankart: the anteroinferior labrum torn away, in 85 to 97% of first traumatic anterior dislocations (LITFL)',
      'MOH (the AMO emergency guideline): check pulse, movement and sensation before and after a splint (Appendix 16; cited only)'],
      links:[...SH_REF, SH_XR[0]], gap:esrc22(SH_WA + '; ' + SH_WS + '; ' + SH_R + '; ' + SH_LH + '; ' + SH_LB + '; ' + SH_SP) + ' Malaysia: ' + SH_MOH + ', cited only. Not in the sources read: what to come back for after a reduction. The sling, and who sees the patient after an ED reduction and when, are under Still to confirm.'}
  },
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'Shoulder dislocation', src:'The sources on each step, read ' + SH_READ, items:[
        'Axillary nerve injury: 42% (WikEM\'s background, from StatPearls) against up to 14% (WikEM\'s complications, the same page)',
        'Views: three with a modified axillary, the Y view to tell anterior from posterior (WikEM); two, AP and modified axial, the axial preferred and the Y view not recommended for a posterior dislocation (RCEM)',
        'A film before reduction: may be skipped in some patients (WikEM) against always in older patients or with any hint of trauma (RCEM FOAMed, the reviewer\'s bottom line)',
        'With or without sedation: often under Entonox or Penthrox alone if seen early (RCEM), and FARES, Cunningham, Davos and Snowbird usually without sedation (WikEM). The department: when a joint is reduced, it is under PSA (30 Dec 2026)',
        'Sedation: an opiate with a benzodiazepine together is not safe practice (RCEMLearning) against fentanyl with midazolam, fentanyl first (WikEM), and the pair listed for closed manual reduction (MOH ETD pain guideline, p37)',
        'Midazolam: 2 to 2.5 mg at first, then 1 mg doses after 2 to 5 minutes (RCEMLearning), against 0.5 to 2.5 mg, usual total 5 mg (the dosing guide, p125), 1 to 2 mg with fentanyl (WikEM) and 0.02 to 0.03 mg/kg, then 0.01 to 0.02 mg/kg (MOH, p40)',
        'Ketamine: 1 to 2 mg/kg (the dosing guide, p105; WikEM) against 0.5 to 1 mg/kg (MOH, p40); the step starts at 1 mg/kg, where they meet',
        'Propofol: 0.5 to 1 mg/kg over 1 minute (MOH, p40) against over 3 to 5 minutes (WikEM)',
        'Fentanyl: 0.5 to 1 mcg/kg with midazolam (WikEM) against no more than 0.5 mcg/kg with another sedative (RCEM Best Practice Guideline, p31) and 1 to 2 mcg/kg, then 0.5 to 1 mcg/kg, for any procedure (MOH, p40)',
        'Intra-articular lignocaine: 20 ml of 1%, fewer complications than sedation (WikEM) against useful but often found misplaced at operation (RCEM)',
        'Chronic dislocation: over 4 weeks, 3 to 4 weeks, over 3 weeks (WikEM\'s pages)',
        'Sling: about a week, then 1 to 3 weeks, in adduction and internal rotation (WikEM) against three weeks traditionally, or an external rotation splint (RCEM)',
        'Posterior: procedural sedation and an immobiliser in adduction and internal rotation (WikEM) against a general anaesthetic and neutral or external rotation for 4 weeks (LITFL)',
        'Recurrence: 39% overall, about 90% under 20, 27% over 30, 72% under 23 (WikEM) against as high as 90% under 20 and 30% over 30 (RCEM)']}]},
    {l:'Sources', notes:[
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read ' + SH_READ, items:[
        'WikEM: Anterior shoulder dislocation; Shoulder dislocation; Posterior shoulder dislocation; Inferior shoulder dislocation; Axillary neuropathy; Sedative agents. wikem.org, CC BY-SA 4.0',
        'RCEMLearning (Royal College of Emergency Medicine): Shoulder and Brachial Plexus Injury; Safe Sedation Procedures in Adults; FOAMed, May 2023. rcemlearning.co.uk, CC BY-NC 3.0. Two module pages (Anterior/Inferior Gleno-humeral Dislocation; Medico-legal and Other Considerations) print no licence: facts only',
        'LITFL: Posterior Shoulder Dislocation; FARES method; Cunningham Shoulder Technique; Spaso technique; Bankart Lesion; Hill-Sachs defect; Axillary Nerve Lesions; Dislocated? Put your shoulder into it! litfl.com, CC BY-NC-SA 4.0',
        'St Emlyn\'s: FRCEM revision guide, procedure stations; NEM Conference 2018. stemlynsblog.org, CC BY-NC-SA 4.0',
        'Each in the guide\'s own words, credited to its source; none endorses this guide',
        'The sedation doses, read 24 Dec 2026: the department\'s dosing and dilution guide (3rd ed., Jan 2026); MOH, Pain Management in Emergency & Trauma Department, 2nd ed., 2020, in the guide\'s own words, as its copyright reserves all rights; RCEM Best Practice Guideline, Procedural Sedation in the Emergency Department (Aug 2022), facts only'],
        refs:[['WikEM, Anterior shoulder dislocation','https://wikem.org/wiki/Anterior_shoulder_dislocation'],['WikEM, Shoulder dislocation','https://wikem.org/wiki/Shoulder_dislocation'],['WikEM, Posterior shoulder dislocation','https://wikem.org/wiki/Posterior_shoulder_dislocation'],['WikEM, Inferior shoulder dislocation','https://wikem.org/wiki/Inferior_shoulder_dislocation'],['WikEM, Axillary neuropathy','https://wikem.org/wiki/Axillary_neuropathy'],['WikEM, Sedative agents','https://wikem.org/wiki/Template:Sedative_agents'],
          ['RCEMLearning, Shoulder and Brachial Plexus Injury','https://www.rcemlearning.co.uk/reference/shoulder-and-brachial-plexus-injury/'],['RCEMLearning module, Anterior/Inferior Gleno-humeral Dislocation','https://www.rcemlearning.co.uk/modules/shoulder-and-brachial-plexus/lessons/management-50/topic/traumatic-conditions-dislocations-anteriorinferior-glenohumeral-dislocation/'],['RCEMLearning module, Medico-legal and Other Considerations','https://www.rcemlearning.co.uk/modules/shoulder-and-brachial-plexus/lessons/medicolegal-and-other-considerations/'],['RCEMLearning FOAMed, May 2023','https://www.rcemlearning.co.uk/foamed/may-2023/'],['RCEMLearning, Safe Sedation Procedures in Adults','https://www.rcemlearning.co.uk/reference/adult-procedural-sedation/'],
          ['LITFL, Posterior Shoulder Dislocation','https://litfl.com/posterior-shoulder-dislocation/'],['LITFL, FARES method','https://litfl.com/fares-method-for-shoulder-reduction/'],['LITFL, Cunningham Shoulder Technique','https://litfl.com/cunningham-shoulder-technique/'],['LITFL, Spaso technique','https://litfl.com/spaso-technique/'],['LITFL, Bankart Lesion','https://litfl.com/bankart-lesion/'],['LITFL, Hill-Sachs defect','https://litfl.com/hill-sachs-lesion/'],['LITFL, Axillary Nerve Lesions','https://litfl.com/axillary-nerve-lesions/'],['LITFL, Dislocated? Put your shoulder into it!','https://litfl.com/dislocated-put-your-shoulder-into-it/'],
          ['St Emlyn\'s, procedure stations','https://www.stemlynsblog.org/chapter-9-procedure-stations/'],['St Emlyn\'s, NEM Conference 2018','https://www.stemlynsblog.org/st-emlyns-goes-further-north-nem-conference-nemc18/'],
          ['RCEM Best Practice Guideline, Procedural Sedation in the ED (Aug 2022)','https://rcem.ac.uk/wp-content/uploads/2022/08/RCEM_BPC_Procedural_Sedation_Final_Aug_22.pdf'],['MOH, Pain Management in Emergency & Trauma Department, 2nd ed. (2020)','https://www.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/Program-Bebas-Kesakitan/Pain_Management_in_ETD_2020_2nd_Ed._.pdf'],
          ['The department\'s dosing and dilution guide: fentanyl, ketamine, lignocaine, midazolam, propofol','#dilution']]},
      {h:'Malaysian and department sources', src:'MOH; the department', items:[
        SH_MOH + ': limb assessment and splint checks, cited only, in the guide\'s own words',
        'The department\'s referral rules: the joint dislocation reminder (26 Jun 2023), the Orthopaedic Department letter (17 Jan 2018) and the orthopaedic referral memo HKL/JK/98/188/3(8)24 (17 May 2024)',
        'The department\'s dosing and dilution guide (3rd edition, January 2026): pages named on the sedation step']}]}],
  notesFoot:'Facts from open educational sources in the guide\'s own words, each credited on its step (rule 8, admitted 26 Nov 2026). Where they differ, each is given with its source; the department\'s choice is under Still to confirm. Not a department protocol: the department\'s referral rules lead.',
  kinds:{neutral:'What the sources say'}
};
eduSteps('shoulder-dislocation');

/* ---------- Skin abscess (sources/edu/abscess-entry.js, checked in abscess-entry-check.md) ---------- */
/* ================= 22 Dec 2026: skin abscess and its drainage (draft entry, from sources/edu/abscess.md) =================
   Teaching facts from the open-licence sites admitted on 26 Nov 2026 (WikEM, RCEMLearning, LITFL, St Emlyn's), in the
   guide's own words, each credited, every number read on its page on 22 Dec 2026 (sources/edu/abscess.md, rows 1 to 78).
   Antibiotics: only when the sources say so, and the regimen by the National Antimicrobial Guideline's A14 by name and link
   only (its site forbids copying). No department document read says which team drains which abscess at HKL, or whether the
   Green Zone drains simple ones: the department's only line is referral-rules--med (a breast or gluteal abscess declined by
   a surgical team). The MOH SPG for AMOs in Emergency Medicine has nothing on abscess. Local anaesthetic: the wounds entry
   and the lamax calculator. Body text avoids the words "boil" and "buttock" so that the search "boil on buttock" (search-set
   row 257, in its first list: cellulitis) is not moved by this entry; the caller should check it with npm test. */
const AB_READ = '22 Dec 2026';
const AB_WA = 'WikEM, Skin abscess', AB_WI = 'WikEM, Incision and drainage', AB_WU = 'WikEM, Ultrasound: soft tissue', AB_WN = 'WikEM, Anorectal abscess', AB_WF = 'WikEM, Felon', AB_WP = 'WikEM, Paronychia', AB_WT = 'WikEM, Flexor tenosynovitis', AB_WH = 'WikEM, Hand and finger infections', AB_WFC = 'WikEM, Facial cellulitis', AB_WB = 'WikEM, Breast abscess (its own references are UpToDate and emDocs; only its own text is used)';
const AB_RI = 'RCEMLearning blog, Incision and Drainage in the ED (A Charnell, 2022; the page says it has not been formally reviewed)', AB_RU = 'RCEMLearning FOAMed, PoCUS for skin abscess (Sep 2020)', AB_RN = 'RCEMLearning, Anorectal Disease (J Skinner)', AB_RH = 'RCEMLearning, Soft Tissue Injuries of the Hand (B Dorani)';
const AB_L1 = 'LITFL, R&R in the FASTLANE 127 (A Swaminathan, 2016)', AB_L2 = 'LITFL, R&R in the FASTLANE 171 (L Westafer, 2017)', AB_L3 = 'LITFL, R&R in the FASTLANE 178 (S M Fox, 2017; a study in children)', AB_SP = 'St Emlyn\'s, Pointing the Finger: Paronychia in the Emergency Department (2018)';
const AB_NAG_A14 = ['https://sites.google.com/moh.gov.my/nag/contents/section-a-adult/a14-skin-soft-tissue-infections', 'NAG 2024, A14: skin and soft tissue infections'];
const AB_SITES = 'Which HKL team takes each site, and whether the Green Zone drains simple abscesses, is under Still to confirm.';

P['abscess'] = {
  title:'Skin abscess: drainage and when to refer', grp:'cpg', own:true,
  src:'WikEM, RCEMLearning, LITFL and St Emlyn\'s, in the guide\'s own words; the National Antimicrobial Guideline by link only',
  lead:'Whether there is a collection to drain, who can be drained here and who goes to a specialist, the steps of incision and drainage, packing or a loop, when antibiotics are and are not needed, and the abscess near the anus, in the breast and in the finger, from open educational sources read on 22 Dec 2026. No department document read says which team drains which abscess at HKL: it is under Still to confirm.',
  kw:'abscess abses bisul nanah incision and drainage drainage i&d furuncle carbuncle sebaceous cyst punctum fluctuant fluctuance loculated packing loop drainage perianal anorectal perirectal pilonidal breast abscess paronychia felon tenosynovitis kanavel swirl cobblestoning',
  start:'menu',
  nodes:{
    menu:{q:'What do you need?', hint:'Adults in the Green Zone. A child goes where the department\'s paediatric triage (PAT) sends them. ' + AB_SITES, opts:[
      ['A skin abscess: drain it here, or refer?','sel'],
      ['Is there a collection? Ultrasound','us'],
      ['Numb it: local anaesthetic','la'],
      ['Incision and drainage: the steps','id'],
      ['Pack, loop or leave open','pk'],
      ['Antibiotics after drainage','abx'],
      ['Near the anus','ano'],
      ['In the breast','br'],
      ['In a finger','hand']]},

    sel:{step:'Recognise it, and check the patient', items:[
      'A localised collection of pus walled by inflamed tissue, usually from a bacterial infection (WikEM); a tender lump with firm tissue around it, fluctuant, with or without redness (WikEM)',
      'A furuncle is a staphylococcal abscess of a hair follicle and the tissue around it; a carbuncle is a cluster of furuncles joined under the skin (WikEM)',
      'Usually a clinical diagnosis (WikEM)',
      'Bloods are not usually needed; a glucose may find undiagnosed diabetes, if suspected; febrile or systemically ill: blood cultures, lactate, renal function and CK (WikEM). RCEM\'s author checks a capillary glucose and asks about anything suggesting diabetes or IBD',
      'A lump present for months or years before it became infected usually suggests an infected sebaceous cyst (RCEM)',
      esrc22(AB_WA + '; ' + AB_RI)], next:'selq'},
    selq:{check:'any', q:'Any reason to refer rather than drain it here?', hint:'RCEM: drain in the ED only when the patient is well; sepsis or an underlying disease goes to the specialty. WikEM: no absolute contraindication, but some abscesses may need theatre or a specialist. ' + esrc22(AB_RI + '; ' + AB_WI + '; ' + AB_WH),
      items:['Signs of sepsis, or an underlying disease (RCEM)','In the groin, at a joint or near the anus: always the specialty (RCEM); the breast: ideally the specialty (RCEM)','Large or deep, hard to reach or to numb (WikEM)','On the palm, the sole or a nasolabial fold (WikEM)','On the face or breast, where the scar matters (WikEM)','A hand infection with systemic symptoms (WikEM: admit)'],
      opts:[['One or more','selref'],['None','ready']]},
    selref:{end:'refer', title:'Refer: theatre or a specialist', items:[
      'Signs of sepsis or an underlying disease: the specialty (RCEM); admission is for a significantly ill patient or one who needs surgery (WikEM)',
      'Groin, joint and perianal abscesses always go to the specialty; a breast abscess ideally too, as it is often drained under ultrasound guidance (RCEM)',
      'A large or deep abscess, one on the palm, sole or a nasolabial fold, or on the face or breast where the scar matters, may need theatre or a specialist (WikEM)',
      'Face: WikEM\'s facial cellulitis page says abscesses should be drained, and to consider admission for signs of sepsis, antibiotic intolerance, immunosuppression, extensive redness or induration, foreign bodies that cannot be removed in the ED, or failure of outpatient treatment',
      'The department: a breast or gluteal abscess that a surgical team declines and suggests for a medical ward is not admitted there without referral to the medical specialist or MO on call (referral rules)'],
      links:[['#referral-rules--med','Admission to General Medicine (department)'],['#abscess--ano','Near the anus'],['#abscess--br','In the breast'],['#abscess--hand','In a finger']],
      gap:esrc22(AB_RI + '; ' + AB_WA + '; ' + AB_WI + '; ' + AB_WFC) + ' Not in the sources read: diabetes as a reason to refer a skin abscess (WikEM packs for it; RCEM asks about it). ' + AB_SITES},
    ready:{q:'Is it ready to drain?', hint:'RCEM: it is ready if it could be popped like a spot and has a punctum. If not, it needs antibiotics (which vary between hospitals) and a review in 48 hours. WikEM\'s abscess page has no such step. Not sure there is pus: ultrasound can help. ' + esrc22(AB_RI + '; ' + AB_WA),
      opts:[['Ready: it could be popped, and has a punctum','id'],['Not ready','notready'],['Not sure there is pus','us']]},
    notready:{end:'neutral', title:'Not ready to drain: what RCEM does', items:[
      'RCEM: antibiotics (they vary between hospitals) and a review in 48 hours',
      'WikEM\'s abscess page gives no such step',
      'The drug: the National Antimicrobial Guideline, A14, by name only'],
      links:[[AB_NAG_A14[0], AB_NAG_A14[1], 1]], gap:esrc22(AB_RI + '; ' + AB_WA) + ' Antibiotic choice: NAG A14 by name only. Where the 48-hour review happens (the ED, the Klinik Kesihatan, EMACC) is under Still to confirm.'},

    us:{end:'neutral', title:'Ultrasound: is there a collection?', items:[
      'Soft tissue ultrasound can tell an abscess from cellulitis (WikEM): look for a fluid collection, and swirl within it on compression (WikEM)',
      'Cellulitis shows cobblestoning, thin lines of fluid between fat globules (WikEM)',
      'Mimics: in the groin crease, strangulated bowel; a haematoma; colour flow can help tell vessels from lymphatic structures (WikEM)',
      'A systematic review and meta-analysis: 95% sensitivity and 85% specificity, a different question from whether scanning before incision improves outcomes; RCEM\'s reviewer often scans when in doubt rather than cutting blind (RCEM FOAMed)',
      'WikEM\'s abscess page: small recent studies found bedside ultrasound of limited use here, as it rarely changes management',
      'WikEM\'s ultrasound page: in one study, novice scanners predicted a positive drainage with a sensitivity of 0.97 and a specificity of 0.67, against 0.76 and 0.83 for clinical examination'],
      links:[['#abscess--id','A collection: incision and drainage'],['#abscess--notready','No collection, or not ready'],['#cellulitis','Cellulitis pathway']], gap:esrc22(AB_WA + '; ' + AB_WU + '; ' + AB_RU)},

    la:{end:'neutral', title:'Abscess: numbing it', items:[
      'WikEM: numb the skin of the planned incision, or a field or regional block; in some cases procedural sedation',
      'RCEM\'s author uses cold spray, finding it less painful than local anaesthetic; the page says others would argue otherwise',
      'A finger: the digital block (the Wounds entry)',
      'Local anaesthetic doses, the maximum by weight and toxicity: the Wounds entry, its calculator, and the department\'s dosing and dilution guide (lignocaine, printed pp 115 to 116)'],
      links:[['#wounds--la','Local anaesthetic: how much'],['#calc-lamax','Local anaesthetic: maximum dose calculator'],['#wounds--db','The digital block'],['#wounds--last','Local anaesthetic toxicity'],['#dilution','ED dosing and dilution guide: lignocaine']],
      gap:esrc22(AB_WI + '; ' + AB_RI) + ' Which the department uses is under Still to confirm.'},

    id:{step:'Incision and drainage: the steps', items:[
      'Good sites for the ED: the back, the gluteal region, the thigh (RCEM)',
      'Explain the risks: bleeding, infection, damage to nearby structures and incomplete drainage; later, recurrence, scarring and further procedures, an operation among them (RCEM). Stress the follow-up and the pack changes, which can last over a month (RCEM)',
      'Clean the skin over and around it with chlorhexidine or iodine (WikEM)',
      'Anaesthesia: numb the skin of the planned incision, or a field or regional block; sometimes procedural sedation (WikEM). RCEM\'s author uses cold spray instead, and the page says others would disagree. Local anaesthetic doses: the Wounds entry and its calculator',
      'Incise in a line along the skin tension lines over the centre of the cavity, large enough for drainage and for forceps or a haemostat (WikEM); RCEM: a large incision from end to end, along Langer\'s lines',
      'Express the contents and break up loculations bluntly with a haemostat (WikEM); consider sending a swab (RCEM)',
      'An infected sebaceous cyst: cut its wall away with forceps and scissors (RCEM)',
      'Irrigation: no benefit (WikEM); RCEM cleans inside with gauze and flushes',
      'The outside can deceive: most drain no more than 10 ml, whatever the size (RCEM)',
      'Do not close the wound: it heals by secondary intention (RCEM)',
      esrc22(AB_RI + '; ' + AB_WI)], next:'pk'},
    pk:{step:'Pack, loop or leave open', items:[
      'WikEM\'s incision and drainage page: packing may be done, but the evidence indicates it is not necessary',
      'WikEM\'s abscess page packs an abscess over 5 cm across, a pilonidal abscess, or one in an immunocompromised or diabetic patient',
      'RCEM packs the cavity fully with packing ribbon, leaving some of it out of the wound, and plans regular pack changes',
      'Loop drainage instead of packing: a failure rate of 4.1% against 9.8% for conventional packing (WikEM); a second incision under 4 cm from the first and a drain tied loosely as a loop; cut out in 5 to 7 days (WikEM, incision and drainage page), or removed when drainage has stopped and cellulitis improved, usually within 7 to 10 days (WikEM, abscess page)',
      'A small adult pilot trial of 46 patients, neither group given antibiotics: preliminary results: loop and standard drainage about the same for complications and satisfaction, in a study not powered to show differences (LITFL); in children, the loop can spare repeat packing changes (LITFL, a study in children)',
      'Which of these the department uses is under Still to confirm',
      esrc22(AB_WI + '; ' + AB_WA + '; ' + AB_RI + '; ' + AB_L2 + '; ' + AB_L3)], next:'abx'},
    abx:{check:'any', q:'Antibiotics after drainage: any of these?', hint:'RCEM: not needed if cleaned well, considered if complex. WikEM: previously, antibiotics were indicated only for the first four items below; newer evidence (Talan 2016) gives an NNT of 14 to prevent one treatment failure, and to consider more aggressive treatment with cellulitis around it. LITFL on the same trial: a 7% difference in cure, most lesions with their redness over 5 cm; not practice changing. The drug is the NAG\'s (A14), by name only. ' + esrc22(AB_RI + '; ' + AB_WI + '; ' + AB_WA + '; ' + AB_L1),
      items:['Cellulitis around it (WikEM)','Signs of systemic infection (WikEM)','Immunosuppression (WikEM)','Not settling with drainage alone (WikEM)','A complex abscess (RCEM)'],
      opts:[['One or more: consider antibiotics','dcab'],['None','dc']]},
    dcab:{end:'discharge', title:'Drained: home, antibiotics considered', items:[
      'Choose the drug by the National Antimicrobial Guideline, A14 (skin and soft tissue infections: purulent infections, furuncles and carbuncles), by name only',
      'A wound check in 1 to 2 days (WikEM, incision and drainage page) or at 2 days (WikEM, abscess page); RCEM: a district nurse within 48 hours',
      'Warm soaks help it keep draining (WikEM)',
      'Give the abscess advice (the Advice tab)'],
      links:[[AB_NAG_A14[0], AB_NAG_A14[1], 1]], gap:esrc22(AB_WI + '; ' + AB_WA + '; ' + AB_RI) + ' Antibiotic choice: NAG A14 by name only. The Malaysian follow-up route (Klinik Kesihatan dressing, the ED, EMACC) is under Still to confirm.'},
    dc:{end:'discharge', title:'Drained: home', items:[
      'Antibiotics: not needed if cleaned well (RCEM); WikEM gives an NNT of 14 from newer evidence (Talan 2016); LITFL calls the same trial not practice changing. The department\'s choice is under Still to confirm',
      'A wound check in 1 to 2 days (WikEM, incision and drainage page) or at 2 days (WikEM, abscess page); RCEM: a district nurse within 48 hours',
      'Warm soaks help it keep draining (WikEM)',
      'Come back if unwell or if it fills up again (RCEM)',
      'Give the abscess advice (the Advice tab)'],
      links:[[AB_NAG_A14[0], AB_NAG_A14[1], 1]], gap:esrc22(AB_RI + '; ' + AB_WI + '; ' + AB_WA + '; ' + AB_L1) + ' Antibiotic choice, if any: NAG A14 by name only. The Malaysian follow-up route is under Still to confirm.'},

    ano:{end:'refer', title:'Near the anus: refer to the surgical team', items:[
      'Many anorectal abscesses show little outside: keep a high suspicion with pain in the gluteal region or around the anus (RCEM)',
      'Risk factors include diabetes and Crohn\'s disease (WikEM)',
      'RCEM: all need surgical drainage, normally under general anaesthetic in theatre, though in some centres, mainly in the US, superficial ones are drained in the ED; its incision and drainage blog: perianal abscesses always go to the specialty',
      'WikEM: an isolated perianal abscess is the only kind treated in the ED, followed by frequent sitz baths; ischiorectal, intersphincteric and supralevator abscesses are drained in theatre; all need surgical referral and follow-up',
      'Antibiotics do not treat a closed abscess: it needs drainage (RCEM). Added antibiotics are normally needed only if complicated, deep, with cellulitis or immunocompromised (RCEM); WikEM calls them controversial, for high-risk patients only, such as the elderly, diabetic, systemic signs (fever, leucocytosis), valvular heart disease, cellulitis or immunosuppression',
      'Whether the Green Zone drains an isolated perianal abscess is under Still to confirm'],
      gap:esrc22(AB_RN + '; ' + AB_WN + '; ' + AB_RI) + ' ' + AB_SITES},
    br:{end:'refer', title:'Breast abscess: refer', items:[
      'WikEM: needle aspiration is safe in the ED when the skin shows no necrosis or ischaemia; surgery when ED drainage fails, the skin is ischaemic or necrotic, the abscess is complex, or it does not respond to antibiotics; refer to a breast surgeon; a wound check in 2 to 3 days, as it sometimes needs draining again',
      'RCEM: often drained under ultrasound guidance, so ideally to the specialty',
      'The department: a breast abscess that a surgical team declines and suggests for a medical ward is not admitted there without referral to the medical specialist or MO on call (referral rules)',
      'The NAG\'s A14 covers breast abscess and mastitis: by name only'],
      links:[[AB_NAG_A14[0], AB_NAG_A14[1], 1], ['#referral-rules--med','Admission to General Medicine (department)']], gap:esrc22(AB_WB + '; ' + AB_RI) + ' ' + AB_SITES},

    hand:{q:'Which finger infection?', hint:'A hand infection with systemic symptoms is serious: admit (WikEM). ' + esrc22(AB_WH),
      opts:[['Around the nail: paronychia','par'],['The fingertip pulp: felon','fel'],['A tendon sheath infection (Kanavel\'s signs), or a wound over a knuckle','ftsn']]},
    par:{end:'discharge', title:'Paronychia', items:[
      'Drain it if fluctuant or with pus, incising parallel to the nail (WikEM)',
      'St Emlyn\'s: soak the finger in warm water for 10 minutes or more, then gently lift the lateral nail fold off the nail with a sterile flat, blunt-edged instrument; with this approach, which does not cut the skin, a ring block or local anaesthetic is usually unnecessary',
      'Antibiotics: for a simple acute paronychia, no evidence they beat drainage; consider them with cellulitis, systemic infection or immunosuppression (St Emlyn\'s); the drug by the NAG, A14',
      'It should improve within 24 hours; come back if the redness spreads or you feel unwell (St Emlyn\'s)'],
      links:[[AB_NAG_A14[0], AB_NAG_A14[1], 1], ['#wounds--db','The digital block']], gap:esrc22(AB_WP + '; ' + AB_SP) + ' Antibiotic choice: NAG A14 by name only.'},
    fel:{end:'neutral', title:'Felon (fingertip pulp abscess)', items:[
      'WikEM: a digital block; incise along the ulnar side of the index, middle and ring fingers and the radial side of the thumb and little finger, from 5 mm beyond the DIP flexion crease to 5 mm short of the nail edge; never a fishmouth incision, which risks an unstable pad, a neuroma or loss of sensation',
      'Antibiotics when cellulitis goes with it (WikEM): the drug by the NAG, A14',
      'A wound check in 2 days, the hand kept raised (WikEM)',
      'WikEM refers to hand surgery only if systemically ill or a complicated infection is suspected; whether the department wants every felon seen by a specialist is under Still to confirm'],
      links:[['#wounds--db','The digital block'],['#calc-lamax','Local anaesthetic: maximum dose calculator'],[AB_NAG_A14[0], AB_NAG_A14[1], 1]], gap:esrc22(AB_WF) + ' Antibiotic choice: NAG A14 by name only.'},
    ftsn:{end:'refer', title:'Tendon sheath infection or a knuckle wound: the hand team now', items:[
      'Flexor tenosynovitis (Kanavel\'s signs) is a surgical emergency, as the flexor sheaths are continuous with the deep spaces of the hand: an emergency hand surgery consult in the ED (WikEM); refer to hand surgeons for surgical drainage (St Emlyn\'s)',
      'An open wound over a knuckle is a human bite until proven otherwise: the ED may explore it, or refer urgently to a hand surgery unit; RCEM recommends surgical exploration of every such wound, with admission for hand elevation and IV antibiotics (RCEM)',
      'A hand infection with systemic symptoms: admit (WikEM)',
      'The department: a wound over a joint or tendon goes to the orthopaedic MO on call (referral rules). Which team takes a hand infection at HKL is under Still to confirm'],
      links:[['#referral-rules--ortho','Orthopaedics: on call or clinic?'],['#wounds--wa','Assess the wound']], gap:esrc22(AB_WT + '; ' + AB_SP + '; ' + AB_RH + '; ' + AB_WH)}
  },
  advice:[
    'Warm soaks help the wound keep draining.',
    'Have the wound checked when you were told, usually in 1 to 2 days.',
    'If you have a loop drain: keep it clean, cover it with gauze to soak up what drains, and you may shower or bathe.',
    'If the infection was in a fingertip, keep the hand raised.',
    'Come back if you feel unwell or if the abscess fills up again.'],
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'Drainage', src:'The sources on each step, read ' + AB_READ, items:[
        'Packing: not necessary on the evidence (WikEM, incision and drainage) against over 5 cm, pilonidal, immunocompromised or diabetic (WikEM, abscess page) against every cavity packed (RCEM); loop drainage as the alternative (WikEM; LITFL)',
        'Irrigation: no benefit (WikEM) against cleaning inside with flushes (RCEM)',
        'Anaesthesia: local, field or regional block (WikEM) against cold spray (RCEM\'s author)',
        'Loop drain out: 5 to 7 days (WikEM, incision and drainage) against usually 7 to 10 days, when drainage stops (WikEM, abscess page)',
        'Follow-up: a wound check at 1 to 2 or 2 days (WikEM) against a district nurse within 48 hours (RCEM)',
        'Ultrasound: 95% sensitivity and 85% specificity, often used when in doubt (RCEM\'s reviewer) against rarely changing management (WikEM)']},
      {h:'Antibiotics and sites', src:'Read ' + AB_READ, items:[
        'After drainage: not needed if cleaned well (RCEM) against an NNT of 14 (WikEM) against not practice changing (LITFL, on the same trial)',
        'Not yet ready to drain: antibiotics and a 48-hour review (RCEM); no such step (WikEM)',
        'Perianal: an isolated perianal abscess drained in the ED (WikEM) against all to surgery, normally under general anaesthetic (RCEM, which notes that some centres, mainly in the US, drain superficial ones in the ED)',
        'Breast: needle aspiration in the ED if the skin is healthy (WikEM) against ideally the specialty (RCEM)',
        'Felon: hand surgery only if systemically ill or complicated (WikEM); the department\'s route is not known']}]},
    {l:'Sources', notes:[
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read ' + AB_READ, items:[
        'WikEM: Skin abscess; Incision and drainage; Ultrasound: soft tissue; Anorectal abscess; Felon; Paronychia; Flexor tenosynovitis; Hand and finger infections; Facial cellulitis; Breast abscess. wikem.org, CC BY-SA 4.0',
        'RCEMLearning (Royal College of Emergency Medicine): Incision and Drainage in the ED (a blog post the page says has not been formally reviewed); FOAMed, September 2020; Anorectal Disease; Soft Tissue Injuries of the Hand. rcemlearning.co.uk, CC BY-NC 3.0',
        'LITFL: R&R in the FASTLANE 127, 171 and 178 (178 is a study in children). litfl.com, CC BY-NC-SA 4.0',
        'St Emlyn\'s: Pointing the Finger: Paronychia in the Emergency Department. stemlynsblog.org, CC BY-NC-SA 4.0',
        'Each in the guide\'s own words, credited to its source; none endorses this guide. No antibiotic regimen is taken from them'],
        refs:[['WikEM, Skin abscess','https://wikem.org/wiki/Skin_abscess'],['WikEM, Incision and drainage','https://wikem.org/wiki/Incision_and_drainage'],['WikEM, Ultrasound: soft tissue','https://wikem.org/wiki/Ultrasound:_soft_tissue'],['WikEM, Anorectal abscess','https://wikem.org/wiki/Anorectal_abscess'],['WikEM, Felon','https://wikem.org/wiki/Felon'],['WikEM, Paronychia','https://wikem.org/wiki/Paronychia'],['WikEM, Flexor tenosynovitis','https://wikem.org/wiki/Flexor_tenosynovitis'],['WikEM, Hand and finger infections','https://wikem.org/wiki/Hand_and_finger_infections'],['WikEM, Facial cellulitis','https://wikem.org/wiki/Facial_cellulitis'],['WikEM, Breast abscess','https://wikem.org/wiki/Breast_abscess'],
          ['RCEMLearning, Incision and Drainage in the ED','https://www.rcemlearning.co.uk/foamed/incision-and-drainage-in-the-ed/'],['RCEMLearning FOAMed, September 2020','https://www.rcemlearning.co.uk/foamed/september-2020/'],['RCEMLearning, Anorectal Disease','https://www.rcemlearning.co.uk/reference/anorectal-disease/'],['RCEMLearning, Soft Tissue Injuries of the Hand','https://www.rcemlearning.co.uk/reference/soft-tissue-injuries-of-the-hand/'],
          ['LITFL, R&R in the FASTLANE 127','https://litfl.com/rr-in-the-fastlane-127/'],['LITFL, R&R in the FASTLANE 171','https://litfl.com/rr-in-the-fastlane-171/'],['LITFL, R&R in the FASTLANE 178','https://litfl.com/rr-in-the-fastlane-178/'],
          ['St Emlyn\'s, Pointing the Finger: Paronychia','https://www.stemlynsblog.org/pointing-the-finger-paronychia-in-the-emergency-department/']]},
      {h:'Malaysian and department sources', src:'MOH; the department', items:[
        'National Antimicrobial Guideline 2024 (MOH): section A14, skin and soft tissue infections, by name and link only; no regimen is copied',
        'The department\'s referral rules: admission to General Medicine (a breast or gluteal abscess declined by a surgical team) and the orthopaedic referral (a wound over a joint or tendon)',
        'The MOH guideline for AMOs in emergency medicine (Nov 2023) has nothing on abscess or its drainage']}]}],
  notesFoot:'Facts from open educational sources in the guide\'s own words, each credited on its step (rule 8, admitted 26 Nov 2026). Where they differ, each is given with its source; the department\'s choice is under Still to confirm. Not a department protocol; antibiotics by the National Antimicrobial Guideline, by name and link only.',
  kinds:{neutral:'What the sources say'}
};
eduSteps('abscess');


/* ================= 27 Dec 2026: notes beside a step, from the review of every pathway =================
   A fresh reader compared each pathway with the others, with the national guidelines and with the ED dosing and dilution guide (3rd edition,
   January 2026), and each quote below was then read on its own page image. The ebook stays as printed (standing rule 5): where its page
   leaves something out, or another document in this guide prints a different figure, the step says so under its own words and gives the way
   to the other page. Two department documents that differ are both shown, and the choice is under Still to confirm (CONFIRM, OPEN-ITEMS.md).
   A row: the step, its note, and the ways on from it. 'dg:49' opens printed page 49 of the dosing guide; the third value of a link names
   the drug a list opens on. In a step's own data this is pn (the note) and pl (its links); engine.js draws them (besideHTML). */
/* @light */
const DDG = 'the ED dosing guide (January 2026, p', LEADS = ' Which leads is under Still to confirm.';
const ENOX = 'Enoxaparin over 120 kg: ' + DDG + '49) "may cap the dose at maximum of 150mg per dose (HKL practice – max. 120mg per dose, to decide based on patient\'s bleeding risk)", and offers a lower dose, 0.7 to 1 mg/kg, or fondaparinux if there is no renal impairment.';
const dgp = (p, t) => ['dg:' + p, 'Dosing guide p' + p + ': ' + t];
const beside = (n, pn, pl) => { if (pn) n.pn = [n.pn, pn].filter(Boolean).join(' '); if (pl) n.pl = [...(n.pl || []), ...pl]; };
const BESIDE = rows => rows.forEach(([at, pn, pl]) => { const [id, k] = at.split('--'); beside(P[id].nodes[k], pn, pl); });
{
  const HC = 'Hydrocortisone: ' + DDG + '85) prints 100 mg stat, then 50 mg QID, for acute asthma.' + LEADS, HCP = dgp(85, 'hydrocortisone');
  const PTREV = ['#gz-rules--ptrev', 'Not seen in 2 hours: tell the EP'];
  BESIDE([
    /* the ebook's own page leaves a step open */
    ['stroke-tia--lys', 'p28 draws No straight to aspirin and statin and does not ask the CT result. Its over-9-hours route asks first: evidence of ICB is "Refer neurosurgical".', [['#stroke-tia--ct', 'Ask the CT brain result']]],
    ['stroke-tia--cva', 'On its over-9-hours route the ebook comes here only with no ICB on the CT. Its under-9-hours route does not ask (p28).', [['#stroke-tia--ct', 'Ask the CT brain result']]],
    ['stroke-tia--tia', 'The ebook does not say what the CT result changes on this route. Its over-9-hours route sends "Evidence of ICB" to Neurosurgery (p28).', [['#stroke-tia--ns', 'Evidence of ICB']]],
    ['dvt--kk', 'An interim anticoagulant started while waiting for the D-dimer: the ebook prints "stop interim anticoagulant" only in its other-diagnosis box (p33), and nothing here. Ask the EP.'],
    ['mild-tbi--dc', 'The printed list has no PTA score (p25). A PTA score under 18 points, more than 4 hours after the injury, is the ebook\'s own route to a CT brain.', [['#mild-tbi--obs', 'The PTA question']]],
    ['renal-colic--pain', 'Look first for pregnancy, a single or transplanted kidney and heart disease: the ebook asks about them only after this box (p53), and its analgesic table cautions diclofenac in renal dysfunction and IHD.', [['#renal-colic--urgent', 'The urgent indications']]],
    ['renal-colic--urgent', 'Pregnant: the ebook refers to urology (p53). The department\'s ureteric colic pathway has pregnant patients seen by O&G first (Department notes). Who is called first is under Still to confirm.'],
    ['renal-colic--alt', 'The ebook names no alternative and no next step here.', [['#abdominal-pain', 'Abdominal pain pathway']]],
    ['pain--mild', 'Before home, the discharge criteria print "Pain score under 3" (p46); this band is under 4.'],
    ['anaphylaxis--airalg', 'The ebook names the airway algorithm without printing it, and it is not in this guide.'],
    ['anaphylaxis--acls', 'The ebook names the ACLS protocol without printing it, and it is not in this guide.'],
    ['anaphylaxis--obsq', 'A good responder with no auto-injector: the print leaves it to availability and the patient, and names no group. Ask the EP.'],
    ['behavioural-disturbance--manage', 'The ebook prints nothing more in this box.'],
    ...['vera', 'amio'].map(k => ['svt--' + k, 'Still in SVT after this? The ebook draws no way out of either drug box (p55). It prints "Consider synchronized cardioversion" in this one, and "If ineffective, consult EP" after adenosine.', [['#svt--cv', 'Synchronised cardioversion: sedation and energies']]]),
    /* no pulse: the clock and the drugs (27 Dec 2026, part 5) */
    ...['bls', 'stay', 'z2cpr', 'team'].map(k => ['code-blue--' + k, null, [['#arrest', 'Cardiac arrest clock'], ['#calc-resus-arrest', 'Drug doses in an arrest']]]),
    ['anaphylaxis--acls', null, [['#arrest', 'Cardiac arrest clock'], ['#calc-resus-arrest', 'Drug doses in an arrest']]],
    ['anaphylaxis--shock', null, [['#calc-resus-air', 'Anaphylaxis: what to draw up']]],
    ...['s1', 's2'].map(k => ['asthma--' + k, null, [['#calc-resus-air', 'Severe asthma: what to draw up'], ['#calc-drip-salb', 'Asthma drips: the pump\'s rate']]]),
    ...['ad', 'vera', 'amio'].map(k => ['svt--' + k, null, [['#calc-resus-beat', 'Fast heart: what to draw up']]]),
    ['acs--lysis', null, [['#calc-resus-lysis', 'STEMI: tenecteplase by weight']]],
    ['stroke-tia--alt', null, [['#calc-resus-lysis', 'Stroke: alteplase by weight']]],
    ['heart-failure--hr1', null, [['#calc-drip-gtn', 'GTN drip: the pump\'s rate']]],
    ['heart-failure--hr2', null, [['#calc-drip-dobu', 'Dobutamine drip: the pump\'s rate'], ['#calc-drip-norad', 'Noradrenaline drip: the pump\'s rate']]],
    ...['dka', 'hhs'].map(k => ['hyperglycaemia--' + k, null, [['#calc-drip-insu', 'Insulin drip: the pump\'s rate']]]),
    ['hyperglycaemia--sc4', 'The ebook prints no answer for a BG that stays the same. Ask the EP.'],
    /* the way on was in the guide, one search away */
    ['hypertensive-urgency--emerg', null, [['#gz-rules--uptri', 'Uptriage: who to tell'], ['#calc-drip-labe', 'BP drips: labetalol, GTN, nicardipine']]],
    ['behavioural-disturbance--grey', 'Ext 5441, on the hospital\'s emergency colour code card.', [['#code-blue--codes', 'Emergency colour codes']]],
    ['dengue--ds', null, [['#dengue-cpg', 'Dengue CPG: algorithms 2 to 4 (Shock tab)']]],
    ['dengue--other', null, [['#dengue-cpg', 'Dengue CPG: algorithms 2 to 4 (Shock tab)']]],
    ['dengue--gb', null, [['#dengue-cpg', 'Dengue CPG: algorithm 1 (Fluids tab)']]],
    ['gz-rules--ep4', null, [PTREV]], ['communication--explain', null, [PTREV]], ['communication--refno', null, [PTREV]],
    ...['epi', 'oth'].map(k => ['scrotal-pain--' + k, 'The department\'s memo of 30 Apr 2026 has you tell the EP when a referred patient is not seen in 2 hours; the ebook gives the primary team 4 hours here (p61). Which holds is under Still to confirm.', [PTREV]]),
    ['infection-alerts--tbtx', 'The IPR criteria ask for more: minimal oxygen (Venturi mask 40% at most), and no ACS, massive haemoptysis, need for several disciplines, or weight over 120 kg.', [['#referral-rules--ipr', 'IPR referral criteria']]],
    ['infection-alerts--tbipr', null, [['#referral-rules--iprok', 'IPR specialist on call: the number']]],
    ['emacc--bres', 'EM Watch takes a Malaysian citizen of 18 or over who consents and has a smartphone or tablet with stable internet; under 18 only with special permission and close supervision by a parent or guardian, as the department\'s policy allows (AK-15, March 2026, p5 to 6). For anyone else the memo does not say who reviews the result: ask the EP.', [['#em-watch--elig', 'EM Watch eligibility']]],
    /* the department's dosing guide prints another figure (each compared drug by drug, 27 Dec 2026) */
    ['svt--vera', DDG.replace('the', 'The') + '224) prints 5 to 10 mg over 2 to 3 minutes for SVT after failed vagal manoeuvres and adenosine, and half the dose in cirrhosis. The ebook keeps 5 to 10 mg for its repeat doses (p56).' + LEADS, [dgp(224, 'verapamil')]],
    ['svt--amio', 'The ebook\'s table gives it in 50 ml of D5% over 30 minutes; ' + DDG + '10) prints 150 mg over 10 to 30 minutes.', [dgp(10, 'amiodarone')]],
    ['asthma--m2', HC, [HCP]], ['asthma--mobs', HC, [HCP]], ['asthma--s1', HC, [HCP]], ['asthma--s2', HC, [HCP]], ['asthma--ward', HC, [HCP]],
    ['asthma--icu', HC, [HCP, ['#dilution', 'Dosing guide: ketamine', {dg:'Ketamine'}], ['#dilution', 'Dosing guide: propofol', {dg:'Propofol'}]]],
    ['hypoglycaemia--iv', 'The ebook prints no recheck after the IV dextrose (p43); the diabetes CPG rechecks every 15 minutes. D20%: ' + DDG + '31) prints 125 ml over 15 minutes, prepared from D10%.', [['#hypoglycaemia--persist', 'Still low'], ['#t2dm-cpg--hchk', 'Recheck: diabetes CPG'], dgp(31, 'dextrose 20%')]],
    ['hypoglycaemia--persist', 'Hydrocortisone: ' + DDG + '85) prints 100 mg stat, then 50 mg every 6 hours. Octreotide for a sulfonylurea, with IV dextrose: 50 to 100 mcg SC or IV stat, repeated every 6 hours if needed (p145).', [HCP, dgp(145, 'octreotide')]],
    ['dvt--dvt', ENOX, [dgp(49, 'enoxaparin')]],
    ...['m1', 'm05'].map(k => ['pain--' + k, 'IV morphine for acute pain: ' + DDG + '128) prints 1 to 4 mg every 1 to 4 hours as needed, and up to 10 mg every 4 hours for severe pain, only in a patient at low risk of respiratory depression; with a reduced dose in renal or liver impairment.' + LEADS, [dgp(128, 'morphine')]]),
    ['scrotal-pain--abs', 'Cefuroxime: the ED antimicrobial guide (February 2024) prints 1.5 g stat, then 750 mg to 1.5 g every 8 hours, less often with a CrCl of 30 or less. It names no use for it.' + LEADS, [['#antibiotics', 'Antimicrobial guide: cefuroxime', {ab:'Cefuroxime'}]]],
    /* a national guideline, or another of the department's documents, says otherwise */
    ['hypoglycaemia--r15', 'Sugar: the table below prints 3 tablespoons (p43), where the diabetes CPG prints 3 teaspoons for 15 g (p118).', [['#t2dm-cpg--h15', 'Diabetes CPG: 15 g of sugar']]],
    ['hyperglycaemia--crisis', 'Urine ketone of exactly 2+: the ebook prints "over 2+" (p41), the diabetes CPG "≥2+".', [['#t2dm-cpg--dka', 'DKA criteria: diabetes CPG']]],
    ['biliary--gastro', 'The ebook sends every admission here (p24). A letter from HKL\'s Combined Endoscopy Unit (Dec 2018) sends cholecystitis without jaundice, gallbladder empyema and perforation to General Surgery.' + LEADS, [['#referral-rules--gi', 'Gastroenterology or General Surgery']]],
    ['behavioural-disturbance--clinic', 'The department\'s rule for a known relapse or new mental symptoms is to refer directly to the Psychiatry MO on call (minutes, 7 Feb 2023). Which applies in office hours is under Still to confirm.', [['#referral-rules--psy', 'Psychiatry referral']]],
    ['gz-rules--ivtent', 'Sepsis under 85: the memo of 30 May 2024 uptriages every patient diagnosed with sepsis to the Yellow or Red Zone. Whether a stable one may wait in the tent is under Still to confirm: ask the EP.', [['#gz-rules--sepsis', 'Sepsis in the Green Zone (memo, 2024)']]],
    ['gz-rules--tentok', 'A companion at 65 and over: the age line advises one, while term 3 allows family only with a patient who cannot walk, a child of 12 or under, or a detained person. Which holds is under Still to confirm.'],
    ['mau-admission--excl', 'The flow chart (tab below) takes "UA or NSTEMI with Trop T under 500". Whether this exclusion means STEMI only is under Still to confirm.'],
    ['em-watch--cond', 'The ebook also offers EM Watch after pneumonia, gastroenteritis, syncope and scrotal pain, which this list does not name: ask the EP.'],
    ['infection-alerts--nipah', 'The UKI memo sends the patient to the Decon Room; the department\'s memo sends only a stable one there, and an unstable one to R1 cubicle 1 or 2. Which is current is under Still to confirm.']
  ]);
  /* the same, under a table or a department note */
  const T = (id, t) => P[id].tables.find(x => x.title.includes(t)), N = (id, h) => P[id].dept.find(x => x.h.startsWith(h));
  beside(T('pain', 'Choice of analgesia'), 'The ED dosing guide (January 2026) differs on diclofenac (the injection only: 75 mg IM once daily, twice in severe cases, for at most 2 days, 150 mg a day at most; contraindicated with a ClCr under 30 or in liver failure, p36), IV tramadol (25 mg in the elderly, p219; it adds limits the ebook does not print, 200 mg a day with a ClCr under 30 and 50 mg twice a day in cirrhosis), IV fentanyl for severe pain (25 to 50 mcg, p59) and IV morphine (1 to 4 mg every 1 to 4 hours, up to 10 mg every 4 hours for severe pain only at low risk of respiratory depression, p128, where the ebook titrates 0.5 or 1 mg every 5 minutes). IV paracetamol in the ED needs an EP\'s signature (letter, May 2026).' + LEADS,
    [dgp(36, 'diclofenac'), dgp(219, 'tramadol'), dgp(59, 'fentanyl'), dgp(128, 'morphine'), ['#gz-rules--ivpcm', 'IV paracetamol: the EP signs']]);
  beside(T('svt', 'terminate SVT'), 'The ED dosing guide (January 2026) differs on verapamil\'s first dose (5 to 10 mg over 2 to 3 minutes, half of it in cirrhosis, p224) and on amiodarone (150 mg over 10 to 30 minutes, p10).' + LEADS, [dgp(224, 'verapamil'), dgp(10, 'amiodarone')]);
  beside(T('behavioural-disturbance', 'Medication'), 'The ED dosing guide (January 2026) prints haloperidol for agitation as 2 to 10 mg IV or IM, repeated after 15 minutes or more, at most 30 mg a day; 0.5 to 1 mg to start in the elderly, and half the usual dose or less in liver impairment (a quarter or less in Child-Pugh C); in hyperactive delirium, 0.5 to 1 mg and at most 5 mg a day (p75). Midazolam for agitation: 2.5 to 5 mg IV or IM (p125), with 20 to 50% less to be considered in the elderly (p126).' + LEADS, [dgp(75, 'haloperidol'), dgp(125, 'midazolam')]);
  beside(T('behavioural-disturbance', 'Reversal'), 'Flumazenil for a benzodiazepine overdose: ' + DDG + '62) calls routine use controversial, since these patients can be managed with supportive measures alone and flumazenil carries a risk of adverse effects. It prints 0.2 mg, then 0.3 mg, then 0.5 mg again each minute, at most 3 mg in an hour.' + LEADS, [dgp(62, 'flumazenil')]);
  beside(T('anaphylaxis', 'Drugs'), 'Glucagon is for a patient on a beta-blocker in both the ebook (p15) and the ED dosing guide (January 2026, p72). The dosing guide gives it when the anaphylaxis is refractory to adrenaline: 1 to 5 mg over 5 minutes, then the same infusion, prescribed by the EP only and collected from the Pharmacy. Its adrenaline infusion is for shock and symptomatic bradycardia, in two strengths, 3 mg in 50 ml (60 mcg/ml) or 6 mg in 50 ml (120 mcg/ml) (p2): 30 and 60 times the ebook\'s 1 mg in 500 ml (2 mcg/ml).' + LEADS, [dgp(72, 'glucagon'), dgp(2, 'adrenaline')]);
  beside(N('acs', 'Low-risk chest pain'), 'Enoxaparin after a positive Trop T: ' + DDG + '49) prints 1 mg/kg twice daily for unstable angina and NSTEMI, and 40 mg once daily only for VTE prophylaxis. The ACS CPG prints 1 mg/kg twice daily too (Appendix X, p170). Which the ED gives is under Still to confirm.', [dgp(49, 'enoxaparin'), ['#acs-cpg--rxn', 'ACS CPG: anticoagulant']]);
  beside(N('dengue', 'Discharge criteria'), 'Pulse pressure of 21 to 29: it meets this list, but the dengue CPG (2026) counts under 30 mmHg as an unstable vital sign, Red Zone (Appendix 7, p108). Which stands for discharge is under Still to confirm.', [['#calc-dvitals', 'Check the vital signs: dengue CPG']]);
}
/* the orthopaedic steps, for a jaw (Krishna, 29 Dec 2026: "maxillofacial") */
/* and "All joints" (30 Dec 2026): when a joint is reduced, it is under PSA */
['ortho', 'orthoc'].forEach(k => beside(P['referral-rules'].nodes[k], 'A dislocated jaw goes to the maxillofacial team, not orthopaedics (the guide owner, 29 Dec 2026). Whoever reduces a joint, it is under PSA (the guide owner, 30 Dec 2026): that does not say who reduces it.', [['#dislocations--jaw', 'Jaw dislocation'], ['#dislocations--psa', 'PSA: the department\'s rule']]));
/* @end light */
{
  const PS = 'from the A&E Pharmacy with a PS signed by the EP', AV = 'At HKL (ED dosing guide, January 2026): ';
  const PCC = 'At HKL the 4-factor PCC form has its own doses (ED dosing guide, January 2026, p69). By INR: at most 3000 IU in a single dose. With no INR, in major or life-threatening bleeding: 2000 IU first; a second dose only if bleeding persists and the repeated INR is still raised, 500 IU at 1.5 to 1.9 or 1000 IU at 2.0 or more; at most 3000 IU within 6 hours. "PS requires c/s EP", with the form (p68): what "c/s" asks of the EP, and whether the form leads over the CPG, is under Still to confirm.';
  const BITE = 'A bite: the guide\'s own case says do not suture the wound (TAG Warrior Course, CBD 2, case 5).', BITES = [['#cbd-2--c5', 'Case 5: a cat bite'], ['#animal-bites', 'Animal bites']];
  BESIDE([
    ['vte-cpg--txs', ENOX + ' The CPG doses by actual weight, with no cap (p87 to 88).' + LEADS, [dgp(49, 'enoxaparin')]],
    ['vte-cpg--nbig', 'This CPG is of 2013. There is now an antidote to dabigatran, idarucizumab, for major, life-threatening or uncontrolled bleeding, or before emergency major surgery or an urgent procedure: IV 5 g once, as two 2.5 g doses no more than 15 minutes apart, prescribed by the EP only and collected ' + PS + ' (ED dosing guide, January 2026, p89). HKL\'s flow chart (p90) gives it when the last dose was within 72 hours and either the aPTT is raised or reversal cannot wait for the coagulation profile; otherwise supportive therapy. For rivaroxaban and apixaban, and for dabigatran when idarucizumab is not available, the PCC form (p69) prints fixed doses in major or life-threatening bleeding, not the CPG\'s 30 to 50 IU/kg: 2000 IU first, 500 or 1000 IU more if bleeding persists, at most 3000 IU within 6 hours.', [dgp(89, 'idarucizumab'), dgp(90, 'its flow chart'), dgp(69, 'PCC form')]],
    ['vte-cpg--maj', PCC, [dgp(69, 'PCC form')]], ['vte-cpg--hiw', PCC, [dgp(69, 'PCC form')]],
    ['acs-cpg--rxn', 'The department\'s low-risk chest pain note prints enoxaparin 40 mg SC after a positive Trop T; ' + DDG + '49) prints 1 mg/kg twice daily for NSTEMI. Under Still to confirm.', [['#acs', 'ACS: Department notes'], dgp(49, 'enoxaparin')]],
    /* which antivenom HKL holds */
    ['snakebite-moh--cob', AV + 'collected ' + PS + ' (p189).', [dgp(189, 'cobra')]],
    ['snakebite-moh--king', AV + 'collected ' + PS + ' (p194).', [dgp(194, 'king cobra')]],
    ['snakebite-moh--rhk', AV + 'collected ' + PS + ' (p195 to 196).', [dgp(195, 'neuro polyvalent')]],
    ['snakebite-moh--krait', AV + 'neither krait antivenin is in it, or on the ED pharmacy list. It prints the neuro polyvalent, 5 vials, as the second choice for both kraits (p195), collected ' + PS + '.', [dgp(195, 'neuro polyvalent')]],
    ['snakebite-moh--sea', AV + 'no sea snake antivenom is in it, or on the ED pharmacy list. Ask the Pharmacy or RECS.'],
    ['snakebite-moh--mpv', AV + 'this antivenin is not in it, or on the ED pharmacy list. It prints the haemato polyvalent, 4 vials, as the second choice (p192), collected ' + PS + '. It also lists this snake under green pit viper antivenom (p190), which the MOH guideline says does not cover it (p64). Ask the EP or the Pharmacy: under Still to confirm.', [dgp(192, 'haemato polyvalent'), dgp(190, 'green pit viper')]],
    ['snakebite-moh--gpv', AV + '"Not available in HKL." "Contact Pharmacy to loan from other hospital (e.g. Hosp. Selayang)" (p191). The haemato polyvalent, 3 vials, is its second choice, also listed for the leaf-nose palm, Sumatran and mountain pit vipers (p192), collected ' + PS + '.', [dgp(191, 'green pit viper'), dgp(192, 'haemato polyvalent')]],
    ['snakebite-moh--synh', AV + 'the haemato polyvalent is collected ' + PS + '. It prints 4 vials for the Malayan pit viper and 3 for other pit vipers (p192), and nothing for an unidentified bite.', [dgp(192, 'haemato polyvalent')]],
    ['snakebite-moh--synn', AV + 'the neuro polyvalent is collected ' + PS + '. It prints 10 vials for a cobra\'s systemic envenoming or a king cobra and 5 for the kraits (p195), and nothing for an unidentified bite.', [dgp(195, 'neuro polyvalent')]],
    /* the department's own rule or case beside another source */
    ['paeds-scores--finf', 'The department\'s own rule, whatever a score says: "Admit any febrile infant under 3 months" (Safe practice, ETD HKL, Jan 2026).', [['#safe-practice--subtle', 'Safe practice: children']]],
    ['paeds-scores--pvit', 'Weight from age: in one UK department\'s children of 1 to 10 years, (age + 4) × 2 came out a mean of 18.8% too low, and 3 × age + 7 was the closest (the paper behind the weight calculator). Which the department uses is under Still to confirm.', [['#ed-scores--wtage', 'Weight from age: the paper']]],
    ['wounds--wc', BITE, BITES], ['wounds--wdcab', BITE, BITES],
    ['wounds--last', 'On the antidotes page it is "Fat emulsion 20%". At HKL it is "Only available in Resus 1", and "Can be prescribed by EP only" (ED dosing guide, January 2026, p58).', [['#antidotes', 'Antidotes: fat emulsion 20%', {ax:'FAT EMULSION'}], dgp(58, 'fat emulsion')]],
    ['wounds--lastend', 'At HKL: "Only available in Resus 1", and "Can be prescribed by EP only" (ED dosing guide, January 2026, p58).', [['#calc-drip-lipid', 'Fat emulsion by weight'], dgp(58, 'fat emulsion')]],
    /* the same drugs worked out by weight (27 Dec 2026, part 5) */
    ...['kcal', 'kshift'].map(k => ['electrolytes--' + k, null, [['#calc-resus-k', 'High potassium: what to draw up']]]),
    /* a common case these sources give no answer for */
    ['red-flags--bp2', 'Pain for more than 6 weeks, widespread neurological symptoms or a deformity: these sources flag them and give no ending here. Discuss with the EP.'],
    ['eye-red--fbq', 'Nothing found: these sources give no ending for it. Look again under the upper lid and with fluorescein, then ask the EP.'],
    ['nosebleed-ent--ear', 'A normal canal and drum: these sources do not cover it. Ask the EP.'],
    ['electrolytes--lkq', 'Exactly 3.0 is in two of WikEM\'s bands; its discharge rule covers 3.0 to 3.5.']
  ]);
  P['wounds'].nodes.lastend.links = [['#antidotes', 'Antidotes: fat emulsion 20% (lipid; MOH, 2022)', {ax:'FAT EMULSION'}]];
  const AVN = P['snakebite-moh'].notes.flatMap(t => t.notes).find(n => n.h.startsWith('Which product'));
  beside(AVN, 'At HKL (ED dosing guide, January 2026, p189 to 196): cobra, king cobra, haemato polyvalent and neuro polyvalent are collected ' + PS + '. Green pit viper is "Not available in HKL" and is borrowed through the Pharmacy. None is listed for the Malayan pit viper, the kraits or a sea snake alone. As second choices it does print doses: haemato polyvalent, 4 vials for the Malayan pit viper and 3 for the others; neuro polyvalent, 5 to 10 vials for a cobra, 10 for a king cobra, 5 for a krait.', [dgp(189, 'cobra'), dgp(191, 'green pit viper'), dgp(192, 'haemato polyvalent'), dgp(194, 'king cobra'), dgp(195, 'neuro polyvalent')]);
}

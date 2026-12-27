/* ================= 28 Dec 2026: four more Green Zone topics =================
   Krishna: "Build everything" (27 Dec 2026), the fifth of the features put to him: heat illness, scabies, hand, foot and mouth disease, and
   facial weakness. As for data35.js and data42.js: Malaysian documents lead where they speak, then WikEM, RCEMLearning, LITFL and St Emlyn's
   (admitted 26 Nov 2026, facts only), all in the guide's own words, each step ending on its source. Each entry was written from numbered
   notes with a quote behind every line, then compared line by line with its pages by a second reader (sources/edu/<topic>.md and
   <topic>-entry-check.md, on this PC only). This file is the master: the drafts there are its history. Antibiotics and antivirals are
   links to the National Antimicrobial Guideline only. Each entry stands in a block of its own, so its short names stay inside it. */
{
/* ================= 27 Dec 2026: heat illness (draft entry, from sources/edu/heat.md) =================
   Facts only, in the guide's own words, each number read on its source's page on 27 Dec 2026 (sources/edu/heat.md, rows 1 to 182).
   Malaysian sources lead where they speak: the Malaysian Triage Scale 2022, the Ministry's heat guideline (2016: title and year only, no
   pages, standing rule 3), its heatwave book (2021) and the two DOSH guides (2016). Where they are silent: WikEM, RCEMLearning, LITFL and
   St Emlyn's. Where the sources differ each is named, and the department's choice is under Still to confirm. The ebook's Syncope pathway
   leads on a faint (rule 5). Search: the words stroke, strok, kejang, panas, faint, collapse, fits, rash, slurred, diazepam, midazolam and
   thyroid storm are kept out of kw or out of the text on purpose, so the pages that own them stay first. The decisions and the questions
   for the department are at the end of heat.md. */
const HT_READ = '27 Dec 2026', HT_S = t => 'Source: ' + t + '. In the guide\'s own words; read ' + HT_READ + '.';
const HT_MTS = 'Malaysian Triage Scale 2022', HT_CG = 'MOH heat guideline (2016)', HT_GH = 'MOH heatwave book (2021)', HT_DB = 'DOSH heat stress brief (2016)', HT_DG = 'DOSH heat stress guideline (2016)';
const HT_W = 'WikEM, Heat stroke', HT_R = 'RCEMLearning, Heat Related Illness';
const HT_RET = 'Heat cramps, heat exhaustion and heat stroke go on the heat illness return: see the Reporting tab (MOH 2021).';

P['heat-illness'] = {
  title:'Heat illness: is it heat stroke?', grp:'cpg', own:true, isnew:true,
  src:'MOH, DOSH, WikEM, RCEMLearning and LITFL, in the guide\'s own words',
  lead:'Heat stroke first: who has it, and cooling at once. Then heat exhaustion, cramps, a faint, swelling and prickly heat, who must not go home, and what to tell the patient. The Malaysian Triage Scale (2022) and the Ministry\'s heat guideline (2016) lead; no source gives a discharge rule, or a time to watch heat exhaustion.',
  kw:'heatstroke sunstroke heatstoke heatwave miliaria overheated overheating hyperthermia rhabdomyolysis marathon kelesuan haba',
  start:'first',
  nodes:{
    first:{check:'any', q:'After heat or hard exercise: any of these now, or any confusion or fit since it began?', hint:'A reading under 40 °C does not rule heat stroke out: the core may have fallen on the way in, and an armpit or ear reading can sit below it, so a rectal one is often needed (RCEMLearning). Take no rectal reading in a neutropenic patient (WikEM). Nor does sweating (WikEM, LITFL).',
      items:[
        'Confused, agitated, disoriented or not fully awake; unclear speech or odd behaviour (MTS 2022; WikEM)',
        'A fit, or collapsed and not fully recovered (MTS 2022)',
        'Unsteady, or cannot sit or stand without support (MOH 2016; MTS 2022)',
        'Was agitated and now seems settled: in RCEMLearning\'s teaching case a fit came next',
        'Temperature over 39 °C: Level 2 or higher (MTS 2022)',
        'Adult: pulse over 120, systolic BP under 90, breathing over 30 or SpO2 under 92%. Child: any vital sign at Level 1 or 2 for the age. Whatever the cause (MTS 2022)'],
      pl:[['#calc-mtsv','Level from the vital signs, adult or child']],
      opts:[['Yes, one or more: cool now and uptriage','cool'],['None: alert and behaving normally throughout','mild']]},

    cool:{step:'Treat as heat stroke until shown otherwise: cool now, and go to the Red Zone', items:[
      'Tell the EP on duty and send to the Red Zone (MOH 2016). Cool before anything that delays it: each minute lost raises the risk of death (WikEM)',
      'Undress, spray with cool water under a fan, and put ice packs at the groins, neck and armpits (MOH 2016)',
      'WikEM puts cold water immersion first, though it makes resuscitation harder. RCEMLearning finds it impractical, and a tepid spray with a fan most practical',
      'Ice packs at those three places alone cool very little; over the whole body they do better (WikEM). Long contact may damage tissue (RCEMLearning)',
      'When to stop, by core temperature: below 39 °C, then about 38 °C and no lower (MOH 2016); 38.5 °C (RCEMLearning); 39 °C, within 30 minutes (WikEM)',
      'Nothing by mouth (MOH 2016). No paracetamol, aspirin or other NSAID (MOH 2016, WikEM)'],
      pn:'Already 38 °C or below: do not cool further (MOH 2016); uptriage for the vital sign, and look for the cause. The department\'s choice of cooling method and of target is under Still to confirm. No dantrolene (WikEM, RCEMLearning): the dosing guide has it for malignant hyperthermia only.',
      gap:HT_S(HT_CG + '; ' + HT_W + '; ' + HT_R), next:'look'},

    look:{step:'While cooling: check, treat and send', items:[
      'Airway and oxygen; glucose at once; 12-lead ECG, then the monitor; temperature every 15 to 30 minutes, GCS every half hour (MOH 2016; WikEM)',
      'A fit or shivering: a benzodiazepine (WikEM, RCEMLearning); agitation too, titrated, ready to secure the airway (MOH 2016). WikEM names IV lorazepam, which is not in the dosing guide: the two that are have links below',
      'Fluid: 0.9% saline, the amount judged on the patient, for urine over 0.5 ml/kg/hour in an adult; watch for pulmonary oedema (MOH 2016)',
      'Low blood pressure: cooling may lift it, but these patients are short of volume too (MOH 2016). WikEM gives 500 to 1000 ml of saline; RCEMLearning warns that very aggressive fluid may harm',
      'Send blood gas, sodium, potassium, calcium, liver and kidney function, clotting, FBC, CK, and urine for myoglobin; chest X-ray (MOH 2016)',
      'Look for another cause, which can come with it: sepsis, meningitis, malaria, a thyroid crisis, stroke or a brain bleed, drugs, alcohol withdrawal (MOH 2016; RCEMLearning; WikEM)'],
      pl:[['#calc-resus-fit','Fits: doses to draw up'],['dg:32','Dosing guide p32: diazepam'],['dg:125','Dosing guide p125: midazolam']],
      gap:HT_S(HT_CG + '; ' + HT_W + ' and Hyperthermia; ' + HT_R), next:'hsadm'},

    hsadm:{end:'admit', title:'Heat stroke: the Red Zone, then intensive care', items:[
      'Adult: Level 1 for any one of unresponsive, airway unprotected, or no radial pulse; Level 2 if over 39 °C, confused, agitated, fitting or not responding to a call; Level 3 for any other change in mental state (MTS 2022)',
      'Child: Level 1 with heat stroke over 39 °C, or lethargy (MTS 2022)',
      'Manage it with the EP on duty and refer to intensive care (MOH 2016). Every heat stroke is admitted (WikEM)'],
      pn:HT_RET, links:[['#mts-2022','Malaysian Triage Scale 2022'],['#calc-mtsv','Level from the vital signs'],['#gz-rules--uphow','Uptriage: who to tell'],['#calc-resus-fit','Fits: doses to draw up']],
      gap:HT_S(HT_MTS + ', p2 to 8 and p15; ' + HT_CG + '; ' + HT_W + '; ' + HT_GH + ', p32 to 36')},

    mild:{step:'Not heat stroke: which is it, and what to do', items:[
      'Heat exhaustion: headache, nausea, vomiting, dizziness, weakness or sweating after heat, with a normal mental state and a temperature under 40 °C or normal (MOH 2016; WikEM). Over 39 °C is Level 2 all the same (MTS 2022)',
      'Treat it: a cool place, clothes loosened, skin sponged (DOSH); fluid by mouth if mild, by vein if severe, with electrolytes as needed (WikEM). Look again at 30 minutes (MOH 2016)',
      'Cramps of the calves, thighs or shoulders: rest, stretch, and fluid with salt, by mouth if mild, by vein if severe (MOH 2016; WikEM). Oral rehydration salt is on the ED pharmacy list',
      'A faint: lie flat, give fluid, do an ECG and a glucose (WikEM; RCEMLearning). Rule out other causes before blaming the heat (MOH 2016): the ebook\'s Syncope pathway leads',
      'Swollen feet, ankles or hands, not the shins: raise the legs, no diuretic. Prickly heat (heat rash): clean, light, loose clothes and an antihistamine (MOH 2016)'],
      pn:'A child after heat is Level 2 or 3, and Level 4 only when "mild or recovered" (MTS 2022): uptriage, and treat on the way. On a drip: the tent is for patients who need no clinical monitoring (memo, 27 Aug 2026). No clear exposure to heat: look for another cause of the temperature (WikEM). None of these sources names dengue as one; its own page has the signs.',
      pl:[['#syncope','Syncope (ebook)'],['#electrolytes--na1','Low sodium'],['#dengue-cpg','Dengue CPG (2026)'],['#gz-rules--ivtent','The tent: who may go there']],
      gap:HT_S(HT_CG + '; ' + HT_DB + '; WikEM, its heat illness pages; ' + HT_R + ' and Syncope'), next:'stay'},

    stay:{check:'any', q:'Any reason this patient must not go home?', hint:'No source prints a full discharge rule, or how long to watch heat exhaustion: these reasons are gathered from several. None covers pregnancy: ask the EP.',
      items:[
        'Not better after 30 minutes of treatment, or any change in mental state (MOH 2016; WikEM)',
        'Any vital sign at Level 3 or higher: 37.5 °C or more; in an adult, a pulse of 100 or more, breathing 20 or more, or SpO2 94% or less (MTS 2022)',
        'Heart failure or a severe electrolyte disturbance (WikEM would consider admission); kidney injury, high potassium, or cannot keep fluids down (WikEM admits)',
        'Dark urine, or a CK of 1,000 U/L or more. With muscle pain, weakness or dark urine, consider a CK, creatinine, potassium and a urine dipstick before home (WikEM; RCEMLearning)',
        'A faint during or straight after exercise, or a high-risk feature on the Syncope pathway (RCEMLearning; ebook p57 to 58)',
        'A child with any symptom left: Level 3 (MTS 2022)'],
      pl:[['#calc-mtsv','Level from the vital signs, adult or child'],['#syncope--risk','Syncope: the high-risk features']],
      opts:[['Yes, one or more','keep'],['None: better, alert and drinking','dc']]},

    keep:{end:'admit', title:'Not for home: uptriage, then admit or observe', items:[
      'Not better at 30 minutes: cool actively to 39 °C, as it may turn into heat stroke. Any change in mental state: treat as heat stroke (MOH 2016; WikEM)',
      'Uptriage: the Green Zone takes Levels 4 and 5 and has no observation area (policy 2026). "Heat related injuries" are Level 3 in an adult and Level 2 in a child; a child with symptoms left is Level 3 (MTS 2022)',
      'Heart failure or a severe electrolyte disturbance: consider admission (WikEM)',
      'A faint during or straight after exercise always needs investigating, even with a normal ECG (RCEMLearning). With a high-risk feature: admission and cardiac monitoring (ebook p57 to 58)',
      'Rhabdomyolysis: admit with a CK over 5,000 U/L or rising, kidney injury, high potassium, symptoms going on, or if fluids cannot be kept down; at 1,000 to 5,000 with dehydration, CKD, diabetes, an NSAID or cocaine, consider admission or observation (WikEM)',
      'Time to watch: 4 to 6 hours for heat syncope (WikEM). For heat exhaustion no source says: the department\'s is under Still to confirm'],
      pn:HT_RET, links:[['#heat-illness--cool','Cooling'],['#gz-rules--uphow','Uptriage: who to tell'],['#gz-rules--glance','What the Green Zone takes'],['#syncope','Syncope (ebook)'],['#electrolytes--na1','Low sodium']],
      gap:HT_S(HT_CG + '; ' + HT_MTS + ', p8 and p15; WikEM, Heat exhaustion, CK, Rhabdomyolysis and Heat wave; RCEMLearning, Syncope; ' + HT_GH + ', p32; the ebook, p57 to 58, and the department policy 2026, p21, as in this guide')},

    dc:{end:'discharge', title:'Better, alert and drinking: home with advice', items:[
      'WikEM sends most heat exhaustion, cramps and heat syncope home once better, with follow-up. Its 2019 Heat wave page admits heat exhaustion, and watches heat syncope for 4 to 6 hours first',
      'The Ministry prints no rule on who goes home: the department\'s is under Still to confirm',
      'Heart disease, high blood pressure, advanced CKD or on dialysis: say how much to drink, as the usual advice is plenty (MOH 2021)',
      'Strenuous work after cramps: wait a few hours (DOSH). After heat exhaustion, heat syncope or heat stroke no source gives a time',
      'Back in the heat, build up: over 1 to 2 weeks for sport (MOH 2021); from about half the load for a new worker (DOSH)'],
      pn:'A child: tell the parents the signs in the Children tab (MOH 2021, p17). ' + HT_RET, links:[['#safe-practice--dcfu','Which follow-up?'],['#syncope','Syncope (ebook)']],
      gap:HT_S('WikEM, its heat illness pages; ' + HT_GH + ', p24 to 36; ' + HT_DG + ', p18 and p21')}
  },
  advice:[
    'Stay somewhere cool. Wear loose, light-coloured clothes. Use a cool shower, or a fan if the air it blows is not hot.',
    'Drink water often, before you feel thirsty. After cramps, or over an hour of hard exercise, have a sports drink or oral rehydration salts too. Your body can take 12 hours or more to catch up.',
    'If you have heart disease, high blood pressure or kidney failure, or are on dialysis, ask your doctor how much to drink, and which drinks.',
    'Avoid alcohol, caffeine and very sweet drinks. Do not take salt tablets.',
    'Do hard work and sport in the cooler hours, and build up slowly. After cramps, wait a few hours before heavy work.',
    'If it starts again: get out of the heat, loosen your clothes, put wet, cool cloths on your skin, use a fan and drink water. If it does not settle, come back.',
    'Come back at once if you feel giddy or sick, have cramps, are extremely tired, or pass dark or very little urine.',
    'Come back at once if you become confused, pass out, have a fit or cannot speak clearly. Someone should call 999.'],
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'Telling and cooling', src:'The sources on each step, read ' + HT_READ, items:[
        'Temperature that makes it heat stroke: over 40 °C (WikEM, RCEMLearning, MOH 2021); 40.5 °C on one page and 40 °C on another (MOH 2016; DOSH); over 40.6 °C, rectal (LITFL). The triage scale acts at over 39 °C',
        'Thermometer: a rectal or oesophageal probe, or an ear thermometer if placed correctly (MOH 2016); ear and forehead unreliable (WikEM); an armpit or ear reading can be under 40 °C while the core is higher (RCEMLearning)',
        'Mental state in heat exhaustion: not affected (MOH 2016), normal (WikEM), mildly changed (RCEMLearning), irritable or confused (DOSH, for workplaces). The first question here treats any change as heat stroke',
        'Confused: Level 2 at the first look, Level 3 on the complaints list (MTS 2022). The scale takes the higher level',
        'A mild fever: Level 3 from 37.5 °C (MTS 2022), but the department\'s work instruction AK-07 allows one in the Green Zone if it is stable',
        'Cooling: spray, fan and ice packs, with nothing on immersion (MOH 2016); immersion first (WikEM); tepid spray and a fan (RCEMLearning); a tub, a shower or a hose as first aid (DOSH)',
        'When to stop cooling: the figures on the cooling step, and under 40 °C (LITFL). For drug-induced overheating only, St Emlyn\'s aims for under 38 °C within 15 minutes']},
      {h:'Treatment and going home', src:'The sources on each step, read ' + HT_READ, items:[
        'Urine to aim for, each hour: over 0.5 ml/kg in an adult (MOH 2016); 1 to 2 ml/kg (WikEM); over 2 to 3 ml/kg in rhabdomyolysis (LITFL, which also gives boluses of 20 ml/kg)',
        'Shivering: a benzodiazepine (WikEM, RCEMLearning); paralysis only if intubated (MOH 2016)',
        'Heat exhaustion: most go home after treatment (WikEM\'s Heat exhaustion, Hyperthermia and Environmental pages), or need hospital (its Heat wave page, 2019)',
        'Heat syncope: hospital usually not needed, or 4 to 6 hours of watching first (two WikEM pages)',
        'Home with a raised CK: under 1,000 U/L with a clear, harmless cause (WikEM\'s CK page), or under 5,000 with close follow-up (its Rhabdomyolysis page). Both ask for normal kidneys and potassium, and a patient who can drink',
        'Prickly heat: MOH 2016 adds a light chlorhexidine cream or lotion, which is not on the ED pharmacy list. Chlorpheniramine and loratadine tablets are']},
      {h:'What no source covers', src:'Looked for on ' + HT_READ, items:[
        'How long to watch heat exhaustion, and what must be true before going home',
        'When to go back to work or sport after heat exhaustion, heat syncope or heat stroke',
        'Which patient with cramps or heat exhaustion needs a sodium, and how much fluid to give',
        'A benzodiazepine dose for shivering',
        'What the triage scale means by "heat related injuries" (Level 3) beside "persisting symptoms" (Level 4)',
        'Treating heat illness in pregnancy, or in a child']}]},
    {l:'Children', notes:[
      {h:'A child after heat', src:HT_MTS + ', p12 to 15; ' + HT_GH + ', p15 to 17', items:[
        'On the complaints list a child is one level higher than an adult: heat stroke over 39 °C, or lethargy, Level 1; "heat related injuries" Level 2; "persisting symptoms" Level 3; "mild or recovered" Level 4 (MTS 2022, p15)',
        'By armpit temperature: over 40 °C or under 36 °C Level 1; 39 to 40 °C Level 2; 37.5 to 39 °C Level 3 (MTS 2022, p13)',
        'An under-5 may show nothing specific: looks unwell, uncomfortable, fussier than usual (MOH 2021, p15)',
        'To a clinic or hospital at once: fever, refusing to drink, little or dark urine, no tears, a sunken fontanelle, lethargy, abnormal breathing or a fit (MOH 2021, p17)',
        'Tell the parents: never leave a child alone in a car, even with the air conditioning on (MOH 2021, p16)',
        'No source read gives a child\'s cooling method, fluid volume, drug dose or target temperature']}]},
    {l:'Reporting', notes:[
      {h:'The heat illness return', src:HT_GH + ', p32 to 37', items:[
        'Heat cramps, heat exhaustion and heat stroke are reported all year round (p32)',
        'An emergency physician or a physician confirms the diagnosis (p35)',
        'The hospital\'s MO or AMO in charge sends it to the district\'s KPAS unit each month, by the 3rd of the next month (p35)',
        'While a MetMalaysia hot weather warning stands: every day, by 8 am the next day (p36)',
        'It is a return, not the notifiable disease form, and the book names no legal duty',
        'Who sends it at HKL, and whether the 2021 route still stands, is under Still to confirm']}]},
    {l:'Sources', notes:[
      {h:'Malaysian sources', src:'Read ' + HT_READ, items:[
        'Malaysian Triage Scale for Emergency and Trauma Departments, New Revised Version 2022 (MOH), as in this guide',
        'Clinical Guidelines on Management of Heat Related Illness at Health Clinic and Emergency and Trauma Department (MOH, 2016): by title and year only, in the guide\'s own words. No newer edition was found',
        'Panduan Pengurusan Risiko dan Nasihat Kesihatan Berkaitan Gelombang Haba, first edition (MOH, 2021), and the Ministry\'s hot weather advice (2023, 2026)',
        'DOSH: Guidelines on Heat Stress Management at Workplace (2016), and the brief guidance for outdoor work (2016)',
        'None prints permission to copy, so each is in the guide\'s own words'],
        refs:[['Malaysian Triage Scale 2022','#mts-2022'],['MOH heatwave book (2021), in Malay','https://infosihat.moh.gov.my/images/media_sihat/garis_panduan/pdf/Buku%20Gelombang%20Haba.pdf'],['MOH Infosihat, hot weather advice (2023), in Malay','https://infosihat.moh.gov.my/cuaca-panas.html'],['MyHEALTH for Life, June 2026, p18, in Malay','https://infosihat.moh.gov.my/images/media_sihat/emagazine/pdf/MyHealthJun2026.pdf'],['DOSH, Guidelines on Heat Stress Management at Workplace (2016)','https://dosh.gov.my/wp-content/uploads/2026/03/ve_gl_heat-stress-management-at-wplace-2016.pdf'],['DOSH, brief guidance for outdoor works (2016)','https://heathealth.info/wp-content/uploads/oshinfo_heatstress.pdf']]},
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read ' + HT_READ, items:[
        'WikEM, eleven pages: wikem.org, CC BY-SA 4.0',
        'RCEMLearning (Royal College of Emergency Medicine): Heat Related Illness, with a case from its module; Acute Rhabdomyolysis; Syncope. rcemlearning.co.uk, CC BY-NC 3.0 UK',
        'LITFL: Heat Stroke. litfl.com, CC BY-NC-SA 4.0',
        'St Emlyn\'s: drug-induced hyperthermia, for that condition only. stemlynsblog.org, CC BY-NC-SA 4.0',
        'Each in the guide\'s own words, credited to its source; none endorses this guide'],
        refs:[['WikEM, Heat stroke','https://wikem.org/wiki/Heat_stroke'],['WikEM, Heat exhaustion','https://wikem.org/wiki/Heat_exhaustion'],['WikEM, Heat cramps','https://wikem.org/wiki/Heat_cramps'],['WikEM, Heat syncope','https://wikem.org/wiki/Heat_syncope'],['WikEM, Heat oedema','https://wikem.org/wiki/Heat_edema'],['WikEM, Heat wave','https://wikem.org/wiki/Heat_wave'],['WikEM, Environmental heat diagnoses','https://wikem.org/wiki/Environmental_heat_diagnoses'],['WikEM, Hyperthermia','https://wikem.org/wiki/Hyperthermia'],['WikEM, its list of other causes','https://wikem.org/wiki/Template:Differential_diagnosis_hyperthermia'],['WikEM, Rhabdomyolysis','https://wikem.org/wiki/Rhabdomyolysis'],['WikEM, CK','https://wikem.org/wiki/CK'],
          ['RCEMLearning, Heat Related Illness','https://www.rcemlearning.co.uk/reference/heat-related-illness/'],['RCEMLearning, Heat Related Illness module, case 2','https://www.rcemlearning.co.uk/modules/heat-related-illness/lessons/clinical-cases-28/topic/case-2-145/'],['RCEMLearning, Acute Rhabdomyolysis','https://www.rcemlearning.co.uk/reference/acute-rhabdomyolysis/'],['RCEMLearning, Syncope','https://www.rcemlearning.co.uk/reference/syncope/'],
          ['LITFL, Heat Stroke','https://litfl.com/heat-stroke/'],['St Emlyn\'s, drug-induced hyperthermia','https://www.stemlynsblog.org/jc-illicit-drug-induced-hyperthermia-a-time-critical-toxicological-emergency/']]}]}],
  notesFoot:'Facts in the guide\'s own words, each credited on its step (rule 8). Malaysian sources lead where they speak; where the sources differ each is named, and the department\'s choice is under Still to confirm. Not a department protocol, and none of it replaces the ebook.',
  see:[['#syncope','Syncope (ebook)'],['#mts-2022','Malaysian Triage Scale 2022'],['#calc-mtsv','Level from the vital signs'],['#electrolytes--na1','Low sodium'],['#dengue-cpg','Dengue CPG (2026)'],['#calc-resus-fit','Fits: doses to draw up']]
};
P['heat-illness'].kinds = {neutral:'What the sources say'};
eduSteps('heat-illness');
}
{
/* ---------- Scabies and crusted scabies (sources/edu/scabies.md, read 27 Dec 2026) ----------
   Draft entry, 27 Dec 2026, in the guide's own words. The MOH scabies guideline (February 2015; it prints no reuse terms) leads, with its
   page beside each fact; the Paediatric Protocols, 5th edition (2025), are cited by title and year only (rule 3); then WikEM and
   RCEMLearning (admitted 26 Nov 2026, facts only). What the ED stocks is the ED pharmacy's own list of 14 Apr 2025, and from the MOH formulary
   only the category letter, as on that list: its text is not copied. Antibiotics, and the NAG's own choice of cream, are its section pages by
   link only. Where Malaysian sources differ both are given, and the choice is under Still to confirm. Which row of the notes stands behind
   each line, what was left out and why: "Entry: decisions" at the end of scabies.md.
   Notification: the Ministry's form does not name scabies, but a district health office asks for it, so never write that it need not be told. */
const SC_SRC = t => 'Source: ' + t + '. In the guide\'s own words; read 27 Dec 2026.';
const SC_M = 'MOH, Guideline for Management of Scabies in Adults and Children (2015)', SC_P = 'MOH, Paediatric Protocols for Malaysian Hospitals, 5th edition (2025)';
const SC_W = 'WikEM, Scabies', SC_WI = 'WikEM, Isolation precautions (scabies in general, from a CDC table of 2007)', SC_R = 'RCEMLearning, Bites and Infestations (2026)';
const SC_IPC = 'MOH infection control policy, 3rd edition (2018, printed 2019), p71 (contact precautions in general: it does not name scabies)';
const SC_RX = 'ED pharmacy list, HKL (14 Apr 2025)', SC_KP = 'Hospital Kuala Penyu, Pharmacy Bulletin 4/2023', SC_USM = 'Hospital USM, drug information bulletin (Oct 2023) and leaflet';
const SC_NAG_A = 'https://sites.google.com/moh.gov.my/nag/contents/section-a-adult/a14-skin-soft-tissue-infections';
const SC_NAG_C = 'https://sites.google.com/moh.gov.my/nag/contents/section-b-paediatrics/b11-skin-soft-tissue-infections';
P['scabies'] = {
  title:'Scabies and crusted scabies', grp:'cpg', own:true, isnew:true,
  src:'MOH (2015 and 2025), WikEM and RCEMLearning, in the guide\'s own words',
  lead:'Itch that is worst at night, often through a whole household: how to recognise scabies, who must not simply go home with the ED\'s cream, how to put it on, who else to treat, and the itch that stays. The ED stocks benzyl benzoate 25%. Permethrin 5%, first choice in the MOH guideline (2015), is not on the ED pharmacy list.',
  kw:'gatal kudis skabies scabbies scabis scabie scabes hama mite mites burrow burrows norwegian infestation permethrin permetrin benzyl benzoate ebb lindane gbh',
  start:'menu',
  nodes:{
    menu:{q:'Scabies: what do you need?', hint:'The ED stocks benzyl benzoate 25%. Permethrin 5%, first choice in MOH 2015, is not on its list.', opts:[
      ['How to recognise it','dx'],
      ['It is scabies: check, treat, send home','who'],
      ['Thick scale or crusts','crust'],
      ['Treated, and still itching','itch'],
      ['Staff, a ward or an institution exposed','exp']]},

    dx:{end:'neutral', title:'Is it scabies?', items:[
      'Itch all over, worst at night. Others at home are usually affected too, but not always (MOH 2015, pp 1, 5).',
      'Adults: small red papules and vesicles at the finger webs, inner wrists, elbows, armpits, nipples, navel, waist, thighs, bottom, male genitals and ankles. Head, face and neck are typically spared (p1).',
      'Infants and young children: more widespread, often on the palms, soles, scalp, neck and face too (p1).',
      'Burrow: a winding track 1 cm long. Try the finger webs and wrists first; in infants, the palms, soles and behind the ears (p2).',
      'Be sure before you treat: the creams can worsen eczema and other rashes (p5).'],
      links:[['#scabies--who','It fits: check, treat, send home'],['#scabies--unsure','Not sure'],['#scabies--crust','Thick scale or crusts']],
      gap:SC_SRC(SC_M + ', pp 1, 2 and 5')},

    who:{check:'any', q:'Any of these? Each needs more than a tube of cream', hint:'MOH 2015 (p8) has no row for ages 12 to 17: the MOH formulary, linked from the ED pharmacy list, prints an age limit for benzyl benzoate 25%.',
      items:['Thick scale or crusts, even with little itch','Infected skin, or unwell','Not sure it is scabies','Already treated, and still going','Under 12 years','Pregnant or breastfeeding','Immunocompromised, elderly, frail, immobile, or living in an institution'],
      opts:[['One or more','which'],['None of these','treat']]},
    which:{q:'Which one?', hint:'More than one: take the first that fits.', opts:[
      ['Thick scale or crusts','crust'],
      ['Infected skin, or unwell','inf'],
      ['Not sure it is scabies','unsure'],
      ['Already treated, and still going','itch'],
      ['Under 12, pregnant, breastfeeding, immunocompromised, elderly, frail, immobile or in an institution','cream']]},

    crust:{end:'refer', title:'Crusted scabies: control the spread, and refer', items:[
      'Refer to specialist care (MOH 2015, p13); admission may be needed (p8). HKL\'s team, room and speed are under Still to confirm.',
      'Very contagious, so strict control of spread (pp 4, 8). Contact precautions (WikEM): gown, gloves and, first choice, a single room (MOH infection control policy, 2018).',
      'Thick scale and crusts: hands, palms, soles, under the nails, ears, trunk, limbs. The itch may be slight or absent (p4).',
      'Commoner in immunocompromised or neurologically impaired patients (p4), and seen in young infants (Paediatric Protocols 2025), but healthy people get it too (p4).',
      'Treatment: permethrin with oral ivermectin, neither on the ED pharmacy list. Benzyl benzoate is an alternative only as several applications (p8).'],
      links:[['#scabies--exp','Staff or a ward exposed'],['#scabies--home','For the contacts only: treatment, clothes and bedding']],
      gap:SC_SRC(SC_M + ', pp 4, 8 and 13; ' + SC_P + '; ' + SC_WI + '; ' + SC_IPC + '; ' + SC_RX)},

    inf:{end:'neutral', title:'Infected scabies: treat both, and refer if severe', items:[
      'Unwell: check the cellulitis pathway\'s life-threatening signs first. Severe infection: refer to specialist care (MOH 2015, p13).',
      'Antibiotic: the National Antimicrobial Guideline, A14 for adults, B11 for children. No antibiotic cream as well as a systemic one (p9).',
      'Which first? Together (Paediatric Protocols 2025), or the infection first (Hospital Kuala Penyu, 2023). MOH 2015 (p9): by the patient\'s condition, together or with a 48-hour delay; which of the two waits is under Still to confirm.',
      'Keep benzyl benzoate off wounds (MOH school health guideline).'],
      links:[['#cellulitis--lts','Cellulitis: life-threatening signs'],['#children--pews','A child: score PEWS+'],[SC_NAG_A,'NAG 2024, A14: skin infections, adults (2.1 and 2.2 impetigo)'],[SC_NAG_C,'NAG 2024, B11: skin infections, children (4 impetigo)'],['#scabies--treat','The cream: an adult'],['#scabies--cream','The cream: a child, pregnancy, an at-risk adult']],
      gap:SC_SRC(SC_M + ', pp 9 and 13; ' + SC_P + '; ' + SC_KP + '; MOH school health guideline (undated), p45') + ' Antibiotic choice: NAG by link only.'},

    cream:{end:'neutral', title:'Children, pregnancy, at-risk adults: what changes', items:[
      'Not on the ED pharmacy list: permethrin 5%, benzyl benzoate 12.5%, sulphur 6%. Ask the EP and Pharmacy: HKL\'s route is under Still to confirm.',
      'First choice for all of these from 2 months: permethrin 5%, on for 8 to 12 hours, washed off, again one week later (MOH 2015, p8).',
      'Pregnant or breastfeeding: no alternative is printed (p8), but sulphur is called safe (p6). Benzyl benzoate: contraindication or caution (p6); contraindicated (Hospital Kuala Penyu, 2023).',
      'Age 2 to under 12, alternative: benzyl benzoate 12.5%, neck down, 3 days running (p8). Diluting the 25%: MOH 2015 says no (p12), Hospital USM yes: under Still to confirm.',
      'Under 2 years, alternative: sulphur 6% for 3 days; under 2 months, only sulphur. Include the face, not the eyes or mouth (p8). Benzyl benzoate: contraindication or caution (p6).',
      'Immunocompromised, elderly, frail, immobile or in an institution: the adult creams, above the neck too, not the eyes or mucous membranes (p15). Two hospitals keep benzyl benzoate off the head: under Still to confirm.'],
      links:[['#scabies--treat','The adult creams, and how'],['#scabies--home','Then: everyone at home, clothes, review'],['#prescribing--private','If the patient buys a medicine outside: HKL\'s memo'],[SC_NAG_A,'NAG 2024, A14 (8.1 scabies): its own choice, adults, with a line for pregnancy and the immunocompromised'],[SC_NAG_C,'NAG 2024, B11 (8 scabies): its own choice, children']],
      gap:SC_SRC(SC_M + ', pp 6, 8, 12 and 15; ' + SC_USM + '; ' + SC_KP + '; ' + SC_RX)},

    unsure:{end:'refer', title:'Not sure: look again, then refer', items:[
      'Look again for burrows, which scratching can hide (MOH 2015, p2). Ask about scabies in the family or a contact (p5).',
      'Think too of insect bites, impetigo, eczema, a drug rash and dermatitis herpetiformis (WikEM), and of bed bugs if others at home are bitten (RCEM).',
      'Still unsure: refer to specialist care (p13), and hold the cream until it is certain (p5). Which clinic, and how soon, is under Still to confirm.'],
      links:[['#scabies--dx','How to recognise it'],['#scabies--who','It is scabies: check, treat, send home']],
      gap:SC_SRC(SC_M + ', pp 2, 5 and 13; ' + SC_W + '; ' + SC_R)},

    treat:{step:'Adult, ordinary scabies: what to give, and how', items:[
      'The ED stocks benzyl benzoate 25% (EBB, C+), for adults. Pregnant, breastfeeding or under 2 years: contraindication or caution (MOH 2015, p6). Under 12 years: 12.5%, not the 25% (p8).',
      'EBB 25%, the adult alternative: undiluted (p12), neck down, 3 days running (p8). Leave on for 24 hours, bathe, put on again (p6).',
      'Permethrin 5%, MOH 2015\'s first choice (p8), is not on the ED list and is A/KK: specialists start it. On for 8 to 12 hours, wash off, again one week later (p8).',
      'Cover all the skin, not only the rash: finger and toe webs, armpits, navel, groin, genitals, natal cleft, under short nails (pp 5, 12, 15).',
      'Repeat EBB after 7 days? Yes in the patient directions (p15), not in the treatment table (p8): under Still to confirm.',
      'Gamma benzene hexachloride 0.1% is also listed, but no source read covers that strength, and the 1% can cause fits in children (MOH 2015, p7): ask Pharmacy. No source read names calamine for scabies.'],
      pl:[['#scabies--cream','A child, pregnancy, an at-risk adult'],['#pharmacy','ED pharmacy list: benzyl benzoate',{rx:'Benzyl Benzoate'}],['#prescribing--private','If the patient buys a medicine outside: HKL\'s memo'],[SC_NAG_A,'NAG 2024, A14 (8.1 scabies): its own choice']],
      gap:SC_SRC('MOH scabies guideline (2015); ' + SC_RX + '; MOH formulary (category letters)'), next:'home'},
    home:{end:'discharge', title:'Home: treat everyone at the same time', items:[
      'Treat the patient, household and sexual partners at the same time, itching or not (MOH 2015, p5).',
      'Also skin contact of over 10 minutes at one time in the last 2 months. Usually one treatment; two, with permethrin 5%, if they have symptoms (p10). For benzyl benzoate no number is printed.',
      'Each contact is managed like the patient (p10): check age, pregnancy and breastfeeding. Register each one: HKL bars corridor prescribing (memo, 27 Aug 2020).',
      'Clothes, towels and bed linen of the last 72 hours: wash over 50 °C or tumble dry hot; bag the rest in plastic for 72 hours (p10).',
      'School leave or MC for the first 24 hours, while it can still spread (p11); then back to school or work (pp 11, 15).',
      'Itch for 1 to 2 weeks after it has worked is usual (p9). Review at 2 and 4 weeks (p11): where, at HKL, is under Still to confirm.'],
      links:[['#prescribing--rn','Register each patient: no corridor prescribing'],['#scabies--itch','Still itching after treatment'],['#scabies--cream','A contact who needs a different cream'],['#scabies--exp','A school, home or institution']],
      gap:SC_SRC(SC_M + ', pp 5, 9 to 11 and 15; HKL Director\'s memo HKL/FAR/PSF/98/100-2/2/6 (94), 27 Aug 2020')},

    itch:{end:'neutral', title:'Treated and still itching: usual, or failed?', items:[
      'First look for thick scale or crusts, infected skin, or an unwell patient: those pages come first.',
      'Usual: itch for 1 to 2 weeks after treatment has worked (MOH 2015, p9), up to 3 weeks (Paediatric Protocols 2025). Do not treat again for that alone, unless live mites are found.',
      'Longer than that: look for irritation, an allergy to the cream, eczema after scabies, or failure (MOH 2015, p9). Nodules can last for months (p2).',
      'Failed: new papules, vesicles or burrows after a finished course, or itch still there 6 weeks or more after the first, above all if as strong or stronger (MOH 2015, p12).',
      'Ask why: only the rash covered, too little used, contacts not treated together, or an allergy to the cream (p12).',
      'If failed: teach it again, change the product (p12; for another, ask Pharmacy), go above the neck too, not the eyes or mucous membranes (p15). Patient and contacts treated properly and no better: refer (p13).',
      'For the itch: an antihistamine (sedating ones with caution under 2 years), an emollient or a steroid cream (p10). The ED lists chlorpheniramine, aqueous cream and hydrocortisone 1%.'],
      links:[['#scabies--crust','Thick scale or crusts'],['#scabies--inf','Infected skin, or unwell'],['#scabies--treat','The cream: an adult'],['#scabies--cream','The cream: a child, pregnancy, an at-risk adult'],['#scabies--home','Contacts, clothes and review'],['#scabies--unsure','Was it scabies?']],
      gap:SC_SRC(SC_M + ', pp 2, 9, 10, 12, 13 and 15; ' + SC_P + '; ' + SC_RX)},

    exp:{end:'neutral', title:'Staff, a ward or an institution exposed', items:[
      'Treat as a contact, itching or not: over 10 minutes of skin-to-skin contact at one time in the last 2 months (MOH 2015, p10). It prints no separate contact rule for staff.',
      'Wear gloves to put cream on someone else (p5). Contact precautions until 24 hours after effective treatment starts (WikEM, which has no line for crusted scabies: no source read gives a time for it).',
      'Treated staff can work 24 hours after their first treatment (p15).',
      'Suspected outbreak in a school, nursery, home or institution: tell the PPKP at the District Health Office (p11).',
      'The MOH notification form (Rev/2026) does not name scabies, but one district office (Kuala Langat) asks for it within 24 hours. HKL\'s rule, and whom staff tell, are under Still to confirm.'],
      links:[['#scabies--home','Contacts: how many treatments, and prescriptions'],['#scabies--crust','Crusted scabies']],
      gap:SC_SRC(SC_M + ', pp 5, 10, 11 and 15; ' + SC_WI + '; MOH notification form, Rev/2026; Kuala Langat District Health Office, notification page (23 Dec 2026)')}
  },
  advice:[
    'Everyone at home, and your partner, needs treatment at the same time as you, even without an itch. Do not share your medicine: children, and anyone pregnant or breastfeeding, may need a different one.',
    'Put it on all your skin from the neck down, not only on the rash: between fingers and toes, armpits, navel, groin, bottom, under short nails. Put it on the face only if we told you to.',
    'Leave it on for as long as you were told. If you wash your hands, put it back on them. Keep it out of the eyes and mouth.',
    'Wash the clothes, towels and sheets of the last 3 days in hot water (over 50 °C), or seal them in a plastic bag for 3 days.',
    'You can go back to school or work 24 hours after the first treatment.',
    'Finish every treatment we planned. The itch can last 1 to 2 weeks after it has worked: do not add more medicine only because of the itch.',
    'Have your skin checked 2 and 4 weeks after the first treatment: ask us where. Go sooner if new spots or lines appear.',
    'Come back at once if the skin becomes infected or you feel unwell.'],
  notes:[
    {l:'Cream and bedding', notes:[
      {h:'Putting the cream on', src:'MOH scabies guideline (2015), pp 5, 6, 11, 12 and 15; Hospital USM leaflets', items:[
        'Before: wash with soap and dry (p15), not in a hot bath, which can let more of some medicines through the skin (p11). Clean clothes, sheets and towels (p15).',
        'From the neck down (pp 12, 15), or from the jawline (p5). Every fold, between fingers and toes, armpits, navel, groin, genitals and natal cleft (pp 5, 15).',
        'Cut the nails, and brush a thin layer under them (p15).',
        'Above the neck too, but not the eyes or mucous membranes, when treatment has failed, and for the at-risk: under 2 years, elderly and frail, immunocompromised, immobile or living in an institution (p15).',
        'Babies wear mittens, so that it stays on and is not swallowed (p15).',
        'Washed off early, for example by washing the hands: put it back on at once (p15).',
        'Someone without scabies who puts it on another person wears medical gloves (p5).',
        'When the time is up: wash it off with soap, then clean clothes and sheets again (p15).',
        'Benzyl benzoate can burn and irritate, and can inflame the eyes, so people may stop early; permethrin can itch, burn or sting (p6).',
        'How much to supply: MOH 2015 prints no amount (p5). Hospital USM\'s leaflets: 30 ml is usually enough for one adult, printed beside a single application. No source read gives an amount for benzyl benzoate\'s 3 days.']},
      {h:'Clothes, bedding and the room', src:'MOH scabies guideline (2015), pp 6 and 10', items:[
        'Clothes, towels, bed linen, slippers and dressing gowns used in the 72 hours before treatment: wash over 50 °C, or tumble dry hot.',
        'What cannot be washed: in a plastic bag for 72 hours, then air it.',
        'Mattresses: vacuum, iron or steam, the seams above all.',
        'For 24 hours after the first treatment, do not share toilets and chairs where that is possible.',
        'Insecticide is not needed (p10); keep it for things that cannot be washed (p6).']},
      {h:'What the ED does not list, the soak, and proof', src:'MOH scabies guideline (2015), pp 5 to 9', items:[
        'Sulphur 6% in petroleum: rinse off after 24 hours, then put it on again every 24 hours for the next 3 days, with a bath between (p6); the treatment table prints 3 days (p8).',
        'Sulphur is called safe for infants, in pregnancy and in breastfeeding (p6).',
        'Oral ivermectin, with permethrin for crusted scabies (p8): one dose of 200 micrograms/kg, again after 2 weeks. Not under 5 years or under 15 kg; avoid in pregnancy and breastfeeding (p7). How many doses crusted scabies needs is not printed.',
        'Ivermectin with valproate, a barbiturate or a benzodiazepine: caution, as the effect can be stronger (p7).',
        'Antiseptic soak for infected scabies: potassium permanganate 1:10,000 (p9). The ED has a 1.5% solution, and no source read says how to dilute it: ask Pharmacy.',
        'Proof of scabies is a mite, its eggs or droppings under the microscope; a dermatoscope can show the mite (p5).']}]},
    {l:'Where the sources differ', notes:[
      {h:'Which cream, and for how long', src:'The sources on each step, read 27 Dec 2026', items:[
        'First choice in an adult: permethrin 5%, with benzyl benzoate 25% as the alternative (MOH 2015, p8; Paediatric Protocols 2025); both, side by side (Hospital Kuala Penyu, 2023); permethrin (WikEM, RCEM). The NAG prints its own choice (A14, 8.1), by link',
        'Ages 12 to 17: MOH 2015 has a row for under 12 and one for adults, and none between (p8)',
        'Permethrin stays on: 8 to 12 hours (MOH 2015, pp 6 and 8; WikEM\'s Scabies page), 8 (the patient directions in MOH 2015, p15), 8 to 14 (Hospital USM; WikEM\'s Permethrin page) or overnight (RCEM)',
        'A second permethrin: always, a week later (MOH 2015, p8; RCEM), or at 1 to 2 weeks if the effect is incomplete (WikEM)',
        'Benzyl benzoate runs for 3 days (MOH 2015, p8) or 2 to 3 days (p6; Hospital Kuala Penyu). A repeat after 7 days is in the patient directions only (p15). Hospital USM: two nights running, and the same again after 7 days',
        'Benzyl benzoate in HIV or the immunocompromised: a third application may be needed (Hospital Kuala Penyu)',
        'Benzyl benzoate above the neck in an at-risk patient: the MOH 2015 directions, written for both creams, allow it (p15); Hospital Kuala Penyu and Hospital USM keep it off the head and face',
        'Benzyl benzoate in a child: 12.5%, not under 2 years (MOH 2015, pp 6 and 8), or the 25% with an equal amount of water at 2 to 12 years (Hospital USM, from an Irish product leaflet). MOH 2015 says not to dilute (p12)',
        'The face at 2 to 12 years: MOH 2015 names it only under 2 (p8); WikEM treats head to toe from 2 months. The NAG prints its own line (B11, 8), by link',
        'Under 2 months: sulphur 6% (MOH 2015, p8; Paediatric Protocols 2025) or crotamiton 10% (Hospital Kuala Penyu), though MOH 2015 says to avoid heavy and long use of it in infants (p7)',
        'WikEM gives permethrin from 2 months, and adds that it is also recommended for newborns']},
      {h:'Infection, itch and spread', src:'The sources on each step, read 27 Dec 2026', items:[
        'Infected skin: together (Paediatric Protocols 2025); together, or 48 hours apart so that raw skin can part heal (MOH 2015, p9); the infection first, as most scabies creams irritate (Hospital Kuala Penyu, 2023). As MOH 2015 prints it, the antibiotic is what waits: under Still to confirm',
        'Itch after treatment: 1 to 2 weeks (MOH 2015, p9), up to 3 weeks (Paediatric Protocols 2025), up to 2 to 4 weeks (Hospital USM), weeks (WikEM)',
        'Linen: over 50 °C, or a bag for 72 hours (MOH 2015, p10); 60 °C, for the last 4 days (Hospital Kuala Penyu); a bag for 2 weeks (WikEM)',
        'Contact precautions: until 24 hours after effective treatment starts (WikEM, from a CDC table of 2007, with no line for crusted scabies). The MOH infection control policy (3rd edition, 2018, printed 2019) does not mention scabies',
        'Notification: scabies is not named on the MOH form (Rev/2026) or in Part I of the First Schedule of Act 342 as replaced by P.U.(A) 392 (gazetted 18 Dec 2024). The Kuala Langat District Health Office, Selangor, asks for it within 24 hours by its own form']}]},
    {l:'Sources', notes:[
      {h:'Malaysian sources', src:'Read 27 Dec 2026', items:[
        'MOH, Guideline for Management of Scabies in Adults and Children (February 2015), with its page numbers. It prints no reuse terms, so it is in the guide\'s own words. It was read from a copy: the Ministry\'s own address refuses automated requests. Its pages 14 and 15 are directions for patients, in Malay and English',
        'MOH, Paediatric Protocols for Malaysian Hospitals, 5th edition (2025): cited by title and year only',
        'National Antimicrobial Guideline 2024 (MOH): A14 (8.1 scabies; 2.1 and 2.2 impetigo) and B11 (8 scabies; 4 impetigo), by link only; nothing is copied',
        'The Emergency Pharmacy\'s own list, HKL (14 Apr 2025), with each category letter from the MOH formulary',
        'Hospital Kuala Penyu, Pharmacy Bulletin 4/2023; Hospital USM, drug information bulletin (October 2023) and its patient leaflets; the MOH school health guideline (undated), p45; the MOH infection control policy, 3rd edition (2018, printed 2019), p71',
        'On notification: the MOH form (Rev/2026); P.U.(A) 392 (gazetted 18 Dec 2024); the notification page of the Kuala Langat District Health Office, Selangor (updated 23 Dec 2026)'],
        refs:[['MOH, Guideline for Management of Scabies in Adults and Children (2015)','https://www.moh.gov.my/images/04-penerbitan/penerbitan-klinikal/pengurusan-kesihatan-dan-kawalan-penyakit/Guideline_For_Management_Of_Scabies_In_Adults_And_Children.pdf'],
          ['MOH, Paediatric Protocols for Malaysian Hospitals, 5th edition (2025)','https://mpaeds.my/paediatric-protocols-for-malaysian-hospital-5th-edition/'],
          ['National Antimicrobial Guideline, A14: skin and soft tissue infections',SC_NAG_A],
          ['National Antimicrobial Guideline, B11: skin and soft tissue infections, children',SC_NAG_C],
          ['Hospital USM, drug information bulletin (Oct 2023)','https://pharmacy.kk.usm.my/images/Publication_Penerbitan/Edaran%20Maklumat%20Ubat/2023/Edaran%20maklumat%20ubat%20oktober%20new.pdf'],
          ['Hospital USM, benzyl benzoate leaflet (Malay)','https://pharmacy.kk.usm.my/images/mum/Sediaan%20dermatologikal/BENZYL_BENZOATE.pdf']]},
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read 27 Dec 2026', items:[
        'WikEM: Scabies; Isolation precautions. wikem.org, CC BY-SA 4.0',
        'RCEMLearning (Royal College of Emergency Medicine): Bites and Infestations. rcemlearning.co.uk, CC BY-NC 3.0 UK',
        'Each in the guide\'s own words, credited; none endorses this guide'],
        refs:[['WikEM, Scabies','https://wikem.org/wiki/Scabies'],['WikEM, Isolation precautions','https://wikem.org/wiki/Isolation_precautions'],['RCEMLearning, Bites and Infestations','https://www.rcemlearning.co.uk/foamed/bites-and-infestations/']]}]}],
  notesFoot:'The MOH scabies guideline (2015) leads, then the open educational sources, in the guide\'s own words. Where they differ, each is given with its source; the department\'s choice is under Still to confirm. Not a department protocol; antibiotics by the National Antimicrobial Guideline, by link only.',
  see:[['#cellulitis','Cellulitis pathway'],['#urticaria','Urticaria and angioedema'],['#pharmacy','ED pharmacy drug list'],['#children','Children in the ED']]
};
P['scabies'].kinds = {neutral:'What the sources say'};
eduSteps('scabies');
}
{
/* ================= 27 Dec 2026: hand, foot and mouth disease (draft entry, from sources/edu/hfmd.md) =================
   Malaysian documents lead: the national case definitions of 2026 (the definition, and 24 hours), the national HFMD guideline of 2007, and one
   state's protocol (Sarawak, 2 Aug 2018), the only admitted source that prints danger signs with numbers. WikEM, RCEMLearning and St Emlyn's add the
   look-alikes and the mouth. In the guide's own words; every line rests on a numbered row of the notes.
   The first screen is Sarawak's list; only its last box adds the national list's heart signs, marked. No admitted source says which signs need
   resuscitation, so the admit outcome says that and points to PEWS+. The department's choices are under Still to confirm.
   HF_OK and HF_NUM belong to engine.js (hands-free): do not use those names here. */
const HF_READ = '27 Dec 2026';
const HF_SRC = t => 'Source: ' + t + '. In the guide\'s own words; read ' + HF_READ + '.';
const HF_CD = 'MOH Case Definitions, 4th edition (2026)', HF_07 = 'MOH HFMD Guidelines (2007)', HF_NUR = 'MOH nursery guideline (Jul 2007)', HF_IPC = 'MOH infection control policy, 3rd edition (2018, printed 2019)';
const HF_SW = 'Sarawak protocol for HFMD and herpangina (2 Aug 2018)', HF_PP = 'Paediatric Protocols, 5th edition (2025)', HF_MYH = 'MyHEALTH', HF_KIT = 'MOH InfoSihat HFMD kit (2019)';
const HF_HKV = 'HKKV2 minutes, 27 Nov 2026 (7.3 i)', HF_MEMO = 'memo HKL/JK/98/188/3/(4)23 (3 Mar 2023)';
const HF_W1 = 'WikEM, Hand-foot-and-mouth disease', HF_R1 = 'RCEMLearning, Rashes: PEM Induction', HF_S1 = 'St Emlyn\'s, Lidocaine for paediatric mouth ulcers';
const HF_NAGB = ['https://sites.google.com/moh.gov.my/nag/contents/section-b-paediatrics', 'NAG 2024, Section B: paediatrics (antibiotics and antivirals)'];
const HF_FORM = ['#gz-rules--notif', 'Notifiable disease: the form and its route'];

P['hfmd'] = {
  title:'Hand, foot and mouth disease', grp:'cpg', own:true, isnew:true,
  src:'MOH (2026 and 2007), Sarawak State Health Department (2018), WikEM, RCEMLearning and St Emlyn\'s, in the guide\'s own words',
  lead:'A child with blisters on the hands or feet or in the mouth: who must not go home, what else it could be, notifying within 24 hours, and what to tell the parents. Malaysian documents lead. No HKL protocol for it was found.',
  kw:'hfmd hmfd herpangina coxsackie coxsackievirus enterovirus ev71 ev-a71 eva71 terkejut-terkejut taska tadika nursery papulovesicular',
  start:'danger',
  nodes:{
    danger:{check:'any', q:'Any danger sign?', calc:'pews', calcT:'Score PEWS+ for the zone',
      hint:'Any one means admit. One state\'s list (Sarawak, 2018), except where marked. The national list (MOH 2007) counts a fever only if it lasts, such as over 38°C for more than 48 hours. The department\'s choice is under Still to confirm. Age under 12 months is asked next.',
      items:[
        'Fever of 38.5°C or more, or for 48 hours or longer',
        'Vomited 2 or more times in the past 12 hours',
        'Startles (myoclonic jerks), asleep or awake: new, or more often or stronger than before',
        'Feeding less (Sarawak\'s flow chart: with less urine), passing less or concentrated urine, or dehydrated',
        'Looks ill, less active than usual, drowsy, lethargic, irritable or restless',
        'A fit in this illness, limb weakness, tremor, jitteriness, ataxia, nystagmus, neck stiffness or Kernig\'s sign',
        'Inappropriate tachycardia: over 160 a minute (12 months or under), over 140 (1 to 3 years) or over 120 (3 years and over)',
        'Breathing hard or irregularly, or over 60 a minute (under 2 months), over 50 (2 to 12 months) or over 40 (1 to 5 years; none printed above 5)',
        'Capillary refill over 2 seconds, mottled skin, weak distal pulses or cold clammy limbs. National list: suspected myocarditis, such as low blood pressure, murmur, gallop or abnormal rhythm'],
      pl:[['#children--pews', 'PEWS+: the chart and its zones'], ['#calc-pvit', 'Normal values by age']],
      opts:[['Yes, one or more', 'adm'], ['None of these', 'is']]},

    adm:{end:'admit', title:'A danger sign: admit, stabilise, refer to Paediatrics', items:[
        'Refer at once. Until transfer, watch vital signs, blood pressure, breathing and the nervous system closely: every 30 minutes if the child looks ill (Sarawak 2018, pp 4 to 6)',
        'None of these sources says which signs need the resuscitation area: score PEWS+ for the zone, and speak to its team leader',
        'Enterovirus 71 can bring meningitis, encephalitis and pulmonary oedema (Case Definitions 2026, p38). None of these sources gives a fluid plan for that: ask Paediatrics early',
        'Keep the child apart: gown, gloves, surgical mask; an N95 to nebulise or intubate; a face shield or eye protection where splashes are likely (MOH infection control policy, 2018, p74, for enterovirus)',
        'Notify within 24 hours of diagnosis, a suspected case too (Case Definitions 2026, p38)',
        'Recent or sudden floppy weakness under 15 years is also suspected acute flaccid paralysis: notify it too, within 24 hours (Paediatric Protocols 2025, p293) or 7 days (Case Definitions 2026, p6)'],
      links:[['#gz-rules--uphow', 'Uptriage: who to tell'], ['#children--pat', 'Where to send a child'], ['#calc-pews', 'PEWS+ score'], ['#calc-pdehy', 'Dehydration check'], HF_FORM],
      gap:HF_SRC(HF_SW + '; ' + HF_CD + '; ' + HF_IPC + '; ' + HF_PP)},

    is:{q:'Is it hand, foot and mouth disease?',
      hint:'National definition, any age: papules and blisters on the palms and soles, with fever now or recently, with or without mouth or tongue ulcers (Case Definitions 2026, p38).',
      info:[
        'First: does the rash not blanch, does skin come off when touched, or could it be an injury (RCEM, WikEM)? If so, answer No, whatever the hands and feet show',
        'Red papules turning to grey, soft blisters (vesicles), mostly along the sides of the fingers, on the instep and on the toes (WikEM; MOH 2007, pp 4, 5)',
        'Look under the nappy too and, in younger children, at the buttocks, knees and elbows (MOH leaflet 2008; Sarawak 2018, p8)',
        'The picture may be incomplete: early, only the rash, or only ulcers (Sarawak 2018, pp 2, 10). Still suspect it? Answer Yes: Act 342, amended in 2025, wants notice on suspicion',
        'Herpangina: painful ulcers at the back of the mouth, none on the hands or feet (WikEM). The same danger signs apply (Sarawak 2018, p5)',
        'An adult: notify too (Case Definitions 2026, p38); they keep away from children (MOH 2022). No source here lists their danger signs: if unwell, ask the EP. "Home" is written for a child'],
      opts:[['Yes, or herpangina: 1 year or older', 'notify'], ['Yes, or herpangina: under 1 year', 'inf'], ['No, or not sure', 'mim']]},

    inf:{end:'refer', title:'Under 1 year: refer on age alone (Sarawak)', items:[
        'Blisters in the first weeks of life: think of neonatal herpes and call Paediatrics at once. It needs aciclovir by injection; skin blisters alone often progress within 7 to 10 days untreated (RCEM)',
        'Raw, peeling skin on the hands, groin or armpits of a sleepy young baby: think of staphylococcal scalded skin. Admit for antibiotics by injection (RCEM)',
        'Sarawak counts age under 12 months as a warning sign by itself: refer at once (2018, p5) and admit (p6). Its flow chart (p16) and the national list (MOH 2007) give no age',
        'At HKL a stable infant under 1 year can be redirected to PED HTA, never to a KK or UCC (HKKV2 minutes, 27 Nov 2026, 7.3 i; the guide owner, 15 Dec 2026)',
        'Whether an infant with HFMD goes there, or to the ETD isolation room, is under Still to confirm: ask the EP',
        'Keep the baby apart: gown, gloves, surgical mask (MOH infection control policy, 2018, for enterovirus). Notify HFMD within 24 hours of diagnosis (Case Definitions 2026, p38)'],
      links:[['#children--ped', 'PED HTA'], HF_FORM, ['#calc-pvit', 'Normal values by age'], ['#calc-pdehy', 'Dehydration check']],
      gap:HF_SRC(HF_SW + '; ' + HF_07 + '; ' + HF_HKV + '; ' + HF_CD + '; ' + HF_IPC + '; ' + HF_R1)},

    mim:{end:'neutral', title:'Not sure, or not HFMD: think of these', items:[
        'Admit if a more serious disease cannot be ruled out (MOH 2007, p7). Never miss a rash that does not blanch, or possible non-accidental injury (RCEM)',
        'Stevens-Johnson syndrome: mucous membranes can be badly affected; there may be target lesions, and skin may come off when touched. Admit to a burn unit or ICU (WikEM)',
        'Isolate first: measles (about 3 days of fever, cough and red eyes, then the rash) or mpox (swollen glands, travel or contact) (WikEM, RCEM, St Emlyn\'s)',
        'Herpes: lip and gum sores with fever, where aciclovir helps (WikEM, St Emlyn\'s). Blisters in the first weeks of life may be neonatal herpes, which needs it by injection (RCEM): refer',
        'Kawasaki disease: consider it after 5 days of fever, even with fewer than four other signs, or signs now gone. Blisters or ulcers point away from it. Admit if suspected (RCEM, WikEM)',
        'Chickenpox: itchy, palms and soles usually spared (WikEM); keep it apart too, as it spreads through the air (MOH infection control policy, 2018, p75). Scabies: itch worse at night, close contacts itch (WikEM)'],
      links:[['#calc-psepsis', 'Child: sepsis check'], ['#red-flags--hamen', 'Possible meningitis: do not wait (adult antibiotic link)'], ['#oscc--child', 'Suspected child abuse'], ['#infection-alerts--measles', 'Suspected measles'], ['#infection-alerts--mpox', 'Unexplained rash: mpox'], ['#scabies--dx', 'Is it scabies?'], ['#calc-kawa', 'Kawasaki criteria'], ['#children--pat', 'Where to send a child'], HF_NAGB],
      gap:HF_SRC('WikEM, Stevens-Johnson syndrome, Measles, Monkeypox, Herpes gingivostomatitis, Kawasaki disease, Varicella and Scabies; ' + HF_R1 + ', Measles and Kawasaki Disease; ' + HF_S1 + ' and Monkeypox; ' + HF_07 + '; ' + HF_IPC)},

    notify:{step:'Keep the child apart, and notify within 24 hours', items:[
        'Separate from other patients; wash hands after every contact (MOH 2007, p7). Sarawak: soap and water, since 75% alcohol rub does not kill EV71 (2018, p14)',
        'Gown, gloves, surgical mask, and a single room, or at least 3 feet from others: the MOH infection control policy (2018) lists enterovirus, not HFMD by name',
        'Notify HFMD within 24 hours of diagnosis, a suspected case too. No laboratory test is needed; samples are for sentinel sites and outbreaks (Case Definitions 2026, p38)',
        'Herpangina alone is not on the national list or form; Sarawak (2018) and the Kuala Langat health office (Dec 2026) ask for it. HKL\'s rule is under Still to confirm',
        'HKL\'s way: the form with the identity card number, your signature and name stamp; take it to the Shift Supervisor\'s room yourself and enter it in the record book (memo (4)23)',
        'Ask for the address of the nursery or school and the day it started: the form wants both (Rev/2026)'],
      pl:[HF_FORM],
      gap:HF_SRC('Case Definitions 2026, HFMD Guidelines 2007 and infection control policy 2018 (MOH); Sarawak 2018; notification form Rev/2026; memo (4)23'), next:'home'},

    home:{end:'discharge', title:'Home: drinks, paracetamol, and when to come back', items:[
        'Home if the child is well, active and drinking, a worse disease is ruled out, and the parents can cope, have support and return fast. If not, admit (MOH 2007, p7; Sarawak 2018, p3)',
        'Cold or soft food and drinks, regularly; hot ones hurt more (Sarawak 2018, p9). Lignocaine in the mouth: never in an infant; in older children evidence suggests no better than placebo (WikEM, St Emlyn\'s)',
        'Paracetamol by weight for the discomfort of a fever, not round the clock (Sarawak 2018, p8); the ED list has the syrup. No antibiotic: it does not work; no aspirin under 12 (MyHEALTH)',
        'Arrange close follow-up to see that the child is drinking enough (WikEM, Coxsackie virus). Sarawak phones or visits, with a sheet for days 1 to 5 (2018, pp 3, 15)',
        'Nursery or school, sources disagree: at least 10 days from the first symptoms and a doctor\'s clearance (MOH 2007), until well (MOH nursery guideline 2007), 14 days (Sarawak 2018). HKL\'s rule: Still to confirm',
        'Nervous system trouble tends to start 2 to 5 days after the first lesion or fever (one Taiwan review, in MOH 2007, p8): stress the come-back signs'],
      links:[['#calc-ppcm', 'Paracetamol by weight, in ml'], ['#calc-pdehy', 'Dehydration check'], ['#pharmacy', 'ED pharmacy list']],
      gap:HF_SRC(HF_07 + '; ' + HF_SW + '; ' + HF_NUR + '; ' + HF_MYH + '; ' + HF_W1 + ' and Coxsackie virus; ' + HF_S1)}
  },
  advice:[
    'Nearly everyone gets better without medical treatment in 7 to 10 days. It is a virus, so antibiotics do not help.',
    'Give drinks at regular times through the day. Cold drinks, milk, yogurt, jelly and ice cream are easier on a sore mouth than hot or solid food.',
    'Paracetamol can ease the discomfort of a fever, but do not give it round the clock. Do not give aspirin to a child under 12.',
    'Take your child\'s temperature every 4 hours, write it down, and show the record to the doctor if you come back.',
    'Wash your hands with soap and water after the toilet, a nappy change or touching a blister. Wash toys, cups and spoons with soap and water or a chlorine mixture; rinse and dry them.',
    'Keep your child at home, away from nursery, school and other children, with a towel, spoon and cup that no one else uses. Tell the nursery or school, and ask the doctor when your child may go back.',
    'Come back at once if the fever reaches 38.5°C or lasts 48 hours, or your child vomits twice in 12 hours, breathes fast, drinks less, or passes little or dark urine (nappies not wet).',
    'Come back at once if your child has sudden jerks or startles that are new or getting worse, has a fit or weakness, or is drowsy, irritable or less active than usual.'],
  notes:[
    {l:'Parents\' questions', notes:[
      {h:'When may the child go back to nursery or school?', src:'The sources disagree and no newer national rule was found; the department\'s choice is under Still to confirm', table:{head:['Source', 'Keep the child away'], rows:[
        ['MOH HFMD guideline, 2007 (pp 17, 18)', 'At least 10 days after the first symptoms, and until a registered doctor certifies the child free from infection'],
        ['The same, for a primary school (p19)', 'At least 10 days; it prints no start and no certificate'],
        ['MOH nursery guideline, Jul 2007 (pp 14, 23)', 'Until well; no number of days'],
        ['Sarawak, 2018 (p6)', 'Strictly at home until the fever and rash settle'],
        ['Sarawak, 2018, its sheet for parents (p17)', '14 days'],
        ['The Ministry\'s public material, 2016 to 2022', 'Away from nursery, school and public places; no number of days']]}},
      {h:'Leave for a parent', src:'MyPPSM Ceraian SR.5.4.4, Public Service Department, 4 Mar 2022', items:[
        'A federal public officer whose child is under 18 (under 21 if still studying) gets up to 5 days for each case, or the length of the doctor\'s certificate if that is shorter; rest days and public holidays count',
        'Any age, for a child with a permanent disability from before 21 who cannot support themselves (para 9b)',
        'A government or private medical officer may write the certificate; HFMD is first on its list of diseases',
        'It does not cover private employers (Sarawak 2018, p14)']},
      {h:'The mother is pregnant', src:'Sarawak 2018, p12: the only lines found', items:[
        'Her risk of catching it is the same as any other adult\'s; as of 2018, no study had shown an effect on the baby in the womb',
        'An infection around the last week of pregnancy and the birth can pass to the newborn',
        'None of these sources says what to do for a pregnant woman who has been exposed']},
      {h:'Cleaning', src:'Four Ministry and state documents, 2007 to 2019; none says how strong the bottle must be', table:{head:['What', 'How', 'Source'], rows:[
        ['Toys and eating utensils', 'Disinfectant mixed by its label: soak 5 minutes, rinse, dry', 'MOH kit 2019, p19'],
        ['Toys, clothes and crockery', 'Bleach (Sarawak: a disinfectant) 0.01%: 1 part to 500 parts of water', 'MOH nursery guideline 2007, p27; Sarawak 2018, p14'],
        ['Toys', 'Bleach 0.5%, fifty times stronger', 'MOH HFMD guideline 2007, pp 17, 19'],
        ['Floors and surfaces', 'Bleach (Sarawak: a disinfectant) 0.05%: 1 part to 99 parts of water', 'MOH nursery guideline 2007, p27; Sarawak 2018, p14'],
        ['Toilets', 'Bleach (Sarawak: a disinfectant) 0.05%, or 0.01%', 'Sarawak 2018, p14; MOH nursery guideline 2007, p27']]}, items:[
        'Disinfectant or bleach: do not store the mixture or add anything else to it (MOH nursery guideline 2007, p27, of bleach); rinse with clean water and dry (Sarawak 2018, p14)']},
      {h:'Will the nursery close?', src:'Act 342, s.18(1); MOH HFMD guideline 2007, p17; national procedure on closing premises, Feb 2024', items:[
        'An authorised officer decides, not the treating doctor',
        'Printed figures: 10 days from the day the last case fell ill, when there are 2 or more (2007); not less than 3 days for any closure, whatever the disease (national procedure, 2024)']}]},
    {l:'What else it could be', notes:[
      {h:'Look-alikes', src:'WikEM, RCEMLearning, St Emlyn\'s and two MOH guidelines of 2007, read ' + HF_READ, table:{head:['Disease', 'What points to it'], rows:[
        ['Herpangina', 'Sudden high fever and sore throat; small painful ulcers on the soft palate and the back of the throat; nothing on the hands or feet (WikEM)'],
        ['Herpetic gingivostomatitis', 'Sores on the lips, gums and tongue, with fever and swollen neck glands (WikEM). HFMD confined to the mouth can hardly be told from it (MOH 2007, p5)'],
        ['Chickenpox', 'Itchy; starts on the trunk or scalp; lesions at different stages together (WikEM). Palms and soles spared (WikEM) or rarely involved (MOH nursery guideline, p20)'],
        ['Measles', 'About 3 days of high fever, cough, runny nose and red eyes, then a rash from the face or behind the ears downwards; Koplik\'s spots early (WikEM, RCEM)'],
        ['Mpox', 'Typically starts on the face; reaches the palms and soles in 75% and the mouth in 70%; swollen glands; travel or contact (WikEM, St Emlyn\'s)'],
        ['Stevens-Johnson syndrome', 'Mucous membranes can be badly affected; there may be target lesions, and skin may come off when touched (WikEM)'],
        ['Kawasaki disease', '5 days or more of fever, with four other signs, swollen hands and feet among them, or fewer in the incomplete form; blisters or ulcers point away from it (WikEM, RCEM)'],
        ['Staphylococcal scalded skin', 'Peeling, raw skin on the hands, groin and armpits, with swollen glands, in a sleepy young baby who does not wake for feeds (RCEM)'],
        ['Scabies', 'Itch worse at night; close contacts itch; in infants, nodules and small blisters in the armpits and nappy area (WikEM)'],
        ['Neonatal herpes', 'Usually weeks 1 to 2, may be later: skin blisters in about 55%, with lethargy, floppiness, unstable temperature, breathing trouble or fits. Ask about cold sores in the family, even weeks ago (RCEM)']]}}]},
    {l:'Where the sources differ', notes:[
      {h:'Danger signs', src:'Sarawak 2018; MOH HFMD guideline 2007', items:[
        'Sarawak wrote its list for clinics and for district hospitals without a paediatrician. No list from HKL or the Kuala Lumpur health office was found',
        'Fever: 38.5°C or more, or 48 hours or longer (Sarawak, p5); above 38.5°C on its sheet for parents (p17); persistent, such as above 38°C, for more than 48 hours (MOH 2007, p7)',
        'Vomiting: 2 or more times within 12 hours (Sarawak, p5); no number in the national statement for parents (MOH 2007, p9)',
        'Under 12 months: a reason to refer by itself on Sarawak\'s p5, but not in its flow chart (p16), its sheet for parents (p17) or the national list',
        'Feeding less: a sign by itself on Sarawak\'s p5, but only with less urine in its flow chart (p16). The same protocol says most children with HFMD eat poorly because the mouth hurts (p8)',
        'Heart rate at exactly 3 years: Sarawak\'s p5 prints both over 140 and over 120; its flow chart (p16) prints over 120 for above 3 years',
        'Lives far away, or no transport: Sarawak admits even a well child to observe for 24 hours or longer (pp 3, 6); the national list asks whether the parents can cope and have support',
        'A worried parent or carer: a reason to refer by itself in Sarawak (p5, D)']},
      {h:'The definition, and notifying', src:'Case Definitions 2017 and 2026; Act 342 as amended in 2025; Sarawak 2018; a district health office\'s page, Dec 2026', items:[
        'Definition: any age, with fever, the ulcers optional (2026, p38); 10 years or below, with ulcers and rash, the fever optional (2017, p31, now replaced)',
        'Rash and ulcers with no fever met the 2017 definition and does not clearly meet the 2026 one. Since 1 May 2025 the Act also covers a doctor who only suspects a notifiable disease',
        'Herpangina: notify within 24 hours (Sarawak; the Kuala Langat health office); not in the Act\'s schedule, the 2026 definitions or the 2026 form',
        'How: HKL\'s paper form (memo (4)23, 2023); e-Notifikasi (Sarawak; Kuala Langat); by telephone within 24 hours, then the form (MOH 2007, p11). The 2026 form does not say how to send it']},
      {h:'Hands, and pain relief', src:'Sarawak 2018; MOH kit 2019; MOH infection control policy 2018; WikEM; the ED pharmacy list, 14 Apr 2025', items:[
        'Hands: soap and water, because 75% alcohol rub does not kill EV71 (Sarawak, p14); the Ministry\'s kit, for indoor playgrounds, also accepts sanitiser (p17); the infection control policy does not settle it for HFMD',
        'Pain: the Malaysian sources name only paracetamol; WikEM suggests an anti-inflammatory and cool liquids, with no drug or dose',
        'On the ED list: paracetamol syrup 250 mg in 5 ml and 250 mg suppositories, oral rehydration salt, and lignocaine only as a 2% jelly. No ibuprofen, and no anti-inflammatory liquid for a child']},
      {h:'What these sources do not cover', src:'Read ' + HF_READ, items:[
        'Which signs need the resuscitation area, which blood tests to send, and a plan for fluids, inotropes or immunoglobulin in severe disease',
        'How long to watch a child whose danger sign settles; danger signs in an older child or an adult; a child with a weak immune system; staff who catch it']}]},
    {l:'Sources', notes:[
      {h:'Malaysian sources', src:'Read ' + HF_READ, items:[
        'National and current: the case definitions of 2026 and the notification form Rev/2026; Act 342 as amended from 1 May 2025',
        'National and old: the HFMD guideline of 2007, still cited by the 2026 definitions; the nursery guideline of July 2007. No newer edition of either was found',
        'One state: Sarawak\'s protocol of 2 Aug 2018. No newer edition was found',
        'The department\'s: memo (4)23 of 3 Mar 2023 and the HKKV2 minutes of 27 Nov 2026, as this guide already gives them',
        'Not linked: the Kuala Langat health office\'s notification page (23 Dec 2026) and the national procedure on closing premises (15 Feb 2024)'],
        refs:[['MOH, Case Definitions for Infectious Diseases in Malaysia, 4th edition, 2026', 'https://drive.google.com/file/d/1mrqcK6_onoRf6xxellzovkivRHKfh2Km/view'], ['MOH, Hand Foot and Mouth Disease (HFMD) Guidelines, 2007', 'https://jknjohor.moh.gov.my/jknj/wp-content/uploads/2024/06/Guidelines-HFMD-2007.pdf'],
          ['Sarawak State Health Department, Protocol for HFMD and Herpangina, 2 Aug 2018', 'https://mpaeds.my/wp-content/uploads/2018/08/HFMD-Protocol-for-KK-District-Hosp-02082018-1.pdf'], ['MOH, guideline for nurseries and preschools, Jul 2007 (Malay)', 'https://jknjohor.moh.gov.my/jknj/wp-content/uploads/2024/11/GARISPANDUAN-PENGENDALIAN-KANAK-KANAK-DI-TASKA-DAN-PRA-SEKOLAH.pdf'],
          ['MOH, Policies and Procedures on Infection Prevention and Control, 3rd edition, 2018 (printed 2019)', 'https://jknkedah.moh.gov.my/hkulim/images/jabatan/Policies__Procedures_on_Infection_Prevention_and_Control_Edisi_Ketiga_2019.pdf'], ['MOH, notification form, Rev/2026', 'https://drive.google.com/file/d/1tjloqQnLECHqIYiTRhd4AFhCt2SJTVWK/view'],
          ['Act 342 (text of 1 Jul 2020)', 'https://lom.agc.gov.my/ilims/upload/portal/akta/outputaktap/1687632_BI/Act%20342%20-%20Draf%20Bersih.pdf'], ['Akta A1742, the 2025 amendment (Malay)', 'https://mma.org.my/web/wp-content/uploads/A1742-BM-AKTA-PENCEGAHAN-DAN-PENGAWALAN-PENYAKIT-BERJANGKIT-PINDAAN-2025.pdf'],
          ['MOH InfoSihat, its HFMD page: pictures and statements of 2016 to 2022 (Malay)', 'https://infosihat.moh.gov.my/isu-semasa/156-penyakit-tangan-kaki-dan-mulut-hfmd.html'], ['MOH InfoSihat, HFMD kit, 2019 (Malay)', 'https://infosihat.moh.gov.my/images/media_sihat/garis_panduan/pdf/HFMD%20New%20edit%204-12-2019%20co%201.pdf'], ['MOH InfoSihat, leaflet for parents, 2008', 'https://infosihat.moh.gov.my/images/media_sihat/risalah/pdf/03_Ris_HFMD_BI.pdf'],
          ['MyHEALTH text on HFMD (Malay)', 'https://drive.google.com/file/d/1qrFeW4cpKpFW-2cVhrTRCL1BsDI7N8JE/view'], ['MOH, Paediatric Protocols for Malaysian Hospitals, 5th edition, 2025', 'https://mpaeds.my/paediatric-protocols-for-malaysian-hospital-5th-edition/'], ['MyPPSM Ceraian SR.5.4.4, 4 Mar 2022 (Malay)', 'https://drive.google.com/file/d/1vgT8uRAE3ZScBp8qpAMnxUfBMvTf9txD/view']]},
      {h:'Teaching sites (admitted 26 Nov 2026, facts only)', src:'Read ' + HF_READ, items:[
        'WikEM: wikem.org, CC BY-SA 4.0. RCEMLearning (Royal College of Emergency Medicine): rcemlearning.co.uk, CC BY-NC 3.0 UK. St Emlyn\'s: stemlynsblog.org, CC BY-NC-SA 4.0',
        'Each in the guide\'s own words, credited to its source; none endorses this guide. LITFL\'s page could not be read'],
        refs:[['WikEM, Hand-foot-and-mouth disease', 'https://wikem.org/wiki/Hand-foot-and-mouth_disease'], ['WikEM, Coxsackie virus', 'https://wikem.org/wiki/Coxsackie_virus'], ['WikEM, Herpangina', 'https://wikem.org/wiki/Herpangina'], ['WikEM, Herpes gingivostomatitis', 'https://wikem.org/wiki/Herpes_gingivostomatitis'], ['WikEM, Varicella', 'https://wikem.org/wiki/Varicella'], ['WikEM, Measles', 'https://wikem.org/wiki/Measles'],
          ['WikEM, Stevens-Johnson syndrome and toxic epidermal necrolysis', 'https://wikem.org/wiki/Stevens-Johnson_syndrome_and_toxic_epidermal_necrolysis'], ['WikEM, Kawasaki disease', 'https://wikem.org/wiki/Kawasaki_disease'], ['WikEM, Monkeypox', 'https://wikem.org/wiki/Monkeypox'], ['WikEM, Scabies', 'https://wikem.org/wiki/Scabies'],
          ['RCEMLearning, Rashes: PEM Induction', 'https://www.rcemlearning.co.uk/modules/rashes-pem-induction/'], ['RCEMLearning, Kawasaki Disease', 'https://www.rcemlearning.co.uk/reference/kawasaki-disease/'], ['RCEMLearning FOAMed, Measles', 'https://www.rcemlearning.co.uk/foamed/measles/'],
          ['St Emlyn\'s, Lidocaine for paediatric mouth ulcers', 'https://www.stemlynsblog.org/jc-lidocaine-paediatric-mouth-ulcers-st-emlyns/'], ['St Emlyn\'s, Monkeypox', 'https://www.stemlynsblog.org/monkeypox/']]}]}],
  notesFoot:'Facts from the Ministry\'s and one state\'s documents and from open teaching sites, in the guide\'s own words, each credited on its line. Where they differ, each is given with its source, and the department\'s choice is under Still to confirm. Not a department protocol; antivirals by the National Antimicrobial Guideline, by link only.',
  see:[['#children', 'Children in the ED'], ['#paeds-scores', 'Children: scores, signs and doses'], ['#infection-alerts', 'Infection alerts'], ['#gz-rules--notif', 'Notifiable disease: the form']]
};
P['hfmd'].kinds = {neutral:'What the sources say'};
eduSteps('hfmd');
}
{
/* ---------- Facial weakness: Bell's palsy or not (sources/edu/bells.md, read 27 Dec 2026) ----------
   Draft entry, 27 Dec 2026, in the guide's own words, adults first. No Malaysian guideline on Bell's palsy was found, so RCEMLearning, WikEM and
   LITFL (admitted 26 Nov 2026, facts only) carry it. The Malaysian stroke CPG (2020) leads on the stroke; one hospital's pharmacy bulletin
   (Kuantan, 2020) and MyHEALTH are named as what they are. Which row of the notes stands behind each line, what was left out and why:
   "Entry: decisions" at the end of bells.md.
   Keep, when editing:
   - A weak forehead never clears a stroke: one in the pons weakens it too. The first hint, the second answer and the stroke outcome say so.
   - "Sudden" is not on the first list: Bell's palsy is abrupt as well, so the tick would send every patient down the stroke route.
   - WikEM's dose is for prednisone, which the ED does not stock. It is not turned into a prednisolone dose.
   - Antivirals: each source's position only, never a regimen. The National Antimicrobial Guideline has no section to link.
   - "facial droop", "face drooping", "muka herot", "mulut herot" and "weak one side" are left out of kw, so that they still open the stroke pathway. */
const BL_SRC = t => 'Source: ' + t + '. In the guide\'s own words; read 27 Dec 2026.';
const BL_R1 = 'RCEMLearning, Facial Palsy', BL_R2 = 'RCEMLearning, Bell\'s Palsy in Children', BL_R3 = 'RCEMLearning, The Droopy Dribbler', BL_R4 = 'RCEMLearning, Guillain-Barre Syndrome';
const BL_R5 = 'RCEMLearning, Medical Assessment of the Pregnant Patient', BL_R6 = 'RCEMLearning, Ear Disease', BL_R7 = 'RCEMLearning, Prescribing in Pregnancy';
const BL_W1 = 'WikEM, Bell\'s palsy', BL_W2 = 'WikEM, Facial paralysis', BL_W3 = 'WikEM, Stroke syndromes', BL_W4 = 'WikEM, Mastoiditis', BL_W5 = 'WikEM, Prednisone and Prednisolone', BL_W6 = 'WikEM, Malignant otitis externa';
const BL_L1 = 'LITFL, Bell\'s Palsy', BL_L2 = 'LITFL, Seventh Cranial Nerve Lesions', BL_L3 = 'LITFL, Ramsay Hunt Syndrome (read 22 Dec 2026)';
const BL_ST = 'CPG Management of Ischaemic Stroke, 3rd edition (Malaysian Society of Neurosciences and the Academy of Medicine of Malaysia, 2020)';
const BL_HT = 'HTAA Kuantan, Pharmacy Bulletin 1/2020', BL_MH = 'MyHEALTH', BL_RX = 'ED pharmacy list, HKL (14 Apr 2025)', BL_AK = 'work instruction HKL-JK-AK-07, p5';

P['bells-palsy'] = {
  title:'Facial weakness: Bell\'s palsy or not', grp:'cpg', own:true, isnew:true,
  src:'RCEMLearning, WikEM and LITFL, with the Malaysian stroke CPG (2020), in the guide\'s own words',
  lead:'A new weak face: who must not go home, how to protect the eye, the steroid within 72 hours, follow-up and what to tell the patient. Adults first. No Malaysian guideline on Bell\'s palsy was found, so it rests on open teaching sites; where they differ, each is named.',
  kw:'facial palsy bells belspalsy lmn umn cn7 lagophthalmos brackmann',
  start:'start',
  nodes:{
    start:{check:'any', q:'Any sign that this is not Bell\'s palsy?', hint:'Ask for raised eyebrows, then tightly shut eyes. A weak forehead does not rule out a stroke: some strokes look like a seventh nerve palsy, above all with vascular disease or its risk factors (stroke CPG, p43), and one in the pons weakens the forehead (LITFL). Sudden, or found on waking, fits both. Observations and a glucose for every patient (RCEM).',
      items:[
        'Forehead spared: the eyebrow still rises, or the eye shuts tightly (RCEM)',
        'Any other new deficit: arm, leg, clumsiness, gait, speech, swallowing, numbness on testing, double vision, a sixth or other cranial nerve, vertigo or hearing loss (RCEM, WikEM)',
        'Blisters in or behind the ear, on the neck, tongue, cheek or palate or in the nose, or severe ear pain (RCEM, LITFL)',
        'Ear discharge, or an inflamed canal, eardrum or mastoid (RCEM)',
        'A lump in the parotid or the neck, or only one branch of the nerve weak (RCEM)',
        'A head or face injury, even some days ago, or surgery to the ear or parotid (RCEM, LITFL)',
        'Both sides, or a second episode (RCEM, WikEM); still getting worse after 72 hours (RCEM)',
        'Fever, headache, rash, tick bite, twitching, weight loss or abnormal observations; known cancer, leukaemia or HIV (RCEM, WikEM, LITFL)'],
      pl:[['#stroke-tia','Stroke and TIA: the department\'s pathway']],
      opts:[['One or more: not Bell\'s palsy until proved otherwise','which'],['None of these: likely Bell\'s palsy','eye']]},

    which:{q:'Which one? Take the first that fits', opts:[
      ['Forehead spared, or any other new deficit, whatever the forehead does','stroke'],
      ['Blisters, or severe ear pain','rh'],
      ['Ear disease, a parotid or neck lump, one branch only, an injury or surgery','ent'],
      ['Both sides, a second episode, still getting worse, unwell, a tick bite or twitching, or cancer or HIV','other']]},

    stroke:{end:'admit', title:'Treat as a stroke: out of the Green Zone now', items:[
      'Uptriage: new focal neurological symptoms are not for the Green Zone (AK-07, p5). Speak to the receiving zone\'s team leader.',
      'Suspected stroke: the stroke pathway at once (WikEM). Glucose on arrival. CT brain immediately if thrombolysis or thrombectomy is possible, urgently for every other patient (stroke CPG, p70).',
      'Forehead weak as well? A stroke in the pons can do that (LITFL). Look for vertigo, nystagmus, hearing loss, ataxia, a sixth nerve palsy, or weak or numb limbs on the other side (WikEM).',
      'A subdural haematoma or a tumour can spare the forehead too: scan (RCEM). A tumour in or beside the pons weakens it (LITFL), and a sudden start does not exclude one (RCEM, of children).',
      'Arms and legs weak, with reduced or absent reflexes: think of Guillain-Barre syndrome, and watch the breathing (RCEM).'],
      links:[['#stroke-tia','Stroke and TIA'],['#numbers','Numbers: Code Stroke'],['#gz-rules--uphow','Uptriage: who to tell'],['#zoster--rhs','Blisters or severe ear pain too: Ramsay Hunt'],['#bells-palsy--ent','Ear disease too: ENT']],
      gap:BL_SRC(BL_AK + '; ' + BL_ST + ', p70; ' + BL_W2 + '; ' + BL_W3 + '; ' + BL_L2 + '; ' + BL_R1 + '; ' + BL_R2 + '; ' + BL_R4)},

    rh:{end:'refer', title:'Blisters or severe ear pain: suspect Ramsay Hunt', items:[
      'Older, diabetic or immunosuppressed, with severe ear pain: look in the canal for malignant otitis externa first (RCEM). The facial nerve is often the first nerve it weakens (WikEM). Urgent ENT referral (RCEM).',
      'It needs an antiviral as well as the steroid (WikEM, LITFL): follow the linked steps.',
      'The rash may be only red at first, come after the weakness, or never show (RCEM).',
      'Vertigo or hearing loss often goes with it (RCEM), but also with a stroke in the pons (WikEM): check the eye movements, the limbs and balance.',
      'Severe: WikEM admits, and considers an IV antiviral.',
      'Protect the eye as for Bell\'s palsy (RCEM): see the linked step.'],
      links:[['#zoster--rhs','Ramsay Hunt: signs, then treatment'],['#nosebleed-ent--moe','Malignant otitis externa: the check'],['#bells-palsy--stroke','Anything else weak or unsteady: a stroke'],['#bells-palsy--eye','Protect the eye'],['#zoster--ic','Who can catch it']],
      gap:BL_SRC(BL_R1 + '; ' + BL_R6 + '; ' + BL_W2 + '; ' + BL_W3 + '; ' + BL_W6 + '; ' + BL_L1 + '; ' + BL_L3)},

    ent:{end:'refer', title:'Ear disease, a lump or an injury: ENT', items:[
      'Otitis media, cholesteatoma, malignant otitis externa or an inflamed mastoid: urgent ENT referral (RCEM). WikEM admits mastoiditis.',
      'An older patient with diabetes, kept awake by ear pain: think of malignant otitis externa (RCEM).',
      'Wax can hide the cause: in one Malaysian patient, a tick on the eardrum (case report, 2017).',
      'A parotid or neck lump: parotitis or a tumour (RCEM). Refer, for example to ENT, and one branch only too (RCEM, of children).',
      'An injury: most often a temporal bone fracture. The weakness may come at once, or 4 to 5 days later on average. Imaging, and ENT or neurosurgery (RCEM); CT of the temporal bone (WikEM).',
      'HKL\'s ENT route, and how soon: under Still to confirm.'],
      links:[['#nosebleed-ent--moe','Malignant otitis externa: the check'],['#mild-tbi--ct','Head injury: criteria for an immediate CT brain'],['#gz-rules--uphow','Uptriage: who to tell'],['#referral-rules--howlet','Writing the referral letter']],
      gap:BL_SRC(BL_R1 + '; ' + BL_R2 + '; ' + BL_R6 + '; ' + BL_W2 + '; ' + BL_W4 + '; Malaysian Family Physician 2017;12(3):25')},

    other:{end:'refer', title:'Not typical: the EP now, and look for another cause', items:[
      'Both sides: Guillain-Barre, Lyme disease or sarcoidosis; WikEM admits. Test power and reflexes and watch the breathing: 20 to 30% of Guillain-Barre may go into respiratory failure (RCEM).',
      'A second episode: think of myasthenia gravis or a brainstem lesion (RCEM), a tumour or sarcoidosis (WikEM).',
      'Still worse after 72 hours: not Bell\'s palsy for RCEM, though WikEM puts the worst around 3 weeks and LITFL within 3 weeks. Beyond that, or with twitching, consider a tumour (WikEM).',
      'Fever, headache, rash, weight loss or abnormal observations point to another cause. Systemic upset needs imaging (RCEM).',
      'Known leukaemia: look for relapse in the nervous system (LITFL). A brain or parotid tumour, or skin cancer of the head or face: refer (RCEM, of children).',
      'HIV or Lyme disease suspected: serology (RCEM). No steroid alone if Lyme disease is suspected (WikEM).'],
      links:[['#red-flags--hamen','Fever and headache: possible meningitis'],['#gz-rules--uphow','Uptriage: who to tell'],['#bells-palsy--stroke','Could it be a stroke?']],
      gap:BL_SRC(BL_R1 + '; ' + BL_R2 + '; ' + BL_R4 + '; ' + BL_W1 + '; ' + BL_W2 + '; ' + BL_L1)},

    eye:{step:'Likely Bell\'s palsy: protect the eye first', items:[
      'See whether the lid closes fully. Stain with fluorescein, for an abrasion or a cornea damaged by drying (WikEM). No pad on an abrasion (RCEM).',
      'By day: lubricating drops every hour (RCEM, WikEM), or 1 drop every 1 to 12 hours (LITFL), and protective glasses (WikEM, LITFL).',
      'At night: eye ointment, and the lid taped shut (RCEM, WikEM). Teach it even if the lid closes today, as the weakness may grow (RCEM, of children).',
      'Not on the ED pharmacy list: eye lubricants, pads, tape. No source read uses its eye drops (chloramphenicol, sodium chloride 0.9%) as a lubricant. Where the patient gets one is under Still to confirm.',
      'A lid that does not close fully: ophthalmology follow-up (RCEM), urgent for a child (its children\'s blog). WikEM arranges it for every patient. No source says how soon for an adult.'],
      pn:'AK-07 (p5) keeps new focal neurological symptoms out of the Green Zone, and does not say whether a clear Bell\'s palsy counts: tell the EP. Under Still to confirm.',
      pl:[['#gz-rules--glance','The Green Zone at a glance (AK-07)'],['#eye-red--abr','Corneal abrasion'],['#pharmacy','ED pharmacy drug list']],
      gap:BL_SRC('RCEMLearning, Facial Palsy, The Droopy Dribbler and Corneal Injuries; WikEM, Bell\'s palsy and Facial paralysis; ' + BL_L1 + '; ' + BL_RX), next:'ster'},

    ster:{check:'any', q:'The steroid, within 72 hours: any reason to ask first?', hint:'The ED stocks prednisolone 5 mg tablets. The doses differ (see the Steroid and antiviral tab): ask the EP which to use. The department\'s choice is under Still to confirm.',
      info:[
        'RCEM, from NICE: consider prednisolone 50 mg daily for 10 days',
        'Or, if a reducing dose is preferred (RCEM, from NICE): prednisolone 60 mg daily for 5 days, then 10 mg less each day, 10 days in all',
        'LITFL: prednisolone 1 mg/kg daily, up to 75 mg, for 5 days',
        'HTAA Kuantan (pharmacy bulletin, 2020; one hospital): prednisolone 60 to 80 mg daily for 5 to 7 days; a 5-day taper may follow',
        'An antiviral as well: no added benefit (RCEM), most likely none (WikEM); considered in House-Brackmann IV to VI (WikEM\'s second page) or complete paralysis (LITFL)'],
      items:[
        'Known vascular disease, its risk factors or a past stroke: a stroke that looks like a seventh nerve palsy is then likelier (stroke CPG, p43)',
        'Over 72 hours since the first symptom',
        'Pregnant, or a child',
        'Diabetes, or a high glucose today',
        'Allergy to prednisolone, a systemic fungal infection, or chickenpox or measles now or recently (WikEM lists these against any use)',
        'A steroid caution: active infection, tuberculosis, weak immunity, high blood pressure, heart failure, peptic ulcer, seizures or psychiatric illness (WikEM, for any use)',
        'The eye is red, painful or discharging, sees less, or stains',
        'Complete paralysis of that side, or not sure it is Bell\'s palsy'],
      pl:[['#pharmacy','ED pharmacy list: prednisolone',{rx:'Prednisolone'}]],
      opts:[['One or more: ask a senior first','senior'],['None of these: start the steroid, then home','home']]},

    senior:{end:'refer', title:'Ask the EP or a specialist before home', items:[
      'Vascular disease, its risk factors or a past stroke: look again for a stroke with the EP before calling it Bell\'s palsy (stroke CPG, p43). Whether to scan is under Still to confirm.',
      'Over 72 hours: a steroid may still help (RCEM). The others write only of the first 72 hours.',
      'Pregnant: severe pre-eclampsia raises the risk (MyHEALTH), so check the blood pressure. RCEM calls short steroid courses generally safe, high doses best avoided. Tell the obstetric team: her glucose may need more checks (RCEM).',
      'A child: check the blood pressure; refer if high. A steroid is at most marginally likely to help. Review within 3 weeks (RCEM); ENT clinic for all at 4 to 6 weeks (its blog).',
      'Recent chickenpox or measles, a systemic fungal infection or an allergy: WikEM lists these against any use of prednisone. Diabetes: no source prints a glucose at which to hold it.',
      'Eye symptoms: the eye team, within 24 to 48 hours if the cornea may be involved (RCEM\'s children\'s blog). Complete paralysis or atypical: neurology (LITFL).'],
      links:[['#bells-palsy--home','Then home: what has to be true'],['#eye-red--redrefer','Eye team, urgently'],['#bells-palsy--stroke','Could it be a stroke?']],
      gap:BL_SRC(BL_ST + ', p43; ' + BL_R1 + '; ' + BL_R2 + '; ' + BL_R3 + '; ' + BL_R5 + '; ' + BL_R7 + '; ' + BL_W5 + '; ' + BL_L1 + '; ' + BL_MH + ', Bell\'s Palsy (2017)')},

    home:{end:'discharge', title:'Bell\'s palsy: home when all of these are true', items:[
      'One side only, forehead weak too. Eye movements, hearing, limbs, balance, ears and parotids normal. Normal observations and a glucose done (RCEM). No other routine blood test or scan (WikEM).',
      'Eye care taught (WikEM), with a way to get the drops, ointment and tape. Ophthalmology follow-up arranged if the lid does not close fully (RCEM).',
      'The steroid decided: started within 72 hours of the first symptom; after that, or with a caution, a senior has decided whether to give it.',
      'Follow-up: primary care in 1 to 2 weeks (WikEM), or GP or ENT clinic by local policy (RCEM). HKL\'s route is under Still to confirm.',
      'No better in 3 to 4 weeks: neurology or ENT (WikEM). LITFL sends it to neurology at 4 months.',
      'The patient knows when to come back: see the Discharge advice tab.'],
      links:[['#bells-palsy--ster','The steroid regimens'],['#referral-rules--howlet','Writing the referral letter'],['#referral-rules--dept','ENT and Eye clinics: dependent patients']],
      gap:BL_SRC(BL_R1 + '; ' + BL_W1 + '; ' + BL_W2 + '; ' + BL_L1)}
  },
  advice:[
    'Most people recover fully, often within 2 to 3 months; some take up to a year. It may get a little worse over the first few days.',
    'Look after the eye: drops through the day, ointment at night, and the eyelid taped shut to sleep. Wear glasses outdoors.',
    'Take the steroid tablets in the morning, with food.',
    'Try drinking through a straw, and eat on the side that feels comfortable.',
    'Come back at once if the face is still getting worse after 3 days. See a doctor again if it is no better in 3 to 4 weeks.',
    'Come back straight away if blisters or a rash appear in or around the ear, or on the face, mouth or neck: that needs another medicine, best started early.',
    'Come back at once if the eye is painful, red or discharging, or sees less well.',
    'Come back at once if an arm or leg is weak or numb, if you have trouble speaking, swallowing or walking, if you see double, or if you become dizzy or lose hearing.'],
  notes:[
    {l:'Steroid and antiviral', notes:[
      {h:'The steroid in an adult: what each source prints', src:'Each read on its own page, 27 Dec 2026. All start within 72 hours of the first symptom', table:{head:['Source','Drug and daily dose','How long','Taper'], rows:[
        ['RCEM, from NICE','Prednisolone 50 mg','10 days','None printed'],
        ['RCEM, from NICE, if a reducing dose is preferred','Prednisolone 60 mg for 5 days','10 days in all','Down by 10 mg a day after day 5'],
        ['LITFL','Prednisolone 1 mg/kg, up to 75 mg','5 days','None printed'],
        ['HTAA Kuantan, pharmacy bulletin (2020)','Prednisolone 60 to 80 mg, in 1 or 2 doses','5 to 7 days','A 5-day taper may follow'],
        ['WikEM','Prednisone 60 to 80 mg','7 days','None printed for Bell\'s palsy']]}},
      {h:'Before you prescribe it', src:BL_RX + '; ' + BL_R1 + '; ' + BL_W5 + '; ' + BL_HT, items:[
        'The ED pharmacy list has prednisolone 5 mg tablets (category B), and no prednisone. WikEM\'s own table puts the two close in strength; no source read says to swap them milligram for milligram, so its dose is left as printed',
        'How firmly: "consider" (NICE, through RCEM), though RCEM calls failing to give it early a pitfall; every patient within 72 hours (HTAA Kuantan). RCEM\'s two trials took only patients who came within 72 hours',
        'WikEM, for any use of prednisone. Not with: an allergy to it, a systemic fungal infection, or recent chickenpox or measles. With caution: tuberculosis, weak immunity, hypertension, heart failure, diabetes, peptic ulcer, seizures, a psychiatric disorder or osteoporosis. Its prednisolone page adds active infection and herpes simplex of the eye, among others',
        'No source prints, for Bell\'s palsy, a glucose at which to hold it or a stomach-protecting drug to go with it. One warning is printed: no steroid alone if Lyme disease is suspected (WikEM)',
        'For Ramsay Hunt the guide owner chose prednisolone 60 mg where WikEM prints prednisone 60 mg (24 Dec 2026). No such choice is made here. HTAA Kuantan prints 60 to 80 mg of each',
        'With food, best in the morning. A course under 1 week needs no taper; for a longer one, consider it (WikEM, for any use)']},
      {h:'An antiviral with the steroid', src:BL_R1 + '; ' + BL_W1 + '; ' + BL_W2 + '; ' + BL_L1 + '; ' + BL_HT + '; ' + BL_MH, items:[
        'RCEM: no benefit, alone or added to prednisolone',
        'WikEM: most likely nothing added, and little harm, above all with normal kidneys. Its Facial paralysis page would consider one with the steroid in House-Brackmann IV to VI, on mixed evidence',
        'LITFL: little evidence for routine use; may be considered in complete paralysis',
        'HTAA Kuantan: limited benefit; its flow chart suggests one with the steroid in House-Brackmann IV to VI, with a footnote that the page does not print',
        'MyHEALTH: may be given with the steroid within 72 hours',
        'The National Antimicrobial Guideline has no section on Bell\'s palsy. The ED pharmacy list has aciclovir tablets (A/KK) and no valaciclovir. The department\'s choice is under Still to confirm']}]},
    {l:'Where the sources differ', notes:[
      {h:'The eye', src:BL_R1 + '; ' + BL_R3 + '; ' + BL_W1 + '; ' + BL_L1 + '; ' + BL_HT + '; ' + BL_MH, items:[
        'Drops: every hour while awake (RCEM, WikEM, HTAA Kuantan), or 1 drop every 1 to 12 hours (LITFL)',
        'Who needs the care: an eye that cannot close fully (LITFL; HTAA Kuantan\'s flow chart). RCEM prints no condition, and its children\'s blog teaches every family',
        'A pad: LITFL and MyHEALTH allow one, and WikEM tapes or patches the lid for sleep. RCEM wants none once there is a corneal abrasion',
        'Ophthalmology: every patient sent home (WikEM), any eye that does not close fully (RCEM), or consider it when the eye cannot close (LITFL)']},
      {h:'Pain, course and recovery', src:BL_R1 + '; ' + BL_W1 + '; ' + BL_W2 + '; ' + BL_L1 + '; ' + BL_L3 + '; ' + BL_MH, items:[
        'Some pain does not rule out Bell\'s palsy: about half have pain in the face or behind the ear, or a full ear (RCEM); most have none or a mild ache (MyHEALTH). Severe ear pain points to Ramsay Hunt (LITFL)',
        'The face may feel numb in Bell\'s palsy, but tests normally (RCEM, LITFL)',
        'At its worst: within 72 hours (RCEM), in a day or two (MyHEALTH), around 3 weeks (WikEM), or within 3 weeks (LITFL)',
        'How often it is complete: in 70% (RCEM), while LITFL says most palsies stay incomplete',
        'Untreated, 71% (WikEM) to almost 75% (RCEM) recover fully, and 84% fully or nearly so. Most take 2 to 3 months (MyHEALTH), or within 9 months (RCEM)',
        'No better: neurology or ENT at 3 to 4 weeks, or a facial nerve specialist at 3 months (WikEM\'s two pages); neurology at 4 months (LITFL)',
        'A scan if it is no better: WikEM considers an MRI at 3 weeks; HTAA Kuantan\'s chart images at 4 months, or when it has slowly worsened beyond 3 weeks',
        'A second episode: very rare (RCEM), up to 10% (WikEM), 7 to 15% (LITFL). RCEM and WikEM still look for another cause']},
      {h:'A child\'s steroid', src:BL_R2 + '; ' + BL_R3, items:[
        'RCEM\'s reference page: the one randomised trial found no more than a marginal chance of benefit. Its blog prints a course for where there is no local guideline, and says to follow local guidance. The MOH Paediatric Protocols (4th and 5th editions) say nothing on facial palsy',
        'RCEM\'s blog adds that higher doses went with poorer outcomes in one study. Some specialists want a blood count and film in every child, to find leukaemia early (RCEM)']}]},
    {l:'Sources', notes:[
      {h:'Malaysian sources', src:'Read 27 Dec 2026. No Malaysian guideline or protocol on Bell\'s palsy was found', items:[
        BL_ST + ', pp 43 and 70',
        'Hospital Tengku Ampuan Afzan (HTAA), Kuantan: Pharmacy Bulletin 1/2020, pp 14 and 15 of the PDF. One hospital\'s bulletin, adapted from the Canadian (2014) and American (2013) guidelines and UpToDate',
        'MyHEALTH (Ministry of Health patient pages): Bell\'s Palsy (2017), Facial Paralysis (2015) and Physiotherapy Management on Bell\'s Palsy (2019). Read from archived copies, as the live site did not answer; it prints no permission to reuse, so nothing is copied',
        'Malaysian Family Physician 2017;12(3):25 to 27: a tick in the ear with a facial palsy',
        'The Emergency Pharmacy\'s own list, HKL (14 Apr 2025), and the department\'s work instruction AK-07'],
        refs:[['CPG Management of Ischaemic Stroke, 3rd edition (2020)','https://medic.usm.my/images/Anaesthesiology%20and%20Intensive%20Care%20Unit/Guidelines/CPG%20Management%20of%20Ischaemic%20Stroke%203rd%20Edition%202020%20v20230403.pdf'],
          ['HTAA Kuantan, Pharmacy Bulletin 1/2020','https://portal.appshtaa.moh.gov.my/images/ProfilJabatan/Farmasi/Penerbitan/Buletin/1_2020.pdf'],
          ['MyHEALTH, Bell\'s Palsy (archived copy)','https://web.archive.org/web/20240615072230/http://www.myhealth.gov.my/en/bells-palsy/'],
          ['MyHEALTH, Physiotherapy Management on Bell\'s Palsy (archived copy)','https://web.archive.org/web/20250327073343/http://myhealth.moh.gov.my/en/physiotherapy-management-bells-palsy/'],
          ['Malaysian Family Physician, a tick in the ear with a facial palsy (2017)','https://e-mfp.org/wp-content/uploads/v12n3-case-report-1.pdf']]},
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read 27 Dec 2026, except where a line says otherwise', items:[
        'RCEMLearning (Royal College of Emergency Medicine): Facial Palsy (modified 16 Mar 2026); Bell\'s Palsy in Children (reviewed 18 Dec 2025); The Droopy Dribbler, its children\'s blog (modified 13 Nov 2026); Guillain-Barre Syndrome (reviewed 25 May 2026); Ear Disease (modified 5 Nov 2026); Medical Assessment of the Pregnant Patient (modified 6 Nov 2026); Corneal Injuries (modified 16 Mar 2026); Prescribing in Pregnancy: A Practical ED Guide (read 28 Dec 2026). rcemlearning.co.uk, CC BY-NC 3.0 UK',
        'WikEM: Bell\'s palsy (14 May 2022; its treatment box 21 Mar 2026); Facial paralysis (22 Mar 2026); Stroke, its list of syndromes (9 Jul 2022); Mastoiditis (22 Mar 2026); Prednisone (20 Mar 2026); Prednisolone (20 Sep 2019); Malignant otitis externa (read 28 Dec 2026). wikem.org, CC BY-SA 4.0',
        'LITFL: Bell\'s Palsy (R Buttner, J Hayes; modified 20 Oct 2026); Seventh Cranial Nerve Lesions (R Buttner, J Hayes; modified 13 Jun 2025); Ramsay Hunt Syndrome (T Dean, J Hayes; modified 12 Feb 2026, read 22 Dec 2026). litfl.com, CC BY-NC-SA 4.0',
        'Each in the guide\'s own words, credited; none endorses this guide'],
        refs:[['RCEMLearning, Facial Palsy','https://www.rcemlearning.co.uk/reference/facial-palsy/'],
          ['RCEMLearning, Bell\'s Palsy in Children','https://www.rcemlearning.co.uk/reference/bells-palsy-in-children/'],
          ['RCEMLearning, The Droopy Dribbler','https://www.rcemlearning.co.uk/foamed/the-droopy-dribbler-paediatric-presentations-of-bells-palsy/'],
          ['RCEMLearning, Guillain-Barre Syndrome','https://www.rcemlearning.co.uk/reference/guillain-barre-syndrome/'],
          ['RCEMLearning, Ear Disease','https://www.rcemlearning.co.uk/foamed/ear-disease/'],
          ['RCEMLearning, Medical Assessment of the Pregnant Patient','https://www.rcemlearning.co.uk/foamed/medical-assessment-of-the-pregnant-patient-in-the-emergency-department/'],
          ['RCEMLearning, Corneal Injuries','https://www.rcemlearning.co.uk/reference/corneal-injuries/'],
          ['RCEMLearning, Prescribing in Pregnancy','https://www.rcemlearning.co.uk/foamed/prescribing-in-pregnancy-a-practical-ed-guide/'],
          ['WikEM, Bell\'s palsy','https://wikem.org/wiki/Bell%27s_palsy'],
          ['WikEM, Facial paralysis','https://wikem.org/wiki/Facial_paralysis'],
          ['WikEM, Stroke','https://wikem.org/wiki/Stroke_(main)'],
          ['WikEM, Mastoiditis','https://wikem.org/wiki/Mastoiditis'],
          ['WikEM, Malignant otitis externa','https://wikem.org/wiki/Malignant_otitis_externa'],
          ['WikEM, Prednisone','https://wikem.org/wiki/Prednisone'],
          ['WikEM, Prednisolone','https://wikem.org/wiki/Prednisolone'],
          ['LITFL, Bell\'s Palsy','https://litfl.com/bells-palsy/'],
          ['LITFL, Seventh Cranial Nerve Lesions','https://litfl.com/seventh-cranial-nerve-lesions/'],
          ['LITFL, Ramsay Hunt Syndrome','https://litfl.com/ramsay-hunt-syndrome/']]}]}],
  tables:[
    {title:'House-Brackmann grades', head:['Grade','The face as a whole','Forehead','Eye','Mouth'], rows:[
      ['I: normal','Normal','Normal','Normal','Normal'],
      ['II: slight','Slight weakness, seen only up close; symmetrical at rest','Moves moderately to well','Closes fully with little effort','Slightly uneven'],
      ['III: moderate','Obvious, not disfiguring; symmetrical at rest','Moves slightly to moderately','Closes fully with effort','Slightly weak at full effort'],
      ['IV: moderately severe','Obvious weakness or disfiguring; symmetrical at rest','Does not move','Does not close fully','Uneven at full effort'],
      ['V: severe','Barely any movement; uneven at rest','Does not move','Does not close fully','Slight movement'],
      ['VI: total','No movement','No movement','No movement','No movement']],
      pn:'From RCEMLearning and LITFL, read 27 Dec 2026. In II and III a palsy of the nerve itself still leaves the forehead moving, and no source says how to tell that from a forehead spared by a stroke: treat it as a stroke until a senior has looked.'}],
  notesFoot:'No Malaysian guideline on Bell\'s palsy was found. Facts from open educational sources and the Malaysian stroke CPG, in the guide\'s own words; where they differ each is named, and the department\'s choice is under Still to confirm. Not a department protocol.',
  see:[['#zoster--rhs','Ramsay Hunt syndrome'],['#stroke-tia','Stroke and TIA'],['#nosebleed-ent','Nosebleed, ear and nose'],['#eye-red','Red eye and eye injury']]
};
P['bells-palsy'].kinds = {neutral:'What the sources say'};
eduSteps('bells-palsy');
}
/* the way in from the pages people start on */
P['stroke-tia'].see = [...(P['stroke-tia'].see || []), ['#bells-palsy', 'Facial weakness: Bell\'s palsy or not']]; // @light
P['children'].see = [...(P['children'].see || []), ['#hfmd', 'Hand, foot and mouth disease']]; // @light
P['infection-alerts'].see = [...(P['infection-alerts'].see || []), ['#hfmd', 'Hand, foot and mouth disease'], ['#scabies', 'Scabies and crusted scabies']]; // @light
P['syncope'].see = [...(P['syncope'].see || []), ['#heat-illness', 'Collapse after heat or hard exercise: is it heat stroke?']]; // @light
P['electrolytes'].see = [...(P['electrolytes'].see || []), ['#heat-illness', 'Cramps or weakness after heat: heat illness']];

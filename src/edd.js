// Builds parts/data21.js, the index of the ED dosing and dilution guide (Dosing and Dilution Guide of Injectable Drugs
// (Adult) Used in Emergency & Trauma Department HKL, 3rd edition, January 2026), from sources/starterpack/c/txt/c17-index.json
// (each drug's heading with its printed and PDF pages, from the guide's own pages). The doses are not copied: each drug opens
// the guide's own pages (app/sp/c17-p<N>.webp, built by `node memos.js starterpack`). "High alert" is a match against the
// hospital's List of High Alert Medications (2026), not the guide's own badge. Run: node edd.js
const fs = require('fs'), path = require('path');
const idx = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'sources', 'starterpack', 'c', 'txt', 'c17-index.json'), 'utf8'));
/* The 2026 list, by name as it would appear in a heading; strengths only where the list names one */
const HAM = [/adrenaline/i, /phenylephrine/i, /dopamine/i, /dobutamine/i, /esmolol/i, /labetalol/i, /ketamine/i, /thiopental/i, /propofol/i, /lignocaine|lidocaine/i, /amiodarone/i,
  /enoxaparin/i, /heparin/i, /warfarin/i, /fondaparinux/i, /rivaroxaban/i, /apixaban/i, /dabigatran/i, /alteplase/i, /streptokinase/i, /tenecteplase/i, /urokinase/i, /tirofiban/i,
  /dextrose 50/i, /^digoxin \d/i, /insulin/i, /bupivacaine/i, /ropivacaine/i, /dexmedetomidine/i, /midazolam/i, /atracurium/i, /rocuronium/i, /suxamethonium/i, /vecuronium/i,
  /fentanyl/i, /morphine/i, /oxycodone/i, /pethidine/i, /potassium chloride/i, /potassium dihydrogen/i, /magnesium sul/i, /calcium gluconate/i, /sodium bicarbonate 8\.4/i,
  /sodium chloride (20|3)%/i];
const items = idx.map(o => [o.n, o.name.replace(/\s+/g, ' ').trim(), o.q, o.qe, o.p, o.pe, HAM.some(r => r.test(o.name)) ? 1 : 0]);
if (items.length !== 116) throw new Error('expected 116 drugs');
/* A note on a drug's row, shown before its pages are opened: built only from what the drug's own page prints, checked on the page
   image (12 Nov 2026). The page itself is shown as printed. */
const NOTES = {
  64: 'Page 126 prints "60 mg midazolam + 600 mg fentanyl to 60 ml" for a patient needing a high dose; the same page prints 30 mg midazolam + 300 mcg fentanyl to 30 ml, and a final concentration of 10 mcg/ml of fentanyl. Still to confirm with the guide\'s authors.',
  /* 27 Dec 2026: the infusion tables worked through again, and the cross-references followed; each quoted from the page image named */
  25: 'Page 45, double strength: the title prints "(10 mcg/ml)" for 500 mg in 50 ml, and two rates stand apart from their neighbours. 45 kg at 7 mcg/kg/min prints 1.7, between 1.6 at 6 and 2.2 at 8; 60 kg at 14 prints 5.3, between 4.7 at 13 and 5.4 at 15. Still to confirm with the Emergency Pharmacy.',
  26: 'Page 48, double strength: 85 kg at 17 mcg/kg/min prints 10.6, between 10.2 at 16 and 11.5 at 18 (worked out, 10.8). Still to confirm with the Emergency Pharmacy. For an extravasation, page 47 sends you to page 211 for terbutaline. It is on page 209.',
  71: 'For an extravasation, page 141 sends you to page 211 for terbutaline. It is on page 209.',
  80: 'Page 162 prints the same rates under 2.2 and 2.3 mcg/kg/min (45 kg: 6.2 and 6.2). Still to confirm with the Emergency Pharmacy.',
  107: 'For an extravasation, page 211 sends you to page 223 for terbutaline. It is on page 209.',
  114: 'For an extravasation, page 222 sends you to page 223 for terbutaline. It is on page 209.'
};
/* What each drug is for (27 Dec 2026): the phrases its own page prints under Indication, so a search for "vf", "rsi" or "variceal" finds the
   drugs the guide lists for it. Indications only, never a dose. Every phrase is looked for in the text of that drug's own pages below, and
   the build stops if one is not there word for word (spaces and line breaks aside). */
const FOR = {
  1:['Supraventricular Tachycardia (SVT)'], 2:['Cardiac Arrest', 'Anaphylactic shock', 'VF', 'Pulseless VT', 'PEA', 'Asystole', 'Shock', 'Symptomatic bradycardia', 'Push-dose pressor in peri-intubation hypotension'],
  3:['Acute ischemic stroke', 'Massive pulmonary embolism (PE)'], 4:['Bronchospasm associated with chronic bronchitis, emphysema, bronchial asthma and COPD'],
  5:['Pulseless VT/VF', 'Supraventricular arrhythmia (AF, SVT)', 'Ventricular arrhythmias (Avoid use in polymorphic VT as it can precipitate QT prolongation)'],
  6:['Incompatible transfusions of RBCs in Rh(D) negative patients, within 72 hours of exposure'], 7:['Neuromuscular blockade in mechanically ventilated patients'],
  8:['Symptomatic bradycardia (HR < 50 bpm)', 'Organophosphate, carbamate or nerve agent poisoning'], 9:['Secretolytic therapy in acute and chronic bronchopulmonary diseases'],
  10:['Severe hypercalcaemia (adjunctive agent)'], 11:['Lead poisoning'],
  12:['Hypocalcaemia', 'Hyperkalaemia (as part of lytic cocktail)', 'Cardiac arrest or cardiotoxicity in the presence of hyperkalaemia, hypermagnesemia, or hypocalcaemia', 'Calcium-channel blocker/ Beta-blocker toxicity', 'Hydrofluoric acid toxicity'],
  13:['Allergic conditions'], 14:['Malignant hyperthermia'], 15:['Acute iron toxicity'], 16:['Central diabetes insipidus', 'Uremic bleeding', 'Von Willebrand disease (mild to moderate)'],
  17:['Severe COVID-19 infection (Cat. 4 & 5)', 'Acute respiratory distress syndrome (moderate to severe)', 'Cerebral oedema associated with brain tumour', 'Tuberculous meningitis (with antiTB treatment)'],
  18:['Hypoglycaemia'], 19:['Seizures', 'Anxiety (acute/severe)', 'Procedural anxiety (premedication)', 'Sympathomimetics intoxication', 'Neuroleptic malignant syndrome (NMS) (adjunctive)', 'Serotonin Syndrome', 'Substance withdrawal'],
  20:['Heavy metals poisoning'], 21:['Acute pain and inflammation in rheumatic disease'], 22:['Rate control in atrial fibrillation, atrial flutter, and SVT'], 23:['Cardiac glycoside poisoning'], 24:['Treatment of diphtheria'],
  25:['Acute decompensated heart failure, inotropic support'], 26:['Inotropic support'], 27:['ACS, VTE treatment and prophylaxis'], 28:['Anaesthesia-induced hypotension'],
  29:['SVT, Atrial fibrillation/flutter', 'Thyroid storm (to control adrenergic symptoms)'], 30:['Active UGIB'], 31:['Toxic alcohols (methanol, ethylene glycol) poisoning'], 32:['Local anaesthetic toxicity'],
  33:['Pre-medication in rapid sequence intubation (RSI)', 'Analgesia and sedation in post-intubation'], 34:['Febrile neutropenia due to cancer chemotherapy'],
  35:['Diagnosis and/or management of benzodiazepine overdose', 'Reversal of sedation following anaesthesia with benzodiazepine'], 36:['Toxic alcohol poisoning'],
  37:['Acute coronary syndrome', 'Venous thromboembolism (VTE) prophylaxis', 'VTE treatment'], 38:['Anticoagulation reversal for warfarin and DOAC'], 39:['Oedema or volume overload'],
  40:['Hypoglycaemia', 'Anaphylaxis (refractory to adrenaline) in patients on beta-blocker', 'Beta-blocker or CCB-induced myocardial depression unresponsive to standard measure'],
  41:['Acute decompensate heart failure', 'Angina', 'Hypertensive crisis'], 42:['Agitation/aggression associated with psychiatric disorders, substance intoxication, or other organic causes', 'Hyperactive delirium in non-ICU setting'],
  43:['Prophylaxis of venous thrombosis and pulmonary embolism', 'Myocardial infarction, VTE treatment', 'Acute limb ischemia'],
  44:['Therapeutic large volume paracentesis in cirrhotic ascites', 'Fluid resuscitation in severe dengue', 'Spontaneous Bacterial Peritonitis'], 45:['Hypertensive emergency (alternative agent)'],
  46:['Adrenal crisis/ insufficiency', 'Septic shock', 'Thyroid storm', 'Acute exacerbation of asthma and COPD'], 47:['Cyanide poisoning'], 48:['Gastrointestinal/ genitourinary spasm', 'Reduction of secretions at end of life'],
  49:['Reversal of anticoagulation effects of Dabigatran for emergency major surgery/ urgent procedures or in major/ life-threatening or uncontrolled bleeding'],
  50:['Acute Disseminated Encephalomyelitis (ADEM)', 'Autoimmune Encephalitis', 'Guillain-Barre syndrome (GBS)', 'Myasthenia Gravis (MG) in crisis', 'Immune Thrombocytopenic Purpura (ITP)'],
  51:['Diabetic emergencies (DKA, HHS), hyperkalaemia (as part of lytic cocktail)', 'Beta-blocker/ CCB overdose'], 52:['Iron deficiency anaemia (IDA)'], 53:['Angina pectoris'],
  54:['Induction agent in RSI', 'Sedation in mechanically ventilated patients', 'Procedural sedation', 'Refractory status epilepticus'], 55:['Hypertensive emergency, acute aortic dissection'],
  56:['Valproate acid toxicity (Kindly consult toxicology services)'], 57:['Methotrexate or methanol poisoning'], 58:['Status epilepticus', 'breakthrough seizure (with contraindication to other antiepileptics)', 'seizure prophylaxis for craniotomy'],
  59:['Ventricular arrythmias', 'local or regional anaesthesia'], 60:['Acute exacerbation of asthma/COPD', 'Pre-eclampsia & eclampsia', 'VF/pVT associated with torsade de pointes', 'hypomagnesemia'],
  61:['Intracranial pressure (ICP) reduction (e.g. due to trauma, cerebral oedema, ICH, acute ischemic stroke, etc.)'], 62:['Methemoglobinemia', 'Septic shock (adjunctive agent)'], 63:['Nausea, vomiting'],
  64:['Induction/sedative agent in rapid sequence intubation', 'Acute/severe agitation', 'Procedural sedation', 'Sedation in intubated patients', 'status epilepticus'], 65:['Acute pain', 'analgesia in intubated patient', 'dyspnoea in palliative care patients'],
  66:['Treatment of vitamin deficiencies'], 67:['Paracetamol overdose, non-paracetamol acute liver injury'], 68:['Opioid reversal'], 69:['reversal of non-depolarizing neuromuscular blockade'],
  70:['Acute aortic dissection', 'Hypertensive emergency', 'Reserved for ICH or ischemic stroke cases that are contraindicated to labetalol, not responding, or require high doses'], 71:['Shock'],
  72:['Acute gastroesophageal variceal bleeding', 'Sulfonylurea toxicity'], 73:['Acute, severe nausea and/or vomiting'], 74:['Extrapyramidal side effects (e.g. acute dystonia) secondary to antipsychotics'],
  75:['Induction of labour', 'Inadequate uterine effort', 'Management of 3rd stage labour', 'Prevention and Treatment of Postpartum haemorrhage', 'Adjunctive therapy for the management of incomplete, inevitable or missed abortion'],
  76:['Postpartum haemorrhage, prevention and treatment', 'Management of third stage labour'], 77:['Non-variceal UGIB', 'Stress ulcer prophylaxis in critically ill patients', 'gastrointestinal diseases which require a reduction in acid secretion'],
  78:['Mild to moderate pain and pyrexia', 'Use only if the patient cannot tolerate oral medications and is not on a Ryle\u2019s tube'], 79:['Status epilepticus (3rd line agent)'],
  80:['Hypotension during peri-intubation period', 'In vasodilatory hypotension without bradycardia', 'In patients with distributive shock with LVOTO'], 81:['Status epilepticus'], 82:['Anticholinergic agent poisoning'],
  83:['Symptomatic or severe hypokalaemia'], 84:['Symptomatic or severe hypophosphatemia'], 85:['Organophosphate poisoning, anticholinesterase poisoning'], 86:['Severe nausea and vomiting', 'Vertigo/ labyrinthine disorders'],
  87:['Acute nausea and/or vomiting', 'Oculogyric crisis/ acute dystonic reactions'], 88:['Induction Agent', 'Sedative in RSI', 'Procedural Sedation', 'Refractory Status Epilepticus'],
  89:['Neutralisation for Heparin and low molecular weight heparin (LMWH, e.g. Enoxaparin)'], 90:['Isoniazid overdose with neurological toxicities', 'Ethylene glycol poisoning', 'Tetramine poisoning'],
  91:['Rabies post-exposure prophylaxis (PEP)'], 92:['Rabies post-exposure prophylaxis (PEP)'], 93:['NMBA in Rapid Sequence Intubation', 'Neuromuscular blockade in mechanically ventilated patients'], 94:['Severe AEBA/ Status asthmaticus'],
  95:['(First choice) Treatment of patients who exhibit manifestations of systemic envenoming', 'Cobra (Naja kaouthia)', 'Equatorial spitting cobra (Naga Sumatrana)'],
  96:['(First Choice) Passive immunisation against haematotoxic snakebites from PIT VIPER', 'Malayan pit viper (Calloselasma rhodostoma)'], 97:['(Second Choice) Passive immunisation against haematotoxic snakebites from PIT VIPER', 'Malayan pit viper (Calloselasma rhodostoma)'],
  98:['(First choice) Treatment of patients who exhibit manifestations of systemic envenoming', 'King Cobra (Ophiophagus hannah)'], 99:['(Second Choice) Passive immunisation against neurotoxic snakebites', 'Banded Krait (Bungarus fasciatus)', 'Malayan Krait (Bungarus candidus)'],
  100:['Cardiac arrest', 'Cardiac conduction delays due to sodium channel blockade in overdose (prolonged QRS)', 'Metabolic acidosis (acute severe; in kidney impaired patients)', 'Severe hyperkalaemia (with cardiac arrest/ metabolic acidosis)', 'Urine alkalinisation'],
  101:['Breakthrough seizure, Status epilepticus'], 102:['Acute STEMI', 'Acute Massive Pulmonary Embolism'], 103:['Reversal of rocuronium-induced blockade'], 104:['NMBA in Rapid Sequence Induction'],
  105:['Acute STEMI', 'Massive PE (with ED consultant\u2019s approval)', 'Ischemic stroke thrombolysis (under NeuroMed decision)'], 106:['AEBA', 'Extravasation of adrenaline, noradrenaline, dobutamine, dopamine, vasopressin and terlipressin'],
  107:['Acute gastroesophageal variceal haemorrhage (by Gastro only)'], 108:['Tetanus treatment'], 109:['Immunisation against tetanus infection in cases of injury'],
  110:['Critically ill/ septic shock', 'Beriberi treatment', 'Wernicke encephalopathy prevention, including those with alcohol withdrawal syndrome', 'Wernicke encephalopathy treatment'], 111:['Refractory status epilepticus'],
  112:['Pain management (moderate, pain score 4 \u2013 6)'], 113:['Trauma-associated haemorrhage or TBI', 'Haemoptysis', 'ICB associated with thrombolytic agent within 24 hours', 'Acute abnormal uterine bleeding', 'Postpartum haemorrhage, prevention', 'Postpartum haemorrhage, treatment (continued bleeding despite oxytocin)'],
  114:['Septic shock and other vasodilatory shock states'],
  115:['Atrial fibrillation/flutter, rate control (in haemodynamically stable patient only)', 'Supraventricular tachycardia (SVT) in a patient who has failed vagal maneuvers and adenosine', 'Chest pain associated with cocaine ingestion'],
  116:['Warfarin anticoagulation reversal', 'Super-warfarin/ long-acting anticoagulant rodenticides reversal', 'Coagulopathy in liver disease']
};
{
  const txt = fs.readFileSync(path.join(__dirname, '..', 'sources', 'starterpack', 'c', 'txt', 'c17.txt'), 'utf8'), pages = {}, flat = t => t.replace(/[\u25aa\u2022\u2013\u2014-]/g, '').replace(/\s+/g, '').toLowerCase();
  txt.split(/^===== PDF PAGE (\d+) =====$/m).slice(1).forEach((x, i, a) => { if (i % 2 === 0) pages[+x] = a[i + 1]; });
  const bad = [];
  items.forEach(it => { let t = ''; for (let p = it[2]; p <= it[3]; p++) t += pages[p] || ''; t = flat(t); if (!FOR[it[0]]) bad.push(it[0] + ' has none'); else FOR[it[0]].forEach(f => { if (!t.includes(flat(f))) bad.push(it[0] + ' ' + it[1] + ': ' + f); }); });
  if (bad.length) throw new Error('Not printed on the drug\'s own pages: ' + bad.join(' | '));
}
/* AKA: the short names and brands people type for a drug, so "scoline 60kg" or "norad" opens that drug's card. WORDS: everyday words and the
   other spelling for what it is for, so "raised icp", "fits" or "inotropes" finds it. Both are search words only, never shown and never
   content (SEARCH-WORDS.md): what the card shows is FOR, the guide's own words. */
const AKA = {
  2:'adren epinephrine epi', 3:'actilyse tpa', 4:'theophylline', 5:'cordarone', 7:'tracrium', 12:'cagluconate', 13:'piriton chlorphenamine', 15:'desferal deferoxamine', 16:'ddavp', 17:'dexa', 18:'d20', 19:'valium', 21:'voltaren', 22:'dig', 23:'digibind digifab', 25:'dobu', 26:'dopa', 27:'clexane', 32:'intralipid smoflipid',
  34:'gcsf', 35:'anexate', 37:'arixtra', 38:'pcc octaplex prothromplex', 39:'lasix furosemide', 41:'gtn nitroglycerin', 42:'haldol', 43:'ufh', 46:'hydrocort', 47:'cyanokit', 48:'buscopan', 49:'praxbind', 50:'ivig', 51:'actrapid', 52:'cosmofer', 53:'isoket', 54:'ketalar', 55:'trandate', 57:'folinic', 58:'keppra', 59:'lidocaine xylocaine', 60:'mgso4 mag',
  62:'methylthioninium', 63:'maxolon', 64:'dormicum', 66:'parentrovite pabrinex', 67:'nac parvolex', 68:'narcan', 71:'norad norepinephrine levophed', 72:'sandostatin', 73:'zofran', 74:'norflex', 75:'pitocin syntocinon', 76:'syntometrine', 78:'perfalgan', 79:'phenobarb phenobarbitone', 81:'dilantin', 83:'kcl', 84:'kh2po4', 85:'2pam', 86:'stemetil',
  87:'phenergan', 88:'diprivan', 92:'verorab', 93:'roc esmeron', 94:'ventolin', 100:'nabicarb bicarb', 101:'epilim', 103:'bridion', 104:'scoline sux succinylcholine', 105:'metalyse tnk', 106:'bricanyl', 107:'glypressin', 108:'sero-tet', 109:'att', 111:'pentothal thiopentone', 112:'tramal', 113:'txa cyklokapron', 116:'konakion'
};
const WORDS = {
  2:'vasopressor pressor inotrope inotropes hypotension low bp cardiac arrest drugs resus cpr anaphylaxis', 3:'thrombolysis thrombolytic ischaemic', 5:'cardiac arrest drugs arrhythmia', 7:'paralyse paralysis muscle relaxant', 8:'slow heart rate brady', 10:'high calcium', 12:'high potassium low calcium cardiac arrest drugs', 13:'antihistamine',
  15:'iron overdose', 17:'steroid raised icp', 18:'low sugar', 19:'fits', 22:'fast af', 23:'digoxin toxicity', 25:'inotrope inotropes cardiogenic', 26:'inotrope inotropes vasopressor low bp', 28:'low bp vasopressor pressor', 29:'fast af', 30:'upper gi bleed', 32:'la toxicity lipid emulsion', 33:'intubate intubation drugs', 35:'benzo overdose',
  31:'ethanol', 36:'methanol', 38:'warfarin reversal bleeding', 42:'aggressive', 45:'high bp', 46:'steroid', 47:'smoke inhalation', 51:'high potassium', 54:'intubate intubation drugs rapid sequence post intubation', 55:'high bp', 58:'fits', 59:'vt vf arrhythmia', 60:'torsades hypomagnesaemia', 61:'raised icp head injury', 62:'methaemoglobinaemia', 63:'antiemetic',
  64:'fits intubate intubation drugs rsi post intubation', 67:'panadol', 70:'high bp', 71:'vasopressor pressor inotrope inotropes hypotension low bp septic', 72:'varices oesophageal', 73:'antiemetic', 74:'oculogyric', 75:'pph', 76:'pph', 77:'upper gi bleed', 79:'fits', 80:'vasopressor pressor push dose low bp', 81:'fits', 83:'low potassium', 84:'low phosphate', 86:'dizzy antiemetic',
  87:'antihistamine', 88:'intubate intubation drugs rapid sequence', 93:'paralyse muscle relaxant intubate intubation drugs rsi', 94:'asthma', 100:'high potassium tricyclic cardiac arrest drugs', 101:'fits', 102:'thrombolysis heart attack', 104:'paralyse muscle relaxant intubate intubation drugs rsi', 105:'thrombolysis ischaemic heart attack', 106:'asthma', 107:'varices oesophageal bleeding',
  109:'tetanus jab', 111:'fits', 113:'bleeding pph', 114:'vasopressor pressor low bp septic', 116:'warfarin reversal high inr'
};
const out = `/* ================= GENERATED by src/edd.js: do not edit by hand =================
   The ED dosing and dilution guide: "Dosing and Dilution Guide of Injectable Drugs (Adult) Used in Emergency & Trauma
   Department, Hospital Kuala Lumpur", 3rd edition, January 2026 (Pharmacy Department HKL, reviewed by the department's
   emergency physicians). Krishna confirmed on 12 Nov 2026 that the department authorises it in the guide. 116 drugs as headed
   in the guide, each with its PDF pages (shown as app/sp/c17-p<N>.webp) and printed pages; nothing of the doses is retyped.
   The last field is 1 when the drug is on the hospital's List of High Alert Medications (2026). [n, name, pdf from, pdf to, printed from, printed to, high alert] */
const EDDG = {
  src:'Dosing and Dilution Guide of Injectable Drugs (Adult) Used in Emergency & Trauma Department, HKL, 3rd edition, January 2026',
  items:${JSON.stringify(items).replace(/\],\[/g, '],\n    [')},
  notes:${JSON.stringify(NOTES)},
  /* what each is for: phrases from its own Indication row, word for word (checked by edd.js); then short names and everyday words, for search only */
  uses:${JSON.stringify(FOR)},
  aka:${JSON.stringify(AKA)},
  kw:${JSON.stringify(WORDS)}
};
`;
fs.writeFileSync(path.join(__dirname, 'parts', 'data21.js'), out);
console.log('data21.js: ' + items.length + ' drugs, ' + items.filter(i => i[6]).length + ' on the high alert list');

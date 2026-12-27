/* ================= The 6 Dec 2026 round: three more national CPGs =================
   Krishna: "review the app and implement further improvemts for this app interms of knowledge and interactiveness". Three CPGs
   from the Academy list on this PC, each admitted as the Academy CPG round admits a CPG (rule 8, recorded 9 Nov 2026): quoted as
   printed, with its printed page and its publisher's acknowledgement, because each allows reproduction unchanged with
   acknowledgement. Read by a reader into sources/cpg-dec/ (mdd.md, tb.md, perio.md; git-ignored), each line with its page, and
   checked again by a second reader. None replaces the ebook (rule 5): where the ebook's pathway or a department memo covers the
   same ground, it leads, and the difference is under Still to confirm. */

/* Major depressive disorder, 2nd edition (MaHTAS, 2019): suicide risk, referral and admission (2.4 and 2.5, printed p6 to 7) */
P['suicide-risk-cpg'] = {
  title:'Suicide risk, referral and admission: MDD CPG 2019', grp:'cpg', src:'CPG Management of Major Depressive Disorder, 2nd ed. (2019)',
  lead:'What the national depression guideline (2019) prints on suicide risk: its twelve risk factors, why no scale decides on its own, and its lists for referral to psychiatric services (which may be through the emergency department) and for admission.',
  kw:'suicide suicidal self harm self-harm depression depressed attempted suicide overdose psychiatry psychiatric referral mental health act bunuh diri cederakan diri murung',
  start:'assess',
  nodes:{
    assess:{step:'Assess suicide risk as part of a detailed clinical assessment', items:[
      '"Thus, thorough suicide risk assessment should be emphasised in a comprehensive management of MDD." (2.4, p6)',
      '"A recent multicentre, population-level cohort study on individuals with self-harm episodes, suggested that suicide risk assessment scales should not be used alone to determine treatment options or predict future risk of further self-harm or suicide." (2.4, p6)',
      '"Therefore, suicide risk assessment instruments should only be used to complement a detailed clinical assessment and a structured follow-up management plan, while building a good therapeutic alliance with the patients." (2.4, p6)',
      '"Assessment of suicide intent is a vital measurement to evaluate future suicide risk among patients who self-harm. Hence, measurement of this risk should be included during the risk assessment and can be done using specific tools (e.g. Beck Suicide Intent Scale)." (2.4, p6)',
      'Mental state examination includes "risk of harm to self and others" (2.2, p5).'],
      next:'rf'},
    rf:{check:'any', q:'Which of the CPG\'s suicide risk factors are present?', hint:'"The suicide risk factors are:" (2.4, p6). The CPG prints no score, cut-off or risk level for this list: tick what applies, then go on to its admission and referral lists.',
      items:['loss of relationship','financial or occupational difficulties','poor social support','past suicide attempt','family history of suicide','alcohol abuse/dependence','other medical co-mordibities','suicidal ideations','severity of depression','psychomotor agitation','low self-esteem','hopelessness'],
      opts:[['One or more present: go on to admission','adm'],['None ticked: go on to admission','adm']]},
    adm:{check:'any', q:'Any indication for admission?', hint:'"Admission of patients with MDD may be required if outpatient care alone is insufficient." "Indications for admission are as follows:" (2.5.2, p7)',
      items:['risk of harm to self','psychotic symptoms','inability to care for self','lack of impulse control','danger to others'],
      opts:[['Yes, one or more','admit'],['None','refq']]},
    refq:{check:'any', q:'Any indication for referral to psychiatric services?', hint:'"In a local setting, referral to the psychiatric services may be done through the emergency and trauma department or directly to the psychiatric clinic. Indications for referral to psychiatric services include:" (2.5.1, p7)',
      items:['unsure of diagnosis','attempted suicide','active suicidal ideas','failure of treatment','advice on further treatment','clinical deterioration','recurrent episode within one year','psychotic symptoms','severe agitation','self-neglect'],
      opts:[['Yes, one or more','refer'],['None','none']]},
    admit:{end:'admit', title:'Admission indication present (2.5.2)', items:[
      '"Locally, admission to the psychiatric ward can be voluntary or involuntary according to the Mental Health Act (2001)." (2.5.2, p7)',
      'Indications printed: risk of harm to self; psychotic symptoms; inability to care for self; lack of impulse control; danger to others (2.5.2, p7).'],
      links:[['#behavioural-disturbance','Acute behavioural disturbance (ebook)'],['#paracetamol-overdose','Paracetamol overdose (ebook)']],
      gap:'Source: CPG MDD, 2nd ed. (2019), 2.5.2, p7. Not in the source: how to use the Mental Health Act (2001) in the emergency department, observation while waiting, the medical assessment of an attempt or overdose, and who to call. The department\'s route is under Still to confirm.'},
    refer:{end:'refer', title:'Refer to psychiatric services (2.5.1)', items:[
      '"In a local setting, referral to the psychiatric services may be done through the emergency and trauma department or directly to the psychiatric clinic." (2.5.1, p7)',
      '"Communication between healthcare personnel and patients has to be clear in explaining the needs and benefits of psychiatric interventions." (2.5.1, p7)'],
      links:[['#referral-rules','Referral rules (department)']],
      gap:'Source: CPG MDD, 2nd ed. (2019), 2.5.1, p7. The CPG lists "attempted suicide" and "active suicidal ideas" for referral, not as admission criteria on their own. Not in the source: a safety plan, means restriction, safe-discharge criteria and follow-up after an attempt.'},
    none:{end:'neutral', title:'No indication on the CPG\'s admission or referral lists', items:[
      'General principles of MDD treatment include "to limit risks of self-harm and fatality" (p8).',
      'Suicide risk assessment instruments "should only be used to complement a detailed clinical assessment and a structured follow-up management plan" (2.4, p6).'],
      gap:'Source: CPG MDD, 2nd ed. (2019), p6 to 8. Not in the source: safe-discharge criteria, risk levels, a safety plan or follow-up after self-harm. Nothing here says the patient is safe to go home: that is a clinical decision, and the department\'s route is under Still to confirm.'}
  },
  notes:[{l:'What the CPG says', notes:[
    {h:'Suicide risk assessment (2.4, p6)', src:'CPG Management of Major Depressive Disorder, 2nd ed. (MaHTAS, 2019)', items:[
      '"A recent systematic review found that the suicide rate in Malaysia is approximately 6 - 8/100,000 population/year with a rising trend in the means of suicide and self-harm. The risk of suicide among hospitalised patients with severe MDD can be as high as 15%."',
      '"Locally, the Malaysian Guidelines on Suicide Prevention & Management and Guidelines on Suicide Risk Management in Hospitals were developed to assist practitioners in suicide preventive measures."',
      '"A systematic review of 21 studies evaluating 15 suicide risk assessment instruments on a group of suicide attempters, showed that none fulfilled requirements for diagnostic accuracy and there was insufficient evidence to support its use in predicting suicidal acts."']},
    {h:'Perinatal women (8.1.4, p42; Appendix 7, p80)', src:'CPG Management of Major Depressive Disorder, 2nd ed. (MaHTAS, 2019)', items:[
      '"Besides assessing clinical symptoms, psychosocial risks and risk of suicide (refer to Subchapter 2.4), other assessment that should be done in perinatal women are risk of infanticide and mother-infant interaction." (p42)',
      'Edinburgh Postnatal Depression Scale, question 10: "Please assess suicidal risks if question 10 > 0" (Appendix 7, p80).']},
    {h:'What the CPG does not cover', src:'Read on 6 Dec 2026', items:[
      'No suicide risk score or cut-off, no risk levels, no safety plan, no means restriction, no observation level and no safe-discharge criteria.',
      'Nothing on self-poisoning or overdose management, capacity, sedation, crisis lines, the Mental Health Act procedure, or children and adolescents.',
      'Its review was due in 2023 ("reviewed in a minimum period of four years (2023)"); no update is printed.']}]}],
  refs:['Malaysian Health Technology Assessment Section (MaHTAS), Ministry of Health Malaysia. Clinical Practice Guidelines: Management of Major Depressive Disorder (Second Edition). Putrajaya: MaHTAS; 2019. MOH/P/PAK/423.19(GU)-e. Quoted with the copyright acknowledgement to MaHTAS, unchanged.'],
  see:[['#behavioural-disturbance','Acute behavioural disturbance'],['#paracetamol-overdose','Paracetamol overdose']]
};

/* Tuberculosis, 4th edition (MaHTAS, 2021): the patient who may have TB, first tests, notification, and drug reactions */
P['tb-cpg'] = {
  title:'Tuberculosis: CPG 4th edition (2021)', grp:'cpg', src:'CPG Management of Tuberculosis, 4th ed. (2021)',
  lead:'The national TB guideline (2021) for the emergency department: who to suspect, the first tests, notification (within 24 hours of diagnosis since 2026), reactions to TB drugs that bring patients back, and when to refer. Isolation is the department\'s memo: the CPG does not cover it.',
  kw:'tb tuberculosis ptb batuk kering cough haemoptysis night sweats sputum afb xpert notification notify anti-tb drug reaction dili hepatitis rash batuk darah',
  start:'menu',
  nodes:{
    menu:{q:'What do you need?', hint:'CPG Management of Tuberculosis, 4th edition (MaHTAS, 2021). Printed page numbers. "TB in healthcare workers" and drug-resistant TB are covered by separate guidelines (p vi).', opts:[
      ['Could this be TB? (2, p2)','sus'],
      ['First tests (p2 to 3, p9)','inv'],
      ['Notify: within 24 hours of diagnosis','notify'],
      ['Isolation in the department','iso'],
      ['A patient on TB drugs with a rash, jaundice or other reaction (p58 to 63)','adr'],
      ['When to refer','ref']]},
    sus:{step:'Who to suspect', items:[
      '"Adult patients with active PTB typically present with a history of productive cough, haemoptysis, loss of appetite, unexplained weight loss, fever, night sweats and fatigue. However, typical symptoms may be absent in the immunocompromised or elderly patients." (p2)',
      '"When reviewing a patient with suspected TB, taking a full history and conducting a complete clinical examination is a must, followed by performing a chest radiograph (CXR) and sputum smear microscopy." (p2)',
      '"All patients should be routinely screened for HIV and diabetes mellitus." (p2)',
      '"PTB may show atypical features especially in advanced HIV infection. PLHIV with TB may not have cough, positive sputum smear microscopy or abnormal CXR." (p22)',
      'Children: "In children <5 years old, additional symptoms include anorexia, failure to thrive, poor feeding & decreased activities or playfulness." (Quick Reference, Key Message 3)'],
      next:'inv'},
    inv:{step:'First tests', items:[
      '"All patients suspected of having PTB should submit at least two sputum specimens for microscopic examination. When possible, at least one early morning specimen should be obtained as sputum collected at this time has the highest yield." (p2)',
      '"Chest radiography should be used as the primary imaging modality to aid the diagnosis and management of PTB." (p3)',
      '"Sputum should be sent for Xpert Ultra if smear negative pulmonary tuberculosis is suspected." (Recommendation 6, p9)',
      '"In patients suspected to have smear negative PTB, referral to a centre with experience in TB management is indicated." (p9)'],
      next:'notify'},
    notify:{end:'neutral', title:'Notify within 24 hours of diagnosis', items:[
      'Within 24 hours of diagnosis: the Ministry\'s Case Definitions for Infectious Diseases (4th edition, 2026, pp 94 and 114) and its notification form (Rev/2026)',
      'This guideline is older and prints seven days:',
      '"All patients with clinically diagnosed or bacteriologically confirmed tuberculosis must be notified under the Prevention and Control of Infectious Diseases Act, 1988 (Act 342) to the District Health Office. TB notification is mandatory within seven days of diagnosis and failure to notify is compoundable." (p2)'],
      links:[['#infection-alerts--notify','Notifying an infection: HKL\'s form']],
      gap:'Sources: MOH, Case Definitions for Infectious Diseases in Malaysia, 4th edition (2026), and notification form Rev/2026; CPG Management of Tuberculosis, 4th ed. (2021), p2.'},
    iso:{end:'neutral', title:'Isolation: the department\'s memo, not the CPG', items:[
      'The CPG has no section on isolation, airborne precautions or masks for a suspected patient. The department\'s suspected TB steps are on Infection alerts.',
      'The only related line: "Breastfeeding should be continued in lactating mothers because the amount of anti-TB drug in breastmilk is minimal. However, surgical mask should be used if the mother is infectious." (p20 to 21)'],
      links:[['#infection-alerts--tb','Suspected TB (department)']],
      gap:'Not in the source: infection control for a suspected patient. Follow the department\'s memo.'},
    adr:{step:'Reactions to TB drugs', items:[
      'Common reactions (Appendix 6, p83 to 84): isoniazid "Skin rash, jaundice, hepatitis, anorexia, nausea, abdominal pain, burning/numbness/tingling sensation in hands or feet"; rifampicin "Skin rash, jaundice, hepatitis, anorexia, nausea, abdominal pain, orange/red urine, flu syndrome (fever, chills, malaise, headache, bone pain)"; ethambutol "Visual impairment"; pyrazinamide "Skin rash, jaundice, hepatitis, anorexia, nausea, abdominal pain, joint pain".',
      '"In patients with suspected severe ADRs, full blood count, renal and liver function tests should be obtained. The presence of eosinophilia supports the diagnosis of drug hypersensitivity syndrome." (p58)',
      'Liver: "anti-TB treatment that contains RIF, INH or PZA must be stopped immediately when DILI is suspected." American Thoracic Society criteria: "in patients with symptomatic hepatitis, an ALT ≥3 times the upper limit of normal (ULN)"; "in patients without any symptoms, an ALT ≥5 times the ULN." (p60 to 61)',
      'Skin: "SCARs are potentially life-threatening and hence patients with suspected SCAR should be referred to dermatologists for co-management." (p60)',
      '"for mild to moderate ADR, treat the symptom and continue TB treatment." "for severe ADR, withhold or switch the anti-TB regimen." (p63)'],
      next:'adrq'},
    adrq:{q:'Is a severe reaction suspected?', hint:'Among them: drug-induced liver injury (DILI), and severe skin reactions (SCARs), "potentially life-threatening" (p60 to 61).', opts:[['Yes, or not sure','adrout'],['No: mild to moderate','adrmild']]},
    adrmild:{end:'neutral', title:'Mild to moderate: treat the symptom, continue TB treatment', items:[
      '"for mild to moderate ADR, treat the symptom and continue TB treatment." (p63)',
      '"All patients with ADR should be treated compassionately, offered symptomatic treatment & given reassurance of getting good medical care." (Quick Reference, p7)'],
      gap:'Source: CPG Management of Tuberculosis, 4th ed. (2021), p63 and its Quick Reference, p7. Not in the source: a drug or dose for the symptom, or when to review.'},
    adrout:{end:'refer', title:'Severe reaction: stop or switch, and refer', items:[
      '"Patients with suspected severe ADR, including DILI, should have their TB treatment stopped immediately or switched to an alternative anti-TB regimen. All patients with ADR should be treated compassionately, offered symptomatic treatment & given reassurance of getting good medical care. They should be referred to specialists for drug challenge/dechallenge or drug desensitisation when indicated." (Quick Reference, p7)',
      '"In anti-TB DILI, liver function should be monitored closely, and anti-TB drugs be reintroduced when the liver function becomes normal. Physicians/paediatricians with experience managing TB should be consulted." (p60 to 61)'],
      gap:'Source: CPG Management of Tuberculosis, 4th ed. (2021), p58 to 63 and Appendix 6. Not in the source: a drug or dose to treat a reaction, or admission criteria. Who takes the patient at HKL is under Still to confirm.'},
    ref:{end:'refer', title:'When the CPG says to refer', items:[
      '"In patients suspected to have smear negative PTB, referral to a centre with experience in TB management is indicated." (p9)',
      '"Patients who develop complications of PTB (e.g. bronchial stenosis or haemoptysis) need to be referred to respiratory physicians." (p8)',
      '"The management of TB in patients with chronic liver disease is challenging due to the risk of decompensated liver failure. These patients should be referred for specialist care." (p22)',
      '"Patients with severe IRIS should be referred to an Infectious Disease Physician for further management." (p26)'],
      gap:'Source: CPG Management of Tuberculosis, 4th ed. (2021), p8, 9, 22 and 26. The CPG\'s referral lines name specialists, not a route from the emergency department.'}
  },
  refs:['Malaysian Health Technology Assessment Section (MaHTAS), Ministry of Health Malaysia. Clinical Practice Guidelines: Management of Tuberculosis (Fourth Edition). Putrajaya: MaHTAS; 2021. e-ISBN 978-967-288-726-3. Quoted with the copyright acknowledgement to MaHTAS, unchanged.'],
  see:[['#infection-alerts','Infection alerts'],['#pneumonia','Community acquired pneumonia']]
};

/* Periodontal abscess, 2nd edition (Oral Health Division, MOH, December 2016): recognise it, spot systemic spread, antibiotics when indicated, refer */
P['perio-cpg'] = {
  title:'Dental (periodontal) abscess: CPG 2016', grp:'cpg', src:'CPG Management of Periodontal Abscess, 2nd ed. (Dec 2016)',
  ack:'the Oral Health Division (OHD), Ministry of Health Malaysia',
  lead:'The national guideline (December 2016) on periodontal abscess, the gum abscess beside a tooth: how it presents, the signs of systemic spread that send it to hospital, pain relief, when antibiotics are indicated and which, and dental review within 24 to 48 hours.',
  kw:'dental abscess tooth abscess toothache gum swelling gum abscess periodontal gusi bengkak sakit gigi bengkak gigi nanah gigi',
  start:'rec',
  nodes:{
    rec:{step:'Recognise a periodontal abscess', items:[
      '"Periodontal abscess (PA) is a common emergency in the dental clinic, being the third most prevalent emergency infection, after acute dento-alveolar abscesses and pericoronitis." (p1)',
      '"Acute periodontal abscess is a lesion that progresses dramatically in a short period to a crisis with severe pain, distress, and often with complaint of tooth elevation as well as tenderness on biting." (p4)',
      'Acute periodontal abscess, signs and symptoms (Table 2, p4): "Mild to severe discomfort"; "Localized red ovoid swelling"; "Periodontal pocket"; "Mobility"; "Tooth elevation in socket"; "Tenderness on percussion on biting"; "Exudation"; "Elevated temperature"; "Regional lymphadenopathy"; "Tenderness of the gingiva to palpation".',
      '"Presence of swelling, suppuration, deep periodontal pockets and bleeding on probing are the main clinical features of PA." (Key Message 2, p7)',
      'Extra-oral features may include "diffuse and tender extra oral swelling", "trismus" and "large fluctuant area, redness and sinus" (3.2, p6).'],
      next:'sys'},
    sys:{check:'any', q:'Any systemic involvement?', hint:'"Systemic involvement has been reported in some severe cases of periodontal abscess which include:" (3.1, p6). "A complaint of fever and discomfort due to regional lymphadenopathy indicates systemic spread of infection." (p4)',
      items:['fever','malaise','regional lymphadenopathy','leucocytosis','features that may indicate on-going systemic diseases, in particular compromised immune system'],
      opts:[['Systemic spread that is life threatening, or not responding to oral antibiotics','hosp'],['Systemic involvement, not life threatening','abx'],['None: localised','local']]},
    hosp:{end:'refer', title:'Refer to hospital immediately (Recommendation 3)', items:[
      '"Periodontal abscess with systemic spread which is life threatening or not responding to oral antibiotics should be referred to hospital immediately." (Recommendation 3, p17, Grade C)'],
      gap:'Source: CPG Management of Periodontal Abscess, 2nd ed. (2016), p17. The CPG is written for oral healthcare providers. Not in the source: airway, deep neck space infection, sepsis, intravenous antibiotics or admission. Which team takes the patient at HKL is under Still to confirm.'},
    abx:{step:'Systemic antibiotics, with drainage by the dentist', items:[
      '"Drainage and debridement with an adjunctive antimicrobial should be considered if there is systemic involvement." (6.1c, p17)',
      'Indications for systemic antimicrobials: "Patients with deep pockets, progressive or \'active\' disease, or specific microbiological profile. Situations where there is local spread. Systemic involvement is present such as lymphadenopathy, fever or malaise or when the infection is not well localised." (6.1c, p17)',
      '"The choice of antibiotics should be based on sound pharmacological and microbiological principles (Appendix 2). This antibiotic regime should be followed by debridement within 5 days." (6.1c, p17). The table is in the Antibiotics tab.',
      '"Analgesics should be prescribed to relieve pain. The selection of analgesic depends on the patient\'s history, allergy profile, and the level of discomfort. Options include a non-steroidal anti-inflammatory drug (NSAID) and/or an opioid analgesic." (6.1b, p17)'],
      next:'dent'},
    local:{step:'Localised: drainage by the dentist, and pain relief', items:[
      '"Mechanical debridement and drainage through the periodontal pocket without antibiotics is usually effective." (Key Message 3, p16)',
      '"Use of systemic antimicrobials as the sole treatment may ONLY be recommended if: there is a need for premedication. the infection is not well localised. adequate drainage cannot be achieved." (6.1c, p17)',
      '"Analgesics should be prescribed to alleviate pain." (Recommendation 4, p18, Grade C). Options include "a non-steroidal anti-inflammatory drug (NSAID) and/or an opioid analgesic" (6.1b, p17).'],
      next:'dent'},
    dent:{end:'refer', title:'Dental review within 24 to 48 hours', items:[
      '"Patients shall be reviewed after 24-48 hours to evaluate resolution of abscess. The definitive treatment should be carried out once the acute phase has resolved." (6.1c, p17)',
      '"For patients treated with antibiotics, drainage and debridement should be carried out within 5 days." (Recommendation 3, p17, Grade C, Development Group\'s consensus)',
      '"Diabetic patients with acute symptoms should be given prompt treatment." (Recommendation 4, p18, Grade C)'],
      gap:'Source: CPG Management of Periodontal Abscess, 2nd ed. (2016), p16 to 18. Not in the source: a named analgesic or dose, advice for the patient, or how the emergency department books a dental review. The department\'s dental referral route is under Still to confirm.'}
  },
  notes:[{l:'Antibiotics', notes:[
    {h:'Recommended oral antimicrobials (Appendix 2, p26)', src:'CPG Management of Periodontal Abscess, 2nd ed. (OHD, MOH, December 2016)',
     table:{head:['Antibiotics','Dose','Duration','Note'], rows:[
      ['Not allergic to penicillin: Metronidazole','400mg PO q8h','5 or 7 days','1. Contraindicated for pregnant patients 2. Alcohol consumption is prohibited'],
      ['Amoxycillin','500 mg PO q8h','5 or 7 days',''],
      ['Amoxycillin and Metronidazole','500 mg PO q8h / 200 mg PO q8h','5 or 7 days','For Aggressive Periodontitis: Amoxycillin 500 mg PO q8h and Metronidazole 400 mg PO q8h, 7 days (NAG 2015)'],
      ['Amoxycillin/clavulanate (Augmentin)','500/125 mg PO q8h','5 or 7 days','Augmentin is only recommended for spreading infections and infections of fascial spaces (with/without systemic signs) (NAG 2015)'],
      ['Allergic to penicillin: Erythromycin','250 mg PO q6h','5 or 7 days','May increase levels of anticoagulants, antiepileptics, antipsychotics, anxiolytics/hypnotics, cyclosporine, theophylline'],
      ['Clindamycin','150/300 mg PO q6h','5 or 7 days',''],
      ['Doxycycline','100 mg PO q12h','7,10 or 14 days','Caution in pregnant patients, breast-feeding women, and children under 12 years old'],
      ['Azithromycin','500 mg PO q24h','3 consecutive days','']]},
     items:['As printed: the amoxycillin and metronidazole row prints metronidazole 200 mg, where the metronidazole row and the aggressive periodontitis note print 400 mg. Which applies is under Still to confirm.',
       'The table prints its sources as "Herrera D et al 2002, Herrera D et al 2000, Bascones MA et al 2004; PV Patel 2011, NAG 2015". Whether the department follows this table or the current National Antimicrobial Guideline is under Still to confirm.']}]},
    {l:'How it differs', notes:[
    {h:'Other dental causes of pain and swelling (Table 3, p9 to 15)', src:'CPG Management of Periodontal Abscess, 2nd ed. (OHD, MOH, December 2016)', items:[
      'Gingival abscess: "Localized purulent infection involving marginal gingiva"; "History of recent trauma"; "NO periodontal pocketing".',
      'Periapical abscess: "Located over root apex"; "Non-vital tooth"; "Large caries with pulpal involvement"; "History of sensitivity to hot or cold food"; "NO sign / symptoms of periodontal disease".',
      'Cracked tooth syndrome: "History of pain on mastication"; "Crack line noted on the crown"; "Vital tooth".',
      '"Treatment of periodontal abscess does not differ substantially from other odontogenic abscesses." (p16)']}]}],
  refs:['Oral Health Division, Ministry of Health Malaysia. Management of Periodontal Abscess (Second Edition). Putrajaya: OHD; December 2016. ISBN 978-967-0769-80-6. Quoted with the copyright acknowledgement to OHD, unchanged.'],
  see:[['#avulsed-tooth-cpg','Knocked-out permanent front tooth'],['#pain','Pain management (ebook)']]
};

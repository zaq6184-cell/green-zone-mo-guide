# Search words for the ebook's pathways (30 Nov 2026)

At Krishna's "All seven" (the search and system review of 30 Nov 2026). The ebook's pathways are short and name the diagnosis,
so the words a doctor types were missing from them: "palpitations", "cough", "loin" and "flank" appeared in none. These words
are **search words only** (`KW_PATH` in `src/parts/engine.js`): they make a page come up when typed, and change nothing on the
page (rule 8). Nothing here is clinical content.

Two kinds, for Krishna's eye:

- **Same thing (s):** another name for what the page covers.
- **Points to (p):** a presentation that should bring up this page. These are the guide's judgement of where a doctor would
  look first, not a diagnosis. Strike any that would mislead.

| Page | Same thing (s) | Points to (p) |
|---|---|---|
| Abdominal pain | abdo pain, tummy pain, stomach ache, belly pain | |
| Acute gastroenteritis (adult) | gastro, stomach flu | diarrhoea, vomiting, loose stools, food poisoning |
| Biliary disease | gallstones, gallbladder, cholecystitis, biliary colic | right upper quadrant, RUQ |
| Acute cellulitis | skin infection | red swollen leg |
| Renal colic | kidney stone, ureteric colic, urolithiasis | loin pain, flank pain, haematuria, blood in urine |
| Mild traumatic brain injury | head injury, concussion, head trauma | fall, hit head |
| Acute behavioural disturbance | agitation, aggressive, violent | agitated |
| Acute coronary syndrome | heart attack, NSTEMI, STEMI, angina | |
| Anaphylaxis | allergic reaction, allergy | angioedema, swollen lips, adrenaline |
| Bronchial asthma | wheeze, wheezing, asthma attack | |
| Community acquired pneumonia | chest infection, LRTI | cough, fever |
| CVA and TIA | stroke, mini stroke | weakness on one side, numbness, facial droop, slurred speech |
| Deep vein thrombosis | leg clot, blood clot | calf swelling, swollen calf, swollen leg |
| Heart failure | CCF, CHF, fluid overload | swollen ankles, orthopnoea, breathless |
| Hypertensive urgency | high blood pressure, hypertension | |
| Hyperglycaemia | high sugar, high glucose, HHS | |
| Hypoglycaemia | hypo, low sugar, low glucose | |
| Pain management | analgesia, painkiller | |
| Paracetamol overdose | panadol overdose | |
| Supraventricular tachycardia | tachycardia | palpitations, racing heart, fast heart rate |
| Syncope | faint, fainted, fainting, blackout | |
| Acute scrotal pain | testicular pain, testis, testicle, torsion | |
| Blood tests (department) | | tube, bottle |
| Animal bites and rabies | dog bite, cat bite | scratch |
| Dizziness, headache and back pain: red flags | headache | |

Left out on purpose: "collapse" (it put Syncope above Code Blue), "DKA" (it moved the T2DM CPG's DKA step from first), "hives" and "urticaria" (the guide has no urticaria page, and pointing them at Anaphylaxis would hide
the "may not be covered" note).

Malay and shorthand search aliases added the same day (`ALIASES`, each pointing at the guide's own words): bengkak kaki,
kencing berdarah, batuk, berdebar, gula tinggi, bahan kimia, sakit kepala, sakit belakang, demam, CTB (CT brain). The alias
"CVA" to "stroke" was removed: the ebook's own title is "CVA and TIA". The Malay words need Krishna's eye, as before.

Measured with `src/search-set.js`, with smart search ready. A right page first, and in the top three:

| | Pushed page | This build |
|---|---|---|
| Review set (186, written during the review) | 141 and 164 | 159 and 177 |
| First separate reader's set (42; its misses were then looked at, so it is tuned too) | 20 and 28 | 34 and 40 |
| Second separate reader's set (40; scored once each, nothing changed after) | 18 and 24 | 22 and 27 |

The third line is the fair measure: a modest gain, and none of its 40 got worse. Three searches moved down a place or two:
"sakit kepala teruk" (first to third: the dengue CPG's Malay leaflet, which uses those words, comes first), "bp 200" and "blood
tube colour" (second to third). Still finding nothing useful, mostly searches written as a sentence: "thirsty peeing a lot",
"chest tightness when walking", "yellow eyes pain after fatty meal", "boil on buttock", "old lady fell cant stand", "child fever
3 days rash", "mulut herot", "lemah separuh badan", "gatal seluruh badan lepas makan", "asma attack", "ketoacidosus",
"took 20 panadol" (the drug card shows paracetamol) and "which tube for crp".

## Added on 7 Dec 2026 (the search round), for Krishna's eye

Search words only, as above (rule 8). Each came from a search of 30 Nov 2026 that still missed.

**Malay and everyday words** (`ALIASES` in `engine.js`: typing the word searches the guide's own word):

| Typed | Searches for | Check |
|---|---|---|
| asma, serangan asma | asthma | |
| mulut herot, muka herot | stroke | facial droop |
| separuh badan, lemah separuh | stroke | weakness of half the body |
| gatal seluruh badan | anaphylaxis | itch all over: is anaphylaxis the page to open first? |
| tangan | hand | so "patah tangan" opens the hand films |
| boil, bisul | skin abscess | the cellulitis page mentions abscess; no page is about abscess itself |
| bp | blood pressure | |
| sugar low, sugar very low / sugar high, sugar very high | hypoglycaemia / hyperglycaemia | |
| a tablet count: "took 20", "makan 30 biji", "20 tablets" | overdose | |

**Search words on pages** (`KW_MORE` and `KW_PATH`):

| Page | Added | Kind |
|---|---|---|
| Venous thromboembolism CPG | pulmonary embolism | same thing |
| Gout CPG | big toe, swollen toe | points to |
| Green Zone rules | triage, MTS | same thing |
| Geriatric hip fracture CPG | cannot stand, cant stand, unable to stand, old lady, elderly | points to |
| Dengue CPG | warning signs | points to (so it leads the Green Zone dengue rule, as "Follow dengue cpg" asks) |
| Acute coronary syndrome | chest tightness | points to |
| Biliary disease | jaundice, yellow eyes, fatty meal | points to |
| Hyperglycaemia | ketoacidosis; thirsty, thirst, peeing, polyuria | same thing; points to |
| Acute cellulitis | abscess | points to |

**How search works now** (no words needed, so nothing to check): a number or reading typed with words ("sugar 1.8", "bp
190/110") is searched by its words when nothing has the number, and the note says so; several Malay words are applied together
("demam dan batuk" is fever and cough); more small joining words are left out ("on", "after", "when"); a word ending is taken
off to the guide's whole word ("suturing" is suture); the words typed together in a title or a page's search words count for
more; and when no page has every word, the pages with all but one show, said in the note.

Measured on 7 Dec 2026, a right page first and in the top three:

| | Before | After |
|---|---|---|
| Review set (186) | 160 and 177 | 166 and 181 |
| First separate reader's set (42, tuned) | 34 and 40 | 38 and 42 |
| Second separate reader's set (40; its misses were looked at this time, so it is tuned now) | 22 and 27 | 32 and 38 |
| This round's own set (44, written before any change by the session that made them, so not independent; scored once before and once after) | 21 and 26 | 24 and 30 |

Every search right first before is still right first. On this round's set one search moved down ("fever 5 days body ache",
second to fourth), and these still find nothing useful: "wants to kill himself", "bengkak bibir", "dada sakit macam ditekan",
"breathless lying flat", "hit by motorbike walk in", "kena sengat lebah", "seizure" and "very drowsy elderly" (the guide has no
page on seizures).

## Added on 26 and 27 Dec 2026, for Krishna's eye

Search words only (rule 8): each points at the guide's own words and says nothing itself.

**A reading typed with its name** (`READS` in `engine.js`). It opens the page whose own printed limit it crosses; the test checks that the limit is still printed there. Between the limits nothing changes. With a child's age or word in the search, a vital sign goes to PEWS+ instead, never to an adult's limit.

| Typed | Opens | The limit, as that page prints it |
|---|---|---|
| sugar, glucose, dxt, cbg, gula under 3.9, or over 11 | Hypoglycaemia; Hyperglycaemia | "BG under 3.9 mmol/L"; "random BG over 11 mmol/L" (ebook) |
| bp over 180, or over 110 diastolic | Hypertensive urgency | "BP over 180/110 mmHg" (ebook) |
| hr, pulse, nadi over 150 | SVT | "Heart rate over 150 bpm" (ebook) |
| k, potassium, kalium over 5.2, or under 3.5 | High potassium; Low potassium | "above 5.2 mmol/L (LITFL)"; "Below 3.5 mEq/L" |
| na, sodium under 135 | Low sodium | "Below 135 (WikEM" |
| temp, suhu 38 or more | fever pages, dengue first; a child's: paracetamol by weight | "Fever >= 38 C" (sore throat CPG) |
| any other hr, bp, rr, spo2 | MTS 2022: level from vital signs | the calculator reads the printed table |

**A number asked for** ("pharmacy number", "ct scan number", "nombor farmasi"): the guide's own numbers and the ED extension list first. If it holds none ("lab extension"), it says so and puts the list first.

**Words for a topic:**

| Typed | Searches for | Check |
|---|---|---|
| wants to kill himself, herself, myself; self harm; cederakan diri | suicide risk | |
| mva, rta, motorbike, hit by; kemalangan, eksiden, langgar, jatuh motor | trauma walk-ins | |
| slurring, weak arm, arm weakness, face droop; cakap pelat, tangan lemah, kebas sebelah | stroke | is "kebas sebelah" (numb on one side) right here? |
| bee, wasp, insect sting; sengat lebah, tebuan | anaphylaxis | a sting with no reaction also lands there |
| breathless lying flat | heart failure | |
| breathless, sesak nafas | also asthma and pneumonia | the PE step stays first |
| aggressive or violent patient, mengamuk | behavioural disturbance | |
| severe headache, sakit kepala teruk | red flags, headache | |
| fever | dengue first | |
| dada sakit; scald, scalded; luka; terkehel, popped out; batuk berdarah; anak | chest pain; burn; wound; dislocation; haemoptysis; child | |
| tertelan duit syiling, tertelan bateri | swallowed coin, swallowed battery | |
| fitting now, still fitting, status epilepticus | the child's seizure drug doses | the guide has no adult seizure page |
| sawan, sawan demam; batuk menyalak; kurang air; tempang; ubat demam; budak, bayi, kanak-kanak | seizure, febrile seizure; croup; dehydration; limping; paracetamol; child, baby | |
| early warning, triage score, paed triage; triaj, tahap triaj; nafas laju, nadi laju | PEWS+; triage; fast breathing, fast heart rate | |
| panadol syrup, sirap pcm | the child's paracetamol | |

A word said twice, as Malay does ("muntah-muntah"), is read once.

**What comes later:** children's pages wait behind the adult ones unless the search names a child or an age under 13; the triage course's case discussions wait unless a case is asked for; a room's extension waits behind a page of the same name ("tent").

**Measured** (right page first, and in the top three; the live build of 24 Dec, then this one): the review set of 220, 199 and 214, then 208 and 216; the first reader's 42, 39 and 42, then 41 and 42; the second reader's 40, 32 and 38, then 35 and 40; the 44 of 7 Dec, 27 and 33, then 39 and 42; this round's own 60, 10 and 11, then 58 and 60. Those lists had all been looked at, so 50 more were written before they were run and scored once: 30 and 42 on the live build, 36 and 44 on this one. That is the honest gain. Their misses were then looked at too (46 and 50 now). Not one search that was right first before has been lost.

Still weak: "sepsis" and "seizure" (no adult page of their own), "which tube for crp" and "blood tube colour" (the guide prints no test for each tube), "bilik rawatan".


## 27 Dec 2026, part 2: a child's medicines

Search words only (rule 8). Malay: "sirap antibiotik" (a child's medicines by mouth), "ubat antibiotik" and "antibiotik" (antibiotic). English: "antibiotic syrup", "syrup antibiotic", "febrile infant", "febrile neonate". Each medicine is found by its name and by the brand PEMCalc or the ward uses: Augmentin, Unasyn, Bactrim, EES, Tamiflu, Panadol, Motilium.

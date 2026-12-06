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

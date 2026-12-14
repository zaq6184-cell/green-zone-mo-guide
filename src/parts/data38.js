/* ================= 14 Dec 2026: testicular torsion and the TWIST score =================
   At Krishna's "Research on testicular torsion and the twist score. After incoperate into the guide" (14 Dec 2026).
   Teaching facts from the open-licence sites he admitted on 26 Nov 2026 (WikEM, RCEMLearning, LITFL, St Emlyn's), in the
   guide's own words, each credited, every number read on its page (sources/edu/torsion.md). The MOH Paediatric Protocols for
   Malaysian Hospitals lead for children where they speak: the 4th edition (2018, 2nd print 2019) prints no reproduction terms,
   so it is in the guide's own words with its page; the 5th edition (2025) carries a foreword covered by standing rule 3, so it is
   cited only, with no page or figure copied.
   The TWIST score as the Alvarado score was built on 16 Nov 2026: its five items and points from the derivation abstract
   (Barbosa 2013), confirmed with its bands in the full text of Manohar 2018 (PMC, CC BY-NC-SA 3.0) and Tobu 2025 (PMC, CC BY 4.0);
   every other figure from an abstract, labelled so (sources/edu/twist.md). The derivation paper's 2014 erratum was not read.
   No cut-off is chosen for the department: each is given with its source, and the choice is under Still to confirm.
   The ebook's Acute scrotal pain pathway (pp 59 to 63) stays the department's route (rule 5); nothing here changes it. */
const TT_READ = '14 Dec 2026';
const tsrc = t => 'Source: ' + t + '. In the guide\'s own words; read ' + TT_READ + '.';
const T_WT = 'WikEM, Testicular torsion', T_WA = 'WikEM, Torsion of testicular appendage', T_WU = 'WikEM, Ultrasound: testicular', T_WE = 'WikEM, Epididymitis';
const T_RT = 'RCEMLearning, Testicular pain (K Bateman, reviewed 13 Dec 2024)', T_RB = 'RCEMLearning blog, Male urological issues in the ED (R Greig, 2020; the page says it has not yet been formally reviewed)', T_RC = 'RCEMLearning blog, Abdominal pain in children (S Stew, 2024)';
const T_LE = 'LITFL, Epididymo-orchitis (2025)', T_LU = 'LITFL, Ultrasound Case 065 (J Rippey)', T_LN = 'LITFL, Network Five: Paediatrics, part 2 (2021)';
const T_SP = 'St Emlyn\'s, Paediatric point of care ultrasound, part I (P Hulme, 2023)', T_SM = 'St Emlyn\'s, MLA revision guide, chapter 6', T_ST = 'St Emlyn\'s, Paeds tips you won\'t find in books (N May, 2014)';
const T_PP4 = 'MOH, Paediatric Protocols for Malaysian Hospitals, 4th ed. (2018, 2nd print 2019), chapter 103, The Acute Scrotum, pp 569 to 570', T_PP5 = 'MOH, Paediatric Protocols for Malaysian Hospitals, 5th ed. (2025), chapter 108 (cited only)';
const TW_BAR = 'Barbosa JA et al. J Urol 2013;189:1859-64 (abstract)', TW_MAN = 'Manohar CS et al. Urol Ann 2018;10:20-23 (full text)';
const TT_EBOOK = [['#scrotal-pain','Ebook: acute scrotal pain (pp 59 to 63)']];

P['testicular-torsion'] = {
  title:'Acute scrotum: teaching notes and the TWIST score', grp:'cpg', own:true, isnew:true,
  src:'WikEM, RCEMLearning, LITFL and St Emlyn\'s, in the guide\'s own words; MOH Paediatric Protocols; the TWIST papers',
  lead:'Teaching notes on testicular torsion from open educational sources and the MOH paediatric protocols, and the TWIST score with what its studies found, read on 14 Dec 2026. The department\'s route is the ebook\'s Acute scrotal pain pathway, where the ED medical officer examines the patient no later than 30 minutes from arrival.',
  kw:'twist score workup ischaemia ischemia scrotum scrotal acute scrotum testes blue dot appendix testis appendage hydatid detorsion manual detorsion open the book cremasteric reflex prehn bell clapper intermittent salvage orchidopexy orchidectomy',
  start:'menu',
  nodes:{
    menu:{q:'What do you need?', hint:'The ebook\'s pathway stays the department\'s route (pp 59 to 63): patients over 12 years go to urology and under 12 to paediatric surgery (p61), and no acute testicular pain goes home from the Emergency Department before an Emergency Physician, urologist or paediatric surgeon has seen it (p63).',
      opts:[
        ['Could this be torsion? The signs and their limits','signs'],
        ['TWIST score','twist'],
        ['Ultrasound: when, and its limits','us'],
        ['The clock: time and the testis','time'],
        ['Waiting for the surgeon: pain relief and manual detorsion','wait'],
        ['The twisted appendix testis (blue dot)','app']]},

    signs:{end:'neutral', title:'Testicular pain: the signs and their limits', items:[
      'Assume torsion in testicular pain until it is proven otherwise; it must be confidently excluded before another diagnosis is made (RCEM; LITFL: if in doubt, assume torsion)',
      'Typical: sudden, severe pain in one testis with nausea or vomiting (WikEM, RCEM); no fever or urinary symptoms until later (MOH paediatric protocols, p569)',
      'Sudden onset alone does not decide it: it was seen in 90% of torsions, but also in 69% of appendix torsions, 58% of epididymitis and 78% of normal scrotums (RCEM)',
      'It can present as lower abdominal pain: ask about the scrotum and examine it in every male with abdominal pain (WikEM, RCEM); in children too (St Emlyn\'s)',
      'Two peaks: the first year of life and puberty (WikEM), neonates and after puberty (RCEM); it can happen at any age, though less often in the elderly (RCEM); about half start during sleep (WikEM)',
      'On examination: a swollen, tender testis riding high and lying across, transverse or horizontal (WikEM, RCEM); the spermatic cord swollen, shortened and tender (MOH paediatric protocols, p569)',
      'Cremasteric reflex (stroke the inner thigh; the testis on that side should rise): usually absent in torsion, and WikEM gives its absence 99% sensitivity; but a reflex that is present does not rule torsion out (RCEM, St Emlyn\'s)',
      'Prehn\'s sign: lifting the scrotum in theory eases the pain of epididymitis but not of torsion (RCEM); it is unreliable for excluding torsion (St Emlyn\'s) and does not rule it out (WikEM)',
      'No single feature of the history or examination rules torsion out (RCEM, St Emlyn\'s); children often lack the textbook signs (RCEMLearning blog, 2024)',
      'Earlier episodes of pain that settled on their own suggest intermittent torsion (WikEM, RCEM)',
      'Examine with consent and a chaperone (RCEM)'],
      links:[...TT_EBOOK, ['#testicular-torsion--twist','TWIST score'], ['#calc-twist','TWIST calculator']],
      gap:tsrc(T_RT + '; ' + T_WT + '; ' + T_WE + '; ' + T_LE + '; ' + T_SM + '; ' + T_ST + '; ' + T_RC + '; ' + T_PP4)},

    /* TWIST: items and points from the derivation abstract (row 1), the same items, points and bands in Manohar's full text (rows 4, 10, 15) */
    twist:{check:'score', q:'TWIST score: tick what applies', hint:'Barbosa et al., J Urol 2013 (derived in children, examined by urologists; abstract read; a 2014 erratum to it was not read): five findings, 0 to 7 points. Bands 0 to 2, 3 to 4 and 5 to 7 as printed in the full text of Manohar et al., Urol Ann 2018. Studies disagree on the low band: some say it rules torsion out (Barbosa 2013 and 2021; Sheth 2016 at 0), others found torsion in it (Manohar 2018; Hisamatsu 2022) and advise using the score to sort risk only (Nakamura 2026). In this guide no score sends a patient home: the ebook\'s pathway stays the department\'s route.',
      items:[['Testicular swelling', 2], ['Hard testicle', 2], ['Absent cremasteric reflex', 1], ['Nausea or vomiting', 1], ['High-riding testis', 1]],
      suggest:s => s >= 5 ? 2 : s >= 3 ? 1 : 0, opts:[['Score 0 to 2','tw0'],['Score 3 to 4','tw3'],['Score 5 to 7','tw5']]},
    tw0:{end:'neutral', title:'TWIST 0 to 2: lower risk, not ruled out', items:[
      'The ebook still applies: no acute testicular pain goes home before an Emergency Physician, urologist or paediatric surgeon has seen it (p63)',
      'Some studies found torsion in this band: 2 of 45 torsions (Manohar 2018) and 1 of 15 (Hisamatsu 2022, abstract); a meta-analysis counted 1.6 missed torsions per 100 presentations (Qin and Qu 2022, abstract)',
      'Use it to sort risk, not to exclude torsion (Nakamura 2026, abstract)',
      'In the derivation the negative predictive value was 100% at the cut-off of 2 (Barbosa 2013, abstract)'],
      links:TT_EBOOK, gap:'Barbosa JA et al. J Urol 2013;189:1859-64; Hisamatsu E et al. J Pediatr Urol 2022;18:684-90; Qin KR, Qu LG. J Urol 2022;208:62-70; Nakamura T et al. Emerg Med J 2026;43:334-40 (abstracts); Manohar CS et al. Urol Ann 2018;10:20-23.'},
    tw3:{end:'neutral', title:'TWIST 3 to 4: intermediate', items:[
      'The derivation authors would use an ultrasound only for this band (Barbosa 2013, abstract); in a meta-analysis its sensitivity was 0.922 and specificity 0.682, which the authors read as a need for an ultrasound (Qin and Qu 2022, abstract)',
      'In the ebook\'s pathway a scan appears only on the semi-urgent route (pain not under 6 hours), marked "+/-", and is ordered only by the primary team (pp 59, 61)',
      'The teaching sources agree that imaging must not delay the surgical opinion (see Ultrasound)'],
      links:[...TT_EBOOK, ['#testicular-torsion--us','Ultrasound: when, and its limits']], gap:'Barbosa JA et al. J Urol 2013;189:1859-64; Qin KR, Qu LG. J Urol 2022;208:62-70 (abstracts).'},
    tw5:{end:'refer', title:'TWIST 5 to 7: high risk', items:[
      'In the derivation the positive predictive value was 100% at the cut-off of 5 (Barbosa 2013, abstract); at a cut-off of 5 a meta-analysis found sensitivity 0.71, specificity 0.97 and a positive predictive value of 90.2% (Choudhury 2023, abstract)',
      'Lower in other studies: 61.1% in the high band (Hisamatsu 2022) and 63% at 5 or more (Nakamura 2026), both abstracts',
      'Sheth 2016 (abstract) concluded that high-risk patients (cut-off 6) can proceed directly to surgery; whether that applies here is under Still to confirm',
      'Follow the ebook: over 12 years to urology, under 12 to paediatric surgery (p61), urgently when the pain began under 6 hours'],
      links:[...TT_EBOOK, ['#scrotal-pain--urgent','Ebook: urgent referral, pain under 6 hours']], gap:'Barbosa JA et al. J Urol 2013;189:1859-64; Choudhury P et al. Pediatr Surg Int 2023;39:137; Hisamatsu E et al. J Pediatr Urol 2022;18:684-90; Nakamura T et al. Emerg Med J 2026;43:334-40; Sheth KR et al. J Urol 2016;195:1870-6 (abstracts).'},

    us:{end:'neutral', title:'Ultrasound: never before the surgical opinion', items:[
      'Do not delay the urology or surgical opinion, or the operation, for imaging (WikEM, RCEM, LITFL, St Emlyn\'s); the MOH paediatric protocols (5th ed.) explore at once, without colour Doppler, when suspicion is high',
      'An ultrasound is for equivocal cases (WikEM, RCEM); in the UK only for late presenters with an unclear diagnosis, under senior review (RCEM)',
      'Blood flow on the scan does not exclude torsion: some flow can remain during torsion (LITFL), and a testis with increased flow may have twisted and untwisted (WikEM, LITFL)',
      'Colour Doppler in the MOH paediatric protocols: 85% sensitivity and 100% specificity, highly operator dependent (4th ed., p570)',
      'In small children Doppler often finds no flow in normal testes (RCEM)',
      'Blood tests and urine do not settle it: the white cell count may be raised in torsion and in epididymitis (RCEM); the urine is normal in torsion (MOH paediatric protocols, p570)',
      'The ebook prints its own figures for the urgent scrotal ultrasound (sensitivity 96 to 100%, specificity 84 to 95%), ordered by the primary team: where they differ is under Still to confirm'],
      links:[...TT_EBOOK, ['#scrotal-pain--semi','Ebook: semi-urgent referral and the scan']],
      gap:tsrc(T_WT + '; ' + T_WU + '; ' + T_RT + '; ' + T_LU + '; ' + T_SM + '; ' + T_PP4 + '; ' + T_PP5)},

    time:{end:'refer', title:'The clock: time and the testis', items:[
      'Failure to untwist the testis within 6 hours leads to necrosis (MOH paediatric protocols, p569)',
      'Testes saved differ by source: 90 to 100% when explored within 6 hours of onset, 50% with symptoms over 12 hours and typically under 10% at 24 hours or more (RCEM); 90 to 100% under 6 hours, 20 to 50% at 6 to 12 hours and 0 to 10% after 24 hours (WikEM, torsion page), or near 100% within 6 hours, 70% at 6 to 12 and 20% at 12 to 24 (WikEM, ultrasound page); 83% if explored within 5 hours and 20% after 10 hours (MOH paediatric protocols, p570)',
      'Explore even when the diagnosis is late (RCEM)',
      'The ebook\'s clock: the MO examines within 30 minutes of arrival; with pain under 6 hours, an urgent referral, seen within 30 minutes of referral, and an emergency operation within 1 hour of review'],
      links:[...TT_EBOOK, ['#scrotal-pain--urgent','Ebook: urgent referral (and its referral clock)']],
      gap:tsrc(T_PP4 + '; ' + T_RT + '; ' + T_WT)},

    wait:{end:'refer', title:'Waiting for the surgeon', items:[
      'Give analgesia and antiemetics while waiting (RCEM); no source read gives a dose for this, so use the department\'s analgesia',
      'Manual detorsion is a temporary measure while waiting for surgery, for when the surgeon is not immediately available; the operation is still needed, as without it it is difficult to tell whether detorsion has worked (WikEM; RCEM: only a temporary measure)',
      'How, by source: from medial to lateral, "open the book", 180 degrees, repeated 2 to 3 times, and the other way if the pain gets worse (WikEM); medial to lateral, usually at least 360 degrees, with strong analgesia, sedation or a nerve block as needed (RCEM)',
      'Neither the MOH paediatric protocols nor the ebook describe manual detorsion: whether, and by whom, it is done here is under Still to confirm',
      'Ideally, tell the patient before the operation that the testis may have to be removed (RCEM)',
      'At operation (MOH paediatric protocols): a viable testis is untwisted and both sides fixed; one that is not viable is removed and the other side fixed (p570)'],
      links:[...TT_EBOOK, ['#pain','Ebook: pain']],
      gap:tsrc(T_RT + '; ' + T_WT + '; ' + T_PP4)},

    app:{end:'neutral', title:'The twisted appendix testis (blue dot)', items:[
      'More common before puberty (RCEM): most often 7 to 14 years (WikEM), 8 to 10 years (MOH paediatric protocols, p570)',
      'The pain is milder and more gradual, at one point of the testis (WikEM); the MOH protocols describe a sudden pain, mild at first and then increasing',
      'A hard, tender nodule of 2 to 3 mm at the upper pole, which may show as a blue dot on transillumination: highly specific but not sensitive (WikEM), hard to see (RCEM); the MOH protocols call the tender blue spot pathognomonic',
      'It does not harm the testis, and the pain settles in about a week (RCEM) or 7 to 10 days (WikEM) with NSAIDs, ice and support',
      'It is a diagnosis of exclusion (RCEM): the MOH protocols manage it without an operation only when the diagnosis is sure, and explore if unsure (p570). In the ebook no acute testicular pain goes home before an Emergency Physician, urologist or paediatric surgeon has seen it (p63)'],
      links:TT_EBOOK,
      gap:tsrc(T_WA + '; ' + T_RT + '; ' + T_PP4)}
  },
  notes:[
    {l:'TWIST: the studies', notes:[
      {h:'The score', src:TW_BAR + '; ' + TW_MAN, items:['Five findings: testicular swelling 2, hard testicle 2, absent cremasteric reflex 1, nausea or vomiting 1, high-riding testis 1; 0 to 7 in all','Derivation: 338 children with an acute scrotum, 51 with torsion, examined by a urologist (Barbosa 2013, abstract). The abstract prints the cut-offs as "2 and 5"; the bands 0 to 2, 3 to 4 and 5 to 7 are as Manohar 2018 and Tobu 2025 print them','No source read defines how "hard", "swelling" or "high riding" are judged']},
      {h:'Other cut-offs', src:'Abstracts, read ' + TT_READ, items:['Sheth 2016: 0, 1 to 5 and 6 to 7, from ROC analysis, scored by emergency medical technicians in 128 children (positive predictive value 93.5%, negative predictive value 100%)','Frohlich 2017: a score of 7 in 258 boys of 3 months to 18 years, scored by paediatric emergency providers: specificity 100%; agreement between examiners only fair (kappa 0.39)','WikEM prints its own bands (over 5, under 2, and 2 to 5), unlike every paper read: not used']},
      {h:'Adults', src:'Abstracts, read ' + TT_READ, items:['Derived and mostly tested in children; there are two small adult-only studies (Manohar 2018 included patients up to 28 years, Tobu 2025 from 1 to 42)','Barbosa 2021: 68 adults (median age 24.9, half with torsion), scored by a general surgeon: 2 or less, negative predictive value 100%; 5, positive predictive value 90%; 6 or more, 100%','Schultz-Swarthfigure and Kelly 2025 (an Australian ED, retrospective, only patients with an ED working diagnosis of torsion; 54 patients, 13 torsions): a score of 6 to 7, positive predictive value 80% (95% CI 38 to 96%)']},
      {h:'Should it be used?', src:'Read ' + TT_READ, items:['For: Qin and Qu 2022 (meta-analysis, abstract) found the 0 to 2, 3 to 4, 5 to 7 bands the most accurate (area under the curve 0.924)','Cautious: LITFL (Network Five, 2021) finds not enough evidence to rely on it alone, and asks for the surgeon on any suspicion','No better than ED doctors\' clinical judgement in one paediatric ED (Wilson 2026, abstract: area under the curve 0.768 for the score against 0.866 for the doctors\' suspicion)','An RCEMLearning blog (2020, unreviewed) does not recommend scoring systems']}]},
    {l:'Where the sources differ', notes:[
      {h:'Torsion', src:'Read ' + TT_READ, items:['Testes saved by time: RCEM, WikEM and the MOH paediatric protocols each print different figures (see The clock); an RCEMLearning blog (2020, unreviewed) says to ignore the 6-hour cut-off, as torsions have been saved 12 to 24 hours after onset','Manual detorsion: 180 degrees repeated 2 to 3 times (WikEM), at least 360 degrees (RCEM), 1 to 2 turns (RCEMLearning blog)','Doppler: LITFL\'s epididymo-orchitis page says a Doppler scan excludes torsion; its ultrasound case and WikEM say flow does not exclude it','The blue dot: highly specific, not sensitive (WikEM); pathognomonic (MOH paediatric protocols)','The MOH protocols, 4th and 5th editions: the 4th puts the abnormal lie on the other testis, the 5th on the palpable testis; the 5th explores without colour Doppler when suspicion is high']}]},
    {l:'Sources', notes:[
      {h:'Educational sources (admitted 26 Nov 2026, facts only)', src:'Read ' + TT_READ, items:['WikEM: Testicular torsion; Torsion of testicular appendage; Ultrasound: testicular; Epididymitis (CC BY-SA 4.0)','RCEMLearning: Testicular pain (reference, reviewed Dec 2024); the blogs Male urological issues in the ED (2020, unreviewed) and Abdominal pain in children (2024) (CC BY-NC 3.0 UK)','LITFL: Epididymo-orchitis; Ultrasound Case 065; Network Five: Paediatrics (CC BY-NC-SA 4.0)','St Emlyn\'s: Paediatric point of care ultrasound, part I; MLA revision guide, chapter 6; Paeds tips you won\'t find in books (CC BY-NC-SA 4.0)']},
      {h:'Malaysian sources', src:'MOH', items:[T_PP4 + ': no reproduction terms printed, so in the guide\'s own words', T_PP5 + ': cited only, with no page or figure copied']},
      {h:'The TWIST papers', src:'Read ' + TT_READ, items:['Read in full, except their tables and figures: Manohar CS et al. Urol Ann 2018;10:20-23 (CC BY-NC-SA 3.0); Tobu S et al. Cureus 2025;17:e98125 (CC BY 4.0)','Abstracts only: Barbosa 2013 (the derivation) and its 2014 erratum (not read); Sheth 2016; Frohlich 2017; Barbosa 2021; Schultz-Swarthfigure 2025; Hisamatsu 2022; Qin and Qu 2022; Choudhury 2023; Nakamura 2026; Wilson 2026']}]}],
  notesFoot:'Facts from open educational sources, the MOH paediatric protocols and the TWIST papers, in the guide\'s own words, each credited on its step (rule 8). Where they differ, each is given with its source; the department\'s choice is under Still to confirm. Not a department protocol: the ebook\'s Acute scrotal pain pathway is the department\'s route.'
};
/* Each page read, linked from the Sources tab (sources/edu/torsion.md and twist.md list them) */
{ const s = P['testicular-torsion'].notes.find(n => n.l === 'Sources').notes;
  s[0].refs = [['WikEM, Testicular torsion','https://wikem.org/wiki/Testicular_torsion'],['WikEM, Torsion of testicular appendage','https://wikem.org/wiki/Torsion_of_testicular_appendage'],['WikEM, Ultrasound: testicular','https://wikem.org/wiki/Ultrasound:_testicular'],['WikEM, Epididymitis','https://wikem.org/wiki/Epididymitis'],
    ['RCEMLearning, Testicular pain','https://www.rcemlearning.co.uk/reference/testicular-pain/'],['RCEMLearning, Male urological issues in the ED','https://www.rcemlearning.co.uk/foamed/male-urological-issues-in-the-ed/'],['RCEMLearning, Abdominal pain in children','https://www.rcemlearning.co.uk/foamed/abdominal-pain-in-children/'],
    ['LITFL, Epididymo-orchitis','https://litfl.com/epididymo-orchitis/'],['LITFL, Ultrasound Case 065','https://litfl.com/ultrasound-case-065/'],['LITFL, Network Five: Paediatrics','https://litfl.com/network-five-paediatrics/'],
    ['St Emlyn\'s, Paediatric point of care ultrasound, part I','https://www.stemlynsblog.org/paediatric-point-of-care-ultrasound-big-kids-playing-with-toys-or-the-future-of-paediatric-emergency-medicine-part-i/'],['St Emlyn\'s, MLA chapter 6','https://www.stemlynsblog.org/mla-chapter-6-system-examinations/'],['St Emlyn\'s, Paeds tips','https://www.stemlynsblog.org/paeds-tips-wont-find-books-_nmay-smacc-gold/']];
  s[2].refs = [['Barbosa 2013 (PubMed)','https://pubmed.ncbi.nlm.nih.gov/23103800/'],['Manohar 2018 (PMC)','https://pmc.ncbi.nlm.nih.gov/articles/PMC5791452/'],['Tobu 2025 (PMC)','https://pmc.ncbi.nlm.nih.gov/articles/PMC12753124/'],['Sheth 2016','https://pubmed.ncbi.nlm.nih.gov/26835833/'],['Frohlich 2017','https://pubmed.ncbi.nlm.nih.gov/28833896/'],['Barbosa 2021 (adults)','https://pubmed.ncbi.nlm.nih.gov/32844355/'],['Schultz-Swarthfigure 2025 (adults)','https://pubmed.ncbi.nlm.nih.gov/39129651/'],['Hisamatsu 2022','https://pubmed.ncbi.nlm.nih.gov/35970737/'],['Qin and Qu 2022','https://pubmed.ncbi.nlm.nih.gov/35238603/'],['Choudhury 2023','https://pubmed.ncbi.nlm.nih.gov/36811717/'],['Nakamura 2026','https://pubmed.ncbi.nlm.nih.gov/41730670/'],['Wilson 2026','https://pubmed.ncbi.nlm.nih.gov/41246924/']]; }
P['scrotal-pain'].see = [...(P['scrotal-pain'].see || []), ['#testicular-torsion', 'Acute scrotum: teaching notes and the TWIST score']]; // @light
P['testicular-torsion'].kinds = {neutral:'What the sources say'};

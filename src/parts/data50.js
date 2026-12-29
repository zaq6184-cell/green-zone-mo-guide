/* ================= See it done (29 Dec 2026) =================
   Krishna, 29 Dec 2026: "For all the manevours in the app including shoudee dislocation,please research and provide picture animation or video from any
   sources Linking to the app for better understanding". Each step that describes a manoeuvre links to a film, an animation or pictures of it, on its own
   site: nothing is copied but openly licensed pictures (app/see/, made by hand from sources/moves/pics/), each with its credit. No step's words were changed.
   How they were chosen (sources/moves/, git-ignored): two searches read each page's title, maker and description against the step's own words, and every YouTube
   film's three still frames were looked at (the MSD Manual, ACEP and Core Ultrasound pages were read as text only); none was watched from end to end, so a card says where a film's page differs from the step, and the step leads.
   node moves.js asks every site whether it is still there.
   SEE['<entry>--<step>'] = [[what, [[address, whose, 'video' | 'animation' | 'pictures', length, note], ...], pictures?], ...]
   a picture: [file in app/see/, what it shows, credit, its page, width, height] */
const SEE = (() => {
  const Y = (id, t) => 'https://www.youtube.com/watch?v=' + id + (t ? '&t=' + t + 's' : ''), V = 'video', A = 'animation', M = 'https://www.msdmanuals.com/professional/multimedia/video/';
  const EP = 'Emergency Procedures, Sydney', MSD = 'MSD Manual, professional edition', MEL = 'Larry B. Mellick, MD', RW = 'Ryan Walsh, MD', EC = 'ECREM_UAE, emergency residents', ER = 'EM:RAP Medical Education', GM = 'Geeky Medics', CG = 'Closing the Gap (lacerationrepair.com)', DF = 'Don\'t Forget the Bubbles', AL = 'Asthma + Lung UK', GH = 'Global Health Media Project', ST = 'EM Ottawa', RC = 'Resuscitation Council UK', AF = 'American Family Physician', KE = 'U-M Kellogg Eye Center';
  /* the same films on more than one step */
  const epley = ['Epley manoeuvre', [[Y('rTIPJdis6xo', 69), EP, V, '3:13', 'The right ear from 1:09, the left from 2:17. How long to hold each position differs: this step\'s times lead'], [Y('eOuzUi5ckrk'), 'webiocosm', A, '1:27', 'Clay figures: the Dix-Hallpike, then the Epley']],
    [['epley', 'Epley, left to right: head turned 45 degrees to the affected side, laid back, head turned 90 degrees the other way, then head and body 90 degrees more', 'Drawing: Ruhrgur, CC BY-SA 4.0, Wikimedia Commons, resized.', 'https://commons.wikimedia.org/wiki/File:Epley_maneuver.jpg', 1240, 326]]];
  const block = ['Digital block', [[Y('QLk_7gg61AM'), CG, V, '2:18', 'Called a ring block there'], [Y('jfj-iIXPCYw'), ER, V, '3:05', 'Three ways, each with its own needle and volume: this step\'s place and volume lead']]];
  const spacer = ['Inhaler with a spacer, adult', [[Y('0sjpqANzpw4'), AL, V, '3:52', 'Normal (tidal) breathing'], [Y('OhDMUeKGM-4'), AL, V, '2:45', 'One breath, then hold']]];
  const mdi = ['Inhaler on its own, adult', [[Y('MVbXUdV5mHU'), AL, V, '3:01']]];
  const mask = ['Inhaler with a spacer and mask, child', [[Y('bkRKd9oAXUA'), AL, V, '2:55', 'Everyday use: the number of puffs in an attack is this step\'s'], [Y('gWwR4C8GCc0'), GH, V, '3:59']]];
  const cpr = ['Adult CPR', [[Y('Ig0c49EpIzA'), RC, A, '3:22', 'Made for the public in the UK, 2025 guidelines']]];
  const aed = ['Using an AED', [[Y('ckUvaQ-z4xA'), GM, V, '2:10'], [Y('dAG46nME6Yw'), RC, V, '1:00', 'Made for the public in the UK']]];
  const ottawa = [[Y('4yDR2MNEu9U'), AF, V, '2:14'], [Y('Dqq09sR0vuc'), ST, V, '4:55', 'By Dr Ian Stiell, who led the rule\'s studies']];
  return {
  /* Shoulder */
  'shoulder-dislocation--tno':[
    ['FARES', [[Y('SHNaSqYtiVc'), EP, V, '0:40'], [Y('grdhARe0H4Y'), MEL, V, '1:00']]],
    ['Cunningham', [[Y('xkSIdOMBXcE'), 'Neil Cunningham, whose technique it is', V, '4:16'], [Y('Es2n0THjYF8'), EP, V, '3:47', 'Cunningham in the first minute and a half, then Kocher and FARES']]],
    ['Davos', [[Y('u2MsnjVNoPM'), MEL, V, '2:52', 'A simulation, not a patient'], [Y('WBMP9tqoNGo', 210), EC, V, '4:38', 'Davos from 3:30']]],
    ['Snowbird', [[Y('dUbaZ_y-kUw', 182), RW, V, '14:12', 'Snowbird from 3:02 to 4:06'], [Y('HptHTqrg7HI'), 'Matthew Sedgley, sports medicine', V, '0:37']]],
    ['Spaso', [[Y('dUbaZ_y-kUw', 379), RW, V, '14:12', 'Spaso from 6:19 to 6:57'], [Y('G8-xA2dySDY'), 'Iowa State University Athletic Training', V, '0:42']]]],
  'shoulder-dislocation--tsed':[
    ['Kocher', [[Y('mqcX3iejKrk'), 'Neil Cunningham', V, '1:42', 'Keep this step\'s fracture warning in mind'], [Y('Es2n0THjYF8', 88), EP, V, '3:47', 'Kocher from 1:28 to 2:16']]],
    ['Milch', [[Y('WBMP9tqoNGo', 62), EC, V, '4:38', 'Milch from 1:02 to 1:45'], [Y('dUbaZ_y-kUw', 503), RW, V, '14:12', 'Milch from 8:23 to 9:54']]],
    ['Scapular manipulation', [[M + 'how-to-reduce-anterior-shoulder-dislocations-scapular-manipulation', MSD, V]]],
    ['Stimson', [[M + 'how-to-reduce-shoulder-dislocations-stimson-technique', MSD, V, '', 'Its page hangs 2.27 to 6.8 kg; this step says 5 kg'], [Y('HMXZyYqsS_E'), ER, V, '1:13', 'Stimson together with scapular manipulation']]],
    ['Traction and countertraction', [[M + 'how-to-reduce-anterior-shoulder-dislocations-traction-countertraction', MSD, V, '', 'This step: no local force in the armpit'], [Y('WBMP9tqoNGo', 19), EC, V, '4:38', 'From 0:19 to 1:02']]]],
  'shoulder-dislocation--sed':[['Lignocaine into the shoulder joint', [[Y('WW45zg8l3o8'), 'The Proceduralist', V, '2:29', 'Its page gives no volume or strength: this step\'s 20 ml of 1% leads']]]],
  'shoulder-dislocation--nv':[['Axillary nerve', [[Y('NiaN6aeBd_w'), 'Nayef Aslam', V, '0:58']]], ['Radial, median, ulnar: a quick hand screen', [[Y('cYxgstd8x88'), 'Clinical Physio', V, '3:58', 'Not the axillary nerve, and not elbow flexion']]]],
  'shoulder-dislocation--aft':[['Sling and shoulder immobiliser', [[Y('_YnsEEVaBv0', 28), EP, V, '1:54', 'The broad arm sling from 0:28; the high arm sling that follows is not for this'], [Y('za85dkIYQb4'), EP, V, '1:20', 'Fitting an immobiliser; its page is about humeral fractures']],
    [['immobiliser', 'A shoulder immobiliser in place', 'Drawing: BruceBlaus, CC BY-SA 4.0, Wikimedia Commons, resized.', 'https://commons.wikimedia.org/wiki/File:Shoulder_Immobilizer.png', 640, 1280]]]],
  /* Vertigo */
  'red-flags--dzbppv':[
    ['Dix-Hallpike test', [[Y('fd8TVMOYqZg'), 'TeachMeSurgery (an ENT professor, Leicester)', V, '2:03', 'Goes on to the Epley'], [Y('kgJFpDINIFU'), EP, V, '0:44', 'What a positive test looks like']]], epley],
  'red-flags--dzbend':[epley],
  'red-flags--dzhints':[
    ['HINTS: all three parts', [[Y('-VXwD2nskhQ'), 'Peter Johns, emergency physician', V, '4:28'], [Y('vIB8aSQF1N0', 102), EP, V, '9:26', 'Nystagmus 1:42, skew 3:49, head impulse 4:33, hearing 6:50']]],
    ['Head impulse test', [[Y('aBns2AXi154'), 'Zero To Finals', V, '1:40', 'Drawn, step by step'], [Y('fiqAkhYNPRk'), 'Peter Johns, emergency physician', V, '1:01', 'A positive test in slow motion']]]],
  /* Heart */
  'svt--vagal':[['Modified Valsalva', [[Y('8DIRiOA_OsA'), 'The Lancet, with the REVERT trial', V, '2:11'], [Y('NVFAr9-THKo'), 'JAMA Network', V, '1:49']]]],
  'svt--cv':[['Synchronised cardioversion', [[Y('c165XePDzko'), 'The Patient Safety Institute, Northwell Health', V, '1:53', 'On another machine; the joules are this step\'s'], [Y('ck6usetqhJE'), 'ACLS Certification Association', V, '3:19']]]],
  /* Eye */
  'eye-red--chem':[['Irrigating the eye', [[Y('wjs1FtL1sqA'), 'Geeky Medics, with the University of St Andrews', V, '2:24'], [M + 'how-to-irrigate-the-eye', MSD, V, '', 'Its page everts the lid after irrigating; this step everts early']]], ['Everting the upper lid', [[Y('1RBoDT1zCh4'), KE, V, '0:44']]]],
  'eye-red--fb':[
    ['Fluorescein', [[Y('GLpCMFtxF5M'), 'miniEM, Hennepin County', V, '2:18'], [Y('SkxMqtXcU6Q'), KE, V, '0:46']]],
    ['Everting the upper lid', [[Y('1RBoDT1zCh4'), KE, V, '0:44', 'Not if a penetrating injury is suspected'], [Y('UDMaT9s0ZnA'), 'UBC Medicine', V, '0:55']]],
    ['Seidel sign', [[Y('wNBlaTatsN0'), 'Dr Brendan Cronin, ophthalmologist', V, '1:01', 'What a positive one looks like']]]],
  'eye-red--fbemb':[['Lifting out a corneal foreign body', [[Y('1P_m3wOSw1g', 183), EP, V, '6:54', 'The needle from 3:03, shown from 4:28'], [Y('ZLo8DDK6pL4'), ER, V, '3:09', 'Tries a cotton tip on the cornea first; MOH\'s cotton bud is for the conjunctiva and lid only']]]],
  'eye-red--inj':[['Eye shield, nothing under it', [[Y('IdPikS6XLTE'), 'CoTCCC, US military', V, '1:14', 'For the shield only: it also gives tablets by mouth, and this step says nil by mouth'], [Y('PY-zeHpOe8g', 251), 'Red Eye MD, ophthalmologist', V, '8:47', 'Putting one on someone else, from 4:11']]]],
  /* Ear, nose and throat; face; tooth */
  'nosebleed-ent--nbfa':[['First aid for a nosebleed', [[Y('PmmhxW0vVXA'), 'St John Ambulance', V, '1:20'], [Y('K4KWO0FnwGc'), 'British Red Cross', V, '1:20', 'Shown on a child']]]],
  'nosebleed-ent--nbcaut':[['Silver nitrate cautery', [[Y('hFPm2QVBNXk'), 'ENT Education Swansea', V, '5:17'], [M + 'how-to-treat-nosebleeds-epistaxis', MSD, V, '', 'Cautery, then packing']]]],
  'nosebleed-ent--nbpack':[['Packing the front of the nose', [[Y('VDnMILjaHq4'), 'EMCrit', V, '2:48', 'The inflatable Rapid Rhino'], [M + 'how-to-treat-nosebleeds-epistaxis', MSD, V, '', 'Its page watches for 10 minutes; this step says at least 30']]]],
  'nosebleed-ent--nfb':[['The parent\'s kiss and the bag-valve-mask', [[Y('FiS-BRpFZOg'), DF, V, '3:29', 'The kiss from 0:37, the mask from 1:55']]], ['A balloon catheter', [[Y('Lg-nlY97GfE'), ER, V, '0:38']]]],
  'nosebleed-ent--efb':[['Taking it out of the ear', [[Y('Vd3F3RAzjpg'), DF, V, '2:11']]], ['Irrigating the ear', [[Y('6VJNY4cJ8Hs'), DF, V, '1:36', 'First read this step\'s list of when not to']]]],
  'bells-palsy--start':[['The forehead: upper or lower motor neurone', [[Y('azip9c2ueD0'), 'Zero To Finals', V, '0:55', 'A weak forehead does not rule out a stroke']]]],
  'bells-palsy--eye':[['Taping the eye shut', [[Y('xmnpEpmmiTQ'), 'Queen Victoria Hospital, NHS', V, '2:20', 'The ointment goes in first']]]],
  'avulsed-tooth-cpg--replant':[['Putting the tooth back', [[Y('PMhDjXCnawA', 89), DF, V, '3:41', 'A permanent tooth from 1:29; the splint is done at the dental clinic'], [Y('1d-Wj9p9fIw'), 'University of Dundee, School of Dentistry', V, '6:59', 'As a dental clinic does it']]]],
  /* Wounds and abscesses */
  'wounds--db':[block], 'abscess--la':[block],
  'wounds--wc':[
    ['Irrigating a wound', [[Y('Y4l8CspRrb4'), ER, V, '1:11', 'Shown on a dog bite']]],
    ['Simple interrupted stitch', [[Y('ld14-8Tq6a0'), 'Children\'s Hospital of Philadelphia', V, '2:39'], [Y('z8oWv-nVO6g'), GM, V, '3:53']]],
    ['Tissue glue', [[Y('jhfNK767EVs'), ER, V, '0:59']]], ['Staples', [[Y('_rOQg2wGlA4'), 'ALiEM', V, '0:47']]]],
  'wounds--sr':[['Taking stitches out', [[Y('DQnXcZ2t4WI'), CG, V, '2:10', 'Made for patients'], [Y('5BKEXb_sdp8'), MEL, V, '5:17', 'Staples too']]]],
  'abscess--us':[['Abscess or cellulitis', [['https://coreultrasound.com/uotw-66-answer/', 'Core Ultrasound', A, '', 'Pus that swirls when the probe is pressed']],
    [['us-cellulitis', 'Cellulitis: cobblestoning', 'Meghan Herbst, WikEM, CC BY-SA 3.0.', 'https://wikem.org/wiki/File:Cellulitis.png', 690, 542],
     ['us-abscess', 'Abscess: pus nearly as bright as the tissue', 'Meghan Herbst, WikEM, CC BY-SA 3.0.', 'https://wikem.org/wiki/File:Isoechoic_abscess.png', 680, 538]]]],
  'abscess--id':[['Incision and drainage', [[Y('lVKk_q-yGL0'), ER, V, '2:00'], [Y('7tt-KZTUH4A'), 'Core EM', V, '3:16']]]],
  'abscess--pk':[['Loop drain', [[Y('hkEidzzs0JY'), 'CliniSnips', V, '1:18']]]],
  'abscess--par':[['Paronychia', [[Y('0d-OukB7L5I'), DF, V, '4:01', 'Lifts the nail fold and makes no cut, as St Emlyn\'s does'], [Y('G9CBKoKEvRM'), CG, V, '3:36', 'Paronychia, then felon']]]],
  'abscess--fel':[['Felon', [[Y('G9CBKoKEvRM'), CG, V, '3:36', 'Paronychia, then felon; the side to cut is this step\'s'], ['https://www.aafp.org/pubs/afp/issues/2003/1201/p2167.html', AF, 'pictures', '', 'Figure 5; it also allows a cut down the middle of the pulp, which this step does not']]]],
  'animal-bites--riged':[['Immunoglobulin around the wound', [[Y('x4A721l3oDk'), MEL, V, '2:16', 'A US emergency department; the dose and who gives it are this step\'s']]]],
  /* Examination signs and rules */
  'xray-guide--ank':[['Where to press: the Ottawa ankle rule', ottawa]], 'xray-guide--ft':[['Where to press: the foot', ottawa]],
  'xray-guide--kn':[['Ottawa knee rule', [[Y('v-Q7zJR3QE8'), 'EM CapeTown', V, '2:22'], [Y('sPMmIptAs-w'), ST, V, '4:46', 'By Dr Ian Stiell, who led the rule\'s studies']]]],
  'xray-guide--wr':[['Scaphoid: the three signs', [[Y('-Ydcc8Pdm3c'), 'EM CapeTown', V, '3:08']],
    [['snuffbox', 'The anatomical snuffbox, at the arrow', 'Photograph: James Heilman, MD, CC BY-SA 4.0, Wikimedia Commons, resized.', 'https://commons.wikimedia.org/wiki/File:Snuffbox2017.jpg', 900, 624]]]],
  'xray-guide--elt':[['Elbow extension test', [[Y('1TILxnuB4P0'), 'Physiotutors', V, '1:58', 'Called there a test for the olecranon; the method is this step\'s']]]],
  'xray-guide--wrnorm':[['Thumb spica slab', [[Y('ktkapU8_pSc'), ER, V, '0:59', 'Plaster'], [Y('csibHTpDnQA'), ST, V, '3:54', 'Fibreglass']]]],
  'head-injury-cpg--ccr3':[['Canadian C-spine rule', [[Y('k0cqlYvpv1o'), ST, V, '6:09', 'The whole rule, by Dr Ian Stiell, who led its studies']]]],
  'head-injury-cpg--red':[['Log roll', [[Y('7PliADtZ4To'), GH, V, '4:22']]]],
  'hip-fracture-cpg--sx':[['Hip fracture: the leg', [['https://commons.wikimedia.org/wiki/File:Heupfractuur.jpg', 'Wikimedia Commons', 'pictures', '', 'A displaced fracture']],
    [['hipleg', 'A right femoral neck fracture: the leg shortened and turned out', 'Photograph: DocP, German Wikipedia, CC BY-SA 3.0 DE, resized.', 'https://commons.wikimedia.org/wiki/File:Heupfractuur.jpg', 900, 766]]]],
  'hip-fracture-cpg--pnb':[['Fascia iliaca block with ultrasound', [[Y('TN-jyaNuESc'), 'Core EM', V, '4:49', 'Only with the training and credentials this step asks for']]]],
  'dvt--cp':[['2-point compression scan', [['https://www.acep.org/sonoguide/basic/dvt', 'ACEP Sonoguide', V, '', 'Short clips; it names the 2-point technique'], ['https://coreultrasound.com/dvt/', 'Core Ultrasound', V]]]], 'dvt--cp2':[['2-point compression scan', [['https://www.acep.org/sonoguide/basic/dvt', 'ACEP Sonoguide', V, '', 'Short clips; it names the 2-point technique'], ['https://coreultrasound.com/dvt/', 'Core Ultrasound', V]]]],
  'abdo-handbook--ex':[['Murphy\'s sign', [[Y('F1KaPxuxWVo'), GM, V, '0:42']]], ['McBurney\'s point', [[Y('2iV_ZsdJ00I'), 'Collins Medical Concepts', V, '2:43']],
    [['mcburney', 'McBurney\'s point is at 1', 'Photograph: Steven Fruitsmaak, CC BY-SA 3.0, Wikimedia Commons.', 'https://commons.wikimedia.org/wiki/File:McBurney%27s_point.jpg', 777, 486]]],
    ['Rovsing, psoas and obturator signs', [[Y('SkiekzdEtu4'), 'CarloOllerMD', V, '3:33', 'The examination for appendicitis, on a volunteer'], [Y('6LrL4ysi_AE'), 'OMMinutes', V, '2:14']]]],
  'children--dehyd':[['Dehydration: looking and pinching', [[Y('ZxlDe55SjVM'), GH, V, '3:39', 'The signs of dehydration in a child'], [Y('_CJj9QW5nYU'), 'The White Army, a paediatrician in Bengaluru', V, '0:44', 'The skin pinch only']]]],
  'paeds-scores--dehy':[['Dehydration: looking and pinching', [[Y('ZxlDe55SjVM'), GH, V, '3:39', 'The signs of dehydration in a child'], [Y('_CJj9QW5nYU'), 'The White Army, a paediatrician in Bengaluru', V, '0:44', 'The skin pinch only']]]],
  /* Breathing */
  'asthma--m1':[spacer], 'asthma-cpg--mmt':[spacer], 'asthma-cpg--home':[spacer, mdi], 'asthma-zone--dc':[spacer], 'copd-cpg--home':[spacer, mdi],
  'children--asthma':[mask], 'paeds-scores--pasmi':[mask], 'paeds-scores--pasmo':[mask],
  /* Resuscitation */
  'code-blue--bls':[cpr, aed, ['Recovery position', [[Y('1OdH4S_wFsI'), GH, V, '1:54']]]], 'code-blue--z2cpr':[cpr, aed],
  'heat-illness--cool':[['Ice water tub, and a tarp', [[Y('sFocmPvWm80'), 'CBrownATC, athletic trainers', V, '2:43', 'The way WikEM puts first']]], ['A body bag of ice water, in an ED', [['https://pmc.ncbi.nlm.nih.gov/articles/PMC13700194/', 'Int J Emerg Med, 2026: one case', 'pictures', '', 'It stopped cooling at 38.7 \u00b0C: this step\'s sources differ on when']]], ['Spray and fan', [[Y('T-H1wiEwPo8'), GH, V, '3:04', 'First aid outside a hospital']]]],
  'snakebite-moh--labs':[['20WBCT: the tube at 20 minutes', [['https://www.scielo.br/j/jvatitd/a/QRTbp6ZWhqRpGMRKByj3Cbx/?lang=en', 'J Venom Anim Toxins, 2023', 'pictures', '', 'How to read it here: the 20WBCT tab']],
    [['wbct-clot', 'Tipped: the clot stays put, so it has clotted', 'Photograph: Suseel and others, 2023, CC BY 4.0.', 'https://www.scielo.br/j/jvatitd/a/QRTbp6ZWhqRpGMRKByj3Cbx/?lang=en', 800, 497],
     ['wbct-run', 'Tipped: the blood still runs, so it has not clotted', 'Photograph: Suseel and others, 2023, CC BY 4.0, cropped.', 'https://www.scielo.br/j/jvatitd/a/QRTbp6ZWhqRpGMRKByj3Cbx/?lang=en', 800, 497]]]],
  'testicular-torsion--signs':[['Cremasteric reflex', [[Y('sibOKqmq_Ng'), 'Catalyst University', V, '3:22', 'Drawn, about the nerve; not about torsion']]]],
  'testicular-torsion--wait':[['Manual detorsion', [['https://coreem.net/core/testicular-torsion/', 'Core EM', 'pictures', '', 'A drawing. Its number of turns differs: this step\'s sources lead']]]],
  'urticaria--dc':[['Adrenaline pen', [['https://www.allergy.org.au/hp/anaphylaxis/how-to-give-injector', 'ASCIA, Australia', 'pictures', '', 'Each pen, with its own film'], [Y('FUUZI8ECEzo'), GM, V, '0:43', 'EpiPen']]]]
  };
})();

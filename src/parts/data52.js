/* ================= Dislocations: types and how each is reduced (29 Dec 2026) =================
   Krishna, 29 Dec 2026: "Research on the type of dislocation and type of reduction methods with pictures and animation methods ,or infographic process and
   apply it into the app", then "Research in more detail to fill in the gap of the knowledge". His choices: moving pictures on real bones; where a source leaves a
   detail out, draw it and say so on the picture; openly licensed journal articles may be used, credited, in the guide's own words.
   The research, every fact with its quote: sources/edu/dislocation-*.md (git-ignored). The steps of each drawn method have one master, src/joint-spec.json,
   which data51.js carries: a method's list here is read from it, so the picture, its caption and the list cannot differ.
   The department's route leads on every page. Where sources differ each is named, and the choice is under Still to confirm. */
{
const DR = '29 Dec 2026', D = t => 'Source: ' + t + '. In the guide\'s own words; read ' + DR + '.';
const ORTH = 'The department: every joint dislocation goes to the ortho MO on call 1 or 2, before or after reduction, not to the orthopaedic clinic';
const REF = [['#referral-rules--orthoc', 'Refer to the orthopaedic team on call'], ['#referral-rules--ortho', 'Orthopaedics: on call or clinic?']];
/* the jaw (30 Dec 2026): Krishna, 29 Dec 2026, on which team takes it: "maxillofacial" */
const DJ = t => 'Source: ' + t + '. In the guide\'s own words; read 29 and 30 Dec 2026.', JAWT = 'The department: a dislocated jaw goes to the maxillofacial team (the guide owner, 29 Dec 2026)';
/* 30 Dec 2026, his answers: "Yes need to call maxillofacial team after reduction. Yes need x-ray after reduction" and "The reduction is under ... Procedural sedation and analgesia (PSA)" */
const JAWAKE = 'It needs a patient awake enough to help, and the department reduces a jaw under PSA: ask the EP which comes first. Still to confirm';
/* 30 Dec 2026, "Add the 4 more method": four papers that are not openly licensed, facts only, in the guide's own words (sources/edu/jaw-four.md) */
const JMOVE = 'The patient\'s own movements put the jaw back, so it does not fit a patient too sedated to follow what you ask. The department reduces a jaw under PSA: ask the EP which comes first. Still to confirm';
const JESG = 'European Society of TMJ Surgeons, J Clin Med 2021 (CC BY), PMC8584777', JCPG = 'Ministry of Health Malaysia, Management of Mandibular Condyle Fractures, 2nd edition, 2019';
/* 30 Dec 2026: asked "I applied your 'reduce under PSA' rule to the jaw only. Should it stay jaw only, or cover all the other joints too?" he answered "All joints".
   It says how a joint is reduced, not who reduces it, nor whether: the referral rule still leads, and a page that gives no method gains none. Where a source uses a block or
   nothing (finger, toe, kneecap, pulled elbow) both stand and the page says to ask the EP; a limb with no pulse is told to go on at once, as its sources say: all under Still to confirm. */
const PSAR = 'The department: when a joint is reduced, it is under PSA, whichever joint it is (the guide owner, 30 Dec 2026)', PSAH = 'The department: when a joint is reduced, it is under PSA (30 Dec 2026).';
/* a limb in danger: the note ends on what the sources do, never on a question (the second reader, 30 Dec 2026: "ask the EP" last, just above the answers, could make it wait) */
const PSAN = ' No pulse: what to give for pain or sedation is under Still to confirm, and the sources reduce the knee at once (WikEM), while someone calls vascular, orthopaedics and the EP', PSAT = ' No pulse, or skin tented or stretched tight: what to give for pain or sedation is under Still to confirm, and the sources straighten ';
const PSAF = PSAT + 'the ankle at once (WikEM; RCEM), while someone calls orthopaedics and the EP', PSAS = PSAT + 'the foot at once, before the film if need be (J Am Acad Orthop Surg Glob Res Rev 2021; RCEM), while someone calls orthopaedics and the EP';
const PSAB = PSAR + '. The sources use a block here: ask the EP. Still to confirm', PSAV = 'After PSA: vital signs every 15 minutes until fully conscious (the PSA form)';
const PSAL = [['#dislocations--psa', 'PSA: the department\'s rule']];
/* a way that needs the patient awake: this guide's own reasoning, as for the jaw */
const PSAW = 'The patient sits up for it or takes part, so it does not fit one too sedated to do so (this guide\'s reasoning). When a joint is reduced, the department has it under PSA: ask the EP which comes first. Still to confirm';
const WK = 'WikEM', RC = 'RCEMLearning', LF = 'LITFL', MOD = 'UK Ministry of Defence, Joint dislocations, 2026';
/* the steps of a drawn method, from data51.js */
const steps = k => (typeof DIS !== 'undefined' && DIS[k] ? DIS[k].steps.map(s => s[2]) : []), src = k => (typeof DIS !== 'undefined' && DIS[k] ? DIS[k].src.replace(/^Steps: /, '').replace(/\.$/, '') : '');
const say = k => (typeof DIS !== 'undefined' && DIS[k] && DIS[k].say ? [DIS[k].say] : []);
const method = (k, title, next, more, d) => ({step:title, fig:'dis-' + k, items:[...steps(k), ...say(k), ...(more || [])], gap:(d || D)(src(k)) + ' Teaching background, not the department\'s procedure.', next});

P['dislocations'] = {
  title:'Dislocations: types and how each is reduced', grp:'cpg', own:true,
  src:'WikEM, RCEMLearning, LITFL, St Emlyn\'s and open journals, in the guide\'s own words; the department\'s referral rules lead',
  lead:'Elbow, pulled elbow, finger, thumb, wrist, hip, knee, kneecap, ankle, heel, toe and jaw: the types shown on real bones, what not to miss, how each is reduced step by step, and what comes after. Read on 29 and 30 Dec 2026. The department\'s route leads: every joint dislocation goes to the orthopaedic MO on call, before or after reduction, and a dislocated jaw to the maxillofacial team; when a joint is reduced, it is under PSA. The methods are teaching background, not the department\'s procedure.',
  kw:'dislocation dislocated dislocate terkehel sendi terkehel reduction reduce relocate relocation closed reduction elbow dislocation olecranon pulled elbow nursemaid hyperpronation finger dislocation thumb dislocation pip dip mcp interphalangeal metacarpophalangeal lunate perilunate hip dislocation prosthetic hip allis captain morgan stimson whistler waddell knee dislocation tibiofemoral popliteal abpi patella dislocation kneecap ankle dislocation subtalar talus toe dislocation hallux lisfranc jaw dislocation tmj temporomandibular mandible condyle rahang terkehel siku terkehel lutut terkehel',
  isnew:true, start:'menu',
  nodes:{
    menu:{q:'Which joint?', hint:'The department\'s route: refer every joint dislocation to the ortho MO on call 1 or 2, before or after reduction, not to the clinic. A dislocated jaw goes to the maxillofacial team. When a joint is reduced, it is under PSA (30 Dec 2026). No pulse, skin tented or stretched tight, or an open wound: call now.', opts:[
      ['Shoulder','shl'],
      ['Elbow','elb'],
      ['Pulled elbow, a young child','pul'],
      ['Finger or thumb','fin'],
      ['Wrist: the lunate','lun'],
      ['Hip, native or replaced','hip'],
      ['Knee','kne'],
      ['Kneecap','pat'],
      ['Ankle','ank'],
      ['Heel, below the ankle (subtalar)','sub'],
      ['Toe or midfoot','toe'],
      ['Jaw','jaw'],
      ['Any joint: before you pull','any']]},

    any:{step:'Any dislocated joint: before you pull', items:[
      'Feel the pulses and test feeling and movement beyond the joint. Write them down before, and again after, every try (WikEM; St Emlyn\'s)',
      'Film first, in two views. A pulled elbow, a simple kneecap and a jaw with no injury have their own rule: see their pages',
      'Knee, ankle or foot with no pulse, or an ankle or foot with skin tented or stretched tight: straighten it at once (WikEM; RCEM). At the ankle and foot, before the film if need be (RCEM; St Emlyn\'s)',
      'Any other joint with no pulse: call orthopaedics and the EP now. It may need reducing at once (NSW Emergency Care Institute, for the elbow), but a hip in a conscious patient is examined and filmed first (EFORT Open Rev 2021)',
      'A pulse that can be felt does not rule out compartment syndrome (WikEM), or an injured artery at the knee (EFORT Open Rev 2026)',
      'Open wound over the joint, no pulse, a nerve sign, a fracture, or it will not go in: orthopaedics now (WikEM). A jaw: the maxillofacial team',
      PSAR + '. The next step has the place and the form. No pulse: act now, as above for that joint',
      'Do not force it. Repeated tries add harm: if it does not go in, stop and call orthopaedics (a jaw: the maxillofacial team)',
      'Film again after it goes in, a jaw too (the guide owner, 30 Dec 2026). A pulled elbow in use again needs none'],
      gap:D('WikEM, the page of each joint, and Compartment syndrome; RCEMLearning, Foot injuries part 1; St Emlyn\'s, procedure stations, and Should we X-ray before manipulating a displaced ankle fracture?; NSW Emergency Care Institute, Elbow dislocation, 2025; EFORT Open Rev 2026 (CC BY-NC), PMC13150330, and 2021 (CC BY-NC), PMC8631236'), next:'psa'},
    psa:{st:'PSA when a joint is reduced', step:'Reducing a joint: the department\'s rule on PSA', items:[
      'No pulse at a knee, ankle or foot, or an ankle or foot with skin tented or stretched tight: the sources straighten it at once (WikEM; RCEM), while someone calls orthopaedics and the EP, and vascular for a knee. Any other joint with no pulse: call orthopaedics and the EP now; an elbow may need reducing at once (NSW Emergency Care Institute)',
      'When a joint is reduced, it is under procedural sedation and analgesia, PSA, whichever joint it is (the guide owner, 30 Dec 2026). What to give for pain or sedation when there is no pulse is under Still to confirm',
      'The rule does not say who reduces it. Every joint dislocation still goes to the ortho MO on call, and a jaw to the maxillofacial team',
      'The PSA for a closed manual reduction (CMR) is given by the ED team (the orthopaedic memo, 17 May 2024, point 2.1.3)',
      'Fill in the PSA form. A high-risk patient (PSA memo, 10 May 2021), or ASA 3 or more (MOH keeps sedation in the ED to ASA 1 and 2: 2020, p35): ask the Emergency Physician first',
      'Where: the form lists the Red Zone, the Yellow Zone and the IC ward, not the Green Zone (form PSA/JKT/HKL/2013)',
      'A major joint: only in a monitored area, with enough staff, by clinicians with advanced airway skills and training in these drugs (MOH ETD pain guideline, 2nd edition, 2020, p28)',
      'Face down, a sedated patient can fall or lose the airway (Orthop Rev 2016, of a hip) or suffocate (WikEM, of a shoulder). For a sedated try at a shoulder, one paper asks for a way done on the back, for the airway (S Afr Fam Pract 2023, of its third try)',
      'A way the patient sits up for or takes part in does not fit one too sedated to do so (this guide\'s reasoning): ask the EP which comes first',
      'The sources use a block for a finger (WikEM; Clyde emergency departments) or a toe (RCEM; Clyde emergency departments), seldom sedate for a kneecap (WikEM), and say a pulled elbow needs no sedation (LITFL). Whether the rule means these too is under Still to confirm: ask the EP, above all before you sedate a child',
      'MOH also lists local anaesthetic, with or without sedation, or pain relief alone for a closed reduction (2020, p37), and the PSA page has you think of another way first. The rule names no other way: ask the EP',
      'Afterwards: vital signs every 15 minutes until fully conscious (the PSA form)'],
      pl:[['#yellow-zone--psa', 'The PSA memo and form'], ['#psa', 'PSA: ready, drugs, doses, trouble'], ['#calc-psa', 'An adult\'s dose'], ['#paeds-scores--sed', 'A child: sedation']],
      gap:'Department: the rule for every joint is the guide owner\'s word, 30 Dec 2026; no memo or form read prints it. PSA memo HKL/JK/98/188/3(13)2021, 10 May 2021, and its form; orthopaedic referral memo HKL/JK/98/188/3(8)24, 17 May 2024; joint dislocation reminder, 26 Jun 2023. ' + D('WikEM, the finger, knee, kneecap and ankle dislocation pages; RCEMLearning, Foot injuries part 1; Clyde Emergency Departments, Fracture guidelines; LITFL, The hurty elbow; NSW Emergency Care Institute, Elbow dislocation, 2025; WikEM, Anterior shoulder dislocation; Orthop Rev 2016 (CC BY-NC), PMC4821229; S Afr Fam Pract 2023 (CC BY), PMC10331046') + ' Malaysia: MOH, Pain Management in Emergency & Trauma Department, 2nd ed., 2020, cited only.', next:'ref'},
    ref:{end:'refer', title:'Dislocation: refer to the orthopaedic team on call', items:[
      ORTH,
      'A dislocated jaw goes to the maxillofacial team instead (the guide owner, 29 Dec 2026)',
      'Make a formal referral: "opinion only" referrals are not accepted (the orthopaedic memo)',
      'Say which joint, which way it went, the time of injury, the pulses and nerves before and after, and whether it has been tried',
      'A suspected vascular injury or compartment syndrome is Level 2 on the Malaysian Triage Scale 2022: not a Green Zone patient'],
      links:[...REF, ['#mts-2022', 'Malaysian Triage Scale 2022']], gap:'Department: joint dislocation reminder, 26 Jun 2023; Orthopaedic Department letter, 17 Jan 2018; orthopaedic referral memo HKL/JK/98/188/3(8)24, 17 May 2024. Who reduces when the orthopaedic team cannot do it at once (the memo\'s point 2.1.1) is under Still to confirm.'},

    shl:{end:'neutral', title:'Shoulder dislocation: its own page', items:[
      'Anterior in 90 to 98 of 100 (WikEM). Its page has the types, the nerve check, the films, the sedation doses and ten reductions moving on real bones',
      'Posterior and inferior are the ones to recognise: about half of posterior ones are missed at first (LITFL)'],
      links:[['#shoulder-dislocation--rec', 'Recognise it'], ['#shoulder-dislocation--techq', 'Choose a reduction'], ['#shoulder-dislocation--risk', 'Before you reduce: fracture and when to stop'], ['#shoulder-dislocation--sed', 'Pain relief and sedation'], ...REF], gap:D('WikEM, Anterior shoulder dislocation; LITFL, Posterior shoulder dislocation')},

    /* ---------- elbow ---------- */
    elb:{st:'Elbow dislocation', step:'Elbow: recognise it, and what not to miss', fig:'dis-types_elbow', items:[
      'About 90% go backwards, the olecranon standing out behind, the elbow held bent at about 45 degrees. Forwards is rare: held straight (LITFL; WikEM)',
      'Bent, the olecranon and the two epicondyles make an even triangle. A dislocation breaks it; a supracondylar fracture does not (LITFL)',
      'Nerves and pulses: the brachial artery, the median and the ulnar nerve are at risk. Feel both pulses at the wrist (RCEM). Test the tip of the index finger and the OK sign (median), the tip of the little finger and spreading the fingers (ulnar), and the first web space at the back of the hand and lifting the wrist (radial) (St Emlyn\'s)',
      'Good refill but no pulse: still suspect an artery injury (UK Ministry of Defence)',
      'AP and lateral films first. Look hard at the coronoid and the radial head (LITFL; WikEM)',
      'With a fracture the sources differ: Clyde\'s emergency departments do not reduce it in the ED, LITFL reduces it first. Call orthopaedics before you pull',
      'A child: orthopaedics for the reduction (WikEM). Look for the inner epicondyle: up to 18% of its fractures are caught in the joint. Over 5 years old and not seen on the AP film: take it that it is in the joint until shown otherwise (Open Orthop J 2017)'],
      gap:D('WikEM, Elbow dislocation; LITFL, Elbow dislocation; RCEMLearning, Traumatic elbow injuries; St Emlyn\'s; ' + MOD + '; Clyde Emergency Departments, Fracture guidelines; Open Orthop J 2017 (CC BY), PMC5721346'), next:'elbq'},
    elbq:{q:'Elbow: which reduction?', pn:PSAH, pl:PSAL, hint:'Pain relief first: Entonox or Penthrox may do, some need sedation or a general anaesthetic (RCEM). Both ways of turning the palm are printed, and no study that was read compares them. No pulse: call orthopaedics and the EP now, as it may need reducing at once (NSW Emergency Care Institute).', opts:[
      ['On the back, palm up','elbm1'],
      ['Palm down, lever the olecranon','elbm2'],
      ['Face down with a weight','elbm3'],
      ['It is in: what next','elba'],
      ['Fracture, a child, no pulse, open, or it will not go: refer','ref']]},
    elbm1:method('elbow_up', 'Elbow: on the back, palm up', 'elba'),
    elbm2:method('elbow_lever', 'Elbow: palm down, lever the olecranon', 'elba'),
    elbm3:method('elbow_prone', 'Elbow: face down with a weight', 'elba'),
    elba:{end:'refer', title:'Elbow dislocation: after it is in', items:[
      'Nerves and pulses again at once, then AP and lateral films. A wide joint space may be a trapped piece of bone (RCEM; LITFL)',
      PSAV,
      'Straighten it slowly and write down the angle at which it starts to slip. If it slips, test it again with the palm down (LITFL; Open Orthop J 2017)',
      'Still slipping palm down with the elbow bent more than 45 degrees: early surgery (Open Orthop J 2017)',
      'Backslab with the elbow at 90 degrees (LITFL; UK Ministry of Defence). No full plaster (Open Orthop J 2017)',
      'Do not keep it still past 2 to 3 weeks: it stiffens. Two sources print 3 to 10 days, others longer (Open Orthop J 2017; NSW Emergency Care Institute)',
      'Tell the patient: pain out of proportion, or fingers that go numb or weak, means come back at once. Compartment syndrome can follow an easy reduction, a nerve block may hide it, and a pulse does not clear it (Cureus 2024; UK Ministry of Defence; East Sussex and York leaflets)',
      ORTH],
      links:REF, gap:D('RCEMLearning, Traumatic elbow injuries; LITFL, Elbow dislocation; Open Orthop J 2017 (CC BY), PMC5721315; Cureus 2024 (CC BY), PMC11207169; ' + MOD + '; NSW Emergency Care Institute, Elbow dislocation, 2025; patient leaflets of East Sussex Healthcare and of York') + ' Follow-up is 3 to 5 days (LITFL) or within 1 week (WikEM): the department\'s route leads.'},

    /* ---------- pulled elbow ---------- */
    pul:{st:'Pulled elbow in a young child', step:'Pulled elbow: is it one?', items:[
      'A child of 1 to 5, most often 2 to 3, after a pull on the arm. The pull is not always reported (RCEM; WikEM)',
      'The arm is held in, palm down, and not used. Often happy otherwise (WikEM; RCEM)',
      'Swelling, a bruise, warmth or redness: it is not a pulled elbow (NHS Greater Glasgow and Clyde). A miserable child: think of a supracondylar fracture (RCEM)',
      'The story and the look fit: no film first. The story is unclear: film (WikEM)',
      'Check nerves and pulses before and after (WikEM)',
      'A child goes where the department\'s paediatric triage sends them'],
      gap:D('WikEM, Radial head subluxation; RCEMLearning, Traumatic elbow injuries, and Paedsy procedures; NHS Greater Glasgow and Clyde, Pulled elbow, 2026'), next:'pulq'},
    pulq:{q:'Pulled elbow: which way first?', pn:PSAH + ' LITFL: neither way of doing this one needs sedation. Ask the EP before you sedate a child for it. Still to confirm.', pl:PSAL, hint:'Palm down worked at the first try in 48 of 56 children against 32 of 60 for palm up (Indian J Orthop 2019), and hurts less (NHS Greater Glasgow and Clyde). Either is accepted.', opts:[
      ['Turn the palm down','pulm1'],
      ['Turn the palm up, then bend','pulm2'],
      ['Using the arm again','pula'],
      ['Still not using it after 15 minutes','puln']]},
    pulm1:method('pulled_pron', 'Pulled elbow: turn the palm down', 'pulw'),
    pulm2:method('pulled_sup', 'Pulled elbow: turn the palm up, then bend', 'pulw'),
    pulw:{q:'Is the child using the arm 15 minutes later?', hint:'Just over half use it at once or within 5 minutes. No click: about two in three are not in yet (Adv J Emerg Med 2018). Judge by the arm, not by the click.', opts:[['Yes','pula'],['No','puln']]},
    pula:{end:'neutral', title:'Pulled elbow: using the arm again', items:[
      'No sling and no splint (WikEM; NHS Greater Glasgow and Clyde)',
      'Tell the parents: do not lift or pull the child by the arm. It can come back (WikEM; NHS Greater Glasgow and Clyde)'],
      links:[['#children', 'Children: where each one goes']], gap:D('WikEM, Radial head subluxation; NHS Greater Glasgow and Clyde, Pulled elbow, 2026') + ' Whether the Green Zone reduces a pulled elbow is under Still to confirm.'},
    puln:{end:'refer', title:'Pulled elbow: still not using the arm', items:[
      'Try once more, with the other method (NHS Greater Glasgow and Clyde). RCEM films it before a second try. Two studies stop after three tries',
      'Still not using it 15 minutes after the second try, or 30 minutes in all: film it (NHS Greater Glasgow and Clyde; Adv J Emerg Med 2018)',
      'It felt as if it went in, and the pull was more than 12 hours ago: the child may take 1 to 2 days to use the arm. Broad arm sling, and a review in the ED in 48 hours (NHS Greater Glasgow and Clyde, which does not say whether to try again first)',
      'Film clear: pain relief, a broad arm sling and a review (RCEM)',
      'Swelling or point tenderness now: think again about a fracture (WikEM; NHS Greater Glasgow and Clyde)'],
      links:[...REF, ['#children', 'Children: where each one goes'], ['#xray-guide--elk', 'The child\'s elbow film']], gap:D('NHS Greater Glasgow and Clyde, Pulled elbow, 2026; Adv J Emerg Med 2018 (CC BY-NC), PMC6549051; RCEMLearning, Paedsy procedures')},

    /* ---------- finger and thumb ---------- */
    fin:{st:'Finger or thumb dislocation', step:'Finger or thumb: before you touch it', fig:'dis-types_finger', items:[
      'Film first: PA and lateral of the finger itself, not the whole hand (WikEM; NHS Highland)',
      'A finger bent sideways is usually a fracture with a torn side ligament (Clyde emergency departments)',
      'Look for a wound into the joint. Open: hand surgery (WikEM)',
      'Test feeling on both sides of the finger, and refill (UK Ministry of Defence)',
      'Ring block for the finger\'s own joints (WikEM; Clyde emergency departments)',
      'At the knuckle, look at the palm first: a dimple, a lump, or a finger that will not bend means do not force it',
      'Middle joint: over 30% of the joint surface broken may be unstable; over half needs surgery (J Orthop Surg Res 2016)'],
      gap:D('WikEM, Finger dislocation pages; NHS Highland, Hand injuries, 2025; Clyde Emergency Departments, Fracture guidelines; ' + MOD + '; J Orthop Surg Res 2016 (CC BY), PMC5025579'), next:'finq'},
    finq:{q:'Which joint, and which way?', pn:PSAH + ' The sources use a block: a ring block for the finger\'s own joints, a metacarpal block for the knuckle or the thumb. Ask the EP. Still to confirm.', pl:PSAL, opts:[
      ['Middle joint, the bone stands up at the back','finm1'],
      ['Middle joint, the bone lies in front','finm2'],
      ['End joint','find'],
      ['Knuckle (MCP)','mcpq'],
      ['Thumb','thu'],
      ['Bent sideways','fins'],
      ['It is in: what next','fina']]},
    finm1:method('pip_dorsal', 'Middle finger joint, bone at the back', 'fina'),
    finm2:method('pip_volar', 'Middle finger joint, bone in front', 'fina'),
    find:{step:'End joint of a finger, bone at the back', items:[
      'A straight pull is often enough (Cureus 2019)',
      'If not, keep pulling, bend the end joint further back, then press on the base of the end bone, from the back, to bring it back into place (Cureus 2019; UK Ministry of Defence)',
      'It will not go: the deep flexor tendon or the volar plate is caught. Open, or will not go in: hand surgery (Cureus 2019; WikEM)',
      'The hands are not printed by any source read, so there is no moving picture',
      PSAB],
      gap:D('Cureus 2019 (CC BY), PMC6609283; ' + MOD + '; WikEM, DIP dislocation'), next:'fina'},
    fins:{step:'A finger bent sideways', items:[
      'Film before you touch it: usually a fracture with a torn side ligament (Clyde emergency departments)',
      'No fracture: pull along the finger to part the bones, then press the bone back to the middle (NHS Highland, in general words; no open source prints the hands)',
      'Film it again. Clyde\'s emergency departments send these to a hand clinic; here, the ortho MO on call',
      PSAB],
      gap:D('Clyde Emergency Departments, Fracture guidelines and referral guide; NHS Highland, Hand injuries, 2025'), next:'fina'},
    mcpq:{check:'any', q:'Knuckle: any sign that it is complex?', hint:'In a complex one the volar plate is caught in the joint. It looks less bent back than a simple one. Mostly the index finger. Clyde\'s emergency departments refer every knuckle dislocation without a try.',
      items:['A dimple or pucker in the palm over the joint','A lump in the palm: the head of the metacarpal','The finger will not bend at the knuckle','A sesamoid bone inside the joint on the film'],
      opts:[['One or more: do not reduce it','mcpr'],['None: a simple one','mcpm']]},
    mcpr:{end:'refer', title:'Knuckle, complex dislocation: do not force it', items:[
      'Do not pull. Pulling tightens the volar plate and stops it going in (NHS Highland)',
      'Repeated tries can lead to arthritis or bone death of the head (Cureus 2025); in a child, growth arrest is possible (Clin Case Rep 2025)',
      'Pain relief and a high sling. Call the ortho MO on call now: it is a surgical emergency (Cureus 2025; Clyde emergency departments)',
      ORTH],
      links:REF, gap:D('NHS Highland, Hand injuries, 2025; Clyde Emergency Departments, Fracture guidelines; Cureus 2025 (CC BY), PMC12477520; Clin Case Rep 2025 (CC BY), PMC12500518; WikEM, MCP dislocation') + ' One trust guide still tries the push, with no number of tries printed, then theatre (NHS Highland).'},
    mcpm:method('mcp_simple', 'Knuckle: a simple dislocation', 'fina'),
    thu:{step:'Thumb', items:[
      'Knuckle of the thumb (MCP): film first. A sesamoid inside the joint means it cannot be reduced closed (WikEM; NHS Highland)',
      'Thumb metacarpal block. Metacarpal bent, push the base of the next bone towards the tip (NHS Highland; WikEM)',
      'The two sources differ on one word, the metacarpal adducted (NHS Highland) or abducted (WikEM), so there is no moving picture. It is under Still to confirm',
      'It will not go: theatre',
      'After: test the inner side ligament (the ulnar collateral) once the film is clear. Opening over 35 degrees, or 15 more than the other thumb, is a complete tear (WikEM)',
      'End joint of the thumb: reduced as the end joint of a finger. Often open (WikEM)',
      PSAB],
      gap:D('NHS Highland, Hand injuries, 2025; WikEM, Thumb MCP dislocation, Thumb IP dislocation, and Ulnar collateral ligament injury'), next:'fina'},
    fina:{end:'refer', title:'Finger or thumb dislocation: after it is in', items:[
      'It moves well and the step has gone. Film it again, every time (NHS Highland; J Orthop Surg Res 2016)',
      PSAV,
      'Middle joint: test the central slip. Bend the joint 90 degrees over a table edge and ask the patient to straighten it against your finger. No force there with a stiff, straight end joint is a complete tear (RCEM)',
      'Middle joint, bone was at the back: strap to the next finger (NHS Highland), or splint bent 20 to 30 degrees (WikEM). Too long in a splint stiffens it',
      'Middle joint, bone was in front: splint it fully straight for 3 weeks (WikEM)',
      'Central slip torn, or strongly suspected: splint the middle joint straight, the end joint free (RCEM; no time is printed)',
      'End joint: a mallet splint for 3 weeks (NHS Highland), or, if the bone was at the back, bent 10 to 20 degrees (WikEM)',
      'Knuckle: a splint that lets it bend but stops it at straight (NHS Highland). Feel it again after the middle joint goes in: both can be out (one case, Cases J 2008)',
      'It slips, will not go in, or has a big fracture: refer today',
      'Tell the patient it takes about 12 weeks to heal. Straps go beside the joint, not over it (James Paget Hospital leaflet)',
      ORTH],
      links:[...REF, ['#xray-guide--hd', 'Hand and finger films']], gap:D('Cases J 2008 (CC BY), PMC2566569; NHS Highland, Hand injuries, 2025; WikEM, the finger dislocation pages; RCEMLearning, Hand injuries; James Paget Hospital, Dislocated finger, 2024') + ' The splint and who follows it up are under Still to confirm.'},

    /* ---------- lunate ---------- */
    lun:{st:'Lunate or perilunate dislocation of the wrist', end:'refer', title:'Lunate or perilunate dislocation: recognise it, do not reduce it yourself', items:[
      'A heavy fall on the hand. About 25% are missed at the first visit (WikEM)',
      'Look at the lateral film. Normal: an apple (the capitate) in a teacup (the lunate) on a saucer (the radius), all in one line (RCEM)',
      'Perilunate: the lunate stays on the radius and the capitate lies behind it. Lunate: the teacup is spilled into the palm (WikEM)',
      'Front view: the lunate may look like a triangle, a piece of pie, and a break in the three smooth arcs means look closer. Whole arcs do not rule it out (RCEM; LITFL)',
      'Test the median nerve: a lunate dislocation often presses on it (RCEM; WikEM)',
      'Look for a scaphoid fracture with it (RCEM)',
      'Call orthopaedics now: it needs urgent reduction by them, and usually an operation (WikEM; RCEM)',
      ORTH],
      links:[...REF, ['#xray-guide--wrl', 'The lateral wrist film']], gap:D('WikEM, Perilunate and lunate dislocations; RCEMLearning, Minor injuries: wrist; LITFL, Gilula\'s lines')},

    /* ---------- hip ---------- */
    hip:{st:'Hip dislocation, native or replaced', step:'Hip: recognise it, and what not to miss', fig:'dis-types_hip', items:[
      'A native hip is an orthopaedic emergency: reduce within 6 hours, for the blood supply of the head (WikEM; NSW Emergency Care Institute). Call orthopaedics now',
      'Backwards in 90%: the leg is short, turned in and held in. Forwards: turned out and held away, straight if high, bent if low (WikEM)',
      'Film before any try. A broken femoral neck forbids a closed reduction (WikEM; EFORT Open Rev 2026). Any other fracture: orthopaedics decides (NSW Emergency Care Institute: no closed reduction)',
      'Sciatic nerve, hurt in 8 to 20%: can the patient lift the big toe (WikEM)? Check it before any try and again after (EFORT Open Rev 2021; Cureus 2023)',
      'Feel the femoral, popliteal and both foot pulses (UK Ministry of Defence)',
      'Think of a knee film: a dashboard is one cause (WikEM)'],
      gap:D('WikEM, Hip dislocation; NSW Emergency Care Institute, Hip dislocation, 2025; EFORT Open Rev 2026 (CC BY-NC), PMC12974760, and 2021 (CC BY-NC), PMC8631236; Cureus 2023 (CC BY), PMC10810627; ' + MOD), next:'hipq'},
    hipq:{q:'Hip: which one?', pn:PSAH, pl:PSAL, hint:'Orthopaedics first. These are teaching pictures for a posterior dislocation, reduced under sedation in a monitored area with enough staff, or in theatre.', opts:[
      ['Posterior: Allis','hipm1'],
      ['Posterior: Captain Morgan','hipm2'],
      ['Posterior: Stimson, face down','hipm3'],
      ['Posterior: Whistler and Waddell','hipw'],
      ['Anterior','hipf'],
      ['A hip replacement','hipr'],
      ['It is in: what next','hipa']]},
    hipm1:method('allis', 'Hip: Allis', 'hipa', ['Stand beside the bed, not on the mattress (Orthop Rev 2016)', 'Sources turn the hip in four ways: in and out, only in, only out, or not until it goes in']),
    hipm2:method('captain', 'Hip: Captain Morgan', 'hipa', ['Works in hip replacements too (WikEM)']),
    hipm3:method('hip_stimson', 'Hip: Stimson, face down', 'hipa'),
    hipw:{step:'Hip: Whistler and Waddell', items:[
      'Whistler: on the back, both knees bent. Your arm nearest the head goes under the bad knee, its hand on top of the good knee. The other hand pushes the ankle down, so that your forearm lifts the thigh, and turns it in and out. No angle is printed (Orthop Rev 2016)',
      PSAR,
      'Waddell: you are on the bed, over the patient. Hip at 60 to 90 degrees, knee at 90, the knee held close to your chest with your forearm under it. Lean back with a straight back while a helper holds the pelvis down. Tried on 20 hips, all of them replacements (Orthop Rev 2016)'],
      gap:D('Orthop Rev 2016 (CC BY-NC), PMC4821229') + ' Teaching background, not the department\'s procedure.', next:'hipa'},
    hipf:{end:'refer', title:'Anterior hip dislocation: orthopaedics, theatre', items:[
      'Every case found was reduced under anaesthesia: no ED method is given here',
      'The pull goes along the line the leg lies in (NSW Emergency Care Institute; EFORT Open Rev 2026). Bringing the leg in hard before the head is free may break the femur (J Surg Case Rep 2025); in one case the greater trochanter broke (Hip Pelvis 2014)',
      'Within 6 hours (EFORT Open Rev 2022)',
      ORTH],
      links:REF, gap:D('NSW Emergency Care Institute, Hip dislocation, 2025; EFORT Open Rev 2022 (CC BY-NC), PMC9257734, and 2026 (CC BY-NC), PMC12974760; J Surg Case Rep 2025 (CC BY-NC), PMC12206095; Hip Pelvis 2014 (CC BY-NC), PMC4971405')},
    hipr:{step:'A dislocated hip replacement', items:[
      'Low energy: tying shoes, a low seat. Less urgent than a native hip (WikEM), but no source prints how long it may wait',
      'Backwards in about 6 of 10, forwards in about 2 of 10 (Cureus 2025)',
      'Look at the film for a dual-mobility cup: theatre, fully relaxed (Cureus 2023)',
      'Sciatic nerve before any try (EFORT Open Rev 2021) and after: injury from the reduction is rare but real (Cureus 2023)',
      'Reduced the same way as a native hip (NSW Emergency Care Institute). It went in in 54% of ED tries and 94% in theatre (Eur J Orthop Surg Traumatol 2025)',
      'About 25 minutes without success, or repeated tries: go to theatre. This is one study\'s cut-off, not a rule',
      'Turning without enough pull can break the bone round the stem (BMC Musculoskelet Disord 2022)'],
      gap:D('WikEM, Hip dislocation; NSW Emergency Care Institute, Hip dislocation, 2025; EFORT Open Rev 2021 (CC BY-NC), PMC8631236; Cureus 2025 (CC BY), PMC12107400; Cureus 2023 (CC BY), PMC10749215, and PMC10810627; Eur J Orthop Surg Traumatol 2025 (CC BY), PMC12611977; BMC Musculoskelet Disord 2022 (CC BY), PMC9585731'), next:'hipa'},
    hipa:{end:'refer', title:'Hip dislocation: after it is in', items:[
      'A clunk, felt or heard. It can be faint if the back of the socket is broken (UK Ministry of Defence)',
      'Sciatic nerve and pulses again (Cureus 2023)',
      PSAV,
      'New films, and a CT for a native hip, for a broken head or socket or a loose piece (EFORT Open Rev 2021 and 2026)',
      'A replaced hip: a pillow between the legs (NSW Emergency Care Institute), and a knee immobiliser helps stop the hip bending. Do not bend past 90 degrees, cross the midline or turn in (WikEM)',
      'Blood supply: bone death was 4.8% when reduced within 6 hours and 52.9% after, in one study of 98 adults (Cureus 2024). Not every study agrees that time decides it: reduce at once all the same',
      ORTH],
      links:[...REF, ['#hip-fracture-cpg', 'Hip fracture CPG']], gap:D('WikEM, Hip dislocation; ' + MOD + '; NSW Emergency Care Institute, Hip dislocation, 2025; EFORT Open Rev 2021 (CC BY-NC), PMC8631236, and 2026 (CC BY-NC), PMC12974760; Cureus 2024 (CC BY), PMC11095414; Cureus 2023 (CC BY), PMC10810627')},

    /* ---------- knee ---------- */
    kne:{st:'Knee dislocation', step:'Knee: the artery comes first', fig:'dis-types_knee', items:[
      'Feel the popliteal and both foot pulses and compare the legs. The popliteal artery is injured in about 25% (WikEM)',
      'A pulse does not clear the artery: 27% of those with an injured one had a pulse (EFORT Open Rev 2026)',
      'About half have gone back by themselves: a knee that is loose in several directions, or bends backwards when you lift the leg by the foot, may have been out (WikEM). Check it the same way',
      'No pulse: reduce it at once while someone calls vascular and orthopaedics (WikEM)',
      'A dimple in the skin on the inner side: do not try. The bone has pushed through the capsule: theatre (UK Ministry of Defence; EFORT Open Rev 2026)',
      'Peroneal nerve: foot up, big toe up, feeling in the first web space (WikEM)',
      'This is not a Green Zone patient: orthopaedics now'],
      gap:D('WikEM, Knee dislocation; EFORT Open Rev 2026 (CC BY-NC), PMC13150330; ' + MOD), next:'kneq'},
    kneq:{q:'Knee: which way did the tibia go?', pn:PSAH + PSAN + '.', pl:PSAL, hint:'No pulse: reduce it at once (WikEM), while someone calls vascular, orthopaedics and the EP. Never press in the hollow behind the knee: the artery is there (UK Ministry of Defence).', opts:[
      ['Behind the femur','knem1'],
      ['In front of the femur','knem2'],
      ['To the side','knes'],
      ['A dimple, or it will not go in','kner'],
      ['It is in: what next','knea']]},
    knem1:method('knee_post', 'Knee: the tibia is behind', 'knea'),
    knem2:method('knee_ant', 'Knee: the tibia is in front', 'knea'),
    knes:{step:'Knee: the tibia went to the side', items:[
      'No separate method is printed. Pull along the leg, then guide the upper tibia back towards the middle (UK Ministry of Defence)',
      'It comes with a fracture of the tibial plateau more often than the other types: film it, orthopaedics (Open Orthop J 2014)',
      PSAR + '.' + PSAN],
      gap:D(MOD + '; Open Orthop J 2014 (CC BY-NC), PMC4110394'), next:'knea'},
    kner:{end:'refer', title:'Knee dislocation that will not go in: theatre', items:[
      'Stop. More tries risk the skin, the nerves and the vessels (Eur J Orthop Surg Traumatol 2024)',
      'No dimple does not clear it: if it will not go in, suspect that something is caught in it (EFORT Open Rev 2026)',
      'Splint it, keep checking the pulses, and call orthopaedics and vascular now',
      ORTH],
      links:REF, gap:D('Eur J Orthop Surg Traumatol 2024 (CC BY), PMC10858095; EFORT Open Rev 2026 (CC BY-NC), PMC13150330')},
    knea:{end:'admit', title:'Knee dislocation: after it is in', items:[
      'ABPI in every one, and in a knee that went back by itself (UK Ministry of Defence). Under 0.9: CT angiogram, vascular team (WikEM; UK Ministry of Defence)',
      'No pulse once it is in: theatre, to look at the artery (WikEM; UK Ministry of Defence)',
      PSAV,
      'Blood flow back within 6 hours (St Emlyn\'s)',
      'Pulses again every 2 hours at the least (UK Ministry of Defence), for 48 hours in three sources and 72 in one. The artery can close days later (EFORT Open Rev 2026)',
      'WikEM\'s suggested algorithm admits even a knee with everything normal',
      'Splint it, and watch for compartment syndrome (UK Ministry of Defence; WikEM). Sources print the splint straight, or bent 10 to 20 degrees',
      ORTH],
      links:REF, gap:D('WikEM, Knee dislocation; ' + MOD + '; St Emlyn\'s, TTL tips 14, 2026; Case Rep Orthop 2021 (CC BY), PMC8112918; Indian J Orthop 2017 (CC BY-NC-SA), PMC5609377; Cureus 2025 (CC BY), PMC12551768; EFORT Open Rev 2026 (CC BY-NC), PMC13150330')},

    /* ---------- kneecap ---------- */
    pat:{st:'Kneecap (patella) dislocation', step:'Kneecap: is it a simple one?', fig:'dis-types_patella', items:[
      'It usually goes to the outer side, after a blow to a straight knee with the foot turned out, or a sudden cut or twist. The knee is held bent (WikEM)',
      'Diagnosed by looking. No film first unless you suspect a fracture (WikEM)',
      'Turned on its edge, with the skin tented over it, or stuck: do not keep trying. Film it and call orthopaedics first (Acute Med Surg 2025; Cureus 2023)',
      'Sedation is seldom needed; one dose of pain relief may help (WikEM)',
      PSAR + '. Whether that means a kneecap too is under Still to confirm: ask the EP'], pl:PSAL,
      gap:D('WikEM, Patella dislocation; Acute Med Surg 2025 (CC BY-NC), PMC12248621; Cureus 2023 (CC BY), PMC10480685'), next:'patm'},
    patm:method('patella', 'Kneecap: straighten the knee and push it in', 'pata'),
    pata:{end:'refer', title:'Kneecap dislocation: after it is in', items:[
      'Straight leg raise (RCEM); nerves and vessels (LITFL)',
      PSAV,
      'Films in everyone: AP, lateral and skyline (British Orthopaedic Association). Look for a loose piece of bone, the inner edge of the kneecap and the outer condyle (WikEM)',
      'Do not aspirate the swelling (British Orthopaedic Association)',
      'The splint differs. British Orthopaedic Association: no cast, a splint that lets the knee bend, for pain only, and walk on it at once. WikEM: a knee immobiliser, weight as tolerated',
      'Clinic within 2 weeks, physiotherapy within 3 (British Orthopaedic Association)',
      ORTH],
      links:[...REF, ['#xray-guide--kn', 'Knee films']], gap:D('RCEMLearning, Paedsy procedures; LITFL, Patellar dislocation; British Orthopaedic Association, First-time lateral patellar dislocation; WikEM, Patella dislocation') + ' Which splint the department uses is under Still to confirm.'},

    /* ---------- ankle ---------- */
    ank:{st:'Ankle dislocation', step:'Ankle: does it need straightening now?', fig:'dis-types_ankle', items:[
      'No pulse, or skin tented or stretched tight: straighten and splint it at once, before the film (WikEM; RCEM)',
      'Otherwise film first, without a long delay (British Orthopaedic Association). Most come with a fracture (WikEM)',
      'Pulses at the top of the foot and behind the inner ankle, refill, and feeling on the sole, the top of the foot and the first web space (UK Ministry of Defence)',
      'Open wound: do not wait. Orthopaedics now'],
      gap:D('WikEM, Ankle dislocation; RCEMLearning, Foot injuries part 1; British Orthopaedic Association, Ankle fractures and Arterial injuries; ' + MOD), next:'ankq'},
    ankq:{q:'Ankle: which way did the foot go?', pn:PSAH + PSAF + '.', pl:PSAL, hint:'No pulse, or skin tented or stretched tight: straighten it at once (WikEM; RCEM), while someone calls orthopaedics and the EP. Bend the knee for every type: it slackens the calf.', opts:[
      ['Behind the leg','ankm1'],
      ['In front of the leg','ankm2'],
      ['Outwards, usually with a fracture','ankl'],
      ['It is in: what next','anka']]},
    ankm1:method('ankle_post', 'Ankle: the foot is behind', 'anka'),
    ankm2:method('ankle_ant', 'Ankle: the foot is in front', 'anka'),
    ankl:{step:'Ankle: the foot went outwards', items:[
      'On the back, hip and knee bent to about 90 degrees, held by a helper who pulls back (Cureus 2026; WikEM)',
      'One hand cups the heel, the other holds the top of the foot. Bend the foot down and pull along the leg (WikEM, the hands as for a foot that went behind)',
      'Still pulling, bring the foot in towards the midline and turn the sole in (Foot Ankle Orthop 2023)',
      'Hold it for the splint: one hand pushes inwards on the outer ankle and heel, the other steadies the inner side of the shin (Cureus 2026)',
      'No source prints one whole method for this type, so there is no moving picture',
      PSAR + '.' + PSAF],
      gap:D('WikEM, Ankle dislocation; Foot Ankle Orthop 2023 (CC BY-NC), PMC10423454; Cureus 2026 (CC BY), PMC13663405') + ' Teaching background, not the department\'s procedure.', next:'anka'},
    anka:{end:'refer', title:'Ankle dislocation: after it is in', items:[
      'Pulses, refill and feeling again after every try. No pulse: orthopaedics at once (WikEM)',
      PSAV,
      'Below-knee backslab, with a sugar-tong splint (WikEM), the ankle at a right angle, leg up, no weight (WikEM; UK Ministry of Defence)',
      'Film again before the patient leaves the ED (British Orthopaedic Association)',
      'With a fracture, up to 43 to 50% need a second reduction (Eur J Trauma Emerg Surg 2025): film it again if anything changes',
      ORTH],
      links:[...REF, ['#xray-guide--ank', 'Ankle films']], gap:D('WikEM, Ankle dislocation; ' + MOD + '; British Orthopaedic Association, Ankle fractures; Eur J Trauma Emerg Surg 2025 (CC BY), PMC11968475')},

    /* ---------- subtalar ---------- */
    sub:{st:'Subtalar dislocation: the heel, below the ankle', step:'Heel, below the ankle: recognise it', fig:'dis-types_subtalar', items:[
      'Usually high energy. About 8 in 10 go inwards (WikEM): like a club foot. Outwards: like a flat foot (J Am Acad Orthop Surg Glob Res Rev 2021)',
      'About 25% are open, and about half have a fracture (WikEM)',
      'Nerves, vessels or skin at risk: do not wait for the film (RCEM; J Educ Teach Emerg Med 2024)',
      'On the lateral film the head of the talus lies above the navicular in the inward type and below it in the outward type (WikEM)',
      'Orthopaedics now'],
      gap:D('WikEM, Subtalar dislocation; RCEMLearning, Foot injuries part 1; J Am Acad Orthop Surg Glob Res Rev 2021 (CC BY), PMC8701958; J Educ Teach Emerg Med 2024 (CC BY), PMC11312880'), next:'subq'},
    subq:{q:'Which way did the foot go?', pn:PSAH + PSAS + '.', pl:PSAL, hint:'No pulse, or skin tented or stretched tight: straighten it at once (J Am Acad Orthop Surg Glob Res Rev 2021), while someone calls orthopaedics and the EP. Nerves, vessels or skin at risk: do not wait for the film (RCEM; J Educ Teach Emerg Med 2024). How it goes back: make it a little worse, pull, then reverse it.', opts:[
      ['Inwards (medial)','subm1'],
      ['Outwards (lateral)','subm2'],
      ['It is in: what next','suba']]},
    subm1:method('subtalar_med', 'Heel: the foot is turned in', 'suba'),
    subm2:method('subtalar_lat', 'Heel: the foot is turned out', 'suba'),
    suba:{end:'refer', title:'Subtalar dislocation: after it is in', items:[
      'Pulses, feeling and a film. Nerves or vessels are hurt in about 70% of outward ones: keep checking (J Educ Teach Emerg Med 2024)',
      PSAV,
      'Backslab, not a full cast (World J Orthop 2023)',
      'CT for everyone: another injury in up to 60% (J Am Acad Orthop Surg Glob Res Rev 2021)',
      'It did not go in: theatre. 32% needed an operation (Musculoskelet Surg 2022)',
      ORTH],
      links:REF, gap:D('J Am Acad Orthop Surg Glob Res Rev 2021 (CC BY), PMC8701958; World J Orthop 2023 (CC BY-NC), PMC10292063; J Educ Teach Emerg Med 2024 (CC BY), PMC11312880; Musculoskelet Surg 2022 (CC BY), PMC9617962')},

    /* ---------- toe and midfoot ---------- */
    toe:{st:'Toe or midfoot dislocation', step:'Toe: look carefully, then film', items:[
      'Easy to miss: a stubbed toe may be out, not only broken (RCEM)',
      'Film a toe that looks out, and every injured big toe (Clyde emergency departments)',
      'Digital block (RCEM; Clyde emergency departments)',
      'An open wound, as for any joint, or a toe that will not go in (Clyde emergency departments): orthopaedics',
      'Pain and swelling in the middle of the foot is another injury: do not miss a Lisfranc'],
      gap:D('RCEMLearning, Foot injuries part 1; Clyde Emergency Departments, Fracture guidelines'), next:'toeq'},
    toeq:{q:'Toe: which joint?', pn:PSAH + ' The sources use a digital block for a toe: ask the EP. Still to confirm.', pl:PSAL, opts:[
      ['At the ball of the foot','toem'],
      ['End joint of the big toe','toeb'],
      ['A joint of a small toe','toes'],
      ['Middle of the foot','toef'],
      ['It is in: what next','toea']]},
    toem:method('toe_mtp', 'Toe: at the ball of the foot', 'toea'),
    toeb:{step:'End joint of the big toe', items:[
      'Bend it further back while you pull, then bend it down, still pulling. A click (Jt Dis Relat Surg 2020; Int J Surg Case Rep 2018)',
      'Or no pull at all: press on the base of the end bone only (J Orthop Case Rep 2023, whose author warns that a pull can trap tissue)',
      'It looks straight but is stiff, longer or still painful: a sesamoid is caught inside. Orthopaedics',
      'So film it after, every time, and bend it to check',
      PSAB],
      gap:D('Jt Dis Relat Surg 2020 (CC BY-NC), PMC7607927, and Int J Surg Case Rep 2018 (CC BY), PMC6260377, for the pull; J Orthop Case Rep 2023 (CC BY-NC-SA), PMC10465733, for no pull and for the trapped sesamoid') + ' Teaching background, not the department\'s procedure.', next:'toea'},
    toes:{step:'A joint of a small toe', items:[
      'Block, reduce, film, strap to the next toe (Clyde emergency departments)',
      'No source found prints the hands or the direction for these joints',
      'A child\'s 4th or 5th toe: the reports are of ones that would not go in. Refer early',
      PSAB],
      gap:D('Clyde Emergency Departments, Fracture guidelines; Cureus 2026 (CC BY), PMC13139776'), next:'toea'},
    toef:{end:'refer', title:'Midfoot dislocation: refer', items:[
      'No method was found. No pulse, or skin about to die: straighten it at once, as for the ankle (RCEM), while someone calls orthopaedics and the EP',
      'Tarsometatarsal (Lisfranc): orthopaedics. Most have a CT and are fixed (RCEM). About 20% are missed at the first visit (WikEM)',
      'Films: AP, oblique and lateral. CT if they look normal but the swelling does not fit (RCEM)',
      'Feel the pulse on the top of the foot (WikEM)',
      ORTH],
      links:[...REF, ['#xray-guide--ft', 'Foot films']], gap:D('RCEMLearning, Foot injuries part 1; WikEM, Lisfranc injury')},
    toea:{end:'refer', title:'Toe dislocation: after it is in', items:[
      'Film again (RCEM; Clyde emergency departments)',
      PSAV,
      'Strap to the next toe, off after 3 weeks (East Sussex Healthcare leaflet, for a toe fracture or dislocation). At the ball of the foot, a slab or splint for 4 to 6 weeks in the case reports',
      'Walk as comfort allows, on the heel at first. 6 to 12 weeks to normal activity (the same leaflet)',
      'It will not go in (Clyde emergency departments), or the big toe is stiff, longer or still painful (J Orthop Case Rep 2023): orthopaedics',
      ORTH],
      links:REF, gap:D('Clyde Emergency Departments, Fracture guidelines; East Sussex Healthcare, Toe fracture or dislocation, 2023; RCEMLearning, Foot injuries part 1; J Orthop Case Rep 2023 (CC BY-NC-SA), PMC10465733; for the slab, Malays Orthop J 2022 (CC BY), PMC9791904 (6 weeks), and Cureus 2025 (CC BY), PMC12640513 (4 weeks)') + ' Who follows up a toe is under Still to confirm.'},

    /* ---------- jaw ---------- */
    jaw:{st:'Jaw dislocation', step:'Jaw: how did it go out?', fig:'dis-types_jaw', items:[
      'Mostly with no injury: a yawn, a meal, vomiting, dental work, or no cause found (Clin Oral Investig 2023). The mouth is open and will not close, with a dip in front of the ear (WikEM)',
      'By far the most go forwards (RCEM). One side only in 3 to 4 of 10 (three hospitals, 2018 to 2023); RCEM puts both sides at about 9 in 10',
      'One side out: the chin goes away from it (Head Face Med 2011). A broken condyle: the chin goes towards the broken side as the mouth opens and closes (Ministry of Health, 2019, p3). It is a guide, not proof',
      'The other types mostly come with a fracture (RCEM; WikEM). Look in the ear canal. Test feeling over the lower lip and chin (WikEM; RCEM)',
      'It can look like a stroke (Case Rep Gastroenterol 2016), or like a dystonia from a medicine (Case Rep Emerg Med 2015). Muscle spasm alone is unlikely to hold a mouth fixed open (J Med Case Rep 2013)',
      'Both can be true: metoclopramide and phenothiazines are listed among the causes of a jaw that keeps coming out (Ann Ib Postgrad Med 2017). If the medicine for dystonia does not work, CT the jaw: one patient had normal plain films and no dip in front of the ear, and CT showed both sides out (Case Rep Emerg Med 2015)',
      'Easily missed in a patient who cannot say so: after a severe stroke (Cureus 2024) or an anaesthetic (J Med Case Rep 2013)'],
      gap:DJ('WikEM, Mandible dislocation; RCEMLearning, Mandibular and temporomandibular joint injuries; ' + JCPG + '; how often: Clin Oral Investig 2023 (CC BY), PMC10329618, Open Access Emerg Med 2018 (CC BY-NC), PMC6214416, and Emerg Care J 2023 (CC BY-NC); the chin: Head Face Med 2011 (CC BY), PMC3127760; the look-alikes: PMC4929369, PMC5846181, PMC4576001, PMC11458201 and PMC4016029, all openly licensed'), next:'jawc'},
    jawc:{check:'any', q:'Jaw: any sign that it is not a simple one?', hint:'With none of these and a typical look, no film is needed first (European guideline, of a first dislocation). Every way of reducing it here is for one that went forwards with no injury.', items:[
      'An injury to the face or jaw: film or CT first (WikEM; European guideline)',
      'A cut or bruise on the chin with any gap in the bite: suspect a broken condyle, which can also leave a dip in front of the ear (Ministry of Health, 2019, pp 3 and 4)',
      'Bruising under the tongue, or a torn gum: suspect a broken jaw (RCEM)',
      'Blood from the ear (Ministry of Health, 2019, p2), or something pushing into the ear canal (WikEM)',
      'The mouth hardly opens (J Clin Med 2023), or a hard bump in front of the ear where the dip should be (J Korean Assoc Oral Maxillofac Surg 2013)',
      'A numb lip or chin (RCEM), or another nerve sign (WikEM)',
      'Out for over 2 weeks (Head Face Med 2011)'],
      opts:[['One or more: the maxillofacial team','jawr'],['None: a simple one','jawp']]},
    jawp:{step:'Jaw: the department\'s route for a simple one', items:[
      'Reduce it under procedural sedation and analgesia, PSA (the guide owner, 30 Dec 2026)',
      'Fill in the PSA form. A high-risk patient: ask the Emergency Physician first (PSA memo, 10 May 2021)',
      'Where: the form lists the Red Zone, the Yellow Zone and the IC ward, not the Green Zone (form PSA/JKT/HKL/2013)',
      'Two doctors, one who only watches the patient. A death from aspiration has been reported when a jaw was reduced under sedation (BMJ Case Rep 2009)',
      'Propofol: take care. Its yawns have been linked with a jaw coming out, and out again (the same paper)',
      'Ketamine: a procedure in the mouth or throat is on the UK list of reasons against it in a child (RCEM, 2020, pp5 and 6). No sedation trial, and no recommended dose, for a jaw was found: ask the EP which drug. One man of 78 had midazolam 1 mg IV (BMJ Case Rep 2009): one case, not a dose to copy',
      'After it is in: X-ray every one, and call the maxillofacial team (the guide owner, 30 Dec 2026)',
      'It will not go in: stop, and call them'],
      pl:[['#yellow-zone--psa', 'The PSA memo and form'], ['#psa', 'PSA: ready, drugs, doses, trouble']], gap:'Department: the guide owner, 29 and 30 Dec 2026; memo HKL/JK/98/188/3(13)2021, 10 May 2021, and its form. Under sedation: BMJ Case Rep 2009, PMC3029635. The maxillofacial team\'s number and hours are not in any document given: Still to confirm.', next:'jawq'},
    jawq:{q:'Jaw: which reduction?', hint:'The department: under PSA (30 Dec 2026). The European guideline starts with the traditional way, the first try with no medicine: by hand alone was enough in 69% in Helsinki and 61% in Bern. The sooner, the better the chance.', opts:[
      ['Traditional: thumbs inside','jaw1'],
      ['Patient lying flat, you behind the head','jaw5'],
      ['Syringe between the teeth','jaw2'],
      ['Wrist pivot','jaw3'],
      ['Muscle release, no push on the jaw','jaw6'],
      ['From outside the mouth','jaw4'],
      ['More ways, one paper each','jawm'],
      ['It is in: what next','jawa'],
      ['It will not go in','jawr']]},
    jaw1:method('jaw_hippo', 'Jaw: thumbs inside the mouth', 'jawa', [
      'A bite block may also be used (RCEM). One side at a time satisfies every source read; the European guideline also allows both together',
      'The head: some European surgeons hold it against their breastbone (European guideline, which does not say where they stand)',
      'Medicine: the department uses PSA (the guide owner, 30 Dec 2026). RCEM: an opioid and a sedative such as midazolam are common practice. The European guideline makes the first try with none, then pain relief or a muscle relaxant, then sedation or a general anaesthetic',
      'Midazolam: two patients over 60 had low oxygen for a short time, within 10 minutes (Emerg Care J 2023)'], DJ),
    jaw5:method('jaw_flat', 'Jaw: the patient lying flat', 'jawa', ['The German guideline prefers the patient sitting; the European one leaves it open'], DJ),
    jaw2:method('jaw_syringe', 'Jaw: roll a syringe between the teeth', 'jawa', [JAWAKE], DJ),
    jaw3:method('jaw_wrist', 'Jaw: wrist pivot', 'jawa', ['The European guideline: published studies put it at least level with the traditional way, but its members had no experience of it and did not recommend it'], DJ),
    jaw6:method('jaw_muscle', 'Jaw: muscle release', 'jawa', [JAWAKE], DJ),
    jaw4:method('jaw_outside', 'Jaw: from outside the mouth', 'jawa', ['For one side out, the European guideline allows it when the patient may have an infectious disease or dementia: no hand goes into the mouth', 'One side out: the pushing hand goes on that side (Clin Pract Cases Emerg Med 2017)'], DJ),
    jawm:{q:'Jaw: more ways to reduce it', hint:'Each rests on one paper, with little or nothing to compare it with. All are only for a jaw that went forwards with no injury.', opts:[
      ['A steady push while the patient moves','jaw9'],
      ['The patient\'s own head does the work','jaw10'],
      ['One side at a time, as a lever','jaw8'],
      ['Both hands on the same side','jaw7'],
      ['Standing behind, or the gag reflex','jawo']]},
    jaw9:method('jaw_steady', 'Jaw: a steady push while the patient moves', 'jawa', [
      JMOVE,
      'One round takes 1 to 2 minutes. It went in for all 42: 40 in 1.5 to 7 minutes, the other two in up to 15. 14 needed it repeated, two of them up to six times. None had sedation, and jaws out after an injury were left out'], DJ),
    jaw10:method('jaw_head', 'Jaw: the patient\'s own head does the work', 'jawa', [
      JMOVE,
      'Not in by 5 minutes: change to the usual way, with a local anaesthetic or sedation (the paper\'s own limit)',
      'All 81 with no fracture went in, with no sedation. All 83 took 28 to 280 seconds. 21 of the 83 had gone sideways or backwards: this guide does not use it for those. Two with a broken condyle were only lined up before their operation',
      'Afterwards the paper gave soft food for 2 weeks and a hand under the chin to yawn'], DJ),
    jaw8:method('jaw_lever', 'Jaw: one side at a time, as a lever', 'jawa', [
      JAWAKE,
      'It went in at the first try for 79 of 87. With both sides out, the other side went in by itself in 17 of 72. The three out for 2 to 3 weeks did not go in at the first try and needed more than hands, or many tries: a nerve block, or traction between the jaws. An old one goes to the maxillofacial team',
      'Afterwards the paper limited jaw movement for 20 days; how is not printed. It does not say to bind the jaw shut: follow the steps for after it is in'], DJ),
    jaw7:method('jaw_same', 'Jaw: both hands on the same side', 'jawa', [
      'It asks nothing of the patient (this guide\'s reasoning), and the paper says conscious sedation can be used with every way it lists',
      'The paper lists it beside three other ways, after one patient who was reduced the traditional way'], DJ),
    jawo:{step:'Jaw: standing behind, or the gag reflex', items:[
      'Only for a jaw that went forwards with no injury (RCEM; WikEM; European guideline)',
      'Standing behind the patient: thumbs inside as in the traditional way, wrapped (Clin Pract Cases Emerg Med 2017). That paper puts them on the molars; this guide keeps them beside and behind, off the teeth, as the European guideline does',
      'RCEM allows it from behind too. WikEM has the patient lying flat for it, which has its own step here',
      'Gag reflex: a probe rubbed on the soft palate. The gag lets go the muscle that holds the jaw out, and the mouth closes by itself (Head Face Med 2011). The way rests on one paper of 1987',
      'It went in for 15 of 17 in an Indian ED where nearly every patient had a medicine (Emerg Care J 2023, which does not describe it)',
      'Not in a drowsy patient (this guide\'s own caution): ask the maxillofacial team. How the patient sits, how many touches and who must not have it are not printed'],
      gap:DJ('Clin Pract Cases Emerg Med 2017 (CC BY), PMC5965220; ' + JESG + '; Head Face Med 2011 (CC BY), PMC3127760; Natl J Maxillofac Surg 2015 (CC BY-NC-SA), PMC4668726; Emerg Care J 2023 (CC BY-NC)') + ' Teaching background, not the department\'s procedure.', next:'jawa'},
    jawa:{end:'neutral', title:'Jaw dislocation: after it is in', items:[
      'The department: X-ray every one, and call the maxillofacial team (the guide owner, 30 Dec 2026)',
      'After PSA: vital signs every 15 minutes until fully conscious (the PSA form)',
      'The mouth closes. Look again before the patient goes: one jaw came out again within minutes (Indian J Palliat Care 2015), one two days later on a yawn (Ann Ib Postgrad Med 2017)',
      'Which film: no view is named for the department. RCEM, which films every one too, calls an OPG the best first plain film. The European guideline asks for none',
      'Soft food for the first days. No wide opening for 2 weeks (RCEM), no more than 2 cm (WikEM). A hand under the chin to yawn or laugh',
      'A bandage or chin strap is optional; consider one if it keeps coming out or was out for long (European guideline). RCEM: usually only for a patient who cannot follow the advice',
      'It often comes out again: 4 to 6 in 10 of the patients seen had had it before (three hospitals, 2018 to 2023). If it keeps coming out, call the maxillofacial team (J Med Case Rep 2013)',
      'Follow-up: the maxillofacial team (RCEM). When to come back is not printed: ask them when you call'],
      links:[['#yellow-zone--psaf', 'The PSA form']],
      gap:DJ('RCEMLearning, Mandibular and temporomandibular joint injuries; WikEM, Mandible dislocation; ' + JESG + '; PMC4617045, PMC5846181, PMC10329618, PMC6214416 and PMC4016029, openly licensed; Emerg Care J 2023 (CC BY-NC)') + ' The department\'s lines: the guide owner, 30 Dec 2026, and the PSA form (PSA/JKT/HKL/2013). The team\'s number and hours are under Still to confirm.'},
    jawr:{end:'refer', title:'Jaw dislocation: the maxillofacial team', items:[
      JAWT,
      'An injury or a fracture; backwards, sideways or upwards; an open one; a nerve sign (RCEM; WikEM). It will not go in, or it keeps coming out (J Med Case Rep 2013)',
      'WikEM admits an open one, one that went upwards, a fracture, a nerve injury, or one that will not go in',
      'After an injury, the airway comes first (RCEM)',
      'Up into the skull: do not pull. It can tear an artery inside the skull. CT, and a neurosurgeon first (J Clin Med 2023)',
      'Backwards: none of the ways here. They are for a jaw that went forwards, and in this one the condyle may already lie in the ear canal (WikEM). The maxillofacial team reduces it (RCEM)',
      'Stuck open after a crash: the condyle can be caught inside the cheekbone\'s arch. CT before anyone pulls (WikEM). In one Malaysian patient it would not go in by hand, days later or under a general anaesthetic (Case Rep Dent 2019)',
      'Film: the Ministry of Health uses CT or cone-beam CT for a broken condyle when feasible, plain films as the option (2019, Recommendation 2), and CT if the condyle may be in the skull or the ear canal (p7). RCEM: an OPG is the best first plain film. Other plain films of the jaw can be read as normal with both sides out: CT if in doubt (Case Rep Emerg Med 2015, one patient)',
      'Out for over 2 weeks: hard to reduce by hand (Head Face Med 2011). Of published ones out for over a month, over 4 in 10 treated within 3 months went in without an open operation, which in that review includes instruments and traction over days (Medicina 2025)'],
      links:[['#dislocations--jaw', 'The five ways a jaw goes out']], gap:DJ('RCEMLearning, Mandibular and temporomandibular joint injuries; WikEM, Mandible dislocation; ' + JCPG + '; J Clin Med 2023 (CC BY), PMC10253349; Case Rep Dent 2019 (CC BY), PMC6536950; Head Face Med 2011 (CC BY), PMC3127760; Medicina 2025 (CC BY), PMC12471310; PMC4016029 and PMC4576001 (CC BY)') + ' The team\'s number and hours are not in any document given: Still to confirm.'}
  },
  notes:[
    {l:'Where the sources differ', notes:[
      {h:'Dislocations', src:'The sources on each step, read 29 and 30 Dec 2026', items:[
        'Elbow: palm up and bent about 25 degrees (Open Orthop J 2017 and others) against palm down and bent 60 (RCEM). No comparison was read',
        'Elbow with a fracture: do not reduce in the ED (Clyde emergency departments) against reduce first, then the inpatient team (LITFL)',
        'Pain relief: Entonox or Penthrox may do for an elbow, some need sedation or a general anaesthetic (RCEM). A block for a finger (WikEM; Clyde emergency departments) or a toe (RCEM; Clyde emergency departments). Seldom sedation for a kneecap (WikEM). No sedation needed for a pulled elbow (LITFL). The department: when a joint is reduced, it is under PSA (30 Dec 2026)',
        'Pulled elbow: palm down first (WikEM; NHS Greater Glasgow and Clyde; a trial of 116). A 2020 trial, read only as an abstract, found palm up as good or better',
        'Finger, middle joint: bend it back first, then push (Clin Pract Cases Emerg Med 2020; WikEM) against only pull and push (Clyde emergency departments; NHS Highland)',
        'Finger, middle joint, splint: strapping (NHS Highland), bent 20 to 30 degrees for 3 weeks (WikEM), or a block at straight for 4 weeks (the Dutch guideline)',
        'Finger, end joint, splint: a mallet splint for 3 weeks (NHS Highland) against bent 10 to 20 degrees after a dislocation to the back (WikEM)',
        'Knuckle: bend the joint back first (J Orthop Case Rep 2021), do not, or not mentioned. Six sources warn against a pull along the hand; one uses a gentle pull (UK Ministry of Defence)',
        'Thumb: the metacarpal adducted (NHS Highland) against abducted (WikEM), in nearly the same sentence',
        'Hip, Allis: turned in and out, only in, only out, or not until it goes in',
        'Knee, splint: straight, 10 to 15 degrees, 15 to 20, or 20. Checks for 48 hours (three sources) or 72 (one)',
        'Kneecap: no cast and walk at once (British Orthopaedic Association) against a knee immobiliser (WikEM) or a plaster (LITFL)',
        'Ankle: the commonest is backwards (WikEM) or outwards (UK Ministry of Defence)',
        'Toe: pull and push (Malays Orthop J 2022) against press with no pull (one author)',
        'Jaw: thumbs beside and behind the molars (European guideline; RCEM), or on or beside them (WikEM). Four more papers: on the biting surface (BMJ Case Rep 2009), on the back molars or the pad behind them (West China J Stomatol 2019), behind the last molar (J Man Manip Ther 2020), or on the ridge outside (BMC Oral Health 2026). Afterwards: jaw movement limited for 20 days (West China J Stomatol) or soft food for 2 weeks (BMC Oral Health). Patient sitting (the German guideline) or lying flat (newer papers), both as the European one cites them; WikEM allows either. First try with no medicine (European guideline), or an opioid and a sedative as common practice (RCEM): the department uses PSA (30 Dec 2026). A film after in everyone (RCEM), or not asked for (European guideline): the department films every one (30 Dec 2026). Both sides in about 9 of 10 (RCEM) or 6 of 10 (three hospitals)']}]},
    {l:'Sources', notes:[
      {h:'Educational sites (admitted 26 Nov 2026, facts only)', src:'Read ' + DR, items:[
        'WikEM, wikem.org, CC BY-SA 4.0; RCEMLearning, rcemlearning.co.uk, CC BY-NC 3.0, its module pages with no licence line; LITFL, litfl.com, CC BY-NC-SA 4.0; St Emlyn\'s, stemlynsblog.org, CC BY-NC-SA 4.0',
        'Each in the guide\'s own words, credited to its source; none endorses this guide'],
        refs:[['WikEM, Elbow dislocation','https://wikem.org/wiki/Elbow_dislocation'],['WikEM, Radial head subluxation','https://wikem.org/wiki/Radial_head_subluxation'],['WikEM, Perilunate and lunate dislocations','https://wikem.org/wiki/Perilunate_and_lunate_dislocations'],['WikEM, Hip dislocation','https://wikem.org/wiki/Hip_dislocation'],['WikEM, Knee dislocation','https://wikem.org/wiki/Knee_dislocation'],['WikEM, Patella dislocation','https://wikem.org/wiki/Patella_dislocation'],['WikEM, Ankle dislocation','https://wikem.org/wiki/Ankle_dislocation'],['WikEM, Subtalar dislocation','https://wikem.org/wiki/Subtalar_dislocation'],['WikEM, Lisfranc injury','https://wikem.org/wiki/Lisfranc_injury'],['WikEM, Mandible dislocation','https://wikem.org/wiki/Mandible_dislocation'],['LITFL, Patellar dislocation','https://litfl.com/patellar-dislocation/'],['RCEMLearning, Foot injuries, part 1','https://www.rcemlearning.co.uk/modules/foot-injuries-and-foot-pain-part-1/lessons/injuries-to-the-subtalar-joint/topic/diagnosis-and-treatment-2/'],['St Emlyn\'s, X-ray before manipulating a displaced ankle fracture?','https://www.stemlynsblog.org/jc-x-ray-manipulating-displaced-ankle-fracture-st-emlyns/'],
          ['LITFL, Elbow dislocation','https://litfl.com/elbow-dislocation/'],['LITFL, The hurty elbow','https://litfl.com/the-hurty-elbow/'],['RCEMLearning, Traumatic elbow injuries','https://www.rcemlearning.co.uk/reference/traumatic-elbow-injuries/'],['RCEMLearning, Paedsy procedures','https://www.rcemlearning.co.uk/foamed/paedsy-procedures/'],['RCEMLearning, Minor injuries: wrist','https://www.rcemlearning.co.uk/foamed/minor-injuries-wrist-injuries/'],['RCEMLearning, Toe dislocation','https://www.rcemlearning.co.uk/modules/foot-injuries-and-foot-pain-part-1/lessons/toe-injuries/topic/dislocation/'],['RCEMLearning, Mandibular and temporomandibular joint injuries','https://www.rcemlearning.co.uk/reference/mandibular-and-temporomandibular-joint-injuries/'],['St Emlyn\'s, TTL tips 14','https://www.stemlynsblog.org/ttl-tips-14-should-i-cta-this-limb-injury/']]},
      {h:'Guidelines and hospital papers (facts only, in the guide\'s own words)', src:'Read ' + DR, items:[
        'UK Ministry of Defence, Clinical Guidelines for Operations: Joint dislocations, v1.0, reviewed 21 May 2026 (Crown copyright). It is written for care where there may be no X-ray',
        'British Orthopaedic Association standards: first-time patellar dislocation; ankle fractures; arterial injuries. NSW Emergency Care Institute: hip and elbow dislocation',
        'NHS Highland, Hand injuries (Nov 2025); NHS Greater Glasgow and Clyde, Pulled elbow (May 2026); Clyde Emergency Departments, Fracture guidelines; leaflets of James Paget Hospital and East Sussex Healthcare',
        'These are British and Australian hospital documents, not Malaysian ones. No Malaysian document with reduction steps was found',
        'Four more ways to reduce a jaw, added at the guide owner\'s request (30 Dec 2026), come from papers that are not openly licensed, or whose licence allows no adapted copy: BMJ Case Rep 2009; West China J Stomatol 2019, in Chinese and translated by one reader; J Man Manip Ther 2020; BMC Oral Health 2026. Facts only: no text or picture of theirs is copied',
        'Malaysian, for the jaw: Ministry of Health, Management of Mandibular Condyle Fractures, 2nd edition, 2019. Its signs and films only; it does not cover a dislocated jaw'],
        refs:[['Jaw, four ways beside one patient, BMJ Case Rep 2009','https://pmc.ncbi.nlm.nih.gov/articles/PMC3029635/'],['Jaw, as a lever (in Chinese), West China J Stomatol 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC7030094/'],['Jaw, a steady push, J Man Manip Ther 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC8550524/'],['Jaw, the patient\'s own head, BMC Oral Health 2026','https://pmc.ncbi.nlm.nih.gov/articles/PMC13238142/'],['Ministry of Health Malaysia, Management of Mandibular Condyle Fractures, 2nd edition','https://drive.google.com/file/d/17zgBeoMbAiyRuPTSnnBhgDAoQ_wi6iRE/view'],['UK Ministry of Defence, Joint dislocations','https://cgo.mod.uk/clinical-guidelines-for-operations/treatment-guidelines/musculoskeletal/joint-dislocations/'],['British Orthopaedic Association, patella','https://www.boa.ac.uk/resource/boast-assessment-and-management-of-first-time-lateral-patellar-dislocation.html'],['British Orthopaedic Association, ankle','https://www.boa.ac.uk/resource/boast-12-pdf.html'],['British Orthopaedic Association, arteries','https://www.boa.ac.uk/resource/diagnosis-and-management-of-arterial-injuries-associated-with-musculoskeletal-trauma.html'],['NSW Emergency Care Institute, hip','https://aci.health.nsw.gov.au/networks/eci/clinical/tools/hip-dislocation'],['NSW Emergency Care Institute, elbow','https://aci.health.nsw.gov.au/networks/eci/clinical/tools/elbow-dislocation']]},
      {h:'Openly licensed journal articles (admitted 29 Dec 2026)', src:'Read on PubMed Central, ' + DR, items:[
        'Each is named with its PMC number in the source line of the page that uses it. Some are single case reports: the page says so where it matters'],
        refs:[['Simple elbow dislocations, Open Orthop J 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5721315/'],['Children\'s elbows, Open Orthop J 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5721346/'],['Pulled elbow trial, Indian J Orthop 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6394198/'],['Finger, middle joint, Clin Pract Cases Emerg Med 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7219985/'],['Knuckle, Cureus 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12477520/'],['Hip reductions, Orthop Rev 2016','https://pmc.ncbi.nlm.nih.gov/articles/PMC4821229/'],['Hip, Allis, Life 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12028609/'],['Knee, EFORT Open Rev 2026','https://pmc.ncbi.nlm.nih.gov/articles/PMC13150330/'],['Ankle, Cureus 2026','https://pmc.ncbi.nlm.nih.gov/articles/PMC13663405/'],['Subtalar, J Am Acad Orthop Surg Glob Res Rev 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8701958/'],['Toe, Malays Orthop J 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC9791904/'],['Jaw, European guideline, J Clin Med 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8584777/'],['Jaw, five ways in one paper, Clin Pract Cases Emerg Med 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5965220/'],['Jaw, 260 patients in Helsinki, Clin Oral Investig 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10329618/'],['Jaw, 32 patients in Bern, Open Access Emerg Med 2018','https://pmc.ncbi.nlm.nih.gov/articles/PMC6214416/'],['Jaw, 175 patients in an Indian ED, Emerg Care J 2023','https://doi.org/10.4081/ecj.2023.11643'],['Jaw, muscle release, Emerg Med J 2026','https://pmc.ncbi.nlm.nih.gov/articles/PMC13691688/'],['Jaw, up into the skull, J Clin Med 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10253349/'],['Jaw, inside the cheekbone, Case Rep Dent 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6536950/']]}]}],
  notesFoot:'No Malaysian guideline on reducing a dislocated joint was found. Facts from open educational sources, foreign guidelines and openly licensed articles, in the guide\'s own words; where they differ each is named, and the department\'s choice is under Still to confirm. Not a department protocol.',
  see:[['#shoulder-dislocation','Shoulder dislocation'],['#referral-rules--ortho','Orthopaedics: on call or clinic?'],['#xray-guide','Reading X-rays'],['#wounds--db','Digital block'],['#hip-fracture-cpg','Hip fracture CPG']]
};
P['dislocations'].kinds = {neutral:'What the sources say'};
eduSteps('dislocations');

/* ---------- the shoulder: each reduction on its own step, moving on real bones ---------- */
const S = P['shoulder-dislocation'], N = S.nodes;
N.rec.fig = 'dis-types_shoulder';
N.risk = {step:'Before you reduce: fracture, tries, and when to stop', items:[
  PSAR + '. Some sources below count tries made without sedation',
  'A greater tuberosity fracture alone: one ED audit reduces it under sedation. A surgical neck fracture: not in the ED, a general anaesthetic (Ir J Med Sci 2026)',
  'With a tuberosity fracture on the film: CT before the reduction if over 50, or if the film hints at a neck fracture (the same audit: its authors\' opinion, 39 patients). The department\'s orthopaedic team decides',
  'The reduction itself can break the bone: mostly in patients over 40, mostly women who already have a greater tuberosity fracture (the Dutch guideline, 2026). 21 of 359 in one orthopaedic series (Eur J Med Res 2021)',
  'It failed once: the Dutch guideline takes a CT before the next try. Others allow two, then a CT or an anaesthetic (Unfallchirurgie 2026), or a third under sedation, then films and orthopaedics at once (S Afr Fam Pract 2023)',
  'Stop at once for growing pain, a grating feel or a new suspicion of fracture. At resistance, hold the pull; do not pull harder (Unfallchirurgie 2026, its authors\' clinical sense)',
  'A third try, under sedation: a method done on the back, for the airway (S Afr Fam Pract 2023)',
  'Pulses before and after, every time (J Orthop Case Rep 2018). Nerve signs in 6% of one series, more in older patients and in a first dislocation (Musculoskelet Surg 2022)',
  'Use a method you know well (the Dutch guideline). Without sedation, three families of method work equally often, about 8 in 10 (Eur J Trauma Emerg Surg 2023)',
  D('Ir J Med Sci 2026 (CC BY), PMC13342023; the Dutch multidisciplinary guideline, Acta Orthop 2026 (CC BY), PMC13455169; Eur J Med Res 2021 (CC BY), PMC8274043; Unfallchirurgie 2026 (CC BY), PMC13796665; S Afr Fam Pract 2023 (CC BY), PMC10331046; J Orthop Case Rep 2018 (CC BY-NC), PMC6343555; Musculoskelet Surg 2022 (CC BY), PMC10432320; Eur J Trauma Emerg Surg 2023 (CC BY), PMC10229450')], next:'techq'};
/* the shoulder's own way in to the rule */
const sm = (k, t, more) => { const n = method(k, t, 'aft', more); n.items = [...n.items, n.gap]; delete n.gap; return n; };
N.mfares = sm('fares', 'Shoulder: FARES', ['Often without sedation (WikEM). The department: when a joint is reduced, it is under PSA (30 Dec 2026)']);
N.mext = sm('extrot', 'Shoulder: external rotation');
N.mcun = sm('cunningham', 'Shoulder: Cunningham', ['Often without sedation (WikEM)', PSAW]);
N.mmil = sm('milch', 'Shoulder: Milch, sitting', ['WikEM lists Milch among the ways that usually need sedation; here it is drawn sitting', PSAW]);
N.mscap = sm('scapular', 'Shoulder: scapular manipulation');
N.mstim = sm('stimson', 'Shoulder: Stimson');
N.mspaso = sm('spaso', 'Shoulder: Spaso');
N.mtrac = sm('traction', 'Shoulder: traction and countertraction');
N.mkoch = sm('kocher', 'Shoulder: Kocher');
N.minf = {...sm('inferior', 'Shoulder, inferior: in two steps'), next:'inf'};
N.noed.links = [['#shoulder-dislocation--risk', 'Before you reduce: fracture and when to stop'], ...N.noed.links];
N.techq = {q:'Which reduction?', pn:PSAH + ' Under sedation, face down is the risk: the patient may suffocate (WikEM, of Stimson). One paper asks for a way done on the back, for the airway (S Afr Fam Pract 2023, of a third try, the one it sedates).', pl:PSAL, hint:'No method is proven best (RCEM), though FARES, Spaso, external rotation and Milch did better than Stimson in one analysis (RCEM FOAMed). Use one you know. Tap one to see it move on real bones.', opts:[
  ['FARES: on the back','mfares'],
  ['External rotation: on the back, no pull','mext'],
  ['Cunningham: sitting, massage','mcun'],
  ['Milch: sitting, arm goes up','mmil'],
  ['Scapular manipulation: face down','mscap'],
  ['Stimson: face down with a weight','mstim'],
  ['Spaso: on the back, arm straight up','mspaso'],
  ['Traction and countertraction','mtrac'],
  ['Kocher: leverage, more risk','mkoch'],
  ['Inferior, the arm straight up: in two steps','minf'],
  ['In words: FARES, Cunningham, Davos, Snowbird, Spaso','tno'],
  ['In words: Kocher, Milch, scapular, Stimson, traction','tsed']]};
/* an inferior one: the page keeps its warnings, and the way to the two steps */
N.inf.links = [['#shoulder-dislocation--minf', 'See the two steps on real bones'], ...(N.inf.links || [])];
N.inf.items = [...N.inf.items, 'It can arrive with the arm down at the side and look like an anterior one: look at the film first (J Orthop Surg Res 2009)', 'Nerve signs in 8 of 38 (J Clin Med 2022, PMC8779502); WikEM prints 60% for the axillary nerve. Some show only afterwards: check before and after'];
N.postend.items = [...N.postend.items, 'Do not turn the arm outwards to get it in: it can break the neck or the tuberosities (Cureus 2024). Two reviews ask for a general anaesthetic, others have used sedation', 'The hands, from one review: a helper pulls the arm across the body, bent forward and turned in, while you press the head forwards from behind. It is in when the arm will turn outwards again (EFORT Open Rev 2019). Turn it gently, never by force (UK Ministry of Defence)'];
N.postend.gap += ' ' + D('Cureus 2024 (CC BY), PMC10866325; EFORT Open Rev 2019 (CC BY-NC), PMC6540946; ' + MOD);
S.notes[0].notes[0].items.push(
  'Scapular manipulation: the lower tip is pushed towards the spine by all; then upwards (the Dutch guideline), backwards (WikEM) or downwards (S Afr Fam Pract 2023)',
  'Stimson: the weight for 20 to 30 minutes (WikEM) against 10 to 20 (Front Med 2026)',
  'Traction and countertraction: the arm 90 degrees out (Jt Dis Relat Surg 2023), or less in other versions. That paper does not print the bend of the elbow (it is drawn straight); three others bend it to 90',
  'When it fails once: a CT before the next try (the Dutch guideline); two tries, then a CT or an anaesthetic (Unfallchirurgie 2026); or a third under sedation (S Afr Fam Pract 2023)');
N.tno.items = [...N.tno.items, 'Cunningham, Davos and Snowbird: ' + PSAW[0].toLowerCase() + PSAW.slice(1)];
N.aft.items = [...N.aft.items.slice(0, 1), PSAV, ...N.aft.items.slice(1)];
S.kw += ' external rotation method leidelmeyer hennepin';
S.see = [...(S.see || []), ['#dislocations', 'Dislocations of every other joint']];
}
/* the ways in from the pages people start on */
P['referral-rules'].see = [...(P['referral-rules'].see || []), ['#dislocations', 'Dislocations: types and how each is reduced']]; // @light
P['trauma-walkins'].see = [...(P['trauma-walkins'].see || []), ['#dislocations', 'Dislocations: types and how each is reduced']]; // @light
P['missed-fractures'].see = [...(P['missed-fractures'].see || []), ['#dislocations', 'Dislocations: types and how each is reduced']]; // @light
P['xray-guide'].see = [...(P['xray-guide'].see || []), ['#dislocations', 'Dislocations: types and how each is reduced']];
P['hip-fracture-cpg'].see = [...(P['hip-fracture-cpg'].see || []), ['#dislocations--hip', 'Hip dislocation']];

/* ---------- See it done: films for these steps (each film's three still frames looked at, 29 Dec 2026) ---------- */
Object.assign(SEE, (() => {
  const Y = (id, t) => 'https://www.youtube.com/watch?v=' + id + (t ? '&t=' + t + 's' : ''), V = 'video', A = 'animation', a = SEE['shoulder-dislocation--tno'], b = SEE['shoulder-dislocation--tsed'], of = (l, n) => l.filter(x => x[0] === n), out = {};
  const pull = ['Pulled elbow', [[Y('NPqNlGeZw8k'), 'The Gurney Room', V, '0:50', 'On a skeleton arm: both ways'], [Y('JUr4xazNdFM'), 'Don\'t Forget the Bubbles', V, '5:42', 'A talk: both ways, and what to do when it fails']]];
  const hips = ['Hip reductions, acted', [[Y('1zvelGbVn04'), 'JournalFeed', V, '1:41', 'Allis, Captain Morgan, Whistler and Stimson. Its Stimson puts the hand behind the knee, where this guide\'s source pushes on the lower leg']]];
  const jaws = ['Reducing a jaw', [[Y('OLPu0vwmTpo'), 'The Gurney Room', V, '0:35', 'On a plastic skull: how the joint goes in and out'], [Y('98CEN4GUMB4'), 'Aly Maher', V, '1:02', 'The traditional way, on a plastic skull'], [Y('_9Vy1QsZ7k0'), 'Core EM', V, '2:22', 'The traditional way and the syringe']]];
  const jsyr = ['Syringe between the teeth', [[Y('FfPG6V-aOzk'), 'Fauquier ENT', V, '3:31', 'A skull and a model head. Made for patients: it teaches them to do it themselves, which this guide does not']]];
  const pip = ['Finger, both directions', [[Y('tJjerc616rM'), 'Medscape', V, '1:33', 'On a model finger']]];
  const lun = ['Lunate and perilunate', [[Y('_Qw6_Fl-xpI'), 'nabil ebraheim', A, '2:50'], [Y('RqLVaelBKHM'), 'Emergency Topics 101', V, '3:49', 'How to tell them apart on the film']]];
  Object.assign(out, {
    'shoulder-dislocation--mfares':of(a, 'FARES'), 'shoulder-dislocation--mcun':of(a, 'Cunningham'), 'shoulder-dislocation--mspaso':of(a, 'Spaso'),
    'shoulder-dislocation--mkoch':of(b, 'Kocher'), 'shoulder-dislocation--mmil':of(b, 'Milch'), 'shoulder-dislocation--mscap':of(b, 'Scapular manipulation'), 'shoulder-dislocation--mstim':of(b, 'Stimson'), 'shoulder-dislocation--mtrac':of(b, 'Traction and countertraction'),
    'shoulder-dislocation--minf':[['Inferior dislocation', [[Y('k_ORI51luFI'), 'EM:RAP Medical Education', V, '1:00', 'Its page does not say which method it shows']]]],
    'shoulder-dislocation--mext':[['External rotation', [['https://www.msdmanuals.com/professional/injuries-poisoning/how-to-reduce-dislocations-and-subluxations/how-to-reduce-anterior-shoulder-dislocations-using-external-rotation-hennepin-technique', 'MSD Manual, professional edition', V]]]],
    'dislocations--elbm3':[['Elbow, face down', [[Y('MAKqZZrzdOE'), 'FIFA', V, '1:11', 'Acted. The doctor pulls by hand; no weight']]]],
    'dislocations--elbq':[['Reducing an elbow', [[Y('mlAOGgocRnk'), 'MidAmerica Orthopaedics', V, '2:28', 'Its page does not say which method it shows']]]],
    'dislocations--pulq':[pull], 'dislocations--pulm1':[pull], 'dislocations--pulm2':[pull],
    'dislocations--finm1':[pip], 'dislocations--finm2':[pip],
    'dislocations--mcpm':[['Knuckle dislocations, a lecture', [[Y('jRqxH6Tl7KE'), 'GK Hand Surgery', V, '23:00', 'Long for a shift. Signs of a complex one, then the reduction']]]],
    'dislocations--thu':[['Thumb dislocations, a lecture', [[Y('YVa7jkO6QNc'), 'GK Hand Surgery', V, '18:37', 'Long for a shift']]]],
    'dislocations--fina':[['Elson\'s test for the central slip', [[Y('G9HY0qXWUvE'), 'Mike Hayton', V, '1:20']]]],
    'dislocations--lun':[lun],
    'dislocations--hipm1':[hips], 'dislocations--hipm2':[hips], 'dislocations--hipm3':[hips], 'dislocations--hipw':[hips],
    'dislocations--patm':[['Kneecap', [[Y('57dGvS4JL4k'), 'PEMBlog', V, '0:48'], [Y('qi3pHpNjfWc'), 'The Gurney Room', V, '0:10', 'On a model knee']]]],
    'dislocations--ankl':[['Reducing and splinting an ankle', [[Y('8hodXLUHwLw'), 'Trauma Pro', V, '12:13', 'Long. Every type, and the splint']]]],
    'dislocations--jaw1':[jaws], 'dislocations--jaw2':[jsyr, jaws]});
  return out;
})());

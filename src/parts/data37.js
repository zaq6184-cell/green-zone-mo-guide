/* ================= 14 Dec 2026: IV antibiotics and the tent (memo of 27 Aug 2026) =================
   Krishna gave the memo on 14 Dec 2026 ("incorporate this into the green zone guide. make it is interactive animated premium",
   and for the film "27 Aug IV antibiotic memo. make it animated video using flow"). A department memo (standing rule 6):
   HKL/JK/98/188/3( )26, dated 27 Ogos 2026, the running number blank as printed, "RALAT" (an erratum) of the directive on giving IV
   antibiotics and placing Green Zone patients in the unsupervised zone (TENT), in force from 24 Ogos 2026 (paragraph 4). Read from
   its page images: the PDF has no text layer. It replaces the step from memo (10)26 of 30 Jun 2026 under the same key (gz-rules--ivab):
   the CCA chair and the bedded zone first are not in this memo; the guide owner said on 14 Dec 2026 that they still stand ("yes still stand"), so
   they keep their own step, ivcca. Where a patient who does not meet the tent's criteria waits is his second answer of the same day, quoted on tentno: they stay in the
   Green Zone, and one who is unstable is uptriaged.
   Lampiran A is the flow chart, Lampiran B the tent's criteria and terms, both quoted as printed (two items numbered 3 in Lampiran B's
   list; "Yelow Obs" in its key); AMPLE and the 7 'R are named, not expanded (rule 8). The signature block is covered on the page
   snapshots (src/memos.js, sources/memos/covers.json). Nothing typed is kept (rule 4): the tent check ticks on screen only, and its
   6-hour clock is a reminder in memory, like the referral clocks. */
(function(){
  const G = P['gz-rules'];
  MEMOS['2026-ivtent'] = {list:false, kind:'Department memo', ref:'HKL/JK/98/188/3( )26', date:'27 Aug 2026',
    t:'Ralat: Arahan pemberian IV antibiotik dan pengurusan penempatan zon tanpa pengawasan (TENT) pesakit Zon Hijau',
    pages:[[1, 'Memo'], [2, 'Lampiran A: flow chart'], [3, 'Lampiran B: the tent']],
    cap:'The memo and its two attachments as scanned; the signature block is covered. The running number is blank as printed.'};
  const SRC = (more) => 'Source: memo HKL/JK/98/188/3( )26, 27 Aug 2026 (RALAT: Arahan pemberian IV antibiotik dan pengurusan penempatan zon tanpa pengawasan (TENT) pesakit Zon Hijau), in force from 24 Aug 2026' + (more ? ', ' + more : '') + '.';

  G.nodes.menu.opts.splice(G.nodes.menu.opts.findIndex(o => o[1] === 'ivab') + 1, 0, ['The tent: who may wait there', 'ivtent'], ['The CCA chair, ISO 3 and YZ Extension (30 Jun 2026)', 'ivcca']);

  /* The step keeps its key and title (links, Where next and the tests use them); its content is the memo of 27 Aug 2026 */
  const N = G.nodes.ivab;
  /* The 30 Jun 2026 lines on the bedded zones, the CCA chair, the HO in the CCA and YZ Extension (data11.js items 4 to 8): the 27 Aug
     memo does not repeat them, and the guide owner said on 14 Dec 2026 that they still stand ("yes still stand"). Kept as printed, in
     their own step. */
  const CCA = N.items.slice(3);
  N.fig = 'ivflow';
  N.items = [
    'Make sure every patient on an IV antibiotic plan has a plan for admission to the ward (note 1)',
    'Update the care plan and make sure the patient\'s record (RPP) is complete, for example the blood results, X-ray and other related documents (you, the Green Zone MO)',
    'Write the in-patient prescription slip, and make sure the IV antibiotic is one that is allowed and the dose is correct (you). The slip is filled in completely and stamped (note 2)',
    'The Green Zone PPK puts a wristband on every patient, with the patient\'s name written on it, and makes sure it is on the right patient',
    'The MO or PPK sends the patient to the treatment room (Bilik Rawatan), with the in-patient prescription slip and its details filled in completely',
    'In the treatment room the PPP receives the patient, seats them on a chair and checks the in-patient prescription slip',
    'The PPP takes an AMPLE history and makes sure the 7 \'R are met before giving the antibiotic, and gives it as written on the prescription',
    'The PPP watches the patient for 30 minutes in the treatment room, for signs of an allergic reaction and the vital signs',
    'After 30 minutes with no allergic reaction, the patient is placed in the tent, with no staff watching (tent tanpa pengawasan)',
    'The antibiotics allowed for a patient placed in the tent are IV Augmentin, IV Rocephin (ceftriaxone), IV Cefuroxime and IV Unasyn (note 3: \"Kategori pesakit dan antibiotik yang dibenarkan untuk ditempatkan di tent\")',
    'A bed is free in Yellow Observation or the ISO Ward: the MO or PPK sends the patient to that bedded zone. Accepted through BOAT: the patient moves to the main ward',
    'The Green Zone PPK does the routine case passing over whenever the patient changes zone or goes to the ward (BOAT)',
    'You and the PPK keep the patient\'s move to the tent up to date and made known, so the patient\'s status and location are known and recorded (note 4)'];
  N.items.push('The CCA chair, the HO in the CCA, ISO 3 and YZ Extension from the memo of 30 Jun 2026 still stand (the guide owner, 14 Dec 2026: "yes still stand"): see their step');
  N.links = [['#gz-rules--ivtent', 'The tent: who may wait there'], ['#gz-rules--ivcca', 'The CCA chair, ISO 3 and YZ Extension (30 Jun 2026)'], ['#gz-rules--wait', 'Patients who should not wait outside'], ['#gz-rules--sepsis', 'Sepsis found in the Green Zone (memo, 30 May 2024)']];
  N.gap = SRC('with Lampiran A, its flow chart (Carta aliran penempatan dan pemberian IV antibiotik pesakit dari Zon Hijau); the running number is blank as printed') +
    ' Why: delays in giving IV antibiotics to Green Zone patients waiting for a ward bed, "No Bed Available" (NBA), affected the quality of their care (paragraph 2). It corrects the directive of memo HKL/JK/98/188/3(10)26, 30 Jun 2026, whose bedded zones, CCA chair with the HO in the CCA, ISO 3 and YZ Extension it does not repeat; the guide owner said on 14 Dec 2026 that they still stand, so they keep their own step.';

  G.nodes.ivcca = {end:'neutral', title:'The CCA chair, ISO 3 and YZ Extension (memo of 30 Jun 2026)', items:CCA,
    links:[['#gz-rules--ivab', 'IV antibiotics when no bed is free'], ['#gz-rules--ivtent', 'The tent: who may wait there']],
    gap:'Source: memo HKL/JK/98/188/3(10)26, 30 Jun 2026 (Arahan pengurusan penempatan dan pemberian IV antibiotik pesakit Zon Hijau), with its flow chart. The memo of 27 Aug 2026 corrects it and does not repeat these lines; the guide owner said on 14 Dec 2026 that they still stand ("yes still stand"). The two memos do not say how the CCA chair and the tent are shared. Where they differ on who gives the antibiotic and who does the passing over (30 Jun: the bedded zone\'s or the YZ Extension\'s PPP or nurse; 27 Aug: the treatment room\'s PPP, and the Green Zone PPK), the memo of 27 Aug 2026 is the later one; which applies is under Still to confirm.'};

  G.nodes.ivtent = {q:'May this patient wait in the tent?', check:'all', fig:'memo-2026-ivtent',
    hint:'Lampiran B of the memo of 27 Aug 2026, as printed.',
    items:[
      'A Green Zone patient: "Hanya pesakit dari Zon Hijau sahaja" (1)',
      'Stable, and needs no clinical monitoring (2)',
      'Not 85 or over with a diagnosis of sepsis, there for antibiotics: the age group not allowed (3)',
      'One of the patients the list names: on an IV drip from the Green Zone; on antibiotics from the Green Zone; waiting for admission to the ward; or discharged and waiting for family to collect them (3 to 6)',
    'Not on an IV antibiotic, or on one that Lampiran A allows in the tent: IV Augmentin, IV Rocephin, IV Cefuroxime or IV Unasyn (note 3)'],
    opts:[['All of these hold', 'tentok'], ['Not all of these hold', 'tentno']]};

  G.nodes.tentok = {end:'neutral', title:'The tent: the terms while the patient waits', items:[
    'Ages allowed: 64 and under; 65 and over, "disarankan ditemani oleh waris/penjaga" (a family member or carer with them is advised) (criterion 3)',
    'A patient on an IV antibiotic: the antibiotics allowed in the tent are IV Augmentin, IV Rocephin, IV Cefuroxime and IV Unasyn (Lampiran A, note 3)',
    'The patient stays no more than 6 hours. After 6 hours staff reassess whether the patient stays, the destination of care (disposition), or discharge from the zone (criterion 7)',
    'Who reassesses: the PPP reassesses after 6 hours, or the PPK repeats the vital signs (the guide owner, 14 Dec 2026: "the PPP reassesses after 6 hours or Ppk repeats the vital signs")',
    'The tent is a temporary zone with no clinical staff watching, used only for the purpose its criteria set (terms 1 and 2)',
    'Only patients may be in the tent. Family may not, except as a companion for: a patient who cannot walk or move about on their own; a child aged 12 or under; a detained person (OKT) brought by the police (term 3)',
    'Staff may decide where the patient sits, and may move or transfer the patient as the situation needs (term 4)',
    'No charging of mobile phones, and no selling, promotion or insurance business in the tent (term 5)',
    'Equipment, personal belongings and valuables are the patient\'s own responsibility (term 6)',
    'The department gives no food or diet to patients placed in the tent (term 7)',
    'Any change in the patient\'s clinical condition while in the tent must be reported to staff at once (term 8)'],
    links:[['#gz-rules--ivab', 'IV antibiotics when no bed is free'], ['#handover--tl', 'The team leader at the end of the shift']],
    gap:'The tent is a temporary zone with no clinical staff watching ("zon penempatan sementara tanpa pengawasan petugas klinikal"), used to ease crowding in the CCA (paragraph 4). Lampiran B says only "petugas" (staff) reassess after 6 hours; who does is the guide owner\'s answer of 14 Dec 2026, quoted above. Lampiran B numbers its list 1, 2, 3, 3, 4, 5, 6, 7, as printed; the guide reads items 3 to 6 as the patients the tent takes, since one patient cannot be both waiting for admission and discharged. ' + SRC('Lampiran B: Kriteria and Terma dan peraturan pesakit di zon tanpa pengawasan (TENT)')};

  G.nodes.tentno = {end:'neutral', title:'Not for the tent', items:[
    'The tent takes only patients who meet Lampiran B\'s criteria',
    'Patients 85 and over diagnosed with sepsis are not placed there for antibiotics (criterion 3): they are uptriaged to a higher zone, such as the Yellow Zone, and to Resus if unstable (the guide owner, 14 Dec 2026: "Patients aged 85 or over with sepsis may not go there for antibiotics but need to be uptriaged to higher zone like yellow zone and resus if unstable")',
    'Any other patient who does not meet the criteria stays in the Green Zone, not in the tent',
    'A patient who is unstable is uptriaged to another zone (the guide owner, 14 Dec 2026: "they stay in but if unstable need to be uptriaged to other zones")'],
    links:[['#gz-rules--ivab', 'IV antibiotics when no bed is free'], ['#gz-rules--sepsis', 'Sepsis found in the Green Zone'], ['#gz-rules--uptri', 'Uptriage: who to tell'], ['#yellow-zone', 'Yellow Zone'], ['#gz-rules--wait', 'Patients who should not wait outside']],
    gap:SRC('Lampiran B') + ' The memo does not say where a patient who does not meet the criteria waits; the guide owner answered on 14 Dec 2026, as quoted above.'};

  G.refs = [...G.refs.map(r => /^Memo HKL\/JK\/98\/188\/3\(10\)26/.test(r) ? r + ' (corrected by the memo of 27 Aug 2026)' : r),
    'Memo HKL/JK/98/188/3( )26 (running number blank as printed): RALAT: Arahan pemberian IV antibiotik dan pengurusan penempatan zon tanpa pengawasan (TENT) pesakit Zon Hijau, 27 Aug 2026, in force from 24 Aug 2026, with Lampiran A (flow chart) and Lampiran B (the tent)'];

  /* Repeats of the 30 Jun 2026 step elsewhere in the guide, brought into line */
  const H = P['handover'];
  if (H && H.nodes.tl) H.nodes.tl.links = [...(H.nodes.tl.links || []), ['#gz-rules--ivtent', 'The tent: who may wait there']];
})();

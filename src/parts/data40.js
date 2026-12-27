/* 15 Dec 2026, at Krishna's four fixes from the check of the guide against the HKKV2 minutes ("Take exact wording and figures
   from the HKKV2 minutes"): Minit Mesyuarat Penyelarasan Pelaksanaan Inisiatif Kesihatan Primer Hospital Kluster Klang Valley 2
   (HKKV2) Bil. 1/2026, meeting of 27 Nov 2026, sent on 11 Dec 2026, minutes 7.1 to 7.4 (pages 8 and 9 of 13), read from the
   page images (the PDF is a scan; sources/hkkv2/, git-ignored). A hospital cluster document, so a labelled note (standing rule 6):
   each line names its minute, and the Malay is quoted as printed. No person is named. Redirection starts on 1 Jan 2027, so the
   lines that change on that day say so. In the first part, with the entries they change. */
const HKKV2 = 'Minutes of the HKKV2 primary care coordination meeting (Minit Mesyuarat Penyelarasan Pelaksanaan Inisiatif Kesihatan Primer HKKV2), Bil. 1/2026, 27 Nov 2026';
{
  /* 4. The redirection step: the start date and the four Level 5 groups (7.2, 7.4 iii); 3. the hours (7.4 i and ii); 2. infants (7.3 i) */
  const K = P['gz-rules'].nodes.kk;
  K.items.unshift(
    'From 1 Jan 2027: "Pelaksanaan rasmi ditetapkan bermula 1 Januari 2027 melalui surat rasmi Pengarah HKL kepada Pengarah JKWPKL" (official start on 1 January 2027, by the HKL Director\'s official letter to the JKWPKL Director) (HKKV2 minutes, 7.4 iii). The letter has gone out (the guide owner, 15 Dec 2026)',
    'Patients who may be redirected to a KK, MTS Level 5 (7.2, "Kriteria Pesakit Layak Dialihkan ke KK (MTS Tahap 5)"): 1. Gejala Ringan (minor symptoms); 2. Prosedur ringan (minor procedures); 3. Penjagaan Tiub & Kateter (tube and catheter care); 4. Rawatan Lanjutan (follow-up care)',
    'Infants under 1 year: "Semua bayi berumur bawah 1 tahun yang stabil dialihkan terus ke PED HTA dan tidak boleh dialihkan ke KK atau UCC" (every stable infant under 1 year goes straight to PED HTA and may not be redirected to a KK or UCC) (HKKV2 minutes, 7.3 i)',
    'Klinik Kesihatan hours (7.4 i): working days, 8.00 am to 5.00 pm. KKKL: extended hours until 9.00 pm (registration closes 8.30 pm), and weekends and public holidays 9.00 am to 1.00 pm. The weekend and public holiday hours are KKKL\'s only (the guide owner, 15 Dec 2026: "Apply kkkl"); the minute gives other KKs working days only',
    'UCC HKL hours (7.4 ii): Monday to Friday, 6.00 pm to 10.00 pm (registration closes 9.30 pm); Saturday, Sunday and public holidays, 2.00 pm to 12.00 midnight (registration closes 11.30 pm)');
  K.gap = 'Sources: ' + HKKV2 + ', minutes 7.1 to 7.4; KKM MTS announcement, Jul 2026; MAU FAST referral criteria; work instructions HKL-JK-AK-01, Triaj Prima, and HKL-JK-AK-02, Triaj Sekunder, issue 01, in force 16 Mar 2026; memo HKL/JK/98/188/3(2)24, 11 Jan 2024; memo HKL/JK/98/188/3(2)2021, 19 Jan 2021. The hours are the HKKV2 minutes\' (27 Nov 2026), in place of the 2021 policy\'s 0730 to 1930, Monday to Friday. The weekend and public holiday hours (9.00 am to 1.00 pm) are KKKL\'s only, as the minute gives them (the guide owner, 15 Dec 2026: "Apply kkkl"). Still to confirm: how a Green Zone MO redirects a patient already seen in the consultation room; whether private GPs are included; the 2021 slip and list of Klinik Kesihatan; and the redirection procedure AK-01 cites, "HKL/JK/PK 0x- redirection kes", which is not in the department\'s folder.';
  P['gz-rules'].refs.push(HKKV2 + ', sent 11 Dec 2026: minutes 7.1 to 7.4, the redirection of Green Zone patients (ED redirection) from 1 Jan 2027');

  /* 1. OSCC under 18 and 2. infants, in the children's triage (7.3) */
  const C = P['children'].nodes;
  const i = C.pat.items.indexOf('An OSCC case, a trauma case or an asthma case');
  C.pat.items.splice(i, 1, 'A trauma case or an asthma case',
    'An OSCC case under 18: until 31 Dec 2026, every one; from 1 Jan 2027, only one that is not stable or that involves an adult victim (HKKV2 minutes, 7.3 ii)');
  C.pat.hint = 'A stable infant under 1 year can be redirected to PED HTA, never to a KK or UCC (HKKV2 minutes, 7.3 i; the guide owner, 15 Dec 2026). Triage is moving to the PEWS score: the PEWS+ chart is the next choice on this menu. Until the department\'s new form comes, these are the 2019 PAT form\'s reasons.';
  C.ped.title = 'Triage to PED HTA';
  C.ped.items[0] = 'PED HTA, the Paediatric Emergency Department of Hospital Tunku Azizah (the PEDWCH of the 2019 triage form), when the primary team is likely to review the child there';
  C.ped.items.push(
    'Infants under 1 year: a stable infant can be redirected to PED HTA, and may not be redirected to a KK or UCC (HKKV2 minutes, 27 Nov 2026, 7.3 i; the guide owner, 15 Dec 2026)',
    'From 1 Jan 2027, OSCC under 18: "kes OSCC di bawah 18 tahun yang stabil (skor PEWS 0–2) akan dialihkan terus ke PED HTA. Kes tidak stabil atau kes melibatkan mangsa dewasa kekal dirawat di ED HKL" (a stable OSCC case under 18, PEWS 0 to 2, goes straight to PED HTA; one that is not stable, or that involves an adult victim, stays at ED HKL) (HKKV2 minutes, 7.3 ii)',
    'Children\'s triage will be based on the PEWS score, and the 2019 PAT form will be modified and replaced with a new one (the guide owner, 15 Dec 2026). The PEWS+ chart is in the guide since 26 Dec 2026; the new form is still to come');
  C.ped.gap = 'Sources: Paediatric Assessment Triangle triage form, ETD HKL, version 9 Sep 2019; ' + HKKV2 + ', minute 7.3; the guide owner, 15 Dec 2026: "Yes PED HTA is similar to PED wch. But use PED HTA the formal one. If infant is stable can be redirected to ped HTA. It will be based on the pews score going forward. The form will be edited modified and replaced with new one".';

  /* 1. The OSCC step for a child (7.3 ii) */
  const O = P['oscc'].nodes.child;
  O.items.unshift('From 1 Jan 2027: a stable OSCC case under 18 (PEWS 0 to 2) goes straight to PED HTA; a case that is not stable, or that involves an adult victim, stays at ED HKL (HKKV2 minutes, 27 Nov 2026, 7.3 ii)');
  O.gap += ' From 1 Jan 2027, where the case is seen follows the ' + HKKV2 + ', minute 7.3 ii.';
}

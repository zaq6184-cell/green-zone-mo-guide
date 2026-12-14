/* IV antibiotics and the tent (memo of 27 Aug 2026): writes index.html and compositions/*.html from work/timing.json
   (node work/prep.cjs). Every word on screen is the memo's own, as work/script.json ties each line to its place in it:
   Lampiran A (the flow chart and its notes) and Lampiran B (the tent's criteria and terms). The voice is the clock.
   node work/build.cjs */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
/* `node work/build.cjs ms`: the Malay film (work/timing-ms.json, from `node work/prep.cjs ms`) into ../ivab-memo-ms/, on-screen text from the memo's own Malay where it prints the line; the English project is left alone */
const MS = process.argv[2] === 'ms';
const X = (en, ms) => MS ? ms : en;
const T = JSON.parse(fs.readFileSync(path.join(__dirname, MS ? 'timing-ms.json' : 'timing.json'), 'utf8'));
const OUT = MS ? path.join(ROOT, '..', 'ivab-memo-ms') : ROOT;
const r3 = x => Math.round(x * 1000) / 1000;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- timing ---------- */
const S = Object.fromEntries(T.sentences.map(s => [s.id, s]));
const GAP_IN = 0.5, GAP_BEAT = 1.1, HOLD = 3.2;
let t = 1.6;
const place = (id, gap) => { const s = S[id]; if (gap != null) t = t + gap; s.at = r3(t - s.words[0].s); s.end = r3(s.at + s.words[s.words.length - 1].e); t = s.end; };
place('s01'); place('s02', GAP_IN); place('s03', GAP_IN);
place('s04', GAP_BEAT + .4); place('s05', GAP_IN); place('s06', GAP_IN); place('s07', GAP_IN);
place('s08', GAP_BEAT); place('s09', GAP_IN);
place('s10', GAP_BEAT); place('s11', GAP_IN); place('s12', GAP_IN);
place('s13', GAP_BEAT + .3);
place('s14', GAP_BEAT + .4); place('s15', GAP_IN); place('s16', GAP_IN); place('s17', GAP_IN); place('s18', GAP_IN);
place('s19', GAP_BEAT + .2); place('s20', GAP_IN);
place('s21', GAP_BEAT + .2); place('s22', GAP_IN);
place('s23', GAP_BEAT + .3);
const FILM = r3(S.s23.end + HOLD);
const W = (id, i) => r3(S[id].at + S[id].words[i].s);
const END = id => S[id].end;
const cut = id => r3(W(id, 0) - 0.6);
const SC = [
  { id: 'open', start: 0, end: cut('s04') },
  { id: 'path', end: cut('s13') },
  { id: 'abx', end: cut('s14') },
  { id: 'tent', end: cut('s19') },
  { id: 'rules', end: cut('s21') },
  { id: 'move', end: cut('s23') },
  { id: 'close', end: FILM }
];
SC.forEach((c, i) => { if (i) c.start = SC[i - 1].end; c.dur = r3(c.end - c.start); });
const scn = Object.fromEntries(SC.map(c => [c.id, c]));
const wi = (id, word) => { const k = S[id].words.findIndex(w => w.w.toLowerCase().replace(/[^a-z0-9']/g, '') === word); if (k < 0) throw new Error(id + ' has no ' + word); return k; };

/* ---------- look: the guide's own jewels and pearl ground ---------- */
const FONTS = ['700', '800', '900'].map(w => `@font-face{font-family:'Figtree';src:url('assets/fonts/figtree-${w}-latin.woff2') format('woff2');font-weight:${w};font-style:normal;font-display:block}`).join('\n');
const JEWEL = { emerald: ['#0d7049', '#0a5a3b', '#063d28'], plum: ['#6a3473', '#4a2150', '#2f1334'], teal: ['#157481', '#0f5a64', '#093d45'],
  indigo: ['#3a3f8c', '#282c6a', '#181b47'], slate: ['#4b5b66', '#34424b', '#202b32'], garnet: ['#8e2a35', '#6d1f28', '#47131a'], bronze: ['#8b5c24', '#6b4519', '#432a0e'] };
const jewelBg = j => { const [a, b, c] = JEWEL[j]; return `background:radial-gradient(120% 85% at 0 0,rgba(255,255,255,.14),transparent 55%),linear-gradient(150deg,${a},${b} 55%,${c});box-shadow:0 2px 2px rgba(0,0,0,.05),0 44px 70px -40px ${c},0 14px 26px -18px rgba(15,26,21,.35)`; };
const ROLE = { 'MO': 'emerald', 'PPK': 'teal', 'PPP': 'plum', 'MO / PPK': 'indigo' };
const BASE = `${FONTS}
#root, #root *{box-sizing:border-box}
#root{position:absolute;inset:0;font-family:'Figtree',sans-serif;color:#0f1a15;-webkit-font-smoothing:antialiased}
#root p,#root h1,#root h2,#root h3{margin:0}
.src{position:absolute;right:70px;top:46px;font-weight:700;font-size:28px;color:#4f5c56;letter-spacing:.01em}
.hd{position:absolute;left:110px;top:56px;font-weight:900;font-size:50px;letter-spacing:-.02em;color:#0f1a15}
.hd em{font-style:normal;color:#0a5a3b}
.chip{display:inline-flex;align-items:center;gap:10px;padding:8px 18px 9px;border-radius:999px;font-weight:800;font-size:26px;color:#fff;letter-spacing:.02em}
${Object.keys(JEWEL).map(k => `.j-${k}{${jewelBg(k)}}`).join('\n')}`;
const GROUND = `#ground{position:absolute;inset:0;background:radial-gradient(130% 90% at 15% 0,#f3f6f4,transparent 55%),#e9edeb}`;

function scene(id, css, html, js) {
  return `<template>
<style>
${BASE}
${css}
</style>
<div id="root" data-composition-id="${id}" data-width="1920" data-height="1080">
${html}
</div>
<script>
(function(){
  const tl = gsap.timeline({ paused: true });
  ${js.join('\n  ')}
  window.__timelines["${id}"] = tl;
})();
</script>
</template>
`;
}
const files = {};
const L = c => x => r3(x - c.start);
const fadeOut = (c, sel) => `tl.to("${sel}",{opacity:0,duration:.35,ease:"power2.in"},${r3(c.dur - .4)});`;

/* ---------- the open: the treatment room clip, then its last frame drifting on ---------- */
const PHOTO_CSS = `
.still{position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover;opacity:0;transform-origin:62% 55%}
.shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,24,16,.82),rgba(6,24,16,.55) 42%,rgba(6,24,16,0) 72%)}
.ttl{position:absolute;left:120px;top:210px;width:980px;color:#fff}
.ttl .k{font-weight:800;font-size:30px;letter-spacing:.06em;text-transform:uppercase;color:#7cf0b4;opacity:0}
.ttl h1{margin-top:18px !important;font-weight:900;font-size:92px;line-height:1.02;letter-spacing:-.035em;opacity:0}
.ttl p{margin-top:26px !important;font-weight:700;font-size:36px;line-height:1.3;color:rgba(255,255,255,.9);opacity:0}
.why{position:absolute;left:120px;top:640px;width:900px;padding:28px 34px;border-radius:30px;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.22);color:#fff;opacity:0}
.why b{display:block;font-weight:800;font-size:28px;letter-spacing:.08em;text-transform:uppercase;color:#7cf0b4}
.why span{display:block;margin-top:10px;font-weight:700;font-size:32px;line-height:1.3}
.why .arrow{margin-top:16px;font-weight:800;color:#fff}`;
{
  const c = scn.open, l = L(c);
  files.open = scene('open', PHOTO_CSS, `<img class="still" id="op-still" src="assets/flow/room-last.jpg" alt="" />
<div class="shade" id="op-shade" style="opacity:0"></div>
<div class="ttl"><p class="k" id="op-k">${X('Department memo · 27 Aug 2026', 'Memo Jabatan · 27 Ogos 2026')}</p><h1 id="op-h">${X('IV antibiotics while waiting for a ward bed', 'IV antibiotik semasa menunggu katil di wad')}</h1><p id="op-p">${X('Green Zone patients · in force from 24 Aug 2026', 'Pesakit Zon Hijau · berkuat kuasa mulai 24 Ogos 2026')}</p></div>
<div class="why" id="op-why"><b>${X('Why', 'Mengapa')}</b><span>${X('Delays in giving IV antibiotics to Green Zone patients waiting for a bed (NBA) affected the quality of their care.', 'Kelewatan pemberian IV antibiotik kepada pesakit Zon Hijau yang menunggu katil (NBA) telah menjejaskan kualiti perawatan.')}</span><span class="arrow">${X('So: a work process, Lampiran A', 'Maka: carta aliran proses kerja, Lampiran A')}</span></div>`, [
    `tl.set("#op-still",{opacity:1,scale:1},7.9);`,
    `tl.fromTo("#op-still",{scale:1},{scale:1.13,duration:${r3(c.dur - 7.9)},ease:"none",immediateRender:false},7.9);`,
    `tl.fromTo("#op-shade",{opacity:0},{opacity:1,duration:1.2,ease:"power2.out"},.3);`,
    `tl.fromTo("#op-k",{opacity:0,y:20},{opacity:1,y:0,duration:.5,ease:"power3.out"},${l(W('s01', 0) - .4)});`,
    `tl.fromTo("#op-h",{opacity:0,y:40},{opacity:1,y:0,duration:.7,ease:"power3.out"},${l(W('s01', 0) - .2)});`,
    `tl.fromTo("#op-p",{opacity:0,y:24},{opacity:1,y:0,duration:.5,ease:"power3.out"},${l(W('s02', wi('s02', X('force', 'mulai'))))});`,
    `tl.fromTo("#op-why",{opacity:0,y:30},{opacity:1,y:0,duration:.55,ease:"power3.out"},${l(W('s03', 0))});`,
    `tl.fromTo("#op-why .arrow",{opacity:0,x:-14},{opacity:1,x:0,duration:.4,ease:"power3.out"},${l(W('s03', wi('s03', X('so', 'maka'))))});`,
    fadeOut(c, '.ttl,#op-why')]);
}

/* ---------- the pathway: Lampiran A's boxes in order, each lit as it is spoken, with its action card ---------- */
const NODES = [
  ['MO', 'Plan IV antibiotic', 'PELAN IV ANTIBIOTIK'],
  ['MO', 'Prescription', 'SEDIAKAN PRISKRIPSI'],
  ['PPK', 'Wristband', "PASANG 'WRIST BAND'"],
  ['MO / PPK', 'To the treatment room', 'HANTAR KE BILIK RAWATAN'],
  ['PPP', 'Receive the case', 'TERIMA KES ANTIBIOTIK'],
  ['PPP', 'Give the IV antibiotic', 'PEMBERIAN IV ANTIBIOTIK'],
  ['PPP', 'Watch the patient', 'PEMANTAUAN PESAKIT'],
  ['PPP', 'To the tent', 'PINDAH KE TENT'],
  ['MO / PPK', 'Move zone or admit', 'PINDAH ZON / ADMIT'],
  ['PPK', 'Passing over', "'PASSING OVER'"]];
const PATH_CSS = `${GROUND}
.pw{position:absolute;left:110px;top:150px;width:640px}
.pw ol{list-style:none;margin:0;padding:0;position:relative}
.pw .rail{position:absolute;left:27px;top:28px;width:4px;height:${(NODES.length - 1) * 70}px;border-radius:4px;background:#d3dbd7}
.pw .fill{position:absolute;left:27px;top:28px;width:4px;height:${(NODES.length - 1) * 70}px;border-radius:4px;background:linear-gradient(#0d7049,#43dd8c);transform-origin:top}
.pw li{position:relative;display:flex;align-items:center;gap:20px;height:70px;opacity:.42}
.pw .dot{flex:none;width:58px;height:58px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 3px #c9d3ce;display:grid;place-items:center;font-weight:900;font-size:28px;color:#4f5c56}
.pw .lb{display:flex;flex-direction:column;gap:2px}
.pw .lb b{font-weight:800;font-size:32px;line-height:1.1;color:#0f1a15}
.pw .lb small{display:none}
.pw .rl{margin-left:auto;font-weight:800;font-size:28px;letter-spacing:.04em;padding:4px 12px;border-radius:999px;color:#fff}
.card{position:absolute;left:860px;top:210px;width:960px;min-height:470px;border-radius:40px;padding:46px 54px 104px;color:#fff;opacity:0;overflow:hidden}
.card::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.14);pointer-events:none}
.card .who{font-weight:800;font-size:28px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.78)}
.card h2{margin-top:18px !important;font-weight:900;font-size:66px;line-height:1.04;letter-spacing:-.025em}
.card p{margin-top:24px !important;font-weight:700;font-size:36px;line-height:1.32;color:rgba(255,255,255,.92)}
.card .mal{position:absolute;left:54px;bottom:38px;font-weight:800;font-size:28px;letter-spacing:.06em;color:rgba(255,255,255,.82)}
.card.has-ring p:not(.who):not(.mal){max-width:600px}
.ring{position:absolute;right:56px;bottom:46px;width:190px;height:190px}
.ring circle{fill:none;stroke-width:14}
.ring .bg{stroke:rgba(255,255,255,.2)}
.ring .fg{stroke:#ffd9f0;stroke-linecap:round;transform:rotate(-90deg);transform-origin:95px 95px}
.ring text{fill:#fff;font-weight:900;font-size:44px;text-anchor:middle}
.ring .u{font-size:28px;font-weight:800;fill:rgba(255,255,255,.8)}`;
const ROLE_FILL = { 'MO': '#0d7049', 'PPK': '#157481', 'PPP': '#6a3473', 'MO / PPK': '#3a3f8c' };
function pathScene(c, steps, preDone) {
  const l = L(c), CIRC = r3(2 * Math.PI * 80);
  const lis = NODES.map(([r, en0, ms], i) => { const en = MS ? ms.toLowerCase().replace(/^('?)(.)/, (m, q, c) => q + c.toUpperCase()).replace(/\biv /g, 'IV ') : en0; return `<li id="${c.id}-n${i}"${i < preDone ? ' style="opacity:1"' : ''}><span class="dot" id="${c.id}-d${i}"${i < preDone ? ` style="background:${ROLE_FILL[r]};box-shadow:none;color:#fff"` : ''}>${i + 1}</span><span class="lb"><b>${esc(en)}</b><small>${esc(ms)}</small></span><span class="rl" style="background:${ROLE_FILL[r]}">${esc(r)}</span></li>`; }).join('');
  const html = [`<div id="ground"></div>`, `<p class="hd">Lampiran A: <em>${X('who does what', 'tindakan siapa')}</em></p>`, `<p class="src">${X('Memo of 27 Aug 2026, Lampiran A', 'Memo 27 Ogos 2026, Lampiran A')}</p>`,
    `<div class="pw"><div class="rail"></div><div class="fill" id="${c.id}-fill"></div><ol>${lis}</ol></div>`];
  const js = [`tl.set("#${c.id}-fill",{scaleY:${preDone ? r3((preDone - 1) / (NODES.length - 1)) : 0}},0);`, `tl.fromTo("#${c.id} .pw",{opacity:0,x:-30},{opacity:1,x:0,duration:.6,ease:"power3.out"},.05);`, `tl.fromTo("#${c.id} .hd",{opacity:0,y:-16},{opacity:1,y:0,duration:.5,ease:"power3.out"},.1);`];
  let lit = preDone - 1;
  steps.forEach((s, k) => {
    const at = l(s.at);
    html.push(`<div class="card j-${ROLE[s.role]}${s.ring ? ' has-ring' : ''}" id="${c.id}-c${k}"><p class="who">${esc(s.who || s.role)}</p><h2>${esc(s.h)}</h2><p>${esc(s.p)}</p>${s.ring ? `<svg class="ring" viewBox="0 0 190 190"><circle class="bg" cx="95" cy="95" r="80"/><circle class="fg" id="${c.id}-rg${k}" cx="95" cy="95" r="80" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}"/><text x="95" y="106">30</text><text class="u" x="95" y="138">min</text></svg>` : ''}<p class="mal">${esc(NODES[s.node][2])}</p></div>`);
    if (k) js.push(`tl.to("#${c.id}-c${k - 1}",{opacity:0,y:-20,duration:.22,ease:"power2.in"},${r3(at - .3)});`);
    js.push(`tl.fromTo("#${c.id}-c${k}",{opacity:0,y:34,rotation:1.2},{opacity:1,y:0,rotation:0,duration:.5,ease:"power3.out"},${at});`);
    for (let n = lit + 1; n <= s.node; n++) {
      const r = NODES[n][0], tt = r3(at + (n - lit - 1) * .12);
      js.push(`tl.to("#${c.id}-n${n}",{opacity:1,duration:.3},${tt});`);
      js.push(`tl.to("#${c.id}-d${n}",{backgroundColor:"${ROLE_FILL[r]}",color:"#fff",boxShadow:"0 0 0 8px ${ROLE_FILL[r]}33",duration:.35,ease:"power2.out"},${tt});`);
      js.push(`tl.to("#${c.id}-d${n}",{boxShadow:"0 0 0 0px ${ROLE_FILL[r]}00",duration:.6,ease:"power2.out"},${r3(tt + .5)});`);
      if (n) js.push(`tl.to("#${c.id}-fill",{scaleY:${r3(n / (NODES.length - 1))},duration:.5,ease:"power2.inOut"},${tt});`);
    }
    if (s.node > lit) lit = s.node;
    if (s.ring) js.push(`tl.to("#${c.id}-rg${k}",{strokeDashoffset:0,duration:${r3(s.ringDur)},ease:"none"},${r3(at + .4)});`);
  });
  js.push(fadeOut(c, `#${c.id}-c${steps.length - 1}`));
  return scene(c.id, PATH_CSS, html.join('\n'), js);
}
files.path = pathScene(scn.path, [
  { at: W('s04', 0) - .1, node: 0, role: 'MO', who: X('You, the Green Zone MO', 'Anda, Pegawai Perubatan Zon Hijau'), h: X('It starts with you', 'Bermula dengan anda'), p: X('Pegawai Perubatan Zon Hijau: the first two boxes of the flow chart are yours.', 'Tindakan: Pegawai Perubatan Zon Hijau. Dua kotak pertama carta aliran ialah tugas anda.') },
  { at: W('s05', 0), node: 0, role: 'MO', h: X('A plan for admission', 'Plan kemasukan ke wad'), p: X('Every patient on an IV antibiotic plan has a plan for admission to the ward (note 1).', 'Pastikan semua pesakit pelan iv antibiotik mempunyai plan kemasukan ke wad (nota 1).') },
  { at: W('s06', 0), node: 0, role: 'MO', h: X('Update the care plan', 'Kemaskini pelan rawatan'), p: X('Complete the record (RPP): blood results, X-ray and other related documents.', 'Pastikan RPP pesakit lengkap: keputusan ujian darah, X-ray dan lain-lain dokumen yang berkaitan.') },
  { at: W('s07', 0), node: 1, role: 'MO', h: X('In-patient prescription slip', 'Priskripsi ubat (in-patient)'), p: X('An IV antibiotic that is allowed, at the correct dose. Filled in completely and stamped (note 2).', 'IV antibiotik yang dibenarkan serta dos yang betul. Slip di isi dengan lengkap dan bercop (nota 2).') },
  { at: W('s08', 0), node: 2, role: 'PPK', who: X('PPK, Green Zone', 'PPK Zon Hijau'), h: X('Wristband', 'Gelang tangan'), p: X("The patient's name written on it, on the right patient.", 'Ditulis nama pesakit, dan dipakaikan kepada pesakit yang betul.') },
  { at: W('s09', 0), node: 3, role: 'MO / PPK', h: X('To the treatment room', 'Ke bilik rawatan'), p: X('Bilik Rawatan, with the in-patient slip and its details filled in completely.', 'Dibekalkan slip ubat in-patient, dan detail di isi dengan lengkap.') },
  { at: W('s10', 0), node: 4, role: 'PPP', who: X('PPP, treatment room', 'PPP bilik rawatan'), h: X('Receive, seat, check the slip', 'Terima, tempatkan, semak slip'), p: X('The in-patient prescription slip is checked.', 'Lakukan semakan slip priskripsi ubat (in-patient).') },
  { at: W('s10', wi('s10', 'ample')), node: 5, role: 'PPP', who: X('PPP, treatment room', 'PPP bilik rawatan'), h: X('Then give it', 'Kemudian beri'), p: X("AMPLE history and the 7 'R before giving. Given as written on the prescription.", "Lakukan AMPLE history dan pastikan 7 'R dipatuhi sebelum pemberian. Diberikan seperti yang ditulis dalam priskripsi ubat.") },
  { at: W('s11', 0), node: 6, role: 'PPP', who: X('PPP, treatment room', 'PPP bilik rawatan'), h: X('30 minutes', '30 minit'), p: X('Watch for an allergic reaction, and the vital signs.', 'Pemantauan di bilik rawatan: kesan reaksi alergi dan tanda vital.'), ring: true, ringDur: Math.max(3, END('s11') - W('s11', 0)) },
  { at: W('s12', 0), node: 7, role: 'PPP', who: X('PPP, treatment room', 'PPP bilik rawatan'), h: X('To the tent', 'Ke tent'), p: X('No allergic reaction after 30 minutes: placed in the tent, with no staff watching.', 'Setelah 30 minit tiada reaksi alergi: ditempatkan di tent tanpa pengawasan.') }
], 0);
files.move = pathScene(scn.move, [
  { at: W('s21', 0), node: 8, role: 'MO / PPK', h: X('A bed is free', 'Ada katil kosong'), p: X('Yellow Observation or the ISO Ward: to that bedded zone. Accepted through BOAT: to the ward.', 'Yellow Observation / ISO Ward: hantar ke zon berkatil. Terima proses BOAT: pindah ke wad utama.') },
  { at: W('s22', 0), node: 9, role: 'PPK', who: X('PPK, Green Zone', 'PPK Zon Hijau'), h: X('Passing over, every move', 'Passing over, setiap kali'), p: X('At every change of zone or admission. MO and PPK keep the move to the tent known and recorded (note 4).', 'Samada pesakit pindah zon atau masuk wad. MO dan PPK memaklumkan pergerakan pesakit ke khemah supaya dikenal pasti dan direkodkan (nota 4).') }
], 8);

/* ---------- the four antibiotics ---------- */
{
  const c = scn.abx, l = L(c), D = [['IV Augmentin', 'augmentin'], ['IV Rocephin', 'rocephin'], ['IV Cefuroxime', 'cefuroxime'], ['IV Unasyn', 'unasyn']];
  files.abx = scene('abx', `${GROUND}
.ab-h{position:absolute;left:0;right:0;top:170px;text-align:center}
.ab-h b{display:block;font-weight:800;font-size:30px;letter-spacing:.08em;text-transform:uppercase;color:#0a5a3b}
.ab-h span{display:block;margin-top:14px;font-weight:900;font-size:72px;letter-spacing:-.03em}
.ab-g{position:absolute;left:150px;right:150px;top:420px;display:grid;grid-template-columns:repeat(4,1fr);gap:34px}
.vial{height:300px;border-radius:36px;padding:30px;display:flex;flex-direction:column;justify-content:flex-end;color:#fff;opacity:0;position:relative;overflow:hidden}
.vial::before{content:"";position:absolute;left:30px;top:30px;width:54px;height:84px;border-radius:14px 14px 18px 18px;background:rgba(255,255,255,.18);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
.vial::after{content:"";position:absolute;left:38px;top:20px;width:38px;height:16px;border-radius:6px;background:rgba(255,255,255,.55)}
.vial b{font-weight:900;font-size:40px;line-height:1.05;letter-spacing:-.015em}
.vial small{margin-top:8px;font-weight:700;font-size:28px;color:rgba(255,255,255,.86)}`,
    `<div id="ground"></div><p class="src">${X('Memo of 27 Aug 2026, Lampiran A, note 3', 'Memo 27 Ogos 2026, Lampiran A, nota 3')}</p><div class="ab-h" id="ab-h"><b>${X('Allowed for patients placed in the tent', 'Dibenarkan untuk ditempatkan di tent')}</b><span>${X('Four IV antibiotics only', 'Empat IV antibiotik sahaja')}</span></div>
<div class="ab-g">${D.map(([n], i) => `<div class="vial j-${['emerald', 'teal', 'indigo', 'plum'][i]}" id="ab-v${i}"><b>${esc(n)}</b><small>${X('as printed', 'seperti dicetak')}</small></div>`).join('')}</div>`,
    [`tl.fromTo("#ab-h",{opacity:0,y:-20},{opacity:1,y:0,duration:.5,ease:"power3.out"},${l(W('s13', 0) - .2)});`,
     ...D.map(([, w], i) => `tl.fromTo("#ab-v${i}",{opacity:0,y:50,scale:.92},{opacity:1,y:0,scale:1,duration:.5,ease:"back.out(1.5)"},${l(W('s13', wi('s13', w)) - .25)});`),
     fadeOut(c, '.ab-g,#ab-h')]);
}

/* ---------- the tent: the clip, then its last frame, with Lampiran B ticking down the left ---------- */
{
  const c = scn.tent, l = L(c);
  const ROWS = [
    ['s14', 0, 'i', X('A temporary zone, with no clinical staff watching', 'Zon penempatan sementara tanpa pengawasan petugas klinikal'), 'Terma 1'],
    ['s15', 0, 'ok', X('Green Zone patients only', 'Hanya pesakit dari Zon Hijau sahaja'), 'Kriteria 1'],
    ['s15', wi('s15', X('stable', 'stabil')), 'ok', X('Stable, and needs no clinical monitoring', 'Stabil dan tidak memerlukan pemantauan klinikal'), 'Kriteria 2'],
    ['s16', 0, 'i', X('65 and over: a family member or carer is advised', '65 tahun dan ke atas: disarankan ditemani oleh waris/penjaga'), 'Kriteria 3'],
    ['s17', 0, 'no', X('85 and over with sepsis: not placed there for antibiotics', '85 tahun dan ke atas dengan sepsis: tidak dibenarkan ditempatkan di khemah bagi tujuan pemberian antibiotik'), 'Kriteria 3'],
    ['s18', 0, 'clk', X('No more than 6 hours, then staff reassess: stay, disposition or discharge', 'Tidak melebihi 6 jam, kemudian penilaian semula: stay, disposition atau discaj'), 'Kriteria 7']];
  const ICON = { ok: '<path d="M6 12.5l4 4 8-9"/>', no: '<path d="M7 7l10 10M17 7 7 17"/>', i: '<path d="M12 11v6M12 7.5v.5"/>', clk: '<circle cx="12" cy="12" r="7.5"/><path d="M12 8v4.5l3 2"/>' };
  const COL = { ok: '#0d7049', no: '#8e2a35', i: '#3a3f8c', clk: '#8b5c24' };
  files.tent = scene('tent', `${PHOTO_CSS}
.panel{position:absolute;left:90px;top:110px;width:900px;padding:40px 44px 30px;border-radius:40px;background:rgba(247,250,248,.95);box-shadow:0 40px 80px -40px rgba(6,24,16,.6),inset 0 0 0 1.5px rgba(15,26,21,.06);opacity:0}
.panel .k{font-weight:800;font-size:28px;letter-spacing:.08em;text-transform:uppercase;color:#0a5a3b}
.panel h2{margin-top:8px !important;font-weight:900;font-size:54px;letter-spacing:-.025em}
.panel ul{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:14px}
.panel li{display:none;grid-template-columns:52px 1fr;gap:18px;align-items:center;opacity:0}
.panel li i{width:52px;height:52px;border-radius:16px;display:grid;place-items:center}
.panel li svg{width:30px;height:30px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.panel li b{font-weight:800;font-size:30px;line-height:1.22}
.panel li small{display:block;font-weight:800;font-size:28px;letter-spacing:.06em;color:#4f5c56;text-transform:uppercase}`,
    `<img class="still" id="tn-still" src="assets/flow/tent-last.jpg" alt="" style="transform-origin:58% 52%" />
<div class="panel" id="tn-p"><p class="k">Lampiran B</p><h2>${X('The tent', 'Khemah')}</h2><ul>${ROWS.map(([, , k, txt, ref], i) => `<li id="tn-r${i}"><i style="background:${COL[k]}"><svg viewBox="0 0 24 24">${ICON[k]}</svg></i><span><b>${esc(txt)}</b><small>${esc(ref)}</small></span></li>`).join('')}</ul></div>`,
    [`tl.set("#tn-still",{opacity:1,scale:1},7.9);`,
     `tl.fromTo("#tn-still",{scale:1},{scale:1.12,duration:${r3(c.dur - 7.9)},ease:"none",immediateRender:false},7.9);`,
     `tl.fromTo("#tn-p",{opacity:0,x:-40},{opacity:1,x:0,duration:.6,ease:"power3.out"},${l(W('s14', 0) - .3)});`,
     ...ROWS.flatMap(([id, k], i) => [`tl.set("#tn-r${i}",{display:"grid"},${l(W(id, k) - .1)});`, `tl.fromTo("#tn-r${i}",{opacity:0,x:-24},{opacity:1,x:0,duration:.45,ease:"power3.out"},${l(W(id, k) - .1)});`]),
     fadeOut(c, '#tn-p')]);
}

/* ---------- the tent's terms: who may be there, and the one thing to report ---------- */
{
  const c = scn.rules, l = L(c);
  const CO = [[X('walk', 'berjalan'), X('A patient who cannot walk or move about alone', 'Pesakit yang tidak mampu berjalan atau menguruskan pergerakan sendiri')], [X('child', 'kanakkanak'), X('A child aged 12 or under', 'Kanak-kanak berumur 12 tahun ke bawah')], [X('detained', 'orang'), X('A detained person (OKT) with the police', 'Orang Kena Tahan (OKT) yang diiringi oleh pihak polis')]];
  files.rules = scene('rules', `${GROUND}
.ru-h{position:absolute;left:110px;top:140px;width:1700px}
.ru-h b{display:block;font-weight:800;font-size:30px;letter-spacing:.08em;text-transform:uppercase;color:#0a5a3b}
.ru-h span{display:block;margin-top:12px;font-weight:900;font-size:70px;letter-spacing:-.03em}
.ru-h em{display:block;margin-top:10px;font-style:normal;font-weight:700;font-size:34px;color:#3d4a44}
.ru-g{position:absolute;left:110px;right:110px;top:440px;display:grid;grid-template-columns:repeat(3,1fr);gap:30px}
.co{border-radius:32px;padding:30px 32px;background:#fff;box-shadow:0 2px 2px rgba(0,0,0,.04),0 30px 60px -36px rgba(6,61,40,.45),inset 0 0 0 1.5px rgba(15,26,21,.06);opacity:0}
.co small{display:block;font-weight:800;font-size:28px;letter-spacing:.08em;text-transform:uppercase;color:#157481}
.co b{display:block;margin-top:10px;font-weight:800;font-size:34px;line-height:1.2}
.alert{position:absolute;left:110px;right:110px;top:690px;border-radius:32px;padding:28px 36px;color:#fff;display:flex;align-items:center;gap:26px;opacity:0}
.alert i{flex:none;width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;font-style:normal;font-weight:900;font-size:40px}
.alert b{font-weight:900;font-size:40px;line-height:1.15}`,
    `<div id="ground"></div><p class="src">${X('Memo of 27 Aug 2026, Lampiran B, terms 3 and 8', 'Memo 27 Ogos 2026, Lampiran B, terma 3 dan 8')}</p>
<div class="ru-h" id="ru-h"><b>${X('In the tent', 'Di dalam khemah')}</b><span>${X('Only patients', 'Hanya pesakit')}</span><em>${X('Family may come in only as a companion for:', 'Waris tidak dibenarkan, kecuali sebagai peneman bagi:')}</em></div>
<div class="ru-g">${CO.map(([, txt], i) => `<div class="co" id="ru-c${i}"><small>${X('Companion allowed', 'Peneman dibenarkan')}</small><b>${esc(txt)}</b></div>`).join('')}</div>
<div class="alert j-garnet" id="ru-a"><i>!</i><b>${X("Any change in the patient's condition: report to staff at once", 'Sebarang perubahan keadaan klinikal pesakit: laporkan kepada petugas dengan segera')}</b></div>`,
    [`tl.fromTo("#ru-h",{opacity:0,y:-20},{opacity:1,y:0,duration:.5,ease:"power3.out"},${l(W('s19', 0) - .2)});`,
     ...CO.map(([w], i) => `tl.fromTo("#ru-c${i}",{opacity:0,y:40},{opacity:1,y:0,duration:.5,ease:"back.out(1.4)"},${l(W('s19', wi('s19', w)) - .3)});`),
     `tl.fromTo("#ru-a",{opacity:0,y:40,scale:.96},{opacity:1,y:0,scale:1,duration:.55,ease:"back.out(1.5)"},${l(W('s20', 0) - .1)});`,
     fadeOut(c, '#ru-h,.ru-g,#ru-a')]);
}

/* ---------- the close ---------- */
{
  const c = scn.close, l = L(c);
  files.close = scene('close', `${PHOTO_CSS}
.gz{display:flex;align-items:center;gap:18px;margin-top:40px !important;font-weight:800;font-size:34px;color:#fff;opacity:0}
.gz i{display:block;width:46px;height:46px;border-radius:15px;background:linear-gradient(150deg,#0d7049,#0a5a3b 55%,#063d28);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.18)}`,
    `<img class="still" id="cl-still" src="assets/flow/tent-last.jpg" alt="" style="opacity:1;transform:scale(1.12);transform-origin:58% 52%" />
<div class="shade" id="cl-shade" style="opacity:0"></div>
<div class="ttl" style="top:300px"><p class="k" id="cl-k">${X('In the guide', 'Dalam panduan')}</p><h1 id="cl-h">${X('The memo and its flow chart', 'Memo dan carta alirannya')}</h1><p id="cl-p">Rules and protocols · IV antibiotics when no bed is free</p><p class="gz" id="cl-g"><i></i><span>Green Zone MO Guide</span></p></div>`,
    [`tl.fromTo("#cl-still",{scale:1.12},{scale:1.18,duration:${c.dur},ease:"none"},0);`,
     `tl.fromTo("#cl-shade",{opacity:0},{opacity:1,duration:.8,ease:"power2.out"},0);`,
     `tl.fromTo("#cl-k",{opacity:0,y:20},{opacity:1,y:0,duration:.5,ease:"power3.out"},${l(W('s23', 0) - .3)});`,
     `tl.fromTo("#cl-h",{opacity:0,y:40},{opacity:1,y:0,duration:.6,ease:"power3.out"},${l(W('s23', 0) - .1)});`,
     `tl.fromTo("#cl-p",{opacity:0,y:24},{opacity:1,y:0,duration:.5,ease:"power3.out"},${l(W('s23', wi('s23', 'green')))});`,
     `tl.fromTo("#cl-g",{opacity:0,y:24},{opacity:1,y:0,duration:.5,ease:"power3.out"},${l(END('s23') + .35)});`]);
}

/* ---------- captions: every word as scripted, broken at punctuation, 2 to 7 words a group ---------- */
const groupsOf = words => { const g = []; let cur = [];
  words.forEach((w, i) => { cur.push(i); const left = words.length - 1 - i;
    if (left && ((/[,;:.]$/.test(w.w) && cur.length >= 2 && left >= 2) || cur.length >= 7 || (cur.length >= 5 && left >= 3 && /^(and|the|with|for|to|of|in|at|on|or|before|after|who|which|so|then|there|once|except|dan|atau|yang|untuk|dengan|kepada|supaya|jika|selepas|sebelum|kecuali|bagi|serta)$/i.test(words[i + 1].w)))) { g.push(cur); cur = []; } });
  if (cur.length) { if (cur.length < 2 && g.length) g[g.length - 1].push(...cur); else g.push(cur); } return g; };
const capEls = [], capJs = [], capLog = [];
let n = 0;
for (const s of T.sentences) {
  const gs = groupsOf(s.words);
  gs.forEach((ix, gi) => {
    const ws = ix.map(i => s.words[i]);
    const start = r3(s.at + ws[0].s - .1);
    const next = gi < gs.length - 1 ? r3(s.at + s.words[gs[gi + 1][0]].s - .1) : null;
    const end = next !== null ? next : r3(s.at + ws[ws.length - 1].e + .4);
    capLog.push([start, ws.map(w => w.w).join(' ')]);
    capEls.push(`<div class="cg clip" id="cg${n}" data-start="${start}" data-duration="${r3(end - start)}"><div class="cgp" id="cgp${n}">${ws.map((w, k) => `<span id="cw${n}_${k}">${esc(w.w)}</span>`).join(' ')}</div></div>`);
    capJs.push(`tl.fromTo("#cgp${n}",{opacity:0,y:8},{opacity:1,y:0,duration:.12,ease:"power2.out"},${start});`);
    ws.forEach((w, k) => capJs.push(`tl.fromTo("#cw${n}_${k}",{color:"#7b8a83"},{color:"#0f1a15",duration:.1},${r3(s.at + w.s)});`));
    if (next === null) capJs.push(`tl.fromTo("#cgp${n}",{opacity:1},{opacity:0,duration:.12,ease:"power2.in",immediateRender:false},${r3(end - .12)});`);
    n++;
  });
}
files.captions = scene('captions', `
.cg{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;padding:0 240px 52px}
.cgp{display:inline-block;max-width:1440px;padding:12px 30px 14px;border-radius:24px;background:rgba(255,255,255,.96);font-weight:700;font-size:44px;line-height:1.2;text-align:center;color:#0f1a15;box-shadow:0 18px 40px -22px rgba(6,24,16,.5),inset 0 0 0 1.5px rgba(15,26,21,.08)}`,
  capEls.join('\n'), capJs);

/* ---------- index.html ---------- */
const hosts = SC.map((c, i) => `      <div id="${c.id}" data-composition-id="${c.id}" data-composition-src="compositions/${c.id}.html" data-start="${c.start}" data-duration="${c.dur}" data-track-index="2" data-track-kind="graphics" data-width="1920" data-height="1080" style="z-index:${5 + i}"></div>`).join('\n');
const vids = [['open', 'room'], ['tent', 'tent']].map(([sc, f]) => `      <video id="v-${f}" class="clip" src="assets/flow/${f}.mp4" data-start="${scn[sc].start}" data-duration="8" data-track-index="1" muted playsinline style="position:absolute;left:0;top:0;width:1920px;height:1080px;object-fit:cover"></video>`).join('\n');
const audio = T.sentences.map(s => `      <audio id="vo-${s.id}" class="clip" src="assets/vo/${s.id}.wav" data-start="${s.at}" data-duration="${s.dur}" data-track-index="4" data-volume="1"></audio>`).join('\n');
files.index = `<!doctype html>
<html lang="${X('en', 'ms')}" data-resolution="landscape">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>${X('IV antibiotics and the tent', 'IV antibiotik dan khemah')}</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #e9edeb; }
      #root { position: relative; width: 100%; height: 100%; }
      #ground { position: absolute; inset: 0; z-index: 0; background: radial-gradient(130% 90% at 15% 0, #f3f6f4, transparent 55%), #e9edeb; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${FILM}" data-width="1920" data-height="1080">
      <div id="ground"></div>
${vids}
${hosts}
      <div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${FILM}" data-track-index="3" data-track-kind="captions" data-width="1920" data-height="1080" style="z-index:30"></div>
${audio}
      <audio id="music" class="clip" src="assets/music.mp3" data-start="0" data-duration="${FILM}" data-track-index="5" data-volume="0.15" data-fade-in="1.5" data-fade-out="4"></audio>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;
if (MS) { /* the Malay project: its own copy of the project files and the shared pictures, clips, fonts and music; its voice is assets/vo-ms */
  fs.mkdirSync(OUT, { recursive: true }); for (const f of ['hyperframes.json', 'package.json']) fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));
  fs.writeFileSync(path.join(OUT, 'meta.json'), JSON.stringify({ id: 'ivab-memo-ms', name: 'ivab-memo-ms', createdAt: '2026-12-14T00:00:00.000Z' }, null, 2));
  fs.cpSync(path.join(ROOT, 'assets', 'flow'), path.join(OUT, 'assets', 'flow'), { recursive: true }); fs.cpSync(path.join(ROOT, 'assets', 'fonts'), path.join(OUT, 'assets', 'fonts'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'assets', 'music.mp3'), path.join(OUT, 'assets', 'music.mp3')); fs.cpSync(path.join(ROOT, 'assets', 'vo-ms'), path.join(OUT, 'assets', 'vo'), { recursive: true }); }
fs.mkdirSync(path.join(OUT, 'compositions'), { recursive: true });
for (const f of fs.readdirSync(path.join(OUT, 'compositions'))) fs.unlinkSync(path.join(OUT, 'compositions', f));
for (const [k, v] of Object.entries(files)) fs.writeFileSync(k === 'index' ? path.join(OUT, 'index.html') : path.join(OUT, 'compositions', k + '.html'), v);
fs.writeFileSync(path.join(__dirname, MS ? 'layout-ms.json' : 'layout.json'), JSON.stringify({ film: FILM, scenes: SC, sentences: T.sentences.map(s => ({ id: s.id, at: s.at, end: s.end, text: s.text })), captions: capLog }, null, 1));
console.log('film', FILM, 's;', SC.map(c => `${c.id} ${c.start}-${c.end}`).join(' | '));
console.log('caption groups', capLog.length);

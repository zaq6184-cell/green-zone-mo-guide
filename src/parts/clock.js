/* ================= The cardiac arrest clock (27 and 28 Dec 2026, at Krishna's "Build everything") =================
   The page #arrest. One tap starts it; from then on it counts the cycle to the next rhythm check and the time since the last adrenaline,
   rings, buzzes and (if asked) speaks when something is due, and writes the log that has to be written afterwards. It decides nothing: the
   intervals are printed ones, each with its source under the clock (ARR_SRC), the drugs are the dosing guide's (RESUS, data47.js), and the
   team leader leads. The research, with the page of every number, is sources/edu/arrest.md; four checks of it and of this code by a second
   reader are clock-check.md to clock-check-4.md, and the rules that came of them clock-rework.md, all on this PC only.
   How it is built, and must stay: the log (arrLog) is the only thing kept; arrFold works the state out of it, so Undo cannot leave a count
   behind; arrNow says what each key means at this moment, and the keys, the face, the tray and the calls all read that one answer, so none can
   call for a drug while another does not. Settled by the sources: the first rhythm check is due as soon as the pads are on, so no countdown
   stands in its way; each two minutes runs from the last check or shock; amiodarone only while the rhythm is VF, called when VF is seen and
   not when the two minutes are up; a dose that has fallen due stays due until it is logged, and is said again at every rhythm check; an old
   rhythm never speaks for a new arrest, and the first adrenaline in VF is due at the 2nd shock since the pulse was lost or the 3rd in all;
   "CPR started again" after Stop is the same arrest and is not a look at the rhythm: the two minutes go on from the last one, and a rhythm two
   minutes old has to be looked at again first.
   One touch is one tap: a second touch in the same place within a second is that touch again, whatever key has moved under it. The same shock
   or drug within twenty seconds is more likely the same tap made sure of than another one: it asks, and logs nothing. Later than that a tap is
   always logged, however early the dose: it says so beside Undo, because a dose that was given and not logged would be called for again. While
   the question stands the key beside it is No, not Undo: nothing has been logged, and Undo would take the true line back. What ends or clears
   it wants two taps.
   Memory only, like the bedside reminders (rule 4): keys to tap and nothing to type, no name, nothing stored; a reload clears it, which the
   page says. While it runs the screen stays on, the tray at the foot of every other page shows what is due next, and in the web app the
   browser asks before the page is closed. It stands before engine.js in the first script, so a link straight to #arrest starts at once: at
   this level only constants and functions, nothing that calls the engine. */
const ARR = {cyc:120, adr:[180, 300], beat:110, warn:15, late:30, quiet:1200, touch:1000, near:48, same:20, soon:60};
let arrLog = [], arrInt = null, arrRang = {}, arrSure = {k:'', t:0}, arrAsk = null, arrHit = {k:'', t:0, x:-999, y:-999}, arrGone = 0, arrDim = 0, arrSeen = 0, arrSig = '', arrCause = new Set(), arrCopied = false, arrRe = false;
const arrOpt = {say:false, beat:false}; /* beat is what was asked for; it sounds only while CPR runs (arrBeat) */
const arrMS = ms => { const s = Math.max(0, Math.floor(ms / 1000)), p = n => String(n).padStart(2, '0'); return s >= 3600 ? Math.floor(s / 3600) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60) : Math.floor(s / 60) + ':' + p(s % 60); };
const arrAt = (t, day) => { const d = new Date(t + 288e5), p = n => String(n).padStart(2, '0'); return (day ? p(d.getUTCDate()) + '/' + p(d.getUTCMonth() + 1) + '/' + d.getUTCFullYear() + ' ' : '') + p(d.getUTCHours()) + ':' + p(d.getUTCMinutes()); }; /* Malaysia time, whatever the phone's zone */
const arrN = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
/* After a late start: what was given before the clock, asked with keys. The last answer to each counts, and each is a line in the log */
const ARR_PRE = [['sh', 'Shocks', [[0, 'None'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5 or more']]], ['ad', 'Last adrenaline, minutes before now', [[0, 'None'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5 or more']]], ['am', 'Amiodarone', [[0, 'None'], [1, '300 mg'], [2, '300 mg and 150 mg']]]];
const arrWas = e => e.q === 'sh' ? (e.v ? (e.v > 4 ? '5 or more shocks' : arrN(e.v, 'shock')) : 'no shock') : e.q === 'ad' ? (e.v ? `last adrenaline at about ${arrAt(e.t - e.v * 60000)}${e.v > 4 ? ' or before' : ''}` : 'no adrenaline') : e.v ? 'amiodarone 300 mg' + (e.v > 1 ? ' and 150 mg' : '') : 'no amiodarone';
/* The whole state, from the log. nShock counts the shocks given here. nS counts them for amiodarone: every one, those before the clock too,
   three quick ones as one. nP counts the same way, but only since CPR began, or began again after a pulse: the first adrenaline in VF is due at
   the 2nd of those or the 3rd of all, whichever comes first. shk is the last shock, am the last amiodarone and rt the last rhythm key. adr is the last
   adrenaline of any amount (adrx: another amount), and a pulse that comes back does not clear it. lost: a pulse came back and went again, and
   nothing has settled yet what the old dose means: PEA or asystole does, the third shock since, or a new dose. from: when this arrest began,
   at the start or when a pulse was lost (seg is when CPR last began, after a Stop too, for the minutes of CPR) */
function arrFold(log){
  const L = log || arrLog, s = {on:false, again:false, first:true, last:'', t0:0, cyc:0, adr:0, adrx:false, lost:false, fd:null, nAdr:0, nAdrX:0, nShock:0, nS:0, nP:0, shk:0, am:0, rt:0, vi:-1, quick:false, qP:false, nAmio:0, amS:0, amio:[], lig:false, early:0, pre:{}, pulse:false, ms:0, seg:0, from:0, end:null, rows:[]};
  L.forEach(e => { if (e.k === 'pre') s.pre[e.q] = e; });
  const had = q => s.pre[q] ? s.pre[q].v : 0, due = (t, by) => { if (!s.adr && !s.fd) s.fd = {t, by}; }, dose = (t, x) => { s.adr = t; s.adrx = !!x; s.fd = null; if (t >= s.from) s.lost = false; };
  s.nS = s.nP = s.amS = had('sh'); s.nAmio = had('am');
  /* a different rhythm within twenty seconds: one of the two was a wrong key. A false shock changes when the drugs fall due, so the line says how
     to take either back, and goes on saying so when another key follows (vi: the last VF line, since CPR began or began again); PEA or asystole
     with VF logged inside those seconds is left out when timing adrenaline (wrong). PEA and asystole mean the same for the drugs, so nothing is
     said between those two. Undo takes the lines between as well: a drug among them has to be logged again. Three lines at 360 px is all the
     room there is on the face */
  const secs = n => arrN(Math.max(1, Math.round(n / 1000)), 'second'), near = n => n > 0 && n < ARR.same * 1000, w2 = {pea:'PEA', asys:'asystole'};
  const rhythm = (k, t, i) => {
    const was = w2[s.last], n = s.rt && t - s.rt, v = L[s.vi], up = i - s.vi + 1, K = k === 'pea' ? 'PEA' : 'Asystole'; s.rt = t;
    if (/^vf/.test(k)){ s.vi = i; return was && near(n) ? `VF, just after ${was}: the ${was} no longer counts. If VF is wrong: Undo` : ''; }
    return !v || !near(t - v.t) ? '' : up === 2 ? `${K}, just after VF. If it is wrong: Undo. If VF is: Undo twice, then ${w2[k]}` : `${K}, just after VF. If VF is wrong: Undo ${up} times, then ${L.slice(s.vi + 1, i).every(e => w2[e.k]) ? w2[k] : 'log the rest again'}`;
  };
  const wrong = i => L.some((f, j) => j > i && /^vf/.test(f.k) && f.t - L[i].t < ARR.same * 1000);
  L.forEach((e, i) => {
    const k = e.k, since = s.early ? ' since the clock started' : ''; let x = e.x || '', soon = '';
    if (k === 'start'){ s.t0 = s.seg = s.from = e.t; s.cyc = e.cy || e.t; s.on = true; s.early = e.m || 0; x = 'CPR started' + (e.m ? `, about ${arrN(e.m, 'minute')} before the clock` : ''); if (e.m) soon = 'CPR was already going. Change the person on compressions now, if nobody has'; }
    else if (k === 'again'){
      const same = s.end && s.end.k === 'stop', gap = s.end && e.t - s.end.t, old = e.t - s.cyc >= ARR.cyc * 1000; x = same ? 'CPR started again' : 'Pulse lost: CPR again';
      if (!same || old){ s.again = s.first = true; s.last = ''; s.rt = 0; s.vi = -1; } /* the rhythm has to be looked at first */
      if (!same){ s.lost = true; s.nP = s.shk = 0; s.qP = false; s.fd = null; s.from = e.t; if (near(gap)) soon = 'CPR again, just after Pulse back. If Pulse back was wrong: Undo twice'; }
      s.on = true; s.end = null; s.seg = e.t; if (!same || old) s.cyc = e.t; /* a short Stop leaves the two minutes running from the last look */
    }
    else if (k === 'vf' || k === 'vf3' || k === 'vfn'){
      const gap = s.shk && e.t - s.shk; soon = rhythm(k, e.t, i); s.cyc = e.t; s.first = false; s.last = 'vf';
      if (k !== 'vfn'){ s.nShock += k === 'vf3' ? 3 : 1; s.nS++; s.nP++; s.shk = e.t; }
      if (k === 'vf3') s.quick = s.qP = true; if (s.nP > 2) s.lost = false; if (s.nP > 1 || s.nS > 2) due(e.t, 's');
      const n = had('sh') + s.nShock;
      if (k === 'vf' && gap && gap < ARR.soon * 1000) soon = `Shock ${n} logged, ${secs(gap)} after shock ${n - 1}. Undo if there was only one`;
      x = 'Rhythm check: VF or pulseless VT, ' + (k === 'vfn' ? 'no shock given' : k === 'vf3' ? `three quick shocks, counted as shock ${s.nS} for the drugs` : `shock ${n}${had('sh') > 4 ? ' or more' : ''}${n === s.nS ? '' : `, counted as ${s.nS} for the drugs`}${s.early && !s.pre.sh ? since : ''}`);
    }
    else if (k === 'pea' || k === 'asys'){ soon = rhythm(k, e.t, i); s.cyc = e.t; s.first = false; s.last = k; if (!wrong(i)){ s.lost = false; due(e.t, 'r'); } x = 'Rhythm check: ' + (k === 'pea' ? 'PEA' : 'asystole'); }
    else if (k === 'adr'){
      const gap = s.adr && e.t - s.adr, early = gap && gap < ARR.adr[0] * 1000; dose(e.t); s.nAdr++;
      x = `Adrenaline 1 mg, dose ${s.nAdr}${since}`; if (early) soon = `Adrenaline logged, ${arrMS(gap)} after the last dose. Undo if it was not given`;
    }
    else if (k === 'adrx'){ dose(e.t, true); s.nAdrX++; x = 'Adrenaline, another amount'; }
    else if (k === 'amio'){
      const mg = s.nAmio++ ? 150 : 300, early = mg === 150 && s.amio.length && s.nS === s.amS; s.amS = s.nS; s.am = e.t; s.amio.push(mg);
      x = `Amiodarone ${mg} mg`; if (early) soon = 'Amiodarone 150 mg logged, with no shock since the 300 mg. Undo if it was not given';
    }
    else if (k === 'pre'){
      x = 'Before the clock: ' + arrWas(e); if (s.pre[e.q] === e){ if (e.q === 'ad' && e.v){ const t = e.t - e.v * 60000; if (t > s.adr) dose(t); } if (e.q === 'sh' && s.nP > 1) due(e.t, 's'); }
    }
    else if (k === 'rosc' || k === 'stop'){ s.on = false; s.ms += e.t - s.seg; s.end = e; if (k === 'rosc'){ s.pulse = true; s.fd = null; } x = k === 'rosc' ? 'Pulse back (ROSC)' : 'CPR stopped'; }
    else if (x === 'Lignocaine given') s.lig = true;
    s.rows.push({t:e.t, x, k, soon, old:k === 'pre' && s.pre[e.q] !== e});
  });
  return s;
}
/* What is due at this moment, and what each key says about it. A call has an id, and rings once for each; all:true is a call that says again
   the adrenaline still due. say is spoken as written: short, since a phone cuts a long one. tray is the same drug on every other page, with
   the same condition as its key */
function arrNow(s, now){
  const a = now - s.adr, lo = ARR.adr[0] * 1000, hi = ARR.adr[1] * 1000, ago = `${Math.floor(a / 60000)} minutes since the last dose`, two = ARR.cyc * 1000, late = now - s.cyc, k = Math.floor(late / two);
  const ask = q => s.early && !s.pre[q], vf = s.last === 'vf' && !s.first, swap = 'Change the person on compressions.', all = s.pre.sh ? s.pre.sh.v : 0;
  const B4 = ', unless given before the clock', bef = ask('sh') ? ', counting any before the clock' : '', q3 = q => q ? ', the three quick ones counted as one' : '';
  let adr, am = null, rh = null;
  if (s.lost && s.adr && s.first) adr = {t:`Check the rhythm first. Last dose ${arrMS(a)} ago`};
  else if (s.lost && s.adr) adr = {t:`Last dose ${arrMS(a)} ago: the team leader decides`, ...(a >= lo ? {id:`q${s.adr}.${s.seg}.${a < hi ? 3 : 5}`, say:`Adrenaline: ${ago}. The team leader decides.`} : {})};
  else if (s.adr) adr = a < lo ? {t:s.adrx ? `Another amount ${arrMS(a)} ago. If a full dose: 3 to 5 minutes` : `Earliest next dose in ${arrMS(lo - a + 999)}`, at:s.adr + lo} : a < hi ? {t:`Due: ${arrMS(a)} since the last`, due:true, id:`a${s.adr}.${s.seg}`, say:`Adrenaline is due: ${ago}.`} : {t:`Over 5 minutes: ${arrMS(a)} since the last`, due:true, id:`b${s.adr}.${s.seg}`, say:`Adrenaline is due: ${ago} logged.`};
  else if (s.fd){
    const third = (vf || s.first) && s.nS === 2 && s.fd.by === 's', un = ask('ad') ? 'unless one was given before the clock started' : '';
    adr = {t:'First dose: now' + (third ? ', or after the 3rd shock' + (un ? '' : ' (sources differ)') : '') + (un ? B4 : vf && s.fd.by === 'r' ? '. It was due before this shock' : ''), due:true, first:true, id:`f${s.fd.t}.${s.seg}.${third ? 2 : 3}`,
      tray:', first dose' + (third ? ', or after the 3rd shock' : '') + (un ? B4 : ''),
      say:s.first && !s.again && un ? '' : `Adrenaline, first dose: now${third ? ', or after the third shock' : ''}${un ? ', ' + un : ''}.`}; /* a late start is asked first what was given, until CPR has stopped and started again */
  }
  else adr = {t:s.first ? (s.again ? 'Check the rhythm first' : 'Every 3 to 5 minutes') : 'In VF, first after the 2nd or 3rd shock' + (s.pulse ? ' since the pulse was lost' : bef) + q3(s.qP)};
  if (s.nAmio < 2){
    const n = all + s.nShock, given = all > 4 ? `At least ${n} shocks given` : n === s.nS ? `Shock ${s.nS} given` : `Shock ${s.nS} for the drugs`, said = all > 4 ? `at least ${n} shocks have been given` : `shock ${s.nS}${n === s.nS ? '' : ' for the drugs'} has been given`, one = ask('am') ? ', unless it was given before the clock started' : '';
    am = s.lig ? {t:'Lignocaine given. Ask the team leader before adding amiodarone'}
      : !s.nAmio && s.nS < 3 ? {t:'VF or pulseless VT: after the 3rd shock' + bef + q3(s.quick)}
      : s.nAmio && s.nS < 5 ? {t:`Second dose: after the 5th shock${bef}${q3(s.quick)}, if VF goes on`}
      : s.nAmio && s.nS === s.amS ? {t:'Second dose: after the next shock, if VF goes on'}
      : !vf ? {t:'Only in VF or pulseless VT'}
      : s.nAmio ? {t:`${given}, VF goes on: 150 mg can be given`, due:true, tray:'', say:`Amiodarone 150 milligrams can be given: ${said}, and the V F goes on.`}
      : {t:`Not in polymorphic VT. ${given}: first dose now${one && B4}`, due:true, /* the warning first: the last line of a long text can lie behind the tab bar */
         tray:', not in polymorphic VT' + (one && B4), say:`Amiodarone 300 milligrams: ${said}${one}. Not in polymorphic V T.`};
    am.mg = s.nAmio ? 150 : 300; if (k) am.say = ''; if (am.say) am.id = `m${am.mg}.${s.seg}.${s.shk}`; /* called at each shock (its time: its number can change with a late answer), and not once the rhythm has to be looked at again */
  }
  if (k === 1) rh = s.first || late < two + ARR.late * 1000 ? {id:`c${s.cyc}.1`, all:true, say:s.first ? `Two minutes. ${swap} Check the rhythm ${s.again ? 'now' : 'as soon as the pads are on'}.` : `Rhythm check. ${swap}`} : {id:`c${s.cyc}.late`, say:'The rhythm check is late. Check the rhythm and change the person on compressions.'};
  if (k > 1) rh = {id:`c${s.cyc}.${k}`, all:true, say:s.first ? `${2 * k} minutes and no rhythm logged. ${swap} Check the rhythm now if the pads are on.` : `No rhythm check logged for ${2 * k} minutes. Check the rhythm and change the person on compressions.`};
  return {adr, am, rh, late:late >= two, left:two - late};
}
/* The same shock or drug again within twenty seconds, or the same rhythm: what to ask, or to say, before anything is logged. '' is nothing to ask */
function arrSame(k, s, now){
  const ad = k === 'adr' || k === 'adrx', t = k === 'vf' ? s.shk : ad ? (s.adr >= s.t0 ? s.adr : 0) : k === 'amio' ? s.am : k === s.last ? s.rt : 0, n = Math.round((now - t) / 1000);
  if (!t || now - t >= ARR.same * 1000) return '';
  const ago = `logged ${arrN(Math.max(1, n), 'second')} ago.`;
  return k === 'vf' ? `Shock ${ago} Tap again if there was another` : ad ? `Adrenaline ${ago} Tap again if another dose was given` : k === 'amio' ? `Amiodarone ${s.amio[s.amio.length - 1]} mg ${ago} Tap again if ${s.nAmio < 2 ? '150 mg' : 'more'} was given too` : `${k === 'pea' ? 'PEA' : 'Asystole'} ${ago}`;
}
/* true when the tap must wait: the question stands on the Last line, and the key is ringed, for six seconds; the same key within them logs it */
function arrWait(k){
  const now = Date.now(), s = arrFold(), x = s.on ? arrSame(k, s, now) : '';
  if (!x || arrAsk && arrAsk.k === k && now - arrAsk.t < 6000){ arrAsk = null; return false; }
  arrAsk = /Tap again/.test(x) ? {k, x, t:now} : null; arrPaint(); toast(x);
  if (arrAsk) setTimeout(() => { if (arrAsk && Date.now() - arrAsk.t >= 6000){ arrAsk = null; arrGone = Date.now(); arrPaint(); } }, 6100);
  return true;
}
/* The drug calls already made are forgotten when a line is taken back, when an answer about the time before is changed, when the calls start
   again, and at every rhythm check, so that what is still due is said: a team that looks a second early would otherwise never hear it again */
const arrForget = () => Object.keys(arrRang).forEach(i => { if (i[0] !== 'c') delete arrRang[i]; });
/* Undo: the last line goes, and what it said is given back. A line that no drug's time depends on (IV line in) leaves the calls as they were */
function arrBack(){ const x = arrFold().rows.pop().x, e = arrLog.pop(); if (e.k !== 'x' || x === 'Lignocaine given') arrForget(); return x; }
function arrAdd(k, x, o){
  if (Date.now() - arrSeen >= ARR.quiet * 1000 || /^(vf|pea|asys)/.test(k) || k === 'pre' && arrFold().pre[o.q]) arrForget();
  arrLog.push({k, x, t:Date.now(), ...(o || {})});
  arrSure = {k:'', t:0}; arrAsk = null; arrSeen = Date.now(); arrCopied = false; wakeNo = false; chimeArm();
  if (/^(start|rosc|stop|again)$/.test(k)) arrHit.all = true;
  if (TTS && arrOpt.say && /^(vf3?|vfn|pea|asys|adrx?|amio|rosc|stop)$/.test(k)) try { TTS.cancel(); } catch(e){} /* a tap that answers a call cuts it off; a line such as "IV line in" does not */
  buzz(k === 'start' || k === 'rosc' ? 'land' : 'ok');
  arrSync(); arrPaint();
  const r = arrFold().rows.pop(); if (r.soon) toast(r.soon); return r.soon;
}
/* The tray of reminders shows what is due on every other page, from the same answer as the keys: a dose stands there only while its key is
   yellow or counting down to it, with its condition */
function arrTray(s, d){
  const R = [];
  if (s.on){
    if (Date.now() - arrSeen >= ARR.quiet * 1000) R.push(['cyc', 'No tap for 20 minutes: the calls have stopped', s.cyc + ARR.cyc * 1000, true]);
    else R.push(['cyc', s.first ? 'Change the person on compressions' : 'Rhythm check', s.cyc + ARR.cyc * 1000, d.late]);
    if (d.adr.due || d.adr.at) R.push(['adr', 'Adrenaline 1 mg' + (d.adr.tray || ''), d.adr.at || 0, !!d.adr.due]);
    if (d.am && d.am.due) R.push(['amio', `Amiodarone ${d.am.mg} mg${d.am.tray}`, 0, true]);
  }
  const sig = JSON.stringify(R); if (sig === arrSig) return false;
  arrSig = sig; rems = rems.filter(r => !r.arr).concat(R.map(([arr, ph, end, due]) => ({n:++remSeq, arr, addr:'arrest', m:0, ph, t:'Cardiac arrest clock', end, due, late:false})));
  return true;
}
/* The ticking runs only while CPR does, and so does the beat */
function arrSync(){
  const s = arrFold(); clearInterval(arrInt); arrInt = s.on ? setInterval(arrTick, 250) : null;
  arrTray(s, s.on ? arrNow(s, Date.now()) : null); remDraw(); wakeSync(); arrBeat(s.on);
}
/* Spoken one after another, never one over the other */
const arrSay = t => { if (!TTS) return; try { const u = new SpeechSynthesisUtterance(t), v = sayVoice('en'); u.lang = 'en-GB'; if (v) u.voice = v; TTS.speak(u); } catch(e){} };
/* What has something to say now, the rhythm first */
const arrUp = d => [d.rh, d.adr, d.am].filter(c => c && c.say);
/* The voice turned on part-way: what is due and was called before it could speak is said now, since each call is made once. What is still to
   be called comes with the next tick, within a quarter of a second, and a call that says everything again leaves nothing to say here */
function arrTell(){
  arrSay('Prompts on.'); const s = arrFold(); if (!s.on) return;
  const up = arrUp(arrNow(s, Date.now())); if (!up.some(c => c.all && !arrRang[c.id])) up.filter(c => arrRang[c.id]).forEach(c => arrSay(c.say));
}
/* One call for all that is due, the rhythm first. Each two-minute call and each rhythm check logged says again a drug still waiting; any other
   call says only what is new. Only where it can be heard: what fell due while the phone was in another app or locked comes on return, the latest of each. After
   twenty minutes with no tap the calls stop: the last one says so, and so do the face and the tray */
function arrTick(){
  const s = arrFold(), now = Date.now(); if (!s.on) return;
  const d = arrNow(s, now), up = arrUp(d), fresh = up.filter(c => !arrRang[c.id]), left = ARR.quiet * 1000 - (now - arrSeen);
  if (fresh.length && document.visibilityState === 'visible' && left > 0){
    const two = fresh.some(c => c.all), say = (two ? up : fresh).map(c => c.say), l = $('#rmdlive'); up.forEach(c => { arrRang[c.id] = 1; });
    if (two && left <= ARR.cyc * 1000) say.push(`No tap for ${Math.floor((now - arrSeen) / 60000)} minutes: these calls stop now.`);
    buzz('alarm'); chime(d.rh && (two || fresh.includes(d.rh)) ? 'due' : 'clock'); if (arrOpt.say) say.forEach(arrSay);
    if (l) l.textContent = say.join(' ');
  }
  if (arrTray(s, d)) remDraw();
  if (curView === 'arrest') arrFace(s, now); else $$('#rmd [data-rn]').forEach(o => { const r = rems.find(x => x.n === +o.dataset.rn); if (r && !r.due) o.textContent = remFmt(r.end - now); });
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && arrInt) arrTick(); });
/* The browser asks before the page is closed or reloaded while CPR runs, or while there is a log that has not been copied (the web app;
   claude.ai's frame decides for itself) */
window.addEventListener('beforeunload', e => { if ((arrInt || arrLog.length && !arrCopied) && !FRAMED){ e.preventDefault(); e.returnValue = ''; } });
/* A beat for the compressions, while it is asked for and CPR runs: short clicks laid down a quarter of a second ahead. A pulse, Stop, Undo and a
   new start all come through here, so it never beats over a pulse */
let beatT = null, beatN = 0;
function arrBeat(cpr){
  const on = arrOpt.beat && cpr; if (on === !!beatT) return;
  clearInterval(beatT); beatT = null; if (!on) return;
  try { if (!chimeCtx) chimeCtx = new (window.AudioContext || window.webkitAudioContext)(); chimeCtx.resume().catch(() => {}); } catch(e){ arrOpt.beat = false; return; }
  beatN = chimeCtx.currentTime + .12;
  const click = t => { const o = chimeCtx.createOscillator(), g = chimeCtx.createGain(); o.frequency.value = 1000; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.4, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + .055); o.connect(g); g.connect(chimeCtx.destination); o.start(t); o.stop(t + .06); };
  beatT = setInterval(() => { if (document.visibilityState !== 'visible'){ beatN = chimeCtx.currentTime + .12; return; } while (beatN < chimeCtx.currentTime + .25){ click(beatN); beatN += 60 / ARR.beat; } }, 80);
}
/* Why the clock may be silent, said on its page under the drug keys, where it moves none of them when it comes: the screen has not been held on
   for a second (asked again at a tap and on return, so the line stays through both), or the sound is off in Settings */
const ARR_OFF = 'Reminder sound is off in Settings: this clock will not ring.', arrMute = now => {
  if (wakeL) arrDim = 0; else if (!arrDim && document.visibilityState === 'visible') arrDim = now;
  return [arrDim && now - arrDim > 900 ? 'This phone may lock its screen, and then the clock is silent. Touch the screen now and then.' : '', prefs.chime === 'off' ? ARR_OFF : ''].filter(Boolean).join(' ');
};
/* The numbers on the face, four times a second: only their text and the two arcs change */
function arrFace(s, now){
  const set = (id, t) => { const e = document.getElementById(id); if (e && e.textContent !== t) e.textContent = t; }, box = $('#arrbox .arr'); if (!box) return;
  set('ar-tot', arrMS(s.ms + (s.on ? now - s.seg : 0)));
  if (!s.on) return;
  const d = arrNow(s, now), c = d.left, q = $('#ar-q');
  set('ar-cyc', arrMS(d.late ? -c : c + 999)); set('ar-cycl', s.first ? (d.late ? 'change compressor' : 'to change compressor') : d.late ? 'check the rhythm now' : 'to the rhythm check');
  box.style.setProperty('--c', Math.max(0, Math.min(1, c / (ARR.cyc * 1000))).toFixed(4)); box.classList.toggle('chk', d.late); box.classList.toggle('near', !d.late && c <= ARR.warn * 1000);
  if (q) q.hidden = now - arrSeen < ARR.quiet * 1000;
  const m = arrMute(now), M = $('#ar-wk'); if (M && M.hidden === !!m) M.hidden = !m; set('ar-wkt', m);
  /* nothing may lie over the keys, so while CPR runs the tray of reminders is off this page (head.html): one that comes due rings and is a line here */
  const o = rems.filter(r => r.due && !r.arr), O = $('#ar-rm'); if (O && O.hidden === !!o.length) O.hidden = !o.length; set('ar-rmt', o.length ? `${o.length > 1 ? o.length + ' other reminders are' : 'Another reminder is'} due: ${o[0].ph}, ${o[0].t}${o.length > 1 ? ', and more' : ''}. On any other page it can be opened and cleared.` : '');
  const A = $('#arrbox .arr-adr'); if (!A) return;
  A.style.setProperty('--a', s.adr ? Math.min(1, (now - s.adr) / (ARR.adr[1] * 1000)).toFixed(4) : 0); A.classList.toggle('due', !!d.adr.due); set('ar-adrs', d.adr.t);
}
const arrCount = s => [s.nShock ? arrN(s.nShock, 'shock') + (s.quick ? ' (three quick ones counted as one for the drugs)' : '') : '', s.nAdr ? `adrenaline 1 mg x ${s.nAdr}` : '', s.nAdrX ? `adrenaline, another amount, x ${s.nAdrX}` : '', s.amio.length ? 'amiodarone ' + s.amio.map(m => m + ' mg').join(', then ') : ''].filter(Boolean).join(', ');
const arrText = () => {
  const s = arrFold(), n = arrCount(s);
  return [`Cardiac arrest log, from ${arrAt(s.t0, true)}`, ...s.rows.filter(r => !r.old).map(r => `${arrAt(r.t)} (${arrMS(r.t - s.t0)}) ${r.x}`), `CPR for ${arrMS(s.ms + (s.on ? Date.now() - s.seg : 0))}${s.on ? ' so far' : ''}${n ? `${s.early ? '. Since the clock started' : ''}: ${n}` : ''}`,
    ...(arrCause.size ? ['Causes looked for: ' + [...arrCause].join(', ')] : [])].join('\n');
};
/* Keys that only write a line, but for the other amount of adrenaline, which starts the three minutes again. No doses here beyond the printed
   ones: the doses by weight are one tap away */
const ARR_MORE = [['Access and airway', ['IV line in', 'IO line in', 'Supraglottic airway in', 'Tube in']], ['Other drugs', ['Adrenaline, another amount given', 'Lignocaine given', 'Magnesium 2 g given', 'Calcium gluconate given', 'Sodium bicarbonate given', 'Alteplase 50 mg given']], ['Tests and people', ['Blood gas sent', 'Ultrasound done', 'EP here', 'Family told']]];
/* The five Hs and five Ts, with the guide's own doses for the ones a drug treats */
const ARR_CAUSE = [['Hypoxia'], ['Hypovolaemia'], ['Hydrogen ion (acidosis)'], ['High or low potassium', '#calc-resus-k', 'High potassium: drug doses'], ['Hypothermia'], ['Tension pneumothorax'], ['Tamponade'], ['Toxins', '#calc-resus-tox', 'Poisoning: drug doses'], ['Thrombosis, lung (PE)', '#calc-resus-lysis', 'Alteplase in a massive PE'], ['Thrombosis, heart (MI)']];
const ARR_COLD = 'At most three shocks until 30 °C. Below 30 °C: no drugs (RCEMLearning, WikEM), or adrenaline 1 mg once, unless ECPR is about to start (European guideline, 2025). From 30 °C up, longer gaps until the temperature is near normal: adrenaline about every 8 to 10 minutes (RCEMLearning), or every 6 to 10 minutes from 30 to 35 °C (European guideline).';
const ARR_SRC = [
  ['The two minutes', 'CPR for 2 minutes after each shock or rhythm check, then look again, with a new person on compressions, or sooner if tired. LITFL and RCEMLearning; the Ministry\'s ALS manual prints the same (NCORT, 2022, p62, p80 and p81). The manual checks the pulse with the rhythm (p62, p109); the UK guideline (2025) feels for it only when there are signs that the circulation is back.'],
  ['The first rhythm check', 'As soon as the pads are on, with CPR until then: not after a set time. The Ministry\'s guideline for medical assistants (2023), p117, and its ALS manual, p55 and p80.'],
  ['Adrenaline', '1 mg IV or IO every 3 to 5 minutes (ED dosing guide, Jan 2026, p2): a dose at every second rhythm check, about every 4 minutes, meets it (LITFL). Flush each dose with 20 ml (the ALS manual, p70). First dose in PEA or asystole: at once (the ALS manual, p68, p70 and p80; LITFL). In VF or pulseless VT: after the 2nd shock (LITFL; the ALS manual, p64, p68 and p70) or after the 3rd (the UK guideline, Oct 2025; RCEMLearning). Which one the department teaches is under Still to confirm.'],
  ['Amiodarone', '300 mg, then 150 mg if there is no response or it comes back (ED dosing guide, p10). After the 3rd shock and the 5th: LITFL; the ALS manual, p72. Only while the rhythm is VF or pulseless VT, and not in polymorphic VT: it can prolong the QT (p10). VF or pulseless VT with torsades: magnesium 2 g over 1 to 2 minutes (p117). The ALS manual gives lignocaine as an alternative to amiodarone (p76).'],
  ['Three quick shocks', 'For VF that starts on the monitor with the pads already on (the ALS manual, p64). The UK and European guidelines (2025) count the three as the first shock when timing adrenaline and amiodarone, and so does this clock. The ALS manual does not say how to count them.'],
  ['If the pulse is lost again', 'The UK guideline (2025) counts a total of three and of five shocks for amiodarone, whether VF stays or comes and goes, and so does this clock. No source read says whether a pulse in between starts the shocks or the adrenaline afresh. For adrenaline this clock shows the time since the last dose, and in VF the team leader decides until the third shock since the pulse was lost. If none was given, the first dose is due at the 2nd shock since then or the 3rd in all.'],
  ['Compressions', '100 to 120 a minute (the ALS manual, p9, p17 and p81; WikEM). The beat runs at 110.'],
  ['The ten causes', 'The Hs and Ts as WikEM and the ALS manual (p81) list them.'],
  ['Hypothermia: these times do not hold', ARR_COLD],
  ['Over 20 weeks pregnant', 'Call O&G at once. No pulse by 5 minutes: immediate caesarean delivery (the ALS manual, p94).'],
  ['Other arrests', 'After alteplase for a pulmonary embolism: consider CPR for 60 to 90 minutes (the ALS manual, p89; LITFL). After heart surgery: adrenaline only on senior advice, in amounts such as 50 micrograms (LITFL). An arterial line already in: the UK guideline (2025) starts with 50 to 100 micrograms.'],
  ['When to stop', 'A team decision, and no one factor settles it (RCEMLearning). For asystole with no reversible cause left, sources print different times: 20 to 25 minutes if it was the first rhythm and the team is highly trained (the ALS manual, p103), 20 minutes (European guideline, 2025), at least 45 minutes (UK guideline, 2025). This clock never says stop.'],
  ['Does a clock help?', 'Three trials, all in simulation. Two scored better with an app that kept time; the third found no clear gain, and in its VF case compressions began later with it (18 seconds against 12). So: compressions first, the clock second.'],
  ['This clock\'s own rules', 'No source prints these: amber for the last 15 seconds, a late call at 30, a call every two minutes until something is logged, a drug still due said again at each rhythm check logged and when the voice is turned on, no calls after 20 minutes without a tap, a second touch in the same place within a second not counted, a question when the same shock or drug is tapped again within 20 seconds, another amount of adrenaline starting the three minutes again, PEA or asystole left out of the timing when VF is logged within 20 seconds of it, the rhythm asked for first when CPR starts again two minutes or more after the last check, and the team leader deciding on adrenaline in VF after a pulse has come and gone. After those 20 seconds a dose under three minutes from the last, 150 mg with no shock since the 300 mg, or a shock within a minute of the last is logged, and so is VF within 20 seconds of PEA or asystole, or either of them within 20 seconds of VF: the clock says so beside Undo.']];
const ARR_ROSC = ['Oxygen saturation 94 to 98%, PaCO2 35 to 45 mmHg', 'Systolic above 90 or MAP above 65 mmHg, higher in known hypertension (the ALS manual). RCEMLearning: MAP 65 to 100 mmHg, allowing for the usual blood pressure', '12-lead ECG, repeated often if ischaemia, infarction or an arrhythmia is suspected', 'Temperature: 32 to 36\u00a0°C for at least 24 hours (the ALS manual), or, if still comatose, no fever above 37.7\u00a0°C for at least 72 hours (RCEMLearning). Which one is under Still to confirm', 'Any more adrenaline now in small, titrated doses: even 50 to 100 micrograms can bring on VT or VF (the ALS manual, p70)'];
function arrPaint(){
  const box = $('#arrbox'); if (!box) return;
  const now = Date.now(), s = arrFold(), act = document.activeElement, was = act && act.dataset && box.contains(act) ? act.dataset.ar : null, srcOpen = !!box.querySelector('.arr-src[open]');
  document.documentElement.classList.toggle('arr-run', arrLog.length > 0);
  const key = (k, b, sm, cls) => `<button type="button" class="arr-b${cls ? ' ' + cls : ''}${arrAsk && arrAsk.k === k ? ' ask' : ''}" data-ar="${esc(k)}"><b>${b}</b>${sm ? `<small>${sm}</small>` : ''}</button>`;
  const pill = (h, t, ic) => `<a class="pill" href="${h}">${ic ? svg(ic) : ''}${t}${svg('chev')}</a>`;
  const src = `<details class="arr-src"${srcOpen ? ' open' : ''}><summary>${svg('info')}<span>Where the times come from</span>${svg('chev')}</summary><dl>${ARR_SRC.map(([t, w]) => `<dt>${esc(t)}</dt><dd>${esc(w)}</dd>`).join('')}</dl><p>Read on 27 and 28 Dec 2026. The Ministry's ALS manual was read from a copy, because its own site would not open.</p></details>`;
  const links = `<div class="cx-links">${pill('#calc-resus-arrest', 'Drug doses in an arrest', 'syringe')}${pill('#code-blue', 'Code Blue: who to call', 'phone')}</div>`;
  if (!arrLog.length){
    withTiles(box, `<div class="arr idle"><div class="tile t-garnet arr-go">${tileMedia('codeblue')}<p>Adults. Compressions first, then this: it keeps the cycles and the adrenaline, and writes the log for your notes.</p><button type="button" class="arr-start" data-ar="start">${svg('heart')}<span>Start the clock<small>CPR has started</small></span></button></div>
      <div class="arr-early"><span id="ar-el">CPR already going? Started</span><div role="group" aria-labelledby="ar-el">${[1, 2, 3, 5, 10].map(m => `<button type="button" class="sm" data-ar="early" data-m="${m}">${m} min ago</button>`).join('')}</div></div>${links}
      <ul class="ds-s"><li>${svg('info')}<span>It times and records. The team leader decides.</span></li><li>${svg('info')}<span>It rings only while the guide is on screen and the phone is not locked, with the phone's sound on. In another app, or locked, it waits until you come back.</span></li>${prefs.chime === 'off' ? `<li>${svg('info')}<span>${ARR_OFF}</span></li>` : ''}<li>${svg('info')}<span>It is kept on this screen only. Nothing is stored, and a reload clears it: copy the log before you close the guide.</span></li></ul>${src}</div>`);
    return;
  }
  const shown = s.rows.filter(r => !r.old), rows = shown.slice().reverse(), beatable = !!(window.AudioContext || window.webkitAudioContext);
  const log = `<section class="arr-log" aria-labelledby="ar-lh"><h2 id="ar-lh">Log<span>${shown.length}</span></h2><ol>${rows.map(r => `<li class="k-${r.k}"><time>${arrAt(r.t)}</time><i>${arrMS(r.t - s.t0)}</i><span>${esc(r.x)}</span></li>`).join('')}</ol>
      <div class="arr-lf"><button type="button" class="sm" data-ar="copy">${svg('copy')}<span class="bl">Copy the log</span></button><button type="button" class="sm" data-ar="note">${svg('todo')}<span class="bl">Add to note</span></button></div></section>`;
  const more = ARR_MORE.map(([h, l]) => `<div class="arr-more"><h3>${h}</h3><div>${l.map(x => { const k = /^Adrenaline/.test(x) ? s.nAdrX : arrLog.filter(e => e.k === 'x' && e.x === x).length; return `<button type="button" class="chip" data-ar="x" data-x="${esc(x)}">${esc(x.replace(/ (given|in|sent|done|told|here)$/, ''))}${k ? `<b aria-label="logged ${k} ${k === 1 ? 'time' : 'times'}">${k}</b>` : ''}</button>`; }).join('')}</div></div>`).join('');
  const go = ARR_CAUSE.filter(c => c[1] && arrCause.has(c[0]));
  const cause = `<section class="arr-cz"><h2>Causes to look for<span>${arrCause.size}/${ARR_CAUSE.length}</span></h2><div>${ARR_CAUSE.map(([c]) => `<button type="button" class="chip" data-ar="cause" data-x="${esc(c)}" aria-pressed="${arrCause.has(c)}">${arrCause.has(c) ? svg('tick') : ''}${esc(c)}</button>`).join('')}</div>${go.length ? `<div class="cx-links">${go.map(c => pill(c[1], c[2], 'syringe')).join('')}</div>` : ''}${arrCause.has('Hypothermia') ? `<div class="arr-cold"><p class="arr-n"><b>Hypothermia: the clock's times do not hold.</b> ${esc(ARR_COLD)} The calls go on as before: the team leader decides.</p>${s.on ? `<button type="button" class="sm" data-ar="vfn">Log: VF or pulseless VT, no shock given</button>` : ''}</div>` : ''}</section>`;
  const nums = [s.nShock ? arrN(s.nShock, 'shock') : '', s.nAdr ? `Adrenaline x ${s.nAdr}` : '', s.nAdrX ? `Another amount x ${s.nAdrX}` : '', s.amio.length ? `Amiodarone x ${s.amio.length}` : ''].filter(Boolean);
  /* the face keeps its height from the first line on, so that a line logged does not move the keys under a thumb */
  const end = s.rows[s.rows.length - 1], said = arrAsk ? arrAsk.x : end.soon, lastly = said || end.x.replace(/^Rhythm check: (.)/, (m, c) => c.toUpperCase());
  const face = `<div class="arr-f"><div class="arr-tot"><small>CPR for</small><b id="ar-tot"></b><span>since ${arrAt(s.t0)}</span>${nums.length ? `<em>${nums.join(', ')}${s.early ? ', since the clock started' : ''}</em>` : ''}</div>${s.on
      ? `<div class="arr-ring" role="timer"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="53"/><circle class="v" cx="60" cy="60" r="53" pathLength="1"/></svg><span><b id="ar-cyc"></b><small id="ar-cycl"></small></span></div>`
      : `<div class="arr-end"><b>${s.end.k === 'rosc' ? 'Pulse back' : 'CPR stopped'}</b><span>${arrAt(s.end.t)}</span></div>`}${s.on ? `<button type="button" class="sm arr-q" id="ar-q" data-ar="wake" hidden>No tap for 20 minutes: the calls have stopped. Tap to go on</button>` : ''}<div class="arr-last"><span>${said ? '' : '<b>Last</b> '}${esc(lastly)}</span><button type="button" class="sm" data-ar="undo">${arrAsk ? 'No' : svg('restart') + 'Undo'}</button></div></div>`;
  if (s.on){
    const d = arrNow(s, now), am = d.am, note = x => `<p class="arr-n">${x}</p>`, left = s.early ? ARR_PRE.filter(([q]) => !s.pre[q]) : [], swap = s.first && s.early && !s.again;
    /* a late start: the three questions straight under the drug keys, then one line of the answers with a key to change them */
    const pre = !s.early ? '' : !left.length && !arrRe ? `<div class="arr-was"><p class="arr-n"><b>Before the clock:</b> ${ARR_PRE.map(([q]) => arrWas(s.pre[q])).join(', ')}.</p><button type="button" class="sm" data-ar="prex">Change</button></div>` : `<section class="arr-pre" aria-labelledby="ar-ph"><h2 id="ar-ph">Before the clock started</h2>${ARR_PRE.map(([q, l, o]) => `<div role="group" aria-label="${l}"><span>${l}</span><div>${o.map(([v, t]) => `<button type="button" class="chip" data-ar="pre" data-q="${q}" data-v="${v}" aria-pressed="${!!s.pre[q] && s.pre[q].v === v}">${t}</button>`).join('')}</div></div>`).join('')}</section>`;
    box.innerHTML = `<div class="arr on"><div class="arr-l">${face}
      <section class="arr-k" aria-labelledby="ar-rh"><h2 id="ar-rh">${!s.first ? 'Rhythm check: change compressor too' : s.again ? 'Check the rhythm now' : 'First check: as soon as the pads are on'}</h2><div class="g2">${key('vf', 'VF or pulseless VT', 'Shock given, CPR again', 'kvf')}${key('pea', 'PEA', 'Organised rhythm, no pulse: CPR again')}${key('asys', 'Asystole', 'CPR again')}${key('rosc', 'Pulse back', 'ROSC', 'kro')}</div></section>
      <section class="arr-k arr-dr" aria-labelledby="ar-dh"><h2 id="ar-dh">Drugs</h2>${arrCause.has('Hypothermia') ? note('<b>Hypothermia: these times may not hold.</b> See the note below.') : ''}<div class="g2"><button type="button" class="arr-b arr-adr${arrAsk && arrAsk.k === 'adr' ? ' ask' : ''}" data-ar="adr"><b>Adrenaline <span>1 mg given</span></b><small id="ar-adrs"></small><span class="arr-w" aria-hidden="true"><i></i></span></button>${am ? key('amio', `Amiodarone <span>${am.mg} mg given</span>`, am.t, am.due ? 'am due' : 'am') : note('Amiodarone: 300 mg and 150 mg both given')}</div></section>
      <p class="arr-mute" id="ar-wk" hidden>${svg('info')}<span id="ar-wkt"></span></p>
      <p class="arr-mute" id="ar-rm" hidden>${svg('clock')}<span id="ar-rmt"></span></p>
      ${s.first && !swap ? key('vf3', 'Three quick shocks', 'VF seen to start, pads already on', 'kq') : ''}${pre}${swap ? note('Change the person on compressions now, if nobody has.') : ''}
      <div class="arr-t"><button type="button" class="sm" data-ar="beat" aria-pressed="${arrOpt.beat}"${beatable ? '' : ' hidden'}>${svg('volume')}Beat, ${ARR.beat} a minute</button><button type="button" class="sm" data-ar="say" aria-pressed="${arrOpt.say}"${TTS ? '' : ' hidden'}>${svg('mic')}Speak prompts</button></div></div>
      <div class="arr-r">${links}${cause}${more}${log}
      <div class="arr-x"><button type="button" data-ar="stop">${arrSure.k === 'stop' ? 'Tap again: CPR has stopped' : 'Stop: CPR has ended'}</button></div>${src}</div></div>`;
  } else {
    const back = s.end.k === 'rosc', rosc = back ? `<section class="arr-ro"><h2>After the pulse is back</h2><ul>${ARR_ROSC.map(t => `<li>${svg('tick')}<span>${esc(t)}</span></li>`).join('')}</ul><small>Sources: RCEMLearning, Post cardiac arrest: care of the ROSC patient (Oct 2024); the Ministry's ALS manual (2022), p97.</small><div class="cx-links">${pill('#calc-drip-norad', 'Noradrenaline drip')}${pill('#calc-drip-adr', 'Adrenaline drip')}${pill('#calc-drip-amio', 'Amiodarone drip')}</div></section>` : '';
    box.innerHTML = `<div class="arr off"><div class="arr-l">${face}<div class="arr-af">${key('again', back ? 'Pulse lost: CPR again' : 'CPR started again', 'The log goes on', 'kvf')}</div>${rosc}</div>
      <div class="arr-r">${log}${cause}<p class="arr-n">${s.pulse ? 'The Code Blue form asks when CPR began and when the pulse came back: both are in the log.' : 'The Code Blue form asks when CPR began: it is in the log.'}</p>
      <div class="arr-x"><button type="button" data-ar="new">${arrSure.k === 'new' ? 'Tap again: this clears the log' : 'New arrest: clear this one'}</button></div>${src}</div></div>`;
  }
  arrFace(s, now);
  if (was){ const b = box.querySelector(`[data-ar="${was}"]`); if (b) b.focus({preventScroll:true}); }
}
/* the tab bar comes back when CPR has stopped: the second touch of that tap is not a tap on it */
document.addEventListener('click', e => { if (arrHit.all && Date.now() - arrHit.t < ARR.touch && e.target.closest && e.target.closest('#tabbar')){ e.preventDefault(); e.stopImmediatePropagation(); } }, true);
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-arq],#arrbox [data-ar],#arrbox a'); if (!b) return;
  const now = Date.now(), k = b.dataset.arq || b.dataset.ar || 'a', was = arrHit, id = k === 'early' ? 'start' : k === 'x' || k === 'cause' ? k + b.dataset.x : k === 'pre' ? k + b.dataset.q + b.dataset.v : k;
  /* one touch is one tap: within a second of the last, the same key again, any key that has come under the same spot, and anything at all after a
     key that changed the page, are that touch again */
  if (now - was.t < ARR.touch && (was.all || was.k === id && k !== 'a' || e.detail && Math.hypot(e.clientX - was.x, e.clientY - was.y) < ARR.near)){ e.preventDefault(); return; }
  if (k === 'a' || b.dataset.arq && !arrInt) return;
  arrHit = {k:id, t:now, x:e.detail ? e.clientX : -999, y:e.detail ? e.clientY : -999};
  if (now - arrSeen >= ARR.quiet * 1000) arrForget();
  arrSeen = now;
  if (b.dataset.arq){ if (arrWait(k)) return; const soon = arrAdd(k); toast(soon ? soon.replace('Undo if', 'On the clock, Undo if') : 'Adrenaline logged. The three minutes start again'); return; }
  /* what ends or clears it wants a second tap: a second or more after the first, and within six */
  const none = {k:'', t:0}, sure = () => { if (arrSure.k === k && now - arrSure.t < 6000){ arrSure = none; return true; } arrSure = {k, t:now}; arrPaint(); setTimeout(() => { if (arrSure.k && Date.now() - arrSure.t >= 6000){ arrSure = none; arrPaint(); } }, 6100); return false; };
  const wipe = () => { arrLog = []; arrRang = {}; arrCause = new Set(); arrSure = none; arrAsk = null; arrCopied = arrRe = false; }, clear = () => { wipe(); arrOpt.beat = false; arrHit.all = true; arrSync(); arrPaint(); window.scrollTo(0, 0); };
  if (k === 'start' || k === 'early'){ wipe(); const m = k === 'early' ? +b.dataset.m : 0; arrAdd('start', '', m ? {t:now - m * 60000, cy:now, m} : null); window.scrollTo(0, 0); return; }
  /* beside a question it is No, and takes the question away; a No that comes just after the question has gone by itself is not an Undo */
  if (k === 'undo' && (arrAsk || now - arrGone < ARR.touch)){ arrAsk = null; return arrPaint(); }
  if (k === 'undo'){ if (arrLog.length > 1){ const x = arrBack(); arrSure = none; arrAsk = null; arrCopied = false; arrSync(); arrPaint(); toast('Taken back: ' + x); } else if (sure()) clear(); else toast('Tap again to clear the clock'); return; }
  if (k === 'copy') return copyText(arrText(), {btn:b, el:$('.arr-log ol'), done:() => { arrCopied = true; }});
  if (k === 'note') return ptAdd({h:'#arrest', l:'Cardiac arrest log', x:arrText()}, b);
  if (k === 'wake') return arrTick();
  if (k === 'beat'){ arrOpt.beat = !arrOpt.beat; arrBeat(arrFold().on); return arrPaint(); }
  if (k === 'say'){ arrOpt.say = !arrOpt.say; if (arrOpt.say) arrTell(); else if (TTS) TTS.cancel(); return arrPaint(); }
  const refocus = f => { const c = [...$$('#arrbox .chip')].find(f) || $('#arrbox [data-ar="vf"]'); if (c) c.focus({preventScroll:true}); };
  if (k === 'prex'){ arrRe = true; arrPaint(); return refocus(c => c.dataset.ar === 'pre'); }
  if (k === 'cause'){ const x = b.dataset.x; if (!arrCause.delete(x)) arrCause.add(x); buzz('tick'); arrPaint(); return refocus(c => c.dataset.x === x); }
  if (k === 'x'){ const x = b.dataset.x, ad = /^Adrenaline/.test(x); if (ad && arrWait('adrx')) return; if (ad) arrAdd('adrx'); else arrAdd('x', x); toast(ad ? 'Logged. The three minutes start again' : 'Logged: ' + x); return refocus(c => c.dataset.x === x); }
  if (k === 'pre'){
    const o = {q:b.dataset.q, v:+b.dataset.v}, h = arrFold().pre; if (ARR_PRE.every(([q]) => q === o.q || h[q])) arrRe = false;
    if (h[o.q] && h[o.q].v === o.v) arrPaint(); else arrAdd('pre', '', o); return refocus(c => c.dataset.q === o.q && +c.dataset.v === o.v);
  }
  if (k === 'stop'){ if (sure()) arrAdd('stop'); return; }
  if (k === 'new'){ if (sure()) clear(); return; }
  if (k === 'amio' && arrFold().nAmio >= 2 || arrWait(k)) return;
  arrAdd(k); if (k === 'rosc') window.scrollTo(0, 0);
});

/* ================= This patient: one note to copy (27 Dec 2026, at Krishna's "Build everything") =================
   Each calculator, outcome and the arrest log had its own Copy, and each copy replaced the last on the clipboard. "Add to note" puts them
   in one list instead, in the order they were worked out, and one Copy gives the whole of it for the notes or a referral.
   Memory only (rule 4): a reload clears it, nothing is stored or sent, and it holds only what the guide wrote and the numbers in the
   calculators, never a name: the sheet says so. One patient at a time: after HELD_MIN minutes the next thing added asks "Same patient?", as
   the calculators do, and New patient empties it, with the last note kept one step back in case it had not been copied yet. */
let ptk = [], ptkOld = [], ptkAsk = 0, ptkSeq = 0, ptkFrom = null;
const ptN = n => `${n} ${n === 1 ? 'entry' : 'entries'}`;
function ptAdd(o, btn){
  const last = ptk[ptk.length - 1], gap = last ? Date.now() - last.t : 0;
  if (last && last.x === o.x){ toast('Already in the note'); return; } /* the same page added again, with nothing on it changed */
  ptk.push({n:++ptkSeq, t:Date.now(), ...o}); ptDraw(); buzz('ok');
  const told = Object.values(HELD).some(h => h && h.ok && Date.now() - h.ok < HELD_MIN * 60000); /* already answered in a calculator */
  if (gap >= HELD_MIN * 60000 && !told){ ptkAsk = gap; ptOpen(btn); } else toast(`In the note: ${ptN(ptk.length)}`);
}
const ptText = () => [`From the Green Zone MO Guide, ${arrAt(Date.now(), true)}. Read it through before you file it.`, ...ptk.map(i => `\n${arrAt(i.t)}  ${i.x}`)].join('\n');
/* A calculator's or an outcome's own copy, without the line that says to check it: the note says that once, at the top */
function ptCalc(btn){
  const c = CALCS[calcTab], r = calcLast; if (!r || !(r.outs && r.outs.length || r.verdict || r.lists || r.lines && r.lines.length)){ toast('Nothing worked out here yet'); return; }
  const L = calcText().split('\n'); L.pop(); L.push('Source: ' + c.src);
  ptAdd({h:location.hash || '#calc-' + calcTab, l:c.t, x:L.join('\n')}, btn);
}
function ptOut(btn){
  const p = P[state.id], n = p.nodes[state.cur], walked = state.trail.some(t => !t.auto);
  const x = walked ? routeText(p, n).split('\n').slice(0, -1).join('\n') : [p.title + ': ' + n.title, ...(n.items || []).map(i => '- ' + i)].join('\n');
  ptAdd({h:'#' + state.id + '--' + state.cur, l:p.title, x}, btn);
}
function ptDraw(){
  $$('[data-ptopen]').forEach(b => { b.hidden = !ptk.length; const n = b.querySelector('.n'); if (n) n.textContent = ptk.length; b.setAttribute('aria-label', `This patient's note: ${ptN(ptk.length)}`); });
  dispatchEvent(new Event('gz-rem')); /* the web app's new-version notice says what a reload would clear */
  const box = $('#ptkbody'); if (!box || $('#ptk').hidden) return;
  $('#ptk-sub').textContent = ptk.length ? `${ptN(ptk.length)}, from ${arrAt(ptk[0].t)}` : 'Empty';
  box.innerHTML = (ptkAsk ? `<div class="chg-n held" role="status">${svg('bed')}<span><b>Same patient?</b> The entries before the last are ${agoText(ptkAsk).replace(/ ago$/, '')} older.</span><span class="held-b"><button type="button" class="sm" data-pk="same">Same patient</button><button type="button" class="sm" data-pk="split">New patient: keep the last</button></span></div>` : '')
    + (ptk.length ? `<ol class="ptk-l">${ptk.map(i => `<li><div class="ptk-h"><time>${arrAt(i.t)}</time><a href="${esc(i.h)}" data-pk="go">${esc(i.l)}</a><button type="button" class="ib ghost" data-pk="del" data-n="${i.n}" aria-label="Take ${esc(i.l)} out of the note">${svg('x')}</button></div><p>${i.x.split('\n').filter((l, j) => j || l !== i.l).map(esc).join('<br>')}</p></li>`).join('')}</ol>
      <div class="ptk-f"><button type="button" class="primary" data-pk="copy">${svg('copy')}<span class="bl">Copy the note</span></button><button type="button" data-pk="new">${svg('bed')}New patient</button></div>`
      : `<p class="ptk-e">Nothing here yet. Add to note, under a calculator's result or a pathway's outcome, collects them here in order.</p>`)
    + (ptkOld.length ? `<div class="ptk-f"><button type="button" class="sm" data-pk="back">${svg('restart')}Bring back the note before (${ptN(ptkOld.length)})</button></div>` : '')
    + `<p class="dlg-f">On this screen only: nothing is stored or sent, and a reload clears it. It holds no name or number for the patient.</p>`;
}
function ptOpen(from){ const d = $('#ptk'); if (!d) return; $('#toast').hidden = true; ptkFrom = from || document.activeElement; d.hidden = false; document.documentElement.style.overflow = 'hidden'; onTop('ptk', ptClose); ptDraw(); ($('#ptk [data-pk="same"]') || $('#ptkclose')).focus(); }
function ptClose(){ const d = $('#ptk'); if (!d || d.hidden) return; d.hidden = true; document.documentElement.style.overflow = ''; offTop('ptk'); ptkAsk = 0; if (ptkFrom && ptkFrom.isConnected && !ptkFrom.hidden) ptkFrom.focus({preventScroll:true}); ptkFrom = null; }
/* New patient, from here or from a calculator: the note starts again, and the one before it can be brought back */
function ptNew(keep){ if (ptk.length > (keep || 0)) ptkOld = ptk.slice(0, keep ? -keep : undefined); ptk = keep ? ptk.slice(-keep) : []; ptkAsk = 0; ptDraw(); }
document.addEventListener('click', e => {
  if (!e.target.closest) return;
  const o = e.target.closest('[data-ptopen]'); if (o) return ptOpen(o);
  if (e.target.closest('#cxnote')) return ptCalc(e.target.closest('#cxnote'));
  if (e.target.closest('[data-ptout]')) return ptOut(e.target.closest('[data-ptout]'));
  const d = $('#ptk'); if (e.target === d || e.target.closest('#ptkclose')) return ptClose();
  const b = e.target.closest('#ptk [data-pk]'); if (!b) return;
  const k = b.dataset.pk;
  if (k === 'go') return setTimeout(ptClose, 0);
  if (k === 'copy') return copyText(ptText(), {btn:b, el:$('.ptk-l')});
  if (k === 'del') ptk = ptk.filter(i => i.n !== +b.dataset.n); else if (k === 'same') ptkAsk = 0; else if (k === 'split') ptNew(1); else if (k === 'new') newPatient(); else if (k === 'back'){ const o = ptk; ptk = ptkOld; ptkOld = o; }
  ptDraw(); const n = (k === 'del' && $('#ptk .ptk-l .ib')) || $('#ptk [data-pk="copy"]') || $('#ptkclose'); if (n) n.focus();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#ptk') && !$('#ptk').hidden){ e.stopPropagation(); ptClose(); } }, true);

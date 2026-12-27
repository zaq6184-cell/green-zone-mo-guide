/* The arrest clock over random arrests (28 Dec 2026), for part 12 of the test. The cases in clock-cases.js are the arrests somebody thought of;
   these are the ones nobody did. Both run clock.js itself, cut before its page, in Node with stand-ins for the browser: no page is opened.
   rules: what is due at a random moment, against second(), another version of the same rules written apart from the first and in another way
          (it asks questions of the whole log; the clock keeps a running state). The two must agree in every arrest.
   calls: second by second through the clock's own arrAdd, arrTick and arrTray: a drug that turns yellow is called in that second, nothing is
          called that is not due, a drug still due is said again when a rhythm is logged, the rhythm is called every two minutes until it is
          logged, and the tray holds what the keys hold.
   The same seed gives the same arrests, so a fault found can be looked at again: its log is in the message. Add it to clock-cases.js, worked
   by hand, when it is put right. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = fs.readFileSync(path.join(__dirname, 'parts', 'clock.js'), 'utf8');
const upTo = mark => { const i = SRC.indexOf(mark); if (i < 0) throw new Error('clock-fuzz.js: clock.js no longer holds "' + mark + '"'); return SRC.slice(0, i); };
/* mulberry32: the usual sum with a large multiplier runs past what a JavaScript number holds, and soon repeats itself */
const dice = seed => { let s = seed >>> 0; const R = () => { s = s + 0x6D2B79F5 | 0; let z = Math.imul(s ^ s >>> 15, 1 | s); z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; }; return {R, pick:a => a[Math.floor(R() * a.length)]}; };
const T = 1.8e12, CHECK = 120000, WRONG = 20000, isShock = e => e.k === 'vf' || e.k === 'vf3', isRhythm = e => /^(vf3?|vfn|pea|asys)$/.test(e.k);

/* What the sources and the clock's own rules (ARR_SRC) make due, asked of the whole log at once */
function second(log, now){
  const last = q => log.filter(e => e.k === 'pre' && e.q === q).pop(), sh = last('sh'), ad = last('ad'), am = last('am'), before = sh ? sh.v : 0;
  /* where this arrest begins: the last time CPR began again after a pulse, not after a Stop */
  let from = 0; log.forEach((e, i) => { if (e.k === 'again' && log.slice(0, i).filter(x => x.k === 'rosc' || x.k === 'stop').pop().k === 'rosc') from = i; });
  const here = log.slice(from), again = from > 0, all = before + log.filter(isShock).length, since = (again ? 0 : before) + here.filter(isShock).length;
  /* PEA or asystole makes a dose due, unless VF was logged within twenty seconds of it: then it was a wrong key */
  const noShock = here.some((e, i) => (e.k === 'pea' || e.k === 'asys') && !here.slice(i + 1).some(x => /^vf/.test(x.k) && x.t - e.t < WRONG));
  const answered = ad && ad.v ? ad.t - ad.v * 60000 : 0, doses = log.filter(e => e.k === 'adr' || e.k === 'adrx').map(e => e.t).concat(answered || []), dose = doses.length ? Math.max(...doses) : 0;
  const doseHere = here.some(e => e.k === 'adr' || e.k === 'adrx') || again && here.includes(ad) && answered >= log[from].t;
  const adr = dose ? (!again || noShock || since >= 3 || doseHere) && now - dose >= 180000 : noShock || since >= 2 || all >= 3 && here.some(e => /^vf/.test(e.k));
  /* a rhythm holds until CPR starts again after a pulse, or two minutes or more after the last look at it: then nobody knows it, and the two
     minutes to the next look run from there. After a shorter Stop both go on: starting again is not a look at the rhythm */
  let rhythm = null, looked = log[0].cy || log[0].t, ended = '';
  log.forEach((e, i) => { if (isRhythm(e)){ rhythm = i >= from ? e : null; looked = e.t; } else if (e.k === 'rosc' || e.k === 'stop') ended = e.k; else if (e.k === 'again' && (ended === 'rosc' || e.t - looked >= CHECK)){ rhythm = null; looked = e.t; } });
  const given = (am ? am.v : 0) + log.filter(e => e.k === 'amio').length, at = log.map(e => e.k).lastIndexOf('amio'), shocksThen = before + (at < 0 ? 0 : log.slice(0, at).filter(isShock).length);
  const amio = !!rhythm && /^vf/.test(rhythm.k) && !log.some(e => e.x === 'Lignocaine given') && (given === 0 ? all >= 3 : given === 1 && all >= 5 && all > shocksThen);
  return {adr:!!adr, amio, given, looked};
}

exports.rules = (tries, seed) => {
  const x = vm.createContext({}), {R, pick} = dice(seed), bad = [], seen = new Set(); let n = 0; vm.runInContext(upTo('/* The drug calls already made') + '\nthis.fold = arrFold; this.now = arrNow;', x);
  for (let i = 0; i < tries; i++){
    const late = R() < .35, log = [late ? {k:'start', t:T - 300000, cy:T, m:5} : {k:'start', t:T}], len = 1 + Math.floor(R() * 13); let t = T, on = true;
    for (let j = 0; j < len; j++){
      t += 1000 * (R() < .2 ? 1 + Math.floor(R() * 20) : 20 + Math.floor(R() * 220));
      if (!on){ log.push({k:'again', t}); on = true; continue; }
      if (late && R() < .18){ const q = pick(['sh', 'ad', 'am']); log.push({k:'pre', t, q, v:Math.floor(R() * (q === 'am' ? 3 : 6))}); continue; }
      const r = R(); let k = r < .45 ? 'vf' : r < .5 ? 'pea' : r < .56 ? 'asys' : r < .6 ? 'vfn' : r < .8 ? 'adr' : r < .82 ? 'adrx' : r < .9 ? 'amio' : r < .95 ? 'rosc' : r < .97 ? 'stop' : 'x';
      if (k === 'amio' && x.fold(log).nAmio >= 2) continue; if (k === 'vf' && log.length === 1 && R() < .3) k = 'vf3';
      log.push(k === 'x' ? {k, t, x:R() < .3 ? 'Lignocaine given' : 'IV line in'} : {k, t}); if (k === 'rosc' || k === 'stop') on = false;
    }
    if (!on) continue; n++; seen.add(log.map(e => e.k + (e.q || '') + (e.v || '') + e.t).join());
    const now = t + 1000 * Math.floor(R() * 400), s = x.fold(log), d = x.now(s, now), w = second(log, now), f = [], am = !!(d.am && d.am.due), words = [d.adr.t, d.adr.say, d.adr.tray, d.am && d.am.t, d.am && d.am.say, d.rh && d.rh.say, ...s.rows.map(r => r.x + r.soon)].join(' ');
    if (!!d.adr.due !== w.adr) f.push(`adrenaline ${w.adr ? 'is due and not yellow' : 'is yellow and not due'}: "${d.adr.t}"`); if (am !== w.amio) f.push(`amiodarone ${w.amio ? 'is due and not yellow' : 'is yellow and not due'}`); if (s.nAmio !== w.given) f.push('the count of amiodarone'); if (s.cyc !== w.looked) f.push(`the two minutes run from ${Math.round((s.cyc - T) / 1000)} and the last look was at ${Math.round((w.looked - T) / 1000)}`);
    if (/undefined|NaN|null|-\d+:/.test(words)) f.push('a text: ' + /.{0,30}(undefined|NaN|null|-\d+:).{0,10}/.exec(words)[0]); if (d.adr.due && !d.adr.id) f.push('adrenaline due with no call');
    if (f.length) bad.push(f.join(', ') + ' in ' + log.map(e => e.k + (e.q ? e.q + e.v : '') + '@' + Math.round((e.t - T) / 1000)).join(' ') + ', at ' + Math.round((now - T) / 1000));
  }
  return {n, kinds:seen.size, bad};
};

exports.calls = (tries, seed) => {
  const live = {textContent:''}, x = vm.createContext({live, setInterval:() => 1, clearInterval(){}, document:{visibilityState:'visible'}}), {R, pick} = dice(seed), bad = []; let n = 0, calls = 0;
  vm.runInContext(`var NOW = 0; Date.now = () => NOW; const $ = () => live, $$ = () => [], TTS = null, buzz = () => {}, chime = () => {}, chimeArm = () => {}, toast = () => {}, remDraw = () => {}, wakeSync = () => {}, arrBeat = () => {}, arrPaint = () => {}, arrFace = () => {}, remFmt = () => '';
    let wakeNo = false, rems = [], remSeq = 0, curView = 'home';\n` + upTo("document.addEventListener('visibilitychange'") + `
    this.at = t => { NOW = t; }; this.reset = () => { arrLog = []; arrRang = {}; arrSeen = NOW; arrSig = ''; rems = []; arrAsk = null; }; this.add = (k, o) => arrAdd(k, (o || {}).x, o); this.both = () => arrFold().nAmio > 1;
    this.undo = () => { if (arrLog.length < 2) return; arrBack(); arrSeen = NOW; arrSync(); };
    this.tick = () => { live.textContent = ''; arrTick(); const s = arrFold(), d = arrNow(s, NOW); return {say:live.textContent, on:s.on, adr:!!d.adr.due, am:!!(d.am && d.am.due), quiet:NOW - arrSeen >= ARR.quiet * 1000, asking:s.first && !s.again && s.early > 0 && !s.pre.ad, rh:NOW - s.cyc, lost:s.lost && s.adr > 0 && !s.first, tray:rems.map(r => r.arr + (r.due ? '!' : '')).join(' ')}; };`, x);
  for (let i = 0; i < tries; i++){
    const late = R() < .3, end = 400 + Math.floor(R() * 1500), L = [late ? 'start(late)' : 'start'], f = new Set(); let next = 5 + Math.floor(R() * 60), was = {adr:false, am:false}, on = true;
    x.at(T); x.reset(); x.add('start', late ? {t:T - 300000, cy:T, m:5} : {t:T}); n++;
    for (let s = 0; s <= end; s++){
      let did = ''; x.at(T + s * 1000);
      if (s === next){
        const r = R();
        if (!on){ did = 'again'; x.add(did); }
        else if (late && r < .15){ const q = pick(['sh', 'ad', 'am']), v = Math.floor(R() * (q === 'am' ? 3 : 6)); did = 'pre' + q + v; x.add('pre', {q, v}); }
        else { did = r < .45 ? 'vf' : r < .53 ? 'pea' : r < .6 ? 'asys' : r < .78 ? 'adr' : r < .8 ? 'adrx' : r < .87 ? 'amio' : r < .9 ? 'rosc' : r < .92 ? 'stop' : r < .95 ? 'undo' : 'x'; if (did === 'undo') x.undo(); else if (did === 'amio' && x.both()) did = ''; else x.add(did, did === 'x' ? {x:R() < .3 ? 'Lignocaine given' : 'IV line in'} : undefined); }
        if (did) L.push(did + '@' + s); next = s + (R() < .12 ? 300 + Math.floor(R() * 1300) : R() < .5 ? 115 + Math.floor(R() * 20) : 3 + Math.floor(R() * 100));
      }
      const q = x.tick(), says = re => re.test(q.say), miss = w => f.add(`${w} at ${s}: "${q.say}"`); on = q.on; if (q.say) calls++;
      if (!q.on){ if (q.say) miss('a call with no CPR'); was = {adr:false, am:false}; continue; }
      if (q.say && q.quiet) miss('a call in the silence'); if (says(/undefined|NaN/)) miss('a text');
      if (says(/Adrenaline/) && !q.adr && !(says(/team leader decides/) && q.lost)) miss('adrenaline called and not due'); if (says(/Amiodarone/) && (!q.am || q.rh >= 120000)) miss('amiodarone called and not due, or with the rhythm late');
      if (!q.quiet){
        const looked = /^(vf|pea|asys)$/.test(did);
        if (q.adr && (!was.adr || looked) && !q.asking && !says(/Adrenaline/)) miss('adrenaline turned yellow, or was still due at a rhythm check, and was not called');
        if (q.am && (!was.am || looked) && q.rh < 120000 && !says(/Amiodarone/)) miss('amiodarone turned yellow, or a shock was given, and it was not called');
        if (q.rh > 0 && q.rh % 120000 === 0 && !says(/Rhythm check|Two minutes|minutes and no rhythm|No rhythm check/)) miss('two minutes and no call');
        if (/adr!/.test(q.tray) !== q.adr || /amio!/.test(q.tray) !== q.am) miss('the tray and the keys differ, ' + q.tray + ',');
      }
      was = q;
    }
    f.forEach(w => bad.push(w + ' in ' + L.join(' ')));
  }
  return {n, calls, bad};
};
if (require.main === module){ const [tries, seed] = [+process.argv[2] || 1000, +process.argv[3] || Date.now() % 1e6], r = exports.rules(tries * 100, seed), c = exports.calls(tries, seed); console.log(`seed ${seed}: ${r.n} arrests by the rules (${r.kinds} different), ${r.bad.length} wrong; ${c.n} second by second, ${c.calls} calls, ${c.bad.length} wrong`); [...r.bad.slice(0, 5), ...c.bad.slice(0, 5)].forEach(b => console.log(' ', b)); }

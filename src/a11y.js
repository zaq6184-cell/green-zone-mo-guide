#!/usr/bin/env node
/* Accessibility check (23 Nov 2026, Krishna's "Build 1 to 5", 3): axe-core's WCAG 2.2 A and AA rules on the guide's main views,
   at phone size (390 x 844) by day and by night, after each view has been opened as a person would. It starts its own
   serve.js and finds axe-core in C:\Users\user\tools\axe (npm install axe-core@4.10.3 there; not a dependency of the guide).
   Prints each rule broken, how many elements, and where; "no violations" when there are none. The parts axe cannot judge
   (text over a picture or a moving tile, for example) are counted as "to check by eye", not as passes.
   Usage: node a11y.js [port, default 8799] [--all to list every element] */
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const { chromium } = require('playwright');
const AXE = path.join('C:\\Users\\user\\tools\\axe\\node_modules\\axe-core\\axe.min.js');
if (!fs.existsSync(AXE)) { console.log('axe-core is missing: run "npm install axe-core@4.10.3" in C:\\Users\\user\\tools\\axe'); process.exit(1); }
const port = Number(process.argv.find(a => /^\d+$/.test(a))) || 8799, ALL = process.argv.includes('--all');
const VIEWS = [
  ['home'], ['pathways'], ['renal-colic'], ['renal-colic', 'answer'], ['rules'], ['gz-rules--ivab'], ['tools'], ['calc'], ['calc-news2'], ['calc-dfluid'],
  ['numbers'], ['links'], ['pharmacy'], ['dilution'], ['antibiotics'], ['antidotes'], ['abbreviations'], ['guidelines'], ['dengue-cpg'], ['dengue-cpg', 'tabs'],
  ['xray-guide--ank'], ['abdo-handbook'], ['code-blue'], ['journey'], ['tour'], ['quiz'], ['new'], ['about'], ['install'], ['share'], ['intro'],
  ['pt-dengue-cpg'], ['search', 'palette'], ['home', 'settings'], ['home', 'menu'], ['renal-colic', 'advms'], ['journey-2'], ['pt-renal-colic-ms'],
  /* 25 Nov 2026: the Now tile opened, a calculator's result bar, the abbreviation list's examples and About, grouped search */
  ['home', 'now'], ['calc-news2', 'filled'], ['abbreviations', 'about'], ['search', 'grouped'],
  /* 26 Nov 2026: the current alerts card opened in full, the Nipah step with the national lines, an outcome with NAG links */
  ['home', 'alerts'], ['infection-alerts--nipah'], ['cellulitis--opd'],
  /* 26 Nov 2026, part 3: the four topics from open teaching sites, the three procedure scenes, the burns figure and the two calculators */
  ['wounds'], ['eye-red'], ['nosebleed-ent'], ['red-flags'], ['wounds--db'], ['eye-red--chem'], ['xray-guide--kn'], ['xray-guide--wr'], ['calc-ottawa'], ['nosebleed-ent--nbfa'], ['eye-red--aac'], ['calc-burns'], ['calc-lamax'], ['calc-tetanus'], ['where'], ['calc-tca'], ['gz-rules--ivtent'], ['gz-rules--tentok'], ['gz-rules--ivcca'],
  /* 22 Dec 2026: the eight teaching entries and the new 3D figures */
  /* 27 Dec 2026: PEWS+ filled in, the triage level, the children's scores, an open calculator group, the library's Children group, a reading and a weight in the search, an open question */
  ['calc-poral'], ['calc-poral', 'med'], ['paeds-oral'], ['paeds-oral--azith'], ['calc-pna', 'na'], ['calc-psed'], ['calc-pfinf', 'finf'], ['calc-bms'], ['calc-pcamg'], ['calc-pcage'], ['paeds-scores--seddo'], ['calc-pews', 'pews'], ['calc-mtsv', 'mts'], ['calc-pfit'], ['calc-pdehy'], ['calc-croup'], ['calc-pas'], ['calc', 'group'], ['children--pews'], ['mts-2022'], ['mts-2022--adult'], ['paeds-scores'], ['paeds-scores--pas'], ['pathways', 'kids'], ['search', 'reading'], ['search', 'weight'], ['search', 'nonum'], ['new', 'question'],
  /* and the review's: vital signs typed once, the notes beside a question, a step and an outcome, another patient, a drug by its use, a set of vital signs and a topic with no page in the search */
  ['calc-obs', 'obs'], ['stroke-tia--lys'], ['svt--vera'], ['stroke-tia--cva'], ['vte-cpg--nbig'], ['snakebite-moh--mpv'], ['calc-snakeav', 'snake'], ['calc-croup', 'held'], ['search', 'use'], ['search', 'signs'], ['search', 'nopage'],
  /* and part 5: a drip and an emergency worked out, a child's drip, the arrest clock before, during (three shocks, a question standing, hypothermia
     ticked, the line that says it may be silent), after a late start, with its answers folded and with the pulse back, the patient's note, a drip in the search */
  ['calc-drip-norad', 'drip'], ['calc-resus-rsi', 'resus'], ['calc-resus-tox', 'resus'], ['calc-pino', 'pino'], ['arrest'], ['arrest', 'running'], ['arrest', 'late'], ['arrest', 'answered'], ['arrest', 'pulse'], ['calc-news2', 'note'], ['search', 'dripq'],
  /* the four topics of 28 Dec 2026: a question, a step, an outcome and a tab of each kind */
  ['heat-illness'], ['heat-illness--cool'], ['scabies'], ['scabies--treat'], ['hfmd'], ['hfmd--notify'], ['bells-palsy'], ['bells-palsy--ster'], ['bells-palsy--home'], ['bells-palsy', 'tabs'], ['tools'],
  /* 29 Dec 2026: a drug on the ED pharmacy list opened on its dose, and See it done on a step, a question and two outcomes, one with pictures */
  /* the dislocations: the menu, a joint's types, a reduction with its steps, a checklist, an outcome, and the shoulder's */
  ['psa'], ['psa--fit'], ['psa--drug'], ['psa--ket'], ['psa--mid'], ['psa--lev'], ['psa--dur'], ['psa--bla'], ['calc-psa'], ['dislocations--jawm'], ['dislocations--jaw10'],
  ['dislocations'], ['dislocations--elb'], ['dislocations--elbm1'], ['dislocations--hipm1'], ['dislocations--mcpq'], ['dislocations--knea'], ['dislocations--jaw'], ['dislocations--jaw6'], ['dislocations--psa'], ['dislocations--pulq'], ['dislocations--ankq'], ['shoulder-dislocation--techq'], ['shoulder-dislocation--mfares'],
  ['pharmacy', 'dose'], ['red-flags--dzbppv'], ['svt--vagal'], ['shoulder-dislocation--tsed'], ['abscess--us'], ['nosebleed-ent--efb'],
  ['electrolytes'], ['urticaria'], ['early-pregnancy'], ['uti'], ['needlestick'], ['zoster'], ['shoulder-dislocation'], ['abscess'], ['xray-guide--hp3'], ['xray-guide--ell'], ['xray-guide--sh2'], ['xray-guide--hd3']
];
/* Day and night, each in two halves, at the same time in one browser (one-browser.js) and on ports of their own (27 Dec 2026), then one report */
const THEME = process.env.THEME, HALF = process.env.HALF;
function report(pages, found, eye, lost){
  console.log(`${pages} views checked (${VIEWS.length} by day and by night)`);
  if (lost.length) console.log('NOT CHECKED, the page could not be brought to its state: ' + lost.join('; '));
  if (!found.size && !lost.length) console.log('no violations');
  for (const [k, f] of found) {
    console.log(`\n${k} (${f.impact}): ${f.help} - ${f.at.size} element(s)`);
    [...f.at].slice(0, ALL ? 999 : 6).forEach(([n, w]) => console.log('   ', n.slice(0, 220), ' [' + [...new Set(w)].slice(0, 4).join(', ') + (w.length > 4 ? ' ...' : '') + ']'));
  }
  console.log('\nto check by eye (axe could not decide):', [...eye].map(([k, n]) => k + ' ' + n).join(', ') || 'none');
}
if (!THEME) {
  const {oneBrowser} = require('./one-browser.js');
  oneBrowser('chromium').then(srv => Promise.all([['light', 0], ['dark', 0], ['light', 1], ['dark', 1]].map(([t, h], i) => new Promise(res => { let o = ''; const c = spawn(process.execPath, [__filename, String(port + i)], {env:{...process.env, THEME:t, HALF:String(h), WS:srv.wsEndpoint()}}); c.stdout.on('data', d => { o += d; }); c.stderr.on('data', d => { o += d; }); c.on('close', () => res(o)); }))).then(async outs => { await srv.close().catch(() => {});
    const found = new Map(), eye = new Map(), lost = []; let pages = 0, bad = false;
    for (const o of outs) { const m = /^@@(.*)$/m.exec(o); if (!m) { console.log('a pass did not finish:\n' + o.slice(-600)); bad = true; continue; }
      const r = JSON.parse(m[1]); pages += r.pages; for (const [k, f] of r.found) { if (!found.has(k)) found.set(k, {help:f.help, impact:f.impact, at:new Map()}); f.at.forEach(([n, w]) => found.get(k).at.set(n, (found.get(k).at.get(n) || []).concat(w))); } r.eye.forEach(([k, n]) => eye.set(k, (eye.get(k) || 0) + n)); lost.push(...r.lost); }
    if (!bad) report(pages, found, eye, lost); process.exit(bad || lost.length ? 1 : 0);
  })).catch(e => { console.error(e); process.exit(1); });
  return;
}
const srv = spawn(process.execPath, [path.join(__dirname, 'serve.js')], {env:{...process.env, PORT:String(port)}, stdio:'ignore'});
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await wait(1200);
  const b = await require('./one-browser.js').browser('chromium'), axe = fs.readFileSync(AXE, 'utf8');
  const found = new Map(), eye = new Map(), lost = []; let pages = 0;
  for (const theme of [THEME]) {
    const ctx = await b.newContext({viewport:{width:390, height:844}, deviceScaleFactor:2, isMobile:true, hasTouch:true, colorScheme:theme, reducedMotion:'reduce', serviceWorkers:'block'});
    const p = await ctx.newPage();
    const ONLY = process.env.ONLY; /* ONLY=calc-pews,new checks those alone */
    for (const [h, act] of VIEWS.filter((v, i) => (!ONLY || ONLY.split(',').includes(v[0])) && (!HALF || i % 2 === +HALF))) {
      /* what the last page left open is closed first (27 Dec 2026: Settings stayed over the menu button, so the menu was never opened, silently) */
      for (let k = 0; k < 2; k++) await p.keyboard.press('Escape').catch(() => {});
      const T = [Date.now()], missed = e => { lost.push(theme[0] + ':' + h + '/' + act + ' (' + e.message.split('\n')[0].slice(0, 80) + ')'); }; await p.goto(`http://127.0.0.1:${port}/#${h}`); T.push(Date.now()); await p.waitForFunction(() => typeof MORE !== 'undefined' && MORE && typeof curView !== 'undefined' && curView, null, {timeout:20000}); await p.waitForTimeout(400);
      if (act === 'answer') await p.click('#v-run .opts button, #v-run button.opt', {timeout:4000}).catch(missed);
      if (act === 'tabs') await p.click('#ptab [role="tab"]:nth-child(2)', {timeout:4000}).catch(missed);
      if (act === 'palette') { await p.fill('#gq', 'dengue'); await p.waitForTimeout(400); }
      if (act === 'settings') await p.evaluate(() => openSettings());
      if (act === 'menu') await p.click('#menubtn', {timeout:4000}).catch(missed);
      if (act === 'now') await p.evaluate(() => { const d = document.querySelector('.nowsum'); if (d) d.open = true; });
      if (act === 'filled'){ await p.evaluate(() => { [['rr', '28'], ['sp', '90'], ['sbp', '88'], ['pr', '135'], ['tp', '39.5']].forEach(([k, v]) => { const i = document.querySelector('#cf-' + k); if (i){ i.value = v; i.dispatchEvent(new Event('input', {bubbles:true})); } }); scrollTo(0, 0); }); await p.waitForTimeout(400); }
      if (act === 'about') await p.evaluate(() => { const d = document.querySelector('.kb-about'); if (d) d.open = true; });
      if (act === 'alerts') await p.evaluate(() => { renderAlerts('2026-11-26'); const m = document.querySelector('#alerts .al-more'); if (m) m.click(); });
      if (act === 'grouped') { await p.fill('#gq', 'ceftriaxone'); await p.waitForTimeout(500); }
      const typed = q => p.evaluate(q => { openPal(); document.querySelector('#gq').value = q; renderPal(); }, q);
      if (act === 'reading') { await typed('hr 180'); await p.waitForTimeout(400); }
      if (act === 'weight') { await typed('panadol 12kg'); await p.waitForTimeout(400); }
      if (act === 'nonum') { await typed('lab extension'); await p.waitForTimeout(400); }
      if (act === 'use') { await typed('vf'); await p.waitForTimeout(400); }
      if (act === 'signs') { await typed('bp 88/54 hr 122 rr 24 spo2 94'); await p.waitForTimeout(400); }
      if (act === 'nopage') { await typed('malaria'); await p.waitForTimeout(400); }
      if (act === 'dose') { await p.fill('#rxq', 'metformin'); await p.waitForTimeout(500); await p.evaluate(() => { const o = [...document.querySelectorAll('#v-pharmacy .phx.rx .phx-o')].find(x => x.offsetParent); if (o.getAttribute('aria-expanded') !== 'true') o.click(); document.querySelector('#v-pharmacy .rxd').scrollIntoView(); }); await p.waitForTimeout(400); }
      if (act === 'dripq') { await typed('noradrenaline drip'); await p.waitForTimeout(400); }
      if (act === 'drip') { await p.evaluate(() => { cPut('drip', 'iw', '60'); cPut('drip', 'dose', '0.1'); renderCalc(); }); await p.waitForTimeout(300); }
      if (act === 'resus') { await p.evaluate(() => { cPut('resus', 'wt', '70'); renderCalc(); }); await p.waitForTimeout(300); }
      if (act === 'pino') { await p.evaluate(() => { cPut('pino', 'ik', 'adr'); cPut('pino', 'wt', '12'); cPut('pino', 'idose', '0.2'); renderCalc(); }); await p.waitForTimeout(300); }
      const ARREST = {running:[['start', 400], ['vf', 380], ['vf', 260], ['adr', 200], ['vf', 30], ['amio', 6]], late:[['start', 30, {m:5}]], answered:[['start', 60, {m:5}], ['pre', 50, {q:'sh', v:3}], ['pre', 45, {q:'ad', v:0}], ['pre', 40, {q:'am', v:0}], ['vf', 30]], pulse:[['start', 400], ['vf', 380], ['rosc', 20]]}[act];
      if (ARREST) { await p.evaluate(([log, act]) => { const n = Date.now(); arrLog = log.map(([k, a, x]) => ({k, x:'', t:n - a * 1000 - (x && x.m ? x.m * 60000 : 0), ...(x && x.m ? {cy:n - a * 1000} : {}), ...x})); arrSeen = n; arrCause = new Set(act === 'running' ? ['Hypothermia', 'Toxins'] : []); if (act === 'running'){ prefs.chime = 'off'; arrAsk = {k:'amio', t:n + 1e6, x:arrSame('amio', arrFold(), n)}; } arrSync(); arrPaint(); }, [ARREST, act]); await p.waitForTimeout(400); }
      if (act === 'note') { await p.evaluate(() => { ptAdd({h:'#calc-news2', l:'NEWS2', x:'NEWS2 is 5: urgent review'}); ptOpen(); }); await p.waitForTimeout(400); }
      if (act === 'group') await p.click('#cxlist [data-csec="kids"]', {timeout:4000}).catch(missed);
      if (act === 'kids') await p.evaluate(() => { const x = [...document.querySelectorAll('#libcats button')].find(b => /Children/.test(b.textContent)); if (x) x.click(); });
      if (act === 'question') await p.evaluate(() => { const d = document.querySelector('.confirm .nw'); if (d) { d.open = true; d.scrollIntoView(); } });
      const fill = v => p.evaluate(v => v.forEach(([k, x]) => { const b = document.querySelector(`#calcbox button[data-k="${k}"][data-sv="${x}"]`); if (b) b.click(); else { const i = document.querySelector('#cf-' + k); if (i) { i.value = x; i.dispatchEvent(new Event('input', {bubbles:true})); } } }), v);
      if (act === 'pews') { await fill([['pb', '2'], ['prr', '45'], ['phr', '160'], ['psb', '100'], ['psp', '92'], ['pre', 'mild'], ['po2', 'none'], ['pcr', '>2 sec'], ['pav', 'V']]); await p.waitForTimeout(300); }
      if (act === 'med') { await p.evaluate(() => { document.querySelector('.med-g [data-pv="cloxa"]').click(); const w = document.querySelector('#cf-wt'); w.value = '18'; w.dispatchEvent(new Event('input', {bubbles:true})); }); await p.waitForTimeout(300); }
      if (act === 'na') { await p.evaluate(() => { for (const [k, v] of [['wt', 12], ['na', 118]]){ const e = document.querySelector('#cf-' + k); e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); } document.querySelector('[data-k="ns"][data-sv="y"]').click(); }); await p.waitForTimeout(300); }
      if (act === 'finf') { await p.evaluate(() => { for (const [k, v] of [['fd', 25], ['ft', 38.2], ['fa', 3.1], ['fp', .2], ['fc', 4]]){ const e = document.querySelector('#cf-' + k); e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); } document.querySelector('[data-k="fi"][data-sv="n"]').click(); document.querySelector('[data-k="fu"][data-sv="n"]').click(); }); await p.waitForTimeout(300); }
      if (act === 'obs') { await fill([['osb', '88'], ['odb', '54'], ['ohr', '122'], ['orr', '24'], ['osp', '94'], ['otp', '38.4'], ['oo2', 'n'], ['ocn', 'A']]); await p.waitForTimeout(300); }
      if (act === 'snake') { await fill([['grp', 'pv']]); await p.waitForTimeout(150); await fill([['sp', 'mpv']]); await p.waitForTimeout(300); }
      if (act === 'held') { await fill([['wt', '12']]); await p.evaluate(() => { Object.values(HELD).forEach(h => { h.t -= 12 * 60000; }); nowTick(); }); await p.waitForTimeout(200); }
      if (act === 'mts') { await fill([['mhr', '121'], ['mrr', '24'], ['msp', '91'], ['mtp', '39']]); await p.waitForTimeout(300); }
      if (act === 'advms'){ await p.evaluate(() => selectTab('advice')); await p.click('#tp-advice [data-advlang="ms"]', {timeout:4000}).catch(missed); }
      await p.waitForTimeout(300);
      if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({content:axe});
      const r = await p.evaluate(async () => {
        /* the page on show only: the pages not shown are hidden, so axe judges nothing in them, but walking them took most of the time */
        const res = await axe.run({include:[['html']], exclude:[['.view[hidden]']]}, {runOnly:{type:'tag', values:['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']}, resultTypes:['violations', 'incomplete']});
        const pick = l => l.map(v => ({id:v.id, impact:v.impact, help:v.help, nodes:v.nodes.filter(n => !n.target.join(' ').match(/^(\.view\[hidden\]|\[hidden\])/)).map(n => n.target.join(' ') + (n.failureSummary ? ' :: ' + n.failureSummary.split('\n').slice(1, 2).join(' ').trim() : ''))})).filter(v => v.nodes.length);
        return {v:pick(res.violations), i:pick(res.incomplete)};
      });
      pages++; T.push(Date.now()); if (process.env.TIMES) console.error(`${theme} ${h}/${act || ''} goto ${T[1] - T[0]} rest ${T[2] - T[1]}`);
      for (const v of r.v) { const k = v.id; if (!found.has(k)) found.set(k, {help:v.help, impact:v.impact, at:new Map()}); v.nodes.forEach(n => found.get(k).at.set(n, (found.get(k).at.get(n) || []).concat(theme[0] + ':' + h + (act ? '/' + act : '')))); }
      for (const v of r.i) eye.set(v.id, (eye.get(v.id) || 0) + v.nodes.length);
    }
    await ctx.close();
  }
  console.log('@@' + JSON.stringify({pages, found:[...found].map(([k, f]) => [k, {...f, at:[...f.at]}]), eye:[...eye], lost}));
  await b.close(); srv.kill(); process.exit(0);
})().catch(e => { console.log(e.message); srv.kill(); process.exit(1); });

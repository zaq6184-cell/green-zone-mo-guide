#!/usr/bin/env node
/* The guide's weekly source watch (6 Dec 2026, at Krishna's "Self-updating content"). Runs on this PC only, from the scheduled
   task green-zone-alert-check, or by hand: node watch.js. It changes nothing in the guide and publishes nothing (rule 1): it
   writes a report, sources/watch/report-<date>.md (git-ignored), and prints one line for the push notification.

   It checks:
   1. Current alerts: any alert within 7 days of its date, or past it (parts/alerts.json).
   2. Dengue: whether JKN Selangor has published a newer weekly report than the alert's. If so it downloads it to
      sources/watch/, reads page 1 with pdftotext and drafts the new week's figures and line (the draft is for Krishna's
      session to check against the PDF and apply; nothing is applied here).
   3. New national CPGs: the Academy of Medicine's CPG list, against the titles seen last time (sources/watch/cpg-list.json).
   4. Outside links in the built page: any that no longer exists (a missing page or a name that does not resolve). A site that
      refuses scripted requests (401, 403, 429) is listed as not checkable, never worked around.
   5. The public web app: whether it still serves the last commit's page (a stalled deploy shows here).
   A new CPG title that shares its subject with one already in the guide is marked as a possible new edition.
   Plain requests only: no browser user agent, nothing that gets around a refusal. */
const fs = require('fs');
const path = require('path');
const {execFileSync} = require('child_process');
const AL = require('./alerts.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'sources', 'watch');
fs.mkdirSync(OUT, {recursive:true});
const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10); /* Malaysia */
const report = [`# Source watch, ${today}`, ''];
const summary = [];
const NO_LINKS = process.argv.includes('--no-links');

async function get(url, opts = {}){
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), opts.timeout || 30000);
  try { const r = await fetch(url, {redirect:'follow', signal:ctl.signal, method:opts.method || 'GET'}); return {status:r.status, url:r.url, buf:opts.body ? Buffer.from(await r.arrayBuffer()) : null, text:opts.text ? await r.text() : null}; }
  catch(e){ return {status:0, err:(e.cause && e.cause.code) || e.name}; }
  finally { clearTimeout(tm); }
}

/* 1. The alerts and their dates */
function alerts(){ return AL.load().lines; }
/* The CPGs already in the guide: each entry with grp 'cpg' and its source line */
function guideCpgs(){
  const out = [];
  for (const f of fs.readdirSync(path.join(__dirname, 'parts')).filter(f => /^data\d*\.js$/.test(f))){
    const src = fs.readFileSync(path.join(__dirname, 'parts', f), 'utf8');
    for (const m of src.matchAll(/P\['([a-z0-9-]+)'\]\s*=\s*\{[\s\S]{0,1500}?\bsrc:\s*'([^']+)'/g)) if (/-cpg$/.test(m[1])) out.push({id:m[1], src:m[2]});
  }
  return out;
}
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

(async () => {
  const A = alerts();
  report.push('## 1. Current alerts', '');
  for (const a of A){
    const d = days(today, a.until), st = d < 0 ? `ended ${-d} days ago` : d <= 7 ? `ends in ${d} days` : `in date until ${a.until}`;
    report.push(`- ${a.s} (${a.k}): ${st}. Source: ${a.href}`);
    if (d <= 7) summary.push(`${a.s} alert ${d < 0 ? 'has ended' : 'ends ' + a.until}`);
  }

  /* The public holidays the follow-up date leaves out (HOLS): the next year's list is needed before the last one runs out */
  const hs = (fs.readFileSync(path.join(__dirname, 'parts', 'engine.js'), 'utf8').match(/const HOL_SPAN = \['[\d-]+', '([\d-]+)'\]/) || [])[1], hd = hs ? days(today, hs) : -1;
  report.push(`- Public holidays (HOLS, the follow-up date): the list runs to ${hs || 'unknown'}. Official lists: https://www.kabinet.gov.my/hari-kelepasan-am/ (Hari Raya and Deepavali dates can change)`);
  if (hd <= 60) summary.push(`public holiday list ends ${hs || 'unknown'}: add the next year`);

  /* 2. Dengue: the next weeks' JKN Selangor reports */
  report.push('', '## 2. Dengue, Selangor', '');
  const dg = A.find(a => a.k === 'dengue'), m = dg && dg.href.match(/ME(\d+)_(?:20)?(\d\d)\.pdf$/);
  if (m){
    const yy = +m[2]; let week = +m[1], found = null; const all = [];
    /* JKN names a report ME48_26.pdf or ME48_2026.pdf (ME47 was renamed from the first to the second by 6 Dec 2026): both are
       tried. Its own list of reports (the home page) refuses plain requests (403, 7 Dec 2026), so it is not read. */
    for (let i = 1; i <= 3; i++){
      let w = week + i, y = yy; if (w > 52){ w -= 52; y += 1; }
      const base = dg.href.replace(/ME\d+_\d+\.pdf$/, '').replace(/\/20\d\d\/denggi\/$/, `/20${y}/denggi/`);
      let hit = null, refused = null;
      for (const name of [`ME${w}_${y}.pdf`, `ME${w}_20${y}.pdf`]){
        const url = base + name, r = await get(url, {body:true});
        if (r.status === 200 && r.buf && r.buf.slice(0, 4).toString() === '%PDF'){ hit = {w, y, url, buf:r.buf}; break; }
        if (r.status === 401 || r.status === 403 || r.status === 429) refused = `- ${url}: refused (${r.status}), not checkable.`;
      }
      if (hit){ found = hit; all.push(hit); } else { if (refused) report.push(refused); break; }
    }
    if (!found) report.push(`- No newer report than ME${week}/${yy} yet.`);
    else {
      const file = path.join(OUT, `ME${found.w}_${found.y}.pdf`); fs.writeFileSync(file, found.buf);
      let t = '';
      try { t = execFileSync('pdftotext', ['-f', '1', '-l', '1', file, '-'], {encoding:'utf8'}).replace(/\s+/g, ' '); } catch(e){ report.push('- pdftotext is not available: read the PDF by hand.'); }
      const g = re => { const x = t.match(re); return x ? x[1] : null; };
      const wk = g(/sebanyak ([\d,]+) kes demam denggi telah dilaporkan di Negeri Selangor/), cum = g(/sehingga ME\d+\/\d+, ([\d,]+) kes/), pct = g(/peningkatan sebanyak ([\d.]+)% \([\d,]+ kes\) berbanding tempoh yang sama/), deaths = g(/Sebanyak [a-z ]+\((\d+)\) kes kematian/i), dates = g(/\(Tarikh ([\d.]+ - [\d.]+)\)/);
      report.push(`- New: ME${found.w}/20${found.y} (${dates || 'dates not read'}), saved to sources/watch/${path.basename(file)}.`,
        `- Read from page 1 (check every number against the PDF before applying): week ${wk}; weeks 1 to ${found.w} ${cum}; ${pct}% more than 2025; ${deaths} deaths.`);
      /* the new line, checked (alerts.js dengue): a draft for his word, never applied here */
      let line = dg, bad = [];
      for (const h of all){
        const pdf = path.join(OUT, `ME${h.w}_${h.y}.pdf`); if (h !== found) fs.writeFileSync(pdf, h.buf);
        let p1 = ''; try { p1 = execFileSync('pdftotext', ['-f', '1', '-l', '1', pdf, '-'], {encoding:'utf8'}); } catch(e){}
        const x = AL.dengue(line, p1, h.url, today); if (x.bad.length){ bad = x.bad.map(b => `ME${h.w}: ${b}`); break; } line = x.line;
      }
      const now = AL.load(), draft = path.join(OUT, 'alerts-draft.json');
      if (!bad.length){
        const next = {at: today > now.at.slice(0, 10) ? today : now.at.slice(0, 10) + '.' + (+(now.at.split('.')[1] || 0) + 1), lines: now.lines.map(l => l.k === 'dengue' ? JSON.parse(JSON.stringify(line)) : l)};
        bad = AL.faults(next); if (!bad.length) fs.writeFileSync(draft, JSON.stringify(next, null, 1) + '\n');
      }
      report.push(...(bad.length ? ['- No draft: ' + bad.join('; ') + '. Read the PDF by hand.'] : [`- Draft: sources/watch/alerts-draft.json, every figure checked against the report's table, its own sums and the week before. The new line: "${line.t}"`,
        '- To publish it, at Krishna\'s word: `node alerts.js --use ../sources/watch/alerts-draft.json` in src/, then commit src/parts/alerts.json and app/data/alerts.json and push. No build is needed.']));
      summary.push(`Selangor dengue week ${found.w} is out (${wk || '?'} cases)${bad.length ? ', read it by hand' : ', draft ready'}`);
    }
  }

  /* 3. New national CPGs on the Academy of Medicine's list */
  report.push('', '## 3. National CPGs (Academy of Medicine list)', '');
  const L = await get('https://www.acadmed.org.my/index.cfm?&menuid=67', {text:true});
  if (L.status !== 200 || !L.text) report.push(`- The list could not be read (${L.status || L.err}): not checkable today.`);
  else {
    const titles = [...new Set([...L.text.matchAll(/>\s*((?:Management|Prevention|Diagnosis|Treatment|Early Management|Antibiotic|Dental|Orthodontic)[^<]{8,200}?)\s*</g)].map(x => x[1].replace(/\s+/g, ' ').trim()))];
    const seenF = path.join(OUT, 'cpg-list.json'), seen = fs.existsSync(seenF) ? JSON.parse(fs.readFileSync(seenF, 'utf8')) : null;
    if (!seen){ report.push(`- First run: ${titles.length} titles noted; new ones are reported from the next run.`); }
    else {
      const fresh = titles.filter(x => !seen.includes(x));
      /* a new title that shares its subject with a CPG already in the guide may be its new edition (7 Dec 2026) */
      const mine = guideCpgs(), STOP = /^(management|of|the|in|and|for|clinical|practice|guidelines?|edition|adults?|children|first|second|third|fourth|fifth|sixth|\d+(st|nd|rd|th)?|early|diagnosis|treatment|prevention|patients?|with|a|on|to|cpg|summarised|quoted|ed)$/;
      const EXP = {acs:'acute coronary syndrome', vte:'venous thromboembolism', copd:'chronic obstructive pulmonary disease', ckd:'chronic kidney disease'};
      const words = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\b(acs|vte|copd|ckd)\b/g, m => EXP[m]).split(/\s+/).filter(w => w.length > 2 && !STOP.test(w));
      const ed = x => { const w = new Set(words(x)); const m = mine.find(c => { const cw = words(c.src); return cw.length && cw.filter(v => w.has(v)).length >= Math.min(2, cw.length); }); return m ? ` (may be a new edition of the guide's ${m.id}, ${m.src})` : ''; };
      report.push(fresh.length ? fresh.map(x => `- New on the list: ${x}${ed(x)}`).join('\n') : '- Nothing new on the list.');
      if (fresh.length) summary.push(`${fresh.length} new CPG title(s) on the Academy list` + (fresh.some(ed) ? ', one may update a CPG in the guide' : ''));
    }
    if (titles.length) fs.writeFileSync(seenF, JSON.stringify(titles, null, 1));
  }

  /* 4. Outside links in the built page. Brackets are kept inside an address (the old MOH paths had "(KKM)");
     a closing bracket or full stop at the end is dropped only when it does not close one inside (22 Dec 2026). */
  const trimUrl = u => { u = u.replace(/[.,]+$/, ''); while (u.endsWith(')') && (u.split('(').length < u.split(')').length)) u = u.slice(0, -1).replace(/[.,]+$/, ''); return u; };
  report.push('', '## 4. Outside links', '');
  if (NO_LINKS) report.push('- Skipped (--no-links).');
  else {
    const page = fs.readFileSync(path.join(ROOT, 'green-zone-pathways.html'), 'utf8');
    const urls = [...new Set((page.match(/https:\/\/[A-Za-z0-9./?=_%:&#~+()-]+/g) || []).map(trimUrl))]
      .filter(u => !/fonts\.(googleapis|gstatic)|cdn\.jsdelivr|huggingface|claude\.ai|w3\.org/.test(u) && !/\/(file\/d|forms\/d\/e|calc)\/?$/.test(u));
    const dead = [], refused = []; let i = 0;
    /* a YouTube address that is gone still opens a page: the films of See it done are asked for by title (moves.js, 29 Dec 2026) */
    const {look, ytId} = require('./moves.js');
    await Promise.all(Array.from({length:6}, async () => { while (i < urls.length){ const u = urls[i++]; const r = ytId(u) ? await look(u).then(x => ({status:x.gone ? 404 : x.ok ? 200 : 403})) : await get(u); if (r.status === 404 || r.status === 410 || r.err === 'ENOTFOUND') dead.push(`${u} (${r.status || r.err})`); else if ([401, 403, 429].includes(r.status)) refused.push(u); } }));
    report.push(`- ${urls.length} checked: ${dead.length} gone, ${refused.length} refuse scripted requests (not checkable).`);
    dead.forEach(d => report.push(`  - Gone: ${d}`));
    if (dead.length) summary.push(`${dead.length} outside link(s) gone`);
  }

  /* 5. The public web app still serves the last pushed build (7 Dec 2026): a stalled Pages deploy (as on 10 Nov 2026) shows here */
  report.push('', '## 5. The public web app', '');
  try {
    const crypto = require('crypto'), h = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 12);
    const head = execFileSync('git', ['show', 'HEAD:app/index.html'], {cwd:ROOT, maxBuffer:1 << 28});
    const live = await get('https://zaq6184-cell.github.io/green-zone-mo-guide/index.html?w=' + Date.now(), {body:true});
    if (live.status !== 200) { report.push(`- It could not be read (${live.status || live.err}).`); summary.push('the web app could not be read'); }
    else if (h(live.buf) === h(head)) report.push(`- It serves the last commit's page (${h(head)}).`);
    else { report.push(`- It serves a page (${h(live.buf)}) other than the last commit's (${h(head)}): a deploy may have stalled, or a commit is not pushed yet.`); summary.push('the web app is not on the last commit\'s page'); }
  } catch(e){ report.push('- Not checked: ' + (e.message || e)); }

  const file = path.join(OUT, `report-${today}.md`);
  fs.writeFileSync(file, report.join('\n') + '\n');
  console.log(summary.length ? 'Green Zone guide: ' + summary.join('; ') + '. Report in sources/watch.' : 'Green Zone guide: nothing needs attention this week.');
})();

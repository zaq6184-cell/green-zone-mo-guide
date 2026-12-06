#!/usr/bin/env node
/* The guide's weekly source watch (6 Dec 2026, at Krishna's "Self-updating content"). Runs on this PC only, from the scheduled
   task green-zone-alert-check, or by hand: node watch.js. It changes nothing in the guide and publishes nothing (rule 1): it
   writes a report, sources/watch/report-<date>.md (git-ignored), and prints one line for the push notification.

   It checks:
   1. Current alerts: any alert within 7 days of its date, or past it (ALERTS in parts/engine.js).
   2. Dengue: whether JKN Selangor has published a newer weekly report than the alert's. If so it downloads it to
      sources/watch/, reads page 1 with pdftotext and drafts the new week's figures and line (the draft is for Krishna's
      session to check against the PDF and apply; nothing is applied here).
   3. New national CPGs: the Academy of Medicine's CPG list, against the titles seen last time (sources/watch/cpg-list.json).
   4. Outside links in the built page: any that no longer exists (a missing page or a name that does not resolve). A site that
      refuses scripted requests (401, 403, 429) is listed as not checkable, never worked around.
   Plain requests only: no browser user agent, nothing that gets around a refusal. */
const fs = require('fs');
const path = require('path');
const {execFileSync} = require('child_process');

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
function alerts(){
  const src = fs.readFileSync(path.join(__dirname, 'parts', 'engine.js'), 'utf8');
  const block = src.slice(src.indexOf('const ALERTS = ['), src.indexOf('\n];', src.indexOf('const ALERTS = [')));
  const out = [];
  for (const m of block.matchAll(/\{k:'([a-z]+)', s:'([^']+)'[\s\S]*?href:'([^']+)', until:'(\d{4}-\d{2}-\d{2})'/g)) out.push({k:m[1], s:m[2], href:m[3], until:m[4]});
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

  /* 2. Dengue: the next weeks' JKN Selangor reports */
  report.push('', '## 2. Dengue, Selangor', '');
  const dg = A.find(a => a.k === 'dengue'), m = dg && dg.href.match(/ME(\d+)_(\d+)\.pdf$/);
  if (m){
    const yy = +m[2]; let week = +m[1], found = null;
    for (let i = 1; i <= 3; i++){
      let w = week + i, y = yy; if (w > 52){ w -= 52; y += 1; }
      const url = dg.href.replace(/ME\d+_\d+\.pdf$/, `ME${w}_${y}.pdf`).replace(/\/(20)\d\d\/denggi\//, `/20${y}/denggi/`);
      const r = await get(url, {body:true});
      if (r.status === 200 && r.buf && r.buf.slice(0, 4).toString() === '%PDF'){ found = {w, y, url, buf:r.buf}; }
      else if (r.status === 401 || r.status === 403 || r.status === 429){ report.push(`- ${url}: refused (${r.status}), not checkable.`); break; }
      else break;
    }
    if (!found) report.push(`- No newer report than ME${week}/${yy} yet.`);
    else {
      const file = path.join(OUT, `ME${found.w}_${found.y}.pdf`); fs.writeFileSync(file, found.buf);
      let t = '';
      try { t = execFileSync('pdftotext', ['-f', '1', '-l', '1', file, '-'], {encoding:'utf8'}).replace(/\s+/g, ' '); } catch(e){ report.push('- pdftotext is not available: read the PDF by hand.'); }
      const g = re => { const x = t.match(re); return x ? x[1] : null; };
      const wk = g(/sebanyak ([\d,]+) kes demam denggi telah dilaporkan di Negeri Selangor/), cum = g(/sehingga ME\d+\/\d+, ([\d,]+) kes/), pct = g(/peningkatan sebanyak ([\d.]+)% \([\d,]+ kes\) berbanding tempoh yang sama/), deaths = g(/Sebanyak [a-z ]+\((\d+)\) kes kematian/i), dates = g(/\(Tarikh ([\d.]+ - [\d.]+)\)/);
      report.push(`- New: ME${found.w}/20${found.y} (${dates || 'dates not read'}), saved to sources/watch/${path.basename(file)}.`,
        `- Read from page 1 (check every number against the PDF before applying): week ${wk}; weeks 1 to ${found.w} ${cum}; ${pct}% more than 2025; ${deaths} deaths.`,
        '- To apply in a session: add the week to the dengue alert\'s `fig.v`, update `t`, `d`, `src`, `href` and `until` (a week after the next report is due), and the test\'s week checks.');
      summary.push(`Selangor dengue week ${found.w} is out (${wk || '?'} cases)`);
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
    else { const fresh = titles.filter(x => !seen.includes(x)); report.push(fresh.length ? fresh.map(x => `- New on the list: ${x}`).join('\n') : '- Nothing new on the list.'); if (fresh.length) summary.push(`${fresh.length} new CPG title(s) on the Academy list`); }
    if (titles.length) fs.writeFileSync(seenF, JSON.stringify(titles, null, 1));
  }

  /* 4. Outside links in the built page */
  report.push('', '## 4. Outside links', '');
  if (NO_LINKS) report.push('- Skipped (--no-links).');
  else {
    const page = fs.readFileSync(path.join(ROOT, 'green-zone-pathways.html'), 'utf8');
    const urls = [...new Set((page.match(/https:\/\/[A-Za-z0-9./?=_%:&#~+-]+/g) || []).map(u => u.replace(/[.,)]+$/, '')))]
      .filter(u => !/fonts\.(googleapis|gstatic)|cdn\.jsdelivr|huggingface|claude\.ai|w3\.org/.test(u) && !/\/(file\/d|forms\/d\/e|calc)\/?$/.test(u));
    const dead = [], refused = []; let i = 0;
    await Promise.all(Array.from({length:6}, async () => { while (i < urls.length){ const u = urls[i++]; const r = await get(u); if (r.status === 404 || r.status === 410 || r.err === 'ENOTFOUND') dead.push(`${u} (${r.status || r.err})`); else if ([401, 403, 429].includes(r.status)) refused.push(u); } }));
    report.push(`- ${urls.length} checked: ${dead.length} gone, ${refused.length} refuse scripted requests (not checkable).`);
    dead.forEach(d => report.push(`  - Gone: ${d}`));
    if (dead.length) summary.push(`${dead.length} outside link(s) gone`);
  }

  const file = path.join(OUT, `report-${today}.md`);
  fs.writeFileSync(file, report.join('\n') + '\n');
  console.log(summary.length ? 'Green Zone guide: ' + summary.join('; ') + '. Report in sources/watch.' : 'Green Zone guide: nothing needs attention this week.');
})();

/* See it done (29 Dec 2026): checks every film, animation and picture page that data50.js links from a manoeuvre's step.
   node moves.js            each step exists, each link answers, and a YouTube film's own title and channel match what the card says
   node moves.js --draft    writes sources/moves/draft.txt: the research notes (a.json, b.json) beside the guide's own words, to choose from
   Plain requests only. A site that refuses a script is listed as "refused", never counted as gone. It changes nothing in the guide. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const PARTS = path.join(__dirname, 'parts'), M = path.join(__dirname, '..', 'sources', 'moves');

/* A YouTube address that is gone still opens a page, so the film is asked for by its oEmbed address: 200 with its title, 401 or 403 when it may not be embedded, 404 when gone */
const ytId = u => { const m = /^https:\/\/(?:www\.youtube\.com\/watch\?v=|youtu\.be\/|www\.youtube\.com\/shorts\/)([\w-]{11})(?:[?&].*)?$/.exec(u); return m && m[1]; };
async function look(url){
  const id = ytId(url), at = id ? 'https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id) : url;
  for (let k = 0; k < 2; k++) try {
    const r = await fetch(at, {redirect:'follow', signal:AbortSignal.timeout(20000)});
    if (id && r.ok){ const j = await r.json(); return {ok:true, st:200, title:j.title, by:j.author_name}; }
    if (r.body && r.body.cancel) r.body.cancel().catch(() => {});
    return {ok:r.ok, st:r.status, gone:r.status === 404 || r.status === 410, refused:!r.ok && r.status !== 404 && r.status !== 410};
  } catch (e){ if (k) return {ok:false, st:(e.cause && e.cause.code) || e.name, refused:true}; }
}
async function all(list, n, f){ const out = []; let i = 0; await Promise.all(Array.from({length:n}, async () => { while (i < list.length){ const k = i++; out[k] = await f(list[k]); } })); return out; }
/* a card names the channel, and may add who they are after a comma or in brackets; these say it another way */
const plain = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''), SAME = {'ResusCouncilUK':'Resuscitation Council UK', 'Dundee School of Dentistry':'University of Dundee, School of Dentistry', 'CoTCCC Committee-on-TCCC':'CoTCCC, US military', 'Matthew Sedgley - Sports Medicine Learning':'Matthew Sedgley, sports medicine'};
const sameBy = (ch, card) => { ch = ch.trim(); const a = plain(ch), c = plain(card); return SAME[ch] === card || c.startsWith(a) || a.includes(plain(card.split(/[,(]/)[0])); };
module.exports = {look, ytId, all, sameBy};
if (require.main !== module) return;

if (process.argv.includes('--draft')){
  const rows = ['a.json', 'b.json', 'c.json'].filter(f => fs.existsSync(path.join(M, f))).flatMap(f => JSON.parse(fs.readFileSync(path.join(M, f), 'utf8')).map(x => ({...x, f})));
  const by = new Map(); rows.forEach(r => { if (!by.has(r.step)) by.set(r.step, []); by.get(r.step).push(r); });
  let t = '';
  by.forEach((l, s) => { t += `\n=== ${s}\n`; l.forEach(r => { t += ` * ${r.what}${r.note ? '\n     NOTE ' + r.note : ''}\n`; (r.links || []).forEach(k => { t += `     ${k.kind} ${k.mins || '-'} | ${k.by} | ${k.title}\n       ${k.url}\n       seen: ${k.seen}${k.differs ? '\n       DIFFERS: ' + k.differs : ''}\n`; }); (r.open || []).forEach(o => { t += `     OPEN ${o.licence} | ${o.by} | ${o.w}x${o.h} | ${o.shows}\n       ${o.page}\n       ${o.file}\n`; }); }); });
  fs.writeFileSync(path.join(M, 'draft.txt'), t); console.log(`${rows.length} manoeuvres on ${by.size} steps, ${rows.reduce((a, r) => a + (r.links || []).length, 0)} links, ${rows.reduce((a, r) => a + (r.open || []).length, 0)} open pictures; ${rows.filter(r => !(r.links || []).length).length} with no link`);
  return;
}
/* data52.js adds the dislocations' films to data50.js's list, so every data file is read */
const src = fs.readdirSync(PARTS).filter(f => /^data\d*\.js$/.test(f)).sort((a, b) => (+a.slice(4, -3) || 0) - (+b.slice(4, -3) || 0)).map(f => fs.readFileSync(path.join(PARTS, f), 'utf8')).join('\n') + '\nthis.SEE = SEE;', box = {}; vm.runInNewContext(src, box);
(async () => {
  const uses = new Map(); let bad = 0;
  Object.entries(box.SEE).forEach(([step, l]) => l.forEach(([name, links]) => links.forEach(k => { if (!uses.has(k[0])) uses.set(k[0], []); uses.get(k[0]).push([step, name, k]); })));
  const urls = [...uses.keys()], res = await all(urls, 8, look);
  urls.forEach((u, i) => { const r = res[i], w = uses.get(u).map(x => x[0]).join(', ');
    if (r.gone){ bad++; console.log('GONE     ' + u + '  (' + w + ')'); }
    else if (!r.ok) console.log('refused  ' + r.st + '  ' + u + '  (' + w + ')');
    else if (r.by){ const say = uses.get(u)[0][2][1]; if (!sameBy(r.by, say)) { console.log(`channel  "${r.by}" but the card says "${say}"  ${u}`); } } });
  console.log(`${Object.keys(box.SEE).length} steps, ${urls.length} links: ${res.filter(r => r.ok).length} answered, ${res.filter(r => !r.ok && !r.gone).length} refused a script, ${bad} gone`);
  process.exitCode = bad ? 1 : 0;
})();

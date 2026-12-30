#!/usr/bin/env node
/* Build the Green Zone MO Guide.

   Joins parts/head.html with the fourteen scripts, in this order: data.js, data2.js, data3.js, data4.js, data5.js, data6.js, data7.js, data8.js, data9.js, data10.js, data11.js, data12.js, data13.js, engine.js.
   Writes into the folder above src/ (or into the folder given as the first argument):

     green-zone-pathways.html   The page that is published as the claude.ai artifact. It has no doctype,
                                html, head or body tags, because the artifact host adds them. It never gets the web
                                app's manifest, touch icon or service worker: the host's rules forbid them, and the
                                build stops if the page mentions them.
     app/index.html             The same page inside a minimal document, for the public web app (GitHub Pages) and
                                offline use. It needs the app/img, app/media, app/poster, app/clips, app/audio, app/tiles
                                and app/icons folders beside it. It also carries the tab icon (the claude.ai host sets its
                                own) and, as the installable web app, the manifest and touch icon links, the theme colour
                                and parts/pwa.js, which registers the service worker on github.io and localhost only.
     app/manifest.webmanifest   The web app manifest: start_url and scope ./ (so /green-zone-mo-guide/ on GitHub Pages),
                                standalone, --bg from head.html as the theme and background colour, the app/icons PNGs.
     app/sw.js                  parts/sw.js with this build's version, the page's id, and every file it handles with the
                                first 16 hex digits of its SHA-256, so it keeps only copies that match this build.

   The app/icons PNGs are drawn by icons.js (npm run icons), not here.
   Usage: node build.js [output folder]          (npm run build) */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const strip = require('./strip.js');

const PARTS = path.join(__dirname, 'parts');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const APP = path.join(OUT, 'app');
const SCRIPTS = ['data.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'data6.js', 'data7.js', 'data8.js', 'data9.js', 'data10.js', 'data11.js', 'data12.js', 'data13.js', 'data14.js', 'data15.js', 'data16.js', 'data17.js', 'data18.js', 'data19.js', 'data20.js', 'data21.js', 'data22.js', 'data23.js', 'data24.js', 'data25.js', 'data26.js', 'data27.js', 'data28.js', 'data29.js', 'data30.js', 'data31.js', 'data32.js', 'data33.js', 'data34.js', 'data35.js', 'data36.js', 'data37.js', 'data38.js', 'data39.js', 'data40.js', 'data41.js', 'data42.js', 'data43.js', 'data44.js', 'data45.js', 'data46.js', 'data47.js', 'data48.js', 'data49.js', 'data50.js', 'data51.js', 'data52.js', 'data53.js', 'clock.js', 'engine.js'];
const stop = msg => { console.error(msg); process.exit(1); };

/* LF line endings throughout, as git keeps the files (.gitattributes), so the hashes in sw.js match what GitHub Pages serves */
const read = f => fs.readFileSync(path.join(PARTS, f), 'utf8').replace(/\r\n?/g, '\n');
const hash16 = data => crypto.createHash('sha256').update(data).digest('hex').slice(0, 16);
/* The page in two parts (23 Nov 2026, Krishna's "Build 1 to 5"): the browser runs a script as soon as it has arrived, so the
   guide starts while the rest of the page is still on its way. The first script holds the department's pathways and rules and
   the engine; the second, at the end of the page, holds the national guidelines, the X-ray guide, the abdominal pain handbook
   and the scores (HEAVY), and ends by calling gzMore() in engine.js. A line in a HEAVY file that changes another entry ends with
   "// @light" (or sits in a block that opens with a "@light" comment and closes with an "@end light" comment), and stays in the first script at its file's place, so every
   entry the first script has is whole. MORE_IDS names the entries still to come and P_ORDER the order of every entry, as in a
   single script. The artifact page is the same two scripts. */
const HEAVY = new Set(['data4.js', 'data5.js', 'data6.js', 'data7.js', 'data9.js', 'data13.js', 'data14.js', 'data15.js', 'data16.js', 'data17.js', 'data24.js', 'data34.js', 'data35.js', 'data36.js', 'data38.js', 'data39.js', 'data41.js', 'data42.js', 'data44.js', 'data45.js', 'data46.js', 'data47.js', 'data48.js', 'data49.js', 'data50.js', 'data51.js', 'data52.js', 'data53.js']);
const parts2 = (text) => {
  const light = [], heavy = []; let on = false;
  for (const l of text.split('\n')){
    if (/^\/\* @light\b/.test(l)){ on = true; light.push(l); continue; }
    if (on && /^\/\* @end light \*\/$/.test(l)){ on = false; light.push(l); continue; }
    (on || /\/\/ @light\s*$/.test(l) ? light : heavy).push(l);
  }
  if (on) stop('A "/* @light" block has no "/* @end light */".');
  return {light:light.join('\n'), heavy:heavy.join('\n')};
};
/* Run the data files as the page will (nothing else runs: they only fill P) to learn every entry's place and which entries the
   second script brings; the first script's data must run without the second */
const keysOf = files => { const src = files.join('\n') + '\nreturn Object.keys(P);'; try { return new Function(src)(); } catch (e) { stop('The data does not run: ' + e.message); } };
const DATA = SCRIPTS.filter(f => f !== 'engine.js' && f !== 'clock.js'); /* clock.js (the arrest clock, the patient's note) is code, not data */
const P_ORDER = keysOf(DATA.map(read));
const lightKeys = new Set(keysOf(DATA.map(f => HEAVY.has(f) ? parts2(read(f)).light : read(f))));
const MORE_IDS = P_ORDER.filter(id => !lightKeys.has(id));
/* The two parts must build exactly the entries one script builds: the first part's data, then the second's, then the lines of
   the first that wait for an entry of the second (MORE_AFTER, as gzMore runs them), compared entry by entry */
{
  const runP = src => { globalThis.MORE_AFTER = []; try { return new Function(src + '\n(globalThis.MORE_AFTER || []).forEach(f => f());\nreturn JSON.stringify(P_ORDER_.map(k => [k, P[k]]));').call(null); } catch (e) { stop('The data does not run in two parts: ' + e.message); } finally { delete globalThis.MORE_AFTER; } };
  globalThis.P_ORDER_ = P_ORDER;
  const whole = runP(DATA.map(read).join('\n'));
  const two = runP(DATA.map(f => HEAVY.has(f) ? parts2(read(f)).light : read(f)).join('\n') + '\n' + DATA.filter(f => HEAVY.has(f)).map(f => parts2(read(f)).heavy).join('\n'));
  /* Without its comments (strip.js) the data must build the same entries too */
  if (runP(strip.js(DATA.map(read).join('\n'))) !== whole) stop('strip.js changed an entry: build with the comments in until it is mended.');
  delete globalThis.P_ORDER_;
  if (whole !== two){ const a = JSON.parse(whole), b = JSON.parse(two), i = a.findIndex((x, j) => JSON.stringify(x) !== JSON.stringify(b[j])); stop('In two parts the entry ' + a[i][0] + ' comes out differently: a line in a second-part file that changes another entry needs "// @light", or a first-part line that changes a second-part entry must wait for it (MORE_AFTER, see data20.js).'); }
}
/* The current alerts (parts/alerts.json, checked by alerts.js): in the page, and beside it as data/alerts.json for the web app to read when a newer list is out */
const AL = require('./alerts.js'), alerts = AL.load();
{ const bad = AL.faults(alerts, P_ORDER); if (bad.length) stop('parts/alerts.json: ' + bad.join('; ')); }
fs.mkdirSync(path.join(APP, 'data'), {recursive: true});
fs.writeFileSync(path.join(APP, 'data', 'alerts.json'), AL.served(alerts));
const js1 = `let ALERTS_AT = ${JSON.stringify(alerts.at)}, ALERTS = ${JSON.stringify(AL.clean(alerts).lines)};\nconst MORE_IDS = new Set(${JSON.stringify(MORE_IDS)}), P_ORDER = ${JSON.stringify(P_ORDER)};\n` +
  SCRIPTS.map(f => HEAVY.has(f) ? parts2(read(f)).light : read(f)).join('\n');
const js2 = SCRIPTS.filter(f => HEAVY.has(f)).map(f => parts2(read(f)).heavy).join('\n') + '\ngzMore();';
const js = js1 + '\n' + js2;

try {
  new Function(js); // parse only: nothing runs
  new Function(js1);
} catch (e) {
  stop('The joined script does not parse: ' + e.message);
}

/* The page leaves the source's comments behind (strip.js, 27 Dec 2026): 92 KB less for a phone to download, about 8% */
const head = read('head.html');
const lean = (f, text) => { try { return f(text); } catch (e) { stop('strip.js could not leave the comments out: ' + e.message); } };
const out1 = lean(strip.js, js1), out2 = lean(strip.js, js2);
try { new Function(out1 + '\n' + out2); new Function(out1); } catch (e) { stop('Without its comments the script does not parse: ' + e.message); }
const page = lean(strip.html, head) + '\n<script>\n' + out1 + '\n</script>\n<script>\n' + out2 + '\n</script>\n';
if (!page.startsWith('<title>')) console.warn('Warning: the page should start with its <title> (the artifact host reads it from the first 8 KB).');
if (/serviceWorker|manifest\.webmanifest|apple-touch-icon|\bsw\.js\b/.test(page)) stop('The artifact page must not mention the service worker, the manifest or the touch icon: they belong in parts/pwa.js and build.js, for app/ only.');

/* The tab icon for the offline copy and the GitHub Pages site: the app's mark (LOGO in engine.js) on its emerald tile */
const ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d7049"/><stop offset="1" stop-color="#063d28"/></linearGradient></defs>' +
  '<rect width="64" height="64" rx="18" fill="url(#g)"/><g transform="translate(11 11) scale(1.75)" fill="none" stroke-width="2.6" stroke-linecap="round">' +
  '<path d="M5 18.5h7.5a4 4 0 0 0 4-4V12.2" stroke="#43dd8c"/><path d="M16.5 3.6v6.6M13.2 6.9h6.6" stroke="#fff"/><circle cx="5" cy="18.5" r="2.3" fill="#fff" stroke="none"/></g></svg>';

/* The page background (--bg), light and dark: the web app's theme and splash colour */
const BG = (head.match(/:root\{[^}]*?--bg:\s*(#[0-9a-fA-F]{6})/) || [])[1];
const BG_DARK = (head.match(/prefers-color-scheme: dark\)\{:root:not\(\[data-theme="light"\]\)\{[^}]*?--bg:\s*(#[0-9a-fA-F]{6})/) || [])[1];
if (!BG || !BG_DARK) stop('Could not read --bg (light and dark) from parts/head.html.');

/* The link preview (12 Nov 2026): the card WhatsApp, Telegram and other apps show under a link to the web app. Open Graph
   and Twitter tags in the head, with absolute addresses on APP_URL, and the picture og/preview.jpg (1200 x 630, made by
   og.js). A crawler reads only the head of the page and drops what follows the #, so every link shows this one card.
   For the web app only: the artifact's link preview belongs to claude.ai. */
const APP_URL = (read('engine.js').match(/const APP_URL = '(https:[^']+\/)'/) || [])[1];
if (!APP_URL) stop('Could not read APP_URL from parts/engine.js.');
const DESC = 'Pathways, rules, calculators and numbers for medical officers and house officers in the Green Zone (MTS 4 and 5), Emergency & Trauma Department, Hospital Kuala Lumpur. A reference tool only.';
const OG_IMG = 'og/preview.jpg';
if (!fs.existsSync(path.join(APP, OG_IMG))) console.warn('Note: app/' + OG_IMG + ' is missing: run node og.js for the link preview picture.');
const attr = t => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const OG = '<title>Green Zone MO Guide</title>' +
  `<meta name="description" content="${attr(DESC)}"><link rel="canonical" href="${APP_URL}">` +
  `<meta property="og:type" content="website"><meta property="og:site_name" content="Green Zone MO Guide"><meta property="og:locale" content="en_GB">` +
  `<meta property="og:title" content="Green Zone MO Guide"><meta property="og:description" content="${attr(DESC)}"><meta property="og:url" content="${APP_URL}">` +
  `<meta property="og:image" content="${APP_URL + OG_IMG}"><meta property="og:image:secure_url" content="${APP_URL + OG_IMG}"><meta property="og:image:type" content="image/jpeg">` +
  `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="The Green Zone MO Guide on three phones: the pathway library, a pathway step and the calculators">` +
  `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Green Zone MO Guide"><meta name="twitter:description" content="${attr(DESC)}"><meta name="twitter:image" content="${APP_URL + OG_IMG}">`;

/* The same skeleton the artifact host wraps around the page, plus the tab icon and, for the web app, its link preview,
   manifest, touch icon, home screen name (iOS) and the browser bar's colour (pwa.js keeps it with the Day and Night switch) */
const SHELL = '<!doctype html><html lang="en-GB"><head><meta charset="utf-8">' + OG +
  '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,' + encodeURIComponent(ICON) + '">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
  /* Chrome on Android sizes the page from the phone's own text size (11 Dec 2026; engine.js textScale) */
  '<meta name="text-scale" content="scale">' +
  '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png">' +
  '<meta name="apple-mobile-web-app-title" content="Green Zone">' +
  `<meta name="theme-color" content="${BG}" media="(prefers-color-scheme: light)"><meta name="theme-color" content="${BG_DARK}" media="(prefers-color-scheme: dark)">` +
  '<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}' +
  'body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>\n';

/* The web app manifest. start_url and scope are relative to the manifest, so on GitHub Pages they are
   https://zaq6184-cell.github.io/green-zone-mo-guide/, and the same files also install from localhost or a fork. */
const MANIFEST = {
  id: '/green-zone-mo-guide/',
  name: 'Green Zone MO Guide',
  short_name: 'Green Zone',
  description: DESC,
  lang: 'en-GB',
  dir: 'ltr',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: BG,
  theme_color: BG,
  categories: ['medical', 'education'],
  icons: [
    {src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any'},
    {src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any'},
    {src: 'icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable'},
    {src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable'}
  ],
  /* Long-press shortcuts on the home screen icon (Android), for one tap to an answer */
  shortcuts: [
    {name: 'Search the guide', short_name: 'Search', url: './#search'},
    {name: 'Dosing and dilution guide', short_name: 'Dilution', url: './#dilution'},
    {name: 'Calculators', short_name: 'Calculators', url: './#calc'},
    {name: 'Numbers to know', short_name: 'Numbers', url: './#numbers'}
  ]
};
const manifest = JSON.stringify(MANIFEST, null, 2) + '\n';

/* app/index.html with pwa.js, which carries the page's id: a hash of the page with the id left blank, so the service
   worker of a newer build can tell an open page from an older build that a newer one is saved */
const one = (text, key, file) => { if (text.split(key).length !== 2) stop(file + ' must hold ' + key + ' exactly once.'); return text; };
let app = one(SHELL + page + '<script>\n' + lean(strip.js, read('pwa.js')) + '</script>\n</body></html>\n', "'__PAGE__'", 'parts/pwa.js');
const PAGE_ID = hash16(app).slice(0, 12);
app = app.replace("'__PAGE__'", () => `'${PAGE_ID}'`);

/* What the service worker handles, from the files in app/ */
const walk = dir => fs.existsSync(dir) ? fs.readdirSync(dir, {withFileTypes: true}).flatMap(d => d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]) : [];
const files = ['img', 'tiles', 'media', 'poster', 'ebook', 'xray', 'abdo', 'abdo3d', 'spin', 'data', 'memo', 'sp', 'see', 'dis', 'og', 'clips', 'audio', 'ai'].flatMap(d => walk(path.join(APP, d))).map(f => path.relative(APP, f).split(path.sep).join('/')).filter(f => f !== 'data/alerts.json').sort(); /* the alerts' file has no hash here: it may be newer than the page (sw.js, news) */
const SMALL = /^((img\/[^/]+|tiles\/[^/]+|media\/[^/]+|poster\/[^/]+-thumb)\.webp|data\/(?!dis\.)[^/]+\.json|audio\/chime\.mp3)$/; /* the small stills, and what must work with no signal: the antidotes, the abbreviations and the reminder chime. Saved at install (dis.json, the arrows of the dislocation films, is kept with the films, once used) */
const LATER = /^(og\/[^/]+\.jpg|poster\/[^/]+\.webp|ebook\/[^/]+\.webp|xray\/[^/]+\.webp|abdo\/[^/]+\.webp|abdo3d\/.+\.webp|spin\/[^/]+\.webp|data\/[^/]+\.json|memo\/[^/]+\.webp|sp\/[^/]+\.webp|see\/[^/]+\.webp|dis\/[^/]+\.(webp|mp4)|ai\/[^/]+\.(bin|txt)|(media|clips|audio|tiles)\/[^/]+\.(mp4|mp3))$/; /* poster sheets, films, sounds and the smart search model: kept once used */
const PRE = {'': hash16(app), 'manifest.webmanifest': hash16(manifest)}, KEEP = {}, SIZE = {};
let preBytes = Buffer.byteLength(app) + Buffer.byteLength(manifest), keepBytes = 0;
for (const f of files){
  const buf = fs.readFileSync(path.join(APP, f));
  if (SMALL.test(f)){ PRE[f] = hash16(buf); preBytes += buf.length; }
  else if (LATER.test(f)){ KEEP[f] = hash16(buf); SIZE[f] = buf.length; keepBytes += buf.length; }
}
const json = o => JSON.stringify(o, null, 1).replace(/\n /g, '\n  ');
let sw = read('sw.js');
['__PRE__', '__KEEP__', '__SIZE__', "'__VERSION__'", "'__PAGE__'"].forEach(k => one(sw, k, 'parts/sw.js'));
const VERSION = hash16(sw + JSON.stringify(PRE) + JSON.stringify(KEEP)).slice(0, 12);
sw = sw.replace("'__VERSION__'", () => `'${VERSION}'`).replace("'__PAGE__'", () => `'${PAGE_ID}'`).replace('__PRE__', () => json(PRE)).replace('__KEEP__', () => json(KEEP)).replace('__SIZE__', () => JSON.stringify(SIZE));

fs.mkdirSync(APP, {recursive: true});
fs.writeFileSync(path.join(OUT, 'green-zone-pathways.html'), page);
fs.writeFileSync(path.join(APP, 'index.html'), app);
fs.writeFileSync(path.join(APP, 'manifest.webmanifest'), manifest);
fs.writeFileSync(path.join(APP, 'sw.js'), sw);

const kb = n => Math.round(n / 1024) + ' KB', mb = n => (n / 1048576).toFixed(1) + ' MB';
console.log('Built ' + path.join(OUT, 'green-zone-pathways.html') + ' (' + kb(Buffer.byteLength(page)) + ')');
console.log(`Two parts: ${P_ORDER.length} entries, ${MORE_IDS.length} in the second script (${Math.round(Buffer.byteLength(js2) / 1024)} KB of ${Math.round(Buffer.byteLength(js) / 1024)} KB)`);
console.log('Built ' + path.join(APP, 'index.html') + ', manifest.webmanifest and sw.js (build ' + VERSION + ', page ' + PAGE_ID + ')');
console.log('Offline: saves ' + Object.keys(PRE).length + ' files (' + mb(preBytes) + ') at install; keeps ' + Object.keys(KEEP).length + ' films, sounds, loops and poster sheets (' + mb(keepBytes) + ' in all) only once used');
const missing = ['img', 'media', 'poster', 'clips', 'audio', 'tiles', 'icons'].filter(d => !fs.existsSync(path.join(APP, d)));
if (missing.length) console.warn('Note: app/ has no ' + missing.join(', ') + ' folder, so the offline copy will miss those images, clips or sounds' + (missing.includes('icons') ? ' (run npm run icons for the web app icons)' : '') + '.');
const icons = MANIFEST.icons.map(i => i.src).concat('icons/apple-touch-icon.png').filter(f => !fs.existsSync(path.join(APP, f)));
if (icons.length && !missing.includes('icons')) console.warn('Note: missing ' + icons.join(', ') + ': run npm run icons.');

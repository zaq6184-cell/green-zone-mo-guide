/* One browser for checks that run at the same time (27 Dec 2026).
   On this PC a browser's network process stops for 10 or 20 seconds at a time while several browsers are open: the page's own local requests,
   answered by the server in 9 ms, wait inside the browser (read from Chromium's network log, on the last pushed build too, the CPU at 7%).
   Four browsers together never stop doing it; four pages in one browser do it only in the first 10 seconds. So the parts of test.js, a11y.js
   and webkit.js share one browser, started here and given time to settle, each with contexts of its own.
   const srv = await oneBrowser('chromium'); spawn a part with WS=srv.wsEndpoint(); there, browser('chromium') connects to it. */
const http = require('http');
async function oneBrowser(type = 'chromium'){
  const pw = require('playwright'), srv = await pw[type].launchServer(), t0 = Date.now();
  const s = http.createServer((q, r) => { r.writeHead(200, {'content-type':'text/html'}); r.end('<title>settling</title>ok'); });
  await new Promise(r => s.listen(0, '127.0.0.1', r));
  const b = await pw[type].connect(srv.wsEndpoint()), p = await b.newPage(); let good = 0;
  /* settled: at least 11 s since the start, and the last 12 loads each under 0.4 s */
  while ((good < 12 || Date.now() - t0 < 11000) && Date.now() - t0 < 90000){ const a = Date.now(); await p.goto(`http://127.0.0.1:${s.address().port}/?${a}`, {timeout:60000}).catch(() => {}); good = Date.now() - a < 400 ? good + 1 : 0; await p.waitForTimeout(200); }
  await b.close(); s.close(); return srv;
}
const browser = type => { const t = require('playwright')[type]; return process.env.WS ? t.connect(process.env.WS) : t.launch(); };
module.exports = {oneBrowser, browser};

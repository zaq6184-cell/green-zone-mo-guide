#!/usr/bin/env node
/* The release check (7 Dec 2026, at Krishna's "implement further improvements and automation"): every step that comes before
   a publish and push, in one go, stopping at the first that fails. It publishes nothing and commits nothing (rule 1): asking
   Krishna, the publish and the push stay by hand.

     node release.js            check, build, test, the accessibility check, then the guard scan
     node release.js --webkit   the same, and Safari's engine too
     node release.js --quick    check, build and the guard scan only

   The guard scan reads src/guard-values.local.json (never committed) and looks at every file that differs from the last commit
   and every new file git would add: a guarded value that appears more often than in the last commit stops it, so a value that is
   already there by design (a name cited in the records under rule 3) does not. It also stops if a file that must stay on this PC
   (LECTURE-REVIEW.md, MEMO-RUN-THROUGH.md, the guard list, sources/) is not ignored by git, if a file the worker names would not reach the web app as it was hashed, or if the built page, the offline
   copy and its worker come from different builds. */
const fs = require('fs');
const path = require('path');
const {spawnSync, execFileSync} = require('child_process');

const SRC = __dirname, ROOT = path.join(SRC, '..');
const arg = a => process.argv.includes(a), QUICK = arg('--quick'), WEBKIT = arg('--webkit');
const PORT = process.env.PORT || '8791';
const done = [];
const fail = (what, more) => { console.log(`\nRelease check stopped: ${what}`); if (more) console.log(more); console.log(done.length ? 'Passed before it: ' + done.join('; ') + '.' : ''); process.exit(1); };

/* run a step, keep its last lines, and ask its own words whether it passed */
function step(name, file, args, ok, env = {}){
  process.stdout.write(`${name} ... `);
  const r = spawnSync(process.execPath, [path.join(SRC, file), ...args], {cwd:SRC, env:{...process.env, ...env}, encoding:'utf8', maxBuffer:1 << 28});
  const out = (r.stdout || '') + (r.stderr || ''), tail = [...out.split('\n').filter(l => /^FAIL/.test(l)), ...out.trim().split('\n').slice(-6)].join('\n'); /* a failed check is named, wherever it stands in the output */
  if (r.status !== 0 || !ok.test(out)) { console.log('failed'); fail(name, tail); }
  const line = (out.match(ok) || [''])[0]; console.log(line); done.push(`${name} (${line})`);
  return out;
}

step('Content check', 'check-data.js', [], /no errors/);
step('Build', 'build.js', [], /Built .*index\.html/);
if (!QUICK){
  const t = step('Test', 'test.js', [], /all checks passed/, {PORT});
  if (!/errors: none/.test(t)) fail('Test', 'the test passed its checks but reported page errors');
  step('Accessibility', 'a11y.js', [String(+PORT + 3)], /no violations/);
  if (WEBKIT) step('Safari\'s engine', 'webkit.js', [], /Safari's engine: no problems/, {PORT:String(+PORT + 5)});
}

/* The built copies agree: the artifact page and the offline page are one build, and the worker names that page */
process.stdout.write('Builds agree ... ');
const sw = fs.readFileSync(path.join(ROOT, 'app', 'sw.js'), 'utf8'), idx = fs.readFileSync(path.join(ROOT, 'app', 'index.html'), 'utf8');
const pid = (sw.match(/PAGE\s*=\s*'([0-9a-f]+)'/) || [])[1];
if (!pid || !idx.includes(pid)) fail('Builds agree', 'app/sw.js and app/index.html come from different builds: run npm run build and commit app/ in one go.');
console.log('page ' + pid); done.push('builds agree');

/* What git would carry: files changed since the last commit, and new files it does not ignore */
const git = (...a) => execFileSync('git', a, {cwd:ROOT, encoding:'utf8', maxBuffer:1 << 28, stdio:['ignore', 'pipe', 'ignore']});
/* Every file the worker saves or keeps must reach the web app exactly as it was hashed: one that git ignores is a 404 there, and a text file with
   Windows line endings is stored with others, so its bytes differ. Either way the worker's install fails, for everyone (27 Dec 2026) */
process.stdout.write('Worker files ... ');
const listed = n => Object.keys(JSON.parse((new RegExp('const ' + n + ' = (\\{[\\s\\S]*?\\n\\});').exec(sw) || [0, '{}'])[1])).map(f => 'app/' + (f || 'index.html'));
const PRE = listed('PRE'), want = [...PRE, ...listed('KEEP')], carried = new Set(git('ls-files', '--cached', '--others', '--exclude-standard', 'app').split('\n')), known = new Set(git('ls-files', 'app').split('\n'));
if (PRE.length < 50) fail('Worker files', 'app/sw.js lists only ' + PRE.length + ' files to save at install.');
const lost = want.filter(f => !carried.has(f)), crlf = want.filter(f => /\.(html|js|json|txt|webmanifest)$/.test(f) && fs.readFileSync(path.join(ROOT, f)).includes('\r\n')), added = want.filter(f => !known.has(f));
if (lost.length) fail('Worker files', 'the worker names files git would not carry: ' + lost.join(', '));
if (crlf.length) fail('Worker files', 'Windows line endings, which git changes, so the served bytes would not match: ' + crlf.join(', '));
console.log(`${want.length} files, ${PRE.length} at install${added.length ? '; new, to add to the commit by name: ' + added.join(', ') : ''}`); done.push('worker files');

process.stdout.write('Kept on this PC ... ');
const mustIgnore = ['LECTURE-REVIEW.md', 'MEMO-RUN-THROUGH.md', 'src/guard-values.local.json', 'sources/watch/x'];
const notIgnored = mustIgnore.filter(f => spawnSync('git', ['check-ignore', '-q', f], {cwd:ROOT}).status !== 0);
if (notIgnored.length) fail('Kept on this PC', 'git would carry: ' + notIgnored.join(', '));
console.log('ignored'); done.push('private files ignored');

process.stdout.write('Guard scan ... ');
const gv = path.join(SRC, 'guard-values.local.json');
if (!fs.existsSync(gv)) fail('Guard scan', 'src/guard-values.local.json is missing, so nothing could be checked.');
const vals = []; (function walk(x){ if (typeof x === 'string') { if (x.length >= 4) vals.push(x); } else if (x && typeof x === 'object') Object.values(x).forEach(walk); })(JSON.parse(fs.readFileSync(gv, 'utf8')));
const files = [...new Set([...git('diff', '--name-only', 'HEAD').split('\n'), ...git('ls-files', '--others', '--exclude-standard').split('\n')])]
  .filter(f => f && fs.existsSync(path.join(ROOT, f)) && /\.(js|html|md|json|txt|css|yml|webmanifest|cjs|mjs|py|sh)$/i.test(f));
const count = (s, v) => s.split(v).length - 1, hits = [];
for (const f of files){
  const now = fs.readFileSync(path.join(ROOT, f), 'utf8');
  let before = ''; try { before = git('show', 'HEAD:' + f); } catch (e) { /* a new file */ }
  for (const v of vals) if (count(now, v) > count(before, v)) hits.push(`${f}: a guarded value (${v.slice(0, 3)}...) appears ${count(now, v)} times, ${count(before, v)} in the last commit`);
}
if (hits.length) fail('Guard scan', hits.join('\n'));
console.log(`${files.length} files, ${vals.length} values, nothing new`); done.push(`guard scan (${files.length} files)`);

console.log('\nRelease check passed: ' + done.join('; ') + '.');
console.log('Next, by hand and only at Krishna\'s word: publish the page to the artifact, then commit by name and push.');

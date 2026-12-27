/* Leaves the source's comments out of the built page (27 Dec 2026).

   The parts keep every comment: they are how the guide explains itself to whoever edits it. A phone has no use for them, and by
   December they were 246 KB of the page, 92 KB of what a first visit downloads. build.js runs the joined scripts, the stylesheet
   and the markup through these functions as its last step, after the "@light" marks have split the page.

   js() reads the script the way a browser does (strings, templates with code inside them, regular expressions, comments), so a
   "//" in an address or a "/*" in a string is never taken for a comment. A comment that begins with an exclamation mark after the
   slash and star stays, for a notice that has to travel with the page. Nothing else changes: no name, no space inside a line, no
   line that holds code. build.js checks that the stripped scripts still parse and still build every entry the same; the test runs
   on the stripped page. */

const ID = /[A-Za-z0-9_$\u0080-\uffff]/;
/* After one of these words a slash starts a regular expression, not a division */
const RE_WORD = new Set(['return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw', 'case', 'do', 'else', 'yield', 'await']);

/* The comments of a script as [start, end) pairs */
function jsComments(s){
  const out = [], n = s.length, stack = []; /* stack: 'b' for a block or object brace, 't' for the braces of a template's ${...} */
  let i = 0, prev = '', word = ''; /* the last character that was code, and the word it ended, if it was one */
  const str = q => { i++; while (i < n && s[i] !== q){ if (s[i] === '\\') i++; else if (s[i] === '\n') throw new Error('a string runs over the end of its line at ' + i); i++; } i++; prev = q; word = ''; };
  /* the text of a template, from after its opening backtick or a closing brace, to its end or the next ${ */
  const tpl = () => { while (i < n){ if (s[i] === '\\'){ i += 2; continue; } if (s[i] === '`'){ i++; prev = '`'; word = ''; return; } if (s[i] === '$' && s[i + 1] === '{'){ i += 2; stack.push('t'); prev = '{'; word = ''; return; } i++; } throw new Error('a template has no end'); };
  while (i < n){
    const c = s[i], d = s[i + 1];
    if (c === '/' && d === '*'){ const e = s.indexOf('*/', i + 2); if (e < 0) throw new Error('a comment has no end at ' + i); out.push([i, e + 2]); i = e + 2; continue; }
    if (c === '/' && d === '/'){ let e = s.indexOf('\n', i); if (e < 0) e = n; out.push([i, e]); i = e; continue; }
    if (c === ' ' || c === '\n' || c === '\t' || c === '\r'){ i++; continue; }
    if (c === '"' || c === "'"){ str(c); continue; }
    if (c === '`'){ i++; tpl(); continue; }
    if (c === '/'){
      /* a value before it (a name, a number, a closing bracket or quote) makes it a division; a keyword does not */
      const div = word ? !RE_WORD.has(word) : /[)\]}"'`]/.test(prev);
      if (div){ prev = c; word = ''; i++; continue; }
      let cls = false; i++;
      while (i < n && (cls || s[i] !== '/')){ if (s[i] === '\n') throw new Error('a regular expression runs over the end of its line at ' + i); if (s[i] === '\\') i++; else if (s[i] === '[') cls = true; else if (s[i] === ']') cls = false; i++; }
      i++; while (i < n && /[a-z]/.test(s[i])) i++;
      prev = ')'; word = ''; continue;
    }
    if (c === '{'){ stack.push('b'); prev = c; word = ''; i++; continue; }
    if (c === '}'){ if (stack.pop() === 't'){ i++; tpl(); continue; } prev = c; word = ''; i++; continue; }
    if (ID.test(c)){ const a = i; while (i < n && ID.test(s[i])) i++; word = prev === '.' ? '.' + s.slice(a, i) : s.slice(a, i); prev = s[i - 1]; continue; }
    prev = c; word = ''; i++;
  }
  if (stack.length) throw new Error('a brace has no end');
  return out;
}

/* Take the pairs out. A comment alone on its line or lines goes with them; one inside a line leaves a space only where the two
   sides would otherwise run together, and a line break where it held one */
function cut(s, pairs){
  let r = '', p = 0;
  for (let [a, b] of pairs){
    if (s.startsWith('/*!', a)) continue;
    let ls = a; while (ls > p && (s[ls - 1] === ' ' || s[ls - 1] === '\t')) ls--;
    let le = b; while (le < s.length && (s[le] === ' ' || s[le] === '\t')) le++;
    const own = (ls === 0 || s[ls - 1] === '\n') && (le >= s.length || s[le] === '\n');
    if (own){ r += s.slice(p, ls); p = Math.min(s.length, le + 1); continue; }
    if (le >= s.length || s[le] === '\n'){ r += s.slice(p, ls); p = le; continue; }
    r += s.slice(p, a) + (s.slice(a, b).includes('\n') ? '\n' : ID.test(s[a - 1] || ' ') && ID.test(s[b] || ' ') ? ' ' : ''); p = b;
  }
  return r + s.slice(p);
}
const js = s => cut(s, jsComments(s));

/* The stylesheet: comments outside its strings */
function css(s){
  const out = []; let i = 0;
  while (i < s.length){
    if (s[i] === '"' || s[i] === "'"){ const q = s[i++]; while (i < s.length && s[i] !== q){ if (s[i] === '\\') i++; i++; } i++; continue; }
    if (s[i] === '/' && s[i + 1] === '*'){ const e = s.indexOf('*/', i + 2); if (e < 0) throw new Error('a stylesheet comment has no end at ' + i); out.push([i, e + 2]); i = e + 2; continue; }
    i++;
  }
  return cut(s, out);
}

/* The markup before the scripts: its own comments, and its stylesheets */
function html(s){
  return s.split(/(<style\b[^>]*>[\s\S]*?<\/style>|<script\b[^>]*>[\s\S]*?<\/script>)/).map((x, i) => {
    if (i % 2) return x.startsWith('<style') ? x.replace(/^(<style\b[^>]*>)([\s\S]*)(<\/style>)$/, (m, a, b, c) => a + css(b) + c) : x;
    const out = []; let k = 0, a; while ((a = x.indexOf('<!--', k)) >= 0){ const e = x.indexOf('-->', a); if (e < 0) throw new Error('a comment in the markup has no end'); out.push([a, e + 3]); k = e + 3; }
    return cut(x, out);
  }).join('');
}
module.exports = {js, css, html, jsComments};

#!/usr/bin/env node
// Keeps a project true to its look, its maps and the person's corrections. Needs Node 18+, nothing else.
// Lives in the project as guard/guard.mjs. Run from the project folder:
//   init                          make the guard/ files that are missing
//   impact [files]                before building: what these files touch. With no files: what must be tried again now
//   brand                         is anything used that the person never approved?
//   lock "their words"            approve the look as it is now. Only after the person said yes to pictures of it
//   lock --proposed "why"         the same before their yes, so work can go on. Nothing goes out until they approve
//   maps [--write]                does every file and feature have its place? --write redraws the drawn part
//   faults                        put every past mistake back on a copy and see it caught
//   signs                         what looks as if nobody chose it: emoji for pictures, stock words, the usual colour fades
//   check "npm test"              brand, signs, maps, faults, your own tests, then every screen. Remembers the exact version that passed
//   proof "Feature" guard/shots/a.png --saw "what is in the picture"
//   version                       a code for the files as they are now. The reviewer runs it first and gives it with the verdict
//   reviewed "ACCEPT, by whom" --at <code>   refused until checked, every touched feature has fresh proof, and the code is still the same
//   show                          one page with the proof pictures, to send to the person. Refused until reviewed
//   approved "their words"        their answer to that page. Refused until this very version was shown
//   status                        fails until all of it holds for the files as they are now
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, posix, relative, resolve } from 'node:path';

const G = 'guard/', LOCK = G + 'brand.lock.json', FEATURES = G + 'features.md', DEPS = G + 'dependencies.md', FIXES = G + 'corrections.json', RECORD = G + 'record.json', SCREENS = G + 'screens.json';
const START = '<!-- drawn by guard.mjs, do not edit -->', END = '<!-- end -->';
const read = (f) => readFileSync(f, 'utf8'), json = (f, or) => { if (!existsSync(f)) return or; try { return JSON.parse(read(f)); } catch (e) { return stop(`${f} is not readable: ${e.message}`); } }, sha = (b) => createHash('sha256').update(b).digest('hex').slice(0, 16);
const stop = (m) => { console.error(m); process.exit(1); }, today = () => new Date().toLocaleDateString('sv');
const RECORDS = /^guard\/(state\.md|log\.md|record\.json|proof\/|shots\/)/; // notes about the work: writing them never undoes a yes
const walk = (d = '.') => readdirSync(d, { withFileTypes: true }).flatMap((e) => { const p = d === '.' ? e.name : `${d}/${e.name}`; return ['.git', 'node_modules', '.DS_Store'].includes(e.name) ? [] : e.isDirectory() ? walk(p) : [p]; });
function files() {
  const g = spawnSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { encoding: 'utf8', maxBuffer: 1e9 });
  return [...new Set(g.status === 0 ? g.stdout.split('\0').filter(Boolean) : walk())].filter((f) => !RECORDS.test(f) && existsSync(f) && statSync(f).isFile()).sort();
}
/** Loose files git ignores but the app may read, such as config.js or .env. */
const quiet = () => { const g = spawnSync('git', ['ls-files', '-oi', '--exclude-standard', '--directory', '-z'], { encoding: 'utf8', maxBuffer: 1e9 }); return g.status === 0 ? g.stdout.split('\0').filter((f) => f && !f.endsWith('/') && !RECORDS.test(f) && !/(^|\/)\.[^/]+\//.test(f) && /\.(m?[jt]sx?|cjs|css|json|html?|py|ya?ml|toml)$|(^|\/)\.env/.test(f) && existsSync(f)) : []; };
const print = (f) => (f === LOCK ? sha(JSON.stringify({ ...json(f), yes: 0 })) : sha(readFileSync(f))); // whose yes it is may change, the look may not
/** Of those, the ones the app itself leans on. */
const leaned = () => { const q = quiet(); if (!q.length) return q; const to = new Set([...uses()].filter(([f]) => !isTest(f)).flatMap(([, u]) => [...u])); return q.filter((f) => to.has(f) || f.includes('.env')); };
const version = () => sha([...files(), ...leaned()].map((f) => f + print(f)).join('\n'));
/** What a reviewer looked at. The same in a clean copy, so without ignored files, and without the plan, whose status moves on. */
const looked = () => sha(files().filter((f) => !/^docs\/(.+\/)?plans\/.*\.md$/.test(f)).map((f) => f + print(f)).join('\n'));
const isTest = (f) => /(^|\/)(tests?|__tests__|specs?|e2e|evals)\/|\.(test|spec)\.\w+$/.test(f);
const app = () => files().filter((f) => !f.startsWith(G) && !isTest(f) && !/(^|\/)\.[^/]+\//.test(f) && (existsSync('docs/index.html') || !f.startsWith('docs/')));

/* ---------- the look ---------- */
const CSS = /\.(css|scss|sass|less)$/, MARKUP = /\.(html?|vue|svelte|astro)$/, SCRIPT = /\.([cm]?[jt]sx?)$/, NATIVE = /\.(swift|kt|dart|xml)$/, PICTURE = /\.(png|jpe?g|webp|gif|svg|avif|ico|mp4|webm|lottie|woff2?|ttf|otf)$/i;
const NAMES = 'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'.split(' ');
const KINDS = { 'letter sizes': /^font-size$/, 'letter weights': /^font-weight$/, fonts: /^font(-family)?$/, corners: /^border(-\w+){0,2}-radius$/, shadows: /^(box|text)-shadow$/, gaps: /^((margin|padding)(-\w+){0,2}|(row-|column-)?gap)$/, movement: /^(transition|animation)(-duration)?$/, effects: /^(-webkit-)?(filter|backdrop-filter|mix-blend-mode|zoom|scale|rotate|transform)$/ };
const PAINT = /^(--|\$|@)|color|background|border|outline|fill|stroke|shadow|^filter$/, STYLED = (p) => PAINT.test(p) || p === 'position' || Object.values(KINDS).some((k) => k.test(p));
const TAIL = /\b(?:bg|text|border|ring|fill|stroke|from|via|to|shadow|accent|outline|decoration|divide)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)(?:-\d{2,3})?\b/g;
const blank = (m) => m.replace(/[^\n]/g, ' '), kebab = (p) => p.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()), lineAt = (t, i) => t.slice(0, i).split('\n').length;
/** Takes the comments out and keeps every place the same. Knows about strings, so image/* in one is not a comment. */
function bare(t, js, slashes = js) {
  let out = '', i = 0, last = '';
  while (i < t.length) {
    const c = t[i]; let end = 0, comment = false;
    if (t.startsWith('/*', i)) { end = t.indexOf('*/', i + 2) + 2; if (end < 2) end = t.length; comment = true; }
    else if (!js && /^url\(\s*[^"'\s]/i.test(t.slice(i, i + 8))) end = t.indexOf(')', i) + 1;
    else if (slashes && t.startsWith('//', i) && t[i - 1] !== ':') { end = t.indexOf('\n', i); if (end < 0) end = t.length; comment = true; }
    else if (c === '"' || c === "'" || (js && c === '`')) { end = i + 1; while (end < t.length && t[end] !== c && (c === '`' || t[end] !== '\n')) end += t[end] === '\\' ? 2 : 1; end = Math.min(end + 1, t.length); }
    else if (js && c === '/' && /[(,=:[!&|?{};\n]|^$/.test(last)) { const m = /^\/(?:\\.|\[(?:\\.|[^\]\n])*\]|[^/\\\n[])+\/\w*/.exec(t.slice(i, i + 500)); if (m) end = i + m[0].length; }
    if (!end) end = i + 1;
    const bit = t.slice(i, end); out += comment ? blank(bit) : bit; if (!comment && bit.trim()) last = bit.trim().slice(-1); i = end;
  }
  return out;
}
/** Every { block } with its own selector and the ones around it. */
function blocks(t) {
  const out = [], open = []; let from = 0;
  for (let i = 0; i < t.length; i++) {
    if (t[i] === ';') from = i + 1;
    else if (t[i] === '{') { const sel = t.slice(from, i).trim().replace(/\s+/g, ' '); open.push({ sel, start: i, path: [...open.map((o) => o.sel), sel].join(' > ') }); from = i + 1; }
    else if (t[i] === '}') { const b = open.pop(); if (b) out.push({ ...b, end: i }); from = i + 1; }
  }
  return out;
}
/** One file as what it says about looks: [{ prop, value, at, sel, path }], and the words people read. */
function parts(f) {
  const raw = read(f), keep = (spans, t) => { let o = blank(t), add = ''; for (const [a, b] of spans) o = o.slice(0, a) + t.slice(a, b) + o.slice(b); return o + add; };
  const list = [], words = [], extra = []; let css = '', js = '', html = '';
  if (CSS.test(f)) css = bare(raw, false, !f.endsWith('.css'));
  else if (SCRIPT.test(f)) js = bare(raw, true);
  else {
    html = raw.replace(/<!--[\s\S]*?-->/g, blank); const inside = (tag) => [...html.matchAll(new RegExp(`(<${tag}\\b[^>]*>)([\\s\\S]*?)</${tag}>`, 'gi'))].map((m) => [m.index + m[1].length, m.index + m[1].length + m[2].length]);
    const st = inside('style'), sc = inside('script'); css = bare(keep(st, html), false); js = bare(keep(sc, html), true);
    if (f.endsWith('.astro')) { const m = /^---\n([\s\S]*?)\n---/.exec(html); if (m) sc.push([0, m[0].length]); }
    for (const [a, b] of [...st, ...sc]) html = html.slice(0, a) + blank(html.slice(a, b)) + html.slice(b);
  }
  const fromCss = (t, written) => { const all = written ? [] : blocks(t); for (const m of t.matchAll(/(?<![\w$@-])((?:--|\$|@)?[a-zA-Z][\w-]*)\s*:\s*((?:"[^"\n]*"|'[^'\n]*'|\([^()]*(?:\([^()]*\)[^()]*)*\)|[^;{}"'()])+)/g)) { if (t[m.index + m[0].length] === '{') continue; const at = m.index, b = all.filter((x) => x.start < at && x.end > at).sort((x, y) => y.start - x.start)[0]; list.push({ prop: /^(--|\$|@)/.test(m[1]) ? m[1] : m[1].toLowerCase(), value: m[2].trim(), at, sel: b?.sel ?? null, path: b?.path ?? '' }); } };
  fromCss(css);
  const text = html + (js && html ? '' : js), both = html ? [html, js] : [js];
  for (const t of both) {
    for (const m of t.matchAll(/\sstyle\s*=\s*(\\?["'])([\s\S]*?)\1/g)) { const a = m.index + m[0].indexOf(m[2], m[0].indexOf(m[1]) + 1); fromCss(' '.repeat(a) + m[2], true); }
    for (const m of t.matchAll(/(?:\bcss|cssText\s*\+?=|setAttribute\(\s*["']style["']\s*,|styled[.\w()]*|createGlobalStyle|keyframes)\s*(["'`])([\s\S]*?)\1/g)) { const a = m.index + m[0].length - 1 - m[2].length; fromCss(' '.repeat(a) + m[2], true); }
    for (const m of t.matchAll(/\s(fill|stroke|stop-color|bgcolor|color|flood-color)\s*=\s*["']([^"'{}]+)["']/gi)) list.push({ prop: 'color', value: m[2], at: m.index, sel: null, path: '' });
    if (t === html) for (const m of t.matchAll(/\sstyle\s*=\s*([^\s"'{}>][^\s>]*)/g)) { const a = m.index + m[0].length - m[1].length; fromCss(' '.repeat(a) + m[1], true); }
    for (const m of t.matchAll(/\.setProperty\(\s*["'`]([\w-]+)["'`]\s*,\s*(["'`])([^"'`]*)\2/g)) list.push({ prop: m[1], value: m[3], at: m.index, sel: null, path: '' });
    for (const m of t.matchAll(/\.animate\(/g)) { const e = t.slice(m.index, m.index + 900), d = /\bduration\s*:\s*(\d+)/.exec(e) ?? /^[^;]*?[\]}]\s*,\s*(\d+)\s*\)/.exec(e); if (d) list.push({ prop: 'animation', value: `${d[1]}ms${/iterations\s*:\s*Infinity/.test(e) ? ' infinite' : ''}`, at: m.index, sel: null, path: '' }); }
    for (const m of t.matchAll(/\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)'|\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\})/g)) for (const x of (m[1] ?? m[2] ?? m[3]).matchAll(/(?<![\w-])(?:p|m|gap|space|rounded|text|shadow|font|tracking|leading|scale|blur|animate|duration)(?:[trblxyse]{1,2})?(?:-[xytrbl]{1,2})?-(?:\d+(?:\.5)?|px|xs|sm|base|md|lg|xl|\dxl|full|thin|light|normal|medium|semibold|bold|extrabold|black|tight|wide|loose|spin|pulse|bounce|ping)(?![\w-])/g)) if (!/-0$/.test(x[0])) extra.push(['size classes', x[0], m.index]);
    const styled = [...t.matchAll(/style\s*=\s*[{"]\s*\[?([^{}"]*)[}"]/g)].flatMap((m) => m[1].match(/[A-Za-z_$][\w$]*/g) ?? []), named = [...new Set(styled)].flatMap((n) => [...t.matchAll(new RegExp(`(?<![\\w$])${n.replaceAll('$', '\\$')}\\s*(?::[^=\\n]*)?=\\s*(?=\\{)`, 'g'))]).map((m) => { let i = m.index + m[0].length, n = 0; const a = i; do { n += t[i] === '{' ? 1 : t[i] === '}' ? -1 : 0; i++; } while (n && i < t.length); return [a, i]; });
    const zones = [...t.matchAll(/style\s*=\s*\{\{[\s\S]*?\}\}|:style\s*=\s*"[^"]*"|StyleSheet\.create\([\s\S]*?\n\s*\}\)|style\s*:\s*\{[^{}]*\}|Object\.assign\(\s*[\w$.()'"#-]*\.style\s*,\s*\{[^{}]*\}/g)].map((m) => [m.index, m.index + m[0].length]).concat(named);
    const inside = (at) => zones.some(([a, b]) => a <= at && b >= at), px = (p, n) => (/weight|opacity|line-height|z-index/.test(p) || n === '0' ? n : n + 'px');
    for (const m of t.matchAll(/(\.style\.)?(?<![\w$-])([a-zA-Z]+)["']?\s*[:=](?!=)\s*/g)) { // color: on ? 'red' : 'blue'
      const p = kebab(m[2]); if (!STYLED(p) || !(m[1] || inside(m.index))) continue;
      const e = /^(?:[^;}\n]|\n\s*(?=[?:|&]))*/.exec(t.slice(m.index + m[0].length, m.index + m[0].length + 400))[0].split(/,\s*[\w"']+\s*:/)[0]; if (!/\?|\|\||&&/.test(e)) continue;
      for (const x of e.matchAll(/(?:[?:]|\|\||&&)\s*(?:(["'`])([^"'`]*)\1|(-?\d*\.?\d+)(?![\w.]))/g)) list.push({ prop: p, value: x[2] ?? px(p, x[3]), at: m.index, sel: null, path: '' });
    }
    const SURE = /font-?(size|family|weight)|-?(radius|shadow)$|(background|border|outline)-color/i, sureNear = (at) => { let a = at, n = 0; while (a > 0 && at - a < 600 && !(t[a] === '{' && !n)) { if (t[a] === '}') n++; else if (t[a] === '{') n--; a--; } const b = t.indexOf('}', at); return /\b(fontSize|fontFamily|fontWeight|borderRadius|boxShadow|backgroundColor|borderColor|textAlign|zIndex|lineHeight)\b/.test(t.slice(a, b < 0 ? at + 200 : b)); };
    for (const m of t.matchAll(/(\.style\.)?(?<![\w$-])([a-zA-Z]+)["']?\s*(?:[:=](?!=))\s*(?:(["'`])((?:(?!\3)[^\n])*)\3|(-?\d*\.?\d+)(?![\w.]))/g)) {
      const p = kebab(m[2]); if (p.startsWith('--') || !STYLED(p)) continue; const inZone = !!m[1] || inside(m.index); if (!inZone && !SURE.test(p) && !sureNear(m.index)) continue;
      if (m[5] !== undefined && !inZone) continue; if (!inZone && html && t === html) continue; list.push({ prop: p, value: m[4] ?? px(p, m[5]), at: m.index, sel: null, path: '', loose: !inZone });
    }
    for (const m of t.matchAll(/([\w$)\]"']\s*(?:[=(:,[]|\()\s*|[=(:,[?]\s*)(["'`])(#[0-9a-f]{3,8}|(?:rgb|hsl|hwb|lab|lch|oklab|oklch|color|color-mix)a?\([^"'`]*\))\2/gi)) {
      const v = m[3]; if (v[0] === '#' && (![4, 5, 7, 9].includes(v.length) || /(?:querySelector(?:All)?|closest|matches|getElementById|\$|href|id|for|url|hash|to)["']?\s*[=(:]\s*$/i.test(t.slice(Math.max(0, m.index - 40), m.index + m[0].length - v.length - 2)) || (v.length < 6 && (!/\d/.test(v) || !/[a-f]/i.test(v)) && !/^#(.)\1+$/.test(v) && !/(colou?r|background|fill|stroke|border|shadow|paint|ink|tint|accent)\w*["']?\s*[=(:,]\s*$/i.test(t.slice(Math.max(0, m.index - 40), m.index + m[0].length - v.length - 2))))) continue;
      if (html && t === html) continue; list.push({ prop: 'color', value: v, at: m.index, sel: null, path: '' });
    }
    for (const m of t.matchAll(/<meta\b[^>]*theme-color[^>]*>/g)) list.push({ prop: 'color', value: /content\s*=\s*["']([^"']+)/.exec(m[0])?.[1] ?? '', at: m.index, sel: null, path: '' });
    for (const m of t.matchAll(TAIL)) extra.push(['colours', m[0], m.index]);
    for (const m of t.matchAll(/(?<![\w-])[a-z][\w:-]*-\[[^\]\s"'`]+\]/g)) { extra.push(['one-off classes', m[0], m.index]); if (/var\(|#/.test(m[0])) list.push({ prop: 'class', value: m[0], at: m.index, sel: null, path: '' }); }
    for (const m of t.matchAll(/class(?:Name)?\s*=\s*\{?\s*["'`][^"'`>]*(?<![\w:-])(fixed|sticky)(?![\w-])/g)) extra.push(['floating', `class ${m[1]} in ${f}`, m.index]);
    for (const m of t.matchAll(/<svg\b[\s\S]*?<\/svg>/g)) extra.push(['drawings', `svg ${sha(m[0].replace(/\s+/g, ' '))}`, m.index]);
  }
  for (const t of [css, ...both]) { for (const m of t.matchAll(/(?:https?:)?\/\/[^\s"'`()<>]+\.(?:png|jpe?g|webp|gif|svg|avif)\b/gi)) extra.push(['drawings', m[0], m.index]); for (const m of t.matchAll(/data:image\/[^"'`)\s]+/g)) extra.push(['drawings', `data ${sha(m[0])}`, m.index]); }
  for (const m of html.matchAll(/>([^<>]+)</g)) if (m[1].trim()) words.push([m[1], m.index + 1]);
  for (const t of both) for (const m of t.matchAll(/\s(?:placeholder|title|alt|aria-label|content|label)\s*=\s*["']([^"']+)["']/g)) words.push([m[1], m.index]);
  if (/x$/.test(f)) for (const m of js.matchAll(/<\/?[A-Za-z][^<>]*>([^<>{}]+)(?=[<{])/g)) if (!/&&|\|\||=>|;/.test(m[1])) words.push([m[1], m.index]);
  for (const m of js.matchAll(/(textContent|innerText|innerHTML|placeholder|title|alt|ariaLabel)\s*=\s*(["'`])([^"'`\n]*)\2/g)) words.push([m[3], m.index]);
  for (const m of js.matchAll(/"((?:\\.|[^"\\\n])*)"|'((?:\\.|[^'\\\n])*)'|`((?:\\.|[^`\\])*)`/g)) { // a sentence in the code is most likely on the screen
    const said = (m[1] ?? m[2] ?? m[3]).replace(/\$\{[^}]*\}/g, ' '), before = js.slice(Math.max(0, m.index - 40), m.index);
    if (/[A-Za-z\u00c0-\uffff]\S*\s+\S/.test(said) && !/(Error|console\.\w+|class(Name|List)?[\w.]*)\s*[=(]\s*\{?\s*$/.test(before) && !/[\w-]+\s*:\s*[^;]+(;|!important)|^[a-z-]+( [a-z-]+)*\s*$|^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|WITH|PRAGMA) |!==?|=>|&&/.test(said)) words.push([said, m.index]);
  }
  for (const d of list) if (d.prop === 'content') words.push([d.value, d.at]);
  return { list, words, extra, text: css + js + html, line: (at) => lineAt(raw, at) };
}
const hex = (h) => { h = h.toLowerCase(); return h.length < 6 ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h; };
/** The colours in one value, written one way. */
function colours(v) {
  const out = []; let t = v.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/g, blank).replace(/var\(\s*--[\w-]+/g, blank); v = v.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/g, blank);
  for (const m of [...t.matchAll(/\b(?:rgb|hsl|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark)a?\(/gi)]) { let n = 0, i = m.index + m[0].length - 1; do { n += t[i] === '(' ? 1 : t[i] === ')' ? -1 : 0; i++; } while (n && i < t.length); if (!n && !/^light-dark/i.test(m[0])) out.push(v.slice(m.index, i).toLowerCase().replace(/\s+/g, ' ').replace(/\s*([(),/])\s*/g, '$1')); }
  for (const m of t.matchAll(/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi)) out.push(hex(m[0]));
  for (const m of t.matchAll(/(?<![\w.#$@-])[a-z]+(?![\w(-])/gi)) if (NAMES.includes(m[0].toLowerCase())) out.push(m[0].toLowerCase());
  return out;
}
const isStyle = (f) => CSS.test(f) || MARKUP.test(f) || SCRIPT.test(f), once = new Map(), partsOf = (f) => once.get(f) ?? once.set(f, parts(f)).get(f);
/** Everything the project uses that a person can see: value, kind, file and line. */
function seen() {
  const out = Object.fromEntries(['colours', ...Object.keys(KINDS), 'floating', 'one-off classes', 'size classes', 'drawings'].map((k) => [k, []])), tokens = {}, pictures = {};
  for (const f of app()) {
    if (PICTURE.test(f)) { pictures[f] = sha(readFileSync(f)); continue; }
    if (NATIVE.test(f)) { const t = bare(read(f), true); for (const m of t.matchAll(/#[0-9a-f]{6,8}\b|0x[0-9a-f]{6,8}\b|\b(?:Color|UIColor|Colors)\.\w+|\bColor\((?:\.\w+,\s*)?(?:red|hue|white)\s*:[^)]*\)|(?<=\b(?:foregroundColor|foregroundStyle|background|tint|fill|stroke|accentColor|border)\(\s*)\.[a-z]\w*/gi)) out.colours.push({ value: m[0].toLowerCase(), where: `${f}:${lineAt(t, m.index)}` }); continue; }
    if (!isStyle(f)) continue;
    const p = partsOf(f), add = (kind, value, at) => out[kind].push({ value: value.trim().replace(/\s+/g, ' '), where: `${f}:${p.line(at)}` });
    for (const [kind, value, at] of p.extra) add(kind, value, at);
    for (const d of p.list) {
      const v = d.value.replace(/\s*!important/g, '').trim();
      if (PAINT.test(d.prop) || (d.sel && /gradient|image/.test(v))) for (const c of colours(v)) add('colours', c, d.at);
      if (/^(--|\$|@)/.test(d.prop)) { const base = `${f} ${d.path} ${d.prop}`; let k = base, n = 2; while (k in tokens) k = `${base} (${n++})`; tokens[k] = v.replace(/\s+/g, ' '); continue; }
      if (d.prop === 'position' && /^(fixed|sticky|-webkit-sticky)$/.test(v)) add('floating', d.sel ?? `written on the element in ${f}`, d.at);
      for (const [kind, re] of Object.entries(KINDS)) if (re.test(d.prop)) {
        if (kind === 'gaps') { for (const x of v.toLowerCase().replace(/var\(\s*--[\w-]+|[$@][\w-]+/g, ' ').match(/(?<![\w.])-?\d*\.?\d+(?:[a-z]+|%)?/g) ?? []) if (parseFloat(x) && !/^-?1$/.test(x)) add(kind, x.replace(/^-/, ''), d.at); }
        else if (kind === 'movement') { for (const x of v.match(/(?<![\w.-])\d*\.?\d+m?s\b|\binfinite\b/g) ?? []) if (parseFloat(x) !== 0) add(kind, x, d.at); }
        else if (kind === 'corners') { for (const x of v.toLowerCase().split(/[\s/]+(?![^(]*\))/)) if (x && !/^(0(px|%|r?em)?|inherit|initial|unset|revert|none)$/.test(x)) add(kind, x, d.at); }
        else if (d.prop === 'transform') { if (/scale|rotate|skew|matrix/.test(v)) add(kind, v.toLowerCase(), d.at); }
        else if (v && !/^(inherit|initial|unset|revert|0|none)$/.test(v) && !(d.loose && !/\d|,/.test(v))) add(kind, v.toLowerCase().replace(/"/g, "'"), d.at);
      }
    }
  }
  return { out, tokens, pictures };
}
const uniq = (list) => [...new Set(list.map((x) => x.value))].sort();
function brand() {
  const lock = json(LOCK), bad = [];
  if (!lock?.yes) return ['guard/brand.lock.json: nobody has approved a look yet. Show the person pictures, then: lock "their words"'];
  const { out, tokens, pictures } = seen(), styles = app().filter(isStyle);
  for (const [kind, list] of Object.entries(out)) for (const x of list) if (!(lock[kind] ?? []).includes(x.value)) bad.push(`${x.where}  ${kind}: "${x.value}" was never approved. Approved: ${(lock[kind] ?? []).slice(0, 12).join(', ') || 'none'}`);
  for (const k of new Set([...Object.keys(tokens), ...Object.keys(lock.tokens ?? {})])) if (tokens[k] !== lock.tokens?.[k]) bad.push(`${k}: approved as ${lock.tokens?.[k] ?? 'nothing'}, now ${tokens[k] ?? 'gone'}`);
  for (const k of Object.keys(pictures)) if (pictures[k] !== lock.pictures?.[k]) bad.push(`${k}: this picture ${lock.pictures?.[k] ? 'changed' : 'is new'} and nobody approved it`);
  for (const [token, only] of Object.entries(lock.reserved ?? {})) {
    const defs = Object.entries(lock.tokens ?? {}).map(([k, v]) => [k.replace(/ \(\d+\)$/, '').split(' ').pop(), v]), names = new Set([token]); // other names for the same thing count too
    for (let n = 0; n !== names.size;) { n = names.size; for (const [k, v] of defs) if ([...names].some((x) => (v === x || new RegExp(`^var\\(\\s*${x}\\s*[,)]`).test(v)))) names.add(k); }
    const raw = new Set(defs.filter(([k]) => names.has(k)).flatMap(([, v]) => colours(v)));
    for (const f of styles) if (!only.includes(f)) for (const d of partsOf(f).list) {
      if (/^(--|\$|@)/.test(d.prop) || !([...d.value.matchAll(/var\(\s*(--[\w-]+)|([$@][\w-]+)/g)].some((m) => names.has(m[1] ?? m[2])) || colours(d.value).some((c) => raw.has(c)))) continue;
      const base = d.sel?.split(',').map((x) => x.trim().replace(/::?(?:[\w-]+)(?:\([^)]*\))?|\[[^\]]*\]/g, '')), around = d.path.split(' > ').filter((x) => x && !x.startsWith('@'));
      if (base?.every((n) => only.includes(n) || only.some((o) => { const bits = (x) => x.match(/[.#]?[\w-]+/g) ?? [], last = bits(n.split(/[\s>+~]+/).pop()); return !/[\s>+~]/.test(o) && bits(o).every((x) => last.includes(x)); }) || (/^&?$/.test(n) && only.includes(around.at(-2))))) continue;
      bad.push(`${f}:${partsOf(f).line(d.at)}  ${token} is kept for ${only.join(', ')}, but ${d.sel ? `"${d.sel}"` : 'something written on the element'} uses it`);
    }
  }
  const says = (w, t) => t.toLowerCase().includes(w.toLowerCase());
  for (const w of lock.never ?? []) for (const f of told()) for (const m of read(f).matchAll(/:\s*"((?:\\.|[^"\\])*)"/g)) if (says(w, m[1])) bad.push(`${f}:${lineAt(read(f), m.index)}  the words rule: never "${w}"`);
  for (const w of lock.never ?? []) for (const f of styles) for (const [said, at] of partsOf(f).words) if (says(w, said)) bad.push(`${f}:${partsOf(f).line(at)}  the words rule: never "${w}"`);
  return [...new Set(bad)];
}
/** Signs that nobody chose the look: what a machine reaches for when it has not been given a reason. One that belongs is named in "chosen", with why, and `show` always lists those. */
const FEEL = '(?:experience|workflow|business|brand|life|lifestyle|productivity|game|potential)', STOCK = new RegExp(`(?<!\\p{L})(supercharg(?:e[ds]?|ing)|unleash(?:e[ds]|ing)?|game[-\\s]+chang(?:er|ing)|revolutioni[sz]e|(?:elevate|transform|streamline)\\s+your\\s+${FEEL}|unlock\\s+(?:the\\s+(?:power|potential)|your\\s+(?:full\\s+)?potential)|to\\s+the\\s+next\\s+level|seamlessly|seamless\\s+(?:experience|integration|way|workflow)|effortlessly|effortless\\s+(?:experience|way)|cutting[-\\s]+edge|in\\s+today['\u2019]s\\s+(?:fast|digital|busy)|say\\s+goodbye\\s+to|all[-\\s]+in[-\\s]+one\\s+(?:solution|platform)|lorem\\s+ipsum)(?!\\p{L})`, 'iu');
const TW = { sky: 199, blue: 217, indigo: 239, violet: 258, purple: 271, fuchsia: 292, pink: 330, cyan: 188, teal: 173, green: 142, emerald: 160, lime: 84, yellow: 45, amber: 38, orange: 25, red: 0, rose: 350 }, HUES = { blue: 240, royalblue: 225, dodgerblue: 210, indigo: 275, purple: 300, violet: 300, blueviolet: 271, darkviolet: 282, mediumpurple: 260, slateblue: 248, mediumslateblue: 249, rebeccapurple: 270, magenta: 300, fuchsia: 300, red: 0, orange: 39, yellow: 60, lime: 120, green: 120, cyan: 180, teal: 180, gold: 51, tomato: 9, coral: 16 };
const hue = (c) => { const n = (c.match(/-?[\d.]+/g) ?? []).map(Number); let r, g, b; if (c[0] === '#') [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); else if (/^rgb/.test(c)) [r, g, b] = n; else if (/^hsl/.test(c)) return n[1] > 40 ? n[0] : null; else if (/^oklch/.test(c)) return (c.includes('%') && n[1] > 1 ? n[1] / 250 : n[1]) > 0.08 ? (n[2] - 36 + 360) % 360 : null; else return HUES[c] ?? null; const hi = Math.max(r, g, b), d = hi - Math.min(r, g, b); if (!(d / (hi || 1) > 0.35)) return null; return ((hi === r ? (g - b) / d + 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60) % 360; };
const usual = (hues) => { const h = hues.filter((x) => x !== null && x !== undefined), lo = Math.min(...h), hi = Math.max(...h); return h.length > 1 && h.every((x) => x >= 195 && x <= 335) && lo < 258 && hi > 255 && hi - lo >= 15; }; // a rainbow, or a fade with another colour in it, is something else
const told = () => app().filter((f) => /(^|\/)(locales?|i18n|lang|languages|translations|messages|strings)\/.*\.json$|(^|\/)[a-z]{2}(-[A-Z]{2})?\.json$/.test(f)); // translation files
const FACE = /\p{RI}\p{RI}|(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F)(?:\p{EMod}|\uFE0F|\u200D\p{Extended_Pictographic})*/gu, CODED = /&#x([0-9a-f]{4,6});|&#(\d{4,7});|\\u\{([0-9a-f]{4,6})\}|\\u(d[89ab][0-9a-f]{2})\\u(d[c-f][0-9a-f]{2})|\\u?([0-9a-f]{4,6})(?![0-9a-f])/gi;
const UNSEEN = /\b(?:console|log|logger|debug|print|process\.std(?:out|err)|new\s+\w*Error|(?<![\w.])Error)\b[\w.]*\s*\((?:[^()]|\([^()]*\))*$/, INREGEX = /(?:^|[=(,:!&|?]|return)\s*\/(?![/*>])[^/\n]*$/;
function signs() { // { kind, where, thing, file, why }
  const found = [], desk = (f) => SCRIPT.test(f) && !/x$/.test(f) && (/(^|\/)(scripts?|tools?|bin|build)\/|\.config\.\w+$/.test(f) || read(f).startsWith('#!')), shown = new Set(closure(app().filter((f) => !desk(f)))), styles = app().filter((f) => isStyle(f) && shown.has(f)), // a tool of the workshop counts only when a page uses it
     add = (kind, file, line, thing, why) => found.push({ kind, file, where: `${file}:${line}`, thing: thing.replace(/\s+/g, ' ').toLowerCase(), why });
  const named = new Map(styles.flatMap((f) => partsOf(f).list.filter((d) => /^(--|\$|@)/.test(d.prop)).map((d) => [d.prop, d.value]))), full = (v, n = 0) => (n > 5 ? v : v.replace(/var\(\s*(--[\w-]+)[^()]*\)|([$@][\w-]+)/g, (m, a, b) => (named.has(a ?? b) ? full(named.get(a ?? b), n + 1) : m)));
  const faces = (t, file, line) => { for (const m of t.matchAll(FACE)) if (line(m.index, true)) add('emoji', file, line(m.index), m[0], 'where a picture of your own belongs'); for (const m of t.matchAll(CODED)) { const c = m[2] ? Number(m[2]) : parseInt(m[1] ?? m[3] ?? m[4] ?? m[6], 16), x = m[4] ? String.fromCharCode(c, parseInt(m[5], 16)) : c < 0x110000 ? String.fromCodePoint(c) : ''; if (/^\p{Emoji_Presentation}$/u.test(x) && line(m.index, true)) add('emoji', file, line(m.index), x, 'where a picture of your own belongs'); } };
  for (const f of told()) for (const m of read(f).matchAll(/"((?:\\.|[^"\\])*)"(\s*:)?/g)) { if (m[2]) continue; const line = () => lineAt(read(f), m.index), s = STOCK.exec(m[1]); if (s) add('stock words', f, line(), s[0], 'could be on any page. Say what this one does'); faces(m[1], f, line); }
  for (const f of styles) {
    const p = partsOf(f), size = read(f).length || 1, t = p.text.replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, blank), line = (at) => p.line(at % size);
    faces(t, f, (at, ask) => { if (!ask) return line(at); const near = t.slice(Math.max(0, at - 300), at), row = near.slice(near.lastIndexOf('\n') + 1); return !UNSEEN.test(near.replace(/"[^"\n]*"|'[^'\n]*'/g, '""')) && !INREGEX.test(row); });
    for (const m of t.matchAll(/(?:background-clip|backgroundClip)["']?\s*[:,=]\s*["'`]?\s*text(?![\w-])/gi)) { const a = Math.max(t.lastIndexOf('{', m.index), 0), e = t.indexOf('}', m.index), rule = full(t.slice(a, e < 0 ? undefined : e)); if (!/url\(/.test(rule) || /gradient\(/.test(rule)) add('gradient letters', f, line(m.index), 'gradient letters', 'letters filled with a colour fade'); }
    for (const m of t.matchAll(/(?<![\w-])bg-clip-text(?![\w-])/g)) add('gradient letters', f, line(m.index), 'gradient letters', 'letters filled with a colour fade');
    const fade = (hues, at) => { if (usual(hues)) add('purple to blue', f, line(at), 'purple to blue', 'the colour fade most machine-made pages have'); };
    for (const m of t.matchAll(/gradient\(/g)) { let n = 0, i = m.index + m[0].length - 1; do { n += t[i] === '(' ? 1 : t[i] === ')' ? -1 : 0; i++; } while (n && i < t.length); fade(colours(full(t.slice(m.index + m[0].length, i - 1))).map(hue), m.index); }
    for (const m of t.matchAll(/<linearGradient\b[\s\S]*?<\/linearGradient>/gi)) fade([...m[0].matchAll(/stop-?color\s*[=:]\s*\{?["']?\s*([^"';}>]+)/gi)].flatMap((x) => colours(full(x[1]))).map(hue), m.index);
    for (const m of t.matchAll(/(?<![\w-])from-(?:[a-z][\w-]*|\[[^\]\s]+\])/g)) { // one list of classes, or the pieces of one call: never the neighbour's
      let a = m.index, e = a; while (a > 0 && !/["'`>;{]/.test(t[a - 1])) a--; while (e < t.length && !/["'`>;}]/.test(t[e])) e++;
      let set = t.slice(a, e); if (!/(?<![\w-])to-/.test(set)) set += /^(?:["'`]\s*,\s*["'`][^"'`]*)+/.exec(t.slice(e))?.[0] ?? '';
      fade([...set.matchAll(/(?<![\w-])(?:from|via|to)-(?:([a-z][\w-]*)|\[([^\]\s]+)\])/g)].flatMap((x) => { const own = x[1] && (named.get(`--color-${x[1]}`) ?? named.get(`--${x[1]}`)); return own ? colours(full(own)).map(hue) : x[1] ? [TW[x[1].replace(/-\d+$/, '')]] : colours(full(x[2])).map(hue); }), m.index);
    }
    const said = [...p.words]; if (/x$/.test(f) || MARKUP.test(f)) for (const m of t.matchAll(/(?<=[>}])(?:&#?\w+;|[^<>{}=;]){4,}(?=[<{])/g)) said.push([m[0], m.index % size]);
    for (const [w, at] of said) { const m = STOCK.exec(w); if (m) add('stock words', f, line(at + m.index), m[0], 'could be on any page. Say what this one does'); }
  }
  const once1 = new Map(found.map((x) => [`${x.where} ${x.thing}`, x])); return [...once1.values()];
}
/** What "chosen" lets through: a key is a file, the emoji themselves, or the words. Never a whole kind. */
const letBy = (x, key) => !!key.trim() && (key === x.file || (x.kind === 'emoji' && (key.match(FACE) ?? []).includes(x.thing)) || (x.kind === 'stock words' && key.replace(/\s+/g, ' ').trim().toLowerCase() === x.thing));
const chosen = () => Object.entries(json(LOCK)?.chosen ?? {}).filter(([, why]) => String(why).trim());
const badSigns = () => { const ok = chosen(); return signs().filter((x) => !ok.some(([k]) => letBy(x, k))).map((x) => `${x.where}  ${x.kind}: "${x.thing}", ${x.why}. Change it, or if it belongs here: "chosen": {"${/emoji|stock/.test(x.kind) ? x.thing : x.file}": "why"} in the lock. The person is shown that`); };
const kept = () => { const all = signs(); return chosen().map(([k, why]) => ({ k, why, now: [...new Set(all.filter((x) => letBy(x, k)).map((x) => x.thing))].sort() })).filter((x) => x.now.length); };
/** The section of brand.md that says what no other app has. */
const ours = () => { const t = [...(existsSync(G + 'brand.md') ? read(G + 'brand.md') : '').replace(/\r/g, '').replace(/<!--[\s\S]*?-->/g, '').matchAll(/^## What makes it ours:?[ \t]*\n([\s\S]*?)(?=^#{1,2} |(?![\s\S]))/gim)].map((m) => m[1].trim()).filter(Boolean).join('\n'); return (t.replace(/^#.*$/gm, '').replace(/\b(todo|tbd|tba)\b/gi, '').match(/\p{L}/gu) ?? []).length >= 10 ? t : ''; };
function lockLook(words, proposed) {
  const { out, tokens, pictures } = seen(), old = json(LOCK, {}), next = { about: 'The look the person approved. If a check fails, change the screen, not this file.', yes: proposed ? { ...old.yes, proposed: words } : { on: today(), words }, // an offer never replaces their last words
    ...Object.fromEntries(Object.entries(out).map(([k, l]) => [k, uniq(l)])), tokens, pictures, reserved: old.reserved ?? {}, never: old.never ?? [], chosen: old.chosen ?? {} };
  let any = false; for (const k of Object.keys(out)) { const add = next[k].filter((x) => !(old[k] ?? []).includes(x)); if (add.length) { any = true; console.log(`New ${k}: ${add.join(', ')}`); } } if (proposed && !any) console.log('No new value. Your reason is what they will read.');
  writeFileSync(LOCK, JSON.stringify(next, null, 1) + '\n'); if (!proposed && !saved().look) keep({ look: next }); // the first yes. Later ones are given with approved
}
/** What the look has now that the person has not said yes to, whoever put it in the lock. */
function news() {
  const now = json(LOCK), was = saved().look; if (!was) return ['all of it']; const out = [];
  for (const [k, l] of Object.entries(now)) if (Array.isArray(l) && k !== 'never') { const add = l.filter((x) => !(was[k] ?? []).includes(x)); if (add.length) out.push(`${k}: ${add.join(', ')}`); }
  for (const [k, v] of Object.entries(now.tokens ?? {})) if (was.tokens?.[k] !== v) out.push(`${k.split(' ').pop()} is ${v}${was.tokens?.[k] ? `, it was ${was.tokens[k]}` : ''}`);
  for (const [k, v] of Object.entries(now.pictures ?? {})) if (was.pictures?.[k] !== v) out.push(`${was.pictures?.[k] ? 'changed' : 'new'} picture: ${k}`);
  for (const [k, l] of Object.entries(was.reserved ?? {})) { const add = (now.reserved?.[k] ?? ['anything']).filter((x) => !l.includes(x)); if (add.length) out.push(`${k} was kept for ${l.join(', ')} and may now also be used by ${add.join(', ')}`); }
  for (const w of was.never ?? []) if (!(now.never ?? []).includes(w)) out.push(`"${w}" was a banned word and no longer is`);
  return out;
}

/* ---------- the maps ---------- */
const CODE = /\.(m?[jt]sx?|cjs|css|s[ac]ss|less|html?|vue|svelte|astro|py|swift|kt|dart|go|rb|php|java|cs|rs|sql|sh)$/, TRY = ['', '.js', '.ts', '.tsx', '.jsx', '.mjs', '.vue', '.svelte', '.css', '.scss', '.py', '/index.js', '/index.ts', '/index.tsx', '/index.html', '/__init__.py'];
/** Which file uses which, read from the code, plus the links written by hand in dependencies.md. */
function uses() {
  const all = new Set([...files(), ...quiet().filter((f) => !f.includes('.env'))]), map = new Map(), link = (f, to) => { if (to && to !== f && all.has(to)) { if (!map.has(f)) map.set(f, new Set()); map.get(f).add(to); } };
  const find = (p) => [...TRY.map((e) => p + e), ...(/\.[cm]?jsx?$/.test(p) ? ['.ts', '.tsx', '.mts'].map((e) => p.replace(/\.[cm]?jsx?$/, e)) : [])].map((x) => posix.normalize(x)).find((x) => all.has(x));
  for (const f of all) {
    if (!CODE.test(f) || f.startsWith(G)) continue; const t = read(f).replace(/<a\b[^>]*>/gi, blank); // a link to another page is not leaning on it
    for (const m of t.matchAll(/(["'`])([\w@~./-]+\.\w{1,8})(?:[?#][^"'`]*)?\1/g)) if (!/\.html?$/.test(m[2]) || /fetch\(\s*$|src\s*=\s*$/.test(t.slice(Math.max(0, m.index - 12), m.index))) link(f, m[2].startsWith('/') ? find(m[2].slice(1)) ?? find('public' + m[2]) : find(posix.join(posix.dirname(f), m[2])) ?? find(m[2]) ?? find('public/' + m[2]));
    for (const m of t.matchAll(/(?:from\s*|import\s*\(?\s*|require\(\s*|new URL\(\s*|Worker\(\s*|@(?:import|use|forward)\s+(?:url\()?|url\(\s*|(?:src|href)\s*=\s*)["'`]?([^"'`\s)>]+)/g)) {
      const p = m[1].split(/[?#]/)[0]; if (!p || /^(\w+:|\/\/)/.test(p)) continue;
      link(f, p.startsWith('/') ? find(p.slice(1)) ?? find('public' + p) ?? find('src' + p) : p.startsWith('@/') || p.startsWith('~/') ? find('src/' + p.slice(2)) ?? find(p.slice(2)) : find(posix.join(posix.dirname(f), p)));
    }
    if (f.endsWith('.py')) for (const m of t.matchAll(/^\s*(?:from\s+(\.*[\w.]*)\s+import\s+\(?([\w,\s]+?)(?:\)|$)|import\s+([\w., ]+))/gm)) for (const n of (m[3] ?? '').split(',').map((x) => x.trim().split(' ')[0]).concat(m[1] ? [m[1], ...m[2].split(',').map((x) => `${m[1]}.${x.trim().split(' ')[0]}`)] : [])) { if (!n) continue; const p = n.replace(/^\.+/, '').replaceAll('.', '/'); if (p) link(f, find(posix.join(posix.dirname(f), p)) ?? find(p)); }
  }
  for (const r of rows()) for (const from of r.change) for (const to of r.affects) link(to, from);
  return map;
}
const paths = (s) => [...s.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const rows = () => (existsSync(DEPS) ? read(DEPS).split(START)[0] : '').split('\n').filter((l) => /^\|.*`/.test(l)).map((l) => l.split('|').slice(1, -1)).map((c) => ({ change: paths(c[0] ?? ''), affects: paths(c[1] ?? ''), note: (c[2] ?? '').trim() }));
const NEED = ['Asked', 'Files', 'Built from', 'Reach', 'Try', 'Tests', 'Proof'];
const features = () => (existsSync(FEATURES) ? read(FEATURES) : '').replace(/<!--[\s\S]*?-->/g, '').split(/^## /m).slice(1).map((s) => { const got = Object.fromEntries([...s.matchAll(/^- (?:\*\*)?([\w ]+?)(?:\*\*)?:\s*(.+(?:\n {2,}.+)*)/gm)].map((m) => [m[1], m[2].trim()])); return { name: s.split('\n')[0].trim(), got, files: paths(got.Files ?? ''), tests: paths(got.Tests ?? '') }; });
/** A file, and everything it leans on. */
function closure(start, map = uses()) { const got = new Set(), todo = [...start]; while (todo.length) { const f = todo.pop(); if (got.has(f)) continue; got.add(f); todo.push(...(map.get(f) ?? [])); } return [...got].sort(); }
/** The other way: everything that uses these files, up to the pages they sit on. */
function above(start, map) { const got = new Set(start), todo = [...start]; while (todo.length) { const f = todo.pop(); for (const [g, u] of map) if (u.has(f) && !got.has(g) && !isTest(g)) { got.add(g); todo.push(g); } } return [...got]; }
/** All that can change what a person sees of a feature: its files, the pages they sit on, and everything else on those pages. */
const around = (x, map) => closure(above(x.files, map), map);
function drawn() {
  const map = uses(), edges = [...map].filter(([f]) => !isTest(f)).sort().flatMap(([f, u]) => [...u].sort().map((x) => [f, x])), id = (f) => 'f_' + f.replace(/\W/g, '_');
  const names = [...new Set(edges.flat())].sort(), feats = features().map((x) => `| ${x.name} | ${closure(x.files, map).map((f) => `\`${f}\``).join(', ')} | ${x.tests.map((f) => `\`${f}\``).join(', ') || 'by hand'} |`);
  return [START, '```mermaid', 'flowchart LR', ...names.map((f) => `  ${id(f)}["${f}"]`), ...edges.map(([a, b]) => `  ${id(a)} --> ${id(b)}`), '```', '', '| Feature | Every file it leans on | Tested by |', '|---|---|---|', ...feats, END].join('\n');
}
function draw() { const d = existsSync(DEPS) ? read(DEPS) : TEMPLATE[DEPS], a = d.indexOf(START), b = d.indexOf(END), next = a < 0 || b < 0 ? `${d.trimEnd()}\n\n${drawn()}\n` : d.slice(0, a) + drawn() + d.slice(b + END.length); if (next !== d) writeFileSync(DEPS, next); }
function maps() {
  const bad = [], all = files(), every = features(), feats = every.filter((x) => !x.got.Removed), map = uses();
  for (const n of json(RECORD, {}).features ?? []) if (!every.some((x) => x.name === n)) bad.push(`${FEATURES}: "${n}" was there when the person last said yes, and is gone. Put it back, or keep its heading with - Removed: "their words"`);
  if (!feats.length) bad.push(`${FEATURES}: no features written down yet`);
  for (const x of feats) {
    for (const n of NEED) if (!x.got[n] || /^(todo|\.\.\.|tbd)/i.test(x.got[n])) bad.push(`${FEATURES}: "${x.name}" does not say "${n}"`);
    if (x.got.Files && !x.files.length) bad.push(`${FEATURES}: "${x.name}" needs its files between backticks, like \`app.js\``);
    for (const w of (x.got.Files ?? '').replace(/`[^`]*`/g, ' ').split(/[\s,]+/)) if (all.includes(w)) bad.push(`${FEATURES}: "${x.name}" names ${w} without backticks, so it is not being watched`);
    if (x.got.Tests && !x.tests.length && !/^by hand:\s*\S/i.test(x.got.Tests)) bad.push(`${FEATURES}: "${x.name}" needs its test file between backticks, or "by hand: why no test can do it"`);
    for (const f of x.tests) if (!all.includes(f) || !isTest(f)) bad.push(`${FEATURES}: "${x.name}" says ${f} tests it, and that is not a test file here`);
    for (const f of x.files) if (!all.includes(f)) bad.push(`${FEATURES}: "${x.name}" names ${f}, which is not there`);
  }
  for (const f of rows().flatMap((r) => [...r.change, ...r.affects])) if (!all.includes(f)) bad.push(`${DEPS}: names ${f}, which is not there`);
  const known = new Set([...feats.flatMap((x) => closure(x.files, map)), ...rows().flatMap((r) => [...r.change, ...r.affects])]);
  for (const f of app()) if (CODE.test(f) && !known.has(f)) bad.push(`${f}: no feature uses it and no row explains it. Add it to a feature, or a row to ${DEPS}, or delete it`);
  if (!existsSync(DEPS) || !read(DEPS).includes(drawn())) bad.push(`${DEPS}: the drawn part is out of date. Run: maps --write, then read the rows above it`);
  return bad;
}
/** Features whose proof is missing, or was made before something they lean on changed. */
function stale() {
  const got = json(RECORD, {}).proof ?? {}, map = uses();
  return features().filter((x) => !x.got.Removed).map((x) => { const shots = Object.entries(got[x.name]?.shots ?? {}), lost = shots.filter(([f, h]) => !existsSync(f) || sha(readFileSync(f)) !== h).map(([f]) => `${f} is gone or changed`), now = Object.fromEntries(around(x, map).filter(existsSync).map((f) => [f, sha(readFileSync(f))])), was = got[x.name]?.files; const why = !was ? ['never seen working'] : [...lost, ...[...new Set([...Object.keys(now), ...Object.keys(was)])].filter((f) => now[f] !== was[f])]; return { ...x, why, near: !!was && !lost.length && !why.some((f) => closure(x.files, map).includes(f) || !existsSync(f)) }; }).filter((x) => x.why.length);
}
const tell = (x, why) => console.log(`\n${x.name}\n  why:   ${why}\n  reach: ${x.got.Reach ?? '?'}\n  try:   ${x.got.Try ?? '?'}\n  tests: ${x.got.Tests ?? '?'}\n  proof: ${x.got.Proof ?? '?'}`);
function impact(given) {
  const list = given.map((f) => posix.normalize(relative('.', f)));
  for (const f of list) if (!existsSync(f)) console.log(`(${f} is not there yet)`);
  const map = uses();
  if (!list.length) { const s = stale(); if (!s.length) return console.log('Nothing to try again: every feature was seen working on these files.'); const own = s.filter((x) => !x.near), near = s.filter((x) => x.near); if (own.length) console.log(`${own.length} feature(s) to try again on the real thing, with a picture of each:`); own.forEach((x) => tell(x, x.why.join(', '))); if (near.length) console.log(`\n${near.length} more share a page with what changed. Their own part did not change, so open their new pictures, look, and give the proof again:\n  ${near.map((x) => `${x.name} (${x.why.join(', ')})`).join('\n  ')}`); return; }
  const hit = features().map((x) => [x, closure(x.files, map).filter((f) => list.includes(f))]).filter(([, h]) => h.length);
  const lone = !features().some((x) => around(x, map).some((f) => list.includes(f))); console.log(hit.length || !lone ? `Changing ${list.join(', ')} touches ${hit.length} feature(s):` : 'No feature leans on that. Is it in the feature map?'); hit.forEach(([x, h]) => tell(x, h.join(', '))); const sits = features().filter((x) => !x.got.Removed && !hit.some(([y]) => y.name === x.name) && around(x, map).some((f) => list.includes(f))); if (sits.length) console.log(`\nThese share a page with it, so their pictures go stale too and must be looked at again: ${sits.map((x) => x.name).join(', ')}`);
  for (const r of rows()) if (r.change.some((f) => list.includes(f)) && r.note) console.log(`\nWritten by hand: ${r.change.join(', ')}: ${r.note}`);
}

/* ---------- past mistakes ---------- */
function faults() {
  const list = json(FIXES, []), bad = [], here = [...files(), ...leaned().filter((f) => !f.includes('.env'))];
  const copy = () => { const box = mkdtempSync(join(tmpdir(), 'guard-')); for (const f of here) { mkdirSync(dirname(join(box, f)), { recursive: true }); cpSync(f, join(box, f)); } if (existsSync('node_modules')) symlinkSync(resolve('node_modules'), join(box, 'node_modules')); spawnSync('git', ['init', '-q'], { cwd: box }); return box; };
  const run = (box, by) => { const r = ['brand', 'maps', 'signs'].includes(by) ? spawnSync(process.execPath, [G + 'guard.mjs', by], { cwd: box, encoding: 'utf8' }) : spawnSync(by, { cwd: box, encoding: 'utf8', shell: true }); return { ok: r.status === 0, out: `${r.stdout}${r.stderr}` }; };
  const calm = new Map();
  for (const c of list) {
    const name = `"${c.rule ?? c.said ?? '?'}"`;
    if (!c.said || !c.rule) { bad.push(`${FIXES}: ${name} needs "said" and "rule"`); continue; }
    if (c.judgement) continue; // a matter of taste: the reviewer is given it instead
    if (!c.by || !c.expect || !c.fault?.file) { bad.push(`${name}: nothing enforces it. Give it "by", "expect" and "fault", or "judgement" with the reason no check can see it`); continue; }
    if (!calm.has(c.by)) { const box = copy(); calm.set(c.by, run(box, c.by)); rmSync(box, { recursive: true, force: true }); }
    if (!calm.get(c.by).ok) { bad.push(`${name}: "${c.by}" already fails with no mistake put in`); continue; }
    const box = copy(), file = join(box, c.fault.file), was = existsSync(file) ? read(file) : '';
    if (c.fault.find && !was.includes(c.fault.find)) bad.push(`${name}: the old mistake no longer fits ${c.fault.file}, write it again`);
    else { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, c.fault.find ? was.replace(c.fault.find, () => c.fault.replace ?? '') : was + '\n' + (c.fault.add ?? '')); const r = run(box, c.by); if (r.ok) bad.push(`${name}: the mistake was put back and "${c.by}" did not notice`); else if (!r.out.includes(c.expect)) bad.push(`${name}: something failed, but not for this reason. Expected to read: ${c.expect}`); }
    rmSync(box, { recursive: true, force: true });
  }
  return bad;
}

/* ---------- the gate ---------- */
const saved = () => json(RECORD, {}), keep = (x) => writeFileSync(RECORD, JSON.stringify({ ...saved(), ...x }, null, 1) + '\n');
const has = (s, now = version()) => saved()[s]?.version === now;
function open() { const now = version(), out = []; if (!has('checked', now)) out.push('the checks have not passed on this version'); const s = stale(); if (s.length) out.push(`no fresh proof for: ${s.map((x) => x.name).join(', ')}`); if (!has('reviewed', now)) out.push('nobody who did not make it has accepted this version'); if (!has('approved', now)) out.push(`the person has not said yes to this version${json(LOCK)?.yes?.proposed ? ', and it has a look they have only been offered' : ''}`); return out; }

const TEMPLATE = {
  [G + 'brand.md']: '# The look\n\nThe words. The exact values are in brand.lock.json, written by `lock`. If a check fails, change the screen, not the lock.\n\n| Part | Rule | Why |\n|---|---|---|\n\n## What makes it ours\n\n## Parts to build from\n\n## Where it came from\n',
  [FEATURES]: '# What it does\n\nOne entry for each thing a person can do. Written before it is built.\n\n<!--\n## Name of the feature\n- Asked: "their words"\n- Files: `the files it starts from`\n- Built from: which parts in brand.md it uses\n- Reach: how a person gets there\n- Try: what to do on the real thing, step by step, and what to try to break\n- Tests: `test/the-file.test.js`, or by hand: why no test can do it\n- Proof: what must be in the picture\n-->\n',
  [DEPS]: '# What affects what\n\nWritten by hand: links the code does not show, such as a server address, a database, a second app that must match.\n\n| If you change | It affects | What to look at |\n|---|---|---|\n',
  [FIXES]: '[]\n', [G + 'state.md']: '# Where it stands\n\n## Works, and how it was seen\n\n## Not checked\n\n## Asked for, not done yet\n\n## Waits on the person\n\n## Next action\n', [G + 'log.md']: '# Log, only ever added to\n',
};
const [cmd = 'status', ...rest] = process.argv.slice(2), atCode = cmd === 'reviewed' && rest.includes('--at') ? rest.splice(rest.indexOf('--at'), 2)[1] ?? '' : '', words = rest.join(' ').trim(), report = (name, bad) => { if (bad.length) { console.error(`${name}: ${bad.length} to fix\n  ${bad.slice(0, 40).join('\n  ')}`); process.exitCode = 1; } else console.log(`${name}: fine`); return !bad.length; };
if (cmd === 'init') {
  mkdirSync(G, { recursive: true }); for (const [f, t] of Object.entries(TEMPLATE)) if (!existsSync(f)) { writeFileSync(f, t); console.log('made ' + f); }
  if (!existsSync(LOCK)) writeFileSync(LOCK, JSON.stringify({ about: 'reserved: {"--accent": [".main"]} keeps a colour for those parts. never: ["amazing"] bans words people would read. chosen: {"👍 😂": "reactions people can pick"} keeps something `signs` refuses, by the thing itself or by file.', reserved: {}, never: [], chosen: {} }, null, 1) + '\n'); const ig = existsSync('.gitignore') ? read('.gitignore') : ''; if (!ig.includes('guard/shots/')) writeFileSync('.gitignore', `${ig}${ig && !ig.endsWith('\n') ? '\n' : ''}guard/shots/\n`); if (!existsSync(SCREENS)) { writeFileSync(SCREENS, JSON.stringify({ about: 'Every screen and every state of it. See references/try-it.md. No screens at all, such as a phone app or a script: {"none": "why"}', folder: '.', screens: [] }, null, 1) + '\n'); console.log('made ' + SCREENS); } mkdirSync(G + 'shots', { recursive: true }); draw();
} else if (cmd === 'impact') impact(rest);
else if (cmd === 'brand') report('brand', brand());
else if (cmd === 'signs') report('signs', badSigns());
else if (cmd === 'lock') { const p = rest[0] === '--proposed', w = p ? rest.slice(1).join(' ').trim() : words; if (!w) stop(p ? 'Say why the look needs this.' : 'Give the words the person really wrote.'); if (!ours()) stop('guard/brand.md says nothing, or too little, under "## What makes it ours". Write what only this app has, and have someone who did not make it agree, before the look is locked. The guard keeps whatever you lock, also when it could be anybody\'s.'); const b = badSigns(); if (b.length) stop(`NOT LOCKED. These look as if nobody chose them:\n  ${b.slice(0, 20).join('\n  ')}`); lockLook(w, p); console.log(p ? 'PROPOSED. `show` puts your reason in front of the person. It becomes the look only when they approve this version.' : 'The look is locked as it is now.'); }
else if (cmd === 'maps') { if (rest[0] === '--write') draw(); report('maps', maps()); }
else if (cmd === 'faults') report('faults', faults());
else if (cmd === 'check') {
  draw(); const before = version(); let ok = [report('brand', brand()), report('signs', badSigns()), report('maps', maps()), report('faults', faults())].every(Boolean);
  if (rest.length) { const r = spawnSync(rest.length > 1 ? rest[0] : words, rest.slice(1), { stdio: 'inherit', shell: rest.length === 1 }); if (r.status !== 0) { ok = false; console.error(`your own tests: failed (${words})`); } }
  const scr = json(SCREENS), plan = scr ?? {};
  if (plan.none) console.log(`screens: not opened, because: ${plan.none}`); else if (scr?.screens?.length) { const r = spawnSync(process.execPath, [G + 'screens.mjs'], { stdio: 'inherit' }); if (r.status !== 0) ok = false; }
  else { ok = false; console.error(`screens: none are listed in ${SCREENS}. List them, or say {"none": "why this project has none"}`); }
  if (!ok || version() !== before) keep({ checked: null }); if (!ok) stop('NOT CHECKED.'); const yes = saved().look, rules = json(LOCK); if (yes) keep({ look: { ...yes, reserved: { ...rules.reserved, ...yes.reserved }, never: [...new Set([...(yes.never ?? []), ...(rules.never ?? [])])] } }); // a rule only tightens, so it needs no yes. Loosening it later does
  if (version() !== before) stop('NOT CHECKED: files changed while the checks ran. Run it again.');
  keep({ checked: { version: before, on: today(), ran: words || '', screens: plan.none ? `not opened: ${plan.none}` : scr?.screens?.length ? 'opened' : '' } }); console.log(`Checked: ${before}${rest.length ? '' : '. No tests of your own were run'}`);
} else if (cmd === 'proof') {
  const at = rest.indexOf('--saw'), saw = at < 0 ? '' : rest.slice(at + 1).join(' ').trim(), [name, ...shots] = at < 0 ? rest : rest.slice(0, at), x = features().find((f) => f.name === name);
  if (!x) stop(`No feature called "${name}". There are: ${features().map((f) => f.name).join(', ') || 'none'}`); if (!shots.length || !saw) stop('Give at least one picture (or saved output), and --saw with what you saw when you opened it.');
  for (const s of shots) { const r = posix.normalize(relative('.', s)); if (!r.startsWith('..') && !r.startsWith('/') && !/^guard\/(shots|proof)\//.test(r)) stop(`${s} lies among the project's own files. Save pictures in guard/shots/, which is never part of the app.`); }
  const lean = around(x, uses()).filter(existsSync), newest = Math.max(...lean.map((f) => statSync(f).mtimeMs));
  for (const s of shots) { if (!existsSync(s) || !statSync(s).size) stop(`${s} is missing or empty.`); const h = readFileSync(s).subarray(0, 12).toString('latin1'), pic = /^(\x89PNG|\xff\xd8\xff|GIF8|RIFF....WEBP)/s.test(h); if (!pic && !(/\.(txt|log|json)$/.test(s) && /\boutput\b/i.test(x.got.Proof))) stop(`${s} is not a picture. Saved text counts only for a feature whose "Proof" says output.`); if (statSync(s).mtimeMs < newest) stop(`${s} is older than the code it shows. Take it again.`); }
  mkdirSync(G + 'proof', { recursive: true }); const slug = `${name.toLowerCase().replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'feature'}-${sha(name).slice(0, 6)}`, keepers = shots.map((s, i) => [readFileSync(s), `${G}proof/${slug}-${i + 1}${extname(s)}`]); for (const f of readdirSync(G + 'proof')) if (new RegExp(`^${slug}-\\d+\\.`).test(f)) rmSync(`${G}proof/${f}`); for (const [b, f] of keepers) writeFileSync(f, b);
  keep({ proof: { ...saved().proof, [name]: { on: today(), saw, shots: Object.fromEntries(keepers.map(([b, f]) => [f, sha(b)])), files: Object.fromEntries(lean.map((f) => [f, sha(readFileSync(f))])) } } }); console.log(`Proof kept for "${name}".`);
} else if (cmd === 'version') console.log(looked());
else if (cmd === 'reviewed' || cmd === 'approved') {
  if (!words) stop(cmd === 'approved' ? 'Give the words the person really wrote.' : 'Give the verdict of the reviewer.'); if (cmd === 'reviewed' && !/^accept(ed)?\b/i.test(words)) stop('REFUSED: only an ACCEPT opens this. Fix what was rejected and ask again.');
  const need = open().slice(0, 9).filter((m) => !/person has not|(?:nobody who)/.test(m)); if (cmd === 'approved' && !has('reviewed')) need.push('nobody who did not make it has accepted this version'); if (cmd === 'approved' && !need.length && !has('shown')) need.push('this version was never shown to the person. A yes to a plan, or to an earlier version, is not a yes to this one. Run: show, send them the page, and wait for their answer');
  if (cmd === 'reviewed' && !atCode) need.push('nobody said which version was looked at. The reviewer runs `node guard/guard.mjs version` before starting and gives that code with the verdict: reviewed "ACCEPT, by whom" --at <code>');
  else if (cmd === 'reviewed' && atCode !== looked()) need.push(`the reviewer looked at ${atCode}, and the files are no longer that. Something changed after the review, or a loose file lies on one side only. Have the reviewer look at what changed and give the code they get then`);
  if (need.length) stop(`REFUSED: ${need.join('; ')}.`); if (cmd === 'approved') { const l = json(LOCK); if (l.yes?.proposed) writeFileSync(LOCK, JSON.stringify({ ...l, yes: { on: today(), words } }, null, 1) + '\n'); keep({ features: features().filter((x) => !x.got.Removed).map((x) => x.name), look: json(LOCK) }); }
  keep({ [cmd]: { version: version(), on: today(), words, ...(cmd === 'reviewed' ? { at: atCode } : {}), ...(cmd === 'approved' ? { kept: kept(), proof: Object.fromEntries(Object.entries(saved().proof ?? {}).map(([k, v]) => [k, v.shots])) } : {}) } }); console.log(`${cmd}: ${version()}`);
} else if (cmd === 'show') {
  const need = open().filter((m) => !/person has not/.test(m)); if (need.length) stop(`REFUSED: ${need.join('; ')}.`);
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]), rec = saved().proof ?? {}, before = saved().approved?.proof ?? {}, look = json(LOCK), fresh1 = news(), ran = saved().checked, open1 = /^## Not checked[ \t]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(existsSync(G + 'state.md') ? read(G + 'state.md') : '')?.[1].trim();
  const cards = features().filter((x) => !x.got.Removed && rec[x.name]).map((x) => ({ x, r: rec[x.name], fresh: JSON.stringify(rec[x.name].shots) !== JSON.stringify(before[x.name]) })).sort((a, b) => b.fresh - a.fresh);
  const card = ({ x, r, fresh }) => `<section><h2>${esc(x.name)}${fresh ? ' <small>new or changed</small>' : ''}</h2><p>You asked: ${esc(x.got.Asked)}</p>${Object.keys(r.shots).map((f) => (/\.(txt|log|json)$/.test(f) ? `<pre>${esc(read(f).slice(0, 4000))}</pre>` : `<img alt="${esc(r.saw)}" src="data:image/${extname(f).slice(1).replace('jpg', 'jpeg')};base64,${readFileSync(f).toString('base64')}">`)).join('')}</section>`;
  mkdirSync(G + 'shots', { recursive: true }); writeFileSync(G + 'shots/show.html', `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>To look at</title><style>body{font:16px system-ui,sans-serif;margin:0;padding:16px;background:#fff;color:#222}img{max-width:min(100%,420px);border:1px solid #ccc;margin:0 8px 8px 0;vertical-align:top}small{font-weight:normal;background:#eee;padding:2px 6px}pre{white-space:pre-wrap;background:#f4f4f4;padding:8px}</style><h1>To look at before you say yes</h1>${fresh1.length ? `<h2>New in the look, not approved yet</h2><ul>${fresh1.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>` : look.yes?.proposed ? '<h2>New in the look, not approved yet</h2>' : '<p>No new colour, size, picture or movement.</p>'}${look.yes?.proposed ? `<p>${esc(look.yes.proposed)}</p>` : ''}${kept().map((x) => `<li>${esc(x.k)}${x.now.join() === x.k ? '' : `: ${esc(x.now.join(', '))}`}. Why: ${esc(x.why)}${JSON.stringify(x) === JSON.stringify((saved().approved?.kept ?? []).find((y) => y.k === x.k)) ? '' : ' <small>new or changed</small>'}</li>`).join('').replace(/^(?=.)/, '<h2>Often a sign that nobody chose it, kept on purpose here</h2><ul>').replace(/(?<=.)$/, '</ul>')}<h2>What makes it yours</h2><p>${esc(ours() || 'Nothing was written down. Ask.')}</p><h2>Who tried to refuse it</h2><p>${esc(saved().reviewed.words)}</p><h2>Not checked</h2><p>${esc(open1 || 'Nothing was written down as unchecked. Ask.')}${Object.entries(json(SCREENS)?.unpressed ?? {}).map(([k, why]) => ` No check presses ${esc(k)}: ${esc(why)}.`).join('')}${ran.ran ? '' : ' The project has no tests of its own that were run.'}${/^not/.test(ran.screens) ? ` Screens were ${esc(ran.screens)}.` : ''}</p>${cards.map(card).join('')}`);
  keep({ shown: { version: version(), on: today() } }); console.log('Made guard/shots/show.html, one file with every picture in it.\nSend it to the person with one question, and END YOUR MESSAGE HERE. Only an answer that comes after this page can go into: approved "..."');
} else if (cmd === 'status') { const o = open(); if (o.length) stop(`NOT READY\n  ${o.join('\n  ')}`); const c = saved().checked; console.log(`READY: checked, seen working, reviewed and approved, all on exactly these files.${c.ran ? '' : ' But no tests of its own were ever run.'}${/^not/.test(c.screens) ? ` Screens were ${c.screens}.` : ''}`); }
else stop('Commands: init, impact, brand, signs, lock, lock --proposed, maps, faults, check, proof, version, reviewed, show, approved, status');

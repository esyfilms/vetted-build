#!/usr/bin/env node
// Does the checker work on this computer? Makes a tiny plant app in a temporary folder, checks it,
// then breaks it in six ways and sees each one caught. Then sums up a made-up round of work. Nothing outside that folder is touched.
//   node test/works.mjs
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scripts = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills', 'vetted-build', 'scripts');
const all = mkdtempSync(join(tmpdir(), 'vetted build ')), box = join(all, 'plants'); mkdirSync(box); // a space in the path, on purpose
const round = join(scripts, '..', '..', 'lead-session', 'scripts', 'round.mjs');
const put = (f, t) => { mkdirSync(dirname(join(box, f)), { recursive: true }); writeFileSync(join(box, f), t); };
const run = (...a) => { const r = spawnSync(process.execPath, a, { cwd: box, encoding: 'utf8', timeout: 240000 }); return { ok: r.status === 0, out: `${r.stdout}${r.stderr}` }; };
let bad = 0; const say = (ok, what, out = '') => { console.log(`${ok ? 'ok    ' : 'FAILED'} ${what}`); if (!ok) { bad++; console.log(out.trim().split('\n').slice(-25).map((l) => '       ' + l).join('\n')); } };

const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Plants</title><link rel="icon" href="data:,"><link rel="stylesheet" href="style.css"></head>
<body><main><h1>Plants</h1><label for="name">Name</label><input id="name"><button id="add" class="main">Add plant</button><p id="note" role="status"></p><ul id="list"></ul></main><script type="module" src="app.js"></script></body></html>
`;
const css = `:root { --ink: #1f2a24; --paper: #f6f3ea; --accent: #1d5c3f; }
@media (prefers-color-scheme: dark) { :root { --ink: #f6f3ea; --paper: #1f2a24; --accent: #a9d8bd; } }
body { margin: 0; background: var(--paper); color: var(--ink); font: 16px system-ui, sans-serif; }
main { padding: 16px; }
label { display: block; }
input, button { font: inherit; min-height: 48px; padding: 8px; box-sizing: border-box; border: 1px solid var(--ink); background: var(--paper); color: var(--ink); }
input { width: 100%; margin-bottom: 8px; }
.main { background: var(--accent); color: var(--paper); }
li { margin-bottom: 8px; }
`;
const app = `const saved = JSON.parse(localStorage.getItem('plants') || '[]');
const list = document.getElementById('list'), box = document.getElementById('name'), note = document.getElementById('note');
function draw() { localStorage.setItem('plants', JSON.stringify(saved)); list.replaceChildren(...saved.map((name, i) => { const row = document.createElement('li'), b = document.createElement('button'); b.textContent = 'Remove'; b.onclick = () => { saved.splice(i, 1); draw(); note.textContent = name + ' is gone'; }; row.append(name + ' ', b); return row; })); }
document.getElementById('add').onclick = () => { const name = box.value.trim(); if (!name) { note.textContent = 'Give it a name first'; return; } saved.push(name); box.value = ''; note.textContent = ''; draw(); };
draw();
`;
const screens = { folder: '.', data: "if (!localStorage.getItem('plants')) localStorage.setItem('plants', '[\"Fern\"]')", screens: [
  { feature: 'Add a plant', name: 'added and kept', path: '/', do: [['type', 'Name', 'Basil'], ['tap', 'Add plant'], ['reload']], expect: 'Basil', maxTaps: 1, maxThings: 9 },
  { feature: 'Add a plant', name: 'no name', path: '/', do: [['tap', 'Add plant']], expect: 'Give it a name first' },
  { feature: 'Remove a plant', name: 'removed', path: '/', do: [['tap', 'Remove']], expect: 'Fern is gone' }] };
const entry = (name, files, id) => `\n## ${name}\n- Asked: "${name.toLowerCase()}"\n- Files: \`${files}\`\n- Built from: input, button\n- Reach: the first page\n- Try: an empty name, two the same\n- Tests: by hand: this is a made-up app\n- Proof: the list after a reload\n`;

try {
  spawnSync('git', ['init', '-q'], { cwd: box });
  put('index.html', page); put('style.css', css); put('app.js', app);
  for (const f of ['guard.mjs', 'screens.mjs']) { mkdirSync(join(box, 'guard'), { recursive: true }); cpSync(join(scripts, f), join(box, 'guard', f)); }
  let r = run('guard/guard.mjs', 'init'); say(r.ok, 'sets itself up in a new project', r.out);
  put('guard/screens.json', JSON.stringify(screens, null, 1));
  put('guard/features.md', '# Features\n' + entry('Add a plant', 'app.js`, `index.html`, `style.css') + entry('Remove a plant', 'app.js'));
  r = run('guard/guard.mjs', 'lock', 'yes, made-up test'); say(!r.ok, 'refuses to lock a look nobody described', r.out);
  put('guard/brand.md', '# Look\n\n## What makes it ours\nDark green ink on seed-packet paper, one plain list like a label on a pot, and square corners like a wooden tag.\n');
  r = run('guard/guard.mjs', 'lock', 'yes, made-up test'); say(r.ok, 'locks the look', r.out);
  run('guard/guard.mjs', 'maps', '--write');
  r = run('guard/guard.mjs', 'check', 'node --version'); say(r.ok, 'the good app passes the whole check, in a real browser', r.out);

  // Each break gets its own copy, on one size, three at a time.
  const runIn = (cwd, a) => new Promise((done) => { let out = ''; const p = spawn(process.execPath, a, { cwd, timeout: 240000 }); p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; }); p.on('close', (code) => done({ ok: code === 0, out })); });
  const look = ['guard/screens.mjs'];
  const breaks = [
    ['catches a dead button', 'app.js', app, "saved.splice(i, 1); draw(); note.textContent = name + ' is gone';", '', /changed nothing|nothing changed|changes nothing/i, look],
    ['catches a button nobody tries', 'index.html', page, '<p id="note"', '<button>Share</button><p id="note"', /Share/, look],
    ['catches a lost entry', 'app.js', app, "localStorage.setItem('plants', JSON.stringify(saved)); ", '', /Basil/, look],
    ['catches a page that scrolls sideways', 'style.css', css, 'main { padding: 16px; }', 'main { padding: 16px; min-width: 900px; }', /sideways/i, look],
    ['catches a tiny button', 'style.css', css, 'li { margin-bottom: 8px; }', 'li { margin-bottom: 8px; } li button { min-height: 0; padding: 0; }', /small to tap/i, look],
    ['catches a colour nobody approved', 'style.css', css, 'label { display: block; }', 'label { display: block; color: #ff00aa; }', /ff00aa/i, ['guard/guard.mjs', 'brand']]];
  const one = async ([what, file, good, from, to, expect, cmd], n) => {
    if (!good.includes(from)) return say(false, `${what}: the test itself is out of date`);
    const copy = join(all, `broken ${n}`); cpSync(box, copy, { recursive: true });
    writeFileSync(join(copy, file), good.replace(from, () => to));
    writeFileSync(join(copy, 'guard', 'screens.json'), JSON.stringify({ ...screens, sizes: { phone: [402, 874] } }));
    const r = await runIn(copy, cmd); say(!r.ok && expect.test(r.out), what, r.ok ? 'It passed, and should not have.' : r.out);
  };
  let next = 0; await Promise.all([0, 1, 2].map(async () => { while (next < breaks.length) { const n = next++; await one(breaks[n], n); } }));

  // The look back after a round: sums up a record, and refuses a lessons file that is out of order.
  const rec = join(all, 'abc.jsonl'), notes = join(all, 'lessons.md'), row = (type, sec, content, usage) => JSON.stringify({ type, timestamp: `2026-01-01T10:00:${sec}.000Z`, message: { id: 'same answer', content, usage } });
  const again = [1, 2].flatMap((n) => [row('assistant', `0${n}`, [{ type: 'tool_use', id: `${n}`, name: 'Bash', input: { command: 'npm test' } }], { output_tokens: 7 }), row('user', `3${n}`, [{ type: 'tool_result', tool_use_id: `${n}`, content: 'no such script', is_error: true }])]);
  writeFileSync(rec, [row('user', '00', 'Build me a plant app'), ...again, 'half a line {'].join('\n'));
  process.env.VETTED_LESSONS = notes;
  r = run(round, rec); say(r.ok && /2 times: npm test/.test(r.out) && /not 0: 2/.test(r.out) && /wrote 7,/.test(r.out) && /Build me a plant app/.test(r.out), 'sums up a round of work', r.out);
  const good = '# Lessons\n\n## Now\n- **Do it once.** For: lead. Waste: 9 minutes. Count: times, 4. Last: new.\n\n## Taken out\n\n## Rounds\n- abc\n';
  writeFileSync(notes, good); r = run(round, 'check'); const fine = r.ok;
  writeFileSync(notes, good.replace('Count: times, 4. ', '')); r = run(round, 'check'); say(fine && !r.ok && /Count/.test(r.out), 'keeps the lessons file in order', r.out);
} finally { rmSync(all, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
console.log(bad ? `\n${bad} did not work on this computer.` : '\nEverything works on this computer.');
process.exit(bad ? 1 : 0);

#!/usr/bin/env node
// Where did a round's time and tokens go? Reads the records Claude Code keeps on this computer. Changes nothing, sends nothing.
//   node round.mjs                   the newest sessions of this folder, and which were already reviewed
//   node round.mjs <session.jsonl>   that session and every agent it started, in short
//   ... --since <time>               only what came after that moment, for example 2026-12-30T10:00Z
//   ... --steps                      one short line for every step, with its time. Works on one agent's record too
//   ... --step 02:42:47              the steps of that moment, whole, without pictures
//   node round.mjs check             is the lessons file in order?
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join } from 'node:path';

const args = process.argv.slice(2).filter((a) => a !== '--steps'), one = args.indexOf('--step'), moment = one < 0 ? '' : args.splice(one, 2)[1] || 'none', steps = process.argv.includes('--steps') || !!moment, at = args.indexOf('--since');
const since = at < 0 ? 0 : Date.parse(args[at + 1]); if (at >= 0) args.splice(at, 2);
if (Number.isNaN(since)) { console.error('--since needs a time, such as 2026-12-30T10:00Z'); process.exit(1); }
const lessons = process.env.VETTED_LESSONS || join(homedir(), '.vetted-build', 'lessons.md');
const known = existsSync(lessons) ? readFileSync(lessons, 'utf8') : '';
const part = (name) => (known.split(/^## /m).find((p) => p.startsWith(name)) || '').split('\n').filter((l) => l.startsWith('- '));

if (args[0] === 'check') {
  const wrong = [], live = part('Now');
  if (!known) wrong.push(`there is no file at ${lessons}`);
  else for (const h of ['Now', 'Taken out', 'Rounds']) if (!new RegExp(`^## ${h}\\s*$`, 'm').test(known)) wrong.push(`the heading "## ${h}" is missing`);
  if (live.length > 10) wrong.push(`${live.length} lessons under "Now". Ten at most: join two, or take the weakest out`);
  for (const l of live) {
    for (const f of ['For', 'Waste', 'Count', 'Last']) if (!l.includes(`${f}:`)) wrong.push(`no "${f}:" in: ${l.slice(0, 70)}`);
    if (l.length > 500) wrong.push(`longer than 500 letters: ${l.slice(0, 70)}`);
  }
  console.log(wrong.length ? wrong.join('\n') : `In order: ${live.length} lessons, ${part('Rounds').length} rounds.`);
  process.exit(wrong.length ? 1 : 0);
}

if (!args[0]) {
  const dir = join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude'), 'projects', process.cwd().replace(/[^A-Za-z0-9]/g, '-'));
  if (!existsSync(dir)) { console.log(`No record of a session in this folder (${dir}). Work from the plan, the log and git.`); process.exit(0); }
  const all = readdirSync(dir).filter((f) => f.endsWith('.jsonl')).map((f) => ({ f: join(dir, f), t: statSync(join(dir, f)).mtime })).sort((a, b) => b.t - a.t).slice(0, 5);
  for (const { f, t } of all) {
    const used = [...new Set([...readFileSync(f, 'utf8').matchAll(/(lead-session|super-build|vetted-build)\/(?:SKILL\.md|scripts)|"skill":\s*"(?:vetted-build:)?(lead-session|super-build|vetted-build)"/g)].map((m) => m[1] || m[2]))];
    console.log(`${t.toISOString()}  ${known.includes(basename(f, '.jsonl')) ? 'reviewed    ' : 'not reviewed'}  used ${used.join(', ') || 'none of these skills'}\n  ${f}`);
  }
  process.exit(0);
}

const short = (s, n = 110) => String(s).replace(/\s+/g, ' ').trim().slice(0, n);
const size = (c) => (typeof c === 'string' ? c.length : (c || []).reduce((n, p) => n + (p.type === 'text' ? p.text.length : 0), 0));
const words = (c) => (typeof c === 'string' ? c : (c || []).map((p) => p.text || '').join(' '));
const k = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1000 ? `${Math.round(n / 1000)}k` : `${n}`);
const list = (title, rows) => { if (rows.length) console.log(`  ${title}\n${rows.map((r) => `    ${r}`).join('\n')}`); };

const what = (c) => short(c.input.command || c.input.file_path || c.input.description || c.input.skill || JSON.stringify(c.input));
const step = (t, line) => { if (line && !moment) console.log(`${new Date(t).toISOString().slice(11, 19)}  ${line}`); };

function read(file, name) {
  if (steps && !moment) console.log(`\n${name}`);
  const calls = new Map(), use = new Map(), said = []; let first = 0, last = 0, idle = 0;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    let d; try { d = JSON.parse(line); } catch { continue; }
    if (d.type !== 'assistant' && d.type !== 'user') continue;
    const t = Date.parse(d.timestamp), m = d.message; if (!m || !(t >= since)) continue;
    if (moment && new Date(t).toISOString().slice(11, 19) === moment) {
      for (const p of typeof m.content === 'string' ? [{ text: m.content }] : m.content || []) { const whole = p.text || (p.input && JSON.stringify(p.input, null, 1).replace(/\\n/g, '\n')) || (p.type === 'tool_result' && words(p.content)); if (whole) console.log(`\n${name}, ${p.name || p.type || d.type}\n${whole.slice(0, 20000)}`); }
    }
    const gap = last ? t - last : 0; first ||= t; last = t;
    if (d.type === 'assistant') {
      if (m.usage) use.set(m.id, m.usage);                       // one answer is written on several lines, so count it once
      for (const p of m.content || []) {
        if (p.type === 'tool_use' || p.type === 'server_tool_use') calls.set(p.id, { tool: p.name, input: p.input || {}, t });
        const c = /_tool_result$/.test(p.type) && calls.get(p.tool_use_id);          // a tool that runs outside this computer, such as a second opinion
        if (c) Object.assign(c, { took: t - c.t, size: 0, outside: true });
        if (steps) step(t, p.type === 'text' ? `says: ${short(p.text, 160)}` : p.name ? `${p.name}: ${what({ input: p.input || {} })}` : c ? `answer from ${c.tool}, ${Math.round(c.took / 1000)} s` : '');
      }
    } else {
      const text = typeof m.content === 'string' ? m.content : (m.content || []).filter((p) => p.type === 'text').map((p) => p.text).join(' ');
      if (text && gap > 20000) idle += gap;                             // it had ended its turn, and a message woke it
      if (steps && text) step(t, `told: ${short(text, 160)}`);
      if (text && !d.isSidechain && !d.isMeta && !/^\s*(<|Base directory for this skill|This session is being continued)/.test(text)) said.push(short(text, 220));
      for (const p of Array.isArray(m.content) ? m.content : []) {
        const c = p.type === 'tool_result' && calls.get(p.tool_use_id);
        if (c) Object.assign(c, { took: t - c.t, size: size(p.content), failed: p.is_error, out: words(p.content) });
        if (c && steps) step(t, `  -> ${p.is_error ? 'FAILED ' : ''}${k(c.size)} letters, ${Math.round(c.took / 1000)} s`);
      }
    }
  }
  if (!first || steps) return;
  const all = [...calls.values()], sum = (key) => [...use.values()].reduce((n, u) => n + (u[key] || 0), 0);
  const count = (rows) => Object.entries(rows.reduce((o, r) => { o[r] = (o[r] || 0) + 1; return o; }, Object.create(null))).filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([w, n]) => `${n} times: ${w}`);
  console.log(`\n${name}\n  ${Math.round((last - first - idle) / 60000)} minutes at work, ${Math.round(idle / 60000)} waiting for a message, ${use.size} answers, wrote ${k(sum('output_tokens'))}, took in ${k(sum('input_tokens') + sum('cache_creation_input_tokens'))} new and ${k(sum('cache_read_input_tokens'))} again (tokens)`);
  list('The person said', said.slice(0, 12));
  list('Same file read more than once', count(all.filter((c) => c.tool === 'Read').map((c) => c.input.file_path + (c.input.offset ? ` from line ${c.input.offset}` : ''))));
  list('Same command more than once', count(all.filter((c) => c.tool === 'Bash').map((c) => short(c.input.command, 200))));
  const slow = all.filter((c) => c.took > 20000 && !c.outside).sort((a, b) => b.took - a.took), beside = (c) => slow.some((o) => o !== c && o.t < c.t + c.took && c.t < o.t + o.took);
  list('Longest waits', slow.slice(0, 6).map((c) => `${Math.round(c.took / 1000)} s${beside(c) ? ' (side by side with another, do not add up)' : ''}: ${what(c)}`));
  const far = all.filter((c) => c.outside).reduce((o, c) => { (o[c.tool] ||= []).push(c.took); return o; }, {});
  list('Outside tools, not from these skills', Object.entries(far).map(([n, w]) => `${n}: ${w.length} times, ${Math.round(w.reduce((a, b) => a + b, 0) / 60000)} minutes`));
  list('Longest answers from a tool', all.filter((c) => c.size > 12000).sort((a, b) => b.size - a.size).slice(0, 5).map((c) => `${k(c.size)} letters: ${what(c)}`));
  const failed = all.filter((c) => c.failed);
  list(`Failed, refused, or ended with a number that is not 0: ${failed.length}`, failed.slice(0, 12).map((c) => `${what(c)}\n      -> ${short(c.out, 200)}`));
}

const file = args[0], side = join(file.replace(/\.jsonl$/, ''), 'subagents');
if (!existsSync(file)) { console.error(`There is no file ${file}`); process.exit(1); }
read(file, `THE LEAD, session ${basename(file, '.jsonl')}`);
if (existsSync(side)) for (const f of readdirSync(side).filter((x) => x.endsWith('.jsonl')).sort((a, b) => statSync(join(side, a)).birthtimeMs - statSync(join(side, b)).birthtimeMs)) {
  const meta = join(side, f.replace('.jsonl', '.meta.json')), m = existsSync(meta) ? JSON.parse(readFileSync(meta, 'utf8')) : {};
  read(join(side, f), `AGENT ${m.agentType || ''} ${m.description || f}`);
}

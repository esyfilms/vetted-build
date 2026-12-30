# Vetted build

Three skills for Claude Code and Codex. They help an AI build an app that keeps its look, does what you asked for, and is really tried before you are told it is done. You do not need to know how to code.

| Skill | What it does |
|---|---|
| **vetted-build** | Holds the look still, writes down what you asked for in your own words, opens every screen in a real browser and refuses dead buttons, cut off words, tiny buttons and colours you never approved. Shows you pictures and waits for your yes |
| **super-build** | Decides how much care a job needs, what must be asked first, and what can never be undone without your yes |
| **lead-session** | Splits a big request between several agents, checks each part, and brings it back as one finished thing. After each round, one agent looks at what was wasted and the next round starts with the fix |

## What you need

- [Claude Code](https://code.claude.com/docs) or Codex, with your own account
- [Node](https://nodejs.org) 22 or newer
- Google Chrome or Microsoft Edge
- Git

## Install in Claude Code

Open a terminal and run these two lines, one after the other:

```bash
claude plugin marketplace add esyfilms/vetted-build
```

```bash
claude plugin install vetted-build@esyfilms
```

Then start a new session. This works for the Claude desktop app too.

## Install in Codex, or by hand

Paste this to your agent:

> Clone https://github.com/esyfilms/vetted-build into a temporary folder. Copy its three folders in `skills/` to my personal skills folder (`~/.codex/skills/` for Codex, `~/.claude/skills/` for Claude Code). If a folder with the same name is already there, stop and ask me. Then run `node test/works.mjs` in the clone, tell me what it said, and delete the clone.

Then start a new session. Use one way or the other, not both, or you will have every skill twice.

## See that it works on your computer

From a copy of this repo:

```bash
node test/works.mjs
```

It makes a tiny plant app in a temporary folder, checks it, breaks it in six ways, sees each one caught, and cleans up. It takes about a minute, and ends with "Everything works on this computer."

## Use it

Go to an empty folder, or your project, and say what you want in your own words:

> Build me an app where I can write down which plants I have and when I watered them. Use vetted-build.

It asks you a few questions and shows you pictures of how it could look. Nothing is built until you answer. When it is finished it shows you pictures of the real thing and asks again.

For something big, with several parts, say: "Use lead-session. You be the manager."

## It learns between rounds

After each round of work, one fresh agent looks at where the skills wasted time: the same thing done twice, waiting, a brief that left something out. It writes at most three short lessons in `.vetted-build/lessons.md` in your home folder, and the next round starts by reading them. The round after that counts whether each one helped, keeps it or takes it out.

- It never drops a check, a review or your yes to save time.
- The lessons stay on your computer and an update does not remove them. The skills themselves change only if you say yes.
- One look took about five minutes and 115,000 to 150,000 tokens in three trials, beside your work and not in its way. Skip it for tiny jobs.
- To start over, delete that file. To leave it out once, say "no look back this time".
- In Codex it works from the project's notes, because it cannot read Codex's own records.

## Update

```bash
claude plugin marketplace update esyfilms
```

```bash
claude plugin update vetted-build@esyfilms
```

A project keeps its own copy of the checker in its `guard/` folder. To renew it, ask: "Copy the newest vetted-build scripts into guard and run the check."

## Good to know

- **It costs more.** It checks and reviews a lot, so it takes longer and uses more of your plan than simply asking. In one small trial, about 60% more. For a quick little tool you may not need it.
- **It runs on your computer.** The checker starts your app and opens it in a browser, on made-up data. It sends nothing anywhere.
- **It cannot see everything.** It clicks with a mouse in Chrome: it is not a finger, not Safari, not a real phone. Links are not checked. On a page that moves by itself, such as one with a clock, a dead button can get past it. Try the finished thing yourself.
- **It works beside [Superpowers](https://github.com/obra/superpowers)**, but does not need it.

Ideas, not text or code, are owed to pstack by Lauren Tan and to Superpowers by Jesse Vincent. The full list is in [sources.md](skills/vetted-build/references/sources.md).

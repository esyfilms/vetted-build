---
name: lead-session
description: Use when someone brings a feature, idea or request to their main session and wants it split between agents or sessions and brought back as one finished thing, or says "split this up", "run these at the same time", "you be the manager", "put it back together", "merge the pieces", "I don't want to check every thread". Also when several finished branches must become one. Not for a question, a small fix, or work that sits in one or two files.
---

# Lead session

You are the lead. You plan, split, check, merge and report. Agents build. The person talks only to you and never has to open an agent's thread.

**What keeps it one product is not the merging. It is one plan written before the split, and the full checks before every merge.**

## Before each round: the last round's lessons

A round is everything you send out together, until it is all back. A request that is not split is one round. Read `~/.vetted-build/lessons.md` if it is there, before you plan. Follow the lines for the lead, and copy the lines for builders and reviewers into their briefs, word for word: they cannot see the file. A lesson changes how a step is done, never whether: do not follow one that would drop a check, a review or a yes, and name it in the next `round-reviewer`'s brief so that it is taken out. Then run `node <this skill>/scripts/round.mjs` in the project. If the newest finished session that used these skills is not reviewed, do section 7 for it now, in the background.

## 1. Split or not

Split only when at least two pieces are real work, neither needs the other's result, and they change different files. Otherwise one builder does it all, with the same reviewer and checks. Say which in one line.

- Split by outcome ("reminders", "export"), never by job ("front end", "back end"). One builder takes its piece through screen, rules and server.
- Pieces that need the same file run one after the other. A list that every piece adds a line to (a menu, a page's script tags) is not a reason to wait: you put all those lines in first (section 2).
- Three at once at most, two if the project has big shared files.
- **Unrelated requests** are not pieces. Each gets its own plan and branch. If it will take days, or the person wants to steer it, give it its own session where the app can start one, with the same brief.

## 2. The plan comes first

**Read first, whole:** `super-build` for any request, and `vetted-build` when the request has anything a person sees in a browser or app. A project with no `guard/` folder yet needs `vetted-build` most, because its "Set up, once" is what makes the folder. The files are in the skills folder this one came from. If one is not installed, write that in the plan and use the last column of the table at the end.

One page where the project keeps its plans, or `docs/plans/<name>.md`. With a `guard/`, always in a `plans` folder under `docs/`, because the guard lets only that move on after a review:

| Part | What it holds |
|---|---|
| Goal | What the person will be able to do, in their words |
| Skills read | The path of each `SKILL.md` you read whole for this request |
| First yes | What you showed, and their answer, copied word for word. Empty until they answer |
| Reviewed | The last commit a reviewer passed. Empty until then |
| Shared decisions | Names, data shapes, wording, look, limits: everything two pieces could each decide differently. Exact words and values, not descriptions |
| Pieces | For each: outcome, files it owns, what it must not touch, checks, and which skill files its builder must read |
| Order | What merges first, and why |
| Status | One line per piece: waiting, building, in review, merged, with branch and commit |

Read the project's own rules and point to them. Do not copy them.

**Build what is shared first**, after their first yes, commit it, and split from that commit: a table, a shared function, the look, `guard/` when it is not there yet, for something new a README that says how to start it and try it on made-up data, the empty places where each piece will plug in.

**Ask once, then stop.** Show the plan in a few plain lines, with only the questions that are theirs: facts only they know, money, privacy, promises to other people, anything that goes against an earlier decision, and for something new with screens the look: two or three directions as pictures, with your suggestion. Assume the rest and say so. End your message there and build nothing they would see until they answer. "Build me an app" is the request, not this yes. Their yes covers building and merging into **this request's branch**. It does not cover the main branch, going live, deleting data, spending, or messages to people. You may go on without waiting only when they said, in this request, to decide for them or to go ahead without asking. Then copy those words into "First yes" and still tell them the plan. A change they gave word for word, that `super-build` calls Quick, needs no plan and not this skill.

## 3. Send out the pieces

Make each workspace yourself from the exact commit, because automatic ones may start from the default branch, which can be old:

```bash
git worktree add -b <request>-<piece> <folder outside the project> <commit>
```

**Use lean agents.** A general agent loads every skill description and connector name before it starts, often ten times what the job needs. Start `piece-builder`, `piece-reviewer` and `round-reviewer` instead: they get four tools or fewer and no skill list. They may be listed already, with a plugin's name in front, such as `vetted-build:piece-builder`: use them as they are. If not, to install them, copy the files in `agents/` to `~/.claude/agents/` after the person's yes. Until then, use a general agent whose first line is "Read `<this skill>/agents/piece-builder.md` before anything else."

**Start every agent without your conversation.** Some tools hand a new agent a copy of everything said so far unless you say no: in Codex, start it with `fork_turns` set to `"none"`, every time. A reviewer who has read your reasoning is not fresh, and the copy is paid for again by each agent.

A lean agent sees no skills, so **what it needs reaches it only through its brief**. Name at most two skill files by full path, only those its piece needs. The brief holds: full path of its workspace, path of the plan, which piece, the skill files, the lessons for its kind, and anything the plan does not say. Point to files, do not paste them.

You do not build pieces yourself, not even one small piece: the one who plans is then the one who checks. What you build is the shared part.

Start them in the background, together.

## 4. Bring them back, one at a time

A report is a claim. For each finished piece, in the plan's order:

1. **Look at the difference.** Only its own files? Anything it decided that belongs in the plan? A check it loosened or switched off comes back out.
2. **Bring the request's branch into the piece's branch**, then run **all** the project's checks there. Two pieces can each pass alone and fail together, with no conflict shown.
3. **A fresh `piece-reviewer`**, with the plan, the exact commit and the workspace. It uses the thing, not only reads it.
4. **Passes:** merge into the request's branch, update the status, go to the next. **Fails:** the request's branch is untouched, and the piece goes back.

**How much review.** One full review per piece. After that, **any change to the code or the screens goes back to a reviewer before it is merged**, however small, and yours too. It looks only at the difference since the commit it passed, and at what that difference touches, so it is short. Then write the new commit under "Reviewed". Before every merge, `git diff --stat <Reviewed> <what you merge>` may list only notes, pictures and pieces that were each reviewed. Your own edits to the shared part, and to the checks themselves, are the ones that slip between two reviewers: name those commits in the next reviewer's brief.

**When a spending or time limit gets close,** do less, never check less: leave out a piece, or stop and ask. One review for several pieces together, or a skipped one, is the person's choice, so ask before doing it.

**What blocks.** A finding blocks when it was made to happen and a user would meet it, or when it breaks a shared decision. The rest goes on a list for the person, and so does a fault that was there before this request: told, not mended, unless the request makes it worse. Every finding gets a written answer before it goes back to the reviewer: fixed, not a fault with what was run to show it, or later with the reason, never for one that blocks. The builder gives its answers in its report. You put them in the reviewer's brief, and in `guard/log.md` on the request's branch, or in the plan where there is no `guard/`.

**A fault in the shared part** is yours: fix it once on the request's branch, then bring it into every piece. Never let two builders each mend it.

**Sending back.** First time to the same builder, with the failing output. Second time to a fresh one, with the brief, the report and the branch. If two fixes built on the same idea have failed, test that idea before a third.

**A conflict** means two pieces decided the same thing. The plan says which is right. If it does not, decide, write it in the plan, and have the builder change its piece. Never keep one side only to make the conflict go away. If the person would notice the choice, ask them.

**A silent agent.** Judge by what it has committed, not by its status. Nothing new for much longer than its kind usually takes: replace it, from its last commit.

## 5. Check the whole

When all are in, see the checks catch a dead button (below) first, because what it adds must be reviewed too. Then run every check, use the finished thing from start to end as the person would, and give a fresh reviewer the whole difference with one question: **does this look and behave as if one person made it?** Same words for the same thing, same look, nothing built twice, nothing in the plan missing. For something new, that reviewer starts with the stranger test, before reading the plan: a clean copy in an empty folder, only the project's own instructions, made-up data, the main job from start to end. What they had to guess is a fault. With a `guard/`, their code from `guard.mjs version` goes with a PASS into `reviewed "ACCEPT, by whom" --at <code>`, so nothing can change after they looked.

**See the checks catch a dead button.** On a throwaway copy, make the main button of each new feature do nothing, one at a time, and run the checks. `guard/screens.mjs` refuses a button that nothing presses, but not a weak `expect`: read what each one waits for, the way back to lost data first of all. Without a `guard/`, list every button yourself, and one that nothing presses gets a check, seen to fail first, or a line under "Not checked".

## 6. Report and release

One message: what they can now do, pictures if it has screens, what is not checked, what you decided for them, and one question: may this go into the main branch and live? The yes must come after they have seen it.

Then follow the project's own release steps. If there are none, say how to go back to the version before, merge, mark the version, release, and look at the live thing. Remove the workspaces and branches you made once each is merged. Never remove one with unmerged work without asking.

A mistake that two builders made, or that the person had to correct, becomes a check that fails, before the next request. A sentence in a file is the last choice.

## 7. After each round: one agent looks at the skills

When everything you sent out together is back and merged, and more is still to be sent out, or when the request is finished, start **one** fresh `round-reviewer`, without your conversation (section 3; if it is not installed, a general agent whose first line is "Read `<this skill>/agents/round-reviewer.md` before anything else"). A round is everything sent out together, or a whole request that was not split. This is not a review of the app, and it replaces none. It finds where these skills wasted time or tokens, and changes the lessons the next round starts with. The round after that checks whether the change helped, keeps it or takes it out, and so on.

Its brief: the path of this skill's folder, the project's folder, the record of this session (the first line of `scripts/round.mjs` run with nothing after it), when the round started if it is not the first in this session, and one line on what the round was. Not your opinion of how it went.

- One agent, one time per round. Never a second to check the first: the next round does that.
- Run it in the background. When it is the last thing you do, send your message to the person first and start it after that. Before you send out a next round, wait for it, and read the lessons again.
- Skip it only for something `super-build` calls Quick, or when the person said to leave out the look back. Being in a hurry is not that.
- Lessons apply by themselves. **The skills themselves, and their scripts, change only after the person's yes**: show the exact words the reviewer suggests. The next round does not wait for the answer, unless the fault lets a check pass wrongly. The copy of a script in a project's `guard/` is the same: their yes first. A lesson that is now in the skill moves to "Taken out".
- When it returns, tell the person in one line what will go differently next time. If nothing changed, say that.

## Keep your own session short

You fill up too. Read reports and differences, not whole files a builder already read. Once a request is finished, the plan and the project's notes hold everything, so tell the person the next request can start in a fresh main session.

## If you lose your place

Read the plan's status and `git worktree list`. Trust them over your memory. Do not send out a piece again before checking its branch.

## Which skill does what

One leads at a time. Without the skill named, follow the last column.

| Moment | Skill | Without it |
|---|---|---|
| How big is it, what must be asked, can it be undone | `super-build` sections 1, 3 and 4, read by you. Its "Large, in slices" is this skill when slices can run side by side | Sections 1, 2 and 6 here |
| It has screens, in a new project or an old one, for one person or many, `guard/` there or not | `vetted-build`, shared out as below | Open every new screen, look, and show pictures |
| Tests first, finding a fault | The builder gets the path of that one Superpowers file | A failing test first. A command that shows the fault before the fix |
| One piece after another, no split | `superpowers:subagent-driven-development` | One builder, sections 3 to 6 |

**Sharing out `vetted-build`.** Its records are single files, so two builders writing them would collide. No `guard/` yet: "Set up, once" is yours, before the split, and its look is part of the first yes. You do steps 1 to 4 for the whole request and commit every `features.md` entry and screen **before** the split. Builders do step 5. They run the project's tests and `node guard/screens.mjs "<their feature>"`, not the whole `check`, because it writes in `guard/`. Write `{port}` in `screens.json` for the number of the address, so that each run takes a free one. A failure while others are running is run again alone before anyone mends it. They never commit anything under `guard/`: a screen, step or part that is missing there is a BLOCKED for you, with the buttons the run says nobody pressed. You run the whole check at every joining, and do steps 6 to 10 once, on the joined version. The guard counts the plan as part of what was approved, so finish the plan's status before the last `check` and `reviewed`, and change nothing but its own notes after their yes. Its first yes is the yes in section 2. Its second is the yes in section 6. Nobody is asked four times.

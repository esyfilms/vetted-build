---
name: vetted-build
description: Use when someone starts an app, site or dashboard whose look they care about, asks for a new feature, redesign or fix in a project that has a guard/ folder, or says "stay on brand", "it's drifting", "it looks generic", "it looks AI made", "did you actually test this", "take screenshots", "why did this pass", "you broke something else", "I never asked for that" or "did you drop that". Works beside Superpowers. Not for one-off scripts or questions.
---

# Vetted build

Good habits are forgotten in a long project. A check that fails is not. So this skill does not mainly tell you how to work: it puts a **guard** in the project that holds six things still while everything else moves, and gives every new feature the same pass through it.

| Held still | Where | What refuses |
|---|---|---|
| The look | `guard/brand.md` in words, `brand.lock.json` in values | A colour, size, corner, shadow, gap, picture, floating thing or movement nobody approved |
| That someone chose it | `## What makes it ours` in `brand.md`, and `signs` | Emoji for pictures, stock words, the usual colour fades, and locking a look before writing what only this app has |
| What it does | `guard/features.md`, the feature map | A feature that does not say how to reach it, try it, which test covers it and what proves it |
| Every screen | `guard/screens.json`, opened and measured by `screens.mjs` | A feature no screen is opened for, a page that scrolls sideways, cut off or faint words, a covered or tiny button, a button that no step presses or that does nothing, more taps than agreed |
| What affects what | `guard/dependencies.md`, drawn from the code plus rows by hand | A file nobody can place, a map that is out of date |
| What the person corrected | `guard/corrections.json` | A past mistake that is put back and not noticed |

**With Superpowers installed**, the two run as one line, with two yeses from the person, not four:

| Superpowers | This skill, at the same moment |
|---|---|
| Brainstorming and its short design | Steps 1 to 4. The `features.md` entry, what `impact` said and the rivals go into that one design. **First yes** |
| Writing the plan, test-first code, debugging | Step 5. "Try", "Tests" and "Proof" are tasks in the plan |
| Verification and code review | Steps 6 to 8. Its reviewer reads the code, this one uses the app and looks at the pictures |
| Finishing the branch | Steps 9 and 10. **Second yes**, on pictures of the finished thing |

How to ask, plan, test first, debug, use worktrees and review code is Superpowers' work and is not repeated here. Where the two differ, this wins on three points. Never settle a product or look choice yourself and carry on in silence. The plan does not go to the person for its own yes: the first yes is to the design, in words and pictures they can follow, so write the plan and go on. And the menu for finishing the branch is not shown: step 9 asks one question that also says where the work will go, and their answer settles both. Without Superpowers, agree a short written plan first and write tests before code. `references/sources.md` says what came from where.

**Before you start,** read `~/.vetted-build/lessons.md` if it is there: what earlier rounds learned about working with these skills. It changes how a step is done, never whether.

## Set up, once

1. Read what the person gave you, all of it, and look in the folder: someone else may be working there. Say back who uses it, where, on which devices, how they will open it there, and what must never happen. An installed app and a web page are different answers. Ask only what changes the build, each with your suggestion.
2. Copy `scripts/guard.mjs` and `scripts/screens.mjs` into `guard/` and run `node guard/guard.mjs init`. Opening the screens needs Node 22 or newer, and Chrome or Edge. If the project already has a brand guide, maps or a log, move their content in, do not keep two.
3. **Find the look before building screens.** Read `references/look.md`. In short: study whole screen sets of real apps, let the person choose from pictures, build one real screen, let a fresh agent try to show that it could be anyone's app, write the rules in words, then `lock "their words"` after their yes. The lock keeps a dull look just as faithfully as a good one. This is where good-looking projects are won. Then add the two rules no list of values can hold, in `brand.lock.json`:
   `"reserved": {"--accent": [".main"]}, "never": ["amazing", "!"]`
   `reserved` keeps a colour for the parts named, however it is written. `never` is for words people read: page text, translation files and whole sentences in the code, written just as they should not appear. A single word in a variable gets past it.
4. **List every screen** in `guard/screens.json` (how: `references/try-it.md`), every state too: empty, full, refused, no signal, sign-in, and a step that presses each button. Agree limits you can count with the person, for example 9 things to tap and 2 taps for the commonest job, and put them in as `maxThings` and `maxTaps`. If you chose them yourself, say so under "Waits on the person".
5. Put `node guard/guard.mjs status &&` in front of the deploy and install commands, and everything else behind `node guard/guard.mjs check "npm test"`. That runs the whole guard, those tests, then every screen, and is "the check" below. A project with nothing to open in a browser says so in `screens.json`: `{"none": "why"}`, and that sentence is shown to the person. No deploy command yet? Write in `state.md` that it must start with `status`. Commit.

An existing project: write the maps from the code first, with `already there` under "Asked". Show the person the look as it is, and lock that. If `lock` refuses over something that is already there, do not change their app for it: name it in `chosen` with "already there, not decided yet", and ask them when they see it on the `show` page. If `guard/` is there but `node guard/guard.mjs version` prints a list of commands, not a code, its scripts are older than this skill: copy both in again as a change of its own, keeping any lines the project added, and run the check. The old ones take any code without looking. The first check will find old faults, and buttons nobody ever pressed: fix them as their own small change, or, if one must wait, skip it on that screen with the reason and put it under "Not checked". Then change things.

## The pass, for every feature and every change to a screen

Ten steps, none skipped because the change is small. Small changes are how a look drifts.

1. **Write down what was asked**, in their words, as an entry in `features.md`:
   ```
   ## No same name twice
   - Asked: "don't let me add the same plant name twice"
   - Files: `names.js`
   - Built from: input, the small grey message
   - Reach: the form under the list
   - Try: other capitals, extra spaces, a curly apostrophe, spaces only, a new name
   - Tests: `test/names.test.js`
   - Proof: the message under the name, and nothing added to the list
   ```
   If the message held five requests, write five. A change to something that exists goes into its own entry: add the new words to "Asked" and update "Try" and "Proof". A feature they want gone keeps its heading with `- Removed: "their words"`. Anything not done now goes under "Asked for, not done yet" in `state.md`, and you say so. A request that quietly disappears, or comes back as something else, costs more trust than a bug.
2. **See what it touches.** `guard.mjs impact <files you expect to change>`. Tell the person in a line if it reaches something they did not mention. In "Files", name the part that does the work, `streak.js`, not the page everything sits on: `impact` then tells apart what a change goes straight into, and what only shares a page with it. The first are tried again, the second looked at again, because a neighbour can break a part that did not change. Add rows by hand for links the code hides: a server address, a database, a second app that must match.
3. **Say how it will be built from the look.** Fill "Built from" with the existing parts. If none fits, that is a question for the person, with a picture, not a decision. A new kind of button made from approved colours is a new part too, and the guard cannot see that: `lock --proposed "a quiet white button for Undo"` puts it in front of them.
4. **If its shape is new, try rivals.** Two or three really different versions, by separate agents who do not see each other, as throwaway sketches (say so to the person in a line before making them), judged on criteria written beforehand. Take the best and put the strongest idea of the others into it. Skip this for anything the parts already answer. `references/review.md` has the briefs.
5. **Write "Try", "Tests" and "Proof" before building**, add its screens to `screens.json`, then the tests, then the smallest whole version. See each test fail first, and once it passes, put the fault back on a copy and see it fail again. No button that does nothing. Something new also gets a README outside `guard/`: what it needs, how to start it, how to try it on made-up data. Where no test can do it, "Tests" says `by hand:` and why.
6. **Run the check.** If it refuses something, **the screen is wrong, not the lock**. Never look for a near match that gets through: a second yellow once passed a colour check by day after the first was refused at night, and the person saw it at once.
7. **Use it.** Run `impact` with no files. It lists every feature that must be tried again, the old ones too, with how, and those that only need a look at their new picture. Drive the real thing on each kind of device it is for, light and dark, as a person would, then try to break it: `references/try-it.md`. `screens.mjs` has put a picture of every screen, size and colour in `guard/shots/`, side by side in `all.html`. **Open them and look**, and take your own of what it cannot reach. Use made-up data, because the kept ones go into the project's history. Then `proof "Feature" guard/shots/a.png --saw "what is in it"`. If you cannot say what is in the picture you have not looked.
8. **Have it rejected.** A fresh agent who did not make it gets the goal, `guard/`, the pictures and the running thing, not your opinion or your conversation (in Codex, `fork_turns` set to `"none"`), and tries to refuse it, as a user, as a design director and as a breaker. A fault counts when it was made to happen. One that was there before your change is told, not mended: they asked for one thing. Give every finding a written answer (`references/review.md`), fix, prove, ask the same reviewer again. The reviewer runs `guard.mjs version` before starting and gives that code with the verdict: `reviewed "ACCEPT, by whom, after how many rounds" --at <code>`. Any edit after they looked, yours too, is refused until they have looked at it. Never take a new code from anyone but them. For something new, or when the way to start it changed, the stranger test comes first. If nothing a person sees or does has changed, one reader is enough, and one round if nothing is edited after it.
9. **Show the person.** `show` makes one page with every proof picture, what is new in the look and what was not checked. Send it somewhere they can really open it, ask one question, and end your message. Only an answer that comes after that page counts: `approved "their words"`. "Go with your suggestions" was a yes to a plan, not to something built afterwards. Any edit after the page means a new page. Only then does it go out.
10. **Write it down** in `state.md` (short, replaced, one next action) and `log.md` (only added to), and commit.

**Then look back, once.** When the request is finished, `lead-session` section 7: one fresh agent finds where these skills wasted effort and changes the lessons for the next round. If `lead-session` leads, it does this, not you. If it is not installed, leave it out and say so.

Several platforms move together. A change is not done on one until it is done on all, or the person agreed otherwise.

A new part, colour, size or picture that is on its way to them goes in with `lock --proposed "why"`: say it is new when you show it, and their yes in step 9 makes it the look. If the person cannot answer now, do the same, go as far as step 8 and stop. The gate staying shut is the right ending.

## When the person corrects you

The most valuable moment there is, because it shows what every check and reviewer let through.

1. Fix it, everywhere it occurs, on every device.
2. Say plainly why it got through.
3. Make it impossible, as high on this ladder as it will go: a structure where it cannot happen, a value in the lock (`reserved` keeps a colour for certain parts, `never` bans words), a test, and only last a sentence in `brand.md`.
4. Add it to `corrections.json` and run `faults`. It puts the mistake back on a copy and must see it caught, for the right reason:
   `{"said": "their words", "rule": "yellow is only the main button", "by": "brand", "expect": "--accent is kept for", "fault": {"file": "style.css", "add": ".tip { background: var(--accent); }"}}`
   `by` is `brand`, `signs`, `maps` or a test command. Taste no check can see gets `"judgement": "why"` instead, and every reviewer is given that list.
5. Praise is a rule too. When they say they love something, write it in `brand.md` as a thing to keep, so a redesign does not lose it.

At the end of a stretch of work, reread their messages since the last time. Whatever they had to say twice becomes a check. If it is about how the skills work and would help other projects, the look back puts it in the lessons. A change to the skill itself waits for a yes.

## Things that are never up to you

- Spending, going live, installing on a device, sending anything out, deleting, new accounts, a new colour or picture. Ask at that moment, naming the exact thing.
- Swapping what was asked for something easier. Say what you would change and why, then wait.
- Loosening a limit to get something to pass.
- Warnings, totals, money and access come from tested code, not from an AI model. Advice that could matter names its source on the screen. What is unknown is shown as unknown, never filled in.

## Talking to them

Plain words, answer first, short. What works and how you saw it, what is not tried, the one thing you need. When something cannot be done, say why in a sentence and what would make it possible. Remove test copies, downloads and programs you started before you finish.

`references/what-worked.md` tells where these rules come from, one real project's corrections and what each became. Read it when setting up, or when a step looks like too much.

**What the guard cannot see.** It reads CSS, HTML, Vue, Svelte and JavaScript, on the element and in style objects, but it does not run them: a style object in another file, a value put together while the app runs, a canvas, or a style from a library or the internet gets past it. It does not watch letter spacing, line height, border width, see-through parts, `<dialog>` or a second main button on a page. Those are for the eye, and so is most of what makes a look generic: `signs` knows four habits and `look.md` lists the rest. In Swift, Kotlin and Dart it sees only colours and pictures. `screens.mjs` clicks with a mouse in Chrome on this computer: not a finger, not Safari, not a phone. It cannot drag, look inside web components or frames, see words that something fixed to the screen lies over, or open Swift, Kotlin or Flutter screens. Try those on the real system by hand. A changed `.env` or other file git ignores does not undo a review, so tell the reviewer. It knows that a button was pressed and that something changed, not why, nor that it was the right thing: that is only as good as `expect` and `wait`. Links and a button that no listed screen ever shows get past it. Neither can tell whether a picture shows what you say, whether a test really tests the feature, whether the reviewer really looked, or whether the person really wrote those words. They believe you. That is why step 7 says to look and step 9 says to stop and wait.

Ideas are owed to Lauren Tan's pstack (MIT) and to Superpowers. No text or code was copied: `references/sources.md`.

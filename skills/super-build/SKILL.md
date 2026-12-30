---
name: super-build
description: Use when someone wants something new made, in code or not - an app, feature, tool, site, video, document or design - or a change with parts they have not spelled out, or says "build me", "it came back", "rename it everywhere", "look into which one we should use", "publish it", "send it", "delete the old ones", "is it safe", "just do what you think is best", "I'm going to sleep", or returns to a long project. Also when several installed skills claim the same job. Not for plain questions, a small change given word for word, or work that one specific skill plainly covers.
---

# Super build

Most of the time the plain way is best. More process costs more and often finds nothing extra. So this skill decides three things, **how big, who leads, can it be undone**, and then gets out of the way.

For anything more than Quick, read `~/.vetted-build/lessons.md` first if it is there: what earlier rounds learned about working with these skills. It changes how a step is done, never whether.

## 1. How big

| Size | When | What happens |
|---|---|---|
| **Quick** | They said exactly what they want, it touches one thing, and it can be undone | Do it, check it, say what you did. No design, no plan, a test only if one already covers it. Put right any note it makes untrue. Stop reading here |
| **Normal** | It fits in one sitting | Sections 2 to 5 |
| **Large** | Many sittings, or many parts | The same, in slices (section 6) |

New words they gave for a message that is sent anyway are Quick, once you have seen names and links still fill in. A new way to send, pay, delete or let someone in never is, and neither is deleting data, however small. If a Quick change is to a page that is already live, and they asked for it there, their message is the yes to put it live, with the old version kept. If you cannot reach the live one, say so. Say the size in half a sentence. The person can overrule it.

## 2. Who leads

One skill leads at a time. The others stay out unless it calls them. Where the leader is not a Superpowers skill and stops for a yes of its own, keep that stop. For Superpowers, the list below decides.

| The moment | Leads | If it is not installed |
|---|---|---|
| A video, slides, a post, a document | The skill made for exactly that kind of thing. If several claim it, the one the others name as the way in. If none does, the closest fit, and say which | Ask who it is for and what they should do after it, then sketch before making |
| Screens, in a project with a `guard/` folder, or a new app or site that will be kept, for one person or many | `vetted-build`, for everything a person sees, with its own yeses, review and commits in place of the ones here | In any project: open every new screen, look, and show a picture before calling it done |
| Making an existing page nicer, no `guard/` folder | One installed design skill, named. "Nicer" is reason enough, no question first | Restyle, keep their words, open it, show a picture |
| It is broken | `superpowers:systematic-debugging` | One command that shows the fault before any fix, and no fault after it |
| Working out what they want | `superpowers:brainstorming` | The questions in section 3 |
| Plan, code, a rename, checking, finishing | The Superpowers skill for that step. A rename as in section 6 | Short plan, a failing test first, run the real thing |
| Finding something out | You, from first-hand sources. A many-agent research skill only for a large question | The same |
| Publish, send, delete, pay | You, by section 4. No menu of branches for someone who does not code | The same |
| Picking up a long project | The project's own notes, or `preserve-project-continuity` | Read the state file, then go on from its next action |

The most exact fit wins: a skill for this kind of thing before a general one. What the person or their project file says comes before any skill, this one too.

**Where Superpowers and this differ**, this decides, so it is not done by feel:
- **Approval of a design.** Quick: none, their words were the approval. Nothing on the "ask" list in section 3 is open: say in two or three lines what you will build, what you assumed, and what it needs that does not exist yet, and go on. Something is open: ask, and wait with the part that depends on it.
- **Test first.** For new behaviour and for faults. Not for words, looks or a sketch.
- **Questions.** While you do not know why they want it, brainstorming's one open question. After that, the way in section 3.
- **Review.** A fresh reviewer when section 4 says so, at the end of Large work, after a fault that came back, or when they ask. Not after every task.
- **Commits.** Only if they or the project want them, and then on a branch when it is more than Quick. Otherwise say that nothing is saved to history yet.

## 3. Facts are yours, decisions are theirs

Look up anything that can be looked up: the code, the notes, old decisions, the web. Never ask them for it.

**Ask**, before building the part that depends on it, when:
- only they can know it: a date, a name, a place, why they want it
- it states a fact, price or promise to people outside, or decides who receives something or can read something private, and they have not said. How it looks or sounds is not on this list, except the look of a new app or site, which `vetted-build` puts to them in pictures
- it changes words that people outside already read, and they gave the change but not those words. "Everywhere" does not settle it (for a rename, ask as in section 6)
- the finished thing would do something on the list in section 4, and it is not settled to whom, how much or when
- **it goes against a decision written in the project.** Quote it, with its date, and ask if it has changed

**Everything else you may assume.** Take the way that is easy to undo, say it in a line, go on. "Members can change their own photo" is such a line, not a question.

Ask questions that do not depend on each other together, five at most, each choice with your suggestion, worded so that "yes" accepts it. Build what does not depend on the answers meanwhile.

For a new idea, or one that costs weeks, check the idea before the design, and say what you found: is this the real problem, what happens if nothing is done, does something they have already do half of it, and what is the smallest version worth having? When words cannot settle it, make a throwaway sketch. When its shape is new and matters, make two or three really different ones, judged on criteria written first, and take the best parts.

**"Whatever you think is best"** hands you every choice that is not on the "ask" list, and the yes before building, `vetted-build`'s first yes too. Build it where it can be undone, show it, and list what you chose. It never hands you the yes before it goes out.

**They are away or asleep**, and something on the list is open: prepare it, do not do it. A one-page proposal or a sketch, with the question on top. Do not build something they once decided against, not even on a branch. An open question waiting for them is a good result.

## 4. Can it be undone?

Before anything leaves the computer, or touches something live or someone's data, say in one line how it would be put back, or what stays and for whom if it cannot be. These cannot: messages sent, money moved, data lost, private things shown to someone who could not see them before, access given, a public release or name, someone hurt. An app update, or anything people download or keep, is a public release every time. A change to a page you can switch back at once can be put back, but they see it and say yes before it goes live, unless it is Quick (section 1).

| | Can be put back | Cannot |
|---|---|---|
| Checks | Your own, on the real thing | Also **a fresh reviewer who did not make it**, before it can happen, or before you hand it over if they send it themselves |
| Permission | Go on | **Their yes, for this exact thing**, as below |
| Trying it | Freely | On a copy, with sending switched off |

**When their message is the yes.** "Send it now" or "publish it" is the yes only if they have seen the final version and know who it reaches, and neither has changed since. Otherwise do the checks first, then ask once, with the exact thing in front of them: what, to whom, how many, what stays. Their answer to that is the yes. An answer to an earlier question is not.

**Deleting.** First settle what counts ("old" means what?). Then show how many, a few examples, and what hangs on them. Make a copy that can be put back, and see it put back. Then ask, and say where the copy is and when it goes. For the delete itself, a copy that was seen to work replaces the fresh reviewer.

This is about what the finished thing can do too. A button that refunds a whole day cannot be undone, so its code gets the reviewer before its first real use.

Most risky changes are safe for a single reason, such as "it only touches invoices from before 2020". Find it, and see it hold by running it. Reading the code is not proof.

Ask the reviewer two separate things: does it do what was asked, no more and no less, and is it well made? A finding counts when they made the fault happen. Leave out taste and "what if". Each one gets a written answer: fixed, not a fault with what you ran to show it, or later with the reason. Something lost, untrue or unsafe is never "later". A fault you find on the way that would harm the thing they asked for: fix it, with a check, and say so. Any other: only say so. If missing something would be very costly, a second fresh reviewer beats a longer checklist. A model from another company sees other things, but it means sending the work there: ask first.

## 5. Keep what you learned

Use the notes the project has. Never start a second set. None yet, and more than one sitting? One short file: what is true now, decisions with dates, one next action.

- **Research is kept when it is found, not when someone decides.** Findings, sources and date go in the notes, or in one file linked from them, marked "not decided yet". Otherwise the same work is done again next month.
- A decision: one line with the date, and why. Only if all three hold: hard to undo, puzzling to someone later, and there was a real alternative.
- When a new fact disagrees with an old note, change the note and say so. Never leave both. In a log that is only added to, add a line instead.
- One word for one thing. If they and the project use a word differently, ask which is meant, and write it down.
- What they had to say twice becomes a check that fails. A sentence in a file is the last choice.

**After Normal or Large work**, once, and only one time when another skill already does it: `lead-session` section 7. One fresh agent looks at where the skills wasted effort, not at the work itself, and changes the lessons for next time.

On a long project, now and then: which notes are out of date, disagree, or are linked from nowhere?

## 6. Large work, in slices

Each slice goes all the way through and can be used by itself: one small thing a person can do, not "the database first". Riskiest first. Take away before adding. Each ends working, checked and written down, so it can stop there. Show the first slice early. Before something new is handed over, someone who did not make it starts it from a clean copy with only its own instructions, on made-up data. What they had to guess is a fault.

A change that touches everything at once, like a rename, does not fit slices. If it fits in one sitting, do it in one pass, with tests before and after and a search for leftovers. Show the sentences people read, old beside new, and ask once for the words and for going live. If not, add the new beside the old, move things over in groups that each still work, then remove the old. Keep written history as it was.

## Telling them

What works and how you saw it, what is not checked, what you decided for them, the one thing you need. Plain words.

`references/choices.md` says what came from where, what was left out and why. Read it before adding anything here.

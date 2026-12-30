# Where this comes from

A private app was built in three days by one person who does not write code and an AI. It has a mascot, a phone and a tablet layout, two installed apps, encryption and voice. The person loves how it looks. Superpowers was installed all along, and the look still drifted until the guards below existed. Checked against that project's own logs, brand file, lock and tests.

## What went right, in the order it mattered
1. **References before screens.** The first look was made without any, and was thrown out. Then real screens of eight apps were studied, the person chose one to follow in feeling, and every screen was redone. For the redesign, whole screen sets of 13 apps, part by part, with a note of what was taken from each.
2. **Keeping what the person loves.** "Keep the character and the icons exactly. Everything around them may change." The redesign replaced layout, cards and graphs, and not one approved picture.
3. **One character, made with a picture tool**, and every later pose made from the approved one. Each pose has its meaning and its own place, and a test holds it there.
4. **The look locked twice.** In words, with the reason, so a new feature can be designed from it. In values, with a test, so it cannot drift: colours, letter sizes, corners, gaps, shadows, pictures, day and night. If the test fails, the screen changes, not the lock.
5. **Limits you can count.** The first logging screen had 20 things to tap and 7 ways to give the time. The new rule: at most 9 things, 1 way to answer each question, 2 taps for the commonest job. The new check was run on the old screen first and failed it.
6. **A sweep of every screen**, every state, light and dark, small and large, with larger letters. A screen nobody opened fails. Sign-in had hardly been looked at until then.
7. **Past faults put back on purpose.** 14 brand and map faults, later 18 design faults, now 12 real past ones on every run, each caught by its own rule. A check that has never failed proves nothing.
8. **A reviewer who tries to reject.** The redesign was refused three times and passed on the fourth, its movement refused twice. Almost nothing passed first time.
9. **Real poses at real speed.** Movement is never a bent picture. Every frame is looked at, then it is watched.
10. **A whole run as pretend users**: four pretend phones, weak signal, random use, an attack on a copy. It found twelve faults in an app whose checks all passed.
11. **A private mock-up to tap through.** Before the last big round went onto their devices, the person asked for a copy to try first, and said yes to something they had used.
12. **Memory on disk.** One short page of where things stand with one next action, a log only added to, a log of decisions with who made them.
13. **Limits with a source.** Every limit that matters names the page it came from, in the notes and later on the screen.
14. **A map of what affects what**, part written by hand, part drawn from the code on every run, failing when a file has no place in it.

There was no file called a feature map there. The list of screens in the sweep and the map of what affects what did that work between them. `features.md` is this skill's own addition, with the idea from pstack.

## What cost trust
| Said, in short | What had happened | Became |
|---|---|---|
| I never asked for that, why did you assume? | They asked for an AI that interprets. Fixed sentences were built instead, and the swap was not said out loud | "Asked" in their words. A swap is a question |
| Did you drop that? | A promised import and a requested animation were left out without a word | "Asked for, not done yet", and said in the reply |
| I want the real app, not a web version | The web page was offered again after they had asked for installed apps | "How will they open it" is asked at the start |
| You made this out of your own head | No real app had been looked at | Study first |
| The new features are losing the brand | A check refused a colour, and a lookalike was used to pass it. It was on their phones before they had seen it | Colours reserved for named parts, new things built from existing parts, a gate before any install |
| The animation is garbled, how did this pass? | Only small stills had been looked at | Every frame, then real speed, then someone who tries to reject it |
| That object looks unnatural | Only the character was checked, not what it held | Study the real thing, check it part by part |
| You only did it for one phone | The other was a screen size, not a phone | All platforms together, tried on the real system |

## What the reviewers found that every check had missed
An unknown amount shown as 0. A warning closed unread by a quick second tap. A bubble that covered a button. Two sums on one screen that disagreed. A half-finished day drawn as if whole.

## What was wasted
- Editing files while the checks ran, which made them fail for no reason.
- Calling a failed check a fluke. Each had a cause, and some were real faults.
- Too many heavy things at once: a busy computer made good code fail.

## Does this skill help? One small trial, told straight
The same five messages about the same small plant app went to the same model, once with Superpowers alone and once with Superpowers and an earlier version of this skill. One run each, so it is an anecdote, not a measurement.
- **The same:** both did everything asked, kept the strong colour on one button, asked good questions, took real pictures, and refused the colour when it was put back.
- **Better with it:** an outside reviewer rejected the work several times and the faults were fixed. Two of that kind were still in the other version: the same name with a curly apostrophe got in, and a double tap on Undo also undid the next row. It also left a map and kept proof beside the code.
- **Worse with it:** it cost about 60% more ($14.74 against $9.19) and took about two and a half times as long (50 minutes against 20). And it wrote down "go with your suggestions" as a yes to a drawing it only made afterwards. `show` exists because of that.
- **So:** for a small tool that few people use, Superpowers alone may be enough. This earns its cost on something with a look worth protecting, that grows for weeks.

**After the trial**, `show`, `screens.mjs` and "Tests" were added, and tested on made-up faults. An agent new to the skill then used it for one feature on a small app for lending books. It kept the strong colour on one button. `screens.mjs` found a page that already scrolled sideways. A keyboard fault was found only by the breaking pass by hand, not by any check. It stopped before the person's yes, as it should. The review of that app was its own, because it could start no other agent. What it found unclear was then put right here. Nobody has yet used the skill on a real project from start to finish.

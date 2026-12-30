# What came from where

Read at the source, December 2026: pstack 0.15.51 (Lauren Tan, MIT, github.com/cursor/plugins/tree/main/pstack) and Superpowers 7.0.2 (Jesse Vincent, github.com/obra/superpowers). Ideas only, in our own words and code. Neither has to be installed.

## pstack's loop, and where it is here
| pstack | The idea | Here | What we changed |
|---|---|---|---|
| prototype | Collect references, sketch throwaway versions, let the person pick | `look.md`, step 4 | The pick is then locked, in words and in values |
| arena | Several separate tries at the same thing, judged on criteria written first, the best one gets the strongest ideas of the rest | Step 4, `review.md` | Only for a new shape. The person decides when it changes the look |
| blast-radius | Find what a change breaks elsewhere, and prove by running it the one fact that makes it safe | Step 2, `impact` | Names features to try again, not lines of code |
| create-verification-skill and its feature map | For each feature: how to reach it, drive it, and what proves it. Leave a way for the next agent to run the real app | `features.md`, `screens.json` | Our map also names the test and the person's words, and the guard refuses an incomplete one |
| maintain-verification-skill | A map goes stale the day the app changes | `maps`, stale proof | On every check instead of now and then |
| prove it works | Look at the real thing. The action and what came after, not a success message | Step 7, `proof` | Proof is tied to the exact files it was made on |
| interrogate | Others try to break it. A finding counts only when a run shows it | Step 8, `review.md` | Adds a user and a design director beside the breaker |
| correct | Make a repeated mistake impossible, as high up as it goes. See the check fail on the real past mistake | "When the person corrects you", `faults` | The first time, not the second |

**From 100x Engineer** (MIT, itself built on pstack), read in December 2026: a verdict that belongs to the version that was looked at, a written answer to every finding, and the stranger test. Left out: its program and its 14 commands, hours of judging, previews that go online by themselves, and choosing the look for the person. Its own blind test of its quick mode reads "not shown", 7 to 2.

**Left out:** choosing models for each job, many agents at once, working all night, pull requests, speed work, formal proofs, code style. Also "proceed and let the human correct it later": here a look or product choice waits for the person.

## Superpowers, used as it is
| Moment | Skill |
|---|---|
| Finding out what they want, a short design | brainstorming |
| A plan | writing-plans, executing-plans or subagent-driven-development |
| Code | test-driven-development, systematic-debugging, using-git-worktrees |
| Before saying done | verification-before-completion, requesting-code-review, receiving-code-review |
| Landing it | finishing-a-development-branch |

**Merged into this:** evidence before any claim, seeing a test fail first, a reviewer who gets the work and not your story, one design to say yes to.
**Not repeated on purpose:** how to do any of the above. Two copies of a rule drift apart.
**What it does not cover, so this does:** a look that is locked, a map of features, what else a change touches, pictures as proof, a person's correction becoming a check, and a yes that belongs to one exact version.

## Our own
The brand lock with reserved colours and banned words, the signs that nobody chose the look (from what is commonly seen in machine-made pages, not from any one list), the screen sweep with agreed limits, proof that goes stale by itself, past mistakes put back on every run, `show` before `approved`, and one real project's list of what went right and wrong.

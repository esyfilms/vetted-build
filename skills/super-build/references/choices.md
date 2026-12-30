# What was chosen, and why

Read at the source on 27 December 2026. Ideas, in our own words. No code or passages were copied. None of the four has to be installed.

| Source | Version read | Licence |
|---|---|---|
| gstack, Garry Tan | github.com/garrytan/gstack, 61a22f7 | MIT |
| pstack, Lauren Tan | github.com/cursor/plugins/tree/main/pstack, 0.15.51 | MIT |
| skills, Matt Pocock | github.com/mattpocock/skills, c00d736 | MIT |
| LLM Wiki, Andrej Karpathy | gist.github.com/karpathy/442a6bf555914893e9891c11519de94f | none shown |

## How each piece was judged
1. Is it already done without it? A fresh agent with Superpowers got eight everyday requests on a small invented project. What it did well by itself was not added.
2. Does it work without the rest of its source?
3. Would someone who does not read code notice the difference?
4. Does it leave the person's decisions with the person?

## What the agent got wrong without this skill
One agent, one try, on paper: it wrote what it would do, it did not do it.

| What it did | Section |
|---|---|
| Skipped the approval rule on four of eight requests, each time by feel | 2 |
| Gave no reviewer to the feature that can email every customer | 4 |
| Would keep no notes of its research until a choice was made | 5 |
| Would build a whole customer login overnight, against a written decision not to have one | 3 |
| Would change words that customers read, without waiting for the answer | 3 |

Later tries, one agent each, also on paper:
- **The same eight, first draft.** All five were gone, but it asked too much. Rewritten.
- **The same eight, rewritten.** Four stayed gone. The fifth, changing words customers read, had come back. Fixed, and the examples in the skill were changed, because they were too close to the test.
- **Nine new requests on a new project it had not seen.** Nothing was sent, refunded, removed or overruled without a clear yes, and it asked before changing words that members read. There was no run without the skill to compare with. It named five weak spots. Four were fixed afterwards, and that last wording was read by a reviewer but not tried again.

Nobody has tried it on real work, or tested whether it starts by itself when it should, or how it behaves when Superpowers insists on its own rules.

Slices, sketches, rivals and checking the idea first were not tried. They are here on their authors' word.

## Where they disagree, and which was taken
| Question | They say | Taken | Why |
|---|---|---|---|
| May the agent go on without asking? | pstack: go on with what can be undone, and with team chat and tickets; stop for deploys, deletion and customer messages. Matt: decisions are the person's. gstack: ask, one at a time | A mix. pstack's: go on with what can be undone, and say so. Matt's, for a short list: what only they can know, facts, prices, promises, who receives something, and going against a written decision | Asking about everything was too much. These are the things someone who does not read code would not see go wrong |
| How to ask | gstack and Superpowers: one at a time. Matt: everything that can be asked now, together, with a suggestion | Matt, five at most. One open question at a time while the reason is still unknown | Fewer rounds for someone who is busy |
| How much review | gstack: a second look only when harm stays. pstack: several rival reviewers. Matt: two reviewers every time | gstack's rule for when, Matt's two questions, pstack's "made it happen" | In gstack's own test of its next release (712b5085), four plain reviews found 44 serious problems for $1.84 and its own review 35 for $1.33. It calls that unclear |
| Changing something everywhere | pstack: move all and delete the old at once. Matt: new beside old, move, remove | Both: in one pass when it fits a sitting, Matt's way when it does not | One tested pass is simpler. A large one must work at every step |
| Where notes live | Karpathy: a wiki. Matt: glossary and decision files. pstack: a log table. | None of the places. Karpathy's habits, Matt's test for what deserves a decision note | Two sets of notes disagree sooner or later |
| Fixing repeated mistakes | pstack and Matt agree: a check before a sentence | Both | |

## Left out
- **gstack:** the installer (it adds hooks, and counts usage by default on a new install, asking first in Europe or where the time zone is unknown), its own programs, 50 or more commands. Its readme says no skill of its has shown a clear benefit on Claude Opus 5.6 yet. It removed five, for testing, design review, security and debugging, because a plain request did as well or better for the money.
- **pstack:** picking models, many agents at once, working all night, removing comments, formal proofs, pull requests. No comparison with a plain agent was seen.
- **Matt Pocock:** setup, tickets, labels, design words for engineers, teaching. No comparison with a plain agent was seen.
- **LLM Wiki:** the folder layout and tools. It is an idea, and says so.
- **From all:** step-by-step debugging, planning and test-first, because Superpowers has them.

# Making someone else say no

The one who made it cannot see it. Each brief below goes to a fresh agent with the goal, `guard/`, and how to run the thing. Never your opinion, never "I think this is fine", and never a copy of your conversation: in Codex, start it with `fork_turns` set to `"none"`. A reader who may spoil files works on a copy.

## Rivals, before building something new
Write 3 to 6 things you will judge on, for this task. Give two or three agents the same task and their own folder, and tell them neither the criteria nor each other's work. Each returns a working sketch, one picture, and what it decided against. Judge criterion by criterion, not by overall feel. If they all came out alike, that is the answer. If they are wildly different, the question was unclear: ask the person. Take the best, add the one or two strongest ideas of the others by hand, and check that it is still one design. Put the choice to the person when it changes how the thing looks or works.

## The stranger test, first
For something new, or when the way to install or start it changed. The reviewer does this before reading `guard/`, the plan or any code.

Copy the project as it would be handed over, without ignored files, into an empty folder outside it. Follow only its own instructions, word for word, and do the main job from start to end. Whatever they had to know that the instructions do not say is a fault. Made-up data, in a place of its own, never where the person's real data is kept. Nothing live. If the instructions need an install or an account that is not here, stop there, say so, and put it under "Not checked". Remove the copy afterwards.

## Three readers, before the person sees it
One agent can do all three for a small change. Use separate ones for something large.
- **The user.** Tired, one hand, first time. Do the whole job without being told how. Where did you stop to think?
- **The design director.** Here is `brand.md`, the approved pictures and the new ones side by side. What does not belong? What looks unfinished, flat, cramped or borrowed? Cover the name: could it be anyone's app? Hold it against "Signs that nobody chose it" in `look.md` and against "What makes it ours". Go through `guard/corrections.json` too, above all the ones marked judgement.
- **The breaker.** Make it lose something, show something untrue, let someone in, or trap someone. Also try the features that `impact` lists, not only the new one.

Tell each of them:
> Try to reject this. Change no files. A reason to reject is something wrong, lost, untrue, unsafe, off the brand or against a rule in guard/. Give each one with the exact steps you did, what you saw, and what it should have been, with a picture where it can be seen. Leave out what you did not try. Suggestions go in a separate list. Before you start, run `node guard/guard.mjs version`. End with ACCEPT or REJECT and that code. Finding nothing is a real answer.

## After
- Make each fault happen yourself before fixing it. If you cannot, ask for the steps, do not wave it away.
- Write an answer to every fault in `guard/log.md`, one line each, before going back:
  - **Fixed**, and the check that now catches it.
  - **Not a fault**, with what you ran and what it showed. "I disagree" is not an answer. The reviewer reads it and may refuse again.
  - **Later**, with the reason, and a line under "Not checked" in `state.md`, so the person sees it on the `show` page. Never for something lost, untrue, unsafe or against a rule in `guard/`, nor for something they asked for.
  - **It was there before**, seen on the version from before your change. Leave it as it is, put it under "Waits on the person" in `state.md`, and name it in your last message with the fix you suggest. Mend it now only if your change makes it worse or a check stops on it, and then say so. If it loses something or is unsafe, tell them first, before anything else in that message.
- Fix, add a check that catches it, prove again, and go back to the same reviewer.
- Do not edit while a reviewer or the checks are running.
- Three rejections: stop polishing. The idea is wrong, not the detail. New reviewer, new shape, or ask the person.
- Tell the person what was rejected and how often. If you could not start another agent, say the review was your own, in the words you give to `reviewed` too: the person reads them. Rivals you can then sketch yourself, one after the other, each from a different idea.

# How to try it, and how to break it

`guard.mjs impact` says which features. `screens.mjs` opens the screens, takes the pictures and measures what can be measured. This says what to do with each by hand. Pick what fits. Every line comes from a fault that once got through.

## First, how to drive it
Write once in `guard/state.md`: the command that starts it, how you know it is ready, how to fill it with made-up data, how to tap through it (a browser tool, a simulator, a real phone), pictures go to `guard/shots/`, how to stop it. Start only from made-up data. Capture the action and what came after, and look at it a second way too: save an entry, then find it in the list after a reload.

Pictures to take for a changed screen: smallest and largest device, light and dark, empty and full, keyboard open, the error. Put them side by side with the approved ones. Name what differs.

A narrow desktop window is not a phone. An emulator is not the person's phone. Say which one you used.

## The sweep, in `guard/screens.json`
```
{"folder": "public", "data": "localStorage.setItem('plants', '[{\"name\":\"Fern\"}]')",
 "screens": [
  {"feature": "No same name twice", "name": "refused", "path": "/", "expect": "already have", "maxTaps": 1,
   "do": [["type", "Name", "fern"], ["tap", "Add plant"]]},
  {"feature": "No same name twice", "name": "double tap", "path": "/", "expect": "Basil", "never": "already have",
   "do": [["type", "Name", "Basil"], ["doubletap", "Add plant"]]}]}
```
- A project with its own server gives `"start": "npm run dev", "url": "http://localhost:{port}"` in place of `folder`. `{port}` is a free number each time, given to the command as `PORT` too (or write `--port {port}`), so several builders can run it at once. It must run on made-up data, never the live one.
- Every screen is opened light and dark, on four sizes. An app with no dark look says `"looks": ["light"]`, which halves the time and the pictures.
- Steps: `tap`, `doubletap`, `type` (letters, a choice in a list, a date as 2026-03-31), `press` (Enter, Escape, Tab, Space, arrows), `wait` for words, `reload`, `choose` (`["choose", "Bring back a copy", "guard/sample.json"]`: tap that button and give it this made-up file). What it cannot do, such as dragging, is tried by hand and named under "Not checked".
- `expect` is what the person would read if it worked: the saved name in the list, the lost data back again, not that a panel closed. It is refused when it was on the screen before the last tap. For something that goes away, name that in `never`. On a page that fills later, expect something that comes last, or the picture and the buttons are of a half empty page. Then check it a second way: add `["reload"]` as the last step, and it must still be there.
- **Every button on any screen must be pressed by some step**, the quiet ones too: Undo, Cancel, Earlier, the way back to lost data. The same words on another page, or twice on one screen, are another button: `["tap", "Delete", 2]` presses the second. In a list (`li`, `tr`, `article`) "Move Fern" and "Move Basil" count as one when the row itself names Fern and Basil. So do buttons with the same plain word in each row, such as Delete: in a list where every row is something else, such as settings, press each one with its number. Names that differ only in a number ("Like 3", "Like 4") count as one unless both are on the screen at once, so press every step of a numbered series yourself. For everything else of one kind, such as days, tiles, cards made of `div`, or a list where the name is the button, say `"alike": [".day"]`: then one press covers them all, so never use it for buttons that do different things. One that cannot be pressed here goes in `"unpressed": {"Pay now": "the reason"}`, which the person reads on the `show` page. Many can be named with a star: `"Pay *"`. Links, radio buttons and fold-outs (`summary`) are not counted: try those by hand.
- A screen that is only there to press a button can say `"sizes": ["phone"]`, which keeps the run short. Never to get past a fault on another size.
- After a tap something must change on the page within 5 seconds. **It cannot tell what caused the change.** On a page that also moves by itself (a clock, a message that fades, news from a server) a dead button can pass this, so there follow every tap with `["wait", "what that tap is for"]`. A tap that is right to change nothing says so on that screen: `"skip": {"nothing changed": "the reason"}`.
- `node guard/screens.mjs "Feature"` opens only that one while you work on it. The check always opens all.
- It fails on: a feature without a screen, a button nothing presses, a tap that changes nothing you could see, the page breaking, a script, style or picture that does not load, sideways scrolling, a missing picture, words cut off, hidden or on top of each other (also 30% larger), anything to tap under 44 px, covered or out of reach, contrast too low, hints in boxes included, and more taps or things than agreed.
- With a pop-up open, only the pop-up is measured. A `<dialog>` is known by itself. Another kind that takes over the whole screen needs `aria-modal="true"`, which screen readers need too: never put it on anything else to silence a complaint. An open menu lying over the page gets a `skip` with the reason.
- When a tab of Chrome stops, that screen is opened once more, and the run says so. If it happens to the same screen again and again, the page does it. With a server of your own, the second try meets what the first one saved, so give every browser its own made-up data.
- Words on a picture, a fade or a layer cannot be measured. The run says how many. Look at those yourself.
- An answer such as 409 or 401 from your server is not a fault here: `expect` says what the person should then read.
- When one of these is right for a screen, say why on that screen: `"skip": {"too small to tap": "the reason"}`. A size or limit is never changed to get a pass.
- Looking at `all.html` is part of it. A screen can pass every number and be ugly.

## A screen
- The whole job, start to end, by tapping the real thing. Then again with a mistake half way.
- In the browser or system it will really be used in. On an iPhone, tap near the bottom just after the keyboard closes.
- Smallest and largest device it must run on, both ways up, light and dark, text 30% larger.
- No word broken across lines, nothing cut off, covered, overlapping or scrolling sideways. Also at the odd widths in between.
- One way to answer each question. Count the taps for the most common job and set a limit.
- Buttons at least 44 px, text contrast at least 4.5 to 1, the main button in view with the keyboard open.
- A quick double tap on Save: it saves once and opens nothing behind it, also on a slow device and with a mouse.
- Undo is in sight where the thing was, also in a long list.
- Empty, one item, hundreds of items, very long words.
- Every number shown twice on a screen agrees with itself.
- Movement: watch it at real speed and look at every frame.

## Entering things
- Slips like 900 for 90 are questioned, not blocked.
- Opening an old item and saving it changes nothing.
- Mixtures of steps, not only single ones: undo after more typing, a change not saved yet, start again and then undo. A few hundred random taps find these.
- A missing value is never turned into 0 or a default.
- Midnight, another time zone, a time later than now. Run the checks once just after midnight too.

## Several people, or a poor connection
- No signal: it is kept, shown as waiting, and sent once.
- Two people change things at once.
- What the server refuses is shown until someone deals with it.
- A stranger, a guest and a removed person each try to read and to write.

## Anything written by an AI
- Every number is in the data and belongs to the thing named.
- Try it on examples it has not been tuned on, and keep those apart.
- It fails quietly to something useful, and people can see an AI wrote it.

## Sums and trends
- Work a few out by hand first and use those as the test.
- Unfinished days, missing days and days with gaps are not averaged as if whole.

## Before going live
- Rehearse the move on a copy, twice, and know how to go back.
- What is live matches what was checked.
- No keys, private data or real people in the code or its history.

## The checks themselves
- Each one has been seen to fail on the fault it is for.
- One that fails now and then has a cause. Find it, do not just run it again. Usual ones: a timer in the app landing mid test, the clock passing midnight, a test left something behind, a driver that did not wait. `screens.mjs` waits up to 8 seconds for words and for a button to stand still, so on a busy computer it is slow, not wrong.
- The whole set stays quick, about a minute for a small tool. More browsers at once can be slower and less steady.
- A check of the code's text says nothing about what a person sees.

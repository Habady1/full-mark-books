# Full mark books

Study books that open in any browser: **https://habady1.github.io/full-mark-books/**

There is no server. Each visitor's progress is kept in their own browser.

## Add a subject

1. Put the subject in its own folder, for example `physics/`, with an `index.html`.
2. In its `index.html`, load `../shared.css` and, before the other scripts, `../study.js`. For the timer, add a `<button id="timer">` and load `../timer.js` at the end.
3. Each time something is finished, call `STUDY.report('physics', { done, total, last, lastT })`. `last` is the lesson's `#` name and `lastT` its title.
4. Add a block to `subjects.js` with the same `id`, and the folder's files to `FILES` in `sw.js` so it opens without internet.
5. In `pins.js`, add a shape with the same `id` to `SHAPES`. Without one, the pins spell the `id`.

When a file changes, raise the `?v=` number in the `index.html` files so browsers load the new one.

## Write an AI lesson

Lessons are in `ai/l1.js` to `ai/l5.js`. `ai/core.js` has the list of lessons, `ai/draw.js` makes the drawings. In a solution every line is one step:

| Line | Shows |
| --- | --- |
| `text` | a sentence, `$math$` allowed |
| `= tex` | a formula |
| `? text` | the reason of the line above |
| `! text` | the answer |
| `\|\| Open:3 \| X:1` | the head of a table, with the widths |
| `\| B5, C15 \| B ~ cur=B open=C` | a row, and what the drawing shows at this row |
| `@@ name state` | a drawing that follows the rows |
| `@ name state` | a still drawing |
| `% 283/164/7_5;Start;h = 3 > 123/8_4/765;Goal` | puzzle boards |

A line that starts with `? ` explains the line above it. It stays closed behind a small Why? button (`STUDY.why`). Write it only where a student would ask, in one or two short sentences, and use `<br>` between steps.

A puzzle answer is one tree of boards from top to bottom, never a table: `tree('name', 'a:283/164/7_5#4(b:283/164/_75#5)', { boards: 1 })`, then `@ name show=a,b new=b best=b path=a,b`. The board shows only what is in `show`, so the same tree can grow step by step. An action stands on its arrow: `% vac:A,dA >Suck> vac:A`.

Drawings are made with `tree('name', 'A(4=B,C(D,E))', { goal: 'E' })` and `graph('name', { n: { A: [0, 0] }, e: ['A-B 4'] })`.

## Chat

`server/setup.sql`, then `server/part2.sql`, are run once in the Supabase SQL Editor. The project's address and publishable key are in `server.js`.

Voice messages, calls and the message sound are in `calls.js`. The sound of a call goes straight between the browsers. If two networks block that, a call needs a relay (TURN) server added to `ICE` in `screen.js`.

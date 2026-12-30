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

## Write a Measurements lesson

`measure/content1.js` and `measure/content2.js` have one lesson for each lecture and every question once, `q(id, lesson, name, where it is from, question, { fig, f, s })`. `f` is the answers he types, `[label, number, tolerance]`. In `s`, a line starts with `# ` for words, `- ` for a written point, `! ` for the answer, `? ` for the closed explanation and `<` for html, and every other line is a formula. `measure/exams.js` has the exams as lists of question ids. The label “From exam” on every question is made from these lists. Figures are in `measure/fig/`, photos of the papers in `exams/measure-*.webp`.

## Write a Human Rights lesson

`rights/` is written from right to left. `rights/lessons.js` has the lessons in the doctor's words (`[[word]]` is red on his slide, `at` is what he asks to memorise, `easy` is a simple explanation) and `FACTS`, every date, number and name for the memorise page and the quiz. `rights/exams.js` has every question once in `BANK`, and the papers in `EXAMS` point to it. `PRED` is the predicted exam. The photos of the papers are `exams/rights-YEAR-1.webp`.

## What Math 3 shows

The questions the doctor solved by hand (“The doctor’s explanation” in their source) and the ones of Sections 1 to 8. Differential equations keep every question, because there is no explanation file for them yet. `math3/scope.js` switches the rest off, and its lists bring things back.

## Chat

`server/setup.sql`, then `server/part2.sql`, are run once in the Supabase SQL Editor. The project's address and publishable key are in `server.js`. For chat groups run `server/part3.sql` once as well. Without it the chat works and shows no groups.

Voice messages, calls and the message sound are in `calls.js`. The sound of a call goes straight between the browsers. If two networks block that, a call needs a relay (TURN) server added to `ICE` in `screen.js`.

## Real exams
The papers are in `exams/`. The questions are in `math3/exams.js` and `ai/exams.js`:
- `XQ` holds the questions that are not already in a lesson. They use the same line format as the lessons. They do not count in the percentages.
- `EXAMS` lists the papers: `f` is the name of the photos (`exams/f-1.webp`, `exams/f-2.webp`, …) and `n` is how many pages, `q` is `[title, page, [label, question id], …]`. The same question in two papers has one id.
- `ASK` says what the student types for each question and how it is checked (`math3/answers.js`, and at the end of `ai/exams.js`). A question without fields is solved on paper and marked by the student.
- `exam.js` draws the list, the papers and the score for both subjects.
- `METHODS` holds the methods that the lecture files do not explain. A question points to one with `need`.

To add a paper: put a photo of each page in `exams/` (the site shows photos, not the PDF), add its new questions to `XQ`, its fields to `ASK`, and one block to `EXAMS`.

## Reference / المرجع
The home page button reads `refs.js`: the lectures, sections, sheets and old exams of each subject. A subject with `exams` there also gets the Real exams card on the home page.

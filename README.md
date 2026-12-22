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

## Chat

`server/setup.sql`, then `server/part2.sql`, are run once in the Supabase SQL Editor. The project's address and publishable key are in `server.js`.

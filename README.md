# Full mark books

A home page with one card per subject and the percentage each visitor has completed. Progress is kept in the visitor's own browser.

## Add a subject

1. Put the subject in its own folder, for example `physics/`, with an `index.html`.
2. In its `index.html`, load `../shared.css` and, before the other scripts, `../study.js`.
3. Each time something is finished, call `STUDY.report('physics', { done, total, last, lastT })` and `STUDY.tick(questionId)` for the streak. `last` is the lesson's `#` name and `lastT` its title.
4. Add a block to `subjects.js` with the same `id`, and the folder's files to `FILES` in `sw.js` so it opens without internet.

When a file changes, raise the `?v=` number in the `index.html` files so browsers load the new one.

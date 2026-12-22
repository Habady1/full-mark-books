# Full mark books

A home page with one card per subject and the percentage each visitor has completed. Progress is kept in the visitor's own browser.

## Add a subject

1. Put the subject in its own folder, for example `physics/`, with an `index.html`.
2. In its `index.html`, load `<script src="../study.js"></script>` in the head.
3. Each time something is finished, call `STUDY.report('physics', { done, total, last, lastT })`. `last` is the lesson's `#` name and `lastT` its title.
4. Add a block to `subjects.js` with the same `id`.

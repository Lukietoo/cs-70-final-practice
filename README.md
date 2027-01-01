# CS 70 Final Practice (Fall 2026)

Static study site for the CS 70 final: real past quiz and exam questions by topic (Notes 0-27), each with a hint and the official solution, plus flashcards for definitions and formulas. Math is rendered with KaTeX.

- No build step, no dependencies to install. KaTeX and marked are vendored in `vendor/`.
- Open `index.html` directly in a browser, or serve it with GitHub Pages (Settings > Pages > Deploy from branch `main`, folder `/`).

## Layout

- `index.html`, `assets/` : app shell, styles, router/renderer.
- `data/topics.js` : topic list (id, name, notes, priority flag).
- `data/q_*.js` : questions. Each entry is `Q(topic, source, { ctx, stem, hint, sol })`; text is Markdown with `$...$` / `$$...$$` LaTeX. Write a literal dollar sign as `\$`.
- `data/flashcards.js` : `CARD(topic, front, back)`.
- `img/` : diagrams cropped from the original exam PDFs.

Questions and solutions are transcribed from CS 70 Fa26 quizzes, the Fa26 mock final, and past finals (Sp23-Fa25). Hints are original.

## Tests

`node --test tests/*.test.mjs` (Node 18+, nothing to install). It loads the scripts in `index.html` order into one shared scope like a browser does, then checks that every question and card points at a real topic, every question has a stem and solution, every referenced image exists, every `$...$` snippet compiles in the vendored KaTeX (strictly, so a typo fails instead of showing red on the page), and no `$` is left unpaired. GitHub Actions runs it on every push and pull request.

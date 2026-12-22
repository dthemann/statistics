# Statistics Visual Lab

The interactive companion to the notebooks of this repository: 19 units, one per notebook, with 114 labs, 92 formulas explained symbol by symbol, a self-check per unit, a method chooser, a glossary and a study plan. How it fits together with the notebooks is described in [`../COURSE.md`](../COURSE.md).

## Viewing it

* **GitHub Pages:** in the repository settings choose *Pages → Deploy from a branch → `main`, folder `/docs`*. The course is then served at `https://dthemann.github.io/statistics/`.
* **Locally:** open `index.html` in a browser. There is no build step and nothing to install.

The page loads two things from the internet: the KaTeX library for typesetting formulas (version 0.16.11, from the jsDelivr CDN, with cdnjs as a fallback) and three web fonts from Google Fonts. Without a connection the course still works; formulas then appear as plain TeX and the text uses system fonts. To typeset formulas offline, put the KaTeX distribution (`katex.min.js`, `katex.min.css`, `fonts/`) into `assets/vendor/katex/`; the page looks there last.

Progress (ticks, quiz answers) is stored in the browser's local storage. Nothing is sent anywhere.

## Files

| Path | Content |
|---|---|
| `index.html` | the page shell; loads the scripts below in order |
| `assets/config.js` | repository and branch that the notebook links point to |
| `assets/stats.js` | the statistics library used by the labs: distributions, tests, regression, GLMs, survival, mixed models, time series, PCA, clustering, multiple imputation, meta-analysis |
| `assets/plot.js` | a small canvas plotting class (axes, marks, legends, hover, drag) |
| `assets/app.js` | the application: routing, unit pages, labs, formula cards, quizzes, glossary, progress |
| `assets/course.css` | styles, including light and dark colours |
| `units/u01.js` … `units/u19.js` | one file per unit: text, formulas, labs, quiz, glossary terms, exercise list |
| `units/notation.js` | the page "How to read formulas" |
| `units/reference.js` | the method chooser and the page "About this course" |
| `units/data.js` | the small real data sets used by some labs |
| `tests/` | checks of `assets/stats.js` against SciPy, statsmodels and scikit-learn |

## Changing a unit

Each unit file registers its content with a few calls:

```js
SVL.unit({ n: 6, part: 2, title: "…", nb: "06_hypothesis_testing", ask: "…", time: [60, 180, 300],
           goals: [...], html: `…<div data-lab="u06-coin"></div>…<div data-formula="u06-t"></div>…`,
           work: `…`, quiz: [...], traps: [...], terms: [["p-value", "…"]], exercises: [["6.1", "method", "title", "domain"]] });

SVL.formula("u06-t", { title: "…", tex: String.raw`\p{t}{t} = \frac{\p{diff}{\bar{x} - \mu_0}}{\p{se}{s / \sqrt{n}}}`,
                       say: "read-aloud sentence", parts: [["t", "t", "name", "explanation"], ...], example: "…", why: "…" });

SVL.lab("u06-coin", { title: "…", lead: "…", controls: [R(id, label, min, max, step, value), B(id, label), ...],
                      plots: [{ id: "main", height: 280 }], stats: [["p", "p-value"]],
                      sim(L) { /* create data */ }, draw(L) { /* draw with L.P.main, set readouts with L.set */ },
                      read: "how to read the picture", tryit: ["…"], shows: "what it shows" });
```

In the text, `\( … \)` and `\[ … \]` enclose TeX, `[[term]]` links a glossary term, and `\p{key}{…}` inside a formula marks the part that the explanation with the same key belongs to. A lab is tagged "simulated data" unless it sets `simulated: false` (a calculator or drawing without data), `"real"` (published data) or another label.

Optional extras, used by the long unit 3: `<h2 data-toc="Short label">` gives a heading a short name in the jump list at the top of the page, `<h2 class="grp">` marks a heading that opens a group of sections, `<aside class="story">` is the box for a scene, and `<dl class="facts">` is a fact sheet. A unit can set `plan: "…"` to add a note to its row in the study plan. In a plot, `equal: "fit"` gives both axes the same unit length while keeping both requested ranges visible.

To check a change, open the page and look at the browser console: unknown glossary terms are reported there. A formula that cannot be typeset is shown as plain TeX.

## Tests

```bash
cd docs
node tests/run_tests.mjs          # compares assets/stats.js with stored reference values: 1,578 checks
python tests/reference.py         # regenerates tests/reference.json (needs scipy, statsmodels, scikit-learn)
```

## Limits

The labs are built for understanding, with the simplest version of each method (for example Breslow's handling of ties in the Cox model, and maximum likelihood for mixed models). For an analysis that matters, use the notebooks or a statistics package.

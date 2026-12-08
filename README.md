# GMAT study prep

A complete GMAT preparation course as a single-page web app. Open `index.html` in a browser; no server or install is needed.

- 18 topics across Quantitative Reasoning, Verbal Reasoning and Data Insights
- A lesson for every topic: plain-language theory, a step-by-step animation, formulas, traps and worked examples
- 4,023 practice questions ordered easy → medium → hard, each with a worked solution
- Timed tests: full three-section exam, single sections, quick 10-question sets, topic drills, and a set built from your mistakes
- Progress and a mistakes list, saved in the browser (localStorage)

The questions are original practice items in the style of the exam, not official GMAT questions, and the timed tests are not adaptive.

## Layout

| Path | What it is |
|---|---|
| `index.html` | The built app (everything inlined) |
| `src/` | Sources: question generators, verbal content, lessons, app code, styles |
| `build.py` | Joins `src/` into `index.html` |
| `test.js` | Validates every question (answer key, option count, no duplicates) |

## Build and check

```
python3 build.py
node test.js
```

Most quant and Data Insights questions are generated from seeded templates, so they are identical on every load. Question ids below 1000 belong to the first bank and must not change, because saved answers are keyed by id.

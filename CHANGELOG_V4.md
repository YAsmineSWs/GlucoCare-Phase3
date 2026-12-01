# GlucoCare Phase 3 · Version 4 changelog

V4 starts from V3 commit `e8786a7` on the separate `phase3-v4` branch.

| Feature | Version 3 | Version 4 | Reason for change | Verification |
|---|---|---|---|---|
| Today overview | Neutral heading and paired value cards | Personalized gradient hero, animated progress and a recent glucose sparkline | Make scenario progress and recent history visible at entry | Check starter readings, confirmation count and small-screen layout |
| Glucose history | Static chart | Animated line, area and points, ordered measurements, count and observed range | Make the latest readings and chart interpretation clearer | Save a backdated reading and verify the updated chart and history |
| Insulin | Static completion icon | Brief syringe and check animation, immediate status, and direct Back to Today action | Reinforce the save without delaying navigation | Confirm, cancel, verify duplicate guard and compare motion preferences |
| Reports | Existing selection, preview and print actions | Clearer sections and spacing, consistent pinned controls and print styling | Improve scanability and retain category control | Generate with one category, edit, invoke print and render a PDF |
| App motion | Static stages | Short stage entrances, pressed states, animated progress and save feedback | Reinforce interactions with minimal visual delay | Check standard and reduced-motion preferences |

## Source files

- `src/pages/Today.tsx` builds the hero, progress bars, shortcuts and chart from scenario state.
- `src/components/GlucoseTrend.tsx` renders a shared chronological SVG for Today and full history. Axis position represents reading order.
- `src/App.tsx` connects the shared chart to history and adds the direct return from injection confirmation.
- `src/components/UI.tsx` adds the confirmation animation elements.
- `src/styles.css` adds shared color and motion tokens, dashboard treatments, chart styles, report spacing and reduced-motion rules.
- `src/pages/Reports.tsx`, `index.html` and `src/App.tsx` identify the V4 demo.
- `src/lib/model.js` and `tests/model.test.mjs` isolate V4 records from previous versions.

## Before and after

| V3 Today at 320 × 700 | V4 Today at 320 × 700 |
|---|---|
| ![V3 Today with static overview cards](docs/v4/v3-today-320.png) | ![V4 Today with a progress hero, glucose chart and colored shortcuts](docs/v4/v4-today-320.png) |

Desktop captures use the same fresh scenario. [V3 desktop](docs/v4/v3-today-1440.png) · [V4 desktop](docs/v4/v4-today-1440.png)

## Task walkthrough counts

Counts are required button activations from a fresh Today screen, excluding typing, scrolling, error attempts and the operating system print dialog.

| Successful path | V3 | V4 | Difference |
|---|---:|---:|---|
| Review next injection → confirm | 2 | 2 | V4 adds confirmation motion and a direct route back to the overview. |
| Open glucose → save → full history | 3 | 3 | V4 adds a chart to Today and animates the full trend. |
| Open Doctor Summary → generate → print | 3 | 3 | V4 keeps the path and improves report spacing. |

The walkthrough compares the interface and interaction paths. Faster completion or improved satisfaction still require participant evaluation.

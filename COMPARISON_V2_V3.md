# GlucoCare Phase 3 · V2 to V3 comparison

## Major corrections

V3 turns the supplied dashboard mockup into a working interface backed by the same fictional scenario as V2. The two overview cards show the latest recorded glucose and the number of injections completed and remaining. A dedicated card prioritizes the next injection, and three labeled shortcuts lead to the existing insulin, glucose and Doctor Summary flows.

The insulin review puts the scheduled time and status before the dose. The glucose form groups its labeled fields, instructions and errors in one card. Doctor Summary places **Print / Save as PDF** and **Edit Selection** in the same sticky row, so a user can revise the selected categories while reviewing a long summary.

The responsive shell replaces the fixed desktop phone frame. Navy text, mint and sky overview cards, and a visible active tab adapt the prototype’s visual hierarchy. The prototype’s example counts, times and glucose values are represented by actual scenario state. An already-completed scenario offers **View Schedule** and **View Insulin History**.

## Before and after

| V2 Today at 320 × 700 | V3 Today at 320 × 700 |
|---|---|
| ![V2 Today with separate task cards and a two-action row](docs/v3/v2-today-320.png) | ![V3 Today with paired overview cards and three visible shortcuts](docs/v3/v3-today-320.png) |

Desktop captures at 1440 × 900 are also available. [V2 desktop](docs/v3/v2-today-1440.png) · [V3 desktop](docs/v3/v3-today-1440.png)

## Objective walkthrough

V2 and V3 were exercised in separate fresh Chromium contexts with the same fictional starting records, first scheduled injection, invalid glucose value, backdated correction and glucose-only summary. The counts below describe the required button activations on the successful path. Typing, scrolling, error-recovery attempts and the native print dialog are excluded.

| Task path | V2 | V3 | Observed difference |
|---|---:|---:|---|
| Today → review next injection → confirm | 2 | 2 | V3 adds an alternate shortcut to the same review and shows progress on Today. |
| Today → glucose form → save → full history | 3 | 3 | V3 reorganizes the form and keeps V2’s error recovery and just-saved highlight. |
| Today → Doctor Summary → generate → print | 3 | 3 | V3 groups preview actions and names the browser print/PDF behavior. |
| Edit categories from the default preview | 1 | 1 | In V2 the button was below the visible area at both tested sizes. In V3 it was visible on entry and while scrolled. |

The same shortest paths were retained. The verified changes improve the placement and visibility of controls. Independent completion, task time, unintended errors, and perceived ease, satisfaction, motivation, confidence and frustration still require participant testing. The example worksheet is a source of design hypotheses. [Simulated evaluation workbook](https://docs.google.com/spreadsheets/d/1REXJ5z769ZvUNnys1FD9-UWaqGN61u05Wc-zlazPp8A/edit)

## Reserve for V4

Run comparable sessions with representative users. Test whether people independently find the three shortcuts, understand the injection count and correct a negative glucose value. Observe real mobile keyboards, keyboard and screen-reader use, zoom, and the native Save as PDF flow on target browsers. Use those findings to prioritize V4 corrections.

[Detailed verification](VERIFICATION_V3.md) · [Revision traceability](REVISION_TRACEABILITY_V3.md)

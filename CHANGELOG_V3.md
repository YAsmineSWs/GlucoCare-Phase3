# GlucoCare Phase 3 · Version 3 changelog

V3 builds on the V2 source at commit `46fbaa4` on a separate branch, `phase3-v3`.

## Changes

| Area | V2 | V3 |
|---|---|---|
| Today | Separate glucose and injection cards, two quick actions, no injection count | Paired overview cards, completed and remaining counts, prominent next injection, and three compact quick actions |
| App frame | Simulated phone frame and status bar | Responsive branded interface with a wider desktop layout and consistent bottom navigation |
| Insulin | Existing review and validation; the review displayed the scheduled time below the input | The review places time and status together above the dose. Both dashboard entry points use the same confirmation flow. |
| Glucose | Decimal input, independent errors and saved-row highlight | Keeps the V2 behavior and places the entry fields in a distinct card with more readable labels and controls |
| Doctor Summary | Sticky export near the top and an edit action at the end | Sticky print/PDF and edit actions are grouped beside each other above the preview. Printed insulin status uses the same labels as Schedule. |
| Accessibility | Keyboard focus cues and labeled fields | Stronger focus indicators, larger controls, text-backed status colors and a clear active tab |
| Scenario | V2 identity and browser storage | V3 identity and isolated browser storage. The initial fictional data and reset behavior are preserved. |

## Changed files

- `src/pages/Today.tsx` renders the dashboard from existing scenario data.
- `src/App.tsx` connects the dashboard to existing flows and organizes injection and glucose form content.
- `src/components/UI.tsx` renders the updated shell and native navigation buttons.
- `src/pages/Reports.tsx` groups preview actions and applies consistent status labels.
- `src/styles.css` defines the responsive dashboard, updated colors, focus cues and print layout.
- `src/lib/model.js` and `tests/model.test.mjs` isolate V3 records and verify separation from preceding versions.
- `index.html` identifies the V3 browser tab and theme color.

## Run locally

```sh
npm ci
npm test
npm run build
npm run dev
```

Open the address printed by Vite. See [the V2-to-V3 comparison](COMPARISON_V2_V3.md), [verification](VERIFICATION_V3.md) and [revision traceability](REVISION_TRACEABILITY_V3.md).

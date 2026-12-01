# GlucoCare Phase 3 · Version 3 verification

Functional walkthroughs compared published V2 and local V3 in fresh headless Chrome contexts at 320 × 700 and 1440 × 900, with reduced motion enabled. Each context started from equivalent fictional scenario data.

| Check | Expected result | Actual result | Status |
|---|---|---|---|
| Dependencies | Install locked dependencies | `npm ci` completed using the populated npm cache | Pass |
| Model tests | Existing coverage still passes | `npm test` passed all 10 tests, including the updated storage isolation check | Pass |
| TypeScript and production bundle | Compile and build | `npm run build` completed | Pass |
| Local preview | Start Vite and load V3 | Development server responded on port 5176 and V3 loaded in Chrome | Pass |
| Dashboard | Three labeled actions visible, progress reflects data | All three shortcuts fit the initial V3 viewport at both sizes. Progress went from 0 completed to 1, and the all-completed state linked to Schedule. | Pass |
| T1 insulin | Explicit confirmation, validation, update and duplicate prevention | Both V3 entry points reached the review; invalid dose was rejected; valid confirmation updated Schedule. The completed card had no repeat action, and the model test verified the timestamp guard. | Pass |
| T2 glucose | Recover from a negative value and missing date; find the saved entry | Errors appeared on their own fields, focus moved to the invalid value, the other field stayed intact, and the backdated correction was highlighted in both lists. The decimal keyboard hint was present. | Pass |
| T3 summary | Reject empty selection; preserve choices and export | Glucose-only preview and retained selection verified. V3 edit/print controls were visible on entry and while scrolled. Print invocation and Chromium PDF rendering succeeded. | Pass |
| Responsive behavior | No page or main-content horizontal overflow | Checked Today, glucose, selection and preview at both sizes. | Pass |
| Keyboard and navigation | Primary action keyboard-accessible, active tab identified | Tab focused the next-injection action with a visible indicator; Enter opened review. Reports announced its active state with `aria-current`. | Pass |
| Storage and scenario reset | Recorded data survives reload and reset restores scenario | Confirmed a saved dose and reading after reload. Reset restored dose and reading defaults and all report categories. | Pass |
| Device, accessibility and native print coverage | Verify target touch devices, assistive tech, zoom and saving through native print UI | Browser automation covered functional and keyboard smoke checks and headless PDF generation. Further device and accessibility testing is pending. | Pending |
| Participant outcomes | Compare human completion, timing, errors and experience ratings | No participant measures collected in this implementation pass. | Pending |

See [V2-to-V3 comparison](COMPARISON_V2_V3.md) for screenshots and objective interaction counts.

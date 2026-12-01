# GlucoCare Phase 3 · Version 4 verification

Browser walkthroughs used fresh headless Chrome contexts with the same fictional scenario in published V3 and local V4. Desktop and tablet checks used standard motion. The phone check used reduced motion.

| Check | Expected result | Actual result | Status |
|---|---|---|---|
| Dependencies and build | Locked dependencies install and TypeScript/Vite build succeeds | `npm ci` completed from the populated cache. `npm run build` produced HTML, CSS and JavaScript. | Pass |
| Automated tests | Existing tests pass and storage isolation is covered | `npm test` passed 10/10 tests, including duplicate timestamp protection and separation from V1–V3. | Pass |
| Local server | V4 opens in the browser | `npm run dev` served V4 at localhost port 5177. | Pass |
| Dashboard and navigation | All shortcuts work and the active tab is identified | All three shortcuts opened their intended flow. At the tested sizes the shortcuts were visible on entry, and Reports exposed `aria-current`. | Pass |
| Insulin | Cancel without recording; reject mismatched dose; confirm once | Cancel left progress at zero. Wrong dose showed an error. Confirmation updated the schedule and removed the completed card’s record action. | Pass |
| Progress | Compute counts and show all-complete state | Started at 0/4, updated to 1/4 with a 25% fill, and showed 4 completed with a Schedule link once all doses were recorded. | Pass |
| Glucose | Handle negative and missing-date inputs; retain valid values | The invalid input received focus. Correcting one field preserved the other. The valid correction saved and was highlighted in history. | Pass |
| Charts | Reflect the scenario and saved readings | The dashboard rendered three points initially. After saving a backdated reading, the history chart rendered four points in chronological order and exposed the same values in its text alternative. | Pass |
| Motion | Animate charts, progress and injection feedback with standard motion; render them statically with reduced motion | Verified chart trace, progress fill, syringe and check animation styles. With reduced motion the line stayed visible and those animations were disabled. | Pass |
| Doctor Summary and export | Validate empty selection, preserve categories and export only chosen information | Glucose-only preview passed; Edit Selection preserved choices; printing hid controls and generated a Chromium PDF. | Pass |
| Persistence and reset | Reload preserves records; reset restores defaults | Verified saved dose and reading after reload. Reset restored the starter schedule, readings and report categories. | Pass |
| Responsive and keyboard smoke checks | No horizontal overflow; clear keyboard focus and activation | Checked Today, glucose form, selection and preview at 320 × 700, 768 × 1024 and 1440 × 900. Tab showed visible focus and Enter opened the injection review. | Pass |
| Native and assistive technology checks | Verify physical devices, mobile keyboards, screen readers and native Save as PDF | Headless verification covered the print call and rendered PDF. Real hardware, broader accessibility testing and native dialog interaction are pending. | Pending |
| Participant evaluation | Measure task time, independent completion, errors and perceived usability | No participant measurements were collected. | Pending |

[V4 recorded-injection confirmation](docs/v4/v4-injection-recorded.png)

## Participant retest

Use the same fresh scenario in V3 and V4 and alternate presentation order. Ask participants to confirm the first injection, recover from a negative glucose input and find the saved reading, then produce a glucose-only summary and locate PDF export. Record independent completion, time, unintended errors, and whether the progress and motion helped them recognize the saved state. Include a reduced-motion walkthrough.

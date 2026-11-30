# GlucoCare Phase 3 · Version 2

V2 lives on the `phase3-v2` branch. The deployed V1 remains on `main` and is preserved by the `v1.0` tag.

## Changes by file

| File | Change and reason |
|---|---|
| `src/App.tsx` | Renamed injection actions and added the recorded timestamp to confirmation. Reworked glucose entry to show independent field errors, retain the draft during correction, confirm saves in place, and highlight the new entry even when backdated. Top-level tab changes reset the navigation trail. Removed screen transitions to make feedback immediate. |
| `src/pages/Reports.tsx` | Moved Doctor Summary selection into Reports and made export visible at the top of the preview. The back action returns to the existing selections. Kept history and the report explainer accessible. |
| `src/components/UI.tsx` | Changed the visible status labels to Scheduled and Completed while retaining the existing stored status values. |
| `src/lib/model.js` | Created an independent V2 storage namespace and exposed field-level reading validation. Aligned numeric persistence with accepted decimal entries. |
| `src/styles.css` | Styled field errors, saved entries, grouped summary options and keyboard focus cues using the existing visual identity. |
| `index.html` | Identified V2 in the browser tab. |
| `tests/model.test.mjs` | Checked independent field validation and small positive decimal persistence. Updated the namespace test to verify isolation from both V1 and Output C. |
| `CHANGELOG_V2.md`, `AI_USE_V2.md`, `VERIFICATION_V2.md` | Recorded implementation decisions, evidence and verification. |

## Revision traceability

The evaluation workbook contains simulated examples. The issues below are hypotheses for subsequent usability evaluation.

| Finding ID | Potential issue | Affected task | Design modification | Expected outcome | Verification method |
|---|---|---|---|---|---|
| V2-01 | SIM03 suggests injection confirmation is difficult to locate | T1 | Use Record Injection on Today and Schedule and show the scheduled details on confirmation | Better action visibility and fewer searching interactions | Start on Today, record the highlighted injection, then find its updated Schedule status |
| V2-02 | Users may be uncertain whether an injection was saved | T1 | Show Completed and the recording time after explicit confirmation | Clear system status and confidence; duplicate records prevented | Confirm once, check the completed card, and run the duplicate timestamp test |
| V2-03 | SIM02 and SIM05 suggest negative-value recovery can cause confusion | T2 | Place independent messages and correction guidance by the relevant input; preserve the other field | Faster error recognition and recovery | Enter a negative value with a valid date; correct it and save |
| V2-04 | A timestamp-sorted list can bury a newly saved, backdated entry | T2 | Show confirmation and highlight the entry in Recent Readings; retain chronological full history | Clear save feedback and easier recognition | Save a backdated entry and locate it in both lists |
| V2-05 | SIM01, SIM03 and SIM04 suggest selection options can be difficult to find | T3 | Group related selections directly in Reports, with a single Generate Summary action | Fewer navigation steps and clearer workflow | Open Reports, generate with a subset, then return to edit |
| V2-06 | Simulated export feedback suggests the export control can be missed | T3 | Put Export Summary immediately above the preview with the browser PDF instruction | Better visibility of the next action | Generate, find export and verify the print action |

## Preserved behavior and limitations

Today, Schedule, Reports and Profile remain in the original teal-and-mint interface. Injection confirmation, scheduled dose validation, duplicate prevention, report preview, print export, history, local persistence and scenario reset remain available. V2 starts with independent fictional data. PDF saving depends on the browser print dialog. The addition of new entries and temporary feedback are distinct: entries persist on reload, while the “Just saved” highlight is session feedback.

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `npm test` for model checks and `npm run build` for the TypeScript check and production bundle.

## Iteration 2

Measure independent completion, time and unintended errors for all three tasks on phone and desktop. Check whether users understand the units, identify the completed dose, recover from negative input, and find PDF export without assistance. Collect satisfaction, motivation, confidence and frustration ratings using the same task protocol. No participant outcomes have been collected for this implementation.

For a later three-version comparison, keep one repository, tag each evaluated commit and publish each build under its own Pages path with a simple version index. Preserve the existing V1 link and use separate storage keys so the same browser can open all versions independently.

## Evaluation follow-up for publication

SIM02 suggests providing more guidance on glucose units. The form now includes an example and connects the unit instructions to the input for assistive technology. SIM04 suggests making export easier to find. The print/PDF control stays visible as the user scrolls the preview.

| Simulated measure | V1 | V2 |
|---|---:|---:|
| Independent completions, all tasks | 10/15 | 13/15 |
| Median independent completion time, T1 | 27 s | 25 s |
| Median independent completion time, T2 | 42 s | 37.5 s |
| Median independent completion time, T3 | 58 s | 54 s |
| Unintended errors, all tasks | 12 | 5 |

These figures describe the simulated workbook rows and are planning examples for the next participant evaluation.

[Simulated evaluation workbook](https://docs.google.com/spreadsheets/d/1REXJ5z769ZvUNnys1FD9-UWaqGN61u05Wc-zlazPp8A/edit)

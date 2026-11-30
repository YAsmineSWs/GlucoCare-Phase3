# V1 release gate — complete before iteration 1
Run npm ci, npm test and npm run build. Record the date, environment, expected and actual outcomes, and pass/fail. Run npm run dev and use its printed URL. Start each session from Profile > Restore Initial Data.

| ID | Check | Expected result | Actual / status |
|---|---|---|---|
| B1 | npm ci and npm run build | Clean install and build | Pending |
| T1a | Schedule > noon dose; enter -5 then 6 | Reject negative; valid confirmation changes only noon to Taken | Pending |
| T1b | Open a different dose; cancel | No change to schedule or history | Pending |
| T1c | Open insulin history and reload | Recorded noon dose appears once and persists | Pending |
| T2a | Log reading -5, correct to 8.2 | Error then successful save | Pending |
| T2b | View glucose history and dashboard | 8.2 appears with correct date and unit when most recent | Pending |
| T2c | Enter unusual positive value | Confirmation required; no treatment advice | Pending |
| T3a | Deselect all categories, generate | Error; selection clears error | Pending |
| T3b | Select glucose only, generate | Preview includes glucose records but not unselected categories | Pending |
| T3c | Export Summary | Browser print dialog; report can be saved as PDF | Pending |
| G1 | Refresh and reopen | Saved records persist in same browser/origin | Pending |
| G2 | Restore Initial Data | Four initial doses, three readings, default categories and clean form | Pending |
| G3 | Mobile and desktop view, keyboard | Navigation usable, readable, focus visible, no obstructed controls | Pending |
| G4 | Deployment URL | Opens in a fresh browser and supports essential tasks | Pending |

Model tests: 8 passed, 0 failed (see log). No actual participant results are included. Mathematical correctness: document any calculated outputs separately; do not treat model tests as participant observations.

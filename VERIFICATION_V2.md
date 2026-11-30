# GlucoCare Phase 3 · Version 2 verification

Browser checks used Playwright with headless Chrome at 320 × 700 and 1440 × 900. The browser runner was installed outside the repository for this verification. The simulated evaluation workbook informed the design hypotheses and supplied no results for these checks.

| Check | Expected result | Actual result | Status |
|---|---|---|---|
| Install locked dependencies | `npm ci` completes | Clean installation completed with 84 packages added | Pass |
| Run automated tests | Existing and new model tests pass | 10 of 10 passed with `npm test` | Pass |
| TypeScript compilation | `tsc -b` reports no errors | TypeScript step in `npm run build` completed | Pass |
| Production build | Vite produces the distribution | `npm run build` generated HTML, CSS and JavaScript | Pass |
| Development server | App loads from Vite | Both browser runs loaded the app on localhost port 5175 | Pass |
| T1 injection recording | Direct access, explicit confirmation, immediate completion | Cancel returned to Today; confirmation showed Completed; Schedule updated without reload | Pass |
| T1 duplicate protection | Completed dose has no record action and cannot overwrite the timestamp | Browser confirmed no action on the completed card; model test confirmed unchanged timestamp | Pass |
| T2 negative value and recovery | Inline glucose message, valid date retained | Negative value showed a glucose-specific error; correction cleared it and retained date | Pass |
| T2 missing date and recovery | Inline date message, valid reading retained | Cleared date showed its own error; corrected date saved 8.25 mmol/L | Pass |
| T2 saved confirmation and history | A backdated reading is visible after saving | Inline confirmation, highlighted Recent Readings entry and matching full history row verified | Pass |
| T3 summary | Empty selection rejected; selected content shown and choices preserved on edit | Empty selection produced guidance; glucose-only preview had one section; Edit Selection preserved choices | Pass |
| T3 print/export | Export invokes the browser print action and the printable summary is available | Verified `window.print()` invocation, print-only visibility rules and Chromium PDF rendering | Pass |
| Responsive layout | Main task screens fit phone and desktop widths | No horizontal overflow on checked screens at either viewport; both task runs completed | Pass |
| Storage and reset | Saved records survive reload; scenario reset restores defaults | Dose completion and glucose row survived reload; reset removed additions and restored category choices | Pass |
| Native print dialog and real devices | Browser UI supports saving the summary on target devices | Headless checks covered the web print path; native dialog interaction, touch hardware and Safari remain to be checked | Pending |
| Participant evaluation | Collect task metrics and ratings using the same protocol | No participant data collected for this implementation | Pending |

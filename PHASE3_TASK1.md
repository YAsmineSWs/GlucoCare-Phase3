# Phase 3 — Task 1: Initial Website Implementation

## Continuity with Phase 2
GlucoCare is intended for adults with insulin-treated diabetes. Its essential tasks are reviewing and recording an insulin injection, recording and reviewing blood glucose, and preparing a doctor summary. Output C (https://yasminesws.github.io/GlucoCare029/) is the implementation baseline. Phase 1 identified potential benefits of centralizing health information and using clearer language through synthetic data; these are preliminary design motivations, not evidence from actual patients. Phase 2 established the teal/mint visual identity, four-tab navigation and interactive workflows (Phase 2 report, pp. 155–193). The report notes that formal functional and accessibility results were not recorded.

## Initial website
The supplied Output C React/TypeScript project was inspected and adapted with ChatGPT (GPT-6.2) for Phase 3. The original source archive remains separate. The V1 candidate retains the established visual design and all three essential workflows, using browser-local storage and fictional sample information. No medical service, real patient records, dose recommendation, authentication, or live device integration is provided. Report export invokes browser printing; PDF creation depends on the browser's print options.

## Changes from Output C
- Separate Phase 3 V1 storage namespace so earlier prototype records do not contaminate sessions on the same origin.
- Centralize measurement-date validation and recording in the model; reject invalid values/dates and duplicate record IDs.
- Restore the selected report categories, glucose form default, saved reading, navigation trail and error states on scenario reset, in addition to sample records.
- Clear stale glucose warning when date changes and report-selection errors when selections change.
- Add version and fictional-demo labels to the dashboard, profile and report preview.
- Add three automated tests covering the revised model behavior.

## Verification evidence
The uploaded baseline source passed 5/5 existing Node tests. The V1 candidate passed 8/8 model tests; see UNIT_TEST_RESULTS.txt. These establish model behavior only, not complete task usability. A baseline build attempt failed at Vite because the uploaded dependencies contained macOS ARM native modules rather than Linux modules; a clean dependency installation did not complete in this environment. Browser navigation to a local server was blocked by the environment. The revised source therefore still requires a clean build and human or browser-driven interaction checks before it can be frozen and released. No participant testing or deployment was performed here.

## References
- SOEN 357 Project Phase 3, sections 2–4 and 7.1–7.2.
- GlucoCare Phase 1 report, sections 2–7 (synthetic data).
- GlucoCare Phase 2 report, pp. 174–193 and 197.

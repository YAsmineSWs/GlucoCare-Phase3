# GlucoCare · SOEN 357 Phase 3 · Version 4

GlucoCare is a React, TypeScript and Vite educational prototype for three fictional tasks: recording a scheduled insulin injection, logging and reviewing a glucose measurement, and generating a Doctor Summary.

## Run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm test` for model tests and `npm run build` for the production bundle in `dist`.

Start on Today. Use **Record Insulin** to review and confirm a scheduled injection, **Log Glucose** to save a measurement and view history, or **Doctor Summary** to select sections and preview or print the report. Choose **Save as PDF** in the browser print dialog. **Profile → Restore Initial Data** resets the fictional scenario.

V4 stores records in its own browser-local namespace. The dashboard and history charts use those records. Reduced-motion mode displays the same chart and status with animations disabled. All sample information is fictional and intended for coursework. Do not enter real health information or use the prototype for treatment decisions.

## Versions and evidence

- [V1 website](https://yasminesws.github.io/GlucoCare-Phase3/)
- [V2 website](https://yasminesws.github.io/GlucoCare-Phase3/v2/)
- [V3 website](https://yasminesws.github.io/GlucoCare-Phase3/v3/)
- [V4 changelog and comparison](CHANGELOG_V4.md)
- [V4 verification](VERIFICATION_V4.md)
- [V4 revision traceability](REVISION_TRACEABILITY_V4.md)
- [AI use](AI_USE_V4.md)

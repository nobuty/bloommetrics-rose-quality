# BloomMetrics | Rose Quality Lab
Independent AI-assisted Data Science portfolio prototype by Tyrone Syuma, focused on rose-quality operational monitoring. All farm names, varieties, stock figures and sample/claim records are fictional; not affiliated with any employer. No live Floriday, ERP, or farm integrations.
## Run
Open a static HTTP server pointed at this repository (for example `python -m http.server 8000`), then visit localhost. Node tests: `node test.mjs`.
## Workflow
- Filter 54 fictional completed vase-life trial batches across three farms, three varieties and three weeks.
- Sample-weighted mean days, percentage of stems reaching illustrative 10-day threshold, unique flagged batches, unreserved stock.
- Batch quality checks: below-target mean, stem length below illustrative variety specification or grade B. Recurring concern: >=2 batches averaging below target in farm/variety group.
- Add validated batch observations with stock consistency checks; export filtered CSV and claim register. Update linked claim status and notes; browser-local audit log.
- Dashboard and register are recalculated from data, with localStorage persistence. Claim overdue date fixed at 2026-12-28 for reproducibility.
- Demonstration only: no actual scientific or commercial trial records, real company data, identities, customer accounts or recommendations.

Live demo: https://bloommetrics-rose-quality.centeredmug64.chatgpt.site

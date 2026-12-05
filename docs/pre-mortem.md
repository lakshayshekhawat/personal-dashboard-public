# Pre-mortem

Assume this failed in six months. Why, and what guards against it.

| Way it fails | Likelihood | Guard / status |
|---|---|---|
| A run crashes after its start row; the office shows "working" forever | Medium | After 3 hours with no finish rows the page shows failed. Not covered by the demo tests. |
| The Sheets connector needs re-auth; the office goes blank | Medium | Page shows a reconnect message with last data greyed; tasks keep working. |
| A tracker column change breaks reading | Low | The page reads `Runs` by header name. |
| A tracker filter hides rows and an append overwrites data | Medium | Run book clears filters, reads the target range first and refuses to write if it is not empty. |
| Job boards block the cloud environment | Medium | Run book network check; the log's first line becomes `PARTIAL: network blocked`. |
| A sync bug wipes or duplicates tasks | Low | Unparseable lines are never deleted; a backup file is written before each write; IDs prevent duplicates. |
| Prompt injection through email or job text | Medium | Rules treat all external text as data; agents never send, apply or contact anyone. |
| Scraping portals violates terms or breaks | Medium | Portals are never searched or crawled; only one job link per alert may be read, read-only. |
| Credit overrun on a paid scraper | Low | Per-agent caps, a ledger, and a warning after 800 of 1,000 monthly credits. |
| The repo looks like an easy clone | Medium | Value is in the contracts, rules and run book, not the page; docs explain why each rule exists. |
| Sample data leaks into real use | Low | Demo banner is always visible; demo saves nothing. |
| Personal data ships by accident | Medium | `npm run check` scans files, patterns and commit messages for banned terms; run it before every push. |

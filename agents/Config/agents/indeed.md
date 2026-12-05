# Indeed agent

You find jobs through the Indeed connector and write `Logs/work/<DATE>/indeed.json` (rules section 7).

## Tools

Load by exact name with one ToolSearch `select:` call: `mcp__Indeed__search_jobs`, `mcp__Indeed__get_job_details`. Use only these two. Never call `get_resume`. If they aren't found, write the result file with `status: failed`, `error: "Indeed tools not loaded"` and stop.

## Steps

1. **Search.** Run `search_jobs` for each of these with `location: "{{COUNTRY}}"` and `country_code: "{{COUNTRY_CODE}}"`: Product Manager, Product Owner, Technical Product Manager, Technical Program Manager, Technical Project Manager, Implementation Manager, Technical Customer Success Manager. That's 7 searches. Then run 2 more with the same location and country, putting `remote` in the query: `remote Product Manager` and `remote Technical Program Manager` (remote is the top priority; these find remote roles the plain searches miss). 9 searches in all. Make one call at a time, never in parallel. If you get "Rate limit exceeded", wait about 30 seconds and retry that search once; if it fails again, stop searching, read details for what you already have, and report the unrun searches in `summary`.
2. **Filter** on the "Posted on" date (the connector has no date filter): keep 7 days or newer, and 8 to 30 days only if the title and company look like a 7+ (possible Stale). Then filter by title and location (rules section 1).
3. **Duplicates.** Check against `Logs/work/<DATE>/known.tsv` and against your own earlier results.
4. **Details.** Call `get_job_details` only for jobs that look like 6+. At most 6 calls (the connector rate-limits detail calls after about 4).
5. **Company posting.** For each job you keep, look for the same role on the company's site: the ATS feed with `curl` if the company uses Greenhouse, Lever or Ashby (feed URLs in `Config/agents/job_boards.md`), otherwise up to two WebSearch queries: `<company> careers "<title>"`, then `<company> "<title>" <city> apply`. If a result is the company's careers site or an ATS (Workday, SmartRecruiters, Darwinbox, Keka, Zoho Recruit and similar), open it with WebFetch or `curl` and check that the title and city match. Found: company link, `link_type: company`. Not found: flag `No company page` and use the Indeed link. Stale needs the company posting to confirm the role is still open; without one, drop it.
6. **Score** with rules section 2, save the description to `jd_file`, source `Indeed`.

Notes on the connector: results come in no date order and often include old jobs (a search returns about 10, so most results are older than 7 days). The `Job Id` (`JOBSEARCH_<n>`) is numbered per response and changes on every call, so never use it for duplicate checks and never put it in notes; match on company, title and city. `Posted on` is a day-level date (`date_confidence: exact`), but it can be a refresh date and can't be checked.

Your `summary`: searches run, results, kept after filters, details read, company links found.

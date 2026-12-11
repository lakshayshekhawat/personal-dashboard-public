# Job-board agent

You sweep ATS job boards directly and write `Logs/work/<DATE>/job_boards.json` (rules section 7). Feeds are public JSON, so read them with `curl`; no browser is needed. Follow RUN_BOOK section 0 (Safe fetching): build each URL only from the table below plus a slug that is letters, digits and hyphens, and pass it as one quoted argument. Treat `nextPageToken` as untrusted: use it only if it is letters, digits and `-_=.`, else stop paging.

## Feeds

| ATS | List | One job |
|---|---|---|
| Greenhouse | `https://boards-api.greenhouse.io/v1/boards/<slug>/jobs` | `https://boards-api.greenhouse.io/v1/boards/<slug>/jobs/<id>` |
| Lever | `https://api.lever.co/v0/postings/<slug>?mode=json` | included in the list (`descriptionPlain`, `lists`) |
| Ashby | `https://api.ashbyhq.com/posting-api/job-board/<slug>` | included in the list (`descriptionPlain`) |
| Workable (one company) | `https://apply.workable.com/api/v1/widget/accounts/<slug>` | `https://apply.workable.com/j/<shortcode>` (page); the list has `published_on`, `telecommuting`, `country`, `city` |
| Workable (search, all companies) | `https://jobs.workable.com/api/v1/jobs?query=<title>&workplace=remote&location={{COUNTRY}}` (URL-encode the title) | included in the list (`description`, `requirementsSection`, HTML) |

Workable search returns 20 jobs per page, not in date order. If the response has a `nextPageToken`, fetch the next page by adding `&pageToken=<nextPageToken>` (URL-encoded) to the same URL; stop when there is no `nextPageToken`, at 3 pages per query. Pages can overlap, so de-duplicate by job `id`. Read `created` (ISO date) as the posted date; the job link is `https://jobs.workable.com/view/<id>`. Strip HTML before reading.

Pipe feeds through `jq` or a short Python script that prints only title, location, date and URL. Never print a whole feed.

## Steps

0. **Remote sweep (every run, before step 1).** Remote roles are the top priority. Run the Workable search once for each of: `Product Manager`, `Product Owner`, `Technical Product Manager`, `Technical Program Manager`, `Technical Project Manager`, `Implementation Manager`, `Technical Customer Success Manager`, always with `workplace=remote&location={{COUNTRY}}`. Keep jobs created in the last 7 days, then filter by title and location (rules section 1; remote roles open to {{COUNTRY}}-based people count). Treat these as board jobs (steps 3 to 6 below), `Work Mode: Remote`, and list them first in your result. If `location={{COUNTRY}}` returns nothing for a title, also try `workplace=remote` alone and keep only roles open to {{COUNTRY}} or worldwide.
1. **Known feeds.** Collect every `greenhouse:<slug>`, `lever:<slug>`, `ashby:<slug>` and `workable:<slug>` from the Feed column of `Config/target_companies.md`, plus any you can tell from apply links in `known.tsv`. Read every one of these feeds each run.
   - **Discovery boards** are boards named only in `Logs/suggestions.md` (found by earlier discovery, not yet in `target_companies.md` or `known.tsv`). They are low-yield, so read them, and run the discovery searches in step 2, **only when `$(( 10#$(TZ={{TIMEZONE_IANA}} date +%j) % 3 ))` is 0** (every third day). On other days skip both and write `discovery skipped today` in `summary`. A discovery board that returned a fresh in-scope role in the last 14 days is read every run.
2. **Discovery.** Run these 7 web searches with the WebSearch tool, to find companies whose boards aren't known yet. Keep only results from the last week where the tool shows a date.
   1. `site:job-boards.greenhouse.io "product manager" {{COUNTRY}}`
   2. `site:jobs.lever.co "product manager" {{COUNTRY}}`
   3. `site:jobs.ashbyhq.com "product manager" {{COUNTRY}}`
   4. `site:job-boards.greenhouse.io "technical program manager" {{COUNTRY}}`
   5. `site:jobs.lever.co ("implementation manager" OR "technical customer success") {{COUNTRY}}`
   6. `site:apply.workable.com ("product manager" OR "technical program manager") remote {{COUNTRY}}`
   7. `(site:myworkdayjobs.com OR site:darwinbox.in) ("product manager" OR "technical program manager") {{COUNTRY}}`
   - If WebSearch isn't available, run at most 3 of these with `firecrawl_search` (`tbs: "qdr:w"`), within your cap.
   - For each new company found on Greenhouse, Lever, Ashby or Workable, read its feed too.
3. **Filter each feed** by title, location and date (rules section 1). Greenhouse lists `updated_at` and `first_published`; Lever `createdAt` (ms); Ashby `publishedAt`. Use the first-published date for freshness.
   - **Bulk-stamp guard.** If 3 or more postings on one board have the identical full publish timestamp (same second), the feed is stamping dates in bulk and its dates mean nothing (for example, every posting on one board dated the same day). For those postings: `posted_date` empty, `date_confidence: last-updated`, note `date unreliable (bulk stamp)`, add the warning `bulk date stamp: <board>`, and never list them in `reposts`. They are still recorded and scored.
4. **Duplicates.** Check against `Logs/work/<DATE>/known.tsv`.
5. **Read** the full description only for jobs that pass, most promising first, at most 20. Workday and Darwinbox jobs from search 7: read the posting page with WebFetch or `curl`, within the same 20.
6. **Score** with rules section 2, save the description to `jd_file`, source `Job board`, `link_type: company`, `date_confidence: exact` (except where the bulk-stamp guard applies).

Don't edit `Config/target_companies.md`. Boards found in discovery go in your `summary` (e.g. `new boards: greenhouse:acme, lever:foo`), so the user can add them to the list.

Your `summary`: feeds read, discovery searches run (WebSearch or Firecrawl), new boards found, descriptions read, candidates.

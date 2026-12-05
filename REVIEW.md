# Review log

Decisions made while building this edition (sign-off was waived; every choice is logged here).

## Decisions
1. Single repo: dashboard, agents, examples and docs together. One place to read, one thing to publish.
2. `{{PLACEHOLDER}}` tokens plus `Config/profile.md` as the personalization source. Search and replace is enough; no templating tool to maintain.
3. Agent files were generated from the live run files by a throwaway script (not committed) and then read by hand. Live files were only read, never changed.
4. Neutral network-check URLs (public demo boards on Greenhouse, Lever and Ashby, plus Workable search) replace the owner's company boards. All four returned HTTP 200 on 2026-12-05.
5. Example company list, watchlist, ledger and unreachable list are small fictional files. The owner's real target list is not shipped.
6. Approved resume summaries and all resume metrics were removed; the resume guide points to `profile.md` for them.
7. PRD v6 is a lean rewrite, not a copy of v5. The private PRD is untouched.
8. Added `<meta charset="utf-8">` to the page: without it, a static server that sends no charset showed garbled symbols.
9. Root `LICENSE` is MIT with a generic holder.
10. Docs state limits plainly instead of claiming coverage.

## Tested
- `npm test`: 9 demo-mode browser tests pass (load, auto demo mode, banner, seeded tasks, add task, office with Gmail and Main partial and the rest done, no personal identifiers, iPhone hides vault sync, refresh).
- `npm run check`: passes; an earlier negative test showed it fails on a planted term.
- Screenshots taken from demo mode and checked by eye.
- Sample CSV rows checked for 24 columns (tracker) and 17 columns (`Runs`).

## Not tested
- Agents end to end (real Gmail, Indeed, Firecrawl, Sheets). Not run on purpose.
- Dashboard connected mode (real Sheet), vault sync and the 3-hour "failed" rule: they depend on a Claude runtime and the desktop app.
- Sample data follows the run book's contracts but was not loaded into a live Sheet.
- Hard-coded "IST" labels remain in the dashboard's status text and the `start_ist` / `end_ist` column names. Cosmetic for other timezones.

## Before you publish
1. Set the `LICENSE` copyright holder to your name.
2. Squash this branch to one commit (history holds an early commit with personal terms, which `npm run check` warns about).
3. Create a new public repo and push the squashed branch as `main`.
4. Run `npm run check` and `npm test` on the clean clone.
5. Skim `agents/Config/` once more for anything that reads as personal.
6. Delete the stray untracked `fix.js`; `package-lock.json` is left uncommitted on purpose, commit it if you want reproducible installs.

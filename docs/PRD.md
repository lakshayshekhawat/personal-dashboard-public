# PRD: Job-search command center

*v6 · public edition · Status: built, demo mode tested. Supersedes the private v5 (calendar task manager plus agent office).*

## 1. Summary
A calendar task manager that stays open all day, plus an illustrated "agent office" that shows whether the daily job-search agents ran. The agents pull job listings from email alerts, a job-search connector, public ATS feeds and company career pages, score each job against a profile, and write the results to a Google Sheet tracker. The dashboard reads one tab of that Sheet (`Runs`) to draw the office. Applying to jobs stays outside the dashboard.

## 2. Background
- Job hunting is repetitive and scattered across alerts, boards and career pages. Agents can sweep these daily; a person still needs to see, in one glance, what ran, what failed, and what to do today.
- The tracker stays in a Google Sheet (tabs `Top`, `Overflow`, `Extras`, `Applied`, `Runs`). The dashboard never edits it.

## 3. Objective and key results
Know what I am doing today, what I finished on any day, and whether the agents ran, in one window.
1. Tasks logged on at least 5 days a week.
2. A failed or partial run is visible in the header chip within an hour of its schedule.
3. No task stays overdue more than 3 days without being moved or re-dated.

## 4. Audience
The owner (primary). Readers of the repo (recruiters, hiring managers, other job seekers) get a demo mode that needs no accounts, plus setup docs to run their own copy.

## 5. Scope (MoSCoW)
- **Must:** tasks (add, edit, move, delete); month calendar with completed tasks and run markers; today's board; Office tab with live states and a detail panel; header chip; `Runs` tab contract; demo mode; works on phone and desktop.
- **Should:** overdue flag, tags, 7-day history dots, refresh button, optional two-way sync with a Markdown task file (desktop app only).
- **Could:** keyboard shortcuts, weekly done count.
- **Won't:** recurring tasks, job lists in the dashboard, editing the Sheet from the page, notifications, multiple users. Voice is a future item.

## 6. Features and acceptance criteria
**F1 Tasks.** A card added in To do survives a reload. Moving a card to Done stamps `completed` with today; moving it back clears it. A task due before today and not done shows Overdue. On other days' Due lists, Start and Done work; Done stamps today. Today's To do shows tasks due today, overdue, or undated.
**F2 Calendar.** A past day lists the tasks completed on it; today shows the live board; each day shows a count and the run marker of its latest run.
**F3 Office.** Each agent shows one state: working, done, partial, failed, or asleep (no run today), plus 7 dots. A start row with no finish rows means all six work. Clicking an agent opens counts and errors, with links to the log and the Sheet.
**F4 Header chip.** Shows status, start time, Top count and open suggestions for today's run; "No run yet" before the schedule; click opens the Office tab.
**F5 Phone.** At 390 px: no sideways scroll, calendar above board, tap targets 44 px or more. Voice and desktop-only features are hidden on iPhone.
**F6 Vault sync (optional, desktop app).** Tasks sync both ways with a Markdown file; unparseable lines are never deleted; the later edit wins. Hidden on web and iPhone.
**F7 Demo mode.** With `?demo=1`, or when no Claude runtime is present, the page shows sample tasks and sample runs, labels them as sample data, and saves nothing.

## 7. Data contract: `Runs` tab
Append-only, written by the main agent only. Columns A to Q: `run_id, date, agent, status, start_ist, end_ist, model, seen, duplicates, candidates, top, overflow, firecrawl_credits, open_suggestions, error, summary, log_url`. `status` is `running` (start row), `ok`, `partial`, `failed` or `skipped`. The page reads by header name, not position. A start row older than 3 hours with no finish rows is shown as failed. See `examples/runs.sample.csv`.

## 8. Technology
One HTML file, vanilla JS, no build step. Pixel-art sprites in `dashboard/office/`. Task storage is the host page's per-user storage; run data comes from a Sheets read. Everything user-specific is in one `CONFIG` block.

## 9. Risks
See `pre-mortem.md`.

## 10. Test scenarios
See `test-scenarios.md`.

## Changelog
- **v6:** public edition. Adds demo mode, `CONFIG` block, profile template, agent briefs and sample data. Drops personal data and logs.
- **v5:** tracker split into `Top` and `Overflow` tabs.
- **v1 to v4:** calendar task manager, agent office, vault sync.

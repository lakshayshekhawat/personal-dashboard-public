# Job-search command center

A calendar task manager, an illustrated "agent office", and a set of prompt-driven agents that sweep job sources every day, score what they find, and write it to a Google Sheet tracker.

![Tasks view in demo mode](docs/tasks.png)
![Office view in demo mode](docs/office.png)

*Both screenshots are demo mode: sample data only.*

## Why it exists
A job search is repetitive (sweep, dedupe, score) and fails quietly. This project automates the sweep and makes failure visible: one window shows today's tasks, what you finished on any day, and whether each agent ran.

## How it fits together
```
scheduled prompt -> main agent -> finders (gmail, indeed, job boards, companies) -> scorer
                        |                                                          |
                        +--> Top / Overflow / Extras / Applied tabs (single writer) <-----------------+
                        +--> Runs tab --> dashboard (tasks, calendar, office)
```
- `dashboard/`: one HTML file, no build step. Demo mode needs no accounts.
- `agents/Config/`: the run book, shared rules, six agent briefs and a `profile.md` template. Prompts, not code.
- `examples/`: sample tracker tabs and `Runs` rows with the exact column contracts.
- `docs/`: PRD v6, case study, setup guides, test scenarios, pre-mortem, decisions.

Read `docs/case-study.md` for the design decisions.

## Quick start
```
npm install
npm test          # 9 demo-mode browser tests (needs Edge or Chrome, or set BROWSER_PATH)
npm run check     # blocks personal terms and IDs from shipping
```
Open `dashboard/dashboard.html?demo=1` from any static server. Set up your own copy with `docs/setup-dashboard.md` and `docs/setup-agents.md`.

## Status
The dashboard's demo mode is tested. The agents are templated from a working private setup but were not run end to end for this edition. `REVIEW.md` lists what was and was not tested.

## Credits and license
MIT (see `LICENSE`). Pixel art in `dashboard/office/` has its own licenses; see `dashboard/office/CREDITS.txt`.

# Test scenarios

`npm test` automates the demo-mode rows. Rows marked manual need a Claude page, a real Sheet, or the desktop app, and were not run for this edition.

| # | Scenario | Expected | Covered |
|---|---|---|---|
| 1 | Open `?demo=1` | No console errors, no outside requests | Automated |
| 2 | Open with no Claude runtime | Demo mode starts on its own | Automated (partial: same code path as 1) |
| 3 | Demo banner | States the data is sample data | Automated |
| 4 | Tasks view | Seeded tasks show for today | Automated |
| 5 | Add a task in demo mode | Card appears; nothing is saved | Automated |
| 6 | Office tab | Six agents listed; Gmail and Main show partial, the rest do not | Automated |
| 7 | Page source | No personal identifiers | Automated |
| 8 | iPhone user agent | Desktop vault sync hidden | Automated |
| 9 | Refresh in demo | Works, no errors | Automated |
| 10 | Add a task, reload on another device | Task is there | Manual |
| 11 | Done, then back to Doing | `completed` set, then cleared | Manual |
| 12 | Task due yesterday | Shows Overdue | Manual |
| 13 | Click a past day | Lists that day's done tasks | Manual |
| 14 | Add a fake start row, refresh | All six show working; final rows update states | Manual |
| 15 | Start row 4 hours old, no finish | Shows failed | Manual |
| 16 | Before schedule | Chip shows "No run yet" | Manual |
| 17 | 390 px wide | No sideways scroll; tap targets 44 px or more | Manual |
| 18 | Sheets connector disconnected | Reconnect message; tasks still work | Manual |
| 19 | Task file sync: new line, tick, edit both sides, delete, junk line | As in PRD F6 | Manual |
| 20 | Agents end to end against a test Sheet | Rows land in `Top` and `Overflow`; `Runs` rows have 17 values | Manual, not run |

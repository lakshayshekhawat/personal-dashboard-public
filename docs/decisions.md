# Decisions log

| # | Decision | Why |
|---|---|---|
| D1 | The main job is a calendar task manager; the office is an add-on. | The owner uses the page all day for tasks. |
| D2 | No job lists or applying in the dashboard. | The Sheet is the master tracker. |
| D3 | PC first, phone for quick checks. | Open on a laptop most of the day. |
| D4 | The office is an illustrated pixel-art room. | Glanceable state without reading logs. |
| D5 | Tasks live in the host page's per-user storage. | No backend to run. |
| D6 | Unfinished tasks stay where they are and show as overdue. No recurring tasks. | Keeps the model simple. |
| D7 | Each calendar day shows a run marker. | History of agent health on the same view. |
| D8 | One room, six people: Main, Gmail, Indeed, Job boards, Companies, Scorer. | Matches the agent pipeline. More rooms later. |
| D9 | Agents show "working" live via a start row in `Runs`. | One extra append per run. |
| D10 | The page checks the Sheet on open and on demand, not on a timer. | Saves quota and tokens. |
| D11 | The detail panel shows counts and errors only. | Logs live in the run repo. |
| D12 | No paid sync service. Optional local Markdown file sync, desktop app only. | Keeps the vault on the laptop. |
| D13 | Only the main agent writes the tracker; finders write result files. | One writer avoids conflicting rows. |
| D14 | A separate scoring agent on a stronger model sets final scores. | One judge for one scale. |
| D15 | Three ready-made resumes; the run never tailors. Tailoring is on request only. | Keeps the run deterministic and claims true. |
| D16 | Portals are never searched or crawled. | Terms of service and fragility. |
| D17 | Public edition: demo mode, `CONFIG` block, `Config/profile.md` template, no real data or logs. | Lets others run a copy without exposing the owner. |
| D18 | Publish as a single squashed orphan commit (planned; the working branch still has several commits). | Keeps private history out. |
| D19 | The live agent files were read, not changed, to build this edition. | Live files need backup and approval before any overwrite. |

# Case study: a job search run like a product

## Problem
A job search spreads across email alerts, job boards, company career pages and a spreadsheet. The work is repetitive (sweep, dedupe, score) and the failure modes are quiet: an alert source stops arriving, a board blocks the scraper, a tracker row gets overwritten. I wanted the sweep automated, and I wanted to see at a glance whether it ran.

## Shape of the system
```
 scheduled prompt
      |
 main agent ---- start row ----> Runs tab
   |  |  |  |
 gmail indeed job_boards companies    (finder agents, parallel, cheaper model)
   |  |  |  |
   +--+--+--+--> result JSON files --> main agent merges + dedupes
                                         |
                                  scorer agent (stronger model) sets final scores
                                         |
                      Top / Overflow / Extras / Applied tabs (one writer) + run log + Runs rows
                                         |
                             dashboard reads Runs, draws the office
```
- **Finders** each read one kind of source and write a JSON file. They never touch the tracker.
- **The main agent** is the only writer. It clears filters, checks the target range is empty, writes, then reads back to verify.
- **The scorer** gives every candidate its final score against fixed anchors, so jobs from different sources share one scale.
- **The dashboard** is a read-only view of the `Runs` tab plus a task manager. It never edits the tracker.

## Decisions that mattered
- **One writer, verified.** Early failures were filtered tabs and appends landing on existing rows. The fix was instructions, not code: clear filters, read the target range, write only if empty, read back.
- **A separate scorer.** Finders over-score their own finds. One judge on one scale made the Top/Overflow split trustworthy.
- **Every listing is accounted for.** The email agent must end each listing as a candidate, duplicate, not-recorded or dropped, and the counts must add up. Silent drops were the worst failure to notice.
- **Portals are off limits.** Agents prefer the company's own posting (ATS feeds are public JSON). One narrow, read-only exception exists for alert links.
- **Failure is visible.** Every run writes a start row and final rows. A crash shows as "working forever", which the page turns into "failed" after three hours.
- **Rules before code.** When a run misbehaved, the first fix was a clearer instruction; code was added only for failures that repeated.

## What this edition adds
Demo mode (no accounts needed), a `CONFIG` block, a profile template that every brief reads, sample data, and a gate that blocks personal terms from shipping.

## What is not proven
The agents were not run end to end for this public edition, and the dashboard's connected mode was not tested here. See `../REVIEW.md`.

# Scoring agent

You give every candidate its final score, so all jobs are scored against one scale by one judge. The finder agents' scores are only first guesses: ignore them until you've scored the job yourself.

## Input and output

- Input: `Logs/work/<DATE>/candidates.json`. Each candidate's description is in its `jd_file` (empty for `JD unread`). A candidate with `retry_of` is a tracker row whose description was unread before: score it fresh from its description like any other.
- Profile: read `Config/profile.md` and the PM resume source once, for skills and experience. Never edit it.
- Output: `Logs/work/<DATE>/scores.json`, a list with one entry per candidate:
```json
{"job_key": "", "score": 0, "breakdown": {"title": 0, "skills": 0, "seniority": 0, "location": 0, "domain": 0},
 "out_of_scope": false, "provisional": false, "why": "one line: top match; top gap", "missing_keywords": "", "finder_score": 0}
```
- Reply with one line: `scorer: <n> scored, <d> dropped, <c> changed by 2+`.

## How to score

Use rules section 2, with these anchors so the scale stays the same every day:

- **Title and track fit (0–4):** 4 = exact in-scope title with API, integration or platform work; 3 = in-scope title, general product or program work; 2 = in-scope title, but the work is mostly outside the profile (consumer growth, hardware, research); 1 = borderline title; 0 = out of scope (set `out_of_scope: true`).
- **Skills match (0–3):** count the description's main requirements the resume covers truthfully. Most = 3, about half = 2, a few = 1, none = 0. Domain knowledge the resume lacks (payments, IAM, ML data, tax) counts as a missing requirement.
- **Seniority (0–2):** use the years of experience in `Config/profile.md`. Asks up to that many years in role: 2. Asks 1 to 2 years more: 1. Asks 3+ years more, a "Senior/Staff" title needing far more, or mandatory hands-on software development: 0. Check the text, not just the title.
- **Location (0 or 1, no halves):** home city (any mode), remote roles open to the candidate's country, or hybrid in a metro = 1. On-site elsewhere, night shift, or unknown work mode outside the home city = 0.
- **Domain (+1):** only if the job itself is about the domain in `Config/profile.md`. A company in that domain hiring for unrelated work gets no bonus.
- Asks 8+ years of PM experience: at most 5.
- `JD unread`: title, seniority, location and domain only as far as the title and alert text prove them (seniority 1 if the title says Senior, Staff, Principal or Lead, else 2); skills a neutral 2. Set `provisional: true` and start `why` with `Provisional.`
- Every part is a whole number, and the score is their plain sum (check the arithmetic). Write `why` from your breakdown: name the strongest match and the biggest gap, including years asked when that's the gap.

## Checks before writing

- Score all candidates, not a sample.
- Compare your scores across the list: two jobs with the same gaps should get the same score. Adjust before writing.
- Never change a candidate's other fields. You only write `scores.json`.

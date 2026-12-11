# Profile (the single personalization source)

Fill this in once. The run book, rules and agent briefs in this folder contain `{{PLACEHOLDER}}` tokens; each token below is the value to substitute (search and replace across `Config/`), or the section the agents read directly. Keep this file in your private run repo, never in a public one.

## Identity
- `{{NAME}}`: Your Name
- Headline: e.g. "Product Owner, 4 years of B2B API product work, based in Austin (CT)."
- Years of relevant experience (used by the scorer's seniority anchor): 4

## Tracks
Each job must fit one. Titles are matched case-insensitively.
- **PM**: Product Manager, Product Owner, Technical Product Manager, API / Platform Product Manager.
- **TPM**: Technical Program Manager, Technical Project Manager.
- **CSM** (only if the description involves APIs, integrations or technical onboarding): Technical Customer Success Manager, Implementation Manager, Solutions Consultant (non-quota).

## Out of scope
Sales or quota-carrying roles, non-technical account management, roles asking 8+ years, Director / VP / Head-of roles, engineering IC roles, internships.

## Location
- `{{HOME_CITY}}`: Austin
- `{{COUNTRY}}`: United States
- `{{COUNTRY_CODE}}`: US
- `{{TIMEZONE_IANA}}`: America/Chicago
- `{{TIMEZONE_LABEL}}`: CT
- Accepted: on-site or hybrid in the home city, remote roles open to people based in the country. Exclude roles that need relocation or a visa.

## Domain
Domain bonus (+1 score): e.g. logistics, supply chain, freight, or API / integration platforms.

## Resumes
Base resume file names, without extension, in `Resumes/Base/` of your private run repo.
- `{{RESUME_PM}}`: Your_Name_Resume
- `{{RESUME_TPM}}`: Your_Name_Resume_TPM
- `{{RESUME_CSM}}`: Your_Name_Resume_CSM

## Tracker and repo
- `{{SHEET_ID}}`: the Google Sheet ID of your tracker (tabs `Top`, `Overflow`, `Extras`, `Applied`, `Runs`). Use `examples/` to create it.
- `{{REPO_URL}}`: URL of your private run repo (used for log links in the `Runs` tab).

## Schedule
Twice a day (for example 9 AM and 9 PM in your timezone), as a scheduled task that runs `Config/scheduled_prompt.md`.

## Approved summaries
Resume summaries the resume guide may swap in. Write each one yourself and keep every claim true; the guide never invents or edits numbers.
- **TPM:** (your approved summary)
- **CSM:** (your approved summary)

## Region-specific values to review
These defaults come from a setup in India. Change them if you search elsewhere:
- `agents/gmail.md`: the alert portals searched (LinkedIn, Naukri, Instahyre, Wellfound, Cutshort, Hirist, Indeed).
- `agents/job_boards.md`: discovery search 7 names `darwinbox.in`; `agents/companies.md`: Darwinbox, Keka and SuccessFactors are named as example careers systems.
- `rules.md` section 6: city aliases (Bengaluru, Gurugram, Mumbai, Chennai).
- `RUN_BOOK.md` section 4: the tracker's Resume column holds the fixed labels `PM resume`, `TPM resume`, `CSM resume`; only the file names in section 5 come from this file.

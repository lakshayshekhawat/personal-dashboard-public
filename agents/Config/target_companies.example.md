# Target companies

Rotation: each run checks the 2 least-recently-checked companies in each bucket, never-checked first. The run updates only the "Last checked", "Fails" and "Feed" cells, plus the 3-strikes move to `Config/unreachable_companies.md`. Feed cell: `greenhouse:<slug>`, `lever:<slug>`, `ashby:<slug>`, `workable:<slug>` (read by the job-board agent every run), `api:` (a public JSON endpoint), or `no feed - <careers URL>` (read by the companies agent in rotation).

## Example bucket A

| Company | Last checked | Fails | Feed |
|---|---|---|---|
| Example Co | | 0 | greenhouse:greenhouse |
| Sample Inc | | 0 | lever:leverdemo |
| Demo Labs | | 0 | ashby:ashby |
| Placeholder Ltd | | 0 | no feed - careers.example.com |

## Example bucket B

| Company | Last checked | Fails | Feed |
|---|---|---|---|
| Acme Corp | | 0 | no feed - acme.example.com/careers |
| Globex | | 0 | api: GET https://api.example.com/jobs?q=<title> |

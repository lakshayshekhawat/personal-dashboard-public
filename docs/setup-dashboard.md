# Set up the dashboard

## Try it first (no accounts)
Serve the `dashboard/` folder with any static server and open `dashboard.html?demo=1`. The page also starts in demo mode on its own when no Claude runtime is present. Demo mode shows sample tasks and sample runs, labels them as sample data, and saves nothing. `npm test` starts its own server, so it needs none.

## Run your own copy
1. Create a Google Sheet with tabs `Top`, `Overflow`, `Extras`, `Applied` and `Runs` (only `Runs` is read by the dashboard). Header rows are in `examples/*.sample.csv`.
2. In `dashboard/dashboard.html`, edit the `CONFIG` block:
   - `sheetId`: your Sheet ID.
   - `sheetGid`: the `Runs` tab's gid (optional; makes the Sheet link open that tab).
   - `logUrl`: a base URL for run logs (optional).
   - `server`: the name of the Google Sheets connector in Claude.
   - `vaultFile`: full path of a `Tasks.md` in an Obsidian vault (optional, desktop app only; empty turns sync off).
3. Publish the page as a Claude artifact (plain page with Sheets read access). Tasks are stored in the page's per-user storage.
   Obsidian sync is strictly opt-in and needs the desktop app: in a private copy, set `vaultFile` and add `<script type="application/json" id="claude-artifacts-manifest">{"permissions":["full-access"]}</script>` to the page head. `full-access` lets the page read/write local files and launch Obsidian, so never ship it in a shared copy.
4. Press Refresh. The header chip and office read the `Runs` tab.

## Notes
- The page reads `Runs` by header name, so you can add columns.
- Desktop-only features are hidden on iPhone and on the web.
- Run `npm test` after any edit; it checks demo mode, the office, and that no personal identifiers ship.

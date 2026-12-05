// Fails (exit 1) if any file or git history contains a banned term or pattern.
// Usage: node scripts/sanitize-check.js   (also `npm run check`)
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { TERMS, PATTERNS } = require('./sanitize-terms');

const root = path.resolve(__dirname, '..');
const SKIP_DIRS = new Set(['node_modules', '.git']);
const SKIP_FILES = new Set(['package-lock.json', 'local-terms.json']);
const BINARY = /\.(png|gif|jpe?g|webp|ico|woff2?)$/i;
const lower = TERMS.map((t) => t.toLowerCase());

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (!SKIP_FILES.has(e.name) && !BINARY.test(e.name)) out.push(p);
  }
  return out;
}

function scanLine(where, line, hits) {
  const l = line.toLowerCase();
  lower.forEach((t, i) => { if (l.includes(t)) hits.push(`${where}: banned term (#${i})`); });
  for (const p of PATTERNS) if (p.re.test(line)) hits.push(`${where}: pattern ${p.name}`);
}

const hits = [];
let files;
try {
  // Only files git would publish: tracked plus untracked-but-not-ignored.
  files = execSync('git ls-files --cached --others --exclude-standard', { cwd: root, encoding: 'utf8' })
    .split(/\r?\n/).filter(Boolean).map((f) => path.join(root, f))
    .filter((f) => fs.existsSync(f) && !SKIP_FILES.has(path.basename(f)) && !BINARY.test(f));
} catch (_) { files = walk(root, []); }
for (const file of files) {
  const rel = path.relative(root, file).split(path.sep).join('/');
  fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => scanLine(`${rel}:${i + 1}`, line, hits));
  lower.forEach((t, i) => { if (rel.toLowerCase().includes(t)) hits.push(`${rel}: banned term #${i} in path`); });
}

// Whole history: commit messages, author/committer identities and every diff.
try {
  const log = execSync('git log --all -p --format="%an %ae %cn %ce%n%B"', {
    cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024
  });
  const seen = new Set();
  log.split(/\r?\n/).forEach((line) => {
    const h = [];
    scanLine('git history', line, h);
    h.forEach((x) => { if (!seen.has(x)) { seen.add(x); hits.push(x + ' - squash before publishing'); } });
  });
} catch (_) { /* not a git repo */ }

// Untracked files that are not ignored would be published by `git add .`.
try {
  const untracked = execSync('git ls-files --others --exclude-standard', { cwd: root, encoding: 'utf8' })
    .split(/\r?\n/).filter(Boolean);
  untracked.forEach((f) => console.warn(`warning: untracked file not ignored: ${f}`));
} catch (_) { /* not a git repo */ }

if (hits.length) {
  console.error(hits.join('\n'));
  console.error(`\nsanitize-check FAILED: ${hits.length} hit(s)`);
  process.exit(1);
}
console.log('sanitize-check passed');

// Generic leak patterns, safe to publish. Personal terms/patterns are NOT stored in the repo:
// put them in scripts/local-terms.json (git-ignored):
//   { "terms": ["a name", "a city"], "patterns": [{ "name": "metric", "re": "\b550\+" }] }
// Without that file only the generic patterns below run.
const fs = require('fs');
const path = require('path');

const PATTERNS = [
  { name: 'uuid', re: /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i },
  { name: 'google-sheet-id', re: /spreadsheets\/d\/(?!YOUR_SHEET_ID)[A-Za-z0-9_-]{30,}/ },
  { name: 'home-path', re: /(?:[A-Za-z]:[\\/]+Users[\\/]+|\/Users\/|\/home\/)(?!<|\.\.\.|YOU\b|you\b|user\b|USER\b|name\b)[A-Za-z0-9._-]+/ },
  { name: 'email', re: /[A-Za-z0-9._%+-]+@(?!example\.(?:com|org)\b|users\.noreply\.github\.com\b)[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/ }
];
let TERMS = [];
try {
  const local = JSON.parse(fs.readFileSync(path.join(__dirname, 'local-terms.json'), 'utf8'));
  TERMS = local.terms || [];
  for (const p of local.patterns || []) PATTERNS.push({ name: p.name, re: new RegExp(p.re, 'i') });
} catch (_) { /* no local list: generic checks only */ }

module.exports = { TERMS, PATTERNS };

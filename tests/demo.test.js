// Demo-mode tests for dashboard/dashboard.html (docs/test-scenarios.md).
// Needs a Chromium-family browser: Edge or Chrome, or set BROWSER_PATH.
const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, devices } = require('playwright-core');

const ROOT = path.join(__dirname, '..', 'dashboard');
const TYPES = { '.html': 'text/html', '.png': 'image/png', '.js': 'text/javascript', '.txt': 'text/plain' };
let server, base, browser;

function browserOpts() {
  if (process.env.BROWSER_PATH) return { executablePath: process.env.BROWSER_PATH };
  for (const p of [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/opt/pw-browsers/chromium',
    '/usr/bin/google-chrome',
  ]) if (fs.existsSync(p)) return { executablePath: p };
  return {};
}

test.before(async () => {
  server = http.createServer((req, res) => {
    const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]).replace(/^\/$/, '/dashboard.html'));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch(browserOpts());
});
test.after(async () => { await browser.close(); server.close(); });

async function open(url, ctxOpts) {
  const ctx = await browser.newContext(ctxOpts || {});
  const page = await ctx.newPage();
  const errors = [], external = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('request', r => { const u = r.url(); if (!u.startsWith(base) && !/fonts\.(googleapis|gstatic)\.com/.test(u)) external.push(u); });
  await page.goto(base + url);
  await page.waitForTimeout(600);
  return { ctx, page, errors, external };
}

test('demo mode: loads without errors or outside requests', async () => {
  const { ctx, page, errors, external } = await open('/dashboard.html?demo=1');
  assert.deepStrictEqual(errors, []);
  assert.deepStrictEqual(external, []);
  await ctx.close();
});

test('demo mode starts automatically when the page has no Claude runtime', async () => {
  const { ctx, page } = await open('/dashboard.html');
  assert.match(await page.textContent('#banner'), /demo/i);
  await ctx.close();
});

test('demo banner explains the data is sample data', async () => {
  const { ctx, page } = await open('/dashboard.html?demo=1');
  assert.match(await page.textContent('#banner'), /sample data/i);
  await ctx.close();
});

test('tasks view shows seeded sample tasks for today', async () => {
  const { ctx, page } = await open('/dashboard.html?demo=1');
  const side = await page.textContent('#side');
  assert.match(side, /Draft the case study/);
  assert.match(side, /DOING/);
  await ctx.close();
});

test('a task can be added in demo mode', async () => {
  const { ctx, page } = await open('/dashboard.html?demo=1');
  await page.fill('#addTitle', 'Ship the README #Study');
  await page.click('#side form.add button[type=submit]');
  assert.match(await page.textContent('#side'), /Ship the README/);
  await ctx.close();
});

test('office view lists six agents with a partial agent from sample runs', async () => {
  const { ctx, page } = await open('/dashboard.html?demo=1');
  await page.click('#tab-office');
  await page.waitForTimeout(300);
  assert.strictEqual(await page.locator('#plist > *').count(), 6);
  const rows = await page.locator('#plist .prow').allTextContents();
  const gmail = rows.find((t) => /^Gmail/.test(t));
  assert.ok(gmail, 'Gmail row present');
  assert.match(gmail, /partial/i);
  const partial = rows.filter((t) => /partial/i.test(t)).map((t) => t.replace(/Partial.*$/i, '')).sort();
  assert.deepStrictEqual(partial, ['Gmail', 'Main'], 'Main and Gmail are the only partial agents');
  await ctx.close();
});

test('no personal identifiers ship in the page', async () => {
  const { ctx, page } = await open('/dashboard.html?demo=1');
  const html = await page.content();
  const { TERMS } = require('../scripts/sanitize-terms');
  TERMS.forEach((bad, i) => assert.ok(!html.includes(bad), 'banned term #' + i));
  await ctx.close();
});

test('iPhone: desktop vault sync stays hidden', async () => {
  const { ctx, page } = await open('/dashboard.html?demo=1', { ...devices['iPhone 13'] });
  assert.strictEqual(await page.locator('#vsync').isHidden(), true);
  await ctx.close();
});

test('Refresh button works in demo mode and does not error', async () => {
  const { ctx, page, errors } = await open('/dashboard.html?demo=1');
  await page.click('#refresh');
  await page.waitForTimeout(300);
  assert.deepStrictEqual(errors, []);
  assert.match(await page.textContent('#banner'), /demo/i);
  await ctx.close();
});

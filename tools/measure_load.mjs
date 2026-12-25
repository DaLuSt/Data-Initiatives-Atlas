/* Measure how long the site takes to show its first graph on a slow connection, and how much
 * it downloads.
 *
 * Not a CI check (timings depend on the machine); the size budget in
 * tools/test_build_graph.py (TestLoadBudget) is the guard that runs in CI. This is how the
 * numbers in docs/performance.md were taken, so they can be taken again.
 *
 *     python tools/build_graph.py
 *     npm install playwright-core
 *     CHROME_PATH=/path/to/chrome node tools/measure_load.mjs
 *
 * It serves site/ itself with gzip (GitHub Pages compresses text files, a bare
 * `python -m http.server` does not), then loads the page in a fresh browser context under
 * Chrome DevTools' network and CPU throttling, three times per profile, and prints the
 * median time until the loading notice is gone and a canvas is drawn ("first graph"), the
 * gzipped size of everything the visit downloaded (without headers; 1 KB is 1,000 bytes), and
 * whether it asked for details.json, with the time that file arrived. A plain visit must not
 * ask for it (roadmap #1207). Throttling is emulated by Chrome, so a profile is a model of a
 * slow phone, not a phone.
 *
 * SITE=/path/to/a/copy measures another folder (a scaled-up test copy, for example);
 * HASH='#all=1' loads a particular address (the overview is the default; #all=1 is every entity,
 * #view=list needs details.json);
 * PROFILE=<regex> keeps only the profiles whose name matches (PROFILE='Slow 4G|Fast 3G').
 */

import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const SITE = path.resolve(process.env.SITE || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'site'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };

let sent = 0;   // bytes of the current visit, as sent
const server = http.createServer((req, res) => {
  const file = path.join(SITE, req.url.split('?')[0] === '/' ? 'index.html' : req.url.split('?')[0]);
  if (!file.startsWith(SITE) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  const ext = path.extname(file);
  let body = fs.readFileSync(file);
  const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' };
  if (TYPES[ext] && /gzip/.test(req.headers['accept-encoding'] || '')) { body = zlib.gzipSync(body, { level: 6 }); headers['Content-Encoding'] = 'gzip'; }
  headers['Content-Length'] = body.length;
  sent += body.length;
  res.writeHead(200, headers); res.end(body);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const profiles = [
  { name: 'No throttling', down: -1, up: -1, rtt: 0, cpu: 1 },
  { name: 'Slow 4G, 4x CPU (1.6 Mbps, 150 ms)', down: 1.6e6 / 8, up: 0.75e6 / 8, rtt: 150, cpu: 4 },
  { name: 'Fast 3G, 4x CPU (1.6 Mbps, 562 ms)', down: 1.6e6 / 8, up: 0.75e6 / 8, rtt: 562, cpu: 4 },
  { name: 'Slow 3G, 6x CPU (0.4 Mbps, 2 s)', down: 0.5e6 / 8, up: 0.4e6 / 8, rtt: 2000, cpu: 6 },
];
const only = process.env.PROFILE ? new RegExp(process.env.PROFILE) : null;
const median = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
console.log('| Profile | First graph (s) | Downloaded (KB, gzipped) | details.json |\n|---|---|---|---|');
for (const p of profiles) {
  if (only && !only.test(p.name)) continue;
  const first = [], size = [], details = [];
  for (let i = 0; i < 3; i++) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: p.rtt, downloadThroughput: p.down, uploadThroughput: p.up });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: p.cpu });
    const open = new Set();
    let asked = false, arrived = null;
    page.on('request', q => { open.add(q); if (q.url().endsWith('/details.json')) asked = true; });
    page.on('requestfailed', q => open.delete(q));
    page.on('requestfinished', q => { open.delete(q); if (q.url().endsWith('/details.json')) arrived = Date.now() - t0; });
    sent = 0;
    const t0 = Date.now();
    await page.goto(base + '/index.html' + (process.env.HASH || ''), { waitUntil: 'commit' });
    await page.waitForFunction(() => { const l = document.getElementById('loading'); return l && l.hidden && document.querySelectorAll('canvas').length > 0; }, null, { timeout: 180000 });
    first.push(Date.now() - t0);
    // Let the visit finish: nothing in flight for a second. details.json is waited for only
    // when the page asked for it.
    for (let quiet = 0; quiet < 10 && Date.now() - t0 < 180000;) {
      await new Promise(r => setTimeout(r, 100));
      quiet = open.size ? 0 : quiet + 1;
    }
    size.push(sent);
    if (asked) details.push(arrived === null ? Infinity : arrived);
    await ctx.close();
  }
  console.log(`| ${p.name} | ${(median(first) / 1000).toFixed(1)} | ${Math.round(median(size) / 1000)} | ` +
    (!details.length ? 'not requested' : Number.isFinite(median(details)) ? `arrived after ${(median(details) / 1000).toFixed(1)} s` : 'requested, did not arrive') + ' |');
}
await browser.close();
server.close();

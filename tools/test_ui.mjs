/* Browser tests for the Atlas graph UI (brief §28).
 *
 * Run in CI by the `browser` job of .github/workflows/validate.yml (the runner's own
 * Chrome plus the playwright-core client). That job is deliberately not a required check
 * yet; the Python suites (the shared checks) are.
 *
 * A section that throws (a selector that no longer exists, a timeout) is recorded as one
 * failed check and the run goes on, so one stale selector no longer hides every other
 * check. Counts come from the data (TOTAL), not from numbers frozen in this file.
 *
 * Run locally:
 *     python tools/build_graph.py
 *     python -m http.server 8765 --directory site &
 *     npm install playwright-core            # the client only
 *     npm install axe-core                   # optional: the accessibility rules section (else skipped)
 *     CHROME_PATH=/path/to/chrome node tools/test_ui.mjs
 *
 * Override the target with BASE, and the browser binary with CHROME_PATH. UI_SHARD=desktop or
 * UI_SHARD=rest runs half of the suite (CI runs both at once).
 */

import { chromium } from 'playwright-core';
import { createRequire } from 'module';
import { readFileSync } from 'fs';

const BASE = process.env.BASE || 'http://127.0.0.1:8765';
const results = [];
let failed = 0;

function check(name, ok, extra = '') {
  results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
  if (!ok) failed++;
}

// A section that throws (a selector that no longer exists, a timeout) is one failed check,
// not the end of the run: every section still gets its turn, and the report lists them all.
function crash(section, e) {
  const lines = String(e && e.message || e).split('\n');
  // The call log's last lines say why an action never ran (not visible, intercepted, ...).
  const waiting = lines.filter(l => /waiting for|not visible|intercepts|disabled|not stable|retrying|state:/.test(l)).slice(0, 6).map(l => l.trim()).join(' ');
  check(`section "${section}" ran to the end`, false,
    (lines[0] + ' ' + waiting.replace(/\x1b\[[0-9;]*m/g, '').trim()).slice(0, 700));
}

// The number of entities, read from the data the site is built from, so a new entity does
// not turn a count that was once hard-coded into a failure.
const TOTAL = await (await fetch(BASE + '/graph.json')).json().then(g => g.stats.entities);

// UI_SHARD runs part of the suite: `desktop` is the long, stateful 1440 px walk-through, `rest`
// is every other section (each has its own page and shares no state with it). With no value
// everything runs, in the order below. CI runs the two shards side by side.
const SHARD = process.env.UI_SHARD || '';
const runs = name => !SHARD || SHARD === name;

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

async function newPage(vp) {
  const ctx = await browser.newContext({ viewport: vp });
  const page = await ctx.newPage();
  page.setDefaultTimeout(6000);   // a stale selector fails in seconds, not half a minute
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  page.on('requestfailed', r => errors.push('REQFAIL: ' + r.url()));
  return { ctx, page, errors };
}


// The first-visit card shows only on a bare address. Close it if it appears within a second;
// waiting the default timeout for a card that is not coming cost 30 s per call in the axe section
// (measured 2026-12-20: 6 of its 8.7 minutes).
async function closeStart(page) {
  await page.click('#start-close', { timeout: 1000 }).catch(() => {});
}

// Some filter groups (Geographic level, Status, Provenance, Confidence) start collapsed in
// their <details>; a collapsed control is not clickable, so open the group first.
async function openFilter(page, id) {
  await page.evaluate(i => { const d = document.getElementById(i).closest('details'); if (d) d.open = true; }, id);
}

// Choosing a layout: on failure, say what state the control was in (hidden? disabled? which
// view?), because "waiting for element to be visible and enabled" alone does not tell.
async function pickLayout(page, mode) {
  try {
    // The force layout (cose) computes on the page's main thread for several seconds, and
    // while it does the browser cannot even check that the control is clickable; the failure
    // that showed up was exactly that (the control was visible and enabled when looked at
    // afterwards). So wait longer than the default for the page to answer.
    await page.selectOption('#layout-mode', mode, { timeout: 30000 });
  } catch (e) {
    const state = await page.evaluate(() => {
      const el = document.getElementById('layout-mode');
      const panel = document.getElementById('layout-panel');
      return {
        exists: !!el, disabled: el && el.disabled, value: el && el.value,
        panelHidden: panel && panel.hidden,
        offsetParent: !!(el && el.offsetParent),
        explorerPressed: document.getElementById('view-explorer').getAttribute('aria-pressed'),
        atlasPressed: document.getElementById('view-atlas').getAttribute('aria-pressed'),
        loading: !document.getElementById('loading').hidden,
        hash: location.hash
      };
    }).catch(() => ({}));
    e.message += ' | state: ' + JSON.stringify(state);
    throw e;
  }
}

async function search(page, q) {
  await page.fill('#search', '');
  await page.waitForTimeout(160);
  await page.fill('#search', q);
  await page.waitForFunction(
    (expected) => {
      const box = document.getElementById('search');
      if (box.value !== expected) return false;
      const ul = document.getElementById('suggestions');
      return !ul.hidden && ul.querySelectorAll('li').length > 0;
    }, q, { timeout: 8000 });
  await page.waitForTimeout(60);
}

// ─────────────────────────── desktop ───────────────────────────
if (runs('desktop')) {
  var { ctx, page, errors } = await newPage({ width: 1440, height: 900 });
  try {
  await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });

  check('page loads with no console/page errors', errors.length === 0, errors.slice(0, 4).join(' | '));

  var nodeCount = await page.evaluate(() => document.querySelectorAll('#cy canvas').length);
  check('cytoscape canvas rendered', nodeCount > 0, `${nodeCount} canvases`);

  var stats = await page.textContent('#stats');
  check('stats rendered dynamically', /\d/.test(stats));

  var gen = await page.textContent('#generated');
  check('generation date shown', /Atlas generated: \w/.test(gen), gen.trim());

  var status = await page.textContent('#stage-status');
  check('status line reports entity counts', /entities/.test(status), status.trim());

  // facets discovered dynamically
  var countries = await page.$$eval('#f-country .check .cname', els => els.map(e => e.textContent));
  check('countries discovered from data (not hard-coded)',
        countries.includes('Netherlands') && countries.includes('Germany'),
        countries.join(','));

  // Find a country (roadmap #508): the list narrows by name, ignoring case and accents, and a
  // ticked country stays in view.
  await page.fill('#country-find', 'GERMA');
  var found = await page.$$eval('#f-country .check:not([hidden]) .cname', els => els.map(e => e.textContent));
  check('country box narrows the list by name', found.length >= 1 && found.length < countries.length &&
        found.every(n => /germa/i.test(n)), found.join(','));
  await page.fill('#country-find', 'zzzz-no-such-country');
  check('country box says when nothing matches',
        (await page.$$eval('#f-country .check:not([hidden])', els => els.length)) === 0 &&
        await page.isVisible('#country-find-none'));
  await page.fill('#country-find', '');
  check('clearing the country box shows the whole list',
        (await page.$$eval('#f-country .check:not([hidden])', els => els.length)) === countries.length &&
        !(await page.isVisible('#country-find-none')));

  // Countries grouped by UN M49 region (roadmap #508, decided 2026-12-02).
  var groups = await page.$$eval('#f-country .cgroup', gs => gs.map(g => ({
    name: g.querySelector('.cgroup-name').textContent,
    n: g.querySelectorAll('.check').length })));
  var gNames = groups.map(g => g.name);
  check('country filter is grouped by UN region, in order',
    gNames.slice(0, 5).join(',') === 'Africa,Americas,Asia,Europe,Oceania' &&
    groups.reduce((a, g) => a + g.n, 0) === countries.length, JSON.stringify(groups));
  check('Germany and the Netherlands sit under Europe',
    await page.isVisible('.cgroup[data-region="Europe"] label:has-text("Germany")') &&
    await page.isVisible('.cgroup[data-region="Europe"] label:has-text("Netherlands")'));
  await page.fill('#country-find', 'GERMA');
  var shownGroups = await page.$$eval('#f-country .cgroup:not([hidden]) .cgroup-name', e => e.map(x => x.textContent));
  check('the country box hides regions with no match', shownGroups.join(',') === 'Europe', shownGroups.join(','));
  await page.fill('#country-find', '');
  await page.click('.cgroup[data-region="Oceania"] button[data-all]');
  await page.waitForTimeout(400);
  var oceaniaOn = await page.$$eval('.cgroup[data-region="Oceania"] input', ins => ins.every(i => i.checked));
  var hashOceania = await page.evaluate(() => decodeURIComponent(location.hash));
  check('a region\'s All button ticks its countries and records them in the address',
    oceaniaOn && /country=/.test(hashOceania) && /AU/.test(hashOceania), hashOceania);
  await page.click('.cgroup[data-region="Oceania"] button[data-none]');
  await page.waitForTimeout(400);
  check('a region\'s None button clears them',
    (await page.$$eval('#f-country input:checked', ins => ins.length)) === 0);

  var levels = await page.$$eval('#f-level .check .cname', els => els.map(e => e.textContent));
  check('geographic levels present', levels.length >= 3, levels.join(','));

  } catch (e) { crash('start', e); }
  try {
  // ── search ──
  await search(page, 'data act');
  var sug = await page.$$eval('#suggestions li[data-id]', els => els.map(e => e.dataset.id));
  check('search returns results', sug.length > 0, sug.slice(0, 3).join(','));
  check('search finds EU-DATA-ACT', sug.includes('EU-DATA-ACT'), sug.slice(0, 5).join(','));

  // search by ID
  await search(page, 'DE-BDSG');
  var byId = await page.$$eval('#suggestions li[data-id]', els => els.map(e => e.dataset.id));
  check('search by ID works', byId[0] === 'DE-BDSG', byId.slice(0, 3).join(','));
  check('desktop: the footer is open', await page.evaluate(() => document.getElementById('footer-more').open));

  // search by country name
  await search(page, 'Germany');
  var byCountry = await page.$$eval('#suggestions li[data-id]', els => els.map(e => e.dataset.id));
  check('search by country works', byCountry.includes('DE'), byCountry.slice(0, 3).join(','));

  // Every word of the query, accents ignored, beyond the name (roadmap #1098).
  await search(page, 'data governance brazil');
  var words = await page.$$eval('#suggestions li[data-id]', els => els.map(e => e.dataset.id));
  check('search matches every word across name and country', words.includes('BR-DEC-13201-2026'), words.slice(0, 3).join(','));
  await search(page, 'protección de datos');
  var accented = await page.$$eval('#suggestions li[data-id]', els => els.map(e => e.dataset.id));
  await search(page, 'proteccion de datos');
  var folded = await page.$$eval('#suggestions li[data-id]', els => els.map(e => e.dataset.id));
  check('search ignores accents', folded.length > 0 && folded.join() === accented.join(), folded.slice(0, 3).join(','));

  // keyboard nav + select
  await search(page, 'EU Data Act');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForSelector('#detail:not([hidden])', { timeout: 5000 });
  check('keyboard search selection opens detail panel', true);

  var title = await page.textContent('.d-title');
  check('detail panel shows entity name', /Data Act/i.test(title), title);

  await page.waitForFunction(() => {
    const d = document.querySelector('.d-desc');
    return d && !d.classList.contains('hint') && d.textContent.length > 40;
  }, null, { timeout: 8000 });
  check('detail description loaded from the entity\'s own file', true);

  var chips = await page.$$eval('.chips .chip', els => els.map(e => e.textContent));
  check('detail shows type/level/status chips', chips.length >= 3, chips.join(' | '));

  var secs = await page.$$eval('.d-sec h3', els => els.map(e => e.textContent));
  check('detail shows relationships section', secs.some(s => /Relationship/i.test(s)), secs.join(','));
  check('detail shows sources section', secs.some(s => /Sources/i.test(s)), secs.join(','));

  // GitHub link
  var gh = await page.getAttribute('.ghlink', 'href');
  check('GitHub entity link present and well-formed',
        /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[^/]+\/legislation\/eu-data-act\.md$/.test(gh), gh);

  // Sources, evidence and notes come from the entity's own file (roadmap #1100), so wait for it.
  await page.waitForSelector('#detail-body .notes, #detail-body .evidence', { state: 'attached', timeout: 8000 });
  check('research notes load in the detail panel', await page.$('#detail-body .notes') !== null);
  var ev = await page.$$eval('.evidence', els => els.length);
  check('relationship evidence rendered', ev > 0, `${ev} evidence blocks`);

  // navigate via a related entity button
  var relBtn = await page.$('.rel-target');
  if (relBtn) {
    const targetId = await relBtn.getAttribute('data-goto');
    await relBtn.click();
    await page.waitForTimeout(400);
    const newTitle = await page.textContent('.d-title');
    check('clicking a related entity navigates the panel', newTitle.length > 0, `${targetId} → ${newTitle}`);
  }
  await page.click('#detail-close');
  await page.waitForTimeout(200);

  } catch (e) { crash('search', e); }
  try {
  // ── canvas keyboard navigation ──
  // The canvas used to be a keyboard dead end (List view and search were
  // the only accessible routes in). Arrow keys now cycle the currently
  // visible nodes; Enter opens whichever one has focus.
  await page.focus('#cy');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(200);
  var kb1 = await page.evaluate(() => {
    const f = document.getElementById('cy')._cyreg.cy.nodes('.focus');
    return { count: f.length, id: f.length ? f.id() : null };
  });
  check('arrow key on the canvas focuses exactly one node', kb1.count === 1, JSON.stringify(kb1));

  var status1 = await page.textContent('#stage-status');
  check('keyboard focus is announced in the status line', /Keyboard focus:/.test(status1), status1.trim());

  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(200);
  var kb2 = await page.evaluate(() => document.getElementById('cy')._cyreg.cy.nodes('.focus').id());
  check('a second arrow key press moves focus to a different node', kb2 !== kb1.id, `${kb1.id} → ${kb2}`);

  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(200);
  var kb3 = await page.evaluate(() => document.getElementById('cy')._cyreg.cy.nodes('.focus').id());
  check('arrow-left moves focus back to the previous node', kb3 === kb1.id, `expected ${kb1.id}, got ${kb3}`);

  await page.keyboard.press('Enter');
  await page.waitForSelector('#detail:not([hidden])', { timeout: 5000 });
  var kbDetailId = await page.textContent('.d-id');
  check('Enter opens the detail panel for the keyboard-focused node',
    kbDetailId === kb1.id, `${kbDetailId} vs ${kb1.id}`);
  await page.click('#detail-close');
  await page.waitForTimeout(200);

  } catch (e) { crash('canvas keyboard navigation', e); }
  try {
  // ── clicking an edge ──
  // Edges carry type, provenance, confidence and evidence, but were not
  // interactive at all before. Cytoscape has no pixel target to click in a
  // headless canvas test, so the tap is emitted on the element directly —
  // the same delegated handler cy.on('tap', 'edge', …) fires either way.
  var edgeInfo = await page.evaluate(() => {
    const e = document.getElementById('cy')._cyreg.cy.edges('[cls = "relationship"]').first();
    if (!e.length) return null;
    e.emit('tap');
    return { source: e.data('source'), target: e.data('target'), type: e.data('type') };
  });
  await page.waitForSelector('#detail:not([hidden])', { timeout: 5000 });
  var edgeTitle = await page.textContent('.d-title');
  var expectedTitle = edgeInfo
    ? edgeInfo.type.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : null;
  check('tapping a relationship edge opens a detail panel titled with its type',
    !!edgeInfo && edgeTitle === expectedTitle, `${edgeTitle} vs ${expectedTitle}`);

  var edgeIdLine = await page.textContent('.d-id');
  check('edge detail states source → target',
    !!edgeInfo && edgeIdLine === `${edgeInfo.source} → ${edgeInfo.target}`, edgeIdLine);

  var edgeSecs = await page.$$eval('.d-sec h3', els => els.map(e => e.textContent));
  check('relationship edge detail has a Connects section', edgeSecs.includes('Connects'), edgeSecs.join(','));

  // A wikilink is structural, not a sourced claim — the panel should say so
  // rather than showing a blank Evidence section.
  await page.click('#edge-classes label:has-text("Mentions")');
  await page.waitForTimeout(600);
  var hasWikiEdge = await page.evaluate(() => {
    const e = document.getElementById('cy')._cyreg.cy.edges('[cls = "wikilink"]').first();
    if (!e.length) return false;
    e.emit('tap');
    return true;
  });
  await page.waitForTimeout(300);
  var wikiTitle = await page.textContent('.d-title');
  var wikiSecs = await page.$$eval('.d-sec h3', els => els.map(e => e.textContent));
  check('tapping a wikilink edge opens a detail panel titled "Mention"',
    hasWikiEdge && wikiTitle === 'Mention', wikiTitle);
  check('wikilink edge detail explains what it is instead of showing evidence',
    hasWikiEdge && wikiSecs.includes('What this is') && !wikiSecs.includes('Evidence'), wikiSecs.join(','));
  await page.click('#edge-classes label:has-text("Mentions")');
  await page.waitForTimeout(400);
  await page.click('#detail-close');
  await page.waitForTimeout(200);

  // deep link
  await page.goto(BASE + '/index.html#NL-NORA', { waitUntil: 'networkidle' });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await page.waitForSelector('#detail:not([hidden])', { timeout: 8000 });
  var dlTitle = await page.textContent('.d-title');
  check('deep link #NL-NORA opens that entity', /NORA|Nederlandse Overheid/i.test(dlTitle), dlTitle);
  var viewPressed = await page.getAttribute('#view-explorer', 'aria-pressed');
  check('deep link switches to Entity Explorer', viewPressed === 'true');
  // WCAG 2.4.2: the tab title names the focused entity and the view (roadmap #497).
  var dlDocTitle = await page.title();
  check('page title names the focused entity and the Explorer',
    /NORA|Nederlandse Overheid/i.test(dlDocTitle) && /Explorer/.test(dlDocTitle) && /Data Initiatives Atlas$/.test(dlDocTitle), dlDocTitle);

  // The original single-entity hash predates the whole state-encoding
  // feature. Switching to Explorer is a side effect of focusing an entity,
  // never part of the shareable state, so the address bar must not rewrite
  // #NL-NORA into a longer #focus=NL-NORA&view=explorer form just because
  // it happened to switch views.
  var urlAfterDeepLink = new URL(page.url()).hash;
  check('a bare deep link stays in its original short form after loading',
    urlAfterDeepLink === '#NL-NORA', urlAfterDeepLink);

  // explorer neighbourhood is smaller than the whole graph
  var st1 = await page.textContent('#stage-status');
  check('explorer shows a neighbourhood, not everything', /neighbourhood/.test(st1), st1.trim());

  } catch (e) { crash('clicking an edge', e); }
  try {
  // ── shareable filter state in the URL ──
  await page.click('#view-atlas');
  await page.waitForTimeout(300);
  await page.click('#reset-filters');
  await page.waitForTimeout(300);

  await page.click('#f-country label:has-text("Germany")');
  await page.waitForTimeout(400);
  var urlWithFilter = new URL(page.url()).hash;
  check('toggling a filter is reflected in the URL hash', /country=DE/.test(urlWithFilter), urlWithFilter);

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await page.waitForTimeout(500);
  var restoredChecked = await page.isChecked('#f-country input[value="DE"]');
  check('reloading a filter URL re-checks the matching checkbox', restoredChecked);
  // Still in the Explorer view left over from the earlier deep link, so the
  // status line reads "<entity> · N-hop neighbourhood · X of Y entities …"
  // rather than starting with the count — match it anywhere in the string.
  var restoredStatus = await page.textContent('#stage-status');
  var restoredCount = +(restoredStatus.match(/([\d,]+) of ([\d,]+) entities/) || [0, '0'])[1].replace(/,/g, '');
  check('reloading a filter URL re-applies the filter to the graph',
    restoredCount > 0 && restoredCount < TOTAL, restoredStatus.trim());

  // The focused entity (NL-NORA, from the earlier deep link) is still set,
  // so clearing the filter leaves exactly the legacy bare form behind —
  // not an empty hash — the same collapse rule the earlier "bare deep link
  // stays … short" check exercised, now reached by removing state rather
  // than never having added it.
  await page.click('#reset-filters');
  await page.waitForTimeout(400);
  var urlAfterReset = new URL(page.url()).hash;
  check('resetting filters with a focus still set collapses back to the bare form',
    urlAfterReset === '#NL-NORA', urlAfterReset || '(empty)');

  // A single hash can carry the view and several filters at once, not just
  // one of each.
  await page.goto(BASE + '/index.html#view=list&level=national&country=DE', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await page.waitForSelector('#listview:not([hidden])', { timeout: 8000 });
  var listViewPressed = await page.getAttribute('#view-list', 'aria-pressed');
  check('a query-string hash restores the List view', listViewPressed === 'true');
  var deChecked = await page.isChecked('#f-country input[value="DE"]');
  var natChecked = await page.isChecked('#f-level input[value="national"]');
  check('a query-string hash restores several filters at once', deChecked && natChecked);
  var listRowsFiltered = await page.$$eval('#list-body tr', r => r.length);
  check('the restored filters actually narrow the List view',
    listRowsFiltered > 0 && listRowsFiltered < TOTAL, `${listRowsFiltered} rows`);

  // A hash can also carry a focused entity alongside other state, and the
  // search box restores its text without popping the suggestion dropdown —
  // setting .value programmatically must not look like the visitor typing.
  await page.goto(BASE + '/index.html#focus=NL-NORA&q=nora', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await page.waitForSelector('#detail:not([hidden])', { timeout: 8000 });
  var focusRestoredTitle = await page.textContent('.d-title');
  check('a query-string hash can carry a focus alongside other state',
    /NORA|Nederlandse Overheid/i.test(focusRestoredTitle), focusRestoredTitle);
  var searchBoxVal = await page.inputValue('#search');
  check('a query-string hash restores the search box text', searchBoxVal === 'nora', searchBoxVal);
  var suggestionsHidden = await page.isHidden('#suggestions');
  check('restoring search text does not pop open the suggestion dropdown', suggestionsHidden);

  await page.click('#reset-filters');
  await page.waitForTimeout(300);
  await page.fill('#search', '');
  await page.click('#detail-close');
  await page.waitForTimeout(300);

  } catch (e) { crash('shareable filter state in the URL', e); }
  try {
  // ── neighbourhood depth ──
  // The control tops out at 4 on purpose: every chain the Atlas is built to
  // show completes inside it, and past 4 the median neighbourhood is most of
  // the graph. The options carry live counts because depth is not a dial a
  // reader can predict on a hub-heavy graph — one more hop through a country
  // anchor can multiply the result several times over.
  var depthOpts = await page.$$eval('#depth option', os =>
    os.map(o => ({ value: o.value, text: o.textContent.trim() })));
  check('depth control offers 1 to 4 hops and stops there',
    depthOpts.map(o => o.value).join(',') === '1,2,3,4',
    depthOpts.map(o => o.value).join(','));

  var counted = depthOpts.map(o => {
    const m = o.text.match(/([\d,]+) entit/);
    return m ? +m[1].replace(/,/g, '') : null;
  });
  check('every depth option states how many entities it would show',
    counted.every(n => n !== null && n >= 1), JSON.stringify(depthOpts.map(o => o.text)));
  check('the counts are cumulative and non-decreasing with depth',
    counted.every((n, i) => i === 0 || n >= counted[i - 1]), counted.join(' ≤ '));

  // Picking a depth must produce exactly the count the option promised —
  // otherwise the number is decoration rather than information.
  await page.selectOption('#depth', '4');
  await page.waitForTimeout(1200);
  var shown = await page.evaluate(() =>
    document.getElementById('cy')._cyreg.cy.nodes().length);
  check('choosing a depth renders the neighbourhood its label promised',
    shown === counted[3], `label said ${counted[3]}, canvas has ${shown}`);

  // Counts describe the *filtered* graph, so they must move when filters do.
  var beforeDepthFilter = await page.$$eval('#depth option', os => os.map(o => o.textContent.trim()));
  await page.click('#f-country label:has-text("Germany")');
  await page.waitForTimeout(800);
  var afterDepthFilter = await page.$$eval('#depth option', os => os.map(o => o.textContent.trim()));
  check('depth counts respond to filters rather than describing the raw graph',
    JSON.stringify(beforeDepthFilter) !== JSON.stringify(afterDepthFilter),
    afterDepthFilter[3]);
  await page.click('#reset-filters');
  await page.waitForTimeout(600);
  await page.selectOption('#depth', '2');
  await page.waitForTimeout(600);

  } catch (e) { crash('neighbourhood depth', e); }
  try {
  // ── path finder ──
  // Still Explorer/NL-NORA/depth 2 from the deep link above. NL-EAR is a
  // direct (1-hop) relationship neighbour, well inside the current
  // neighbourhood, so this is the plain case: pick a target, expect an
  // immediate route.
  await page.fill('#path-target', 'NL-EAR');
  await page.waitForSelector('#path-suggestions li[data-id]');
  await page.locator('#path-suggestions li[data-id]').first().click();
  await page.waitForTimeout(600);
  var pathResultNear = await page.textContent('#path-result');
  check('picking a path target renders a hop count and route',
    /1 hop/.test(pathResultNear) && /Enterprise Architectuur/i.test(pathResultNear),
    pathResultNear.trim());

  var pathClasses1 = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    return { nodes: cy.nodes('.path-node').length, edges: cy.edges('.path-edge').length };
  });
  check('a found path marks its nodes and edges on the canvas',
    pathClasses1.nodes >= 2 && pathClasses1.edges >= 1, JSON.stringify(pathClasses1));

  var urlWithPath = new URL(page.url()).hash;
  check('a path target is reflected in the URL hash', /to=NL-EAR/.test(urlWithPath), urlWithPath);

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await page.waitForTimeout(500);
  var restoredPathTarget = await page.inputValue('#path-target');
  check('reloading a path URL restores the target field',
    /Enterprise Architectuur/i.test(restoredPathTarget), restoredPathTarget);
  var restoredPathResult = await page.textContent('#path-result');
  check('reloading a path URL recomputes the route',
    /1 hop/.test(restoredPathResult), restoredPathResult.trim());

  // Clearing removes the field, the hint, the canvas classes and the URL
  // param together — none of the four should be left behind.
  await page.click('#path-clear');
  await page.waitForTimeout(400);
  var clearedValue = await page.inputValue('#path-target');
  var clearedResult = await page.textContent('#path-result');
  var clearedClasses = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    return cy.nodes('.path-node').length + cy.edges('.path-edge').length;
  });
  var clearedUrl = new URL(page.url()).hash;
  check('clearing the path resets the field, hint, canvas classes and URL',
    clearedValue === '' && clearedResult.trim() === '' && clearedClasses === 0 && !/to=/.test(clearedUrl),
    JSON.stringify({ clearedValue, clearedResult, clearedClasses, clearedUrl }));

  // NL-VNG is a 3-hop relationship neighbour — outside the 2-hop
  // neighbourhood the depth slider currently shows. Path-finding is
  // deliberately not bounded by that slider, so picking it must widen the
  // rendered canvas rather than reporting no path.
  var depthNodeCountBefore = await page.evaluate(() =>
    document.getElementById('cy')._cyreg.cy.nodes().length);
  await page.fill('#path-target', 'NL-VNG');
  await page.waitForSelector('#path-suggestions li[data-id]');
  await page.locator('#path-suggestions li[data-id]').first().click();
  await page.waitForTimeout(600);
  var pathResultFar = await page.textContent('#path-result');
  var depthNodeCountAfter = await page.evaluate(() =>
    document.getElementById('cy')._cyreg.cy.nodes().length);
  check('a path beyond the current depth still renders, extending the neighbourhood',
    /hops/.test(pathResultFar) && depthNodeCountAfter > depthNodeCountBefore,
    `${pathResultFar.trim()} — ${depthNodeCountBefore} → ${depthNodeCountAfter} nodes`);

  await page.click('#path-clear');
  await page.waitForTimeout(400);

  // NL-WOB has no relationship-class path to NL-NORA at all (verified
  // against graph.json) — under the default relationship-only edge filter
  // it must say so, and must not silently extend the neighbourhood the way
  // a found path does.
  await page.fill('#path-target', 'NL-WOB');
  await page.waitForSelector('#path-suggestions li[data-id]');
  await page.locator('#path-suggestions li[data-id]').first().click();
  await page.waitForTimeout(600);
  var noPathResult = await page.textContent('#path-result');
  var noPathNodeCount = await page.evaluate(() =>
    document.getElementById('cy')._cyreg.cy.nodes().length);
  check('an unreachable target reports no path instead of doing nothing',
    /no path/i.test(noPathResult) && noPathNodeCount === depthNodeCountBefore,
    `${noPathResult.trim()} — ${noPathNodeCount} nodes`);

  await page.click('#path-clear');
  await page.waitForTimeout(300);

  } catch (e) { crash('path finder', e); }
  try {
  // ── filters ──
  await page.click('#view-atlas');
  await page.waitForTimeout(500);
  var beforeFilter = await page.textContent('#stage-status');
  var m1 = beforeFilter.match(/^([\d,]+) of/);

  await page.click('#f-country label:has-text("Germany")');
  await page.waitForTimeout(600);
  var afterFilter = await page.textContent('#stage-status');
  var m2 = afterFilter.match(/^([\d,]+) of/);
  var n1 = m1 ? +m1[1].replace(/,/g, '') : -1;
  var n2 = m2 ? +m2[1].replace(/,/g, '') : -1;
  check('country filter reduces the graph', n2 > 0 && n2 < n1, `${n1} → ${n2}`);

  await page.click('#reset-filters');
  await page.waitForTimeout(500);
  var afterReset = await page.textContent('#stage-status');
  var m3 = afterReset.match(/^([\d,]+) of/);
  check('reset filters restores the graph', m3 && +m3[1].replace(/,/g, '') === n1, `${n2} → ${m3 && m3[1]}`);

  // level filter
  await openFilter(page, 'f-level');
  await page.click('#f-level label:has-text("International")');
  await page.waitForTimeout(500);
  var lvlStatus = await page.textContent('#stage-status');
  var m4 = lvlStatus.match(/^([\d,]+) of/);
  check('level filter works', m4 && +m4[1].replace(/,/g, '') < n1, lvlStatus.trim());
  await page.click('#reset-filters');
  await page.waitForTimeout(400);

  // edge class toggle
  var relOnly = await page.textContent('#stage-status');
  var e1 = +(relOnly.match(/· ([\d,]+) connections/) || [0, '0'])[1].replace(/,/g, '');
  await page.click('#edge-classes label:has-text("Mentions")');
  await page.waitForTimeout(700);
  var withWiki = await page.textContent('#stage-status');
  var e2 = +(withWiki.match(/· ([\d,]+) connections/) || [0, '0'])[1].replace(/,/g, '');
  check('edge-class toggle adds wikilink edges', e2 > e1, `${e1} → ${e2}`);
  await page.click('#edge-classes label:has-text("Mentions")');
  await page.waitForTimeout(400);

  // scope edges (roadmap #461): hideable apart from the substantive relationships
  var scopeBox = await page.$('#edge-scope input[data-group="anchor"]');
  check('a "hide scope edges" control exists', !!scopeBox);
  if (scopeBox) {
    await page.click('#edge-scope label');
    await page.waitForTimeout(700);
    var noScope = await page.textContent('#stage-status');
    var e2s = +(noScope.match(/· ([\d,]+) connections/) || [0, '0'])[1].replace(/,/g, '');
    check('hiding scope edges removes some connections', e2s > 0 && e2s < e1, `${e1} → ${e2s}`);
    await page.click('#edge-scope label');
    await page.waitForTimeout(500);
  }

  // relationship type filter
  await page.click('summary:has-text("Relationship types")');
  await page.waitForTimeout(200);
  await page.click('#rel-types label:has-text("applies-in")');
  await page.waitForTimeout(600);
  var relFiltered = await page.textContent('#stage-status');
  var e3 = +(relFiltered.match(/· ([\d,]+) connections/) || [0, '0'])[1].replace(/,/g, '');
  check('relationship-type filter narrows edges', e3 > 0 && e3 < e1, `${e1} → ${e3}`);
  await page.click('#reset-filters');
  await page.waitForTimeout(400);

  } catch (e) { crash('filters', e); }
  try {
  // ── domain filter (taxonomy.md §1.1 — the cross-cutting axis) ──
  var domains = await page.$$eval('#f-domain .check .cname', els => els.map(e => e.textContent));
  check('domains discovered from data (not hard-coded)',
    domains.length >= 2 && domains.includes('Cybersecurity'), domains.join(','));

  await page.click('#f-domain label:has-text("Cybersecurity")');
  await page.waitForTimeout(600);
  var domStatus = await page.textContent('#stage-status');
  var m5 = domStatus.match(/^([\d,]+) of/);
  var n5 = m5 ? +m5[1].replace(/,/g, '') : -1;
  check('domain filter narrows the graph to that domain', n5 > 1 && n5 < n1, `${n1} → ${n5}`);

  // The domain entity itself carries no `domains:` of its own; it must
  // survive its own filter, or the tagged entities lose their shared hub.
  await page.click('#view-list');
  await page.waitForTimeout(400);
  var listDocTitle = await page.title();
  check('page title names the List view', /^List \u2014 Data Initiatives Atlas$/.test(listDocTitle), listDocTitle);
  var domRows = await page.$$eval('#list-body tr td:first-child', els => els.map(e => e.textContent.trim()));
  check('domain filter keeps the domain entity itself',
    domRows.some(r => /Cybersecurity/i.test(r)), `${domRows.length} rows`);
  check('domain filter keeps entities tagged with it',
    domRows.length === n5 && domRows.length > 2, `${domRows.length} rows vs ${n5} nodes`);
  await page.click('#view-atlas');
  await page.waitForTimeout(400);
  var atlasDocTitle = await page.title();
  check('page title is the site title in the Global Atlas', atlasDocTitle === 'Data Initiatives Atlas \u2014 Interactive Knowledge Graph', atlasDocTitle);
  await page.click('#reset-filters');
  await page.waitForTimeout(400);

  } catch (e) { crash('domain filter (taxonomy.md §1.1 — the cross-cutting axis)', e); }
  try {
  // ── provenance and confidence (auditability) ──
  await page.click('summary:has-text("Provenance")');
  await page.waitForTimeout(200);
  var provs = await page.$$eval('#f-provenance .check .cname', els => els.map(e => e.textContent));
  check('provenance facet uses the repository vocabulary',
    provs.includes('fact') && provs.includes('interpretation'), provs.join(','));

  await openFilter(page, 'f-provenance');
  await page.click('#f-provenance label:has-text("interpretation")');
  await page.waitForTimeout(600);
  var provStatus = await page.textContent('#stage-status');
  var e4 = +(provStatus.match(/· ([\d,]+) connections/) || [0, '0'])[1].replace(/,/g, '');
  check('provenance filter isolates the Atlas\'s own interpretations',
    e4 > 0 && e4 < e1, `${e1} → ${e4}`);
  await page.click('#reset-filters');
  await page.waitForTimeout(400);

  await page.click('summary:has-text("Confidence")');
  await page.waitForTimeout(200);
  var confs = await page.$$eval('#f-confidence .check .cname', els => els.map(e => e.textContent));
  check('confidence facet is ordered high → low, not alphabetically',
    confs[0] === 'high' && confs[confs.length - 1] === 'low', confs.join(','));

  await openFilter(page, 'f-confidence');
  await page.click('#f-confidence label:has-text("low")');
  await page.waitForTimeout(600);
  var confStatus = await page.textContent('#stage-status');
  var e5 = +(confStatus.match(/· ([\d,]+) connections/) || [0, '0'])[1].replace(/,/g, '');
  check('confidence filter narrows edges', e5 > 0 && e5 < e1, `${e1} → ${e5}`);
  await page.click('#reset-filters');
  await page.waitForTimeout(400);

  } catch (e) { crash('provenance and confidence (auditability)', e); }
  try {
  // ── layered layout: bands by level, blocks by scope ──
  // The layout is deterministic arithmetic, so it can be asserted on. The
  // Cytoscape instance lives in a closure; it is reachable through the
  // container's own registration rather than by exposing a test hook.
  await page.click('#view-atlas');
  await page.waitForTimeout(900);
  var layout = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    const deg = {};
    cy.edges().forEach(e => {
      deg[e.data('source')] = (deg[e.data('source')] || 0) + 1;
      deg[e.data('target')] = (deg[e.data('target')] || 0) + 1;
    });
    // per-level mean y, to check the bands still stack in order
    const bandY = {};
    cy.nodes().forEach(n => { (bandY[n.data('level') || '?'] ||= []).push(n.position().y); });
    const meanY = Object.fromEntries(Object.entries(bandY)
      .map(([k, v]) => [k, v.reduce((a, x) => a + x, 0) / v.length]));

    // national band, grouped into blocks by scope (= country)
    const by = {};
    cy.nodes().filter(n => n.data('level') === 'national')
      .forEach(n => { (by[n.data('scope')] ||= []).push(n); });

    const box = {}, cent = {}, spread = {}, leadIsHub = {};
    for (const k in by) {
      const ns = by[k], ps = ns.map(n => n.position());
      const cx = ps.reduce((a, q) => a + q.x, 0) / ps.length;
      const cyy = ps.reduce((a, q) => a + q.y, 0) / ps.length;
      cent[k] = { x: cx, y: cyy };
      spread[k] = ps.reduce((a, q) => a + Math.hypot(q.x - cx, q.y - cyy), 0) / ps.length;
      box[k] = { x1: Math.min(...ps.map(q => q.x)), x2: Math.max(...ps.map(q => q.x)),
                 y1: Math.min(...ps.map(q => q.y)), y2: Math.max(...ps.map(q => q.y)) };
      // the block's top-left node should be one of its better-connected members
      const lead = ns.slice().sort((a, b) =>
        a.position().y - b.position().y || a.position().x - b.position().x)[0];
      const degs = ns.map(n => deg[n.id()] || 0).sort((a, b) => a - b);
      leadIsHub[k] = (deg[lead.id()] || 0) >= degs[Math.floor(degs.length / 2)];
    }
    const ks = Object.keys(box);
    // Separation is judged per pair, against the two blocks' own radii.
    //
    // This check used to compare the single smallest centroid gap anywhere in
    // the band against the single largest block radius anywhere in the band.
    // That proxy held only while every country block was roughly the same
    // size. Once the Atlas carried 50 country scopes it became the wrong
    // invariant: the largest block (NL, 85 entities, radius ~464) would have
    // demanded that two *one-entity* blocks — Andorra and San Marino, radius
    // 0 each — sit 464 apart, which is not a legibility requirement, it is
    // wasted canvas. What "these two blocks read as separate clumps" actually
    // means is that their centroids are further apart than their own radii
    // sum, and that is what is asserted now. Bounding-box non-overlap is
    // checked separately and independently, so small blocks are still
    // guaranteed not to collide.
    let overlaps = [], tightest = null, tightestSlack = Infinity;
    for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) {
      const a = box[ks[i]], c = box[ks[j]];
      if (a.x1 <= c.x2 && c.x1 <= a.x2 && a.y1 <= c.y2 && c.y1 <= a.y2) overlaps.push(ks[i] + '/' + ks[j]);
      const sep = Math.hypot(cent[ks[i]].x - cent[ks[j]].x, cent[ks[i]].y - cent[ks[j]].y);
      const need = spread[ks[i]] + spread[ks[j]];
      if (sep - need < tightestSlack) {
        tightestSlack = sep - need;
        tightest = { pair: ks[i] + '/' + ks[j], sep: Math.round(sep), need: Math.round(need) };
      }
    }
    return { countries: ks.length, overlaps, tightest, tightestSlack,
             maxSpread: Math.max(...Object.values(spread)), meanY, leadIsHub };
  });

  check('layout groups the national band into one block per country',
    layout.countries >= 6, `${layout.countries} blocks`);
  check('country blocks do not overlap',
    layout.overlaps.length === 0, layout.overlaps.join(',') || 'none');
  check('every pair of country blocks is further apart than the two are wide',
    layout.tightestSlack > 0,
    `tightest ${layout.tightest.pair}: separation ${layout.tightest.sep} vs combined radius ${layout.tightest.need}`);
  check('each block leads with a better-connected-than-median node',
    Object.values(layout.leadIsHub).every(Boolean),
    JSON.stringify(layout.leadIsHub));

  // The bands must still stack in geographic order — that hierarchy is the
  // Atlas's core claim and grouping must not have disturbed it.
  var bandOrder = ['international', 'regional', 'national', 'sectoral']
    .filter(l => layout.meanY[l] != null);
  check('bands still stack international → regional → national → sectoral',
    bandOrder.every((l, i) => i === 0 || layout.meanY[bandOrder[i - 1]] < layout.meanY[l]),
    bandOrder.map(l => `${l}:${Math.round(layout.meanY[l])}`).join(' < '));

  } catch (e) { crash('layered layout: bands by level, blocks by scope', e); }
  try {
  // ── force-directed layout (switchable) ──
  await page.click('#view-atlas');
  await page.waitForSelector('#layout-panel:not([hidden])');
  var groupedState = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    const bb = cy.elements().boundingBox();
    const ys = new Set(cy.nodes().map(n => Math.round(n.position().y)));
    return { box: { w: Math.round(bb.w), h: Math.round(bb.h) }, distinctY: ys.size };
  });
  var groupedBox = groupedState.box;
  // runLayout() fires the grouped/"preset" layout first (instant) and then,
  // for force mode, a "cose" simulation on top of it — and cose runs its
  // 900 iterations across animation frames, not synchronously, so how long
  // it actually takes depends on the machine, not the graph (observed up to
  // ~6.5s here). Waiting for cose's own layoutstop, instead of a fixed
  // guess, measures the layout once it has actually finished rather than
  // partway through. The 20s race is only a safety net against a future
  // change silently breaking the event itself; it should never fire.
  await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    window.__forceLayoutDone = new Promise(resolve => {
      const handler = (ev) => {
        if (ev.layout && ev.layout.options && ev.layout.options.name === 'cose') {
          cy.off('layoutstop', handler);
          resolve();
        }
      };
      cy.on('layoutstop', handler);
      setTimeout(resolve, 20000);
    });
  });
  await page.waitForSelector('#layout-mode', { state: 'visible', timeout: 20000 });
  await pickLayout(page, 'force');
  await page.evaluate(() => window.__forceLayoutDone);
  var force = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    const bb = cy.elements().boundingBox();
    // mean edge length per confidence, typed relationships only
    const byConf = {};
    cy.edges().filter(e => e.data('cls') === 'relationship').forEach(e => {
      const a = e.source().position(), b = e.target().position();
      (byConf[e.data('confidence') || '?'] ||= []).push(Math.hypot(a.x - b.x, a.y - b.y));
    });
    const mean = v => v.reduce((x, y) => x + y, 0) / v.length;
    const ys = new Set(cy.nodes().map(n => Math.round(n.position().y)));
    return { box: { w: Math.round(bb.w), h: Math.round(bb.h) },
             distinctY: ys.size, nodes: cy.nodes().length,
             lowLen: byConf.low ? Math.round(mean(byConf.low)) : null,
             medLen: byConf.medium ? Math.round(mean(byConf.medium)) : null };
  });

  // The grouped layout puts every national node on a shared grid line, so
  // force should look nothing like it — but an absolute "80% of nodes get
  // a unique y" bar doesn't hold even at full convergence: cose lays out
  // each disconnected component on its own (forceOptions()'s own comment
  // notes 44 of them under the default filters) and then packs whole
  // components into a grid via componentSpacing, which routinely lines up
  // several components' worth of nodes on the same row. That's a stable
  // property of this graph and this layout, confirmed by waiting for the
  // real layoutstop and still landing at 511–519 of 652 (the count then) — not a race. What
  // actually matters is that force looks nothing like the rigid grouped
  // grid, so the check compares against that instead of an absolute count.
  check('force layout rearranges the graph off the grid',
    force.distinctY > groupedState.distinctY * 5,
    `${force.distinctY} distinct y for ${force.nodes} nodes vs ${groupedState.distinctY} in the grouped layout`);
  check('force layout does not collapse the graph to a point',
    force.box.w > 400 && force.box.h > 400, JSON.stringify(force.box));
  // The one weighting effect with enough edges behind it to be real: only 2
  // relationships are confidence: high, so no claim is tested for those.
  check('low-confidence relationships are held further apart than medium',
    force.lowLen > force.medLen, `low ${force.lowLen} vs medium ${force.medLen}`);

  var forceHint = await page.textContent('#layout-hint');
  check('force layout says level is no longer positional',
    /only by colour/i.test(forceHint), forceHint.trim().slice(0, 50) + '…');

  await pickLayout(page, 'grouped');
  await page.waitForTimeout(900);
  var regrouped = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    const ys = new Set(cy.nodes().map(n => Math.round(n.position().y)));
    return { distinctY: ys.size, nodes: cy.nodes().length };
  });
  check('switching back restores the grouped grid',
    regrouped.distinctY < regrouped.nodes * 0.3,
    `${regrouped.distinctY} distinct y for ${regrouped.nodes} nodes`);

  } catch (e) { crash('force-directed layout (switchable)', e); }
  try {
  // ── layout switcher ──
  // The world map layout was removed on 2026-11-28 (roadmap #645 closed): the selector offers
  // two layouts, and an old link with layout=map opens the grouped layout instead.
  await page.waitForSelector('#layout-mode', { state: 'visible', timeout: 20000 });
  var layoutOpts = await page.$$eval('#layout-mode option', os => os.map(o => o.value));
  check('the layout selector offers the grouped and force layouts only',
    layoutOpts.join(',') === 'grouped,force', layoutOpts.join(','));
  // A clean URL rather than a bare reload: earlier sections in this suite leave a focus set,
  // and reloading with a focus but no explicit view intentionally lands in Explorer.
  await page.goto(BASE + '/index.html#view=atlas&layout=map', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await page.waitForTimeout(500);
  var oldMapLayout = await page.$eval('#layout-mode', el => el.value);
  var oldMapNodes = await page.evaluate(() =>
    document.getElementById('cy')._cyreg.cy.nodes().length);
  check('an old layout=map link opens the grouped layout with every entity',
    oldMapLayout === 'grouped' && oldMapNodes === TOTAL,
    `selector=${oldMapLayout}, nodes=${oldMapNodes}`);

  // The layout switcher governs the Global Atlas only.
  await page.click('#view-explorer');
  await page.waitForTimeout(400);
  check('layout switcher is hidden outside the Global Atlas',
    await page.isHidden('#layout-panel'));
  await page.click('#view-atlas');
  await page.waitForTimeout(700);

  } catch (e) { crash('layout switcher', e); }
  try {
  // ── comparison matrix ──
  await page.click('#view-compare');
  await page.waitForSelector('#compareview:not([hidden])');
  var cmpHead = await page.$$eval('#compare-head th', e => e.map(x => x.textContent.trim()));
  check('compare view renders a country column per country',
    cmpHead[0] === 'Instrument' && cmpHead.length >= 3, cmpHead.join(','));

  var cmpHeading = await page.textContent('#compare-h');
  check('compare heading counts countries from the data',
    new RegExp(`One instrument, (no|one|two|three|four|five|six|seven|eight|nine|ten|\\d+) countries`).test(cmpHeading)
      && cmpHeading.includes(['no','one','two','three','four','five','six','seven','eight','nine','ten'][cmpHead.length - 1] || ''),
    cmpHeading.trim());

  // Group the columns by UN region (roadmap #508): a region row spans its countries.
  check('the region header row is hidden until asked for', await page.isHidden('#compare-regions'));
  await page.check('#compare-byregion');
  await page.waitForTimeout(400);
  var regionSpans = await page.$$eval('#compare-regions th', e => e.map(x => [x.textContent.trim(), +x.colSpan]));
  var spanTotal = regionSpans.reduce((a, s) => a + s[1], 0);
  var rNames = regionSpans.map(s => s[0]);
  var order = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Not in the UN M49 table'];
  check('grouping by region adds a region row spanning every country column, in order',
    regionSpans.length >= 1 && spanTotal === cmpHead.length - 1 &&
    rNames.every((r, i) => i === 0 || order.indexOf(rNames[i - 1]) < order.indexOf(r)), JSON.stringify(regionSpans));
  check('grouping by region is kept in the address',
    /byregion=1/.test(await page.evaluate(() => location.hash)));
  await page.uncheck('#compare-byregion');
  await page.waitForTimeout(400);
  check('ungrouping hides the region row again', await page.isHidden('#compare-regions'));

  var cmpRows = await page.$$eval('#compare-body tr', r => r.length);
  check('compare view renders supra-national instruments as rows', cmpRows >= 5, `${cmpRows} rows`);

  var cmpCount = await page.textContent('#compare-count');
  check('compare view reports implemented vs applies-only',
    /\d+ implemented · \d+ applying/.test(cmpCount), cmpCount.trim());

  // The three cell states must all be present and textually distinguishable —
  // the tint alone is not the signal.
  var cellKinds = await page.$$eval('#compare-body td', tds => ({
    implemented: tds.filter(t => t.classList.contains('is-implemented')).length,
    applies: tds.filter(t => t.classList.contains('is-applies')).length,
    none: tds.filter(t => !t.className).length
  }));
  check('compare cells carry all three states',
    cellKinds.implemented > 0 && cellKinds.applies > 0 && cellKinds.none > 0,
    JSON.stringify(cellKinds));
  var appliesText = await page.textContent('#compare-body td.is-applies');
  check('applies-only cells say so in words, not only by colour',
    /none modelled/i.test(appliesText), appliesText.trim());

  // GDPR and NIS2 are the two instruments implemented in all six countries.
  var firstRow = await page.textContent('#compare-body tr:first-child th');
  check('compare rows are ranked by how much each instrument records',
    /General Data Protection|NIS2/i.test(firstRow), firstRow.replace(/\s+/g, ' ').trim());

  // A national implementer with no country of its own (the EU implementing a
  // UN convention) belongs to no column and must not be dropped.
  var rowNotes = await page.$$eval('#compare-body .row-note', e => e.map(x => x.textContent.trim()));
  check('supra-national implementers are reported, not dropped',
    rowNotes.length > 0 && /above the national level/i.test(rowNotes[0]), rowNotes.join(' | '));

  // Rows are instruments with country: null — the country filter must move
  // the columns, not empty the table.
  await page.click('#f-country label:has-text("Germany")');
  await page.waitForTimeout(500);
  var narrowedHead = await page.$$eval('#compare-head th', e => e.map(x => x.textContent.trim()));
  var narrowedRows = await page.$$eval('#compare-body tr', r => r.length);
  check('country filter narrows compare columns, not rows',
    narrowedHead.length === 2 && narrowedRows === cmpRows,
    `${narrowedHead.join(',')} · ${narrowedRows} rows`);
  await page.click('#reset-filters');
  await page.waitForTimeout(400);

  // Domain, by contrast, describes the instruments and must narrow the rows.
  await page.click('#f-domain label:has-text("Cybersecurity")');
  await page.waitForTimeout(500);
  var domRowsCmp = await page.$$eval('#compare-body tr', r => r.length);
  check('domain filter narrows compare rows', domRowsCmp > 0 && domRowsCmp < cmpRows,
    `${cmpRows} → ${domRowsCmp}`);
  await page.click('#reset-filters');
  await page.waitForTimeout(400);

  await page.click('#compare-body .namebtn');
  await page.waitForSelector('#detail:not([hidden])');
  check('clicking a compare cell opens the entity', true);

  } catch (e) { crash('comparison matrix', e); }
  try {
  // ── list view ──
  await page.fill('#search', '');
  await page.waitForTimeout(250);
  await page.click('#view-list');
  await page.waitForSelector('#listview:not([hidden])');
  var rowCount = await page.$$eval('#list-body tr', r => r.length);
  check('list view renders all entities', rowCount > 100, `${rowCount} rows`);

  var listLinks = await page.$$eval('#list-body a', a => a.map(x => x.href));
  check('list rows link to GitHub Markdown',
        listLinks.length > 100 && listLinks.every(h => /github\.com\/.+\/blob\/.+\.md$/.test(h)),
        listLinks[0]);

  // list respects search
  await page.fill('#search', 'gdpr');
  await page.waitForTimeout(500);
  var filteredRows = await page.$$eval('#list-body tr', r => r.length);
  check('list view respects search', filteredRows > 0 && filteredRows < rowCount, `${rowCount} → ${filteredRows}`);
  await page.fill('#search', '');
  await page.waitForTimeout(300);

  // sorting
  await page.click('.sortbtn[data-sort="rel_degree"]');
  await page.waitForTimeout(300);
  var degs = await page.$$eval('#list-body tr td:nth-child(7)', t => t.slice(0, 5).map(x => +x.textContent));
  check('list sorting works', degs.every((v, i, a) => i === 0 || a[i - 1] >= v), degs.join(','));

  // list → explorer
  await page.click('#list-body .namebtn');
  await page.waitForSelector('#detail:not([hidden])');
  check('clicking a list row opens the entity', true);

  check('no console errors after full interaction', errors.length === 0, errors.slice(0, 4).join(' | '));
  } catch (e) { crash('list view', e); }
  await ctx.close();
}

// ─────────────────────────── mobile ───────────────────────────
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 390, height: 844 });
  try {
  await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });

  var noHScroll = await page.evaluate(() =>
    document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
  check('mobile: no horizontal page scroll', noHScroll);

  var toggleVisible = await page.isVisible('#filters-toggle');
  check('mobile: filters toggle is shown', toggleVisible);

  // The footer folds into one line on a phone and opens on demand (roadmap #1099).
  var footerH = await page.evaluate(() => document.querySelector('.footer').getBoundingClientRect().height);
  check('mobile: the footer is folded to one line', footerH < 40, Math.round(footerH) + ' px');
  await page.click('#footer-more > summary');
  var footerOpen = await page.evaluate(() => document.getElementById('footer-more').open &&
    document.getElementById('copy-link').getBoundingClientRect().height > 0);
  check('mobile: the footer opens on demand', footerOpen);
  await page.click('#footer-more > summary');

  var sidebarHidden = await page.evaluate(() => {
    const r = document.getElementById('sidebar').getBoundingClientRect();
    return r.right <= 1;
  });
  check('mobile: sidebar starts off-canvas', sidebarHidden);

  await page.click('#filters-toggle');
  await page.waitForTimeout(350);
  var sidebarOpen = await page.evaluate(() => {
    const r = document.getElementById('sidebar').getBoundingClientRect();
    return r.right > 50;
  });
  check('mobile: filters drawer opens', sidebarOpen);

  await page.click('#filters-toggle');
  await page.waitForTimeout(300);

  // A 7-column matrix is the widest thing the site renders. It must scroll
  // inside its own wrapper, never widen the page.
  await page.click('#view-compare');
  await page.waitForSelector('#compareview:not([hidden])');
  await page.waitForTimeout(300);
  var mCompare = await page.evaluate(() => ({
    page: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
    wrapScrolls: (() => {
      const w = document.querySelector('#compareview .table-wrap');
      return w.scrollWidth > w.clientWidth;
    })()
  }));
  check('mobile: compare matrix scrolls in its wrapper, not the page',
    mCompare.page && mCompare.wrapScrolls, JSON.stringify(mCompare));
  await page.click('#view-atlas');
  await page.waitForTimeout(300);

  await page.fill('#search', 'NORA');
  await page.waitForSelector('#suggestions li[data-id]');
  await page.click('#suggestions li[data-id]');
  await page.waitForSelector('#detail:not([hidden])');
  var mDetail = await page.evaluate(() => {
    const r = document.getElementById('detail').getBoundingClientRect();
    return { w: Math.round(r.width), inView: r.left >= -1 && r.right <= window.innerWidth + 1 };
  });
  check('mobile: detail panel fits the viewport', mDetail.inView, JSON.stringify(mDetail));

  check('mobile: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) { crash('start', e); }
  await ctx.close();
}

// ─────────────────────────── a11y basics ───────────────────────────
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1280, height: 800 });
  try {
  await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });

  var a11y = await page.evaluate(() => {
    const out = {};
    out.lang = document.documentElement.lang;
    out.title = document.title;
    out.h1 = document.querySelectorAll('h1').length;
    out.skip = !!document.querySelector('.skip-link');
    out.searchLabelled = !!document.querySelector('label[for="search"]');
    out.imgsWithoutAlt = document.querySelectorAll('img:not([alt])').length;
    out.btnsWithoutName = [...document.querySelectorAll('button')]
      .filter(b => !b.textContent.trim() && !b.getAttribute('aria-label')).length;
    out.liveRegions = document.querySelectorAll('[aria-live]').length;
    return out;
  });
  check('a11y: lang set', a11y.lang === 'en');
  check('a11y: single h1', a11y.h1 === 1);
  check('a11y: skip link present', a11y.skip);
  check('a11y: search input has a label', a11y.searchLabelled);
  check('a11y: every button has an accessible name', a11y.btnsWithoutName === 0, String(a11y.btnsWithoutName));
  check('a11y: live regions for status', a11y.liveRegions >= 1);

  // keyboard: Tab reaches the view buttons and "/" focuses search
  await page.keyboard.press('/');
  var focused = await page.evaluate(() => document.activeElement.id);
  check('a11y: "/" focuses search', focused === 'search');

  } catch (e) { crash('start', e); }
  await ctx.close();
}

// ──────────────── force-layout size guard ────────────────
// The previous layout threshold (LOD_LAYOUT) was dead: both sides of its
// branch were identical. This one is supposed to gate something real, so it
// is tested against a graph too big for it by intercepting graph.json and
// padding the node list past FORCE_MAX.
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1400, height: 900 });
  try {
  await page.route('**/graph.json', async route => {
    const res = await route.fetch();
    const g = await res.json();
    const base = g.nodes.length;
    for (let i = 0; i < 1000; i++) {
      g.nodes.push({ id: 'PAD-' + i, label: 'Padding ' + i, type: 'organisation',
        level: 'national', country: 'NL', region: 'EU', scope: 'NL',
        status: 'active', rel_degree: 0, degree: 0, path: 'organisations/pad-' + i + '.md' });
    }
    g.stats.entities = base + 1000;
    await route.fulfill({ response: res, body: JSON.stringify(g) });
  });
  // all=1: the padding is national, so the overview (which leaves national entities out)
  // would hide it. The padding has no stored position either, which is the second reason the
  // force layout cannot use the build-time layout here and must decline.
  await page.goto(BASE + '/index.html#all=1', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  await page.waitForTimeout(1500);

  var before = await page.evaluate(() =>
    new Set(document.getElementById('cy')._cyreg.cy.nodes()
      .map(n => Math.round(n.position().y))).size);
  await pickLayout(page, 'force');
  await page.waitForTimeout(2000);
  var after = await page.evaluate(() => ({
    distinctY: new Set(document.getElementById('cy')._cyreg.cy.nodes()
      .map(n => Math.round(n.position().y))).size,
    nodes: document.getElementById('cy')._cyreg.cy.nodes().length,
    hint: document.getElementById('layout-hint').textContent
  }));

  check('force layout declines above the size guard and stays grouped',
    after.distinctY === before, `${after.nodes} nodes · ${before} → ${after.distinctY} distinct y`);
  check('the size guard explains itself rather than failing silently',
    /too many entities/i.test(after.hint) && /grouped layout instead/i.test(after.hint),
    after.hint.trim().slice(0, 70) + '…');
  check('size-guard path logs no errors', errors.length === 0, errors.slice(0, 2).join(' | '));
  } catch (e) { crash('start', e); }
  await ctx.close();
}

// ──────────────── the overview and the stored layout (roadmap #508) ────────────────
// The first screen draws the international and regional bodies and every country, not every
// entity, and the force layout draws positions worked out at build time (site/layout.json)
// instead of running the simulation in the visitor's browser.
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1400, height: 900 });
  try {
  const state = () => page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    const note = document.getElementById('overview-note');
    return { nodes: cy.nodes().length, note: note.hidden ? '' : note.textContent,
             source: document.getElementById('cy').dataset.forceSource,
             nonOverview: cy.nodes().filter(n => !['international', 'regional'].includes(n.data('level')) &&
               !['country', 'region'].includes(n.data('type'))).length,
             status: document.getElementById('stage-status').textContent };
  });
  const total = () => page.evaluate(() => Number(document.getElementById('stage-status').textContent.match(/of ([\d,]+) entities/)[1].replace(/,/g, '')));

  await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  await closeStart(page);   // the first-visit card sits over the note
  var first = await state();
  var all = await total();
  check('a bare address opens on the overview, not on every entity',
    first.nodes > 100 && first.nodes < all * 0.6 && first.nonOverview === 0,
    `${first.nodes} of ${all} drawn, ${first.nonOverview} outside the overview`);
  check('the overview says what it is and offers the rest',
    /overview/i.test(first.note) && new RegExp('Show all ' + all.toLocaleString('en-US') + ' entities').test(first.note), first.note.slice(0, 90));

  await page.click('#overview-all');
  await page.waitForTimeout(600);
  var everything = await state();
  check('"Show all" draws every entity and the address remembers it',
    everything.nodes === all && /all=1/.test(page.url()) && /Back to the overview/.test(everything.note),
    `${everything.nodes} drawn · ${page.url().split('#')[1]}`);

  await page.click('#overview-back');
  await page.waitForTimeout(600);
  var back = await state();
  check('"Back to the overview" returns to it and drops all=1 from the address',
    back.nodes === first.nodes && !/all=1/.test(page.url()), `${back.nodes} drawn · ${page.url().split('#')[1] || ''}`);

  // Clicking a country in the overview opens its entities in place; clicking again closes it
  // (roadmap #508, decided 2026-12-02).
  // The braces matter: emit() returns the Cytoscape collection, and returning it from page.evaluate
  // made Playwright serialise the whole graph object (gigabytes, and the renderer crashed on CI).
  const tapNode = (id) => page.evaluate((id) => { document.getElementById('cy')._cyreg.cy.getElementById(id).emit('tap'); }, id);
  const outsideCountries = () => page.evaluate(() => [...new Set(document.getElementById('cy')._cyreg.cy.nodes()
    .filter(n => !['international', 'regional'].includes(n.data('level')) && !['country', 'region'].includes(n.data('type')))
    .map(n => n.data('country') || '?'))]);
  await tapNode('NL');
  await page.waitForTimeout(700);
  var opened = await state();
  var openedFrom = await outsideCountries();
  check('clicking a country in the overview opens its entities in place',
    opened.nodes > first.nodes && opened.nonOverview > 20 && openedFrom.join(',') === 'NL' &&
    /Open: Netherlands/.test(opened.note), `${opened.nodes} drawn, from ${openedFrom.join(',')}; ${opened.note.slice(0, 120)}`);
  check('an opened country is kept in the address, with the view',
    /open=NL/.test(page.url()) && /view=atlas/.test(page.url()), page.url().split('#')[1] || '');
  await tapNode('DE');
  await page.waitForTimeout(700);
  var two = await outsideCountries();
  check('a second country opens alongside the first', two.sort().join(',') === 'DE,NL', two.join(','));
  await tapNode('DE');
  await page.waitForTimeout(700);
  check('clicking an open country again closes it', (await outsideCountries()).join(',') === 'NL');
  await page.click('#overview-close');
  await page.waitForTimeout(700);
  var closed = await state();
  check('"Close all" returns to the plain overview',
    closed.nodes === first.nodes && closed.nonOverview === 0 && !/open=/.test(page.url()), `${closed.nodes} drawn`);
  await page.goto('about:blank');
  await page.goto(BASE + '/index.html#open=ES', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  check('a shared link with open=ES reopens the overview with Spain open',
    (await outsideCountries()).join(',') === 'ES' && /Open: Spain/.test((await state()).note));

  // Anything chosen ends the overview by itself: a filter narrows from the whole Atlas.
  await page.goto(BASE + '/index.html#country=NL', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  var nl = await state();
  check('a country filter shows that country in full and no overview note',
    nl.nodes > first.nodes * 0.2 && nl.note === '' && nl.nonOverview > 50, `${nl.nodes} drawn, ${nl.nonOverview} outside the overview`);

  await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  await closeStart(page);
  await page.fill('#search', 'Autoriteit Persoonsgegevens');
  await page.waitForSelector('#suggestions:not([hidden]) [role="option"]', { timeout: 4000 }).catch(() => {});
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(900);
  var picked = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    return { onScreen: cy.nodes('.focus').length, nodes: cy.nodes().length };
  });
  check('picking an entity that is not in the overview brings it on screen',
    picked.onScreen === 1, `${picked.onScreen} focused node, ${picked.nodes} drawn`);

  // ── the stored layout ──
  await page.goto(BASE + '/index.html#layout=force', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  var t0 = Date.now();
  var forced = await state();
  check('force layout draws the stored layout, with no simulation to wait for',
    forced.source === 'stored' && Date.now() - t0 < 3000, `source=${forced.source}`);
  var hint = await page.textContent('#layout-hint');
  check('the hint says where the positions come from',
    /worked out when the site was built/i.test(hint), hint.trim().slice(0, 60) + '…');
  var spread = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    const bb = cy.elements().boundingBox();
    const distinct = axis => new Set(cy.nodes().map(n => Math.round(n.position()[axis]))).size;
    return { w: Math.round(bb.w), h: Math.round(bb.h), distinctX: distinct('x'), distinctY: distinct('y'), n: cy.nodes().length };
  });
  // Positions are stored in whole pixels, so there can't be more distinct values than pixels: with
  // 2,000 entities on 2,400 pixels many share one by chance. Compare with whichever is smaller.
  // A grid of n entities has about √n distinct values on each axis, far below this.
  var room = (values, size) => values > Math.min(spread.n, size) * 0.3;
  check('the stored layout is spread out, not a grid or a point',
    spread.w > 400 && spread.h > 400 && room(spread.distinctX, spread.w) && room(spread.distinctY, spread.h),
    JSON.stringify(spread));

  // A filtered view keeps each entity where it sits in the full picture.
  var posAll = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy; const o = {};
    cy.nodes().forEach(n => { o[n.id()] = [Math.round(n.position().x), Math.round(n.position().y)]; });
    return o;
  });
  await page.goto(BASE + '/index.html#layout=force&all=1&country=NL', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  var nlPos = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy; const o = {};
    cy.nodes().forEach(n => { o[n.id()] = [Math.round(n.position().x), Math.round(n.position().y)]; });
    return o;
  });
  var shared = Object.keys(nlPos).filter(id => posAll[id]);
  // fit() rescales and recentres, so compare shape, not coordinates: the same two entities keep
  // the same distance ratio. Take the means of x-order agreement instead of absolute values.
  var order = (pos, ids) => ids.slice().sort((a, b) => pos[a][0] - pos[b][0] || a.localeCompare(b));
  var sameOrder = shared.length >= 3 && JSON.stringify(order(posAll, shared)) === JSON.stringify(order(nlPos, shared));
  check('a filtered view keeps the entities in the same left-to-right order as the full layout',
    sameOrder || shared.length < 3, `${shared.length} entities in both`);

  // A stored layout built for another graph is ignored, never shown.
  await page.route('**/layout.json', async route => {
    const res = await route.fetch(); const d = await res.json();
    d.fingerprint = 'not-this-graph';
    await route.fulfill({ response: res, body: JSON.stringify(d) });
  });
  await page.goto('about:blank');   // a hash-only change would not reload the page, and the file is read at load
  await page.goto(BASE + '/index.html#layout=force&country=NL', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  await page.waitForTimeout(2500);
  var stale = await state();
  check('a stored layout with another fingerprint is ignored and the page runs the simulation',
    stale.source === 'live', `source=${stale.source}`);
  await page.unroute('**/layout.json');

  // Missing altogether: the page works as it did before the file existed.
  await page.route('**/layout.json', route => route.fulfill({ status: 404, body: 'no' }));
  await page.goto('about:blank');   // a hash-only change would not reload the page, and the file is read at load
  await page.goto(BASE + '/index.html#layout=force&country=NL', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  await page.waitForTimeout(2500);
  var missing = await state();
  check('with no stored layout the page still draws, by simulation',
    missing.source === 'live' && missing.nodes > 50, `source=${missing.source}, ${missing.nodes} nodes`);
  await page.unroute('**/layout.json');

  // Connections other than typed relationships were not part of the stored layout.
  await page.goto(BASE + '/index.html#layout=force&country=NL&edgeClass=relationship,association', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
  await page.waitForTimeout(2500);
  var broadened = await state();
  check('shared-context links are not in the stored layout, so that view is simulated',
    broadened.source === 'live', `source=${broadened.source}`);
  } catch (e) { crash('overview and stored layout', e); }
  await ctx.close();
}

// ──────────────── country profiles (roadmap #1104) ────────────────
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1280, height: 800 });
  try {
  await page.goto(BASE + '/index.html#view=profiles&countries=NL,DE', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await closeStart(page);
  await page.waitForSelector('#profile-body tr');
  var prof = await page.evaluate(() => ({
    pressed: document.getElementById('view-profiles').getAttribute('aria-pressed'),
    stageHidden: document.getElementById('stage').hidden,
    heads: Array.from(document.querySelectorAll('#profile-head th')).map(th => th.textContent),
    rows: document.querySelectorAll('#profile-body tr').length,
    nlAuthority: (() => {
      const row = Array.from(document.querySelectorAll('#profile-body tr'))
        .find(r => r.querySelector('th').textContent === 'Data protection authority');
      return row ? row.querySelectorAll('td')[0].textContent : '';
    })(),
    title: document.title
  }));
  check('countries: the view opens from the URL with its countries', prof.pressed === 'true' && prof.stageHidden &&
    prof.heads.join('|') === 'Category|Netherlands|Germany', JSON.stringify(prof));
  check('countries: one row per category', prof.rows === 9, String(prof.rows));
  check('countries: the Dutch data protection authority is listed', /Dutch Data Protection Authority/.test(prof.nlAuthority), prof.nlAuthority);
  check('countries: the tab title names the view', /^Countries/.test(prof.title), prof.title);
  await page.selectOption('#profile-add', 'FR');
  await page.waitForTimeout(200);
  var afterAdd = await page.evaluate(() => ({ hash: location.hash,
    heads: document.querySelectorAll('#profile-head th').length }));
  check('countries: adding a country adds a column and updates the URL',
    afterAdd.heads === 4 && /countries=NL%2CDE%2CFR|countries=NL,DE,FR/.test(afterAdd.hash), JSON.stringify(afterAdd));
  await page.selectOption('#profile-add', 'BE');
  await page.waitForTimeout(200);
  check('countries: at four countries the picker is disabled', await page.isDisabled('#profile-add'));
  await page.click('#profile-chips [data-remove="DE"]');
  await page.waitForTimeout(200);
  var afterRemove = await page.evaluate(() => ({
    heads: Array.from(document.querySelectorAll('#profile-head th')).map(th => th.textContent).join('|'),
    focusInChips: !!document.activeElement.closest('#profile-chips') }));
  check('countries: removing a country drops its column and keeps focus in the chips',
    afterRemove.heads === 'Category|Netherlands|France|Belgium' && afterRemove.focusInChips, JSON.stringify(afterRemove));
  var empty = await page.evaluate(() => document.querySelectorAll('#profile-body td.is-empty').length);
  var emptyText = await page.evaluate(() => (document.querySelector('#profile-body td.is-empty') || {}).textContent || '');
  check('countries: an empty cell says "Not in the Atlas yet"', empty === 0 || emptyText === 'Not in the Atlas yet', emptyText);
  await page.click('#profile-body [data-goto="NL-AP"]');
  await page.waitForSelector('#detail:not([hidden])');
  check('countries: an entity opens in the Explorer', await page.evaluate(() =>
    document.getElementById('view-explorer').getAttribute('aria-pressed') === 'true' &&
    /Dutch Data Protection Authority/.test(document.getElementById('detail-title').textContent)));
  await page.goto(BASE + '/index.html#EU-GDPR', { waitUntil: 'networkidle' });
  await page.waitForSelector('#detail:not([hidden])');
  var ids = await page.evaluate(() => document.getElementById('detail').textContent);
  check('identifiers: the GDPR panel shows its CELEX number and ELI (#1112)',
    /CELEX\s*32016R0679/.test(ids) && /data\.europa\.eu\/eli\/reg\/2016\/679\/oj/.test(ids));
  check('countries: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) { crash('country profiles', e); }
  await ctx.close();
}

// ──────────────── the Atlas as of a date (roadmap #1105) ────────────────
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1280, height: 800 });
  try {
  await page.goto(BASE + '/index.html#view=list&asof=2010-01-01', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await closeStart(page);
  await page.waitForFunction(() => /records shown/.test(document.getElementById('asof-note').textContent), null, { timeout: 15000 });
  var a1 = await page.evaluate(() => {
    return {
      open: document.getElementById('asof-group').open,
      value: document.getElementById('asof').value,
      note: document.getElementById('asof-note').textContent,
      gdpr: Array.from(document.querySelectorAll('#listview [data-goto]')).some(b => b.dataset.goto === 'EU-GDPR'),
      clearShown: !document.getElementById('asof-clear').hidden
    };
  });
  check('as of: a date from the link opens the group and fills the field', a1.open && a1.value === '2010-01-01' && a1.clearShown, JSON.stringify(a1));
  check('as of: an act that started later (the GDPR, 2018) is hidden on 2010-01-01', !a1.gdpr);
  check('as of: the note counts the records kept without a start date', /have no start date/.test(a1.note), a1.note);
  await page.fill('#asof', '2020-06-01');
  await page.dispatchEvent('#asof', 'change');
  await page.waitForTimeout(400);
  var a2 = await page.evaluate(() => ({ hash: location.hash,
    gdpr: Array.from(document.querySelectorAll('#listview [data-goto]')).some(b => b.dataset.goto === 'EU-GDPR') }));
  check('as of: changing the date updates the URL and the rows', /asof=2020-06-01/.test(a2.hash) && a2.gdpr, JSON.stringify(a2));
  await page.click('#asof-clear');
  await page.waitForTimeout(300);
  var a3 = await page.evaluate(() => ({ hash: location.hash, value: document.getElementById('asof').value,
    focus: document.activeElement.id, clearHidden: document.getElementById('asof-clear').hidden }));
  check('as of: clearing removes the date from the URL and returns focus to the field',
    !/asof=/.test(a3.hash) && a3.value === '' && a3.focus === 'asof' && a3.clearHidden, JSON.stringify(a3));
  await page.goto(BASE + '/index.html#NL', { waitUntil: 'networkidle' });
  await page.waitForSelector('#detail:not([hidden])');
  await page.waitForSelector('#detail .timeline', { state: 'attached', timeout: 15000 });
  var tl = await page.evaluate(() => {
    const t = document.querySelector('#detail .timeline');
    const dates = Array.from(t.querySelectorAll('time')).map(x => x.getAttribute('datetime'));
    return { n: dates.length, sorted: dates.every((d, i) => i === 0 || dates[i - 1] <= d),
      note: (t.querySelector('.hint') || {}).textContent || '' };
  });
  check('timeline: a country panel lists its dated records in date order and counts the undated ones',
    tl.n > 10 && tl.sorted && /no start or end date/.test(tl.note), JSON.stringify(tl));
  check('as of: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) { crash('as of a date', e); }
  await ctx.close();
}

// ──────────────── Content Security Policy ────────────────
// The page declares a strict policy (site/index.html). Any script, style, fetch or image it
// blocks fires a securitypolicyviolation event; none may fire in any view.
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1280, height: 800 });
  try {
  await page.addInitScript(() => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', e => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI));
  });
  const views = ['', '#view=explorer&focus=EU-GDPR', '#view=compare', '#view=list&asof=2010-01-01',
                 '#view=profiles&countries=NL,DE', '#NL'];
  const found = [];
  for (const h of views) {
    await page.goto(BASE + '/index.html' + h, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
    await page.waitForTimeout(800);
    (await page.evaluate(() => window.__csp)).forEach(v => found.push((h || 'overview') + ': ' + v));
  }
  check('csp: the policy is in force', await page.evaluate(() =>
    !!document.querySelector('meta[http-equiv="Content-Security-Policy"]')));
  check('csp: no violations in any view', found.length === 0, found.slice(0, 5).join(' | '));
  check('csp: no console errors in the views', errors.length === 0, errors.slice(0, 3).join(' | '));
  await page.goto(BASE + '/entity/EU-GDPR.html', { waitUntil: 'networkidle' });
  check('csp: an entity page loads with no violations', (await page.evaluate(() => window.__csp)).length === 0);
  } catch (e) { crash('content security policy', e); }
  await ctx.close();
}

// ──────────────── axe-core accessibility rules (roadmap #497) ────────────────
// WCAG 2.0-2.2 A and AA rules on the main views, light and dark, every filter group open. Zero
// violations is the baseline set by the audits of 2026-10-09 and 2026-12-04 (docs/). Skipped when
// axe-core is not installed, unless REQUIRE_AXE=1 (CI sets it).
if (runs('rest')) {
  try {
    let axeSource = null;
    try { axeSource = readFileSync(createRequire(process.cwd() + '/').resolve('axe-core/axe.min.js'), 'utf8'); } catch (e) { axeSource = null; }
    if (!axeSource && process.env.REQUIRE_AXE === '1') throw new Error('axe-core is not installed');
    if (!axeSource) console.log('SKIP  axe-core accessibility rules: axe-core is not installed (npm install axe-core)');
    const views = [['overview', ''], ['list', '#view=list'], ['compare by region', '#view=compare&byregion=1'],
                   ['explorer', '#view=explorer&focus=NL-NORA'], ['path', '#view=explorer&focus=NL-NORA&path=EU-GDPR'],
                   ['countries', '#view=profiles&countries=NL,DE'], ['as of a date', '#view=list&asof=2010-01-01']];
    for (const scheme of axeSource ? ['light', 'dark'] : []) {
      // bypassCSP: axe-core is injected as an inline script, which the site's policy rightly blocks.
      const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce', bypassCSP: true });
      const page = await ctx.newPage();
      for (const [name, hash] of views) {
        await page.goto(BASE + '/index.html' + hash, { waitUntil: 'networkidle' });
        await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
        await closeStart(page);
        await page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
        await page.waitForTimeout(500);
        await page.addScriptTag({ content: axeSource });
        const found = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations
          .map(v => v.id + ' (' + v.nodes.length + '): ' + v.nodes.slice(0, 2).map(n => n.target.join(' ')).join(', ')));
        check(`axe, ${scheme}, ${name}: no WCAG A/AA violations`, found.length === 0, found.join(' | '));
      }
      await ctx.close();
    }
    // The generated pages (issue #1290), best practices included, on a desktop and on a small phone.
    // DE-GDNG has a very long word in its title, EU-CENELEC a long web address, IT dozens of "Evidence".
    const generated = ['entity/IT.html', 'entity/EU-CENELEC.html', 'entity/DE-GDNG.html', 'entity/EU-GDPR.html', 'vocab/', '404.html'];
    for (const [scheme, width] of axeSource ? [['light', 320], ['dark', 1280]] : []) {
      const ctx = await browser.newContext({ viewport: { width, height: 800 }, colorScheme: scheme, bypassCSP: true });
      const page = await ctx.newPage();
      for (const path of generated) {
        await page.goto(BASE + '/' + path);
        await page.addScriptTag({ content: axeSource });
        const found = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } })).violations
          .map(v => v.id + ' (' + v.nodes.length + '): ' + v.nodes.slice(0, 2).map(n => n.target.join(' ')).join(', ')));
        check(`axe, ${scheme}, ${width} px, ${path}: no violations`, found.length === 0, found.join(' | '));
        const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        check(`${path} does not scroll sideways at ${width} px`, wide <= 0, wide + ' px too wide');
      }
      await ctx.close();
    }
  } catch (e) { crash('axe-core accessibility rules', e); }
}

// ──────────────── text size (issue #1290) ────────────────
// No text under 13 px outside the graph, and the layout still fits: nothing scrolls the page sideways, the view
// buttons share one row on a phone, and the notes over the graph do not cover its buttons or each other.
if (runs('rest')) {
  try {
    for (const [width, height, touch] of [[320, 640, true], [390, 844, true], [640, 400, false], [1280, 800, false]]) {
      const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      for (const [name, hash] of [['overview', ''], ['explorer', '#view=explorer&focus=NL-NORA'], ['list', '#view=list'], ['compare', '#view=compare'], ['countries', '#view=profiles&countries=NL,DE']]) {
        await page.goto('about:blank');
        await page.goto(BASE + '/index.html' + hash, { waitUntil: 'networkidle' });
        await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
        await closeStart(page);
        const r = await page.evaluate(() => {
          document.querySelectorAll('.sidebar details').forEach(d => { d.open = true; });
          const small = new Set(), walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          while (walk.nextNode()) {
            const el = walk.currentNode.parentElement;
            if (!walk.currentNode.data.trim() || el.closest('script,style,svg,option,[hidden]')) continue;
            const px = parseFloat(getComputedStyle(el).fontSize);
            if (px < 13) small.add((el.id || el.className || el.tagName) + ' ' + px.toFixed(1));
          }
          const box = s => { const el = document.querySelector(s); return el && el.checkVisibility() ? el.getBoundingClientRect() : null; };
          const over = [['.overview-note', '.stage-controls'], ['.overview-note', '.stage-status'], ['.stage-status', '.stage-controls']].filter(([a, b]) => {
            const p = box(a), q = box(b);
            return p && q && Math.min(p.right, q.right) - Math.max(p.left, q.left) > 1 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 1;
          }).map(x => x.join(' and '));
          const tops = new Set([...document.querySelectorAll('.views .view-btn')].map(b => Math.round(b.getBoundingClientRect().top)));
          const d = document.documentElement;
          return { small: [...small], over, rows: tops.size, wide: d.scrollWidth - d.clientWidth };
        });
        const where = `${width} px, ${name}`;
        check(`text size, ${where}: nothing under 13 px`, r.small.length === 0, r.small.slice(0, 5).join(' | '));
        check(`text size, ${where}: the layout fits`, r.wide <= 0 && r.rows === 1 && r.over.length === 0,
          `${r.wide} px too wide, ${r.rows} rows of view buttons; overlapping: ${r.over.join(', ') || 'none'}`);
      }
      await ctx.close();
    }
  } catch (e) { crash('text size', e); }
}

// ──────────────── faint connection lines (roadmap #497) ────────────────
// "Shared context" and "Mentions" lines are faint beside the typed relationships, but shown on
// their own they must reach 3:1 against the page (WCAG 1.4.11; owner decision 2026-12-04).
if (runs('rest')) {
  try {
    for (const scheme of ['light', 'dark']) {
      const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 }, colorScheme: scheme });
      const page = await ctx.newPage();
      await page.goto(BASE + '/index.html#country=NL&edgeClass=association,wikilink', { waitUntil: 'networkidle' });
      await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
      await page.waitForTimeout(500);
      const r = await page.evaluate(() => {
        const cy = document.getElementById('cy')._cyreg.cy;
        const parse = c => c.match(/[\d.]+/g).map(Number).slice(0, 3);
        const lum = ([r, g, b]) => { const f = x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
        const bg = parse(getComputedStyle(document.body).backgroundColor);
        const es = cy.edges();
        if (!es.length) return { n: 0 };
        let worst = 99;
        es.forEach(e => {
          const c = parse(e.style('line-color')); const a = Number(e.style('opacity'));
          const mix = c.map((x, i) => x * a + bg[i] * (1 - a));
          const L1 = lum(mix), L2 = lum(bg);
          worst = Math.min(worst, (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05));
        });
        return { n: es.length, solo: es.filter('.solo').length, worst };
      });
      check(`${scheme}: shared-context and mention lines shown alone reach 3:1`,
        r.n > 0 && r.solo === r.n && r.worst >= 3, JSON.stringify(r));
      await ctx.close();
    }
  } catch (e) { crash('faint connection lines', e); }
}

// ──────────────── emulated manual checks (roadmap #497, 2026-12-09) ────────────────
// Focus order and focus return (2.4.3), the closed filter drawer out of the tab order (2.4.3,
// 2.4.7), sort state for screen readers, the status line clear of the graph controls, and the
// forced-colours styles that keep entity buttons and the Compare legend distinguishable.
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1440, height: 900 });
  try {
    await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
    await page.keyboard.press('Escape');
    await page.focus('#search');
    await page.keyboard.type('nora');
    await page.waitForTimeout(400);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    let f = await page.evaluate(() => document.activeElement.id);
    check('focus: a search pick moves focus to the detail heading', f === 'detail-title', f);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    f = await page.evaluate(() => document.activeElement.id);
    check('focus: Escape on the detail panel returns focus to search', f === 'search', f);

    await page.goto(BASE + '/index.html#view=list&country=NL', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    const sort = await page.evaluate(() => document.querySelector('.sortbtn[data-sort="label"]').closest('th').getAttribute('aria-sort'));
    check('list: the sorted column carries aria-sort', sort === 'ascending', String(sort));
    await page.focus('#list-body .namebtn');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    f = await page.evaluate(() => document.activeElement.id);
    check('focus: opening a list row moves focus to the detail heading', f === 'detail-title', f);
    await page.focus('#detail-close');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    f = await page.evaluate(() => document.activeElement.id);
    check('focus: closing by keyboard returns focus to the List button', f === 'view-list', f);

    await page.goto(BASE + '/index.html#NL-NORA', { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);
    const ov = await page.evaluate(() => {
      const s = document.getElementById('stage-status').getBoundingClientRect();
      return [...document.querySelectorAll('.stage-controls button')].filter(x => x.offsetParent).filter(x => {
        const r = x.getBoundingClientRect();
        return !(r.right <= s.left || r.left >= s.right || r.bottom <= s.top || r.top >= s.bottom);
      }).map(x => x.textContent.trim());
    });
    check('layout: the status line does not run under the graph controls', ov.length === 0, ov.join(','));
    if (errors.length) check('no console errors (focus checks)', false, errors.join(' | '));
  } catch (e) { crash('focus checks', e); }
  await ctx.close();

  var { ctx, page, errors } = await newPage({ width: 390, height: 844 });
  try {
    await page.goto(BASE + '/index.html#view=list', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    const vis = () => page.evaluate(() => getComputedStyle(document.getElementById('sidebar')).visibility);
    check('phone: the closed filter drawer is hidden from the tab order', (await vis()) === 'hidden', await vis());
    await page.focus('#filters-toggle');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    const inside = await page.evaluate(() => !!document.activeElement.closest('#sidebar'));
    check('phone: opening the drawer moves focus into it', inside && (await vis()) === 'visible');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    const back = await page.evaluate(() => document.activeElement.id);
    check('phone: Escape closes the drawer and returns focus to Filters', (await vis()) === 'hidden' && back === 'filters-toggle', back);
  } catch (e) { crash('drawer focus', e); }
  await ctx.close();

  const fctx = await browser.newContext({ viewport: { width: 1366, height: 800 }, forcedColors: 'active' });
  try {
    const fp = await fctx.newPage();
    await fp.goto(BASE + '/index.html#view=compare', { waitUntil: 'networkidle' });
    await fp.waitForTimeout(500);
    const r = await fp.evaluate(() => {
      const k = c => { const s = getComputedStyle(document.querySelector('.cell-key.' + c)); return s.borderTopStyle + ' ' + s.borderTopWidth; };
      return { impl: k('is-implemented'), app: k('is-applies'), none: k('is-none'),
        btn: getComputedStyle(document.querySelector('.namebtn')).textDecorationLine };
    });
    check('forced colours: the three Compare keys differ', new Set([r.impl, r.app, r.none]).size === 3, JSON.stringify(r));
    check('forced colours: entity buttons are underlined', r.btn.includes('underline'), r.btn);
  } catch (e) { crash('forced colours', e); }
  await fctx.close();
}

// ──────────────── hover card (roadmap #640) ────────────────
// The core information of an entity where the pointer rests or keyboard focus sits: in the
// graph, the List view and the Compare matrix. WCAG 2.2 1.4.13: Escape dismisses it, the pointer
// may move onto it. Not on touch screens, where a tap opens the detail panel as before.
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1440, height: 900 });
  try {
  await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await closeStart(page);
  await page.waitForTimeout(500);
  // A node in the middle of the screen: zoom in on a known entity and read where it is drawn.
  const at = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    const n = cy.getElementById('EU-GDPR');
    cy.zoom({ level: 1.2, position: n.position() }); cy.center(n);
    const bb = n.renderedBoundingBox({ includeLabels: false, includeOverlays: false, includeEdges: false }), c = document.getElementById('cy').getBoundingClientRect();
    return { x: c.left + (bb.x1 + bb.x2) / 2, y: c.top + (bb.y1 + bb.y2) / 2 };
  });
  check('hover card: with labels off, the status line says a resting pointer shows what a dot is',
        /rest the pointer on a dot/.test(await page.textContent('#stage-status')));
  await page.mouse.move(at.x + 400, at.y + 300);
  await page.mouse.move(at.x, at.y);
  // The sentence comes with the entity's own file, just after the card opens (roadmap #1207).
  await page.waitForSelector('#hovercard .hc-desc', { state: 'visible' }).catch(() => {});
  var card = await page.evaluate(() => {
    const el = document.getElementById('hovercard');
    return el && el.getClientRects().length > 0 ? { text: el.textContent, role: el.getAttribute('role') } : null;
  });
  check('hover card: resting on a node shows a card', !!card);
  check('hover card: it names the entity, its type and its relationships',
        !!card && /General Data Protection Regulation/i.test(card.text) && /Regulation/.test(card.text) &&
        /typed relationships?/.test(card.text), card ? card.text.slice(0, 160) : 'no card');
  check('hover card: it carries the first sentence of the description',
        !!card && card.text.length > 140, card ? String(card.text.length) : '');
  check('hover card: it is a tooltip for assistive technology', !!card && card.role === 'tooltip');

  // Hoverable: the pointer can move onto the card without it vanishing.
  const box = await page.evaluate(() => { const r = document.getElementById('hovercard').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  await page.mouse.move(box.x, box.y, { steps: 6 });
  await page.waitForTimeout(500);
  check('hover card: it stays while the pointer is on it', await page.isVisible('#hovercard'));
  // Dismissible: Escape closes it without moving the pointer.
  await page.keyboard.press('Escape');
  check('hover card: Escape dismisses it', !(await page.isVisible('#hovercard')));
  // It goes when the pointer leaves.
  await page.mouse.move(at.x, at.y); await page.waitForTimeout(700);
  await page.mouse.move(at.x + 500, at.y + 350, { steps: 4 }); await page.waitForTimeout(700);
  check('hover card: it goes when the pointer leaves', !(await page.isVisible('#hovercard')));
  // Clicking still opens the detail panel, and the card does not stay on top of it.
  await page.mouse.move(at.x, at.y); await page.waitForTimeout(600);
  await page.mouse.click(at.x, at.y); await page.waitForTimeout(500);
  check('hover card: a click still opens the detail panel', await page.isVisible('#detail'));
  check('hover card: it is gone once the panel opens', !(await page.isVisible('#hovercard')));

  // The List view: a name button.
  await page.click('#view-list'); await page.waitForTimeout(600);
  const rowBtn = page.locator('#list-body .namebtn').first();
  await rowBtn.hover(); await page.waitForTimeout(700);
  check('hover card: resting on a name in the List view shows it', await page.isVisible('#hovercard'));
  await page.mouse.move(5, 5); await page.waitForTimeout(600);
  // Keyboard focus: Tab onto a name button shows it too.
  await page.keyboard.press('Shift');
  await rowBtn.focus(); await page.waitForTimeout(200);
  check('hover card: keyboard focus on a name shows it', await page.isVisible('#hovercard'));
  await page.keyboard.press('Escape');
  check('hover card: Escape dismisses the keyboard card', !(await page.isVisible('#hovercard')));

  // The Compare matrix: an entity in a cell.
  await page.click('#view-compare'); await page.waitForTimeout(700);
  const cell = page.locator('#compare-body .cell-entity').first();
  await cell.hover(); await page.waitForTimeout(700);
  check('hover card: resting on an entity in the Compare matrix shows it', await page.isVisible('#hovercard'));
  check('hover card: the cell no longer carries a native tooltip as well',
        (await cell.getAttribute('title')) === null);
  check('hover card: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) { crash('hover card', e); }
  await ctx.close();
}
if (runs('rest')) {
  // A touch screen has no hover: a tap opens the detail panel and shows no card.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(6000);
  try {
  await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
  await closeStart(page);
  const matches = await page.evaluate(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  check('hover card: the touch emulation reports no fine pointer or hover', matches === false);
  const at = await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    const n = cy.getElementById('EU-GDPR');
    cy.zoom({ level: 1.2, position: n.position() }); cy.center(n);
    const bb = n.renderedBoundingBox({ includeLabels: false, includeOverlays: false, includeEdges: false }), c = document.getElementById('cy').getBoundingClientRect();
    return { x: c.left + (bb.x1 + bb.x2) / 2, y: c.top + (bb.y1 + bb.y2) / 2 };
  });
  check('hover card: on a touch screen the status line does not promise a hover',
        !/rest the pointer/.test(await page.textContent('#stage-status')));
  await page.touchscreen.tap(at.x, at.y);
  await page.waitForTimeout(900);
  check('hover card: a tap opens the detail panel', await page.isVisible('#detail'));
  check('hover card: a tap shows no card', !(await page.evaluate(() => { const el = document.getElementById('hovercard'); return !!el && el.getClientRects().length > 0; })));
  } catch (e) { crash('hover card on touch', e); }
  await ctx.close();
}

// The hover card's text contrast in both colour schemes (WCAG 1.4.3), measured on the real card.
if (runs('rest')) for (const scheme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme });
  const page = await ctx.newPage();
  page.setDefaultTimeout(6000);
  try {
    await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 });
    await closeStart(page);
    await page.click('#view-list'); await page.waitForTimeout(600);
    await page.locator('#list-body .namebtn').first().hover(); await page.waitForTimeout(700);
    const r = await page.evaluate(() => {
      const rgb = s => s.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
      const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
      const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
      const card = document.querySelector('.hovercard');
      const bg = rgb(getComputedStyle(card).backgroundColor);
      const pick = sel => { const el = card.querySelector(sel); return el ? +cr(rgb(getComputedStyle(el).color), bg).toFixed(2) : null; };
      return { title: pick('.hc-title'), meta: pick('.hc-meta'), desc: pick('.hc-desc'), chips: [...card.querySelectorAll('.chip')].map(c => +cr(rgb(getComputedStyle(c).color), rgb(getComputedStyle(c).backgroundColor)).toFixed(2)) };
    });
    check(`${scheme}: hover card title and detail text meet 4.5:1`, [r.title, r.meta].every(v => v !== null && v >= 4.5), JSON.stringify(r));
    check(`${scheme}: hover card chips meet 4.5:1`, r.chips.length > 0 && r.chips.every(v => v >= 4.5), r.chips.join(', '));
  } catch (e) { crash(`hover card contrast (${scheme})`, e); }
  await ctx.close();
}

// ──────────────── accessibility: contrast and target size (roadmap #497) ────────────────
// WCAG 2.2 AA: text 4.5:1 (1.4.3), graphical objects 3:1 (1.4.11), pointer targets 24 px (2.5.8).
// axe-core found the first two failing in the dark theme (white text on the light accent colour)
// and the last on two small controls; these checks keep them fixed, in both colour schemes.
if (runs('rest')) for (const scheme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme });
  const page = await ctx.newPage();
  page.setDefaultTimeout(6000);
  try {
    await page.goto(BASE + '/index.html#view=explorer&focus=NL-NORA', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
    await page.waitForTimeout(600);
    const r = await page.evaluate(() => {
      const rgb = c => (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
      const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
      const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
      const probe = (cls, style) => {          // a throw-away element, styled like the real thing
        const el = document.createElement('span'); el.className = cls; if (style) el.style.cssText = style;
        el.textContent = 'x'; document.body.appendChild(el);
        const cs = getComputedStyle(el); const out = { fg: rgb(cs.color), bg: rgb(cs.backgroundColor) }; el.remove(); return out;
      };
      const canvas = rgb(getComputedStyle(document.body).backgroundColor);
      const levels = ['international', 'regional', 'national', 'subnational', 'local'];
      const chips = levels.map(l => { const p = probe('chip lvl', 'background:var(--lvl-' + l + ')'); return [l, +cr(p.fg, p.bg).toFixed(2), +cr(p.bg, canvas).toFixed(2)]; });
      const active = document.querySelector('.view-btn.is-active'); const ac = getComputedStyle(active);
      const small = [...document.querySelectorAll('.mini, .ev > summary, .view-btn, .icon-btn, .secondary')]
        .filter(e => e.offsetParent !== null && !e.closest('[hidden]'))
        .map(e => { const b = e.getBoundingClientRect(); return [e.id || e.className, Math.round(b.width), Math.round(b.height)]; })
        .filter(([, w, h]) => w < 24 || h < 24);
      return { chips, activeView: +cr(rgb(ac.color), rgb(ac.backgroundColor)).toFixed(2), small };
    });
    const worstChip = r.chips.reduce((a, c) => c[1] < a[1] ? c : a);
    check(`${scheme}: the active view button's text meets 4.5:1`, r.activeView >= 4.5, `${r.activeView}:1`);
    check(`${scheme}: every level chip's text meets 4.5:1`, worstChip[1] >= 4.5, `lowest ${worstChip[0]} ${worstChip[1]}:1`);
    check(`${scheme}: every level colour meets 3:1 against the page`, r.chips.every(c => c[2] >= 3), r.chips.map(c => c[0] + ' ' + c[2]).join(', '));
    check(`${scheme}: no button or disclosure in view is under 24 px`, r.small.length === 0, JSON.stringify(r.small.slice(0, 3)));
  } catch (e) { crash(`accessibility contrast and size (${scheme})`, e); }
  await ctx.close();
}

// ──────────────── details.json only when it is needed (roadmap #1207) ────────────────
// The descriptions and dates of every entity are more bytes than the graph itself, so a visit
// that only looks around must never ask for them; a search, the path finder, the List, the date
// filter and the CSV ask once between them.
const DETAILS = '**/details.json';
const jsonAsked = (page) => {
  const seen = [];
  page.on('request', r => { const f = new URL(r.url()).pathname.split('/').pop(); if (f.endsWith('.json')) seen.push(f); });
  return seen;
};
const count = seen => seen.filter(f => f === 'details.json').length;
const ready = page => page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 });
const text = (page, id) => page.evaluate(i => document.getElementById(i).textContent, id);
const says = (page, id, words, timeout = 8000) => page.waitForFunction(
  ([i, w]) => document.getElementById(i).textContent.includes(w), [id, words], { timeout });
/** Holds details.json back until the returned function is called. */
async function holdDetails(page) {
  let release;
  const gate = new Promise(r => { release = r; });
  await page.route(DETAILS, async route => { await gate; await route.continue(); });
  return release;
}

if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1440, height: 900 });
  try {
    const seen = jsonAsked(page);
    await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
    await ready(page);
    await page.waitForTimeout(1500);
    check('details on demand: a plain visit asks for opening.json, then graph.json and layout.json, nothing else',
      seen[0] === 'opening.json' && [...seen].sort().join() === 'graph.json,layout.json,opening.json', seen.join());

    // Hover a node, then open it.
    await closeStart(page);
    const at = await page.evaluate(() => {
      const cy = document.getElementById('cy')._cyreg.cy, n = cy.getElementById('EU-GDPR');
      cy.zoom({ level: 1.2, position: n.position() }); cy.center(n);
      const p = n.renderedPosition(), c = document.getElementById('cy').getBoundingClientRect();
      return { x: c.left + p.x, y: c.top + p.y };
    });
    await page.mouse.move(at.x + 400, at.y + 300);
    await page.mouse.move(at.x, at.y);
    await page.waitForSelector('#hovercard .hc-desc', { state: 'visible' });
    check('details on demand: the hover card gets its sentence from the entity\'s own file',
      seen.includes('EU-GDPR.json') && count(seen) === 0, seen.join());
    // The tap is sent to the node itself: on a hub a line drawn over it may take a real click.
    await page.evaluate(() => { document.getElementById('cy')._cyreg.cy.getElementById('EU-GDPR').emit('tap'); });
    await page.waitForSelector('#detail-body .d-desc:not(.hint)');
    await page.click('#view-compare');
    await page.waitForSelector('#compare-body tr');
    await page.click('#view-profiles');
    await page.selectOption('#profile-add', 'NL');
    await page.waitForSelector('#profile-body td');
    check('details on demand: opening an entity, Compare and Countries do not ask for details.json', count(seen) === 0, seen.join());

    // Keyboard focus on a name: the card opens, the file follows once focus has rested.
    await page.click('#view-compare');
    await page.keyboard.press('Shift');
    await page.locator('#compare-body .namebtn').first().focus();
    await page.waitForSelector('#hovercard .hc-desc', { state: 'visible' });
    check('details on demand: the keyboard card gets its sentence too', count(seen) === 0);

    // Links that open something, and links that only pre-fill the search box.
    for (const hash of ['#EU-GDPR', '#NL', '#view=explorer&focus=NL-NORA&to=EU-GDPR', '#focus=NL-NORA&q=nora', '#all=1', '#view=compare&q=data']) {
      await page.goto('about:blank');
      await page.goto(BASE + '/index.html' + hash, { waitUntil: 'networkidle' });
      await ready(page);
      if (!/^#(all|view=compare)/.test(hash)) await page.waitForSelector('#detail-body .d-desc:not(.hint)');
      if (hash === '#NL') {
        const n = await page.$$eval('#detail .timeline time', t => t.length);
        check('details on demand: the country timeline comes with the country\'s own file', n > 10, `${n} dates`);
      }
      await page.waitForTimeout(300);
      check(`details on demand: ${hash} does not ask for details.json`, count(seen) === 0, String(count(seen)));
    }

    // The date filter on its own, outside the List, does need the dates.
    await page.goto('about:blank');
    await page.goto(BASE + '/index.html#asof=2010-01-01', { waitUntil: 'networkidle' });
    await ready(page);
    await says(page, 'asof-note', 'records shown');
    check('details on demand: a link with a date asks once', count(seen) === 1, String(count(seen)));

    // One request, whatever asks for it and however often.
    seen.length = 0;
    await page.goto('about:blank');
    await page.goto(BASE + '/index.html#view=list&asof=2010-01-01&q=data', { waitUntil: 'networkidle' });
    await ready(page);
    await says(page, 'asof-note', 'records shown');
    await search(page, 'data act');
    await page.click('#view-atlas');
    await page.click('#view-list');
    await page.waitForTimeout(400);
    check('details on demand: a List link with a date and a search, then typing, asks once', count(seen) === 1, String(count(seen)));
    check('details on demand: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) { crash('details on demand', e); }
  await ctx.close();
}

// A late details.json: what is shown while it loads, and what survives its arrival.
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1440, height: 900 });
  try {
    const seen = jsonAsked(page);
    // A word that stands in exactly one description and nowhere in graph.json's nodes, so only
    // the descriptions can find it.
    const rare = await (async () => {
      const get = f => fetch(BASE + '/' + f).then(r => r.json());
      const [g, d] = await Promise.all([get('graph.json'), get('details.json')]);
      const light = JSON.stringify(g.nodes).toLowerCase(), found = new Map();
      for (const [id, n] of Object.entries(d.nodes))
        for (const w of new Set((n.description || '').toLowerCase().match(/[a-z]{9,}/g) || [])) found.set(w, found.has(w) ? null : id);
      const all = Object.values(d.nodes).map(n => (n.description || '').toLowerCase()).join('\n');
      for (const [w, id] of found) if (id && !light.includes(w) && all.split(w).length === 2) return { w, id };
      throw new Error('no word stands in one description only');
    })();
    // Words in the names of three to eight entities and in at least two more descriptions,
    // picked from today's data, so that renaming or retiring an entity cannot break the test.
    const shared = await (async () => {
      const get = f => fetch(BASE + '/' + f).then(r => r.json());
      const [g, d] = await Promise.all([get('graph.json'), get('details.json')]);
      const nodes = g.nodes.map(n => ({ label: n.label.toLowerCase(), all: JSON.stringify(n).toLowerCase(),
        text: ((d.nodes[n.id] || {}).description || '').toLowerCase() }));
      const found = [], words = new Set(nodes.flatMap(n => n.label.match(/\b[a-z]{7,}\b/g) || []));
      for (const w of [...words].sort()) {
        const named = nodes.filter(n => n.all.includes(w));
        if (named.length >= 3 && named.length <= 8 && named.every(n => n.label.includes(w)) &&
            nodes.filter(n => !n.all.includes(w) && n.text.includes(w)).length >= 2) found.push(w);
      }
      return found;
    })();
    const ids = ul => page.$$eval(`#${ul} li[data-id]`, els => els.map(e => e.dataset.id));
    const lastRow = ul => page.$eval(`#${ul} li:last-child`, e => e.textContent);
    const marked = () => page.evaluate(() => {
      const li = document.querySelector('#suggestions [aria-selected="true"]');
      return li && { id: li.dataset.id, active: document.getElementById('search').getAttribute('aria-activedescendant') === li.id };
    });

    let release = await holdDetails(page);
    await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
    await ready(page);
    await page.fill('#search', '  ');
    await page.waitForTimeout(300);
    check('late details: a search box with only spaces asks for nothing', count(seen) === 0);
    // The search also matches country names and the like, so take the first word that leaves room in the list of 12.
    let early = [];
    for (const w of shared) {
      await search(page, w);
      early = await ids('suggestions');
      if (early.length > 1 && early.length < 11) break;
    }
    check('late details: names are found before the descriptions arrive', early.length > 1 && early.length < 11, early.join());
    check('late details: the last row says descriptions are still being searched',
      /Also searching descriptions/.test(await lastRow('suggestions')), await lastRow('suggestions'));
    check('late details: the wait is announced', /Loading descriptions/.test(await text(page, 'search-status')));
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    const before = await marked();
    release();
    await says(page, 'search-status', 'Descriptions loaded.');
    const late = await ids('suggestions'), after = await marked();
    check('late details: the first results keep their order when more arrive',
      early.length > 1 && late.length > early.length && early.join() === late.slice(0, early.length).join(), `${early.length} then ${late.length}`);
    check('late details: the highlighted suggestion stays highlighted',
      !!before && !!after && before.id === early[1] && after.id === before.id && after.active, JSON.stringify([before, after]));
    check('late details: the loading row is gone', !/Also searching/.test(await text(page, 'suggestions')));
    await search(page, rare.w);
    check('details on demand: a word that is only in a description finds its entity',
      (await ids('suggestions')).join() === rare.id, `${rare.w}: ${await ids('suggestions')}`);
    check('details on demand: nothing is announced once the descriptions are there', (await text(page, 'search-status')) === '');
    check('details on demand: a search asks once', count(seen) === 1, String(count(seen)));

    // Nothing is said to be missing before the descriptions have been searched; a closed list stays closed.
    await page.goto('about:blank');
    await page.unroute(DETAILS);
    release = await holdDetails(page);
    await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
    await ready(page);
    await search(page, rare.w);
    check('late details: "No entity matches" waits for the descriptions', !/No entity matches/.test(await text(page, 'suggestions')));
    await page.click('.topbar h1');   // not Escape: that also empties a search field
    let done = page.waitForResponse(DETAILS);
    release();
    await (await done).finished();
    await page.waitForTimeout(500);
    check('late details: a suggestion list that was closed is not reopened',
      await page.isHidden('#suggestions') && (await page.inputValue('#search')) === rare.w);

    // The path finder.
    await page.goto('about:blank');
    await page.unroute(DETAILS);
    release = await holdDetails(page);
    seen.length = 0;
    await page.goto(BASE + '/index.html#view=explorer&focus=NL-NORA', { waitUntil: 'networkidle' });
    await ready(page);
    await page.fill('#path-target', rare.w);
    await says(page, 'path-suggestions', 'Also searching descriptions');
    release();
    await page.waitForSelector(`#path-suggestions li[data-id="${rare.id}"]`);
    check('late details: the path finder finds a word in a description, with one request', count(seen) === 1, String(count(seen)));

    // The List.
    await page.goto('about:blank');
    await page.unroute(DETAILS);
    release = await holdDetails(page);
    await page.goto(BASE + '/index.html#view=list', { waitUntil: 'domcontentloaded' });
    await ready(page);
    const cell = (id, col) => page.evaluate(([i, c]) =>
      document.querySelector(`#list-body [data-goto="${i}"]`).closest('tr').children[c].textContent, [id, col]);
    check('late details: a date that is still loading shows as "…"', (await cell('EU-GDPR', 7)) === '…' && (await cell('EU-GDPR', 8)) === '…');
    check('late details: the List says it is loading', /Loading dates and descriptions/.test(await text(page, 'list-count')));
    await page.keyboard.press('Shift');
    await page.locator('#list-body [data-goto="EU-GDPR"]').focus();
    await page.waitForTimeout(300);
    const top = await page.evaluate(() => document.getElementById('listview').scrollTop);
    release();
    await page.waitForFunction(() => !/Loading/.test(document.getElementById('list-count').textContent), null, { timeout: 8000 });
    const kept = await page.evaluate(() => ({ goto: document.activeElement.dataset.goto, inList: !!document.activeElement.closest('#list-body'),
      top: document.getElementById('listview').scrollTop }));
    check('late details: the dates appear in a List that was already open',
      /^2016-/.test(await cell('EU-GDPR', 7)) && /^\d{4}-\d{2}-\d{2}$/.test(await cell('EU-GDPR', 8)), await cell('EU-GDPR', 7));
    check('late details: keyboard focus stays on the same row', kept.goto === 'EU-GDPR' && kept.inList, JSON.stringify(kept));
    check('late details: the List stays scrolled where it was', top > 0 && kept.top === top, `${top} then ${kept.top}`);

    // A row that the arriving dates filter away: focus goes to the List, not to the page.
    await page.goto('about:blank');
    await page.unroute(DETAILS);
    release = await holdDetails(page);
    await page.goto(BASE + '/index.html#view=list&asof=2010-01-01', { waitUntil: 'domcontentloaded' });
    await ready(page);
    await page.locator('#list-body [data-goto="EU-GDPR"]').focus();
    release();
    await says(page, 'asof-note', 'records shown');
    check('late details: when the focused row is filtered away, focus goes to the List',
      (await page.evaluate(() => document.activeElement.id)) === 'listview');
    check('late details: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  } catch (e) { crash('late details', e); }
  await ctx.close();
}

// A details.json that cannot be loaded: every user of it says so, and the next action retries.
// (The browser itself logs the failed request, so console errors are not checked here.)
if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1440, height: 900 });
  try {
    const seen = jsonAsked(page);
    let downloads = 0;
    page.on('download', () => { downloads++; });
    await page.route(DETAILS, route => route.abort());
    await page.goto(BASE + '/index.html#view=list&asof=2010-01-01', { waitUntil: 'networkidle' });
    await ready(page);
    await says(page, 'list-count', 'Dates and descriptions could not be loaded. Choose List again to retry.');
    check('failed details: a date in the List shows as "—"',
      (await page.$eval('#list-body tr td:nth-child(8)', e => e.textContent)) === '—');
    check('failed details: the date filter says the date is not applied',
      /The dates could not be loaded, so the date is not applied/.test(await text(page, 'asof-note')), await text(page, 'asof-note'));
    await page.waitForTimeout(1000);
    check('failed details: a failure is not retried by itself', count(seen) === 1, String(count(seen)));
    await page.click('#list-csv');
    await says(page, 'csv-status', 'The dates could not be loaded, so nothing was downloaded. Try again.');
    check('failed details: the CSV button tries again and downloads nothing', count(seen) === 2 && downloads === 0, `${count(seen)} requests, ${downloads} files`);
    await page.click('#view-atlas');
    await search(page, 'nora');
    await says(page, 'search-status', 'Descriptions could not be loaded; these results use names, types and places.');
    const rows = await page.$$eval('#suggestions li', els => els.map(e => e.dataset.id || e.textContent));
    check('failed details: search still finds names, and its last row says what is missing',
      rows.includes('NL-NORA') && /Descriptions could not be loaded/.test(rows[rows.length - 1]), rows.slice(-2).join(' | '));
    await page.keyboard.press('Escape');
    await page.fill('#search', '');
    await page.waitForTimeout(200);

    // A CSV message that no longer holds goes as soon as the dates do load, not when its 10 s are over.
    await page.click('#view-list');
    await says(page, 'list-count', 'Dates and descriptions could not be loaded. Choose List again to retry.');
    await page.click('#list-csv');
    await says(page, 'csv-status', 'The dates could not be loaded, so nothing was downloaded. Try again.');
    await page.unroute(DETAILS);
    await page.click('#view-list');
    await page.waitForFunction(() => !/Loading|could not/.test(document.getElementById('list-count').textContent), null, { timeout: 8000 });
    check('failed details: the CSV message goes once the dates are there',
      (await text(page, 'list-csv')) === 'Download these rows as CSV' && (await text(page, 'csv-status')) === '', await text(page, 'list-csv'));
    check('failed details: choosing List again loads the dates',
      /records shown/.test(await text(page, 'asof-note')) &&
      (await page.$$eval('#list-body tr td:nth-child(8)', els => els.some(e => /^\d{4}-/.test(e.textContent)))));

    // The CSV button before the file is there: it waits, then downloads once however often it is pressed.
    await page.goto('about:blank');
    const release = await holdDetails(page);
    await page.goto(BASE + '/index.html#view=list&country=NL', { waitUntil: 'domcontentloaded' });
    await ready(page);
    await page.click('#list-csv');
    await page.click('#list-csv');
    check('late details: the CSV waits for the dates', downloads === 0);
    const file = page.waitForEvent('download');
    release();
    const csv = readFileSync(await (await file).path(), 'utf8');
    await page.waitForTimeout(500);
    check('late details: the CSV is downloaded once, with its dates', downloads === 1 && /,\d{4}-\d{2}-\d{2},/.test(csv), `${downloads} files`);

    // An entity whose own file fails says so; opening it again retries.
    await page.goto('about:blank');
    await page.route('**/entities/EU-GDPR.json', route => route.abort());
    await page.goto(BASE + '/index.html#EU-GDPR', { waitUntil: 'networkidle' });
    await ready(page);
    await says(page, 'detail-body', 'The description could not be loaded.');
    await page.unroute('**/entities/EU-GDPR.json');
    await search(page, 'EU-GDPR');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.waitForSelector('#detail-body .notes', { state: 'attached' });
    check('failed entity file: opening the entity again loads it', await page.isVisible('#detail-body .d-desc:not(.hint)'));
  } catch (e) { crash('failed details', e); }
  await ctx.close();
}

// ──────────────── the opening file (roadmap #1207 follow-up) ────────────────
// A bare address draws from opening.json; graph.json follows. The first view must be the same from
// either file, must not move when the rest arrives, and nothing may be answered from part of the graph.
const GRAPH = '**/graph.json';
/** Holds graph.json back until the returned function is called. */
async function holdGraph(page) {
  let release;
  const gate = new Promise(r => { release = r; });
  await page.route(GRAPH, async route => { await gate; await route.continue(); });
  return release;
}
/** What the canvas shows; `mark` also tags every element, to see later whether it was replaced. */
const drawn = (page, mark) => page.evaluate(m => {
  const cy = document.getElementById('cy')._cyreg.cy;
  if (m) cy.elements().forEach(e => { e.scratch('_seen', 1); });
  return {
    nodes: cy.nodes().map(n => [n.id(), n.data('label'), n.data('rel_degree'), Math.round(n.position('x')), Math.round(n.position('y'))].join('|')).sort(),
    edges: cy.edges().map(e => [e.data('source'), e.data('target'), e.data('type'), e.data('provenance'), e.data('confidence')].join('|')).sort(),
    kept: cy.elements().filter(e => e.scratch('_seen') === 1).length, all: cy.elements().length,
    view: [cy.zoom(), cy.pan().x, cy.pan().y].map(x => x.toFixed(2)).join()
  };
}, mark);

if (runs('rest')) {
  var { ctx, page, errors } = await newPage({ width: 1440, height: 900 });
  try {
    // Without the opening file the page starts from graph.json, as it did before.
    await page.route('**/opening.json', route => route.fulfill({ status: 404, body: '' }));
    await page.goto(BASE + '/index.html', { waitUntil: 'networkidle' });
    await ready(page);
    const fromWhole = await drawn(page);
    await page.unroute('**/opening.json');
    check('opening file: without it the page starts from graph.json', fromWhole.nodes.length > 200, String(fromWhole.nodes.length));
    errors.length = 0;   // the 404 above

    await page.goto('about:blank');
    let release = await holdGraph(page);
    await page.goto(BASE + '/index.html');
    await ready(page);
    const first = await drawn(page, true);
    check('opening file: the first view is drawn before graph.json is here, and is the same as from graph.json',
      first.nodes.join() === fromWhole.nodes.join() && first.edges.join() === fromWhole.edges.join(),
      `${first.nodes.length}/${fromWhole.nodes.length} entities, ${first.edges.length}/${fromWhole.edges.length} links`);
    check('opening file: the status line counts the whole Atlas', (await text(page, 'stage-status')).includes(TOTAL.toLocaleString('en-US')));
    check('opening file: nothing is said while nobody waits', (await text(page, 'rest-note')) === '');
    release();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(400);
    const then = await drawn(page);
    check('opening file: the picture is left alone when the rest arrives',
      then.kept === then.all && then.all === first.all && then.view === first.view, `${then.kept} of ${then.all} kept`);
    await search(page, 'EU-GDPR');
    check('opening file: afterwards the search covers every entity', (await page.$$('#suggestions li[data-id]')).length > 0);
    await page.unroute(GRAPH);

    // What a visitor can do in the meantime: it is remembered, says so, and is drawn on arrival.
    const early = async (name, act, done) => {
      await page.goto('about:blank');
      const go = await holdGraph(page);
      await page.goto(BASE + '/index.html');
      await ready(page);
      await act();
      await says(page, 'rest-note', 'Loading the rest of the Atlas');
      go();
      let ok = true;
      await page.waitForFunction(done, TOTAL, { timeout: 10000 }).catch(() => { ok = false; });
      const note = await text(page, 'rest-note');
      check(`opening file, before the rest is here: ${name}`, ok && note === '', note);
      await page.unroute(GRAPH);
    };
    await early('a filter', () => page.evaluate(() => { document.getElementById('chk-country-DE').click(); }), () => {
      const n = document.getElementById('cy')._cyreg.cy.nodes();
      return n.length > 10 && n.filter(x => x.data('country') !== 'DE' && x.id() !== 'DE').length === 0;
    });
    await early('"Show all"', async () => { await closeStart(page); await page.click('#overview-all'); },
      total => document.getElementById('cy')._cyreg.cy.nodes().length === total);
    await early('the List', () => page.click('#view-list'), () => document.querySelectorAll('#listview tbody tr').length > 100);
    await early('Compare', () => page.click('#view-compare'), () => document.querySelectorAll('#compare-body tr').length > 5);
    await early('Countries', () => page.click('#view-profiles'), () => document.querySelectorAll('#profile-add option').length > 100);
    await early('an example from the introduction', () => page.click('#start-list a[href*="INTL-CONVENTION-108-PLUS"]'),
      () => /hop/.test(document.getElementById('path-result').textContent) && !!document.getElementById('detail-title'));
    await early('opening a country', async () => {
      await closeStart(page);
      await page.evaluate(() => { document.getElementById('cy')._cyreg.cy.getElementById('NL').emit('tap'); });
      await says(page, 'detail-body', 'Loading the relationships');
    }, () => document.getElementById('cy')._cyreg.cy.nodes().filter(n => n.data('country') === 'NL').length > 50 &&
      /Relationships (from|to) this entity/.test(document.getElementById('detail-body').textContent) &&
      document.querySelectorAll('#detail .timeline time').length > 10);

    // The search says it is waiting, instead of answering from part of the graph.
    await page.goto('about:blank');
    release = await holdGraph(page);
    await page.goto(BASE + '/index.html');
    await ready(page);
    await search(page, 'data act');
    check('opening file: a search before the rest is here gives no half answer',
      (await page.$$('#suggestions li[data-id]')).length === 0 && /Loading the entities/.test(await text(page, 'suggestions')), await text(page, 'suggestions'));
    release();
    await page.waitForSelector('#suggestions li[data-id]');
    await says(page, 'search-status', 'Descriptions loaded.');
    check('opening file: and is answered when the rest arrives', (await page.$$('#suggestions li[data-id]')).length > 3);
    await page.unroute(GRAPH);
    check('opening file: no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));

    // graph.json fails: the overview stays, the page says what is missing, and a retry finishes the choice.
    await page.goto('about:blank');
    await page.route(GRAPH, route => route.abort());
    await page.goto(BASE + '/index.html');
    await ready(page);
    await page.waitForSelector('#rest-retry');
    check('opening file: a failed graph.json leaves the overview and offers a retry',
      (await drawn(page)).nodes.length === fromWhole.nodes.length && !(await page.isVisible('#load-error')));
    await page.click('#view-list');
    check('opening file: the message stays in sight in the List', await page.isVisible('#rest-retry'));
    await page.unroute(GRAPH);
    await page.focus('#rest-retry');
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.querySelectorAll('#listview tbody tr').length > 100);
    check('opening file: the retry loads the rest and focus goes to the view',
      (await text(page, 'rest-note')) === '' && await page.evaluate(() => document.activeElement.id === 'listview'),
      await page.evaluate(() => document.activeElement.id || document.activeElement.tagName));
  } catch (e) { crash('opening file', e); }
  await ctx.close();
}

await browser.close();
console.log(results.join('\n'));
console.log(`\n${results.length - failed}/${results.length} UI checks passed`);
process.exit(failed ? 1 : 0);

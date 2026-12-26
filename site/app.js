/* Data Initiatives Atlas — interactive knowledge graph.
 *
 * Reads the generated site/graph.json (+ site/details.json, fetched when a
 * search, the List or the date filter first needs it). Nothing here is hand-maintained data: every node, edge, facet
 * and statistic comes from the repository via tools/build_graph.py.
 */
(function () {
  "use strict";

  // ── state ────────────────────────────────────────────────────────────
  var G = null;            // graph.json
  var D = null;            // details.json, or null: fetched on first use (roadmap #1207)
  var ENT = {};            // entities/<ID>.json, fetched when an entity is opened (roadmap #1100)
  var cy = null;
  var nodeById = Object.create(null);
  // Which name to show. "en": the short English name where the entity has one,
  // otherwise the official name. "official": always `name`. n.official keeps
  // the repository's `name`; n.label is whatever is currently shown.
  var nameMode = "en";
  var VIEWS = ["atlas", "explorer", "compare", "list", "profiles"];
  var LAYOUT_MODES = ["grouped", "force"];
  var view = "atlas";      // atlas | explorer | compare | list | profiles
  var focusId = null;
  var depth = 2;
  // null = the visitor has not chosen a depth, so the Explorer picks one that
  // keeps the picture readable (see autoDepth). Only a depth the visitor chose
  // is written to the URL, so a plain #ENTITY-ID link stays plain.
  var depthUser = null;
  // The most entities autoDepth() will put on screen. A hub such as the GDPR
  // reaches 282 entities in two hops, which is a ring with no labels.
  var AUTO_DEPTH_MAX = 60;
  // Compare: show countries with nothing recorded? Off by default, because the
  // alphabetical front of the table was a wall of dashes.
  var compareShowEmpty = false;
  var compareByRegion = false;  // group the Compare columns by UN M49 region (#508)
  // The Atlas as of a date (#1105): "YYYY-MM-DD", or null for no date filter.
  var asOf = null;
  // Never filtered by date: the anchors everything else hangs on.
  var ASOF_ALWAYS = { country: 1, domain: 1, region: 1 };
  // Statuses that mean the instrument was never in force: without a start date
  // they are hidden at any date, since nothing says when they would apply.
  var ASOF_NOT_YET = { proposed: 1, planned: 1 };
  // Country profiles (#1104): the countries shown, in the order chosen, and
  // site/profiles.json once fetched (it is only needed when the view opens).
  var PROFILE_MAX = 4;
  var profileCountries = [];
  var profilesData = null, profilesLoading = false, profilesFailed = false;
  // 4 is the ceiling on purpose. Every chain the Atlas is built to show
  // completes inside it — Convention 108+ to a national data protection
  // authority is exactly 4 hops, and it is the longest of them. Past 4 the
  // median neighbourhood is 47% of the graph at 5 hops and 66% at 6, which is
  // not a neighbourhood, and with wikilinks on 4 already reaches everything.
  var MAX_DEPTH = 4;
  var DEPTH_LABEL = {
    1: "1 hop — direct links", 2: "2 hops", 3: "3 hops",
    4: "4 hops — the longest chains"
  };
  var filters = {          // Set per facet; empty Set = "all"
    level: new Set(), country: new Set(), region: new Set(),
    type: new Set(), status: new Set(), domain: new Set(),
    relType: new Set(), provenance: new Set(), confidence: new Set(),
    edgeClass: new Set(["relationship"]),
    anchor: new Set()
  };
  var listSort = { key: "label", dir: 1 };
  /** Where keyboard focus goes back to when the detail panel closes (WCAG 2.4.3). */
  var detailOpener = null;
  // grouped | force. Session-only on purpose: the page stores nothing between
  // visits (see SECURITY.md), so this is deliberately not persisted.
  var layoutMode = "grouped";
  // The whole-graph force layout computed at build time (site/layout.json), or
  // null when it is missing or was built for a different graph. See
  // storedPositions().
  var layoutCache = null;
  // How the last force layout got its positions: "stored" | "live" | "".
  var forceSource = "";
  // The first screen is an overview, not all entities (see overviewActive()).
  // True once the visitor has chosen to see everything; kept in the address.
  var showAll = false;
  // Countries opened in the overview: their entities are drawn in place (roadmap #508).
  var openCountries = new Set();
  var sugIndex = -1, sugItems = [];
  var pathTargetId = null;
  var pathSugIndex = -1, pathSugItems = [];
  // { nodes: [id...], edges: [edgeObj...] } for the current focus/target
  // pair, or null. Recomputed on every refresh() in Explorer view, same as
  // depthCounts() — it describes the current focus, filters and target, not
  // a one-off calculation.
  var lastPath = null;

  // Above this many visible nodes, drop labels.
  var LOD_LABELS = 260;
  // Above this many, refuse a *live* force layout and stay grouped. Unlike the
  // grouped layout — pure arithmetic, no threshold needed — a force
  // simulation costs iterations over every node pair, and blocking the UI
  // thread for several seconds is worse than declining. Measured at 258
  // nodes: ~1.0s on relationships only, ~1.8s with every edge class on; at 902
  // nodes ~12s. The usual case never meets this: with typed relationships
  // only (the default) the page draws the layout stored at build time instead,
  // for any number of nodes (storedPositions()), so this limit only bites when
  // shared-context links or mentions are switched on over a large view.
  var FORCE_MAX = 900;

  var LEVEL_ORDER = ["international", "regional", "national", "subnational", "local"];
  // Confidence is ordinal, not alphabetical — "high, medium, low" reads as a
  // scale, "high, low, medium" reads as a list of three unrelated words.
  var CONFIDENCE_ORDER = ["high", "medium", "low"];
  var LEVEL_COLOR = {
    international: "--lvl-international", regional: "--lvl-regional",
    national: "--lvl-national", subnational: "--lvl-subnational",
    local: "--lvl-local"
  };
  // What "connections" means, spelled out — shared between the sidebar's
  // edge-class checkboxes and the edge detail panel (tapping an edge
  // directly on the canvas).
  var CLASS_LABEL = {
    relationship: "Relationships: each has a type, a source and its evidence",
    association: "Shared context: same domain, organisation, related entity or version",
    wikilink: "Mentions: links inside an entity's own text"
  };
  // Short names for the same three classes, for chips, hints and the stats list.
  var CLASS_NAME = {
    relationship: "Relationship", association: "Shared context", wikilink: "Mention"
  };
  // Shape carries type, colour carries level — so neither is the only cue.
  var TYPE_SHAPE = {
    organisation: "round-rectangle", country: "star", region: "star",
    act: "diamond", regulation: "diamond", directive: "diamond",
    decision: "diamond", "subordinate-legislation": "diamond", agreement: "diamond",
    "soft-law": "round-diamond",
    policy: "vee", strategy: "triangle", standard: "hexagon",
    framework: "pentagon", programme: "octagon", initiative: "ellipse",
    "data-space": "barrel", platform: "rhomboid", technology: "rhomboid",
    domain: "concave-hexagon", publication: "tag"
  };

  var $ = function (id) { return document.getElementById(id); };
  var css = function (name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  };
  /** A link target from the data is used only if it is an http(s) address.
   *  The validators already require this of every source URL; checking again
   *  here means a bad value could never become a `javascript:` link. */
  function safeHref(u) {
    return /^https?:\/\//i.test(String(u || "")) ? String(u) : "";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function titly(s) {
    return String(s || "").replace(/[-_]/g, " ").replace(/\b\w/g, function (m) {
      return m.toUpperCase();
    });
  }

  /** Footer: which release this is, linked to the changelog. */
  function buildReleaseInfo() {
    var r = G.release || {};
    if (!r.data_release && !r.schema_version) return;
    var repo = G.repository || {};
    var base = repo.owner && repo.name ? "https://github.com/" + repo.owner + "/" + repo.name : null;
    var parts = [];
    if (r.data_release) parts.push("Data release " + esc(r.data_release) +
      (r.released ? " (" + esc(r.released) + ")" : ""));
    if (r.schema_version) parts.push("Schema " + esc(r.schema_version));
    // The site is rebuilt on every change, so the data is usually newer than the release (#1101).
    if (G.generated_at) parts.push("Data as of " + esc(String(G.generated_at).slice(0, 10)));
    var html = parts.join(" · ");
    if (base) html += ' · <a href="' + base + "/blob/" + esc(repo.branch || "main") +
      '/CHANGELOG.md" rel="noopener">Changelog</a> · <a href="' + base + '/releases" rel="noopener">Releases</a>';
    var el = $("release-info");
    el.innerHTML = html;
    el.hidden = false;
  }

  /** Point every node's `label` at the name for the current mode. Everything
   *  else (graph, list, search, compare, detail) reads `label`. */
  function applyNames() {
    G.nodes.forEach(function (n) {
      if (n.official === undefined) n.official = n.label;
      n.label = (nameMode === "en" && n.name_en) ? n.name_en : n.official;
    });
  }

  // ── boot ─────────────────────────────────────────────────────────────
  // The stored layout is small (about 10 KB gzipped) and is fetched beside the
  // graph, because a link that opens straight onto the force layout must not
  // start the slow live simulation just before the stored one arrives. Any
  // failure leaves it null and the page works as it did without it.
  // Used only for the graph it was built for; anything else is ignored.
  function adoptLayout(data, lay) {
    layoutCache = (lay && lay.positions && data.layout_fingerprint &&
      lay.fingerprint === data.layout_fingerprint) ? lay : null;
  }

  function fetchLayout() {
    return fetch("layout.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function fetchGraph(file) {
    return fetch(file, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(file + " — HTTP " + r.status);
      return r.json();
    });
  }

  /** graph.json with the layout that was stored for it. */
  function fetchWhole() {
    var stored = fetchLayout();
    return fetchGraph("graph.json").then(function (data) {
      return stored.then(function (lay) { adoptLayout(data, lay); return data; });
    });
  }

  function adoptGraph(data) {
    G = data;
    whole = data.part !== "opening";
    Object.keys(nodeById).forEach(function (id) { delete nodeById[id]; });
    G.nodes.forEach(function (n) { nodeById[n.id] = n; });
    applyNames();
    if (whole) wholeArrived();
  }

  function boot() {
    // A bare address shows the overview, which opening.json holds; any other address may need
    // any entity. Without a usable opening file the page starts from graph.json.
    (location.hash ? fetchWhole() : fetchGraph("opening.json").catch(fetchWhole))
      .then(function (data) {
        adoptGraph(data);
        buildChrome();
        buildReleaseInfo();
        buildStart();
        initGraph();
        $("loading").hidden = true;
        applyRoute();
        // A bare address is a first visit (or a shared link to the front
        // page): explain what is on screen. Any deep link goes straight to its
        // subject. The page stores nothing between visits, so this is
        // per-load by design.
        if (!location.hash) showStart(true, false);
        if (!whole) loadRest();
      })
      .catch(function (err) {
        $("loading").hidden = true;
        $("load-error").hidden = false;
        $("load-error-msg").textContent =
          err.message + ". If you are opening this file directly from disk, " +
          "serve the folder over HTTP instead (see docs/graph-development.md).";
      });
  }

  // ── the rest of the graph, behind the opening view ───────────────────
  // opening.json is graph.json with only the overview's entities and the typed links between
  // them (`opening_graph()` in tools/build_graph.py), so the first screen does not wait for every
  // entity. The rest follows at once. Until it is here, a choice that needs it is remembered,
  // and drawn when it arrives; nothing is ever computed from part of the graph.
  var whole = false;            // G holds every entity and link
  var wholeArrived;
  var wholeReady = new Promise(function (resolve) { wholeArrived = resolve; });
  var restLoading = false, restFailed = false;
  var restWanted = false;       // something on screen waits for the rest
  var routeWaiting = false;     // an address was opened that needs the rest

  /** Does the opening file hold everything the current state shows? */
  function openingIsEnough() {
    return overviewActive() && !openCountries.size && layoutMode === "grouped";
  }

  function loadRest() {
    if (whole || restLoading) return;
    var before = G.layout_fingerprint;
    restLoading = true;
    restFailed = false;
    showRestState();
    fetchWhole().then(adoptGraph)
      .catch(function () { restFailed = true; })
      .then(function () { restLoading = false; restSettled(before); });
  }

  function restSettled(before) {
    if (whole && routeWaiting) {
      applyRoute();
    } else if (whole) {
      if (focusId) autoDepth();
      // The overview is the same in both files, so an untouched view is left as it is, unless
      // a new version was published between the two downloads.
      if (restWanted || G.layout_fingerprint !== before) keepFocus(refresh);
      else updateDepthLabels();
    }
    if (panelId) refreshDetailWhenLoaded(panelId)();
    if (!$("suggestions").hidden) runSearch($("search").value, true);
    if (!$("path-suggestions").hidden) runPathSearch($("path-target").value, true);
    if (whole) restWanted = false;
    showRestState();
  }

  function wantRest() {
    restWanted = true;
    showRestState();
  }

  /** One line over whichever view is open: silent unless the visitor waits or the load failed. */
  function showRestState() {
    var el = $("rest-note");
    var state = whole ? "" : restFailed ? "failed" : restWanted ? "loading" : "";
    if (el.dataset.state === state) return;
    var hadFocus = el.contains(document.activeElement);
    el.dataset.state = state;
    el.innerHTML = state === "failed"
      ? "Only the overview could be loaded. Search, filters and the other views need the rest. " +
        '<button class="linklike" id="rest-retry">Try again</button>'
      : state ? "Loading the rest of the Atlas…" : "";
    if (state === "failed") {
      $("rest-retry").addEventListener("click", function () { restWanted = true; loadRest(); });
    }
    if (!hadFocus) return;
    // The button that had focus is gone: stay on the line, then go to the view.
    var to = state ? el : document.querySelector("main:not([hidden])");
    to.setAttribute("tabindex", "-1");
    to.focus({ preventScroll: true });
  }

  // ── the details, on demand (roadmap #1207) ───────────────────────────
  // Every description and date in one file: more bytes than the graph itself. Only a
  // visitor's search, List view, date filter or CSV asks for it; the detail panel and the
  // hover card read the entity's own file.
  var detailsPromise = null, detailsFailed = false;

  /** Fetches the details once. Callers share the request; the promise never rejects. After a
   *  failure the next call tries again, so only call this for something the visitor did: a call
   *  from a render function would retry for ever. */
  function loadDetails() {
    if (detailsPromise) return detailsPromise;
    var retry = detailsFailed;
    detailsFailed = false;
    detailsPromise = fetch("details.json", { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (d) {
        if (!d || !d.nodes) throw new Error("no nodes");
        return wholeReady.then(function () { return d; });
      })
      .then(function (d) {
        // Fold the fields onto the node records, for search, the List and the date filter.
        Object.keys(d.nodes).forEach(function (id) {
          if (nodeById[id]) Object.assign(nodeById[id], d.nodes[id]);
        });
        D = d;
      })
      .catch(function () { detailsFailed = true; detailsPromise = null; })
      .then(detailsSettled);
    if (retry) showDetailsState();   // "could not be loaded" becomes "loading" again
    return detailsPromise;
  }

  /** The date note and the List say whether the details are loading, here or failed. */
  function showDetailsState() {
    if (asOf) updateAsOfNote();
    if (view === "list") keepFocus(renderList);
  }

  function detailsSettled() {
    showDetailsState();
    if (D && asOf && view !== "list") keepFocus(refresh);
    // An open suggestion list gains the matches in descriptions; a closed one stays closed.
    if (!$("suggestions").hidden) runSearch($("search").value, true);
    if (!$("path-suggestions").hidden) runPathSearch($("path-target").value, true);
    if (D && panelId && ENT[panelId] && ENT[panelId].failed) refreshDetailWhenLoaded(panelId)();
  }

  /** Redraw a view without losing the reader's place: focus stays on the same entity's button
   *  or link (or goes to the view when that is gone), and the view stays scrolled where it was. */
  function keepFocus(draw) {
    var main = document.querySelector("main:not([hidden])"), top = main.scrollTop;
    var a = document.activeElement, card = cardVisible();
    function same() {
      return Array.from(document.querySelectorAll("a, button")).filter(function (e) {
        return e.className === a.className && e.dataset.goto === a.dataset.goto && e.href === a.href;
      });
    }
    var i = a ? same().indexOf(a) : -1;
    hideCardNow();   // it describes a button that is about to be replaced
    draw();
    main.scrollTop = top;
    if (!a || a.isConnected) return;
    var to = same()[i] || main;
    if (to === main) main.setAttribute("tabindex", "-1");
    to.focus({ preventScroll: true });
    if (!card) hideCardNow();   // a card dismissed with Escape stays dismissed
  }

  // ── "Start here" card ────────────────────────────────────────────────
  // What the first screen is, and five ways in. Each way in is an ordinary
  // link to a hash the app already understands, so it works in a new tab and
  // can be shared. They name the view explicitly (never the bare #ENTITY-ID
  // form), because only an explicit hash resets the filters: a visitor who has
  // filtered to one country must not meet an example through that filter.
  // The ids are checked against the graph by
  // tools/test_build_graph.py, so a renamed entity cannot leave a dead link.
  var START_EXAMPLES = [
    { title: "Follow a chain from a treaty to a regulator",
      desc: "Convention 108+ reaches the Dutch data protection authority in three steps.",
      hash: "#view=explorer&focus=INTL-CONVENTION-108-PLUS&to=NL-AP" },
    { title: "See how an EU directive reaches national law",
      desc: "The NIS2 Directive and the national laws that carry it into force.",
      hash: "#view=explorer&focus=EU-NIS2" },
    { title: "Compare countries, instrument by instrument",
      desc: "Which countries have a national law behind each EU instrument.",
      hash: "#view=compare" },
    { title: "Who sits on the European Data Protection Board?",
      desc: "The national data protection authorities around the Board.",
      hash: "#view=explorer&focus=EU-EDPB" },
    { title: "Browse one country as a table",
      desc: "Everything the Atlas holds for Germany, as a sortable list.",
      hash: "#view=list&country=DE" }
  ];

  function buildStart() {
    var s = G.stats;
    $("start-intro").textContent =
      "The Atlas maps the laws, standards, organisations and platforms that govern " +
      "data across the UN, the EU and " + s.countries + " countries: " +
      s.entities.toLocaleString() + " entities joined by " +
      s.relationships.toLocaleString() + " relationships, each with its source. " +
      "Every dot is one of them and every line a link. The first screen is an overview " +
      "(the international and regional bodies and every country); click a country to open " +
      "its entities, or use the button under the graph to show all of them. Pick a question to begin.";
    $("start-list").innerHTML = START_EXAMPLES.map(function (x) {
      return '<li><a href="' + esc(x.hash) + '">' +
        '<span class="st-title">' + esc(x.title) + "</span>" +
        '<span class="st-desc">' + esc(x.desc) + "</span></a></li>";
    }).join("");
  }

  function showStart(show, takeFocus) {
    var card = $("start");
    if (!card) return;
    card.hidden = !show;
    $("start-toggle").setAttribute("aria-expanded", String(show));
    if (show && takeFocus) card.focus();
  }

  // ── chrome: stats, filters, legend ───────────────────────────────────
  function buildChrome() {
    var s = G.stats;
    var rows = [
      ["Entities", s.entities], ["Relationships", s.relationships],
      ["Shared-context links", s.associations], ["Countries", s.countries],
      ["Regions", s.regions], ["Organisations", s.organisations],
      ["Legislation", s.legislation], ["Standards", s.standards],
      ["Frameworks", s.frameworks], ["Data spaces", s.data_spaces],
      ["Initiatives", s.initiatives], ["Domains", s.domains]
    ];
    $("stats").innerHTML = rows.filter(function (r) { return r[1] != null; })
      .map(function (r) {
        return "<dt>" + esc(r[0]) + "</dt><dd>" + Number(r[1]).toLocaleString() + "</dd>";
      }).join("");

    var when = new Date(G.generated_at);
    $("generated").textContent = "Atlas generated: " + (isNaN(when) ? G.generated_at :
      when.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) +
      " at " + when.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC");

    var repo = G.repository || {};
    if (repo.owner && repo.name) {
      var a = $("repo-link");
      a.href = "https://github.com/" + repo.owner + "/" + repo.name;
      a.textContent = repo.owner + "/" + repo.name;
      a.rel = "noopener";
    }

    // Edge classes — what "connections" means, spelled out. Shared with
    // showEdgeDetail(), which uses the same wording when a wikilink or
    // association is clicked directly on the canvas.
    $("edge-classes").innerHTML = (G.vocabularies.edge_classes || []).map(function (c) {
      var n = c === "relationship" ? G.stats.relationships
        : c === "association" ? G.stats.associations : G.stats.wikilinks;
      return check("edgeClass", c, CLASS_LABEL[c] || titly(c), n, filters.edgeClass.has(c));
    }).join("");

    // Scope edges (roadmap #461): relationships that only place an entity in a
    // country, region or the UN. Counted apart and hideable, so the other
    // relationship counts mean "these two entities are related".
    if ($("edge-scope")) {
      $("edge-scope").innerHTML = check("anchor", "hide", "Hide scope edges (to a country, region or the UN)",
        G.stats.scope_edges, filters.anchor.has("hide"));
    }

    facetInto("rel-types", "relType", G.facets.relationship_types, "reltype-count", { raw: true });
    facetInto("f-provenance", "provenance", G.facets.provenances, "prov-count", { raw: true });
    facetInto("f-confidence", "confidence", G.facets.confidences, "conf-count",
      { raw: true, order: CONFIDENCE_ORDER });
    facetInto("f-level", "level", G.facets.levels, "level-count", { levelOrder: true });
    countriesInto("f-country", G.facets.countries || [], "country-count");
    facetInto("f-region", "region", G.facets.regions, "region-count");
    facetInto("f-domain", "domain",
      (G.facets.domains || []).map(function (d) {
        return { code: d.code, count: d.count, label: d.label };
      }), "domain-count");
    facetInto("f-type", "type", G.facets.types, "type-count");
    facetInto("f-status", "status", G.facets.statuses, "status-count");

    $("legend").innerHTML =
      (G.facets.levels || []).map(function (l) {
        return '<li><span class="swatch" style="background:' + css(LEVEL_COLOR[l.code] || "--text-dim") +
          '"></span>' + esc(titly(l.code)) + " — colour</li>";
      }).join("") +
      '<li style="margin-top:.4rem"><span class="shape">◆</span>Legislation</li>' +
      '<li><span class="shape">▭</span>Organisation</li>' +
      '<li><span class="shape">⬡</span>Standard</li>' +
      '<li><span class="shape">★</span>Country / region anchor</li>' +
      '<li style="margin-top:.4rem"><span class="shape">→</span>Arrow shows relationship direction</li>';

    wireChrome();
  }

  function check(group, code, label, count, checked) {
    var id = "chk-" + group + "-" + String(code).replace(/[^a-z0-9]/gi, "_");
    var swatch = group === "level"
      ? '<span class="swatch" style="background:' + css(LEVEL_COLOR[code] || "--text-dim") + '"></span>' : "";
    return '<label class="check" for="' + id + '">' +
      '<input type="checkbox" id="' + id + '" data-group="' + group + '" value="' + esc(code) + '"' +
      (checked ? " checked" : "") + ">" + swatch +
      '<span class="cname">' + esc(label) + "</span>" +
      (count != null ? '<span class="cnum">' + count + "</span>" : "") + "</label>";
  }

  function facetInto(elId, group, facet, countElId, opts) {
    opts = opts || {};
    var items = (facet || []).slice();
    var order = opts.levelOrder ? LEVEL_ORDER : opts.order;
    if (order) {
      items.sort(function (a, b) {
        return order.indexOf(a.code) - order.indexOf(b.code);
      });
    }
    $(elId).innerHTML = items.map(function (f) {
      // Relationship types are a controlled vocabulary — show them verbatim
      // rather than prettified, so the UI names what the repository names.
      var label = f.label || (opts.raw ? f.code : titly(f.code));
      return check(group, f.code, label, f.count, false);
    }).join("") || '<p class="hint">None in this Atlas.</p>';
    if (countElId) $(countElId).textContent = "(" + items.length + ")";
  }

  // ── countries by UN M49 region (roadmap #508) ──────────────────────
  // At about 200 countries a flat list is long; the Country filter groups them
  // under the five M49 regions, each with All/None buttons, in the order below.
  // A country the M49 table does not list (Kosovo) goes in a last group.
  var UN_REGION_ORDER = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
  var UN_REGION_OTHER = "Not in the UN M49 table";
  var unRegionOf = Object.create(null);

  function regionIndex(r) {
    var i = UN_REGION_ORDER.indexOf(r);
    return i < 0 ? UN_REGION_ORDER.length : i;
  }

  function countriesInto(elId, facet, countElId) {
    var groups = Object.create(null);
    facet.forEach(function (c) {
      var r = c.un_region || UN_REGION_OTHER;
      unRegionOf[c.code] = r;
      (groups[r] = groups[r] || []).push(c);
    });
    var names = Object.keys(groups).sort(function (a, b) {
      return regionIndex(a) - regionIndex(b) || a.localeCompare(b);
    });
    $(elId).innerHTML = names.map(function (r) {
      var slug = "cg-" + r.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return '<div class="cgroup" role="group" aria-labelledby="' + slug + '-h" data-region="' + esc(r) + '">' +
        '<div class="cgroup-head"><span class="cgroup-name" id="' + slug + '-h">' + esc(r) + "</span>" +
        '<span class="cnum">' + groups[r].length + "</span>" +
        '<button class="mini" type="button" data-all="' + slug + '" aria-label="Select all countries in ' + esc(r) + '">All</button>' +
        '<button class="mini" type="button" data-none="' + slug + '" aria-label="None: clear the countries in ' + esc(r) + '">None</button></div>' +
        '<div class="checks" id="' + slug + '">' +
        groups[r].map(function (c) { return check("country", c.code, c.label, c.count, false); }).join("") +
        "</div></div>";
    }).join("") || '<p class="hint">None in this Atlas.</p>';
    if (countElId) $(countElId).textContent = "(" + facet.length + ")";
  }

  function wireChrome() {
    document.addEventListener("change", function (ev) {
      var el = ev.target;
      if (el.tagName !== "INPUT" || !el.dataset.group) return;
      var set = filters[el.dataset.group];
      if (el.checked) set.add(el.value); else set.delete(el.value);
      syncUrl();
      refresh();
    });

    document.addEventListener("click", function (ev) {
      var b = ev.target.closest("button");
      if (!b) return;
      if (b.dataset.all || b.dataset.none) {
        var on = !!b.dataset.all;
        $(b.dataset.all || b.dataset.none).querySelectorAll("input").forEach(function (i) {
          i.checked = on;
          var set = filters[i.dataset.group];
          if (on) set.add(i.value); else set.delete(i.value);
        });
        syncUrl();
        refresh();
      }
    });

    // Find a country: narrows the Country list by name as the visitor types.
    // A ticked country stays in view so a selection can never be hidden.
    var find = $("country-find");
    if (find) {
      var fold = function (t) {
        return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      };
      find.addEventListener("input", function () {
        var q = fold(find.value).trim(), shown = 0;
        $("f-country").querySelectorAll(".check").forEach(function (row) {
          var on = row.querySelector("input").checked;
          var hit = !q || on || fold(row.querySelector(".cname").textContent).indexOf(q) !== -1;
          row.hidden = !hit;
          if (hit) shown++;
        });
        $("f-country").querySelectorAll(".cgroup").forEach(function (g) {
          g.hidden = !g.querySelector(".check:not([hidden])");
        });
        $("country-find-none").hidden = shown > 0;
      });
    }

    $("reset-filters").addEventListener("click", resetFilters);
    $("empty-reset").addEventListener("click", resetFilters);

    $("view-atlas").addEventListener("click", function () { setView("atlas"); syncUrl(); });
    $("view-explorer").addEventListener("click", function () { setView("explorer"); syncUrl(); });
    $("view-compare").addEventListener("click", function () { setView("compare"); syncUrl(); });
    $("view-list").addEventListener("click", function () { setView("list"); syncUrl(); });
    $("asof").addEventListener("change", function (e) {
      setAsOf(/^\d{4}-\d{2}-\d{2}$/.test(e.target.value) ? e.target.value : null);
      syncUrl();
      refresh();
    });
    $("asof-clear").addEventListener("click", function () {
      setAsOf(null);
      syncUrl();
      refresh();
      $("asof").focus();
    });
    $("view-profiles").addEventListener("click", function () { setView("profiles"); syncUrl(); });
    $("profile-add").addEventListener("change", function (e) {
      var cc = e.target.value;
      e.target.value = "";
      if (cc && nodeById[cc] && profileCountries.indexOf(cc) < 0 && profileCountries.length < PROFILE_MAX) {
        profileCountries.push(cc);
        syncUrl();
        renderProfiles();
      }
    });

    $("depth").addEventListener("change", function (e) {
      depth = Math.min(MAX_DEPTH, Math.max(1, parseInt(e.target.value, 10) || 2));
      depthUser = depth;
      updateDepthLabels();
      syncUrl();
      if (view === "explorer") refresh();
    });

    $("compare-empty").addEventListener("change", function (e) {
      compareShowEmpty = e.target.checked;
      syncUrl();
      if (view === "compare") renderCompare();
    });

    $("compare-byregion").addEventListener("change", function (e) {
      compareByRegion = e.target.checked;
      syncUrl();
      if (view === "compare") renderCompare();
    });

    $("names-mode").addEventListener("change", function (e) {
      nameMode = e.target.value === "official" ? "official" : "en";
      applyNames();
      syncUrl();
      $("path-target").value = pathTargetId ? nodeById[pathTargetId].label : "";
      refresh();
      if (focusId && !$("detail").hidden) showDetail(focusId);
    });

    $("layout-mode").addEventListener("change", function (e) {
      layoutMode = LAYOUT_MODES.indexOf(e.target.value) >= 0 ? e.target.value : "grouped";
      syncUrl();
      if (view === "atlas") refresh();
      else updateLayoutHint(cy ? cy.nodes().length : 0);
    });

    $("zoom-in").addEventListener("click", function () { cy.zoom({ level: cy.zoom() * 1.35, renderedPosition: centre() }); });
    $("zoom-out").addEventListener("click", function () { cy.zoom({ level: cy.zoom() / 1.35, renderedPosition: centre() }); });
    $("fit").addEventListener("click", function () { cy.fit(undefined, 40); });
    $("relayout").addEventListener("click", function () { runLayout(true); });
    $("copy-link").addEventListener("click", copyLink);
    // The footer is folded on a phone and open elsewhere (roadmap #1099); a visitor's own
    // toggle is kept until the width crosses the breakpoint again.
    var footerMore = $("footer-more");
    if (footerMore && window.matchMedia) {
      var narrow = window.matchMedia("(max-width: 860px)");
      var syncFooter = function () { footerMore.open = !narrow.matches; };
      syncFooter();
      if (narrow.addEventListener) narrow.addEventListener("change", syncFooter);
    }
    $("list-csv").addEventListener("click", downloadListCsv);

    wireCardButtons();
    $("detail-close").addEventListener("click", function () {
      closeDetail(this.matches(":focus-visible"));
    });
    $("detail-expand").addEventListener("click", function () {
      setDetailExpanded(!$("detail").classList.contains("is-expanded"));
    });
    $("filters-toggle").addEventListener("click", function () {
      var open = $("sidebar").classList.toggle("is-open");
      this.setAttribute("aria-expanded", String(open));
      // An opened drawer takes focus, so the next Tab is inside it.
      if (open) {
        var first = Array.prototype.find.call(
          $("sidebar").querySelectorAll("button, input, select, summary, a[href]"),
          function (el) { return el.offsetParent !== null && !el.disabled; });
        if (first) first.focus();
      }
    });

    wireSearch();
    wirePathFinder();

    document.querySelectorAll(".sortbtn").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.sort;
        listSort.dir = listSort.key === k ? -listSort.dir : 1;
        listSort.key = k;
        renderList();
      });
    });

    $("start-toggle").addEventListener("click", function () {
      var open = $("start").hidden;
      if (open && view !== "atlas" && view !== "explorer") { setView("atlas"); syncUrl(); }
      showStart(open, open);
    });
    $("start-close").addEventListener("click", function () { showStart(false); $("start-toggle").focus(); });
    // Following an example hides the card; the hashchange does the navigation.
    $("start-list").addEventListener("click", function (ev) {
      if (ev.target.closest("a")) showStart(false);
    });

    // "Skip to content" has to land on the main content of the view that is on
    // screen, not on the wrapper that also holds the 157 filter controls: the
    // three <main> regions take turns being hidden, and a <main> is not focusable
    // until it has a tabindex. Without the script the link falls back to #main.
    document.querySelector(".skip-link").addEventListener("click", function (ev) {
      var target = document.querySelector("main:not([hidden])");
      if (!target) return;
      ev.preventDefault();
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus();
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        if (cardVisible()) { hideCardNow(); return; }
        if ($("suggestions").hidden === false) { hideSuggestions(); return; }
        if (!$("start").hidden) { showStart(false); return; }
        // The filter drawer at narrow widths: close it and hand focus back to
        // the button that opened it.
        if ($("sidebar").classList.contains("is-open") && $("filters-toggle").offsetParent !== null) {
          $("sidebar").classList.remove("is-open");
          $("filters-toggle").setAttribute("aria-expanded", "false");
          $("filters-toggle").focus();
          return;
        }
        if (!$("detail").hidden) closeDetail(true);
      }
      if (ev.key === "/" && document.activeElement !== $("search")) {
        ev.preventDefault(); $("search").focus();
      }
    });

    window.addEventListener("hashchange", applyRoute);
  }

  function centre() {
    var c = $("cy").getBoundingClientRect();
    return { x: c.width / 2, y: c.height / 2 };
  }

  function resetFilters() {
    Object.keys(filters).forEach(function (k) {
      if (k !== "edgeClass") filters[k].clear();
    });
    document.querySelectorAll('input[data-group]').forEach(function (i) {
      i.checked = i.dataset.group === "edgeClass" ? filters.edgeClass.has(i.value) : false;
    });
    setAsOf(null);
    syncUrl();
    refresh();
  }

  // ── graph ────────────────────────────────────────────────────────────
  function initGraph() {
    cy = cytoscape({
      container: $("cy"),
      elements: [],
      maxZoom: 3,
      minZoom: 0.04,
      textureOnViewport: true,
      hideEdgesOnViewport: true,
      motionBlur: false,
      pixelRatio: 1,
      style: [
        {
          selector: "node",
          style: {
            "background-color": function (n) { return css(LEVEL_COLOR[n.data("level")] || "--text-dim"); },
            "shape": function (n) { return TYPE_SHAPE[n.data("type")] || "ellipse"; },
            "width": function (n) { return 16 + Math.min(26, (n.data("rel_degree") || 0) * 2.2); },
            "height": function (n) { return 16 + Math.min(26, (n.data("rel_degree") || 0) * 2.2); },
            "label": "data(label)",
            "font-size": 9,
            "color": function () { return css("--text"); },
            "text-outline-color": function () { return css("--bg"); },
            "text-outline-width": 2.2,
            "text-valign": "bottom",
            "text-margin-y": 3,
            "text-wrap": "ellipsis",
            "text-max-width": 110,
            // Labels fade out when they would render too small to read, and
            // come back as the user zooms in. This is what keeps a dense
            // default view legible instead of a wall of overlapping text.
            "min-zoomed-font-size": 8,
            "border-width": 0
          }
        },
        { selector: "node.hide-label", style: { "label": "" } },
        {
          selector: "node:selected",
          style: {
            "border-width": 3,
            "border-color": function () { return css("--focus"); },
            "label": "data(label)", "font-size": 11, "z-index": 99
          }
        },
        { selector: "node.focus", style: { "border-width": 4, "border-color": function () { return css("--accent"); }, "z-index": 98 } },
        { selector: "node.dim", style: { "opacity": 0.12, "label": "" } },
        {
          selector: "edge",
          style: {
            "width": 1.1,
            "line-color": function () { return css("--border-strong"); },
            "target-arrow-color": function () { return css("--border-strong"); },
            "target-arrow-shape": "triangle",
            "arrow-scale": 0.75,
            "curve-style": "straight",
            "opacity": 0.55
          }
        },
        {
          selector: 'edge[cls = "relationship"]',
          style: { "width": 1.6, "opacity": 0.8, "line-color": function () { return css("--accent"); }, "target-arrow-color": function () { return css("--accent"); } }
        },
        { selector: 'edge[cls = "association"]', style: { "line-style": "dashed", "target-arrow-shape": "none" } },
        { selector: 'edge[cls = "wikilink"]', style: { "line-style": "dotted", "target-arrow-shape": "none", "opacity": 0.3 } },
        // Shared-context and mention lines are faint on purpose when drawn with the typed
        // relationships. Shown on their own they are the content, so they get at least 3:1
        // against the page (WCAG 1.4.11; owner decision 2026-12-04, roadmap #497).
        { selector: "edge.solo", style: { "opacity": 0.9, "line-color": function () { return css("--text-dim"); }, "target-arrow-color": function () { return css("--text-dim"); } } },
        { selector: 'edge[provenance = "interpretation"]', style: { "line-style": "dashed", "line-color": function () { return css("--focus"); }, "target-arrow-color": function () { return css("--focus"); } } },
        { selector: "edge.dim", style: { "opacity": 0.04 } },
        {
          selector: "edge.hl",
          style: {
            "width": 2.6, "opacity": 1, "z-index": 90,
            "line-color": function () { return css("--focus"); },
            "target-arrow-color": function () { return css("--focus"); },
            "label": "data(type)", "font-size": 8,
            "color": function () { return css("--text-dim"); },
            "text-outline-color": function () { return css("--bg"); },
            "text-outline-width": 2, "text-rotation": "autorotate"
          }
        },
        // Path highlighting — a distinct colour from --accent (selection)
        // and --focus (single-node highlight, keyboard focus), since a path
        // spans several nodes and edges and would be lost against either.
        // Placed after .hl/.dim/.focus so a node or edge that is part of
        // both a path and the ordinary click-highlight still reads as path.
        {
          selector: "node.path-node",
          style: {
            "border-width": 4, "border-style": "dashed", "opacity": 1,
            "border-color": function () { return css("--path"); }, "z-index": 97
          }
        },
        {
          selector: "edge.path-edge",
          style: {
            "width": 3.4, "opacity": 1, "z-index": 96, "curve-style": "straight",
            "line-color": function () { return css("--path"); },
            "target-arrow-color": function () { return css("--path"); }
          }
        }
      ]
    });

    // Labels are governed by min-zoomed-font-size, so tell the user why the
    // graph is unlabelled rather than leaving them to guess.
    var zoomHintTimer = null;
    cy.on("zoom", function () {
      clearTimeout(zoomHintTimer);
      zoomHintTimer = setTimeout(updateStatus, 120);
    });

    cy.on("tap", "node", function (ev) {
      var id = ev.target.id();
      if (isOverviewCountry(id)) toggleCountry(id);
      selectEntity(id, true);
    });
    cy.on("tap", "edge", function (ev) { showEdgeDetail(ev.target); });
    cy.on("tap", function (ev) { if (ev.target === cy) closeDetail(); });
    // Edges carry real data (type, provenance, confidence, evidence) but
    // look like plain lines — a pointer cursor is the only hint that they
    // are tappable at all.
    // The hover card (roadmap #640): a node under a resting pointer. Not on touch
    // screens, where a tap already opens the detail panel and has no "resting".
    // Found by the pointer's own position, not by Cytoscape's mouseover: on a hub the
    // lines drawn over a node take the pointer's hit-test, so the node never "hears" it.
    var hoverFrame = 0, hoverNode = null, lastPointer = { x: 0, y: 0 }, mutedAt = null;
    $("cy").addEventListener("mousemove", function (ev) {
      lastPointer = { x: ev.clientX, y: ev.clientY };
      // After a click the browser repeats a mousemove at the same spot when the layout
      // changes under a resting pointer; that is not a new reason to show a card.
      if (mutedAt) {
        if (Math.abs(ev.clientX - mutedAt.x) + Math.abs(ev.clientY - mutedAt.y) < 6) return;
        mutedAt = null;
      }
      if (hoverFrame || ev.buttons || !canHover()) return;
      var x = ev.clientX, y = ev.clientY;
      hoverFrame = requestAnimationFrame(function () {
        hoverFrame = 0;
        var c = $("cy").getBoundingClientRect(), best = null, bestD = Infinity;
        cy.nodes().forEach(function (n) {
          var p = n.renderedPosition(), r = Math.max(n.renderedWidth(), n.renderedHeight()) / 2 + 3;
          var d = Math.hypot(p.x - (x - c.left), p.y - (y - c.top));
          if (d <= r && d < bestD) { best = n; bestD = d; }
        });
        var id = best ? best.id() : null;
        if (id === (hoverNode && hoverNode.id())) return;
        hoverNode = best;
        if (best) scheduleCard(id, function () { return nodeRect(best); });
        else scheduleHideCard();
      });
    });
    $("cy").addEventListener("mouseleave", function () { hoverNode = null; scheduleHideCard(); });
    cy.on("tapstart", function () {
      mutedAt = { x: lastPointer.x, y: lastPointer.y };
      if (hoverFrame) { cancelAnimationFrame(hoverFrame); hoverFrame = 0; }
    });
    cy.on("tapstart drag zoom pan", function () { hoverNode = null; hideCardNow(); });
    cy.on("mouseover", "edge", function () { $("cy").style.cursor = "pointer"; });
    cy.on("mouseout", "edge", function () { $("cy").style.cursor = ""; });

    // Keyboard: arrow keys cycle the currently visible nodes in the same
    // alphabetical order the List view sorts by default, so the order is
    // predictable rather than an accident of layout position. Enter opens
    // the node under keyboard focus; the List view and search remain the
    // faster route for bulk scanning, but the canvas itself is no longer a
    // keyboard dead end.
    $("cy").addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && focusId) {
        if (isOverviewCountry(focusId)) { toggleCountry(focusId); syncUrl(); refresh(); highlight(focusId); }
        forgetFailed(focusId);
        showDetail(focusId);
        return;
      }
      var dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
      if (dir) { ev.preventDefault(); moveKbFocus(dir); }
    });
  }

  // ── hover card (roadmap #640) ────────────────────────────────────────
  // One element, shared by the graph, the List view and the Compare matrix: the
  // entity's core information where the pointer rests or keyboard focus sits, so
  // a visitor can tell what a dot or a row is without opening the detail panel.
  // WCAG 2.2 1.4.13: Escape dismisses it, the pointer may move onto it, and it
  // stays until the pointer leaves, focus moves or it is dismissed.
  var CARD_DELAY = 350, CARD_LEAVE = 250;
  var cardEl = null, cardBody = null, cardShowTimer = null, cardHideTimer = null;
  // Keyboard focus waits this long before it fetches a description, so that holding an arrow
  // key does not fetch a file per step. (A pointer has already rested for CARD_DELAY.)
  var CARD_KEY_FETCH = 150;
  var cardId = null, cardRect = null, cardFetchTimer = null;

  /** Graph moves are instant when the system asks for reduced motion (WCAG 2.3.3). */
  function moveMs(ms) {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms;
  }

  function canHover() {
    return !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }

  /** The first sentence of a description, cut short if it is very long. */
  function firstSentence(t) {
    t = String(t || "").replace(/\s+/g, " ").trim();
    var m = t.match(/^(.+?[.!?])\s+(?=[A-Z])/);
    var out = m ? m[1] : t;
    return out.length > 240 ? out.slice(0, 237).replace(/\s+\S*$/, "") + "…" : out;
  }

  function cardHtml(n) {
    var d = detailsOf(n.id) || {};
    var h = ['<div class="hc-title">' + esc(n.label) + "</div>"];
    if (n.name_en && n.official && n.name_en !== n.official) {
      h.push('<div class="hc-sub">' + (n.label === n.name_en
        ? esc(n.official) : "In English: " + esc(n.name_en)) + "</div>");
    }
    var chips = [];
    if (n.level) chips.push('<span class="chip lvl" style="background:' +
      css(LEVEL_COLOR[n.level] || "--text-dim") + '">' + esc(titly(n.level)) + "</span>");
    if (n.type) chips.push('<span class="chip strong">' + esc(titly(n.type)) + "</span>");
    if (n.status) chips.push('<span class="chip">' + esc(titly(n.status)) + "</span>");
    if (n.country) chips.push('<span class="chip">' + esc(countryLabel(n.country)) + "</span>");
    else if (n.region) chips.push('<span class="chip">' + esc(n.region) + "</span>");
    h.push('<div class="chips">' + chips.join("") + "</div>");
    // From the entity's own file, which showCardNow() fetches: a card can open without it.
    if (d.description) h.push('<p class="hc-desc">' + esc(firstSentence(d.description)) + "</p>");
    var rels = n.rel_degree || 0;
    h.push('<div class="hc-meta">' + rels.toLocaleString() + " typed " +
      (rels === 1 ? "relationship" : "relationships") + " · " + esc(n.id) + "</div>");
    return h.join("");
  }

  function nodeRect(node) {
    var bb = node.renderedBoundingBox({ includeLabels: false, includeOverlays: false, includeEdges: false }),
      c = $("cy").getBoundingClientRect();
    return { left: c.left + bb.x1, right: c.left + bb.x2, top: c.top + bb.y1, bottom: c.top + bb.y2 };
  }

  function cardElement() {
    if (cardEl) return cardEl;
    // The outer element is a named region, so the card is never page content outside a
    // landmark (axe "region"); the inner one is the tooltip itself.
    cardEl = document.createElement("div");
    cardEl.className = "hovercard";
    cardEl.setAttribute("role", "region");
    cardEl.setAttribute("aria-label", "Entity summary");
    cardEl.hidden = true;
    cardBody = document.createElement("div");
    cardBody.id = "hovercard";
    cardBody.setAttribute("role", "tooltip");
    cardEl.appendChild(cardBody);
    cardEl.addEventListener("mouseenter", function () { clearTimeout(cardHideTimer); });
    cardEl.addEventListener("mouseleave", scheduleHideCard);
    document.body.appendChild(cardEl);
    return cardEl;
  }

  function showCardNow(id, rect, byKeyboard) {
    if (!nodeById[id] || !rect) return;
    clearCardTimers();
    cardElement().hidden = false;
    cardId = id; cardRect = rect;
    drawCard();
    if (detailsOf(id)) return;
    cardFetchTimer = setTimeout(function () {
      forgetFailed(id);
      // Only the text: going through showCardNow() would cancel a pending hide.
      entityDoc(id, function () { if (cardVisible() && cardId === id) drawCard(); });
    }, byKeyboard ? CARD_KEY_FETCH : 0);
  }

  function drawCard() {
    var el = cardEl, rect = cardRect;
    cardBody.innerHTML = cardHtml(nodeById[cardId]);
    // Beside the thing it describes, flipped or clamped to stay on screen.
    var w = el.offsetWidth, h = el.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    var x = rect.right + 8;
    if (x + w > vw - 8) x = Math.max(8, rect.left - 8 - w);
    var y = Math.min(Math.max(8, rect.top), Math.max(8, vh - h - 8));
    el.style.left = Math.round(x) + "px";
    el.style.top = Math.round(y) + "px";
  }

  function clearCardTimers() {
    clearTimeout(cardShowTimer); clearTimeout(cardHideTimer); clearTimeout(cardFetchTimer);
  }
  function scheduleCard(id, rectFn) {
    clearCardTimers();
    cardShowTimer = setTimeout(function () { showCardNow(id, rectFn()); }, CARD_DELAY);
  }
  function scheduleHideCard() {
    clearTimeout(cardShowTimer); clearTimeout(cardHideTimer);
    cardHideTimer = setTimeout(hideCardNow, CARD_LEAVE);
  }
  function hideCardNow() {
    clearCardTimers();
    if (cardEl) cardEl.hidden = true;
  }
  function cardVisible() { return !!(cardEl && !cardEl.hidden); }

  /** The List view's and Compare matrix's entity buttons: pointer rest and keyboard focus. */
  function wireCardButtons() {
    var SEL = ".namebtn[data-goto]";
    function button(ev) { return ev.target && ev.target.closest ? ev.target.closest(SEL) : null; }
    document.addEventListener("mouseover", function (ev) {
      var b = button(ev);
      if (b && canHover()) scheduleCard(b.dataset.goto, function () { return b.getBoundingClientRect(); });
    });
    document.addEventListener("mouseout", function (ev) { if (button(ev)) scheduleHideCard(); });
    document.addEventListener("focusin", function (ev) {
      var b = button(ev);
      if (b && b.matches(":focus-visible")) showCardNow(b.dataset.goto, b.getBoundingClientRect(), true);
    });
    document.addEventListener("focusout", function (ev) { if (button(ev)) hideCardNow(); });
    document.addEventListener("click", function (ev) { if (button(ev)) hideCardNow(); });
    window.addEventListener("scroll", hideCardNow, true);
  }

  // ── keyboard traversal of the canvas ─────────────────────────────────
  var kbOrder = [];
  // True only while the current focus was reached by arrow keys, so
  // updateStatus() can append the note — including on the debounced
  // recompute after cy's own 'zoom' event, which would otherwise land after
  // moveKbFocus's one-off status update and silently erase it. Cleared by
  // selectEntity() the moment a click, search pick or deep link moves focus
  // some other way.
  var kbActive = false;

  /** Rebuilt whenever the visible node set changes (refresh()) so arrow
   *  keys always cycle exactly what filters currently show. */
  function updateKbOrder() {
    kbOrder = cy ? cy.nodes().map(function (n) { return n.id(); }).sort(function (a, b) {
      var la = (nodeById[a] || {}).label || a, lb = (nodeById[b] || {}).label || b;
      return la.localeCompare(lb);
    }) : [];
  }

  function moveKbFocus(delta) {
    if (!kbOrder.length) return;
    var i = focusId ? kbOrder.indexOf(focusId) : -1;
    i = i < 0 ? (delta > 0 ? 0 : kbOrder.length - 1) : (i + delta + kbOrder.length) % kbOrder.length;
    var id = kbOrder[i];
    focusId = id;
    kbActive = true;
    syncUrl();
    highlight(id);
    var node = cy.getElementById(id);
    hideCardNow();
    if (node.length) {
      cy.animate({ center: { eles: node }, zoom: Math.max(cy.zoom(), 0.9) }, {
        duration: moveMs(150),
        // Keyboard focus gets the card too, once the node has settled in view.
        complete: function () { if (focusId === id && kbActive) showCardNow(id, nodeRect(node), true); }
      });
    }
    // Reuses the status line rather than adding a second live region — it is
    // already aria-live="polite" and already describes the current view.
    updateStatus();
  }

  // ── the overview ─────────────────────────────────────────────────────
  // The first screen draws the international and regional bodies and every
  // country, not every entity: the cost of the graph is what is drawn, and a
  // visitor who wants one country's instruments filters to it, which narrows
  // from the whole Atlas as always. The overview is not a filter the visitor
  // has set: it is what an *untouched* Atlas view shows, so it ends by itself
  // the moment anything is chosen (a filter, an entity, a path) and comes back
  // when they are cleared. "Show all" is the one thing that is remembered, and
  // it is in the address (all=1) so a shared link shows what its sender saw.
  function inOverview(n) {
    return n.level === "international" || n.level === "regional" ||
      n.type === "country" || n.type === "region" ||
      !!(n.country && openCountries.has(n.country));
  }

  /** Open or close a country in the overview (roadmap #508, decided 2026-12-02):
   *  its own entities are drawn in place, at their stored positions, and the
   *  rest of the overview stays as it was. */
  function toggleCountry(code) {
    if (openCountries.has(code)) openCountries.delete(code); else openCountries.add(code);
  }

  function isOverviewCountry(id) {
    var n = nodeById[id];
    return !!(n && n.type === "country" && overviewActive());
  }

  function filtersUntouched() {
    var clean = true;
    Object.keys(filters).forEach(function (k) {
      if (k === "edgeClass") {
        if (!(filters.edgeClass.size === 1 && filters.edgeClass.has("relationship"))) clean = false;
      } else if (filters[k].size) clean = false;
    });
    return clean;
  }

  function overviewActive() {
    // An entity the overview itself draws (a country, a body, an opened
    // country's entity) keeps the overview; any other choice ends it.
    return view === "atlas" && !showAll && !pathTargetId && filtersUntouched() &&
      (!focusId || !!(nodeById[focusId] && inOverview(nodeById[focusId])));
  }

  function setShowAll(v) {
    showAll = v;
    syncUrl();
    refresh();
  }

  // `ignoreCountry` exists for the comparison matrix, where country selects
  // the columns. Rows there are supra-national instruments with `country:
  // null`, so applying the country filter to them would empty the table.
  /** Sets the date filter and the controls that show it. */
  function setAsOf(v) {
    asOf = v;
    var input = $("asof");
    if (input && input.value !== (v || "")) input.value = v || "";
    if ($("asof-clear")) $("asof-clear").hidden = !v;
    // A date that came from a link must be visible, not folded away.
    if (v && $("asof-group")) $("asof-group").open = true;
    if (v) loadDetails();
    updateAsOfNote();
  }

  /** States how many records the date filter keeps only because they carry
   *  no start date, so an undated record is never silently treated as dated. */
  function updateAsOfNote() {
    var note = $("asof-note"), count = $("asof-count");
    if (!note) return;
    if (!asOf) {
      if (count) count.textContent = "";
      note.textContent = "Uses each record\u2019s start and end dates and each link\u2019s validity. " +
        "Records with no start date stay visible, and are counted here.";
      return;
    }
    if (count) count.textContent = "(" + asOf + ")";
    if (!D) {
      note.textContent = detailsFailed
        ? "The dates could not be loaded, so the date is not applied. Set the date again to retry."
        : "Loading the dates\u2026";
      return;
    }
    var kept = 0, undated = 0, hidden = 0;
    G.nodes.forEach(function (n) {
      if (ASOF_ALWAYS[n.type]) return;
      if (inForceOn(n)) { kept++; if (!n.start_date) undated++; } else hidden++;
    });
    note.textContent = "On " + asOf + ": " + kept.toLocaleString() + " records shown, " +
      hidden.toLocaleString() + " hidden. " + undated.toLocaleString() +
      " of those shown have no start date in the Atlas, so whether they were in force then is not known.";
  }

  /** In force on asOf (#1105). Dates are ISO strings, so they compare as
   *  text. Until details.json is loaded no node has dates: everything passes,
   *  and detailsSettled() redraws the view. An end date is the last day in
   *  force, so a record that ended on the chosen day is still shown. */
  function inForceOn(n) {
    if (!asOf || ASOF_ALWAYS[n.type]) return true;
    if (n.start_date) {
      if (n.start_date > asOf) return false;
    } else if (D && ASOF_NOT_YET[n.status]) {
      return false;
    }
    if (n.end_date && n.end_date < asOf) return false;
    return true;
  }

  function edgeInForceOn(e) {
    if (!asOf || !D || !D.edges || e.class !== "relationship") return true;
    var d = D.edges[e.source + "|" + e.target + "|" + e.type];
    if (!d) return true;
    if (d.valid_from && d.valid_from > asOf) return false;
    if (d.valid_until && d.valid_until < asOf) return false;
    return true;
  }

  function passesNodeFilters(n, ignoreCountry) {
    if (!inForceOn(n)) return false;
    if (filters.level.size && !filters.level.has(n.level)) return false;
    if (filters.type.size && !filters.type.has(n.type)) return false;
    if (filters.status.size && !filters.status.has(n.status)) return false;
    if (!ignoreCountry &&
        filters.country.size && !(n.country && filters.country.has(n.country))) return false;
    if (filters.region.size && !(n.region && filters.region.has(n.region))) return false;
    // A domain matches an entity tagged with it — and the domain entity
    // itself, which carries no `domains` of its own but is the hub every
    // tagged entity points at. Excluding it would filter the graph down to
    // a set of nodes with their shared centre missing.
    if (filters.domain.size && !filters.domain.has(n.id) &&
        !(n.domains || []).some(function (d) { return filters.domain.has(d); })) return false;
    return true;
  }

  function passesEdgeFilters(e) {
    if (!filters.edgeClass.has(e.class)) return false;
    if (!edgeInForceOn(e)) return false;
    if (e.class !== "relationship") return true;
    if (e.anchor && filters.anchor.has("hide")) return false;
    // Provenance and confidence exist only on relationship edges, so they
    // narrow that class alone — an association is neither a fact nor an
    // interpretation and is not silently dropped by these filters.
    if (filters.relType.size && !filters.relType.has(e.type)) return false;
    if (filters.provenance.size && !filters.provenance.has(e.provenance)) return false;
    if (filters.confidence.size && !filters.confidence.has(e.confidence)) return false;
    return true;
  }

  /** Breadth-first neighbourhood over a filtered edge set (brief §11/§12).
   *  Returns { id: hopDistance }, focus included at 0. */
  function neighbourhood(edges, startId, maxDepth) {
    var adj = Object.create(null);
    edges.forEach(function (e) {
      (adj[e.source] || (adj[e.source] = [])).push(e.target);
      (adj[e.target] || (adj[e.target] = [])).push(e.source);
    });
    var seen = Object.create(null); seen[startId] = 0;
    var frontier = [startId];
    for (var d = 0; d < maxDepth; d++) {
      var next = [];
      frontier.forEach(function (id) {
        (adj[id] || []).forEach(function (nb) {
          if (!(nb in seen)) { seen[nb] = d + 1; next.push(nb); }
        });
      });
      frontier = next;
      if (!frontier.length) break;
    }
    return seen;
  }

  /** Shortest path between two nodes over the same filtered edge set the
   *  neighbourhood uses — deliberately not bounded by the Explorer's depth
   *  slider, since the whole point is to answer "how does A connect to B"
   *  even when that chain is longer than the depth shown by default.
   *  Returns { nodes: [id...], edges: [edgeObj...] } (edges in their
   *  original recorded direction, not necessarily the direction walked),
   *  or null if the two are not connected under the current filters. */
  function shortestPath(edges, startId, endId) {
    if (startId === endId) return { nodes: [startId], edges: [] };
    var adj = Object.create(null);
    edges.forEach(function (e) {
      (adj[e.source] || (adj[e.source] = [])).push({ to: e.target, edge: e });
      (adj[e.target] || (adj[e.target] = [])).push({ to: e.source, edge: e });
    });
    var cameFrom = Object.create(null);
    var seen = Object.create(null); seen[startId] = true;
    var queue = [startId];
    for (var i = 0; i < queue.length; i++) {
      var cur = queue[i];
      if (cur === endId) break;
      (adj[cur] || []).forEach(function (nb) {
        if (!seen[nb.to]) {
          seen[nb.to] = true;
          cameFrom[nb.to] = { from: cur, edge: nb.edge };
          queue.push(nb.to);
        }
      });
    }
    if (!seen[endId]) return null;
    var nodes = [endId], pathEdges = [], cur = endId;
    while (cur !== startId) {
      var step = cameFrom[cur];
      pathEdges.unshift(step.edge);
      nodes.unshift(step.from);
      cur = step.from;
    }
    return { nodes: nodes, edges: pathEdges };
  }

  /** How many entities each depth would show, for the current focus and
   *  filters — cumulative, so index 2 is "everything within 2 hops".
   *
   *  This graph is hub-heavy: almost every entity touches its country anchor,
   *  EU, UN or a domain node, so a neighbourhood can go from a dozen entities
   *  to most of the Atlas in one extra hop. With wikilinks on, the median
   *  entity reaches 66% of the graph at 2 hops and 94% at 3. Depth is
   *  therefore not a dial a reader can predict, which is why the control
   *  states the answer instead of making them guess and re-render. */
  function depthCounts() {
    if (!whole) return null;
    var okNodes = Object.create(null);
    G.nodes.forEach(function (n) { if (passesNodeFilters(n)) okNodes[n.id] = n; });
    if (!focusId || !okNodes[focusId]) return null;
    var edges = G.edges.filter(function (e) {
      return passesEdgeFilters(e) && okNodes[e.source] && okNodes[e.target];
    });
    var seen = neighbourhood(edges, focusId, MAX_DEPTH);
    var counts = [];
    for (var d = 0; d <= MAX_DEPTH; d++) counts[d] = 0;
    Object.keys(seen).forEach(function (id) {
      for (var d = seen[id]; d <= MAX_DEPTH; d++) counts[d]++;
    });
    return counts;
  }

  /** Pick a depth when the visitor has not chosen one: the widest of 1 to 3
   *  hops that still shows at most AUTO_DEPTH_MAX entities, and 1 hop when even
   *  that is more. Past 3 hops this graph is the whole Atlas (see the note on
   *  depthCounts), so an automatic choice never goes there. */
  function autoDepth() {
    if (depthUser !== null) return;
    var counts = depthCounts();
    if (!counts) return;
    var chosen = 1;
    for (var d = 2; d <= 3; d++) {
      if (counts[d] <= AUTO_DEPTH_MAX) chosen = d; else break;
    }
    depth = chosen;
    if ($("depth")) $("depth").value = String(depth);
  }

  /** Write those counts into the depth control's own option labels.
   *
   *  Deliberately on the options rather than in the status line: the status
   *  line reports what you already chose, and the useful moment is before the
   *  click. A depth that would show the whole Atlas is worth knowing about
   *  while it is still an option. */
  function updateDepthLabels() {
    var sel = $("depth");
    if (!sel) return;
    var counts = depthCounts();
    var total = G.stats.entities;
    Array.prototype.forEach.call(sel.options, function (opt) {
      var d = parseInt(opt.value, 10);
      var base = DEPTH_LABEL[d] || (d + " hops");
      if (!counts) { opt.textContent = base; opt.title = ""; return; }
      var n = counts[d];
      opt.textContent = base + " — " + n.toLocaleString() +
        (n === 1 ? " entity" : " entities");
      opt.title = n === total
        ? "the whole Atlas"
        : Math.round((n / total) * 100) + "% of the Atlas";
    });
    var hint = $("depth-note");
    if (hint) {
      if (!counts) {
        hint.textContent = "";
      } else if (counts[depth] === total) {
        hint.textContent = "At this depth the neighbourhood is the whole Atlas.";
      } else if (counts[depth] > total / 2) {
        hint.textContent = "More than half the Atlas — hub nodes connect almost everything.";
      } else if (depthUser === null) {
        hint.textContent = "Depth chosen for you: the widest that keeps the view to about " +
          AUTO_DEPTH_MAX + " entities. Change it above to see more.";
      } else {
        hint.textContent = "";
      }
    }
  }

  /** Nodes+edges for the current view, filters and focus. */
  function currentElements() {
    var hops = null;
    lastPath = null;
    var okNodes = Object.create(null);
    var overview = overviewActive();
    G.nodes.forEach(function (n) {
      if (passesNodeFilters(n) && (!overview || inOverview(n))) okNodes[n.id] = n;
    });

    var edges = G.edges.filter(function (e) {
      return passesEdgeFilters(e) && okNodes[e.source] && okNodes[e.target];
    });

    var keep = okNodes;
    if (view === "explorer" && focusId && okNodes[focusId]) {
      var seen = neighbourhood(edges, focusId, depth);
      // A path to a second entity is not bounded by the depth slider — it
      // is added to whatever the neighbourhood already shows, extending the
      // hop numbering (and so the Explorer's concentric rings) outward
      // along the path rather than cutting it off at the current depth.
      if (pathTargetId && okNodes[pathTargetId]) {
        lastPath = shortestPath(edges, focusId, pathTargetId);
        if (lastPath) {
          lastPath.nodes.forEach(function (id, i) {
            if (!(id in seen) || seen[id] > i) seen[id] = i;
          });
        }
      }
      keep = Object.create(null);
      Object.keys(seen).forEach(function (id) { keep[id] = okNodes[id]; });
      edges = edges.filter(function (e) { return keep[e.source] && keep[e.target]; });
      hops = seen;
    }

    var els = [];
    Object.keys(keep).forEach(function (id) {
      var n = keep[id];
      els.push({
        group: "nodes",
        data: {
          id: n.id, label: n.label, type: n.type, level: n.level,
          country: n.country || "", region: n.region || "", scope: n.scope,
          status: n.status, rel_degree: n.rel_degree || 0,
          hop: hops ? (hops[id] || 0) : null
        }
      });
    });
    edges.forEach(function (e, i) {
      els.push({
        group: "edges",
        data: {
          id: "e" + i, source: e.source, target: e.target,
          type: e.type || e.field || "", cls: e.class,
          provenance: e.provenance || "", confidence: e.confidence || "",
          anchor: e.anchor ? "1" : ""
        }
      });
    });
    return els;
  }

  /** Sort a group of nodes most-connected-first and size the grid it packs
   *  into, for the grouped layout's per-scope blocks. */
  function sizeBlock(list, deg) {
    list = list.slice().sort(function (a, b) {
      return (deg[b.id()] || 0) - (deg[a.id()] || 0) ||
        (b.data("rel_degree") || 0) - (a.data("rel_degree") || 0) ||
        (a.data("label") || "").localeCompare(b.data("label") || "");
    });
    var cols = Math.max(2, Math.min(8, Math.ceil(Math.sqrt(list.length * 1.4))));
    return { list: list, cols: cols, rows: Math.ceil(list.length / cols) };
  }

  /** Degree over the *visible* edges, not the whole Atlas — the ordering
   *  should describe the graph actually on screen, so turning wikilinks on
   *  re-orders blocks rather than leaving a stale ranking. Shared by every
   *  layout that ranks nodes within a block by connectivity. */
  function visibleDegree() {
    var deg = Object.create(null);
    if (cy) {
      cy.edges().forEach(function (e) {
        var s = e.data("source"), t = e.data("target");
        deg[s] = (deg[s] || 0) + 1;
        deg[t] = (deg[t] || 0) + 1;
      });
    }
    return deg;
  }

  /** Deterministic layered layout: rows by geographic level (brief §6/§11). */
  function layeredPositions(nodes) {
    var gapX = 165, gapY = 105;       // spacing between nodes inside a block
    // blockGapY is deliberately larger than blockGapX. Blocks wrap onto new
    // lines within a band, so the *vertical* distance between two blocks is
    // what a growing country eats into: as one block gains rows, the line
    // below it moves down by that block's height, but the centroids of two
    // vertically adjacent blocks stay a fixed gap apart. The browser test
    // asserts that no two block centroids are closer than the largest
    // block's own radius, and at 70 that margin was gone once the Dutch
    // block reached 85 entities — the closest pair was PL/PT, stacked, at
    // 447 against a radius of 464.
    var blockGapX = 110, blockGapY = 190, bandGap = 150;
    var width = Math.max($("cy").clientWidth, 900);
    var deg = visibleDegree();

    var rows = Object.create(null);
    nodes.forEach(function (n) {
      var lv = n.data("level") || "unknown";
      (rows[lv] || (rows[lv] = [])).push(n);
    });
    var order = LEVEL_ORDER.filter(function (l) { return rows[l]; })
      .concat(Object.keys(rows).filter(function (l) { return LEVEL_ORDER.indexOf(l) < 0; }));

    var pos = Object.create(null), y = 0;

    order.forEach(function (lv) {
      // ── split the band into blocks, one per scope ──────────────────────
      // For national entities `scope` is the country code, so this is what
      // makes the seven countries read as seven clumps instead of one
      // continuous ribbon wrapped at an arbitrary row width.
      var groups = Object.create(null);
      rows[lv].forEach(function (n) {
        var k = n.data("scope") || "—";
        (groups[k] || (groups[k] = [])).push(n);
      });

      // Largest block first: it packs tighter, and keeps the biggest scope
      // in a band from being split across a wrap.
      var blocks = Object.keys(groups).sort(function (a, b) {
        return groups[b].length - groups[a].length || a.localeCompare(b);
      }).map(function (k) { return sizeBlock(groups[k], deg); });

      // ── pack blocks across the band, wrapping when it runs out of room ─
      // The budget scales with the band's own size rather than the viewport:
      // the canvas pans and zooms, so a band holding 171 national entities
      // should be allowed to be wide, and "Fit" brings it into view. Using
      // the viewport width instead stacks every block on its own line.
      var budget = Math.max(width, Math.ceil(Math.sqrt(rows[lv].length)) * gapX * 1.8);
      var lines = [], lineBlocks = [], lineW = 0;
      blocks.forEach(function (b) {
        var bw = b.cols * gapX;
        if (lineBlocks.length && lineW + blockGapX + bw > budget) {
          lines.push({ blocks: lineBlocks, w: lineW });
          lineBlocks = []; lineW = 0;
        }
        lineW += (lineBlocks.length ? blockGapX : 0) + bw;
        lineBlocks.push(b);
      });
      if (lineBlocks.length) lines.push({ blocks: lineBlocks, w: lineW });

      lines.forEach(function (line) {
        var x = -line.w / 2, tallest = 0;
        line.blocks.forEach(function (b) {
          b.list.forEach(function (n, i) {
            pos[n.id()] = {
              x: x + (i % b.cols) * gapX,
              y: y + Math.floor(i / b.cols) * gapY
            };
          });
          x += b.cols * gapX + blockGapX;
          tallest = Math.max(tallest, b.rows);
        });
        y += tallest * gapY + blockGapY;
      });
      y += bandGap;
    });
    return pos;
  }

  /** The build-time layout, for the nodes on screen — or null when it cannot
   *  be trusted for this view. It is the layout of the whole Atlas over typed
   *  relationships (tools/build_layout.mjs), so it is used only when that is
   *  also what the page is showing: the default "Connections shown", and a
   *  fingerprint that matches this graph.json. A filtered view then simply
   *  shows its entities where they sit in the full picture, which is cheap at
   *  any size and keeps the picture the same from one view to the next. */
  function storedPositions(nodes) {
    if (!layoutCache) return null;
    if (!(filters.edgeClass.size === 1 && filters.edgeClass.has("relationship"))) return null;
    var pos = Object.create(null), ok = true;
    nodes.forEach(function (node) {
      var p = layoutCache.positions[node.id()];
      if (!p) ok = false; else pos[node.id()] = { x: p[0], y: p[1] };
    });
    return ok ? pos : null;
  }

  // A hook for the browser tests, and a plain-text record of what drew the
  // current graph, for anyone inspecting the page.
  function markLayoutSource() {
    var el = $("cy");
    if (el) el.setAttribute("data-force-source", forceSource);
  }

  function runLayout(force) {
    var n = cy.nodes().length;
    if (!n) return;

    if (view === "explorer" && focusId && cy.getElementById(focusId).length) {
      // Rings by hop distance: focus in the centre, direct links next, and so
      // on — the shape the brief's Entity Explorer sketch describes, and it
      // uses the canvas far better than a fanned-out tree.
      cy.layout({
        name: "concentric",
        concentric: function (node) { return 10 - (node.data("hop") || 0); },
        levelWidth: function () { return 1; },
        minNodeSpacing: 46, padding: 50, fit: true,
        // Not animated: the elements were just rebuilt, so every node starts at
        // (0, 0) and animates out from there, and Cytoscape logs "edge has
        // invalid endpoints" for each edge whose two ends are still on the
        // same point (38 on a depth change). There is no earlier position to
        // animate from, so the motion was only the bloom from the origin.
        animate: false
      }).run();
      return;
    }

    // The grouped layout is O(n log n) arithmetic with no simulation to
    // converge, so it needs no size threshold. LOD_LABELS still thins labels;
    // see applyLOD().
    var stored = view === "atlas" && layoutMode === "force" ? storedPositions(cy.nodes()) : null;
    if (stored) {
      cy.layout({
        name: "preset", positions: stored, fit: true, padding: 50, animate: false
      }).run();
      forceSource = "stored";
      markLayoutSource();
      updateLayoutHint(n);
      return;
    }

    var positions = layeredPositions(cy.nodes());
    var groupedOnly = view !== "atlas" || layoutMode !== "force" || n > FORCE_MAX;
    forceSource = "";
    cy.layout({
      name: "preset", positions: positions,
      fit: groupedOnly, padding: 50, animate: false
    }).run();
    updateLayoutHint(n);
    if (groupedOnly) { markLayoutSource(); return; }

    // Force-directed relaxation, seeded by the grouped layout above rather
    // than randomised. Two things follow from that: the result is
    // reproducible for a given graph, and the simulation starts from an
    // arrangement that already means something instead of from noise.
    forceSource = "live";
    markLayoutSource();
    cy.layout(forceOptions()).run();
  }

  // The force layout's tuning lives in force-options.js, shared with the build
  // step that stores a whole-graph layout (tools/build_layout.mjs).
  function forceOptions() { return AtlasForce.options(false); }

  function updateLayoutHint(n) {
    var el = $("layout-hint");
    if (!el) return;
    if (layoutMode !== "force") {
      el.textContent = "Bands are geographic levels; blocks inside a band are " +
        "scopes, and each block is ordered by how connected its members are " +
        "in the current view.";
    } else if (forceSource === "stored") {
      el.textContent = "Positions come from a layout of the whole Atlas worked out " +
        "when the site was built: connected entities are pulled together and " +
        "typed relationships pull hardest. A filtered view shows each entity " +
        "where it sits in that full picture. Geographic level is no longer " +
        "shown by position — only by colour.";
    } else if (n > FORCE_MAX) {
      el.textContent = "Too many entities on screen (" + n.toLocaleString() +
        ") to lay out by simulation — showing the grouped layout instead. " +
        "Narrow the filters to below " + FORCE_MAX.toLocaleString() + ".";
    } else {
      el.textContent = "Connected entities are pulled together, and typed " +
        "relationships pull hardest — low-confidence ones are held further " +
        "apart than the rest. Shared-context links pull loosely; mentions barely at " +
        "all, so they sit wherever the other forces leave them. Geographic " +
        "level is no longer shown by position — only by colour.";
    }
  }

  function cssEscape(s) { return String(s).replace(/[^a-zA-Z0-9_-]/g, "\\$&"); }

  function applyLOD() {
    var n = cy.nodes().length;
    cy.batch(function () {
      if (n > LOD_LABELS) cy.nodes().addClass("hide-label");
      else cy.nodes().removeClass("hide-label");
    });
  }

  // Section heading counts and the Filters button badge. "(58)" used to be the
  // number of options whether or not anything was ticked, so a filtered
  // sidebar looked the same as an unfiltered one once its sections were
  // collapsed. Now "(3 of 58)" says what is on, and the top-bar button says how
  // many filter groups are active, which matters most on a phone where the
  // sidebar is hidden.
  var FILTER_COUNT_EL = {
    level: "level-count", country: "country-count", region: "region-count",
    domain: "domain-count", type: "type-count", status: "status-count",
    relType: "reltype-count", provenance: "prov-count", confidence: "conf-count"
  };
  function updateFilterBadges() {
    var active = 0;
    Object.keys(FILTER_COUNT_EL).forEach(function (g) {
      var el = $(FILTER_COUNT_EL[g]);
      if (!el) return;
      var total = document.querySelectorAll('input[data-group="' + g + '"]').length;
      var on = filters[g].size;
      if (on) active++;
      el.textContent = on ? "(" + on + " of " + total + ")" : "(" + total + ")";
    });
    var btn = $("filters-toggle");
    if (btn) btn.textContent = active ? "Filters (" + active + ")" : "Filters";
  }

  function refresh() {
    if (!cy) return;
    updateFilterBadges();
    // Before the early returns: the counts describe the current focus and
    // filters, and must not go stale behind a view the control is hidden in.
    updateDepthLabels();
    if (!whole) {
      if (!openingIsEnough()) {
        wantRest();
        if (focusId) highlight(focusId);
        return;
      }
      restWanted = false;
      showRestState();
    }
    if (view === "list") { renderList(); return; }
    if (view === "compare") { renderCompare(); return; }
    if (view === "profiles") { renderProfiles(); return; }

    hideCardNow();
    var els = currentElements();
    cy.elements().remove();
    cy.add(els);
    cy.edges().toggleClass("solo", !filters.edgeClass.has("relationship"));
    applyLOD();
    runLayout(false);
    updateKbOrder();
    applyPathClasses();
    renderPathResult();

    updateStatus();
    if (focusId && cy.getElementById(focusId).length) highlight(focusId);
  }

  /** Marks the current lastPath's nodes/edges so the Cytoscape stylesheet's
   *  .path-node/.path-edge selectors can draw them distinctly. Rendered
   *  edge ids ("e"+index) are ephemeral, assigned fresh by currentElements()
   *  every refresh, so edges are matched back to lastPath by their own
   *  source/target/type instead. */
  function applyPathClasses() {
    if (!lastPath || !lastPath.edges.length) return;
    var wanted = Object.create(null);
    lastPath.edges.forEach(function (e) {
      wanted[e.source + "|" + e.target + "|" + (e.type || "")] = true;
    });
    cy.batch(function () {
      lastPath.nodes.forEach(function (id) { cy.getElementById(id).addClass("path-node"); });
      cy.edges().forEach(function (e) {
        var k = e.data("source") + "|" + e.data("target") + "|" + (e.data("type") || "");
        if (wanted[k]) e.addClass("path-edge");
      });
    });
  }

  /** The sidebar's plain-language readout of the current path, with each
   *  hop a clickable link — the graph-native rendering already shows it,
   *  but a compact "A → applies-in → B → part-of → C" line answers the
   *  question the feature exists for without hunting across the canvas. */
  function renderPathResult() {
    var el = $("path-result");
    if (!el) return;
    if (!pathTargetId) { el.innerHTML = ""; return; }
    if (!nodeById[pathTargetId]) { el.textContent = "That entity is no longer in the Atlas."; return; }
    if (pathTargetId === focusId) { el.textContent = "That is the focused entity."; return; }
    if (!lastPath) {
      el.textContent = "No path between these two entities under the current filters. " +
        "Try enabling “Shared context” or “Mentions” under “Connections shown”, or widening the other filters.";
      return;
    }
    var hops = lastPath.edges.length;
    var parts = [link(lastPath.nodes[0])];
    lastPath.edges.forEach(function (e, i) {
      parts.push('<span class="rel-type">' + esc(e.type || titly(e.class)) + "</span>");
      parts.push(link(lastPath.nodes[i + 1]));
    });
    el.innerHTML = "<strong>" + hops + (hops === 1 ? " hop" : " hops") + "</strong>: " + parts.join(" → ");
    el.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { selectEntity(b.dataset.goto, false); });
    });
  }

  function updateStatus() {
    if (!cy) return;
    var nn = cy.nodes().length, ne = cy.edges().length;
    $("empty-note").hidden = nn > 0;
    var msg = nn.toLocaleString() + " of " + G.stats.entities.toLocaleString() +
      " entities · " + ne.toLocaleString() + " connections";
    if (view === "explorer" && focusId) {
      var f = nodeById[focusId];
      msg = (f ? f.label : focusId) + " · " + depth + "-hop neighbourhood · " + msg;
    }
    if (nn > LOD_LABELS) {
      msg += canHover()
        ? " · labels off (rest the pointer on a dot to see what it is; or filter, or use Explorer)"
        : " · labels off (filter or use Explorer)";
    } else if (nn && cy.zoom() * 9 < 8) {
      msg += " · zoom in for labels";
    }
    // Only while the focused node is still actually on screen — filtering
    // it away should not leave a stale note pointing at nothing.
    if (kbActive && focusId && cy.getElementById(focusId).length) {
      msg += " · Keyboard focus: " + (nodeById[focusId] || {}).label;
    }
    $("stage-status").textContent = msg;
    updateOverviewNote();
  }

  /** The line under the graph that says the first screen is an overview and
   *  offers the way out; when everything is shown and nothing is chosen, the
   *  way back. Silent in every other state. */
  function updateOverviewNote() {
    var el = $("overview-note");
    if (!el) return;
    var total = G.stats.entities;
    if (overviewActive()) {
      el.hidden = false;
      var open = [];
      openCountries.forEach(function (c) { open.push((nodeById[c] || {}).label || c); });
      el.innerHTML = "<span>Overview: the international and regional bodies and every country. " +
        "Click a country to open its entities; filter or pick an entity to bring in the rest.</span> " +
        (open.length ? '<span id="overview-open">Open: ' + esc(open.sort().join(", ")) + ".</span> " +
          '<button class="linklike" id="overview-close">Close all</button> ' : "") +
        '<button class="linklike" id="overview-all">Show all ' + total.toLocaleString() + " entities</button>";
      $("overview-all").addEventListener("click", function () { setShowAll(true); });
      if (open.length) {
        $("overview-close").addEventListener("click", function () {
          openCountries.clear();
          syncUrl();
          refresh();
        });
      }
    } else if (view === "atlas" && showAll && !focusId && !pathTargetId && filtersUntouched()) {
      el.hidden = false;
      el.innerHTML = '<span>Showing every entity.</span> ' +
        '<button class="linklike" id="overview-back">Back to the overview</button>';
      $("overview-back").addEventListener("click", function () { setShowAll(false); });
    } else {
      el.hidden = true;
      el.textContent = "";
    }
  }

  function highlight(id) {
    var node = cy.getElementById(id);
    cy.batch(function () {
      cy.elements().removeClass("dim hl focus");
      if (!node.length) return;
      node.addClass("focus");
      node.connectedEdges().addClass("hl");
      // In the Global Atlas, dimming is what makes one entity findable in a
      // dense field. In the Explorer the view IS already the neighbourhood,
      // so dimming it would grey out the very thing the user asked to see.
      if (view !== "explorer") {
        cy.elements().difference(node.closedNeighborhood()).addClass("dim");
      }
    });
  }

  // ── selection + detail panel ─────────────────────────────────────────
  function selectEntity(id, fromGraph) {
    if (!nodeById[id]) return;
    hideCardNow();
    forgetFailed(id);
    // Choosing an entity ends the overview, and the entity may not be in it.
    var wasOverview = overviewActive();
    focusId = id;
    // A click, search pick or deep link is not a keyboard move — drop any
    // stale "Keyboard focus" note the status line was carrying.
    kbActive = false;
    showStart(false);
    autoDepth();
    updateExplorerHint();
    syncUrl();
    // The detail panel is a flex sibling of the canvas, so showing it narrows
    // the canvas. Make room first, then lay out: fitting the graph to the
    // wider canvas and shrinking it afterwards cut the right side off.
    if ($("detail").hidden) { $("detail").hidden = false; if (cy) cy.resize(); }
    if (view === "explorer" || (wasOverview && cy)) {
      refresh();
      if (view !== "explorer" && !fromGraph && cy.getElementById(id).length) {
        cy.animate({ center: { eles: cy.getElementById(id) }, zoom: Math.max(cy.zoom(), 0.9) },
          { duration: moveMs(250) });
      }
    } else if (cy && cy.getElementById(id).length) {
      highlight(id);
      if (!fromGraph) {
        cy.animate({ center: { eles: cy.getElementById(id) }, zoom: Math.max(cy.zoom(), 0.9) },
          { duration: moveMs(250) });
      }
    }
    showDetail(id);
  }

  /** On a phone the detail panel sits under the graph and starts as a short
   *  strip; "Show more" lets it take most of the screen. (Desktop hides the
   *  button, so the class is harmless there.) */
  function setDetailExpanded(on) {
    $("detail").classList.toggle("is-expanded", on);
    var b = $("detail-expand");
    b.setAttribute("aria-expanded", on ? "true" : "false");
    b.textContent = on ? "Show less" : "Show more";
    if (cy) { cy.resize(); if (view === "explorer") cy.fit(undefined, 40); }
  }

  /** The address already carries the view, focus, depth and filters (the app
   *  keeps it in step with replaceState), so sharing a view is copying it. */
  function copyLink() {
    var b = $("copy-link"), status = $("copy-status");
    function done(msg) {
      b.textContent = msg; status.textContent = msg;
      setTimeout(function () { b.textContent = "Copy link to this view"; status.textContent = ""; }, 2500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(location.href).then(
        function () { done("Link copied"); },
        function () { window.prompt("Copy this link", location.href); });
    } else {
      window.prompt("Copy this link", location.href);
    }
  }

  /** Opening an entity moves focus to the panel's heading, so a keyboard user
   *  does not have to Tab past every filter to read it (WCAG 2.4.3). */
  function focusDetailTitle() {
    var t = $("detail-title");
    if (!t) return;
    t.setAttribute("tabindex", "-1");
    t.focus();
  }

  /** `byKeyboard`: Escape, or the close button pressed from the keyboard. Only
   *  then does focus move; a tap on the canvas must not pull it to the search
   *  field (on a phone that would open the on-screen keyboard). */
  function closeDetail(byKeyboard) {
    setDetailExpanded(false);
    var hadFocus = byKeyboard === true && ($("detail").contains(document.activeElement) ||
      document.activeElement === document.body);
    $("detail").hidden = true;
    // Hand focus back to what opened the panel, or to the visible view.
    if (hadFocus) {
      var back = detailOpener && detailOpener.isConnected && detailOpener.offsetParent !== null
        ? detailOpener : document.querySelector("main:not([hidden])");
      if (back) {
        if (back.tagName === "MAIN" && !back.hasAttribute("tabindex")) back.setAttribute("tabindex", "-1");
        back.focus();
      }
    }
    detailOpener = null;
    if (cy) {
      cy.elements().removeClass("dim hl focus");
      // The canvas just got wider; use it.
      cy.resize();
      if (view === "explorer") cy.fit(undefined, 40);
    }
  }

  /** What `verification` means, in words. */
  function sourcesLabel(v) {
    return { "primary-source": "Read from primary sources",
             "search-only": "Found by search, not read",
             "unverified": "Not verified" }[v] || titly(v);
  }

  /** The repository marks a relationship whose cited page was never opened with
   *  "NOT READ — search-only." in its evidence. 403 of the 1,565 do. That is
   *  worth saying before the paragraph rather than inside it. */
  function evidenceNotRead(text) {
    return /NOT READ/.test(text || "");
  }

  /** Under the title: which name this is, and the other one. An English name
   *  is the Atlas's own label, so the panel says it is not necessarily the
   *  official translation. */
  function nameNote(n) {
    if (!n.name_en || n.name_en === n.official) return "";
    if (n.label === n.name_en) {
      return '<p class="hint d-names">Short English name, the Atlas\'s own label and not ' +
        'necessarily an official translation. Official name: <strong>' + esc(n.official) + "</strong></p>";
    }
    return '<p class="hint d-names">In English: <strong>' + esc(n.name_en) + "</strong></p>";
  }

  /** An entity's own file: its details, its sources, the evidence of every typed relationship that touches it,
   *  and its research notes. Fetched once, when the entity (or one of its edges) is first opened;
   *  `then` runs when it arrives. Returns the file if it is already here, otherwise null. */
  function entityDoc(id, then) {
    if (ENT[id]) return ENT[id];
    if (ENT[id] === undefined) {
      ENT[id] = null;
      fetch("entities/" + encodeURIComponent(id) + ".json", { cache: "no-cache" })
        .then(function (r) { return r.ok ? r.json() : { failed: true }; })
        .catch(function () { return { failed: true }; })
        .then(function (doc) {
          ENT[id] = doc || { failed: true };
          (entityWaiters[id] || []).forEach(function (f) { f(ENT[id]); });
          delete entityWaiters[id];
        });
    }
    if (then) (entityWaiters[id] = entityWaiters[id] || []).push(then);
    return null;
  }
  var entityWaiters = {};

  /** Opening or pointing at an entity again retries a file that failed to load. */
  function forgetFailed(id) {
    if (ENT[id] && ENT[id].failed) delete ENT[id];
  }

  /** Description, dates and confidence of one entity: from its own file, or from details.json
   *  when that is loaded. Undefined or null when neither is here. */
  function detailsOf(id) {
    return (ENT[id] && ENT[id].details) || (D && D.nodes[id]);
  }

  // The entity in the detail panel; null while it shows a link or a retired ID.
  var panelId = null;

  /** Redraw the panel for `id` once its file has arrived, if it is still the one shown. */
  function refreshDetailWhenLoaded(id) {
    return function () {
      if (panelId !== id || $("detail").hidden) return;
      var inner = $("detail").querySelector(".detail-inner") || $("detail");
      var top = inner.scrollTop;
      // The redraw replaces the panel's content; focus inside it must not fall back to the page.
      var a = document.activeElement;
      var hadFocus = a && $("detail").contains(a) && a !== $("detail");
      showDetail(id);
      inner.scrollTop = top;
      if (hadFocus) {
        var t = $("detail-title");
        if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
      }
    };
  }

  function showDetail(id) {
    var n = nodeById[id];
    if (!n) return;
    var doc = entityDoc(id, refreshDetailWhenLoaded(id));
    var d = detailsOf(id) || {};
    var repo = G.repository || {};
    var url = repo.owner && repo.name && n.path
      ? "https://github.com/" + repo.owner + "/" + repo.name + "/blob/" +
        (repo.branch || "main") + "/" + n.path
      : null;

    var h = [];
    h.push('<h2 class="d-title" id="detail-title">' + esc(n.label) + "</h2>");
    h.push('<div class="d-id">' + esc(n.id) + "</div>");
    h.push(nameNote(n));

    var chips = [];
    if (n.level) chips.push('<span class="chip lvl" style="background:' +
      css(LEVEL_COLOR[n.level] || "--text-dim") + '">' + esc(titly(n.level)) + "</span>");
    if (n.type) chips.push('<span class="chip strong">' + esc(titly(n.type)) + "</span>");
    if (n.status) chips.push('<span class="chip">' + esc(titly(n.status)) + "</span>");
    if (n.country) chips.push('<span class="chip">' + esc(countryLabel(n.country)) + "</span>");
    if (n.region) chips.push('<span class="chip">' + esc(n.region) + "</span>");
    h.push('<div class="chips">' + chips.join("") + "</div>");

    if (d.description) h.push('<p class="d-desc">' + esc(d.description) + "</p>");
    else if (!doc) h.push('<p class="d-desc hint">Loading description…</p>');
    else if (!doc.details && !D) h.push('<p class="d-desc hint">The description could not be loaded.</p>');

    if (d.aliases && d.aliases.length) {
      h.push(sec("Also known as", "<ul><li>" + d.aliases.map(esc).join("</li><li>") + "</li></ul>"));
    }

    // Only metadata that actually exists (brief §7/§10).
    // The first four describe the Atlas's own record, not the entity, and the
    // frontmatter names for them (verification, confidence, coverage) mean
    // little to a visitor. Plain labels, a one-line explanation under the
    // heading, and the same words in a tooltip. Dates stay ISO: titly() turned
    // 2026-08-21 into "2026 08 21".
    var meta = [];
    [["Legal rank", d.rank, titly, "Where the instrument sits in its legal order: constitutional, organic, ordinary or delegated."],
     ["Sourcing", d.verification, sourcesLabel, "Whether the pages cited for this entity were actually read."],
     ["Atlas confidence", d.confidence, titly, "How much the Atlas trusts its own record of this entity."],
     ["Research depth", d.coverage, titly, "How thoroughly the entity has been researched."],
     ["Last checked", d.last_verified, String, "The date the record was last checked against its sources."],
     ["Start date", d.start_date, String, ""], ["End date", d.end_date, String, ""]]
      .forEach(function (m) {
        if (m[1]) meta.push("<dt" + (m[3] ? ' title="' + esc(m[3]) + '"' : "") + ">" + m[0] +
          "</dt><dd>" + esc(m[2](String(m[1]))) + "</dd>");
      });
    if (meta.length) {
      h.push(sec("About this record",
        '<p class="hint">Sources, confidence and research depth describe how well the Atlas ' +
        "knows this entity, not the entity itself. A low-confidence record is an honest one.</p>" +
        '<dl class="kv">' + meta.join("") + "</dl>"));
    }

    // Official identifiers other data uses (roadmap #1112): each links to the
    // official record, so the number can be checked where it was issued.
    var xid = d.identifiers || {}, xl = [];
    if (xid.celex) xl.push("<dt>CELEX</dt><dd><a href=\"https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:" +
      encodeURIComponent(xid.celex) + '" target="_blank" rel="noopener">' + esc(xid.celex) + "</a></dd>");
    if (xid.eli && /^https?:\/\//.test(xid.eli)) xl.push('<dt>ELI</dt><dd><a href="' + esc(xid.eli) +
      '" target="_blank" rel="noopener">' + esc(xid.eli.replace(/^https?:\/\//, "")) + "</a></dd>");
    if (xid.iso3166) xl.push("<dt>ISO 3166-1</dt><dd>" + esc(xid.iso3166) + "</dd>");
    if (xl.length) h.push(sec("Identifiers", '<dl class="kv">' + xl.join("") + "</dl>"));

    if (d.domains && d.domains.length) {
      h.push(sec("Domains", "<ul>" + d.domains.map(function (x) {
        return "<li>" + link(x) + "</li>";
      }).join("") + "</ul>"));
    }
    if (d.organisations && d.organisations.length) {
      h.push(sec("Organisations", "<ul>" + d.organisations.map(function (x) {
        return "<li>" + link(x) + "</li>";
      }).join("") + "</ul>"));
    }
    var tl = timelineHtml(id, n, d, doc);
    if (tl) h.push(tl);

    if (d.previous_version || d.successor) {
      var t = [];
      if (d.previous_version) t.push("<li>Previous version: " + link(d.previous_version) + "</li>");
      if (d.successor) t.push("<li>Successor: " + link(d.successor) + "</li>");
      h.push(sec("Version lineage", "<ul>" + t.join("") + "</ul>"));
    }

    var rels = whole ? relationsOf(id) : { out: [], in: [] };
    var evid = (doc && doc.evidence) || {};
    if (rels.out.length) h.push(sec("Relationships from this entity", relList(rels.out, "→", evid)));
    if (rels.in.length) h.push(sec("Relationships to this entity", relList(rels.in, "←", evid)));
    if (!whole) {
      h.push(sec("Relationships", '<p class="hint">' + (restFailed
        ? "The relationships could not be loaded." : "Loading the relationships…") + "</p>"));
    } else if (!rels.out.length && !rels.in.length) {
      h.push(sec("Relationships",
        '<p class="hint">No typed relationship in either direction. Enable ' +
        '“Shared context” or “Mentions” in the sidebar to see softer links.</p>'));
    }

    if (!doc) {
      h.push(sec("Sources", '<p class="hint">Loading the sources, evidence and research notes…</p>'));
    } else if (doc.failed) {
      h.push(sec("Sources", '<p class="hint">The sources could not be loaded; they are in the entity file on GitHub.</p>'));
    }
    if (doc && doc.sources && doc.sources.length) {
      h.push(sec("Sources", "<ul>" + doc.sources.map(function (s) {
        var label = esc(s.title || s.url || "Source");
        var body = safeHref(s.url) ? '<a href="' + esc(safeHref(s.url)) + '" rel="noopener nofollow">' + label + "</a>" : label;
        return "<li>" + body + (s.publisher ? ' <span class="rel-dir">— ' + esc(s.publisher) + "</span>" : "") +
          (s.accessed ? ' <span class="rel-dir">(read ' + esc(s.accessed) + ")</span>" : "") + "</li>";
      }).join("") + "</ul>"));
    }

    // The research notes: the entity file's own text, rendered at build time from a safe Markdown
    // subset (tools/build_entities.py). Collapsed, since some run to several screens.
    if (doc && doc.notes_html) {
      h.push(sec("Research notes", '<details class="notes"><summary>What was read, and what was not</summary>' +
        '<div class="notes-body">' + doc.notes_html + "</div></details>"));
    }

    if (d.verification && d.verification !== "primary-source") {
      h.push('<p class="caveat">Sourcing caveat: this entity is marked <strong>' +
        esc(d.verification) + "</strong> in the repository — the cited pages were not read. " +
        "See the Markdown source for the full caveat.</p>");
    }

    if (url) h.push('<a class="ghlink" href="' + esc(url) + '" rel="noopener">Open entity on GitHub →</a>');
    // A plain page per entity, for sharing and for search engines (roadmap #1103).
    h.push('<p class="hint"><a href="entity/' + encodeURIComponent(id) + '.html">This entity as a plain page</a></p>');

    panelId = id;
    $("detail-body").innerHTML = h.join("");
    $("detail-body").dataset.edge = "";
    $("detail").hidden = false;

    $("detail-body").querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { selectEntity(b.dataset.goto, false); focusDetailTitle(); });
    });
  }

  /** Detail panel for a tapped edge — the graph-native way to ask "what is
   *  this connection?" without first opening one of its endpoints and
   *  hunting through that entity's relationship list for the right line. */
  function showEdgeDetail(edge) {
    var d = edge.data();
    var h = [];
    h.push('<h2 class="d-title" id="detail-title">' +
      esc(d.type ? titly(d.type) : (CLASS_NAME[d.cls] || titly(d.cls))) + "</h2>");
    h.push('<div class="d-id">' + esc(d.source) + " → " + esc(d.target) + "</div>");

    var chips = [];
    chips.push('<span class="chip strong">' + esc(CLASS_NAME[d.cls] || titly(d.cls)) + "</span>");
    if (d.anchor) chips.push('<span class="chip">Scope edge</span>');
    if (d.provenance) chips.push('<span class="chip">' + esc(titly(d.provenance)) + "</span>");
    if (d.confidence) chips.push('<span class="chip">' + esc(titly(d.confidence)) + "</span>");
    h.push('<div class="chips">' + chips.join("") + "</div>");

    h.push(sec("Connects", '<div class="rel-line">' + link(d.source) +
      ' <span class="rel-dir">→</span> ' + link(d.target) + "</div>"));

    // Only typed relationships carry evidence — associations and wikilinks
    // are structural, not sourced claims (see the Provenance filter's own
    // description in the sidebar).
    if (d.cls === "relationship") {
      var key = d.source + "|" + d.target + "|" + (d.type || "");
      var srcDoc = entityDoc(d.source, function () {
        if (!$("detail").hidden && $("detail-body").dataset.edge === key) showEdgeDetail(edge);
      });
      var evText = srcDoc && srcDoc.evidence && srcDoc.evidence[key];
      if (evText) h.push(sec("Evidence",
        (evidenceNotRead(evText)
          ? '<p class="caveat">The page cited for this link was found by search but not opened and read.</p>' : "") +
        '<p class="evidence">' + esc(evText) + "</p>"));
      else if (!srcDoc) h.push(sec("Evidence", '<p class="hint">Loading…</p>'));
    } else {
      h.push(sec("What this is", '<p class="hint">' + esc(CLASS_LABEL[d.cls] || "") + "</p>"));
    }

    panelId = null;
    $("detail-body").innerHTML = h.join("");
    $("detail-body").dataset.edge = d.cls === "relationship"
      ? d.source + "|" + d.target + "|" + (d.type || "") : "";
    $("detail").hidden = false;
    $("detail-body").querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { selectEntity(b.dataset.goto, false); focusDetailTitle(); });
    });

    cy.batch(function () {
      cy.elements().removeClass("dim hl focus");
      edge.addClass("hl");
      edge.connectedNodes().addClass("focus");
      if (view !== "explorer") {
        cy.elements().difference(edge.connectedNodes().closedNeighborhood()).addClass("dim");
      }
    });
  }

  /** Timeline (#1105): for a country, the dated starts and ends of its own
   *  records; for anything else, its own dates, the acts recorded as amending
   *  it and its successor. Only dates the records carry are used; how many
   *  records have none is said, not hidden. `d` holds this entity's own dates; those of the other
   *  records come with its file (`related_dates`, only the dated ones), or from
   *  details.json when the file failed. Nothing is drawn while neither is here:
   *  every record would look undated. */
  function timelineHtml(id, n, d, doc) {
    var dates = doc && doc.details ? doc.related_dates || {} : D && D.nodes;
    if (!dates || !whole) return "";
    var ev = [], undated = 0;
    function add(date, what, otherId) { if (date) ev.push({ d: String(date), what: what, id: otherId }); }
    if (n.type === "country") {
      G.nodes.forEach(function (x) {
        if (x.country !== id || x.id === id) return;
        var t = dates[x.id] || {};
        if (!t.start_date && !t.end_date) { undated++; return; }
        add(t.start_date, x.type === "organisation" ? "Established or started" : "Came into force or started", x.id);
        add(t.end_date, "Ended", x.id);
      });
    } else {
      add(d.start_date, "Start", null);
      add(d.end_date, "End", null);
      relationsOf(id).in.forEach(function (e) {
        if (e.type === "amends") add((dates[e.source] || {}).start_date, "Amended by", e.source);
      });
      if (d.successor) add((dates[d.successor] || {}).start_date, "Successor started", d.successor);
      if (ev.length < 2) return "";
    }
    if (!ev.length) return "";
    ev.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
    var items = ev.map(function (x) {
      return '<li><time datetime="' + esc(x.d) + '">' + esc(x.d) + "</time> " + esc(x.what) +
        (x.id ? ": " + link(x.id) : "") + "</li>";
    }).join("");
    var note = n.type === "country" && undated
      ? '<p class="hint">' + undated.toLocaleString() + " more record" + (undated === 1 ? "" : "s") +
        " of this country " + (undated === 1 ? "has" : "have") + " no start or end date in the Atlas.</p>"
      : "";
    return '<div class="d-sec"><h3>Timeline</h3><details class="timeline"><summary>Show ' +
      ev.length + " dated event" + (ev.length === 1 ? "" : "s") + "</summary>" +
      '<ol class="tl">' + items + "</ol>" + note + "</details></div>";
  }

  function sec(title, inner) {
    return '<div class="d-sec"><h3>' + esc(title) + "</h3>" + inner + "</div>";
  }
  function link(id) {
    var n = nodeById[id];
    if (!n && !whole) return esc(id);   // drawn again, as a link, when the rest is here
    return '<button class="rel-target" data-goto="' + esc(id) + '">' +
      esc(n ? n.label : id) + "</button>";
  }
  function countryLabel(code) {
    var f = (G.facets.countries || []).find(function (c) { return c.code === code; });
    return f ? f.label : code;
  }

  function relationsOf(id) {
    var out = [], inn = [];
    G.edges.forEach(function (e) {
      if (e.class !== "relationship") return;
      if (e.source === id) out.push(e);
      else if (e.target === id) inn.push(e);
    });
    return { out: out, in: inn };
  }

  function relList(list, dir, evid) {
    return "<ul>" + list.map(function (e) {
      var other = dir === "→" ? e.target : e.source;
      var key = e.source + "|" + e.target + "|" + (e.type || "");
      var ed = evid && evid[key] ? { evidence: evid[key] } : null;
      return "<li>" +
        '<div class="rel-line"><span class="rel-dir">' + dir + "</span>" +
        '<span class="rel-type">' + esc(e.type) + "</span>" + link(other) +
        (e.provenance === "interpretation"
          ? ' <span class="rel-interp" title="Atlas interpretation, not a sourced fact">interpretation</span>' : "") +
        (ed && evidenceNotRead(ed.evidence)
          ? ' <span class="rel-unread" title="The page cited for this link was found by search but not opened and read.">source not read</span>' : "") +
        "</div>" +
        // Collapsed: a hub such as the GDPR has 52 of these, each a paragraph.
        (ed && ed.evidence
          ? '<details class="ev"><summary>Evidence</summary><p class="evidence">' +
            esc(ed.evidence) + "</p></details>" : "") +
        "</li>";
    }).join("") + "</ul>";
  }

  // ── search ───────────────────────────────────────────────────────────
  function wireSearch() {
    var box = $("search");
    var t = null;
    box.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () {
        if (box.value.trim()) loadDetails();
        runSearch(box.value);
        syncUrl();
      }, 110);
      if (view === "list") renderList();
    });
    box.addEventListener("keydown", function (ev) {
      if ($("suggestions").hidden) return;
      if (ev.key === "ArrowDown") { ev.preventDefault(); moveSug(1); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); moveSug(-1); }
      else if (ev.key === "Enter") {
        if (sugIndex >= 0 && sugItems[sugIndex]) {
          ev.preventDefault();
          pick(sugItems[sugIndex].id);
        }
      }
    });
    document.addEventListener("click", function (ev) {
      if (!ev.target.closest(".search-wrap")) hideSuggestions();
    });
  }

  // ── path finder ──────────────────────────────────────────────────────
  // A second, independent combobox for the Explorer's "Find path to" field.
  // Deliberately not sharing wireSearch()'s sugIndex/sugItems/ul: the two
  // boxes are both visible at once in Explorer view, and a shared dropdown
  // state would let picking in one silently corrupt the other.
  function wirePathFinder() {
    var box = $("path-target");
    var t = null;
    box.addEventListener("input", function () {
      clearTimeout(t);
      t = setTimeout(function () {
        if (box.value.trim()) loadDetails();
        runPathSearch(box.value);
      }, 110);
    });
    box.addEventListener("keydown", function (ev) {
      if ($("path-suggestions").hidden) return;
      if (ev.key === "ArrowDown") { ev.preventDefault(); movePathSug(1); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); movePathSug(-1); }
      else if (ev.key === "Enter") {
        if (pathSugIndex >= 0 && pathSugItems[pathSugIndex]) {
          ev.preventDefault();
          pickPathTarget(pathSugItems[pathSugIndex].id);
        }
      }
    });
    document.addEventListener("click", function (ev) {
      if (!ev.target.closest("#path-field")) hidePathSuggestions();
    });
    $("path-clear").addEventListener("click", clearPath);
  }

  /** The rows of a suggestion list. Until the descriptions are here a last row says so; it has
   *  no data-id, so the arrow keys skip it. Matches in descriptions score lowest, so when they
   *  arrive they only add rows below the ones already shown. */
  function suggestionRows(items, q, prefix) {
    function note(text) { return '<li class="s-empty" role="option" aria-disabled="true">' + esc(text) + "</li>"; }
    if (!whole) return note(restFailed ? NO_ENTITIES : LOADING_ENTITIES);
    return items.map(function (n, i) {
      return '<li role="option" id="' + prefix + i + '" data-id="' + esc(n.id) + '" aria-selected="false">' +
        '<span class="s-name">' + esc(n.label) + "</span>" +
        '<span class="s-meta">' + esc(n.id) + " · " + esc(titly(n.type)) +
        (n.country ? " · " + esc(countryLabel(n.country)) : n.region ? " · " + esc(n.region) : "") +
        "</span></li>";
    }).join("") +
      (!items.length && (D || detailsFailed) ? note("No entity matches “" + q + "”") : "") +
      (D ? "" : note(detailsFailed ? NO_DESCRIPTIONS : "Also searching descriptions…"));
  }
  var LOADING_ENTITIES = "Loading the entities…";
  var NO_ENTITIES = "The entities could not be loaded, so there is nothing to search yet.";
  var NO_DESCRIPTIONS = "Descriptions could not be loaded; these results use names, types and places.";

  /** What the two search boxes announce about a late load; silent when nothing was awaited. */
  function searchStatus(late, n) {
    if (!whole) { $("search-status").textContent = restFailed ? NO_ENTITIES : LOADING_ENTITIES; return; }
    $("search-status").textContent = !D && !detailsFailed ? "Loading descriptions; more results may follow."
      : !late ? "" : D ? "Descriptions loaded. " + n + (n === 1 ? " result." : " results.") : NO_DESCRIPTIONS;
  }

  function indexOfId(items, id) {
    return items.findIndex(function (n) { return n.id === id; });
  }

  /** `late`: the descriptions have just arrived (or failed), so keep the highlighted entity. */
  function runPathSearch(q, late) {
    var was = late && (pathSugItems[pathSugIndex] || {}).id;
    pathSugItems = matches(q).slice(0, 12);
    pathSugIndex = -1;
    var ul = $("path-suggestions");
    if (!String(q || "").trim()) { hidePathSuggestions(); return; }
    ul.innerHTML = suggestionRows(pathSugItems, q, "path-sug-");
    ul.querySelectorAll("li[data-id]").forEach(function (li) {
      li.addEventListener("click", function () { pickPathTarget(li.dataset.id); });
    });
    ul.hidden = false;
    $("path-target").setAttribute("aria-expanded", "true");
    searchStatus(late, pathSugItems.length);
    if (was) { pathSugIndex = indexOfId(pathSugItems, was); if (pathSugIndex >= 0) movePathSug(0); }
  }

  function movePathSug(delta) {
    var ul = $("path-suggestions");
    var items = ul.querySelectorAll("li[data-id]");
    if (!items.length) return;
    pathSugIndex = (pathSugIndex + delta + items.length) % items.length;
    items.forEach(function (li, i) { li.setAttribute("aria-selected", String(i === pathSugIndex)); });
    $("path-target").setAttribute("aria-activedescendant", "path-sug-" + pathSugIndex);
    items[pathSugIndex].scrollIntoView({ block: "nearest" });
  }

  function hidePathSuggestions() {
    $("path-suggestions").hidden = true;
    $("path-target").setAttribute("aria-expanded", "false");
    $("path-target").removeAttribute("aria-activedescendant");
    $("search-status").textContent = "";
    pathSugIndex = -1;
  }

  function pickPathTarget(id) {
    hidePathSuggestions();
    $("path-target").value = (nodeById[id] || {}).label || id;
    pathTargetId = id;
    syncUrl();
    refresh();
  }

  function clearPath() {
    pathTargetId = null;
    $("path-target").value = "";
    hidePathSuggestions();
    syncUrl();
    refresh();
  }

  /** Lower case without accents, so "proteccion" finds "protección" (roadmap #1098). */
  function fold(s) {
    return String(s === null || s === undefined ? "" : s).normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  /** The folded text search reads, built once per node. The description comes with
   *  details.json, after the first results, so it is folded the first time it is there. */
  function searchText(n) {
    if (!n._sNames) {
      n._sNames = [n.label, n.official, n.id].concat(n.name_en ? [n.name_en] : [], n.aliases || [])
        .map(fold);
      n._sExtra = fold([n.type, titly(n.type), n.level, n.status, n.scope, n.region,
        n.country, n.country ? countryLabel(n.country) : ""].concat(n.domains || []).join(" "));
    }
    if (n._sDesc === undefined && n.description) n._sDesc = fold(n.description);
    return n;
  }

  /** 100 exact name, 80 a name starts with the query, 55 a name contains it; otherwise every
   *  word of the query must appear somewhere: 45 all in the names, 30 in the names, scope or
   *  type, 20 also using the description. */
  function scoreNode(n, q) {
    var t = searchText(n), best = 0;
    for (var i = 0; i < t._sNames.length; i++) {
      var s = t._sNames[i];
      if (s === q) return 100;
      if (s.indexOf(q) === 0) best = Math.max(best, 80);
      else if (s.indexOf(q) > -1) best = Math.max(best, 55);
    }
    if (best) return best;
    var words = q.split(/\s+/).filter(Boolean);
    if (!words.length) return 0;
    var names = t._sNames.join(" | "), desc = t._sDesc || "";
    var inNames = 0, inMeta = 0, inDesc = 0;
    for (var w = 0; w < words.length; w++) {
      if (names.indexOf(words[w]) > -1) inNames++;
      else if (t._sExtra.indexOf(words[w]) > -1) inMeta++;
      else if (desc.indexOf(words[w]) > -1) inDesc++;
      else return 0;
    }
    if (inNames === words.length) return 45;
    return inDesc ? 20 : 30;
  }

  function matches(q) {
    q = fold(String(q || "").trim()).replace(/\s+/g, " ");
    if (!q || !whole) return [];
    return G.nodes.map(function (n) { return { n: n, s: scoreNode(n, q) }; })
      .filter(function (x) { return x.s > 0; })
      .sort(function (a, b) {
        return b.s - a.s || (b.n.rel_degree || 0) - (a.n.rel_degree || 0) ||
          a.n.label.localeCompare(b.n.label);
      })
      .map(function (x) { return x.n; });
  }

  function runSearch(q, late) {
    var was = late && (sugItems[sugIndex] || {}).id;
    sugItems = matches(q).slice(0, 12);
    sugIndex = -1;
    var ul = $("suggestions");
    if (!String(q || "").trim()) { hideSuggestions(); return; }
    ul.innerHTML = suggestionRows(sugItems, q, "sug-");
    ul.querySelectorAll("li[data-id]").forEach(function (li) {
      li.addEventListener("click", function () { pick(li.dataset.id); });
    });
    ul.hidden = false;
    $("search").setAttribute("aria-expanded", "true");
    searchStatus(late, sugItems.length);
    if (was) { sugIndex = indexOfId(sugItems, was); if (sugIndex >= 0) moveSug(0); }
  }

  function moveSug(delta) {
    var ul = $("suggestions");
    var items = ul.querySelectorAll("li[data-id]");
    if (!items.length) return;
    sugIndex = (sugIndex + delta + items.length) % items.length;
    items.forEach(function (li, i) { li.setAttribute("aria-selected", String(i === sugIndex)); });
    $("search").setAttribute("aria-activedescendant", "sug-" + sugIndex);
    items[sugIndex].scrollIntoView({ block: "nearest" });
  }

  function hideSuggestions() {
    $("suggestions").hidden = true;
    $("search").setAttribute("aria-expanded", "false");
    $("search").removeAttribute("aria-activedescendant");
    $("search-status").textContent = "";
    sugIndex = -1;
  }

  function pick(id) {
    hideSuggestions();
    if (view === "list" || view === "compare") setView("explorer");
    selectEntity(id, false);
    detailOpener = $("search");
    focusDetailTitle();
  }

  // ── views ────────────────────────────────────────────────────────────
  /** The Explorer's hint line must follow the selection. It used to be written
   *  once, when the view opened, so a deep link such as
   *  #view=explorer&focus=EU-GDPR said "No entity selected" over a graph that
   *  was focused on exactly that entity. */
  function updateExplorerHint() {
    var el = $("explorer-hint");
    if (!el) return;
    el.textContent = focusId && nodeById[focusId]
      ? "Showing the neighbourhood of " + nodeById[focusId].label +
        ". Search, or click another entity, to change the focus."
      : "No entity selected. Search above, or switch to Global Atlas and click a node.";
  }

  function setView(v) {
    view = v;
    showStart(false);
    [["view-atlas", "atlas"], ["view-explorer", "explorer"],
     ["view-compare", "compare"], ["view-list", "list"], ["view-profiles", "profiles"]]
      .forEach(function (p) {
        var b = $(p[0]), on = p[1] === v;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    var noCanvas = v === "list" || v === "compare" || v === "profiles";
    $("stage").hidden = noCanvas;
    $("listview").hidden = v !== "list";
    $("compareview").hidden = v !== "compare";
    $("profileview").hidden = v !== "profiles";
    $("explorer-panel").hidden = v !== "explorer";
    // The switcher governs the Global Atlas only — the Explorer's rings by
    // hop distance are the whole point of that view, and Compare/List have
    // no canvas at all.
    $("layout-panel").hidden = v !== "atlas";
    updateExplorerHint();
    if (v === "list") loadDetails();
    refresh();
    if (!noCanvas && cy) cy.resize();
  }

  /** The rows the List view shows: search and sidebar filters applied, sorted
   *  as chosen. The CSV download uses the same rows. */
  function listRows() {
    var q = $("search").value;
    // Not `.filter(passesNodeFilters)` — Array#filter passes the index as the
    // second argument, which would land in `ignoreCountry`.
    var rows = (q.trim() ? matches(q) : G.nodes.slice())
      .filter(function (n) { return passesNodeFilters(n); });
    var k = listSort.key, dir = listSort.dir;
    rows.sort(function (a, b) {
      if (k === "rel_degree") {
        return (((b.rel_degree || 0) - (a.rel_degree || 0)) * dir) ||
          a.label.localeCompare(b.label);
      }
      return String(a[k] || "").localeCompare(String(b[k] || "")) * dir ||
        a.label.localeCompare(b.label);
    });
    return rows;
  }

  function entityUrl(n) {
    var repo = G.repository || {};
    return repo.owner && n.path
      ? "https://github.com/" + repo.owner + "/" + repo.name + "/blob/" +
        (repo.branch || "main") + "/" + n.path : null;
  }

  /** Download the rows now on screen as a CSV: raw values (type, level and
   *  status as in the repository), both names, the country code, and the link
   *  to each entity's file. Without the dates it would be a wrong file, so it
   *  waits for them, and downloads nothing when they cannot be loaded. */
  var csvWaiting = false, csvFailed = false, csvTimer = null;
  function csvReset() {
    clearTimeout(csvTimer); csvFailed = false;
    $("list-csv").textContent = "Download these rows as CSV"; $("csv-status").textContent = "";
  }
  function csvSay(msg, ms) {
    clearTimeout(csvTimer);
    $("list-csv").textContent = msg; $("csv-status").textContent = msg;
    if (ms) csvTimer = setTimeout(csvReset, ms);
  }

  function downloadListCsv() {
    if (!D) {
      if (csvWaiting) return;
      csvWaiting = true;
      csvSay("Loading the dates…");
      loadDetails().then(function () {
        csvWaiting = false;
        if (D) downloadListCsv();
        else {
          csvFailed = true;
          csvSay("The dates could not be loaded, so nothing was downloaded. Try again.", 10000);
        }
      });
      return;
    }
    var rows = listRows();
    var csv = AtlasCsv.toCsv(
      ["ID", "Official name", "English name", "Type", "Level", "Country", "Scope",
       "Status", "Typed relationships", "Start date", "Last checked", "Added", "Source file", "Licence"],
      rows.map(function (n) {
        // The licence on every row, so a copied or filtered sheet still says it (roadmap #1107).
        return [n.id, n.official || n.label, n.name_en || "", n.type, n.level,
                n.country || "", n.scope || "", n.status, n.rel_degree || 0,
                n.start_date || "", n.last_verified || "", n.added || "",
                entityUrl(n) || "", "CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)"];
      }));
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "atlas-entities-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    csvSay("Downloaded " + rows.length.toLocaleString() + " rows", 2500);
  }

  function renderList() {
    if (!whole) { wantRest(); return; }
    var q = $("search").value;
    if (D && csvFailed) csvReset();   // the dates did load since, so the message no longer holds
    // Screen readers announce which column the list is sorted by, and which way.
    document.querySelectorAll(".sortbtn").forEach(function (b) {
      var th = b.closest("th");
      if (th) th.setAttribute("aria-sort", b.dataset.sort === listSort.key
        ? (listSort.dir > 0 ? "ascending" : "descending") : "none");
    });
    var rows = listRows();
    $("list-count").textContent = rows.length.toLocaleString() + " of " +
      G.stats.entities.toLocaleString() + " entities" +
      (q.trim() ? ' matching “' + q.trim() + '”' : "") + "." +
      (D ? "" : detailsFailed ? " Dates and descriptions could not be loaded. Choose List again to retry."
        : " Loading dates and descriptions…");
    // An empty cell means that no date is recorded, so a missing one must look different.
    function date(v) { return "<td>" + (D ? esc(v || "") : detailsFailed ? "—" : "…") + "</td>"; }

    $("list-body").innerHTML = rows.map(function (n) {
      var url = entityUrl(n);
      return "<tr>" +
        '<td><button class="namebtn" data-goto="' + esc(n.id) + '">' + esc(n.label) + "</button></td>" +
        "<td><code>" + esc(n.id) + "</code></td>" +
        "<td>" + esc(titly(n.type)) + "</td>" +
        "<td>" + esc(titly(n.level)) + "</td>" +
        "<td>" + esc(n.country ? countryLabel(n.country) : (n.region || n.scope)) + "</td>" +
        "<td>" + esc(titly(n.status)) + "</td>" +
        "<td>" + (n.rel_degree || 0) + "</td>" +
        date(n.start_date) + date(n.last_verified) + date(n.added) +
        "<td>" + (url ? '<a href="' + esc(url) + '" rel="noopener">Markdown</a>' : "—") + "</td>" +
        "</tr>";
    }).join("");

    $("list-body").querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () {
        detailOpener = $("view-list");
        setView("explorer");
        selectEntity(b.dataset.goto, false);
        focusDetailTitle();
      });
    });
  }

  // ── comparison matrix ────────────────────────────────────────────────
  // Rows are supra-national instruments, columns are countries, and each cell
  // says what that country did about that instrument. Several entity bodies
  // maintain tables like this by hand, where they go stale; this derives them
  // from `applies-in` and `implements-requirement-from` edges instead.
  function compareModel() {
    // "Supra-national" is whatever the generator says is not a country scope,
    // so a new region or international scope needs no change here.
    var supra = Object.create(null);
    (G.facets.scopes || []).forEach(function (s) {
      if (!s.is_country) supra[s.code] = true;
    });

    var applies = Object.create(null);    // instrument → { country: true }
    var implts = Object.create(null);     // instrument → { country: [ids] }
    var supraImpl = Object.create(null);  // instrument → [ids], no country

    G.edges.forEach(function (e) {
      if (e.class !== "relationship") return;
      var src = nodeById[e.source];
      if (!src || !nodeById[e.target]) return;

      if (e.type === "applies-in" && supra[src.scope]) {
        applies[e.source] = applies[e.source] || Object.create(null);
        applies[e.source][e.target] = true;
      } else if (e.type === "implements-requirement-from") {
        if (src.country) {
          implts[e.target] = implts[e.target] || Object.create(null);
          (implts[e.target][src.country] = implts[e.target][src.country] || []).push(e.source);
        } else {
          // An implementer with no country of its own — the EU implementing a
          // UN convention. It belongs in no column, so it is reported on the
          // row rather than quietly dropped.
          (supraImpl[e.target] = supraImpl[e.target] || []).push(e.source);
        }
      }
    });

    var ids = Object.create(null);
    [applies, implts, supraImpl].forEach(function (map) {
      Object.keys(map).forEach(function (id) { ids[id] = true; });
    });

    return {
      applies: applies, implts: implts, supraImpl: supraImpl,
      rows: Object.keys(ids).map(function (id) { return nodeById[id]; })
        .filter(function (n) { return n && supra[n.scope]; })
    };
  }

  function renderCompare() {
    if (!whole) { wantRest(); return; }
    var m = compareModel();

    // Columns follow the country filter alone. The other filters describe
    // instruments, and applying them to the columns would empty the matrix
    // the moment someone filtered by type or level.
    var allCols = G.nodes.filter(function (n) {
      return n.type === "country" && (!filters.country.size || filters.country.has(n.id));
    });

    var rows = m.rows.filter(function (n) { return passesNodeFilters(n, true); });

    function cellState(rowId, countryId) {
      var im = (m.implts[rowId] || {})[countryId];
      if (im && im.length) return { kind: "implemented", ids: im };
      if ((m.applies[rowId] || {})[countryId]) return { kind: "applies" };
      return { kind: "none" };
    }

    // Order the columns by how much the Atlas records for each country, not
    // alphabetically: alphabetical put Albania, Andorra, Argentina and Armenia
    // first, all of them empty, and the countries with data (the Netherlands,
    // Germany, Spain) off to the right. Countries with nothing recorded for any
    // row shown are hidden unless asked for, or unless the visitor filtered to
    // specific countries, in which case they get exactly the columns they chose.
    var colTally = Object.create(null);
    allCols.forEach(function (c) {
      var t = { implemented: 0, applies: 0 };
      rows.forEach(function (n) {
        var s = cellState(n.id, c.id);
        if (s.kind === "implemented") t.implemented++;
        else if (s.kind === "applies") t.applies++;
      });
      colTally[c.id] = t;
    });
    allCols.sort(function (a, b) {
      return (colTally[b.id].implemented - colTally[a.id].implemented) ||
        (colTally[b.id].applies - colTally[a.id].applies) ||
        a.label.localeCompare(b.label);
    });
    var hideEmpty = !compareShowEmpty && !filters.country.size;
    var cols = hideEmpty
      ? allCols.filter(function (c) { return colTally[c.id].implemented || colTally[c.id].applies; })
      : allCols;
    if (compareByRegion) {
      // Stable: within a region the columns keep the order by recorded data.
      cols = cols.map(function (c, i) { return [c, i]; }).sort(function (a, b) {
        return regionIndex(unRegionOf[a[0].id]) - regionIndex(unRegionOf[b[0].id]) || a[1] - b[1];
      }).map(function (p) { return p[0]; });
    }
    var hiddenCols = allCols.length - cols.length;
    var emptyCols = allCols.filter(function (c) {
      return !colTally[c.id].implemented && !colTally[c.id].applies;
    }).length;
    var toggle = $("compare-empty");
    if (toggle) {
      toggle.checked = compareShowEmpty;
      toggle.disabled = !!filters.country.size;
      $("compare-empty-label").textContent = filters.country.size
        ? "Showing the countries you filtered to"
        : (compareShowEmpty ? "Also showing the " : "Also show ") +
          emptyCols.toLocaleString() + " countries with nothing recorded";
    }

    // Rank by how much each instrument actually says: implementations first,
    // then recorded applicability.
    var tally = Object.create(null);
    rows.forEach(function (n) {
      var t = { implemented: 0, applies: 0 };
      cols.forEach(function (c) {
        var s = cellState(n.id, c.id);
        if (s.kind === "implemented") t.implemented++;
        else if (s.kind === "applies") t.applies++;
      });
      tally[n.id] = t;
    });
    rows.sort(function (a, b) {
      return (tally[b.id].implemented - tally[a.id].implemented) ||
        (tally[b.id].applies - tally[a.id].applies) ||
        a.label.localeCompare(b.label);
    });

    var totals = { implemented: 0, applies: 0 };
    rows.forEach(function (n) {
      totals.implemented += tally[n.id].implemented;
      totals.applies += tally[n.id].applies;
    });

    // The heading counts countries rather than stating a number, so adding a
    // country cannot leave it saying "six" forever.
    var NUMBER = ["no", "one", "two", "three", "four", "five", "six", "seven",
                  "eight", "nine", "ten"];
    $("compare-h").textContent = "One instrument, " +
      (NUMBER[cols.length] || cols.length) + " countr" +
      (cols.length === 1 ? "y" : "ies");

    var byRegionBox = $("compare-byregion");
    if (byRegionBox) byRegionBox.checked = compareByRegion;
    var regionRow = $("compare-regions");
    if (regionRow) {
      var spans = [];
      if (compareByRegion) {
        cols.forEach(function (c) {
          var r = unRegionOf[c.id] || UN_REGION_OTHER;
          if (spans.length && spans[spans.length - 1].r === r) spans[spans.length - 1].n++;
          else spans.push({ r: r, n: 1 });
        });
      }
      regionRow.hidden = !spans.length;
      regionRow.innerHTML = spans.length ? '<td></td>' + spans.map(function (s) {
        return '<th scope="colgroup" colspan="' + s.n + '" class="region-span">' + esc(s.r) + "</th>";
      }).join("") : "";
    }

    $("compare-head").innerHTML = '<th scope="col">Instrument</th>' +
      cols.map(function (c) {
        return '<th scope="col">' + esc(c.label) + "</th>";
      }).join("");

    $("compare-body").innerHTML = rows.map(function (n) {
      var extra = m.supraImpl[n.id] || [];
      var head = '<th scope="row">' +
        '<button class="namebtn" data-goto="' + esc(n.id) + '">' + esc(n.label) + "</button>" +
        '<span class="row-id">' + esc(n.id) + "</span>" +
        (extra.length ? '<span class="row-note">Implemented above the national level by ' +
          extra.map(function (id) {
            return esc((nodeById[id] || {}).label || id);
          }).join(", ") + "</span>" : "") +
        "</th>";

      return "<tr>" + head + cols.map(function (c) {
        var s = cellState(n.id, c.id);
        if (s.kind === "implemented") {
          // The ID is the scannable key in a matrix — several of these
          // entities carry full official titles a dozen words long. The name
          // stays in the accessible name and the tooltip, not in the grid.
          return '<td class="is-implemented">' + s.ids.map(function (id) {
            var e = nodeById[id] || {};
            return '<button class="namebtn cell-entity" data-goto="' + esc(id) + '">' +
              esc(id) + (e.label ? '<span class="sr-only"> — ' + esc(e.label) + "</span>" : "") +
              (e.status ? '<span class="cell-status">' + esc(titly(e.status)) + "</span>" : "") +
              "</button>";
          }).join("") + "</td>";
        }
        if (s.kind === "applies") {
          return '<td class="is-applies"><span class="cell-applies">' +
            "Applies — none modelled</span></td>";
        }
        return '<td><span class="cell-none">—</span></td>';
      }).join("") + "</tr>";
    }).join("");

    $("compare-count").textContent = rows.length
      ? rows.length.toLocaleString() + " instrument" + (rows.length === 1 ? "" : "s") +
        " × " + cols.length + " countr" + (cols.length === 1 ? "y" : "ies") +
        (hiddenCols ? " (" + hiddenCols + " more with nothing recorded are hidden)" : "") + " · " +
        totals.implemented.toLocaleString() + " implemented · " +
        totals.applies.toLocaleString() + " applying with no national instrument modelled."
      : "No supra-national instrument matches the current filters.";

    // The gap is the point of the view, so it is stated rather than left to
    // be counted off the tinting.
    var fullyImplemented = rows.filter(function (n) {
      return cols.length && tally[n.id].implemented === cols.length;
    });
    $("compare-note").textContent = rows.length
      ? fullyImplemented.length +
        " of " + rows.length + " instruments are implemented in every country shown" +
        (fullyImplemented.length
          ? " (" + fullyImplemented.map(function (n) { return n.label; }).join(", ") + ")"
          : "") +
        ". An empty cell is not a claim that the instrument does not apply — it means " +
        "the Atlas records nothing either way."
      : "";

    $("compare-body").querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () {
        detailOpener = $("view-compare");
        setView("explorer");
        selectEntity(b.dataset.goto, false);
        focusDetailTitle();
      });
    });
  }

  // ── country profiles (#1104) ─────────────────────────────────────────
  //
  // Categories as rows, the chosen countries as columns. The sorting into
  // categories is done at build time (tools/build_profiles.py); this only
  // draws it. An empty cell says "Not in the Atlas yet", never "none".
  function renderProfiles() {
    if (!whole) { wantRest(); return; }
    if (!profilesData) {
      if (profilesFailed) {
        $("profile-count").textContent = "The country profiles could not be loaded.";
        return;
      }
      $("profile-count").textContent = "Loading the country profiles\u2026";
      if (!profilesLoading) {
        profilesLoading = true;
        fetch("profiles.json", { cache: "no-cache" })
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(function (d) { profilesData = d; })
          .catch(function () { profilesFailed = true; })
          .then(function () { profilesLoading = false; if (view === "profiles") renderProfiles(); });
      }
      return;
    }
    if (!profileCountries.length && filters.country.size) {
      profileCountries = Array.from(filters.country).filter(function (cc) {
        return nodeById[cc] && nodeById[cc].type === "country";
      }).slice(0, PROFILE_MAX);
    }

    var sel = $("profile-add");
    var countries = G.nodes.filter(function (n) { return n.type === "country"; })
      .sort(function (a, b) { return a.label.localeCompare(b.label); });
    var full = profileCountries.length >= PROFILE_MAX;
    sel.innerHTML = '<option value="">' + (full ? "Four countries shown \u2014 remove one first" : "Choose\u2026") +
      "</option>" + countries.map(function (c) {
        var on = profileCountries.indexOf(c.id) >= 0;
        return '<option value="' + esc(c.id) + '"' + (on ? " disabled" : "") + ">" + esc(c.label) + "</option>";
      }).join("");
    sel.disabled = full;

    var chips = $("profile-chips");
    chips.innerHTML = profileCountries.map(function (cc) {
      var lab = nodeById[cc].label;
      return '<li><span>' + esc(lab) + '</span><button type="button" data-remove="' + esc(cc) +
        '" aria-label="Remove ' + esc(lab) + '">\u2715</button></li>';
    }).join("");
    chips.querySelectorAll("[data-remove]").forEach(function (b) {
      b.addEventListener("click", function () {
        var i = profileCountries.indexOf(b.dataset.remove);
        if (i >= 0) profileCountries.splice(i, 1);
        syncUrl();
        renderProfiles();
        var next = chips.querySelector("[data-remove]");
        (next || $("profile-add")).focus();
      });
    });

    var wrap = $("profile-wrap");
    if (!profileCountries.length) {
      wrap.hidden = true;
      $("profile-count").textContent = "Choose up to four countries to compare.";
      return;
    }
    wrap.hidden = false;
    var cats = profilesData.categories || [];
    $("profile-head").innerHTML = '<th scope="col">Category</th>' + profileCountries.map(function (cc) {
      return '<th scope="col">' + esc(nodeById[cc].label) + "</th>";
    }).join("");

    function entityBtn(id) {
      var e = nodeById[id];
      if (!e) return "";
      return '<button class="namebtn cell-entity" data-goto="' + esc(id) + '">' + esc(e.label) +
        (e.status && e.status !== "active" ? '<span class="cell-status">' + esc(titly(e.status)) + "</span>" : "") +
        "</button>";
    }
    var filled = 0, total = 0;
    $("profile-body").innerHTML = cats.map(function (c) {
      return '<tr><th scope="row">' + esc(c.label) + "</th>" + profileCountries.map(function (cc) {
        var ids = (((profilesData.countries || {})[cc] || {})[c.key] || []).filter(function (id) {
          return nodeById[id];
        });
        total++;
        if (!ids.length) return '<td class="is-empty"><span class="cell-none">Not in the Atlas yet</span></td>';
        filled++;
        if (c.key === "supra") {
          return '<td><details class="profile-supra"><summary>' + ids.length + " instrument" +
            (ids.length === 1 ? "" : "s") + "</summary>" + ids.map(entityBtn).join("") + "</details></td>";
        }
        return "<td>" + ids.map(entityBtn).join("") + "</td>";
      }).join("") + "</tr>";
    }).join("");
    $("profile-count").textContent = profileCountries.length + " countr" +
      (profileCountries.length === 1 ? "y" : "ies") + " \u00b7 " + filled + " of " + total +
      " cells have something recorded.";

    $("profile-body").querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () {
        detailOpener = $("view-profiles");
        setView("explorer");
        selectEntity(b.dataset.goto, false);
        focusDetailTitle();
      });
    });
  }

  // ── deep links + shareable state ─────────────────────────────────────
  //
  // Two hash formats are understood, and both are written back exactly as
  // they were before this URL-encodes-state feature existed wherever
  // possible, so a link someone already saved keeps resolving the same way:
  //
  //   #ENTITY-ID              — the original format: focus one entity,
  //                             everything else at its default.
  //   #key=value&key=value…   — a URLSearchParams-style query string,
  //                             used the moment anything else (a filter,
  //                             the view, depth, layout, a search query)
  //                             is not at its default.
  //
  // No entity ID the generator emits contains "=", so the two forms never
  // collide: a bare "=" is what distinguishes one from the other.
  function syncFilterCheckboxes() {
    document.querySelectorAll("input[data-group]").forEach(function (i) {
      i.checked = filters[i.dataset.group].has(i.value);
    });
  }

  function applyStateFromParams(params) {
    Object.keys(filters).forEach(function (k) {
      var raw = params.get(k);
      filters[k].clear();
      if (raw) raw.split(",").forEach(function (v) { if (v) filters[k].add(v); });
      // Unlike every other filter, an empty edgeClass set means "show
      // nothing" rather than "show all" — it must never end up empty.
      if (k === "edgeClass" && !filters[k].size) filters[k].add("relationship");
    });
    syncFilterCheckboxes();

    var d = parseInt(params.get("depth"), 10);
    depthUser = (d >= 1 && d <= MAX_DEPTH) ? d : null;
    depth = depthUser !== null ? depthUser : 2;
    if ($("depth")) $("depth").value = String(depth);

    compareShowEmpty = params.get("empty") === "1";
    compareByRegion = params.get("byregion") === "1";
    nameMode = params.get("names") === "official" ? "official" : "en";
    applyNames();
    if ($("names-mode")) $("names-mode").value = nameMode;
    layoutMode = LAYOUT_MODES.indexOf(params.get("layout")) >= 0 ? params.get("layout") : "grouped";
    if ($("layout-mode")) $("layout-mode").value = layoutMode;
    showAll = params.get("all") === "1";
    openCountries = new Set((params.get("open") || "").split(",").filter(function (c) {
      return nodeById[c] && nodeById[c].type === "country";
    }));

    var q = params.get("q");
    // Setting .value directly does not fire the "input" event that would
    // otherwise pop up the suggestion dropdown — exactly what is wanted
    // here: pre-fill the box (the List view reads it live) without acting
    // as though the visitor just typed it.
    if (q) $("search").value = q;

    // Set before selectEntity() below, so the path is already computed on
    // the very first refresh() that call triggers rather than needing a
    // second render pass to appear.
    var to = params.get("to");
    pathTargetId = (to && nodeById[to]) ? to : null;
    $("path-target").value = pathTargetId ? nodeById[pathTargetId].label : "";

    profileCountries = (params.get("countries") || "").split(",").filter(function (cc, i, a) {
      return nodeById[cc] && nodeById[cc].type === "country" && a.indexOf(cc) === i;
    }).slice(0, PROFILE_MAX);
    var asofParam = params.get("asof");
    setAsOf(asofParam && /^\d{4}-\d{2}-\d{2}$/.test(asofParam) ? asofParam : null);
    var explicitView = params.get("view");
    var focus = params.get("focus");
    // No explicit view, but a focus is present: default to Explorer, the
    // same implicit switch the legacy #ENTITY-ID form has always made.
    // Without this, restoring "focus" alone would leave the neighbourhood
    // computed but the canvas showing the whole (filtered) Atlas instead.
    setView(VIEWS.indexOf(explicitView) >= 0 ? explicitView : (focus ? "explorer" : "atlas"));

    if (focus && nodeById[focus]) selectEntity(focus, false);
    updateTitle();
  }

  /** Everything that is not at its default, as a URLSearchParams — the
   *  single source of truth both applyRoute() and syncUrl() build on. */
  function currentStateParams() {
    var p = new URLSearchParams();
    if (view !== "atlas") p.set("view", view);
    // A focus alone reopens in the Explorer (the legacy #ENTITY-ID rule), so a
    // shared overview with open countries names its view to come back to it.
    else if (openCountries.size && focusId) p.set("view", "atlas");
    if (depthUser !== null) p.set("depth", String(depthUser));
    if (compareShowEmpty) p.set("empty", "1");
    if (compareByRegion) p.set("byregion", "1");
    if (layoutMode !== "grouped") p.set("layout", layoutMode);
    if (showAll) p.set("all", "1");
    if (openCountries.size) p.set("open", Array.from(openCountries).sort().join(","));
    if (nameMode !== "en") p.set("names", nameMode);
    var q = $("search") ? $("search").value.trim() : "";
    if (q) p.set("q", q);
    Object.keys(filters).forEach(function (k) {
      var set = filters[k];
      if (k === "edgeClass" && set.size === 1 && set.has("relationship")) return;
      if (!set.size) return;
      var vals = [];
      set.forEach(function (v) { vals.push(v); });
      p.set(k, vals.join(","));
    });
    if (pathTargetId) p.set("to", pathTargetId);
    if (asOf) p.set("asof", asOf);
    if (view === "profiles" && profileCountries.length) p.set("countries", profileCountries.join(","));
    return p;
  }

  /** Called on every state change (filters, view, depth, layout, search,
   *  focus). Uses replaceState, never pushState — every intermediate state
   *  while browsing is address-bar-shareable, but none of them should be a
   *  "back" stop, the same choice the original single-entity hash made. */
  function syncUrl() {
    var p = currentStateParams();
    var qsSoFar = p.toString();
    // "view=explorer" alone does not disqualify the legacy bare form.
    // Focusing an entity has always switched to Explorer as a side effect,
    // never as part of the shareable state — #ENTITY-ID predates the view
    // switcher itself, and this is what lets a plain deep link stay plain
    // after being visited rather than rewriting itself to a longer form.
    var bareOk = focusId && (!qsSoFar || qsSoFar === "view=explorer");
    var hash;
    if (bareOk) {
      hash = "#" + focusId;
    } else {
      if (focusId) p.set("focus", focusId);
      var qs = p.toString();
      hash = qs ? "#" + qs : "";
    }
    if (location.hash !== hash) {
      history.replaceState(null, "", hash || location.pathname + location.search);
    }
    updateTitle();
  }

  /** The tab title names the view, and in the Explorer the focused entity, so
   *  screen-reader users and anyone with several tabs open can tell where they
   *  are (WCAG 2.4.2; docs/accessibility-audit-2026-10.md, roadmap #497). The
   *  Global Atlas keeps the page's own title from index.html. */
  var BASE_TITLE = "Data Initiatives Atlas";
  var VIEW_TITLES = { explorer: "Explorer", compare: "Compare", list: "List", profiles: "Countries" };
  function updateTitle() {
    var parts = [];
    if (view === "explorer" && focusId && nodeById[focusId]) parts.push(nodeById[focusId].label);
    if (VIEW_TITLES[view]) parts.push(VIEW_TITLES[view]);
    document.title = parts.length
      ? parts.join(" \u2014 ") + " \u2014 " + BASE_TITLE
      : BASE_TITLE + " \u2014 Interactive Knowledge Graph";
  }

  /** decodeURIComponent throws on a stray or truncated percent escape ("#%",
   *  "#a%E0%A4"), which a mistyped or cut-off shared link can contain. Fall back
   *  to the text as typed so the page still opens, instead of reporting that the
   *  graph could not be loaded. */
  function safeDecode(s) {
    try { return decodeURIComponent(s); } catch (e) { return s; }
  }

  /** An address with an ID that is no longer an entity: if the ID was retired
   *  (metadata/retired-ids.yaml, roadmap #1110), say what happened and where to go. */
  function showRetired(id) {
    if (!/^[A-Z0-9][A-Z0-9_-]*$/.test(id)) return;
    fetch("entities/" + encodeURIComponent(id) + ".json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (doc) {
        if (!doc || !doc.retired) return;
        var succ = doc.successor && nodeById[doc.successor] ? doc.successor : null;
        panelId = null;
        $("detail-body").innerHTML =
          '<h2 class="d-title" id="detail-title">' + esc(id) + " is no longer an entity</h2>" +
          "<p>It was " + esc(doc.reason || "retired") + " on " + esc(doc.retired || "an unrecorded date") + ". " +
          esc(doc.note || "") + "</p>" +
          (succ ? '<p>Go to <button class="rel-target" data-goto="' + esc(succ) + '">' +
                  esc(nodeById[succ].label) + "</button>.</p>" : "");
        $("detail").hidden = false;
        $("detail-body").querySelectorAll("[data-goto]").forEach(function (b) {
          b.addEventListener("click", function () { selectEntity(b.dataset.goto, false); focusDetailTitle(); });
        });
      })
      .catch(function () {});
  }

  function applyRoute() {
    var raw = safeDecode(location.hash.slice(1));
    routeWaiting = !!raw && !whole;
    if (routeWaiting) { wantRest(); return; }
    if (!raw) { refresh(); return; }
    if (raw.indexOf("=") < 0) {
      // The original plain form.
      if (nodeById[raw]) {
        if (view === "atlas") setView("explorer");
        selectEntity(raw, false);
      } else {
        refresh();
        showRetired(raw);
      }
      return;
    }
    applyStateFromParams(new URLSearchParams(raw));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

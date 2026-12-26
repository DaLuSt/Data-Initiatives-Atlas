# GitHub Pages Deployment

How the Interactive Atlas is built and published.

**Site URL:** <https://dalust.github.io/Data-Initiatives-Atlas/>

---

## Validation and deployment

Validation and deployment are deliberately separate, so an unvalidated pull
request can never reach the published site. Both run **the same checks**, one
list in `tools/check_all.py` that the shared action `.github/actions/checks`
calls, so the two cannot drift apart.

```
   Pull request                          Push to main
        │                                     │
        ▼                                     ▼
 .github/workflows/                  .github/workflows/
    validate.yml                         pages.yml
        │                                     │
  every check (check_all.py)          every check (check_all.py)
  + the schema-version rule           generate graph
  + the site in a real browser        │
        │                              build site
        ▼                                     │
    PASS / FAIL                               ▼
   (no deployment)                    deploy to GitHub Pages
```

### `validate.yml` — pull requests

Runs on `pull_request` → `main`, on `push` → `main`, and on demand
(`workflow_dispatch`). Two jobs run side by side, and both are required checks
on `main`:

- **`validate`** runs `tools/check_all.py`: the five repository checks
  (`validation/run_all.py`), every test suite that needs no network (the
  validators, the graph generator, the release tooling, the board sync, the
  LinkedIn tools, the page reader and the rest), the headline-numbers check and
  `tools/build_graph.py --check`. On a pull request it also checks that a change to
  `metadata/schema.json` carries a `schema_version` bump. Run
  `python tools/check_all.py` to do the same locally; it takes about a minute.
- **`browser`** builds the graph, serves `site/` and runs `tools/test_ui.mjs`
  in the runner's own Chrome: every view, deep links, search, filters, layouts,
  the CSV download and no console errors. The suite's two halves (`UI_SHARD`, see
  `docs/graph-development.md`) run as `browser-shard (desktop)` and `browser-shard (rest)`, each
  on a runner of its own; the required `browser` check passes only when both did. The browser
  tests run on pull requests, on runs started by hand and every night (03:17 UTC), not on a push
  to `main`, which runs `validate` only.

A new push to a pull request cancels the older run for that pull request; runs on
`main` and runs started by hand are never cancelled.

**It never deploys.** There are no `pages` permissions in this workflow at
all.

### `pages.yml` — deployment

Runs on `push` → `main` when relevant paths change, and on demand.

It re-runs the same checks *before* building, so a commit that reached `main`
with broken data fails the deploy rather than publishing a broken Atlas. It then
regenerates the graph, writes a statistics summary to the job summary, and
uploads `site/` as the Pages artefact.

The `paths:` filter covers every entity folder, `metadata/`, `tools/`,
`validation/`, `site/` and the workflow itself. A change to `progress/` or
`discovery/` does not trigger a redeploy, because it cannot change the
graph.

`concurrency: pages` with `cancel-in-progress: true` means a rapid series of
merges deploys the newest commit rather than queueing.

### The other workflows

These do not touch the deployed site.

| Workflow | What it does |
|---|---|
| `release-pr.yml` | Opens the monthly release pull request (the 1st of the month, or by hand) |
| `release-publish.yml` | After a release pull request merges: the tag, the GitHub Release and the LinkedIn draft issue |
| `linkedin-post.yml` | Posts a release on LinkedIn after the owner approves it in the `linkedin` environment |
| `project-board.yml` | Keeps the roadmap board in step with the issues |
| `fetch-pages.yml` | By hand: reads pages that only a GitHub runner can read |
| `probe-blocked-hosts.yml` | By hand: tests which blocked hosts a runner can read |

`metadata/versioning.md` describes the release workflows, `docs/roadmap.md` the board and
`docs/credentials.md` the tokens they need.

---

## One-time repository setup

GitHub Pages must be told to take its content from Actions rather than from
a branch. This is a repository setting and **cannot be done from a
workflow file**:

> **Settings → Pages → Build and deployment → Source → GitHub Actions**

Until that is set, `pages.yml` fails at the `configure-pages` step with a
message about Pages not being enabled. The site appears at
`https://<owner>.github.io/<repo>/` on the first successful deploy.

Permissions used by `pages.yml`:

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

`id-token: write` is required by `actions/deploy-pages` (v5, pinned by commit), which uses OIDC
rather than a token.

---

## What gets deployed

The whole `site/` directory as it sits in the repository, plus
`opening.json`, `graph.json`, `details.json` and the other generated files, which the workflow generates during the
build (they are not in git):

```
site/
├── index.html
├── app.css
├── app.js
├── opening.json        ← generated by the workflow, not committed
├── graph.json          ← generated by the workflow, not committed
├── details.json        ← generated by the workflow, not committed
├── og-image.png        ← the picture a shared link shows (see below)
└── vendor/
    ├── cytoscape.min.js
    ├── cytoscape.LICENSE
    └── cytoscape.VERSION
```

No build step, no bundler, no server. Everything is static, and the only
JavaScript dependency is vendored in the repository.

### What a shared link shows (roadmap #772)

`index.html` carries Open Graph and Twitter-card tags, a canonical link and a schema.org `Dataset` description
(the licence, CC0, and the two JSON files as downloads). A link pasted into LinkedIn or a chat then shows a title, a
description and `og-image.png`.

- The picture is 1200 x 630 and is committed. Its source is `docs/assets/og-card.html`; after changing the card, render
  it again with `node tools/build_og_image.mjs` (it needs a Chrome and `playwright-core`, as the browser tests do).
- The tags and the picture carry **no counts**. Sites that show a preview cache it for days or longer, so a number of
  entities in it would be wrong most of the time. `TestLinkPreview` in `tools/test_build_graph.py` checks this, that the
  picture has the size the tags state, and that the structured data parses.
- LinkedIn caches a preview per address. After a change, its Post Inspector (linkedin.com/post-inspector) fetches the
  page again; that needs the owner's LinkedIn account.
- **No `robots.txt` and no `sitemap.xml`, on purpose.** A crawler reads `robots.txt` only at the root of a host, and the
  site is a project page under `dalust.github.io/Data-Initiatives-Atlas/`, so a file there would never be read. The site
  is one page, so a sitemap would list one address, which the canonical link already states. If the site moves to its
  own domain, or entities get their own addresses, both become worth adding.

---

## Why the generated files are not committed

`site/graph.json` and `site/details.json` are build artefacts, and the
workflow regenerates them before deploying, so they are **not in git**
(they are listed in `.gitignore`). Until 2026-10-02 they were committed, for
two stated reasons, which no longer hold up:

1. *"The site works from a clone."* A fresh clone now needs one command
   first: `python tools/build_graph.py`, then
   `python -m http.server --directory site`. `docs/graph-development.md`
   already listed that build as step 2 of local development.
2. *"Graph changes are reviewable."* Each file is a single ~1 MB line of
   JSON, so a pull request "diff" of it is one unreadable line. The
   reviewable change is the entity Markdown, which is still in the diff.

What committing them actually cost was not staleness (which the old
`test_generated_graph_matches_repository` caught) but **merge conflicts**:
every pull request regenerated both files, so once any other pull request
merged first, GitHub reported "merge conflicts" and refused the merge until
the branch was updated and the files were rebuilt. Of seven pull requests
opened in parallel on 2026-10-01, every one except the first to merge hit
this, and four needed a second fix-up commit because the stale copy had been
staged before the rebuild.

The property that makes not committing safe is that the build is
reproducible. `tools/test_build_graph.py::test_build_is_deterministic`
builds twice and requires identical content apart from `generated_at`.

They are still **generated files** — see README §"No manual graph
maintenance". Nobody edits them by hand.

---

## Verifying a deployment

```bash
# Is the workflow green?
#   → repository → Actions → "Build and deploy Atlas graph"

# Is the site actually serving the current graph?
curl -sI  https://dalust.github.io/Data-Initiatives-Atlas/
curl -s   https://dalust.github.io/Data-Initiatives-Atlas/graph.json \
  | python -c "import json,sys; g=json.load(sys.stdin); print(g['generated_at'], g['stats'])"
```

`generated_at` on the live site should match the time of the most recent
deploy, not the time the file was committed.

---

## Troubleshooting

| Symptom | Cause |
|---|---|
| `configure-pages` fails: "Pages is not enabled" | The one-time setup above has not been done. |
| Deploy succeeds, site 404s | Pages can take a minute on first publish; also check the URL casing — it is derived from the repository name. |
| Site loads but the graph is empty | Neither `opening.json` nor `graph.json` could be fetched. The page shows the HTTP status in an overlay. Check the artefact contains `graph.json`. |
| Deploy did not trigger | The commit touched only paths outside the `paths:` filter. Run the workflow manually via **Actions → Run workflow**. |
| Deploy ran on a pull request | It cannot: `pages.yml` has no `pull_request` trigger. |

---

## Local preview of exactly what ships

```bash
python tools/build_graph.py
python -m http.server 8765 --directory site
```

This is byte-for-byte what the workflow uploads, minus the deployment step.

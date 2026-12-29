# Credentials that expire: `PROJECT_TOKEN` and the LinkedIn key

The automations here need a credential that GitHub cannot supply by itself, and the
credentials expire. This page is the plan for each: what breaks, how the owner
renews it, and how a failure is made visible instead of silent. Written
2026-10-08 as a plan. Section 1 is in use here. Sections 2 and 3 are about LinkedIn:
since 2026-12-29 nothing is posted from this repository, and what is left is the
script that makes the key for [dalust.me](https://github.com/DaLuSt/DaLuSt).

| Credential | For | Lifetime | Roadmap |
|---|---|---|---|
| `PROJECT_TOKEN` (classic personal access token, `project` scope) | `project-board.yml` keeps the public Project board in step with the roadmap issues | Chosen by the owner when the token was created (not readable from the repository) | [#496](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/496), 2026.12 |
| LinkedIn access token (OAuth, `w_member_social`) | Posting on LinkedIn from [DaLuSt/DaLuSt](https://github.com/DaLuSt/DaLuSt) (dalust.me). Not used in this repository | **60 days** (LinkedIn's authorization-code flow documents 60 days for access tokens) | [#515](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/515), done |

Common rules for both: the secret lives only in GitHub (*Settings → Secrets and
variables → Actions*), never in the repository, an issue, a workflow log or the
Claude environment; the **expiry date is not a secret** and is kept in a
repository *variable* beside it so a workflow can read it; and a workflow that
cannot do its job says so on a page the owner already looks at (an issue), not
only in a log.

---

## 1. `PROJECT_TOKEN` expiry plan (#496)

### What breaks, and what does not

Only the roadmap board goes stale. Releases, tags, the site, the validation
checks and the LinkedIn drafts do not use this token. Today an expired token
makes `tools/project_board.py` exit 1 (an HTTP 401 becomes a `GitHubError`), so
the *Roadmap board* run turns red; but a red scheduled run is easy to miss, and a
**missing** secret is reported as a success on purpose (the workflow does
nothing until the owner has set it up). That second case is the quiet one: a
deleted or renamed secret looks the same as "never set up".

### Decisions

1. **Expiry.** Give the token a fixed expiry (90 days is a reasonable middle:
   long enough not to nag, short enough that a leaked token dies). A token
   without an expiry removes the problem but leaves a long-lived credential with
   access to all of the owner's projects; not recommended.
2. **Record the date.** The owner stores the expiry date as the repository
   variable `PROJECT_TOKEN_EXPIRES` (`YYYY-MM-DD`). GitHub does not let a
   workflow read a token's own expiry, so this variable is the only way to know
   it in advance.
3. **Two alarms, one issue.** One open issue titled *Roadmap board sync needs
   attention* is the single place the owner is told. It is opened by the workflow
   (once, not once per run) and closed by it when a healthy run finishes.
4. **Calendar reminder.** The owner also puts a reminder in their own calendar
   14 days before the date. This is the only alarm that does not depend on the
   workflow running.

### How it works (built 2026-10-09, #496)

`tools/board_health.py` runs as a step of `.github/workflows/project-board.yml`,
before the sync, on every run (issue events, Mondays, by hand):

- **Variable `PROJECT_TOKEN_EXPIRES`** (`YYYY-MM-DD`, set by the owner): more than
  14 days away, nothing; 14 days or fewer, a warning annotation and the issue below;
  past, the run **fails** and the sync does not run; a malformed date also fails.
  Unset, a notice only (the token's expiry then cannot be watched).
- **Variable `BOARD_SYNC_ENABLED`** = `true` (set it when the board works): a missing
  `PROJECT_TOKEN` then **fails** the run. Without it, a missing secret stays the quiet
  "not set up yet" notice.
- **One issue, "Roadmap board sync needs attention".** A failing run or a token near
  expiry opens it (labelled `area:infra`, with the run link and the reason); while it
  is open, later runs add nothing, so an expired token does not produce one comment per
  issue event. A later *healthy real* run (not a dry run, token not near expiry, secret
  present) comments and closes it.
- The workflow's permission is `issues: write` for exactly those two steps; the secret
  is still passed only through `env:`. Tests: `tools/test_board_health.py`.

**Setting it up (owner, once):** in *Settings → Secrets and variables → Actions →
Variables* add `PROJECT_TOKEN_EXPIRES` (the date your token expires) and
`BOARD_SYNC_ENABLED` = `true`.

**Status (2026-10-15):** the owner has set both variables. A dry run of the workflow the same day passed its
token-health step without a warning and synced the board. The expiry date itself is not recorded in the repository.

### Rotation steps (owner, about 5 minutes; do it before the date)

1. Create a new classic token at <https://github.com/settings/tokens> with
   **only** the `project` scope and a new expiry. Copy it once.
2. *Settings → Secrets and variables → Actions → Secrets*: update `PROJECT_TOKEN`
   with the new value.
3. Same page, *Variables*: set `PROJECT_TOKEN_EXPIRES` to the new date.
4. *Actions → Roadmap board → Run workflow* with *dry_run* ticked; open the log
   and check it ends with "0 issue(s) would change" or a plausible list.
5. Delete the old token in GitHub's token settings.
6. Move the calendar reminder.

If the board has already gone stale, run the workflow once with *dry_run*
unticked; it catches up in one pass (it is idempotent).

### Longer term

A GitHub App would not expire this way, but as far as GitHub documents it an
App installation cannot be given access to a **user-owned** project; moving the
project (and probably the repository) to an organisation would allow it. Not
planned; revisit only if rotating the token every few months becomes a burden.

---

## 2. The LinkedIn key for dalust.me

All LinkedIn posts go out through [DaLuSt/DaLuSt](https://github.com/DaLuSt/DaLuSt); its `docs/linkedin.md` describes the
posting, the switch and the log. This repository keeps only `tools/linkedin_auth.py`, which makes the key. The posting
workflows and tools that were here until 2026-12-29 are in the Git history.

### Setting up the LinkedIn app (once; done in October 2026)

0. **Create a LinkedIn Page first if you have none** (an individual developer
   needs one; a registered company is not required). LinkedIn: *For Business →
   Create a Company Page*, type **Company**, free, desktop or iOS (not Android).
   Name it after the project ("Data Initiatives Atlas"), website
   `https://dalust.github.io/Data-Initiatives-Atlas/`, an industry such as
   "Technology, Information and Internet", and the Atlas logo. The box that
   confirms you may act on behalf of the organisation is true here: you own the
   project. You become the Page's super admin, so approving the app's link to it
   (which has 30 days) is yours. **The link is permanent**: an app cannot be moved
   to another Page, so pick a name you can live with. The Page is only formal
   here; posts still go to your own profile (`w_member_social`).
1. Go to <https://developer.linkedin.com/>, *My apps → Create app*. Name it
   after the Atlas; select that Page as the app's Page; upload the logo; accept
   the terms. If the portal asks you to verify the app with the Page, do it as the
   Page's admin (follow what the portal shows).
2. On the app's *Products* tab, add **Share on LinkedIn** (gives
   `w_member_social`) and **Sign In with LinkedIn using OpenID Connect** (gives
   the member's ID).
3. On the *Auth* tab, add one redirect URL. For a one-off local script,
   `http://localhost:8080/callback` is enough. Note the Client ID and Client
   Secret; the secret is a credential.
4. Run the authorisation once, on your own computer (`tools/linkedin_auth.py`,
   built 2026-10-09; see "Running the authorisation script" below). LinkedIn shows
   a consent screen asking for `openid profile w_member_social`; approve it.
5. In **DaLuSt/DaLuSt**, *Settings → Environments → linkedin* (its `docs/linkedin.md`
   says how to create it), add the secrets `LINKEDIN_ACCESS_TOKEN` and `LINKEDIN_AUTHOR_URN`
   (`urn:li:person:<id>`), and a variable `LINKEDIN_TOKEN_EXPIRES` (`YYYY-MM-DD`,
   today plus 60 days).

Do not put the Client Secret in GitHub; the access token alone is enough to post.

### Running the authorisation script

`tools/linkedin_auth.py` is built (standard library only; tests in
`tools/test_linkedin_auth.py`). It opens the consent URL with a random `state`,
receives the redirect on `127.0.0.1` only, exchanges the code for the token, reads
the member ID from the OpenID *userinfo* endpoint, and prints the token, the
`urn:li:person:…` value and the expiry date for you to paste into GitHub. It
writes nothing to disk and never prints the Client Secret.

```
export LINKEDIN_CLIENT_ID=<the Client ID from the Auth tab>
python3 tools/linkedin_auth.py        # asks for the Client Secret (hidden)
```

**In a GitHub Codespace** (or anywhere your browser cannot reach the program's
`localhost`) the script switches to paste mode by itself: it prints the LinkedIn
address, you open it in your own browser and approve, the browser then says the page
cannot be reached, and you copy that address (it starts with
`http://localhost:8080/callback?code=`) from the address bar and paste it into the
terminal. The code in it is single-use and useless without the Client Secret. Force
it with `--manual`, or force the normal receiver with `--listen`. Set the Client ID
with `export LINKEDIN_CLIENT_ID=...` in the Codespace terminal; the Client Secret
is typed at the hidden prompt. Close the Codespace afterwards (the terminal
history holds the token) and delete it if you will not use it again.

Use `--port N` if 8080 is busy (and add that redirect URL in the app). If it
reports that the token lacks `w_member_social` or that no member ID came back,
the matching product has not been added to the app (step 2).

### Renewing the key

LinkedIn's access tokens last 60 days, so about every two months: run the script again and replace the three values in
the environment `linkedin` of DaLuSt/DaLuSt. `LINKEDIN_TOKEN_EXPIRES` is set a day before the real expiry, and the log of
the posts on dalust.me warns in the last 14 days. LinkedIn's documentation says refresh tokens, which would make this
automatic, are available only to some products and partners.

### Sources

LinkedIn, *Share on LinkedIn*, *Authorization code flow* (60-day access-token
life; the consent and `state` parameters) and *Posts API* (endpoint, required
headers, `201` with `x-restli-id`, `w_member_social` and `w_organization_social`),
on Microsoft Learn, read 2026-10-08. LinkedIn changes versions and products;
re-read them when building.

---

## 3. A key for the LinkedIn Page (not used)

`tools/linkedin_auth.py --page --organization-id <number>` makes a key for posting as the Data Initiatives Atlas Page.
Nothing uses it today: neither repository posts to the Page. It needs its own LinkedIn app with the *Community
Management API*, which LinkedIn reviews and allows only on an app without other products (LinkedIn's partner support
guide, read through search on 2026-11-09). The person who approves the consent screen must be an administrator of the
Page, and the Page's number is in its admin address (`linkedin.com/company/<number>/admin/`).

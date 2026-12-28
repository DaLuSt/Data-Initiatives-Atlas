# Credentials that expire: plans for `PROJECT_TOKEN` and LinkedIn

The automations here need a credential that GitHub cannot supply by itself, and the
credentials expire. This page is the plan for each: what breaks, how the owner
renews it, and how a failure is made visible instead of silent. Written
2026-10-08 as a plan; sections 1 and 2 have since been built and are in use,
section 3 (the Page) is built and waits for LinkedIn's approval of a second app,
and section 4 (the scheduled idea posts) is built and switched off until the owner
sets it up. Each section says what its own state is.

| Credential | For | Lifetime | Roadmap |
|---|---|---|---|
| `PROJECT_TOKEN` (classic personal access token, `project` scope) | `project-board.yml` keeps the public Project board in step with the roadmap issues | Chosen by the owner when the token was created (not readable from the repository) | [#496](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/496), 2026.12 |
| LinkedIn access token (OAuth, `w_member_social`) | Posting a data release to LinkedIn after the owner approves | **60 days** (LinkedIn's authorization-code flow documents 60 days for access tokens) | [#515](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/515), 2027.01 |
| LinkedIn access token again, in a second environment (`linkedin-ideas`) | The scheduled idea posts, Saturday and one random weekday (section 4) | The same token and expiry date as the release posts | Needs the same renewal |
| LinkedIn Page access token (OAuth, `w_organization_social`, a second app) | Posting the same text to the Data Initiatives Atlas LinkedIn Page after the owner approves (section 3) | Also about 60 days | Needs LinkedIn's approval of the Community Management API first |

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

## 2. LinkedIn developer app plan (#515)

Goal: when a data release is published, the draft the workflow already writes
into a `linkedin`-labelled issue is posted to LinkedIn, **only after the owner
approves**. Until then posting by hand from the issue keeps working.

### Decision to make first: personal profile or company page

| | Personal profile | Company page |
|---|---|---|
| Permission | `w_member_social`, from the self-serve *Share on LinkedIn* product | `w_organization_social`, restricted to people with an admin-type role on the page |
| Setup | Quickest | Needs the page, a role on it, and (not confirmed) possibly LinkedIn's approval for the product; check when creating the app |
| Who the post is "from" | The owner | The Atlas |

**Recommendation:** start with the personal profile (nothing to wait for), keep
the author ID in a secret so a later move to a company page is a configuration
change plus one new permission, not a rewrite. The app form requires a LinkedIn
Page to associate the app with, even for personal posting; step 0 below creates one
for an individual developer. Check the API terms on the screen when creating the app.

### Steps for the owner (about 30 minutes, once; can be done at any time)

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
5. Add to GitHub, *Settings → Environments → New environment* named `linkedin`,
   with **Required reviewers** set to the owner. Then in that environment:
   secrets `LINKEDIN_ACCESS_TOKEN` and `LINKEDIN_AUTHOR_URN`
   (`urn:li:person:<id>`), and a variable `LINKEDIN_TOKEN_EXPIRES` (`YYYY-MM-DD`,
   today plus 60 days).

Do not put the Client Secret in GitHub unless a refresh flow needs it (see the
open question below); the access token alone is enough to post.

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
the matching product has not been added to the app (step 2). Run it again in
about 50 days to renew the token.

### How the posting works (built 2026-10-09)

- **`tools/linkedin_post.py`** posts a text-only public post to
  `POST https://api.linkedin.com/rest/posts` with the headers the Posts API requires
  (`Authorization: Bearer …`, `Linkedin-Version: YYYYMM`,
  `X-Restli-Protocol-Version: 2.0.0`) and treats `201` with an `x-restli-id` header as
  success; the link is `https://www.linkedin.com/feed/update/<id>/`. LinkedIn's
  "little text" format reserves `\ | { } @ [ ] ( ) < > # * _ ~`, so every one is
  escaped with a backslash except a `#` that starts a hashtag (`#opendata`; `#459` is
  text). Over 3,000 characters, a malformed author ID or an expired token is refused
  before anything is sent. HTTP is injectable and the tests use a fake LinkedIn.
- **`.github/workflows/linkedin-post.yml`** runs in the environment `linkedin`, so it
  waits for you (the required reviewer) to approve each run. It reads the issue
  "Post data release X on LinkedIn" **after** the approval, so edits you make to the
  draft while it waits are what is posted. On success it comments the link, labels the
  issue `linkedin-posted` and closes it. On failure it comments, leaves the issue open
  and says to post by hand. A closed or already-posted issue is skipped, so a re-run
  cannot post twice. Only this workflow's posting step sees the secrets.
- **API version.** LinkedIn only supports each monthly version for about a year (the
  October 2025 one is sunset on 15 October 2026). The tool uses last month's version
  unless the variable `LINKEDIN_API_VERSION` (`YYYYMM`) is set; if LinkedIn answers
  "426" or says the version is not active, set that variable to a current one.

### Status (2026-10-13)

It is switched on and the posting step works: the owner ran *Post release on LinkedIn* by
hand for release 2026.10.3 (a dry run, then a real run, both approved in the `linkedin`
environment), the post went out, and the owner confirmed it works. `LINKEDIN_POST_ENABLED`
is set. **Not yet seen:** the automatic start after a release is published; the first
release after 2026-10-13 is its first test (the job's first automatic attempt failed on a missing
PyYAML and was fixed in #624). The token expires on **2026-12-06**; renewing it is roadmap #578.

**Since 2026-12-25, at most one release post every three months** (the owner's request: LinkedIn is for the prepared
posts, with facts and insights, not for the latest figures). `release-publish.yml` asks `python tools/release.py
linkedin-due` and opens a draft issue only when the last draft, posted or not, is at least three months old; the last one
was 2026-12-02, so the next can come from 2027-03-02. A release without a draft starts no approval: the first job, `check`,
runs outside the protected environment and stops there. To post sooner, open the draft issue by hand and run the workflow.

### Switching it on (the steps used)

1. In the environment `linkedin` you should have the secrets `LINKEDIN_ACCESS_TOKEN`
   and `LINKEDIN_AUTHOR_URN` and the variable `LINKEDIN_TOKEN_EXPIRES` (done).
2. **Try it without posting:** *Actions → Post release on LinkedIn → Run workflow*
   with the latest release (for example `2026.10.2`) and *dry_run* ticked. Approve the
   run when GitHub asks; the log shows exactly what would be posted.
3. **First real post:** run it again with *dry_run* unticked, read the draft in the
   issue first (edit it if you like), approve, and check your profile. The first real
   post is the first real test; you can delete it on LinkedIn if something is wrong.
4. **Automatic from then on:** add the **repository** variable
   `LINKEDIN_POST_ENABLED` = `true` (*Settings → Secrets and variables → Actions →
   Variables*). After each release is published, the workflow starts and waits for your
   approval, when that release has a draft. Delete the variable to switch it off.

### The 60-day token

LinkedIn issues access tokens with a 60-day life, so an ordinary app needs the
owner to authorise again about every two months. Plan:

- `LINKEDIN_TOKEN_EXPIRES` (set by `tools/linkedin_auth.py`, a day before the real
  expiry) is read when posting: within 14 days the run's log carries a warning, and
  after it the tool refuses to post and says to run `tools/linkedin_auth.py` again.
- A `401` from LinkedIn is reported on the issue in the same words, and the post is
  left for the owner to make by hand.
- Re-authorising is the owner's 5-minute step 4–5 above.
- **Open question for the build:** the token response may also carry a refresh
  token. LinkedIn's documentation says refresh tokens are available only to some
  products and partners; check what the Atlas's app receives. If it gets one,
  the job could renew the token itself and the reminder becomes a fallback; if
  not, the manual renewal above stays.

### Decision and alternatives considered

**Decided 2026-10-09: the owner's own LinkedIn developer app, as above.** It costs
nothing, keeps the account and the approval step inside GitHub, and needs a
re-authorisation about every 60 days.

Considered and set aside:

- **Metricool** (connected to Claude on 2026-10-09). Its free plan does not
  include LinkedIn; connecting LinkedIn needs a paid plan (Starter, about $20 a
  month on annual billing, per Metricool's own pricing page). The connection
  would also have needed a scheduled Claude session rather than a GitHub workflow.
  The connector can stay connected or be removed; nothing here depends on it.
- **Buffer, free plan.** Can schedule LinkedIn posts (3 channels, 10 queued posts
  per channel, per Buffer's published limits), but no Buffer connector is
  available to a Claude session, so the text would be pasted in by hand and
  nothing is automated.
- **A no-code connector (Zapier, Make).** Quicker, but it gives a third party
  access to the owner's LinkedIn account and has free-tier limits that were not
  checked.
- **Posting by hand** from the draft issue. Free and works today; this stays the
  fallback whenever the token has expired.

Posting without the approval step is excluded for the release posts: a LinkedIn post
is public and cannot be fully retracted. The one exception, decided 2026-11-13 at the
owner's request, is the scheduled idea posts (section 4), whose review happens when the
text is merged and which can be held or switched off.

### Sources

LinkedIn, *Share on LinkedIn*, *Authorization code flow* (60-day access-token
life; the consent and `state` parameters) and *Posts API* (endpoint, required
headers, `201` with `x-restli-id`, `w_member_social` and `w_organization_social`),
on Microsoft Learn, read 2026-10-08. LinkedIn changes versions and products;
re-read them when building.

---

## 3. The LinkedIn Page pipeline (second release post)

The release workflow already posts the release text to the owner's **profile** (section 2). A second, independent
pipeline posts **the same text** to the **Data Initiatives Atlas Page**. It is built and switched off: it does
nothing until the owner has the Page's own app approved by LinkedIn and has added its secrets (below).

### What was built (2026-11-09)

- **`.github/workflows/linkedin-page-post.yml`**, "Post release on LinkedIn Page". Same shape as the profile workflow:
  it finds the issue "Post data release X on LinkedIn", reads its first ` ```text ` block *after* the approval (so
  the owner's edits to the draft are what both the profile and the Page get), and posts it. It runs in its own GitHub
  Environment, **`linkedin-page`**, so it has its own required reviewer, its own approval and its own secrets. The
  automatic path (after "Publish release" succeeds) runs only when the repository variable
  **`LINKEDIN_PAGE_POST_ENABLED`** is `true`; by hand (*Actions → Post release on LinkedIn Page → Run workflow*) it is a
  dry run unless unticked.
- **How it differs from the profile workflow.** It never closes the issue (the profile post does). It records its own
  post with the label `linkedin-page-posted` and a comment, and it skips only when that label is there, so it works on an
  issue that the profile post has already closed, and the two never block each other. Both can wait for their own
  approval at the same time.
- **`tools/linkedin_post.py post --page`** posts in the name of `urn:li:organization:<number>` with the Page's own
  variables (`LINKEDIN_PAGE_ACCESS_TOKEN`, `LINKEDIN_PAGE_URN`, `LINKEDIN_PAGE_TOKEN_EXPIRES`), and its error messages
  name the Page's permission and environment instead of the profile's. The request is the same Posts API call as for
  the profile (`POST https://api.linkedin.com/rest/posts`), with the Page as `author`.
- **`tools/linkedin_auth.py --page --organization-id <number>`** runs the authorisation for the Page's app: it asks
  for `w_organization_social` only, looks nothing up (no OpenID product is needed, the Page's number is given) and
  prints the three values for the environment `linkedin-page`. The person who approves the consent screen must be an
  administrator of the Page.

### Why a second app and a second environment

LinkedIn's partner support guide (read through search on 2026-11-09, on Microsoft Learn) says the Community Management
API, the product that carries `w_organization_social`, must be the **only product on its developer app**; an app that
already has *Share on LinkedIn* cannot add it. The Page therefore needs a **new app**, a separate token and a separate
environment. Keeping the profile and the Page apart also means that if one token expires or one app is refused, the other
pipeline keeps working.

### What only the owner can do (the part that may not succeed)

1. **Get access.** Create a new LinkedIn developer app for the Page (associated with the Page, verified by a Page
   administrator) and request the **Community Management API** on it. LinkedIn reviews that request. Search results
   citing LinkedIn's migration guide say these APIs are available only to **registered legal organisations for
   commercial use cases** and that a Development tier (limited calls, to be used within twelve months) comes before a
   Standard tier; that was not read from LinkedIn's pages directly and LinkedIn changes it, so read the current terms
   before applying. An unfunded open-data project may not qualify. If LinkedIn refuses, the pipeline stays off and
   the Page is posted to by hand from the same draft issue (`docs/linkedin-page-posts.md`), which loses nothing.
2. **Add the app's redirect URL** `http://localhost:8080/callback` and run, on your own computer (or in paste mode in a
   Codespace, as in section 2): `export LINKEDIN_CLIENT_ID=<the Page app's Client ID>` then
   `python tools/linkedin_auth.py --page --organization-id <the Page's number>`. The Page's number is the one in the
   Page's admin address when you are signed in as an administrator (it looks like `linkedin.com/company/<number>/admin/`; check it on your own Page).
3. **In GitHub**, *Settings → Environments → New environment* named `linkedin-page`, with yourself as a required
   reviewer; add the secrets `LINKEDIN_PAGE_ACCESS_TOKEN` and `LINKEDIN_PAGE_URN` and the variable
   `LINKEDIN_PAGE_TOKEN_EXPIRES` that the script prints.
4. **Try it without posting:** *Actions → Post release on LinkedIn Page → Run workflow* for the latest release,
   dry run ticked; approve it in the `linkedin-page` environment. The run's summary shows the text.
5. **Post once for real** by unticking dry run (the first real post is the test; the Page's post can be deleted on
   LinkedIn if something is wrong), then set the repository variable `LINKEDIN_PAGE_POST_ENABLED` to `true`. From then on
   every release opens one approval for the profile and one for the Page.

### The 60-day token

Same as section 2: the token lasts about 60 days; `LINKEDIN_PAGE_TOKEN_EXPIRES` is a day early; the poster warns in
the last 14 days and refuses to post after the date, saying to run `tools/linkedin_auth.py --page` again. A `401` is
reported on the issue in the same words and nothing is posted.

### Not verified

No post has been made to a Page, because no Page app exists yet: the code is tested against a fake LinkedIn (the same
way as the profile poster was before its first real post), not against LinkedIn. The one assumption not confirmed from
a LinkedIn page read directly is that a Page post uses the same `POST /rest/posts` call with an organization `author`;
LinkedIn's Posts API documentation lists `w_organization_social` for it (section 2, Sources).

---

## 4. The scheduled idea posts (Saturday and one random weekday)

> **Switched off on 2026-12-29, at the owner's request.** The schedule is removed from the workflow, so the variable
> `LINKEDIN_IDEAS_ENABLED` no longer starts anything. The owner's regular posts come from the queue in
> [DaLuSt/DaLuSt](https://github.com/DaLuSt/DaLuSt), about all the owner's work, with some Atlas posts among them. A
> manual run still works. The text below describes how it worked while it was on.

Twice a week the owner's LinkedIn profile gets one of the **idea posts** in section 3 of
`docs/linkedin-page-posts.md`: every Saturday, and on one weekday (Monday to Friday) drawn at random for each
week, at a random time between 16:00 and 20:00 (Europe/Amsterdam). Until 2026-11-22 it was Tuesday and Thursday,
08:00 to 22:00; changed at the owner's request. Since 2026-12-20, also at the owner's request, nothing is
posted on a Dutch public holiday (New Year's Day, Good Friday, Easter Monday, King's Day, 5 May, Ascension Day,
Whit Monday, Christmas Day and Boxing Day): a posting day that falls on one moves to the next day that is neither a
holiday nor already a posting day, Sundays included. The list is `holidays()` in `tools/linkedin_ideas.py`. Since 2026-12-25 these
posts are the only regular ones, and they carry facts and insights about the data world, not counts of what the Atlas holds
(`tools/test_linkedin_ideas.py` checks it); the content agent's brief is `.claude/agents/content.md`. Built 2026-11-13; **switched off** until the steps below are done.

### How it works

- **`.github/workflows/linkedin-ideas.yml`**, "Post an idea on LinkedIn". Every day it wakes
  every 15 minutes between 14:00 and 18:45 UTC (16:00 to 19:45 in Amsterdam in winter, later in summer). Its first job, `decide`, has no secrets and no environment: it asks
  `tools/linkedin_ideas.py` whether the day's time has passed and which post is next. Only when a post is due does
  the second job, `post`, start, in the GitHub Environment **`linkedin-ideas`**, and call the same
  `tools/linkedin_post.py` that the release posts use.
- **The random day and time.** A cron cannot pick either. The tool draws the week's second day (Monday to Friday)
  from a hash of the ISO week, and one minute from 16:00 to 19:44 for each date from a hash of the date, so every
  wake-up agrees on both without keeping state. The draw stops at 19:44 so that the next 15-minute wake-up, at the
  latest 19:45, still posts before 20:00. GitHub starts scheduled runs late at busy times, so a post goes out up to
  some minutes after its drawn time, never before. GitHub can also start runs hours late or drop most of them: in
  the week of 23 November 2026 only one run a day started, around 23:30 local time, so the first two posts were
  missed. Since then a run that starts after 20:00 on a posting day with no attempt yet still posts ("catching
  up", until midnight local time), and a second schedule wakes the workflow at 19:37, 20:37 and 21:37 UTC, still
  the same day in Amsterdam in summer and winter time. A day with no run at all before midnight has no post; a
  manual run ("Run workflow", dry run off) posts the next one at once. The run summary shows the week's two days
  and the day's drawn time.
- **The queue.** The posts in the file, in order, skipping the ones already posted and the ones on hold. A post is
  on hold when the lines under it include one that starts `*Check before posting` or `*Hold`: that is how a post
  whose facts go stale, or one you want to pull, stays out of the rotation (53 of the 66 are in it since 24 November 2026, to the end of
  May 2027). The text is read from the file on `main` at the moment of posting, so an edit that is merged
  before then is what goes out.
- **The log.** One issue, "LinkedIn idea posts: log" (label `linkedin-ideas`), created by the first run. Each attempt
  adds one comment: `Posted idea post N on YYYY-MM-DD: <link>` or `Failed idea post N on YYYY-MM-DD: <why>`. The next
  post is chosen from these comments, and only comments by the Actions bot and by you count. There is at most one
  attempt a day: after a failure nothing more is tried until the next posting day, so a broken token
  produces one comment and not one every 15 minutes. To skip a post, comment `Posted idea post N on <today>: by hand`
  as yourself.
- **No approval per post.** A post at a random time cannot wait for someone to click, so this pipeline has no required
  reviewer (the release posts keep theirs, section 2). The review moved to the content: a post is read by you when
  it is merged into the file, it can be held with one line, the variable below switches the whole thing off, and the
  environment is restricted to `main` so that a branch cannot post. A LinkedIn post is public and cannot be fully
  retracted, so read the file once before switching on, and again when you add posts.

### Switching it on (about 10 minutes, once)

1. In GitHub, *Settings → Environments → New environment* named `linkedin-ideas`. Under *Deployment branches*
   choose *Selected branches* and add `main`. **Do not add a required reviewer.**
2. In that environment add the same values as in `linkedin`: the secrets `LINKEDIN_ACCESS_TOKEN` and
   `LINKEDIN_AUTHOR_URN` and the variable `LINKEDIN_TOKEN_EXPIRES` (and `LINKEDIN_API_VERSION` if you set one). A
   secret in one environment is not visible in another, which is why they are copied.
3. **Try it without posting:** *Actions → Post an idea on LinkedIn → Run workflow*, dry run ticked (the default). A
   manual run ignores the day and the time and shows, on the run's summary page, the next post and its text; it
   creates the log issue if there is none and writes nothing to it.
4. Read the posts that are not on hold (`python tools/linkedin_ideas.py queue` lists them), then set the repository
   variable `LINKEDIN_IDEAS_ENABLED` to `true` (*Settings → Secrets and variables → Actions → Variables*). The next
   posting day after the drawn time, the first post goes out. Set it to anything else, or delete it, to stop
   at once.

### Limits and what is not built

- It posts to the **profile** only. The Page needs its own app, token and environment (section 3); once those exist a
  Page variant can be added to this workflow in the same way, and nothing here blocks it.
- It posts **text only**: no image, no link preview. LinkedIn tends to reach fewer people with a link in the text;
  the posts say where to look without forcing it.
- The 15-minute wake-ups show up as many short runs every afternoon in the Actions tab (the `decide` job
  ends in seconds). With the variable off they do not run at all.
- Not tested against LinkedIn: the code, the draw, the queue and the workflow's shape are tested offline
  (`tools/test_linkedin_ideas.py`); the posting step is the one already used for the release posts.

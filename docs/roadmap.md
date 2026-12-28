# Roadmap

The roadmap is a set of **GitHub issues labelled `roadmap`**, shown on the
public **[Atlas roadmap board](https://github.com/users/DaLuSt/projects/1)**, with each item aimed at a **data
release**. It sits beside,
not instead of, the repository's research notes:

| Where | What it holds |
|---|---|
| **Roadmap issues** (label `roadmap`) | A deliverable someone could finish in a few pull requests, with an outcome and an owner-visible status |
| `progress/backlog.md` | The detailed batch-by-batch plan and the reasoning behind it (history, not status) |
| `discovery/unresolved.md` | Open questions about existing entities; never guess to close one |
| `discovery/candidates.md`, `research-queue.md` | Unsourced leads and scoped research leads |

An issue links to the note it comes from; the note does not need to link back.

## Labels

`roadmap` on every item, plus one area label:

| Label | For |
|---|---|
| `area:data` | New or corrected entities and relationships |
| `area:site` | The interactive site and its features |
| `area:schema` | The data model (a schema version bump, see `metadata/versioning.md`) |
| `area:research` | Sourcing and verification work, including re-verification |
| `area:infra` | Tooling, CI, releases |

## Milestones are data releases

A milestone is named after the month it is aimed at, in the form the data
release uses (`2026.11`). The release that month closes the milestone. An item
with no milestone is not scheduled. Moving an item between milestones is how the
plan changes; there is no other schedule.

## The board

The [Project board](https://github.com/users/DaLuSt/projects/1) has four columns, the values of its **Status** field:
**Backlog** (not scheduled), **Next** (aimed at the coming release),
**In Progress** and **Done**, plus a second view, a table grouped by milestone,
named *By release*. The board's built-in workflows move an issue to *Done*
when it closes and add new `roadmap` issues to *Backlog*.

A workflow keeps it in step with the issues (next section). It was set up by
the owner on 2026-10-07 and made public. Setting one up is a few
minutes in the GitHub UI: Projects v2 can only be created through GitHub's
GraphQL API or the web UI, and the agent's environment blocks GraphQL and every
path outside this repository. The steps, for rebuilding it:

1. <https://github.com/DaLuSt?tab=projects> → *New project* → *Board* → *Atlas roadmap*.
2. *Settings → Status*: rename *Todo* to *Backlog*, add *Next* after it, keep
   *In Progress* and *Done*.
3. *Workflows*: *Item added to project* → Status *Backlog*; *Item closed* → Status
   *Done*; *Auto-add to project* → this repository, filter
   `is:issue label:roadmap`.
4. Add the issues that already exist (auto-add only catches new ones): *+ Add item*,
   paste `repo:DaLuSt/Data-Initiatives-Atlas label:roadmap is:open`, select all.
5. *New view → Table*, group by *Milestone*, name it *By release*.
6. Optionally make the board public and link it to the repository.

### Automatic sync

`.github/workflows/project-board.yml` runs `tools/project_board.py` whenever a
`roadmap` issue is opened, closed, reopened, labelled, unlabelled or moved to
another milestone, and every Monday as a safety net. One run:

- adds every `roadmap` issue that is not on the board yet;
- sets **Status** to *Done* for a closed issue, and to *Backlog* for an open one
  that has no status; *Next* and *In Progress* are the owner's choices and are
  never overwritten;
- sets **Start date** (first day of the milestone's month) and **Target date**
  (the milestone's due date), which is what the Roadmap (timeline) layout draws
  bars from; an issue with no milestone keeps the dates it has;
- creates the two date fields if the board lacks them.

It never removes an item and never edits an issue. The agent cannot do this
itself, because its environment blocks GraphQL; the workflow runs on GitHub's
side.

**One-time setup (owner).**

1. Create a *classic* personal access token with the `project` scope only
   (<https://github.com/settings/tokens>; a user-owned project cannot be edited
   with the built-in `GITHUB_TOKEN` or a fine-grained token). Give it an expiry
   and note the date: when it expires the workflow fails and the board stops
   updating.
2. Store it as a **repository secret** named `PROJECT_TOKEN` (repository
   *Settings → Secrets and variables → Actions → New repository secret*), not in
   the Claude environment.
3. *Actions → Roadmap board → Run workflow* with *dry_run* ticked and read the
   log. It lists what it would change and changes nothing.
4. Run it again with *dry_run* unticked. After that, events keep it current.

The token expires: the plan for renewing it and for noticing a failure is in
[`credentials.md`](credentials.md) (issue #496). Until the secret exists the workflow succeeds and does nothing. Then, in the
board, add a view with the *Roadmap* layout and set its start and end to
**Start date** and **Target date**. Views are not available through the
workflow's token.

## The plan at a glance (28 December 2026)

The live version is the milestones and the board; this table ages. Each month is one data release.

| Release | Open items |
|---|---|
| **2027.01** | #1118 data.europa.eu's answer to the harvesting request |
| **2027.02** | #1197 MCP server, step 1: where it runs and which data it reads (owner's decision) |
| **2027.03** | #1263 national data governance and data-sharing laws; #1110 persistent identifiers (the redirect domain is the owner's step); #1198 and #1199 MCP server, steps 2 and 3 |
| **2027.04** | #1093 access-to-information laws: 111 of 204 countries and territories have one in the Atlas; #1200 to #1202 MCP server, steps 4 to 6 |
| **2027.05** | #1094 statistics: 112 of 204 have an office and 104 a law |
| **2027.06** | #1095 data protection laws: 164 of 204 have one |
| **2027.08** | #1096 the re-verification wave of August and September 2027 |
| no release | #1196 the MCP server plan; #1264 the board token, which expires on 7 January 2027 (owner); #809 the log of LinkedIn posts |

The counts are those of `tools/build_profiles.py` on 28 December 2026.

## The plan as it stood on 2026-10-24 (history)

Everything named in this section is closed, except the items that are also in the table above.


This is a reading of the milestones on one day, to show roughly what is aimed at
which release. The live version is the milestones and the board; this table ages.
Each month is one data release. The country groups (the `Next countries` items under
#451) are a placeholder pace of one group per month: they are the part of the plan
most likely to move. From 2027.01 the plan also adds the regional layer (#539, the 22 UN
sub-regions, two per month, ending 2027.11): each sub-region's regional bodies and
instruments, not the country anchors. A month with many items is not a promise that all of them fit.

**Done so far (39 items, 2026-10-07 to 2026-10-24):** the first release and the board (#443, #444);
CSV export and the Explorer fix (#445, #447); the backlog reconciled (#448); the constitutional-rank gaps and the
founding-six date (#449, #533); the consistency checks (#461) and the move of the generator-only checks into the
validators (#528); the Dutch registers (#458, #536); the eIDAS cluster (#534); the EU and UN links (#537); the
Node 24 actions, the data-correction form and the same checks for deploys (#493, #494, #529); the blocked sources
read on runners (#495); the browser tests (#526); successor links (#527); automatic LinkedIn posts (#515); the
types decision (#499); load time (#507); the release review (#498); the Directorates-General (#509); the hover card with an entity's core information (#640); the board token's expiry plan (#496); the age rule and report for `last_verified` (#510); thin domains (#450, built environment stays at 2 countries and is recorded in `discovery/candidates.md` C9); country group 2 (#471, two countries unreadable: row #237); and the regional items for Western, Northern, Southern and Eastern Europe and Northern America (#540 to #544, closed with what could not be read in row #256); and the regional items for Southern Africa, Central Asia, Eastern Asia, South-eastern Asia and Australia and New Zealand (#552, #554, #556, #557, #558, closed with what could not be read in row #271); and, on 2026-11-01, #460 (coverage gaps, row #273), #459 (UK gaps, row #280), the regional items for South America, Central America, the Caribbean, Northern, Western, Eastern and Middle Africa, Western Asia, Southern Asia, Melanesia, Micronesia and Polynesia (#545 to #551, #553, #555, #559 to #561, closed with what could not be read in rows #265 and #274 to #279), #470 and #478 (country groups 1 and 9, every country looked at; what could not be read is in rows #236 and #248), and on 2026-11-06 #472 and #476 (country groups 3 and 7, every country looked at; what could not be read is in rows #238 and #242).
Part of #500 (what `country` means) and of #508 (the Country filter, the overview as the first screen, and the force layout stored at build time) is done; the rest of each is below. The country groups have each had a first slice; how many of the 193 UN member states still have no anchor is in `discovery/candidates.md` C10 (it was 97 anchors on 2026-10-16, about 114 a day later, 148 on 2026-11-01 and 167 on 2026-11-08). The groups' issues stay open for the countries whose laws could not be read.

| Release | Data and research | Site and tooling | Decisions and schema |
|---|---|---|---|
| **2026.11** | #446 English names for the last records; #459 UK gaps | #578 renew the LinkedIn token |  |
| **2026.12** | | | |
| **2027.01** | #470 countries, group 1 |  |  |
| **2027.02** | #535 Germany's § 91a question |  |  |
| **2027.03** | regions: #545 S America; #472 countries, group 3; #460 coverage gaps; #501 standards bodies |  |  |
| **2027.04** | regions: #546 C America and #547 Caribbean; countries, group 4 (#473 closed 2026-12-09) |  | #506 multilingual names |
| **2027.05** | regions: #548 N Africa and #549 W Africa; #474 countries, group 5 |  |  |
| **2027.06** | regions: #550 E Africa and #551 Middle Africa; #475 countries, group 6 | #508 the site at 200 countries |  |
| **2027.07** | regions: #553 W Asia; #476 countries, group 7 |  |  |
| **2027.08** | regions: #555 S Asia; #477 countries, group 8 |  |  |
| **2027.09** | #478 countries, group 9 |  |  |
| **2027.10** | regions: #559 Melanesia; #479 countries, group 10 |  |  |
| **2027.11** | regions: #560 Micronesia and #561 Polynesia; #480 countries, group 11 |  |  |
| **2027.12** | #481 countries, group 12 |  |  |
| **2028.01** | #482 countries, group 13 |  |  |
| **2028.02** | #483 countries, group 14 |  |  |

**Added by the repository scan of 2026-11-13, not yet scheduled (no milestone):** #767 Wikipedia citations; #768
summarised reads; #769 country index pages and a check for them; #770 national laws with no body attached; #771 EU
core instruments the Atlas lacks (leads in `discovery/research-queue.md`); #772 link previews and discoverability;
#773 workflow hardening; #774 graph depth; #775 dates of entry into force. The scan itself is
`docs/repo-scan-2026-11.md`.

**Done ahead of schedule on 2026-12-04:** #457 (vocabulary decisions: `subject-to`, schema 1.2.0; partial
implementation and infringement stages declined), #513 (no schema 2.0 for now, `metadata/versioning.md`) and #512
(the JSON-LD export, `site/atlas.jsonld`, #1006). #497's automated pass now runs in CI (#1005); its emulated manual checks
were done on 2026-12-09 (below). #511 has the World Bank Group, the ADB and the EIB; the other banks wait on a readable data
programme.

**Closed ahead of schedule on 2026-12-09 (owner's decisions):**
- The quarterly re-checks #502 to #505: the early passes of October to December 2026 count as the Q1 pass. The items still waiting on an event are rows #90, #91, #117, #154, #294 (Swiss e-ID Act) and #295 (Polish Tribunal case K 19/26), each with its own next-check month (`discovery/unresolved.md`, "Waiting on an event").
- #500 (data spaces): each pair has a recorded "no stated relationship" (rows #43, #66, #120, #124, #125, now `Settled`).
- #511 (UN system and development banks): the scope rule is in `metadata/ontology.md` §6; the IMF, the AfDB and the IDB answer 403 (row #168).
- #539 (the regional layer): every sub-region has had a pass; what could not be read is in rows #244 to #279.
- #473 (country group 4): only the DPRK is left, and #451 tracks it.
- #451 (the country groups, umbrella): every UN member state has a verified anchor and all but the DPRK a first sourced entity; the DPRK waits on a readable source in row #239.
- #497 (accessibility audit): the manual checks a browser can emulate were run and their eight findings fixed (`docs/accessibility-audit-2026-12.md`); a real screen reader, Firefox and Safari moved to #452.
- #452 (real visitors and devices): closed by the owner; several people have used the site on different platforms and said it works, and they report problems as they find them. No structured sessions were held.

**Added on 2026-12-11 (from coverage counts and the site's size budget):**

| Release | Item |
|---|---|
| **2027.01** | #1088 the EU and EEA data protection layer (Bulgaria, Cyprus, Lithuania and Romania's GDPR laws; Hungary's GDPR link; 13 authorities with no `governed-by`); #1089 the G20 data protection laws (Indonesia, Saudi Arabia, Türkiye, Russia); #1090 the load budget at 1,600 entities (`graph.json` at 79%, `details.json` at 83% of budget); #1091 the owner's decision on non-UN anchors, starting with Taiwan (C15) — done 2026-12-19: the own-law rule, Taiwan anchored; Hong Kong and Macao wait on readable sources (C17) |
| **2027.02** | #1092 a report of repeals and replacements from the official legal databases with machine-readable access |
| **2027.03** | #1263 national data governance and data-sharing laws (added 2026-12-24; 58 laws, policies and strategies added, list in row 305) |
| **2027.04** | #1093 access-to-information laws (99 countries on 2026-12-23) |
| **2027.05** | #1094 national statistics offices and their laws (102 countries with an office and 90 with a law on 2026-12-23) |
| **2027.06** | #1095 a data protection law for every country that has one (about 108 of 202 anchors now) |
| **2027.08** | #1096 the re-verification wave: 187 entities verified in August 2026 and 293 in September 2026 reach 12 months |

The counts come from matching entity names and descriptions on 2026-12-11; each item's first step is an exact list.

**Added on 2026-12-12 (from a review of the site, measured in a headless browser and on the live site):**

| Release | Item |
|---|---|
| **2027.01** | #1098 search that matches every word and ignores accents (`data governance brazil` and `proteccion de datos` find nothing today); #1099 the phone layout (header and footer take 40% of an iPhone 13 screen) |
| **2027.02** | #1100 each entity's research notes and source dates in the detail panel, loaded per entity (they are not in `details.json`); #1101 what's new (recent additions, date columns in the List view, a feed, how current the data is); #1102 citable, downloadable releases (`CITATION.cff`, release files, a DOI) |
| **2027.03** | #1103 indexable entity pages, `sitemap.xml` and `robots.txt` (both 404 on the live site) |
| **2027.04** | #1104 country profiles, side by side |
| **2027.06** | #1105 a time view: the Atlas as of a date, and timelines |

#1100 and #1103 can share one generator of per-entity files, which also keeps `details.json` within its budget (#1090).

**Added on 2026-12-13 (from the FAIR scan, `docs/fair-scan-2026-12.md`):**

| Release | Item |
|---|---|
| **2027.01** | #1107 licence, build commit and source dates in every published file (R1.1, R1.2); #1108 an automated FAIR assessment at each release |
| **2027.02** | #1109 the `atlas:` vocabulary published at its namespace, which returns 404 today (I1, I2) |
| **2027.03** | #1110 persistent, resolvable identifiers per entity and tombstones (F1, A1, A2); #1111 a DCAT-AP description and registration in dataset catalogues (F4) |
| **2027.04** | #1112 official external identifiers on entities: CELEX, ELI, ISO 3166 (I3) |
| **2027.05** | #1113 the vocabulary mapped to ELI, ORG, DCAT, SKOS and PROV (I2, R1.3) |

The scan also points at items already filed: #1100 (notes in the exports, F2), #1102 (archived releases and a DOI, F1 and A2) and #1103 (sitemap, F4).

**Done on 2026-12-13:** #1090 (the load re-measured at 1,585 entities; `details.json` would have hit its budget at
about 1,830), #1098 (search: every word, accents ignored), #1099 (the phone footer folds to one line), #1100 (each
entity's sources, evidence and research notes in `site/entities/<ID>.json`; `details.json` 836 → 239 KB gzipped),
#1107 (licence, build commit and source dates in every file) and #1108 (FAIR-Checker baseline 18/24 and a monthly
check). Part of #1111: the DCAT-AP 3.0.1 description is published and validated; the owner chose data.europa.eu and
#1118 waits on its reply. Part of #1088 (seven of 13 authorities linked) and #1089 (Türkiye, Indonesia, Saudi
Arabia added; Russia left); what is left is in rows #296 and #297. #1100 was moved from 2027.02 to 2027.01 by the
owner's decision because of the `details.json` budget.

**Done later on 2026-12-13:** #1109 (the `atlas:` vocabulary published at its namespace), #1103 (a static page per
entity, `sitemap.xml`, `robots.txt`; submit the sitemap in Search Console, since robots.txt only counts at a domain's
root), #1102 (`CITATION.cff`, CSV exports, data files attached to each release from the next one; a DOI waits on
connecting Zenodo), #1101 (added dates from git, date columns, an Atom feed, "data as of" in the footer) and #1092 (a
monthly check of EU and Brazilian legal status against the Atlas; first run found no disagreement). Part of #1110
(retired IDs keep answering; the persistent redirect domain is the owner's step) and of #1113 (close matches to ELI,
ORG and DCMI Terms). FAIR-Checker still scores 18/24: its two zeros wait on a persistent identifier or DOI and on
external identifiers (#1112).

**Done on 2026-12-14, ahead of 2027.04:** #1104 (a Countries view: up to four countries side by side, by category,
sorted by rule in `tools/build_profiles.py` into `site/profiles.json`; an empty cell says "Not in the Atlas yet"). Part of #1112: an
optional `identifiers` field (schema 1.3.0); 66 EU acts carry their CELEX number and ELI, read from the EU
Publications Office, and every country anchor in the UN M49 table its ISO 3166-1 code, in the panel, the entity
pages, the CSV and the JSON-LD. The monthly legal-status check (#1092) now uses these numbers: it had taken the
first CELEX number in each entity's sources, which for five entities was another act's. National ELIs followed on
2026-12-19 for 42 laws in eight countries; source-stated Wikidata matches remain. #1113 done on 2026-12-19: the domains published as a SKOS concept scheme with 14 checked EuroVoc matches, and DCAT and PROV-O decided against for entity types and provenance, with the reasons in `metadata/relationship-types.md` §2.9. #1095 continued on 2026-12-19: the data protection laws of Georgia, Ukraine (with the Verkhovna Rada Commissioner for Human Rights as supervisor) and Mauritius (with its Data Protection Office). Ukraine's (2011), Malta's (2008) and Slovakia's (2000) access-to-information laws were added for #1093 the same day. For #1094, Greece's Law 3832/2010 and ELSTAT. Later the same day, cybersecurity laws for Finland, Sweden, Norway, Denmark, Italy, Slovakia and Ukraine (six of them linked to the NIS 2 or NIS Directive they implement), with Finland's National Cyber Security Centre, Italy's ACN and Slovakia's NBÚ. Austria's NISG 2026 (marked in the Federal Law Gazette as transposing NIS 2) with its Federal Office for Cybersecurity, and the US CISA Act of 2018 with CISA, followed the same day. So did Sweden's Cybersecurity Ordinance (2025:1507), which makes FRA the NIS 2 single point of contact and CSIRT, and Italy's statistics decree (D.Lgs. 322/1989) as ISTAT's legal basis; then Malta's NIS 2 order (S.L. 460.41) with its Critical Infrastructure Protection Department, and Mexico's Secretaría Anticorrupción y Buen Gobierno as the authority under its 2025 data protection laws. The same day: Canada's Critical Cyber Systems Protection Act (assented 15 June 2026, not yet in force), Australia's Cyber Incident Review Board, Korea's KISA, and Denmark's order naming the NIS 2 competent authorities with Styrelsen for Samfundssikkerhed. Then Brazil's IBGE law (5,878/1973) with IBGE, and Croatia's Cybersecurity Act (NN 14/2024) with SOA as central body for cybersecurity. Latvia's National Cybersecurity Law with its National Cybersecurity Centre, and Japan's Statistics Act (with the Statistics Commission) and Basic Act on Cybersecurity (with the Cybersecurity Strategic Headquarters), read through the e-Gov Laws API, and Japan's Act on Access to Information Held by Administrative Organs (1999, part of #1093), closed the afternoon. In the evening, #1095 gained Kosovo's data protection law (06/L-082, aligned with the GDPR) with its Information and Privacy Agency, and Oman's Personal Data Protection Law (Royal Decree 6/2022, amended 2026); then Algeria's Law 18-07 with its national authority, and (#1088) Romania's GDPR law 190/2018, read in the supervisory authority's own copy. #1096 started early: source-less domain nodes are exempt from the age rule, and the first re-check batch re-dated DOMAIN-NATIONAL-SECURITY, UN, DK-DATATILSYNET, DK-DIGST, CZ-CSU and DK-DST; six entities whose sources no longer answer are row 298. A second batch re-dated 12 more (every source opened, every quoted passage found again). `tools/reverify_quotes.py` (#1179, #1180) now does that check; a third batch re-dated 10 more. A fourth re-dated 6 whose remaining quotes come from laws read in December, and caught a real change: the Danish Health Data Authority hands everything to Digital Sundhed Danmark on 1 January 2027 (new entities for the institution and its 2025 act). A fifth batch re-dated 59 September entities the same way. A sixth re-dated 16 entities that quote nothing, through tools/reverify.py (names and identifiers still on every source). A seventh re-dated 12 whose only unfound phrases are the Atlas's own earlier notes, and DE-BSI after a slow re-run. On 2026-12-20 the country anchors' blocked iso.org, coe.int and consilium.europa.eu sources were replaced by the UN M49 table, the European Court of Human Rights' documents and the ECB (owner's rule: official sources using international standards), and 36 anchors were re-dated. What is left is worklist row 299. #1093 started: the access-to-information laws of the United Kingdom, Ireland,
Spain, Poland, Finland, Sweden, Denmark, Austria, Norway, Switzerland, Luxembourg and Italy, plus Spain's Consejo de Transparencia y Buen Gobierno and Luxembourg's Commission d'accès aux documents, each read in its official legal database. #1094 started: the statistics laws of Finland, Sweden, Norway, Austria, Switzerland, Spain, Ireland, the United Kingdom, Luxembourg and Denmark, the United States' Title 13 with the Census Bureau, Korea's Ministry of Data and Statistics under its Statistics Act, Malta's and Slovakia's statistics acts with their offices, and Indonesia's Law 16/1997 with BPS, each linked to the office it governs where the text names it. #1105 done: an "In force on a date" filter (`#asof=YYYY-MM-DD`) that keeps what was in force on that day and counts the records kept only because they have no start date, and a timeline in the detail panel (a country's dated records; an instrument's dates, amendments and successor).

**Closed on 2026-12-20 (owner's decisions):** #1088 and #1089, after one more try of every blocked site; what is
left (six authorities, Hungary's GDPR link, the GDPR laws of Bulgaria, Cyprus and Lithuania, Saudi Arabia's start date
and Russia's law) stays in rows #296 and #297 with a next check in March 2027. #1111, with the data.europa.eu
registration and the Google Dataset Search check carried by #1118. #1112, with Wikidata matches out of scope because
no official source states them.

**Added on 2026-12-20 (the owner's request; recorded only, not started):** an MCP server for the Atlas, #1196,
in six steps.

| Release | Item |
|---|---|
| **2027.02** | #1197 the owner's decision: local (stdio, from PyPI) or remote (Streamable HTTP, needs a host), and live files or a bundled snapshot |
| **2027.03** | #1198 a read-only server on the official Python SDK (`search_entities`, `get_entity`, `get_relationships`, `compare_countries`); #1199 tests in CI and an MCP Inspector check |
| **2027.04** | #1200 the PyPI package (owner step); #1201 the MCP Registry listing (owner step); #1202 connection docs |

**Dependencies worth knowing.** Problems reported by visitors update `ACCESSIBILITY.md`. The world map layout was
removed on 2026-11-28 (#645 closed, the owner's call). The regional layer (#539) needs the owner's
answer on whether regions are blocs only (the recommendation) before #540 starts; #511 (UN system) holds the UN
regional commissions. #578 (the LinkedIn token) needs the owner.

### Where each open question in `discovery/` lives

Every open row of `discovery/unresolved.md` was matched to an item on 2026-10-13. Rows that are
recorded declines (#229, #231, #232; #230 was closed on 2026-12-04 by adding the Nordic Council) or deliberate non-assertions (#88, #97, #116) need no work.

| Rows | Roadmap item |
|---|---|
| #43, #66, #120, #124, #125 | settled 2026-12-09 with a recorded negative when #500 closed (row #8, what `country` means, was decided earlier) |
| #4, #70, #179, #216 to #220, #222 to #225 (blocked sources) | the items that were waiting on a page; #495 found what a runner can read (row #235 records it) |
| #9 | settled 2026-12-04 by #506 (no per-language name field; `metadata/metadata-schema.md`) |
| #11 | declined by the owner on 2026-10-09; the row keeps the unranked instruments |
| #12 | declined by the owner on 2026-12-04 (the `authentiek gegeven` status is told in a registry's text) |
| #13, #44, #53, #54, #92, #93, #153, #154 | #457 (decided 2026-12-04; #44 declined and #92 closed that day) |
| #90, #91, #117, #154, #294, #295 | waiting on an event, each with its own next-check month (the quarterly re-checks #502 to #505 were folded into the rows on 2026-12-09); #139 declined 2026-12-04 |
| #168 | the banks still unread when #511 closed on 2026-12-09 |
| #187, #200, #209 | #501 |
| #226 | #535 |
| #243 | closed 2026-12-05 from both bodies' own pages (Dataport: the tax administration; IT.Niedersachsen: the rest) |
| #244 | #542 (CEFTA's digital instruments: what is left unread) |
| #245 | #543 (the Eurasian Economic Union's digital instruments: what is left unread) |
| #246 | #542, #543 (the Union for the Mediterranean and the CIS Assembly: what is left unread; the bodies looked at with nothing found) |
| #233 | #446 |
| #234, #280 | #459 (closed: the UN-CES seat and Portugal's statistics council need a browser) |
| #236 to #242, #247 to #253 | #470 to #483 (the countries of each group whose laws were not read) |
| #254 | #544 (closed; the USMCA's unread chapters and the 2026 joint review) |
| #255, #265 | #545 (closed: MERCOSUR, the Pacific Alliance and the Andean Community; UNASUR and the OAS unread) |
| #256, #271 | the closed regional items #540 to #544, #552, #554, #556, #557, #558: what was left when each was closed |
| #257, #258, #264, #278 | #547 (closed: CARICOM, the OECS and HIPCAR; the Association of Caribbean States shows no data instrument) |
| #259, #260, #267, #268, #274, #279 | #548 to #551 (closed: the African Union, ECOWAS, COMESA and the EGEE-ICT draft, CEMAC, IGAD, the East African Community, ECCAS; the Arab Maghreb Union and UEMOA unread) |
| #261 to #263, #269 | #554, #556, #557, #552 (closed: ASEAN, APEC and the Global CBPR Forum, the SCO, SADC) |
| #266, #277 | #553 (closed: the GCC and the OIC; the League of Arab States unread) |
| #270, #275 | #558 to #561 (closed: the Pacific Islands Forum and the Pacific Community; the Melanesian Spearhead Group and the Polynesian Leaders Group unread) |
| #276 | #555 (closed: BIMSTEC; SAARC unread) |
| #273 | #460 (closed: what was declined and what waits) |
| #272 | health-data bodies added under #460 (legal bases and strategies unread) |

`discovery/candidates.md` C9 (thin domains) is #450 and C10 (countries) is #451 and its
fourteen groups; `discovery/research-queue.md` and `discovery/duplicates.md` are empty.

## How an item gets done

- Work happens in ordinary pull requests. The pull request that finishes an
  item says `Closes #N` in its body, so the issue closes when it merges.
- An exploratory item (a region, a country group) is closed when **every lead named in its
  issue has been looked at** and what could not be read is recorded in a row of
  `discovery/unresolved.md`, linked from the closing comment (rows #256 and #271 are the
  model). That is a statement about leads, not about every instrument being read; the
  comment says which lead, if any, was not looked at, and the issue can be reopened.
- Sessions pick work by `.agent/operating-model.md`'s priority order;
  a roadmap item the owner has put in *Next* comes first.
- The release pull request lists every closed `roadmap` issue since the last
  release under *Roadmap items completed* (`metadata/versioning.md`).

## Proposing an item

Open an issue with the *Roadmap item* template. Say what is true when it is
done, and why it matters; link the backlog entry, `unresolved.md` row or finding
it came from.

---
id: NL
type: country
name: Netherlands
alternative_names:
  - Kingdom of the Netherlands
  - Nederland
description: >
  Country anchor entity for the Netherlands, the first national scope
  covered by the Data Initiatives Atlas. Used as the target of `country`
  fields and `applies-in` relationships for Dutch-scoped entities.

level: national
country: NL
region: EU

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-20"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - EU
  - UN
relationships:
  - type: member-of
    target: EU
    source: fact
    evidence: "Confirmed by reading european-union.europa.eu's own page directly (2026-08-27): 'EU Member State since 1958, Euro area member since 1999, Schengen area member since 1995.' government.nl, also read directly, describes itself as the official portal providing 'Information from the Government of the Netherlands.' ISO's OBP is confirmed genuinely bot-walled (403) elsewhere in this Atlas's re-verification work — it is a JavaScript application, not a static page. Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that. Added in the European country batch so that all fifty anchors carry the same membership edge."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-BENELUX
    source: fact
    evidence: "A member state of the Benelux Union: the 2016 Digital Benelux declaration, read directly on the Union's site (2026-10-10), is signed by the Prime Ministers of Belgium, the Netherlands and Luxembourg, and the site names its General Secretariat in Brussels. This is an anchor edge: the Union is not part of any one of the three states."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Netherlands (Kingdom of the)' with 'Date of Admission: 10-12-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-12-10
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'The Netherlands'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Netherlands among the 46 member States. No accession date is on the poster."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Netherlands' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Netherlands (Kingdom of the)' with 'Date of Admission: 10-12-1945'."
  - title: "EU countries"
    url: "https://european-union.europa.eu/principles-countries-history/eu-countries_en"
    publisher: "European Union"
    accessed: "2026-08-27"
  - title: "Government of the Netherlands"
    url: "https://www.government.nl/"
    publisher: "Government of the Netherlands"
    accessed: "2026-08-27"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Netherlands (Kingdom of the)', M49 code 528, ISO-alpha2 NL (the table carries ISO 3166-1 codes)."
---

# Netherlands

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Re-checked the same day with `tools/reverify_quotes.py`: all 4 cited sources read; the only quoted passages not found again are those read earlier on coe.int, kept as earlier readings.

> **Verified 2026-08-27.** Two of three cited pages were read directly,
> closing the Batch 6 audit finding that this entity's source URLs had
> been composed from background knowledge and never actually confirmed.
> ISO's OBP is confirmed genuinely bot-walled (403) — a JavaScript
> application, not a static page.

## Description

The Netherlands (ISO 3166-1 alpha-2: `NL`) is the first country populated in
the Data Initiatives Atlas. This entity anchors the national layer of the
graph: Dutch initiatives, legislation, organisations, standards and
frameworks reference it via `country: NL`, and EU/international entities
that apply to the Netherlands reference it via an `applies-in` relationship.

`coverage: low` is deliberate — this Batch 0 commit only establishes the
anchor node. Substantive Dutch content is researched and added starting in
Batch 1 (see `progress/backlog.md`).

## The Batch 6 audit finding is now closed

`verification` was `unverified` — stronger than the `search-only` label
carried by most of the Atlas, and worse.

This entity was written in Batch 0, before the network block was discovered
and before the `verification` field existed. Its source URLs were composed
from background knowledge rather than confirmed by a search index or
fetched. They turned out to be correct: reading european-union.europa.eu
directly confirms the Netherlands as an "EU Member State since 1958, Euro
area member since 1999, Schengen area member since 1995," and
government.nl's own front page confirms itself as the official government
information portal. Two of the entity's three sources are now read
directly — the ISO OBP remains confirmed genuinely bot-walled (403)
elsewhere in this Atlas's re-verification work.

The Batch 6 audit surfaced this. Recorded in `discovery/unresolved.md`.

## Relationships

See `countries/nl/index.md` for the curated index of Dutch entities, built
up batch by batch.

## ⚠ Two dates, and why this entity uses 1958

A verification pass on 2026-08-20 supplied **25 March 1957** as this
country's accession date. This entity says **1 January 1958**. Both are
right, about different events:

| Date | Event |
|---|---|
| **25 March 1957** | the Treaty of Rome was **signed**, in Rome |
| **1 January 1958** | the Treaty **entered into force**, and the Communities existed |

Strictly neither is an *accession*. The six founding members — [[BE]],
[[DE]], [[FR]], [[IT]], [[LU]] and [[NL]] — did not accede to anything; they
founded it. "Accession date" is a column borrowed from the twenty-one states
that did join later.

The Atlas uses **1 January 1958** because that is what its own cited source
says: the Union's list of EU countries records the founding six under 1958,
and this entity's `part-of` [[EU]] evidence cites that page. Using 1957 would
put the entity in contradiction with the source it names.

**This is recorded rather than resolved.** The signature date is genuinely
useful and is now here; if the Atlas would rather key the founders on 1957,
the evidence strings and the cited source both need changing together.

## Sources

Listed in frontmatter, two of three read directly this pass —
european-union.europa.eu and government.nl. ISO's OBP is genuinely
bot-walled (403).

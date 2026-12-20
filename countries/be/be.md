---
id: BE
type: country
name: Belgium
alternative_names:
  - Kingdom of Belgium
  - België
  - Belgique
  - Belgien
description: >
  Country anchor entity for Belgium, the third national scope covered by the
  Data Initiatives Atlas. Used as the target of `country` fields and
  `applies-in` relationships for Belgian-scoped entities.

level: national
country: BE
region: EU

status: active
confidence: medium
coverage: medium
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
    evidence: "Belgium is one of the 27 member countries on the EU's own list (european-union.europa.eu, 'EU countries', read directly 2026-11-14), which gives 'EU Member State since 1958'. The earlier record said it acceded on 1 January 1958; the list gives the year only, so the day is not asserted here."
    confidence: medium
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
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Belgium' with 'Date of Admission: 27-12-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-12-27
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Belgium'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Belgium among the 46 member States. No accession date is on the poster."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Belgium' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Belgium' with 'Date of Admission: 27-12-1945'."
  - title: "EU countries"
    url: "https://european-union.europa.eu/principles-countries-history/eu-countries_en"
    publisher: "European Union"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Belgium', M49 code 056, ISO-alpha2 BE (the table carries ISO 3166-1 codes)."
---

# Belgium

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Re-checked the same day with `tools/reverify_quotes.py`: all 3 cited sources read; the only quoted passages not found again are those read earlier on coe.int, kept as earlier readings.

> **Verified 2026-08-21**, re-checked 2026-08-26. Every source this entity
> cites is on a domain the repository owner confirmed read and correct —
> `europa.eu`, `iso.org`. `verification: primary-source`. See
> `docs/re-verification.md` §"The confirmed domains". The 2026-08-26 pass
> re-verified the 24 Belgian entities that were still `verification:
> search-only`; see `countries/be/index.md` for the results.

## Description

Belgium (ISO 3166-1 alpha-2: `BE`) is the **third country** populated in
the Data Initiatives Atlas, after [[NL]] and [[DE]].

Belgian entities live in the same flat type folders as Dutch, German and EU
ones, tagged `country: BE`. EU instruments that apply in Belgium reference
it via an `applies-in` relationship — the same single entity that already
carries `applies-in` to the Netherlands and Germany.

## What the third country was for

Germany demonstrated that the country-neutral model is reusable. It also
found one limitation: **the `level` vocabulary is lossy for federal
states**, with no term between `national` and `local` for a German Land.
`progress/backlog.md` recorded the obvious follow-up — *"a third would test
whether the limitation is general."*

**It is general, and Belgium makes it worse.**

In Germany the problem is that no term fits. In Belgium the problem is that
the term that would fit is **already taken**:

- Belgium is a federation of **Regions** (Flanders, Wallonia,
  Brussels-Capital) and **Communities** (Flemish, French, German-speaking).
- In this Atlas, `level: regional` means **supra-national** — it is what
  [[EU]] and every `EU-` entity carries.

So a Belgian Region cannot even borrow the word. Recording Digitaal
Vlaanderen at `level: regional` would place a sub-national agency in the
same band as the European Union, which is worse than not modelling it.

**Resolved 2026-08-21, closed 2026-09-04.** `level: subnational` was
added to the schema, a genuine ontology change rather than a
country-specific workaround — it applies wherever a state's own
sub-national tier needs a term, not only in Belgium. The three Belgian
sub-federal open-data instruments were modelled under it first
([[BE-VL-BESTUURSDECREET-2021]], [[BE-BRU-ORDONNANCE-2021]],
[[BE-WAL-DECRET-2022]]). A research-queue pickup then closed the
organisational half of the gap this section originally documented:

| Previously not modelled | Now |
|---|---|
| **OSLO** | [[BE-OSLO]], `maintained-by` [[BE-DIGITAAL-VLAANDEREN]] |
| Digitaal Vlaanderen | [[BE-DIGITAAL-VLAANDEREN]] |
| Agence du Numérique | [[BE-AGENCE-NUMERIQUE]] |
| Paradigm | [[BE-PARADIGM]] |

**The Communities remain unmodelled** — education and culture data
policy sits here, not federally, and no Community-level digital agency
has been researched.

Belgium's Atlas coverage understated the reality for several weeks: the
federal layer recorded at first was genuinely only part of Belgian
public-sector data governance. That gap is now most of the way closed,
and the finding that prompted `level: subnational`'s creation is worth
keeping on record even though the entities it once blocked now exist.

## What Belgium confirmed rather than broke

Everything else held, again, with no change to `metadata/schema.json`,
`metadata/ontology.md`, `metadata/taxonomy.md`,
`metadata/relationship-types.md`, the folder structure, any validation rule
or the graph generator:

- **No `BE-EU-*` entity.** [[EU-GDPR]] is still one entity; it now applies
  in three countries and is implemented by three national acts.
- **[[EU-NIS2]] now has three national transpositions**, and the three
  differ in date *and* technique — see [[BE-NIS2-WET]].
- **The DCAT chain forks three ways** — [[EU-DCAT-AP]] now has Dutch,
  German and Belgian national profiles.

## A note the other two countries did not need

Belgium has **three official languages** (Dutch, French, German). Entity
`name` fields use the Dutch form where the sources found were Dutch, with
the French form in `alternative_names`. That is a sourcing artefact, not a
statement about which language is authoritative — Belgian federal bodies
are equally `FOD BOSA` and `SPF BOSA`, `KSZ` and `BCSS`.

The Atlas has no field for a multilingual name, and did not gain one for
Belgium. Logged in `discovery/unresolved.md`.

## Relationships

See `countries/be/index.md` for the curated index of Belgian entities.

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

Listed in frontmatter. **No `accessed` date and no `last_verified`** —
nothing about this entity has been checked against a source.

---
id: LU
type: country
name: Luxembourg
alternative_names:
  - Grand Duchy of Luxembourg
  - Grand-Duché de Luxembourg
  - Lëtzebuerg
description: >
  Country anchor entity for Luxembourg, the twelfth national scope covered by
  the Data Initiatives Atlas and its tenth European Union member state. It is
  the smallest country in the Atlas by population and, through ILNAS, has
  the most-connected national standards body in the Atlas — six
  memberships across the European and international standardisation
  organisations the Atlas holds, one more than any other.

level: national
country: LU
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-09-30"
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
    evidence: "Confirmed verbatim by reading european-union.europa.eu's own 'EU countries' page directly (2026-08-25): 'Luxembourg EU Member State since 1958, Euro area member since 1999, Schengen area member since 1995.' Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that. Added in the European country batch so that all fifty anchors carry the same membership edge."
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
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Luxembourg' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Luxemburg'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Luxembourg among the 46 member States. No accession date is on the poster."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Luxembourg' with year of membership 2003. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Luxembourg' with 'Date of Admission: 24-10-1945'."
  - title: "EU countries"
    url: "https://european-union.europa.eu/principles-countries-history/eu-countries_en"
    publisher: "European Union"
    accessed: "2026-08-25"
  - title: "Government IT Centre — CTIE"
    url: "https://ctie.gouvernement.lu/en.html"
    publisher: "Le gouvernement du Grand-Duché de Luxembourg"
    accessed: "2026-08-25"
  - title: "ISO — ILNAS"
    url: "https://www.iso.org/member/1776.html"
    publisher: "International Organization for Standardization (ISO)"
    note: "iso.org/member/1776.html itself remains genuinely bot-walled (403); confirmed instead via committee.iso.org below, the workaround documented in discovery/unresolved.md row #220."
  - title: "ISO members — committee.iso.org"
    url: "https://committee.iso.org/iso/home/about/iso_members.htm"
    publisher: "International Organization for Standardization (ISO)"
    accessed: "2026-09-30"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Luxembourg', M49 code 442, ISO-alpha2 LU (the table carries ISO 3166-1 codes)."
---

# Luxembourg

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Verified 2026-08-25.** `european-union.europa.eu` and
> `ctie.gouvernement.lu` were read directly and confirm the 1958
> membership date verbatim. `iso.org` remains bot-walled (403), even with
> an honest, identifying User-Agent, and stays cited but unread.
>
> **Closed 2026-09-30**: `iso.org/member/1776.html` itself remains
> bot-walled, but `committee.iso.org` — a different, reachable `iso.org`
> subdomain (the workaround documented in `discovery/unresolved.md` row
> #220, already applied to [[LU-ILNAS]]'s own file) — lists "Luxembourg
> ILNAS Member body" with 176 TC and 3 PDC participations, confirming
> ILNAS's full voting ISO membership directly rather than only via the
> bot-walled page.

## Description

Luxembourg (ISO 3166-1 alpha-2: **`LU`**) is the **twelfth country** in the
Atlas and its **tenth EU member state**.

## The smallest country, and the case against reading size into the graph

Luxembourg is by a wide margin the smallest country the Atlas holds. It is
also, through [[LU-ILNAS]], home to the **most-connected national
standards body in the Atlas**: six memberships, confirmed by reading
ILNAS's own page directly — [[INTL-ISO]], [[INTL-IEC]], [[UN-ITU]],
[[EU-CEN]], [[EU-CENELEC]] and [[EU-ETSI]] — one more than the **United
Kingdom**'s [[GB-BSI]], which the Atlas had recorded as tied with ILNAS
until this pass found ILNAS's ITU membership.

A reader inferring institutional reach from population would get that
backwards. Luxembourg beats the UK and eight other larger member states
on standards connectivity, several of which have no standards body in the
Atlas at all.

## One body does three jobs

[[LU-ILNAS]] is the **normalisation, accreditation and product-safety**
authority in one institute. Everywhere else in the Atlas these functions sit
in separate bodies, and mostly the Atlas holds only the standardisation one.
Small-state administration concentrates functions that larger states split,
and Luxembourg is where that shows.

## EU instruments that apply in Luxembourg

Recorded as `applies-in` edges on the instruments themselves. See
`countries/lu/index.md`.

## Not modelled

- **Luxembourg's role as an EU institutional seat.** The Court of Justice,
  the Court of Auditors, the EIB and the **Publications Office of the
  European Union** are based there. The Publications Office is an Atlas
  entity ([[EU-PUBLICATIONS-OFFICE]]) and **carries no relationship to
  [[LU]]** — being headquartered in a member state is not a relationship the
  Atlas models, and treating it as one would make every host state look like
  a participant in what it hosts.
- **LuxProvide** and the **MeluXina** supercomputer, Luxembourg's EuroHPC
  presence.
- The **financial sector** and the CSSF, which dominate Luxembourg's data
  economy and are outside the Atlas's public-sector scope.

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

Listed in frontmatter. `european-union.europa.eu` and
`ctie.gouvernement.lu` were read directly this pass; `iso.org` itself
remains bot-walled (403) even with an honest User-Agent, but
`committee.iso.org`, read directly 2026-09-30, confirms ILNAS's ISO
membership directly instead.

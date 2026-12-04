---
id: TR
type: country
name: Türkiye
alternative_names:
  - Republic of Türkiye
  - Türkiye
  - Türkiye Cumhuriyeti
  - Turkey
description: >
  Country anchor entity for Türkiye, a candidate country for European
  Union membership since 1999. It is a base anchor: it carries the
  country's position in the European legal and institutional frameworks so
  that entities scoped to it have somewhere to attach, and since 2026-11-30 its national
  statistics office is modelled.

level: national
country: TR
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-22"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - TR-TUIK
  - TR-LAW-5429
  - INTL-COE
  - UN
relationships:
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Map of the Council of Europe 46 member states' (edoc.coe.int, designed February 2024), read directly 2026-11-22 as a PDF, lists Türkiye among the 46 member states. The accession date in `valid_from` (1950-04-13) is from an encyclopedia's accession table, read earlier, because the Council's own chart of signatures on coe.int cannot be read from here; it is not in the poster. Anchor edge under metadata/relationship-types.md §2.3: it records Council of Europe membership and asserts no more than that. Replaces encyclopedia evidence for the membership itself (roadmap #767)."
    confidence: high
    valid_from: 1950-04-13
    valid_until: null
  - type: member-of
    target: INTL-BSEC
    source: fact
    evidence: "bsec-organization.org's Member States page, read directly (2026-10-19), lists the Republics of Albania, Armenia, Azerbaijan, Bulgaria, Moldova, North Macedonia, Serbia and Türkiye, Georgia, the Hellenic Republic, Romania, the Russian Federation and Ukraine (13 in all). Türkiye is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Türkiye' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Türkiye'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of Türkiye' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Türkiye' with year of membership 1991. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Türkiye' with 'Date of Admission: 24-10-1945'."
  - title: "Map of the Council of Europe 46 member states (2024)"
    url: "https://edoc.coe.int/en/map-of-the-member-states/5332-map-of-the-council-of-europe-46-member-states.html"
    publisher: "Council of Europe (edoc.coe.int)"
    accessed: "2026-11-22"
  - title: "TR — Türkiye (ISO 3166-1 country code)"
    url: "https://www.iso.org/obp/ui/#iso:code:3166:TR"
    publisher: "International Organization for Standardization (ISO)"
  - title: "The Council of Europe's 46 member states (confirmed genuinely bot-walled, 403)"
    url: "https://www.coe.int/en/web/portal/46-members-states"
    publisher: "Council of Europe"
  - title: "Candidate countries and potential candidates"
    url: "https://enlargement.ec.europa.eu/enlargement-policy/candidate-countries-and-potential-candidates_en"
    publisher: "European Commission — Enlargement and Eastern Neighbourhood"
    accessed: "2026-08-27"
  - title: "EU, EEA, EFTA and Schengen Area countries"
    url: "https://www.government.nl/themes/international-cooperation/european-union/eu-eea-efta-and-schengen-area-countries"
    publisher: "Government of the Netherlands"
  - title: "Council of Europe"
    url: "https://en.wikipedia.org/wiki/Council_of_Europe"
    publisher: "Wikipedia"
    accessed: "2026-08-27"
  - title: "Member states of the Council of Europe"
    url: "https://en.wikipedia.org/wiki/Member_states_of_the_Council_of_Europe"
    publisher: "Wikipedia"
    accessed: "2026-08-27"
---

# Türkiye

> **Verified 2026-08-27, one correction.** `coe.int` and ISO's OBP are
> both confirmed genuinely bot-walled (403). Two Wikipedia articles were
> read directly instead — a genuine majority (4 of 6 cited pages) — and
> the dedicated accession-date table corrects this entity's previous
> claim that Türkiye joined in 1949: that was the Council's own founding
> year, not Türkiye's accession, which was **13 April 1950**.

## Description

Türkiye (ISO 3166-1 alpha-2: **`TR`**) is a **base country anchor**,
created so that entities scoped to it have somewhere to attach. No Türkiye
entity is modelled yet.

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | **Candidate country** since 1999 |
| Euro area | No |
| Schengen area | No |
| Council of Europe | Member since **13 April 1950** |

Confirmed by reading Wikipedia's "Member states of the Council of
Europe" article directly (2026-08-27): its own accession table gives
the exact date and **corrects a previous error** — this entity
previously said 1949, conflating the Council's founding year with
Türkiye's own, later accession. The EU-candidacy year (1999) is
unchanged prior knowledge, not independently re-confirmed to a specific
date this pass.

## An early Council of Europe member and the oldest candidate

Türkiye joined [[INTL-COE]] on **13 April 1950**, less than a year
after its founding (5 May 1949) and decades before most of the states
now in the EU. It has been an EU **candidate since 1999**, with
accession negotiations opened in 2005 and effectively stalled since.

It is the longest-standing candidate by a wide margin, and the clearest case
in Europe of a state deeply embedded in one European organisation and held at
the door of the other.

The UN M49 geoscheme places Türkiye in Western Asia. The Atlas records it
under the Council of Europe and enlargement criteria.

## What this anchor does not yet carry

Nothing beyond membership. Since 2026-11-30 it carries the national statistics office ([[TR-TUIK]]). There is no national data protection authority,
no open data portal, no interoperability framework
and no legislation attached to this entity. Each of those exists in
reality; none has been researched.

## Sources

Listed in frontmatter, four of six read directly this pass — both
Wikipedia articles, government.nl and (from the prior pass)
enlargement.ec.europa.eu. `coe.int` and ISO's OBP are both genuinely
bot-walled (403).

---
id: BG
type: country
name: Bulgaria
alternative_names:
  - Republic of Bulgaria
  - България
  - Република България
description: >
  Country anchor entity for Bulgaria, a member state of the European Union
  since 1 January 2007. It is a base anchor: it carries the country's
  position in the European legal and institutional frameworks so that
  entities scoped to it have somewhere to attach, and no national entities
  are modelled yet.

level: national
country: BG
region: EU

status: active
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-08-20"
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
    evidence: "Bulgaria is one of the 27 member states of the European Union, having acceded on 1 January 2007; the Union's own list of EU countries records its accession date together with its Schengen and euro status (european-union.europa.eu 'EU countries'). Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-BSEC
    source: fact
    evidence: "bsec-organization.org's Member States page, read directly (2026-10-19), lists the Republics of Albania, Armenia, Azerbaijan, Bulgaria, Moldova, North Macedonia, Serbia and Türkiye, Georgia, the Hellenic Republic, Romania, the Russian Federation and Ukraine (13 in all). Bulgaria is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Bulgaria' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Bulgaria'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Bulgaria among the 46 member States. No accession date is on the poster."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Bulgaria' with 'Date of Admission: 14-12-1955'."
  - title: "BG — Bulgaria (ISO 3166-1 country code)"
    url: "https://www.iso.org/obp/ui/#iso:code:3166:BG"
    publisher: "International Organization for Standardization (ISO)"
    accessed: "2026-08-20"
  - title: "EU countries"
    url: "https://european-union.europa.eu/principles-countries-history/eu-countries_en"
    publisher: "European Union"
    accessed: "2026-08-20"
  - title: "The Council of Europe's 46 member states"
    url: "https://www.coe.int/en/web/portal/46-members-states"
    publisher: "Council of Europe"
    accessed: "2026-08-20"
  - title: "Timeline — Joining the euro area"
    url: "https://www.consilium.europa.eu/en/policies/join-the-euro-area/timeline-joining-the-euro-area/"
    publisher: "Council of the European Union"
    accessed: "2026-08-20"
  - title: "EU, EEA, EFTA and Schengen Area countries"
    url: "https://www.government.nl/themes/international-cooperation/european-union/eu-eea-efta-and-schengen-area-countries"
    publisher: "Government of the Netherlands"
    accessed: "2026-08-20"
---

# Bulgaria

> **Verified 2026-08-20.** Every cited source was read and confirmed to
> support what this entity says, including its accession date.
> `verification: primary-source`.

## Description

Bulgaria (ISO 3166-1 alpha-2: **`BG`**) is a **base country anchor**,
created so that entities scoped to it have somewhere to attach. No
Bulgaria entity is modelled yet.

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Member state since **1 January 2007** |
| Euro area | Since **1 January 2026** |
| Schengen area | Full member since **1 January 2025** |
| Council of Europe | Member since 1992 |
| EEA | Through EU membership |

> Accession dates in this table were confirmed against the Union's own
> list of member states on 2026-08-20.

## The newest member of the euro area, and a defendant at the Court of Justice

Bulgaria adopted the euro on **1 January 2026** as the **21st**
member of the euro area, at a fixed rate of EUR 1 = BGN 1.95583, and became
a **full Schengen member on 1 January 2025** after two years of air-and-sea-
only membership. Both changes are recent enough that older sources describe
Bulgaria wrongly.

It also connects directly to material the Atlas already holds: Bulgaria is
one of the **four member states referred to the Court of Justice in February
2023** for failing to transpose [[EU-OPEN-DATA-DIRECTIVE]], alongside [[BE]],
[[LV]] and [[NL]]. Of those four, only the Belgian and Dutch transpositions
are modelled — see [[BE-HERGEBRUIK-WET-2023]] and [[NL-WHO]]. **Bulgaria's is
not**, which makes it the highest-value single instrument this anchor
implies.

## What this anchor does not yet carry

Nothing beyond membership. There is no national data protection authority,
no open data portal, no statistics office, no interoperability framework
and no legislation attached to this entity. Each of those exists in
reality; none has been researched.

No EU instrument in the Atlas carries `applies-in` → [[BG]] yet.
That is a gap rather than a finding: as a member state, every
directly applicable EU regulation the Atlas holds does apply here.

## Sources

Listed in frontmatter.

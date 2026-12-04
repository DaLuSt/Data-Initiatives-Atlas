---
id: FI
type: country
name: Finland
alternative_names:
  - Republic of Finland
  - Suomi
  - Suomen tasavalta
  - Finland
description: >
  Country anchor entity for Finland, a member state of the European Union
  since 1 January 1995. It is a base anchor: it carries the country's
  position in the European legal and institutional frameworks so that
  entities scoped to it have somewhere to attach, and no national entities
  are modelled yet.

level: national
country: FI
region: EU

status: active
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-08-26"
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
    evidence: "Finland is one of the 27 member states of the European Union, having acceded on 1 January 1995; the Union's own list of EU countries records its accession date together with its Schengen and euro status (european-union.europa.eu 'EU countries'). Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Finland' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Finland'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Finland among the 46 member States. No accession date is on the poster."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Finland' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

  - type: member-of
    target: INTL-NORDIC-COUNCIL
    source: fact
    evidence: "The Nordic Council's International Strategy (PolitikNord 2023:718, read directly 2026-12-04), back page: 'Nordic co-operation is one of the world's most extensive forms of regional collaboration, involving Denmark, Finland, Iceland, Norway, Sweden, the Faroe Islands, Greenland, and Åland.' The sentence names the countries of Nordic co-operation, not the Council's members as such, and the Helsinki Treaty was not read (norden.org answers 403); added on the owner's decision of 2026-12-04, so medium confidence."
    confidence: medium
    valid_from: null
    valid_until: null
sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Finland' with 'Date of Admission: 14-12-1955'."
  - title: "FI — Finland (ISO 3166-1 country code)"
    url: "https://www.iso.org/obp/ui/#iso:code:3166:FI"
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

# Finland

> **Verified 2026-08-26.** EU-membership sourcing unchanged since
> 2026-08-20. This pass fixed a stale claim below: the anchor said no
> Finland entity was modelled, which stopped being true once
> [[FI-DVV]], [[FI-FINDATA]], [[FI-PALVELUVAYLA]],
> [[FI-SECONDARY-USE-ACT]], [[FI-SUOMI-FI]], [[FI-TIETOSUOJA]] and
> [[FI-TILASTOKESKUS]] were all added, none of which had updated the
> anchor.

## Description

Finland (ISO 3166-1 alpha-2: **`FI`**) is a **base country anchor**. It
now anchors seven entities: a digital-identity agency, a service
portal, a shared data-exchange layer, a health-data act and its permit
authority, a data protection authority and a statistical office.

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Member state since **1 January 1995** |
| Euro area | Since **1 January 1999** |
| Schengen area | Member |
| Council of Europe | Member since 1989 |
| EEA | Through EU membership |

> Accession dates in this table were confirmed against the Union's own
> list of member states on 2026-08-20.

## The 1995 cohort

Finland joined with [[AT]] and [[SE]] in the 1995 enlargement,
the last before the 2004 accession of ten states.

Of the three, Finland is the only one in the euro area: Sweden has not joined
ERM II and Austria was in from the start, so the 1995 cohort splits three
ways on monetary integration.

## What this anchor does not yet carry

No open data portal and no general interoperability framework attached to
this entity, though [[FI-PALVELUVAYLA]] covers the data-exchange-layer
piece of that gap. Each of the rest exists in reality; none has been
researched.

No EU instrument in the Atlas carries `applies-in` → [[FI]] yet.
That is a gap rather than a finding: as a member state, every
directly applicable EU regulation the Atlas holds does apply here.

## Sources

Listed in frontmatter.

---
id: PT
type: country
name: Portugal
alternative_names:
  - Portuguese Republic
  - República Portuguesa
description: >
  Country anchor entity for Portugal, the eleventh national scope covered by
  the Data Initiatives Atlas and its ninth European Union member state. Used
  as the target of `country` fields for Portugal-scoped entities and of
  `applies-in` relationships from EU instruments.

level: national
country: PT
region: EU

status: active
confidence: medium
coverage: medium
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
    evidence: "Portugal is one of the 27 member states of the European Union, having acceded on 1 January 1986; the Union's own list of EU countries records its accession date together with its Schengen and euro status (european-union.europa.eu 'EU countries'). Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that. Added in the European country batch so that all fifty anchors carry the same membership edge."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Portugal' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Portugal'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Portugal among the 46 member States. No accession date is on the poster."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Portugal' with year of membership 2002. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Portugal' with 'Date of Admission: 14-12-1955'."
  - title: "EU countries"
    url: "https://european-union.europa.eu/principles-countries-history/eu-countries_en"
    publisher: "European Union"
    accessed: "2026-08-20"
  - title: "Agência para a Modernização Administrativa"
    url: "https://eportugal.gov.pt/entidades/agencia-para-a-modernizacao-administrativa"
    publisher: "ePortugal / Governo de Portugal"
    accessed: "2026-08-20"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Portugal', M49 code 620, ISO-alpha2 PT (the table carries ISO 3166-1 codes)."
---

# Portugal

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Verified 2026-08-20.** Every cited source was read and confirmed to
> support what this entity says, including its accession date.
> `verification: primary-source`.

## Description

Portugal (ISO 3166-1 alpha-2: **`PT`**) is the **eleventh country** in the
Atlas and its **ninth EU member state**.

It was named in the structural review recorded in
`discovery/candidates.md` as the southern-European counterweight to
[[ES]] — the Iberian peninsula had one country in the Atlas and now has
two.

## What Portugal adds

- **A one-stop technological-reform agency.** [[PT-ARTE]] (until August
  2025, [[PT-AMA]]) combines administrative and regulatory simplification,
  e-government and public service delivery in a single public institute —
  a scope closer to [[GB-GDS]] and [[NO-DIGDIR]] than to the Dutch split
  between policy and [[NL-LOGIUS]].
- **A GDPR execution law with a name that says what it does.**
  [[PT-LEI-58-2019]] *executes* the Regulation in the domestic legal order.
- The **eleventh** country, and the **ninth** member state, against which the
  country-neutrality claim in README §16 holds.

## EU instruments that apply in Portugal

Recorded as `applies-in` edges on the instruments themselves, in the pattern
established by the Germany batch. See `countries/pt/index.md`.

## Not modelled

- The **Azores and Madeira**, Portugal's autonomous regions, which have their
  own administrations. The Atlas has no sub-national level — the same limit
  recorded for the Spanish Comunidades Autónomas and the German Länder.
- **ePortugal**, the citizen services portal, and the **Chave Móvel Digital**
  and **Cartão de Cidadão** identity means.

## Sources

Listed in frontmatter.

---
id: DK
type: country
name: Denmark
alternative_names:
  - Kingdom of Denmark
  - Danmark
  - Kongeriget Danmark
description: >
  Country anchor entity for Denmark, a member state of the European Union
  since 1 January 1973. It is a base anchor: it carries the country's
  position in the European legal and institutional frameworks so that
  entities scoped to it have somewhere to attach, and no national entities
  are modelled yet.

level: national
country: DK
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
    evidence: "Denmark is one of the 27 member states of the European Union, having acceded on 1 January 1973; the Union's own list of EU countries records its accession date together with its Schengen and euro status (european-union.europa.eu 'EU countries'). Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Denmark' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Denmark'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Denmark among the 46 member States. No accession date is on the poster."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Denmark' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Denmark' with 'Date of Admission: 24-10-1945'."
  - title: "DK — Denmark (ISO 3166-1 country code)"
    url: "https://www.iso.org/obp/ui/#iso:code:3166:DK"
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
  - title: "EU, EEA, EFTA and Schengen Area countries"
    url: "https://www.government.nl/themes/international-cooperation/european-union/eu-eea-efta-and-schengen-area-countries"
    publisher: "Government of the Netherlands"
    accessed: "2026-08-20"
---

# Denmark

> **Verified 2026-08-20.** Every cited source was read and confirmed to
> support what this entity says, including its accession date.
> `verification: primary-source`.

## Description

Denmark (ISO 3166-1 alpha-2: **`DK`**) is a **base country anchor**,
created so that entities scoped to it have somewhere to attach. No Denmark
entity is modelled yet.

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Member state since **1 January 1973** |
| Euro area | No |
| Schengen area | Member |
| Council of Europe | Member since 1949 |
| EEA | Through EU membership |

> Accession dates in this table were confirmed against the Union's own
> list of member states on 2026-08-20.

## Opt-outs, and a founding member of the Council of Europe

Denmark holds a **Treaty opt-out from the euro** — one of only two
ever granted, and the only one still in force since the United Kingdom left.
It is therefore an EU member state that will not adopt the single currency
without a further decision, unlike [[SE]], [[PL]], [[CZ]], [[HU]] and [[RO]],
which are obliged to join once they meet the criteria.

Denmark is one of the **ten founding members of [[INTL-COE]]** in 1949.

## What this anchor does not yet carry

Nothing beyond membership. There is no national data protection authority,
no open data portal, no statistics office, no interoperability framework
and no legislation attached to this entity. Each of those exists in
reality; none has been researched.

No EU instrument in the Atlas carries `applies-in` → [[DK]] yet.
That is a gap rather than a finding: as a member state, every
directly applicable EU regulation the Atlas holds does apply here.

## Sources

Listed in frontmatter.

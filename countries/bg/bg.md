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
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Bulgaria among the 46 member States. No accession date is on the poster. Re-checked 2026-12-20 (coe.int and edoc.coe.int now answer 403): the European Court of Human Rights' country profile says 'Ratified the European Convention on Human Rights in 1992'; its 'ECHR in brief' covers 'the 46 Council of Europe member States that have ratified the Convention'; and Convention Article 59(1) opens it only to 'the members of the Council of Europe'. Any accession date in valid_from was read earlier, as stated above, and is not re-read here."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Bulgaria' with 'Date of Admission: 14-12-1955'."
  - title: "EU countries"
    url: "https://european-union.europa.eu/principles-countries-history/eu-countries_en"
    publisher: "European Union"
    accessed: "2026-08-20"
  - title: "EU, EEA, EFTA and Schengen Area countries"
    url: "https://www.government.nl/themes/international-cooperation/european-union/eu-eea-efta-and-schengen-area-countries"
    publisher: "Government of the Netherlands"
    accessed: "2026-08-20"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Bulgaria', M49 code 100, ISO-alpha2 BG (the table carries ISO 3166-1 codes)."
  - title: "The ECHR in brief"
    url: "https://www.echr.coe.int/documents/d/echr/Court_in_brief_ENG"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: the Court monitors human rights 'in the 46 Council of Europe member States that have ratified the Convention'."
  - title: "European Convention on Human Rights"
    url: "https://www.echr.coe.int/documents/d/echr/Convention_ENG"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Article 59(1), read directly 2026-12-20: 'This Convention shall be open to the signature of the members of the Council of Europe.'"
  - title: "Country profile — Bulgaria"
    url: "https://www.echr.coe.int/documents/d/echr/cp_bulgaria_eng"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Ratified the European Convention on Human Rights in 1992'."
  - title: "Joining the euro area"
    url: "https://www.ecb.europa.eu/euro/intro/html/index.en.html"
    publisher: "European Central Bank"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: lists the countries that joined the euro area with their year, after the initial changeover (2002)."
---

# Bulgaria

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes; the Council of Europe's member-state pages (coe.int, edoc.coe.int) by the European Court of Human Rights' 'ECHR in brief', the Convention (Article 59) and this country's profile; the Council of the EU's euro timeline by the European Central Bank's 'Joining the euro area' page. The replacements are official sources of international bodies, and they can be read from here. Re-checked the same day with `tools/reverify_quotes.py`: all 8 cited sources read; the only quoted passages not found again are those read earlier on coe.int, kept as earlier readings.

> **Verified 2026-08-20.** Every cited source was read and confirmed to
> support what this entity says, including its accession date.
> `verification: primary-source`.

## Description

Bulgaria (ISO 3166-1 alpha-2: **`BG`**) is a **base country anchor**,
created so that entities scoped to it have somewhere to attach. It carries
the access-to-information act ([[BG-ZDOI]]), the data protection act ([[BG-ZZLD]]) and the Commission for Personal Data
Protection ([[BG-KZLD]]).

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

Beyond membership and the entities named above, there is no open data portal, no statistics office and no
interoperability framework attached to this entity. Each of those exists in
reality; none has been researched.

No EU instrument in the Atlas carries `applies-in` → [[BG]] yet.
That is a gap rather than a finding: as a member state, every
directly applicable EU regulation the Atlas holds does apply here.

## Sources

Listed in frontmatter.

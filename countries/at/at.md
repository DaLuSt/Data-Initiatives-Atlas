---
id: AT
type: country
name: Austria
alternative_names:
  - Republic of Austria
  - Österreich
  - Republik Österreich
description: >
  Country anchor entity for Austria, a member state of the European Union
  since 1 January 1995. It is a base anchor: it carries the country's
  position in the European legal and institutional frameworks so that
  entities scoped to it have somewhere to attach, and no national entities
  are modelled yet.

level: national
country: AT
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
    evidence: "Austria is one of the 27 member states of the European Union, having acceded on 1 January 1995; the Union's own list of EU countries records its accession date together with its Schengen and euro status (european-union.europa.eu 'EU countries'). Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Austria' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Austria'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Austria among the 46 member States. No accession date is on the poster. Re-checked 2026-12-20 (coe.int and edoc.coe.int now answer 403): the European Court of Human Rights' country profile says 'Ratified the European Convention on Human Rights in 1956'; its 'ECHR in brief' covers 'the 46 Council of Europe member States that have ratified the Convention'; and Convention Article 59(1) opens it only to 'the members of the Council of Europe'. Any accession date in valid_from was read earlier, as stated above, and is not re-read here."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Austria' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Austria' with 'Date of Admission: 14-12-1955'."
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
    note: "Read directly 2026-12-20: 'Austria', M49 code 040, ISO-alpha2 AT (the table carries ISO 3166-1 codes)."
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
  - title: "Country profile — Austria"
    url: "https://www.echr.coe.int/documents/d/echr/cp_austria_eng"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Ratified the European Convention on Human Rights in 1956'."
  - title: "Joining the euro area"
    url: "https://www.ecb.europa.eu/euro/intro/html/index.en.html"
    publisher: "European Central Bank"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: lists the countries that joined the euro area with their year, after the initial changeover (2002)."
---

# Austria

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes; the Council of Europe's member-state pages (coe.int, edoc.coe.int) by the European Court of Human Rights' 'ECHR in brief', the Convention (Article 59) and this country's profile; the Council of the EU's euro timeline by the European Central Bank's 'Joining the euro area' page. The replacements are official sources of international bodies, and they can be read from here. Re-checked the same day with `tools/reverify_quotes.py`: all 8 cited sources read; the only quoted passages not found again are those read earlier on coe.int, kept as earlier readings.

> **Verified 2026-08-26.** EU-membership sourcing unchanged since
> 2026-08-20. This pass fixed a stale claim below: the anchor said no
> Austria entity was modelled, which stopped being true once
> [[AT-BRZ]], [[AT-DATA-GV-AT]], [[AT-DSB]], [[AT-ID-AUSTRIA]] and
> [[AT-STATISTIK]] were added, none of which had updated the anchor.

## Description

Austria (ISO 3166-1 alpha-2: **`AT`**) is a **base country anchor**. It
now anchors five entities: a federal IT provider, a national open data
portal, a national digital identity, a data protection authority and a
statistical office.

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Member state since **1 January 1995** |
| Euro area | Since **1 January 1999** |
| Schengen area | Member |
| Council of Europe | Member since 1956 |
| EEA | Through EU membership |

> Accession dates in this table were confirmed against the Union's own
> list of member states on 2026-08-20.

## A former EFTA state

Austria was one of the seven founding members of [[INTL-EFTA]]'s
predecessor arrangement in 1960 and left for the European Union in 1995,
alongside Finland and Sweden. That direction of travel is the norm: of
EFTA's original seven, only [[NO]] and [[CH]] are still outside the EU.

Austria is a **federal republic** of nine *Bundesländer*. It is therefore the
fourth Atlas country — after [[DE]], [[BE]] and [[ES]] — whose sub-national
tier the `level` vocabulary cannot represent.

## What this anchor does not yet carry

No interoperability framework attached to this entity. Its legislation
gap narrowed 2026-09-04: [[AT-EGOVG]], the E-Government-Gesetz behind
[[AT-ID-AUSTRIA]]'s E-ID function, is now modelled — see that entity for
how a claimed four-statute legal basis turned out, on direct reading, to
be one statute the other three merely cite.

No EU instrument in the Atlas carries `applies-in` → [[AT]] yet.
That is a gap rather than a finding: as a member state, every
directly applicable EU regulation the Atlas holds does apply here.

## Sources

Listed in frontmatter.

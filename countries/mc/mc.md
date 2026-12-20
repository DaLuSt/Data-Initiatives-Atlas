---
id: MC
type: country
name: Monaco
alternative_names:
  - Principality of Monaco
  - Monaco
  - Principauté de Monaco
description: >
  Country anchor entity for Monaco. It is a base anchor: it carries the
  country's position in the European legal and institutional frameworks so
  that entities scoped to it have somewhere to attach, and since 2026-11-30 its data
  protection authority is modelled.

level: national
country: MC
region: null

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
  - MC-APDP
  - MC-LOI-1565
  - INTL-COE
  - UN
relationships:
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Map of the Council of Europe 46 member states' (edoc.coe.int, designed February 2024), read directly 2026-11-22 as a PDF, lists Monaco among the 46 member states. The accession date in `valid_from` (2004-10-05) is from an encyclopedia's accession table, read earlier, because the Council's own chart of signatures on coe.int cannot be read from here; it is not in the poster. Anchor edge under metadata/relationship-types.md §2.3: it records Council of Europe membership and asserts no more than that. Replaces encyclopedia evidence for the membership itself (roadmap #767). Re-checked 2026-12-20 (coe.int and edoc.coe.int now answer 403): the European Court of Human Rights' country profile says 'Ratified the European Convention on Human Rights in 2005'; its 'ECHR in brief' covers 'the 46 Council of Europe member States that have ratified the Convention'; and Convention Article 59(1) opens it only to 'the members of the Council of Europe'. Any accession date in valid_from was read earlier, as stated above, and is not re-read here."
    confidence: high
    valid_from: 2004-10-05
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Monaco' with 'Date of Admission: 28-05-1993'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1993-05-28
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Monaco'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Monaco' with 'Date of Admission: 28-05-1993'."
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
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Monaco', M49 code 492, ISO-alpha2 MC (the table carries ISO 3166-1 codes)."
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
  - title: "Country profile — Monaco"
    url: "https://www.echr.coe.int/documents/d/echr/cp_monaco_eng"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Ratified the European Convention on Human Rights in 2005'."
---

# Monaco

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes; the Council of Europe's member-state pages (coe.int, edoc.coe.int) by the European Court of Human Rights' 'ECHR in brief', the Convention (Article 59) and this country's profile. The replacements are official sources of international bodies, and they can be read from here. Re-checked the same day with `tools/reverify_quotes.py`: all 8 cited sources read; the only quoted passages not found again are those read earlier on coe.int, kept as earlier readings.

> **Verified 2026-08-27.** `coe.int` and ISO's OBP are both confirmed
> genuinely bot-walled (403) — the OBP is a JavaScript application with
> no static content to fetch. Two Wikipedia articles were read directly
> instead and independently confirm Council of Europe membership with an
> exact accession date, a genuine majority (3 of 5 cited pages).

## Description

Monaco (ISO 3166-1 alpha-2: **`MC`**) is a **base country anchor**,
created so that entities scoped to it have somewhere to attach. No Monaco
entity is modelled yet.

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Not a member, not a candidate |
| Euro area | No |
| Schengen area | No |
| Council of Europe | Member since **5 October 2004** |

Confirmed by reading Wikipedia's "Member states of the Council of
Europe" article directly (2026-08-27): its own accession table gives
the exact date, replacing the bare year this entity previously carried
on general reference knowledge alone.

## The euro by agreement, and Schengen by proxy

Monaco uses the **euro under a monetary agreement** with the EU,
like [[AD]], [[SM]] and [[VA]], and is inside the Schengen area in practice
through its open border with [[FR]] without being a Schengen member in its
own right.

It joined [[INTL-COE]] on 5 October 2004, the second-most-recent
accession after [[ME]] (11 May 2007).

## What this anchor does not yet carry

Nothing beyond membership. Since 2026-11-30 it carries the data protection authority ([[MC-APDP]]). There is
no open data portal, no statistics office, no interoperability framework
and no legislation attached to this entity. Each of those exists in
reality; none has been researched.

## Sources

Listed in frontmatter, three of five read directly this pass — both
Wikipedia articles and government.nl. `coe.int` and ISO's OBP are both
genuinely bot-walled (403).

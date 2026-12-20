---
id: HR
type: country
name: Croatia
alternative_names:
  - Republic of Croatia
  - Hrvatska
  - Republika Hrvatska
description: >
  Country anchor entity for Croatia, a member state of the European Union
  since 1 July 2013. It is a base anchor: it carries the country's
  position in the European legal and institutional frameworks so that
  entities scoped to it have somewhere to attach, and since 2026-11-30 its data
  protection authority is modelled.

level: national
country: HR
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
  - HR-AZOP
  - HR-ZAKON-PROVEDBA-GDPR-2018
  - UN
relationships:
  - type: member-of
    target: EU
    source: fact
    evidence: "Croatia is one of the 27 member states of the European Union, having acceded on 1 July 2013; the Union's own list of EU countries records its accession date together with its Schengen and euro status (european-union.europa.eu 'EU countries'). Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Croatia' with 'Date of Admission: 22-05-1992'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1992-05-22
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Croatia'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Croatia among the 46 member States. No accession date is on the poster. Re-checked 2026-12-20 (coe.int and edoc.coe.int now answer 403): the European Court of Human Rights' country profile says 'Ratified the European Convention on Human Rights in 1997'; its 'ECHR in brief' covers 'the 46 Council of Europe member States that have ratified the Convention'; and Convention Article 59(1) opens it only to 'the members of the Council of Europe'. Any accession date in valid_from was read earlier, as stated above, and is not re-read here."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Croatia' with 'Date of Admission: 22-05-1992'."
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
    note: "Read directly 2026-12-20: 'Croatia', M49 code 191, ISO-alpha2 HR (the table carries ISO 3166-1 codes)."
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
  - title: "Country profile — Croatia"
    url: "https://www.echr.coe.int/documents/d/echr/cp_croatia_eng"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Ratified the European Convention on Human Rights in 1997'."
  - title: "Joining the euro area"
    url: "https://www.ecb.europa.eu/euro/intro/html/index.en.html"
    publisher: "European Central Bank"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: lists the countries that joined the euro area with their year, after the initial changeover (2002)."
---

# Croatia

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes; the Council of Europe's member-state pages (coe.int, edoc.coe.int) by the European Court of Human Rights' 'ECHR in brief', the Convention (Article 59) and this country's profile; the Council of the EU's euro timeline by the European Central Bank's 'Joining the euro area' page. The replacements are official sources of international bodies, and they can be read from here. Re-checked the same day with `tools/reverify_quotes.py`: all 8 cited sources read; the only quoted passages not found again are those read earlier on coe.int, kept as earlier readings.

> **Verified 2026-08-20.** Every cited source was read and confirmed to
> support what this entity says, including its accession date.
> `verification: primary-source`.

## Description

Croatia (ISO 3166-1 alpha-2: **`HR`**) is a **base country anchor**,
created so that entities scoped to it have somewhere to attach. No Croatia
entity is modelled yet.

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Member state since **1 July 2013** |
| Euro area | Since **1 January 2023** |
| Schengen area | Full member since **1 January 2023** |
| Council of Europe | Member since 1996 |
| EEA | Through EU membership |

> Accession dates in this table were confirmed against the Union's own
> list of member states on 2026-08-20.

## The most recent accession

Croatia is the **newest EU member state**, and the only one to
have joined since the Atlas's oldest modelled instruments were written.

It is also the only member state to have entered the euro area and the
Schengen area **on the same day**, 1 January 2023 — a combination no other
accession has managed.

## What this anchor does not yet carry

Nothing beyond membership. There is no national data protection authority,
no open data portal, no statistics office, no interoperability framework
and no legislation attached to this entity. Each of those exists in
reality; none has been researched.

No EU instrument in the Atlas carries `applies-in` → [[HR]] yet.
That is a gap rather than a finding: as a member state, every
directly applicable EU regulation the Atlas holds does apply here.

## Sources

Listed in frontmatter.

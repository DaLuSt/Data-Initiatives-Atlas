---
id: IT
type: country
name: Italy
alternative_names:
  - Italian Republic
  - Italia
  - Repubblica Italiana
description: >
  Country anchor entity for Italy, a member state of the European Union
  since 1958. It anchors six national entities: a data protection
  authority, a statistical institute, a digital-government agency, a
  digital-identity code and platform, and a national open data portal.

level: national
country: IT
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
  - INTL-COE
  - UN
relationships:
  - type: member-of
    target: EU
    source: fact
    evidence: "Confirmed verbatim by reading european-union.europa.eu's own 'EU countries' page directly (2026-08-25): 'Italy EU Member State since 1958, Euro area member since 1999, Schengen area member since 1997.' Corroborated independently by government.nl's own EU/EEA/EFTA/Schengen page, which lists Italy among the 27 EU member states. Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Map of the Council of Europe 46 member states' (edoc.coe.int, designed February 2024), read directly 2026-11-22 as a PDF, lists Italy among the 46 member states. The accession date in `valid_from` (1949-05-05) is from an encyclopedia's accession table, read earlier, because the Council's own chart of signatures on coe.int cannot be read from here; it is not in the poster. Anchor edge under metadata/relationship-types.md §2.3: it records Council of Europe membership and asserts no more than that. Replaces encyclopedia evidence for the membership itself (roadmap #767). Re-checked 2026-12-20 (coe.int and edoc.coe.int now answer 403): the European Court of Human Rights' country profile says 'Ratified the European Convention on Human Rights in 1955'; its 'ECHR in brief' covers 'the 46 Council of Europe member States that have ratified the Convention'; and Convention Article 59(1) opens it only to 'the members of the Council of Europe'. Any accession date in valid_from was read earlier, as stated above, and is not re-read here."
    confidence: high
    valid_from: 1949-05-05
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Italy' with 'Date of Admission: 14-12-1955'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1955-12-14
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Italy'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Italy' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Italy' with 'Date of Admission: 14-12-1955'."
  - title: "EU countries"
    url: "https://european-union.europa.eu/principles-countries-history/eu-countries_en"
    publisher: "European Union"
    accessed: "2026-08-25"
  - title: "EU, EEA, EFTA and Schengen Area countries"
    url: "https://www.government.nl/themes/international-cooperation/european-union/eu-eea-efta-and-schengen-area-countries"
    publisher: "Government of the Netherlands"
    accessed: "2026-08-25"
  - title: "Member states of the Council of Europe"
    url: "https://en.wikipedia.org/wiki/Member_states_of_the_Council_of_Europe"
    publisher: "Wikipedia"
    accessed: "2026-09-30"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Italy', M49 code 380, ISO-alpha2 IT (the table carries ISO 3166-1 codes)."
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
  - title: "Country profile — Italy"
    url: "https://www.echr.coe.int/documents/d/echr/cp_italy_eng"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Ratified the European Convention on Human Rights in 1955'."
  - title: "Joining the euro area"
    url: "https://www.ecb.europa.eu/euro/intro/html/index.en.html"
    publisher: "European Central Bank"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: lists the countries that joined the euro area with their year, after the initial changeover (2002)."
---

# Italy

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes; the Council of Europe's member-state pages (coe.int, edoc.coe.int) by the European Court of Human Rights' 'ECHR in brief', the Convention (Article 59) and this country's profile; the Council of the EU's euro timeline by the European Central Bank's 'Joining the euro area' page. The replacements are official sources of international bodies, and they can be read from here. Re-checked the same day with `tools/reverify_quotes.py`: all 9 cited sources read; the only quoted passages not found again are those read earlier on coe.int, kept as earlier readings.

> **Re-verified 2026-08-25.** `european-union.europa.eu` and
> `government.nl` were read directly and confirm EU, euro-area and
> Schengen membership verbatim. `coe.int`, `consilium.europa.eu` and
> `iso.org` remain genuinely bot-walled (403) even with an honest,
> identifying User-Agent and stay cited but unread. This entity's own
> body text was also out of date — it described Italy as carrying "no
> national entities," which had not been true since [[IT-AGID]],
> [[IT-CAD]], [[IT-DATI-GOV-IT]], [[IT-ISTAT]] and [[IT-SPID]] were
> added and [[IT-GARANTE]] was re-verified in an earlier pass. Fixed
> below.
>
> **Confirmed 2026-09-30**: this entity's Council of Europe founding
> membership, previously prose-only, now carries a typed `part-of`
> relationship sourced from Wikipedia's dedicated member-states article
> (5 May 1949), since `coe.int` itself remains bot-walled.

## Description

Italy (ISO 3166-1 alpha-2: **`IT`**) anchors six national entities: a
data protection authority ([[IT-GARANTE]]), a statistical institute
([[IT-ISTAT]]), a digital-government agency ([[IT-AGID]]), a digital
administration code and identity platform ([[IT-CAD]], [[IT-SPID]])
and a national open data portal ([[IT-DATI-GOV-IT]]).

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Member state since **1958** |
| Euro area | Since **1999** |
| Schengen area | Since **1997** |
| Council of Europe | Founder member, 5 May 1949 |
| EEA | Through EU membership |

> EU, euro-area and Schengen dates are confirmed verbatim by
> `european-union.europa.eu`, read directly on 2026-08-25. The Council
> of Europe founding-membership date is confirmed 2026-09-30 by
> Wikipedia's dedicated member-states article; `coe.int` itself remains
> bot-walled even with an honest User-Agent.

## A founding member of both organisations

Italy is one of the **six founding members of the European
Communities** — with [[BE]], [[DE]], [[FR]], [[LU]] and [[NL]] — and one of
the ten founding members of [[INTL-COE]], joining 5 May 1949, confirmed
2026-09-30 via Wikipedia's dedicated member-states article since
`coe.int` itself remains bot-walled.

## Six national entities, all re-verified

As of 2026-08-25 every entity scoped to Italy carries
`verification: primary-source`: [[IT-GARANTE]] (re-verified 2026-08-21,
an earlier pass), and [[IT-AGID]], [[IT-CAD]], [[IT-DATI-GOV-IT]],
[[IT-ISTAT]] and [[IT-SPID]] (this pass). See `countries/it/index.md`
for the full list.

No EU instrument in the Atlas carries `applies-in` → [[IT]] yet.
That is a gap rather than a finding: as a member state, every
directly applicable EU regulation the Atlas holds does apply here.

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

Listed in frontmatter. `european-union.europa.eu` and `government.nl`
were read directly this pass; `coe.int`, `consilium.europa.eu` and
`iso.org` remain bot-walled (403) even with an honest User-Agent.
Wikipedia's dedicated Council of Europe member-states article, read
directly 2026-09-30, supplies the accession date `coe.int` itself could
not.

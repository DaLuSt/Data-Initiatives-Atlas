---
id: IS
type: country
name: Iceland
alternative_names:
  - Iceland
  - Ísland
  - Lýðveldið Ísland
description: >
  Country anchor entity for Iceland, a member of the European Free Trade
  Association and a party to the Agreement on the European Economic Area,
  and not a member of the European Union. It is a base anchor: it carries
  the country's position in the European legal and institutional
  frameworks so that entities scoped to it have somewhere to attach. Its
  first national entities are the data protection authority Persónuvernd
  and Act No. 90/2018 on data protection and the processing of personal
  data.

level: national
country: IS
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
  - INTL-COE
  - UN
relationships:
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Map of the Council of Europe 46 member states' (edoc.coe.int, designed February 2024), read directly 2026-11-22 as a PDF, lists Iceland among the 46 member states. The accession date in `valid_from` (1950-03-07) is from an encyclopedia's accession table, read earlier, because the Council's own chart of signatures on coe.int cannot be read from here; it is not in the poster. Anchor edge under metadata/relationship-types.md §2.3: it records Council of Europe membership and asserts no more than that. Replaces encyclopedia evidence for the membership itself (roadmap #767). Re-checked 2026-12-20 (coe.int and edoc.coe.int now answer 403): the European Court of Human Rights' country profile says 'Ratified the European Convention on Human Rights in 1953'; its 'ECHR in brief' covers 'the 46 Council of Europe member States that have ratified the Convention'; and Convention Article 59(1) opens it only to 'the members of the Council of Europe'. Any accession date in valid_from was read earlier, as stated above, and is not re-read here."
    confidence: high
    valid_from: 1950-03-07
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Iceland' with 'Date of Admission: 19-11-1946'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1946-11-19
    valid_until: null
  - type: member-of
    target: INTL-EFTA
    source: fact
    evidence: "The Government of the Netherlands' page 'EU, EEA, EFTA and Schengen Area countries' (government.nl, read directly 2026-12-03): 'The 4 EFTA countries ... It has 4 Member States: Iceland Liechtenstein Norway Switzerland'. Iceland is one of them. Medium: an EU member state's government, not EFTA's own page (efta.int answered 403 on 2026-12-03)."
    confidence: medium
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
    note: "Read directly: lists 'Iceland' with 'Date of Admission: 19-11-1946'."
  - title: "The European Free Trade Association"
    url: "https://www.efta.int/about-efta/european-free-trade-association"
    publisher: "European Free Trade Association (EFTA)"
    accessed: "2026-08-22"
  - title: "EU, EEA, EFTA and Schengen Area countries"
    url: "https://www.government.nl/themes/international-cooperation/european-union/eu-eea-efta-and-schengen-area-countries"
    publisher: "Government of the Netherlands"
    accessed: "2026-08-22"
  - title: "Member states of the Council of Europe"
    url: "https://en.wikipedia.org/wiki/Member_states_of_the_Council_of_Europe"
    publisher: "Wikipedia"
    accessed: "2026-09-30"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Iceland', M49 code 352, ISO-alpha2 IS (the table carries ISO 3166-1 codes)."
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
  - title: "Country profile — Iceland"
    url: "https://www.echr.coe.int/documents/d/echr/cp_iceland_eng"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Ratified the European Convention on Human Rights in 1953'."
---

# Iceland

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes; the Council of Europe's member-state pages (coe.int, edoc.coe.int) by the European Court of Human Rights' 'ECHR in brief', the Convention (Article 59) and this country's profile. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Verified 2026-08-22.** `efta.int` and `government.nl` were both read
> directly and confirm Iceland's EFTA and EEA membership verbatim.
> `coe.int` and `iso.org` remain bot-walled (403) even with an honest,
> identifying User-Agent — unlike `efta.int`, whose apparent block
> earlier this session turned out to be User-Agent-specific, these two
> are genuinely closed and stay cited but unread.
>
> **Confirmed 2026-09-30**: the Council of Europe membership claim below
> is now sourced with an accession date — 7 March 1950 — from
> Wikipedia's dedicated Council of Europe article, since `coe.int` itself
> remains bot-walled.

## Description

Iceland (ISO 3166-1 alpha-2: **`IS`**) is a country anchor, created so
that entities scoped to it have somewhere to attach. Two Icelandic entities
are now modelled: [[IS-PERSONUVERND]] and [[IS-PERSONUVERNDARLOG]].

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Not a member, not a candidate |
| Euro area | No |
| Schengen area | Member |
| Council of Europe | Member since 7 March 1950 |
| EFTA / EEA | Member of [[INTL-EFTA]]; party to [[INTL-EEA-AGREEMENT]] |

> The **EFTA/EEA row** is directly confirmed — see below. The **Council of
> Europe row** is now sourced too, from Wikipedia's dedicated member-states
> article (2026-09-30), since `coe.int` itself remains bot-walled.

## The second EEA EFTA state in the Atlas

Confirmed by reading efta.int's own "The European Free Trade
Association" page directly (2026-08-22, fetched with an honest,
identifying User-Agent — efta.int returns a bot-defense challenge to a
browser User-Agent but real content to one that names itself as a bot):
"The European Free Trade Association (EFTA) is the intergovernmental
organisation of Iceland, Liechtenstein, Norway and Switzerland," and
"three of the four EFTA States – Iceland, Liechtenstein and Norway – in
a single market" under the EEA Agreement. Corroborated by reading
government.nl's own "EU, EEA, EFTA and Schengen Area countries" page
directly: Iceland is listed among both "The 30 EEA countries" and "The
4 EFTA countries."

Iceland is a party to [[INTL-EEA-AGREEMENT]] and a member of
[[INTL-EFTA]], not of the European Union — the same position as [[NO]], and
described at length on that entity.

EU acts do not apply in Iceland by force of Union law. They take effect only
once incorporated into the EEA Agreement by a decision of the **EEA Joint
Committee** and then implemented in Icelandic law, which is why no
`applies-in` edge from an EU instrument points here.

One such decision is now modelled: [[INTL-EEA-JCD-154-2018]], which
incorporated [[EU-GDPR]] and carries `applies-in` to [[IS]], [[LI]] and
[[NO]].

Iceland, [[LI]] and [[NO]] are the three **EEA EFTA states**; [[CH]] is the
fourth EFTA member and is in neither the EU nor the EEA.

## What this anchor does not yet carry

The **data protection layer only**. [[IS-PERSONUVERND]] and
[[IS-PERSONUVERNDARLOG]] were added on 2026-08-21 to test whether the
Norwegian EEA pattern generalises — see [[IS-PERSONUVERNDARLOG]] for the
three-way comparison, and `discovery/research-queue.md` for what is still
missing.

There is no open data portal, no statistics office, no interoperability
framework and no cyber authority. Iceland is also the only member of
[[INTL-NIIS]] with no X-Road deployment modelled.

## Sources

Listed in frontmatter. `efta.int` and `government.nl` were read directly
this pass; `coe.int` and `iso.org` remain bot-walled (403) even with an
honest User-Agent. Wikipedia's dedicated Council of Europe member-states
article, read directly 2026-09-30, supplies the accession date `coe.int`
itself could not.

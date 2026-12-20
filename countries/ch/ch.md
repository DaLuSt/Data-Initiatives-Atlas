---
id: CH
type: country
name: Switzerland
alternative_names:
  - Swiss Confederation
  - Schweiz
  - Suisse
  - Svizzera
description: >
  Country anchor entity for Switzerland, the ninth national scope covered by
  the Data Initiatives Atlas and the first that is neither a member state of
  the European Union nor a party to the Agreement on the European Economic
  Area. Its relationship with the Union runs through bilateral agreements,
  and its data protection law is autonomous rather than an implementation of
  the GDPR.

level: national
country: CH
region: null

status: active
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-20"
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
    evidence: "The Council of Europe's own poster 'Map of the Council of Europe 46 member states' (edoc.coe.int, designed February 2024), read directly 2026-11-22 as a PDF, lists Switzerland among the 46 member states. The accession date in `valid_from` (1963-05-06) is from an encyclopedia's accession table, read earlier, because the Council's own chart of signatures on coe.int cannot be read from here; it is not in the poster. Anchor edge under metadata/relationship-types.md §2.3: it records Council of Europe membership and asserts no more than that. Replaces encyclopedia evidence for the membership itself (roadmap #767). Re-checked 2026-12-20 (coe.int and edoc.coe.int now answer 403): the European Court of Human Rights' country profile says 'Ratified the European Convention on Human Rights in 1974'; its 'ECHR in brief' covers 'the 46 Council of Europe member States that have ratified the Convention'; and Convention Article 59(1) opens it only to 'the members of the Council of Europe'. Any accession date in valid_from was read earlier, as stated above, and is not re-read here."
    confidence: high
    valid_from: 1963-05-06
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Switzerland' with 'Date of Admission: 10-09-2002'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 2002-09-10
    valid_until: null
  - type: member-of
    target: INTL-EFTA
    source: fact
    evidence: "The Government of the Netherlands' page 'EU, EEA, EFTA and Schengen Area countries' (government.nl, read directly 2026-12-03): 'The 4 EFTA countries ... It has 4 Member States: Iceland Liechtenstein Norway Switzerland'. Switzerland is one of them. Medium: an EU member state's government, not EFTA's own page (efta.int answered 403 on 2026-12-03)."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Switzerland' with year of membership 1967. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "EU, EEA, EFTA and Schengen Area countries"
    url: "https://www.government.nl/themes/international-cooperation/european-union/eu-eea-efta-and-schengen-area-countries"
    publisher: "Government of the Netherlands"
    accessed: "2026-12-03"
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Switzerland' with 'Date of Admission: 10-09-2002'."
  - title: "Member states of the Council of Europe"
    url: "https://en.wikipedia.org/wiki/Member_states_of_the_Council_of_Europe"
    publisher: "Wikipedia"
    accessed: "2026-09-30"
  - title: "Switzerland"
    url: "https://en.wikipedia.org/wiki/Switzerland"
    publisher: "Wikipedia"
    accessed: "2026-08-22"
  - title: "Neues Datenschutzgesetz (revDSG)"
    url: "https://www.kmu.admin.ch/de/neues-datenschutzgesetz-revdsg"
    publisher: "KMU-Portal, Staatssekretariat für Wirtschaft (SECO)"
    accessed: "2026-08-22"
  - title: "Bundesgesetz über den Einsatz elektronischer Mittel zur Erfüllung von Behördenaufgaben (EMBAG)"
    url: "https://digital.swiss/de/aktionsplan/massnahme/bundesgesetz-uber-den-einsatz-elektronischer-mittel-zur-erfullung-von-behordenaufgaben-embag"
    publisher: "digital.swiss / Bundeskanzlei"
    accessed: "2026-08-22"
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
  - title: "Country profile — Switzerland"
    url: "https://www.echr.coe.int/documents/d/echr/cp_switzerland_eng"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Ratified the European Convention on Human Rights in 1974'."
---

# Switzerland

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked the Council of Europe's member-state pages (coe.int, edoc.coe.int) by the European Court of Human Rights' 'ECHR in brief', the Convention (Article 59) and this country's profile. The replacements are official sources of international bodies, and they can be read from here. Re-checked the same day with `tools/reverify_quotes.py`: all 9 cited sources read; the only quoted passages not found again are those read earlier on coe.int, kept as earlier readings.

> **Verified 2026-08-22.** en.wikipedia.org's Switzerland article was read
> directly and confirms "Switzerland," "Swiss Confederation," "Schweiz,"
> "Suisse" and "Svizzera" verbatim. The ISO Online Browsing Platform
> citation has been dropped: it is bot-walled (403) and was never read.
> `coe.int` is also bot-walled, so the Council of Europe membership edge
> could not be independently re-confirmed this pass and is retained
> rather than removed — see that relationship's evidence.
>
> **Confirmed 2026-09-30**: that edge is now sourced with an accession
> date — 6 May 1963 — from Wikipedia's dedicated Council of Europe
> article, since `coe.int` itself remains bot-walled.

## Description

Switzerland (ISO 3166-1 alpha-2: **`CH`**) is the **ninth country** in the
Atlas and completes the set of four possible relationships to EU law.

## The fourth pattern

| Country type | How EU law reaches it | In the Atlas |
|---|---|---|
| Member state | Directly applicable, or transposed | [[NL]], [[DE]], [[BE]], [[FR]], [[ES]], [[PL]], [[IE]] |
| Former member state | Assimilated law, adequacy, extraterritorial scope | [[GB]] |
| EEA EFTA state | Incorporation by Joint Committee decision, then national implementation | [[NO]] |
| **Neither** | **Autonomous national law, plus an adequacy decision and bilateral agreements** | **Switzerland** |

Switzerland is not in the Union, not in the EEA, and not — unlike [[GB]] —
a former member with a body of assimilated Union law. It is the cleanest
case in the Atlas of a European country whose data law is **its own**.

## Autonomous, but not independent

The Swiss position is not indifference to EU law, and the entity would
mislead if it implied that.

[[CH-REVDSG]] replaced a 1992 act that, in the sources' words, no longer met
the EU's level of data protection. The revision was driven by the need to
**maintain Switzerland's adequacy status** under [[EU-GDPR]] Article 45, so
that data can keep flowing from the Union to Switzerland without additional
safeguards, and to prevent competitive disadvantage for Swiss companies
trading with EU ones.

So the influence is real and the mechanism is entirely different from every
other country here:

- **A member state** implements because it must.
- **[[NO]]** implements because the EEA Joint Committee incorporated the
  act.
- **Switzerland legislates for itself, and aims at a standard it is
  measured against.** The pressure is commercial and diplomatic, not legal.

## ⚠ No `applies-in` edge from any EU instrument points at Switzerland

None is asserted. Unlike [[NO]], where the question is *which instrument*
carries the effect, here there is no route at all: no Union act applies in
Switzerland by force of Union law, and no Joint Committee mechanism
substitutes for one.

[[EU-GDPR]] still reaches Swiss businesses through its **extraterritorial
scope** under Article 3, where they target or monitor people in the Union —
but that is the Regulation applying to a *controller*, not applying *in a
country*, and the Atlas has no relationship type that says so. It is
recorded here in prose. The same distinction is drawn on [[GB]].

## Not modelled

- **The EU–Switzerland adequacy decision** is now modelled as
  [[EU-CH-ADEQUACY]]; it was a gap while the Atlas held only
  [[EU-UK-ADEQUACY]].
- **The bilateral agreements** (*Bilaterale I* and *II*) and the framework
  agreement negotiations, which define the whole relationship.
- **The cantons.** Switzerland is federal, and each canton has its own data
  protection authority and its own administration. The Atlas has no
  sub-national level — the same limit recorded for the German Länder on
  [[DE-BFDI]] and, more sharply here, because Swiss federalism devolves more.

## Sources

Listed in frontmatter. The Wikipedia article was read directly this
pass; `coe.int` remains cited but unread, bot-walled. Wikipedia's
separate, dedicated Council of Europe member-states article, read
directly 2026-09-30, supplies the accession date `coe.int` itself could
not.

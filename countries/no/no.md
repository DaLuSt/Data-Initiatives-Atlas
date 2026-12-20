---
id: "NO"
type: country
name: Norway
alternative_names:
  - Kingdom of Norway
  - Norge
  - Noreg
description: >
  Country anchor entity for Norway, the eighth national scope covered by the
  Data Initiatives Atlas and the first that is a party to the Agreement on
  the European Economic Area without being a member of the European Union.
  EU acts do not apply in Norway by force of Union law; they take effect
  only once incorporated into the EEA Agreement by a decision of the EEA
  Joint Committee and then implemented in Norwegian law.

level: national
country: "NO"
region: null

status: active
confidence: medium
coverage: medium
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
    evidence: "The Council of Europe's own poster 'Map of the Council of Europe 46 member states' (edoc.coe.int, designed February 2024), read directly 2026-11-22 as a PDF, lists Norway among the 46 member states. The accession date in `valid_from` (1949-05-05) is from an encyclopedia's accession table, read earlier, because the Council's own chart of signatures on coe.int cannot be read from here; it is not in the poster. Anchor edge under metadata/relationship-types.md §2.3: it records Council of Europe membership and asserts no more than that. Replaces encyclopedia evidence for the membership itself (roadmap #767). Re-checked 2026-12-20 (coe.int and edoc.coe.int now answer 403): the European Court of Human Rights' country profile says 'Ratified the European Convention on Human Rights in 1952'; its 'ECHR in brief' covers 'the 46 Council of Europe member States that have ratified the Convention'; and Convention Article 59(1) opens it only to 'the members of the Council of Europe'. Any accession date in valid_from was read earlier, as stated above, and is not re-read here."
    confidence: high
    valid_from: 1949-05-05
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Norway' with 'Date of Admission: 27-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-27
    valid_until: null
  - type: member-of
    target: INTL-EFTA
    source: fact
    evidence: "The Government of the Netherlands' page 'EU, EEA, EFTA and Schengen Area countries' (government.nl, read directly 2026-12-03): 'The 4 EFTA countries ... It has 4 Member States: Iceland Liechtenstein Norway Switzerland'. Norway is one of them. Medium: an EU member state's government, not EFTA's own page (efta.int answered 403 on 2026-12-03)."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Norway' with year of membership 1966. The year is in the evidence only: no day is given."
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
  - title: "EU, EEA, EFTA and Schengen Area countries"
    url: "https://www.government.nl/themes/international-cooperation/european-union/eu-eea-efta-and-schengen-area-countries"
    publisher: "Government of the Netherlands"
    accessed: "2026-12-03"
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Norway' with 'Date of Admission: 27-11-1945'."
  - title: "Member states of the Council of Europe"
    url: "https://en.wikipedia.org/wiki/Member_states_of_the_Council_of_Europe"
    publisher: "Wikipedia"
    accessed: "2026-09-30"
  - title: "Norway"
    url: "https://en.wikipedia.org/wiki/Norway"
    publisher: "Wikipedia"
    accessed: "2026-08-22"
  - title: "Decision of the EEA Joint Committee No 154/2018 of 6 July 2018 amending Annex XI and Protocol 37 to the EEA Agreement"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv:OJ.L_.2018.183.01.0023.01.ENG"
    publisher: "EUR-Lex / Publications Office of the European Union"
    accessed: "2026-08-22"
  - title: "Data Protected — Norway"
    url: "https://www.linklaters.com/en/insights/data-protected/data-protected---norway"
    publisher: "Linklaters"
    accessed: "2026-08-22"
  - title: "Norway's agreements with the EU"
    url: "https://www.regjeringen.no/en/topics/european-policy/norway-eu/eos-avtalen/id685024/"
    publisher: "Regjeringen (Norwegian Government)"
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
  - title: "Country profile — Norway"
    url: "https://www.echr.coe.int/documents/d/echr/cp_norway_eng"
    publisher: "European Court of Human Rights (Council of Europe)"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Ratified the European Convention on Human Rights in 1952'."
---

# Norway

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked the Council of Europe's member-state pages (coe.int, edoc.coe.int) by the European Court of Human Rights' 'ECHR in brief', the Convention (Article 59) and this country's profile. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Verified 2026-08-22.** en.wikipedia.org's Norway article, EUR-Lex's
> own text of JCD No 154/2018, and the European Parliament's EEA/EFTA
> fact sheet were all read directly this pass — the network egress
> restriction this caveat originally described no longer applies to
> `eur-lex.europa.eu` or `europarl.europa.eu`, matching what the UK and
> German batches found for `legislation.gov.uk`. `coe.int` and
> `www.iso.org` remain bot-walled; the ISO citation has been dropped
> (unread, unattested) and Wikipedia added in its place for the
> alternative names. `regjeringen.no` (the Norwegian government's own
> site) is also Cloudflare-bot-walled ("Just a moment...") and stays
> cited but unread.
>
> **Confirmed 2026-09-30**: the Council of Europe membership claim below
> is now sourced with an accession date — 5 May 1949, as a founder
> member — from Wikipedia's dedicated Council of Europe article, since
> `coe.int` itself remains bot-walled.

## Description

Norway (ISO 3166-1 alpha-2: **`NO`**) is the **eighth country** in the
Atlas, after [[NL]], [[DE]], [[BE]], [[FR]], [[ES]], [[PL]] and [[GB]].

It is the first **EEA** country the Atlas holds — a party to the Agreement
on the European Economic Area, and not a member of the European Union.

## The third relationship to EU law in this Atlas

The Atlas now records three distinct ways a country can stand to an EU
instrument, and Norway is the one that needed a new explanation:

| Country type | How an EU act reaches it | Example |
|---|---|---|
| **Member state** ([[NL]], [[DE]], [[BE]], [[FR]], [[ES]], [[PL]], [[IE]]) | Directly applicable, or transposed | [[EU-GDPR]] `applies-in` [[NL]] |
| **Former member state** ([[GB]]) | Assimilated law, adequacy, extraterritorial scope — **no `applies-in` at all** | [[GB-UK-GDPR]] `derived-from` [[EU-GDPR]] |
| **EEA EFTA state** (Norway) | **Incorporation** into the EEA Agreement by Joint Committee decision, *then* national implementation | see below |
| **Neither** ([[CH]]) | Autonomous law plus an adequacy decision | see [[CH]] |

## Incorporation is not direct applicability

This is the distinction the batch exists to record.

[[EU-GDPR]] was incorporated into **Annex XI of the EEA Agreement** by
**Decision of the EEA Joint Committee No 154/2018 of 6 July 2018**. Only then
did it take effect in Norway, through
[[NO-PERSONOPPLYSNINGSLOVEN]], with effect from **20 July 2018** —
**two years and two months after** the Regulation became applicable in the
member states on 25 May 2018.

A member state has no such gap and no such step. Nothing in Norwegian law
gives an EU regulation force on its own.

The incorporation also came with an **adaptation**: Norway notifies its
supervisory authority to the **EEA Joint Committee** rather than to the
European Commission, and the GDPR's cooperation mechanisms run between
[[NO-DATATILSYNET]] and member-state authorities through EEA-specific
channels.

## ⚠ No `applies-in` edge from any EU instrument points at Norway

None is asserted, and this is a deliberate reading rather than a gap.

`applies-in` in this repository carries the member-state meaning: the
instrument applies of its own force, or through a transposition the
instrument itself requires. Neither is true here. Norwegian effect runs
through an EEA Joint Committee decision — **an instrument the Atlas does not
hold** — and then through a national act.

Asserting `applies-in` [[NO]] on [[EU-GDPR]] would make the Atlas say
Norway is in the same position as the Netherlands. It is not, and the
two-month gap in 2018 is the proof.

**The EEA Agreement and Joint Committee Decision 154/2018 are now entities:**
[[INTL-EEA-AGREEMENT]] and [[INTL-EEA-JCD-154-2018]]. Before they existed,
Norway's route to [[EU-GDPR]] was recorded in prose on
[[NO-PERSONOPPLYSNINGSLOVEN]] and here, and not in the graph. That was an
honest under-modelling, not a claim that no relationship existed.

## Not modelled

- ~~The **EFTA Surveillance Authority** and the **EFTA Court**~~ — Norway's
  counterparts to the Commission and the Court of Justice — ~~and the **EEA
  Joint Committee**, which takes the incorporation decisions~~ — now
  [[INTL-EFTA-SURVEILLANCE-AUTHORITY]], [[INTL-EFTA-COURT]] and
  [[INTL-EEA-JOINT-COMMITTEE]].
- ~~**The EEA Agreement itself**~~ — now [[INTL-EEA-AGREEMENT]].
- ~~**EFTA**~~ — now [[INTL-EFTA]], created in the European country batch.
- ~~**Iceland and Liechtenstein**, the other EEA EFTA states~~ — now [[IS]]
  and [[LI]], created in the same batch as base anchors.
- **The Schengen and Dublin association agreements**, under which Norway
  participates in instruments outside the EEA framework entirely.
- Any **sub-national** level. Norway's counties and municipalities are out
  of scope for the same reason everyone else's are: the Atlas has no
  `level: local` entity.

## Sources

Listed in frontmatter. The Wikipedia article, the EUR-Lex JCD text and
the European Parliament fact sheet were read directly this pass;
`coe.int` remains cited but unread (bot-walled), and `linklaters.com` /
`regjeringen.no` were fetched for the adjacent Norwegian entities in this
same pass rather than for this one specifically. Wikipedia's dedicated
Council of Europe member-states article, read directly 2026-09-30,
supplies the accession date `coe.int` itself could not.

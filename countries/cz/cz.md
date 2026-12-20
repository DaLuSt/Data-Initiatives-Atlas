---
id: CZ
type: country
name: Czechia
alternative_names:
  - Czech Republic
  - Česká republika
description: >
  Country anchor entity for Czechia, the thirteenth national scope covered by
  the Data Initiatives Atlas and its eleventh European Union member state.
  Used as the target of `country` fields for Czechia-scoped entities and of
  `applies-in` relationships from EU instruments.

level: national
country: CZ
region: EU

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
  - EU
  - UN
relationships:
  - type: member-of
    target: EU
    source: fact
    evidence: "Czechia is one of the 27 member states of the European Union, having acceded on 1 May 2004; the Union's own list of EU countries records its accession date together with its Schengen and euro status (european-union.europa.eu 'EU countries'). Anchor edge under metadata/relationship-types.md §2.3: it records EU membership and asserts no more than that. Added in the European country batch so that all fifty anchors carry the same membership edge."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Czechia' with 'Date of Admission: 19-01-1993'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1993-01-19
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Czech Republic'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The Council of Europe's own poster 'Council of Europe 46 Member States' (edoc.coe.int, designed by Latitude Mapping Ltd, February 2024; the PDF downloaded from the publication's page and read directly 2026-12-03) lists Czechia among the 46 member States. No accession date is on the poster."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Czechia' with 'Date of Admission: 19-01-1993'."
  - title: "EU countries"
    url: "https://european-union.europa.eu/principles-countries-history/eu-countries_en"
    publisher: "European Union"
    accessed: "2026-08-20"
  - title: "Digitální a informační agentura"
    url: "https://www.dia.gov.cz/cs"
    publisher: "Digitální a informační agentura (DIA)"
    accessed: "2026-08-20"
  - title: "Zákon o správě dat a řízeném přístupu otevírá cestu státu k efektivnímu rozhodování"
    url: "https://www.dia.gov.cz/cs/aktuality/zakon-o-sprave-dat-a-rizenem-pristupu-otevira-cestu-statu-k-efektivnimu-rozhodovani"
    publisher: "Digitální a informační agentura (DIA)"
    accessed: "2026-08-20"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Czechia', M49 code 203, ISO-alpha2 CZ (the table carries ISO 3166-1 codes)."
---

# Czechia

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Re-checked the same day with `tools/reverify_quotes.py`: all 5 cited sources read; the only quoted passages not found again are those read earlier on coe.int, kept as earlier readings.

> **Verified 2026-08-20.** Every cited source was read and confirmed to
> support what this entity says, including its accession date.
> `verification: primary-source`.

## Description

Czechia (ISO 3166-1 alpha-2: **`CZ`**) is the **thirteenth country** in the
Atlas and its **eleventh EU member state**. It doubles the Central European
sample, which was [[PL]] alone.

## What Czechia adds that no other country here has

**A general act on data management and controlled access.**

[[CZ-ZAKON-60-2026]] — *zákon o správě dat a řízeném přístupu* — is a
horizontal statute about how the **state itself** manages and shares its
data. Under it [[CZ-DIA]] becomes the **single information point** for
Czechia and the node connecting Czech data sources to the **European data
portal**.

Nothing else in the Atlas is quite this. The Netherlands has an
interbestuurlijke datastrategie ([[NL-IBDS]]) and a federative data system
([[NL-FDS]]) — but those are a strategy and a system, not an act. Czechia
legislated the thing.

## The naming question, answered the way ISO does

The country's short name in ISO 3166-1 is **Czechia**; *Czech Republic* is
the formal name and is recorded as an alternative. The Atlas follows the ISO
short name for the same reason it uses **GB** rather than UK: the standard is
what `metadata/schema.json` points at.

## EU instruments that apply in Czechia

Recorded as `applies-in` edges on the instruments themselves. See
`countries/cz/index.md`.

## Not modelled

- The **regions and municipalities**. No sub-national level exists in the
  Atlas.
- **Portál občana** and the Czech digital identity means.
- **Slovakia**, whose standardisation body shares a centenary with Czechia's
  and whose separation from it in 1993 makes the two institutional histories
  hard to read apart.

## Sources

Listed in frontmatter.

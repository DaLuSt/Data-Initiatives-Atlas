---
id: NL-WET-BAG
type: act
name: Wet basisregistratie adressen en gebouwen
alternative_names:
  - Wet BAG
  - BAG-wet
description: >
  Dutch act establishing the base registration of addresses and buildings.
  The act of 10 February 2017 amending it and other acts, on the
  modernisation and simplification of registration and supervision
  (Stb. 2017, 60), entered into force on 1 July 2018.

level: national
country: NL
region: EU

status: active
rank: ordinary
confidence: medium
coverage: medium
verification: primary-source
start_date: 2009-07-01
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - NL-KADASTER
related_entities:
  - NL-BASISREGISTRATIES
relationships:
  - type: applies-in
    target: NL
    source: fact
    evidence: "Wet basisregistratie adressen en gebouwen is a Dutch act, published on wetten.overheid.nl under identifier BWBR0023466 (wetten.overheid.nl/BWBR0023466), confirmed 2026-08-21. Anchor edge — added under the rule in metadata/relationship-types.md §2.3 that every entity must reach its scope anchor. It asserts scope and nothing more."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Besluit inwerkingtreding Wet basisregistraties adressen en gebouwen (Stb. 2009, 257)"
    url: "https://zoek.officielebekendmakingen.nl/stb-2009-257.html"
    publisher: "Staatsblad van het Koninkrijk der Nederlanden (officielebekendmakingen.nl)"
    accessed: "2026-11-28"
  - title: "Wet basisregistratie adressen en gebouwen — BWBR0023466"
    url: "https://wetten.overheid.nl/BWBR0023466"
    publisher: "Overheid.nl (wetten.nl)"
    accessed: "2026-08-21"
  - title: "Overzicht wet- en regelgeving basisregistratie adressen en gebouwen (BAG 2.0)"
    url: "https://www.geobasisregistraties.nl/basisregistraties/adressen-en-gebouwen/bag-wet-en-regelgeving"
    publisher: "Geobasisregistraties / Ministerie van BZK"
    accessed: "2026-08-21"
  - title: "Basisregistratie Adressen en Gebouwen"
    url: "https://nl.wikipedia.org/wiki/Basisregistratie_Adressen_en_Gebouwen"
    publisher: "Wikipedia"
    accessed: "2026-08-21"
  - title: "Wet basisregistratie adressen en gebouwen — informatie"
    url: "https://wetten.overheid.nl/BWBR0023466/informatie"
    publisher: "Overheid.nl (wetten.nl)"
    accessed: "2026-08-21"
---

# Wet basisregistratie adressen en gebouwen

> **Corrected 2026-11-28** (roadmap #775): `start_date` is the date of entry into force, **1 July 2009**, not the date the act was signed (2008-01-24). Source: the commencement decree, Stb. 2009, 257, read directly on zoek.officielebekendmakingen.nl: "Met ingang van 1 juli 2009 treden in werking: a. de Wet basisregistraties adressen en gebouwen, met uitzondering van paragraaf 2 van hoofdstuk 5 en de artikelen 42, 43 en 44".

> **Verified 2026-08-21.** Every cited source was read and confirmed to
> support what this entity says. `verification: primary-source`.

## Description

The statutory basis of [[NL-BAG]], the base registration of addresses and
buildings. BWBR0023466 and the official abbreviation `Wet BAG` are both
confirmed on the `wetten.overheid.nl` metadata page.

## The 2018 modernisation

The act of **10 February 2017** (Stb. 2017, 60) amended the Wet BAG and other
acts *"regarding the modernisation and simplification of registration and
supervision"*, and entered into force on **1 July 2018** — the change usually
called **BAG 2.0**. Confirmed on the geobasisregistraties.nl page, which
cites the same act by the same title, date and Staatsblad number, and on the
statute text itself, where the pre-2018 provisions are marked *"Vervallen per
01-07-2018"*.

## Correction

`start_date` was previously left `null`, on the reasoning that only the 2017
amendment's date was known. The original act's own "Origineel opschrift en
aanhef" on `wetten.overheid.nl` reads *"Wet van 24 januari 2008, houdende
regels omtrent de basisregistraties adressen en gebouwen"* — the original
Wet BAG was enacted 24 January 2008 (recorded as `start_date` until 2026-11-28; see the correction above).

## Relationships

- `applies-in` [[NL]] — an anchor edge.

The substantive edge runs the other way: [[NL-BAG]] `governed-by` this act.

## Which body

[[NL-KADASTER]] is listed under `organisations` because it maintains [[NL-BAG]], which this instrument governs (the edges are on [[NL-BAG]]). That is an association drawn from edges the Atlas already holds, not a statement of the instrument's text: which authority supervises compliance with it was not read. (Added 2026-11-14, roadmap #770.)

## Sources

Listed in frontmatter.

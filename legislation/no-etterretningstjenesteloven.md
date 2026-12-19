---
id: NO-ETTERRETNINGSTJENESTELOVEN
type: act
name: Lov om Etterretningstjenesten
alternative_names:
  - Etterretningstjenesteloven
  - Norwegian Intelligence Service Act
  - "LOV-2020-06-19-77"
description: >
  Norway's Intelligence Service Act, enacted 19 June 2020 and in force
  from 1 January 2021 (specific provisions phased in through
  2 September 2022), repealing the Act of 20 March 1998 no. 11 on the
  Norwegian Intelligence Service. It establishes the Norwegian
  Intelligence Service's mandate, authority and operational framework,
  and clarifies the operational distinction between the Intelligence
  Service and the Police Security Service (PST).

level: national
country: "NO"
region: null

status: active
rank: ordinary
confidence: medium
coverage: low
verification: primary-source

start_date: 2021-01-01
end_date: null
last_verified: "2026-12-19"
previous_version: NO-ETTERRETNINGSTJENESTE-1998
successor: null

domains:
  - DOMAIN-NATIONAL-SECURITY
organisations: []
related_entities:
  - "NO"
  - NO-ETTERRETNINGSTJENESTEN
  - NO-ETTERRETNINGSTJENESTE-1998
relationships:
  - type: applies-in
    target: "NO"
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. Confirmed by reading lovdata.no's own text of LOV-2020-06-19-77 directly (2026-09-13): 'Lov om Etterretningstjenesten (etterretningstjenesteloven),' enacted 19 June 2020, in force from 1 January 2021 with specific provisions phased in through 2 September 2022, replacing 'lov 20. mars 1998 nr. 11 om Etterretningstjenesten.' Independently corroborated by eos-utvalget.no — the Norwegian Parliament's own EOS oversight committee — read directly the same pass, which names this Act as the Norwegian Intelligence Service's primary legislation."
    confidence: high
    valid_from: 2021-01-01
    valid_until: null
  - type: supersedes
    target: NO-ETTERRETNINGSTJENESTE-1998
    source: fact
    evidence: "CLOSES A PREVIOUSLY-FLAGGED GAP (this entity's own 'not itself an Atlas entity' note). Confirmed by reading lovdata.no's own record for LOV-1998-03-20-11 directly (2026-09-17): the 1998 Act was repealed 1 January 2021 by this Act, matching the repeal citation already read on this file."
    confidence: high
    valid_from: "2021-01-01"
    valid_until: null

sources:
  - title: "Lov om Etterretningstjenesten (etterretningstjenesteloven) — LOV-2020-06-19-77"
    url: "https://lovdata.no/dokument/NL/lov/2020-06-19-77"
    publisher: "Lovdata"
    accessed: "2026-12-19"
  - title: "Legal framework — EOS Committee"
    url: "https://eos-utvalget.no/en/home/about-the-eos-committee/legal-framework/"
    publisher: "EOS-utvalget (Norwegian Parliamentary Intelligence Oversight Committee)"
    accessed: "2026-12-19"
  - title: "Lov om Etterretningstjenesten — LOV-1998-03-20-11"
    url: "https://lovdata.no/dokument/NLO/lov/1998-03-20-11"
    publisher: "Lovdata"
    accessed: "2026-12-19"
---

# Lov om Etterretningstjenesten (Etterretningstjenesteloven)

> **Re-checked 2026-12-19** (roadmap #1096, `tools/reverify_quotes.py`): all 3 cited sources opened again; every passage quoted from them was found again, unchanged. The phrases it does not find there are the Atlas's own earlier notes (a gap this entity closed, or another entity's wording), not source text.

> **Created 2026-09-13**, closing part of `discovery/unresolved.md` row
> #112: Norway's foreign/military intelligence service was named but
> unmodelled, three weeks after a batch that gave seven other countries
> both an intelligence service and a security/counter-intelligence
> service. `lovdata.no`'s own text and the EOS Committee's own legal
> framework page were read directly.
>
> **Narrowed 2026-09-17.** The 1998 predecessor act, previously named
> only in prose, is now [[NO-ETTERRETNINGSTJENESTE-1998]] — `supersedes`
> added below.

## Description

Confirmed by reading `lovdata.no` directly: **"Lov om Etterretningstjenesten
(etterretningstjenesteloven)"**, enacted **19 June 2020**, in force from
**1 January 2021**, with specific provisions phased in through
**2 September 2022**. It repeals **"lov 20. mars 1998 nr. 11 om
Etterretningstjenesten"** (the 1998 Intelligence Service Act).

Confirmed by reading `eos-utvalget.no` — the Norwegian Parliament's own
EOS Committee, which oversees all of Norway's intelligence and security
services — directly: the 2020 Act "clarif[ies] operational distinctions
between the Intelligence Service and the Police Security Service" (PST)
alongside "establishing stricter regulatory controls."

## Relationships

- `applies-in` [[NO]] — scope anchor. [[NO-ETTERRETNINGSTJENESTEN]]
  carries the inverse `governed-by` edge pointing here, recorded on its
  own file.
- `supersedes` [[NO-ETTERRETNINGSTJENESTE-1998]] — added 2026-09-17,
  closing this file's own previous non-assertion.

## Not modelled

- The Act's substantive chapters (organisation, tasks, personal-data
  processing) beyond the enactment/repeal facts recorded above.

## Sources

Listed in frontmatter, both read directly 2026-09-13; a third source
(the 1998 predecessor's own lovdata.no record) added and read directly
2026-09-17.

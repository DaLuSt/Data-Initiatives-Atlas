---
id: CF
type: country
name: "Central African Republic"
description: >
  Country anchor entity for Central African Republic. A base anchor created on 2026-11-29 from the country's English Wikipedia article,
  on the owner's instruction, so that every UN member state has an anchor; it carries no national entities yet and awaits
  verification against a primary source.

level: national
country: CF
region: null

status: active
confidence: low
coverage: low
verification: unverified

start_date: null
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - UN
  - CF-ARCEP
relationships:
  - type: participates-in
    target: UN
    source: fact
    evidence: "Wikipedia's 'Member states of the United Nations' table, read directly 2026-11-29, lists 'Central African Republic' with the date of admission 20 September 1960. A secondary source, used on the owner's instruction of 2026-11-29; to be verified against the UN's own member-state list (un.org answered 403 that day). Anchor edge under metadata/relationship-types.md §2.3."
    confidence: low
    valid_from: 1960-09-20
    valid_until: null

sources:
  - title: "Central African Republic — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Central_African_Republic"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly: the infobox gives the ISO 3166 code CF. A secondary source, used on the owner's instruction of 2026-11-29; to be verified against a primary source."
  - title: "Member states of the United Nations — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Member_states_of_the_United_Nations"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly: the table of member states and their dates of admission."
---

# Central African Republic

> **Base anchor from Wikipedia, awaiting verification** (created 2026-11-29, roadmap #451). Created on the owner's
> instruction from the country's English Wikipedia article, read directly, which gives the ISO 3166 code `CF`.
> `verification: unverified` and `confidence: low` mark it for a later check against a primary source (the UN's
> member-state list, an official government site); `discovery/unresolved.md` row #293 lists all 25 such anchors.

## Description

Central African Republic (ISO 3166-1 alpha-2: **`CF`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Central African Republic have somewhere to attach. Since 2026-11-29 it carries the electronic-communications regulator ([[CF-ARCEP]]), known only from its own
holding page.

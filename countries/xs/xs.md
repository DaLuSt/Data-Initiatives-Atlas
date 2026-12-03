---
id: XS
type: country
name: "Sahrawi Arab Democratic Republic"
alternative_names:
  - "Sahrawi Republic"
  - "SADR"
description: >
  Anchor entity for the Sahrawi Arab Democratic Republic, a Member State of the African Union since 22 February 1982 (the
  AU's own Member States page, which names it "Sahrawi Republic"). It exists so that the Atlas can record that membership.
  It has no ISO 3166-1 code and no UN M49 code: `XS` is a code from ISO's user-assigned range, chosen by the Atlas (it
  is not used by any standards body for this entity), like `XK` for Kosovo. The entity records what the African Union's
  page says and takes no position on recognition or on the status of the territory of Western Sahara (ISO code EH,
  which is a different thing and is not used here).

level: national
country: XS
region: null

status: active
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-03"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - INTL-AU
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists the Sahrawi Arab Democratic Republic (Sahrawi Republic) among the 55 Member States, in the Northern Africa region, with 'Date of joining the OAU or AU': 22 February 1982."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — African Union (country profiles)"
    url: "https://au.int/en/member_states/countryprofiles2"
    publisher: "African Union"
    accessed: "2026-12-03"
---

# Sahrawi Arab Democratic Republic

> **Created 2026-12-03** (roadmap #539; the owner's decision of 2026-12-03 to give the AU's only unanchored Member State an anchor, with the code `XS`). From the African Union's Member States page, read directly. It is the second named exception to the ISO-code rule (`metadata/ontology.md` §2.1, `countries/README.md`), after `XK`. It has no region in the site's country filter, because the UN M49 table it is grouped by does not list it.

## Relationships

`member-of` [[INTL-AU]] (joined the OAU on 22 February 1982, per the AU's page; the date is in the evidence, not in `valid_from`, as for the other AU members).

## Sources

Listed in frontmatter, read directly.

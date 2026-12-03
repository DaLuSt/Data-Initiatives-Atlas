---
id: PS
type: country
name: "State of Palestine"
alternative_names:
  - "Palestine"
description: >
  Country anchor entity for the State of Palestine, created on 2026-12-03 (owner decision) so that its memberships of
  the Organisation of Islamic Cooperation and the Union for the Mediterranean can be recorded. It is listed in the UN
  Statistics Division's M49 table as "State of Palestine" (M49 code 275, ISO-alpha2 PS, Western Asia), and the UN General
  Assembly accorded it non-Member Observer State status by resolution A/RES/67/19 of 29 November 2012. The entity records
  what these sources say and takes no further position.

level: national
country: PS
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
  - UN
  - INTL-OIC
  - INTL-UFM
relationships:
  - type: participates-in
    target: UN
    source: fact
    evidence: "The UN's 'Non-Member States' page (www.un.org/en/about-us/non-member-states, read directly 2026-12-03) lists the State of Palestine among the non-member States with a standing invitation to participate as Observers, maintaining a Permanent Observer Mission: 'By resolution A/RES/67/19 of 29 November 2012, the General Assembly accorded non-Member Observer State status to Palestine.' Observer status, not membership, so not member-of. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2012-11-29
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'State of PALESTINE' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Palestine'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Non-Member States — United Nations"
    url: "https://www.un.org/en/about-us/non-member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-03"
    note: "Through the generated metadata/m49-regions.json: 'State of Palestine', M49 code 275, ISO-alpha2 PS, Asia, Western Asia."
  - title: "Member States — Organisation of Islamic Cooperation"
    url: "https://www.oic-oci.org/en/members"
    publisher: "Organisation of Islamic Cooperation"
    accessed: "2026-12-03"
  - title: "Member States — Union for the Mediterranean"
    url: "https://ufmsecretariat.org/who-we-are/member-states/"
    publisher: "Union for the Mediterranean Secretariat"
    accessed: "2026-12-03"
---

# State of Palestine

> **Created 2026-12-03** (roadmap #539; the owner's decision to add an anchor so that the OIC and UfM memberships can be recorded). From the UN's Non-Member States page, the UN M49 table and the two organisations' member pages, read directly. No national entity is modelled yet.

## Relationships

`participates-in` [[UN]] as a non-Member Observer State since 29 November 2012; `member-of` [[INTL-OIC]] (since 1969) and [[INTL-UFM]].

## Sources

Listed in frontmatter, read directly.

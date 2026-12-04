---
id: CK
type: country
name: "Cook Islands"
description: >
  Country anchor entity for Cook Islands, created on 2026-12-03 (owner decision) so that its memberships of the Pacific
  Islands Forum and the Pacific Community can be recorded. It is not a UN member state; it is listed in the UN
  Statistics Division's M49 table as "Cook Islands" (M49 code 184, ISO-alpha2 CK, Oceania, Polynesia), and both
  organisations list it as a full member. The entity records what these sources say and takes no further position.

level: national
country: CK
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
  - INTL-PIF
  - INTL-SPC
relationships:
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Pacific Islands Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' Cook Islands is one of them; the page, re-read 2026-12-03, still says '18 members'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-12-03) lists its 27 members: American Samoa, Australia, Cook Islands, Federated States of Micronesia, Fiji, France, French Polynesia, Guam, Kiribati, Marshall Islands, Naoero, New Caledonia, New Zealand, Niue, Northern Mariana Islands, Palau, Papua New Guinea, Pitcairn Islands, Samoa, Solomon Islands, Tokelau, Tonga, Tuvalu, United Kingdom, United States of America, Vanuatu and Wallis and Futuna. Cook Islands is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Cook Islands' with year of membership 1976. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-03"
    note: "Through the generated metadata/m49-regions.json: 'Cook Islands', M49 code 184, ISO-alpha2 CK, Oceania, Polynesia."
  - title: "Pacific Islands Forum — About us"
    url: "https://www.forumsec.org/pacific-islands-forum"
    publisher: "Pacific Islands Forum Secretariat"
    accessed: "2026-12-03"
  - title: "Our members — Pacific Community"
    url: "https://www.spc.int/our-members"
    publisher: "Pacific Community (SPC)"
    accessed: "2026-12-03"
---

# Cook Islands

> **Created 2026-12-03** (roadmap #539; the owner's decision to anchor the Cook Islands and Niue, self-governing Pacific members of the PIF and the SPC that are not UN member states, and not to anchor dependent territories). From the M49 table and the two organisations' member pages. No national entity is modelled yet.

## Relationships

`member-of` [[INTL-PIF]] and [[INTL-SPC]].

## Sources

Listed in frontmatter, read directly.

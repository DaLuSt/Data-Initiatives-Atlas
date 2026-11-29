---
id: DM-NTRC
type: organisation
name: "National Telecommunications Regulatory Commission (Dominica)"
alternative_names:
  - "NTRC"
description: >
  Dominica's telecommunications regulator, established by section 8 of the Telecommunications Act, 2000 (Act No. 8 of
  2000) under the general direction and control of the Minister, with three to five commissioners the Minister
  appoints. Its own site says it was established to coordinate an effective regulatory regime for telecommunications,
  and that Dominica is a signatory to the treaty establishing the Eastern Caribbean Telecommunications Authority (ECTEL).

level: national
country: DM
region: null

status: active
organisation_role: regulatory
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations: []
related_entities:
  - DM
  - DM-TELECOMMUNICATIONS-ACT-2000
relationships:
  - type: part-of
    target: DM
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Telecommunications Act, 2000 of the Commonwealth of Dominica (Act No. 8 of 2000), read directly 2026-11-29 as the PDF on the Commission's site, section 8(1): 'There is established a Commission to be known as the National Telecommunications Regulatory Commission which shall be under the general direction and control of the Minister.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: DM-TELECOMMUNICATIONS-ACT-2000
    source: fact
    evidence: "The same Act, section 8(1), establishes the Commission; section 8(2) provides for three to five commissioners appointed by the Minister. The Commission's About page (ntrcdominica.dm, read directly 2026-11-29): it 'has been established to coordinate an effective regulatory regime to enhance the operation of telecommunications in the interest of the sustainable development of Dominica'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Telecommunications Act, 2000 (Act No. 8 of 2000), Commonwealth of Dominica"
    url: "https://ntrcdominica.dm/wp-content/uploads/2021/03/Telecommunications-Act-8-2000-1.pdf"
    publisher: "National Telecommunications Regulatory Commission (NTRC), Dominica"
    accessed: "2026-11-29"
    note: "Read directly (89 pages, text layer): the long title, the assent of 13 October 2000, the gazetting note of 26 October 2000, and sections 2 and 8."
  - title: "About Us — National Telecommunications Regulatory Commission"
    url: "https://ntrcdominica.dm/about-us/"
    publisher: "National Telecommunications Regulatory Commission (NTRC), Dominica"
    accessed: "2026-11-29"
---

# National Telecommunications Regulatory Commission (Dominica)

> **Created 2026-11-29** (roadmap #473, Dominica). From the Commission's own About page and the Act it publishes, both
> read directly. `start_date` is empty: the Act commences by ministerial order, which was not read.

## What the sources say

- **Establishment (Act, section 8):** a Commission "under the general direction and control of the Minister", of three
  to five commissioners the Minister appoints.
- **Mission (About page):** "to coordinate an effective regulatory regime to enhance the operation of telecommunications
  in the interest of the sustainable development of Dominica".
- **Regional setting (About page):** Dominica signed the treaty establishing the Eastern Caribbean Telecommunications
  Authority (ECTEL) in St. George's, Grenada, on 4 May 2000. ECTEL is not an Atlas entity.

## Relationships

Part of [[DM]]; `governed-by` [[DM-TELECOMMUNICATIONS-ACT-2000]].

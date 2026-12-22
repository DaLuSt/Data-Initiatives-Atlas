---
id: UG-PDPO
type: organisation
name: "Personal Data Protection Office"
alternative_names:
  - "PDPO"
description: >
  Uganda's personal data protection office, set up by section 4 of the Data
  Protection and Privacy Act, 2019 under the National Information Technology
  Authority – Uganda (NITA-U). It reports directly to that Authority's board
  and is headed by a national personal data protection director.

level: national
country: UG
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - UG
  - UG-NITA-U
relationships:
  - type: governed-by
    target: UG-DPPA-2019
    source: fact
    evidence: "Read 2026-12-22. Data Protection and Privacy Act, 2019 (scanned copy on the Parliament of Uganda's site), section 4(1): 'There is established a personal data' protection office 'responsible for personal data protection under the Authority which shall report directly to the Board'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: part-of
    target: UG
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. NITA-U's own site (read 2026-10-11) lists the 'Personal Data Protection Office' at 7th Floor, Padre Pio House, Plot 32 Lumumba Ave, Kampala, with the address info@pdpo.go.ug."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: UG-NITA-U
    source: fact
    evidence: "Listed in NITA-U's own menu and footer (read 2026-10-11). The Data Protection and Privacy Act, 2019, section 4 (read 2026-12-22), places the Office 'under the Authority', which section 2 defines as NITA-U."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "National Information Technology Authority – Uganda (NITA-U) — home"
    url: "https://www.nita.go.ug/"
    publisher: "NITA-U"
    accessed: "2026-10-11"
  - title: "The Data Protection and Privacy Act, 2019, scanned PDF"
    url: "https://bills.parliament.ug/attachments/Data%20Protection%20and%20Privacy%20Act%202019.pdf"
    publisher: "Parliament of Uganda"
    accessed: "2026-12-22"
---

# Personal Data Protection Office (Uganda)

> **Created 2026-10-11** (roadmap #471, Uganda) from NITA-U's site. **Updated 2026-12-22** from the Act, in the scanned
> copy on the Parliament of Uganda's site. The Office's own site `pdpo.go.ug` is built by script.

## Description

Uganda's personal data protection office. Section 4 of the Data Protection and Privacy Act, 2019 ([[UG-DPPA-2019]])
establishes it under the National Information Technology Authority – Uganda, reporting directly to that Authority's board,
and headed by a national personal data protection director. When it started work was not read.

## Relationships

`governed-by` [[UG-DPPA-2019]]; `part-of` [[UG]] (anchor edge); `related-to` [[UG-NITA-U]].

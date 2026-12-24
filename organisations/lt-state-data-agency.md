---
id: LT-STATE-DATA-AGENCY
type: organisation
name: "State Data Agency (Lithuania)"
alternative_names:
  - "Statistics Lithuania"
description: >
  Lithuania's statistics office and manager of state data. It opens public sector data centrally, runs the national data lake, and is the competent body and single information point under the EU Data Governance Act.

level: national
country: LT
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-24"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
relationships:
  - type: part-of
    target: LT
    source: fact
    evidence: "Read 2026-12-24. The Commission's factsheet: 'The State Data Agency (or Statistics Lithuania) is the main body responsible for public sector data reuse for analytical purposes, health data reuse and centralised public sector data opening.' A public body of Lithuania."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: LT-LAW-STATE-DATA-GOVERNANCE
    source: fact
    evidence: "Read 2026-12-24. The Commission's factsheet: following the adoption of the law, Statistics Lithuania was 'Renamed as State Data Agency, it has been assigned two different roles in the State'."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: related-to
    target: EU-DGA
    source: fact
    evidence: "Read 2026-12-24. The Commission's factsheet: 'It is also the competent body and central information point according to the European Data Governance Act.'"
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Lithuania 2024 Digital Public Administration Factsheet, supporting document, July 2024"
    url: "https://joinup.ec.europa.eu/sites/default/files/inline-files/NIFO_2024%20Supporting%20Document_Lithuania_vFinal.pdf"
    publisher: "European Commission, Interoperable Europe"
    accessed: "2026-12-24"
---

# State Data Agency (Lithuania)

> **Read 2026-12-24** (roadmap #1263).

## What the source says

- **Two roles:** producer of official statistics and administrator of state data ([[LT-LAW-STATE-DATA-GOVERNANCE]]).
- **EU role:** competent body and central information point under the Data Governance Act ([[EU-DGA]]).
- **Open data:** opens institutions' datasets centrally ([[LT-LAW-INFORMATION-REUSE]]).

The factsheet dates from July 2024. The agency's own site was not read, because Lithuanian government sites show a bot check.

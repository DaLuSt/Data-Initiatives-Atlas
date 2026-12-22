---
id: ET-ECA
type: organisation
name: "Ethiopian Communications Authority"
alternative_names:
  - "ECA"
description: >
  Ethiopia's communications regulator, established by the Communications
  Service Proclamation No. 1148/2019. It licenses telecommunications, postal
  and IT services, manages spectrum and numbering and runs the Government
  Certification Authority.

level: national
country: ET
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-10-11"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - ET
relationships:
  - type: governed-by
    target: ET-PDPP-2024
    source: fact
    evidence: "Read 2026-12-22. Proclamation No. 1321/2024 (Federal Negarit Gazette, 24 July 2024), Article 2(36): '“Authority” means the Ethiopian Communications Authority'; Article 5(1): it is to 'Ensure the enforcement of this Proclamation'."
    confidence: high
    valid_from: 2024-07-24
    valid_until: null
  - type: part-of
    target: ET
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. eca.et, read directly via a runner (2026-10-11): 'The Communications Service Proclamation No. 1148/2019 ... established the Ethiopian Communications Authority (\"the ECA\" or \"the Authority\") as the regulator of the communications sector'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Ethiopian Communications Authority — home"
    url: "https://eca.et/"
    publisher: "Ethiopian Communications Authority"
    accessed: "2026-10-11"
  - title: "Personal Data Protection Proclamation No. 1321/2024 (Federal Negarit Gazette No. 35, 24 July 2024), PDF"
    url: "http://www.mint.gov.et/documents/d/guest/proclamation_no-_1321_-2024personal_data_protection?download=true"
    publisher: "Ministry of Innovation and Technology, Ethiopia"
    accessed: "2026-12-22"
---

# Ethiopian Communications Authority (ECA)

> **Created 2026-10-11** (roadmap #473, Ethiopia). Its home page was read directly on a runner. The Proclamation itself was not.

## Description

The regulator of the communications sector, established by the Communications Service Proclamation No. 1148/2019. Its site covers licensing of telecommunications, postal and information-technology services, radio spectrum, numbering, type approval, a Government Certification Authority, consumer affairs and public consultations, and publishes policy, laws, regulations, directives and frameworks. Recent items include determinations of Significant Market Power and interconnection rates.

## Data protection

The Personal Data Protection Proclamation No. 1321/2024 ([[ET-PDPP-2024]]), read on 2026-12-22 in the Federal Negarit Gazette, makes the Authority responsible for it.

## Relationships

`part-of` [[ET]] (anchor edge); `governed-by` [[ET-PDPP-2024]].

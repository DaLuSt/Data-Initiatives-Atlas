---
id: IN-UIDAI
type: organisation
name: "Unique Identification Authority of India"
alternative_names:
  - "UIDAI"
description: >
  The statutory authority established by the Central Government under section 11 of the Aadhaar Act, 2016, responsible for Aadhaar enrolment and authentication; a body corporate with perpetual succession.

level: national
country: IN
region: null

status: active
organisation_role: executive
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-10"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations: []
related_entities:
  - IN
  - IN-AADHAAR-ACT-2016
relationships:
  - type: part-of
    target: IN
    source: fact
    evidence: "Established by the Central Government by notification under section 11(1) of the Aadhaar Act, 2016 (India Code, item 479ecb2a-c86b-4ba5-9b24-c74908c09c19, read 2026-12-10). Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: IN-AADHAAR-ACT-2016
    source: fact
    evidence: "India Code (item 479ecb2a-c86b-4ba5-9b24-c74908c09c19, read 2026-12-10), section 11: '(1) The Central Government shall, by notification, establish an Authority to be known as the Unique Identification Authority of India to be responsible for the processes of enrolment and authentication and perform such other functions assigned to it under this Act. (2) The Authority shall be a body corporate'."
    confidence: high
    valid_from: 2016-07-12
    valid_until: null

sources:
  - title: "The Aadhaar Act, 2016, section 11 (Establishment of Authority)"
    url: "https://indiacode.gov.in/server/api/core/items/479ecb2a-c86b-4ba5-9b24-c74908c09c19"
    publisher: "India Code, Legislative Department, Ministry of Law and Justice (public REST API)"
    accessed: "2026-12-10"
---

# Unique Identification Authority of India

## Description

Known from section 11 of [[IN-AADHAAR-ACT-2016]] (read on India Code, 2026-12-10): established by the Central
Government by notification, responsible for enrolment and authentication, a body corporate. The `governed-by` edge
starts on 12 July 2016, when section 11 came into force. Its own site was not read; `coverage: low`.

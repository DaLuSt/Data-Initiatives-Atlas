---
id: IE-OIFIG-IS
type: organisation
name: "Oifig IS na hÉireann"
alternative_names:
  - "the Office"
description: >
  Ireland's body for the EU Artificial Intelligence Act, a body corporate established on 31 July 2026 under the
  Regulation of Artificial Intelligence Act 2026. It coordinates the national competent authorities for the AI Act,
  supports their joint investigation and enforcement, promotes AI innovation and literacy, and is the national single
  point of contact under Article 70(2) of the AI Act, keeping an AI register.

level: national
country: IE
region: EU

status: active
organisation_role: regulatory
confidence: high
coverage: medium
verification: primary-source
start_date: 2026-07-31
end_date: null
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - IE
  - IE-AI-ACT-2026
  - EU-AI-ACT
relationships:
  - type: part-of
    target: IE
    source: fact
    evidence: "Section 8(1) of the Regulation of Artificial Intelligence Act 2026 (read directly 2026-12-04): 'There shall stand established on the establishment day a body which shall be known as Oifig IS na hÉireann'."
    confidence: high
    valid_from: 2026-07-31
    valid_until: null
  - type: governed-by
    target: IE-AI-ACT-2026
    source: fact
    evidence: "Sections 8 and 9 of the Act (read directly 2026-12-04): the Office performs 'the functions conferred on it by or under this Act', including to 'coordinate the activities of relevant competent authorities to encourage consistent implementation and supervision of the Artificial Intelligence Regulation'. S.I. No. 404 of 2026 (read directly): 'The 31st day of July 2026 is appointed to be the establishment day'."
    confidence: high
    valid_from: 2026-07-31
    valid_until: null
  - type: implements
    target: EU-AI-ACT
    source: fact
    evidence: "Section 42(1) of the Act (read directly 2026-12-04): 'The Office is designated as the single point of contact for the purposes of Article 70(2).' Section 43: the Office shall establish and maintain an 'AI register'."
    confidence: high
    valid_from: 2026-07-31
    valid_until: null

sources:
  - title: "Regulation of Artificial Intelligence Act 2026 (Number 31 of 2026), as enacted"
    url: "https://www.irishstatutebook.ie/eli/2026/act/31/enacted/en/pdf"
    publisher: "Irish Statute Book (Office of the Attorney General)"
    accessed: "2026-12-04"
    note: "Read directly: sections 7, 8, 9, 42 and 43."
  - title: "S.I. No. 404/2026 — Regulation of Artificial Intelligence Act 2026 (Establishment Day) Order 2026"
    url: "https://www.irishstatutebook.ie/eli/2026/si/404/made/en/html"
    publisher: "Irish Statute Book (Office of the Attorney General)"
    accessed: "2026-12-04"
    note: "Read directly: the establishment day is 31 July 2026; given under the Minister's seal on 31 July 2026."
---

# Oifig IS na hÉireann

> **Created 2026-12-04** from the Regulation of Artificial Intelligence Act 2026 ([[IE-AI-ACT-2026]]) and its
> establishment-day order, both read directly on the Irish Statute Book. Its own site, board and chief executive were
> not read. The Act uses only the Irish name; no English name is recorded (`name_en` needs a source that uses one,
> `metadata/metadata-schema.md`).

## What is sourced

- **Established** on 31 July 2026 (S.I. No. 404 of 2026) as "a body corporate" under section 8.
- **Functions (section 9):** coordinate the relevant competent authorities "to encourage consistent implementation and
  supervision of the Artificial Intelligence Regulation"; facilitate their cooperation and joint investigation and
  enforcement; promote AI innovation and literacy; raise public awareness of rights and obligations under the AI Act;
  give competent authorities access to technical, legal and regulatory expertise; advise the Minister for Enterprise,
  Tourism and Employment.
- **Single point of contact (section 42)** under Article 70(2) of the AI Act, replacing an earlier designation
  (regulation 6 of the Designation Regulations is revoked), and keeper of an **AI register** (section 43).

## Relationships

- `part-of` [[IE]]; `governed-by` [[IE-AI-ACT-2026]]; `implements` [[EU-AI-ACT]] (as single point of contact).

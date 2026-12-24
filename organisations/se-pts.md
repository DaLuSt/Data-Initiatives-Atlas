---
id: SE-PTS
type: organisation
name: "Post- och telestyrelsen"
name_en: "Swedish Post and Telecom Authority"
alternative_names:
  - "Swedish Post and Telecom Authority"
  - "PTS"
description: >
  Sweden's authority for electronic communications and post, and until 1 January 2027 the supervisory authority for the EU Data Governance Act. The ordinance with its instructions is repealed on that day, when Digitaliseringsmyndigheten starts.

level: national
country: SE
region: EU

status: active
organisation_role: executive
confidence: high
coverage: low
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
    target: SE
    source: fact
    evidence: "Read 2026-12-24. Ordinance (2024:502), § 3: 'Post- och telestyrelsen är tillsynsmyndighet enligt lagen (2024:500)'. A state authority of Sweden. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: SE-LAG-2024-500
    source: fact
    evidence: "Read 2026-12-24. Ordinance (2024:502), § 3: 'Post- och telestyrelsen är tillsynsmyndighet enligt lagen (2024:500)'. The paragraph ends on 1 January 2027."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Förordning (2024:502) med kompletterande bestämmelser till EU:s dataförvaltningsförordning, as amended up to SFS 2026:2093"
    url: "https://data.riksdagen.se/dokument/sfs-2024-502.html"
    publisher: "Sveriges riksdag"
    accessed: "2026-12-24"
  - title: "Förordning (2026:1769) med instruktion för Digitaliseringsmyndigheten"
    url: "https://data.riksdagen.se/dokument/sfs-2026-1769.html"
    publisher: "Sveriges riksdag"
    accessed: "2026-12-24"
---

# Swedish Post and Telecom Authority

> **Read 2026-12-24** (roadmap #1263).

## What the source says

- **Data Governance Act:** supervisory authority until 1 January 2027, when the task passes to [[SE-DIGITALISERINGSMYNDIGHETEN]] (Ordinance (2024:502), § 3).
- **What happens on 1 January 2027:** Ordinance (2026:1769) repeals the ordinance with PTS's instructions (2007:951). The texts read do not say in so many words that the authority is closed.

---
id: DK-DIGST
type: organisation
name: Agency for Digital Government
alternative_names:
  - Digitaliseringsstyrelsen
  - Danish Agency for Digital Government
description: >
  Denmark's agency for digital government, responsible for the joint
  public-sector digitalisation strategy under which the Basic Data
  Programme was implemented.

level: national
country: DK
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - DK
  - DK-GRUNDDATA
relationships:
  - type: part-of
    target: DK
    source: fact
    evidence: "The Agency for Digital Government is a public body of DK; this anchor edge records national scope under metadata/relationship-types.md §2.3 and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: governed-by
    target: DK-DATADELINGSLOVEN
    source: fact
    evidence: "Read 2026-12-24. Datadelingsloven, § 2: 'Digitaliseringsstyrelsen er kompetent myndighed i overensstemmelse med artikel 37, stk. 1, i dataforordningen.'"
    confidence: high
    valid_from: 2025-12-17
    valid_until: null
  - type: governed-by
    target: DK-DATASTYRINGSLOVEN
    source: fact
    evidence: "Read 2026-12-24. Datastyringsloven, § 2: 'Digitaliseringsstyrelsen udpeges som kompetent myndighed, jf. artikel 13, stk. 1, i forordning om datastyring'."
    confidence: high
    valid_from: 2025-01-23
    valid_until: null

sources:
  - title: "Agency for Digital Government"
    url: "https://en.digst.dk/"
    publisher: "Digitaliseringsstyrelsen"
    accessed: "2026-12-19"
  - title: "Good basic data for everyone - a driver for growth and efficiency"
    url: "https://ec.europa.eu/isa2/sites/isa/files/isa-2-conference/3-berneke-background-info.pdf"
    publisher: "European Commission / ISA2"
    accessed: "2026-12-19"
  - title: "Digitaliseringsstyrelsen"
    url: "https://digst.dk/"
    publisher: "Digitaliseringsstyrelsen"
    accessed: "2026-12-19"
  - title: "Datadelingsloven, LOV nr 1618 af 16/12/2025, Lovtidende A, XML"
    url: "https://www.retsinformation.dk/eli/lta/2025/1618/xml"
    publisher: "Retsinformation, Kingdom of Denmark"
    accessed: "2026-12-24"
  - title: "Datastyringsloven, LOV nr 42 af 21/01/2025, Lovtidende A, XML"
    url: "https://www.retsinformation.dk/eli/lta/2025/42/xml"
    publisher: "Retsinformation, Kingdom of Denmark"
    accessed: "2026-12-24"
---

# Agency for Digital Government

> **Re-checked 2026-12-19** (roadmap #1096): sources read again — en.digst.dk, digst.dk and the ISA² background PDF on the Basic Data Programme (the Agency for Digitisation named for its data-model sub-programme); the entity still matches them.

> **Verified 2026-08-21.** Every cited source was read and confirmed to
> support what this entity says. `verification: primary-source`.

## Description

Denmark's digital government agency. Its Danish name, **Digitaliseringsstyrelsen**,
appears only on the Danish-language `digst.dk` site, not the English one; a
source for it has been added. The cited ISA² conference PDF supports the
Basic Data Programme background but is not itself the primary description of
the agency.

## Relationships

- `part-of` [[DK]] (anchor edge).

## Sources

Listed in frontmatter.

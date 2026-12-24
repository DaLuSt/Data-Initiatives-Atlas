---
id: SE-DIGG
type: organisation
name: Agency for Digital Government
alternative_names:
  - DIGG
  - Myndigheten for digital forvaltning
  - Myndigheten för digital förvaltning
description: >
  Swedish state agency whose mission is to support and coordinate the
  public sector in cross-administrative digitalisation and to be
  responsible for Sweden's cross-administrative digital infrastructure. It
  is responsible for Sweden's national data portal.

level: national
country: SE
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-08-25"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - SE
  - SE-DATAPORTAL
relationships:
  - type: part-of
    target: SE
    source: fact
    evidence: "DIGG is a public body of SE; this anchor edge records national scope under metadata/relationship-types.md §2.3 and asserts no more than that."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Digg - Agency for Digital Government"
    url: "https://www.digg.se/en"
    publisher: "Myndigheten for digital forvaltning (DIGG)"
    accessed: "2026-08-25"
  - title: "Our mission - Digg"
    url: "https://www.digg.se/en/about-us"
    publisher: "Myndigheten for digital forvaltning (DIGG)"
    accessed: "2026-08-25"
  - title: "Myndigheten for digital forvaltning"
    url: "https://sv.wikipedia.org/wiki/Myndigheten_f%C3%B6r_digital_f%C3%B6rvaltning"
    publisher: "Wikipedia"
    accessed: "2026-08-25"
  - title: "Förordning (2026:1769) med instruktion för Digitaliseringsmyndigheten"
    url: "https://data.riksdagen.se/dokument/sfs-2026-1769.html"
    publisher: "Sveriges riksdag"
    accessed: "2026-12-24"
---

# Agency for Digital Government

> **Verified 2026-08-25.** All three cited pages were read directly.
> DIGG's own "Our mission" page confirms the two-part remit this
> entity already described, in almost the same words.

## Description

Sweden's digital government agency, and the custodian of
[[SE-DATAPORTAL]]. Confirmed verbatim by reading digg.se's own "Our
mission" page directly (2026-08-25): "We coordinate and support the
digitalisation of public administration. We are responsible for
Sweden's digital infrastructure."

**About to be replaced (read 2026-12-24):** Ordinance (2026:1769) enters into force on 1 January 2027 and repeals the
ordinance with DIGG's instructions (2018:1486). The new authority is [[SE-DIGITALISERINGSMYNDIGHETEN]].

## Relationships

- `part-of` [[SE]] (anchor edge).
- Maintains [[SE-DATAPORTAL]].

## Sources

Listed in frontmatter, all three read directly this pass.

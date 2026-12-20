---
id: JP-STATISTICS-BUREAU
type: organisation
name: "総務省統計局"
name_en: "Statistics Bureau of Japan"
alternative_names:
  - "Statistics Bureau of Japan"
  - "Statistics Bureau, Ministry of Internal Affairs and Communications"
description: >
  Japan's national statistics office, a bureau of the Ministry of Internal
  Affairs and Communications. With the Director-General for Policy Planning
  (Statistical Standards) it plays, in its own words, the central role in the
  official statistical system, producing and disseminating basic official
  statistics such as the Population Census and coordinating statistical work
  under the Statistics Act and other legislation.

level: national
country: "JP"
region: null

status: active
organisation_role: executive
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-20"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
related_entities:
  - JP-STATISTICS-ACT-2007
  - JP-STATISTICS-COMMISSION
relationships:
  - type: governed-by
    target: JP-STATISTICS-ACT-2007
    source: fact
    evidence: "The Bureau's own English 'About us' page, read 2026-12-20 on stat.go.jp: 'The Statistics Bureau and the Director-General for Policy Planning (Statistical Standards) of Japan play the central role in the official statistical system in producing and disseminating basic official statistics such as Population Census, and coordinating statistical work under the Statistics Act and other legislation.' Medium confidence: the Bureau's own summary, not an article of the Act."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: part-of
    target: JP
    source: fact
    evidence: "A bureau of Japan's Ministry of Internal Affairs and Communications (stat.go.jp footer, read 2026-12-20: 'Statistics Bureau, Ministry of Internal Affairs and Communications'). Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "About Us — Statistics Bureau of Japan"
    url: "https://www.stat.go.jp/english/info/about_us.html"
    publisher: "Statistics Bureau, Ministry of Internal Affairs and Communications"
    accessed: "2026-12-20"
  - title: "統計局ホームページ"
    url: "https://www.stat.go.jp/"
    publisher: "総務省統計局"
    accessed: "2026-12-20"
---

# Statistics Bureau of Japan (総務省統計局)

> **Read 2026-12-20** on the Bureau's own English pages (home page and "About us"); the Japanese name, 総務省統計局, is
> from its Japanese home page (stat.go.jp), read the same day.

- **About us:** 'The Statistics Bureau and the Director-General for Policy Planning (Statistical Standards) of Japan
  play the central role in the official statistical system in producing and disseminating basic official statistics
  such as Population Census, and coordinating statistical work under the Statistics Act and other legislation.' See
  [[JP-STATISTICS-ACT-2007]].
- Part of the Ministry of Internal Affairs and Communications, in which the Statistics Commission
  ([[JP-STATISTICS-COMMISSION]]) also sits.

## Not read

- The Ministry's establishment act, which sets up the Bureau; `start_date` is left empty.

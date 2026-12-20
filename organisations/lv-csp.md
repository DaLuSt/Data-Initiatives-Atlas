---
id: LV-CSP
type: organisation
name: "Centrālā statistikas pārvalde"
name_en: "Central Statistical Bureau of Latvia"
alternative_names:
  - "Central Statistical Bureau of Latvia"
  - "CSP"
description: >
  Latvia's national statistics office: the leading institution of the
  official statistics system under Article 4(2) of the Statistics Law
  (Statistikas likums, 2015), a direct administration institution under the
  supervision of the Ministry of Economics, which also conducts
  administrative offence proceedings under that law (Article 32).

level: national
country: LV
region: EU

status: active
organisation_role: executive
confidence: high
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
  - LV-STATISTIKAS-LIKUMS
relationships:
  - type: governed-by
    target: LV-STATISTIKAS-LIKUMS
    source: fact
    evidence: "Statistikas likums, read 2026-12-20 on likumi.lv (version in force from 12 January 2024), Article 4(2): 'Oficiālās statistikas sistēmas vadošā iestāde ir Centrālā statistikas pārvalde (turpmāk — Pārvalde). Pārvalde ir tiešās pārvaldes iestāde, kura darbojas Ekonomikas ministrijas pārraudzībā.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: part-of
    target: LV
    source: fact
    evidence: "A direct administration institution of the Latvian state under the supervision of the Ministry of Economics (Statistikas likums, Article 4(2), read 2026-12-20 on likumi.lv). Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Statistikas likums (version in force from 12.01.2024)"
    url: "https://likumi.lv/ta/id/274749-statistikas-likums"
    publisher: "Latvijas Vēstnesis (likumi.lv, Latvia's official legal-acts portal)"
    accessed: "2026-12-20"
  - title: "Official statistics portal (English)"
    url: "https://stat.gov.lv/en"
    publisher: "Centrālā statistikas pārvalde"
    accessed: "2026-12-20"
---

# Centrālā statistikas pārvalde (Latvia)

> **Read 2026-12-20** in the Statistics Law on likumi.lv. Its English name, 'Central Statistical Bureau of Latvia', is from its own English portal (stat.gov.lv/en), read the same day.

- **Article 4(2):** the Central Statistical Bureau is the leading institution of the official statistics system and a
  direct administration institution under the Ministry of Economics. See [[LV-STATISTIKAS-LIKUMS]].
- **Article 4(3):** it exercises functional subordination over the other statistical institutions in producing official
  statistics, giving methodological guidance and supervising them.
- **Article 32:** it conducts administrative offence proceedings for the offences in Article 31.

## Not read

- The Bureau's founding date and its own regulations (nolikums); `start_date` is left empty.

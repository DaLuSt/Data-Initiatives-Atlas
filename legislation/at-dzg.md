---
id: AT-DZG
type: act
name: "Datenzugangsgesetz (DZG)"
name_en: "Data Access Act (Austria)"
alternative_names:
  - "Data Access Act (Austria)"
  - "DZG"
  - "BGBl. I Nr. 33/2025"
description: >
  Austria's law carrying out the EU Data Governance Act, published in 2025. The Federal Chancellor is the authority for data intermediation services and data altruism organisations, and an ordinance names the bodies that help with re-use of protected data.

level: national
country: AT
region: EU

status: active
confidence: high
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
  - type: applies-in
    target: AT
    source: fact
    evidence: "Read 2026-12-24. Long title: 'Bundesgesetz über Daten-Governance, Anbieter von Datenvermittlungsdiensten und datenaltruistische Organisationen nach der Verordnung (EU) 2022/868'. A federal law of Austria. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: implements-requirement-from
    target: EU-DGA
    source: fact
    evidence: "Read 2026-12-24. Long title: 'Bundesgesetz über Daten-Governance, Anbieter von Datenvermittlungsdiensten und datenaltruistische Organisationen nach der Verordnung (EU) 2022/868'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Datenzugangsgesetz (DZG), text in force on 24 December 2026"
    url: "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20012941"
    publisher: "Rechtsinformationssystem des Bundes (RIS), Republic of Austria"
    accessed: "2026-12-24"
  - title: "Daten-Governance-Benennungsverordnung (DGBenV), text in force on 24 December 2026"
    url: "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20012954"
    publisher: "Rechtsinformationssystem des Bundes (RIS), Republic of Austria"
    accessed: "2026-12-24"
---

# Data Access Act (Austria)

> **Read 2026-12-24** (roadmap #1263).

## What the source says

- **Authority (§ 3):** the Federal Chancellor, for data intermediation services and for registering data altruism organisations. The Federal Computing Centre ([[AT-BRZ]]) builds and runs the national register of these organisations.
- **Help with re-use (§ 5):** competent bodies named by ordinance: Statistics Austria ([[AT-STATISTIK]]) for research microdata and results of official statistics, and Gesundheit Österreich GmbH for health data.
- **Single information point (§ 4):** the Federal Chancellor, who must use Statistics Austria for these tasks.
- **Cooperation (§ 3):** the authority may exchange information with the competition and data protection authorities.
- **Fines (§ 8):** up to 10,000, 20,000 or 100,000 euro, depending on the breach.
- **Start (§ 13):** the end of the day of publication (BGBl. I Nr. 33/2025). The day itself was not read, so `start_date` is empty.

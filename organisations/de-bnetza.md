---
id: DE-BNETZA
type: organisation
name: "Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen"
name_en: "Federal Network Agency"
alternative_names:
  - "Federal Network Agency"
  - "Bundesnetzagentur"
  - "BNetzA"
description: >
  Germany's regulator for electricity, gas, telecommunications, post and railways. Since May 2026 it is also the national authority for the EU Data Governance Act and the EU Data Act.

level: national
country: DE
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
    target: DE
    source: fact
    evidence: "Read 2026-12-24. Daten-Governance-Gesetz, § 2(1): 'Die Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen (Bundesnetzagentur) ist die zuständige Behörde'. A federal authority of Germany. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: DE-DGG
    source: fact
    evidence: "Read 2026-12-24. § 2(1) makes it 'die zuständige Behörde' for data intermediation services and data altruism organisations."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: DE-DADG
    source: fact
    evidence: "Read 2026-12-24. § 2(1): the Bundesnetzagentur 'ist nach Artikel 37 Absatz 1 der Datenverordnung zuständige Behörde'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Daten-Governance-Gesetz (DGG), Bundesgesetzblatt 2026 I Nr. 141, PDF"
    url: "https://www.recht.bund.de/bgbl/1/2026/141/regelungstext.pdf?__blob=publicationFile&v=1"
    publisher: "Bundesgesetzblatt, Federal Republic of Germany"
    accessed: "2026-12-24"
  - title: "Gesetz zur Durchführung der Verordnung (EU) 2023/2854 (DADG), Bundesgesetzblatt 2026 I Nr. 157, PDF"
    url: "https://www.recht.bund.de/bgbl/1/2026/157/regelungstext.pdf?__blob=publicationFile&v=1"
    publisher: "Bundesgesetzblatt, Federal Republic of Germany"
    accessed: "2026-12-24"
  - title: "Bundesnetzagentur übernimmt Aufgaben nach dem Daten-Governance-Gesetz, press release of 19 May 2026"
    url: "https://bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20260519_DGA.html"
    publisher: "Bundesnetzagentur"
    accessed: "2026-12-24"
---

# Federal Network Agency

> **Read 2026-12-24** (roadmap #1263).

## What the source says

- **Data Governance Act:** since 19 May 2026 it handles the notification of data intermediation services, registers data altruism organisations and supervises both ([[DE-DGG]], § 2(1)).
- **Data Act:** it applies and enforces the regulation in Germany, is the central contact point and handles complaints ([[DE-DADG]], § 2).

Its tasks in energy, telecommunications, post and rail, and the law that set it up, were not read.

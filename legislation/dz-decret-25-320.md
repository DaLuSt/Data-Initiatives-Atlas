---
id: DZ-DECRET-25-320
type: subordinate-legislation
name: "Décret présidentiel n° 25-320 du 30 décembre 2025 portant mise en place d'un dispositif national de gouvernance des données"
name_en: "Presidential Decree No. 25-320 setting up a national data governance system (Algeria)"
alternative_names:
  - "Presidential Decree No. 25-320 setting up a national data governance system (Algeria)"
description: >
  Algeria's decree of 30 December 2025 on national data governance. It provides for one reference list for classifying data, one for cataloguing data sources, and a national interoperability system as the only way for public bodies to exchange digital data.

level: national
country: DZ
region: null

status: active
confidence: high
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
relationships:
  - type: applies-in
    target: DZ
    source: fact
    evidence: "Read 2026-12-29. Presidential Decree No. 25-320, Article 1: 'Le présent décret a pour objet la mise en place d’un dispositif national de gouvernance des données.' Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: references
    target: DZ-LOI-18-07
    source: fact
    evidence: "Read 2026-12-29. Article 4 subjects personal data to the rules 'prévues pour la protection des personnes physiques dans le traitement des données à caractère personnel', the subject of Law No. 18-07."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: DZ-ANPDP
    source: fact
    evidence: "Read 2026-12-29. Article 15: 'L’autorité nationale de protection des données à caractère personnel est chargée de contrôler la conformité du catalogage et de la classification des données à caractère personnel' with the rules in force."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Décret présidentiel n° 25-320 du 10 Rajab 1447 correspondant au 30 décembre 2025, Journal officiel n° 87, 30 December 2025, PDF"
    url: "https://www.joradp.dz/FTP/JO-FRANCAIS/2025/F2025087.pdf"
    publisher: "Journal officiel de la République algérienne démocratique et populaire"
    accessed: "2026-12-29"
---

# Presidential Decree No. 25-320 setting up a national data governance system (Algeria)

> **Read 2026-12-29** (roadmap #1263).

## What the source says

- **What it sets up (Article 2):** "l’outil public qui comprend l’ensemble des mécanismes unifiés visant à organiser, à gérer et à échanger les données" between public bodies and those that run a public service.
- **Three parts (Article 5):** a reference list for classifying data, one for cataloguing data sources, and the national interoperability system.
- **One channel (Article 10):** the interoperability system is "le cadre exclusif pour l’échange de données numériques entre les institutions et les administrations publiques".
- **Permission (Article 13):** a body that wants to use data needs the agreement of the body that issued it.
- **Who runs it (Articles 8, 11 and 17):** the High Commission for Digitalisation writes both reference lists and runs the system. Its creation dates from Presidential Decree No. 23-314 of 6 September 2023.
- **Who oversees it (Articles 14 to 16):** the national council for information systems security decides questions, the data protection authority ([[DZ-ANPDP]]) checks how personal data is classified, and the information systems security agency rules on security levels.
- **Left out (Article 18):** exchanges for defence and national security, and data tied to the powers of the courts.

The decree gives no date of entry into force, only its publication (Article 20), so `start_date` is empty. Bodies must classify their data from the day the two reference lists are published (Article 19); whether they have been was not checked. The English name is a translation made for this entry.

---
id: SE-CYBERSAKERHETSFORORDNING
type: subordinate-legislation
name: "Cybersäkerhetsförordning (2025:1507)"
name_en: "Cybersecurity Ordinance (Sweden)"
alternative_names:
  - "Cybersecurity Ordinance (Sweden)"
  - "SFS 2025:1507"
description: >
  Sweden's Cybersecurity Ordinance (SFS 2025:1507), issued on 11 December 2025 and in
  force since 15 January 2026. It supplements the Cybersecurity Act (2025:1506): it
  lists the supervisory authorities per sector and makes the National Defence Radio
  Establishment (FRA) the single point of contact and the CSIRT under the NIS 2
  Directive. It repealed the 2018 ordinance on information security for essential and
  digital services.

level: national
country: "SE"
region: EU

status: active
confidence: high
coverage: low
verification: primary-source
start_date: 2026-01-15
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-CYBERSECURITY
organisations:
  - SE-FRA
relationships:
  - type: applies-in
    target: SE
    source: fact
    evidence: "Read 2026-12-19 on data.riksdagen.se (SFS 2025:1507, amended up to SFS 2026:2149): 'Cybersäkerhetsförordning utfärdad den 11 december 2025 Regeringen föreskriver följande'; transitional provision 1, 'Denna förordning träder i kraft den 15 januari 2026.' A government ordinance. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2026-01-15
    valid_until: null
  - type: supplements
    target: SE-CYBERSAKERHETSLAG
    source: fact
    evidence: "SFS 2025:1507 § 1, read 2026-12-19 on data.riksdagen.se: 'Denna förordning innehåller kompletterande bestämmelser till cybersäkerhetslagen (2025:1506).'"
    confidence: high
    valid_from: 2026-01-15
    valid_until: null
  - type: implements-requirement-from
    target: EU-NIS2
    source: fact
    evidence: "SFS 2025:1507, read 2026-12-19 on data.riksdagen.se: § 23, 'Försvarets radioanstalt ska vara gemensam kontaktpunkt enligt artikel 8.3 i NIS 2-direktivet'; § 31, 'Försvarets radioanstalt ska vara enhet för hantering av it-säkerhetsincidenter (CSIRT-enhet) i enlighet med artikel 10 i NIS 2-direktivet'."
    confidence: high
    valid_from: 2026-01-15
    valid_until: null

sources:
  - title: "Cybersäkerhetsförordning (2025:1507)"
    url: "https://data.riksdagen.se/dokument/sfs-2025-1507.text"
    publisher: "Sveriges riksdag (Riksdagens öppna data; source: Regeringskansliet / Lagrummet)"
    accessed: "2026-12-19"
---

# Cybersäkerhetsförordning (2025:1507)

> **Read 2026-12-19** on data.riksdagen.se, the ordinance as amended up to SFS 2026:2149: §§ 1, 5–8, 22–27, 31 and the transitional provisions.

## Notes

- **Supervisory authorities (§ 7):** listed per sector, for example the Swedish Energy Agency for energy, the Swedish Transport Agency for transport and Finansinspektionen for banking. A new version of §§ 7–8 applies from 1 January 2027, when the Agency for Digital Government (DIGG) takes over from the Post and Telecom Authority as supervisor of the county administrative boards and domain-name registration services. The supervisors are not linked here.
- **Single point of contact and CSIRT (§§ 23, 31):** [[SE-FRA]], in the wording given by Förordning (2026:623). The date of that amendment was not read.
- **Repeal:** transitional provision 2 repeals förordningen (2018:1175) om informationssäkerhet för samhällsviktiga och digitala tjänster, which the Atlas does not hold.
- The Act it supplements: [[SE-CYBERSAKERHETSLAG]].

---
id: SE-CYBERSAKERHETSLAG
type: act
name: "Cybersäkerhetslag (2025:1506)"
name_en: "Cybersecurity Act (Sweden)"
alternative_names:
  - "Cybersecurity Act (Sweden)"
  - "SFS 2025:1506"
description: >
  Sweden's Cybersecurity Act (SFS 2025:1506), issued on 11 December 2025 and in
  force since 15 January 2026, when it repealed the 2018 act on information
  security for essential and digital services. Its aim is a high level of
  cybersecurity in society, and it partly implements the NIS 2 Directive
  (EU) 2022/2555 (chapter 1, section 1). The Government decides which
  authorities supervise it.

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
relationships:
  - type: applies-in
    target: SE
    source: fact
    evidence: "Read 2026-12-19 on data.riksdagen.se (current text, amended up to SFS 2026:2143): 'Utfärdad: 2025-12-11'; transitional provision 1, 'Denna lag träder i kraft den 15 januari 2026.' An act of the Riksdag. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2026-01-15
    valid_until: null
  - type: implements-requirement-from
    target: EU-NIS2
    source: fact
    evidence: "Cybersäkerhetslag (2025:1506), chapter 1, section 1, read 2026-12-19 on data.riksdagen.se: 'Bestämmelserna i lagen genomför delvis Europaparlamentets och rådets direktiv (EU) 2022/2555 av den 14 december 2022 ... (NIS 2-direktivet).' ('partly implement')"
    confidence: high
    valid_from: 2026-01-15
    valid_until: null

sources:
  - title: "Cybersäkerhetslag (2025:1506)"
    url: "https://data.riksdagen.se/dokument/sfs-2025-1506.text"
    publisher: "Sveriges riksdag (open data; source: Regeringskansliet / Lagrummet)"
    accessed: "2026-12-19"
---

# Cybersäkerhetslag (2025:1506)

> **Read 2026-12-19** on the Riksdag's open data, the current text: header, chapter 1 section 1, the supervisory-authority provision and the transitional provisions.

- **Chapter 1, section 1:** "Syftet med denna lag är att uppnå en hög nivå av cybersäkerhet i samhället. Bestämmelserna i lagen genomför delvis ... direktiv (EU) 2022/2555 ... (NIS 2-direktivet)." See [[EU-NIS2]].
- **Supervision:** "Den eller de myndigheter som regeringen bestämmer ska vara tillsynsmyndighet"; the government names them in the Cybersecurity Ordinance, [[SE-CYBERSAKERHETSFORORDNING]] (read 2026-12-19), which also makes [[SE-FRA]] the single point of contact and CSIRT.
- **Transitional provisions:** in force 15 January 2026; it repeals the act (2018:1174) on information security for essential and digital services.

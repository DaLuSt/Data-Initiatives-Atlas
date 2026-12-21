---
id: SE-OPPNA-DATA-LAG
type: act
name: "Lag (2022:818) om den offentliga sektorns tillgängliggörande av data"
name_en: "Act on the Public Sector's Provision of Data (Sweden)"
alternative_names:
  - "Act on the Public Sector's Provision of Data (Sweden)"
  - "Open Data Act (Sweden)"
  - "SFS 2022:818"
description: >
  Sweden's open data act (SFS 2022:818), issued on 9 June 2022 and in force since 1 August 2022, when it replaced the
  2010 act on the re-use of public administration documents (2010:566). It promotes making public-sector data
  available for re-use, especially as open data, provided information security and personal data protection can be
  maintained and Sweden's security is not put at risk. It uses the Open Data Directive's definitions, including
  high-value datasets listed in implementing acts under Article 14(1), and since 2024 supplements the Data Governance
  Act for protected data.

level: national
country: SE
region: EU

status: active
confidence: high
coverage: low
verification: primary-source
start_date: 2022-08-01
end_date: null
last_verified: "2026-12-21"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
related_entities:
  - EU-OPEN-DATA-DIRECTIVE
  - EU-HVD-REGULATION
  - EU-DGA
  - SE-OSL
relationships:
  - type: applies-in
    target: SE
    source: fact
    evidence: "Read 2026-12-21 on data.riksdagen.se (the consolidated text, amended up to SFS 2025:994): 'Utfärdad: 2022-06-09'; transitional provisions, '1. Denna lag träder i kraft den 1 augusti 2022.' and '2. Genom lagen upphävs lagen (2010:566) om vidareutnyttjande av handlingar från den offentliga förvaltningen.' A Swedish act. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2022-08-01
    valid_until: null
  - type: references
    target: EU-OPEN-DATA-DIRECTIVE
    source: fact
    evidence: "Lag (2022:818), Chapter 1, section 3, read 2026-12-21: 'öppna data-direktivet: Europaparlamentets och rådets direktiv (EU) 2019/1024 av den 20 juni 2019 om öppna data och vidareutnyttjande av information från den offentliga sektorn.' The consolidated text does not say in so many words that the act transposes the directive, so the edge is `references`."
    confidence: high
    valid_from: 2022-08-01
    valid_until: null
  - type: references
    target: EU-HVD-REGULATION
    source: fact
    evidence: "Lag (2022:818), Chapter 1, section 3, read 2026-12-21: 'värdefull datamängd: data som förtecknas i en genomförandeakt som har meddelats med stöd av artikel 14.1' of the Open Data Directive. Implementing Regulation (EU) 2023/138 is the act adopted under that article; the law does not name it."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: references
    target: EU-DGA
    source: fact
    evidence: "Lag (2022:818), Chapter 1, section 1 a, read 2026-12-21: 'Denna lag kompletterar Europaparlamentets och rådets förordning (EU) 2022/868 av den 30 maj 2022' on European data governance (wording from Lag 2024:501)."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Lag (2022:818) om den offentliga sektorns tillgängliggörande av data"
    url: "https://data.riksdagen.se/dokument/sfs-2022-818.text"
    publisher: "Sveriges riksdag (open data; source: Regeringskansliet / Lagrummet)"
    accessed: "2026-12-21"
---

# Lag (2022:818) om den offentliga sektorns tillgängliggörande av data (Sweden)

> **Read 2026-12-21** on data.riksdagen.se, the consolidated text (amended up to SFS 2025:994). The English renderings
> are the Atlas's own.

## What the source says

- **Chapter 1, section 1:** the act aims to promote 'den offentliga sektorns tillgängliggörande av data för
  vidareutnyttjande, särskilt i form av öppna data', provided information security and personal data protection can be
  maintained and there is no risk to Sweden's security.
- **Section 1 a:** supplements [[EU-DGA]].
- **Section 3 (definitions):** takes the Open Data Directive ([[EU-OPEN-DATA-DIRECTIVE]]) as its reference, defines
  'maskinläsbart format' and 'gränssnitt' (an API), and defines high-value datasets by the implementing acts under its
  Article 14(1) ([[EU-HVD-REGULATION]]).
- **Transitional provisions:** in force 1 August 2022; repealed the 2010 re-use act (2010:566), not in the Atlas.
- The act sits alongside the Public Access to Information and Secrecy Act, [[SE-OSL]], which governs access to
  official documents.

## Not read

- Chapters 2 to 6 in detail (charges, licences, exclusive agreements, procedure); the government ordinance that goes
  with the act; the Agency for Digital Government's role.

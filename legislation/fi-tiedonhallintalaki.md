---
id: FI-TIEDONHALLINTALAKI
type: act
name: "Laki julkisen hallinnon tiedonhallinnasta (906/2019)"
name_en: "Act on Information Management in Public Administration (Finland)"
alternative_names:
  - "Act on Information Management in Public Administration (Finland)"
  - "Tiedonhallintalaki"
  - "906/2019"
description: >
  Finland's Information Management Act (906/2019), in force since 1 January 2020, when it replaced the 2011 act on
  the steering of information management in public administration (634/2011). It sets common requirements for how
  authorities manage and securely process their information resources, and for the interoperability of their
  information systems. Regular, standard-content electronic disclosures between authorities must go through technical
  interfaces (APIs), and high-value and frequently updated data must be available through APIs on request. Since
  8 April 2025 its chapter 4 a implements the NIS 2 Directive for public administration. The Ministry of Finance
  steers the interoperability of shared data resources.

level: national
country: "FI"
region: EU

status: active
confidence: high
coverage: low
verification: primary-source

start_date: 2020-01-01
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-DIGITAL-INFRASTRUCTURE
related_entities:
  - EU-NIS2
  - FI-JULKISUUSLAKI
  - EU-OPEN-DATA-DIRECTIVE
relationships:
  - type: applies-in
    target: "FI"
    source: fact
    evidence: "Read 2026-12-22 in Finlex open data (the current text of 906/2019, version of amending act 530/2026): section 29, 'Tämä laki tulee voimaan 1 päivänä tammikuuta 2020. Tällä lailla kumotaan julkisen hallinnon tietohallinnon ohjauksesta annettu laki (634/2011).' An act of the Finnish Parliament. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2020-01-01
    valid_until: null
  - type: references
    target: FI-JULKISUUSLAKI
    source: fact
    evidence: "Laki 906/2019, section 2(1), read 2026-12-22: authority means 'viranomaisten toiminnan julkisuudesta annetun lain (621/1999) 4 §:n 1 momentissa tarkoitettuja viranomaisia'."
    confidence: high
    valid_from: 2020-01-01
    valid_until: null
  - type: implements-requirement-from
    target: EU-NIS2
    source: fact
    evidence: "Laki 906/2019, section 1, read 2026-12-22: the act implements the entity obligations, supervision and sanctions of 'direktiivin (EU) 2022/2555 ( NIS 2 -direktiivi )' in the public-administration sector of its Annex I, point 10. Added by Act 125/2025, in force 8 April 2025."
    confidence: high
    valid_from: 2025-04-08
    valid_until: null
  - type: references
    target: EU-OPEN-DATA-DIRECTIVE
    source: fact
    evidence: "Laki 906/2019, section 24 b, read 2026-12-22: high-value datasets are those whose availability is governed by 'direktiivin (EU) 2019/1024 14 artiklan 1 kohdassa tarkoitetuilla täytäntöönpanosäädöksillä'. Added by Act 710/2021, in force 17 July 2021."
    confidence: high
    valid_from: 2021-07-17
    valid_until: null

sources:
  - title: "Laki julkisen hallinnon tiedonhallinnasta (906/2019) (current text, version of 530/2026, Akoma Ntoso)"
    url: "https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute-consolidated/2019/906/fin@20260530"
    publisher: "Ministry of Justice, Finland (Finlex open data)"
    accessed: "2026-12-22"
---

# Laki julkisen hallinnon tiedonhallinnasta (906/2019)

> **Read 2026-12-22** in Finlex open data, the current text (version of amending act 530/2026). The English renderings are the Atlas's own.

## What the source says

- **Section 1 (purpose):** to 'varmistaa viranomaisten tietoaineistojen yhdenmukainen ja laadukas hallinta sekä tietoturvallinen käsittely julkisuusperiaatteen toteuttamiseksi', to enable secure and efficient use of the data of authorities, and to 'edistää tietojärjestelmien ja tietovarantojen yhteentoimivuutta'. It also implements the NIS 2 Directive ([[EU-NIS2]]) for the public-administration sector; the Cybersecurity Act ([[FI-KYBERTURVALLISUUSLAKI]]) covers the rest. (As first issued, the section referred instead to the 2013 re-use directive, 2013/37/EU.)
- **Section 2:** the term authority means the authorities of the Act on the Openness of Government Activities, [[FI-JULKISUUSLAKI]].
- **Section 22 (APIs):** 'Viranomaisten on toteutettava säännöllisesti toistuva ja vakiosisältöinen sähköinen tietojen luovuttaminen tietojärjestelmien välillä teknisten rajapintojen avulla, jos vastaanottavalla viranomaisella on tietoihin laissa säädetty tiedonsaantioikeus.'
- **Section 24 b (high-value datasets):** defined by the implementing acts under Article 14(1) of the Open Data Directive ([[EU-OPEN-DATA-DIRECTIVE]]); 'Arvokkaiden tietoaineistojen, joihin tiedon saajalla on erikseen laissa säädetty tiedonsaantioikeus ja oikeus käsitellä näitä tietoja, on pyynnöstä oltava saatavilla teknisten rajapintojen avulla.'
- **Section 6, Ministry of Finance:** 'Valtiovarainministeriön tehtävänä on julkisen hallinnon yhteisten tietovarantojen yhteentoimivuuden yleinen ohjaus', including keeping the public administration information management map.
- **Section 29:** in force 1 January 2020; it repealed act 634/2011, not in the Atlas.

## Not read

- Chapters 4 a (cybersecurity) and 6 a (automated decision procedures) in detail; the Information Management Board (tiedonhallintalautakunta, section 10), which is not an entity in the Atlas.

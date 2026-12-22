---
id: FI-ASIAKASTIETOLAKI
type: act
name: "Laki sosiaali- ja terveydenhuollon asiakastietojen käsittelystä (703/2023)"
name_en: "Act on the Processing of Client Data in Healthcare and Social Welfare (Finland)"
alternative_names:
  - "Act on the Processing of Client Data in Healthcare and Social Welfare (Finland)"
  - "Asiakastietolaki"
  - "703/2023"
description: >
  Finland's Client Data Act (703/2023), in force since 1 January 2024, when it replaced the 2021 act on the electronic
  processing of client data (784/2021) and the 2015 act on social welfare client documents (254/2015). It supplements
  the GDPR for client data in healthcare and social welfare. Section 65 has the Social Insurance Institution (Kela)
  provide the national information system services, including the client data repository, the interfaces for
  citizens and professionals, the prescription centre and the medicines database; the Finnish Institute for Health and
  Welfare keeps the code service for the data structures, and the Digital and Population Data Services Agency acts as
  the certification authority for professionals and organisations.

level: national
country: "FI"
region: EU

status: active
confidence: high
coverage: low
verification: primary-source

start_date: 2024-01-01
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-HEALTH
  - DOMAIN-SOCIAL-SECURITY
related_entities:
  - EU-GDPR
  - FI-DVV
relationships:
  - type: applies-in
    target: "FI"
    source: fact
    evidence: "Read 2026-12-22 in Finlex open data (the current text of 703/2023, version of amending act 817/2026): section 101, 'Tämä laki tulee voimaan 1 päivänä tammikuuta 2024.' An act of the Finnish Parliament. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2024-01-01
    valid_until: null
  - type: references
    target: EU-GDPR
    source: fact
    evidence: "Laki 703/2023, section 2, read 2026-12-22: the act gives 'täydentävät ja täsmentävät säännökset' to Regulation (EU) 2016/679 when client data in healthcare and social welfare are processed."
    confidence: high
    valid_from: 2024-01-01
    valid_until: null
  - type: references
    target: FI-DVV
    source: fact
    evidence: "Laki 703/2023, section 65, read 2026-12-22: 'Digi- ja väestötietovirasto toimii sosiaali- ja terveydenhuollon ammattihenkilöiden ja muun henkilöstön, palvelunantajien sekä näiden palvelujen antamiseen osallistuvien organisaatioiden, niiden henkilöstön ja tietoteknisten laitteiden tunnistuslaissa tarkoitettuna varmentajana.'"
    confidence: high
    valid_from: 2024-01-01
    valid_until: null

sources:
  - title: "Laki sosiaali- ja terveydenhuollon asiakastietojen käsittelystä (703/2023) (current text, version of 817/2026, Akoma Ntoso)"
    url: "https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute-consolidated/2023/703/fin@20260817"
    publisher: "Ministry of Justice, Finland (Finlex open data)"
    accessed: "2026-12-22"
---

# Laki sosiaali- ja terveydenhuollon asiakastietojen käsittelystä (703/2023)

> **Read 2026-12-22** in Finlex open data, the current text (version of amending act 817/2026). The English renderings are the Atlas's own.

## What the source says

- **Section 1:** 'Tämän lain tarkoituksena on yhdenmukaistaa asiakastietojen käsittelyä sosiaali- ja terveydenhuollossa sekä sosiaali- ja terveyspalveluita järjestettäessä ja toteutettaessa.'
- **Section 2:** the act gives provisions that supplement and specify the GDPR ([[EU-GDPR]]) when client data in healthcare and social welfare are processed.
- **Section 65 (national services):** 'Kansaneläkelaitoksen on järjestettävä asiakastietojen säilytystä ja käsittelyä varten seuraavat valtakunnalliset tietojärjestelmäpalvelut', among them the client data repository, the interface for citizens, the prescription centre and the medicines database. The Finnish Institute for Health and Welfare keeps the code service, and [[FI-DVV]] acts as certification authority ('tunnistuslaissa tarkoitettuna varmentajana').
- **Section 101:** in force 1 January 2024; it repealed acts 784/2021 and 254/2015, not in the Atlas.

## Not read

- Kela and the Finnish Institute for Health and Welfare are not entities in the Atlas; how the act relates to the Act on the Secondary Use of Health and Social Data was not read.

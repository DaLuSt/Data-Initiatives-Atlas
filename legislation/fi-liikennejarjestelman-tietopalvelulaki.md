---
id: FI-LIIKENNEJARJESTELMAN-TIETOPALVELULAKI
type: act
name: "Laki liikennejärjestelmän digitaalisista tietopalveluista (992/2025)"
name_en: "Act on the Digital Information Services of the Transport System (Finland)"
alternative_names:
  - "Act on the Digital Information Services of the Transport System (Finland)"
  - "992/2025"
description: >
  Finland's act on the transport system's digital information services (992/2025), in force since 1 January 2026. It
  implements the EU's Intelligent Transport Systems Directive (2010/40/EU) and supplements its delegated regulations
  on real-time traffic, multimodal travel and road-safety data. The traffic management company Fintraffic runs the
  national access point, where data holders register their data for re-use, and a basic information service for the
  transport system. Holders of travel data must offer it through an API; the rule replaced section 154 of the Act on
  Transport Services.

level: national
country: "FI"
region: EU

status: active
confidence: high
coverage: low
verification: primary-source

start_date: 2026-01-01
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-MOBILITY
related_entities:
  - EU-ITS-DIRECTIVE
  - FI-LIIKENTEEN-PALVELUT-LAKI
  - FI-KYBERTURVALLISUUSLAKI
relationships:
  - type: applies-in
    target: "FI"
    source: fact
    evidence: "Read 2026-12-22 in Finlex open data (the act as issued, 992/2025; Finlex lists no amended version): section 31, 'Tämä laki tulee voimaan 1 päivänä tammikuuta 2026.' An act of the Finnish Parliament. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2026-01-01
    valid_until: null
  - type: implements-requirement-from
    target: EU-ITS-DIRECTIVE
    source: fact
    evidence: "Laki 992/2025, section 1, read 2026-12-22: 'Tällä lailla pannaan täytäntöön tieliikenteen älykkäiden liikennejärjestelmien käyttöönoton sekä tieliikenteen ja muiden liikennemuotojen rajapintojen puitteista annettu Euroopan parlamentin ja neuvoston direktiivi 2010/40/EU'."
    confidence: high
    valid_from: 2026-01-01
    valid_until: null
  - type: references
    target: FI-LIIKENTEEN-PALVELUT-LAKI
    source: fact
    evidence: "Laki 992/2025, section 3(1), read 2026-12-22: the transport system includes the services meant in 'liikenteen palveluista annetussa laissa (320/2017)'."
    confidence: high
    valid_from: 2026-01-01
    valid_until: null
  - type: references
    target: FI-KYBERTURVALLISUUSLAKI
    source: fact
    evidence: "Laki 992/2025, section 5, read 2026-12-22: risk management and incident reporting by operators of ITS systems 'säädetään kyberturvallisuuslaissa (124/2025)'."
    confidence: high
    valid_from: 2026-01-01
    valid_until: null

sources:
  - title: "Laki liikennejärjestelmän digitaalisista tietopalveluista (992/2025) (as issued, Akoma Ntoso)"
    url: "https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute/2025/992/fin@"
    publisher: "Ministry of Justice, Finland (Finlex open data)"
    accessed: "2026-12-22"
---

# Laki liikennejärjestelmän digitaalisista tietopalveluista (992/2025)

> **Read 2026-12-22** in Finlex open data, the act as issued (Finlex lists no amended version): sections 1 to 16 and 31. The
> English renderings are the Atlas's own.

## What the source says

- **Section 1:** implements the ITS Directive ([[EU-ITS-DIRECTIVE]]) and supplements Delegated Regulations (EU) 2022/670 (real-time traffic), 2017/1926 (multimodal travel) and 886/2013 (safety-related minimum), none of which are entities in the Atlas.
- **Section 8 (national access point):** 'Kansallisen yhteyspisteen järjestämisestä ja ylläpidosta vastaa Liikenteenohjausyhtiö Fintraffic Oy.'
- **Section 12 (travel data):** a data holder must have an API through which the static, historic and dynamic travel and traffic data of the multimodal regulation are usable.
- **Section 14:** operators send the API's address and the metadata to the national access point.
- **Section 16:** Fintraffic also runs the transport system's basic information service.
- **Section 31:** 'Tämä laki tulee voimaan 1 päivänä tammikuuta 2026.'

## Not read

- Sections 17 to 30. Fintraffic is not an entity in the Atlas. That this act took over from section 154 of [[FI-LIIKENTEEN-PALVELUT-LAKI]] is the Atlas's reading: both changes come from the same government bill (HE 105/2025) and took effect on the same day.

---
id: FI-LIIKENTEEN-PALVELUT-LAKI
type: act
name: "Laki liikenteen palveluista (320/2017)"
name_en: "Act on Transport Services (Finland)"
alternative_names:
  - "Act on Transport Services (Finland)"
  - "320/2017"
description: >
  Finland's Act on Transport Services (320/2017), which entered into force in stages from 1 October 2017 (most of it
  on 1 July 2018). Traffic control and management services must open their up-to-date traffic data through an open,
  machine-readable interface (section 146), ticket and payment systems must give other mobility services access to
  their sales interface (section 155), and the Transport and Communications Agency (Traficom) keeps the transport
  register (section 216). Until 31 December 2025 it also required mobility providers to open their timetable, route
  and price data; that rule moved to the act on the transport system's digital information services (992/2025).

level: national
country: "FI"
region: EU

status: active
confidence: high
coverage: low
verification: primary-source

start_date: 2017-10-01
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-MOBILITY
  - DOMAIN-GOVERNMENT
related_entities:
  - EU-EFTI-REGULATION
relationships:
  - type: applies-in
    target: "FI"
    source: fact
    evidence: "Read 2026-12-22 in Finlex open data (the current text of 320/2017, version of amending act 613/2026): section 269, 'Tämä laki tulee voimaan 1 päivänä heinäkuuta 2018. Lain 154, 155 ja 157–159 § tulevat kuitenkin voimaan 1 päivänä tammikuuta 2018 ja 160 sekä 188 § tulevat voimaan 1 päivänä lokakuuta 2017.' start_date is the first stage. An act of the Finnish Parliament. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2017-10-01
    valid_until: null
  - type: references
    target: EU-EFTI-REGULATION
    source: fact
    evidence: "Laki 320/2017, section 154 c, read 2026-12-22: 'Liikenne- ja viestintävirasto vastaa sähköisistä kuljetustiedoista annetussa Euroopan parlamentin ja neuvoston asetuksessa (EU) 2020/1056 tarkoitetusta kansallisesta tiedonvaihtojärjestelmästä.' The date this section took effect was not read."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Laki liikenteen palveluista (320/2017) (current text, version of 613/2026, Akoma Ntoso)"
    url: "https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute-consolidated/2017/320/fin@20260613"
    publisher: "Ministry of Justice, Finland (Finlex open data)"
    accessed: "2026-12-22"
---

# Laki liikenteen palveluista (320/2017)

> **Read 2026-12-22** in Finlex open data, the current text (version of amending act 613/2026): chapters 16, 18 and 26 and
> section 269. The English renderings are the Atlas's own.

## What the source says

- **Section 146 (open traffic data):** 'Liikenteen ohjaus- ja hallintapalvelun tarjoajan on avattava avoimen rajapinnan kautta koneluettavassa muodossa vapaasti käytettäväksi seuraavat omassa toiminnassaan syntyneet tai vapaasti käytettäväksi saadut ajantasaiset tiedot', among them traffic conditions, volumes, flow and disruptions.
- **Section 154 (repealed):** the duty of mobility providers to open their essential service data was repealed by Act 994/2025 from 1 January 2026, when [[FI-LIIKENNEJARJESTELMAN-TIETOPALVELULAKI]] took over.
- **Section 154 c:** Traficom answers for the national exchange system for electronic freight transport information under Regulation (EU) 2020/1056 ([[EU-EFTI-REGULATION]]).
- **Section 155:** ticket and payment systems must open their sales interface to other mobility and combining services.
- **Section 216:** 'Liikenne- ja viestintävirasto pitää sähköisesti liikenneasioiden rekisteriä'.
- **Entry into force (section 269):** in stages; 1 October 2017 is the first (`start_date`).

## Not read

- The other chapters; Act 646/2026, which takes effect on 1 March 2028. Traficom is not an entity in the Atlas.

---
id: RS-ZAKON-ELEKTRONSKA-UPRAVA
type: act
name: "Закон о електронској управи"
name_en: "Law on Electronic Government (Serbia)"
alternative_names:
  - "Law on Electronic Government (Serbia)"
  - "Law on eGovernment"
description: >
  Serbia's e-government law of 2018. Public bodies exchange data from their registers over a common service bus, may not run extra checks on register data, and must publish open data that anyone may re-use free of charge.

level: national
country: RS
region: null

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
    target: RS
    source: fact
    evidence: "Read 2026-12-24. Article 1: 'Овим законом уређују се обављање послова управе државних органа и организација'. A law of Serbia. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: references
    target: RS-ZAKON-SPI-2004
    source: fact
    evidence: "Read 2026-12-24. Article 25: a request may be refused for data on which access can be limited 'у складу са законом којим се уређује слободан приступ информацијама од јавног значаја'. The text describes the law without its number."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Закон о електронској управи, PDF"
    url: "https://www.ite.gov.rs/extfile/sr/2983/Zakon_o_elektronskoj_upravi_c.pdf"
    publisher: "Office for Information Technologies and eGovernment, Serbia"
    accessed: "2026-12-24"
  - title: "Serbia 2024 Digital Public Administration Factsheet, supporting document"
    url: "https://joinup.ec.europa.eu/sites/default/files/inline-files/NIFO_2024%20Supporting%20Document_Serbia_vFINAL.pdf"
    publisher: "European Commission, Interoperable Europe"
    accessed: "2026-12-24"
---

# Law on Electronic Government (Serbia)

> **Read 2026-12-24** (roadmap #1263).

## What the source says

- **Data exchange (Articles 9, 11 and 12):** bodies that keep registers exchange data over the Government Service Bus (Сервисна магистрала органа).
- **Metaregister (Article 13):** describes the registers, their legal basis, the data in them and who may use them.
- **Re-use (Articles 25 and 26):** everyone has the right to re-use data, for commercial and other purposes. A request may be refused on listed grounds, for example where access to information is limited by law ([[RS-ZAKON-SPI-2004]]).
- **Open data portal (Article 27):** bodies must publish their open data there, free of charge.
- **Supervision (Article 43):** the ministry responsible for e-government.
- **Start (Article 55):** the eighth day after publication in the Official Gazette (No. 27/18). The day of publication was not read, so `start_date` is empty.

The copy on the government IT office's site was read. It does not say whether later changes are in it.

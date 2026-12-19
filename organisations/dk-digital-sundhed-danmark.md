---
id: DK-DIGITAL-SUNDHED-DANMARK
type: organisation
name: "Digital Sundhed Danmark"
name_en: "Digital Health Denmark"
alternative_names:
  - "Digital Health Denmark"
description: >
  Denmark's self-governing institution for digital health, owned jointly by the state,
  the regions and the municipalities, created by the Act of 29 December 2025 and
  established on 1 January 2027. On that date all assets, liabilities, rights,
  obligations and staff of the Danish Health Data Authority (Sundhedsdatastyrelsen)
  transfer to it, along with those of sundhed.dk, MedCom and three regions.

level: national
country: "DK"
region: EU

status: planned
organisation_role: executive
confidence: high
coverage: low
verification: primary-source
start_date: 2027-01-01
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-HEALTH
relationships:
  - type: governed-by
    target: DK-LOV-DIGITAL-SUNDHED-DANMARK
    source: fact
    evidence: "Lov om Digital Sundhed Danmark (LOV nr 1758/2025), read 2026-12-19 on Retsinformation: § 1, 'Med denne lov oprettes Digital Sundhed Danmark som en selvejende institution. Stk. 2. Digital Sundhed Danmark er en del af den offentlige forvaltning. Stk. 3. Digital Sundhed Danmark ejes af stat, regioner og kommuner i fællesskab.' BEK nr 1261 af 27/11/2026, § 1: 'Digital Sundhed Danmark etableres den 1. januar 2027.'"
    confidence: high
    valid_from: 2027-01-01
    valid_until: null
  - type: replaces
    target: DK-SUNDHEDSDATASTYRELSEN
    source: fact
    evidence: "BEK nr 591 af 25/06/2026, § 1, read 2026-12-19 on Retsinformation: 'Efter lov om Digital Sundhed Danmarks § 29, stk. 1, overføres den 1. januar 2027 alle aktiver, passiver, rettigheder, pligter og ansatte fra Sundhedsdatastyrelsen til Digital Sundhed Danmark'. The Authority's English site says it is 'no longer being updated' and that its content is now on Digital Health Denmark's website. Medium: the texts read transfer everything but do not state that the Authority is abolished."
    confidence: medium
    valid_from: 2027-01-01
    valid_until: null
  - type: applies-in
    target: DK
    source: fact
    evidence: "Lov om Digital Sundhed Danmark § 1(2)-(3), read 2026-12-19: part of the Danish public administration, owned by the state, regions and municipalities; § 37, the act does not apply to the Faroe Islands and Greenland. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2027-01-01
    valid_until: null

sources:
  - title: "Lov om Digital Sundhed Danmark (LOV nr 1758 af 29/12/2025)"
    url: "https://www.retsinformation.dk/eli/lta/2025/1758/xml"
    publisher: "Civilstyrelsen (Retsinformation)"
    accessed: "2026-12-19"
  - title: "Bekendtgørelse om etablering af Digital Sundhed Danmark (BEK nr 1261 af 27/11/2026)"
    url: "https://www.retsinformation.dk/eli/lta/2026/1261/xml"
    publisher: "Civilstyrelsen (Retsinformation)"
    accessed: "2026-12-19"
  - title: "Bekendtgørelse om overførsel af aktiver, passiver, rettigheder, pligter og ansatte til Digital Sundhed Danmark (BEK nr 591 af 25/06/2026)"
    url: "https://www.retsinformation.dk/eli/lta/2026/591/xml"
    publisher: "Civilstyrelsen (Retsinformation)"
    accessed: "2026-12-19"
  - title: "About us — The Danish Health Data Authority (notice of the move)"
    url: "https://english.sundhedsdatastyrelsen.dk/about-us"
    publisher: "Sundhedsdatastyrelsen"
    accessed: "2026-12-19"
---

# Digital Sundhed Danmark

> **Read 2026-12-19** on Retsinformation (the act, the establishment order and the transfer order) and on the Danish Health Data Authority's English site. Its own site, digitalsundheddanmark.dk, loads by script and was not read. Status `planned` until 1 January 2027.

## Notes

- **Transfer (BEK 591/2026 § 1):** on 1 January 2027 all assets, liabilities, rights, obligations and staff move from [[DK-SUNDHEDSDATASTYRELSEN]]; the same order covers sundhed.dk, MedCom and the regions of Southern Denmark, Central Denmark and North Denmark.
- **Old site:** english.sundhedsdatastyrelsen.dk says it 'will close permanently on 1 January 2027'.
- **English name:** 'Digital Health Denmark' is the name the Authority's own English site uses.
- Governed by [[DK-LOV-DIGITAL-SUNDHED-DANMARK]].

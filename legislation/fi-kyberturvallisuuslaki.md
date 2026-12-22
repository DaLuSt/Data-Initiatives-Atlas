---
id: FI-KYBERTURVALLISUUSLAKI
type: act
name: "Kyberturvallisuuslaki (124/2025)"
name_en: "Cybersecurity Act (Finland)"
alternative_names:
  - "Cybersecurity Act (Finland)"
  - "Kyberturvallisuuslaki"
  - "124/2025"
description: >
  Finland's Cybersecurity Act (124/2025), issued on 4 April 2025 and in force since
  8 April 2025. It governs the management of cybersecurity risks and implements the
  NIS 2 Directive (EU) 2022/2555 (section 1). The National Cyber Security Centre of
  the Finnish Transport and Communications Agency is the single point of contact.

level: national
country: "FI"
region: EU

status: active
confidence: high
coverage: low
verification: primary-source
start_date: 2025-04-08
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-CYBERSECURITY
organisations:
  - FI-NCSC
relationships:
  - type: applies-in
    target: FI
    source: fact
    evidence: "Read 2026-12-22 in Finlex open data (the current text of 124/2025, version of amending act 441/2026): issued 2025-04-04, published 2025-04-07; 'Tämä laki tulee voimaan 8 päivänä huhtikuuta 2025.' An act of the Finnish Parliament. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2025-04-08
    valid_until: null
  - type: implements-requirement-from
    target: EU-NIS2
    source: fact
    evidence: "Kyberturvallisuuslaki 124/2025, section 1, read 2026-12-22 in Finlex open data: 'Tällä lailla pannaan täytäntöön toimenpiteistä kyberturvallisuuden yhteisen korkean tason varmistamiseksi kaikkialla unionissa ... annettu Euroopan parlamentin ja neuvoston direktiivi (EU) 2022/2555' (this Act implements Directive (EU) 2022/2555)."
    confidence: high
    valid_from: 2025-04-08
    valid_until: null

sources:
  - title: "Kyberturvallisuuslaki 124/2025 (current text, version of 441/2026, Akoma Ntoso)"
    url: "https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute-consolidated/2025/124/fin@20260441"
    publisher: "Ministry of Justice, Finland (Finlex open data)"
    accessed: "2026-12-22"
---

# Kyberturvallisuuslaki (124/2025)

> **Read 2026-12-22** in Finlex open data, the current text (version of amending act 441/2026): section 1, the single-point-of-contact provision and the entry-into-force provision.

- **Section 1:** the act governs the management of cybersecurity risks and "pannaan täytäntöön" (implements) Directive (EU) 2022/2555 ([[EU-NIS2]]).
- **Public administration:** section 1 leaves NIS 2's public-administration sector (Annex I, point 10) to the Information Management Act, [[FI-TIEDONHALLINTALAKI]].
- **Single point of contact:** "Liikenne- ja viestintäviraston Kyberturvallisuuskeskus toimii NIS 2 -direktiivin 8 artiklan 3 kohdassa tarkoitettuna keskitettynä yhteyspisteenä". See [[FI-NCSC]].
- **Entry into force:** 8 April 2025.

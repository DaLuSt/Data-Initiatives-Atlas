---
id: LV-DVI
type: organisation
name: "Datu valsts inspekcija"
name_en: "Data State Inspectorate"
alternative_names:
  - "Data State Inspectorate"
  - "DVI"
description: >
  Latvia's data protection supervisory authority: an institution of direct administration under the supervision of
  the Cabinet, the supervisory authority within the meaning of the GDPR under Section 3 of the Personal Data
  Processing Law, led by a director the Cabinet appoints for five years, and Latvia's member of the European Data
  Protection Board.

level: national
country: LV
region: EU

status: active
organisation_role: regulatory
confidence: high
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-10"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - LV
  - LV-PDPL-2018
  - EU-EDPB
relationships:
  - type: part-of
    target: LV
    source: fact
    evidence: "Read on the Inspectorate's own English home page (dvi.gov.lv/en, 2026-12-10): 'Data State Inspectorate is a direct administrative institution under the supervision of the Cabinet of Ministers, in accordance with Section 3 of the Law on the Processing of Personal Data.' Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: LV-PDPL-2018
    source: fact
    evidence: "Read in the Personal Data Processing Law on likumi.lv (English translation, 2026-12-10), Section 3(1): 'The Data State Inspectorate ... is an institution of direct administration under the supervision of the Cabinet which is a data supervisory authority within the meaning of the Data Regulation and carries out the tasks in the area of data processing specified in the Data Regulation and this Law.'"
    confidence: high
    valid_from: 2018-07-05
    valid_until: null
  - type: participates-in
    target: EU-EDPB
    source: fact
    evidence: "The European Data Protection Board's members page (edpb.europa.eu, read directly 2026-12-10) lists for Latvia 'Data State Inspectorate, Elijas Street 17, Riga', with the website dvi.gov.lv."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Data State Inspectorate — home page (English)"
    url: "https://www.dvi.gov.lv/en"
    publisher: "Datu valsts inspekcija"
    accessed: "2026-12-10"
  - title: "Personal Data Processing Law (English translation, consolidated)"
    url: "https://likumi.lv/ta/en/en/id/300099"
    publisher: "Latvijas Vēstnesis, likumi.lv (official legal portal)"
    accessed: "2026-12-10"
  - title: "European Data Protection Board — Members"
    url: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
    publisher: "European Data Protection Board"
    accessed: "2026-12-10"
---

# Data State Inspectorate (Datu valsts inspekcija), Latvia

## Description

The Inspectorate's English home page (read 2026-12-10): it "is a direct administrative institution under the
supervision of the Cabinet of Ministers, in accordance with Section 3 of the Law on the Processing of Personal Data. It
also serves as a supervisory authority for personal data processing, as defined by the General Data Protection
Regulation." It "is led and represented by its director. The Cabinet of Ministers appoints the director of the
Inspectorate for a five-year term."

Its statutory basis is Section 3 of [[LV-PDPL-2018]]; the Inspectorate existed before that Law (the Law's transitional
provisions keep the sitting Director until a new appointment), so `start_date` is not the Law's date and is left empty.

## Relationships

Part of [[LV]]; `governed-by` [[LV-PDPL-2018]]; `participates-in` [[EU-EDPB]].

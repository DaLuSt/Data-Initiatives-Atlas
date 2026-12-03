---
id: RW
type: country
name: "Rwanda"
description: >
  Country anchor entity for Rwanda. A base anchor: it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: RW
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - RW-NCSA
  - RW-LAW-058-2021
  - RW-RURA
  - RW-MINICT
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Rwanda (Rwanda) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Rwanda is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Rwanda' with 'Date of Admission: 18-09-1962'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1962-09-18
    valid_until: null
  - type: member-of
    target: INTL-ECCAS
    source: fact
    evidence: "ECCAS's page 'ECCAS in brief' on its own site (www.ceeac-eccas.org/2023/05/28/eccas-in-brief/, read directly 2026-12-03): 'ECCAS is made up of eleven Member States: Angola, Burundi, Cameroon, the Central African Republic, Congo, Gabon, Equatorial Guinea, the Democratic Republic of Congo, Rwanda, Sao Tome and Principe and Chad.' Rwanda is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-EAC
    source: fact
    evidence: "The African Union's page on the EAC (au.int/en/recs/eac, read directly 2026-12-03): 'The Republic of Rwanda and the Republic of Burundi acceded to the EAC Treaty on 18th June 2007 and became full Members of the Community with effect from 1st July 2007.' The EAC home page (read 2026-11-01 through the fetch tool, a summary of the page): the EAC's eight Partner States are Burundi, DR Congo, Kenya, Rwanda, Somalia, South Sudan, Uganda and Tanzania. Rwanda is one of them."
    confidence: high
    valid_from: 2007-07-01
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Rwanda' with 'Date of Admission: 18-09-1962'."
  - title: "Law relating to the protection of personal data and privacy, Official Gazette n° Special of 15/10/2021"
    url: "https://cyber.gov.rw/fileadmin/Cyber/Documents/OG_Special_of_15.10.2021_Amakuru_bwite.pdf"
    publisher: "National Cyber Security Authority (NCSA), Rwanda"
    accessed: "2026-11-01"
---

# Rwanda

## Description

Rwanda (ISO 3166-1 alpha-2: **`RW`**) is a **base country anchor**. It carries the Law on the protection of personal data and privacy ([[RW-LAW-058-2021]], whose trilingual text was read in the Official Gazette), the National Cyber Security Authority that enforces it ([[RW-NCSA]]), the Rwanda Utilities Regulatory Authority ([[RW-RURA]]) and the Ministry of ICT and Innovation ([[RW-MINICT]]), from those bodies' own sites.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the National Cyber Security Authority's standards and directives, RICTA, the national data revolution policy and the statistics institute, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).

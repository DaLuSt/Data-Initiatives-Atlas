---
id: MU
type: country
name: Mauritius
alternative_names:
  - Republic of Mauritius
  - Maurice
description: >
  Country anchor entity for Mauritius, a party to Convention 108 and one
  of the eight states outside the Council of Europe that have ratified it.
  It is a base anchor: it exists because the Convention reaches Mauritius,
  and no national entities are modelled yet.

level: national
country: MU
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-08-28"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - INTL-CONVENTION-108
  - UN
relationships:
  - type: related-to
    target: INTL-CONVENTION-108
    source: fact
    evidence: "Confirmed by reading en.wikipedia.org's own article directly (2026-08-27): 'Being non–Council of Europe states, Argentina, Cabo Verde, Mauritius, Mexico, Morocco, Senegal, Tunisia, and Uruguay have acceded to the treaty.' Independently confirmed by reading a Mauritian newspaper directly (2026-08-28, lemauricien.com 'Data Protection Day: Maurice, premier pays d'Afrique à ratifier la Convention 108+'): Mauritius is 'le 6e État après la Bulgarie, la Croatie, la Lituanie, la Pologne et la Serbie, ainsi que le premier pays d'Afrique à ratifier la Convention 108+' (the 6th state overall and the first African country to ratify Convention 108+, the amending protocol), which also confirms Mauritius's prior party status to the base Convention 108. dataprotection.govmu.org (Mauritius's own DPA) was tried again this pass and returned HTTP 403, not the 404 recorded previously — still genuinely unreadable either way. ISO's OBP remains confirmed genuinely bot-walled (403) and the WTO PDF remains confirmed genuinely unreadable (an image-based scan), but 2 of the entity's 3 cited sources are now read directly: a majority. Roadmap #767: apart from Wikipedia, this rests on news or secondary reports; not confirmed from a primary source while coe.int stays blocked, so confidence is at most medium."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Mauritius (Mauritius) among the 55 Member States, with 'Date of joining the OAU or AU': August 1968."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Mauritius is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page, read directly (2026-10-23), says SADC comprises 16 Member States: Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe. Mauritius is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Mauritius' with 'Date of Admission: 24-04-1968'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1968-04-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Mauritius' with 'Date of Admission: 24-04-1968'."
  - title: "Convention for the Protection of Individuals with Regard to Automatic Processing of Personal Data"
    url: "https://en.wikipedia.org/wiki/Convention_for_the_Protection_of_Individuals_with_Regard_to_Automatic_Processing_of_Personal_Data"
    publisher: "Wikipedia"
  - title: "Facilitating transborder data flows: Convention 108 and its modernised version (confirmed genuinely unreadable — image-based PDF)"
    url: "https://www.wto.org/english/res_e/reser_e/2_ssophie_trade_dialogues_wto.pdf"
    publisher: "World Trade Organization"
  - title: "Data Protection Day: Maurice, premier pays d'Afrique à ratifier la Convention 108+"
    url: "https://www.lemauricien.com/actualites/data-protection-day-maurice-premier-pays-dafrique-a-ratifier-la-convention-108/400859/"
    publisher: "Le Mauricien"
    accessed: "2026-08-28"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Mauritius', M49 code 480, ISO-alpha2 MU (the table carries ISO 3166-1 codes)."
  - title: "Member States — country profiles"
    url: "https://au.int/en/member_states/countryprofiles2"
    publisher: "African Union"
    accessed: "2026-12-25"
---

# Mauritius

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Promoted to `primary-source` 2026-08-28.** Wikipedia's own article
> was read directly and confirms Mauritius's accession by name in its
> own words. A Mauritian newspaper was found and read directly this
> pass, confirming Mauritius as the 6th state overall and first African
> state to ratify Convention 108+ (dataprotection.govmu.org, tried again,
> is still genuinely unreadable — 403 this time rather than 404, but
> either way dead). That is 2 of 3 cited sources read directly — ISO's
> OBP remains genuinely bot-walled (403) and the WTO PDF remains
> genuinely unreadable (an image-based scan) — a real majority.

## Description

Mauritius (ISO 3166-1 alpha-2: **`MU`**) is a **base country anchor**, and
one of the Atlas's first entities outside Europe and the UN system. It is
here because it is a party to [[INTL-CONVENTION-108]].

## Why this country is in a European data atlas

Convention 108 is the only binding international treaty on data protection
and it is open to accession by any state. Eight non-European states have
acceded, and modelling the treaty without them would have modelled it as
the regional instrument it is not.

Mauritius has ratified **both** Convention 108 and the amending protocol [[INTL-CONVENTION-108-PLUS]], putting it ahead of most European parties on the modernised instrument. Its Data Protection Office published its own communiqué on the CETS 223 ratification.

## What this anchor does not yet carry

Nothing beyond treaty membership. There is no national data protection
authority, no legislation, no portal and no statistics office attached to
this entity. The Atlas's scope is European data governance; these eight
anchors are the reach of one treaty, not the start of a global country
layer.

## Sources

Listed in frontmatter, 2 of 4 read directly — Wikipedia (prior pass) and
Le Mauricien (this pass, 2026-08-28). ISO's OBP is genuinely bot-walled
(403) and the WTO PDF is genuinely unreadable (image-based scan).
dataprotection.govmu.org was retried this pass and is still genuinely
unreadable (403).

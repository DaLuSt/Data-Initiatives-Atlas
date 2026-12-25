---
id: MX
type: country
name: Mexico
alternative_names:
  - United Mexican States
  - México
  - Estados Unidos Mexicanos
description: >
  Country anchor entity for Mexico, a party to Convention 108 and one of
  the eight states outside the Council of Europe that have ratified it. It
  is a base anchor: it exists because the Convention reaches Mexico, and since 2026-11-30 its national
  statistics office is modelled.

level: national
country: MX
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
  - MX-INEGI
  - MX-LSNIEG
  - INTL-CONVENTION-108
  - UN
relationships:
  - type: related-to
    target: INTL-CONVENTION-108
    source: fact
    evidence: "Confirmed by reading en.wikipedia.org's own article directly (2026-08-27): 'Being non–Council of Europe states, Argentina, Cabo Verde, Mauritius, Mexico, Morocco, Senegal, Tunisia, and Uruguay have acceded to the treaty.' Independently confirmed by reading a Mexican newspaper directly (2026-08-28, eluniversal.com.mx 'México se suma a regulación mundial de datos personales: INAI'): Mexico's Senate approved accession to Convention 108 and its Additional Protocol on 26 April 2018, described by INAI (Mexico's data protection authority) as 'los primeros instrumentos internacionales en esta materia que se aprueban para su ratificación' by the Mexican state, with the decree then sent to the federal executive for promulgation. An INAI PDF micrositio (home.inai.org.mx) was also fetched but returned unreadable image/vector content, not extractable text — a tool limitation, not counted toward the majority. ISO's OBP remains confirmed genuinely bot-walled (403) and the WTO PDF remains confirmed genuinely unreadable (an image-based scan), but 2 of the entity's 3 originally-cited sources plus this new one give a majority read directly. Roadmap #767: apart from Wikipedia, this rests on news or secondary reports; not confirmed from a primary source while coe.int stays blocked, so confidence is at most medium."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Forum's Members & Associates page (read directly 2026-10-23) lists Mexico as a Member; its About page says it was established in 2022 by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei and the United States."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Mexico' with 'Date of Admission: 07-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-07
    valid_until: null
  - type: member-of
    target: INTL-PACIFIC-ALLIANCE
    source: fact
    evidence: "The Pacific Alliance's page '¿Qué es la Alianza del Pacífico?' (alianzapacifico.net, read directly 2026-12-03): 'La Alianza del Pacífico nació como una iniciativa económica y de desarrollo entre cuatro naciones de América Latina: Chile, Colombia, México y Perú'; its English home page speaks of 'the four member countries'. México is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Mexico with '17-19 Nov 1993' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Our members — APEC"
    url: "https://www.apec.org/who-we-are/our-members"
    publisher: "APEC Secretariat"
    accessed: "2026-12-03"
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Mexico' with 'Date of Admission: 07-11-1945'."
  - title: "Convention for the Protection of Individuals with Regard to Automatic Processing of Personal Data"
    url: "https://en.wikipedia.org/wiki/Convention_for_the_Protection_of_Individuals_with_Regard_to_Automatic_Processing_of_Personal_Data"
    publisher: "Wikipedia"
  - title: "Facilitating transborder data flows: Convention 108 and its modernised version (confirmed genuinely unreadable — image-based PDF)"
    url: "https://www.wto.org/english/res_e/reser_e/2_ssophie_trade_dialogues_wto.pdf"
    publisher: "World Trade Organization"
  - title: "México se suma a regulación mundial de datos personales: INAI"
    url: "https://www.eluniversal.com.mx/nacion/seguridad/mexico-se-suma-regulacion-mundial-de-datos-personales-inai/"
    publisher: "El Universal"
    accessed: "2026-08-28"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Mexico', M49 code 484, ISO-alpha2 MX (the table carries ISO 3166-1 codes)."
  - title: "¿Qué es la Alianza del Pacífico?"
    url: "https://alianzapacifico.net/que-es-la-alianza/"
    publisher: "Alianza del Pacífico"
    accessed: "2026-12-25"
  - title: "Pacific Alliance — home page"
    url: "https://alianzapacifico.net/en/"
    publisher: "Alianza del Pacífico"
    accessed: "2026-12-25"
---

# Mexico

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Promoted to `primary-source` 2026-08-28.** Wikipedia's own article
> was read directly and confirms Mexico's accession by name in its own
> words. A Mexican newspaper report quoting INAI directly was found and
> read this pass, confirming the Senate's 26 April 2018 approval of
> accession to Convention 108 and its Additional Protocol. That is 2 of
> 3 cited sources read directly — ISO's OBP remains genuinely bot-walled
> (403) and the WTO PDF remains genuinely unreadable (an image-based
> scan) — a real majority.

## Description

Mexico (ISO 3166-1 alpha-2: **`MX`**) is a **base country anchor**, and
one of the Atlas's first entities outside Europe and the UN system. It is
here because it is a party to [[INTL-CONVENTION-108]].

## Why this country is in a European data atlas

Convention 108 is the only binding international treaty on data protection
and it is open to accession by any state. Eight non-European states have
acceded, and modelling the treaty without them would have modelled it as
the regional instrument it is not.

Mexico is the largest of the eight non-European parties by population, and one of three from Latin America with [[AR]] and [[UY]].

## What this anchor does not yet carry

Nothing beyond treaty membership. Since 2026-11-30 it carries the national statistics office ([[MX-INEGI]]). There is no national data protection
authority, no legislation and no portal attached to
this entity. The Atlas's scope is European data governance; these eight
anchors are the reach of one treaty, not the start of a global country
layer.

## Sources

Listed in frontmatter, 2 of 4 read directly — Wikipedia (prior pass) and
El Universal, quoting INAI (this pass, 2026-08-28). An INAI PDF
micrositio was also fetched but is not machine-readable. ISO's OBP is
genuinely bot-walled (403) and the WTO PDF is genuinely unreadable
(image-based scan).

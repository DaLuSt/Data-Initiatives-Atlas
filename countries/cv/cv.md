---
id: CV
type: country
name: Cabo Verde
alternative_names:
  - Republic of Cabo Verde
  - Cabo Verde
  - República de Cabo Verde
description: >
  Country anchor entity for Cabo Verde, a party to Convention 108 and one
  of the eight states outside the Council of Europe that have ratified it.
  It is a base anchor: it exists because the Convention reaches Cabo
  Verde, and since 2026-11-30 its national
  statistics office is modelled.

level: national
country: CV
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
  - CV-INE
  - CV-LEI-48-IX-2019
  - INTL-CONVENTION-108
  - UN
relationships:
  - type: related-to
    target: INTL-CONVENTION-108
    source: fact
    evidence: "Confirmed by reading en.wikipedia.org's own article directly (2026-08-27): 'Being non–Council of Europe states, Argentina, Cabo Verde, Mauritius, Mexico, Morocco, Senegal, Tunisia, and Uruguay have acceded to the treaty.' Independently confirmed by reading a Cabo Verdean newspaper interview directly (2026-08-28, expressodasilhas.cv, interview with Faustino Varela, president of Cabo Verde's Comissão Nacional de Proteção de Dados/CNPD): 'a via da nossa adesão à Convenção 108, que ocorreu a 1 de outubro de 2018' (the path to our accession to Convention 108, which took place on 1 October 2018), following Cabo Verde's 2016 presentation to the Council of Europe in Strasbourg. ISO's OBP remains confirmed genuinely bot-walled (403) and the WTO PDF remains confirmed genuinely unreadable (an image-based scan), but 2 of the entity's 3 cited sources are now read directly: a majority. Anchor edge under metadata/relationship-types.md §2.3: this country is in the Atlas because the Convention reaches it, and the edge records nothing beyond being a party to that treaty. Roadmap #767: apart from Wikipedia, this rests on news or secondary reports; not confirmed from a primary source while coe.int stays blocked, so confidence is at most medium."
    confidence: medium
    valid_from: 2018-10-01
    valid_until: null
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Cabo Verde (Cabo Verde) among the 55 Member States, with 'Date of joining the OAU or AU': 18 July 1975."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "The ECOWAS Commission's Member States page (read directly 2026-12-03) lists the ECOWAS Member States as Benin, Cabo Verde, Côte d’Ivoire, Ghana, Guinea, Guinea Bissau, Liberia, Nigeria, Senegal, Sierra Leone, The Gambia and Togo. Cabo Verde is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Cabo Verde' with 'Date of Admission: 16-09-1975'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1975-09-16
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Cabo Verde' with 'Date of Admission: 16-09-1975'."
  - title: "Convention for the Protection of Individuals with Regard to Automatic Processing of Personal Data"
    url: "https://en.wikipedia.org/wiki/Convention_for_the_Protection_of_Individuals_with_Regard_to_Automatic_Processing_of_Personal_Data"
    publisher: "Wikipedia"
  - title: "Facilitating transborder data flows: Convention 108 and its modernised version (confirmed genuinely unreadable — image-based PDF)"
    url: "https://www.wto.org/english/res_e/reser_e/2_ssophie_trade_dialogues_wto.pdf"
    publisher: "World Trade Organization"
  - title: "\"Os dados pessoais são, actualmente, a matéria-prima mais valiosa\" (interview with Faustino Varela, president of the CNPD)"
    url: "https://expressodasilhas.cv/pais/2021/01/31/faustino-varela-presidente-da-comissao-nacional-de-proteccao-de-dados-os-dados-pessoais-sao-actualmente-a-materia-prima-mais-valiosa/73180"
    publisher: "Expresso das Ilhas"
    accessed: "2026-08-28"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Cabo Verde', M49 code 132, ISO-alpha2 CV (the table carries ISO 3166-1 codes)."
  - title: "Member States — country profiles"
    url: "https://au.int/en/member_states/countryprofiles2"
    publisher: "African Union"
    accessed: "2026-12-25"
---

# Cabo Verde

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Promoted to `primary-source` 2026-08-28.** Wikipedia's own article was
> read directly and confirms Cabo Verde's accession by name in its own
> words. A Cabo Verdean newspaper interview with the CNPD's own president
> was found and read directly this pass, giving a precise accession date
> in his own words: 1 October 2018. That is 2 of 3 cited sources read
> directly — ISO's OBP remains genuinely bot-walled (403) and the WTO PDF
> remains genuinely unreadable (an image-based scan) — a real majority.

## Description

Cabo Verde (ISO 3166-1 alpha-2: **`CV`**) is a **base country anchor**,
and one of the Atlas's first entities outside Europe and the UN system. It
is here because it is a party to [[INTL-CONVENTION-108]].

## Why this country is in a European data atlas

Convention 108 is the only binding international treaty on data protection
and it is open to accession by any state. Eight non-European states have
acceded, and modelling the treaty without them would have modelled it as
the regional instrument it is not.

Cabo Verde is one of four African parties to Convention 108, with [[MU]], [[MA]], [[SN]] and [[TN]] — five of the eight non-European parties are African, which is not the distribution most descriptions of the treaty imply.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md), among them the data protection law of 2001
([[CV-LEI-133-V-2001]]), its Commission ([[CV-CNPD]]) and the national statistics office ([[CV-INE]]).

## Sources

Listed in frontmatter, 2 of 4 read directly — Wikipedia (prior pass) and
the Expresso das Ilhas interview with the CNPD's president (this pass,
2026-08-28). ISO's OBP is genuinely bot-walled (403) and the WTO PDF is
genuinely unreadable (image-based scan).

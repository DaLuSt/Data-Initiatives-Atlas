---
id: AR
type: country
name: Argentina
alternative_names:
  - Argentine Republic
  - República Argentina
description: >
  Country anchor entity for Argentina, a party to Convention 108 and one
  of the eight states outside the Council of Europe that have ratified it.
  It is a base anchor: it exists because the Convention reaches Argentina,
  and since 2026-11-30 its data
  protection authority is modelled.

level: national
country: AR
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-22"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - AR-AAIP
  - AR-LEY-25326
  - AR-LEY-27275
  - INTL-CONVENTION-108
  - UN
relationships:
  - type: related-to
    target: INTL-CONVENTION-108
    source: fact
    evidence: "Argentina's approval, read directly 2026-11-22 on InfoLEG (the Ministry of Justice's legal database): Ley 27.483, sanctioned 6 December 2018 and published in the Boletín Oficial on 2 January 2019, Article 1, 'Apruébase el Convenio para la Protección de las Personas con respecto al Tratamiento Automatizado de Datos de Carácter Personal, suscripto en la ciudad de Estrasburgo ... el día 28 de enero de 1981 ... y el Protocolo Adicional', the 2001 protocol on supervisory authorities and transborder flows. That is parliamentary approval; the deposit of the instrument with the Council of Europe, and so the date the Convention bound Argentina, was not read on a primary page (coe.int is blocked). Confirmed by reading en.wikipedia.org's own article directly (2026-08-27): 'Being non–Council of Europe states, Argentina, Cabo Verde, Mauritius, Mexico, Morocco, Senegal, Tunisia, and Uruguay have acceded to the treaty.' Independently confirmed by reading Argentina's own government's press release directly (2026-08-28, argentina.gob.ar 'Argentina, Estado Parte del Convenio 108'): Argentina became the 54th state to join Convention 108, with President Mauricio Macri and Foreign Minister Jorge Faurie depositing the instruments of accession with the Council of Europe's Secretary General on 25 February 2019, and the Convention and its Additional Protocol entering into force for Argentina on 1 June 2019 — a more precise date than this entity previously carried. ISO's OBP remains confirmed genuinely bot-walled (403) and the WTO PDF remains confirmed genuinely unreadable (an image-based scan), but 2 of the entity's 3 cited sources are now read directly: a majority. Anchor edge under metadata/relationship-types.md §2.3: this country is in the Atlas because the Convention reaches it, and the edge records nothing beyond being a party to that treaty. Roadmap #767: the Wikipedia article is kept only as a secondary pointer; the claim rests on the primary source named here."
    confidence: high
    valid_from: 2019-06-01
    valid_until: null
  - type: member-of
    target: INTL-MERCOSUR
    source: fact
    evidence: "MERCOSUR's SGT N° 13 minutes of 22 May 2026, read directly (2026-10-23), record the delegations of Argentina, Brazil, Paraguay and Uruguay as members and Bolivia taking part 'de conformidad con lo establecido en la Decisión CMC N° 20/19'. Argentina is one of the four."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Argentina' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Argentina' with 'Date of Admission: 24-10-1945'."
  - title: "Ley 27.483 (Argentina), approving Convention 108 and its Additional Protocol (InfoLEG)"
    url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/315000-319999/318245/norma.htm"
    publisher: "InfoLEG, Ministerio de Justicia y Derechos Humanos (Argentina)"
    accessed: "2026-11-22"
  - title: "Convention for the Protection of Individuals with Regard to Automatic Processing of Personal Data"
    url: "https://en.wikipedia.org/wiki/Convention_for_the_Protection_of_Individuals_with_Regard_to_Automatic_Processing_of_Personal_Data"
    publisher: "Wikipedia"
  - title: "Facilitating transborder data flows: Convention 108 and its modernised version (confirmed genuinely unreadable — image-based PDF)"
    url: "https://www.wto.org/english/res_e/reser_e/2_ssophie_trade_dialogues_wto.pdf"
    publisher: "World Trade Organization"
  - title: "Argentina, Estado Parte del Convenio 108"
    url: "https://www.argentina.gob.ar/noticias/argentina-estado-parte-del-convenio-108"
    publisher: "Argentina.gob.ar (Ministerio de Relaciones Exteriores)"
    accessed: "2026-08-28"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Argentina', M49 code 032, ISO-alpha2 AR (the table carries ISO 3166-1 codes)."
---

# Argentina

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Promoted to `primary-source` 2026-08-28.** Wikipedia's own article was
> read directly and confirms Argentina's accession by name in its own
> words. Argentina's own government press release was found and read
> directly this pass, giving a precise accession date: instruments
> deposited 25 February 2019, in force 1 June 2019, as the 54th state
> party. That is 2 of 3 cited sources read directly — ISO's OBP remains
> genuinely bot-walled (403) and the WTO PDF remains genuinely unreadable
> (an image-based scan) — a real majority.

## Description

Argentina (ISO 3166-1 alpha-2: **`AR`**) is a **base country anchor**, and
one of the Atlas's first entities outside Europe and the UN system. It is
here because it is a party to [[INTL-CONVENTION-108]].

## Why this country is in a European data atlas

Convention 108 is the only binding international treaty on data protection
and it is open to accession by any state. Eight non-European states have
acceded, and modelling the treaty without them would have modelled it as
the regional instrument it is not.

Argentina holds an EU adequacy decision, granted in 2003 and one of the earliest, and acceded to Convention 108 in 2019. The two facts are connected: [[EU-GDPR]] Recital 105 makes accession a factor in adequacy assessment.

## What this anchor does not yet carry

Nothing beyond treaty membership. Since 2026-11-30 it carries the data protection authority ([[AR-AAIP]]). There is
no legislation, no portal and no statistics office attached to
this entity. The Atlas's scope is European data governance; these eight
anchors are the reach of one treaty, not the start of a global country
layer.

## Sources

Listed in frontmatter, 2 of 4 read directly — Wikipedia (prior pass) and
Argentina's own government press release (this pass, 2026-08-28). ISO's
OBP is genuinely bot-walled (403) and the WTO PDF is genuinely unreadable
(image-based scan).

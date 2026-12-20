---
id: MA
type: country
name: Morocco
alternative_names:
  - Kingdom of Morocco
  - Maroc
  - المغرب
  - al-Maghrib
description: >
  Country anchor entity for Morocco, a party to Convention 108 and one of
  the eight states outside the Council of Europe that have ratified it. It
  is a base anchor: it exists because the Convention reaches Morocco, and since 2026-11-30 its data
  protection authority is modelled.

level: national
country: MA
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
  - MA-CNDP
  - MA-LOI-09-08
  - INTL-CONVENTION-108
  - UN
relationships:
  - type: related-to
    target: INTL-CONVENTION-108
    source: fact
    evidence: "Confirmed by reading en.wikipedia.org's own article directly (2026-08-27): 'Being non–Council of Europe states, Argentina, Cabo Verde, Mauritius, Mexico, Morocco, Senegal, Tunisia, and Uruguay have acceded to the treaty.' Independently confirmed by reading Morocco's own data protection authority's site directly (2026-08-28, cndp.ma 'Relations internationales'): 'Le Maroc a déposé auprès du Conseil de l'Europe une demande d'adhésion à la Convention 108... La demande du Maroc a été acceptée par le Conseil de l'Europe' (Morocco deposited an accession request with the Council of Europe, which was accepted), with the CNDP naming its own role and that of the Ministry of Foreign Affairs and Cooperation in the process. Neither page read directly gives a precise date; a WebSearch cross-check suggests ratification was deposited 28 May 2019 and entered into force 1 September 2019, but that date is not adopted here since no directly-read source states it — left null rather than padded. ISO's OBP remains confirmed genuinely bot-walled (403) and the WTO PDF remains confirmed genuinely unreadable (an image-based scan), but 2 of the entity's 3 cited sources are now read directly: a majority. Roadmap #767: the Wikipedia article is kept only as a secondary pointer; the claim rests on the primary source named here."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Kingdom of Morocco (Morocco) among the 55 Member States, with 'Date of joining the OAU or AU': 1963/31 January 2017."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Morocco' with 'Date of Admission: 12-11-1956'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1956-11-12
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Morocco'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Kingdom of MOROCCO' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Morocco' with 'Date of Admission: 12-11-1956'."
  - title: "Convention for the Protection of Individuals with Regard to Automatic Processing of Personal Data"
    url: "https://en.wikipedia.org/wiki/Convention_for_the_Protection_of_Individuals_with_Regard_to_Automatic_Processing_of_Personal_Data"
    publisher: "Wikipedia"
  - title: "Facilitating transborder data flows: Convention 108 and its modernised version (confirmed genuinely unreadable — image-based PDF)"
    url: "https://www.wto.org/english/res_e/reser_e/2_ssophie_trade_dialogues_wto.pdf"
    publisher: "World Trade Organization"
  - title: "Relations internationales"
    url: "https://www.cndp.ma/relations-internationales/"
    publisher: "Commission Nationale de contrôle de la protection des Données à caractère Personnel (CNDP), Morocco"
    accessed: "2026-08-28"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Morocco', M49 code 504, ISO-alpha2 MA (the table carries ISO 3166-1 codes)."
---

# Morocco

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Promoted to `primary-source` 2026-08-28.** Wikipedia's own article was
> read directly and confirms Morocco's accession by name in its own
> words. Morocco's own data protection authority's site was found and
> read directly this pass, confirming Morocco's accession request was
> accepted by the Council of Europe (a precise date — 28 May 2019 deposit,
> 1 September 2019 in force — surfaced via WebSearch but is not adopted
> here since no directly-read source states it). That is 2 of 3 cited
> sources read directly —
> ISO's OBP remains genuinely bot-walled (403) and the WTO PDF remains
> genuinely unreadable (an image-based scan) — a real majority.

## Description

Morocco (ISO 3166-1 alpha-2: **`MA`**) is a **base country anchor**, and
one of the Atlas's first entities outside Europe and the UN system. It is
here because it is a party to [[INTL-CONVENTION-108]].

## Why this country is in a European data atlas

Convention 108 is the only binding international treaty on data protection
and it is open to accession by any state. Eight non-European states have
acceded, and modelling the treaty without them would have modelled it as
the regional instrument it is not.

Morocco is one of five African parties to Convention 108. It is not a Council of Europe member and has no prospect of EU membership, which makes it a clean example of the treaty doing the work it was opened to non-European accession to do.

## What this anchor does not yet carry

Nothing beyond treaty membership. Since 2026-11-30 it carries the data protection authority ([[MA-CNDP]]). There is
no legislation, no portal and no statistics office attached to
this entity. The Atlas's scope is European data governance; these eight
anchors are the reach of one treaty, not the start of a global country
layer.

## Sources

Listed in frontmatter, 2 of 4 read directly — Wikipedia (prior pass) and
Morocco's own CNDP site (this pass, 2026-08-28). ISO's OBP is genuinely
bot-walled (403) and the WTO PDF is genuinely unreadable (image-based
scan).

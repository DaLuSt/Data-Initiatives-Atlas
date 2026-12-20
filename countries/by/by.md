---
id: BY
type: country
name: Belarus
alternative_names:
  - Republic of Belarus
  - Беларусь
  - Рэспубліка Беларусь
description: >
  Country anchor entity for Belarus. It is a base anchor: it carries the
  country's position in the European legal and institutional frameworks so
  that entities scoped to it have somewhere to attach, and since 2026-11-30 its data
  protection authority is modelled.

level: national
country: BY
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-08-27"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - BY-NCPDP
  - BY-LAW-99-Z-2021
  - INTL-COE
  - UN
relationships:
  - type: related-to
    target: INTL-COE
    source: fact
    evidence: "Belarus's own Ministry of Foreign Affairs page on the Council of Europe (mfa.gov.by), read directly 2026-11-22: 'On September 16, 1992 the Parliamentary Assembly of the Council of Europe (PACE) granted the Special Guest status to the Supreme Soviet of the Republic of Belarus. On March 12, 1993 Belarus applied for membership in the Council of Europe. However, in January 1997, the PACE Bureau decided to suspend the Special Guest status for the Belarusian Parliament. The consideration of the application of the Republic of Belarus to join the Council of Europe was also suspended.' The page predates 2022 (it still counts 47 member states). The Council of Europe's own poster 'Map of the Council of Europe 46 member states' (edoc.coe.int, read directly 2026-11-22) does not list Belarus among the 46; Belarus appears on it only as a geographic label. Anchor edge recording non-membership and a suspended relationship, not membership."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-EAEU
    source: fact
    evidence: "eaeunion.org's home page, read directly (2026-10-14): 'The Member-States of the Eurasian Economic Union are the Republic of Armenia, the Republic of Belarus, the Republic of Kazakhstan, the Kyrgyz Republic and the Russian Federation.' Belarus is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SCO
    source: fact
    evidence: "The SCO's 'About' page (read directly 2026-12-03): 'Today, the SCO comprises: — 10 member states – the Republic of Belarus, the Republic of India, the Islamic Republic of Iran, the Republic of Kazakhstan, the People’s Republic of China, the Kyrgyz Republic, the Islamic Republic of Pakistan, the Russian Federation, the Republic of Tajikistan, and the Republic of Uzbekistan'. Belarus (joined 2024) is a member state."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Belarus' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Belarus' with 'Date of Admission: 24-10-1945'."
  - title: "Council of Europe — Multilateral cooperation"
    url: "https://mfa.gov.by/en/mulateral/organization/list/bceb2bae0fb895c5.html"
    publisher: "Ministry of Foreign Affairs of the Republic of Belarus"
    accessed: "2026-11-22"
  - title: "EU, EEA, EFTA and Schengen Area countries"
    url: "https://www.government.nl/themes/international-cooperation/european-union/eu-eea-efta-and-schengen-area-countries"
    publisher: "Government of the Netherlands"
  - title: "Council of Europe"
    url: "https://en.wikipedia.org/wiki/Council_of_Europe"
    publisher: "Wikipedia"
    accessed: "2026-08-27"
  - title: "Member states of the Council of Europe"
    url: "https://en.wikipedia.org/wiki/Member_states_of_the_Council_of_Europe"
    publisher: "Wikipedia"
    accessed: "2026-08-27"
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-12-20"
    note: "Read directly 2026-12-20: 'Belarus', M49 code 112, ISO-alpha2 BY (the table carries ISO 3166-1 codes)."
---

# Belarus

> **Sources replaced 2026-12-20** (owner's decision, roadmap #1096): the blocked ISO's Online Browsing Platform (iso.org) by the UN Statistics Division's M49 table, which carries the ISO 3166-1 codes. The replacements are official sources of international bodies, and they can be read from here. Not re-dated: another cited source still could not be read, or a quoted passage was not found (`discovery/unresolved.md` row 299).

> **Verified 2026-08-27.** ISO's OBP is confirmed genuinely bot-walled
> (403). Two Wikipedia articles were read directly, adding a detail this
> entity did not previously carry: Belarus applied for full Council of
> Europe membership on 12 March 1993 and was never admitted — a genuine
> majority (3 of 4 cited pages, alongside government.nl).

## Description

Belarus (ISO 3166-1 alpha-2: **`BY`**) is a **base country anchor**,
created so that entities scoped to it have somewhere to attach. No Belarus
entity is modelled yet.

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Not a member, not a candidate |
| Euro area | No |
| Schengen area | No |
| Council of Europe | **Not a member** — applied 12 March 1993, never admitted |

Confirmed by reading Wikipedia's "Member states of the Council of
Europe" article directly (2026-08-27): Belarus applied for full
membership on 12 March 1993 and does not appear in the article's own
current 46-member table — a date this entity did not previously carry.

## Never a member

Belarus is the only European state that has **never** been a member
of [[INTL-COE]], despite applying for full membership on 12 March 1993.
It held special guest status with the Parliamentary Assembly from 1992;
that status was **suspended in 1997** and has not been restored, and the
Council suspended all relations following the 2022 invasion of [[UA]]
launched in part from Belarusian territory.

Belarus is a UN member state. Its anchor edge is `related-to`
[[INTL-COE]] rather than `part-of`, and the distinction from [[RU]] — which
was a member and was expelled — is deliberate: a membership that never
existed and a membership that ended are different facts.

## What this anchor does not yet carry

Nothing beyond membership. Since 2026-11-30 it carries the data protection authority ([[BY-NCPDP]]). There is
no open data portal, no statistics office, no interoperability framework
and no legislation attached to this entity. Each of those exists in
reality; none has been researched.

## Sources

Listed in frontmatter, three of four read directly this pass — both
Wikipedia articles and government.nl. ISO's OBP is genuinely bot-walled
(403).

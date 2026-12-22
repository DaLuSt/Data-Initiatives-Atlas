---
id: RU
type: country
name: Russia
alternative_names:
  - Russian Federation
  - Россия
  - Российская Федерация
description: >
  Country anchor entity for Russia. It is a base anchor: it carries the
  country's position in the European legal and institutional frameworks so
  that entities scoped to it have somewhere to attach, and no national
  entities are modelled yet.

level: national
country: RU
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
  - INTL-COE
  - UN
relationships:
  - type: member-of
    target: INTL-COE
    source: fact
    evidence: "The EU Delegation to the Council of Europe's own news item (eeas.europa.eu, 17 March 2022), read directly 2026-11-22: 'On 16 March, the Committee of Ministers of the Council of Europe, after consultation with the Parliamentary Assembly, decided by consensus that the Russian Federation ceases to be a member immediately', 'adopted by consensus the resolution to cease Russian membership as of 16 March', and 'Russia joined the Council of Europe on 28 February 1996.' coe.int itself, where the Committee of Ministers' resolution is published, is blocked to this environment (403). The edge carries a closed validity interval: a membership that ended is a different fact from one that never existed."
    confidence: high
    valid_from: 1996-02-28
    valid_until: 2022-03-16
  - type: member-of
    target: INTL-BSEC
    source: fact
    evidence: "bsec-organization.org's Member States page, read directly (2026-10-19), lists the Republics of Albania, Armenia, Azerbaijan, Bulgaria, Moldova, North Macedonia, Serbia and Türkiye, Georgia, the Hellenic Republic, Romania, the Russian Federation and Ukraine (13 in all). Russia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-EAEU
    source: fact
    evidence: "eaeunion.org's home page, read directly (2026-10-14): 'The Member-States of the Eurasian Economic Union are the Republic of Armenia, the Republic of Belarus, the Republic of Kazakhstan, the Kyrgyz Republic and the Russian Federation.' Russia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SCO
    source: fact
    evidence: "The SCO's 'About' page (read directly 2026-10-23): on 15 June 2001 'the heads of the above six countries adopted a historical decision to establish the Shanghai Cooperation Organisation' (Kazakhstan, China, the Kyrgyz Republic, Russia, Tajikistan and, since 2000, Uzbekistan). Russia is one of the six founders; the page says there are now ten member states without naming them in the passage read."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Russian Federation' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Russia with '14-15 Nov 1998' (the dates of the ministerial meeting, so not in valid_from)."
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
    note: "Read directly: lists 'Russian Federation' with 'Date of Admission: 24-10-1945'."
  - title: "Committee of Ministers decides Russia ceases to be a member of the Council of Europe"
    url: "https://www.eeas.europa.eu/delegations/council-europe/committee-ministers-decides-russia-ceases-be-member-council-europe_en"
    publisher: "European External Action Service (EU Delegation to the Council of Europe)"
    accessed: "2026-11-22"
  - title: "RU — Russia (ISO 3166-1 country code)"
    url: "https://www.iso.org/obp/ui/#iso:code:3166:RU"
    publisher: "International Organization for Standardization (ISO)"
  - title: "The Council of Europe's 46 member states (confirmed genuinely bot-walled, 403)"
    url: "https://www.coe.int/en/web/portal/46-members-states"
    publisher: "Council of Europe"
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
---

# Russia

> **Verified 2026-08-27.** `coe.int` and ISO's OBP are both confirmed
> genuinely bot-walled (403). Two Wikipedia articles were read directly
> instead: the dedicated accession-date table confirms Russia's 28
> February 1996 entry exactly, and the general article confirms the 2022
> expulsion followed the invasion of Ukraine — a genuine majority (3 of 5
> cited pages). The exact 16 March 2022 expulsion date rests on the two
> sources named in the evidence, not independently re-confirmed to the
> day this pass.

## Description

Russia (ISO 3166-1 alpha-2: **`RU`**) is a **base country anchor**,
created so that entities scoped to it have somewhere to attach. It carries
the federal law on personal data ([[RU-FZ-152-2006]]), read on 2026-12-22.

## Position in the European frameworks

| Framework | Status |
|---|---|
| European Union | Not a member, not a candidate |
| Euro area | No |
| Schengen area | No |
| Council of Europe | Member **28 February 1996 – 16 March 2022** (expelled) |

Confirmed by reading Wikipedia's "Member states of the Council of
Europe" article directly (2026-08-27): its own accession table gives
the exact entry date, matching this entity's existing figure. The exact
expulsion date rests on the sources named in the frontmatter evidence,
not independently re-confirmed to the day this pass.

## The first expulsion in the Council of Europe's history

Russia's membership of [[INTL-COE]] was **terminated on 16 March
2022** under Article 8 of the Statute, with immediate effect, after 26 years
— the first expulsion the organisation has ever carried out. Russia ceased to
be a party to the European Convention on Human Rights on 16 September 2022.

This anchor's `part-of` edge to [[INTL-COE]] carries **`valid_from:
1996-02-28` and `valid_until: 2022-03-16`**. It is the Atlas's first use of a
closed validity interval on a membership edge, and it exists so that the
graph records a membership that ended rather than a membership that never
was. [[BY]] is the contrasting case.

Russia is a UN member state and a permanent member of the Security Council.
The UN M49 geoscheme places it in Eastern Europe.

## What this anchor does not yet carry

Beyond the membership above, only the data protection law is recorded. There is no national data protection authority,
no open data portal, no statistics office and no interoperability framework
attached to this entity. Each of those exists in
reality; none has been researched.

## Sources

Listed in frontmatter, three of five read directly this pass — both
Wikipedia articles and government.nl. `coe.int` and ISO's OBP are both
genuinely bot-walled (403).

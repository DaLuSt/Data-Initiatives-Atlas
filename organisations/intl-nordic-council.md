---
id: INTL-NORDIC-COUNCIL
type: organisation
name: "Nordic Council"
alternative_names:
  - "Nordisk Råd"
description: >
  The parliamentary body of Nordic co-operation, seated at Nordens Hus in Copenhagen alongside the Nordic Council of
  Ministers. It works with international, regional and national parliamentary organisations and addresses
  recommendations to the Nordic Council of Ministers and the Nordic governments. On data and digital matters it is in
  the Atlas for its cybersecurity work: a 2013 recommendation that the governments cooperate against cyber threats, and
  its 2023 International Strategy's call to develop a Nordic cybersecurity strategy.

level: regional
country: null
region: null

status: active
organisation_role: advisory
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-CYBERSECURITY
organisations: []
related_entities:
  - INTL-NORDIC-COUNCIL-OF-MINISTERS
  - INTL-NORDIC-COUNCIL-INTL-STRATEGY-2023
relationships:
  - type: related-to
    target: INTL-NORDIC-COUNCIL-OF-MINISTERS
    source: fact
    evidence: "International Strategy of the Nordic Council (PolitikNord 2023:718, March 2023, read directly 2026-12-04): 'The Nordic Council works closely with a number of international, regional, and national parliamentary organisations. The strategy also includes objectives and recommendations for the Nordic Council of Ministers and the Nordic governments.' Both bodies give the address Nordens Hus, Ved Stranden 18, Copenhagen."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "International Strategy of the Nordic Council (PolitikNord 2023:718)"
    url: "https://pub.norden.org/politiknord2023-718/politiknord2023-713.pdf"
    publisher: "Nordic Council"
    accessed: "2026-12-04"
    note: "Read in full (the PDF; pub.norden.org's landing pages answer 403 but the file loads). '© Nordic Council 2023', 'Published: March 2023'."
  - title: "Facing cyber threats together in the Nordic region (3 February 2013)"
    url: "https://www.norden.ee/en/news/7785-facing-cyber-threats-together-in-the-nordic-region"
    publisher: "Nordic Council of Ministers' Office in Estonia"
    accessed: "2026-12-04"
    note: "Read directly: 'The Nordic Council has submitted a recommendation to the Nordic governments that they work more closely together to combat cyber threats and digital attacks.'"
---

# Nordic Council

> **Created 2026-12-04** (discovery/unresolved.md row #230, reversed by the owner's decision of that day to add it).
> `norden.org`, its own site, answers 403 to the agent, so it is known from its own International Strategy (a PDF on
> `pub.norden.org`) and a news item of the Nordic Council of Ministers' Office in Estonia. Its founding date and the
> Helsinki Treaty's provisions on it were **not read**, so no `start_date` is recorded; its membership edges rest on
> the strategy and the owner's decision (below).

## What is sourced

- **What it is:** a parliamentary forum. Its strategy commits it to "Serve as a living forum for parliamentary debate on
  Nordic foreign and security policy and societal security/total defence" and to "Strengthen the parliamentary
  dimension in the Nordic defence collaboration".
- **How it acts:** through objectives and recommendations "for the Nordic Council of Ministers and the Nordic
  governments" (International Strategy, 2023).
- **Cybersecurity:** in February 2013 it "submitted a recommendation to the Nordic governments that they work more
  closely together to combat cyber threats and digital attacks ... compare experiences, share skills, co-ordinate and
  eventually set up joint structures" (NCM Office in Estonia). Its 2023 International Strategy
  ([[INTL-NORDIC-COUNCIL-INTL-STRATEGY-2023]]) names "cyberattacks" among growing threats to "digitalised, open, and
  democratic societies" and recommends: "Work to develop a Nordic strategy on cybersecurity."

## Not modelled

- **Membership (owner's decision, 2026-12-04):** Denmark, Finland, Iceland, Norway and Sweden carry `member-of` this
  body at medium confidence, from the strategy's list of the countries "involving" Nordic co-operation. That list is
  not a membership clause, and the Helsinki Treaty was not read. The Faroe Islands, Greenland and Åland, also named,
  have no anchors (`countries/README.md`), so they have no edge.
- The 2013 recommendation has no entity of its own: only the news item was read, not its text or number.

## Relationships

- `related-to` [[INTL-NORDIC-COUNCIL-OF-MINISTERS]] (its strategy addresses recommendations to it).
- [[DK]], [[FI]], [[IS]], [[NO]] and [[SE]] are `member-of` this body (medium).
- [[INTL-NORDIC-COUNCIL-INTL-STRATEGY-2023]] is `owned-by` this body.

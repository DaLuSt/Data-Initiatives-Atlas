---
id: IL-PROTECTION-OF-PRIVACY-LAW-1981
type: act
name: "חוק הגנת הפרטיות, התשמ\"א-1981"
name_en: "Protection of Privacy Law, 5741-1981"
alternative_names:
  - "Protection of Privacy Law, 5741-1981"
description: >
  Israel's Protection of Privacy Law, 5741-1981, published on 11 March 1981 and in force according to the Knesset's
  law database, which records the original law and thirteen amending laws, the latest published on 14 August 2024. Only
  the database record was read; the text of the Law was not.

level: national
country: IL
region: null

status: active
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-01"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - IL
  - EU-IL-ADEQUACY
relationships:
  - type: applies-in
    target: IL
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Knesset's parliamentary database (OData service knesset.gov.il/Odata/ParliamentInfo.svc, entity KNS_IsraelLaw, IsraelLawID 2000234, read directly 2026-12-01): Name 'חוק הגנת הפרטיות, התשמ\"א-1981', PublicationDate 1981-03-11, LatestPublicationDate 2024-08-14, LawValidityDesc 'תקף' (in force), IsBasicLaw false."
    confidence: high
    valid_from: null
    valid_until: null
sources:
  - title: "Knesset parliamentary database — KNS_IsraelLaw record 2000234"
    url: "https://knesset.gov.il/Odata/ParliamentInfo.svc/KNS_IsraelLaw(2000234)?$format=json"
    publisher: "הכנסת (The Knesset)"
    accessed: "2026-12-01"
    note: "Read directly: the law's name, publication date (1981-03-11), latest publication date (2024-08-14) and validity ('תקף'). ValidityStartDate is empty in the record."
  - title: "Knesset parliamentary database — KNS_LawBinding for IsraelLawID 2000234"
    url: "https://knesset.gov.il/Odata/ParliamentInfo.svc/KNS_LawBinding?$filter=IsraelLawID%20eq%202000234&$format=json"
    publisher: "הכנסת (The Knesset)"
    accessed: "2026-12-01"
    note: "Read directly: fourteen bindings, one 'מקורי' (original, page 128 of its publication) and thirteen 'מתקן' (amending)."
---

# Protection of Privacy Law, 5741-1981 (Israel)

> **Start date emptied 2026-12-23.** `start_date` held 11 March 1981, the date of publication; no source read gives the day the law took effect. An unknown entry
> into force is left empty (`metadata/metadata-schema.md`, `start_date`; roadmap #775).

> **Created 2026-12-01** (roadmap #483, first sourced entities for Israel). From the Knesset's own parliamentary
> database, read directly through its public OData service. The Knesset's web pages sit behind a bot check and gov.il,
> including the Privacy Protection Authority's pages, answered with a Cloudflare block, so the text of the Law was not
> read.

## What the record says

- **Name:** "חוק הגנת הפרטיות, התשמ\"א-1981" (Protection of Privacy Law, 5741-1981); not a Basic Law.
- **Publication:** 11 March 1981; the latest publication of an amendment is dated 14 August 2024.
- **Status:** "תקף" (in force).
- **History:** the record binds one original law and thirteen amending laws to it.
- **Date:** the record gives no separate validity start date, so `start_date` held the publication date (roadmap #775;
  discovery/unresolved.md row #291).

## Which body (roadmap #770)

Not read. The European Commission's adequacy decision for Israel ([[EU-IL-ADEQUACY]]) names the Israeli Law, Information
and Technology Authority (ILITA) as the supervisory authority in 2011; its present name and its tie to this Law were not
read, so no body is linked.

## Relationships

Applies in [[IL]]. Related: [[EU-IL-ADEQUACY]], the Commission finding that assesses Israel's protection of personal
data (no edge is asserted: the finding assesses the law, it is not governed by it).

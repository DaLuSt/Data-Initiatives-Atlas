---
id: AF-ATRA
type: organisation
name: "Afghanistan Telecom Regulatory Authority"
alternative_names:
  - "ATRA"
  - "د افغانستان د مخابراتي خدمتونو د تنظیم اداره"
description: >
  Afghanistan's telecommunications regulator, named on its own website, which lists the licensed mobile operators and
  appears under the Ministry of Communications and Information Technology. Only the site's rendered home page was read;
  its legal basis, place in government and date were not.

level: national
country: AF
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-01"
previous_version: null
successor: null

domains:
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations: []
related_entities:
  - AF
relationships:
  - type: part-of
    target: AF
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The authority's own site (https://www.atra.gov.af/, read directly 2026-12-01; it needs JavaScript and was rendered with a headless browser) is titled 'Afghanistan Telecom Regulatory Authority (ATRA)'; its Pashto header reads 'د مخابراتو او معلوماتي ټکنالوژۍ وزارت — د افغانستان د مخابراتي خدمتونو د تنظیم اداره' and it lists the operators AWCC, Roshan, ATOMA, Salam and Etisalat. Medium: the home page names the authority, not its legal basis."
    confidence: medium
    valid_from: null
    valid_until: null
sources:
  - title: "Afghanistan Telecom Regulatory Authority (ATRA)"
    url: "https://www.atra.gov.af/"
    publisher: "Afghanistan Telecom Regulatory Authority"
    accessed: "2026-12-01"
    note: "Read directly (rendered with a headless browser): the page title, the Pashto header naming the Ministry of Communications and Information Technology and the authority, the menu (about ATRA, licences, consumer rights, laws) and the list of operators. The site's data API (web.api.atra.gov.af) returned HTTP 500, so the 'about' and 'laws' pages were not read."
  - title: "مجموعه قوانین افغانستان — Ministry of Justice laws database"
    url: "http://laws.moj.gov.af/ShowLawPersian.aspx"
    publisher: "د عدلیې وزارت (Ministry of Justice of Afghanistan)"
    accessed: "2026-12-01"
    note: "Read directly (searched for 'مخابرات' with a headless browser): it lists 'قانون تنظیم خدمات مخابراتی' (Telecommunications Services Regulation Law), enforced by decree No. 117 of 1384/9/27 and published in Official Gazette No. 878 of 1384/12/04, with the status 'ملغی'. The law's text was not read."
---

# Afghanistan Telecom Regulatory Authority (ATRA)

> **Created 2026-12-01** (roadmap #482, first sourced entity for Afghanistan). From the authority's own site, rendered
> with a headless browser, and the Ministry of Justice's laws database, read directly. Its legal basis, place in
> government and date were not read.

## What was read

- **The site** is titled "Afghanistan Telecom Regulatory Authority (ATRA)". Its Pashto header names the Ministry of
  Communications and Information Technology ("د مخابراتو او معلوماتي ټکنالوژۍ وزارت") above the authority ("د افغانستان د
  مخابراتي خدمتونو د تنظیم اداره"); the menu has sections on ATRA, licences, consumer rights and laws, and the page lists
  five operators (AWCC, Roshan, ATOMA, Salam, Etisalat). The site's data service answered with errors, so none of
  those sections could be read.
- **The Ministry of Justice's laws database** lists the Telecommunications Services Regulation Law (قانون تنظیم خدمات
  مخابراتی), enforced by decree No. 117 of 1384/9/27 (18 December 2005) and published in Official Gazette No. 878 of
  1384/12/04 (23 February 2006). The database gives it, like every entry shown in the search, the status "ملغی"
  (annulled). Its text was not read, so neither the law nor a `governed-by` edge is recorded.

## Relationships

Part of [[AF]].

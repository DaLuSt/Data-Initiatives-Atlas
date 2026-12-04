---
id: INTL-USMCA
type: agreement
name: "Agreement between the United States of America, the United Mexican States, and Canada (USMCA)"
alternative_names:
  - "USMCA"
  - "CUSMA"
  - "T-MEC"
  - "United States-Mexico-Canada Agreement"
  - "Canada-United States-Mexico Agreement"
description: >
  The trade agreement of the United States, Mexico and Canada that replaced the North American Free Trade Agreement
  and entered into force on 1 July 2020. Among its 34 chapters, Chapter 19 on digital trade covers personal
  information protection, cross-border transfers of information, computing facilities, cybersecurity, source code and
  open government data. A Free Trade Commission oversees it, and a joint review is due on every sixth anniversary; the
  first was held on 1 July 2026, and unless its term is renewed it ends in 2036.

level: regional
country: null
region: null

status: active
confidence: high
coverage: low
verification: primary-source
start_date: 2020-07-01
end_date: 2036-07-01
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations:
  - INTL-USMCA-FTC
related_entities:
  - INTL-USMCA-FTC
  - INTL-USMCA-CH19
  - US
  - MX
  - CA
relationships:
  - type: applies-in
    target: US
    source: fact
    evidence: "USTR's agreement page, read directly (2026-10-23): 'The United States-Mexico-Canada Agreement (USMCA) entered into force on July 1, 2020'; the text is the 'Agreement between the United States of America, the United Mexican States, and Canada'. The United States is one of the three Parties."
    confidence: high
    valid_from: 2020-07-01
    valid_until: null
  - type: applies-in
    target: MX
    source: fact
    evidence: "USTR's agreement page, read directly (2026-10-23): 'The United States-Mexico-Canada Agreement (USMCA) entered into force on July 1, 2020'; the text is the 'Agreement between the United States of America, the United Mexican States, and Canada'. Mexico is one of the three Parties."
    confidence: high
    valid_from: 2020-07-01
    valid_until: null
  - type: applies-in
    target: CA
    source: fact
    evidence: "USTR's agreement page, read directly (2026-10-23): 'The United States-Mexico-Canada Agreement (USMCA) entered into force on July 1, 2020'; the text is the 'Agreement between the United States of America, the United Mexican States, and Canada'. Canada is one of the three Parties."
    confidence: high
    valid_from: 2020-07-01
    valid_until: null
  - type: related-to
    target: INTL-USMCA-FTC
    source: fact
    evidence: "Article 30.1 (read directly 2026-10-23): 'The Parties hereby establish a Free Trade Commission'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Ambassador Greer Issues Statement on the USMCA Joint Review (1 July 2026)"
    url: "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/july/ambassador-greer-issues-statement-usmca-joint-review"
    publisher: "Office of the United States Trade Representative"
    accessed: "2026-12-04"
  - title: "Statement by Minister LeBlanc following trilateral CUSMA joint review meeting (1 July 2026)"
    url: "https://www.canada.ca/en/global-affairs/news/2026/07/statement-by-minister-leblanc-following-trilateral-cusma-joint-review-meeting.html"
    publisher: "Global Affairs Canada"
    accessed: "2026-12-04"
    note: "Read through the fetch tool (canada.ca does not answer the agent's own requests); its sentences were quoted verbatim."
  - title: "Minister LeBlanc updates provincial and territorial ministers responsible for International Trade on CUSMA Joint Review (3 July 2026)"
    url: "https://www.canada.ca/en/global-affairs/news/2026/07/minister-leblanc-updates-provincial-and-territorial-ministers-responsible-for-international-trade-on-cusma-joint-review.html"
    publisher: "Global Affairs Canada"
    accessed: "2026-12-04"
  - title: "United States-Mexico-Canada Agreement"
    url: "https://ustr.gov/trade-agreements/free-trade-agreements/united-states-mexico-canada-agreement"
    publisher: "Office of the United States Trade Representative"
    accessed: "2026-10-23"
  - title: "Protocol replacing the North American Free Trade Agreement (USMCA Protocol)"
    url: "https://ustr.gov/sites/default/files/files/agreements/FTA/USMCA/Text/USMCA_Protocol.pdf"
    publisher: "Office of the United States Trade Representative"
    accessed: "2026-10-23"
  - title: "USMCA Chapter 34, Final Provisions"
    url: "https://ustr.gov/sites/default/files/files/agreements/FTA/USMCA/Text/34_Final_Provisions.pdf"
    publisher: "Office of the United States Trade Representative"
    accessed: "2026-10-23"
  - title: "USMCA Chapter 30, Administrative and Institutional Provisions"
    url: "https://ustr.gov/sites/default/files/files/agreements/FTA/USMCA/Text/30%20Administrative%20and%20Institutional%20Provisions.pdf"
    publisher: "Office of the United States Trade Representative"
    accessed: "2026-10-23"
  - title: "USTR Seeks Public Comment on the 2027 Joint Review of USMCA (2 October 2026)"
    url: "https://ustr.gov/about/policy-offices/press-office/press-releases/2026/october/ustr-seeks-public-comment-2027-joint-review-usmca"
    publisher: "Office of the United States Trade Representative"
    accessed: "2026-10-23"
---

# USMCA / CUSMA / T-MEC

> **Created 2026-10-23** (roadmap #544, Northern America's regional instruments). Sourced from the United States Trade Representative's own pages and the agreement's text on them (the Protocol, Chapters 19, 30 and 34), read directly. The other chapters were not read.

## Description

USTR: the agreement "entered into force on July 1, 2020" and "substituted the North America Free Trade Agreement". The Protocol of Amendment says it enters into force "on the first day of the third month following the last notification" and, on entry into force, terminates the North American Agreement on Labor Cooperation. NAFTA has no entity in the Atlas, so there is no `supersedes` edge. Article 34.6 lets a Party withdraw six months after written notice; Article 34.7 terminates the agreement 16 years after entry into force unless each Party confirms a new 16-year term, with a joint review by the Free Trade Commission on the sixth anniversary (and annually afterwards if a Party does not confirm).

## What it carries in the Atlas

[[INTL-USMCA-CH19]] (digital trade), the only chapter modelled. [[INTL-USMCA-FTC]] is the body that supervises it.

## The 2026 joint review and the term (read 2026-12-04)

Canada's statements, read through a fetch tool on 2026-12-04 (`canada.ca`, Global Affairs Canada): Minister LeBlanc's
statement of 1 July 2026 "following trilateral CUSMA joint review meeting", held "as prescribed in Section 34.7 of the
agreement", says "I reaffirmed Canada's unwavering support for the CUSMA and its renewal" and that the agreement "remains
fully in force until 2036 and can be renewed at any time for another 16-year period"; his readout of 3 July 2026 repeats
that it "remains fully in force until 2036". Neither page states the United States' or Mexico's position on renewal, and
neither mentions annual reviews.

So `end_date` is **2036-07-01**: Article 34.7 ends the agreement 16 years after its entry into force (1 July 2020)
unless each Party confirms a new term, and the review did not renew it: the United States "did not agree to renew" (USTR) and Canada says it "remains fully
in force until 2036". Under the rule decided on
2026-12-04 (`metadata/metadata-schema.md`, `status`), an instrument in force with a known future lapse stays `active`
and carries the lapse in `end_date`; if the Parties renew, `end_date` moves.

**The United States' statement** (USTR, "Ambassador Greer Issues Statement on the USMCA Joint Review", 1 July 2026,
read directly on `ustr.gov`): "The United States did not agree to renew the USMCA in its current form. As a result,
the USMCA is not renewed. ... However, the Agreement remains in force pending resolution of these issues or until the
Agreement's termination." Under Article 34.7, when a Party does not confirm a new term the Commission holds a joint
review every year; USTR's notice of 2 October 2026 accordingly consults "in advance of the 2027 joint review of the
Agreement".

**Still open:** Mexico's own statement on the review (`gob.mx` was not read; Mexican press reports and a business
chamber's note are not recorded) and the bilateral rounds that followed (a third US-Mexico round the week of 20 July
2026, per USTR).

## Relationships

`applies-in` the three Parties (all have a country anchor); `related-to` [[INTL-USMCA-FTC]].

## Sources

Listed in frontmatter, read directly.

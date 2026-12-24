---
id: CN-PIPL-2021
type: act
name: "Personal Information Protection Law of the People's Republic of China"
alternative_names:
  - "中华人民共和国个人信息保护法"
  - "PIPL"
description: >
  China's Personal Information Protection Law, adopted by the Standing Committee of the National People's Congress on 20 August
  2021 and in effect from 1 November 2021. A Xinhua report on the NPC's English site says it clarifies rules on the processing and
  cross-border provision of personal information, prohibits excessive collection and big-data price discrimination, and requires
  large platforms to set up an independent supervisory body. The state cyberspace department coordinates its application.

level: national
country: CN
region: null

status: active
confidence: medium
coverage: medium
verification: primary-source
start_date: 2021-11-01
end_date: null
last_verified: "2026-12-24"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - CN
  - CN-DSL-2021
relationships:
  - type: applies-in
    target: CN
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Xinhua report on the NPC's English site (read 2026-10-16): 'China's top legislature on Friday voted to adopt a new law on personal information protection, which will take effect on Nov. 1' (dated Aug. 20, 2021)."
    confidence: high
    valid_from: 2021-11-01
    valid_until: null
  - type: related-to
    target: CN-DSL-2021
    source: fact
    evidence: "Both are laws of the 13th National People's Congress Standing Committee adopted in 2021 on data; the PIPL report and the Data Security Law were read on the NPC's English site (2026-10-16). Their relationship is a pairing, not a legal dependency read in either text."
    confidence: low
    valid_from: 2021-11-01
    valid_until: null

sources:
  - title: "中华人民共和国个人信息保护法 (Personal Information Protection Law of the People's Republic of China)"
    url: "https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm"
    publisher: "Cyberspace Administration of China (cac.gov.cn), reproducing the text from npc.gov.cn"
    accessed: "2026-12-24"
    note: "The law's full Chinese text, read directly: Article 60 on the departments responsible, Article 74 ('本法自2021年11月1日起施行')."
  - title: "China adopts new law to protect personal information (Xinhua, 20 August 2021)"
    url: "http://www.npc.gov.cn/englishnpc/c2759/c23934/202108/t20210823_385168.html"
    publisher: "National People's Congress of the PRC (English website), reproducing Xinhua"
    accessed: "2026-10-16"
---

# Personal Information Protection Law (China)

> **Created 2026-10-16** (roadmap #482, China). Known from one Xinhua report on the NPC's English site; the law's text was not read. `start_date` is the effective date the report gives (1 November 2021); the adoption date is 20 August 2021. **2026-11-28:** the law's Chinese text was read on cac.gov.cn; Article 74 confirms 1 November 2021.

## What the report says

- Adopted at the closing meeting of a regular session of the Standing Committee, on Friday 20 August 2021; takes effect 1 November.
- It "clarifies rules on the processing and cross-border providing of personal information". Reported provisions: a ban on excessive collection and on big-data-enabled price discrimination against existing customers; large internet platforms must set up an independent body, mainly outsiders, to supervise how personal information is handled; automated decision-making must offer options not based on personal characteristics or a way to refuse; signs are required where image-capture and identification equipment is installed in public places, and the images may be used only to safeguard public security; and personal information of minors under 14 is sensitive and needs special processing rules.

## What the law provides (read 2026-12-24)

Read in the Chinese text on cac.gov.cn (roadmap #1095): the provisions cited here, not every one. Translations are the Atlas's own.

- **Grounds (Article 13):** consent, a contract or lawful human resources management, legal duties, emergencies, news reporting in the public interest, and others.
- **Sending data abroad (Article 38):** needs a security assessment by the cyberspace department, a certification, or its standard contract, or must meet another condition set by law or the department.
- **Breaches (Article 57):** immediate remedial measures, and notice to the authorities and the individuals.
- **Penalties (Article 66):** in serious cases a fine of up to 50 million yuan or 5% of the previous year's turnover.

## Which body (roadmap #770), read 2026-11-28

The law's own text (Chinese, on cac.gov.cn) gives the coordinating role to "国家网信部门" (the national cyberspace department), Article 60: "国家网信部门负责统筹协调个人信息保护工作和相关监督管理工作。国务院有关部门依照本法和有关法律、行政法规的规定，在各自职责范围内负责个人信息保护和监督管理工作。"
Article 62 lists what that department coordinates (specific rules and standards, among others). The law does not
name the department further. **2026-12-22:** the Cyberspace Administration of China ([[CN-CAC]]) issued the standard-contract
measures of 2023 under this law, so it is linked with medium confidence. Article 74 confirms the date:
"本法自2021年11月1日起施行".

## Relationships

Applies in [[CN]]; `related-to` [[CN-DSL-2021]] (low confidence).

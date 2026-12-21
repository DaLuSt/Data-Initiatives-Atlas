---
id: JP-MEDICAL-INFO-ACT-2017
type: act
name: "医療分野の研究開発に資するための匿名加工医療情報及び仮名加工医療情報に関する法律（平成二十九年法律第二十八号）"
name_en: "Act on Anonymously and Pseudonymously Processed Medical Information to Contribute to Medical Research and Development (Japan)"
alternative_names:
  - "Act on Anonymously and Pseudonymously Processed Medical Information to Contribute to Medical Research and Development (Japan)"
  - "Next-Generation Medical Infrastructure Act (Japan)"
  - "Act No. 28 of 2017 (Japan)"
description: >
  Japan's act on anonymously and pseudonymously processed medical information for medical research and development
  (Act No. 28 of 2017, promulgated 12 May 2017). It sets the State's duties and a basic policy, provides for the
  certification of businesses that produce anonymously or pseudonymously processed medical information, and
  regulates the handling of medical information and its processed forms, to promote advanced health and medical
  research and the creation of new industries. Its definitions build on the Act on the Protection of Personal
  Information.

level: national
country: "JP"
region: null

status: active
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-21"
previous_version: null
successor: null

domains:
  - DOMAIN-HEALTH
related_entities:
  - JP-APPI
relationships:
  - type: applies-in
    target: "JP"
    source: fact
    evidence: "Read 2026-12-21 through the e-Gov Laws API v2 (law ID 429AC0000000028): promulgation date 2017-05-12, current revision status 'CurrentEnforced'; supplementary provisions, Article 1, 'この法律は、公布の日から起算して一年を超えない範囲内において政令で定める日から施行する。' A Japanese act. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: references
    target: JP-APPI
    source: fact
    evidence: "Act No. 28 of 2017, Article 2, read 2026-12-21: personal identification codes are those '個人情報の保護に関する法律（平成十五年法律第五十七号）第二条第二項に規定する個人識別符号'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "医療分野の研究開発に資するための匿名加工医療情報及び仮名加工医療情報に関する法律 — e-Gov 法令検索"
    url: "https://laws.e-gov.go.jp/law/429AC0000000028"
    publisher: "Digital Agency, Japan (e-Gov Laws)"
    accessed: "2026-12-21"
  - title: "Act No. 28 of 2017 — e-Gov Laws API v2 full text"
    url: "https://laws.e-gov.go.jp/api/2/law_data/429AC0000000028"
    publisher: "Digital Agency, Japan (e-Gov Laws)"
    accessed: "2026-12-21"
---

# 匿名加工医療情報及び仮名加工医療情報に関する法律 (Japan)

> **Read 2026-12-21** through the e-Gov Laws API v2: the current text (revision in force from 1 October 2026), its
> table of contents, Articles 1 and 2 and supplementary provisions Article 1. The English renderings are the Atlas's
> own; the English name follows the current Japanese title, which since a later amendment also covers
> pseudonymously processed information.

## What the source says

- **Article 1 (purpose):** the act concerns '匿名加工医療情報作成事業を行う者及び仮名加工医療情報作成事業を行う者の認定' and the
  rules on handling medical information, to promote '健康・医療に関する先端的研究開発及び新産業創出'.
- **Structure:** Chapter 3 governs certified producers of anonymously processed medical information
  ('認定匿名加工医療情報作成事業者'), Chapter 4 certified producers and users of pseudonymously processed medical
  information.
- **Article 2:** personal identification codes are defined by reference to the Act on the Protection of Personal
  Information ([[JP-APPI]]).
- **Supplementary provisions, Article 1:** in force on a day set by Cabinet Order, within one year of promulgation
  (12 May 2017). That Cabinet Order was not read, so `start_date` is empty.

## Not read

- The Cabinet Order setting the date of enforcement, and the amending act that added pseudonymously processed
  information.

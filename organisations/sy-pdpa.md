---
id: SY-PDPA
type: organisation
name: "Personal Data Protection Authority (Syria)"
alternative_names:
  - "هيئة حماية البيانات الشخصية"
description: >
  Syria's Personal Data Protection Authority, established by Article 19 of Law No. 12 of 2024 as a public body of an
  administrative character with legal personality and financial and administrative independence, seated in Damascus and
  attached to the Minister of Communications. Its tasks include data-protection policy, rules and standards, codes of
  conduct, licences and permits, a register of data protection officers, and complaints. Known only from the Law;
  whether it has been constituted was not read.

level: national
country: SY
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: 2025-01-01
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - SY
  - SY-PERSONAL-DATA-PROTECTION-LAW-2024
relationships:
  - type: part-of
    target: SY
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. Law No. 12 of 2024, Article 19(a), read directly 2026-11-30: 'تحدث في الجمهورية العربية السورية هيئة عامة ذات طابع إداري تسمى \"هيئة حماية البيانات الشخصية\"، تتمتع بالشخصية الاعتبارية والاستقلال المالي والإداري، ويكون مقرها مدينة دمشق، وترتبط بالوزير' (a public body of an administrative character called the Personal Data Protection Authority is established in the Syrian Arab Republic, with legal personality and financial and administrative independence, seated in Damascus and attached to the Minister)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: SY-PERSONAL-DATA-PROTECTION-LAW-2024
    source: fact
    evidence: "Law No. 12 of 2024, Article 19(c): 'تتولى الهيئة حماية البيانات الشخصية وتنظيم معالجتها وإتاحتها' (the Authority is responsible for protecting personal data and regulating its processing and availability), followed by its tasks, among them setting decisions, controls and standards (3), a framework for codes of conduct (4), the bases for licences and permits (7), a register of data protection officers (8) and receiving complaints (10). The Law is in force from 1 January 2025 (Article 46)."
    confidence: high
    valid_from: 2025-01-01
    valid_until: null

sources:
  - title: "قانون حماية البيانات الشخصية رقم 12 لعام 2024 (full text)"
    url: "https://moct.gov.sy/api/file/download/73"
    publisher: "Ministry of Communications and Information Technology, Syrian Arab Republic"
    accessed: "2026-11-30"
    note: "Read directly: Articles 1, 19, 44 and 46."
---

# Personal Data Protection Authority (Syria)

> **Created 2026-11-30** (roadmap #482, Syria). Read directly in Arabic as the text the Ministry of Communications and
> Information Technology publishes on moct.gov.sy; only the articles cited were read. Translations are the Atlas's own.

## Description

Article 19 of the [[SY-PERSONAL-DATA-PROTECTION-LAW-2024]] establishes the Authority as a public body with legal
personality and financial and administrative independence, seated in Damascus and attached to the Minister; the
Minister may create branches in the governorates. Its tasks include data-protection policies and strategic plans, rules
and standards, codes of conduct, licences and permits, a register of data protection officers, accrediting advisers and
handling complaints. Its staff structure is to be issued by decree (Article 44). `start_date` is the Law's entry into
force; whether the Authority has been constituted was not read, and no site of its own was found.

## Relationships

Part of [[SY]]; `governed-by` [[SY-PERSONAL-DATA-PROTECTION-LAW-2024]].

---
id: SY-DIGITAL-SIGNATURE-LAW-2023
type: act
name: "Digital Signature Law (Law No. 7 of 2023), Syria"
alternative_names:
  - "قانون التوقيع الرقمي رقم 7 لعام 2023"
  - "Law No. 7 of 2023"
description: >
  Syria's Law No. 7 of 2023 on digital signatures, which establishes the National Authority for Information Technology
  Services in place of the National Agency for Network Services, regulates digital signature services and the
  multi-purpose electronic card, and repeals Law No. 4 of 2009 (Article 42). Dated Damascus, 27 April 2023; its final
  article orders publication in the Official Gazette and names no date of entry into force.

level: national
country: SY
region: null

status: active
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-DIGITAL-INFRASTRUCTURE
  - DOMAIN-CYBERSECURITY
organisations:
  - SY-NAITS
related_entities:
  - SY
  - SY-NAITS
relationships:
  - type: applies-in
    target: SY
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Law's Arabic text as the Ministry publishes it (moct.gov.sy, read directly 2026-11-30): 'القانون رقم (7) لعام 2023 المتضمن إحداث (الهيئة الوطنية لخدمات تقانة المعلومات) لتحل محل (الهيئة الوطنية لخدمات الشبكة) ... وتنظيم خدمات التوقيع الرقمي والبطاقة الالكترونية متعددة المهام'; Article 42: 'يُلغى القانون رقم (4) لعام 2009'; Article 43: 'يُنشر هذا القانون في الجريدة الرسمية'; dated 'دمشق في 7/10/1444 هجري الموافق لـ 27/4/2023'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "القانون رقم 7 لعام 2023 (التوقيع الرقمي) (full text)"
    url: "https://moct.gov.sy/api/file/download/68"
    publisher: "Ministry of Communications and Information Technology, Syrian Arab Republic"
    accessed: "2026-11-30"
    note: "Read directly (14 pages, Arabic, text layer): the introduction, Articles 41 to 43 and the date. Listed on the Ministry's laws page (moct.gov.sy, API /api/laws), read 2026-11-30."
---

# Digital Signature Law (Law No. 7 of 2023), Syria

> **Start date emptied 2026-12-23.** `start_date` held 27 April 2023, the date of the law; no source read gives the day the law took effect. An unknown entry
> into force is left empty (`metadata/metadata-schema.md`, `start_date`; roadmap #775).

> **Created 2026-11-30** (roadmap #482, Syria). Read directly in Arabic as the text the Ministry of Communications and
> Information Technology publishes on moct.gov.sy; only the articles cited were read. Translations are the Atlas's own.

## What the text says

- **Purpose (the Ministry's introduction):** establishes the National Authority for Information Technology Services to
  replace the National Agency for Network Services, "to keep pace with progress in internet and hosting services,
  support the national software industry, regulate digital signature services and the multi-purpose electronic card,
  and achieve information security".
- **Repeal (Article 42):** Law No. 4 of 2009 (on electronic signature and network services) is repealed, with any text
  that conflicts with this Law.
- **Entry into force (Article 43):** "This Law shall be published in the Official Gazette", with no date of entry into
  force, so `start_date` held the date of the Law (roadmap #775; discovery/unresolved.md row #291).

## Which body (roadmap #770)

[[SY-NAITS]], which Article 3 establishes, is `governed-by` this Law.

## Relationships

Applies in [[SY]]; [[SY-NAITS]] is `governed-by` it.

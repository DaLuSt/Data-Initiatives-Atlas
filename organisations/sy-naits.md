---
id: SY-NAITS
type: organisation
name: "National Authority for Information Technology Services (Syria)"
alternative_names:
  - "الهيئة الوطنية لخدمات تقانة المعلومات"
description: >
  Syria's National Authority for Information Technology Services, established by Article 3 of Law No. 7 of 2023 as a
  public body with legal personality and financial and administrative independence, seated in Damascus and attached to
  the Minister, in place of the National Agency for Network Services created under Law No. 4 of 2009. Under Article 4 it
  regulates digital signature services and runs the national digital signature authority, sets specifications for
  government electronic cards, regulates the .sy top-level domain, and handles information security, including the
  computer emergency response teams of its Information Security Centre.

level: national
country: SY
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: 2023-04-27
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-DIGITAL-INFRASTRUCTURE
  - DOMAIN-CYBERSECURITY
organisations: []
related_entities:
  - SY
  - SY-DIGITAL-SIGNATURE-LAW-2023
relationships:
  - type: part-of
    target: SY
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. Law No. 7 of 2023, Article 3(a), read directly 2026-11-30 on moct.gov.sy: 'تُحدث في الجمهورية العربية السورية هيئة عامة تُسمى \"الهيئة الوطنية لخدمات تقانة المعلومات\"، تتمتع بالشخصية الاعتبارية والاستقلال المالي والإداري، مقرها دمشق، وترتبط بالوزير' (a public body called the National Authority for Information Technology Services is established in the Syrian Arab Republic, with legal personality and financial and administrative independence, seated in Damascus and attached to the Minister)."
    confidence: high
    valid_from: 2023-04-27
    valid_until: null
  - type: governed-by
    target: SY-DIGITAL-SIGNATURE-LAW-2023
    source: fact
    evidence: "Law No. 7 of 2023, Article 3(b): the Authority 'تَحل ... محل الهيئة الوطنية لخدمات الشبكة المُحدثة بموجب أحكام القانون رقم (4) لعام 2009' (takes the place of the National Agency for Network Services established under Law No. 4 of 2009); Article 4: 'تتولى الهيئة المهام التشغيلية والتنظيمية الآتية' (the Authority carries out the following operational and regulatory tasks), on digital signatures (regulating providers, managing the national and government digital signature authority, licences), electronic cards, the Syrian top-level domain, and information security (including managing 'فريق الاستجابة للطوارئ المعلوماتية', the computer emergency response team)."
    confidence: high
    valid_from: 2023-04-27
    valid_until: null

sources:
  - title: "القانون رقم 7 لعام 2023 (التوقيع الرقمي) (full text)"
    url: "https://moct.gov.sy/api/file/download/68"
    publisher: "Ministry of Communications and Information Technology, Syrian Arab Republic"
    accessed: "2026-11-30"
    note: "Read directly (Arabic, text layer): Articles 3 and 4 and the date. The Authority's own hosts (nait.gov.sy) and the former Agency's (nans.gov.sy) did not connect on 2026-11-30."
---

# National Authority for Information Technology Services (Syria)

> **Created 2026-11-30** (roadmap #482, Syria; roadmap #770, which body). Known from the Law that establishes it, read
> directly in Arabic on the Ministry of Communications and Information Technology's site; translations are the Atlas's
> own. `start_date` is the date of the Law, which names no date of entry into force (discovery/unresolved.md row #291).

## Description

Law No. 7 of 2023 replaced the National Agency for Network Services (Law No. 4 of 2009) with this Authority, which
inherits its rights and obligations. Its tasks (Article 4) cover digital signature services and the national digital
signature authority, specifications for government electronic cards (not bank cards), the .sy domain and its
registrars, and information security: rules for security service providers, specifications for networks and websites,
and the emergency response teams of its Information Security Centre. The Minister may, on the board's approval, set up
specialised technical centres within it.

## Relationships

Part of [[SY]]; `governed-by` [[SY-DIGITAL-SIGNATURE-LAW-2023]].

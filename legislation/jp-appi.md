---
id: JP-APPI
type: act
name: "Act on the Protection of Personal Information"
name_en: "Act on the Protection of Personal Information (APPI)"
alternative_names:
  - "Act on the Protection of Personal Information (APPI)"
  - "APPI"
  - "個人情報の保護に関する法律"
  - "Act No. 57 of 2003"
description: >
  Japan's personal information protection statute (Act No. 57 of 2003), which the Personal Information Protection Commission
  supervises across the private sector, administrative agencies, incorporated administrative agencies and local governments. The
  Commission's site publishes a consolidated text as of 1 April 2023, when the amended Acts entered full force, and notes that only
  the Japanese text has legal effect.
  Promulgated on 30 May 2003 and in force that day, except Chapters 4 to 6 (the obligations of businesses), which took effect on a day set by Cabinet Order within two years (e-Gov law data, Supplementary Provisions Article 1).

level: national
country: JP
region: null

status: active
confidence: high
coverage: medium
verification: primary-source
start_date: 2003-05-30
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - JP-PPC
related_entities:
  - JP
  - JP-PPC
  - JP-APPI-TRIENNIAL-REVIEW-2026
relationships:
  - type: applies-in
    target: JP
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Commission's Roles page (read 2026-10-16): 'The PPC Japan is responsible for the APPI' across 'Private Sectors, Administrative Agencies, Incorporated Administrative Agencies, etc., Local Governments, etc.'"
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "個人情報の保護に関する法律 (平成十五年法律第五十七号) — e-Gov law data"
    url: "https://laws.e-gov.go.jp/api/1/lawdata/415AC0000000057"
    publisher: "e-Gov (Digital Agency, Japan)"
    accessed: "2026-12-22"
  - title: "Roles and Responsibilities — Personal Information Protection Commission"
    url: "https://www.ppc.go.jp/en/aboutus/roles/"
    publisher: "Personal Information Protection Commission (Japan)"
    accessed: "2026-10-16"
  - title: "Laws and Policies — Personal Information Protection Commission"
    url: "https://www.ppc.go.jp/en/legal/"
    publisher: "Personal Information Protection Commission (Japan)"
    accessed: "2026-10-16"
    note: "Lists the Act on the Protection of Personal Information (consolidated text as of April 1, 2023), its Cabinet Order and Commission Rules; the translations are for reference only and the Japanese texts alone have legal effect."
---

# Act on the Protection of Personal Information (Japan)

> **Created 2026-10-16** (roadmap #482, Japan). Known from the Commission's pages; the Act's text was not read then (it has been since; see the dated note below). **No `start_date` at creation**: the pages give the Act's number and year (No. 57 of 2003) and a series of amendments, not a date of entry into force, and the Act has been amended more than once (the Commission's outline names the 2020 Amendment; only the 2017 and 2023 effective dates appear on the pages read).

> **Dated 2026-11-22** (roadmap #775). The Act's own text from e-Gov's law-data API (law ID 415AC0000000057), read directly: Act No. 57 of Heisei 15 (2003), promulgated 30 May 2003. Supplementary Provisions Article 1 (施行期日): 'この法律は、公布の日から施行する。ただし、第四章から第六章まで及び附則第二条から第六条までの規定は、公布の日から起算して二年を超えない範囲内において政令で定める日から施行する。' (in force on the day of promulgation, except Chapters 4 to 6 and Supplementary Articles 2 to 6, which take effect on a day set by Cabinet Order within two years). `start_date` is 30 May 2003, the first date of the staged commencement; the Cabinet Order date for Chapters 4 to 6 was not read.

## What is sourced

- Act No. 57 of 2003; the Commission's legal page lists the consolidated text "as of April 1, 2023. All the amended Acts entered into full force", an earlier text "fully put into effect on May 30, 2017", a Cabinet Order, Enforcement Rules and supplementary rules.
- The Act has a triennial review provision (from the 2020 amendment), which led to [[JP-APPI-TRIENNIAL-REVIEW-2026]].
- Scope per the Commission's role page: the private sector, administrative agencies, incorporated administrative agencies and local governments.

## Further provisions, read 2026-12-22

From the current Japanese text on e-Gov; translations are the Atlas's own.

- **Purpose (Article 1):** to protect "個人の権利利益" (the rights and interests of individuals) while taking account of the usefulness
  of personal information; it covers businesses and administrative bodies.
- **Breaches (Article 26):** a business reports leaks, losses and other serious incidents set by the Commission's rules to the
  Commission, and informs the person.
- **Transfers abroad (Article 28):** the person's prior consent, unless the country is recognised as equivalent or the recipient
  has a system that meets the Commission's standards.
- **Commission (Article 130):** the Personal Information Protection Commission is set up under the Prime Minister's jurisdiction
  ("内閣総理大臣の所轄に属する").
- **Orders and penalties (Articles 148 and 178):** the Commission can recommend and order; breaking an order carries up to one year's
  imprisonment or a fine of up to one million yen.

## Relationships

Applies in [[JP]]; [[JP-PPC]] is `governed-by` it.

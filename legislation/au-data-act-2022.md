---
id: AU-DATA-ACT-2022
type: act
name: "Data Availability and Transparency Act 2022"
alternative_names:
  - "DAT Act"
  - "DATA Act 2022"
description: >
  Australian Government act (No. 11 of 2022), made on 31 March 2022, that
  sets a scheme for sharing Australian Government data. Administered by the
  Department of Finance. The Federal Register's record shows it as in force
  now; under its own sunset clause (section 143) it ceases to have effect at the end of
  1 April 2027, five years after that section commenced.

level: national
country: AU
region: null

status: active
confidence: high
coverage: low
verification: primary-source
start_date: 2022-04-01
end_date: 2027-04-01
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - AU-OAIC
related_entities:
  - AU
  - AU-PRIVACY-ACT-1988
relationships:
  - type: applies-in
    target: AU
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Federal Register of Legislation (read 2026-10-16) lists the Data Availability and Transparency Act 2022, No. 11, 2022, as 'In force', administered by the Department of Finance."
    confidence: high
    valid_from: 2022-04-01
    valid_until: null
  - type: references
    target: AU-PRIVACY-ACT-1988
    source: fact
    evidence: "The register's version record for the Act's compilation C2024C00820 (11 December 2024) lists as its reason an amendment by 'sch 1 (items 45, 46) of the Privacy and Other Legislation Amendment Act 2024', an amending act that also amends the Privacy Act; the Act's text was not read."
    confidence: low
    valid_from: null
    valid_until: null

sources:
  - title: "Data Availability and Transparency Act 2022 — Federal Register of Legislation"
    url: "https://www.legislation.gov.au/C2022A00011/latest/text"
    publisher: "Federal Register of Legislation (Australian Government)"
    accessed: "2026-10-16"
    note: "Page read: No. 11 of 2022, in force, administered by the Department of Finance, latest compilation C2024C00820 (C04, 11 December 2024)."
  - title: "Data Availability and Transparency Act 2022 — title record (Federal Register API)"
    url: "https://api.prod.legislation.gov.au/v1/titles/C2022A00011"
    publisher: "Federal Register of Legislation (Australian Government)"
    accessed: "2026-10-16"
    note: "Making date 2022-03-31; status history lists a future status 'Ceased' on 2027-04-01 with the reason 'Self Ceasing'."
  - title: "Data Availability and Transparency Act 2022 (No. 11, 2022), as made (PDF)"
    url: "https://www.legislation.gov.au/C2022A00011/asmade/2022-03-31/text/original/pdf"
    publisher: "Federal Register of Legislation (Australian Government)"
    accessed: "2026-11-28"
    note: "Read directly: '[Assented to 31 March 2022]' and section 2, whose commencement table gives 'The whole of this Act — The day after this Act receives the Royal Assent — 1 April 2022'. Section 143 (sunset) read 2026-12-04."
---

# Data Availability and Transparency Act 2022 (Australia)

> **Created 2026-10-16** (roadmap #479, Australia). Read on the Federal Register of Legislation and its API; the Act's sections were not read. `start_date` is the register's making date, 31 March 2022.
>
> **Date corrected 2026-11-28** (roadmap #775). The Act as made was read on the register: it was assented to on
> 31 March 2022, and section 2's commencement table gives the whole Act "The day after this Act receives the Royal
> Assent", 1 April 2022. `start_date` is now **1 April 2022**.

## The scheduled cessation

**Section 143 ("Sunset of the data sharing scheme")**, read on 2026-12-04 in the as-made text (the register's PDF):
"(1) Subject to this section, this Act ceases to have effect at the end of the day (the sunset day) that is the fifth
anniversary of the commencement of this section." Regulations may carry provisions past the sunset day for
transitional purposes, for example to "continue in existence the Commissioner and the Council" (s. 143(2) to (5)).

The register's API record, re-read on 2026-12-04, still lists a future status **Ceased on 2027-04-01** (23:59),
reason "Self Ceasing", and no amending Act: the current version (C2024C00820, compilation 4, 11 December 2024) runs to
that date. Under the rule decided on 2026-12-04 (`metadata/metadata-schema.md`, `status`: an instrument in force with
a known future lapse stays `active` and carries the lapse in `end_date`), `end_date` is now 2027-04-01. If an
amendment extends the scheme, `end_date` moves with it. The statutory review due by 1 April 2026 was not read
(finance.gov.au answered 403 on 2026-11-28).

## What is sourced

Title, number, making date, in-force status, administering department, latest compilation. Not read: the scheme itself, the National Data Commissioner's role, the data-sharing agreements.

## Relationships

Applies in [[AU]]; related to [[AU-PRIVACY-ACT-1988]] only through a shared 2024 amending act (low confidence).

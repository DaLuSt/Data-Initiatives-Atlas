---
id: INTL-DMARC
type: standard
name: "DMARC — Domain-based Message Authentication, Reporting, and Conformance"
alternative_names:
  - DMARC
description: >
  IETF standard letting a mail-originating domain publish authentication
  and handling policies in DNS. RFC 9989, 9990 and 9991 (May 2026) define
  it and replace RFC 7489 (March 2015). It
  ties together SPF and DKIM authentication results, requiring alignment
  with the visible From-address domain, and provides a feedback-reporting
  mechanism. Mandatory under the Netherlands' 'pas toe of leg uit'
  open-standards policy as protection against email phishing.

level: international
country: null
region: null

status: active
confidence: high
coverage: low
verification: primary-source

start_date: 2015-03-01
end_date: null
last_verified: "2026-12-25"
previous_version: null
successor: null

domains:
  - DOMAIN-CYBERSECURITY
organisations:
  - INTL-IETF
related_entities:
  - NL-PAS-TOE-OF-LEG-UIT
  - INTL-DKIM
  - INTL-SPF
relationships:
  - type: maintained-by
    target: INTL-IETF
    source: fact
    evidence: "Confirmed by reading datatracker.ietf.org's own RFC 7489 text directly (2026-09-25): 'Domain-based Message Authentication, Reporting, and Conformance (DMARC)', published March 2015, is 'a scalable mechanism by which a mail-originating organization can express domain-level policies and preferences for message validation, disposition, and reporting,' requiring the From-field domain to align with domains validated by SPF and DKIM, and generating feedback reports to domain owners. forumstandaardisatie.nl's own 'verplicht' (mandatory) standards list, read directly, names DMARC for 'Bescherming tegen e-mailphishing' citing RFC 7489 and publisher IETF, mandatory under [[NL-PAS-TOE-OF-LEG-UIT]]. RFC 9989 (May 2026), read 2026-12-25, is a document of the IETF on the Standards Track: 'This document obsoletes RFCs 7489 and 9091.' Closes part of `discovery/unresolved.md` row #165."
    confidence: high
    valid_from: 2015-03-01
    valid_until: null

sources:
  - title: "RFC 7489 — Domain-based Message Authentication, Reporting, and Conformance (DMARC)"
    url: "https://datatracker.ietf.org/doc/html/rfc7489"
    publisher: "IETF Datatracker"
    accessed: "2026-12-25"
  - title: "RFC 9989 — Domain-Based Message Authentication, Reporting, and Conformance (DMARC)"
    url: "https://www.rfc-editor.org/rfc/rfc9989.txt"
    publisher: "RFC Editor (IETF)"
    accessed: "2026-12-25"
  - title: "RFC 9990 — DMARC Aggregate Reporting"
    url: "https://www.rfc-editor.org/rfc/rfc9990.txt"
    publisher: "RFC Editor (IETF)"
    accessed: "2026-12-25"
  - title: "RFC 9991 — DMARC Failure Reporting"
    url: "https://www.rfc-editor.org/rfc/rfc9991.txt"
    publisher: "RFC Editor (IETF)"
    accessed: "2026-12-25"
  - title: "DMARC — Bescherming tegen e-mailphishing"
    url: "https://www.forumstandaardisatie.nl/open-standaarden/verplicht"
    publisher: "Forum Standaardisatie"
    accessed: "2026-12-25"
---

# DMARC (Domain-based Message Authentication, Reporting, and Conformance)

> **Re-checked 2026-12-25** (roadmap #1096, `tools/reverify_quotes.py`): all 5 cited sources opened again; every passage this entity quotes in single quotes was found there. Earlier paraphrases that stood in quote marks were replaced by the page's own words.

> **New version found 2026-12-25** (roadmap #1096). Three RFCs of May 2026 replace RFC 7489: 9989 (the protocol), 9990 (aggregate
> reports) and 9991 (failure reports). RFC 9989, Appendix C.1: RFC 7489 "was not the product of any IETF work stream" and was
> Informational; the new document "is an Internet Standards Track document". So DMARC has been an IETF standard since May 2026.
> Among the changes: the "pct" tag is gone, and a "DNS Tree Walk" replaces the Public Suffix List for finding the organisational
> domain. The Dutch list of mandatory standards still cites RFC 7489. `start_date` stays at the first publication in 2015.

> **Created 2026-09-25**, further closing `discovery/unresolved.md` row
> #165 alongside [[INTL-DNSSEC]], [[INTL-HTTPS-HSTS]] and [[INTL-DKIM]].
> Sourced from the IETF's own RFC 7489 text and Forum Standaardisatie's
> own mandatory-standards list, both read directly.

## Description

Confirmed directly on the IETF's own text: RFC 7489 (March 2015) is
**"a scalable mechanism by which a mail-originating organization can
express domain-level policies and preferences for message validation,
disposition, and reporting."** It ties SPF and DKIM together by
requiring their results to **align** with the domain visible in the
message's From field, and lets receivers send **feedback reports** back
to domain owners — functioning, in the RFC's own words, as "a mechanism
for policy distribution that enables increasingly strict handling of
messages that fail authentication checks, ranging from no action...
up to message rejection."

## Mandatory under Dutch policy, alongside DKIM and SPF

Confirmed directly on Forum Standaardisatie's own "verplicht" list:
listed as **"DMARC — Bescherming tegen e-mailphishing"** alongside
[[INTL-DKIM]] and [[INTL-SPF]] under the same phishing-protection
heading, mandatory under [[NL-PAS-TOE-OF-LEG-UIT]].

## Relationships

- `maintained-by` [[INTL-IETF]].

## Sources

Listed in frontmatter, both read directly.

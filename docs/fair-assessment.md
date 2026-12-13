# FAIR assessment record

An automated measure of the Atlas's FAIRness, kept next to the manual reading in
[`fair-scan-2026-12.md`](fair-scan-2026-12.md) (roadmap #1108). The tool is
[FAIR-Checker](https://fair-checker.france-bioinformatique.fr) (IFB/ELIXIR France; Gaignard et al., *Journal of
Biomedical Semantics* 14, 2023, doi:10.1186/s13326-023-00289-5), run on the live site's home page. It scores
twelve tests 0 (failed), 1 (partly) or 2 (passed); each is mapped to a FAIR principle:

| Code | FAIR-Checker's test | Principle | What would raise it |
|---|---|---|---|
| F1A | Unique IDs | F1 | |
| F1B | Persistent IDs | F1 | a persistent identifier (#1110), a DOI (#1102) |
| F2A | Structured metadata | F2 | |
| F2B | Shared vocabularies for metadata | F2 | |
| A11 | Open resolution protocol | A1.1 | |
| A12 | Authorisation procedure or access rights | A1.2 | |
| I1 | Machine readable format | I1 | a published vocabulary (#1109) |
| I2 | Use shared ontologies | I2 | |
| I3 | External links | I3 | official external identifiers (#1112) |
| R11 | Metadata includes license | R1.1 | |
| R12 | Metadata includes provenance | R1.2 | |
| R13 | Community standards | R1.3 | |

`tools/fair_assessment.py --record` appends a run below; `.github/workflows/fair-assessment.yml` runs the tool
every month and fails if a test scores lower than the last run recorded here. Scores from different tools are
not comparable, so only FAIR-Checker runs are compared.

## Runs

| Date | Tool | F1A | F1B | F2A | F2B | A11 | A12 | I1 | I2 | I3 | R11 | R12 | R13 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 | FAIR-Checker | 2 | 0 | 1 | 2 | 2 | 2 | 1 | 2 | 0 | 2 | 2 | 2 | 18/24 |

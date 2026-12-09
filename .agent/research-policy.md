# Research Policy (non-negotiable)

These rules apply to every entity, relationship, and claim added to the
Atlas, by a person or a Claude Code session alike. `CONTRIBUTING.md` has
the mechanics of adding an entity; this file is about what makes a claim
fit to add at all.

- **No hallucinated knowledge.** Never invent an organisation, law,
  standard, relationship, date, URL, or identifier. If it can't be
  established, say `unknown` or leave the row in `discovery/unresolved.md`
  with what was checked and what would resolve it.
- **Primary sources first.** Government sites, official legislation,
  official international-organisation pages, standards bodies, official
  programme sites — in that rough order. A search-engine summary is a
  lead, not evidence; open and read the actual page before citing it.
- **Every relationship needs a reason to exist as a typed edge, not just
  plausibility.** See `metadata/relationship-types.md` §2.3 for the
  "every entity reaches its scope anchor" rule and the "record the edge
  once, on one side" convention — do not duplicate an edge on both
  entities it connects.
- **Check for duplicates before creating an entity**: search by name,
  known abbreviations, alternate spellings, and check whether it might
  already exist filed under a different folder/type.
- **A smaller, accurate graph beats a larger, invented one.**
- **A discrepancy between sources is data, not noise.** Record it (which
  source says what) rather than silently picking one side — see
  `discovery/unresolved.md` for many examples, and
  `.agent/operating-model.md`'s `.agent/needs-human/` section for when a
  discrepancy can't be resolved safely from the evidence at all.
- **Never let a blocked source become an excuse to guess.** A domain
  returning 403/503/an empty JS shell is an egress problem, logged in
  `discovery/unresolved.md`'s "Known source-access blocks" table (with
  any workaround subdomain/URL form found) — it is never a reason to
  assert something unverified instead.
- **A refusal for want of a source is not the same as a fact being
  unknowable.** Before declining, look for the instrument that created the
  thing and for its statement of the rule; the source is often there. It held
  four times: the national data protection authorities' seat at the
  [[EU-EDPB]] was in [[EU-GDPR]] Article 68(3) (a member state with more than
  one authority appoints a joint representative), which unblocked
  [[DE-BFDI]]; [[IE-NSAI]]'s CEN membership followed from CEN-CENELEC's own
  statement of the rule (its national members are the standardisation bodies of
  the 27 EU countries) without reading a member list the Atlas cannot retrieve;
  the 2030 Agenda was "nothing found" until the search was for the resolution,
  A/RES/70/1 ([[UN-2030-AGENDA]]); and the EEA supervisory authorities' seat at
  the Board is stated in [[INTL-EEA-JCD-154-2018]] for [[IS-PERSONUVERND]] and
  [[LI-DATENSCHUTZSTELLE]]. (Moved here from `discovery/candidates.md` on
  2026-10-03.)
- **"Blocked" depends on the tool, the URL form and the day; test before
  you write a source off.** Tested on 2026-10-07: from the sandbox, `curl` cannot
  connect to EUR-Lex (the NIM page), gets 403 from Légifrance and `efta.int`, and
  reads `legislation.gov.uk` and `bfdi.bund.de` normally. The fetch tool
  (`WebFetch`) read the EUR-Lex national-measures page for a directive
  (`legal-content/EN/NIM/?uri=CELEX:32019L1024`), a Légifrance law
  (`legifrance.gouv.fr/loda/id/...`), a legislation.gov.uk Act page and the
  `efta.int` homepage. The fetch tool still gets 403 from `unece.org`,
  `unctad.org`, `iso.org` and `coe.int`, cannot fetch `web.archive.org` at all, and
  returns only a JavaScript notice for Fedlex (whose English PDFs, by their
  filestore URL, curl can download). The full text of an EU act, where EUR-Lex's
  own `TXT/HTML` page is empty, is served by the Publications Office resolver:
  `curl -H 'Accept: application/xhtml+xml' -H 'Accept-Language: eng'
  https://publications.europa.eu/resource/celex/<CELEX>` (tested 2026-10-10 on
  32014R0910). Pages over about 100,000 characters are cut
  off: read on with the tool's `offset`. The per-host rows are
  `discovery/unresolved.md` #220, #222, #223 and #225. A failure on one form of a
  URL is not proof of a block, and a success on one page does not make the whole
  host reachable.
- **A scan is not a block: read it with OCR (2026-12-09).** In the cloud sandbox,
  `apt-get install -y tesseract-ocr tesseract-ocr-fra` works (add `-spa`, `-por`,
  `-ara` etc. as needed); then `pdftoppm -r 200 -gray file.pdf p` and
  `tesseract p-01.pgm out -l eng` (or `fra`) per page. This read the Malabo
  Convention's 37-page English scan and Mauritania's 42-page telecom law in full.
  Say in the entity that the text was read by OCR, quote sparingly (an OCR word
  can be wrong), and check any claim you rely on against the page image if the
  OCR text is unclear. Also look inside a script-built site's JavaScript bundle
  for document links: `dpa.gov.so`'s English text of Somalia's Data Protection
  Act was found that way, linked from the app's code but not from any HTML page.

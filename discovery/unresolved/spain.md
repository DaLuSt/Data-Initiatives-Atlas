# Unresolved: Spain (full detail)

The full text of the "Why it matters / status detail" column for the rows of
[`../unresolved.md`](../unresolved.md) that are too long to read in the table. The master table keeps the
row, its question, status and date and a short excerpt; **edit the long history here**, in the row's
section, and keep the excerpt in the table in step with it. Row numbers are never reused.

<a id="row-90"></a>
## Row 90 — [[ES-NTI-RISP]]

*Area: Spain.*

The `based-on` descent from [[EU-DCAT-AP]] may not yet be in force; `confidence: low`, `valid_from: null`. Re-checked 2026-08-26, still accurate. **Re-checked again 2026-09-26** (datos.gob.es was in site-wide maintenance on an earlier 2026-09-26 attempt, per `.agent/current-task.yaml`; a later attempt the same day found it back up): still accurate, and now independently corroborated — the standard's own separate GitHub Pages technical-guide site gives version 1.0.0, dated 6 February 2026, marked "Period of validity: Pending publication." No source found states a later BOE publication.  **Searched again 2026-10-10**: España Digital still describes the update as in administrative processing; no BOE publication or 2026 resolution found (the BOE itself was not searched). **Re-checked 2026-12-04 in the BOE itself:** the BOE's open-data API (`datosabiertos/api/legislacion-consolidada`, read directly) gives the 2013 Resolución approving the NTI-RISP (BOE-A-2013-2380) as not repealed (`estatus_derogacion: N`), with consolidation finished; its analysis lists only the 2013 correction of errors as a later act, and no resolution amending or replacing it. So no DCAT-AP-ES resolution had been published in the BOE by this date.

<a id="row-91"></a>
## Row 91 — [[ES-LCGC]]

*Area: Spain.*

**Narrowed 2026-09-13**: still no BOE citation and still a draft, but a real escalation is now sourced — a law-firm alert, read directly, confirms the Commission referred Spain, alongside Ireland, France and the Netherlands, to the CJEU on 8 July 2026 over non-transposition, the same escalation already recorded on [[IE-NCS-BILL]]. Its passage would also make the Centro Nacional de Ciberseguridad modellable. **Re-checked 2026-10-10 by search only**: no sign of a formal *proyecto de ley* or of a vote; the Congreso's own pages were not read, so the status stays `proposed` on the January 2025 Council of Ministers approval.

**Re-checked 2026-11-08 (roadmap #502, ahead of its Q1 2027 pass).** The Cortes Generales were dissolved by Real Decreto 806/2026 of 5 October 2026 (BOE núm. 248 of 6 October, read directly: article 1 dissolves the Congreso and the Senado elected on 23 July 2023; article 2 calls the elections for Sunday 29 November 2026; the new chambers meet on 23 December). The record's phrase 'still in parliamentary process' was wrong: a Cuatrecasas article of 26 October 2026 (secondary, read through a summarising fetch tool) says the anteproyecto was never approved as a *proyecto de ley* or sent to the Cortes, so the dissolution does not lapse it; its handling is stopped, and a Government in caretaker status cannot send bills (article 21.5 of Ley 50/1997, as that article cites it); the Government that follows the elections decides whether to take it up, change it or drop it. The same article says Spain has no formal NIS2 transposition law and that Real Decreto-ley 12/2018 and Real Decreto 43/2021 stay in force. The AI bill `ES-PLO-IA` did lapse: the Congreso's file page says *Caducado* (expiry published in BOCG D-610 on 4 November 2026) and article 207 of its Reglamento lapses pending matters on dissolution. `ES-LCGC` stays `proposed`; `ES-PLO-IA` is now `archived`. Not read: the Congreso or Boletín page for any proyecto de ley on NIS2 (none was found), and an official record of what the new Cortes will do. **Re-checked 2026-12-04 in the BOE's open-data API:** the consolidated-legislation search for "ciberseguridad" in titles returns nothing later than the 2019 National Cybersecurity Strategy order; no cybersecurity coordination law has been published.

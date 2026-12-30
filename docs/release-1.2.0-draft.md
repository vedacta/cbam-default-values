# v1.2.0 — draft only, not released

Read 30 December 2026 UTC / 31 December 2026 IST. Issue [#1594](https://github.com/vedacta/vedacta-docs/issues/1594). Previous data release: GitHub tag v1.1.0, commit 1b99e866e72fc7b835475d08ea6312db4a3a995b; npm and PyPI both 1.1.0 on reading. Source live feed dated 30 December 2026, cbam-pack main b1e67bef1bee32c543fb3f136212611bc3c34b48 (tree 52e3fdf6792144208104dc7ace1f77670c4cdec8). The live feed, indexed 2026/2865 text, Commission reuse notice and public package listings were checked on that reading date; the earlier legal acts and workbook dates identify the pinned source rather than claiming a new transcription.

## GitHub release text (draft)

**CBAM defaults 1.2.0 — 2027 Türkiye cement and Egypt steel values; retain 2026 data**

Implementing Regulation (EU) 2026/2865, Article 1 and Annex (amended Annex I), published 29 December 2026, applies from 1 January 2027 (Article 2). This release keeps the 2026 baseline of 11,170 rows, adds the 2027 complete CSV with 11,369 rows and adds complete replacement country tables in JSON. The 203 amended legal rows comprise 7 Türkiye cement and 196 Egypt iron and steel rows; 199 keys are newly present and the four already populated keys retain identical values (two descriptions differ in spacing). The 2026 baseline raw numeric values and routes are unchanged. 6,156 baseline descriptions and 1,353 benchmark descriptions now use the fuller site text; 260 Annex IV single values are correctly placed in total rather than direct. All 1,804 benchmark rows retain their numeric values and routes. The 570 draft UK rows are unchanged. Values are before EU mark-up.

Existing two-argument API calls explicitly retain 2026. Pass the import year as the third argument (2026–2034). Use the baseline for 2026 imports declared in 2027. Exact lookups do not substitute another country or code. No Annex II standalone IEA grid-emission factors are distributed. The Official Journal remains binding.

Files: default-values.json, default-values.csv (2026), default-values-2027.csv (2027 onward), benchmarks.json, uk-default-values.json and uk-default-values.csv. See release-source.json for the live SHA-256 checksums and the exact source commit. The new Zenodo version DOI is not yet assigned.

## Sources and permissions

- [2026/2865 EUR-Lex](https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng), published 29 December 2026; indexed official text reviewed. Article 1 also replaces Annex II. Its IEA grid factors are a separate table, expressly restricting further redistribution to non-commercial purposes; these are not in this release. Do not copy that table, Commission workbook, or any third-party grid-factor file.
- [2025/2621](https://eur-lex.europa.eu/eli/reg_impl/2025/2621/oj/eng), [2026/1740](https://eur-lex.europa.eu/eli/reg_impl/2026/1740/oj/eng) and [2025/2620](https://eur-lex.europa.eu/eli/reg_impl/2025/2620/oj/eng) baseline and benchmarks, as identified in the exact site feed. This release compares every row to that pinned site source; it does not claim a new independent re-transcription of every baseline legal row.
- [Commission Decision 2011/833/EU](https://eur-lex.europa.eu/eli/dec/2011/833/oj), Art. 2(2)(b) excludes third-party rights; [Commission legal notice](https://commission.europa.eu/legal-notice_en) CC BY 4.0 for EU-owned content unless otherwise indicated. Preserve attribution and changes; no broader legal clearance claimed.
- UK notice remains draft on [GOV.UK](https://www.gov.uk/government/publications/carbon-border-adjustment-mechanism-force-of-law-notice-and-reference-document/the-carbon-border-adjustment-mechanism-default-values-force-of-law-notice-draft--4); 570 exact decimal strings, updated 18 December, OGL v3.0; distinct licence, unchanged.

## Owner release sequence (do not run without approval)

1. GitHub: independent read and green tests; approve/merge this draft separately; verify exact merged tree; only then tag v1.2.0 and publish GitHub release using the draft text above. No tag has been created.
2. Zenodo: GitHub integration should create the next version; confirm both record and actual version DOI and checksum, do not guess DOI. Existing concept DOI 10.5281/zenodo.23778086 is known; current record 23778087 returned HTTP 403 in this check, so verify in owner browser. Metadata draft is .zenodo.json; identify mixed licence: EU CC BY 4.0, UK OGL 3.0, code MIT.
3. Hugging Face: [API](https://huggingface.co/api/datasets/VEDACTA/cbam-default-values) returned SHA 622ac25464845d0456fdf30cbb196594a640d7fd and lastModified 7 December 2026; currently missing both UK files. After owner consent update all six data files, LICENSE, and the separately drafted card. Replace the two placeholders with verified released commit and version DOI; check file bytes, not only card.
4. PyPI: [project](https://pypi.org/project/cbam-default-values/) shows 1.1.0; owner builds/uploads 1.2.0 wheel and sdist only after release approval. Run build and twine check in release environment and inspect package file SHA before upload. Retain project-scoped token under owner's control. Verify installed 1.2.0 and both year examples.
5. npm: [registry](https://registry.npmjs.org/cbam-default-values/latest) shows 1.1.0; use npm pack and inspect tarball first. Owner publishes 1.2.0 and completes required 2FA/staged approval. Verify installed 1.2.0 and same six files' hashes.
6. MCP is separate: existing server pins data 1.1.0. The proposed source guard refuses affected 2027 country requests when that old data package is present, but no deployed server changes. After owner publishes npm 1.2.0, pin actual registry package and regenerate lock (no guessed integrity), bump MCP release separately, update stale-package test to validate correct amended values, run real stdio tests. Do not claim MCP serves latest data until separately verified.
7. Verify all five release destinations and update backlinks-week1.md R1/R3/R4 and #1594 only if owner approves; no changes to those records made in this draft.

## Release checks

`python python/sync_data.py`; `node js/sync-data.mjs`; `python python/verify_release.py /path/to/reviewed/cbam-pack`; `PYTHONPATH=python/src python -m unittest discover -s python/tests`; `node --test js/test/*.test.js`; MCP `npm ci --ignore-scripts`, `npm test`. No publishing commands were run.

# Zenodo v1.2.0 — HOLD; not automatic release metadata

Checked 1 January 2027. [Zenodo's licence help](https://help.zenodo.org/docs/deposit/describe-records/licenses/) requires a licence, defaults to CC BY 4.0 in the interface, and supports declaring several licences in the manual deposit form. Its [legacy deposition API and GitHub integration documentation](https://developers.zenodo.org/#add-metadata-to-your-github-repository-release) use a single licence string for the entire deposit; the [metadata schema](https://developers.zenodo.org/#representation) says it applies to all files and specifies a default for datasets. Omitting that string does not establish separate rights. No `.zenodo.json` is provided for this release; the owner must ensure the GitHub integration will not automatically archive this release before making it public. No Zenodo setting is changed here.

For a separate, reviewed manual upload at a later date, use the following draft fields and explicitly choose the three applicable licences. Verify the preview specifies the correct scope; do not use a blanket CC BY, and do not publish if the platform cannot preserve the split.

- Title: EU CBAM default values and benchmarks (JSON and CSV)
- Creator: Vedacta
- Resource type: Dataset
- Description: Machine-readable Annex I and IV EU CBAM defaults under 2025/2621 as corrected by 2026/1740, with Annex I amended by 2026/2865 for imports from 1 January 2027, and Annex benchmarks under 2025/2620. 11,170 baseline rows; 11,369 rows from 2027. No separate Annex II IEA country-grid emission factors. Unofficial compilation; Official Journal texts are binding. Also includes 570 UK CBAM default values under the notice updated 18 December 2026, in force from 1 January 2027 through 31 December 2028. These files reproduce the published UK CBAM default-value notice. A row is not confirmation that its code is valid on the import date or that CBAM is due. Check the [UK Trade Tariff](https://www.gov.uk/trade-tariff) for the tax-point date and [HMRC’s CBAM scope rules](https://www.gov.uk/government/publications/check-which-goods-are-in-scope-of-carbon-border-adjustment-mechanism-cbam). EU-owned data and the Vedacta compilation CC BY 4.0; UK public-sector data OGL v3.0; program code MIT. See LICENSE for file-specific scope and sources.
- Licences: CC BY 4.0 (EU data and compilation), OGL v3.0 (UK data) and MIT (program code).
- Keywords: CBAM, carbon border adjustment mechanism, default values, embedded emissions, benchmarks, EU
- Related URL: https://cbam.vedacta.com/cbam-default-values (isSupplementTo)
- Existing concept DOI: https://doi.org/10.5281/zenodo.23778086. New version DOI: not assigned or verified; leave out until the owner approves and confirms.

import unittest
import csv
import json
from test_package import ROOT, cbam

class UkTests(unittest.TestCase):
    def test_exact_uk_official(self):
        row = cbam.uk_default_value("7601 10 10")
        self.assertEqual(row["value"], "2.058")
        self.assertEqual(row["description"], "Aluminium slabs, not alloyed, unwrought")
        self.assertEqual(row["status"], "official")
        self.assertEqual(row["from"], "2027-01-01")
        self.assertEqual(row["to"], "2028-12-31")
        self.assertEqual(row["published"], "2026-10-16")
        self.assertEqual(row["updated"], "2026-12-18")
        for code in ("7601101000", "99999999", "7601", "invalid"):
            self.assertIsNone(cbam.uk_default_value(code))

    def test_uk_notice_retains_published_rows(self):
        with (ROOT / "uk-default-values.csv").open(encoding="utf-8", newline="") as stream:
            self.assertEqual(len(list(csv.DictReader(stream))), 570)
        data = json.loads((ROOT / "uk-default-values.json").read_text(encoding="utf-8"))
        self.assertEqual(len(data["values"]), 570)
        for code, value in (("76012030", "2.038"), ("76130000", "2.417")):
            row = cbam.uk_default_value(code)
            self.assertEqual(row["value"], value)
            self.assertEqual(row["status"], "official")

    def test_all_uk_copies_distinguish_tariff_validity(self):
        caveat = "These files reproduce the published UK CBAM default-value notice. A row is not confirmation that its code is valid on the import date or that CBAM is due. Check the [UK Trade Tariff](https://www.gov.uk/trade-tariff) for the tax-point date and [HMRC’s CBAM scope rules](https://www.gov.uk/government/publications/check-which-goods-are-in-scope-of-carbon-border-adjustment-mechanism-cbam)."
        for path in ["README.md","js/README.md","python/README.md","docs/huggingface-card-1.2.0-draft.md","docs/release-1.2.0-draft.md","docs/zenodo-1.2.0-draft.md"]:
            with self.subTest(path=path):
                self.assertIn(caveat, (ROOT / path).read_text(encoding="utf-8"))

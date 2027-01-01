import unittest
from test_package import cbam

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

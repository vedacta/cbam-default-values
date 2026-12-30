from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent.parent
DEST = Path(__file__).resolve().parent / "src" / "cbam_default_values" / "data"
DEST.mkdir(parents=True, exist_ok=True)
for name in ("default-values.json", "default-values.csv", "default-values-2027.csv", "benchmarks.json", "uk-default-values.json", "uk-default-values.csv"):
    shutil.copyfile(ROOT / name, DEST / name)
shutil.copyfile(ROOT / "LICENSE", Path(__file__).resolve().parent / "LICENSE-DATA")

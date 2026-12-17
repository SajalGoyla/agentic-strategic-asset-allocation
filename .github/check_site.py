"""Last look at the built site before it is published (decision 85).

The export already ships only published runs, without cost, from public data. This reads what
was actually written, so a future change to the export cannot publish something it should not.
"""

import json
import sys
from pathlib import Path

import yaml

site = Path(sys.argv[1])
meta = json.loads((site / "data" / "meta.json").read_text(encoding="utf-8"))
names = yaml.safe_load(Path("config/run_names.yaml").read_text(encoding="utf-8")) or {}
published = {k for k, v in names.items() if isinstance(v, dict) and v.get("publish")}
errors = []

shipped = {r["id"] for r in meta["runs"]}
if not shipped:
    errors.append("no run in the site")
if extra := shipped - published:
    errors.append(f"runs not marked publish: {sorted(extra)}")
for r in meta["runs"]:
    if not r.get("agents") or r.get("status") not in ("complete", "escalated"):
        errors.append(f"{r['id']}: status {r.get('status')}, agents {r.get('agents')}")

for f in site.rglob("*"):
    if f.is_file() and f.suffix.lower() in {".parquet", ".csv", ".pdf", ".xlsx"}:
        errors.append(f"data file in the site: {f.relative_to(site)}")
    if f.suffix == ".json":
        text = f.read_text(encoding="utf-8")
        for word in ("cost_usd", "crsp:", "crsp_fund:", "\"wrds/"):
            if word in text:
                errors.append(f"{f.relative_to(site)} mentions {word!r}")

for ref in meta.get("asset_reference", []):
    if ref.get("returns") and ref.get("source") not in (None, "public"):
        errors.append(f"{ref['id']}: history source {ref.get('source')}")

if errors:
    print("The site was not published:\n  " + "\n  ".join(errors))
    sys.exit(1)
print(f"site ok: {len(shipped)} runs, {sum(1 for _ in site.rglob('*'))} files")

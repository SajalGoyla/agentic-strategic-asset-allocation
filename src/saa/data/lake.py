"""Versioned on-disk data lake.

Layout (under ``data_dir``)::

    raw/<source>/<run_id>/<payload>           exact bytes returned by the source (audit trail)
    curated/<dataset>/<run_id>.parquet        schema-conformed table, one file per ingestion run
    catalog.json                              the shared catalog: public datasets, committed
    catalog.local.json                        this machine's own: licensed and derived datasets
    ingestion_runs/<run_id>.json              ingestion run log (pipeline runs live in runs/)
    reports/validation_<run_id>.json          data-quality report

Curated versions are immutable, so a pipeline run can pin exact dataset versions and be
reproduced later even after newer data has been ingested.
"""

from __future__ import annotations

import hashlib
import json
import os
from datetime import UTC, datetime
from pathlib import Path

import pandas as pd

from saa.data.datasets import DATASETS, conform


def new_run_id() -> str:
    return datetime.now(UTC).strftime("%Y%m%dT%H%M%SZ")


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _atomic_write_bytes(path: Path, payload: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_bytes(payload)
    os.replace(tmp, path)


# Never in the committed catalog (decision 83). The WRDS extracts may not be redistributed, and the
# spliced history is built from CRSP for seven legs, so it carries a licensed return series. Each
# machine lists its own copies in `catalog.local.json`, which a pull cannot overwrite.
LOCAL_ONLY_PREFIXES = ("wrds/",)
LOCAL_ONLY = frozenset({"market/asset_returns_monthly", "market/asset_history_links"})


def local_only(name: str) -> bool:
    return name in LOCAL_ONLY or name.startswith(LOCAL_ONLY_PREFIXES)


def _read(path: Path) -> dict:
    if not path.exists():
        return {"datasets": {}}
    return json.loads(path.read_text(encoding="utf-8"))


def _describe(path: Path, root: Path, df: pd.DataFrame, spec, *, run_id: str, source: str) -> dict:
    version = {
        "run_id": run_id,
        "source": source,
        "path": path.relative_to(root).as_posix(),
        "rows": len(df),
        "sha256": _sha256(path),
        "created_at": datetime.now(UTC).isoformat(timespec="seconds"),
    }
    if spec.date_col and len(df):
        version["min_date"] = pd.to_datetime(df[spec.date_col]).min().date().isoformat()
        version["max_date"] = pd.to_datetime(df[spec.date_col]).max().date().isoformat()
    if spec.entity_col:
        version["entities"] = int(df[spec.entity_col].nunique())
    return version


class DataLake:
    def __init__(self, root: Path | str):
        self.root = Path(root)

    # ------------------------------------------------------------------ catalog
    @property
    def catalog_path(self) -> Path:
        """The shared catalog, committed with the public datasets it lists."""
        return self.root / "catalog.json"

    @property
    def local_catalog_path(self) -> Path:
        """This machine's catalog, git-ignored: licensed and derived datasets."""
        return self.root / "catalog.local.json"

    def load_catalog(self) -> dict:
        """The shared and the local catalog as one.

        A dataset's ``latest`` is its newest version whose file is on this machine, so an entry
        another machine committed without its file (a pull from a collaborator who ingested later)
        never hides the copy that is here. With no file on disk the recorded latest stands, and
        reading it says what to run.
        """
        merged: dict[str, dict] = {}
        for catalog in (_read(self.catalog_path), _read(self.local_catalog_path)):
            for name, entry in catalog["datasets"].items():
                into = merged.setdefault(
                    name, {"versions": [], "description": entry.get("description"), "_l": []}
                )
                known = {v["run_id"] for v in into["versions"]}
                into["versions"].extend(v for v in entry["versions"] if v["run_id"] not in known)
                into["_l"].append(entry.get("latest"))
                into["description"] = entry.get("description") or into["description"]
        for entry in merged.values():
            entry["versions"].sort(key=lambda v: v["run_id"])
            here = [v["run_id"] for v in entry["versions"] if (self.root / v["path"]).exists()]
            entry["latest"] = max(here) if here else max(x for x in entry.pop("_l") if x)
            entry.pop("_l", None)
        return {"datasets": merged}

    def _record(self, name: str, version: dict, description: str) -> None:
        path = self.local_catalog_path if local_only(name) else self.catalog_path
        catalog = _read(path)
        entry = catalog["datasets"].setdefault(name, {"versions": []})
        entry["description"] = description
        entry["versions"].append(version)
        entry["latest"] = version["run_id"]
        _atomic_write_bytes(path, json.dumps(catalog, indent=2).encode("utf-8"))

    def rebuild_local_catalog(self) -> list[str]:
        """List every curated file on disk that neither catalog knows, in the local catalog.

        Recovers a machine whose catalog was replaced by the committed one (as PR #44's pull did):
        the files were all still there, only the list of them was lost.
        """
        known = {
            (name, v["run_id"])
            for name, e in self.load_catalog()["datasets"].items()
            for v in e["versions"]
        }
        added = []
        for name, spec in DATASETS.items():
            for f in sorted((self.root / "curated" / name).glob("*.parquet")):
                if (name, f.stem) in known:
                    continue
                df = pd.read_parquet(f)
                version = _describe(f, self.root, df, spec, run_id=f.stem, source="recovered")
                # Public files found here but not in the shared catalog go to the local one too:
                # committing them is a choice, not a side effect of recovering.
                path = self.local_catalog_path
                catalog = _read(path)
                entry = catalog["datasets"].setdefault(name, {"versions": []})
                entry["description"] = spec.description
                entry["versions"].append(version)
                entry["versions"].sort(key=lambda v: v["run_id"])
                entry["latest"] = entry["versions"][-1]["run_id"]
                _atomic_write_bytes(path, json.dumps(catalog, indent=2).encode("utf-8"))
                added.append(f"{name}@{f.stem}")
        return added

    def version(self, name: str, run_id: str | None = None) -> dict | None:
        entry = self.load_catalog()["datasets"].get(name)
        if not entry:
            return None
        run_id = run_id or entry["latest"]
        for version in entry["versions"]:
            if version["run_id"] == run_id:
                return version
        raise KeyError(f"dataset {name!r} has no version for run {run_id!r}")

    def has_dataset(self, name: str) -> bool:
        """Catalogued *and* on disk.

        A clone has no licensed files and no local catalog. Treating a dataset without a file as
        absent is what lets the history splice fall through to its public fallbacks.
        """
        version = self.version(name)
        return version is not None and (self.root / version["path"]).exists()

    # ------------------------------------------------------------------ writes
    def write_raw(self, source: str, run_id: str, filename: str, payload: bytes) -> Path:
        path = self.root / "raw" / source / run_id / filename
        _atomic_write_bytes(path, payload)
        return path

    def write_dataset(self, name: str, df: pd.DataFrame, *, run_id: str, source: str) -> dict:
        spec = DATASETS[name]
        df = conform(df, spec)
        path = self.root / "curated" / name / f"{run_id}.parquet"
        path.parent.mkdir(parents=True, exist_ok=True)
        tmp = path.with_name(path.name + ".tmp")
        df.to_parquet(tmp, index=False)
        os.replace(tmp, path)

        version = _describe(path, self.root, df, spec, run_id=run_id, source=source)
        self._record(name, version, spec.description)
        return version

    def write_json(self, relpath: str, obj: dict) -> Path:
        path = self.root / relpath
        _atomic_write_bytes(path, json.dumps(obj, indent=2, default=str).encode("utf-8"))
        return path

    # ------------------------------------------------------------------ reads
    def read_dataset(self, name: str, run_id: str | None = None) -> pd.DataFrame:
        version = self.version(name, run_id)
        if version is None:
            raise FileNotFoundError(
                f"dataset {name!r} has not been ingested yet; run `uv run saa-data ingest`"
            )
        path = self.root / version["path"]
        if not path.exists():
            raise FileNotFoundError(
                f"dataset {name!r} is catalogued but its file is not here ({version['path']}). "
                "Licensed datasets are not committed; run `uv run saa-data build-history` for the "
                "derived tables, or `uv run saa-data ingest` to fetch sources."
            )
        return pd.read_parquet(path)

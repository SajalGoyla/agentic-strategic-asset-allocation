"""Ingestion orchestration: fetch -> archive raw -> merge -> write curated -> validate."""

from __future__ import annotations

import logging
import time
from datetime import UTC, datetime

import pandas as pd

from saa.config import Config, load_config
from saa.data.datasets import DATASETS, DatasetSpec
from saa.data.history import LINKS, RETURNS, build_history
from saa.data.lake import DataLake, new_run_id
from saa.data.sources import SOURCE_REGISTRY
from saa.data.validation import ValidationReport, validate_lake

log = logging.getLogger(__name__)


def merge_with_previous(
    spec: DatasetSpec,
    new: pd.DataFrame,
    previous: pd.DataFrame | None,
    expected: set[str] | None,
) -> tuple[pd.DataFrame, list[str]]:
    """Accumulate snapshot tables, and carry forward entities a source failed to deliver so one
    flaky ticker or series never silently disappears from the latest dataset version."""
    notes: list[str] = []
    if previous is None or previous.empty:
        return new, notes
    if spec.accumulate:
        combined = pd.concat([previous, new], ignore_index=True)
        return combined.drop_duplicates(list(spec.keys), keep="last"), notes
    if spec.entity_col and expected:
        missing = expected - set(new[spec.entity_col].dropna().astype(str))
        carried = previous[previous[spec.entity_col].astype(str).isin(missing)]
        if not carried.empty:
            names = sorted(carried[spec.entity_col].astype(str).unique())
            notes.append(f"{spec.name}: carried forward previous data for {names}")
            new = pd.concat([new, carried], ignore_index=True)
    return new, notes


def build_history_datasets(
    config: Config, lake: DataLake, run_id: str, *, public_only: bool = False
) -> dict:
    """Rebuild the derived long-history return tables from the latest source datasets.

    ``public_only`` leaves the licensed CRSP links out even where this machine holds them,
    so the result is the history a clone without WRDS credentials builds.
    """
    t0 = time.monotonic()
    run = {"status": "ok", "datasets": {}, "warnings": [], "error": None}
    if not lake.has_dataset("market/prices_daily"):
        run.update(status="skipped", error="market/prices_daily not ingested")
        return run
    try:
        returns, links, notes = build_history(config, lake, public_only=public_only)
        run["warnings"].extend(notes)
        for name, frame in ((RETURNS, returns), (LINKS, links)):
            run["datasets"][name] = lake.write_dataset(
                name, frame, run_id=run_id, source="derived"
            )["rows"]
    except Exception as exc:
        log.exception("history build failed")
        run.update(status="failed", error=repr(exc))
    if run["status"] == "ok" and run["warnings"]:
        run["status"] = "ok_with_warnings"
    run["seconds"] = round(time.monotonic() - t0, 1)
    return run


def run_ingestion(
    config: Config | None = None,
    sources: list[str] | None = None,
    validate: bool = True,
    *,
    no_wrds: bool = False,
) -> tuple[dict, ValidationReport | None]:
    config = config or load_config()
    lake = DataLake(config.settings.data_dir)
    run_id = new_run_id()
    started_at = datetime.now(UTC)
    source_runs = []

    selected = list(sources or SOURCE_REGISTRY)
    if no_wrds:
        selected = [name for name in selected if name != "wrds"]

    for name in selected:
        t0 = time.monotonic()
        log.info("ingesting %s", name)
        run = {"source": name, "status": "ok", "datasets": {}, "warnings": [], "error": None}
        try:
            result = SOURCE_REGISTRY[name](config).fetch()
        except Exception as exc:
            log.exception("source %s failed", name)
            run.update(status="failed", error=repr(exc), seconds=round(time.monotonic() - t0, 1))
            source_runs.append(run)
            continue

        run["warnings"].extend(result.warnings)
        if result.skipped:
            run["warnings"].append(f"skipped: {result.skipped}")
            run.update(status="skipped", seconds=round(time.monotonic() - t0, 1))
            source_runs.append(run)
            continue
        if config.settings.keep_raw:
            for filename, payload in result.raw.items():
                lake.write_raw(name, run_id, filename, payload)

        for dataset, frame in result.tables.items():
            spec = DATASETS[dataset]
            previous = lake.read_dataset(dataset) if lake.has_dataset(dataset) else None
            frame, notes = merge_with_previous(
                spec, frame, previous, result.expected_entities.get(dataset)
            )
            run["warnings"].extend(notes)
            version = lake.write_dataset(dataset, frame, run_id=run_id, source=name)
            run["datasets"][dataset] = version["rows"]

        for dataset in sorted(set(result.expected_entities) - set(result.tables)):
            run["warnings"].append(f"{dataset}: source returned no data; previous version kept")
        if not run["datasets"]:
            run["status"] = "failed"
        elif run["warnings"]:
            run["status"] = "ok_with_warnings"
        run["seconds"] = round(time.monotonic() - t0, 1)
        source_runs.append(run)

    summary = {
        "run_id": run_id,
        "started_at": started_at.isoformat(timespec="seconds"),
        "fred_mode": "api" if config.fred_api_key else "graph_csv",
        "sources": source_runs,
        "wrds": "excluded (--no-wrds)" if no_wrds else "included",
        "history": build_history_datasets(config, lake, run_id, public_only=no_wrds),
    }
    summary["finished_at"] = datetime.now(UTC).isoformat(timespec="seconds")
    report = None
    if validate:
        report = validate_lake(config, lake)
        lake.write_json(f"reports/validation_{run_id}.json", report.to_dict())
        summary["validation"] = report.summary()
    lake.write_json(f"ingestion_runs/{run_id}.json", summary)
    return summary, report

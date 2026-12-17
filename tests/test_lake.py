"""The shared and local data catalogs (decision 83)."""

import json

import pandas as pd

from saa.data.lake import DataLake, local_only


def _links(run_id: str) -> pd.DataFrame:
    return pd.DataFrame(
        {
            "asset_id": ["us_large_cap"],
            "priority": [1],
            "source": ["etf:SPY"],
            "kind": ["etf"],
            "first_date": [pd.Timestamp("1993-01-31")],
            "last_date": [pd.Timestamp("2026-11-30")],
            "months_used": [400],
            "overlap_months": [0],
            "corr": [1.0],
            "tracking_error": [0.0],
            "mean_diff": [0.0],
        }
    )


def _obs() -> pd.DataFrame:
    return pd.DataFrame(
        {
            "series_id": ["UNRATE"],
            "date": [pd.Timestamp("2020-01-01")],
            "value": [3.5],
            "realtime_start": [pd.NaT],
            "realtime_end": [pd.NaT],
            "available_from": [pd.Timestamp("2020-02-07")],
        }
    )


def test_licensed_and_derived_datasets_never_reach_the_shared_catalog(tmp_path):
    lake = DataLake(tmp_path)
    lake.write_dataset("macro/fred_observations", _obs(), run_id="r1", source="test")
    lake.write_dataset("market/asset_history_links", _links("r1"), run_id="r1", source="test")
    shared = json.loads(lake.catalog_path.read_text(encoding="utf-8"))["datasets"]
    local = json.loads(lake.local_catalog_path.read_text(encoding="utf-8"))["datasets"]
    assert set(shared) == {"macro/fred_observations"}
    assert set(local) == {"market/asset_history_links"}
    assert lake.has_dataset("market/asset_history_links") and lake.has_dataset(
        "macro/fred_observations"
    )
    assert local_only("wrds/crsp_stock_monthly") and not local_only("market/prices_daily")


def test_a_pulled_catalog_cannot_hide_the_files_on_this_machine(tmp_path):
    """A collaborator's newer entry without its file must not shadow the copy that is here."""
    lake = DataLake(tmp_path)
    lake.write_dataset("macro/fred_observations", _obs(), run_id="r1", source="test")
    shared = json.loads(lake.catalog_path.read_text(encoding="utf-8"))
    entry = shared["datasets"]["macro/fred_observations"]
    ghost = {**entry["versions"][0], "run_id": "r9", "path": "curated/macro/x/r9.parquet"}
    entry["versions"].append(ghost)
    entry["latest"] = "r9"
    lake.catalog_path.write_text(json.dumps(shared), encoding="utf-8")
    assert lake.load_catalog()["datasets"]["macro/fred_observations"]["latest"] == "r1"
    assert len(lake.read_dataset("macro/fred_observations")) == 1


def test_a_lost_catalog_is_recovered_from_the_files(tmp_path):
    lake = DataLake(tmp_path)
    lake.write_dataset("market/asset_history_links", _links("r1"), run_id="r1", source="test")
    lake.local_catalog_path.unlink()
    assert not lake.has_dataset("market/asset_history_links")
    assert lake.rebuild_local_catalog() == ["market/asset_history_links@r1"]
    assert lake.has_dataset("market/asset_history_links")
    assert lake.rebuild_local_catalog() == []  # nothing twice

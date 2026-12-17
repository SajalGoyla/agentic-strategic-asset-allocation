import pandas as pd

from saa.data import pipeline
from saa.data.datasets import DATASETS
from saa.data.lake import DataLake
from saa.data.pipeline import merge_with_previous
from saa.data.sources.base import FetchResult, Source

CURVE = DATASETS["rates/treasury_par_curve"]


def _curve(curve, value):
    return pd.DataFrame(
        {
            "curve": [curve],
            "date": [pd.Timestamp("2026-01-02")],
            "tenor": ["10Y"],
            "tenor_months": [120.0],
            "yield_pct": [value],
        }
    )


def test_missing_entities_are_carried_forward():
    previous = pd.concat([_curve("nominal", 4.0), _curve("real", 2.0)])
    merged, notes = merge_with_previous(
        CURVE, _curve("nominal", 4.1), previous, {"nominal", "real"}
    )
    assert sorted(merged["curve"]) == ["nominal", "real"]
    assert merged.loc[merged["curve"] == "nominal", "yield_pct"].item() == 4.1
    assert notes and "real" in notes[0]


def test_snapshot_tables_accumulate():
    spec = DATASETS["market/fund_snapshot"]
    row = {c: [None] for c in spec.columns}
    old = pd.DataFrame(
        {
            **row,
            "snapshot_date": [pd.Timestamp("2026-09-01")],
            "ticker": ["SPY"],
            "trailing_pe": [24.0],
        }
    )
    new = pd.DataFrame(
        {
            **row,
            "snapshot_date": [pd.Timestamp("2026-09-14")],
            "ticker": ["SPY"],
            "trailing_pe": [25.0],
        }
    )
    merged, _ = merge_with_previous(spec, new, old, None)
    assert len(merged) == 2


class _FakeTreasury(Source):
    name = "fake"
    calls = 0

    def fetch(self):
        type(self).calls += 1
        result = FetchResult(self.name, expected_entities={CURVE.name: {"nominal", "real"}})
        if self.calls == 1:
            result.tables[CURVE.name] = pd.concat([_curve("nominal", 4.0), _curve("real", 2.0)])
        else:  # second run: the real curve fails
            result.tables[CURVE.name] = _curve("nominal", 4.1)
            result.warnings.append("real: failed")
        result.raw["payload.csv"] = b"x"
        return result


def test_run_ingestion_versions_and_carry_forward(tmp_config, monkeypatch):
    monkeypatch.setattr(pipeline, "SOURCE_REGISTRY", {"fake": _FakeTreasury})
    monkeypatch.setattr(pipeline, "new_run_id", iter(["run1", "run2"]).__next__)

    first, _ = pipeline.run_ingestion(tmp_config, validate=False)
    second, _ = pipeline.run_ingestion(tmp_config, validate=False)

    assert first["sources"][0]["status"] == "ok"
    assert second["sources"][0]["status"] == "ok_with_warnings"
    lake = DataLake(tmp_config.settings.data_dir)
    latest = lake.read_dataset(CURVE.name)
    assert sorted(latest["curve"]) == ["nominal", "real"]
    assert len(lake.read_dataset(CURVE.name, run_id="run1")) == 2
    assert (lake.root / "raw" / "fake" / "run2" / "payload.csv").exists()
    assert (lake.root / "ingestion_runs" / "run2.json").exists()


def test_no_wrds_leaves_the_licensed_source_out_and_builds_a_public_history(monkeypatch, tmp_path):
    """--no-wrds must skip the wrds connector and splice without the licensed links."""
    seen = {"sources": [], "public_only": None}

    def fake_source(name):
        def build(_config):
            seen["sources"].append(name)
            raise RuntimeError("stop before any data is written")

        return build

    monkeypatch.setattr(
        pipeline, "SOURCE_REGISTRY", {"fred": fake_source("fred"), "wrds": fake_source("wrds")}
    )
    monkeypatch.setattr(
        pipeline,
        "build_history_datasets",
        lambda _c, _l, _r, public_only=False: seen.__setitem__("public_only", public_only) or {},
    )
    monkeypatch.setattr(pipeline, "validate_lake", lambda _c, _l: None)

    config = pipeline.load_config()
    monkeypatch.setattr(config.settings, "data_dir", tmp_path, raising=False)

    summary, _ = pipeline.run_ingestion(config, validate=False, no_wrds=True)

    assert seen["sources"] == ["fred"], "the wrds connector must not be called"
    assert seen["public_only"] is True, "the history must be spliced public-only"
    assert summary["wrds"] == "excluded (--no-wrds)"


def test_wrds_is_included_by_default(monkeypatch, tmp_path):
    seen = {"sources": [], "public_only": None}

    def fake_source(name):
        def build(_config):
            seen["sources"].append(name)
            raise RuntimeError("stop before any data is written")

        return build

    monkeypatch.setattr(
        pipeline, "SOURCE_REGISTRY", {"fred": fake_source("fred"), "wrds": fake_source("wrds")}
    )
    monkeypatch.setattr(
        pipeline,
        "build_history_datasets",
        lambda _c, _l, _r, public_only=False: seen.__setitem__("public_only", public_only) or {},
    )

    config = pipeline.load_config()
    monkeypatch.setattr(config.settings, "data_dir", tmp_path, raising=False)

    summary, _ = pipeline.run_ingestion(config, validate=False)

    assert seen["sources"] == ["fred", "wrds"]
    assert seen["public_only"] is False
    assert summary["wrds"] == "included"

"""The pipeline explorer: bundles built from tracked runs, live updates, the local server."""

from __future__ import annotations

import json
import os
import shutil
import threading
import time
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer

import pytest

from saa.explorer.bundle import RUNS, list_runs, run_bundle, signature, static_bundle
from saa.explorer.server import Explorer, export, handler

REFERENCE = RUNS / "claude4"
ESCALATED = RUNS / "claude-2022-01"
pytestmark = pytest.mark.skipif(
    not (REFERENCE / "cio" / "cio_decision.json").exists(), reason="tracked runs not present"
)


@pytest.fixture
def runs(tmp_path):
    """A private copy of two runs, so a test can add files without touching results/."""
    root = tmp_path / "runs"
    shutil.copytree(REFERENCE, root / "claude4")
    if ESCALATED.exists():
        shutil.copytree(ESCALATED, root / "claude-2022-01")
    return root


def offline(runs, tmp_path) -> Explorer:
    e = Explorer(runs, tmp_path / "cache")
    e._store_tried = True  # no data lake in the test: ensembles are not rebuilt
    return e


def test_runs_are_listed_newest_first_with_their_outcome(runs):
    listed = {r["id"]: r for r in list_runs(runs)}
    assert listed["claude4"]["status"] == "complete" and listed["claude4"]["agents"]
    if "claude-2022-01" in listed:
        assert listed["claude-2022-01"]["status"] == "escalated"
    finished = [r["finished"] for r in list_runs(runs)]
    assert finished == sorted(finished, reverse=True)


def test_a_run_bundle_carries_every_stage(runs):
    b = run_bundle(runs / "claude4")
    assert b["cio"]["method"] == "regime_conditional"
    assert len(b["cma"]) == 18 and all(a["final_pct"] is not None for a in b["cma"])
    assert len(b["committee"]["candidates"]) == 15 and len(b["committee"]["reviews"]) == 30
    assert len(b["covariance"]["corr"]) == 18
    # Revisions are written under pc/ but belong to the committee's timing.
    assert b["timing"]["committee"]["calls"] > b["timing"]["pc"]["calls"]
    # Decision 82: the blends come from the run folder, so a build with no lake still has them.
    assert len(b["ensembles"]) == 8 and b["ensembles_source"] in ("recorded", "reconstructed")
    chosen = next(e for e in b["ensembles"] if e["method"] == b["cio"]["method"])
    assert chosen["offered"] and chosen["vol_pct"] == pytest.approx(b["cio"]["vol_pct"], abs=0.05)
    assert abs(sum(b["cio"]["weights"].values()) - 1) < 1e-6


def test_an_escalated_run_says_why(runs):
    if not (runs / "claude-2022-01").exists():
        pytest.skip("escalated run not tracked")
    b = run_bundle(runs / "claude-2022-01")
    assert b["cio"] is None and "escalated" in b["escalation"]
    assert any(c["proposal"]["violations"] for c in b["committee"]["candidates"])


def test_the_signature_changes_when_a_run_is_written(runs):
    before = signature(runs)
    target = runs / "claude4" / "macro" / "macro-view.json"
    later = time.time() + 5
    os.utime(target, (later, later))
    assert signature(runs) != before


def test_static_bundle_reads_limits_from_the_ips():
    s = static_bundle()
    assert s["ips"]["vol_min_pct"] == 8.0 and s["ips"]["te_max_pct"] == 6.0
    assert len(s["architecture"]["stages"]) == 6
    roles = [a["role"] for st in s["architecture"]["stages"] for a in st["agents"] if a["doc"]]
    assert all(roles), "every LLM agent's role is read from its AGENT.md"


def test_the_server_serves_the_page_and_the_data_and_refuses_paths_outside(runs, tmp_path):
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler(offline(runs, tmp_path)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_address[1]}"
    try:
        get = lambda p: urllib.request.urlopen(base + p, timeout=30)  # noqa: E731
        assert b"Agentic Strategic Asset Allocation" in get("/").read()
        meta = json.loads(get("/api/meta").read())
        assert meta["live"] and {r["id"] for r in meta["runs"]} >= {"claude4"}
        assert json.loads(get("/api/run/claude4").read())["summary"]["id"] == "claude4"
        for bad in ("/api/run/..%2f..%2fconfig", "/../pyproject.toml", "/api/run/nope"):
            with pytest.raises(urllib.error.HTTPError) as err:
                get(bad)
            assert err.value.code == 404
    finally:
        server.shutdown()


@pytest.fixture
def own_names(tmp_path, monkeypatch):
    """A names file of the test's own. The project's file is edited by the Runs panel, so a
    test that read it would break whenever someone publishes (as #50 did)."""
    path = tmp_path / "run_names.yaml"
    path.write_text(
        "claude-2022-01: {name: January 2022, publish: true}\n"
        "claude4: October 2026, repeat run\n",  # a bare name never publishes
        encoding="utf-8",
    )
    monkeypatch.setattr("saa.explorer.bundle.RUN_NAMES", path)
    return path


def test_export_writes_a_static_copy(runs, tmp_path, own_names):
    out = export(offline(runs, tmp_path), tmp_path / "site")
    assert (out / "index.html").exists() and (out / "showcase.js").exists()
    meta = json.loads((out / "data" / "meta.json").read_text(encoding="utf-8"))
    assert meta["live"] is False
    assert (out / "data" / "run-claude-2022-01.json").exists()  # publish: true


def test_an_export_ships_only_the_runs_marked_for_publication(runs, tmp_path, own_names):
    """Running locally must not change the public page: a run is local until it is published."""
    out = export(offline(runs, tmp_path), tmp_path / "site")
    shipped = {p.stem[len("run-") :] for p in (out / "data").glob("run-*.json")}
    assert shipped == {"claude-2022-01"}, shipped
    meta = json.loads((out / "data" / "meta.json").read_text(encoding="utf-8"))
    assert [r["id"] for r in meta["runs"]] == ["claude-2022-01"]


def test_all_runs_exports_everything_including_the_unpublished(runs, tmp_path):
    e = offline(runs, tmp_path)
    e.rule_runs = True
    out = export(e, tmp_path / "site-all")
    shipped = {p.stem[len("run-") :] for p in (out / "data").glob("run-*.json")}
    assert "claude4" in shipped and "claude-2022-01" in shipped


def _drop_model_calls(run_dir):
    for p in run_dir.rglob("*.json"):
        d = json.loads(p.read_text(encoding="utf-8"))
        if d.get("header", {}).get("model_calls"):
            d["header"]["model_calls"] = []
            p.write_text(json.dumps(d), encoding="utf-8")


def test_runs_made_without_the_agents_stay_out_of_the_pages(runs):
    """Decision 79: a rules-only run must not turn up as the latest run in a presentation."""
    shutil.copytree(runs / "claude4", runs / "mine")
    _drop_model_calls(runs / "mine")
    assert "mine" not in {r["id"] for r in list_runs(runs)}
    assert "mine" in {r["id"] for r in list_runs(runs, rule_runs=True)}


def test_every_run_has_a_readable_name(runs):
    shutil.copytree(runs / "claude4", runs / "x1")
    shutil.copytree(runs / "claude4", runs / "x2")
    names = {r["id"]: r["name"] for r in list_runs(runs)}
    assert names["claude4"] == "October 2026, repeat run"
    assert {names["x1"], names["x2"]} == {"October 2026", "October 2026, run 2"}


def test_no_cost_or_rules_only_result_reaches_the_pages(runs, tmp_path):
    """Decision 79, checked on what a viewer could download, not only on what is drawn."""
    out = export(offline(runs, tmp_path), tmp_path / "site")
    for p in [*out.glob("*.*"), *out.glob("data/*.json")]:
        text = p.read_text(encoding="utf-8")
        for word in (
            "cost_usd",
            "no-llm",
            "cap-usd",
            "low_cost",
            "low-cost tier",
            "semiannual-free",
            "Free path",
            "free mode",
            "Model spend",
            "API key",
        ):
            assert word not in text, (p.name, word)


def test_a_recorded_figure_check_is_shown_as_recorded():
    """Every figure the run counted is on the page, and only the recorded miss is flagged."""
    run = RUNS / "claude5"
    if not run.exists():
        pytest.skip("tracked runs not present")
    cio = run_bundle(run)["cio"]
    items = [i for s in cio["memo"] + cio["beyond_memo"] for i in s["items"]]
    assert sum(len(i["spans"]) for i in items) == cio["grounding"]["checked"]
    missed = [
        i["text"][s["start"] : s["end"]] for i in items for s in i["spans"] if not s["supported"]
    ]
    assert [m.split()[0] for m in missed] == ["1.5"]


def test_the_published_history_never_reads_or_carries_licensed_data(monkeypatch):
    """Decision 84: the page's asset histories are the public build, on any machine."""
    import pandas as pd

    from saa.config import load_config
    from saa.data import history
    from saa.explorer.bundle import public_asset_returns

    class Lake:
        read = []

        def load_catalog(self):
            return {"datasets": {}}

        def has_dataset(self, name):
            return True

        def read_dataset(self, name):
            self.read.append(name)
            return pd.DataFrame()

    seen = {}

    def fake_asset(asset, inputs, config, cutoff, notes):
        seen.update(inputs)
        frame = pd.DataFrame(
            {"date": [pd.Timestamp("2020-01-31")], "asset_id": [asset.id], "ret": [0.01]}
        )
        return frame.assign(source="SPY"), []

    monkeypatch.setattr(history, "_asset_history", fake_asset)
    monkeypatch.setattr("saa.explorer.bundle._PUBLIC_HISTORY", {})
    store = type("S", (), {"lake": Lake()})()
    wide = public_asset_returns(load_config(), store)
    assert len(wide.columns) == 18
    assert not any(n.startswith("wrds/") for n in Lake.read)
    assert all(seen[n] is None for n in seen if n.startswith("wrds/"))

    def licensed(asset, inputs, config, cutoff, notes):
        frame, links = fake_asset(asset, inputs, config, cutoff, notes)
        return frame.assign(source="crsp:mcti[b2ret]"), links

    monkeypatch.setattr(history, "_asset_history", licensed)
    monkeypatch.setattr("saa.explorer.bundle._PUBLIC_HISTORY", {})
    with pytest.raises(RuntimeError, match="licensed"):
        public_asset_returns(load_config(), store)

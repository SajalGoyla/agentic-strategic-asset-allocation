"""The Showcase (decisions 78 and 80): its catalogue, its page, its engine and its reference data.

The engine is JavaScript, so its tests run it under Node against a tracked run's own bundle: with
every agent in place it must reproduce the pipeline's vote tally and the CIO's statistics. They
skip where Node is not installed.
"""

from __future__ import annotations

import json
import shutil
import subprocess

import pytest

from saa.explorer.bundle import (
    RUNS,
    _estimator_table,
    methods_catalogue,
    run_bundle,
    static_bundle,
)
from saa.explorer.server import WEB

REFERENCE = RUNS / "claude4"
CURRENT = RUNS / "claude5"
NODE = shutil.which("node")


def test_the_catalogue_describes_every_method_from_the_code():
    cat = methods_catalogue()
    assert len(cat["pc"]) == 15
    assert all(m["doc"] and m["reference"] for m in cat["pc"])
    assert {e["id"] for e in cat["ensembles"]} == {
        "simple_average",
        "inverse_tracking_error",
        "backtest_sharpe_weighted",
        "meta_optimization",
        "regime_conditional",
        "composite_score",
        "trimmed_mean",
        "single_method",
    }
    assert all(e["doc"] for e in cat["ensembles"])


def test_the_page_loads_its_engine_before_itself_and_is_the_only_one_left():
    html = (WEB / "showcase.html").read_text(encoding="utf-8")
    assert html.index("engine.js") < html.index('src="showcase.js"')
    assert "Agentic Strategic Asset Allocation" in html
    # The explorer and the Agent Studio were folded into this page and removed (decision 80).
    assert {p.name for p in WEB.iterdir()} == {
        "showcase.html",
        "showcase.js",
        "showcase.css",
        "engine.js",
    }


def test_the_page_credits_its_authors_and_the_paper():
    html = (WEB / "showcase.html").read_text(encoding="utf-8")
    assert "Sajal Kumar Goyla" in html and "Shambhawi Bhure" in html
    assert "Ang" in html and "Self-Driving Portfolio" in html


@pytest.mark.skipif(not CURRENT.exists(), reason="tracked runs not present")
def test_the_estimator_table_is_read_back_for_the_covariance_choice():
    """The contract keeps only the chosen matrix, so conditioning comes from the run's report.

    Without it the page can only show forecast error, on which the chosen estimator is fourth of
    five -- the tie-break the agent actually applied would be invisible.
    """
    est = _estimator_table(CURRENT)
    assert {e["method"] for e in est} >= {"ledoit_wolf", "recent_volatility", "regime_conditional"}
    assert all(e["months"] > 0 and e["condition_number"] > 0 for e in est)
    by = {e["method"]: e for e in est}
    # The point the page makes: the lowest-error matrix is the worst conditioned of the five.
    assert by["recent_volatility"]["condition_number"] > by["ledoit_wolf"]["condition_number"]


@pytest.mark.skipif(not CURRENT.exists(), reason="tracked runs not present")
def test_the_covariance_bundle_carries_the_table():
    cov = run_bundle(CURRENT)["covariance"]
    assert cov["method"] == "ledoit_wolf"
    assert {e["method"] for e in cov["estimators"]} >= {e["method"] for e in cov["validation"]}


def test_every_macro_series_and_asset_class_reaches_the_reference_lists():
    """The page lists them whether or not a data lake is present; only the charts need one."""
    ref = static_bundle()
    series, assets = ref["series_reference"], ref["asset_reference"]
    assert len([s for s in series if not s["evaluation_only"]]) == 62
    assert len(assets) == 18
    assert all(s["id"] and s["name"] and s["dimension"] for s in series)
    assert all(a["id"] and a["name"] and a["group"] for a in assets)


def _engine(script: str, payload: dict) -> dict:
    engine = (WEB / "engine.js").as_posix()
    code = f"const E = require({json.dumps(engine)}); const P = JSON.parse(require('fs').readFileSync(0, 'utf8'));\n{script}"
    out = subprocess.run(
        [NODE, "-e", code], input=json.dumps(payload), capture_output=True, text=True, timeout=60
    )
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


@pytest.mark.skipif(NODE is None, reason="node is not installed")
@pytest.mark.skipif(not REFERENCE.exists(), reason="tracked runs not present")
def test_the_engine_reproduces_the_runs_vote_and_cio():
    b = run_bundle(REFERENCE)
    bench = static_bundle()["benchmark"]
    got = _engine(
        """
        const com = P.b.committee, all = new Set(com.candidates.map(c => c.id));
        const t = E.recount(com, all);
        const C = E.covariance(P.b.covariance), mu = Object.fromEntries(P.b.cma.map(a => [a.asset, a.final_pct]));
        const s = E.stats(P.b.cio.weights, {C, mu, rf: mu.cash, bench: P.bench});
        const fewer = E.recount(com, new Set([...all].filter(i => i !== 'resampled_efficient_frontier')));
        console.log(JSON.stringify({points: t.points, shortlist: t.shortlist, composite: t.composite, stats: s, fewer: fewer.shortlist}));
        """,
        {"b": b, "bench": bench},
    )
    com = b["committee"]
    assert got["shortlist"] == com["shortlist"]
    for c in com["candidates"]:
        assert got["points"][c["id"]] == c["vote"]["points"]
        assert got["composite"][c["id"]] == pytest.approx(c["vote"]["composite"], abs=1e-5)
    assert got["stats"]["return_pct"] == pytest.approx(b["cio"]["return_pct"], abs=1e-3)
    assert got["stats"]["vol_pct"] == pytest.approx(b["cio"]["vol_pct"], abs=1e-3)
    assert got["stats"]["te_pct"] == pytest.approx(b["cio"]["te_pct"], abs=0.01)
    # Removing the vote's winner reshuffles the shortlist but keeps three families on it.
    assert "resampled_efficient_frontier" not in got["fewer"] and len(got["fewer"]) == 5


@pytest.mark.skipif(NODE is None, reason="node is not installed")
@pytest.mark.skipif(not REFERENCE.exists(), reason="tracked runs not present")
def test_an_edit_is_compared_with_the_blend_before_the_policy_repair():
    """Otherwise any edit at all would look as if it lowered volatility below the floor."""
    b = run_bundle(REFERENCE)
    got = _engine(
        "console.log(JSON.stringify(E.baseline(P.b, P.bench)));",
        {"b": b, "bench": static_bundle()["benchmark"]},
    )
    assert got["vol_pct"] == pytest.approx(
        b["cio"]["repair"]["unrepaired_volatility_pct"], abs=0.01
    )


@pytest.mark.skipif(NODE is None, reason="node is not installed")
def test_the_page_script_parses_under_node():
    """A syntax error would leave the page blank, and nothing else here would catch it."""
    for name in ("showcase.js", "engine.js"):
        out = subprocess.run(
            [NODE, "--check", (WEB / name).as_posix()], capture_output=True, text=True, timeout=60
        )
        assert out.returncode == 0, out.stderr

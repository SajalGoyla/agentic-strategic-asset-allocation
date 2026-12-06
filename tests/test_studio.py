"""The Agent Studio (decision 77): its catalogue, its pages, and its what-if engine.

The engine is JavaScript, so its tests run it under Node against a tracked run's own bundle:
with every agent in place it must reproduce the pipeline's vote tally and the CIO's statistics.
They skip where Node is not installed.
"""

from __future__ import annotations

import json
import shutil
import subprocess

import pytest

from saa.explorer.bundle import RUNS, methods_catalogue, run_bundle, static_bundle
from saa.explorer.server import WEB

REFERENCE = RUNS / "claude4"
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


def test_the_studio_page_loads_its_engine_before_itself():
    html = (WEB / "studio.html").read_text(encoding="utf-8")
    assert html.index("studio-engine.js") < html.index('src="studio.js"')
    assert 'href="explorer.html' in html


def _engine(script: str, payload: dict) -> dict:
    engine = (WEB / "studio-engine.js").as_posix()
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
def test_the_n8n_export_chains_one_command_node_per_agent():
    got = _engine(
        """
        const w = E.n8n({steps: ['data', 'macro', 'cio'], names: {data: 'Data', macro: 'Macro', cio: 'CIO'},
          positions: {data: [0, 0], macro: [1, 1], cio: [2, 2]}, asOf: '2026-10-01', runId: 'x-n8n', free: true});
        console.log(JSON.stringify(w));
        """,
        {},
    )
    names = [n["name"] for n in got["nodes"]]
    assert names == ["Start", "Data", "Macro", "CIO"]
    assert got["connections"]["Start"]["main"][0][0]["node"] == "Data"
    assert got["connections"]["Macro"]["main"][0][0]["node"] == "CIO"
    macro = next(n for n in got["nodes"] if n["name"] == "Macro")
    assert macro["type"] == "n8n-nodes-base.executeCommand"
    assert "--from macro --to macro" in macro["parameters"]["command"]
    assert "--no-llm" in macro["parameters"]["command"]


def test_the_showcase_shares_the_engine_and_links_the_other_views():
    html = (WEB / "showcase.html").read_text(encoding="utf-8")
    assert html.index("studio-engine.js") < html.index('src="showcase.js"')
    assert 'href="studio.html"' in html and 'href="explorer.html' in html

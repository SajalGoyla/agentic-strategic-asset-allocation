"""The dashboard (project plan §7): loaders, figures, and the Streamlit app end to end.

Runs on the tracked `results/runs/claude3`, so it needs no data lake. Skips without the optional
`viz` dependencies (`uv sync --extra viz`).
"""

from __future__ import annotations

import pytest

pytest.importorskip("plotly")

from saa.viz import data, figures  # noqa: E402

RUN = data.RUNS / "claude3"
pytestmark = pytest.mark.skipif(not RUN.exists(), reason="results/runs/claude3 is not checked out")


@pytest.fixture(scope="module")
def view():
    return data.RunView(RUN)


def test_the_tracked_runs_are_listed():
    assert "claude3" in data.list_runs()


def test_the_cma_table_has_every_asset_and_the_judged_value(view):
    table = view.cma_table()
    assert table["asset"].nunique() == 18
    final = table.drop_duplicates("asset").set_index("asset")["final_pct"]
    assert final["us_large_cap"] == pytest.approx(7.47, abs=0.01)


def test_capital_flows_add_up_to_the_final_allocation(view):
    flows = data.flows(view)
    final = view.decision().body.final_weights
    by_asset = flows.groupby("target")["value"].sum()
    for asset, weight in final.items():
        assert by_asset.get(asset, 0.0) == pytest.approx(weight, abs=2e-3)


@pytest.mark.parametrize(
    "build",
    [
        lambda v: figures.macro_scorecard(v),
        lambda v: figures.regime_timeline(v.regime_history()),
        lambda v: figures.cma_comparison(v.cma_table()),
        lambda v: figures.capital_flow(data.flows(v)),
        lambda v: figures.vote_tally(v.tally()),
        lambda v: figures.allocation_vs_benchmark(
            v.decision().body.final_weights, {"us_large_cap": 0.6}
        ),
    ],
)
def test_every_figure_builds_with_data(view, build):
    fig = build(view)
    assert fig.data and fig.layout.title.text


def test_the_app_renders_every_tab_without_an_exception():
    testing = pytest.importorskip("streamlit.testing.v1")
    app = testing.AppTest.from_file(str(data.PROJECT_ROOT / "src" / "saa" / "viz" / "app.py"))
    app.run(timeout=120)
    assert not app.exception
    assert len(app.tabs) == 7

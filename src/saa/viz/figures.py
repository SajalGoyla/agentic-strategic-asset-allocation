"""Plotly figures for the dashboard (the project plan's §7 visualisation layer).

Pure functions from loaded run data to figures, so they are testable without a browser and
reusable in a notebook or the final report. One colour per role, kept consistent across views:
the recommendation, the benchmark, and everything else.
"""

from __future__ import annotations

import pandas as pd
import plotly.graph_objects as go

from saa.contracts.evaluation import BENCHMARK, EQUAL_WEIGHT, RECOMMENDATION

REC = "#2563eb"  # the CIO's recommendation
BENCH = "#9ca3af"  # the 60/30/10 benchmark
OTHER = "#f59e0b"
POS, NEG = "#16a34a", "#dc2626"
LAYOUT = dict(margin=dict(l=10, r=10, t=40, b=10), template="plotly_white", height=420)


def macro_scorecard(view) -> go.Figure:
    """The four dimension scores of §3.2, with the regime call in the title."""
    body = view.macro().body
    dims = [d.dimension for d in body.scores.dimensions]
    scores = [d.score for d in body.scores.dimensions]
    j = body.judgment
    fig = go.Figure(
        go.Bar(
            x=scores,
            y=dims,
            orientation="h",
            marker_color=[POS if s >= 0 else NEG for s in scores],
            text=[f"{s:+.2f}" for s in scores],
            textposition="outside",
        )
    )
    fig.update_layout(
        title=f"Regime: {j.regime.value} (confidence {j.confidence_score:.2f}, recession "
        f"{j.recession_probability.low_pct:.0f}-{j.recession_probability.high_pct:.0f}%)",
        xaxis=dict(range=[-1, 1], title="score (-1 to +1)", zeroline=True),
        **LAYOUT,
    )
    return fig


def regime_timeline(history: pd.DataFrame) -> go.Figure:
    colours = {"expansion": POS, "late_cycle": OTHER, "recession": NEG, "recovery": REC}
    fig = go.Figure()
    for regime, colour in colours.items():
        sub = history[history["regime"] == regime]
        fig.add_trace(
            go.Scatter(
                x=sub.index,
                y=sub["confidence"],
                mode="markers",
                name=regime,
                marker=dict(color=colour, size=5),
            )
        )
    fig.update_layout(
        title="Regime label and confidence by month", yaxis_title="confidence", **LAYOUT
    )
    return fig


def cma_comparison(table: pd.DataFrame) -> go.Figure:
    """Every candidate method per asset, the judge's final CMA, and the hard [min, max] range."""
    avail = table[table["available"]]
    fig = go.Figure()
    for method, sub in avail.groupby("method"):
        fig.add_trace(
            go.Scatter(
                x=sub["estimate_pct"],
                y=sub["asset"],
                mode="markers",
                name=method,
                marker=dict(size=8, opacity=0.6),
            )
        )
    final = table.drop_duplicates("asset")
    fig.add_trace(
        go.Scatter(
            x=final["final_pct"],
            y=final["asset"],
            mode="markers",
            name="judged CMA",
            marker=dict(symbol="diamond", size=13, color="black"),
        )
    )
    fig.update_layout(
        title="CMA candidates and the judge's selection",
        xaxis_title="expected return, % a year",
        height=max(420, 28 * final.shape[0]),
        margin=LAYOUT["margin"],
        template=LAYOUT["template"],
    )
    return fig


def allocation_vs_benchmark(final: dict[str, float], benchmark: dict[str, float]) -> go.Figure:
    assets = sorted(set(final) | set(benchmark), key=lambda a: -final.get(a, 0.0))
    fig = go.Figure(
        [
            go.Bar(
                name="recommendation",
                x=assets,
                y=[100 * final.get(a, 0) for a in assets],
                marker_color=REC,
            ),
            go.Bar(
                name="60/30/10 benchmark",
                x=assets,
                y=[100 * benchmark.get(a, 0) for a in assets],
                marker_color=BENCH,
            ),
        ]
    )
    fig.update_layout(
        barmode="group",
        title="Final allocation against the benchmark",
        yaxis_title="weight, %",
        **LAYOUT,
    )
    return fig


def capital_flow(flows: pd.DataFrame) -> go.Figure:
    """Sankey from the candidates the CIO blended to the asset classes it holds."""
    sources = list(dict.fromkeys(flows["source"]))
    targets = list(dict.fromkeys(flows["target"]))
    labels = sources + targets
    index = {name: i for i, name in enumerate(labels)}
    fig = go.Figure(
        go.Sankey(
            node=dict(
                label=labels,
                pad=12,
                thickness=14,
                color=[OTHER] * len(sources) + [REC] * len(targets),
            ),
            link=dict(
                source=[index[s] for s in flows["source"]],
                target=[index[t] for t in flows["target"]],
                value=(100 * flows["value"]).round(3).tolist(),
            ),
        )
    )
    fig.update_layout(
        title="Capital flow: candidate methods to asset classes (% of portfolio)",
        height=640,
        margin=LAYOUT["margin"],
    )
    return fig


def vote_tally(tally) -> go.Figure:
    rows = sorted(tally.rows, key=lambda r: r.rank)
    fig = go.Figure(
        go.Bar(
            x=[r.composite for r in rows],
            y=[r.agent_id for r in rows],
            orientation="h",
            marker_color=[REC if r.agent_id in tally.shortlist else BENCH for r in rows],
            text=[f"{r.vote_points} pts" for r in rows],
        )
    )
    fig.update_layout(
        title="Peer vote: composite score (shortlist in blue)",
        yaxis=dict(autorange="reversed"),
        **LAYOUT,
    )
    return fig


def stress_bars(body) -> go.Figure:
    by = {(o.scenario, o.portfolio): o.return_pct for o in body.outcomes}
    names = [s.name for s in body.scenarios]
    fig = go.Figure(
        [
            go.Bar(
                name="recommendation",
                x=names,
                y=[by.get((n, RECOMMENDATION)) for n in names],
                marker_color=REC,
            ),
            go.Bar(
                name="benchmark",
                x=names,
                y=[by.get((n, BENCHMARK)) for n in names],
                marker_color=BENCH,
            ),
            go.Bar(
                name="1/N",
                x=names,
                y=[by.get((n, EQUAL_WEIGHT)) for n in names],
                marker_color=OTHER,
            ),
        ]
    )
    fig.update_layout(
        barmode="group",
        title="Stress scenarios: return over the window or shock",
        yaxis_title="%",
        **LAYOUT,
    )
    return fig


def evaluation_bars(body, horizon: int) -> go.Figure:
    rows = [o for o in body.outcomes if o.horizon_months == horizon]
    rows.sort(key=lambda o: -o.return_pct)
    colour = {RECOMMENDATION: REC, BENCHMARK: BENCH}
    fig = go.Figure(
        go.Bar(
            x=[o.portfolio for o in rows],
            y=[o.return_pct for o in rows],
            marker_color=[colour.get(o.portfolio, OTHER) for o in rows],
            text=[f"DD {o.max_drawdown_pct:.0f}%" for o in rows],
        )
    )
    n = rows[0].months_observed if rows else 0
    fig.update_layout(
        title=f"Realised return after the as-of date ({n} months, annualised)",
        yaxis_title="%",
        **LAYOUT,
    )
    return fig


def backtest_excess(per_date: list[dict]) -> go.Figure:
    frame = pd.DataFrame(per_date)
    fig = go.Figure(
        go.Bar(
            x=frame["as_of"],
            y=frame["excess_return_pct"],
            marker_color=[POS if v > 0 else NEG for v in frame["excess_return_pct"]],
            hovertext=frame["method"],
        )
    )
    fig.update_layout(
        title="Recommendation minus benchmark, annualised return by as-of date",
        yaxis_title="pp",
        **LAYOUT,
    )
    return fig


def backtest_scatter(per_date: list[dict]) -> go.Figure:
    frame = pd.DataFrame(per_date)
    fig = go.Figure(
        [
            go.Scatter(
                x=frame["bench_vol_pct"],
                y=frame["bench_return_pct"],
                mode="markers",
                name="benchmark",
                marker_color=BENCH,
            ),
            go.Scatter(
                x=frame["rec_vol_pct"],
                y=frame["rec_return_pct"],
                mode="markers",
                name="recommendation",
                marker_color=REC,
            ),
        ]
    )
    fig.update_layout(
        title="Realised return against realised volatility, per window",
        xaxis_title="volatility, %",
        yaxis_title="return, %",
        **LAYOUT,
    )
    return fig

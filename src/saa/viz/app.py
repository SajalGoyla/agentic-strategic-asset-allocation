"""The dashboard: `uv run saa-dashboard` (or `streamlit run src/saa/viz/app.py`).

The project plan's §7 visualisation layer -- macro scorecard, capital-flow diagram, CMA method
comparison and board-memo viewer -- plus the Phase 4 views: stress tests, the out-of-sample
evaluation and the backtests. It reads only the tracked `results/` folder (or a run folder
given in the sidebar), never the data lake.
"""

from __future__ import annotations

from pathlib import Path

import pandas as pd
import streamlit as st

from saa.viz import data, figures

st.set_page_config(page_title="Agentic SAA", layout="wide")


def _benchmark() -> dict[str, float]:
    from saa.config import load_config
    from saa.skills.portfolio_construction.analysis import benchmark_weights

    w = benchmark_weights(load_config())
    return {k: float(v) for k, v in w.items() if v > 0}


def sidebar() -> data.RunView | None:
    st.sidebar.title("Agentic SAA")
    runs = data.list_runs()
    custom = st.sidebar.text_input("…or a run folder", value="")
    if custom:
        root = Path(custom)
    elif runs:
        root = data.RUNS / st.sidebar.selectbox("Run", runs)
    else:
        st.sidebar.warning("No finished runs under results/runs.")
        return None
    if not (root / "cio" / "cio_decision.json").exists():
        st.sidebar.error(f"{root} has no cio/cio_decision.json")
        return None
    view = data.RunView(root)
    header = view.decision().header
    st.sidebar.caption(
        f"as of {header.as_of} · IPS {header.ips_version} ({header.ips_status}) · "
        f"model spend ${view.cost_usd():.2f}"
    )
    return view


def overview(view: data.RunView) -> None:
    d = view.decision().body
    c = st.columns(5)
    c[0].metric("Expected return", f"{d.expected_return_pct:.2f}%")
    c[1].metric("Volatility", f"{d.expected_volatility_pct:.2f}%")
    c[2].metric("Sharpe", f"{d.sharpe_ratio:.2f}")
    c[3].metric("Effective assets", f"{d.effective_n:.1f}" if d.effective_n else "-")
    c[4].metric(
        "Tracking error",
        f"{d.ex_ante_tracking_error_pct:.2f}%" if d.ex_ante_tracking_error_pct else "-",
    )
    st.caption(
        f"CIO ensemble: **{d.ensemble_method.value}** · IPS compliant: "
        f"**{d.ips_compliance.compliant}**"
        + (
            f" · repaired by {d.policy_repair.kind.value} "
            f"({d.policy_repair.asset_turnover_pct:.1f}% of the portfolio)"
            if d.policy_repair
            else ""
        )
    )
    st.plotly_chart(
        figures.allocation_vs_benchmark(d.final_weights, _benchmark()), use_container_width=True
    )
    if d.escalations:
        st.warning("\n".join(f"- {e}" for e in d.escalations))


def macro_tab(view: data.RunView) -> None:
    if not view.exists("macro", "macro-view.json"):
        st.info("This run has no macro view.")
        return
    st.plotly_chart(figures.macro_scorecard(view), use_container_width=True)
    j = view.macro().body.judgment
    if j.regime_qualifier:
        st.markdown(f"**{j.regime_qualifier}**")
    st.markdown(j.narrative)
    if view.exists("macro", "regime_history.json"):
        st.plotly_chart(figures.regime_timeline(view.regime_history()), use_container_width=True)


def cma_tab(view: data.RunView) -> None:
    table = view.cma_table()
    if table.empty:
        st.info("This run has no judged CMAs.")
        return
    st.plotly_chart(figures.cma_comparison(table), use_container_width=True)
    asset = st.selectbox("Asset", sorted(table["asset"].unique()))
    sub = table[table["asset"] == asset]
    st.dataframe(
        sub[["method", "estimate_pct", "confidence", "available", "judge_weight"]],
        hide_index=True,
        use_container_width=True,
    )
    st.markdown(f"**Final CMA {sub['final_pct'].iloc[0]:.2f}%** ({sub['selection'].iloc[0]})")
    st.markdown(sub["rationale"].iloc[0])


def flow_tab(view: data.RunView) -> None:
    flows = data.flows(view)
    if not flows.empty:
        st.plotly_chart(figures.capital_flow(flows), use_container_width=True)
    tally = view.tally()
    if tally is not None:
        st.plotly_chart(figures.vote_tally(tally), use_container_width=True)
    proposals = view.proposals()
    if proposals:
        st.dataframe(
            pd.DataFrame(
                [
                    {
                        "agent": a,
                        "return %": p.expected_return_pct,
                        "vol %": p.expected_volatility_pct,
                        "Sharpe": p.sharpe_ratio,
                        "eff. N": p.effective_n,
                        "IPS": p.ips_compliance.compliant,
                    }
                    for a, p in proposals.items()
                ]
            ),
            hide_index=True,
            use_container_width=True,
        )


def memo_tab(view: data.RunView) -> None:
    memo = view.report("board_memo.md")
    if memo:
        st.markdown(memo)
    else:
        d = view.decision().body
        st.markdown(d.board_memo.recommendation)


def phase4_tab(view: data.RunView) -> None:
    stress = view.stress()
    if stress is not None:
        st.plotly_chart(figures.stress_bars(stress), use_container_width=True)
    else:
        st.info("No stress tests for this run: `uv run saa-skill stress --run-id <run>`.")
    evaluation = view.evaluation()
    if evaluation is not None and evaluation.outcomes:
        horizons = sorted({o.horizon_months for o in evaluation.outcomes})
        h = st.selectbox("Horizon (months)", horizons)
        st.plotly_chart(figures.evaluation_bars(evaluation, h), use_container_width=True)
    elif evaluation is not None:
        st.info(evaluation.note or "Nothing to evaluate yet.")


def backtest_tab() -> None:
    names = data.list_backtests()
    if not names:
        st.info("No backtests under results/backtests.")
        return
    name = st.selectbox("Backtest", names)
    summary = data.backtest_summary(name)
    horizon = st.radio("Window", list(summary["horizons"]), horizontal=True)
    block = summary["horizons"][horizon]
    s = block["summary"]
    if not s.get("dates"):
        st.info("No complete windows.")
        return
    c = st.columns(4)
    c[0].metric("Windows", s["dates"])
    c[1].metric("Beat the benchmark", f"{s['rec_beats_bench_return_share']:.0%}")
    c[2].metric("Mean excess return", f"{s['mean_excess_return_pct']:+.2f}pp")
    c[3].metric(
        "Mean Sharpe (vs bench)", f"{s['rec_mean_sharpe']:.2f} ({s['bench_mean_sharpe']:.2f})"
    )
    st.plotly_chart(figures.backtest_excess(block["per_date"]), use_container_width=True)
    st.plotly_chart(figures.backtest_scatter(block["per_date"]), use_container_width=True)
    if block["league"]:
        st.dataframe(pd.DataFrame(block["league"]), hide_index=True, use_container_width=True)


def main() -> None:
    view = sidebar()
    tabs = st.tabs(
        [
            "Overview",
            "Macro",
            "CMAs",
            "Capital flow & vote",
            "Board memo",
            "Stress & out-of-sample",
            "Backtests",
        ]
    )
    if view is not None:
        with tabs[0]:
            overview(view)
        with tabs[1]:
            macro_tab(view)
        with tabs[2]:
            cma_tab(view)
        with tabs[3]:
            flow_tab(view)
        with tabs[4]:
            memo_tab(view)
        with tabs[5]:
            phase4_tab(view)
    with tabs[6]:
        backtest_tab()


main()

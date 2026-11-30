"""Phase 4: the free paths through stages 1-2, `saa-run`, evaluation, stress and `saa-backtest`.

No network and no API key. The evaluation and stress tests use a duck-typed store so they can
put returns after the as-of date, which no other stage may read.
"""

from __future__ import annotations

import json

import numpy as np
import pandas as pd
import pytest

from saa import backtest, orchestrate
from saa.agents.cio import run_cio
from saa.agents.cma_judge import agent as judge_agent
from saa.agents.macro import agent as macro_agent
from saa.contracts import read
from saa.contracts.evaluation import (
    BENCHMARK,
    EQUAL_WEIGHT,
    RECOMMENDATION,
    EvaluationBody,
    Outcome,
    ScenarioDefinition,
    ScenarioKind,
)
from saa.run import RunContext
from saa.skills.evaluation import analysis as evaluation
from saa.skills.evaluation.analysis import Portfolio
from saa.skills.stress import analysis as stress
from tests.test_cio import full_run  # noqa: F401  (module fixture: every stage before the CIO)
from tests.test_cma_judge import ASSET, seed_asset
from tests.test_cma_judge import run as judge_run  # noqa: F401

IDS3 = ["a", "b", "c"]


# ------------------------------------------------------------------------------ free stage 1
def test_the_free_macro_view_is_the_rule_based_call(tmp_config, macro_store, tmp_path):
    result = macro_agent.run(
        config=tmp_config,
        store=macro_store,
        out_dir=tmp_path / "macro",
        pipeline_run_id="free",
        no_llm=True,
    )
    view = read("macro_view", result.paths["view"])
    assert view.header.produced_by.value == "script"
    assert not view.header.model_calls
    j = view.body.judgment
    assert j.regime.value == str(result.panel.regimes.iloc[-1])
    assert j.confidence_score == pytest.approx(float(result.panel.confidence.iloc[-1]))
    low, high = macro_agent.FALLBACK_RECESSION_PCT[j.regime.value]
    assert (j.recession_probability.low_pct, j.recession_probability.high_pct) == (low, high)
    assert "no model" in j.narrative.lower() or "--no-llm" in j.narrative
    assert read("regime_history", result.paths["history"]).body.months


# ------------------------------------------------------------------------------ free stage 2
def test_the_free_cma_judge_accepts_the_auto_blend(judge_run, tmp_config):  # noqa: F811
    seed_asset(judge_run)
    result = judge_agent.run_cma_judge(
        judge_run, config=tmp_config, assets=[ASSET], workers=1, no_llm=True
    )
    assert not result.failed and result.judged[ASSET].cost_usd == 0.0
    out = read("cma", judge_run.path("cma", asset_id=ASSET))
    assert out.header.produced_by.value == "script" and not out.header.model_calls
    assert out.body.judgment.selection.value == "auto_blend"
    assert out.body.expected_return_pct == pytest.approx(7.9)  # the fixture's auto-blend
    assert out.body.judgment.weights == {judge_agent.CmaMethodId.AUTO_BLEND: 1.0}


# ----------------------------------------------------------------------------------- saa-run
def test_stage_commands_carry_the_run_and_the_free_flag(tmp_path):
    root = tmp_path / "r"
    common = dict(run_id="r", as_of="2008-06-30", root=root, run_dir=str(root))
    macro = orchestrate.stage_argv("macro", no_llm=True, cap_usd=None, **common)
    assert macro[:1] == ["macro"] and "--out" in macro and "--no-llm" in macro
    methods = orchestrate.stage_argv("cma-methods", no_llm=True, cap_usd=None, **common)
    assert "--regime-history" in methods and "--no-llm" not in methods  # a skill: always free
    assert str(root / "macro" / "regime_history.json") in methods
    paid = orchestrate.stage_argv("cro", no_llm=False, cap_usd=2.5, **common)
    assert paid[-2:] == ["--cap-usd", "2.5000"] and "--no-llm" not in paid


def test_run_cost_sums_every_recorded_call(tmp_path):
    (tmp_path / "x").mkdir()
    for i, cost in enumerate([0.5, 0.25]):
        payload = {"header": {"model_calls": [{"cost_usd": cost}]}, "body": {}}
        (tmp_path / "x" / f"{i}.json").write_text(json.dumps(payload), encoding="utf-8")
    (tmp_path / "x" / "broken.json").write_text("{", encoding="utf-8")
    assert orchestrate.run_cost(tmp_path) == pytest.approx(0.75)


def test_saa_run_stops_at_a_failure_but_not_at_a_failed_check(monkeypatch, tmp_path):
    calls: list[str] = []

    def program(argv):
        calls.append(argv[0])
        return {"cma-validate": 1, "pc": 2}.get(argv[0], 0)

    monkeypatch.setattr("saa.agents.cli.main", program)
    monkeypatch.setattr("saa.skills.cli.main", program)
    result = orchestrate.run_pipeline(
        as_of="2008-06-30", run_id="r", run_dir=str(tmp_path / "r"), no_llm=True
    )
    assert calls[-1] == "pc" and "cro" not in calls  # stopped at the failing stage
    assert "covariance" in calls  # went past the failed cma-validate check
    assert not result.ok


def test_saa_run_resumes_from_a_stage(monkeypatch, tmp_path):
    calls: list[str] = []
    monkeypatch.setattr("saa.agents.cli.main", lambda argv: calls.append(argv[0]) or 0)
    monkeypatch.setattr("saa.skills.cli.main", lambda argv: calls.append(argv[0]) or 0)
    orchestrate.run_pipeline(
        as_of="2008-06-30", run_id="r", run_dir=str(tmp_path), no_llm=True, start="vote", stop="cio"
    )
    assert calls == ["vote", "revise", "cio"]


def test_saa_run_stops_when_the_budget_is_spent(monkeypatch, tmp_path):
    monkeypatch.setattr(orchestrate, "run_cost", lambda root: 5.0)
    monkeypatch.setattr("saa.agents.cli.main", lambda argv: pytest.fail("must not run"))
    result = orchestrate.run_pipeline(
        as_of="2008-06-30", run_id="r", run_dir=str(tmp_path), cap_usd=5.0, start="macro"
    )
    assert result.steps[0].returncode == 3 and not result.ok


# --------------------------------------------------------------------------------- evaluation
def monthly(values, start="2020-01-31") -> pd.DataFrame:
    idx = pd.date_range(start, periods=len(values), freq="ME")
    return pd.DataFrame(values, index=idx, columns=IDS3)


def test_an_outcome_compounds_and_checks_the_ips(config):
    # 1% a month on every asset: 12.68% a year, no volatility, no drawdown.
    returns = monthly([[0.01, 0.01, 0.01]] * 12)
    p = Portfolio("x", pd.Series([0.5, 0.3, 0.2], index=IDS3), 7.0, 8.0)
    cpi = pd.Series(
        100.0 * 1.002 ** np.arange(14), index=pd.date_range("2019-12-31", periods=14, freq="ME")
    )
    o = evaluation.outcome(p, returns, None, cpi, 12, config)
    assert o.complete and o.months_observed == 12
    assert o.return_pct == pytest.approx(100 * (1.01**12 - 1))
    assert o.max_drawdown_pct == 0.0 and o.volatility_pct == pytest.approx(0.0, abs=1e-9)
    assert o.real_return_pct == pytest.approx(100 * (1.01**12 / 1.002**12 - 1), rel=1e-6)
    assert o.ips_volatility_ok is False  # 0% is below the 8% floor
    assert o.ips_drawdown_ok is True and o.ips_return_ok is True


def test_a_short_window_is_to_date_and_skips_the_annual_checks(config):
    returns = monthly([[0.02, -0.01, 0.0]] * 5)
    p = Portfolio("x", pd.Series([1.0, 0.0, 0.0], index=IDS3))
    o = evaluation.outcome(p, returns, None, pd.Series(dtype=float), 12, config)
    assert not o.complete and o.months_observed == 5
    assert o.ips_volatility_ok is None and o.ips_return_ok is None
    assert evaluation.outcome(p, returns.iloc[:2], None, pd.Series(dtype=float), 12, config) is None


class FakeStore:
    """The two calls evaluation and stress make, over 18 assets and 1994-2026."""

    def __init__(self, ids):
        idx = pd.date_range("1994-01-31", "2026-09-30", freq="ME")
        rng = np.random.default_rng(0)
        self.returns = pd.DataFrame(
            rng.normal(0.005, 0.03, size=(len(idx), len(ids))), index=idx, columns=ids
        )
        self.cpi = pd.DataFrame({"CPIAUCSL": 100 * 1.002 ** np.arange(len(idx))}, index=idx)

    def asset_returns(self, ids=None, **kw):
        return self.returns[list(ids)] if ids is not None else self.returns

    def macro(self, series_id, **kw):
        return self.cpi

    def provenance(self):
        return {}


@pytest.fixture(scope="module")
def decided_run(full_run):  # noqa: F811
    run, stage, labels, cfg = full_run
    run_cio(run, None, config=cfg, llm=None, stage=stage, regime_labels=labels)
    return run, cfg


def test_the_evaluation_reads_only_months_after_the_as_of_date(decided_run):
    run, cfg = decided_run
    ids = [a.id for a in cfg.universe.assets]
    store = FakeStore(ids)
    later = RunContext.create(cfg, as_of="2024-12-31", run_id="r", root=run.root)
    body = evaluation.evaluate_run(later, store, cfg, horizons=(12, 36))
    names = {o.portfolio for o in body.outcomes}
    assert {RECOMMENDATION, BENCHMARK, EQUAL_WEIGHT} <= names
    rec = next(o for o in body.outcomes if o.portfolio == RECOMMENDATION and o.horizon_months == 12)
    after = store.returns[store.returns.index > pd.Timestamp("2024-12-31")].iloc[:12]
    w = pd.Series(read("cio_decision", run.path("cio_decision")).body.final_weights)
    expected = evaluation.backtest_returns(w.reindex(ids).fillna(0.0), after)
    assert rec.return_pct == pytest.approx(100 * (float((1 + expected).prod()) - 1))
    rec36 = next(
        o for o in body.outcomes if o.portfolio == RECOMMENDATION and o.horizon_months == 36
    )
    assert rec36.complete is False and rec36.months_observed == 21  # 2025-01 to 2026-09
    paths = evaluation.write_outputs(body, later, {})
    assert read("evaluation", paths[0]).body.outcomes


def test_a_current_run_has_nothing_to_evaluate_yet(decided_run):
    run, cfg = decided_run
    store = FakeStore([a.id for a in cfg.universe.assets])
    current = RunContext.create(cfg, as_of="2026-09-15", run_id="r", root=run.root)
    body = evaluation.evaluate_run(current, store, cfg)
    assert not body.outcomes and "nothing to evaluate" in body.note


# ------------------------------------------------------------------------------------ stress
def test_the_stress_config_loads_and_names_real_assets(config):
    scenarios = stress.load_scenarios(config)
    kinds = {s.kind for s in scenarios}
    assert kinds == {ScenarioKind.HISTORICAL, ScenarioKind.HYPOTHETICAL}
    assert {"global_financial_crisis", "covid_crash", "inflation_shock_2022"} <= {
        s.name for s in scenarios
    }


def test_a_hypothetical_shock_is_the_weighted_move():
    p = Portfolio("x", pd.Series([0.5, 0.5, 0.0], index=IDS3))
    s = ScenarioDefinition(
        name="s",
        kind=ScenarioKind.HYPOTHETICAL,
        description="d",
        shocks_pct={"a": -20},
        default_pct=2,
    )
    assert stress.hypothetical_outcome(p, s).return_pct == pytest.approx(0.5 * -20 + 0.5 * 2)


def test_a_historical_window_replays_the_returns():
    returns = monthly([[-0.10, 0.0, 0.0], [0.05, 0.0, 0.0], [0.0, 0.0, 0.0]])
    p = Portfolio("x", pd.Series([1.0, 0.0, 0.0], index=IDS3))
    s = ScenarioDefinition(
        name="s",
        kind=ScenarioKind.HISTORICAL,
        description="d",
        start=returns.index[0].date(),
        end=returns.index[1].date(),
    )
    o = stress.historical_outcome(p, s, returns)
    assert o.return_pct == pytest.approx(100 * (0.9 * 1.05 - 1))
    assert o.max_drawdown_pct == pytest.approx(-10.0)
    early = s.model_copy(update={"start": pd.Timestamp("1990-01-31").date()})
    assert stress.historical_outcome(p, early, returns) is None  # before the panel starts


def test_stress_covers_every_portfolio_and_scenario(decided_run):
    run, cfg = decided_run
    store = FakeStore([a.id for a in cfg.universe.assets])
    body = stress.stress_run(run, store, cfg)
    assert {(RECOMMENDATION, "covid_crash"), (BENCHMARK, "stagflation")} <= {
        (o.portfolio, o.scenario) for o in body.outcomes
    }
    assert "recommendation - benchmark" in stress.render_report(body)


# ------------------------------------------------------------------------------ saa-backtest
def test_backtest_dates_are_month_ends_at_the_step():
    d = backtest.dates_between("2001-06-30", "2002-06-30", 6)
    assert [x.isoformat() for x in d] == ["2001-06-30", "2001-12-31", "2002-06-30"]


def _fake_run(tmp_config, root, as_of, rec, bench):
    run = RunContext.create(tmp_config, as_of=as_of, run_id=root.name, root=root)
    outcomes = [
        Outcome(
            portfolio=name,
            horizon_months=12,
            months_observed=12,
            complete=True,
            return_pct=ret,
            volatility_pct=vol,
            max_drawdown_pct=dd,
            sharpe=sh,
            forecast_volatility_pct=8.0,
            ips_drawdown_ok=dd >= -25,
        )
        for name, (ret, vol, dd, sh) in ((RECOMMENDATION, rec), (BENCHMARK, bench))
    ]
    body = EvaluationBody(
        as_of=as_of,
        data_end=as_of,
        recommendation_method="composite_score",
        rebalance_months=3,
        outcomes=outcomes,
    )
    run.write("evaluation", "evaluation", body)


def test_the_backtest_summary_counts_wins_and_breaches(tmp_config, tmp_path, monkeypatch):
    monkeypatch.setattr(backtest, "results_dir", lambda name: tmp_path / "out" / name)
    a, b = tmp_path / "runs" / "bt-a", tmp_path / "runs" / "bt-b"
    _fake_run(tmp_config, a, "2008-06-30", (-10.0, 12.0, -20.0, -0.5), (-15.0, 15.0, -30.0, -0.8))
    _fake_run(tmp_config, b, "2010-06-30", (5.0, 8.0, -5.0, 0.6), (7.0, 9.0, -6.0, 0.7))
    out = backtest.summarize("t", [a, b])
    summary = json.loads((out / "summary.json").read_text(encoding="utf-8"))["horizons"]["12"]
    stats = summary["summary"]
    assert stats["dates"] == 2
    assert stats["rec_beats_bench_return_share"] == pytest.approx(0.5)
    assert stats["mean_excess_return_pct"] == pytest.approx((5.0 - 2.0) / 2)
    assert stats["bench_dd_breach_share"] == pytest.approx(0.5)
    assert stats["rec_dd_breach_share"] == pytest.approx(0.0)
    assert "Recommendation beat the benchmark" in (out / "summary.md").read_text(encoding="utf-8")


# ------------------------------------------------------------------ regime stress (Phase 4)
def test_a_forced_regime_relabels_the_latest_month_everywhere(tmp_config, macro_store, tmp_path):
    result = macro_agent.run(
        config=tmp_config,
        store=macro_store,
        out_dir=tmp_path / "macro",
        pipeline_run_id="stress",
        no_llm=True,
        force_regime="recession",
    )
    view = read("macro_view", result.paths["view"]).body.judgment
    assert view.regime.value == "recession"
    assert view.confidence_score == pytest.approx(macro_agent.FORCED_CONFIDENCE)
    history = read("regime_history", result.paths["history"]).body.months
    assert history[-1].regime.value == "recession"


def test_a_forced_regime_needs_the_free_path(tmp_config, macro_store, tmp_path):
    with pytest.raises(ValueError, match="free path"):
        macro_agent.run(
            config=tmp_config, store=macro_store, out_dir=tmp_path, force_regime="recession"
        )
    with pytest.raises(ValueError, match="free path"):
        orchestrate.run_pipeline(
            as_of="2026-10-01", run_id="r", run_dir=str(tmp_path), force_regime="recession"
        )


def test_downstream_stages_read_the_runs_own_regime_history(tmp_config, macro_store, tmp_path):
    from saa.agents.cli import _regime_labels

    macro_agent.run(
        config=tmp_config,
        store=macro_store,
        out_dir=tmp_path / "run" / "macro",
        pipeline_run_id="r",
        no_llm=True,
        force_regime="recovery",
    )
    run = RunContext.create(tmp_config, run_id="r", root=tmp_path / "run")
    labels = _regime_labels(macro_store, tmp_config, run.as_of, run)
    assert labels.iloc[-1] == "recovery"


def test_compare_reports_run_to_run_variation_on_tracked_runs(tmp_path, monkeypatch):
    """Decision 72: claude3 and claude4 share a date; both pass the acceptance checks."""
    from saa import backtest
    from saa.config import PROJECT_ROOT

    runs = [PROJECT_ROOT / "results" / "runs" / r for r in ("claude3", "claude4")]
    if not all((r / "cio" / "cio_decision.json").exists() for r in runs):
        pytest.skip("tracked runs not present")
    monkeypatch.setattr(backtest, "results_dir", lambda name: tmp_path / name)
    out = backtest.compare("repeat", runs)
    data = json.loads((out / "compare.json").read_text(encoding="utf-8"))
    assert all(r["acceptable"] for r in data["runs"])
    pair = data["pairs"][0]
    assert pair["same_ensemble"] and pair["holdings_different_pct"] < 10

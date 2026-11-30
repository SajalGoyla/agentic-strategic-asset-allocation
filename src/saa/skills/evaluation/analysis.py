"""Evaluation skill: what a run's recommendation did after its as-of date (Phase 4).

Every other stage reads only data available on ``as_of``. This one deliberately reads the
months after it, to answer the question the paper leaves open: did the recommendation beat the
60/30/10 benchmark out of sample, and did it stay inside the IPS? The portfolios are held at
their weights with the CRO's quarterly rebalancing, so the realised numbers are comparable with
the backtest each candidate was scored on. Deterministic; no LLM.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass
from datetime import date
from pathlib import Path

import numpy as np
import pandas as pd

from saa.config import Config
from saa.contracts.base import Producer
from saa.contracts.evaluation import (
    BENCHMARK,
    EQUAL_WEIGHT,
    EVALUATION_CONTRACT,
    RECOMMENDATION,
    EvaluationBody,
    Outcome,
)
from saa.contracts.registry import read
from saa.data.store import DataStore
from saa.ips import real_return_pct
from saa.run import RunContext
from saa.skills.historical_analysis.metrics import max_drawdown
from saa.skills.risk.analysis import REBALANCE_MONTHS, backtest_returns

log = logging.getLogger(__name__)

AGENT = "evaluation"
REPORT = "evaluation.md"
HORIZONS = (12, 36, 60)
MIN_MONTHS = 3  # below this a window says nothing; it is left out
INFLATION_SERIES_FALLBACK = "CPIAUCSL"


@dataclass(frozen=True)
class Portfolio:
    name: str
    weights: pd.Series
    forecast_return_pct: float | None = None
    forecast_volatility_pct: float | None = None


def _benchmark(config: Config) -> pd.Series:
    from saa.skills.portfolio_construction.analysis import benchmark_weights

    return benchmark_weights(config)


def _forecast(run: RunContext, weights: pd.Series) -> tuple[float | None, float | None]:
    """Ex-ante return and volatility of ``weights`` from the run's own CMAs and matrix."""
    cov_path = run.path("covariance")
    if not cov_path.exists():
        return None, None
    cov = read("covariance", cov_path).body
    ids = cov.asset_ids
    sigma = np.asarray(cov.matrix)
    w = weights.reindex(ids).fillna(0.0).to_numpy(dtype=float)
    vol = 100 * float(np.sqrt(max(float(w @ sigma @ w), 0.0)))
    mus = []
    for asset in ids:
        path = run.path("cma", asset_id=asset)
        if not path.exists():
            return None, vol
        mus.append(read("cma", path).body.expected_return_pct)
    return float(w @ np.asarray(mus)), vol


def run_portfolios(run: RunContext, config: Config) -> list[Portfolio]:
    """The recommendation, the IPS benchmark, 1/N over the 18 assets, and every candidate (the
    revised version where the shortlist revised)."""
    decision_path = run.path("cio_decision")
    if not decision_path.exists():
        raise FileNotFoundError(f"{decision_path} not found; run the CIO stage first")
    decision = read("cio_decision", decision_path).body
    ids = [a.id for a in config.universe.assets]
    out = [
        Portfolio(
            RECOMMENDATION,
            pd.Series(decision.final_weights, dtype="float64").reindex(ids).fillna(0.0),
            decision.expected_return_pct,
            decision.expected_volatility_pct,
        )
    ]
    bench = _benchmark(config).reindex(ids).fillna(0.0)
    out.append(Portfolio(BENCHMARK, bench, *_forecast(run, bench)))
    ew = pd.Series(1.0 / len(ids), index=ids)
    out.append(Portfolio(EQUAL_WEIGHT, ew, *_forecast(run, ew)))
    pc_dir = run.root / "pc"
    if pc_dir.exists():
        for agent_dir in sorted(p for p in pc_dir.iterdir() if p.is_dir()):
            agent = agent_dir.name
            revised = run.path("pc_proposal", agent_id=agent, revision=True)
            path = revised if revised.exists() else run.path("pc_proposal", agent_id=agent)
            if not path.exists():
                continue
            body = read("pc_proposal", path).body
            out.append(
                Portfolio(
                    agent,
                    pd.Series(body.weights, dtype="float64").reindex(ids).fillna(0.0),
                    body.expected_return_pct,
                    body.expected_volatility_pct,
                )
            )
    return out


def _inflation_pct(cpi: pd.Series, window: pd.DatetimeIndex) -> float | None:
    """Annualised CPI inflation over the months of ``window``."""
    if cpi.empty or len(window) == 0:
        return None
    monthly = cpi.resample("ME").last().dropna()
    start = window[0] - pd.offsets.MonthEnd(1)
    end = window[-1]
    if start not in monthly.index or end not in monthly.index:
        before = monthly[monthly.index <= start]
        after = monthly[monthly.index <= end]
        if before.empty or after.empty:
            return None
        level0, level1 = float(before.iloc[-1]), float(after.iloc[-1])
    else:
        level0, level1 = float(monthly.loc[start]), float(monthly.loc[end])
    return 100 * ((level1 / level0) ** (12.0 / len(window)) - 1)


def outcome(
    p: Portfolio,
    returns: pd.DataFrame,
    cash: pd.Series | None,
    cpi: pd.Series,
    horizon: int,
    config: Config,
    rebalance_months: int = REBALANCE_MONTHS,
) -> Outcome | None:
    window = returns.iloc[:horizon]
    n = len(window)
    if n < MIN_MONTHS:
        return None
    series = backtest_returns(p.weights, window, rebalance_months=rebalance_months)
    growth = float((1 + series).prod())
    ann = 100 * (growth ** (12.0 / n) - 1)
    vol = 100 * float(series.std(ddof=1) * np.sqrt(12)) if n > 1 else 0.0
    dd = 100 * max_drawdown(series).depth
    sharpe = None
    if cash is not None and n > 1:
        excess = series - cash.reindex(series.index).fillna(0.0)
        sd = float(excess.std(ddof=1))
        sharpe = float(excess.mean() * 12 / (sd * np.sqrt(12))) if sd > 0 else None
    inflation = _inflation_pct(cpi, window.index)
    real = real_return_pct(ann, inflation) if inflation is not None else None
    objectives = config.ips.objectives
    full_year = n >= 12
    return Outcome(
        portfolio=p.name,
        horizon_months=horizon,
        months_observed=n,
        complete=n >= horizon,
        return_pct=ann,
        volatility_pct=vol,
        max_drawdown_pct=dd,
        sharpe=sharpe,
        real_return_pct=real,
        forecast_return_pct=p.forecast_return_pct,
        forecast_volatility_pct=p.forecast_volatility_pct,
        ips_volatility_ok=(
            objectives.volatility.min_pct <= vol <= objectives.volatility.max_pct
            if full_year
            else None
        ),
        ips_drawdown_ok=dd >= objectives.max_drawdown.limit_pct,
        ips_return_ok=(
            real >= objectives.return_.min_pct if (full_year and real is not None) else None
        ),
    )


def evaluate_run(
    run: RunContext,
    store: DataStore,
    config: Config,
    *,
    horizons: tuple[int, ...] = HORIZONS,
) -> EvaluationBody:
    """Every portfolio of the run over every horizon after ``run.as_of``."""
    portfolios = run_portfolios(run, config)
    decision = read("cio_decision", run.path("cio_decision")).body
    ids = [a.id for a in config.universe.assets]
    # Deliberately no as_of: this is the one stage that looks past it.
    panel = store.asset_returns(ids).dropna(how="any")
    after = panel[panel.index > pd.Timestamp(run.as_of)]
    cash_id = next((a.id for a in config.universe.assets if a.group == "cash"), None)
    cash = after[cash_id] if cash_id in after.columns else None
    series_id = config.ips.objectives.return_.inflation_series or INFLATION_SERIES_FALLBACK
    try:
        cpi = store.macro(series_id)[series_id].dropna()
    except (KeyError, FileNotFoundError):
        cpi = pd.Series(dtype="float64")
    data_end = panel.index[-1].date() if len(panel) else run.as_of
    body = EvaluationBody(
        as_of=run.as_of,
        data_end=data_end,
        recommendation_method=decision.ensemble_method.value,
        rebalance_months=REBALANCE_MONTHS,
    )
    if len(after) < MIN_MONTHS:
        body.note = (
            f"only {len(after)} month(s) of returns after {run.as_of}; nothing to evaluate yet"
        )
        return body
    for horizon in horizons:
        for p in portfolios:
            result = outcome(p, after, cash, cpi, horizon, config)
            if result is not None:
                body.outcomes.append(result)
        if len(after) < horizon:
            break  # longer horizons would repeat the same to-date window
    return body


# --------------------------------------------------------------------------- outputs
def _row(o: Outcome) -> str:
    def f(v, fmt="{:.2f}"):
        return "-" if v is None else fmt.format(v)

    ok = {True: "yes", False: "NO", None: "-"}
    return (
        f"| {o.portfolio} | {f(o.forecast_return_pct)} | {o.return_pct:.2f} | "
        f"{f(o.forecast_volatility_pct)} | {o.volatility_pct:.2f} | {o.max_drawdown_pct:.1f} | "
        f"{f(o.sharpe)} | {f(o.real_return_pct)} | {ok[o.ips_volatility_ok]} | "
        f"{ok[o.ips_drawdown_ok]} | {ok[o.ips_return_ok]} |"
    )


def render_report(body: EvaluationBody) -> str:
    lines = [
        f"# Out-of-sample evaluation, as of {body.as_of}",
        "",
        f"Returns after the as-of date through {body.data_end}, each portfolio held at its "
        f"weights and rebalanced every {body.rebalance_months} months. The CIO chose the "
        f"`{body.recommendation_method}` ensemble. Percent, annualised; drawdown is the worst "
        "peak-to-trough inside the window.",
        "",
    ]
    if body.note:
        lines += [f"_{body.note}_", ""]
    for horizon in sorted({o.horizon_months for o in body.outcomes}):
        rows = [o for o in body.outcomes if o.horizon_months == horizon]
        n = rows[0].months_observed
        label = f"{horizon} months" if rows[0].complete else f"to date ({n} of {horizon} months)"
        order = {RECOMMENDATION: 0, BENCHMARK: 1, EQUAL_WEIGHT: 2}
        rows.sort(key=lambda o: (order.get(o.portfolio, 3), o.portfolio))
        lines += [
            f"## {label}",
            "",
            "| portfolio | forecast return | return | forecast vol | vol | max DD | Sharpe | "
            "real return | IPS vol | IPS DD | IPS return |",
            "|---|---|---|---|---|---|---|---|---|---|---|",
            *[_row(o) for o in rows],
            "",
        ]
    return "\n".join(lines) + "\n"


def write_outputs(body: EvaluationBody, run: RunContext, provenance: dict) -> list[Path]:
    report = run.write_report(render_report(body), REPORT)
    path = run.write(
        EVALUATION_CONTRACT,
        AGENT,
        body,
        produced_by=Producer.SCRIPT,
        provenance=provenance,
        report_path=report,
    )
    return [path, report]


def headline(body: EvaluationBody) -> dict[str, float | int | bool | None | date | str]:
    """The recommendation against the benchmark at the longest complete horizon (or to date)."""
    if not body.outcomes:
        return {"as_of": body.as_of, "months": 0}
    horizons = sorted({o.horizon_months for o in body.outcomes})
    complete = [
        h for h in horizons if all(o.complete for o in body.outcomes if o.horizon_months == h)
    ]
    h = complete[-1] if complete else horizons[-1]
    by = {o.portfolio: o for o in body.outcomes if o.horizon_months == h}
    rec, bench = by.get(RECOMMENDATION), by.get(BENCHMARK)
    if rec is None or bench is None:
        return {"as_of": body.as_of, "months": 0}
    return {
        "as_of": body.as_of,
        "method": body.recommendation_method,
        "horizon_months": h,
        "months": rec.months_observed,
        "rec_return_pct": rec.return_pct,
        "bench_return_pct": bench.return_pct,
        "excess_return_pct": rec.return_pct - bench.return_pct,
        "rec_vol_pct": rec.volatility_pct,
        "bench_vol_pct": bench.volatility_pct,
        "rec_dd_pct": rec.max_drawdown_pct,
        "bench_dd_pct": bench.max_drawdown_pct,
        "rec_sharpe": rec.sharpe,
        "bench_sharpe": bench.sharpe,
        "rec_forecast_vol_pct": rec.forecast_volatility_pct,
        "rec_ips_drawdown_ok": rec.ips_drawdown_ok,
        "bench_ips_drawdown_ok": bench.ips_drawdown_ok,
    }

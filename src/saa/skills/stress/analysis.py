"""Stress skill: a run's portfolios under historical crises and hypothetical shocks (Phase 4).

The plan's Phase 4 asks for "stress scenarios". Two kinds, from ``config/stress.yaml``:

- **Historical windows** replay the actual monthly returns of the 18 asset classes over a
  crisis -- 2008, 2020, 2022 and seven others -- with the portfolio held at its weights and
  rebalanced quarterly. A window after the run's as-of date is a what-if applied to today's
  weights, not a forecast.
- **Hypothetical shocks** apply a one-step percent move per asset class: an equity crash,
  stagflation, a 200bp rate rise, and stocks and bonds falling together.

The portfolios are the run's own (recommendation, benchmark, 1/N and every candidate), so the
table says how the deliberation changed crisis behaviour relative to the 60/30/10 benchmark.
Deterministic; no LLM.
"""

from __future__ import annotations

import logging
from pathlib import Path

import pandas as pd
import yaml

from saa.config import Config
from saa.contracts.base import Producer
from saa.contracts.evaluation import (
    BENCHMARK,
    EQUAL_WEIGHT,
    RECOMMENDATION,
    STRESS_CONTRACT,
    ScenarioDefinition,
    ScenarioKind,
    ScenarioOutcome,
    StressBody,
)
from saa.data.store import DataStore
from saa.run import RunContext
from saa.skills.evaluation.analysis import Portfolio, run_portfolios
from saa.skills.historical_analysis.metrics import max_drawdown
from saa.skills.risk.analysis import REBALANCE_MONTHS, backtest_returns

log = logging.getLogger(__name__)

AGENT = "stress"
REPORT = "stress.md"


def load_scenarios(config: Config, path: Path | str | None = None) -> list[ScenarioDefinition]:
    path = Path(path) if path is not None else config.config_dir / "stress.yaml"
    raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    known = {a.id for a in config.universe.assets}
    out = []
    for item in raw.get("historical", []):
        out.append(ScenarioDefinition(kind=ScenarioKind.HISTORICAL, **item))
    for item in raw.get("hypothetical", []):
        unknown = sorted(set(item.get("shocks_pct", {})) - known)
        if unknown:
            raise ValueError(f"stress.yaml {item['name']}: unknown assets {unknown}")
        out.append(ScenarioDefinition(kind=ScenarioKind.HYPOTHETICAL, **item))
    names = [s.name for s in out]
    if len(names) != len(set(names)):
        raise ValueError("stress.yaml has duplicate scenario names")
    return out


def historical_outcome(
    p: Portfolio, scenario: ScenarioDefinition, returns: pd.DataFrame
) -> ScenarioOutcome | None:
    start, end = pd.Timestamp(scenario.start), pd.Timestamp(scenario.end)
    window = returns[(returns.index >= start) & (returns.index <= end)]
    if window.empty or window.index[0] > start + pd.offsets.MonthEnd(1):
        return None  # the window starts before the panel does
    series = backtest_returns(p.weights, window, rebalance_months=REBALANCE_MONTHS)
    return ScenarioOutcome(
        scenario=scenario.name,
        kind=ScenarioKind.HISTORICAL,
        portfolio=p.name,
        return_pct=100 * (float((1 + series).prod()) - 1),
        max_drawdown_pct=100 * max_drawdown(series).depth,
    )


def hypothetical_outcome(p: Portfolio, scenario: ScenarioDefinition) -> ScenarioOutcome:
    shocks = pd.Series(scenario.shocks_pct, dtype="float64").reindex(p.weights.index)
    shocks = shocks.fillna(scenario.default_pct)
    w = p.weights / p.weights.sum()
    return ScenarioOutcome(
        scenario=scenario.name,
        kind=ScenarioKind.HYPOTHETICAL,
        portfolio=p.name,
        return_pct=float((w * shocks).sum()),
    )


def stress_run(
    run: RunContext,
    store: DataStore,
    config: Config,
    scenarios: list[ScenarioDefinition] | None = None,
) -> StressBody:
    scenarios = scenarios if scenarios is not None else load_scenarios(config)
    portfolios = run_portfolios(run, config)
    ids = [a.id for a in config.universe.assets]
    # Every month on record: a crisis after the as-of date is a what-if, not information used.
    returns = store.asset_returns(ids).dropna(how="any")
    body = StressBody(as_of=run.as_of, scenarios=scenarios)
    for s in scenarios:
        for p in portfolios:
            if s.kind is ScenarioKind.HISTORICAL:
                result = historical_outcome(p, s, returns)
            else:
                result = hypothetical_outcome(p, s)
            if result is not None:
                body.outcomes.append(result)
    return body


def render_report(body: StressBody, *, show: tuple[str, ...] | None = None) -> str:
    show = show or (RECOMMENDATION, BENCHMARK, EQUAL_WEIGHT)
    by = {(o.scenario, o.portfolio): o for o in body.outcomes}
    lines = [
        f"# Stress tests, as of {body.as_of}",
        "",
        "Historical windows replay actual returns with quarterly rebalancing (return over the "
        "window; worst drawdown inside it). Hypothetical shocks are one-step moves from "
        "`config/stress.yaml`. Percent.",
        "",
        "| scenario | kind | " + " | ".join(show) + " | recommendation - benchmark |",
        "|---|---|" + "---|" * len(show) + "---|",
    ]
    for s in body.scenarios:
        cells = []
        for name in show:
            o = by.get((s.name, name))
            cells.append("-" if o is None else f"{o.return_pct:.1f}")
        rec, bench = by.get((s.name, RECOMMENDATION)), by.get((s.name, BENCHMARK))
        diff = "-" if rec is None or bench is None else f"{rec.return_pct - bench.return_pct:+.1f}"
        lines.append(f"| {s.name} | {s.kind.value} | " + " | ".join(cells) + f" | {diff} |")
    lines += ["", "## Scenarios", ""]
    for s in body.scenarios:
        span = f" ({s.start} to {s.end})" if s.start else ""
        lines.append(f"- **{s.name}**{span}: {s.description}")
    return "\n".join(lines) + "\n"


def write_outputs(body: StressBody, run: RunContext, provenance: dict) -> list[Path]:
    report = run.write_report(render_report(body), REPORT)
    path = run.write(
        STRESS_CONTRACT,
        AGENT,
        body,
        produced_by=Producer.SCRIPT,
        provenance=provenance,
        report_path=report,
    )
    return [path, report]

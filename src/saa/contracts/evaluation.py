"""Phase 4 contracts: what a recommendation did after its as-of date, and how it fares under
stress. Both are written by scripts from a finished run; neither feeds back into a decision.

`evaluation.json` is the out-of-sample test the paper could not give (§5.1: "using LLMs ...
make clean out-of-sample backtests impossible" for a model trained on the period). It reads
returns *after* ``as_of`` -- the only contract allowed to -- and carries aggregates only, never
the return series (the licensed-data rule in CLAUDE.md).

`stress.json` replays historical windows and applies hypothetical shocks to the same
portfolios. A historical window can lie after the run's as-of date: it is a what-if applied to
the weights, not a forecast.
"""

from __future__ import annotations

from datetime import date
from enum import StrEnum

from pydantic import Field

from saa.contracts.base import AgentOutput, Contract

EVALUATION_CONTRACT = "evaluation"
EVALUATION_FILENAME = "evaluation.json"
STRESS_CONTRACT = "stress"
STRESS_FILENAME = "stress.json"

RECOMMENDATION = "recommendation"
BENCHMARK = "benchmark"
EQUAL_WEIGHT = "equal_weight_18"


class Outcome(Contract):
    """One portfolio over one horizon after the as-of date. Percent, annualised, except the
    drawdown (peak to trough over the window) and the ratio."""

    portfolio: str
    horizon_months: int = Field(gt=0)
    # Fewer than ``horizon_months`` when the data ends first; the horizon is then "to date".
    months_observed: int = Field(ge=0)
    complete: bool
    return_pct: float
    volatility_pct: float
    max_drawdown_pct: float
    # Excess over realised cash (the cash asset's own returns), per unit of volatility.
    sharpe: float | None = None
    # Nominal less realised CPI inflation over the same months (Fisher-exact).
    real_return_pct: float | None = None
    # What the run said ex ante, for the forecast-vs-realised comparison.
    forecast_return_pct: float | None = None
    forecast_volatility_pct: float | None = None
    # The IPS's hard limits, checked on what happened. None where the window is too short.
    ips_volatility_ok: bool | None = None
    ips_drawdown_ok: bool | None = None
    ips_return_ok: bool | None = None


class EvaluationBody(Contract):
    as_of: date
    # The last month of returns the evaluation could see.
    data_end: date
    recommendation_method: str
    rebalance_months: int
    outcomes: list[Outcome] = Field(default_factory=list)
    note: str | None = None


class ScenarioKind(StrEnum):
    HISTORICAL = "historical"
    HYPOTHETICAL = "hypothetical"


class ScenarioOutcome(Contract):
    scenario: str
    kind: ScenarioKind
    portfolio: str
    # Cumulative return over the window (historical) or the instantaneous shock (hypothetical).
    return_pct: float
    # Worst peak-to-trough inside a historical window; None for a one-step shock.
    max_drawdown_pct: float | None = None


class ScenarioDefinition(Contract):
    name: str
    kind: ScenarioKind
    description: str
    start: date | None = None
    end: date | None = None
    # Hypothetical shocks: percent move per asset; assets not named move by ``default_pct``.
    shocks_pct: dict[str, float] = Field(default_factory=dict)
    default_pct: float = 0.0


class StressBody(Contract):
    as_of: date
    scenarios: list[ScenarioDefinition]
    outcomes: list[ScenarioOutcome] = Field(default_factory=list)


Evaluation = AgentOutput[EvaluationBody]
Stress = AgentOutput[StressBody]

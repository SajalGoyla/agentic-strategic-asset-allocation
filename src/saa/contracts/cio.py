"""The CIO agent's decision and board memo (Ang et al. 2026 §3.6, §4.4).

"The CIO-agent receives the strategy review output ... and constructs the final recommended
allocation operating as a LLM-as-judge. In addition to being able to choose a given portfolio
method, it has access to several ensemble techniques."

§4.4 gives the scoring rubric explicitly: "scores each of the 21 PC methods on six
dimensions -- backtest Sharpe (25%), IPS compliance (15%), diversification (15%), regime fit
(20%), estimation robustness (15%), and CMA utilization (10%)".

§3.6 also sets out what the memo must cover, so ``BoardMemoBody`` has a field per required
section rather than one free-text blob -- a memo missing its IPS compliance statement should
fail validation, not review.
"""

from __future__ import annotations

from enum import StrEnum

from pydantic import Field, model_validator

from saa.contracts.base import WEIGHT_SUM_TOL, AgentOutput, Contract, IpsCompliance

DECISION_CONTRACT = "cio_decision"
DECISION_FILENAME = "cio_decision.json"

# §4.4's six dimensions and their weights.
SCORE_WEIGHTS = {
    "backtest_sharpe": 0.25,
    "ips_compliance": 0.15,
    "diversification": 0.15,
    "regime_fit": 0.20,
    "estimation_robustness": 0.15,
    "cma_utilization": 0.10,
}


class EnsembleMethod(StrEnum):
    """§3.6's seven combination techniques, plus picking a single method outright."""

    SINGLE_METHOD = "single_method"
    SIMPLE_AVERAGE = "simple_average"
    INVERSE_TRACKING_ERROR = "inverse_tracking_error"
    BACKTEST_SHARPE_WEIGHTED = "backtest_sharpe_weighted"
    META_OPTIMIZATION = "meta_optimization"
    REGIME_CONDITIONAL = "regime_conditional"
    COMPOSITE_SCORE = "composite_score"
    TRIMMED_MEAN = "trimmed_mean"


class RepairKind(StrEnum):
    """How an ensemble that breached the IPS was brought inside it (decision 62)."""

    # The candidate mix was shifted, by the least squared change in ensemble weights, until
    # the blend complied: every holding is still some candidate's.
    REWEIGHTED = "reweighted"
    # The fallback: the asset allocation itself was moved to the nearest compliant one.
    ASSET_PROJECTION = "asset_projection"


class PolicyRepair(Contract):
    """What it took to make the chosen ensemble IPS-compliant. Absent when it complied as built.

    The paper publishes a 7.54%-volatility portfolio against an 8-12% band; ours binds hard on
    both sides with no leverage, and averaging lowers volatility, so the repair is ours and is
    recorded rather than hidden.
    """

    kind: RepairKind
    breached: list[str]
    # The ensemble technique's own weights, before any repair.
    recipe_weights: dict[str, float]
    # Half the absolute change in ensemble weights; zero for an asset projection.
    ensemble_weight_moved_pct: float = Field(ge=0.0, le=100.0)
    # One-way turnover between the unrepaired and the repaired asset allocation.
    asset_turnover_pct: float = Field(ge=0.0, le=100.0)
    unrepaired_volatility_pct: float
    unrepaired_max_drawdown_pct: float


class MethodScore(Contract):
    """One PC method scored on the six dimensions. Each score is 0-1."""

    agent_id: str
    backtest_sharpe: float = Field(ge=0.0, le=1.0)
    ips_compliance: float = Field(ge=0.0, le=1.0)
    diversification: float = Field(ge=0.0, le=1.0)
    regime_fit: float = Field(ge=0.0, le=1.0)
    estimation_robustness: float = Field(ge=0.0, le=1.0)
    cma_utilization: float = Field(ge=0.0, le=1.0)
    composite: float = Field(ge=0.0, le=1.0)

    @model_validator(mode="after")
    def _composite_matches_rubric(self) -> MethodScore:
        expected = sum(getattr(self, dim) * w for dim, w in SCORE_WEIGHTS.items())
        if abs(expected - self.composite) > 1e-3:
            raise ValueError(
                f"{self.agent_id}: composite {self.composite:.4f} does not match the §4.4 "
                f"weighted rubric ({expected:.4f})"
            )
        return self


class BoardMemo(Contract):
    """§3.6: "a governance document written for non-technical stakeholders". One field per
    section the paper requires."""

    recommendation: str
    expected_performance_vs_benchmark: str
    macro_rationale: str
    largest_positions: str
    changes_since_last_review: str
    key_risks: list[str]
    rebalancing_plan: str
    ips_compliance_statement: str


class Grounding(Contract):
    """Decision 72: the figures in the CIO's prose checked against its evidence."""

    checked: int  # figures quoted in the rationale, dissents, invalidation list and memo
    unsupported: list[str] = Field(default_factory=list)  # each with a little context

    @property
    def supported_share(self) -> float:
        return 1.0 if self.checked == 0 else 1 - len(self.unsupported) / self.checked


class CioJudgment(Contract):
    """The CIO's LLM half: which compliant ensemble, and the case to the board.

    The ensembles, their weights and every statistic are computed (``skills/ensemble``); the
    agent narrows ``ensemble_method`` to the ensembles that passed the IPS, so the model can
    only choose among allocations it is allowed to recommend.
    """

    ensemble_method: EnsembleMethod
    rationale: str
    dissenting_views: list[str] = Field(default_factory=list)
    invalidation_conditions: list[str]
    board_memo: BoardMemo

    @model_validator(mode="after")
    def _says_when_it_stops_holding(self) -> CioJudgment:
        if not self.invalidation_conditions:
            raise ValueError(
                "§3.6: the CIO must say 'what would cause the portfolio to no longer be valid'"
            )
        return self


class CioDecisionBody(Contract):
    ensemble_method: EnsembleMethod
    # Weight given to each PC agent's portfolio in the ensemble (Exhibit 10).
    ensemble_weights: dict[str, float]
    # The resulting allocation across the 18 asset classes (Exhibit 11).
    final_weights: dict[str, float]

    method_scores: list[MethodScore]

    expected_return_pct: float
    expected_volatility_pct: float
    sharpe_ratio: float
    effective_n: float | None = None
    ex_ante_tracking_error_pct: float | None = None

    ips_compliance: IpsCompliance
    # §3.6: the memo summarises "the recommendation, the reasoning, and the dissenting views".
    dissenting_views: list[str] = Field(default_factory=list)
    # §3.6: "what would cause the portfolio to no longer be valid".
    invalidation_conditions: list[str]
    rationale: str
    board_memo: BoardMemo
    # The IPS escalation rules this decision triggers, evaluated by the script, not the model
    # (decision 53): the first paid run's memo said none fired while one had.
    escalations: list[str] = Field(default_factory=list)
    # How the ensemble was brought inside the IPS, if it was not compliant as built.
    policy_repair: PolicyRepair | None = None
    # Decision 72: how well the prose is grounded (None on the rule-based path, which writes
    # its text from the numbers), and the ensemble the deterministic rule would have chosen, so
    # a reader sees at once whether the model departed from it.
    grounding: Grounding | None = None
    rule_choice: EnsembleMethod | None = None

    @model_validator(mode="after")
    def _weights_and_compliance(self) -> CioDecisionBody:
        for label, weights in (
            ("ensemble_weights", self.ensemble_weights),
            ("final_weights", self.final_weights),
        ):
            total = sum(weights.values())
            if abs(total - 1.0) > WEIGHT_SUM_TOL:
                raise ValueError(f"{label} sum to {total:.6f}, expected 1.0")
            if any(w < 0 for w in weights.values()):
                raise ValueError(f"{label} contains a negative weight")

        if self.ensemble_method == EnsembleMethod.SINGLE_METHOD:
            chosen = [a for a, w in self.ensemble_weights.items() if w > 0]
            if len(chosen) != 1:
                raise ValueError(f"single_method ensemble has {len(chosen)} weighted methods")

        # §3.6: "checking IPS compliance (which is non-negotiable)". The CIO may not ship an
        # allocation that fails a hard rule.
        if not self.ips_compliance.compliant:
            raise ValueError(
                "CIO decision breaches a hard IPS rule, which §3.6 makes non-negotiable: "
                f"{[v.message for v in self.ips_compliance.violations if v.severity == 'hard']}"
            )
        return self


CioDecision = AgentOutput[CioDecisionBody]


ENSEMBLES_CONTRACT = "cio_ensembles"
ENSEMBLES_FILENAME = "cio_ensembles.json"


class EnsembleRecord(Contract):
    """One of the eight blends the CIO chose among, as it was built for this run.

    Only the chosen blend reaches ``cio_decision.json``. The rest were rebuilt by the dashboard
    from whatever data lake the viewer had, so a machine without the licensed history (a hosted
    build) drew different numbers from the run's own (decision 82).
    """

    method: EnsembleMethod
    compliant: bool
    offered: bool  # compliant and within the repair limit, so the CIO could choose it
    score: float | None = None  # six-dimension composite
    candidate_weights: dict[str, float]
    weights: dict[str, float]
    return_pct: float
    vol_pct: float
    te_pct: float | None = None
    drawdown_pct: float | None = None
    effective_n: float | None = None
    sharpe: float
    repair: RepairKind | None = None
    repair_moved_pct: float = 0.0
    violations: list[str] = Field(default_factory=list)
    note: str | None = None


class FailedEnsemble(Contract):
    method: EnsembleMethod
    reason: str


class CioEnsemblesBody(Contract):
    ensembles: list[EnsembleRecord]
    failed: list[FailedEnsemble] = Field(default_factory=list)
    # True when written after the run from a rebuilt CIO stage rather than by the run itself:
    # the blends are recomputed on that day's lake and code, so a figure can differ from the
    # run's own (claude3's chosen composite: 0.788 rebuilt against 0.799 in its memo).
    reconstructed: bool = False


CioEnsembles = AgentOutput[CioEnsemblesBody]

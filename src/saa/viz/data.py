"""What the dashboard reads: a run's contract files, turned into plain frames.

Everything here goes through the contract registry (`read`), so the dashboard validates what it
shows exactly as the pipeline does, and never reads the data lake: a reader with only the
tracked `results/` folder sees every chart.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path

import pandas as pd

from saa.config import PROJECT_ROOT
from saa.contracts.registry import read

RUNS = PROJECT_ROOT / "results" / "runs"
BACKTESTS = PROJECT_ROOT / "results" / "backtests"


def list_runs(root: Path = RUNS) -> list[str]:
    """Runs with a CIO decision, newest first by folder name."""
    if not root.exists():
        return []
    done = [p.name for p in root.iterdir() if (p / "cio" / "cio_decision.json").exists()]
    return sorted(done, reverse=True)


def list_backtests(root: Path = BACKTESTS) -> list[str]:
    if not root.exists():
        return []
    return sorted(p.name for p in root.iterdir() if (p / "summary.json").exists())


@dataclass
class RunView:
    root: Path

    def _path(self, *parts: str) -> Path:
        return self.root.joinpath(*parts)

    def exists(self, *parts: str) -> bool:
        return self._path(*parts).exists()

    # ---- stage 1
    def macro(self):
        return read("macro_view", self._path("macro", "macro-view.json"))

    def regime_history(self) -> pd.DataFrame:
        body = read("regime_history", self._path("macro", "regime_history.json")).body
        return pd.DataFrame([m.model_dump() for m in body.months]).set_index("date")

    # ---- stage 2
    def assets(self) -> list[str]:
        cma = self._path("cma")
        return (
            sorted(p.name for p in cma.iterdir() if (p / "cma.json").exists())
            if cma.exists()
            else []
        )

    def cma_table(self) -> pd.DataFrame:
        """One row per (asset, method): every candidate estimate, the judge's final CMA and
        the weight the judge gave the method."""
        rows = []
        for asset in self.assets():
            methods = read("cma_methods", self._path("cma", asset, "cma_methods.json")).body
            cma = read("cma", self._path("cma", asset, "cma.json")).body
            weights = {m.value: w for m, w in cma.judgment.weights.items()}
            for m in methods.methods:
                rows.append(
                    {
                        "asset": asset,
                        "method": m.method.value,
                        "estimate_pct": m.expected_return_pct,
                        "confidence": m.confidence,
                        "available": m.unavailable_reason is None,
                        "judge_weight": weights.get(m.method.value, 0.0),
                        "final_pct": cma.expected_return_pct,
                        "volatility_pct": cma.volatility_pct,
                        "selection": cma.judgment.selection.value,
                        "rationale": cma.judgment.rationale,
                    }
                )
        return pd.DataFrame(rows)

    # ---- stage 3
    def covariance(self):
        return read("covariance", self._path("pc", "covariance.json")).body

    # ---- stages 4-5
    def proposals(self) -> dict[str, object]:
        """Every candidate's proposal body, the revised one where the shortlist revised."""
        out = {}
        pc = self._path("pc")
        if not pc.exists():
            return out
        for d in sorted(p for p in pc.iterdir() if p.is_dir()):
            revised = d / "pc_proposal-revised.json"
            path = revised if revised.exists() else d / "pc_proposal.json"
            if path.exists():
                out[d.name] = read("pc_proposal", path).body
        return out

    def tally(self):
        path = self._path("review", "vote_tally.json")
        return read("vote_tally", path).body if path.exists() else None

    # ---- stage 6
    def decision(self):
        return read("cio_decision", self._path("cio", "cio_decision.json"))

    def report(self, name: str) -> str | None:
        path = self._path("reports", name)
        return path.read_text(encoding="utf-8") if path.exists() else None

    # ---- Phase 4
    def evaluation(self):
        path = self._path("evaluation", "evaluation.json")
        return read("evaluation", path).body if path.exists() else None

    def stress(self):
        path = self._path("evaluation", "stress.json")
        return read("stress", path).body if path.exists() else None

    def cost_usd(self) -> float:
        total = 0.0
        for path in self.root.rglob("*.json"):
            try:
                header = json.loads(path.read_text(encoding="utf-8")).get("header") or {}
            except (json.JSONDecodeError, OSError):
                continue
            total += sum(float(c.get("cost_usd") or 0.0) for c in header.get("model_calls") or [])
        return total


def flows(view: RunView) -> pd.DataFrame:
    """Capital flow from candidate to asset class: ensemble weight x candidate weight.

    When the CIO's repair projected the assets rather than reweighting the candidates, the
    flows add up to the pre-projection blend; the ``residual`` row carries the difference so
    the diagram still sums to the final allocation.
    """
    decision = view.decision().body
    proposals = view.proposals()
    rows = []
    for agent, share in decision.ensemble_weights.items():
        body = proposals.get(agent)
        if body is None or share <= 0:
            continue
        for asset, w in body.weights.items():
            if w > 0:
                rows.append({"source": agent, "target": asset, "value": share * w})
    frame = pd.DataFrame(rows)
    if frame.empty:
        return frame
    blend = frame.groupby("target")["value"].sum()
    final = pd.Series(decision.final_weights)
    gap = final.reindex(blend.index.union(final.index)).fillna(0.0) - blend.reindex(
        blend.index.union(final.index)
    ).fillna(0.0)
    extra = [
        {"source": "CIO repair", "target": a, "value": float(v)} for a, v in gap.items() if v > 1e-4
    ]
    return pd.concat([frame, pd.DataFrame(extra)], ignore_index=True) if extra else frame


def backtest_summary(name: str, root: Path = BACKTESTS) -> dict:
    return json.loads((root / name / "summary.json").read_text(encoding="utf-8"))

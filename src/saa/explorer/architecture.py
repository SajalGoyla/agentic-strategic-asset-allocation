"""The pipeline's architecture as data: stages, agents, the files between them.

Kept beside the explorer rather than derived from the code because it is a description for a
reader (what each agent is for), not a registry the pipeline runs from. Roles are read from each
agent's own AGENT.md, so they cannot drift from the prompts.
"""

from __future__ import annotations

import re
from pathlib import Path

from saa.contracts.base import Tier
from saa.llm import AGENT_TIERS

AGENTS_DIR = Path(__file__).resolve().parents[1] / "agents"
SKILLS_DIR = Path(__file__).resolve().parents[1] / "skills"

# kind: "llm" for an agent that makes model calls, "script" for a deterministic step.
STAGES = [
    {
        "id": "macro",
        "n": 1,
        "name": "Macro regime",
        "question": "What kind of economy are we in?",
        "agents": [
            {
                "id": "macro",
                "name": "Macro agent",
                "kind": "llm",
                "doc": "macro",
                "skills": ["macro_regime"],
                "contract": "macro-view.json",
            },
        ],
        "out": "macro-view.json",
    },
    {
        "id": "cma",
        "n": 2,
        "name": "Capital market assumptions",
        "question": "What will each of 18 asset classes return?",
        "agents": [
            {
                "id": "cma_methods",
                "name": "CMA methods",
                "kind": "script",
                "doc": None,
                "skills": ["historical_analysis", "cma_methods", "signals"],
                "contract": "cma_methods.json",
            },
            {
                "id": "cma_judge",
                "name": "18 CMA judges",
                "kind": "llm",
                "doc": "cma_judge",
                "skills": ["cma_methods"],
                "contract": "cma.json",
            },
        ],
        "out": "cma.json x 18",
    },
    {
        "id": "covariance",
        "n": 3,
        "name": "Risk model",
        "question": "How do the assets move together?",
        "agents": [
            {
                "id": "covariance",
                "name": "Covariance agent",
                "kind": "llm",
                "doc": "covariance",
                "skills": ["covariance"],
                "contract": "covariance.json",
            },
        ],
        "out": "covariance.json",
    },
    {
        "id": "pc",
        "n": 4,
        "name": "Portfolio construction",
        "question": "What portfolio would each method build?",
        "agents": [
            {
                "id": "pc",
                "name": "15 portfolio agents",
                "kind": "llm",
                "doc": "pc",
                "skills": ["portfolio_construction"],
                "contract": "pc_proposal.json",
            },
            {
                "id": "pc_researcher",
                "name": "PC researcher",
                "kind": "llm",
                "doc": "pc_researcher",
                "skills": ["portfolio_construction"],
                "contract": "pc_research.json",
            },
        ],
        "out": "pc_proposal.json x 15",
    },
    {
        "id": "committee",
        "n": 5,
        "name": "Investment committee",
        "question": "Which candidates survive scrutiny?",
        "agents": [
            {
                "id": "cro",
                "name": "Chief risk officer",
                "kind": "llm",
                "doc": "cro",
                "skills": ["risk"],
                "contract": "cro_report.json",
            },
            {
                "id": "peer_review",
                "name": "Peer reviewers",
                "kind": "llm",
                "doc": "peer_review",
                "skills": ["peer_review"],
                "contract": "peer_review-*.json",
            },
            {
                "id": "vote",
                "name": "Borda vote",
                "kind": "llm",
                "doc": "vote",
                "skills": ["voting", "method_scoring"],
                "contract": "vote_tally.json",
            },
            {
                "id": "revision",
                "name": "Revision (top 5)",
                "kind": "llm",
                "doc": "revision",
                "skills": ["portfolio_construction"],
                "contract": "pc_proposal-revised.json",
            },
        ],
        "out": "vote_tally.json",
    },
    {
        "id": "cio",
        "n": 6,
        "name": "Chief investment officer",
        "question": "What do we recommend to the board?",
        "agents": [
            {
                "id": "cio",
                "name": "CIO agent",
                "kind": "llm",
                "doc": "cio",
                "skills": ["ensemble", "method_scoring", "grounding"],
                "contract": "cio_decision.json",
            },
        ],
        "out": "cio_decision.json + board memo",
    },
]

_ROLE = re.compile(r"\*\*Role:\*\*\s*(.+?)\n\*\*", re.S)


def _role(doc: str | None) -> str | None:
    if doc is None:
        return None
    path = AGENTS_DIR / doc / "AGENT.md"
    if not path.exists():
        return None
    m = _ROLE.search(path.read_text(encoding="utf-8"))
    return " ".join(m.group(1).split()) if m else None


def _skill_summary(skill: str) -> str | None:
    path = SKILLS_DIR / skill / "SKILL.md"
    if not path.exists():
        return None
    for block in path.read_text(encoding="utf-8").split("\n\n")[1:]:
        text = " ".join(block.split())
        if text and not text.startswith("#"):
            return text[:280]
    return None


def architecture() -> dict:
    stages = []
    for stage in STAGES:
        agents = []
        for a in stage["agents"]:
            tier = AGENT_TIERS.get(a["id"])
            agents.append(
                {
                    **a,
                    "role": _role(a["doc"]),
                    "tier": None if tier is None else "opus" if tier is Tier.FLAGSHIP else "sonnet",
                    "skills": [{"id": s, "summary": _skill_summary(s)} for s in a["skills"]],
                }
            )
        stages.append({**stage, "agents": agents})
    return {"stages": stages}

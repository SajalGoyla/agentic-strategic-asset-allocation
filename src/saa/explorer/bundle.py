"""Turn a run folder (and the backtest summaries) into the JSON the explorer draws.

Everything comes from files the pipeline already writes. Two things are recomputed, because no
file holds them: the eight CIO ensembles (only the chosen one is saved) and, for runs made before
decision 72, the grounding of the memo's figures. Both need the data lake; without it the
explorer still shows everything else and says what is missing.
"""

from __future__ import annotations

import json
import logging
from datetime import datetime
from pathlib import Path

import numpy as np
import yaml

from saa.config import PROJECT_ROOT, load_config
from saa.explorer.architecture import architecture
from saa.skills.grounding import evidence_values, quoted_spans

log = logging.getLogger(__name__)

# Bump when the bundle's shape or content changes, so cached bundles are rebuilt.
BUNDLE_VERSION = 6
RUNS = PROJECT_ROOT / "results" / "runs"
BACKTESTS = PROJECT_ROOT / "results" / "backtests"
RUN_NAMES = PROJECT_ROOT / "config" / "run_names.yaml"
MEMO_SECTIONS = [
    ("recommendation", "Recommendation"),
    ("expected_performance_vs_benchmark", "Expected performance against the benchmark"),
    ("macro_rationale", "Macro rationale"),
    ("largest_positions", "Largest positions"),
    ("changes_since_last_review", "Changes since the last review"),
    ("key_risks", "Key risks"),
    ("rebalancing_plan", "Rebalancing plan"),
    ("ips_compliance_statement", "IPS compliance"),
]


def _load(path: Path) -> dict | None:
    if not path.exists():
        return None
    return json.loads(path.read_text(encoding="utf-8"))


def _body(path: Path) -> dict | None:
    d = _load(path)
    return d["body"] if d else None


def signature(root: Path = RUNS) -> str:
    """Changes whenever any run file is added or rewritten: the page polls it."""
    if not root.exists():
        return "0"
    newest, count = 0.0, 0
    for p in root.rglob("*.json"):
        count += 1
        newest = max(newest, p.stat().st_mtime)
    return f"{count}-{newest:.3f}"


def _headers(run_dir: Path) -> list[dict]:
    out = []
    for p in run_dir.rglob("*.json"):
        d = _load(p)
        if d and "header" in d:
            h = d["header"]
            out.append({**h, "_file": p.relative_to(run_dir).as_posix()})
    return out


def run_summary(run_dir: Path) -> dict:
    headers = _headers(run_dir)
    times = [h["generated_at"] for h in headers if h.get("generated_at")]
    has_cio = (run_dir / "cio" / "cio_decision.json").exists()
    has_tally = (run_dir / "review" / "vote_tally.json").exists()
    status = "complete" if has_cio else ("escalated" if has_tally else "partial")
    as_of = headers[0]["as_of"] if headers else None
    return {
        "id": run_dir.name,
        "as_of": as_of,
        "finished": max(times) if times else None,
        "agents": any(h.get("model_calls") for h in headers),
        "status": status,
    }


def list_runs(root: Path = RUNS, *, rule_runs: bool = False) -> list[dict]:
    """The runs the pages show, newest first by when each run's last file was written.

    Only runs made by the LLM agents, unless ``rule_runs``: a ``--no-llm`` run is the owner's own
    analysis, and must not turn up as the latest run in a presentation (decision 79).
    """
    if not root.exists():
        return []
    runs = [run_summary(p) for p in root.iterdir() if p.is_dir() and any(p.rglob("*.json"))]
    runs = [r for r in runs if r["agents"] or rule_runs]
    runs.sort(key=lambda r: r["finished"] or "")
    given = yaml.safe_load(RUN_NAMES.read_text(encoding="utf-8")) if RUN_NAMES.exists() else {}
    used = {given[r["id"]] for r in runs if r["id"] in given}
    for r in runs:
        name = given.get(r["id"])
        if name is None:
            base = datetime.fromisoformat(r["as_of"]).strftime("%B %Y") if r["as_of"] else r["id"]
            name, n = base, 2
            while name in used:
                name, n = f"{base}, run {n}", n + 1
            used.add(name)
        r["name"] = name
    return runs[::-1]


# --------------------------------------------------------------------------- stages
def _stage_timing(headers: list[dict]) -> dict:
    groups = {
        "macro": ("macro/",),
        "cma": ("cma/",),
        "covariance": ("pc/covariance.json",),
        "pc": ("pc/",),
        "committee": ("review/",),
        "cio": ("cio/",),
        "evaluation": ("evaluation/",),
    }
    out = {}
    for stage, prefixes in groups.items():
        # Revisions are written under pc/ but belong to the committee (stage 5).
        revised = lambda f: f.endswith("pc_proposal-revised.json")  # noqa: E731
        hs = [
            h
            for h in headers
            if (h["_file"].startswith(prefixes) or (stage == "committee" and revised(h["_file"])))
            and not (stage == "pc" and (h["_file"] == "pc/covariance.json" or revised(h["_file"])))
        ]
        if not hs:
            continue
        times = sorted(h["generated_at"] for h in hs if h.get("generated_at"))
        calls = [c for h in hs for c in h.get("model_calls", [])]
        models = sorted({c["model"] for c in calls})
        out[stage] = {
            "files": len(hs),
            "first": times[0] if times else None,
            "last": times[-1] if times else None,
            "calls": sum(c.get("attempts") or 1 for c in calls),
            "models": models,
            "producer": sorted({h.get("produced_by") for h in hs}),
        }
    return out


def _macro(run_dir: Path) -> dict | None:
    b = _body(run_dir / "macro" / "macro-view.json")
    if b is None:
        return None
    j = b["judgment"]
    hist = _body(run_dir / "macro" / "regime_history.json")
    return {
        "dimensions": [
            {
                "dimension": d["dimension"],
                "score": d["score"],
                "indicators": [
                    {"name": i.get("name"), "score": i.get("score"), "value": i.get("value")}
                    for i in d.get("indicators", [])
                ],
            }
            for d in b["scores"]["dimensions"]
        ],
        "regime": j["regime"],
        "qualifier": j.get("regime_qualifier"),
        "confidence": j.get("confidence"),
        "confidence_score": j.get("confidence_score"),
        "recession": j.get("recession_probability"),
        "rationales": {r["dimension"]: r["rationale"] for r in j.get("dimension_rationales", [])},
        "key_risks": j.get("key_risks", []),
        "narrative": j.get("narrative"),
        "history": [
            {
                "date": m["date"],
                "regime": m["regime"],
                "confidence": m["confidence"],
                **{
                    k: m.get(k)
                    for k in ("growth", "inflation", "monetary_policy", "financial_conditions")
                },
            }
            for m in (hist or {}).get("months", [])
        ],
    }


def _cma(run_dir: Path, config) -> list[dict]:
    out = []
    for asset in config.universe.assets:
        folder = run_dir / "cma" / asset.id
        methods = _body(folder / "cma_methods.json")
        judged = _body(folder / "cma.json")
        if methods is None:
            continue
        cands = [
            {
                "method": m["method"],
                "pct": m.get("expected_return_pct"),
                "confidence": m.get("confidence"),
                "available": m.get("unavailable_reason") is None,
                "why": m.get("rationale") or m.get("unavailable_reason"),
            }
            for m in methods["methods"]
        ]
        blend = next((c["pct"] for c in cands if c["method"] == "auto_blend"), None)
        j = (judged or {}).get("judgment", {})
        out.append(
            {
                "asset": asset.id,
                "name": asset.name,
                "group": asset.group,
                "vol_pct": methods.get("volatility_pct"),
                "methods": cands,
                "blend_pct": blend,
                "final_pct": (judged or {}).get("expected_return_pct"),
                "range": (judged or {}).get("method_range"),
                "selection": j.get("selection"),
                "confidence": j.get("confidence"),
                "dispersion": j.get("dispersion"),
                "weights": j.get("method_weights", []),
                "rationale": j.get("rationale"),
                "regime_logic": j.get("regime_logic"),
                "valuation": j.get("valuation_context"),
                "signals": j.get("signal_alignment"),
            }
        )
    return out


def _covariance(run_dir: Path) -> dict | None:
    b = _body(run_dir / "pc" / "covariance.json")
    if b is None:
        return None
    cov = np.array(b["matrix"], dtype=float)
    sd = np.sqrt(np.clip(np.diag(cov), 1e-12, None))
    corr = cov / np.outer(sd, sd)
    j = b.get("judgment") or {}
    return {
        "assets": b["asset_ids"],
        "method": b["method"],
        "window_years": b.get("window_years"),
        "shrinkage": b.get("shrinkage"),
        "regime_weights": b.get("regime_weights"),
        "vols_pct": b.get("volatilities_pct"),
        "corr": np.round(corr, 3).tolist(),
        "validation": b.get("validation", []),
        "rationale": j.get("rationale"),
        "what_would_change_it": j.get("what_would_change_it"),
    }


def _proposal(path: Path) -> dict | None:
    b = _body(path)
    if b is None:
        return None
    return {
        "weights": b["weights"],
        "return_pct": b.get("expected_return_pct"),
        "vol_pct": b.get("expected_volatility_pct"),
        "sharpe": b.get("sharpe_ratio"),
        "effective_n": b.get("effective_n"),
        "te_pct": b.get("ex_ante_tracking_error_pct"),
        "compliant": (b.get("ips_compliance") or {}).get("compliant"),
        "violations": [v["message"] for v in (b.get("ips_compliance") or {}).get("violations", [])],
        "rationale": b.get("rationale"),
    }


def _committee(run_dir: Path) -> dict:
    tally = _body(run_dir / "review" / "vote_tally.json")
    rows = {r["agent_id"]: r for r in (tally or {}).get("rows", [])}
    candidates = []
    for folder in sorted((run_dir / "pc").glob("*/")):
        first = _load(folder / "pc_proposal.json")
        if first is None:
            continue
        cro = _body(run_dir / "review" / folder.name / "cro_report.json") or {}
        cj = cro.get("judgment") or {}
        row = rows.get(folder.name, {})
        candidates.append(
            {
                "id": folder.name,
                "method": first["body"].get("method"),
                "category": first["body"].get("category"),
                "proposal": _proposal(folder / "pc_proposal.json"),
                "revised": _proposal(folder / "pc_proposal-revised.json"),
                "risk": {
                    "score": cro.get("risk_score"),
                    "drawdown_pct": cro.get("max_drawdown_pct"),
                    "backtest_sharpe": cro.get("backtest_sharpe"),
                    "components": cro.get("risk_score_components"),
                    "key_risks": cj.get("key_risks", []),
                    "commentary": cj.get("commentary"),
                    "compliant": (cro.get("ips_compliance") or {}).get("compliant"),
                },
                "vote": {
                    "points": row.get("vote_points"),
                    "metric": row.get("metric_score"),
                    "composite": row.get("composite"),
                    "rank": row.get("rank"),
                    "shortlisted": folder.name in (tally or {}).get("shortlist", []),
                },
            }
        )
    reviews = []
    for p in sorted((run_dir / "review").glob("*/peer_review-*.json")):
        b = _body(p)
        reviews.append(
            {
                "reviewer": b["reviewer_agent_id"],
                "reviewed": b["reviewed_agent_id"],
                "kind": b.get("kind"),
                "score": b.get("score"),
                "strengths": b.get("strengths", []),
                "weaknesses": b.get("weaknesses", []),
                "errors": b.get("technical_errors", []),
                "rationale": b.get("rationale"),
            }
        )
    ballots = []
    for p in sorted((run_dir / "review").glob("*/vote.json")):
        b = _body(p)
        ballots.append(
            {
                "voter": b["voter_agent_id"],
                "top": b.get("top_five", []),
                "bottom": b.get("bottom_flag"),
                "rationale": b.get("rationale"),
            }
        )
    return {
        "candidates": candidates,
        "reviews": reviews,
        "ballots": ballots,
        "shortlist": (tally or {}).get("shortlist", []),
        "vote_weight": (tally or {}).get("vote_weight"),
        "metric_weight": (tally or {}).get("metric_weight"),
    }


# --------------------------------------------------------------------------- CIO
def _recompute(run_dir: Path, config, store) -> dict:
    """The ensembles and the CIO's prompt, rebuilt from the run's own files."""
    from saa.agents.cio.agent import cio_prompt, prepare_cio, system_prompt
    from saa.agents.cli import _regime_labels
    from saa.run import RunContext

    as_of = datetime.fromisoformat(run_summary(run_dir)["as_of"]).date()
    run = RunContext.create(config, as_of=as_of, run_id=run_dir.name, root=run_dir)
    try:
        ctx = prepare_cio(
            run,
            store,
            config=config,
            regime_labels=_regime_labels(store, config, run.as_of, run),
        )
    except ValueError as exc:  # the IPS escalation: nothing may be offered
        return {"escalation": str(exc)}
    ensembles = []
    for m, e in ctx.ensembles.items():
        p = e.profile
        ensembles.append(
            {
                "method": m.value,
                "compliant": e.compliant,
                "offered": m in ctx.eligible,
                "score": ctx.composites.get(m),
                "candidate_weights": {k: v for k, v in e.ensemble_weights.items() if v > 1e-6},
                "weights": {k: float(v) for k, v in e.final_weights.items() if v > 1e-6},
                "return_pct": e.expected_return_pct,
                "vol_pct": p.ex_ante_volatility_pct,
                "te_pct": p.ex_ante_tracking_error_pct,
                "drawdown_pct": p.max_drawdown_pct,
                "effective_n": p.effective_n,
                "sharpe": e.sharpe_ratio,
                "repair": e.repair.value if e.repair else None,
                "repair_moved_pct": 100 * e.projection_turnover if e.policy_adjusted else 0.0,
                "violations": [v.message for v in p.compliance.violations],
                "note": e.note,
            }
        )
    failed = [{"method": m.value, "reason": r} for m, r in ctx.failed.items()]
    return {
        "ensembles": ensembles,
        "failed": failed,
        "prompt": cio_prompt(ctx, run, config),
        "system": system_prompt(),
    }


def _recorded_spans(text: str, unsupported: list[str]) -> list[dict]:
    """The figures in ``text``, marked as the run's own check recorded them.

    Rechecking against a rebuilt prompt would flag figures that differ only because the lake has
    been refreshed since the run.
    """
    spans = [{**s, "supported": True} for s in quoted_spans(text, [])]
    for quote in unsupported:
        at = text.find(quote)
        inside = [s for s in spans if at >= 0 and at <= s["start"] < at + len(quote)]
        if inside:  # the quote is the figure with the words around it
            middle = at + len(quote) / 2
            min(inside, key=lambda s: abs((s["start"] + s["end"]) / 2 - middle))["supported"] = (
                False
            )
    return spans


def _cio(run_dir: Path, recomputed: dict | None) -> dict | None:
    d = _load(run_dir / "cio" / "cio_decision.json")
    if d is None:
        return None
    b = d["body"]
    memo = b["board_memo"]
    evidence = None
    if recomputed and "prompt" in recomputed:
        evidence = evidence_values(recomputed["prompt"], recomputed["system"])
    g = b.get("grounding")

    def section(title: str, value) -> dict:
        texts = value if isinstance(value, list) else [value or ""]
        return {
            "title": title,
            "items": [
                {
                    "text": t,
                    "spans": _recorded_spans(t, g["unsupported"])
                    if g
                    else quoted_spans(t, evidence)
                    if evidence
                    else [],
                }
                for t in texts
            ],
        }

    sections = [section(title, memo.get(key)) for key, title in MEMO_SECTIONS]
    # The recorded check covers these too, so a reader can find every figure it counted.
    beyond_memo = [
        section("What would change this decision", b.get("invalidation_conditions", [])),
        section("Rationale", b["rationale"]),
        section("Dissenting views", b.get("dissenting_views", [])),
    ]
    return {
        "method": b["ensemble_method"],
        "rule_choice": b.get("rule_choice"),
        "candidate_weights": b["ensemble_weights"],
        "weights": b["final_weights"],
        "return_pct": b["expected_return_pct"],
        "vol_pct": b["expected_volatility_pct"],
        "sharpe": b["sharpe_ratio"],
        "effective_n": b.get("effective_n"),
        "te_pct": b.get("ex_ante_tracking_error_pct"),
        "compliance": b["ips_compliance"],
        "rationale": b["rationale"],
        "dissents": b.get("dissenting_views", []),
        "invalidation": b.get("invalidation_conditions", []),
        "escalations": b.get("escalations", []),
        "repair": b.get("policy_repair"),
        "memo": sections,
        "beyond_memo": beyond_memo if g else [],
        "grounding": (
            {"checked": g["checked"], "unsupported": g["unsupported"], "source": "recorded"}
            if g
            else (
                {
                    "checked": sum(len(i["spans"]) for s in sections for i in s["items"]),
                    "unsupported": [],
                    "source": "recomputed",
                }
                if evidence
                else None
            )
        ),
        # Each candidate's six-dimension score: what the ensemble techniques weight by.
        "scores": {m["agent_id"]: m for m in b.get("method_scores", [])},
        "schema": d["header"]["schema_version"],
        "agents": bool(d["header"].get("model_calls")),
    }


def _evaluation(run_dir: Path) -> dict:
    ev = _body(run_dir / "evaluation" / "evaluation.json")
    st = _body(run_dir / "evaluation" / "stress.json")
    return {
        "outcomes": (ev or {}).get("outcomes", []),
        "note": (ev or {}).get("note"),
        "stress": {
            "scenarios": (st or {}).get("scenarios", []),
            "outcomes": (st or {}).get("outcomes", []),
        },
    }


def run_bundle(run_dir: Path, *, store=None, config=None) -> dict:
    config = config or load_config()
    headers = _headers(run_dir)
    recomputed = None
    # Only a finished CIO stage is rebuilt: an escalated run's ensemble search is slow (minutes)
    # and its candidates' own IPS violations already say why nothing could be offered.
    if store is not None and (run_dir / "cio" / "cio_decision.json").exists():
        try:
            recomputed = _recompute(run_dir, config, store)
        except Exception as exc:  # noqa: BLE001 - the rest of the bundle still stands
            log.warning("explorer: could not rebuild %s's ensembles: %s", run_dir.name, exc)
            recomputed = {"error": str(exc)}
    cio = _cio(run_dir, recomputed)
    if cio and cio["grounding"] and cio["grounding"]["source"] == "recomputed":
        cio["grounding"]["unsupported"] = [
            item["text"][max(0, s["start"] - 25) : s["end"] + 10]
            for sec in cio["memo"]
            for item in sec["items"]
            for s in item["spans"]
            if not s["supported"]
        ]
    return {
        "summary": run_summary(run_dir),
        "timing": _stage_timing(headers),
        "macro": _macro(run_dir),
        "cma": _cma(run_dir, config),
        "covariance": _covariance(run_dir),
        "committee": _committee(run_dir),
        "cio": cio,
        "ensembles": (recomputed or {}).get("ensembles"),
        "failed_ensembles": (recomputed or {}).get("failed"),
        "escalation": (recomputed or {}).get("escalation")
        or (
            "No ensemble of the candidates satisfied the IPS, so the CIO escalated instead of "
            "recommending (config/ips.yaml `hard_violation_unresolved`)."
            if run_summary(run_dir)["status"] == "escalated"
            else None
        ),
        "recompute_error": (recomputed or {}).get("error"),
        "evaluation": _evaluation(run_dir),
        "research": _research(run_dir),
    }


def _research(run_dir: Path) -> dict | None:
    b = _body(run_dir / "pc" / "pc_research.json")
    if b is None:
        return None
    return {k: b.get(k) for k in ("method_name", "objective", "reference", "rationale")}


def cached_run_bundle(run_dir: Path, *, store=None, config=None, cache_dir: Path | None = None):
    """``run_bundle``, kept on disk until any of the run's files changes."""
    key = f"v{BUNDLE_VERSION}-{run_dir.name}-{signature(run_dir)}-{'lake' if store is not None else 'nolake'}"
    path = (cache_dir / f"{key}.json") if cache_dir else None
    if path and path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    bundle = run_bundle(run_dir, store=store, config=config)
    if path:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(bundle), encoding="utf-8")
    return bundle


def _doc(fn) -> str:
    """A function's docstring as one paragraph of prose, for the Method tab."""
    text = (fn.__doc__ or "").strip().split("\n\n")[0]
    return " ".join(text.split())


def methods_catalogue() -> dict:
    """What each portfolio method and CIO ensemble technique is, from the code's own docstrings."""
    from saa.skills.ensemble import ensembles as ens
    from saa.skills.portfolio_construction.methods import METHODS

    pc = [
        {
            "id": m.id,
            "name": m.name,
            "category": m.category,
            "reference": m.reference,
            "uses_cmas": m.uses_cmas,
            "doc": _doc(m.build),
        }
        for m in METHODS.values()
    ]
    from saa.skills.portfolio_construction.methods import adversarial_diversifier

    pc += [
        {
            "id": "adversarial_diversifier",
            "name": "Adversarial diversifier",
            "category": "non_traditional",
            "reference": "Ang, Azimbayev and Kim (2026) §3.4",
            "uses_cmas": True,
            "doc": _doc(adversarial_diversifier),
        },
        {
            "id": "pc_researcher",
            "name": "PC researcher",
            "category": "pc_researcher",
            "reference": "Ang, Azimbayev and Kim (2026) §3.4",
            "uses_cmas": True,
            "doc": "An LLM agent reads the portfolio-construction literature, names the objective "
            "the other methods cannot express, and proposes a method to fill that gap; its "
            "portfolio is built by a script from a library of implemented objectives.",
        },
    ]
    fns = {
        "simple_average": ens.simple_average,
        "inverse_tracking_error": ens.inverse_tracking_error,
        "backtest_sharpe_weighted": ens.backtest_sharpe_weighted,
        "meta_optimization": ens.meta_optimization,
        "regime_conditional": ens.regime_conditional,
        "composite_score": ens.composite_score_weighted,
        "trimmed_mean": ens.trimmed_mean,
        "single_method": ens.single_method,
    }
    plain = {"simple_average": "Equal weight on every candidate that passed the IPS on its own."}
    ensembles = [{"id": k, "doc": _doc(f) or plain.get(k, "")} for k, f in fns.items()]
    return {"pc": pc, "ensembles": ensembles}


def static_bundle(config=None) -> dict:
    """What every run shares: the architecture, the universe, the IPS limits, the methods."""
    config = config or load_config()
    vol = config.ips.objectives.volatility
    return {
        "architecture": architecture(),
        "methods": methods_catalogue(),
        "assets": [
            {"id": a.id, "name": a.name, "group": a.group, "cash_like": a.cash_like}
            for a in config.universe.assets
        ],
        "benchmark": config.ips.active_risk.benchmark.weights,
        "ips": {
            "vol_min_pct": vol.min_pct,
            "vol_max_pct": vol.max_pct,
            "real_return_min_pct": config.ips.objectives.return_.min_pct,
            "drawdown_limit_pct": config.ips.objectives.max_drawdown.limit_pct,
            "te_max_pct": config.ips.active_risk.tracking_error.max_ex_ante_pct,
        },
    }


def history_bundle(root: Path = BACKTESTS) -> dict:
    """How the agents' past recommendations turned out, per horizon in months.

    Only the agents' own runs. The long backtest, the regime test and the sensitivity test were
    run without the LLM agents, so the pages leave them out rather than show them unlabelled.
    """
    d = _load(root / "paid" / "summary.json")
    return {h: v["per_date"] for h, v in d["horizons"].items()} if d else {}

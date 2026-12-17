"""`saa-backtest`: the pipeline at many past dates, and what each recommendation then did.

The status doc's first Phase 4 item: run the pipeline as of past dates and compare each
recommendation's realised 1-3 year return, volatility and drawdown with the 60/30/10 benchmark.
A paid run costs about $5, so the systematic backtest runs the free path (``--no-llm``: rule-
based regime, auto-blend CMAs, deterministic vote and CIO choice) at every date; the paid runs
at a few dates (``saa-run``) are then compared against it. The paper notes that an LLM trained
on the period cannot give a clean out-of-sample test (§5.1); the free path can, apart from the
macro data's revisions (8 of 62 series carry vintages).

Runs are throwaway and go under ``data/backtests/<name>/`` (git-ignored, and large); the
aggregate -- per-date headline and summary, aggregates only -- goes to the tracked
``results/backtests/<name>/``.

    uv run saa-backtest run --name semiannual --start 2001-06-30 --end 2025-06-30 --every 6
    uv run saa-backtest summarize --name semiannual
    uv run saa-backtest summarize --name paid --runs results/runs/claude-2008-06 ...
"""

from __future__ import annotations

import argparse
import json
import logging
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

import numpy as np
import pandas as pd

from saa.config import PROJECT_ROOT, load_config
from saa.console import utf8_output
from saa.contracts.evaluation import BENCHMARK, EQUAL_WEIGHT, RECOMMENDATION
from saa.contracts.registry import read

log = logging.getLogger(__name__)

HEADLINE_HORIZONS = (12, 36)


def dates_between(start: str, end: str, every_months: int) -> list[date]:
    """Month-ends from ``start`` to ``end`` inclusive, every ``every_months`` months."""
    stamps = pd.date_range(pd.Timestamp(start), pd.Timestamp(end), freq=f"{every_months}ME")
    first = pd.Timestamp(start) + pd.offsets.MonthEnd(0)
    if len(stamps) == 0 or stamps[0] != first:
        stamps = pd.DatetimeIndex([first]).append(stamps)
    return [s.date() for s in stamps if s <= pd.Timestamp(end)]


def runs_dir(name: str) -> Path:
    return Path(load_config().settings.data_dir) / "backtests" / name


def results_dir(name: str) -> Path:
    return PROJECT_ROOT / "results" / "backtests" / name


def run_one(
    name: str,
    as_of: date,
    *,
    timeout: int = 1800,
    force_regime: str | None = None,
    run_id: str | None = None,
) -> tuple[date, int, str]:
    """One free pipeline run in its own process, so runs can go in parallel."""
    run_id = run_id or f"bt-{as_of:%Y-%m}"
    root = runs_dir(name) / run_id
    if (root / "evaluation" / "evaluation.json").exists():
        return as_of, 0, "already done"
    root.parent.mkdir(parents=True, exist_ok=True)
    log_path = root.parent / f"{run_id}.log"
    cmd = [
        sys.executable,
        "-m",
        "saa.orchestrate",
        "--as-of",
        as_of.isoformat(),
        "--run-id",
        run_id,
        "--run-dir",
        str(root),
        "--no-llm",
        # The parent gated on WRDS once, before any child started. Re-checking per run would
        # pay a connection timeout for every date and could change answer mid-backtest.
        "--no-wrds",
    ]
    if force_regime:
        cmd += ["--force-regime", force_regime]
    with log_path.open("w", encoding="utf-8") as out:
        proc = subprocess.run(
            cmd, stdout=out, stderr=subprocess.STDOUT, timeout=timeout, cwd=PROJECT_ROOT
        )
    return as_of, proc.returncode, str(log_path)


def run_many(name: str, dates: list[date], workers: int = 4) -> list[tuple[date, int, str]]:
    with ThreadPoolExecutor(max_workers=max(1, workers)) as pool:
        results = list(pool.map(lambda d: run_one(name, d), dates))
    for as_of, code, detail in results:
        print(f"  {as_of}  {'ok' if code == 0 else f'FAILED ({code})':<12} {detail}")
    return results


# ------------------------------------------------------------------------------ summary
def _run_rows(root: Path) -> list[dict]:
    """One row per (horizon, portfolio) of a run's evaluation, plus its regime and method."""
    path = root / "evaluation" / "evaluation.json"
    if not path.exists():
        return []
    body = read("evaluation", path).body
    regime = None
    macro = root / "macro" / "macro-view.json"
    if macro.exists():
        regime = read("macro_view", macro).body.judgment.regime.value
    paid = False
    decision = root / "cio" / "cio_decision.json"
    if decision.exists():
        paid = bool(json.loads(decision.read_text(encoding="utf-8"))["header"].get("model_calls"))
    return [
        {
            "run": root.name,
            "as_of": body.as_of.isoformat(),
            "regime": regime,
            "method": body.recommendation_method,
            "paid": paid,
            "portfolio": o.portfolio,
            "horizon": o.horizon_months,
            "months": o.months_observed,
            "complete": o.complete,
            "return_pct": o.return_pct,
            "vol_pct": o.volatility_pct,
            "dd_pct": o.max_drawdown_pct,
            "sharpe": o.sharpe,
            "forecast_vol_pct": o.forecast_volatility_pct,
            "forecast_return_pct": o.forecast_return_pct,
            "ips_dd_ok": o.ips_drawdown_ok,
            "ips_vol_ok": o.ips_volatility_ok,
            "ips_return_ok": o.ips_return_ok,
        }
        for o in body.outcomes
    ]


def collect(roots: list[Path]) -> pd.DataFrame:
    rows = [r for root in roots for r in _run_rows(root)]
    return pd.DataFrame(rows)


def headline_table(frame: pd.DataFrame, horizon: int) -> pd.DataFrame:
    """Per date: the recommendation against the benchmark over complete ``horizon`` windows."""
    sub = frame[(frame["horizon"] == horizon) & frame["complete"]]
    if sub.empty:
        return pd.DataFrame()
    # pivot_table drops rows whose index holds a missing value: a run without a macro view.
    sub = sub.assign(regime=sub["regime"].fillna("unknown"), method=sub["method"].fillna("unknown"))
    pivot = sub.pivot_table(
        index=["as_of", "regime", "method"],
        columns="portfolio",
        values=["return_pct", "vol_pct", "dd_pct", "sharpe", "forecast_vol_pct"],
        aggfunc="first",
    )
    out = pd.DataFrame(index=pivot.index)
    for metric in ("return_pct", "vol_pct", "dd_pct", "sharpe"):
        out[f"rec_{metric}"] = pivot[(metric, RECOMMENDATION)]
        out[f"bench_{metric}"] = pivot[(metric, BENCHMARK)]
        if (metric, EQUAL_WEIGHT) in pivot.columns:
            out[f"ew_{metric}"] = pivot[(metric, EQUAL_WEIGHT)]
    out["rec_forecast_vol_pct"] = pivot[("forecast_vol_pct", RECOMMENDATION)]
    out["excess_return_pct"] = out["rec_return_pct"] - out["bench_return_pct"]
    return out.reset_index()


def summary_stats(table: pd.DataFrame) -> dict:
    if table.empty:
        return {"dates": 0}
    t = table
    return {
        "dates": int(len(t)),
        "rec_beats_bench_return_share": float((t["excess_return_pct"] > 0).mean()),
        "mean_excess_return_pct": float(t["excess_return_pct"].mean()),
        "median_excess_return_pct": float(t["excess_return_pct"].median()),
        "rec_mean_return_pct": float(t["rec_return_pct"].mean()),
        "bench_mean_return_pct": float(t["bench_return_pct"].mean()),
        "rec_mean_vol_pct": float(t["rec_vol_pct"].mean()),
        "bench_mean_vol_pct": float(t["bench_vol_pct"].mean()),
        "rec_mean_sharpe": float(t["rec_sharpe"].mean()),
        "bench_mean_sharpe": float(t["bench_sharpe"].mean()),
        "rec_higher_sharpe_share": float((t["rec_sharpe"] > t["bench_sharpe"]).mean()),
        "rec_worst_dd_pct": float(t["rec_dd_pct"].min()),
        "bench_worst_dd_pct": float(t["bench_dd_pct"].min()),
        "rec_shallower_dd_share": float((t["rec_dd_pct"] > t["bench_dd_pct"]).mean()),
        "rec_dd_breach_share": float((t["rec_dd_pct"] < -25.0).mean()),
        "bench_dd_breach_share": float((t["bench_dd_pct"] < -25.0).mean()),
        "rec_realised_to_forecast_vol": float(
            (t["rec_vol_pct"] / t["rec_forecast_vol_pct"]).median()
        ),
    }


def method_league(frame: pd.DataFrame, horizon: int) -> pd.DataFrame:
    """Every portfolio's average realised outcome over the complete ``horizon`` windows."""
    sub = frame[(frame["horizon"] == horizon) & frame["complete"]]
    if sub.empty:
        return pd.DataFrame()
    g = sub.groupby("portfolio").agg(
        dates=("as_of", "nunique"),
        mean_return_pct=("return_pct", "mean"),
        mean_vol_pct=("vol_pct", "mean"),
        mean_sharpe=("sharpe", "mean"),
        worst_dd_pct=("dd_pct", "min"),
        dd_breach_share=("ips_dd_ok", lambda s: float((~s.astype(bool)).mean())),
    )
    return g.sort_values("mean_sharpe", ascending=False)


def _fmt(df: pd.DataFrame) -> str:
    if df.empty:
        return "_no complete windows_\n"
    cols = list(df.columns)
    lines = ["| " + " | ".join(cols) + " |", "|" + "---|" * len(cols)]
    for _, row in df.iterrows():
        cells = []
        for c in cols:
            v = row[c]
            if isinstance(v, float | np.floating):
                cells.append("-" if np.isnan(v) else f"{v:.2f}")
            else:
                cells.append(str(v))
        lines.append("| " + " | ".join(cells) + " |")
    return "\n".join(lines) + "\n"


def summarize(name: str, roots: list[Path]) -> Path:
    frame = collect(roots)
    out = results_dir(name)
    out.mkdir(parents=True, exist_ok=True)
    payload: dict = {"name": name, "runs": len({r.name for r in roots}), "horizons": {}}
    parents = {r.parent.as_posix() for r in roots}
    where = (
        f"the runs themselves are under `{parents.pop()}/`"
        if len(parents) == 1
        else "the runs are listed in summary.json"
    )
    tracked = all(r.resolve().is_relative_to((PROJECT_ROOT / "results").resolve()) for r in roots)
    md = [
        f"# Backtest `{name}`",
        "",
        f"{payload['runs']} runs. Each recommendation and the 60/30/10 benchmark held at their "
        "weights after the run's as-of date, rebalanced quarterly; percent, annualised. Only "
        f"complete windows are counted. Aggregates only; {where} "
        f"({'tracked' if tracked else 'not tracked'}).",
        "",
    ]
    for h in HEADLINE_HORIZONS:
        table = headline_table(frame, h) if not frame.empty else pd.DataFrame()
        stats = summary_stats(table)
        league = method_league(frame, h) if not frame.empty else pd.DataFrame()
        payload["horizons"][str(h)] = {
            "summary": stats,
            "per_date": json.loads(table.to_json(orient="records")) if not table.empty else [],
            "league": json.loads(league.reset_index().to_json(orient="records"))
            if not league.empty
            else [],
        }
        md += [f"## {h}-month windows", ""]
        if stats.get("dates"):
            md += [
                f"- Dates: {stats['dates']}",
                f"- Recommendation beat the benchmark's return in "
                f"{stats['rec_beats_bench_return_share']:.0%} of windows; mean excess "
                f"{stats['mean_excess_return_pct']:+.2f}pp (median "
                f"{stats['median_excess_return_pct']:+.2f}pp).",
                f"- Mean Sharpe {stats['rec_mean_sharpe']:.2f} against "
                f"{stats['bench_mean_sharpe']:.2f}; higher in "
                f"{stats['rec_higher_sharpe_share']:.0%} of windows.",
                f"- Mean volatility {stats['rec_mean_vol_pct']:.1f}% against "
                f"{stats['bench_mean_vol_pct']:.1f}%; realised/forecast volatility "
                f"{stats['rec_realised_to_forecast_vol']:.2f} at the median.",
                f"- Worst drawdown {stats['rec_worst_dd_pct']:.1f}% against "
                f"{stats['bench_worst_dd_pct']:.1f}%; shallower in "
                f"{stats['rec_shallower_dd_share']:.0%} of windows; beyond the -25% IPS limit in "
                f"{stats['rec_dd_breach_share']:.0%} (benchmark {stats['bench_dd_breach_share']:.0%}).",
                "",
                "### Per date",
                "",
                _fmt(
                    table[
                        [
                            "as_of",
                            "regime",
                            "method",
                            "rec_return_pct",
                            "bench_return_pct",
                            "excess_return_pct",
                            "rec_vol_pct",
                            "bench_vol_pct",
                            "rec_dd_pct",
                            "bench_dd_pct",
                            "rec_sharpe",
                            "bench_sharpe",
                        ]
                    ]
                ),
                "### Every portfolio, averaged over the windows",
                "",
                _fmt(league.reset_index()),
            ]
        else:
            md += ["_no complete windows_", ""]
    (out / "summary.json").write_text(json.dumps(payload, indent=2, default=str), encoding="utf-8")
    (out / "summary.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    return out


# ----------------------------------------------------------------------- regime stress test
REGIMES = ("expansion", "late_cycle", "recession", "recovery")
GROUPS = {
    "equity": (
        "us_large_cap",
        "us_small_cap",
        "us_value",
        "us_growth",
        "intl_developed",
        "emerging_markets",
    ),
    "bonds": (
        "intermediate_treasuries",
        "long_treasuries",
        "ig_corporates",
        "hy_corporates",
        "intl_sovereigns",
        "intl_corporates",
        "usd_em_debt",
    ),
    "cash_like": ("cash", "short_treasuries"),
    "real": ("reits", "gold", "commodities"),
}


def regime_row(root: Path, label: str) -> dict:
    """What one regime run decided: the regime, the CIO's choice and the allocation by group."""
    decision = read("cio_decision", root / "cio" / "cio_decision.json").body
    macro = read("macro_view", root / "macro" / "macro-view.json").body.judgment
    w = decision.final_weights
    row = {
        "run": label,
        "regime": macro.regime.value,
        "confidence": macro.confidence_score,
        "ensemble": decision.ensemble_method.value,
        "return_pct": decision.expected_return_pct,
        "vol_pct": decision.expected_volatility_pct,
        "sharpe": decision.sharpe_ratio,
        "effective_n": decision.effective_n,
        "te_pct": decision.ex_ante_tracking_error_pct,
        **{f"{g}_pct": 100 * sum(w.get(a, 0.0) for a in assets) for g, assets in GROUPS.items()},
    }
    stress_path = root / "evaluation" / "stress.json"
    if stress_path.exists():
        body = read("stress", stress_path).body
        for o in body.outcomes:
            if o.portfolio == RECOMMENDATION and o.scenario in (
                "global_financial_crisis",
                "inflation_shock_2022",
                "stagflation",
                "equity_crash",
            ):
                row[f"stress_{o.scenario}_pct"] = o.return_pct
    return row


def regimes(name: str, as_of: str, workers: int = 5) -> Path:
    """The free pipeline at ``as_of`` as scored, and under each of the four regimes."""
    day = pd.Timestamp(as_of).date()
    specs = [("as_scored", None)] + [(r, r) for r in REGIMES]
    with ThreadPoolExecutor(max_workers=max(1, workers)) as pool:
        results = list(
            pool.map(
                lambda spec: run_one(name, day, force_regime=spec[1], run_id=f"regime-{spec[0]}"),
                specs,
            )
        )
    for (label, _), (_, code, detail) in zip(specs, results, strict=True):
        print(f"  {label:<12} {'ok' if code == 0 else f'FAILED ({code})'}  {detail}")
    rows = [
        regime_row(runs_dir(name) / f"regime-{label}", label)
        for label, _ in specs
        if (runs_dir(name) / f"regime-{label}" / "cio" / "cio_decision.json").exists()
    ]
    table = pd.DataFrame(rows)
    out = results_dir(name)
    out.mkdir(parents=True, exist_ok=True)
    (out / "regimes.json").write_text(table.to_json(orient="records", indent=2), encoding="utf-8")
    md = [
        f"# Regime stress test, as of {as_of}",
        "",
        "The free pipeline (rule-based macro view, auto-blend CMAs, deterministic vote and CIO) "
        "run as scored, then with the latest month forced to each regime (`saa-run --no-llm "
        "--force-regime`). The forced label reaches the regime-adjusted CMAs, the covariance "
        "blend, the regime-fit scores and the CIO. Percent; stress columns are the "
        "recommendation's return in that scenario.",
        "",
        _fmt(table),
    ]
    (out / "regimes.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    return out


# ---------------------------------------------------------------------- sensitivity checks
# Each variant edits one setting in a copy of config/ and reruns stages 4-6 (or the CIO alone)
# on a copy of a finished free run. config/ itself is never touched.
SENSITIVITY = {
    "baseline": ("pc", {}),
    "vol_floor_7": ("pc", {"ips.yaml": [("objectives", "volatility", "min_pct", 7.0)]}),
    "vol_floor_9": ("pc", {"ips.yaml": [("objectives", "volatility", "min_pct", 9.0)]}),
    "repair_limit_10": ("cio", {"method_scoring.yaml": [("cio", "max_repair_turnover", 0.10)]}),
    "repair_limit_35": ("cio", {"method_scoring.yaml": [("cio", "max_repair_turnover", 0.35)]}),
    "no_repair_limit": ("cio", {"method_scoring.yaml": [("cio", "max_repair_turnover", 1.0)]}),
}


def _variant_config(dest: Path, edits: dict) -> Path:
    import shutil

    import yaml

    src = PROJECT_ROOT / "config"
    if dest.exists():
        shutil.rmtree(dest)
    shutil.copytree(src, dest)
    for filename, changes in edits.items():
        path = dest / filename
        doc = yaml.safe_load(path.read_text(encoding="utf-8"))
        for *keys, value in changes:
            node = doc
            for key in keys[:-1]:
                node = node[key]
            node[keys[-1]] = value
        path.write_text(yaml.safe_dump(doc, sort_keys=False), encoding="utf-8")
    return dest


def sensitivity(name: str, base_run: Path, as_of: str, workers: int = 3) -> Path:
    """Rerun the later stages of ``base_run`` under each variant in ``SENSITIVITY``."""
    import os
    import shutil

    base = runs_dir(name)
    base.mkdir(parents=True, exist_ok=True)

    def one(item):
        variant, (start, edits) = item
        root = base / variant
        if root.exists():
            shutil.rmtree(root)
        keep = ("macro", "cma", "pc") if start == "pc" else None
        if keep is None:
            shutil.copytree(base_run, root)
        else:
            root.mkdir(parents=True)
            for part in keep:
                shutil.copytree(base_run / part, root / part)
            for agent_dir in [p for p in (root / "pc").iterdir() if p.is_dir()]:
                shutil.rmtree(agent_dir)  # stage 4 rebuilds every candidate
        env = dict(os.environ)
        env["SAA_CONFIG_DIR"] = str(_variant_config(base / f"{variant}-config", edits))
        cmd = [
            sys.executable,
            "-m",
            "saa.orchestrate",
            "--as-of",
            as_of,
            "--run-id",
            variant,
            "--run-dir",
            str(root),
            "--no-llm",
            "--from",
            start,
            "--to",
            "stress",
        ]
        log_path = base / f"{variant}.log"
        with log_path.open("w", encoding="utf-8") as out:
            code = subprocess.run(
                cmd, stdout=out, stderr=subprocess.STDOUT, env=env, cwd=PROJECT_ROOT, timeout=1800
            ).returncode
        return variant, code

    with ThreadPoolExecutor(max_workers=max(1, workers)) as pool:
        results = list(pool.map(one, SENSITIVITY.items()))
    rows = []
    for variant, code in results:
        print(f"  {variant:<18} {'ok' if code == 0 else f'FAILED ({code})'}")
        if (base / variant / "cio" / "cio_decision.json").exists():
            row = regime_row(base / variant, variant)
            decision = read("cio_decision", base / variant / "cio" / "cio_decision.json").body
            row["repair"] = decision.policy_repair.kind.value if decision.policy_repair else "none"
            row["repair_turnover_pct"] = (
                decision.policy_repair.asset_turnover_pct if decision.policy_repair else 0.0
            )
            rows.append(row)
    table = pd.DataFrame(rows).drop(columns=["regime", "confidence"], errors="ignore")
    out = results_dir(name)
    out.mkdir(parents=True, exist_ok=True)
    (out / "sensitivity.json").write_text(
        table.to_json(orient="records", indent=2), encoding="utf-8"
    )
    md = [
        f"# Sensitivity of the recommendation, as of {as_of}",
        "",
        "The free pipeline's later stages rerun on one set of stage 1-3 outputs with one policy "
        "setting changed in a copy of `config/` (vol floor: stages 4-6; repair limit: the CIO "
        "only). Percent.",
        "",
        _fmt(table),
    ]
    (out / "sensitivity.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    return out


# ------------------------------------------------------------------ run-to-run variation
EQUITY_GROUP = "equity"


def _decision(root: Path):
    from saa.contracts import read

    path = root / "cio" / "cio_decision.json"
    return read("cio_decision", path) if path.exists() else None


def repeat_row(root: Path, config) -> dict:
    """One run's decision, with the decision-72 acceptance checks."""
    from saa.agents.cio.agent import MIN_RATIONALE_CHARS
    from saa.skills.method_scoring import load_scoring_settings

    decision = _decision(root)
    if decision is None:
        return {"run": root.name, "ensemble": "escalated (no compliant ensemble)"}
    b = decision.body
    groups = {a.id: a.group for a in config.universe.assets}
    equity = sum(w for a, w in b.final_weights.items() if groups.get(a) == EQUITY_GROUP)
    limit = load_scoring_settings(config).cio.max_unsupported_figures
    g = b.grounding
    grounded = None if g is None else len(g.unsupported) <= limit
    checks = {
        "ips_compliant": b.ips_compliance.compliant,
        "reasoned": len(b.rationale) >= MIN_RATIONALE_CHARS and bool(b.invalidation_conditions),
        "grounded": grounded,
    }
    return {
        "run": root.name,
        "as_of": decision.header.as_of.isoformat(),
        "ensemble": b.ensemble_method.value,
        "rule_choice": b.rule_choice.value if b.rule_choice else None,
        "return_pct": round(b.expected_return_pct, 2),
        "vol_pct": round(b.expected_volatility_pct, 2),
        "sharpe": round(b.sharpe_ratio, 2),
        "effective_n": round(b.effective_n, 1) if b.effective_n else None,
        "equity_pct": round(100 * equity, 1),
        "figures_checked": g.checked if g else None,
        "figures_unsupported": len(g.unsupported) if g else None,
        **checks,
        "acceptable": all(v is not False for v in checks.values()),
        "weights": b.final_weights,
    }


def compare(name: str, roots: list[Path]) -> Path:
    """Run-to-run variation among runs of the same date (decision 72).

    Variation is accepted when every run is IPS-compliant, reasoned (a rationale long enough to
    review and stated invalidation conditions) and grounded (its prose quotes figures its
    evidence contains); how far the allocations differ is reported, not limited.
    """
    config = load_config()
    rows = [repeat_row(r, config) for r in roots]
    decided = [r for r in rows if "weights" in r]
    pairs = []
    for i, a in enumerate(decided):
        for b in decided[i + 1 :]:
            assets = set(a["weights"]) | set(b["weights"])
            turnover = 0.5 * sum(
                abs(a["weights"].get(k, 0.0) - b["weights"].get(k, 0.0)) for k in assets
            )
            pairs.append(
                {
                    "runs": f"{a['run']} vs {b['run']}",
                    "same_ensemble": a["ensemble"] == b["ensemble"],
                    "holdings_different_pct": round(100 * turnover, 1),
                    "return_diff_pp": round(b["return_pct"] - a["return_pct"], 2),
                    "equity_diff_pp": round(b["equity_pct"] - a["equity_pct"], 1),
                }
            )
    out = results_dir(name)
    out.mkdir(parents=True, exist_ok=True)
    table = [{k: v for k, v in r.items() if k != "weights"} for r in rows]
    (out / "compare.json").write_text(
        json.dumps({"runs": table, "pairs": pairs}, indent=2), encoding="utf-8"
    )
    md = [
        f"# Run-to-run variation: `{name}`",
        "",
        "Decision 72: repeated runs may choose differently; the variation is acceptable when "
        "every run is IPS-compliant, reasoned and grounded (its rationale and memo quote only "
        "figures its evidence contains). `grounded` is blank for runs made before the check.",
        "",
        _fmt(pd.DataFrame(table)),
        "",
        "## Pairs",
        "",
        _fmt(pd.DataFrame(pairs)) if pairs else "Fewer than two runs with a decision.",
    ]
    (out / "compare.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    return out


def main(argv: list[str] | None = None) -> int:
    utf8_output()
    parser = argparse.ArgumentParser(prog="saa-backtest", description="Historical backtests")
    sub = parser.add_subparsers(dest="command", required=True)
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument(
        "--no-wrds",
        action="store_true",
        help="run on the lake as it stands; without it, WRDS must authenticate",
    )
    r = sub.add_parser(
        "run", help="free pipeline runs at many past dates, then summarize", parents=[common]
    )
    r.add_argument("--name", required=True)
    r.add_argument("--start", required=True, help="first as-of date YYYY-MM-DD")
    r.add_argument("--end", required=True, help="last as-of date YYYY-MM-DD")
    r.add_argument("--every", type=int, default=6, help="months between as-of dates")
    r.add_argument("--workers", type=int, default=4)
    v = sub.add_parser(
        "sensitivity", help="policy-setting sensitivity on one finished run", parents=[common]
    )
    v.add_argument("--name", required=True)
    v.add_argument("--base-run", required=True, help="a finished free run folder")
    v.add_argument("--as-of", required=True)
    v.add_argument("--workers", type=int, default=3)
    g = sub.add_parser(
        "regimes", help="regime stress test: one date under each forced regime", parents=[common]
    )
    g.add_argument("--name", required=True)
    g.add_argument("--as-of", required=True)
    g.add_argument("--workers", type=int, default=5)
    c = sub.add_parser(
        "compare", help="run-to-run variation among runs of one date", parents=[common]
    )
    c.add_argument("--name", required=True)
    c.add_argument("--runs", nargs="+", required=True, help="run folders")
    s = sub.add_parser("summarize", help="aggregate finished runs' evaluations", parents=[common])
    s.add_argument("--name", required=True)
    s.add_argument("--runs", nargs="*", help="run folders (default: data/backtests/<name>/*)")
    args = parser.parse_args(argv)
    logging.basicConfig(level=logging.INFO, format="%(levelname)-7s %(name)s: %(message)s")

    from saa.data.wrds_gate import gate_message, require_wrds

    may_proceed, wrds_status = require_wrds(args.no_wrds)
    if not may_proceed:
        print(gate_message(wrds_status))
        return 2

    if args.command == "run":
        dates = dates_between(args.start, args.end, args.every)
        print(f"saa-backtest: {len(dates)} free runs, {args.workers} at a time")
        results = run_many(args.name, dates, args.workers)
        roots = sorted(p for p in runs_dir(args.name).iterdir() if p.is_dir())
        out = summarize(args.name, roots)
        print(f"summary: {out / 'summary.md'}")
        return 0 if all(code == 0 for _, code, _ in results) else 1

    if args.command == "sensitivity":
        out = sensitivity(args.name, Path(args.base_run), args.as_of, args.workers)
        print((out / "sensitivity.md").read_text(encoding="utf-8"))
        return 0

    if args.command == "compare":
        out = compare(args.name, [Path(p) for p in args.runs])
        print((out / "compare.md").read_text(encoding="utf-8"))
        return 0

    if args.command == "regimes":
        out = regimes(args.name, args.as_of, args.workers)
        print((out / "regimes.md").read_text(encoding="utf-8"))
        return 0

    roots = (
        [Path(p) for p in args.runs]
        if args.runs
        else sorted(p for p in runs_dir(args.name).iterdir() if p.is_dir())
    )
    out = summarize(args.name, roots)
    print((out / "summary.md").read_text(encoding="utf-8"))
    return 0


if __name__ == "__main__":
    sys.exit(main())

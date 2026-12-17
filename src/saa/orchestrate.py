"""`saa-run`: the whole pipeline, stage 1 to stage 6, from one command (Phase 4).

Until now a run was fifteen commands typed in a fixed order (CLAUDE.md lists them). This chains
the same commands, in process, through the same two CLIs (`saa-agent`, `saa-skill`), so a run
from here and a run typed by hand cannot differ. It adds three things the hand-typed sequence
could not do:

- **Resume.** ``--from`` and ``--to`` take stage names, so a run that stopped at the CRO can be
  continued without paying again for the macro and CMA stages.
- **One budget.** ``--cap-usd`` is a cap on the whole run: before each paid stage the spend
  already recorded in the run's headers is subtracted and the remainder passed on.
- **Free historical runs.** ``--no-llm`` reaches every stage, including the macro view and the
  CMA judge (rule-based call and auto-blend), so a backtest at any past date costs nothing.

Usage::

    uv run saa-run --as-of 2008-06-30 --run-id hist-2008-06 --no-llm
    uv run saa-run --as-of 2026-10-01 --run-id claude4 --cap-usd 8
    uv run saa-run --run-id claude4 --as-of 2026-10-01 --from cro      # resume
"""

from __future__ import annotations

import argparse
import json
import logging
import sys
import time
from dataclasses import dataclass, field
from datetime import date
from pathlib import Path

from saa.config import load_config
from saa.console import utf8_output

log = logging.getLogger(__name__)

# Stage names in pipeline order. Each runs one or more commands.
STAGES = [
    "macro",
    "historical-analysis",
    "cma-methods",
    "signals",
    "cma-judge",
    "scenarios",
    "asset-class-report",
    "cma-validate",
    "covariance",
    "pc",
    "cro",
    "peer-review",
    "vote",
    "revise",
    "cio",
    "stress",
    "evaluate",
]
# Stages that call a model unless --no-llm.
PAID = {"macro", "cma-judge", "covariance", "pc", "cro", "peer-review", "vote", "revise", "cio"}
SKILLS = {
    "historical-analysis",
    "cma-methods",
    "signals",
    "scenarios",
    "asset-class-report",
    "cma-validate",
    "stress",
    "evaluate",
}
# Checks whose failure is reported, not fatal: a CMA outside its expected range at a past date is
# a finding about that date, and the later stages still have estimates to work with.
NON_BLOCKING = {"cma-validate"}


@dataclass
class StepResult:
    stage: str
    argv: list[str]
    returncode: int
    seconds: float


@dataclass
class PipelineResult:
    run_root: Path
    steps: list[StepResult] = field(default_factory=list)

    @property
    def ok(self) -> bool:
        return all(s.returncode == 0 or s.stage in NON_BLOCKING for s in self.steps)

    @property
    def cost_usd(self) -> float:
        return run_cost(self.run_root)


def run_root(run_id: str, run_dir: str | None) -> Path:
    if run_dir:
        return Path(run_dir)
    return Path(load_config().settings.runs_dir) / run_id


def run_cost(root: Path) -> float:
    """Every model call recorded in the run's headers, summed."""
    total = 0.0
    for path in root.rglob("*.json"):
        try:
            header = json.loads(path.read_text(encoding="utf-8")).get("header") or {}
        except (json.JSONDecodeError, OSError, AttributeError):
            continue
        for call in header.get("model_calls") or []:
            total += float(call.get("cost_usd") or 0.0)
    return total


def stage_argv(
    stage: str,
    *,
    run_id: str,
    as_of: str,
    root: Path,
    run_dir: str | None,
    no_llm: bool,
    cap_usd: float | None,
    force_regime: str | None = None,
) -> list[str]:
    """The command line one stage runs, without the program name."""
    common = ["--run-id", run_id, "--as-of", as_of]
    if run_dir:
        common += ["--run-dir", run_dir]
    if stage == "macro":
        argv = ["macro", "--run-id", run_id, "--as-of", as_of]
        if run_dir:
            argv += ["--out", str(Path(run_dir) / "macro")]
        if force_regime:
            argv += ["--force-regime", force_regime]
    else:
        argv = [stage, *common]
    if stage in {"cma-methods", "signals"}:
        argv += ["--regime-history", str(root / "macro" / "regime_history.json")]
    if stage in PAID:
        if no_llm:
            argv.append("--no-llm")
        elif cap_usd is not None:
            argv += ["--cap-usd", f"{max(cap_usd, 0.0):.4f}"]
    return argv


def run_pipeline(
    *,
    as_of: str,
    run_id: str,
    run_dir: str | None = None,
    no_llm: bool = False,
    cap_usd: float | None = None,
    start: str = STAGES[0],
    stop: str = STAGES[-1],
    allow_stale: bool = False,
    force_regime: str | None = None,
) -> PipelineResult:
    """Run ``start`` through ``stop`` in order; stop at the first stage that fails."""
    from saa.agents.cli import main as agent_main
    from saa.skills.cli import main as skill_main

    if start not in STAGES or stop not in STAGES:
        raise ValueError(f"stages are {STAGES}")
    first, last = STAGES.index(start), STAGES.index(stop)
    if first > last:
        raise ValueError(f"--from {start} comes after --to {stop}")
    if force_regime and not no_llm:
        raise ValueError("--force-regime is a stress test of the free path; add --no-llm")
    root = run_root(run_id, run_dir)
    # Freeze the policy this run is judged by. The IPS can be edited between runs, and a dashboard
    # that redrew old results against new limits would be quietly wrong.
    from saa.explorer.bundle import write_policy_snapshot

    write_policy_snapshot(root)
    result = PipelineResult(run_root=root)

    for stage in STAGES[first : last + 1]:
        remaining = None
        if cap_usd is not None and stage in PAID and not no_llm:
            remaining = cap_usd - run_cost(root)
            if remaining <= 0:
                log.error("saa-run: the $%.2f cap is spent before %s; stopping", cap_usd, stage)
                result.steps.append(StepResult(stage, [], 3, 0.0))
                break
        argv = stage_argv(
            stage,
            run_id=run_id,
            as_of=as_of,
            root=root,
            run_dir=run_dir,
            no_llm=no_llm,
            cap_usd=remaining,
            force_regime=force_regime,
        )
        program = skill_main if stage in SKILLS else agent_main
        if program is agent_main and allow_stale:
            argv = ["--allow-stale", *argv]
        print(
            f"\n=== saa-run: {stage} ({'saa-skill' if stage in SKILLS else 'saa-agent'} "
            f"{' '.join(argv)})",
            flush=True,
        )
        began = time.monotonic()
        try:
            code = program(argv)
        except SystemExit as exc:  # argparse errors exit
            code = exc.code if isinstance(exc.code, int) else 1
        except Exception:
            log.exception("saa-run: %s raised", stage)
            code = 1
        result.steps.append(StepResult(stage, argv, int(code or 0), time.monotonic() - began))
        if code and stage in NON_BLOCKING:
            log.warning("saa-run: %s reported failures; continuing (see its report)", stage)
            continue
        if code:
            log.error("saa-run: %s failed (exit %s); resume with --from %s", stage, code, stage)
            break
    return result


def _public_only_notice() -> str:
    """Say what --no-wrds means here: the lake is used as it stands, not rebuilt."""
    return (
        "=== --no-wrds: running on the lake as it stands, without checking WRDS.\n"
        "    This does not strip licensed data already spliced into the history. For a\n"
        "    lake that holds public data only, run `uv run saa-data ingest --no-wrds` first."
    )


def main(argv: list[str] | None = None) -> int:
    utf8_output()
    parser = argparse.ArgumentParser(
        prog="saa-run", description="Run the whole agentic SAA pipeline, stage 1 to 6"
    )
    parser.add_argument(
        "--as-of", default=None, help="information date YYYY-MM-DD (default: today)"
    )
    parser.add_argument(
        "--run-id", required=True, help="the run's id (its folder under results/runs)"
    )
    parser.add_argument("--run-dir", help="write the run here instead of results/runs/<run-id>")
    parser.add_argument("--no-llm", action="store_true", help="every stage without a model: free")
    parser.add_argument(
        "--no-wrds",
        action="store_true",
        help="proceed on whatever public data the lake holds; without it, WRDS must authenticate",
    )
    parser.add_argument("--cap-usd", type=float, help="spend cap for the whole run")
    parser.add_argument("--from", dest="start", default=STAGES[0], choices=STAGES)
    parser.add_argument("--to", dest="stop", default=STAGES[-1], choices=STAGES)
    parser.add_argument("--allow-stale", action="store_true", help="see `saa-agent --allow-stale`")
    parser.add_argument(
        "--force-regime",
        choices=["expansion", "late_cycle", "recession", "recovery"],
        help="regime stress test: run as if the macro call were this (needs --no-llm)",
    )
    parser.add_argument("-v", "--verbose", action="store_true")
    args = parser.parse_args(argv)
    logging.basicConfig(
        level=logging.DEBUG if args.verbose else logging.INFO,
        format="%(asctime)s %(levelname)-7s %(name)s: %(message)s",
    )
    as_of = args.as_of or date.today().isoformat()

    from saa.data.wrds_gate import gate_message, require_wrds

    may_proceed, wrds_status = require_wrds(args.no_wrds)
    if not may_proceed:
        print(gate_message(wrds_status))
        return 2
    if args.no_wrds:
        print(_public_only_notice())

    result = run_pipeline(
        as_of=as_of,
        run_id=args.run_id,
        run_dir=args.run_dir,
        no_llm=args.no_llm,
        cap_usd=args.cap_usd,
        start=args.start,
        stop=args.stop,
        allow_stale=args.allow_stale,
        force_regime=args.force_regime,
    )
    print("\n=== saa-run summary")
    for step in result.steps:
        if step.returncode == 0:
            status = "ok"
        elif step.stage in NON_BLOCKING:
            status = "warning"  # a check that reported failures; the run went on
        else:
            status = "FAILED"
        print(f"  {step.stage:<20} {status:<7} {step.seconds:6.1f}s")
    print(f"  run folder           {result.run_root}")
    print(f"  model spend          ${result.cost_usd:.4f}")
    print(f"  explore it           uv run saa-showcase{' --all-runs' if args.no_llm else ''}")
    return 0 if result.ok else 1


if __name__ == "__main__":
    sys.exit(main())

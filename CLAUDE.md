# CLAUDE.md

Working rules for this repository. Read this first; it is deliberately short and points at the
document that carries the detail, so a session does not have to read the codebase to start.

**What this is:** a scaled replication of Ang, Azimbayev & Kim (2026), *The Self-Driving
Portfolio* — LLM agents that classify the macro regime, build capital market assumptions for 18
asset classes, construct portfolios, peer-review and vote on them, and produce a CIO allocation
plus a board memo. Python 3.11+, `uv`, pandas, pydantic, Anthropic SDK.

| Question | Document |
|---|---|
| How is it built, and why in that shape? | `DESIGN.md` |
| What is done, what is next, what is blocked? | `docs/status.md` |
| Why was a choice made (and what was rejected)? | `docs/decisions.md` |
| What data exists, how good is it? | `docs/data_sources.md`, `docs/asset_data_map.md` |
| What must each agent output? | `docs/contracts.md`, `schemas/` |
| What constrains a portfolio? | `docs/ips.md`, `config/ips.yaml` |
| How does one skill or agent work? | its own `SKILL.md` / `AGENT.md` beside the code |

## Commands

```bash
uv sync                                   # environment
uv run pytest tests/test_<area>.py        # while coding: the file for what you changed
uv run pytest --lf                        # rerun only what failed last time
uv run pytest -n 8 --dist loadfile        # all tests, before a PR (~5 min; serial ~15)
uv run ruff format src tests && uv run ruff check src tests --fix

uv run saa-data ingest                    # fetch every source, build history, validate
uv run saa-data ingest --no-wrds          # public sources only, on purpose (decision 87)
uv run saa-data validate | status         # data-quality report | dataset versions
uv run saa-data catalog-recover           # relist files on disk after a pull (decision 83)
uv run saa-data wrds-login | wrds-check   # licensed CRSP access: REQUIRED unless --no-wrds
uv run saa-skill historical-analysis      # per-asset return/risk statistics
uv run saa-skill covariance               # 18x18 covariance matrix (Ledoit-Wolf default)
uv run saa-skill cma-methods              # every CMA candidate per asset -> cma_methods.json
uv run saa-skill signals                  # asset-level macro/technical/valuation signals
uv run saa-skill cma-validate --run-id <run>  # CMA layer vs expected ranges
# stage 2 closes in this order, after `saa-agent cma-judge` (there is no orchestrator yet):
uv run saa-skill scenarios --run-id <run>     # bull/base/bear per asset (Exhibit 3 step 8)
uv run saa-skill asset-class-report --run-id <run>  # the 13-section case; run it last
uv run saa-skill review-assign --run-id <run> # seeded peer-review pairing (§3.5)
uv run saa-skill method-scores --run-id <run> # six-dimension score: vote + CIO (§4.4)
uv run saa-agent llm-check                # one structured call: key, model, schema support
uv run saa-agent macro [--no-llm]         # stage 1: macro regime
uv run saa-agent cma-judge --run-id <run> # stage 2: select the final CMA per asset
uv run saa-agent covariance --run-id <run> [--no-llm]  # stage 3: choose the validated estimator
uv run saa-agent pc --run-id <run> [--no-llm]   # stage 4: the 15 PC agents
uv run saa-agent cro --run-id <run> [--no-llm]  # stage 5: a risk report per candidate
uv run saa-agent peer-review --run-id <run> [--no-llm]  # stage 5: two reviews per agent
uv run saa-agent vote --run-id <run> [--no-llm]  # stage 5: Borda ballots + tally
uv run saa-agent revise --run-id <run> [--no-llm]  # stage 5: the shortlist revises
uv run saa-agent cio --run-id <run> [--no-llm]     # stage 6: allocation + board memo
uv run saa-skill stress --run-id <run>    # Phase 4: crisis replays and shocks
uv run saa-skill evaluate --run-id <run>  # Phase 4: what the recommendation did after as_of
uv run saa-run --as-of <d> --run-id <run> [--no-llm] [--cap-usd 8] [--from <stage>]  # everything
# `saa-data ingest` and `saa-run` stop unless WRDS authenticates; --no-wrds proceeds on public
# data deliberately (decision 87). wrds-login is interactive, so a human runs it, not an agent.
uv run saa-backtest run --name <n> --start <d> --end <d> --every 6   # free runs at many dates
uv run saa-backtest regimes|sensitivity ...  # regime stress test | policy-setting sensitivity
uv run saa-backtest compare --name <n> --runs <run> <run>  # run-to-run variation (decision 72)
uv run saa-showcase [export]              # the one demonstration surface (decisions 78, 80)
uv run saa-showcase backfill               # save the CIO's blends for runs made before decision 82
# the website is GitHub Pages, built by .github/workflows/site.yml; publish from the Showcase's
# "Runs on the website" panel (decision 85, docs/publishing.md)
# it hides --no-llm runs unless --all-runs; names: config/run_names.yaml (decision 79)
uv run saa-contracts                      # regenerate schemas/ after changing a contract
```

## Map

```
config/       universe.yaml (18 assets) · macro_series.yaml (62 FRED series) · ips.yaml
              macro_scoring.yaml · signals.yaml · data_sources.yaml · cma_inputs.yaml · method_scoring.yaml · voting.yaml
              cma.yaml · cma_validation.yaml · wrds.yaml
src/saa/
  config.py   loads and cross-validates every config file; `load_config()`
  ips.py      IPS model + `check_compliance()` — the CRO and CIO share this one function
  llm.py      Anthropic client: model tiers, budget, retries, schema-constrained judgments
  contracts/  one model per JSON file the pipeline writes; `registry.py` is the index
  data/       sources/ (8 connectors) · lake.py (versioned parquet) · store.py (DataStore)
              history.py (18-asset spliced returns) · equity_valuation.py (WRDS group
              aggregates) · validation.py · pipeline.py
  skills/     deterministic, no LLM: historical_analysis/ · macro_regime/ · covariance/
              cma_methods/ · signals/ · scenarios/ · asset_class_report/ ·
              portfolio_construction/ · risk/ · peer_review/ · method_scoring/ · voting/ ·
              ensemble/ · evaluation/ · stress/ · grounding/
  orchestrate.py  `saa-run`: every stage in order, resumable, one spend cap
  backtest.py     `saa-backtest`: free runs at many dates, regime and sensitivity tests
  explorer/       `saa-showcase`: run bundles, local server, web/ (HTML, CSS, JS, no build;
                  engine.js is the page's what-if arithmetic). The Streamlit dashboard, the
                  explorer and the Agent Studio were folded into it and removed (decision 80).
  agents/     LLM agents: macro/ · cma_judge/ · covariance/ · pc/ · pc_researcher/ · cro/ ·
              peer_review/ · vote/
              revision/ · cio/
              (each AGENT.md + agent.py; cma_judge/assets/ holds the 18 per-asset
              description files of Exhibit 3)
schemas/      generated JSON Schemas — never edit by hand
results/runs/ tracked: one folder per pipeline run (agent outputs, reports, board memo)
results/backtests/ tracked: backtest, regime and sensitivity summaries (aggregates only)
data/         mostly git-ignored: raw payloads, caches, ingestion logs. The public curated
              datasets ARE tracked (~21 MB) so a clone runs without a FRED key; WRDS extracts
              and the CRSP-spliced history never are. `saa-data build-history` rebuilds those.
              catalog.json lists the public data; catalog.local.json (ignored) the rest.
```

## Rules

**Data**
- Tickers and series IDs live in `config/`, never in code.
- Agents and skills read data only through `DataStore`. No direct file or network reads.
- Anything that feeds a backtest passes `as_of`; respect `available_from` and never use
  `evaluation_only` series (NBER dates) as an input.
- Record `store.provenance()` in every output header.

**Licensed data (WRDS/CRSP)**
- Never commit or publish WRDS data itself: extracts, firm- or bond-level rows, or the
  curated `wrds/` datasets stay in git-ignored `data/`. Research results computed from them
  (CMA estimates, validation statistics, evidence tables) may be published (owner's
  ruling, 2026-10-01).
- Every WRDS-backed history link has a public fallback, so the pipeline still runs without
  credentials. Keep it that way. The fallback is never taken silently: `saa-data ingest` and
  `saa-run` stop unless WRDS authenticates, and only `--no-wrds` takes it (decision 87).
- Pipeline runs are written to the tracked `results/runs/<run_id>/` and committed with the
  work that produced them. A contract may quote an aggregate (a payout yield, a CAPE) but never
  carry licensed rows or a return series; check before committing a run from a new stage.
  Throwaway runs go elsewhere with `--run-dir` or `SAA_RUNS_DIR`; backtest runs go to the
  git-ignored `data/backtests/`, and only their aggregates to `results/backtests/`.

**Contracts**
- Change a contract model → `uv run saa-contracts` → `uv run pytest` → bump `SCHEMA_VERSION`
  in `contracts/base.py` (minor for additive, major for breaking).
- The header is machine-written. An LLM only ever fills a *judgment* model nested in the body.
- Models forbid extra fields. A renamed field must fail loudly, not vanish.
- Percent everywhere, named `_pct` (5.0 = 5%). Ratios — Sharpe, beta, correlation — carry no
  suffix. `metrics.py` returns decimals and the skill converts once at the boundary.

**Agents and LLM**
- An agent is four things (paper §3.2): an `AGENT.md` description, scripts, skills, and an
  output contract. Keep arithmetic in scripts and judgment in the model.
- Skills never call an LLM. If it needs a model, it belongs in an agent.
- Route by tier with `tier_for("<agent>")`: the agent-to-tier map is `saa.llm.AGENT_TIERS`
  (decision 51; Opus 5.5 and Sonnet 5.5 by default). Record every call in
  `header.model_calls`; the project's total API budget is $210–290.
- Provider is `SAA_LLM_PROVIDER`: `anthropic` (default, paid runs), or `openrouter` / `gemini`
  (dry runs on free models; `OPENROUTER_API_KEY` or `GEMINI_API_KEY`, and `SAA_<X>_MODEL`).
  See `.env.example`.
- Every agent states in its narrative that the IPS is a draft while `ips.status == "draft"`.

**Code**
- `ruff format` + `ruff check` before committing; line length 100.
- Comments explain *why*; the code already says what.
- New parser, metric or rule gets a unit test. Integration tests must skip without a data lake.
- Choices between methods are settled with measured evidence (e.g. tracking error), and the
  number goes in the doc that records the choice.

**Git**
- Branch per piece of work, PR into `main`; never commit `data/`, `.env`, `*.pdf`, or credentials.
- Sync with `main` before starting: two people work in parallel here.

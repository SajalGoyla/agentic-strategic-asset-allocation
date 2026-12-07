# Agentic Strategic Asset Allocation

A scaled replication of Ang, Azimbayev & Kim (2026), *The Self-Driving Portfolio*: LLM agents
classify the macro regime, build capital market assumptions (CMAs) for 18 asset classes,
choose a covariance estimate, construct 15 candidate portfolios, risk-report, peer-review and
vote on them, and a CIO agent blends them into one IPS-compliant allocation with a board memo.
Phase 4 adds historical backtests, stress tests and a dashboard.

**Status:** all four phases complete (`docs/status.md`). Results and the write-up:
`docs/final_report.md`; the stress-test memo: `docs/stress_test_memo.md`; the presentation:
https://claude.ai/artifact/3u5rshFcMe1rt3bZU9P6Ni (source in `docs/presentation/professor-deck/`). The project is complete
(`docs/status.md`).

## Quickstart

```bash
uv sync --extra viz                    # Python >= 3.11; runtime, dev and dashboard dependencies
cp .env.example .env                   # FRED_API_KEY (free); ANTHROPIC_API_KEY for paid runs
uv run saa-data ingest                 # fetch every public source, build history, validate
uv run pytest -n 8 --dist loadfile     # the full test suite (~5 min)

# the whole pipeline, free: rule-based macro call, auto-blend CMAs, deterministic vote and CIO
uv run saa-run --as-of 2026-10-01 --run-id demo --run-dir data/demo --no-llm

# the same with the LLM agents (about $5-6 on Claude; --cap-usd bounds the whole run)
uv run saa-run --as-of 2026-10-01 --run-id claude5 --cap-usd 8

uv run saa-dashboard                   # the dashboard on the tracked results
uv run saa-explorer                    # the interactive explorer; new runs appear on their own
uv run saa-studio                      # the Agent Studio: drag agents, step through, inspect, vote
uv run saa-showcase                    # the same, visual-first: a premium product-page edition
```

`saa-run` chains every stage below and writes `results/runs/<run-id>/` (tracked) unless
`--run-dir` says otherwise. It resumes with `--from <stage>` and stops early with `--to`.

## The pipeline, stage by stage

| Stage | Command | What it writes |
|---|---|---|
| 1. Macro regime | `saa-agent macro` | `macro/macro-view.json`, `regime_history.json` |
| 2. Asset classes | `saa-skill historical-analysis`, `cma-methods`, `signals`; `saa-agent cma-judge`; `saa-skill scenarios`, `asset-class-report`, `cma-validate` | `cma/<asset>/*.json`, the 13-section case per asset |
| 3. Covariance | `saa-agent covariance` | `pc/covariance.json`, with the estimator's out-of-sample record |
| 4. Portfolio construction | `saa-agent pc` | `pc/<agent>/pc_proposal.json` (15 candidates) |
| 5. Review | `saa-agent cro`, `peer-review`, `vote`, `revise` | `review/...`, revised proposals |
| 6. CIO | `saa-agent cio` | `cio/cio_decision.json`, `reports/board_memo.md` |
| Phase 4 | `saa-skill stress`, `saa-skill evaluate` | `evaluation/stress.json`, `evaluation/evaluation.json` |

Every agent command takes `--run-id`, `--as-of`, `--run-dir` and `--no-llm` (no API key, no
spend). `CLAUDE.md` lists every command; `DESIGN.md` explains the architecture.

## Backtests, stress tests and sensitivity

```bash
# free pipeline runs every 6 months, each evaluated on what happened afterwards
uv run saa-backtest run --name semiannual-free --start 2001-06-30 --end 2025-06-30 --every 6
# aggregate paid runs (or any runs) the same way
uv run saa-backtest summarize --name paid --runs results/runs/claude-2008-06 results/runs/claude-2020-01
# one date under each forced macro regime
uv run saa-backtest regimes --name regimes-2026-10 --as-of 2026-10-01
```

Runs go to `data/backtests/` (git-ignored); summaries to `results/backtests/` (tracked).

## Reproducing and validating

1. **Environment.** `uv sync --extra viz` installs the locked versions in `uv.lock`.
2. **Data.** `uv run saa-data ingest`, then `uv run saa-data validate` (expect every check to
   pass, with one warning: USD EM debt history starts 1993-06). Without WRDS credentials the
   licensed links fall back to public proxies; the pipeline runs either way.
3. **Tests.** `uv run pytest -n 8 --dist loadfile`. No API key and no network: LLM calls are
   faked. Integration tests skip without a data lake.
4. **A free end-to-end run.** `uv run saa-run --as-of 2026-10-01 --run-id check --run-dir
   data/check --no-llm`, then read `data/check/reports/board_memo.md` and
   `data/check/reports/stress.md`.
5. **The backtest.** `uv run saa-backtest run --name check --start 2016-06-30 --end
   2022-06-30 --every 12` (about 10 minutes), then compare `results/backtests/check/summary.md`
   with `results/backtests/semiannual-free/summary.md` for the overlapping dates.
6. **The paid runs.** Every tracked run under `results/runs/` records its data versions
   (`header.provenance`) and every model call with its cost (`header.model_calls`).
   `DataStore(run_ids=...)` reloads the exact data versions a run used.

`docs/final_report.md` §"How to validate" walks through each check and what to expect.

## Layout

```
config/          universe (18 assets), macro series, IPS, scoring, stress scenarios ...
src/saa/
  orchestrate.py `saa-run`: the whole pipeline
  backtest.py    `saa-backtest`: historical backtests and the regime stress test
  agents/        LLM agents (macro, cma_judge, covariance, pc, pc_researcher, cro,
                 peer_review, vote, revision, cio): AGENT.md + agent.py each
  skills/        deterministic skills (no LLM): SKILL.md + Python each, including
                 evaluation/ and stress/ (Phase 4)
  contracts/     one model per JSON file the pipeline writes; registry.py is the index
  data/          connectors, versioned parquet lake, DataStore (point-in-time reads)
  viz/           the dashboard: loaders, Plotly figures, Streamlit app
results/runs/    tracked pipeline runs (agent outputs, reports, board memos)
results/backtests/  tracked backtest and stress summaries (aggregates only)
docs/            status, decisions, IPS, contracts, data sources, final report, memo, deck
schemas/         generated JSON Schemas (`uv run saa-contracts`)
data/            git-ignored: raw payloads, curated parquet, throwaway runs
```

## Data

Public sources (FRED, Yahoo Finance, Ken French, Treasury, Shiller, the Philadelphia Fed's SPF,
World Bank) plus optional licensed WRDS/CRSP data. WRDS data stays in the git-ignored `data/`
folder and is never committed; results computed from it may be published (owner's ruling,
2026-10-01). Agents read data only through `DataStore`, which filters on each row's
`available_from` date, so a run as of a past date sees only what was public then. See
`docs/data_sources.md` and `docs/asset_data_map.md`.

### WRDS (licensed, optional)

```bash
# add WRDS_USERNAME to .env, then in your own terminal:
uv run saa-data wrds-login     # prompts for the password, saves it to the PostgreSQL password file
uv run saa-data wrds-check     # which WRDS tables your subscription can read
```

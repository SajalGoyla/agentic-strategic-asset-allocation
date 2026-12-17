# Agentic Strategic Asset Allocation

A scaled replication of Ang, Azimbayev & Kim (2026), *The Self-Driving Portfolio*. LLM agents:
1. classify the macro regime;
2. build capital market assumptions (CMAs) for 18 asset classes;
3. choose a covariance estimate;
4. construct 15 candidate portfolios;
5. risk-report, peer-review and vote on the candidates.

A CIO agent then blends them into one allocation that meets the investment policy (IPS), and
writes a board memo. Stress tests, evaluations after the as-of date, and an interactive
dashboard complete it.

**The dashboard:** https://agentic-strategic-asset-allocation.github.io/agentic-strategic-asset-allocation/

**The write-up:**
- `docs/final_report.md`: the results.
- `docs/stress_test_memo.md`: the stress tests.
- `docs/presentation/professor-deck/`: the slides.
- `docs/status.md`: what is done.
- `docs/decisions.md`: why each choice was made, decision by decision.

**Authors:** Sajal Kumar Goyla and Shambhawi Bhure.

## Handover: running it yourself

This section is for anyone taking the project over. It goes from a fresh computer to a new run
on the website. For a shorter, non-technical guide to publishing runs only, see
`docs/publishing.md`.

### 1. One-time setup

You need [uv](https://docs.astral.sh/uv/) (it installs Python too), Git, the
[GitHub CLI](https://cli.github.com) signed in with `gh auth login`, and write access to this
repository.

```bash
gh repo clone agentic-strategic-asset-allocation/agentic-strategic-asset-allocation
cd agentic-strategic-asset-allocation
uv sync                          # Python >= 3.11 and the locked dependencies (uv.lock)
cp .env.example .env             # then fill in the keys below
uv run saa-data build-history    # the 18 asset histories, from the public data in the repo
```

**Keys in `.env`:**
- `ANTHROPIC_API_KEY`: needed to make a run, since the agents are Claude models. The default
  models are set in `saa.llm.AGENT_TIERS`.
- `FRED_API_KEY`: needed only to fetch newer data (see step 2). It is free from FRED.
- `WRDS_USERNAME`: needed unless you pass `--no-wrds`. `saa-data ingest` and `saa-run` stop
  rather than fall back to public proxies without being told to. See
  [WRDS](#wrds-licensed-required-unless---no-wrds).

The public data the pipeline needs is committed in `data/`. A fresh copy can therefore run
straight away, using data up to the last date someone committed.

### 2. Fresh data (for a run at a recent date)

```bash
uv run saa-data ingest      # fetch every source, rebuild the history, validate
uv run saa-data status      # the dataset versions now on this computer
```

**This stops unless WRDS authenticates.** Seven of the eighteen asset histories splice licensed
CRSP returns for the years before their ETFs existed, so a lake built without them is a
different starting point — the common history begins in 1993 rather than 1980. Rather than take
that silently, the command prints why, tells you how to authenticate, and exits:

```
=== This run needs licensed WRDS data, and it is not available.
    ... fe_sendauth: no password supplied

How to authenticate (one time per machine):
  1. Set your Wharton account name in .env:  WRDS_USERNAME=<your wrds username>
  2. Save the password, approving the Duo prompt if one appears:  uv run saa-data wrds-login
  3. Confirm the tables this account can read:  uv run saa-data wrds-check
Then run the same command again.

    Or, to run deliberately on public data only, pass --no-wrds.
```

**Without WRDS access**, say so once and everything works from public data:

```bash
uv run saa-data ingest --no-wrds    # skips CRSP; splices the history a clone would build
```

Ingesting writes new data versions on your computer only. Committing them is optional: commit
them if others should run from the same data. Licensed CRSP data stays on your computer and is
never committed (see [Data](#data)).

**After pulling:** if `saa-data status` stops showing data you know you have, run
`uv run saa-data catalog-recover` once.

### 3. Make a run

```bash
uv run saa-run --as-of 2027-03-31 --run-id march-2027
```

This checks WRDS the same way, before the first model call, so a run never spends money and
then turns out to have been built on fallbacks you did not choose. Add `--no-wrds` to skip the
check. On `saa-run` that flag only skips the check: it cannot remove licensed data already
spliced into your lake, so for a genuinely public-only run do the `saa-data ingest --no-wrds`
above first.

`--as-of` is the date the agents look from; they only see data public by then. `--run-id`
names the folder, `results/runs/<run-id>/`: use letters, digits and hyphens. A run takes
about 15–25 minutes.

**If a run stops part way** (a network error, say), resume it from the stage that failed. The
stage names are listed in `saa-run --help`:

```bash
uv run saa-run --as-of 2027-03-31 --run-id march-2027 --from cio
```

**The finished run** holds every agent's output as JSON, plus readable reports in
`results/runs/<run-id>/reports/`, including `board_memo.md`.

### 4. Look at it, and choose what the website shows

Open the dashboard on your computer:
- double-click **Open Showcase.bat** (Windows) or **Open Showcase.command** (Mac), or
- run `uv run saa-showcase`.

It shows every run on this computer, including ones not on the website, and picks up a new
run by itself.

**Then publish:**
1. Click **Runs on the website** at the top right.
2. Switch each run on (shown on the website) or off, and rename it if you like.
3. Press **Publish to the website**.

The panel shows each step. It then opens a pull request on GitHub with the switched-on runs
and the names, which merges itself once the site's checks pass. The website updates a few
minutes later.

**Runs that cannot be switched on:** unfinished runs, runs made without the agents, and run
folders holding anything other than JSON and Markdown. The panel says why.

**By hand, without the panel:** names and switches live in `config/run_names.yaml`:

```yaml
march-2027:
  name: March 2027
  publish: true
```

Commit that file and the run folder on a branch, and open a pull request into `main`.

### 5. How the website is built

`.github/workflows/site.yml` runs on every pull request and every push to `main`:
1. It installs the project.
2. It rebuilds the history from the committed public data.
3. It runs the dashboard, publishing and data tests.
4. It exports the site (`uv run saa-showcase export`).
5. It checks that the site carries no licensed data and no unpublished run
   (`.github/check_site.py`).

A push to `main` then deploys the site to GitHub Pages.

**Never published:** licensed CRSP data. The asset charts on the website are built from public
data only, while the agents' statistics on it are computed from the full data, which the
licence allows (decision 84). Each run's eight CIO blends come from the run folder itself
(decision 82), so the build needs no private data.

**Repository settings this relies on** (owner only):
- *Settings → Pages → Source: GitHub Actions*.
- *Settings → General → Allow auto-merge* and *Automatically delete head branches*.
- An **active** ruleset on the default branch requiring a pull request and the **check**
  status.

Without the ruleset, publishes wait for the owner to merge them rather than merging before
their checks (decision 86).

### 6. Before changing code

```bash
uv run pytest -n 8 --dist loadfile                 # all tests (~5 min); no API key or network
uv run ruff format src tests && uv run ruff check src tests --fix
```

**Ground rules:**
- Work on a branch, and open a pull request into `main`.
- `CLAUDE.md` holds the rules: data access, licensing, output contracts, and every command.
- `DESIGN.md` explains the architecture.
- If you change an agent's output format, run `uv run saa-contracts` and bump `SCHEMA_VERSION`
  in `src/saa/contracts/base.py`.
- Record the choice in `docs/decisions.md`.

## The pipeline, stage by stage

`saa-run` chains every stage below. Each stage can also be run alone with the command shown,
which takes `--run-id` and `--as-of`. `CLAUDE.md` lists them all.

| Stage | Command | What it writes |
|---|---|---|
| 1. Macro regime | `saa-agent macro` | `macro/macro-view.json`, `regime_history.json` |
| 2. Asset classes | `saa-skill historical-analysis`, `cma-methods`, `signals`; `saa-agent cma-judge`; `saa-skill scenarios`, `asset-class-report`, `cma-validate` | `cma/<asset>/*.json`, the 13-section case per asset |
| 3. Covariance | `saa-agent covariance` | `pc/covariance.json`, with the estimator's out-of-sample record |
| 4. Portfolio construction | `saa-agent pc` | `pc/<agent>/pc_proposal.json` (15 candidates) |
| 5. Review | `saa-agent cro`, `peer-review`, `vote`, `revise` | `review/...`, revised proposals |
| 6. CIO | `saa-agent cio` | `cio/cio_decision.json`, `cio/cio_ensembles.json`, `reports/board_memo.md` |
| After the run | `saa-skill stress`, `saa-skill evaluate` | `evaluation/stress.json`, `evaluation/evaluation.json` |

Each run's own policy is frozen in `results/runs/<run-id>/policy.json`, so editing
`config/ips.yaml` later never re-judges an old run (decision 81).

## Reproducing and validating

1. **Data.** Run `uv run saa-data validate`; every check should pass, with one warning: USD EM
   debt history starts in 1993-06. Without WRDS the licensed links fall back to public
   proxies, and the pipeline runs either way.
2. **Tests.** `uv run pytest -n 8 --dist loadfile`. LLM calls are faked, and the integration
   tests skip without a data lake.
3. **A tracked run.** Every run under `results/runs/` records the exact data versions it used
   (`header.provenance` in each file). `DataStore(run_ids=...)` reloads them.
4. **The dashboard export.** `uv run saa-showcase export --out data/site` writes the same site
   the workflow deploys, and `uv run python .github/check_site.py data/site` checks it.

`docs/final_report.md`, section "How to validate", walks through each check.

## Layout

```
config/          universe (18 assets), macro series, IPS, scoring, stress scenarios,
                 run_names.yaml (run names, and which runs the website shows)
src/saa/
  orchestrate.py `saa-run`: the whole pipeline, resumable
  agents/        LLM agents (macro, cma_judge, covariance, pc, pc_researcher, cro,
                 peer_review, vote, revision, cio): AGENT.md + agent.py each
  skills/        deterministic skills (no LLM): SKILL.md + Python each
  contracts/     one model per JSON file the pipeline writes; registry.py is the index
  data/          connectors, versioned parquet lake, DataStore (point-in-time reads)
  explorer/      `saa-showcase`: the dashboard (bundle.py, server.py, web/), and
                 publish.py (the Runs panel)
results/runs/    tracked pipeline runs (agent outputs, reports, board memos)
results/backtests/  tracked backtest and stress summaries (aggregates only)
docs/            status, decisions, IPS, contracts, data sources, final report, publishing
schemas/         generated JSON Schemas (`uv run saa-contracts`)
data/            public curated data (tracked); everything else here is git-ignored
.github/         the website's build and deploy workflow, and its final check
Open Showcase.*  double-click launchers for the dashboard
```

## Data

Public sources: FRED, Yahoo Finance, Ken French, the US Treasury, Shiller, the Philadelphia
Fed's SPF and the World Bank. Licensed WRDS/CRSP data is required unless you pass `--no-wrds`.

**WRDS rule:** WRDS data, and anything built from it row by row, stays in git-ignored files on
your computer. It is listed in `data/catalog.local.json`, which is not committed (decision 83).
Results computed from it, such as estimates and statistics, may be published (owner's ruling,
2026-10-01).

**Point-in-time reads:** agents read data only through `DataStore`, which filters on each row's
`available_from` date. A run as of a past date therefore sees only what was public then.

See `docs/data_sources.md` and `docs/asset_data_map.md`.

### WRDS (licensed; required unless `--no-wrds`)

```bash
# add WRDS_USERNAME to .env, then in your own terminal:
uv run saa-data wrds-login     # prompts for the password, saves it to the PostgreSQL password file
uv run saa-data wrds-check     # which WRDS tables your subscription can read
uv run saa-data ingest         # fetches the WRDS extracts with everything else
```

`wrds-login` asks for your Wharton password and may raise a Duo approval, so run it yourself in
a terminal: it is the one step a coding agent should not do for you.

**No WRDS account?** Everything runs on public data once you say so explicitly:

```bash
uv run saa-data ingest --no-wrds
uv run saa-run --as-of <date> --run-id <name> --no-wrds
```

The seven CRSP-backed legs then fall back to public proxies and report `months_used = 0`, and
the common history starts in 1993 instead of 1980 (decision 87).

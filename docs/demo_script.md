# Live demo script (about 10 minutes)

The explorer (`uv run saa-explorer`, decision 76) is the best live tour: Story, then
Architecture with Replay, Capital flow, Committee with Play the vote, Trust.

For the final presentation (the deck: https://claude.ai/artifact/3u5rshFcMe1rt3bZU9P6Ni; the demo follows its slide 12). Everything shown runs from the tracked repository; nothing needs
an API key except step 6, which is optional and costs about $5.50.

## Before the session

```bash
uv sync --extra viz
uv run saa-data status          # the lake is present and current
uv run saa-dashboard            # leave it open on http://localhost:8501
```

Pick `claude3` in the sidebar (the reference run, as of 2026-10-01).

## 1. The question (1 min)

"Can a team of LLM agents do what an investment committee does: read the economy, forecast
18 asset classes, propose and challenge portfolios, and recommend one that obeys the policy?"
Show `docs/ips.md`: 8-12% volatility, CPI + 3% return floor, -25% drawdown, 6% tracking error
against 60/30/10, no leverage, no shorting, all hard.

## 2. Stage 1: the macro call (1 min) — dashboard, "Macro" tab

The four dimension scores; the regime (expansion, confidence 0.35); the narrative explaining
why the call is uncertain. Point out that low confidence is flagged in the board memo
(the IPS's escalation rule) and makes the covariance agent keep its default.

## 3. Stage 2: CMAs (1.5 min) — "CMAs" tab

The candidate methods per asset as dots, the judge's selection as a diamond. Pick
`us_growth`: the methods disagree by several points; read the judge's rationale. The hard
constraint: the final estimate must lie inside the methods' range.

## 4. Stages 3-6: from 15 candidates to one portfolio (2.5 min) — "Capital flow & vote"

The vote (shortlist in blue), then the Sankey: which candidates the CIO blended and where the
money ends up. Then "Overview": the allocation against 60/30/10, the metrics, and the repair
note ("reweighted ... 6.1% of the portfolio"): averaging pulls volatility under the 8% floor
and the CIO shifts weight toward peer-approved methods to meet it. "Board memo" tab: the memo
a committee would read.

## 5. Does it work? (2.5 min) — "Stress & out-of-sample", "Backtests"

- Stress: the recommendation against the benchmark in 2008, 2020, 2022 and four shocks.
- Backtests, `semiannual-free`: 49 dates, 2001-2025, the free pipeline evaluated on what
  happened next. Read the headline numbers from `docs/final_report.md` §5; show the excess
  return bars, then the regime stress table (`results/backtests/regimes-2026-10/regimes.md`).

## 6. The machinery (1.5 min) — terminal

```bash
uv run saa-run --as-of 2020-01-31 --run-id demo-2020 --run-dir data/demo-2020 --no-llm
```

About two minutes for the free pipeline at a past date, then select the folder in the
dashboard's sidebar ("…or a run folder"). Optional, paid: the same with `--cap-usd 8` and
without `--no-llm`.

## Likely questions

- *Is the backtest out of sample?* The free pipeline's is, apart from macro data revisions
  (8 of 62 series have vintages). The LLM runs are not cleanly: the model has read about 2008.
- *Why not hold the benchmark?* Its backtest drawdown (about -30%) breaches the -25% limit.
- *What does the LLM add over the rules?* Compare the paid runs with the free run at the same
  date (`docs/final_report.md` §5.3).

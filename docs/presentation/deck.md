---
marp: true
paginate: true
title: The Self-Driving Portfolio, replicated
---

<!-- The delivered deck is the 13-slide talk for the adviser (decision 75): https://claude.ai/artifact/3u5rshFcMe1rt3bZU9P6Ni, source in docs/presentation/professor-deck/. This Marp outline is kept as the starting point for a longer version for a class. -->

# The Self-Driving Portfolio, replicated

An agentic strategic asset allocation pipeline

Sajal Goyal · Shambhawi Bhure
Advisor: Prof. Paul Glasserman · CBS, Fall 2026

---

## The question

Can a team of LLM agents do an investment committee's job?

- read the economy → **macro regime**
- forecast 18 asset classes → **capital market assumptions**
- propose, challenge and vote on portfolios → **15 candidates, 30 peer reviews**
- recommend one that obeys the policy → **CIO allocation + board memo**

Replicating Ang, Azimbayev & Kim (2026), at a scale we can afford: about $5.50 a run.

---

## The policy every agent works under (IPS)

| Limit | Value | Hard? |
|---|---|---|
| Expected volatility | 8-12% | both sides |
| Real return | ≥ CPI + 3% | yes |
| Backtest drawdown | ≥ −25% | yes |
| Tracking error vs 60/30/10 | ≤ 6% | yes |
| Leverage, shorting, weight limits | none, none, none | – |

Set with the faculty advisor, 2026-09-25.

---

## The pipeline

1. **Macro agent** — 62 FRED series → four dimension scores → regime + confidence
2. **18 CMA judges** — 7 forecasting methods per asset → one judged estimate
3. **Covariance agent** — 5 validated risk models → one choice
4. **15 portfolio agents** — equal weight to risk parity to Black-Litterman
5. **CRO, peer review, Borda vote, revision of the top 5**
6. **CIO agent** — 8 ensemble techniques → one compliant allocation

Arithmetic in scripts, judgment in the model; every output a validated contract.

---

## Result: the reference run (`claude3`, as of 2026-10-01)

| | Ours | Paper | 60/30/10 |
|---|---|---|---|
| Expected return | 6.74% | 6.87% | 6.65% |
| Volatility | 8.00% | 7.54% | 9.37% |
| Sharpe | 0.39 | 0.43 | 0.32 |
| Effective assets | 14.8 | 11.2 | – |
| Backtest drawdown | −23.3% | −25.6% | −29.8% ✗ |

37% equity, 48% bonds, 15% real assets. The benchmark breaches the drawdown limit.

---

## What we had to solve along the way

- **Risk-only methods became cash funds** (cash has 0.6% volatility, no weight limits)
  → build them without cash-like assets (the advisor's option 2)
- **A hard 8% floor without leverage** → the CIO shifts weight between peer-approved methods,
  never moving more than 20% of the portfolio
- **"How is the covariance estimated? Validated?"** → five estimators, each scored on 26 years
  of out-of-sample forecasts; an agent chooses among them

---

## Does it work out of sample?

The free pipeline (rule-based stand-ins for the LLMs), every 6 months 2001-2025, judged on what
happened next:

| | Recommendation | 60/30/10 |
|---|---|---|
| Return, next 12 months | 8.69% | 8.79% |
| Volatility | 8.1% | 8.3% |
| Sharpe | 1.16 | 1.09 |
| Beat the benchmark | 49% of windows | – |

- **Blends beat single picks**: +0.7 to +3.0pp when the CIO blended methods, −1.7pp when it
  picked one — the paper's case for an ensemble CIO
- Leads after downturns, lags in expansions (less equity)
- 2 of 49 dates: no allocation met the IPS (record-low yields vs CPI + 3%) → the CIO escalated

---

## The paid agents at past dates ($20.8 for four runs)

| As of | Paid CIO | Next 12 months: paid | free | 60/30/10 |
|---|---|---|---|---|
| Jun 2008 | blend, 28% repaired to the 8% floor | −18.4% | −15.7% | −12.6% |
| Jan 2020 | meta-optimisation, no repair | 10.0% | 10.8% | 13.0% |
| Jan 2022 | **escalated**: nothing met CPI + 3% | – | −10.1% | −9.0% |

- LLM CMA judges sit **~0.4pp below** the rule-based blend at every date
- A hard volatility floor on calm data **adds risk before a crisis** (2008)
- Repeat of the reference run: same ensemble, **3.4%** of holdings different

---

## Stress tests (`claude3`)

| Scenario | Recommendation | 60/30/10 |
|---|---|---|
| 2008 crisis replay | −23.5% | −30.4% |
| Dot-com bust | −3.2% | −19.3% |
| COVID crash | −9.1% | −10.1% |
| 2022 inflation shock | −17.9% | −17.7% |
| Rates +200bp | −12.1% | −10.9% |

Strong in equity-led crises; duration is the weak spot.

---

## Robustness

- **Macro regime forced** to each of four regimes: equity 27-36%, Sharpe 0.43-0.52 —
  the allocation is robust to the regime call
- **Volatility floor** 7% / 8% / 9%: 9% forces a concentrated, 53%-equity portfolio —
  the floor is the setting that shapes the result most
- **Covariance estimator**: changes 10-50% of holdings, mainly through the floor

---

## Live demo

Dashboard: macro scorecard → CMA comparison → capital flow → board memo → stress → backtests

`uv run saa-run --as-of 2020-01-31 --run-id demo --no-llm` — the whole pipeline, free, at a
past date, in about two minutes

---

## Limits and what is next

- LLM look-ahead: the model has read about 2008, 2020 and 2022
- Macro data: 8 of 62 series have real-time vintages
- Run-to-run variation in the revisions and the CIO's choice (small at the reference date)
- Policy questions the runs raise: a volatility floor that adds risk after calm periods;
  a real-return floor that low yields make infeasible
- Next: paid runs at more dates; real-time macro vintages; costs and taxes

Code, runs and every decision with its evidence: the repository (`docs/final_report.md`).

# Decision log

One entry per decision that would otherwise be re-litigated or silently reversed: what we chose,
why, and what it costs. Newest last. Status is **settled**, **provisional** (works, revisit when
cheap) or **open**.

---

### 1. Tickers and series IDs live in config, never in code — settled, 2026-09-14
The paper names no ETF tickers and no FRED series. Every such choice is ours, so it belongs
where it can be reviewed and changed without touching code: `config/universe.yaml` and
`config/macro_series.yaml`. `load_config()` cross-validates them.

### 2. Public data first, licensed data as an upgrade — settled, 2026-09-15
The project had no paid data and no manual inputs; WRDS arrived later. Every asset therefore has
a public history chain, and CRSP links sit *in front of* those public links rather than replacing
them. Consequence: the pipeline still runs for a collaborator without WRDS, with slightly
different pre-ETF history, and licensed extracts never have to leave `data/`.

### 3. Splice pre-ETF history, ordered by measured tracking error — settled, 2026-09-15
ETFs only overlap from 2010; the paper backtests from 1996. Each asset gets an ordered chain of
proxies, chosen by scoring candidates against their own ETF over the overlap (about 950 CRSP
funds were tested). Evidence overturned intuition twice: returns computed from Treasury yields
beat the index funds, and Moody's-yield synthetics lost badly to a corporate bond fund.
Consequence: every month carries its source, and weak links (gold pre-2000, commodities
pre-2006) are disclosed rather than hidden. See `docs/asset_data_map.md`.

### 4. Availability dates on every row, not a backtest-time filter — settled, 2026-09-15
Look-ahead is prevented at the data layer: each row carries `available_from`, revised series keep
ALFRED vintages, and NBER dates are marked `evaluation_only`. Doing it later, in each agent,
would mean re-deciding it eighteen times. Cost: vintages only start in 1991-2016 depending on the
series, so early backtest dates fall back to revised values — recorded per indicator rather than
glossed over.

### 5. Immutable dataset versions with a catalog — settled, 2026-09-14
Each ingestion writes a new parquet file per dataset and records rows, date range and SHA-256.
Agents pin versions through `DataStore.provenance()`. This is what makes a run reproducible after
the data has moved on; the cost is disk, which is trivial at this size.

### 6. `psycopg2` directly instead of the official `wrds` package — settled, 2026-09-15
The `wrds` package pins SQLAlchemy < 2, which pandas 3 cannot use; every query failed with a
confusing cursor error. We query WRDS over `psycopg2` and keep a `saa-data wrds-login` command
for the password file. Consequence: one less dependency conflict, and no interactive prompt can
hang a pipeline.

### 7. The contract envelope is machine-written — settled, 2026-09-16
Every output is `header` + `body`; the model only fills a judgment model nested in the body.
An agent therefore cannot invent its own provenance, cost or run id, and the schema handed to the
API stays small. Extra fields are forbidden so a rename fails loudly.

### 8. Deterministic skills, judgment in agents — settled, 2026-09-16
Following §3.2, arithmetic lives in skills that never call a model, and agents reason about the
results. This keeps runs reproducible, tests cheap, and the API bill attributable.

### 9. One definition per contract — settled, 2026-09-17
The historical-analysis skill briefly carried its own copies of the models it writes. They were
deleted; the skill now builds `saa.contracts` models directly, and a test asserts it. Duplication
that "mirrors field for field" drifts the moment either side changes.

### 10. Pipeline runs are a first-class object — settled, 2026-09-17
`saa.run.RunContext` owns the run id, the directory layout and the header. Without it each agent
invents its own paths. Ingestion logs moved to `data/ingestion_runs/` so `data/runs/` means one
thing. *(Landed on branch `feature/phase1-contracts-and-macro-inputs`; see `docs/status.md`.)*

### 11. IPS as machine-readable policy with provenance tags — settled, 2026-09-16
Each number in `config/ips.yaml` is tagged `[paper]`, `[faculty]` or `[proposed]`, and
`check_compliance()` is shared by the CRO and CIO. Encoding the paper literally disqualified the
paper's own example portfolio, which is what made the faculty conversation concrete.

### 12. Faculty answers: every limit binds hard, no weight limits — settled, 2026-09-25
Prof. Glasserman: treat the IPS limits as hard constraints, allow no leverage or shorting, and
impose no per-asset or per-group weight bounds — "why rule out the possibility of going all in on
one asset class". The binding constraints are therefore the 8-12% volatility band, the -25%
drawdown limit and the 6% tracking-error budget. Two consequences worth watching: a portfolio
forecast to earn *more* than CPI + 4% is disqualified like one that earns less, and unbounded
weights make the deliberation protocol, not the constraint set, the thing that keeps portfolios
sensible. The 60/40 benchmark is 60% US Large Cap / 30% Intermediate Treasuries / 10% IG
Corporates. `status` stays `draft` until the document is ratified as a whole.

### 13. Model routing, budget and retries in one place — settled, 2026-09-28
`llm.py` maps `Tier.FLAGSHIP` to Opus and `Tier.LOW_COST` to Sonnet, constrains output to the
judgment schema, retries twice, prices each call, and enforces a run budget that stops at a stage
boundary rather than mid-fan-out. The project's total API budget is $210-290, so per-call cost is
recorded from the first call rather than reconstructed later.

### 14. The macro agent may overrule the rule-based regime, but must say so — settled, 2026-09-28
The scoring script's classification is given to the model as a prior, not an instruction. This
keeps the paper's "LLM handles judgment" property while leaving an audit trail when the model
departs from the arithmetic.

### 15. Percent everywhere, with a `_pct` suffix — settled, 2026-09-29
`historical_stats` and `correlation_row` briefly used decimals because the skill computes them
that way, while the IPS, CRO, CIO and board memo used percent, as the paper states its figures.
Two conventions in one pipeline is a bug waiting for the CMA agents, which read the first and
write the second. Percent won: it matches the paper and changed one module instead of five.

A field carrying a percentage now ends in `_pct` and holds 5.0 for 5%; ratios (Sharpe, Sortino,
beta, correlation, skewness, kurtosis) keep no suffix. `metrics.py` still returns decimals,
because it is generic statistics code, and the skill converts once at the boundary.
Consequence: renaming fields breaks any reader, so `SCHEMA_VERSION` went to 1.0.0 under the
rule in `contracts/base.py` (major for a breaking change). That is a statement about the
contract format, not a claim that the project is finished.

### 16. Covariance matrices in decimal-squared, volatilities in percent — settled, 2026-09-29
`CovarianceBody.matrix` is what optimisers consume, so it stays in decimal-squared (a 20%
volatility is a variance of 0.04); `volatilities_pct` follows the percent rule. A covariance is
not a percentage, so this is not an exception to decision 15 — but the two numbers must agree,
and the contract validator now rejects a matrix whose implied volatility is off by more than
rounding. That catches a matrix written in percent-squared, which would be 100x off.

### 17. Ledoit-Wolf over all history is the default covariance — settled, 2026-09-29
Chosen by an out-of-sample test on 1993-2026 data (`skills/covariance/SKILL.md`). Risk forecasts
from all estimators were within noise of each other, so robustness decided it: the sample and
exponential estimators were singular in every year before 2008, because International
Sovereigns and Corporates share a proxy fund until 2007, while Ledoit-Wolf never was. Over all
history it also gave the best-conditioned matrices and the most accurate benchmark-volatility
forecast. The a-priori default of a 10-year window lost on every measure and was dropped. The
exponential estimator stays as the reactive alternative, with a 60-month half-life.
Consequence: any optimiser downstream can invert the matrix at every backtest date.

### 18. A fixed-income CMA method, and no placeholder numbers — settled, 2026-09-29
Exhibit 4's six methods are written for equities; §3.3 separately gives fixed-income agents "a
fixed-income CMA builder emphasising yield and credit-spread duration". It is now a method of
its own, `yield_building_block` (starting yield less expected credit losses), so bond and cash
agents get a yield-based candidate and not only historical ones. A method that does not apply
or lacks data now carries `expected_return_pct: null` and zero confidence, rather than a number
an LLM could mistake for an estimate, and every `cma_methods.json` lists all eight methods in
the same order. Making a required field nullable breaks readers, so `SCHEMA_VERSION` is 2.0.0.

### 19. CMA candidates are arithmetic, nominal, annual percent — settled, 2026-09-29
Optimisers take arithmetic means, and the historical and Black-Litterman methods produce them
natively. Yield, Gordon and survey methods produce compound returns, so they add half the
variance as an explicit `variance_addback_pct` component. The CAPE method adds expected
inflation (SPF CPI10) to the earnings yield: the paper's formula compares a real yield with
nominal candidates. Consequence: the judge compares like with like, and at 15% volatility the
add-back is about 1.1pp, which is worth knowing when reading the paper's figures side by side.

### 20. The regime-adjusted premium is predictive — settled, 2026-09-29
Averaging returns *during* past months in the current regime uses hindsight: a month is
labelled recession partly because of the crash in it. The method averages the excess return
over the 3-year horizon *after* each such month instead, then shrinks it toward the
unconditional premium (credibility weight n/(n+60)). On real data this moved US Large Cap in
expansion from +13.7% to +9.7% excess, next to the paper's 9.8%.

### 21. Black-Litterman risk aversion 2.5 — provisional, 2026-09-29
Calibrated from 1990-2026, δ = 5.4, which scales every equilibrium premium up by 2.2x because the
sample's equity returns were unusually strong. The literature value 2.5 (He & Litterman 1999) is
the default; `risk_aversion: historical` in `config/cma.yaml` restores the calibration. Revisit
when WRDS market caps replace ETF AUM as the weights.

### 22. WRDS valuation as group aggregates, built in the pipeline — settled, 2026-09-29
The equity CMA methods need payout, earnings and book yields per asset class with history, and
only the S&P 500 has them publicly (Shiller). The WRDS source now rebuilds rule-based stand-ins
each month from CRSP (CIZ `msf_v2`; the legacy `msf` stops at 2024-12), Compustat and I/B/E/S:
the top 500 US common stocks, the top 1,000 split at median book-to-market, ranks 1,001-3,000,
and all REITs. Rank rules, not vendor membership lists, because the lists are not in WRDS for
all five groups and the rules are transparent and reproducible. Fundamentals count six months
after fiscal year-end, so each month is point-in-time. Only the aggregates are stored; the
firm-level extract is never written, which keeps the licensed footprint small. The large-cap
dividend yield tracks Shiller's closely, which validates the construction. WRDS Bond Returns
supplies IG/HY yields from 2002 and CRSP the ETFs' monthly market values. Its `t_spread` field
was rejected as sparse and mis-benchmarked. Consequence: every WRDS-backed input has a public
fallback, and the CMA rationale names the input actually used.

### 23. Gordon uses net payout; the CAPE method prefers the ETF's P/E — settled, 2026-09-29
The Gordon yield is dividends plus buybacks less issuance, which pairs with aggregate (GDP)
growth. Dividends alone understate US income return, because buybacks are larger. The CAPE
method keeps the ETF's trailing P/E when a snapshot exists, because the aggregate earnings of US
small caps can be negative (loss-makers the index vendor's P/E excludes). WRDS is used only for
earlier dates, and never when negative. A WRDS valuation older than 190 days is rolled forward by
the ETF's price change, up to 400 days, since CRSP and Compustat are released only a few times
a year.

### 24. International valuation from Compustat Global — settled, 2026-10-01
International Developed and Emerging Markets had valuation only from the fund snapshot, i.e.
none before 2026-09. Compustat Global supplies it from 1994 for the same rule-based groups as the
US: the 700 largest firms headquartered in MSCI EAFE countries and the 1,200 largest in MSCI EM
countries, in dollars. Three findings shaped it. Annual dividend fields are mostly empty (under
a fifth of Australian and French firms), so dividends come from the security file's payment
records as a trailing 12-month yield, the way index vendors quote it. Banks are filed in the
`FS` format, and reading it lifted coverage from about 70% to over 90% of market cap. A few
firm-months show yields in the thousands of percent after currency redenominations, so firm
yields above 25% are dropped. Validated against EFA/EEM's own snapshot figures (dividend yield
2.9% vs 3.1% developed). Consequence: the Gordon and CAPE candidates exist for both groups at
every backtest date. International buybacks are unknown, so the Gordon method counts them as
zero at reduced confidence. Rejected: matching MSCI's free-float and partial-inclusion weights,
which are not in WRDS.

### 25. Results derived from WRDS may be published — settled, 2026-10-01
The project owner ruled that research results computed from licensed data (CMA estimates,
validation statistics, evidence tables) can be committed to this public repo. The WRDS data
itself — extracts and the curated `wrds/` datasets — still never leaves git-ignored `data/`.
CLAUDE.md's licensed-data rule now says exactly that.

### 26. Signals skill: what is scored, and what is deliberately absent — settled, 2026-10-01
Exhibit 4 lists `signals.json` among the CMA judge's inputs, but the paper names the signals
without defining them, so the definitions and weights in `config/signals.yaml` are ours. Every
signal is scored to [-1, +1] where +1 is bullish for forward return, against the signal's own
20-year history, using the macro skill's `tanh(z/2)` mapping so the two read the same way.
Three things are left out on purpose. **Sentiment**: Exhibit 3 step 5 sources fund flows and
positioning from web search at runtime, which the pipeline does not do, so the category is
omitted rather than proxied. **An earnings-yield signal for equities outside US Large Cap**:
`market/fund_snapshot` only accumulates from the first ingest, so there is no history to judge
today's reading against; a signal scored 0.0 is not neutral evidence, it takes weight from
signals that do carry information, so nothing is emitted and the judge sees those valuations
through `cma_methods.json` instead. **A separate earnings yield for US Large Cap**: it is
1/CAPE, and emitting both would weight one piece of evidence twice. The composite renormalises
over the categories that produced signals, so an asset without a valuation signal is scored on
what it has rather than dragged toward zero.

### 27. The PC stage requires judged CMAs, even for methods that ignore them — settled, 2026-10-01
§3.1 step 4 has the PC agents take "the CMAs from step (2) and the covariance matrix from step
(3)". Equal weight and the inverse-risk methods choose weights without looking at expected
returns, so it was tempting to let them run before the judge. They cannot: `pc_proposal` still
has to report an expected return and a Sharpe ratio, which the CRO and the CIO both read.
Running without CMAs produced NaN in those fields, which pydantic serialised to `null`, which
then failed validation on read — the stage was writing files it could not read back. The stage
now raises with the command to run instead. `--no-llm` still works once the judge has run, and
remains free, so iterating on weights costs nothing.

### 28. Portfolio-construction methods work in decimals — settled, 2026-10-01
`covariance.json` stores the matrix in decimal-squared and the judged CMAs are percent, so the
PC methods had to pick one. They work in decimals, because that is the form π = δΣw and the
mean-variance formulas assume: in percent-squared the Black–Litterman equilibrium came out 100×
too large, implying a 634% equity premium, which is how the mistake was caught. `analysis.py`
converts once at the boundary — returns and the risk-free rate in, every statistic out — so
everything the pipeline writes stays percent, per decision 15.

### 29. The rest of the PC roster: which methods, and two definitions of ours — settled, 2026-10-08
The plan asks for 2-3 methods per Exhibit 5 family plus the researcher and the adversarial
diversifier. Risk-structured: risk parity and hierarchical risk parity, the plan's own
choices and both in the paper's top five. Non-traditional: CVaR minimisation and tail-risk
parity, the two of that family the paper's CIO weighted. Two definitions are ours. **Risk
parity** is solved through Spinu's (2013) convex programme rather than least squares on risk
contributions, which stalls when risks differ by two orders of magnitude (cash against
equities). **Tail-risk parity** is equal risk contribution on the downside semicovariance; an
expected-shortfall budget was rejected because a hedge with a negative tail contribution cannot
take an equal positive share, so no long-only solution need exist. Both are tested to give equal
contributions to machine precision on the real 18-asset data.

### 30. The PC-researcher chooses from an implemented library — settled, 2026-10-08
§3.4 has the researcher propose "a novel method not spanned by the current registry". A method
the pipeline cannot run cannot be reviewed or voted on, so the researcher chooses from
`RESEARCH_LIBRARY` — maximum entropy (the paper's own March 2026 proposal), maximum
diversification (first in the paper's vote) and global minimum variance — enforced by the
judgment schema's enum rather than the prompt. The judgment is which gap matters this run, read
from what the registry's portfolios actually look like. Promoting a successful proposal into
the registry is a code change, as the paper's "will be added to the registry" implies. It runs
at the flagship tier: one call, and the only open-ended judgment in the stage. Without a model
it proposes maximum entropy.

### 31. CMA validation thresholds — provisional, 2026-10-08
The plan's Phase 2 deliverable "validation of CMA outputs against expected ranges" needed
ranges, and the paper publishes final CMAs only for the equity classes (Exhibit 8). So only the
plausibility band fails an asset — it exists to catch unit slips and broken inputs, not views —
and every other check warns: bonds more than 2pp from their starting yield, an implied Sharpe
ratio outside [-0.1, 0.8], equities more than 3pp from the paper's judge value, and a
return-risk rank correlation below 0.3 across the 18. All thresholds are tagged [proposed] in
`config/cma_validation.yaml`; revisit after the first judged run.

### 32. IPS limits bind on the CIO's recommendation, not on each candidate — superseded in part by 37, 2026-10-08
**Superseded for the ex-ante limits by decision 37:** the volatility band and the tracking-error
budget now bind on every candidate. What still stands: the drawdown limit binds only on the
CIO's recommendation, and the CIO may recommend only a compliant portfolio.

With the full roster, 10 of 11 candidate portfolios break the IPS, mostly by sitting below the
8% volatility floor: every risk-based method concentrates in cash (0.6% volatility), and with no
leverage a low-risk mix cannot be scaled up to the band. The paper never asks candidates to
comply. Its CRO "scores risk and produces commentary, but does not vote" (§3.5); IPS compliance
is one input to the vote's metric score and 15% of the CIO's six-dimension score (§4.4); and the
CIO weights the adversarial diversifier at 3.1% despite a −46.3% drawdown that "would disqualify
it under any single-method selection rule". "Non-negotiable" (§3.6) is said of the CIO's choice
of ensemble. We adopted the same rule (project owner, 2026-10-08): candidates are checked by
`check_compliance` and their violations reported and scored, never disqualifying; the CIO may
recommend only a compliant portfolio, which `CioDecisionBody` already enforces. Faculty's
"treat them as hard constraints" therefore applies to the recommendation; to be confirmed.

Evidence on the free run (auto-blends standing in for judged CMAs): a simple average of the 11
portfolios gives 4.0% volatility and the paper's inverse-tracking-error ensemble 3.3%, but a
meta-optimisation over them constrained to the IPS reaches 8.0% volatility, Sharpe 0.47 and
2.9% tracking error (Sharpe 0.45 with no method above 25%). Rejected: forcing each optimiser into
the band, which turns risk parity into something else (contributions 0-7.1% instead of 5.6%
each) and collapses the diversity the vote exists to weigh; and dropping cash from the risk
methods, which only moves the concentration to short Treasuries (1.6-5.7% volatility).

**Superseded by decision 33.** Also considered and rejected at the time: adding market-cap
weight and volatility targeting, the paper's two largest CIO ensemble weights. They are not needed for a compliant recommendation — the
constrained meta-optimisation is identical with or without them — and they would grow the
heuristic family to five against the plan's 2-3 per family. The roster stays at 11: the plan's
three named heuristics (equal weight, inverse volatility, inverse variance), two methods in each
other family, the PC-researcher and the adversarial diversifier. (The paper runs 20 agents, 21
portfolios with the researcher's; the plan's "10 to start" counts two heuristics.)

### 33. A 15-agent PC roster, chosen from the paper's 20 for quality — settled, 2026-10-08
The paper is the source of truth and the plan's "10 PC agents to start" a floor, so the roster
was chosen on quality rather than to match a count (project owner, 2026-10-08). This supersedes
the last paragraph of decision 32, which rejected market-cap weight and volatility targeting on
the plan's 2-3-per-family scope. The 11 already built stay — inverse variance included, since
the paper's CIO gave it 6.0%, tied for third-largest — and four are added:

- **Maximum diversification** (risk-structured): first in the paper's peer vote. It was in the
  researcher's library, so the paper's top method ran only if the researcher happened to pick
  it; it is now in the registry.
- **Market-cap weight** (heuristic): the paper's largest CIO ensemble weight (11.1%), the
  neutral market reference the other methods are argued against.
- **Resampled efficient frontier** (return-optimised, Michaud 1998): the remedy for maximum
  Sharpe's concentration (6.1 effective assets against 1.6 on the 2026-10-01 inputs), giving
  the forecast-driven family a credible member in the vote; 4.1% in the paper's ensemble.
- **Volatility targeting** (heuristic): the paper's second-largest CIO weight (6.7%) and the
  only method aimed at the IPS volatility band.

Left out: global minimum variance (near-identical to CVaR minimisation here, 99% against 97%
cash; kept in the researcher's library), minimum correlation (overlaps maximum
diversification), robust mean-variance and mean-downside risk (overlap resampling and CVaR),
and max-drawdown-constrained and Total Portfolio Allocation (each needs substantial new
machinery; TPA scored lowest in the paper). Cost: about $0.43 per agent per full run at the
plan's estimates, almost all of it two flagship peer reviews — roughly $1.70 a run for the four,
+17% on the plan's $10. Effect on the free run: the paper's inverse-tracking-error ensemble
rises from 3.3% to 4.1% volatility; a meta-optimised ensemble constrained to the IPS still
reaches 8.0% volatility, Sharpe 0.47.

### 34. The CRO's risk score is computed, not judged — settled, 2026-10-16
§3.5 says the CRO "scores risk and produces commentary", without saying which half of the agent
produces the score. It is a script here: a fixed, published formula over the metrics
(`skills/risk/SKILL.md`), with the components written into the contract so the number can be
audited. Two reasons. The CIO blends the CRO's score with the vote using a regime-dependent
weight (§3.5) and compares it across 15 candidates — a number a model assigns portfolio by
portfolio, each in its own call, is not comparable, and the paper's own CIO rubric gives IPS
compliance a fixed 15% rather than asking for a judgment. And a score that cannot be
re-derived from the run inputs cannot be checked by anyone reading the result.

The model's half is the reading: `key_risks`, `concentration_assessment`,
`tail_risk_assessment`, `ips_assessment` and `commentary`. The agent is told the score is not
its to re-weight and that disagreeing with it in the commentary is the useful move. Cost: the
score cannot reflect a risk nobody wrote a component for, which is why the commentary is a
required field and not an afterthought.

Two conventions the formula fixes, because the paper leaves them open: a portfolio **below** the
volatility floor scores 0 on the volatility component (it is non-compliant, not dangerous —
scoring it as risky would have ranked the cash-heavy portfolios as the most dangerous in the
roster), and a component with no data is dropped with the rest renormalised, so a candidate with
no backtest is never credited with zero risk. The second rule is the one the signals composite
already uses (decision 26).

### 35. Peer reviews are balanced, and a one-member family substitutes — settled, 2026-10-16
§3.5 says each agent reviews "exactly two peers — one from its own category ... and one from a
different category", randomised with a recorded seed. Two things it does not say.

**Balance.** A free random draw over 15 agents leaves some proposals with four reviews and
others with none, and an unreviewed proposal still goes to the vote carrying its own unexamined
case. So each reviewer picks the eligible peer with the fewest reviews so far, ties broken by
the seeded shuffle; the pairing stays random, the load does not. On the 15-agent roster every
proposal gets exactly two reviews, and `validate_plan` refuses a plan where any gets none. The
peer list is sorted before the shuffle, so the order the proposals were read off disk cannot
leak into the result and the recorded seed genuinely reproduces the run.

**A category of one.** The PC-researcher is its own category (Exhibit 9 lists it as
"E: PC-Researcher"), so it has no intra-category peer and no shuffle will find one. Rather than
drop its second review, it writes a second inter-category review, and the substitution is
recorded in the plan's `fallbacks` and printed in the report — it changes what the protocol
delivered, so it belongs in the audit trail rather than in a silent branch. The same rule covers
any family with one member in a given run.

The seed defaults to the first 32 bits of the SHA-256 of the run id, so a reader holding the run
id can re-derive who reviewed whom without being handed a separate number. `--seed` overrides it.

### 36. Schema 3.0.0: the CRO report gained a judgment half — settled, 2026-10-16
`CroReportBody` was written in Phase 1 as a flat model with `commentary` on it and the whole body
registered as the judgment schema, which would have had the model filling in its own volatility
and drawdown. Splitting it the way `cma` is split — script metrics on the body, a nested
`CroJudgment` for the LLM — removes and renames fields, so the global `SCHEMA_VERSION` goes to
3.0.0 by the project's own rule. Nothing had ever written a `cro_report`, so nothing broke in
practice; the bump records that a reader of the old shape would have.

### 37. The IPS's ex-ante limits bind on every candidate; drawdown does not — superseded by 49, 2026-10-20
Twelve of the fifteen methods could not reach the IPS volatility floor on their own, which made
them unreviewable: a 0.65%-volatility portfolio is not a candidate a peer reviewer or the CIO
can weigh against the mandate. §3.1 makes the IPS the governing document every agent reads, so
each method is now solved **subject to** the limits rather than left outside them, in
`enforce_ex_ante_limits`.

Which limits, and why only those:

- **Imposed: the volatility band and the tracking-error budget.** Both are computed from the
  covariance matrix the method already consumed, so imposing them adds no information the
  method did not have. 15 of 15 now satisfy every ex-ante rule.
- **Not imposed: the drawdown limit.** Constraining a *realised* drawdown picks weights to suit
  the 1993-2026 path, which is the look-ahead bias §5.1 warns about. Measured: it does reach 15
  of 15, but seven candidates then sit exactly on the −23% constraint and the methods move a
  mean 5.07% tracking error from themselves. The CRO measures drawdown and it binds on the
  CIO's recommendation (decision 32), which is one in-sample fit instead of fifteen. Verified:
  a meta-optimisation over the fifteen reaches 8.00% volatility, −22.6% drawdown, 5.17% real
  return, Sharpe 0.50 and 3.48% tracking error — fully compliant.
- **Not imposed: the return objective.** It is reported; see decision 39.

The method keeps its own objective — maximum Sharpe is still the best risk-adjusted portfolio,
risk parity still the flattest risk contributions, each now over the portfolios policy permits.
A closed-form rule (inverse volatility) and an algorithm (HRP) have no objective to re-run, so
those are projected to the nearest permitted portfolio by weight distance.

**Cost, measured, and smaller than decision 32 assumed.** Mean pairwise tracking error across
the fifteen candidates moves 4.65% → 4.50%, so the vote still has genuinely different
portfolios to weigh (closest pair 0.35%, widest 9.20%). Risk parity keeps risk contributions
spread 3.21-7.10% around the 5.56% equal level on 16 of 18 assets, against a flat 5.56%
unconstrained. The adversarial diversifier remains the furthest from the centroid (6.56%) at
the top of the band. Shrinking the universe instead was tested and is worse: dropping cash
leaves the risk-based methods at 2.24-5.66%, and dropping cash, short *and* intermediate
Treasuries still only gets 5 of 7 into the band. This narrows decision 32 rather than reversing
it: candidates now comply on the ex-ante rules, and compliance remains non-negotiable only for
the CIO.

Every adjusted proposal carries `policy_adjusted` and `unconstrained_volatility_pct`, so a
reviewer can tell the method under policy from the method unconstrained. Schema 3.1.0.

Two consequences had to be fixed with it. §3.4's Sharpe floor of "75% of the maximum Sharpe
portfolio" is now measured against the best Sharpe the *IPS permits*, not the unconstrained
maximum: the unconstrained tangency portfolio here is 90% short Treasuries at a Sharpe of 0.663,
75% of which is 0.498 — above the 0.505 best attainable anywhere in the band, so the floor
admitted one portfolio and the adversarial diversifier and the maximum-entropy researcher both
collapsed onto it. And the PC-researcher now substitutes when its choice duplicates a registry
portfolio (decision 40).

### 38. One number for cash, and expected inflation as the deflator — settled, 2026-10-18
Two inputs were internally inconsistent, and both decided compliance.

**The risk-free rate is now cash's own CMA, not the spot T-bill yield.** Cash *is* the risk-free
asset in this universe, and every Sharpe ratio in the pipeline is over the 3-year CMA horizon,
so a spot 3-month yield was the wrong number — and being a *different* number from cash's own
forecast (3.97% against 3.73%) it gave cash a Sharpe of −0.38. Every return-optimised method
therefore treated cash as strictly dominated while every risk-based method piled into it.
`risk_free_series` remains the fallback for a universe with no cash asset.

**The return test is deflated by expected inflation, not trailing realised CPI.** The CMAs are
nominal forecasts over the CMA horizon, so the deflator has to be expected inflation over that
horizon — which is what the field in `PortfolioMetrics` was already called. On 2026-10-06 the
T5YIE breakeven was 2.41% against 3.71% trailing CPI, a 1.3pp error in the one test the
objective states. `expected_inflation_series: T5YIE` in `config/ips.yaml` names the series;
`inflation_series` stays as the index the objective is *stated* against. Trailing CPI is the
fallback and only the fallback, which a backtest before TIPS breakevens begin in 2003 needs.

### 39. The return objective's floor is hard, its ceiling soft — superseded by 41, 2026-10-18
Faculty answered "treat them as hard constraints" about IPS adherence in general (2026-09-25).
`config/ips.yaml` already flagged the two-sided consequence as "worth confirming": a portfolio
forecast to earn *more* than CPI + 4% was disqualified as surely as one forecast to earn less.
Measuring it settled why that cannot stand. With the deflator corrected (decision 38), 13 of the
15 candidates forecast more than CPI + 4%, so a hard ceiling disqualifies almost the whole
roster for being too profitable; and on the efficient frontier no portfolio inside the 8-12%
volatility band clears both the ceiling and the band at once.

The ceiling is not *infeasible* in the band, and the margins are small, which is why this is a
policy question and not a modelling error. At 8% volatility the attainable real return runs
2.08% to 5.36%, so CPI + 3-4% sits inside it -- but only off the efficient frontier, and the two
candidates that do clear the ceiling (HRP 3.92%, inverse variance 4.00%) clear it by giving up
return at the same risk. The other 13 overshoot by 0.20 to 1.87 percentage points. The target
band is 1pp wide, narrower than the 1.30pp the deflator choice alone moves every candidate, and
far narrower than the estimation error in a 3-year CMA. A two-sided hard target that tight
rewards inefficiency.

So `severity` now governs the floor only and `max_severity` the ceiling, set to `soft`. Both
sides are still reported — a board memo should say when a portfolio is forecast to overshoot its
mandate — but only the floor disqualifies. Falling short of a return objective is a breach of
policy; exceeding it is not. **Provisional: faculty have not ruled on the two-sided reading.**
Setting `max_severity: hard` restores the old behaviour in one line, and nothing else changes.

### 40. The PC-researcher substitutes a method that duplicates the registry — settled, 2026-10-18
§3.4 asks the researcher for "a novel method not spanned by the current registry", and a
portfolio indistinguishable from a registry one is spanned however novel the objective sounds.
Once the IPS band binds (decision 37) that stopped being hypothetical: maximum entropy — the
paper's own March 2026 proposal and our default — reduces to equal weight whenever equal weight
already clears the Sharpe floor, which it does here. The researcher now measures tracking error
against every registry candidate, and at 0.25% or less moves down its library and records that
it did, in the proposal's notes and the research body.

The threshold is 0.25% rather than 0.10% because global minimum variance lands 0.11% from
hierarchical risk parity once both are pushed to the volatility floor — a distance no reviewer
could argue about. That left the library too thin, since both its methods are
minimum-variance-flavoured and converge at the floor, so **mean-downside risk** (maximum
Sortino) was added from the paper's own Exhibit 5 list. It is the one library objective that
trades return against downside risk: the registry's CVaR minimisation and tail-risk parity both
measure downside risk without trading it off against return, and it does not collapse toward
the minimum-variance corner. Decision 33 left it out of the registry as overlapping; as a
researcher-library method it is the one that keeps the researcher's slot distinct.

### 41. The return objective is a floor only — settled, 2026-10-19
Decision 39 made the CPI + 4% ceiling soft. The project owner removed it instead (2026-10-19):
the objective is now "at least CPI + 3%", with no upper limit, reported or binding. A soft
ceiling would still put a violation on 13 of 15 candidates' reports and in the board memo, for
forecasting more return than the objective at the same risk -- noise a reviewer has to read
past, about the one outcome no investor objects to. The paper states CPI + 3-4%; its band is
narrower than the 1.3pp the deflator choice alone moves every candidate (decision 38), and far
narrower than the estimation error in a 3-year CMA. Falling short of the floor is still a hard
breach. `ReturnObjective` forbids extra fields, so a stale `max_pct` in a policy file fails to
load rather than being silently ignored. Deviates from the paper's wording; flagged for faculty.

Decision 37 also stands as the project owner's ruling: the ex-ante limits bind on every
candidate, which is the reading of faculty's "treat them as hard constraints" (2026-09-25) that
holds every portfolio the pipeline produces to the policy, not only the final one.

### 42. One six-dimension metric score for the vote and the CIO — settled, 2026-10-19
§3.5's vote blends Borda points with "a quantitative metric score (a weighted composite of
backtest Sharpe, IPS compliance, diversification, regime fit, estimation risk, and CMA
utilization)", and §4.4's CIO scores candidates "on six dimensions" -- the same list, with the
weights 25/15/15/20/15/10. It is computed once, in `skills/method_scoring`, so the vote and the
CIO cannot score the same portfolio two ways, and it is a script rather than a judgment for the
reason the CRO's risk score is (decision 34): 15 candidates on one reproducible ruler.

Two choices measured on the 2026-10-01 free run. **Regime fit is relative to the roster**: in
past expansion months every candidate's Sharpe ratio exceeded 0.8, so an absolute scale gave
13 of 15 a fit of 1.00; ranked, it spans 0-1 and separates them. **Backtest Sharpe stays
absolute** (0 → 0, 0.8 → 1), so a score means the same in every run and a weak roster is not
flattered. **Estimation robustness is a per-method table** from the literature rather than a
measurement, which would need every optimiser re-run under many perturbed inputs. All
thresholds are `[proposed]` in `config/method_scoring.yaml`, to calibrate after the first paid
run. On the free run the composites span 0.40-0.71 (the paper's metric scores span 0.20-0.55).

### 43. The peer-review agent, and reviews balanced by repair — settled, 2026-10-20
The reviews (§3.5) are written over the seeded plan by `agents/peer_review`, at the flagship
tier as the plan's model routing assigns peer-review critiques. The model fills a new
`ReviewJudgment` -- strengths, weaknesses, technical errors, score, rationale -- and the
reviewer, the reviewed proposal and the review kind come from the plan, so a review can never
name its own target or relabel its framing. The registry's judgment schema for `peer_review`
was the whole body, which would have asked the model for those ids; it is now
`ReviewJudgment` (additive to the judgment schema, `SCHEMA_VERSION` 3.2.0; the body is
unchanged). A review with no weakness fails validation, and one whose rationale is under 200
characters is refused, as the PC and CRO agents refuse thin output. `--no-llm` reviews take the
six-dimension composite (decision 42) as the score, so a free run's reviews agree with its vote
and CIO.

Building it exposed that decision 35's balancing did not deliver what it claimed: over 2,000
seeds on the 15-agent roster, 277 left a proposal with one review and another with three. A
deterministic repair pass now redirects reviews along an augmenting path, keeping every
agent's reviewer role and review kind; all 2,000 seeds give every proposal exactly two reviews,
and the test asserts it for 500.

### 44. The Borda vote: what the model decides, and the tally's open points — settled, 2026-10-20
Every PC agent casts a ballot (§3.5) at the flagship tier, as the plan routes "Borda-count
deliberation". The model fills `BallotJudgment` (top five, bottom flag, rationale) and the
script signs it, so a ballot cannot be cast under another agent's name; and each voter's schema
is narrowed to the ids it may name -- every candidate but itself -- so a self-vote or an
unknown agent is not merely rejected but cannot be produced. The registry's judgment schema for
`vote` was the whole body; it is now `BallotJudgment` (`SCHEMA_VERSION` 3.3.0, body unchanged).
Every voter reads the same briefing -- every proposal, its CRO figures and both reviews -- in the
cached system prompt, so 14 of 15 calls read it from cache. The metric score is withheld from
voters because the tally blends it in separately.

The tally (`skills/voting`) fixes what §3.5 leaves open, all `[proposed]` in
`config/voting.yaml`: points are min-max normalised before blending, so the regime weight means
what it says; the weight on the vote is 0.6 in expansion and recovery, 0.5 late-cycle and 0.4
in recession, leaning on the objective metric when the regime is hostile; the composite is
rescaled 1.000-0.000 as in Exhibit 9; the diversity rule swaps the lowest-ranked duplicate for
the best candidate from a missing family, recording each swap; and a candidate bottom-flagged on
half the ballots gets a dissent note. `--no-llm` ballots rank by the metric with a 0.05 bonus
for the voter's own family; they agree far more than agents would (12 of 15 flagged the same
candidate on the 2026-10-01 free run), so the free tally tests the arithmetic only.

### 45. A revision moves levers, not weights — settled, 2026-10-20
§3.5 has the top five "revise their proposals, taking into account the peer reviews and the CRO
report", but a PC agent's weights come from an optimiser, so letting the model rewrite them
would replace the method with the model's taste. The revision is therefore expressed as levers
on the method's own portfolio, each the standard remedy for a review critique: exclude assets
(a mis-estimated input), cap any single weight (concentration), and shrink up to half-way
toward equal weight (estimation error; DeMiguel, Garlappi and Uppal 2009). The cap at half-way
keeps a revision a revision rather than a different method. The script applies the levers and
re-imposes the IPS's ex-ante limits with the levers as constraints, so a revision can neither
break the policy nor be quietly undone by it. The model must answer every review it received by
reviewer id -- an unanswered review fails the revision -- and its schema offers only this run's
assets and its own reviewers. Both versions are kept (`pc_proposal-revised.json` beside the
original), per the contract's `revision_of`. Flagship tier, as the plan routes the revision
cycle. `--no-llm` keeps every portfolio unchanged and says so, so the CIO reads revised
proposals uniformly.

### 46. The CIO: compliant ensembles only, breaching ones projected, a stated default — settled, 2026-10-20
The CIO (§3.6) chooses among the paper's ensemble techniques, built by `skills/ensemble` over
the fifteen candidates with the shortlisted five's revised proposals in place of their
originals, each profiled by the CRO's own risk skill. Three choices.

**Only compliant ensembles are offered**, and the model's schema contains no others;
`CioDecisionBody` still refuses a non-compliant decision, so "non-negotiable" holds twice. The
registry's judgment schema for `cio_decision` was the whole body; it is now `CioJudgment`
(ensemble, rationale, dissent, invalidation conditions, memo), with `SCHEMA_VERSION` 3.4.0.

**The drawdown limit binds at the meta-optimisation, and a breaching ensemble is projected.**
Decision 37 keeps the realised drawdown off the candidates; here it is a constraint, fitted once.
On the 2026-10-01 free run every averaging ensemble breached by a little -- drawdowns of -25.8%
to -27.2%, and two at 7.97-7.99% volatility, because averaging portfolios pinned to the 8% floor
diversifies risk below it -- leaving only two concentrated ensembles (about 5 effective assets)
compliant. The paper's own chosen ensemble was in the same position (7.54%, -25.6%). Rather than
force the CIO onto concentration, a breaching ensemble is moved to the nearest compliant
allocation and kept only if the CRO's quarterly backtest verifies it; all six did, at 13.5-15.7
effective assets. A projected ensemble is labelled, with its figures before projection, in the
prompt, the report and the memo.

**The free-run default blends backtest Sharpe with diversification, 25:15** (since decision 50, the full six-dimension composite), the weights §4.4
gives the two dimensions an ensemble has. By Sharpe alone the meta-optimisation (0.69, 4.9
effective assets) always wins; with the blend the composite-score ensemble (0.63, 15.7) did. The
free run's recommendation: 7.28% expected return at 8.00% volatility, -23.4% backtest drawdown,
3.54% tracking error, against the benchmark's 7.18% at 9.37%.

### 47. Dry runs on free OpenRouter models, behind the same `judge` — settled, 2026-10-20
Before a paid run, the owner wants dry runs on free models to check that every stage's
machinery works end to end with real model output -- schemas, retries, files, the data flow --
without judging the quality of the judgments. `LlmClient` gains a second provider,
`openrouter`, selected by `SAA_LLM_PROVIDER`; the Anthropic path is unchanged and remains the
default, and every agent still calls the one `judge`. The OpenRouter call sends the judgment
model's schema as `response_format: json_schema` in strict mode (every property required, as
for Anthropic), with `provider.require_parameters` so it is routed only to an endpoint that
honours the schema, and the `response-healing` plugin; our own contract validators still run on
every reply and feed errors back for a retry, which matters because some providers treat the
schema as a hint. Free models allow 20 requests a minute and 50 a day (1,000 a day once $10 of
credit has been bought); calls are paced at 18 a minute, a 429 is retried with backoff, and an
exhausted daily quota stops the run with that explanation. A full run is about 100 calls. The
default model is `nvidia/nemotron-3-super-120b-a12b:free`, chosen from the live catalogue on
2026-10-20 as the free model with structured-output support, a 262k context and the strongest
reasoning; one model serves both tiers so a failure points at the machinery, not at a
difference between models. `openrouter/free`, which picks a model per call, was rejected for
the same reason. An injected Anthropic client always stays on Anthropic, so a dry-run `.env`
cannot reroute a test; model overrides are scoped to OpenRouter, so a free model id can never
be sent to Anthropic. `saa-agent llm-check` makes one structured call to confirm the key, the
model and schema support before a run.

### 48. Gemini as a second dry-run provider, on the same OpenAI-compatible path — settled, 2026-10-20
OpenRouter's free tier (50 requests a day) stretches a ~100-call run over three or four days,
and the first dry run spent part of each day on provider errors. The owner's Gemini key has
per-model free quotas of 15 a minute and 500 a day on Gemini 3.1 Flash Lite, enough for a whole
run in one sitting. Google serves Gemini through an OpenAI-compatible chat endpoint that takes
the same `response_format: json_schema`, so `gemini` joins `openrouter` on one code path; an
`_Endpoint` holds what differs (URL, key, model and pacing variables, the daily-quota hint), and
the OpenRouter-only fields (`provider`, `plugins`, `usage`) are sent only to OpenRouter. Effort
goes as `reasoning_effort`, which Gemini maps onto its thinking level. Pacing defaults to 14 a
minute. Google names its daily quota (`GenerateRequestsPerDayPerProjectPerModel`) rather than
saying "per-day", and wraps errors in a one-element list; both are handled. Cost is recorded as
unknown, not zero: a Gemini key can be on a paid tier. Because quotas are per model, the tiers
may point at two models (`SAA_GEMINI_MODEL_FLAGSHIP` / `_LOW_COST`) to split the load; one model
for both remains the default, for the reason decision 47 gives.

### 49. Tune a method's own parameter toward the IPS band; force no candidate into it — settled, 2026-10-20
Supersedes decision 37. The professor's suggestion was that "some of the methods must have
parameters (like risk-aversion parameters) that can be tweaked to generate portfolios with
higher volatility without leverage". Decision 37 instead solved every out-of-band method again
subject to the band and the tracking-error budget, and projected the methods with no objective
(inverse volatility, inverse variance, HRP) to the nearest in-band portfolio. Checked against
the suggestion, that was a parameter change for the mean-variance family only: maximum Sharpe
subject to a volatility floor is the frontier point a lower risk aversion reaches, and the
constraint's multiplier is that risk aversion. For the rest it was a policy override that broke
the method's logic. Projected inverse volatility held emerging markets, its most volatile asset,
at 10.3%, second only to cash, and dropped gold and commodities to zero.

The owner's ruling: tune the methods that have a genuine parameter toward the band, force
nothing, and let the CRO, the vote and the CIO weigh the volatilities, with the IPS binding on
the CIO's recommendation as in the paper (§3.6). So:

- **Tuned, by bisection on portfolio volatility to the band edge or the end of the parameter's
  range.** Maximum Sharpe, Black-Litterman and the resampled frontier by the risk aversion of
  their mean-variance step (on the posterior for Black-Litterman, in every draw for the
  resampled frontier), and CVaR minimisation by a minimum expected return, which is Rockafellar
  and Uryasev's own mean-CVaR formulation. The return is the historical scenario mean, so the
  method still reads no CMA. Volatility targeting already targets the band midpoint.
- **Not tuned.** Methods whose only parameter is their definition: inverse volatility's and
  inverse variance's exponent, risk parity's and tail-risk parity's equal budgets, HRP,
  maximum diversification, equal weight, market-cap weight, the researcher's library and the
  adversarial diversifier. Measured for the exponent: w ∝ σ^-k reaches 8% only at k = 0.106,
  0.43% tracking error from equal weight, so tuning would have made two more copies of 1/N.
- **Revisions** apply their levers and nothing else.
- §3.4's Sharpe floor for the adversarial diversifier and maximum entropy is again 75% of the
  unconstrained maximum, as the paper states.

The proposal contract replaces `policy_adjusted` / `unconstrained_volatility_pct` with
`tuning` (parameter, value, volatility at the default, whether the band was reached). Schema
4.0.0, a breaking change.

Measured on the 2026-10-01 inputs (run `dry1`'s CMAs and covariance):

- **Tuned values.** Maximum Sharpe γ = 4.80, Black-Litterman 4.16, the resampled frontier 5.47
  and CVaR an 8.2% return target, each from 0.6-2.7% to 8.00%.
- **Maximum Sharpe** is unchanged from decision 37, as the duality says.
- **Black-Litterman** is now a point on its own frontier, 7.1 effective assets against 4.2
  before.
- **The resampled frontier** has 13.1 effective assets against 5.0, and a Sharpe of 0.43
  against 0.40.
- **Left outside the band.** Seven methods, at 0.65-3.11% volatility.

The cost moves to the CIO, as expected. On a free run of the whole pipeline (`tune_check`) 7 of
15 candidates were in the band and the simple average had 4.81% volatility. Six of the eight
ensembles needed projecting into the band, and the chosen composite-score ensemble went from
6.39% to 8.00% at 16.3% one-way turnover. The recommendation was compliant: 6.91% return, 8.00%
volatility, Sharpe 0.39, 13.7 effective assets, 3.70% tracking error. The shortlist is resampled
frontier, Black-Litterman, equal weight, CVaR and volatility targeting.

Open: whether the CIO should prefer an ensemble that needs no projection when the projection is
this large is a judgment the CIO agent now makes with the before-and-after figures in hand. It is
not yet a rule.

### 50. Give the CIO what the paper's CIO receives; show a revision its own consequences — settled, 2026-10-28
The free run `dry2` (Gemini models, decision 49's candidates) ended in meta-optimisation:
86% maximum Sharpe, 12.6% Black-Litterman, 1% market cap, 5.4 effective assets. Its rationale
was that the ensemble needed no projection. It did not weigh the single best-voted candidate,
also unprojected at 13.1 effective assets, and one invalidation condition called 8% the
volatility "ceiling". Its prompt was about 2,100 tokens: the ensembles, the tally and the
dissents.

The owner's ruling: align with the paper and force nothing. Each change was checked against
the paper's text, and the ones the paper does not support were dropped.

- **The CIO gets §3.6's inputs.** "The CIO-agent receives the strategy review output — the 21
  candidate portfolios, their peer reviews, CRO risk reports, vote tallies, and metric scores."
  The prompt now carries a digest per candidate, in vote order. Each entry has the statistics
  and IPS status, the vote and metric score, the CRO's risk score and binding risk, and each
  peer review's main weakness and technical errors. On `dry2` the prompt is about 5,300 tokens.
- **The IPS limits are stated in the prompt**, floor and ceiling named, with the escalation
  rules. There is no validator on the CIO's prose; the error came from never being told.
- **Every ensemble is scored on the candidates' six-dimension rubric** (§3.6: "on the same
  diagnostic suite used for individual portfolios"), by `method_scoring.score_mix`.
  - Measured on the allocation: backtest Sharpe, IPS compliance, diversification, and its
    in-regime Sharpe placed on the candidates' range.
  - Inherited as the mix-weighted average of its candidates: estimation robustness and CMA use,
    which describe a method, not a portfolio.
  - The free-run default now picks by this composite.
- **Each ensemble shows what it is made of**: candidates holding at least 1%, the largest
  share, the effective number of candidates, and the one-way turnover a projection cost.
- **A revision sees its own consequences once.** §3.5 has the top five revise "taking into
  account the peer reviews and the CRO report". On `dry2` the CVaR revision's 40% cap moved it
  from 8.00% to 7.96%, a new breach it never saw. If the levers create a hard breach the
  original did not have, the agent is shown the revised figures once. Its second answer is
  filed as it is, so it may keep the breach and say why.

Rejected:

- **A cap on any one candidate's share of the meta-optimisation.** The paper has none. Its
  breadth (Exhibit 10: 2.7-11.1% per method) comes from the CIO's judgment, and its scoring
  "gives the CIO agent latitude to value ensemble diversification alongside standalone
  quality".
- **Changing the adversarial diversifier, the diversity rule, or the vote.** Each matches the
  paper. The paper's adversarial was concentrated too (2.4 effective assets, -46.3% drawdown)
  and its peers voted it to the bottom, "a feature, not a flaw". Its diversity rule has no
  compliance condition either. Its market-cap portfolio ranked 19th of 21 with 0 points and
  still got the CIO's largest weight, 11.1%.
- **Correcting the short-Treasury CMA.** The yield block is the mean of DGS1-3 on 2026-10-01,
  4.81%, against about 4.0% for bills. That is the data, not an error.

Measured on `dry2`'s stages 1-5 (run `cio_check`), the ensembles' composites are 0.707-0.777.
The meta-optimisation scores lowest, 0.707: the best backtest Sharpe score (0.86) and CMA use
(0.87), but diversification 0.30 and an inherited estimation robustness of 0.26, from maximum
Sharpe. The composite-score ensemble scores highest, 0.777, and is the free-run default, as
before. The single method (the resampled frontier) and the regime-conditional ensemble tie at
0.766. Whether the model CIO now weighs these differently is what the paid run will show.

A note for the professor, not settled in code. §3.6 calls IPS compliance at the CIO
"non-negotiable", yet the paper's own recommendation broke two limits: 7.54% volatility
against an 8% floor, and a -25.6% drawdown against -25%. Decision 46 projects every ensemble
fully into compliance. That is stricter than the paper, and it is what makes the averaging
ensembles need projections of 17-31% turnover on these inputs.

### 51. Opus 5.5 for the decisions that set the run, Sonnet 5.5 for per-portfolio assessments — settled, 2026-10-28
The tiers were Opus 5 and Sonnet 5, with every agent on the flagship except the PC rationales.
The current generation is cheaper or equal: Opus 5.5 is $4 / $20 per million tokens against
Opus 5's $5 / $25, and Sonnet 5.5 is $2 / $10, the same as Sonnet 5. The owner asked for a mix.
The map is `saa.llm.AGENT_TIERS`, one line per agent; `tier_for` refuses an agent missing from
it. The models are overridable by `SAA_ANTHROPIC_MODEL_FLAGSHIP` / `_LOW_COST`.

| Tier | Agents | Calls per run | Why |
|---|---|---|---|
| Opus 5.5 | macro, CMA judge, PC researcher, revisions, CIO | about 26 | They set the inputs (regime, CMAs), choose a method, change a portfolio, or make the recommendation |
| Sonnet 5.5 | PC rationales, CRO, peer reviews, votes | about 74 | Each assesses one portfolio, or ranks fourteen, with every number computed for it |

On `dry2`'s token counts, before thinking tokens:
- **Opus 5.5 calls:** about 120k input and 136k output, about $3.20. The CMA judge's 121k output
  tokens are most of it.
- **Sonnet 5.5 calls:** about 313k input and 28k output, about $0.90.

Thinking tokens are billed as output and the free models wrote few, so a paid run should land
around $5-9 against $6-11 with everything on Opus 5.5. The saving is modest because the costly
agent stays on the flagship. The case for the split is that the deliberation layer runs on a
second model, a partial answer to §5.1's single-LLM caveat ("an alternative approach is to use
multiple foundation models"). Rejected: Haiku for the low tier. The reviews and ballots are
judgments the vote and the CIO weigh, not formatting.


### 52. CMA method weights as a list; Anthropic replies validated by our client — settled, 2026-10-28
The first paid CMA-judge run failed on all 18 assets: "method weights sum to 0.0000". The
`method_weights` field was a mapping keyed by method id. A mapping with open keys has no strict
JSON-schema form, and Anthropic's `transform_schema` turns it into an object with no
properties and `additionalProperties: false`, so `{}` was the only answer Claude could give.
One judgment's rationale said so: the schema "allows no named keys". The free providers'
grammar engines had tolerated the open mapping.

- **`method_weights` is a list of `{method, weight}` entries**, and `CmaJudgment.weights`
  gives the mapping back to readers. A file written before schema 5.0.0 still reads: a
  validator accepts the old mapping. Schema 5.0.0, a breaking change for writers.
- **The Anthropic call is `messages.create`, not `messages.parse`.** `parse` validated the
  reply against the contract inside the SDK and raised before the call returned. A contract
  miss was therefore neither retried nor charged to the budget: the failed stage reported
  $0.0000 while Anthropic billed every call. Replies are now parsed and validated in `judge`,
  like the other providers'.
- **A test walks every judgment model's Anthropic schema** for objects that allow no keys, so
  a new open mapping fails in CI, not on a paid run.

### 53. What the first paid run's reviewers caught: label what the prompts show — settled, 2026-10-29
Run `claude1` (Opus 5.5 / Sonnet 5.5, as of 2026-10-01, about $5.00) recommended
meta-optimisation over three candidates: 7.26% expected return at 8.00% volatility, 9.9
effective assets, 3.34% tracking error and a -23.1% backtest drawdown. The reviewers reported
technical errors in 18 of 30 reviews, against 7 on Gemini. Most were about what the PC agents
wrote, but five trace to what the prompts showed them:

- **An escalation was missed.** The macro agent's confidence was 0.36, below the IPS's 0.40
  `regime_confidence_below` trigger, yet the memo said no rule had fired: the CIO was never
  given the confidence. The script now evaluates the escalation rules. The CIO prompt shows the
  confidence and the triggered rules, and `CioDecisionBody.escalations` and a script-written
  memo section record them.
- **"IPS pass" was ex-ante only, and unlabelled.** Equal weight and volatility targeting passed
  ex-ante and breached the -25% drawdown limit on the backtest (-26.7%, -28.1%). Four reviewers
  caught the contradiction. The PC prompt now says its check is ex-ante. The peer-review, vote,
  revision and CIO prompts show the CRO's full check beside it. A revision whose weights moved
  is marked as not re-backtested.
- **The effective number of assets is the entropy measure** (Meucci 2009), shown next to the
  Herfindahl. Five reviewers took it for 1/HHI and called the two inconsistent. Every prompt
  now names the measure.
- **The tuning note did not name the default.** The Black-Litterman agent took the
  equilibrium's 2.5 for the default risk aversion and wrote that 4.2 was "lowered" from it. The
  note now says the default is a portfolio (the tangency, or the minimum-CVaR point), not a
  value of the parameter. It gives the default's Sharpe ratio, which for the mean-variance family
  is the maximum: `MethodTuning.untuned_sharpe`.
- **Retries were not in the headers.** `header.model_calls` kept only the last attempt of a
  judgment. A record now sums its attempts and carries `attempts`.

Schema 5.1.0, additive. Not changed here, and taken to the professor: whether a revision that
moves 55% of a portfolio (the researcher's) is still its method; whether Black-Litterman's Ω
should carry the CMA judge's per-asset confidence; and the regime call itself (all three settled 2026-11-30: decisions 72-74). Claude read
expansion at 0.36, Gemini late-cycle at 0.42, and the paper late-cycle in March 2026.


### 54. Pipeline runs are tracked in git, under `results/runs/` — settled, 2026-11-04
Runs used to sit in the git-ignored `data/runs/`, so a teammate picking up the analysis had to
be sent them outside git or pay to rerun them. The owner wants every run in the repository.

Before moving them, all 446 files of `claude1` and `claude2` were scanned. They hold no firm-,
bond- or fund-level rows and no return series; the
only long series is the 380-month regime history, built from public FRED data. WRDS appears
only as aggregates quoted in rationales (index payout yields, CAPE) and as the market-cap
*weights* of the 18 asset classes; headers name dataset versions by hash. No local paths, keys
or emails. That is research output, which the owner's 2026-10-01 ruling allows publishing.

So `settings.runs_dir` (default `results/runs`, `SAA_RUNS_DIR` to override) is now where
`RunContext` and the macro agent write, outside `data/`; the curated WRDS datasets stay in the
ignored lake. Rejected: un-ignoring `data/runs/`, which puts tracked and licensed files in one
tree and makes an accidental commit of the latter one `git add` away. Test fixtures redirect
`runs_dir` with `data_dir`, so a test never writes a tracked run. The development runs
(`dry1`, `dry2`, `tune_check`, dated `--no-llm` runs) were not copied; only the two paid runs.

**Corrected 2026-11-09.** This entry originally claimed the runs hold "no CRSP identifiers
(PERMNO, CUSIP, GVKEY)". They do: `crsp:CEF(69251)` appears in 20 tracked files, in the
`sources` list of `historical_stats.json` and the reports built from it. The audit's conclusion
stands and nothing needs removing -- that PERMNO is already committed in `config/universe.yaml`
as `permno: 69251`, where `crsp_permno` is a documented config field, so it is an identifier we
publish by design rather than an extract. What was wrong was the sweeping claim. A source label
plus a date range is provenance; it carries no licensed rows and no return series, which is the
line the owner's 2026-10-01 ruling actually draws.

### 55. The deflator is the Cleveland Fed's 3-year expected inflation — settled, 2026-11-09
Decision 38 established that the real-return test has to deflate by *expected* inflation over
the CMA horizon, not trailing realised CPI, and named `T5YIE` for it. The reasoning stands; the
instrument was the nearest thing to hand rather than the right one. `EXPINF3YR` replaces it
(project owner, 2026-11-09).

Three reasons, all structural rather than numerical. **The horizon matches.** The CMAs are
3-year forecasts (Exhibit 8) and `T5YIE` is a 5-year rate; FRED publishes no 3-year breakeven,
but the Cleveland Fed's model does publish a 3-year expectation. **A breakeven is not an
expectation.** It is an expectation plus an inflation-risk premium minus a TIPS liquidity
premium, and the two wedges need not cancel. **The fallback stops mattering.** `T5YIE` begins
in 2003, so every backtest before then silently switched to trailing CPI; `EXPINF3YR` begins in
1982, which covers every date the asset histories reach. `T5YIE` stays in `macro_series.yaml`
as the cross-check.

Measured effect on `claude2`'s sixteen portfolios: **none.** Read point-in-time at that run's
as_of of 2026-10-01 the deflator moves from 2.36% to 2.49%, so the nominal hurdle to clear
CPI + 3% rises from 5.43% to 5.56% and no candidate changes verdict. The CIO's recommendation
goes from 4.48% to 4.35% real. This is a correctness change with no effect on any current
result, which is the cheapest kind to make.

Worth recording why that gap is so small, because the published series differ by more. The
spot readings on 2026-10-01 were `T5YIE` 2.37% and `EXPINF3YR` 2.82%, a 0.45pp gap that opened
during September. `EXPINF3YR` is monthly with a 15-day release lag, so a run with an as_of of
2026-10-01 correctly sees August's 2.49% rather than October's 2.82%. Comparing spot values
across series of different frequency and lag overstates what a point-in-time run actually
reads; the `available_from` machinery of decision 4 is what keeps that honest. The gap that
does matter is against the *fallback*: trailing CPI at 3.71% is 1.22pp away, which would raise
the hurdle to 6.82% and fail two candidates (CVaR minimisation and maximum entropy).

Also fixed here: `load_config()` validated `inflation_series` against the macro catalog but not
`expected_inflation_series`, so a typo in the deflator raised nothing — `expected_inflation_pct`
logs a warning and falls back to trailing CPI, which is the one quantity the docstring says must
never be used silently. It now fails at load.

What this does *not* settle is that the paper specifies no deflator at all. §4 states "a target
real return of CPI +3.0-4.0%", §4.1 reports a trailing CPI of 2.4% and an expectation of
re-acceleration "toward 3%", and §4.4 reports 6.87% nominal without ever converting it. So the
paper mandates a test (§3.5, §5.2: the CRO "explicitly checks IPS compliance for every candidate
portfolio") that it never performs, and the choice of deflator is unavoidably ours. Deflating
the paper's own 6.87% by its own trailing 2.4% gives 4.37% real, which would have breached the
paper's own CPI + 4% ceiling -- further support for decision 41. Flagged for faculty as
reasoning rather than as a number: the plausible deflator range (2.41-3.71% on this run, 1.3pp)
is wider than the paper's entire 1pp objective band.

### 56. The IPS has an owner-approved state between draft and ratified — settled, 2026-11-09
`status` was `draft | ratified`, and the gap between them had become the whole story. Every
figure in `config/ips.yaml` is now settled -- by the paper, by a faculty answer of 2026-09-25,
or by an owner ruling -- and decision 55 closed the last `[proposed]` one. But Prof. Glasserman
has never been asked to sign the document off as a whole, and answering each question
individually is not ratification. Calling that state "draft" understated it; calling it
"ratified" would have been a false record of a sign-off nobody gave.

So `status` is now `draft | owner_approved | ratified`, and the two approvals sit on separate
fields: `approved_by`/`approved_on` for the owner step, `ratified_by`/`ratified_on` for faculty.
Ratifying therefore records who signed without overwriting who approved, and a ratified policy
carries both. The same validator rule applies to each: a status cannot be set without its
signatory and date.

Agents now key the narrative caveat off `IPS.needs_faculty_signoff` (`status != "ratified"`)
rather than `IPS.is_draft`, because an owner-approved policy is not a draft but still needs the
qualification. `IPS.standing` supplies the clause they use, which also removes the hand-rolled
version in `cio/agent.py`. `header.ips_status` was already a free-form `str`, so no contract
changed and `SCHEMA_VERSION` did not move.

Rejected: flipping straight to `ratified` with the project owner as signatory. The field records
who ratified, the document's own rule reserves that for faculty, and a governance record that
overstates its approval is worth less than one that is accurate about what is outstanding.

### 57. Eighteen asset-class description files, scenarios, and the 13-section case — settled, 2026-11-09
Three Exhibit 3 components that were missing, built together because they depend on each other.

**Eighteen description files, not one shared prompt.** §3.3: "Each agent has its own description
file with appropriate asset class-specific instructions", read "at runtime", and Exhibit 3 makes
"Key considerations" a named component. We had one shared `cma_judge/AGENT.md` for all 18, which
bought a cached prefix -- 71% of stage-2 prompt volume read from cache on `claude2`, at a tenth
of price -- and cost every asset its own guidance. Nothing told the Large Cap judge about index
concentration or buyback yield, or the gold judge that no discounted-cash-flow method applies.

Both are now available: `assets/<asset_id>.md` carries the per-asset description and
`build_prompt` prepends it to that asset's own message, while `system_prompt()` stays
asset-agnostic and therefore stays one cached prefix. A test asserts no asset's guidance leaks
into the shared prefix, and `asset_description` raises on a missing file rather than falling
through to generic instructions -- a judge that never saw its asset's considerations is not
Exhibit 3's agent, and the difference would be invisible in the output.

Each file follows Exhibit 3's shape: role, slug, index, category, ETF, history, macro
sensitivities, valuation lens, required skills, the eight-step workflow, numbered key
considerations and the output contract. Sensitivity signs are documented as the direction of the
*asset's return*, not of its earnings, because Exhibit 3's own US Large Cap row pairs "Dollar
(+)" with a bullet saying a strong dollar hurts earnings; without the convention stated the two
read as a contradiction. The scored values still come from the measured `dimension_alignment`
signal, never from these files.

**`scenarios.json` now has a producer.** The contract was written on 2026-09-15 with every other
contract and no skill ever filled it, so all 18 asset folders held six files instead of seven.
It went unnoticed because it is the only one of Exhibit 3's outputs with no downstream
consumer -- nothing reads it, in our pipeline or the paper's, so nothing ever failed. Exhibit 3
step 8 specifies "bull/bear from method range" and that is what it computes: bear is the lowest
available candidate, bull the highest, base the judge's estimate, so the bounds are the same
interval Exhibit 4 confines the judge to. `probability` stays unset because the paper assigns
none and a method's `confidence` says how much to trust it, not how likely its number is.
Measured on `claude2`: US Large Cap spans 9.89pp against short Treasuries' 0.85pp, which is the
honest error bar on the pipeline's least reliable input and was previously invisible.

Its registry `Producer` moves from `HYBRID` to `SCRIPT`. It never had a judgment model, so
`HYBRID` described an intention rather than the contract.

**The 13-section investment case.** Exhibit 3's headline deliverable -- "Produces 13-section
investment case" -- with `asset-class-report` among the required skills. **The paper never
publishes the thirteen sections**: it names the report twice and nowhere enumerates it, so the
count is the paper's and the contents are reconstructed from Exhibit 3's own workflow. Every
report says so in its own subtitle rather than implying a fidelity we cannot claim, and
`skills/asset_class_report/SKILL.md` maps each section to the workflow step and contract behind
it. If the authors' list surfaces, that table is what changes.

The skill writes no prose of its own: every judgement is quoted from the judge's
`regime_logic`, `valuation_context`, `signal_alignment` and `rationale`, and section 12 is the
asset's own key considerations. That keeps decision 8's split intact and makes the failure mode
visible -- a thin rationale produces a thin section 10, fixed by improving the agent rather than
by padding the report. It supersedes the two-heading `analysis.md` the historical-analysis skill
writes, which is why it runs last in stage 2; nothing is lost, as section 4 carries the return
history and section 13 the sources.

Exhibit 3 step 5 gets no section. Sentiment, flows and positioning come from a runtime web
search the pipeline does not do (decision 26), and section 13 says so rather than leaving the
omission to be noticed.

Two bugs the tests found: `Signal.value` is nullable and the renderer assumed a float, and
`CmaJudgment` has no `notes` field (that is on the PC proposal). Both fixed before the skill ran
on anything.

### 58. The 13-section case owns `analysis.md`; the history stub moves — settled, 2026-11-09
Decision 57 added the 13-section case and wrote it to `cma/<asset>/analysis.md`, which Exhibit 3
lists among the asset-class agent's outputs and step 8 identifies as the report. The
historical-analysis skill was already writing that filename, with a two-heading return-history
stub, and it runs *first* in stage 2 — so re-running it after the case was built silently
replaced a finished investment case with the stub, with no error and nothing in the file saying
what had happened. Two skills owning one filename in opposite orders is a trap, not a layering.

`skills/historical_analysis/` now writes `cma/<asset>/history.md`, and `historical_stats.json`'s
`report_path` points there. `analysis.md` belongs to `skills/asset_class_report/` alone. Nothing
is lost: section 4 of the case carries the return and risk history and section 13 carries the
spliced sources, so the stub was always a subset.

Rejected: giving the case a different filename instead. Exhibit 3 names `analysis.md` as the
agent's narrative output and the 13-section report is that narrative, so moving the case would
have kept our file layout further from the paper's to protect a stub.

Not changed, deliberately: `cma.json`'s `report_path` still points at `cma.md`, the judge's own
working note, rather than at the case. The two serve different readers — `cma.md` is the
judgment step's audit record and the case is the document a human reviews — and
`reports/asset_class_cases.md` indexes all 18 cases, so discoverability does not depend on that
pointer.

### 59. The IPS is ratified — settled, 2026-11-09
Decision 56 put the IPS at `owner_approved` with faculty sign-off outstanding, on the ground
that answering individual questions is not ratifying a document. The project owner ratified it
on 2026-11-09 on the basis of Prof. Glasserman's emailed answers of 2026-09-25, which settled
every question that was put to him: permitted instruments ("I agree with no leverage, no
shorting"), weight limits ("why rule out the possibility of going all in on one asset class"),
drift triggers ("let's skip the drift triggers and just go with quarterly rebalancing"), the
severity of each limit ("treat them as hard constraints"), the benchmark's bond split, and the
return ceiling ("I could see dropping the ceiling entirely").

`ratified_by` records both the faculty basis and who recorded it, because those are different
facts and a governance field that blurs them is worth less than one that does not. `approved_by`
is kept alongside, as decision 56 designed.

Two `[owner]` figures postdate those answers and are recorded as FYIs rather than open
questions: the floor-only return objective (decision 41), which is the option his own email
offered — "I could see dropping the ceiling entirely" — and the `EXPINF3YR` deflator
(decision 55), on a question the paper leaves unspecified.

`IPS.needs_faculty_signoff` is now false, so every agent narrative drops its qualification and
the board memo's compliance statement reads "Governed by IPS v0.2, which is ratified". Two tests
were written as tripwires for exactly this moment and both fired, in `test_ips.py` and
`test_cio.py`.

### 60. A run refuses to start when the lake does not reach its as-of date — settled, 2026-11-09
`as_of` is an information cutoff, not a timestamp: every `DataStore` query filters on
`available_from`, so it decides what the agents may know. Nothing checked that the lake actually
*reaches* it. A run with `as_of` defaulted to today against a lake whose monthly panel ended six
weeks earlier produced September numbers under a November header, with no error and every
narrative discussing "current" conditions that were two months old. The cost of discovering that
during a paid run is the whole run.

`check_asof_coverage` compares the spliced monthly panel's last month against the last complete
month end before `as_of`, and `saa-agent` calls it before any agent starts. The monthly panel is
the right series to test because the covariance matrix, every backtest and the momentum signals
are built from it, so if it stops short the run is as of that earlier month whatever the header
says. The panel is taken as usable only as far as its *shortest* column reaches, so one lagging
asset cannot hide behind seventeen current ones.

The test is "does it reach the expected month end", not a day count, which leaves no threshold
to argue about -- a 40-day gap is fine in early October and means a missing month in November.
The only tolerance is `MONTH_END_GRACE_DAYS = 7`, for the days a just-ended month takes to
publish. The error names both remedies: ingest, or pass the earlier `--as-of` and say so plainly.

`--allow-stale` downgrades it to a warning, for deliberately re-running an old as-of against a
newer lake. Checked on the agents only, not the skills: skills are free and re-runnable, and
`scenarios` and `asset-class-report` read run artifacts rather than the lake, so the check would
block them wrongly. `llm-check` is exempt because it makes no data claim.

### 61. The risk-only methods build without cash-like assets — settled, 2026-11-18
Six methods size weights from risk alone and have no parameter: inverse volatility, inverse
variance, risk parity, hierarchical risk parity, maximum diversification and tail-risk parity,
plus the researcher's global minimum variance. Cash has 0.62% volatility against 22% for
emerging markets and the IPS sets no weight limits (faculty, 2026-09-25), so on claude2 they held
63-98% in cash and short Treasuries at 0.7-3.1% volatility. Faculty preferred, of the three
options put on 2026-11-09, running them over the risky assets and setting cash separately
(2026-11-10).

`config/universe.yaml` marks cash and short Treasuries `cash_like`, and `Method.risky_assets_only`
builds those methods over the rest. Short Treasuries are included because removing cash alone
was tested (decision 32 first, again on claude2): the weight moves to short Treasuries, 41-81%,
at 2.3-5.7% volatility. Removing both gives bond-heavy balanced portfolios, 6.8-8.0% volatility,
Sharpe 0.33-0.36 and effective N 5.6-13.7, with no new concentration (table in
`skills/portfolio_construction/SKILL.md`). The methods with a parameter keep the whole universe.
Each affected PC agent is told the exclusion is a design choice, not its method's view of cash.

Rejected, measured on the same inputs: correcting the monthly-to-annual scaling for
autocorrelation (Newey-West, 11 lags). It lifts cash to 2.0% and short Treasuries to 3.0%, but
alone it leaves hierarchical risk parity 79% cash-like, it barely moves the weights once cash-like
assets are excluded, and out of sample (1999-2024, one-year outcomes) it made forecasts worse for
every diversified portfolio but the benchmark. Cash's one-year surprise given the starting T-bill
yield is 1.2% (1980 on), so near-riskless is the honest reading of its low measured volatility.

### 62. An ensemble that breaches the IPS is reweighted before it is projected — settled, 2026-11-18
Averaging lowers volatility, so a blend of candidates at 7-8% lands below the hard 8% floor, and
with no leverage something must move. Until now the CIO moved the *asset allocation* to the
nearest compliant one (decision 37's projection): on claude2 that moved 13.5% of the chosen
portfolio and 26-30% of the others, buying emerging markets, gold and small caps that no
candidate had proposed in those amounts.

`reweight_to_policy` now comes first: the mix of candidates nearest the technique's own weights
(squared distance in ensemble weights) whose blend meets the volatility band, the tracking-error
budget and the drawdown limit. It is the meta-optimisation's feasible set with the technique's
weights as the target, so the IPS becomes a constraint on how the methods are combined rather
than a correction after it. Every holding stays some candidate's. The asset projection remains
the fallback when no nearby mix complies; either is kept only if the CRO's backtest verifies
it, and the choice is recorded in `cio_decision.json` as `policy_repair` (kind, recipe weights,
ensemble weight moved, asset turnover, the figures before; schema 5.2.0).

Measured on claude2's candidates with decision 61 applied: the averaging ensembles start at
7.31-7.75% volatility; reweighting moves 9-16% of ensemble weight and 5-7% of the portfolio,
mostly toward market-cap weight and Black-Litterman and away from the researcher and the
adversarial diversifier, at 6.80-6.93% expected return and Sharpe 0.37-0.39. The nearest asset
projection would move less (2.4-6.5%) but adds exposures no method chose; the CIO sees which
repair each ensemble needed and its largest shifts, and is asked to defend them.

**Amended after `claude3`: increases are priced by the vote.** With a plain squared distance the
repair takes the cheapest volatility on offer, whoever proposed it: on `claude3` it added 6pp
to market-cap weight, bottom-ranked on 14 of 15 ballots (composite 0.00), and the CIO's memo
flagged it. An increase in a candidate's weight now costs 1 / its vote composite (floored at
0.05); a cut costs 1, so trimming a rejected method stays cheap. Replayed on `claude3`'s
candidates (`--no-llm`): no ensemble raises market-cap weight; the added weight goes to the
best-voted methods (inverse volatility 0.95, CVaR 0.89, volatility targeting), while the cuts
fall on the researcher, the adversarial diversifier and the low-ranked risk methods. More
ensemble weight moves (14-34% against 9-17%), asset turnover is about the same (6-11%), and
return, Sharpe and drawdown are unchanged to within 0.03pp, 0.01 and 0.1pp.

### 63. A covariance agent chooses among validated estimators — settled, 2026-11-18
§3.1 step 3 describes "a covariance agent [that] estimates the asset class covariance matrix
using historical data and macro forecasts". Until now stage 3 was the covariance skill with
decision 17's fixed default; the agent half was planned in its SKILL.md but never built, and
`docs/status.md` wrongly called it live. Faculty asked on 2026-11-10 how the matrix is estimated
and whether the estimates were validated. Decision 17 validated the *choice* of estimator
against the others, not the estimates against what followed.

`skills/covariance/validation.py` now does the second: each estimator fitted at every year-end
on data to that date, its benchmark and equal-weight volatility forecasts against the next 12
months, its stock-bond correlation against the next 36. As of 2026-10-01 (26 year-ends): all
three forecast about a fifth more benchmark risk than followed; exponential has the smallest
stock-bond correlation error (0.30, against 0.36 for Ledoit-Wolf and 0.43 regime-conditional);
regime-conditional the smallest volatility error (0.369, against 0.380 and 0.385). No estimator
dominates, so the choice is a judgment, and it is the agent's: `agents/covariance/` gives the
model the estimators' current diagnostics, their volatilities and this record, with the macro
regime and its confidence, and constrains it to the positive-definite validated estimators.
It writes `pc/covariance.json` with its `judgment` and the `validation` record (schema 5.2.0).
`--no-llm` keeps Ledoit-Wolf. One call per run on the low-cost tier.

Not adopted: a covariance the model writes or adjusts itself, which would put an unvalidated
matrix under every optimiser; the arithmetic stays in the skill (decision 8).

### 64. An ensemble that needed a large repair is not offered to the CIO — settled, 2026-11-20
Faculty asked (2026-11-19) whether the alternative covariance estimators change the results.
Stages 4-6 were rerun free (`--no-llm`) on `claude3`'s inputs with only the matrix changed:

| | Ledoit-Wolf | exponential (60m) | regime-conditional (expansion) |
|---|---|---|---|
| return / volatility / Sharpe | 6.71% / 8.00% / 0.39 | 6.57% / 8.09% / 0.37 | 6.69% / 8.00% / 0.38 |
| effective assets | 15.3 | 15.7 | 4.9 |
| equity / bonds / cash-like / real | 35 / 46 / 5 / 15 | 32 / 43 / 11 / 14 | 52 / 30 / 0 / 18 |
| holdings different from Ledoit-Wolf's | - | 10% | 49% |
| portfolio moved by the IPS repair | 6% | none | 59% |

Exponential barely matters. The regime-conditional matrix, fitted on calmer expansion months,
sees less risk everywhere (US large cap 12.7% against 14.8%), so the risk-only methods fall to
4.8-6.4%, every averaging ensemble starts at 5.8-6.6%, and reaching the hard 8% floor needed
56-59% of the portfolio to move. The deterministic choice ignored that and picked one. The
estimator therefore matters chiefly through the volatility floor: a matrix that sees less risk
makes the floor bind harder.

`config/method_scoring.yaml` `cio.max_repair_turnover` (0.20, proposed) now withholds from the
CIO, both the model and the `--no-llm` rule, any ensemble whose repair moved more than that
share of the portfolio, unless every compliant ensemble did. The prompt lists what was withheld
and why. Repairs on decision 62's candidates move 3-11%, so the limit does not bind in normal
runs. Under the regime-conditional matrix the CIO then takes the meta-optimisation, which needs
no repair; it is still concentrated (90% CVaR minimisation, 4.6 effective assets), because with
that matrix CVaR is nearly the only candidate risky enough to reach 8% without leverage. The
limit stops a disguised repair; it cannot create diversification the candidates do not offer.

Next, not done here: a regime-probability-weighted covariance (each regime's matrix weighted by
the macro agent's probabilities) for the covariance agent's menu, so the "macro forecasts" route
does not mean conditioning on calm months alone; and showing the covariance agent each
estimator's downstream effect on the risk-only portfolios' volatility.

### 65. Two more covariance estimators: a regime-probability blend and recent volatility — settled, 2026-11-20
Decision 64 showed the estimator matters through the 8% floor, and that the regime-conditional
estimator, the only "macro forecasts" route, conditions on one label as if it were certain: in a
calm regime it sees too little risk. Of the industry options considered -- nonlinear shrinkage,
random-matrix denoising, statistical or macro factor models, DCC-GARCH, implied-volatility
scaling, regime mixtures -- two add information the menu lacked and are cheap to validate:

- **`regime_blend`**: every regime's Ledoit-Wolf matrix, mixed by probability, plus the spread
  between the regimes' mean returns (law of total covariance). The macro agent's confidence goes
  to its current regime, the remainder by base rates, and recession gets the agent's recession
  probability (the midpoint of its range). On `claude3`: expansion 47%, recession 25%,
  late-cycle 24%, recovery 4%.
- **`recent_volatility`**: Ledoit-Wolf correlations with exponentially weighted volatilities,
  the RiskMetrics practice, half-life 6 months (lowest error of 3-24).

Scaling by the CMA judges' volatilities, which the paper's structure suggests, was dropped: the
judges' `volatility_pct` is the historical figure (14.76% for US large cap, the matrix's own), so
it would add nothing. Implied volatility (VIX) covers equities only. Both remain options.

Out-of-sample (1999-2024, 26 year-ends), mean |log(realised / forecast)|: recent volatility
0.346, blend 0.356, regime-conditional 0.369, Ledoit-Wolf 0.380, exponential 0.385. Both new
estimators beat the default on volatility error; neither improves the stock-bond correlation
(0.36 and 0.42, against exponential's 0.30). Free stages 4-6 on `claude3`'s inputs:

| | Ledoit-Wolf | exponential | regime-conditional | recent volatility | regime blend |
|---|---|---|---|---|---|
| CIO's pick | composite | composite | meta-opt | meta-opt | composite |
| return / volatility / Sharpe | 6.71 / 8.00 / 0.39 | 6.57 / 8.09 / 0.37 | 6.74 / 8.00 / 0.39 | 6.90 / 8.00 / 0.41 | 6.50 / 8.20 / 0.35 |
| effective assets | 15.3 | 15.7 | 4.6 | 9.9 | 15.1 |
| equity / bonds / cash-like / real | 35/46/5/15 | 32/43/11/14 | 52/29/0/18 | 39/38/1/21 | 31/46/11/13 |
| risk-only methods' volatility | 6.8-8.0 | 7.6-8.9 | 4.8-6.3 | 5.4-7.8 | 7.1-9.1 |
| holdings different from Ledoit-Wolf's | - | 10% | 50% | 31% | 9% |

The blend does what the regime-conditional estimator could not: it uses the macro view and stays
diversified, with no repair needed. Recent volatility reads today's calmer equity markets and
turbulent gold (25.5%), so the averaging ensembles needed repairs over decision 64's limit and
the CIO took the meta-optimisation. The covariance agent now also sees, per estimator, the
volatility risk parity reaches under it, so it can see when a matrix will make the floor bind.
`--no-llm` still keeps Ledoit-Wolf. Schema 5.3.0 (`CovarianceBody.regime_weights`).

### 66. Every stage has a free path, and one command runs them all — settled, 2026-11-29
Phase 4 needs the pipeline at many past dates. A paid run costs about $5.50, and the paper
itself notes that an LLM trained on the period cannot give a clean out-of-sample test (§5.1),
so the systematic backtest runs without a model. Two stages had no free path:

- **Macro** (`saa-agent macro --no-llm --run-id ...`) now writes `macro-view.json` with the
  rule-based call as the judgment: the scorer's regime and confidence, and a fixed recession
  band per regime (expansion 10-20%, late cycle 25-40%, recession 70-90%, recovery 15-25%;
  [proposed], used only by the regime-blend covariance). The narrative says no model was
  consulted. Without `--run-id`/`--out` it still only prints, as before.
- **CMA judge** (`saa-agent cma-judge --no-llm`) accepts each asset's auto-blend, Exhibit 4
  step 5's third option, written as produced by script with no model call.

`saa-run` (`src/saa/orchestrate.py`) chains the fifteen commands CLAUDE.md lists, in process,
through the same two CLIs, so a run from it and a run typed by hand cannot differ. It resumes
(`--from`/`--to`), enforces one spend cap across the run (`--cap-usd`, recomputed from the
headers before each paid stage), and treats `cma-validate` as a report rather than a gate: a CMA
outside its expected range at a past date is a finding about that date.

The first historical run (as of 2008-06-30) exposed one bug: with only 19 months labelled
recession before mid-2008, the regime-conditional estimator raised and stopped stage 3. The
regime estimators are now left off the covariance agent's menu when they lack months.

### 67. Evaluation and stress are contracts, written after the run — settled, 2026-11-29
`evaluation.json` holds what every portfolio of a run (recommendation, benchmark, 1/N, each
candidate) did over 12, 36 and 60 months after the as-of date, quarterly-rebalanced as the
CRO's backtest is: return, volatility, drawdown, Sharpe against realised cash, real return
against realised CPI, the ex-ante forecast beside it, and the IPS limits checked on what
happened. It is the one stage that reads past `as_of`, deliberately and after the run, and it
carries aggregates only. `stress.json` replays ten historical crises and applies four
hypothetical shocks (`config/stress.yaml`, shocks [proposed]) to the same portfolios. Both
live under `evaluation/` in the run, schema 5.4.0.

### 68. The backtest runs the free pipeline semiannually, 2001-2025 — settled, 2026-11-29
`saa-backtest run` runs `saa-run --no-llm` at every date in parallel processes, writes the
runs to `data/backtests/<name>/` (git-ignored: about 3 MB each) and the aggregate to the tracked
`results/backtests/<name>/summary.{json,md}`: per date, the recommendation against the
benchmark over complete 12- and 36-month windows, and every method's average out-of-sample
outcome. Semiannual from 2001-06 (the first date with eight years of all-asset history behind
it) to 2025-06 (the last with a full year after it): 49 runs.

What it does not test: the LLM judgments. Those enter only through the paid runs at chosen
dates (`saa-backtest summarize --runs ...`), with the paper's caveat that the model has read
about the period. The macro data is the latest vintage except for the 8 of 62 series with
ALFRED vintages, so a past regime call sees some revisions it could not have seen; the asset
returns, the CMAs' inputs and the covariance are point-in-time through `available_from`.

### 69. Regime stress: force the macro call on the free path — settled, 2026-11-29
The plan's "alternate macro regimes" stress test is `saa-run --no-llm --force-regime <r>`:
the latest month is relabelled (confidence 0.75, [proposed]) in both the macro view and the
regime history. For the label to reach every stage, the stages that used to rescore the
history from the lake (covariance, peer review, vote, CIO) now read the run's own
`regime_history.json` when it has one; the same scorer wrote it, so normal runs are
unchanged. `saa-backtest regimes` runs one date as scored and under all four regimes and
tabulates the CIO's decisions. Forcing is refused on the paid path: it is a stress test of the
machinery, not a way to make an LLM argue a regime it does not see.

### 70. The dashboard is a Streamlit app over the tracked results — settled, 2026-11-29
The plan's §7: macro scorecard, capital-flow diagram, CMA method comparison and board-memo
viewer, plus stress, out-of-sample and backtest views. `src/saa/viz/` splits it into loaders
(`data.py`, through the contract registry so the dashboard validates what it shows), pure
Plotly figures (`figures.py`, testable without a browser) and the app (`app.py`). It reads only
`results/`, never the lake, so anyone with the repository sees every chart. Streamlit and
Plotly are an optional extra (`uv sync --extra viz`) so the core install stays lean. The
capital flow is ensemble weight x candidate weight; where the CIO's repair moved assets rather
than candidates, a "CIO repair" node carries the difference so the diagram sums to the
allocation.

### 71. The CMA range check allows the judge's two-decimal rounding — settled, 2026-11-29
The 2008-06 paid run stopped at the CMA judge: for USD EM debt it chose the lowest candidate,
11.31% as the prompt shows it, while the unrounded minimum was 11.3143%, and the contract's
1e-9 tolerance rejected it after the call was paid for. The judge reads every candidate at two
decimals, so it cannot be more precise than half a displayed unit; `CmaBody` now accepts
±0.005pp (`RANGE_TOL_PCT`) and still rejects anything a hundredth outside
(`tests/test_contracts.py`). The same run's rejudge exposed a second fault: printing "Δ" to a
piped Windows console (cp1252) raised after the files were written. Every CLI now writes UTF-8
(`saa.console.utf8_output`).

### 72. Run-to-run variation is accepted when every run is reasoned and grounded — settled, 2026-11-30
The owner's ruling on the adviser question "is the CIO's run-to-run sensitivity acceptable?":
yes, as long as each run is well reasoned and the model is not hallucinating. Both are now
checked rather than assumed. The CIO's allocation could never be invented (it may only choose an
ensemble that passed the IPS, and every figure in `cio_decision.json` is computed), so the risk
is in its prose. `skills/grounding` extracts every figure in the rationale, dissents,
invalidation conditions and memo and accepts it only if a number in the CIO's prompt rounds to
it; more than `cio.max_unsupported_figures` (3) sends the judgment back once with the list. The
decision records the result (`grounding`) and the ensemble the deterministic rule would have
chosen (`rule_choice`), and the memo states both. Calibration, free, on the CIO prompts
rebuilt from tracked runs made by the current CIO code: `claude4` 1 of 100 figures untraced,
`claude-2008-06` 0 of 76, `claude-2020-01` 0 of 95; the untraced one is derived correctly
(25 − 23.3 = 1.7 points of drawdown headroom). A live rerun of `claude4`'s CIO ($0.21) passed on
the first attempt with 101 of 103 traced, both exceptions that same derived figure, and chose
the same ensemble. `saa-backtest compare` reports repeats of one date against the rule
(compliant, reasoned, grounded) and how far they differ, which is reported, not limited:
`claude3`, `claude4` and the rerun chose the same ensemble with 3.4% of holdings different
(`results/backtests/repeat-2026-10/compare.md`). Also settled: revisions are not limited in
how much they move a portfolio (the owner: no principled threshold exists; the CRO, review and
vote see every revision). Schema 5.5.0, additive.

### 73. Black-Litterman's Ω uses Idzorek's confidence method — settled, 2026-11-30
The adviser question was whether Ω should carry the CMA judge's per-asset confidence; the owner
asked for the industry-standard approach. With no stated confidence that is He and Litterman
(1999), Ω = diag(τΣ), which we had. With one, it is Idzorek (2005), the method the standard
open-source implementation (PyPortfolioOpt) uses for absolute views: ω_i = α_i τσ_i²,
α_i = (1 − c_i)/c_i. The judge labels each CMA low / medium / medium-high / high; these map to
25 / 50 / 65 / 80% (`VIEW_CONFIDENCE`), anchored so that medium reproduces He-Litterman exactly
(α = 1) and each step roughly halves or doubles a view's variance. On `claude4`'s inputs (5
low, 10 medium, 2 medium-high, 1 high) the posterior moves by at most 0.60pp and the
Black-Litterman portfolio by 8.1%. Tests: medium everywhere equals He-Litterman; a high-
confidence view pulls the posterior toward itself more than a low one.

### 74. The orchestrator stays plain Python; LangGraph was not adopted — settled, 2026-11-30
The project plan named LangGraph or AutoGen. The pipeline is a fixed sequence of six stages
whose fan-outs (18 judges, 15 agents, 30 reviews) are independent calls, and every hand-off is
a validated JSON contract on disk. That is a DAG with checkpoints, which `saa-run`
(`orchestrate.py`, about 250 lines) gives directly: resume from any stage, one spend cap, a
free path, and runs a reader can inspect file by file. What LangGraph adds is cyclic graphs
with in-memory state, conversational tool loops and human-in-the-loop interrupts; this
pipeline needs none of them (its only loop, a contract retry, lives in `LlmClient.judge`), and
adopting one would move state out of the files the audit trail depends on, add a dependency to
every run, and cost a rewrite of tested code for no change in results. Revisit if agents need
open-ended tool use or multi-turn negotiation (paper §6).

### 75. The final deck is a 14-slide talk for the adviser, framed for teaching — settled, 2026-11-30
The plan's M4 presentation. Prof. Glasserman asked for the research so that he can teach a
course on agents for asset allocation from it, so the deck is for him first (20-30 minutes)
and frames each result as a lesson a class can reproduce: the design rule (arithmetic in
scripts, judgment in the model), constraints design the portfolio, what the LLM adds, keeping
agents honest, then a proposed six-session course outline and the three open policy questions.
It is a Slides artifact (https://claude.ai/artifact/3u5rshFcMe1rt3bZU9P6Ni, private until shared from its Share menu; it exports to PDF and
PowerPoint), with its source committed under `docs/presentation/professor-deck/` (one HTML file
per slide, speaker notes with timings in each). `docs/presentation/deck.md`, the earlier Marp
outline, is kept as the starting point for a longer version for a class. Every figure on the
slides is quoted from `docs/final_report.md`, the stress memo or `results/`.

### 76. The pipeline explorer reads `results/` live; the Streamlit dashboard stays for analysts — settled, 2026-12-03
The owner asked for an interactive view that explains the architecture (click a component to
open it) and the results, and that updates by itself when the pipeline is rerun. Streamlit
(decision 70) cannot do click-to-expand drill-downs or animated transitions well, so the
explorer is a separate page in plain HTML, CSS and JavaScript with no build step and no
library (`src/saa/explorer/web/`), fed by a small local server (`saa-explorer`). Nothing about
the pipeline changes, and the explorer adds no file to a run:

- **Live.** The server rebuilds each run's data from its files on request, cached on disk
  under `data/explorer_cache/` until any of the run's files changes, and the page polls a
  signature of `results/runs/` every 4 seconds. A run that finishes while the page is open
  becomes the selected run ("Latest") with a notice; `saa-run` prints the command at the end.
  Tested: a free run written while the server ran appeared, complete with its ensembles,
  without a restart.
- **Recomputed, not stored.** Only the chosen CIO ensemble is saved, so the other seven are
  rebuilt with `prepare_cio` when the data lake is present (about 5-8 seconds a run, then
  cached). An escalated run is not rebuilt: its ensemble search takes minutes, and the
  candidates' own IPS breaches already say why nothing could be offered. Runs made before
  decision 72 get their memo's grounding checked against the CIO prompt rebuilt from today's
  code, and the page says so.
- **Seven views:** a story of six chapters whose figures are computed from the selected run;
  the architecture as a route of six stations that open into their agents (role from each
  AGENT.md, tier, skills, contract, free-path stand-in) and the stage's own output; a capital
  river from candidates to assets that re-routes between the eight ensembles beside live IPS
  gauges; a committee room of peer-review arcs with an animated Borda vote; a time machine
  over the backtest with the paid runs marked, a constraint playground and the regime test;
  stress replays; and a trust panel that marks each figure in the board memo traced or not,
  with a run-to-run ghost overlay. Colour carries one rule throughout: blue for what a script
  computed, orange for what an LLM agent judged.
- **Shareable.** `saa-explorer export` writes the same page with its data as files; the
  snapshot of the seven tracked runs is published at https://claude.ai/artifact/KdfkA41wywwAV6QBLtGzac (private until shared). A shared
  snapshot does not update; rerun the export and republish it after new runs.

Data rules hold: the bundles carry the run files' own contents and aggregates (CMAs, weights,
correlations, scores), never a return series or licensed rows.

### 77. The demonstration is an Agent Studio in the style of n8n, beside the Explorer — proposed, 2026-12-06
Prof. Glasserman's brief for the demonstration asked for a high-level process diagram,
dragging and dropping agents into the process, stepping through it, clicking an agent for its
inputs, outputs and method, an illustration of the voting and judging, and whether a tool such as
n8n could be used. The Explorer (decision 76) answers some of that as a report; the Agent Studio
(`uv run saa-studio`, `src/saa/explorer/web/studio*.{html,css,js}`) answers all of it as a
workflow editor: an agent library, a canvas of 12 agent nodes joined by the files they pass, an
inspector with Method, Inputs, Outputs and Judging & voting tabs, and a step bar. Both are kept,
on one server and one data layer, so they can be compared; `docs/visualization_proposal.md`
maps the brief to each and recommends the Studio for the demonstration, with the Explorer for
results.

- **Drag and drop recomputes, it does not pretend.** Removing or adding a portfolio agent, an
  ensemble technique or a pipeline agent recomputes in the page what is arithmetic
  (`studio-engine.js`): the Borda recount with the three-family shortlist rule, seven of the
  eight ensemble techniques, return, volatility, tracking error and the IPS band. No LLM is
  re-run, the backtest drawdown is not recomputed, and the CIO's IPS repair is not applied to an
  edited blend; the page says each of these where it applies. An unchanged workflow shows the
  run's own numbers, the CIO's eight repaired ensembles included. With every agent in place the
  engine reproduces the claude4 tally exactly (points, composites, shortlist) and the CIO's
  return, volatility and tracking error (`tests/test_studio.py`, run under Node).
- **Methods are described from the code.** The Method tab's text for the 15 portfolio methods
  and 8 ensemble techniques is their docstrings and references (`methods_catalogue()`), so it
  cannot drift from what runs.
- **n8n was evaluated, not adopted.** Its nodes would only call our CLI, and none of the judging
  would be visible in it (`docs/visualization_proposal.md`). The Studio borrows its
  interaction model, and Export to n8n writes the workflow as an importable n8n workflow, one
  Execute Command node per agent running `saa-run --from X --to X`; untested in n8n.
- **Checked in a browser.** A DevTools-protocol script drove headless Chrome through 21
  interactions (remove and drag back a portfolio agent with real drag events, drop a technique,
  remove and re-add an agent, step, open every tab of every agent, count the ballots, export,
  presets) with no JavaScript error.
- **For a lecture:** deep links `#step-N`, `#judging-<agent>`, and three one-click what-ifs
  (`#whatif-1..3`): without the return forecasters, without peer review and the vote, and a
  CIO that takes a simple average.

Status: proposed to the adviser with the Explorer for comparison; the choice is his. Snapshot of
both: https://claude.ai/artifact/TbrF9BdKT4rupcdgGD2mDi.

### 78. A visual-first Showcase edition of the Studio — proposed, 2026-12-06
The owner asked for a version that is more visual than descriptive, with a better colour theme
and a premium, modular feel in the manner of Apple's product pages. The Showcase
(`uv run saa-showcase`, `src/saa/explorer/web/showcase.{html,css,js}`) keeps the Studio's
content and its engine (`studio-engine.js`, unchanged) and redraws it: a frosted navigation bar;
a hero with the recommendation as an allocation ring and three figures; the six stages as
rounded cards each carrying a live mini-chart (dimension bars, the 18 judged returns, the
correlation heat-map, the agents' avatars, the shortlist count, the CIO's ring); a floating play
bar; a dock of the 15 portfolio agents and 8 CIO techniques to drag onto stages 4 and 6 or tap on
and off; a bento of the judging (Borda race, review network, judges' dot strips, the CIO's eight
options); a what-if card with the run's ring as a ghost around the new one; and agent sheets that
slide up with Method, In → Out and Judging, each file shown as a small chart. Extended the same day, when the owner found the first cut light on detail: a full
**pipeline map** (data and 11 agents in stage colours, files as wires that reroute around a
switched-off agent, a packet on the active wire); a **Now playing** card that narrates each step
and shows its inputs and outputs; **committee roles** (macro agent, risk officer, peer review,
vote, revision) in the dock, dragged onto the map or tapped off; per-agent sheets with a
Computed / Judged / Checked panel, the formula for every agent, portfolio method and ensemble
technique, the model, its calls and cost in the run, and the free-mode stand-in; In → Out with
every file as a chart over all 18 assets; and a judging bento of nine tiles (Borda race, review
network, the full ballot matrix, vote-plus-metric composite with the three-family rule, the 18
judges, the macro agent against its rule, the risk officer, revision before and after, the
figure check) and the CIO's eight options, plus a "What changed" list on the what-if (agents
removed, shortlist gains and losses, techniques made unavailable). Colour is the
system palette (blue, teal, orange, grey for the asset groups; one accent blue), light by
default with a true-black dark theme; type is the system font (SF Pro on Apple devices, Inter
elsewhere). Captions replace paragraphs; the long text the Studio shows stays one tap away.
Checked in headless Chrome over the DevTools protocol: 22 interactions across all six points of
the brief (map nodes and wires; switching a role off and dragging it back; removing and
re-dropping a portfolio agent; dropping a technique; stepping with the lit node and moving
packet; every sheet tab of every agent and a candidate; a review opened from the matrix; the
memo's traced figures; the ballot count; a preset) with no JavaScript error. Proposed beside the Explorer and the Studio
(`docs/visualization_proposal.md`). Snapshot of all three, the Showcase first: https://claude.ai/artifact/RY9NSAQJVrSKJJygeJ5nfv.

### 79. The demo pages show only the agents' runs, by readable names, without cost — settled, 2026-12-07
The owner's ruling: model cost and the `--no-llm` runs are for the owner's own use, not the
presentation. Cost and token fields no longer enter the page data, so they cannot be read from the
published files either. Runs without model calls are hidden unless the server starts with
`--all-runs`. The 49-date backtest, the regime test and the sensitivity test were made without the
agents; they are left out of the pages rather than shown unlabelled, and the Explorer's Backtests tab
became History, the agents' own runs at 2008, 2020 and 2022. Names come from `config/run_names.yaml`,
else the as-of month; folders keep their ids. Export to n8n was removed: untested, and its commands
carried the spend or no-model flags. Those results stay in the report and `results/`.

The same change corrected the what-if. It compared an edited blend, which the page cannot repair,
with the run after the CIO's policy repair, so every edit seemed to lower volatility. It now compares
with the run's blend before the repair (`Engine.baseline`, tested against the recorded figure).

The adviser deck (decision 75) follows the same ruling since 2026-12-07: 13 slides, without the
out-of-sample slide, model cost, or any result made without the agents.

### 80. One demonstration surface: the Showcase. The other three are removed — settled, 2026-12-16
The owner's ruling, with the professor demo in view: present the Showcase and nothing else. Four
surfaces was three too many to keep correct, and the other three carried the same figures through
different code, so a fix in one (Sajal's memo-figure correction, decision 78's grounding panel) had
to be made again in the others or they would disagree in front of an audience.

Removed: `src/saa/viz/` and `saa-dashboard` (the Streamlit dashboard, with the `viz` extra and its
streamlit and plotly dependencies), `saa-explorer` with `web/index.html`, `app.js` and `app.css`,
and `saa-studio` with `web/studio.html`, `studio.js` and `studio.css`. Kept and now the only entry
point: `saa-showcase`, served by the same `explorer/server.py` over the same `explorer/bundle.py`.
`studio-engine.js` is renamed `engine.js` — it was never the Studio's, only first used there, and
it is what reproduces a run's vote and statistics in the page. `tests/test_studio.py` and
`tests/test_viz.py` became `tests/test_showcase.py`, which keeps the engine tests and adds one
pinning the surface count, so a fourth page cannot reappear unnoticed. The Python package is still
called `explorer`: renaming it moves every import for no gain.

The same pass answered thirteen points of owner feedback on the page itself.

**What it is called.** "Agent Studio" was the title of a surface that no longer exists. The page is
now *Agentic Strategic Asset Allocation*, and the footer carries the authors — Sajal Kumar Goyla and
Shambhawi Bhure — and the citation to Ang, Azimbayev & Kim (2026), with a sentence on what is
replicated from the paper and what is ours.

**The covariance score contradicted itself.** The panel showed one column, the out-of-sample
forecast error, captioned "lower is better", and highlighted Ledoit-Wolf — which is fourth of five
on it (0.380 against 0.346 for recent volatility). The display was wrong, not the choice. The five
estimators finish within 0.039 of each other over 26 year-ends, which is not a real difference, so
the agent's instruction is to fall back on stability, and Ledoit-Wolf has the best-conditioned
matrix of the five (7,949 against recent volatility's 90,692, where a badly conditioned matrix is
one the optimisers cannot invert without amplifying its own errors). None of that was on screen.
The panel now shows every figure the agent was given — error with its rank, realised over forecast,
stock-bond error, months, conditioning — and states the tie and the tie-break in words. Conditioning
is not in the covariance contract (only the chosen matrix is saved), so `_estimator_table` reads it
back from the run's own `reports/covariance.md`; without that file the page shows the rest.

**The margins the runs are judged against.** A new *Policy* section draws every rule in
`config/ips.yaml` as the margin it is: a track per measured limit with the permitted region shaded,
the recommendation marked, and all fifteen candidates scattered behind it, plus the headroom in
words. Volatility reads 8.00% with 0.00% of room — the CIO's repair lands exactly on the floor,
which is worth seeing rather than inferring. Real return needs a deflator no run file records, so
the bundle recomputes expected inflation over the CMA horizon (EXPINF3YR, 2.83% here) the way
`check_compliance` does: 4.00% real against the CPI + 3% floor. Drawdown says "not re-tested for
the blend" rather than drawing a figure it does not have. Beside the tracks: the five structural
rules with why there are no weight limits, the benchmark and its rebalancing, and the three
escalation triggers with whether each fired.

**Formulas with their terms.** Every formula on the page — eleven agents, fifteen construction
methods, eight ensembles — now carries what it says in words and a glossary of its symbols. A
formula alone tells a trustee nothing, and this page is read by trustees.

**Two diagrams overflowed.** Map labels are measured with the font the browser will draw and
wrapped to two lines inside the box, so "Market & macro data" no longer runs out of it. The peer
review ring placed its fifteen names radially, which collided near the top and bottom — "Max Sharpe"
sat on "Market cap". Names now go to a label column on the side they face, one row each, spaced at
least a line apart, with a leader back to the dot: collision is impossible by construction. A sweep
of every element on the page in headless Chrome finds no other clipped or overflowing text.

**Stage 2's halves were mixed up.** The Forecast methods panel drew the judged mark, which is the
next stage's decision. It now shows only the candidate methods and the rule-based blend, and says
the judges come next. The 18 judges legend drew its "judged" mark in grey while the strip drew it
in blue; the legend now carries the colours the strip uses.

**Getting back.** A sheet opened from a sheet — Max Sharpe from inside Portfolio agents — had no way
back. Sheets now keep a trail, show "← Portfolio agents", and Escape steps back one level before it
closes.

**Reading on.** Every LLM narrative was cut at a fixed length with an ellipsis and no way to see the
rest. They now open in place.

**The data behind it.** The Market & macro data node gains two tabs listing all 62 FRED series,
grouped as the macro agent scores them, and all 18 asset classes. Both are searchable, and a row
expands to what it measures and a chart of its history (month ends from 1995, in the bundle, so
nothing is fetched on expanding). The 28 series the macro agent does not score say why: they feed
stage 2's forecasts instead.

**The correlation matrix.** The unlabelled 18×18 grid gains a tab with both axes named, the asset
groups colour-keyed, a figure in every cell, and the six most and least correlated pairs listed
underneath.

**Tooltips.** The page carried its detail in native `title` attributes, which appear after about a
second — long enough that nobody discovered them. Tooltips are now the page's own, shown at once and
following the pointer, read from the same `title` and SVG `<title>` the markup already carries, and
mirrored into `aria-label` so screen readers keep them.

## 81. The dashboard is judged by the policy the run was built under, the public lake is tracked, and a run is local until it is published

**2026-12-16.** Three changes that together let someone else run and host this.

**The policy is per-run.** The Policy section read `config/ips.yaml` at render time and shared one
copy across every run. Edit the IPS without re-running and the page would redraw an old result
against new limits — restating its headroom, and recounting how many candidates pass. Since
`check_compliance()` is shared by the CRO and the CIO, an IPS edit genuinely changes which
portfolios pass, so the honest answer to an edited policy is a new run, not a redrawn chart.
`saa-run` now freezes the resolved IPS into `<run>/policy.json`, the bundle prefers it, and the
page states which version the run was judged by. Runs made before this fall back to the live file
and are flagged, using the `ips_version` every output header has always carried. Rejected: showing
today's policy with a footnote — the numbers on the tracks would still be wrong.

**The public half of the data lake is tracked.** ~21 MB of curated parquet — FRED, Ken French,
World Bank, US Treasury, SPF, Shiller, public fund prices — so a clone can run the dashboard and
the pipeline without a FRED key or a long ingest, and plot every series over its full history.
`REFERENCE_START` moves from 1995 to 1980 now that the history reaches that far; `meta.json` grows
260 KB → 350 KB. Not tracked, and this repo is public: `curated/wrds/` (CRSP extracts, which
`config/wrds.yaml` forbids redistributing), and `market/asset_returns_monthly` /
`asset_history_links`, because the splice draws on `crsp:mcti`, `crsp:CEF` and `crsp_fund:*` for
seven legs and so carries a licensed return series. A clone rebuilds both with
`saa-data build-history`: the CRSP links are recorded as unavailable with `months_used = 0`, and
the public fallbacks still give all 18 assets back to 1980. `DataLake.has_dataset` now also checks
the file is on disk, which is what makes that fallback work instead of crashing.
Rejected: committing the whole 177 MB lake (licence violation, and 160 MB of it is re-fetchable).

**A run is local until it is published.** `config/run_names.yaml` entries may now be a mapping
carrying `publish: true`; a bare string is still just a name and never publishes. The local server
shows every run, an export ships only the published ones, and `--all-runs` overrides. So runs can
be made freely on one machine without changing the public page.

## 82. The CIO's eight blends are saved with the run, so the dashboard needs no data lake

**2026-12-16.** Only the chosen blend reached `cio_decision.json`; the Showcase rebuilt the other
seven from whatever lake the viewer had. That made the page depend on the machine: on the owner's
laptop the December run's CIO tile read 0.764 against 0.761 in its own memo, and a hosted build,
which may only hold the public half of the lake (decision 81), would have drawn blends from a
history without the CRSP legs, numbers the run never produced.

The CIO stage now writes `cio/cio_ensembles.json` (contract `cio_ensembles`, schema 5.6.0): every
blend's candidate and asset weights, statistics, composite, whether it was compliant and offered,
and any repair. The bundle reads it first and rebuilds from the lake only for a run without it.
It holds weights and statistics, never a return series, so it may be published.

Runs made before this were backfilled once with `uv run saa-showcase backfill`, each on the lake
version its own header records (17 November for claude3, claude4 and the two past-date runs;
19 October for claude1 and claude2; 3 December public data with the owner's WRDS extracts for
claude5, whose history was built on the other machine). The files say `reconstructed: true` and
the page says so under the blends. December's rebuilt choice now scores 0.761, as its memo does;
claude3's scores 0.788 against 0.799 in its memo, because the scoring code has changed since
October. The escalated run has no decision and so no file: its candidates' violations already say
why nothing was offered.

Rejected: re-running decision 72's figure check for the backfilled runs. Against a rebuilt prompt
it marked 11 of claude3's 114 figures unsupported, every one of them the drift above rather than
a figure the CIO invented. Those runs show no figure check rather than a false one.

## 83. Two catalogs: the shared one lists public data, each machine keeps its own for the rest

**2026-12-16.** Decision 81 committed `data/catalog.json`. Because `/data/` had been ignored, the
first pull silently replaced the owner's catalog with the collaborator's: the WRDS extracts and the
CRSP-spliced history were all still on disk, but no longer listed. The pipeline then failed on the
missing history table, and `saa-data build-history` would have rebuilt it from the public
fallbacks without a word, so the next paid run would have used weaker history.

The lake now reads two catalogs and merges them. `data/catalog.json` is committed and lists only
public datasets. `data/catalog.local.json` is git-ignored and lists everything else this machine
has: the `wrds/` extracts and the spliced history and its links (`LOCAL_ONLY` in `lake.py`).
`write_dataset` routes each dataset to its catalog. A dataset's latest version is now the newest
one whose file is on this machine, so an entry another machine committed without its file cannot
hide the copy that is here. The licensed and derived entries were removed from the committed
catalog.

`uv run saa-data catalog-recover` lists any curated file that neither catalog knows in the local
one. On the owner's machine it found 122 versions, and `saa-data status` again shows the WRDS
extracts and the CRSP-based history.

## 84. The website's market history is built from public data only

**2026-12-16.** Decision 80 put each asset class's monthly history in the page. On a machine with
WRDS that was the lake's spliced table, which draws seven legs from CRSP (`crsp:mcti`, `crsp:CEF`,
`crsp_fund:*`). An export from such a machine, uploaded anywhere, would have published a licensed
return series. Decision 81 forbids that, and the earlier exports only escaped because they predate
the history.

The page now draws the history from a second splice built with `public_only=True`
(`build_history`), which leaves the licensed inputs out even where they exist. That is the history
a clone without WRDS builds, so every machine and the hosted build publish the same thing.
`public_asset_returns` refuses to return anything if a single month still names a licensed source,
and `.github/check_site.py` reads the built site for `crsp:` and `wrds/` before it is deployed.

What changes on screen is small. All 18 classes still reach back to 1980 except international
developed equity, which starts in July 1990 instead of February 1983, and IG corporates, one
month later. The charts say they are public data, and that the run's own statistics also used
licensed history. Those statistics (expected returns, volatilities, correlations, drawdowns) are
research results computed from the licensed data, which the owner's ruling allows to be published.
Rejected: dropping the charts, or showing annual returns instead (still a return series).

## 85. The website: GitHub Pages built from main, and a Runs panel that publishes without a terminal

**2026-12-16.** The owner's requirements were a static site with no sign-in, which the professor
can update after making a run, without code or a sequence of commands.

**Hosting.** `.github/workflows/site.yml` runs on every pull request and every push to `main`. It
installs the project, rebuilds the history from the committed public data, runs the page,
publishing and catalog tests, and exports the site. On a push it then deploys to GitHub Pages.
Nothing licensed is in the build: the blends come from each run (decision 82) and the history from
public sources (decision 84). The export adds a `noindex` tag, so the site is shared by link and
not listed by search engines, and it leaves out runs that did not finish. GitHub Pages is free for
a public repository. Rejected: Cloudflare with Access (a sign-in the owner did not want), and
committing a built site (about 3 MB of history per update, and numbers that would depend on the
machine that built it).

**Choosing runs.** The local Showcase gains a *Runs on the website* panel, shown only when it is
served from the person's own computer. Each run has a switch and a name, saved to
`config/run_names.yaml` as they change. *Publish to the website* checks every switched-on run:
- it finished;
- it was made by the agents;
- its folder holds only JSON and Markdown under 5 MB.

It then sends the runs and the names file as a pull request from a temporary git worktree on
`origin/main`, so the person's own checkout is never switched or changed. It asks GitHub to merge
the pull request once the checks pass. Names already on `main` for runs this computer does not
have are kept.

The server accepts these requests only with a custom header and its own origin, so another
website open in the same browser cannot publish.

`Open Showcase.command` (Mac) and `Open Showcase.bat` (Windows) start it with a double-click.
`docs/publishing.md` is the guide for the professor.

## 86. Publishing: seconds not a minute, steps on screen, and never merged before its checks

**2026-12-17.** The first real use of the Runs panel (decision 85) showed four problems.

**It merged before its checks.** `gh pr merge --auto` on a branch with no required checks merges
at once. The first publish (#50) reached `main` in seconds, its build then failed a test, and the
website stayed on the old version. Publishing now asks auto-merge only when an active rule on
`main` requires the `check` status. Otherwise the request waits for the owner, and the panel says
so.

**A test read the live names file.** The export test asserted that `claude4` in
`config/run_names.yaml` was a bare name, and the panel rewrites that file. Tests now use a names
file of their own.

**It was slow, and silent.**
- *Slow:* a temporary worktree checked out about 45 MB. The commit is now built in a temporary
  index (`read-tree origin/main`, the switched-on run folders added from the working tree, the
  merged names file hashed in, `commit-tree`) and pushed by hash. Nothing is checked out, and the
  person's branch, index and files are untouched.
- *Silent:* the publish now runs in the background, and the panel shows six named steps as they
  pass. The panel opens at once and fills when its list arrives; a toggle redraws the panel and
  the run picker from the reply instead of reloading everything the page knows (about 6 seconds).

**A second publish opened a second request.** The newest publish carries every switched-on run, so
it closes any earlier `publish/...` request still open.

**After publishing, the computer could no longer pull.** Git refuses to pull over a local file
that the pull would change, even an identical one, and after a publish the run folders and the
names file are exactly that. `saa-showcase update`, which the launchers run first, sets such files
aside only when they are byte-for-byte what `main` holds (line endings aside), then
fast-forwards. Anything else, a differing file or local commits, stops the update with a
sentence, and it only acts on the `main` branch.

## 87. WRDS must authenticate, or the caller must say `--no-wrds`

**2026-12-17.** `saa-data ingest` logged a WRDS connection failure and carried on; `saa-run`
never mentioned WRDS at all. A run built on the public fallbacks is a different research object
from one built on CRSP — seven of the eighteen asset histories splice CRSP returns for the years
before their ETFs existed — and that difference was visible only as one line in an ingestion log.

Both entry points now gate on it. Without `--no-wrds` they attempt a real connection and, if it
fails, print the cause, the three steps to authenticate, and exit 2 before any model is called.
With `--no-wrds` the choice is explicit: `saa-data ingest --no-wrds` skips the connector and
splices the history with `public_only=True`, so the lake holds what a clone without credentials
would build. On `saa-run` the flag only skips the check — it cannot strip licensed data already
spliced into the lake, and the notice says so rather than implying a guarantee it cannot give.

The gate loads `.env` itself. `.env` is read by `load_config()`, and the check deliberately runs
before the pipeline builds any config, so without that it reported a missing username on a
machine that had one.

**Rejected:** prompting for the password when the check fails. `wrds-login` is interactive and
asks for a Wharton password behind a Duo approval; a pipeline that can block on a hidden prompt
cannot run unattended, and an agent must never be in a position to read that password. The gate
tells a human what to run and stops.

**Cost of getting this wrong, measured:** the run that prompted this change was stopped after 51
model calls and $2.53, because it had already passed the point where the data question mattered.

**What the gate caught immediately.** Two callers were relying on the silent fallback.

- CI's own step, `saa-data build-history`, is named "Rebuild the history from the public data"
  and runs on a runner with no credentials. It now passes `--no-wrds`, which is the point of the
  flag rather than a way around the check: the published site must never carry CRSP-derived rows.
  Verified against a public-only lake: 9,437 rows against 9,527, all seven CRSP legs reported
  unavailable by name, exit 0.
- `saa-backtest` shells out to `saa.orchestrate` once per date. It gates once in the parent and
  passes `--no-wrds` to every child, so a twenty-date backtest pays one connection check, not
  twenty, and cannot change its answer halfway through. The flag sits on each subcommand
  (`saa-backtest run --no-wrds`), not before it, because that is where a person would type it.

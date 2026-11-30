# Portfolio Construction Skill

Used by: the PC agents (stage 4). Paper reference: Ang, Azimbayev & Kim (2026) §3.4 and
Exhibit 5, which groups the methods into four families.

Deterministic: the optimisers run with no LLM. The agents then argue for what the optimiser
produced; they never choose or revise weights.

```bash
uv run saa-agent pc --run-id <run> --no-llm     # the whole roster, weights and statistics only
uv run saa-agent pc --run-id <run>              # with each agent's rationale
uv run saa-agent pc --run-id <run> --methods equal_weight max_sharpe
```

## The roster: 15 agents

A selection from the paper's 20 (Exhibit 5 plus §3.4), chosen for quality rather than
completeness (decision 33): every family, 4 of the paper's top 5 voted methods, and the methods
behind 3 of its CIO's 5 largest ensemble weights. The paper is the source of truth; the plan's
"10 to start" was a floor.

| Family | Agent | Uses CMAs | Reads scenarios | Reference |
|---|---|---|---|---|
| heuristic | `equal_weight` | no | no | DeMiguel, Garlappi and Uppal (2009) |
| heuristic | `inverse_volatility` | no | no | Kirby and Ostdiek (2012) |
| heuristic | `inverse_variance` | no | no | Kirby and Ostdiek (2012) |
| heuristic | `market_cap_weight` | no | no | Sharpe (1964) |
| heuristic | `volatility_targeting` | no | last 12 months | Moreira and Muir (2017) |
| return-optimized | `max_sharpe` | yes | no | Markowitz (1952) |
| return-optimized | `black_litterman` | yes | no | Black and Litterman (1992) |
| return-optimized | `resampled_efficient_frontier` | yes | no | Michaud (1998) |
| risk-structured | `risk_parity` | no | no | Maillard, Roncalli and Teïletche (2010) |
| risk-structured | `hierarchical_risk_parity` | no | no | López de Prado (2016) |
| risk-structured | `maximum_diversification` | no | no | Choueifaty and Coignard (2008) |
| non-traditional | `cvar_minimization` | no | yes | Rockafellar and Uryasev (2000) |
| non-traditional | `tail_risk_parity` | no | yes | Spinu (2013) |
| PC-researcher | `pc_researcher` | depends on the method it proposes | | §3.4 |
| non-traditional | `adversarial_diversifier` | yes | no | §3.4 |

They run in the paper's order: the 13 registry methods in parallel, then the researcher (it
reads what the registry produced), then the adversarial diversifier, which "executes after the
initial 19 have finished" because it moves away from all of them. "Scenarios" are the monthly
returns of the 18 assets over every month they share (from 1993-06), through `as_of`.

## Tuning toward the IPS band, not forcing into it (decision 49)

No candidate is forced into the IPS. The IPS binds on the CIO's recommendation (§3.6), as in
the paper; the CRO reports each candidate's breaches, the six-dimension score and the vote
weigh them, and the CIO's ensembles are built to comply.

What the skill does instead follows the professor's suggestion: where a method has a **genuine
parameter** — one the literature itself varies — and its portfolio falls outside the 8-12%
volatility band, the parameter is turned toward the band, to the band edge or as far as the
parameter goes. Bisection on portfolio volatility finds the value.

| Method | Parameter | What it moves |
|---|---|---|
| maximum Sharpe | risk aversion γ in max w'(μ − rf) − (γ/2)w'Σw | along the long-only efficient frontier; the default is the tangency point |
| Black-Litterman | the same γ, on the posterior returns | the equilibrium's own δ = 2.5 is unchanged |
| resampled frontier | the same γ, in every draw before averaging | Michaud's own way of picking a point on the resampled frontier |
| CVaR minimisation | a minimum expected return (historical scenario mean) | along the mean-CVaR frontier — Rockafellar and Uryasev's own formulation; still reads no CMA |
| volatility targeting | its target volatility (the band midpoint) | already inside the band |

Every other method's only "parameter" is its definition — inverse volatility's exponent,
risk parity's equal budgets, HRP's recursion — and turning it makes the method something else:
on the 2026-10-01 inputs, the σ^-k family that holds inverse volatility (k = 1) and inverse
variance (k = 2) reaches 8% only at k = 0.106, 0.43% tracking error from equal weight. Those
methods are proposed as they are, outside the band, and the agent is told to argue what the
portfolio contributes to a compliant ensemble anyway.

A tuned proposal carries `tuning` — the parameter, its value, the volatility at the default,
and whether the band was reached — and its agent is told to say so. On the 2026-10-01 inputs:
maximum Sharpe γ = 4.80, Black-Litterman 4.16, resampled frontier 5.47, CVaR a 8.2% return
target, each from 0.6-2.7% to 8.00%. Maximum Sharpe lands on exactly the portfolio decision 37's
constrained solve found (the volatility constraint's multiplier is the risk aversion), while
Black-Litterman (7.1 effective assets, from 4.2) and the resampled frontier (13.1, from 5.0;
Sharpe 0.43 from 0.40) are now points on their own frontiers instead of projections.

§3.4's Sharpe floor for the adversarial diversifier and maximum entropy is again the paper's:
75% of the unconstrained maximum Sharpe.

### PC-researcher

§3.4: it "proposes a novel method not spanned by the current registry". A proposal the
pipeline cannot run cannot be peer-reviewed, so the choice is constrained — by the judgment
schema, not the prompt — to `RESEARCH_LIBRARY`, methods implemented in advance and absent from
the registry: `maximum_entropy` (Bera and Park 2008, the paper's own March 2026 proposal, under
a Sharpe floor of 75% of the maximum) and `global_minimum_variance` (Clarke, de Silva and
Thorley 2006). Maximum diversification started here and moved into the registry: it ranked first
in the paper's vote, so it should run every time, not only when the researcher picks it. The judgment is which gap the registry has this run, read from what the registry's
portfolios actually look like. It writes `pc/pc_research.json` and files its portfolio as
`pc/pc_researcher/pc_proposal.json`. Without a model it proposes maximum entropy.

### Adversarial diversifier

§3.4: maximises tracking variance to the centroid of every other proposal (the researcher's
included) subject to a Sharpe-ratio floor of 75% of the maximum-Sharpe portfolio. "It is not
intended as a standalone recommendation", and its prompt says so. Maximising a convex function
over the simplex puts the optimum at or near a vertex and SLSQP finds local optima, so it starts
from every single-asset portfolio as well as maximum Sharpe and keeps the feasible start that
moves furthest. Its proposal notes record the tracking error to the centroid.

§3.4 explains why both families exist: heuristic methods "avoid optimization-driven estimation
error and dominate when expected returns are poorly measured", while return-optimized methods
"explicitly use return forecasts from the asset class agents". The split is the point — the
peer review in §3.5 is an argument between them, and §4.3 found the agents preferred
covariance-driven methods in a late-cycle regime.

## Constraints

Every method returns **long-only, fully invested** weights, because the ratified IPS permits no
shorting and no leverage. The IPS sets **no per-asset or per-group caps**, so a method may
concentrate; that is deliberate (`docs/ips.md`) and the volatility, drawdown and tracking-error
limits are what binds.

## Implementation notes

- **`max_sharpe`** is not convex in the weights, so SLSQP runs from two starts — equal weight
  and inverse volatility — and the better solution wins. A single start can stop at a local
  optimum when the covariance matrix is close to singular.
- **`black_litterman`** reverse-optimises the market portfolio into equilibrium returns
  (π = δΣw, with ETF market values as the proxy for asset-class size), then blends them with
  the judged CMAs as absolute views. P is the identity, so the posterior is closed-form. Ω
  follows Idzorek (2005): ω_i = α_i τσ_i², α_i = (1 − c_i)/c_i, with c_i the CMA judge's
  confidence in asset i (low 25%, medium 50%, medium-high 65%, high 80%; decision 73). At 50%
  it is He and Litterman's (1999) diag(τΣ), the default when no confidence is given; either way
  a view on a volatile asset is held less tightly than one on a stable asset. The posterior then goes through the
  same long-only mean-variance step as `max_sharpe`. Without views it collapses to the market
  portfolio, which is why it belongs in the return-optimized family.
- **`inverse_volatility`** uses only the diagonal of the covariance matrix, so correlation
  estimation error does not reach it. `inverse_variance` tilts harder toward low-volatility
  assets, and is the minimum-variance solution when correlations are assumed equal.
- **`risk_parity`** solves Spinu's (2013) convex problem, min ½y'Σy − (1/n)Σ log y, whose
  first-order condition is exactly equal risk contributions; the non-convex least-squares form
  stalls when risks differ by orders of magnitude, as cash and equities do here.
- **`hierarchical_risk_parity`** orders the assets by a single-linkage dendrogram on the
  correlation distance √((1−ρ)/2), then bisects recursively, splitting each budget in inverse
  proportion to the two halves' inverse-variance variances. No matrix is inverted. On a
  diagonal covariance it reproduces inverse variance exactly (tested).
- **`market_cap_weight`** holds the 18 ETFs in proportion to their market values — the same
  proxy Black–Litterman reverse-optimises, so ETF sizes rather than asset-class sizes.
- **`volatility_targeting`** holds equal weight in every asset but cash, scaled so its realised
  volatility over the last 12 months equals the IPS band's midpoint (10%), the rest in cash.
  No leverage, so a calm market caps exposure at 100%. It is the one method aimed at the band.
- **`resampled_efficient_frontier`** averages the long-only maximum-Sharpe portfolio over 200
  draws of 10 years of returns from N(μ, Σ) (Michaud 1998), with a fixed seed. Weights that rest
  on a small, noisy difference between two CMAs flip between draws and average out: on the
  2026-10-01 inputs it holds 6.1 effective assets against maximum Sharpe's 1.6.
- **`cvar_minimization`** is Rockafellar and Uryasev's linear programme for the 95% monthly
  expected shortfall, solved with HiGHS over the scenarios — fat tails and asymmetry count.
- **`tail_risk_parity`** is equal risk contribution on the downside semicovariance (shortfalls
  below each asset's mean; Estrada 2008), using the same convex solver. An expected-shortfall
  budget was rejected: a hedge with a negative tail contribution (Treasuries in an equity
  sell-off) cannot be given an equal positive share, so no long-only solution need exist.

## Units

The module works in **decimals**: `covariance.json` stores the matrix in decimal-squared
(0.04 is a 20% volatility), which is the form the standard formulas assume, so
π = δΣw needs no scaling factor. `analysis.py` converts once at the boundary — expected returns
and the risk-free rate in from percent, every statistic out to percent — so everything the
pipeline writes stays percent, per the project convention.

## Statistics

Per portfolio: expected return, volatility, Sharpe ratio, Meucci (2009) effective number of
assets, ex-ante tracking error against the IPS benchmark, and the Herfindahl concentration.
Compliance comes from `saa.ips.check_compliance` — the same function the CRO and CIO call, so a
proposal and its later risk report cannot disagree about what the policy says.

## What a free run shows (as of 2026-10-01)

A `--no-llm` run on the real lake, with each asset's auto-blend standing in for its judged CMA
(the judge was not run, to save spend): only equal weight passes the IPS. Every risk-based
method concentrates in cash, the 0.6%-volatility asset — risk parity 62%, hierarchical risk
parity 92%, CVaR minimisation 97%, tail-risk parity 53% — at 0.6-2.5% volatility, far below the
8% floor. Maximum entropy misses it narrowly (7.5%); the adversarial diversifier overshoots the
12% cap (13.2%). That does not remove them from the pipeline: candidates are not disqualified by the IPS, only
the CIO's final portfolio is (decision 32). On these portfolios a meta-optimised ensemble
constrained to the IPS reaches 8.0% volatility, Sharpe 0.47 and 2.9% tracking error.

## Risk-only methods build without cash-like assets (decision 61)

Six methods take their weights from risk alone and have no parameter to tune: inverse
volatility, inverse variance, risk parity, hierarchical risk parity, maximum diversification and
tail-risk parity (and the researcher's global minimum variance). With no weight limits, each was
a cash fund on the claude2 inputs: 63-98% in cash and short Treasuries, at 0.7-3.1%
volatility. They now build over the universe minus the assets `config/universe.yaml` marks
`cash_like` (cash, and short Treasuries), report their weights over all 18 with zeros there, and
are measured on the full matrix. Removing cash alone was tested and fails: the weight moves to
short Treasuries (41-81%). Removing both, on claude2:

| method | volatility | expected return | Sharpe | effective N | equity / bonds / real |
|---|---|---|---|---|---|
| hierarchical risk parity | 6.78% | 6.04% | 0.33 | 9.2 | 11 / 78 / 11 |
| inverse variance | 6.94% | 6.19% | 0.34 | 9.4 | 17 / 76 / 7 |
| maximum diversification | 7.87% | 6.65% | 0.36 | 5.6 | 21 / 46 / 33 |
| risk parity | 7.56% | 6.54% | 0.36 | 12.6 | 23 / 61 / 16 |
| inverse volatility | 8.03% | 6.66% | 0.35 | 13.7 | 27 / 61 / 12 |
| tail-risk parity | 7.67% | 6.54% | 0.35 | 13.0 | 24 / 62 / 14 |

No new asset takes cash's place. They still sit just under the 8% floor -- risk parity funds
reach their target with leverage, which the IPS rules out -- so the CIO's repair (decision 62)
remains, smaller. Methods with a parameter (maximum Sharpe, Black-Litterman, the resampled
frontier, CVaR) keep the whole universe and reach the band by tuning it (decision 49).

## Outputs

`pc/<agent_id>/pc_proposal.json` per agent, `pc/pc_research.json` from the researcher, and
`reports/pc_proposals.md` for the run.

## Revision of the shortlist

After the vote, the five shortlisted agents revise (§3.5) through `revision.py`. A revision is
expressed as levers on the method's own portfolio, each the remedy for a common review
critique: exclude assets, cap any single weight, or shrink up to half-way toward equal weight.
The levers are applied, then the result is held to the IPS's ex-ante limits with the levers
kept as constraints, so the re-solve cannot undo them. The revised proposal is filed beside the
original as `pc/<agent>/pc_proposal-revised.json`, with `revision_of` set. On the 2026-10-01
free run, a 25% cap on maximum Sharpe moved 9% of the portfolio and raised its effective assets
from 4.5 to 5.7 at a Sharpe of 0.51 against 0.52; every lever combination tried stayed inside
the IPS.

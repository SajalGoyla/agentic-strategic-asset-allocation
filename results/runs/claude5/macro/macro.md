# Macro View

**Regime:** late_cycle with stagflationary risk: flat growth, above-trend inflation, restrictive real rates  
**Confidence:** medium (0.50)  
**Recession probability:** 20–30%  
**As of:** 2026-12-03 (data through 2026-10-31)  
**IPS:** v0.2 (ratified)

## Dimension scores

| dimension | score | indicators | point-in-time | rationale |
|---|---|---|---|---|
| growth | +0.073 | 11 | 0/11 | Near-zero composite reflects flat growth rather than a hidden split. Payrolls are at their historical norm, unemployment and claims are stable, and the Sahm reading is benign. Retail sales and industrial production are modestly firm. Against that, the only GDP print is July (stale) and slightly soft, and consumer sentiment is weak. |
| inflation | -0.334 | 9 | 0/9 | Inflation is clearly above its history and broad-based: core and headline PCE carry the most negative scores, and core CPI is less negative. Short-horizon expectations (Michigan 1-year, Cleveland Fed 10-year model) are elevated. The 5y5y forward is neutral, so long-run anchoring is intact so far. |
| monetary_policy | -0.287 | 7 | 0/7 | Policy is restrictive in level but easing at the margin. The fed funds target change scores slightly positive, but real 10-year yields and the funds rate level are high versus history, curve spreads are flat, and rising 2-year yields show the market pushing back against further easing. |
| financial_conditions | +0.073 | 7 | 0/7 | The near-zero composite hides a split. The broad indices (NFCI, St. Louis stress) and the Baa-Treasury spread read loose, while ICE high-yield and investment-grade OAS read wide versus history. That cash-credit divergence is the near-term warning, and I weight it above the benign activity data. |

## Narrative

We agree with the rule-based prior and classify the US economy as late-cycle with stagflationary risk, at medium confidence (0.50). The governing IPS is ratified, so this view conditions downstream allocation under approved policy.

Growth is positive but only just. The composite sits close to zero because almost every indicator is near its historical norm: payrolls flat, unemployment and claims stable, Sahm benign, retail sales and industrial production modestly firm. This is a slow-growth reading, not a labour market masking weakness elsewhere. The six-month change in the growth score is slightly positive, which argues against an imminent contraction call. One caveat on that input: the momentum figure was labelled as covering 382 months, which looks like a reporting artefact, so we treat it only as directional.

Inflation is the binding constraint. Measured price growth is above its history across CPI and PCE, headline and core, and short-horizon expectations are elevated. Long-run expectations (5y5y) remain anchored, which is what keeps this late-cycle rather than an outright stagflation call.

Policy is restrictive in level even as the target rate has edged lower. Real yields are high and the curve is flat. Rising 2-year yields suggest markets doubt further easing while inflation runs hot. That is the 'inflation or policy squeeze alongside positive growth' shape the late-cycle rule is built to capture.

Financial conditions are where we lean hardest. The headline indices look loose, but high-yield and investment-grade option-adjusted spreads are wide relative to history. Because conditions lead activity, we weight this credit-market signal over the benign growth data for the near-term risk read.

Confidence is held at medium for three reasons. Scores sit near the thresholds: the regime flipped from expansion back to late-cycle only two months ago, after three expansion months. The newest scoreable month is October, 33 days before the as-of date. GDP is a July print and JOLTS a September print. We put recession probability at 20-30% over the next twelve months. That is slightly below the 25-35% baseline in §4.1, given stable labour data and non-negative growth momentum, but it would move up quickly if spread widening spreads into the broad conditions indices or claims begin to rise.

## Key risks

- High-yield and IG spread widening spreading into the broad conditions indices (NFCI, STLFSI) — financial conditions lead activity
- Inflation re-acceleration or de-anchoring: watch whether the 5y5y forward follows short-run expectations higher, which would stall or reverse easing
- Labour market rolling over: payroll momentum is already at zero; a rise in claims or unemployment would trip the Sahm indicator from a low base
- Data staleness: the newest scoreable month is October (33 days before as-of), GDP is from July and JOLTS from September; November releases could move the call
- Threshold proximity: the label flipped expansion→late_cycle in September after three months, so small revisions to October data could flip it again
- Rising front-end yields tightening conditions further if the market prices a policy pause or reversal

## Provenance

- Scored history: 1995-01-31 to 2026-10-31 (382 months)
- Point-in-time scoring: no (latest vintage)
- Datasets: macro/fred_observations
- Model: claude-opus-5-5 (effort high), $0.0852

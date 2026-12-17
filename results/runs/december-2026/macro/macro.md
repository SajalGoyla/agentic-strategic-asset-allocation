# Macro View

**Regime:** late_cycle late-cycle with restrictive policy and stagflationary risk; credit spreads diverging from headline stress indices  
**Confidence:** medium (0.40)  
**Recession probability:** 25–35%  
**As of:** 2026-12-31 (data through 2026-11-30)  
**IPS:** v0.2 (ratified)

## Dimension scores

| dimension | score | indicators | point-in-time | rationale |
|---|---|---|---|---|
| growth | +0.071 | 11 | 0/11 | Barely positive and split: retail sales, industrial production and the unemployment change are firm, while payrolls, the July-dated GDP print, October GDPNow and consumer sentiment are soft. Momentum is only marginally positive, so this reads as moderate, fragile growth rather than a re-acceleration. |
| inflation | -0.174 | 9 | 0/9 | Modestly negative, meaning inflation is somewhat elevated, not contained. Core and headline PCE (October) and short-horizon household and Cleveland Fed expectations are the weakest readings. Long-run 5y5y expectations remain anchored, so this is sticky rather than de-anchoring inflation. |
| monetary_policy | -0.319 | 7 | 0/7 | The clearest restrictive signal in the table: high 10-year real yields, an elevated effective funds rate and a flat-to-inverted curve. A rising 2-year yield says markets are pricing a tighter path, even though the target range itself has not moved against risk. |
| financial_conditions | -0.021 | 7 | 0/7 | A near-zero composite hides a split. NFCI, STLFSI and the Baa spread look benign, but high-yield and investment-grade OAS are wide against their history. Because conditions lead activity, I weight the cash credit spreads for the near-term risk read. |

## Narrative

I classify the regime as late-cycle, departing from the rule-based prior of expansion (deterministic confidence 0.45). The expansion rule fired because the growth composite is positive (+0.071) with slightly positive momentum (+0.043). Neither the policy nor the inflation score breached the threshold for the late-cycle rule's 'positive growth alongside an inflation or policy squeeze' condition.

I depart from that rule for four reasons:
- Growth sits barely above zero, which is exactly where fixed thresholds are least reliable.
- Monetary policy is clearly restrictive (-0.319), driven by high real yields and a flat curve, and a rising 2-year yield points to tighter pricing ahead.
- Inflation is mildly elevated rather than contained.
- The label has held expansion for only 1 of the last 13 months and was late-cycle for 10 of them. The November flip looks like threshold noise rather than a change in the cycle's shape.

One label anomaly: the prompt describes momentum as measured 'over the last 383 scored months'. I read the +0.043 simply as a small positive change and give it little weight.

The growth composite is a split, not steady moderate growth. Consumer spending and industrial output are holding up, while payrolls, the latest GDP and nowcast readings, and sentiment are soft. Financial conditions show a similar split. Headline stress indices are calm, but high-yield and IG spreads are wide relative to history. Since conditions lead activity, I lean on the credit spreads for the near-term risk read, and they argue against a clean expansion call. Long-run inflation expectations remain anchored, so the stagflationary qualifier describes a risk, not the base case.

I put the recession probability at 25-35%. That is in line with the §4.1 baseline: real-time Sahm and claims remain benign, but restrictive real rates and wide cash credit spreads keep the tail meaningful. Confidence is medium (0.40), lower than the prior's 0.45 because I am overriding it, the growth score is near the classification boundary, and the dimensions disagree.

On data coverage, data_end is 2026-11-30, a normal 31-day ragged edge. However, GDP reflects the July-dated quarter, and CFNAI, GDPNow, JOLTS, PCE and the Michigan series run only through October. None of the indicators carry true point-in-time vintages. This is a live run, so latest vintages are appropriate, but recent prints remain subject to revision.

Governing policy is config/ips.yaml, which has ratified status. Downstream agents should treat this as a soft late-cycle signal and favour ensemble methods that are robust to a regime that is still oscillating.

## Key risks

- Further widening in high-yield and IG credit spreads feeding through to the broader stress indices (NFCI/STLFSI) and then to activity
- Persistently high real yields and a rising 2-year yield signalling policy staying tighter for longer against only marginally positive growth
- Labour market rolling over: payroll growth is already scoring negative, and a turn in claims or the unemployment rate would push growth below zero
- Sticky core PCE and elevated short-horizon inflation expectations limiting the Fed's room to ease, the stagflationary corner
- Data gaps and revisions: Q4 GDP is not yet visible, and October-dated CFNAI, GDPNow, JOLTS and PCE could revise the growth read materially
- Regime instability: the label has flipped between expansion and late-cycle four times in 13 months, so downstream methods should not over-condition on either

## Provenance

- Scored history: 1995-01-31 to 2026-11-30 (383 months)
- Point-in-time scoring: no (latest vintage)
- Datasets: macro/fred_observations
- Model: claude-opus-5-5 (effort high), $0.0964

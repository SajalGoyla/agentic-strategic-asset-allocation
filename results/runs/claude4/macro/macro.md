# Macro View

**Regime:** expansion marginal expansion at the late-cycle boundary, with sticky above-trend inflation  
**Confidence:** low (0.35)  
**Recession probability:** 20–30%  
**As of:** 2026-10-01 (data through 2026-08-31)  
**IPS:** v0.2 (ratified)

## Dimension scores

| dimension | score | indicators | point-in-time | rationale |
|---|---|---|---|---|
| growth | +0.053 | 11 | 0/11 | Barely positive and narrow: retail sales, industrial production, claims and GDPNow are mildly supportive, but payrolls are flat, real GDP is negative and four months old, JOLTS is soft and sentiment is weak. This is a stall-speed reading, not steady growth. |
| inflation | -0.270 | 9 | 0/9 | Negative across all nine series, so inflation is running above its own history rather than contained. Core and headline PCE, breakevens and household expectations all point the same way, so this is broad-based and not a single-print effect. |
| monetary_policy | -0.217 | 7 | 0/7 | Split by direction and level. The target-rate change is supportive (the Fed has been easing), but the policy rate, the 10-year real yield and the 2-year yield change all read restrictive, and the curve is flatter than its history. The market is resisting the easing. |
| financial_conditions | +0.353 | 7 | 0/7 | The most supportive dimension. HY and IG spreads, Baa spreads, VIX, stress indices and the dollar all read loose. Because conditions lead activity, I weight this for the near-term risk read, which is why I do not override to late-cycle. |

## Narrative

We keep the rule-based classification of expansion, but only just, and at low confidence (0.35). The growth composite is barely above zero, and the indicator table shows it is not steady moderate growth. Retail sales, industrial production, claims and GDPNow are mildly positive, while payrolls are flat, real GDP is negative and sentiment is weak. The label has held for only three of the last thirteen months, after ten months of late-cycle, and alternated between the two this spring. Read it as an expansion sitting on the late-cycle boundary, not a settled upswing. We considered overriding to late-cycle under the 'positive growth alongside an inflation or policy squeeze' rule. We did not, because neither the inflation nor the policy score breached the threshold, growth momentum is positive, and financial conditions, which lead activity, are clearly loose. Treat the late-cycle qualifier as material.

Inflation is the main reason for caution. The composite is negative across every series, which in this framework means inflation is elevated, not contained. Core PCE, headline CPI and PCE, market breakevens and household and Cleveland Fed expectations all agree. Policy is split. The Fed has been cutting, as the change in the target rate shows, but the funds rate, 10-year real yields and the 2-year yield change all still read restrictive. The 2-year move suggests the market is pricing out further easing against sticky inflation. That combination of near-zero growth, above-trend inflation and restrictive real rates is the stagflationary-tilt shape, which is why the qualifier carries it. Financial conditions are the offset: credit spreads, volatility and stress indices are all supportive. For near-term risk we lean on conditions over the weak activity data, which keeps us out of a downturn call.

We put the 12-month recession probability at 20-30%. The real-time Sahm indicator and claims are benign and credit is not signalling stress, but flat payrolls and stall-speed growth keep the risk above a calm baseline. On coverage, the newest scoreable month is 2026-08-31, 31 days before the 2026-10-01 as-of date, which is a normal release lag. Some inputs are older: real GDP is as of April, and GDPNow and JOLTS as of July. None of the series are point-in-time vintages, so revisions, especially payroll benchmark and GDP revisions, could move a growth score this close to zero. The momentum figure is reported over an unusual window ('380 scored months'), so we give it limited weight. Downstream agents should apply expansion-regime conditioning with wide error bands and be ready for a reversion to late-cycle. This view is governed by config/ips.yaml, whose header status is ratified.

## Key risks

- Labour-market stall: payroll growth has flattened. A turn negative, or Sahm-rule drift, would invalidate the expansion call quickly.
- Sticky or re-accelerating inflation: the breadth of the negative inflation scores and the firm expectations measures limit how far the Fed can keep easing.
- Rates repricing: rising 2-year yields and high real yields against a cutting Fed could tighten conditions even without Fed action.
- Complacent credit: tight HY and IG spreads and low VIX leave little cushion if growth data disappoint, so a sharp spread widening would be the earliest warning.
- Stale and revisable data: the real GDP reading dates from April, and GDPNow and JOLTS from July. No series in this table is point-in-time, so payroll and GDP revisions could move a growth composite that sits this close to zero.
- Regime instability: the label has flipped three times in the last six months, so a single weak print could put it back to late-cycle.

## Provenance

- Scored history: 1995-01-31 to 2026-08-31 (380 months)
- Point-in-time scoring: no (latest vintage)
- Datasets: macro/fred_observations
- Model: claude-opus-5-5 (effort high), $0.0912

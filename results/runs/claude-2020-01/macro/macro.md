# Macro View

**Regime:** expansion mature expansion extended by 2019 policy easing; goods-sector soft patch and flat curve keep late-cycle risk live  
**Confidence:** medium (0.50)  
**Recession probability:** 20–30%  
**As of:** 2020-01-31 (data through 2020-01-31)  
**IPS:** v0.2 (ratified)

## Dimension scores

| dimension | score | indicators | point-in-time | rationale |
|---|---|---|---|---|
| growth | +0.248 | 11 | 0/11 | The modestly positive composite hides a split. Labour and consumer series are firm: payrolls, falling unemployment, low claims and retail sales. Production-side series are soft: industrial production, CFNAI, GDP year-over-year and JOLTS openings. This reads as a manufacturing soft patch inside a consumer-led expansion, not uniform strength. |
| inflation | +0.519 | 9 | 0/9 | Strongly positive means contained. Market-based expectations (5y5y, 10y breakevens) and survey measures are low relative to history. Headline and core PCE are benign. Core CPI is the one gauge running slightly firm, so there is no stagflationary squeeze. |
| monetary_policy | +0.106 | 7 | 0/7 | Direction dominates level: the 2019 rate cuts drive the strongly positive target-range score, and real yields are low. Flat or recently inverted 10y-3m and 10y-2y spreads drag the composite back to only mildly easy. That is the classic late-cycle marker, not a recession call on its own. |
| financial_conditions | +0.238 | 5 | 0/5 | Loose across the board: NFCI, Baa credit spreads, VIX and the St. Louis stress index all sit on the supportive side, and the dollar is neutral. Because conditions lead activity, this supports the near-term growth read. |

## Narrative

We accept the rule-based prior and classify the US economy as of 31 January 2020 as expansion, carried with a qualifier: this is a mature expansion that was extended by the Fed's 2019 easing, not a fresh upswing. The four dimensions all point in the risk-supportive direction. Inflation is contained, financial conditions are loose, policy has turned easier and growth is positive. That is why the rules land on expansion rather than late-cycle.

The composite growth reading hides a genuine split. The consumer and labour side is healthy: payroll growth is steady, unemployment edged lower, initial claims are low and retail sales are firm. The production side is soft. Industrial production is contracting year-over-year, CFNAI is slightly below trend, real GDP growth sits below its historical norm and job openings are falling. This is the goods-sector soft patch of 2019. The question for downstream agents is whether services and consumption keep carrying it or whether manufacturing weakness migrates into hiring. Financial conditions lead activity, and they are loose, so for the near-term read we lean toward the consumer-led side holding. GDPNow and the improving growth momentum point the same way.

Policy is the reason this is not a cleaner call. The strongly supportive target-range score reflects three cuts in 2019. A falling policy rate is a different regime from a rising one, and it has re-anchored risk appetite. Against that, the 10y-3m and 10y-2y spreads are still flat after inverting last year. We treat that as a late-cycle marker rather than a recession signal, but it keeps the qualifier alive. Inflation is not a constraint: the strongly positive score means low inflation. Breakevens and 5y5y expectations are subdued and only core CPI runs slightly firm, so we see no stagflationary tilt. We put the 12-month recession probability at 20-30%, below the 25-35% baseline the paper cites for March 2026, reflecting looser conditions and easier policy offset by the curve.

Confidence is medium (0.50), a touch above the deterministic 0.47. The dimensions agree in sign, which supports a higher score. Pulling it down: the label has oscillated between expansion and late-cycle all through 2019, which tells us growth sits near the classification threshold. No indicator is point-in-time; all are latest-vintage or release-lag estimates. Coverage of January is thin, since GDP runs only through Q3 2019 and most monthly releases through December. Downstream agents should condition on expansion but size positions as if a slide back to late-cycle is a plausible near-term outcome. The governing IPS (config/ips.yaml) has status ratified, so no faculty sign-off is outstanding.

## Key risks

- Goods-sector weakness (industrial production, CFNAI, falling job openings) spilling into payrolls and consumer spending; watch claims and the Sahm indicator for the first labour-market crack
- Yield curve re-flattening or re-inverting after the 2019 inversion, which historically precedes downturns with long and variable lags
- Abrupt tightening in financial conditions from an exogenous or event shock (trade, geopolitical or other) hitting from a starting point of tight spreads and low volatility
- Data staleness: GDP in the table only runs through Q3 2019, JOLTS through November and most monthly releases through December, so January activity is largely unobserved apart from claims and GDPNow
- No point-in-time vintages: every indicator here is a latest-vintage or release-lag estimate, so the historical call may rest on revised data
- Regime instability: the rule-based label has flipped between expansion and late-cycle seven times in thirteen months, signalling a classifier sitting on a threshold

## Provenance

- Scored history: 1995-01-31 to 2020-01-31 (301 months)
- Point-in-time scoring: no (latest vintage)
- Datasets: macro/fred_observations
- Model: claude-opus-5-5 (effort high), $0.0867

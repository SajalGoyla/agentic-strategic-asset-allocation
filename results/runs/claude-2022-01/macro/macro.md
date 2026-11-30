# Macro View

**Regime:** late_cycle late-cycle with an inflation squeeze and imminent policy tightening  
**Confidence:** medium (0.50)  
**Recession probability:** 15–25%  
**As of:** 2022-01-31 (data through 2022-01-31)  
**IPS:** v0.2 (ratified)

## Dimension scores

| dimension | score | indicators | point-in-time | rationale |
|---|---|---|---|---|
| growth | -0.009 | 11 | 0/11 | The near-zero composite hides a split. Labour and spending are strong: unemployment is falling fast, job openings are high and retail sales are robust. Against that, real GDP year-over-year (as of Q3), the GDPNow nowcast and consumer sentiment are fading, and momentum is clearly negative. This is decelerating but positive growth, not contraction. |
| inflation | -0.193 | 9 | 0/9 | The mildly negative composite understates the problem. Realised core and headline CPI and PCE are pinned at the extreme high end of their history, and short-horizon breakevens and Michigan expectations agree. Only long-run expectations (5y5y, Cleveland Fed 10y) remain anchored and pull the average toward neutral. |
| monetary_policy | +0.019 | 7 | 0/7 | The level is still very easy: funds rate at the floor, deeply negative real yields and a growing balance sheet. The direction has turned decisively toward tightening, with the 2-year yield repricing sharply and the 10s2s curve flattening. Per guidance, direction outweighs the level, so the neutral composite understates the coming squeeze. |
| financial_conditions | +0.074 | 5 | 0/5 | Conditions remain modestly loose, with tight credit spreads and benign NFCI and STLFSI. The marginal signals are tightening: VIX is elevated after the January equity sell-off and the dollar is firmer. Because conditions lead activity, this is the first place to watch for the cycle turning. |

## Narrative

We concur with the rule-based prior and classify the US economy at end-January 2022 as late-cycle. We add a qualifier, an inflation squeeze with policy tightening imminent, because the four-way label alone would lose what defines this moment. The label has held for 10 of the last 13 months. We do not override any rule, but we read the composites as understating how far the cycle has advanced on the inflation and policy dimensions.

Growth is the dimension where the average misleads most. A composite near zero here is not steady moderate growth. It is a strong labour market and resilient spending (falling unemployment, very high job openings, retail sales well above trend) set against fading output momentum. Real GDP growth is decelerating off its reopening peak, the GDPNow nowcast for Q1 is weak and consumer sentiment is sliding. Growth momentum is clearly negative. That is the shape of positive but decelerating growth, which is late-cycle, not contraction. The labour data make a recession call premature. Note the timing caveat: although the scoreable month equals the as-of date, most monthly growth inputs are dated December, GDP reflects Q3 and JOLTS November. The January Omicron disruption is therefore only partly visible, through GDPNow and claims.

Inflation is the binding constraint. Realised core and headline measures sit at the extreme high end of their history. The composite is only mildly negative because anchored long-run expectations dilute it, and that anchoring is what the Fed is now acting to protect. Policy is easy in level but tightening in direction. The funds rate has not moved yet, but the 2-year yield has repriced sharply and the curve is flattening. We weight the direction over the level, which makes policy more restrictive in trajectory than its neutral composite suggests. Financial conditions are still modestly loose on credit spreads and stress indices, but volatility has risen and the dollar is firming. Since conditions lead activity, we lean on them for the near-term risk read and see that read deteriorating at the margin.

Confidence is medium (0.50), slightly above the deterministic 0.44. The growth composite sits near the contraction threshold, which argues for caution. However, the qualitative fit to a late-cycle, inflation-driven tightening episode is strong, and the indicator detail is internally coherent. We put the 12-month recession probability at 15-25%. A tight labour market and loose credit argue against near-term recession. An aggressive tightening cycle starting from very high inflation raises the medium-term risk materially, and a curve inversion would move us toward the upper end or beyond. Downstream agents should note that no series in this table carries a genuine point-in-time vintage, so on this historical as-of date the call rests on revised data and release-lag estimates. The governing IPS (config/ips.yaml) is recorded with status ratified for this run.

## Key risks

- Inflation broadening and persisting (wages, shelter) while long-run expectations start to de-anchor, the series currently holding the inflation composite up
- A faster, front-loaded Fed hiking path plus balance-sheet runoff, as already signalled by the 2-year yield repricing
- Curve flattening progressing to inversion in 10s2s and eventually 10y-3m, a late-cycle marker that would raise recession odds
- Financial conditions tightening further from elevated equity volatility, a stronger dollar or widening credit spreads, leading activity lower
- Q1 2022 activity soft patch (Omicron, weak GDPNow) that the December-dated growth releases do not yet capture
- Real-income squeeze visible in falling consumer sentiment eventually hitting the currently strong retail sales
- Data quality: no indicator in this table is a true point-in-time vintage, so a historical replay of this call rests on revised data

## Provenance

- Scored history: 1995-01-31 to 2022-01-31 (325 months)
- Point-in-time scoring: no (latest vintage)
- Datasets: macro/fred_observations
- Model: claude-opus-5-5 (effort high), $0.1025

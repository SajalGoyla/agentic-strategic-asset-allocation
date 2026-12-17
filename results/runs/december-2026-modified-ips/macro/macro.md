# Macro View

**Regime:** late_cycle late-cycle with restrictive real rates, above-trend inflation and widening high-yield spreads  
**Confidence:** low (0.40)  
**Recession probability:** 25–40%  
**As of:** 2026-12-31 (data through 2026-11-30)  
**IPS:** v0.3 (ratified)

## Dimension scores

| dimension | score | indicators | point-in-time | rationale |
|---|---|---|---|---|
| growth | +0.071 | 11 | 0/11 | The composite sits just above zero but hides a split. Payrolls, real GDP and GDPNow are all slightly negative, with GDP stale at July. Retail sales, industrial production, claims and the unemployment change hold up, so this reads as a stall rather than steady moderate growth. |
| inflation | -0.174 | 9 | 0/9 | Modestly elevated rather than contained. Core and headline PCE are clearly above their historical norm, and short-run household expectations (MICH, Cleveland Fed) score poorly, while 5y5y forwards remain anchored. Sticky, not accelerating. |
| monetary_policy | -0.319 | 7 | 0/7 | Restrictive by level even if the target rate is drifting slightly easier. High TIPS real yields, an elevated effective funds rate, flat-to-inverted 2s10s and 3m10y spreads, a rising 2-year yield and balance-sheet runoff dominate a marginally positive target-rate change. |
| financial_conditions | -0.021 | 7 | 0/7 | A near-zero composite masks a split. Broad indices (NFCI, STLFSI) and the Baa spread look benign, but ICE high-yield and IG OAS are wide relative to history. Because financial conditions lead activity, I weight the credit-spread warning for the near-term risk read. |

## Narrative

The rule-based prior classifies November 2026 as expansion at a deterministic confidence of 0.45. I depart from it and call late-cycle. The departure concerns the late-cycle rule for 'positive growth alongside an inflation or policy squeeze'. On this table, growth is only marginally positive, monetary policy is clearly restrictive and inflation is above its historical norm. That is the shape the late-cycle rule is designed to catch, and it appears to have missed it only narrowly on a fixed threshold. The label path supports this: late-cycle held for nine of the last thirteen months. Expansion has held for just one month, and the expansion and late-cycle labels have flipped four times since June. That is threshold noise at a soft spot in the cycle, not a genuine re-acceleration. The reported growth-momentum figure is small (+0.043) and its 383-month window label looks mis-specified, so I give it little weight.

Growth is a stall, not steady expansion. Payrolls, real GDP and GDPNow are all slightly negative. Retail sales, industrial production, jobless claims and the unemployment change are carrying the composite. The data are also older than the 31-day data_end gap suggests. Real GDP is only through July, and CFNAI, GDPNow, JOLTS, PCE and sentiment are through October. A stale reading should not be mistaken for a calm one.

Inflation is sticky rather than accelerating. Core PCE and short-run household expectations score poorly, while long-run 5y5y expectations remain anchored. Policy is restrictive by level: high real yields, a flat-to-inverted curve and continued balance-sheet runoff. This outweighs a target rate that is drifting only marginally easier, and a rising 2-year yield suggests markets are pricing fewer cuts. The inverted spreads are a late-cycle marker, not a recession call on their own.

Financial conditions show the most important split. Broad indices and the Baa spread look fine, but high-yield and investment-grade OAS are wide. Since conditions lead activity, I lean on the credit signal for the near-term risk view. On that basis I set a recession probability of 25-40%, skewed modestly above the §4.1 baseline by soft payrolls and widening high-yield spreads, and tempered by benign claims and Sahm-rule readings.

Confidence is low (0.40). This reflects the override, near-threshold scores, the flip-flopping label, stale growth coverage and the fact that no input is point-in-time, so payroll revisions in particular could move the call. Downstream agents should treat this as a soft late-cycle signal, not a crisp regime. The governing IPS (config/ips.yaml) is reported as ratified for this run.

## Key risks

- High-yield and IG OAS widening further and spilling into NFCI/STLFSI, which would confirm the credit warning as a broad tightening of conditions
- Payrolls turning more decisively negative and pulling unemployment up, which would fire the Sahm rule from its currently benign reading
- Restrictive real yields persisting because sticky core PCE delays further easing, squeezing a stalling economy
- Stale coverage: real GDP is only through July and GDPNow, CFNAI, JOLTS and PCE through October, so the growth read could be weaker than the composite shows
- Regime-label instability: the rule-based label has flipped between expansion and late-cycle four times in six months, so downstream regime-conditional statistics should not lean heavily on either label
- Revision risk: every input is a latest-vintage, non-point-in-time series, and payrolls in particular are prone to downward benchmark revisions near turning points

## Provenance

- Scored history: 1995-01-31 to 2026-11-30 (383 months)
- Point-in-time scoring: no (latest vintage)
- Datasets: macro/fred_observations
- Model: claude-opus-5-5 (effort high), $0.0990

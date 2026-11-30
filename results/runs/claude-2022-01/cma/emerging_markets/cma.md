# CMA — emerging_markets

**Expected return:** 7.39% (3y, nominal, arithmetic)  
**Volatility:** 22.77%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 20%, historical_erp 20%, implied_erp_cape 15%, inverse_gordon 10%, regime_adjusted 35%  
**Candidate range:** 5.52% to 9.60% (moderate); -0.27pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 7.75 | 0.50 | risk_free_pct +0.19, excess_return_pct +7.56, months +384.00 | +7.56% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield. |
| `regime_adjusted` | 6.73 | 0.40 | risk_free_pct +0.19, regime_excess_return_pct +6.43, unconditional_excess_return_pct +6.70, regime_months +88.00, credibility_weight +0.59 | After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.43% a year (all months +6.70%); credibility weight 0.59, plus 0.19% T-bill. |
| `bl_equilibrium` | 5.52 | 0.40 | risk_free_pct +0.19, implied_excess_return_pct +5.33, market_weight_pct +2.87, risk_aversion +2.50 | Equilibrium excess return +5.33% at a 2.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size. |
| `inverse_gordon` | 9.39 | 0.29 | dividend_yield_pct +2.00, net_buyback_yield_pct +0.00, real_growth_pct +2.25, inflation_pct +2.55, valuation_change_pct +0.00, variance_addback_pct +2.59 | 2.00% dividends +0.00% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 2.59% variance add-back (dividends from WRDS 2021-12; no buyback data; no long valuation history, drift 0). |
| `implied_erp_cape` | 9.60 | 0.35 | earnings_yield_pct +4.45, inflation_pct +2.55, variance_addback_pct +2.59 | 4.45% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 2.59% variance add-back. |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: not applicable to equity |
| `auto_blend` | 7.66 | 0.40 | weight:historical_erp +0.26, weight:regime_adjusted +0.21, weight:bl_equilibrium +0.21, weight:inverse_gordon +0.15, weight:implied_erp_cape +0.18 | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## Judgment

**Regime logic.** The late-cycle reading points to an inflation squeeze and imminent Fed tightening, and that is the environment most hostile to EM equity. Higher US rates and a firmer dollar tighten local funding conditions and compress EM multiples at the same time. I make regime_adjusted (6.73%) the largest weight at 35%, as Exhibit 4 step 2 directs. Its credibility weight is 0.59, and the 88 late-cycle months give a forward 3-year excess return only modestly below the unconditional one, so it is a reasonable rather than extreme anchor. Regime confidence is only medium (0.50) and the growth, policy and financial-conditions scores sit near zero. That argues for a tilt, not a wholesale shift. Recession odds of 15-25% are a tail, not the base case.

**Valuation context.** EM is the cheapest equity block in the universe on CAPE. Taken at face value, that argues for the valuation methods: inverse_gordon at 9.39% and implied_erp_cape at 9.60%. I trim them below their auto-blend weights (from 15% to 10% and from 18% to 15%) for three reasons. First, Key consideration 4: much of the EM discount is persistent compensation for governance, state ownership, capital controls and China policy risk. Nothing in this environment argues that it should close within 3 years. Second, the inputs are proxies. Gordon is dividends-only (no buyback or dilution data), uses US SPF growth and inflation for a non-US asset, and has no valuation-drift term. The CAPE method uses the WRDS aggregate earnings yield, which weights China A-shares at full market cap. Third, about 2.6pp of each of these candidates is the variance add-back at roughly 23% volatility, so their compound-return content is nearer 6.8-7.0%. I also keep bl_equilibrium (5.52%) at 20% despite the cheap-valuation case. It is a disciplined, risk-consistent anchor for the universe's highest-volatility asset.

**Signal alignment.** The signals lean bearish (composite -0.21), and almost all of that is technical. Relative momentum is -0.56 (near the bottom of the 18), trend -0.36 and 12-1 momentum -0.33, consistent with the -3.6% 1-year return. This mostly reflects the 2021 China regulatory crackdown and the semiconductor-heavy Taiwan and Korea weights rolling over (Key consideration 2), not a change in long-run fundamentals. The macro alignments are near zero. Technical signals have little forecasting power over 3 years, so I do not let them push the estimate toward the bottom of the range. They do confirm the decision to sit modestly below the auto-blend rather than lean toward the cheap-valuation candidates. No flow or positioning data is available, and I claim no view on it.

**Rationale.** Final estimate is 7.39%, a custom blend: regime_adjusted 35%, historical_erp 20%, bl_equilibrium 20%, implied_erp_cape 15% and inverse_gordon 10%. Dispersion is moderate (5.52-9.60%), so the decision is about tilt rather than method selection. The estimate sits 0.27pp below the 7.66% auto-blend, close in spirit to the paper's small -0.2% markdown for EM.

The reasons for the markdown are:
- a late-cycle tightening backdrop that is dollar-negative, the asset's dominant short-run driver (Key consideration 3);
- bearish technicals;
- valuation candidates built on proxy inputs whose cheapness may not mean-revert (Key consideration 4).

I hold historical_erp (7.75%) at 20% rather than more. The since-1990 sample includes the 2000s EM boom, and the 10-year return of 4.7% shows how regime-dependent that premium is. The 0.19% T-bill makes the excess-return arithmetic straightforward.

At 22.8% volatility, the highest in the universe (Key consideration 1), 7.39% implies a Sharpe ratio of about 0.32. That is in line with EM's long-run 0.34 and below US large cap, so risk-based portfolio-construction methods will rightly keep the weight small. This is unhedged equity, and no carry or local-rate reasoning from usd_em_debt was used (Key consideration 5). Governing policy config/ips.yaml is ratified.

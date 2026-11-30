# CMA — long_treasuries

**Expected return:** 6.15% (3y, nominal, arithmetic)  
**Volatility:** 12.43%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 15%, historical_erp 10%, yield_building_block 75%  
**Candidate range:** 4.19% to 8.23% (moderate); -0.12pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 6.98 | 0.30 | risk_free_pct +4.03, excess_return_pct +2.95, months +441.00 | +2.95% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 8.23 | 0.25 | risk_free_pct +4.03, regime_excess_return_pct +4.58, unconditional_excess_return_pct +3.23, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +4.58% a year (all months +3.23%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 4.19 | 0.40 | risk_free_pct +4.03, implied_excess_return_pct +0.16, market_weight_pct +2.83, risk_aversion +2.50 | Equilibrium excess return +0.16% at a 2.8% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 6.43 | 0.80 | yield_pct +5.66, credit_loss_pct -0.00, variance_addback_pct +0.77 | 5.66% starting yield - 0.00% expected credit loss + 0.77% variance add-back (mean of DGS20, DGS30). |
| `auto_blend` | 6.27 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** Stage 1 reads a marginal expansion at the late-cycle boundary with sticky, above-trend inflation, and holds that view at low confidence (0.35, recession probability 20-30%). For the longest nominal duration in the universe, that mix cuts both ways. Sticky inflation is the main threat to a 16-17 year duration sleeve: upside inflation surprises are where this asset loses most, as 2020-2023 showed. A late-cycle turn into a growth shock is where it gains most, helped by convexity. Given the low regime confidence, I give the regime_adjusted candidate (8.23%) zero weight. It conditions on 155 expansion months drawn almost entirely from a 1990-2020 secular decline in yields, so its +4.58% forward excess return reflects that structural tailwind, not something an expansion label predicts today. The recession tilt Exhibit 4 suggests is better captured by convexity in the scenarios than by raising the point estimate.

**Valuation context.** Valuation is the decisive input and it is supportive. The 20-30 year yield averages 5.66%, high against its own post-2008 history (the yield_level signal is +0.79). That is about 1.6pp above the 4.03% T-bill. Key consideration 4 asks for an explicit term-premium view. If the average expected short rate over the bond's life is roughly 3.75-4%, the implied term premium is about +1.5pp. That is a clear reversal from the near-zero or negative estimates of the past decade, and I assume it persists rather than compresses fully. However, the 3-year horizon is much shorter than the roughly 16-17 year duration, so the starting yield is a weaker anchor here than for intermediate bonds. A 50bp rise in yields over the horizon would cost about 8% of price, or roughly 2.7pp a year. That is why I trim the yield candidate modestly rather than take it whole.

**Signal alignment.** The signals split sharply by category. Valuation (+0.79 yield level) and mean reversion (+0.23, after a 47.6% drawdown and a -8.5% 5-year return) point up. Price-based signals point clearly down: trend -0.56, 12-1 momentum -0.28, and relative momentum -0.89, near the bottom of the 18 asset classes. The macro alignment signals are essentially zero, so they add little information. The composite of +0.18 confirms the direction of the yield-based estimate but not its full size. Negative momentum at the 1-3 year horizon argues against adding anything above the starting yield, and in favour of a small hedge toward the equilibrium figure.

**Rationale.** Governing policy is config/ips.yaml, now ratified. I anchor on yield_building_block (75%), the strongest single candidate for a Treasury: there is no credit loss, the input is fresh FRED DGS20/DGS30 data, and the 0.77pp variance add-back converts the compound yield to the arithmetic convention. I depart from it modestly for two specific reasons. First, the horizon is far shorter than duration, so yield changes rather than the starting yield will dominate realised return. Second, sticky inflation and negative momentum make a further rise in yields plausible. For those reasons I give 15% to bl_equilibrium (4.19%). Its CAPM logic gives an equity-hedging asset almost no premium, and it understates a safe asset's return if taken alone, but it is a reasonable counterweight. I give 10% to historical_erp (6.98%), which is inflated by the 1990-2020 secular fall in yields and so gets a small weight. regime_adjusted gets zero for the same backward-looking bias plus a low-confidence regime call. The result is 6.15%, close to the 6.27% auto-blend. It is about 2.1pp over T-bills, which implies a Sharpe ratio of roughly 0.17 at 12.43% volatility, consistent with a positive but modest term premium. Two caveats from the key considerations do not show in the point estimate or the covariance. Convexity makes the payoff asymmetric in a deflationary shock, which is a real tail-hedge benefit. The sleeve is also not defensive in an inflationary regime: its drawdown exceeded 45% in 2020-2023, so the IPS -25% drawdown limit must be checked at portfolio level.

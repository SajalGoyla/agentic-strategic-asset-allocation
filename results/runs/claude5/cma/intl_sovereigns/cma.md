# CMA — intl_sovereigns

**Expected return:** 4.47% (3y, nominal, arithmetic)  
**Volatility:** 8.44%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 20%, regime_adjusted 20%, yield_building_block 60%  
**Candidate range:** 3.96% to 5.49% (tight); -0.32pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 5.49 | 0.30 | risk_free_pct +4.22, excess_return_pct +1.27, months +443.00 | +1.27% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 3.96 | 0.25 | risk_free_pct +4.22, regime_excess_return_pct -0.58, unconditional_excess_return_pct +0.44, regime_months +133.00, credibility_weight +0.69 | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged -0.58% a year (all months +0.44%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 5.28 | 0.40 | risk_free_pct +4.22, implied_excess_return_pct +1.06, market_weight_pct +0.08, risk_aversion +2.50 | Equilibrium excess return +1.06% at a 0.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.37 | 0.48 | yield_pct +4.02, credit_loss_pct -0.00, variance_addback_pct +0.36 | 4.02% starting yield - 0.00% expected credit loss + 0.36% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 4.79 | 0.38 | weight:historical_erp +0.21, weight:regime_adjusted +0.17, weight:bl_equilibrium +0.28, weight:yield_building_block +0.34 | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## Judgment

**Regime logic.** Stage 1 calls late cycle with stagflationary risk, at only medium confidence (0.50). Exhibit 4 tilts late cycle toward valuation and regime-adjusted methods. For a bond, the valuation method is the starting-yield building block, so it carries the core weight.

The regime_adjusted candidate gets a meaningful 20%. Its forward-looking evidence agrees with the macro signals:
- After past late-cycle months, this index earned a negative excess return over the following three years (-0.58% a year against +0.44% unconditionally).
- regime_fit (-0.08) and inflation_alignment (-0.07) point the same way.

The mechanism matters because this is an unhedged holding. Late-cycle US inflation that keeps the Fed restrictive tends to support the dollar against low-yielding funders such as the yen and the euro. That hurts the USD return even when local bonds hold up.

If the 20-30% recession risk materialises, local yields would fall and the dollar could weaken on Fed cuts. That is upside the regime method cannot see, so I do not let it dominate.

**Valuation context.** Starting local long yields across Germany, Japan, the UK, France and Canada average about 4.0%. yield_level (+0.55) says that is high against this index's own history. That history includes a decade of zero and negative yields in Japan and the euro area.

This is the asset's main valuation positive: the carry starting point is better than at any time in the last fifteen years. It is still below the 4.22% US T-bill, so the expected excess return is close to zero before any currency move.

On currency, which supplies most of this asset's roughly 8.4% volatility, I assume the trade-weighted dollar is flat over the three years. I take no view beyond a random walk. I do not impute the interest-rate-parity appreciation of foreign currencies, which the forward-premium evidence does not support.

Under that assumption the USD return is approximately the local yield plus the variance add-back. That is the yield_building_block's 4.37%.

The yield is a local-currency measure on an unhedged holding, so its confidence (0.48) is appropriately modest. Hedged-index evidence, which would carry a quite different return and much lower volatility, is not used anywhere in this judgment.

**Signal alignment.** The composite signal is mildly positive (+0.09), but the parts split cleanly.

Valuation is the one clear bullish input (yield_level +0.55). Technicals are bearish:
- trend -0.32
- 12-1 momentum -0.25
- relative momentum -0.67, near the bottom of the 18 asset classes

The weak technicals reflect a strong dollar and a -4.1% trailing year. Momentum in this asset is largely currency momentum, which can persist over months but has little bearing over three years. The macro alignment signals are near zero apart from a small inflation drag.

I hedge the yield-based estimate modestly toward the bearish technical and regime evidence. I do this by including regime_adjusted, which pulls the estimate below the pure yield figure. I do not let momentum override the carry anchor over a 3-year horizon.

**Rationale.** Final estimate: 4.47%, a custom blend of 60% yield_building_block (4.37), 20% regime_adjusted (3.96) and 20% bl_equilibrium (5.28). It sits slightly below the 4.79% auto-blend and inside the 3.96-5.49 range.

**Historical_erp gets zero weight**, per this asset's key consideration 2. Its +1.27% excess return over T-bills since 1990 was earned:
- while global yields fell secularly from high levels, and
- during long stretches when the dollar weakened.

Neither condition can repeat from today's starting point. The auto-blend's 21% weight on that method is the main reason the blend sits higher than my estimate.

**Bl_equilibrium is kept at 20%, not more.** The asset's 0.08% ETF market weight means its premium comes almost entirely from covariance with an equity-heavy portfolio, through the pro-cyclical currency leg. That makes it a CAPM statement about ETF holders, not a forecast of foreign bond returns.

**Dollar assumption:** flat in expectation. The variance of the outcome is dominated by FX, which no candidate forecasts, so confidence is low even though dispersion is tight.

**Weakest risk-adjusted profile in the universe.** The implied excess return is about 0.25pp over the 4.22% T-bill at 8.44% volatility, an ex-ante Sharpe of about 0.03, the lowest of the eighteen. I am stating this explicitly rather than letting it pass. Portfolio construction should treat any allocation here as a currency-diversification decision, not a carry or duration one.

**Overlap with intl_corporates.** This asset shares the unhedged currency leg with intl_corporates, so holding both diversifies less than two line items suggest.

**Governance:** this assumption is set under config/ips.yaml, whose header status is ratified.

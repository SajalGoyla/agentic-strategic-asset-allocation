# CMA — intl_developed

**Expected return:** 8.57% (3y, nominal, arithmetic)  
**Volatility:** 15.97%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 20%, historical_erp 25%, implied_erp_cape 15%, inverse_gordon 15%, regime_adjusted 25%  
**Candidate range:** 8.12% to 9.59% (tight); -0.04pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 8.36 | 0.50 | risk_free_pct +4.22, excess_return_pct +4.14, months +443.00 | +4.14% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 8.12 | 0.40 | risk_free_pct +4.22, regime_excess_return_pct +3.65, unconditional_excess_return_pct +4.45, regime_months +133.00, credibility_weight +0.69 | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +3.65% a year (all months +4.45%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 8.19 | 0.40 | risk_free_pct +4.22, implied_excess_return_pct +3.97, market_weight_pct +4.74, risk_aversion +2.50 | Equilibrium excess return +3.97% at a 4.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | 9.13 | 0.29 | dividend_yield_pct +3.26, net_buyback_yield_pct +0.00, real_growth_pct +2.10, inflation_pct +2.49, valuation_change_pct +0.00, variance_addback_pct +1.28 | 3.26% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.28% variance add-back (EFA distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0). |
| `implied_erp_cape` | 9.59 | 0.35 | earnings_yield_pct +5.83, inflation_pct +2.49, variance_addback_pct +1.28 | 5.83% real earnings yield (EFA trailing earnings yield) + 2.5% expected inflation + 1.28% variance add-back. |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | – | – | – | unavailable: not applicable to equity |
| `auto_blend` | 8.61 | 0.40 | weight:historical_erp +0.26, weight:regime_adjusted +0.21, weight:bl_equilibrium +0.21, weight:inverse_gordon +0.15, weight:implied_erp_cape +0.18 | Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%. |

## Judgment

**Regime logic.** Stage 1 reads late-cycle with stagflationary risk at only medium confidence (0.50). Exhibit 4 tilts late-cycle judgments toward regime-adjusted and valuation methods. For EAFE the regime-adjusted candidate is the lowest at 8.12%. That reflects weaker forward excess returns after the 133 past late-cycle months: +3.65% against +4.45% unconditional. I raised it from its 21% blend weight to 25%. A flat-growth, above-trend-inflation backdrop hurts a cyclical, financials- and industrials-heavy index exposed to European energy costs. The regime_fit signal (+0.05) is near neutral, and the regime label is only half-confident. So the tilt is modest rather than a full switch to the regime method.

**Valuation context.** The two valuation candidates are the highest: implied_erp_cape at 9.59% on a 5.83% trailing earnings yield, and inverse_gordon at 9.13% on a 3.26% dividend yield. Per key consideration 4, EAFE will always screen cheap against the US. Much of that gap is structural: less technology, more financials, industrials and staples, and a governance discount. It is not a mean-reverting sentiment gap, so I did not apply the late-cycle valuation tilt here. I trimmed both valuation methods to 15% each, below the CAPE method's 18% in the blend. The Gordon yield is dividends only, with no buybacks, because there is no WRDS international payout data. That understates income somewhat as Japanese buybacks rise under governance reform. It also applies US SPF growth and inflation to a Europe/Japan index, which is roughly offsetting. Neither build-up is anchored to local Bund, JGB or Gilt yields as consideration 5 intends; both are nominal earnings and payout build-ups, so I treat them as a cross-check rather than the anchor.

**Signal alignment.** Composite +0.05 is essentially neutral, and the technicals offset each other. Relative momentum is strong (+0.56) after EAFE's 15.1% annualised 3-year run, and 12-1 momentum is mildly positive (+0.18). Mean reversion (-0.51) flags that stretched run, and price sits below its 10-month average (trend -0.25). Macro alignments are all within ±0.04. Nothing in the signals argues for moving away from the centre of a tight 1.47pp range, so I hedge to the middle rather than chase momentum toward the valuation methods.

**Rationale.** Dispersion is tight (8.12-9.59%), so the choice moves the estimate only marginally. I set custom weights: historical 25%, regime-adjusted 25%, BL equilibrium 20%, Gordon 15%, CAPE yield 15%. The result is 8.57%, a -0.04pp markdown from the 8.61% auto-blend. That is consistent with the paper's small (-0.3pp) EAFE markdown, though smaller because our range is already tight. The shift moves weight from the valuation methods, which structurally flatter EAFE, toward the late-cycle regime method. Japan (~1/5) and Europe (~60%) are aggregated, with governance reform supporting Japan and energy costs weighing on Europe; I see no reason to tilt materially either way. Currency: the estimate assumes no explicit dollar contribution (zero expected FX return). The historical and regime candidates embed realised USD moves since 1990, and the dollar's (--) sensitivity enters through the 15.97% volatility, not the mean. Estimate quality is medium: two inputs are proxies (ETF yields and US SPF growth), and survey consensus is unavailable. Governing IPS (config/ips.yaml) is ratified.

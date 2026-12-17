# CMA — intl_corporates

**Expected return:** 5.56% (3y, nominal, arithmetic)  
**Volatility:** 9.16%  
**Confidence:** medium  
**Selection:** custom_blend — bl_equilibrium 25%, regime_adjusted 15%, yield_building_block 60%  
**Candidate range:** 4.69% to 6.34% (tight); -0.10pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 6.34 | 0.30 | risk_free_pct +4.28, excess_return_pct +2.06, months +443.00 | +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield. |
| `regime_adjusted` | 4.69 | 0.25 | risk_free_pct +4.28, regime_excess_return_pct +0.04, unconditional_excess_return_pct +1.36, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.04% a year (all months +1.36%); credibility weight 0.72, plus 4.28% T-bill. |
| `bl_equilibrium` | 5.68 | 0.40 | risk_free_pct +4.28, implied_excess_return_pct +1.40, market_weight_pct +0.02, risk_aversion +2.50 | Equilibrium excess return +1.40% at a 0.0% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 5.73 | 0.48 | yield_pct +4.38, credit_loss_pct -0.10, variance_addback_pct +0.42, spread_pct +1.03 | 4.38% starting yield + 1.03% spread - 0.10% expected credit loss + 0.42% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01GBM156N; + BAMLC0A0CM spread; local-currency yield on an unhedged USD holding). |
| `auto_blend` | 5.66 | 0.38 | weight:historical_erp +0.21, weight:regime_adjusted +0.17, weight:bl_equilibrium +0.28, weight:yield_building_block +0.34 | Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%. |

## Judgment

**Regime logic.** Stage 1 calls late-cycle at low confidence (0.40), with restrictive policy (monetary_policy -0.32), inflation still above trend and high-yield spreads widening. Exhibit 4 tilts late-cycle toward valuation and regime-adjusted methods. For a bond the valuation method is the starting yield, so yield_building_block is the anchor at 60%. The regime_adjusted candidate (4.69%) is conditioned on 'expansion' months, not today's late-cycle label, so its input does not match the stage-1 call. I still give it 15%: it is the only candidate carrying the late-cycle warning that forward excess returns for this asset have been near zero after benign periods. Low regime confidence argues against leaning on it harder. Late-cycle conditions also argue against historical_erp, which is set to zero (see rationale).

**Valuation context.** Valuation is supportive. Both the German long yield and the US IG spread sit high against their own histories (yield_level +0.54, credit_spread +0.67). For a bond the starting yield is the best predictor of return over a horizon near duration. Three caveats shade the estimate below the 5.73% yield candidate.

1. The yield is an equal mean of German and UK long yields. The index is mostly EUR-denominated issuance, so giving the UK an equal share likely overstates the true local yield.
2. The 1.03% spread is the US IG spread (BAMLC0A0CM), a proxy. European credit cycles are correlated with US ones but not identical, and the estimate inherits that approximation.
3. The 0.10% credit loss is netted once against that spread and not subtracted again.

Most important, this is a local-currency yield on an unhedged USD holding. The dollar is the first driver of this asset's return, and no candidate forecasts it, so the yield anchor carries currency risk the number does not show.

**Signal alignment.** The composite is +0.13, but it splits.

- Valuation signals are clearly positive: wide spreads and high yields, consistent with a starting-yield anchor in the mid-5s.
- Technical signals are uniformly negative: trend -0.45, relative momentum -0.33, momentum -0.27. These match the -4.1% one-year return and largely reflect currency and rate moves over the past year.
- Macro alignments are all near zero, so they neither confirm nor contradict.

I hedge the positive valuation read against the weak technicals by mixing the lower regime_adjusted candidate in alongside BL, rather than taking the yield candidate outright. Technicals over a 3-year horizon are weak predictors for bonds, so the hedge is modest. There is no sourced fund-flow or positioning view: the pipeline runs no web search, and no survey consensus exists for this asset.

**Rationale.** I chose a custom blend: yield_building_block 60%, bl_equilibrium 25%, regime_adjusted 15%, for 5.56% (5.5615%). That is slightly below the 5.66% auto-blend and the 5.73% yield anchor. Dispersion is tight at 1.65pp, so this is a modest adjustment, not a large departure.

The weights reflect the methods' fit to this asset:
- **yield_building_block (60%).** The fixed-income anchor. It is shaded down because the equal UK/German weighting likely overstates yields for a mostly-EUR index, and the spread is a US IG proxy.
- **historical_erp (0%).** Its 6.34% leans on 1990-2026, a secular fall in yields that will not repeat from here. That history is also dominated by currency outcomes, not carry.
- **bl_equilibrium (25%).** It rests on a ~0.0% ETF market weight, a thin proxy for a thin index (PICB is the least liquid of the fixed-income sleeve). It is a reasonable cross-check, so it gets weight below its confidence-based share.
- **regime_adjusted (15%).** Kept small. It is conditioned on expansion months rather than today's late-cycle label, but it captures the late-cycle downside.

Volatility is 9.16%, driven mainly by the unhedged euro exposure and then by European credit. So this is largely a euro position with European corporate credit attached, not a diversified global bond. Its marginal value over holding intl_sovereigns (currency leg) and ig_corporates (credit leg) separately is small. Nothing here should be read as making it clearly preferable to either; the estimate is meant to sit close to their combination, not above it.

The governing IPS (config/ips.yaml) is ratified.

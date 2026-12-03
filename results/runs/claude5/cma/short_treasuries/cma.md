# CMA — short_treasuries

**Expected return:** 4.80% (3y, nominal, arithmetic)  
**Volatility:** 1.69%  
**Confidence:** high  
**Selection:** custom_blend — regime_adjusted 20%, yield_building_block 80%  
**Candidate range:** 4.22% to 5.07% (tight); +0.09pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 5.07 | 0.30 | risk_free_pct +4.22, excess_return_pct +0.85, months +443.00 | +0.85% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 4.69 | 0.25 | risk_free_pct +4.22, regime_excess_return_pct +0.38, unconditional_excess_return_pct +0.68, regime_months +133.00, credibility_weight +0.69 | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.38% a year (all months +0.68%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 4.22 | 0.40 | risk_free_pct +4.22, implied_excess_return_pct -0.00, market_weight_pct +1.70, risk_aversion +2.50 | Equilibrium excess return -0.00% at a 1.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 4.83 | 0.80 | yield_pct +4.82, credit_loss_pct -0.00, variance_addback_pct +0.01 | 4.82% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 4.71 | 0.54 | weight:historical_erp +0.17, weight:regime_adjusted +0.14, weight:bl_equilibrium +0.23, weight:yield_building_block +0.46 | Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%. |

## Judgment

**Regime logic.** Late-cycle with stagflationary risk and restrictive real rates, at medium confidence, with a 20-30% recession probability. For a roughly 1.9-year-duration Treasury ladder the regime matters mainly through the path of short rates over the horizon. If the Fed eases into a slowdown, the sleeve earns a modest price gain early but reinvests the maturing 1-3 year paper at lower yields in the third year. Over a 3-year horizon, somewhat longer than duration, these partly offset, and reinvestment risk is the residual exposure (Key consideration 5). That residual argues for shading slightly below the starting yield. The regime_adjusted candidate quantifies it: excess returns in the 3 years after late-cycle months averaged +0.38% against +0.68% unconditionally. It is a forward-looking, regime-specific cross-check, so it gets the 20% complement to the yield anchor. Stagflation risk works the other way: if inflation keeps policy restrictive, yields stay high and the starting-yield estimate is, if anything, conservative. No credit risk is present, so recession only affects the rate path.

**Valuation context.** The valuation lens is the yield level itself. The mean of DGS1/DGS2/DGS3 is 4.82%, high against its own post-2008 history (yield_level signal +0.73). It sits about 60bp above the 4.22% T-bill, so the front end slopes upward and roll-down adds to return rather than subtracting (Key consideration 4). The yield_building_block captures carry; roll-down is small at this maturity and is not separately added. The variance add-back is negligible at 1.7% volatility and expected credit loss is zero. I down-weighted two candidates on structural grounds rather than by their confidence scores:
- historical_erp (5.07%) sits on a 1990-2026 sample dominated by a secular fall in yields, which inflated bond excess returns with capital gains that cannot repeat from today's starting point. It gets no weight.
- bl_equilibrium (4.22%) assigns a zero premium because short Treasuries hedge the equity-heavy ETF market portfolio and carry a 1.7% weight. That is a CAPM artefact, not a view on carry. It also gets no weight.
The auto-blend would give these two 40% of its weight, which is why I did not accept it.

**Signal alignment.** The composite signal is +0.26. Its bullish component is the valuation signal: the starting yield is high, and that is the dominant predictor of short-bond returns. This confirms anchoring on the yield building block. The technical signals are weak and mostly noise for an asset whose return is carry. The -0.49 mean-reversion reading reflects the 3-year recovery run after the 2022 drawdown, not a stretched valuation, so I do not hedge against it. The macro alignment scores are all within ±0.06, consistent with the asset's low sensitivity at this duration. Net, the signals support an estimate near the starting yield rather than a large adjustment in either direction.

**Rationale.** Final estimate: 4.80%, built as 80% yield_building_block (4.83%) and 20% regime_adjusted (4.69%). It sits within the [4.22, 5.07] range and 2bp below the 4.82% starting yield.

Why this anchor. Carry is essentially the whole return for this asset (Key consideration 1). The starting yield is the strongest predictor at a horizon close to its duration, so it carries most of the weight. The small regime_adjusted share prices in late-cycle reinvestment risk if short rates are cut before the horizon ends.

What I excluded and why. historical_erp is biased upward by the 1990-2026 secular fall in yields. bl_equilibrium assigns a near-zero premium as a CAPM artefact for an asset that hedges equities. Both are excluded rather than averaged in, even though dispersion is tight; that is why I did not accept the 4.71% auto-blend.

Sharpe flag for downstream agents (Key consideration 2). At 4.80% against a 4.22% T-bill and 1.69% volatility, the implied Sharpe is about 0.34. That is lower than the ~0.52 noted in the asset file, but it is still among the highest in the universe, because a small term premium divided by a very small volatility gives a large ratio. Return-optimised portfolio-construction methods will tend to crowd into this sleeve.

Near-substitute for cash (Key consideration 3). This sleeve is highly correlated with cash. Large combined weights in short_treasuries and cash amount to a single front-end rate position, not two diversifiers.

Governance and inputs. The governing IPS (config/ips.yaml) has ratified status. Survey consensus is unavailable for this asset; the stage-1 macro view was used in its place through the regime logic. No flow or positioning view is claimed.

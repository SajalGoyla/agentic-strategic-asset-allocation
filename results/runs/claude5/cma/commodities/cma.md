# CMA — commodities

**Expected return:** 6.54% (3y, nominal, arithmetic)  
**Volatility:** 19.20%  
**Confidence:** low  
**Selection:** custom_blend — bl_equilibrium 35%, historical_erp 45%, regime_adjusted 20%  
**Candidate range:** 6.06% to 7.53% (tight); -0.13pp vs. the auto-blend  
**Regime:** late_cycle

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 6.47 | 0.50 | risk_free_pct +4.22, excess_return_pct +2.25, months +443.00 | +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield. |
| `regime_adjusted` | 7.53 | 0.40 | risk_free_pct +4.22, regime_excess_return_pct +3.35, unconditional_excess_return_pct +3.21, regime_months +133.00, credibility_weight +0.69 | After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +3.35% a year (all months +3.21%); credibility weight 0.69, plus 4.22% T-bill. |
| `bl_equilibrium` | 6.06 | 0.40 | risk_free_pct +4.22, implied_excess_return_pct +1.84, market_weight_pct +0.12, risk_aversion +2.50 | Equilibrium excess return +1.84% at a 0.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 6.67 | 0.44 | weight:historical_erp +0.38, weight:regime_adjusted +0.31, weight:bl_equilibrium +0.31 | Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%. |

## Judgment

**Regime logic.** Stage 1 calls late cycle with stagflationary risk at only medium confidence (0.50). Flat growth, above-trend inflation and restrictive real rates are the one environment where a commodity basket earns its place, because inflation is its strongest exposure in the universe. Exhibit 4 tilts late cycle toward regime-adjusted methods, but the regime candidate adds little here. Its late-cycle forward excess return (+3.35%) is almost identical to its own unconditional figure (+3.21%), so the regime label barely changes the forecast. Most of its 1.06pp gap over historical_erp comes from the different forward-window sample, not from the regime. With regime confidence only medium and a 20-30% recession probability, I give regime_adjusted 20%, below its auto-blend share of 31%. A recession would hit energy-heavy demand hard, the downside of a crude-dominated basket (consideration 4).

**Valuation context.** Commodities have no yield and no earnings, so there is no valuation anchor (consideration 5). The two cash-flow methods and the yield builder are correctly unavailable and carry no weight. The only usable valuation-like information is the curve and spot path. A 31.7% one-year gain and 12% over three years mean spot has already moved a long way, and the -0.37 mean-reversion signal flags that stretch. Spot strength is not this asset's return (consideration 2). The forward return is collateral (the 4.22% T-bill) plus spot change plus roll, and over long stretches the roll has dominated. DBC's optimum-yield rule reduces contango drag but does not remove it. The historical_erp candidate is built from the fund/index total-return series since 1990, so roll is already embedded, and I treat it as the most honest anchor. I did not lean on the strong recent windows (8.6% over 10y, 11.6% over 5y), which reflect an inflation episode rather than a durable premium.

**Signal alignment.** The +0.30 composite is driven almost entirely by momentum. Relative momentum is +1.00 (top of 18) and 12-1 momentum is +0.72, offset by mean reversion at -0.37 and a flat trend at -0.03. The macro alignment signals are near zero, so the measured dimension exposures give no directional support beyond the regime_fit of +0.19. Commodity momentum is real but decays well within a 3-year horizon, and a stretched three-year run argues for some giveback. I therefore treat the signals as permission to sit modestly above the equilibrium floor, not as a reason to go to the top of the range. The blend sits slightly below the auto-blend, hedging against the momentum reading.

**Rationale.** Dispersion is tight (6.06-7.53%, 1.46pp), so the choice matters at the margin. The guidance for gold and commodities is to keep confidence modest, since the remaining candidates are weaker than for cash-flow assets.

The weights are 45% historical_erp, 35% bl_equilibrium and 20% regime_adjusted, giving 6.54%. That is 2.32pp of excess over the 4.22% T-bill and an ex-ante Sharpe of about 0.12 at 19.2% volatility.

- **historical_erp (45%)** is the anchor. It comes from the fund/index total-return history, so it already nets roll costs, the trap consideration 2 warns about.
- **bl_equilibrium (35%)** is held up despite its proxy weight (DBC's 0.1% share of ETF AUM). Its 1.84% excess, Sharpe about 0.10, matches the near-0.09 ex-ante Sharpe consideration 3 cites for this asset.
- **regime_adjusted (20%)** is cut from 31%. Its regime premium barely differs from its own unconditional figure, and the regime call is only medium confidence.

Consideration 3 drives the framing. Commodities belong in the portfolio as the strongest inflation hedge in a late-cycle, stagflation-risk environment, not as a return engine. The estimate should not be pushed up on the back of a 31.7% trailing year. Consideration 4 also applies: the basket is largely an oil position, so the 19.2% volatility and the recession tail are crude risk.

The governing IPS (config/ips.yaml) is ratified.

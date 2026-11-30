# CMA — commodities

**Expected return:** 6.95% (3y, nominal, arithmetic)  
**Volatility:** 19.05%  
**Confidence:** low  
**Selection:** custom_blend — historical_erp 85%, regime_adjusted 15%  
**Candidate range:** 6.41% to 10.03% (moderate); -1.51pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 6.41 | 0.31 | risk_free_pct +1.64, excess_return_pct +4.77, months +221.00 | +4.77% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 10.03 | 0.40 | risk_free_pct +1.64, regime_excess_return_pct +12.53, unconditional_excess_return_pct +7.42, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged +12.53% a year (all months +7.42%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | – | – | – | unavailable: not applicable to real_assets |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to real_assets |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 8.46 | 0.36 | weight:historical_erp +0.43, weight:regime_adjusted +0.57 | Confidence-weighted average of 2 methods: historical_erp 43%, regime_adjusted 57%. |

## Judgment

**Regime logic.** Stage 1 calls a recession with stagflationary pressure at medium confidence (0.50). Exhibit 4 would normally tilt toward regime-adjusted methods in a recession. For commodities that candidate is unusually weak. Its 12.53% conditional excess rests on only 14 recession months, which is why its credibility weight is 0.19. Those months are essentially the 1990-91 and 2001 episodes, and their three-year forward windows are dominated by the 2002-05 start of the commodity upcycle from depressed price levels. Today's recession signal arrives with crude near record highs and energy as the inflation driver, not as a casualty. A growth contraction (-0.59) is a demand headwind for an energy-heavy index whose return is largely an oil position. With Black-Litterman unavailable, I keep a small regime weight in deference to the framework and the stagflation angle. I do not let a thin, starting-point-dependent sample drive the number.

**Valuation context.** There is no yield or earnings anchor, so cheap/expensive must be read from substitutes: the spot level, the curve shape and the collateral rate. All three argue against the upper candidate. Spot crude, copper and the index itself have had a parabolic run: 62.9% over 1y and 28.9% a year over 3y, versus 7.3% since 1990. The collateral leg is only 1.64% (DTB3), far below the 4-6% bills that padded commodity index returns in earlier decades. Total return is spot plus roll plus collateral. At extreme prices, the near-term spot contribution is more likely to mean-revert than extend. Roll yield is the swing factor even with DBC's optimum-yield contract selection. Contango drag is the base case once inventories rebuild in a demand slowdown. The historical candidate is built from the fund's return series, not spot oil or copper appreciation, so it does not carry the spot-proxy overstatement. It is the cleaner anchor. Even it embeds a 1990-2008 sample that ends on a boom, so I treat 6.41% as already generous rather than conservative.

**Signal alignment.** The composite (+0.36) is bullish only because of the technical block: momentum +0.80, trend +0.83 and relative momentum ranked first of 18. Those describe the run already earned, not the 3-year forward return. The mean-reversion signal (-0.79) is the one aimed at a multi-year horizon, and it flags the 36-month run as stretched. Every macro alignment signal is near zero. The measured correlations of this asset with growth, inflation and policy scores are too weak to confirm direction, despite its nominal inflation (++) sensitivity. I therefore hedge against the momentum signals rather than follow them. That is a further reason to stay near the low end of the range.

**Rationale.** Final estimate 6.95%: 85% historical_erp (6.41%) and 15% regime_adjusted (10.03%), against an auto-blend of 8.46%. The auto-blend gives the regime candidate 57% because its stated confidence (0.40) exceeds the historical one (0.31). That confidence takes no view on its tiny 14-month sample or on the fact that its forward windows began from cheap prices, unlike today. The historical candidate uses the fund's own return history, which respects key consideration 2: spot price appreciation is not this asset's return, and roll plus a 1.64% collateral rate decide it. Consideration 3 frames commodities as a hedging asset with an ex-ante Sharpe near 0.09. That points below the whole range, so the hard constraint binds and the result sits deliberately near the floor; the implied Sharpe is about 0.28 at 19.05% volatility. Consideration 4 means this is largely an oil position entering a growth contraction at record crude prices. Consideration 5 means there is no valuation anchor to justify a higher number. Gold and commodities guidance asks for modest confidence, so confidence is low. Portfolio construction should value this asset for its inflation-hedge and diversification role, not its return. The governing IPS (config/ips.yaml) is ratified.

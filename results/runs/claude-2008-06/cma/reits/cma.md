# CMA — reits

**Expected return:** 8.30% (3y, nominal, arithmetic)  
**Volatility:** 13.97%  
**Confidence:** low  
**Selection:** custom_blend — historical_erp 35%, inverse_gordon 50%, regime_adjusted 15%  
**Candidate range:** 5.29% to 13.34% (wide); -0.80pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 10.45 | 0.31 | risk_free_pct +1.64, excess_return_pct +8.81, months +221.00 | +8.81% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 13.34 | 0.40 | risk_free_pct +1.64, regime_excess_return_pct +16.66, unconditional_excess_return_pct +10.54, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged +16.66% a year (all months +10.54%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | 5.29 | 0.42 | dividend_yield_pct +4.35, net_buyback_yield_pct -5.28, real_growth_pct +2.75, inflation_pct +2.50, valuation_change_pct +0.00, variance_addback_pct +0.98 | 4.35% dividends -5.28% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 0.98% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0). |
| `implied_erp_cape` | 6.68 | 0.21 | earnings_yield_pct +3.20, inflation_pct +2.50, variance_addback_pct +0.98 | 3.20% real earnings yield (aggregate earnings yield from WRDS 2008-05; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 0.98% variance add-back. |
| `survey_consensus` | – | – | – | unavailable: not applicable to real_assets |
| `yield_building_block` | – | – | – | unavailable: not applicable to real_assets |
| `auto_blend` | 9.10 | 0.36 | weight:historical_erp +0.23, weight:regime_adjusted +0.30, weight:inverse_gordon +0.31, weight:implied_erp_cape +0.16 | Confidence-weighted average of 4 methods: historical_erp 23%, regime_adjusted 30%, inverse_gordon 31%, implied_erp_cape 16%. |

## Judgment

**Regime logic.** Stage 1 calls a recession with stagflationary pressure at only medium confidence (0.50). Exhibit 4 tilts recessions toward regime-adjusted and Black-Litterman, but Black-Litterman is unavailable before 2010. The regime-adjusted 13.34% rests on just 14 past recession months, with a credibility weight of 0.19. Those months are dominated by the 2001 episode, when REITs rallied as a defensive, high-yield refuge while technology equities collapsed. This recession is different: it is credit- and property-led, with financial conditions at -0.56. A levered real-asset equity that depends on secured debt and equity issuance to refinance is near the epicentre, not a refuge. The analogue's sample is thin and its mechanism probably does not transfer, so I cut regime_adjusted to 15%, half its auto-blend weight. I kept some weight for the genuine point that 3-year returns starting inside recessions have tended to be above average once prices have reset.

**Valuation context.** Key consideration 2 governs the valuation methods. implied_erp_cape uses an aggregate GAAP earnings yield, and depreciation on long-lived property makes that structurally meaningless for REITs (the candidate's own rationale says it understates). It gets zero weight.

inverse_gordon is the closest thing to the dividend-plus-NOI-growth build this file prescribes, but it needs reading carefully:
- The 4.35% dividend yield is the right anchor. Payout is pinned by the REIT distribution requirement, and the yield has risen after a 22% drawdown.
- The -5.28% net buyback term reflects REITs' structural reliance on equity issuance to grow. Pairing that dilution with only aggregate GDP growth (2.75% real plus 2.5% inflation) understates per-share returns somewhat, because issuance funds acquisitions.
- A plain build of 4.35% yield, NOI growth of roughly inflation plus a little, and the 0.98% add-back lands around 8-9%.
- So the 5.29% headline is a floor rather than a central estimate, and I give it half the weight rather than all of it.

On cap rates against DFII10: the 10-year real yield was moderate in mid-2008, so the spread is not alarming on its own. But appraisal-based private values had not yet marked down, and listed REITs trading below NAV signal that further private repricing is expected. That argues against the long-run historical premium being a clean guide.

Key consideration 4 adds a further discount. The since-1990 history, which feeds historical_erp at 10.45%, describes a 1990s recovery from deeply cheap levels and a different property mix. I hold that method at 35% rather than leaning on it.

**Signal alignment.** The composite signal is -0.26 and it confirms a below-blend estimate. Twelve-month momentum (-0.69) and relative momentum (-0.67) are among the weakest in the universe, and price is below its 10-month average. The only offset is mild mean reversion (+0.12) from the drawdown. The measured macro alignments are near zero, so the bearish tilt comes from price action, not from the macro mapping. That is consistent with the market beginning to price property-credit stress. I hedge the methods' direction downward: the final figure sits 0.8pp below the 9.10% auto-blend rather than at or above it, as a recession-analogue reading would suggest.

**Rationale.** Final estimate is 8.30%, a custom blend: inverse_gordon 50%, historical_erp 35%, regime_adjusted 15%, implied_erp_cape 0%. It lies inside the 5.29-13.34% range and is about 0.8pp below the auto-blend, similar in direction to our judge's past REIT markdown.

The treatment of each candidate:
- **implied_erp_cape:** excluded as structurally inapplicable, since GAAP earnings are distorted by depreciation (key consideration 2).
- **inverse_gordon:** the anchor, as the closest proxy for dividend yield plus NOI growth. I do not take its 5.29% at face value, because the full issuance haircut against GDP-only growth understates a sector that issues equity to buy assets.
- **historical_erp:** retained at a reduced weight. The long sample reflects a cheaper starting point and a different property mix (key consideration 4).
- **regime_adjusted:** trimmed to a small weight. Its 14-month, credibility-0.19 analogue reflects a recession in which REITs were a refuge, whereas this one is property- and credit-driven.

REITs are treated as levered real-asset equity, not a bond substitute (key consideration 1). That supports keeping a real equity premium over the 1.64% T-bill of roughly 6.7pp, but not the double-digit figures. Weak momentum and stressed financial conditions confirm the downward tilt. Confidence is low given 8pp of dispersion and only four applicable candidates.

The estimate is governed by config/ips.yaml, which is ratified. The narrative should therefore show header.ips_status as ratified.

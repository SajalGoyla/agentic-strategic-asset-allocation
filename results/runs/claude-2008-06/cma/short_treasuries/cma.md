# CMA — short_treasuries

**Expected return:** 2.77% (3y, nominal, arithmetic)  
**Volatility:** 1.85%  
**Confidence:** medium_high  
**Selection:** custom_blend — regime_adjusted 30%, yield_building_block 70%  
**Candidate range:** 2.66% to 3.23% (tight); -0.05pp vs. the auto-blend  
**Regime:** recession

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 3.23 | 0.18 | risk_free_pct +1.64, excess_return_pct +1.59, months +221.00 | +1.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield. |
| `regime_adjusted` | 3.04 | 0.25 | risk_free_pct +1.64, regime_excess_return_pct +1.90, unconditional_excess_return_pct +1.28, regime_months +14.00, credibility_weight +0.19 | After the 14 past months labelled recession, excess returns over the next 3 years averaged +1.90% a year (all months +1.28%); credibility weight 0.19, plus 1.64% T-bill. |
| `bl_equilibrium` | – | – | – | unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed) |
| `inverse_gordon` | – | – | – | unavailable: not applicable to fixed_income |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to fixed_income |
| `survey_consensus` | – | – | – | unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative) |
| `yield_building_block` | 2.66 | 0.80 | yield_pct +2.64, credit_loss_pct -0.00, variance_addback_pct +0.02 | 2.64% starting yield - 0.00% expected credit loss + 0.02% variance add-back (mean of DGS1, DGS2, DGS3). |
| `auto_blend` | 2.82 | 0.60 | weight:historical_erp +0.15, weight:regime_adjusted +0.20, weight:yield_building_block +0.65 | Confidence-weighted average of 3 methods: historical_erp 15%, regime_adjusted 20%, yield_building_block 65%. |

## Judgment

**Regime logic.** Stage 1 calls a recession with stagflationary pressure (medium confidence, recession probability 55-75%). For a 1-3 year Treasury sleeve, a recession usually brings further Fed easing and flight-to-quality demand. That gives a modest price gain on roughly 1.9 years of duration, which is why the regime-adjusted candidate sits above the starting yield. Two things limit how much that should count. First, energy-driven headline inflation constrains how far the Fed can cut from 2%, so the easing path is less certain than in a typical recession. Second, consideration 5 says reinvestment risk is the real exposure. Over a 3-year horizon, lower short rates mean coupons and maturities roll into lower yields, and that largely offsets the upfront price gain. The regime evidence is also thin: 14 recession months, already shrunk to a 0.19 credibility weight. So I give it a 30% tilt rather than letting it lead.

**Valuation context.** Carry is the return (consideration 1). The starting yield, the mean of DGS1, DGS2 and DGS3 at 2.64%, is the best single predictor of return over a horizon near duration, so yield_building_block anchors the estimate at 70%. Credit loss is zero and the variance add-back is trivial at 1.85% volatility. The curve slopes upward, with the T-bill at 1.64% and the 3-year near 2.9%, so roll-down is positive (consideration 4). That adds modestly beyond the averaged yield and is a second, structural reason to sit slightly above 2.66 rather than exactly on it. The yield_level signal (-0.56) says yields are low against their own history, which caps expected returns and argues against the historical candidate. I gave historical_erp zero weight. Its +1.59% excess return comes from 1990-2008, a period of secular yield decline whose capital gains cannot repeat from a 2.6% starting yield. It also embeds a term premium larger than today's curve offers.

**Signal alignment.** The composite is mildly bearish at -0.15, and the signals split by what they measure. The macro alignments are small positives (financial conditions +0.20, growth +0.12) and support the defensive-rally logic behind the regime tilt. Momentum (+0.37) and relative momentum (+0.22) mostly reflect the 2007-08 easing rally already banked in the 7.5% one-year return. That rally is past performance that lowered today's yield, not future return. The negative trend reading (-0.29) and the low yield level (-0.56) point the other way. Together they confirm that most of the rally is behind us and that carry from a low base is what remains. On balance the signals justify only a small move above the yield anchor, not a move toward the historical figure.

**Rationale.** Custom blend of 70% yield_building_block and 30% regime_adjusted gives 2.77%, inside the tight 2.66-3.23 range. It is slightly below the 2.82% auto-blend because historical_erp is excluded: it is backward-looking over a secular bond rally and redundant with the yield anchor. The estimate is essentially carry, plus a small allowance for positive roll-down and recession-driven easing, tempered by reinvestment risk over three years.

Downstream flag (consideration 2): against the 1.64% T-bill and 1.85% volatility, this implies an excess return of about 1.1pp and an ex-ante Sharpe near 0.6. That is likely the highest in the universe, because the term premium is small but volatility is tiny. It is arithmetically correct, but return-optimised portfolio-construction methods will crowd into this sleeve.

This sleeve is also a near-substitute for cash (consideration 3). Large combined weights in both are effectively one position with little independent diversification.

Confidence is medium-high: carry makes this one of the most reliable CMAs, but the recession easing path, and therefore reinvestment yields, is uncertain. Governing policy is config/ips.yaml, which is ratified.

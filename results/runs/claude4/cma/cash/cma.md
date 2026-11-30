# CMA — cash

**Expected return:** 3.67% (3y, nominal, arithmetic)  
**Volatility:** 0.62%  
**Confidence:** medium_high  
**Selection:** custom_blend — survey_consensus 35%, yield_building_block 65%  
**Candidate range:** 3.00% to 4.03% (tight); -0.11pp vs. the auto-blend  
**Regime:** expansion

## Candidates

| method | estimate % | confidence | components | rationale |
|---|---|---|---|---|
| `historical_erp` | 3.93 | 0.30 | risk_free_pct +4.03, excess_return_pct -0.10, months +441.00 | -0.10% mean excess return over T-bills across 441 months since 1990-01, plus the 4.03% T-bill yield. |
| `regime_adjusted` | 3.93 | 0.25 | risk_free_pct +4.03, regime_excess_return_pct -0.10, unconditional_excess_return_pct -0.09, regime_months +155.00, credibility_weight +0.72 | After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.10% a year (all months -0.09%); credibility weight 0.72, plus 4.03% T-bill. |
| `bl_equilibrium` | 4.03 | 0.40 | risk_free_pct +4.03, implied_excess_return_pct +0.00, market_weight_pct +2.81, risk_aversion +2.50 | Equilibrium excess return +0.00% at a 2.8% market weight and risk aversion 2.50, plus 4.03% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-10-01), a proxy for asset-class size. |
| `inverse_gordon` | – | – | – | unavailable: not applicable to cash |
| `implied_erp_cape` | – | – | – | unavailable: not applicable to cash |
| `survey_consensus` | 3.00 | 0.50 | survey_pct +3.00, variance_addback_pct +0.00 | SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back. |
| `yield_building_block` | 4.03 | 0.80 | yield_pct +4.03, credit_loss_pct -0.00, variance_addback_pct +0.00 | 4.03% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3). |
| `auto_blend` | 3.78 | 0.53 | weight:historical_erp +0.13, weight:regime_adjusted +0.11, weight:bl_equilibrium +0.18, weight:survey_consensus +0.22, weight:yield_building_block +0.36 | Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%. |

## Judgment

**Regime logic.** For cash the regime matters only through the policy path. There is no risk premium to tilt toward. The stage-1 read is marginal expansion at the late-cycle boundary, at low confidence (0.35), with a 20-30% recession probability and sticky above-trend inflation. That argues for some easing from today's 4.03% bill yield over three years, because late-cycle and recession-risk states historically end in cuts. Sticky inflation caps how far and how fast that easing can go. Exhibit 4's late-cycle and recession tilts (toward regime-adjusted and Black-Litterman) do not carry over here. For cash those two methods are the T-bill restated, so tilting toward them would simply anchor on today's yield. I express the regime view as a partial pull from the spot yield toward the long-run bill expectation instead: roughly two-thirds spot, one-third long-run anchor. That fits a 3-year horizon in which some, but not all, normalisation happens.

**Valuation context.** The valuation lens for cash is the policy path (DTB3, DGS1MO, DFF), and the yield_level signal (+0.57) shows the starting bill yield is high against its own history. Key consideration 2 rules out quoting that spot yield as the 3-year CMA. The CMA has to be the expected average overnight rate over the horizon. Three candidates are not independent evidence: historical_erp, regime_adjusted and bl_equilibrium each equal the 4.03% T-bill plus a near-zero 'excess return'. The -0.10% historical excess is ETF fee and tracking drag, not a premium, and BL's equilibrium excess is mechanically zero. Weighting them alongside yield_building_block would count the spot yield three or four times. That is why the auto-blend (3.78%) puts about 78% effective weight on 4.03%. I set all three to zero weight. The only forward-looking counterweight is the SPF BILL10 at 3.00%, which is a 10-year average, longer than our 3-year horizon. Because the near years sit closer to today's rate, it overstates the decline for a 3-year window, which is why it gets 35% rather than half. The tight 1.03pp spread is horizon mismatch between spot and long-run anchors, not a data error.

**Signal alignment.** The composite signal is +0.24. Its strongest positive inputs are yield_level (+0.57), momentum and trend, and these describe the current high carry rather than the forward path. Momentum and trend in a bill index are simply accrued yield, so they confirm that today's rate is high but say nothing about where it averages. Mean_reversion at -0.73 flags that the 36-month return (4.45%) is stretched relative to history, which is consistent with rates drifting lower. Regime_fit (-0.28) also points to below-average cash returns in expansion months. Monetary_policy_alignment (+0.14) is mildly supportive of cash holding up. Net, the signals support keeping the estimate close to the spot yield but not at it. That matches a blend tilted toward yield_building_block with a minority weight on the long-run survey anchor. I hedge against the carry signals rather than extrapolating them.

**Rationale.** Final estimate: 3.67%, from a custom blend of 65% yield_building_block (4.03%) and 35% survey_consensus (3.00%). It sits inside the [3.00, 4.03] range, below the auto-blend's 3.78%.

Why this blend:
- Cash's CMA is the expected average overnight rate over three years (key consideration 2), not today's bill yield and not a premium.
- The two genuinely distinct inputs are the spot yield and the long-run bill expectation. Historical, regime-adjusted and BL are T-bill restatements and were excluded to avoid triple-counting 4.03%.
- With late-cycle risk and some easing likely but bounded by sticky inflation, a roughly two-thirds/one-third pull from spot toward the 10-year anchor is a modest, defensible adjustment rather than a large call.

Consequences to flag:
- **Risk-free rate for the whole pipeline (key consideration 1).** Under decision 38 this 3.67% becomes the Sharpe denominator for all 18 assets. Moving it from 3.78% to 3.67% slightly raises every risky asset's implied Sharpe. The adjustment was kept small for that reason.
- **Volatility floor (key consideration 3).** Cash's 0.62% volatility is the universe floor. Variance-minimising PC methods will gravitate to it absent IPS floors, regardless of this CMA.
- **IPS return objective (key consideration 4).** At 3.67% nominal, cash cannot clear CPI + 3% in any ordinary state, so heavy cash allocations will miss the return objective by construction.
- **Role (key consideration 5).** Its case rests on liquidity and optionality as the funding account, which no expected-return figure captures.

The governing IPS (config/ips.yaml) is ratified per the run header. No flow or positioning view is claimed, because runtime web search is not available (decision 26).

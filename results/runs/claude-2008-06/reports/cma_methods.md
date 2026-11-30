# CMA method candidates as of 2008-06-30

Arithmetic expected annual return, nominal, percent; 3-year horizon. A dash means the method does not apply or lacks data (reasons below). Current regime: recession; Black-Litterman risk aversion: n/a.

| Asset | Vol | Hist | Regime | BL | Gordon | CAPE | Survey | Yield | Blend | Range |
|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 13.6 | 8.0 | 6.9 | - | 11.7 | 7.7 | 7.4 | - | 8.6 | 6.9-11.7 |
| us_small_cap | 17.8 | 9.0 | 9.9 | - | 7.5 | 9.9 | - | - | 9.0 | 7.5-9.9 |
| us_value | 13.1 | 8.9 | 9.1 | - | 11.5 | 11.5 | - | - | 10.3 | 8.9-11.5 |
| us_growth | 16.6 | 7.6 | 5.0 | - | 10.1 | 8.3 | - | - | 7.8 | 5.0-10.1 |
| intl_developed | 13.9 | 5.3 | 6.7 | - | 9.5 | 10.4 | - | - | 7.9 | 5.3-10.4 |
| emerging_markets | 23.5 | 12.0 | 12.1 | - | 10.3 | 10.7 | - | - | 11.3 | 10.3-12.1 |
| short_treasuries | 1.9 | 3.2 | 3.0 | - | - | - | - | 2.7 | 2.8 | 2.7-3.2 |
| intermediate_treasuries | 6.1 | 5.0 | 5.1 | - | - | - | 5.2 | 4.0 | 4.6 | 4.0-5.2 |
| long_treasuries | 9.5 | 5.7 | 6.2 | - | - | - | - | 5.0 | 5.4 | 5.0-6.2 |
| ig_corporates | 5.2 | 4.2 | 4.5 | - | - | - | - | 5.9 | 5.2 | 4.2-5.9 |
| hy_corporates | 5.5 | 5.1 | 4.4 | - | - | - | - | 7.9 | 6.5 | 4.4-7.9 |
| intl_sovereigns | 7.6 | 5.3 | 4.6 | - | - | - | - | 3.9 | 4.4 | 3.9-5.3 |
| intl_corporates | 7.6 | 5.2 | 4.6 | - | - | - | - | - | 4.9 | 4.6-5.2 |
| usd_em_debt | 16.4 | 11.3 | 13.0 | - | - | - | - | - | 12.4 | 11.3-13.0 |
| reits | 14.0 | 10.4 | 13.3 | - | 5.3 | 6.7 | - | - | 9.1 | 5.3-13.3 |
| gold | 18.3 | 3.2 | 6.8 | - | - | - | - | - | 5.2 | 3.2-6.8 |
| commodities | 19.1 | 6.4 | 10.0 | - | - | - | - | - | 8.5 | 6.4-10.0 |
| cash | 0.5 | 1.6 | 1.6 | - | - | - | 4.0 | 1.6 | 2.3 | 1.6-4.0 |

## Rationales

### us_large_cap

- **historical_erp** 7.97% (confidence 0.31): +6.33% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 6.89% (confidence 0.40): After the 14 past months labelled recession, excess returns over the next 3 years averaged +3.66% a year (all months +5.62%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** 11.74% (confidence 0.60): 1.82% dividends +2.77% net buybacks + 2.8% real growth + 2.5% inflation +0.97% valuation change + 0.93% variance add-back (net payout from WRDS 2008-05; CAPE 23.4 reverting to 25.7 over 10y).
- **implied_erp_cape** 7.71% (confidence 0.50): 4.28% real earnings yield (1/CAPE, CAPE 23.4) + 2.5% expected inflation + 0.93% variance add-back.
- **survey_consensus** 7.43% (confidence 0.50): SPF median STOCK10 6.50% a year over 10 years + 0.93% variance add-back.
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 8.59% (confidence 0.48): Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 17%, inverse_gordon 26%, implied_erp_cape 22%, survey_consensus 22%.

### us_small_cap

- **historical_erp** 8.99% (confidence 0.31): +7.35% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 9.86% (confidence 0.40): After the 14 past months labelled recession, excess returns over the next 3 years averaged +11.42% a year (all months +7.47%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** 7.46% (confidence 0.42): 1.62% dividends -0.99% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 1.58% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0).
- **implied_erp_cape** 9.90% (confidence 0.35): 5.82% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 1.58% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 9.01% (confidence 0.37): Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 27%, inverse_gordon 28%, implied_erp_cape 24%.

### us_value

- **historical_erp** 8.93% (confidence 0.31): +7.29% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 9.08% (confidence 0.40): After the 14 past months labelled recession, excess returns over the next 3 years averaged +7.06% a year (all months +7.53%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** 11.55% (confidence 0.42): 2.54% dividends +2.91% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 0.85% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0).
- **implied_erp_cape** 11.53% (confidence 0.35): 8.18% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 0.85% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 10.33% (confidence 0.37): Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 27%, inverse_gordon 28%, implied_erp_cape 24%.

### us_growth

- **historical_erp** 7.61% (confidence 0.31): +5.97% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 5.03% (confidence 0.40): After the 14 past months labelled recession, excess returns over the next 3 years averaged +1.40% a year (all months +3.86%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** 10.07% (confidence 0.42): 1.11% dividends +2.33% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 1.38% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0).
- **implied_erp_cape** 8.25% (confidence 0.35): 4.37% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 1.38% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 7.77% (confidence 0.37): Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 27%, inverse_gordon 28%, implied_erp_cape 24%.

### intl_developed

- **historical_erp** 5.30% (confidence 0.31): +3.66% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 6.67% (confidence 0.40): After the 14 past months labelled recession, excess returns over the next 3 years averaged +7.63% a year (all months +4.42%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** 9.47% (confidence 0.29): 3.26% dividends +0.00% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 0.96% variance add-back (dividends from WRDS 2008-05; no buyback data; no long valuation history, drift 0).
- **implied_erp_cape** 10.44% (confidence 0.35): 6.98% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 0.96% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 7.95% (confidence 0.34): Confidence-weighted average of 4 methods: historical_erp 23%, regime_adjusted 30%, inverse_gordon 22%, implied_erp_cape 26%.

### emerging_markets

- **historical_erp** 11.99% (confidence 0.31): +10.35% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 12.13% (confidence 0.40): After the 14 past months labelled recession, excess returns over the next 3 years averaged +18.05% a year (all months +8.73%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** 10.32% (confidence 0.29): 2.31% dividends +0.00% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 2.76% variance add-back (dividends from WRDS 2008-05; no buyback data; no long valuation history, drift 0).
- **implied_erp_cape** 10.75% (confidence 0.35): 5.49% real earnings yield (aggregate earnings yield from WRDS 2008-05) + 2.5% expected inflation + 2.76% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 11.35% (confidence 0.34): Confidence-weighted average of 4 methods: historical_erp 23%, regime_adjusted 30%, inverse_gordon 22%, implied_erp_cape 26%.

### short_treasuries

- **historical_erp** 3.23% (confidence 0.18): +1.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 3.04% (confidence 0.25): After the 14 past months labelled recession, excess returns over the next 3 years averaged +1.90% a year (all months +1.28%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 2.66% (confidence 0.80): 2.64% starting yield - 0.00% expected credit loss + 0.02% variance add-back (mean of DGS1, DGS2, DGS3).
- **auto_blend** 2.82% (confidence 0.60): Confidence-weighted average of 3 methods: historical_erp 15%, regime_adjusted 20%, yield_building_block 65%.

### intermediate_treasuries

- **historical_erp** 5.01% (confidence 0.18): +3.37% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 5.07% (confidence 0.25): After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.13% a year (all months +3.03%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** 5.19% (confidence 0.50): SPF median BOND10 5.00% a year over 10 years + 0.19% variance add-back.
- **yield_building_block** 3.99% (confidence 0.80): 3.81% starting yield - 0.00% expected credit loss + 0.19% variance add-back (mean of DGS7, DGS10).
- **auto_blend** 4.60% (confidence 0.57): Confidence-weighted average of 4 methods: historical_erp 11%, regime_adjusted 14%, survey_consensus 29%, yield_building_block 46%.

### long_treasuries

- **historical_erp** 5.70% (confidence 0.18): +4.06% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 6.22% (confidence 0.25): After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.89% a year (all months +4.27%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 5.01% (confidence 0.80): 4.55% starting yield - 0.00% expected credit loss + 0.45% variance add-back (mean of DGS20, DGS30).
- **auto_blend** 5.36% (confidence 0.60): Confidence-weighted average of 3 methods: historical_erp 15%, regime_adjusted 20%, yield_building_block 65%.

### ig_corporates

- **historical_erp** 4.23% (confidence 0.18): +2.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 4.46% (confidence 0.25): After the 14 past months labelled recession, excess returns over the next 3 years averaged +5.03% a year (all months +2.30%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 5.90% (confidence 0.56): 5.86% starting yield - 0.10% expected credit loss + 0.14% variance add-back (mean of wrds:investment_grade; proxy yield).
- **auto_blend** 5.23% (confidence 0.41): Confidence-weighted average of 3 methods: historical_erp 19%, regime_adjusted 25%, yield_building_block 56%.

### hy_corporates

- **historical_erp** 5.12% (confidence 0.18): +3.48% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 4.42% (confidence 0.25): After the 14 past months labelled recession, excess returns over the next 3 years averaged +4.88% a year (all months +2.29%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 7.92% (confidence 0.56): 10.27% starting yield - 2.50% expected credit loss + 0.15% variance add-back (mean of wrds:high_yield; proxy yield).
- **auto_blend** 6.52% (confidence 0.41): Confidence-weighted average of 3 methods: historical_erp 19%, regime_adjusted 25%, yield_building_block 56%.

### intl_sovereigns

- **historical_erp** 5.26% (confidence 0.18): +3.62% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 4.65% (confidence 0.25): After the 14 past months labelled recession, excess returns over the next 3 years averaged +8.90% a year (all months +1.63%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 3.93% (confidence 0.48): 3.64% starting yield - 0.00% expected credit loss + 0.29% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding).
- **auto_blend** 4.39% (confidence 0.36): Confidence-weighted average of 3 methods: historical_erp 20%, regime_adjusted 27%, yield_building_block 53%.

### intl_corporates

- **historical_erp** 5.23% (confidence 0.18): +3.59% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 4.64% (confidence 0.25): After the 14 past months labelled recession, excess returns over the next 3 years averaged +8.90% a year (all months +1.63%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: BAMLC0A0CM has no observation by 2008-06-30
- **auto_blend** 4.89% (confidence 0.22): Confidence-weighted average of 2 methods: historical_erp 42%, regime_adjusted 58%.

### usd_em_debt

- **historical_erp** 11.31% (confidence 0.15): +9.67% mean excess return over T-bills across 180 months since 1993-06, plus the 1.64% T-bill yield.
- **regime_adjusted** 13.02% (confidence 0.25): After the 14 past months labelled recession, excess returns over the next 3 years averaged +13.31% a year (all months +10.92%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: BAMLEMCBPIEY has no observation by 2008-06-30
- **auto_blend** 12.38% (confidence 0.21): Confidence-weighted average of 2 methods: historical_erp 37%, regime_adjusted 62%.

### reits

- **historical_erp** 10.45% (confidence 0.31): +8.81% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 13.34% (confidence 0.40): After the 14 past months labelled recession, excess returns over the next 3 years averaged +16.66% a year (all months +10.54%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** 5.29% (confidence 0.42): 4.35% dividends -5.28% net buybacks + 2.8% real growth + 2.5% inflation +0.00% valuation change + 0.98% variance add-back (net payout from WRDS 2008-05; no long valuation history, drift 0).
- **implied_erp_cape** 6.68% (confidence 0.21): 3.20% real earnings yield (aggregate earnings yield from WRDS 2008-05; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 0.98% variance add-back.
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 9.10% (confidence 0.36): Confidence-weighted average of 4 methods: historical_erp 23%, regime_adjusted 30%, inverse_gordon 31%, implied_erp_cape 16%.

### gold

- **historical_erp** 3.21% (confidence 0.31): +1.57% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 6.76% (confidence 0.40): After the 14 past months labelled recession, excess returns over the next 3 years averaged +12.00% a year (all months +3.51%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 5.22% (confidence 0.36): Confidence-weighted average of 2 methods: historical_erp 43%, regime_adjusted 57%.

### commodities

- **historical_erp** 6.41% (confidence 0.31): +4.77% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 10.03% (confidence 0.40): After the 14 past months labelled recession, excess returns over the next 3 years averaged +12.53% a year (all months +7.42%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 8.46% (confidence 0.36): Confidence-weighted average of 2 methods: historical_erp 43%, regime_adjusted 57%.

### cash

- **historical_erp** 1.56% (confidence 0.18): -0.08% mean excess return over T-bills across 221 months since 1990-01, plus the 1.64% T-bill yield.
- **regime_adjusted** 1.58% (confidence 0.25): After the 14 past months labelled recession, excess returns over the next 3 years averaged -0.04% a year (all months -0.06%); credibility weight 0.19, plus 1.64% T-bill.
- **bl_equilibrium** unavailable: no market sizes for all 18 ETFs by 2008-06-30 (no fund snapshot, and CRSP has them all only once the last ETF listed)
- **inverse_gordon** unavailable: not applicable to cash
- **implied_erp_cape** unavailable: not applicable to cash
- **survey_consensus** 4.00% (confidence 0.50): SPF median BILL10 4.00% a year over 10 years + 0.00% variance add-back.
- **yield_building_block** 1.64% (confidence 0.80): 1.64% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3).
- **auto_blend** 2.30% (confidence 0.57): Confidence-weighted average of 4 methods: historical_erp 11%, regime_adjusted 14%, survey_consensus 29%, yield_building_block 46%.

Method definitions and caveats: `src/saa/skills/cma_methods/SKILL.md`.

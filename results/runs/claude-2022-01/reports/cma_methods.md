# CMA method candidates as of 2022-01-31

Arithmetic expected annual return, nominal, percent; 3-year horizon. A dash means the method does not apply or lacks data (reasons below). Current regime: late_cycle; Black-Litterman risk aversion: 2.50.

| Asset | Vol | Hist | Regime | BL | Gordon | CAPE | Survey | Yield | Blend | Range |
|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 14.6 | 8.8 | 6.7 | 4.4 | 3.8 | 6.2 | 6.1 | - | 6.0 | 3.8-8.8 |
| us_small_cap | 19.2 | 9.2 | 7.3 | 5.1 | 4.3 | - | - | - | 6.6 | 4.3-9.2 |
| us_value | 14.8 | 8.3 | 6.1 | 4.3 | 8.7 | 6.4 | - | - | 6.8 | 4.3-8.7 |
| us_growth | 16.5 | 9.7 | 7.3 | 4.7 | 7.6 | 5.8 | - | - | 7.2 | 4.7-9.7 |
| intl_developed | 16.1 | 4.2 | 3.1 | 4.3 | 8.6 | 6.8 | - | - | 5.1 | 3.1-8.6 |
| emerging_markets | 22.8 | 7.8 | 6.7 | 5.5 | 9.4 | 9.6 | - | - | 7.7 | 5.5-9.6 |
| short_treasuries | 1.6 | 1.5 | 1.4 | 0.1 | - | - | - | 1.1 | 1.0 | 0.1-1.5 |
| intermediate_treasuries | 6.2 | 3.8 | 3.8 | -0.0 | - | - | 3.0 | 1.9 | 2.3 | -0.0-3.8 |
| long_treasuries | 11.9 | 5.5 | 5.4 | -0.2 | - | - | - | 2.8 | 2.9 | -0.2-5.5 |
| ig_corporates | 6.5 | 4.0 | 3.7 | 0.9 | - | - | - | 2.5 | 2.6 | 0.9-4.0 |
| hy_corporates | 8.5 | 4.6 | 3.6 | 2.0 | - | - | - | 1.8 | 2.7 | 1.8-4.6 |
| intl_sovereigns | 7.9 | 2.8 | 2.3 | 1.0 | - | - | - | 0.8 | 1.5 | 0.8-2.8 |
| intl_corporates | 8.6 | 3.4 | 2.7 | 1.4 | - | - | - | - | 2.3 | 1.4-3.4 |
| usd_em_debt | 14.5 | 7.9 | 8.1 | 2.8 | - | - | - | - | 5.8 | 2.8-8.1 |
| reits | 19.0 | 9.8 | 7.8 | 3.9 | 7.6 | 4.9 | - | - | 7.2 | 3.9-9.8 |
| gold | 17.9 | 3.6 | 6.1 | 1.2 | - | - | - | - | 3.7 | 1.2-6.1 |
| commodities | 19.5 | 1.6 | 1.9 | 2.3 | - | - | - | - | 1.9 | 1.6-2.3 |
| cash | 0.6 | 0.1 | 0.1 | 0.2 | - | - | 1.8 | 0.2 | 0.5 | 0.1-1.8 |

## Rationales

### us_large_cap

- **historical_erp** 8.83% (confidence 0.50): +8.64% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 6.65% (confidence 0.40): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +5.69% a year (all months +7.60%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 4.44% (confidence 0.40): Equilibrium excess return +4.25% at a 44.8% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** 3.85% (confidence 0.60): 1.13% dividends +0.84% net buybacks + 2.2% real growth + 2.5% inflation -3.98% valuation change + 1.07% variance add-back (net payout from WRDS 2021-12; CAPE 38.6 reverting to 25.7 over 10y).
- **implied_erp_cape** 6.21% (confidence 0.50): 2.59% real earnings yield (1/CAPE, CAPE 38.6) + 2.5% expected inflation + 1.07% variance add-back.
- **survey_consensus** 6.07% (confidence 0.50): SPF median STOCK10 5.00% a year over 10 years + 1.07% variance add-back.
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 5.96% (confidence 0.49): Confidence-weighted average of 6 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 14%, inverse_gordon 21%, implied_erp_cape 17%, survey_consensus 17%.

### us_small_cap

- **historical_erp** 9.16% (confidence 0.50): +8.97% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 7.29% (confidence 0.40): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.33% a year (all months +8.23%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 5.06% (confidence 0.40): Equilibrium excess return +4.87% at a 6.8% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** 4.30% (confidence 0.42): 0.95% dividends -3.30% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.84% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0).
- **implied_erp_cape** unavailable: aggregate earnings are negative (WRDS 2021-12) and there is no fund snapshot
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 6.58% (confidence 0.43): Confidence-weighted average of 4 methods: historical_erp 29%, regime_adjusted 23%, bl_equilibrium 23%, inverse_gordon 24%.

### us_value

- **historical_erp** 8.25% (confidence 0.50): +8.06% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 6.10% (confidence 0.40): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +5.07% a year (all months +7.14%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 4.26% (confidence 0.40): Equilibrium excess return +4.07% at a 5.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** 8.66% (confidence 0.42): 1.81% dividends +0.95% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.10% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0).
- **implied_erp_cape** 6.35% (confidence 0.35): 2.70% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 1.10% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 6.83% (confidence 0.42): Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%.

### us_growth

- **historical_erp** 9.68% (confidence 0.50): +9.49% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 7.28% (confidence 0.40): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.39% a year (all months +8.13%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 4.66% (confidence 0.40): Equilibrium excess return +4.47% at a 7.8% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** 7.59% (confidence 0.42): 0.75% dividends +0.68% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.36% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0).
- **implied_erp_cape** 5.76% (confidence 0.35): 1.85% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 1.36% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 7.16% (confidence 0.42): Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%.

### intl_developed

- **historical_erp** 4.19% (confidence 0.50): +4.00% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 3.05% (confidence 0.40): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +2.11% a year (all months +3.96%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 4.29% (confidence 0.40): Equilibrium excess return +4.10% at a 5.6% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** 8.63% (confidence 0.29): 2.54% dividends +0.00% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.29% variance add-back (dividends from WRDS 2021-12; no buyback data; no long valuation history, drift 0).
- **implied_erp_cape** 6.83% (confidence 0.35): 2.98% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 1.29% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 5.12% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### emerging_markets

- **historical_erp** 7.75% (confidence 0.50): +7.56% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 6.73% (confidence 0.40): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.43% a year (all months +6.70%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 5.52% (confidence 0.40): Equilibrium excess return +5.33% at a 2.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** 9.39% (confidence 0.29): 2.00% dividends +0.00% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 2.59% variance add-back (dividends from WRDS 2021-12; no buyback data; no long valuation history, drift 0).
- **implied_erp_cape** 9.60% (confidence 0.35): 4.45% real earnings yield (aggregate earnings yield from WRDS 2021-12) + 2.5% expected inflation + 2.59% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 7.66% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### short_treasuries

- **historical_erp** 1.46% (confidence 0.30): +1.27% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 1.43% (confidence 0.25): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +1.32% a year (all months +1.12%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 0.12% (confidence 0.40): Equilibrium excess return -0.07% at a 2.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 1.11% (confidence 0.80): 1.09% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3).
- **auto_blend** 0.99% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### intermediate_treasuries

- **historical_erp** 3.79% (confidence 0.30): +3.60% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 3.75% (confidence 0.25): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +3.49% a year (all months +3.67%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** -0.01% (confidence 0.40): Equilibrium excess return -0.20% at a 1.7% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** 2.99% (confidence 0.50): SPF median BOND10 2.80% a year over 10 years + 0.19% variance add-back.
- **yield_building_block** 1.95% (confidence 0.80): 1.76% starting yield - 0.00% expected credit loss + 0.19% variance add-back (mean of DGS7, DGS10).
- **auto_blend** 2.28% (confidence 0.53): Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%.

### long_treasuries

- **historical_erp** 5.48% (confidence 0.30): +5.29% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 5.37% (confidence 0.25): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +4.85% a year (all months +5.68%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** -0.23% (confidence 0.40): Equilibrium excess return -0.42% at a 1.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 2.81% (confidence 0.80): 2.10% starting yield - 0.00% expected credit loss + 0.71% variance add-back (mean of DGS20, DGS30).
- **auto_blend** 2.94% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### ig_corporates

- **historical_erp** 3.98% (confidence 0.30): +3.79% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 3.66% (confidence 0.25): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +3.25% a year (all months +3.78%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 0.92% (confidence 0.40): Equilibrium excess return +0.73% at a 3.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 2.46% (confidence 0.56): 2.35% starting yield - 0.10% expected credit loss + 0.21% variance add-back (mean of wrds:investment_grade; proxy yield).
- **auto_blend** 2.56% (confidence 0.41): Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%.

### hy_corporates

- **historical_erp** 4.55% (confidence 0.30): +4.36% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 3.64% (confidence 0.25): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +3.19% a year (all months +3.84%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 1.97% (confidence 0.40): Equilibrium excess return +1.78% at a 2.1% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 1.82% (confidence 0.56): 3.96% starting yield - 2.50% expected credit loss + 0.36% variance add-back (mean of wrds:high_yield; proxy yield).
- **auto_blend** 2.71% (confidence 0.41): Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%.

### intl_sovereigns

- **historical_erp** 2.80% (confidence 0.30): +2.61% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 2.28% (confidence 0.25): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +2.28% a year (all months +1.81%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 1.02% (confidence 0.40): Equilibrium excess return +0.83% at a 0.1% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 0.80% (confidence 0.48): 0.49% starting yield - 0.00% expected credit loss + 0.31% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding).
- **auto_blend** 1.54% (confidence 0.38): Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%.

### intl_corporates

- **historical_erp** 3.38% (confidence 0.30): +3.20% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 2.68% (confidence 0.25): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +2.55% a year (all months +2.41%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 1.36% (confidence 0.40): Equilibrium excess return +1.17% at a 0.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: BAMLC0A0CM has no observation by 2022-01-31
- **auto_blend** 2.35% (confidence 0.33): Confidence-weighted average of 3 methods: historical_erp 32%, regime_adjusted 26%, bl_equilibrium 42%.

### usd_em_debt

- **historical_erp** 7.91% (confidence 0.29): +7.72% mean excess return over T-bills across 343 months since 1993-06, plus the 0.19% T-bill yield.
- **regime_adjusted** 8.14% (confidence 0.25): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +7.98% a year (all months +7.90%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 2.76% (confidence 0.40): Equilibrium excess return +2.57% at a 2.0% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: BAMLEMCBPIEY has no observation by 2022-01-31
- **auto_blend** 5.77% (confidence 0.33): Confidence-weighted average of 3 methods: historical_erp 31%, regime_adjusted 27%, bl_equilibrium 43%.

### reits

- **historical_erp** 9.83% (confidence 0.50): +9.64% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 7.79% (confidence 0.40): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.43% a year (all months +9.31%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 3.90% (confidence 0.40): Equilibrium excess return +3.71% at a 4.9% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** 7.63% (confidence 0.42): 2.38% dividends -1.36% net buybacks + 2.2% real growth + 2.5% inflation +0.00% valuation change + 1.80% variance add-back (net payout from WRDS 2021-12; no long valuation history, drift 0).
- **implied_erp_cape** 4.92% (confidence 0.21): 0.57% real earnings yield (aggregate earnings yield from WRDS 2021-12; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back.
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 7.16% (confidence 0.41): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 22%, implied_erp_cape 11%.

### gold

- **historical_erp** 3.62% (confidence 0.50): +3.43% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 6.13% (confidence 0.40): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +6.16% a year (all months +5.60%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 1.24% (confidence 0.40): Equilibrium excess return +1.04% at a 5.7% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 3.66% (confidence 0.44): Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%.

### commodities

- **historical_erp** 1.63% (confidence 0.50): +1.44% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 1.88% (confidence 0.40): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged +1.57% a year (all months +1.86%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 2.33% (confidence 0.40): Equilibrium excess return +2.14% at a 0.3% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 1.92% (confidence 0.44): Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%.

### cash

- **historical_erp** 0.10% (confidence 0.30): -0.09% mean excess return over T-bills across 384 months since 1990-01, plus the 0.19% T-bill yield.
- **regime_adjusted** 0.13% (confidence 0.25): After the 88 past months labelled late_cycle, excess returns over the next 3 years averaged -0.05% a year (all months -0.08%); credibility weight 0.59, plus 0.19% T-bill.
- **bl_equilibrium** 0.19% (confidence 0.40): Equilibrium excess return -0.00% at a 1.3% market weight and risk aversion 2.50, plus 0.19% T-bill. Weights are ETF sizes (CRSP market value, 2021-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to cash
- **implied_erp_cape** unavailable: not applicable to cash
- **survey_consensus** 1.75% (confidence 0.50): SPF median BILL10 1.75% a year over 10 years + 0.00% variance add-back.
- **yield_building_block** 0.19% (confidence 0.80): 0.19% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3).
- **auto_blend** 0.52% (confidence 0.53): Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%.

Method definitions and caveats: `src/saa/skills/cma_methods/SKILL.md`.

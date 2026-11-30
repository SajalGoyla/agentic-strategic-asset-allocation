# CMA method candidates as of 2020-01-31

Arithmetic expected annual return, nominal, percent; 3-year horizon. A dash means the method does not apply or lacks data (reasons below). Current regime: expansion; Black-Litterman risk aversion: 2.50.

| Asset | Vol | Hist | Regime | BL | Gordon | CAPE | Survey | Yield | Blend | Range |
|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 14.2 | 9.2 | 9.4 | 5.4 | 8.0 | 6.6 | 6.4 | - | 7.5 | 5.4-9.4 |
| us_small_cap | 18.6 | 9.8 | 9.3 | 6.0 | 5.8 | 5.7 | - | - | 7.5 | 5.7-9.8 |
| us_value | 14.2 | 9.2 | 9.3 | 5.2 | 9.9 | 8.9 | - | - | 8.5 | 5.2-9.9 |
| us_growth | 16.1 | 9.6 | 9.4 | 5.6 | 9.2 | 6.8 | - | - | 8.3 | 5.6-9.6 |
| intl_developed | 15.9 | 5.1 | 5.1 | 5.4 | 8.6 | 9.5 | - | - | 6.5 | 5.1-9.5 |
| emerging_markets | 23.0 | 9.1 | 5.7 | 6.8 | 8.8 | 11.5 | - | - | 8.3 | 5.7-11.5 |
| short_treasuries | 1.6 | 2.8 | 2.5 | 1.5 | - | - | - | 1.4 | 1.8 | 1.4-2.8 |
| intermediate_treasuries | 6.2 | 5.2 | 4.4 | 1.4 | - | - | 3.7 | 1.7 | 2.9 | 1.4-5.2 |
| long_treasuries | 11.8 | 6.7 | 6.3 | 1.2 | - | - | - | 2.7 | 3.6 | 1.2-6.7 |
| ig_corporates | 6.4 | 5.3 | 4.3 | 2.2 | - | - | - | 2.9 | 3.4 | 2.2-5.3 |
| hy_corporates | 8.5 | 5.9 | 4.4 | 3.2 | - | - | - | 3.6 | 4.1 | 3.2-5.9 |
| intl_sovereigns | 8.0 | 4.3 | 1.6 | 2.4 | - | - | - | 0.7 | 2.1 | 0.7-4.3 |
| intl_corporates | 8.5 | 4.8 | 2.4 | 2.6 | - | - | - | - | 3.2 | 2.4-4.8 |
| usd_em_debt | 14.5 | 9.7 | 8.5 | 4.0 | - | - | - | - | 6.9 | 4.0-9.7 |
| reits | 18.8 | 10.7 | 9.4 | 4.9 | 8.1 | 6.9 | - | - | 8.2 | 4.9-10.7 |
| gold | 18.1 | 4.5 | 3.1 | 2.6 | - | - | - | - | 3.5 | 2.6-4.5 |
| commodities | 19.1 | 2.0 | 1.2 | 3.4 | - | - | - | - | 2.2 | 1.2-3.4 |
| cash | 0.6 | 1.4 | 1.4 | 1.5 | - | - | 2.7 | 1.5 | 1.8 | 1.4-2.7 |

## Rationales

### us_large_cap

- **historical_erp** 9.23% (confidence 0.50): +7.69% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 9.42% (confidence 0.40): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +8.26% a year (all months +7.04%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 5.40% (confidence 0.40): Equilibrium excess return +3.86% at a 40.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** 7.98% (confidence 0.60): 1.69% dividends +2.69% net buybacks + 2.0% real growth + 2.2% inflation -1.59% valuation change + 1.01% variance add-back (net payout from WRDS 2019-12; CAPE 29.8 reverting to 25.4 over 10y).
- **implied_erp_cape** 6.56% (confidence 0.50): 3.35% real earnings yield (1/CAPE, CAPE 29.8) + 2.2% expected inflation + 1.01% variance add-back.
- **survey_consensus** 6.36% (confidence 0.50): SPF median STOCK10 5.35% a year over 10 years + 1.01% variance add-back.
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 7.51% (confidence 0.49): Confidence-weighted average of 6 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 14%, inverse_gordon 21%, implied_erp_cape 17%, survey_consensus 17%.

### us_small_cap

- **historical_erp** 9.82% (confidence 0.50): +8.28% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 9.26% (confidence 0.40): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +7.54% a year (all months +8.11%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 5.96% (confidence 0.40): Equilibrium excess return +4.42% at a 6.4% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** 5.76% (confidence 0.42): 1.27% dividends -1.43% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.73% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0).
- **implied_erp_cape** 5.75% (confidence 0.35): 1.82% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.73% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 7.46% (confidence 0.42): Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%.

### us_value

- **historical_erp** 9.16% (confidence 0.50): +7.62% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 9.25% (confidence 0.40): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +7.98% a year (all months +7.13%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 5.21% (confidence 0.40): Equilibrium excess return +3.67% at a 5.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** 9.89% (confidence 0.42): 2.23% dividends +2.47% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.01% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0).
- **implied_erp_cape** 8.88% (confidence 0.35): 5.67% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.01% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 8.52% (confidence 0.42): Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%.

### us_growth

- **historical_erp** 9.64% (confidence 0.50): +8.10% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 9.42% (confidence 0.40): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +8.27% a year (all months +7.03%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 5.62% (confidence 0.40): Equilibrium excess return +4.08% at a 6.5% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** 9.23% (confidence 0.42): 1.27% dividends +2.49% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.29% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0).
- **implied_erp_cape** 6.77% (confidence 0.35): 3.28% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.29% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 8.25% (confidence 0.42): Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%.

### intl_developed

- **historical_erp** 5.10% (confidence 0.50): +3.56% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 5.13% (confidence 0.40): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +3.44% a year (all months +3.91%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 5.42% (confidence 0.40): Equilibrium excess return +3.88% at a 8.5% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** 8.57% (confidence 0.29): 3.12% dividends +0.00% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.26% variance add-back (dividends from WRDS 2019-12; no buyback data; no long valuation history, drift 0).
- **implied_erp_cape** 9.45% (confidence 0.35): 5.99% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 1.26% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 6.48% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### emerging_markets

- **historical_erp** 9.10% (confidence 0.50): +7.56% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 5.66% (confidence 0.40): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.89% a year (all months +6.83%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 6.80% (confidence 0.40): Equilibrium excess return +5.26% at a 4.0% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** 8.76% (confidence 0.29): 1.92% dividends +0.00% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 2.65% variance add-back (dividends from WRDS 2019-12; no buyback data; no long valuation history, drift 0).
- **implied_erp_cape** 11.47% (confidence 0.35): 6.61% real earnings yield (aggregate earnings yield from WRDS 2019-12) + 2.2% expected inflation + 2.65% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 8.29% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### short_treasuries

- **historical_erp** 2.83% (confidence 0.30): +1.29% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 2.48% (confidence 0.25): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +0.86% a year (all months +1.12%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 1.49% (confidence 0.40): Equilibrium excess return -0.05% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 1.43% (confidence 0.80): 1.42% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3).
- **auto_blend** 1.84% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### intermediate_treasuries

- **historical_erp** 5.18% (confidence 0.30): +3.64% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 4.44% (confidence 0.25): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.59% a year (all months +3.58%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 1.41% (confidence 0.40): Equilibrium excess return -0.13% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** 3.69% (confidence 0.50): SPF median BOND10 3.50% a year over 10 years + 0.19% variance add-back.
- **yield_building_block** 1.72% (confidence 0.80): 1.53% starting yield - 0.00% expected credit loss + 0.19% variance add-back (mean of DGS7, DGS10).
- **auto_blend** 2.87% (confidence 0.53): Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%.

### long_treasuries

- **historical_erp** 6.74% (confidence 0.30): +5.20% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 6.32% (confidence 0.25): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +4.52% a year (all months +5.35%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 1.23% (confidence 0.40): Equilibrium excess return -0.31% at a 2.3% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 2.65% (confidence 0.80): 1.96% starting yield - 0.00% expected credit loss + 0.69% variance add-back (mean of DGS20, DGS30).
- **auto_blend** 3.55% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### ig_corporates

- **historical_erp** 5.30% (confidence 0.30): +3.76% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 4.26% (confidence 0.25): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.34% a year (all months +3.56%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 2.19% (confidence 0.40): Equilibrium excess return +0.65% at a 4.6% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 2.94% (confidence 0.56): 2.84% starting yield - 0.10% expected credit loss + 0.20% variance add-back (mean of wrds:investment_grade; proxy yield).
- **auto_blend** 3.43% (confidence 0.41): Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%.

### hy_corporates

- **historical_erp** 5.91% (confidence 0.30): +4.37% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 4.42% (confidence 0.25): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +2.44% a year (all months +3.86%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 3.20% (confidence 0.40): Equilibrium excess return +1.66% at a 2.5% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 3.61% (confidence 0.56): 5.75% starting yield - 2.50% expected credit loss + 0.36% variance add-back (mean of wrds:high_yield; proxy yield).
- **auto_blend** 4.09% (confidence 0.41): Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%.

### intl_sovereigns

- **historical_erp** 4.33% (confidence 0.30): +2.79% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 1.60% (confidence 0.25): After the 132 past months labelled expansion, excess returns over the next 3 years averaged -0.74% a year (all months +1.82%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 2.36% (confidence 0.40): Equilibrium excess return +0.82% at a 0.1% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 0.68% (confidence 0.48): 0.36% starting yield - 0.00% expected credit loss + 0.32% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding).
- **auto_blend** 2.08% (confidence 0.38): Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%.

### intl_corporates

- **historical_erp** 4.76% (confidence 0.30): +3.22% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 2.35% (confidence 0.25): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +0.10% a year (all months +2.38%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 2.57% (confidence 0.40): Equilibrium excess return +1.03% at a 0.0% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: BAMLC0A0CM has no observation by 2020-01-31
- **auto_blend** 3.20% (confidence 0.33): Confidence-weighted average of 3 methods: historical_erp 32%, regime_adjusted 26%, bl_equilibrium 42%.

### usd_em_debt

- **historical_erp** 9.67% (confidence 0.27): +8.13% mean excess return over T-bills across 319 months since 1993-06, plus the 1.54% T-bill yield.
- **regime_adjusted** 8.53% (confidence 0.25): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +6.40% a year (all months +8.29%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 3.98% (confidence 0.40): Equilibrium excess return +2.44% at a 2.1% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: BAMLEMCBPIEY has no observation by 2020-01-31
- **auto_blend** 6.87% (confidence 0.32): Confidence-weighted average of 3 methods: historical_erp 29%, regime_adjusted 27%, bl_equilibrium 44%.

### reits

- **historical_erp** 10.69% (confidence 0.50): +9.15% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 9.44% (confidence 0.40): After the 132 past months labelled expansion, excess returns over the next 3 years averaged +7.20% a year (all months +9.45%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 4.90% (confidence 0.40): Equilibrium excess return +3.36% at a 4.9% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** 8.06% (confidence 0.42): 3.45% dividends -1.34% net buybacks + 2.0% real growth + 2.2% inflation +0.00% valuation change + 1.77% variance add-back (net payout from WRDS 2019-12; no long valuation history, drift 0).
- **implied_erp_cape** 6.89% (confidence 0.21): 2.92% real earnings yield (aggregate earnings yield from WRDS 2019-12; REIT earnings are net of depreciation, so this understates) + 2.2% expected inflation + 1.77% variance add-back.
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 8.25% (confidence 0.41): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 22%, implied_erp_cape 11%.

### gold

- **historical_erp** 4.53% (confidence 0.50): +2.99% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 3.12% (confidence 0.40): After the 132 past months labelled expansion, excess returns over the next 3 years averaged -0.05% a year (all months +5.16%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 2.58% (confidence 0.40): Equilibrium excess return +1.04% at a 5.8% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 3.50% (confidence 0.44): Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%.

### commodities

- **historical_erp** 2.02% (confidence 0.50): +0.48% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 1.23% (confidence 0.40): After the 132 past months labelled expansion, excess returns over the next 3 years averaged -1.37% a year (all months +2.02%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 3.38% (confidence 0.40): Equilibrium excess return +1.84% at a 0.2% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 2.20% (confidence 0.44): Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%.

### cash

- **historical_erp** 1.45% (confidence 0.30): -0.09% mean excess return over T-bills across 360 months since 1990-01, plus the 1.54% T-bill yield.
- **regime_adjusted** 1.45% (confidence 0.25): After the 132 past months labelled expansion, excess returns over the next 3 years averaged -0.10% a year (all months -0.08%); credibility weight 0.69, plus 1.54% T-bill.
- **bl_equilibrium** 1.54% (confidence 0.40): Equilibrium excess return +0.00% at a 1.2% market weight and risk aversion 2.50, plus 1.54% T-bill. Weights are ETF sizes (CRSP market value, 2019-12-31), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to cash
- **implied_erp_cape** unavailable: not applicable to cash
- **survey_consensus** 2.75% (confidence 0.50): SPF median BILL10 2.75% a year over 10 years + 0.00% variance add-back.
- **yield_building_block** 1.54% (confidence 0.80): 1.54% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3).
- **auto_blend** 1.79% (confidence 0.53): Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%.

Method definitions and caveats: `src/saa/skills/cma_methods/SKILL.md`.

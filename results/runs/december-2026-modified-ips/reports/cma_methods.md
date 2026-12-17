# CMA method candidates as of 2026-12-31

Arithmetic expected annual return, nominal, percent; 3-year horizon. A dash means the method does not apply or lacks data (reasons below). Current regime: expansion; Black-Litterman risk aversion: 2.50.

| Asset | Vol | Hist | Regime | BL | Gordon | CAPE | Survey | Yield | Blend | Range |
|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 14.7 | 12.8 | 13.1 | 8.5 | 3.9 | 6.1 | 8.1 | - | 8.4 | 3.9-13.1 |
| us_small_cap | 19.4 | 12.5 | 12.0 | 9.1 | 6.9 | 11.4 | - | - | 10.4 | 6.9-12.5 |
| us_value | 14.8 | 12.3 | 12.0 | 8.2 | 9.2 | 8.4 | - | - | 10.2 | 8.2-12.3 |
| us_growth | 16.9 | 13.3 | 13.9 | 8.8 | 8.0 | 8.1 | - | - | 10.6 | 8.0-13.9 |
| intl_developed | 16.0 | 8.4 | 7.9 | 8.2 | 8.8 | 9.7 | - | - | 8.6 | 7.9-9.7 |
| emerging_markets | 22.1 | 11.4 | 7.8 | 9.2 | 9.5 | 27.7 | - | - | 12.8 | 7.8-27.7 |
| short_treasuries | 1.7 | 5.1 | 5.0 | 4.3 | - | - | - | 4.7 | 4.7 | 4.3-5.1 |
| intermediate_treasuries | 6.5 | 6.7 | 6.8 | 4.4 | - | - | 4.2 | 5.1 | 5.2 | 4.2-6.8 |
| long_treasuries | 12.4 | 7.4 | 8.5 | 4.4 | - | - | - | 6.1 | 6.3 | 4.4-8.5 |
| ig_corporates | 7.1 | 7.0 | 6.9 | 5.2 | - | - | - | 6.1 | 6.2 | 5.2-7.0 |
| hy_corporates | 8.4 | 8.0 | 6.9 | 6.0 | - | - | - | 6.5 | 6.7 | 6.0-8.0 |
| intl_sovereigns | 8.4 | 5.6 | 3.8 | 5.3 | - | - | - | 4.4 | 4.8 | 3.8-5.6 |
| intl_corporates | 9.2 | 6.3 | 4.7 | 5.7 | - | - | - | 5.7 | 5.7 | 4.7-6.3 |
| usd_em_debt | 14.0 | 10.6 | 10.0 | 6.8 | - | - | - | 6.7 | 8.0 | 6.7-10.6 |
| reits | 19.0 | 12.3 | 11.6 | 8.0 | 7.8 | 7.7 | - | - | 9.8 | 7.7-12.3 |
| gold | 17.9 | 8.7 | 7.2 | 5.5 | - | - | - | - | 7.3 | 5.5-8.7 |
| commodities | 19.2 | 6.5 | 4.8 | 6.1 | - | - | - | - | 5.9 | 4.8-6.5 |
| cash | 0.6 | 4.2 | 4.2 | 4.3 | - | - | 3.0 | 4.3 | 4.0 | 3.0-4.3 |

## Rationales

### us_large_cap

- **historical_erp** 12.76% (confidence 0.50): +8.48% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 13.09% (confidence 0.40): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +8.98% a year (all months +8.38%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 8.50% (confidence 0.40): Equilibrium excess return +4.22% at a 49.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** 3.89% (confidence 0.60): 0.99% dividends +1.36% net buybacks + 2.1% real growth + 2.5% inflation -4.14% valuation change + 1.09% variance add-back (net payout from WRDS 2025-12, rolled forward by SPY's price change; CAPE 40.3 reverting to 26.4 over 10y).
- **implied_erp_cape** 6.06% (confidence 0.50): 2.48% real earnings yield (1/CAPE, CAPE 40.3) + 2.5% expected inflation + 1.09% variance add-back.
- **survey_consensus** 8.09% (confidence 0.50): SPF median STOCK10 7.00% a year over 10 years + 1.09% variance add-back.
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 8.42% (confidence 0.49): Confidence-weighted average of 6 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 14%, inverse_gordon 21%, implied_erp_cape 17%, survey_consensus 17%.

### us_small_cap

- **historical_erp** 12.54% (confidence 0.50): +8.26% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 12.04% (confidence 0.40): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.65% a year (all months +8.04%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 9.05% (confidence 0.40): Equilibrium excess return +4.77% at a 4.8% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** 6.85% (confidence 0.42): 1.27% dividends -0.90% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.89% variance add-back (net payout from WRDS 2025-12, rolled forward by IWM's price change; no long valuation history, drift 0).
- **implied_erp_cape** 11.35% (confidence 0.35): 6.97% real earnings yield (IWM trailing earnings yield) + 2.5% expected inflation + 1.89% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 10.41% (confidence 0.42): Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%.

### us_value

- **historical_erp** 12.29% (confidence 0.50): +8.01% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 11.97% (confidence 0.40): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.77% a year (all months +7.48%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 8.23% (confidence 0.40): Equilibrium excess return +3.95% at a 5.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** 9.20% (confidence 0.42): 1.79% dividends +1.72% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.10% variance add-back (net payout from WRDS 2025-12, rolled forward by IWD's price change; no long valuation history, drift 0).
- **implied_erp_cape** 8.37% (confidence 0.35): 4.78% real earnings yield (IWD trailing earnings yield) + 2.5% expected inflation + 1.10% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 10.15% (confidence 0.42): Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%.

### us_growth

- **historical_erp** 13.33% (confidence 0.50): +9.05% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 13.94% (confidence 0.40): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +9.86% a year (all months +9.15%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 8.79% (confidence 0.40): Equilibrium excess return +4.51% at a 7.2% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** 8.03% (confidence 0.42): 0.73% dividends +1.27% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.44% variance add-back (net payout from WRDS 2025-12, rolled forward by IWF's price change; no long valuation history, drift 0).
- **implied_erp_cape** 8.06% (confidence 0.35): 4.13% real earnings yield (IWF trailing earnings yield) + 2.5% expected inflation + 1.44% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 10.60% (confidence 0.42): Confidence-weighted average of 5 methods: historical_erp 24%, regime_adjusted 19%, bl_equilibrium 19%, inverse_gordon 20%, implied_erp_cape 17%.

### intl_developed

- **historical_erp** 8.42% (confidence 0.50): +4.14% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 7.93% (confidence 0.40): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +3.34% a year (all months +4.45%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 8.24% (confidence 0.40): Equilibrium excess return +3.96% at a 4.7% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** 8.80% (confidence 0.29): 2.93% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.28% variance add-back (dividends from WRDS 2026-11; no buyback data; no long valuation history, drift 0).
- **implied_erp_cape** 9.74% (confidence 0.35): 5.98% real earnings yield (EFA trailing earnings yield) + 2.5% expected inflation + 1.28% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 8.58% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### emerging_markets

- **historical_erp** 11.35% (confidence 0.50): +7.07% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 7.83% (confidence 0.40): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.59% a year (all months +6.05%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 9.21% (confidence 0.40): Equilibrium excess return +4.93% at a 1.7% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** 9.46% (confidence 0.29): 2.41% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 2.45% variance add-back (dividends from WRDS 2026-11; no buyback data; no long valuation history, drift 0).
- **implied_erp_cape** 27.68% (confidence 0.35): 22.74% real earnings yield (EEM trailing earnings yield) + 2.5% expected inflation + 2.45% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 12.84% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### short_treasuries

- **historical_erp** 5.13% (confidence 0.30): +0.85% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 5.04% (confidence 0.25): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.79% a year (all months +0.68%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 4.28% (confidence 0.40): Equilibrium excess return -0.00% at a 1.7% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 4.71% (confidence 0.80): 4.70% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3).
- **auto_blend** 4.73% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### intermediate_treasuries

- **historical_erp** 6.72% (confidence 0.30): +2.44% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 6.79% (confidence 0.25): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.58% a year (all months +2.34%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 4.37% (confidence 0.40): Equilibrium excess return +0.09% at a 2.9% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** 4.21% (confidence 0.50): SPF median BOND10 4.00% a year over 10 years + 0.21% variance add-back.
- **yield_building_block** 5.06% (confidence 0.80): 4.85% starting yield - 0.00% expected credit loss + 0.21% variance add-back (mean of DGS7, DGS10).
- **auto_blend** 5.16% (confidence 0.53): Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%.

### long_treasuries

- **historical_erp** 7.35% (confidence 0.30): +3.07% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 8.47% (confidence 0.25): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +4.58% a year (all months +3.20%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 4.44% (confidence 0.40): Equilibrium excess return +0.16% at a 3.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 6.09% (confidence 0.80): 5.31% starting yield - 0.00% expected credit loss + 0.77% variance add-back (mean of DGS20, DGS30).
- **auto_blend** 6.27% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### ig_corporates

- **historical_erp** 7.00% (confidence 0.30): +2.72% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 6.90% (confidence 0.25): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.58% a year (all months +2.73%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 5.25% (confidence 0.40): Equilibrium excess return +0.97% at a 2.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 6.06% (confidence 0.80): 5.91% starting yield - 0.10% expected credit loss + 0.25% variance add-back (mean of BAMLC0A0CMEY).
- **auto_blend** 6.16% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### hy_corporates

- **historical_erp** 7.98% (confidence 0.30): +3.70% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 6.92% (confidence 0.25): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +2.35% a year (all months +3.38%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 6.03% (confidence 0.40): Equilibrium excess return +1.75% at a 1.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 6.45% (confidence 0.80): 8.60% starting yield - 2.50% expected credit loss + 0.35% variance add-back (mean of BAMLH0A0HYM2EY).
- **auto_blend** 6.69% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### intl_sovereigns

- **historical_erp** 5.55% (confidence 0.30): +1.27% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 3.80% (confidence 0.25): After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.84% a year (all months +0.44%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 5.34% (confidence 0.40): Equilibrium excess return +1.06% at a 0.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 4.41% (confidence 0.48): 4.06% starting yield - 0.00% expected credit loss + 0.36% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding).
- **auto_blend** 4.80% (confidence 0.38): Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%.

### intl_corporates

- **historical_erp** 6.34% (confidence 0.30): +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 4.69% (confidence 0.25): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +0.04% a year (all months +1.36%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 5.68% (confidence 0.40): Equilibrium excess return +1.40% at a 0.0% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 5.73% (confidence 0.48): 4.38% starting yield + 1.03% spread - 0.10% expected credit loss + 0.42% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01GBM156N; + BAMLC0A0CM spread; local-currency yield on an unhedged USD holding).
- **auto_blend** 5.66% (confidence 0.38): Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%.

### usd_em_debt

- **historical_erp** 10.56% (confidence 0.30): +6.28% mean excess return over T-bills across 402 months since 1993-06, plus the 4.28% T-bill yield.
- **regime_adjusted** 9.99% (confidence 0.25): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +5.46% a year (all months +6.35%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 6.77% (confidence 0.40): Equilibrium excess return +2.49% at a 0.8% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 6.71% (confidence 0.56): 6.74% starting yield - 1.00% expected credit loss + 0.97% variance add-back (mean of BAMLEMCBPIEY; proxy yield).
- **auto_blend** 8.04% (confidence 0.41): Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%.

### reits

- **historical_erp** 12.31% (confidence 0.50): +8.03% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 11.65% (confidence 0.40): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +7.02% a year (all months +8.28%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 8.00% (confidence 0.40): Equilibrium excess return +3.72% at a 4.4% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** 7.77% (confidence 0.42): 3.50% dividends -2.12% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.80% variance add-back (net payout from WRDS 2025-12, rolled forward by VNQ's price change; no long valuation history, drift 0).
- **implied_erp_cape** 7.74% (confidence 0.21): 3.46% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back.
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 9.79% (confidence 0.41): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 22%, implied_erp_cape 11%.

### gold

- **historical_erp** 8.75% (confidence 0.50): +4.47% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 7.20% (confidence 0.40): After the 155 past months labelled expansion, excess returns over the next 3 years averaged +1.48% a year (all months +6.64%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 5.54% (confidence 0.40): Equilibrium excess return +1.26% at a 7.6% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 7.28% (confidence 0.44): Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%.

### commodities

- **historical_erp** 6.53% (confidence 0.50): +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 4.82% (confidence 0.40): After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.49% a year (all months +3.21%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 6.11% (confidence 0.40): Equilibrium excess return +1.83% at a 0.1% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 5.87% (confidence 0.44): Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%.

### cash

- **historical_erp** 4.18% (confidence 0.30): -0.10% mean excess return over T-bills across 443 months since 1990-01, plus the 4.28% T-bill yield.
- **regime_adjusted** 4.18% (confidence 0.25): After the 155 past months labelled expansion, excess returns over the next 3 years averaged -0.10% a year (all months -0.09%); credibility weight 0.72, plus 4.28% T-bill.
- **bl_equilibrium** 4.28% (confidence 0.40): Equilibrium excess return +0.00% at a 3.3% market weight and risk aversion 2.50, plus 4.28% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-17), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to cash
- **implied_erp_cape** unavailable: not applicable to cash
- **survey_consensus** 3.00% (confidence 0.50): SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back.
- **yield_building_block** 4.28% (confidence 0.80): 4.28% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3).
- **auto_blend** 3.97% (confidence 0.53): Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%.

Method definitions and caveats: `src/saa/skills/cma_methods/SKILL.md`.

# CMA method candidates as of 2026-12-03

Arithmetic expected annual return, nominal, percent; 3-year horizon. A dash means the method does not apply or lacks data (reasons below). Current regime: late_cycle; Black-Litterman risk aversion: 2.50.

| Asset | Vol | Hist | Regime | BL | Gordon | CAPE | Survey | Yield | Blend | Range |
|---|---|---|---|---|---|---|---|---|---|---|
| us_large_cap | 14.7 | 12.7 | 12.2 | 8.5 | 2.6 | 6.1 | 8.1 | - | 8.4 | 2.6-12.7 |
| us_small_cap | 19.4 | 12.5 | 11.0 | 9.0 | 7.5 | 10.5 | - | - | 10.3 | 7.5-12.5 |
| us_value | 14.8 | 12.2 | 10.8 | 8.2 | 7.1 | 8.5 | - | - | 9.6 | 7.1-12.2 |
| us_growth | 16.9 | 13.3 | 13.2 | 8.7 | 6.4 | 7.3 | - | - | 10.2 | 6.4-13.3 |
| intl_developed | 16.0 | 8.4 | 8.1 | 8.2 | 9.1 | 9.6 | - | - | 8.6 | 8.1-9.6 |
| emerging_markets | 22.1 | 11.3 | 9.8 | 9.2 | 8.9 | 11.9 | - | - | 10.3 | 8.9-11.9 |
| short_treasuries | 1.7 | 5.1 | 4.7 | 4.2 | - | - | - | 4.8 | 4.7 | 4.2-5.1 |
| intermediate_treasuries | 6.5 | 6.7 | 5.6 | 4.3 | - | - | 4.2 | 5.2 | 5.1 | 4.2-6.7 |
| long_treasuries | 12.4 | 7.3 | 5.3 | 4.4 | - | - | - | 6.2 | 5.9 | 4.4-7.3 |
| ig_corporates | 7.1 | 6.9 | 6.0 | 5.2 | - | - | - | 6.1 | 6.0 | 5.2-6.9 |
| hy_corporates | 8.4 | 7.9 | 7.0 | 6.0 | - | - | - | 6.3 | 6.6 | 6.0-7.9 |
| intl_sovereigns | 8.4 | 5.5 | 4.0 | 5.3 | - | - | - | 4.4 | 4.8 | 4.0-5.5 |
| intl_corporates | 9.2 | 6.3 | 5.0 | 5.6 | - | - | - | 5.6 | 5.7 | 5.0-6.3 |
| usd_em_debt | 14.0 | 10.5 | 9.7 | 6.7 | - | - | - | 6.7 | 7.9 | 6.7-10.5 |
| reits | 19.0 | 12.2 | 10.2 | 7.9 | 10.0 | 7.7 | - | - | 9.9 | 7.7-12.2 |
| gold | 17.9 | 8.7 | 12.3 | 5.5 | - | - | - | - | 8.8 | 5.5-12.3 |
| commodities | 19.2 | 6.5 | 7.5 | 6.1 | - | - | - | - | 6.7 | 6.1-7.5 |
| cash | 0.6 | 4.1 | 4.1 | 4.2 | - | - | 3.0 | 4.2 | 3.9 | 3.0-4.2 |

## Rationales

### us_large_cap

- **historical_erp** 12.70% (confidence 0.50): +8.48% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 12.16% (confidence 0.40): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +7.74% a year (all months +8.38%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 8.45% (confidence 0.40): Equilibrium excess return +4.23% at a 49.3% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** 2.61% (confidence 0.42): 1.07% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation -4.14% valuation change + 1.09% variance add-back (Shiller dividend yield; no buyback yield (no WRDS equity valuation); CAPE 40.3 reverting to 26.4 over 10y).
- **implied_erp_cape** 6.06% (confidence 0.50): 2.48% real earnings yield (1/CAPE, CAPE 40.3) + 2.5% expected inflation + 1.09% variance add-back.
- **survey_consensus** 8.09% (confidence 0.50): SPF median STOCK10 7.00% a year over 10 years + 1.09% variance add-back.
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 8.37% (confidence 0.46): Confidence-weighted average of 6 methods: historical_erp 18%, regime_adjusted 15%, bl_equilibrium 15%, inverse_gordon 15%, implied_erp_cape 18%, survey_consensus 18%.

### us_small_cap

- **historical_erp** 12.48% (confidence 0.50): +8.26% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 10.96% (confidence 0.40): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +6.15% a year (all months +8.04%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 9.00% (confidence 0.40): Equilibrium excess return +4.78% at a 4.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** 7.46% (confidence 0.29): 0.98% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.89% variance add-back (IWM distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0).
- **implied_erp_cape** 10.52% (confidence 0.35): 6.14% real earnings yield (IWM trailing earnings yield) + 2.5% expected inflation + 1.89% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 10.34% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### us_value

- **historical_erp** 12.23% (confidence 0.50): +8.01% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 10.78% (confidence 0.40): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +6.14% a year (all months +7.48%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 8.18% (confidence 0.40): Equilibrium excess return +3.96% at a 5.2% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** 7.06% (confidence 0.29): 1.37% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.10% variance add-back (IWD distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0).
- **implied_erp_cape** 8.51% (confidence 0.35): 4.92% real earnings yield (IWD trailing earnings yield) + 2.5% expected inflation + 1.10% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 9.65% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### us_growth

- **historical_erp** 13.27% (confidence 0.50): +9.05% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 13.25% (confidence 0.40): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +8.97% a year (all months +9.15%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 8.74% (confidence 0.40): Equilibrium excess return +4.52% at a 7.4% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** 6.40% (confidence 0.29): 0.37% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.44% variance add-back (IWF distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0).
- **implied_erp_cape** 7.35% (confidence 0.35): 3.42% real earnings yield (IWF trailing earnings yield) + 2.5% expected inflation + 1.44% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 10.23% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### intl_developed

- **historical_erp** 8.36% (confidence 0.50): +4.14% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 8.12% (confidence 0.40): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +3.65% a year (all months +4.45%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 8.19% (confidence 0.40): Equilibrium excess return +3.97% at a 4.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** 9.13% (confidence 0.29): 3.26% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.28% variance add-back (EFA distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0).
- **implied_erp_cape** 9.59% (confidence 0.35): 5.83% real earnings yield (EFA trailing earnings yield) + 2.5% expected inflation + 1.28% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 8.61% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### emerging_markets

- **historical_erp** 11.29% (confidence 0.50): +7.07% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 9.83% (confidence 0.40): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +5.41% a year (all months +6.05%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 9.17% (confidence 0.40): Equilibrium excess return +4.95% at a 1.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** 8.87% (confidence 0.29): 1.83% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 2.45% variance add-back (EEM distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0).
- **implied_erp_cape** 11.93% (confidence 0.35): 6.99% real earnings yield (EEM trailing earnings yield) + 2.5% expected inflation + 2.45% variance add-back.
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** unavailable: not applicable to equity
- **auto_blend** 10.31% (confidence 0.40): Confidence-weighted average of 5 methods: historical_erp 26%, regime_adjusted 21%, bl_equilibrium 21%, inverse_gordon 15%, implied_erp_cape 18%.

### short_treasuries

- **historical_erp** 5.07% (confidence 0.30): +0.85% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 4.69% (confidence 0.25): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.38% a year (all months +0.68%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 4.22% (confidence 0.40): Equilibrium excess return -0.00% at a 1.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 4.83% (confidence 0.80): 4.82% starting yield - 0.00% expected credit loss + 0.01% variance add-back (mean of DGS1, DGS2, DGS3).
- **auto_blend** 4.71% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### intermediate_treasuries

- **historical_erp** 6.66% (confidence 0.30): +2.44% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 5.57% (confidence 0.25): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.91% a year (all months +2.34%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 4.31% (confidence 0.40): Equilibrium excess return +0.09% at a 2.7% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** 4.21% (confidence 0.50): SPF median BOND10 4.00% a year over 10 years + 0.21% variance add-back.
- **yield_building_block** 5.23% (confidence 0.80): 5.03% starting yield - 0.00% expected credit loss + 0.21% variance add-back (mean of DGS7, DGS10).
- **auto_blend** 5.07% (confidence 0.53): Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%.

### long_treasuries

- **historical_erp** 7.29% (confidence 0.30): +3.07% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 5.33% (confidence 0.25): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.16% a year (all months +3.20%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 4.37% (confidence 0.40): Equilibrium excess return +0.15% at a 2.9% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 6.21% (confidence 0.80): 5.44% starting yield - 0.00% expected credit loss + 0.77% variance add-back (mean of DGS20, DGS30).
- **auto_blend** 5.85% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### ig_corporates

- **historical_erp** 6.94% (confidence 0.30): +2.72% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 5.99% (confidence 0.25): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +1.33% a year (all months +2.73%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 5.19% (confidence 0.40): Equilibrium excess return +0.97% at a 2.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 6.14% (confidence 0.80): 5.99% starting yield - 0.10% expected credit loss + 0.25% variance add-back (mean of BAMLC0A0CMEY).
- **auto_blend** 6.04% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### hy_corporates

- **historical_erp** 7.92% (confidence 0.30): +3.70% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 7.00% (confidence 0.25): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +2.51% a year (all months +3.38%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 5.97% (confidence 0.40): Equilibrium excess return +1.75% at a 1.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 6.25% (confidence 0.80): 8.40% starting yield - 2.50% expected credit loss + 0.35% variance add-back (mean of BAMLH0A0HYM2EY).
- **auto_blend** 6.58% (confidence 0.54): Confidence-weighted average of 4 methods: historical_erp 17%, regime_adjusted 14%, bl_equilibrium 23%, yield_building_block 46%.

### intl_sovereigns

- **historical_erp** 5.49% (confidence 0.30): +1.27% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 3.96% (confidence 0.25): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged -0.58% a year (all months +0.44%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 5.28% (confidence 0.40): Equilibrium excess return +1.06% at a 0.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 4.37% (confidence 0.48): 4.02% starting yield - 0.00% expected credit loss + 0.36% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01JPM156N, IRLTLT01GBM156N, IRLTLT01FRM156N, IRLTLT01CAM156N; local-currency yield on an unhedged USD holding).
- **auto_blend** 4.79% (confidence 0.38): Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%.

### intl_corporates

- **historical_erp** 6.28% (confidence 0.30): +2.06% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 4.99% (confidence 0.25): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +0.51% a year (all months +1.36%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 5.63% (confidence 0.40): Equilibrium excess return +1.41% at a 0.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 5.62% (confidence 0.48): 4.36% starting yield + 0.94% spread - 0.10% expected credit loss + 0.42% variance add-back (mean of IRLTLT01DEM156N, IRLTLT01GBM156N; + BAMLC0A0CM spread; local-currency yield on an unhedged USD holding).
- **auto_blend** 5.65% (confidence 0.38): Confidence-weighted average of 4 methods: historical_erp 21%, regime_adjusted 17%, bl_equilibrium 28%, yield_building_block 34%.

### usd_em_debt

- **historical_erp** 10.50% (confidence 0.30): +6.28% mean excess return over T-bills across 402 months since 1993-06, plus the 4.22% T-bill yield.
- **regime_adjusted** 9.65% (confidence 0.25): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +5.02% a year (all months +6.35%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 6.72% (confidence 0.40): Equilibrium excess return +2.50% at a 0.8% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to fixed_income
- **implied_erp_cape** unavailable: not applicable to fixed_income
- **survey_consensus** unavailable: no public consensus forecast for this asset; the judge may use the macro agent's view instead (the paper's alternative)
- **yield_building_block** 6.67% (confidence 0.56): 6.70% starting yield - 1.00% expected credit loss + 0.97% variance add-back (mean of BAMLEMCBPIEY; proxy yield).
- **auto_blend** 7.94% (confidence 0.41): Confidence-weighted average of 4 methods: historical_erp 20%, regime_adjusted 17%, bl_equilibrium 26%, yield_building_block 37%.

### reits

- **historical_erp** 12.25% (confidence 0.50): +8.03% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 10.18% (confidence 0.40): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +4.91% a year (all months +8.28%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 7.94% (confidence 0.40): Equilibrium excess return +3.72% at a 4.3% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** 10.02% (confidence 0.29): 3.63% dividends +0.00% net buybacks + 2.1% real growth + 2.5% inflation +0.00% valuation change + 1.80% variance add-back (VNQ distribution yield; no buyback yield (no WRDS equity valuation); no long valuation history, drift 0).
- **implied_erp_cape** 7.67% (confidence 0.21): 3.38% real earnings yield (VNQ trailing earnings yield; REIT earnings are net of depreciation, so this understates) + 2.5% expected inflation + 1.80% variance add-back.
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 9.94% (confidence 0.39): Confidence-weighted average of 5 methods: historical_erp 28%, regime_adjusted 22%, bl_equilibrium 22%, inverse_gordon 16%, implied_erp_cape 12%.

### gold

- **historical_erp** 8.69% (confidence 0.50): +4.47% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 12.31% (confidence 0.40): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +8.75% a year (all months +6.64%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 5.51% (confidence 0.40): Equilibrium excess return +1.29% at a 8.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 8.83% (confidence 0.44): Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%.

### commodities

- **historical_erp** 6.47% (confidence 0.50): +2.25% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 7.53% (confidence 0.40): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged +3.35% a year (all months +3.21%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 6.06% (confidence 0.40): Equilibrium excess return +1.84% at a 0.1% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to real_assets
- **implied_erp_cape** unavailable: not applicable to real_assets
- **survey_consensus** unavailable: not applicable to real_assets
- **yield_building_block** unavailable: not applicable to real_assets
- **auto_blend** 6.67% (confidence 0.44): Confidence-weighted average of 3 methods: historical_erp 38%, regime_adjusted 31%, bl_equilibrium 31%.

### cash

- **historical_erp** 4.12% (confidence 0.30): -0.10% mean excess return over T-bills across 443 months since 1990-01, plus the 4.22% T-bill yield.
- **regime_adjusted** 4.14% (confidence 0.25): After the 133 past months labelled late_cycle, excess returns over the next 3 years averaged -0.08% a year (all months -0.09%); credibility weight 0.69, plus 4.22% T-bill.
- **bl_equilibrium** 4.22% (confidence 0.40): Equilibrium excess return +0.00% at a 3.0% market weight and risk aversion 2.50, plus 4.22% T-bill. Weights are ETF sizes (fund snapshot AUM, 2026-12-03), a proxy for asset-class size.
- **inverse_gordon** unavailable: not applicable to cash
- **implied_erp_cape** unavailable: not applicable to cash
- **survey_consensus** 3.00% (confidence 0.50): SPF median BILL10 3.00% a year over 10 years + 0.00% variance add-back.
- **yield_building_block** 4.22% (confidence 0.80): 4.22% starting yield - 0.00% expected credit loss + 0.00% variance add-back (mean of DTB3).
- **auto_blend** 3.93% (confidence 0.53): Confidence-weighted average of 5 methods: historical_erp 13%, regime_adjusted 11%, bl_equilibrium 18%, survey_consensus 22%, yield_building_block 36%.

Method definitions and caveats: `src/saa/skills/cma_methods/SKILL.md`.

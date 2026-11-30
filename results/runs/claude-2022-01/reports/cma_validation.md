# CMA validation as of 2022-01-31

Overall: **WARN**. Estimates checked: judged CMAs. Ranges: `config/cma_validation.yaml`.

| asset | estimate % | source | vol % | candidate range | status | warnings |
|---|---|---|---|---|---|---|
| us_large_cap | 5.64 | judge | 14.6 | 3.8-8.8 | pass | - |
| us_small_cap | 6.27 | judge | 19.2 | 4.3-9.2 | pass | - |
| us_value | 7.16 | judge | 14.8 | 4.3-8.7 | pass | - |
| us_growth | 6.02 | judge | 16.5 | 4.7-9.7 | pass | - |
| intl_developed | 4.90 | judge | 16.1 | 3.1-8.6 | pass | - |
| emerging_markets | 7.39 | judge | 22.8 | 5.5-9.6 | pass | - |
| short_treasuries | 1.11 | judge | 1.6 | 0.1-1.5 | pass | - |
| intermediate_treasuries | 1.66 | judge | 6.2 | -0.0-3.8 | pass | - |
| long_treasuries | 2.20 | judge | 11.9 | -0.2-5.5 | pass | - |
| ig_corporates | 2.15 | judge | 6.5 | 0.9-4.0 | pass | - |
| hy_corporates | 2.30 | judge | 8.5 | 1.8-4.6 | pass | - |
| intl_sovereigns | 0.88 | judge | 7.9 | 0.8-2.8 | pass | - |
| intl_corporates | 1.76 | judge | 8.6 | 1.4-3.4 | pass | - |
| usd_em_debt | 4.56 | judge | 14.5 | 2.8-8.1 | pass | - |
| reits | 6.78 | judge | 19.0 | 3.9-9.8 | pass | - |
| gold | 2.92 | judge | 17.9 | 1.2-6.1 | pass | - |
| commodities | 1.88 | judge | 19.5 | 1.6-2.3 | pass | - |
| cash | 1.13 | judge | 0.6 | 0.1-1.8 | pass | - |

## Cross-section

- **return rises with risk** (pass): rank correlation 0.76 across 18 assets (minimum 0.3)
- **risky assets beat cash** (WARN): below cash: short_treasuries, intl_sovereigns

## Every check

- **us_large_cap**: plausible range pass (5.64% vs [2, 15] for equity); implied Sharpe pass (0.37 at 14.6% volatility, T-bill 0.19%); paper Exhibit 8 pass (-1.16pp from the paper's judge value 6.8% (March 2026))
- **us_small_cap**: plausible range pass (6.27% vs [2, 15] for equity); implied Sharpe pass (0.32 at 19.2% volatility, T-bill 0.19%); paper Exhibit 8 pass (-1.93pp from the paper's judge value 8.2% (March 2026))
- **us_value**: plausible range pass (7.16% vs [2, 15] for equity); implied Sharpe pass (0.47 at 14.8% volatility, T-bill 0.19%); paper Exhibit 8 pass (-0.34pp from the paper's judge value 7.5% (March 2026))
- **us_growth**: plausible range pass (6.02% vs [2, 15] for equity); implied Sharpe pass (0.35 at 16.5% volatility, T-bill 0.19%); paper Exhibit 8 pass (-0.18pp from the paper's judge value 6.2% (March 2026))
- **intl_developed**: plausible range pass (4.90% vs [2, 15] for equity); implied Sharpe pass (0.29 at 16.1% volatility, T-bill 0.19%); paper Exhibit 8 pass (-1.80pp from the paper's judge value 6.7% (March 2026))
- **emerging_markets**: plausible range pass (7.39% vs [2, 15] for equity); implied Sharpe pass (0.32 at 22.8% volatility, T-bill 0.19%); paper Exhibit 8 pass (-0.81pp from the paper's judge value 8.2% (March 2026))
- **short_treasuries**: plausible range pass (1.11% vs [0, 12] for fixed_income); yield anchor pass (+0.00pp from the yield building block (1.11%)); implied Sharpe pass (0.57 at 1.6% volatility, T-bill 0.19%)
- **intermediate_treasuries**: plausible range pass (1.66% vs [0, 12] for fixed_income); yield anchor pass (-0.29pp from the yield building block (1.95%)); implied Sharpe pass (0.24 at 6.2% volatility, T-bill 0.19%)
- **long_treasuries**: plausible range pass (2.20% vs [0, 12] for fixed_income); yield anchor pass (-0.61pp from the yield building block (2.81%)); implied Sharpe pass (0.17 at 11.9% volatility, T-bill 0.19%)
- **ig_corporates**: plausible range pass (2.15% vs [0, 12] for fixed_income); yield anchor pass (-0.31pp from the yield building block (2.46%)); implied Sharpe pass (0.30 at 6.5% volatility, T-bill 0.19%)
- **hy_corporates**: plausible range pass (2.30% vs [0, 12] for fixed_income); yield anchor pass (+0.48pp from the yield building block (1.82%)); implied Sharpe pass (0.25 at 8.5% volatility, T-bill 0.19%)
- **intl_sovereigns**: plausible range pass (0.88% vs [0, 12] for fixed_income); yield anchor pass (+0.08pp from the yield building block (0.80%)); implied Sharpe pass (0.09 at 7.9% volatility, T-bill 0.19%)
- **intl_corporates**: plausible range pass (1.76% vs [0, 12] for fixed_income); implied Sharpe pass (0.18 at 8.6% volatility, T-bill 0.19%)
- **usd_em_debt**: plausible range pass (4.56% vs [0, 12] for fixed_income); implied Sharpe pass (0.30 at 14.5% volatility, T-bill 0.19%)
- **reits**: plausible range pass (6.78% vs [0, 15] for real_assets); implied Sharpe pass (0.35 at 19.0% volatility, T-bill 0.19%); paper Exhibit 8 pass (-1.52pp from the paper's judge value 8.3% (March 2026))
- **gold**: plausible range pass (2.92% vs [0, 15] for real_assets); implied Sharpe pass (0.15 at 17.9% volatility, T-bill 0.19%)
- **commodities**: plausible range pass (1.88% vs [0, 15] for real_assets); implied Sharpe pass (0.09 at 19.5% volatility, T-bill 0.19%)
- **cash**: plausible range pass (1.13% vs [0, 8] for cash); yield anchor pass (+0.94pp from the yield building block (0.19%))

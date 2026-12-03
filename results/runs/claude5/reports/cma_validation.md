# CMA validation as of 2026-12-03

Overall: **pass**. Estimates checked: judged CMAs. Ranges: `config/cma_validation.yaml`.

| asset | estimate % | source | vol % | candidate range | status | warnings |
|---|---|---|---|---|---|---|
| us_large_cap | 7.62 | judge | 14.7 | 2.6-12.7 | pass | - |
| us_small_cap | 9.86 | judge | 19.4 | 7.5-12.5 | pass | - |
| us_value | 9.30 | judge | 14.8 | 7.1-12.2 | pass | - |
| us_growth | 8.12 | judge | 16.9 | 6.4-13.3 | pass | - |
| intl_developed | 8.57 | judge | 16.0 | 8.1-9.6 | pass | - |
| emerging_markets | 10.18 | judge | 22.1 | 8.9-11.9 | pass | - |
| short_treasuries | 4.80 | judge | 1.7 | 4.2-5.1 | pass | - |
| intermediate_treasuries | 5.11 | judge | 6.5 | 4.2-6.7 | pass | - |
| long_treasuries | 5.80 | judge | 12.4 | 4.4-7.3 | pass | - |
| ig_corporates | 6.11 | judge | 7.1 | 5.2-6.9 | pass | - |
| hy_corporates | 6.27 | judge | 8.4 | 6.0-7.9 | pass | - |
| intl_sovereigns | 4.47 | judge | 8.4 | 4.0-5.5 | pass | - |
| intl_corporates | 5.50 | judge | 9.2 | 5.0-6.3 | pass | - |
| usd_em_debt | 7.17 | judge | 14.0 | 6.7-10.5 | pass | - |
| reits | 9.76 | judge | 19.0 | 7.7-12.2 | pass | - |
| gold | 6.31 | judge | 17.9 | 5.5-12.3 | pass | - |
| commodities | 6.54 | judge | 19.2 | 6.1-7.5 | pass | - |
| cash | 3.73 | judge | 0.6 | 3.0-4.2 | pass | - |

## Cross-section

- **return rises with risk** (pass): rank correlation 0.86 across 18 assets (minimum 0.3)
- **risky assets beat cash** (pass): every risky asset is above cash

## Every check

- **us_large_cap**: plausible range pass (7.62% vs [2, 15] for equity); implied Sharpe pass (0.23 at 14.7% volatility, T-bill 4.22%); paper Exhibit 8 pass (+0.82pp from the paper's judge value 6.8% (March 2026))
- **us_small_cap**: plausible range pass (9.86% vs [2, 15] for equity); implied Sharpe pass (0.29 at 19.4% volatility, T-bill 4.22%); paper Exhibit 8 pass (+1.66pp from the paper's judge value 8.2% (March 2026))
- **us_value**: plausible range pass (9.30% vs [2, 15] for equity); implied Sharpe pass (0.34 at 14.8% volatility, T-bill 4.22%); paper Exhibit 8 pass (+1.80pp from the paper's judge value 7.5% (March 2026))
- **us_growth**: plausible range pass (8.12% vs [2, 15] for equity); implied Sharpe pass (0.23 at 16.9% volatility, T-bill 4.22%); paper Exhibit 8 pass (+1.92pp from the paper's judge value 6.2% (March 2026))
- **intl_developed**: plausible range pass (8.57% vs [2, 15] for equity); implied Sharpe pass (0.27 at 16.0% volatility, T-bill 4.22%); paper Exhibit 8 pass (+1.87pp from the paper's judge value 6.7% (March 2026))
- **emerging_markets**: plausible range pass (10.18% vs [2, 15] for equity); implied Sharpe pass (0.27 at 22.1% volatility, T-bill 4.22%); paper Exhibit 8 pass (+1.98pp from the paper's judge value 8.2% (March 2026))
- **short_treasuries**: plausible range pass (4.80% vs [0, 12] for fixed_income); yield anchor pass (-0.03pp from the yield building block (4.83%)); implied Sharpe pass (0.34 at 1.7% volatility, T-bill 4.22%)
- **intermediate_treasuries**: plausible range pass (5.11% vs [0, 12] for fixed_income); yield anchor pass (-0.12pp from the yield building block (5.23%)); implied Sharpe pass (0.14 at 6.5% volatility, T-bill 4.22%)
- **long_treasuries**: plausible range pass (5.80% vs [0, 12] for fixed_income); yield anchor pass (-0.41pp from the yield building block (6.21%)); implied Sharpe pass (0.13 at 12.4% volatility, T-bill 4.22%)
- **ig_corporates**: plausible range pass (6.11% vs [0, 12] for fixed_income); yield anchor pass (-0.03pp from the yield building block (6.14%)); implied Sharpe pass (0.27 at 7.1% volatility, T-bill 4.22%)
- **hy_corporates**: plausible range pass (6.27% vs [0, 12] for fixed_income); yield anchor pass (+0.02pp from the yield building block (6.25%)); implied Sharpe pass (0.24 at 8.4% volatility, T-bill 4.22%)
- **intl_sovereigns**: plausible range pass (4.47% vs [0, 12] for fixed_income); yield anchor pass (+0.10pp from the yield building block (4.37%)); implied Sharpe pass (0.03 at 8.4% volatility, T-bill 4.22%)
- **intl_corporates**: plausible range pass (5.50% vs [0, 12] for fixed_income); yield anchor pass (-0.12pp from the yield building block (5.62%)); implied Sharpe pass (0.14 at 9.2% volatility, T-bill 4.22%)
- **usd_em_debt**: plausible range pass (7.17% vs [0, 12] for fixed_income); yield anchor pass (+0.50pp from the yield building block (6.67%)); implied Sharpe pass (0.21 at 14.0% volatility, T-bill 4.22%)
- **reits**: plausible range pass (9.76% vs [0, 15] for real_assets); implied Sharpe pass (0.29 at 19.0% volatility, T-bill 4.22%); paper Exhibit 8 pass (+1.46pp from the paper's judge value 8.3% (March 2026))
- **gold**: plausible range pass (6.31% vs [0, 15] for real_assets); implied Sharpe pass (0.12 at 17.9% volatility, T-bill 4.22%)
- **commodities**: plausible range pass (6.54% vs [0, 15] for real_assets); implied Sharpe pass (0.12 at 19.2% volatility, T-bill 4.22%)
- **cash**: plausible range pass (3.73% vs [0, 8] for cash); yield anchor pass (-0.49pp from the yield building block (4.22%))

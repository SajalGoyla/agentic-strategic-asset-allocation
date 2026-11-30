# CMA validation as of 2020-01-31

Overall: **WARN**. Estimates checked: judged CMAs. Ranges: `config/cma_validation.yaml`.

| asset | estimate % | source | vol % | candidate range | status | warnings |
|---|---|---|---|---|---|---|
| us_large_cap | 7.61 | judge | 14.2 | 5.4-9.4 | pass | - |
| us_small_cap | 7.52 | judge | 18.6 | 5.7-9.8 | pass | - |
| us_value | 8.31 | judge | 14.2 | 5.2-9.9 | pass | - |
| us_growth | 7.14 | judge | 16.1 | 5.6-9.6 | pass | - |
| intl_developed | 6.34 | judge | 15.9 | 5.1-9.5 | pass | - |
| emerging_markets | 8.20 | judge | 23.0 | 5.7-11.5 | pass | - |
| short_treasuries | 1.44 | judge | 1.6 | 1.4-2.8 | pass | - |
| intermediate_treasuries | 1.89 | judge | 6.2 | 1.4-5.2 | pass | - |
| long_treasuries | 2.69 | judge | 11.8 | 1.2-6.7 | pass | - |
| ig_corporates | 3.00 | judge | 6.4 | 2.2-5.3 | pass | - |
| hy_corporates | 3.69 | judge | 8.5 | 3.2-5.9 | pass | - |
| intl_sovereigns | 1.20 | judge | 8.0 | 0.7-4.3 | pass | - |
| intl_corporates | 2.70 | judge | 8.5 | 2.4-4.8 | pass | - |
| usd_em_debt | 5.29 | judge | 14.5 | 4.0-9.7 | pass | - |
| reits | 8.11 | judge | 18.8 | 4.9-10.7 | pass | - |
| gold | 3.38 | judge | 18.1 | 2.6-4.5 | pass | - |
| commodities | 2.12 | judge | 19.1 | 1.2-3.4 | pass | - |
| cash | 1.50 | judge | 0.6 | 1.4-2.7 | pass | - |

## Cross-section

- **return rises with risk** (pass): rank correlation 0.66 across 18 assets (minimum 0.3)
- **risky assets beat cash** (WARN): below cash: short_treasuries, intl_sovereigns

## Every check

- **us_large_cap**: plausible range pass (7.61% vs [2, 15] for equity); implied Sharpe pass (0.43 at 14.2% volatility, T-bill 1.54%); paper Exhibit 8 pass (+0.81pp from the paper's judge value 6.8% (March 2026))
- **us_small_cap**: plausible range pass (7.52% vs [2, 15] for equity); implied Sharpe pass (0.32 at 18.6% volatility, T-bill 1.54%); paper Exhibit 8 pass (-0.68pp from the paper's judge value 8.2% (March 2026))
- **us_value**: plausible range pass (8.31% vs [2, 15] for equity); implied Sharpe pass (0.48 at 14.2% volatility, T-bill 1.54%); paper Exhibit 8 pass (+0.81pp from the paper's judge value 7.5% (March 2026))
- **us_growth**: plausible range pass (7.14% vs [2, 15] for equity); implied Sharpe pass (0.35 at 16.1% volatility, T-bill 1.54%); paper Exhibit 8 pass (+0.94pp from the paper's judge value 6.2% (March 2026))
- **intl_developed**: plausible range pass (6.34% vs [2, 15] for equity); implied Sharpe pass (0.30 at 15.9% volatility, T-bill 1.54%); paper Exhibit 8 pass (-0.36pp from the paper's judge value 6.7% (March 2026))
- **emerging_markets**: plausible range pass (8.20% vs [2, 15] for equity); implied Sharpe pass (0.29 at 23.0% volatility, T-bill 1.54%); paper Exhibit 8 pass (+0.00pp from the paper's judge value 8.2% (March 2026))
- **short_treasuries**: plausible range pass (1.44% vs [0, 12] for fixed_income); yield anchor pass (+0.01pp from the yield building block (1.43%)); implied Sharpe pass (-0.06 at 1.6% volatility, T-bill 1.54%)
- **intermediate_treasuries**: plausible range pass (1.89% vs [0, 12] for fixed_income); yield anchor pass (+0.17pp from the yield building block (1.72%)); implied Sharpe pass (0.06 at 6.2% volatility, T-bill 1.54%)
- **long_treasuries**: plausible range pass (2.69% vs [0, 12] for fixed_income); yield anchor pass (+0.04pp from the yield building block (2.65%)); implied Sharpe pass (0.10 at 11.8% volatility, T-bill 1.54%)
- **ig_corporates**: plausible range pass (3.00% vs [0, 12] for fixed_income); yield anchor pass (+0.06pp from the yield building block (2.94%)); implied Sharpe pass (0.23 at 6.4% volatility, T-bill 1.54%)
- **hy_corporates**: plausible range pass (3.69% vs [0, 12] for fixed_income); yield anchor pass (+0.08pp from the yield building block (3.61%)); implied Sharpe pass (0.25 at 8.5% volatility, T-bill 1.54%)
- **intl_sovereigns**: plausible range pass (1.20% vs [0, 12] for fixed_income); yield anchor pass (+0.52pp from the yield building block (0.68%)); implied Sharpe pass (-0.04 at 8.0% volatility, T-bill 1.54%)
- **intl_corporates**: plausible range pass (2.70% vs [0, 12] for fixed_income); implied Sharpe pass (0.14 at 8.5% volatility, T-bill 1.54%)
- **usd_em_debt**: plausible range pass (5.29% vs [0, 12] for fixed_income); implied Sharpe pass (0.26 at 14.5% volatility, T-bill 1.54%)
- **reits**: plausible range pass (8.11% vs [0, 15] for real_assets); implied Sharpe pass (0.35 at 18.8% volatility, T-bill 1.54%); paper Exhibit 8 pass (-0.19pp from the paper's judge value 8.3% (March 2026))
- **gold**: plausible range pass (3.38% vs [0, 15] for real_assets); implied Sharpe pass (0.10 at 18.1% volatility, T-bill 1.54%)
- **commodities**: plausible range pass (2.12% vs [0, 15] for real_assets); implied Sharpe pass (0.03 at 19.1% volatility, T-bill 1.54%)
- **cash**: plausible range pass (1.50% vs [0, 8] for cash); yield anchor pass (-0.04pp from the yield building block (1.54%))

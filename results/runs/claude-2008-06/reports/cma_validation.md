# CMA validation as of 2008-06-30

Overall: **WARN**. Estimates checked: judged CMAs. Ranges: `config/cma_validation.yaml`.

| asset | estimate % | source | vol % | candidate range | status | warnings |
|---|---|---|---|---|---|---|
| us_large_cap | 7.85 | judge | 13.6 | 6.9-11.7 | pass | - |
| us_small_cap | 8.64 | judge | 17.8 | 7.5-9.9 | pass | - |
| us_value | 9.90 | judge | 13.1 | 8.9-11.5 | pass | - |
| us_growth | 7.30 | judge | 16.6 | 5.0-10.1 | pass | - |
| intl_developed | 7.45 | judge | 13.9 | 5.3-10.4 | pass | - |
| emerging_markets | 11.08 | judge | 23.5 | 10.3-12.1 | pass | - |
| short_treasuries | 2.77 | judge | 1.9 | 2.7-3.2 | pass | - |
| intermediate_treasuries | 4.21 | judge | 6.1 | 4.0-5.2 | pass | - |
| long_treasuries | 5.25 | judge | 9.5 | 5.0-6.2 | pass | - |
| ig_corporates | 5.61 | judge | 5.2 | 4.2-5.9 | pass | - |
| hy_corporates | 6.70 | judge | 5.5 | 4.4-7.9 | WARN | implied Sharpe: 0.92 at 5.5% volatility, T-bill 1.64% |
| intl_sovereigns | 4.07 | judge | 7.6 | 3.9-5.3 | pass | - |
| intl_corporates | 4.82 | judge | 7.6 | 4.6-5.2 | pass | - |
| usd_em_debt | 11.31 | judge | 16.4 | 11.3-13.0 | pass | - |
| reits | 8.30 | judge | 14.0 | 5.3-13.3 | pass | - |
| gold | 4.28 | judge | 18.3 | 3.2-6.8 | pass | - |
| commodities | 6.95 | judge | 19.1 | 6.4-10.0 | pass | - |
| cash | 2.11 | judge | 0.5 | 1.6-4.0 | pass | - |

## Cross-section

- **return rises with risk** (pass): rank correlation 0.66 across 18 assets (minimum 0.3)
- **risky assets beat cash** (pass): every risky asset is above cash

## Every check

- **us_large_cap**: plausible range pass (7.85% vs [2, 15] for equity); implied Sharpe pass (0.46 at 13.6% volatility, T-bill 1.64%); paper Exhibit 8 pass (+1.05pp from the paper's judge value 6.8% (March 2026))
- **us_small_cap**: plausible range pass (8.64% vs [2, 15] for equity); implied Sharpe pass (0.39 at 17.8% volatility, T-bill 1.64%); paper Exhibit 8 pass (+0.44pp from the paper's judge value 8.2% (March 2026))
- **us_value**: plausible range pass (9.90% vs [2, 15] for equity); implied Sharpe pass (0.63 at 13.1% volatility, T-bill 1.64%); paper Exhibit 8 pass (+2.40pp from the paper's judge value 7.5% (March 2026))
- **us_growth**: plausible range pass (7.30% vs [2, 15] for equity); implied Sharpe pass (0.34 at 16.6% volatility, T-bill 1.64%); paper Exhibit 8 pass (+1.10pp from the paper's judge value 6.2% (March 2026))
- **intl_developed**: plausible range pass (7.45% vs [2, 15] for equity); implied Sharpe pass (0.42 at 13.9% volatility, T-bill 1.64%); paper Exhibit 8 pass (+0.75pp from the paper's judge value 6.7% (March 2026))
- **emerging_markets**: plausible range pass (11.08% vs [2, 15] for equity); implied Sharpe pass (0.40 at 23.5% volatility, T-bill 1.64%); paper Exhibit 8 pass (+2.88pp from the paper's judge value 8.2% (March 2026))
- **short_treasuries**: plausible range pass (2.77% vs [0, 12] for fixed_income); yield anchor pass (+0.11pp from the yield building block (2.66%)); implied Sharpe pass (0.61 at 1.9% volatility, T-bill 1.64%)
- **intermediate_treasuries**: plausible range pass (4.21% vs [0, 12] for fixed_income); yield anchor pass (+0.22pp from the yield building block (3.99%)); implied Sharpe pass (0.42 at 6.1% volatility, T-bill 1.64%)
- **long_treasuries**: plausible range pass (5.25% vs [0, 12] for fixed_income); yield anchor pass (+0.24pp from the yield building block (5.01%)); implied Sharpe pass (0.38 at 9.5% volatility, T-bill 1.64%)
- **ig_corporates**: plausible range pass (5.61% vs [0, 12] for fixed_income); yield anchor pass (-0.29pp from the yield building block (5.90%)); implied Sharpe pass (0.76 at 5.2% volatility, T-bill 1.64%)
- **hy_corporates**: plausible range pass (6.70% vs [0, 12] for fixed_income); yield anchor pass (-1.22pp from the yield building block (7.92%)); implied Sharpe WARN (0.92 at 5.5% volatility, T-bill 1.64%)
- **intl_sovereigns**: plausible range pass (4.07% vs [0, 12] for fixed_income); yield anchor pass (+0.14pp from the yield building block (3.93%)); implied Sharpe pass (0.32 at 7.6% volatility, T-bill 1.64%)
- **intl_corporates**: plausible range pass (4.82% vs [0, 12] for fixed_income); implied Sharpe pass (0.42 at 7.6% volatility, T-bill 1.64%)
- **usd_em_debt**: plausible range pass (11.31% vs [0, 12] for fixed_income); implied Sharpe pass (0.59 at 16.4% volatility, T-bill 1.64%)
- **reits**: plausible range pass (8.30% vs [0, 15] for real_assets); implied Sharpe pass (0.48 at 14.0% volatility, T-bill 1.64%); paper Exhibit 8 pass (+0.00pp from the paper's judge value 8.3% (March 2026))
- **gold**: plausible range pass (4.28% vs [0, 15] for real_assets); implied Sharpe pass (0.14 at 18.3% volatility, T-bill 1.64%)
- **commodities**: plausible range pass (6.95% vs [0, 15] for real_assets); implied Sharpe pass (0.28 at 19.1% volatility, T-bill 1.64%)
- **cash**: plausible range pass (2.11% vs [0, 8] for cash); yield anchor pass (+0.47pp from the yield building block (1.64%))

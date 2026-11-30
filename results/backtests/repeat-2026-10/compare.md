# Run-to-run variation: `repeat-2026-10`

Decision 72: repeated runs may choose differently; the variation is acceptable when every run is IPS-compliant, reasoned and grounded (its rationale and memo quote only figures its evidence contains). `grounded` is blank for runs made before the check.

| run | as_of | ensemble | rule_choice | return_pct | vol_pct | sharpe | effective_n | equity_pct | figures_checked | figures_unsupported | ips_compliant | reasoned | grounded | acceptable |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| claude3 | 2026-10-01 | regime_conditional | - | 6.74 | 8.00 | 0.39 | 14.80 | 36.50 | - | - | True | True | None | True |
| claude4 | 2026-10-01 | regime_conditional | - | 6.77 | 8.00 | 0.39 | 14.90 | 36.60 | - | - | True | True | None | True |
| claude4-cio | 2026-10-01 | regime_conditional | regime_conditional | 6.77 | 8.00 | 0.39 | 14.90 | 36.60 | 103.00 | 2.00 | True | True | True | True |


## Pairs

| runs | same_ensemble | holdings_different_pct | return_diff_pp | equity_diff_pp |
|---|---|---|---|---|
| claude3 vs claude4 | True | 3.40 | 0.03 | 0.10 |
| claude3 vs claude4-cio | True | 3.40 | 0.03 | 0.10 |
| claude4 vs claude4-cio | True | 0.00 | 0.00 | 0.00 |


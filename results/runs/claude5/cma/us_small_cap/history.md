# US Small Cap (IWM) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | 11.1% | 17.0% | 0.48 | -8.7% | -8.7% | 0% |
| 3y | 36 | 16.3% | 18.5% | 0.68 | -19.0% | -8.7% | 0% |
| 5y | 60 | 5.9% | 20.8% | 0.19 | -25.1% | -8.7% | 0% |
| 10y | 120 | 8.9% | 20.6% | 0.40 | -32.3% | -8.7% | 0% |
| since_1990 | 443 | 9.5% | 19.4% | 0.43 | -52.5% | -8.7% | 28% |
| full | 563 | 7.3% | 21.0% | 0.25 | -63.3% | -8.7% | 44% |

## Return history sources

- `french:6_Portfolios_2x3[mean(SMALL LoBM, ME1 BM2, SMALL HiBM)]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `NAESX` (index_fund): 1980-02-29 to 2000-05-31, 244 months
- `IWM` (etf): 2000-06-30 to 2026-11-30, 318 months

Recent ETF daily volatility: 3-month 20.6%, 1-year 18.9%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.

# US Small Cap (IWM) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -10.6% | 14.8% | -0.89 | -18.2% | -10.6% | 0% |
| 3y | 36 | 7.9% | 13.3% | 0.34 | -18.2% | -10.6% | 0% |
| 5y | 60 | 12.4% | 14.1% | 0.69 | -18.2% | -10.6% | 0% |
| 10y | 120 | 6.4% | 19.9% | 0.24 | -36.1% | -10.6% | 20% |
| since_1990 | 221 | 10.3% | 18.0% | 0.41 | -36.1% | -10.6% | 57% |
| full | 341 | 6.4% | 21.3% | 0.13 | -63.3% | -10.6% | 72% |

## Return history sources

- `french:6_Portfolios_2x3[mean(SMALL LoBM, ME1 BM2, SMALL HiBM)]` (academic_index): 1980-01-31 to 1980-01-31, 1 months
- `NAESX` (index_fund): 1980-02-29 to 2000-05-31, 244 months
- `IWM` (etf): 2000-06-30 to 2008-05-31, 96 months

Recent ETF daily volatility: 3-month 19.2%, 1-year 25.0%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.

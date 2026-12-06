# US Growth (IWF) - historical analysis

As of 2026-12-03; monthly returns from 1980-01-31 through 2026-11-30.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -6.2% | 19.5% | -0.43 | -12.8% | -12.8% | 0% |
| 3y | 36 | 15.8% | 16.4% | 0.72 | -12.8% | -12.8% | 0% |
| 5y | 60 | 8.8% | 19.4% | 0.34 | -30.7% | -12.8% | 0% |
| 10y | 120 | 16.6% | 18.1% | 0.81 | -30.7% | -12.8% | 0% |
| since_1990 | 443 | 10.9% | 16.9% | 0.54 | -61.9% | -12.8% | 28% |
| full | 563 | 11.9% | 17.2% | 0.51 | -61.9% | -12.8% | 44% |

## Return history sources

- `french:6_Portfolios_2x3[BIG LoBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIGRX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWF` (etf): 2000-06-30 to 2026-11-30, 318 months

Recent ETF daily volatility: 3-month 31.4%, 1-year 22.2%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.

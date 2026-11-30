# US Growth (IWF) - historical analysis

As of 2008-06-30; monthly returns from 1980-01-31 through 2008-05-31.

| Window | Months | Return p.a. | Volatility | Sharpe | Max drawdown | Current DD | Proxy share |
|---|---|---|---|---|---|---|---|
| 1y | 12 | -0.7% | 13.1% | -0.24 | -13.8% | -6.1% | 0% |
| 3y | 36 | 8.1% | 10.0% | 0.43 | -13.8% | -6.1% | 0% |
| 5y | 60 | 9.0% | 9.6% | 0.63 | -13.8% | -6.1% | 0% |
| 10y | 120 | 1.6% | 18.4% | -0.00 | -61.9% | -30.3% | 20% |
| since_1990 | 221 | 9.0% | 16.6% | 0.36 | -61.9% | -30.3% | 57% |
| full | 341 | 11.3% | 17.2% | 0.38 | -61.9% | -30.3% | 72% |

## Return history sources

- `french:6_Portfolios_2x3[BIG LoBM]` (academic_index): 1980-01-31 to 1992-10-31, 154 months
- `VIGRX` (index_fund): 1992-11-30 to 2000-05-31, 91 months
- `IWF` (etf): 2000-06-30 to 2008-05-31, 96 months

Recent ETF daily volatility: 3-month 16.3%, 1-year 18.9%.

Pre-ETF months come from proxies; `docs/asset_data_map.md` reports each proxy's tracking error against the ETF.

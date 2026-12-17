# Stress tests, as of 2026-12-31

Historical windows replay actual returns with quarterly rebalancing (return over the window; worst drawdown inside it). Hypothetical shocks are one-step moves from `config/stress.yaml`. Percent.

| scenario | kind | recommendation | benchmark | equal_weight_18 | recommendation - benchmark |
|---|---|---|---|---|---|
| bond_rout_1994 | historical | -5.4 | -5.2 | -4.7 | -0.2 |
| ltcm_russia_1998 | historical | -2.2 | -3.2 | -4.8 | +1.0 |
| dot_com_bust | historical | -0.9 | -19.3 | -4.2 | +18.3 |
| global_financial_crisis | historical | -21.1 | -30.4 | -26.5 | +9.3 |
| euro_crisis_2011 | historical | -3.9 | -6.0 | -7.6 | +2.1 |
| taper_tantrum_2013 | historical | -4.2 | -1.7 | -4.8 | -2.5 |
| china_oil_2015 | historical | -3.5 | -2.6 | -5.9 | -0.8 |
| q4_2018 | historical | -4.2 | -7.0 | -5.3 | +2.8 |
| covid_crash | historical | -8.2 | -10.1 | -11.2 | +1.9 |
| inflation_shock_2022 | historical | -16.6 | -17.7 | -17.4 | +1.1 |
| equity_crash | hypothetical | -11.3 | -17.1 | -13.8 | +5.8 |
| stagflation | hypothetical | -9.7 | -15.0 | -10.0 | +5.3 |
| rates_up_200bp | hypothetical | -11.4 | -10.9 | -10.7 | -0.5 |
| stock_bond_correlation_flip | hypothetical | -13.8 | -17.1 | -14.0 | +3.3 |

## Scenarios

- **bond_rout_1994** (1994-02-28 to 1994-11-30): Fed tightening surprise; Treasuries and mortgages sell off
- **ltcm_russia_1998** (1998-07-31 to 1998-09-30): Russian default and the LTCM unwind; credit and EM sell off
- **dot_com_bust** (2000-04-30 to 2002-09-30): US equities fall about 45% from the March 2000 peak
- **global_financial_crisis** (2007-11-30 to 2009-02-28): Lehman and the credit crisis, peak to trough of US equities
- **euro_crisis_2011** (2011-05-31 to 2011-09-30): Euro sovereign stress and the US downgrade
- **taper_tantrum_2013** (2013-05-31 to 2013-06-30): Bond yields jump on the Fed's tapering signal
- **china_oil_2015** (2015-06-30 to 2016-02-29): China devaluation and the oil collapse
- **q4_2018** (2018-10-31 to 2018-12-31): Fed tightening and growth scare
- **covid_crash** (2020-02-29 to 2020-03-31): The February-March 2020 crash
- **inflation_shock_2022** (2022-01-31 to 2022-10-31): Stocks and bonds fall together as rates rise
- **equity_crash**: A 30% equity drawdown with a flight to quality
- **stagflation**: Inflation surprise with weak growth; real assets the only refuge
- **rates_up_200bp**: A parallel 200bp rise in yields; bonds lose about duration x 2%
- **stock_bond_correlation_flip**: Stocks and bonds fall together, as in 2022

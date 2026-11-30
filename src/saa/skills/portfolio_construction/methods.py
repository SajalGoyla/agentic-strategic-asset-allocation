"""Portfolio-construction methods: the optimisers, with no LLM anywhere.

Ang, Azimbayev & Kim (2026) Exhibit 5 groups the methods into four families, all four of which
are implemented here, plus the PC-researcher's library and the adversarial diversifier:

* **Heuristic** — equal weight, inverse volatility, inverse variance, market-cap weight and
  volatility targeting. §3.4: these "avoid optimization-driven estimation error and dominate
  when expected returns are poorly measured" (DeMiguel, Garlappi and Uppal 2009). None of them
  reads a CMA.
* **Return-optimized** — maximum Sharpe ratio, Black–Litterman and the resampled efficient
  frontier. These "explicitly use return forecasts from the asset class agents", so they are
  the methods that inherit whatever error is in the CMAs.
* **Risk-structured** — risk parity, hierarchical risk parity and maximum diversification:
  "optimize risk metrics without explicit return forecasts, on the premise that the covariance
  matrix is more reliably estimated than expected returns".
* **Non-traditional** — CVaR minimisation and tail-risk parity, which "address limitations of
  variance-based frameworks". They read historical return scenarios, not just the covariance.
* **Researcher library** (``RESEARCH_LIBRARY``) — methods the PC-researcher may propose because
  the registry does not span them, and the **adversarial diversifier**, which needs every other
  proposal before it can run.

Every method returns long-only, fully invested weights, because the ratified IPS permits no
shorting and no leverage. The ratified IPS sets no per-asset or per-group caps, so a method may
concentrate; that is deliberate (docs/ips.md) and the risk limits are what binds.

**Units.** This module works in decimals, not percent: the covariance matrix arrives from
`covariance.json` in decimal-squared (a 20% volatility is a variance of 0.04), which is the form
the standard formulas assume, so Black-Litterman's pi = delta * Sigma * w needs no scaling
factor. Expected returns and the risk-free rate are decimals to match. `analysis.py` converts
once at the boundary and everything the pipeline writes is percent, per the project convention.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass, replace

import numpy as np
import pandas as pd
from scipy.cluster.hierarchy import leaves_list, linkage
from scipy.optimize import linprog, minimize
from scipy.spatial.distance import squareform

log = logging.getLogger(__name__)

# Below this the weight is treated as zero, so a 1e-17 residue never reaches a contract.
WEIGHT_FLOOR = 1e-9


@dataclass(frozen=True)
class PortfolioInputs:
    """What every method may read. Heuristic methods ignore ``expected_returns``."""

    asset_ids: list[str]
    covariance: pd.DataFrame  # annualised, decimal-squared (0.04 == 20% volatility)
    expected_returns: pd.Series | None = None  # annualised decimal (0.07 == 7%)
    risk_free: float = 0.0  # annualised decimal
    market_weights: pd.Series | None = None  # for Black-Litterman equilibrium
    # Monthly decimal returns, months x assets, every asset present: the non-traditional
    # methods' scenarios.
    scenarios: pd.DataFrame | None = None
    cash_id: str | None = None  # the asset volatility targeting de-risks into
    target_volatility: float = 0.10  # annualised decimal; the IPS band's midpoint
    # Black-Litterman: the CMA judge's confidence in each asset's view, in (0, 1) (Idzorek
    # 2005). None gives He and Litterman's default, Ω = diag(τΣ).
    view_confidences: pd.Series | None = None

    def __post_init__(self) -> None:
        missing = [a for a in self.asset_ids if a not in self.covariance.index]
        if missing:
            raise ValueError(f"covariance matrix is missing {missing}")

    @property
    def sigma(self) -> np.ndarray:
        return self.covariance.loc[self.asset_ids, self.asset_ids].to_numpy(dtype=float)

    @property
    def volatilities(self) -> np.ndarray:
        return np.sqrt(np.diag(self.sigma))

    @property
    def scenario_matrix(self) -> np.ndarray:
        if self.scenarios is None or self.scenarios.empty:
            raise ValueError("this method needs historical return scenarios; none were supplied")
        return self.scenarios[self.asset_ids].to_numpy(dtype=float)

    @property
    def mu(self) -> np.ndarray:
        if self.expected_returns is None:
            raise ValueError("this method needs expected returns; none were supplied")
        return self.expected_returns.reindex(self.asset_ids).to_numpy(dtype=float)


def _normalise(weights: np.ndarray, asset_ids: list[str]) -> pd.Series:
    """Clip tiny residues, renormalise to 1, and return a labelled series."""
    w = np.where(np.abs(weights) < WEIGHT_FLOOR, 0.0, weights)
    w = np.clip(w, 0.0, None)
    total = w.sum()
    if total <= 0:
        raise ValueError("optimiser produced no positive weights")
    return pd.Series(w / total, index=asset_ids, dtype="float64")


# ------------------------------------------------------------------------------- heuristic
def equal_weight(inputs: PortfolioInputs) -> pd.Series:
    """1/N. DeMiguel, Garlappi and Uppal (2009): hard to beat out of sample precisely because
    it estimates nothing."""
    n = len(inputs.asset_ids)
    return _normalise(np.ones(n) / n, inputs.asset_ids)


def inverse_volatility(inputs: PortfolioInputs) -> pd.Series:
    """Weights proportional to 1/σ (Kirby and Ostdiek 2012). Uses only the diagonal, so it is
    immune to correlation estimation error."""
    vols = inputs.volatilities
    if np.any(vols <= 0):
        raise ValueError("inverse volatility needs positive volatilities")
    return _normalise(1.0 / vols, inputs.asset_ids)


def market_cap_weight(inputs: PortfolioInputs) -> pd.Series:
    """Sharpe (1964): hold the market. Here the market is the 18 ETFs' market values, the same
    proxy Black-Litterman reverse-optimises -- ETF sizes, not asset-class sizes. The paper's CIO
    gave it the largest ensemble weight (11.1%, Exhibit 10)."""
    if inputs.market_weights is None:
        raise ValueError("market-cap weight needs market weights; none were supplied")
    weights = inputs.market_weights.reindex(inputs.asset_ids).fillna(0.0).to_numpy(dtype=float)
    return _normalise(weights, inputs.asset_ids)


VOL_TARGET_LOOKBACK_MONTHS = 12


def volatility_targeting(inputs: PortfolioInputs) -> pd.Series:
    """Moreira and Muir (2017): scale risk exposure inversely to recent volatility.

    The risky sleeve is equal weight across every asset except cash. Its volatility over the
    last ``VOL_TARGET_LOOKBACK_MONTHS`` of scenarios (the long-run covariance when there are no
    scenarios) sets the exposure: c = min(1, target / recent volatility), with 1 - c in cash.
    The IPS allows no leverage, so a calm market caps exposure at 100% rather than scaling up.
    The target is the IPS band's midpoint, so this is the one method aimed at the band.
    """
    if inputs.cash_id is None or inputs.cash_id not in inputs.asset_ids:
        raise ValueError("volatility targeting needs the cash asset to de-risk into")
    risky = [a for a in inputs.asset_ids if a != inputs.cash_id]
    sleeve = pd.Series(1.0 / len(risky), index=risky)
    if inputs.scenarios is not None and len(inputs.scenarios) >= VOL_TARGET_LOOKBACK_MONTHS:
        recent = inputs.scenarios[risky].iloc[-VOL_TARGET_LOOKBACK_MONTHS:] @ sleeve
        volatility = float(recent.std(ddof=1) * np.sqrt(12))
    else:
        sub = inputs.covariance.loc[risky, risky].to_numpy(dtype=float)
        volatility = float(np.sqrt(sleeve.to_numpy() @ sub @ sleeve.to_numpy()))
    exposure = min(1.0, inputs.target_volatility / volatility) if volatility > 0 else 1.0
    weights = (sleeve * exposure).reindex(inputs.asset_ids).fillna(0.0)
    weights[inputs.cash_id] = 1.0 - exposure
    return _normalise(weights.to_numpy(), inputs.asset_ids)


def inverse_variance(inputs: PortfolioInputs) -> pd.Series:
    """Weights proportional to 1/σ². Tilts harder toward low-volatility assets than inverse
    volatility, and is the minimum-variance solution when correlations are assumed equal."""
    variances = np.diag(inputs.sigma)
    if np.any(variances <= 0):
        raise ValueError("inverse variance needs positive variances")
    return _normalise(1.0 / variances, inputs.asset_ids)


# ------------------------------------------------------------------------ return-optimized
def max_sharpe(inputs: PortfolioInputs) -> pd.Series:
    """Long-only tangency portfolio (Markowitz 1952).

    Maximising the Sharpe ratio is not convex in the weights, but minimising its negative under
    a simplex constraint is well behaved for 18 assets. SLSQP is started from equal weight and
    from inverse volatility, and the better solution wins: a single start can stop at a local
    optimum when the covariance matrix is close to singular.
    """
    sigma, mu = inputs.sigma, inputs.mu
    excess = mu - inputs.risk_free
    n = len(inputs.asset_ids)

    def negative_sharpe(w: np.ndarray) -> float:
        variance = float(w @ sigma @ w)
        if variance <= 0:
            return 0.0
        return -float(w @ excess) / np.sqrt(variance)

    constraints = {"type": "eq", "fun": lambda w: w.sum() - 1.0}
    bounds = [(0.0, 1.0)] * n
    starts = [np.ones(n) / n, inverse_volatility(inputs).to_numpy()]

    best, best_value = None, np.inf
    for start in starts:
        result = minimize(
            negative_sharpe,
            start,
            method="SLSQP",
            bounds=bounds,
            constraints=[constraints],
            options={"maxiter": 500, "ftol": 1e-10},
        )
        if result.success and result.fun < best_value:
            best, best_value = result.x, result.fun

    if best is None:
        raise ValueError("max Sharpe optimisation did not converge from either start")
    return _normalise(best, inputs.asset_ids)


RESAMPLE_DRAWS = 200
RESAMPLE_MONTHS = 120
RESAMPLE_SEED = 20260930


def resampled_efficient_frontier(
    inputs: PortfolioInputs,
    *,
    draws: int = RESAMPLE_DRAWS,
    months: int = RESAMPLE_MONTHS,
    seed: int = RESAMPLE_SEED,
) -> pd.Series:
    """Michaud (1998): average the optimal portfolio over many plausible versions of the inputs.

    Draw ``months`` of monthly returns from N(μ/12, Σ/12), re-estimate μ and Σ from the draw,
    solve the long-only maximum-Sharpe problem on the re-estimate, and average the weights over
    ``draws`` draws. A tangency portfolio that depends on a small difference between two noisy
    expected returns flips between draws and averages out, so the result keeps what is robust in
    the CMAs and drops what is noise -- the remedy for maximum Sharpe's concentration. Ten years
    of data is the information the draw pretends the CMAs carry [proposed]; the seed is fixed so
    the method is deterministic.
    """
    total = np.zeros(len(inputs.asset_ids))
    for draw in resampled_draws(inputs, draws=draws, months=months, seed=seed):
        try:
            total += max_sharpe(draw).to_numpy()
        except ValueError:
            continue  # a draw with no positive excess return has no tangency portfolio
    if total.sum() <= 0:
        raise ValueError("no resampled draw produced a tangency portfolio")
    return _normalise(total, inputs.asset_ids)


def implied_equilibrium_returns(inputs: PortfolioInputs, *, risk_aversion: float) -> pd.Series:
    """Reverse-optimised returns π = δ Σ w_mkt (Black and Litterman 1992)."""
    if inputs.market_weights is None:
        raise ValueError("Black-Litterman needs market weights")
    weights = inputs.market_weights.reindex(inputs.asset_ids).fillna(0.0).to_numpy(dtype=float)
    total = weights.sum()
    if total <= 0:
        raise ValueError("market weights must be positive")
    pi = risk_aversion * inputs.sigma @ (weights / total)
    return pd.Series(pi + inputs.risk_free, index=inputs.asset_ids, dtype="float64")


def black_litterman(
    inputs: PortfolioInputs,
    *,
    risk_aversion: float = 2.5,
    tau: float = 0.05,
    view_confidence: float = 1.0,
) -> pd.Series:
    """Black and Litterman (1992), with the asset-class agents' CMAs as the views.

    The market portfolio is reverse-optimised into equilibrium returns, then blended with the
    judged CMAs. Each asset carries its own absolute view, so P is the identity and the
    posterior has the closed form

        μ_bl = [(τΣ)⁻¹ + PᵀΩ⁻¹P]⁻¹ [(τΣ)⁻¹π + PᵀΩ⁻¹q]

    with Ω set by Idzorek's (2005) confidence method: ω_i = α_i τσ_i², α_i = (1 − c_i)/c_i,
    where c_i is the CMA judge's confidence in asset i's view (``VIEW_CONFIDENCE``; the
    closed form PyPortfolioOpt uses for absolute views). At 50% confidence α = 1 and Ω is He
    and Litterman's (1999) diag(τΣ), the standard default and what applies when no confidence
    is given: a view on a volatile asset is held less tightly than one on a stable asset either
    way. ``view_confidence`` scales every ω uniformly. The posterior then goes through the same
    long-only mean-variance step as ``max_sharpe``.

    This is why the method sits in the return-optimized family: without views it collapses to
    the market portfolio, and the whole point is that the CMAs move it away from that.
    """
    return max_sharpe(
        black_litterman_posterior(
            inputs, risk_aversion=risk_aversion, tau=tau, view_confidence=view_confidence
        )
    )


# ------------------------------------------------------------------------- shared helpers
def _simplex_minimize(objective, starts, n: int, constraints=(), gradient=None) -> np.ndarray:
    """Minimise over long-only, fully invested weights from several starts; keep the best."""
    bounds = [(0.0, 1.0)] * n
    cons = [{"type": "eq", "fun": lambda w: w.sum() - 1.0}, *constraints]
    best, best_value = None, np.inf
    for start in starts:
        result = minimize(
            objective,
            start,
            jac=gradient,
            method="SLSQP",
            bounds=bounds,
            constraints=cons,
            options={"maxiter": 1000, "ftol": 1e-12},
        )
        feasible = all(
            (c["fun"](result.x) >= -1e-7) if c["type"] == "ineq" else abs(c["fun"](result.x)) < 1e-6
            for c in cons
        )
        if feasible and result.fun < best_value:
            best, best_value = result.x, result.fun
    if best is None:
        raise ValueError("optimisation found no feasible solution from any start")
    return best


def sharpe_ratio(weights: np.ndarray, inputs: PortfolioInputs) -> float:
    variance = float(weights @ inputs.sigma @ weights)
    if variance <= 0:
        return 0.0
    return float(weights @ (inputs.mu - inputs.risk_free)) / np.sqrt(variance)


def sharpe_floor_constraint(inputs: PortfolioInputs, fraction: float) -> list[dict]:
    """Sharpe(w) >= fraction x the maximum Sharpe ratio: the floor §3.4 puts under both the
    researcher's maximum-entropy portfolio and the adversarial diversifier. No floor when the
    best attainable Sharpe ratio is not positive, since a fraction of it would be no floor."""
    best = sharpe_ratio(max_sharpe(inputs).to_numpy(), inputs)
    if best <= 0:
        return []
    floor = fraction * best
    return [{"type": "ineq", "fun": lambda w: sharpe_ratio(w, inputs) - floor}]


def risk_contributions(weights: np.ndarray, sigma: np.ndarray) -> np.ndarray:
    """Each asset's share of portfolio variance, w_i (Σw)_i / w'Σw; they sum to 1."""
    marginal = sigma @ weights
    return weights * marginal / float(weights @ marginal)


def equal_risk_contribution(sigma: np.ndarray) -> np.ndarray:
    """Long-only equal-risk-contribution weights for any positive semidefinite ``sigma``.

    Spinu (2013): minimise ½ y'Σy − (1/n) Σ log y over y > 0. The objective is strictly convex
    and its first-order condition is y_i (Σy)_i = 1/n for every i -- equal contributions -- so
    the solution exists, is unique, and normalising y gives the weights. This avoids the
    non-convex least-squares formulation, which stalls when risks differ by orders of
    magnitude, as they do between cash and equities here.
    """
    n = len(sigma)
    vols = np.sqrt(np.diag(sigma))
    start = 1.0 / vols / np.sqrt(n)

    def objective(y):
        return 0.5 * float(y @ sigma @ y) - float(np.log(y).sum()) / n

    def gradient(y):
        return sigma @ y - 1.0 / (n * y)

    result = minimize(
        objective,
        start,
        jac=gradient,
        method="L-BFGS-B",
        bounds=[(1e-12, None)] * n,
        options={"maxiter": 5000, "gtol": 1e-12, "ftol": 1e-15},
    )
    y = result.x
    return y / y.sum()


# ------------------------------------------------------------------------- risk-structured
def risk_parity(inputs: PortfolioInputs) -> pd.Series:
    """Equal risk contribution (Maillard, Roncalli and Teïletche 2010): every asset contributes
    the same share of portfolio variance. Uses the full covariance matrix but no returns."""
    return _normalise(equal_risk_contribution(inputs.sigma), inputs.asset_ids)


def _inverse_variance_weights(sigma: np.ndarray) -> np.ndarray:
    w = 1.0 / np.diag(sigma)
    return w / w.sum()


def hierarchical_order(sigma: np.ndarray) -> list[int]:
    """Quasi-diagonal order: single-linkage clustering on the correlation distance
    sqrt((1 - ρ) / 2), read off the dendrogram's leaves, so similar assets sit together."""
    vols = np.sqrt(np.diag(sigma))
    corr = np.clip(sigma / np.outer(vols, vols), -1.0, 1.0)
    distance = np.sqrt(np.clip((1.0 - corr) / 2.0, 0.0, None))
    np.fill_diagonal(distance, 0.0)
    tree = linkage(squareform(distance, checks=False), method="single")
    return [int(i) for i in leaves_list(tree)]


def hierarchical_risk_parity(inputs: PortfolioInputs) -> pd.Series:
    """López de Prado (2016). Order the assets by a correlation dendrogram, then bisect the
    ordering recursively, splitting each cluster's budget in inverse proportion to the variance
    of its two halves (each half held at inverse-variance weights). No matrix is inverted, so
    the result does not swing on a near-singular covariance matrix the way an optimiser does."""
    sigma = inputs.sigma
    order = hierarchical_order(sigma)
    weights = np.ones(len(sigma))
    clusters = [order]
    while clusters:
        nxt = []
        for cluster in clusters:
            if len(cluster) < 2:
                continue
            half = len(cluster) // 2
            left, right = cluster[:half], cluster[half:]
            variances = []
            for part in (left, right):
                sub = sigma[np.ix_(part, part)]
                w = _inverse_variance_weights(sub)
                variances.append(float(w @ sub @ w))
            alpha = 1.0 - variances[0] / (variances[0] + variances[1])
            weights[left] *= alpha
            weights[right] *= 1.0 - alpha
            nxt += [left, right]
        clusters = nxt
    return _normalise(weights, inputs.asset_ids)


# ------------------------------------------------------------------------- non-traditional
CVAR_CONFIDENCE = 0.95


def cvar_minimization(inputs: PortfolioInputs, *, confidence: float = CVAR_CONFIDENCE) -> pd.Series:
    """Minimise the historical expected shortfall of monthly returns (Rockafellar and Uryasev
    2000). Their auxiliary-variable form makes this a linear programme:

        min  α + 1/((1-β)T) Σ u_t   s.t.  u_t ≥ -r_t'w - α,  u_t ≥ 0,  Σw = 1,  w ≥ 0

    over the scenarios in ``inputs.scenarios``. At the optimum α is the VaR and the objective the
    CVaR. Uses the whole empirical distribution, so fat tails and asymmetry count, which a
    variance-based method cannot see.
    """
    r = inputs.scenario_matrix
    t, n = r.shape
    # Variables: w (n), alpha (1), u (t).
    cost = np.concatenate([np.zeros(n), [1.0], np.full(t, 1.0 / ((1.0 - confidence) * t))])
    # -r_t'w - alpha - u_t <= 0
    a_ub = np.hstack([-r, -np.ones((t, 1)), -np.eye(t)])
    b_ub = np.zeros(t)
    a_eq = np.concatenate([np.ones(n), [0.0], np.zeros(t)])[None, :]
    bounds = [(0.0, 1.0)] * n + [(None, None)] + [(0.0, None)] * t
    result = linprog(
        cost, A_ub=a_ub, b_ub=b_ub, A_eq=a_eq, b_eq=[1.0], bounds=bounds, method="highs"
    )
    if not result.success:
        raise ValueError(f"CVaR programme failed: {result.message}")
    return _normalise(result.x[:n], inputs.asset_ids)


def downside_covariance(scenarios: np.ndarray) -> np.ndarray:
    """Annualised semicovariance below each asset's mean (Estrada 2008): the co-movement of
    shortfalls only. It is a Gram matrix, so always positive semidefinite."""
    shortfall = np.minimum(scenarios - scenarios.mean(axis=0), 0.0)
    return 12.0 * shortfall.T @ shortfall / len(scenarios)


def tail_risk_parity(inputs: PortfolioInputs) -> pd.Series:
    """Equal risk contribution measured on downside risk rather than variance.

    Exhibit 5 cites Spinu (2013), whose convex algorithm this reuses; the risk measure is the
    downside semicovariance, so an asset is charged for how it falls with the others and not for
    upside volatility. An expected-shortfall budget was rejected: a hedge whose tail
    contribution is negative (Treasuries in an equity sell-off) cannot be given an equal
    positive share, so a long-only solution need not exist.
    """
    return _normalise(
        equal_risk_contribution(downside_covariance(inputs.scenario_matrix)), inputs.asset_ids
    )


# ------------------------------------------------------------------------ researcher library
SHARPE_FLOOR_FRACTION = 0.75  # §3.4: "a Sharpe-ratio floor of 75% of the maximum Sharpe"


def maximum_entropy(
    inputs: PortfolioInputs, *, floor_fraction: float = SHARPE_FLOOR_FRACTION
) -> pd.Series:
    """Bera and Park (2008): the most spread-out weights -- maximum Shannon entropy -- that still
    reach the Sharpe floor. The PC-researcher's proposal in the paper's March 2026 run. Without
    the floor it is equal weight; the floor is what makes it use the CMAs."""
    n = len(inputs.asset_ids)

    def negative_entropy(w):
        w = np.clip(w, 1e-12, None)
        return float((w * np.log(w)).sum())

    starts = [max_sharpe(inputs).to_numpy(), np.ones(n) / n]
    best = _simplex_minimize(
        negative_entropy, starts, n, sharpe_floor_constraint(inputs, floor_fraction)
    )
    return _normalise(best, inputs.asset_ids)


def maximum_diversification(inputs: PortfolioInputs) -> pd.Series:
    """Choueifaty and Coignard (2008): maximise the diversification ratio w'σ / √(w'Σw), the
    weighted average volatility over the portfolio volatility. Ranked first by the paper's peer
    vote (§4.3)."""
    sigma, vols = inputs.sigma, inputs.volatilities
    n = len(vols)

    def negative_ratio(w):
        variance = float(w @ sigma @ w)
        return -float(w @ vols) / np.sqrt(variance) if variance > 0 else 0.0

    starts = [np.ones(n) / n, inverse_volatility(inputs).to_numpy()]
    return _normalise(_simplex_minimize(negative_ratio, starts, n), inputs.asset_ids)


def downside_deviation(weights: np.ndarray, scenarios: np.ndarray, target: float) -> float:
    """Annualised root-mean-square shortfall of the portfolio below ``target`` per month."""
    shortfall = np.minimum(scenarios @ weights - target, 0.0)
    return float(np.sqrt(float((shortfall**2).mean()) * 12.0))


def mean_downside_risk(inputs: PortfolioInputs) -> pd.Series:
    """Maximise the Sortino ratio: excess expected return over downside deviation.

    Exhibit 5's "mean-downside risk" method, left out of the registry (decision 33) and kept
    here for the PC-researcher. It is the one objective in the library that asks for *return*
    per unit of downside risk: maximum entropy spreads weight and global minimum variance
    ignores returns, so both collapse toward the minimum-variance corner once the IPS
    volatility floor binds, while this one does not. The registry's CVaR minimisation and
    tail-risk parity also measure downside risk but neither trades it off against return.

    The shortfall target is the risk-free rate, so the denominator is the deviation below what
    cash would have returned -- the same reference the numerator uses.
    """
    scenarios = inputs.scenario_matrix
    monthly_target = inputs.risk_free / 12.0
    excess = inputs.mu - inputs.risk_free
    n = len(inputs.asset_ids)

    def negative_sortino(w: np.ndarray) -> float:
        risk = downside_deviation(w, scenarios, monthly_target)
        return -float(w @ excess) / risk if risk > 1e-12 else 0.0

    starts = [np.ones(n) / n, inverse_volatility(inputs).to_numpy()]
    return _normalise(_simplex_minimize(negative_sortino, starts, n), inputs.asset_ids)


def _objective_mean_downside_risk(w: np.ndarray, inputs: PortfolioInputs) -> float:
    risk = downside_deviation(w, inputs.scenario_matrix, inputs.risk_free / 12.0)
    excess = float(w @ (inputs.mu - inputs.risk_free))
    return -excess / risk if risk > 1e-12 else 0.0


def global_minimum_variance(inputs: PortfolioInputs) -> pd.Series:
    """Clarke, de Silva and Thorley (2006): the long-only portfolio of least variance."""
    sigma = inputs.sigma
    n = len(sigma)
    best = _simplex_minimize(
        lambda w: float(w @ sigma @ w),
        [np.ones(n) / n, inverse_variance(inputs).to_numpy()],
        n,
        gradient=lambda w: 2.0 * sigma @ w,
    )
    return _normalise(best, inputs.asset_ids)


# ------------------------------------------------------------------- adversarial diversifier
def adversarial_diversifier(
    inputs: PortfolioInputs,
    centroid: pd.Series,
    *,
    floor_fraction: float = SHARPE_FLOOR_FRACTION,
) -> pd.Series:
    """§3.4: "maximizes tracking variance relative to the ensemble centroid (the mean of all
    other PC weights), subject to a Sharpe-ratio floor of 75% of the maximum Sharpe portfolio".

    Maximising a convex function over the simplex has its optimum at or near a vertex, and
    SLSQP finds only local optima, so it starts from every single-asset portfolio as well as
    from maximum Sharpe and keeps the feasible start that moves furthest from the centroid.
    """
    sigma = inputs.sigma
    c = centroid.reindex(inputs.asset_ids).fillna(0.0).to_numpy(dtype=float)
    n = len(c)

    def negative_tracking_variance(w):
        d = w - c
        return -float(d @ sigma @ d)

    def gradient(w):
        return -2.0 * sigma @ (w - c)

    starts = [max_sharpe(inputs).to_numpy(), *np.eye(n)]
    best = _simplex_minimize(
        negative_tracking_variance,
        starts,
        n,
        sharpe_floor_constraint(inputs, floor_fraction),
        gradient=gradient,
    )
    return _normalise(best, inputs.asset_ids)


# --------------------------------------------------------------------- tuning toward the band
# Decision 49. A method is run as it is defined. Where it has a genuine parameter -- one the
# literature itself varies, not a change of what the method is -- and its portfolio falls
# outside the IPS volatility band, that parameter is turned toward the band: as far as the band
# edge, or as far as the parameter goes. Nothing is forced. A method with no such parameter, or
# whose parameter cannot reach, is proposed outside the band and the CRO, the vote and the CIO
# weigh it there; the IPS binds on the CIO's recommendation (§3.6), as in the paper.
#
# The tuned value is found by bisection on portfolio volatility, which every knob below moves
# monotonically: risk aversion along the long-only mean-variance frontier, the return target
# along the mean-CVaR frontier.

TUNING_STEPS = 40
TUNING_TOL = 1e-5  # decimal volatility, i.e. 0.001 percentage points
RISK_AVERSION_RANGE = (1e-3, 1e3)


def mean_variance(
    inputs: PortfolioInputs, risk_aversion: float, *, start: np.ndarray | None = None
) -> pd.Series:
    """Long-only mean-variance: maximise w'(mu - rf) - (gamma/2) w'Sigma w over the simplex.

    The risk-aversion parameter gamma is the classical knob of the return-optimised family: a
    low gamma walks the frontier toward the highest-return asset, a high one toward the minimum
    variance portfolio. The problem is a convex quadratic programme, so one start suffices,
    and ``start`` (a nearby solution) changes only how fast it is reached.
    """
    sigma, excess = inputs.sigma, inputs.mu - inputs.risk_free
    n = len(inputs.asset_ids)

    def objective(w):
        return -float(w @ excess) + 0.5 * risk_aversion * float(w @ sigma @ w)

    def gradient(w):
        return -excess + risk_aversion * sigma @ w

    x0 = np.ones(n) / n if start is None else np.asarray(start, dtype=float)
    best = _simplex_minimize(objective, [x0], n, gradient=gradient)
    return _normalise(best, inputs.asset_ids)


def cvar_with_return_target(
    inputs: PortfolioInputs, min_return: float, *, confidence: float = CVAR_CONFIDENCE
) -> pd.Series:
    """Rockafellar and Uryasev's (2000) own formulation: minimum CVaR subject to an expected
    return of at least ``min_return`` (annualised decimal). The expected return is the mean of
    the historical scenarios, so the method still reads no CMA."""
    r = inputs.scenario_matrix
    t, n = r.shape
    cost = np.concatenate([np.zeros(n), [1.0], np.full(t, 1.0 / ((1.0 - confidence) * t))])
    a_ub = np.hstack([-r, -np.ones((t, 1)), -np.eye(t)])
    b_ub = np.zeros(t)
    # 12 * mean(r)'w >= min_return
    target_row = np.concatenate([-12.0 * r.mean(axis=0), [0.0], np.zeros(t)])
    a_ub = np.vstack([a_ub, target_row])
    b_ub = np.append(b_ub, -min_return)
    a_eq = np.concatenate([np.ones(n), [0.0], np.zeros(t)])[None, :]
    bounds = [(0.0, 1.0)] * n + [(None, None)] + [(0.0, None)] * t
    result = linprog(
        cost, A_ub=a_ub, b_ub=b_ub, A_eq=a_eq, b_eq=[1.0], bounds=bounds, method="highs"
    )
    if not result.success:
        raise ValueError(f"CVaR programme with a return target failed: {result.message}")
    return _normalise(result.x[:n], inputs.asset_ids)


def black_litterman_posterior(
    inputs: PortfolioInputs,
    *,
    risk_aversion: float = 2.5,
    tau: float = 0.05,
    view_confidence: float = 1.0,
) -> PortfolioInputs:
    """The inputs with the Black-Litterman posterior in place of the CMAs (see
    ``black_litterman``)."""
    pi = implied_equilibrium_returns(inputs, risk_aversion=risk_aversion).to_numpy()
    q = inputs.mu
    tau_sigma = tau * inputs.sigma
    omega = np.diag(
        view_uncertainty(inputs)
        * np.maximum(np.diag(tau_sigma), 1e-12)
        / max(view_confidence, 1e-6)
    )
    tau_sigma_inv = np.linalg.pinv(tau_sigma)
    omega_inv = np.linalg.pinv(omega)
    posterior_mu = np.linalg.pinv(tau_sigma_inv + omega_inv) @ (tau_sigma_inv @ pi + omega_inv @ q)
    return replace(inputs, expected_returns=pd.Series(posterior_mu, index=inputs.asset_ids))


# Idzorek's confidence for each label the CMA judge can give (`Confidence`). Medium is 50%,
# where Idzorek's Ω equals He and Litterman's, so a run of medium-confidence views reproduces
# the standard default; each step up or down roughly halves or doubles a view's variance.
VIEW_CONFIDENCE = {"low": 0.25, "medium": 0.5, "medium_high": 0.65, "high": 0.8}


def view_uncertainty(inputs: PortfolioInputs) -> np.ndarray:
    """Idzorek's α_i = (1 − c_i)/c_i per asset; 1 (He-Litterman) where no confidence is given."""
    if inputs.view_confidences is None:
        return np.ones(len(inputs.asset_ids))
    c = inputs.view_confidences.reindex(inputs.asset_ids).fillna(0.5).clip(0.05, 0.95)
    c = c.to_numpy(dtype=float)
    return (1.0 - c) / c


@dataclass(frozen=True)
class Knob:
    """A method's own tunable parameter."""

    parameter: str  # the contract's name for it, e.g. "risk_aversion"
    description: str  # for the agent's prompt
    # inputs -> (value -> weights). Preparing once lets a costly method (the resampled
    # frontier's 200 draws) be re-run at many values cheaply.
    prepare: object  # Callable[[PortfolioInputs], Callable[[float], pd.Series]]
    low: float
    high: float
    riskier_when_higher: bool
    log_scale: bool = True
    report_scale: float = 1.0  # value in the contract = value x this (100 for a return)
    # What the method produces before tuning, said plainly: the default is a portfolio, not a
    # value of the parameter, and an agent left to guess named the wrong number (decision 53).
    default_point: str = "the method's own portfolio"

    def reported(self, value: float) -> float:
        return value * self.report_scale


@dataclass(frozen=True)
class Tuning:
    """What tuning a knob did. Volatilities are decimals."""

    knob: Knob
    value: float
    untuned_volatility: float
    volatility: float
    reached_band: bool
    untuned_sharpe: float | None = None


def portfolio_volatility(weights: pd.Series | np.ndarray, sigma: np.ndarray) -> float:
    w = weights.to_numpy(dtype=float) if isinstance(weights, pd.Series) else weights
    return float(np.sqrt(max(float(w @ sigma @ w), 0.0)))


def tune_toward_band(
    knob: Knob, inputs: PortfolioInputs, untuned: pd.Series, floor: float, cap: float
) -> tuple[pd.Series, Tuning | None]:
    """Turn ``knob`` until the portfolio's volatility reaches the band edge it lies beyond, or
    as far as the knob goes. Returns the untuned weights and None when already in the band."""
    sigma = inputs.sigma
    untuned_vol = portfolio_volatility(untuned, sigma)
    if floor - TUNING_TOL <= untuned_vol <= cap + TUNING_TOL:
        return untuned, None
    raise_risk = untuned_vol < floor
    target = floor if raise_risk else cap
    at = knob.prepare(inputs)
    untuned_sharpe = sharpe_ratio(untuned.to_numpy(dtype=float), inputs)

    risky, safe = (knob.high, knob.low) if knob.riskier_when_higher else (knob.low, knob.high)
    if not raise_risk:
        risky, safe = safe, risky  # moving toward less risk
    far = at(risky)
    far_vol = portfolio_volatility(far, sigma)
    beyond = far_vol < target if raise_risk else far_vol > target
    if beyond:  # the knob's end of range still falls short: as close as the method gets
        return far, Tuning(knob, risky, untuned_vol, far_vol, False, untuned_sharpe)

    def scale(x):
        return np.log(x) if knob.log_scale else x

    def unscale(y):
        return float(np.exp(y)) if knob.log_scale else float(y)

    # Invariant: `near` is on the untuned side of the target, `ok` on (or past) the band edge.
    near_y, ok_y = scale(safe), scale(risky)
    ok_w, ok_vol = far, far_vol
    for _ in range(TUNING_STEPS):
        mid = unscale((near_y + ok_y) / 2.0)
        w = at(mid)
        v = portfolio_volatility(w, sigma)
        inside = v >= target if raise_risk else v <= target
        if inside:
            ok_y, ok_w, ok_vol = scale(mid), w, v
        else:
            near_y = scale(mid)
        if inside and abs(v - target) < TUNING_TOL:
            break
    return ok_w, Tuning(knob, unscale(ok_y), untuned_vol, ok_vol, True, untuned_sharpe)


RISK_AVERSION = (
    "risk aversion (gamma) in the long-only mean-variance problem max w'(mu - rf) - "
    "(gamma/2) w'Sigma w: lower gamma walks the efficient frontier toward higher risk and return"
)

MAX_SHARPE_KNOB = Knob(
    parameter="risk_aversion",
    description=RISK_AVERSION
    + ". Your method's own portfolio is the tangency (maximum Sharpe) point of that frontier",
    prepare=lambda inputs: lambda gamma: mean_variance(inputs, gamma),
    low=RISK_AVERSION_RANGE[0],
    high=RISK_AVERSION_RANGE[1],
    riskier_when_higher=False,
    default_point="the long-only tangency (maximum-Sharpe) portfolio",
)


def _prepare_black_litterman(inputs: PortfolioInputs):
    posterior = black_litterman_posterior(inputs)
    return lambda gamma: mean_variance(posterior, gamma)


BLACK_LITTERMAN_KNOB = Knob(
    parameter="risk_aversion",
    description=RISK_AVERSION
    + ", applied to the Black-Litterman posterior returns. The equilibrium's own risk "
    "aversion (2.5, used to reverse-optimise the market) is not changed",
    prepare=_prepare_black_litterman,
    low=RISK_AVERSION_RANGE[0],
    high=RISK_AVERSION_RANGE[1],
    riskier_when_higher=False,
    default_point="the long-only tangency portfolio of the Black-Litterman posterior",
)


def resampled_draws(
    inputs: PortfolioInputs,
    *,
    draws: int = RESAMPLE_DRAWS,
    months: int = RESAMPLE_MONTHS,
    seed: int = RESAMPLE_SEED,
) -> list[PortfolioInputs]:
    """The re-estimated inputs of every resampling draw, from the method's fixed seed."""
    mu, sigma = inputs.mu, inputs.sigma
    rng = np.random.default_rng(seed)
    out = []
    for _ in range(draws):
        sample = rng.multivariate_normal(mu / 12, sigma / 12, size=months, method="cholesky")
        out.append(
            PortfolioInputs(
                asset_ids=inputs.asset_ids,
                covariance=pd.DataFrame(
                    np.cov(sample, rowvar=False) * 12,
                    index=inputs.asset_ids,
                    columns=inputs.asset_ids,
                ),
                expected_returns=pd.Series(sample.mean(axis=0) * 12, index=inputs.asset_ids),
                risk_free=inputs.risk_free,
            )
        )
    return out


def _prepare_resampled(inputs: PortfolioInputs):
    draws = resampled_draws(inputs)
    # Bisection visits nearby risk aversions, so each draw starts from its last solution:
    # the same convex optimum, reached in far fewer iterations than from equal weight.
    last: list[np.ndarray | None] = [None] * len(draws)

    def at(gamma: float) -> pd.Series:
        total = np.zeros(len(inputs.asset_ids))
        for i, draw in enumerate(draws):
            w = mean_variance(draw, gamma, start=last[i]).to_numpy()
            last[i] = w
            total += w
        return _normalise(total, inputs.asset_ids)

    return at


RESAMPLED_KNOB = Knob(
    parameter="risk_aversion",
    description=RISK_AVERSION
    + ", applied in every resampled draw before averaging -- Michaud's own way of choosing "
    "a point on the resampled frontier",
    prepare=_prepare_resampled,
    low=RISK_AVERSION_RANGE[0],
    high=RISK_AVERSION_RANGE[1],
    riskier_when_higher=False,
    default_point="the average of every draw's long-only tangency portfolio",
)


def _prepare_cvar(inputs: PortfolioInputs):
    return lambda target: cvar_with_return_target(inputs, target)


def cvar_knob(inputs: PortfolioInputs) -> Knob:
    """The return target's range comes from the scenarios, so this knob is built per run:
    from the lowest asset's historical mean to just under the highest's."""
    means = 12.0 * inputs.scenario_matrix.mean(axis=0)
    return Knob(
        parameter="minimum_return_pct",
        description=(
            "the minimum expected return, annualised from the historical scenarios, in "
            "Rockafellar and Uryasev's mean-CVaR problem (min CVaR subject to that return): a "
            "higher target walks the mean-CVaR frontier toward more risk. Your method's own "
            "portfolio is the unconstrained minimum-CVaR point"
        ),
        prepare=_prepare_cvar,
        low=float(means.min()),
        high=float(means.max()) * 0.999,
        riskier_when_higher=True,
        log_scale=False,
        report_scale=100.0,
        default_point="the unconstrained minimum-CVaR portfolio",
    )


# --------------------------------------------------------------------------------- registry


@dataclass(frozen=True)
class Method:
    """One portfolio-construction method, as the PC agents see it."""

    id: str
    name: str
    category: str
    reference: str
    uses_cmas: bool
    build: object  # Callable[[PortfolioInputs], pd.Series]
    needs_scenarios: bool = False
    # Method-specific framing for the agent's prompt, where the generic one would mislead.
    prompt_note: str | None = None
    # The method's own tunable parameter, turned toward the IPS volatility band when the
    # portfolio falls outside it (decision 49). None for a method whose only "parameter" is its
    # definition -- 1/sigma's exponent, risk parity's equal budgets -- so it is proposed as it is.
    knob: object | None = None  # Callable[[PortfolioInputs], Knob]
    # Built over the universe minus its cash-like assets (decision 61). True for the methods
    # whose weights come from risk alone and that have no parameter: given a 0.6%-volatility
    # asset and no weight limits, each of them is a cash fund by construction.
    risky_assets_only: bool = False


METHODS: dict[str, Method] = {
    m.id: m
    for m in [
        Method(
            id="equal_weight",
            name="Equal weight (1/N)",
            category="heuristic",
            reference="DeMiguel, Garlappi and Uppal (2009)",
            uses_cmas=False,
            build=equal_weight,
        ),
        Method(
            id="inverse_volatility",
            name="Inverse volatility",
            category="heuristic",
            reference="Kirby and Ostdiek (2012)",
            uses_cmas=False,
            build=inverse_volatility,
            risky_assets_only=True,
        ),
        Method(
            id="inverse_variance",
            name="Inverse variance",
            category="heuristic",
            reference="Kirby and Ostdiek (2012)",
            uses_cmas=False,
            build=inverse_variance,
            risky_assets_only=True,
        ),
        Method(
            id="market_cap_weight",
            name="Market-cap weight",
            category="heuristic",
            reference="Sharpe (1964)",
            uses_cmas=False,
            build=market_cap_weight,
        ),
        Method(
            id="volatility_targeting",
            name="Volatility targeting",
            category="heuristic",
            reference="Moreira and Muir (2017)",
            uses_cmas=False,
            build=volatility_targeting,
        ),
        Method(
            id="max_sharpe",
            name="Maximum Sharpe ratio",
            category="return_optimized",
            reference="Markowitz (1952)",
            uses_cmas=True,
            build=max_sharpe,
            knob=lambda inputs: MAX_SHARPE_KNOB,
        ),
        Method(
            id="black_litterman",
            name="Black-Litterman",
            category="return_optimized",
            reference="Black and Litterman (1992)",
            uses_cmas=True,
            build=black_litterman,
            knob=lambda inputs: BLACK_LITTERMAN_KNOB,
        ),
        Method(
            id="resampled_efficient_frontier",
            name="Resampled efficient frontier",
            category="return_optimized",
            reference="Michaud (1998)",
            uses_cmas=True,
            build=resampled_efficient_frontier,
            knob=lambda inputs: RESAMPLED_KNOB,
        ),
        Method(
            id="risk_parity",
            name="Risk parity (equal risk contribution)",
            category="risk_structured",
            reference="Maillard, Roncalli and Teiletche (2010)",
            uses_cmas=False,
            build=risk_parity,
            risky_assets_only=True,
        ),
        Method(
            id="hierarchical_risk_parity",
            name="Hierarchical risk parity",
            category="risk_structured",
            reference="Lopez de Prado (2016)",
            uses_cmas=False,
            build=hierarchical_risk_parity,
            risky_assets_only=True,
        ),
        Method(
            id="maximum_diversification",
            name="Maximum diversification",
            category="risk_structured",
            reference="Choueifaty and Coignard (2008)",
            uses_cmas=False,
            build=maximum_diversification,
            risky_assets_only=True,
        ),
        Method(
            id="cvar_minimization",
            name="CVaR minimisation",
            category="non_traditional",
            reference="Rockafellar and Uryasev (2000)",
            uses_cmas=False,
            build=cvar_minimization,
            needs_scenarios=True,
            knob=cvar_knob,
        ),
        Method(
            id="tail_risk_parity",
            name="Tail-risk parity",
            category="non_traditional",
            reference="Spinu (2013)",
            uses_cmas=False,
            build=tail_risk_parity,
            risky_assets_only=True,
            needs_scenarios=True,
        ),
    ]
}

# Methods the PC-researcher may propose (§3.4: "a novel method not spanned by the current
# registry"). They are implemented in advance so a proposal can be run, not just described;
# the researcher's judgment is which one the registry is missing and why.
RESEARCH_LIBRARY: dict[str, Method] = {
    m.id: m
    for m in [
        Method(
            id="maximum_entropy",
            name="Maximum entropy with a Sharpe floor",
            category="pc_researcher",
            reference="Bera and Park (2008)",
            uses_cmas=True,
            build=maximum_entropy,
        ),
        Method(
            id="global_minimum_variance",
            name="Global minimum variance",
            category="pc_researcher",
            reference="Clarke, de Silva and Thorley (2006)",
            uses_cmas=False,
            build=global_minimum_variance,
            risky_assets_only=True,
        ),
        Method(
            id="mean_downside_risk",
            name="Mean-downside risk (maximum Sortino)",
            category="pc_researcher",
            reference="Sortino and Price (1994); Exhibit 5",
            uses_cmas=True,
            build=mean_downside_risk,
            needs_scenarios=True,
        ),
    ]
}

ADVERSARIAL = Method(
    id="adversarial_diversifier",
    name="Adversarial diversifier",
    category="non_traditional",
    reference="Ang, Azimbayev and Kim (2026), section 3.4",
    uses_cmas=True,
    build=adversarial_diversifier,  # also needs the centroid of the other proposals
    prompt_note=(
        "This portfolio is deliberately as far as the Sharpe floor allows from the average of "
        "every other proposal. The paper is explicit that it 'is not intended as a standalone "
        "recommendation; it surfaces allocation ideas that are overlooked by conventional "
        "methods'. Argue for what it surfaces and what it would add to the CIO's ensemble, not "
        "for holding it on its own."
    ),
)

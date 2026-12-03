"""Grounding: every figure an agent writes should trace to a figure in its evidence.

The CIO cannot hallucinate its allocation -- the ensembles, weights and statistics are computed,
and it may only pick an ensemble that passed the IPS -- but its rationale and board memo are
free text, and a figure a board reads there ("drawdown of 18%") must be one the pipeline
produced. This is a deterministic check on that text: extract every quoted number, and accept
it if some number in the prompt rounds to it at the precision it was written (27.6 supports
"28%" and "27.6%", not "29%"). Decimals and percent are interchangeable (0.43 and 43%), as are
signs (a -18.4% drawdown is "a loss of 18.4%").

What it deliberately ignores: years, and small bare integers with no unit (counts such as "13
of 15 strategies", or list positions), which are rarely the claims that mislead. What it cannot
see: a figure the model derived correctly (a difference of two given numbers) is reported as
unsupported, so the agent's threshold allows a few; a correct number attached to the wrong
thing is not caught. It is a hallucination screen, not a proof.
"""

from __future__ import annotations

import re
from dataclasses import dataclass

# A number not glued to a word or to another number's decimal point: "-18.4", "1,250", "0.43".
_NUMBER = re.compile(r"(?<![\w.])([-−]?)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?\s*(%|pp|bp|x\b)?")
SMALL_COUNT = 25  # bare integers below this, with no unit, are counts, not claims


@dataclass(frozen=True)
class Quoted:
    text: str  # as written, with a little context
    value: float  # absolute value
    decimals: int
    unit: str  # "%", "pp", "bp", "x" or ""

    @property
    def tolerance(self) -> float:
        return 0.5 * 10 ** (-self.decimals) + 1e-9


def _parse(text: str) -> list[tuple[re.Match, float, int, str]]:
    out = []
    for m in _NUMBER.finditer(text):
        whole = m.group(2).replace(",", "")
        frac = m.group(3) or ""
        value = abs(float(whole + frac))
        out.append((m, value, len(frac) - 1 if frac else 0, m.group(4) or ""))
    return out


def quoted_numbers(text: str) -> list[Quoted]:
    """The figures in ``text`` that are claims: not years, not small bare counts."""
    quoted = []
    for m, value, decimals, unit in _parse(text):
        if not unit and decimals == 0:
            if value < SMALL_COUNT or 1900 <= value <= 2100:
                continue
        start, end = max(0, m.start() - 30), min(len(text), m.end() + 15)
        context = " ".join(text[start:end].split())
        quoted.append(Quoted(text=context, value=value, decimals=decimals, unit=unit))
    return quoted


def quoted_spans(text: str, evidence: list[float]) -> list[dict]:
    """Each claim's position in ``text`` and whether the evidence supports it, for highlighting."""
    import bisect

    spans = []
    for m, value, decimals, unit in _parse(text):
        if not unit and decimals == 0 and (value < SMALL_COUNT or 1900 <= value <= 2100):
            continue
        tol = 0.5 * 10 ** (-decimals) + 1e-9
        i = bisect.bisect_left(evidence, value - tol)
        ok = i < len(evidence) and evidence[i] <= value + tol
        spans.append({"start": m.start(), "end": m.end(), "supported": ok})
    return spans


def evidence_values(*texts: str) -> list[float]:
    """Every number in the evidence, also as a percent and as a decimal."""
    values: set[float] = set()
    for text in texts:
        for _, value, _, _ in _parse(text):
            values.update((value, value * 100, value / 100))
    return sorted(values)


def check_grounding(text: str, evidence: list[float]) -> tuple[int, list[Quoted]]:
    """(figures checked, the ones no evidence value rounds to)."""
    import bisect

    quoted = quoted_numbers(text)
    unsupported = []
    for q in quoted:
        i = bisect.bisect_left(evidence, q.value - q.tolerance)
        if not (i < len(evidence) and evidence[i] <= q.value + q.tolerance):
            unsupported.append(q)
    return len(quoted), unsupported

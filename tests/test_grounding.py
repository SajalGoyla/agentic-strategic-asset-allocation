"""Decision 72: the grounding screen on an agent's prose."""

from saa.skills.grounding import check_grounding, evidence_values, quoted_numbers


def test_a_figure_is_supported_when_evidence_rounds_to_it_at_its_precision():
    evidence = evidence_values("repair moved 27.6% of the portfolio; drawdown -18.42")
    checked, unsupported = check_grounding("About 28% moved; a loss of 18.4%; 29% too.", evidence)
    assert checked == 3
    assert [q.value for q in unsupported] == [29.0]


def test_decimals_and_percent_are_interchangeable():
    evidence = evidence_values("confidence 0.43, weight 0.131")
    _, unsupported = check_grounding("confidence of 43% and a 13.1% weight", evidence)
    assert unsupported == []


def test_years_and_small_counts_are_not_claims():
    values = [q.value for q in quoted_numbers("In 2008, 13 of 15 strategies held 8% bonds.")]
    assert values == [8.0]


def test_a_range_is_two_figures_not_a_negative_number():
    assert [q.value for q in quoted_numbers("the 8-12% band")] == [12.0]


def test_spans_mark_each_claim_where_it_appears():
    from saa.skills.grounding import quoted_spans

    text = "Volatility 8.0% and a 99.9% claim, in 2008."
    spans = quoted_spans(text, evidence_values("vol 8.0"))
    assert [(text[s["start"] : s["end"]].strip(), s["supported"]) for s in spans] == [
        ("8.0%", True),
        ("99.9%", False),
    ]

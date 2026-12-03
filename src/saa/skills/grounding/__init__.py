"""Does an agent's prose quote only figures it was given? (decision 72)"""

from saa.skills.grounding.analysis import (
    Quoted,
    check_grounding,
    evidence_values,
    quoted_numbers,
    quoted_spans,
)

__all__ = ["Quoted", "check_grounding", "evidence_values", "quoted_numbers", "quoted_spans"]

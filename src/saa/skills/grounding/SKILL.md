# Skill: grounding

Deterministic, no LLM (decision 72). Checks that the figures in an agent's prose trace to the
figures in its evidence, so a board memo cannot quote a number the pipeline never produced.

- `quoted_numbers(text)`: every figure that is a claim. Years and bare integers below 25 with
  no unit (counts, list positions) are skipped.
- `evidence_values(*texts)`: every number in the evidence, also ×100 and ÷100, so decimals and
  percent are interchangeable; signs are ignored.
- `check_grounding(text, evidence)`: a figure is supported when an evidence value rounds to it
  at the precision written (27.6 supports "28%", not "29%").

Used by the CIO (`agents/cio/agent.py`): more than `cio.max_unsupported_figures`
(`config/method_scoring.yaml`, 3) sends the judgment back once with the list; the result is
recorded in `cio_decision.json` (`grounding`) and stated in the board memo. A correctly derived
figure (25 − 23.3 = 1.7 points of headroom) is reported as unsupported, which is why the limit
is not 0. It screens for invented figures; it cannot tell a right number attached to the wrong
thing.

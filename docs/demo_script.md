# Presenting the demo (about 15 minutes)

`uv run saa-showcase`, or the shared page. Run: December 2026, the default. The figures below are
that run's; check them if a newer run is showing.

1. **The result first (1 min).** The hero. "Fifteen agents, one portfolio: 6.83% expected return
   at 8.00% volatility, 36% equity."
2. **The overall process (2 min).** The pipeline map, left to right: data, the macro agent, 18
   forecast judges, the risk model, 15 portfolio agents, the committee, the CIO. Scripts compute
   the numbers; the agents judge.
3. **Step through it (3 min).** Use the right arrow rather than Play, and pause on 1 (macro),
   3 (judges), 8 (vote) and 10 (CIO).
4. **Open an agent (3 min).** 18 judges: Method, In to Out, Judging. The biggest call is gold, 8.83%
   to 6.31%. Then one portfolio agent, such as Risk parity, for its formula and weights.
5. **Voting and judging (3 min).** Count the ballots. CVaR min wins with 67 points; Market cap is
   last with -28. Then the ballot grid, and one peer review opened from the Peer review tile.
6. **Change the committee (2 min).** Tap CVaR min off in the dock. Resampled frontier takes its place
   on the shortlist, yet the portfolio barely moves: the CIO blends widely. Reset. Then tap
   Peer review off and drag it back onto the Committee card just above the dock.
7. **Ask him (1 min).** What would help the course most?

## Likely questions

- *Does it call the models when I change something?* No. It recounts the vote and re-blends from the
  saved run. Agents do not rethink their reviews or ballots.
- *Why does my version show a volatility warning?* Blending lowers risk, so the run's own blend also
  started at 7.65%; the CIO then adjusts to reach the 8% minimum. The page does not redo that step.
- *Can the model make numbers up?* Scripts compute the allocation. 95 of 96 figures in the CIO's
  write-up trace to its evidence; the other is a hypothetical threshold.
- *Would it have worked in the past?* Explorer, History. In 2008 it lost more than the benchmark, in
  2020 it trailed with a smaller drop, and in January 2022 it declined to recommend. The models have
  read about those periods, so these are case studies, not tests.
- *Why not n8n?* It connects steps well, but would not show the reviews and the voting.

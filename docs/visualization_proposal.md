# Demonstration and visualization: two templates, and a recommendation

> **Superseded, 2026-12-16 (decision 80).** This document compared three surfaces while the
> choice was open. The owner chose the Showcase; the Pipeline Explorer and the Agent Studio were
> removed, along with the Streamlit dashboard. `uv run saa-showcase` is the only entry point, and
> the commands and file names below no longer exist. Kept for the reasoning that led to the
> choice; `docs/decisions.md` entry 80 records what was removed and what replaced it.

Prof. Glasserman's brief (December 2026):

> - a high-level diagram illustrating the overall process
> - the ability to drag and drop agents into the process
> - ability to step through the overall process
> - click on an agent to see inputs or outputs
> - click on an agent to see the method it represents
> - illustration of any voting/judging among agents
>
> I realize this is a lot. Are there tools like n8n that could be used?

We built two templates on the same data layer, so they can be compared side by side. Both read
the pipeline's own run files and update by themselves when a new run lands (decision 76).

| | **A. Pipeline Explorer** (`uv run saa-explorer`) | **B. Agent Studio** (`uv run saa-studio`) |
|---|---|---|
| Shape | A report in seven tabs: story, architecture, capital flow, committee, backtests, stress, trust | A workflow editor in the style of n8n: library, canvas, inspector, step bar |
| Best at | Analysing results: what the recommendation is, how it did out of sample, why to trust it | Teaching the process: what each agent does, what it reads and writes, how the committee decides |
| Decision | 76 | 77 |

A third template, **C. Showcase** (`uv run saa-showcase`, decision 78), is the Studio's content
redesigned to be visual first, in the manner of an Apple product page: modular rounded cards,
big figures, a dock of agents, sheets that slide up, and a caption instead of a paragraph
wherever a chart can say it. It covers the same six points (below) with less text.

## The brief, point by point

| Ask | A. Explorer | B. Studio |
|---|---|---|
| High-level diagram of the process | Six stations on a route | **The whole workflow as a node graph**: 12 agents, the files between them as labelled wires, the recommendation in a strip above |
| Drag and drop agents into the process | – | **Yes.** Drag any of the 15 portfolio methods into the portfolio stage, any of the 8 ensemble techniques onto the CIO, or any pipeline agent onto the canvas; remove with ×. The vote recounts, the CIO re-blends and the IPS is re-checked in the page |
| Step through the process | Replay of a run's timing | **Step bar** (◀ Play ▶, arrow keys): each step lights the agent and its incoming wires, the camera follows, and a narration gives that run's own numbers |
| Click an agent: inputs and outputs | Partly, in the station panels | **Inputs and Outputs tabs**: the files the agent read and wrote, with their key contents (indicator scores, the 18 judged returns, each proposal's weights, the vote tally, the allocation) |
| Click an agent: the method it represents | Role and skills | **Method tab**: what the agent decides and what scripts compute; for each portfolio method and ensemble technique, the definition and reference taken from the code's own docstrings |
| Voting and judging among agents | Committee room (review arcs, animated Borda vote) | **Judging & voting tab**: the 15×15 peer-review matrix (click a score to read the review), the Borda ballot matrix counted ballot by ballot, the 18 CMA judges' picks against their candidates, the covariance agent's scoreboard, the CIO's ensemble scoreboard, the macro agent against its rule |
| *C. Showcase, in short* | | **Diagram:** a pipeline map of the data and 11 agents, files as wires. **Drag and drop:** a dock of 5 committee roles, 15 portfolio agents and 8 CIO techniques, dropped onto the map or stage cards, or tapped on and off; wires reroute and a What changed list says what moved. **Step:** a play bar and a Now-playing card with each step's story and its inputs and outputs. **Inputs/outputs and method:** a sheet per agent with Computed / Judged / Checked, the formula, model and cost, and every file drawn. **Voting and judging:** nine tiles: Borda race, review network, the full ballot matrix, vote-plus-metric with the family rule, the judges, macro against its rule, the risk officer, revisions before and after, the memo's figure check |
| Tools like n8n | – | The same interaction model, built for this pipeline; see below |

## Recommendation

**For a lecture or a first look, use the Showcase (C)**: it says the most with the least text and
looks finished. **For hands-on teaching, where students rewire the committee and read every file,
use the Agent Studio (B).** Keep the Explorer (A) as the companion for results. All three share one
server, one data layer and one engine, and link to each other. B answers every point of the brief directly and in one place;
A answers questions B does not try to: how the recommendation performed across 25 years of
backtests, how it fares in crises, and whether its board memo can be trusted. Each links to the
other. A class would start in the Studio (what the committee is and how it decides) and move to
the Explorer for evaluation (did it work).

## On n8n and similar tools

We looked at adopting one rather than building:

| Tool | What it would give | Why we did not move the pipeline into it |
|---|---|---|
| **n8n** | A polished node editor; drag-and-drop; run history | Its nodes call services or commands. Our agents' logic, contracts and checks are Python, so each n8n node would only shell out to our CLI, and none of the judging (reviews, ballots, judge choices) would be visible in it. It also needs a server to host |
| Node-RED | The same, lighter | Same limits; built for device flows |
| Langflow, Flowise | LLM chains as graphs | They own the LLM calls, which would replace our contract-validated, tier-routed client and its spend accounting |
| LangGraph Studio | Step-through of a LangGraph app | Needs the pipeline rewritten in LangGraph (decision 74 kept plain Python) |
| React Flow (a library) | The editor widget itself | Needs a JavaScript build; the Studio's own canvas does the same job in plain JavaScript with no build step |

So the Studio takes n8n's interaction model (library, canvas, inspector, wires, run) and keeps
everything specific to this research visible: the reasoning, the ballots, the IPS checks.

## What the Studio computes, and what it does not

When the workflow is unchanged, every number shown is the run's own, including the CIO's eight
repaired ensembles. When it is edited, the page recomputes what is arithmetic, from the run's
CMAs, covariance matrix, ballots and scores: the Borda recount (with the three-family shortlist
rule), seven of the eight ensemble techniques, expected return, volatility, tracking error and
the volatility and tracking-error limits. It does not re-run any LLM, so ballots, reviews and
revisions are the run's own; it does not recompute the backtest drawdown; and it does not apply
the CIO's IPS repair to an edited blend, which it flags instead. These rules are tested: with
every agent in place, the page's engine reproduces the run's vote tally exactly and its CIO's
return, volatility and tracking error (`tests/test_studio.py`).

## How to look at them

All three, the Showcase first (seven tracked runs, private until shared): https://claude.ai/artifact/RY9NSAQJVrSKJJygeJ5nfv.


A shared snapshot of both (the seven tracked runs, private until shared): https://claude.ai/artifact/TbrF9BdKT4rupcdgGD2mDi; the Studio opens
first, and its "Explorer view" button opens the Explorer. Locally, with live updates:

```bash
uv run saa-studio      # opens the Agent Studio at http://127.0.0.1:8765/studio.html
uv run saa-explorer    # opens the Explorer at http://127.0.0.1:8765/
```

Deep links for a lecture: `studio.html#step-9` (the vote), `#judging-vote`, `#judging-peer_review`,
`#whatif-1` (without the return forecasters), `#whatif-2` (no peer review, no vote),
`#whatif-3` (the CIO takes a simple average).

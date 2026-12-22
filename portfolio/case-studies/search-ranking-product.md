# Search ranking: from query logs to a product plan

*Take-home case study for a Ranking Product Manager role at a search and maps company, December 2026. Two tasks, delivered in English and Czech.*

**The deliverables, public versions:** [Task 1 slides (PDF, 10 slides)](search-ranking-task1-slides.pdf) · [Task 2 product proposal (PDF, 4 pages)](search-ranking-proposal.pdf). Both leave out the company's name and its internal data; in the Task 1 slides, each chart is replaced by a description of what it showed.

## Task 1: What do the query logs say about business search?

**The brief:** a manager wants to know the current state of business search in a maps product so that it can be improved. Explore the data and present at least three charts with your main findings and recommendations.

**The data:** a large sample of real search queries, with 11 columns and no data dictionary, timestamps, user IDs or session IDs.

### What I did

- Profiled the data, chose a definition of "business search" that could be applied to every row, and inferred the meaning of undocumented columns from their values. Each inference was logged as an assumption to confirm with the search team.
- Estimated how well queries are classified by intent, using a labelled sample (LLM-as-a-judge). These numbers are shown as estimates with their margin of error, not as facts.
- Turned the findings into a short deck with five charts and a ranked list of what to focus on.

### What I found (qualitatively)

- Business search has two shapes: a short head of category queries, and a long tail of searches for one specific business.
- Query classification leaks both ways: some "business" searches aren't for a business, and some business searches never reach business ranking.
- There are visible failure patterns: empty results in some map views, and spelling correction that "fixes" real business names.
- **Nothing in the data shows whether a search succeeded.**

**Recommendation:** measure success first: log clicks, actions and sessions, and agree on one success metric. Without it, none of the other fixes can be shown to work or ranked against each other. After that, the fixes in order of size and cost.

## Task 2: "Search has to be smarter": turning a one-line brief into a plan

**The brief, in full:** *"We want people to always find the right business, and we want that to bring customers to the businesses. Search has to be smarter."*

### What I did

- **Tested the live product by hand** (about 40 searches, with screenshots) and read the public documentation on how ranking works today, including the paid placement auction.
- **Defined "the right business"** for four query types that behave differently: a business by name, a kind of business in a place, an urgent need, and a vague need. For each type I described the ideal top 3.
- **Proposed ranking signals with a different weight per query type**, and the risks: favouring large businesses, keyword stuffing, missing data, and paid placement outweighing relevance.
- **Kept the paid model, behind a relevance floor:** payment can reorder results that already fit the query, but can't push a business into that set.
- **Defined success** as contact actions (call, website, route, booking), with guardrails on revenue and on how fairly contacts are spread across businesses. Offline gates use NDCG@3 per query type; online changes go through a shadow run, interleaving, an A/B test and a rollout one query type at a time.
- **Chose logging as the first step** and wrote a half-page brief for developers.
- Described where LLMs help (query understanding, labelling evaluation sets, extracting attributes from business profiles) and where they shouldn't be used (in the real-time ranking path, or as the only judge of quality).

## How I worked with AI

I used Claude Code heavily, for code, analysis runs and first drafts, under rules I set before any analysis began:

1. The AI proposes and I approve every decision.
2. No number without a re-runnable notebook cell behind it.
3. Anything unconfirmed goes on a to-verify list (24 items) and is labelled as an assumption in the deliverables.
4. Every session is logged.

Before submitting, I had every notebook re-run from the raw data and every number checked against the fresh output. This caught real errors, including a figure that didn't hold (37%, not ~30%) and a sentence that matched data shares to the wrong query types.

I submitted a written statement of exactly what the AI did and what I did. The conclusions are mine.

**Stack:** Python · pandas · Jupyter · LLM-as-a-judge · Matplotlib · product discovery · ranking metrics (NDCG) · A/B testing and interleaving

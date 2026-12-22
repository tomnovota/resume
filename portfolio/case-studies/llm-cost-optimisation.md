# Cutting an LLM assistant's bill without losing quality

*Take-home case study for a Forward Deployed Engineer role (AI cost optimisation), December 2026. About two evenings of work plus a 75-minute presentation and discussion.*

**The presentation:** [slides (PDF, 20 slides)](llm-cost-optimisation-slides.pdf)

## The problem

An online bookshop runs a book-recommendation assistant on a flagship LLM and finds it expensive. They tried a cheaper model, expected the bill to halve, and it didn't get anywhere close. What should they do next, without the recommendations getting worse?

The data was 100 real requests from one week: the flagship model run twice, a week apart; the shop's own test with the cheaper model; and replays of every turn on four more models.

## The answer

**The model isn't what makes it expensive. The design is.** The LLM *is* the search engine. It runs an open loop of searches against a catalogue search that only understands English, and it re-sends the whole history on every call. Put into the same loop, the cheaper model searched in Czech, got nothing back and kept looping. On 59% of the Czech requests where the flagship found a book, it answered "we have nothing".

| Step | Cost per request | Quality | Status |
|---|---|---|---|
| The shop's own test with the cheaper model | −23% [−44%, +3%]: not reliably cheaper | Czech answers broken | measured |
| **Phase 1:** quick fixes on the current model (no billed timeout retries, prompt caching, an abuse guard) | **−57%** [−69%, −37%] | Answers unchanged | simulated on the real token counts |
| **Recommended:** a fixed pipeline (guard → understand → hybrid multilingual search → rerank → one answer call → validator), with an EU-hosted model | **−88%**, median latency 10 s → ~2 s, worst case capped | Gated before every rollout phase | modelled |

I recommended promising −57% and treating −88% as the target. Volume also matters: below roughly 40–56k requests a month, the current model with the phase 1 fixes is cheaper than any new pipeline. Above that, the pipeline also fixes what phase 1 can't: latency, Czech search, click tracking and EU data residency.

## How I knew quality held

There were no labels for a "good recommendation", so I used the flagship model's own run-to-run variation as the **noise floor**. A change passes only if its gap from run 1 isn't bigger than run 2's, measured with a paired bootstrap, separately for Czech and English. Hard checks sit on top: the book exists, is in stock, fits the budget, and the answer is in the customer's language.

The limit is that this proves "not worse than today", not "good". The next step would be a small set labelled by the shop, then click-through and add-to-cart once answers carry book IDs.

## Decisions I made

- **Change the work first and the model last.** Cheaper models in the same loop either failed on quality (out-of-stock picks, invented or translated titles) or saved little.
- **Treat it as a real client engagement:** a ~500k-title catalogue, fixed infrastructure cost and break-even volume, abuse traffic, EU residency, and a capped worst-case cost per request.
- **Label every number** as *measured*, *simulated* or *modelled*, and keep a list of every assumption that wasn't derived from the data.
- **Write down what I'd ask the client** (16 questions: volume, catalogue, quality bar, GDPR, …) and the decision I made without their answer.
- **Close the hardest failure mode:** a validator can reject a wrong book but not a wrong "we have nothing". So a "no match" answer must cite reasons that can be checked, unverified ones get a second opinion, and the closest books are always shown. In the offline prototype, 1 of 26 wrong "nothing" answers got through.

## What I built

- An analysis in plain Python (standard library only): catalogue reconstruction from tool outputs, automatic quality checks, cost diagnosis, search recall (BM25), bootstrap intervals and a cost/latency model. One script regenerates every result byte for byte.
- An **offline prototype** of the pipeline that runs all 100 real requests. The guard, search, validator and cost accounting run for real; the LLM steps replay recorded answers.
- A three-phase rollout with a quality gate before each phase, and a deployment design for AWS Frankfurt and for Scaleway Paris (for full EU independence).

## How I worked with AI

I used Claude Code throughout, under rules I wrote before starting: the AI proposes and I decide; every number comes from re-runnable code; anything unverified goes on a to-verify list. I read flagged cases by hand and steered each session.

That process caught real problems:
- an over-optimistic first cost estimate (~100 tokens per candidate book guessed vs ~243 measured);
- a claim that overstated the cheaper model's Czech quality;
- four early hand counts that no code produced. A final audit recomputed every number in the documents from the raw data. None of the corrections changed a conclusion.

**Stack:** Python · BM25 · bootstrap statistics · cost and latency modelling · LLM pipeline design · OpenSearch, Redis, LiteLLM, Langfuse (design) · AWS / Scaleway

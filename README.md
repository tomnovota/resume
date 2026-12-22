# Tomáš Novotný

**AI Engineer** · Prague, Czechia

Applied ML engineer for LLM systems, combinatorial optimization, and recommender systems, from mathematical formulation to production. As AI takes over more of the implementation, I focus on what stays human: framing problems, owning decisions, verifying results, and communicating clearly with AI tools, colleagues, and clients.

[**View CV**](https://tomnovota.github.io/resume/en/) · [**Download PDF**](https://tomnovota.github.io/resume/resume-en.pdf) · [Česky](https://tomnovota.github.io/resume/cz/) ([PDF](https://tomnovota.github.io/resume/resume-cz.pdf)) · [Email](mailto:novotny.tomas.personal@gmail.com) · [GitHub](https://github.com/tomnovota) · [LinkedIn](https://www.linkedin.com/in/tomnovota/)

## What I do

LLM agents & RAG · Combinatorial optimization & scheduling · Recommender systems · Machine learning · Model-based RL & robotics · Computer vision

## Selected projects

- **[Language Companion App](https://src-tan-omega-63.vercel.app/)**: mobile-first AI companion that translates real-life situations and turns them into personalized lessons planned by a tool-using agent with long-term memory. Built in a team of two, which I led. [Project report](portfolio/machine-learning/language-companion/report.md) · [Demo video](https://tomnovota.github.io/resume/video/language-companion-demo.mp4)
- **[When Does iCEM Outperform CEM on a Learned World Model?](https://tomnovota.github.io/resume/portfolio/robotics/icem-vs-cem-learned-models-poster.pdf)** (poster, NTU, team of five): sampling-based MPC planners on learned PETS world models in MuJoCo; executing the mean plan instead of the best one cut catastrophic failures from 14 to 6 per 400 episodes.
- **[LLM Cost Optimisation (take-home case study)](portfolio/case-studies/llm-cost-optimisation.md)**: why a cheaper model didn't cut a recommendation assistant's bill, and a gated redesign (−57% now, −88% target) with quality held to the incumbent model's own noise floor. [Slides](portfolio/case-studies/llm-cost-optimisation-slides.pdf)
- **[Search Ranking: from query logs to a product plan (take-home case study)](portfolio/case-studies/search-ranking-product.md)**: query-log analysis and a product plan for business search: query types, ranking signals, metrics, first step. [Task 1 slides](portfolio/case-studies/search-ranking-task1-slides.pdf) · [Task 2 proposal](portfolio/case-studies/search-ranking-proposal.pdf)
- **[Sparse Embedding Compression for Recommender Systems](https://tomnovota.github.io/resume/portfolio/machine-learning/sparse-embedding-compression.pdf)**: evaluation of TopK / Gated TopK sparsification in the CompresSAE framework.
- **[Age-Appropriateness Classification of Czech Texts](https://tomnovota.github.io/resume/portfolio/machine-learning/czech-text-age-classification.pdf)**: fine-tuned Czech RoBERTa for classifying child-appropriate text.
- **[Predicting Population Changes in Czech Municipalities](https://tomnovota.github.io/resume/portfolio/machine-learning/population-forecasting.html)**: end-to-end CRISP-DM project forecasting demographic trends from 50 years of data.
- **[Time Series Analysis of Tourist Accommodation Occupancy in Czechia](https://tomnovota.github.io/resume/portfolio/machine-learning/tourist-occupancy-time-series.html)**: statistical time-series forecasting of accommodation occupancy (SARIMA, ETS).
- **[Advanced Heuristics for Weighted MAX-SAT](https://tomnovota.github.io/resume/portfolio/optimization/weighted-maxsat-heuristics.pdf)**: simulated-annealing variant with adaptive mechanisms for weighted Boolean satisfiability.
- **[Thermal & RGB Camera Measurement Pipeline](portfolio/machine-vision/04-thermal-rgb-measurement.ipynb)**: computer-vision pipeline combining thermal and RGB data for projective transforms, segmentation, and real-unit measurement.

All projects: [portfolio/](portfolio/)

## Experience highlights

- **LLM Engineer & Full-Stack Developer, AI dětem**: student chatbot prompt engineering, a data-collection web app, and vision-LLM worksheet auto-grading; technical project lead.
- **AI Developer, Blindspot Solutions**: modeled a large manufacturer's scheduling domain on an in-house combinatorial optimization framework (Kotlin, AWS), in a 6-person team.
- **AI Intern, Bosch**: Python GUI for visual quality inspection; transfer-learning scripts for defect classification.

## Contact

- **Email:** [novotny.tomas.personal@gmail.com](mailto:novotny.tomas.personal@gmail.com)
- **GitHub:** [@tomnovota](https://github.com/tomnovota)
- **LinkedIn:** [tomnovota](https://www.linkedin.com/in/tomnovota/)

---

<sub>The CV exists in English (`en/index.html`) and Czech (`cz/index.html`), sharing `css/resume.css` and `js/resume.js`; the root `index.html` sends visitors to the language they chose last. `npm run build` (`scripts/build-site.mjs`) renders `resume-en.pdf` and `resume-cz.pdf` with headless Chromium and fails if either isn't exactly 2 pages, or if the two languages differ in sections, items, links or numbers. GitHub Actions deploys `_site/` to GitHub Pages on every push to `main`.</sub>

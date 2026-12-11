# Tomáš Novotný

**AI Engineer** · Prague, Czechia

Applied ML and optimization engineer specializing in LLM systems, combinatorial optimization, and recommender systems. Experienced in taking machine learning solutions from mathematical formulation to production APIs and full-stack applications.

[**View CV**](https://tomnovota.github.io/resume/) · [**Download PDF**](https://tomnovota.github.io/resume/resume.pdf) · [Email](mailto:novotny.tomas.personal@gmail.com) · [GitHub](https://github.com/tomnovota) · [LinkedIn](https://www.linkedin.com/in/tomnovota/)

## What I do

LLM agents & RAG · Combinatorial optimization & scheduling · Recommender systems · Machine learning · Computer vision

## Selected projects

- **[Language Companion App](https://src-tan-omega-63.vercel.app/)**: mobile-first AI companion that translates real-life situations and turns them into personalized lessons planned by a tool-using agent with long-term memory. Built in a team of two, which I led. [Project report](portfolio/machine-learning/language-companion/report.md) · [Demo video](https://tomnovota.github.io/resume/video/language-companion-demo.mp4)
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

<sub>This repo builds the site with `npm run build` (`scripts/build-site.mjs`): headless Chromium renders `resume.pdf` from `resume.html` and fails if it isn't exactly 2 pages. GitHub Actions deploys `_site/` to GitHub Pages on every push to `main`.</sub>

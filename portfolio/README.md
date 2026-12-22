# Portfolio

Academic and personal projects in machine learning, robotics, computer vision, and optimization, plus case studies from job-interview assignments.

## Case studies

Take-home assignments from job interviews, written up as case studies: the problem, my decisions, the results, and how I worked with AI.

- **[LLM cost optimisation](case-studies/llm-cost-optimisation.md)**: a book-recommendation assistant is too expensive and a cheaper model didn't help. Diagnosis on real traces, a gated redesign (−57% now, −88% target), quality held to the incumbent model's own noise floor, and an offline prototype. [Slides](case-studies/llm-cost-optimisation-slides.pdf)
- **[Search ranking: from query logs to a product plan](case-studies/search-ranking-product.md)**: analysis of real search queries for business search, then a one-line management brief turned into query types, ranking signals, metrics and a first step. [Task 1 slides](case-studies/search-ranking-task1-slides.pdf) · [Task 2 proposal](case-studies/search-ranking-proposal.pdf)

## Machine learning

- **[Language Companion](machine-learning/language-companion/report.md)**: mobile-first AI companion that translates real-life situations and turns them into personalized practice; tool-using agent, RAG memory, and scenario-based evaluation. [Live app](https://src-tan-omega-63.vercel.app/) · [Demo video](https://tomnovota.github.io/resume/video/language-companion-demo.mp4)
- **[Sparse Embedding Compression for Recommender Systems](machine-learning/sparse-embedding-compression.pdf)** (paper): evaluation of TopK / Gated TopK sparsification in the CompresSAE framework.
- **[Age-Appropriateness Classification of Czech Texts](machine-learning/czech-text-age-classification.pdf)** (paper): fine-tuned Czech RoBERTa for classifying child-appropriate text.
- **[Predicting Population Changes in Czech Municipalities](https://tomnovota.github.io/resume/portfolio/machine-learning/population-forecasting.html)**: end-to-end CRISP-DM project forecasting demographic trends from 50 years of data.
- **[Time Series Analysis of Tourist Accommodation Occupancy in Czechia](https://tomnovota.github.io/resume/portfolio/machine-learning/tourist-occupancy-time-series.html)**: statistical analysis and forecasting of accommodation occupancy (SARIMA, ETS).

## Machine vision

Jupyter notebooks from the Machine Vision course at CTU (written in Czech):

- **[Shortest distance between rectangles](machine-vision/01-rectangle-distance.ipynb)**: object detection and distance calculation in a source image.
- **[Perspective measurement](machine-vision/02-perspective-measurement.ipynb)**: measuring real-world lengths with a perspective transform.
- **[BMI estimation from a depth sensor](machine-vision/03-kinect-bmi-estimation.ipynb)**: body measurement from Microsoft Kinect depth maps.
- **[Thermal & RGB measurement pipeline](machine-vision/04-thermal-rgb-measurement.ipynb)**: combining an RGB camera and a thermal camera to measure a heated component in real units.

## Robotics

- **[When Does iCEM Outperform CEM on a Learned World Model?](robotics/icem-vs-cem-learned-models-poster.pdf)** (poster, Robot Perception and Learning, National Taiwan University; team of five): compares CEM and iCEM planning on learned PETS world models (HalfCheetah, Hand-Door in MuJoCo). iCEM's habit of executing the single best plan exploits model errors and makes the cheetah flip; executing the mean plan cut flips from 14 to 6 in 400 episodes. My part: mean- vs best-plan execution and its first ablation, the first CEM vs iCEM studies, and the GPU-cluster experiment pipeline (job chains, checkpoint/resume, deterministic runs).

## Optimization

- **[Advanced Heuristics for Weighted MAX-SAT](optimization/weighted-maxsat-heuristics.pdf)**: simulated-annealing variant with adaptive mechanisms for weighted Boolean satisfiability.

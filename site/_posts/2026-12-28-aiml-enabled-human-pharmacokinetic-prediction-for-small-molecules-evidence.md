---
layout: post
title: "AI/ML-Enabled Human Pharmacokinetic Prediction for Small Molecules: Evidence Landscape and Hybrid PBPK Integration."
date: 2026-12-28
authors: "Lianjin Cai, Junmei Wang, Lei Xie, Christine Xu"
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70386"
paper_type: generic
tags: [generic, pbpk, machine-learning, clinical-trial-design]
excerpt_text: "This structured review maps 74 human pharmacokinetic (PK) prediction tasks across 33 studies, with the most evidence for systemic clearance and steady-state volume of distribution. Among models reporting twofold coverage, the median was 54% for clearance and 60% for volume of distribution. The findings support using machine learning to help prioritize compounds, but the heterogeneous validation designs and limited hybrid evidence do not establish performance for first-in-human dose selection."
pdf_path: "/assets/digests/2026-12-28-aiml-enabled-human-pharmacokinetic-prediction-for-small-molecules-evidence/PMx_AIMLEnabled_Human_Pharmacokinetic_Predic_20261228.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
This structured review maps 74 human pharmacokinetic (PK) prediction tasks across 33 studies, with the most evidence for systemic clearance and steady-state volume of distribution. Among models reporting twofold coverage, the median was 54% for clearance and 60% for volume of distribution. The findings support using machine learning to help prioritize compounds, but the heterogeneous validation designs and limited hybrid evidence do not establish performance for first-in-human dose selection.

---

### Executive Summary
Cai et al. review original studies published from 2010 through 2025 that used machine learning (ML) to predict human small-molecule PK parameters or concentration–time profiles. The literature has expanded from linear and tree-based models to ensembles, graph-based deep learning, multitask and transfer learning, and hybrid physiologically based pharmacokinetic (PBPK) workflows. Clearance and steady-state volume of distribution each accounted for 16 tasks, while renal clearance, urinary excretion, oral absorption or bioavailability, time to peak concentration, and full profiles were sparsely studied. Performance was variable even for well-studied endpoints, and only four studies linked ML with PBPK. The review's main contribution is an endpoint-level evidence map, not a ranking of algorithms: shared datasets, inconsistent endpoint definitions, and incomplete validation documentation limit what the reported results tell us about prospective performance on new compounds.

---

### Scientific Context & Motivation
Before first-in-human studies, teams must prioritize compounds and anticipate exposure with limited or no human PK data. Structure-based ML can provide rapid estimates, while PBPK can simulate how disposition, dose, and formulation shape concentration–time profiles; its usefulness depends in part on the quality of compound-specific inputs. Human training datasets are smaller than many preclinical datasets and are enriched for compounds that advanced into clinical development. The review asks which human PK endpoints have actually been predicted, how those predictions were tested, and where ML can complement experimentally informed PBPK.

---

## ⚡ Methodological Snapshot
The authors searched PubMed and Web of Science for original studies published from 2010 through 2025 that reported quantitative performance for at least one human small-molecule PK target. Studies limited to preclinical prediction were excluded; studies coupling ML with mechanistic models were eligible. The resulting corpus comprised 33 articles and 74 modeling tasks. Publications identified during revision were discussed as context but excluded from the quantitative summaries.

The review cataloged endpoints, data sources, sample sizes, representations, algorithms, validation designs, metrics, and accessibility. When multiple estimates were available, the authors favored external or predictive test-set results and complete-cohort over subgroup summaries. They reported medians and dispersion by endpoint and metric, without pooling estimates or assigning an overall quality score. Representative hybrid implementations were examined separately to show how predicted properties or parameters feed into mechanistic simulations.

---

## 📋 Detailed Analysis
The strongest inference concerns where published effort has concentrated, not which algorithm to deploy. Repeated use of established clinical datasets makes the literature easier to navigate but reduces the independence of the evidence. A random split can legitimately estimate performance for analogs within a known series. It is less informative for a new chemotype, and repeated dose or formulation records for the same compound can further inflate apparent generalization if they cross the training–test boundary. Even a scaffold split does not substitute for verifying that training and evaluation sources contain no duplicate compounds or outcomes.

PK endpoint harmonization is as important as statistical validation. Intravenous systemic clearance and apparent oral clearance are not interchangeable, and oral exposure depends on dose and bioavailability as well as clearance. A model can reproduce $AUC$ while missing $C_{max}$ or the timing of the peak; agreement on scalar endpoints therefore does not establish agreement on profile shape. Likewise, $AUC$ used to score a simulated profile is not the same prediction task as training a model directly on $AUC$. These distinctions matter when choosing benchmarks and when deciding whether a result supports compound ranking, formulation comparison, or dose selection.

Hybrid models offer a practical advantage: measured values can replace predicted parameters as data arrive, and sensitivity analysis can identify which measurements are worth collecting. Their main unresolved issue is whether the mechanistic layer improves prediction against well-chosen comparators under the same conditions. A useful evaluation would hold the test compounds and dosing scenarios fixed, compare measured versus ML-derived PBPK inputs, and assess both profile accuracy and interval calibration. This helps separate errors in the input predictions from errors in the physiological model.

---

### Domain Context
For model-informed drug development, intended use should determine the evidence threshold. Discovery triage may value reliable ranking within a series, whereas first-in-human planning requires attention to absolute exposure, safety margins, and the consequences of underprediction. Absolute oral bioavailability is the fraction of dose reaching systemic circulation unchanged; fraction absorbed measures uptake from the gut before presystemic losses. Reporting them separately is essential when a model is intended to distinguish poor absorption from intestinal or hepatic first-pass extraction. Similarly, predicting total clearance does not establish the renal contribution or justify extrapolation to renal impairment.

---

## 📊 Key Findings
For systemic clearance, the median reported fold-error summary was 2.10 across 12 entries, and median coverage within twofold was $54.3\%$ across nine entries (range $35.0\%$–$77.3\%$). For steady-state volume of distribution, the corresponding medians were 2.25 across nine entries and $60.0\%$ across eight (range $40.3\%$–$67.9\%$). Half-life had $61\%$ median twofold coverage and a median reported $R^2/Q^2$ of 0.82, each based on five entries. Median twofold coverage was $53.6\%$ for $AUC$ (eight entries) and $46.6\%$ for peak concentration, $C_{max}$ (four entries). These metrics often came from different subsets and do not establish that one endpoint or algorithm is intrinsically more predictable. Four of 33 studies linked ML with PBPK; one hybrid evaluation on 106 test compounds reported about $43\%$ of $AUC$ and $39\%$ of $C_{max}$ predictions within twofold. Test-set size was not recorded for any endpoint in 15 of 33 studies, and an applicability-domain assessment was recorded for 14. Those counts reflect what the review could document, not necessarily what the original studies performed.

---

### Strengths & Limitations

#### Strengths
- Organizes evidence by human PK endpoint, dataset size, model class, and validation design, with metric-specific denominators that show how much evidence supports each summary.
- Prioritizes external or predictive test-set estimates when available and distinguishes descriptive summaries from pooled estimates or matched benchmarks.
- Examines test-set documentation and applicability-domain reporting without reducing study quality to an unsupported composite score.
- Distinguishes direct ML, hybrid ML–PBPK, and conventional bottom-up PBPK by their inputs and potential uses, without presenting them as a fixed development sequence.

#### Limitations (Acknowledged by Authors)
- Original search strings, search dates, and screening decisions were not fully retained, so study selection cannot be reconstructed and the review is not exhaustive.
- Endpoint definitions, datasets, validation splits, metric definitions, and transformations differ. Some entries reuse underlying datasets, grouped fold-error metrics are not mathematically equivalent, and RMSE can be on different scales.
- The metadata did not support a systematic assessment of structural independence or uncertainty evaluation. Formulation information was not systematically extracted.

#### Limitations (Expert Review)
- Each task contributes equally to a descriptive median regardless of test-set size, clinical relevance, or dependence on other tasks. Selective publication or metric reporting could make the summaries optimistic, but the review cannot quantify that effect.
- The synthesis groups absolute oral bioavailability and fraction absorbed and sometimes uses Fa for bioavailability. These are mechanistically distinct, and pooling them limits interpretation of the oral endpoint results.
- A larger count of compound–dose pairs or concentration–time points does not necessarily represent more independent compounds or greater scaffold diversity.
- The hybrid examples do not isolate the benefit of adding PBPK because they lack a shared test set and matched comparators across studies. Aggregate accuracy also does not quantify clinically important errors such as substantial underprediction of exposure.

#### Generalizability
The review describes published experience with human small-molecule PK prediction, not the expected accuracy for a new compound. Transfer to novel scaffolds, unusual clearance mechanisms, new formulations, or special populations requires validation in those settings. A model suitable for ranking analogs in one discovery series is not thereby qualified to guide clinical dosing.

---

---

### Figures & Tables

- **Figure 2**: Maps the 33 studies by institutional setting and modeling paradigm, and the 74 tasks by human PK endpoint.
  - *Significance*: Shows the concentration of evidence in clearance and volume of distribution and the small number of studies linking ML and PBPK.
- **Figure 3**: Tracks model families and reported dataset sizes across publication years.
  - *Significance*: Documents the adoption of more complex methods without implying that larger datasets or newer architectures improved performance under matched validation.
- **Table 2**: Summarizes evaluation metrics and random, scaffold-based, temporal, and external validation designs.
  - *Significance*: Clarifies why the same numerical accuracy can support different conclusions depending on whether the test measures interpolation or generalization.
- **Table 3**: Reports endpoint-level task counts, median training sizes, and descriptive performance summaries with metric-specific denominators.
  - *Significance*: Provides the main quantitative evidence and shows where apparently favorable results rest on only one or a few entries.
- **Figure 4**: Places direct ML, hybrid ML–PBPK, and conventional bottom-up PBPK on a continuum of data requirements and mechanistic detail.
  - *Significance*: Helps practitioners choose a strategy based on available evidence and the decision at hand rather than treating development stage as a fixed rule.
- **Table 4**: Summarizes representative hybrid implementations, including what ML predicts, how PBPK is used, and reported performance.
  - *Significance*: Illustrates what integration has achieved in specific evaluations without establishing an accuracy advantage over direct ML or conventional PBPK.

---

### Code & Reproducibility Assessment
The supplied text identifies a supplementary metadata workbook and describes the rules for selecting reported estimates, but it does not identify executable review code or a unified repository of the underlying models and data. The workbook may help audit the tabulations; it cannot reconstruct the original search and screening process. Reproducing individual studies will also depend on access to their datasets, preprocessing, split assignments, and model implementations.

---

### Supplementary Materials
The listed workbook, psp470386-sup-0001-tables.xlsx, is described in the article as containing endpoint-level evidence tables (S1–S3), task metadata and metric-selection context (S4), and an assessment of study documentation (S5). These materials are particularly relevant for checking original metric definitions, route-specific results where reported, and validation context before interpreting the medians. The workbook itself was not inspected.

---

### Future Directions
Build shared benchmarks with harmonized endpoint definitions and dose, route, formulation, and population metadata. Compare simple baselines, direct ML, hybrid ML–PBPK, and experimentally informed PBPK on the same held-out compounds, using scaffold and temporal splits matched to intended use and prospective validation where feasible. For hybrid workflows, propagate uncertainty in correlated inputs, report interval coverage and directional exposure errors, and test whether measuring the most influential inputs improves decisions. Expand data collection for renal elimination, oral absorption, and full concentration–time profiles.

---

### Expert Commentary
Twofold coverage is easy to communicate, but it is not a clinical acceptance criterion: it gives the same weight to overprediction and underprediction and says nothing about the magnitude of errors beyond the cutoff. In a hybrid workflow, PBPK can enforce physiological structure and reveal which inputs drive exposure, but it cannot correct biased ML inputs on its own. The most useful next comparison would ask whether adding ML to a defined PBPK workflow improves a prespecified decision, such as which ADME assay to run next or whether a projected exposure margin warrants further study.

---

### Bottom Line
Use structure-based ML to rank compounds where it has been validated, and use ML-derived PBPK inputs to explore exposure scenarios when experimental data are sparse. Before relying on either for first-in-human dosing, demonstrate performance on independent compounds relevant to the intended use, quantify uncertainty and directional exposure errors, and experimentally verify the inputs that most influence the decision.

---

---

## 📊 Figures

![Conceptual architecture of AI/ML–PBPK integration for human pharmacokinetic prediction. The framework summarizes the end-to-end workflow from data sources to translationa]({{ site.baseurl }}/assets/digests/2026-12-28-aiml-enabled-human-pharmacokinetic-prediction-for-small-molecules-evidence/figures/fig_01.jpg)

![Institutional landscape and modeling paradigms in AI/ML-based human PK prediction. (A) Number of purely data-driven ML models versus mechanistic or hybrid ML–PBPK models.]({{ site.baseurl }}/assets/digests/2026-12-28-aiml-enabled-human-pharmacokinetic-prediction-for-small-molecules-evidence/figures/fig_02.jpg)

![Time trends in AI/ML-based human PK prediction. (A) Distribution of model families (linear, tree-based, kernel, ensemble, deep learning, and multitask/CNN models) across ]({{ site.baseurl }}/assets/digests/2026-12-28-aiml-enabled-human-pharmacokinetic-prediction-for-small-molecules-evidence/figures/fig_03.jpg)

![Context-of-use framework for human PK prediction. Direct ML, hybrid ML–PBPK, and bottom-up PBPK approaches differ in their mechanistic detail, data requirements, and inte]({{ site.baseurl }}/assets/digests/2026-12-28-aiml-enabled-human-pharmacokinetic-prediction-for-small-molecules-evidence/figures/fig_04.jpg)
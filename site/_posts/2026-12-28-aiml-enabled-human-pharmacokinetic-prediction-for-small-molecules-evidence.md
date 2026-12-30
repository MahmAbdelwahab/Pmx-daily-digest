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

**Corrected December 30, 2026.** The source guide links to all 4 figures and 4 tables, with page numbers in the original PDF. It replaces the four earlier image previews with links to the originals. The verification notes explain the 3 original flags and report 36 additional assertions the checker could not verify.

[Go to the source guide](#source-exhibits) · [Read verification notes](#verification-notes)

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

#### Limitations identified by the digest reviewer
- Each task contributes equally to a descriptive median regardless of test-set size, clinical relevance, or dependence on other tasks. Selective publication or metric reporting could make the summaries optimistic, but the review cannot quantify that effect.
- The synthesis groups absolute oral bioavailability and fraction absorbed and sometimes uses Fa for bioavailability. These are mechanistically distinct, and pooling them limits interpretation of the oral endpoint results.
- A larger count of compound–dose pairs or concentration–time points does not necessarily represent more independent compounds or greater scaffold diversity.
- The hybrid examples do not isolate the benefit of adding PBPK because they lack a shared test set and matched comparators across studies. Aggregate accuracy also does not quantify clinically important errors such as substantial underprediction of exposure.

#### Generalizability (reviewer interpretation)
The review describes published experience with human small-molecule PK prediction, not the expected accuracy for a new compound. Transfer to novel scaffolds, unusual clearance mechanisms, new formulations, or special populations requires validation in those settings. A model suitable for ranking analogs in one discovery series is not thereby qualified to guide clinical dosing.

---

---

### Figures and tables discussed in the digest

Original images and tables are available through the source links. They are hosted separately under a noncommercial license. These are AI-generated summaries based on the article text and captions. The source section below covers the main article. Supplementary files were outside this correction.

- **[Figure 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/figure/psp470386-fig-0002/)**: Maps the 33 studies by institutional setting and modeling paradigm, and the 74 tasks by human PK endpoint.
  - *Significance*: Shows the concentration of evidence in clearance and volume of distribution and the small number of studies linking ML and PBPK.
- **[Figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/figure/psp470386-fig-0003/)**: Tracks model families and reported dataset sizes across publication years.
  - *Significance*: Documents the adoption of more complex methods without implying that larger datasets or newer architectures improved performance under matched validation.
- **[Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/table/psp470386-tbl-0002/)**: Summarizes evaluation metrics and random, scaffold-based, temporal, and external validation designs.
  - *Significance*: Clarifies why the same numerical accuracy can support different conclusions depending on whether the test measures interpolation or generalization.
- **[Table 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/table/psp470386-tbl-0003/)**: Reports endpoint-level task counts, median training sizes, and descriptive performance summaries with metric-specific denominators.
  - *Significance*: Provides the main quantitative evidence and shows where apparently favorable results rest on only one or a few entries.
- **[Figure 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/figure/psp470386-fig-0004/)**: Places direct ML, hybrid ML–PBPK, and conventional bottom-up PBPK on a continuum of data requirements and mechanistic detail.
  - *Significance*: Helps practitioners choose a strategy based on available evidence and the decision at hand rather than treating development stage as a fixed rule.
- **[Table 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/table/psp470386-tbl-0004/)**: Summarizes representative hybrid implementations, including what ML predicts, how PBPK is used, and reported performance.
  - *Significance*: Illustrates what integration has achieved in specific evaluations without establishing an accuracy advantage over direct ML or conventional PBPK.

---

### Code & Reproducibility Assessment
The supplied text identifies a supplementary metadata workbook and describes the rules for selecting reported estimates, but it does not identify executable review code or a unified repository of the underlying models and data. The workbook may help audit the tabulations; it cannot reconstruct the original search and screening process. Reproducing individual studies will also depend on access to their datasets, preprocessing, split assignments, and model implementations.

---

### Supplementary Materials
The listed workbook, psp470386-sup-0001-tables.xlsx, is described in the article as containing endpoint-level evidence tables (S1–S3), task metadata and metric-selection context (S4), and an assessment of study documentation (S5). These materials are particularly relevant for checking original metric definitions, route-specific results where reported, and validation context before interpreting the medians. The workbook itself was not inspected.

---

### Future directions (digest perspective)
Build shared benchmarks with harmonized endpoint definitions and dose, route, formulation, and population metadata. Compare simple baselines, direct ML, hybrid ML–PBPK, and experimentally informed PBPK on the same held-out compounds, using scaffold and temporal splits matched to intended use and prospective validation where feasible. For hybrid workflows, propagate uncertainty in correlated inputs, report interval coverage and directional exposure errors, and test whether measuring the most influential inputs improves decisions. Expand data collection for renal elimination, oral absorption, and full concentration–time profiles.

---

### Digest commentary (reviewer interpretation)
Twofold coverage is easy to communicate, but it is not a clinical acceptance criterion: it gives the same weight to overprediction and underprediction and says nothing about the magnitude of errors beyond the cutoff. In a hybrid workflow, PBPK can enforce physiological structure and reveal which inputs drive exposure, but it cannot correct biased ML inputs on its own. The most useful next comparison would ask whether adding ML to a defined PBPK workflow improves a prespecified decision, such as which ADME assay to run next or whether a projected exposure margin warrants further study.

---

### Bottom Line
Use structure-based ML to rank compounds where it has been validated, and use ML-derived PBPK inputs to explore exposure scenarios when experimental data are sparse. Before relying on either for first-in-human dosing, demonstrate performance on independent compounds relevant to the intended use, quantify uncertainty and directional exposure errors, and experimentally verify the inputs that most influence the decision.

---

### Verification notes

The automated check covered 231 assertions. It marked 161 as supported by the supplied text and 31 as general knowledge. **36 remained unverifiable**, including 18 for which the quoted evidence could not be matched. The checker flagged 3 more as unsupported. It reported no direct contradictions or numerical mismatches.

**Three warnings were missing from this edition.** The verification records retain the count and identifiers. The published report omitted the wording. We cannot identify the three statements reliably from those records. The warnings remain unresolved.

These are the original automated results. The original check used the text available at the time. This correction adds no new scientific review. An unresolved assertion may reflect missing evidence, an inference or an error. Check it against the article before relying on it.

<h2 id="source-exhibits">Source guide</h2>

[Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/) · [Publisher PDF](https://pmc-oa-opendata.s3.amazonaws.com/PMC13845827.1/PMC13845827.1.pdf) · [DOI](https://doi.org/10.1002/psp4.70386)

PubMed Central hosts these exhibits. Select a figure or table to see its caption and notes. If PMC asks you to verify your browser, download the image or use the page numbers below in the publisher PDF. Pages count from the start of the PDF.

### Figures

- [Figure 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/figure/psp470386-fig-0001/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13845827.1/PSP4-15-e70386-g003.webp) · PDF p. 3
- [Figure 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/figure/psp470386-fig-0002/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13845827.1/PSP4-15-e70386-g004.webp) · PDF p. 10
- [Figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/figure/psp470386-fig-0003/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13845827.1/PSP4-15-e70386-g002.webp) · PDF p. 11
- [Figure 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/figure/psp470386-fig-0004/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13845827.1/PSP4-15-e70386-g001.webp) · PDF p. 14

### Tables

- [Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/table/psp470386-tbl-0001/) · 33 body rows, 8 columns · PDF pp. 4–5
- [Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/table/psp470386-tbl-0002/) · 8 body rows, 5 columns · PDF p. 9
- [Table 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/table/psp470386-tbl-0003/) · 10 body rows, 7 columns · PDF p. 12
- [Table 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC13845827/table/psp470386-tbl-0004/) · 3 body rows, 6 columns · PDF p. 15

The article carries a [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) license. This guide links to the originals.

---
layout: post
title: "Coupled In Vitro and In Silico ADME Methods as One New Approach Methodology: Evaluation Under the Four FDA Features and ICH M15."
date: 2026-12-22
authors: "Michael McCoy, Yanfei Guan, Matt Crouthamel, Momoko Kamedani, Hao Sun, Alison Betts"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70608"
paper_type: methodology
tags: [methodology, regulatory]
excerpt_text: "Validate the assay, prediction model, and rules governing their joint use as one decision workflow. In a retrospective microsomal-clearance case study, the workflow resolved $28\\text{–}45\\%$ of held-out compounds without measurement and had overall disagreement within or below the simulated repeat-assay $95\\%$ interval in five of six years, even though predictions used in place of measurement disagreed substantially more often than repeat assays on those same compounds."
pdf_path: "/assets/digests/2026-12-22-coupled-in-vitro-and-in-silico-adme-methods-as-one-new-approach-methodology/PMx_Coupled_In_Vitro_and_In_Silico_ADME_Meth_20261222.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
Validate the assay, prediction model, and rules governing their joint use as one decision workflow. In a retrospective microsomal-clearance case study, the workflow resolved $28\text{–}45\%$ of held-out compounds without measurement and had overall disagreement within or below the simulated repeat-assay $95\%$ interval in five of six years, even though predictions used in place of measurement disagreed substantially more often than repeat assays on those same compounds.

---

### Executive Summary
The paper applies the four features of the FDA draft guidance on new approach methodologies to a coupled assay–model workflow and uses ICH M15 by analogy to link evidence requirements to decision risk. Its methodological contribution is to distinguish the selection strategy, which determines what gets measured and can enter retraining, from the integration rule, which determines when a prediction substitutes for measurement. In a six-year retrospective case study of human liver microsomal intrinsic clearance, temporal evaluation was less favorable than random-split evaluation, updating on recent chemistry improved ranking, and selecting only the most favorable predictions for assay degraded subsequent ranking relative to random selection at the same assay budget. A threshold band reduced workflow-level disagreement, but the comparison credited assay referrals with zero disagreement against the recorded result. The case study supports prospective evaluation for early triage, not equivalence to repeat measurement or validation for human clearance, dose, or regulatory decisions.

---

### Scientific Context & Motivation
In discovery, a model trained on an ADME assay can influence which compounds are synthesized and measured. Those measurements then determine what the next model learns. Evaluating assay reproducibility and prediction accuracy separately misses both this feedback and the effect of allowing a prediction to replace a measurement. Existing combined-method precedents address fixed interpretation rules, comparator variability, or controlled updates, but do not directly assess model-directed acquisition of retraining labels. The paper makes the decision, assay protocol, selection policy, integration rule, and update plan explicit parts of validation.

---

## ⚡ Methodological Snapshot
The proposed method validates an assay, its prediction model, and two workflow rules for one stated decision. The selection strategy governs which compounds generate labels. The integration rule accepts predictions outside a band around the progression threshold and refers predictions inside the band to the assay. A project can use different rules for obtaining training data and for making current decisions, and should document both.

The case study separates band calibration from held-out evaluation within each year and tests model updating across chronological cutoffs. It benchmarks threshold disagreement against a simulated repeat assay and reports all-compound disagreement, disagreement among prediction-only decisions, and both error directions. The FDA draft features organize the validation evidence, while ICH M15 provides an analogy for scaling the evidence to the model's influence and the consequences of a wrong decision.

---

## 📐 Statistical Framework
The endpoint is continuous intrinsic clearance, assessed against a recorded assay value by twofold agreement and Spearman rank correlation, then dichotomized at $50\ \mu\mathrm{L}/\mathrm{min}/\mathrm{mg}$ for triage. The simulated repeat assay perturbs the recorded value using an error spread derived from differences between in-house replicates; the comparison relies on those replicate differences being representative of future measurements near the threshold. The recorded result is an operational reference, not a noise-free truth. Referrals use that reference by construction, so the aggregate workflow disagreement equals the fraction resolved in silico multiplied by disagreement conditional on in-silico resolution. Model-dependent selection alters which compounds have observed labels and may change their chemical and outcome distributions. A prediction interval, including one constructed by ordinary conformal prediction, does not remove this issue; nominal conformal coverage relies on exchangeability, which temporal chemistry drift can violate.

---

### Estimator Behavior
The main estimands are predictive and decision performance; the paper does not establish unbiasedness, statistical efficiency, or convergence for the boosted-tree predictor or the updating policy. On the newest library year, full updating achieved Spearman $\rho$ of $0.61$ versus $0.28$–$0.41$ for earlier versions not updated to that year. Adding a random $5\%$ of eligible recent data to the static model raised mean $\rho$ from $0.28$ to $0.49$, but the recovered fraction of the full-update gain ranged from $42\%$ to $79\%$ across repeats, so $5\%$ is not a justified minimum. At equal label budgets, selecting the lowest predicted values narrowed outcome coverage and reduced similarity to the following year's compounds, consistent with the observed degradation in ranking. Updating only on assay referrals reduced rank correlation by at most $0.02$ in this case, yet missed the repeat-assay interval more often than full updating. Stable ranking therefore does not establish stable threshold performance.

---

### Validation Design
The retrospective program combines in-house replicate characterization; random, scaffold, and temporal splits for the production model; and gradient-boosted yearly models trained on Morgan fingerprints with dated cutoffs. At a fixed assay budget of one quarter of new compounds per year, the authors compare random, near-threshold, lowest-predicted, and mixed selection. Separate halves of each year are used to choose and assess the triage band. The study compares full-history updates with updates restricted to compounds referred for measurement and checks sensitivity to a larger published assay variability estimate. Downstream scaling compares public, predicted, and fixed intrinsic clearance using a well-stirred model and log-linear calibration evaluated by repeated 10-fold cross-validation. The design does not include a prospective test set sampled independently of model influence.

---

### Applicability Boundaries
The evidence is strongest for early binary triage under the studied microsomal protocol, particularly when advanced compounds will be measured later. Use requires representative replicate data, measurements near the decision threshold, a held-out sample that covers the intended chemistry, and the ability to audit compounds ordinarily resolved without measurement. Performance can change with assay drift, protocol changes, censoring, new scaffolds, or a change in the costs of false advancement and rejection. A band calibrated for one threshold is not validated for another, and triage performance does not establish suitability for presynthesis series ranking, candidate selection, first-in-human dose, or drug–drug interaction assessment.

---

### Comparison to Alternatives
Assay-only decision-making avoids prediction substitution but uses assay capacity for every compound and remains subject to repeat variability. Model-only triage maximizes coverage but exceeded repeat-assay disagreement in the production-model comparisons. Band-based referral trades assay use for lower aggregate disagreement while retaining higher error on predictions actually used as substitutes. Random acquisition provided stronger subsequent ranking than lowest-predicted acquisition at the same budget; near-threshold selection performed similarly to random selection in this library, and a small random component only partly mitigated lowest-predicted selection. Fixed-class abstention and compound-specific uncertainty rules are alternatives to a threshold band, but this paper does not establish their superiority. Compared with OECD-style fixed combinations and standard update protocols, the proposed framework explicitly tests the feedback from current decisions into future training data.

---

### Implementation Guidance
Version the assay protocol, model, threshold, uncertainty band, selection policy, and update schedule together. Log compound identity and timestamps, why each compound was selected or referred, any reporting-limit flags, and whether the decision used a prediction or a measurement. Reserve assay capacity for independent audit labels and replicate compounds near the threshold. Use an earlier or separate calibration set to set the band, then evaluate chronologically with paired comparator results, directional error limits, prediction-only disagreement, and the percentage decided in silico. Monitor assay controls, nearest-training-compound similarity, rank correlation, and threshold disagreement separately. The yearly model uses standard fingerprint and gradient-boosting methods; runtime and hardware benchmarks were not reported. The principal operational costs are independent assay labels and replicates, plus repeated evaluation at model updates.

---

## 📊 Key Findings
Production-model agreement with measured clearance within twofold declined from $80\%$ on a random split to $72\%$ on a scaffold split and $66\%$ on a temporal split, versus $98\%$ pair-weighted agreement between assay replicates. At the triage threshold of $50\ \mu\mathrm{L}/\mathrm{min}/\mathrm{mg}$, model-only disagreement was $14\text{–}22\%$ across those splits, compared with $6.1\text{–}6.5\%$ for the simulated repeat assay. With the band calibrated and evaluated on separate halves of each library year, full retraining yielded overall disagreement within or below the repeat-assay $95\%$ interval in five of six years. In the five years eligible for comparison after the first assay-restricted update, this occurred in three years with assay-restricted retraining versus four with full retraining. On the newest held-out half, overall disagreement was $6.2\%$ versus $6.4\%$ for the repeat benchmark, but among compounds resolved in silico it was $14.8\%$ versus $5.4\%$ on the same compounds. At a fixed $25\%$ assay budget, selecting the lowest predicted clearance yielded newest-year Spearman $\rho$ of $0.39$, versus $0.57$ with random selection and $0.61$ with full retraining. After scaling to human intravenous clearance in 87 marketed drugs, twofold agreement was $48.7\%$ with public measured intrinsic clearance, $46.2\%$ with model predictions, and $44.3\%$ with one fixed value; all paired difference intervals included zero.

---

### Strengths & Limitations

#### Strengths
- Defines the coupled decision workflow as the unit of validation and distinguishes how labels are acquired from when predictions replace measurements.
- Uses chronological evaluation, compares selection policies at equal assay budgets, and tests the more realistic update scenario in which only assay referrals generate training labels.
- Reports both aggregate and in-silico-only disagreement and distinguishes wrong advancement from wrong rejection, which have different consequences and opportunities for detection.
- Tests whether assay-level gains carry downstream, using a fixed intrinsic-clearance value as a baseline, and translates the framework into 16 failure modes and seven reporting items.

#### Limitations (Acknowledged by Authors)
- The retrospective study covers one company library and one assay protocol, and includes only compounds previously selected for synthesis. Actual selection and progression decisions were not logged; prediction-versus-measurement timing served as a proxy.
- In yearly model training sets, $32\text{–}38\%$ of values were at reporting limits and treated as if exact. Undated records entered every training set, creating possible temporal leakage.
- The production-model uncertainty band was tuned and evaluated on the same compounds; the resulting $61\text{–}75\%$ in-silico coverage across the three splits is optimistic. The yearly analysis used a separate held-out half for evaluation.
- The case study did not fully meet any of the seven proposed reporting items. In particular, it lacked an evaluation set selected independently of the model, a prospective selection record, a prespecified production-model rule, and compound-even replicate weighting.
- Downstream analyses on marketed drugs and public series did not validate the in-house assay or the project's own compounds for higher-risk decisions.

#### Limitations (Expert Review)
- Falling within a simulated comparator interval is a descriptive rule, not a formal demonstration of noninferiority. A confirmatory study would need decision-specific margins and uncertainty intervals for paired performance differences.
- The aggregate comparison is asymmetric: referrals reuse the recorded assay classification and are assigned zero disagreement, whereas the simulated repeat benchmark is applied to all compounds. Aggregate parity is therefore not evidence that predictions are interchangeable with measurements.
- A repeat assay measures reproducibility, not accuracy against latent clearance. Shared protocol bias or dependence between prediction and assay errors can complicate interpretation.
- The chronological comparisons and selection simulations show performance under this library's observed chemistry and acquisition history; they do not identify a causal effect of live deployment on the compounds that would be synthesized or retained.

#### Generalizability
The validation structure is transferable to other coupled assay–model workflows. The threshold, band width, assay savings, directional error rates, and retraining schedule are specific to the protocol, chemistry, sampling policy, and decision costs. They should not be transferred without new temporal and prospective evidence.

---

---

### Figures & Tables

- **Figure 1**: Applies the four FDA draft NAM features to separate and coupled methods, maps them partially to ICH M15, and gives illustrative risk ratings for five decisions.
  - *Significance*: Separates the authors' proposed application to discovery from formal regulatory expectations and shows why evidence requirements change with the decision.
- **Figure 2**: Summarizes assay replication, prediction error under random, scaffold, and temporal splits, human clearance scaling, and the trade-off between in-silico coverage and threshold disagreement.
  - *Significance*: Shows why a favorable random-split accuracy result and an assay repeatability estimate are insufficient to validate prediction-only triage.
- **Figure 3**: Tracks yearly model versions, training data refresh, equal-budget selection strategies, and held-out triage against a simulated repeat assay.
  - *Significance*: Shows how the composition of new labels affects later ranking and how year-to-year triage performance can vary even with updating.
- **Table 1**: Lists 16 failure modes across assay, model, coupling, time, and downstream use, with consequences, documentation, and proposed corrective actions where available.
  - *Significance*: Provides a practical checklist for designing a prospective validation and documenting residual risks.
- **Table 2**: Compares scaled intravenous clearance predictions from public measured, model-predicted, and fixed intrinsic clearance.
  - *Significance*: Shows that improved agreement with the discovery assay does not necessarily translate into a meaningful gain in predicting human clearance.

---

### Code & Reproducibility Assessment
The proprietary assay measurements, compound structures, and production-model algorithm are not shared, so the central results cannot be reproduced exactly from the supplied materials. The paper describes the yearly model in the Supplementary Methods and identifies public inputs for the downstream analyses, including ChEMBL release 35, a published intravenous pharmacokinetics database, and the sources in Table S5. No executable repository or software versions are identified in the supplied text.

---

### Supplementary Materials
The supplied extraction lists a Word supplement and an Excel workbook, but it does not expose their full contents. The main text attributes to the Supplementary Methods the repeat-assay simulation, yearly model, and retraining analyses; to Table S1, confidence intervals and sensitivity analyses; to Table S2, directional triage errors; to Table S3, assay-restricted retraining results; to Table S4, evidence supporting the failure modes; and to Table S5, the 169 marketed drugs used in the dose-order analysis.

---

### Future Directions
Prospectively compare selection policies at a fixed assay budget while recording why each compound was synthesized, measured, advanced, or rejected. Lock the band and separate directional error limits before evaluation, and collect independent labels inside and outside the band, with extra replicates near the threshold. Test whether chemical similarity provides a useful update trigger, monitor threshold calibration separately from ranking, and repeat the design on another ADME endpoint before generalizing the results.

---

### Expert Commentary
The most informative comparison is the error on compounds for which the workflow removes the measurement. On the newest held-out half, apparent aggregate parity ($6.2\%$ versus $6.4\%$) coexisted with nearly threefold higher disagreement on compounds resolved in silico ($14.8\%$ versus $5.4\%$). That trade-off can be acceptable when advancement is followed by measurement and unnecessary follow-up is inexpensive. Wrong rejection is harder to assess because rejected compounds normally disappear from the observed data. Reserving assay capacity for a random audit protects both evaluation of the current policy and the diversity of the next training set.

---

### Bottom Line
Validate the versioned triage policy, not just the predictor. Prespecify how compounds are selected, when the model can decide, and how much wrong advancement and wrong rejection are tolerable. Preserve a model-independent assay sample, including some compounds the rule would reject, so those errors remain measurable after deployment. Treat the reported assay savings as retrospective planning evidence and confirm important predicted values before relying on them for higher-risk decisions.

---

---

## 📊 Figures

![The four FDA new approach methodology (NAM) features for a single method, for a coupled assay and model, and their correspondence with ICH M15. (a) The four features appl]({{ site.baseurl }}/assets/digests/2026-12-22-coupled-in-vitro-and-in-silico-adme-methods-as-one-new-approach-methodology/figures/fig_01.jpg)

![The four FDA new approach methodology (NAM) features applied to an in-house HLM CLint assay and the model trained on it. (a) Workflow for one absorption, distribution, me]({{ site.baseurl }}/assets/digests/2026-12-22-coupled-in-vitro-and-in-silico-adme-methods-as-one-new-approach-methodology/figures/fig_02.jpg)

![The yearly model and the in-house CLint assay over six library years: retraining, selection, and three decisions. (a) Library compounds by year on the first two principal]({{ site.baseurl }}/assets/digests/2026-12-22-coupled-in-vitro-and-in-silico-adme-methods-as-one-new-approach-methodology/figures/fig_03.jpg)
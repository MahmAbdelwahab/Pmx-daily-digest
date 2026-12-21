---
layout: post
title: "Exposure-Response Relationships of Brensocatib in Adults and Adolescent Patients with Non-Cystic Fibrosis Bronchiectasis."
date: 2026-12-21
authors: "Helen Usansky, Christopher M. Rubino, ChongHua Li, Sam Au Yeung, Jeffrey Hammel, Ariel Teper, Carlos Fernandez, Lin Wang, James D. Chalmers, Kevin Mange"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70591"
paper_type: popk
tags: [popk, dose-response, pediatrics]
excerpt_text: "Brensocatib $25$ mg once daily more consistently achieved exposures associated with fewer pulmonary exacerbations and less lung function decline than $10$ mg, with a small absolute increase in mild-to-moderate hyperkeratosis. This is useful for pharmacometricians and clinicians weighing the two doses, but the exploratory exposure cutoffs are not therapeutic drug monitoring targets or proof that $25$ mg prevents more exacerbations than $10$ mg."
pdf_path: "/assets/digests/2026-12-21-exposure-response-relationships-of-brensocatib-in-adults-and-adolescent/PMx_ExposureResponse_Relationships_of_Brenso_20261221.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
Brensocatib $25$ mg once daily more consistently achieved exposures associated with fewer pulmonary exacerbations and less lung function decline than $10$ mg, with a small absolute increase in mild-to-moderate hyperkeratosis. This is useful for pharmacometricians and clinicians weighing the two doses, but the exploratory exposure cutoffs are not therapeutic drug monitoring targets or proof that $25$ mg prevents more exacerbations than $10$ mg.

---

### Executive Summary
This analysis used model-estimated brensocatib exposure and outcomes from $1{,}431$ participants across WILLOW and ASPEN to support dose selection in non-cystic fibrosis bronchiectasis. In ASPEN, continuous steady-state $AUC_{24}$ did not significantly predict exacerbation rate or time to first exacerbation, but a data-derived cutoff of $1{,}100$ ng·h/mL separated groups with different outcomes. A less stable cutoff of $1{,}531$ ng·h/mL identified a group with less decline in postbronchodilator $FEV_1$ versus placebo. The $25$-mg regimen reached both cutoffs more consistently than $10$ mg. Mild-to-moderate hyperkeratosis increased with exposure but remained uncommon, and no exposure relationship was detected for periodontal disease or pneumonia. The analysis supports the benefit–risk rationale for $25$ mg once daily, particularly for lung function preservation, but randomized ASPEN data remain the stronger evidence for exacerbation efficacy: both doses reduced exacerbation rates by about $21\%$ versus placebo.

---

### Scientific Context & Motivation
Brensocatib inhibits dipeptidyl peptidase 1 during neutrophil maturation, reducing activation of neutrophil serine proteases implicated in bronchiectasis. Earlier WILLOW analyses linked drug exposure to suppression of sputum neutrophil elastase and linked that suppression to exacerbation outcomes. This study asks whether systemic exposure adds information for choosing between two doses that were already effective in randomized trials. Because the mechanism acts over days to weeks, total daily exposure is a plausible predictor, although the high correlation among $AUC_{24}$, peak concentration, and trough concentration prevents the analysis from distinguishing their effects.

---

## ⚡ Methodological Snapshot
The investigators derived individual steady-state exposure estimates from an existing population PK model. They analyzed efficacy and hyperkeratosis in ASPEN alone because the trials differed in duration and dermatologic event definitions. They pooled ASPEN and WILLOW for pneumonia and periodontal disease. All placebo recipients were eligible for analysis, but active-treatment recipients without evaluable PK were excluded.

The authors evaluated exposure as a continuous predictor, by quartile, and using candidate cutoffs selected by recursive partitioning or iterative model fitting. They modeled exacerbation counts, time to first exacerbation, longitudinal $FEV_1$, and occurrence of at least one event of special interest separately. For dose simulations, they resampled covariates from the ASPEN intent-to-treat population to create approximately $3{,}000$ virtual patients, predicted exposure at $10$ and $25$ mg once daily, and passed those predictions into the fitted outcome models.

---

## 🏗️ Structural Model Breakdown
This is a sequential exposure–response analysis rather than a jointly estimated PK/PD model. The upstream population PK model supplied post hoc steady-state $AUC_{24}$, peak concentration, and trough concentration; its compartment structure and parameter estimates were not reproduced in the supplied text. The downstream models were a negative binomial model with generalized estimating equations for recurrent exacerbations, a Cox proportional hazards model for the first exacerbation, a longitudinal linear mixed-effects model with exposure group, visit, and their interaction for postbronchodilator $FEV_1$, and logistic regression for occurrence of at least one event of special interest. Placebo was represented separately in categorical analyses and assigned a $\log_{10} AUC_{24}$ value of $2.25$ in log-exposure analyses, since zero cannot be log-transformed.

---

### Detailed Methodological Analysis

#### Modeling Approach
The analysis used endpoint-specific regression models with model-predicted exposure as an input. Steady-state $AUC_{24}$ was the primary metric because it summarizes total daily exposure and was highly correlated with peak and trough concentrations. Exploratory analyses included scatter plots, Kaplan–Meier curves, violin plots, and recursive partitioning using the R package rpart or an iterative cutoff search.

#### Data Sources
ASPEN was a $52$-week phase III trial of placebo, $10$ mg, and $25$ mg once daily. Its exposure–response population included $1{,}189$ participants: $563$ on placebo, $303$ on $10$ mg, and $323$ on $25$ mg, including $39$ adolescents in total. The $FEV_1$ analysis included $1{,}152$ participants. The $24$-week phase II WILLOW trial contributed $242$ additional adults to the pneumonia and periodontal disease analyses, bringing those analyses to $1{,}431$ participants.

#### Estimation Methods
The authors first used a standard negative binomial model for cutoff and covariate selection, then refit the final exacerbation-rate model using generalized estimating equations to account for within-patient clustering. Cox regression estimated hazard ratios; repeated-measures mixed-effects modeling estimated adjusted $FEV_1$ means by visit and exposure group; logistic regression estimated safety-event odds. The supplied text does not specify all optimizers, working correlation structures, or mixed-model covariance settings.

#### Model Evaluation
The investigators used exploratory plots, model fit, and $500$ nonparametric bootstrap replicates to assess exacerbation cutoff stability. Both exacerbation outcomes favored cutoffs near $850$ or $1{,}100$ ng·h/mL, whereas the $FEV_1$ cutoff distribution was flatter. Simulations were compared descriptively with ASPEN observations: predicted median $AUC_{24}$ was $11.4\%$ lower at $10$ mg and $4.2\%$ lower at $25$ mg than the corresponding individual ASPEN estimates, and the model understated the observed efficacy of $10$ mg on exacerbation outcomes. No independent validation cohort was reported.

#### Covariate Analysis
Models retained the ASPEN stratification factors regardless of significance: baseline sputum Pseudomonas aeruginosa status, region, age group, and prior-year exacerbation frequency. Additional covariates were selected using model fit and statistical significance. Baseline inhaled corticosteroid use was associated with a higher exacerbation rate and a shorter time to first exacerbation; BMI and Bronchiectasis Severity Index were retained for $FEV_1$; and baseline eosinophil count and asthma history were retained for hyperkeratosis. The time-to-event model also retained an American Indian or Alaska Native race indicator based on small numbers; this is not a basis for subgroup dosing.

---

## 📊 Key Findings
Geometric mean $AUC_{24}$ was $1{,}370$ ng·h/mL at $10$ mg and $4{,}130$ ng·h/mL at $25$ mg, with coefficients of variation of approximately $40\%$ at both doses (Table 1). Continuous $AUC_{24}$ was not significant for exacerbation rate ($P = 0.079$) or time to first exacerbation. At $AUC_{24}$ above $1{,}100$ ng·h/mL, the adjusted rate ratio versus placebo was $0.857$ ($95\%$ CI $0.734$–$1.00$; $P = 0.050$), and the hazard ratio was $0.810$ ($95\%$ CI $0.688$–$0.954$; $P = 0.011$) (Table 2). About $31\%$ of the $10$-mg group and none of the $25$-mg group fell below this cutoff. For week-$52$ $FEV_1$, $44.5\%$ of the $10$-mg group and $99.4\%$ of the $25$-mg group exceeded $1{,}531$ ng·h/mL; the high-exposure group differed from placebo ($P = 0.002$), while the low-exposure group did not ($P = 0.866$) (Figure 1). The continuous $FEV_1$ association was not significant when placebo was excluded. Hyperkeratosis occurred in $0.71\%$, $1.65\%$, and $3.72\%$ of the ASPEN exposure–response population on placebo, $10$ mg, and $25$ mg, respectively (Table 3). The adjusted odds ratio was $3.77$ per tenfold increase in $AUC_{24}$ ($P = 0.002$), with a predicted probability of $6.84\%$ at the highest estimated exposure. No exposure relationship was detected for periodontal disease or pneumonia. Simulated exacerbation rates were $8\%$ and $21\%$ lower than placebo at $10$ and $25$ mg, respectively; these are model predictions, not randomized estimates of the difference between doses.

---

## 💡 Clinical & Regulatory Implications
The analysis supports $25$ mg once daily as the regimen more likely to achieve exposures associated with lung function preservation, at the cost of a small absolute increase in predominantly mild-to-moderate hyperkeratosis. The randomized ASPEN finding that both doses reduced exacerbation rates by about $21\%$ versus placebo should carry more weight than the simulated $8\%$ versus $21\%$ contrast when comparing the two regimens. Simulations supported use of the same dose in adolescents aged $12$ years and older, but only $39$ adolescents were included in the ASPEN exposure–response population, so the apparent similarity to adults rests largely on model-based extrapolation. The exploratory $AUC_{24}$ cutoffs do not establish a role for routine monitoring or exposure-guided titration.

---

### Strengths & Limitations

#### Strengths
- Uses data from two randomized, placebo-controlled trials and applies outcome models suited to recurrent counts, time-to-event data, repeated spirometry, and binary safety events.
- Retains prespecified ASPEN stratification factors and reports continuous exposure results alongside cutoff analyses, making it possible to see where conclusions depend on the chosen model form.
- Reports bootstrap cutoff distributions and benchmarks simulations against trial findings, revealing uncertainty in the $FEV_1$ cutoff and underprediction of $10$-mg exacerbation efficacy.

#### Limitations (Acknowledged by Authors)
- Substantial exposure overlap between doses, strong efficacy at $10$ mg, and relatively few poor responders made exposure gradients difficult to identify.
- The authors noted that the $FEV_1$ cutoff was less stable than the exacerbation cutoffs and that lower simulated exposure and the step-function model may have contributed to underprediction of $10$-mg efficacy.

#### Limitations (Expert Review)
- Exposure is a postrandomization variable, and only $626$ of $1{,}156$ active-treatment ASPEN intent-to-treat participants had evaluable exposure. Similar measured baseline characteristics do not rule out selection bias or residual confounding.
- Cutoff selection and effect estimation used the same data. Nominal $P$ values after searching candidate cutoffs and selecting covariates can overstate the evidence; bootstrap stability does not independently validate a treatment target.
- The near-universal attainment of both cutoffs at $25$ mg makes it difficult to separate an exposure effect from a dose-group contrast. Likewise, significance of the high-exposure group versus placebo and nonsignificance of the low-exposure group versus placebo do not establish a significant high-versus-low contrast.
- There were only $21$ hyperkeratosis events in the ASPEN exposure–response population. Sparse events, the assigned placebo log exposure, and the binary analysis of pooled safety data from trials with different follow-up durations limit inference about absolute risk and event timing.

#### Generalizability
Most directly applicable to adults with non-cystic fibrosis bronchiectasis resembling the ASPEN population and receiving $10$ or $25$ mg once daily over approximately one year. The adolescent analysis supports extrapolation but does not provide a precise independent estimate of benefit or harm. The study does not establish exposure targets for younger children, patients with cystic fibrosis, unstudied regimens, or longer-term treatment.

---

---

### Figures & Tables

- **Figure 1**: Adjusted mean changes from baseline in postbronchodilator $FEV_1$ over time by $AUC_{24}$ cutoff group, with standard errors.
  - *Significance*: Shows the longitudinal lung function separation associated with higher exposure after covariate adjustment.
- **Figure 2**: Individual hyperkeratosis outcomes, binned incidence, and a fitted logistic exposure–response curve with a standard-error band.
  - *Significance*: Shows how a statistically detectable exposure trend can coexist with a low absolute event probability.
- **Figure 3**: Simulated exacerbation rates and $FEV_1$ trajectories in adults, plus predicted mild-to-moderate hyperkeratosis probabilities in adults and adolescents.
  - *Significance*: Summarizes the modeled benefit–risk comparison by dose; the efficacy predictions should be interpreted against the randomized trial results.
- **Table 1**: ASPEN analysis counts, stratification factors, exposure summaries, and selected baseline characteristics by randomized group.
  - *Significance*: Defines the analysis populations and quantifies the exposure separation and variability at the two doses.
- **Table 2**: Final multivariable models for annualized exacerbation rate and time to first exacerbation.
  - *Significance*: Provides adjusted rate and hazard ratios with confidence intervals, including the borderline exacerbation-rate contrast at the selected cutoff.
- **Table 3**: Hyperkeratosis, periodontal disease, and pneumonia incidence by trial and randomized treatment.
  - *Significance*: Places the fitted safety relationships in the context of observed absolute risks and sparse event counts.
- **Table S1**: Baseline comparison of active-treatment participants included versus excluded from the exposure–response analysis, as described in the main text.
  - *Significance*: Addresses whether measured baseline characteristics differed by PK availability, without ruling out selection bias.
- **Table S2**: Dose-specific attainment of the exacerbation exposure cutoff, as referenced in the main text.
  - *Significance*: Shows how much more consistently $25$ mg achieved the exposure associated with improved exacerbation outcomes.
- **Table S3**: Adjusted hyperkeratosis logistic regression results, as described in the main text.
  - *Significance*: Documents the exposure association after accounting for baseline eosinophil count and asthma history.
- **Figure S1**: Iterative $AUC_{24}$ cutoff searches for annualized exacerbation rate and time to first exacerbation, as described in the main text.
  - *Significance*: Shows how the $1{,}100$ ng·h/mL cutoff was selected and why it should be treated as data-derived.
- **Figure S2**: Exploratory exposure–safety displays referenced in the main text for periodontal disease and pneumonia.
  - *Significance*: Provides visual context for the absence of a detectable exposure trend for these outcomes.

---

### Supplementary Materials
The listed Word supplement contains Table S1, Table S2, Table S3, Figure S1, and Figure S2. The supplied preview does not show their contents; their roles are summarized from citations in the main text. No analysis code or participant-level data were identified in the supplied materials.

---

### Future Directions
Test whether the proposed exposure ranges predict outcomes in independent data and compare cutoff models with smooth saturating exposure–response models. Propagate uncertainty in individual PK estimates and test sensitivity to missing active-treatment PK and the encoding of placebo exposure. Longer follow-up could clarify the timing and persistence of hyperkeratosis and assess whether the $FEV_1$ separation persists, particularly in adolescents.

---

### Expert Commentary
The most instructive result is the divergence between randomized dose effects and simulated exposure effects. At $10$ mg, the simulated median $AUC_{24}$ was $11.4\%$ lower than the ASPEN estimate, and many patients were near the proposed exacerbation cutoff. A step-function model can turn a modest exposure shift into a large change in predicted benefit as patients cross the cutoff. The two exacerbation endpoints also arise from the same underlying events, so agreement between their cutoffs is supportive but not independent replication. The model is most useful for explaining why $25$ mg gives more reliable exposure coverage, not for replacing the randomized dose comparison.

---

### Bottom Line
Brensocatib $25$ mg once daily delivered higher and more consistent exposure, with evidence favoring better lung function preservation and a small absolute increase in mild-to-moderate hyperkeratosis. Use the exposure–response analysis to explain the dose-selection rationale, not to set individual $AUC_{24}$ targets or infer superior exacerbation prevention over $10$ mg. For that comparison, prioritize the randomized ASPEN outcomes over predictions from a model that underestimated the benefit of $10$ mg.

---

### Fact-check corrections

[^fc-1]: **UNSUPPORTED** — original: “The digest classifies the paper as POPK_PKPD.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-2]: **UNSUPPORTED** — original: “The exploratory brensocatib exposure cutoffs are not therapeutic drug monitoring targets.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-3]: **UNSUPPORTED** — original: “High correlation among brensocatib $AUC_{24}$, peak concentration, and trough concentration prevented the analysis from distinguishing their effects.” → correction: “Given the high degree of correlation observed among the three drug exposure measures (i.e., $AUC_{24}$, $C_{max}$, and $C_{min}$) and the fact that $AUC_{24}$ provides a more robust measure of overall drug exposure, steady-state $AUC_{24}$ was used as the primary exposure variable for the E-R analyses.”
[^fc-4]: **UNSUPPORTED** — original: “Investigators analyzed efficacy in ASPEN alone because the trials differed in duration and dermatologic event definitions.” → correction: “Due to the distinct differences in treatment duration between ASPEN and WILLOW ($52$ weeks vs. $24$ weeks), the E-R analyses for efficacy were conducted using data from the ASPEN study only.”
[^fc-5]: **UNSUPPORTED** — original: “Investigators analyzed hyperkeratosis in ASPEN alone because the trials differed in duration and dermatologic event definitions.” → correction: “Due to the differences in the definitions of dermatological-related AEs between the two studies, the E-R analyses for hyperkeratosis were based on the data from ASPEN, while the analyses for pneumonia and periodontal disease were based on the pooled data from both studies.”
[^fc-6]: **UNSUPPORTED** — original: “Investigators used exploratory plots to assess exacerbation cutoff stability.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-7]: **UNSUPPORTED** — original: “Investigators used model fit to assess exacerbation cutoff stability.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-8]: **UNSUPPORTED** — original: “The randomized ASPEN exacerbation findings should carry more weight than the simulated dose contrast when comparing brensocatib regimens.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-9]: **UNSUPPORTED** — original: “The exploratory brensocatib $AUC_{24}$ cutoffs do not establish a role for routine monitoring.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-10]: **UNSUPPORTED** — original: “The exploratory brensocatib $AUC_{24}$ cutoffs do not establish a role for exposure-guided titration.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-11]: **UNSUPPORTED** — original: “Near-universal attainment of both cutoffs at brensocatib $25$ mg makes an exposure effect difficult to separate from a dose-group contrast.” → correction: “None of the patients included in the E-R population who received brensocatib $25$ mg QD ($n = 323$) had an $AUC_{24} < 1100$ ng·h/mL, and only $2$ ($0.619\%$) had an $AUC_{24} < 1531$ ng·h/mL.”
[^fc-12]: **UNSUPPORTED** — original: “Sparse hyperkeratosis events limit inference about absolute risk and event timing.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-13]: **UNSUPPORTED** — original: “The assigned placebo log exposure limits safety inference.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-14]: **UNSUPPORTED** — original: “Binary analysis of pooled safety data from trials with different follow-up durations limits inference about absolute risk and event timing.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-15]: **UNSUPPORTED** — original: “The supplementary items' roles were summarized from citations in the main text.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-16]: **UNSUPPORTED** — original: “The exposure–response model should not replace the randomized brensocatib dose comparison.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-17]: **UNSUPPORTED** — original: “The brensocatib exposure–response analysis should not be used to set individual $AUC_{24}$ targets.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-18]: **CONTRADICTED** — original: “The brensocatib exposure–response analysis should not be used to infer superior exacerbation prevention with $25$ mg over $10$ mg.” → correction: “[flagged / unverified — no source-supported correction available]”

---

## 📊 Figures

![Least squares mean (± SE) changes from baseline in post-BD FEV1over time by AUC24threshold using the final multivariable model. AUC24, area under the curve from 0 to 24 h]({{ site.baseurl }}/assets/digests/2026-12-21-exposure-response-relationships-of-brensocatib-in-adults-and-adolescent/figures/fig_01.jpg)

![The relationship between steady-state AUC24and the probability of mild to moderate hyperkeratosis. Solid circles at the top and bottom of the plot represent the individua]({{ site.baseurl }}/assets/digests/2026-12-21-exposure-response-relationships-of-brensocatib-in-adults-and-adolescent/figures/fig_02.jpg)

![Predicted annualized rate of pulmonary exacerbations in hypothetical adult patient population (a), change from baseline in FEV1over time least squares mean (± SE) in hypo]({{ site.baseurl }}/assets/digests/2026-12-21-exposure-response-relationships-of-brensocatib-in-adults-and-adolescent/figures/fig_03.jpg)
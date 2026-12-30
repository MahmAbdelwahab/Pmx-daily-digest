---
layout: post
title: "Investigation of allometric scaling exponents for mAb PK prediction and evaluation of machine learning as an alternative approach."
date: 2026-12-29
authors: "Handa Koichi, Kawano Sasagu, Takano Hiroki"
journal: "Journal of Pharmacokinetics and Pharmacodynamics"
doi: "10.1007/s10928-026-10081-4"
paper_type: ai-ml
tags: [ai-ml, machine-learning]
excerpt_text: "In a 24-antibody dataset, allometric exponents changed with the composition of the training set, and machine learning yielded modest, endpoint-specific gains in repeated cross-validation. Support vector regression gave the strongest results for clearance and central volume, but conventional allometry retained the lowest error for intercompartmental clearance by RMSE. The models were not tested on an independent antibody cohort."
pdf_path: "/assets/digests/2026-12-29-investigation-of-allometric-scaling-exponents-for-mab-pk-prediction-and/PMx_Investigation_of_allometric_scaling_expo_20261229.pdf"
retroactively_classified: false
---

**Content Source:** PMC Full Text

**Corrected December 30, 2026.** The source guide links to all 3 figures and 1 table, with page numbers in the original PDF. The verification notes explain the 23 original flags and report 56 additional assertions the checker could not verify.

[Go to the source guide](#source-exhibits) · [Read verification notes](#verification-notes)

### Quick Take
In a 24-antibody dataset, allometric exponents changed with the composition of the training set, and machine learning yielded modest, endpoint-specific gains in repeated cross-validation. Support vector regression gave the strongest results for clearance and central volume, but conventional allometry retained the lowest error for intercompartmental clearance by RMSE. The models were not tested on an independent antibody cohort.

---

### Executive Summary
Handa and colleagues tested whether human monoclonal antibody pharmacokinetic parameters can be predicted more accurately from cynomolgus monkey data using either subgroup-specific allometry or supervised machine learning. The subgroup-specific exponents improved the fraction of predictions within 1.5-fold of the reported human values on the same 24 antibodies used to fit them, so these gains are descriptive rather than evidence of out-of-sample benefit. In 100 repeats of three-fold cross-validation with inner leave-one-out tuning, RBF support vector regression increased the mean number of predictions within 1.5-fold from 5.15 to 5.67 out of 8 for clearance and from 6.57 to 7.05 for central volume, while reducing RMSE for both. For intercompartmental clearance and peripheral volume, the preferred model depended on the metric. The study supports benchmarking ML alongside allometry, but not replacing allometry in first-in-human programs on this evidence alone.

---

### Scientific Context & Motivation
Monkey-to-human allometry typically scales each PK parameter using a single body-weight exponent. That approach is transparent and easy to apply, but antibodies differ in subclass, target biology, and disposition mechanisms. The study addresses two distinct questions: whether fitted exponents are stable across antibody subsets, and whether models that use all four monkey PK parameters plus antibody descriptors predict held-out human PK values better than allometry. This matters for early clinical planning, where errors in clearance or distribution can alter predicted exposure, although the study did not evaluate exposure predictions or dosing decisions directly.

---

## ⚡ Methodological Snapshot
The authors first assessed allometric exponent stability by selecting 100 subsets of 16 antibodies. For each endpoint, they searched exponents from $0.60$ to $1.20$ in steps of $0.01$ to maximize the number of predictions within 1.5-fold of the reported human value. They then fit separate exponents by subclass, target class, or low/middle/high monkey PK strata and compared the resulting fits with historical fixed exponents on the available cohort.

For the supervised comparison, they trained a separate regressor for each human PK endpoint using all four continuous monkey PK estimates and encoded subclass and target class. They compared decision trees, random forests, XGBoost, and RBF support vector regression with allometry on matched outer test folds. Each outer split trained on 16 antibodies and tested on 8; ML hyperparameters were selected by leave-one-out cross-validation within the 16 training antibodies, while the allometric exponent was fitted on those 16 antibodies directly.

---

## 🤖 Task Framing
Four continuous, compound-level regression tasks predict human clearance ($CL$), intercompartmental clearance ($Q$), central volume ($V_c$), and peripheral volume ($V_p$) from nonclinical data. The targets are reported estimates from two-compartment PK analyses, not concentration–time trajectories, dose recommendations, or patient-level outcomes. The 1.5-fold band is a scoring rule, not a classification target.

---

### Dataset Description
One published dataset contains 24 therapeutic mAbs with paired cynomolgus monkey and human two-compartment PK estimates. $CL$ and $Q$ are tabulated in $mL/day/kg$, and $V_c$ and $V_p$ in $mL/kg$. The categorical predictors include subclass (16 IgG1, 5 IgG2, 3 IgG4) and author-defined target categories assigned with Copilot assistance (12 cytokine, 8 pathogen/growth, 4 surface marker). Low, middle, and high monkey-PK strata of eight antibodies each were used for subgroup allometry; the ML models used the continuous PK estimates. Evaluation used 100 repetitions of shuffled three-fold antibody-level CV, with 16 training and 8 test antibodies per fold and no external cohort.

---

### Model Architecture
Models were fitted separately by endpoint. Decision trees used maximum depth $\{2, 4\}$, minimum split size $\{2, 4\}$, and minimum leaf size $\{1, 2\}$. Random forests used 50 trees with depth $\{2, 3, 4\}$. XGBoost used 50 estimators with depth $\{2, 4\}$ and learning rate $\{0.05, 0.10\}$. Support vector regression used an RBF kernel, gamma set to 'scale', $C$ in $\{1, 10, 100\}$, and $\epsilon$ in $\{0.1, 0.2, 0.3\}$. Subclass and target class were integer-encoded. The ML models could learn from cross-parameter monkey PK patterns, unlike the single-parameter allometric baseline.

---

### Training Details
Within each outer fold, the ML grid was scored by leave-one-out cross-validation on the 16 training antibodies, selecting hyperparameters by the count within 1.5-fold error. Allometry was optimized directly on the same outer training set. Tree depth, split and leaf limits, boosting shrinkage, and SVR $C$ and $\epsilon$ controlled model flexibility. The supplied text does not specify hardware, runtime, seed values, feature scaling, or how tied grid scores were resolved.

---

### Evaluation Metrics
Evaluation paired the count of predictions lying between the reported value divided by 1.5 and multiplied by 1.5 with RMSE, which penalizes larger absolute errors. The subgroup analysis used historical fixed exponents of 0.80, 0.75, 1.00, and 0.95 for $CL$, $Q$, $V_c$, and $V_p$; the primary ML comparison used exponents refitted per outer fold. Performance summaries report fold means and dispersion, with no reported paired significance test or confidence interval for ML versus allometry. An exploratory regression analysis of subgroup effects found no allometric slope interaction with $p < 0.05$; it was not a test of predictive superiority.

---

### Deployment Caveats
The approach requires comparable monkey PK estimates and does not support structure-only prediction. A prospective candidate's monkey data can be supplied at inference, but its unknown human PK must not enter model fitting or tuning. Monitor shifts in antibody format, target mix, study conditions, and PK estimation workflow; define how out-of-range inputs and unseen categories will be handled. Independent validation and uncertainty estimates tied to exposure predictions are needed before the models can inform first-in-human decisions.

---

## 📊 Key Findings
Fitted exponents varied across 16-antibody subsets, especially for $Q$, whose selected exponent ranged from approximately $0.60$ to $0.83$; $0.60$ was the lower grid boundary. On the full fitting dataset, the best subgrouping for each endpoint increased within-1.5-fold counts from 17 to 21 for $CL$, 13 to 16 for $Q$, 21 to 23 for $V_c$, and 18 to 20 for $V_p$, all out of 24. In outer cross-validation, the best ML counts versus fold-refitted allometry were 5.67 vs 5.15 for $CL$, 3.57 vs 3.24 for $Q$, 7.05 vs 6.57 for $V_c$, and 6.10 vs 5.00 for $V_p$, all out of 8 per fold. Support vector regression led on both metrics for $CL$ and $V_c$, with RMSE of $1.43$ vs $2.19$ $mL/day/kg$ for $CL$ and $10.83$ vs $12.18$ $mL/kg$ for $V_c$. For $Q$, allometry retained the lowest RMSE ($10.03$ vs $10.20$ $mL/day/kg$ for support vector regression). For $V_p$, the decision tree had the best threshold count but matched allometry's mean RMSE ($14.75$ $mL/kg$); random forest had the lowest mean RMSE ($14.45$ $mL/kg$).

---

### Strengths & Limitations

#### Strengths
- Outer test folds were held out from hyperparameter selection, and the allometric comparator was refitted on the corresponding training data.
- The study reports both a relative-error threshold and RMSE, revealing cases where more predictions pass the threshold without reducing large errors.
- Repeated splits show how sensitive fitted exponents and performance estimates are to which antibodies are included.

#### Limitations (Acknowledged by Authors)
- The 24-antibody dataset is small, the improvements are modest, and additional experimental data are needed for validation.
- IgG2, IgG4, and surface-marker groups contain only 5, 3, and 4 antibodies, respectively; the subgroup results are exploratory.
- Adjacent monkey-PK strata are separated by narrow, data-derived cutoffs, limiting the case for applying them as fixed rules to new antibodies.

#### Limitations identified by the digest reviewer
- The 300 outer folds reuse the same 24 antibodies. Fold variability describes sensitivity to resampling, not uncertainty from 300 independent tests.
- The reported subgroup-allometry gains were measured on the antibodies used to fit subgroup exponents; the analysis does not establish that stratification improves prediction for new antibodies.
- Random antibody-level splits can put antibodies with the same target in both training and test folds, so the study does not establish transfer to unseen targets or modalities.
- The allometric baseline uses only the corresponding monkey PK parameter, whereas ML uses all four monkey PK measures and two descriptors. Without a same-feature linear or regularized comparator, the results do not isolate the benefit of nonlinear modeling.
- Integer label encoding imposes an artificial order on nominal categories and affects distance calculations in RBF support vector regression. Feature scaling was not documented in the supplied text. The models also treat previously estimated human PK parameters as point labels without propagating their estimation uncertainty.

#### Generalizability (reviewer interpretation)
The results support internal comparison for antibodies resembling those in this historical cynomolgus–human dataset. Transfer to unseen target families, engineered formats, antibodies with nonlinear disposition, or PK inputs generated by different study and modeling practices remains untested.

---

### Key Equations

**Single-species allometric scaling**

<div class="source-equation" role="region" aria-label="Equation" tabindex="0" style="max-width:100%;overflow-x:auto" markdown="1">

{% raw %}
$$
P_{\mathrm{human}}=P_{\mathrm{monkey}}\left(\frac{BW_{\mathrm{human}}}{BW_{\mathrm{monkey}}}\right)^x
$$
{% endraw %}

</div>

Scales an absolute monkey PK parameter to the human value using fixed reference weights of 3 kg and 75 kg, respectively. The exponent is selected separately for each endpoint.

**Root-mean-square error**

<div class="source-equation" role="region" aria-label="Equation" tabindex="0" style="max-width:100%;overflow-x:auto" markdown="1">

{% raw %}
$$
\mathrm{RMSE}=\sqrt{\frac{1}{n}\sum_{i=1}^{n}(a_i-b_i)^2}
$$
{% endraw %}

</div>

Measures error in the endpoint's units, with larger errors receiving more weight. This is the standard RMSE implied by the metric name; the supplied extraction ambiguously places the square outside the summation.

---

### Figures and tables discussed in the digest

Original images and tables are available through the source links. They are hosted separately under a noncommercial license. These are AI-generated summaries based on the article text and captions. The source section below covers the main article. Supplementary files were outside this correction.

- **[Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13823914/table/Tab1/)**: Antibody-level subclass, target category, and paired monkey and human PK estimates for all 24 mAbs.
  - *Significance*: Documents the supervised learning inputs and labels, the small subgroup sizes, and the range of observed PK values.
- **[Figure 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13823914/figure/Fig1/)**: Violin plots of optimized allometric exponents across 100 sampled subsets of 16 antibodies.
  - *Significance*: Shows sensitivity to training-set composition; the distributions are not external validation or confidence intervals for biological scaling constants.
- **[Figure 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13823914/figure/Fig2/)**: Within-1.5-fold counts and RMSE for stratified versus conventional allometry.
  - *Significance*: Shows apparent fit improvements from stratification and where the two metrics disagree, without establishing held-out performance.
- **[Figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13823914/figure/Fig3/)**: Held-out fold performance for four ML regressors and allometry under 100 repeats of three-fold cross-validation.
  - *Significance*: Provides the main internal comparison and shows that model rankings depend on the endpoint and metric.

---

### Code & Reproducibility Assessment
The main text provides the source dataset in Table 1, model classes, hyperparameter grids, resampling design, and versions for Python (3.13.5), scikit-learn (1.7.1), and XGBoost (3.0.5). No code repository, seeds, split indices, feature-scaling procedure, or tie-breaking rule for the discrete optimization objective is documented in the supplied text. The broad analysis can be reconstructed, but exact replication of the fold results cannot be verified.

---

### Supplementary Materials
No supplementary files were supplied for direct review. The main text cites Tables S1–S2 for model comparisons, Tables S3–S5 for antibody-level changes under stratified allometry, Table S6 for exploratory regression interactions, and Figure S1 for antibody-level threshold-hit frequencies under allometry and support vector regression.

---

### Future directions (digest perspective)
Validate prespecified models on a larger independent or temporal cohort, with target-family holdouts to test transfer to unseen biology. Compare nonlinear ML with regularized regression using identical features, and test whether modeling residuals from allometry improves performance. Report paired uncertainty at the antibody level and evaluate whether parameter-level gains improve predicted exposure and first-in-human dose simulations.

---

### Digest commentary (reviewer interpretation)
The clearest result is that the selected allometric exponent depends on which antibodies are used to fit it. That is not the same as demonstrating different biological scaling exponents by subclass or target: the exploratory slope-interaction tests did not reach nominal significance. The endpoint-specific metric disagreements are also important. For example, a decision tree put more $V_p$ predictions inside the 1.5-fold window without lowering mean RMSE. Model choice should follow the consequences of error for the intended PK use, not the threshold count alone.

---

### Bottom Line
Keep allometry as a benchmark and consider RBF support vector regression as a secondary predictor for $CL$ and $V_c$ when comparable monkey PK data are available. The preferred model varies by endpoint and error metric. Do not use the reported gains to justify replacing allometry or selecting a first-in-human dose without independent validation and an assessment of exposure prediction error.

---

### Verification notes

The automated check covered 290 assertions. It marked 199 as supported by the supplied text and 12 as general knowledge. **56 remained unverifiable**, including 40 for which the quoted evidence could not be matched. The checker flagged 23 more as unsupported. It reported no direct contradictions or numerical mismatches.

These are the original automated results. The original check used the text available at the time. This correction adds no new scientific review. An unresolved assertion may reflect missing evidence, an inference or an error. Check it against the article before relying on it.

#### Statements to check against the source (8)

The checker could not establish these statements from the supplied paper. Its wording may differ from the digest. The list includes judgments about the study.

- A prospective candidate's unknown human PK must not enter model fitting or tuning&#46;
- The digest identifies shifts in antibody format as a deployment concern&#46;
- The digest identifies shifts in target mix as a deployment concern&#46;
- The digest identifies shifts in study conditions as a deployment concern&#46;
- The digest identifies shifts in PK estimation workflow as a deployment concern&#46;
- The digest states that independent validation is needed before the models inform first-in-human decisions&#46;
- The digest states that uncertainty estimates tied to exposure predictions are needed before the models inform first-in-human decisions&#46;
- Repeated splits showed sensitivity of performance estimates to which antibodies were included&#46;

#### Digest recommendations flagged by the checker (15)

These items describe advice from the digest. Treat it as editorial interpretation. The supporting premises remain unverified. The wording below comes from the checker.

- The digest recommends defining handling for out-of-range inputs&#46;
- The digest recommends defining handling for unseen categories&#46;
- The digest recommends validating prespecified models on a larger independent or temporal cohort&#46;
- The digest recommends target-family holdouts to test transfer to unseen biology&#46;
- The digest recommends comparing nonlinear machine learning with regularized regression using identical features&#46;
- The digest recommends testing whether modeling residuals from allometry improves performance&#46;
- The digest recommends reporting paired uncertainty at the antibody level&#46;
- The digest recommends evaluating whether parameter-level gains improve predicted exposure&#46;
- The digest recommends evaluating whether parameter-level gains improve first-in-human dose simulations&#46;
- The digest recommends choosing models according to the consequences of error for the intended PK use rather than threshold count alone&#46;
- The digest recommends retaining allometry as a benchmark&#46;
- The digest recommends considering RBF support vector regression as a secondary clearance predictor when comparable monkey PK data are available&#46;
- The digest recommends considering RBF support vector regression as a secondary central volume predictor when comparable monkey PK data are available&#46;
- The digest advises against using the reported gains to replace allometry without independent validation&#46;
- The digest advises against using the reported gains to select a first-in-human dose without independent validation and assessment of exposure prediction error&#46;

<h2 id="source-exhibits">Source guide</h2>

[Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13823914/) · [Publisher PDF](https://pmc-oa-opendata.s3.amazonaws.com/PMC13823914.1/PMC13823914.1.pdf) · [DOI](https://doi.org/10.1007/s10928-026-10081-4)

PubMed Central hosts these exhibits. Select a figure or table to see its caption and notes. If PMC asks you to verify your browser, download the image or use the page numbers below in the publisher PDF. Pages count from the start of the PDF.

### Figures

- [Figure 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13823914/figure/Fig1/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13823914.1/10928_2026_10081_Fig1_HTML.webp) · PDF p. 5
- [Figure 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13823914/figure/Fig2/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13823914.1/10928_2026_10081_Fig2_HTML.webp) · PDF p. 6
- [Figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13823914/figure/Fig3/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13823914.1/10928_2026_10081_Fig3_HTML.webp) · PDF p. 7

### Tables

- [Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13823914/table/Tab1/) · 24 body rows, 16 columns · PDF p. 3

The article carries a [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) license. This guide links to the originals.

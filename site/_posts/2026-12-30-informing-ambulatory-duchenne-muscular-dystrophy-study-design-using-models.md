---
layout: post
title: "Informing Ambulatory Duchenne Muscular Dystrophy Study Design Using Models Bridging Timed Function Tests and Fat Fraction Imaging Biomarkers."
date: 2026-12-30
authors: "Park Mina, Yoon Deok Yong, Willcocks Rebecca J., Triplett William T., Daniels Michael J., Belfiore‐Oshan Ramona, Walter Glenn A., Rooney William D., Vandenborne Krista, Kim Sarah"
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70378"
paper_type: popk
tags: [popk]
excerpt_text: "For DMD trial designers, clinical pharmacologists, and imaging teams, this study shows why the most informative endpoint depends on the cohort’s age and functional status. In natural-history simulations, decline in supine-to-stand velocity occurred earlier than decline in 10-m walk/run velocity, and vastus lateralis fat fraction changed earlier than soleus fat fraction. These findings support pairing function with imaging, but do not establish fat fraction as a surrogate for treatment benefit."
pdf_path: "/assets/digests/2026-12-30-informing-ambulatory-duchenne-muscular-dystrophy-study-design-using-models/PMx_Informing_Ambulatory_Duchenne_Muscular_D_20261230.pdf"
retroactively_classified: false
---

**Content Source:** PMC Full Text

**Corrected December 30, 2026.** The source guide links to all 4 figures and 2 tables, with page numbers in the original PDF. The verification notes explain the 3 original flags and report 43 additional assertions the checker could not verify.

[Go to the source guide](#source-exhibits) · [Read verification notes](#verification-notes)

### Quick Take
For DMD trial designers, clinical pharmacologists, and imaging teams, this study shows why the most informative endpoint depends on the cohort’s age and functional status. In natural-history simulations, decline in supine-to-stand velocity occurred earlier than decline in 10-m walk/run velocity, and vastus lateralis fat fraction changed earlier than soleus fat fraction. These findings support pairing function with imaging, but do not establish fat fraction as a surrogate for treatment benefit.

---

### Executive Summary
Park and colleagues fit six bivariate nonlinear mixed-effects models linking three timed function test velocities to magnetic resonance spectroscopy fat fraction in the soleus or vastus lateralis. Developed in 128 ImagingNMD participants and evaluated in 87 participants from three external trials, the models separated early developmental gains in motor performance from later functional decline and quantified how imaging and functional trajectories track together. Simulated progression midpoints clustered broadly between $10$ and $13$ years, with clinically relevant differences across tests and muscles. The main contribution is a framework for choosing endpoints and follow-up windows for a defined trial cohort, including when a functional test may become unperformable. The study did not compare randomized treatment effects across endpoints or establish which endpoint would provide the greatest power in a specific trial.

---

### Scientific Context & Motivation
In Duchenne muscular dystrophy (DMD), maturation can improve timed motor performance even as muscle pathology advances. Later, a timed test may become unperformable precisely when patients are deteriorating. Muscle fat fraction (FF) is nonvolitional and can still be measured after loss of test performance, but its natural-history relationship with function does not show that a treatment-induced FF change predicts clinical benefit. This study extends earlier modeling that linked imaging to six-minute walk distance by examining three timed function tests (TFTs) relevant to contemporary trials: 10-m walk/run (TMW), supine-to-stand (STS), and four-stair climb (CFS).

---

## ⚡ Methodological Snapshot
The authors used annual functional and imaging measurements from ImagingNMD to fit endpoint-specific trajectories on an age scale. They then fit six pairwise models, each linking one TFT velocity and one muscle FF measure through selected correlations between individual model parameters and, where supported, baseline covariates from the paired endpoint. Test results missing because a participant could no longer perform the task were handled as censored observations using the likelihood-based M4 method.

External visual predictive checks used data from tadalafil, ezutromid, and edasalonexent trials, which sampled functional outcomes more frequently than ImagingNMD. The authors simulated 500 replicates of the training cohort to compare the distributions of the age at half-maximal modeled deterioration, then used eight covariate scenarios per pairing to examine how steroid use, baseline age group, and baseline endpoint values shifted that age.

---

## 🏗️ Structural Model Breakdown
This is an empirical disease-progression model, not a PK compartment or exposure–response model. TFT velocity is the product of a saturating developmental growth term and a sigmoidal loss term. The first is governed by a velocity scale and an empirical growth rate; the second is governed by a maximum fractional loss fixed at $1$, a progression midpoint age, and a Hill coefficient. The velocity scale is not necessarily the attained peak velocity because disease loss can overlap with growth. FF is modeled as an extrapolated age-zero value plus a sigmoidal increase, with a muscle-specific maximal increment, midpoint age, and Hill coefficient. Selected structural random effects are correlated within each bivariate model; there is no single latent progression trajectory shared by all five endpoints. The progression midpoint is defined for the sigmoid component. For TFTs it is not necessarily the age of steepest decline in observed velocity, which also depends on the growth term.

---

### Detailed Methodological Analysis

#### Modeling Approach
The authors compared linear, quadratic, and sigmoidal functions and selected a Chapman–Richards growth term multiplied by a sigmoid inhibitory term for TFT velocity and a sigmoid Emax form for FF. They used proportional residual error for TFT velocities and combined additive and proportional error for FF. Random effects were log-normal or logit-normal, depending on parameter constraints. Models were developed in Monolix 2023R1; R 4.2.2 was used for data preparation and graphics, with lixoftConnectors and RsSimulx used for simulation.

#### Data Sources
The three-site ImagingNMD study (NCT01484678) supplied annual measurements from a final training cohort of 128 males with a mean baseline age of $8.52$ years. External validation included 17 participants from the tadalafil trial (NCT01865084), 39 from the ezutromid trial (NCT02858362), and 31 from the edasalonexent trial (NCT02439216); mean baseline age was $7.32$ years. The validation pool mixed placebo and investigational-treatment observations and had endpoint-specific gaps: no four-stair climb data were available from the ezutromid trial. Steroid use was reported in $85.9\%$ of the training cohort and $64.4\%$ of the validation cohort (Table 1).

#### Estimation Methods
The authors initially used maximum a posteriori estimation in univariate development to stabilize between-subject and residual variability estimates. Univariate models were then re-estimated by maximum likelihood with stochastic approximation expectation maximization (SAEM), which was also used for the final multivariate models. Relative standard errors were derived from a Fisher information matrix calculated by stochastic approximation. Despite the Bayesian elements of model development, the final estimates are maximum-likelihood estimates, not summaries from a fully Bayesian posterior.

#### Model Evaluation
Candidate models were compared using Akaike and Bayesian information criteria and objective function values. Goodness-of-fit plots, individual fits, and visual predictive checks assessed internal performance; external checks included covariate-stratified plots. The reported checks support agreement with observed trajectories at the population level. They do not quantify accuracy for an individual prognosis or validate estimates of treatment effects.

#### Covariate Analysis
A full-model approach prioritized predictive improvement and clinical plausibility. Steroid use was evaluated as a binary covariate with an exponential effect. Baseline function and FF were considered as continuous covariates, including as predictors of the paired outcome, using power functions normalized to age-group medians. Baseline measurement effects were modeled separately around a prespecified $7$-year age cutoff. Simulations combined two age groups, two steroid groups, and the 25th versus 75th percentile of the paired baseline endpoint while varying the baseline value of the outcome being simulated.

---

### Statistical Rigor Assessment
Likelihood-based censoring for loss of test performance is preferable to treating those visits as ordinary missing data. External checks across studies with different schedules and baseline characteristics strengthen the case for using these models to simulate cohort trajectories. However, censoring does not by itself address informative dropout or selection into the analysis cohort. The 128-person training set supported comparatively precise population midpoint estimates, but only 18 participants were off steroids, several covariate and correlation estimates were imprecise, and growth-rate relative standard errors reached about $70\%$ (Table 2). The six pairwise fits are not independent replications because they reuse participants and endpoints. No formal endpoint-power comparison or sensitivity analysis to alternative baseline-age cutoffs or informative dropout mechanisms is described in the supplied text.

---

## 📊 Key Findings
Simulated progression midpoint modes were $10.6$ years for STS, $11.4$ for CFS, and $12.8$ for TMW; imaging modes were $10.9$ years for vastus lateralis and $12.4$ for soleus (Figure 3). These cohort-level modes differ from the reference population parameters in Table 2: $8.68$–$9.70$ years for STS, $9.37$–$9.80$ for CFS, $12.97$–$13.00$ for TMW, and $10.18$–$11.39$ across FF pairings. STS showed the clearest shared timing with imaging: the correlations between the individual STS and FF midpoint random effects were $0.79$ for soleus and $0.82$ for vastus lateralis. In subgroup simulations, steroid use was associated with roughly $2$-year delays in STS, CFS, and soleus FF midpoints, with no retained TMW midpoint effect and little change in vastus lateralis except in the CFS pairing. Baseline STS velocity consistently differentiated subsequent modeled STS trajectories. Among participants older than $7$ at baseline, higher vastus lateralis FF was associated with an earlier modeled midpoint, with about $2.5$ years of variation across the explored FF range (Figure 4).

---

## 💡 Clinical & Regulatory Implications
Use ages $10$–$13$ as a starting window for endpoint and follow-up simulations, not as a universal enrollment criterion. STS may register natural-history decline earlier, but a trial enrolling participants close to loss of the task should prespecify how inability will be incorporated into the estimand. TMW samples a later part of the modeled functional trajectory; muscle FF can remain informative when a task becomes unperformable. For a proposed trial, compare endpoints under its actual age and disease-stage mix, visit schedule, measurement noise, functional floor, and plausible treatment effects. Balance or adjust for baseline function and corticosteroid use when appropriate, but do not use the modeled steroid associations to recommend a dose or regimen. FF is supported here as a complementary biomarker, not as a validated surrogate or a standalone basis for regulatory efficacy claims.

---

### Strengths & Limitations

#### Strengths
- Uses longitudinal data from a multicenter natural-history study with harmonized imaging and functional assessment procedures, followed by external evaluation in three trials.
- Separates early developmental gains from disease-related functional decline while jointly modeling an imaging outcome that does not require task performance.
- Uses likelihood-based censoring for test inability and reports parameter precision, predictive checks, and clinically interpretable subgroup simulations.

#### Limitations (Acknowledged by Authors)
- Clinical interpretation is best restricted to approximately ages $5$–$15$; the fitted curves should not be extrapolated to infer early-life FF or late-stage trajectories.
- Binary steroid status can obscure differences in agent, regimen, and duration. The absence of a retained TMW steroid effect does not show that steroids have no effect on TMW.
- The baseline-age split at $7$ years may hide gradual age effects. Correlations summarize average associations and do not establish that function and imaging remain linked to the same degree at every disease stage.

#### Limitations identified by the digest reviewer
- Requiring an eligible ambulatory baseline with the requisite endpoint data may select for participants with better assessment feasibility. The impact of other missingness and informative dropout was not established.
- External validation pooled placebo and active-treatment observations. The absence of demonstrated efficacy does not make the pooled data equivalent to an untreated natural-history cohort.
- Strong midpoint correlations do not demonstrate causal mediation or surrogacy. Pairwise fits also do not establish whether each imaging measure adds predictive information after accounting for all other endpoints.
- A progression midpoint is not an optimal endpoint criterion by itself: detectability also depends on variability, follow-up length, test feasibility, and the mechanism and size of the treatment effect.

#### Generalizability (reviewer interpretation)

*The caution below is an extrapolation from the [study design in section 2.1](https://ascpt.onlinelibrary.wiley.com/doi/full/10.1002/psp4.70378).*

Most applicable to ambulatory-at-baseline males with DMD, approximately $5$–$15$ years old, studied under comparable functional and MRS protocols. Retain caution for nonambulatory-at-baseline populations, younger or older patients, different corticosteroid regimens, and cohorts receiving therapies that materially alter natural history.

---

### Key Equations

**Timed function test velocity: developmental growth and sigmoidal decline (Equation 1)**

<div class="source-equation" role="region" aria-label="Equation" tabindex="0" style="max-width:100%;overflow-x:auto" markdown="1">

{% raw %}
$$\begin{aligned}
\text{Velocity of }\mathrm{TFT}_i \\
&= G_{\max,\mathrm{TFT},i} \cdot \left(1-e^{-g_i \cdot \mathrm{Age}_i}\right) \\
& \cdot \left(1-\mathrm{DP}_{\max,\mathrm{TFT},i} \cdot \frac{\mathrm{Age}_i^{\gamma_{\mathrm{TFT},i}}}{\mathrm{DPT}_{50,\mathrm{TFT},i}^{\gamma_{\mathrm{TFT},i}}+\mathrm{Age}_i^{\gamma_{\mathrm{TFT},i}}}\right)
\end{aligned}$$
{% endraw %}

</div>

The growth term captures early gains in velocity and the inhibitory sigmoid captures later loss. The DPT parameter is the age at half-maximal loss in the sigmoid component; the maximal fractional loss was fixed at 1 in the final models.

**Muscle fat fraction: sigmoidal increase with age (Equation 2)**

<div class="source-equation" role="region" aria-label="Equation" tabindex="0" style="max-width:100%;overflow-x:auto" markdown="1">

{% raw %}
$$
\mathrm{FF}_i = S_{0,\mathrm{FF},i} + \mathrm{DP}_{\max,\mathrm{FF},i} \cdot \frac{\mathrm{Age}_i^{\gamma_{\mathrm{FF},i}}}{\mathrm{DPT}_{50,\mathrm{FF},i}^{\gamma_{\mathrm{FF},i}}+\mathrm{Age}_i^{\gamma_{\mathrm{FF},i}}}
$$
{% endraw %}

</div>

An extrapolated age-zero FF is augmented by a nondecreasing, saturable age effect. The midpoint is the age at half the modeled increase above that offset, not necessarily the age at which absolute FF reaches 50%.

---

### Figures and tables discussed in the digest

Original images and tables are available through the source links. They are hosted separately under a noncommercial license. These are AI-generated summaries based on the article text and captions. The source section below covers the main article. Supplementary files were outside this correction.

- **[Figure 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/figure/psp470378-fig-0001/)**: Stepwise exclusion and baseline derivation for the training and validation datasets.
  - *Significance*: Shows how eligibility and data availability define the ambulatory-at-baseline population to which the models apply.
- **[Figure 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/figure/psp470378-fig-0002/)**: Representative goodness-of-fit and visual predictive checks for the STS velocity–vastus lateralis FF model.
  - *Significance*: Shows how well this pairing reproduces central trends and dispersion for both outcomes in the development data.
- **[Figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/figure/psp470378-fig-0003/)**: Simulated distributions of progression midpoint ages for the three TFT velocities and two muscle FF measures.
  - *Significance*: Supports the ordering of functional decline and muscle involvement while showing why the modes should not be treated as exact age cutoffs.
- **[Figure 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/figure/psp470378-fig-0004/)**: Subgroup curves for mean progression midpoint age across baseline velocity or FF, stratified by steroid status, baseline age, and paired endpoint level.
  - *Significance*: Shows where modeled covariate effects are consistent across pairings and where they depend on age or endpoint choice.
- **[Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/table/psp470378-tbl-0001/)**: Demographics, baseline measures, and observation counts for the raw, training, and validation datasets.
  - *Significance*: Documents age and steroid-use differences between cohorts and unequal endpoint coverage, notably for external CFS observations.
- **[Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/table/psp470378-tbl-0002/)**: Structural, covariate, random-effect, correlation, and residual-error estimates for all six models, with relative standard errors.
  - *Significance*: Distinguishes the relatively precise population midpoint estimates from less well-identified growth, covariate, and correlation estimates.
- **Table S1.1**: Supplemental descriptive information on baseline measures across age, as cited in the main text.
  - *Significance*: Helps assess baseline covariate support and the applicability of age-based subgroup comparisons.
- **Figure S1.2**: One of two supplemental age-stratified baseline visualizations cited in the main text.
  - *Significance*: Provides context for the amount of baseline information available at different ages.
- **Figure S1.3**: The second supplemental visualization of baseline measures across age cited in the main text.
  - *Significance*: Helps identify where subgroup simulations may have weaker empirical support.
- **Table S3.1**: One of two supplemental comparisons of candidate structural models by information criteria.
  - *Significance*: Supports review of the empirical evidence for the selected functional forms.
- **Table S3.2**: The second supplemental comparison of candidate structural models by information criteria.
  - *Significance*: Provides context for choices based on clinical interpretability as well as fit.
- **Figure S4.1–S4.5**: Additional internal model evaluation plots for the bivariate models.
  - *Significance*: Extend the internal evaluation beyond the representative pairing in Figure 2.
- **Figure S5.1–S5.2**: Visual predictive checks using the external validation dataset.
  - *Significance*: Show whether models reproduce observed trajectories in cohorts outside ImagingNMD.
- **Figure S6.1–S6.18**: External visual predictive checks stratified by covariate subgroups.
  - *Significance*: Assess whether agreement in the pooled validation cohort persists within clinically relevant strata.

---

### Code & Reproducibility Assessment
The article reports sample model code in Supporting Information S2 and names the modeling and simulation software versions. The supplied material does not include that code, analysis-ready participant data, complete project files, or simulation scripts. An independent re-fit and exact reproduction of the subgroup simulations therefore cannot be verified from the material provided.

---

### Supplementary Materials
No supplementary files were supplied for direct review, but the main text cites Supporting Information S1 for baseline summaries and the covariate formula, S2 for sample model code, S3 for structural model comparisons, S4 for internal diagnostics, S5 for external predictive checks, and S6 for stratified external checks.

---

### Future directions (digest perspective)
Use these models to compare trial operating characteristics under plausible treatment effects, including effects that alter FF without a proportional change in function. Prespecify strategies for loss of testability and assess sensitivity to dropout, corticosteroid regimen, and continuous age or disease-stage effects. Validate prediction in contemporary cohorts, quantify the incremental prognostic value of FF over baseline function, and use randomized evidence across interventions to test whether treatment-induced FF changes predict later functional benefit.

---

### Digest commentary (reviewer interpretation)
The key distinction is between when an endpoint changes quickly in natural history and when it best detects a treatment effect. The midpoint is a practical way to compare trajectories, but it is neither the exact age of fastest observed TFT decline nor a power calculation. Likewise, a strong STS–FF midpoint correlation may identify shared disease stage without establishing that imaging responds to a drug in the same way as function. The practical next step is to compare candidate endpoints under one trial’s target population, estimand, follow-up, and expected mechanism of benefit.

---

### Bottom Line
These six bivariate models provide a useful natural-history basis for selecting complementary functional and imaging measures in ambulatory DMD trials. They support examining a roughly $10$–$13$-year progression window, with earlier modeled change in STS and vastus lateralis FF than in TMW and soleus FF, respectively. Use the models to design cohort-specific simulations and plan for loss of functional testability—not to infer causal steroid benefit, guarantee higher power, or substitute FF for evidence of clinical benefit.

---

### Verification notes

The automated check covered 261 assertions. It marked 204 as supported by the supplied text and 11 as general knowledge. **43 remained unverifiable**, including 25 for which the quoted evidence could not be matched. The checker flagged 3 more as unsupported. It reported no direct contradictions or numerical mismatches.

**What the three flags meant**

- The digest title and December 30 date agree with the production record. The publication template supplied both.
- The full-text source label agrees with the recorded PubMed Central retrieval. The original delivery omitted the source exhibits.
- The caution about therapies that alter disease progression is the digest reviewer’s interpretation. The study design described in [Methods, section 2.1](https://ascpt.onlinelibrary.wiley.com/doi/full/10.1002/psp4.70378) is its basis. Readers should distinguish that extrapolation from a finding tested by the authors.

These are the original automated results. The original check used the text available at the time. This correction adds no new scientific review. An unresolved assertion may reflect missing evidence, an inference or an error. Check it against the article before relying on it.

<h2 id="source-exhibits">Source guide</h2>

[Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/) · [Publisher PDF](https://pmc-oa-opendata.s3.amazonaws.com/PMC13795111.1/PMC13795111.1.pdf) · [DOI](https://doi.org/10.1002/psp4.70378)

PubMed Central hosts these exhibits. Select a figure or table to see its caption and notes. If PMC asks you to verify your browser, download the image or use the page numbers below in the publisher PDF. Pages count from the start of the PDF.

### Figures

- [Figure 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/figure/psp470378-fig-0001/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13795111.1/PSP4-15-e70378-g003.webp) · PDF p. 3
- [Figure 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/figure/psp470378-fig-0002/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13795111.1/PSP4-15-e70378-g002.webp) · PDF p. 9
- [Figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/figure/psp470378-fig-0003/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13795111.1/PSP4-15-e70378-g004.webp) · PDF p. 10
- [Figure 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/figure/psp470378-fig-0004/) · [Download image](https://pmc-oa-opendata.s3.amazonaws.com/PMC13795111.1/PSP4-15-e70378-g001.webp) · PDF p. 10

### Tables

- [Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/table/psp470378-tbl-0001/) · 18 body rows, 4 columns · PDF p. 4
- [Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC13795111/table/psp470378-tbl-0002/) · 50 body rows, 7 columns · PDF pp. 7–8

The article carries a [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) license. This guide links to the originals.

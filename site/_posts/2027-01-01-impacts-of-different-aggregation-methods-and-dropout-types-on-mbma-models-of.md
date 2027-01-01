---
layout: post
title: "Impacts of Different Aggregation Methods and Dropout Types on MBMA Models of Continuous and Repeated-Time-to-Event Outcomes."
date: 2027-01-01
doi: "10.1002/psp4.70404"
paper_type: methodology
tags: [methodology, meta-analysis]
excerpt_text: "In two COPD simulation settings, dropout related to observed or latent outcomes biased conventional aggregate summaries, while patient-level models generally recovered the target quantities more accurately. Adjusting longitudinal summaries for an observed dropout predictor substantially reduced bias, but recovering exacerbation rates under informative dropout required a joint patient-level outcome–dropout model in the scenarios tested."
pdf_path: "/assets/digests/2027-01-01-impacts-of-different-aggregation-methods-and-dropout-types-on-mbma-models-of/PMx_Impacts_of_Different_Aggregation_Methods_20270101.pdf"
retroactively_classified: false
---

**Content Source:** Retrieved available publisher main text. Coverage may be partial.

## Paper 1: Impacts of Different Aggregation Methods and Dropout Types on MBMA Models of Con

### Bibliographic Information
- **Title**: Impacts of Different Aggregation Methods and Dropout Types on MBMA Models of Continuous and Repeated-Time-to-Event Outcomes
- **Authors**: Liang Yang et al.
- **Journal**: CPT: Pharmacometrics & Systems Pharmacology, 2027 (published January 1; volume and pages not provided)

### Quick Take
In two COPD simulation settings, dropout related to observed or latent outcomes biased conventional aggregate summaries, while patient-level models generally recovered the target quantities more accurately. Adjusting longitudinal summaries for an observed dropout predictor substantially reduced bias, but recovering exacerbation rates under informative dropout required a joint patient-level outcome–dropout model in the scenarios tested.

---

### Executive Summary
Yang et al. used stochastic simulation and estimation to separate the effects of dropout, aggregation, and likelihood specification on model-based meta-analysis (MBMA). For longitudinal forced expiratory volume in one second (FEV1), observed means and least-squares means from an unadjusted mixed model for repeated measures (MMRM) performed poorly when dropout depended on observed severity or latent FEV1. Including severity in the MMRM substantially reduced bias in the observed-severity scenario, whereas fixing the true interindividual variance components in the aggregate likelihood improved precision but did not rescue the progression slope under selective dropout. Patient-level FEV1 fits showed little bias with or without joint dropout modeling in this simulation. For recurrent exacerbations, crude events per observed person-time underestimated the no-dropout rate under both selective mechanisms. Standard individual patient data (IPD) models recovered the rate when dropout depended on observed information; under informative dropout, joint modeling improved both the derived rate and several model parameters. These results support choosing summaries by how they were constructed and what estimand they target, not simply by whether they carry an 'adjusted' label.

---

### Scientific Context & Motivation
MBMA often combines published arm-level summaries whose contributing patients, follow-up periods, and missing-data adjustments differ across visits and trials. Selective dropout can shift the population represented by an observed mean or person-time rate; this is distinct from the loss of precision or likelihood misspecification that occurs when individual observations are aggregated. The study examines both sources of error for a longitudinal continuous endpoint and a recurrent-event endpoint under known simulation truth.

---

## ⚡ Methodological Snapshot
The authors simulated IPD under no dropout, completely random dropout (CRD), random dropout driven by observed information (RD), and informative dropout linked to latent outcome information (ID). For FEV1, they refit the patient records using standard and joint outcome–dropout models, and refit visit-level observed means or MMRM least-squares means using an aggregate model. Under RD, they also evaluated summaries from MMRM including the observed severity covariate. A separate aggregate fit used the true interindividual variance components to test what a better-specified arm-level likelihood could recover.

For recurrent exacerbations, the authors compared crude pooled events per observed treatment time with rates derived from standard or joint patient-level recurrent-event models. The benchmark was the mean simulated rate under no dropout. This makes it possible to assess the derived rate separately from the parameters used to compute it.

---

## 📐 Statistical Framework
CRD, RD, and ID correspond to the simulated analogues of MCAR, MAR, and MNAR. Under MAR, ignoring the dropout likelihood for outcome inference requires a correctly specified observed-data likelihood, adequate conditioning on available predictors of missingness, and distinct outcome and dropout parameters. In the study's CRD and RD scenarios the two model components did not share parameters. Under ID, a latent outcome link makes the dropout process nonignorable; identification then depends on assumptions that the observed data alone generally cannot verify. Separately, the main FEV1 aggregate likelihood scaled residual standard deviations by the square root of arm size but omitted between-patient contributions to arm-level variance and longitudinal covariance. The fixed-variance benchmark incorporated known interindividual variability and a lognormal baseline correction; neither adjustment can remove selection from the means themselves.

---

### Estimator Behavior
Reported performance is finite-sample simulation evidence, not a proof of unbiasedness, efficiency, or convergence. With no dropout or CRD, conventional aggregate FEV1 fits had roughly threefold higher coefficients of variation for the progression slope and more than tenfold higher coefficients of variation for some treatment-effect parameters than IPD fits. Fixing the true interindividual variance components reduced empirical dispersion and improved centering, but did not repair severe slope bias under selective dropout. Under informative dropout, joint recurrent-event modeling improved several parameters and the derived rate. The authors suggest opposing errors in hazard scale and time shape can offset in the derived rate, so accurate rate recovery is not evidence of parameter identifiability. The reported lower-bound slope estimates are a consequential fitting diagnostic; formal convergence and coverage were not demonstrated.

---

### Validation Design
The main stochastic simulation and estimation study used 20 replicates per dropout condition. FEV1 inputs reflected two 24-week COPD trials with 2,241 participants across seven arms and about 25% dropout by study end in the dropout scenarios. The recurrent-event design used four arms of 1,000 participants each, 52 weeks of follow-up, and about 33% dropout by study end. Parameters were compared with generating values; derived event rates were compared with the mean rate from no-dropout simulations. The authors used t-based intervals around mean relative errors and flagged intervals lying wholly outside a prespecified ±10% band. A supplementary 100-replicate analysis addressed imprecise Monte Carlo results for the aggregate FEV1 fits; a Laplace comparison checked sensitivity to the recurrent-event estimation method.

---

### Applicability Boundaries
Covariate-adjusted MMRM summaries are most useful when relevant dropout predictors are observed, included appropriately in the primary-trial model, and the adjusted means target a population compatible with the MBMA estimand. MMRM alone does not correct dependence on an unobserved outcome. Joint models require patient-level outcomes or event histories, dropout timing, and a defensible link between outcome and dropout; aggregate summaries alone generally do not identify this link. The limited incremental benefit of joint modeling for FEV1 arose in a design with substantial early information and does not establish that standard IPD fits are robust to early or stronger informative dropout. High or unequal dropout warrants investigation and sensitivity analysis, not automatic classification as MNAR.

---

### Comparison to Alternatives
Observed means and crude event rates are transparent but summarize the observed sample or person-time and can be misleading for a full-follow-up population target. MMRM-adjusted summaries can improve inference under MAR when the necessary predictors are included; variance correction addresses a different problem. Standard IPD likelihoods preserve covariates, event timing, and repeated measurements and can suffice under ignorable dropout. Joint IPD models can address informative dropout at greater computational cost and with stronger assumptions. Inverse-probability weighting and multiple imputation are reasonable alternatives under appropriate assumptions; pattern-mixture models can probe MNAR sensitivity. These were not directly benchmarked. Negative-binomial counts can handle overdispersion, but that alone does not correct informative censoring or recover event-timing information.

---

### Implementation Guidance
The authors used NONMEM 7.5.1 with PsN 5.3.1 and R 4.3.3. They used FOCEI for standard FEV1 fits, FOCEI with Laplace for joint FEV1–dropout fits, and SAEM for the primary recurrent-event fits. The supplementary Laplace analysis reportedly produced similar rates but somewhat greater parameter bias, especially for the joint model under informative dropout. In practice, record the primary-trial summary method, adjustment covariates, target population, per-visit denominators, and dropout timing and reasons where available. Check boundary estimates, sensitivity to starting values, and whether the aggregate likelihood accounts for longitudinal covariance. For model-derived recurrent-event summaries, use hazard integration when appropriate or simulate under the specified no-dropout scenario when integration is impractical. The study reports computational constraints but not runtimes or a scaling benchmark.

---

## 📊 Key Findings
For FEV1 IPD fits, reported absolute mean relative errors were about 5.1% or less for fixed effects and about 1.1% or less for random-effect parameters, with no material advantage from adding a dropout model in the tested scenarios. Under random dropout, mean relative errors for the progression slope were −91.2% with observed means and −97.9% with unadjusted MMRM means, versus −10.4% with severity-adjusted MMRM means. Fixing the true variance components without adjusting the summaries left slope errors of −69.7% and −66.4%, respectively. Under informative dropout, aggregate slope estimates hit the lower bound, corresponding to −99% relative error. For exacerbations, crude rates underestimated the no-dropout benchmark under random and informative dropout. The standard IPD model recovered the rate under random dropout despite some parameter bias; under informative dropout the joint model improved rate recovery and shifted mean relative error for the event-time shape parameter from +30.1% to −8.64%. Under completely random dropout, the study did not detect meaningful dropout-induced bias by its criterion, although some aggregate estimates were imprecise.

---

### Strengths & Limitations

#### Strengths
- Known simulation truth and a no-dropout reference distinguish parameter recovery from recovery of a derived population-level rate.
- Comparisons of raw means, MMRM means, and covariate-adjusted MMRM means show when an upstream primary-trial analysis can improve downstream MBMA.
- The fixed-variance benchmark separates uncertainty omitted by the simple aggregate likelihood from selection bias already present in the aggregate means.
- Reporting parameter errors alongside derived event rates shows that an accurate rate does not necessarily imply accurate or well-identified hazard parameters.

#### Limitations (Acknowledged by Authors)
- Computational constraints limited the main study to 20 replicates per dropout scenario. The authors considered this insufficient for aggregate FEV1 fits and report that a supplementary 100-replicate analysis confirmed the qualitative findings.
- Model structure, parameterization, and estimation algorithm were not systematically varied; interactions among these factors and dropout could not be fully disentangled.
- The fixed-variance aggregate benchmark uses true interindividual variance components that are rarely available from publications.
- Other summary methods encountered in practice, including carry-forward imputation and imputation followed by ANCOVA, were not benchmarked.

#### Limitations (Expert Review)
- Simulation and estimation models were closely aligned, so IPD and joint-model performance may be more favorable than under misspecified outcome trajectories, event intensity, or dropout associations.
- A confidence interval for mean relative error lying wholly outside ±10% flags large bias; an interval that does not meet that criterion does not demonstrate negligible bias or equivalence.
- Boundary estimates reveal practical estimation problems, but optimizer failure rates, interval coverage, and computational scaling were not established in the supplied text.
- The benefit of combining IPD and aggregate data was suggested rather than tested; IPD from some trials may not resolve selection bias in aggregate-only trials without additional assumptions.

#### Generalizability (Reviewer assessment)
The distinction between selection bias and loss of information through aggregation is broadly relevant. The numerical errors and apparent adequacy of standard FEV1 IPD models are specific to the simulated COPD designs, dropout associations, and available early follow-up. Recovery of the no-dropout recurrent-event rate should not be assumed under different event dynamics or more severe, earlier, or misspecified dropout.

---

### Key Equations

**Crude recurrent-event rate (Equation 10, reconstructed from the prose)**

{% raw %}
$$
\widehat r_{\mathrm{obs}}=\frac{\sum_{i=1}^{n}N_i}{\sum_{i=1}^{n}T_i}
$$
{% endraw %}

Here $N_{i}$ is the observed exacerbation count and $T_{i}$ is observed treatment time for patient i. The formula follows the Methods definition; the display was not captured in the extraction.

**Relative parameter error (reconstructed from the reported metric)**

{% raw %}
$$
\mathrm{RE}_b(\%)=100\frac{\widehat\theta_b-\theta_0}{\theta_0},  \theta_0\ne 0
$$
{% endraw %}

For replicate b, this expresses the estimate relative to the generating parameter. The reported intervals summarize uncertainty in mean relative error across replicates, not coverage of patient-level model confidence intervals.

---

### Figures & Tables

- **Figure 1**: Workflow from joint simulation of outcomes and dropout through data aggregation and model refitting.
  - *Significance*: Shows which comparisons change the data representation and which change the fitted likelihood or dropout model.
- **Figure 2 and Table 1**: FEV1 parameter errors across four dropout conditions, with Table 1 reporting mean relative differences and simulation-based confidence intervals.
  - *Significance*: Documents the precision loss on aggregation, the sensitivity of the progression slope, and the contrasting effects of covariate adjustment and fixed variance components.
- **Figure 3**: Observed and MMRM-derived FEV1 trajectories compared with the no-dropout reference under random and informative dropout.
  - *Significance*: Shows the selection bias in the longitudinal summaries before they are entered into the aggregate MBMA.
- **Table 2**: Relative errors of recurrent-event parameters with and without joint dropout modeling.
  - *Significance*: Shows that informative dropout can distort the event-time shape and that the joint model reduces that distortion in the tested scenario.
- **Figure 4**: Crude and IPD model-derived exacerbation rates and relative errors against the no-dropout reference.
  - *Significance*: Separates recovery of the practical rate estimand from recovery of individual hazard parameters.

---

### Code & Reproducibility Assessment
The data-availability statement directs readers to Supplementary Material S1 for code and a simulation dataset framework. Software versions and main algorithms are reported, but the supplied supplement preview does not expose the scripts, seeds, or run settings needed to verify end-to-end reproduction.

---

### Supplementary Materials
The manuscript identifies supplementary model code and dataset templates, MMRM processing, dropout profiles, variability summaries, a Laplace estimation comparison, an example of reporting raw and adjusted means, and a 100-replicate aggregate FEV1 sensitivity analysis with additional variance specifications. Only the Word document filename and size were supplied, so these contents could not be checked directly. The extraction captured only the labels for Equations 10 and 11; the exact model-derived rate in Equation 11 cannot be reproduced from those labels.

---

### Future Directions (Reviewer suggestions)
Use larger simulation experiments to quantify Monte Carlo error, coverage, convergence, and runtime. Vary dropout timing and intensity, covariate availability, recurrent-event dependence, and outcome and dropout model misspecification. Benchmark joint models against weighting and pattern-mixture sensitivity analyses, and test hybrid IPD–aggregate MBMA when IPD are available only for a nonrepresentative subset of trials.

---

### Expert Commentary
Audit the estimand before deciding whether an aggregate estimate is biased. A crude exacerbation rate describes events per observed person-time; the benchmark in this study describes a population rate under no dropout. The two need not agree, particularly when event intensity changes over time and high-risk patients leave early. Likewise, adding realistic variance and covariance to a likelihood can improve precision and weighting, but it cannot reconstruct outcome trajectories lost through selective dropout. The small FEV1 bias in standard IPD fits under the simulated informative dropout is a scenario-specific result, not evidence that informative dropout can generally be ignored.

---

### Bottom Line
Prefer IPD when selective dropout is plausible. If only aggregate data are available, prioritize estimates that target the intended population and follow-up and account for relevant observed dropout predictors. For recurrent-event analyses, do not treat crude events per observed person-time as interchangeable with a model-based rate over planned follow-up; under plausible informative dropout, assess how the conclusions change across explicit dropout assumptions.

---

---

## 📊 Figures

![The workflow of SSE analysis of dropout impacts in MBMA models.]({{ site.baseurl }}/assets/digests/2027-01-01-impacts-of-different-aggregation-methods-and-dropout-types-on-mbma-models-of/figures/fig_01.jpg)

![Parameter errors (SSE 20 times) of FEV1 models under the condition of (A) No dropout, (B) completely random dropout (CRD), (C) random dropout (RD) with disease severity a]({{ site.baseurl }}/assets/digests/2027-01-01-impacts-of-different-aggregation-methods-and-dropout-types-on-mbma-models-of/figures/fig_02.jpg)

![Different types of AD (FEV1 change from baseline) generated by IPD (20 times simulation) under the conditions of (A) RD with disease severity as the covariate for dropout]({{ site.baseurl }}/assets/digests/2027-01-01-impacts-of-different-aggregation-methods-and-dropout-types-on-mbma-models-of/figures/fig_03.jpg)

![(A) Exacerbation rates and (B) relative error of exacerbation rate calculated by averaging simulated IPD (AD), by derivation of IPDstdmodels and by IPDdropoutmodels. The ex]({{ site.baseurl }}/assets/digests/2027-01-01-impacts-of-different-aggregation-methods-and-dropout-types-on-mbma-models-of/figures/fig_04.jpg)

### Fact-check findings

The checker could not verify 51 additional claims against the available source.

- **Unsupported** — Checker-extracted assertion: The paper is classified as a methodology paper&#46;
- **Unsupported** — Checker-extracted assertion: Covariate-adjusted mixed-model summaries are most useful when adjusted means target a population compatible with the meta-analysis estimand&#46;
- **Unsupported** — Checker-extracted assertion: Joint patient-level models entail greater computational cost than standard patient-level models&#46;
- **Unsupported** — Checker-extracted assertion: Joint patient-level models require stronger assumptions than standard patient-level models&#46;
- **Unsupported** — Checker-extracted assertion: The reviewer notes that patient-level and joint-model performance may be more favorable in the study than under misspecified outcome trajectories&#46;
- **Unsupported** — Checker-extracted assertion: The reviewer notes that patient-level and joint-model performance may be more favorable in the study than under misspecified event intensity&#46;
- **Unsupported** — Checker-extracted assertion: The reviewer notes that patient-level and joint-model performance may be more favorable in the study than under misspecified dropout associations&#46;
- **Unsupported** — Checker-extracted assertion: Patient-level data from some trials may not resolve selection bias in aggregate-only trials without additional assumptions&#46;
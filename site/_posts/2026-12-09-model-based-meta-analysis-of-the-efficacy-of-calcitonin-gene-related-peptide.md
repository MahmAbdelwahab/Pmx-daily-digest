---
layout: post
title: "Model-Based Meta-Analysis of the Efficacy of Calcitonin Gene-Related Peptide-Targeting Monoclonal Antibodies for Migraine."
date: 2026-12-09
authors: "Takahiro Nakamura, Takeshi Hirota, Soichiro Tajima, Ichiro Ieiri, Mayako Uchida"
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70379"
paper_type: popk
tags: [popk, meta-analysis]
excerpt_text: "This longitudinal model-based meta-analysis (MBMA) pools 28 placebo-controlled RCTs (73 arms, 17,782 patients) of erenumab, fremanezumab, galcanezumab and eptinezumab. After removing the placebo response, it finds that all four lower monthly migraine days (MMD) by a similar amount at standard doses, roughly 1.6–2.1 days, with a small extra benefit for high-dose erenumab and eptinezumab. Read it if you need an indirect-comparison benchmark for the anti-CGRP class, or want a worked example of MBMA that treats the placebo response as study-by-time nuisance parameters. The modeling choices, though, limit how much the paper adds over existing network meta-analyses (NMAs)."
pdf_path: "/assets/digests/2026-12-09-model-based-meta-analysis-of-the-efficacy-of-calcitonin-gene-related-peptide/PMx_ModelBased_MetaAnalysis_of_the_Efficacy__20261209.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
This longitudinal model-based meta-analysis (MBMA) pools 28 placebo-controlled RCTs (73 arms, 17,782 patients) of erenumab, fremanezumab, galcanezumab and eptinezumab. After removing the placebo response, it finds that all four lower monthly migraine days (MMD) by a similar amount at standard doses, roughly 1.6–2.1 days, with a small extra benefit for high-dose erenumab and eptinezumab. Read it if you need an indirect-comparison benchmark for the anti-CGRP class, or want a worked example of MBMA that treats the placebo response as study-by-time nuisance parameters. The modeling choices, though, limit how much the paper adds over existing network meta-analyses (NMAs).

---

### Executive Summary
No large head-to-head trials compare the four anti-CGRP monoclonal antibodies (mAbs) used for migraine prevention. Nakamura and colleagues ran a systematic review following PRISMA and digitized longitudinal MMD data from 28 RCTs covering the first 6 months of double-blind treatment. They fitted an aggregate-data MBMA in NONMEM (FOCE-I). Each study's placebo response was estimated separately at each time point as a nuisance parameter. Each drug had its own treatment effect at the standard dose, scaled by baseline MMD through a power function (exponent 0.51). Two extra categorical terms captured the added benefit of the high-dose regimens of erenumab (140 mg; −0.30 days) and eptinezumab (300 mg; −0.39 days). Placebo-adjusted effects at standard doses were −1.63 days (erenumab), −1.97 (fremanezumab), −2.05 (galcanezumab) and −1.60 (eptinezumab). The bootstrap 95% CIs overlapped widely, and in the exploratory pairwise contrasts only the high-dose regimens had CIs that excluded zero. Goodness-of-fit plots, precision-weighted prediction-corrected VPCs (pc-VPCs) and a 1,000-replicate bootstrap support adequate fit. The conclusion matches earlier NMAs: efficacy within the class is broadly similar, so the choice of agent can rest on dosing interval, route, safety and preference. The paper's methodological contribution is limited, however. The drug effect is effectively constant over time and the placebo response is not modeled mechanistically, so the longitudinal advantage the authors claim for MBMA is only partly realized. The analysis is better read as a multi-time-point, covariate-adjusted NMA than as a full time-course MBMA.

---

### Scientific Context & Motivation
Four anti-CGRP mAbs are approved in the US, Europe and Asia. Erenumab targets the CGRP receptor; fremanezumab, galcanezumab and eptinezumab bind the ligand. They differ in route (subcutaneous vs IV for eptinezumab) and dosing interval (monthly vs quarterly). No adequately powered head-to-head trials compare them on efficacy; the only exceptions are trials against older oral preventives, such as HER-MES with erenumab vs topiramate. Existing NMAs mostly found comparable efficacy, but their rankings disagreed (galcanezumab in some, fremanezumab 225 mg monthly in others). These NMAs usually rely on a single time point, such as the change at weeks 9–12, and so ignore onset and durability. MBMA can in principle use every repeated assessment, adjust for trial-level covariates such as baseline migraine frequency (a known driver of absolute MMD reduction), and handle different dosing regimens. This paper sets out to fill that gap for the anti-CGRP class over the 6-month double-blind window. It deliberately leaves out gepants and older oral preventives to keep the class homogeneous.

---

## ⚡ Methodological Snapshot
The authors searched PubMed, the Cochrane Library and ClinicalTrials.gov up to March 2026 for RCTs of the four mAbs in adults. Mean change in MMD was digitized from published figures with GetData Graph Digitizer by two independent reviewers and checked against any reported numbers. They excluded pediatric studies (to avoid differences in placebo response), post hoc analyses, dose-finding studies below the therapeutic range, and studies that did not connect to the final treatment network. The final dataset had 28 placebo-controlled studies, 73 arms and 17,782 patients. Assessments were every 4 weeks up to month 6.

The model was fitted in NONMEM 7.4.3 with FOCE-INTER; PsN was used for the bootstrap and VPCs and Pirana for workflow. An early version that modeled the placebo time course explicitly was replaced by a nuisance-parameter approach, in which the placebo response is a fixed effect for each study and time point. The model therefore has no between-study random effects for placebo. Each drug has a fixed treatment effect at its standard dose, a categorical increment for the high-dose regimen (kept only for erenumab and eptinezumab), and a power covariate on baseline MMD. The residual error has two components, one of them meant to capture correlation between time points within an arm.

Covariates were screened by forward inclusion (ΔOFV > 3.84) and backward elimination (ΔOFV > 6.63). Covariates missing in more than 30% of arms (aura, acute medication use, prior preventive failure) were dropped; other missing values were imputed with the median. The model was evaluated with GOF and CWRES plots, pc-VPCs in which observations were weighted by 1/SE², and a 1,000-replicate bootstrap. Pairwise drug contrasts with Wald-type 95% CIs were taken from the variance–covariance matrix.

---

## 🏗️ Structural Model Breakdown
Response variable: change from baseline in MMD for each arm at each 4-week assessment, up to 6 months.

1. Placebo component. A separate fixed-effect value PBO(study j, time t) for each study and time point, the nuisance-parameter approach. This takes up all study-specific and time-varying placebo behavior, including onset, so there is no parametric placebo function (e.g., exponential or Emax-in-time). Because every study had a placebo arm, the drug effects are identified as within-trial contrasts, much like an NMA that uses study fixed effects. The placebo estimates themselves are not reported.

2. Drug component. A drug-specific effect $E_{drug}$ at the standard dose (erenumab 70 mg qm, fremanezumab 225 mg qm or 675 mg q3m, galcanezumab 120 mg qm, eptinezumab 100 mg q3m), added to the placebo response. No separate onset rate is estimated. The authors argue that most of the effect was already present at the first assessment (week 4), so an onset parameter added little. The drug effect is therefore essentially constant over time.

3. Regimen covariates. Additive increments δ_ERE = −0.303 days (erenumab 140 mg) and δ_EPT = −0.391 days (eptinezumab 300 mg). No significant regimen effect was retained for fremanezumab (monthly vs quarterly) or galcanezumab (120 vs 240 mg).

4. Baseline covariate. The drug effect scales as (BL_MMD / median BL_MMD)^θ_base, with θ_base = 0.512. Higher-frequency (largely chronic migraine) populations therefore get larger absolute reductions. For example, a trial with baseline MMD 16 against a median of about 9.5 gets roughly a 1.3-fold larger effect.

5. Residual error. Two terms: σ = 0.788 and σ_corr = 0.581, the latter described as handling correlation between time points within longitudinal arms. The paper does not say whether the residuals were weighted by arm size or SE, which is the usual MBMA practice of scaling variance by 1/N. The pc-VPC did use 1/SE² weights.

---

### Detailed Methodological Analysis

#### Modeling Approach
Aggregate-data, longitudinal model-based meta-analysis in a nonlinear mixed-effects framework (NONMEM 7.4.3, PsN, Pirana). The model adds a placebo response, estimated nonparametrically for each study and time point, to a drug-specific constant treatment effect. The treatment effect is scaled by a power function of baseline MMD and has categorical increments for high-dose regimens. There are no between-study random effects; heterogeneity is absorbed by the study-specific placebo terms and the residual error, which includes a component for correlation between time points.

#### Data Sources
Systematic review following PRISMA (PubMed, Cochrane Library, ClinicalTrials.gov, up to March 2026). 2,461 records were screened, leaving 28 placebo-controlled RCTs, 73 arms and 17,782 participants (placebo 7,408; erenumab 3,030 in 10 trials; fremanezumab 2,328 in 5; galcanezumab 2,226 in 7; eptinezumab 2,790 in 6). MMD change was digitized from figures; assessments were every 4 weeks for 6 months (one study reported only months 1 and 3). Median baseline MMD was 8.45–16.1 depending on drug (highest for eptinezumab, which reflects its chronic-migraine trials). Populations were about 85% female, median age about 42. Pediatric studies, studies of other headache types and sub-therapeutic dose-finding studies were excluded. The arm-level dataset is provided as Supplementary Dataset S1.

#### Estimation Methods
First-order conditional estimation with interaction (FOCE-INTER) in NONMEM 7.4.3. Parameter uncertainty came from RSEs (about 9–45%) and a nonparametric bootstrap with 1,000 replicates; the resampling unit is not stated. Pairwise contrasts used Wald-type CIs from the variance–covariance matrix.

#### Model Evaluation
Goodness-of-fit plots (observed vs population prediction; Figure S1), CWRES vs PRED and vs time (Figure S2), and exploratory spaghetti plots by drug and study (Figure S3). Prediction-corrected VPCs were run overall (Figure 2) and by drug (Figure 3), with observations weighted by 1/SE² for the weighted median and percentiles. The bootstrap with 1,000 replicates put all final estimates inside the bootstrap 95% CIs (Table 2). There was no external or cross-validation and no leave-one-study-out sensitivity analysis.

#### Covariate Analysis
Trial-level covariates (BMI, sex, age, prior treatment status, baseline MMD, dosing regimen) were tested by stepwise forward inclusion (ΔOFV 3.84, p<0.05) and backward elimination (ΔOFV 6.63, p<0.01). Each covariate was centered on the median within the drug or placebo group. Covariates missing in more than 30% of arms (aura, acute medication use, prior preventive failure) were excluded; other missing values were median-imputed. The final model kept baseline MMD (power effect on the drug effect, θ=0.512, bootstrap CI 0.061–1.03) and drug-specific high-dose indicators for erenumab and eptinezumab. Episodic vs chronic migraine was not tested as a separate covariate; it is largely captured, and confounded, by baseline MMD.

---

### Statistical Rigor Assessment
Strengths: the evidence base is large (17,782 patients), data extraction was duplicated and cross-checked, a bootstrap was run, the pc-VPCs are precision-weighted, and the arm-level dataset is shared.

Concerns:
(1) Inconsistent reporting. The Methods say active-comparator trials without a placebo arm were included, but the Results say all 28 trials were placebo-controlled.
(2) Unreported parameters. The nuisance-parameter approach adds roughly 28 × 6 placebo fixed effects. Table 2 does not report them, and the parameter-to-data ratio is not discussed. With so many placebo parameters, the drug effect is estimated only from within-trial contrasts. That is statistically sound, but it means between-study heterogeneity in the drug effect is never quantified: there is no random effect on $E_{drug}$ and no tau² equivalent. This probably makes the CIs too narrow.
(3) Residual error poorly specified. It is unclear whether the residuals are weighted by arm size or SE, which matters because arms ranged widely in size. σ_corr is described only in words, and the bootstrap median for σ (0.655) is noticeably lower than the point estimate (0.788).
(4) Imprecise covariate estimates. θ_base has a 33% RSE and a CI that nearly reaches zero (0.061–1.03), and δ_ERE has a 45% RSE with an upper bound of −0.034. Both effects are fragile.
(5) Unclear bootstrap unit. If arms or observations were resampled instead of whole studies, the correlation structure within studies is broken and uncertainty is understated.
(6) No multiplicity or sensitivity analysis. There is no leave-one-study-out analysis, no assessment of publication bias (such as funnel plots), and no adjustment for the multiple pairwise contrasts.
(7) Digitization error. Error from digitizing figures is not quantified.
(8) Imputation. Median imputation of covariates missing in up to 30% of arms is crude, and the authors do not report how sensitive the results are to it.

---

## 📊 Key Findings
1. Class effect. All four mAbs lowered MMD quickly; most of the effect was visible at the first assessment (week 4) and it lasted through month 6.

2. Placebo-adjusted effects at standard doses (Table 2), with bootstrap 95% CIs:
- erenumab 70 mg: −1.63 days (−1.96 to −1.25)
- fremanezumab: −1.97 days (−2.94 to −1.34)
- galcanezumab 120 mg: −2.05 days (−2.47 to −1.63)
- eptinezumab 100 mg: −1.60 days (−2.48 to −1.08)

The CIs overlap widely. Galcanezumab had the largest point estimate.

3. Dose and regimen effects. High doses gave small extra reductions: erenumab 140 mg −0.30 days (CI −0.585 to −0.034) and eptinezumab 300 mg −0.39 days (−0.595 to −0.260). This brings both agents to about −1.9 to −2.0 days, close to fremanezumab and galcanezumab. No regimen difference was retained for fremanezumab (monthly vs quarterly) or galcanezumab (240 vs 120 mg).

4. Baseline frequency. The drug effect grows less than proportionally with baseline MMD (exponent 0.51), so chronic or high-frequency populations show larger absolute benefit.

5. Pairwise contrasts (Figure S4). With erenumab 70 mg or eptinezumab 100 mg as the reference, only the matching high-dose regimen had a 95% CI excluding zero. The analysis found no significant difference between agents.

6. Agreement with prior work. The magnitudes match earlier NMAs and placebo-adjusted results from RCTs (about 1.5–2.5 days).

---

## 💡 Clinical & Regulatory Implications
At the population level, the four mAbs give similar placebo-adjusted reductions of about 1.6–2.1 MMD at standard doses. Choosing between them can reasonably depend on dosing interval (monthly vs quarterly), route (SC self-injection vs IV infusion for eptinezumab), target (receptor vs ligand; relevant for constipation and hypertension signals with erenumab), cost, formulary and patient preference.

The model supports using the higher approved doses of erenumab (140 mg) and eptinezumab (300 mg), but the extra benefit is small (about 0.3–0.4 days per month) and needs to be weighed against tolerability and cost. It gives no reason to prefer quarterly over monthly fremanezumab, or to use galcanezumab 240 mg maintenance, which is not approved.

Because the drug effect scales with baseline MMD, absolute benefit will be larger in chronic migraine. Comparisons between agents should therefore be adjusted for baseline frequency instead of using raw trial results, since eptinezumab's apparently large reductions reflect its trials' chronic-migraine populations.

From a regulatory and HTA standpoint, the results support treating the agents as therapeutic alternatives for formulary decisions. The authors are right that this is not formal equivalence. Differences in ≥50% or ≥75% responder rates, in subgroups (prior failures, medication overuse) and in outcomes after 6 months are still unresolved.

---

### Strengths & Limitations

#### Strengths
- Large and up-to-date evidence base: 28 RCTs, 73 arms, 17,782 patients, searched up to March 2026, with a PRISMA flow diagram
- Data extracted by two independent reviewers and cross-checked against reported numbers
- Uses every 4-weekly assessment over 6 months instead of a single endpoint
- Study-by-time placebo nuisance parameters keep within-trial randomization intact and avoid misspecifying a placebo time-course model
- Adjusts for baseline MMD, which addresses the main source of confounding between trial populations (chronic vs episodic)
- Regimen-specific increments separate dose from drug identity
- Precision-weighted pc-VPCs (1/SE²) and a 1,000-replicate bootstrap
- Arm-level dataset released (Supplementary Dataset S1), which allows reanalysis
- Authors are careful not to describe the results as equivalence

#### Limitations (Acknowledged by Authors)
- Indirect comparison is sensitive to differences between studies in design, inclusion criteria and concomitant therapy; residual confounding is possible
- Too few data for a continuous dose–response model, so dose was handled categorically
- 6-month horizon: says nothing about longer-term durability, safety or patient-centered outcomes
- Aura, acute medication use and prior preventive failure could not be tested (more than 30% missing)
- Possible publication and selection bias; trial-level data may not reflect real-world adherence and comorbidity
- Gepants and conventional preventives not included
- Responder-rate endpoints and subgroup differences not assessed

#### Limitations (Expert Review)
- Contradiction in reporting: Methods say non-placebo active-comparator trials were included, Results say all 28 trials were placebo-controlled
- The drug effect is constant over time and onset is not modeled, so the claimed longitudinal advantage over NMA is largely unused; time-course differences such as the eptinezumab IV onset or the quarterly fremanezumab profile cannot be identified
- No between-study random effect on drug effect; heterogeneity in treatment effect is ignored, which likely makes the CIs too narrow and the drugs look more alike
- The many placebo nuisance parameters are not reported, and the parameter count and degrees of freedom are not discussed
- Residual error model (σ and σ_corr) is not fully specified; weighting by arm sample size or SE in the likelihood is unclear
- Bootstrap resampling unit (study vs arm) not stated; bootstrap median for σ differs noticeably from the point estimate
- Baseline MMD is strongly confounded with drug (eptinezumab median 16.1 vs erenumab 8.45) and with episodic vs chronic population; the power covariate is imprecise (CI 0.061–1.03), and eptinezumab's estimate depends on it
- No leave-one-study-out, influence or publication-bias analyses
- Median imputation of missing covariates and stepwise selection on trial-level aggregates carry a risk of ecological bias
- The two fremanezumab regimens (monthly vs quarterly) are pooled without showing the regimen test result
- Digitization error not quantified; some trials report the change as least-squares means from different statistical models (MMRM vs ANCOVA)
- No equations or NONMEM control stream in the main text, which limits transparency

#### Generalizability
The results apply to adult, mostly female (about 85%) participants with episodic or chronic migraine enrolled in RCTs, over the first 6 months of double-blind treatment at approved doses. They do not extend to children, patients with heavy comorbidity or multiple prior treatment failures (insufficiently characterized), use beyond 6 months, or responder or functional endpoints. Asian and Western trials appear to be pooled without testing region as a covariate, so applying the results to particular regional populations is uncertain. Real-world effectiveness may differ because of adherence and selection.

---

### Key Equations

**Covariate model for baseline MMD (reconstructed from the text)**

{% raw %}
$$
P_i = TV_P \times \left(\frac{COV_i}{COV_{\text{median}}}\right)^{\theta_{\text{cov}}}
$$
{% endraw %}

The Methods describe a power covariate model centered on the median covariate value within the drug or placebo group; the displayed equation was not extracted, so this is reconstructed from the description. For baseline MMD, θ_base = 0.512.

**Arm-level MMD change model (structure reconstructed from the description)**

{% raw %}
$$
\Delta MMD_{j,k,t} = PBO_{j,t} + \left(E_{\text{drug},k} + \delta_{k} \cdot I_{\text{HD}}\right) \times \left(\frac{BL_{j,k}}{BL_{\text{median}}}\right)^{\theta_{\text{base}}} + \varepsilon_{j,k,t}
$$
{% endraw %}

Not shown in the paper; reconstructed from the description of its structure. Change in MMD for study j, arm k and time t is a study-by-time placebo nuisance parameter plus a drug-specific constant effect (with a high-dose increment δ for erenumab and eptinezumab only) scaled by baseline MMD. Placebo arms have zero drug effect. Exactly how δ combines with the baseline scaling is not stated.

---

### Figures & Tables

- **Figure 1**: PRISMA flow diagram: 2,461 records screened from PubMed, CENTRAL and ClinicalTrials.gov, leaving 28 studies (73 arms).
  - *Significance*: Documents how studies were selected and supports the transparency and reproducibility of the evidence base.
- **Table 1**: Summary by drug of the number of trials, patients, dosing regimens (number of arms), baseline MMD, percentage female and age, as medians with IQRs.
  - *Significance*: Shows the main imbalance between trial populations: eptinezumab trials had much higher baseline MMD (16.1 vs 8.45–11.4). This is why the baseline covariate matters and why naive comparisons would mislead.
- **Table 2**: Final parameter estimates with RSE and bootstrap medians and 95% CIs: $E_{drug}$ for each mAb, high-dose increments for erenumab and eptinezumab, θ_base, σ and σ_corr.
  - *Significance*: The paper's main quantitative result: standard-dose effects of −1.60 to −2.05 days with widely overlapping CIs, and small high-dose increments.
- **Figure 2**: Overall pc-VPC with points sized by 1/SE², weighted observed median and 2.5th/97.5th percentiles, and model-predicted median and 95% prediction interval over 6 months.
  - *Significance*: The main evidence that the model fits the central tendency and spread of the pooled data.
- **Figure 3**: pc-VPCs stratified by drug (A erenumab, B fremanezumab, C galcanezumab, D eptinezumab).
  - *Significance*: Checks fit for each agent, which matters for the validity of the indirect comparisons; misfit in one drug would bias its contrasts.
- **Figure S1**: Goodness-of-fit plots of observed vs population-predicted values.
  - *Significance*: Standard diagnostic showing no systematic bias.
- **Figure S2**: CWRES vs population prediction and vs treatment duration.
  - *Significance*: Shows no time-dependent trend, which supports the assumption of a constant drug effect over time.
- **Figure S3**: Observed longitudinal MMD change by drug and study (spaghetti plots).
  - *Significance*: Shows how much data underlies each estimate and how much the placebo response varies between studies.
- **Figure S4**: Forest plots of pairwise differences in treatment effect, with erenumab 70 mg (A) and eptinezumab 100 mg (B) as references.
  - *Significance*: Only the high-dose regimens differ significantly from their references; no significant difference between agents, which underlies the 'broadly similar' conclusion.
- **Table S1**: References for the 28 included trials.
  - *Significance*: Allows the evidence base to be checked and the analysis repeated.

---

### Code & Reproducibility Assessment
The arm-level dataset (digitized MMD changes by arm and time point, plus study-level covariates) is provided as Supplementary Dataset S1, which makes the analysis largely reproducible. The NONMEM control stream, the PsN commands and the exact residual error and weighting code are not mentioned as available. Without them, reproducing the σ_corr structure and the nuisance-parameter setup requires assumptions. The software and versions are named (NONMEM 7.4.3, PsN, Pirana, GetData 2.26).

---

### Supplementary Materials
The supplement contains:
- Table S1: references for the 28 included trials.
- Supplementary Dataset S1: arm-level digitized MMD changes and study-level characteristics.
- Figure S1: goodness-of-fit plots.
- Figure S2: CWRES vs PRED and vs time.
- Figure S3: observed longitudinal MMD by drug and study.
- Figure S4: forest plots of pairwise treatment-effect contrasts against erenumab 70 mg and eptinezumab 100 mg.

These materials were not available to this digest and are summarized from the main-text descriptions.

---

### Future Directions
1. Add between-study random effects on the drug effect, or run a Bayesian hierarchical MBMA, to quantify heterogeneity in treatment effect and get prediction intervals for a new trial.
2. Model the time course explicitly. Use 1–4 week data, including weekly migraine days from trials that report them, to estimate onset half-lives, and compare SC monthly, SC quarterly and IV quarterly regimens. Linking to population PK exposure would allow a continuous exposure–response model in place of categorical dose effects.
3. Extend to responder-rate endpoints (≥50%, ≥75%), acute medication days, and patient-reported outcomes such as MIDAS, HIT-6 and MSQ, ideally in a joint model.
4. Analyze episodic and chronic migraine separately, or test whether population type modifies the effect, and include prior preventive failure using difficult-to-treat trials (e.g., CONQUER, FOCUS, LIBERTY, DELIVER).
5. Use class-specific sub-models to include gepants (atogepant, rimegepant) and older oral preventives in a joint network.
6. Extend beyond 6 months using open-label extensions with methods that handle dropout and loss of blinding.
7. Run sensitivity analyses: leave-one-study-out, publication bias, and region (Asian vs Western trials).
8. Validate against real-world data and use the model for clinical trial simulation and cost-effectiveness analysis.

---

### Expert Commentary
This is a competently executed and well-reported MBMA, and its main message agrees with the NMA literature: at the trial-aggregate level, the anti-CGRP mAbs are interchangeable in efficacy, and the differences between them are a fraction of the between-patient variability clinicians see.

The more instructive point for pharmacometricians is how the modeling choices shaped that conclusion. Estimating the placebo response as a fixed effect for each study and time point is a robust, assumption-light way to protect within-trial randomization. In effect it turns the MBMA into a repeated-measures NMA with study fixed effects. Combined with a drug effect that is constant over time and has no between-study variability, it gives up the main things longitudinal MBMA offers: estimates of onset and durability, a placebo model that can be reused for trial simulation, and quantified heterogeneity in treatment effect. Leaving out the random effect on $E_{drug}$ matters most. It probably makes the drug-effect CIs too narrow and the contrasts look overly reassuring. The between-trial spread in effect seen in the CGRP program (for example, Japanese and Asian trials vs Western trials) is real.

The baseline-MMD power covariate is the right idea, because absolute MMD reduction scales with migraine frequency. But baseline MMD is close to collinear with drug (eptinezumab's chronic-migraine-heavy program), so the eptinezumab estimate rests on this adjustment. Its imprecise exponent (CI 0.06–1.03) should be propagated when interpreting eptinezumab against the other agents.

Teaching points:
(i) Report all parameters, including nuisance parameters, and state the residual weighting clearly. In aggregate-data MBMA, variance should usually scale with 1/N or SE², and this is not a minor detail.
(ii) Bootstrap whole studies, not observations.
(iii) Agreement between the overall and per-drug pc-VPCs is necessary but not sufficient. Leave-one-study-out analyses are more informative for indirect comparisons.

The field is moving toward Bayesian MBMA with explicit exposure–response components and shared placebo models. A next-generation analysis of this class should model onset, given the differences between IV eptinezumab and SC agents, and responder endpoints, which drive payer decisions.

---

### Bottom Line
Over the first 6 months of double-blind RCTs, after adjusting for each trial's placebo response and baseline migraine frequency, erenumab, fremanezumab, galcanezumab and eptinezumab lower monthly migraine days by similar amounts (about 1.6–2.1 days beyond placebo at standard doses). High-dose erenumab and eptinezumab add only about 0.3–0.4 days. You can use these numbers as class benchmarks for trial design or HTA. Keep in mind that this is a constant-effect, fixed-placebo model with no between-study variability in drug effect, so the CIs are probably optimistic. It also says nothing about onset kinetics, responder rates, subgroups or outcomes after 6 months. The shared arm-level dataset is a useful starting point for a fuller Bayesian or exposure–response MBMA.

---

### Fact-check corrections

[^fc-1]: **UNSUPPORTED** — original: “The only head-to-head comparisons are trials against older oral preventives, such as HER-MES with erenumab vs topiramate.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-2]: **UNSUPPORTED** — original: “An early version that modeled the placebo time course explicitly was replaced by a nuisance-parameter approach.” → correction: “the final model adopted a nuisance-parameter approach in which placebo effects were estimated separately for each study and assessment time point, thereby avoiding the need to impose an explicit time-course model on the placebo response.”
[^fc-3]: **UNSUPPORTED** — original: “Higher-frequency, largely chronic migraine populations therefore get larger absolute reductions.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-4]: **UNSUPPORTED** — original: “The paper does not say whether residuals were weighted by arm size or SE.” → correction: “the observed median and percentile summaries were calculated using weights proportional to the inverse squared standard errors (1/SE^{2})”
[^fc-5]: **UNSUPPORTED** — original: “Median baseline MMD ranged from 8.45 to 16.1 depending on drug, highest for eptinezumab because of its chronic-migraine trials.” → correction: “| Eptinezumab | 6 | 2790 | 100mg q3m (n = 6)/300 mg q3m (n = 4) | 16.1 (13.7–17.5) |”
[^fc-6]: **UNSUPPORTED** — original: “The nuisance-parameter approach adds roughly 28 × 6 placebo fixed effects, which Table 2 does not report, and the parameter-to-data ratio is not discussed.” → correction: “placebo effects were estimated separately for each study and assessment time point”
[^fc-7]: **UNSUPPORTED** — original: “The drug effect grows less than proportionally with baseline MMD, so chronic or high-frequency populations show larger absolute benefit.” → correction: “θbase, exponent describing the effect of baseline MMD on drug effect | 0.512”
[^fc-8]: **UNSUPPORTED** — original: “The magnitudes match earlier NMAs and placebo-adjusted RCT results of about 1.5–2.5 days.” → correction: “the magnitude of the estimated drug effects was comparable to the placebo-adjusted reductions in MMD reported in randomized controlled trials and indirect comparisons.”
[^fc-9]: **UNSUPPORTED** — original: “The model supports using higher approved doses of erenumab (140 mg) and eptinezumab (300 mg), but the extra benefit of about 0.3–0.4 days per month is small and must be weighed against tolerability and cost.” → correction: “The high-dose regimens of erenumab and eptinezumab were associated with additional treatment benefits, resulting in broadly similar treatment effects across the evaluated anti-CGRP monoclonal antibodies.”
[^fc-10]: **UNSUPPORTED** — original: “The model gives no reason to prefer quarterly over monthly fremanezumab or to use galcanezumab 240 mg maintenance, which is not approved.” → correction: “The only exception was the galcanezumab 240 mg maintenance regimen, which is not currently an approved maintenance dose.”
[^fc-11]: **CONTRADICTED** — original: “Comparisons between agents should be adjusted for baseline frequency because eptinezumab's apparently large reductions reflect its chronic-migraine trial populations.” → correction: “the estimated treatment effects for standard-dose erenumab and standard-dose eptinezumab were numerically smaller than those for fremanezumab and galcanezumab”
[^fc-12]: **UNSUPPORTED** — original: “The results support treating the agents as therapeutic alternatives for formulary decisions, but this is not formal equivalence.” → correction: “comparable in this context refers to aggregate trial-level estimates rather than formal equivalence or noninferiority; our analysis does not establish equivalence between agents”
[^fc-13]: **UNSUPPORTED** — original: “Eptinezumab median baseline MMD was 16.1 vs 8.45 for erenumab, so baseline MMD is strongly confounded with drug.” → correction: “Eptinezumab | 6 | 2790 | 100mg q3m (n = 6)/300 mg q3m (n = 4) | 16.1 (13.7–17.5)”
[^fc-14]: **UNSUPPORTED** — original: “Some trials report change as least-squares means from different statistical models (MMRM vs ANCOVA).” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-15]: **UNSUPPORTED** — original: “Asian and Western trials appear to be pooled without testing region as a covariate.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-16]: **UNSUPPORTED** — original: “Future directions suggested include between-study random effects or Bayesian hierarchical MBMA, explicit time-course modeling, responder endpoints, separate episodic and chronic analyses, inclusion of gepants, extension beyond 6 months and sensitivity analyses.” → correction: “Future studies should focus on multiple approaches. Real-world evidence linking longitudinal outcomes to adherence, persistence, and healthcare utilization is essential to validate and extend these findings beyond trial settings [23]. Additionally, expanding the outcome domains to include functional measures, patient-reported outcomes, and economic endpoints (e.g., cost-effectiveness and productivity loss) would provide a more comprehensive assessment of value.”

---

## 📊 Figures

![Flow chart of literature screening. Cochrane Central Register of Controlled Trials (CCRT).]({{ site.baseurl }}/assets/digests/2026-12-09-model-based-meta-analysis-of-the-efficacy-of-calcitonin-gene-related-peptide/figures/fig_01.jpg)

![Prediction-corrected visual predictive check plot. Circles represent each observation, and their size is proportional to 1/SE2, where SE denotes the reported or derived s]({{ site.baseurl }}/assets/digests/2026-12-09-model-based-meta-analysis-of-the-efficacy-of-calcitonin-gene-related-peptide/figures/fig_02.jpg)

![Prediction-corrected visual predictive check plot for each drug. Prediction-corrected visual predictive check plot for the reduction in monthly migraine days for each dru]({{ site.baseurl }}/assets/digests/2026-12-09-model-based-meta-analysis-of-the-efficacy-of-calcitonin-gene-related-peptide/figures/fig_03.jpg)
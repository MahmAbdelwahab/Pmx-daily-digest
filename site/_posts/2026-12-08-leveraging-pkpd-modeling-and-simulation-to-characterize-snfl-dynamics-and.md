---
layout: post
title: "Leveraging PKPD Modeling and Simulation to Characterize sNfL Dynamics and Predict Paclitaxel-Induced Peripheral Neurotoxicity in Patients."
date: 2026-12-08
authors: "Eman I. K. Ibrahim, Milda Girdenytė, Roser Velasco, Jordi Bruna, Andreas A. Argyriou, Haralabos P. Kalofonos, Irena Loryan, Lena E. Friberg"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70582"
paper_type: popk
tags: [popk, oncology]
excerpt_text: "The authors built a model that links paclitaxel exposure in nervous tissue to serum neurofilament light chain (sNfL) and then to the total neuropathy score-clinical version (TNSc). They scaled a rodent model to humans and fitted it to data from 49 breast cancer patients. A mixture model found two groups of patients with different sNfL kinetics, and the TNSc score responded to sNfL change after a delay with a half-life of about 13 days. Using sNfL and TNSc data up to weeks 4-6 predicted grade 2-4 neuropathy at week 12 only moderately (AUC about 0.6, rising to 0.65-0.70 in patients older than 48). Worth reading for anyone working on biomarker-informed toxicity models, bounded integer endpoints or individual dynamic prediction."
pdf_path: "/assets/digests/2026-12-08-leveraging-pkpd-modeling-and-simulation-to-characterize-snfl-dynamics-and/PMx_Leveraging_PKPD_Modeling_and_Simulation__20261208.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
The authors built a model that links paclitaxel exposure in nervous tissue to serum neurofilament light chain (sNfL) and then to the total neuropathy score-clinical version (TNSc). They scaled a rodent model to humans and fitted it to data from 49 breast cancer patients. A mixture model found two groups of patients with different sNfL kinetics, and the TNSc score responded to sNfL change after a delay with a half-life of about 13 days. Using sNfL and TNSc data up to weeks 4-6 predicted grade 2-4 neuropathy at week 12 only moderately (AUC about 0.6, rising to 0.65-0.70 in patients older than 48). Worth reading for anyone working on biomarker-informed toxicity models, bounded integer endpoints or individual dynamic prediction.

---

### Executive Summary
This work from Uppsala (Friberg/Loryan group) and Spanish and Greek clinical collaborators extends the group's earlier rodent model, which linked paclitaxel exposure at neuropathy-relevant sites to sNfL, to patients. A published human two-compartment paclitaxel PK model with Cremophor-dependent nonlinearity (Henningsson) was combined with partition coefficients that predict unbound and tubulin-bound paclitaxel in dorsal root ganglia (DRG), peripheral nerves and brain. The summed amount of intracellular paclitaxel-tubulin complex drives a sigmoid/Emax stimulation of NfL release in a turnover model with transit (delay) compartments. A two-subpopulation mixture model (69% vs 31%) captures fast vs slow sNfL kinetics, and age raises baseline sNfL. The relative change in sNfL from baseline then drives the latent variable of a bounded integer (BI) model for TNSc through an effect compartment. Age also shifts the latent baseline. Simulations covered: apparent sNfL half-lives after treatment (42 vs 112 days for weekly dosing); weekly 80 mg/m2 vs 175 mg/m2 every three weeks (little difference in median TNSc until months 6-7); age effects (patients aged 65-78 had 164% of the reference group's grade 2-4 rate); and landmark individual dynamic prediction using ETASAMPLES. With data up to weeks 4-6, the model separated grade 0-1 from grade 2-4 at week 12 only moderately (AUC about 0.6; Brier score 0.20-0.23). The paper is a clear proof of concept for a dose-tissue PK-biomarker-clinical score framework. Its clinical value is limited by the small sample, no measured paclitaxel concentrations, sparse sNfL sampling (4 visits) and no post-treatment follow-up. The authors themselves conclude that sNfL should not be used as a standalone decision biomarker.

---

### Scientific Context & Motivation
Paclitaxel-induced peripheral neurotoxicity (PIPN) is dose-limiting, often persists after treatment and is hard to predict. Clinical grading (CTCAE, TNS/TNSc) is partly subjective, and plasma exposure metrics (cumulative dose, AUC, time above 0.05 µM) explain only part of the variability between patients. sNfL is a sensitive but nonspecific marker of axonal injury. Published sNfL cutoffs for predicting CIPN range from 73 to over 150 pg/mL and perform inconsistently. Reasons include: sNfL cannot separate central from peripheral injury; it rises with age; assays differ; and its time course relative to dosing and to clinical symptoms is poorly understood. Earlier pharmacometric CIPN models linked dose or plasma exposure directly to questionnaire scores (FACT-GOG-NTX, EORTC CIPN20) through empirical delays. This paper is the first to chain predicted target-tissue drug exposure, a mechanistic biomarker (sNfL) and a clinician-plus-patient composite score (TNSc) in one longitudinal model. It also moves the question from 'what sNfL cutoff should be used?' to 'how well do repeated measurements predict risk over time?'

---

## ⚡ Methodological Snapshot
Plasma PK was not measured. Individual paclitaxel exposure came from a published two-compartment population PK model with body surface area (BSA) on clearance and volumes, plus a three-compartment Cremophor model with saturable elimination to explain the nonlinearity of total paclitaxel concentrations (Henningsson). Concentrations at the neuropathy sites (DRG, peripheral nerves, brain) came from the group's earlier rodent-derived model, scaled to humans. In that model, unbound partition coefficients (Kp,uu) describe transport across blood-nerve/brain and cellular barriers, and intracellular paclitaxel binds tubulin. The summed paclitaxel-tubulin complex across the three sites was the driver of the effect.

The sNfL submodel is a turnover model with NfL transit (delay) compartments. Paclitaxel stimulates the zero-order release rate through a sigmoid/Emax function (linear, Emax and sigmoid Emax were tested). A two-component mixture separates fast and slow transit/turnover kinetics. Age enters as a covariate on baseline sNfL. TNSc (an integer score) was modeled with a bounded integer model: a latent variable whose baseline depends on age, and an Emax function of the effect-compartment-delayed relative change in sNfL from baseline. Estimation used SAEM followed by importance sampling/Laplace-type objective evaluation in NONMEM 7.5.1 with PsN 5.2.6.

Evaluation used VPCs (1000 replicates) and external validation of the sNfL submodel against digitized ovarian cancer data (175 mg/m2 every three weeks, Mortensen et al.). Applications were simulations of 1000 virtual patients covering subpopulations, dosing regimens and age strata, plus a landmark individual dynamic prediction analysis. In that analysis, posterior ETA samples (200 per subject via ETASAMPLES) from data up to each landmark time forecast week-12 sNfL and grade 0-1 vs 2-4 neuropathy. Prediction quality was summarized by accuracy ratios, Brier scores and ROC AUC (pROC).

---

## 🏗️ Structural Model Breakdown
1) PK: A two-compartment paclitaxel model (CL, V1, Q, V2 scaled by BSA) with nonlinearity driven by Cremophor binding and micelle entrapment. A three-compartment Cremophor PK model with saturable elimination predicts the Cremophor concentrations that affect paclitaxel distribution. All parameters are fixed to literature values; no paclitaxel concentrations were measured in this cohort.
2) Tissue PK: For DRG, peripheral nerves and brain, unbound interstitial and intracellular paclitaxel is derived from plasma unbound concentrations using Kp,uu values (rodent-derived, scaled to humans). Intracellular paclitaxel binds tubulin to form a complex that builds up over repeated doses (Figure 2c), even though plasma concentrations fall quickly.
3) sNfL: NfL is released at a zero-order rate (kin), passes through two delay/transit compartments (first-order ktr) and appears in serum, where it turns over at first order (kout,1 or kout,2 depending on subpopulation). Baseline sNfL is 13.9 pg/mL (IIV 58%) and increases with age (coefficient 1.53, likely a power exponent on age/median age). The summed paclitaxel-tubulin complex (PTXTub) stimulates release with Emax = 15.4 (IIV 133%), so release can rise up to about 16-fold. Emax/EC50 = 2.39 was estimated in place of EC50, which helps identifiability when the data barely cover the saturation range. The reported half-lives are 4.11 (subpopulation 1) and 11.1 (subpopulation 2), described in the Discussion as mean NfL transit times of about 18 days vs about three times longer. The mixture proportion for subpopulation 1 is 0.69. Residual error is additive on log scale (31%).
4) TNSc: Bounded integer model. Latent baseline is -2.80, plus 0.0262 per year of age (linear on latent scale). A probit-type link with SD 0.533 maps the latent variable to the bounded score. The driver is an effect compartment with half-life 12.9 days acting on the relative change in sNfL from baseline, through Emax = 2.2 (latent units) and EC50 = 0.506 (a 50.6% increase from baseline). The TNSc model has no between-subject variability, which is unusual and probably reflects data sparsity (4 TNSc assessments).
Note: The Abstract/Discussion attribute the 13-day delay both to 'TNSc onset' and to 'sNfL elevation'. In the parameter table it belongs to the TNSc effect compartment. Read the schematic (Figure 1a) to resolve this.

---

### Detailed Methodological Analysis

#### Modeling Approach
Sequential, semi-mechanistic, multiscale nonlinear mixed-effects framework: (i) fixed literature population PK for paclitaxel and Cremophor; (ii) fixed rodent-to-human scaled nervous-tissue distribution and tubulin-binding model; (iii) estimated sNfL turnover/transit model with a stimulatory Emax drug effect and a two-component mixture; (iv) estimated bounded integer model for TNSc driven by delayed relative change in sNfL. Software: NONMEM 7.5.1, PsN 5.2.6, R 4.1 (pROC for AUC).

#### Data Sources
Secondary analysis of a prospective cohort (Karteri et al.) of 49 chemotherapy-naive women with non-metastatic breast cancer receiving paclitaxel 80 mg/m2 as a 1-hour infusion weekly for up to 12 doses (Cremophor/ethanol formulation). sNfL (Simoa NF-light, SR-X) and TNSc (7-item, graded I-IV) were measured at the same visits: baseline and weeks 2, 3 and 12. Some patients dropped out early. Demographics are in Table S1. External evaluation used digitized summary sNfL data from ovarian cancer patients given 175 mg/m2 every three weeks for 6 cycles (Mortensen et al.).

#### Estimation Methods
SAEM with the Laplace method in NONMEM 7.5.1 (likely SAEM followed by IMP/Laplace for objective function evaluation and the bounded integer likelihood). Mixture model ($MIX) for the two kinetic subpopulations. For individual dynamic prediction, ETASAMPLES drew 200 samples from each subject's conditional posterior to propagate uncertainty in the empirical Bayes estimates.

#### Model Evaluation
VPCs from 1000 simulated datasets for sNfL and TNSc (Figure 1b-c); observed medians fell within the 90% CI of predicted medians. External predictive check against digitized ovarian cancer sNfL data: overall adequate, but over-prediction at late time points and of relative change since the last measurement (Figures S1-S2), attributed to dropout and unknown discontinuation times. Precision reported as RSE (all below 35%). Simulation-based landmark analysis used accuracy (predicted/true sNfL), Brier score and ROC AUC with 90% CIs. Bootstrap and SIR uncertainty were not mentioned in the extracted text.

#### Covariate Analysis
Baseline age, BMI and BSA were tested as continuous covariates (BSA is also part of the fixed PK model). Age was retained on baseline sNfL (coefficient 1.53, RSE 26%) and on the TNSc latent baseline (0.0262/year, RSE 35%). Age therefore affects both sNfL interpretation and neuropathy risk: simulated grade 2-4 rates were 164% (age 65-78) and 44% (age 34-48) of those in the 49-64 group. No genetic, comorbidity (e.g., diabetes) or concomitant-medication covariates were assessed. The mixture probability was not linked to any covariate.

---

### Statistical Rigor Assessment
The model structure is reasonable for the question, and using a bounded integer model for the discrete TNSc instead of a continuous or ordinal-collapsed approach is good practice. The data, however, are thin for this level of complexity: 49 patients, 4 sampling occasions, dropout, and no paclitaxel PK. The model has a mixture, Emax/EC50 parameterization, transit delays, an effect compartment, two covariates and a separate BI submodel. A 31% minority subpopulation (about 15 patients) with sNfL measured only at weeks 0, 2, 3 and 12 cannot strongly identify fast vs slow kinetics. This is backed by the authors' admission that subpopulation 2 gives limited information, and by the wide derived half-life intervals (e.g., 42 days, 75% CI 28-112). The RSEs look low (1.3-4.8% on half-lives, 2.3% on the effect-delay half-life). With SAEM and sparse data, these may understate the true uncertainty; a bootstrap or SIR would have been more convincing. Emax shows very large IIV (133% SD), suggesting the main source of between-patient variability, plausibly unmeasured exposure, is absorbed there. The TNSc model has no IIV, so all individual differences in neuropathy come from sNfL, age and the latent SD. This may make TNSc look more predictable from sNfL than it really is, or it may cause the moderate AUCs. The landmark analysis is done on simulated virtual patients generated from the same model, so it is an internal, model-consistent estimate of predictive performance, not an empirical one. Real-world AUCs will probably be lower. There is no cross-validated landmark analysis on the observed cohort. Dropout is noted, but informative dropout (e.g., stopping because of neuropathy) is not modeled. Overall the work is methodologically careful and transparent about limitations, but the predictive-performance numbers are exploratory.

---

## 📊 Key Findings
• sNfL submodel: baseline 13.9 pg/mL (IIV 58%), higher with age (coefficient 1.53). Paclitaxel-tubulin complex stimulates NfL release with Emax 15.4 (up to about 16-fold; IIV 133%) and Emax/EC50 = 2.39. Residual error 31% on log scale.
• Mixture: 69% of patients have fast kinetics (half-life parameter 4.11; mean transit time about 18 days) and 31% slow kinetics (11.1; transit about three times longer). Derived apparent post-treatment sNfL half-lives are 42 days (75% CI 28-112) vs 112 days (84-189) for weekly 80 mg/m2, and 76 vs 135 days for 175 mg/m2 every three weeks. These broadly match the observed median of about 43 days reported by Mortensen et al.
• TNSc submodel: latent baseline -2.80 (+0.0262/year of age); the effect of relative sNfL change has Emax 2.2 and EC50 0.506 (about 51% rise from baseline), with an effect-delay half-life of 12.9 days.
• Tissue contribution (model-based hypothesis): brain > peripheral nerves > DRG for circulating sNfL, mainly reflecting tissue mass. This complicates sNfL as a peripheral-specific marker.
• Subpopulations: subpopulation 1 has earlier and higher sNfL and TNSc peaks, but grade 2-4 rates at week 12 are similar (36% vs 30%).
• Regimen: 175 mg/m2 every three weeks shifts the sNfL peak by about 6 weeks. Median TNSc is similar until months 6-7, after which that regimen gives persistently higher TNSc.
• Age: the grade 2-4 proportion in the 65-78 group is 164%, and in the 34-48 group 44%, of the 49-64 group.
• Simulated sNfL of 140-154 pg/mL corresponds to about 48% probability of TNSc ≥8 at week 12, in line with the >150 pg/mL threshold reported by Mortensen et al.
• Dynamic prediction: with baseline data only, AUC = 0.5. Data up to weeks 4-6 give AUC about 0.59-0.60 (Brier score 0.20-0.23), with little gain afterward. AUC reaches 0.65-0.70 in patients older than 48. Weekly vs every-other-week monitoring and knowing which subpopulation a patient belongs to made little difference to neuropathy classification. sNfL forecasts at week 12 became reasonably accurate (5th-95th percentile accuracy about 0.4-2.0) once data to week 6 were included.

---

## 💡 Clinical & Regulatory Implications
The model does not support using an sNfL cutoff for dose decisions. With early data, discrimination is close to an AUC of 0.6, below the roughly 0.8 usually needed for clinical tools, and the authors say so. The practical messages are:
(1) Interpret sNfL relative to the patient's own age-dependent baseline, not as an absolute value. A baseline draw before treatment is essential.
(2) sNfL lags exposure, and TNSc lags sNfL by a further delay with a half-life of about 13 days. Biomarker sampling should therefore be timed for weeks 3-6, and clinical follow-up should continue for months after treatment ends, particularly with every-three-week schedules, where the model predicts higher TNSc only after about 6 months.
(3) Older patients (65+) carry a markedly higher predicted risk, and sNfL discriminates better in them. Age-stratified monitoring, e.g., more frequent neurological checks, is a reasonable hypothesis to test.
(4) For drug development, the framework is a template for adding sNfL monitoring and exposure-biomarker-outcome modeling to programs with expected neuropathy risk (other taxanes, vinca alkaloids, platinums, ADCs carrying MMAE or maytansinoids). It can be used to compare monitoring schedules and regimens in silico before trials.
Regulatory impact is currently exploratory: a context of use for sNfL in CIPN would need prospective validation with measured PK.

---

### Strengths & Limitations

#### Strengths
- First integrated framework linking predicted plasma and nervous-tissue paclitaxel PK, the sNfL biomarker and a longitudinal composite clinical score (TNSc), using a mechanistic driver (paclitaxel-tubulin complex).
- Translational design: rodent-derived Kp,uu and tissue binding scaled to humans, then checked against clinical data.
- Bounded integer model correctly handles the discrete, bounded TNSc endpoint instead of treating it as continuous.
- Mixture model reveals heterogeneous sNfL kinetics that a single-population model would average out.
- External check of the sNfL submodel against an independent cohort with a different regimen (175 mg/m2 every three weeks).
- Landmark individual dynamic prediction with posterior ETA sampling (ETASAMPLES) gives a realistic, uncertainty-aware forecasting workflow and reports Brier score and AUC, not just goodness-of-fit.
- Candid, appropriately cautious interpretation of moderate predictive performance.

#### Limitations (Acknowledged by Authors)
- No measured paclitaxel plasma concentrations; exposure was predicted from a literature model, adding unexplained variability.
- No longitudinal post-treatment sNfL data; recovery dynamics and apparent elimination half-lives are extrapolated.
- Substantial between-patient variability and unmeasured determinants of sNfL release and clearance limit identifiability.
- Subpopulation 2 is small, so it is uncertain whether kinetic phenotypes differ clinically.
- Paclitaxel-tubulin complex is assumed to be the sole driver; other neurotoxic mechanisms (mitochondrial, inflammatory, demyelination) are not represented.
- sNfL is not specific to peripheral injury; the brain is predicted to dominate circulating NfL.
- Tissue-specific contributions are model-based hypotheses that cannot be confirmed clinically.
- External validation used digitized summary data, with dropout and unknown discontinuation times causing over-prediction.

#### Limitations (Expert Review)
- Very sparse sampling (baseline, weeks 2, 3, 12) for a model with transit compartments, an effect compartment and a mixture; low RSEs (e.g., 1.3% on a half-life) without bootstrap or SIR may overstate precision.
- No IIV on the TNSc submodel, so all individual neuropathy differences pass through sNfL and age; this may bias landmark AUCs and understates other predictors.
- Landmark predictive performance is estimated on model-simulated virtual patients rather than by cross-validation on observed data, so the reported AUCs are optimistic and model-consistent by construction.
- Informative dropout (e.g., dose reductions or stopping due to neuropathy) is not modeled; dose modifications in the observed cohort are not clearly described.
- Inconsistent wording about where the 13-day delay applies (sNfL elevation vs TNSc onset); parameter units and the exact functional form of the age covariate are not clear from the main text.
- Covariates such as diabetes, prior neuropathy, renal function, pharmacogenetics (CYP2C8, ABCB1) and Cremophor-free formulations (nab-paclitaxel) were not considered.
- Rodent-to-human scaling of Kp,uu and tubulin binding is unverifiable in humans; errors in this layer are absorbed into Emax (IIV 133%).
- The regimen comparison (Q1W vs Q3W) conflicts with meta-analytic evidence of higher neuropathy risk with Q3W, which suggests the model may not fully capture peak-concentration-driven toxicity.
- Assay specificity: Simoa-derived values may not transfer across platforms, which limits threshold transfer.

#### Generalizability
Limited. The cohort is small, single-indication (non-metastatic breast cancer, women), and receiving a single regimen (weekly 80 mg/m2 Cremophor-based paclitaxel) at one or two centers. Age range is roughly 34-78. Extrapolation to the every-three-week regimen was only partly supported by external summary data. Applying the model to nab-paclitaxel, other taxanes, men, patients with pre-existing neuropathy or diabetes, or combination regimens (e.g., with platinum) would need re-estimation. The modular structure, however, should transfer well to other neurotoxic agents.

---

### Key Equations

**sNfL release-transit-turnover with paclitaxel stimulation (reconstructed)**

{% raw %}
$$\begin{aligned}
\frac{dA_{1}}{dt} \\
&= k_{in} \cdot \left(1 + \frac{E_{max} \cdot PTXTub^{\gamma}}{EC_{50}^{\gamma} + PTXTub^{\gamma}}\right) - k_{tr} \cdot A_{1},   \frac{dA_{2}}{dt} = k_{tr} \cdot A_{1} \\
& - k_{tr} \cdot A_{2},   \frac{dsNfL}{dt} = k_{tr} \cdot A_{2} - k_{out,j} \cdot sNfL
\end{aligned}$$
{% endraw %}

Reconstructed from the text and Figure 1a, not copied verbatim: the extracted equation was only a label '(10)'. Summed intracellular paclitaxel-tubulin complex (PTXTub) across DRG, nerves and brain stimulates zero-order NfL release (Emax = 15.4; Emax/EC50 = 2.39). NfL passes through two delay compartments, and serum turnover $k_{out}$,j differs by mixture subpopulation j. The Hill coefficient gamma applies only if the sigmoid form was retained.

**Steady-state baseline constraint with age covariate (reconstructed)**

{% raw %}
$$
k_{in} = sNfL_{0} \cdot k_{out,j},   sNfL_{0,i} = 13.9 \cdot \left(\frac{AGE_{i}}{AGE_{med}}\right)^{1.53} \cdot e^{\eta_{i}}
$$
{% endraw %}

Baseline sNfL (13.9 pg/mL, IIV 58%) increases with age; a power covariate form is assumed from the reported coefficient 1.53. Release is fixed so the system starts at steady state.

**Mixture model for sNfL kinetics**

{% raw %}
$$
P(\text{subpop}=1) = 0.69,   k_{j} = \frac{\ln 2}{t_{1/2,j}},   t_{1/2,1} = 4.11,   t_{1/2,2} = 11.1
$$
{% endraw %}

69% of patients belong to the fast-kinetic subpopulation. The half-life parameters convert to first-order rate constants that govern NfL transit and turnover.

**Effect compartment on relative sNfL change (reconstructed)**

{% raw %}
$$
\frac{dRC_{e}}{dt} = k_{e} \cdot \left(\frac{sNfL(t) - sNfL_{0}}{sNfL_{0}} - RC_{e}\right),   k_{e} = \frac{\ln 2}{12.9 \text{days}}
$$
{% endraw %}

The relative change in sNfL from baseline reaches the neuropathy latent variable with a delay (half-life 12.9 days), representing the latency between biomarker rise and clinical symptoms.

**Bounded integer model for TNSc (reconstructed)**

{% raw %}
$$\begin{aligned}
\psi_{i}(t) \\
&= \theta_{0} + 0.0262 \cdot (AGE_{i} - AGE_{med}) \\
& + \frac{E_{max} \cdot RC_{e}(t)}{EC_{50} + RC_{e}(t)},   P(Y = k) = \Phi\left(\frac{z_{k+1} - \psi}{\sigma}\right) - \Phi\left(\frac{z_{k} - \psi}{\sigma}\right)
\end{aligned}$$
{% endraw %}

Latent baseline $theta_{0}$ = -2.80, Emax = 2.2, EC50 = 0.506 and sigma = 0.533. The BI model maps the latent variable to the probability of each integer TNSc score through standard-normal CDF increments over fixed, equally spaced cut-points $z_{k}$.

**Brier score for landmark predictions**

{% raw %}
$$
BS = \frac{1}{N} \sum_{i=1}^{N} \left(\hat{p}_{i} - o_{i}\right)^{2}
$$
{% endraw %}

Standard metric used to assess the predicted probability of grade 2-4 neuropathy at week 12 against the simulated true outcome; it fell from 0.22-0.24 (baseline only) to 0.20-0.23 (weeks 4-6).

---

### Figures & Tables

- **Figure 1**: (a) Schematic of the integrated paclitaxel PK-tissue-sNfL-TNSc model, with release, transit, subpopulation-specific turnover and effect-delay rate constants; (b) VPC for sNfL; (c) VPC for TNSc.
  - *Significance*: Key figure for understanding the model structure and judging fit; observed medians lie within the 90% CI of predicted medians.
- **Table 1**: Final parameter estimates for the sNfL and TNSc submodels (baseline, subpopulation half-lives, Emax, Emax/EC50, mixture proportion, age effects, BI latent parameters, effect-delay half-life, RUV) with RSE and IIV.
  - *Significance*: Gives the quantitative basis for all simulations; shows large IIV on Emax and no IIV in the TNSc submodel.
- **Figure 2**: Predicted total and unbound paclitaxel in plasma and neuropathy sites, and intracellular bound paclitaxel amounts building up across weekly doses.
  - *Significance*: Shows sustained target engagement in nervous tissue despite rapid plasma decline, which is the mechanistic rationale for the delayed sNfL response.
- **Figure 3**: Simulated relative change in sNfL after week 12 for subpopulations 1 and 2 under weekly 80 mg/m2 dosing.
  - *Significance*: Shows the very different apparent elimination half-lives (42 vs 112 days) and informs how long post-treatment monitoring should last.
- **Figure 4**: Accuracy of week-12 sNfL forecasts as a function of landmark time and follow-up frequency (weekly vs every other week).
  - *Significance*: Shows that data through about week 6 are needed for reasonably accurate forecasts, and that monitoring frequency matters little.
- **Figure 5**: Brier score and ROC AUC for predicting week-12 neuropathy grade (0-1 vs 2-4) across landmark times.
  - *Significance*: Main evidence of the biomarker's predictive value: AUC is only about 0.6 by weeks 4-6, with marginal gains afterward.
- **Figure 6**: Individual dynamic forecasts of sNfL and neuropathy-group probability for representative virtual patients in each subpopulation as follow-up data accumulate.
  - *Significance*: Shows how the framework could be used as a Bayesian forecasting tool at the bedside.
- **Figure S3**: Contribution of brain, peripheral nerves and DRG to predicted circulating sNfL.
  - *Significance*: Predicts that the brain dominates circulating NfL, which questions sNfL's specificity for peripheral injury.
- **Figure S7**: Simulated median TNSc for weekly 80 mg/m2 vs every-three-week 175 mg/m2 regimens over time.
  - *Significance*: Regimen differences appear only after about 6-7 months, which matters for designing comparative studies and follow-up.
- **Figure S10**: Age-stratified AUCs at landmark times.
  - *Significance*: Shows that sNfL discriminates better in patients older than 48 (AUC 0.65-0.70).

---

### Code & Reproducibility Assessment
Data and NONMEM code are available only from the corresponding author on reasonable request; there is no public repository. Reproduction also depends on literature models: Henningsson paclitaxel/Cremophor PK and the group's earlier rodent PK-NfL model with Kp,uu values. Equations and parameters from these are only partly described in the main text, so independent reproduction would require the supplement and the prior publications. Partial reproduction is possible; full reproduction requires contacting the authors.

---

### Supplementary Materials
The supplement was not provided with the input. From in-text references it contains: Table S1 (baseline demographics); Figures S1-S2 (external evaluation against ovarian cancer data with the 175 mg/m2 every-three-week regimen and its apparent half-lives); Figure S3 (tissue contributions to sNfL); Figures S4-S5 (subpopulation sNfL and TNSc profiles); Figures S6-S7 (regimen comparison); Figure S8 (forecasting with sNfL only or known subpopulation allocation); and Figures S9-S10 (age-stratified Brier scores and AUCs). Full model code and equations are probably in the supplement or available on request.

---

### Future Directions
1) Prospective validation in a larger multicenter cohort with measured plasma paclitaxel (or unbound concentrations), dense sNfL sampling (weekly through week 6) and post-treatment follow-up of at least 6-12 months, to estimate recovery and confirm the apparent half-lives and kinetic subpopulations.
2) Look for covariates that explain mixture membership (e.g., CYP2C8*3, ABCB1, diabetes, baseline neuropathy, vitamin D) so that subpopulation can be predicted before treatment.
3) Add IIV and additional predictors (PK metrics such as time above 0.05 µM, patient-reported outcomes, nerve conduction) to the TNSc model, and compare against a purely empirical exposure-TNSc model to quantify sNfL's added value.
4) Add peripheral-specific biomarkers (peripherin, periaxin) to separate central from peripheral NfL sources, which the model predicts are dominated by brain.
5) Validate the landmark analysis empirically by cross-validating on observed patients instead of model-simulated ones, and model informative dropout and dose reductions jointly.
6) Extend the modular framework to nab-paclitaxel, docetaxel, vinca alkaloids, oxaliplatin and MMAE-based ADCs.
7) Run model-based trial simulations of sNfL-guided dose modification strategies, then test them in an interventional trial.

---

### Expert Commentary
This is a well-executed paper from a group with a strong record in semi-mechanistic toxicity modeling (cf. the Friberg myelosuppression model). It shows a step forward in thinking: from chasing single biomarker thresholds to treating a biomarker as one state variable in a dynamic, exposure-driven risk model that is updated by Bayesian forecasting. The landmark individual dynamic prediction with ETASAMPLES, Brier score and AUC is a useful template for any pharmacometrician working on early-warning models for toxicity or efficacy.

Readers should not over-interpret the mechanistic layer. With no measured PK and rodent-scaled Kp,uu, the paclitaxel-tubulin driver is essentially a transformed dose history; the 133% IIV on Emax is where the unmodeled reality ends up. Similarly, a two-subpopulation mixture estimated from four sparse samples in 49 patients is a hypothesis-generating result, not a phenotype. The most important number in the paper is the AUC of about 0.6, and it is honest. Moreover, it comes from simulating the fitted model, which is the best case. Empirical performance in a new cohort will likely be lower.

Two teaching points. First, absolute sNfL thresholds are fragile because sNfL depends on age and is dominated by the CNS. Modeling relative change from an individual baseline is the right default. Second, the delay chain (dose → tissue binding → NfL release and transit → effect compartment → TNSc) explains why early sNfL samples (weeks 2-3) carry little information and why regimen comparisons need months of follow-up. This has direct design implications for trials of neuroprotective agents and for programs developing new microtubule-targeting payloads.

Field trend: neurotoxicity is joining hematologic toxicity as a candidate for model-informed precision dosing. Success will depend on pairing such frameworks with measured exposure and more specific peripheral biomarkers, not on adding model complexity.

---

### Bottom Line
This is a rigorous proof of concept that chains predicted nervous-tissue paclitaxel exposure, sNfL kinetics and the TNSc score in one NONMEM framework. Its main contributions are: a bounded integer model for TNSc driven by the delayed relative change in sNfL (half-life about 13 days); age-adjusted interpretation of sNfL; and a landmark Bayesian forecasting workflow. Do not take away a usable cutoff. With data up to weeks 4-6, prediction of week-12 grade 2-4 neuropathy is only moderate (AUC about 0.6; up to 0.70 in patients older than 48). The two kinetic subpopulations and the tissue-contribution estimates are hypotheses that rest on sparse data and unmeasured PK. Use the framework as a template for designing prospective biomarker and toxicity studies (dense early sNfL sampling, measured PK, long follow-up), not as a decision tool yet.

---

### Fact-check corrections

[^fc-1]: **UNSUPPORTED** — original: “All PK parameters were fixed to literature values.” → correction: “The two-compartment population paclitaxel PK model developed by Henningsson et al. was applied to derive individual PK parameters informed by the recorded doses and observed covariates.”
[^fc-2]: **UNSUPPORTED** — original: “Emax/EC50 = 2.39 was estimated in place of EC50 to help identifiability.” → correction: “Ratio of maximum PTX stimulatory effect to PTX: tubulin concentration at which 50% of maximum stimulatory effect is obtained | 2.39 | 6.9”
[^fc-3]: **NUMERIC_MISMATCH** — original: “All reported RSEs were below 35%.” → correction: “Coefficient of baseline age on | 0.0262 | 35 | - | -”
[^fc-4]: **CONTRADICTED** — original: “The regimen comparison (Q1W vs Q3W) conflicts with meta-analytic evidence of higher neuropathy risk with Q3W.” → correction: “Interestingly, a meta-analysis concluded that 175 mg/m^{2} Q3W paclitaxel is linked to a higher PIPN risk than 80 mg/m^{2} QW paclitaxel.^{41} Yet, our simulations showed a higher median TNSc with the 175 mg/m^{2} Q3W regimen only at months 6 and 7 in subpopulations 1 and 2, respectively.”
[^fc-5]: **UNSUPPORTED** — original: “The Expert Commentary states the 133% IIV on Emax is where unmodeled reality ends up, and the AUC of about 0.6 is the most important number in the paper.” → correction: “[flagged / unverified — no source-supported correction available]”

---

## 📊 Figures

![Figure 1]({{ site.baseurl }}/assets/digests/2026-12-08-leveraging-pkpd-modeling-and-simulation-to-characterize-snfl-dynamics-and/figures/fig_01.jpg)

![Schematic representation of the integrated paclitaxel PK-sNfL-TNSc model (a) and visual predictive checks of the sNfL (b)–TNSc (c) model. Black circles are the observatio]({{ site.baseurl }}/assets/digests/2026-12-08-leveraging-pkpd-modeling-and-simulation-to-characterize-snfl-dynamics-and/figures/fig_02.jpg)

![The integrated paclitaxel (PTX) plasma-PIPN sites pharmacokinetics model predictions of the total (a) and the unbound paclitaxel concentrations across different biologica]({{ site.baseurl }}/assets/digests/2026-12-08-leveraging-pkpd-modeling-and-simulation-to-characterize-snfl-dynamics-and/figures/fig_03.jpg)

![The sNfL-TNSc model simulations of the relative change in sNfL concentrations from week twelve in subpopulations 1 (pink) and 2 (orange), following twelve weekly doses of]({{ site.baseurl }}/assets/digests/2026-12-08-leveraging-pkpd-modeling-and-simulation-to-characterize-snfl-dynamics-and/figures/fig_04.jpg)

![Distribution of the sNfL concentration at week 12 prediction accuracy for scenarios where sNfL was monitored until landmark times 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, and 11]({{ site.baseurl }}/assets/digests/2026-12-08-leveraging-pkpd-modeling-and-simulation-to-characterize-snfl-dynamics-and/figures/fig_05.jpg)

![Brier score (a) and the area under receiver operating characteristic (ROC) curve (AUC) (b) metrics for assessing the model-predicted severity of paclitaxel-induced periph]({{ site.baseurl }}/assets/digests/2026-12-08-leveraging-pkpd-modeling-and-simulation-to-characterize-snfl-dynamics-and/figures/fig_06.jpg)

![The sNfL-TNSc model forecasted sNfL concentration-time profiles (a) and the true simulated PIPN severity and its probability over time (b) for a representative virtual pa]({{ site.baseurl }}/assets/digests/2026-12-08-leveraging-pkpd-modeling-and-simulation-to-characterize-snfl-dynamics-and/figures/fig_07.jpg)
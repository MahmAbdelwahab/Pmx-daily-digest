---
layout: post
title: "A case study in applications of model-informed dose selection for a bispecific checkpoint inhibitor."
date: 2026-12-11
authors: "Wang, Hechuan, Collins, Keagan, Narula, Jatin, Pierceall, William E., Tang, Szu-Yu, Jackson-Fisher, Amy, Tan, Weiwei, Yin, Donghua"
journal: "Journal of Pharmacokinetics and Pharmacodynamics"
doi: "10.1007/s10928-026-10069-0"
paper_type: popk
tags: [popk, oncology, clinical-trial-design]
excerpt_text: "This Pfizer case study covers PF-07257876, a subcutaneous CD47/PD-L1 bispecific antibody. It links a PopPK model (two compartments, parallel linear and Michaelis-Menten clearance), Emax models relating plasma concentration to CD47 receptor occupancy (RO) on peripheral blood cells, and a mouse-to-human translational model of tumour target coverage, and uses them together to support 1800 mg Q2W as the dose for expansion. It is most useful for translational and clinical pharmacologists working on affinity-tuned bispecifics, where the ratio between tumour and peripheral occupancy, driven by avidity, sets the therapeutic index. The analysis rests on heavy assumptions and only 29 patients, so treat it as a worked example of a framework rather than a validated method."
pdf_path: "/assets/digests/2026-12-11-a-case-study-in-applications-of-model-informed-dose-selection-for-a-bispecific/PMx_A_case_study_in_applications_of_modelinf_20261211.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
This Pfizer case study covers PF-07257876, a subcutaneous CD47/PD-L1 bispecific antibody. It links a PopPK model (two compartments, parallel linear and Michaelis-Menten clearance), Emax models relating plasma concentration to CD47 receptor occupancy (RO) on peripheral blood cells, and a mouse-to-human translational model of tumour target coverage, and uses them together to support 1800 mg Q2W as the dose for expansion. It is most useful for translational and clinical pharmacologists working on affinity-tuned bispecifics, where the ratio between tumour and peripheral occupancy, driven by avidity, sets the therapeutic index. The analysis rests on heavy assumptions and only 29 patients, so treat it as a worked example of a framework rather than a validated method.

---

### Executive Summary
The authors describe a stepwise model-informed drug development (MIDD) workflow used to pick a recommended dose for expansion (RDE) for PF-07257876, an Fc-active IgG1 bispecific with low CD47 affinity and high PD-L1 affinity. In the first-in-patient dose escalation (NCT04881045; n=29; 150–2400 mg SC Q2W, given as bolus or infusion), PK was nonlinear. It was described by a two-compartment model with lag-time first-order SC absorption and parallel linear clearance (CL/F 0.0231 L/h) plus Michaelis-Menten clearance (Vmax 363 ng/h/mL, Km 12.2 µg/mL). No covariates were significant. CD47 RO in peripheral blood fitted Emax models with apparent Emax of 0.45–0.74 and EC50 of 231–2230 ng/mL depending on cell type; red blood cells and platelets had the highest Emax. PD-L1 RO was already saturated at 150 mg. Separately, a mechanistic mouse model (TMDD in plasma, Schmidt–Wittrup tumour penetration, avidity-dependent bispecific binding) was fitted to MC38 tumour growth inhibition (TGI) data from a surrogate antibody. It estimated that about 90% tumour CD47 coverage gives 90% of maximal TGI. Re-parameterising this model with human PopPK and human cell-line inputs gave efficacious doses of 150 mg (high PD-L1) to 2400 mg (low PD-L1), with Ceff of 1.1–95 µg/mL. 1800 mg Q2W gives a typical Cav of 36.4 µg/mL, inside that range. Grade 4 hematologic dose-limiting toxicities (DLTs) occurred at 2400 mg and matched the high simulated RBC and platelet RO, so 1800 mg was chosen. The programme was later stopped, but the paper is a clear, honest record of how avidity-aware translational modelling and peripheral RO can be combined to frame efficacy against hematologic toxicity for CD47-directed agents.

---

### Scientific Context & Motivation
Dose selection for checkpoint inhibitors has traditionally used plasma RO and saturation arguments, as in the pembrolizumab pivotal-dose strategy. Bispecifics that bind CD47 and PD-L1 make this harder in three ways. (1) CD47 is everywhere, especially on RBCs and platelets, which creates a large antigen sink, nonlinear target-mediated PK and on-target hematologic toxicity (anemia, thrombocytopenia), which held back first-generation anti-CD47 antibodies. (2) Affinity tuning (weak CD47, strong PD-L1) is meant to make CD47 binding depend on avidity, so the drug engages CD47 preferentially on PD-L1+ tumour cells. This means plasma or peripheral RO does not directly reflect tumour engagement. (3) Tumour RO cannot be measured, and the clinical candidate does not cross-react with mouse targets, so a surrogate is needed. The paper addresses how to estimate a minimum efficacious dose when peripheral RO plateaus well below 100%, tumour coverage depends on PD-L1 density, and toxicity is driven by the same target. It fills a gap by showing a framework that combines in vitro affinity, avidity, expression and internalisation; mouse TGI; and clinical PopPK and peripheral RO. It also challenges the usual reliance on peripheral RO thresholds (for example, 90% plasma RO) for affinity-tuned bispecifics, where tumour and periphery are expected to diverge.

---

## ⚡ Methodological Snapshot
The workflow has three linked parts. First, clinical PopPK. 310 serum concentrations from 29 patients with solid tumours (3 below the LLOQ of 15 ng/mL) were modelled in NONMEM 7.4.3 using FOCE. The authors tested one- and two-compartment models with an SC depot and Michaelis-Menten nonlinear clearance, and ran stepwise covariate modelling (α=0.05 forward, 0.01 backward) on BMI, weight, age, sex, race, bolus dosing and injection site. The model was checked with VPC (500 replicates) and bootstrap (1000 replicates) in PsN 5.2.6, then re-coded in mrgsolve to simulate 1000 virtual patients over 10 Q2W doses.

Second, the peripheral PK-RO model. CD47 RO on 9 blood cell types (100–122 observations from 21 patients per cell type) was fitted as a function of plasma concentration using Emax models with exponential inter-individual variability (IIV) on Emax or EC50 and combined residual error. PD-L1 RO was not modelled because it was saturated at 150 mg. Simulated RO with 90% intervals was compared descriptively with Grade ≥3 thrombocytopenia and anemia.

Third, translational mechanistic PK/PD. A mouse TMDD plasma model drove free drug into tumour through the Schmidt–Wittrup antibody distribution model (capillary permeability and diffusivity), where it binds CD47 and PD-L1 with an avidity term for simultaneous binding. Tumour kill was an additive function of CD47 and PD-L1 coverage, fitted to MC38 TGI data from the mouse surrogate PF-07104672. The coverage needed for 90% of maximal TGI (about 90% CD47 coverage) was carried over to humans, swapping in the human PopPK and human cell-line target density, internalisation, affinity and avidity. PD-L1 densities of 5000 and 30000 copies per cell bracketed tumour heterogeneity. The minimum efficacious dose and Ceff were then compared with simulated exposure.

---

## 🏗️ Structural Model Breakdown
PopPK (final model): three states. A1 is the SC depot, with first-order absorption (Ka = 0.00458 $h^{-1}$, absorption half-life about 151 h, so flip-flop kinetics are likely) and a lag time of 3.58 h. A2 is the central compartment (Vc/F = 16 L). A3 is the peripheral compartment (Vp/F = 8.19 L), linked by Q/F = 0.0202 L/h. Elimination from the central compartment is the sum of linear CL/F (0.0231 L/h) and a Michaelis-Menten term written as Vmax·A2/(Km + A2/Vc), with Vmax = 363 ng/h/mL and Km = 12,200 ng/mL. Because of how it is coded, the implied nonlinear clearance is Vmax·Vc/(Km + C), which is about 0.48 L/h at low concentration. That is roughly 20-fold the linear CL, consistent with a large CD47 sink on RBCs and platelets. IIV (exponential) was on Vc and Vmax only, with proportional residual error. Bioavailability F is mentioned but not identifiable without IV data, so all parameters are apparent. A time-varying Ka (40% increase from cycle 4) improved fit slightly; the authors describe it as an empirical stand-in for combined absorption and disposition changes.

Derived behaviour: steady state is reached by about the third dose (~30 days). Accumulation ratios are 1.3–3.7 and rise with dose, as expected when the sink saturates. Terminal t1/2 after the tenth dose is 153–253 h. The nonlinear share of total clearance is 95% at Cav after the first 150 mg dose and 78% at 2400 mg.

PK-RO: RO = Emax·Cp/(EC50 + Cp) for each cell type, with Emax estimated (0.454–0.743) rather than fixed at 1. The authors put this down to assay accessibility and detection-antibody competition. NK cells had no IIV.

Translational model (supplement): plasma TMDD, then Schmidt–Wittrup tumour uptake, then tumour binding to CD47 and PD-L1 with an avidity factor, internalisation, and an additive coverage-driven kill term in a tumour growth model. Distribution parameters were fixed from the literature.

---

### Detailed Methodological Analysis

#### Modeling Approach
Nonlinear mixed-effects PopPK: two-compartment, lag-time first-order SC absorption, parallel linear and Michaelis-Menten elimination (NONMEM 7.4.3, PsN 5.2.6). Empirical Emax PK-RO models for CD47 on 9 peripheral cell types. A mechanistic translational PK/PD model: mouse TMDD, Schmidt–Wittrup tumour distribution, avidity-dependent bispecific target binding, and TGI with additive CD47 and PD-L1 coverage effects. Simulations in mrgsolve 1.0.0 (1000 virtual patients, 10 Q2W doses).

#### Data Sources
Phase 1 FIP study NCT04881045, Part 1 dose escalation: 29 patients (11 SCCHN, 10 NSCLC, 8 other solid tumours). SC bolus at 150 mg (n=4), 450 mg (n=4) and 1200 mg (n=3); SC infusion at 1200 mg (n=1), 1800 mg (n=14) and 2400 mg (n=3), all Q2W in 28-day cycles. 310 PK samples (3 below LLOQ of 15 ng/mL, electrochemiluminescence assay). 100–122 peripheral RO measurements from 21 patients per cell type. Preclinical inputs: MC38 syngeneic TGI with the mouse surrogate PF-07104672 (up to 40 mg/kg IP every two weeks; maximum TGI 79%, no complete regressions); SPR and cell-binding affinity and avidity; target expression and internalisation from human tumour cell lines.

#### Estimation Methods
FOCE in NONMEM for PopPK; handling of BLQ samples not described (3 of 310, so negligible). The estimation method for the PK-RO Emax models is not explicitly stated (likely also NONMEM FOCE/FOCE-I). Mouse PK/PD parameters were fitted to TGI data, with tumour distribution parameters fixed from the literature. Missing covariates were imputed with the median or mode.

#### Model Evaluation
Goodness-of-fit plots (Figure S1), VPC with 500 replicates (Figure S2) and bootstrap with 1000 replicates for PopPK. Sensitivity analyses of predicted tumour RO to the avidity factor and CD47 affinity (Figures S4 and S5). No external or prospective validation of the translational efficacy prediction; it was only checked qualitatively against two partial responses (450 and 1800 mg) and the safety pattern.

#### Covariate Analysis
Stepwise covariate modelling (forward α=0.05, backward α=0.01) on BMI, body weight, age, sex, race, bolus vs infusion, injection site and ADA status. None was retained. The authors attribute this to the small, unbalanced sample. Dosing by body weight vs flat dosing could not be assessed meaningfully. A time-dependent Ka (cycle ≥4) was explored as a structural rather than covariate effect.

---

### Statistical Rigor Assessment
The PopPK work follows standard practice (FOCE, SCM, VPC, bootstrap), but the dataset is small: 29 patients, 14 of them at a single dose (1800 mg), and only one patient receiving a 1200 mg infusion. That limits identifiability of the nonlinear parameters at low doses, where few patients contribute, and makes the null covariate result uninformative rather than reassuring. IIV on only Vc and Vmax with a proportional error is reasonable at this sample size. Bootstrap results are not reported in the main text.

The RO models are fitted separately by cell type with no joint structure. NK cells had no IIV, which produces degenerate zero-width intervals (Table 3). The '90% CI' reported for simulated RO is really a prediction interval of between-subject variability and should be labelled that way.

The translational step is deterministic. It has no formal uncertainty propagation (for example, parameter-uncertainty or Monte Carlo prediction intervals on Ceff); uncertainty is handled only through bracketing scenarios (5000 vs 30000 PD-L1 copies per cell) and one-way sensitivity analyses on avidity and CD47 affinity. The efficacy threshold (90% of a maximum TGI that never reached stasis) is pragmatic and was not derived statistically.

The exposure–toxicity link is descriptive only. With about 10% Grade ≥3 thrombocytopenia and 17% Grade ≥3 anemia, no logistic or time-to-event exposure–safety analysis was attempted.

There are internal inconsistencies to note:
- A first-dose Cmax of '1.14 ng/mL' at 150 mg is almost certainly µg/mL.
- At 2400 mg, a 78% nonlinear share of a total clearance of 0.08 L/h implies a linear component of ~0.018 L/h, which does not match the fixed CL/F of 0.0231 L/h.
- Ceff is described both as 'average steady-state trough' coverage and as 'steady-state average concentration'.
These points do not overturn the conclusions, but they reduce confidence in the reported numbers.

---

## 📊 Key Findings
1. PopPK: PK was nonlinear and SC-only. Apparent parameters were CL/F 0.0231 L/h, Vmax 363 ng/h/mL, Km 12.2 µg/mL, Vc/F 16 L, Vp/F 8.19 L, Q/F 0.0202 L/h, Ka 0.00458 $h^{-1}$ and lag 3.58 h (Table 1). Target-mediated clearance dominated: 95% of total clearance (0.45 L/h) at 150 mg, falling to 78% (total 0.08 L/h) at 2400 mg. Half-life rose from 153 to 253 h and accumulation ratios from 1.3 to 3.7 across the dose range. Steady state was reached after about 3 doses. SC bolus and SC infusion gave comparable exposure. Tmax shortened from about 7 days in cycle 1 to about 2 days in cycle 4, captured by a 40% increase in Ka. No covariates were significant.

2. Peripheral RO: PD-L1 RO was above 90% at 150 mg on all assessed cell types. CD47 RO followed Emax kinetics with apparent Emax 0.454–0.743 (RBC 0.743, NK 0.706, platelets 0.682) and EC50 231–2230 ng/mL (Table 2). Simulated mean CD47 RO was ≤50% at 150 mg, plateaued between 1200 and 2400 mg, and exceeded 70% only on RBCs (platelets about 68%) at 2400 mg (Figure 4, Table 3).

3. Translational efficacy: in MC38, about 90% tumour CD47 coverage was needed for 90% of maximum TGI (71% of a 79% maximum). In humans, tumour CD47 coverage depended strongly on PD-L1 density because of avidity. It was saturated at 150 mg for high PD-L1 (30000 copies per cell) but needed about 2400 mg for low PD-L1 (5000 copies per cell) (Figure 2). The predicted efficacious dose range was 150–2400 mg Q2W and Ceff 1.1–95 µg/mL. A typical low-PD-L1 patient would need 3600 mg Q2W to stay above Ceff about 94% of the time (Figure 3A).

4. Dose decision: 1800 mg Q2W gives a typical Cav of 36.4 µg/mL, inside the Ceff range. DLTs at 2400 mg (2 of 3 patients: Grade 4 thrombocytopenia with or without neutropenia) and Grade ≥3 anemia (21% at 1800 mg, 33% at 2400 mg) and thrombocytopenia (7% at 1800 mg, 67% at 2400 mg) matched the high RBC and platelet RO. 1800 mg was taken forward. There were two confirmed partial responses (HPV+ SCCHN, at 450 and 1800 mg). An MTD and RP2D were never formally declared, and development was later discontinued.

---

## 💡 Clinical & Regulatory Implications
For CD47-targeting bispecifics, the dose is effectively capped by on-target hematologic toxicity (RBC and platelet CD47 engagement), not by efficacy saturation. The usable window is set by how strongly avidity separates tumour from peripheral occupancy. The model indicates that the chosen 1800 mg Q2W dose probably gives adequate tumour CD47 coverage in PD-L1-high tumours but not in PD-L1-low tumours: Cav of 36 µg/mL is well below the low-PD-L1 Ceff of 95 µg/mL, and about 3600 mg would be needed. The authors' claim that 1800 mg 'maximizes the chance of benefit regardless of PD-L1 level' therefore overstates the model output. A more defensible reading is that tumour PD-L1 density is a candidate enrichment biomarker and that the therapeutic index may be inadequate in PD-L1-low disease. Practical points:
- SC infusion is a workable route for high-dose antibodies, with exposure comparable to bolus.
- Peripheral PD-L1 RO saturates early and does not help discriminate between doses. Peripheral CD47 RO on RBCs and platelets is a better marker for toxicity than for efficacy.
- From a regulatory or Project Optimus perspective, this is the kind of totality-of-evidence argument (PK, RO, translational efficacy, safety) regulators expect for dose optimisation. However, randomised dose comparison and exposure–response evidence were absent.

---

### Strengths & Limitations

#### Strengths
- Transparent, stepwise integration of in vitro, in vivo and clinical data into a single dose-rationale framework, with the translational assumptions listed explicitly.
- Mechanistic treatment of avidity-driven selectivity explains why tumour and peripheral CD47 occupancy diverge, which is central to affinity-tuned bispecifics.
- Peripheral RO was characterised on 9 cell types, giving safety-relevant information (RBC and platelet RO) that lines up qualitatively with the observed hematologic DLTs.
- The PopPK model captures target-mediated nonlinearity and quantifies how the nonlinear share of clearance changes with dose, which is useful for regimen design.
- Scenario bracketing of tumour PD-L1 density and sensitivity analyses on the avidity factor and CD47 affinity.
- Reports both SC bolus and SC infusion data, supporting feasibility of high-dose SC delivery.
- Candid reporting of a discontinued programme, which adds to the limited negative and neutral MIDD literature.

#### Limitations (Acknowledged by Authors)
- Small sample size (29 patients) and unbalanced cohorts limited the power of the covariate analysis.
- Assumes the coverage–efficacy relationship is conserved from mouse (MC38, surrogate antibody) to human.
- MC38 TGI never reached stasis, so the efficacy threshold (90% of maximum TGI, about 90% CD47 coverage) is pragmatic.
- Tumour RO cannot be measured; predictions rely on in vitro human cell-line target densities, internalisation, affinity and avidity, with no donor variability.
- Tumour distribution parameters were fixed from the Schmidt–Wittrup literature model.
- Soluble CD47 and PD-L1 were not measured and could lower tumour free-drug levels, shifting the efficacious dose upward.
- Too few events to analyse the link between RO and hematologic AEs quantitatively.
- Emax below 1 in RO models reflects assay accessibility and detection-antibody competition, not true maximal occupancy.
- Time-varying Ka is an empirical descriptor of a mechanism that was not resolved.

#### Limitations (Expert Review)
- The chosen 1800 mg dose (Cav 36.4 µg/mL) does not reach the low-PD-L1 Ceff of 95 µg/mL, so the efficacy rationale holds mainly for PD-L1-high tumours; the conclusion that it covers patients 'regardless of PD-L1 level' is overstated.
- No formal propagation of uncertainty from PopPK, in vitro and mouse parameters into the human Ceff; the 150–2400 mg range comes from deterministic scenarios.
- An additive CD47 and PD-L1 kill model fitted to a single syngeneic model (MC38, which responds to PD-L1 blockade) cannot cleanly separate the CD47 contribution; identifiability of the two coverage terms is doubtful.
- The surrogate's affinity profile (mCD47 KD 14 nM, mPD-L1 KD 2 nM) differs from the clinical molecule (82 nM and 0.2 nM), so the avidity regime may not be the same between species.
- Numerical inconsistencies: a 1.14 ng/mL Cmax that should probably be µg/mL; a nonlinear and total clearance split at 2400 mg that does not match the estimated linear CL; and Ceff defined both on trough and on average concentration.
- The Michaelis-Menten parameterisation (Vmax in concentration-per-time units multiplied by amount) is unconventional and makes comparison with other anti-CD47 TMDD models harder; no full TMDD or QSS model was fitted clinically despite RO data being available.
- PD-L1 RO saturation and CD47 RO were not jointly linked to the PopPK sink (for example, RBC-bound drug), missing a chance for a mechanistic clinical TMDD/RO model.
- Efficacy validation is anecdotal (two partial responses in HPV+ SCCHN); no exposure–response for efficacy.
- The equations omit bioavailability and lag even though they are described, and the time-varying Ka was not clearly carried into the final simulations.
- IIV structure on the RO models is inconsistent across cell types (none for NK), which affects comparability of the simulated intervals.

#### Generalizability
The framework (clinical PopPK plus peripheral RO plus avidity-aware translational tumour-coverage modelling) transfers well to other affinity-tuned bispecifics and to targets with a large peripheral sink, such as CD47/CD20, CD47/HER2 and other CD47 combinations, and conceptually to 4-1BB or CD40 bispecifics. The specific numbers (90% CD47 coverage threshold, Ceff 1.1–95 µg/mL, the 1800 mg dose) are specific to this molecule and this preclinical model and should not be reused. The results come from a small, heterogeneous solid-tumour population at one sponsor, and the program was discontinued, so there is no prospective confirmation.

---

### Key Equations

**SC depot absorption**

{% raw %}
$$
\frac{dA_1}{dt} = -K_a \cdot A_1
$$
{% endraw %}

First-order absorption from the subcutaneous depot (lag time 3.58 h; Ka = 0.00458 $h^{-1}$, increased by 40% from cycle 4 in the time-varying variant).

**Central compartment with parallel linear and Michaelis-Menten elimination**

{% raw %}
$$
\frac{dA_2}{dt} = K_a \cdot A_1 - \left(\frac{CL}{V_c} + \frac{Q}{V_c}\right) \cdot A_2 + \frac{Q}{V_p} \cdot A_3 - \frac{V_{max} \cdot A_2}{K_m + A_2/V_c}
$$
{% endraw %}

Central mass balance. Linear CL/F (0.0231 L/h) plus saturable target-mediated elimination (Vmax 363 ng/h/mL, Km 12.2 µg/mL), reflecting the CD47 antigen sink. The implied nonlinear clearance is V_{max} V_c/(K_m + C).

**Peripheral compartment**

{% raw %}
$$
\frac{dA_3}{dt} = \frac{Q}{V_c} \cdot A_2 - \frac{Q}{V_p} \cdot A_3
$$
{% endraw %}

Distribution to the peripheral compartment (Vp/F 8.19 L, Q/F 0.0202 L/h).

**Peripheral CD47 receptor occupancy Emax model**

{% raw %}
$$
RO = \frac{E_{max} \cdot C_p}{EC_{50} + C_p}
$$
{% endraw %}

Cell-type-specific empirical concentration–RO relationship. Emax estimated at 0.454–0.743 and EC50 at 231–2230 ng/mL, with exponential IIV on Emax or EC50 and combined additive and proportional error.

---

### Figures & Tables

- **Figure 1**: Schematic of the translational strategy: (A) mouse mechanistic PK/PD model, made up of (i–ii) plasma TMDD and tumour distribution/binding and (iii) the TGI effect model; (B) adaptation to humans using clinical PopPK and human cell-line inputs.
  - *Significance*: Shows the full logic of the workflow and where mouse-derived thresholds and human-specific inputs enter.
- **Figure 2**: Predicted dose-dependent tumour and blood CD47 and PD-L1 RO in humans under high (~30000 copies/cell) and low (~5000 copies/cell) tumour PD-L1 expression.
  - *Significance*: Central result. Shows avidity-driven divergence between tumour and blood CD47 RO and that the efficacious dose depends on PD-L1 density (150 mg vs ~2400 mg).
- **Figure 3**: (A) Simulated concentration–time profiles for 150–2400 mg Q2W over 10 doses against Ceff (1.1 and 95 µg/mL); (B) accumulation ratios; (C) contribution of nonlinear clearance to total clearance.
  - *Significance*: Links PopPK to the dose decision. Shows 1800 mg exceeds the high-PD-L1 Ceff but not the low-PD-L1 Ceff, and quantifies saturation of target-mediated clearance.
- **Figure 4**: Simulated peripheral CD47 RO by dose for 9 blood cell types.
  - *Significance*: Shows the RO plateau between 1200 and 2400 mg and the highest occupancy on RBCs and platelets, matching the hematologic DLTs.
- **Table 1**: Final PopPK parameter estimates (CL/F, Vmax, Km, Vc/F, Vp/F, Q/F, Ka, lag, IIV, residual error).
  - *Significance*: Quantitative basis for all exposure simulations and for describing nonlinear clearance.
- **Table 2**: PK-RO Emax model parameters (Emax, EC50, IIV) for each blood cell type.
  - *Significance*: Gives cell-specific potency and apparent maximal occupancy; RBC Emax is the highest (0.743).
- **Table 3**: Simulated mean (90% interval) CD47 RO after the tenth dose for each regimen and cell type.
  - *Significance*: Supports the safety-oriented dose comparison; NK cells show zero-width intervals because the model had no IIV.
- **Table 4**: Human translational model inputs: target densities, internalisation rates, binding affinities and avidity factor.
  - *Significance*: The avidity factor is the main driver of the projected therapeutic index between tumour and periphery.
- **Table S1**: Patient characteristics, study design, NCA and immunogenicity.
  - *Significance*: Context for the PopPK population and covariate distribution.
- **Figure S1**: PopPK goodness-of-fit plots.
  - *Significance*: Diagnostic support for the final structural model.
- **Figure S2**: PopPK visual predictive check.
  - *Significance*: Evaluates the model's predictive performance across doses.
- **Figure S4**: Sensitivity of predicted tumour CD47 RO to the avidity factor; Table S2, Table S3 and Figure S3 give the mouse model details.
  - *Significance*: Shows 2400 mg reaches ~90% tumour CD47 coverage regardless of the assumed avidity.
- **Figure S5**: Sensitivity of predictions to CD47 affinity and avidity.
  - *Significance*: Indicates how robust the projected efficacious dose range is to key in vitro inputs.

---

### Code & Reproducibility Assessment
No model code (NONMEM control streams or mrgsolve models) is shared publicly. The data are available on request from Pfizer, subject to review. Key parameter tables (Tables 1, 2 and 4) and supplementary model descriptions (supplementary file, Tables S2 and S3) allow the PopPK and Emax RO models to be partly re-implemented. The mechanistic translational model depends on literature equations (Schmidt & Wittrup 2009) and supplementary details, so full reproduction would need the supplement and some assumptions about undocumented parameters.

---

### Supplementary Materials
One supplementary DOCX (~922 kB). According to the main text, it contains:
- Study design, patient characteristics, NCA and immunogenicity (Table S1).
- PopPK goodness-of-fit plots (Figure S1) and VPC (Figure S2).
- Mouse translational model equations and parameters (Tables S2 and S3; Figure S3).
- Avidity and CD47-affinity sensitivity analyses (Figures S4 and S5).
- Detailed equations for the translational model and its assumptions.
- Comparison of SC bolus and infusion exposure, and cycle 1 vs cycle 4 Tmax data.
The content could not be reviewed directly here.

---

### Future Directions
1. Build a joint clinical TMDD or quasi-steady-state model that links peripheral CD47 RO and RBC/platelet sink dynamics to nonlinear clearance, instead of separate empirical Michaelis-Menten and Emax models.
2. Model the time course of hemoglobin and platelets (for example, Friberg-type or RBC lifespan models) driven by RBC and platelet RO, to set a toxicity-constrained dose ceiling quantitatively.
3. Propagate uncertainty formally (Bayesian or Monte Carlo) from in vitro, mouse and clinical inputs into a Ceff distribution, and from there into probability of target attainment by PD-L1 stratum.
4. Calibrate tumour RO or tumour exposure with biopsy-based measurements (for example, imaging or mass-spectrometry tumour PK) and measure soluble CD47 and PD-L1.
5. Use several syngeneic models with different PD-L1 and CD47 dependence, or humanised-target mice with the clinical molecule, to test whether the coverage–efficacy threshold holds across models.
6. Assess tumour PD-L1 density (copies per cell, not just TPS) as an enrichment biomarker, and consider priming or step-up dosing to handle the sink.
7. Apply the framework prospectively to next-generation CD47 bispecifics with stronger tumour selectivity, and report how well the predictions held up.

---

### Expert Commentary
This is a candid, useful paper. Its main value is not the dose it chose, since the programme was discontinued, but how clearly it shows why standard 'saturate peripheral RO' logic breaks down for affinity-tuned bispecifics. Peripheral PD-L1 RO saturates at the lowest dose and tells you nothing about dose. Peripheral CD47 RO plateaus at an apparent 45–74% and mostly reports toxicity. Tumour CD47 coverage, the quantity that matters, depends on PD-L1 density through avidity, and you can only reach it through a mechanistic model. For teaching, the avidity factor is effectively the therapeutic-index parameter; the authors say so explicitly, and it should be the first thing anyone designing such a molecule measures carefully.

A careful reader should also see the uncomfortable conclusion the models point to. The low-PD-L1 Ceff (95 µg/mL) needs about 3600 mg Q2W, while DLTs already appear at 2400 mg. For PD-L1-low tumours the therapeutic window is predicted to be essentially closed. Describing 1800 mg as covering patients 'regardless of PD-L1 level' softens this. A more decision-relevant output would have been a probability-of-target-attainment plot stratified by PD-L1 density, shown against a probability-of-Grade-≥3-cytopenia curve. That framing is what FDA's Project Optimus encourages, and it may well have predicted the discontinuation.

On methods, the PopPK model is pragmatic, but the Vmax·A2/(Km + A2/Vc) coding gives unusual units and makes comparison with published anti-CD47 TMDD models (magrolimab and others) difficult. With RBC-dominated sink kinetics and serial RO data, a joint TMDD-RO model was within reach even at n=29. The time-varying Ka is also a warning sign: a faster apparent absorption at cycle 4 more likely reflects sink saturation and changes in disposition than true depot changes, as the authors partly concede. Finally, the internal numerical inconsistencies should have been caught in review.

More broadly, the paper is part of a welcome trend of publishing MIDD case studies from programmes that did not progress. These are often more instructive than successes because they show where translational assumptions fail. Teams working on bispecifics that target CD47, 4-1BB, CD40 or CD28 should copy the structure of this analysis and add formal uncertainty quantification and quantitative exposure–toxicity models.

---

### Bottom Line
For affinity-tuned bispecifics that hit a target with a large peripheral sink such as CD47, peripheral RO and simple PopPK are not enough to pick a dose. You need an avidity-aware mechanistic model of tumour coverage, interpreted alongside sink-driven nonlinear PK and on-target hematologic toxicity. Here, that combination justified 1800 mg SC Q2W for PF-07257876 as a compromise between a predicted Ceff of 1.1–95 µg/mL (depending on tumour PD-L1) and DLTs at 2400 mg. However, the analysis itself suggests that PD-L1-low tumours could not be dosed effectively within tolerable exposures. Use the workflow as a template, but add formal uncertainty propagation, PD-L1-stratified probability-of-target-attainment analysis, and quantitative exposure–cytopenia modelling before relying on such predictions for go/no-go or RDE decisions.

---

### Fact-check corrections

[^fc-1]: **CONTRADICTED** — original: “Red blood cells and platelets had the highest CD47 RO Emax.” → correction: “The Emax for RBC is the highest at 0.743, with NK cells next at 0.706, followed by platelets at 0.682.”
[^fc-2]: **UNSUPPORTED** — original: “The paper challenges reliance on peripheral RO thresholds (for example 90% plasma RO) for affinity-tuned bispecifics.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-3]: **NUMERIC_MISMATCH** — original: “CD47 RO was measured on 9 blood cell types, with 100–122 observations from 21 patients per cell type.” → correction: “PD-L1 and CD47 receptor occupancy was modeled with between 100 and 122 plasma receptor occupancy measurements across 21 patients, depending on the cell type.”
[^fc-4]: **UNSUPPORTED** — original: “The absorption half-life was about 151 h, so flip-flop kinetics are likely.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-5]: **UNSUPPORTED** — original: “Dosing by body weight versus flat dosing could not be assessed meaningfully.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-6]: **UNSUPPORTED** — original: “The small dataset limits identifiability of nonlinear parameters at low doses and makes the null covariate result uninformative.” → correction: “The small clinical sample size (29 patients) and the imbalance in cohort sizes across dose levels limited the statistical power of covariate model building, which likely contributed to none of the tested covariates”
[^fc-7]: **UNSUPPORTED** — original: “The reported '90% CI' for simulated RO is really a prediction interval of between-subject variability.” → correction: “PK-RO model was used to simulate the 90% CI of CD47 RO for each cell type at each dosing regimen.”
[^fc-8]: **UNSUPPORTED** — original: “The translational step is deterministic, without formal uncertainty propagation.” → correction: “Since this quantification was done in the human tumor cell-line rather than patient-derived tumor cells, no donor variability for these measurements was determined.”
[^fc-9]: **CONTRADICTED** — original: “The Cav of 36 µg/mL at 1800 mg is well below the low-PD-L1 Ceff of 95 µg/mL, and about 3600 mg would be needed.” → correction: “1800 mg Q2W resulted in a Cav of 36.4 ug/mL in a typical patient, which fell within the predicted Ceff range from translational PKPD analysis considering the heterogeneity of tumor PD-L1 expression”
[^fc-10]: **UNSUPPORTED** — original: “Tumour PD-L1 density is a candidate enrichment biomarker, and the therapeutic index may be inadequate in PD-L1-low disease.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-11]: **UNSUPPORTED** — original: “Randomised dose comparison and exposure–response evidence were absent.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-12]: **UNSUPPORTED** — original: “The Michaelis-Menten parameterisation is unconventional and makes comparison with other anti-CD47 TMDD models harder.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-13]: **UNSUPPORTED** — original: “The framework transfers to other affinity-tuned bispecifics and to targets with a large peripheral sink, such as CD47/CD20 and CD47/HER2.” → correction: “this modeling framework may be utilized to guide dosing strategies for other bispecific agents in oncology in the future.”
[^fc-14]: **UNSUPPORTED** — original: “The low-PD-L1 Ceff (95 µg/mL) needs about 3600 mg Q2W, while DLTs already appear at 2400 mg, so the therapeutic window for PD-L1-low tumours is predicted to be essentially closed.” → correction: “To exceed Ceff consistently, a patient with low PD-L1 expression would need to receive 3600 mg Q2W based on the model simulation”
[^fc-15]: **CONTRADICTED** — original: “A faster apparent absorption at cycle 4 more likely reflects sink saturation and changes in disposition than true depot changes.” → correction: “A shorter time to Cmax was observed at Cycle 4 (Tmax = 2 days) compared to Cycle 1 (Tmax = 7 days), which might be due to the depot effect of SC infusion.”

---

## 📊 Figures

![Figure 1]({{ site.baseurl }}/assets/digests/2026-12-11-a-case-study-in-applications-of-model-informed-dose-selection-for-a-bispecific/figures/fig_01.png)

![Figure 2]({{ site.baseurl }}/assets/digests/2026-12-11-a-case-study-in-applications-of-model-informed-dose-selection-for-a-bispecific/figures/fig_02.png)

![Figure 3]({{ site.baseurl }}/assets/digests/2026-12-11-a-case-study-in-applications-of-model-informed-dose-selection-for-a-bispecific/figures/fig_03.png)

![Figure 4]({{ site.baseurl }}/assets/digests/2026-12-11-a-case-study-in-applications-of-model-informed-dose-selection-for-a-bispecific/figures/fig_04.png)
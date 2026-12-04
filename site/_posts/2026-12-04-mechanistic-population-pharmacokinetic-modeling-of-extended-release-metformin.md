---
layout: post
title: "Mechanistic Population Pharmacokinetic Modeling of Extended-Release Metformin in Obese South African Women Living with HIV on Dolutegravir."
date: 2026-12-04
authors: "Rohan M. Benecke, Veshni Pillay-Fuentes Lorente, Eric Decloedt, Roland van Rensburg"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70565"
paper_type: popk
tags: [popk, regulatory]
excerpt_text: "Clinical pharmacologists, HIV specialists, and regulatory scientists should read this paper because it directly challenges the universal 1,000 mg/day metformin dose restriction when co-administered with dolutegravir (DTG). Using PopPK modeling in severely obese Black African women living with HIV, the authors demonstrate that elevated lean-body-mass-driven metformin clearance and markedly reduced DTG exposure result in potential underdosing at 1,000 mg/day, supporting safe titration of extended-release (XR) metformin up to 2,000 mg/day."
pdf_path: "/assets/digests/2026-12-04-mechanistic-population-pharmacokinetic-modeling-of-extended-release-metformin/PMx_Mechanistic_Population_Pharmacokinetic_M_20261204.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
Clinical pharmacologists, HIV specialists, and regulatory scientists should read this paper because it directly challenges the universal 1,000 mg/day metformin dose restriction when co-administered with dolutegravir (DTG). Using PopPK modeling in severely obese Black African women living with HIV, the authors demonstrate that elevated lean-body-mass-driven metformin clearance and markedly reduced DTG exposure result in potential underdosing at 1,000 mg/day, supporting safe titration of extended-release (XR) metformin up to 2,000 mg/day.

---

### Executive Summary
Regulatory guidelines globally restrict metformin dosing to 1,000 mg/day during dolutegravir (DTG) co-administration based on healthy-volunteer drug-drug interaction (DDI) data showing a 79% increase in metformin exposure via OCT2/MATE inhibition. Benecke et al. developed a population pharmacokinetic (PopPK) model of extended-release (XR) metformin in 15 severely obese Black South African women living with HIV (mean BMI 45.6 $kg/m^2$) receiving DTG-based antiretroviral therapy. Metformin disposition was characterized by a one-compartment model with zero-order release and first-order absorption, allometrically scaled by DEXA-measured lean body mass (LBM). Apparent metformin clearance was 70.2 $L/h$—approximately 40% higher than in non-obese cohorts—while concurrent DTG exposure was 54% lower than in reference healthy-volunteer studies. Neither summary DTG exposure metrics nor time-varying competitive inhibition models detected a DTG effect on metformin clearance within this low DTG concentration range. Simulations across BMI 30–60 $kg/m^2$ demonstrated that doses up to 2,000 mg/day rarely exceeded conservative lactic acidosis peak concentration thresholds (4.4% with $C_{max} > 5$ mg/L) and never exceeded average steady-state thresholds (0% with $C_{ss} \ge 4$ mg/L), providing strong quantitative justification for revising clinical dosing guidelines in obese populations living with HIV.

---

### Scientific Context & Motivation
People living with HIV (PWH) on modern antiretroviral therapy face rising rates of obesity and type 2 diabetes, particularly Black women in sub-Saharan Africa where DTG is the backbone of first-line therapy and obesity prevalence approaches 25%. Metformin is the cornerstone therapy for dysglycemia, yet its clinical utility is capped at 1,000 mg/day alongside DTG due to a healthy-volunteer DDI study conducted predominantly in non-obese white males. Severe obesity profoundly alters physiology—increasing kidney mass, renal blood flow, and tubular secretion—which can simultaneously accelerate the clearance of renally secreted hydrophilic drugs like metformin and lower systemic concentrations of victim and perpetrator drugs alike. Prior to this work, it was unknown how the interplay between obesity-induced hyperclearance and lower DTG perpetrator concentrations would govern net metformin exposure, leaving clinicians uncertain whether the 1,000 mg/day cap protects patients from lactic acidosis or merely exposes them to suboptimal glycemic control.

---

## ⚡ Methodological Snapshot
The authors performed a secondary PopPK analysis using rich steady-state plasma sampling (8 time points over 12 hours, plus derived 24-hour metrics) from 15 virally suppressed, severely obese Black South African women receiving XR metformin 1,000 mg QD and tenofovir/lamivudine/dolutegravir (TLD) QD with a standardized moderate-fat meal. Parameter estimation was executed in Monolix (2024R1) via the SAEM algorithm with importance sampling for objective function evaluation. Multiple absorption models (lag-time, transit compartments, zero-order release) were tested to capture the prolonged XR release profile.

Covariate modeling prioritized physiological plausibility by evaluating whole-body DEXA-measured LBM and fat mass alongside standard clinical metrics (total body weight, BMI, Janmahasatian LBW, CKD-EPI eGFR, age, and OCT2/MATE genotypes). Crucially, the DTG interaction was tested both empirically (power models using DTG $AUC_{0-24}$ and $C_{trough}$) and semi-mechanistically by linking matched, time-varying plasma DTG concentrations directly to metformin clearance via a competitive inhibition equation.

Finally, Monte Carlo simulations (n = 1,000 per scenario in R and nlmixr2) projected steady-state exposures across BMI 30–60 $kg/m^2$ and doses from 1,000 to 3,000 mg QD, accounting for realistic inter-individual variability in the LBM-BMI regression relationship. Simulated XR exposures were benchmarked against both literature safety thresholds for metformin-associated lactic acidosis ($C_{max} > 5$ mg/L, $C_{ss} \ge 4$ mg/L) and an external DTG-free immediate-release (IR) PopPK reference model (Bardin et al.) in morbidly obese patients.

---

## 🏗️ Structural Model Breakdown
The structural model consists of a one-compartment disposition model with linear first-order elimination, coupled to a sequential zero-order release into a depot compartment followed by first-order absorption into the central compartment. Specifically, the XR tablet releases drug into the absorption depot over an estimated duration ($D_{release} = 5.15$ h, RSE 4.2%), after which drug transfers to plasma via a first-order rate constant ($k_a = 0.124$ $h^{-1}$, RSE 6.0%). Apparent central clearance ($CL/F = 70.2$ $L/h$, RSE 6.4%) and apparent central volume of distribution ($V/F = 35.7$ L, RSE 29.6%) were allometrically scaled to the cohort median DEXA-derived lean body mass (51.16 kg) using fixed theoretical exponents of 0.75 for $CL/F$ and 1.00 for $V/F$. Inter-individual variability (log-normal) was supported on $k_a$ (19% CV), $CL/F$ (25% CV, reduced from 40% in the base model by LBM inclusion), and $V/F$ (82% CV), while residual unexplained variability was described by a combined additive (0.0512 mg/L) and proportional (7.94%) error model.

---

### Detailed Methodological Analysis

#### Modeling Approach
Nonlinear mixed-effects modeling characterizing XR formulation release and disposition, paired with semi-mechanistic competitive DDI testing and external model benchmarking. Software included Monolix 2024R1 for estimation and R (v4.3.0) with nlmixr2 (v2.1.2) for simulations.

#### Data Sources
Single-center clinical PK study in South Africa enrolling 15 virally suppressed Black African women with HIV and Class II–III obesity (BMI 35.6–56.7 $kg/m^2$, age 24–66 years). Eight matched plasma samples for metformin and DTG were collected per participant (predose, 1, 3, 4, 6, 8, 10, 12 h post-dose) following steady-state dosing of 1,000 mg XR metformin QD and 50 mg DTG QD with a moderate-fat meal. Whole-body DEXA provided direct LBM and fat mass measurements; SLC22A2, SLC47A1, and SLC47A2 SNPs were genotyped.

#### Estimation Methods
Stochastic Approximation Expectation-Maximization (SAEM) algorithm in Monolix for parameter estimation, paired with Monte Carlo importance sampling for log-likelihood and Objective Function Value (OFV) calculation.

#### Model Evaluation
Evaluated via standard goodness-of-fit plots, condition number of the correlation matrix (~11, confirming low collinearity), $\eta$-shrinkage (<1% for $CL/F$, 13–15% for $V/F$ and $k_a$), prediction-corrected Visual Predictive Check (pcVPC, 1,000 simulations; Figure 1), and a 200-sample individual-level non-parametric bootstrap.

#### Covariate Analysis
Theory-based allometric scaling on DEXA-derived LBM (fixed exponents 0.75 on $CL/F$, 1.0 on $V/F$) outperformed total body weight and BMI. Stepwise forward inclusion ($\Delta OFV > 3.84$, $p < 0.05$) and backward elimination ($p < 0.01$) tested eGFR, age, and DTG summary metrics ($AUC_{0-24}$, $C_{trough}$). Time-varying DTG plasma concentrations were tested via a competitive inhibition model on $CL/F$, yielding an unidentifiable $K_i$ ($>10^{14}$ mg/L, $\Delta OFV \approx 0$). Transporter genotypes lacked sufficient variant frequency for inclusion.

---

### Statistical Rigor Assessment
Despite a modest sample size (n = 15), the statistical execution is rigorous and well-proportioned to the information content of the dataset. Fixing allometric exponents (0.75 and 1.0) rather than attempting to estimate them prevented over-parameterization, as evidenced by the low condition number (~11), low RSEs on primary PK parameters (<7% for $k_a$, $CL/F$, and $D_{release}$), and negligible $\eta$-shrinkage on $CL/F$ (<1%). Complete absence of BLQ observations eliminated censoring bias. In simulations, the authors smartly avoided deterministic LBM assignment by sampling LBM from the empirical DEXA LBM-versus-BMI regression plus residual variance (SD = 6.82 kg), preserving realistic biological variability across BMI strata. A minor limitation in validation is the use of 200 bootstrap replicates rather than the more standard 500–1,000 replicates for confidence interval generation, though parameter precision from the Fisher Information Matrix was already high.

---

## 📊 Key Findings
1. **Elevated Metformin Clearance Driven by LBM**: Typical apparent clearance ($CL/F$) of XR metformin was 70.2 $L/h$ (Table 1), roughly 40% higher than historical non-obese values. Scaling by DEXA-measured LBM reduced $CL/F$ inter-individual variability from 40% to 25%.
2. **Absence of Detectable DTG Concentration-Dependent Inhibition**: Concurrent DTG exposures were 54.4% lower than in healthy-volunteer DDI studies (observed total DTG concentrations 0.5–3 mg/L; estimated unbound $C_{max} \approx 0.021$ $\mu$M vs. in vitro OCT2 $K_i$ of 2.12 $\mu$M). Consequently, time-varying competitive inhibition modeling yielded an infinite $K_i$ estimate ($>10^{14}$ mg/L) with zero improvement in OFV.
3. **Inaccuracy of Calculated Lean Body Weight in Severe Obesity**: Standard Janmahasatian-calculated LBW substantially overestimated DEXA-measured LBM with a pronounced size-dependent bias, highlighting the value of direct imaging body composition metrics.
4. **Dose-Escalation Safety Projections**: Across BMI 30–60 $kg/m^2$ (Figure 2, Table 2), dosing at 1,000 mg/day produced median $AUC_{0-24}$ of 13.7–15.1 $mg \cdot h/L$ (lower than standard therapeutic exposures in non-obese patients). At 2,000 mg/day, only 4.4% of pooled virtual patients exceeded the conservative $C_{max} > 5$ mg/L threshold (vs. 16.9% at 2,500 mg/day and 37.9% at 3,000 mg/day), while 0% of virtual patients exceeded the $C_{ss} \ge 4$ mg/L lactic acidosis threshold at any tested dose.
5. **Comparable Exposure to DTG-Free Reference Cohort**: External benchmarking against the Bardin IR PopPK model (Figure 3) yielded $AUC_{0-24}$ geometric mean ratios (XR with DTG vs. IR without DTG) near unity at 1,000–1,500 mg/day (0.97 and 1.06) and only modestly higher at 2,000 mg/day (1.15).

---

## 💡 Clinical & Regulatory Implications
This study provides compelling pharmacometric evidence that the blanket regulatory cap of 1,000 mg/day for metformin co-administered with DTG risks systematic underdosing in severely obese women with HIV. Clinically, these findings directly support recently updated South African HIV treatment guidelines permitting titration of XR metformin up to its maximum authorized daily dose of 2,000 mg/day in obese patients with preserved renal function on DTG-based ART. Conversely, escalating beyond 2,000 mg/day (to 2,500–3,000 mg/day) causes a sharp rise in transient peak concentrations exceeding 5 mg/L and is not recommended for routine clinical practice without prospective safety confirmation. More broadly, from a regulatory MIDD perspective, this work demonstrates why healthy-volunteer DDI label restrictions should be re-evaluated in target patient populations when extreme physiological states (such as Class II–III obesity) simultaneously alter both perpetrator exposure and victim clearance pathways.

---

### Strengths & Limitations

#### Strengths
- Direct measurement of body composition via whole-body DEXA, isolating true lean body mass from adipose tissue in severe obesity (mean BMI 45.6 $kg/m^2$).
- Simultaneous quantification of perpetrator (DTG) and victim (metformin) plasma concentrations at matched time points, enabling mechanistic time-varying competitive inhibition testing.
- Careful structural absorption modeling (sequential zero-order release + first-order absorption) tailored to the prolonged input of the XR formulation.
- Thoughtful external benchmarking against an established morbid-obesity PopPK model (Bardin et al.) to contextualize net exposure in the absence of a DTG-free arm.

#### Limitations (Acknowledged by Authors)
- Small sample size (n = 15) restricted exclusively to Black African women with preserved renal function (eGFR 72–110 mL/min/1.73 $m^2$), precluding evaluation of renal impairment or sex differences.
- Lack of an ethical within-subject DTG-free crossover period, meaning a baseline level of OCT2/MATE inhibition embedded within $CL/F$ cannot be definitively ruled out.
- Narrow, low range of observed DTG exposures prevents extrapolation of the 'no detectable DDI' finding to patients with higher DTG concentrations.
- Extrapolation of linear, dose-proportional bioavailability up to 3,000 mg/day from single-dose-level data (1,000 mg/day), whereas metformin XR is known to exhibit saturable, less-than-dose-proportional absorption at higher doses.
- Absence of longitudinal glycemic PD endpoints (HbA1c, fasting glucose) since diabetes was excluded in the parent study.

#### Limitations (Expert Review)
- Sampling stopped at 12 hours post-dose for a once-daily XR formulation that peaks between 6 and 10 hours; lacking an observed 24-hour post-dose sample in the PopPK fit (unless predose steady-state troughs were explicitly modeled as 24 h) places heavy reliance on minimal sampling during the terminal elimination phase, likely contributing to the high IIV (82%) and moderate RSE (29.6%) on $V/F$.
- In the competitive inhibition test, total plasma DTG concentrations were used rather than unbound plasma or estimated renal proximal tubule concentrations, though linear plasma protein binding makes total $K_i$ mathematically proportional unless binding itself varies with obesity.
- Assuming dose-proportionality during high-dose simulations makes the $C_{max} > 5$ mg/L exceedance rates conservative (likely over-predicted), which reinforces safety at 2,000 mg/day but complicates accurate efficacy projection at 2,500–3,000 mg/day.

#### Generalizability
Directly generalizable to virally suppressed Black African women with Class II–III obesity and normal renal function taking TLD and XR metformin with food. Extrapolation to non-obese PWH, individuals with chronic kidney disease (eGFR $< 60$ mL/min/1.73 $m^2$), patients taking DTG twice daily (e.g., for integrase resistance, where DTG concentrations double), or immediate-release metformin regimens (which produce sharper $C_{max}$ peaks) requires caution and dedicated modeling.

---

### Key Equations

**Allometric Scaling of Apparent Clearance on Lean Body Mass**

{% raw %}
$$
CL/F_i = CL/F_{\text{pop}} \times \left(\frac{LBM_i}{51.16}\right)^{0.75} \times e^{\eta_{CL,i}}
$$
{% endraw %}

Describes individual apparent oral metformin clearance scaled allometrically to the cohort reference DEXA-measured lean body mass (51.16 kg) with a fixed theoretical exponent of 0.75.

**Allometric Scaling of Apparent Volume on Lean Body Mass**

{% raw %}
$$
V/F_i = V/F_{\text{pop}} \times \left(\frac{LBM_i}{51.16}\right)^{1.00} \times e^{\eta_{V,i}}
$$
{% endraw %}

Describes individual apparent central volume of distribution scaled linearly (fixed exponent 1.00) to the cohort reference DEXA-measured lean body mass.

**Time-Varying Competitive Inhibition of Metformin Clearance by Dolutegravir**

{% raw %}
$$
CL/F_{\text{eff}}(t) = \frac{CL/F}{1 + \frac{C_{\text{DTG}}(t)}{K_i}}
$$
{% endraw %}

Mechanistic covariate model testing time-varying plasma dolutegravir concentration as a competitive OCT2/MATE inhibitor of metformin clearance; as $K_i$ approaches infinity, the equation collapses to the DTG-free clearance model.

**Empirical DEXA Lean Body Mass vs. BMI Simulation Regression**

{% raw %}
$$
LBM_i = 42.2 + 0.206 \times BMI_i + \epsilon_{LBM},   \epsilon_{LBM} \sim \mathcal{N}(0, 6.82^2)
$$
{% endraw %}

Regression relationship derived from the cohort (bounded between 38 and 66 kg) used to generate realistic inter-individual variability in lean body mass across simulated BMI strata (30 to 60 $kg/m^2$).

---

### Figures & Tables

- **Table 1**: Population pharmacokinetic parameter estimates, relative standard errors (RSE%), inter-individual variability (IIV CV%), and $\eta$-shrinkage for the final XR metformin model.
  - *Significance*: Establishes the high typical apparent clearance (70.2 $L/h$), well-estimated 5.15-hour zero-order tablet release duration, fixed LBM allometric exponents, and virtually zero shrinkage (<1%) on $CL/F$.
- **Table 2**: Summary of simulated steady-state XR metformin PK metrics ($AUC_{0-24}$, $C_{max}$, $C_{trough}$, $C_{ss}$) and percentage of virtual patients exceeding lactic acidosis thresholds across 1,000–3,000 mg/day.
  - *Significance*: Provides the core clinical decision-making evidence: 0% exceed $C_{ss} \ge 4$ mg/L at any dose, and only 2.5–6.4% exceed $C_{max} > 5$ mg/L at the maximum authorized 2,000 mg/day dose.
- **Figure 1**: Prediction-corrected visual predictive check (pcVPC) of the final metformin PopPK model over the 12-hour post-dose sampling window.
  - *Significance*: Demonstrates strong predictive performance of the sequential zero-order release / first-order absorption structure, with observed 5th, 50th, and 95th percentiles tracking well within simulated 95% confidence bands.
- **Figure 2**: Simulated steady-state metformin $AUC_{0-24}$ across BMI (30–60 $kg/m^2$) stratified by once-daily XR doses from 1,000 to 3,000 mg.
  - *Significance*: Illustrates near-proportional exposure increases with dose alongside a very shallow downward trend across BMI, reflecting the weak slope between BMI and DEXA-measured LBM in severe obesity.
- **Figure 3**: Comparative simulated steady-state concentration-time profiles and median $AUC_{0-24}$ values between the final XR model (q24h, on DTG) and the external Bardin IR reference model (q12h, DTG-free) across 1,000–3,000 mg/day.
  - *Significance*: Visually confirms that net daily systemic exposures in DTG-treated obese women closely mirror DTG-free morbidly obese reference exposures, refuting a clinically hazardous net DDI elevation in this population.

---

### Code & Reproducibility Assessment
Model code (Monolix project files and R/nlmixr2 simulation scripts) and de-identified participant datasets are not publicly deposited in an open repository, but are available upon reasonable request to the corresponding author subject to a data transfer agreement. Structural equations and parameter tables are sufficiently detailed in the text and Supplementary Material to reconstruct the simulation model independently.

---

### Supplementary Materials
Supplementary materials (cpt70565-sup-0001-supinfo.docx) contain the structural model schematic (Figure S1), base and alternative absorption model comparison details (Table S1, Supplementary Material S2), governing differential equations (Eq. S1), standard goodness-of-fit plots (Figure S2), agreement plots demonstrating size-dependent overestimation of DEXA LBM by the Janmahasatian LBW formula (Figure S3), DTG covariate sensitivity analyses (Figure S4), and granular BMI-stratified exposure simulation tables (Table S2).

---

### Future Directions
Prospective clinical trials are needed to evaluate actual XR metformin dose titration (1,500–2,000 mg/day) in obese PWH with type 2 diabetes on DTG, linking measured PK exposures directly to longitudinal glycemic PD biomarkers (HbA1c, fasting glucose) and lactate levels. Pharmacometric extensions should incorporate saturable gastrointestinal absorption kinetics to refine high-dose projections, expand sampling to include obese men and patients with mild-to-moderate renal impairment, test alternative clinical lean-mass equations suited for morbid obesity (e.g., Bucaloiu equation), and apply physiologically based pharmacokinetic (PBPK) modeling to deconvolve obesity-driven increases in tubular OCT2/MATE abundance from local unbound DTG inhibitor concentrations.

---

### Expert Commentary
This paper is a textbook example of 'reverse translation' and global health equity in Model-Informed Drug Development (MIDD). For years, clinical pharmacology guidelines have treated DDI ratios derived from homogeneous, healthy, normal-weight Phase I cohorts as immutable constants—applying a 1.79-fold AUC inflation factor universally across all patients taking DTG and metformin. Benecke et al. show why physiology matters: severe obesity acts as a 'double buffer' against this DDI, simultaneously lowering the perpetrator concentration (DTG AUC down ~54%, leaving unbound plasma concentrations >100-fold below the in vitro OCT2 $K_i$) and expanding renal lean mass and secretory clearance of the victim drug (metformin $CL/F$ up ~40%).

From a technical mentoring standpoint, there are three great lessons here for practicing pharmacometricians. First, notice how Janmahasatian LBW—our field's default reflex equation for obesity PopPK—badly overestimated DEXA lean mass with size-dependent bias in Black African women with Class III obesity; empirical anthropometrics have population boundaries that we too often ignore. Second, testing time-varying perpetrator concentrations via a mechanistic competitive inhibition equation (where $K_i \to \infty$ smoothly collapses to the null model) is a clean, likelihood-consistent way to test whether observed perpetrator variability drives clearance, even when the result is negative. Third, notice the honest tension in extrapolating 1,000 mg data to 3,000 mg: metformin bioavailability decreases at higher doses due to saturable apical uptake (PMAT/OCT1/SERT) in the gut. By assuming linear bioavailability, the authors actually created a *worst-case* safety simulation—meaning the true $C_{max}$ exceedance at 2,000 mg/day in the clinic will likely be even lower than the modest 4.4% they report.

---

### Bottom Line
In severely obese women living with HIV on dolutegravir, lean-body-mass-driven increases in renal clearance and lower systemic dolutegravir concentrations offset the expected OCT2/MATE drug-drug interaction; pharmacometric simulations support lifting the 1,000 mg/day cap to allow standard titration of extended-release metformin up to 2,000 mg/day in patients with normal renal function.

---

### Fact-check corrections

[^fc-1]: **CONTRADICTED** — original: “Covariate modeling evaluated whole-body DEXA-measured LBM, fat mass, total body weight, BMI, Janmahasatian LBW, CKD-EPI eGFR, age, and OCT2/MATE genotypes.” → correction: “This calculated LBW was not used in the model; it was computed solely to assess its agreement with the directly measured DEXA lean mass referred to here as LBM.”
[^fc-2]: **UNSUPPORTED** — original: “The study lacked longitudinal glycemic PD endpoints (HbA1c, fasting glucose) because diabetes was excluded in the parent study.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-3]: **UNSUPPORTED** — original: “Assuming dose-proportionality during high-dose simulations likely over-predicts $C_{max} > 5$ mg/L exceedance rates.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-4]: **UNSUPPORTED** — original: “Extrapolation of the study findings to non-obese PWH, individuals with chronic kidney disease (eGFR $< 60$ mL/min/1.73 $m^2$), patients taking DTG twice daily, or immediate-release metformin regimens requires caution and dedicated modeling.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-5]: **UNSUPPORTED** — original: “Future directions proposed include prospective clinical trials evaluating XR metformin dose titration (1,500–2,000 mg/day) in obese PWH with type 2 diabetes on DTG with longitudinal HbA1c, fasting glucose, and lactate measurements.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-6]: **UNSUPPORTED** — original: “Proposed pharmacometric extensions include incorporating saturable gastrointestinal absorption kinetics, including obese men and patients with mild-to-moderate renal impairment, testing the Bucaloiu lean-mass equation, and applying PBPK modeling.” → correction: “[flagged / unverified — no source-supported correction available]”

---

## 📊 Figures

![Prediction-corrected visual predictive check of the final metformin population pharmacokinetic model. Prediction-corrected observed metformin plasma concentrations are sh]({{ site.baseurl }}/assets/digests/2026-12-04-mechanistic-population-pharmacokinetic-modeling-of-extended-release-metformin/figures/fig_01.jpg)

![Simulated steady-state metformin AUC0–24across body mass index (BMI) at once-daily doses of 1,000, 1,500, 2000, 2,500, and 3,000 mg. Lines represent the simulated median ]({{ site.baseurl }}/assets/digests/2026-12-04-mechanistic-population-pharmacokinetic-modeling-of-extended-release-metformin/figures/fig_02.jpg)

![Comparative simulated steady-state metformin concentration-time profiles across total daily doses. Panels a–e correspond to 1,000, 1,500, 2000, 2,500, and 3,000 mg/day, r]({{ site.baseurl }}/assets/digests/2026-12-04-mechanistic-population-pharmacokinetic-modeling-of-extended-release-metformin/figures/fig_03.jpg)
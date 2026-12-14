---
layout: post
title: "Physiologically Based Pharmacokinetic Modeling to Optimize Caffeine Dosing in the Treatment of Apnea of Prematurity."
date: 2026-12-14
authors: "Habib Bader, Martin Wald, Lorenz Stana-Hackenberg, Johanna Pachmayr, Monika Pintar-Hitzl, Brian Cicali, Stephan Schmidt"
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70384"
paper_type: popk
tags: [popk, pbpk, pediatrics]
excerpt_text: "The authors built an open-source whole-body caffeine PBPK model for preterm neonates in PK-Sim/MoBi. It uses a preterm-specific inulin GFR ontogeny (Wu et al.), a scaling factor of 0.10 applied to GFR for renal clearance, and Salem CYP1A2 ontogeny. It predicted external data well (GMFE 1.19; 100% within 2-fold). In simulations where each group was dosed to the same exposure, maintenance-dose needs started near 8 mg/kg/day for all GA groups and then spread apart (13.6 vs 9.8 mg/kg/day at GA24 vs GA32 by PNA 43–49). This paper is relevant to neonatal pharmacometricians, PBPK modelers working on renally cleared drugs in preterm infants, and NICU pharmacists."
pdf_path: "/assets/digests/2026-12-14-physiologically-based-pharmacokinetic-modeling-to-optimize-caffeine-dosing-in/PMx_Physiologically_Based_Pharmacokinetic_Mo_20261214.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
The authors built an open-source whole-body caffeine PBPK model for preterm neonates in PK-Sim/MoBi. It uses a preterm-specific inulin GFR ontogeny (Wu et al.), a scaling factor of 0.10 applied to GFR for renal clearance, and Salem CYP1A2 ontogeny. It predicted external data well (GMFE 1.19; 100% within 2-fold). In simulations where each group was dosed to the same exposure, maintenance-dose needs started near 8 mg/kg/day for all GA groups and then spread apart (13.6 vs 9.8 mg/kg/day at GA24 vs GA32 by PNA 43–49). This paper is relevant to neonatal pharmacometricians, PBPK modelers working on renally cleared drugs in preterm infants, and NICU pharmacists.

---

### Executive Summary
Caffeine citrate dosing for apnea of prematurity (AoP) is still weight-based and adjusted by response, even though clearance matures quickly after birth and caffeine's effect is reported to fade between postnatal days 7 and 28. Bader et al. built a whole-body preterm PBPK model in the Open Systems Pharmacology Suite with several preterm-specific changes: the Wu et al. GFR maturation function (birth weight, GA and PNA as inputs) replaces the PK-Sim default; renal clearance is scaled by a caffeine-specific GFR fraction of 0.10; CYP1A2 ontogeny follows Salem et al. (low activity before 33 weeks PMA, where the default assumes none); and total body water and blood volume (0.083 L/kg) are preterm-specific. The model captured three digitized external datasets. At the individual level (HS Lee et al.: 17 neonates, 165 concentrations) it gave a GMFE of 1.19 with 100% of predictions within 2-fold. At GA29/PNA15, 94.9% of elimination was renal. The default GFR ontogeny predicted a half-life of about 13 h, while the Wu function predicted about 102 h, which matches clinical reports of more than 100 h. This changes the expected accumulation pattern considerably. Weight-normalized clearance was similar across GA groups at PNA7 (4.4–4.8 mL/h/kg) and then diverged, rising 2.13-fold at GA24 by PNA49. Two simulation results matter most clinically. First, replaying real dose-escalation histories in three extremely preterm infants predicted concentrations of 50 mg/L or more, up to 80–90 mg/L, within the first two weeks. Second, exposure-matched dosing produced a GA-dependent dose trajectory: a flat start, a small dip in week 2, then escalation. This builds on earlier work by Koch et al. and Thomas et al. The proposed regimens are hypothesis-generating rather than validated, because there is no established exposure–response relationship.

---

### Scientific Context & Motivation
In adults caffeine is a CYP1A2 index substrate. In preterm neonates, renal excretion of unchanged drug dominates because CYP1A2 is barely expressed. Both pathways mature after birth, and clearance can rise faster than body weight, so fixed mg/kg dosing would let exposure drift downward over the first weeks of life. This is the same period in which clinical effectiveness reportedly declines (Engbers et al.). Earlier quantitative work used simple one-compartment reasoning in one representative neonate (Koch et al., stepwise increases to keep troughs at or above 15 mg/L) or PBPK with GA-stratified fixed doses (Thomas et al.: 8 mg/kg/day for GA 24–28 and 10 mg/kg/day for GA 29–32, with possible escalation after 4–6 weeks). The size and timing of PNA-dependent dose changes had not been characterized. A second, methodological gap concerned the PK-Sim default preterm GFR ontogeny (PMA-based specific GFR scaled to kidney weight). This study shows the default greatly underpredicts caffeine half-life in extremely preterm infants, so the choice of ontogeny function is a key source of structural uncertainty in neonatal PBPK for renally cleared drugs.

---

## ⚡ Methodological Snapshot
The authors followed a seven-step workflow. They started from the validated preterm whole-body model in PK-Sim v12.1 (Claassen et al.) and made system changes in MoBi: blood volume of 0.083 L/kg (Bauer), TBW% = 127 − 1.45 × GA (Young), the Wu et al. inulin-derived GFR ontogeny, and the Salem CYP1A2 ontogeny. Drug parameters came from the literature, using adult values where neonatal data were missing. Tissue distribution used Rodgers & Rowland. Elimination combined renal clearance of unbound caffeine (fu × GFR × 0.10) with CYP1A2-mediated N-demethylation to paraxanthine, theobromine and theophylline.

Evaluation used visual predictive checks against three digitized external studies. Variability was approximated by simulating the smallest and largest individuals in each cohort with 31.5% IIV on clearance, because MoBi cannot run full population simulations with time-varying physiology. Individual-level evaluation used the HS Lee et al. data with GMFE and the 2-fold criterion. Local sensitivity analysis varied parameters by ±10%, and a sensitivity analysis varied the GFR fraction from 0.05 to 0.20.

The application steps were:
- quantifying elimination by pathway at GA29/PNA15;
- simulating weight-normalized clearance trajectories at GA 24–32 under the Thomas et al. regimen;
- simulating standard doses (5, 7.5 and 10 mg/kg/day);
- replaying the real dosing histories of three Salzburg patients;
- exposure-matched dose optimization in R (ospsuite package, root finding) against a reference AUC0–24 of 636.4 mg·h/L at PNA7, re-optimized weekly through PNA49, then rounded to whole mg/kg/day and re-simulated.

---

## 🏗️ Structural Model Breakdown
The base model is the standard PK-Sim whole-body structure with about 15–18 organ compartments, each split into vascular, interstitial and intracellular spaces. It is parameterized for preterm individuals by GA and PNA, and physiology changes over time across the 60-day simulations.

Distribution: Rodgers & Rowland partition coefficients, which depend on ionization, fu and GA-dependent tissue composition. For a hydrophilic drug like caffeine, the GA-dependent TBW fraction (TBW% = 127 − 1.45 × GA) mainly drives Vss. Intracellular and extracellular water were adjusted proportionally to keep mass balance. Blood volume was fixed at 0.083 L/kg.

Renal elimination: $CL_{R}$ = fu × GFR($BW_{birth}$, GA, PNA) × $f_{GFR}$, with $f_{GFR}$ = 0.10. The Wu et al. GFR function uses CLp = 1.3 mL/kg/min, a = 9.99, b = 0.154 and c = −1.71; its full functional form is in Table 1 but was not fully extracted. It predicts very low GFR at birth, rising to about 9.5 mL/min by PNA60 in the most mature subgroup.

Hepatic elimination: CYP1A2 intrinsic clearance scaled by the Salem et al. PMA-based ontogeny, split into three N-demethylation pathways (paraxanthine > theobromine, theophylline).

Key derived quantities:
- Half-life at GA24/PNA1 is 101.99 h, compared with 12.75 h under the default ontogeny.
- At GA29/PNA15, $CL_{R}$ is 4.72 mL/h/kg and total CL is 5.46 mL/h/kg. With $f_{GFR}$ = 1.0 these would be 47.16 and 49.59 mL/h/kg.
- Renal elimination accounts for 94.9% and CYP1A2 for 5.1%.
- Weight-normalized total CL is 4.4–4.8 mL/h/kg at PNA7 and 7.7–10.2 mL/h/kg at PNA49.

There is no PD component.

---

### Detailed Methodological Analysis

#### Modeling Approach
Whole-body PBPK in the Open Systems Pharmacology Suite (PK-Sim/MoBi v12.1), built on the Claassen et al. preterm physiology. Preterm-specific changes made in MoBi: Wu et al. GFR ontogeny, a caffeine-specific GFR fraction of 0.10, Salem CYP1A2 ontogeny, Young et al. TBW and Bauer blood volume. Rodgers & Rowland distribution. Forward simulations and dose optimization ran in R through the ospsuite package with numerical root finding.

#### Data Sources
Retrospective, deidentified clinical data from 164 preterm neonates (GA 23–37 weeks; 93 male, 71 female) treated with caffeine citrate at University Hospital Salzburg (ethics no. EK 1071/2024). These data were used mainly to describe the population (birth-weight stratification) and to supply three real dosing histories for patient-level simulations. Concentrations from the Salzburg cohort do not appear to have been used for model evaluation. External verification used three published PK studies digitized with WebPlotDigitizer (Table S2). Individual-level evaluation used HS Lee et al.: 17 neonates, GA 26–33 weeks, 165 concentrations; one outlier subject was excluded from the subgroup analysis. All simulations assumed IV dosing: a 20 mg/kg caffeine citrate loading dose over 30 min, then once-daily maintenance doses, converted to caffeine base.

#### Estimation Methods
No population estimation was performed. Parameters were fixed from the literature, and model choices were made by comparing ontogeny functions. The GFR fraction of 0.10 was effectively calibrated: chosen as the best performer among 0.05, 0.10, 0.15 and 0.20 against the HS Lee dataset, which was also the individual-level evaluation dataset. Exposure-matched maintenance doses were found by numerical root finding to reproduce a reference AUC0–24 of 636.4 mg·h/L, sequentially for each weekly interval from PNA7 to PNA49.

#### Model Evaluation
Visual predictive checks against three external datasets (Figures S2–S4), with variability bounds from the smallest and largest virtual individuals and 31.5% IIV on clearance. Individual-level GMFE of 1.19 with 100% of predictions within 2-fold (Figures S5, S7, Figure 5). Local ±10% sensitivity analysis on MRT, AUC and Cmax: GFR, dose timing and plasma protein binding were most influential (Figure S6). GFR fraction sensitivity: GMFE 1.27–1.38 and 87–96% within 2-fold for values other than 0.10. The model was also cross-checked against the Thomas et al. renal parameterization (equivalent to about 0.098–0.106) and against literature half-lives above 100 h. No population-level VPC with prediction intervals from a full virtual population was done, and there was no bootstrap.

#### Covariate Analysis
There was no statistical covariate analysis. Covariate effects are mechanistic, entering through system parameters: GA, PNA and birth weight drive GFR (Wu et al.); PMA drives CYP1A2 (Salem); GA drives TBW and tissue composition; body weight changes over time. Five GA groups (24, 26, 28, 29 and 32 weeks) were simulated to show GA-dependent clearance trajectories. Birth-weight differences between GA 23–25 and GA 26–27 (median 605 vs 916.5 g) justified splitting the extremely preterm stratum.

---

### Statistical Rigor Assessment
Predictive performance looks strong (GMFE 1.19), but several points weaken the claim that the model was independently validated.
- **Same data for calibration and evaluation.** The GFR fraction was selected for best performance on the HS Lee dataset, which is the same dataset used for the headline individual-level GMFE. The 1.19 figure is therefore partly a calibration fit. The authors' agreement with Thomas et al. (about 0.10) adds some independent support.
- **Narrow evaluation dataset.** It covers only GA 26–33 weeks, while the most clinically consequential claims (GA 23–24 accumulation and the steepest dose escalation) fall outside it.
- **Excluded outlier.** One subject was removed from the subgroup analysis because its data deviated markedly. This is reasonable but should be reported transparently.
- **Variability approximated.** Using boundary individuals with 31.5% clearance IIV does not give calibrated prediction intervals, so "adequately captured" in the VPCs is qualitative.
- **Limited sensitivity analysis.** It was local (±10%, one parameter at a time). There was no global or uncertainty propagation (for example Sobol or Monte Carlo on ontogeny parameters), even though the GFR ontogeny parameters are uncertain beyond PNA 1 month.
- **Deterministic dose optimization.** The optimization was run in single representative individuals, so the dose trajectories carry no uncertainty bounds.
- **Exposure target and toxicity threshold.** The 636.4 mg·h/L reference is a methodological anchor, not a target. The 50 mg/L threshold is soft.
- **Retrospective cohort.** The Salzburg cohort has no measured concentrations reported, so the predicted concentrations of 80–90 mg/L in the patient-level cases cannot be checked against observed levels. These remain model predictions.

Overall the work is good for a mechanistic dosing-exploration study, but the paper should not be treated as a validated dosing basis.

---

## 📊 Key Findings
1. **Choice of GFR ontogeny is decisive.** In a GA24/PNA1 neonate (0.51 kg), the Wu et al. function gave t½ of 101.99 h, compared with 12.75 h for the PK-Sim default, which changes the predicted pattern from essentially no accumulation to marked accumulation (Figure 3). The Wu function agrees with clinical half-lives above 100 h.

2. **Renal clearance needs a large reduction factor.** Scaling by an $f_{GFR}$ of 0.10 cut $CL_{R}$ from 47.16 to 4.72 mL/h/kg and total CL from 49.59 to 5.46 mL/h/kg at GA29/PNA15. Without it, clearance is about 10-fold higher than popPK estimates. The value 0.10 performed best (GMFE 1.19 vs 1.27–1.38) (Figure 5), and the Thomas et al. parameterization corresponds to about 0.098–0.106.

3. **Elimination is almost entirely renal.** At GA29/PNA15, 94.9% was renal and 5.1% CYP1A2, mostly via paraxanthine.

4. **Clearance matures faster than weight.** Weight-normalized CL was 4.4–4.8 mL/h/kg at PNA7 (CV 3.2%) and rose to 7.7–10.2 mL/h/kg at PNA49. The between-group CV peaked at about 15.5% around PNA30. The increase was largest at GA24 (2.13-fold) compared with 1.68–1.84-fold at GA26–32 (Figure 2A).

5. **Standard regimens.** At 5, 7.5 and 10 mg/kg/day, concentrations peaked at PNA 9–14 and then fell. Higher doses transiently exceeded 30 mg/L but stayed below 50 mg/L (Figure S8).

6. **Real-world dose escalation (n = 3, GA 23–26).** Predicted concentrations exceeded 50 mg/L in all three infants and reached 80–90 mg/L in two within the first 14 days. The standard 20/10 mg/kg regimen stayed within 8–30 mg/L early and drifted toward the lower bound later (Figure 4).

7. **Exposure-matched dosing.** Initial doses of 7.7–8.3 mg/kg/day (about 8) were needed in all GA groups. Doses dropped by about 1 mg/kg/day in week 2 because of ongoing accumulation, then rose and diverged, reaching 13.6 (GA24) vs 9.8 (GA32) mg/kg/day by PNA 43–49. After rounding, the mean absolute AUC deviation was 1.68%, troughs stayed within 8–30 mg/L and peaks below 50 mg/L (Figure 6).

---

## 💡 Clinical & Regulatory Implications
For the NICU:
- **Early escalation is risky.** Because clearance is very low in the first two postnatal weeks, especially at GA ≤ 26, repeated extra boluses or early dose escalation for persistent apnea can push concentrations well above 50 mg/L without anyone noticing. This argues for therapeutic drug monitoring (or at least caution) before escalating early in extremely preterm infants.
- **Later loss of effect may be under-exposure.** The decline in effectiveness after about week 2–4 may partly reflect falling exposure as renal clearance matures. Planned, PNA-driven dose increases (especially for GA ≤ 26) may be more logical than escalating only in reaction to symptoms.
- **GA matters more later than at the start.** It has little effect on the initial maintenance dose (about 8 mg/kg/day) but determines how much the dose must increase later. This refines the Thomas et al. GA-stratified fixed doses into a PNA-dependent trajectory and extends the Koch et al. stepwise-escalation concept.

For regulators and labels, the work is a mechanistic argument that the EMA/Peyona fixed weight-based maintenance dose does not keep exposure stable. Because no exposure–response relationship exists and the AUC reference is arbitrary, the dose trajectories are exploratory and should not yet be used as a dosing table. They should inform prospective PK/PD trials and model-informed precision dosing tools.

Methodologically, PBPK users modeling renally cleared drugs in preterm neonates should not rely on the PK-Sim default GFR ontogeny without checking it. The Wu et al. birth-weight/GA/PNA function, possibly with a drug-specific fraction, deserves consideration (e.g., for aminoglycosides or vancomycin).

---

### Strengths & Limitations

#### Strengths
- Open-source platform (OSP Suite) with a documented, reusable preterm system parameterization (GFR, CYP1A2, TBW, blood volume)
- Explicit comparison of alternative ontogeny functions, showing that the GFR ontogeny choice changes the predicted half-life about 8-fold
- Consistency with an independently developed PBPK model (Thomas et al.; equivalent $f_{GFR}$ ≈ 0.10) and with clinical half-lives above 100 h
- Patient-level replay of real dosing histories, a clinically compelling use of PBPK to flag possible hidden toxicity
- Exposure-matched dose optimization over time with weekly re-optimization, plus a practical step of rounding to whole doses and re-checking
- Mechanistic decomposition of elimination by pathway and of weight-normalized clearance trajectories
- Authors are careful not to present the dose trajectories as validated recommendations

#### Limitations (Acknowledged by Authors)
- Inulin-based GFR data behind the Wu function are sparse beyond the first postnatal month, so GFR predictions at later PNA are uncertain
- The GFR fraction is fixed across GA and PNA and may not capture developmental changes in tubular handling
- Some drug parameters come from adult data
- External verification relied partly on digitized literature data
- Population variability was approximated with boundary individuals because MoBi lacks time-varying population simulation
- Only IV administration was modeled
- The exposure-matched analysis used representative virtual neonates, so it does not capture within-GA variability
- There is no established concentration–effect relationship, so the AUC reference is not a therapeutic target

#### Limitations (Expert Review)
- The GFR fraction was chosen using the same HS Lee dataset used for the headline GMFE of 1.19, so evaluation is not fully independent
- The individual-level evaluation dataset covers GA 26–33 weeks only, so predictions for GA 23–24, where the strongest claims sit, are extrapolations
- The Salzburg cohort's measured concentrations (if any) were not used to verify the patient-level predictions of 80–90 mg/L, so the safety signal rests entirely on model predictions
- No global sensitivity analysis or uncertainty propagation into the dose trajectories; the dose recommendations have no confidence bands
- Only three patients were chosen, deliberately as cases with persistent apnea and non-standard dosing; this is a selected sample, so how often accumulation above 50 mg/L occurs cannot be inferred
- The PNA-dependent ontogeny of protein binding and possible tubular reabsorption mechanisms behind the 0.10 factor are not explored mechanistically
- Not considered: enteral switching (most NICU maintenance dosing becomes oral), covariates such as concomitant drugs, CYP1A2 inducers, breast-milk caffeine and renal impairment (e.g., ibuprofen for PDA)
- The full GFR equation in Table 1 is incompletely rendered, and model files are only 'available on request', limiting the claim to be open source

#### Generalizability
The system-level findings (dominant renal elimination, faster-than-weight clearance maturation, inadequacy of the default PK-Sim preterm GFR ontogeny) are likely to apply broadly to preterm neonates and to other mainly renally cleared, hydrophilic drugs. The specific dose trajectories apply to IV dosing in representative, otherwise uncomplicated neonates at GA 24–32. They are least certain at GA 23–24 and beyond PNA about 4 weeks, and they depend on the arbitrary AUC reference. They should not be applied directly to infants with renal impairment, those on interacting drugs, or those receiving enteral dosing without further work.

---

### Key Equations

**Total body water ontogeny (Young et al.)**

{% raw %}
$$
TBW [\%] = 127 - 1.45 \times GA [\text{weeks}]
$$
{% endraw %}

GA-dependent total body water fraction used to rescale extracellular and intracellular water. It is a major determinant of caffeine Vss in preterm neonates.

**Renal clearance parameterization**

{% raw %}
$$
CL_{R} = f_{u} \cdot GFR(BW_{\text{birth}}, GA, PNA) \cdot f_{GFR},   f_{GFR} = 0.10
$$
{% endraw %}

Unbound filtration clearance from the Wu et al. maturation function ($CL_{p}$ = 1.3 mL/kg/min, a = 9.99, b = 0.154, c = -1.71) scaled by a caffeine-specific fraction of 0.10. Written here from the paper's description; the exact functional form is in Table 1.

**Interval-based weight-normalized clearance**

{% raw %}
$$
CL_{\text{tot}}/BW = \frac{A_{\text{elim},0-24}}{AUC_{0-24} \cdot BW}
$$
{% endraw %}

Total clearance for each 24-hour dosing interval, from the amount eliminated and the interval AUC, normalized to body weight. Used to build the GA-specific clearance trajectories in Figure 2A.

**Exposure-matching criterion**

{% raw %}
$$
\text{Find } D_{k} : AUC_{0-24}(D_{k}, GA, PNA_{k}) - AUC_{\text{ref}} = 0,   AUC_{\text{ref}} = 636.4\ \text{mg} \cdot \text{h/L}
$$
{% endraw %}

Root-finding target for each weekly maintenance dose $D_{k}$. The reference is the mean PNA7 AUC0-24 at 8 mg/kg/day in the GA24, 26 and 28 groups.

**Geometric mean fold error**

{% raw %}
$$
GMFE = 10^{\frac{1}{n}\sum_{i=1}^{n}\left|\log_{10}\left(\frac{C_{\text{pred},i}}{C_{\text{obs},i}}\right)\right|}
$$
{% endraw %}

Standard PBPK predictive-performance metric (the conventional definition; the paper does not show it). The final model achieved GMFE = 1.19 on 165 observations.

---

### Figures & Tables

- **Figure 1**: Birth weight by GA subgroup in the Salzburg cohort (n = 164), with GA 23–27 weeks split into 23–25 and 26–27.
  - *Significance*: Justifies splitting the extremely preterm group (median 605 vs 916.5 g), which matters because birth weight enters the GFR ontogeny.
- **Figure 2**: (A) PBPK-predicted weight-normalized caffeine clearance from birth to PNA49 at GA 24–32 under the Thomas et al. regimen; (B) Wu et al. GFR trajectories for GA 23–36 over PNA 0–60.
  - *Significance*: Central mechanistic result: clearance rises faster than weight and diverges by GA, with the largest rise (2.13-fold) at GA24.
- **Figure 3**: Single- and multiple-dose simulations in a GA24/PNA1 neonate comparing the PK-Sim default GFR ontogeny with the Wu et al. ontogeny.
  - *Significance*: Shows that the choice of ontogeny function changes the half-life about 8-fold (12.75 vs 101.99 h) and changes the accumulation pattern; a key methodological warning for neonatal PBPK.
- **Figure 4**: Patient-level simulations in three extremely preterm infants (GA 23, 23, 26) comparing real-life dosing histories with the standard 20/10 mg/kg regimen, with GFR and paraxanthine overlays.
  - *Significance*: Identifies a possible safety signal: concentrations above 50 mg/L (up to 80–90 mg/L) with early dose escalation.
- **Figure 5**: Observed vs predicted concentrations (HS Lee et al., 17 neonates, 165 observations) for GFR fractions of 0.05, 0.10, 0.15 and 0.20.
  - *Significance*: Supports the choice of $f_{GFR}$ = 0.10 (GMFE 1.19, 100% within 2-fold) and shows the direction of bias at other values.
- **Figure 6**: Exposure-matched concentration–time profiles for GA 24–32 (A–E) and the GA- and PNA-specific maintenance-dose trajectories (F).
  - *Significance*: Main translational output: dosing starts near 8 mg/kg/day for all groups, dips in week 2, then diverges to 13.6 (GA24) vs 9.8 (GA32) mg/kg/day.
- **Table 1**: Final physiological and maturation parameters: blood volume (Bauer), TBW equation (Young), Wu GFR ontogeny (CLp = 1.3 mL/kg/min, a = 9.99, b = 0.154, c = −1.71, $f_{GFR}$ = 0.1), Salem CYP1A2 ontogeny (PMA-based).
  - *Significance*: Main specification for reproducing the system model.
- **Table S1**: Caffeine-specific physicochemical and ADME parameters.
  - *Significance*: Drug-parameter inputs, some derived from adult data.
- **Table S2**: External clinical PK datasets used for verification.
  - *Significance*: Defines the scope of external evaluation.
- **Table S3**: Characteristics of the five GA subgroups used in the standard-dose simulations.
  - *Significance*: Defines the virtual individuals behind Figure S8.
- **Figure S6**: Local sensitivity analysis (±10%) on MRT, AUC and Cmax.
  - *Significance*: Identifies GFR, dose timing and protein binding as the dominant sensitivities.

---

### Code & Reproducibility Assessment
The PK-Sim/MoBi model files and R scripts (ospsuite) are available only from the corresponding author on reasonable request. They are not deposited in the OSP model repository or GitHub, which does not fully match the "open-source model" framing. The Salzburg patient data are restricted for privacy reasons. External data are digitized from published studies. Table 1 and Table S1 give most parameters, but the full Wu GFR equation and the boundary-individual specifications would be needed for exact reproduction. Reproducibility is moderate.

---

### Supplementary Materials
A single supplementary document contains Figures S1–S8 and Tables S1–S3:
- Figure S1: comparison of CYP1A2 ontogeny functions.
- Figures S2–S4: VPCs against three external datasets.
- Figures S5 and S7: individual and GA-subgroup fits to the HS Lee data.
- Figure S6: local sensitivity analysis.
- Figure S8: standard-dose simulations (5, 7.5 and 10 mg/kg/day) across five GA subgroups.
- Table S1: caffeine drug parameters.
- Table S2: external datasets.
- Table S3: virtual subgroup characteristics.

---

### Future Directions
- **Prospective validation.** Run a prospective PK/PD study with sparse caffeine (and paraxanthine) levels, apnea and desaturation event counts, and caffeine-related adverse events (tachycardia, feeding intolerance) to establish an exposure–response relationship and a real AUC or trough target.
- **Test early-period predictions with real data.** Use Salzburg TDM data, or a multicenter cohort including GA 23–25 infants, to check the predicted concentrations of 50 mg/L or more during early escalation.
- **Proper population simulation.** Implement full virtual populations with time-varying physiology (e.g., via R/ospsuite loops) to give prediction intervals and to estimate the probability of target attainment and of toxicity for candidate regimens.
- **Rethink the GFR fraction.** Examine whether $f_{GFR}$ changes with maturation (tubular reabsorption ontogeny), possibly estimating it by PNA with Bayesian calibration.
- **Extend the scenarios.** Add enteral administration and the IV-to-oral switch, drug interactions (e.g., NSAIDs given for PDA reducing GFR), and CYP1A2 changes near term-equivalent age.
- **Bedside tool.** Convert the trajectories into a model-informed precision dosing tool (e.g., a popPK surrogate with Bayesian forecasting) for prospective comparison with standard care.
- **Reuse the framework.** Apply the preterm GFR approach to other renally cleared NICU drugs.

---

### Expert Commentary
This is a good example of how neonatal PBPK is maturing. The main lesson is about system parameters, not drug parameters. Platform default ontogenies can be badly wrong for extreme prematurity: here the default gave an 8-fold error in half-life, which completely changes the conclusion about accumulation. Anyone using PK-Sim preterm populations for renally cleared drugs should check which GFR function is being used.

The $f_{GFR}$ = 0.10 factor deserves careful reading. It is described as physiologically plausible because an independent model arrived at about the same value. Mechanistically, it means about 90% of filtered unbound caffeine is reabsorbed, which is consistent with a small, lipophilic-enough neutral molecule. Still, it is an empirical calibration fitted on the same data used for the GMFE, and it is assumed constant over development. Since renal clearance is about 95% of the total, that single factor largely sets the dose recommendations.

The patient-level replays are the most clinically striking part, but they are model predictions in three hand-picked cases with no measured concentrations shown for comparison. I would treat them as a strong hypothesis for TDM-based confirmation, not as evidence of harm.

The exposure-matching analysis is elegant. Its finding that GA matters for later dose changes rather than for the starting dose is a useful teaching point about how accumulation, which depends on history, interacts with maturation. However, the matching anchors on an arbitrary AUC. Without exposure–response data, "constant exposure" is an assumption, not a goal that has been shown to improve outcomes; the mature-age response could differ (receptor maturation, a changing natural history of apnea).

In a mature MIDD workflow, PBPK would provide prior information on the shape of maturation. That would then be combined with popPK fitted to rich NICU TDM data (PBPK-informed priors or a hybrid approach) and linked to apnea event counts with count or time-to-event PD models. That is the logical next step, and it is how neonatal dosing labels could realistically change.

---

### Bottom Line
This study shows mechanistically that caffeine clearance in preterm infants is about 95% renal, very low at first (half-life about 100 h at GA24), and rises faster than body weight. As a result, fixed mg/kg maintenance doses lead to early accumulation and then falling exposure, and early dose escalation can produce concentrations above 50 mg/L. The model is validated only moderately: $f_{GFR}$ was calibrated on the evaluation data, the evaluation covered GA 26–33, and only local sensitivity analysis was done. The exposure-matched doses (about 8 mg/kg/day initially for all groups, a week-2 dip, then rising to 13.6 vs 9.8 mg/kg/day at GA24 vs GA32) rest on an arbitrary AUC anchor. Use this work as a strong argument for caution with early escalation, for TDM, and for designing prospective PK/PD studies, not as a dosing table. PBPK modelers should take note that the default preterm GFR ontogeny in PK-Sim may greatly overpredict renal clearance in extreme prematurity.

---

---

## 📊 Figures

![Distribution of birth weight by gestational age subgroup in the retrospective clinical cohort from the University Hospital Salzburg (n= 164). The GA 23–27 weeks group is ]({{ site.baseurl }}/assets/digests/2026-12-14-physiologically-based-pharmacokinetic-modeling-to-optimize-caffeine-dosing-in/figures/fig_01.jpg)

![Developmental trajectories of renal function and weight-normalized caffeine clearance in preterm neonates. (A) PBPK-predicted weight-normalized total caffeine clearance f]({{ site.baseurl }}/assets/digests/2026-12-14-physiologically-based-pharmacokinetic-modeling-to-optimize-caffeine-dosing-in/figures/fig_02.jpg)

![Comparison of caffeine elimination kinetics under two glomerular filtration rate ontogeny models in a virtual extremely preterm neonate (gestational age 24 weeks, postnat]({{ site.baseurl }}/assets/digests/2026-12-14-physiologically-based-pharmacokinetic-modeling-to-optimize-caffeine-dosing-in/figures/fig_03.jpg)

![Patient-level comparison of PBPK-predicted caffeine exposure under real-life clinical dosing and a standardized dosing regimen in extremely preterm infants. Panels (A–C) ]({{ site.baseurl }}/assets/digests/2026-12-14-physiologically-based-pharmacokinetic-modeling-to-optimize-caffeine-dosing-in/figures/fig_04.jpg)

![Uncertainty analysis of the caffeine-specific GFR fraction. Observed versus PBPK-predicted caffeine concentrations for GFR fractions of 0.05 (A), 0.10 (B), 0.15 (C), and ]({{ site.baseurl }}/assets/digests/2026-12-14-physiologically-based-pharmacokinetic-modeling-to-optimize-caffeine-dosing-in/figures/fig_05.jpg)

![Cross-GA exposure harmonization using GA- and PNA-adapted maintenance dosing. Predicted caffeine plasma concentration–time profiles are shown for representative virtual n]({{ site.baseurl }}/assets/digests/2026-12-14-physiologically-based-pharmacokinetic-modeling-to-optimize-caffeine-dosing-in/figures/fig_06.jpg)
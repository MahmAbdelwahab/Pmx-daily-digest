---
layout: post
title: "Accelerating Drug Development Using Zebrafish Disease Models Supported by Pharmacokinetic-Pharmacodynamic Modeling as New Approach Methodology (NAM)."
date: 2026-12-01
authors: "Gabriel Forn-Cuní, Bart van Lieshout, Bjørn Koch, Cristina Villellas, Stijn van Asten, Dina Berlina, Ellen Lanckacker, Bart Stoops, Rob J. Vreeken, Dirk Roymans, Elke H.J. Krekels, J.G. Coen van Hasselt, Herman P. Spaink, Rob C. van Wijk"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70567"
paper_type: popk
tags: [popk, dose-response, regulatory]
excerpt_text: "The authors present a three-step zebrafish larva workflow (efficacy screening, internal exposure measurement, NLME PKPD modeling) as a NAM for anti-infective development, with bedaquiline and clarithromycin as case studies. Bedaquiline yielded a full exposure-response model ($EC_{50}$ 26.5 ug/mL, $E_{max}$ 1.09-1.37), whereas clarithromycin failed on internal exposure, which shows the false-negative risk of waterborne dosing. Of interest to pharmacometricians working on translational anti-infective PKPD, MIDD and 3Rs strategies."
pdf_path: "/assets/digests/2026-12-01-accelerating-drug-development-using-zebrafish-disease-models-supported-by/PMx_Accelerating_Drug_Development_Using_Zebr_20261201.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
The authors present a three-step zebrafish larva workflow (efficacy screening, internal exposure measurement, NLME PKPD modeling) as a NAM for anti-infective development, with bedaquiline and clarithromycin as case studies. Bedaquiline yielded a full exposure-response model ($EC_{50}$ 26.5 ug/mL, $E_{max}$ 1.09-1.37), whereas clarithromycin failed on internal exposure, which shows the false-negative risk of waterborne dosing. Of interest to pharmacometricians working on translational anti-infective PKPD, MIDD and 3Rs strategies.

---

### Executive Summary
The paper formalizes a staged zebrafish embryo/larva workflow for anti-infective PKPD: (1) MIC vs MTD and longitudinal fluorescence-based dose-ranging PD, (2) LC-MS quantification of internal drug amounts in larval homogenates over time and dose, and (3) sequential NLME PKPD modeling in NONMEM. For bedaquiline in M. marinum infection, a one-compartment larva model linked to a degrading medium compartment, with age-dependent (5 dpf) elimination and dose-correcting factors for measured vs nominal medium concentration, was combined with a delayed logistic growth model and an Emax drug effect on growth rate. The $E_{max}$ increased after 3 dpi. Estimated $EC_{50}$ was 26.5 ug/mL with $E_{max}$ of 1.09 (before 3 dpi) and 1.37 (after), and IIV was large on inoculum (CV 186.6%) and growth rate (CV 74.6%). Clarithromycin showed less than 0.1% internal-to-medium exposure and did not pass the exposure criterion. Intravenous injection nonetheless showed dose-dependent activity against M. marinum and M. avium, with no exposure-response derived. The authors argue that the workflow can deliver in vivo $EC_{50}/E_{max}$ in about 2 months, supporting prioritization and informing dose and design of confirmatory rodent studies, in line with recent FDA NAM positioning.

---

### Scientific Context & Motivation
Anti-mycobacterial drug development (TB and NTM) is slow, costly and heavily dependent on mouse studies, and regulators (FDA draft guidance on NAMs) now recognize non-mammalian models such as zebrafish larvae as possible contributors to nonclinical pharmacology packages. Zebrafish larvae offer in vivo throughput and imaging-based PD readouts, but most studies ignore PK and assume the internal concentration equals the medium concentration, which risks false negatives (poor uptake) and mis-estimated potency. Mouse PKPD has translated successfully to clinical outcomes for more than 10 anti-TB drugs, but a comparable quantitative, standardized pipeline for zebrafish was lacking. This study fills the gap by combining longitudinal individual-larva PD, homogenate-based PK with volume-normalized concentrations, and NLME modeling with explicit go/no-go criteria.

---

## ⚡ Methodological Snapshot
The workflow starts with MTD (OECD TG 236 FET) and MIC (EUCAST broth microdilution) comparisons, then dose-ranging PD in individually housed M. marinum-infected larvae (mWasabi fluorescence, QuantiFish) imaged longitudinally from treatment start at 3 dpf. PK is characterized in larval homogenates (LC-MS, washed to remove skin adhesion) and in the medium across 0.25-10X MIC doses with extra elimination experiments after transfer to drug-free medium. Sampling times were dense at 1X MIC and sparse at other doses.

Modeling was sequential: the PK model (medium with degradation and dose-correcting factors; larva compartment with first-order uptake and elimination; amounts converted to concentrations using measured larval volume) was fitted first, and its estimates were fixed for the PD model. PD used $\log_{10}$ fluorescence with additive error, log-normal IIV on inoculum and growth, and tested growth functions, linear/Emax/sigmoid drug effects and age-dependent changes via Eqs. 1-4. NONMEM 7.5.1 with FOCE-I, PsN, Pirana, R and vpc were used.

---

## 🏗️ Structural Model Breakdown
PK: medium amount decays by first-order degradation ($k_{10}$ 0.0189 /h) and is taken up into the larva ($k_{12}$ 0.000941 /h) after dose correction (DCF 0.299 for 1-10 uM, 0.216 for >10 uM); the larval compartment eliminates drug by $k_{21}$ (0.089 /h, increased by 0.122 /h at 5 dpf). Amounts are converted to concentrations using larval volume as the volume of distribution. Error: proportional for medium (0.381 $\sigma^2$), additive plus proportional for larval amounts (11.1 and 0.247 $\sigma^2$). PD: bacterial burden $B$ ($\log_{10}$ a.u.) follows logistic growth to carrying capacity $K$ (8.19) with growth rate $k_g$ 0.0853 /h after a 48 h delay, starting at inoculum $B_0$ 6.52 with IIV 186.6% CV and $k_g$ IIV 74.6% CV. Drug reduces growth via $EFF = E_{max} \cdot C/(C+EC_{50})$ with $E_{max}$ 1.09 (before 3 dpi) and 1.37 (after), $EC_{50}$ 26.5 ug/mL, and additive residual error (0.0443 $\sigma^2$) on $\log_{10}$ fluorescence (Figure 3, Table 1).

---

### Detailed Methodological Analysis

#### Modeling Approach
Sequential NLME PKPD. PK: medium compartment with first-order degradation ($k_{10}$) linked to a single larval compartment (uptake $k_{12}$, elimination $k_{21}$ with an increase at 5 dpf); dose-correcting factors for measured vs nominal medium concentrations (steps at >5 uM and >10 uM in text; Table 1 lists ranges 1-10 uM and >10 uM). PD: delayed logistic bacterial growth ($k_g$, $K$, $t_{delay}$, $B_0$) with $E_{max}$ effect on growth rate and an $E_{max}$ step increase after 3 dpi; $\log_{10}$ fluorescence observations. Software: NONMEM 7.5.1, PsN 5.3.1, Pirana 23.10.1, R 4.3.3, vpc 1.2.2.

#### Data Sources
Wild-type ABTL zebrafish larvae up to 5 dpf infected with M. marinum (and M. avium MAC101 for confirmatory PD), kept in 48-well plates. PD: 60 larvae, bedaquiline 0, 0.5, 1, 5, 10, 50 uM, longitudinal fluorescence at baseline, 24 and 48 h. PK: 45 medium measurements (0.5, 5, 50 uM) and 120 homogenates of 5 larvae each (0.5, 1, 5, 10, 50 uM), $n=3$ replicates per time point; time points 0-48 h (dense at 1X MIC) and 0-6 h washout. Clarithromycin: waterborne exposure measurement and intravenous injection (0.5 and 1.0 ng).

#### Estimation Methods
First-order conditional estimation with interaction (FOCE-I) in NONMEM. Log-normal IIV on PD parameters (inoculum, growth rate); additive error on $\log_{10}$ fluorescence (equivalent to exponential error on untransformed data); additive and proportional error for PK. Sequential PK-then-PD with fixed PK estimates.

#### Model Evaluation
Likelihood ratio test on OFV (chi-squared), RSE <50%, goodness-of-fit plots, VPCs with $n=500$ simulations (Figure 4, Figure S3), individual fits (Figure S4), residual diagnostics (Figure S5), and mechanistic plausibility. No bootstrap or external validation reported. Dose-response comparisons used Kruskal-Wallis with Dunn's post hoc test.

#### Covariate Analysis
Only age (dpf) was examined, as a stepwise, linear, exponential or power function (Eqs. 1-4) on PK and PD parameters, and also via an effect compartment or a time delay. Retained: increase in elimination rate at 5 dpf ($P=0.025$) and higher $E_{max}$ after 3 dpi ($P<0.01$); dose-correcting factors were also significant. Selection was by OFV, precision and plausibility.

---

### Statistical Rigor Assessment
The methods are standard and appropriate for NLME (FOCE-I, OFV tests, RSE <50%, VPC with 500 simulations). Repeated individual measurements allow IIV estimation. The sample is modest (60 larvae for PD, $n\geq 5$ per group), and precision of $E_{max}$ and $EC_{50}$ is limited (RSE 43-47%). Shrinkage is low for PK errors but 27-31% for growth IIV and PD residual error. Sigmoid $E_{max}$ was rejected for imprecision. Sensitivity analyses, bootstrap, or covariate uncertainty assessments are not reported; one replicate in the control group was omitted due to negligible growth. Group-level inoculum variability was not modeled and caused VPC shifts. Table 1 lists a unit label error for $t_{delay}$. Non-parametric tests are used for dose-response comparisons.

---

## 📊 Key Findings
Bedaquiline: no toxicity up to 50 uM (MIC 0.1 mg/L, i.e. >25-fold margin). PD analysis in 60 larvae across 0, 0.5, 1, 5, 10 and 50 uM showed delayed M. marinum growth and a clear dose-response once inoculum variability was accounted for. PK was characterized from 45 medium measurements and 120 homogenate samples ($n=5$ larvae each). Table 1 shows rapid but low-rate uptake ($k_{12}$ 0.000941 /h), larval elimination $k_{21}$ 0.089 /h increasing by 0.122 /h at 5 dpf, medium degradation $k_{10}$ 0.0189 /h, and DCFs of 0.299 (1-10 uM) and 0.216 (>10 uM) for the mismatch between nominal and measured medium concentrations. The PD model used delayed logistic growth ($k_g$ 0.0853 /h, delay 48 h, $K$ 8.19 $\log_{10}$ a.u., $B_0$ 6.52 $\log_{10}$ a.u.) with an $E_{max}$ drug effect on growth rate ($E_{max}$ 1.09 before 3 dpi and 1.37 after; $EC_{50}$ 26.5 ug/mL, RSE 47%), all with RSE below 50%. IIV was 186.6% CV on inoculum and 74.6% on growth rate. A sigmoid $E_{max}$ gave a statistically better fit but with unacceptable imprecision, so it was not retained. VPCs captured the data overall (Figure 4), though some dose groups had shifted prediction intervals owing to omitted dose-group-level inoculum variability. Clarithromycin: the MIC exceeded the MTD, internal exposure was <0.1% of medium (Figure S6) and apparent dose dependence may have reflected incomplete washing. It therefore failed the exposure criterion, but intravenous injection (0.5 and 1.0 ng) showed significant dose-dependent efficacy against M. marinum and M. avium MAC101 (Figure 5), illustrating false negatives from waterborne dosing. The authors report that the zebrafish $EC_{50}/E_{max}$ lie within 1-2 orders of magnitude of mammalian values.

---

## 💡 Clinical & Regulatory Implications
The paper is preclinical, but it supports MIDD and FDA NAM expectations by providing a rapid in vivo exposure-response (about 2 months) to prioritize compounds, set the dose range of confirmatory mouse studies, and reduce animal use. Translation would require MIC-based scaling for strain sensitivity, plasma protein binding, infection type and temperature, and cannot yet quantitatively predict human doses. The framework identifies drugs not evaluable by waterborne dosing (low uptake, e.g., clarithromycin) and recommends injection selectively. Potential regulatory use is as a supportive component of nonclinical pharmacology packages for a defined context of use, once validated.

---

### Strengths & Limitations

#### Strengths
- Explicit, staged workflow with go/no-go criteria (MIC vs MTD, efficacy, internal exposure) that is usable for compound prioritization
- Integration of internal exposure measurement rather than assuming medium = internal concentration, with a clear demonstration of the consequences (clarithromycin)
- Individual-larva longitudinal fluorescence PD with calibration to CFU gives rich repeated-measures data suited to NLME
- Sequential PK-then-PD NLME approach with sensible model-selection criteria (OFV, RSE <50%, GOF, VPC with 500 simulations, mechanistic plausibility)
- Covariate (age) effects on elimination and PD were tested with four alternative functional forms (Eqs. 1-4), reflecting developmental biology
- Two drugs and two mycobacterial species used to illustrate both pass and fail paths
- Dataset and model code deposited on Zenodo; transparent reporting of RSE and shrinkage

#### Limitations (Acknowledged by Authors)
- Internal exposure is total amount per larva in homogenate, converted to concentration assuming a volume of distribution equal to total larval volume; tissue distribution and accumulation at infection sites not resolved (volume assumption validated only for paracetamol and isoniazid)
- Short PK duration does not permit full metabolic maturation characterization
- Translational factors (protein binding, acute vs chronic infection, mycobacterial subpopulations, temperature differences, strain MIC) are not resolved
- Zebrafish lack lung architecture and adaptive immunity
- Waterborne dosing can give false negatives; injection has lower throughput
- Dose-group-level inoculum variability omitted from the final model, causing shifted VPC intervals
- High additive residual error for early internal exposure points at low doses
- Clarithromycin intravenous experiment covers only two dose levels and no exposure quantification, so no exposure-response

#### Limitations (Expert Review)
- No quantitative translation (e.g., scaling to mouse/human exposure-response with MIC-scaling or protein-binding correction) is demonstrated, so the claim of approximating rodent exposure-response rests on qualitative comparison within one to two orders of magnitude
- $EC_{50}$ of 26.5 ug/mL with RSE 47% is imprecise; the $EC_{50}$ is far above the MIC (0.1 mg/L), and the unit/concentration basis (total larval concentration) is not comparable to free plasma concentrations, which complicates interpretation
- $E_{max}$ above 1 (1.09 and 1.37) on a growth-rate-reduction parameterization implies net kill, but the PD fluorescence readout cannot separate bactericidal and bacteriostatic effects or dead-bacteria signal persistence
- The mechanistic basis of the larger $E_{max}$ after 3 dpi (immune maturation, drug accumulation, bacterial state) is empirical and confounded with the growth deceleration and with 5 dpf elimination change; identifiability is limited
- Single drug with modeling; validity of the workflow across physicochemical classes is untested, and sigmoidicity ($\gamma$) could not be supported
- Very large IIV in inoculum (186.6% CV) reflects injection variability and may impact the power of dose-response; no assessment of how sample size affects $EC_{50}$ precision
- Residual-error shrinkage for PD (31%) and IIV shrinkage may limit diagnostics; table lists a unit error ($t_{delay}$ in $h^{-1}$) and the PD model parameters were fixed from the PK sequentially without propagating PK uncertainty
- No external validation against mouse or clinical data for bedaquiline within the paper; the 2-month timeline is asserted rather than benchmarked
- Only experiments up to 5 dpf and waterborne exposure at low doses; the high dose (50 uM) correction factor suggests precipitation/solubility issues that limit the dose range

#### Generalizability
The workflow is likely generalizable to soluble, fluorescence-trackable anti-infectives with measurable uptake in larvae, particularly lipophilic small molecules, and is conceptually extendable to other pathogens. Quantitative parameter values ($EC_{50}$, $E_{max}$, elimination) are specific to the zebrafish larva, M. marinum, bedaquiline and developmental window of 3-5 dpf, and need mechanistic and empirical translational scaling before use in mammals or humans. Compounds with poor waterborne uptake need injection or other routes, which lowers throughput.

---

### Key Equations

**Stepwise covariate model**

{% raw %}
$$
P_i = \begin{cases} \theta_{pop}, & COV_i < COV_{ref} \\ \theta_{pop} + \theta_{cov}, & COV_i \geq COV_{ref} \end{cases}
$$
{% endraw %}

Equation 1: age (dpf) covariate with reference values of 4 or 5 dpf, applied as a step change in a parameter such as elimination rate or growth rate.

**Linear covariate model**

{% raw %}
$$
P_i = \theta_{pop} \left(1 + \theta_{cov} \left(COV_i - COV_{ref}\right)\right)
$$
{% endraw %}

Equation 2: linear change of a parameter with the covariate relative to the reference.

**Exponential covariate model**

{% raw %}
$$
P_i = \theta_{pop}   e^{\theta_{cov} \left(COV_i - COV_{ref}\right)}
$$
{% endraw %}

Equation 3: exponential relationship keeping the parameter positive.

**Power covariate model**

{% raw %}
$$
P_i = \theta_{pop} \left(\frac{COV_i}{COV_{ref}}\right)^{\theta_{cov}}
$$
{% endraw %}

Equation 4: power (allometric-type) relationship between covariate and parameter.

**Candidate bacterial growth functions**

{% raw %}
$$
GROWTH = k_g,   GROWTH = k_g \cdot \log\left(\frac{K}{B}\right),   GROWTH = k_g \cdot \left(1 - \frac{B}{K}\right)
$$
{% endraw %}

Exponential, Gompertz-type and logistic growth options tested; the final model used delayed logistic growth with carrying capacity $K$.

**Linear drug effect**

{% raw %}
$$
EFF = SLP \cdot C_{bdq}
$$
{% endraw %}

Linear concentration-effect relationship tested for bedaquiline concentration in larvae.

**Emax drug effect**

{% raw %}
$$
EFF = E_{max} \cdot \frac{C_{bdq}}{C_{bdq} + EC_{50}}
$$
{% endraw %}

Saturable effect used in the final model; $E_{max}$ is a proportional reduction of the growth rate.

**Sigmoid Emax drug effect**

{% raw %}
$$
EFF = E_{max}^{\gamma} \cdot \frac{C_{bdq}^{\gamma}}{C_{bdq}^{\gamma} + EC_{50}^{\gamma}}
$$
{% endraw %}

Sigmoid variant with steepness $\gamma$; improved fit statistically but gave unacceptable parameter imprecision, so it was not retained.

**Drug effect on net growth (multiplicative)**

{% raw %}
$$
\frac{dB}{dt} = GROWTH \cdot B \cdot \left(1 - EFF\right)
$$
{% endraw %}

Effect parameterized as proportional reduction in the growth rate constant (final model structure).

**Drug effect as additive kill term**

{% raw %}
$$
\frac{dB}{dt} = GROWTH \cdot B - EFF \cdot B
$$
{% endraw %}

Alternative parameterization with a first-order kill term, tested during model development.

**IIV CV% from log-normal variance**

{% raw %}
$$
CV\% = 100\% \cdot \sqrt{e^{\omega^2} - 1}
$$
{% endraw %}

Used to report inter-individual variability on inoculum size and growth rate.

---

### Figures & Tables

- **Figure 1**: Seven-step, three-pillar workflow: PD efficacy (MTD vs MIC), internal exposure by LC-MS, and PKPD modeling, with go/no-go criteria and re-entry via injection.
  - *Significance*: Central deliverable of the paper that defines the NAM workflow, criteria, and the escalation path for false-negative compounds.
- **Figure 2**: Bacterial burden over time by bedaquiline dose (a) and bedaquiline amount per larva, showing absorption (b), steady state (c) and elimination (d).
  - *Significance*: Shows delayed growth, dose-response, dose-dependent steady state, and biphasic elimination that drive the structural model.
- **Figure 3**: Schematic of the final PKPD model for bedaquiline in zebrafish larvae.
  - *Significance*: Summarizes the medium degradation, larval uptake/elimination, delayed logistic growth and Emax effect structure.
- **Figure 4**: VPCs (n=500) for PK (a) and PD (b).
  - *Significance*: Main evidence of model adequacy; also reveals dose-group shifts from unmodeled group-level inoculum variability.
- **Figure 5**: Fluorescence-based burden after intravenous clarithromycin (0.5 and 1.0 ng) vs PBS in M. marinum and M. avium MAC101.
  - *Significance*: Demonstrates bactericidal activity despite failed waterborne exposure, showing false-negative risk.
- **Table 1**: Final parameter estimates (RSE, shrinkage) for PK, covariate, PD and statistical parameters.
  - *Significance*: Core quantitative result: kinetic rate constants, DCFs, growth and delay parameters, Emax, EC50 and variability; all RSEs below 50%.

---

### Code & Reproducibility Assessment
A data availability statement indicates that the final dataset and NONMEM model code are deposited on Zenodo (10.5281/zenodo.23063496), which supports reproducibility. Software is specified (NONMEM 7.5.1, PsN 5.3.1, Pirana 23.10.1, R 4.3.3, vpc 1.2.2, QuantiFish), and estimation used FOCE-I. The full experimental protocols are in Data S1.

---

### Supplementary Materials
Supplementary figures (cpt70567-sup-0001-figures.pdf) include Figure S1 (fluorescence calibration to CFU), S2 (dose-dependent effect on M. avium burden), S3-S4 (additional VPCs and individual fits), S5 (goodness-of-fit plots) and S6 (negligible internal clarithromycin exposure). Data S1 holds detailed experimental methods (MIC, infection, LC-MS, stability).

---

### Future Directions
Prospectively validate the zebrafish-to-mouse/human scaling with additional anti-TB and NTM drugs, including quantitative comparisons of $EC_{50}$ and $E_{max}$ after MIC and protein-binding scaling. Develop blood or tissue sampling and imaging mass spectrometry to resolve the volume of distribution and distribution to infection sites. Extend the model to sigmoidicity, drug combinations (synergy/interaction models such as general pharmacodynamic interaction models), and host-directed therapies. Implement dose-group-level inoculum variability and propagate PK uncertainty (simultaneous PKPD fit) to improve VPCs. Build criteria and predictive rules for when to escalate to injection (physicochemical properties) and quantify exposure after injection to derive exposure-response for compounds like clarithromycin. Automate infection, imaging and sampling for higher throughput and benchmark the 2-month timeline.

---

### Expert Commentary
This paper is timely given regulatory NAM momentum, and its main contribution is procedural: the staged criteria and the insistence on internal exposure. The clarithromycin case is the most instructive element and is a strong example of the importance of PK in small-organism assays; a compound failing on exposure should be labeled not evaluable rather than inactive. Model-wise, the delayed logistic growth with an $E_{max}$ effect on the growth rate is reasonable, but identifiability is a concern ($EC_{50}$ RSE 47%, shrinkage 31% on residual error), and the covariate time dependence ($E_{max}$ change at 3 dpi, elimination change at 5 dpf) mixes drug and host maturation effects. Large inoculum IIV and the DCF steps suggest the experimental system is noisy and that solubility/stability at high concentrations drives the apparent concentration-effect relationship. For translation I would want to see free-drug-based exposure, comparison against the published mouse bedaquiline PKPD model, and an explicit uncertainty-propagating scaling approach. Teaching points: use of covariate functional forms (Eqs. 1-4) for maturation, sequential PK-PD approach, and normalization of amounts to concentrations via physical volume.

---

### Bottom Line
Zebrafish larvae with measured internal exposure and NLME PKPD modeling can give an in vivo exposure-response (here $EC_{50}$ 26.5 ug/mL, $E_{max}$ 1.09-1.37 for bedaquiline) in roughly two months, and the explicit exposure criterion prevents misclassifying poorly absorbed drugs like clarithromycin as inactive. Pharmacometricians should view this as a promising prioritization and design-informing NAM for confirmatory rodent studies, but not yet as a validated replacement: translation requires scaling factors (MIC, protein binding, free exposure) and prospective comparison with mammalian data. The practical lessons are to always measure internal exposure, correct for medium-concentration mismatch, and handle developmental changes in PK and PD explicitly.

---

### Fact-check corrections

[^fc-1]: **UNSUPPORTED** — original: “No bootstrap or external validation was reported.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-2]: **UNSUPPORTED** — original: “Only age (dpf) was examined as a covariate, using stepwise, linear, exponential or power functions, an effect compartment, or a time delay.” → correction: “age-dependent changes in PD were included in the model through either the inclusion of a stepwise decrease in the growth rate constant, a stepwise increase in the maximum effect, an effect compartment, or a timed delay in growth after inoculation (Eqs. 1-4)”
[^fc-3]: **UNSUPPORTED** — original: “Sensitivity analyses, bootstrap, and covariate uncertainty assessments are not reported.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-4]: **CONTRADICTED** — original: “Age effects on elimination and PD were tested with four alternative functional forms (Eqs. 1-4).” → correction: “age-dependent changes in PD were included in the model through either the inclusion of a stepwise decrease in the growth rate constant, a stepwise increase in the maximum effect, an effect compartment, or a timed delay in growth after inoculation (Eqs. 1-4).”
[^fc-5]: **CONTRADICTED** — original: “Experiments were limited to up to 5 dpf and waterborne exposure at low doses.” → correction: “Within the MTD assay using waterborne bedaquiline treatment of zebrafish, no toxicity was found up to the maximum concentration tested of 50 μM.”

---

## 📊 Figures

![Standardized and streamlined workflow to study anti-infectives pharmacokinetics (PK) and pharmacodynamics (PD) in zebrafish embryo/larva infection disease models. The fir]({{ site.baseurl }}/assets/digests/2026-12-01-accelerating-drug-development-using-zebrafish-disease-models-supported-by/figures/fig_01.jpg)

![Measured drug efficacy (top) and quantities of bedaquiline per zebrafish larvae (bottom) across different levels of exposure to bedaquiline in the medium during incubatio]({{ site.baseurl }}/assets/digests/2026-12-01-accelerating-drug-development-using-zebrafish-disease-models-supported-by/figures/fig_02.jpg)

![Final pharmacokinetic–pharmacodynamic model overview for bedaquiline in zebrafish larvae. Abbreviations and parameter descriptions are given in Table1.]({{ site.baseurl }}/assets/digests/2026-12-01-accelerating-drug-development-using-zebrafish-disease-models-supported-by/figures/fig_03.jpg)

![Visual predictive checks of simulations (n= 500) that were performed with the pharmacokinetic (a) and pharmacodynamic (b) model fits to produce predictions of the total i]({{ site.baseurl }}/assets/digests/2026-12-01-accelerating-drug-development-using-zebrafish-disease-models-supported-by/figures/fig_04.jpg)

![Clarithromycin is effective againstMycobacterium marinumandMycobacterium aviumMAC101 strains when intravenously injected. Integrated intensity of the fluorescence signal ]({{ site.baseurl }}/assets/digests/2026-12-01-accelerating-drug-development-using-zebrafish-disease-models-supported-by/figures/fig_05.jpg)
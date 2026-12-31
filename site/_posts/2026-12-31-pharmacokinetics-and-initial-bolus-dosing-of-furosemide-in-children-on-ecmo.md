---
layout: post
title: "Pharmacokinetics and Initial Bolus Dosing of Furosemide in Children on ECMO."
date: 2026-12-31
authors: "Hunt J. Porter, Green Danielle J., Whelan Aviva J., McKnite Autumn M., Chevalier Andrew, Anderson David J., Rower Joseph E., Imburgia Carina E., Stitt Gideon, Tarrell Ariel, Watt Kevin M."
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70370"
paper_type: popk
tags: [popk, pbpk, pediatrics]
excerpt_text: "In the circuits tested, the ex vivo data did not require a furosemide adsorption term, and pediatric PBPK simulations predicted that ECMO increased apparent distribution volume most in neonates and infants without materially changing total exposure or steady-state concentration. Pediatric intensivists and pharmacometricians should read this for the distinction between selecting a loading bolus and adjusting a maintenance infusion. The proposed boluses shortened the simulated time to near steady state, but faster diuresis and improved safety were not demonstrated."
pdf_path: "/assets/digests/2026-12-31-pharmacokinetics-and-initial-bolus-dosing-of-furosemide-in-children-on-ecmo/PMx_Pharmacokinetics_and_Initial_Bolus_Dosin_20261231.pdf"
retroactively_classified: false
---

**Content Source:** PMC Full Text

### Quick Take
In the circuits tested, the ex vivo data did not require a furosemide adsorption term, and pediatric PBPK simulations predicted that ECMO increased apparent distribution volume most in neonates and infants without materially changing total exposure or steady-state concentration. Pediatric intensivists and pharmacometricians should read this for the distinction between selecting a loading bolus and adjusting a maintenance infusion. The proposed boluses shortened the simulated time to near steady state, but faster diuresis and improved safety were not demonstrated.

---

### Executive Summary
This study combined blood-primed ECMO experiments, opportunistic plasma PK data from 10 children, and a pediatric PBPK model to separate circuit sequestration from the effect of added circulating volume. Red blood cell partitioning and transfer, without an adsorption term, adequately described the ex vivo circuit observations. The final clinical model had little aggregate directional bias (average fold error $1.02$), but prediction error was appreciable (absolute average fold error $1.67$). Simulations predicted an approximately $50\%$ increase in apparent distribution volume in neonates and $30\%$ in infants after a $1$ mg/kg bolus, with little change in AUC extrapolated to infinity or steady-state concentration. The principal contribution is a rationale for recalibrating the initial bolus, particularly in the youngest patients, without automatically increasing maintenance dosing for ECMO. The proposed doses are exposure-based candidates for prospective evaluation, not clinically validated regimens.

---

### Scientific Context & Motivation
ECMO can alter drug disposition through circuit prime, circuit adsorption, and extracorporeal clearance, while critical illness can independently alter distribution, protein binding, renal clearance, and diuretic response. A fall in plasma furosemide concentration in a blood-primed circuit does not establish drug loss: redistribution into red blood cells can produce the same observation. The parallel controls addressed that distinction. Clinically, the authors addressed a different gap: how to select a bolus that approaches the plateau expected from a planned infusion when no consensus therapeutic plasma concentration exists. They therefore matched exposure to common starting regimens rather than defining a therapeutic target.

---

## ⚡ Methodological Snapshot
The investigators dosed furosemide into human-blood-primed ECMO circuits and matched tube controls. They used the controls to estimate red blood cell partitioning and transfer, then tested whether the circuit concentration profiles could be described without adsorption. These estimates were transferred into an existing pediatric PBPK model, with an ECMO compartment added in parallel with the lung.

The model replayed each child's recorded IV dosing and compared predicted peripheral venous plasma concentrations with opportunistically collected samples. The investigators then simulated five cohorts of 1,000 virtual children each, with and without ECMO. They compared exposure after a $1$ mg/kg bolus and a $0.1$ mg/kg/h infusion and selected candidate loading boluses by minimizing the time for the population median to reach within $10\%$ of the predicted steady-state concentration.

---

## 🏗️ Structural Model Breakdown
The ex vivo control model represented plasma and red blood cells, with a red blood cell-to-plasma partition coefficient of $1.22$ and directional permeabilities of $3.36 \times 10^{-4}$ cm/min from plasma to red blood cells and $2.21 \times 10^{-4}$ cm/min in the reverse direction. It assumed negligible degradation and tube adsorption. The circuit model considered a surface-loss process but retained no adsorption term. The pediatric PBPK model inherited tissue distribution from an adult-derived model and represented renal elimination through UGT1A9-mediated metabolism, glomerular filtration, and tubular secretion via OAT3 and an active apical transport process; renal transporter ontogeny scaling was not included. In the ECMO extension, $80\%$ of modeled venous return was routed through the circuit and $20\%$ through the lungs, with arterial or venous return depending on VA or VV configuration. The circuit prime was represented as $300$ mL below the $10$ kg equipment threshold and $500$ mL for the larger setup. No extracorporeal adsorption or renal replacement clearance was included. The supplied text does not provide the full system of mass-balance equations.

---

### Detailed Methodological Analysis

#### Modeling Approach
Mechanistic PBPK modeling in Open Systems Pharmacology Suite versions 11 and 12. PK-Sim supplied the pediatric physiology and virtual populations, and MoBi implemented the ex vivo models and the ECMO circulation. The study was not a nonlinear mixed-effects PopPK analysis and did not fit a concentration–diuretic response model.

#### Data Sources
Five blood-primed circuit runs were initiated, with parallel tube controls and scheduled samples through $24$ h. The clinical data comprised 56 samples from 10 children aged 5 weeks to 9 years receiving clinician-directed IV furosemide at one center; 49 samples were quantifiable and included in model evaluation. The assay LLOQ was $0.1$ mg/L and reported assay precision was below $10\%$ CV. ECMO was predominantly VV, and no participant received continuous renal replacement therapy.

#### Estimation Methods
The red blood cell-to-plasma partition coefficient was estimated from the concentration ratio at apparent equilibration. Directional permeabilities were fitted to ex vivo plasma concentration–time profiles by Levenberg–Marquardt. A lognormal distribution was fitted to clinical hematocrit observations by maximum likelihood for virtual-population sampling. The clinical assessment used patient-specific simulations rather than estimating clinical random effects.

#### Model Evaluation
Ex vivo acceptance criteria were AFE $0.9$–$1.1$ and AAFE below $1.2$. The clinical criteria were AFE $0.7$–$1.3$ and AAFE at most $2.0$; metrics were calculated per patient and then averaged arithmetically. The investigators compared versions of the model before and after red blood cell reparameterization and addition of ECMO, examined a subset judged likely to be at infusion steady state, and conducted a local sensitivity analysis for $C_{max}$ and AUC. The reported sensitivity analysis identified plasma fraction unbound as an important driver; circuit flow had little influence within the modeled conditions.

#### Covariate Analysis
Age, sex, weight, height, hematocrit, albumin, and ECMO configuration informed individual simulations. Weight determined the circuit prime category. Literature-based fraction-unbound values of $0.03$ and $0.04$ were assigned at low albumin thresholds rather than measured in participants. There was no formal statistical covariate selection, modality comparison, or estimation of the independent effects of renal function and albumin. The albumin unit label in the supplied text should be checked against the source before implementing those thresholds.

---

### Statistical Rigor Assessment
The parallel controls and prespecified fold-error criteria were appropriate for model qualification, but adequacy of fit without adsorption is not an equivalence test that excludes small losses. The first ex vivo sample was omitted to allow mixing; an incorrectly prepared circuit run and an inadvertently low-dose control run were also excluded. Seven clinical concentrations below the LLOQ were omitted rather than evaluated with a censoring-aware method, so performance at low concentrations was not established. The 49 retained observations came from only 10 independent patients with heterogeneous dosing and sampling. Equal weighting of patient-level metrics limits domination by densely sampled patients, but an aggregate AFE near 1 can conceal patient-specific error, as illustrated by the AFE of $0.44$ in one child. Local sensitivity analysis identified influential inputs but did not propagate their uncertainty into dose selection. The reported hematocrit dispersion and narrow simulated percentile coverage are also difficult to reconcile as written and warrant checking against Figure S6 and the model files.

---

## 📊 Key Findings
The control model achieved AFE/AAFE of $1.00$/$1.03$, and the circuit model without adsorption achieved $0.99$/$1.14$. The final clinical ECMO model achieved $1.02$/$1.67$ overall and $0.98$/$1.32$ in observations judged likely to reflect infusion steady state. One child on VA ECMO after cardiac arrest had marked underprediction (AFE $0.44$); transient renal insufficiency was proposed, not established. After a simulated $1$ mg/kg bolus, ECMO increased median apparent volume by $50\%$ in neonates and $30\%$ in infants. In neonates, median AUC over the first $2$ and $6$ hours changed by less than $20\%$ and $10\%$, respectively; AUC extrapolated to infinity was essentially unchanged across age groups, as was infusion steady-state concentration. At $0.1$ mg/kg/h, calibrated loading brought population medians within $10\%$ of steady state in about $99$ minutes on average, versus $5.2$ hours with ECMO and $4.3$ hours without ECMO for infusion alone. Across the simulated regimens, the reported median reduction in time was $65\%$. Seven of 10 children were classified as achieving adequate diuresis on prescribed furosemide alone, but observed plasma concentrations did not reliably distinguish clinical responders.

---

## 💡 Clinical & Regulatory Implications
The simulations do not support changing maintenance infusion rates or routine standalone bolus doses solely because a patient is on ECMO under conditions similar to those modeled. They do support testing a different initial bolus when starting a continuous infusion in neonates and infants. At $0.1$ mg/kg/h, Table 2 lists $0.30$ versus $0.20$ mg/kg for neonates and $0.25$ versus $0.20$ mg/kg for infants, on versus off ECMO, with $0.20$ mg/kg regardless of ECMO for children aged 2 years and older. Figure 4 describes a $0.20$ mg/kg infant simulation; it should not be read as depicting the $0.25$ mg/kg ECMO-specific Table 2 dose. These values are intended to approach the plateau for the chosen infusion rate, not to establish a therapeutic concentration. They do not demonstrate better fluid removal, lower toxicity, or hemodynamic benefit and should not replace monitoring of fluid balance, blood pressure, electrolytes, and renal function. The findings do not establish dosing for severe hypoalbuminemia, acute kidney injury, or continuous renal replacement therapy, and no regulatory dosing change is established.

---

### Strengths & Limitations

#### Strengths
- Parallel blood controls made it possible to distinguish redistribution into red blood cells from apparent circuit loss.
- The study linked experimentally informed model parameters to a clinically relevant simulation question and replayed actual dosing histories for the patient-level evaluation.
- The analysis separated early exposure and time to near steady state from total exposure and steady-state concentration, clarifying why loading and maintenance decisions can differ.
- The authors reported a sensitivity analysis and a marked patient-level prediction failure rather than relying only on aggregate fold errors.

#### Limitations (Acknowledged by Authors)
- No neonates or adolescents were enrolled, and predictions for critically ill children not receiving ECMO were not directly evaluated in this study.
- The cohort was not powered to compare VA and VV ECMO or characterize PK in significant renal dysfunction.
- Ex vivo experiments used stabilized blood products, and circuit findings were based on the hardware tested.
- Neither unbound furosemide nor detailed efficacy and safety endpoints, such as urinary sodium excretion and hypokalemia, were measured; only one participant had severe hypoalbuminemia.
- A dedicated clinical trial is needed to confirm whether the proposed boluses improve outcomes.

#### Limitations (Expert Review)
- Plasma-only circuit fit does not quantify an upper bound on sequestration, and one Softline-coated oxygenator cannot establish equivalence between coatings.
- Optimizing the time for the population median to enter a concentration band does not ensure that individual patients remain in the band or avoid an early peak.
- The simple weight-based prime volumes and fixed flow split may not represent patient-specific effective circuit volume or circulation during evolving critical illness.
- The supplied text has inconsistencies that matter for reproduction: the bolus search increment is labeled in rate units, Figure 4 and Table 2 differ for the infant bolus, and the clinical fold-error table citations vary across sections.

#### Generalizability
The clinical PK assessment is most applicable to patients resembling the single-center cohort, particularly infants and younger children on comparable hardware, predominantly VV ECMO, and without renal replacement therapy. Neonatal and adolescent dose estimates, non-ECMO critical illness, alternative circuit materials, and substantial disturbances in renal function or protein binding are extrapolations.

---

### Key Equations

**Average fold error (Equation 1)**

{% raw %}
$$
\mathrm{AFE} = 10^{\frac{1}{N}\sum_{i=1}^{N}\log_{10}\left(\frac{\mathrm{predicted}_i}{\mathrm{observed}_i}\right)}
$$
{% endraw %}

This geometric mean of predicted-to-observed ratios measures directional bias. Values below 1 indicate underprediction and values above 1 indicate overprediction.

**Absolute average fold error (Equation 2)**

{% raw %}
$$
\mathrm{AAFE} = 10^{\frac{1}{N}\sum_{i=1}^{N}\left|\log_{10}\left(\frac{\mathrm{predicted}_i}{\mathrm{observed}_i}\right)\right|}
$$
{% endraw %}

This metric measures the magnitude of multiplicative error regardless of direction. The supplied extraction renders both equations identically; absolute-value bars are restored to match the stated AAFE definition.

---

### Figures & Tables

- **Figure 1**: Workflow linking ex vivo experiments, pediatric PBPK development, clinical PK evaluation, and dosing simulations.
  - *Significance*: Distinguishes how the model was parameterized, evaluated, and then used for extrapolation.
- **Figure 2**: Ex vivo model concept and fit, clinical ECMO model structure, and a representative observed-versus-predicted profile for Patient 3.
  - *Significance*: Shows how red blood cell redistribution informed the clinical model and why an adsorption term was not retained.
- **Figure 3**: Simulated profiles after a $1$ mg/kg IV bolus in neonates and adolescents, with apparent volume and $6$-hour AUC across age groups.
  - *Significance*: Shows that ECMO changes apparent distribution most in the youngest children while producing smaller differences in short-window exposure.
- **Figure 4**: Simulated profiles at $0.1$ mg/kg/h with and without an initial bolus in the three youngest age cohorts, including median and 5th–95th percentile bands.
  - *Significance*: Illustrates faster approach to the infusion plateau; the infant dose in the caption differs from the ECMO-specific dose in Table 2.
- **Table 1**: Demographics, albumin, hematocrit, creatinine, and ECMO modality for the 10 clinical participants.
  - *Significance*: Defines the clinical population used for model evaluation and shows the limited representation of exclusive VA ECMO and severe hypoalbuminemia.
- **Table 2**: Simulated candidate initial boluses by age and infusion rate, with separate ECMO entries for neonates and infants.
  - *Significance*: Provides the proposed doses to test and shows where ECMO changed the selected bolus.
- **Figure S1**: Individual ex vivo control and circuit observed-versus-predicted plots.
  - *Significance*: Shows between-run variability that can be obscured in the averaged Figure 2 profiles.
- **Figure S2**: Circuit age at PK sampling and timing of furosemide initiation relative to ECMO initiation.
  - *Significance*: Describes the timing over which the clinical concentration data inform model performance.
- **Figure S3**: Distribution of measured clinical plasma concentrations.
  - *Significance*: Shows the observed exposure range covered by the opportunistic study.
- **Figure S4**: Concentrations judged by simulation to be near steady state plotted against infusion rate.
  - *Significance*: Supports interpretation of an infusion subset whose steady-state status was inferred rather than confirmed by the sampling design.
- **Figure S5**: Patient-level clinical simulation results, including ECMO modality transitions referenced in the text.
  - *Significance*: Provides context for individual prediction performance during heterogeneous dosing and support.
- **Figure S6**: Observed and simulated hematocrit distributions used to represent critically ill children.
  - *Significance*: Documents a distributional input that affects blood partitioning and is important for reproducing the virtual cohorts.
- **Figure S7**: Observed-versus-predicted clinical concentrations for optimized models with and without the ECMO compartment.
  - *Significance*: Allows comparison of prediction error before and after adding ECMO to the optimized pediatric model.
- **Figure S8**: Local sensitivity of $C_{max}$ and AUC to model parameters, including plasma fraction unbound.
  - *Significance*: Identifies protein binding as an important uncertainty for extrapolation to severe hypoalbuminemia.
- **Figure S9**: Simulated early and extrapolated total AUC comparisons with and without ECMO.
  - *Significance*: Separates modest changes in early exposure from the near absence of change in total exposure.
- **Figure S10**: Time to approach steady state across age groups and infusion scenarios, with and without loading.
  - *Significance*: Supports the main claim that the calibrated bolus shortens time to the simulated plateau.
- **Table S1**: Circuit run conditions and ex vivo circuit concentration data, including oxygenator coatings.
  - *Significance*: Defines the hardware and experimental conditions to which the negative adsorption finding applies.
- **Table S2**: Ex vivo control plasma concentrations, including the control run excluded for an inadvertently low dose.
  - *Significance*: Documents data and exclusions behind the red blood cell partitioning analysis.
- **Table S3**: Furosemide PBPK parameters according to the Methods; also cited for clinical fold-error results in the Results.
  - *Significance*: The source supplement is needed to verify parameterization and resolve the conflicting citations.
- **Table S4**: Clinical model performance, including patient-level prediction error and the AFE of $0.44$ for Patient 8.
  - *Significance*: Shows a clinically relevant underprediction that the overall AFE obscures.
- **Table S5**: Supplementary comparison of pediatric PBPK model versions, as cited in the Methods and Discussion.
  - *Significance*: Helps assess the incremental contribution of updated red blood cell parameters and the ECMO compartment.

---

### Code & Reproducibility Assessment
The authors report that open-access Open Systems Pharmacology model files accompany the article and that individual administration histories are embedded in the supplementary PK-Sim files. The manuscript also refers to tabulated ex vivo concentrations and model parameters. The supplied extraction did not include these files, so their contents, the availability of complete clinical concentration data and simulation scripts, and end-to-end reproducibility could not be verified.

---

### Supplementary Materials
The article cites Figure S1 through Figure S10 and Table S1 through Table S5, along with additional assay details and PBPK project files. The references cover experimental profiles and exclusions, clinical sampling and diagnostics, model parameters, sensitivity analysis, and further dosing simulations. The extraction reported zero supplementary materials despite these manuscript citations; descriptions are therefore based on the main text, not direct inspection.

---

### Future Directions
Prospectively compare the calibrated bolus with infusion alone and current loading practice, prioritizing neonates and infants on ECMO. Measure urine output, urinary sodium excretion, fluid balance, electrolyte disturbances, and hemodynamics rather than using time to near steady state as the sole endpoint. Collect paired total and unbound concentrations and better characterize renal function, including acute kidney injury and renal replacement therapy. Evaluate external prediction performance across centers and circuit configurations, assess VA versus VV after accounting for renal and cardiac status, and quantify how uncertainty in protein binding, kidney function, and circuit volume changes individual loading-dose predictions.

---

### Expert Commentary
A larger apparent distribution volume can change the bolus needed to approach an infusion plateau without implying greater clearance or a need for a higher maintenance rate. This study illustrates that distinction well, and its ex vivo controls show why plasma disappearance alone is a weak basis for adding a circuit-loss term. The clinical translation requires more caution: total plasma concentration is not a direct measure of furosemide delivery to its luminal site of action or of natriuresis. In a patient with changing kidney function or albumin, matching the modeled total plasma plateau may not reproduce either tubular exposure or diuretic response. The next decision-relevant test is whether loading improves early fluid removal without increasing hemodynamic or electrolyte harm.

---

### Bottom Line
For the ECMO hardware and clinical conditions studied, the results point to a change in furosemide distribution rather than a meaningful change in overall exposure. There is no model-based rationale for a routine ECMO-specific maintenance increase, but an age- and infusion-rate-specific loading bolus may shorten the approach to steady state, especially in neonates and infants. Treat Table 2 as a set of trial-ready dosing hypotheses, not a bedside protocol.

---

### Fact-check findings

- **Unsupported** — Checker-extracted assertion: The PMx Weekly Digest is dated December 31, 2026&#46;
- **Unsupported** — Checker-extracted assertion: The digest identifies PMC Full Text as its content source&#46;
- **Unsupported** — Checker-extracted assertion: The digest classifies the furosemide ECMO paper as POPK underscore PKPD&#46;
- **Unsupported** — Checker-extracted assertion: The digest flags the albumin unit label for source verification before implementing the thresholds&#46;
- **Unsupported** — Checker-extracted assertion: The findings do not establish a regulatory furosemide dosing change&#46;
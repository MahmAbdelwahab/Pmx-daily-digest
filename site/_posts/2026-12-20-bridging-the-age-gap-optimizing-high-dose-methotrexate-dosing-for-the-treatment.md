---
layout: post
title: "Bridging the Age Gap: Optimizing High-Dose Methotrexate Dosing for the Treatment of Infant and Pediatric Acute Lymphoblastic Leukemia Using Physiology-Based Pharmacokinetic Modeling."
date: 2026-12-20
authors: "Tirsa de Kluis, Inge M. van der Sluis, Tom Roos, Alwin D. R. Huitema, Saskia N. de Wildt, Meta H. M. Diekstra, Rick Greupink"
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70383"
paper_type: popk
tags: [popk, pediatrics, oncology]
excerpt_text: "Pediatric oncology pharmacometricians and clinical pharmacologists should read this study for a mechanistic assessment of the empirical age-based dose reductions used for high-dose methotrexate in infant acute lymphoblastic leukemia (ALL). The model supports the plausibility of the revised regimen, but it overpredicted infant exposure in the small PK cohort and underestimated clinical variability, limiting confidence in individual target attainment."
pdf_path: "/assets/digests/2026-12-20-bridging-the-age-gap-optimizing-high-dose-methotrexate-dosing-for-the-treatment/PMx_Bridging_the_Age_Gap_Optimizing_HighDose_20261220.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
Pediatric oncology pharmacometricians and clinical pharmacologists should read this study for a mechanistic assessment of the empirical age-based dose reductions used for high-dose methotrexate in infant acute lymphoblastic leukemia (ALL). The model supports the plausibility of the revised regimen, but it overpredicted infant exposure in the small PK cohort and underestimated clinical variability, limiting confidence in individual target attainment.

---

### Executive Summary
De Kluis and colleagues developed a whole-body physiologically based pharmacokinetic (PBPK) model of high-dose methotrexate, calibrated it in adults, and evaluated its transfer to children and infants. The model combined mechanistic renal secretion with a simplified intracellular retention compartment; reducing effective uptake into that compartment improved infant predictions without establishing the underlying mechanism. Under the revised Interfant-21 regimen, most simulated infants exceeded exploratory exposure thresholds and remained below the protocol's 48-hour leucovorin rescue threshold. However, infant PK data showed threefold overprediction of AUC, and the separate therapeutic drug monitoring (TDM) cohort could not evaluate AUC. The study provides a quantitative rationale for the existing dose reductions, not validation of efficacy, safety, or an optimal dose.

---

### Scientific Context & Motivation
Infant ALL protocols reduce body surface area (BSA)-based methotrexate doses empirically, even though renal filtration, tubular secretion, and cellular transport mature at different rates and are not directly captured by BSA. The study asks whether reduced doses preserve plasma exposure relative to children receiving a full dose while limiting concentrations late enough to affect leucovorin rescue. Its key distinction is between early or cumulative exposure, used here as an exploratory efficacy surrogate, and the 48-hour concentration, which has a direct role in protocol-based monitoring but is not itself a measured toxicity outcome.

---

## ⚡ Methodological Snapshot
The authors adapted the Simcyp v23 methotrexate library model in adults by adding a transporter-mediated intracellular retention compartment, a mechanistic kidney model, and a clearance term for metabolism to 7-hydroxymethotrexate. They calibrated the distribution component against adult PK profiles, transferred the model to the Simcyp pediatric population without further adjustment, and reduced effective intracellular uptake for infants after local sensitivity analyses.

Model evaluation combined concentration–time overlays and predicted-to-observed median ratios in 32 patients with PK data, followed by comparisons with TDM data from 590 children and seven infants. The final models simulated initial and revised Interfant-21 regimens, comparing infant AUC, end-of-infusion concentration, and 48-hour concentration against both a simulated pediatric reference distribution and prespecified concentration or exposure thresholds.

---

## 🏗️ Structural Model Breakdown
The whole-body model retained the Simcyp tissue framework and replaced part of the residual compartment with an additional organ representing net intracellular uptake and retention, preserving total body volume and weight. The reported uptake and efflux clearance inputs were $10{,}000$ and $1{,}000$ $\mu$L/min, respectively, in the adult model; the pediatric model retained those inputs with Simcyp size scaling, and the infant uptake input was reduced to $4{,}000$ $\mu$L/min. This compartment did not explicitly track polyglutamated methotrexate. The kidney model represented glomerular filtration and active tubular secretion, with OAT3 and the reduced folate carrier (RFC) on the basolateral uptake side and MRP2, MRP4, and BCRP on the apical efflux side. Transporter affinities came from literature where available; transporter capacities and BCRP affinity were inferred from qualitative reports. Metabolism to 7-hydroxymethotrexate was represented by an added systemic clearance term set to $10\%$ of adult renal clearance rather than an explicit parent–metabolite model. No mechanistic efficacy or toxicity model was fitted.

---

### Detailed Methodological Analysis

#### Modeling Approach
Sequential adult-to-child-to-infant whole-body PBPK development in Simcyp v23, starting from its methotrexate library compound file. Analyses of model output used Excel and R 4.4.1.

#### Data Sources
Adult PK data comprised 249 concentrations from 22 patients aged 40–77 years with malignant pleural mesothelioma receiving $3$ g over $3$ hours. PINOCCHIO contributed 32 concentrations from six children receiving either $3$ g/m² over $3$ hours or $5$ g/m² over $24$ hours. PINOCCHIO and PATIO supplied 21 PK concentrations from four infants aged 0.6–0.9 years with mixed diagnoses, including two with ALL. Separate ALL TDM cohorts came from ALL-11 (590 children) and Interfant-06 (seven infants); those samples supported endpoint comparisons around 24 and 48 hours, not AUC evaluation.

#### Estimation Methods
Development used literature and library inputs, calibration of intracellular transport clearances against concentration–time data, and local sensitivity analysis to guide the infant adjustment. A formal likelihood-based estimation method and uncertainty intervals for the calibrated clearance inputs were not reported.

#### Model Evaluation
The authors compared concentration–time overlays and endpoint medians over windows matched to available observations. The prespecified acceptance criterion was a predicted-to-observed median ratio greater than 0.5 and no greater than 2. TDM data provided a separate check of end-of-infusion and late concentrations; sparse sampling required proxy times or broadened sampling windows in some PK comparisons.

#### Covariate Analysis
Age and body size entered through Simcyp physiology and maturation functions. Local sensitivity analyses explored intracellular uptake and additional reductions in renal RFC or OAT3 activity. The infant uptake parameter was a group-level adjustment, not an estimated continuous ontogeny function. No formal clinical covariate model was reported.

---

### Statistical Rigor Assessment
The staged evaluation and separate TDM cohorts are appropriate for a mechanistic analysis with scarce infant data, but a twofold median criterion does not establish precision around clinical thresholds or adequate prediction of distribution tails. Repeated treatment occasions were treated as independent, and patients with concentrations still quantifiable after 70 hours were excluded; that exclusion suits the study's focus on typical physiology but limits inference about delayed elimination. Local sensitivity analyses addressed selected mechanisms and infusion duration, not joint parameter uncertainty. No formal missing-data analysis is described in the supplied text, and several endpoint comparisons relied on time windows rather than nominal sampling times. The infant TDM count differs between Table 1 and the methods narrative (25 versus 21 concentrations from seven patients), and some displayed medians in Table 2 do not reproduce the printed ratios from the rounded values. The digest therefore uses the ratios as reported and does not treat small differences between ratios as meaningful.

---

## 📊 Key Findings
All adult and pediatric PK endpoint medians met the prespecified twofold criterion, but clinical variability was underpredicted. After reducing the infant intracellular uptake input, predicted-to-observed ratios in the infant PK cohort were $3.0$ for AUC, $3.8$ for end-of-infusion concentration, and $0.9$ for the 48-hour endpoint (Table 2). Infant TDM ratios were $1.9$ and $0.6$ for end-of-infusion and late concentrations, respectively; AUC was not evaluable. In revised-regimen simulations, infants aged $\leq 6$ months at two-thirds dose and those aged $>6$ months at three-quarters dose were predicted to exceed $1{,}575$ $\mu$M·h AUC in $85\%$ of each group, exceed $65$ $\mu$M at end of infusion in $83\%$ and $80\%$, and remain below $0.2$ $\mu$M at 48 hours in $87\%$ and $84\%$, respectively (Figure 5). Only $72\%$ and $62\%$, respectively, exceeded the lower quartile of simulated pediatric AUC. Under the initial regimen, $70\%$ of infants aged $>6$ months receiving the full dose were predicted to remain below the 48-hour rescue threshold.

---

## 💡 Clinical & Regulatory Implications
The results support the pharmacokinetic plausibility of the revised Interfant-21 dose fractions but do not justify changing an individual dose, relaxing TDM, or replacing measured concentrations with simulations for leucovorin rescue decisions. The $0.2$ $\mu$M threshold at 48 hours is a protocol-based marker for continuation of rescue, not proof that concentrations below it preclude toxicity. For regulatory or protocol review, this model is best considered supportive evidence for pediatric dose bridging; a dosing or labeling change would require stronger infant PK and exposure–response evidence.

---

### Strengths & Limitations

#### Strengths
- Sequential development made it clear which structural changes were retained across age groups and which required infant-specific calibration.
- Evaluation against a separate TDM dataset added an important check beyond the PK profiles used in model development.
- The study separated a protocol-relevant rescue threshold from exploratory efficacy thresholds and contextualized infant simulations against a pediatric comparator.

#### Limitations (Acknowledged by Authors)
- The intracellular compartment approximates retention without directly modeling tissue-specific uptake, polyglutamation, or efflux.
- The model underpredicted observed variability; infusion duration, sample timing, diagnosis, and co-treatment may contribute to that variability.
- Infant efficacy surrogates were overpredicted in the PK cohort, the efficacy thresholds came from a single publication, and the pediatric simulated interquartile range is not a validated clinical target.

#### Limitations (Expert Review)
- Four infants aged 0.6–0.9 years informed the PK calibration, leaving the youngest simulated age groups outside the calibration age range.
- Plasma data and local sensitivity analyses cannot reliably distinguish altered cellular uptake from other explanations for the distribution profile; the fitted uptake input should not be interpreted as a measured transporter activity.
- Exclusion of clearly delayed eliminators and underprediction of variability make the model unsuitable for quantifying the extreme tail of delayed clearance from this analysis alone.

#### Generalizability
The conclusions apply most directly to protocol-like 24-hour intravenous regimens and patients resembling the evaluated cohorts. Extrapolation to the youngest infants, markedly impaired or acutely changing renal function, different infusion schedules, or treatment contexts with different co-medications remains uncertain.

---

### Key Equations

**Predicted-to-observed median ratio**

{% raw %}
$$
R = \frac{\mathrm{median}_{\mathrm{predicted}}}{\mathrm{median}_{\mathrm{observed}}}
$$
{% endraw %}

The authors used this ratio to compare model predictions and observed values for each PK endpoint over matched time windows. The three extracted entries are duplicate renderings of this equation.

---

### Figures & Tables

- **Figure 1**: Workflow for adult, pediatric, and infant model development, evaluation, and regimen simulation.
  - *Significance*: Distinguishes model calibration and age-group transfer from the subsequent TDM comparisons.
- **Figure 2**: Adult concentration–time profiles after a fixed 3 g infusion over 3 hours, before and after model adjustment.
  - *Significance*: Shows how the adjusted model better reproduces the observed multiphasic profile.
- **Figure 3**: Pediatric concentration–time overlays for the 3-hour and 24-hour regimens, with TDM boxplots for the 24-hour regimen.
  - *Significance*: Shows the transfer of the adult-calibrated structure to children and the spread of concentrations at monitoring time points.
- **Figure 4**: Infant 24-hour infusion predictions before and after reducing intracellular uptake, with a separate TDM comparison.
  - *Significance*: Shows that the uptake adjustment improves the profile without fully resolving the early exposure bias seen in the infant PK cohort.
- **Figure 5**: Simulated infant AUC, end-of-infusion concentrations, and 48-hour concentrations under initial and revised Interfant-21 dosing, alongside pediatric simulations and prespecified thresholds.
  - *Significance*: Shows the trade-off between attaining exploratory exposure targets and reducing late concentrations, and how conclusions depend on the chosen comparator.
- **Table 1**: Clinical PK and TDM datasets, dosing regimens, diagnoses, patient counts, and sampling windows.
  - *Significance*: Makes the evidence imbalance explicit: the pediatric TDM cohort is large, but infant PK data are sparse and cover a narrow age range.
- **Table 2**: Observed and predicted endpoint medians, interquartile ranges, median ratios, and timing footnotes.
  - *Significance*: Quantifies the infant PK exposure bias despite better agreement for late concentrations and identifies where timing proxies were used.
- **Table S1**: Methotrexate library and adjusted model inputs, as referenced in the main text.
  - *Significance*: Helps distinguish inherited Simcyp inputs from study-specific changes.
- **Table S2**: Renal transporter parameter information, as referenced in the main text.
  - *Significance*: Documents inputs for the renal secretion component, including parameters inferred from qualitative information.
- **Figure S1**: Adult intracellular distribution calibration, as cited in the methods.
  - *Significance*: Provides supporting evidence for the effective uptake and efflux settings used to reproduce the adult profile.
- **Figure S2**: Infant intracellular uptake sensitivity, as cited in the methods.
  - *Significance*: Supports the choice of a lower infant uptake input while not establishing a specific biological mechanism.
- **Figure S3**: Sensitivity to additional reductions in renal RFC or OAT3 activity, as described in the discussion.
  - *Significance*: Shows why further reduction of these renal transport activities was not selected as the explanation for the infant profile.
- **Figure S4**: Infant sensitivity scenario comparing a 23-hour infusion with the nominal 24-hour regimen, as described in the discussion.
  - *Significance*: Illustrates how small infusion-timing deviations can materially affect apparent exposure bias.

---

### Supplementary Materials
One supplementary Word document (psp470383-sup-0001-supinfo.docx) is listed, but its full contents were not supplied. The main text identifies two parameter tables and four figures covering calibration and sensitivity analyses. No executable model, analysis scripts, or patient-level datasets were identified in the supplied material; exact reproduction would require the relevant Simcyp files and study data.

---

### Future Directions
Prioritize prospective PK sampling in younger infants, with actual infusion and draw times, repeated courses, renal function, albumin, and co-treatment recorded. Evaluate whether a continuous maturation function for net intracellular uptake improves predictions over a single infant adjustment, and propagate competing structural and parameter assumptions into target-attainment uncertainty. Validate late-concentration predictions in a cohort that includes delayed elimination, and test whether proposed plasma efficacy thresholds predict outcomes specifically in infant ALL.

---

### Expert Commentary
A useful teaching point is that a PBPK model can reproduce multiphasic plasma kinetics without identifying the tissue process responsible. The added compartment is a reasonable way to represent otherwise unexplained retention, but its fitted transport clearance is an effective parameter, not direct evidence of transporter ontogeny. For decision-making, the strongest comparison is the late concentration, because it was observed and links to an existing monitoring action. The weakest is infant AUC target attainment: the model overpredicted AUC in the PK cohort, and sparse TDM cannot resolve that discrepancy. A twofold median check is a useful screen, but it is not enough when the decision depends on the fraction crossing a fixed threshold.

---

### Bottom Line
The study gives practicing pharmacometricians a defensible PBPK rationale for the empirical Interfant-21 dose reductions, particularly as a comparison of regimens under typical physiology. Treat the predicted attainment percentages as scenario estimates, not evidence of clinical equivalence or individual safety: infant AUC was overpredicted, variability was underrepresented, and the youngest simulated infants were outside the PK calibration age range. Protocol-based monitoring and measured methotrexate concentrations remain central to rescue decisions.

---

### Fact-check corrections

[^fc-1]: **CONTRADICTED** — original: “The 48-hour methotrexate concentration was not a measured toxicity outcome in the study.” → correction: “For the infant PBPK model, the PK end point for toxicity was well described but the efficacy end points were overpredicted based on comparisons with clinical PK data.”

---

## 📊 Figures

![Overview of the workflow for development and evaluation of the whole-body PBPK model for HD-MTX.]({{ site.baseurl }}/assets/digests/2026-12-20-bridging-the-age-gap-optimizing-high-dose-methotrexate-dosing-for-the-treatment/figures/fig_01.jpg)

![Prediction of the adult PBPK model (green line) of the HD-MTX plasma concentration in μM (y-axis, log-scale) after a 3-hour infusion of a fixed dose of 3 g over time afte]({{ site.baseurl }}/assets/digests/2026-12-20-bridging-the-age-gap-optimizing-high-dose-methotrexate-dosing-for-the-treatment/figures/fig_02.jpg)

![Prediction of the pediatric PBPK model (green line) of the HD-MTX plasma concentration in μM (y-axis, log-scale) after (A) a 3-hour infusion of 3 g/m2; and (B) a 24-hour ]({{ site.baseurl }}/assets/digests/2026-12-20-bridging-the-age-gap-optimizing-high-dose-methotrexate-dosing-for-the-treatment/figures/fig_03.jpg)

![Prediction of the infant PBPK model (green line) of the HD-MTX plasma concentration in μM (y-axis, log-scale) after a 24-h infusion of 5 g/m2, starting with a loading dos]({{ site.baseurl }}/assets/digests/2026-12-20-bridging-the-age-gap-optimizing-high-dose-methotrexate-dosing-for-the-treatment/figures/fig_04.jpg)

![Predictions of PK end points for efficacy and toxicity using the infant PBPK model compared to the predictions of the pediatric PBPK model and literature derived exposure]({{ site.baseurl }}/assets/digests/2026-12-20-bridging-the-age-gap-optimizing-high-dose-methotrexate-dosing-for-the-treatment/figures/fig_05.jpg)
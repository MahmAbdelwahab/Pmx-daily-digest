---
layout: post
title: "Pharmacokinetics of Rifapentine and Desacetyl Rifapentine in Maternal Plasma and Breast Milk & Infant Cord Blood and Plasma: A Model-Based Analysis of Mother-Infant Pairs for Tuberculosis Prevention."
date: 2026-11-30
authors: "Priya Jayachandran, Jyoti S. Mathad, Nan Zhang, Paula Britto, Lubbe Wiesner, Grace Montepiedra, Jennifer Norman, Ellen Townley, Sarah Bradford, Sandesh Patil, Stephanie Popson, Tsungai Chipato, Vanessa Rouzier, Deborah Langat, Amphan Chalermchockcharoentkit, Amita Gupta, Kelly E. Dooley, Radojka Savic"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70479"
paper_type: popk
tags: [popk]
excerpt_text: "Using IMPAACT 2001 data, the authors extend a maternal plasma PopPK model of rifapentine (RPT) and desacetyl rifapentine (desRPT) with biophase (effect) compartments for breast milk. They estimate very low milk-to-plasma ratios (0.0236 and 0.0411) with rapid equilibration, and compare infant cord blood and plasma concentrations with simulated maternal plasma. Worth reading for lactation/placental-transfer modeling with sparse samples and for 3HP use in pregnancy and postpartum. Be critical of the infant-exposure conclusions: the infant data are very sparse and plasma concentrations are not trivial."
pdf_path: "/assets/digests/2026-11-30-pharmacokinetics-of-rifapentine-and-desacetyl-rifapentine-in-maternal-plasma/PMx_Pharmacokinetics_of_Rifapentine_and_Desa_20261130.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
Using IMPAACT 2001 data, the authors extend a maternal plasma PopPK model of rifapentine (RPT) and desacetyl rifapentine (desRPT) with biophase (effect) compartments for breast milk. They estimate very low milk-to-plasma ratios (0.0236 and 0.0411) with rapid equilibration, and compare infant cord blood and plasma concentrations with simulated maternal plasma. Worth reading for lactation/placental-transfer modeling with sparse samples and for 3HP use in pregnancy and postpartum. Be critical of the infant-exposure conclusions: the infant data are very sparse and plasma concentrations are not trivial.

---

### Executive Summary
IMPAACT 2001 was the first trial of once-weekly isoniazid plus rifapentine (3HP) in pregnant and postpartum women, with or without HIV. This secondary analysis adds the first PK data on RPT and desRPT in breast milk, infant cord blood and infant plasma. Maternal plasma parameters were fixed from the earlier model. Breast milk was linked to plasma through first-order effect compartments, estimating the entry rate constants ($1.22/h$ for RPT, $1.58/h$ for desRPT, giving equilibration half-lives of 0.568 h and 0.439 h) and milk-to-plasma ratios (0.0236 and 0.0411). HIV status did not affect the ratio. A conservative relative infant dose (RID) calculation from the maximum observed milk concentration ($1.18$ $\mu g/mL$) gives about 1.6% of the maternal weight-adjusted dose, well under the 10% benchmark, and a maximum ingested amount of about 1 mg/day. Infant data were too sparse for a joint model, so the authors simulated each mother's plasma profile after her last pre-delivery dose. Median infant:maternal ratios at the infant sampling time were 0.280 (cord blood) and 0.612 (plasma) for RPT, and 0.493 and 1.83 for desRPT. The authors conclude that 3HP in pregnancy or lactation gives low, likely not clinically significant infant exposure. The milk conclusion is well supported. The transplacental conclusion rests on 5-8 infants, a non-model-based ratio, and no safety-threshold comparator.

---

### Scientific Context & Motivation
Pregnancy and the postpartum period carry elevated risk of progression from latent TB infection (LTBI) to TB disease, and maternal HIV co-infection worsens maternal and infant outcomes. 3HP is endorsed by WHO and CDC for LTBI in people aged 2 years and older, but it is not recommended in pregnancy because safety data are insufficient. The RPT label has no data on milk secretion, effects on breastfed infants, or milk production. IMPAACT 2001 previously showed that RPT clearance was not meaningfully altered by pregnancy, supporting the standard dose. Open questions were (i) how much RPT and desRPT reach breast milk, how fast, and whether a breastfed infant's ingested dose is below regulatory minimal-risk thresholds, and (ii) how much drug crosses the placenta and persists in the neonate. Lactation and cord-blood data are rarely collected in early trials. Sparse, single-sample designs also make conventional PopPK difficult, so the paper illustrates a pragmatic modeling-and-simulation approach to such matrices.

---

## ⚡ Methodological Snapshot
Maternal plasma RPT and desRPT concentrations from IMPAACT 2001 were described by a previously developed one-compartment model with transit-compartment absorption, with apparent clearance depending on HIV status and antepartum/postpartum status. Breast milk concentrations (22 women; samples at 3 h in week 1, 6 h in week 2, and 24 h post last dose) were added as biophase effect compartments for each analyte, with plasma parameters fixed and only the rate constant for milk entry and the milk:plasma ratio estimated in NONMEM 7.4. HIV status was tested on the ratio.

Infant cord blood and plasma data (one or two samples per infant within 72 h of the last maternal dose) were too sparse for joint modeling. Instead, each mother's plasma profile after her last pre-delivery dose was simulated with the final model and covariates, and the infant:maternal concentration ratio was calculated at the infant sample time and summarized by median and range.

Infant exposure from milk was assessed by deterministic calculation of the maximum daily ingested dose and the RID using FDA default milk intake ($150$-$200$ $mL/kg/day$), infant weight ($2.5$-$4$ kg), maximum observed milk concentration and mean maternal weight (61 kg).

---

## 🏗️ Structural Model Breakdown
Plasma: a one-compartment model for RPT with oral absorption through transit compartments (MTT 2.8 h, with $k_a$ and $k_{tr}$ per Figure 2), $F$ fixed to $1$ with IIV 25.1% CV, $V/F$ $29.4$ L, and $CL/F$ by group: HIV-uninfected antepartum $1.20$ $L/h$, HIV-uninfected postpartum $1.53$ $L/h$, HIV-infected antepartum $1.56$ $L/h$, HIV-infected postpartum $1.60$ $L/h$. desRPT is formed from RPT with apparent $CL_{met}/(F \cdot fm)$ $2.75$ $L/h$ and $V_{met}/(F \cdot fm)$ $17.8$ L. Residual error is combined additive plus proportional (RPT $0.326$ $\mu g/mL$ and 35% CV; desRPT $0.0677$ $\mu g/mL$ and 42.2% CV). Breast milk: for each analyte, an effect compartment is driven by plasma concentration with entry rate constant $k_{P-BM}$ ($1.22/h$ for RPT, $1.58/h$ for desRPT) and an equilibrium partition ratio $R_{P-BM}$ (0.0236 and 0.0411), so that milk concentration follows plasma with a delay and is scaled by the ratio. Residual error for milk: additive $0.138$ $\mu g/mL$ (RPT) and additive $0.0049$ $\mu g/mL$ plus proportional 29.9% (desRPT). IIV: 17.9% CV on $R_{P-BM}$ and 122.9% CV on $k_{P-BMmet}$. Infant: no structural model; concentration ratios at the infant sampling time against simulated maternal plasma.

---

### Detailed Methodological Analysis

#### Modeling Approach
Multicompartment nonlinear mixed-effects model: one-compartment plasma PK for RPT with transit absorption, and a metabolite compartment for desRPT with $CL_{met}/(F \cdot fm)$ and $V_{met}/(F \cdot fm)$. Breast milk was added via effect compartments (Figure 2) with first-order entry rate constants ($k_{P-BM}$, $k_{P-BMmet}$) and milk:plasma ratios ($R_{P-BM}$, $R_{P-BMmet}$). Software: NONMEM v7.4 for estimation and simulation. Infant exposure was described by non-model-based concentration ratios against simulated maternal plasma profiles, since attempts to extend the effect-compartment model to infant matrices were unstable.

#### Data Sources
IMPAACT 2001 (NCT02651259), a phase I/II study of 12 once-weekly directly observed doses of 900 mg isoniazid and 900 mg RPT in 50 pregnant and postpartum women with LTBI, with and without HIV (efavirenz-based ART). Intensive plasma sampling (0 to 72 h after the first dose) and sparse sampling (1, 4, 24, 48 h after the last dose); postpartum milk and plasma sampling in 22 women (3 h post-dose week 1, 6 h post-dose week 2, 24 h post last dose); cord blood (5 infants) and a single infant plasma sample (7-8 infants) within 72 h of maternal dosing for infants over 1,000 g without malformations. The model was fit to 1,346 (RPT) and 1,344 (desRPT) observations from 49 participants (one outlier removed); one mother-infant pair was excluded because infant concentrations were below LLOQ and the maternal dose followed delivery.

#### Estimation Methods
NONMEM v7.4; the specific estimation algorithm (e.g., FOCE-I) is not stated in the main text. Plasma parameters were fixed to previous estimates, and only breast milk parameters were estimated (rate constants, ratios, residual error, IIV on selected parameters). Parameter precision is reported as RSE.

#### Model Evaluation
Visual predictive check (Figure S1) shows good agreement between observed data and predictions without significant misspecification. RSE of milk parameters below 30%. No bootstrap or external validation is reported in the main text. Infant ratios were evaluated graphically (Figure 4) and summarized as median and range.

#### Covariate Analysis
HIV status and pregnancy status were covariates on plasma $CL/F$ in the earlier model (fixed here). HIV status was tested on the milk concentration ratio and was not significant. No other covariates (e.g., lactation stage, milk fat) are described. The selection procedure (e.g., stepwise forward/backward) is not detailed in the main text.

---

### Statistical Rigor Assessment
The milk model is well matched to the data type and precisely estimated (RSE below 30%) with plasma parameters fixed, which prevents milk data from perturbing maternal PK but also ignores uncertainty in the plasma parameters. The sample (22 women, 49 modeled) is acceptable for a mean ratio but limited for IIV; the very high IIV on $k_{P-BMmet}$ (122.9%) with only three sampling times per woman suggests weak identifiability and potential shrinkage (not reported). Evaluation is limited to a VPC (supplement), with no bootstrap, NPDE, or shrinkage reported in the main text. The infant analysis is descriptive: 5-8 infants, medians with ranges, no confidence intervals, and no uncertainty in the simulated maternal values; timing mismatch between cord blood and neonatal plasma complicates interpretation. Missing data handling (BLQ method, outlier removal rationale) is not detailed. The RID is deterministic worst-case, which is conservative but mixes a peak concentration with a daily dose for a weekly regimen. There is also an internal inconsistency in infant plasma N (Table 1 vs text) and in the RID statement (abstract <1% vs 1.57%).

---

## 📊 Key Findings
Breast milk model: 22 women provided milk samples, and the plasma-plus-milk model was fit to 1,346 (RPT) and 1,344 (desRPT) observations from 49 participants (one outlier removed). The milk entry rate constants were $1.22/h$ (RSE 12%) for RPT and $1.58/h$ (RSE 4%) for desRPT, giving equilibration half-lives of 0.568 h and 0.439 h. Milk-to-plasma concentration ratios were 0.0236 (RSE 6%) for RPT and 0.0411 (RSE 2%) for desRPT, so milk concentrations are roughly 24-42 fold lower than plasma. IIV was 17.9% CV on the RPT ratio and 122.9% CV on the desRPT entry rate. All breast milk parameters had RSE below 30%, and HIV status was not a significant covariate on the ratio. The VPC (Figure S1, not provided) showed no major misspecification. Observed milk concentrations were $0.011$-$1.18$ $\mu g/mL$ (RPT) and $0.007$-$0.573$ $\mu g/mL$ (desRPT), against plasma maxima of $49.4$ and $23.3$ $\mu g/mL$. Infant dose: using the maximum milk concentration ($1.18$ $\mu g/mL$), FDA default intake ($150$-$200$ $mL/kg/day$) and infant weight up to 4 kg, the maximum ingested RPT is about $944$ $\mu g$ (~1 mg)/day. The upper-bound RID is $0.236$ $mg/kg/day$ divided by about $15$ $mg/kg/day$ (900 mg, 61 kg mother), or 1.57%, below the 10% benchmark and far below WHO pediatric RPT doses of 75-105 mg. The abstract's statement of a maximum RID below 1% is inconsistent with the 1.57% in the Discussion. Transplacental exposure: 13 infants had a qualifying delivery, with cord blood from 5 and plasma from 7-8 (Table 1 vs text), and one pair was excluded. Infant concentrations were $0.841$-$4.63$ $\mu g/mL$ (RPT cord blood), $0.972$-$4.37$ $\mu g/mL$ (RPT plasma), $0.941$-$5.30$ $\mu g/mL$ (desRPT cord blood) and $3.62$-$8.97$ $\mu g/mL$ (desRPT plasma). Median infant:maternal ratios were RPT 0.280 (0.163-0.455) in cord blood and 0.612 (0.343-0.915) in plasma, and desRPT 0.493 (0.186-1.16) and 1.83 (1.53-3.73) (Table 3). RPT therefore crosses the placenta at about one-third to two-thirds of maternal levels, and infant desRPT in plasma exceeds maternal levels, suggesting slower infant elimination or different metabolism. No treatment-related serious infant adverse events were reported. Two infants (4%) had grade 2 or higher prothrombin time elevations deemed possibly related, with no bleeding and normal repeats.

---

## 💡 Clinical & Regulatory Implications
The results support continuing 3HP after delivery in breastfeeding women: the milk:plasma ratios are 0.024-0.041, the maximum infant daily intake is about 1 mg, and the upper-bound RID is about 1.6% (below the 10% benchmark and far below WHO pediatric RPT doses of 75-105 mg). This supports a minimal-risk classification under US regulatory standards and could inform labeling language for lactation, where the current prescribing information is silent. Transplacental transfer of RPT and desRPT occurs (infant:maternal ratio 0.28-0.61 for RPT; desRPT higher in infant plasma), with no treatment-related serious infant adverse events, but two infants had transient grade 2 or higher PT prolongations deemed possibly related, so clinicians should consider monitoring (e.g., PT, vitamin K prophylaxis) for infants born to mothers dosed near delivery. Larger studies are required before pregnancy recommendations change. The modeling framework illustrates how lactation and cord blood data can be integrated early in drug development and could support pediatric dosing simulations.

---

### Strengths & Limitations

#### Strengths
- First clinical PK data for RPT and desRPT in breast milk, cord blood and neonatal plasma, filling a gap in the prescribing information
- Mechanistically interpretable effect-compartment model separating kinetics (equilibration rate) from extent (milk:plasma ratio) of transfer, with well-estimated parameters (RSE below 30%)
- Maternal plasma parameters fixed from a previously validated model, giving a stable base and avoiding parameter confounding
- Modeling of parent and metabolite jointly
- Directly observed therapy gave accurate dosing times, enabling reliable simulation of maternal concentrations at the infant sampling time
- Conservative RID calculation (maximum observed milk concentration, maximum intake, maximum infant weight) placed in context of regulatory benchmarks and WHO pediatric dosing
- Sparse infant data were handled transparently with a descriptive simulation-based ratio when a joint model could not be supported
- Population included women with and without HIV, and HIV status was tested as a covariate on milk parameters

#### Limitations (Acknowledged by Authors)
- Infant PK data were too sparse (one or two samples per infant) to estimate infant effect-compartment parameters with confidence
- Rate of equilibration between maternal and infant compartments and the origin of infant desRPT (maternal vs infant metabolism) remain unresolved
- Larger studies are needed to confirm safety for pregnancy and infant outcomes

#### Limitations (Expert Review)
- Very small infant sample (5 cord blood, 7-8 plasma) with discrepancies between Table 1 (7 plasma) and the text (8); the ratio ranges are wide and no uncertainty intervals were provided
- Infant:maternal ratios used simulated typical-model maternal concentrations, with no propagation of IIV or parameter uncertainty, and ignore the delivery-time timeline (cord blood reflects the in-utero state at delivery, whereas infant plasma at up to 72 h reflects neonatal elimination)
- Infant plasma RPT (up to $4.4$ $\mu g/mL$) and desRPT (up to $9$ $\mu g/mL$) are not negligible and are in a range comparable to adult therapeutic exposure; the claim of unlikely clinical significance rests on the absence of observed serious adverse events and on indirect comparison rather than a defined exposure-safety threshold
- No infant PK in breastfed infants beyond the first 3 days, so actual infant exposure from milk was not measured; the RID is a theoretical estimate
- Milk sampling was limited to three times post-dose (3 h, 6 h, 24 h), so the biophase rate constant is informed by few points and the IIV on $k_{P-BMmet}$ (122.9%) suggests poor identifiability; the ratio model assumes linear, constant partitioning and ignores milk fat, pH, foremilk/hindmilk and lactation stage
- The RID mixes a peak milk concentration with 900 mg/day, whereas the regimen is once weekly; a time-averaged AUC-based RID would be more informative, and the abstract's RID (<1%) is inconsistent with the 1.57% in the text
- The 'several folds lower' wording understates the roughly 24-42 fold difference, and the discussion's '~50% lower' infant exposure does not match the range of medians (0.28-0.61 for RPT, higher for desRPT)
- Plasma parameters were fixed, so uncertainty in maternal PK is not carried through the breast milk estimates; most data came from women on efavirenz (an inducer), limiting extension to other ART
- Milk and infant matrices were not analyzed for desRPT activity or protein binding differences; infant safety follow-up is limited to 24 weeks and the small sample cannot rule out rare events
- The IIV on the RPT ratio and most plasma parameters are reported without confidence intervals; bootstrap results are not shown; one participant was removed as an outlier without detailed justification

#### Generalizability
Findings are likely generalizable to women with LTBI receiving once-weekly 900 mg RPT, with or without efavirenz-based HIV treatment, and the low milk-to-plasma ratio is plausible for a highly protein-bound lipophilic rifamycin. They should not be extrapolated to daily rifapentine regimens (for example 1HP or 4R-style dosing, where accumulation and autoinduction are greater), to other co-medications, to preterm infants or infants below 1,000 g (who were excluded), or to longer-term breastfeeding. Infant transplacental exposure conclusions are exploratory because of the very small N.

---

### Key Equations

**Equilibration half-life of effect compartment**

{% raw %}
$$
t_{1/2,\text{eq}} = \frac{\ln 2}{k_{e0}}
$$
{% endraw %}

Described in text as the equilibration half-life of the biophase compartment; with $k_{P-BM} = 1.22/h$ and $k_{P-BMmet} = 1.58/h$ it gives 0.568 h (RPT) and 0.439 h (desRPT).

**Milk-to-plasma ratio (biophase link)**

{% raw %}
$$
R_{\text{P-BM}} = \frac{C_{\text{BM}}}{C_{\text{P}}}
$$
{% endraw %}

Conceptual form of the ratio parameter in the effect-compartment model at equilibrium (estimated 0.0236 for RPT and 0.0411 for desRPT). This is a conceptual description from the text, not an equation printed in the paper.

**Relative infant dose**

{% raw %}
$$
\text{RID} = \frac{C_{\text{BM,max}} \cdot V_{\text{milk}}}{D_{\text{mat}}/WT_{\text{mat}}} \times 100\%
$$
{% endraw %}

Text-based formulation: $0.236$ $mg/kg/day$ ($1.18$ $\mu g/mL$ x $200$ $mL/kg/day$) over about $15$ $mg/kg/day$ (900 mg / 61 kg) gives an upper-bound RID of about 1.57%.

**Infant-to-maternal concentration ratio**

{% raw %}
$$
\text{Ratio} = \frac{C_{P,\text{infant}}(t_{\text{sample}})}{C_{P,\text{mother}}^{\text{sim}}(t_{\text{sample}})}
$$
{% endraw %}

Observed infant cord blood or plasma concentration divided by the simulated maternal plasma concentration at the infant sampling time after the last pre-delivery maternal dose (Table 3).

---

### Figures & Tables

- **Figure 1**: Schematic of the IMPAACT 2001 design: second and third trimester cohorts, intensive and sparse plasma sampling, postpartum breast milk sampling, and infant cord blood/plasma within 3 days of delivery.
  - *Significance*: Shows when each matrix was sampled, which is critical for judging how well the milk entry rate and the infant ratios are informed.
- **Figure 2**: Structure of the multicompartment model: one-compartment plasma model with transit absorption, RPT conversion to desRPT, covariate-specific $CL/F$, and effect compartments for breast milk of both analytes.
  - *Significance*: Defines the biophase link ($k_{P-BM}$, $R_{P-BM}$) used to derive the equilibration half-lives and milk ratios.
- **Figure 3**: Observed breast milk concentration-time profiles for RPT and desRPT stratified by HIV status.
  - *Significance*: Shows the low milk concentrations and the limited time resolution of the milk data, and visually supports no HIV effect.
- **Figure 4**: Individual simulated maternal plasma profiles after the last pre-delivery RPT dose overlaid with observed infant cord blood and plasma, maternal plasma and milk concentrations, with LLOQ, 72 h and delivery time markers.
  - *Significance*: Core evidence for the infant:maternal comparison and the basis for Table 3; allows visual assessment of timing relative to maternal decline.
- **Table 1**: Participant numbers and concentration ranges by matrix: maternal plasma (N=50), breast milk (N=22), cord blood (N=5), infant plasma (N=7).
  - *Significance*: Quantifies sample sizes and shows milk concentrations far below plasma (max $1.18$ vs $49.4$ $\mu g/mL$ for RPT); the infant plasma N conflicts with the text (8).
- **Table 2**: Population PK parameter estimates: fixed plasma parameters (CL/F by HIV and pregnancy status, V/F, MTT) and estimated breast milk parameters ($k_{P-BM}$, $R_{P-BM}$, errors, IIV) with RSE.
  - *Significance*: Source of the equilibration half-lives and milk ratios; shows precise estimates (RSE below 30%) but high IIV on $k_{P-BMmet}$; the layout of the plasma CL/F rows is confusing in the extracted table.
- **Table 3**: Median (range) infant:maternal concentration ratios by analyte and infant matrix.
  - *Significance*: Main quantitative evidence of transplacental and neonatal exposure (RPT 0.28 cord blood and 0.61 plasma; desRPT 0.49 and 1.83).
- **Figure S1**: Visual predictive check of the plasma-breast milk model (described in text; not provided).
  - *Significance*: Referenced as internal model validation; unavailable for independent evaluation.

---

### Code & Reproducibility Assessment
No code, NONMEM control streams, or datasets are provided in the main text. Model development details and the VPC (Figure S1) are said to be in the Supplementary Materials, which were not available for this review. Maternal plasma parameters were fixed from a previous publication (reference 15), which helps reproducibility, but the full workflow cannot be replicated without the control streams and individual data. Data sharing is presumably governed by the IMPAACT network.

---

### Supplementary Materials
Supplementary materials were not provided. The text states they contain a full description of model development for RPT and desRPT in maternal plasma and breast milk, and Figure S1 (VPC) showing good agreement between observed data and predictions with no significant misspecification.

---

### Future Directions
Collect larger and denser infant PK data, including serial samples from breastfed infants over weeks, to fit a joint mother-infant model (placental transfer, infant clearance, milk ingestion) and to separate maternal from infant desRPT sources. Add milk-covariate analyses (lactation stage, fat content, foremilk/hindmilk), time-averaged AUC-based RID calculations, and uncertainty propagation (simulation with parameter and IIV uncertainty) of infant:maternal ratios. Evaluate daily rifapentine regimens and co-medications, extend to other populations and to infants of mothers with TB disease, link infant exposure to PD/safety markers such as prothrombin time and infant weight gain, and possibly develop a maternal-fetal PBPK model for rifamycins to explain the desRPT discrepancy. Use the framework to simulate infant TB prevention regimens once pediatric safety data accumulate (TBTC Study 35 and larger pregnancy trials).

---

### Expert Commentary
The effect-compartment (biophase) approach is elegant for matrices sampled at a handful of times, because $k_{e0}$ and a partition ratio are the two identifiable quantities and map directly onto what regulators ask (extent of transfer, and kinetics for timing of feeding). Be careful with interpretation: $k_{e0}$ here describes equilibration of a linear link model, not a physiological transport rate, and with three milk sampling times per woman the high IIV on $k_{P-BMmet}$ suggests weak identifiability. The RID is the main regulatory metric, but I would prefer a model-based AUC or average concentration over the dosing interval multiplied by milk intake, divided by the weekly-averaged maternal dose, rather than combining a peak milk concentration with 900 mg/day. The abstract and Discussion disagree on the maximum RID (<1% vs 1.57%), which suggests a definitional difference to be clarified. The infant data are the weaker part: samples were taken after delivery (up to 72 h), so the infant:maternal ratio compares a neonatal concentration with a simulated maternal value at the same clock time, which conflates placental transfer with neonatal elimination. An infant desRPT:maternal ratio of 1.8 hints at slow infant clearance, which matters for any future neonatal dosing. The conclusion that infant concentrations are not clinically significant should be framed as consistent with limited observed toxicity rather than demonstrating low pharmacologic exposure, since measured infant plasma RPT (about $1$-$4$ $\mu g/mL$) is well above typical MICs. Teaching points: separate rate and extent in milk models, simulate the mother when only one infant sample is available, and report uncertainty on derived ratios.

---

### Bottom Line
For pharmacometricians, this is a practical template for characterizing milk transfer with an effect-compartment ratio model on top of a fixed maternal plasma model. The data convincingly show very low RPT and desRPT concentrations in breast milk (milk:plasma 0.024-0.041; upper-bound RID about 1.6%), supporting continuation of 3HP during lactation. Infant exposure after in-utero transfer is measurable and not trivially low (infant plasma up to $4$-$9$ $\mu g/mL$), so statements of 'no clinical significance' rest mainly on the absence of observed toxicity in a small cohort. Treat the transplacental ratios as descriptive and hypothesis-generating, and use the milk results as a good model for lactation PK analysis.

---

### Fact-check corrections

[^fc-1]: **NUMERIC_MISMATCH** — original: “RSE of all milk parameters is below 30%.” → correction: “were well estimated with high precision (i.e., relative standard errors (RSE) < 30%).”
[^fc-2]: **UNSUPPORTED** — original: “Fixing plasma parameters prevents milk data from perturbing maternal PK but ignores uncertainty in plasma parameters.” → correction: “With maternal plasma PK parameters fixed, rate parameters characterizing the delay of drug entry into breast milk from plasma ($k_{P-BM}$ and $k_{P-BMmet}$) and ratio parameters ... were estimated”
[^fc-3]: **UNSUPPORTED** — original: “The very high IIV on $k_{P-BMmet}$ with three sampling times per woman suggests weak identifiability and potential unreported shrinkage.” → correction: “$k_{P-BMmet}$ | Rate of drug entry into breast milk from plasma | $1/h$ | $1.58$ (4) | $122.9$ (18)”
[^fc-4]: **UNSUPPORTED** — original: “The RID is far below WHO pediatric RPT doses of 75-105 mg.” → correction: “These values are well above the estimated maximum ingested dose of RPT in a day for a breastfeeding infant (<1 mg).”
[^fc-5]: **UNSUPPORTED** — original: “Clinicians should consider monitoring (e.g., PT, vitamin K prophylaxis) for infants born to mothers dosed near delivery.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-6]: **CONTRADICTED** — original: “The RID calculation used maximum observed milk concentration, maximum intake and maximum infant weight.” → correction: “A conservative estimate of the infant weight-adjusted dose is $0.236$ $mg/kg/day$ obtained using the maximum observed RPT breast milk concentration in IMPAACT 2001 ($1.18$ $\mu g/mL$; Table 1) and the maximum standardized milk consumption rate ($200$ $mL/kg/day$).”
[^fc-7]: **UNSUPPORTED** — original: “Infant plasma RPT reaches up to 4.4 ug/mL and desRPT up to 9 ug/mL, which are not negligible and comparable to adult therapeutic exposure.” → correction: “Rifapentine | 0.039–49.4 | 0.011–1.18 | 0.841–4.63 | 0.972–4.37 ... Desacetyl rifapentine | 0.039–23.3 | 0.007–0.573 | 0.941–5.30 | 3.62–8.97”
[^fc-8]: **UNSUPPORTED** — original: “The ratio model assumes linear, constant partitioning and ignores milk fat, pH, foremilk/hindmilk and lactation stage.” → correction: “Most drugs enter breast milk by passive diffusion and their breast milk concentration is directly proportional to their plasma concentration.”
[^fc-9]: **UNSUPPORTED** — original: “The low milk-to-plasma ratio is plausible for a highly protein-bound lipophilic rifamycin.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-10]: **UNSUPPORTED** — original: “The reviewer suggests a time-averaged AUC-based RID would be more informative than combining peak milk concentration with 900 mg/day.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-11]: **UNSUPPORTED** — original: “The reviewer notes that $k_{e0}$ describes equilibration of a linear link model, not a physiological transport rate.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-12]: **UNSUPPORTED** — original: “The infant:maternal ratio conflates placental transfer with neonatal elimination because infant samples were taken after delivery.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-13]: **UNSUPPORTED** — original: “An infant desRPT:maternal ratio of 1.8 hints at slow infant clearance.” → correction: “It may also provide an understanding of whether infant desRPT concentration levels are a reflection of maternal levels or infant metabolism, helping to explain why infant desRPT in utero exposure compared to maternal levels is similar in cord blood and higher in plasma.”
[^fc-14]: **UNSUPPORTED** — original: “Measured infant plasma RPT of about 1-4 ug/mL is well above typical MICs.” → correction: “Rifapentine | 0.841–4.63 | 0.972–4.37”

---

## 📊 Figures

![Schematic of IMPAACT 2001 study design. Women with LTBI and living with and without HIV were enrolled in their second trimester (Cohort 1) or third trimester (Cohort 2). ]({{ site.baseurl }}/assets/digests/2026-11-30-pharmacokinetics-of-rifapentine-and-desacetyl-rifapentine-in-maternal-plasma/figures/fig_01.jpg)

![Schematic of multicompartment PK model for RPT and desRPT in plasma and breast milk matrices. One compartment plasma PK model with oral absorption following RPT administr]({{ site.baseurl }}/assets/digests/2026-11-30-pharmacokinetics-of-rifapentine-and-desacetyl-rifapentine-in-maternal-plasma/figures/fig_02.jpg)

![Observed concentration-time profiles of (a) RPT and (b) desRPT in breast milk stratified by HIV status. μg, microgram; mL, milliliter; HIV, human immunodeficiency virus; ]({{ site.baseurl }}/assets/digests/2026-11-30-pharmacokinetics-of-rifapentine-and-desacetyl-rifapentine-in-maternal-plasma/figures/fig_03.jpg)

![Predicted maternal plasma exposure following last RPT dose administration pre-delivery relative to observed infant cord blood and plasma RPT and desRPT concentrations. In]({{ site.baseurl }}/assets/digests/2026-11-30-pharmacokinetics-of-rifapentine-and-desacetyl-rifapentine-in-maternal-plasma/figures/fig_04.jpg)
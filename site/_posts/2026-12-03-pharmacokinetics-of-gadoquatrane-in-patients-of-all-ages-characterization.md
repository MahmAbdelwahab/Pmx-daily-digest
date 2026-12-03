---
layout: post
title: "Pharmacokinetics of Gadoquatrane in Patients of all Ages: Characterization within an Integrated Population Pharmacokinetic Modeling Framework."
date: 2026-12-03
authors: "Gabriele Sutter, Esmée Vendel, Peter Vis, Jochen Zisowsky, Maximilian Feldmueller, Birte Maria Hofmann"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70579"
paper_type: popk
tags: [popk, pediatrics]
excerpt_text: "Two linked NONMEM popPK models (adult: 871 participants, 3-compartment; pediatric: 92 participants, 2-compartment with maturation) describe gadoquatrane, a tetrameric macrocyclic GBCA, from birth to 89 years. Dose-normalized exposure is similar to that of gadobutrol, gadoterate and gadoteridol, and pediatric exposure is only slightly lower than adult exposure. Worth reading for pharmacometricians working on pediatric extrapolation, staggered adult/pediatric data, or renal-function-driven clearance of small hydrophilic agents."
pdf_path: "/assets/digests/2026-12-03-pharmacokinetics-of-gadoquatrane-in-patients-of-all-ages-characterization/PMx_Pharmacokinetics_of_Gadoquatrane_in_Pati_20261203.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
Two linked NONMEM popPK models (adult: 871 participants, 3-compartment; pediatric: 92 participants, 2-compartment with maturation) describe gadoquatrane, a tetrameric macrocyclic GBCA, from birth to 89 years. Dose-normalized exposure is similar to that of gadobutrol, gadoterate and gadoteridol, and pediatric exposure is only slightly lower than adult exposure. Worth reading for pharmacometricians working on pediatric extrapolation, staggered adult/pediatric data, or renal-function-driven clearance of small hydrophilic agents.

---

### Executive Summary
Gadoquatrane is a next-generation extracellular tetrameric macrocyclic GBCA, labelled at $0.04$ $mmol\ Gd/kg$ ($0.01$ $mmol/kg$ molecule), about 60% below the Gd dose of established GBCAs. The authors describe a prospectively planned integrated popPK framework: an adult model built iteratively across eight phase I-III studies (871 participants, 4054 Gd concentrations) and a pediatric model built from the QUANTI Pediatric study (92 participants, 276 concentrations), seeded from the adult base model. The adult model is a linear 3-compartment model with LBM allometry (exponents of about 1.06 on $CL/Q$ and 1.16 on $V$) and eGFR on $CL$ (exponent 0.815). Sex and age effects were statistically significant but small. The pediatric model is a 2-compartment model with LBM allometry and a sigmoid postmenstrual-age maturation function on $CL$ ($TM_{50}$ 462 days, Hill 1.34). Derived metrics show a continuous rise in AUC and fall in $CL$ with declining eGFR. Early (10-30 min) Gd concentrations are largely unaffected by renal function. Pediatric exposure is slightly lower than adult exposure but overlapping (median AUC about 284 vs 421 $\mu mol \cdot h/L$), and dose-normalized profiles are superimposable with gadobutrol, gadoterate and gadoteridol. The work supported regulatory approval and exposure-matching extrapolation of efficacy to children, with pediatric results delivered within 2 months of clean database.

---

### Scientific Context & Motivation
Pivotal adult and pediatric PK data are usually generated in separate studies with non-overlapping timelines, which delays pediatric access and limits analysis of the full age range within one development timeframe. FDA's 2022 popPK guidance advocates using all relevant data. Gadoquatrane's development produced adult and pediatric pivotal data close together but not simultaneously, with different primary objectives (PK was primary in the pediatric study and exploratory in the adult phase III trials). The question was how to characterize PK in depth, quantify covariate effects (especially renal function and body size), and support ICH E11 exposure-matching extrapolation without a pediatric efficacy trial, while delivering results on time. The paper also updates the earlier renal impairment analysis of Fadini et al., which used N=7-8 per group, with a much larger database. The paper compares gadoquatrane PK with established GBCAs to show class-consistent behavior.

---

## ⚡ Methodological Snapshot
NONMEM v7.5.1 was used to build two separate but connected population PK models. The adult analysis began with the interim 4-compartment model of Fadini et al. (phase I and II data, LBM allometry, eGFR on $CL$), reduced to a base model with truncation at 24 h. Two- and 3-compartment structures were compared, and the 3-compartment model was selected. IIV structures were tested, and covariates including body-size metrics, sex, age, ethnicity and health status were evaluated. The model was re-evaluated after clean database of the phase III trials.

The pediatric model started from the adult 3-compartment base model and was refit to the QUANTI Pediatric data. Because only three samples per child over 8 h were available, a 2-compartment structure was retained. LBM allometry was applied to all parameters, and $CL$ included a sigmoid maturation function on postmenstrual age (Rhodin-type). Outliers were pre-defined as $|CWRES| > 5$ and handled with sensitivity re-inclusion.

All comparisons of derived metrics ($AUC$, $CL/BW$, $V_{ss}/BW$, $t_{1/2,eff}$, $C_{10}$-$C_{30}$) between adult subgroups, children and comparator GBCAs were descriptive. Overlap of 5th-95th percentile ranges and consistency with known extracellular GBCA behavior were the criteria, with no statistical tests. Severe renal impairment data came from earlier simulations by Fadini et al.

---

## 🏗️ Structural Model Breakdown
Adult: three-compartment linear model (central $V_1$, shallow peripheral $V_2$ with $Q_2$, deep peripheral $V_3$ with $Q_3$), elimination from central compartment ($CL$). Typical values at LBM 51 kg, female, 55 years, eGFR 95.1: $CL$ 6.24 $L/h$, $V_1$ 8.75 L, $Q_2$ 5.07 $L/h$, $V_2$ 4.83 L, $Q_3$ 0.215 $L/h$, $V_3$ 1.10 L. Allometric scaling on LBM with estimated exponents 1.06 ($CL$, $Q_2$) and 1.16 ($V_1$, $V_2$); $Q_3$ and $V_3$ not scaled. eGFR enters as a power function (exponent 0.815) on $CL$. Sex multiplicative factor 0.859 on $CL$ and 0.891 on $V_1$ for males, and age effect -0.120 on $CL$. Pediatric: two-compartment linear model with $CL$ 7.40 $L/h$, $V_1$ 9.16 L, $Q_2$ 2.63 $L/h$ and $V_2$ 3.46 L (at adult reference LBM), LBM exponents 0.656 ($CL$, $Q_2$) and 0.939 ($V_1$, $V_2$), and a sigmoid maturation function of postmenstrual age ($TM_{50}$ 462 days, Hill 1.34) on $CL$. Derived: $t_{1/2,eff} = \ln(2) \cdot V_{ss}/CL$, AUC, $CL/BW$, $V_{ss}/BW$ and $C_{10}$-$C_{30}$.

---

### Detailed Methodological Analysis

#### Modeling Approach
Linear 3-compartment adult model with elimination from the central compartment, LBM allometry on $CL$, $Q_2$, $V_1$ and $V_2$, and eGFR on $CL$. Linear 2-compartment pediatric model with LBM allometry and a sigmoid postmenstrual-age maturation factor on $CL$, with $CL$ set equal to the mature adult GFR scaled by LBM. IIV on $CL$, $V_1$ and $Q_2$ (adult) and on $CL$ only (pediatric). Proportional residual error in both. NONMEM v7.5.1.

#### Data Sources
Adult: 871 participants, 4054 Gd concentrations from five phase I studies, one phase II study and two phase III studies (QUANTI CNS and QUANTI OBR), with doses 0.01-0.2 $mmol\ Gd/kg$ (0.0025-0.05 $mmol/kg$ molecule), samples up to 24 h, ages about 26-77 years (5th-95th percentile), weight 50-102 kg, eGFR 29-148 $mL/min/1.73\ m^2$ (observed range). Pediatric: 92 participants (23 aged 0-<2 y, 45 aged 2-<12 y, 24 aged 12-<18 y), 276 concentrations from the QUANTI Pediatric phase I/III study with a single 0.04 $mmol\ Gd/kg$ dose and 3 samples over 8 h; eGFR was at least 80% of age-adjusted normal. Gd measured by ICP-MS (LLOQ 0.0318 $\mu mol/L$).

#### Estimation Methods
Nonlinear mixed-effects estimation in NONMEM 7.5.1 (estimation algorithm not specified in the main text). Confidence intervals given as $\text{estimate} \pm 1.96 \cdot SE$, and RSE as $SE/\text{estimate} \cdot 100$. IIV CV computed from log-normal variance.

#### Model Evaluation
Numerical and graphical goodness-of-fit checks are in Supplement B. Observed versus simulated concentrations for the pivotal studies are in Figure 2. Re-analysis of the adult model after clean database confirmed the pre-CDB results (Figure S3). Outlier sensitivity: re-inclusion of the 17 adult outliers gave similar estimates but inflated IIV RSE, and the single pediatric outlier raised OFV by 31.9 points. Shrinkage was reported for ETAs and $\epsilon$.

#### Covariate Analysis
A priori: LBM allometry ($CL$, $Q_2$, $V_1$, $V_2$) and eGFR on $CL$ in the adult model. Tested: body surface area, weight, BMI, fat mass, height, sex, age, ethnicity and health status. Sex and age on $CL$ and sex on $V_1$ were significant but clinically minor (IIV reduced by <4%). Ethnicity and health status were not significant, and LBM was preferred over other size metrics. In the pediatric model, LBM and a postmenstrual-age maturation function were included, and sex, weight, height, eGFR and ethnicity had no additional impact.

---

### Statistical Rigor Assessment
The approach is generally appropriate: standard NLME methods, FDA-guidance-aligned workflow, a priori outlier rules with sensitivity analysis, re-analysis after clean database and RSEs and CIs reported (mostly good; IIV on $Q_2$ has RSE 38% and pediatric $TVQ_2$ RSE 36%). Shrinkage is high for $V_1$ (31.7%) and $Q_2$ (62.7%), limiting individual-level inference on these parameters. The pediatric dataset is small and sparse (276 observations, 3 per child), and parameters for maturation and distribution are imprecise ($TM_{50}$ RSE 21%, $Q_2$ RSE 36%). Outlier exclusion improves stability but introduces judgement, partly offset by the sensitivity analysis. Comparisons across populations are descriptive and no equivalence margin is specified. Covariate selection details (e.g. significance thresholds) are in the supplements. VPCs and bootstraps are not detailed in the main text. Simulated severe renal impairment relies on model extrapolation beyond the observed eGFR range in this program.

---

## 📊 Key Findings
Adult model (Table 1): typical $CL$ 6.24 $L/h$, $V_1$ 8.75 L, $Q_2$ 5.07 $L/h$, $V_2$ 4.83 L, $Q_3$ 0.215 $L/h$ and $V_3$ 1.10 L for a 55-year-old female with LBM 51 kg and eGFR 95.1 $mL/min/1.73\ m^2$. The sum of typical volumes is 14.7 L, consistent with extracellular fluid distribution. LBM exponents were 1.06 ($CL$, $Q_2$) and 1.16 ($V_1$, $V_2$). The eGFR exponent on $CL$ was 0.815, so a 1 $mL/min/1.73\ m^2$ change gives roughly 0.8% change in $CL$. Sex ($CL$ 14% lower and $V_1$ 11% lower in males) and age ($CL$ falling from 114% at 18 y to 94% at 89 y, relative to a 55-year-old) were significant but reduced IIV by under 4%. They were interpreted as residual corrections to imputed LBM and eGFR. IIV was 22-26% CV for $CL$, $V_1$ and $Q_2$, and proportional residual error was 41% CV. Ethnicity and health status had no effect. Seventeen outliers (14 at 0.25 h) were excluded, and re-inclusion inflated IIV RSE above 50%. Pediatric model: $CL$ 7.40 $L/h$, $V_1$ 9.16 L, $Q_2$ 2.63 $L/h$ and $V_2$ 3.46 L at adult reference LBM; LBM exponent 0.656 on $CL/Q_2$ and 0.939 on $V_1/V_2$; maturation $TM_{50}$ 462 postmenstrual days and Hill 1.34; IIV on $CL$ 13.4% CV; proportional error 51% CV. Table 2: median AUC (dose-normalized to 0.04 $mmol\ Gd/kg$) was 421 $\mu mol\cdot h/L$ in normal renal function adults, 576 in mild and 851 in moderate impairment, with simulated severe impairment (N=10,000 virtual patients) at 2016. $CL/BW$ fell from 0.095 to 0.070, 0.047 and 0.0198 $L/h/kg$, and $t_{1/2,eff}$ rose from 1.47 h to 1.97, 2.94 and 11.3 h. Early concentrations ($C_{10}$-$C_{30}$) were largely preserved across renal function. In children, $CL/BW$ was higher (0.142 $L/h/kg$), AUC lower (284) and $t_{1/2,eff}$ shorter (1.07 h) than in adults, with lower $C_{10}$-$C_{30}$ (193, 160, 134 vs 268, 216, 178 $\mu mol/L$). The authors call this slight, overlapping and not clinically relevant. At 0.04 $mmol\ Gd/kg$, gadoquatrane Gd concentrations were about 60% lower than comparators at 0.1 $mmol/kg$, and dose-normalized profiles were superimposable (Figure 5).

---

## 💡 Clinical & Regulatory Implications
No dose adjustment is suggested for age, sex, ethnicity or mild-to-moderate renal impairment; the weight-based dose of 0.01 $mmol/kg$ (0.04 $mmol\ Gd/kg$) yields comparable early (10-30 min) concentrations across groups, which is what matters for imaging. Late exposure rises with declining eGFR (AUC about 2x in moderate and about 4.8x in simulated severe impairment, with $t_{1/2,eff}$ 2.9 h and 11.3 h versus 1.5 h), which is expected for renally eliminated GBCAs and consistent with other extracellular agents. Pediatric exposure is slightly lower than in adults (median AUC about 284 vs 421 $\mu mol\cdot h/L$) but overlapping, supporting extrapolation of efficacy from adults to children under ICH E11. The program supported FDA and other regulatory approvals for patients of all ages and avoided a pediatric phase III efficacy trial. Early concentrations are slightly lower in subjects with higher LBM at the same body weight, not expected to affect diagnostic performance. Data in severe renal impairment, dialysis and very young infants remain limited.

---

### Strengths & Limitations

#### Strengths
- Large, heterogeneous adult dataset (871 participants, eight studies, doses 0.01-0.2 $mmol\ Gd/kg$) with healthy volunteers, patients, varied ethnicity and renal function
- Prospectively planned, FDA-guidance-aligned framework in which the adult model was updated iteratively and its base structure seeded the pediatric analysis, enabling pediatric results within 2 months of clean database
- Mechanistically sensible covariates: LBM allometry (extracellular distribution) and eGFR on $CL$, with sigmoid postmenstrual-age maturation (Rhodin-type) for neonates and infants
- Consistent bioanalysis (ICP-MS), harmonized sampling and a short development window limited between-study confounding
- Transparent handling of outliers (a priori $CWRES > 5$ rule, re-inclusion sensitivity analysis) and re-analysis after clean database
- Direct, dose-normalized comparison with three marketed GBCAs using observed data from the same phase III trials
- Update of the renal impairment analysis with N=285 mild and N=58 moderate participants, confirming earlier small-sample findings
- Open acknowledgment of structural differences and uncertainty in the sparse pediatric model

#### Limitations (Acknowledged by Authors)
- Pediatric model rests on sparse sampling (3 samples per participant over 8 h), so a third compartment and distribution parameters are poorly informed
- Pediatric structure should not be read as biological evidence of different distribution
- Severe renal impairment results are simulated, not observed, because no such patients were enrolled
- Pediatric study enrolled only participants with eGFR >=80% of age-adjusted normal, so no eGFR effect could be estimated in children
- Risk of overfitting and confounding when integrating studies from different sites and laboratories
- Pediatric efficacy was extrapolated via PK bridging rather than a dedicated efficacy trial
- Comparisons between adult, pediatric and comparator GBCAs were descriptive only, with no formal equivalence testing

#### Limitations (Expert Review)
- No external validation or visible bootstrap/VPC results in the main text (details are in the supplements), so the reader cannot judge model predictive performance from the paper itself
- High shrinkage on $V_1$ (31.7%) and $Q_2$ (62.7%) limits the reliability of individual post hoc estimates and any EBE-based diagnostics of those parameters
- Proportional residual error is large (41% adult, 51% pediatric) and the model may absorb unmodelled variability in early distribution. Excluded early (0.25 h) outliers were mostly in the phase III studies, which may reflect sampling-time or injection-timing inaccuracies
- The pediatric LBM exponent on $CL$ (0.656) differs from the adult exponent (1.06). This reflects different data and is not an independent estimate of the allometric exponent, so the cross-population comparison of exponents has limited meaning
- The two models were not formally connected, for example through joint estimation or prior-informed fitting. Adult-to-pediatric prediction (prior to pediatric data) was not shown as a model-evaluation step
- Only 23 children were under 2 years, and few were very young neonates, so the maturation parameters ($TM_{50}$ RSE 21%) are imprecise
- Adult metrics were not updated after clean database, so phase III results are not strictly final-data
- Statistical coverage of sex and age effects is uncertain, since LBM and eGFR already include age and sex components. Interpretation of age and sex as residual effects is plausible but untested
- Authors are largely employed by or paid by the sponsor, and the study data and code are not shared

#### Generalizability
Within the studied range, findings are likely to generalize across ages, sexes, ethnicities and mild-to-moderate renal impairment. They do not extend directly to severe renal impairment, dialysis, or neonates and very young infants with immature renal function, where data are sparse or simulated. Extrapolation to other GBCAs is reasonable only for class-consistent behavior (extracellular distribution, renal elimination). The integrated adult-pediatric workflow is transferable to other drugs with well-understood mechanisms and renal clearance, but depends on prior knowledge of the drug class and on pediatric sampling informed by simulation.

---

### Key Equations

**Allometric covariate effect**

{% raw %}
$$
\text{covariate effect} = \left(\frac{\text{covariate}_i}{\text{median adult covariate}}\right)^{\theta}
$$
{% endraw %}

Power-model covariate effect, used for LBM on $CL/Q$ and $V$ and for eGFR on $CL$, with the covariate normalized to the median adult value.

**Categorical covariate effect**

{% raw %}
$$
\text{covariate effect} = \theta^{\text{covariate}}
$$
{% endraw %}

Effect of categorical covariates such as sex, where the covariate takes a value of 0 or 1 and $\theta$ is the multiplicative factor.

**CV of interindividual variability**

{% raw %}
$$
CV_{\omega}(\%) = \sqrt{\exp(\omega^2) - 1} \cdot 100
$$
{% endraw %}

Conversion of log-normal IIV variance to percent coefficient of variation.

**CV of proportional residual error**

{% raw %}
$$
CV_{\sigma}(\%) = \sqrt{\sigma^2} \cdot 100
$$
{% endraw %}

Conversion of proportional residual error variance to percent CV.

**Effective half-life**

{% raw %}
$$
t_{1/2,\text{eff}} = \ln(2) \cdot \frac{V_{ss}}{CL}
$$
{% endraw %}

Effective half-life derived from the model as the volume at steady state divided by clearance, used in Table 2.

---

### Figures & Tables

- **Figure 1**: Timeline of continuous adult popPK model development across successive studies (a) and the planned connection between adult and pediatric analyses (b).
  - *Significance*: Shows the integrated workflow, with the adult base model seeding the pediatric model, which is the paper's main methodological contribution.
- **Figure 2**: Observed versus simulated Gd concentrations after 0.04 $mmol\ Gd/kg$ in QUANTI OBR, QUANTI CNS (adult model) and QUANTI Pediatric (pediatric model).
  - *Significance*: Predictive check of the final adult and pediatric models against the pivotal studies.
- **Table 1**: Final parameter estimates, RSE, 95% CI, IIV, residual error and shrinkage for adult and pediatric models.
  - *Significance*: Core quantitative result, enabling re-implementation and showing the shrinkage on $V_1$ (31.7%) and $Q_2$ (62.7%) and the parameters of the maturation function.
- **Table 2**: Derived PK parameters ($AUC$, $CL/BW$, $V_{ss}/BW$, $t_{1/2,eff}$) and predicted early concentrations $C_{10}$-$C_{30}$ across renal function groups, simulated severe impairment and pediatric participants.
  - *Significance*: Central comparison supporting the similarity conclusion: AUC rises about 2-fold in moderate and nearly 5-fold in simulated severe impairment, while early concentrations stay stable.
- **Figure 3**: AUC, $CL/BW$ and early concentrations ($C_{10}$, $C_{20}$, $C_{30}$) across renal function groups, virtual severe RI patients and children.
  - *Significance*: Shows that renal impairment affects late exposure but not the imaging-relevant early window, and that pediatric values overlap with adult values.
- **Figure 4**: Relationship between eGFR and body-weight-normalized $CL$ for gadoquatrane and gadobutrol with updated observed data.
  - *Significance*: Confirms the earlier eGFR-$CL$ relationship with a larger dataset and similarity to gadobutrol, supporting the renal impairment simulations.
- **Figure 5**: Observed Gd concentrations after gadoquatrane (0.04 $mmol/kg$) versus gadobutrol, gadoterate and gadoteridol (0.1 $mmol/kg$), raw and dose-normalized.
  - *Significance*: Demonstrates that gadoquatrane has a roughly 60% lower Gd concentration at its dose but a superimposable dose-normalized PK profile with established GBCAs.

---

### Code & Reproducibility Assessment
No model code, control streams or datasets are provided in the main text. Supplements A-D contain study overviews, goodness-of-fit and diagnostic details, and additional tables and figures, but individual-level data are not shared. Reproducibility is limited to methodological description plus the parameter tables (Table 1 gives estimates, RSE and CIs). The final models are described closely enough to be re-implemented, including allometric scaling, maturation function and covariates. The pivotal trial data are partly unpublished and available only as summary results on clinicaltrials.gov.

---

### Supplementary Materials
Four supplementary files (Supplements A-D) provide a condensed overview of the clinical studies and sampling schedules (A), model qualification details including goodness-of-fit (B), supplementary tables S1-S12 (C; for example Table S8 demographics, S9-S11 exposure summaries by overall, ethnicity and health status, S12 comparator GBCA PK parameters) and supplementary figures S1-S9 (D; for example S1 dose and concentration overview, S3 re-analysis after clean database, S6 comparator comparison, S8 pediatric simulation, S9 adult-pediatric comparison). These were not available in full detail for this review.

---

### Future Directions
Collect real-world or post-marketing PK in severe renal impairment, dialysis and neonates/preterm infants to verify simulated exposure and maturation parameters. Explore a joint adult-pediatric analysis or Bayesian priors from the adult model to improve pediatric parameter precision. Evaluate whether any exposure-response relationship exists for image quality or safety (for example gadolinium retention) beyond PK similarity. Formal equivalence or bioequivalence-style comparisons of AUC and early concentrations across age groups could replace the descriptive overlap criterion. Investigate early distribution variability (lean-mass effects on $C_{10}$-$C_{30}$) and the cause of early outliers. Apply the integrated workflow to other drug classes with staggered adult and pediatric data availability.

---

### Expert Commentary
This paper illustrates how mechanistic knowledge of a drug class (extracellular distribution, GFR-driven elimination, shared mode of action) makes pediatric extrapolation by exposure matching credible. LBM allometry is physiologically coherent here, and the sum of volumes (14.7 L) supports distribution to extracellular space. The estimated adult exponents above 1 for LBM on $CL$ and $V$ are slightly unusual and may reflect the correlation between LBM and eGFR derivation, and a teaching point is that fitted exponents in a model with imputed covariates should not be over-interpreted. Similarly, the significant sex and age effects most likely reflect imperfections in the LBM and eGFR equations rather than true pharmacology. The pediatric model is parsimonious and fit for purpose, but the high proportional error (51%) and the sparse design mean it is best read as a model for exposure and clearance, not distribution. The 2-month turnaround after clean database is the real operational message: planning, shared base models and pre-specified workflows matter as much as the modeling. Reviewers will likely want VPC and bootstrap evidence, which sits in the supplements here, and a discussion of how pediatric predictions from the adult model compared with observations. Descriptive overlap of 5th-95th percentile ranges is a pragmatic but weak criterion for similarity, so a formal margin-based approach would strengthen future work.

---

### Bottom Line
For pharmacometricians, this paper is a worked example of a prospectively planned, linked adult-pediatric popPK program that supported exposure-matching extrapolation and regulatory approval. LBM allometry with eGFR on $CL$ (adults) and a postmenstrual-age maturation function (children) captures the PK of this renally eliminated, extracellular agent. Exposure is clinically similar across ages and to established GBCAs, early imaging-window concentrations are robust to renal impairment, and later exposure rises predictably with falling eGFR. Be cautious with the severe renal impairment predictions (simulated only), the sparse pediatric structure and the high shrinkage on some IIV terms. The practical lesson is to seed the pediatric model from the adult base model and to plan the sparse pediatric design with simulation.

---

---

## 📊 Figures

![Continuous development of population pharmacokinetic models for gadoquatrane in the adult and pediatric population. Panel (a) gives an impression of the continuous develo]({{ site.baseurl }}/assets/digests/2026-12-03-pharmacokinetics-of-gadoquatrane-in-patients-of-all-ages-characterization/figures/fig_01.jpg)

![Comparison of observed and predicted Gd plasma concentrations following a single IV injection of gadoquatrane 0.04 mmol Gd/kg body weight in the pivotal phase III studies]({{ site.baseurl }}/assets/digests/2026-12-03-pharmacokinetics-of-gadoquatrane-in-patients-of-all-ages-characterization/figures/fig_02.jpg)

![Gadoquatrane exposure, clearance normalized to body weight, and MRI-relevant early Gd concentrations in adult participants without and with renal impairment, in virtual a]({{ site.baseurl }}/assets/digests/2026-12-03-pharmacokinetics-of-gadoquatrane-in-patients-of-all-ages-characterization/figures/fig_03.jpg)

![Relationship between renal function (eGFR) and body weight-normalized total clearance of gadoquatrane and gadobutrol in adults. This figure is an updated version of a fig]({{ site.baseurl }}/assets/digests/2026-12-03-pharmacokinetics-of-gadoquatrane-in-patients-of-all-ages-characterization/figures/fig_04.jpg)

![Gd concentrations observed in two phase III trials in adults after a single injection of gadoquatrane 0.04 mmol/kg bw (N= 691) or one of the comparator GBCAs gadobutrol (]({{ site.baseurl }}/assets/digests/2026-12-03-pharmacokinetics-of-gadoquatrane-in-patients-of-all-ages-characterization/figures/fig_05.jpg)
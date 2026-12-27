---
layout: post
title: "Virtual Bioequivalence Assessment of Long-Acting Injectable Suspensions Using PBPK Modeling: Part 2. Type I Error and Safe Space Analyses."
date: 2026-12-27
authors: "Morris Natalie M., Jamei Masoud, Alam Khondoker, Tsakalozou Eleftheria, Donnelly Mark, Feng Kairui, Bois Frederic Y."
journal: "The AAPS journal"
doi: "10.1208/s12248-026-01215-0"
paper_type: methodology
tags: [methodology, pbpk]
excerpt_text: "This study extends a physiologically based pharmacokinetic (PBPK) virtual bioequivalence workflow by locating formulation-level equivalence boundaries and estimating how often simulated trials falsely declare bioequivalence at those boundaries. For steady-state peak concentration, the model-implied mean particle-radius interval was $2.77$–$6.82\\,\\mu\\mathrm{m}$, but the range with at least $80\\%$ simulated power at $200$ subjects per arm was only $4.24$–$5.03\\,\\mu\\mathrm{m}$. Boundary rejection rates were near $5\\%$ for most trial sizes evaluated, conditional on the simulator and the estimated boundaries."
pdf_path: "/assets/digests/2026-12-27-virtual-bioequivalence-assessment-of-long-acting-injectable-suspensions-using/PMx_Virtual_Bioequivalence_Assessment_of_Lon_20261227.pdf"
retroactively_classified: false
---

**Content Source:** PMC Full Text

### Quick Take
This study extends a physiologically based pharmacokinetic (PBPK) virtual bioequivalence workflow by locating formulation-level equivalence boundaries and estimating how often simulated trials falsely declare bioequivalence at those boundaries. For steady-state peak concentration, the model-implied mean particle-radius interval was $2.77$–$6.82\,\mu\mathrm{m}$, but the range with at least $80\%$ simulated power at $200$ subjects per arm was only $4.24$–$5.03\,\mu\mathrm{m}$. Boundary rejection rates were near $5\%$ for most trial sizes evaluated, conditional on the simulator and the estimated boundaries.

---

### Executive Summary
Using a previously developed PBPK model for a three-month paliperidone palmitate suspension, Morris et al. varied initial mean particle radius, fitted a simulation-based relationship between radius and the test-to-reference geometric mean ratio (GMR) for steady-state peak concentration, and inverted that fit at GMRs of $0.80$ and $1.25$. They then applied two one-sided tests (TOST) to replicate parallel virtual trials at the estimated boundary formulations and overlaid a power map to identify a practical formulation safe space. The main contribution is to separate the population-level equivalence region from the smaller region where a finite trial is likely to demonstrate equivalence. The principal caveat is that this is a calibration exercise within one simulator: neither near-nominal rejection nor approximately $1\%$ numerical precision in the radius boundaries establishes that those boundaries are accurate in vivo.

---

### Scientific Context & Motivation
Average bioequivalence is defined by pharmacokinetic exposure ratios, whereas formulation development decisions are made in terms of critical quality attributes (CQAs). A mechanistic PBPK model can link the two, but the CQA values at which the population GMR reaches an equivalence margin generally have no closed-form solution. The workflow therefore addresses two distinct questions: where the model places the equivalence boundaries, and where a specified trial design has sufficient probability of demonstrating equivalence.

---

## ⚡ Methodological Snapshot
The first stage estimates the population exposure-ratio curve. The authors simulated a large reference cohort, generated test cohorts across mean initial particle radii, and increased simulation size near the expected boundaries. They assessed alternative transformations, fitted a weighted regression of steady-state peak-concentration GMR on log radius, and inverted the fitted curve at $0.80$ and $1.25$.

The second stage estimates finite-trial decision probabilities. At each estimated boundary, the authors assembled repeated parallel virtual trials from simulated subject pools and applied TOST to log-transformed PK outcomes. They repeated the procedure at different sample sizes and used a previously developed power mapping procedure to identify the interior radius range with at least $80\%$ power for a chosen design.

---

## 📐 Statistical Framework
The analysis uses frequentist average bioequivalence in a parallel design. On the log scale, the null states that the test–reference mean difference is no greater than $\log(0.80)$ or no less than $\log(1.25)$; equivalence requires rejection of both components at one-sided $\alpha=0.05$, corresponding to a $90\%$ CI fully within the margins. The validity of the usual t-based intervals depends on independent observations within and between arms and an appropriate sampling and variance model for log exposure. The mechanistic simulator supplies population log means and variances; inversion additionally requires an adequately specified GMR–radius curve with identifiable crossings. Evaluating two crossings probes calibration in the specified case but is not a uniform check over all null formulations or variance structures.

---

### Estimator Behavior
As simulated cohort sizes grow, sample mean log exposures estimate the simulator's population log means with diminishing Monte Carlo error. The inverted boundary is sensitive both to error in the fitted GMR and to the local slope: a shallow slope converts small GMR errors into larger radius errors. The authors report roughly $1\%$ numerical standard error for the radius estimates, but do not establish finite-sample bias or comparative efficiency of the inversion. Conditional on independent trial replicates and a fixed boundary, the pass fraction is unbiased for the corresponding simulated rejection probability, with precision improving at the inverse square root of the replicate count. This does not account for imperfect boundary placement, shared-reference uncertainty, or PBPK structural error.

---

### Validation Design
This is a simulation-based operating-characteristic study built on a PBPK model developed and validated in the companion paper, not a new external validation study. The authors used a $100{,}000$-subject reference pool and about $500{,}000$ subject simulations overall to estimate the boundary radii, beginning with $2{,}500$-subject test cohorts and increasing precision near the margins. They simulated $100$ trials per boundary at $500$ subjects per arm and used sampling without replacement from simulated pools to form more trials at smaller arm sizes, down to two per arm for illustration. Diagnostics included comparisons of regression transformations, rejection rates against the nominal $5\%$ benchmark, Clopper–Pearson intervals, and sensitivity to boundary misspecification. No independent clinical benchmark for the predicted boundaries or head-to-head comparison of boundary-search algorithms is reported.

---

### Applicability Boundaries
The approach is most straightforward when the PBPK model is qualified for the intended product and population, the CQA–exposure relationship is adequately sampled and locally invertible at both margins, and the endpoint that limits equivalence is established. The case study used a virtual healthy-subject population, varied only mean initial particle radius, and focused on steady-state peak concentration. Multiple CQAs, nonmonotonic exposure relationships, or a change in the limiting endpoint can produce curved or disconnected feasible regions that one-at-a-time analysis misses. The power-defined safe space must be recomputed if the population, variability, endpoints, trial design, or sample size changes.

---

### Comparison to Alternatives
In simpler models where $C_{max}$ or AUC is proportional to an empirical bioavailability parameter, boundary scenarios can be constructed directly without PBPK inversion. That is computationally cheaper but does not provide the same mechanistic link to in vitro formulation attributes. Direct Monte Carlo mapping across sampled CQA combinations can target the practical safe space without locating every theoretical boundary precisely, though it may require many evaluations in higher dimensions. Bayesian decision rules and reference-scaled approaches are discussed as extensions, not empirically benchmarked alternatives.

---

### Implementation Guidance
The authors used Simcyp Simulator 23 Release 2 for PBPK simulation and R 4.4.2 for analysis and graphics. They report approximately one hour per $2{,}500$ virtual subjects followed for $65$ weeks on a $26$-core Azure machine and roughly $200$ hours for the final boundary calculations, excluding additional development runs. In a new application, bracket each crossing, check the fitted relationship locally, and verify the candidate boundary GMRs with fresh simulations before estimating rejection rates. Plan the replicate count from the desired precision around $5\%$, document reference-pool reuse and the resampling scheme, and report uncertainty from boundary estimation separately from Monte Carlo uncertainty in the trial pass fraction.

---

## 📊 Key Findings
The reference formulation had a mean initial particle radius of $4.6357\,\mu\mathrm{m}$. The estimated test radii at GMRs of $1.25$ and $0.80$ were $2.77$ and $6.82\,\mu\mathrm{m}$, respectively. Rejection rates at both estimated boundaries were generally near $5\%$ for parallel trials with $100$–$500$ subjects per arm and were lower at smaller sizes. The paper illustrates Monte Carlo uncertainty around a $5\%$ rejection rate with $95\%$ Clopper–Pearson intervals of approximately $3$–$7\%$ for $500$ replicates and $1.6$–$11\%$ for $100$ replicates. At $200$ subjects per arm, the $\geq 80\%$-power safe space was $4.24$–$5.03\,\mu\mathrm{m}$, about one fifth of the width of the model-implied equivalence interval. Moving the nominal $2.77\,\mu\mathrm{m}$ boundary inward to $3.00\,\mu\mathrm{m}$ yielded a rejection rate near $20\%$ at $500$ per arm; this illustrates boundary-placement sensitivity, not a demonstrated $20\%$ false-positive rate at the true boundary.

---

### Strengths & Limitations

#### Strengths
- Separates the model-implied equivalence region from a design-specific safe space defined by target power.
- Uses large virtual cohorts to estimate exposure-ratio boundaries and repeated finite trials to estimate TOST operating characteristics.
- Reports Monte Carlo intervals, computational burden, and a sensitivity analysis showing the effect of boundary misplacement.
- Uses a mechanistic model that can incorporate in vitro formulation evidence rather than treating the formulation effect as a free exposure multiplier.

#### Limitations (Acknowledged by Authors)
- Simulated equivalence boundaries need not match in vivo boundaries; validity depends on model adequacy and the representativeness of the clinical data used to build it.
- The case study varies one CQA and focuses on one PK endpoint identified previously as the most stringent. Interacting CQAs can make boundary tracing considerably harder.
- The boundary search is computationally expensive, and small errors in radius can materially change estimated rejection probabilities.

#### Limitations (Expert Review)
- Boundary finding and calibration both rely on the same PBPK data-generating model; the study does not validate clinical consumer-risk control or assess robustness to PBPK misspecification.
- A common simulated reference mean induces correlation among estimated log GMRs. Inverse-variance weighting alone does not capture this covariance, and the reported Monte Carlo intervals do not propagate uncertainty from the fitted and inverted boundary relationship.
- At $500$ subjects per arm, $100$ replicates provide limited precision for distinguishing $5\%$ rejection from moderate inflation. Binomial interval interpretation also depends on how trials are assembled from the finite subject pools.
- An endpoint-specific calibration does not establish joint power or characterize the full null boundary when different PK endpoints constrain equivalence in different parts of the formulation space.

#### Generalizability
The workflow can transfer to other qualified PBPK or biopharmaceutics models with well-characterized CQA–exposure relationships. The numerical limits apply only to the evaluated product, virtual population, endpoint, and formulation perturbation; the safe space also depends on trial design and the chosen power threshold. More complex applications require joint CQA and endpoint assessment.

---

### Key Equations

**Model-implied log exposure ratio**

{% raw %}
$$
\Delta(r)=\mathbb{E}[\log C_{\max,ss,T}(r)]-\mathbb{E}[\log C_{\max,ss,R}],  \mathrm{GMR}(r)=\exp\{\Delta(r)\}
$$
{% endraw %}

This notation reconstructs the population estimand described in the text. For the specified virtual population, the radius boundaries are where this GMR equals 0.80 or 1.25.

**Empirical boundary inversion**

{% raw %}
$$
\widehat{\mathrm{GMR}}(r)=\hat\beta_0+\hat\beta_1\log r,  \hat r_q=\exp\{(q-\hat\beta_0)/\hat\beta_1\},  q\in\{0.80,1.25\}
$$
{% endraw %}

Reconstruction of the reported fit: the selected response was the GMR on its original scale, and the predictor was log radius. The authors describe weighting by inverse GMR variance on the log scale; the supplied text does not include coefficient values.

**Finite-trial bioequivalence probability and safe space**

{% raw %}
$$
p_n(r)=\Pr\left\{\mathrm{CI}_{90\%}[\widehat{\mathrm{GMR}}_n(r)]\subset(0.80,1.25)\right\},  \mathcal S_n=\{r:0.80<\mathrm{GMR}(r)<1.25,\ p_n(r)\ge0.80\}
$$
{% endraw %}

This formalizes the paper's decision rule and safe-space definition. The simulated pass fraction estimates boundary rejection probability at a null boundary and statistical power at an interior formulation.

---

### Figures & Tables

- **Figure 1**: Compares transformations of mean particle radius and steady-state peak-concentration GMR. The selected fit relates the untransformed GMR to log radius.
  - *Significance*: Shows the empirical relationship being inverted to locate the formulation boundaries.
- **Table 1**: Reports the fitted regression coefficients and their precision, as described in the main text. Numerical entries were not included in the supplied extract.
  - *Significance*: Documents precision of the fitted relationship, which should be distinguished from uncertainty in the inverted radii and from PBPK model uncertainty.
- **Figure 2**: Plots simulated TOST rejection rates against subjects per arm at both estimated particle-radius boundaries.
  - *Significance*: Shows near-nominal rejection for most evaluated sample sizes and more conservative behavior below $100$ subjects per arm.
- **Figure 3**: Overlays trial power on the model-implied radius region and identifies the $4.24$–$5.03\,\mu\mathrm{m}$ safe space for $200$ subjects per arm.
  - *Significance*: Shows how much narrower the design-specific safe space is than the population-level equivalence region and illustrates the asymmetry attributed to increasing variability with radius.

---

### Code & Reproducibility Assessment
The authors report that the Simcyp workspace and project R scripts are available through the Simcyp PBPK repository, with essential R scripts also in the supplement. Reproduction requires access to the proprietary simulator, the companion model specification, and the settings governing virtual populations, analytical error, and trial resampling. The supplied extract does not include the repository files, so their completeness was not verified.

---

### Supplementary Materials
No supplementary files were included in the supplied extract. The main text identifies supplemental algorithm details, essential R scripts, and a sensitivity analysis for the misspecified $3.00\,\mu\mathrm{m}$ boundary. The Simcyp workspace and R scripts are also reported to be available in the Simcyp PBPK repository.

---

### Future Directions
Validate the CQA–exposure relationship against independent formulation variants where data are available. Compare adaptive boundary searches with regression inversion at a matched simulation budget, propagate PBPK and boundary-estimation uncertainty, and extend the workflow to joint PK endpoints and interacting CQAs. Alternative trial designs, reference-scaled average bioequivalence, and Bayesian decision rules should be evaluated under their own operating characteristics.

---

### Expert Commentary
Under standard TOST assumptions, the boundary rejection probability is bounded above by the nominal one-sided alpha; it need not equal $5\%$ in finite samples because both one-sided tests must reject. This helps explain the conservative rejection rates in smaller trials. Larger trials make boundary placement more consequential: at a fixed point slightly inside the true model-implied equivalence region, increasing sample size raises the probability of correctly declaring equivalence. A high rejection rate at a purported boundary can therefore reflect a mislabeled scenario rather than a miscalibrated test.

---

### Bottom Line
Use the model-implied equivalence boundaries to calibrate the virtual analysis and the power-defined safe space to guide formulation development. Do not treat either as a clinically verified specification: confirm boundary placement, quantify simulation and model uncertainty separately, and assess all required PK endpoints before relying on the result for a regulatory decision.

---
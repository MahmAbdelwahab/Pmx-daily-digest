---
layout: post
title: "Counterfactual Biomarker Modeling for Efficacy Inference and Dose Finding in Uncontrolled Early-Phase Trials of Acute Organ Injury."
date: 2026-12-02
authors: "Chris Humphries, Alastair M. Kilpatrick, Jennifer A. Cartwright, Charlotte Potter, Anuruddika J. Fernando, Maria Elena Candela, Tak Yung Man, Rhona Aird, Kenneth J. Simpson, Marcus J. Lyall, Philip Starkey Lewis, Aryelly Rodriguez, Christopher J. Weir, James W. Dear, Stuart J. Forbes, Linus J. Schumacher"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70580"
paper_type: methodology
tags: [methodology]
excerpt_text: "The authors fit a per-patient Bayesian exponentially modified Gaussian (EMG) model to pre-treatment ALT to separate injury release from clearance. The extrapolated counterfactual residuals are compressed with functional PCA and adjusted for clearance rate by leave-one-out regression, and the resulting score is tested against a historical dose-zero anchor. In a bootstrap simulation of a $5\\times3$ dose-escalation trial the minimum detectable effect fell from a 67.5% to a 24.5% clearance increase. Much of this gain comes from pooling 115 historical patients as controls and from simulated effects matched to the score's design, so it is a best-case result. Prospective validation is pending in the MAIL phase 1 trial."
pdf_path: "/assets/digests/2026-12-02-counterfactual-biomarker-modeling-for-efficacy-inference-and-dose-finding-in/PMx_Counterfactual_Biomarker_Modeling_for_Ef_20261202.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
The authors fit a per-patient Bayesian exponentially modified Gaussian (EMG) model to pre-treatment ALT to separate injury release from clearance. The extrapolated counterfactual residuals are compressed with functional PCA and adjusted for clearance rate by leave-one-out regression, and the resulting score is tested against a historical dose-zero anchor. In a bootstrap simulation of a $5\times3$ dose-escalation trial the minimum detectable effect fell from a 67.5% to a 24.5% clearance increase. Much of this gain comes from pooling 115 historical patients as controls and from simulated effects matched to the score's design, so it is a best-case result. Prospective validation is pending in the MAIL phase 1 trial.

---

### Executive Summary
The paper proposes a multi-stage pipeline for efficacy inference in small, uncontrolled phase 1 trials of regenerative therapies for acute organ injury, developed in 195 acetaminophen-induced liver injury patients (2,036 ALT observations). Each patient's ALT trajectory is modeled with a Bayesian EMG (Gaussian injury release convolved with first-order clearance; parameters $A$, $\sigma$, $T$, $\lambda$, with baseline fixed at $30$ U/L, plus latent ingestion time and noise scale). A counterfactual 'predict-mode' fit using only pre-treatment data is extrapolated forward, and the $\log_2$ residuals are summarized with PACE functional PCA (three components, 95% of variance; $PC1$ 86.3%). $PC1$ is strongly collinear with $\log \lambda$ ($R^2 = 0.53$), so it is residualized by leave-one-out regression to give $PC1_{adj}$, and the historical cohort supplies the null distribution and dose-zero anchor. Supporting evidence includes a murine study ($n = 44$) in which ALT AUC tracked histological necrosis once time was accounted for (through-origin $R^2 = 0.91$), and a three-patient semi-synthetic overlay showing monotone $PC1_{adj}$ shifts. In a bootstrap resimulation (2,000 trials per effect size; 15 treated patients plus 115 anchors) the permutation slope test reached 80% power at a 24.5% top-cohort clearance increase, versus 67.5% for a Jonckheere-Terpstra analysis of anchored decay slopes (2.76-fold). Type I error was 5.7% versus 4.2%. Per-dose bootstrap distributions, a pairwise ranking matrix and a minimum-effective-dose histogram are offered as dose-finding outputs. Applied without retraining to four fomepizole case-series patients, the model gives per-patient $\sigma/T$ narrowing signatures in 3 of 4, in a pattern the authors say matches the proposed mechanism. They estimate a confirmatory trial would need 16 patients versus 200 for naive ALT change. The central methodological idea is sound and clearly articulated. However, the headline power gain is a mechanism-matched, in-distribution simulation and not an independent operating-characteristic evaluation. The comparator analysis was substituted by the authors, and the fomepizole analysis is a non-counterfactual $n = 4$ exercise.

---

### Scientific Context & Motivation
In acute organ injury (acetaminophen liver injury, MI, rhabdomyolysis, pancreatitis, neurological injury), a serum damage marker is the superposition of ongoing tissue release and first-order clearance of the marker. A naive decay-rate or change-from-baseline analysis is therefore confounded when treatment is given while injury is still evolving, which is exactly when acute-injury patients are treated. Phase 1 trials are also small (e.g., five dose cohorts of three), open-label and uncontrolled. Current practice (isotonic regression or monotone trend tests on raw biomarker change) is sensitive to treatment timing, baseline severity and between-patient clearance variability. The knowledge gap is a defensible within-patient counterfactual that can (i) support efficacy inference without concurrent controls, (ii) allow historical patients to anchor dose zero, and (iii) yield dose-response information. The FDA's January 2026 draft Bayesian guidance, as cited by the authors, endorses Bayesian dose finding and historical-data priors, but no operational template exists for acute injury. The exemplar is the planned MAIL trial of allogeneic alternatively activated macrophages, which is hypothesized to accelerate ALT clearance by expanding ERG-positive sinusoidal endothelium.

---

## ⚡ Methodological Snapshot
The pipeline has four stages. (1) A per-patient Bayesian EMG (PyMC/NUTS, 4 chains × 2,000 draws, target acceptance 0.99) is fitted to serial ALT, with weakly informative priors centred on published values, $y_0$ fixed at $30$ U/L, homoscedastic Gaussian noise, and a latent ingestion time (documented for $n = 96$, bounded informative prior for $n = 99$). (2) A 'predict-mode' fit using only pre-cutoff data (about 50% of post-peak amplitude in the simulated design) is extrapolated forward and the $\log_2$ residuals of observed versus predicted ALT are computed on a peak-normalized time axis. (3) PACE functional PCA gives three components (95.0%), and $PC1$ is regressed on $\log \lambda$ with leave-one-out refitting to obtain $PC1_{adj}$, which is by construction uncorrelated with pre-treatment kinetics. (4) Treatment scoring uses a permutation slope test of $PC1_{adj}$ on dose with a historical dose-zero anchor, a $-2\sigma_{LOO}$ per-patient detection threshold, and bootstrap per-dose distributions, a pairwise ranking matrix and a minimum-effective-dose histogram.

The design logic is that any systematic bias in extrapolating a single Gaussian EMG to later times is shared by untreated and treated patients, so the null (historical cohort) and the treated patients are compared through the same construction and detection is deviation from the null and not from zero. For injury-modifying drugs a different readout is used: per-patient posteriors of $\sigma$ and $T$ are compared with a cohort predictive distribution from log-scale OLS conditional on the patient's $\lambda$ and peak ALT ($n = 96$ SLTU controls; 1,000 refit replicates propagating coefficient and residual uncertainty).

Evidence layers are a murine ALT-AUC-to-necrosis calibration ($n = 44$), a human cohort ($n = 195$; 130 usable for the power simulation), semi-synthetic clearance overlays on 3 held-out patients, a 2,000-trial bootstrap resimulation of a $5\times3$ dose escalation, and a four-patient fomepizole case series.

---

## 📐 Statistical Framework
Structural assumptions: (a) the biomarker is released in proportion to injury, as a single Gaussian-in-time event; (b) clearance is first-order and patient-specific ($\lambda$), time-invariant and unsaturated; (c) baseline $y_0$ is fixed ($30$ U/L); (d) observation error is homoscedastic Gaussian on the ALT scale; (e) priors are weakly informative around published values, with an informative bounded prior on ingestion time. Inferential assumptions: (f) the historical cohort is exchangeable with future untreated trial patients after conditioning on the patient's own kinetics (via the LOO regression on $\log \lambda$); (g) the $PC1$-versus-$\log \lambda$ relation is linear, stable over eras and sites, and is the only first-order patient-level confounder (tested against $\log \sigma$ and ingestion time by LOO model comparison); (h) treatment effects act in the direction captured by $PC1$ (clearance acceleration), so a leftward $PC1_{adj}$ shift indicates efficacy; (i) the pre-treatment data identify the counterfactual well enough that extrapolation error is a smooth function of $\lambda$; (j) permutation exchangeability of dose labels under the null (historical patients at dose 0 and treated patients with no effect).

PACE yields scores by conditional expectation using a smoothed covariance, allowing sparse designs (≥3 observations). It is applied to $\log_2$ residuals with time normalized to each patient's ALT peak, so the score is robust to differing sampling schedules but implicitly assumes comparable residual time-shape across patients. Efficacy testing is a nonparametric slope permutation test with a one-sided $\alpha = 0.05$, and the per-patient decision rule is a fixed $-2\sigma_{LOO}$ threshold. For the injury-modifying analysis the paper uses conditional predictive distributions from OLS regressions on log-transformed parameters with parameter uncertainty bootstrap-propagated, with no formal error-rate calibration.

The 'Bayesian' element lives in the per-patient fits; the test statistics are computed from posterior-mean predictions and are frequentist. Whether posterior uncertainty of $\lambda$ and the counterfactual band propagates to $PC1_{adj}$ or to dose-level inference is not clearly described in the main text.

---

### Estimator Behavior
Convergence: NUTS at target acceptance 0.99 across 195 patients; 7 patients had $\hat{R} > 1.01$ on at least one parameter (Figure S4), and identifiability was assessed in Figure S5 (not reviewed). Priors: ten-fold CV-derived cohort-informed priors did not improve predictive accuracy, so pre-specified weak priors were retained. $T$ is partly prior-driven in the 99 patients with imputed ingestion time.

Bias: the single-Gaussian EMG under-predicts the post-cutoff trajectory (positive extrapolation bias that scales with clearance rate), which is why $PC1$ is 'collinear' with $\log \lambda$ ($R^2 = 0.53$, LOO variance reduction 0.52). LOO residualization removes the linear kinetics-dependent component. Remaining bias from non-linear or era-dependent shape differences is not addressed. The simulated null shows type I error of 5.7% (framework) versus 4.2% (protocol) at a nominal 5% ($\text{MC SE} \approx 0.5\%$), so the permutation test is approximately calibrated in a same-pool setting.

Efficiency/precision: the framework reached 80% power at $m^* = 0.489$ (24.5% top-dose clearance gain) versus $1.349$ (67.5%), with MC intervals of 23.9–24.9% and 65.9–68.9% (2.67–2.84-fold). Bootstrap cohort means have SD 4.8–6.9 $PC1_{adj}$ units versus 0.76 for the anchor, so inference is driven by the anchor and the dose trend and not by any single cohort of $n = 3$. Adjacent-dose separation probabilities are 0.65–0.72; 0.8 separation requires about 7 per cohort (lower pairs) and about 14 (highest). Power is lower-bounded by the p-value resolution of 299 permutations (minimum $P$ 0.003).

Not characterized: sensitivity to treatment-time distribution, number and spacing of pre-treatment samples (stated to improve precision but not quantified in the main text), per-patient false-positive/true-positive rates at $-2\sigma_{LOO}$, and the influence of the $|PC1| > 2$ SD gate.

---

### Validation Design
Four evidence layers. (1) Mouse anchoring: 45 APAP-dosed mice (44 analysed) culled at 8–48 h with 5 fasted controls; comparison of four feature-extraction approaches against histological necrosis; OLS log–log fit (RMSE 0.114, bias $< 0.01$). Single dose, male C57BL/6J, one cull per animal. (2) Human null cohort: 195 NHS Lothian patients (2008–2024; ALT $> 1{,}000$ U/L, ≥3 measurements); predict-mode versus full-data fits; internal consistency checks including 10-fold CV for priors, and correlation of EMG injury AUC with peak INR and bilirubin. No external cohort. (3) Semi-synthetic overlays on three held-out patients ($\lambda = 24, 25, 49$ h) with five permanent clearance increases (10–50%) applied to post-dose trajectories, preserving actual pre-dose data and noise; monotone $PC1_{adj}$ shift is shown with no detection rate. (4) Bootstrap trial simulation: $m \in \{0, 0.2, \ldots, 2.0\}$, 2,000 trials each, 15 patients (3 per cohort at 10–50% × $m$ clearance acceleration, applied by scaling posterior $\lambda$ by $1 + \delta$) sampled from a 130-patient eligible pool, with the remaining 115 as dose-zero anchor. Comparators were the framework permutation slope test (all 130) versus a Jonckheere-Terpstra test on anchored log-ALT decay slopes (15 treated only), both one-sided $\alpha = 0.05$. Two technical substitutions are disclosed. A global null ($m = 0$) gives the false-positive rate. Additional diagnostics: Monte Carlo intervals for MDE, cohort-size resampling (S6). The case-series transfer test ($n = 4$ fomepizole) is evaluated qualitatively against a mechanistic prediction. Not included: external or temporally split validation, drift or shift scenarios, misspecified effect shapes, informative-missingness scenarios, or per-patient ROC.

---

### Applicability Boundaries
Works best when: the biomarker is released in proportion to injury and cleared by first-order kinetics; a historical cohort of untreated-equivalent patients at the same severity threshold exists and is representative; at least one, and preferably ≥3, pre-treatment serial measurements are available; the therapy is expected to alter clearance (the mechanism $PC1_{adj}$ is tuned for), or to alter injury parameters ($\sigma$, $T$) when assessed via the cohort-conditional regression; and sampling schedules are broadly comparable with the historical data.

Fragile or unsupported when: patients present with no pre-peak sample or after the peak; release is multiphasic (e.g., troponin after PCI needs a multi-Gaussian model) or clearance saturates (Michaelis–Menten); sampling is informatively missing; the trial population differs from the historical cohort (severity, era, assay, regimens such as the $21$ h vs $12$ h acetylcysteine); the mechanism is unknown or produces a different residual shape; the drug acts early enough to change the pre-treatment fit; or dose-ranking decisions need to be made with $n = 3$ per cohort (separation probabilities are only 0.65–0.72 for adjacent doses). Cell-signalling molecules require different generative models. The need to re-derive eigenbasis, LOO coefficients and thresholds per indication and biomarker means the reported gains do not transfer without re-validation. The data-quality gate and treatment-timing relative to peak need to be specified a priori.

---

### Comparison to Alternatives
Versus the protocol analysis (isotonic regression or JT on raw change/decay slope): the framework reaches 80% power at an MDE of 24.5% versus 67.5% (2.76-fold), keeps type I error near nominal (5.7% vs 4.2%), and returns distributions and a pairwise/MED summary and not a binary verdict. However, the comparison is not like-for-like: the framework uses 115 additional historical anchors, whereas the comparator uses only the 15 treated; the comparator was a substitute analysis and not the exact protocol analysis; and the simulated effect is matched to the score. Relative advantages not tested here include adjusting the naive analysis for baseline ALT and decay rate, hierarchical mixed-effects models of log-ALT trajectories with covariate adjustment, or Bayesian historical-borrowing models (power/commensurate/robust-mixture priors). Compared with standard historical-control approaches, the within-patient counterfactual is claimed to remove patient-level confounding (baseline severity, peak ALT, timing, $\lambda$) so that the historical cohort can be used as an anchor, which is a conceptually attractive alternative to propensity-adjusted level comparisons, though not benchmarked against them. Compared with joint PK/PD or nonlinear mixed-effects modeling, the pipeline is less parametric in treatment effect but requires a two-stage approach (fit, then score), losing some efficiency and propagating uncertainty less coherently. For dose finding, it provides a post-hoc, threshold-based MED and pairwise ranking, not a formal dose-response model or model-based design such as CRM/BOIN, and no operating characteristics for dose selection are given beyond the single scenario (35% correct MED selection).

---

### Implementation Guidance
Software: Python 3.12.7, PyMC 5.21.1 (NUTS), ArviZ 0.18.0, NumPy 1.26, pandas 2.1, scikit-learn 1.4; code archived on Zenodo (ref. 37), with LLM-assisted script generation disclosed. Computation: 195 patient-level NUTS fits with 4 chains × (1,000 tune + 2,000 draws) at target acceptance 0.99. This is modest per patient but needs convergence triage (7 patients with $\hat{R} > 1.01$ here) and repeated predict-mode and full-data fits; the permutation tests (299 per trial × 2,000 trials × 9 multipliers) are cheap once scores exist.

Practical advice: (1) Pre-specify the kinetic model, priors, historical cohort definition and severity threshold, the PACE smoothing, the LOO regression, the $-2\sigma_{LOO}$ threshold and the permutation test in the SAP before unblinding. (2) Fit the historical cohort in predict-mode with cutoffs that mimic the planned dosing-time distribution relative to peak, and check calibration of the null by repeating the 'untreated' simulation with realistic sampling. (3) Apply the $|PC1| > 2$ SD gate only to the historical cohort, not to treated patients. (4) Verify the $PC1$–$\log \lambda$ relation and residual shape on any new site or era (drift diagnostics) and re-run semi-synthetic overlays with known effects before first use. (5) Use at least 3 pre-treatment ALT points, record ingestion time where possible, and report $\hat{R}$, ESS and divergences per patient. (6) Increase permutations beyond 299 for finer p-value resolution in confirmatory use. (7) Interpret dose outputs conservatively: expect about 7–14 patients per cohort for adjacent-dose discrimination, and treat the MED distribution as descriptive. Data access to the NHS Lothian cohort needs a data sharing agreement, so a local historical cohort will be needed for other applications.

---

## 📊 Key Findings
(1) Mouse (APAP 350 mg/kg, $n = 44$): ALT AUC outperformed point and peak-anchored features at every timepoint from 13 h. A log–log OLS of necrosis on time and AUC gave $\theta_1 = 4.07\times10^{-5}$ and $\theta_2 = -0.914$ (both $P < 0.001$), through-origin $R^2 = 0.91$, RMSE 0.114, and limits of agreement −0.22 to 0.23. A time-decay correction was needed, which the authors read as AUC conflating release and clearance. (2) Human cohort: 195 patients, 2,036 observations (median 9 per patient); NUTS fits converged with $\hat{R} \le 1.01$ except in 7 patients. Ten-fold CV-derived priors did not improve prediction. (3) PACE on predict-mode residuals: 3 components retained (95.0%); $PC1$ regressed on $\log \lambda$ with intercept 86.34, $\beta = -23.57$, $R^2 = 0.53$ and LOO variance reduction 0.52 ($n = 183$ after a $|PC1| > 2$ SD gate). (4) Semi-synthetic overlay (3 held-out patients, 10–50% clearance gains) gave monotone leftward $PC1_{adj}$ shifts, with no quantified detection rate. (5) Bootstrap trial simulation: MDE at 80% power was 24.5% (framework; $m^* = 0.489$) versus 67.5% (protocol analysis; $m^* = 1.349$), a 2.76-fold improvement (MC interval 2.67–2.84). Type I error was 5.7% versus 4.2% (nominal 5%, $\text{MC SE} \approx 0.5\%$). (6) Dose-level outputs at $m = 1$: the pairwise ranking probability was 0.97 for the widest separation and 0.65–0.72 for adjacent doses. The MED histogram picked dose 4 in only 35% of trials. About 7 patients per cohort (lower pairs) and about 14 (highest pair) were needed to separate adjacent doses with probability 0.8. (7) Fomepizole ($n = 4$, fits to all data, cohort-conditional regressions): $\sigma$-narrowing in P1–P3 (dosed during established hepatotoxicity) and none in P4 (early dosing); no consistent $\lambda$ shift. A phase 2 trial powered on the $\sigma$ signature would need 16 patients, versus 200 for a naive ALT-change analysis powered on a 42% effect.

---

### Strengths & Limitations

#### Strengths
- Correctly identifies and formalizes a real structural problem: release and clearance are confounded in damage-biomarker kinetics, and treatment timing overlaps both processes.
- Strict separation of predict-mode fits (post-cutoff data held out) from full-data fits is used consistently, so the residual eigenbasis and null distribution are built by the same construction as treated-patient scores. Common-mode extrapolation error cancels because the null is referenced to untreated patients with the same kinetics.
- Uses PACE/conditional-expectation scoring, which handles sparse, irregular sampling (as few as 3 observations), a realistic constraint for routine acute-care data.
- Leave-one-out residualization of $PC1$ on $\log \lambda$ avoids in-sample overfitting of the adjustment. Predictor selection was by LOO comparison, and two-predictor alternatives ($\log \sigma$, ingestion time) were tested and rejected.
- Permutation-based slope test gives distribution-free inference. It integrates a dose-zero anchor of 115 historical patients, and its type I error is approximately nominal.
- Multiple-source validation: mouse histology anchoring, human clinical-marker correlation (INR, bilirubin), semi-synthetic overlay, bootstrap trial resimulation, an out-of-mechanism case series, and prior sensitivity/CV analyses.
- Outputs are distributional (per-dose distributions, pairwise ranking, MED histogram), with honest statements that three-patient cohorts are not individually conclusive and that detection sensitivity is not clinical benefit.
- Transparent about the power-analysis substitutions and the limits of the case-series analysis. Code is on Zenodo, versions are pinned, and the approach is pre-specified in the MAIL SAP for prospective testing.
- Reports a Monte Carlo error on the MDE and on the type I error rate, and states which uncertainty sources are not covered (the historical cohort as a single sample).

#### Limitations (Acknowledged by Authors)
- Requires at least one pre-treatment ALT, and in practice ≥3 serial measurements; patients presenting after peak with no earlier sample cannot be scored.
- Assumes first-order clearance and a single-Gaussian injury event. Saturable clearance or multiphasic release (e.g., troponin) would require a different kinetic model.
- Ingestion time was documented for only 96 patients and imputed for 99 under an informative prior, so $T$ is partly prior-driven in half the cohort.
- Informative missingness (sampling tied to clinical acuity) is not addressed in the main analysis; sensitivity analyses are suggested, not performed.
- The historical cohort was enriched from a transplant unit; residual drift in shape or in the $PC1$–$\log \lambda$ relationship over time is not removed.
- The power simulation and semi-synthetic validation impose a clearance-acceleration effect, the signal $PC1_{adj}$ is designed to detect, so they represent a mechanism-matched best case.
- Cannot be applied blind to a drug of unknown mechanism. The fomepizole analysis uses survivor-biased published case data and supports no efficacy claim; a single-Gaussian EMG cannot represent injury truncated mid-rise.
- Gains are properties of this biomarker, cohort and mechanism. Re-estimation of kinetic model, eigenbasis, LOO coefficients and threshold is needed elsewhere. Detection sensitivity does not equal clinical benefit; validation in trial data is pending.

#### Limitations (Expert Review)
- Power-comparison asymmetry: the framework test uses 130 patients (115 anchors plus 15 treated), whereas the comparator analyzes only the 15 treated patients. A material part of the 2.76-fold gain therefore comes from borrowing historical controls and not from the counterfactual score itself. No ablation (e.g., a historical-anchored analysis of raw or kinetically adjusted slopes, or a protocol analysis also given the anchor) separates these contributions.
- The comparator is not the protocol's actual analysis: isotonic regression on day-7 change from baseline was replaced by Jonckheere-Terpstra on an anchored OLS log-ALT slope. The authors flag this, but the resulting MDE (67.5%) is a property of that substitute. A stronger and fairer comparator (e.g., adjusting for baseline ALT, timing and a simple decay-rate covariate, or a mixed-effects log-ALT slope model) would give a more informative benchmark.
- Trial and historical patients are bootstrap draws from the same 130-patient pool with effects layered on, so exchangeability between anchor and treated patients holds by construction. The simulation therefore cannot test the main real-world risk: era drift, differing eligibility, differing sampling schedules, and different treatment-time distributions relative to peak. The 5.7% type I error is thus a best-case check.
- Eigenbasis and null are estimated on all 195 patients, including the 130 later resampled as simulated trial patients, and the $|PC1| > 2$ SD gate is applied to the cohort. How the gate is applied to treated patients is not described. If it were applied to treated patients, large true effects could be excluded; it must be pre-specified as cohort-only or restricted to pre-treatment-based criteria.
- Although described as 'Bayesian', the downstream inference is frequentist: posterior-mean predictions feed PACE scores, and p-values come from permutation. Per-patient posterior uncertainty in $\lambda$ and in the counterfactual band is not obviously propagated into $PC1_{adj}$, and 'per-dose posterior' is in effect a bootstrap distribution of cohort means. Uncertainty in patients with sparse or poorly identified fits (7 with $\hat{R} > 1.01$) is not shown to be handled coherently.
- Dose-finding claims are stronger than the results: adjacent-dose separation probabilities of 0.65–0.72, correct MED identification of dose 4 in only 35% of trials, and 7–14 patients per cohort needed for 0.8 separation. The simulated dose-response is a prescribed linear 10–50% ladder, with no plateau, non-monotone or toxicity scenarios simulated. The statement that this may remove separate phase 2 dose-finding is not supported. The MED is defined by a cohort-mean crossing of a $-2\sigma_{LOO}$ threshold, which depends heavily on $n = 3$ noise and has no formal error control.
- Error mismatch: the EMG is fitted with homoscedastic Gaussian noise on the ALT scale, while residuals are analyzed on the $\log_2$ scale. Late low-ALT points then carry disproportionate relative error, and $PC1$'s strong $\lambda$ dependence (86% of variance) suggests the scores largely encode extrapolation behavior rather than independent information. The residual $\lambda$-adjustment depends on a linear form fitted on the data and on 12 gated-out patients.
- Effect-size parameterization: the 24.5% MDE refers to the top-dose clearance gain in a graded ladder ($m^* \times 50\%$), not an average or per-patient effect. The threshold for a single patient ($-2\sigma_{LOO}$) and the group-level slope test are different operating points, and the paper does not quantify per-patient detection sensitivity/specificity. The three-patient semi-synthetic overlay gives no detection rates.
- The mouse validation is cross-sectional (one cull per animal, single dose, male C57BL/6J, a single hepatotoxicant). Through-origin $R^2$ on a back-transformed log–log fit is uncentered and inflated relative to ordinary $R^2$, and the time exponent absorbs much of the clearance effect, so it only supports a loose 'AUC tracks necrosis' claim and not the human deconvolution itself. The mouse AUC is also derived from within-animal-time data, while human validation relies on correlations of the Gaussian injury AUC with INR and bilirubin (indirect).
- Fomepizole analysis departs from the counterfactual framework: it fits all data including post-dose points and compares posterior $\sigma$/$T$ against a cohort-conditional regression ($n = 96$ SLTU controls). It has no formal error calibration (no multiplicity control; $P(\sigma < \text{cohort})$ for four patients), and the stage-dependent interpretation (3 positive, 1 negative, with P4 also having the lowest peak ALT) was constructed alongside the data, with potential selection and confounding by severity and dosing time. The projected sample size of 16 versus 200 is based on a rate estimated from $n = 4$ (winner's-curse risk) and compares different endpoints; the naive-analysis effect (42%) is assumed. It is a design heuristic, not an operating-characteristic result.
- Reproducibility and independence: human data are not shareable and code was LLM-assisted (disclosed; code is on Zenodo). Several authors are investigators of the evaluated trial and affiliated with the sponsor company; independent replication will be needed. Many details (priors, gating, PACE smoothing, bootstrap resampling) are in supplements that were not available for this review.

#### Generalizability
Methodologically portable (PACE, LOO residualization, permutation slope with historical anchor) but empirically specific. Evidence comes from one indication (APAP injury in a single Scottish healthcare system), one biomarker (ALT) and one simulated mechanism (clearance acceleration). Any new indication needs a validated release–clearance model, a sufficiently large historical cohort at the same severity threshold, re-derived eigenbasis and LOO coefficients, and re-verification that an imposed known effect is recovered. Performance under cohort drift, different mechanisms, and real, non-bootstrap trial data is unproven.

---

### Key Equations

**Exponentially modified Gaussian (EMG) release–clearance model**

{% raw %}
$$
y(t) = y_0 + \frac{A}{2\lambda}\exp\left(\frac{T-t}{\lambda}+\frac{\sigma^{2}}{2\lambda^{2}}\right)\operatorname{erfc}\left(\frac{1}{\sqrt{2}}\left[\frac{\sigma}{\lambda}+\frac{T-t}{\sigma}\right]\right),  y_{obs}\sim\mathcal{N}(y(t),\sigma_{meas}^{2})
$$
{% endraw %}

Standard EMG form (Gaussian injury release with centre $T$ and width $\sigma$, convolved with first-order clearance of time constant $\lambda$), reconstructed by the reviewer because no equations were extracted; the paper's exact amplitude parameterization of $A$ may differ. $y_0$ is fixed at $30$ U/L; $A$, $\sigma$, $T$, $\lambda$, ingestion time and $\sigma_{meas}$ are inferred per patient.

**Counterfactual residual and PC1 adjustment (leave-one-out)**

{% raw %}
$$
r_i(t)=\log_2 y_i^{obs}(t)-\log_2 \hat y_i^{ pre}(t);  PC1^{adj}_i = PC1_i-\left(\hat\beta_0^{(-i)}+\hat\beta_1^{(-i)}\log\lambda_i\right)
$$
{% endraw %}

Residuals of observed ALT against the pre-treatment-only EMG forecast are projected onto the PACE eigenbasis to give $PC1$; the LOO regression on $\log \lambda$ (full-data $\beta_0 \approx 86.34$, $\beta_1 \approx -23.57$) removes the kinetics-dependent extrapolation component, and detection uses a $-2\sigma_{LOO}$ threshold.

**Murine necrosis–ALT AUC surrogate relation**

{% raw %}
$$
\text{Necrosis}_i=\theta_1  t_i^{\theta_2} \text{AUC}_{ALT,i},  \theta_1=4.07\times10^{-5},\ \theta_2=-0.914
$$
{% endraw %}

Log–log OLS fit across 44 APAP-treated mice showing that cumulative ALT exposure, corrected by a power-decay function of time since injury, predicts histological necrosis (through-origin $R^2 = 0.91$).

**Permutation slope test on dose with historical anchor**

{% raw %}
$$
T_{obs}=\hat b\big(PC1^{adj}\sim d\big),  p=\frac{1+\#\{b: T^{(b)}\le T_{obs}\}}{1+B},\ B=299
$$
{% endraw %}

Slope of $PC1_{adj}$ on dose level (dose zero = historical cohort) tested by permuting dose labels, one-sided $\alpha = 0.05$; minimum attainable $P$ is about 0.003. This form is reconstructed from the described method.

**Minimum detectable effect by linear interpolation**

{% raw %}
$$
m^{*}=m_k+\frac{0.80-\pi(m_k)}{\pi(m_{k+1})-\pi(m_k)} (m_{k+1}-m_k),  MDE=m^{*}\times 50\%
$$
{% endraw %}

Power $\pi(m)$ from 2,000 bootstrap trials per multiplier; $m^* = 0.489$ (framework) and $1.349$ (protocol) correspond to top-cohort clearance increases of 24.5% and 67.5%, a ratio of 2.76.

---

### Figures & Tables

- **Figure 1**: Schematic of the release–clearance confounding problem, the EMG decomposition and the seven-step pipeline from serial ALT to per-dose distributions and minimum effective dose.
  - *Significance*: Best single summary of the method and where uncertainty enters at each step; useful for reviewing what is and is not propagated.
- **Figure 2**: Mouse validation: necrosis/AUC ratio as a power-decay in time ($\theta_1 = 4.07\times10^{-5}$, $\theta_2 = -0.914$), log–log fit ($R^2 = 0.91$), and H&E segmentation examples.
  - *Significance*: Foundational assumption that cumulative biomarker exposure tracks injury. Note that the through-origin $R^2$ and the time-correction term limit how much this supports human deconvolution.
- **Figure 3**: Posterior EMG fit versus pre-intervention-only counterfactual fit for a representative patient, and raw versus LOO-adjusted residual trajectories coloured by $\lambda$.
  - *Significance*: Shows the $\lambda$-dependent extrapolation bias in untreated patients that motivates the adjustment, and what 'predict-mode' means in practice.
- **Figure 4**: PACE eigenfunctions, variance explained (95.0% for three components), PC scatterplots, $PC1$ versus $\log \lambda$ with the LOO line ($n = 183$ fitted), and the waterfall of $PC1_{adj}$.
  - *Significance*: Establishes that $PC1$ largely encodes the $\lambda$-dependent behaviour and that LOO residualization yields a null score that can serve as the historical anchor.
- **Figure 5**: Three held-out patients overlaid at 0% and 10–50% imposed clearance increases within the 195-patient null scatter in $PC1_{adj}$ space.
  - *Significance*: Only direct demonstration of response monotonicity at patient level. It involves $n = 3$ patients and gives no detection-rate estimates.
- **Figure 6**: Simulated phase 1 operating characteristics: power curves and MDE (24.5% vs 67.5%), per-dose bootstrap distributions, pairwise ranking matrix, and MED histogram.
  - *Significance*: Core quantitative evidence for the headline claims. Interpret with the caveats on sample-size asymmetry, same-pool exchangeability, and mechanism-matched effects. The 35% MED correctness is the clearest indication of dose-finding limits.
- **Figure 7**: Fomepizole case series: mechanism prediction, per-patient posterior $\sigma$ and $T$ against the cohort predictive distribution, $P(\sigma < \text{cohort})$ and $P(T < \text{cohort})$ for P1–P4, and observed trajectories.
  - *Significance*: Demonstrates transfer to an injury-modifying mechanism without retraining, but $n = 4$, all-data fits and no calibration of the signature probabilities make it hypothesis-generating only.

---

### Code & Reproducibility Assessment
Code deposited on Zenodo (ref. 37; not reviewed here), with pinned software versions (Python 3.12.7, PyMC 5.21.1, ArviZ 0.18.0, NumPy 1.26, pandas 2.1, scikit-learn 1.4). Mouse ALT/histology data are in Table S4. Human NHS Lothian data cannot be shared (Caldicott Guardian restrictions; access via data-sharing agreement), so end-to-end reproduction of the null cohort is not possible for outside groups. The authors disclose that Claude LLMs were used to generate analysis scripts, which makes independent code review and unit testing of the PACE, LOO and permutation components advisable. Seeds, prior specifications, PACE smoothing parameters and the $|PC1| > 2$ SD gate details are in supplementary methods (S2–S6), which were not provided for this review. Reporting followed ARRIVE 2.0 and STROBE.

---

### Supplementary Materials
No supplementary materials were provided in the extraction. The main text references Supplementary Methods S1–S6 (husbandry, priors, PACE smoothing, LOO regression and exclusions, fomepizole control-fit uncertainty propagation, data-quality gate, bootstrap/Monte Carlo and cohort-size resampling), Tables S1–S6 (cohort characteristics, convergence diagnostics, cross-validation consistency, mouse data, feature comparison, fomepizole composites), Figures S1–S19 (including convergence, identifiability, per-patient fits, semi-synthetic trajectories and sample-size analyses), and Notes S1–S6 (including comparator-cohort and prior sensitivity, a peak-restricted non-parametric sensitivity analysis, and the fomepizole sample-size calculation). Key assumptions such as priors, smoothing choices and the exclusion gate cannot be fully assessed without them.

---

### Future Directions
(1) Prospective evaluation in the MAIL phase 1 trial, with pre-specified type I error and detection-rate reporting, including drift diagnostics of $PC1$ versus $\log \lambda$ between historical and trial patients. (2) Ablation studies separating the contributions of historical-anchor borrowing, kinetic adjustment and EMG deconvolution, and benchmarking against stronger comparators (mixed-effects log-ALT decay models with covariates, Bayesian hierarchical borrowing with power or commensurate priors, and a joint nonlinear mixed-effects model of release and clearance). (3) Simulation under misspecified effects (injury truncation, delayed or transient effects, saturating or non-monotone dose-response, plateau scenarios) and under cohort shift, informative sampling and variable dosing relative to peak. (4) A fully Bayesian propagation of per-patient posterior uncertainty ($\lambda$, counterfactual band) into the score, and a formal Bayesian dose-response model (e.g., Emax/isotonic with a historical-anchor prior) in place of bootstrap cohort distributions and the threshold-based MED. (5) Formal decision-theoretic dose-selection operating characteristics (probability of correct MED, overdose and underdose rates) and comparison with model-assisted designs such as BOIN or CRM combined with biomarker endpoints. (6) Extensions to troponin, creatine kinase, miR-122 and K18, and to multi-Gaussian or saturable-clearance models. (7) Independent external historical cohorts and multi-site validation, plus investigation of mechanism-agnostic detection (multiple PCs, multivariate tests).

---

### Expert Commentary
The core insight is correct and underused: when a biomarker integrates release and clearance, conditioning on the patient's own pre-treatment kinetics converts a between-patient comparison into a within-patient prediction problem, and a historical cohort of 'untreated-equivalent' patients is then exploitable because the score is referenced to the same construction. This is closely related to model-based residual (prediction-error) PD scoring and historical-control borrowing, and the PACE/LOO machinery is a reasonable way to handle sparse sampling.

My main concern is attribution of the gain. A 15-patient test versus a 130-patient test will have more power regardless of the score, and the simulation is designed so the treated and anchor patients are exchangeable and the effect lives in the direction $PC1_{adj}$ is built to detect. A fair evaluation should (a) give the comparator the same historical anchor and baseline/kinetic covariates, (b) simulate cohort shift and non-clearance mechanisms, and (c) report per-patient ROC characteristics. Also note that $PC1$ is dominated by $\log \lambda$ dependence ($R^2 = 0.53$), meaning the residual signal after adjustment is a minor fraction of the $PC1$ variance; how stable the LOO coefficient is across eras is therefore the key assumption, and the authors rightly flag it.

The dose-finding claims need more tempering: adjacent-dose probabilities of 0.65–0.72 and correct MED selection of 35% show that $n = 3$ cohorts remain a weak basis for dose decisions, as the authors partly acknowledge by calling for 7–14 per cohort. The framework adds information relative to a null result, but it does not replace phase 2 dose-ranging. For the fomepizole example, the useful message is a design heuristic (parameter-level endpoints may be more sensitive than raw ALT change); the 16-versus-200 figure should not be quoted without the caveats about $n = 4$, post-hoc staging, and non-counterfactual fits.

Practically, the pipeline is computationally modest (195 NUTS fits at 0.99 target acceptance), but the critical work is in governance: lock the kinetic model, cohort, gating, threshold and test before unblinding, and handle the $|PC1| > 2$ SD gate so it cannot silently exclude responders. Given author involvement in the trial and sponsor, independent replication of the prospective analysis would add credibility.

---

### Bottom Line
This is a well-conceived within-patient counterfactual approach to a real problem. It is most useful as a pre-specified secondary analysis for phase 1 acute-injury trials where a historical cohort and a credible release–clearance model exist. The reported 2.76-fold MDE gain should be viewed as a best-case upper bound: it combines historical-control borrowing, a mechanism-matched simulated effect, and a substituted comparator. Dose-finding outputs are exploratory and underpowered at $n = 3$ per cohort, and the fomepizole signatures are hypothesis-generating. Practitioners should reproduce the null calibration locally, test drift robustness and ablate the contribution of historical anchoring before relying on it. The MAIL trial analysis will be the first real test.

---

---

## 📊 Figures

![The counterfactual inference problem and the exponentially modified Gaussian decomposition. (a) The deconvolution problem: serum biomarkers in acute organ injury reflect ]({{ site.baseurl }}/assets/digests/2026-12-02-counterfactual-biomarker-modeling-for-efficacy-inference-and-dose-finding-in/figures/fig_01.jpg)

![Cumulative ALT exposure is a quantitative surrogate for histological necrosis. (a) The ratio of histological necrosis to cumulative ALT AUC for each of 44 acetaminophen-t]({{ site.baseurl }}/assets/digests/2026-12-02-counterfactual-biomarker-modeling-for-efficacy-inference-and-dose-finding-in/figures/fig_02.jpg)

![EMG model fits, counterfactual prediction, and population-level residuals. (a) Posterior EMG fit (red line, 95% credible interval shading) to all observations (black poin]({{ site.baseurl }}/assets/digests/2026-12-02-counterfactual-biomarker-modeling-for-efficacy-inference-and-dose-finding-in/figures/fig_03.jpg)

![Functional PCA of model residuals and leave-one-out regression adjustment. (a) The three PACE eigenfunctions capturing the dominant modes of residual variation in the pos]({{ site.baseurl }}/assets/digests/2026-12-02-counterfactual-biomarker-modeling-for-efficacy-inference-and-dose-finding-in/figures/fig_04.jpg)

![Semi-synthetic patient validation in PC1adjspace. Scatter of all 195 patients of the null cohort, each scored by the same predict-mode construction (gray circles), overla]({{ site.baseurl }}/assets/digests/2026-12-02-counterfactual-biomarker-modeling-for-efficacy-inference-and-dose-finding-in/figures/fig_05.jpg)

![Statistical power and dose-finding support in a simulated phase 1 cell-therapy dose escalation. (a) Minimum detectable effect (MDE): The framework reaches 80% power at a ]({{ site.baseurl }}/assets/digests/2026-12-02-counterfactual-biomarker-modeling-for-efficacy-inference-and-dose-finding-in/figures/fig_06.jpg)

![Per-patient pharmacodynamic signatures for an injury-modifying drug. (a) Mechanism prediction: untreated cohort archetype (gray) compared with the predicted fomepizole cu]({{ site.baseurl }}/assets/digests/2026-12-02-counterfactual-biomarker-modeling-for-efficacy-inference-and-dose-finding-in/figures/fig_07.jpg)
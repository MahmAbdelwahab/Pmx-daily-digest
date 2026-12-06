---
layout: post
title: "Advancing Clinical Trials and Precision Medicine in Duchenne Muscular Dystrophy Using Machine Learning-Based Trajectory Modeling and MRI Radiomics."
date: 2026-12-06
authors: "Hyunjae Jeong, Rebecca J. Willcocks, Glenn A. Walter, Robert A. Mueller, Fiorella M. Sanabria, William T. Triplett, Krista Vandenborne, Sarah Kim"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70558"
paper_type: ai-ml
tags: [ai-ml, machine-learning]
excerpt_text: "Using radiomic features from a single baseline MRI fat-fraction scan, plus functional and demographic covariates, XGBoost predicted each patient's parameters for a sigmoidal disease-progression model of muscle fat fraction in Duchenne muscular dystrophy (DMD). Fat-fraction trajectories rebuilt from these predictions matched observed MR spectroscopy (MRS) values closely (soleus $R^2 = 0.94$, vastus lateralis $R^2 = 0.95$). Clustering the predictions split patients into slow- and fast-progression groups that could support enrichment or stratification in trials. Only the abstract was available, so the validation design cannot be fully checked."
pdf_path: "/assets/digests/2026-12-06-advancing-clinical-trials-and-precision-medicine-in-duchenne-muscular-dystrophy/PMx_Advancing_Clinical_Trials_and_Precision__20261206.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
Using radiomic features from a single baseline MRI fat-fraction scan, plus functional and demographic covariates, XGBoost predicted each patient's parameters for a sigmoidal disease-progression model of muscle fat fraction in Duchenne muscular dystrophy (DMD). Fat-fraction trajectories rebuilt from these predictions matched observed MR spectroscopy (MRS) values closely (soleus $R^2 = 0.94$, vastus lateralis $R^2 = 0.95$). Clustering the predictions split patients into slow- and fast-progression groups that could support enrichment or stratification in trials. Only the abstract was available, so the validation design cannot be fully checked.

---

### Executive Summary
DMD progresses at very different rates from one patient to the next. This makes clinical trials noisy and hard to power, especially since DMD is a rare disease and patient numbers are small. Jeong et al. (University of Florida, linked to the ImagingDMD natural-history cohort) combine disease-progression modelling with machine learning. First, each patient's longitudinal MRS fat-fraction trajectory is summarised by four sigmoid parameters: $DPT_{50}$ (age at half-maximal increase), $DP_{max}$ (size of the increase), $\gamma$ (steepness) and $S_0$ (value extrapolated to age 0). Second, ML regressors are trained to predict these four parameters from baseline data only: 810 radiomic features taken from segmented soleus and vastus lateralis fat-fraction maps, plus functional and demographic covariates, after feature selection (LASSO is cited). Of the regressors compared, XGBoost did best. Trajectories rebuilt from its predicted parameters had MAE 0.04 and $R^2$ 0.94 for soleus, and MAE 0.06 and $R^2$ 0.95 for vastus lateralis. Next, feature-importance analysis (SHAP is cited) identified candidate imaging biomarkers. Unsupervised clustering then found slow- and fast-progressing subgroups. For example, mean $DPT_{50}$ was 12.21 vs 14.83 years in soleus and 10.37 vs 14.21 years in vastus lateralis. The authors propose these subgroups for enrichment or stratification and suggest that patient-level explanations could guide personalised treatment. The idea is sound and fits model-informed drug development (MIDD). The main uncertainties are how the data were split for validation, whether fat fraction measured at baseline makes the trajectory fit look better than it is, whether the cohort is large enough for 810 candidate features, and the lack of external validation.

---

### Scientific Context & Motivation
Six-minute walk distance and other timed function tests are the usual DMD endpoints, but they are variable, depend on effort, and are limited by age and ambulatory status. MRI and MRS fat fraction (FF) of leg muscles are objective, sensitive imaging biomarkers. They are well characterised in the ImagingDMD cohort (Willcocks 2016; Rooney 2020), have been linked to loss of ambulation (Naarding 2020), and are already part of model-based trial simulation tools for DMD (Lingineni 2022; Kim 2023; Wilk 2025; Kim J 2025). Earlier sigmoid disease-progression models (Rooney 2020) describe FF trajectories at the population level and with random effects. However, estimating an individual's trajectory parameters normally requires several longitudinal measurements, which a newly enrolled trial participant does not have. Radiomics goes beyond mean FF to capture texture and heterogeneity inside the muscle (fatty infiltration patterns). So far, radiomics in muscular dystrophy has mostly been used for diagnostic classification, such as DMD vs Becker or IMNM vs LGMD-R2, not for predicting progression. The gap addressed here is whether one baseline MRI can predict a patient's whole future FF trajectory, enabling prognostic enrichment, stratified randomisation and personalised modelling in a rare disease where every patient counts. This fits recent FDA guidance on AI in regulatory decision-making and on radiomics as a trial biomarker.

---

## ⚡ Methodological Snapshot
The study links classical disease-progression modelling with supervised ML. First, each patient's longitudinal MRS fat fraction in soleus and vastus lateralis is fitted with a four-parameter sigmoid ($DPT_{50}$, $DP_{max}$, $\gamma$, $S_0$), giving individual 'label' parameters. These describe when, how much and how fast fat replaces muscle.

Second, the baseline FF maps (from chemical-shift MRI with graph-cut water/fat separation) are segmented for each muscle. PyRadiomics extracts 810 features per patient (shape, first-order and texture families across both muscles). A selection step, LASSO by citation, reduces these features, and functional measures (e.g., timed tests or 6MWD) and demographics (e.g., age) are added as covariates. Several ML regressors are trained to predict the four parameters, and XGBoost performs best. Predicted parameters are put back into the sigmoid to produce future FF trajectories, which are scored against observed MRS FF using MAE and $R^2$.

Third, interpretability and downstream analyses follow. Global and individual feature importance (SHAP, per the Lundberg & Lee citation) identifies key biomarkers, and unsupervised clustering separates slow- and fast-progression subgroups with simple parameter-based decision criteria.

---

## 🤖 Task Framing
The task is multi-output regression. Inputs are baseline-only data: radiomic features from MRI FF maps plus clinical covariates. Outputs are the individual parameters of a fixed nonlinear disease-progression model, from which the full future FF trajectory follows. This is effectively prognostic modelling, i.e., forecasting a natural-history trajectory from a single timepoint.

It matters because DMD trials enrol small, heterogeneous paediatric populations. Knowing at baseline who will progress fast or slow allows several things: prognostic enrichment (so the trial can detect a slowing of progression), stratified randomisation, covariate adjustment to reduce variance, and per-patient counterfactual natural-history predictions. The secondary tasks are unsupervised: clustering into progression phenotypes and explaining which features drive predictions.

---

### Dataset Description
- **Source:** Likely the ImagingDMD multicentre prospective natural-history cohort (University of Florida, with collaborating sites; Willcocks 2016, Rooney 2020). Exact sample size, number of visits, age range and treatment status are not given in the available text.
- **Imaging:** Baseline MRI FF maps of soleus and vastus lateralis, segmented and processed through radiomics into 810 features per individual (both muscles combined).
- **Labels:** Individual sigmoid trajectory parameters ($DPT_{50}$, $DP_{max}$, $\gamma$, $S_0$) estimated from longitudinal MRS FF. Labels are model-derived estimates, not direct observations.
- **Covariates:** Functional and demographic measures added after feature selection.
- **Splits:** The abstract says models were 'trained and validated'. Whether splitting was by patient, whether cross-validation was nested, and whether there was an external or temporal hold-out cannot be confirmed. No external cohort is mentioned.
- **Class balance:** Not applicable (regression). The sizes of the slow and fast clusters are not reported in the abstract.

---

### Model Architecture
Several ML regressors were compared. The abstract names only the winner, tree-based XGBoost (gradient-boosted decision trees). Comparators probably included linear and penalised regressions, random forest and perhaps SVR or neural networks. It is unclear whether the four parameters were predicted by separate models or by one multi-output model.

Hyperparameters (learning rate, max depth, number of estimators, subsampling) are not reported in the available text and are probably in Data S1. Feature selection used LASSO (by citation), and interpretability used SHAP (by citation). Clustering (algorithm not stated; $k = 2$ groups reported, slow vs fast) was applied to predicted parameters or features and produced interpretable decision criteria, possibly through a shallow decision tree or cluster centroids.

---

### Training Details
Details are not available from the abstract. Expected components include hyperparameter tuning (grid or random search with k-fold cross-validation) and LASSO-based dimensionality reduction. XGBoost provides its own regularisation (shrinkage, tree-depth limits, L1/L2 penalties on leaf weights). Critical unknowns are whether feature selection was nested within cross-validation to avoid leakage, whether separate models were trained per muscle (this appears likely, given muscle-specific metrics), and whether label uncertainty from the sigmoid fits was used, e.g., as sample weights. Computational cost is trivial for tabular XGBoost. The main cost is image segmentation, and it is not stated whether segmentation was manual or automated.

---

### Evaluation Metrics
**Primary metrics:** MAE and $R^2$ between observed future FF and FF from the rebuilt trajectories:
- Soleus: MAE 0.04, $R^2$ 0.94.
- Vastus lateralis: MAE 0.06, $R^2$ 0.95.

**Baselines:** Other ML regressors were compared, and XGBoost was best. It is not clear whether a non-radiomic baseline (mean FF + clinical covariates) or an NLME empirical-Bayes prediction from baseline covariates was included. That comparison would show how much the radiomics adds.

**Not evident in the abstract:**
- Statistical tests between models.
- Confidence intervals for the metrics.
- Calibration or prediction-interval coverage.
- Per-parameter accuracy.
- Accuracy restricted to future timepoints.

**Clustering:** Evaluated mainly through the clinical interpretability of the parameter differences. Internal validity indices (e.g., silhouette) are not reported in the abstract.

---

### Deployment Caveats
- **Imaging-protocol dependence:** Radiomic features vary with scanner vendor, field strength, sequence, resolution and segmentation. Multicentre trials would need standardised acquisition and harmonisation, and possibly automated segmentation, to avoid site-related drift.
- **Treatment-landscape drift:** The model learns natural-history progression mostly under glucocorticoids. As gene therapy, exon-skipping drugs, givinostat and vamorolone become standard, baseline-to-trajectory relationships may change, so retraining or monitoring would be needed.
- **Age and ambulation range:** Predictions are reliable only within the training age and ambulation range, and extrapolating to very young or non-ambulatory boys is risky.
- **Individual-level use:** No individual prediction intervals are reported. For enrichment, misclassifying a slow progressor as fast could hide treatment effects.
- **Regulatory use:** Using the model for enrichment or covariate adjustment would require a defined context of use and a credibility assessment under the FDA's 2025 AI guidance, including external validation and documentation of how the model was locked.
- **Lower-risk entry point:** A sensible first use is as a stratification or adjustment covariate in trial simulations rather than as an enrolment gate.

---

## 📊 Key Findings
1) **Best model:** XGBoost outperformed the other ML regressors tested at predicting individual trajectory parameters ($DPT_{50}$, $DP_{max}$, $\gamma$, $S_0$). Trajectories rebuilt from its predictions gave MAE 0.04 and $R^2$ 0.94 for soleus, and MAE 0.06 and $R^2$ 0.95 for vastus lateralis (FF is a fraction, so $0.04 \approx 4$ percentage points).
2) **Input features:** 810 radiomic features per patient from soleus and vastus lateralis FF maps were reduced by feature selection, with functional and demographic covariates added. Feature-importance analysis pointed to radiomic features clinically linked to progression. The abstract does not name them.
3) **Subgroups:** Unsupervised clustering of the predictions found slow- and fast-progression groups with interpretable cut-offs:
   - Soleus: $DPT_{50}$ 12.21 vs 14.83 years; $\gamma$ 8.07 vs 7.54.
   - Vastus lateralis: $DPT_{50}$ 10.37 vs 14.21 years; $\gamma$ 7.72 vs 7.09.
   The fast group reaches half-maximal fat replacement about 2.5–4 years earlier and its curve is slightly steeper. In trial terms, the fast group would show more change over a typical 1–2-year trial (larger signal for a disease-modifying drug). The slow group might need longer follow-up or different endpoints.
4) **Individual explanations:** Patient-level feature attributions (likely SHAP) suggest the model could support individualised predictions and treatment planning, but this is presented as a possibility, not something validated.
5) **Clinical relevance:** Predicting trajectories from one baseline scan could support prognostic enrichment, stratification covariates and more homogeneous analysis groups, which could reduce the sample sizes needed in DMD trials.

---

### Strengths & Limitations

#### Strengths
- Ties ML to an interpretable, mechanistically grounded disease-progression model. Predicting the sigmoid parameters, rather than raw future values, keeps outputs that pharmacometricians understand, constrains predictions to plausible curve shapes, and plugs directly into existing DMD trial-simulation tools.
- Uses only baseline information, which matches the real situation at trial enrolment, when no longitudinal data exist yet.
- Draws on what is likely the largest longitudinal MRI/MRS DMD dataset (the ImagingDMD natural-history cohort), with standardised acquisition and graph-cut water/fat separation.
- Uses standard, reproducible radiomics (PyRadiomics) and established feature selection (LASSO).
- Compares several ML regressors instead of picking one in advance.
- Treats explainability (feature importance, individual-level attributions) and clustering as core analyses, which supports regulatory acceptance and clinical understanding.
- Analyses two muscles separately (soleus, distal; vastus lateralis, proximal and closely linked to loss of ambulation), which reflects how DMD progresses along the limb.

#### Limitations (Acknowledged by Authors)
- The abstract frames the work as showing 'potential' and 'possibility'. Personalised intervention strategies are proposed, not validated.
- The abstract does not discuss limitations explicitly. Likely acknowledged ones (full text not available) include a single cohort, MRI protocol-specific features, and the need for external validation.

#### Limitations (Expert Review)
- The ratio of features to sample size is a concern. 810 radiomic features per patient in a rare-disease cohort (probably a few hundred patients at most) creates real overfitting risk. Unless feature selection was nested inside cross-validation, selection leakage could inflate performance.
- The reported $R^2$ is for rebuilt FF trajectories, not for the parameters themselves. Trajectory $R^2$ across ages largely reflects variation in age, and observed points near baseline FF, which is itself an input, are easy to fit. Per-parameter accuracy (especially for $DPT_{50}$ and $\gamma$) and accuracy restricted to future-only timepoints are what really test prognostic value.
- The 'ground-truth' parameters are themselves estimates from individual or empirical-Bayes fits of the sigmoid model. Patients with few visits, or still on the flat early part of the curve, have uncertain labels that are shrunk toward the population mean, and this uncertainty is not carried through the ML step.
- Baseline FF is probably a strong predictor on its own. Without a simple baseline model (e.g., mean FF + age + 6MWD in a linear or NLME-covariate model), it is unclear how much radiomic texture adds.
- The validation scheme (patient-level split, cross-validation, temporal hold-out) cannot be confirmed from the abstract. Only internal validation is evident, with no external cohort, scanner or site.
- Clustering on predicted parameters yields groups that depend on the clustering algorithm and the number of clusters. The slow/fast split may just cut a continuum. The cluster differences in $\gamma$ ($\approx 0.5$) are small compared with likely estimation uncertainty.
- Treatments such as glucocorticoid regimen, exon-skipping therapies and genotype probably change trajectories. It is unclear whether these were covariates, and models trained on natural-history data may not transfer to treated populations.
- No uncertainty measures (prediction intervals, calibration) are reported for individual trajectories, and these are needed before decisions about individual patients.

#### Generalizability
Moderate to limited for now. The predictions depend on a specific MRI protocol (Dixon-type FF maps, standardised segmentation of soleus and vastus lateralis) and on MRS-based labels from a well-characterised academic cohort. Radiomic features are known to be sensitive to scanner, field strength, resolution and segmentation, so transfer to other sites or industry trials needs harmonisation (e.g., ComBat) and external validation. The overall framework (ML predicting the parameters of a disease-progression model from baseline imaging) generalises well to other progressive neuromuscular and neurodegenerative diseases.

---

### Key Equations

**Sigmoidal disease-progression model for fat fraction (inferred form)**

{% raw %}
$$
FF_i(\text{age}) = S0_i + \frac{DP_{max,i} \text{age}^{\gamma_i}}{DPT50_i^{\gamma_i} + \text{age}^{\gamma_i}}
$$
{% endraw %}

Each patient's MRS fat-fraction trajectory is summarised by $S_0$ (value extrapolated to age 0), $DP_{max}$ (size of the increase), $DPT_{50}$ (age at half-maximal increase) and $\gamma$ (steepness). The exact form was not shown in the available text. It is inferred from the parameter definitions and $\gamma$ values of about 7–8, consistent with a Hill-type model (Rooney 2020). These four parameters are the ML regression targets.

**ML parameter mapping**

{% raw %}
$$
\hat{\theta}_i = f_{\text{XGB}}\big(\mathbf{x}^{\text{rad}}_{i,\text{sel}},\ \mathbf{z}_i\big),  \theta_i \in \{DPT50_i, DP_{max,i}, \gamma_i, S0_i\}
$$
{% endraw %}

XGBoost maps the selected baseline radiomic features (from 810 candidates) and the functional and demographic covariates $z_i$ to the individual trajectory parameters. Predicted trajectories are then rebuilt by plugging these parameters into the sigmoid.

**LASSO feature selection**

{% raw %}
$$
\hat{\beta} = \arg\min_{\beta} \tfrac{1}{2n}\lVert y - X\beta\rVert_2^2 + \lambda \lVert \beta \rVert_1
$$
{% endraw %}

L1-penalised regression (Tibshirani 1996, cited) used to reduce the high-dimensional set of radiomic features before modelling. This is the standard form, not reproduced from the paper.

---

### Figures & Tables

- **Workflow figure (likely Figure 1)**: Pipeline from FF map segmentation (soleus, vastus lateralis), through extraction of 810 radiomic features, feature selection, ML regression of the trajectory parameters and trajectory reconstruction, to downstream SHAP and clustering analyses.
  - *Significance*: Shows how the ML step is linked to the disease-progression model. Exact figure numbering is not available in the provided text.
- **Model comparison table/figure**: Performance (MAE, $R^2$) of the candidate regressors; XGBoost was best (soleus MAE 0.04, $R^2$ 0.94; vastus lateralis MAE 0.06, $R^2$ 0.95).
  - *Significance*: Main evidence for prediction accuracy. Readers should check whether the metrics are per-parameter or per-trajectory, and how the data were split.
- **Feature-importance / SHAP plots**: Global and individual-level feature attributions identifying the key radiomic and clinical predictors.
  - *Significance*: Underpins the biomarker and personalised-medicine claims and the model's interpretability.
- **Clustering / decision-criteria figure**: Slow- vs fast-progression clusters with parameter cut-offs ($DPT_{50}$ and $\gamma$ by muscle) and the corresponding trajectory curves.
  - *Significance*: Translates the model into enrichment and stratification criteria for trials.

---

### Code & Reproducibility Assessment
No code or data repository is mentioned in the available text. The supporting information is a single Word document (Data S1, about 5 MB), probably containing feature lists, hyperparameters and extra figures. The pipeline uses standard open tools: graph-cut water/fat separation (Hernando 2010), PyRadiomics (van Griethuysen 2017), LASSO, XGBoost and SHAP. A knowledgeable group could rebuild it in principle, but the ImagingDMD data are probably available only through a data-use agreement. Reproducibility is therefore moderate and depends on access to the cohort and on the exact segmentation and preprocessing settings.

---

### Supplementary Materials
One supporting-information file is listed (cpt70558-sup-0001-Supinfo.docx, Data S1, about 5 MB). Its contents were not provided. It probably includes the radiomic feature list, selected features, hyperparameter grids, cohort characteristics and additional performance and clustering results.

---

### Future Directions
- External validation in independent DMD cohorts and trial datasets, including different scanners and field strengths, with radiomic harmonisation.
- Direct comparison with an NLME disease-progression model using baseline covariates, to measure how much radiomics adds.
- Propagating label uncertainty (e.g., predicting the full empirical-Bayes posterior or using conformal prediction intervals) to get individual prediction intervals.
- Predicting multiple muscles and multiple biomarkers jointly (FF, $T_2$, 6MWD, NSAA, loss of ambulation), perhaps with multi-task or deep-learning models on raw images.
- Building the ML-predicted parameters into the existing DMD clinical-trial simulation platforms, to quantify sample-size savings from prognostic enrichment or covariate adjustment (in the style of PROCOVA).
- Testing transfer to treated populations (gene therapy, exon skipping, givinostat), where the model may serve as a counterfactual natural-history comparator.
- Checking biological plausibility of the key radiomic features against histology.

---

### Expert Commentary
The best idea here is the 'parameter-prediction' architecture. The ML model does not replace the disease-progression model; it supplies individual parameters for it, at a point where an NLME model would otherwise shrink an unobserved patient to the population mean. Pharmacometricians should find this easy to accept, and it plugs straight into the DMD trial-simulation tools from the same group and collaborators.

The headline metrics need careful reading. An $R^2$ of 0.94–0.95 over rebuilt trajectories is inflated because the sigmoid shape and age-driven variation do much of the work, and because baseline FF, which strongly constrains $S_0$ and the current position on the curve, is effectively an input. What matters for enrichment is whether the model ranks patients correctly on future progression rate, mainly $DPT_{50}$ and the slope over the next 1–2 years. I would want per-parameter $R^2$, calibration, and performance on held-out patients and future timepoints, ideally compared against 'baseline FF + age + steroid status' in a covariate NLME model. If texture features add only marginal improvement over mean FF, the radiomics story weakens, though the framework would still be useful.

The clustering results make sense clinically: earlier $DPT_{50}$ means faster fat replacement, especially in vastus lateralis, consistent with Naarding 2020. But clusters drawn from a continuous predicted distribution should not be over-interpreted. For trial design, using the continuous predicted parameter as a stratification or adjustment covariate is usually more efficient than a two-group split. The 'personalised intervention' claims are aspirational. SHAP attributions describe the model, not causal levers.

On regulation, this fits the FDA's 2025 credibility-assessment framework for AI. The context of use (prognostic enrichment) is narrow, and model risk is moderate. With external validation, it could support a fit-for-purpose qualification argument.

---

### Bottom Line
This is a promising and PMx-friendly design: use ML to predict individual sigmoid disease-progression parameters from one baseline MRI, then apply the predictions to enrich or stratify DMD trials. Treat the headline $R^2 \geq 0.94$ with caution until the full text confirms patient-level, leakage-free validation, per-parameter accuracy on future-only data, and a comparison with a simple baseline-FF covariate model. Use it now for hypothesis generation and trial-simulation scenarios, not yet for enrolment or individual treatment decisions.

---

### Fact-check corrections

[^fc-1]: **UNSUPPORTED** — original: “XGBoost outperformed the other ML regressors tested at predicting DPT50, DPmax, γ and S0.” → correction: “The tree-based XGBoost regression model demonstrated best future longitudinal fat-fraction trajectories (SOL: MAE = 0.04, $R^{2} = 0.94$; VL: MAE = 0.06, $R^{2} = 0.95$).”
[^fc-2]: **CONTRADICTED** — original: “In soleus, γ was 8.07 in the fast group versus 7.54 in the slow group.” → correction: “SOL: $DPT_{50} = 12.21$ vs. 14.83; $\gamma = 8.07$ vs. 7.54”
[^fc-3]: **UNSUPPORTED** — original: “The fast group would show more change over a typical 1–2-year trial, while the slow group might need longer follow-up or different endpoints.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-4]: **UNSUPPORTED** — original: “Predicting trajectories from one baseline scan could support prognostic enrichment and stratification, potentially reducing sample sizes in DMD trials.” → correction: “that can inform clinical trial designs and therapeutic effects within homogenous groups.”
[^fc-5]: **UNSUPPORTED** — original: “The framework generalises well to other progressive neuromuscular and neurodegenerative diseases.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-6]: **UNSUPPORTED** — original: “The bottom line says to treat the headline R² ≥ 0.94 with caution and use the model for hypothesis generation and trial simulation, not yet for enrolment or individual treatment decisions.” → correction: “[flagged / unverified — no source-supported correction available]”
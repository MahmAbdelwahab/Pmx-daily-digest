---
layout: post
title: "Multimodal Empirical Bayes Variational Autoencoders for Joint Longitudinal and Time-to-Event Modeling."
date: 2026-12-13
authors: "Anders Sjöberg, Nils Olsson, Marcus Baaz, Mats Jirstrand"
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70388"
paper_type: ai-ml
tags: [ai-ml, oncology]
excerpt_text: "The authors extend their empirical Bayes VAE (EB-VAE) to model tumor growth and time to dropout jointly in patient-derived xenograft (PDX) data. The hazard is a neural ODE, and genomic covariates enter through a conditioned prior. In 5-fold cross-validation, both the fully neural and the hybrid decoders beat a Monolix SAEM joint NLME model, but only by small margins. Genomic conditioning cut median prior RMSE by up to 22% within known PDX models. The hybrid decoder recovered growth and drug-effect rates similar to the NLME estimates."
pdf_path: "/assets/digests/2026-12-13-multimodal-empirical-bayes-variational-autoencoders-for-joint-longitudinal-and/PMx_Multimodal_Empirical_Bayes_Variational_A_20261213.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
The authors extend their empirical Bayes VAE (EB-VAE) to model tumor growth and time to dropout jointly in patient-derived xenograft (PDX) data. The hazard is a neural ODE, and genomic covariates enter through a conditioned prior. In 5-fold cross-validation, both the fully neural and the hybrid decoders beat a Monolix SAEM joint NLME model, but only by small margins. Genomic conditioning cut median prior RMSE by up to 22% within known PDX models. The hybrid decoder recovered growth and drug-effect rates similar to the NLME estimates.

---

### Executive Summary
This paper extends the empirical Bayes variational autoencoder (EB-VAE), a latent-variable framework built to mirror NLME population modeling, in four ways: (1) joint modeling of longitudinal tumor volume and time to dropout, using a hazard function integrated as an augmented state of the ODE system; (2) two decoder types, a fully neural ODE (Neural-EB-VAE) and a hybrid with exponential tumor growth plus a neural hazard (Hybrid-EB-VAE); (3) a prior conditioned on high-dimensional genomic data (338 filtered binary alteration indicators passed through a neural network); and (4) training across multiple treatment arms. The models were tested on cutaneous melanoma (CM) and breast cancer (BC) data from the public Novartis PDX encyclopedia (Gao et al.), up to 826 mice and 22 regimens per dataset. On the 60-day, 6-treatment CM set, the hybrid model's mean growth and drug-effect rates ($k_g = 0.083$/day, plus additive drug effects) were broadly in line with the Monolix SAEM estimates. In repeated 5-fold CV, the NLME model had joint NLL 64.28 and RMSE 210.1 mm³. The Neural-EB-VAE had the best NLL (63.25), and the Hybrid-EB-VAE had the best RMSE (195.0 mm³). The learned dropout hazard reproduced Kaplan–Meier curves much better than a naïve 1500 mm³ threshold rule. On 21-day data, genomic conditioning lowered median individual prior RMSE by 22.2% for CM and 12.5% for BC, though the benefit faded at longer follow-up. Permutation importance ranked BRAF V600E first for encorafenib-treated tumors, which agrees with known biology. Training on all treatment arms improved held-out prediction for every CM arm. This is a solid proof of concept for a modular, scalable alternative to NLME. However, the generalization claims are limited by evaluation within PDX models (mice sharing a PDX model appear in both train and test splits), small likelihood differences reported without statistical testing, and a dropout definition that cannot distinguish its causes.

---

### Scientific Context & Motivation
NLME models are the standard for population tumor growth inhibition (TGI) and joint TGI–survival modeling. They are hard to extend when dynamics are complex and nonlinear, when dropout is informative, or when there are many covariates such as genomic panels. Each covariate effect has to be specified by hand, and SAEM/FOCE estimation becomes very expensive. Neural ODEs and VAEs offer flexible dynamics and amortized inference, but have rarely been combined with NLME-style population structure, covariate-driven priors, and time-to-event likelihoods in one probabilistic model. The authors' earlier EB-VAE work set up the structural analogy (encoder ≈ posterior over random effects, covariate-conditioned prior ≈ typical-value/covariate model). This paper addresses the remaining gaps: joint longitudinal–TTE likelihoods, interpretable hybrid decoders, high-dimensional covariates, and a larger preclinical dataset with multiple treatments.

---

## ⚡ Methodological Snapshot
EB-VAE is a latent-variable model trained by maximizing the ELBO. An encoder $q_{\phi}(k_i \mid y_i, x_i)$ gives an amortized posterior over low-dimensional individual effects $k_i$, which play the role of random effects. A learnable prior $p_{\psi}(k_i \mid x_i)$, conditioned on treatment and optionally on genomics, acts as an empirical Bayes typical-value/covariate model and regularizes the latents. A decoder turns sampled $k_i$ into a continuous-time latent ODE trajectory and predicted tumor volume.

For joint modeling, a neural hazard $\lambda_{\theta}(z_i(t), k_i, u_i(t))$ is integrated as an extra ODE state. This gives the cumulative hazard and the right-censored likelihood for time to dropout (the last observation before the administrative cutoff). Tumor volume and dropout are assumed conditionally independent given the latents and treatment. Two decoders were compared: Neural-EB-VAE, where $g$, $f$, $\lambda$ and $h$ are all neural networks, and Hybrid-EB-VAE, with exponential growth $dz/dt = k_i z$ and a neural hazard. In the hybrid, the treatment-specific prior means are split into vehicle growth minus additive drug effects.

Genomics enter as 338 binary gene-level alteration indicators (filtered from 16,190 to those present in at least 4 training PDX models). These pass through a neural network whose output is added to both the prior and posterior means. Training is staged: the genetic network is first frozen, then unfrozen. The baseline is a joint NLME model fitted with Monolix SAEM. Evaluation uses repeated 5-fold CV on held-out individuals with prior predictions, NLL and RMSE, VPC, pcVPC and KM-VPC diagnostics, permutation feature importance, and treatment-holdout and multi-arm training ablations.

---

## 🤖 Task Framing
The main task is generative, probabilistic population modeling: predicting tumor-volume trajectories and time to dropout for new individuals from treatment and covariates alone (prior predictive), without using their observations. Secondary tasks are (a) interpretable estimation of growth and drug-effect parameters with the hybrid decoder, (b) extrapolation to treatment arms left out of training, (c) improving individual predictions with high-dimensional genomic covariates, and (d) exploratory feature attribution. This matters because preclinical oncology decisions such as ranking combinations or forming responder hypotheses rely on simulation-ready population models that must handle informative dropout and molecular heterogeneity, which conventional NLME struggles to scale to.

---

### Dataset Description
Source: the public Novartis PDX encyclopedia (Gao et al.): 135 regimens across 6 solid tumor types with longitudinal tumor volumes, treatments and genomics (mutations, CNAs, RNA). Subset used: CM and BC, 1342 trajectories across 39 regimens. Task datasets used administrative cutoffs of 21, 60 and 100 days, giving increasing dropout: 60-day 6-treatment CM ($N=183$; untreated, binimetinib, encorafenib, LEE011, and LEE011 combined with encorafenib or binimetinib; about 11 observations per mouse); 21- and 100-day CM ($N=516$, 17 arms); 21- and 100-day BC ($N=826$, 22 arms). Apart from the 6-treatment set, only mice with genomic data were kept. Labels: tumor volume (mm³) and dropout time/event indicator (observation ending before the cutoff counts as an event). Genomics: 16,190 binary indicators, filtered within each split to those present in at least 4 training PDX models, leaving 338 (the same set in every split). Splits: individual-level 5-fold CV, usually repeated over 5 seeds. There were also treatment-holdout splits and, in the multi-arm experiment, arm-specific held-out sets. Mice from the same PDX model can fall in both train and test, so results describe generalization within PDX models.

---

### Model Architecture
Encoder: a neural network giving a Gaussian-type amortized posterior over a small latent vector $k_i$ from the observed trajectory, treatment and covariates. Prior: a covariate-conditioned network $p_{\psi}(k_i \mid x_i)$ shared across treatment arms, with a genetic sub-network (338 binary inputs → representation) adding to the prior and posterior means. Decoders: (i) Neural-EB-VAE, with neural networks for initial state $g_{\theta}$, vector field $f_{\theta}$, observation map $h_{\theta}$ and hazard $\lambda_{\theta}$ (non-negative); (ii) Hybrid-EB-VAE, with mechanistic exponential growth (latent = tumor volume, identity observation map) plus a neural ODE hazard. The cumulative hazard is computed by augmenting the ODE state. Specific layer widths, latent dimension, activations and the ODE solver are not given in the main text; the paper describes the latent spaces as small and refers to the supplement and the earlier EB-VAE paper. Baseline: Monolix 2024R1 SAEM joint NLME with exponential growth, additive drug effects and a hazard linear in tumor volume, with drug–drug interaction variants screened.

---

### Training Details
All components (encoder, decoder, prior) are optimized jointly by gradient-based maximization of the ELBO, with the TTE log-likelihood included in the reconstruction term. Regularization: small latent spaces, the KL term to the learned prior, early stopping on a validation metric, dropout, and staged training. For genomics, the genetic network is first frozen and trained to convergence, then unfrozen and trained until validation stops improving, which allows a within-run before/after comparison. Compute: about 50 minutes for a 5-fold CV run with genomics on an AMD Ryzen 9 9950X (16-core CPU), while SAEM NLME with comparable genomic dimensionality was judged infeasible. Reproducibility is controlled with 5 random seeds per configuration. The main text does not report optimizer, learning-rate schedule, batch size or the number of Monte Carlo samples.

---

### Evaluation Metrics
Quantitative: joint negative log-likelihood (longitudinal + TTE) and RMSE between observed volumes and the median prior-predictive trajectory for held-out individuals, reported as means/medians and percentage of individuals improved. Cumulative individual RMSE was used to track the time course of the genomic benefit. Qualitative: treatment-stratified VPCs, pooled pcVPCs and KM-VPCs (simulations censored by the learned dropout, truncated when fewer than 10 subjects remain). Baselines: joint NLME (SAEM); a naïve dropout rule at 1500 mm³; a model without genetics; a BRAF V600E-only model; LASSO on prior–posterior deviations; and single-arm training. Feature importance: permutation (20 permutations per feature on the test set), with mean NLL increase at the prior mean and mean rank across 25 fold×seed fits. No formal hypothesis tests, confidence intervals over folds, or calibration metrics are reported.

---

### Deployment Caveats
Validated only on preclinical PDX data from two tumor types in one public dataset, with no external validation. The genomic gains assume the test tumor's PDX model, or genotype, was in the training data; performance on new tumors or patients is unknown and may be much lower. The dropout hazard learns whatever dropout policy the original study used (e.g., humane endpoints), so it will not transfer to studies with different censoring rules without retraining. Extrapolation to new combinations works only if the component drugs were seen, and quality varies by arm. Neural decoders give no explicit mechanistic parameters, which limits regulatory-style interpretability; the hybrid decoder partly addresses this, but its parameters can differ from NLME estimates (e.g., the encorafenib effect). Feature-importance outputs are hypothesis-generating only. Using the model in clinical decision support would require sparse-data robustness, uncertainty calibration, and handling of drift in assays and genomic panels.

## 📊 Key Findings
1) Interpretability: Over 5 full-data runs, the Hybrid-EB-VAE estimated $k_g = 0.0830$ (range 0.0820–0.0844), $a_L = 0.0461$, $a_E = 0.0515$ and $a_B = 0.0599$ per day. The NLME (SAEM) estimates were $k_g = 0.0738$, $a_L = 0.0349$, $a_E = 0.0748$ and $a_B = 0.0516$ per day. Agreement is reasonable overall, but the encorafenib effect differs by about 30%. 2) Prediction (5-fold CV × 5 seeds, 25 fits per model): joint NLL was 63.25 (Neural), 63.83 (Hybrid) and 64.28 (NLME). Prior RMSE was 195.7, 195.0 and 210.1 mm³. Both EB-VAE models beat NLME, but the gains are modest and no significance tests were reported. 3) Dropout: the learned neural hazard reproduced held-out KM curves and gave unbiased pcVPCs. A naïve rule (dropout at 1500 mm³) gave biased dropout predictions and therefore distorted the tumor-volume pcVPCs, which shows that modeling informative dropout matters for simulation. 4) Unseen treatment arms: the Neural-EB-VAE gave reasonable VPCs for held-out combination arms whose component drugs appeared in training, without explicit drug–drug interaction terms. Quality varied, since the authors show both the best- and worst-fitting held-out arms. 5) Genomics (21-day): for CM, mean RMSE fell from 147 to 120 mm³ (−18.5%) and median from 105 to 82 (−22.2%), with 63.4% of mice improved. For BC, mean RMSE fell from 132 to 115 and median from 83 to 72, with 61.1% improved. Joint NLL improved for 74.0% (CM) and 71.9% (BC) of mice. The benefit was concentrated at early time points in the 100-day data. 6) Encorafenib analysis: BRAF V600E was the top and most stable feature (mean rank 3.28). The full genomic model (median RMSE 74.2 mm³, NLL 33.196) beat both the no-genetics model (89.2, 33.376) and the BRAF-only model (84.8, 33.397). The BRAF-only model was actually slightly worse on NLL than no genetics. LASSO on posterior–prior deviations did not beat the baseline. 7) Training on all treatment arms improved RMSE and NLL for every CM arm compared with arm-specific training. Encorafenib benefited most, where the arm-specific model overfit.

### Strengths & Limitations

#### Strengths
- The modular probabilistic design keeps NLME concepts (IIV as latent random effects, covariate-conditioned prior as the typical-value model) while allowing neural, mechanistic or hybrid decoders.
- The time-to-event likelihood is handled cleanly: the cumulative hazard is added as an extra ODE state, so the full joint likelihood enters the ELBO and dropout is not treated as ignorable missingness.
- An appropriate pharmacometric baseline: a joint NLME model fitted with Monolix SAEM, with structural alternatives screened by RSE, VPCs and residual diagnostics.
- Repeated 5-fold CV over 5 seeds (25 fits per model), evaluated on held-out individuals using prior predictions (no individual data used), which is a demanding test.
- Uses PMx-native diagnostics (VPC, pcVPC, KM-VPC) alongside ML metrics (NLL, RMSE), so results are readable by both communities.
- The hybrid decoder yields interpretable growth and drug-effect parameters that are stable across runs.
- Includes ablations: genetics on vs. off, full genome vs. BRAF-only, a LASSO linear comparator, and single-arm vs. multi-arm training.
- Public data and public code (GitHub), so the work can be reproduced.

#### Limitations (Acknowledged by Authors)
- Only 2 of 6 available tumor types (CM, BC) were analyzed, so this is a proof of concept.
- Genomic filtering left the same 338 indicators across splits, and evaluation is across mice within the available PDX models, not on new PDX models.
- The flexible model can overfit. Mitigations were small latent spaces, early stopping, dropout and staged training.
- Hybrid and NLME parameters are not estimated in the same way: the hybrid derives them from treatment-conditioned prior means.
- Genomic feature-importance findings are hypothesis-generating and need independent validation.
- A small number of individuals had much worse NLL with genetic conditioning.
- The genomic benefit faded at longer follow-up, possibly because dropout leaves fewer late observations.
- No SAEM NLME comparison with high-dimensional genomic covariates was attempted because of computational cost.

#### Limitations (Expert Review)
- No formal statistical comparison (e.g., paired tests or CIs over folds) supports the small NLL differences (63.25 vs 63.83 vs 64.28). Uncertainty in the RMSE difference against NLME is also not reported.
- The NLME baseline had no genomic covariates or comparable flexibility, and only the EB-VAE gets the genomic comparisons. A stronger classical comparator would be an NLME model with a few curated covariates (e.g., BRAF status) or a penalized covariate model.
- Possible leakage: mice implanted with the same PDX model share genotype and probably share growth behavior. With random individual-level splits, the genomic indicators can act as PDX identifiers, so much of the 'genomic' gain may come from memorizing PDX models rather than learning biology.
- Dropout is defined as the last observation before the cutoff and does not separate humane endpoints (tumor-size driven), toxicity and other censoring. The hazard therefore mixes several mechanisms.
- The conditional independence of tumor volume and dropout given latents and treatment is an untested assumption.
- Few architecture, hyperparameter and training details appear in the main text (layer sizes, latent dimension, learning rates, ODE solver, number of ELBO samples). These are deferred to the supplement and prior work.
- Permutation importance with 338 binary features that are strongly correlated across PDX models (shared genotypes) is unstable. Mean ranks of 33–45 for features below BRAF suggest weak signal.
- In the unseen-treatment experiments, only selected VPC panels are shown (untreated, best, worst) and no quantitative metrics are given.
- The models are trained on preclinical mouse data, and the path to clinical TGI-OS modeling (sparse imaging, heterogeneous dosing, real survival endpoints) is not addressed.
- RMSE is on the raw mm³ scale, so large tumors dominate it. A log-scale or relative error metric would complement it.

#### Generalizability
Findings apply mainly to preclinical PDX tumor growth studies with dense measurements, many mice per genotype and a fixed set of treatments. The genomic results apply only to new mice from PDX models already seen in training, not to new tumors or patients. The joint longitudinal–hazard framework itself is general and could carry over to clinical TGI-survival or biomarker-dropout problems. That would require validation on sparser, more heterogeneous clinical data and with external test sets.

---

### Key Equations

**Amortized posterior and covariate-conditioned prior**

{% raw %}
$$
q_{\phi}(k_i \mid y_i, x_i),   p_{\psi}(k_i \mid x_i)
$$
{% endraw %}

The encoder infers individual latent effects (analogous to NLME random effects) from data and covariates. The empirical Bayes prior, conditioned on treatment and genomic covariates, plays the role of the typical-value/covariate model.

**Latent ODE decoder**

{% raw %}
$$
z_i(0)=g_{\theta}(z_0,k_i),  \dot{z}_i(t)=f_{\theta}(z_i(t),k_i,u_i(t)),  \hat{y}_i(t)=h_{\theta}(z_i(t))
$$
{% endraw %}

These shared functions map individual latents and treatment inputs to tumor-volume trajectories. They are neural networks in the Neural-EB-VAE; in the Hybrid-EB-VAE, f is mechanistic exponential growth and h is the identity.

**Augmented ODE for cumulative hazard**

{% raw %}
$$
\frac{d}{dt}\begin{bmatrix} z_i(t) \\ H_i(t) \end{bmatrix} = \begin{bmatrix} f_{\theta}(z_i(t),k_i,u_i(t)) \\ \lambda_{\theta}(z_i(t),k_i,u_i(t)) \end{bmatrix}
$$
{% endraw %}

The cumulative hazard is integrated alongside the latent dynamics, so the neural hazard can depend on the evolving tumor state. Survival is $S_i(t) = \exp(-H_i(t))$.

**Time-to-event log-likelihood**

{% raw %}
$$
\log p_{\theta}(\tau_i,\delta_i \mid k_i,u_i) = -H_i(\tau_i) + \delta_i \log \lambda_{\theta}(z_i(\tau_i),k_i,u_i(\tau_i))
$$
{% endraw %}

This is the right-censored dropout likelihood, added to the longitudinal likelihood under conditional independence given the latents. It forms the joint ELBO reconstruction term.

**Hybrid treatment-effect decomposition**

{% raw %}
$$
\frac{dz_i}{dt}=k_i z_i,  \mu_a = k_g - \sum_{j=1}^{M} a_j I_j(a),  k_g=\mu_{veh}
$$
{% endraw %}

In the Hybrid-EB-VAE, the treatment-specific prior mean of the growth rate is split into the vehicle growth rate minus additive drug effects. This gives parameters comparable to NLME.

---

### Figures & Tables

- **Table 1**: Analysis datasets: 60-day 6-treatment CM ($N=183$, 6 arms), 21- and 100-day CM ($N=516$, 17 arms), 21- and 100-day BC ($N=826$, 22 arms), with observations per individual.
  - *Significance*: Defines the prediction horizons and dropout levels behind each experiment.
- **Figure 1**: Schematic of the EB-VAE: encoder, covariate-conditioned prior, neural or mechanistic ODE decoder, and hazard component.
  - *Significance*: Shows the modular architecture and how the joint TTE model is built.
- **Figure 2**: Treatment-stratified VPCs for the Hybrid-EB-VAE, with simulations censored by the learned dropout process.
  - *Significance*: Shows that the interpretable hybrid model fits adequately across arms.
- **Figure 3**: KM-VPCs and pcVPCs comparing learned hazard-based dropout with a naïve 1500 mm³ threshold rule on held-out CM mice.
  - *Significance*: Strongest evidence that modeling informative dropout matters for unbiased simulation.
- **Figure 4**: VPCs for treatment arms held out during training (untreated, best and worst arms) for CM and BC.
  - *Significance*: Probes extrapolation to unseen combination regimens. Evidence is qualitative only.
- **Figure 5**: Histograms of per-individual RMSE and NLL improvement from genomic conditioning (21-day CM and BC).
  - *Significance*: Quantifies the genomic benefit and shows its heterogeneity, including some individuals made worse.
- **Figure 6**: Per-arm RMSE and NLL for single-arm vs. multi-arm training on CM.
  - *Significance*: Shows that pooling across treatments helps every arm, which supports pooled population models.

---

### Code & Reproducibility Assessment
Good. The data are public (Gao et al. 2015 PDX encyclopedia), and source code is on GitHub (FraunhoferChalmersCentre/neuralODEpopulation). Supplements S1–S3 contain the NLME specification, metric definitions, the LASSO analysis and extra VPCs. The NLME baseline used commercial Monolix 2024R1. Full reproduction depends on the supplement and the earlier EB-VAE paper for architecture and hyperparameters, which the main text does not give. Compute needs are modest: about 50 minutes for 5-fold CV with genomics on a 16-core CPU.

---

### Supplementary Materials
Three supplementary PDFs (S1–S3, about 155 KB, 126 KB and 927 KB). Based on the main text, they contain the full NLME specification (exponential growth with additive drug effects and a hazard linear in tumor volume), definitions of the NLL and RMSE metrics and the VPC procedures, the permutation-importance and LASSO methods, KM-VPCs and standard VPCs for the hybrid model, the remaining CV splits and 100-day BC results, more treatment-holdout VPCs, and time-resolved cumulative RMSE for the genomic benefit in the 100-day data. The supplement content itself was not available for this review.

---

### Future Directions
Evaluate genomic generalization with leave-PDX-model-out splits to test whether the genomic representation transfers to unseen tumors. Model all six tumor types jointly with shared or hierarchical structure across indications. Compare against stronger baselines (NLME with curated or penalized covariates, Bayesian joint models, mixed-effects deep learning). Report fold-level uncertainty and paired tests. Separate dropout causes using competing-risk hazards. Add mechanistic structure for drug–drug interactions in hybrid decoders, and test extrapolation to combinations whose components were never seen. Translate to clinical TGI–OS settings and add other modalities (imaging, transcriptomics) through dedicated encoders. Calibrate predictive uncertainty and check posterior coverage.

---

### Expert Commentary
This is a thoughtful second paper from a group that is deliberately building ML methods in NLME terms. That makes it unusually easy for pharmacometricians to read: priors are typical-value models, encoders give empirical-Bayes-like estimates, and validation uses VPCs and KM-VPCs. The most transferable idea is technical rather than headline-grabbing. Integrating the cumulative hazard as an augmented ODE state, with a neural hazard that depends on the latent dynamics, makes the joint likelihood easy to compute and fits naturally into a VAE objective. The comparison against the naïve 1500 mm³ dropout rule is a useful reminder that ad hoc censoring rules bias simulated tumor distributions. The headline comparisons need more caution. An NLL gap of about one unit per individual and a roughly 7% RMSE gain over NLME are real but modest, and are not tested statistically. The genomic result, though striking, is confounded by the PDX design: mice with the same PDX share both genotype and much of their growth behavior, so 338 binary indicators can partly act as a PDX fingerprint. The fact that BRAF-only conditioning improved RMSE but slightly worsened NLL, while the full genome won on both, fits that reading. Treat the work as evidence that EB-VAE can absorb high-dimensional covariates at manageable cost, not that it finds predictive biology. The ~30% difference in the encorafenib effect between the hybrid and NLME models also shows that 'comparable parameters' are not guaranteed when estimation paradigms differ. For drug-discovery teams running large PDX studies, this is a practical tool worth trying, especially the hybrid decoder plus neural hazard. A clinical case will need external, tumor-level validation.

---

### Bottom Line
EB-VAE is a credible, open-source framework for joint longitudinal–dropout modeling that adds neural flexibility while keeping NLME-style structure. It can also take high-dimensional covariates that NLME cannot handle practically. Its accuracy edge over a well-built NLME model is small. The genomic gains should be read as improvements within known PDX models, not as discovered biomarkers. Use the hybrid decoder when you need interpretable parameters, and use the learned hazard rather than ad hoc size thresholds when simulating informative dropout.

---

---

## 📊 Figures

![Overview of the empirical Bayes variational autoencoder framework for joint longitudinal and time-to-event modeling. Longitudinal tumor observations, treatment informatio]({{ site.baseurl }}/assets/digests/2026-12-13-multimodal-empirical-bayes-variational-autoencoders-for-joint-longitudinal-and/figures/fig_01.jpg)

![Treatment-stratified VPCs for the Hybrid-EB-VAE, illustrating model fit to the observed tumor-volume data. Observed percentiles are shown in black/gray and predicted perc]({{ site.baseurl }}/assets/digests/2026-12-13-multimodal-empirical-bayes-variational-autoencoders-for-joint-longitudinal-and/figures/fig_02.jpg)

![Kaplan–Meier visual predictive checks (KM-VPCs; panels a,c) and prediction-corrected visual predictive checks (pcVPCs; panels b,d) for a representative cross-validation s]({{ site.baseurl }}/assets/digests/2026-12-13-multimodal-empirical-bayes-variational-autoencoders-for-joint-longitudinal-and/figures/fig_03.jpg)

![Treatment-holdout VPCs for the cutaneous melanoma (first row) and breast cancer (second row) datasets. Each panel evaluates prior predictive performance for a treatment g]({{ site.baseurl }}/assets/digests/2026-12-13-multimodal-empirical-bayes-variational-autoencoders-for-joint-longitudinal-and/figures/fig_04.jpg)

![Comparison of prior predictive performance with and without genetic conditioning for the 21-day CM and 21-day BC datasets. Histograms show (a) individual RMSE improvement]({{ site.baseurl }}/assets/digests/2026-12-13-multimodal-empirical-bayes-variational-autoencoders-for-joint-longitudinal-and/figures/fig_05.jpg)

![Mean individual prior RMSE and NLL for all cutaneous melanoma treatment groups under two training regimes. “Same treatment only” denotes models trained only on individual]({{ site.baseurl }}/assets/digests/2026-12-13-multimodal-empirical-bayes-variational-autoencoders-for-joint-longitudinal-and/figures/fig_06.png)
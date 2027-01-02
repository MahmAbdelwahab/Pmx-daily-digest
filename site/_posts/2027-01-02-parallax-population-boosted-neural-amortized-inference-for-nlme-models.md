---
layout: post
title: "Parallax: Population-Boosted Neural Amortized Inference for NLME Models."
date: 2027-01-02
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70382"
paper_type: generic
excerpt_text: "Across two held-out veliparib studies (89 patients), Parallax achieved 90.4% observation-level coverage for a nominal 90% prediction interval, with accuracy similar to training studies."
daily_review: "review"
permalink: "/digests/2027/01/02/parallax-population-boosted-neural-amortized-inference-for-nlme-models/"
pdf_path: "/assets/digests/2027-01-02-parallax-population-boosted-neural-amortized-inference-for-nlme-models/pmc-d437a8580948d3905067213bce21709960dcc9c34db1c05d9eeb8b16e6c89ff8/PMx_Parallax_PopulationBoosted_Neural_Amorti_20270102.pdf"
retroactively_classified: false
---

<!-- pmx-daily-review:review:a7e075ed6c249ca913e2f48c2af7fe16e81436068364b98d21195490f0c3aeee -->
### Quick Take

Across two held-out veliparib studies (89 patients), Parallax achieved 90.4% observation-level coverage for a nominal 90% prediction interval, with accuracy similar to training studies. The encoder still used held-out patients’ own concentration data.

### Key findings

- **In-sample fit.** Across four PK case studies, Parallax’s posterior-mean individual concentration predictions had median absolute prediction error below 17% against observations. Against NONMEM’s individual predictions, both median absolute and median signed prediction errors were reported below 5% in every case.
- **Whitening comparison.** Compared with the unwhitened formulation, whitening lowered median absolute percentage error for individual predictions from about 26% to 14% and raised the correlation for recovery of the volume random effect from about 0.79 to 0.90. [Check 2](#fact-check-findings)

### What did the veliparib split actually hold out?

The pooled veliparib data comprised 9,160 evaluable plasma concentrations from 1,470 patients with solid tumors across nine trials. Parallax trained on seven trials (1,381 patients) and tested on two whole trials, rather than withholding individual concentrations within the training trials. The two test designs were a 10–80 mg twice-daily dose-escalation study with temozolomide in metastatic melanoma and a 200/400 mg single-dose crossover study in relapsed solid tumors.

The drug, fitted veliparib population model and trained encoder were shared across the split; the patients and trials were new. The task was to use their own concentration data to infer individual random effects and predict concentrations. A study-level holdout tests transfer to new studies under that setup; it does not by itself test prediction of later samples from earlier ones.

### What did the encoder learn from the concentration data?

Parallax first predicts concentrations from the structural model at zero random effects, using the patient’s dosing history and covariates. The encoder sees population-weighted residuals rather than raw concentrations. A conditional normalizing flow turns standard normal draws into samples from an approximate individual posterior, allowing asymmetric shapes. Whitening maps those samples back to random effects through the Cholesky factor of the between-subject covariance, so that covariance is estimated through data fit rather than entering the variational KL penalty directly.

### What does 90.4% coverage establish?

The holdout comparator was Parallax’s own performance in the seven training studies, not NONMEM on the same test split. The reported 90.4% is the fraction of held-out concentration observations covered by a nominal 90% prediction interval, not the fraction of patients covered or a measure of point error. The authors describe point accuracy as similar between the splits. The holdout results table is not available in the supplied material, so the numerical difference in point error cannot be checked here.

The authors take the result as evidence that the encoder can extract individual PK information in unseen veliparib studies, not as evidence of transfer to other structural models or datasets. The clinical examples used analytical mechanistic decoders, so the proposed use with neural or hybrid decoders remains untested. The authors also distinguish predictive calibration from calibration of the individual parameter posteriors and recommend checking both where possible.

<!-- /pmx-daily-review -->
The checker could not verify 47 claims against the available source.

### Fact-check findings

- **Unsupported** — **Check 1**. Checker-extracted assertion (no unique prose match): The digest identifies the journal as CPT&#58; Pharmacometrics &amp; Systems Pharmacology&#46; **Checker reason:** The supplied source does not state the journal name&#46;
- **Unsupported** — **Check 2**. Reviewed finding label and its passage: “Whitening comparison” — Compared with the unwhitened formulation, whitening lowered median absolute percentage error for individual predictions from about 26&#37; to 14&#37; and raised the correlation for recovery of the volume random effect from about 0&#46;79 to 0&#46;90&#46; **Checker reason:** The comparison and direction of both changes are supported, but the source marks all four values as approximate; the passage does not qualify the whitened values of 14&#37; and 0&#46;90&#46;
- **Unsupported** — **Check 3**. Checker-extracted assertion (no unique prose match): In the whitening comparison, the whitened formulation had a median absolute percentage error of 14&#37; for individual predictions&#46; **Checker reason:** The source reports approximately 14&#37;, not an unqualified 14&#37;&#46;
- **Unsupported** — **Check 4**. Checker-extracted assertion (no unique prose match): In the whitening comparison, the whitened formulation had a correlation of 0&#46;90 for recovery of the volume random effect&#46; **Checker reason:** The source reports approximately 0&#46;90, not an unqualified 0&#46;90&#46;
- **Unsupported** — **Check 5**. Checker-extracted assertion (no unique prose match): The source material lists the journal as CPT&#58; Pharmacometrics &amp; Systems Pharmacology&#46; **Checker reason:** The supplied source does not list a journal name&#46;

### Source material

- **Title**: Parallax: Population-Boosted Neural Amortized Inference for NLME Models.
- **Authors**: Goyal Rahul K., Mensing Sven, Fröhlich Holger, Stodtmann Sven
- **Journal**: CPT: Pharmacometrics &amp; Systems Pharmacology
- **Publication year**: 2026
- **DOI**: [10.1002/psp4.70382](<https://doi.org/10.1002/psp4.70382>)

<div class="mathjax_ignore" markdown="1">

## Source figures

Source figures are unavailable in this digest. [Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13913829/).

### FIGURE 1

### FIGURE 2

### FIGURE 3

### FIGURE 4

</div>

<section class="pmx-source-tables"><style>.pmx-source-tables mjx-assistive-mml{max-width:1px}.pmx-source-tables .pmx-table-notes{overflow-wrap:anywhere;white-space:pre-wrap}</style><h2>Source tables</h2><p><strong>TABLE 1</strong> — The original license or credit does not establish reuse of this table. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13913829/">Original article</a></p><p><strong>TABLE 2</strong> — The original license or credit does not establish reuse of this table. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13913829/">Original article</a></p></section>

### Run details

**Content Source:** Retrieved available PMC main text. Coverage may be partial.
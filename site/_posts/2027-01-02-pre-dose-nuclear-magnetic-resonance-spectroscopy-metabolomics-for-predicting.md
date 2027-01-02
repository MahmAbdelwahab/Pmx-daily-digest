---
layout: post
title: "Pre-Dose Nuclear Magnetic Resonance Spectroscopy Metabolomics for Predicting Vancomycin Trough Levels."
date: 2027-01-02
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70403"
paper_type: generic
excerpt_text: "In 58 critically ill adults, a pre-dose NMR model classified vancomycin troughs correctly in 69% versus 38% with Cockcroft–Gault using out-of-fold predictions."
daily_review: "review"
permalink: "/digests/2027/01/02/pre-dose-nuclear-magnetic-resonance-spectroscopy-metabolomics-for-predicting/"
pdf_path: "/assets/digests/2027-01-02-pre-dose-nuclear-magnetic-resonance-spectroscopy-metabolomics-for-predicting/pmc-fb6d311320f7da37ca4024d7a74f44c59bd6f1342f7c0b870ea79e393e7a1628/PMx_PreDose_Nuclear_Magnetic_Resonance_Spect_20270102.pdf"
retroactively_classified: false
---

<!-- pmx-daily-review:review:51f3531aecc90a2f6dd24fed8c895cfbb15db0185bd04ad2b8657c854d3e4bd0 -->
### Quick Take

In 58 critically ill adults, a pre-dose NMR model classified vancomycin troughs correctly in 69% versus 38% with Cockcroft–Gault using out-of-fold predictions. Model selection and evaluation shared the same resampling, with no external validation.

### Key findings

- **Repeated cross-validation.** Across the final metabolomics models, mean absolute trough error was about 2.4 μg/mL versus 3.3–4.1 μg/mL with the three conventional kidney-function comparators (Bonferroni-adjusted p &lt; 0.05).
- **Held-out prediction versus observed troughs.** Observed troughs spanned 5–30 μg/mL, but Cockcroft–Gault-based predictions mostly fell between 10 and 15 μg/mL.

### Whose troughs informed the model?

The single-center ICU study modeled 58 complete cases. Of 67 enrollees, one lacked a valid NMR spectrum despite repeat measurement, and eight of the remaining 66 had at least one missing biomarker. Patients with AKI stage 2 or higher, kidney replacement therapy around treatment, extracorporeal support, or non-steady-state vancomycin conditions were excluded.

The outcome was a routine-care trough drawn within 30 minutes before the next dose. The renal and metabolomic inputs preceded the first dose; average dosing rate encoded the administered dose divided by its interval. The analysis therefore predicted the trough under the regimen given rather than simulating troughs under alternative regimens.

### What did NMR add to the trough regression?

The lowest-error models combined NMR-estimated GFR, average dosing rate and selected metabolites, notably isoleucine, valine, myo-inositol and dimethyl sulfone. The random forest ranked features rather than generating the final trough prediction. The investigators retained 15 features per training fold and screened ordinary least squares models with up to five linear terms and at most one interaction.

The comparison is between predictor packages, not an estimate of the independent contribution of any one metabolite. The conventional reference regressions used kidney-function estimates as their primary predictors and shared the observed trough outcome. The authors treat NMR-estimated GFR and the individual metabolites as overlapping signals, not as evidence that any metabolite causes a change in vancomycin handling.

### Did the NMR model distinguish low from high troughs?

The 69% versus 38% comparison used four observed trough categories separated at 10, 15 and 20 μg/mL, not each patient's individualized target. The predicted-versus-observed diagnostic averaged held-out predictions for each patient across split repetitions. The confusion matrices showed where classification failed: the NMR model's errors were largely between adjacent bins, whereas the reference equations pulled both low and high troughs into the 10–15 μg/mL bin.

Preprocessing, feature selection and fitting were redone within the training portion of each split in five repeats of four-fold cross-validation. That kept test-fold data out of individual fits, but did not provide a fresh test of the final model choice: the search evaluated 1,748,029 candidates, and model selection and performance estimation used the same resampling framework. The reported 95% intervals for performance metrics used percentiles from 1,000 bootstrap replicates, not a new patient cohort.

### What would make the trough advantage convincing?

The authors regard the result as proof of concept and call for independent, multicenter prospective validation. Testing a prespecified model in new patients would show whether the apparent advantage survives without another search on the evaluation cohort. The endpoint was trough concentration, not AUC; the authors propose evaluating the approach alongside AUC-guided monitoring, not replacing it.

<!-- /pmx-daily-review -->
The checker could not verify 45 claims against the available source.

### Fact-check findings

- **Unsupported** — **Check 1**. Checker-extracted assertion (no unique prose match): The source material lists CPT&#58; Pharmacometrics &amp; Systems Pharmacology as the journal&#46; **Checker reason:** The supplied source does not list a journal name&#46;

### Source material

- **Title**: Pre-Dose Nuclear Magnetic Resonance Spectroscopy Metabolomics for Predicting Vancomycin Trough Levels.
- **Authors**: Santamaria Amauri Schwaeble, Grassi Marcello, Lammers Twan, Scott Renee, Meeusen Jeffrey W., Barreto Jason N., Barreto Erin F., Schiffer Eric
- **Journal**: CPT: Pharmacometrics &amp; Systems Pharmacology
- **Publication year**: 2026
- **DOI**: [10.1002/psp4.70403](<https://doi.org/10.1002/psp4.70403>)

<div class="mathjax_ignore" markdown="1">

## Source figures



<h3 id="pmx-figure-1">FIGURE 1</h3>

![Original FIGURE 1]({{ site.baseurl }}/assets/digests/2027-01-02-pre-dose-nuclear-magnetic-resonance-spectroscopy-metabolomics-for-predicting/pmc-fb6d311320f7da37ca4024d7a74f44c59bd6f1342f7c0b870ea79e393e7a1628/figures/pmc-01-7d7a2fc5e5f1c1e1960261a8d1d74aa6633b298989fafe6e6fff600360843496.png)

**Source caption**

Shows the mean performance and 95&#37; confidence intervals for &#40;A&#41; accuracy 10–15‐20&#44; &#40;B&#41; mean absolute error &#40;MAE&#41;&#44; and &#40;C&#41; mean absolute percentage error &#40;MAPE&#41;&#46; Whiskers represent the 95&#37; confidence intervals calculated using the percentile method from 1000 bootstrap replicates&#46; For reference&#44; the performance of different equations for estimating glomerular filtration rate &#40;CKD‐EPI2021‐Cr&#44; CKD‐EPI2021‐Cr‐CysC&#44; and Cockcroft Gault&#41; is shown&#46; Bonferroni‐adjusted p‐values for comparisons with CKD‐EPI2021‐Cr&#44; CKD‐EPI2021‐Cr‐CysC&#44; and Cockcroft–Gault equations are provided in Table S2 &#40;Accuracy 10–15–20&#41;&#44; S3 &#40;MAE&#41;&#44; and S4 &#40;MAPE&#41;&#46;

[Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13896996/) · Amauri Schwaeble Santamaria&#44; Marcello Grassi&#44; Twan Lammers&#44; Renee Scott&#44; Jeffrey W&#46; Meeusen&#44; Jason N&#46; Barreto&#44; Erin F&#46; Barreto&#44; Eric Schiffer · © 2026 The Author&#40;s&#41;&#46; CPT&#58; Pharmacometrics &#38; Systems Pharmacology published by Wiley Periodicals LLC on behalf of American Society for Clinical Pharmacology and Therapeutics&#46; · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) · Image converted from WebP to PNG.



<h3 id="pmx-figure-2">FIGURE 2</h3>

![Original FIGURE 2]({{ site.baseurl }}/assets/digests/2027-01-02-pre-dose-nuclear-magnetic-resonance-spectroscopy-metabolomics-for-predicting/pmc-fb6d311320f7da37ca4024d7a74f44c59bd6f1342f7c0b870ea79e393e7a1628/figures/pmc-02-e4805b40e1c87c5e052b7b5f553afc050a790492d82854ae53de1a3abdea62cd.png)

**Source caption**

Comparison of predicted versus observed vancomycin trough levels&#46; &#40;A&#41; Candidate metabolomics‐informed model 677&#44;205 demonstrating good overall correlation with observed concentrations and improved classification into clinically relevant ranges &#40;Accuracy 10–15–20 &#61; 69&#37;&#41;&#46; &#40;B&#41; Cockcroft–Gault predictions showing systematic bias toward the 10–15 mcg&#47;mL range with limited discrimination &#40;Accuracy 10–15–20 &#61; 38&#37;&#41;&#46; Shaded green boxes indicate therapeutic windows&#46; The blue line represents the OLS regression with the 95&#37; confidence interval shown in gray&#46; Each point represents the mean out‐of‐fold prediction for an individual patient across the repeated cross‐validation procedure&#59; only predictions from held‐out test folds are shown&#46;

[Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13896996/) · Amauri Schwaeble Santamaria&#44; Marcello Grassi&#44; Twan Lammers&#44; Renee Scott&#44; Jeffrey W&#46; Meeusen&#44; Jason N&#46; Barreto&#44; Erin F&#46; Barreto&#44; Eric Schiffer · © 2026 The Author&#40;s&#41;&#46; CPT&#58; Pharmacometrics &#38; Systems Pharmacology published by Wiley Periodicals LLC on behalf of American Society for Clinical Pharmacology and Therapeutics&#46; · [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) · Image converted from WebP to PNG.

</div>

<section class="pmx-source-tables"><style>.pmx-source-tables mjx-assistive-mml{max-width:1px}.pmx-source-tables .pmx-table-notes{overflow-wrap:anywhere;white-space:pre-wrap}</style><h2>Source tables</h2><p><strong>TABLE 1</strong> — The original table uses an unsupported structure or notation. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13896996/">Original article</a></p><p><strong>TABLE 2</strong> — The original table uses an unsupported structure or notation. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13896996/">Original article</a></p></section>

### Run details

**Content Source:** Retrieved available PMC main text. Coverage may be partial.
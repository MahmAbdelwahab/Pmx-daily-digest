---
layout: post
title: "Translational Pharmacokinetic-Pharmacodynamic Modeling of DNDI-6148 for Chagas Disease."
date: 2027-01-02
journal: "CPT: Pharmacometrics & Systems Pharmacology"
doi: "10.1002/psp4.70385"
paper_type: generic
excerpt_text: "In adult simulations, DNDI-6148 at 380 mg once daily reached ≥90% attainment of both mouse-derived exposure targets at 14 days using evaluable mice versus 28 days using all-treated mice."
daily_review: "review"
permalink: "/digests/2027/01/02/translational-pharmacokinetic-pharmacodynamic-modeling-of-dndi-6148-for-chagas/"
pdf_path: "/assets/digests/2027-01-02-translational-pharmacokinetic-pharmacodynamic-modeling-of-dndi-6148-for-chagas/pmc-1b41909942be01754c2035ff7537f112d7a68bcc13b193ba79fe72799e9bd543/PMx_Translational_PharmacokineticPharmacodyn_20270102.pdf"
retroactively_classified: false
---

<!-- pmx-daily-review:review:035d9b753d46c07abe19869b1c8573c482512f01baea790a1aca37fc69b0a776 -->
### Quick Take

In adult simulations, DNDI-6148 at 380 mg once daily reached ≥90% attainment of both mouse-derived exposure targets at 14 days using evaluable mice versus 28 days using all-treated mice. Mouse-to-human efficacy translation remains unverified.

### Key findings

- **In-sample fit.** Among 56 evaluable CL Brener-infected mice, cumulative time above the reference plasma IC90 fit cure better than total AUC (AIC 53.6 vs 60.5), but their ROC AUC 95% confidence intervals overlapped.
- **Sensitivity refit.** Counting four mice without endpoint assessments as not cured (60 treated), the targets for 90% predicted cure rose from 3.31 to 6.03 days above the reference IC90 and from 1376 to 2351 μg·h/mL for total AUC.

### Whose concentrations supplied the mouse exposure estimates?

The mouse PK fit used 206 quantifiable concentrations from 38 uninfected female BALB/c mice given single oral doses of 6.25–50 mg/kg. A two-compartment model with first-order absorption and elimination retained decreases in both apparent clearance and relative bioavailability as dose increased.

The prediction-corrected visual predictive check compared observed concentration percentiles with simulated percentile intervals in the PK dataset; it did not validate exposure during chronic infection. Concentrations from infected mice were in the same overall range at corresponding doses, but differences in study design and conditions made that comparison descriptive.

### Did time above IC90 distinguish cure better than total AUC?

Cure was observed in 25 of 56 evaluable mice and required negative in vivo and ex vivo bioluminescence after immunosuppression. Exposure was not measured in those mice: each animal on a given regimen received the same AUC, peak concentration and time-above-threshold values from its regimen’s simulated median profile.

Separate logistic fits mapped 90% predicted cure to 3.31 cumulative days above 4.41 μg/mL or 1376 μg·h/mL total AUC. Time above IC90 had the lower AIC, but ROC AUC assessed discrimination on the fitted data, not prediction in new regimens. Total AUC and time above IC90 were almost perfectly correlated across regimens (Pearson r &gt;0.99), so the authors did not identify a dominant efficacy driver.

### What moved the 380 mg once-daily projection?

The human simulations used a separate one-compartment PK model with dose effects on relative bioavailability and apparent clearance, fitted to single-dose oral suspension data from 48 healthy men. The authors simulated total plasma profiles for 1,000 adults at a 70 kg reference weight. At 380 mg once daily, changing from evaluable to all-treated mouse targets moved the duration needed for ≥90% target attainment from 10 to 14 days for time above IC90 and from 14 to 28 days for AUC.

Changing the IC90 also changed the fitted duration target: the authors refit the mouse model at each concentration rather than moving the concentration cutoff while holding the duration fixed. Even with that refit, at three times the reference IC90, 380 mg twice daily for 28 days fell short of 90% target attainment. [Check 3](#fact-check-findings)

The sensitivity analyses changed the targets, not the shared assumption that mouse cure targets apply to humans. The authors position the simulations as a way to prioritize trial regimens, not as evidence of human efficacy or a dose recommendation. Multiple-dose safety and tolerability still require prospective assessment. [Check 5](#fact-check-findings)

<!-- /pmx-daily-review -->
The checker could not verify 62 claims against the available source.

### Fact-check findings

- **Unsupported** — **Check 1**. Checker-extracted assertion (no unique prose match): CPT&#58; Pharmacometrics &amp; Systems Pharmacology is the journal identified for the paper&#46; **Checker reason:** The supplied source does not identify the journal by name&#46;
- **Unsupported** — **Check 2**. Checker-extracted assertion (no unique prose match): Changing the IC90 changed the fitted mouse duration target&#46; **Checker reason:** The specified excerpts say separate duration targets were estimated, but do not establish that their values differed&#46;
- **Unsupported** — **Check 3**. Checker-extracted assertion: Changing the IC90 also changed the fitted duration target&#58; the authors refit the mouse model at each concentration rather than moving the concentration cutoff while holding the duration fixed&#46; Even with that refit, at three times the reference IC90, 380 mg twice daily for 28 days fell short of 90&#37; target attainment&#46; **Checker reason:** The specified excerpts support the refitting procedure and the threefold-higher result, but do not show that the fitted duration values differed&#46;
- **Unsupported** — **Check 4**. Checker-extracted assertion (no unique prose match): The sensitivity analyses changed the mouse-derived targets&#46; **Checker reason:** The specified excerpts discuss the shared translational assumption, but do not establish that sensitivity analyses changed the targets&#46;
- **Unsupported** — **Check 5**. Checker-extracted assertion: The sensitivity analyses changed the targets, not the shared assumption that mouse cure targets apply to humans&#46; The authors position the simulations as a way to prioritize trial regimens, not as evidence of human efficacy or a dose recommendation&#46; Multiple-dose safety and tolerability still require prospective assessment&#46; **Checker reason:** The specified excerpts support the shared assumption, the intended use and the safety qualification, but do not establish that the sensitivity analyses changed the targets&#46;

### Source material

- **Title**: Translational Pharmacokinetic-Pharmacodynamic Modeling of DNDI-6148 for Chagas Disease.
- **Authors**: Assmus Frauke, Hoglund Richard M., Francisco Amanda Fortes, Escudié Fanny, Kelly John M., Gillon Jean‐Yves, Chatelain Eric, Scandale Ivan, Tarning Joel
- **Journal**: CPT: Pharmacometrics &amp; Systems Pharmacology
- **Publication year**: 2026
- **DOI**: [10.1002/psp4.70385](<https://doi.org/10.1002/psp4.70385>)

<div class="mathjax_ignore" markdown="1">

## Source figures



<h3 id="pmx-figure-1">FIGURE 1</h3>

![Original FIGURE 1]({{ site.baseurl }}/assets/digests/2027-01-02-translational-pharmacokinetic-pharmacodynamic-modeling-of-dndi-6148-for-chagas/pmc-1b41909942be01754c2035ff7537f112d7a68bcc13b193ba79fe72799e9bd543/figures/pmc-01-670e233e3ee9e83cf8aabd182172a208b47e07392d2184277e2eb41964cc7043.png)

**Source caption**

PK model structure and diagnostics&#46; &#40;a&#41; Structural model describing the PK of DNDI‐6148 in uninfected mice&#46; F is the relative oral bioavailability&#44; K<sub>A</sub> is the absorption rate constant&#44; V<sub>C</sub>&#47;F and V<sub>P</sub>&#47;F are the apparent volumes of distribution of the central and peripheral compartments&#44; respectively&#46; CL&#47;F and Q&#47;F denote the apparent elimination clearance and inter‐compartmental clearance&#44; respectively&#46; &#40;b&#41; Prediction‐corrected visual predictive check&#46; Open circles represent observed plasma DNDI‐6148 concentrations from 38 female BALB&#47;c mice across all dose groups &#40;6&#46;25&#44; 12&#46;5&#44; 25&#44; 50 mg&#47;kg&#41;&#46; The solid red line represents the 50th percentile &#40;median&#41; and the dashed blue lines represent the 5th and 95th percentiles of the observed data&#46; The shaded areas represent the 95&#37; confidence intervals around the simulated 5th&#44; 50th&#44; and 95th percentiles&#46;

[Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13899428/) · Frauke Assmus&#44; Richard M&#46; Hoglund&#44; Amanda Fortes Francisco&#44; Fanny Escudié&#44; John M&#46; Kelly&#44; Jean‐Yves Gillon&#44; Eric Chatelain&#44; Ivan Scandale&#44; Joel Tarning · © 2026 The Author&#40;s&#41;&#46; CPT&#58; Pharmacometrics &#38; Systems Pharmacology published by Wiley Periodicals LLC on behalf of American Society for Clinical Pharmacology and Therapeutics&#46; · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Image converted from WebP to PNG.



<h3 id="pmx-figure-2">FIGURE 2</h3>

![Original FIGURE 2]({{ site.baseurl }}/assets/digests/2027-01-02-translational-pharmacokinetic-pharmacodynamic-modeling-of-dndi-6148-for-chagas/pmc-1b41909942be01754c2035ff7537f112d7a68bcc13b193ba79fe72799e9bd543/figures/pmc-02-094b6a13ddecab15d4639ef0cedaddf31158ae88a80886b361f38d7ef4e7d3c6.png)

**Source caption**

In vivo efficacy of DNDI‐6148 during chronic  T&#46; cruzi  infection&#46; &#40;a&#41; BALB&#47;c mice &#40;n &#61; 6&#41; infected with bioluminescent  T&#46; cruzi  &#40;CL Brener strain&#41; were treated with DNDI‐6148 &#40;12&#46;5 mg&#47;kg&#44; once daily&#41; for 20 days&#44; starting at day 101 post‐infection &#40;dpi&#41;&#46; Vehicle‐treated mice &#40;n &#61; 3&#41; served as controls&#46; Representative ventral bioluminescence images at indicated time points are shown&#46; Total flux &#40;photons&#47;s&#41;&#44; calculated as the sum of ventral and dorsal images&#44; is plotted over time for DNDI‐6148‐treated &#40;blue&#41; and vehicle‐treated &#40;gray&#41; groups&#46; All mice&#44; including DNDI‐6148‐treated and vehicle‐treated control animals&#44; were immunosuppressed with three doses of cyclophosphamide &#40;200 mg&#47;kg&#44; i&#46;p&#46;&#41; on days 129&#44; 133&#44; and 137 dpi &#40;red circles indicate dosing&#41;&#46; &#40;b&#41; Representative ex vivo bioluminescence imaging of tissues collected at day 147 dpi from DNDI‐6148‐treated and vehicle‐treated mice&#46; Radiance is displayed on a log10 scale ranging from low &#40;blue&#41; to high &#40;red&#41;&#46;

[Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13899428/) · Frauke Assmus&#44; Richard M&#46; Hoglund&#44; Amanda Fortes Francisco&#44; Fanny Escudié&#44; John M&#46; Kelly&#44; Jean‐Yves Gillon&#44; Eric Chatelain&#44; Ivan Scandale&#44; Joel Tarning · © 2026 The Author&#40;s&#41;&#46; CPT&#58; Pharmacometrics &#38; Systems Pharmacology published by Wiley Periodicals LLC on behalf of American Society for Clinical Pharmacology and Therapeutics&#46; · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Image converted from WebP to PNG.



<h3 id="pmx-figure-3">FIGURE 3</h3>

![Original FIGURE 3]({{ site.baseurl }}/assets/digests/2027-01-02-translational-pharmacokinetic-pharmacodynamic-modeling-of-dndi-6148-for-chagas/pmc-1b41909942be01754c2035ff7537f112d7a68bcc13b193ba79fe72799e9bd543/figures/pmc-03-ac095f2f73d868aa17d5e7d073c42140786e8e6f18841f70a870263d8133feab.png)

**Source caption**

Relationship between DNDI‐6148 exposure and anti‐trypanosomal activity in mice infected with  T&#46; cruzi  CL Brener&#46; Boxplots &#40;upper panel&#41; showing the distribution of &#40;a&#41; AUC<sub>∞</sub>&#44; &#40;b&#41; T &#62; IC<sub>90</sub>&#44; and &#40;c&#41; C<sub>MAX</sub> in the evaluable population &#40;n &#61; 56&#41;&#44; comprising  T&#46; cruzi  infected mice that were not cured &#40;n &#61; 31&#41; and cured &#40;n &#61; 25&#41;&#46; The midline indicates the median&#44; the box corresponds to the interquartile range&#44; and the whiskers extend up to 1&#46;5 times the interquartile range&#46; The lower panel shows corresponding predicted probabilities of parasitological cure&#44; based on the logistic regression models&#46; The solid blue line indicates the predicted probabilities&#44; and the shaded area the corresponding 95&#37; CIs&#46;

[Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13899428/) · Frauke Assmus&#44; Richard M&#46; Hoglund&#44; Amanda Fortes Francisco&#44; Fanny Escudié&#44; John M&#46; Kelly&#44; Jean‐Yves Gillon&#44; Eric Chatelain&#44; Ivan Scandale&#44; Joel Tarning · © 2026 The Author&#40;s&#41;&#46; CPT&#58; Pharmacometrics &#38; Systems Pharmacology published by Wiley Periodicals LLC on behalf of American Society for Clinical Pharmacology and Therapeutics&#46; · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Image converted from WebP to PNG.



<h3 id="pmx-figure-4">FIGURE 4</h3>

![Original FIGURE 4]({{ site.baseurl }}/assets/digests/2027-01-02-translational-pharmacokinetic-pharmacodynamic-modeling-of-dndi-6148-for-chagas/pmc-1b41909942be01754c2035ff7537f112d7a68bcc13b193ba79fe72799e9bd543/figures/pmc-04-20732e02d0a0c88017a3b5e747038dfb02f75aa37d044b8b68e0904e2cabfcfe.png)

**Source caption**

Simulated PK profiles and probabilities of target attainment &#40;PTA&#41; for DNDI‐6148 in humans for once‐daily dosing regimens&#46; &#40;a&#41; Simulated median plasma concentration–time profiles &#40;solid black lines&#41; with 90&#37; prediction intervals &#40;shaded&#59; 5th–95th percentiles&#41;&#46; The horizontal red line denotes the reference plasma IC<sub>90</sub> of 4&#46;41 μg&#47;mL&#46; Simulations were done for a 70 kg adult&#46; &#40;b&#41; Heatmaps summarizing PTA &#40;&#37;&#41; across dosing regimens based on T &#62; IC<sub>90</sub> or AUC<sub>∞</sub> as efficacy predictors&#46; Red indicates &#60; 90&#37; PTA&#44; and green indicates ≥ 90&#37; PTA&#46; Exposure targets were defined as ≥ 3&#46;31 days at the reference IC<sub>90</sub> of 4&#46;41 μg&#47;mL or AUC<sub>∞</sub> ≥ 1376 μg × h&#47;mL&#44; each corresponding to a 90&#37; probability of cure in evaluable  T&#46; cruzi  CL Brener‐infected mice &#40;n &#61; 56&#41;&#46;

[Original article](https://pmc.ncbi.nlm.nih.gov/articles/PMC13899428/) · Frauke Assmus&#44; Richard M&#46; Hoglund&#44; Amanda Fortes Francisco&#44; Fanny Escudié&#44; John M&#46; Kelly&#44; Jean‐Yves Gillon&#44; Eric Chatelain&#44; Ivan Scandale&#44; Joel Tarning · © 2026 The Author&#40;s&#41;&#46; CPT&#58; Pharmacometrics &#38; Systems Pharmacology published by Wiley Periodicals LLC on behalf of American Society for Clinical Pharmacology and Therapeutics&#46; · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Image converted from WebP to PNG.

</div>

<section class="pmx-source-tables"><style>.pmx-source-tables mjx-assistive-mml{max-width:1px}.pmx-source-tables .pmx-table-notes{overflow-wrap:anywhere;white-space:pre-wrap}</style><h2>Source tables</h2><p><strong>TABLE 1</strong> — The original table uses an unsupported structure or notation. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13899428/">Original article</a></p><p><strong>TABLE 2</strong> — The original table uses an unsupported structure or notation. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13899428/">Original article</a></p><p><strong>TABLE 3</strong> — The original table uses an unsupported structure or notation. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13899428/">Original article</a></p></section>

### Run details

**Content Source:** Retrieved available PMC main text. Coverage may be partial.
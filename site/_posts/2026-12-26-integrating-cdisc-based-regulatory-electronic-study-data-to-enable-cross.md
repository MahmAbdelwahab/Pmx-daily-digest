---
layout: post
title: "Integrating CDISC-Based Regulatory Electronic Study Data to Enable Cross-Product Regulatory Analysis: A Regulatory Analytics Framework."
date: 2026-12-26
authors: "Yoshinori Ochiai, Osamu Kotera, Masaaki Urata, Takahiro Ito, Junichi Kawana"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70599"
paper_type: generic
tags: [generic, pediatrics, regulatory]
excerpt_text: "Japan’s Pharmaceuticals and Medical Devices Agency (PMDA) linked standardized electronic study submissions to approval records, creating a reusable dataset spanning 117 products and 247 trials involving pediatric participants. The case study shows how regulators can monitor trial geography, the timing of Japan’s participation, adolescent co-enrollment, and the presence of randomized evidence without repeatedly extracting the same information from dossiers. It demonstrates feasibility, not a causal policy effect or a measured gain in efficiency."
pdf_path: "/assets/digests/2026-12-26-integrating-cdisc-based-regulatory-electronic-study-data-to-enable-cross/PMx_Integrating_CDISCBased_Regulatory_Electr_20261226.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
Japan’s Pharmaceuticals and Medical Devices Agency (PMDA) linked standardized electronic study submissions to approval records, creating a reusable dataset spanning 117 products and 247 trials involving pediatric participants. The case study shows how regulators can monitor trial geography, the timing of Japan’s participation, adolescent co-enrollment, and the presence of randomized evidence without repeatedly extracting the same information from dossiers. It demonstrates feasibility, not a causal policy effect or a measured gain in efficiency.

---

### Executive Summary
The authors developed a regulatory analytics workflow that links CDISC Study Data Tabulation Model (SDTM) submissions to PMDA application and approval metadata and to Anatomical Therapeutic Chemical (ATC) classifications. Independent programming and a separate quality assurance review supported internal reproducibility. The pediatric case study included 117 of 137 products with pediatric trials approved in Japanese fiscal years (JFYs) 2021–2024. Among 71 multiregional clinical trials with usable consent dates, 44 recorded first consent in Japan within $183$ days of the first consent anywhere, while 15 did so more than a year later. The proportion of trials co-enrolling participants aged 12 to younger than 15 years and those aged 15 years or older reached $71.4\%$ in JFY2024, but the design cannot attribute that result to a 2020 regulatory notice. The framework’s main contribution is a repeatable way to describe the evidence behind approvals; it does not establish the adequacy of individual evidence packages or characterize programs that never reached Japanese approval.

---

### Scientific Context & Motivation
Cross-product regulatory analyses have traditionally required manual extraction from lengthy application dossiers and review reports. Standardized electronic submissions, introduced in Japan in October 2016 and made mandatory in April 2020 after a transition, make it possible to derive common trial measures across sponsors. SDTM provides participant and trial information but does not, on its own, establish which studies supported a given approval or whether a product had orphan designation. Linking study data with regulatory metadata addresses that gap and supports monitoring of pediatric development and Japan’s participation in global trials.

---

## ⚡ Methodological Snapshot
The authors assembled a retrospective cohort of JFY2021–2024 approvals with pediatric-use information, pediatric trials reviewed by PMDA, and accepted CDISC SDTM submissions. The regulatory product–trial list was linked to SDTM records by Gateway receipt number and study identifier; ATC information was linked by receipt number. Trial design variables came primarily from the Trial Summary domain, while age, country, and consent dates came from Demographics. Geographic classification relied on submitted country values without additional terminology remapping.

The resulting hierarchy linked participant observations, trial summaries, and product-level records. Prespecified descriptive analyses classified trial geography, calculated the interval between earliest consent anywhere and earliest consent in Japan, flagged co-enrollment by age, and summarized whether product evidence packages included at least one RCT by orphan status and ATC group. Independent dataset generation and QA were built into the workflow. The study was exploratory and did not test prespecified hypotheses.

---

## 📋 Detailed Analysis
The report uses different denominators to answer different questions. The 247 eligible trials describe the geographic and age composition of the included evidence, while the timing analysis is conditional on a multiregional trial including Japan and having usable consent data. Trials without Japanese participation are therefore outside the timing analysis, not examples of zero delay or missing dates. The $183$-day threshold is a descriptive reporting convention, not a validated performance target.

The annual analysis describes trials attached to approval-year cohorts, not protocols initiated or designed after the June 2020 notice. Trial-to-approval lags and shifts in therapeutic mix can change the observed proportions independently of policy. JFY2023 illustrates the denominator issue: 55 trials met the co-enrollment definition, almost double JFY2022’s 28, but the proportions were similar ($56.1\%$ versus $54.9\%$). The operational age split also classifies participants aged 15 years or older in the comparison group; it does not establish that their data were analyzed jointly with those of younger adolescents.

At the product level, flagging an RCT makes portfolio patterns visible but collapses evidence packages with very different designs and purposes. A pediatric pivotal trial, an adult efficacy trial used to support extrapolation, and a supportive randomized study need not carry the same evidentiary weight. The framework is best used to find patterns for closer review and then bring indication, trial role, population, endpoints, and submission completeness into the interpretation.

---

### Domain Context
In pediatric clinical pharmacology, co-enrollment and extrapolation answer different questions. Including adolescents in a broader-age trial can improve access to evidence, but it does not by itself establish suitable dosing, comparable exposure–response, or adequate safety characterization. The regulatory data linkage could help identify programs for deeper analysis of those questions. In Japan’s drug-lag and drug-loss policy context, timing among trials that included Japan should also be distinguished from the decision to include Japan at all; studying the latter requires information on global programs that did not enter the Japanese approval cohort.

---

## 📊 Key Findings
Coverage: Of 538 approvals, 173 had pediatric dosing information or were considered suitable for pediatric use, and 137 had pediatric trials. The final cohort covered 117 of those 137 products (about $85\%$) and 247 trials. Geography: In the antineoplastic and immunomodulating group, 24 of 48 trials were multiregional trials that included Japan; 19 of the 24 were in the immunosuppressant subgroup and five were in the antineoplastic subgroup. Systemic antiinfectives (20 trials) and dermatologicals (19) had the most Japan-only trials. Timing: Among 71 multiregional trials with available consent dates, the median interval to first consent in Japan was $107$ days (range $0$–$825$); 44 of 71 trials ($62\%$) were within $183$ days, and 15 exceeded one year. Co-enrollment: Trials enrolling both participants aged 12 to younger than 15 years and participants aged 15 years or older accounted for 30/49 ($61.2\%$), 28/51 ($54.9\%$), 55/98 ($56.1\%$), and 35/49 ($71.4\%$) across JFY2021–2024, respectively. Randomized evidence: The authors reported no RCT in the clinical data packages of 27 orphan and 25 non-orphan products. These counts alone do not establish a difference in rates by orphan status or address the adequacy of the supporting evidence.

---

### Strengths & Limitations

#### Strengths
- Links participant and trial data directly to the regulatory application, preserving the approval context needed for analyses across products.
- Uses prespecified derivations, independent SAS programming and dataset comparison, independent checks of classifications and figures, and a separate QA reviewer.
- Reports the selection flow and exclusions, making the scope and coverage of the approval cohort transparent.
- Shows that ATC subgroup analysis can change interpretation: immunosuppressants, rather than antineoplastic agents, accounted for most multiregional trials in the combined category.

#### Limitations (Acknowledged by Authors)
- The observation period was short, trial planning and protocol development dates were unavailable, and there was no comparator or counterfactual for evaluating the June 2020 notice.
- Submission waivers and non-CDISC formats excluded some products and trials and may have introduced selection bias.
- First consent captures an initiation milestone, not enrollment volume, speed, duration, or the proportion of participants enrolled in Japan.
- The demonstration was limited to pediatric development in Japan; transfer to other regulators would require adaptation to local metadata and information sources.

#### Limitations (Expert Review)
- The approved-product cohort cannot characterize failed, withdrawn, pending, or never-filed programs. It therefore cannot directly estimate the frequency or drivers of drug loss.
- Independent programming verifies that two implementations agree; it does not by itself establish that source dates, country fields, or derived classifications are correct. The representativeness of the 71 trials with consent dates remains important.
- First consent is influenced by the number and activation schedule of sites in each region, and may precede randomization or treatment. It is not a direct measure of site readiness or operational performance.
- Presence of any RCT is a coarse product-level indicator: it does not identify whether the RCT directly addressed pediatric efficacy, whether it was pivotal, or how other evidence supported the approval. Excluded studies could also affect package classification if not captured by another source.
- No head-to-head benchmark against manual dossier review was reported, so gains in time, staffing, or classification accuracy were not quantified.

#### Generalizability
The linkage and QA workflow is transferable in principle to regulators with standardized trial submissions, stable application and study identifiers, and secure access. The reported frequencies and timing distributions apply to the selected Japanese approval cohort; they should not be treated as benchmarks for other jurisdictions, periods, or populations without local validation.

---

---

### Figures & Tables

- **Figure 1**: Maps the integration of SDTM submissions, application and approval metadata, and ATC classification into analysis-ready datasets.
  - *Significance*: Shows how the framework connects trial observations with the regulatory decisions they supported.
- **Figure 2**: Traces selection from 538 approvals to 117 products and 247 trials, separating non-CDISC submissions from electronic-submission exemptions.
  - *Significance*: Defines the analysis denominators and shows where coverage was lost.
- **Figure 3 and Figure S1**: Summarize trial geography by ATC group and further break down antineoplastic and immunomodulating agents by subgroup.
  - *Significance*: Show that the concentration of multiregional trials in the broad ATC group was driven mainly by immunosuppressants.
- **Figure 4 and Table 1**: Show the distribution and summary statistics for time from first consent anywhere to first consent in Japan in 71 multiregional trials.
  - *Significance*: The median of 107 days and maximum of 825 days show why the six-month headline alone does not describe the full distribution.
- **Figure 5**: Shows annual counts and proportions of trials that met the study’s operational age co-enrollment definition.
  - *Significance*: Separates changes in the number of qualifying trials from changes in their share of the cohort.
- **Figure 6 and Figure S2**: Describe RCT presence in approved-product evidence packages by orphan designation and ATC classification.
  - *Significance*: Identify where approval packages without RCTs were concentrated without establishing why randomization was absent or whether it was needed.

---

### Code & Reproducibility Assessment
The study reports SAS 9.4 for extraction, linkage, derivation, and summaries, and Excel for classification review and figures. Two analysts independently programmed the datasets and compared them using SAS COMPARE. No public code release is identified in the supplied text, and the underlying submissions are legally restricted. The approach is described, but external reproduction of the reported results is not possible from the supplied materials alone.

---

### Supplementary Materials
Two files are listed: a PDF with Figures S1–S2 and a DOCX containing supplementary information. The manuscript attributes subgroup breakdowns of trial geography and RCT presence to the supplementary figures, and attributes data definitions, derivations, infrastructure, workflow, and QC acceptance criteria to Supplementary Methods S1. The file previews did not include the full contents, so those details could not be independently reviewed.

---

### Future Directions
Audit linkage and derived indicators against a stratified sample of manually reviewed dossiers, and benchmark turnaround time and analyst effort against the existing process. For multiregional trials, pair first consent with site activation, first randomization, and Japan’s share and rate of enrollment; compare trials with and without usable dates. For policy evaluation, add protocol or planning dates, longer pre- and post-notice coverage, and a credible comparator where feasible. Refine the RCT indicator to distinguish pivotal pediatric randomized evidence from adult or supportive trials, and test portability with other regulators using shared definitions and synthetic validation fixtures.

---

### Expert Commentary
The key design choice is to keep the regulatory application linked to the study, rather than treating the study as a standalone record. That makes portfolio-level questions about the evidence behind approvals tractable. For clinical pharmacologists, the next step is to distinguish adolescents who were merely enrolled alongside older participants from those whose exposure, efficacy, or safety data actually informed the dosing decision. Likewise, an approval package without an RCT is a prompt to examine extrapolation, natural history, and other supporting evidence—not a finding that the approval lacked adequate support.

---

### Bottom Line
Use the framework as a template for regulatory monitoring, not as a substitute for study-level review. Its indicators can flag late participation, shifts in trial design, and packages worth closer examination, but they cannot establish policy effects, rank evidence quality, or support dosing decisions.

---

---

## 📊 Figures

![Information contained in the analysis datasets and data sources. Analysis-ready datasets were constructed by integrating CDISC-compliant SDTM electronic study datasets su]({{ site.baseurl }}/assets/digests/2026-12-26-integrating-cdisc-based-regulatory-electronic-study-data-to-enable-cross/figures/fig_01.png)

![Selection of products and clinical trials included in the analysis. Trials with CDISC-compliant data were defined as those for which CDISC-compliant Study Data Tabulation]({{ site.baseurl }}/assets/digests/2026-12-26-integrating-cdisc-based-regulatory-electronic-study-data-to-enable-cross/figures/fig_02.png)

![Classification of clinical trials including pediatric subjects by study region and ATC anatomical main group. Solid black bars indicate trials conducted only in Japan, ha]({{ site.baseurl }}/assets/digests/2026-12-26-integrating-cdisc-based-regulatory-electronic-study-data-to-enable-cross/figures/fig_03.png)

![Distribution of differences between the earliest informed consent dates at all participating sites and at Japanese sites among pediatric multiregional clinical trials (MR]({{ site.baseurl }}/assets/digests/2026-12-26-integrating-cdisc-based-regulatory-electronic-study-data-to-enable-cross/figures/fig_04.png)

![Temporal trends in the number and percentage of clinical trials enrolling older pediatric subjects who could be evaluated together with adults. Older pediatric subjects w]({{ site.baseurl }}/assets/digests/2026-12-26-integrating-cdisc-based-regulatory-electronic-study-data-to-enable-cross/figures/fig_05.png)

![Presence or absence of randomized controlled trials (RCTs) in clinical data packages for approved products by ATC anatomical main group. Panel A shows non-orphan-designat]({{ site.baseurl }}/assets/digests/2026-12-26-integrating-cdisc-based-regulatory-electronic-study-data-to-enable-cross/figures/fig_06.png)
---
layout: post
title: "Source-Text Keyphrase Highlighting vs. Precomputed Generative Summary-and-Query Assistance for Japanese MedDRA Coding: A Within-Subject Pilot Study."
date: 2026-12-25
authors: "Shoya Wada, Takuya Hara, Jun Kato, Saki Nakano, Masaharu Okamoto, Kento Sugimoto, Katsuki Okada, Shozo Konishi, Toshihiro Takeda"
journal: "Clinical Pharmacology & Therapeutics"
doi: "10.1002/cpt.70588"
paper_type: ai-ml
tags: [ai-ml]
excerpt_text: "In this 18-coder pilot, the precomputed GPT-4o summary-and-query interface was associated with lower recall of historical MedDRA Lowest Level Terms (LLTs) in final human selections. Its apparent latency-adjusted time disadvantage became uncertain after accounting for case-level variation. Source-text highlighting reduced perceived workload but did not clearly improve speed or strict LLT recall over the unassisted baseline."
pdf_path: "/assets/digests/2026-12-25-source-text-keyphrase-highlighting-vs-precomputed-generative-summary-and-query/PMx_SourceText_Keyphrase_Highlighting_vs_Pre_20261225.pdf"
retroactively_classified: false
---

**Content Source:** Full Text

### Quick Take
In this 18-coder pilot, the precomputed GPT-4o summary-and-query interface was associated with lower recall of historical MedDRA Lowest Level Terms (LLTs) in final human selections. Its apparent latency-adjusted time disadvantage became uncertain after accounting for case-level variation. Source-text highlighting reduced perceived workload but did not clearly improve speed or strict LLT recall over the unassisted baseline.

---

### Executive Summary
Eighteen pharmacovigilance staff completed 540 coding trials across three interfaces that shared the same Japanese MedDRA search engine: manual query selection (Plain), model-highlighted source spans (KeyPhrase Extraction, or KPE), and fixed GPT-4o summaries with automatically pooled queries and replayed generation delays (LLM). Mean historical-reference LLT coverage was $0.746$, $0.731$, and $0.549$, respectively; review of acceptable alternative codes raised coverage in all three conditions without changing the comparison pattern. The primary model estimated shorter latency-adjusted times for Plain and KPE than for LLM, but both confidence intervals included no difference when an individual-case random intercept was added. Because each case appeared in only one condition, the study compares bundled interfaces on matched but different case sets. It does not establish that generation itself caused the observed differences or that highlighting and Plain are equivalent.

---

### Scientific Context & Motivation
MedDRA coding turns narrative safety reports into structured terms for clinical trial safety summaries, postmarketing surveillance, and signal assessment. Missing an LLT can reduce retrieval of a safety concept; selecting a different LLT under the same Preferred Term (PT) can look correct at the coarser level while losing detail. Prior NLP studies have often evaluated candidate rankings or generated codes. This study instead measures whether assistance changes what human coders ultimately register, how long they take, and how much workload they report.

---

## ⚡ Methodological Snapshot
The Streamlit application logged times, selected LLTs, and questionnaire responses in a within-subject crossover. Participants manually assembled search strings in Plain, saw highlighted candidate source spans in KPE, and reviewed fixed generative summaries and automatically pooled queries in LLM. All conditions used the same embedding-based MedDRA/J search, and participants retained control over the query pool and final codes. Ten matched blocks contained one distinct case per condition; the six interface sequences varied condition order but did not rotate cases across interfaces.

The investigators fitted mixed models for latency-adjusted log time, bounded coverage, and ordinal helpfulness. Separate sensitivity analyses retained recorded delays, added a crossed case intercept, or expanded historical coding references using blinded expert review. An exploratory audit traced whether historical concepts appeared in the generative outputs and were ultimately selected, but the stored final states did not reveal the actions or judgments behind nonselection.

---

## 🤖 Task Framing
This is a human-in-the-loop multi-label terminology assignment task, not an autonomous coding benchmark. Given a Japanese narrative that may describe adverse events or special situations, a coder identifies relevant concepts, searches MedDRA/J, and selects a set of LLTs. KPE predicts candidate spans within the source; GPT-4o generates a summary and query strings. The evaluated endpoint is the final human-selected code set, with speed and perceived workload measured separately.

---

### Dataset Description
The evaluation used 30 cases selected from 746 proprietary 2022 company inquiry records. Selected narratives were $222$–$456$ characters long, with a median of $340.5$. Each condition had 10 cases: five adverse-event and five special-situation cases; five cases expected one LLT, three expected two, and two expected four. Eighteen staff from one company each coded all 30 cases once, yielding 180 valid trials per condition. Instance allocation was fixed by condition, not a randomized train/test split. KPE training cases predated the 2022 evaluation cases; practice cases were also from earlier years. Earlier practice and evaluation records were separated by identifier and checked for exact-text duplicates. Historical ICSR labels came from MedDRA/J versions 24.1, 25.0, or 25.1, versus version 27.0 in the application. The expanded reference accepted 28 of 119 reviewed discrepant case–LLT pairs.

---

### Model Architecture
KPE is a token-level sequence-labeling model supervised by LLM-generated span labels. Its predictions are rendered as highlights in the original narrative, not as MedDRA codes. The generative condition used GPT-4o through Azure OpenAI to produce a fixed summary and parsed search queries for each of its 10 cases. A published Japanese text embedding model supported similarity search for candidate MedDRA/J terms in all three conditions. The supplied text does not identify the KPE encoder, decoder, or hyperparameters, or give exact GPT-4o generation parameters; it refers to the Supplementary Methods.

---

### Training Details
KPE used historical inquiries with LLM-generated pseudo-labels and excluded the 2022 evaluation cases from training. The available extract does not report training-set size, validation partition, optimizer, regularization, epochs, seeds, training hardware, or held-out performance; CPU use refers to live KPE inference, not training. The study reports no GPT-4o fine-tuning. Generative outputs were produced on November 11, 2025, held fixed across participants, and shown with their recorded generation delays replayed.

---

### Evaluation Metrics
Time was modeled on the natural-log scale with condition, period, and trial number within condition as fixed effects and participant and matched block as random intercepts. Accuracy used logit-link beta mixed models with boundary-adjusted scores and the same core design terms. Strict case-level LLT recall was the main accuracy endpoint; LLT correctness and harmonic balance and analogous PT metrics were supportive. Coverage ORs refer to contrasts on the odds scale of modeled mean coverage, not odds of selecting an individual code. Helpfulness used an ordinal cumulative link mixed model, with inference focused on KPE versus LLM; questionnaire composites used linear mixed models. Table 2 used Holm-adjusted pairwise $P$-values and Bonferroni-adjusted $95\%$ confidence intervals within endpoint families, without adjustment across domains. Plain was the workflow baseline and used the same search infrastructure.

---

### Deployment Caveats
The end-to-end timing results apply to live KPE CPU inference and replayed GPT-4o delay, not to a zero-wait cached interface or a live generative service. Prospective validation should cover changing narrative mix, terminology versions, and model or prompt updates. Keep source evidence visible and final selections under human control; monitor omissions, extra codes, modifier errors, and review time rather than relying on helpfulness or suggestion quality alone. Validate against independently adjudicated cases before using the interface for regulated safety coding.

---

## 📊 Key Findings
Strict historical LLT coverage favored Plain over LLM (odds ratio [OR] for modeled mean coverage, $1.573$; $95\%$ CI, $1.113$–$2.223$) and KPE over LLM (OR, $1.519$; $1.077$–$2.141$). Both intervals still excluded 1 in the case-random-intercept sensitivity analysis. Expert-expanded mean coverage was $0.782$, $0.786$, and $0.618$ for Plain, KPE, and LLM, respectively. Primary latency-adjusted time ratios were $0.807$ for Plain/LLM ($95\%$ CI, $0.713$–$0.913$) and $0.855$ for KPE/LLM ($0.756$–$0.967$); with a case intercept, the intervals widened to $0.633$–$1.028$ and $0.671$–$1.089$. Observed end-to-end ratios, including interface delays, were $0.727$ and $0.770$ in the matched-block model. KPE had more favorable perceived workload scores than Plain and LLM, but the main helpfulness comparison between KPE and LLM was inconclusive (Holm-adjusted $P = 0.379$). In the exploratory output audit, 95 of 306 repeated coder–concept opportunities rated present in at least one generative channel remained uncovered even after acceptable alternatives were counted; these were not independent observations.

---

### Strengths & Limitations

#### Strengths
- The study measured final human-selected codes and logged elapsed time, not just model suggestions or user satisfaction.
- The shared MedDRA/J search engine held downstream retrieval constant across interfaces, and matched blocks balanced measured case characteristics.
- Separate end-to-end and latency-adjusted endpoints distinguish operational elapsed time from elapsed time net of logged waits.
- Blinded expert review of discrepant codes and the case-random-intercept sensitivity analysis tested two distinct sources of uncertainty.

#### Limitations (Acknowledged by Authors)
- Each case was fixed to one interface, and condition sequences were not randomized. Matching and random effects cannot eliminate confounding by residual case difficulty; fixed trial positions also prevent clean estimation of learning.
- The analysis plan was not finalized before recruitment. The small, single-company volunteer sample and exclusion of the long-text tail limit inference.
- Historical codes are not an independently adjudicated gold standard. Reviewers assessed discrepant alternatives rather than recoding every case, and sensitivity to beta-model boundary handling was not assessed.
- Nine of 54 questionnaire forms were missing, and the study-specific composites were not fully validated. The mechanism audit covered only 10 LLM outputs, and interaction histories were unavailable.

#### Limitations (Expert Review)
- The 540 trials are repeated observations on 30 cases and 18 coders, not 540 independent tests of interface performance. More coders on the same cases cannot substitute for broader case sampling and counterbalanced allocation.
- The comparison cannot isolate summary display, suggested queries, automatic pooling, or the behavioral effects of waiting. It is also not an equivalence or noninferiority test of KPE versus Plain.
- Case-level recall weights all reference concepts equally. The aggregate coverage gap does not establish how many clinically consequential events were missed or whether downstream safety signals would change.

#### Generalizability
The results are most informative for trained pharmacovigilance staff coding moderately short Japanese inquiry narratives with this MedDRA/J search workflow. Transfer to other organizations, languages, longer or differently sourced reports, terminology releases, or interactive generative interfaces remains untested.

---

### Key Equations

**Latency-adjusted log task time**

{% raw %}
$$
y_{ij}=\ln\left(t_{ij}^{\mathrm{observed}}-t_{ij}^{\mathrm{latency}}\right)
$$
{% endraw %}

The primary time outcome subtracts logged computational or replayed delay before taking the natural logarithm. This removes measured waiting time arithmetically, not any effect of waiting on coder behavior.

**Strict case-level LLT coverage**

{% raw %}
$$
\mathrm{Coverage}_{ij}=\frac{|S_{ij}\cap H_j|}{|H_j|}
$$
{% endraw %}

For coder $i$ and case $j$, $S$ is the set of final selected LLTs and $H$ is the historical reference set. The expanded sensitivity credits acceptable alternatives against the corresponding original concept without increasing the denominator.

---

### Figures & Tables

- **Figure 1**: Shows the three interfaces and the shared MedDRA/J search workflow using a synthetic case.
  - *Significance*: Makes clear that the generative condition bundled summary display, query generation, automatic pooling, and replayed latency.
- **Table 1**: Summarizes the trial allocation and matching by narrative length bin, adverse event versus special situation, and number of expected LLTs.
  - *Significance*: Shows measured balance while clarifying that each condition used only 10 distinct cases.
- **Figure 2 and Table 2**: Present participant-level adjusted-time summaries and model contrasts for task time, strict LLT coverage, and helpfulness.
  - *Significance*: Separate descriptive summaries from model-based estimates and distinguish adjusted time from operational end-to-end time.
- **Figures 3 and 4**: Show participant-level historical LLT recall and questionnaire ratings, respectively.
  - *Significance*: Display the objective coding results alongside subjective ratings without treating either as a substitute for the other.
- **Table S27**: Adds an individual-case random intercept to the latency-adjusted time and historical LLT coverage models.
  - *Significance*: The LLM time contrasts become less precise and include 1, whereas both historical coverage contrasts with LLM still exclude 1.

---

### Code & Reproducibility Assessment
The supplement provides R analysis scripts, aggregate and derived data, and supporting documentation, including scripts for the main analyses, expanded-reference scoring, case random effects, and questionnaire summaries. The reported environment is R 4.3.3 with lme4, lmerTest, glmmTMB, ordinal, and emmeans. Participant-level inputs, proprietary narratives, and KPE weights are not public, so full model reestimation and end-to-end reproduction are not possible from the public materials alone. Fixed GPT-4o outputs standardized what study participants saw; regenerating those outputs is a separate reproducibility question.

---

### Supplementary Materials
The supplied materials identify a Word supplement and a ZIP archive with R scripts. The manuscript points to Supplementary Methods for KPE architecture, pseudo-labeling and held-out performance; GPT-4o prompting, generation settings, parsing and model-identification limits; and scoring definitions. Supplemental analyses cover accepted alternative LLTs, output and query audits, questionnaire missingness and reliability, case-random-intercept models, and exploratory trial-order effects. The supplied previews do not expose the detailed model settings or held-out results.

---

### Future Directions
Run a preregistered, multicenter study that rotates cases across interfaces between coders while avoiding repeat exposure to the same case within a coder. Compare source-linked suggestions with and without automatic pooling, and log query edits, evidence inspection, and code-selection actions to locate failures between suggestion and registration. Independently adjudicate all evaluation cases, include longer narratives and modifier-sensitive special situations, and prespecify a clinically justified LLT coverage margin if the aim is to reduce time without sacrificing coding quality.

---

### Expert Commentary
The key distinction is between a concept appearing in an AI output and a coder selecting the correct terminology entry. All 38 automatically pooled queries were judged source-grounded, but nine were outside task scope, and none of eight relevant queries in the intentionality audit preserved that modifier. Those findings motivate measuring scope, modifier fidelity, and final code capture separately; they do not establish why individual coders omitted terms. KPE itself used LLM-generated training labels, so the study contrasts two ways of using AI in the workflow, not AI versus no AI at every stage.

---

### Bottom Line
Do not deploy this summary-and-auto-pooling configuration on the strength of its generated output or perceived helpfulness. Plain coding remains the defensible benchmark. Source-text highlighting is worth testing for workload reduction, but this pilot did not demonstrate a speed or strict LLT coverage benefit over Plain.

---

### Fact-check corrections

[^fc-1]: **UNSUPPORTED** — original: “The digest is titled PMx Weekly Digest: December 25, 2026.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-2]: **UNSUPPORTED** — original: “The stated content source is full text.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-3]: **UNSUPPORTED** — original: “The digest classifies the paper as AI_ML.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-4]: **UNSUPPORTED** — original: “Prior NLP studies have often evaluated candidate rankings.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-5]: **NUMERIC_MISMATCH** — original: “The study had 54 questionnaire forms.” → correction: “Nine of 54 expected questionnaire forms were missing: 13 participants returned three forms, three returned two, and two returned none. The 45 forms from 16 participants had no missing closed-ended items.”

---

## 📊 Figures

![Study overview and support workflows. The displayed narrative is synthetic and was created to illustrate an adverse-event inquiry to a call center; it is not an evaluatio]({{ site.baseurl }}/assets/digests/2026-12-25-source-text-keyphrase-highlighting-vs-precomputed-generative-summary-and-query/figures/fig_01.jpg)

![Participant-level latency-adjusted task time and primary model contrasts. Panel a shows each participant's geometric mean of 10 latency-adjusted trial times per condition]({{ site.baseurl }}/assets/digests/2026-12-25-source-text-keyphrase-highlighting-vs-precomputed-generative-summary-and-query/figures/fig_02.jpg)

![Participant-level historical-reference LLT coverage. Each dot is one participant's arithmetic mean of 10 trial-level LLT coverage (recall) values in a condition (18 parti]({{ site.baseurl }}/assets/digests/2026-12-25-source-text-keyphrase-highlighting-vs-precomputed-generative-summary-and-query/figures/fig_03.jpg)

![Participant-level questionnaire ratings by support condition. Panels show (a) Q11-5 helpfulness, (b) reverse-coded workload, (c) outcome satisfaction, and (d) the five-it]({{ site.baseurl }}/assets/digests/2026-12-25-source-text-keyphrase-highlighting-vs-precomputed-generative-summary-and-query/figures/fig_04.jpg)
---
layout: post
title: "Mechanistic PBPK Modeling to Overcome Regulatory Hurdles and Enable Use of the BiTE Blinatumomab in an Understudied Infant Cancer Population."
date: 2026-12-17
authors: "Xinwen Zhang, Hansen L Wong, Xiaohan Cai, Yi Zeng, Vijay V Upreti"
journal: "Clinical Pharmacology and Therapeutics"
doi: "10.1002/cpt.70575"
paper_type: popk
tags: [popk, pbpk, pediatrics, oncology, regulatory]
excerpt_text: "The authors used a Simcyp whole-body protein PBPK platform with age-dependent physiology (ontogeny) to predict blinatumomab steady-state exposure in infants aged 1 month to <1 year on 15 μg/m²/day continuous IV infusion. Only two infants had PK data. Predicted Css (mean 612 pg/mL) fell inside the range observed in older children and adults, and this evidence helped resolve an EMA major objection and win an EU label extension. Read it if you work on pediatric extrapolation for biologics, on PBPK for novel modalities, or on regulatory strategy when patients are hard to enrol."
pdf_path: "/assets/digests/2026-12-17-mechanistic-pbpk-modeling-to-overcome-regulatory-hurdles-and-enable-use-of-the/PMx_Mechanistic_PBPK_Modeling_to_Overcome_Re_20261217.pdf"
retroactively_classified: false
---

**Content Source:** PMC Full Text

### Quick Take
The authors used a Simcyp whole-body protein PBPK platform with age-dependent physiology (ontogeny) to predict blinatumomab steady-state exposure in infants aged 1 month to <1 year on 15 μg/m²/day continuous IV infusion. Only two infants had PK data. Predicted Css (mean 612 pg/mL) fell inside the range observed in older children and adults, and this evidence helped resolve an EMA major objection and win an EU label extension. Read it if you work on pediatric extrapolation for biologics, on PBPK for novel modalities, or on regulatory strategy when patients are hard to enrol.

---

### Executive Summary
This Amgen paper describes a regulatory use of mechanistic PBPK for a non-Fc therapeutic protein, the 54 kDa CD19×CD3 BiTE blinatumomab, in infants. The EMA had raised a major objection during a frontline EU filing because infant data were too thin (N=2). The team adapted their published BiTE PBPK platform (Zhang et al., CPT 2024): 14 organs, each split into vascular, endosomal, interstitial and intracellular spaces. FcRn recycling was switched off. Elimination runs through four routes: endosomal catabolism after pinocytosis, renal filtration described by two-pore theory, CD3-mediated TMDD, and an 'additional systemic CL' term (1.56 L/h) that stands in for nonspecific proteolysis and was fitted to adult data. Pediatric scaling uses Simcyp's Pediatric-Cancer-Hematopoietic population plus four drug-relevant ontogeny functions: lymph flow (allometric exponent 0.62), additional systemic CL (exponent 0.61, anchored to whole-body protein turnover), CD3 T-cell abundance, and pinocytosis rate (from capillary density and leukocyte counts). Several of these were informed by animal data. Across age groups, observed/predicted mean Css ratios were 0.7–1.1 (Table 3). Simulated infant Css at 15 μg/m²/day had a 90% prediction interval inside the observed 5th–95th percentiles of children aged 1–17 years and adults (Figure 3). Together with popPK simulations and clinical safety and efficacy data, this supported EU approval for infants 1 month to <1 year with high-risk first-relapsed or R/R ALL. A later dataset of 26 infants gave an observed/predicted Css ratio of 1.2, which retrospectively supports the prediction. Beyond the regulatory result, the paper sets a precedent for protein PBPK in very young children. Its scientific weight is limited by the twofold acceptance criterion, a validation set that is not fully independent, local-only sensitivity analysis, and ontogeny assumptions that are often extrapolated from animals.

---

### Scientific Context & Motivation
Pediatric PBPK is routine for small molecules because CYP and transporter ontogeny is well characterized. For therapeutic proteins, regulatory PBPK precedents are rare. The physiology that governs biologic disposition (lymph flow, vascular permeability and extravasation, pinocytosis, FcRn, proteolysis, renal sieving of mid-sized proteins, target expression) is poorly characterized in infants, and it changes fastest before age 2. Empirical popPK with allometric scaling depends on having data in the target age range and cannot predict maturation-driven nonlinearity in the size–CL relationship. Malik et al. reported a median exponent of about 0.8 across protein popPK models, with greater nonlinearity under 1 year. Blinatumomab was approved in the EU only for patients ≥1 year, leaving out infants with ALL, who have poor outcomes (often KMT2A-rearranged disease) and whose enrolment is ethically and practically limited. The gap filled here is mechanistic, prospective PK extrapolation to infants for a short half-life (~2 h), non-Fc bispecific given by continuous infusion. In that setting, Css is the exposure metric linked to efficacy and safety, so 'exposure matching' is a defensible extrapolation endpoint under ICH E11A and EMA extrapolation guidance.

---

## ⚡ Methodological Snapshot
The work used Simcyp Simulator V23 with its full-body therapeutic-protein PBPK module: 14 organs linked by blood and lymph flow, each divided into vascular, endosomal, interstitial and intracellular spaces. Extravasation follows two-pore theory, with convection and diffusion through small (4.4 nm) and large (14.1 nm) pores. Blinatumomab-specific changes were: FcRn binding effectively removed (Kd 1×10⁶ μM, recycling rate ~0) so all pinocytosed drug is degraded; CD3 TMDD with tissue-specific receptor abundance (Rmax), Kd 0.26 μM, kdeg 0.066 h⁻¹ and kint 0.198 h⁻¹; renal filtration via two-pore glomerular sieving with 100% degradation of the filtrate; and an 'additional systemic CL' of 1.56 L/h (CV 48%) estimated from adult clinical PK to represent extracellular and other nonspecific proteolysis.

The workflow (Figure 1) had three steps. (1) Adult model checked against pooled adult PK (N=620) and against the drop in CL seen in moderate renal impairment. (2) Pediatric extension using Simcyp default pediatric physiology (body size, organ volumes, cardiac output, extracellular water, GFR maturation) plus four literature-derived ontogeny functions (Table 2), evaluated against PK in children aged 1–17 years (N=259) and the two infants. (3) Prospective simulation of 1,024 virtual infants (32 trials × 32), with age uniformly sampled from 1 month to <1 year and BSA 0.19–0.72 m², receiving 15 μg/m²/day by continuous IV infusion for 28 days.

Acceptance criteria were: visual agreement of the mean profile; most observations inside the 5th–95th prediction percentiles; and predicted mean Css within twofold of observed. The dosing rationale was exposure matching: infant Css should fall within the observed Css distribution of older patients in whom favorable benefit–risk was established.

---

## 🏗️ Structural Model Breakdown
Structure: full PBPK model with 14 tissue compartments. Each tissue has four sub-spaces: vascular, endosomal (endothelial uptake by fluid-phase pinocytosis, Kup free = 0.0298 h⁻¹), interstitial, and intracellular. Movement from vascular to interstitial space follows the two-pore formalism, using permeability-surface area products for large (PSl) and small (PSs) pores and vascular reflection coefficients for each (Simcyp defaults). Return to blood is through lymph (lymph reflection coefficient σL = 0.2; adult lymph flow 0.27 L/h).

Drug-specific inputs (Table 1): MW 54,000 g/mol; pI 7.4 (net charge 0); fu = 1; B/P = 0.55. FcRn salvage is disabled (Kd = 1×10⁶ μM, Krc = 1×10⁻⁶ h⁻¹), so endosomal uptake equals catabolism (CLcat default 0.0175 L/h).

Elimination pathways:
(i) Endosomal catabolism after pinocytosis by endothelial cells and leukocytes.
(ii) CD3 TMDD with Rmax of 0.0003 μM in blood, 0.0029 in bone marrow, 0.02605 in spleen and 0.00573 in lymph; Kd 0.26 μM; CD3 kdeg 0.066 h⁻¹; complex kint 0.198 h⁻¹.
(iii) Renal two-pore glomerular filtration: small pore radius 4.4 nm (3.6 nm in moderate renal impairment), large pore radius 14.1 nm, ns:nl = 5.9×10⁵, 100% of filtrate degraded.
(iv) Additional systemic CL = 1.56 L/h (CV 48%, taken from popPK), estimated from adult data.

Predicted fraction of dose eliminated by route: >70% by nonspecific catabolism plus proteolysis, ~26% renal, <1% TMDD.

Pediatric ontogeny (Table 2, as fractions of adult values):
- BW-normalized lymph flow: 2.1–3.0× in infants 1 month to <1 year, scaled as $WT^{0}$.62.
- BW-normalized additional CL: 2.2–3.0×, scaled as $WT^{0}$.61, anchored to whole-body protein turnover.
- CD3 T-cell abundance: 2.6× in infants. Receptor density per T cell is assumed constant with age, and the same ontogeny is applied to all organs.
- Pinocytosis rate constant: 1.3× in infants, from an equal-weight combination of capillary density and leukocyte ontogeny.
- Pore radii: assumed age-invariant.
- GFR: Simcyp default maturation function.

Interindividual variability appears to come mainly from Simcyp's demographic and physiological variability plus the 48% CV on additional systemic CL. Neonates (<1 month) were excluded.

---

### Detailed Methodological Analysis

#### Modeling Approach
Bottom-up/middle-out mechanistic whole-body PBPK for therapeutic proteins in Simcyp Simulator V23 (Certara), adapted from the authors' published BiTE platform (Zhang et al., CPT 2024;115:457). Main mechanisms: two-pore extravasation, lymphatic return, endosomal pinocytosis and catabolism without FcRn salvage, CD3 TMDD, two-pore glomerular filtration, and a lumped additional systemic proteolytic CL. Pediatric extension used the Simcyp Pediatric-Cancer-Hematopoietic population plus custom ontogeny functions. Noncompartmental analysis and graphics were done in Phoenix 64, R 4.5.1 and RStudio.

#### Data Sources
Pooled clinical PK from blinatumomab studies using continuous IV infusion at 15 μg/m²/day (capped at 28 μg/day) or 28 μg/day for patients ≥45 kg (step dosing at 5 μg/m²/day or 9 μg/day on days 1–7 in R/R). Subjects: adults N=620; adolescents 12 to <18 years N=79; children 2 to <12 years N=168; 1 to <2 years N=12; infants <1 year N=2 (N=259 for the pooled 1–17 years). Renal impairment CL data came from Zhu et al. 2016. A post-approval external check used 26 infants on frontline blinatumomab (Vieira Martins et al., JCO 2026). Physiological ontogeny inputs came from human literature (T-cell counts, WBC, capillary density, protein turnover, glomerular pore size) and animal studies (lymph flow in newborn sheep and puppies; relative contributions of endothelial cells and leukocytes to uptake in mice).

#### Estimation Methods
No population estimation (e.g., FOCE or SAEM) was done. One parameter, additional systemic CL (1.56 L/h), was fitted to adult clinical PK; its CV (48%) was taken from the published popPK model. All other drug parameters came from literature, defaults or assumptions. Ontogeny exponents (0.62 for lymph flow, 0.61 for additional CL) were chosen so that BW-normalized values were about 3× adult at ~1 month, matching the animal and protein-turnover data. Simulations were stochastic Simcyp virtual trials: 10×10 subjects per age group for validation, 32×32 for the infant prediction.

#### Model Evaluation
Three criteria: (a) predicted mean profile agrees visually with observed; (b) most observations inside the 5th–95th prediction percentiles (Figure 2); (c) predicted mean Css within twofold of observed (Table 3; ratios 0.7–1.1). Additional checks: predicted 23% drop in median CL in moderate renal impairment versus 33% observed; post hoc prospective comparison in 26 infants (observed/predicted Css 1.2); local sensitivity analysis of key parameters (results only in the Supplement). No formal metrics such as AAFE or GMFE, no individual-level predictive checks, and no global sensitivity or uncertainty analysis.

#### Covariate Analysis
No statistical covariate search, since this is a PBPK model. Age, body size and physiology enter mechanistically through ontogeny. Renal function enters through pore radius and GFR. The BSA-based regimen rests on a prior popPK finding that BSA is a significant covariate on pediatric CL. The PBPK model predicted roughly constant BSA-normalized CL across ages, which implies an effective body-weight exponent of about 0.67 in infants, compared with the ~0.8 median reported for other proteins.

---

### Statistical Rigor Assessment
The model is mechanistically careful, but its statistical evaluation is light given how much regulatory weight the work carried.

(1) Acceptance standard. A twofold window on mean Css is a lenient criterion carried over from DDI-style PBPK work. The infant decision depends on whether Css lands within a band whose 5th–95th percentiles span only a few-fold, so a 30% bias matters. The 1 to <2-year group, the closest analog to infants, was overpredicted by about 40% (observed 467 vs predicted 664 pg/mL; ratio 0.7). The two infants were also overpredicted (510 vs 612). If bias persisted, this direction would hide underexposure. Reassuringly, the later 26-infant cohort showed the opposite (709 observed vs 612 predicted).

(2) Independence of validation. The authors call all validations external. However, additional systemic CL, the largest single elimination term, was estimated from adult clinical data, and it is not clear that those adult data were excluded from the N=620 used to check the adult model. The renal impairment check was also part of the platform's original development.

(3) Variability. Prediction intervals come mostly from Simcyp demographic variability plus the 48% CV on one CL term. Uncertainty in the ontogeny functions themselves (animal-derived lymph flow, the equal-weight assumption for pinocytosis, CD3 abundance) is not propagated, so the 90% PI in Figure 3 describes variability, not overall prediction uncertainty.

(4) Sensitivity. Only local sensitivity analysis was done, and its results are in the Supplement. For an extrapolation with several uncertain ontogeny inputs that interact, a global method (e.g., Sobol) or a scenario analysis (for instance, setting lymph-flow or proteolysis ontogeny to 1× vs 3× adult) would have shown how robust the conclusion is.

(5) Sample size. With N=2 infants and N=12 aged 1–2 years, the model cannot be validated statistically in the target range. This is the reason PBPK was used, but it means the infant evidence is essentially prior knowledge. The 26-infant post hoc dataset is the strongest empirical support and deserved fuller reporting (distribution, age and weight spread, frontline vs R/R context).

(6) No formal comparison with the empirical popPK predictions is shown, even though the authors say both were submitted.

---

## 📊 Key Findings
• Adult model: predicted mean Css 575 pg/mL vs observed 612 pg/mL (ratio 1.1), with most observations inside the 5th–95th prediction percentiles (Figure 2a).
• Renal impairment: predicted median CL 1.57 vs 2.03 L/h (moderate impairment vs normal; −23%). Observed was 1.42 vs 2.13 L/h (−33%). This is consistent with renal filtration of the 54 kDa molecule being a minor but real pathway. Renal elimination is predicted at ~26% of dose, nonspecific catabolism plus proteolysis >70%, and CD3 TMDD <1%.
• Pediatric validation (Table 3; observed vs predicted mean Css): 12 to <18 years 692 vs 647 (1.1); 2 to <12 years 645 vs 629 (1.0); 1 to <2 years 467 vs 664 (0.7); infants <1 year (N=2) 510 vs 612 (0.8). All within twofold.
• Infant prediction (N=1,024 virtual infants, 1 month to <1 year, 15 μg/m²/day continuous IV): the 90% PI of Css sits inside the observed 5th–95th percentile range of children aged 1–17 years (N=259) and adults (N=620), covers both observed infant values, and shows no clear trend with body weight or age (Figure 3).
• Ontogeny drivers in infants (multiples of adult values): BW-normalized lymph flow 2.1–3.0×, BW-normalized additional proteolytic CL 2.2–3.0×, CD3 T-cell abundance 2.6×, pinocytosis 1.3×. Together these give BSA-normalized CL similar to adults, i.e., an effective BW exponent of about 0.67 that supports BSA dosing.
• Post-approval confirmation: in 26 infants on frontline blinatumomab at 15 μg/m²/day, observed mean Css was 709 pg/mL vs 612 predicted (ratio 1.2).
• Regulatory outcome: together with popPK and clinical data, the analysis resolved the EMA major objection and led to the EU label extension (Blincyto variation II-56) for infants 1 month to <1 year with high-risk first-relapsed or R/R ALL. It also cleared the way for the adult frontline approval.

---

## 💡 Clinical & Regulatory Implications
Dosing: the analysis supports using the established pediatric regimen, 15 μg/m²/day continuous IV (with 5 μg/m²/day step dosing on days 1–7 in R/R), in infants aged 1 month to <1 year without a separate infant-specific adjustment. Neonates (<1 month) remain outside the evidence base. Since Css is the exposure metric tied to response and cytokine release syndrome or neurotoxicity risk, BSA dosing appears to keep infant exposure in the established therapeutic window. The predicted renal effect (~23–33% lower CL in moderate impairment) does not call for dose adjustment given the 46–101% CV in CL.

Regulatory: this is a concrete precedent for using protein PBPK as pivotal PK-extrapolation evidence under ICH E11A and the EMA structured extrapolation guidance, when disease biology and exposure–response are accepted as similar across ages. It can help sponsors argue against impractical dedicated infant PK trials for biologics, provided the platform has been verified in older children and disposition mechanisms are well understood.

Caveats for practice: infant ALL (often KMT2A-rearranged) may differ in tumor burden, CD19 load and T-cell fitness. Exposure matching assumes the exposure–response relationship carries over, which PBPK cannot test. Clinical monitoring for CRS and neurotoxicity, and therapeutic monitoring where available, remain essential.

---

### Strengths & Limitations

#### Strengths
- Regulatory impact is real and documented: model evidence helped resolve an EMA major objection and enabled an EU label extension for a high-unmet-need infant population.
- Mechanistic ontogeny for protein-specific processes (lymph flow, pinocytosis via capillary density and leukocytes, CD3 T-cell abundance, protein turnover-based proteolysis, GFR) instead of plain allometry, with rationale and sources given for each (Table 2).
- Builds on a platform already verified across three BiTE generations and IV/SC routes, which lends credibility to the mechanistic parameterization.
- Validation across all age strata from adolescents to the two available infants, plus a renal impairment check that supports the two-pore renal mechanism.
- Prospective prediction later confirmed in an independent 26-infant cohort (observed/predicted Css 1.2), which is uncommon and valuable.
- Gives mechanistic insight into why BSA dosing works (effective exponent about 0.67) and shows that size–CL exponents depend on modality.
- Clear endpoint choice: Css under continuous infusion is the exposure metric linked to efficacy and safety, so exposure matching is well grounded.

#### Limitations (Acknowledged by Authors)
- Very limited infant PK data (N=2) for direct validation in the target population.
- Several ontogeny processes (notably lymph flow, and the relative contributions of endothelial cells and leukocytes to pinocytosis) were informed by animal studies and assumed to translate to humans.
- Neonates (<1 month) were excluded because ontogeny information is limited and physiology changes rapidly.
- Understanding of physiological ontogeny for biologics, especially in human infants, is still developing; the model will need refinement as data emerge.
- No mass-balance study to directly quantify the renal versus proteolytic contributions to elimination.

#### Limitations (Expert Review)
- The twofold Css acceptance criterion is too lenient for an exposure-matching decision; the 1–2-year group was overpredicted by about 40% (ratio 0.7) without discussion of possible systematic bias in the youngest children.
- The claim that all validation was external is questionable: additional systemic CL (the dominant lumped term) was fitted to adult clinical data, and overlap with the N=620 adult validation set is not ruled out.
- The 'additional systemic CL' is an empirical lumped term (1.56 L/h, most of total CL), and its ontogeny exponent (0.61) was chosen to give about 3× BW-normalized turnover. The infant prediction therefore depends heavily on one surrogate assumption (whole-body protein turnover reflecting blinatumomab proteolysis) rather than on mechanistic data.
- Ontogeny exponents were tuned to reproduce fold-changes at ~1 month from heterogeneous sources (protein turnover measured in 2–3-week-old and low-birth-weight infants), which may overstate maturation effects at 1–12 months.
- Only local sensitivity analysis was done, and ontogeny-parameter uncertainty was not propagated; the infant 90% PI reflects variability, not uncertainty.
- Constant CD3 receptor density per T cell, applied uniformly across organs, ignores lymphoid-organ ontogeny (e.g., thymus and spleen T-cell pools) and leukemic burden. TMDD is minor for blinatumomab, though, so this matters little here.
- Disease effects (leukemic CD19 target load, inflammation, hepatic or renal dysfunction in sick infants, KMT2A-r biology) are not represented in the virtual population.
- Ontogeny equations are described in words and not shown in the main text, and all parameterization details are in the Supplement or the prior paper, which makes independent review harder.
- No head-to-head quantitative comparison with the empirical popPK extrapolation that was also submitted, so the added value of PBPK over popPK with appropriate maturation functions cannot be judged.
- Infant observed Css values (N=2, and the later N=26) are not shown as individual-level comparisons stratified by age or weight within the first year.

#### Generalizability
The framework transfers well to other non-Fc or fragment-based proteins (scFvs, BiTEs, nanobodies, other molecules below ~70 kDa) given by continuous or frequent IV dosing, where nonspecific proteolysis and renal sieving dominate. Transfer to Fc-containing mAbs or half-life-extended bispecifics is weaker: FcRn ontogeny and TMDD (which dominates for 2nd and 3rd generation TCEs) add uncertainty that this case did not have to address. The regulatory precedent depends on context: an accepted exposure–response bridge, a strong platform track record, supporting popPK and clinical data, and an extreme unmet need. Extension to neonates or to subcutaneous dosing in infants would need more ontogeny data, particularly on lymphatic absorption.

---

### Key Equations

**Lymph flow ontogeny (allometric, reconstructed)**

{% raw %}
$$
Q_{\text{lymph}}(WT) = 0.27 \text{L/h} \times \left(\frac{WT}{WT_{\text{adult}}}\right)^{0.62}
$$
{% endraw %}

Lymph flow scales with body weight to the power 0.62, giving 2.1–3.0× adult BW-normalized lymph flow in infants. The formula is reconstructed from the text (the paper's equation was not extracted). The adult reference weight is assumed to be about 70 kg, which reproduces the ~3× value at ~4 kg.

**Additional systemic (proteolytic) clearance ontogeny (reconstructed)**

{% raw %}
$$
CL_{\text{add}}(WT) = 1.56 \text{L/h} \times \left(\frac{WT}{WT_{\text{adult}}}\right)^{0.61} \times e^{\eta_{CL}},   \omega_{CL} \approx 48\%
$$
{% endraw %}

The lumped nonspecific proteolysis CL (estimated in adults) is scaled with exponent 0.61 to mimic the 2–3× higher BW-normalized whole-body protein turnover in young infants. IIV is taken from popPK. Reconstructed from the text.

**Implied BW-normalized fold-change relative to adults**

{% raw %}
$$
\frac{P(WT)/WT}{P_{\text{adult}}/WT_{\text{adult}}} = \left(\frac{WT}{WT_{\text{adult}}}\right)^{b-1}
$$
{% endraw %}

With b = 0.62 or 0.61, an infant weighing about 4 kg gets roughly 3× adult BW-normalized lymph flow or proteolytic CL, and an infant of about 10 kg gets roughly 2×, which matches the ranges in Table 2.

**Total clearance partition**

{% raw %}
$$
CL_{\text{tot}} = CL_{\text{cat,endosomal}} + CL_{\text{renal}} + CL_{\text{TMDD,CD3}} + CL_{\text{add}}
$$
{% endraw %}

Elimination pathways in the model. The predicted contributions are >70% nonspecific catabolism plus proteolysis, ~26% renal two-pore filtration, and <1% CD3 TMDD.

**CD3 target-mediated disposition (receptor turnover)**

{% raw %}
$$\begin{aligned}
\frac{dR}{dt} \\
&= k_{deg} \cdot R_{max} - k_{deg} \cdot R - k_{on} \cdot C \cdot R \\
& + k_{off} \cdot RC,   \frac{dRC}{dt} = k_{on} \cdot C \cdot R - k_{off} \cdot RC - k_{int} \cdot RC
\end{aligned}$$
{% endraw %}

Generic TMDD form consistent with the inputs in Table 1 ($K_{d}$ = k_off/k_on = 0.26 μM, $k_{deg}$ = 0.066 h⁻¹, $k_{int}$ = 0.198 h⁻¹, tissue-specific $R_{max}$). This is a standard representation, not the paper's printed equation.

**Steady-state concentration under continuous infusion**

{% raw %}
$$
C_{ss} = \frac{R_{0}}{CL_{\text{tot}}},   R_{0} = 15 \mu\text{g/m}^{2}/\text{day} \times BSA
$$
{% endraw %}

Css, the exposure metric linked to response, is the infusion rate divided by total CL. Example: 28 μg/day (1.17 μg/h) divided by 2.03 L/h gives about 575 pg/mL, the predicted adult Css. Under BSA dosing, Css is constant across ages if CL scales with BSA (effective BW exponent about 0.67).

---

### Figures & Tables

- **Figure 1**: (a) Workflow: adult model verification, then pediatric ontogeny integration and validation, then infant prediction. (b) Whole-body PBPK structure with 14 organs, vascular, endosomal, interstitial and intracellular sub-compartments, lymphatic return, and elimination by catabolism, renal filtration, TMDD and additional CL.
  - *Significance*: Sets out the middle-out extrapolation logic regulators accepted and the mechanisms behind each age-dependent process.
- **Figure 2**: Predicted mean and 5th–95th percentile serum concentration–time profiles overlaid on observed data for adults (a), children aged 2–17 years (b) and children aged 1 to <2 years (c) on continuous IV infusion.
  - *Significance*: Main visual evidence of model performance in the reference populations used to support extrapolation.
- **Figure 3**: Simulated Css for 1,024 virtual infants (1 month to <1 year, 15 μg/m²/day) plotted against body weight and age, with the 90% PI (blue), the two observed infant values (red), and the observed 5th–95th percentile band for children aged 1–17 years (N=259) and adults (N=620) (gray).
  - *Significance*: The key regulatory figure: it shows infant exposure falls within the reference exposure range linked to favorable efficacy and safety, with no age or weight trend.
- **Table 1**: Blinatumomab PBPK inputs: physicochemical properties, FcRn settings (disabled), pinocytosis, two-pore renal parameters (including the impaired pore radius), CD3 TMDD constants and tissue Rmax, and the estimated additional systemic CL of 1.56 L/h (CV 48%).
  - *Significance*: Documents the mostly bottom-up parameterization and shows that only one drug parameter was fitted to clinical data.
- **Table 2**: Ontogeny multipliers relative to adults by age group: BW-normalized lymph flow, CD3 T-cell abundance, BW-normalized additional systemic CL, and pinocytosis rate constant, with literature sources.
  - *Significance*: Core of the pediatric extrapolation; shows which physiological assumptions drive the infant predictions (roughly 2–3× increases in infants).
- **Table 3**: Observed and predicted mean Css by age group with observed/predicted ratios: infants <1 year 510/612 (0.8), 1–2 years 467/664 (0.7), 2–12 years 645/629 (1.0), 12–18 years 692/647 (1.1), adults 612/575 (1.1).
  - *Significance*: Quantitative validation. It also shows the largest deviation is in the youngest validated group, the one closest to the target population.

---

### Code & Reproducibility Assessment
No model files, Simcyp workspaces or scripts are provided. The model was built in commercial software (Simcyp V23). Key parameters are in Table 1 and Table 2, but the exact ontogeny equations and the adult parameterization are only in the Supplement and in the earlier platform paper (Zhang et al., CPT 2024). Individual clinical data can be requested through Amgen's data-sharing portal (amgen.com/datasharing). Reproduction is possible in principle for Simcyp licensees but would take considerable reconstruction work.

---

### Supplementary Materials
According to the main text, the Supplementary Materials contain: the detailed adult parameterization and how additional systemic CL was estimated; the ontogeny parameters of the Simcyp Pediatric-Cancer-Hematopoietic population; and the results of the local sensitivity analysis. These files were not part of the supplied input and could not be reviewed.

---

### Future Directions
1. Global sensitivity and uncertainty analysis (e.g., Sobol, or Bayesian propagation of ontogeny priors) to measure how much the infant Css prediction depends on the animal-derived lymph flow and protein-turnover assumptions.
2. Re-estimate or confirm the ontogeny exponents with the 26-infant frontline dataset and other emerging infant PK, possibly through a Bayesian PBPK–popPK hybrid that updates the ontogeny functions.
3. Extend to neonates (<1 month) and preterm infants. This needs human data on lymphatic flow, capillary density, protein turnover and glomerular sieving.
4. Apply the framework to subcutaneous blinatumomab in infants, where lymphatic absorption ontogeny would matter much more.
5. Compare PBPK and popPK-with-maturation predictions directly, and pool across modalities, to identify when PBPK adds decision value.
6. Add disease-related physiology (leukemic CD19 burden, inflammation, organ dysfunction, T-cell fitness) and link to PD/QSP for cytokine release and B-cell depletion, to test whether exposure–response really carries over to infants.
7. Run community or consortium validation of protein ontogeny functions (lymph flow, pinocytosis, extracellular proteolysis) across several non-Fc proteins so they can become default platform settings.
8. Use the model for label extensions in other regions and for the planned EU frontline infant indication.

---

### Expert Commentary
This is a strong example of fit-for-purpose MIDD. The question was narrow: does 15 μg/m²/day give infants the same Css as older patients? The drug suits PBPK because it has linear PK, a ~2 h half-life, continuous infusion and negligible TMDD.[^fc-16] Exposure matching is also well accepted for a drug with an established Css–response relationship. Under those conditions, the parameters that matter most are BW-normalized proteolytic CL and renal maturation. The authors anchored the former to protein turnover and handled the latter with validated GFR ontogeny.

Experienced readers should note how much of the result rests on the lumped 'additional systemic CL'. It is the dominant elimination term, it was fitted in adults, and its pediatric scaling (exponent 0.61) was chosen to give about 3× BW-normalized turnover. In effect, this is informed allometry inside a PBPK framework. That is not a flaw, since parsimony is a virtue when mechanistic data are missing. But it means the extra credibility over popPK with maturation functions comes mainly from biological justification for the exponent, not from first principles.

The overprediction in the 1–2-year group (ratio 0.7) deserved more discussion. In an exposure-matching argument, bias in the youngest validated stratum is the most relevant warning sign. The later 26-infant data (ratio 1.2) suggest the bias is not systematic, which is reassuring.

Teaching point: the effective exponent of about 0.67 emerges from the mechanistic ontogeny, compared with the ~0.8 often cited for proteins. This shows that there is no universal allometric exponent for biologics in infants. Modality (Fc vs non-Fc, size relative to the glomerular sieving cutoff, dominant CL route) determines how CL scales with size.

Field trend: this paper joins a small but growing set of protein PBPK cases accepted by regulators (pediatric mAbs, emicizumab-like analyses). It strengthens the case for ICH E11A-style extrapolation with PBPK as a main line of evidence for biologics, alongside popPK and clinical data, not as a stand-alone substitute.

The main gap remains human infant data on lymphatic physiology and tissue proteolysis. Until it is filled, sponsors should present uncertainty-propagated predictions and scenario analyses rather than variability-only prediction intervals.

---

### Bottom Line
A Simcyp protein PBPK platform with explicit ontogeny for lymph flow, pinocytosis, CD3 abundance, proteolytic CL and GFR predicted that blinatumomab 15 μg/m²/day continuous IV gives infants (1 month to <1 year) Css matching older children and adults (predicted mean 612 pg/mL). This evidence helped resolve an EMA major objection, secure the EU infant label, and was later confirmed in 26 infants (observed/predicted 1.2). For practitioners, it is a reusable template for regulatory pediatric extrapolation of non-Fc proteins when target-age data are nearly absent. Use exposure matching on a validated response-linked metric, verify across older pediatric strata, and pair with popPK and clinical data. Remember that the extrapolation depends on a few uncertain, often animal-derived ontogeny assumptions and on a lumped proteolytic CL term. Use criteria tighter than twofold, examine bias in the youngest validated group, and propagate ontogeny uncertainty when the dose decision depends on it.

---

### Fact-check corrections

[^fc-1]: **CONTRADICTED** — original: “Limitations of the work include the twofold acceptance criterion, a validation set that is not fully independent, local-only sensitivity analysis, and ontogeny assumptions often extrapolated from animals.” → correction: “All model validation simulations were conducted as external validations, as none of the validation datasets were used for model development.”
[^fc-2]: **UNSUPPORTED** — original: “The twofold window on mean Css is a lenient criterion carried over from DDI-style PBPK work.” → correction: “[flagged / unverified — no source-supported correction available]”
[^fc-3]: **UNSUPPORTED** — original: “The study is a precedent for protein PBPK as pivotal PK-extrapolation evidence under ICH E11A and EMA structured extrapolation guidance.” → correction: “This study represents a pioneering regulatory application of PBPK modeling to support dose justification, inform regulatory decision-making and enable label extension for a protein therapeutic in an understudied pediatric population.”
[^fc-4]: **UNSUPPORTED** — original: “Infant ALL may differ in tumor burden, CD19 load and T-cell fitness, and exposure matching assumes exposure–response carries over, which PBPK cannot test.” → correction: “Blinatumomab's CD19-directed, CD3-mediated mechanism of action is not expected to depend on age, disease status, treatment phase, or MRD status.”
[^fc-5]: **UNSUPPORTED** — original: “Expert review notes the infant prediction depends heavily on the lumped additional systemic CL and its assumption that whole-body protein turnover reflects blinatumomab proteolysis.” → correction: “The ontogeny of this parameter is approximately estimated using the whole-body protein turnover rate.”
[^fc-6]: **UNSUPPORTED** — original: “Protein turnover data came from 2–3-week-old and low-birth-weight infants, which may overstate maturation effects at 1–12 months.” → correction: “Specifically, in infants aged 2–3 weeks, the body weight-normalized whole-body protein turnover rate can reach up to 2–3 times that of healthy adults.”
[^fc-7]: **UNSUPPORTED** — original: “Constant CD3 density ignores lymphoid-organ ontogeny and leukemic burden, but TMDD is minor so this matters little.” → correction: “its contribution to blinatumomab's overall systemic CL is predicted to be minimal (eliminating less than 1% of the total dose based on the predictions)”
[^fc-8]: **UNSUPPORTED** — original: “Disease effects such as leukemic CD19 load, inflammation, organ dysfunction and KMT2A-r biology are not represented in the virtual population.” → correction: “The height and weight were simulated using the default method based on United Kingdom growth charts 1996 for height‐age and weight‐age correlation”
[^fc-9]: **CONTRADICTED** — original: “Infant observed Css values are not shown as individual-level comparisons stratified by age or weight.” → correction: “the predicted exposures were compared to observed Css values from subjects aged < 1 year (N = 2) and the referenced populations of pediatric subjects aged 1 to 17 years and adults (Figure 3 ).”
[^fc-10]: **UNSUPPORTED** — original: “The framework transfers well to non-Fc or fragment-based proteins below ~70 kDa given by continuous or frequent IV dosing.” → correction: “Given its relatively small molecular size, which is below the generally considered cutoff for glomerular filtration (~ 67 kDa)”
[^fc-11]: **UNSUPPORTED** — original: “Transfer to Fc-containing mAbs or half-life-extended bispecifics is weaker because of FcRn ontogeny and TMDD.” → correction: “While TMDD represents a major elimination pathway for second‐ and third‐generation T‐cell engaging bispecific molecules, ^{10} its contribution to blinatumomab's overall systemic CL is predicted to be minimal”
[^fc-12]: **UNSUPPORTED** — original: “Extension to neonates or SC dosing in infants would need more ontogeny data, particularly on lymphatic absorption.” → correction: “Neonates aged < 1 month old were not included in the current model predictions because of limited ontogeny information and the rapid physiological changes in this particularly vulnerable population.”
[^fc-13]: **UNSUPPORTED** — original: “An infant of about 4 kg gets roughly 3× adult BW-normalized lymph flow or proteolytic CL, and an infant of about 10 kg roughly 2×.” → correction: “Table 2: 1 month to < 1 year | Lymph flow rate normalized by BW 2.1 < −3.0 | Additional Systemic CL normalized by BW 2.2 < −3.0”
[^fc-14]: **NUMERIC_MISMATCH** — original: “Css under continuous infusion equals infusion rate divided by total CL; 28 μg/day (1.17 μg/h) divided by 2.03 L/h gives about 575 pg/mL, the predicted adult Css.” → correction: “| Adults (≥18 years) (N = 620) | 612 | 575 | 1.1 |”
[^fc-15]: **UNSUPPORTED** — original: “Suggested future directions include global sensitivity analysis, re-estimating ontogeny exponents with the 26-infant data, extension to neonates, SC dosing in infants, direct PBPK vs popPK comparison, disease physiology with PD/QSP, and consortium validation of protein ontogeny functions.” → correction: “Accordingly, the model will be further refined as additional physiological ontogeny data emerge.”
[^fc-16]: **UNSUPPORTED** — original: “The drug suits PBPK because it has linear PK, a ~2 h half-life, continuous infusion and negligible TMDD.” → correction: “Blinatumomab PK profiles are linear over the dose range examined in pediatric and adult subjects with a relatively short terminal elimination half‐life (around 2 hours).”
[^fc-17]: **UNSUPPORTED** — original: “The bottom line recommends tighter-than-twofold criteria, examining bias in the youngest validated group, and propagating ontogeny uncertainty.” → correction: “[flagged / unverified — no source-supported correction available]”

---

## 📊 Figures

![Schematic representation of the workflow of the PBPK model development (a) and the overall structure of the PBPK model (b). PBPK, mechanistic physiologically‐based pharmacokinetic;]({{ site.baseurl }}/assets/digests/2026-12-17-mechanistic-pbpk-modeling-to-overcome-regulatory-hurdles-and-enable-use-of-the/figures/fig_01.png)

![Blinatumomab PBPK model performance in adults and pediatric subjects. Predicted (mean, dark blue solid line, and 5th and 95th prediction percentiles, light blue solid lines) and ob]({{ site.baseurl }}/assets/digests/2026-12-17-mechanistic-pbpk-modeling-to-overcome-regulatory-hurdles-and-enable-use-of-the/figures/fig_02.png)

![Predicted Cssvalues following 15 μg/m2/day from simulations of 1,024 subjects aged 1 month to < 1 year (black filled circles) are presented by body weight (a) and (b), and age (c) ]({{ site.baseurl }}/assets/digests/2026-12-17-mechanistic-pbpk-modeling-to-overcome-regulatory-hurdles-and-enable-use-of-the/figures/fig_03.png)
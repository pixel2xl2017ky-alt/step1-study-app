// Question bank, batch 12. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc94', s:'Biochem & genetics', d:'Biochemistry',
 q:'A research group studies a cultured cell line exposed to a brief heat shock at 42°C. Within 30 minutes, transcription of several genes rises sharply. Their products bind exposed hydrophobic patches on newly made and partly unfolded proteins and use ATP hydrolysis to release and rebind them until they fold correctly. When one of these genes is knocked out, heat-shocked cells accumulate insoluble protein aggregates and many die. Proteins that still fail to fold are tagged with ubiquitin.',
 ask:'Which statement best describes the proteins that rose after the heat shock?',
 c:[
  ['They are molecular chaperones (heat shock proteins such as HSP70 and HSP90) that assist folding and prevent aggregation, and route irreparable proteins to the proteasome', 'Correct. Heat shock proteins are induced by stress through heat shock factor 1. HSP70 binds hydrophobic segments in an ATP-dependent cycle; chaperonins (HSP60) provide a folding chamber; HSP90 stabilizes signaling proteins (a cancer drug target). Proteins that cannot fold are ubiquitinated and degraded by the 26S proteasome. Failure of these systems contributes to aggregate diseases (Alzheimer, Parkinson, Huntington, α1-antitrypsin deficiency).'],
  ['They are kinases that phosphorylate misfolded proteins for lysosomal uptake', 'Not the function.'],
  ['They are DNA repair enzymes induced by heat', 'They act on proteins.'],
  ['They are proteases that cleave proinsulin', 'Prohormone convertases process peptides.'],
  ['They are histone acetyltransferases that unwind chromatin', 'Not protein-folding factors.'],
  ['They are signal recognition particles that send proteins to the ER', 'SRP binds signal sequences on ribosomes.']
 ], a:0,
 k:'Chaperones (HSP70, HSP90, HSP60 chaperonins): ATP-dependent folding, stress-induced (HSF1); failures → ubiquitin-proteasome or aggregate diseases.'
},
{
 id:'bc95', s:'Biochem & genetics', d:'Genetics',
 q:'A 3-year-old boy has global developmental delay, hypotonia, a small head and unusual facial features. Karyotype at the 550-band level is normal. Fragile X testing is negative. Chromosomal microarray shows a 1.4-Mb loss on one copy of chromosome 7q11.23. His parents have normal microarrays.',
 ask:'Why did the microarray find an abnormality that the karyotype missed?',
 c:[
  ['Microarray compares the amount of DNA at thousands of probes, detecting copy number losses or gains far smaller than the 5–10 Mb limit of a banded karyotype', 'Correct. Chromosomal microarray (array CGH or SNP array) detects submicroscopic deletions and duplications (copy number variants), the first-tier test for unexplained developmental delay, autism or multiple anomalies. It cannot detect balanced translocations or inversions, and it misses point mutations. A 7q11.23 deletion is Williams syndrome (elastin; supravalvular aortic stenosis, hypercalcemia, friendly personality). SNP arrays also detect uniparental disomy and consanguinity.'],
  ['Microarray detects trinucleotide repeat expansions', 'Repeat expansions need PCR/Southern blot.'],
  ['Microarray detects balanced translocations', 'Balanced rearrangements do not change copy number.'],
  ['Microarray measures methylation patterns only', 'Methylation needs special assays.'],
  ['Karyotype cannot detect any deletions', 'It detects large ones.'],
  ['Microarray sequences each base pair of every gene', 'That is exome or genome sequencing.']
 ], a:0,
 k:'Chromosomal microarray: detects CNVs (submicroscopic deletions/duplications); first-tier for DD/autism; misses balanced rearrangements and point mutations.'
},
{
 id:'bc96', s:'Biochem & genetics', d:'Biochemistry',
 q:'In a metabolic ward study, healthy volunteers fast completely (water only) under supervision. Blood is sampled at intervals. At 12 hours, most blood glucose comes from liver glycogen. By 48 hours liver glycogen is depleted, and urinary nitrogen excretion is high. By day 21, urinary nitrogen has fallen to about a third of its day-3 value, plasma β-hydroxybutyrate is around 6 mmol/L, and blood glucose is stable at about 65 mg/dL.',
 ask:'Which adaptation explains the fall in urinary nitrogen in prolonged starvation?',
 c:[
  ['The kidneys stop filtering urea', 'Urea production falls.'],
  ['The brain switches to using ketone bodies for most of its energy, reducing the need for gluconeogenesis from muscle amino acids', 'Correct. Starvation phases: 0–24 h glycogenolysis; 1–3 days gluconeogenesis from amino acids (muscle protein), lactate and glycerol (high nitrogen loss); after several days, ketone bodies from fatty acids supply most brain energy, sparing protein. RBCs still need glucose (no mitochondria). Eventually protein breakdown resumes and death follows from organ failure.'],
  ['Liver glycogen is resynthesized', 'Glycogen is depleted.'],
  ['Red blood cells begin to use fatty acids', 'RBCs lack mitochondria and cannot oxidize fat or ketones.'],
  ['Insulin rises and suppresses lipolysis', 'Insulin is low.'],
  ['Muscle protein breakdown increases to supply glucose', 'Protein breakdown decreases.']
 ], a:1,
 k:'Starvation: glycogen (≤24 h) → gluconeogenesis from protein (days 1–3) → ketones fuel brain, protein sparing (weeks); RBCs need glucose.'
},
{
 id:'bc97', s:'Biochem & genetics', d:'Genetics',
 q:'A 7-year-old girl has had progressive weakness, seizures and hearing loss with no diagnosis after a normal microarray, normal karyotype and a negative targeted gene panel. Trio whole-exome sequencing (child and both parents) is done. It finds a heterozygous missense variant in a mitochondrial transport gene that is absent in both parents (confirmed parentage) and predicted to be damaging.',
 ask:'Which statement about this test is correct?',
 c:[
  ['It reliably detects trinucleotide repeat expansions', 'Short-read sequencing misses most expansions.'],
  ['It sequences every base of the genome including introns', 'That is whole-genome sequencing.'],
  ['It only detects chromosomal deletions larger than 5 Mb', 'That describes karyotype.'],
  ['It sequences the protein-coding regions of nearly all genes, and testing both parents helps identify de novo variants and determine inheritance', 'Correct. Whole-exome sequencing covers exons (~1–2% of the genome, where most known disease-causing variants are). Trio analysis filters variants by inheritance (de novo, compound heterozygous, homozygous). Limitations: misses deep intronic and regulatory variants, large structural variants, repeat expansions and often mitochondrial DNA. Results include variants of uncertain significance and incidental findings that need counseling.'],
  ['De novo variants are not pathogenic', 'De novo variants are a common cause of severe childhood disease.'],
  ['It does not generate incidental findings', 'It can find unrelated medically important variants.']
 ], a:3,
 k:'Whole-exome sequencing: coding regions; trio analysis finds de novo variants; misses noncoding, repeat expansions, large SVs; VUS and incidental findings.'
},
{
 id:'bc98', s:'Biochem & genetics', d:'Biochemistry',
 q:'A researcher studies isolated rat hepatocytes. After a high-carbohydrate meal is simulated by adding insulin and glucose, the phosphorylation state of several enzymes changes. Insulin activates protein phosphatase 1 and phosphodiesterase (lowering cAMP), while glucagon in a separate experiment raises cAMP and activates protein kinase A.',
 ask:'Which enzyme is activated in hepatocytes by insulin through dephosphorylation?',
 c:[
  ['Hormone-sensitive lipase', 'Activated by phosphorylation; inhibited by insulin.'],
  ['Fructose-2,6-bisphosphatase', 'The phosphatase domain is active when phosphorylated (fasting).'],
  ['Phosphorylase kinase', 'Activated by phosphorylation.'],
  ['Glycogen phosphorylase', 'Activated by phosphorylation (fasting).'],
  ['Phosphoenolpyruvate carboxykinase', 'Regulated by transcription; glucagon raises it.'],
  ['Glycogen synthase', 'Correct. Insulin lowers cAMP and activates phosphatases, so many enzymes become dephosphorylated. Dephosphorylated forms active in the fed state: glycogen synthase, pyruvate kinase (liver), PFK-2 kinase domain (↑fructose-2,6-bisphosphate, stimulating glycolysis), acetyl-CoA carboxylase, pyruvate dehydrogenase, HMG-CoA reductase. Glucagon/PKA phosphorylation activates glycogen phosphorylase, phosphorylase kinase, FBPase-2 and hormone-sensitive lipase.']
 ], a:5,
 k:'Insulin → dephosphorylation activates glycogen synthase, PK, PFK-2, ACC, PDH, HMG-CoA reductase; glucagon (PKA) activates phosphorylase, HSL, FBPase-2.'
},
{
 id:'bc99', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 14-month-old girl has coarse facial features, gum overgrowth, restricted joint movement and severe developmental delay. She had hip dislocation at birth. Her urine has no increase in glycosaminoglycans. Plasma levels of several lysosomal enzymes (β-hexosaminidase, iduronate sulfatase, arylsulfatase A) are 10–20 times normal, while those enzymes are deficient inside her cultured fibroblasts. Fibroblasts contain many inclusion-filled lysosomes.',
 ask:'Which defect explains the enzyme distribution?',
 c:[
  ['Absence of peroxisomal import', 'That is Zellweger syndrome.'],
  ['Failure to add mannose-6-phosphate to lysosomal enzymes in the Golgi, so they are secreted instead of being delivered to lysosomes', 'Correct. I-cell disease (mucolipidosis II): AR deficiency of N-acetylglucosamine-1-phosphotransferase in the cis-Golgi. Without mannose-6-phosphate tags, enzymes are not recognized by M6P receptors and are secreted, so plasma levels are high while cells are deficient. Features: coarse facies, gingival hyperplasia, clouded corneas, restricted joints, skeletal abnormalities, death in childhood.'],
  ['Defective signal sequence for ER entry', 'Enzymes still reach the Golgi and are secreted.'],
  ['Deficiency of a single lysosomal enzyme from a point mutation', 'Many enzymes are affected.'],
  ['Defective proteasome degradation', 'Not lysosomal.'],
  ['Defective lysosomal acidification', 'Enzymes would be in lysosomes.']
 ], a:1,
 k:'I-cell disease: no mannose-6-phosphate tag (Golgi phosphotransferase) → lysosomal enzymes secreted (high in plasma); coarse facies, gingival hyperplasia, joint restriction.'
},
{
 id:'bc100', s:'Biochem & genetics', d:'Biochemistry',
 q:'In an experiment, mice are either fed a high-carbohydrate meal or fasted for 18 hours, and liver tissue is analyzed. In fed livers, malonyl-CoA is high and fatty acid oxidation is low. In fasted livers, malonyl-CoA is low, fatty acid oxidation and ketone production are high, and gluconeogenesis is active.',
 ask:'How does malonyl-CoA coordinate fat synthesis and oxidation?',
 c:[
  ['Malonyl-CoA inhibits glycogen synthase', 'Not its role.'],
  ['Malonyl-CoA is made in mitochondria during fasting', 'It is cytoplasmic and made in the fed state.'],
  ['Malonyl-CoA activates CPT-I in the fed state', 'It inhibits CPT-I.'],
  ['Malonyl-CoA is the direct precursor of ketone bodies', 'Ketones come from acetyl-CoA via HMG-CoA.'],
  ['Malonyl-CoA inhibits HMG-CoA synthase in the fed state', 'Not the main control.'],
  ['Malonyl-CoA, made by acetyl-CoA carboxylase in the fed state, inhibits carnitine palmitoyltransferase I, preventing newly made fatty acids from entering mitochondria for oxidation', 'Correct. In the fed state, insulin activates ACC (dephosphorylated, citrate-stimulated) → malonyl-CoA for fatty acid synthesis, which also inhibits CPT-I, blocking β-oxidation. Fasting (glucagon, AMPK) phosphorylates and inactivates ACC, so malonyl-CoA falls, CPT-I is active, β-oxidation produces acetyl-CoA for ketogenesis, and ATP/acetyl-CoA support gluconeogenesis (acetyl-CoA activates pyruvate carboxylase).']
 ], a:5,
 k:'Fed liver: ACC → malonyl-CoA → fatty acid synthesis and CPT-I inhibition; fasting: ↓malonyl-CoA → β-oxidation, ketogenesis, gluconeogenesis.'
},
{
 id:'bs93', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized trial of a new heart failure drug in 4,200 patients finds no significant difference in the primary outcome (HR 0.96, 95% CI 0.85–1.08). The authors then analyze 24 subgroups (by age, sex, region, diabetes, kidney function and others). In women over 75 with diabetes (n = 210), the drug appears to reduce events (HR 0.55, p = 0.03). This subgroup was not prespecified, and the test for interaction was not reported. A pharmaceutical press release highlights the subgroup finding.',
 ask:'What is the best interpretation of the subgroup result?',
 c:[
  ['The overall trial result should be ignored', 'The primary analysis remains the main result.'],
  ['It is likely a chance finding from multiple comparisons and should be treated only as a hypothesis to test in a new trial', 'Correct. With 24 subgroups at α = 0.05, about one false-positive is expected by chance. Subgroup claims are credible only if prespecified with a biologic rationale, few in number, supported by a significant interaction test, consistent across studies, and replicated. Small subgroups also give unstable estimates.'],
  ['It proves the drug works in older diabetic women', 'Not credible without prespecification and replication.'],
  ['The subgroup p-value of 0.03 has a 3% chance of being a false positive', 'Multiple testing inflates the false-positive rate.'],
  ['Randomization ensures that subgroup results are unbiased and reliable', 'Subgroups have low power and multiplicity problems.'],
  ['The result shows confounding by age', 'The issue is multiple comparisons.']
 ], a:1,
 k:'Subgroup analyses: multiple comparisons → false positives; credible only if prespecified, few, interaction test significant, biologically plausible, replicated.'
},
{
 id:'bs94', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A trial of a new antiplatelet drug uses a primary composite endpoint of cardiovascular death, myocardial infarction, stroke or urgent revascularization. The composite is reduced from 12.0% to 10.2% (p = 0.01). The components show:',
 ex:[{t:'table',title:'Primary composite and components',head:['Event','Control (%)','Drug (%)'],rows:[['CV death','3.1','3.0'],['MI','4.0','3.8'],['Stroke','1.9','2.0'],['Urgent revascularization','3.0','1.4'],['Composite','12.0','10.2']]}],
 ask:'What is the most accurate interpretation?',
 c:[
  ['The p-value shows the drug reduces strokes', 'Stroke was unchanged.'],
  ['The benefit is driven mainly by the least severe component (urgent revascularization), with no clear effect on death, MI or stroke', 'Correct. Composite endpoints increase event rates and power, but they can mislead when components differ in importance and the effect is driven by softer, less important outcomes. Report and examine each component; components should be of similar importance and affected in the same direction.'],
  ['The drug reduces all four outcomes equally', 'Only revascularization changed meaningfully.'],
  ['Composite endpoints are inherently biased toward benefit', 'They can be appropriate when components are similar in importance.'],
  ['The drug reduces cardiovascular death', 'CV death is nearly unchanged.'],
  ['The trial is invalid because it used a composite endpoint', 'Composites are valid but need careful interpretation.']
 ], a:1,
 k:'Composite endpoints: more power, but check components; benefit may be driven by soft/less important outcomes.'
},
{
 id:'bs95', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A new diabetes drug lowers hemoglobin A1c by 1.2 percentage points more than placebo over 6 months and is approved based on this result. A later 5-year outcomes trial finds that the drug does not reduce myocardial infarction, stroke or cardiovascular death, and it slightly increases heart failure hospitalizations. A similar story occurred with an antiarrhythmic that suppressed premature ventricular beats but increased mortality.',
 ask:'What concept do these examples illustrate?',
 c:[
  ['Regression to the mean', 'Extreme values drifting toward average.'],
  ['Loss to follow-up', 'Not described.'],
  ['A surrogate endpoint (a lab value or physiologic marker) may change without improving, or while worsening, clinically meaningful outcomes', 'Correct. Surrogate endpoints (A1c, LDL, blood pressure, PVC counts, tumor shrinkage, CD4) are faster and cheaper to measure but are valid only if the treatment effect on the surrogate reliably predicts its effect on hard outcomes. CAST (flecainide/encainide) suppressed PVCs but raised mortality.'],
  ['Lead-time bias', 'That relates to screening and survival.'],
  ['Type I error in the outcomes trial', 'The finding illustrates surrogate failure.'],
  ['Confounding by indication', 'Observational bias.']
 ], a:2,
 k:'Surrogate endpoints (A1c, LDL, PVCs) may not predict hard outcomes (CAST); verify with clinical outcome trials.'
},
{
 id:'bs96', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A trial compares a new oral anticoagulant with warfarin for stroke prevention in atrial fibrillation. The goal is to show the new drug is "not unacceptably worse" while being easier to use. The prespecified noninferiority margin is a hazard ratio of 1.38. The result for stroke or systemic embolism is HR 0.88 (95% CI 0.75–1.03).',
 ask:'What is the correct conclusion?',
 c:[
  ['The new drug is inferior because the HR is not significant', 'Noninferiority is judged against the margin.'],
  ['The new drug is superior to warfarin', 'The CI includes 1.'],
  ['The new drug is noninferior because the upper limit of the confidence interval (1.03) is below the margin of 1.38, but superiority is not shown because the interval includes 1', 'Correct. Noninferiority is shown when the entire CI lies on the favorable side of the prespecified margin. Superiority requires the CI to exclude 1 (upper limit <1). Per-protocol analysis is also examined in noninferiority trials because intention-to-treat can bias toward no difference.'],
  ['No conclusion is possible without a placebo arm', 'Noninferiority uses an active comparator.'],
  ['The new drug is noninferior only if the point estimate is below 1', 'The CI must exclude the margin.'],
  ['The margin should be chosen after seeing the results', 'It must be prespecified.']
 ], a:2,
 k:'Noninferiority: upper CI limit below prespecified margin; superiority needs CI to exclude 1; check per-protocol too.'
},
{
 id:'bs97', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A study of a hospital\'s heart surgery program reports that patients who survived to discharge had excellent 5-year quality of life. A reporter concludes that the operation reliably restores good health. Another study analyzes only companies that still exist after 20 years to identify "habits of successful firms." A third compares long-lived physicians with others but includes only physicians alive at the start of the analysis, 30 years after training.',
 ask:'Which bias do these examples share?',
 c:[
  ['Recall bias', 'Relates to memory of exposures.'],
  ['Measurement bias', 'Systematic measurement error.'],
  ['Confounding', 'Third variable associated with exposure and outcome.'],
  ['Survivorship bias: analyzing only those who survived a selection process, ignoring those who did not', 'Correct. Survivorship bias is a type of selection bias: excluding those who died or dropped out distorts conclusions. A related problem is immortal time bias, where people must survive a period to be classified as exposed, falsely favoring the exposure.'],
  ['Lead-time bias', 'Related to early detection.'],
  ['Observer bias', 'Relates to knowledge of exposure by assessors.']
 ], a:3,
 k:'Survivorship bias: analyzing only survivors distorts results; related immortal time bias.'
},
{
 id:'bs98', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A clinic screens 1,000 adults and enrolls the 120 with the highest blood pressure readings (mean 168/98 mm Hg) in an uncontrolled study of a relaxation app. One month later, without any medication change, their mean blood pressure is 154/91 mm Hg. The authors conclude that the app lowers blood pressure by 14 mm Hg.',
 ask:'Which phenomenon most likely explains much of the drop?',
 c:[
  ['Regression to the mean: people selected for extreme values tend to have less extreme values on remeasurement because of random variation', 'Correct. Blood pressure varies; those selected for high single readings will on average measure lower next time, even without treatment. A randomized control group (which would regress similarly) and multiple baseline measurements protect against this.'],
  ['Publication bias', 'Not relevant to a single study result.'],
  ['Confounding by age', 'Not shown.'],
  ['Lead-time bias', 'Relates to screening.'],
  ['Effect modification by sex', 'Not described.'],
  ['The Hawthorne effect', 'Behavior change from being observed can contribute but the selection explains the classic drop.']
 ], a:0,
 k:'Regression to the mean: extreme selected values move toward average on retest; need a control group and repeated baselines.'
},
{
 id:'bs99', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 58-year-old man has a pretest probability of 20% for deep vein thrombosis based on clinical score. A D-dimer test has sensitivity 95% and specificity 50% for DVT. His D-dimer is positive.',
 ask:'What is his approximate post-test probability of DVT?',
 c:[
  ['About 32%', 'Correct. Positive likelihood ratio = sensitivity / (1 − specificity) = 0.95 / 0.50 = 1.9. Pretest odds = 0.20/0.80 = 0.25. Post-test odds = 0.25 × 1.9 = 0.475. Post-test probability = 0.475 / 1.475 ≈ 32%. A negative D-dimer (LR− = 0.05/0.50 = 0.1) would lower probability to about 2.4%, which is why D-dimer is useful to rule out DVT in low-risk patients.'],
  ['About 50%', 'Not calculated correctly.'],
  ['About 95%', 'That is sensitivity, not post-test probability.'],
  ['About 10%', 'A positive test raises probability.'],
  ['About 20%', 'That is the pretest probability.'],
  ['About 65%', 'Too high for LR+ 1.9.']
 ], a:0,
 k:'LR+ = sens/(1−spec); LR− = (1−sens)/spec; post-test odds = pretest odds × LR; probability = odds/(1+odds).'
},
{
 id:'bs100', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Researchers want to test whether a hand-hygiene education program reduces respiratory infections in elementary school students. Because children in the same class share teachers, routines and air, they randomize 60 schools (not individual children) to the program or usual practice. Infection rates are compared between arms.',
 ask:'Which statement about this design is correct?',
 c:[
  ['This design needs fewer participants than individual randomization', 'It needs more.'],
  ['Each child is an independent unit, so standard tests apply', 'Children within a school are correlated.'],
  ['This is a cluster randomized trial; outcomes within a cluster are correlated, so the analysis must account for clustering and more participants are needed than in individually randomized trials', 'Correct. Cluster randomization prevents contamination when an intervention is delivered at group level. The intracluster correlation coefficient (ICC) inflates the needed sample size (design effect = 1 + (m−1) × ICC). Analysis uses methods such as mixed models or generalized estimating equations.'],
  ['Cluster randomization eliminates the need for consent', 'Ethical review and consent are still needed in some form.'],
  ['This is a case-control study', 'It is experimental.'],
  ['This is a crossover trial', 'Each school receives only one condition.']
 ], a:2,
 k:'Cluster randomized trial: randomize groups to avoid contamination; ICC inflates sample size (design effect); analyze with clustering methods.'
},
{
 id:'bs101', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Researchers want to know whether heavy physical exertion can trigger myocardial infarction. They interview 1,200 patients with MI about their activity in the hour before symptoms and compare it with the same patients\' usual frequency of heavy exertion over the previous year. Each patient serves as his or her own control.',
 ask:'Which design is this, and what is its main advantage?',
 c:[
  ['A prospective cohort study', 'Cases are selected by outcome.'],
  ['A nested case-control study with matched outside controls', 'Controls are the cases themselves.'],
  ['A case-crossover design, which controls for stable patient characteristics because each case is compared with himself or herself at other times', 'Correct. Case-crossover designs study transient exposures with acute effects (exertion, anger, alcohol, air pollution). Comparing hazard periods with control periods in the same person removes confounding by fixed traits (genetics, sex, chronic disease). Weaknesses: recall bias and time-varying confounding.'],
  ['A cross-sectional study', 'It includes time sequence.'],
  ['An ecologic study', 'Uses individual data.'],
  ['A crossover trial with randomized exposure', 'Exposure is not assigned.']
 ], a:2,
 k:'Case-crossover: cases as own controls for transient exposures with acute effects; removes fixed confounders; recall bias risk.'
},
{
 id:'bs102', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A large trial of a new sepsis drug plans to enroll 6,000 patients. An independent data and safety monitoring board reviews unblinded results after 2,000 and 4,000 patients, using a prespecified boundary that requires p <0.001 at the first look to stop for benefit. At the first look, mortality is 22% vs 26% (p = 0.02). The sponsor asks the board to stop the trial early and announce success.',
 ask:'What should the board do?',
 c:[
  ['Stop the trial and declare success because p <0.05', 'The prespecified boundary was p <0.001.'],
  ['Unblind the investigators to let them decide', 'Unblinding would bias the trial.'],
  ['Continue the trial, because the result does not cross the strict prespecified boundary and early stopping on modest results tends to overestimate benefit', 'Correct. Repeated interim analyses inflate type I error, so group sequential designs use strict early boundaries (e.g., O\'Brien-Fleming). Trials stopped early for benefit often overestimate effects. Independent DSMBs protect participants and trial integrity; they can stop for clear benefit, harm or futility per prespecified rules.'],
  ['Stop the trial for futility', 'The trend favors the drug.'],
  ['Change the primary endpoint to one that is significant', 'Outcome switching is improper.'],
  ['Follow the sponsor request because it funds the trial', 'DSMBs are independent.']
 ], a:2,
 k:'Interim analyses: strict prespecified stopping boundaries (O\'Brien-Fleming) control type I error; independent DSMB; early stops overestimate benefit.'
},
{
 id:'cv156', s:'Cardiovascular', d:'Pharmacology',
 q:'A 71-year-old man has taken an antiarrhythmic for 2 years for recurrent atrial fibrillation after failed rate control. He now has 3 months of progressive dyspnea and dry cough, weight loss, heat intolerance and palpitations. His skin has a blue-gray tint on sun-exposed areas. Chest CT shows bilateral reticular opacities with high-attenuation areas in the lungs and liver. Eye exam shows corneal microdeposits.',
 labs:[['TSH','<0.01 mU/L'],['Free T4','3.6 ng/dL'],['ALT','112 U/L'],['DLCO','48% of predicted'],['ECG','QTc 510 ms, sinus bradycardia 52/min']],
 ask:'Which feature of the drug explains its wide range of organ toxicities?',
 c:[
  ['It is cleared unchanged by the kidney', 'It is hepatically metabolized.'],
  ['It is highly lipophilic and iodine-rich with a very long half-life, so it accumulates in tissues such as lung, liver, thyroid, skin and cornea', 'Correct. Amiodarone (class III, but with class I, II and IV effects) has a half-life of weeks to months and is ~37% iodine by weight. Toxicities: pulmonary fibrosis, hepatotoxicity, hypo- or hyperthyroidism (iodine load, thyroiditis), blue-gray skin and photosensitivity, corneal deposits, optic neuropathy, bradycardia and QT prolongation (torsades is uncommon). Monitor PFTs, LFTs and TFTs. It inhibits CYP enzymes (↑warfarin, digoxin).'],
  ['It binds digoxin in the plasma', 'It raises digoxin levels via P-gp inhibition.'],
  ['It is a strong CYP450 inducer', 'It is an inhibitor.'],
  ['It blocks only sodium channels in fast tissue', 'It blocks K⁺, Na⁺, Ca²⁺ channels and β receptors.'],
  ['It is a short-acting drug that must be given continuously IV', 'It is long-acting.']
 ], a:1,
 k:'Amiodarone: lipophilic, iodine-rich, long half-life → lung fibrosis, liver injury, hypo/hyperthyroid, blue-gray skin, corneal deposits; CYP/P-gp inhibitor.'
},
{
 id:'cv157', s:'Cardiovascular', d:'Microbiology',
 q:'A 46-year-old man who has been homeless for 3 years has had fever, night sweats and weight loss for 2 months. He has body lice. Exam shows a new diastolic murmur at the left sternal border, splinter hemorrhages and splenomegaly. Three sets of blood cultures show no growth after 5 days. Echocardiogram shows a large aortic valve vegetation. Serology shows very high antibody titers to an organism transmitted by body lice.',
 ask:'Which organism is most likely?',
 c:[
  ['Borrelia recurrentis', 'Louse-borne relapsing fever.'],
  ['Bartonella quintana', 'Correct. Bartonella quintana (trench fever) is transmitted by body lice in homeless or alcohol-using people; it is a leading cause of culture-negative endocarditis (with Coxiella burnetii). Diagnose by serology or PCR of valve tissue. Bartonella henselae causes cat scratch disease and bacillary angiomatosis. Treat with doxycycline plus gentamicin (or rifampin), often valve surgery.'],
  ['Staphylococcus aureus', 'Grows readily; IV drug use.'],
  ['Streptococcus viridans', 'Grows in blood cultures; dental source.'],
  ['Rickettsia prowazekii', 'Epidemic typhus from lice, but causes rash and vasculitis, not endocarditis.'],
  ['Enterococcus faecalis', 'Grows in culture; GU/GI source.']
 ], a:1,
 k:'Culture-negative endocarditis: Bartonella quintana (body lice, homeless), Coxiella; serology/PCR; doxycycline + gentamicin.'
},
{
 id:'cv158', s:'Cardiovascular', d:'Pharmacology',
 q:'A 66-year-old man with stable coronary disease has angina when walking two blocks despite maximal doses of a β-blocker and a long-acting nitrate. His heart rate is 56/min and BP 104/62 mm Hg, so further rate or BP lowering is not possible. A drug is added that reduces angina without changing heart rate or blood pressure. ECG later shows a QTc increase of 8 ms.',
 ask:'What is the mechanism of the added drug?',
 c:[
  ['It blocks β1 receptors', 'Would lower HR.'],
  ['It inhibits the funny current (If) in the SA node', 'Ivabradine lowers HR.'],
  ['It donates nitric oxide', 'Would lower BP.'],
  ['It activates potassium channels', 'Nicorandil, not this drug.'],
  ['It inhibits the late inward sodium current in ischemic myocytes, reducing sodium and then calcium overload and diastolic wall tension', 'Correct. Ranolazine blocks the late Na⁺ current, so less Na⁺ enters ischemic cells, less Ca²⁺ loads via the Na⁺/Ca²⁺ exchanger, diastolic relaxation improves and oxygen demand falls, without changing HR or BP. Mild QT prolongation; metabolized by CYP3A4 (avoid strong inhibitors). Used for chronic stable angina.'],
  ['It blocks L-type calcium channels in vascular smooth muscle', 'Would lower BP.']
 ], a:4,
 k:'Ranolazine: late Na⁺ current inhibitor → ↓Ca²⁺ overload in ischemia; no HR/BP effect; mild QT prolongation; CYP3A4.'
},
{
 id:'cv159', s:'Cardiovascular', d:'Pathology',
 q:'A 68-year-old man who has smoked 1 pack a day for 50 years has cramping pain in both calves after walking 2 blocks that resolves within 5 minutes of rest. He has diabetes and hyperlipidemia. Exam shows shiny hairless skin on the lower legs, thick toenails and weak dorsalis pedis pulses. The ankle-brachial index is 0.62 on the right and 0.70 on the left.',
 ask:'Besides smoking cessation, exercise, a statin and antiplatelet therapy, which drug can improve his walking distance, and how?',
 c:[
  ['Warfarin alone, which prevents atherosclerosis', 'Not indicated.'],
  ['Hydrochlorothiazide, which lowers blood viscosity', 'Not used for claudication.'],
  ['Propranolol, which reduces cardiac output', 'Does not improve claudication.'],
  ['Cilostazol, which inhibits phosphodiesterase-3, raising cAMP to cause vasodilation and inhibit platelet aggregation', 'Correct. Peripheral artery disease: atherosclerosis of leg arteries; intermittent claudication reproducibly brought on by exercise and relieved by rest. ABI <0.9 diagnoses PAD (≤0.4 critical limb ischemia; >1.3 noncompressible calcified vessels). Cilostazol (PDE-3 inhibitor) improves walking distance; it is contraindicated in heart failure. Supervised exercise is very effective.'],
  ['Pentoxifylline as a potent vasodilator', 'Less effective; it improves RBC deformability.'],
  ['Nitroglycerin, which dilates leg arteries most', 'Not effective for claudication.']
 ], a:3,
 k:'PAD: claudication, ABI <0.9; risk smoking, diabetes; cilostazol (PDE-3 inhibitor, avoid in HF), exercise, statin, antiplatelet.'
},
{
 id:'cv160', s:'Cardiovascular', d:'Pharmacology',
 q:'A 57-year-old man takes low-dose aspirin after a myocardial infarction. He asks why one small pill a day works even though aspirin is cleared from the blood within about 20 minutes. Platelet function tests show that thromboxane A2 production remains suppressed for 7–10 days after a single dose. In contrast, an NSAID he takes for back pain suppresses thromboxane only for hours.',
 ask:'What explains the prolonged antiplatelet effect?',
 c:[
  ['Aspirin reversibly inhibits COX-2 only', 'It irreversibly acetylates both.'],
  ['Aspirin inhibits GPIIb/IIIa', 'That is abciximab, eptifibatide.'],
  ['Aspirin irreversibly acetylates COX-1 in platelets, which lack nuclei and cannot make new enzyme for their 7–10 day lifespan', 'Correct. Aspirin acetylates a serine in COX-1 (and COX-2), permanently blocking thromboxane A2 synthesis in anucleate platelets. Endothelial cells can make new COX, so prostacyclin recovers. Other NSAIDs (ibuprofen) inhibit reversibly; taking ibuprofen before aspirin can block aspirin access. Adverse effects: GI bleeding, Reye syndrome in children, aspirin-exacerbated respiratory disease, tinnitus at high doses.'],
  ['Aspirin is stored in platelet granules', 'Not the mechanism.'],
  ['Aspirin blocks P2Y12 ADP receptors', 'That is clopidogrel.'],
  ['Aspirin has a very long plasma half-life', 'Plasma half-life is short.']
 ], a:2,
 k:'Aspirin: irreversible COX acetylation; platelets (anucleate) lose TXA2 for 7–10 days; ibuprofen first can block it; GI bleed, Reye, AERD.'
},
{
 id:'cv161', s:'Cardiovascular', d:'Biochemistry',
 q:'A 2-year-old boy has had fatty, foul-smelling stools and poor weight gain since infancy. He now has an unsteady gait and decreased reflexes. Blood smear shows many red cells with irregular spiky projections. Intestinal biopsy shows enterocytes filled with lipid droplets.',
 labs:[['Total cholesterol','28 mg/dL'],['Triglycerides','12 mg/dL'],['Apo B','undetectable'],['Vitamin E','very low'],['Vitamin A','low']],
 ask:'Which protein is defective?',
 c:[
  ['ABCA1', 'Tangier disease: low HDL, orange tonsils.'],
  ['LDL receptor', 'Causes very high LDL.'],
  ['Pancreatic lipase', 'Fat maldigestion without acanthocytes or absent apoB.'],
  ['Apolipoprotein E', 'Dysbetalipoproteinemia with high remnants.'],
  ['Microsomal triglyceride transfer protein, which loads lipids onto apoB to form chylomicrons and VLDL', 'Correct. Abetalipoproteinemia (AR, MTP mutation): no apoB-containing lipoproteins (chylomicrons, VLDL, LDL). Fat malabsorption, steatorrhea, lipid-laden enterocytes, acanthocytes, very low lipids and fat-soluble vitamin deficiency. Vitamin E deficiency causes spinocerebellar degeneration and retinitis pigmentosa. Treat with low-fat diet and high-dose vitamin E and A.'],
  ['Lipoprotein lipase', 'Causes very high triglycerides.']
 ], a:4,
 k:'Abetalipoproteinemia: MTP defect → no apoB lipoproteins; steatorrhea, acanthocytes, vitamin E deficiency (ataxia, retinopathy).'
},
{
 id:'cv162', s:'Cardiovascular', d:'Pharmacology',
 q:'Three ICU patients are in shock. Patient 1 has septic shock from pneumonia with warm extremities and low systemic vascular resistance. Patient 2 has cardiogenic shock after a large anterior MI with cold extremities, high wedge pressure and low cardiac output, BP 92/60 mm Hg. Patient 3 has anaphylaxis after a bee sting.',
 ask:'Which pairing of drug and receptor effect fits these patients?',
 c:[
  ['Diphenhydramine alone for patient 3', 'Epinephrine is first-line.'],
  ['Dobutamine for patient 1', 'Dobutamine may worsen vasodilation.'],
  ['Phenylephrine (pure α1) for patient 2', 'Raises afterload, lowers cardiac output.'],
  ['Isoproterenol for patient 3', 'Causes hypotension (β2).'],
  ['Norepinephrine (mainly α1 with some β1) for patient 1, dobutamine (mainly β1 inotropy) for patient 2, epinephrine (α1, β1, β2) for patient 3', 'Correct. Septic shock: norepinephrine first-line to raise SVR. Cardiogenic shock with adequate BP: dobutamine increases contractility (β1 > β2, lowers afterload slightly); add norepinephrine if hypotensive. Anaphylaxis: IM epinephrine (α1 vasoconstriction, β1 inotropy, β2 bronchodilation and mast cell stabilization). Dopamine is dose-dependent (D1, β1, then α1) and more arrhythmogenic.'],
  ['Epinephrine for patient 1 first-line', 'Norepinephrine is first-line.']
 ], a:4,
 k:'Shock pressors: septic → norepinephrine; cardiogenic → dobutamine (± NE); anaphylaxis → IM epinephrine; phenylephrine pure α1.'
},
{
 id:'cv163', s:'Cardiovascular', d:'Pharmacology',
 q:'A 52-year-old Black woman started a drug for hypertension and diabetic kidney disease 6 weeks ago. She now has a persistent dry, tickling cough without fever or sputum. Today she has sudden swelling of her lips and tongue without hives or itching. BP is 138/84 mm Hg. Oxygen saturation is 97%. Tryptase is normal and C4 is normal.',
 ask:'What mechanism explains both side effects?',
 c:[
  ['Increased angiotensin II', 'ACE inhibitors lower angiotensin II.'],
  ['Direct histamine release', 'Not the mechanism.'],
  ['Inhibition of the enzyme that breaks down bradykinin, causing bradykinin accumulation', 'Correct. ACE (kininase II) degrades bradykinin. ACE inhibitors raise bradykinin (and substance P), causing dry cough (~10%) and angioedema (higher in Black patients); angioedema is not histamine-mediated, so antihistamines and epinephrine help little; icatibant or FFP may help. Switch to an ARB (low cross-reactivity). Never rechallenge after angioedema. Other effects: hyperkalemia, AKI in renal artery stenosis, teratogenicity.'],
  ['IgE-mediated mast cell degranulation', 'Tryptase is normal and no urticaria.'],
  ['Increased aldosterone', 'Aldosterone falls.'],
  ['C1 esterase inhibitor deficiency', 'C4 is normal.']
 ], a:2,
 k:'ACE inhibitor cough and angioedema: ↑bradykinin (ACE = kininase II); not histamine; switch to ARB; never rechallenge after angioedema.'
},
{
 id:'cv164', s:'Cardiovascular', d:'Physiology',
 q:'A 26-year-old woman has sudden palpitations that start and stop abruptly. ECG shows a narrow-complex regular tachycardia at 186/min with no visible P waves before the QRS; small retrograde P waves appear just after the QRS (pseudo-R\' in V1). Vagal maneuvers fail. A rapid IV bolus of a drug restores sinus rhythm within seconds, and she briefly feels chest tightness and flushing.',
 ask:'Which mechanism explains the arrhythmia and its termination?',
 c:[
  ['Multifocal atrial tachycardia', 'Irregular with ≥3 P-wave shapes.'],
  ['Reentry using fast and slow pathways within the AV node, terminated by a drug that transiently blocks AV nodal conduction by activating A1 receptors and potassium channels', 'Correct. AV nodal reentrant tachycardia (most common paroxysmal SVT): typical form goes down the slow pathway and up the fast pathway, so atria and ventricles activate almost simultaneously. Adenosine (A1, Gi → ↑K⁺ current, ↓cAMP) blocks AV nodal conduction for seconds; side effects: flushing, chest discomfort, dyspnea, brief asystole. Theophylline/caffeine blunt it; dipyridamole increases it. Catheter ablation of the slow pathway is curative.'],
  ['Ventricular tachycardia', 'Wide complex.'],
  ['Atrial flutter with 2:1 block', 'Flutter waves at ~300/min; ventricular rate near 150.'],
  ['An accessory pathway conducting antegrade with a delta wave', 'Narrow complex without delta wave; WPW has a delta wave in sinus rhythm.'],
  ['Sinus tachycardia', 'Normal P waves before QRS, gradual onset.']
 ], a:1,
 k:'AVNRT: dual AV nodal pathways reentry, retrograde P in/after QRS; adenosine (A1 → ↑K⁺, ↓cAMP) terminates; slow pathway ablation.'
},
{
 id:'cv165', s:'Cardiovascular', d:'Pharmacology',
 q:'A 64-year-old man with heart failure with reduced ejection fraction (EF 30%) and type 2 diabetes remains symptomatic on an ARNI, β-blocker and mineralocorticoid antagonist. A drug is added that reduces heart failure hospitalization and death, including in patients without diabetes. A week later his glucose is lower, he has a mild rise in creatinine and he has a genital yeast infection.',
 ask:'What is the primary renal action of the added drug?',
 c:[
  ['Inhibition of sodium-glucose cotransporter 2 in the proximal tubule, causing glucosuria and natriuresis and restoring tubuloglomerular feedback', 'Correct. SGLT2 inhibitors (empagliflozin, dapagliflozin) block proximal glucose and Na⁺ reabsorption. More Na⁺ reaches the macula densa, causing afferent vasoconstriction, lowering intraglomerular pressure (renoprotective, initial small creatinine rise). Benefits in HFrEF/HFpEF and CKD regardless of diabetes. Adverse effects: genital mycotic infections, UTI, volume depletion, euglycemic DKA, Fournier gangrene (rare).'],
  ['Block of NKCC2 in the thick ascending limb', 'Loop diuretic.'],
  ['Inhibition of neprilysin', 'Sacubitril.'],
  ['Stimulation of GLP-1 receptors', 'GLP-1 agonists act on pancreas and brain.'],
  ['Block of ENaC', 'Amiloride.'],
  ['Inhibition of DPP-4', 'Gliptins.']
 ], a:0,
 k:'SGLT2 inhibitors: proximal glucosuria/natriuresis → TGF, ↓intraglomerular pressure; HF and CKD benefit; genital infections, euglycemic DKA.'
},
{
 id:'cv166', s:'Cardiovascular', d:'Pharmacology',
 q:'A 58-year-old man with a hypertensive emergency and acute pulmonary edema receives a continuous IV vasodilator infusion that dilates both arterioles and veins. On day 3, still on a high dose, he becomes confused with a metabolic acidosis. Venous blood looks bright red, and the gap between arterial and venous oxygen content is narrow.',
 labs:[['Lactate','8.4 mmol/L'],['Anion gap','24'],['Arterial pH','7.24'],['Venous O₂ saturation','86%']],
 ask:'What is the mechanism of his toxicity?',
 c:[
  ['The drug causes methemoglobinemia', 'Would cause chocolate-colored blood and low SpO₂.'],
  ['The drug produces formic acid', 'That is methanol.'],
  ['The drug inhibits the Na⁺/K⁺-ATPase', 'That is digoxin.'],
  ['The drug causes hypotension with cardiogenic shock', 'Venous O₂ would be low in shock.'],
  ['The drug releases cyanide, which binds cytochrome c oxidase (complex IV) and blocks oxidative phosphorylation', 'Correct. Nitroprusside releases NO (raises cGMP, relaxing arteries and veins) plus 5 cyanide ions per molecule. Cyanide is converted by rhodanese and thiosulfate to thiocyanate (renally cleared; thiocyanate toxicity in renal failure). High-dose or prolonged infusions cause cyanide toxicity: lactic acidosis, high venous O₂ (tissues cannot extract O₂), confusion. Treat with sodium thiosulfate and hydroxocobalamin.'],
  ['The drug causes reflex tachycardia and myocardial ischemia', 'Not this pattern.']
 ], a:4,
 k:'Nitroprusside: NO donor (arterial + venous); cyanide toxicity (lactic acidosis, high venous O₂) → thiosulfate, hydroxocobalamin; thiocyanate in renal failure.'
},
{
 id:'cv167', s:'Cardiovascular', d:'Biochemistry',
 q:'A 41-year-old man has a myocardial infarction. He does not smoke and has normal blood pressure and glucose. His LDL is 112 mg/dL and HDL 52 mg/dL. His father had an MI at 44 and his brother had a stroke at 46. A lipid particle is measured that is an LDL-like particle in which apoB-100 is bound by a disulfide link to a protein that resembles plasminogen. Its level is 180 nmol/L (high) and is mostly set by genetics.',
 ask:'Why does this particle increase cardiovascular risk?',
 c:[
  ['Its levels are mainly set by diet and fall with statins', 'Mainly genetic; statins do not lower it.'],
  ['It is atherogenic like LDL and its plasminogen-like apolipoprotein can interfere with fibrinolysis and promote inflammation', 'Correct. Lipoprotein(a) = LDL-like particle + apo(a), which has kringle domains homologous to plasminogen. Levels are ~90% genetic (LPA gene), mostly stable through life, and not much affected by diet or statins. It adds to atherosclerosis, thrombosis and calcific aortic stenosis risk. Measure once in people with premature disease or family history. PCSK9 inhibitors lower it modestly; specific therapies are being studied.'],
  ['It is a form of HDL that removes cholesterol', 'It is LDL-like.'],
  ['It is cleared only by the liver HDL receptor', 'Not the reason for risk.'],
  ['It activates plasminogen to dissolve clots', 'It competes with plasminogen and impairs fibrinolysis.'],
  ['It carries triglycerides from the gut', 'That is chylomicrons.']
 ], a:1,
 k:'Lp(a): LDL + apo(a) (plasminogen-like), genetic; atherosclerosis, thrombosis, aortic stenosis; not lowered by statins.'
},
{
 id:'cv168', s:'Cardiovascular', d:'Pharmacology',
 q:'A 63-year-old woman with coronary disease takes the maximum tolerated statin dose but her LDL remains 96 mg/dL. Her target is below 55 mg/dL. Her physician adds an oral drug that acts on the brush border of the small intestine. Her LDL falls by about 20% over 6 weeks. Liver tests are normal.',
 ask:'What is the mechanism of the added drug?',
 c:[
  ['It is a monoclonal antibody against PCSK9', 'Injected, not oral.'],
  ['It activates PPAR-α to raise lipoprotein lipase', 'Fibrates mainly lower TG.'],
  ['It binds bile acids in the gut', 'Bile acid sequestrants (cholestyramine) raise TG and cause GI upset.'],
  ['It inhibits HMG-CoA reductase', 'That is a statin.'],
  ['It inhibits lipolysis in adipose tissue', 'That is niacin.'],
  ['It blocks the Niemann-Pick C1-like 1 transporter, reducing intestinal cholesterol absorption and increasing hepatic LDL receptor expression', 'Correct. Ezetimibe inhibits NPC1L1 on enterocytes; less cholesterol reaches the liver, which upregulates LDL receptors and lowers LDL by ~15–25%. Usually added to a statin. Side effects are uncommon (mild GI, rare liver enzyme rise with statins).']
 ], a:5,
 k:'Ezetimibe: NPC1L1 inhibitor → ↓intestinal cholesterol absorption → ↑hepatic LDL receptors; lowers LDL ~20%; add to statin.'
},
{
 id:'cv169', s:'Cardiovascular', d:'Microbiology',
 q:'Three patients are scheduled for dental extraction with gingival manipulation. Patient 1 had a mechanical prosthetic aortic valve placed 3 years ago. Patient 2 has mitral valve prolapse with mild regurgitation. Patient 3 had a ventricular septal defect fully repaired with no residual defect 10 years ago.',
 ask:'Which statement about antibiotic prophylaxis is correct?',
 c:[
  ['All three patients need prophylaxis', 'Only highest-risk patients.'],
  ['Patient 2 needs prophylaxis because MVP is high risk', 'MVP is not an indication.'],
  ['None needs prophylaxis', 'Prosthetic valve patients do.'],
  ['Vancomycin is the first-line prophylactic agent', 'Amoxicillin is first-line.'],
  ['Only patient 1 needs prophylaxis (e.g., amoxicillin before the procedure), because a prosthetic valve carries a high risk of adverse outcome from endocarditis', 'Correct. Infective endocarditis prophylaxis before dental procedures that manipulate gingiva or perforate mucosa is for highest-risk patients: prosthetic valves or prosthetic valve material, previous endocarditis, certain unrepaired or incompletely repaired cyanotic congenital heart disease (or within 6 months of repair with prosthetic material), and cardiac transplant with valvulopathy. MVP and repaired defects without residual leak do not need it. Viridans streptococci are the target; amoxicillin is first-line.'],
  ['Prophylaxis is needed for all GI and GU procedures', 'Not recommended routinely.']
 ], a:4,
 k:'IE dental prophylaxis (amoxicillin): prosthetic valve, prior IE, certain congenital heart disease, transplant valvulopathy; not MVP.'
},
{
 id:'cv170', s:'Cardiovascular', d:'Physiology',
 q:'A 22-year-old woman has had lightheadedness, palpitations, fatigue and brain fog when standing for 6 months, starting after a viral illness. She has no syncope. During a 10-minute stand test her heart rate rises from 72/min lying to 128/min standing, while BP stays stable (112/70 to 110/72 mm Hg). She has no anemia, thyroid disease or dehydration. ECG and echocardiogram are normal.',
 ask:'Which description fits her condition?',
 c:[
  ['Vasovagal syncope with bradycardia and hypotension', 'No syncope or bradycardia.'],
  ['Postural orthostatic tachycardia syndrome: a heart rate rise of ≥30/min within 10 minutes of standing without orthostatic hypotension', 'Correct. POTS: excessive standing tachycardia (≥30/min in adults; ≥40 in adolescents) with symptoms for ≥3 months and no orthostatic hypotension. More common in young women, often after viral illness. Mechanisms include reduced blood volume, venous pooling, autonomic neuropathy and hyperadrenergic states. Treatment: fluids, salt, compression, graded exercise; sometimes fludrocortisone, midodrine, low-dose β-blockers or ivabradine.'],
  ['Orthostatic hypotension: BP fall ≥20/10 mm Hg', 'BP was stable.'],
  ['Hypertrophic cardiomyopathy', 'Echo is normal.'],
  ['Inappropriate sinus tachycardia', 'Resting tachycardia, not posture-related.'],
  ['Supraventricular tachycardia from reentry', 'Abrupt onset and offset, not posture-related.']
 ], a:1,
 k:'POTS: HR ↑ ≥30 within 10 min standing, no orthostatic hypotension; young women, post-viral; fluids, salt, compression, exercise.'
}
);

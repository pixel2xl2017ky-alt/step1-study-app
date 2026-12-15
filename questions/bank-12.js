// Question bank, batch 12. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc94', s:'Biochem & genetics', d:'Biochemistry',
 q:'A research group studies a cultured cell line exposed to a brief heat shock at 42°C. Within 30 minutes, transcription of several genes rises sharply. Their products bind exposed hydrophobic patches on newly made and partly unfolded proteins and use ATP hydrolysis to release and rebind them until they fold correctly. When one of these genes is knocked out, heat-shocked cells accumulate insoluble protein aggregates and many die. Proteins that still fail to fold are tagged with ubiquitin.',
 ask:'Which statement best describes the proteins that rose after the heat shock?',
 c:[
  ['They are signal recognition particles that send proteins to the ER', 'SRP binds signal sequences on ribosomes.'],
  ['They are kinases that phosphorylate misfolded proteins for lysosomal uptake', 'Not the function.'],
  ['They are DNA repair enzymes induced by heat', 'They act on proteins.'],
  ['They are molecular chaperones (heat shock proteins such as HSP70 and HSP90) that assist folding and prevent aggregation, and route irreparable proteins to the proteasome', 'Correct. Heat shock proteins are induced by stress through heat shock factor 1. HSP70 binds hydrophobic segments in an ATP-dependent cycle; chaperonins (HSP60) provide a folding chamber; HSP90 stabilizes signaling proteins (a cancer drug target). Proteins that cannot fold are ubiquitinated and degraded by the 26S proteasome. Failure of these systems contributes to aggregate diseases (Alzheimer, Parkinson, Huntington, α1-antitrypsin deficiency).'],
  ['They are histone acetyltransferases that unwind chromatin', 'Not protein-folding factors.'],
  ['They are proteases that cleave proinsulin', 'Prohormone convertases process peptides.']
 ], a:3,
 k:'Chaperones (HSP70, HSP90, HSP60 chaperonins): ATP-dependent folding, stress-induced (HSF1); failures → ubiquitin-proteasome or aggregate diseases.'
},
{
 id:'bc95', s:'Biochem & genetics', d:'Genetics',
 q:'A 3-year-old boy is referred for global developmental delay. He walked at 22 months, speaks about 15 words, and has generalized hypotonia with a head circumference at the second percentile. He has a broad forehead, a short nose with a full nasal tip, a long philtrum, full lips, a wide mouth, periorbital fullness and a stellate pattern of the iris. He is unusually sociable and talkative for his level of language, approaches strangers without reserve and is markedly sensitive to loud sounds. Cardiac examination shows a grade 3 systolic murmur at the upper right sternal border, and echocardiography demonstrates supravalvular aortic stenosis with a gradient of 32 mm Hg; serum calcium was 11.4 mg/dL in infancy. A G-banded karyotype at the 550-band resolution is reported as 46,XY, normal. Fragile X testing shows a normal CGG repeat number on both the triplet repeat assay and Southern blot, and a comprehensive metabolic screen including plasma amino acids, urine organic acids, acylcarnitines, creatine kinase, thyroid studies and a lead level is normal, as is brain MRI apart from mild cerebral volume loss. A chromosomal microarray using both oligonucleotide and single nucleotide polymorphism probes then shows a 1.4-megabase single-copy loss at 7q11.23 spanning 26 genes, including ELN. Parental microarrays are normal, indicating that the finding arose de novo.',
 labs:[['Karyotype','46,XY at 550-band resolution'],['Fragile X testing','Normal'],['Microarray finding','1.4 Mb loss at 7q11.23'],['Genes in interval','26, including ELN'],['Parental microarrays','Normal (de novo)'],['Cardiac lesion','Supravalvular aortic stenosis'],['Infant calcium','11.4 mg/dL'],['Head circumference','2nd percentile'],['Metabolic screen','Normal'],['Karyotype resolution limit','About 5–10 Mb']],
 ask:'Why did the microarray find an abnormality that the karyotype missed?',
 c:[
  ['Microarray detects balanced translocations', 'Balanced rearrangements do not change copy number.'],
  ['Microarray sequences each base pair of every gene', 'That is exome or genome sequencing.'],
  ['Microarray compares the amount of DNA at thousands of probes, detecting copy number losses or gains far smaller than the 5–10 Mb limit of a banded karyotype', 'Correct. Chromosomal microarray (array CGH or SNP array) detects submicroscopic deletions and duplications (copy number variants), the first-tier test for unexplained developmental delay, autism or multiple anomalies. It cannot detect balanced translocations or inversions, and it misses point mutations. A 7q11.23 deletion is Williams syndrome (elastin; supravalvular aortic stenosis, hypercalcemia, friendly personality). SNP arrays also detect uniparental disomy and consanguinity.'],
  ['Karyotype cannot detect any deletions', 'It detects large ones.'],
  ['Microarray measures methylation patterns only', 'Methylation needs special assays.'],
  ['Microarray detects trinucleotide repeat expansions', 'Repeat expansions need PCR/Southern blot.']
 ], a:2,
 k:'Chromosomal microarray: detects CNVs (submicroscopic deletions/duplications); first-tier for DD/autism; misses balanced rearrangements and point mutations.'
},
{
 id:'bc96', s:'Biochem & genetics', d:'Biochemistry',
 q:'Healthy adult volunteers undergo a supervised total fast on a metabolic ward, taking only water, electrolytes and a multivitamin, with blood and 24-hour urine sampled at set intervals over 21 days and indirect calorimetry performed daily. At 12 hours, the great majority of circulating glucose is accounted for by hepatic glycogenolysis, measured by the appearance of label from infused precursors, and plasma insulin has fallen while glucagon has risen. By 24 to 36 hours hepatic glycogen measured by magnetic resonance spectroscopy is nearly exhausted, and between days 1 and 3 almost all circulating glucose derives from gluconeogenesis, with urinary nitrogen excretion peaking at 12 g a day, reflecting the breakdown of approximately 75 g of protein daily, largely from skeletal muscle, to supply alanine and glutamine. Over the following weeks, plasma beta-hydroxybutyrate rises progressively from 0.1 mmol/L at baseline to 6.2 mmol/L by day 21, and arteriovenous sampling across the brain shows that ketone bodies account for about two-thirds of cerebral oxidative fuel by that point, with glucose uptake correspondingly reduced. By day 21 urinary nitrogen excretion has fallen to 4 g a day, about one-third of its day 3 value, lean body mass loss has slowed markedly, the respiratory quotient has fallen to 0.70, and plasma glucose is stable at 65 mg/dL with no hypoglycemic symptoms. Erythrocytes and the renal medulla continue to depend entirely on glucose throughout.',
 labs:[['Beta-hydroxybutyrate, baseline','0.1 mmol/L'],['Beta-hydroxybutyrate, day 21','6.2 mmol/L'],['Urinary nitrogen, day 3','12 g/day'],['Urinary nitrogen, day 21','4 g/day'],['Hepatic glycogen at 24–36 hours','Nearly exhausted'],['Cerebral fuel from ketones, day 21','About two-thirds'],['Plasma glucose, day 21','65 mg/dL'],['Respiratory quotient, day 21','0.70'],['Insulin','Low throughout'],['Glucose-dependent tissues','Erythrocytes, renal medulla']],
 ask:'Which adaptation explains the fall in urinary nitrogen in prolonged starvation?',
 c:[
  ['The kidneys stop filtering urea', 'Urea production falls.'],
  ['Red blood cells begin to use fatty acids', 'RBCs lack mitochondria and cannot oxidize fat or ketones.'],
  ['Insulin rises and suppresses lipolysis', 'Insulin is low.'],
  ['Liver glycogen is resynthesized', 'Glycogen is depleted.'],
  ['Muscle protein breakdown increases to supply glucose', 'Protein breakdown decreases.'],
  ['The brain switches to using ketone bodies for most of its energy, reducing the need for gluconeogenesis from muscle amino acids', 'Correct. Starvation phases: 0–24 h glycogenolysis; 1–3 days gluconeogenesis from amino acids (muscle protein), lactate and glycerol (high nitrogen loss); after several days, ketone bodies from fatty acids supply most brain energy, sparing protein. RBCs still need glucose (no mitochondria). Eventually protein breakdown resumes and death follows from organ failure.']
 ], a:5,
 k:'Starvation: glycogen (≤24 h) → gluconeogenesis from protein (days 1–3) → ketones fuel brain, protein sparing (weeks); RBCs need glucose.'
},
{
 id:'bc97', s:'Biochem & genetics', d:'Genetics',
 q:'A 7-year-old girl has had progressive proximal and distal weakness since age 4, with loss of independent walking over the past year, focal seizures with secondary generalization beginning at age 5, and bilateral sensorineural hearing loss first detected at 6 years and now moderate to severe. Growth is at the third percentile and she has exercise intolerance with episodic lactic acidosis. Investigations completed over 3 years include a normal G-banded karyotype at 550 bands, a normal chromosomal microarray with single nucleotide polymorphism probes, a negative targeted panel of 189 genes associated with mitochondrial disease and neuromuscular disorders, normal plasma amino acids and urine organic acids apart from intermittent lactic aciduria, a muscle biopsy showing ragged red fibers with 18% cytochrome c oxidase-negative fibers, and normal mitochondrial DNA sequencing and deletion analysis from muscle. Trio whole-exome sequencing is then performed on DNA from the child and both biological parents, with capture of the protein-coding exons and immediately flanking intronic bases of approximately 20,000 genes at a mean depth of 110-fold and 98% of targeted bases covered at least 20-fold. It identifies a heterozygous missense variant in a nuclear gene encoding a mitochondrial carrier protein, absent from both parents on Sanger confirmation, with parentage confirmed by identity testing on the same data, absent from population databases, and predicted damaging by multiple in silico tools at a highly conserved residue.',
 labs:[['Karyotype','Normal at 550 bands'],['Chromosomal microarray','Normal'],['Targeted gene panel','Negative (189 genes)'],['Mitochondrial DNA sequencing','Normal'],['Muscle biopsy','Ragged red fibers, 18% COX-negative'],['Exome mean depth','110-fold'],['Bases covered ≥20-fold','98%'],['Variant','Heterozygous missense, nuclear gene'],['Parental testing','Absent in both; parentage confirmed'],['Population frequency','Absent']],
 ask:'Which statement about this test is correct?',
 c:[
  ['It does not generate incidental findings', 'It can find unrelated medically important variants.'],
  ['De novo variants are not pathogenic', 'De novo variants are a common cause of severe childhood disease.'],
  ['It only detects chromosomal deletions larger than 5 Mb', 'That describes karyotype.'],
  ['It sequences every base of the genome including introns', 'That is whole-genome sequencing.'],
  ['It sequences the protein-coding regions of nearly all genes, and testing both parents helps identify de novo variants and determine inheritance', 'Correct. Whole-exome sequencing covers exons (~1–2% of the genome, where most known disease-causing variants are). Trio analysis filters variants by inheritance (de novo, compound heterozygous, homozygous). Limitations: misses deep intronic and regulatory variants, large structural variants, repeat expansions and often mitochondrial DNA. Results include variants of uncertain significance and incidental findings that need counseling.'],
  ['It reliably detects trinucleotide repeat expansions', 'Short-read sequencing misses most expansions.']
 ], a:4,
 k:'Whole-exome sequencing: coding regions; trio analysis finds de novo variants; misses noncoding, repeat expansions, large SVs; VUS and incidental findings.'
},
{
 id:'bc98', s:'Biochem & genetics', d:'Biochemistry',
 q:'A laboratory studies hormonal control of hepatic fuel metabolism using freshly isolated rat hepatocytes maintained in primary culture. In the first condition, a fed state is simulated by adding insulin at 10 nM together with 15 mM glucose; in a parallel condition, a fasted state is simulated by adding glucagon at 10 nM in 5 mM glucose. Phosphorylation of a panel of regulatory enzymes is then measured by phospho-specific immunoblot, and enzyme activity is assayed in parallel under identical conditions. In the insulin-treated cells, intracellular cyclic AMP falls by 80% because insulin activates phosphodiesterase, protein phosphatase 1 is activated downstream of the insulin receptor and the Akt pathway, and the net phosphorylation of multiple substrates decreases sharply. In the glucagon-treated cells, cyclic AMP rises fivefold, protein kinase A is activated, and the same substrates become more heavily phosphorylated. The investigators confirm that glycogen content rises in the insulin-treated cells and falls in the glucagon-treated cells, that fructose 2,6-bisphosphate rises with insulin and falls with glucagon, and that triacylglycerol synthesis increases with insulin. They note that for some of the enzymes examined phosphorylation activates and for others it inhibits, and they ask a student to identify, among the enzymes on the panel, one whose activity is increased in hepatocytes specifically as a consequence of insulin-driven removal of a phosphate group.',
 labs:[['Insulin condition','10 nM insulin, 15 mM glucose'],['Glucagon condition','10 nM glucagon, 5 mM glucose'],['Cyclic AMP with insulin','−80%'],['Cyclic AMP with glucagon','5-fold increase'],['Protein phosphatase 1','Activated by insulin'],['Protein kinase A','Activated by glucagon'],['Glycogen content with insulin','Increased'],['Fructose 2,6-bisphosphate with insulin','Increased'],['Triacylglycerol synthesis with insulin','Increased'],['Readout','Phospho-specific immunoblot and activity assay']],
 ask:'Which enzyme is activated in hepatocytes by insulin through dephosphorylation?',
 c:[
  ['Glycogen synthase', 'Correct. Insulin lowers cAMP and activates phosphatases, so many enzymes become dephosphorylated. Dephosphorylated forms active in the fed state: glycogen synthase, pyruvate kinase (liver), PFK-2 kinase domain (↑fructose-2,6-bisphosphate, stimulating glycolysis), acetyl-CoA carboxylase, pyruvate dehydrogenase, HMG-CoA reductase. Glucagon/PKA phosphorylation activates glycogen phosphorylase, phosphorylase kinase, FBPase-2 and hormone-sensitive lipase.'],
  ['Fructose-2,6-bisphosphatase', 'The phosphatase domain is active when phosphorylated (fasting).'],
  ['Phosphorylase kinase', 'Activated by phosphorylation.'],
  ['Phosphoenolpyruvate carboxykinase', 'Regulated by transcription; glucagon raises it.'],
  ['Hormone-sensitive lipase', 'Activated by phosphorylation; inhibited by insulin.'],
  ['Glycogen phosphorylase', 'Activated by phosphorylation (fasting).']
 ], a:0,
 k:'Insulin → dephosphorylation activates glycogen synthase, PK, PFK-2, ACC, PDH, HMG-CoA reductase; glucagon (PKA) activates phosphorylase, HSL, FBPase-2.'
},
{
 id:'bc99', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 27-year-old woman comes to the emergency department with 2 days of severe, poorly localized abdominal pain, nausea, vomiting and constipation. She has had two similar episodes in the past year, each after starting a new medication; this time she began a sulfonamide antibiotic for a urinary tract infection 4 days ago. She has also been dieting strictly to lose weight before a wedding. She feels anxious and her legs feel weak. Pulse is 124/min and BP 162/98 mm Hg. Temperature is normal. The abdomen is soft and only mildly tender despite her severe pain, without guarding or rebound. Proximal muscle strength in the arms is 4/5. There is no rash, and her skin is not sensitive to sunlight. Abdominal CT and lipase are normal. Her urine, left standing on a sunlit windowsill in the emergency department, darkens to a reddish-brown color over several hours.',
 labs:[['Sodium','126 mEq/L'],['Potassium','3.9 mEq/L'],['Glucose','82 mg/dL'],['Lipase','normal'],['Urine porphobilinogen','markedly elevated'],['Urine δ-aminolevulinic acid','elevated'],['Pregnancy test','negative']],
 ask:'Which enzyme is deficient, and which treatment addresses the cause of the attack?',
 c:[
  ['Uroporphyrinogen decarboxylase; phlebotomy', 'Porphyria cutanea tarda causes blistering photosensitivity, not acute attacks.'],
  ['Porphobilinogen deaminase; IV hemin and glucose, which suppress hepatic ALA synthase', 'Correct. Acute intermittent porphyria (AD, incomplete penetrance): deficiency of porphobilinogen deaminase (hydroxymethylbilane synthase) causes ALA and PBG to build up when hepatic ALA synthase is induced by drugs (CYP inducers, sulfonamides, barbiturates), fasting, alcohol or progesterone. Features: severe abdominal pain with a benign exam, neuropathy (motor weakness), psychiatric symptoms, tachycardia, hypertension, SIADH-related hyponatremia, and urine that darkens on standing. No photosensitivity (no porphyrinogen buildup). Hemin and glucose inhibit ALA synthase (negative feedback).'],
  ['ALA synthase; pyridoxine', 'Deficiency causes sideroblastic anemia.'],
  ['Ferrochelatase; avoid sunlight', 'Erythropoietic protoporphyria causes painful photosensitivity.'],
  ['ALA dehydratase; chelation therapy', 'Lead inhibits ALA dehydratase; this pattern is AIP.'],
  ['Uroporphyrinogen III synthase; bone marrow transplant', 'Congenital erythropoietic porphyria causes severe photosensitivity and red teeth.']
 ], a:1,
 k:'Acute intermittent porphyria: PBG deaminase deficiency; triggers (drugs, fasting, alcohol) induce ALA synthase; abdominal pain, neuropathy, psychiatric symptoms, dark urine; hemin + glucose.'
},
{
 id:'bc100', s:'Biochem & genetics', d:'Biochemistry',
 q:'An investigator studies hepatic fuel partitioning in mice randomized to one of two conditions. In the fed group, animals receive a high-carbohydrate chow and are studied 90 minutes after the meal; in the fasted group, food is withdrawn for 18 hours. Livers are then freeze-clamped and analyzed. In the fed livers, insulin is high and glucagon low, acetyl-CoA carboxylase is in its dephosphorylated active state, citrate is abundant in the cytosol, the malonyl-CoA concentration is 8-fold higher than in the fasted state, de novo palmitate synthesis measured by deuterium incorporation is brisk, and the rate of fatty acid oxidation measured as the conversion of labeled palmitate to carbon dioxide and acyl-carnitines is very low; hepatic beta-hydroxybutyrate output is negligible. In the fasted livers, glucagon and epinephrine are elevated, AMP-activated protein kinase is active and acetyl-CoA carboxylase is phosphorylated and inhibited, the malonyl-CoA concentration is low, labeled palmitate is oxidized rapidly, beta-hydroxybutyrate and acetoacetate output is high, and gluconeogenesis from labeled lactate and alanine is active. Isolated mitochondria from fed livers oxidize palmitoyl-CoA poorly but oxidize palmitoyl-carnitine, which bypasses one transport step, at a normal rate, and adding malonyl-CoA to mitochondria from fasted livers reproduces the fed pattern, reducing oxidation of palmitoyl-CoA while leaving oxidation of palmitoyl-carnitine untouched.',
 labs:[['Malonyl-CoA, fed vs fasted','8-fold higher when fed'],['Acetyl-CoA carboxylase, fed','Dephosphorylated, active'],['Acetyl-CoA carboxylase, fasted','Phosphorylated, inhibited'],['Fatty acid oxidation, fed','Very low'],['Ketone output, fasted','High'],['Gluconeogenesis, fasted','Active'],['Fed mitochondria, palmitoyl-CoA','Poorly oxidized'],['Fed mitochondria, palmitoyl-carnitine','Normally oxidized'],['Malonyl-CoA added to fasted mitochondria','Reproduces fed pattern'],['Effect on palmitoyl-carnitine oxidation','None']],
 ask:'How does malonyl-CoA coordinate fat synthesis and oxidation?',
 c:[
  ['Malonyl-CoA is the direct precursor of ketone bodies', 'Ketones come from acetyl-CoA via HMG-CoA.'],
  ['Malonyl-CoA is made in mitochondria during fasting', 'It is cytoplasmic and made in the fed state.'],
  ['Malonyl-CoA inhibits glycogen synthase', 'Not its role.'],
  ['Malonyl-CoA, made by acetyl-CoA carboxylase in the fed state, inhibits carnitine palmitoyltransferase I, preventing newly made fatty acids from entering mitochondria for oxidation', 'Correct. In the fed state, insulin activates ACC (dephosphorylated, citrate-stimulated) → malonyl-CoA for fatty acid synthesis, which also inhibits CPT-I, blocking β-oxidation. Fasting (glucagon, AMPK) phosphorylates and inactivates ACC, so malonyl-CoA falls, CPT-I is active, β-oxidation produces acetyl-CoA for ketogenesis, and ATP/acetyl-CoA support gluconeogenesis (acetyl-CoA activates pyruvate carboxylase).'],
  ['Malonyl-CoA activates CPT-I in the fed state', 'It inhibits CPT-I.'],
  ['Malonyl-CoA inhibits HMG-CoA synthase in the fed state', 'Not the main control.']
 ], a:3,
 k:'Fed liver: ACC → malonyl-CoA → fatty acid synthesis and CPT-I inhibition; fasting: ↓malonyl-CoA → β-oxidation, ketogenesis, gluconeogenesis.'
},
{
 id:'bs93', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized trial of a new heart failure drug in 4,200 patients finds no significant difference in the primary outcome (HR 0.96, 95% CI 0.85–1.08). The authors then analyze 24 subgroups (by age, sex, region, diabetes, kidney function and others). In women over 75 with diabetes (n = 210), the drug appears to reduce events (HR 0.55, p = 0.03). This subgroup was not prespecified, and the test for interaction was not reported. A pharmaceutical press release highlights the subgroup finding.',
 ask:'What is the best interpretation of the subgroup result?',
 c:[
  ['The overall trial result should be ignored', 'The primary analysis remains the main result.'],
  ['The result shows confounding by age', 'The issue is multiple comparisons.'],
  ['The subgroup p-value of 0.03 has a 3% chance of being a false positive', 'Multiple testing inflates the false-positive rate.'],
  ['It proves the drug works in older diabetic women', 'Not credible without prespecification and replication.'],
  ['It is likely a chance finding from multiple comparisons and should be treated only as a hypothesis to test in a new trial', 'Correct. With 24 subgroups at α = 0.05, about one false-positive is expected by chance. Subgroup claims are credible only if prespecified with a biologic rationale, few in number, supported by a significant interaction test, consistent across studies, and replicated. Small subgroups also give unstable estimates.'],
  ['Randomization ensures that subgroup results are unbiased and reliable', 'Subgroups have low power and multiplicity problems.']
 ], a:4,
 k:'Subgroup analyses: multiple comparisons → false positives; credible only if prespecified, few, interaction test significant, biologically plausible, replicated.'
},
{
 id:'bs94', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized double-blind trial compares a new oral antiplatelet agent with clopidogrel in 14,200 patients undergoing percutaneous coronary intervention for acute coronary syndrome, with a median follow-up of 12 months. The primary endpoint is a composite of cardiovascular death, myocardial infarction, stroke or urgent target-vessel revascularization, counted as the time to the first of these events, as prespecified in the protocol and powered on the composite. Event adjudication was blinded and follow-up was 99% complete. The primary composite occurred in 10.2% of patients assigned the new agent and 12.0% of those assigned clopidogrel, a relative reduction of 15% with a p value of 0.01. The steering committee presents the result as a significant reduction in major cardiovascular events. A reviewer asks for the prespecified components to be tabulated separately with their individual event rates and confidence intervals, noting that the four components differ greatly in severity and in how they are ascertained: cardiovascular death and stroke are irreversible, myocardial infarction was defined by a biomarker threshold, and urgent revascularization is in part a physician decision that could be influenced by knowledge of symptoms. The reviewer also notes that the composite counts only the first event per patient, so a patient whose first event is a repeat revascularization contributes the same single event as a patient who dies.',
 ex:[{t:'table',title:'Primary composite and components',head:['Event','Control (%)','Drug (%)'],rows:[['CV death','3.1','3.0'],['MI','4.0','3.8'],['Stroke','1.9','2.0'],['Urgent revascularization','3.0','1.4'],['Composite','12.0','10.2']]}],
 labs:[['Participants','14,200'],['Primary composite, new agent','10.2%'],['Primary composite, clopidogrel','12.0%'],['p value for composite','0.01'],['Median follow-up','12 months'],['Follow-up completeness','99%'],['Components','CV death, MI, stroke, urgent revascularization'],['Counting rule','First event only'],['Powering','On the composite'],['Adjudication','Blinded']],
 ask:'What is the most accurate interpretation?',
 c:[
  ['Composite endpoints are inherently biased toward benefit', 'They can be appropriate when components are similar in importance.'],
  ['The drug reduces all four outcomes equally', 'Only revascularization changed meaningfully.'],
  ['The drug reduces cardiovascular death', 'CV death is nearly unchanged.'],
  ['The p-value shows the drug reduces strokes', 'Stroke was unchanged.'],
  ['The trial is invalid because it used a composite endpoint', 'Composites are valid but need careful interpretation.'],
  ['The benefit is driven mainly by the least severe component (urgent revascularization), with no clear effect on death, MI or stroke', 'Correct. Composite endpoints increase event rates and power, but they can mislead when components differ in importance and the effect is driven by softer, less important outcomes. Report and examine each component; components should be of similar importance and affected in the same direction.']
 ], a:5,
 k:'Composite endpoints: more power, but check components; benefit may be driven by soft/less important outcomes.'
},
{
 id:'bs95', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A new oral agent for type 2 diabetes is granted regulatory approval on the basis of two 6-month randomized trials in which it lowered hemoglobin A1c by 1.2 percentage points more than placebo, a difference that was highly statistically significant and consistent across subgroups, with no short-term safety signal. The approval pathway accepted glycated hemoglobin as the basis for approval on the reasoning that, in observational cohorts, each 1 percentage point of higher hemoglobin A1c is associated with a roughly 18% higher rate of myocardial infarction. A mandated post-marketing cardiovascular outcomes trial then randomizes 14,000 patients with established atherosclerotic disease and follows them for a median of 5 years with blinded adjudication of events. The drug again lowers hemoglobin A1c by 1.1 percentage points, but the hazard ratio for the composite of cardiovascular death, myocardial infarction and stroke is 1.02 with a 95% confidence interval of 0.91 to 1.14, and hospitalization for heart failure is increased with a hazard ratio of 1.33 and a confidence interval excluding 1. The trial was adequately powered and adherence was high. A reviewer notes a historical parallel: antiarrhythmic drugs that effectively suppressed premature ventricular contractions after myocardial infarction, an abnormality strongly associated with sudden death, were shown in a randomized trial to increase total mortality roughly threefold compared with placebo.',
 labs:[['Approval basis','Hemoglobin A1c reduction'],['A1c difference, approval trials','−1.2 percentage points'],['A1c difference, outcomes trial','−1.1 percentage points'],['Outcomes trial size','14,000 patients'],['Median follow-up','5 years'],['Hazard ratio, major adverse cardiac events','1.02 (0.91–1.14)'],['Hazard ratio, heart failure hospitalization','1.33'],['Power','Adequate'],['Adherence','High'],['Historical parallel','Antiarrhythmic suppression of ectopy']],
 ask:'What concept do these examples illustrate?',
 c:[
  ['Confounding by indication', 'Observational bias.'],
  ['Type I error in the outcomes trial', 'The finding illustrates surrogate failure.'],
  ['A surrogate endpoint (a lab value or physiologic marker) may change without improving, or while worsening, clinically meaningful outcomes', 'Correct. Surrogate endpoints (A1c, LDL, blood pressure, PVC counts, tumor shrinkage, CD4) are faster and cheaper to measure but are valid only if the treatment effect on the surrogate reliably predicts its effect on hard outcomes. CAST (flecainide/encainide) suppressed PVCs but raised mortality.'],
  ['Lead-time bias', 'That relates to screening and survival.'],
  ['Regression to the mean', 'Extreme values drifting toward average.'],
  ['Loss to follow-up', 'Not described.']
 ], a:2,
 k:'Surrogate endpoints (A1c, LDL, PVCs) may not predict hard outcomes (CAST); verify with clinical outcome trials.'
},
{
 id:'bs96', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A journal publishes a trial of a new oral anticoagulant for atrial fibrillation. Investigators state that they tested four outcomes, each at a two-sided significance level of 0.05, with no adjustment for multiple comparisons, and also analyzed 12 prespecified subgroups. The results are shown.',
 ex:[{t:'table',title:'Results',head:['Outcome','Effect estimate','95% CI','p-value'],rows:[['Stroke or systemic embolism','HR 0.79','0.66–0.95','0.01'],['All-cause death','HR 0.92','0.80–1.06','0.26'],['Major bleeding','HR 0.95','0.80–1.13','0.56'],['Myocardial infarction','HR 1.25','1.01–1.55','0.04'],['Subgroup: patients with prior stroke (n = 240)','HR 0.41','0.19–0.88','0.02']]}],
 ask:'Which statement best interprets these results?',
 c:[
  ['The myocardial infarction finding proves the drug causes infarction', 'A borderline result among many tests requires confirmation.'],
  ['Because death was not significantly reduced, the stroke result must be a false positive', 'A trial can reduce one outcome without being powered for mortality.'],
  ['Testing many outcomes and subgroups without adjustment inflates the family-wise type I error, so the borderline myocardial infarction result and the striking subgroup effect should be treated as hypothesis generating rather than established findings', 'Correct. With each test at α = 0.05, the chance of at least one false-positive result rises quickly as tests accumulate (about 1 − 0.95ⁿ, roughly 64% across 20 tests). Methods such as Bonferroni correction, a prespecified hierarchy of outcomes or false discovery rate control limit this. Subgroup results are especially unreliable: they have small samples, wide intervals and no test for interaction. The primary outcome result stands on its own, but secondary and subgroup findings need confirmation in a trial designed to test them.'],
  ['The subgroup finding proves the drug is especially effective after prior stroke, so it should be preferred in those patients', 'Subgroup findings with small numbers and multiple comparisons are unreliable without a significant interaction test and replication.'],
  ['A Bonferroni correction would raise the significance threshold to 0.20 for each test', 'Bonferroni divides α by the number of tests, lowering the threshold.'],
  ['Multiple comparisons increase type II error, not type I error', 'They increase the chance of false-positive (type I) findings.'],
  ['Reporting confidence intervals removes any multiplicity problem', 'Intervals have the same multiplicity issue as p-values.']
 ], a:2,
 k:'Multiplicity: many tests inflate family-wise type I error (~1 − 0.95ⁿ); adjust (Bonferroni, hierarchy, FDR). Subgroup findings: small n, no interaction test → hypothesis generating.'
},
{
 id:'bs97', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A journal club reviews three studies that reach optimistic conclusions. The first analyzes a hospital cardiac surgery program and reports that patients who survived to hospital discharge after coronary artery bypass grafting had excellent quality of life and 92% survival at 5 years; a newspaper reporter writes that the operation reliably restores good health. The study excluded the 6% of patients who died intraoperatively or before discharge and the 3% who were transferred to long-term acute care and never discharged home. The second study identifies the shared management habits of companies by examining the 200 firms in an index that are still trading after 20 years, concluding that these habits cause business success; the roughly 400 firms in the original index that merged, were delisted or went bankrupt during the period were not examined, and their habits are unknown. The third study compares physicians who lived beyond age 85 with the general population to identify protective behaviors, but assembles its sample from a registry of physicians who were alive and contactable at the start of the analysis, 30 years after graduation, with no information on the roughly 20% of the graduating cohorts who had already died. In each case the investigators acknowledge that the people or entities that failed to reach the point of analysis differ systematically from those that did, and that the excluded group cannot be assumed to resemble the included one.',
 labs:[['Study 1: excluded group','In-hospital deaths and transfers (9%)'],['Study 1: reported 5-year survival','92%'],['Study 2: firms analyzed','200 still trading'],['Study 2: firms not analyzed','About 400 delisted or bankrupt'],['Study 3: sample assembled','30 years after graduation'],['Study 3: proportion already dead','About 20%'],['Information on excluded groups','None'],['Direction of distortion','Favorable'],['Random selection','Absent in all three'],['Common structural feature','Only those passing a filter analyzed']],
 ask:'Which bias do these examples share?',
 c:[
  ['Recall bias', 'Relates to memory of exposures.'],
  ['Survivorship bias: analyzing only those who survived a selection process, ignoring those who did not', 'Correct. Survivorship bias is a type of selection bias: excluding those who died or dropped out distorts conclusions. A related problem is immortal time bias, where people must survive a period to be classified as exposed, falsely favoring the exposure.'],
  ['Measurement bias', 'Systematic measurement error.'],
  ['Confounding', 'Third variable associated with exposure and outcome.'],
  ['Lead-time bias', 'Related to early detection.'],
  ['Observer bias', 'Relates to knowledge of exposure by assessors.']
 ], a:1,
 k:'Survivorship bias: analyzing only survivors distorts results; related immortal time bias.'
},
{
 id:'bs98', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A corporate wellness clinic offers free blood pressure measurement at a health fair and screens 1,000 employees, each with a single automated reading taken immediately after they arrive and queue, without a rest period and without repeat measurement. The distribution of readings is approximately normal with a mean systolic pressure of 126 mm Hg and a standard deviation of 16 mm Hg, and the clinic notes that an individual\'s blood pressure fluctuates substantially from moment to moment and from day to day, with a within-person standard deviation of about 10 mm Hg between repeat readings taken minutes apart. The 120 employees with the highest readings, whose mean pressure is 168/98 mm Hg, are invited into an uncontrolled, single-arm study of a smartphone relaxation and breathing application used for 10 minutes daily. There is no comparison group, no randomization, and no second baseline measurement before the intervention begins. One month later the same 120 participants return and are measured again, this time in a quiet room after 5 minutes of seated rest, and their mean pressure is 154/91 mm Hg; no participant started, stopped or changed an antihypertensive medication, and self-reported sodium intake, weight and alcohol consumption are unchanged. Adherence to the app averaged 4 days a week. The investigators publish the finding and conclude that the application lowers systolic blood pressure by 14 mm Hg.',
 labs:[['Employees screened','1,000'],['Baseline readings per person','One'],['Population mean systolic','126 mm Hg'],['Population standard deviation','16 mm Hg'],['Within-person variability','About 10 mm Hg'],['Selection criterion','Highest 120 readings'],['Selected group mean','168/98 mm Hg'],['Mean at 1 month','154/91 mm Hg'],['Control group','None'],['Medication changes','None']],
 ask:'Which phenomenon most likely explains much of the drop?',
 c:[
  ['Regression to the mean: people selected for extreme values tend to have less extreme values on remeasurement because of random variation', 'Correct. Blood pressure varies; those selected for high single readings will on average measure lower next time, even without treatment. A randomized control group (which would regress similarly) and multiple baseline measurements protect against this.'],
  ['The Hawthorne effect', 'Behavior change from being observed can contribute but the selection explains the classic drop.'],
  ['Lead-time bias', 'Relates to screening.'],
  ['Effect modification by sex', 'Not described.'],
  ['Confounding by age', 'Not shown.'],
  ['Publication bias', 'Not relevant to a single study result.']
 ], a:0,
 k:'Regression to the mean: extreme selected values move toward average on retest; need a control group and repeated baselines.'
},
{
 id:'bs99', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 58-year-old man presents to an emergency department with 3 days of calf discomfort and mild unilateral swelling after a 9-hour flight. The attending physician applies a validated clinical prediction rule and finds that he has calf swelling 2 cm greater than the other leg and localized tenderness along the deep venous system, but no active cancer, no recent immobilization or major surgery, no pitting edema confined to the symptomatic leg, no collateral superficial veins and no prior documented venous thromboembolism; an alternative diagnosis of a muscular strain is considered at least as likely. The score places him in a group in which, in the derivation and validation cohorts, deep vein thrombosis was ultimately confirmed in about 20% of patients. The department\'s quantitative D-dimer assay has a reported sensitivity of 95% and a specificity of 50% for proximal deep vein thrombosis at the cut-off used locally, figures taken from a meta-analysis of consecutive outpatients. His D-dimer returns above the cut-off, that is, positive. Compression ultrasonography is not immediately available and the physician wishes to quantify how much the positive result has changed the probability of disease before deciding whether to start empiric anticoagulation overnight. A resident is asked to work the calculation through explicitly, converting the pretest probability to odds, applying the appropriate likelihood ratio and converting the result back to a probability.',
 labs:[['Pretest probability','20%'],['Pretest odds','0.25'],['Sensitivity','95%'],['Specificity','50%'],['Positive likelihood ratio','1.9'],['Negative likelihood ratio','0.10'],['D-dimer result','Positive'],['Ultrasonography','Not immediately available'],['Clinical score','Moderate risk'],['Alternative diagnosis considered','Muscular strain']],
 ask:'What is his approximate post-test probability of DVT?',
 c:[
  ['About 95%', 'That is sensitivity, not post-test probability.'],
  ['About 32%', 'Correct. Positive likelihood ratio = sensitivity / (1 − specificity) = 0.95 / 0.50 = 1.9. Pretest odds = 0.20/0.80 = 0.25. Post-test odds = 0.25 × 1.9 = 0.475. Post-test probability = 0.475 / 1.475 ≈ 32%. A negative D-dimer (LR− = 0.05/0.50 = 0.1) would lower probability to about 2.4%, which is why D-dimer is useful to rule out DVT in low-risk patients.'],
  ['About 65%', 'Too high for LR+ 1.9.'],
  ['About 10%', 'A positive test raises probability.'],
  ['About 50%', 'Not calculated correctly.'],
  ['About 20%', 'That is the pretest probability.']
 ], a:1,
 k:'LR+ = sens/(1−spec); LR− = (1−sens)/spec; post-test odds = pretest odds × LR; probability = odds/(1+odds).'
},
{
 id:'bs100', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators wish to test whether a structured hand-hygiene education program reduces laboratory-confirmed respiratory infections among elementary school students aged 6 to 11 years. The intervention is delivered by classroom teachers over 10 weeks and includes demonstrations, posters, supervised handwashing before lunch and alcohol-based hand rub at each desk. The investigators judge that randomizing individual children within a classroom would be unworkable and would undermine the study, because children in the same class share a teacher, a timetable, washroom facilities, shared surfaces and indoor air, so that unexposed classmates would inevitably adopt the behaviors they see and would also benefit from reduced transmission from their treated peers. They therefore randomize 60 schools, 30 to the program and 30 to usual practice, with allocation stratified by district and by baseline free-school-meal eligibility. All students in participating grades at a school receive the school\'s allocated condition, and the primary outcome, polymerase chain reaction-confirmed respiratory infection over one winter, is measured on each individual child from weekly nasal swabs. The statistician notes in the protocol that the primary analysis will use a generalized linear mixed model with a random intercept for school, that the intraclass correlation coefficient observed in a pilot was 0.02, and that the sample size has been inflated accordingly before the trial can be considered adequately powered.',
 labs:[['Unit of randomization','School'],['Unit of outcome measurement','Individual child'],['Schools randomized','60 (30 per arm)'],['Stratification','District, free-meal eligibility'],['Primary outcome','PCR-confirmed respiratory infection'],['Intraclass correlation coefficient','0.02'],['Average cluster size','About 180 students'],['Design effect','1 + (m−1) × ICC'],['Planned analysis','Mixed model with random intercept'],['Reason for cluster design','Contamination within classrooms']],
 ask:'Which statement about this design is correct?',
 c:[
  ['Each child is an independent unit, so standard tests apply', 'Children within a school are correlated.'],
  ['This design needs fewer participants than individual randomization', 'It needs more.'],
  ['Cluster randomization eliminates the need for consent', 'Ethical review and consent are still needed in some form.'],
  ['This is a case-control study', 'It is experimental.'],
  ['This is a cluster randomized trial; outcomes within a cluster are correlated, so the analysis must account for clustering and more participants are needed than in individually randomized trials', 'Correct. Cluster randomization prevents contamination when an intervention is delivered at group level. The intracluster correlation coefficient (ICC) inflates the needed sample size (design effect = 1 + (m−1) × ICC). Analysis uses methods such as mixed models or generalized estimating equations.'],
  ['This is a crossover trial', 'Each school receives only one condition.']
 ], a:4,
 k:'Cluster randomized trial: randomize groups to avoid contamination; ICC inflates sample size (design effect); analyze with clustering methods.'
},
{
 id:'bs101', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators want to know whether an episode of heavy physical exertion can trigger an acute myocardial infarction within the following hour. They enroll 1,200 patients admitted with a first ST-elevation myocardial infarction and interview each one, usually within 4 days of admission and once hemodynamically stable, using a structured instrument that establishes the exact clock time of symptom onset and then asks in detail what the patient was doing in each of the 2 hours before onset, with prompts about lifting, shovelling, running, stair climbing and sexual activity, graded by metabolic equivalents. The same interview then establishes each patient\'s usual frequency of comparable heavy exertion over the preceding 12 months, from which the expected proportion of person-time spent in the hour after such exertion is calculated for that individual. The frequency of exertion in the hour immediately before infarction is then compared with that individual\'s own expected background frequency, so that each patient contributes both the hazard period and the reference person-time. No separate group of healthy people is enrolled. Because every comparison is made within one person, age, sex, smoking history, diabetes, lipid profile, coronary anatomy, socioeconomic position and every other characteristic that does not change over a year is identical in the compared periods. The investigators acknowledge that the exposure must be transient with a short induction time, and that recall of activity could be influenced by knowing the outcome.',
 labs:[['Cases enrolled','1,200'],['Separate control group','None'],['Hazard period','1 hour before onset'],['Reference exposure frequency','Patient’s own prior 12 months'],['Exposure','Heavy exertion, graded by METs'],['Interview timing','Within about 4 days'],['Fixed confounders controlled','All, by design'],['Required exposure character','Transient'],['Required effect character','Short induction time'],['Main threat to validity','Recall bias']],
 ask:'Which design is this, and what is its main advantage?',
 c:[
  ['A case-crossover design, which controls for stable patient characteristics because each case is compared with himself or herself at other times', 'Correct. Case-crossover designs study transient exposures with acute effects (exertion, anger, alcohol, air pollution). Comparing hazard periods with control periods in the same person removes confounding by fixed traits (genetics, sex, chronic disease). Weaknesses: recall bias and time-varying confounding.'],
  ['A cross-sectional study', 'It includes time sequence.'],
  ['A prospective cohort study', 'Cases are selected by outcome.'],
  ['An ecologic study', 'Uses individual data.'],
  ['A crossover trial with randomized exposure', 'Exposure is not assigned.'],
  ['A nested case-control study with matched outside controls', 'Controls are the cases themselves.']
 ], a:0,
 k:'Case-crossover: cases as own controls for transient exposures with acute effects; removes fixed confounders; recall bias risk.'
},
{
 id:'bs102', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A state health department investigates an outbreak of hepatitis A linked to a restaurant. Investigators interview 120 people who ate there during one week. Among them, 45 developed hepatitis A. Investigators want to know which food item was responsible and construct a table of attack rates. They also note that the dates of symptom onset span 15 to 45 days after the meals, that the restaurant shares a supplier with three other establishments, and that one food handler reported jaundice 3 weeks before the first customer became ill.',
 ex:[{t:'table',title:'Attack rates by food item',head:['Item','Ill / ate item','Attack rate if ate','Ill / did not eat','Attack rate if not eaten'],rows:[['Green salad','38 / 60','63%','7 / 60','12%'],['Chicken','20 / 55','36%','25 / 65','38%'],['Iced tea','30 / 80','38%','15 / 40','38%'],['Bread','40 / 100','40%','5 / 20','25%']]}],
 ask:'Which item is most likely the source, and which measure best supports that conclusion?',
 c:[
  ['The spread of onset dates over 30 days shows continuous exposure rather than a point source', 'This range matches hepatitis A\'s long incubation period after a short exposure.'],
  ['Iced tea, because it was consumed by most ill people', 'Attack rates are identical in those who did and did not drink it.'],
  ['Bread, because the largest number of ill people ate it', 'The number of cases reflects how many ate the item; the attack rates barely differ.'],
  ['Green salad, because it has both the highest attack rate among those who ate it and the lowest among those who did not, giving a relative risk of about 5.4', 'Correct. In an outbreak investigation, the suspect food usually shows a high attack rate among those who ate it and a low attack rate among those who did not; the relative risk (63%/12% ≈ 5.4) summarizes this. Items eaten by almost everyone (bread) show little contrast. The long, spread-out onset dates fit hepatitis A\'s incubation period of 15–50 days, and an infected food handler who prepared uncooked items is a common source. Control measures include vaccination or immune globulin for contacts and food handler education.'],
  ['No item can be implicated without a case-control study', 'A cohort (attack rate) analysis of people who shared the meals is the standard first approach.'],
  ['Green salad, because its odds ratio equals its relative risk in this design', 'The relative risk is calculable here and is the right measure, but the odds ratio is not equal to it when the outcome is common.'],
  ['Chicken, because cooked meat is the usual source of hepatitis A', 'Its attack rate is slightly lower among those who ate it, and hepatitis A spreads by the fecal-oral route, often through uncooked food.']
 ], a:3,
 k:'Outbreak investigation: compare attack rates (ill/exposed vs ill/unexposed); suspect item has high RR; onset spread over one incubation period = point source; hepatitis A incubation 15–50 days.'
},
{
 id:'cv156', s:'Cardiovascular', d:'Pharmacology',
 q:'A 71-year-old man has taken an antiarrhythmic for 2 years for recurrent atrial fibrillation after failed rate control. He now has 3 months of progressive dyspnea and dry cough, weight loss, heat intolerance and palpitations. His skin has a blue-gray tint on sun-exposed areas. Chest CT shows bilateral reticular opacities with high-attenuation areas in the lungs and liver. Eye exam shows corneal microdeposits.',
 labs:[['TSH','<0.01 mU/L'],['Free T4','3.6 ng/dL'],['ALT','112 U/L'],['DLCO','48% of predicted'],['ECG','QTc 510 ms, sinus bradycardia 52/min']],
 ask:'Which feature of the drug explains its wide range of organ toxicities?',
 c:[
  ['It binds digoxin in the plasma', 'It raises digoxin levels via P-gp inhibition.'],
  ['It is cleared unchanged by the kidney', 'It is hepatically metabolized.'],
  ['It is highly lipophilic and iodine-rich with a very long half-life, so it accumulates in tissues such as lung, liver, thyroid, skin and cornea', 'Correct. Amiodarone (class III, but with class I, II and IV effects) has a half-life of weeks to months and is ~37% iodine by weight. Toxicities: pulmonary fibrosis, hepatotoxicity, hypo- or hyperthyroidism (iodine load, thyroiditis), blue-gray skin and photosensitivity, corneal deposits, optic neuropathy, bradycardia and QT prolongation (torsades is uncommon). Monitor PFTs, LFTs and TFTs. It inhibits CYP enzymes (↑warfarin, digoxin).'],
  ['It is a strong CYP450 inducer', 'It is an inhibitor.'],
  ['It blocks only sodium channels in fast tissue', 'It blocks K⁺, Na⁺, Ca²⁺ channels and β receptors.'],
  ['It is a short-acting drug that must be given continuously IV', 'It is long-acting.']
 ], a:2,
 k:'Amiodarone: lipophilic, iodine-rich, long half-life → lung fibrosis, liver injury, hypo/hyperthyroid, blue-gray skin, corneal deposits; CYP/P-gp inhibitor.'
},
{
 id:'cv157', s:'Cardiovascular', d:'Microbiology',
 q:'A 46-year-old man who has lived in shelters and on the street for 3 years is brought to the emergency department by an outreach worker because of 2 months of fever, drenching night sweats and a 12-kg weight loss. He reports intense itching of the trunk and has been scratching at his seams and collar; he drinks heavily and has not seen a physician in years. He has no history of injection drug use, prior endocarditis, rheumatic fever or dental procedures, though his dentition is in poor repair. Temperature is 38.4 C, pulse is 102/min, respirations are 20/min, and blood pressure is 112/48 mm Hg with a wide pulse pressure. His clothing seams contain numerous insects and eggs, and there are excoriations and post-inflammatory hyperpigmentation over the upper back and waist. There is a new grade 3/6 early diastolic decrescendo murmur at the left sternal border with a water-hammer pulse, splinter hemorrhages in three nail beds, and a spleen palpable 4 cm below the left costal margin. There is no stigmata of injection drug use. Transesophageal echocardiography shows a 14-mm vegetation on the non-coronary cusp of the aortic valve with moderate regurgitation and no abscess. Three sets of blood cultures drawn before antibiotics show no growth at 5 days and are held and subcultured to 14 days with continued no growth; stains for fungi and acid-fast bacilli are negative. Serologic testing shows an IgG titer of 1:4096 against an organism transmitted by the insects found in his clothing, with a lower cross-reacting titer to a related species, and polymerase chain reaction of the valve after surgery confirms the organism.',
 labs:[['Blood cultures (3 sets, 14 days)','No growth'],['Serology IgG titer','1:4096 (<1:64)'],['Valve PCR','Positive for the suspected organism'],['Vegetation size','14 mm, aortic valve'],['Hemoglobin','9.4 g/dL (13.5-17.5)'],['Leukocyte count','11,200/mm3 (4,500-11,000)'],['Erythrocyte sedimentation rate','96 mm/h (0-15)'],['Rheumatoid factor','Positive'],['Q fever serology','Negative'],['HIV antibody','Negative']],
 ask:'Which organism is most likely?',
 c:[
  ['Rickettsia prowazekii', 'Epidemic typhus from lice, but causes rash and vasculitis, not endocarditis.'],
  ['Staphylococcus aureus', 'Grows readily; IV drug use.'],
  ['Enterococcus faecalis', 'Grows in culture; GU/GI source.'],
  ['Borrelia recurrentis', 'Louse-borne relapsing fever.'],
  ['Streptococcus viridans', 'Grows in blood cultures; dental source.'],
  ['Bartonella quintana', 'Correct. Bartonella quintana (trench fever) is transmitted by body lice in homeless or alcohol-using people; it is a leading cause of culture-negative endocarditis (with Coxiella burnetii). Diagnose by serology or PCR of valve tissue. Bartonella henselae causes cat scratch disease and bacillary angiomatosis. Treat with doxycycline plus gentamicin (or rifampin), often valve surgery.']
 ], a:5,
 k:'Culture-negative endocarditis: Bartonella quintana (body lice, homeless), Coxiella; serology/PCR; doxycycline + gentamicin.'
},
{
 id:'cv158', s:'Cardiovascular', d:'Pharmacology',
 q:'A 66-year-old man with chronic stable angina comes to the clinic because his symptoms continue to limit him. He had stenting of the left anterior descending artery 4 years ago and has diffuse residual disease in the circumflex and right coronary arteries that was judged unsuitable for further revascularization at catheterization 6 months ago. He has chest pressure after walking two level blocks or climbing one flight, relieved by rest and sublingual nitroglycerin, which he uses three or four times a week. He takes metoprolol succinate 200 mg daily and isosorbide mononitrate 120 mg daily, both at maximum doses, along with aspirin, clopidogrel, rosuvastatin and lisinopril. Temperature is 36.8 C, pulse is 56/min and regular, respirations are 16/min, and blood pressure is 104/62 mm Hg, so his cardiologist judges that no further reduction in heart rate or blood pressure can be tolerated and that an agent acting through a non-hemodynamic mechanism is needed. A drug is added that acts within the ischemic myocyte on a persistent inward sodium current that normally inactivates rapidly but remains enhanced during ischemia; by reducing sodium entry it limits reverse-mode sodium-calcium exchange, lessens cytosolic calcium overload, and thereby reduces diastolic wall tension and improves subendocardial perfusion without changing heart rate, blood pressure or contractility. Over 8 weeks his exercise tolerance improves to four blocks and his nitroglycerin use falls to once a week, with no change in pulse or blood pressure. A follow-up ECG shows a QTc of 438 ms compared with 430 ms at baseline, and his cardiologist reviews his other medications for inhibitors of the enzyme that metabolizes the new drug.',
 labs:[['Heart rate (before and after)','56/min, unchanged'],['Blood pressure (before and after)','104/62 mm Hg, unchanged'],['QTc (baseline)','430 ms (<460)'],['QTc (on therapy)','438 ms'],['Hemoglobin A1c','6.2% (<5.7)'],['Creatinine','1.1 mg/dL (0.6-1.2)'],['Potassium','4.3 mEq/L (3.5-5.0)'],['Left ventricular ejection fraction','52% (>=55)'],['Nitroglycerin use (before)','3-4 times weekly'],['Nitroglycerin use (after)','Once weekly']],
 ask:'What is the mechanism of the added drug?',
 c:[
  ['It activates potassium channels', 'Nicorandil, not this drug.'],
  ['It blocks L-type calcium channels in vascular smooth muscle', 'Would lower BP.'],
  ['It inhibits the funny current (If) in the SA node', 'Ivabradine lowers HR.'],
  ['It inhibits the late inward sodium current in ischemic myocytes, reducing sodium and then calcium overload and diastolic wall tension', 'Correct. Ranolazine blocks the late Na⁺ current, so less Na⁺ enters ischemic cells, less Ca²⁺ loads via the Na⁺/Ca²⁺ exchanger, diastolic relaxation improves and oxygen demand falls, without changing HR or BP. Mild QT prolongation; metabolized by CYP3A4 (avoid strong inhibitors). Used for chronic stable angina.'],
  ['It donates nitric oxide', 'Would lower BP.'],
  ['It blocks β1 receptors', 'Would lower HR.']
 ], a:3,
 k:'Ranolazine: late Na⁺ current inhibitor → ↓Ca²⁺ overload in ischemia; no HR/BP effect; mild QT prolongation; CYP3A4.'
},
{
 id:'cv159', s:'Cardiovascular', d:'Pathology',
 q:'A 68-year-old man comes to the clinic because of cramping pain in both calves that reliably begins after walking about two level blocks, forces him to stop, and resolves within 5 minutes of standing still, returning at the same distance each time. He has smoked a pack of cigarettes daily for 50 years and continues to smoke, has type 2 diabetes with a hemoglobin A1c of 8.1%, and has hyperlipidemia. He has no rest pain, no night pain relieved by dangling the leg, and no ulceration or gangrene; his symptoms have been stable for 2 years but now prevent him from walking his dog, which matters a great deal to him. He has no back pain, no symptoms relieved by leaning forward on a cart, and no neurologic claudication pattern. He has no history of heart failure, and his ejection fraction is normal. Temperature is 36.8 C, pulse is 74/min and regular, respirations are 16/min, and blood pressure is 148/84 mm Hg. Both lower legs show shiny, hairless, cool skin with thickened dystrophic toenails and delayed capillary refill of 4 seconds; there is pallor on elevation and dependent rubor after 30 seconds. Femoral pulses are normal and symmetric with no bruit, popliteal pulses are diminished, and dorsalis pedis and posterior tibial pulses are barely palpable bilaterally. There is no edema, no ulcer and intact sensation to monofilament. Resting ankle-brachial index is 0.62 on the right and 0.70 on the left, falling to 0.40 and 0.48 after treadmill exercise. Duplex ultrasonography shows bilateral superficial femoral artery stenoses with monophasic distal waveforms, and he is enrolled in supervised exercise therapy and counseled on smoking cessation while a statin and antiplatelet agent are optimized.',
 labs:[['Resting ankle-brachial index','0.62 right, 0.70 left (0.9-1.3)'],['Post-exercise ankle-brachial index','0.40 right, 0.48 left'],['Hemoglobin A1c','8.1% (<5.7)'],['LDL cholesterol','118 mg/dL (<70 for PAD)'],['Creatinine','1.2 mg/dL (0.6-1.2)'],['Left ventricular ejection fraction','58% (>=55)'],['Duplex ultrasound','Bilateral SFA stenoses, monophasic waveforms'],['Monofilament testing','Intact'],['Maximal walking distance','120 m'],['Hemoglobin','14.0 g/dL (13.5-17.5)']],
 ask:'Besides smoking cessation, exercise, a statin and antiplatelet therapy, which drug can improve his walking distance, and how?',
 c:[
  ['Propranolol, which reduces cardiac output', 'Does not improve claudication.'],
  ['Pentoxifylline as a potent vasodilator', 'Less effective; it improves RBC deformability.'],
  ['Cilostazol, which inhibits phosphodiesterase-3, raising cAMP to cause vasodilation and inhibit platelet aggregation', 'Correct. Peripheral artery disease: atherosclerosis of leg arteries; intermittent claudication reproducibly brought on by exercise and relieved by rest. ABI <0.9 diagnoses PAD (≤0.4 critical limb ischemia; >1.3 noncompressible calcified vessels). Cilostazol (PDE-3 inhibitor) improves walking distance; it is contraindicated in heart failure. Supervised exercise is very effective.'],
  ['Nitroglycerin, which dilates leg arteries most', 'Not effective for claudication.'],
  ['Hydrochlorothiazide, which lowers blood viscosity', 'Not used for claudication.'],
  ['Warfarin alone, which prevents atherosclerosis', 'Not indicated.']
 ], a:2,
 k:'PAD: claudication, ABI <0.9; risk smoking, diabetes; cilostazol (PDE-3 inhibitor, avoid in HF), exercise, statin, antiplatelet.'
},
{
 id:'cv160', s:'Cardiovascular', d:'Pharmacology',
 q:'A 57-year-old man comes to the clinic for follow-up 8 months after an inferior myocardial infarction treated with stenting of the right coronary artery. He takes aspirin 81 mg daily, ticagrelor, rosuvastatin and metoprolol, and he also takes ibuprofen 400 mg two or three times a day for chronic lumbar strain. He asks how a single small aspirin tablet taken once a day can protect him when his pharmacist told him the drug is almost entirely cleared from the bloodstream within 20 minutes of absorption, and why his physician instructed him to take the aspirin at least 30 minutes before any ibuprofen dose. To illustrate the point, serial platelet function studies are performed. After a single 81-mg aspirin dose, serum thromboxane B2 generated during whole-blood clotting falls by more than 95% within 1 hour and remains suppressed for the next 8 days, recovering gradually over the following week in parallel with the appearance of newly released platelets identified by elevated reticulated platelet fraction; arachidonic acid-induced aggregation is similarly abolished. In contrast, after a single 400-mg ibuprofen dose given during a washout period, thromboxane generation falls by 80% at 2 hours but has returned to baseline by 12 hours. Flow cytometry confirms that circulating platelets contain no detectable messenger RNA translation capacity for new enzyme synthesis, and megakaryocyte studies show that only platelets produced after the drug has cleared regain function.',
 labs:[['Serum thromboxane B2 after aspirin (1 h)','Reduced >95%'],['Serum thromboxane B2 after aspirin (day 8)','Still suppressed'],['Arachidonic acid aggregation after aspirin','Abolished'],['Serum thromboxane B2 after ibuprofen (2 h)','Reduced 80%'],['Serum thromboxane B2 after ibuprofen (12 h)','Baseline'],['Reticulated platelet fraction (day 9)','Elevated'],['Platelet count','244,000/mm3 (150,000-450,000)'],['Platelet lifespan','7-10 days'],['Bleeding history','None'],['Hemoglobin','14.2 g/dL (13.5-17.5)']],
 ask:'What explains the prolonged antiplatelet effect?',
 c:[
  ['Aspirin reversibly inhibits COX-2 only', 'It irreversibly acetylates both.'],
  ['Aspirin irreversibly acetylates COX-1 in platelets, which lack nuclei and cannot make new enzyme for their 7–10 day lifespan', 'Correct. Aspirin acetylates a serine in COX-1 (and COX-2), permanently blocking thromboxane A2 synthesis in anucleate platelets. Endothelial cells can make new COX, so prostacyclin recovers. Other NSAIDs (ibuprofen) inhibit reversibly; taking ibuprofen before aspirin can block aspirin access. Adverse effects: GI bleeding, Reye syndrome in children, aspirin-exacerbated respiratory disease, tinnitus at high doses.'],
  ['Aspirin blocks P2Y12 ADP receptors', 'That is clopidogrel.'],
  ['Aspirin has a very long plasma half-life', 'Plasma half-life is short.'],
  ['Aspirin is stored in platelet granules', 'Not the mechanism.'],
  ['Aspirin inhibits GPIIb/IIIa', 'That is abciximab, eptifibatide.']
 ], a:1,
 k:'Aspirin: irreversible COX acetylation; platelets (anucleate) lose TXA2 for 7–10 days; ibuprofen first can block it; GI bleed, Reye, AERD.'
},
{
 id:'cv161', s:'Cardiovascular', d:'Biochemistry',
 q:'A 2-year-old boy is brought to the clinic because of lifelong fatty, foul-smelling, pale stools that float and are difficult to flush, along with poor weight gain. Symptoms began when he was switched from exclusive breastfeeding to formula at 3 months of age and worsened with the introduction of table foods. His parents, who are first cousins, report four to six bulky stools a day, abdominal distension and a poor appetite. Over the past 4 months they have noticed that he walks with a wide-based unsteady gait, falls frequently, and has become clumsy reaching for objects. He has had no jaundice, no recurrent pneumonia, no chronic cough and no excessively salty taste to his skin. Temperature is 36.8 C, pulse is 110/min, respirations are 26/min, and blood pressure is 88/52 mm Hg. His weight is below the third percentile and his height is at the tenth percentile. The abdomen is protuberant with normal bowel sounds and no organomegaly. Neurologic examination shows diminished vibration and position sense in the toes, absent ankle reflexes, dysmetria on finger-to-nose testing and a wide-based ataxic gait. Funduscopic examination shows early pigmentary retinal changes. Sweat chloride testing is normal on two occasions and fecal elastase is normal, excluding cystic fibrosis and exocrine pancreatic insufficiency. Peripheral blood smear shows numerous erythrocytes with irregular, unevenly spaced spiky surface projections. Upper endoscopy with duodenal biopsy shows villi of normal height lined by enterocytes whose cytoplasm is distended with clear lipid droplets on oil red O staining. Lipoprotein studies show undetectable chylomicrons, very low density lipoprotein and low density lipoprotein.',
 labs:[['Total cholesterol','48 mg/dL (120-200)'],['LDL cholesterol','Undetectable'],['Triglycerides','14 mg/dL (<150)'],['Apolipoprotein B','Undetectable'],['Vitamin E','1.2 mcg/mL (5-20)'],['Vitamin A','12 mcg/dL (30-80)'],['INR','1.8 (0.9-1.1), corrects with vitamin K'],['Sweat chloride','24 mEq/L (<30)'],['Fecal elastase','480 mcg/g (>200)'],['Peripheral smear','Acanthocytes']],
 ask:'Which protein is defective?',
 c:[
  ['Apolipoprotein E', 'Dysbetalipoproteinemia with high remnants.'],
  ['LDL receptor', 'Causes very high LDL.'],
  ['ABCA1', 'Tangier disease: low HDL, orange tonsils.'],
  ['Pancreatic lipase', 'Fat maldigestion without acanthocytes or absent apoB.'],
  ['Lipoprotein lipase', 'Causes very high triglycerides.'],
  ['Microsomal triglyceride transfer protein, which loads lipids onto apoB to form chylomicrons and VLDL', 'Correct. Abetalipoproteinemia (AR, MTP mutation): no apoB-containing lipoproteins (chylomicrons, VLDL, LDL). Fat malabsorption, steatorrhea, lipid-laden enterocytes, acanthocytes, very low lipids and fat-soluble vitamin deficiency. Vitamin E deficiency causes spinocerebellar degeneration and retinitis pigmentosa. Treat with low-fat diet and high-dose vitamin E and A.']
 ], a:5,
 k:'Abetalipoproteinemia: MTP defect → no apoB lipoproteins; steatorrhea, acanthocytes, vitamin E deficiency (ataxia, retinopathy).'
},
{
 id:'cv162', s:'Cardiovascular', d:'Pharmacology',
 q:'Three patients are admitted to the intensive care unit in shock on the same night, and the team compares their hemodynamics before selecting vasoactive therapy. Patient 1 is a 68-year-old man with community-acquired pneumonia who is febrile to 39.2 C with a pulse of 124/min and blood pressure of 78/40 mm Hg that does not improve after 30 mL/kg of crystalloid. His extremities are warm and well perfused with bounding pulses, his lactate is 4.6 mmol/L, and a pulmonary artery catheter shows a cardiac index of 4.8 L/min/m2, a systemic vascular resistance index of 1,100 dyn-s/cm5/m2 and a pulmonary capillary wedge pressure of 10 mm Hg. Patient 2 is a 61-year-old man 6 hours after a large anterior ST-elevation myocardial infarction with a pulse of 112/min and blood pressure of 92/60 mm Hg; his extremities are cold and mottled, jugular venous pressure is 14 cm of water, there are diffuse crackles, and his catheter shows a cardiac index of 1.6 L/min/m2, a wedge pressure of 26 mm Hg and a systemic vascular resistance index of 3,200 dyn-s/cm5/m2. Patient 3 is a 29-year-old woman brought in 15 minutes after a bee sting with diffuse urticaria, lip and tongue swelling, inspiratory stridor, audible wheeze, a pulse of 136/min and blood pressure of 72/38 mm Hg. The team must match each patient to an agent and explain the receptor effects, including the differing roles of alpha-1 vasoconstriction, beta-1 inotropy and chronotropy, and beta-2 bronchodilation and mast cell stabilization.',
 labs:[['Patient 1 cardiac index','4.8 L/min/m2 (2.5-4.0)'],['Patient 1 SVR index','1,100 dyn-s/cm5/m2 (1,970-2,390)'],['Patient 1 wedge pressure','10 mm Hg (6-12)'],['Patient 1 lactate','4.6 mmol/L (0.5-2.2)'],['Patient 2 cardiac index','1.6 L/min/m2 (2.5-4.0)'],['Patient 2 wedge pressure','26 mm Hg (6-12)'],['Patient 2 SVR index','3,200 dyn-s/cm5/m2 (1,970-2,390)'],['Patient 3 blood pressure','72/38 mm Hg'],['Patient 3 findings','Urticaria, stridor, wheeze'],['Patient 3 tryptase','26 ng/mL (<11)']],
 ask:'Which pairing of drug and receptor effect fits these patients?',
 c:[
  ['Norepinephrine (mainly α1 with some β1) for patient 1, dobutamine (mainly β1 inotropy) for patient 2, epinephrine (α1, β1, β2) for patient 3', 'Correct. Septic shock: norepinephrine first-line to raise SVR. Cardiogenic shock with adequate BP: dobutamine increases contractility (β1 > β2, lowers afterload slightly); add norepinephrine if hypotensive. Anaphylaxis: IM epinephrine (α1 vasoconstriction, β1 inotropy, β2 bronchodilation and mast cell stabilization). Dopamine is dose-dependent (D1, β1, then α1) and more arrhythmogenic.'],
  ['Diphenhydramine alone for patient 3', 'Epinephrine is first-line.'],
  ['Dobutamine for patient 1', 'Dobutamine may worsen vasodilation.'],
  ['Phenylephrine (pure α1) for patient 2', 'Raises afterload, lowers cardiac output.'],
  ['Epinephrine for patient 1 first-line', 'Norepinephrine is first-line.'],
  ['Isoproterenol for patient 3', 'Causes hypotension (β2).']
 ], a:0,
 k:'Shock pressors: septic → norepinephrine; cardiogenic → dobutamine (± NE); anaphylaxis → IM epinephrine; phenylephrine pure α1.'
},
{
 id:'cv163', s:'Cardiovascular', d:'Pharmacology',
 q:'A 52-year-old Black woman comes to the emergency department because of sudden swelling of her lips and tongue that began 2 hours ago while she was eating breakfast. Six weeks ago she was started on a new medication for hypertension and stage 3 diabetic kidney disease with albuminuria, and she has tolerated it well apart from a persistent dry, tickling cough that began about 3 weeks after starting it and is worse at night; the cough is nonproductive and occurs without fever, sputum, wheeze or heartburn, and a chest radiograph obtained last week was normal. She has taken no nonsteroidal anti-inflammatory drugs, no new foods and no over-the-counter products, and she has no history of allergy, asthma, urticaria or prior angioedema. There is no family history of recurrent swelling episodes. Temperature is 36.9 C, pulse is 92/min, respirations are 18/min, and blood pressure is 138/84 mm Hg; oxygen saturation is 97% on room air. Her lips are markedly swollen and the tongue is enlarged and protruding, with a normal-appearing posterior pharynx, no stridor and a patent airway on flexible laryngoscopy. Strikingly, there is no urticaria, no pruritus, no flushing and no wheeze anywhere on examination, and she has no hypotension. Laboratory studies show a normal serum tryptase measured 90 minutes after onset, a normal C4 concentration and normal C1 esterase inhibitor antigenic and functional levels, excluding hereditary and acquired C1 inhibitor deficiency. She receives intramuscular epinephrine, antihistamines and glucocorticoids in the emergency department with little change over the following hours, and her swelling resolves gradually over 36 hours after the medication is stopped.',
 labs:[['Serum tryptase','4 ng/mL (<11)'],['C4','24 mg/dL (16-47)'],['C1 esterase inhibitor antigen','Normal'],['C1 esterase inhibitor function','Normal'],['Oxygen saturation','97% on room air'],['Blood pressure','138/84 mm Hg'],['Creatinine','1.6 mg/dL (0.6-1.2)'],['Potassium','4.9 mEq/L (3.5-5.0)'],['Urine albumin-creatinine ratio','640 mg/g (<30)'],['Chest radiograph','Normal']],
 ask:'What mechanism explains both side effects?',
 c:[
  ['Increased aldosterone', 'Aldosterone falls.'],
  ['Direct histamine release', 'Not the mechanism.'],
  ['IgE-mediated mast cell degranulation', 'Tryptase is normal and no urticaria.'],
  ['Inhibition of the enzyme that breaks down bradykinin, causing bradykinin accumulation', 'Correct. ACE (kininase II) degrades bradykinin. ACE inhibitors raise bradykinin (and substance P), causing dry cough (~10%) and angioedema (higher in Black patients); angioedema is not histamine-mediated, so antihistamines and epinephrine help little; icatibant or FFP may help. Switch to an ARB (low cross-reactivity). Never rechallenge after angioedema. Other effects: hyperkalemia, AKI in renal artery stenosis, teratogenicity.'],
  ['Increased angiotensin II', 'ACE inhibitors lower angiotensin II.'],
  ['C1 esterase inhibitor deficiency', 'C4 is normal.']
 ], a:3,
 k:'ACE inhibitor cough and angioedema: ↑bradykinin (ACE = kininase II); not histamine; switch to ARB; never rechallenge after angioedema.'
},
{
 id:'cv164', s:'Cardiovascular', d:'Physiology',
 q:'A 26-year-old woman comes to the emergency department because of palpitations that began abruptly 40 minutes ago while she was sitting at her desk. She describes a rapid, regular pounding in her chest and neck with mild lightheadedness and a sensation of fullness in her throat. She has had six similar episodes over the past 2 years, each starting and stopping suddenly, lasting 10 minutes to 2 hours, sometimes ending when she bears down or vomits. She has no chest pain, dyspnea at rest, syncope or exertional symptoms. She takes no medications, no stimulants and no decongestants, drinks one coffee a day and does not use cocaine or amphetamines. There is no family history of sudden death, cardiomyopathy or channelopathy. Temperature is 36.8 C, pulse is 186/min and regular, respirations are 20/min, and blood pressure is 108/68 mm Hg. She is anxious but well perfused; prominent regular rapid pulsations are visible in the neck veins. Cardiac examination shows a fast regular rhythm with a constant-intensity first heart sound and no murmur, and the lungs are clear. The 12-lead ECG shows a regular narrow-complex tachycardia at 186/min with a QRS duration of 88 ms, no visible P waves preceding the QRS complexes, and a small terminal positive deflection at the end of the QRS in lead V1 and a small terminal negative deflection in leads II, III and aVF that are absent on her baseline tracing from a previous visit. Carotid sinus massage and a modified Valsalva maneuver transiently slow the rate without terminating the tachycardia. A rapid 6-mg intravenous bolus followed by a saline flush restores sinus rhythm within 8 seconds, with a brief run of atrial ectopy and a few seconds of chest tightness, flushing and dyspnea that resolve spontaneously.',
 labs:[['Heart rate in tachycardia','186/min, regular'],['QRS duration','88 ms (<120)'],['P waves','Not visible before QRS; pseudo-R\' in V1'],['Baseline ECG (prior visit)','No pseudo-R\' in V1, no delta wave'],['Response to vagal maneuvers','Transient slowing only'],['Potassium','4.1 mEq/L (3.5-5.0)'],['Magnesium','2.0 mg/dL (1.7-2.2)'],['TSH','1.6 microU/mL (0.4-4.0)'],['Hemoglobin','13.2 g/dL (12-16)'],['Troponin I','0.02 ng/mL (<0.04)']],
 ask:'Which mechanism explains the arrhythmia and its termination?',
 c:[
  ['An accessory pathway conducting antegrade with a delta wave', 'Narrow complex without delta wave; WPW has a delta wave in sinus rhythm.'],
  ['Ventricular tachycardia', 'Wide complex.'],
  ['Sinus tachycardia', 'Normal P waves before QRS, gradual onset.'],
  ['Atrial flutter with 2:1 block', 'Flutter waves at ~300/min; ventricular rate near 150.'],
  ['Reentry using fast and slow pathways within the AV node, terminated by a drug that transiently blocks AV nodal conduction by activating A1 receptors and potassium channels', 'Correct. AV nodal reentrant tachycardia (most common paroxysmal SVT): typical form goes down the slow pathway and up the fast pathway, so atria and ventricles activate almost simultaneously. Adenosine (A1, Gi → ↑K⁺ current, ↓cAMP) blocks AV nodal conduction for seconds; side effects: flushing, chest discomfort, dyspnea, brief asystole. Theophylline/caffeine blunt it; dipyridamole increases it. Catheter ablation of the slow pathway is curative.'],
  ['Multifocal atrial tachycardia', 'Irregular with ≥3 P-wave shapes.']
 ], a:4,
 k:'AVNRT: dual AV nodal pathways reentry, retrograde P in/after QRS; adenosine (A1 → ↑K⁺, ↓cAMP) terminates; slow pathway ablation.'
},
{
 id:'cv165', s:'Cardiovascular', d:'Pharmacology',
 q:'A 64-year-old man with heart failure with reduced ejection fraction and type 2 diabetes comes to the clinic because of continued breathlessness. His ejection fraction has been 30% since an anterior myocardial infarction 3 years ago. He is already taking a maximally tolerated angiotensin receptor-neprilysin inhibitor, carvedilol 25 mg twice daily, spironolactone 25 mg daily and furosemide, and his blood pressure of 108/66 mm Hg and creatinine of 1.4 mg/dL limit further uptitration. He describes dyspnea on walking one block and climbing a single flight, corresponding to New York Heart Association class III, with two hospital admissions for decompensation in the past 18 months. His cardiologist adds a fourth agent shown in large randomized trials to reduce the composite of cardiovascular death and heart failure hospitalization, with benefit of similar magnitude in patients with and without diabetes, so that it is prescribed for the heart failure indication rather than for glycemic control. One week after starting the drug he reports that his home glucose readings have fallen by about 25 mg/dL and that he is urinating more often. Laboratory studies show a rise in creatinine from 1.4 to 1.6 mg/dL with a corresponding fall in estimated glomerular filtration rate, which his cardiologist explains is an expected early hemodynamic change that stabilizes and is followed by slower long-term decline in kidney function. Three weeks later he returns with 4 days of itching, erythema and a curd-like discharge under the foreskin; examination shows balanitis with satellite papules and potassium hydroxide preparation shows budding yeast with pseudohyphae.',
 labs:[['Fasting glucose (before)','148 mg/dL (70-100)'],['Fasting glucose (after)','122 mg/dL'],['Creatinine (before)','1.4 mg/dL (0.6-1.2)'],['Creatinine (1 week after)','1.6 mg/dL'],['Hemoglobin A1c','7.4% (<5.7)'],['Urine glucose','4+ (negative)'],['Serum bicarbonate','24 mEq/L (22-28)'],['Beta-hydroxybutyrate','0.3 mmol/L (<0.6)'],['Left ventricular ejection fraction','30% (>=55)'],['KOH preparation of discharge','Budding yeast with pseudohyphae']],
 ask:'What is the primary renal action of the added drug?',
 c:[
  ['Inhibition of sodium-glucose cotransporter 2 in the proximal tubule, causing glucosuria and natriuresis and restoring tubuloglomerular feedback', 'Correct. SGLT2 inhibitors (empagliflozin, dapagliflozin) block proximal glucose and Na⁺ reabsorption. More Na⁺ reaches the macula densa, causing afferent vasoconstriction, lowering intraglomerular pressure (renoprotective, initial small creatinine rise). Benefits in HFrEF/HFpEF and CKD regardless of diabetes. Adverse effects: genital mycotic infections, UTI, volume depletion, euglycemic DKA, Fournier gangrene (rare).'],
  ['Stimulation of GLP-1 receptors', 'GLP-1 agonists act on pancreas and brain.'],
  ['Block of NKCC2 in the thick ascending limb', 'Loop diuretic.'],
  ['Inhibition of DPP-4', 'Gliptins.'],
  ['Inhibition of neprilysin', 'Sacubitril.'],
  ['Block of ENaC', 'Amiloride.']
 ], a:0,
 k:'SGLT2 inhibitors: proximal glucosuria/natriuresis → TGF, ↓intraglomerular pressure; HF and CKD benefit; genital infections, euglycemic DKA.'
},
{
 id:'cv166', s:'Cardiovascular', d:'Pharmacology',
 q:'A 58-year-old man with a history of poorly controlled hypertension and chronic kidney disease presents with a blood pressure of 232/136 mm Hg, severe dyspnea, frothy pink sputum and diffuse crackles, and chest radiography shows bilateral alveolar pulmonary edema. He is intubated and started on a continuous intravenous infusion of a potent vasodilator that donates nitric oxide and relaxes both arterial resistance vessels and venous capacitance vessels, reducing afterload and preload simultaneously. His blood pressure and pulmonary edema improve over the first day, but because his pressure rises whenever the infusion is weaned he remains on a dose of 6 micrograms/kg/min into the third day, with a cumulative exposure well above what is usually considered safe. On the morning of day 3 he becomes agitated and then progressively confused and tachypneic despite adequate oxygenation; he is extubated and able to speak but cannot state the year. Temperature is 36.9 C, pulse is 108/min, respirations are 30/min, and blood pressure is 142/82 mm Hg. Oxygen saturation by pulse oximetry is 99% on 2 L by nasal cannula. The skin is flushed and warm. Blood drawn simultaneously from an arterial line and a central venous catheter is compared: the venous sample appears unexpectedly bright red, and the measured central venous oxygen saturation is 88% with an arteriovenous oxygen content difference of only 1.8 mL/dL, indicating markedly reduced tissue oxygen extraction despite rising lactate. Arterial blood gas analysis shows a high anion gap metabolic acidosis with a normal PaO2, and his renal function has worsened.',
 labs:[['Arterial pH','7.18 (7.35-7.45)'],['Bicarbonate','12 mEq/L (22-28)'],['Anion gap','24 mEq/L (8-12)'],['Lactate','9.4 mmol/L (0.5-2.2)'],['PaO2','118 mm Hg (75-105)'],['Central venous oxygen saturation','88% (60-80)'],['Arteriovenous oxygen content difference','1.8 mL/dL (4-5)'],['Creatinine','3.2 mg/dL (0.6-1.2), baseline 2.4'],['Hemoglobin','11.2 g/dL (13.5-17.5)'],['Methemoglobin','1.2% (<2)']],
 ask:'What is the mechanism of his toxicity?',
 c:[
  ['The drug causes hypotension with cardiogenic shock', 'Venous O₂ would be low in shock.'],
  ['The drug releases cyanide, which binds cytochrome c oxidase (complex IV) and blocks oxidative phosphorylation', 'Correct. Nitroprusside releases NO (raises cGMP, relaxing arteries and veins) plus 5 cyanide ions per molecule. Cyanide is converted by rhodanese and thiosulfate to thiocyanate (renally cleared; thiocyanate toxicity in renal failure). High-dose or prolonged infusions cause cyanide toxicity: lactic acidosis, high venous O₂ (tissues cannot extract O₂), confusion. Treat with sodium thiosulfate and hydroxocobalamin.'],
  ['The drug causes methemoglobinemia', 'Would cause chocolate-colored blood and low SpO₂.'],
  ['The drug causes reflex tachycardia and myocardial ischemia', 'Not this pattern.'],
  ['The drug produces formic acid', 'That is methanol.'],
  ['The drug inhibits the Na⁺/K⁺-ATPase', 'That is digoxin.']
 ], a:1,
 k:'Nitroprusside: NO donor (arterial + venous); cyanide toxicity (lactic acidosis, high venous O₂) → thiosulfate, hydroxocobalamin; thiocyanate in renal failure.'
},
{
 id:'cv167', s:'Cardiovascular', d:'Pharmacology',
 q:'A 67-year-old man with stable coronary artery disease comes to the clinic because his chest pain has become harder to control. Three months ago, a long-acting nitrate patch was added to his metoprolol and aspirin, and his angina improved for several weeks. To get the most benefit, he began wearing the patch around the clock, replacing it each morning without a break. Over the past month he has had exertional chest pain again when climbing one flight of stairs, about as often as before the patch was started. He also uses sublingual nitroglycerin, which still relieves his pain within 3 minutes. He has no chest pain at rest. He does not use phosphodiesterase-5 inhibitors. Pulse is 58/min and blood pressure is 128/76 mm Hg. Examination is normal. A resting ECG shows sinus bradycardia with no acute changes. A recent stress test showed the same area of reversible ischemia as one year ago, with no new defects.',
 ask:'Which change in management is most likely to restore the benefit of his patch, and why?',
 c:[
  ['Switch to a different nitrate patch brand, because the adhesive has lost absorption', 'Tolerance is pharmacologic and occurs with any continuously applied nitrate.'],
  ['Add sildenafil to boost cGMP in vascular smooth muscle', 'PDE-5 inhibitors with nitrates can cause dangerous hypotension.'],
  ['Stop metoprolol, because β-blockers block the vasodilator effect of nitrates', 'β-blockers complement nitrates by blunting reflex tachycardia.'],
  ['Add a second continuous patch to the other arm to overcome downregulated receptors', 'Nitrates do not act through a surface receptor, and more continuous exposure worsens tolerance.'],
  ['Remove the patch for 10–12 hours each day (usually overnight), because continuous exposure causes nitrate tolerance', 'Correct. Continuous nitrate exposure leads to tolerance within days. Proposed mechanisms include depletion of the enzymes and thiol groups that convert nitrates to nitric oxide (such as mitochondrial aldehyde dehydrogenase), oxidative stress, and reflex neurohormonal activation with fluid retention. A daily nitrate-free interval of 10–12 hours restores responsiveness. Nitrates mainly dilate veins, lowering preload and wall stress, which reduces myocardial oxygen demand.'],
  ['Double the patch strength, because his ischemia has progressed', 'His stress test is unchanged; the problem is tolerance, which a higher continuous dose does not overcome.']
 ], a:4,
 k:'Nitrate tolerance: continuous use depletes bioactivation (ALDH2, thiols), ↑oxidative stress; give a 10–12 h nitrate-free interval. Nitrates: venodilation → ↓preload.'
},
{
 id:'cv168', s:'Cardiovascular', d:'Pharmacology',
 q:'A 63-year-old woman with established coronary artery disease comes to the lipid clinic for follow-up. She had a drug-eluting stent placed in the right coronary artery 2 years ago and has had no further angina. Because she is at very high risk, her cardiologist has set a treatment goal for low-density lipoprotein cholesterol below 55 mg/dL. She has been taking atorvastatin 80 mg daily for 14 months; an earlier trial of rosuvastatin 40 mg caused disabling proximal myalgias that resolved on withdrawal and recurred on rechallenge, so atorvastatin is now considered her maximum tolerated statin. Her adherence is documented by pharmacy refill records, she follows a Mediterranean-style diet, walks 40 minutes daily and does not drink alcohol. Despite this, her LDL cholesterol remains 96 mg/dL on two measurements 6 weeks apart. Her triglycerides are 130 mg/dL, HDL cholesterol is 52 mg/dL, and lipoprotein(a) is not elevated. Thyroid studies, liver enzymes and creatine kinase are normal, and urinalysis shows no protein. Her physician adds a second oral agent, 10 mg daily, that acts at the brush border of the jejunal enterocyte rather than in the liver, and explains that by reducing the amount of dietary and biliary cholesterol entering the enterocyte it lowers hepatic cholesterol delivery and causes hepatocytes to upregulate their surface receptors for LDL. Six weeks later her LDL cholesterol has fallen by about 20% to 77 mg/dL, with no myalgias, and her transaminases remain normal.',
 labs:[['LDL cholesterol (on statin alone)','96 mg/dL (goal <55)'],['LDL cholesterol (after added drug)','77 mg/dL'],['Triglycerides','130 mg/dL (<150)'],['HDL cholesterol','52 mg/dL (>40)'],['Total cholesterol','158 mg/dL (<200)'],['ALT','24 U/L (10-40)'],['Creatine kinase','88 U/L (30-200)'],['TSH','2.1 microU/mL (0.4-4.0)'],['Lipoprotein(a)','18 nmol/L (<75)'],['Urine protein','Negative']],
 ask:'What is the mechanism of the added drug?',
 c:[
  ['It activates PPAR-α to raise lipoprotein lipase', 'Fibrates mainly lower TG.'],
  ['It binds bile acids in the gut', 'Bile acid sequestrants (cholestyramine) raise TG and cause GI upset.'],
  ['It inhibits lipolysis in adipose tissue', 'That is niacin.'],
  ['It blocks the Niemann-Pick C1-like 1 transporter, reducing intestinal cholesterol absorption and increasing hepatic LDL receptor expression', 'Correct. Ezetimibe inhibits NPC1L1 on enterocytes; less cholesterol reaches the liver, which upregulates LDL receptors and lowers LDL by ~15–25%. Usually added to a statin. Side effects are uncommon (mild GI, rare liver enzyme rise with statins).'],
  ['It is a monoclonal antibody against PCSK9', 'Injected, not oral.'],
  ['It inhibits HMG-CoA reductase', 'That is a statin.']
 ], a:3,
 k:'Ezetimibe: NPC1L1 inhibitor → ↓intestinal cholesterol absorption → ↑hepatic LDL receptors; lowers LDL ~20%; add to statin.'
},
{
 id:'cv169', s:'Cardiovascular', d:'Microbiology',
 q:'Three patients are referred by the same dental practice for advice about antibiotic prophylaxis before extraction of a lower molar, a procedure that will involve manipulation of gingival tissue and perforation of the oral mucosa. Patient 1 is a 68-year-old man who had a mechanical bileaflet prosthetic aortic valve placed 3 years ago for bicuspid aortic stenosis; he takes warfarin with a therapeutic INR and has had no prior endocarditis. His examination shows crisp mechanical valve clicks and no murmur of regurgitation. Patient 2 is a 41-year-old woman with mitral valve prolapse found on echocardiography 6 years ago, with a mid-systolic click, a late systolic murmur and mild mitral regurgitation; leaflets are myxomatous but not flail and left ventricular size and function are normal. She has no prosthetic material and no history of endocarditis. Patient 3 is a 24-year-old man who underwent complete surgical patch closure of a perimembranous ventricular septal defect 10 years ago; serial echocardiograms including one last month show no residual shunt, complete endothelialization of the patch, normal right heart pressures and no valvular lesion. None of the three is immunosuppressed, none has a cardiac transplant, and none has a history of rheumatic fever. All three have good oral hygiene apart from the single diseased tooth, no active oral infection, and no penicillin allergy. The dentist asks which of them, if any, should receive a single dose of an oral antibiotic 30 to 60 minutes before the procedure, and which agent and rationale apply.',
 labs:[['Patient 1 valve type','Mechanical bileaflet aortic prosthesis, 3 years'],['Patient 1 INR','2.6 (target 2.5-3.5)'],['Patient 2 echocardiogram','Mitral valve prolapse, mild regurgitation'],['Patient 2 prior endocarditis','None'],['Patient 3 repair','VSD patch closure 10 years ago'],['Patient 3 residual shunt','None on echocardiography'],['Patient 3 prosthetic material endothelialization','Complete'],['All: penicillin allergy','None'],['All: active oral infection','None'],['All: immunosuppression','None']],
 ask:'Which statement about antibiotic prophylaxis is correct?',
 c:[
  ['None needs prophylaxis', 'Prosthetic valve patients do.'],
  ['Patient 2 needs prophylaxis because MVP is high risk', 'MVP is not an indication.'],
  ['Prophylaxis is needed for all GI and GU procedures', 'Not recommended routinely.'],
  ['Vancomycin is the first-line prophylactic agent', 'Amoxicillin is first-line.'],
  ['All three patients need prophylaxis', 'Only highest-risk patients.'],
  ['Only patient 1 needs prophylaxis (e.g., amoxicillin before the procedure), because a prosthetic valve carries a high risk of adverse outcome from endocarditis', 'Correct. Infective endocarditis prophylaxis before dental procedures that manipulate gingiva or perforate mucosa is for highest-risk patients: prosthetic valves or prosthetic valve material, previous endocarditis, certain unrepaired or incompletely repaired cyanotic congenital heart disease (or within 6 months of repair with prosthetic material), and cardiac transplant with valvulopathy. MVP and repaired defects without residual leak do not need it. Viridans streptococci are the target; amoxicillin is first-line.']
 ], a:5,
 k:'IE dental prophylaxis (amoxicillin): prosthetic valve, prior IE, certain congenital heart disease, transplant valvulopathy; not MVP.'
},
{
 id:'cv170', s:'Cardiovascular', d:'Physiology',
 q:'A 22-year-old college student comes to the clinic because of 6 months of lightheadedness, palpitations, fatigue and difficulty concentrating that occur whenever she stands for more than a few minutes. Symptoms began 2 weeks after a febrile illness with sore throat and myalgias from which she otherwise recovered. She describes a pounding heartbeat, a sense that her thoughts are slowed, blurred vision and tremulousness within 2 to 5 minutes of standing in line or in the shower, all relieved within a minute of sitting or lying down. She has never lost consciousness, had a seizure, or injured herself in a fall. She also reports nausea, bloating, cold mottled hands and feet, and headaches. She has had no fever, weight loss, night sweats, heavy menstrual bleeding, diarrhea or heat intolerance, and she drinks about 2 L of fluid a day. She takes no medications, no diuretics and no stimulants, and does not use alcohol or recreational drugs. Temperature is 36.7 C, respirations are 14/min, and she is well hydrated on examination with moist mucous membranes and normal skin turgor. During a standardized 10-minute active stand test her heart rate is 72/min supine and rises progressively to 112/min at 3 minutes and 128/min at 10 minutes, while her blood pressure remains essentially unchanged at 112/70 mm Hg supine and 110/72 mm Hg at 10 minutes, with no fall of 20 mm Hg systolic or 10 mm Hg diastolic at any point; she reproduces her typical symptoms during the test. Acrocyanosis of the legs is noted on standing. ECG shows sinus rhythm with normal intervals, and echocardiography is normal.',
 labs:[['Supine heart rate','72/min'],['Heart rate at 10 min standing','128/min (rise of 56)'],['Supine blood pressure','112/70 mm Hg'],['Blood pressure at 10 min standing','110/72 mm Hg'],['Hemoglobin','13.4 g/dL (12-16)'],['Ferritin','42 ng/mL (12-150)'],['TSH','1.8 microU/mL (0.4-4.0)'],['Morning cortisol','16 mcg/dL (5-25)'],['ECG','Sinus rhythm, normal intervals'],['Echocardiogram','Normal']],
 ask:'Which description fits her condition?',
 c:[
  ['Inappropriate sinus tachycardia', 'Resting tachycardia, not posture-related.'],
  ['Hypertrophic cardiomyopathy', 'Echo is normal.'],
  ['Postural orthostatic tachycardia syndrome: a heart rate rise of ≥30/min within 10 minutes of standing without orthostatic hypotension', 'Correct. POTS: excessive standing tachycardia (≥30/min in adults; ≥40 in adolescents) with symptoms for ≥3 months and no orthostatic hypotension. More common in young women, often after viral illness. Mechanisms include reduced blood volume, venous pooling, autonomic neuropathy and hyperadrenergic states. Treatment: fluids, salt, compression, graded exercise; sometimes fludrocortisone, midodrine, low-dose β-blockers or ivabradine.'],
  ['Orthostatic hypotension: BP fall ≥20/10 mm Hg', 'BP was stable.'],
  ['Vasovagal syncope with bradycardia and hypotension', 'No syncope or bradycardia.'],
  ['Supraventricular tachycardia from reentry', 'Abrupt onset and offset, not posture-related.']
 ], a:2,
 k:'POTS: HR ↑ ≥30 within 10 min standing, no orthostatic hypotension; young women, post-viral; fluids, salt, compression, exercise.'
},
{
 id:'en122', s:'Endocrine', d:'Physiology',
 q:'A 19-year-old woman with anorexia nervosa (BMI 14.8) has had no periods for 10 months. She feels cold and tired. Pulse is 46/min and temperature 35.9°C. She has fine downy hair on her back and arms and dry skin.',
 labs:[['LH','0.8 mIU/mL (low)'],['FSH','2.1 mIU/mL'],['Estradiol','<20 pg/mL'],['TSH','1.6 mU/L'],['Free T4','0.9 ng/dL (low-normal)'],['Total T3','52 ng/dL (low)'],['Reverse T3','high'],['Cortisol (8 AM)','28 µg/dL (high)'],['GH','high'],['IGF-1','low'],['Leptin','very low']],
 ask:'Which mechanism explains her amenorrhea and the thyroid pattern?',
 c:[
  ['Primary hypothyroidism from autoimmune thyroiditis', 'TSH would be high.'],
  ['A prolactinoma suppressing GnRH', 'Not suggested.'],
  ['Low leptin and energy deficit suppress hypothalamic GnRH pulses, and peripheral deiodination shifts T4 to reverse T3 rather than T3 to save energy', 'Correct. Starvation endocrine adaptations: low leptin → ↓kisspeptin/GnRH → ↓LH/FSH, functional hypothalamic amenorrhea (with bone loss); ↓5′-deiodinase activity → low T3, high reverse T3, normal TSH (low-T3 syndrome); ↑cortisol (stress); GH resistance (↑GH, ↓IGF-1). Bradycardia, hypothermia, lanugo. Treatment is nutritional rehabilitation, watching for refeeding syndrome.'],
  ['Primary ovarian failure', 'FSH would be high.'],
  ['Central hypothyroidism from a pituitary tumor', 'Reverse T3 would not be high; the pattern fits starvation.'],
  ['Adrenal insufficiency', 'Cortisol is high.']
 ], a:2,
 k:'Starvation/anorexia: ↓leptin → ↓GnRH (amenorrhea), low T3/high rT3 with normal TSH, ↑cortisol, ↑GH/↓IGF-1; bradycardia, lanugo.'
},
{
 id:'en123', s:'Endocrine', d:'Pathology',
 q:'A 68-year-old woman comes to the clinic because her neck has swollen rapidly over 6 weeks. She has had Hashimoto thyroiditis for 20 years, confirmed by high-titer thyroid peroxidase antibodies, and has taken levothyroxine with a stable dose and normal thyroid-stimulating hormone. Over the past 6 weeks she has noticed a firm swelling in the front of her neck that has visibly enlarged week by week, and she now has a hoarse voice, a sensation of food sticking in her throat with solids, discomfort lying flat and a sense of tightness when she buttons her collar. She has had drenching night sweats and a 5-kg weight loss. She has no neck pain or tenderness, no fever, no history of head and neck irradiation and no family history of thyroid cancer. Temperature is 37.2 C, pulse is 84/min, respirations are 16/min, and blood pressure is 134/78 mm Hg. There is a large, firm to hard, non-tender goiter that is more prominent on the right, measuring about 8 cm, which moves with swallowing; it is not fixed to the overlying skin, and there is no fluctuance or erythema. There are two firm 1.5-cm right level III cervical lymph nodes. Flexible laryngoscopy shows reduced right vocal cord mobility. Ultrasonography shows a markedly hypoechoic, almost pseudocystic mass replacing much of the right lobe with increased through-transmission and no microcalcification, with a background of heterogeneous echotexture typical of chronic thyroiditis. Core needle biopsy shows sheets and effacing infiltrates of large atypical lymphoid cells with vesicular nuclei and prominent nucleoli permeating and destroying thyroid follicles, strongly positive for CD20 and CD79a and negative for thyroglobulin, TTF-1 and cytokeratin, with a Ki-67 index of 80%, on a background of dense lymphoplasmacytic thyroiditis with germinal centers and Hurthle cell change.',
 labs:[['TSH','2.1 microU/mL (0.4-4.0) on levothyroxine'],['Thyroid peroxidase antibody','High titer'],['Lactate dehydrogenase','486 U/L (100-250)'],['Ultrasound','Markedly hypoechoic right lobe mass'],['Core biopsy','Large atypical lymphoid cells destroying follicles'],['CD20 and CD79a','Positive'],['Thyroglobulin, TTF-1, cytokeratin','Negative'],['Ki-67 index','80%'],['Laryngoscopy','Reduced right cord mobility'],['Calcitonin','Normal']],
 ask:'What is the most likely diagnosis and its link to her history?',
 c:[
  ['Primary thyroid lymphoma (usually diffuse large B-cell or MALT type), which arises from chronic lymphocytic infiltration in Hashimoto thyroiditis', 'Correct. Primary thyroid lymphoma is rare but strongly associated with Hashimoto thyroiditis (chronic antigen stimulation). It presents as a rapidly enlarging goiter in older women with compressive symptoms. Diagnose by core biopsy with flow cytometry. Treat with chemotherapy (R-CHOP) ± radiation, not thyroidectomy.'],
  ['Subacute granulomatous thyroiditis', 'Painful, after viral infection.'],
  ['Anaplastic thyroid carcinoma', 'Also rapid, but pleomorphic spindle/giant cells, cytokeratin positive, not CD20.'],
  ['Medullary carcinoma', 'C cells, calcitonin, amyloid.'],
  ['Papillary thyroid carcinoma', 'Slow; Orphan Annie nuclei, psammoma bodies.'],
  ['Riedel thyroiditis', 'Fibrosis without atypical lymphoid sheets.']
 ], a:0,
 k:'Primary thyroid lymphoma (DLBCL/MALT): rapidly enlarging goiter in older women with Hashimoto; CD20+; chemotherapy ± radiation.'
},
{
 id:'en124', s:'Endocrine', d:'Histology',
 q:'A single enlarged parathyroid gland removed from a 55-year-old woman with primary hyperparathyroidism is compared microscopically with a normal gland obtained at autopsy from an age-matched control. The patient had a preoperative calcium of 11.6 mg/dL, an intact parathyroid hormone of 164 pg/mL, a phosphate of 2.3 mg/dL, a 24-hour urine calcium of 390 mg, osteoporosis at the distal radius and two calcium oxalate stones; her intraoperative parathyroid hormone fell by 78% ten minutes after excision of the lesion, and the other three glands appeared normal. The normal control gland is a thin encapsulated ovoid organ in which roughly 40% of the volume is mature adipose tissue interspersed among epithelial cells arranged in cords and nests within a rich capillary network. Two epithelial populations are present. The more numerous cells are small and polygonal with indistinct borders, a pale faintly eosinophilic to clear cytoplasm rich in glycogen, a centrally placed round nucleus with dense chromatin, and, on electron microscopy, a well-developed Golgi apparatus with numerous dense-core membrane-bound secretory granules 200 to 400 nm in diameter. The second population, scanty at birth and increasing steadily with age to form scattered nodules by the sixth decade, consists of larger cells with sharply defined borders and an intensely eosinophilic, finely granular cytoplasm that on electron microscopy is packed almost entirely with mitochondria and contains few secretory granules. The resected lesion is a 2.1-g encapsulated nodule in which almost all stromal fat has disappeared and which consists of monotonous sheets and trabeculae of the first cell type, with a compressed rim of normal gland containing fat at one edge.',
 labs:[['Calcium (preoperative)','11.6 mg/dL (8.5-10.2)'],['Intact parathyroid hormone','164 pg/mL (15-65)'],['Phosphate','2.3 mg/dL (2.5-4.5)'],['24-hour urine calcium','390 mg (100-300)'],['Intraoperative PTH fall','78% at 10 minutes'],['Adenoma weight','2.1 g (normal gland 30-50 mg)'],['Stromal fat in normal gland','~40% of volume'],['Stromal fat in adenoma','Almost absent'],['First cell type granules','200-400 nm, dense-core'],['Second cell type cytoplasm','Packed with mitochondria']],
 ask:'Which cells secrete parathyroid hormone?',
 c:[
  ['The oxyphil cells', 'Their function is unclear; not the main PTH source.'],
  ['The zona glomerulosa cells', 'Adrenal cortex.'],
  ['The follicular cells', 'Thyroid cells make T4/T3.'],
  ['The parafollicular C cells', 'C cells are in the thyroid and secrete calcitonin.'],
  ['The chief cells, which sense serum calcium through the calcium-sensing receptor and secrete PTH', 'Correct. Parathyroid chief cells contain PTH granules and the CaSR (a Gq-coupled receptor); high calcium suppresses PTH. Oxyphil cells (mitochondria-rich, eosinophilic) increase with age and have unclear function. Parathyroids arise from the 3rd (inferior) and 4th (superior) pharyngeal pouches. Adenomas show reduced stromal fat. Cinacalcet sensitizes the CaSR to calcium.'],
  ['The adipocytes', 'Stromal fat.']
 ], a:4,
 k:'Parathyroid: chief cells secrete PTH (CaSR); oxyphil cells mitochondria-rich, ↑ with age; adenoma loses fat.'
},
{
 id:'en125', s:'Endocrine', d:'Biochemistry',
 q:'In a metabolic physiology laboratory, investigators compare glycogen handling in liver and skeletal muscle. In the first arm of the study, mice are fasted for 12 hours with free access to water. Serial measurements show that hepatic glycogen content falls from 55 to 9 mg/g of tissue over the fast while arterial glucose is maintained between 88 and 78 mg/dL, and hepatic venous sampling shows net glucose release from the liver throughout. Infusion of labeled glucagon during the fast accelerates hepatic glycogen breakdown and raises hepatic glucose output within minutes. In the second arm, resting mice are made to run on a treadmill until exhaustion; gastrocnemius glycogen falls from 42 to 6 mg/g, intramuscular glucose-6-phosphate and lactate rise sharply, and arteriovenous sampling across the hindlimb shows that the muscle releases abundant lactate and pyruvate but no measurable free glucose into the circulation at any time point, even when arterial glucose is lowered experimentally. Epinephrine infusion and direct electrical stimulation both accelerate glycogen breakdown in muscle, whereas glucagon infusion has no effect on muscle glycogen. Western blotting and enzyme activity assays of microsomal fractions show that hepatocytes contain an abundant catalytic subunit anchored in the endoplasmic reticulum membrane with its active site facing the lumen, together with transporters for its substrate and products, whereas skeletal muscle has no detectable activity of this enzyme. Mice with a liver-specific knockout of that catalytic subunit become profoundly hypoglycemic during fasting and accumulate hepatic glycogen and lactate, reproducing a human glycogen storage disease.',
 labs:[['Hepatic glycogen (fed)','55 mg/g'],['Hepatic glycogen (12 h fast)','9 mg/g'],['Arterial glucose (12 h fast)','78 mg/dL (70-100)'],['Hepatic venous glucose','Net release'],['Muscle glycogen (rest)','42 mg/g'],['Muscle glycogen (exhaustion)','6 mg/g'],['Hindlimb glucose release','None detectable'],['Hindlimb lactate release','Markedly increased'],['Hepatic microsomal enzyme activity','Abundant'],['Muscle enzyme activity','Not detectable']],
 ask:'Which enzyme explains the difference?',
 c:[
  ['Glycogen phosphorylase', 'Both tissues have it (different isoforms).'],
  ['Glucokinase', 'In liver and β cells; traps glucose, does not release it.'],
  ['Phosphoglucomutase', 'Both have it.'],
  ['Glucose-6-phosphatase, which lets liver release free glucose from glucose-6-phosphate; muscle uses its glycogen only for itself', 'Correct. Liver (and kidney) express glucose-6-phosphatase, so liver glycogen supports blood glucose. Muscle lacks it, so muscle glycogen fuels muscle contraction (glycolysis). Glucagon receptors are in liver, not muscle; muscle glycogenolysis responds to epinephrine and Ca²⁺/AMP. Von Gierke disease (G6Pase deficiency) causes fasting hypoglycemia, lactic acidosis, hepatomegaly; McArdle disease (muscle phosphorylase) causes exercise intolerance.'],
  ['Debranching enzyme', 'Both have it.'],
  ['Hexokinase', 'Muscle has hexokinase.']
 ], a:3,
 k:'Liver has glucose-6-phosphatase → releases glucose; muscle lacks it (glycogen for own use); glucagon acts on liver, epinephrine/Ca²⁺/AMP on muscle.'
},
{
 id:'en126', s:'Endocrine', d:'Pharmacology',
 q:'A 44-year-old woman comes to the clinic 3 weeks after total thyroidectomy with central neck dissection for papillary thyroid carcinoma. All four parathyroid glands were devascularized during the dissection and one was autotransplanted into the sternocleidomastoid muscle; her parathyroid hormone measured on the first postoperative day was undetectable and remains undetectable now, establishing permanent surgical hypoparathyroidism. She was discharged on calcium carbonate 1,500 mg of elemental calcium in divided doses and levothyroxine. Despite taking every calcium dose with meals, she continues to have daily perioral and fingertip tingling, painful cramping in the hands and calves, and two episodes of carpal spasm while carrying grocery bags; she has also had one brief episode of laryngeal tightness. She has no diarrhea or malabsorption, her magnesium is normal, and she takes no proton pump inhibitor, loop diuretic or bisphosphonate. Temperature is 36.8 C, pulse is 76/min, respirations are 14/min, and blood pressure is 118/74 mm Hg. Chvostek sign is present, and inflation of a blood pressure cuff above systolic pressure for 3 minutes reproduces carpal spasm. There is no papilledema, no cataract and no basal ganglia calcification on a head CT obtained for headache. Laboratory studies show persistent hypocalcemia with hyperphosphatemia, an undetectable parathyroid hormone, a normal 25-hydroxyvitamin D from her multivitamin, and a low 1,25-dihydroxyvitamin D with low urinary calcium excretion. Her endocrinologist adds a vitamin D preparation that is already 1-alpha-hydroxylated and therefore does not require renal activation, and arranges monitoring of serum calcium, phosphate and 24-hour urinary calcium, with a plan to add a thiazide if hypercalciuria develops.',
 labs:[['Calcium','7.2 mg/dL (8.5-10.2)'],['Ionized calcium','0.92 mmol/L (1.1-1.4)'],['Phosphate','5.6 mg/dL (2.5-4.5)'],['Parathyroid hormone','<6 pg/mL (15-65)'],['25-hydroxyvitamin D','36 ng/mL (30-100)'],['1,25-dihydroxyvitamin D','12 pg/mL (18-72)'],['Magnesium','2.1 mg/dL (1.7-2.2)'],['24-hour urine calcium','62 mg (100-300)'],['Albumin','4.2 g/dL (3.5-5.0)'],['QTc','478 ms (<460 women)']],
 ask:'Why is this form of vitamin D chosen?',
 c:[
  ['Calcitriol increases calcitonin release', 'Not the mechanism.'],
  ['Without PTH, the kidney cannot adequately activate 1α-hydroxylase, so active calcitriol is needed to raise intestinal calcium absorption', 'Correct. PTH stimulates renal 1α-hydroxylase. In hypoparathyroidism, 25-OH D is normal but 1,25-(OH)₂D is low. Calcitriol (or alfacalcidol) bypasses this step. Without PTH, renal calcium reabsorption is low, so hypercalciuria and stones can occur; thiazides help. Recombinant PTH is an option. Monitor calcium and urine calcium.'],
  ['Calcitriol directly stimulates PTH secretion', 'It suppresses PTH.'],
  ['Cholecalciferol is stored in fat for months', 'That is the reason not to rely on it here.'],
  ['Her liver cannot make 25-OH D', '25-OH D is normal.'],
  ['Calcitriol lowers phosphate absorption', 'It increases phosphate absorption.']
 ], a:1,
 k:'Hypoparathyroidism: no PTH → ↓1α-hydroxylase → low calcitriol; give calcitriol + calcium; watch hypercalciuria (thiazide), recombinant PTH option.'
},
{
 id:'en127', s:'Endocrine', d:'Pathology',
 q:'A 29-year-old man comes to the clinic because of 5 months of fatigue, low libido, loss of morning erections, a 7-kg weight gain, cold intolerance, constipation and low mood. Eight months ago he sustained a severe traumatic brain injury in a motorcycle crash, with a Glasgow Coma Scale score of 6 at the scene, a transverse fracture through the sphenoid bone and sella floor, diffuse axonal injury and a small subarachnoid hemorrhage; he required 9 days of mechanical ventilation and 6 weeks of inpatient rehabilitation. During the first 2 weeks after injury he had polyuria with dilute urine requiring desmopressin, which was tapered and stopped by week 3, and he has had no polyuria, nocturia or excessive thirst since. He has made a good cognitive recovery and has returned to part-time work. He takes no opioids, no glucocorticoids and no anabolic steroids. Temperature is 36.5 C, pulse is 58/min, respirations are 14/min, and blood pressure is 104/66 mm Hg with no orthostatic change. He has coarse dry skin, a delayed relaxation phase of the ankle reflexes, decreased body and facial hair requiring shaving only twice a week, soft testes measuring 12 mL bilaterally, and no gynecomastia or galactorrhea. There is no hyperpigmentation of the palmar creases or buccal mucosa. Visual fields are full to confrontation and formal perimetry. Laboratory studies show low free thyroxine with an inappropriately low-normal thyroid-stimulating hormone, low total and free testosterone with low luteinizing and follicle-stimulating hormones, a low morning cortisol with an inappropriately low ACTH and a subnormal cortisol response to cosyntropin, a low IGF-1 with a blunted growth hormone response to glucagon stimulation, and a mildly elevated prolactin; magnetic resonance imaging shows a partially empty sella with thinning of the pituitary stalk.',
 labs:[['Free T4','0.5 ng/dL (0.8-1.8)'],['TSH','1.1 microU/mL (0.4-4.0)'],['Total testosterone','108 ng/dL (300-1,000)'],['LH / FSH','1.2 / 1.8 mIU/mL (both low-normal)'],['Morning cortisol','3.2 mcg/dL (5-25)'],['ACTH','9 pg/mL (10-60)'],['60-minute cortisol after cosyntropin','13 mcg/dL (>18)'],['IGF-1','Low for age'],['Prolactin','32 ng/mL (<20 men)'],['Pituitary MRI','Partially empty sella, thin stalk']],
 ask:'What is the mechanism of his hormone deficiencies?',
 c:[
  ['Primary adrenal insufficiency', 'ACTH would be high.'],
  ['Prolactinoma', 'Not suggested.'],
  ['Sheehan syndrome', 'Postpartum.'],
  ['Primary hypothyroidism', 'TSH would be high.'],
  ['Primary testicular failure', 'LH and FSH would be high.'],
  ['Injury to the hypothalamus, pituitary stalk or the vessels of the portal system causes secondary (central) hypopituitarism', 'Correct. Traumatic brain injury and subarachnoid hemorrhage commonly cause hypopituitarism (GH and gonadotropins most often, then ACTH and TSH), from shear injury to the stalk or portal vessels. Labs show low target hormones with inappropriately low or normal trophic hormones. Replace cortisol before thyroid hormone to avoid adrenal crisis. Transient diabetes insipidus is common early.']
 ], a:5,
 k:'Post-TBI hypopituitarism: low target hormones with inappropriately normal/low trophic hormones; replace cortisol before thyroxine.'
},
{
 id:'en128', s:'Endocrine', d:'Pharmacology',
 q:'A 34-year-old woman with type 1 diabetes of 19 years\' duration comes to the endocrine clinic because of large postprandial glucose excursions. She uses an insulin pump with a well-titrated basal rate and carbohydrate-to-insulin ratio, counts carbohydrates accurately with the help of a dietitian, and pre-boluses 15 minutes before meals, yet her continuous glucose monitor shows a rise from 110 mg/dL before breakfast to 280 to 320 mg/dL at 90 minutes, followed by a fall toward target by 4 hours; her time in range is 52% with a hemoglobin A1c of 8.3% and no nocturnal hypoglycemia. She has no gastroparesis symptoms, no celiac disease and normal thyroid function. Because her beta cells no longer secrete either of the two hormones normally stored and released together from the secretory granule, her endocrinologist adds a subcutaneous injection taken immediately before each meal containing a synthetic analogue of the 37-amino-acid peptide that is co-packaged with insulin in beta-cell granules and co-secreted with it in a roughly 1 to 100 molar ratio; the native peptide is unsuitable as a drug because it aggregates into amyloid fibrils, so three proline substitutions were introduced. The analogue slows gastric emptying, suppresses the inappropriate postprandial rise in glucagon, and increases satiety through area postrema signaling. The endocrinologist explains that at the same time as the new injection is started, her mealtime rapid-acting insulin dose must be cut by half, with gradual retitration afterward, and that the most common adverse effect is nausea.',
 labs:[['Hemoglobin A1c','8.3% (<5.7)'],['Time in range (CGM)','52% (>70 target)'],['Pre-breakfast glucose','110 mg/dL (70-100)'],['90-minute postprandial glucose','280-320 mg/dL'],['4-hour postprandial glucose','Near target'],['Fasting C-peptide','<0.1 ng/mL (0.8-3.1)'],['Gastric emptying study','Normal'],['Tissue transglutaminase antibody','Negative'],['TSH','1.9 microU/mL (0.4-4.0)'],['Mealtime insulin dose change','Reduced by 50% at initiation']],
 ask:'Why is the mealtime insulin dose reduced?',
 c:[
  ['The drug (an amylin analog) slows glucose absorption and suppresses glucagon, so full insulin doses risk severe hypoglycemia', 'Correct. Pramlintide is an amylin analog used in type 1 and insulin-treated type 2 diabetes. Amylin (co-secreted with insulin; absent in type 1) slows gastric emptying, suppresses postprandial glucagon and promotes satiety. Adverse effects: severe hypoglycemia (reduce prandial insulin), nausea. Amylin forms islet amyloid in type 2 diabetes.'],
  ['The drug inhibits DPP-4', 'Gliptins are oral.'],
  ['The drug increases insulin sensitivity through PPAR-γ', 'That is a TZD.'],
  ['The drug is a long-acting insulin', 'It is an amylin analog.'],
  ['The drug stimulates insulin secretion from β cells', 'Type 1 diabetes has no β-cell function.'],
  ['The drug blocks renal glucose reabsorption', 'That is an SGLT2 inhibitor.']
 ], a:0,
 k:'Pramlintide: amylin analog; ↓gastric emptying, ↓glucagon, satiety; T1 and T2 DM; cut mealtime insulin to avoid hypoglycemia.'
},
{
 id:'en129', s:'Endocrine', d:'Physiology',
 q:'A 7-year-old girl is brought to the clinic by her mother because of body odor and pubic hair. For about 6 months the mother has noticed an adult-type axillary odor requiring deodorant, oily skin with a few comedones on the forehead, and a small amount of fine, slightly curled dark hair along the labia majora. There has been no breast development, no vaginal bleeding or discharge, no clitoral enlargement and no voice change, and the mother specifically denies that the girl has grown out of her clothes faster than her classmates. Her growth records show that she has tracked steadily along the 60th percentile for height since age 3 with a height velocity of 5.8 cm per year over the past 2 years, and her weight is at the 70th percentile. She takes no medications, uses no topical products containing hormones, and no adult in the household uses testosterone gel. There is no family history of congenital adrenal hyperplasia, early puberty or infertility, although her mother had irregular periods and acne as a teenager. Temperature is 36.8 C, pulse is 88/min, respirations are 18/min, and blood pressure is 98/60 mm Hg. Examination shows Tanner stage 1 breasts with no palpable glandular tissue beneath the areolae, Tanner stage 2 pubic hair, scant axillary hair, mild facial seborrhea, no acanthosis nigricans, no cafe-au-lait macules, a normal clitoris and an estrogenized-appearing but prepubertal vaginal mucosa; there is no abdominal or adnexal mass. A left hand and wrist radiograph read by two observers gives a bone age of 8 years against a chronologic age of 7 years 2 months. Pelvic ultrasound shows a prepubertal uterus with no endometrial stripe and ovarian volumes of 1.1 mL.',
 labs:[['LH','0.2 mIU/mL (prepubertal <0.3)'],['FSH','1.4 mIU/mL (prepubertal)'],['Estradiol','<10 pg/mL (undetectable)'],['DHEA-sulfate','92 mcg/dL (mildly high for age 7)'],['Total testosterone','12 ng/dL (<20 prepubertal)'],['17-hydroxyprogesterone (morning)','68 ng/dL (<200)'],['Bone age','8 years (chronologic 7 years 2 months)'],['Height velocity','5.8 cm/year (normal)'],['Uterine size on ultrasound','Prepubertal, no stripe'],['Ovarian volume','1.1 mL (prepubertal)']],
 ask:'What explains her findings?',
 c:[
  ['Central precocious puberty', 'LH/FSH would be pubertal with breast development.'],
  ['An adrenal carcinoma', 'Rapid virilization and very high DHEA-S.'],
  ['Premature adrenarche: early maturation of the adrenal zona reticularis increases DHEA and DHEA-S, causing pubic hair and body odor without activating the gonadal axis', 'Correct. Adrenarche is maturation of the zona reticularis (around 6–8 years), independent of GnRH. Adrenal androgens (DHEA, DHEA-S, androstenedione) are converted peripherally to testosterone/DHT. Premature adrenarche is usually benign but is linked to obesity, insulin resistance and later PCOS. Exclude nonclassic CAH (high 17-OHP) and androgen-secreting tumors (rapid virilization, very high DHEA-S).'],
  ['Classic congenital adrenal hyperplasia', '17-OHP would be high.'],
  ['An estrogen-secreting ovarian tumor', 'Breast development and high estradiol.'],
  ['McCune-Albright syndrome', 'Café-au-lait spots, bone lesions, gonadotropin-independent puberty.']
 ], a:2,
 k:'Premature adrenarche: zona reticularis DHEA/DHEA-S → pubic hair, odor, no gonadal activation; rule out NCCAH and tumors; link to PCOS.'
},
{
 id:'en130', s:'Endocrine', d:'Physiology',
 q:'A 27-year-old woman, gravida 1, at 9 weeks of gestation comes to the emergency department because of 3 weeks of relentless nausea and vomiting. She vomits 8 to 12 times a day, cannot keep down solids or liquids, and has lost 4.5 kg, about 6% of her pre-pregnancy weight of 72 kg. She also reports a fine tremor of the hands, a racing heartbeat, difficulty sleeping and feeling uncomfortably warm, all of which began after the vomiting started. She has never had thyroid disease, takes no thyroid hormone, iodine, amiodarone or biotin supplements, and has no family history of Graves disease. She has no neck swelling or pain, no eye symptoms and no pretibial skin changes. Temperature is 36.9 C, pulse is 118/min and regular, respirations are 18/min, and blood pressure is 102/64 mm Hg supine with an orthostatic fall to 86/54 mm Hg. She has dry mucous membranes, decreased skin turgor and a capillary refill time of 3 seconds. There is a fine postural tremor of the outstretched hands and warm, moist palms. Critically, the thyroid gland is neither enlarged nor tender on careful palpation, there is no bruit, there is no proptosis, lid lag, periorbital edema or diplopia, and the shins are normal. Urinalysis shows 3+ ketones with a specific gravity of 1.032. Pelvic ultrasonography shows a dichorionic diamniotic twin gestation with two live embryos at 9 weeks and no molar tissue or theca lutein cysts. Thyroid studies show a suppressed thyroid-stimulating hormone with a modestly elevated free thyroxine and normal total triiodothyronine, with negative thyrotropin receptor antibodies.',
 labs:[['TSH','0.02 microU/mL (0.4-4.0)'],['Free T4','2.4 ng/dL (0.8-1.8)'],['Total T3','168 ng/dL (80-200)'],['Thyrotropin receptor antibody','Negative'],['Beta-hCG','318,000 mIU/mL (markedly high for 9 weeks)'],['Potassium','3.1 mEq/L (3.5-5.0)'],['Bicarbonate','30 mEq/L (22-28)'],['Urine ketones','3+'],['Weight loss','6% of pre-pregnancy weight'],['Thyroid ultrasound','Normal size, normal vascularity']],
 ask:'What is causing her thyroid findings?',
 c:[
  ['Graves disease with stimulating antibodies', 'Antibodies are negative.'],
  ['Painless postpartum thyroiditis', 'Occurs after delivery.'],
  ['Exogenous thyroid hormone use', 'Not suggested.'],
  ['Toxic multinodular goiter', 'No goiter.'],
  ['hCG, which shares a common α subunit and structural similarity with TSH, stimulates the TSH receptor when levels are very high', 'Correct. Gestational transient thyrotoxicosis: hCG peaks at 10–12 weeks and weakly activates TSH receptors, lowering TSH and raising free T4. More pronounced with hyperemesis gravidarum, multiple gestations and molar pregnancy. It resolves by mid-pregnancy; supportive care, no antithyroid drugs usually. Graves disease is distinguished by TSH receptor antibodies, goiter and eye signs.'],
  ['Pituitary TSH-secreting adenoma', 'TSH would be normal or high.']
 ], a:4,
 k:'Gestational transient thyrotoxicosis: high hCG (twins, mole, hyperemesis) stimulates TSH receptor; low TSH, mild ↑FT4; resolves by mid-pregnancy.'
},
{
 id:'et127', s:'Ethics & communication', d:'Ethics',
 q:'A 16-year-old girl comes alone to a community health center on a weekday afternoon, having taken two buses after school, and asks for a pregnancy test. She tells the medical assistant she thinks she might be pregnant because her period is 6 weeks late. A urine test is positive, and a transvaginal ultrasound estimates a single intrauterine gestation at 8 weeks and 2 days. When the clinician gives her the result she becomes tearful, covers her face, and says repeatedly that her parents cannot find out: she describes her father as \'very strict\', says he has told her he would throw her out if she \'got herself in trouble\', and says her mother would side with him. She has not told her 17-year-old boyfriend, who attends the same school and with whom she has been in a relationship for 11 months; she says the relationship is consensual, that he has never hurt or threatened her, and that there is no one else. She denies any adult partner, coercion, exchange of sex for money or housing, and any physical violence at home, and she describes no fear of being hit. She is a sophomore with a B average, lives with both parents and two younger siblings, and says she has no idea what she wants to do and has thought about \'all three things\'. She asks whether the clinic will call her parents or put anything in the mail. The state in which she lives permits minors to consent on their own to pregnancy-related care, including prenatal care, and does not require parental notification for that care.',
 labs:[['Urine pregnancy test','positive'],['Ultrasound','intrauterine gestation, 8 weeks 2 days'],['Age','16 years'],['Partner','17-year-old, same school, consensual'],['Coercion / exchange of sex','denied'],['Violence at home','denied'],['Blood pressure','108/66 mm Hg'],['Hemoglobin','12.6 g/dL'],['State law','minor may consent to pregnancy care'],['Stated preference','undecided among options']],
 ask:'What is the most appropriate response?',
 c:[
  ['Tell her you will keep it secret only if she agrees to tell her parents within a week', 'Confidentiality should not be conditional.'],
  ['Call her parents because she is a minor', 'She can consent to pregnancy care confidentially.'],
  ['Refuse to discuss options until a parent is present', 'Delays care and breaches her rights.'],
  ['Keep her information confidential, discuss all of her options in a supportive way, encourage (but not require) her to involve a trusted adult, and screen for safety', 'Correct. Many U.S. states allow minors to consent to pregnancy, contraception, STI and substance use care confidentially. Physicians should protect confidentiality, provide nondirective counseling on all options, encourage involving a parent or trusted adult, and screen for abuse, coercion or statutory rape (which may require reporting). Abortion laws on parental involvement vary by state.'],
  ['Tell her she must continue the pregnancy', 'Counseling should be nondirective.'],
  ['Refer her to a psychiatrist immediately', 'Not indicated as a first step.']
 ], a:3,
 k:'Adolescent pregnancy: confidential care where minors can consent; nondirective options counseling; encourage trusted adult; screen for abuse.'
},
{
 id:'et128', s:'Ethics & communication', d:'Ethics',
 q:'A 34-year-old woman comes to a genetics clinic for post-test counseling. Her mother developed chorea, irritability and cognitive decline at age 47 and died at 52, and the diagnosis was confirmed as Huntington disease. After extended pre-test counseling the patient elected predictive testing, and her result shows 44 CAG repeats in the HTT gene, a fully penetrant expansion predicting symptom onset most likely in her forties. She has absorbed this result over the past 3 weeks and has told her husband. She now asks the counselor to arrange testing for her healthy 10-year-old son, saying she wants to know \'so we can plan for his future\': she explains that she would choose a different school, start a savings account for him, and prepare herself emotionally, and that not knowing is unbearable to her. The son is developmentally and academically typical, has no neurologic or behavioral symptoms, and knows only that his grandmother \'was sick\'; he has not been told his mother\'s result and has not been asked whether he would want to know anything about himself. There is no treatment that prevents, delays or modifies the onset of the disease, no surveillance that would change his medical care in childhood, and nothing that would be done differently for him medically over the next 8 years if his status were known. The counselor is aware of published data that a substantial proportion of adults at risk choose never to be tested, and of documented harms of childhood predictive testing including insurance and employment consequences, altered parental expectations and loss of the child\'s own future choice.',
 labs:[['Patient\'s CAG repeats','44 (fully penetrant)'],['Predicted onset','fourth to fifth decade'],['Family history','mother onset 47, died 52'],['Son\'s age','10 years'],['Son\'s symptoms','none; typical development'],['Treatment to prevent onset','none available'],['Childhood surveillance that would change','none'],['Son\'s awareness','not informed'],['Son\'s own preference','never elicited'],['Documented harms of testing minors','insurance, expectations, lost autonomy']],
 ask:'What is the most appropriate response?',
 c:[
  ['Order brain MRI instead', 'Not indicated.'],
  ['Recommend deferring testing until he is an adult who can decide for himself, while offering counseling and support to the family', 'Correct. Professional guidelines advise against predictive testing of minors for adult-onset conditions without childhood interventions (Huntington, BRCA1/2 in most cases), to preserve the child\'s future autonomy and avoid stigma and psychological harm. Testing is appropriate when results change childhood care (e.g., FAP, MEN2, retinoblastoma). Offer genetic counseling.'],
  ['Test and keep the result secret from the family', 'Not appropriate.'],
  ['Refuse to discuss genetic counseling', 'Support should be offered.'],
  ['Test immediately because the parent has authority', 'Parental authority is limited to the child\'s interests.'],
  ['Test only if the son agrees', 'A 10-year-old cannot meaningfully weigh this.']
 ], a:1,
 k:'Predictive testing of minors for adult-onset disease without childhood treatment (Huntington): defer until adulthood; test when it changes childhood care (FAP, MEN2).'
},
{
 id:'et129', s:'Ethics & communication', d:'Ethics',
 q:'A 36-year-old man with smear-positive pulmonary tuberculosis has missed 9 of his last 14 clinic appointments for therapy. He feels better, says the pills make him nauseated, and has returned to work driving a school bus. Sputum remains smear-positive. The public health nurse has offered evening appointments, bus tokens and antiemetics; the patient says he will "take them when I remember." He has capacity and understands that untreated disease can spread and can become drug-resistant. His physician is considering what to do next, noting that he lives with his pregnant partner and her 4-year-old child.',
 ask:'Which is the most appropriate next step?',
 c:[
  ['Switch to a once-weekly regimen he can self-administer', 'Intermittent self-administered regimens are not appropriate for a nonadherent, smear-positive patient and risk resistance.'],
  ['Seek a court order for involuntary confinement now', 'Confinement is a last resort after less restrictive measures such as observed therapy have been offered and refused.'],
  ['Respect his autonomy and stop treatment, since he has capacity', 'Autonomy does not extend to leaving a communicable airborne infection untreated while in close contact with others.'],
  ['Report him to his employer so the employer can enforce the medication', 'Disclosure to an employer beyond the required work restriction breaches confidentiality and is not how adherence is secured.'],
  ['Discharge him from the clinic for repeated missed appointments', 'Dismissing an infectious, nonadherent patient abandons him and leaves a public health hazard unaddressed.'],
  ['Arrange directly observed therapy through the health department, with work restriction until he is no longer infectious', 'Directly observed therapy is the standard response to nonadherence in infectious tuberculosis: it protects the patient and the public with the least restrictive effective means, while contacts are evaluated and work in a high-exposure setting is deferred until sputum conversion. Compulsory detention is reserved for those who refuse even this.']
 ], a:5,
 k:'For nonadherent infectious tuberculosis, use the least restrictive effective measure first: directly observed therapy plus work restriction, reserving legal confinement for continued refusal.'
},
{
 id:'et130', s:'Ethics & communication', d:'Behavioral science',
 q:'A second-year internal medicine resident asks to meet her program director during a scheduled check-in. She says that for the past 4 months she has felt emotionally drained in a way that sleep does not fix, that she dreads morning sign-out, and that she has begun to think of her patients as a list of tasks rather than people; she describes catching herself feeling irritated when a patient asks a second question, and says she recently referred to a woman with heart failure as \'the CHF in bed 12\'. She reports a sense that \'nothing I do matters here\', that the discharge paperwork and inbox consume the hours she expected to spend learning, and that she no longer believes she is becoming a good physician. On specific questioning she says she falls asleep easily but wakes at 4 AM thinking about pending results and cannot get back to sleep, and her appetite is somewhat reduced. She denies a persistently depressed mood, says she still looks forward to and thoroughly enjoys her weekly climbing sessions and dinners with friends on her days off, and explicitly denies hopelessness, worthlessness, thoughts that life is not worth living, any thought of self-harm, and any plan or intent; she has no history of depression, no substance use and takes no medications. She has worked an average of 75 hours a week for the past 3 months on consecutive inpatient blocks, her service has been short one resident since a colleague took leave, and she has had no elective time. Her evaluations have been uniformly strong and no patient care concerns have been raised.',
 labs:[['Duration of symptoms','4 months'],['Weekly duty hours','~75 for 3 months'],['Consecutive inpatient blocks','no elective time'],['Depersonalization','present'],['Emotional exhaustion','present'],['Sense of accomplishment','reduced'],['Anhedonia','absent; enjoys days off'],['Hopelessness / suicidal ideation','denied'],['Sleep','early morning awakening'],['Clinical evaluations','uniformly strong']],
 ask:'What is the most appropriate next step?',
 c:[
  ['Dismiss her from the program', 'Not appropriate.'],
  ['Prescribe a sleeping pill and send her back to work', 'Does not address causes.'],
  ['Increase her clinical load to build resilience', 'Harmful.'],
  ['Recognize burnout, acknowledge it without stigma, address workload and system factors, and offer confidential support and mental health resources while screening for depression and suicide risk', 'Correct. Burnout = emotional exhaustion, depersonalization (cynicism) and reduced sense of accomplishment, mostly driven by work systems (workload, EHR burden, lack of control). It increases errors and turnover. Effective responses combine organizational changes and individual support. Screen for depression and suicidality, which are higher among physicians; reduce barriers to care.'],
  ['Report her to the medical board', 'Not indicated.'],
  ['Tell her that all residents feel this way and to keep going', 'Dismissive.']
 ], a:3,
 k:'Physician burnout: exhaustion, depersonalization, low accomplishment; system-level fixes + individual support; screen for depression/suicide.'
},
{
 id:'et131', s:'Ethics & communication', d:'Ethics',
 q:'A 38-year-old long-haul truck driver is seen in follow-up 2 weeks after his first witnessed generalized tonic-clonic seizure, which occurred at work while he was loading a trailer. He lost consciousness, had tonic-clonic movements for about 90 seconds, bit his tongue, was incontinent of urine, and was confused for 20 minutes afterward. Evaluation showed no provoking factors: his electrolytes, glucose, toxicology screen and alcohol level were normal, he was not sleep deprived beyond his usual schedule, and he takes no proconvulsant medications. MRI of the brain demonstrates a 1.2 cm area of cortical dysplasia in the left frontal lobe, and an electroencephalogram shows left frontal sharp waves, establishing a diagnosis of focal epilepsy with secondary generalization. He has been started on levetiracetam and has had no further events. He drives a tractor-trailer 50 to 60 hours a week across three states, is the sole earner for a family of four with a mortgage, and has no other job skills or training. When told that he must not drive, he becomes visibly distressed and says that he cannot afford to lose his commercial license, that he feels completely well on the medication, and that he intends to return to his route on Monday because \'one seizure doesn\'t make me a danger\'. He acknowledges understanding the risk to others. The state in which he resides does not mandate physician reporting of patients with seizures but expressly permits it and grants immunity to physicians who report in good faith; the mandatory self-reporting duty lies with the driver, and federal rules bar commercial driving after a seizure for a prolonged period.',
 labs:[['Seizure type','generalized tonic-clonic, 90 seconds'],['Postictal confusion','20 minutes'],['Electrolytes, glucose, toxicology','normal'],['MRI brain','1.2 cm cortical dysplasia, left frontal'],['EEG','left frontal sharp waves'],['Treatment','levetiracetam, no further events'],['Occupation','long-haul commercial driver'],['State reporting law','permissive, with immunity'],['Patient\'s stated intent','to resume driving Monday'],['Understanding of risk','acknowledged']],
 ask:'What is the most appropriate next step?',
 c:[
  ['Tell him he should not drive, document the counseling, and explain that you may report if he continues driving and endangers others', 'Correct. Physicians must counsel patients with conditions that impair driving (seizures, dementia, syncope) and know state laws. Some states mandate reporting; in others, physicians may report when there is risk to public safety. Commercial drivers face stricter federal rules. Document the discussion.'],
  ['Refuse to treat him unless he quits', 'Not appropriate.'],
  ['Keep it confidential with no counseling', 'Public safety requires counseling.'],
  ['Report him to his employer immediately', 'Report to the motor vehicle agency, not the employer.'],
  ['Report him to the police', 'Not the right agency.'],
  ['Allow him to drive if he takes his medication', 'Driving restrictions apply until seizure-free per state rules.']
 ], a:0,
 k:'Unsafe driving (seizures, dementia): counsel not to drive, document; report per state law (mandatory or permissive) to DMV.'
},
{
 id:'et132', s:'Ethics & communication', d:'Ethics',
 q:'At 6:45 PM a second-year internal medicine resident is finishing a 14-hour shift on a busy inpatient service, having admitted seven patients since 5 AM. She has already written most of her handoff document and is standing by the elevator when the floor nurse pages her about a 72-year-old woman admitted the previous day with community-acquired pneumonia whose blood pressure has fallen from 124/72 mm Hg at noon to 82/50 mm Hg on two repeat manual measurements over 15 minutes, with a heart rate that has risen from 88 to 118/min and a new temperature of 38.9°C. The nurse reports the patient is more somnolent than earlier, has had only 60 mL of urine in 4 hours, and that her oxygen requirement has increased from 2 to 4 liters by nasal cannula. The overnight resident is scheduled to arrive at 7:00 PM and is reliable but has not yet received any handoff and does not know this patient. The day resident is exhausted, has not eaten since breakfast, and is 20 minutes late for her mother\'s seventieth birthday dinner, for which the family has been waiting. She considers several courses of action: asking the nurse to hold the page for the incoming resident, texting a one-line summary and leaving, calling the covering senior and leaving, going to evaluate the patient herself and starting management before handing off, or asking the nurse to simply give a fluid bolus and recheck in an hour. The hospital uses a structured verbal handoff protocol at change of shift, and the attending is available by phone.',
 labs:[['Blood pressure','82/50 mm Hg (124/72 at noon)'],['Heart rate','118/min (from 88)'],['Temperature','38.9°C'],['Oxygen requirement','4 L/min (from 2 L)'],['Urine output','60 mL over 4 hours'],['Mental status','more somnolent'],['Time','6:45 PM'],['Incoming resident','arrives 7:00 PM, no handoff yet'],['Handoff protocol','structured verbal (I-PASS)'],['Attending','available by phone']],
 ask:'What is the most appropriate action?',
 c:[
  ['Tell the nurse to wait for the overnight resident', 'Delaying care is unsafe.'],
  ['Evaluate the patient promptly and begin management, then give a clear, structured handoff of the situation to the overnight resident', 'Correct. A physician\'s duty to a patient continues until care is formally transferred. Acute deterioration must be addressed promptly; handoffs should be structured (e.g., I-PASS) with clear action items. Duty-hour limits are respected but do not override immediate patient safety needs.'],
  ['Order fluids by phone without seeing the patient and leave', 'Patient needs evaluation and a handoff.'],
  ['Ask the nurse to call the attending at home first', 'The resident on site should assess first.'],
  ['Leave because the shift is over', 'Care has not been transferred.'],
  ['Document that the patient was stable', 'Inaccurate.']
 ], a:1,
 k:'Duty continues until care is formally handed off; address acute deterioration; structured handoffs (I-PASS).'
},
{
 id:'et133', s:'Ethics & communication', d:'Ethics',
 q:'A hospital transplant selection committee meets to consider two candidates for a single deceased-donor liver that has just been offered and must be accepted or declined within hours. Candidate 1 is a 54-year-old man with decompensated cirrhosis due to nonalcoholic steatohepatitis, with a MELD-Na score of 22, moderate ascites controlled on diuretics, no encephalopathy, no hepatocellular carcinoma, and a predicted 1-year post-transplant survival of 88%; he has no active substance use, no psychosocial barriers, and a supportive family. He is also a major philanthropic donor to the hospital, having given $4.5 million over the past decade, including funding for the transplant unit\'s new operating suite, and a wing of the hospital bears his family\'s name. Candidate 2 is a 48-year-old man with decompensated cirrhosis of the same etiology, with a MELD-Na score of 34, refractory ascites requiring twice-monthly large-volume paracentesis, two recent admissions for hepatic encephalopathy, and a predicted 1-year post-transplant survival of 86%, statistically indistinguishable from candidate 1; he is unemployed, has Medicaid coverage, has completed the same pre-transplant psychosocial evaluation with an equivalent score, has 4 years of documented abstinence where relevant, and has a sister who has committed to being his caregiver. Both are blood group compatible, both have equivalent size matching, and the organ\'s quality is suitable for either. During the discussion, a member of the hospital\'s board of trustees who sits on the committee as a community representative argues that candidate 1\'s donations \'built this program\' and that the committee has a duty of loyalty to those who made the work possible, and asks the committee to allocate the organ to him.',
 labs:[['Candidate 1 MELD-Na','22'],['Candidate 2 MELD-Na','34'],['Candidate 1 predicted 1-year survival','88%'],['Candidate 2 predicted 1-year survival','86%'],['Blood group compatibility','both compatible'],['Size matching','equivalent'],['Psychosocial evaluation','equivalent scores'],['Candidate 1 philanthropy','$4.5 million to hospital'],['Candidate 2 insurance','Medicaid'],['Organ decision window','hours']],
 ask:'What should guide the allocation?',
 c:[
  ['The younger patient regardless of MELD', 'Need and benefit come first.'],
  ['First-come, first-served regardless of urgency', 'Urgency matters for livers.'],
  ['Medical need and expected benefit using established, transparent criteria (here, MELD score), not wealth or social worth', 'Correct. Organ allocation follows justice: need, urgency, likelihood of benefit, and fair processes (e.g., MELD for livers). Social worth, wealth, fame and donations must not affect allocation. Transparent, consistent rules maintain trust in the donation system.'],
  ['A lottery between the two', 'Not when need clearly differs.'],
  ['Social contribution, so the donor should get it', 'Social worth criteria are unjust.'],
  ['The patient who can pay more', 'Ability to pay is not a criterion.']
 ], a:2,
 k:'Organ allocation: justice; need, urgency, expected benefit via transparent criteria (MELD); never wealth or social worth.'
},
{
 id:'et134', s:'Ethics & communication', d:'Behavioral science',
 q:'A third-year medical student in the third week of her internal medicine clerkship presents a newly admitted patient on morning rounds. The patient is a 74-year-old man admitted overnight with a painful gouty flare of the right first metatarsophalangeal joint on a background of stage 3b chronic kidney disease, with a creatinine of 2.1 mg/dL and an estimated glomerular filtration rate of 34 mL/min/1.73 m². The student has clearly spent considerable time with the patient: her history is thorough and includes a detailed account of prior flares, his diuretic use, alcohol intake and family history, and she has personally examined the joint and reviewed the old records. However, her presentation moves back and forth in time, mixes history with examination findings and laboratory values, takes 11 minutes, and leaves the team unsure of the admitting problem until near the end. When she reaches her plan she proposes starting indomethacin and does not mention the patient\'s kidney function; the attending physician, who had read the chart, redirects the plan to a short course of corticosteroids. The student appears flustered for the remainder of rounds and does not volunteer further answers. After rounds conclude, the attending has 15 minutes before clinic and wants to give feedback that will actually change the student\'s performance over the remaining 5 weeks of the rotation; the team\'s workroom is occupied by three other students and two residents, and a quiet consultation room is available down the hall.',
 labs:[['Creatinine','2.1 mg/dL'],['eGFR','34 mL/min/1.73 m²'],['Admitting problem','acute gouty arthritis'],['Student\'s proposed therapy','indomethacin'],['Attending\'s revised therapy','short course corticosteroids'],['Presentation length','11 minutes'],['History quality','thorough but disorganized'],['Weeks remaining on rotation','5'],['Setting available','quiet consultation room'],['Time available','15 minutes']],
 ask:'Which approach to feedback is most effective?',
 c:[
  ['Tell her she is not suited to medicine', 'Personal and not behavior-based.'],
  ['Wait until the end-of-rotation evaluation', 'Feedback should be timely.'],
  ['Give feedback only on her strengths', 'Needs balanced, specific feedback.'],
  ['Say "good job" to protect her confidence', 'Too vague to help her improve.'],
  ['Criticize her in front of the team so others learn', 'Public criticism is harmful.'],
  ['Ask her self-assessment first, then give timely, specific feedback on observed behaviors (what went well and what to change, such as checking creatinine before NSAIDs), and agree on a plan', 'Correct. Effective feedback is timely, private when corrective, specific, focused on behavior (not personality), balanced, based on direct observation, invites self-assessment (e.g., "ask-tell-ask") and ends with an action plan. Vague praise or criticism in front of the team is less helpful.']
 ], a:5,
 k:'Feedback: timely, specific, behavior-based, balanced, ask-tell-ask, private for correction, ends with action plan.'
},
{
 id:'et135', s:'Ethics & communication', d:'Ethics',
 q:'A 24-year-old man is brought by private vehicle to the emergency department at 11 PM with a gunshot wound to the left anterolateral thigh. He is alert, fully oriented, in moderate pain and hemodynamically stable, with a heart rate of 96/min and a blood pressure of 132/80 mm Hg. Examination shows a 1 cm entrance wound and a 2 cm exit wound with no expanding hematoma, a palpable and symmetric dorsalis pedis and posterior tibial pulse, normal capillary refill, intact sensation and motor function, and no bony tenderness; radiographs show no fracture or retained fragment and the ankle-brachial index is 1.0. He requires wound irrigation, tetanus prophylaxis, antibiotics and observation, but no operative intervention. He tells the physician that he was shot during an argument outside a bar by someone he recognized, and then asks, with evident fear, that no one call the police: he says that the man who shot him has family in his neighborhood, that he has a younger sister living at home, and that he believes a police report will lead to retaliation against them. He states clearly that he does not want to press charges and that he will leave against medical advice if officers are called. He has decision-making capacity, is not intoxicated, and has no psychiatric history. The state in which the hospital is located requires by statute that treating clinicians report all injuries caused by firearms to law enforcement, regardless of the patient\'s wishes, with no exception for a competent adult\'s refusal. The hospital has a violence intervention program and a social worker available overnight.',
 labs:[['Heart rate','96/min'],['Blood pressure','132/80 mm Hg'],['Wound','1 cm entrance, 2 cm exit, left thigh'],['Distal pulses','palpable and symmetric'],['Ankle-brachial index','1.0'],['Radiographs','no fracture, no retained fragment'],['Neurologic exam','intact'],['Capacity','intact; not intoxicated'],['State law','mandatory firearm injury reporting'],['Support services','violence intervention program on call']],
 ask:'What is the most appropriate action?',
 c:[
  ['Discharge him without treatment', 'Unethical.'],
  ['Report without telling him', 'Transparency is preferred.'],
  ['Give police full access to his chart', 'Share only the minimum necessary.'],
  ['Honor his request and not report', 'The law requires reporting.'],
  ['Treat the wound, explain that the law requires reporting gunshot wounds, report as required while sharing only the minimum necessary information, and offer support services', 'Correct. Most states require reporting of gunshot and stab wounds regardless of patient wishes. Be transparent with the patient, share only required information, and continue care. Offer violence intervention, safety planning and social support. Treatment must not be withheld.'],
  ['Delay treatment until police arrive', 'Treatment comes first.']
 ], a:4,
 k:'Gunshot wounds: mandatory reporting in most states; tell patient, share minimum necessary, keep treating, offer support.'
},
{
 id:'gi141', s:'Gastrointestinal', d:'Physiology',
 q:'A 56-year-old man with alcohol-related cirrhosis is admitted because of falling urine output for 5 days. Six days ago he underwent a 9-L paracentesis for tense ascites; no intravenous albumin was given because the outpatient clinic had none available. Since then he has made less than 400 mL of urine a day despite drinking freely, and his weight has risen by 3 kg. He takes furosemide 80 mg and spironolactone 200 mg daily and has taken no nonsteroidal anti-inflammatory drugs, aminoglycosides or iodinated contrast. He has no dysuria, flank pain, hematuria, rash or recent diarrhea or vomiting, and he has not had gastrointestinal bleeding. Temperature is 36.9 C, pulse is 96/min, respirations are 18/min, and blood pressure is 96/56 mm Hg. He has spider angiomas, gynecomastia and palmar erythema. The abdomen is distended with shifting dullness and no tenderness; there is 2+ pitting edema to the thighs. Jugular venous pressure is not elevated. Urinalysis shows no protein, no blood and no casts, and the urine sodium concentration is 7 mEq/L with a fractional excretion of sodium of 0.1%. Renal ultrasound with Doppler shows normal-sized kidneys, no hydronephrosis and patent vessels. Diuretics are stopped and he receives intravenous albumin 1 g/kg daily for 2 days with no improvement in urine output and a further rise in creatinine from 2.1 to 2.8 mg/dL. Blood cultures and a diagnostic paracentesis show no infection, with an ascitic neutrophil count of 90/mm3.',
 labs:[['Creatinine','2.8 mg/dL (0.6-1.2), baseline 0.9'],['Urea nitrogen','54 mg/dL (7-18)'],['Sodium','126 mEq/L (135-145)'],['Potassium','5.2 mEq/L (3.5-5.0)'],['Urine sodium','7 mEq/L (<10 = avid retention)'],['Fractional excretion of sodium','0.1% (<1% prerenal)'],['Urine protein','Negative'],['Ascitic neutrophils','90/mm3 (<250)'],['Albumin','2.3 g/dL (3.5-5.0)'],['Total bilirubin','6.8 mg/dL (0.2-1.2)']],
 ask:'What is the main mechanism of his kidney failure?',
 c:[
  ['Glomerulonephritis from IgA deposits', 'Sediment is bland.'],
  ['Renal vein thrombosis', 'Not suggested.'],
  ['Obstruction of the ureters by ascites', 'Ultrasound is normal.'],
  ['Acute tubular necrosis from toxins', 'Urine Na would be high with muddy casts.'],
  ['Splanchnic vasodilation (from nitric oxide and other mediators) lowers effective arterial volume, activating RAAS, sympathetic tone and ADH, which severely constrict the renal arteries', 'Correct. Hepatorenal syndrome: functional kidney failure in advanced cirrhosis with structurally normal kidneys (they work when transplanted). Prerenal pattern (low urine Na, bland sediment) that does not respond to albumin. Triggers: SBP, GI bleeding, large paracentesis without albumin, diuretics. Treat with vasoconstrictors (terlipressin, or norepinephrine; midodrine + octreotide) plus albumin; definitive therapy is liver transplant.'],
  ['Simple volume depletion that will respond to albumin', 'It did not respond.']
 ], a:4,
 k:'Hepatorenal syndrome: splanchnic vasodilation → renal vasoconstriction; prerenal, no response to albumin; terlipressin/NE + albumin; transplant.'
},
{
 id:'gi142', s:'Gastrointestinal', d:'Pathology',
 q:'A 67-year-old man who smokes has lost 9 kg over 3 months and has dull epigastric pain radiating to the back. He has painless jaundice, pale stools, dark urine and itching. Exam shows a palpable nontender gallbladder. Two weeks ago he had a DVT in the left leg and now has a tender cord in the right arm. He was recently diagnosed with diabetes.',
 labs:[['Total bilirubin','11.2 mg/dL (mostly direct)'],['Alkaline phosphatase','620 U/L'],['CA 19-9','2,400 U/mL'],['Lipase','normal']],
 ask:'Which explains the palpable gallbladder and the migratory thrombosis?',
 c:[
  ['Factor V Leiden', 'Does not explain the jaundice.'],
  ['Gallstones obstructing the cystic duct', 'Stones cause pain and a scarred gallbladder.'],
  ['A tumor in the pancreatic head obstructs the common bile duct (distending the gallbladder), and tumor mucins and tissue factor create a hypercoagulable state', 'Correct. Pancreatic adenocarcinoma (KRAS, CDKN2A, SMAD4; risk: smoking, chronic pancreatitis, new diabetes in older adults). Head tumors cause obstructive jaundice; Courvoisier sign = painless jaundice with palpable nontender gallbladder (gallstone disease scars the gallbladder so it does not distend). Trousseau syndrome = migratory superficial thrombophlebitis. CA 19-9 tracks disease. Whipple procedure if resectable.'],
  ['Hepatitis with intrahepatic cholestasis', 'Would not distend the gallbladder.'],
  ['Hepatocellular carcinoma', 'AFP-producing liver mass.'],
  ['Primary sclerosing cholangitis', 'IBD-related with beaded ducts.']
 ], a:2,
 k:'Pancreatic head adenocarcinoma: Courvoisier sign (painless jaundice + palpable gallbladder), Trousseau migratory thrombophlebitis, CA 19-9, new diabetes.'
},
{
 id:'gi143', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 44-year-old woman comes to the clinic because of 2 days of frequent loose stools that began on the last day of a 10-day trip to Central America. She has had up to seven watery bowel movements a day with mild periumbilical cramping, no fever, no blood or mucus in the stool, and no recent antibiotic use or hospitalization. She bought an over-the-counter antidiarrheal capsule at the airport and took 2 mg after each loose stool, which reduced her stool frequency to two per day with no drowsiness, euphoria or respiratory change. She tells you that the pharmacist explained the drug acts on opioid receptors in the gut wall to slow transit and increase fluid absorption, yet it does not produce the central effects of other opioids at recommended doses because an efflux transporter at the blood-brain barrier returns the drug to the blood. A friend of hers who was tapering off prescription opioids told her that people in online forums take 50 to 200 capsules a day to blunt withdrawal symptoms or to obtain a high, and that her friend\'s cousin collapsed and was found to have a wide QRS complex and a prolonged QT interval with recurrent torsades de pointes requiring defibrillation and magnesium. Temperature is 37.0 C, pulse is 86/min and blood pressure is 118/74 mm Hg. The abdomen is soft with normoactive bowel sounds and no tenderness. Stool studies for enteric pathogens and Clostridioides difficile toxin are negative, and she is advised to continue oral rehydration.',
 labs:[['Sodium','136 mEq/L (135-145)'],['Potassium','3.6 mEq/L (3.5-5.0)'],['Chloride','102 mEq/L (98-107)'],['Bicarbonate','23 mEq/L (22-28)'],['Urea nitrogen','16 mg/dL (7-18)'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['Magnesium','2.0 mg/dL (1.7-2.2)'],['QTc on ECG','424 ms (<460 women)'],['QRS duration','88 ms (<120)'],['Stool C. difficile toxin','Negative']],
 ask:'Why does this drug normally have few central effects?',
 c:[
  ['It is not absorbed from the gut at all', 'It is absorbed but undergoes first-pass metabolism and efflux.'],
  ['It is a substrate of P-glycoprotein at the blood-brain barrier, which pumps it out of the CNS', 'Correct. Loperamide is a peripherally acting μ agonist that slows intestinal motility and increases water absorption. P-glycoprotein efflux and first-pass metabolism keep it out of the brain at normal doses. Very high doses (or P-gp inhibitors) produce central opioid effects and block cardiac Na⁺/K⁺ channels (QT/QRS prolongation, torsades). Avoid in bloody diarrhea or C. difficile.'],
  ['It is renally excreted unchanged', 'Hepatically metabolized.'],
  ['It is converted into an inactive prodrug in the brain', 'Not the mechanism.'],
  ['It acts only on κ receptors', 'μ agonist.'],
  ['It is an opioid antagonist', 'It is an agonist.']
 ], a:1,
 k:'Loperamide: peripheral μ agonist kept out of CNS by P-gp; high doses → QT/QRS prolongation; avoid in bloody diarrhea, C. difficile.'
},
{
 id:'gi144', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 7-month-old girl is brought to a pediatric clinic because of a rash and diarrhea. She was exclusively breastfed until 5 months of age, when her mother returned to work and she was weaned entirely onto a standard cow\'s milk-based formula with introduction of purees. Within 3 weeks of weaning she developed a rash that has progressively worsened and spread. On examination there are sharply demarcated, erythematous, scaly plaques with vesicles, bullae, erosions and honey-colored crusting distributed symmetrically around the mouth and nasal alae, around both eyes, over the perineum, buttocks and inguinal creases, and on the dorsa of the hands and feet and around the nail folds, with several areas of superficial desquamation; her scalp hair is sparse and brittle with diffuse alopecia and loss of the lateral eyebrows. She has had four to six loose, non-bloody stools a day for 2 months, has fallen from the 50th to the 9th percentile in weight, is markedly irritable and listless, and has had two episodes of bacterial skin superinfection and one of otitis media requiring antibiotics. She has no fever now. Her parents are unrelated, but a brother who is now 4 years old had an almost identical rash and diarrhea beginning shortly after weaning, which the parents say \'cleared up with a supplement\' prescribed at another hospital and has never recurred while he continues to take it. Topical corticosteroids, antifungals and a trial of an extensively hydrolyzed formula produced no improvement. Her serum albumin, immunoglobulins, sweat chloride and tissue transglutaminase antibody are normal, her serum alkaline phosphatase is low at 42 U/L, and a skin biopsy shows psoriasiform acanthosis with confluent parakeratosis and pallor and ballooning of the upper epidermal keratinocytes.',
 labs:[['Serum zinc','24 µg/dL (low)'],['Alkaline phosphatase','42 U/L (low)'],['Albumin','3.9 g/dL'],['Immunoglobulins','normal'],['Sweat chloride','normal'],['Tissue transglutaminase IgA','negative'],['Weight percentile','9th (from 50th)'],['Rash distribution','periorificial and acral'],['Skin biopsy','parakeratosis with upper epidermal pallor'],['Sibling history','identical illness, resolved on a supplement']],
 ask:'What is the mechanism of her disease?',
 c:[
  ['Cow milk protein allergy', 'Would not cause low zinc.'],
  ['Essential fatty acid deficiency', 'Scaly dermatitis but zinc would be normal.'],
  ['Copper transport defect', 'Menkes: kinky hair.'],
  ['Biotin deficiency from raw egg whites', 'Similar dermatitis, but zinc is low here.'],
  ['Niacin deficiency', 'Pellagra affects sun-exposed skin.'],
  ['Inherited defect of an intestinal zinc transporter (SLC39A4), causing zinc deficiency that impairs zinc-dependent enzymes involved in growth, skin and immunity', 'Correct. Acrodermatitis enteropathica (AR, ZIP4) presents when breast milk (with a zinc-binding ligand) is stopped: periorificial and acral dermatitis, alopecia, diarrhea, poor growth, infections. Acquired zinc deficiency occurs with malabsorption, alcohol, TPN, bariatric surgery. Zinc is needed for >300 enzymes (alkaline phosphatase, carbonic anhydrase, metallothionein) and zinc fingers. Lifelong zinc supplements cure it.']
 ], a:5,
 k:'Zinc deficiency/acrodermatitis enteropathica (ZIP4, AR): periorificial/acral dermatitis, alopecia, diarrhea after weaning; low alk phos; zinc cures.'
},
{
 id:'gi145', s:'Gastrointestinal', d:'Anatomy',
 q:'A tumor board reviews three patients with gastrointestinal malignancies and asks the surgical residents to predict the pattern of nodal spread in each from first principles of embryologic origin and lymphatic drainage. Patient 1 is a 64-year-old man with painless rectal bleeding whose colonoscopy shows a 4 cm ulcerated mass in the rectum, with its distal margin measured endoscopically at 4 cm proximal to the dentate line; biopsy shows a moderately differentiated adenocarcinoma, and his staging MRI shows enlarged nodes in the mesorectum and along the inferior mesenteric vascular pedicle, with normal inguinal regions on examination and on CT. Patient 2 is a 48-year-old woman with HIV infection and a history of high-risk human papillomavirus infection who presents with anal pain, bleeding and a palpable mass; examination under anesthesia shows a 3 cm ulcerated lesion arising in the anal canal with its epicenter 1.5 cm distal to the dentate line, biopsy shows a moderately differentiated keratinizing squamous cell carcinoma, and on examination she has two firm, 2 cm mobile nodes in the right groin confirmed as metastatic on fine-needle aspiration. Patient 3 is a 71-year-old man with 4 months of early satiety, epigastric pain and a 9 kg weight loss whose endoscopy shows a large ulcerated mass on the lesser curvature of the gastric body with biopsy showing a poorly cohesive adenocarcinoma with signet-ring cells; on examination he has a firm, fixed, 2.5 cm node palpable in the left supraclavicular fossa just lateral to the insertion of the sternocleidomastoid, which on biopsy contains the same tumor, and CT shows celiac and perigastric adenopathy with no liver lesions.',
 labs:[['Patient 1 tumor','adenocarcinoma, 4 cm above dentate line'],['Patient 1 nodes','mesorectal and inferior mesenteric'],['Patient 1 inguinal nodes','normal'],['Patient 2 tumor','squamous cell carcinoma, 1.5 cm below dentate line'],['Patient 2 nodes','right inguinal, biopsy-positive'],['Patient 2 HPV status','high-risk HPV positive'],['Patient 3 tumor','gastric signet-ring adenocarcinoma'],['Patient 3 node','left supraclavicular, biopsy-positive'],['Patient 3 CT','celiac and perigastric adenopathy'],['Patient 3 liver','no lesions']],
 ask:'Which lymphatic drainage is correct?',
 c:[
  ['Rectal tumor above the line → superficial inguinal nodes', 'Above the line drains to internal iliac/IMA nodes.'],
  ['Anal tumor → mesenteric nodes', 'Not below the dentate line.'],
  ['All GI tumors drain to the para-aortic nodes only', 'Drainage follows arteries regionally.'],
  ['Rectal tumor above the dentate line → internal iliac and inferior mesenteric nodes; anal tumor below the line → superficial inguinal nodes; gastric cancer → thoracic duct to the left supraclavicular (Virchow) node', 'Correct. The dentate (pectinate) line separates endoderm (above: internal iliac/IMA nodes, autonomic innervation, columnar epithelium, internal hemorrhoids painless, adenocarcinoma) from ectoderm (below: superficial inguinal nodes, somatic pudendal innervation, squamous epithelium, external hemorrhoids painful, squamous carcinoma). Virchow node receives thoracic duct lymph from abdominal organs.'],
  ['Anal tumor below the line → internal iliac nodes', 'Below the line drains to superficial inguinal nodes.'],
  ['Gastric cancer → right supraclavicular node', 'Left supraclavicular via thoracic duct.']
 ], a:3,
 k:'Dentate line: above → internal iliac/IMA nodes, adenocarcinoma, painless; below → superficial inguinal, SCC, painful; gastric → Virchow node.'
},
{
 id:'gi146', s:'Gastrointestinal', d:'Pathology',
 q:'A 49-year-old man was admitted 6 weeks ago with severe acute pancreatitis precipitated by a binge of alcohol, during which his lipase peaked at 3,400 U/L and CT showed an edematous pancreas with extensive peripancreatic fluid but no necrosis. He improved and was discharged after 8 days, abstinent since. Over the past 3 weeks he has developed increasing epigastric fullness, early satiety after a few mouthfuls, intermittent nausea and three episodes of post-prandial vomiting, and a dull ache radiating to the left flank; he has lost 4 kg. He has had no fever, rigors, jaundice or melena, and his bowels are regular. On examination he is afebrile with a heart rate of 86/min; there is a smooth, rounded, minimally tender fullness in the epigastrium that is dull to percussion and does not move with respiration, with no guarding, no rebound, no jaundice and no palpable gallbladder; bowel sounds are normal. His serum amylase has remained elevated at 380 to 460 U/L on three occasions over the past 3 weeks, and his lipase at 290 U/L, while his white cell count, C-reactive protein, bilirubin, alkaline phosphatase, aminotransferases and glucose are all normal; blood cultures drawn for the persistent amylase elevation are negative. Contrast-enhanced CT shows a 9 cm round, sharply marginated, homogeneous low-attenuation collection in the lesser sac abutting the body of the pancreas and displacing the posterior gastric wall anteriorly, with a uniformly thick enhancing wall, no internal gas, no solid or hyperdense debris, no enhancing septations and no communication with bowel; the pancreatic parenchyma enhances normally throughout. Endoscopic ultrasound-guided aspiration yields 40 mL of clear, slightly brown, non-turbid fluid with an amylase of 48,000 U/L, a lipase of 22,000 U/L, a low carcinoembryonic antigen of 4 ng/mL, no mucin and no organisms on Gram stain or culture, and cytology shows inflammatory cells only. A wall biopsy shows granulation tissue and dense fibrous tissue with no epithelial lining.',
 labs:[['Serum amylase','380-460 U/L, persistently elevated'],['Serum lipase','290 U/L'],['WBC / C-reactive protein','normal'],['Bilirubin / alkaline phosphatase','normal'],['Interval since pancreatitis','6 weeks'],['CT','9 cm encapsulated lesser sac collection'],['Internal gas or debris','none'],['Aspirate amylase','48,000 U/L'],['Aspirate carcinoembryonic antigen','4 ng/mL, no mucin'],['Wall biopsy','granulation and fibrous tissue, no epithelium']],
 ask:'What is this collection?',
 c:[
  ['A pancreatic pseudocyst: an encapsulated collection of pancreatic fluid walled off by granulation and fibrous tissue without an epithelial lining', 'Correct. Pseudocysts form ≥4 weeks after pancreatitis (or with chronic pancreatitis) from duct disruption. The wall lacks epithelium (true cysts have it). Complications: infection, rupture, hemorrhage (splenic artery pseudoaneurysm), compression of stomach/bile duct. Many resolve; symptomatic ones are drained endoscopically.'],
  ['A serous cystadenoma', 'Microcystic, glycogen-rich epithelium.'],
  ['A hydatid cyst', 'Echinococcus with daughter cysts.'],
  ['An intraductal papillary mucinous neoplasm', 'Communicates with ducts; epithelial lined.'],
  ['A pancreatic abscess with solid necrotic debris', 'This has no debris (walled-off necrosis would).'],
  ['A mucinous cystic neoplasm with ovarian-type stroma', 'Epithelial lined, women.']
 ], a:0,
 k:'Pancreatic pseudocyst: ≥4 weeks after pancreatitis; fibrous/granulation wall without epithelium; amylase-rich; drain if symptomatic.'
},
{
 id:'gi147', s:'Gastrointestinal', d:'Histology',
 q:'A pathologist reviews a series of esophageal biopsies for a histology teaching set. The first three come from a 58-year-old man undergoing esophagectomy for a benign stricture, taken at carefully documented levels. The specimen from the upper third shows a muscularis externa composed entirely of skeletal muscle fibers with peripheral nuclei and cross-striations; the specimen from the middle third shows an admixture of skeletal and smooth muscle; and the specimen from the lower third shows only smooth muscle. In all three, the luminal surface is lined by a thick, nonkeratinized stratified squamous epithelium with a basal layer of cuboidal cells, several layers of polyhedral cells with intercellular bridges, and flattened superficial cells that retain their nuclei and show no granular layer or anucleate keratin; the lamina propria contains scattered papillae and the submucosa contains small coiled mucous glands whose ducts pierce the muscularis mucosae to open onto the surface. The outermost layer in the thoracic portion consists of loose fibroareolar connective tissue blending into the mediastinum, with no mesothelial lining; only the short intra-abdominal segment is covered by mesothelium. The fourth biopsy comes from a different patient, a 54-year-old man with 12 years of nightly heartburn and regurgitation, and was taken from an area of salmon-colored mucosa extending 4 cm proximal to the gastroesophageal junction as judged by the top of the gastric folds. That section shows the squamous lining replaced by a columnar epithelium containing abundant goblet cells with acid mucin that stains blue with Alcian blue at pH 2.5, without dysplasia.',
 labs:[['Upper third muscularis externa','skeletal muscle'],['Middle third muscularis externa','mixed skeletal and smooth'],['Lower third muscularis externa','smooth muscle'],['Normal epithelium','nonkeratinized stratified squamous'],['Granular layer / anucleate keratin','absent'],['Submucosal glands','coiled mucous glands present'],['Outer layer (thoracic esophagus)','adventitia, no mesothelium'],['Abdominal segment','mesothelium-covered'],['Fourth biopsy','columnar epithelium with goblet cells'],['Alcian blue pH 2.5','positive, no dysplasia']],
 ask:'Which statement about these findings is correct?',
 c:[
  ['The esophagus has villi and crypts', 'That is small intestine.'],
  ['The normal esophagus has nonkeratinized stratified squamous epithelium and lacks a serosa in most of its length; columnar epithelium with goblet cells above the GE junction is Barrett metaplasia', 'Correct. Esophagus: nonkeratinized stratified squamous epithelium, submucosal glands, muscularis externa transitions from skeletal (upper third) to mixed to smooth (lower third), and adventitia rather than serosa (except the short abdominal segment), which lets cancers spread easily. Barrett esophagus = intestinal metaplasia (columnar with goblet cells) from chronic GERD; risk of adenocarcinoma.'],
  ['The esophagus has a serosa along its entire length', 'Mostly adventitia.'],
  ['Goblet cells are normal in the distal esophagus', 'They indicate Barrett metaplasia.'],
  ['The upper esophagus has only smooth muscle', 'Upper third is skeletal.'],
  ['The normal esophagus is lined by keratinized squamous epithelium', 'It is nonkeratinized.']
 ], a:1,
 k:'Esophagus: nonkeratinized stratified squamous, skeletal→smooth muscle, adventitia (no serosa); goblet cells = Barrett metaplasia.'
},
{
 id:'gi148', s:'Gastrointestinal', d:'Microbiology',
 q:'Two members of a family that emigrated from a rural highland community in Guatemala 18 months ago are evaluated in the same clinic. The father, aged 44, reports that for several months he has intermittently found flat, white, rectangular segments about 2 cm long, which move when fresh, in his stool and occasionally in his underwear; he has mild intermittent periumbilical discomfort, a slightly increased appetite and no weight loss, fever or diarrhea. In Guatemala his family butchered their own pigs, which ranged freely in the yard, and he routinely ate pork that was briefly seared on a grill and still pink inside. Stool microscopy shows spherical, thick-shelled, radially striated eggs with a six-hooked embryo, and examination of the passed segments reveals a gravid proglottid with fewer than 13 primary uterine branches on each side. His 12-year-old son is seen the same day after a witnessed focal seizure at school consisting of 90 seconds of rhythmic jerking of the left hand and arm with retained awareness, followed by 20 minutes of left arm weakness; he has never had a seizure before and has no history of head trauma, meningitis or febrile seizures. The boy has been a strict vegetarian since the age of 4 and has never knowingly eaten pork or any meat; he does eat raw salad vegetables washed in tap water and shares a bathroom with his father, who works as a food handler. His neurologic examination is now normal. Contrast MRI of the brain shows four 6 to 12 mm cystic lesions at the gray-white junction of both hemispheres, three containing a 2 mm eccentric hyperintense mural nodule, two of which show rim enhancement with surrounding vasogenic edema; serum enzyme-linked immunotransfer blot is positive, and his stool microscopy shows no eggs or proglottids.',
 labs:[['Father\'s stool','radially striated six-hooked eggs'],['Father\'s proglottid','<13 uterine branches per side'],['Father\'s symptoms','passage of proglottids, mild discomfort'],['Father\'s exposure','undercooked home-butchered pork'],['Son\'s diet','strict vegetarian since age 4'],['Son\'s presentation','first focal seizure'],['Son\'s MRI','four cysts with eccentric nodules'],['Son\'s lesion enhancement','two with rim enhancement and edema'],['Son\'s serum immunoblot','positive'],['Son\'s stool','no eggs or proglottids']],
 ask:'How did the son most likely acquire his infection?',
 c:[
  ['By ingesting Taenia solium eggs shed in the feces of a human tapeworm carrier (fecal-oral)', 'Correct. Eating undercooked pork with cysticerci causes the intestinal tapeworm (taeniasis; treat with praziquantel or niclosamide). Ingesting eggs from human feces (fecal-oral, even in vegetarians) causes cysticercosis, with cysts in brain (neurocysticercosis, a leading cause of acquired epilepsy worldwide), muscle and eyes. Treat neurocysticercosis with albendazole plus steroids and antiseizure drugs.'],
  ['By eating undercooked pork containing cysticerci', 'That causes the intestinal tapeworm, not cysticercosis.'],
  ['By eating undercooked fish', 'Diphyllobothrium (B12 deficiency).'],
  ['By eating undercooked beef', 'Taenia saginata does not cause cysticercosis.'],
  ['By a mosquito bite', 'Not the route.'],
  ['By drinking water with Echinococcus eggs from dogs', 'Echinococcus causes hydatid cysts in the liver.']
 ], a:0,
 k:'Taenia solium: pork cysticerci → intestinal tapeworm; eggs (fecal-oral from human carrier) → cysticercosis/neurocysticercosis; albendazole + steroids.'
},
{
 id:'gi149', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 58-year-old man with Child-Pugh class C cirrhosis from hepatitis C and alcohol use is brought by ambulance after vomiting approximately 800 mL of bright red blood with clots at home, followed by a further large hematemesis in the ambulance. He has known large esophageal varices documented on surveillance endoscopy 7 months ago, for which a non-selective beta-blocker was prescribed but which he stopped 2 months ago because of fatigue. He has had no abdominal pain, fever or recent nonsteroidal anti-inflammatory drug use. On arrival his blood pressure is 86/52 mm Hg, heart rate 126/min, respiratory rate 24/min and he is cool and clammy with a capillary refill of 4 seconds; he is drowsy but protects his airway. He has tense ascites, splenomegaly, spider angiomata and asterixis. Two large-bore intravenous catheters are placed and he receives 1 liter of crystalloid and is transfused to a restrictive hemoglobin target of 7 to 8 g/dL with packed red cells; he also receives intravenous ceftriaxone as prophylaxis against bacterial infection, which has been shown to reduce mortality in this setting, and a continuous infusion of a synthetic cyclic octapeptide analogue of an endogenous 14-amino-acid inhibitory hormone, given as a 50 µg bolus followed by 50 µg/h. Within 30 minutes his hematemesis slows. Urgent upper endoscopy performed after airway assessment shows three columns of large esophageal varices with a nipple sign and active oozing from one column, which are treated with four band ligations with hemostasis achieved; there is no peptic ulcer, Mallory-Weiss tear or portal hypertensive gastropathy bleeding. The infusion is continued for 5 days, and the team discusses transjugular intrahepatic portosystemic shunting should rebleeding occur.',
 labs:[['Blood pressure','86/52 mm Hg'],['Heart rate','126/min'],['Hemoglobin','6.8 g/dL'],['Platelets','74,000/mm³'],['INR','2.1'],['Albumin','2.3 g/dL'],['Total bilirubin','4.6 mg/dL'],['Creatinine','1.6 mg/dL'],['Endoscopy','three columns of large varices, active oozing'],['Beta-blocker','stopped 2 months ago']],
 ask:'How does the peptide analog reduce portal pressure?',
 c:[
  ['It increases portal venous drainage through a shunt', 'That is TIPS.'],
  ['It blocks gastric acid secretion', 'PPIs are used after banding but do not lower portal pressure.'],
  ['It promotes clotting by raising factor VIII', 'That is desmopressin.'],
  ['It is a somatostatin analog that inhibits release of vasodilatory gut hormones (such as glucagon), causing splanchnic vasoconstriction and reduced portal inflow', 'Correct. Octreotide reduces splanchnic blood flow and portal pressure; used with endoscopic band ligation and prophylactic antibiotics (ceftriaxone reduces infections and rebleeding). Terlipressin (vasopressin analog) is an alternative. For long-term prevention: nonselective β-blockers (propranolol, nadolol, carvedilol) and banding; TIPS for refractory bleeding.'],
  ['It is a direct venodilator', 'Not octreotide.'],
  ['It is a β-blocker that reduces cardiac output', 'Nonselective β-blockers are oral and for prevention.']
 ], a:3,
 k:'Variceal bleeding: octreotide (splanchnic vasoconstriction) or terlipressin + band ligation + ceftriaxone; NSBB for prevention; TIPS if refractory.'
},
{
 id:'gi150', s:'Gastrointestinal', d:'Pathology',
 q:'Two newborns are evaluated in the same clinic for jaundice. Baby 1 is a 3-day-old boy born at 39 weeks to a mother with blood type O positive; the infant is A positive. He is exclusively breastfed and nursing eight times a day with good latch, has had six wet diapers and three yellow seedy stools in the past 24 hours, and has lost 6% of his birth weight. His skin and sclerae are yellow to the level of the mid abdomen, and he is alert with normal tone and a strong suck. There is no hepatosplenomegaly, bruising or cephalohematoma. Total serum bilirubin is 11.2 mg/dL with a direct fraction of 0.4 mg/dL, and the value plots below the phototherapy threshold for his age in hours. Baby 2 is a 5-week-old girl born at term after an uncomplicated pregnancy who has been jaundiced since 2 weeks of age. Her parents report that her stools have become pale and clay-colored over the past 2 weeks and her urine stains the diaper dark yellow-brown. She is feeding adequately but has gained only 280 g since birth. Her sclerae are deeply icteric, the liver edge is firm and palpable 3 cm below the costal margin, and the spleen tip is palpable. There is no dysmorphism, murmur or situs abnormality. Total serum bilirubin is 9.1 mg/dL with a direct fraction of 6.2 mg/dL. Abdominal ultrasound after a 4-hour fast shows a small, contracted gallbladder and a triangular echogenic density just anterior to the portal vein bifurcation at the porta hepatis.',
 labs:[['Baby 1 total bilirubin','11.2 mg/dL (direct 0.4)'],['Baby 1 hemoglobin','16.8 g/dL (14-22)'],['Baby 1 reticulocytes','2.8% (2-6 newborn)'],['Baby 1 direct Coombs','Negative'],['Baby 2 total bilirubin','9.1 mg/dL (direct 6.2)'],['Baby 2 GGT','684 U/L (8-61)'],['Baby 2 alkaline phosphatase','712 U/L (<450 infant)'],['Baby 2 ALT','96 U/L (10-40)'],['Baby 2 INR','1.4 (0.9-1.1), corrects with vitamin K'],['Baby 2 alpha-1-antitrypsin phenotype','PiMM (normal)']],
 ask:'Which statement best explains the two cases?',
 c:[
  ['Baby 2 has Gilbert syndrome', 'Gilbert is unconjugated and mild.'],
  ['Baby 1 has Crigler-Najjar type I', 'Would be much higher bilirubin.'],
  ['Both have physiologic jaundice', 'Conjugated hyperbilirubinemia is not physiologic.'],
  ['Baby 2 has ABO hemolytic disease', 'Unconjugated, early onset.'],
  ['Baby 2 has breast milk jaundice', 'Unconjugated with normal stools.'],
  ['Baby 1 has physiologic unconjugated jaundice from high RBC turnover and immature UGT1A1; baby 2 has biliary atresia, an obliterative cholangiopathy needing an early Kasai procedure', 'Correct. Physiologic jaundice: day 2–7, unconjugated, normal stools. Any conjugated hyperbilirubinemia (direct >1 mg/dL or >20%) is abnormal. Biliary atresia: progressive fibrosis of extrahepatic bile ducts; acholic stools, dark urine, hepatomegaly, triangular cord sign; Kasai portoenterostomy best before 60 days; most common reason for pediatric liver transplant.']
 ], a:5,
 k:'Neonatal jaundice: physiologic = unconjugated, days 2–7; conjugated = always abnormal; biliary atresia → acholic stools, Kasai before 60 days.'
},
{
 id:'gp150', s:'General principles', d:'Pathology',
 q:'An 88-year-old man dies of aspiration pneumonia after a 3-week hospitalization, and a complete autopsy is performed. He had lived independently until 2 years before death and had no history of hereditary hemochromatosis, blood transfusion, iron supplementation, chronic hemolysis, alcohol use disorder, heart failure, cardiomyopathy, valvular disease or diabetes; his hemoglobin, ferritin, transferrin saturation and liver enzymes measured during the admission were normal, and an echocardiogram 6 months earlier showed normal chamber sizes with an ejection fraction of 60%. At autopsy the body habitus is cachectic with diffuse loss of subcutaneous fat and skeletal muscle. The heart weighs 230 g, below the expected weight for his body size, with no chamber dilation, no valvular lesion and only mild coronary atherosclerosis; the myocardium on cut section is uniformly dark brown rather than the usual red-brown, and the epicardial coronary vessels appear tortuous and prominent against the shrunken myocardium. The liver weighs 920 g and is similarly deep brown throughout with a smooth capsule and no nodularity or fibrosis. Microscopy of the myocardium shows myocytes of reduced cross-sectional diameter containing clusters of fine, granular, golden yellow-brown pigment concentrated at the poles of the nuclei; identical pigment is present in periportal hepatocytes and in the neurons of the inferior olivary nuclei. The pigment is autofluorescent, periodic acid-Schiff positive, acid-fast on Ziehl-Neelsen staining and strongly Sudan black positive, and importantly shows no blue staining whatever with the Prussian blue reaction, and no increase in stainable iron is seen in Kupffer cells. Electron microscopy shows the material within single membrane-bound electron-dense residual bodies containing whorled lamellar and amorphous lipid-protein complexes.',
 labs:[['Heart weight','230 g (below expected for body size)'],['Myocardial cut surface','Uniformly dark brown'],['Liver weight','920 g, deep brown, no fibrosis'],['Pigment location','Perinuclear granules in myocytes, hepatocytes, neurons'],['Prussian blue','Negative'],['Periodic acid-Schiff','Positive'],['Sudan black','Strongly positive'],['Autofluorescence','Present'],['Electron microscopy','Lamellar material in lysosomal residual bodies'],['Serum ferritin and transferrin saturation (antemortem)','Normal']],
 ask:'What are the granules?',
 c:[
  ['Hemosiderin from iron overload', 'Prussian blue would be positive.'],
  ['Bilirubin crystals', 'In hepatocytes with cholestasis.'],
  ['Lipofuscin, an insoluble pigment of oxidized lipids and proteins from free radical damage that accumulates in long-lived cells with age (brown atrophy)', 'Correct. Lipofuscin ("wear-and-tear" pigment) is a marker of past free radical injury and lipid peroxidation. It accumulates in postmitotic cells (heart, liver, neurons) with aging and atrophy and is not harmful itself. It is Prussian blue negative, unlike hemosiderin (iron), and not black like melanin (Fontana-Masson positive).'],
  ['Glycogen granules', 'PAS positive, not brown pigment.'],
  ['Amyloid with apple-green birefringence', 'Extracellular, Congo red positive.'],
  ['Melanin from neural crest cells', 'Not in myocytes.']
 ], a:2,
 k:'Lipofuscin: perinuclear yellow-brown wear-and-tear pigment (lipid peroxidation) in aging heart/liver/neurons; Prussian blue negative.'
},
{
 id:'gp151', s:'General principles', d:'Biochemistry',
 q:'A laboratory dissects signaling downstream of a receptor tyrosine kinase in cultured fibroblasts. Addition of the cognate growth factor causes two receptor monomers to associate within seconds; each then phosphorylates specific tyrosine residues on the cytoplasmic tail of its partner, a trans-autophosphorylation demonstrated by co-expressing a kinase-dead receptor with a phosphorylation-site mutant, neither of which is phosphorylated alone but which phosphorylate each other when co-expressed. The resulting phosphotyrosines serve as docking sites recognized by the SH2 domain of an adaptor protein, which through its SH3 domains constitutively binds a guanine nucleotide exchange factor; recruitment of this complex to the membrane brings the exchange factor adjacent to a membrane-anchored small GTPase, promoting release of GDP and loading of GTP. GTP loading produces a conformational change in the switch I and switch II regions that creates a binding surface for a serine-threonine kinase, initiating a three-tiered phosphorylation cascade terminating in nuclear translocation of a MAP kinase and induction of immediate-early genes. The GTPase has very low intrinsic hydrolytic activity and depends on a GTPase-activating protein that inserts an arginine finger into the active site to position a catalytic water molecule. Cells transfected with a mutant GTPase bearing a glycine-to-valine substitution at codon 12 show constitutive downstream phosphorylation of the MAP kinase, grow in soft agar and proliferate without any added growth factor; biochemical assays show the mutant protein is persistently GTP-bound, binds the GTPase-activating protein normally, and has intrinsic hydrolysis rates comparable to wild type but is wholly refractory to stimulation of hydrolysis by that protein.',
 labs:[['Receptor autophosphorylation','In trans, demonstrated by complementation'],['Adaptor recruitment','Via SH2 domain to phosphotyrosine'],['Exchange factor action','GDP release, GTP loading'],['GTPase intrinsic hydrolysis (wild type)','Very low'],['GTPase-activating protein mechanism','Arginine finger, positions water'],['Mutant substitution','Glycine to valine at codon 12'],['Mutant nucleotide state','Persistently GTP-bound'],['Mutant binding to GAP','Normal'],['Mutant intrinsic hydrolysis rate','Comparable to wild type'],['Mutant response to GAP stimulation','Absent']],
 ask:'Why does the RAS mutation cause constant signaling?',
 c:[
  ['The mutation increases GAP activity', 'That would inactivate RAS.'],
  ['RAS directly phosphorylates DNA', 'RAS is a GTPase.'],
  ['RAS is a receptor tyrosine kinase', 'RAS is a small G protein.'],
  ['The mutation inactivates RAF', 'RAF must be active for signaling.'],
  ['The mutation impairs RAS GTPase activity (often by blocking GAP-assisted hydrolysis), so RAS stays active and keeps stimulating RAF–MEK–ERK', 'Correct. Receptor tyrosine kinases (EGFR, HER2, insulin, PDGF, VEGF receptors) dimerize and autophosphorylate. RAS is a small G protein: GEFs (SOS) load GTP; GAPs (e.g., NF1 neurofibromin) increase GTP hydrolysis. Oncogenic KRAS (codon 12, 13, 61) mutations reduce hydrolysis, keeping MAPK signaling on. Other RTK pathways: PI3K–AKT–mTOR.'],
  ['The mutation blocks receptor dimerization', 'Downstream of the receptor.']
 ], a:4,
 k:'RTK: dimerize, autophosphorylate → GRB2/SOS → RAS-GTP → RAF–MEK–ERK; oncogenic RAS loses GTPase activity; NF1 is a RAS-GAP.'
},
{
 id:'gp152', s:'General principles', d:'Microbiology',
 q:'A 400-bed hospital investigates a rise in surgical site infections on its orthopedic and general surgery wards, from 1.2 to 4.6 per 100 procedures over 5 months. Twenty-two infections are culture-confirmed with a gram-positive coccus in grape-like clusters that is catalase positive, tube coagulase positive and mannitol fermenting, with an oxacillin minimum inhibitory concentration of 32 mcg/mL and a cefoxitin screen positive; the isolates are susceptible to vancomycin, linezolid, daptomycin and trimethoprim-sulfamethoxazole. Whole-genome sequencing shows 18 of the 22 isolates differ by fewer than 10 single-nucleotide polymorphisms, indicating a single clone, and all carry a 34-kilobase mobile genetic element integrated at a specific chromosomal attachment site near the origin of replication, carrying a gene encoding a transpeptidase with markedly reduced affinity for beta-lactams together with regulatory genes and a recombinase cassette. Beta-lactamase testing is positive but ceases to explain the phenotype, since the isolates remain resistant to beta-lactamase-stable agents and to beta-lactam plus inhibitor combinations. Infection control audits find that nasal screening of 180 staff on the affected wards identifies the outbreak clone in 24, that observed hand hygiene compliance is 45% with the lowest rates before patient contact, that alcohol gel dispensers are empty in 6 of 22 patient rooms, and that contact precautions signage is inconsistently applied; environmental cultures of bed rails and portable ultrasound probes also yield the clone. The infection control committee must explain the molecular basis of the resistance phenotype and decide which intervention will most effectively interrupt transmission.',
 labs:[['Oxacillin MIC','32 mcg/mL (resistant)'],['Cefoxitin screen','Positive'],['Coagulase','Positive'],['Vancomycin susceptibility','Susceptible'],['Genomic relatedness','18 of 22 within 10 SNPs'],['Mobile element','34 kb, chromosomal attachment site'],['Encoded protein','Transpeptidase with low beta-lactam affinity'],['Beta-lactam plus inhibitor combinations','Still resistant'],['Staff nasal carriage of clone','24 of 180'],['Observed hand hygiene compliance','45%']],
 ask:'What is the mechanism of resistance, and what is the most effective prevention?',
 c:[
  ['β-lactamase production; add clavulanate', 'MRSA resistance is due to PBP2a, not β-lactamase alone.'],
  ['Ribosomal methylation; give macrolides', 'Not relevant.'],
  ['Thickened capsule; prevent with vaccination', 'No vaccine.'],
  ['Altered D-Ala-D-Lac peptidoglycan precursors', 'That is vancomycin resistance.'],
  ['Efflux pumps; prevent with antibiotic cycling alone', 'Not the main mechanism.'],
  ['mecA encodes an altered penicillin-binding protein (PBP2a) with low affinity for β-lactams; prevention relies on hand hygiene, contact precautions and decolonization where appropriate', 'Correct. MRSA resistance: PBP2a (mecA on SCCmec) resists nearly all β-lactams (except ceftaroline). Treat with vancomycin, daptomycin (not for pneumonia), linezolid. Hospital spread is by hands of health care workers; hand hygiene is the most important prevention. Contact precautions, screening and mupirocin/chlorhexidine decolonization reduce infections.']
 ], a:5,
 k:'MRSA: mecA → PBP2a (low β-lactam affinity); vancomycin, linezolid, daptomycin, ceftaroline; hand hygiene is key prevention.'
},
{
 id:'gp153', s:'General principles', d:'Pathology',
 q:'A 41-year-old man comes to the clinic because of 6 months of progressive tremor and personality change. For 14 years he has repaired and refurbished antique mercury-in-glass thermometers, sphygmomanometers and barometers in a converted garage workshop with one small window, no fume hood and no mechanical ventilation; he routinely decants liquid mercury into open dishes, warms glass tubing with a torch to seal reservoirs, and has spilled mercury onto the wooden floor and into floor cracks several times, cleaning it up with a household vacuum cleaner. He wears no respirator. He describes a coarse tremor that is worst when he tries to hold a soldering iron steady or write, and that his wife says has made his handwriting illegible. She reports that he has become uncharacteristically irritable and quick to anger, yet also acutely shy and self-conscious, avoiding customers and refusing to answer the telephone, with crying spells, insomnia and memory lapses. He has no fish-heavy diet, eats tuna twice a month at most, has no occupational lead or manganese exposure, drinks no alcohol and takes no medications. Temperature is 36.8 C, pulse is 88/min, respirations are 16/min, and blood pressure is 142/88 mm Hg. He has a coarse intention and postural tremor of the hands, worse on finger-to-nose testing, with mild dysarthria and a normal gait; there is no cogwheel rigidity, no bradykinesia and no cerebellar ataxia. Oral examination shows erythematous, friable, bleeding gingivae with a bluish line along the gingival margin and marked salivation requiring frequent swallowing. Urinalysis shows 2+ protein with no cells or casts, and a 24-hour collection confirms non-nephrotic-range proteinuria.',
 labs:[['Urine protein (24-hour)','1.8 g (<0.15)'],['Urinalysis sediment','No cells or casts'],['Blood lead','2 mcg/dL (<5)'],['Blood mercury','Mildly elevated'],['24-hour urine mercury','Markedly elevated'],['Creatinine','1.1 mg/dL (0.6-1.2)'],['Workshop air sampling','Mercury vapor above occupational limit'],['Dietary fish intake','Tuna twice monthly'],['TSH','1.9 microU/mL (0.4-4.0)'],['Ceruloplasmin','Normal']],
 ask:'Which toxic exposure is most likely, and which organ systems does it target?',
 c:[
  ['Arsenic exposure causing garlic odor and hyperkeratosis', 'Different features.'],
  ['Organophosphate exposure', 'Cholinergic crisis.'],
  ['Carbon monoxide exposure', 'Headache, cherry-red skin.'],
  ['Chronic inhalation of elemental mercury vapor, which crosses the blood-brain barrier and damages the CNS (erethism, tremor) and kidneys', 'Correct. Elemental mercury vapor (thermometers, gauges, dental amalgam work, gold mining) is absorbed by the lungs and oxidized to Hg²⁺ in tissues. Chronic exposure: erethism (shyness, irritability, memory loss), intention tremor, gingivostomatitis, salivation, proteinuria/nephrotic syndrome. Organic methylmercury (fish) causes neurotoxicity and fetal harm (Minamata). Mercury binds sulfhydryl groups; treat with chelators (succimer, dimercaprol).'],
  ['Lead exposure causing microcytic anemia', 'Lead: basophilic stippling, wrist drop, abdominal pain.'],
  ['Cyanide exposure', 'Acute lactic acidosis.']
 ], a:3,
 k:'Mercury vapor (thermometers, gauges): erethism, tremor, gingivitis, salivation, proteinuria; methylmercury from fish (fetal neurotoxicity); succimer.'
},
{
 id:'gp154', s:'General principles', d:'Physiology',
 q:'A 70-kg man takes part in a study of body fluid compartments. Total body water is about 60% of body weight, divided into intracellular fluid (about two-thirds) and extracellular fluid (about one-third). On three separate days, after baseline measurements, he receives one of three IV infusions over 1 hour: 2 L of 0.9% saline on day 1, 2 L of 5% dextrose in water on day 2, and 250 mL of 3% saline on day 3. Plasma osmolality and the volumes of the compartments are estimated 2 hours after each infusion, after any dextrose has been metabolized and before significant urine output.',
 ask:'Which set of changes is expected after the 3% saline infusion?',
 c:[
  ['Extracellular volume increases, intracellular volume decreases and plasma osmolality increases, because the added sodium stays outside cells and draws water out of them', 'Correct. Sodium is effectively restricted to the extracellular fluid. Hypertonic saline raises ECF osmolality, so water moves from cells to the ECF until osmolality is equal everywhere: ECF expands, ICF shrinks and osmolality rises. Isotonic saline (day 1) expands only the ECF without changing osmolality or cell volume. D5W (day 2) acts as free water after the glucose is metabolized, spreading through all compartments in proportion (most into cells) and lowering osmolality slightly. This is why hypertonic saline is used for cerebral edema and symptomatic hyponatremia.'],
  ['Plasma osmolality rises but intracellular volume rises as cells take up sodium', 'Cells pump sodium out; their volume falls.'],
  ['Intracellular volume increases and extracellular volume decreases', 'Hypertonic fluid draws water out of cells, not into them.'],
  ['Extracellular volume increases with no change in intracellular volume or osmolality', 'That is the response to isotonic saline.'],
  ['Both compartments shrink because the sodium is excreted immediately', 'Little urine was produced before measurement.'],
  ['Both compartments expand and osmolality falls', 'That is the response to free water such as D5W.'],
  ['No change occurs because the volume infused is small', 'Even a small volume of hypertonic saline shifts water between compartments.']
 ], a:0,
 k:'Fluid shifts: isotonic saline expands ECF only; D5W = free water (all compartments, mostly ICF, ↓osm); hypertonic saline ↑ECF, ↓ICF, ↑osm (cerebral edema, symptomatic hyponatremia).'
},
{
 id:'gp155', s:'General principles', d:'Pharmacology',
 q:'A 30-year-old woman with juvenile myoclonic epilepsy has been completely seizure-free for 3 years on lamotrigine 300 mg twice daily, having previously failed valproate because of weight gain and planned pregnancy. She is now at 20 weeks of gestation in her first pregnancy, which was planned and during which she has taken folic acid 4 mg daily since 3 months before conception. In the past 10 days she has had two witnessed generalized tonic-clonic seizures, the first on waking and the second after a short night\'s sleep, ending 15 years of good control; she has had no intercurrent illness, fever, vomiting, diarrhea or missed doses, and a pill count and pharmacy refill record confirm full adherence at an unchanged dose. She takes no enzyme-inducing drugs, no oral contraceptive, no rifampin and no herbal preparations, and she has had no new medication of any kind. Temperature is 36.8 C, pulse is 84/min, respirations are 16/min, and blood pressure is 112/70 mm Hg; the examination including neurologic examination is normal and fetal growth and anatomy are appropriate for dates. Laboratory studies show a serum lamotrigine concentration of 2.1 mcg/mL, down from a stable prepregnancy value of 5.3 mcg/mL on the identical dose, a fall to about 40% of baseline. Her serum albumin has fallen from 4.3 to 3.4 g/dL, her creatinine has fallen from 0.8 to 0.5 mg/dL with a measured creatinine clearance that has risen by 50%, her total blood volume and total body water are expanded as expected for gestation, and her serum estradiol is markedly elevated.',
 labs:[['Lamotrigine level (prepregnancy)','5.3 mcg/mL'],['Lamotrigine level (20 weeks)','2.1 mcg/mL (40% of baseline)'],['Dose','Unchanged at 300 mg twice daily'],['Adherence','Confirmed by pill count and refills'],['Albumin','3.4 g/dL (prepregnancy 4.3)'],['Creatinine','0.5 mg/dL (prepregnancy 0.8)'],['Creatinine clearance','Increased 50%'],['Estradiol','Markedly elevated for gestation'],['Enzyme-inducing comedication','None'],['Fetal growth and anatomy','Appropriate for dates']],
 ask:'Which pregnancy change best explains the fall in drug level?',
 c:[
  ['Decreased GFR during pregnancy', 'GFR increases.'],
  ['Placental metabolism of the drug', 'Not the main cause.'],
  ['Reduced gastric absorption in all pregnant women', 'Not the main cause.'],
  ['Inhibition of liver enzymes by progesterone', 'Several enzymes are induced.'],
  ['Increased hepatic glucuronidation (estrogen induces UGT enzymes) together with higher GFR and larger volume of distribution', 'Correct. Pregnancy raises plasma volume and Vd, GFR (~50% higher), and activity of some enzymes (UGT1A4, CYP3A4, CYP2D6), while lowering albumin (raising free fraction). Lamotrigine (glucuronidated) levels fall sharply; levetiracetam (renal) also falls. Monitor levels and adjust doses, then reduce after delivery.'],
  ['Increased albumin binding', 'Albumin decreases.']
 ], a:4,
 k:'Pregnancy PK: ↑Vd, ↑GFR, ↓albumin, ↑UGT/CYP3A4/2D6 → ↓lamotrigine and levetiracetam levels; monitor and adjust.'
},
{
 id:'gp156', s:'General principles', d:'Pharmacology',
 q:'A 62-year-old man comes to the clinic because of 10 days of diffuse muscle aching and dark urine. He takes simvastatin 40 mg nightly for hyperlipidemia, which he has tolerated for 5 years, amlodipine for hypertension, and diltiazem for rate control of paroxysmal atrial fibrillation. Three weeks ago, after reading that citrus is good for the heart, he began drinking a 500-mL glass of fresh grapefruit juice with breakfast every morning, usually within a few hours of his evening statin dose; he has made no other dietary change, has started no new prescription or over-the-counter medication, uses no supplements, drinks no alcohol and has not changed his exercise habits. Over the past 10 days he has had worsening symmetric aching and tenderness in the thighs, shoulders and lower back with difficulty climbing stairs and rising from a toilet, and for the past 3 days his urine has been the color of cola despite normal volumes. Temperature is 36.9 C, pulse is 72/min, respirations are 16/min, and blood pressure is 134/82 mm Hg. He has symmetric proximal muscle tenderness with strength graded 4-/5 at the hip flexors and shoulder abductors, intact sensation, normal reflexes and no rash, joint swelling or lymphadenopathy. Laboratory studies show a creatine kinase of 12,400 U/L with a myoglobinuric picture: urinalysis is strongly positive for blood on dipstick with no erythrocytes on microscopy, and his creatinine has risen from a baseline of 1.0 to 1.7 mg/dL with a potassium of 5.4 mg and a phosphate of 5.2 mg/dL. His thyroid-stimulating hormone, antinuclear antibody and anti-Jo-1 antibody are normal or negative, and no statin-associated autoimmune myopathy antibody is detected.',
 labs:[['Creatine kinase','12,400 U/L (30-200)'],['Urinalysis','Blood 3+ on dipstick, no erythrocytes'],['Urine myoglobin','Positive'],['Creatinine','1.7 mg/dL (0.6-1.2), baseline 1.0'],['Potassium','5.4 mEq/L (3.5-5.0)'],['Phosphate','5.2 mg/dL (2.5-4.5)'],['TSH','2.0 microU/mL (0.4-4.0)'],['Antinuclear antibody','Negative'],['Anti-HMG-CoA reductase antibody','Not detected'],['Grapefruit juice intake','500 mL daily for 3 weeks']],
 ask:'What is the mechanism of the interaction?',
 c:[
  ['Furanocoumarins in grapefruit irreversibly inhibit intestinal CYP3A4, increasing oral bioavailability of drugs with high first-pass metabolism', 'Correct. Grapefruit juice inactivates CYP3A4 in enterocytes (mechanism-based inhibition lasting ~24–72 h), raising levels of simvastatin, lovastatin, atorvastatin, some calcium channel blockers (felodipine), cyclosporine, tacrolimus and others. Statins with little CYP3A4 metabolism (pravastatin, rosuvastatin) are less affected. Toxicity here: statin myopathy/rhabdomyolysis.'],
  ['Grapefruit induces CYP3A4', 'It inhibits.'],
  ['Grapefruit displaces statins from albumin', 'Not the mechanism.'],
  ['Grapefruit inhibits CYP2C9 only', 'CYP3A4 is the target.'],
  ['Grapefruit inhibits renal excretion of statins', 'Not the mechanism.'],
  ['Grapefruit blocks the LDL receptor', 'Not related.']
 ], a:0,
 k:'Grapefruit: furanocoumarins irreversibly inhibit intestinal CYP3A4 → ↑simvastatin, felodipine, cyclosporine; pravastatin/rosuvastatin less affected.'
},
{
 id:'gp157', s:'General principles', d:'Biochemistry',
 q:'A cell biologist studies protein targeting using green fluorescent protein fusions expressed in cultured cells, monitored by live imaging and subcellular fractionation. The first construct fuses the fluorophore to a latent transcription factor; in unstimulated cells the fusion is cytoplasmic, and within 4 minutes of adding the activating ligand it concentrates in the nucleus, with nuclear-to-cytoplasmic ratios rising from 0.3 to 8.0, a movement blocked by wheat germ agglutinin applied to permeabilized cells and by depletion of a small GTPase whose GTP-bound form is concentrated in the nucleus by a chromatin-bound exchange factor while its hydrolysis-activating protein is cytoplasmic. Site-directed mutagenesis of a seven-residue stretch, PKKKRKV, in which the four consecutive basic residues are changed to alanine, leaves the protein entirely cytoplasmic after stimulation despite normal expression, folding and ligand binding, and the wild-type stretch is sufficient to drive an unrelated cytoplasmic protein into the nucleus when grafted onto it. The second construct fuses the fluorophore to a secreted protein; in its wild-type form it is found by fractionation in the rough endoplasmic reticulum and subsequently in the medium, with the amino-terminal 22 residues removed by proteolysis during translocation, but mutation of the central hydrophobic core of that amino-terminal segment to charged residues leaves the full-length protein in the cytosol with no endoplasmic reticulum association and no secretion, and abolishes its crosslinking to a cytoplasmic ribonucleoprotein particle during translation. Parallel constructs show that appending a KDEL tetrapeptide causes retention in the endoplasmic reticulum and that an SKL tripeptide directs import into catalase-containing organelles.',
 labs:[['Construct 1 nuclear-to-cytoplasmic ratio (resting)','0.3'],['Construct 1 ratio after stimulation','8.0'],['Time to nuclear accumulation','4 minutes'],['Effect of wheat germ agglutinin','Blocks import'],['Mutated sequence','PKKKRKV, basic residues to alanine'],['Effect of basic-residue mutation','Remains cytoplasmic'],['Grafting wild-type stretch onto unrelated protein','Drives nuclear import'],['Construct 2 amino-terminal processing','22 residues cleaved on translocation'],['Effect of charging the hydrophobic core','Remains cytosolic, no SRP crosslink'],['KDEL and SKL constructs','ER retention and peroxisomal import']],
 ask:'Which statement about protein targeting is correct?',
 c:[
  ['Mannose-6-phosphate targets proteins to the nucleus', 'It targets lysosomes.'],
  ['The nuclear localization signal is a hydrophobic N-terminal sequence', 'That is an ER signal peptide.'],
  ['A nuclear localization signal (basic amino acids) is recognized by importins that carry the protein through nuclear pores using a Ran-GTP gradient', 'Correct. Nuclear import: NLS (Lys/Arg-rich) binds importins; transport through nuclear pore complexes is driven by Ran-GTP (high in nucleus). Other targeting signals: N-terminal hydrophobic signal peptide → SRP → ER (secretory pathway); mannose-6-phosphate → lysosomes; KDEL → return to ER; N-terminal amphipathic helix → mitochondria; SKL (C-terminal) → peroxisomes.'],
  ['Nuclear proteins enter by simple diffusion regardless of size', 'Large proteins need importins.'],
  ['Ubiquitin targets proteins to the nucleus', 'Ubiquitin targets proteins to the proteasome.'],
  ['KDEL sends proteins to mitochondria', 'KDEL keeps proteins in the ER.']
 ], a:2,
 k:'Protein targeting: NLS (Lys/Arg) + importin + Ran-GTP → nucleus; signal peptide/SRP → ER; M6P → lysosome; KDEL → ER retention; SKL → peroxisome.'
},
{
 id:'gp158', s:'General principles', d:'Immunology',
 q:'A 52-year-old woman needs antibiotic prophylaxis before a hip replacement. Her chart lists a "penicillin allergy." When asked, she says that at age 8 she developed a flat, itchy, red rash on the fourth day of amoxicillin for an ear infection; it faded within days, and she had no swelling, breathing problems, blistering or mucosal sores. Since then she has never received a penicillin. She has since had a cephalexin course for cellulitis without any reaction. The surgeon plans to give cefazolin. The physician explains the risk of a reaction and offers penicillin allergy evaluation after surgery.',
 ask:'Which statement best guides the choice of cefazolin?',
 c:[
  ['All β-lactams share the β-lactam ring, so any cephalosporin carries a 50% risk of anaphylaxis', 'Cross-reactivity is far lower and depends mainly on side chains.'],
  ['Most patients labeled penicillin allergic are not allergic, and cross-reactivity with cephalosporins depends mainly on similar R1 side chains; cefazolin has a unique side chain and can be given safely to patients with a remote, low-risk history', 'Correct. About 90% or more of people labeled penicillin allergic tolerate penicillins on testing, and IgE sensitivity wanes over years. A delayed, benign rash without systemic features is low risk. Cross-reactivity between penicillins and cephalosporins is low overall (about 1–2%) and relates mainly to R1 side chains (for example amoxicillin with cephalexin or cefadroxil); cefazolin shares side chains with no penicillin. Severe reactions such as anaphylaxis, Stevens-Johnson syndrome or DRESS change this approach. Avoiding β-lactams unnecessarily leads to less effective, more toxic antibiotics and more C. difficile and MRSA.'],
  ['Aztreonam is required because it cross-reacts with every penicillin', 'Aztreonam has minimal cross-reactivity except with ceftazidime, which shares a side chain.'],
  ['Her childhood rash proves IgE-mediated allergy, so she needs vancomycin', 'A delayed benign rash is not typical of IgE allergy, and vancomycin is less effective for surgical prophylaxis.'],
  ['Cephalosporins are safe in penicillin allergy because they are not β-lactams', 'Cephalosporins are β-lactams.'],
  ['She should first receive diphenhydramine and prednisone, which prevent all allergic reactions', 'Premedication does not reliably prevent anaphylaxis and is not needed here.'],
  ['Cefazolin should be avoided because she tolerated cephalexin, which proves she is now sensitized', 'Tolerating a cephalosporin lowers, not raises, concern.']
 ], a:1,
 k:'Penicillin allergy labels: most not truly allergic; cephalosporin cross-reactivity ~1–2% and side-chain (R1) based; cefazolin unique side chain; avoid only after severe reactions; delabel by testing.'
},
{
 id:'gp159', s:'General principles', d:'Immunology',
 q:'Investigators infect cultured mouse bone marrow-derived macrophages with Salmonella typhimurium and dissect the response. Within 30 minutes, bacterial flagellin delivered into the cytosol through the type III secretion system is bound by a cytosolic nucleotide-binding leucine-rich repeat sensor, which oligomerizes and nucleates assembly of a micrometer-scale cytoplasmic speck containing the adaptor ASC and pro-caspase-1, visualized as a single perinuclear focus per cell by immunofluorescence. Proximity-induced autoproteolysis generates active caspase-1, demonstrated by cleavage of a fluorogenic substrate and blocked by a selective caspase-1 inhibitor. Active caspase-1 cleaves two cytokine precursors that lack signal peptides, converting a 31-kDa and a 24-kDa pro-form into their mature 17-kDa and 18-kDa species, which appear in the supernatant without passing through the secretory pathway; it also cleaves a 53-kDa cytosolic protein between its amino-terminal and carboxy-terminal domains, liberating the amino-terminal fragment, which oligomerizes into 10- to 15-nm ring-shaped pores in the plasma membrane demonstrated by liposome leakage and cryo-electron microscopy. The infected macrophages swell with water influx, their membranes balloon and rupture, lactate dehydrogenase is released, and nuclei remain largely intact while the cells lyse, releasing mature cytokines and alarmins; macrophages lacking the pore-forming protein cleave the cytokines normally but neither lyse nor release them efficiently. In parallel, the investigators study peripheral blood cells from a 7-year-old with a germline gain-of-function substitution in NLRP3 who has had recurrent fevers from infancy with urticarial rash, conjunctivitis, progressive sensorineural hearing loss and elevated inflammatory markers; his monocytes release large amounts of the 17-kDa cytokine spontaneously, and his symptoms resolve on interleukin-1 blockade.',
 labs:[['Sensor trigger','Cytosolic flagellin via type III secretion'],['Speck formation','Single perinuclear focus per cell'],['Caspase-1 activation','Confirmed, blocked by selective inhibitor'],['Cytokine processing','31 kDa to 17 kDa; 24 kDa to 18 kDa'],['Secretion pathway','Non-classical, no signal peptide'],['Pore-forming fragment','Amino-terminal, 10-15 nm rings'],['Lactate dehydrogenase release','Increased'],['Pore-protein knockout macrophages','Cleave cytokines but do not lyse'],['Patient NLRP3','Germline gain-of-function substitution'],['Patient response to IL-1 blockade','Symptoms resolve']],
 ask:'Which process do these findings describe?',
 c:[
  ['Autophagy that recycles organelles', 'Not cell lysis.'],
  ['Inflammasome activation leading to pyroptosis, an inflammatory form of programmed cell death', 'Correct. Inflammasomes (NLRP3, NLRC4, AIM2) sense microbial products and danger signals (uric acid, cholesterol crystals, ATP) and activate caspase-1. Caspase-1 matures IL-1β and IL-18 and cleaves gasdermin D to cause pyroptosis (lytic, inflammatory), unlike apoptosis (non-inflammatory, intact membranes). NLRP3 gain-of-function causes cryopyrin-associated periodic syndromes, treated with IL-1 blockers (anakinra, canakinumab). Gout and atherosclerosis also involve NLRP3.'],
  ['Apoptosis through caspase-3 without inflammation', 'Apoptosis is non-inflammatory.'],
  ['Ferroptosis from iron-dependent lipid peroxidation', 'Different pathway.'],
  ['Necrosis caused by ischemia', 'Not programmed.'],
  ['Complement membrane attack complex lysis', 'Not caspase-1-driven.']
 ], a:1,
 k:'Inflammasome (NLRP3) → caspase-1 → IL-1β/IL-18 + gasdermin D pores → pyroptosis; CAPS (NLRP3 gain) → anakinra; gout crystals activate NLRP3.'
},
{
 id:'gp160', s:'General principles', d:'Behavioral science',
 q:'Investigators report the results of a randomized, double-blind, placebo-controlled trial of a new oral calcitonin gene-related peptide receptor antagonist for acute migraine. Eight hundred adults with episodic migraine were randomized 1 to 1 to drug or an identical-appearing inert tablet, and neither participants, treating clinicians nor outcome assessors knew the assignment; the primary outcome was patient-reported freedom from pain at 2 hours after treating a single moderate or severe attack. As required by the institutional review board, the written consent form listed the adverse effects observed in phase 2, naming fatigue, dizziness, nausea and dry mouth, and participants were told during consent that these might occur. In the active arm, 46% achieved the primary outcome. In the placebo arm, 32% of participants reported meaningful pain relief and 19% reported complete pain freedom at 2 hours, despite receiving a tablet with no pharmacologic activity, and the placebo response was larger among those who had been told the drug was promising. Separately, 18% of participants in the placebo arm discontinued because of adverse effects, and the symptoms they reported closely mirrored those enumerated on the consent form, with fatigue in 11% and dizziness in 8%; discontinuation for adverse effects in the active arm was 21%, not significantly different. An embedded open-label arm given the same inert tablet with the disclosure that it contained no active medicine also showed a smaller but measurable reduction in pain scores. The authors are asked to name and explain the two phenomena evident in the placebo arm and to say why a blinded placebo comparator was essential.',
 labs:[['Randomized participants','800 (1:1)'],['Primary outcome, active arm','46% pain-free at 2 hours'],['Meaningful relief, placebo arm','32%'],['Pain freedom, placebo arm','19%'],['Discontinuation for adverse effects, placebo','18%'],['Fatigue in placebo arm','11%'],['Dizziness in placebo arm','8%'],['Discontinuation for adverse effects, active','21%'],['Adverse effects listed on consent form','Fatigue, dizziness, nausea, dry mouth'],['Open-label inert tablet arm','Measurable pain reduction']],
 ask:'Which phenomena explain these placebo-group findings?',
 c:[
  ['Recall bias', 'Not relevant.'],
  ['Type I and type II error', 'Statistical errors.'],
  ['The placebo effect (benefit from expectations and conditioning) and the nocebo effect (adverse effects caused by negative expectations)', 'Correct. Placebo responses involve expectation, conditioning and endogenous opioid and dopamine release; they are large for subjective outcomes like pain. Nocebo effects cause side effects from negative expectations (e.g., reading the consent form). Blinded placebo arms let investigators separate true drug effects. Regression to the mean and natural history also contribute to apparent placebo improvement.'],
  ['Hawthorne and Pygmalion effects', 'These concern behavior from being observed and expectations of others.'],
  ['Lead-time bias', 'Not relevant.'],
  ['Confounding and selection bias', 'Randomization addresses these.']
 ], a:2,
 k:'Placebo (benefit from expectation/conditioning, endogenous opioids) and nocebo (adverse effects from negative expectation); blinded placebo arms separate drug effects.'
},
{
 id:'gp161', s:'General principles', d:'Pharmacology',
 q:'In an isolated tissue bath experiment, strips of guinea pig ileal longitudinal smooth muscle are mounted under isometric tension and exposed to cumulative concentrations of a full agonist acting at a G protein-coupled receptor, with contraction recorded by a force transducer. Radioligand binding studies performed in parallel on membranes from the same tissue establish an equilibrium dissociation constant for the agonist of 180 nmol/L, a total receptor density of 1.2 pmol/mg of membrane protein, and a direct relationship between fractional occupancy and concentration. In the intact tissue, a maximal contractile response of 4.2 g of tension is reached at an agonist concentration of 20 nmol/L, which radioligand studies show corresponds to occupancy of only about 10% of the receptor population, and the concentration producing half-maximal contraction is 4 nmol/L, far below the measured dissociation constant. The tissue is then pretreated with graded concentrations of an irreversible alkylating antagonist that covalently inactivates receptors, followed by extensive washing, and the agonist concentration-response relationship is redetermined. After inactivation of 70% of the receptors, confirmed by a 70% fall in specific radioligand binding, the curve is displaced to the right with the half-maximal concentration rising from 4 to 14 nmol/L, yet the maximal tension developed remains 4.2 g. After inactivation of 90% of receptors the curve shifts further right with the maximum still essentially preserved at 4.0 g, and only after 95% of receptors have been inactivated does the maximal tension finally fall, to 2.4 g, with further decline at 99% inactivation.',
 labs:[['Agonist dissociation constant (Kd)','180 nmol/L'],['Agonist EC50 in intact tissue','4 nmol/L'],['Occupancy at maximal response','~10%'],['Maximal tension (control)','4.2 g'],['EC50 after 70% inactivation','14 nmol/L'],['Maximal tension after 70% inactivation','4.2 g'],['Maximal tension after 90% inactivation','4.0 g'],['Maximal tension after 95% inactivation','2.4 g'],['Receptor density','1.2 pmol/mg protein'],['Confirmation of inactivation','Proportional fall in specific binding']],
 ask:'What explains the unchanged maximal response after 70% receptor inactivation?',
 c:[
  ['The tissue has spare receptors (receptor reserve): maximal effect needs only a fraction of receptors, so losing some lowers potency before efficacy', 'Correct. Spare receptors exist when maximal response occurs at less than full occupancy (EC50 < Kd), due to signal amplification. Irreversible (noncompetitive) antagonists first shift the curve right; once the reserve is gone, Emax falls. Competitive antagonists shift the curve right without lowering Emax (surmountable); noncompetitive antagonists lower Emax.'],
  ['The antagonist is competitive', 'It is irreversible.'],
  ['Tachyphylaxis occurred', 'Rapid desensitization would lower response.'],
  ['The agonist is a partial agonist', 'Partial agonists have lower Emax.'],
  ['The agonist acts on a different receptor', 'Not suggested.'],
  ['The antagonist is an inverse agonist', 'Not described.']
 ], a:0,
 k:'Spare receptors: Emax at partial occupancy (EC50 < Kd); irreversible antagonist shifts right first, lowers Emax only after reserve is used up.'
},
{
 id:'gp162', s:'General principles', d:'Pharmacology',
 q:'A 6-day-old infant born at 32 weeks of gestation weighing 1,650 g is being treated at a district hospital in a low-resource setting for culture-proven gram-negative meningitis. Because third-generation cephalosporins are out of stock, the infant receives an older broad-spectrum agent that binds the 50S ribosomal subunit and inhibits peptidyl transferase, dosed at 100 mg/kg/day in four divided doses, a regimen used for older children; no serum concentration monitoring is available at the facility and none was performed during the first 3 days. The infant initially stabilized, with resolution of fever and improving feeding. On day 4 of therapy the nursing staff note that the infant has become progressively limp and lethargic with poor suck, and over 12 hours develops abdominal distension with bilious vomiting and absent bowel sounds, refuses feeds, and takes on a dusky ashen-gray color of the trunk and extremities. Temperature is 35.9 C, pulse is 186/min, respirations are 68/min with grunting, and blood pressure is 38/20 mm Hg with a capillary refill time of 6 seconds. The anterior fontanelle is soft and flat and repeat cerebrospinal fluid analysis shows improving pleocytosis with sterile cultures, arguing against progressive infection; abdominal radiograph shows gaseous distension without pneumatosis, free air or portal venous gas, arguing against necrotizing enterocolitis, and blood cultures drawn now are sterile at 48 hours. A serum drug concentration sent to a reference laboratory and resulted several days later is 68 mcg/mL, far above the therapeutic range, and hepatic and renal function studies show conjugated bilirubin and creatinine appropriate for gestational age.',
 labs:[['Serum drug concentration','68 mcg/mL (10-25 therapeutic)'],['Dose administered','100 mg/kg/day'],['Gestational age at birth','32 weeks'],['Weight','1,650 g'],['Repeat CSF cultures','Sterile'],['Repeat CSF pleocytosis','Improving'],['Blood cultures (current)','Sterile at 48 hours'],['Abdominal radiograph','Gaseous distension, no pneumatosis or free air'],['Blood pressure','38/20 mm Hg'],['Arterial lactate','7.6 mmol/L (0.5-2.2)']],
 ask:'Why are neonates at particular risk of this toxicity?',
 c:[
  ['The drug prolongs the QT interval', 'Not the mechanism here.'],
  ['Neonates metabolize drugs faster than adults', 'Neonatal metabolism is slower.'],
  ['The drug crosses the blood-brain barrier poorly', 'It crosses well; not the issue.'],
  ['Neonates have low UDP-glucuronosyltransferase activity and immature renal excretion, so the drug accumulates', 'Correct. Gray baby syndrome: chloramphenicol accumulates in neonates because of immature hepatic glucuronidation and renal clearance, inhibiting mitochondrial function, causing vomiting, cyanosis/gray color, hypotension and cardiovascular collapse. Chloramphenicol also causes dose-dependent anemia and idiosyncratic aplastic anemia. Other neonatal glucuronidation problems: physiologic jaundice.'],
  ['Neonates have increased plasma protein binding', 'Albumin is lower.'],
  ['The drug causes kernicterus by displacing bilirubin', 'That is sulfonamides/ceftriaxone.']
 ], a:3,
 k:'Gray baby syndrome: chloramphenicol accumulates (↓neonatal UGT, immature kidneys) → gray color, hypotension, collapse; also aplastic anemia.'
},
{
 id:'gp163', s:'General principles', d:'Pharmacology',
 q:'A 45-year-old man is admitted to the intensive care unit with septic shock from a necrotizing soft tissue infection. He weighs 160 kg at a height of 170 cm, giving a body mass index of 55 kg/m2; his calculated ideal body weight is 75 kg and his adjusted body weight, using the conventional 0.4 correction factor, is 109 kg. He requires deep sedation for mechanical ventilation in prone position and empiric gram-negative coverage, and the critical care pharmacist is asked to calculate two loading doses. The first drug is a highly lipophilic sedative with an octanol-water partition coefficient above 1,000, 98% protein binding and a volume of distribution in lean adults of 4 L/kg that is known from population pharmacokinetic studies to expand roughly in proportion to total body mass in obesity because adipose tissue serves as a large reservoir. The second drug is a hydrophilic aminoglycoside with negligible protein binding, no appreciable partitioning into fat, and a volume of distribution of 0.25 L/kg in lean adults that increases only modestly in obesity because it distributes into extracellular water, which rises by roughly 30% of excess body weight. The team notes that both loading doses are determined by the relationship between the target plasma concentration and the volume of distribution rather than by clearance, whereas the subsequent maintenance regimens will depend on clearance, which is altered separately by his acute kidney injury with a creatinine of 2.1 mg/dL and a urine output of 0.4 mL/kg/h.',
 labs:[['Total body weight','160 kg'],['Ideal body weight','75 kg'],['Adjusted body weight','109 kg'],['Body mass index','55 kg/m2'],['Sedative volume of distribution (lean)','4 L/kg'],['Sedative protein binding','98%'],['Aminoglycoside volume of distribution (lean)','0.25 L/kg'],['Aminoglycoside protein binding','Negligible'],['Creatinine','2.1 mg/dL (0.6-1.2)'],['Urine output','0.4 mL/kg/h (>=0.5)']],
 ask:'Which dosing approach is most appropriate?',
 c:[
  ['Use ideal body weight for both drugs', 'Underdoses lipophilic loading.'],
  ['Use total body weight for both drugs', 'Overdoses hydrophilic drugs.'],
  ['Loading doses are not affected by body composition', 'They are.'],
  ['Base maintenance doses on volume of distribution', 'Maintenance depends on clearance.'],
  ['Use a weight closer to total body weight for the lipophilic drug, because its volume of distribution expands with fat, and ideal or adjusted body weight for the hydrophilic drug', 'Correct. Loading dose = Cp target × Vd. Lipophilic drugs distribute into fat (larger Vd in obesity), so loading doses are based on total body weight; they may also have prolonged effects (fat stores). Hydrophilic drugs distribute mainly in lean tissue and water, so use ideal or adjusted body weight. Maintenance doses depend on clearance, not Vd.'],
  ['Base loading doses on clearance', 'Loading doses depend on Vd.']
 ], a:4,
 k:'Obesity dosing: loading dose = Cp × Vd; lipophilic drugs use total body weight; hydrophilic use ideal/adjusted weight; maintenance depends on clearance.'
},
{
 id:'gp164', s:'General principles', d:'Pharmacology',
 q:'A clinical pharmacology conference reviews four patients with unexpected drug responses that share a single underlying principle. Patient 1 is a 62-year-old man who suffered definite stent thrombosis 4 months after drug-eluting stent placement despite documented adherence to aspirin and clopidogrel; platelet function testing showed high on-treatment ADP-induced reactivity and genotyping showed CYP2C19 *2/*2, making him a poor metabolizer. Patient 2 is a 34-year-old woman who obtained no analgesia whatever from codeine 60 mg after third molar extraction, rating her pain 9 of 10 at 2 hours, and whose plasma showed abundant codeine with undetectable morphine and morphine-6-glucuronide; CYP2D6 genotyping showed two non-functional alleles. Patient 3 is a 19-year-old man receiving high-dose cyclophosphamide before stem cell transplantation who developed gross hematuria with suprapubic pain on day 3; cystoscopy showed diffuse mucosal edema and hemorrhage, and the toxicity was attributed to a urinary metabolite generated when the hepatically activated compound decomposes, prompting the addition of mesna and aggressive hydration for subsequent doses. Patient 4 is a 58-year-old woman taking enalapril, which has negligible affinity for angiotensin-converting enzyme as administered and requires hepatic carboxylesterase-mediated hydrolysis of its ethyl ester to generate the active diacid; her blood pressure response was blunted during an episode of acute hepatic dysfunction and improved when she was switched to lisinopril. The discussant notes that in each case the molecule administered differs from the molecule responsible for the effect, so that variation in the activating enzyme, or the site at which activation or decomposition occurs, determines both efficacy and toxicity.',
 labs:[['Patient 1 CYP2C19 genotype','*2/*2 (poor metabolizer)'],['Patient 1 ADP platelet reactivity','High on treatment'],['Patient 2 CYP2D6 genotype','Two non-functional alleles'],['Patient 2 plasma morphine','Undetectable'],['Patient 2 plasma codeine','Abundant'],['Patient 3 cystoscopy','Diffuse mucosal hemorrhage'],['Patient 3 implicated metabolite','Urinary, from hepatic activation'],['Patient 4 drug as administered','Negligible ACE affinity'],['Patient 4 activation step','Hepatic ester hydrolysis'],['Patient 4 response during hepatic dysfunction','Blunted']],
 ask:'Which concept links these drugs?',
 c:[
  ['They are all eliminated unchanged by the kidney', 'They require metabolism.'],
  ['They are all CYP450 inducers', 'Not shared.'],
  ['They all follow zero-order kinetics', 'Not shared.'],
  ['They are all inactivated by acetylation', 'Not shared.'],
  ['They all act on the same receptor', 'Different targets.'],
  ['They are prodrugs that need metabolic activation, so enzyme variation or activation sites shape their effects and toxicities', 'Correct. Prodrugs: clopidogrel (CYP2C19), codeine → morphine (CYP2D6; ultrarapid metabolizers risk toxicity), cyclophosphamide (CYP activation → acrolein causes hemorrhagic cystitis; mesna protects), enalapril → enalaprilat, levodopa, valacyclovir, azathioprine → 6-MP, tamoxifen (CYP2D6). Poor activation lowers efficacy; ultrarapid activation raises toxicity.']
 ], a:5,
 k:'Prodrugs: clopidogrel (2C19), codeine (2D6), cyclophosphamide (→ acrolein; mesna), enalapril, levodopa, valacyclovir, azathioprine, tamoxifen.'
},
{
 id:'hm117', s:'Heme & onc', d:'Pathology',
 q:'A 74-year-old man who had chemotherapy with an alkylating agent for lymphoma 6 years ago has fatigue and easy bruising. He has had two pneumonias this year. Blood smear shows oval macrocytes, neutrophils with only two nuclear lobes (pseudo-Pelger-Huët) and hypogranular cytoplasm. Bone marrow is hypercellular with dysplasia in all three cell lines, 7% blasts and ringed sideroblasts on iron stain. Cytogenetics show loss of chromosome 7.',
 labs:[['Hemoglobin','8.6 g/dL'],['MCV','108 fL'],['WBC','2,400/mm³'],['Platelets','48,000/mm³'],['Reticulocytes','0.4%'],['B12 and folate','normal']],
 ask:'Which statement best describes his disease?',
 c:[
  ['Megaloblastic anemia from B12 deficiency', 'B12 and folate are normal.'],
  ['A clonal stem cell disorder with ineffective hematopoiesis (cytopenias despite a cellular marrow) and dysplasia, at risk of transforming to acute myeloid leukemia', 'Correct. Myelodysplastic syndromes: older adults or after alkylating agents/radiation (therapy-related, often −5/−7). Cytopenias with hypercellular marrow from intramedullary apoptosis; dysplasia (pseudo-Pelger-Huët, ringed sideroblasts, micromegakaryocytes); blasts <20% (≥20% = AML). Del(5q) responds to lenalidomide. Treat with transfusions, hypomethylating agents (azacitidine), or stem cell transplant.'],
  ['Aplastic anemia with an empty fatty marrow', 'The marrow is hypercellular.'],
  ['Primary myelofibrosis', 'Fibrosis, teardrop cells, dry tap.'],
  ['Acute myeloid leukemia', 'Blasts are under 20%.'],
  ['Chronic lymphocytic leukemia', 'Lymphocytosis with smudge cells.']
 ], a:1,
 k:'MDS: clonal, ineffective hematopoiesis, dysplasia (pseudo-Pelger-Huët, ringed sideroblasts), blasts <20%; therapy-related −5/−7; del(5q) → lenalidomide; AML risk.'
},
{
 id:'hm118', s:'Heme & onc', d:'Pharmacology',
 q:'A 24-year-old man with stage IIA nodular sclerosing Hodgkin lymphoma has completed four cycles of a four-drug combination regimen with an excellent interim PET response. His chemotherapy includes an anthracycline, a glycopeptide antibiotic-derived agent, an alkylating agent and a plant alkaloid derived from the Madagascar periwinkle. Before treatment he had normal neurologic and gastrointestinal function and no history of diabetes, alcohol use, vitamin deficiency or hereditary neuropathy. After the fourth cycle he reports that the tips of all his fingers and both feet feel numb and buzzing, as though they had fallen asleep, and the sensation has gradually extended to the mid-forearm and mid-calf. He has had increasing difficulty with fine tasks: he cannot button his shirt cuffs, has dropped two glasses, and his handwriting has become illegible. He also describes jaw pain when chewing and severe constipation, passing a stool only every 4 or 5 days with abdominal bloating and two episodes of crampy pain and vomiting that resolved with enemas; an abdominal radiograph during one episode showed dilated loops of bowel with air-fluid levels but no transition point or free air. On examination he has symmetric stocking-glove loss of pinprick and vibration sensation, absent ankle and reduced patellar reflexes, mild weakness of toe and finger extension with bilateral foot slap on walking, and a distended, tympanitic abdomen with sparse bowel sounds. His blood counts through all four cycles have remained near normal with no neutropenic episode and no need for growth factor support. Nerve conduction studies show a length-dependent axonal sensorimotor polyneuropathy.',
 labs:[['Hemoglobin','12.9 g/dL'],['WBC','5,800/mm³'],['Platelets','212,000/mm³'],['Vitamin B12','520 pg/mL'],['Hemoglobin A1c','5.2%'],['TSH','1.9 µU/mL'],['Nerve conduction','axonal sensorimotor neuropathy'],['Abdominal film','dilated loops, air-fluid levels'],['Interim PET','Deauville 2'],['Ankle reflexes','absent']],
 ask:'What is the mechanism of the drug that causes these symptoms?',
 c:[
  ['It crosslinks DNA strands', 'Alkylating agents.'],
  ['It inhibits dihydrofolate reductase', 'Methotrexate.'],
  ['It stabilizes microtubules', 'That is paclitaxel; vincristine prevents polymerization.'],
  ['It generates free radicals that cause lung fibrosis', 'Bleomycin.'],
  ['It binds β-tubulin and prevents microtubule polymerization, impairing axonal transport in long peripheral and autonomic nerves', 'Correct. Vincristine inhibits microtubule assembly (M-phase arrest). Its dose-limiting toxicity is peripheral sensorimotor neuropathy (areflexia, paresthesias, foot drop) and autonomic neuropathy (constipation, paralytic ileus), with little myelosuppression. Vinblastine is more myelosuppressive. Never give vincristine intrathecally (fatal). Taxanes stabilize microtubules and also cause neuropathy.'],
  ['It inhibits topoisomerase II', 'Etoposide, anthracyclines.']
 ], a:4,
 k:'Vincristine: blocks microtubule polymerization; peripheral and autonomic neuropathy (ileus), minimal myelosuppression; never intrathecal.'
},
{
 id:'hm119', s:'Heme & onc', d:'Genetics',
 q:'A molecular biology laboratory studies blood from a 7-year-old boy who has had recurrent episodes of severe pain in the long bones, chest and abdomen since the age of 10 months, several requiring hospital admission for opioids, together with a chronic anemia and intermittent scleral icterus. Sequencing of the coding region of his beta-globin gene reveals a single base substitution in the sixth codon, changing GAG to GTG, present on both alleles; the remainder of the gene, the promoter and the splice sites are normal, and alpha-globin gene copy number is normal. Hemoglobin electrophoresis performed at alkaline pH on cellulose acetate shows a single major band that migrates more slowly toward the anode than a hemoglobin A control run alongside it, with no hemoglobin A band present and a modest hemoglobin F band of 7%; isoelectric focusing confirms a hemoglobin with a higher isoelectric point than hemoglobin A. When a sample of his washed red cells is suspended in buffer and deoxygenated in vitro with sodium metabisulfite, the cells progressively become elongated, crescentic and rigid over several minutes, and the viscosity of the cell suspension rises sharply; re-oxygenation partially reverses the shape change in most cells but a fraction remain irreversibly deformed. Purified hemoglobin from his cells, when concentrated and deoxygenated, forms long birefringent fibers visible by polarizing microscopy, and the delay time before fiber formation shortens steeply as hemoglobin concentration rises. Adding purified fetal hemoglobin to the solution markedly lengthens the delay time and reduces fiber formation. The investigators ask which physicochemical consequence of the substitution accounts for these observations.',
 labs:[['Beta-globin sequence','codon 6 GAG→GTG, homozygous'],['Hemoglobin electrophoresis','single slow band, no HbA'],['Hemoglobin F','7%'],['Hemoglobin','8.1 g/dL'],['Reticulocytes','11%'],['LDH','640 U/L'],['Indirect bilirubin','3.2 mg/dL'],['Metabisulfite test','positive'],['Polarizing microscopy','birefringent fibers on deoxygenation'],['Effect of added HbF','delay time lengthened']],
 ask:'How does this mutation cause red cells to sickle?',
 c:[
  ['A nonsense mutation truncates the β chain', 'It is a missense mutation.'],
  ['The mutation raises oxygen affinity, preventing release', 'Not the mechanism of sickling.'],
  ['A splice site mutation reduces β-globin production', 'That is β-thalassemia.'],
  ['A deletion removes the α-globin genes', 'That is α-thalassemia.'],
  ['Lysine replaces glutamate, forming crystals', 'That is HbC.'],
  ['Glutamate (charged, hydrophilic) is replaced by valine (hydrophobic), which creates a sticky patch that binds neighboring deoxy-hemoglobin molecules and forms polymers', 'Correct. HbS: missense mutation (Glu6Val). Loss of a negative charge slows migration toward the anode. In the deoxy state the hydrophobic valine fits into a pocket on another β chain, forming long polymers that distort red cells. Sickling increases with low O₂, acidosis, dehydration and high altitude; HbF inhibits polymerization (hydroxyurea raises HbF). HbC (Glu6Lys) migrates even slower and forms crystals.']
 ], a:5,
 k:'HbS: Glu6Val missense → hydrophobic patch → deoxy-HbS polymerization; slower anodal migration; HbF inhibits; HbC = Glu6Lys (crystals).'
},
{
 id:'hm120', s:'Heme & onc', d:'Immunology',
 q:'A 62-year-old man with BRAF wild-type metastatic cutaneous melanoma involving the lungs and liver begins treatment with an intravenous monoclonal antibody directed against programmed cell death protein 1 on T lymphocytes, given every 3 weeks. He has no autoimmune history and was not taking corticosteroids. Restaging CT after 3 months shows a 60% reduction in the sum of target lesion diameters and his lactate dehydrogenase normalizes. Shortly after the fifth dose he develops watery, non-bloody diarrhea up to eight times a day with crampy lower abdominal pain, nocturnal stools and urgency; stool studies including culture, Clostridioides difficile toxin, ova and parasites and a viral panel are all negative, and he has taken no antibiotics or laxatives. Colonoscopy shows diffuse erythema, loss of vascular pattern and multiple shallow ulcers from the rectum to the hepatic flexure, and biopsies show a neutrophilic and lymphocytic infiltrate of the lamina propria with cryptitis, crypt abscesses and apoptotic bodies in crypt epithelium, without granulomas or viral inclusions. His diarrhea improves on high-dose corticosteroids. One month later, while tapering steroids, he returns with profound fatigue, anorexia, nausea, light-headedness on standing and a 4 kg weight loss. He is not hyperpigmented. Laboratory studies show a low free thyroxine with an inappropriately low thyroid-stimulating hormone, a low 8 AM cortisol with a low adrenocorticotropic hormone, a low testosterone with a low luteinizing hormone, and a mildly elevated prolactin; his serum sodium is low with a normal potassium. MRI of the pituitary shows a diffusely enlarged, homogeneously enhancing gland with thickening of the stalk and no discrete adenoma or hemorrhage.',
 labs:[['Free T4','0.4 ng/dL (0.8-1.8)'],['TSH','0.3 µU/mL (0.4-4.0)'],['8 AM cortisol','2.1 µg/dL'],['ACTH','6 pg/mL (10-60)'],['Testosterone','110 ng/dL'],['LH','1.1 mIU/mL'],['Prolactin','mildly elevated'],['Sodium','129 mEq/L'],['Potassium','4.2 mEq/L'],['Pituitary MRI','diffuse enlargement, stalk thickening']],
 ask:'What is the mechanism of these adverse effects?',
 c:[
  ['Opportunistic infection from neutropenia', 'Not the mechanism.'],
  ['Releasing an inhibitory checkpoint on T cells breaks peripheral tolerance, so T cells attack normal tissues (immune-related adverse events)', 'Correct. PD-1 (pembrolizumab, nivolumab) and CTLA-4 (ipilimumab) inhibitors boost antitumor T cells by blocking inhibitory signals but cause autoimmunity: colitis, hepatitis, pneumonitis, dermatitis, thyroiditis, hypophysitis (more with CTLA-4), adrenalitis, type 1 diabetes, myocarditis. Treat with glucocorticoids and hormone replacement. PD-L1 on tumors mediates immune evasion.'],
  ['Tumor lysis syndrome', 'Electrolyte disorders.'],
  ['IgE-mediated allergy to the antibody', 'Not the pattern.'],
  ['Metastases to the pituitary and colon', 'Inflammatory, immune-mediated.'],
  ['Direct cytotoxic damage to rapidly dividing gut cells', 'That is conventional chemotherapy.']
 ], a:1,
 k:'Checkpoint inhibitors (PD-1, PD-L1, CTLA-4): immune-related AEs (colitis, hepatitis, pneumonitis, thyroiditis, hypophysitis, T1DM, myocarditis); steroids.'
},
{
 id:'hm121', s:'Heme & onc', d:'Immunology',
 q:'A hospital blood bank is simultaneously preparing products for three patients on a busy trauma evening, and the resident on call reviews each request with the technologist. Patient 1 is a 44-year-old man with blood type AB, RhD positive, who is actively bleeding from a splenic laceration and needs red cells within minutes; the inventory shows no group AB red cell units anywhere in the region, and the technologist asks which units may be issued. Patient 2 is a 28-year-old woman with blood type O, RhD negative, with a dilutional coagulopathy after massive transfusion, whose international normalized ratio is 2.4 and fibrinogen 110 mg/dL; the team has requested four units of fresh frozen plasma and the inventory holds mostly group A and group AB plasma. Patient 3 is a 61-year-old woman with blood type A, RhD positive, receiving induction chemotherapy for acute myeloid leukemia, whose platelet count is 6,000/mm³ with oral petechiae; only group O apheresis platelet units are available, one of which is labeled as having a high-titer anti-A isoagglutinin. None of the three has a positive antibody screen, none has had a prior transfusion reaction, and none is a candidate for autologous or directed donation. The technologist reminds the resident that red cell compatibility depends on the antigens present on the donor cells and the naturally occurring IgM antibodies in the recipient\'s plasma, whereas plasma compatibility depends on the antibodies contained in the donor plasma and the antigens on the recipient\'s cells, so the universal donor and universal recipient are reversed between the two product types.',
 labs:[['Patient 1 type','AB, RhD positive'],['Patient 1 hemoglobin','6.2 g/dL, actively bleeding'],['Patient 2 type','O, RhD negative'],['Patient 2 INR','2.4'],['Patient 2 fibrinogen','110 mg/dL'],['Patient 3 type','A, RhD positive'],['Patient 3 platelets','6,000/mm³'],['Antibody screens','negative in all three'],['Inventory red cells','no group AB units'],['Inventory platelets','group O only']],
 ask:'Which statement about ABO compatibility is correct?',
 c:[
  ['Patient 1 can receive only AB red cells', 'AB recipients can receive any RBC type.'],
  ['Rh status does not matter for red cells', 'Rh-negative women of childbearing age should get Rh-negative cells.'],
  ['ABO antibodies are IgG formed only after transfusion', 'They are natural IgM.'],
  ['Patient 1 can receive red cells of any ABO type (AB is the universal RBC recipient); patient 2 can receive plasma of any ABO type (O is the universal plasma recipient)', 'Correct. Red cells: donor antigens must not meet recipient antibodies. Type O RBCs (no A/B antigens) are the universal donor; AB recipients have no anti-A/anti-B, so they can receive any RBCs. Plasma is the reverse: AB plasma (no antibodies) is the universal plasma donor; O recipients (no A/B antigens) can receive any plasma. Anti-A and anti-B are IgM (natural, from gut flora), so mismatch causes acute intravascular hemolysis.'],
  ['Patient 2 must receive type O plasma only', 'O plasma contains anti-A and anti-B; O recipients can receive any plasma.'],
  ['Type O plasma is the universal plasma donor', 'AB plasma is the universal donor.']
 ], a:3,
 k:'ABO: O RBCs universal donor, AB universal RBC recipient; AB plasma universal donor, O universal plasma recipient; natural IgM anti-A/B.'
},
{
 id:'hm122', s:'Heme & onc', d:'Pharmacology',
 q:'A 38-year-old woman presented with gum bleeding, easy bruising and fatigue and was found to have a white cell count of 2,800/mm³, a platelet count of 22,000/mm³, an INR of 1.8, a fibrinogen of 98 mg/dL and a markedly elevated D-dimer. Her bone marrow showed hypergranular promyelocytes with bilobed nuclei and occasional cells containing bundles of Auer rods, and fluorescence in situ hybridization confirmed t(15;17) with the PML-RARA fusion, establishing acute promyelocytic leukemia. She was started immediately on all-trans retinoic acid and arsenic trioxide with cryoprecipitate and platelet support for her coagulopathy; no cytotoxic chemotherapy and no prophylactic corticosteroid were given. Her bleeding improved over the first week. On day 9 of treatment she develops a fever of 38.7°C without an identified source, progressive dyspnea requiring 6 liters of oxygen by nasal cannula, and a 5 kg weight gain with new pitting edema of both legs. Blood and urine cultures, respiratory viral testing and a galactomannan assay are negative, and she has received only maintenance intravenous fluids. On examination her blood pressure is 92/58 mm Hg, heart rate 112/min, with crackles at both bases and decreased breath sounds at the right base. Chest radiography shows new bilateral patchy infiltrates with bilateral pleural effusions and a normal cardiac silhouette, and echocardiography shows a normal ejection fraction with no pericardial effusion. Her white cell count has risen from 2,800 to 38,000/mm³, with the differential showing predominantly maturing myelocytes, metamyelocytes and neutrophils rather than blasts, and her creatinine has risen from 0.8 to 1.7 mg/dL.',
 labs:[['WBC','38,000/mm³ (from 2,800)'],['Differential','maturing granulocytes, few blasts'],['Creatinine','1.7 mg/dL (0.8 baseline)'],['Weight gain','5 kg'],['Blood pressure','92/58 mm Hg'],['Chest radiograph','bilateral infiltrates and effusions'],['Echocardiogram','normal ejection fraction'],['Blood cultures','negative'],['Fibrinogen','182 mg/dL'],['Platelets','64,000/mm³']],
 ask:'What is the mechanism of this complication?',
 c:[
  ['DIC causing pulmonary hemorrhage', 'Pattern fits differentiation syndrome.'],
  ['Transfusion-related acute lung injury', 'No transfusion described.'],
  ['The drugs induce rapid maturation of leukemic promyelocytes into neutrophils that release cytokines and infiltrate tissues, causing capillary leak', 'Correct. Differentiation syndrome: ATRA (binds the RARα portion of PML-RARA, releasing transcriptional repression) and arsenic trioxide (degrades PML-RARA) drive differentiation. Rising maturing WBC with fever, respiratory distress, infiltrates, effusions, weight gain, hypotension and kidney injury. Treat with dexamethasone; temporarily stop the drugs if severe.'],
  ['Tumor lysis syndrome', 'Electrolyte abnormalities.'],
  ['Bacterial pneumonia from neutropenia', 'WBC is high and rising.'],
  ['Hypervitaminosis A causing pseudotumor cerebri', 'Headache, not this pattern.']
 ], a:2,
 k:'APL differentiation syndrome (ATRA/arsenic): maturing neutrophils → cytokines, capillary leak (fever, infiltrates, effusions, weight gain, AKI); dexamethasone.'
},
{
 id:'hm123', s:'Heme & onc', d:'Pathology',
 q:'A 61-year-old woman has had progressive fatigue and exertional dyspnea for 3 months, now limiting her to one flight of stairs. She has had no fever, night sweats, weight loss, bleeding, bruising or recurrent infections, and no melena, hematochezia or heavy menses (she is 10 years postmenopausal). She has had no joint pains, rash, oral ulcers or Raynaud phenomenon, and she takes no medications apart from calcium and vitamin D. A chest CT obtained for a persistent dry cough incidentally reveals a well-circumscribed, homogeneous 5 cm soft tissue mass in the anterior mediastinum with smooth borders, no invasion of adjacent structures and no lymphadenopathy. On directed questioning she denies diplopia, ptosis, dysphagia, jaw fatigue with chewing or limb weakness that worsens through the day, and her neurologic examination including sustained upgaze and repetitive muscle testing is normal. On examination she is pale with a soft systolic flow murmur; there is no splenomegaly, hepatomegaly, lymphadenopathy, jaundice or petechiae. Her blood counts show a severe normocytic anemia with a normal white cell count, differential and platelet count, and an inappropriately low reticulocyte count; the peripheral smear shows normochromic normocytic red cells with no spherocytes, schistocytes, teardrops, blasts or dysplastic forms. Iron studies, B12, folate, thyroid function, erythropoietin (markedly elevated) and renal function are all consistent with a production defect rather than deficiency or hemolysis, and the direct antiglobulin test and hemolysis markers are negative. Bone marrow aspirate and biopsy show normocellular marrow with normal granulopoiesis and abundant normal megakaryocytes, but erythroid precursors comprise less than 1% of nucleated cells with no giant pronormoblasts and no viral inclusions; parvovirus B19 PCR on marrow and blood is negative, and HIV testing is negative.',
 labs:[['Hemoglobin','6.8 g/dL'],['MCV','92 fL'],['Reticulocytes','0.2%'],['WBC','6,100/mm³, normal differential'],['Platelets','248,000/mm³'],['Erythropoietin','markedly elevated'],['Marrow erythroid precursors','<1%'],['Parvovirus B19 PCR','negative'],['Direct antiglobulin test','negative'],['Anterior mediastinal mass','5 cm, encapsulated']],
 ask:'What explains her anemia?',
 c:[
  ['Pure red cell aplasia from an autoimmune (often T-cell mediated) attack on erythroid precursors associated with thymoma', 'Correct. Thymomas are linked to autoimmune paraneoplastic syndromes: myasthenia gravis (most common), pure red cell aplasia, and hypogammaglobulinemia (Good syndrome). PRCA = isolated anemia with very low reticulocytes and absent erythroid precursors. Other causes: parvovirus B19 (in immunocompromised), drugs, large granular lymphocytic leukemia. Thymectomy and immunosuppression may help.'],
  ['Iron deficiency anemia', 'Microcytic.'],
  ['Aplastic anemia', 'Would affect all three cell lines.'],
  ['Anemia of chronic disease', 'Mild, with erythroid precursors present.'],
  ['Myelodysplastic syndrome', 'Dysplasia in multiple lineages.'],
  ['Hemolytic anemia', 'Reticulocytes would be high.']
 ], a:0,
 k:'Thymoma: myasthenia gravis, pure red cell aplasia, hypogammaglobulinemia (Good syndrome); PRCA = isolated anemia, no erythroid precursors.'
},
{
 id:'hm124', s:'Heme & onc', d:'Pharmacology',
 q:'A 54-year-old woman with node-positive, hormone receptor-positive breast cancer is receiving adjuvant chemotherapy with docetaxel and cyclophosphamide every 21 days. After her first cycle she was admitted on day 9 with a temperature of 38.6°C and an absolute neutrophil count of 180/mm³; blood cultures were negative, she received broad-spectrum antibiotics, and her counts recovered by day 14, delaying the second cycle by a week. Because her regimen carries a high risk of febrile neutropenia and a dose delay compromises efficacy, her oncologist adds secondary prophylaxis with a recombinant hematopoietic growth factor given as a single subcutaneous injection 24 hours after each chemotherapy infusion. She has no history of sickle cell disease, no splenomegaly and no myelodysplasia, and she is not receiving concurrent radiation. With the subsequent three cycles her neutrophil nadir rises from 180 to 1,100/mm³, the duration of neutropenia shortens from 6 days to 2 days, she has no further febrile episodes, and all cycles are delivered on schedule at full dose. Serial counts show a transient rise in her white cell count to 32,000/mm³ two days after each injection, with a left-shifted differential containing band forms and occasional metamyelocytes and a rise in alkaline phosphatase, all of which normalize within a week. She reports that beginning about 12 hours after each injection she develops a deep, dull aching pain in her lower back, pelvis, sternum and proximal femurs that lasts 2 to 3 days, is not relieved by position, and responds partially to acetaminophen and loratadine. She has no fever with the pain, no left upper quadrant pain, no shortness of breath and no rash, and plain radiographs of the pelvis show no lesions.',
 labs:[['Nadir ANC (cycle 1)','180/mm³'],['Nadir ANC (with growth factor)','1,100/mm³'],['Peak WBC after injection','32,000/mm³'],['Differential','left shift with bands, metamyelocytes'],['Alkaline phosphatase','transiently elevated'],['LDH','transiently elevated'],['Hemoglobin','11.2 g/dL'],['Platelets','196,000/mm³'],['Pelvic radiographs','no lesions'],['Blood cultures (cycle 1)','negative']],
 ask:'What is the mechanism of the growth factor and the bone pain?',
 c:[
  ['Recombinant G-CSF binds receptors on myeloid progenitors, stimulating neutrophil proliferation and release; marrow expansion causes bone pain', 'Correct. Filgrastim/pegfilgrastim (G-CSF) shorten neutropenia and reduce febrile neutropenia after chemotherapy; also mobilize stem cells for collection. Adverse effects: bone pain, rarely splenic rupture. Sargramostim is GM-CSF. Epoetin stimulates red cells; romiplostim/eltrombopag stimulate platelets (TPO receptor).'],
  ['It is erythropoietin that stimulates red cell production', 'Erythropoietin targets red cells.'],
  ['It is interferon-α', 'Flu-like symptoms, not neutrophil recovery.'],
  ['It is a TPO receptor agonist', 'Raises platelets.'],
  ['It inhibits apoptosis of tumor cells', 'Not its action.'],
  ['It is an IL-2 analog that activates T cells', 'Aldesleukin.']
 ], a:0,
 k:'Filgrastim (G-CSF): ↑neutrophil production; prevents febrile neutropenia, mobilizes stem cells; bone pain, splenic rupture (rare).'
},
{
 id:'hm125', s:'Heme & onc', d:'Pharmacology',
 q:'A hematology consult service reviews four patients referred on the same day for macrocytic anemia, and the fellow is asked to match each to its mechanism. Patient 1 is a 58-year-old woman with seropositive rheumatoid arthritis who has taken methotrexate 15 mg weekly for 3 years; her rheumatologist stopped her folic acid supplement 6 months ago when she complained of cost, and she now has a hemoglobin of 10.2 g/dL with an MCV of 108 fL, oral ulcers and hypersegmented neutrophils on smear. Patient 2 is a 44-year-old man with AIDS receiving high-dose trimethoprim-sulfamethoxazole for Pneumocystis pneumonia; after 3 weeks of therapy his MCV has risen from 92 to 110 fL with hypersegmented neutrophils and a mild pancytopenia. Patient 3 is a 67-year-old man with type 2 diabetes who has taken metformin 1 g twice daily for 10 years and has a proton pump inhibitor for reflux; he has an MCV of 112 fL, hypersegmented neutrophils, numbness and burning of both feet with absent ankle reflexes and reduced vibration sense, an elevated methylmalonic acid and a normal folate. Patient 4 is a 26-year-old woman with sickle cell disease taking hydroxyurea, whose MCV has risen from 88 to 106 fL with a rise in fetal hemoglobin from 4% to 18%, a reticulocyte count that is not elevated, and a smear showing round macrocytes without any hypersegmented neutrophils. None of the four drinks alcohol excessively, none has had gastric or ileal surgery, and none has been exposed to nitrous oxide. The fellow is asked to state which enzyme or absorptive step each drug affects.',
 labs:[['Patient 1 MCV','108 fL, hypersegmented'],['Patient 1 folate','low'],['Patient 2 MCV','110 fL, hypersegmented'],['Patient 2 WBC','2,900/mm³'],['Patient 3 MCV','112 fL, hypersegmented'],['Patient 3 methylmalonic acid','elevated'],['Patient 3 B12','142 pg/mL'],['Patient 4 MCV','106 fL, no hypersegmentation'],['Patient 4 hemoglobin F','18% (from 4%)'],['Patient 4 reticulocytes','not elevated']],
 ask:'Which mechanism is correctly matched?',
 c:[
  ['All four cause hemolysis', 'They impair DNA synthesis.'],
  ['Methotrexate and trimethoprim inhibit dihydrofolate reductase; metformin reduces B12 absorption in the ileum; hydroxyurea inhibits ribonucleotide reductase', 'Correct. Drug-induced megaloblastic anemia: impaired DNA synthesis from DHFR inhibitors (methotrexate, trimethoprim, pyrimethamine), folate antagonists/absorption (phenytoin), B12 malabsorption (metformin, PPIs, nitrous oxide inactivates B12), and direct DNA synthesis inhibition (hydroxyurea, azathioprine, zidovudine). Leucovorin (folinic acid) bypasses DHFR.'],
  ['Hydroxyurea blocks intrinsic factor', 'It inhibits ribonucleotide reductase.'],
  ['Metformin inhibits DHFR', 'Metformin reduces B12 absorption.'],
  ['Trimethoprim inhibits thymidylate synthase', 'It inhibits DHFR.'],
  ['Methotrexate blocks B12 absorption', 'It inhibits DHFR.']
 ], a:1,
 k:'Drug megaloblastic anemia: DHFR (methotrexate, TMP, pyrimethamine), B12 (metformin, PPI, N₂O), DNA synthesis (hydroxyurea, AZT, azathioprine); leucovorin rescue.'
},
{
 id:'im72', s:'Immunology', d:'Immunology',
 q:'A 4-year-old boy had hives and vomiting within 15 minutes of eating a peanut butter cookie at age 2. Skin prick test to peanut is now 9 mm and specific IgE to Ara h 2 is elevated. His parents ask whether he is still allergic. An allergist performs a supervised oral food challenge with gradually increasing doses of peanut protein in the clinic. After the third dose he develops hives and wheezing, which are treated with IM epinephrine.',
 ask:'Which statement about this testing approach is correct?',
 c:[
  ['Antihistamines alone are first-line for anaphylaxis', 'Epinephrine is first-line.'],
  ['A positive skin test proves clinical allergy', 'Sensitization is not allergy.'],
  ['Food challenges are safe to do at home', 'Must be supervised.'],
  ['A positive skin or IgE test shows sensitization only; the supervised oral food challenge is the gold standard to confirm clinical allergy', 'Correct. IgE-mediated food allergy: skin prick and specific IgE (especially component tests like Ara h 2) indicate sensitization; many sensitized people tolerate the food. Double-blind placebo-controlled food challenge is the gold standard. Management: avoidance, epinephrine autoinjector, action plan; oral immunotherapy may induce desensitization. Early peanut introduction in infancy reduces peanut allergy risk.'],
  ['IgG food panels diagnose food allergy', 'IgG testing is not useful.'],
  ['Delaying peanut introduction prevents allergy', 'Early introduction reduces risk.']
 ], a:3,
 k:'Food allergy: skin/IgE tests show sensitization; supervised oral food challenge is gold standard; epinephrine; early peanut introduction prevents.'
},
{
 id:'im73', s:'Immunology', d:'Immunology',
 q:'A 22-year-old graduate student comes to clinic in early April with 3 weeks of sneezing fits, itchy watery eyes, nasal congestion and clear rhinorrhea, the same pattern she has had every spring for 6 years while trees pollinate. Symptoms begin within minutes of going outside and ease indoors, but on heavy pollen days her nose remains blocked for the rest of the evening and overnight, long after the sneezing and itching have settled, and she wakes with a dry mouth and a headache. Oral cetirizine relieves the sneezing and itch promptly but does little for the blockage. She has mild eczema in childhood and no asthma. She has a cat at home and has no symptoms in winter. Examination shows pale, boggy, edematous inferior turbinates with clear secretions, bilateral conjunctival injection with cobblestoning of the tarsal conjunctiva, infraorbital darkening and a transverse crease across the nasal bridge. A nasal smear shows numerous eosinophils and no neutrophils. Skin prick testing produces wheals to oak, birch and maple pollen and is negative to cat, dust mite and molds. Her physician explains that the immediate and the delayed parts of her reaction are produced by different mechanisms, which is why one drug helps only part of it.',
 labs:[['White blood cells','6,900/mm³'],['Blood eosinophils','480/µL'],['Total IgE','210 IU/mL'],['Birch-specific IgE','8.6 kU/L'],['Nasal smear','Eosinophils 35% of cells'],['Peak nasal inspiratory flow','60 L/min (low)'],['Spirometry','Normal'],['Fractional exhaled nitric oxide','18 ppb'],['Sinus imaging','Not performed'],['Nasal culture','Not indicated']],
 ask:'Which mechanism explains the late-phase nasal congestion several hours after exposure?',
 c:[
  ['Immune complex deposition in the nasal mucosa', 'Type III.'],
  ['Direct cytotoxic T-cell injury', 'Type IV.'],
  ['Neutrophil infiltration from bacterial infection', 'Nasal smear shows eosinophils.'],
  ['Complement activation by IgM', 'Not the mechanism.'],
  ['Vasomotor instability without immune involvement', 'Skin tests are positive.'],
  ['Th2 cytokines (IL-4, IL-5, IL-13) recruit eosinophils and other cells that release leukotrienes and other mediators, causing sustained inflammation and congestion', 'Correct. Allergic rhinitis is a type I hypersensitivity. Early phase (minutes): allergen cross-links IgE on mast cells → histamine (sneezing, itching, rhinorrhea). Late phase (4–8 h): eosinophils, basophils and Th2 cells cause congestion. Intranasal corticosteroids are most effective (treat both phases); antihistamines help itch/sneeze; leukotriene antagonists and immunotherapy are options.']
 ], a:5,
 k:'Allergic rhinitis: type I; early phase histamine, late phase eosinophils/Th2 → congestion; intranasal steroids most effective.'
},
{
 id:'im74', s:'Immunology', d:'Pharmacology',
 q:'A 30-year-old man is referred to an allergy clinic for asthma that remains poorly controlled on high-dose inhaled fluticasone with salmeterol. He uses his rescue inhaler five or six times a week, wakes breathless about twice a week, and has needed three courses of oral prednisone in the past year. Adherence has been checked with pharmacy refill records and his inhaler technique is good. He has had nasal polyps removed twice and has constant nasal congestion with loss of smell. Since childhood he has had atopic dermatitis, now covering about 20% of his body surface with excoriated, lichenified plaques on the flexures and hands, unresponsive to mid-potency topical corticosteroids and tacrolimus ointment. He sleeps poorly because of itch. Examination shows scattered expiratory wheezes, nasal polyps obstructing both middle meatuses, and widespread eczema with scattered crusting. Spirometry shows an FEV1 of 68% of predicted that improves by 14% after albuterol. His physician proposes a monoclonal antibody directed against a receptor subunit shared by two type 2 cytokines, reasoning that one drug may improve his asthma, his polyps and his eczema together. He asks whether the new drug will let him stop his inhaled steroid, how often it is injected, and whether it will help his skin as quickly as his breathing; he also wants to know why the eosinophil-directed drug his neighbor takes was not chosen for him.',
 labs:[['White blood cells','9,200/mm³'],['Blood eosinophils','650/µL (normal <500)'],['Total IgE','740 IU/mL'],['Fractional exhaled nitric oxide','52 ppb (normal <25)'],['Hemoglobin','14.6 g/dL'],['Platelets','268,000/mm³'],['Alpha-1 antitrypsin','Normal'],['Aspergillus-specific IgE','Negative'],['Chest radiograph','Hyperinflation, no infiltrate'],['Sinus CT','Pansinusitis with polyps']],
 ask:'Which drug and mechanism fit?',
 c:[
  ['Tocilizumab, which blocks IL-6 receptors', 'Rheumatoid arthritis, CRS.'],
  ['Omalizumab, which binds free IgE', 'Not FDA-approved for atopic dermatitis.'],
  ['Dupilumab, which blocks IL-4 receptor α and inhibits both IL-4 and IL-13 signaling', 'Correct. Dupilumab (anti-IL-4Rα) treats atopic dermatitis, eosinophilic asthma, chronic rhinosinusitis with nasal polyps and eosinophilic esophagitis. Side effects: conjunctivitis, transient eosinophilia. Omalizumab (anti-IgE) treats allergic asthma and urticaria; mepolizumab/reslizumab (anti-IL-5) and benralizumab (anti-IL-5R) treat eosinophilic asthma; tezepelumab blocks TSLP.'],
  ['Mepolizumab, which binds IL-5', 'Targets eosinophils, not atopic dermatitis.'],
  ['Infliximab, which blocks TNF-α', 'Not for asthma.'],
  ['Ustekinumab, which blocks IL-12/23', 'Psoriasis, IBD.']
 ], a:2,
 k:'Dupilumab: anti-IL-4Rα (IL-4 + IL-13) → atopic dermatitis, asthma, nasal polyps, EoE; omalizumab anti-IgE; mepolizumab anti-IL-5.'
},
{
 id:'im75', s:'Immunology', d:'Immunology',
 q:'A 56-year-old woman undergoes a contrast-enhanced CT of the abdomen for weight loss. She has never received iodinated contrast before and has no history of asthma, drug allergy or atopy; she eats shellfish without difficulty. Within 5 minutes of the injection she becomes flushed and develops diffuse urticaria, throat tightness and audible wheeze, and she vomits once. Blood pressure falls to 84/50 mm Hg and pulse rises to 128/min. She is treated with intramuscular epinephrine 0.5 mg, oxygen and intravenous fluids, with resolution of the wheeze within 10 minutes and of the hives over 2 hours; she requires no second dose and no vasopressors. A serum tryptase drawn 1 hour after onset is 32 ng/mL, falling to 5 ng/mL when repeated 2 days later, confirming mast cell degranulation. Six weeks later, allergy testing shows no specific IgE to the contrast agent, and both skin prick and intradermal testing with the same agent are negative. The allergist explains why a reaction of this kind can occur on first exposure and why prior sensitization is not required, and discusses premedication and the choice of agent for any future imaging. She asks whether she can ever have a contrast study again, whether the reaction means she is allergic to iodine or to shellfish, and what should be written in her chart so that this is not repeated.',
 labs:[['Tryptase (1 hour)','32 ng/mL (normal <11.4)'],['Tryptase (baseline)','5 ng/mL'],['Total IgE','44 IU/mL'],['Contrast-specific IgE','Not detected'],['Skin prick test to contrast','Negative'],['Intradermal test to contrast','Negative'],['Complement C3 and C4','Normal'],['Urinary methylhistamine','Elevated acutely'],['Eosinophil count','180/µL'],['Chest radiograph','Clear']],
 ask:'What best explains her reaction?',
 c:[
  ['Contrast-induced acute kidney injury', 'Not this presentation.'],
  ['IgE-mediated sensitization from a prior exposure', 'No prior exposure and no IgE.'],
  ['Complement deficiency', 'Not suggested.'],
  ['Immune complex formation', 'Type III takes days.'],
  ['Direct, IgE-independent activation of mast cells and basophils (in part through MRGPRX2) causing degranulation: a non-allergic anaphylactic reaction', 'Correct. Many reactions to contrast, vancomycin (red man syndrome), opioids and some neuromuscular blockers are non-IgE-mediated (formerly "anaphylactoid"): drugs directly trigger mast cell degranulation. They can occur on first exposure and look like anaphylaxis. Treat the same way (epinephrine). Premedication with steroids and antihistamines and using a different agent lowers future risk. Shellfish allergy does not predict contrast reactions.'],
  ['Iodine allergy linked to shellfish allergy', 'Not a valid concept.']
 ], a:4,
 k:'Contrast reactions: often non-IgE direct mast cell activation (MRGPRX2), first exposure possible; treat like anaphylaxis; premedicate; shellfish irrelevant.'
},
{
 id:'im76', s:'Immunology', d:'Immunology',
 q:'A 35-year-old commercial beekeeper was stung on the neck 3 months ago and within 10 minutes developed generalized hives, throat tightness, wheeze and a blood pressure of 78/40 mm Hg, requiring two doses of intramuscular epinephrine and an overnight admission. He had tolerated dozens of stings in previous years with only local swelling. Testing 6 weeks later showed a positive skin test and specific IgE to honeybee venom, with a normal baseline tryptase. He maintains 40 hives and cannot avoid future stings without giving up his livelihood. His allergist begins subcutaneous venom immunotherapy with weekly injections of increasing doses, reaching a 100-µg maintenance dose over 15 weeks, then monthly injections planned for 5 years; he carries two epinephrine autoinjectors throughout. Serial blood samples show venom-specific IgG4 rising more than tenfold, a gradual fall in venom-specific IgE after an initial rise, an increase in interleukin-10-producing regulatory T cells on stimulation assays, and reduced basophil activation at a fixed venom concentration. Eighteen months into treatment he is stung twice on the forearm and has only local swelling. He asks how the injections changed his immune response and whether he can stop carrying his autoinjectors now.',
 labs:[['Venom-specific IgE (baseline)','18 kU/L'],['Venom-specific IgE (18 months)','7 kU/L'],['Venom-specific IgG4','Increased 12-fold'],['IL-10-producing T cells','Increased on stimulation'],['Basophil activation test','Reduced 70%'],['Baseline tryptase','5.2 ng/mL'],['Maintenance dose','100 µg monthly'],['Field sting reaction','Local swelling only'],['Skin test at 18 months','Still positive'],['Total IgE','290 IU/mL']],
 ask:'How does this therapy reduce his risk?',
 c:[
  ['It destroys IgE-producing plasma cells', 'Not the mechanism.'],
  ['It depletes mast cells', 'Not the mechanism.'],
  ['Allergen immunotherapy shifts the response toward tolerance: regulatory T cells (IL-10, TGF-β), blocking IgG4 antibodies and reduced Th2 and mast cell activity', 'Correct. Venom immunotherapy reduces the risk of systemic reactions from ~60% to <5%. Mechanisms: Tregs, IgG4 "blocking" antibodies that intercept allergen before it binds IgE, Th2-to-Th1 shift, later reduced IgE. Also used for allergic rhinitis and asthma. He should carry epinephrine.'],
  ['It induces a type III hypersensitivity', 'Not the mechanism.'],
  ['It increases IgE production to saturate receptors', 'Not the mechanism.'],
  ['It blocks histamine H1 receptors', 'That is an antihistamine.']
 ], a:2,
 k:'Venom immunotherapy: Tregs (IL-10, TGF-β), IgG4 blocking antibodies, Th2→Th1 shift; cuts systemic sting reactions; carry epinephrine.'
},
{
 id:'mu86', s:'Multisystem', d:'Microbiology',
 q:'An HIV clinic reviews three patients newly engaged in care, none of whom has ever taken antiretroviral therapy or any prophylaxis. Patient 1 is a 34-year-old man with a CD4 count of 420/mm³ who has white curd-like plaques on the buccal mucosa and tongue that scrape off leaving an erythematous base, together with a painful vesicular eruption in a single thoracic dermatome. He has no fever, no cough and no weight loss. Patient 2 is a 41-year-old woman with a CD4 count of 140/mm³ and 5 weeks of progressive nonproductive cough and exertional dyspnea; her oxygen saturation is 97% at rest but falls to 85% after walking the corridor, the chest radiograph shows bilateral perihilar ground-glass opacities without effusion, serum lactate dehydrogenase is 640 U/L and beta-D-glucan is markedly elevated. Patient 3 is a 29-year-old man with a CD4 count of 30/mm³ who has had 2 months of daily fevers, 9 kg of weight loss, drenching sweats and abdominal discomfort; he has hepatosplenomegaly, a hemoglobin of 7.8 g/dL, an alkaline phosphatase of 680 U/L with a normal bilirubin, and two mycobacterial blood cultures growing acid-fast bacilli that are identified as a slow-growing nontuberculous species. A chest radiograph in patient 3 is normal and sputum acid-fast smears are negative.',
 labs:[['Patient 1: CD4','420/mm³'],['Patient 1: findings','Thrush, dermatomal zoster'],['Patient 2: CD4','140/mm³'],['Patient 2: exertional saturation','85%'],['Patient 2: lactate dehydrogenase','640 U/L'],['Patient 2: beta-D-glucan','Markedly elevated'],['Patient 3: CD4','30/mm³'],['Patient 3: alkaline phosphatase','680 U/L'],['Patient 3: blood cultures','Acid-fast bacilli'],['Prophylaxis in all three','None']],
 ask:'Which organisms best match patients 2 and 3, with their prophylaxis thresholds?',
 c:[
  ['Patient 2: Mycobacterium tuberculosis; patient 3: Toxoplasma', 'Toxoplasma causes brain abscesses.'],
  ['Patient 2: influenza; patient 3: Salmonella', 'Not acid-fast.'],
  ['Patient 2: MAC; patient 3: Pneumocystis', 'Reversed.'],
  ['Patient 2: Pneumocystis jirovecii (prophylaxis with TMP-SMX when CD4 <200); patient 3: Mycobacterium avium complex (CD4 <50)', 'Correct. HIV OIs by CD4: >500 (bacterial, TB reactivation risk always), <500 (thrush, zoster, oral hairy leukoplakia, Kaposi), <200 (Pneumocystis, HIV encephalopathy), <100 (Toxoplasma, Cryptococcus, histoplasma), <50 (MAC, CMV retinitis, PML, primary CNS lymphoma). Starting ART is key; prophylaxis for MAC is no longer routine when ART is started promptly.'],
  ['Patient 2: Histoplasma; patient 3: Candida', 'Candida does not grow acid-fast.'],
  ['Patient 2: Cryptococcus; patient 3: CMV', 'Cryptococcus causes meningitis; CMV causes retinitis, colitis.']
 ], a:3,
 k:'HIV OIs: <500 thrush/zoster/Kaposi; <200 PCP (TMP-SMX); <100 toxo, crypto; <50 MAC, CMV retinitis, PML, CNS lymphoma.'
},
{
 id:'mu87', s:'Multisystem', d:'Immunology',
 q:'A 48-year-old man has had painful, red, hot, swollen external ears for 2 weeks, the second such episode in 8 months; each lasted about 10 days and resolved with residual softening of the pinna. Examination shows erythema and tenderness confined to the cartilaginous portion of both auricles, with complete sparing of the fleshy earlobes, and the right pinna is now floppy and loses its normal contour. Over the past year he has developed a progressive saddle nose deformity with collapse of the nasal bridge, without any history of trauma, cocaine use or sinus surgery. He has intermittent hoarseness and a sense of tracheal tenderness on palpation over the anterior neck, with a dry cough and mild inspiratory stridor on exertion. Both eyes have been painfully red with photophobia, and slit-lamp examination shows nodular scleritis. He has migratory pain and swelling of both knees and wrists without erosions on radiography. Flexible laryngoscopy shows subglottic narrowing with edematous, dusky mucosa, and CT of the chest shows thickening of the anterior and lateral tracheal walls with sparing of the posterior membranous wall. Biopsy of the auricular cartilage shows a perichondrial infiltrate of lymphocytes and neutrophils at the cartilage-perichondrium interface with loss of basophilic staining and focal chondrocyte dropout. Antineutrophil cytoplasmic antibodies are negative and antibodies to type II collagen are detected. Pulmonary function testing shows flattening of both inspiratory and expiratory flow-volume loops.',
 labs:[['Auricular involvement','Cartilage only, lobes spared'],['Nasal bridge','Saddle deformity'],['Eye','Nodular scleritis'],['Laryngoscopy','Subglottic narrowing'],['CT chest','Anterior tracheal wall thickening, posterior spared'],['Flow-volume loop','Flattened inspiratory and expiratory'],['Biopsy','Perichondritis with chondrocyte loss'],['Antineutrophil cytoplasmic antibodies','Negative'],['Anti-type II collagen antibodies','Positive'],['Erythrocyte sedimentation rate','82 mm/h']],
 ask:'What is the most likely diagnosis and its most dangerous complication?',
 c:[
  ['Gout with tophi in the ear', 'Painless tophi.'],
  ['Granulomatosis with polyangiitis with kidney failure', 'GPA causes saddle nose but also sinus, lung and kidney disease; earlobes and cartilage pattern fit polychondritis.'],
  ['Sarcoidosis', 'Granulomas; not cartilage-targeted.'],
  ['Cellulitis of the ear', 'Would involve the earlobe and be infectious.'],
  ['Relapsing polychondritis, an immune-mediated attack on cartilage that can collapse the airway (tracheal or laryngeal cartilage)', 'Correct. Relapsing polychondritis: inflammation of cartilage of the ears (lobes spared, as they lack cartilage), nose (saddle nose), larynx/trachea (stridor, airway collapse), joints, eyes (scleritis), and heart valves (aortic regurgitation). Associated with MDS and other autoimmune diseases. Treat with glucocorticoids and immunosuppressants.'],
  ['Congenital syphilis', 'Saddle nose from childhood.']
 ], a:4,
 k:'Relapsing polychondritis: auricular chondritis sparing lobes, saddle nose, airway collapse, scleritis, aortic regurgitation; steroids.'
},
{
 id:'mu88', s:'Multisystem', d:'Genetics',
 q:'A 22-year-old man of Armenian descent has had attacks since the age of 6 consisting of fever to 39.5°C with severe diffuse abdominal pain, lasting 1 to 3 days and occurring every 3 to 6 weeks; some attacks include sharp left-sided pleuritic chest pain that limits inspiration, and several have included pain and swelling of one knee or ankle at a time. During attacks he also develops a tender, warm, erysipelas-like erythematous plaque on the dorsum of one foot and the anterior lower leg that resolves within days. Between attacks he is entirely well with no symptoms, and he has never had oral or genital ulcers, uveitis or lymphadenopathy. At age 14 he underwent laparotomy for presumed appendicitis; the appendix was normal and the only finding was a small volume of sterile, neutrophil-rich peritoneal fluid with no organisms on culture. Two older cousins have a similar illness and his parents are first cousins. Examination today, between attacks, shows mild bilateral ankle edema and no abdominal tenderness. Urinalysis shows 3+ protein with no red cells or casts, a 24-hour urine protein of 3.2 g, a serum albumin of 2.6 g/dL and a creatinine of 1.5 mg/dL, and ultrasonography shows enlarged echogenic kidneys. Serum amyloid A is markedly elevated and a subcutaneous fat pad aspirate stained with Congo red shows apple-green birefringence under polarized light.',
 labs:[['Attack frequency','Every 3–6 weeks since age 6'],['Attack duration','1–3 days'],['Laparotomy at 14','Sterile neutrophilic peritonitis'],['Consanguinity','Parents first cousins'],['24-hour urine protein','3.2 g'],['Serum albumin','2.6 g/dL'],['Creatinine','1.5 mg/dL'],['Serum amyloid A','Markedly elevated'],['Fat pad aspirate','Apple-green birefringence'],['Symptoms between attacks','None']],
 ask:'What is the mechanism of his disease and his proteinuria?',
 c:[
  ['Complement C1 inhibitor deficiency', 'Angioedema without fever.'],
  ['Gain-of-function mutations in pyrin (MEFV) increase inflammasome activity and IL-1β; chronic inflammation raises serum amyloid A, which deposits in the kidney (AA amyloidosis)', 'Correct. Familial Mediterranean fever: AR (MEFV), Mediterranean populations (Armenian, Turkish, Arab, Sephardic Jewish). Short attacks of fever with serositis (peritonitis, pleuritis), arthritis, erysipelas-like rash. Daily colchicine prevents attacks and AA amyloidosis (nephrotic syndrome). IL-1 blockers for colchicine-resistant disease.'],
  ['Immune complex glomerulonephritis from strep infection', 'Recurrent fevers since childhood fit FMF.'],
  ['Light-chain amyloid from a plasma cell clone', 'Chronic inflammation produces AA amyloid.'],
  ['Recurrent appendicitis', 'Not recurrent.'],
  ['TNF receptor deficiency', 'TRAPS has longer attacks; AD.']
 ], a:1,
 k:'FMF: AR MEFV (pyrin), Mediterranean; brief fever + serositis; AA amyloidosis (nephrotic); colchicine prevents attacks and amyloid.'
},
{
 id:'mu89', s:'Multisystem', d:'Immunology',
 q:'A 31-year-old woman has had fever for 4 weeks, spiking once each evening to between 39.4 and 39.8°C and returning to normal or below normal by morning without antipyretics, a pattern documented on a home temperature chart. With each febrile spike she develops a salmon-pink, non-pruritic macular rash over the trunk, upper arms and thighs that fades completely within a few hours as the temperature falls, and that can be reproduced by rubbing the skin. She has had a persistently sore throat since the illness began, with no exudate and repeatedly negative group A streptococcal testing, and she has pain and swelling of both wrists, both knees and the right ankle with 45 minutes of morning stiffness. Examination shows a temperature of 39.6°C, cervical lymphadenopathy, a spleen palpable 3 cm below the costal margin, and synovitis of both wrists. She has no oral or genital ulcers, no uveitis and no heart murmur. Three sets of blood cultures, serial echocardiography, HIV and hepatitis serologies, antinuclear antibody, rheumatoid factor, antineutrophil cytoplasmic antibodies and a CT of the chest, abdomen and pelvis searching for occult infection or malignancy are all negative or unremarkable, and a peripheral smear shows no blasts. Over the past 4 days her fever has become continuous rather than quotidian, her platelet count has fallen and her transaminases have risen sharply.',
 labs:[['White blood cells','19,400/mm³ (88% neutrophils)'],['Ferritin','14,600 ng/mL'],['Glycosylated ferritin','12%'],['Erythrocyte sedimentation rate','96 mm/h'],['Antinuclear antibody','Negative'],['Rheumatoid factor','Negative'],['Blood cultures ×3','No growth'],['Platelet count','96,000/mm³ (falling)'],['Aspartate aminotransferase','320 U/L'],['Triglycerides','420 mg/dL']],
 ask:'Which statement best fits her condition?',
 c:[
  ['Adult-onset Still disease, an autoinflammatory disorder driven by IL-1 and IL-18 with markedly high ferritin and a risk of macrophage activation syndrome', 'Correct. Adult-onset Still disease: quotidian fever, salmon-colored evanescent rash, arthritis, sore throat, neutrophilic leukocytosis, hepatosplenomegaly, very high ferritin (low glycosylated fraction), negative ANA/RF. A diagnosis of exclusion (infection, malignancy). Complication: macrophage activation syndrome (secondary HLH). Treat with NSAIDs, steroids, IL-1 (anakinra) or IL-6 blockers.'],
  ['Acute rheumatic fever', 'Prior strep, carditis, erythema marginatum.'],
  ['Infective endocarditis', 'Blood cultures negative and rash pattern differs.'],
  ['Rheumatoid arthritis', 'RF/anti-CCP, symmetric small joints, no high fevers.'],
  ['Hemochromatosis', 'High ferritin but no fevers.'],
  ['Systemic lupus erythematosus', 'ANA would be positive.']
 ], a:0,
 k:'Adult-onset Still disease: quotidian fever, salmon rash, arthritis, neutrophilia, ferritin very high; IL-1/IL-18; risk MAS; anakinra.'
},
{
 id:'mu90', s:'Multisystem', d:'Microbiology',
 q:'A 38-year-old man from rural southern Ohio with HIV infection diagnosed 6 years ago, who stopped antiretroviral therapy 3 years ago and has not returned to care, presents with 6 weeks of daily fever to 39.2°C, drenching night sweats, 11 kg of weight loss and watery nonbloody diarrhea five times a day. For the past 2 years he has worked demolishing old barns and chicken coops, generating large amounts of dust, and he cleaned a bat-infested attic 3 months ago. Examination shows temporal wasting, several shallow painful ulcers on the tongue and buccal mucosa with rolled edges, hepatomegaly 5 cm below the costal margin, a spleen palpable 6 cm below the costal margin, and generalized nontender lymphadenopathy in the cervical, axillary and inguinal regions. There is no rash, no meningismus and no focal neurologic deficit. Chest radiography shows diffuse bilateral reticulonodular opacities, and CT of the abdomen shows hepatosplenomegaly with retroperitoneal lymphadenopathy and no abscess. Laboratory studies show pancytopenia, a lactate dehydrogenase of 1,480 U/L, a ferritin of 9,200 ng/mL, transaminases three times the upper limit of normal, an alkaline phosphatase of 410 U/L and a fibrinogen of 140 mg/dL. Bone marrow aspirate shows macrophages packed with numerous small oval yeast forms 2 to 4 µm in diameter with narrow-based budding, highlighted by Grocott methenamine silver, along with hemophagocytosis, and a urine antigen test is strongly positive.',
 labs:[['CD4 count','22/mm³'],['White blood cells','1,900/mm³'],['Hemoglobin','7.4 g/dL'],['Platelet count','48,000/mm³'],['Lactate dehydrogenase','1,480 U/L'],['Ferritin','9,200 ng/mL'],['Alkaline phosphatase','410 U/L'],['Bone marrow','Intracellular 2–4 µm yeasts'],['Urine antigen','Positive'],['Chest radiograph','Diffuse reticulonodular opacities']],
 ask:'Which organism is most likely and what is the initial treatment?',
 c:[
  ['Coccidioides; ceftriaxone', 'Southwest US, spherules.'],
  ['Leishmania donovani; amphotericin B', 'Amastigotes with kinetoplasts; sandfly.'],
  ['Cryptococcus neoformans; fluconazole', 'Large encapsulated yeast; meningitis.'],
  ['Mycobacterium avium complex; isoniazid', 'Acid-fast bacilli, not yeast.'],
  ['Blastomyces; caspofungin', 'Large broad-based budding yeast.'],
  ['Histoplasma capsulatum; liposomal amphotericin B', 'Correct. Disseminated histoplasmosis in advanced AIDS (CD4 <100–150): fever, weight loss, hepatosplenomegaly, pancytopenia, oral ulcers, GI involvement; tiny intracellular yeasts in macrophages. Bird and bat droppings in the Ohio/Mississippi River valleys. Diagnose with urine/serum antigen. Severe disease: liposomal amphotericin B, then itraconazole.']
 ], a:5,
 k:'Disseminated histoplasmosis (AIDS, Ohio/Mississippi): tiny intracellular yeast in macrophages, pancytopenia, HSM; urine antigen; liposomal amphotericin B then itraconazole.'
},
{
 id:'ms104', s:'Musculoskeletal', d:'Biochemistry',
 q:'A 19-year-old man has had painful muscle cramps and fatigue within 2 to 5 minutes of beginning intense exercise since the age of 13. The cramps are electrically silent contractures of the exercising muscle groups, are intensely painful, and force him to stop. He has discovered that if he stops for a few minutes and then resumes at a lower intensity, he can continue for much longer with far less discomfort, a transition he describes as a second wind that occurs about 8 to 10 minutes into exercise. After sprinting for a bus at age 16 he passed dark cola-coloured urine for 2 days and was briefly hospitalized with a creatine kinase of 42,000 U/L and an acute kidney injury that resolved with fluids. He has no weakness between episodes, no muscle wasting, no ptosis, no cardiac symptoms, no hepatomegaly, no fasting intolerance and no hypoglycemia; his resting creatine kinase between episodes is 1,100 U/L and his fasting glucose is normal. Examination between episodes is entirely normal including full strength, normal tone, normal reflexes and no calf hypertrophy. A non-ischemic forearm exercise test is performed: during 1 minute of repetitive handgrip, venous ammonia rises fourfold, confirming that the muscle worked adequately, while venous lactate shows no rise at all from its baseline value at any sampling point. Electromyography between attacks is normal, and muscle biopsy shows subsarcolemmal and intermyofibrillar vacuoles containing periodic acid-Schiff-positive, diastase-sensitive material.',
 labs:[['Age at onset','13 years'],['Time to cramp','2–5 minutes'],['Second wind','At 8–10 minutes'],['Peak creatine kinase after sprint','42,000 U/L'],['Resting creatine kinase','1,100 U/L'],['Forearm test: venous lactate','No rise'],['Forearm test: venous ammonia','4-fold rise'],['Fasting glucose','Normal'],['Biopsy','PAS-positive, diastase-sensitive vacuoles'],['Strength between episodes','Normal']],
 ask:'Which enzyme is deficient?',
 c:[
  ['Acid α-glucosidase', 'Pompe: cardiomegaly, hypotonia.'],
  ['Muscle glycogen phosphorylase (myophosphorylase)', 'Correct. McArdle disease (glycogen storage disease type V, AR, PYGM): muscle cannot break down glycogen, so no lactate is made during ischemic exercise. Early exercise intolerance, cramps, myoglobinuria; "second wind" as blood glucose and fatty acids become available. Glycogen accumulates in muscle; liver and blood glucose are normal. Sucrose before exercise helps.'],
  ['Carnitine palmitoyltransferase II', 'Rhabdomyolysis with prolonged exercise or fasting; lactate rises normally.'],
  ['Myoadenylate deaminase', 'Ammonia would not rise.'],
  ['Debranching enzyme', 'Cori disease: liver and muscle involvement with hypoglycemia.'],
  ['Hepatic glucose-6-phosphatase', 'Von Gierke: fasting hypoglycemia.']
 ], a:1,
 k:'McArdle (GSD V): myophosphorylase deficiency → exercise cramps, myoglobinuria, no lactate rise, second wind; normal glucose.'
},
{
 id:'ms105', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 63-year-old woman has taken methotrexate 20 mg subcutaneously once weekly for seropositive rheumatoid arthritis for 5 years. She stopped her folic acid 4 months ago because she ran out, and she takes naproxen 500 mg twice daily most days for pain. Her chronic kidney disease has progressed over the past year, with an estimated glomerular filtration rate now 32 mL/min/1.73 m², and 3 weeks ago a primary care physician started trimethoprim-sulfamethoxazole twice daily for a urinary tract infection and continued it. Over the past 3 weeks she has developed painful shallow ulcers over the buccal mucosa, the lateral tongue and the soft palate that make eating difficult, and over the past 10 days a dry non-productive cough with progressive dyspnea, now on climbing one flight, with a low-grade fever to 37.9°C. She has no purulent sputum, no pleuritic pain, no leg swelling and no orthopnea. Examination shows oral ulceration, fine bibasilar end-inspiratory crackles, an oxygen saturation of 92% at rest falling to 86% after walking 50 metres, no wheeze, no clubbing and no lymphadenopathy. Chest CT shows diffuse bilateral ground-glass opacities with a mid and upper zone predominance, scattered areas of consolidation, no pleural effusion and no lymphadenopathy. Bronchoalveolar lavage shows a lymphocyte-predominant cellularity with no organisms on Gram, silver, acid-fast or fungal stains, a negative Pneumocystis polymerase chain reaction and negative galactomannan, and no malignant cells. Her alanine aminotransferase is 186 U/L, aspartate aminotransferase 164 U/L and bilirubin normal, with a hemoglobin of 9.2 g/dL, a mean corpuscular volume of 108 fL, a white cell count of 2,100/mm³ and a platelet count of 88,000/mm³.',
 labs:[['Methotrexate dose','20 mg weekly, 5 years'],['Folic acid','Stopped 4 months ago'],['Estimated glomerular filtration rate','32 mL/min/1.73 m²'],['Recent new drug','Trimethoprim-sulfamethoxazole'],['White blood cells','2,100/mm³'],['Platelet count','88,000/mm³'],['Mean corpuscular volume','108 fL'],['Alanine aminotransferase','186 U/L'],['Chest CT','Diffuse ground-glass opacities'],['Bronchoalveolar lavage','Lymphocytic, no organisms']],
 ask:'Which statement best explains her toxicity?',
 c:[
  ['TMP-SMX caused an allergic pneumonitis unrelated to methotrexate', 'The combination raises methotrexate toxicity.'],
  ['Methotrexate is hepatically cleared, so kidney disease does not matter', 'It is renally cleared.'],
  ['Methotrexate inhibits dihydrofolate reductase; reduced renal clearance and an interacting antifolate raised levels, causing myelosuppression, mucositis, hepatotoxicity and pneumonitis', 'Correct. Methotrexate toxicities: myelosuppression, mucositis, macrocytosis, hepatotoxicity (fibrosis), pneumonitis, teratogenicity, nephrotoxicity at high doses. Renal impairment and drugs that reduce clearance or add antifolate effect (TMP-SMX, NSAIDs, PPIs, penicillins) raise toxicity. Folic acid supplementation reduces side effects; leucovorin rescues acute toxicity.'],
  ['Folic acid worsens methotrexate toxicity', 'Folic acid reduces side effects.'],
  ['Methotrexate inhibits thymidylate synthase directly', 'It inhibits DHFR (and indirectly thymidylate synthesis).'],
  ['Her findings reflect rheumatoid lung only', 'Cytopenias and mucositis point to drug toxicity.']
 ], a:2,
 k:'Methotrexate: DHFR inhibitor; myelosuppression, mucositis, hepatotoxicity, pneumonitis; ↑ with CKD, TMP-SMX, NSAIDs; folic acid, leucovorin rescue.'
},
{
 id:'ms106', s:'Musculoskeletal', d:'Anatomy',
 q:'A 52-year-old woman who works on a poultry processing line performing repetitive forceful gripping has had 4 months of numbness and tingling in the right thumb, index and middle fingers and the radial half of the ring finger. The symptoms wake her at 3 am most nights and are relieved within minutes by hanging the hand over the side of the bed and shaking it vigorously; they are also provoked by driving and by holding a telephone. She has hypothyroidism treated with levothyroxine and type 2 diabetes with a hemoglobin A1c of 7.9%, and she is not pregnant. She has no neck pain, no radiation of pain above the elbow, and no symptoms in the little finger or on the ulnar border of the hand. Examination shows visible flattening and atrophy of the thenar eminence with weakness of thumb palmar abduction graded 3/5 and weakness of opposition, while thumb adduction, finger abduction and adduction, and grip strength in the ulnar digits are 5/5. Percussion over the volar wrist crease reproduces tingling radiating into the thumb, index and middle fingers, and holding both wrists in full passive flexion for 60 seconds reproduces the same distribution of paresthesia within 30 seconds. Sensation to light touch and two-point discrimination is reduced over the palmar aspects of the thumb, index, middle and radial half of the ring fingers and over their dorsal distal phalanges, while sensation over the skin of the thenar eminence and the central palm proximal to the digits is entirely normal and symmetric with the other hand. Nerve conduction studies show prolonged distal median sensory and motor latencies with normal forearm conduction velocity and normal ulnar studies.',
 labs:[['Duration','4 months'],['Night symptoms','Relieved by shaking the hand'],['Thumb palmar abduction','3/5'],['Finger abduction and adduction','5/5'],['Percussion at volar wrist','Reproduces paresthesia'],['Wrist flexion for 60 seconds','Reproduces paresthesia'],['Sensation, radial 3½ digits','Reduced'],['Sensation over thenar eminence','Normal'],['Nerve conduction','Prolonged distal median latencies'],['Ulnar studies','Normal']],
 ask:'Why is sensation over the thenar eminence spared?',
 c:[
  ['The ulnar nerve supplies the thenar eminence', 'The ulnar nerve supplies the hypothenar region.'],
  ['The recurrent branch carries thenar skin sensation', 'The recurrent branch is motor.'],
  ['The anterior interosseous nerve supplies thenar skin', 'It is purely motor.'],
  ['The median nerve is compressed at the elbow', 'Pronator syndrome would affect the palmar branch.'],
  ['The radial nerve supplies the whole palm', 'Radial supplies the dorsal hand.'],
  ['The palmar cutaneous branch of the median nerve arises proximal to the wrist and passes superficial to the flexor retinaculum, outside the carpal tunnel', 'Correct. Carpal tunnel syndrome: compression of the median nerve under the flexor retinaculum (transverse carpal ligament). Symptoms in the lateral 3½ digits, nocturnal paresthesias, Tinel and Phalen signs, thenar weakness (recurrent branch: abductor pollicis brevis, opponens, flexor pollicis brevis). Risk factors: repetitive wrist use, pregnancy, hypothyroidism, diabetes, RA, acromegaly, ATTR amyloid, dialysis. Treat with splints, steroid injection, or release.']
 ], a:5,
 k:'Carpal tunnel: median nerve under flexor retinaculum; lateral 3½ digits, Tinel/Phalen, thenar weakness; palmar cutaneous branch spared (superficial).'
},
{
 id:'ms107', s:'Musculoskeletal', d:'Pathology',
 q:'A 28-year-old woman presents with 1 week of sharp left anterior chest pain. It began the day after a severe coughing illness with coryza and sore throat from which she is now recovering. The pain is sharp and well localized to a point she can cover with one fingertip over the left upper parasternal area, is markedly worse on deep inspiration, on coughing, on twisting the trunk and on reaching across her body, and is eased by sitting still and shallow breathing; it does not radiate to the arm or jaw, is not exertional, is unchanged by eating or by position in bed, and has no relationship to effort. She has no dyspnea at rest or on exertion, no cough now, no fever, no leg swelling or calf pain, no recent surgery, immobilization or long travel, no hormonal contraception and no personal or family history of thrombosis or premature coronary disease; she does not smoke. Vital signs are a temperature of 36.8°C, pulse 76/min, blood pressure 112/70 mm Hg, respirations 14/min and oxygen saturation 99% on room air. Firm palpation of the left third and fourth costosternal junctions reproduces her presenting pain exactly and she acknowledges it as the same pain, while palpation of the adjacent ribs, the sternum and the right-sided junctions is non-tender; there is no visible or palpable swelling, warmth or erythema at the tender points, no rash, no breast mass and no axillary lymphadenopathy. The lungs are clear with no rub, heart sounds are normal with no rub, murmur or gallop, and the legs are normal. A 12-lead electrocardiogram shows normal sinus rhythm with no ST-segment or T-wave abnormality, high-sensitivity troponin is undetectable on two samples 3 hours apart, and D-dimer is normal.',
 labs:[['Temperature','36.8°C'],['Oxygen saturation','99% on room air'],['Palpation of 3rd and 4th costosternal junctions','Reproduces pain exactly'],['Local swelling or warmth','Absent'],['Electrocardiogram','Normal'],['High-sensitivity troponin ×2','Undetectable'],['D-dimer','Normal'],['Venous thromboembolism risk factors','None'],['Pericardial or pleural rub','Absent'],['Relationship to exertion','None']],
 ask:'Which diagnosis and management are most appropriate?',
 c:[
  ['Acute coronary syndrome; cardiac catheterization', 'ECG and troponin normal, low risk.'],
  ['Herpes zoster; acyclovir', 'No dermatomal rash.'],
  ['Tietze syndrome with swelling; steroids', 'No swelling.'],
  ['Costochondritis; reassurance, NSAIDs and activity modification', 'Correct. Costochondritis: inflammation of costochondral/costosternal junctions (usually 2nd–5th), reproducible point tenderness, no swelling (Tietze syndrome has swelling). Common after coughing or strain. A diagnosis of exclusion when cardiac or pulmonary causes are possible; reproducible pain lowers but does not exclude MI risk in older patients. Benign and self-limited.'],
  ['Pulmonary embolism; anticoagulation', 'No risk factors or hypoxemia.'],
  ['Pericarditis; colchicine', 'No diffuse ST elevations or positional relief.']
 ], a:3,
 k:'Costochondritis: reproducible costosternal tenderness without swelling (Tietze has swelling); exclude cardiac causes; NSAIDs.'
},
{
 id:'ms108', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 55-year-old woman weighing 62 kg has taken hydroxychloroquine 400 mg daily for systemic lupus erythematosus for 9 years, a dose of 6.5 mg/kg of actual body weight, above the currently recommended ceiling of 5 mg/kg. She also has stage 3b chronic kidney disease from prior lupus nephritis with an estimated glomerular filtration rate of 34 mL/min/1.73 m², which reduces clearance of the drug, and she has taken tamoxifen for 3 years following treatment of an estrogen receptor-positive breast cancer, a combination known to multiply the risk further. She has had no ophthalmologic screening at any point. Over the past 6 months she has noticed difficulty reading: she reports that letters in the middle of words appear to be missing or faded while she can still see the beginning and end of a line, that she has trouble with low-contrast print, and that colours appear washed out; her distance visual acuity remains 20/25 in each eye. Dilated funduscopy shows a ring of parafoveal retinal pigment epithelial mottling and depigmentation surrounding an area of preserved central pigment in both maculae, producing a concentric target appearance. Spectral-domain optical coherence tomography shows parafoveal thinning and loss of the outer nuclear layer and disruption of the ellipsoid zone in a perifoveal ring with preservation of the foveal centre, and automated 10-2 visual field testing shows a partial paracentral ring scotoma in each eye. Multifocal electroretinography shows reduced paracentral responses.',
 labs:[['Daily dose','400 mg (6.5 mg/kg)'],['Duration of therapy','9 years'],['Estimated glomerular filtration rate','34 mL/min/1.73 m²'],['Concomitant tamoxifen','3 years'],['Prior screening','None'],['Visual acuity','20/25 each eye'],['Funduscopy','Parafoveal ring of depigmentation'],['Optical coherence tomography','Parafoveal outer retinal thinning'],['10-2 visual fields','Paracentral ring scotoma'],['Multifocal electroretinography','Reduced paracentral responses']],
 ask:'Which statement about this toxicity is correct?',
 c:[
  ['Kidney disease lowers the risk', 'Kidney disease raises risk.'],
  ['The toxicity is caused by optic neuritis', 'It is a maculopathy.'],
  ['The retinal damage reverses fully when the drug is stopped', 'It is often irreversible and may progress.'],
  ['Screening is unnecessary because retinopathy is rare at any dose', 'Screening is needed.'],
  ['Hydroxychloroquine retinopathy is dose- and duration-dependent, can progress even after stopping, and needs annual screening after 5 years (earlier with risk factors)', 'Correct. Hydroxychloroquine accumulates in retinal pigment epithelium. Risk factors: dose >5 mg/kg/day actual body weight, duration >5 years, kidney disease, tamoxifen, existing retinal disease. Early detection with OCT and visual fields prevents severe vision loss. Other effects: GI upset, rare cardiomyopathy, QT prolongation, hypoglycemia, skin hyperpigmentation. It reduces lupus flares and mortality.'],
  ['Hydroxychloroquine causes cataracts mainly', 'Steroids do.']
 ], a:4,
 k:'Hydroxychloroquine retinopathy: bull\'s-eye maculopathy; risk dose >5 mg/kg/day, >5 years, CKD, tamoxifen; OCT screening; often irreversible.'
},
{
 id:'ms109', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 49-year-old woman with seropositive, erosive rheumatoid arthritis diagnosed 7 years ago has persistently active disease, with six tender and five swollen joints, 90 minutes of morning stiffness, a Disease Activity Score in 28 joints of 5.4 and progression of erosions on serial hand radiographs. She has taken methotrexate 25 mg weekly subcutaneously with folic acid for 4 years and has completed an adequate 6-month trial of a tumor necrosis factor inhibitor without meaningful response. Over the same period she has had four episodes of lower limb cellulitis requiring intravenous antibiotics, two of them during the tumor necrosis factor inhibitor, and she has chronic lymphedema of the right leg after a saphenous vein harvest; latent tuberculosis screening is negative, hepatitis B and C serologies are negative, and she is up to date with pneumococcal and influenza vaccination. Her rheumatologist, wishing to avoid further cytokine blockade, selects instead a soluble recombinant fusion protein comprising the extracellular ligand-binding domain of a T-cell surface inhibitory receptor linked to a modified immunoglobulin G1 Fc fragment, which acts upstream of cytokine release at the level of T-cell priming. After 6 months of monthly intravenous infusions her joint counts fall to one tender and one swollen joint, her C-reactive protein normalizes, and she has had no further episode of cellulitis. She asks how a drug built from a receptor fragment can reduce joint inflammation when it blocks no cytokine.',
 labs:[['Disease activity score (DAS28)','5.4'],['Rheumatoid factor','Positive'],['Anti-cyclic citrullinated peptide','Positive'],['Radiographic erosions','Progressive'],['Methotrexate','25 mg weekly, 4 years'],['TNF inhibitor trial','6 months, no response'],['Episodes of cellulitis','Four'],['Latent tuberculosis screen','Negative'],['Hepatitis serologies','Negative'],['Drug structure','Receptor ectodomain fused to IgG1 Fc']],
 ask:'How does this drug reduce inflammation?',
 c:[
  ['It binds CD80 and CD86 on antigen-presenting cells, blocking CD28 costimulation needed to fully activate naive T cells', 'Correct. Abatacept (CTLA-4-Ig) prevents the second signal (B7–CD28), causing T-cell anergy. Used in RA and juvenile idiopathic arthritis. Risks: infections; screen for TB and hepatitis B; avoid combining with TNF inhibitors (more infections). Belatacept is a related drug for transplant rejection.'],
  ['It blocks the IL-6 receptor', 'Tocilizumab.'],
  ['It blocks IL-1 receptors', 'Anakinra.'],
  ['It binds TNF-α', 'TNF inhibitors.'],
  ['It inhibits JAK kinases', 'Tofacitinib.'],
  ['It depletes CD20+ B cells', 'Rituximab.']
 ], a:0,
 k:'Abatacept: CTLA-4-Ig binds CD80/86 → blocks CD28 costimulation → T-cell anergy; RA, JIA; infection risk.'
},
{
 id:'ms110', s:'Musculoskeletal', d:'Anatomy',
 q:'A 27-year-old man falls forward onto an outstretched, hyperextended right hand at high speed while snowboarding, landing with the wrist forced into maximal dorsiflexion and ulnar deviation. He presents 2 hours later with a diffusely swollen, tender wrist held in slight flexion, with marked pain on any attempted wrist movement and fullness over the volar aspect of the wrist. He reports progressive numbness and tingling over the palmar surface of the thumb, index and middle fingers and the radial half of the ring finger, which has worsened in the past hour, and he cannot oppose the thumb to the little finger without discomfort; two-point discrimination is 11 mm at the index pulp compared with 4 mm on the uninjured side, and sensation over the thenar eminence itself is preserved. There is no sensory loss in the little finger, the ulnar pulse is strong, capillary refill is 2 seconds and the hand is warm. There is no anatomical snuffbox tenderness and no tenderness over the distal radius, the scaphoid tubercle or the ulnar styloid, and the elbow and forearm are uninjured. The posteroanterior radiograph shows a triangular rather than quadrilateral appearance of one carpal bone with crowding of the proximal row and disruption of the normal carpal arcs. The lateral radiograph shows that one proximal row carpal bone is displaced volarly and tilted out of its articulation, while the capitate remains colinear with the radius rather than being displaced dorsally with it.',
 labs:[['Mechanism','Fall onto hyperextended wrist'],['Sensory deficit','Thumb, index, middle, radial ring finger'],['Thenar eminence sensation','Preserved'],['Two-point discrimination, index','11 mm (4 mm contralateral)'],['Little finger sensation','Normal'],['Snuffbox tenderness','Absent'],['Lateral radiograph','One carpal bone displaced volarly'],['Capitate alignment','Colinear with radius'],['Posteroanterior radiograph','Triangular carpal bone, disrupted arcs'],['Perfusion','Intact']],
 ask:'Which bone is dislocated and why does it cause numbness?',
 c:[
  ['The lunate dislocates volarly into the carpal tunnel and compresses the median nerve', 'Correct. Lunate dislocation is the most commonly dislocated carpal bone; on the lateral view it tilts volarly like a spilled teacup. It can cause acute carpal tunnel syndrome and lunate avascular necrosis (Kienböck disease). Needs urgent reduction. The scaphoid is the most commonly fractured carpal bone (anatomic snuffbox tenderness; AVN of proximal pole).'],
  ['The hamate hook fractures and compresses the median nerve', 'Hook of hamate injuries affect the ulnar nerve.'],
  ['The scaphoid fractures and compresses the ulnar nerve', 'Scaphoid fracture affects snuffbox; ulnar nerve is in Guyon canal.'],
  ['The pisiform dislocates into the carpal tunnel', 'Pisiform is in the flexor carpi ulnaris tendon.'],
  ['The trapezium dislocates and compresses the radial nerve', 'Radial nerve is dorsal.'],
  ['The radial head dislocates', 'At the elbow.']
 ], a:0,
 k:'Lunate dislocation: FOOSH, spilled teacup on lateral x-ray, acute median nerve compression (carpal tunnel), Kienböck AVN; scaphoid = most fractured.'
},
{
 id:'ms111', s:'Musculoskeletal', d:'Pathology',
 q:'A 34-year-old woman with class IV lupus nephritis diagnosed 14 months ago received intravenous methylprednisolone pulses followed by prednisone 60 mg daily tapered over 8 months, with a cumulative prednisone-equivalent exposure of approximately 9 g, together with mycophenolate mofetil; her nephritis is now in remission with a normal creatinine and a protein-to-creatinine ratio of 0.3 g/g. For the past 2 months she has had deep, aching right groin pain that radiates to the anterior thigh and buttock, is provoked by weight bearing and by rising from a chair, is present at rest at night, and has caused her to limp. Examination shows pain at the extremes of internal rotation and abduction of the right hip with internal rotation limited to 10 degrees compared with 35 degrees on the left, a positive log-roll test, no groin tenderness, no fever, no rash, no synovitis elsewhere and a normal neurologic and vascular examination of the limb. Her disease activity indices are quiescent, complement levels are normal, anti-double-stranded DNA is low, antiphospholipid antibodies are negative on two occasions and the erythrocyte sedimentation rate is 14 mm/h. She does not drink alcohol, has no history of sickle cell disease, trauma, dysbarism or pancreatitis, and takes no bisphosphonate. Plain anteroposterior and frog-leg lateral radiographs of both hips are entirely normal with preserved joint space, no sclerosis and no subchondral lucency. MRI shows a serpiginous band of low signal on T1 demarcating a wedge-shaped subchondral segment of the anterosuperior right femoral head, which on T2 shows an inner bright line adjacent to an outer dark line, with a small effusion and no femoral head collapse.',
 labs:[['Cumulative prednisone equivalent','About 9 g'],['Lupus activity','Quiescent'],['Antiphospholipid antibodies','Negative ×2'],['Erythrocyte sedimentation rate','14 mm/h'],['Alcohol use','None'],['Plain radiographs','Normal'],['MRI T1','Serpiginous low-signal band'],['MRI T2','Inner bright, outer dark line'],['Femoral head contour','Preserved'],['Internal rotation','10° right, 35° left']],
 ask:'What is the mechanism of her hip condition?',
 c:[
  ['Stress fracture from osteoporosis', 'MRI pattern fits AVN.'],
  ['Inflammatory synovitis from lupus', 'Lupus arthritis is nonerosive and in small joints.'],
  ['Infection of the joint by Staphylococcus aureus', 'Not suggested.'],
  ['Slipped capital femoral epiphysis', 'Adolescents.'],
  ['Osteoarthritis from cartilage loss', 'Radiographs show joint space narrowing.'],
  ['Glucocorticoids cause fat cell enlargement in the marrow, raised intraosseous pressure and microvascular compromise, leading to osteonecrosis of the femoral head', 'Correct. Avascular necrosis of the femoral head: risk factors include glucocorticoids (most common nontraumatic cause), alcohol, sickle cell disease, SLE/antiphospholipid, trauma (femoral neck fracture; medial circumflex femoral artery), Caisson disease, Gaucher. MRI is most sensitive early. Treat with core decompression early or arthroplasty late.']
 ], a:5,
 k:'Femoral head AVN: steroids, alcohol, sickle cell, SLE, trauma; MRI double-line sign; groin pain; core decompression or arthroplasty.'
},
{
 id:'ne131', s:'Neurology', d:'Biochemistry',
 q:'A neuroscience laboratory studies monoamine synthesis in acute rodent brain slices by incubating them with isotopically labeled precursors and measuring products by mass spectrometry. In striatal slices, labeled tyrosine is hydroxylated and then decarboxylated to yield a labeled catecholamine, and in raphe slices labeled tryptophan is hydroxylated and decarboxylated to yield a labeled indolamine. Adding an inhibitor of the first, rate-limiting hydroxylation step in each pathway abolishes labeling of the respective product, whereas adding an inhibitor of the shared decarboxylase reduces both. Both rate-limiting hydroxylases require the same reduced pterin cofactor, which is regenerated from its quinonoid dihydro form by a reductase; depleting the cofactor from the incubation medium abolishes synthesis of both products even though the apoenzymes are present at normal concentration. The laboratory is then consulted about a 7-month-old infant who was identified on newborn screening as having a phenylalanine of 14 mg/dL, who was placed on a phenylalanine-restricted diet with normalization of plasma phenylalanine, but who has nonetheless developed truncal hypotonia with limb rigidity, oculogyric crises, drooling, a coarse tremor, marked diurnal fluctuation of symptoms and two generalized seizures. Assays in fibroblasts show normal phenylalanine hydroxylase apoenzyme activity when saturating synthetic cofactor is supplied, but urinary pterin analysis shows an abnormal profile and dihydropteridine reductase activity is normal, localizing the defect to de novo cofactor synthesis. Cerebrospinal fluid analysis shows markedly reduced homovanillic acid and 5-hydroxyindoleacetic acid with normal 5-methyltetrahydrofolate. The laboratory is asked to explain why a defect in cofactor synthesis lowers both monoamines.',
 labs:[['Plasma phenylalanine at screening','14 mg/dL'],['Phenylalanine on diet','normalized'],['PAH apoenzyme activity (with cofactor)','normal'],['Dihydropteridine reductase','normal'],['Urinary pterin profile','abnormal (synthesis defect)'],['CSF homovanillic acid','markedly reduced'],['CSF 5-HIAA','markedly reduced'],['CSF 5-methyltetrahydrofolate','normal'],['Clinical course on diet alone','progressive'],['Diurnal variation','marked']],
 ask:'Why does BH4 deficiency lower both neurotransmitters?',
 c:[
  ['BH4 is needed for dopamine β-hydroxylase only', 'That needs vitamin C and copper.'],
  ['BH4 is a cofactor for tyrosine hydroxylase (dopamine synthesis) and tryptophan hydroxylase (serotonin synthesis), as well as phenylalanine hydroxylase', 'Correct. Pathways: phenylalanine → tyrosine (PAH, BH4) → L-DOPA (tyrosine hydroxylase, BH4, rate limiting) → dopamine (aromatic L-amino acid decarboxylase, B6) → norepinephrine (dopamine β-hydroxylase, vitamin C, copper) → epinephrine (PNMT, SAM, cortisol-induced). Tryptophan → 5-HTP (tryptophan hydroxylase, BH4) → serotonin (decarboxylase, B6) → melatonin. BH4 deficiency ("malignant PKU") needs BH4 plus L-DOPA and 5-HTP.'],
  ['BH4 is a cofactor for PNMT', 'PNMT uses SAM.'],
  ['BH4 is required for vesicular storage', 'VMAT does not need BH4.'],
  ['BH4 is needed for the decarboxylase step', 'That needs vitamin B6.'],
  ['BH4 is required for monoamine oxidase', 'MAO degrades monoamines.']
 ], a:1,
 k:'Catecholamines/serotonin: BH4 for PAH, tyrosine hydroxylase, tryptophan hydroxylase; B6 decarboxylase; vitamin C/Cu DBH; SAM PNMT; BH4 deficiency = malignant PKU.'
},
{
 id:'ne132', s:'Neurology', d:'Anatomy',
 q:'A 69-year-old man with a 25-year history of hypertension that he has treated erratically, taking his amlodipine perhaps half the time and never filling his second agent, wakes at 6 AM and finds that he cannot grip the bedrail with his right hand; when he tries to stand he drags his right leg and his wife notices that the right side of his mouth droops. He was last seen well at 11 PM the night before. He also has type 2 diabetes with a hemoglobin A1c of 8.1%, smokes a pack a day and has a total cholesterol of 236 mg/dL. On examination 3 hours after waking, his blood pressure is 192/104 mm Hg and he is alert and fully attentive. There is a right central facial weakness sparing the forehead, and strength is 2 out of 5 in the right deltoid, biceps, wrist extensors and hand intrinsics and 2 out of 5 in the right iliopsoas, quadriceps and ankle dorsiflexors, affecting face, arm and leg to a nearly identical degree; the right plantar response is extensor. Sensation to light touch, pinprick, vibration and proprioception is entirely normal on both sides, and he correctly identifies double simultaneous stimulation. His speech is mildly dysarthric but language is wholly intact, with normal naming, repetition, comprehension, reading and writing; there is no visual field deficit, no gaze preference, no neglect, no apraxia and no agnosia. MRI shows a 1 cm area of restricted diffusion with no cortical involvement, and CT angiography shows patent large vessels with no significant stenosis or occlusion; echocardiography and 30-day cardiac monitoring show no cardiac source of embolism.',
 labs:[['Blood pressure','192/104 mm Hg'],['Hemoglobin A1c','8.1%'],['Total cholesterol','236 mg/dL'],['Motor deficit','face, arm, leg equally, 2/5 right'],['Sensory examination','entirely normal'],['Language','fully intact'],['Visual fields / neglect','normal / absent'],['MRI','1 cm infarct, no cortical involvement'],['CT angiography','patent large vessels'],['Cardiac monitoring','no embolic source']],
 ask:'Where is the infarct, and what vascular change caused it?',
 c:[
  ['The right pons from basilar occlusion', 'Would cause left-sided weakness.'],
  ['The left anterior cerebral artery territory', 'Leg more than arm.'],
  ['The left thalamus from a hemorrhage', 'Pure sensory syndrome.'],
  ['The posterior limb of the left internal capsule, from lipohyalinosis of a lenticulostriate branch of the middle cerebral artery', 'Correct. Lacunar infarcts (<15 mm) result from small-vessel disease (lipohyalinosis, microatheroma) of penetrating arteries in hypertension and diabetes. Classic syndromes: pure motor (posterior limb of internal capsule), pure sensory (VPL/VPM thalamus), ataxic hemiparesis, dysarthria-clumsy hand, sensorimotor. No cortical signs (aphasia, neglect, field cuts).'],
  ['The spinal cord from anterior spinal artery occlusion', 'Face would be spared.'],
  ['The left motor cortex from an embolus', 'Cortical lesion would affect face and arm more than leg, with aphasia.']
 ], a:3,
 k:'Lacunar stroke: lipohyalinosis of penetrating arteries (HTN, DM); pure motor (posterior limb internal capsule), pure sensory (thalamus); no cortical signs.'
},
{
 id:'ne133', s:'Neurology', d:'Pharmacology',
 q:'An anesthesiology resident is asked to compare the pharmacokinetic and pharmacodynamic properties of two volatile anesthetic agents stocked in the operating suite, using data from the department\'s reference table and from a series of controlled uptake studies performed in healthy adult volunteers ventilated at a fixed minute ventilation with a constant inspired concentration. Agent 1 has a blood/gas partition coefficient of 0.45 and a minimum alveolar concentration of 6% in 100% oxygen at age 40; agent 2 has a blood/gas partition coefficient of 2.4 and a minimum alveolar concentration of 0.75% under the same conditions. In the uptake studies, the ratio of end-tidal to inspired anesthetic concentration rose to 0.7 within 6 minutes with agent 1 but required 24 minutes with agent 2, and on discontinuation after a 2-hour administration the end-tidal concentration fell to 20% of its plateau value in 7 minutes with agent 1 and in 31 minutes with agent 2. Volunteers given agent 1 opened their eyes on command a median of 9 minutes after discontinuation compared with 26 minutes for agent 2. The oil/gas partition coefficients, which correlate with potency, are 47 for agent 1 and 224 for agent 2. The resident is also reminded that in patients with a high cardiac output the rise in alveolar concentration is slowed, that minimum alveolar concentration falls with advancing age and with concurrent opioids or nitrous oxide, and that both agents can trigger malignant hyperthermia in susceptible patients.',
 labs:[['Agent 1 blood/gas coefficient','0.45'],['Agent 2 blood/gas coefficient','2.4'],['Agent 1 MAC','6%'],['Agent 2 MAC','0.75%'],['Agent 1 oil/gas coefficient','47'],['Agent 2 oil/gas coefficient','224'],['Time to FA/FI 0.7 (agent 1)','6 minutes'],['Time to FA/FI 0.7 (agent 2)','24 minutes'],['Median emergence (agent 1)','9 minutes'],['Median emergence (agent 2)','26 minutes']],
 ask:'Which statement about these agents is correct?',
 c:[
  ['Both have equal potency', 'MACs differ.'],
  ['Agent 2 has faster induction because it is more soluble in blood', 'Higher blood solubility slows induction.'],
  ['Agent 1 has faster induction and recovery (low blood solubility), while agent 2 is more potent (lower MAC)', 'Correct. Low blood/gas solubility means arterial partial pressure rises quickly, so induction and recovery are rapid (desflurane, nitrous oxide). Potency is inversely related to MAC (and related to lipid solubility, oil/gas coefficient). High cardiac output slows induction (more uptake into blood). Toxicities: malignant hyperthermia (volatiles), hepatotoxicity (halothane), nephrotoxicity (methoxyflurane), diffusion hypoxia (N₂O).'],
  ['High cardiac output speeds induction', 'It slows induction.'],
  ['Blood solubility determines potency', 'Lipid solubility relates to potency.'],
  ['Agent 1 is more potent because it has a higher MAC', 'Higher MAC = less potent.']
 ], a:2,
 k:'Inhaled anesthetics: low blood/gas → fast on/off; potency = 1/MAC (lipid solubility); ↑CO slows induction; MH, halothane hepatitis, N₂O diffusion hypoxia.'
},
{
 id:'ne134', s:'Neurology', d:'Pathology',
 q:'A 2-year-old boy with intractable epilepsy and global developmental delay has had multiple daily focal seizures with impaired awareness since the age of 9 months, refractory to levetiracetam and topiramate, which he continues to take. He also has intermittent ptosis, hypotonia, failure to thrive and a prior episode of lactic acidosis during a febrile illness; genetic testing performed 4 months ago identified compound heterozygous pathogenic variants in POLG, which encodes the catalytic subunit of mitochondrial DNA polymerase gamma, and muscle biopsy showed mitochondrial DNA depletion. Because of ongoing seizures, valproate was added 6 weeks ago as a third agent and titrated to 30 mg/kg/day. Over the past 5 days he has become progressively lethargic and has vomited repeatedly, refusing all feeds for 2 days, and his mother noticed yesterday that the whites of his eyes and then his skin had turned yellow. He has had no fever, diarrhea, rash or known ingestion, and no new medication other than valproate. On examination he is deeply lethargic but rousable to voice, jaundiced with scleral icterus, with a liver edge palpable 4 cm below the right costal margin, no splenomegaly, no ascites, mild asterixis and diffuse hypotonia; there is no rash, lymphadenopathy or Kayser-Fleischer ring. Viral hepatitis serologies, Epstein-Barr and cytomegalovirus studies, autoimmune hepatitis markers, ceruloplasmin and acetaminophen level are all unremarkable. Percutaneous liver biopsy shows diffuse microvesicular steatosis with centrilobular hepatocyte necrosis, bile ductular reaction and collapse of the reticulin framework, with Oil Red O staining confirming abundant small intracytoplasmic lipid droplets that do not displace the nucleus.',
 labs:[['AST / ALT','1,840 / 1,220 U/L'],['Total bilirubin','9.4 mg/dL'],['INR','3.2'],['Ammonia','186 µmol/L'],['Lactate','5.8 mmol/L'],['Free carnitine','low'],['Valproate level','92 µg/mL'],['Acetaminophen level','undetectable'],['Viral and autoimmune workup','negative'],['Liver biopsy','microvesicular steatosis, necrosis']],
 ask:'Which mechanism best explains the liver injury?',
 c:[
  ['Hemochromatosis', 'Iron overload, not acute.'],
  ['Acetaminophen overdose', 'Centrilobular necrosis, not microvesicular steatosis.'],
  ['An immune-mediated hypersensitivity hepatitis with eosinophilia', 'Pattern fits mitochondrial toxicity.'],
  ['Viral hepatitis', 'Not suggested.'],
  ['Valproate impairs mitochondrial β-oxidation (in part by depleting carnitine and forming toxic metabolites), which is especially harmful in children with mitochondrial disease', 'Correct. Valproate hepatotoxicity: highest risk in children <2 years, on multiple anticonvulsants, with mitochondrial disorders (POLG mutations; contraindicated). Microvesicular steatosis, liver failure. Hyperammonemia occurs even without liver failure (carnitine depletion, urea cycle inhibition). Other effects: pancreatitis, neural tube defects, tremor, weight gain, thrombocytopenia. L-carnitine may help.'],
  ['Biliary obstruction from gallstones', 'No obstruction.']
 ], a:4,
 k:'Valproate hepatotoxicity: <2 y, polytherapy, POLG mitochondrial disease; microvesicular steatosis, hyperammonemia (carnitine); also NTDs, pancreatitis.'
},
{
 id:'ne135', s:'Neurology', d:'Physiology',
 q:'A 52-year-old woman comes to the clinic because of 2 years of an uncomfortable urge to move her legs in the evenings. She describes a "creepy-crawly" feeling deep in both calves that starts when she sits to watch television or lies down in bed, is relieved by walking or stretching and returns as soon as she stops. It is keeping her awake, and her husband says her legs jerk during sleep. Symptoms are worse since she began taking diphenhydramine to help her sleep. She has heavy menstrual periods. Neurologic examination is normal, including strength, reflexes, sensation and pulses.',
 labs:[['Hemoglobin','11.4 g/dL'],['Mean corpuscular volume','78 fL'],['Ferritin','14 ng/mL'],['Transferrin saturation','12%'],['Creatinine','0.8 mg/dL'],['TSH','Normal'],['Glucose','Normal']],
 ask:'Which mechanism is most closely linked to her condition, and which first step in management is most appropriate?',
 c:[
  ['Excess thyroid hormone causing muscle hyperexcitability; start methimazole', 'TSH is normal.'],
  ['Reduced blood flow to calf muscles; start cilostazol', 'Claudication occurs with walking and is relieved by rest, the opposite pattern; pulses are normal.'],
  ['Hypocalcemia causing nerve hyperexcitability; give calcium', 'Hypocalcemia causes tingling and tetany with Chvostek and Trousseau signs, not this pattern.'],
  ['Loss of orexin neurons in the hypothalamus; start modafinil', 'Orexin loss causes narcolepsy.'],
  ['Low brain iron impairing dopamine synthesis (iron is a cofactor for tyrosine hydroxylase) in the circadian dopaminergic system; replace iron, stop the antihistamine, and consider gabapentinoids', 'Correct. Restless legs syndrome is an urge to move the legs with unpleasant sensations, worse at rest and in the evening, relieved by movement, often with periodic limb movements of sleep. Brain iron deficiency and dopaminergic dysfunction are central; secondary causes include iron deficiency, pregnancy, kidney failure and neuropathy. Antihistamines, dopamine antagonists and some antidepressants worsen it. Iron is replaced when ferritin is under 75 ng/mL. α2δ ligands (gabapentin, pregabalin) are preferred drugs; dopamine agonists work but can cause augmentation.'],
  ['Akathisia from dopamine blockade; start propranolol', 'Akathisia follows dopamine antagonists and is a whole-body inner restlessness, not limited to evening leg discomfort.'],
  ['Demyelination of large sensory fibers; give vitamin B12', 'Neuropathy causes constant sensory loss, not an urge to move relieved by walking.']
 ], a:4,
 k:'Restless legs: evening urge to move legs, relieved by movement; brain iron deficiency → ↓dopamine; replace iron if ferritin <75, stop antihistamines; gabapentinoids, dopamine agonists (augmentation).'
},
{
 id:'ne136', s:'Neurology', d:'Pharmacology',
 q:'A 27-year-old woman with bipolar II disorder in a depressive episode is started on an anticonvulsant mood stabilizer by her psychiatrist. She has been taking divalproex sodium 1,000 mg daily for the past 2 years for mood stabilization, with a therapeutic level, and this is continued. The new agent is begun at 50 mg daily rather than the 25 mg every other day recommended when it is combined with valproate, and the dose is doubled at the end of each week, reaching 200 mg daily by day 15; the prescribing information\'s slower titration schedule and the specific dose reduction required in the presence of valproate were not applied, and she was not counseled about rash. On day 18 she develops fever to 38.9°C, sore throat and malaise, and over the next 48 hours she notices painful erosions of the lips and buccal mucosa that prevent her from eating, burning red eyes with a gritty sensation and crusting of the lids, and painful urination with vulvar erosions. A rash begins on her face and upper trunk as dusky red macules with darker centers, some becoming targetoid, which coalesce into sheets and develop flaccid blisters; by the time she reaches the emergency department the eruption involves approximately 12% of her body surface area with detachment. Lateral pressure on normal-appearing perilesional skin causes the epidermis to shear away. She takes no other new medications, has had no recent infection other than this prodrome, and has no history of drug allergy. A skin biopsy shows full-thickness epidermal necrosis with a sparse dermal infiltrate and subepidermal separation.',
 labs:[['Day of onset after starting drug','18'],['Body surface area involved','~12% with detachment'],['Nikolsky sign','positive'],['Mucosal involvement','oral, ocular, genital'],['Temperature','38.9°C'],['Concurrent medication','divalproex 1,000 mg daily'],['Titration','50 mg start, doubled weekly'],['Skin biopsy','full-thickness epidermal necrosis'],['Other new drugs','none'],['Prior drug allergy','none']],
 ask:'Which factor most increased her risk of this reaction?',
 c:[
  ['Low starting dose', 'Low doses reduce risk.'],
  ['HLA-B*57:01', 'Abacavir hypersensitivity.'],
  ['Rapid dose escalation of lamotrigine together with valproate, which inhibits lamotrigine glucuronidation and raises its levels', 'Correct. Lamotrigine (Na⁺ channel blocker, also reduces glutamate release) is used for focal and generalized seizures and bipolar depression. Its main risk is SJS/TEN, increased by rapid titration, high starting doses and valproate (doubles lamotrigine levels). Slow titration lowers risk. Stop the drug at the first sign of a rash.'],
  ['Taking lamotrigine with food', 'Food does not matter.'],
  ['Female sex is the main cause', 'Titration and valproate are key.'],
  ['Coadministration with lithium', 'Lithium does not raise lamotrigine levels.']
 ], a:2,
 k:'Lamotrigine: SJS/TEN risk ↑ with rapid titration and valproate (↓glucuronidation); slow titration; bipolar depression and seizures.'
},
{
 id:'ne137', s:'Neurology', d:'Microbiology',
 q:'A 45-year-old man with long-standing poor dentition and no regular dental care presents with 2 weeks of progressively severe left-sided headache, low-grade fevers to 38.2°C and, for the past 3 days, clumsiness and weakness of the left arm with two episodes of brief jerking of the left hand. Five weeks ago he had a painful right mandibular molar with facial swelling that was drained by a dentist, after which he took 3 days of an antibiotic he did not finish. He has no history of intravenous drug use, no known cardiac disease, no recent travel, no HIV risk factors, and no trauma or neurosurgical procedure. On examination he is alert with a temperature of 38.2°C, heart rate 92/min and blood pressure 128/78 mm Hg; there is dental caries with gingival inflammation and a partly healed extraction socket, no cardiac murmur on careful auscultation, no splinter hemorrhages, Osler nodes, Janeway lesions or conjunctival petechiae, no neck stiffness and no papilledema. Neurologic examination shows 4 out of 5 strength in the left deltoid, biceps and wrist extensors with a mild left pronator drift and a left facial droop sparing the forehead, with intact sensation and normal visual fields. MRI of the brain shows a 3.2 cm rim-enhancing lesion in the right frontal lobe with a thin, smooth, uniformly enhancing capsule that is thinner on its medial (ventricular) aspect, marked surrounding T2 hyperintense vasogenic edema with sulcal effacement, and central restricted diffusion with a low apparent diffusion coefficient; MR spectroscopy shows amino acid, acetate and succinate peaks. Three sets of blood cultures are sterile, transthoracic and transesophageal echocardiography show no vegetation, and HIV testing is negative. Stereotactic aspiration yields 8 mL of foul-smelling pus, which grows a catalase-negative, gram-positive coccus in chains that forms minute colonies, grows best microaerophilically and has a distinctive butterscotch or caramel odor.',
 labs:[['Temperature','38.2°C'],['WBC','13,600/mm³'],['MRI','3.2 cm rim-enhancing right frontal lesion'],['Diffusion-weighted imaging','central restricted diffusion'],['MR spectroscopy','amino acid, acetate, succinate peaks'],['Blood cultures','sterile, three sets'],['Echocardiography','no vegetation'],['HIV serology','negative'],['Aspirate','8 mL foul-smelling pus'],['Culture','microaerophilic gram-positive cocci in chains, caramel odor']],
 ask:'Which organism is most likely?',
 c:[
  ['Streptococcus anginosus group (S. milleri)', 'Correct. Viridans strep of the S. anginosus group (S. intermedius, S. constellatus, S. anginosus) characteristically cause abscesses (brain, liver, lung) rather than endocarditis. Brain abscess sources: contiguous spread (dental, sinus, ear → frontal/temporal), hematogenous (endocarditis, lung), trauma/surgery (S. aureus). Often polymicrobial with anaerobes. Treat with drainage plus ceftriaxone and metronidazole.'],
  ['Enterococcus faecalis', 'GU/GI source; endocarditis.'],
  ['Toxoplasma gondii', 'Multiple lesions in AIDS.'],
  ['Listeria monocytogenes', 'Gram-positive rods.'],
  ['Neisseria meningitidis', 'Gram-negative diplococci.'],
  ['Streptococcus pneumoniae', 'Causes meningitis more than abscess.']
 ], a:0,
 k:'Brain abscess: S. anginosus group (dental/sinus), often polymicrobial with anaerobes; ring-enhancing, restricted diffusion; drainage + ceftriaxone + metronidazole.'
},
{
 id:'ne138', s:'Neurology', d:'Anatomy',
 q:'A 49-year-old woman presents with 2 days of left-sided neck pain and headache that began within an hour of a cervical spine manipulation performed by a chiropractor for chronic neck stiffness. The pain is a constant ache over the left anterolateral neck radiating to the left periorbital region, unlike any headache she has had before. On the morning after the manipulation her husband noticed that her left upper eyelid was drooping and that her left pupil looked smaller than the right. She has had no diplopia, no visual loss or transient monocular blackout, no dysarthria, no dysphagia, no limb weakness or numbness, no vertigo and no ataxia; there has been no fever, rash or weight loss, and she takes no medications and has never smoked. On examination her blood pressure is 128/78 mm Hg and she is afebrile. There is 2 mm of ptosis of the left upper lid with 1 mm of elevation of the left lower lid, and the left palpebral fissure is narrowed. The left pupil measures 2.5 mm and the right 3.5 mm in dim light, with normal direct and consensual reactions to light and near; in darkness the anisocoria increases and the left pupil takes more than 10 seconds to reach its maximum diameter, compared with 4 seconds on the right. Careful testing with a starch-iodine method and by palpating for moisture after warming shows entirely normal sweating over the left forehead, cheek and neck, symmetric with the right. There is no enophthalmos, no facial weakness, no sensory loss on the face or body, and the remainder of the cranial nerve, motor, sensory and cerebellar examination is normal. MRI of the neck with fat-suppressed T1 sequences and MR angiography show an eccentric crescent of mural hematoma in the wall of the left internal carotid artery beginning 2 cm above the bifurcation with luminal narrowing and no intracranial occlusion.',
 labs:[['Ptosis','2 mm, left upper lid'],['Lower lid','1 mm elevation (upside-down ptosis)'],['Anisocoria in dim light','2.5 mm left vs 3.5 mm right'],['Dilation lag','>10 s left, 4 s right'],['Light and near reactions','normal'],['Facial sweating','normal and symmetric'],['Enophthalmos','absent'],['Cranial nerve and limb examination','otherwise normal'],['MRI neck','mural hematoma, left internal carotid'],['Intracranial vessels','patent']],
 ask:'Why is facial sweating preserved?',
 c:[
  ['The lesion is in the stellate ganglion', 'Would cause anhidrosis.'],
  ['The lesion is a Pancoast tumor at the lung apex', 'Preganglionic: anhidrosis present.'],
  ['The lesion is in the oculomotor nerve', 'CN III palsy causes a dilated pupil.'],
  ['The lesion is in third-order (postganglionic) fibers traveling along the internal carotid artery, while sudomotor fibers to the face travel with the external carotid', 'Correct. Sympathetic pathway to the eye: 1st order (hypothalamus → ciliospinal center C8–T2), 2nd order (preganglionic, over lung apex → superior cervical ganglion), 3rd order (postganglionic along internal carotid → long ciliary nerves to dilator and Müller muscle). Facial sweat fibers follow the external carotid, so ICA dissection causes Horner without anhidrosis. Central and preganglionic lesions (Wallenberg, Pancoast) cause anhidrosis.'],
  ['The lesion is in the hypothalamus', 'Central lesions cause anhidrosis.'],
  ['The lesion is in the parasympathetic Edinger-Westphal nucleus', 'Would dilate the pupil.']
 ], a:3,
 k:'Horner (ptosis, miosis, ± anhidrosis): 3-neuron chain; ICA dissection = postganglionic, sweating spared (ECA fibers); Pancoast/Wallenberg → anhidrosis.'
},
{
 id:'ne139', s:'Neurology', d:'Pharmacology',
 q:'A 32-year-old woman presents with 4 months of intermittent drooping of both eyelids and binocular horizontal double vision that is absent when she wakes and becomes marked by late afternoon, particularly after reading or driving. She also reports that her arms tire when she dries her hair, that she has had to stop partway through chewing a steak, and that her voice becomes nasal and quiet toward the end of a long conversation. She has no pain, no sensory symptoms, no bladder or bowel dysfunction, and no fever or weight loss. On examination she has asymmetric ptosis that worsens after 60 seconds of sustained upgaze and improves after 2 minutes of ice applied to the lid, a complex ophthalmoparesis that does not fit a single cranial nerve, normal pupils, nasal speech after counting to 50, and 4 out of 5 shoulder abduction that falls to 3 out of 5 after 20 repetitions, with normal reflexes and sensation. Serum acetylcholine receptor binding antibodies are strongly positive, repetitive nerve stimulation of the facial nerve shows a 28% decrement at 3 Hz, and CT of the chest shows no thymoma. She is started on an oral agent that reversibly inhibits acetylcholinesterase at the motor end plate and which, being a permanently charged quaternary ammonium compound, is poorly absorbed and does not partition into the central nervous system. One week later her ptosis, diplopia and limb fatigability are clearly improved, but she reports crampy abdominal pain with four loose stools a day, excessive salivation requiring her to carry tissues, lacrimation and sweating. She remains fully alert and oriented with no confusion, hallucinations, agitation or seizures.',
 labs:[['Acetylcholine receptor antibody','strongly positive'],['Repetitive nerve stimulation','28% decrement at 3 Hz'],['Ice pack test','positive'],['Pupils','normal'],['Reflexes and sensation','normal'],['Chest CT','no thymoma'],['Thyroid studies','normal'],['Response to therapy','ptosis and fatigability improved'],['New symptoms','cramps, diarrhea, sialorrhea, sweating'],['Mental status','fully alert, no confusion']],
 ask:'Why does the drug improve strength without causing confusion?',
 c:[
  ['It is a direct nicotinic agonist', 'It is a cholinesterase inhibitor.'],
  ['It inhibits acetylcholinesterase, increasing ACh at the neuromuscular junction, and as a charged quaternary amine it does not cross the blood-brain barrier', 'Correct. Pyridostigmine (oral, longer-acting) treats myasthenia gravis symptoms; muscarinic side effects (cramps, diarrhea, salivation, bradycardia) can be blocked with glycopyrrolate. Edrophonium (very short-acting) was used diagnostically. Neostigmine reverses neuromuscular blockade. Physostigmine (tertiary) crosses the BBB for anticholinergic toxicity. Overdose: cholinergic crisis (worsening weakness).'],
  ['It irreversibly inhibits cholinesterase', 'Pyridostigmine is reversible.'],
  ['It removes acetylcholine receptor antibodies', 'That is plasmapheresis.'],
  ['It blocks muscarinic receptors', 'It increases muscarinic effects.'],
  ['It is lipophilic and enters the CNS', 'It does not cross the BBB.']
 ], a:1,
 k:'Pyridostigmine: reversible quaternary AChE inhibitor for MG (no CNS entry); muscarinic side effects (glycopyrrolate); edrophonium diagnostic; physostigmine crosses BBB.'
},
{
 id:'ne140', s:'Neurology', d:'Genetics',
 q:'A 17-year-old boy is referred to a neuromuscular clinic because of difficulty running and recurrent ankle injuries. His parents say he was always \'the slowest in his class\' and could never keep up in sports, and over the past 3 years he has sprained his right ankle four times and his left twice, twice requiring a boot. He trips over thresholds and the edges of carpets, has worn through the toes of several pairs of shoes, and describes his feet as feeling \'wooden\'. He has no pain, no back pain, no bladder or bowel symptoms, no diplopia, dysarthria or dysphagia, and no episodes of weakness after exercise or cold. He has had no toxic exposures, takes no medications, has no diabetes, and his vitamin B12 and thyroid studies are normal. On examination he has bilateral high-arched feet with hammer-toe deformities of the second through fourth toes and callus over the metatarsal heads, and conspicuous wasting of the muscles below the mid-calf with preserved thigh bulk, giving an inverted champagne bottle appearance. He has bilateral foot drop with a high-stepping gait and cannot heel-walk; ankle dorsiflexion is 3 out of 5 and great toe extension 2 out of 5 bilaterally, with normal proximal strength. Ankle jerks are absent and knee jerks reduced, plantar responses are flexor, and vibration sense is reduced to the ankles with mildly impaired proprioception in the great toes. The peroneal nerves are palpably enlarged at the fibular heads. His mother and maternal grandfather both have high arches, hammer toes and \'skinny ankles\', and his mother uses ankle-foot orthoses. Nerve conduction studies show uniformly and symmetrically slowed conduction velocities of 17 to 19 m/s in all tested motor and sensory nerves, with no conduction block and no temporal dispersion.',
 labs:[['Motor conduction velocity','17-19 m/s, all nerves'],['Conduction block','absent'],['Temporal dispersion','absent'],['Ankle reflexes','absent'],['Plantar responses','flexor'],['Vibration sense','reduced to ankles'],['Foot structure','pes cavus, hammer toes'],['Calf bulk','distal wasting, \'champagne bottle\''],['Family history','mother, maternal grandfather affected'],['B12 / thyroid studies','normal']],
 ask:'What is the most likely genetic cause?',
 c:[
  ['Dystrophin mutation', 'Myopathy.'],
  ['Antibodies against gangliosides', 'Acquired (Guillain-Barré variants).'],
  ['Expansion of a GAA repeat in frataxin', 'Friedreich ataxia: ataxia, cardiomyopathy.'],
  ['Deletion of SMN1', 'Spinal muscular atrophy: lower motor neuron, no sensory loss.'],
  ['Duplication of the PMP22 gene, causing a demyelinating hereditary neuropathy (Charcot-Marie-Tooth type 1A)', 'Correct. CMT is the most common inherited neuropathy. CMT1A (AD) = PMP22 duplication on chromosome 17 (demyelinating, uniformly slow conduction). Deletion of PMP22 causes hereditary neuropathy with liability to pressure palsies. CMT2 is axonal (MFN2). Features: distal weakness and atrophy, pes cavus, hammer toes, foot drop, areflexia. Avoid vincristine (can cause severe neuropathy).'],
  ['Deletion of PMP22', 'Causes pressure palsies.']
 ], a:4,
 k:'CMT1A: AD PMP22 duplication → demyelinating neuropathy (pes cavus, hammer toes, foot drop, stork legs, slow NCV); deletion → HNPP; avoid vincristine.'
},
{
 id:'ps76', s:'Psychiatry', d:'Behavioral science',
 q:'A 24-year-old man comes to the emergency department for the fifth time in a year with severe nausea, repeated nonbloody vomiting and diffuse cramping abdominal pain. Each episode begins in the early morning with nausea, builds over several hours to as many as 20 episodes of vomiting a day, lasts 2 to 3 days and then resolves completely; between episodes he eats normally, gains back the weight he lost and feels entirely well, which has happened every few weeks. He has discovered that the only thing that relieves the nausea is standing in a hot shower, and he now takes showers lasting 1 to 3 hours during attacks, sometimes several a day, with immediate relief that ends when the water cools; his family reports he has scalded his skin doing this. He has used inhaled cannabis three or four times daily for 4 years and has increased his use during episodes because he believes it should help the nausea. He drinks alcohol rarely and uses no other drugs. Previous evaluations between episodes, including upper endoscopy, abdominal ultrasonography, CT of the abdomen with contrast, gastric emptying study, morning cortisol, porphobilinogen and a complete metabolic panel, have all been normal. He has no migraine history and no family history of cyclic vomiting.',
 labs:[['Episode frequency','Every few weeks for 1 year'],['Episode duration','2–3 days'],['Relief with hot showers','Complete, temporary'],['Cannabis use','3–4 times daily for 4 years'],['Upper endoscopy','Normal'],['CT of the abdomen','Normal'],['Gastric emptying study','Normal'],['Morning cortisol','16 µg/dL'],['Urine porphobilinogen','Normal'],['Lipase','38 U/L']],
 ask:'Which management is most effective long term?',
 c:[
  ['Increasing cannabis to control nausea', 'Worsens the syndrome.'],
  ['Laparoscopy to find adhesions', 'Imaging is normal.'],
  ['Cholecystectomy', 'Gallbladder is normal.'],
  ['Daily ondansetron indefinitely', 'Often ineffective; abstinence is key.'],
  ['Long-term proton pump inhibitor therapy', 'No acid disease.'],
  ['Stopping cannabis use, since this is cannabinoid hyperemesis syndrome and symptoms resolve with sustained abstinence', 'Correct. Cannabinoid hyperemesis syndrome: chronic heavy use, cyclic vomiting and compulsive hot bathing (thermoregulatory effect via TRPV1). Antiemetics often fail; topical capsaicin, haloperidol or benzodiazepines help acutely. Cannabis intoxication: euphoria, conjunctival injection, dry mouth, increased appetite, tachycardia, slowed time perception, paranoia; withdrawal: irritability, insomnia, anorexia. THC acts on CB1 receptors (Gi).']
 ], a:5,
 k:'Cannabinoid hyperemesis: chronic cannabis, cyclic vomiting, relief with hot showers; abstinence cures; capsaicin/haloperidol acutely.'
},
{
 id:'ps77', s:'Psychiatry', d:'Behavioral science',
 q:'A 20-year-old college student is brought in by friends after taking a substance on blotter paper at a concert 4 hours ago. He says he can "hear colors" and that the walls are breathing. He is anxious but oriented and knows the effects are from the drug. Pulse is 108/min, BP 138/86 mm Hg, temperature 37.5°C. Pupils are dilated. He has no nystagmus, and he is not aggressive. Weeks later he reports brief recurrences of visual trails when he is not using drugs.',
 ask:'At which receptor does the drug primarily act?',
 c:[
  ['μ-opioid agonism', 'Miosis, sedation.'],
  ['Dopamine reuptake inhibition', 'Cocaine; more sympathetic.'],
  ['CB1 agonism', 'Cannabis.'],
  ['NMDA receptor antagonism', 'PCP/ketamine; nystagmus, violence.'],
  ['Agonism at serotonin 5-HT2A receptors', 'Correct. LSD (and psilocybin, mescaline) are 5-HT2A agonists. Intoxication: perceptual distortions, synesthesia, mydriasis, mild sympathetic signs, anxiety ("bad trip") with preserved orientation. Persistent perceptual disturbances (hallucinogen persisting perception disorder, flashbacks) may occur. Management: calm environment, reassurance, benzodiazepines if needed. No withdrawal syndrome.'],
  ['Muscarinic antagonism', 'Dry, flushed skin, delirium.']
 ], a:4,
 k:'LSD/psilocybin: 5-HT2A agonists; perceptual distortions, synesthesia, mydriasis, preserved orientation; HPPD flashbacks; reassurance ± benzodiazepines.'
},
{
 id:'ps78', s:'Psychiatry', d:'Pharmacology',
 q:'A 38-year-old woman with major depressive disorder has completed adequate trials of two antidepressants: escitalopram 20 mg daily for 9 weeks and venlafaxine extended release 225 mg daily for 10 weeks, each with no meaningful response and good adherence confirmed by pharmacy records. Over the past 3 weeks her symptoms have worsened and she now reports passive suicidal ideation with intermittent thoughts of taking her stored medication, though no plan and no intent to act; she has a supportive husband who has secured the medications and firearms are not present. She has no psychotic features, no history of mania and no substance use. Her psychiatrist arranges treatment with an agent given as an intranasal spray in a certified clinic under a restricted distribution program, self-administered under direct observation, with blood pressure monitored and the patient observed for at least 2 hours after each dose and prohibited from driving that day. Within 24 hours of the first dose her mood is noticeably brighter and the suicidal thoughts have receded, an onset far faster than she experienced with either prior medication. During the observation period she reports feeling detached from her body and that the room seems unreal, mild dizziness and a metallic taste; her blood pressure rises from 118/74 to 152/94 mm Hg at 40 minutes and returns to baseline by 90 minutes. An oral antidepressant is continued alongside the spray.',
 labs:[['Prior adequate trials','Two'],['Blood pressure before dose','118/74 mm Hg'],['Peak blood pressure at 40 minutes','152/94 mm Hg'],['Blood pressure at 90 minutes','120/76 mm Hg'],['Time to mood improvement','Within 24 hours'],['Dissociative symptoms','Present, transient'],['Observation period','2 hours'],['Psychotic features','None'],['History of mania','None'],['Substance use','None']],
 ask:'What is the mechanism of the drug?',
 c:[
  ['NMDA receptor antagonism, which causes a glutamate surge and rapid synaptogenesis through BDNF and mTOR signaling', 'Correct. Esketamine (S-enantiomer of ketamine) is used for treatment-resistant depression and depression with suicidal ideation, with rapid onset (hours). Adverse effects: dissociation, sedation, hypertension, abuse potential (REMS, supervised dosing). Ketamine is also a dissociative anesthetic that preserves airway reflexes and raises BP (sympathomimetic); emergence reactions.'],
  ['Dopamine D2 antagonism', 'Antipsychotics.'],
  ['5-HT1A partial agonism', 'Buspirone.'],
  ['Serotonin reuptake inhibition', 'Takes weeks.'],
  ['MAO inhibition', 'Oral, slow onset.'],
  ['GABA-A positive modulation', 'Brexanolone (postpartum depression) acts here.']
 ], a:0,
 k:'Esketamine/ketamine: NMDA antagonist → glutamate surge, BDNF/mTOR; rapid antidepressant for TRD/suicidality; dissociation, ↑BP, supervised.'
},
{
 id:'ps79', s:'Psychiatry', d:'Pathology',
 q:'A 58-year-old woman is admitted for elective total hip arthroplasty for severe osteoarthritis. For 10 years she has taken alprazolam 2 mg three times daily, originally prescribed for panic disorder by a physician who has since retired; she has never attempted to reduce the dose and has required the same amount for years. On admission the medication was not recorded on her reconciliation list and was not continued. The surgery on day 1 was uncomplicated and she received acetaminophen and a short course of oxycodone for pain. Late on day 2 she develops a coarse tremor of both hands, diaphoresis, severe anxiety with a sense of impending doom, insomnia with no sleep the previous night, nausea, and marked sensitivity to the light and the sound of the monitor; her heart rate is 118/min and blood pressure 164/96 mm Hg. She is fully oriented at that point and has no hallucinations. On the morning of day 3 she has a witnessed generalized tonic-clonic seizure lasting 90 seconds followed by a brief postictal period. She has never had a seizure before, does not drink alcohol or use other substances, and takes no other psychotropic medication. Examination between events shows no focal neurologic deficit, no neck stiffness and no fever. Imaging of the head and a metabolic workup are unremarkable.',
 labs:[['Heart rate','118/min'],['Blood pressure','164/96 mm Hg'],['Temperature','37.1°C'],['Sodium','139 mEq/L'],['Glucose','104 mg/dL'],['Calcium','9.2 mg/dL'],['Magnesium','2.0 mg/dL'],['CT of the head','No acute abnormality'],['Blood alcohol','Undetectable'],['Days since last benzodiazepine dose','2']],
 ask:'What explains her symptoms and how should they be prevented?',
 c:[
  ['Opioid withdrawal; give methadone', 'Seizures are not a feature of opioid withdrawal.'],
  ['Postoperative delirium; give haloperidol only', 'Does not address withdrawal and lowers seizure threshold.'],
  ['Fat embolism after hip surgery', 'Petechiae, hypoxemia, confusion.'],
  ['Abrupt benzodiazepine withdrawal unmasks downregulated GABA-A function, causing CNS hyperexcitability; restart a benzodiazepine and later taper slowly, often with a long-acting agent', 'Correct. Chronic benzodiazepine use leads to GABA-A receptor tolerance. Abrupt stopping, especially of short-acting drugs (alprazolam), causes anxiety, insomnia, tremor, perceptual disturbances, seizures and delirium (like alcohol withdrawal; potentially fatal). Prevent by continuing the drug or tapering slowly (switch to diazepam or clonazepam).'],
  ['Alcohol withdrawal', 'She does not drink.'],
  ['Serotonin syndrome; give cyproheptadine', 'No serotonergic drug.']
 ], a:3,
 k:'Benzodiazepine withdrawal: tremor, anxiety, insomnia, seizures, delirium (worse with short-acting); continue or taper slowly with long-acting agent.'
},
{
 id:'ps80', s:'Psychiatry', d:'Behavioral science',
 q:'A 15-year-old girl is brought by her mother because of a bald patch on the right parietal scalp that has enlarged over 8 months, since she changed schools. On gentle, private questioning without her mother present, she acknowledges that she pulls out her own hair, mostly in the evening while doing homework or watching television, and particularly when she is anxious about examinations or bored. She describes a mounting sense of tension immediately before pulling and a distinct sense of relief and gratification afterward, and says she has tried many times to stop, including wearing a hat and sitting on her hands, without success; she hides the area with a particular hairstyle and avoids swimming and sleepovers because of it. She also admits that she often places the pulled hairs in her mouth, chews the root and sometimes swallows them. Examination shows a 5 by 4 cm irregular, geographically shaped patch of incomplete alopecia with hairs broken at widely varying lengths and no smooth, well-circumscribed margin; there are no exclamation point hairs. The underlying scalp is normal in color with no scaling, erythema, scarring, pustules or follicular plugging, and a potassium hydroxide preparation shows no fungal elements. For the past 3 months she has had intermittent epigastric pain and early satiety, and her mother reports she eats less than she used to. The abdomen is soft with a vague, firm, mobile epigastric fullness.',
 labs:[['Duration','8 months'],['Tension before pulling','Present'],['Relief after pulling','Present'],['Attempts to stop','Multiple, unsuccessful'],['Hair lengths in patch','Varying, broken'],['Scalp skin','Normal, no inflammation'],['Potassium hydroxide preparation','Negative'],['Exclamation point hairs','Absent'],['Trichophagia','Present'],['Hemoglobin','10.8 g/dL']],
 ask:'Which statement about her condition is correct?',
 c:[
  ['It is caused by androgens', 'Androgenetic alopecia has a pattern.'],
  ['Trichotillomania is an obsessive-compulsive related disorder; habit reversal training (cognitive behavioral therapy) is first-line, and swallowed hair can form a trichobezoar', 'Correct. Trichotillomania: recurrent hair pulling causing hair loss, repeated attempts to stop, distress. Hairs of different lengths with no inflammation (vs alopecia areata: smooth patches, exclamation point hairs; tinea capitis: scaling). Treatment: habit reversal therapy; N-acetylcysteine or SSRIs sometimes. Trichophagia can cause trichobezoar (Rapunzel syndrome) with abdominal pain and obstruction.'],
  ['It is a fungal infection that needs griseofulvin', 'No scaling or inflammation.'],
  ['It resolves reliably on its own within weeks', 'It is often chronic without treatment.'],
  ['It is an autoimmune attack on hair follicles', 'That is alopecia areata.'],
  ['It is a psychotic disorder needing antipsychotics', 'Not psychotic.']
 ], a:1,
 k:'Trichotillomania: OCD-related; hairs of varying length, no inflammation; habit reversal training; trichobezoar risk.'
},
{
 id:'rn113', s:'Renal', d:'Biochemistry',
 q:'A 9-year-old boy is brought to a pediatric clinic because of a recurrent rash that his mother says appears every summer. The rash involves his cheeks, the bridge of his nose, the front of his neck in a collar-like distribution and the extensor surfaces of both forearms, sparing skin that is covered by clothing, and it becomes red, rough and scaly within a day or two of time outdoors. Over the past 2 years he has also had three episodes lasting several days in which he walked with an unsteady, wide-based gait and his parents noticed slurred speech, irritability and tearfulness; each episode followed a febrile illness and resolved spontaneously. His growth and development have otherwise been normal, his appetite is good, and a detailed dietary history taken by a dietitian confirms adequate intake of meat, eggs, milk and whole grains, with no food faddism, no vegan diet and no history of chronic diarrhea, carcinoid tumor or isoniazid use. He takes no medications. On examination he is afebrile, well grown, with hyperpigmented, scaling plaques in the photodistributed areas described and a smooth, beefy red tongue; neurologic examination today is normal, with intact coordination and normal gait. Quantitative urine amino acid chromatography shows markedly increased excretion of neutral amino acids, including tryptophan, alanine, serine, glutamine and phenylalanine, with normal excretion of cystine, ornithine, lysine and arginine. Plasma concentrations of the same neutral amino acids are low-normal to low, and a urinary indican level is elevated. Both parents are asymptomatic and consanguineous.',
 labs:[['Urine neutral amino acids','markedly increased (ref normal)'],['Urine cystine/ornithine/lysine/arginine','normal (ref normal)'],['Plasma tryptophan','low (ref normal)'],['Urinary indican','elevated (ref normal)'],['Hemoglobin','12.6 g/dL (ref 11.5-15.5)'],['MCV','84 fL (ref 77-95)'],['Albumin','4.2 g/dL (ref 3.5-5.0)'],['Creatinine','0.5 mg/dL (ref 0.3-0.7)'],['Vitamin B12','512 pg/mL (ref 200-900)'],['Niacin (urinary N-methylnicotinamide)','low (ref normal)']],
 ask:'What explains his rash?',
 c:[
  ['Porphyrin accumulation from a heme synthesis defect', 'Porphyria; amino acids would be normal.'],
  ['Phenylalanine hydroxylase deficiency', 'PKU: high plasma phenylalanine.'],
  ['Defective transport of neutral amino acids in the kidney and intestine reduces tryptophan available to make niacin', 'Correct. Hartnup disease: AR defect in SLC6A19 (B0AT1), the neutral amino acid transporter in the proximal tubule and small intestine. Tryptophan loss causes niacin (B3) deficiency → pellagra-like features (photosensitive dermatitis, ataxia, psychiatric symptoms, diarrhea). Treat with a high-protein diet and nicotinamide. Cystinuria affects dibasic amino acids (COLA).'],
  ['Defective dibasic amino acid transport', 'That is cystinuria.'],
  ['Generalized proximal tubule dysfunction', 'Fanconi syndrome causes glucosuria, phosphaturia, all amino acids.'],
  ['Defective DNA repair', 'Xeroderma pigmentosum.']
 ], a:2,
 k:'Hartnup: neutral amino acid transporter (SLC6A19) defect → tryptophan loss → niacin deficiency (pellagra-like); nicotinamide.'
},
{
 id:'rn114', s:'Renal', d:'Physiology',
 q:'An 81-year-old woman with heart failure with reduced ejection fraction of 32%, stage 3a chronic kidney disease with a baseline creatinine of 1.3 mg/dL, and knee osteoarthritis is maintained on furosemide 40 mg twice daily, lisinopril 20 mg daily, carvedilol and spironolactone 25 mg daily. Her weight has been stable at 62 kg for 6 months and she has no orthopnea or edema at baseline. One week ago, for worsening knee pain, she began taking ibuprofen 800 mg three times daily bought over the counter, without telling her physician, and she also increased her own furosemide dose by one tablet on 2 days because of mild ankle swelling. Five days later she notices that she is passing much less urine, with only two small voids a day, and she has gained 2 kg with new pitting edema to the mid-shin and mild orthopnea. Examination shows a blood pressure of 104/62 mm Hg, a pulse of 76/min, a jugular venous pressure elevated to 6 cm above the sternal angle, bibasilar crackles and a third heart sound, with warm extremities and a capillary refill of 2 seconds; she is not hypotensive, not septic and has no rash, no fever and no flank pain. Laboratory studies show a creatinine risen from 1.3 to 2.6 mg/dL, a urea nitrogen of 54 mg/dL giving a urea-to-creatinine ratio of 21, a potassium of 5.8 mEq/L and a bicarbonate of 19 mEq/L. Urinalysis shows no protein, no blood, no eosinophils and a bland sediment with occasional hyaline casts, a urine sodium of 12 mEq/L and a fractional excretion of urea of 28%, and renal ultrasonography shows normal-sized kidneys with no hydronephrosis.',
 labs:[['Creatinine','2.6 mg/dL (baseline 1.3)'],['Urea nitrogen','54 mg/dL'],['Urea-to-creatinine ratio','21'],['Potassium','5.8 mEq/L'],['Bicarbonate','19 mEq/L'],['Urine sodium','12 mEq/L'],['Fractional excretion of urea','28%'],['Urine sediment','Bland, hyaline casts'],['Renal ultrasonography','No obstruction'],['New medication','Ibuprofen 800 mg three times daily']],
 ask:'What is the mechanism of her kidney injury?',
 c:[
  ['NSAIDs cause crystal precipitation', 'Not typical.'],
  ['NSAIDs cause immune-complex glomerulonephritis', 'Sediment is bland.'],
  ['NSAIDs obstruct the ureters', 'No obstruction.'],
  ['NSAIDs increase renin release', 'They lower renin.'],
  ['NSAIDs constrict the efferent arteriole', 'They impair afferent dilation.'],
  ['NSAIDs block prostaglandin-mediated afferent arteriolar dilation that maintains GFR when renal perfusion is reduced, while ACE inhibition removes efferent constriction', 'Correct. In low effective circulating volume (heart failure, cirrhosis, CKD, diuretics, old age), GFR depends on prostaglandins (afferent dilation) and angiotensin II (efferent constriction). NSAIDs + ACE inhibitor/ARB + diuretic ("triple whammy") cause hemodynamic AKI and hyperkalemia (NSAIDs lower renin/aldosterone). NSAIDs also cause sodium retention (edema, worse HF), AIN and papillary necrosis.']
 ], a:5,
 k:'NSAID AKI: loss of prostaglandin afferent dilation in low-flow states; triple whammy (NSAID + ACEi/ARB + diuretic); hyperkalemia, Na retention.'
},
{
 id:'rn115', s:'Renal', d:'Microbiology',
 q:'A 61-year-old woman is brought to the emergency department by her daughter for 3 days of fever, right flank pain, repeated vomiting and increasing confusion. She has type 2 diabetes mellitus that has been poorly controlled for years; her most recent hemoglobin A1c is 11.2%, and she frequently skips her insulin. Two weeks ago she was treated as an outpatient for dysuria with a 3-day course of nitrofurantoin but never completed it. On arrival her temperature is 39.1°C, heart rate 126/min, respirations 26/min and blood pressure 86/50 mm Hg, which rises only to 94/56 mm Hg after 2 liters of crystalloid. She is oriented to person only. There is marked right costovertebral angle tenderness and crepitus is appreciated over the right flank on deep palpation. Bowel sounds are decreased. A plain abdominal radiograph obtained before cross-sectional imaging shows mottled lucencies overlying the right renal shadow. Contrast-enhanced CT of the abdomen demonstrates streaky and bubbly gas within the right renal parenchyma extending into the perinephric space, with destruction of the renal medulla and no drainable fluid collection; the left kidney appears normal. Urinalysis shows innumerable white cells, white cell casts and large leukocyte esterase with positive nitrites. Both urine and two sets of blood cultures grow a lactose-fermenting, indole-positive gram-negative rod on MacConkey agar. She is started on broad-spectrum antibiotics, and urology is consulted about percutaneous drainage versus nephrectomy.',
 labs:[['Glucose','486 mg/dL (ref 70-100)'],['Bicarbonate','14 mEq/L (ref 22-28)'],['Anion gap','24 mEq/L (ref 8-12)'],['Creatinine','3.2 mg/dL (ref 0.6-1.2)'],['WBC','24,500/mm³ (ref 4,500-11,000)'],['Platelets','96,000/mm³ (ref 150,000-400,000)'],['Lactate','4.6 mmol/L (ref 0.5-2.2)'],['Hemoglobin A1c','11.2% (ref <5.7)'],['Blood cultures','gram-negative rods, 2/2 bottles'],['Urine culture','>100,000 CFU/mL E. coli']],
 ask:'Which factors explain gas formation in this infection?',
 c:[
  ['Pseudomonas pyocyanin production', 'Not gas-forming.'],
  ['Urease splits urea into ammonia gas', 'Urease forms struvite stones, not parenchymal gas.'],
  ['High tissue glucose lets facultative anaerobes such as E. coli ferment glucose, producing CO₂ and hydrogen in poorly perfused tissue', 'Correct. Emphysematous pyelonephritis: necrotizing gas-forming kidney infection, almost always in diabetics (or with obstruction). Organisms: E. coli (most), Klebsiella, Proteus. High glucose, impaired perfusion and immune dysfunction drive fermentation. High mortality; treat with IV antibiotics, glucose control, percutaneous drainage or nephrectomy.'],
  ['Clostridium perfringens spores from soil', 'Gram-positive rod; not this setting.'],
  ['Air introduced by catheterization', 'Not the explanation for parenchymal gas.'],
  ['Fungal fermentation by Candida only', 'Rare; E. coli is most common.']
 ], a:2,
 k:'Emphysematous pyelonephritis: diabetics; E. coli/Klebsiella ferment glucose → gas in renal tissue; antibiotics + drainage/nephrectomy.'
},
{
 id:'rn116', s:'Renal', d:'Pharmacology',
 q:'A 52-year-old man who received a deceased-donor kidney transplant 2 years ago for IgA nephropathy comes to the transplant clinic for routine follow-up. His immunosuppression consists of tacrolimus, mycophenolate mofetil and low-dose prednisone, and he has had no episodes of acute rejection, no BK viremia and no cytomegalovirus disease. His creatinine, which nadired at 1.2 mg/dL in the first few months, has drifted upward over the past 18 months to 1.9 mg/dL without any abrupt change, and his urine output and graft size are unchanged. He has developed hypertension now requiring two agents, a fine postural tremor of both hands that he first noticed when holding a coffee cup, and persistent mild hyperkalemia; he also reports occasional muscle cramps and has needed oral magnesium supplementation. He takes no NSAIDs, ACE inhibitors or potassium-sparing diuretics, and 3 months ago his primary doctor added diltiazem for blood pressure, after which his tacrolimus trough rose from 7 to 13 ng/mL before the dose was reduced. On examination his blood pressure is 152/92 mm Hg, there is no graft tenderness or bruit, no edema, and a symmetric postural tremor is evident. Urinalysis shows trace protein with no cells or casts, urine protein-to-creatinine ratio is 0.4 g/g, and donor-specific antibody testing is negative. Ultrasound shows a normal-sized graft with a resistive index of 0.78 and no hydronephrosis. A protocol allograft biopsy shows nodular, eosinophilic hyaline deposits replacing the media of afferent arterioles, bands of \'striped\' interstitial fibrosis with tubular atrophy, and isometric vacuolization of proximal tubular epithelium, with no tubulitis, no glomerulitis, no peritubular capillaritis and no C4d staining.',
 labs:[['Creatinine','1.9 mg/dL (1.2 nadir)'],['Tacrolimus trough','11 ng/mL'],['Potassium','5.6 mEq/L'],['Magnesium','1.3 mg/dL'],['Bicarbonate','20 mEq/L'],['Urine protein/creatinine','0.4 g/g'],['Donor-specific antibody','negative'],['BK virus PCR','undetectable'],['C4d staining','negative'],['Resistive index','0.78']],
 ask:'What is the mechanism of the kidney injury?',
 c:[
  ['Recurrent diabetic nephropathy', 'Takes many years.'],
  ['Antibody-mediated rejection with C4d deposition', 'No rejection on biopsy.'],
  ['Prednisone causes interstitial nephritis', 'Not typical.'],
  ['Mycophenolate causes crystal nephropathy', 'Mycophenolate causes GI upset and cytopenias.'],
  ['Calcineurin inhibitors constrict the afferent arteriole (more endothelin and thromboxane, less NO) and cause chronic tubulointerstitial and arteriolar damage', 'Correct. Cyclosporine and tacrolimus (calcineurin inhibitors → ↓NFAT → ↓IL-2) cause dose-related nephrotoxicity: acute afferent vasoconstriction and chronic arteriolar hyalinosis and striped fibrosis. Also hyperkalemia, hypomagnesemia, hypertension, tremor, diabetes (tacrolimus), gingival hyperplasia and hirsutism (cyclosporine). Both are CYP3A4 substrates (azoles, macrolides, grapefruit raise levels).'],
  ['BK virus nephropathy', 'Viral inclusions would be seen.']
 ], a:4,
 k:'Calcineurin inhibitor nephrotoxicity: afferent vasoconstriction, arteriolar hyalinosis, striped fibrosis; hyperK, hypoMg, HTN, tremor; CYP3A4 interactions.'
},
{
 id:'rn117', s:'Renal', d:'Pharmacology',
 q:'A 58-year-old man with longstanding untreated hypertension presents with a blood pressure of 228/136 mm Hg, a severe headache, blurred vision with grade IV hypertensive retinopathy including flame hemorrhages, cotton-wool spots and bilateral papilledema, and new oliguria. His creatinine has risen from a documented 1.1 mg/dL 6 months ago to 3.4 mg/dL, with 2+ proteinuria, red cells and red cell casts on urinalysis and a hemoglobin of 9.8 g/dL with 2% schistocytes and a platelet count of 118,000/mm³, a picture of hypertensive emergency with acute kidney injury and mild microangiopathy. He has no chest pain, no neurologic deficit, no aortic dissection on CT angiography and no pheochromocytoma on plasma metanephrines, and he is not in pulmonary edema. The intensive care team requires an intravenous agent titratable minute to minute to lower his mean arterial pressure by no more than 25% in the first hour. They select an agent that, unlike sodium nitroprusside, does not generate cyanide or thiocyanate in renal failure, and that in addition to lowering systemic vascular resistance actually increases renal blood flow, increases creatinine clearance and promotes natriuresis and diuresis by a direct tubular action. The drug is a selective peripheral agonist at a postsynaptic G-protein-coupled receptor coupled to Gs, raising cyclic AMP in vascular smooth muscle of the renal, mesenteric, coronary and peripheral beds, with negligible activity at D2, alpha or beta receptors. The team notes that it should be avoided in glaucoma because it raises intraocular pressure, that it causes a reflex tachycardia and dose-dependent hypokalemia, and that it contains sulfite.',
 labs:[['Blood pressure','228/136 mm Hg'],['Creatinine','3.4 mg/dL (was 1.1)'],['Urinalysis','Protein, red cells, red cell casts'],['Hemoglobin','9.8 g/dL with 2% schistocytes'],['Platelet count','118,000/mm³'],['Fundoscopy','Papilledema, hemorrhages, cotton-wool spots'],['CT angiography','No dissection'],['Plasma metanephrines','Normal'],['Receptor target of chosen drug','Dopamine D1, Gs-coupled'],['Noted adverse effects','Raised intraocular pressure, hypokalemia']],
 ask:'Which drug is this?',
 c:[
  ['Hydralazine, a direct arteriolar dilator', 'Mechanism unclear; reflex tachycardia.'],
  ['Fenoldopam, a selective dopamine D1 receptor agonist', 'Correct. Fenoldopam (D1 agonist: Gs, ↑cAMP) dilates renal, mesenteric and coronary arteries, increasing renal blood flow and natriuresis. Used for severe hypertension, especially with kidney injury. Side effects: hypotension, tachycardia, headache, flushing, increased intraocular pressure (avoid in glaucoma), hypokalemia.'],
  ['Nitroprusside, an NO donor', 'Raises cGMP; cyanide risk.'],
  ['Clevidipine, a calcium channel blocker', 'L-type Ca²⁺ channel blocker.'],
  ['Labetalol, an α1/β blocker', 'Does not increase renal blood flow by D1.'],
  ['Esmolol, a β1 blocker', 'Short-acting β1 blocker.']
 ], a:1,
 k:'Fenoldopam: D1 agonist (↑cAMP) → renal/mesenteric vasodilation, natriuresis; hypertensive emergency with AKI; ↑IOP, hypokalemia.'
},
{
 id:'rn118', s:'Renal', d:'Anatomy',
 q:'A 35-year-old man is brought in after a high-speed frontal collision in which he was restrained by a lap belt alone. He has a transverse abrasion across the lower abdomen in the distribution of the belt and complains of back and flank pain. On arrival he is hemodynamically borderline with a pulse of 116/min and a blood pressure of 102/64 mm Hg, improving with 1 litre of crystalloid. Abdominal examination is notable for its paucity of findings: the abdomen is soft with only mild lower abdominal tenderness beneath the abrasion, with no guarding, no rebound, no rigidity and normal bowel sounds, and a focused assessment with sonography for trauma shows no free intraperitoneal fluid in any window. CT of the abdomen and pelvis with intravenous contrast nonetheless shows a large hematoma occupying the space behind the posterior parietal peritoneum, extending from the level of the left renal hilum inferiorly along the course of the left psoas muscle to the iliac fossa, with stranding around the left kidney and the third part of the duodenum and no intraperitoneal blood. Over the next 36 hours he develops a bluish discoloration of the left flank and a periumbilical ecchymosis as blood tracks within the retroperitoneal planes and along the fascia to the subcutaneous tissues. The trauma surgeon uses the case to review with the students which abdominal structures lie behind the peritoneum, either having never possessed a mesentery or having become secondarily fused to the posterior wall during development, and why injury to those structures can produce substantial blood loss with little early peritoneal irritation.',
 labs:[['Mechanism','Lap belt, frontal collision'],['Pulse and blood pressure','116/min, 102/64 mm Hg'],['Abdominal examination','Soft, minimal tenderness, no peritonism'],['FAST examination','No free intraperitoneal fluid'],['CT finding','Large retroperitoneal hematoma'],['Extent of hematoma','Renal hilum to iliac fossa along psoas'],['Intraperitoneal blood','None'],['Flank discoloration','Appeared at 36 hours'],['Periumbilical ecchymosis','Present'],['Hemoglobin','9.8 g/dL after resuscitation']],
 ask:'Which set of organs lies entirely or largely in the retroperitoneum?',
 c:[
  ['Appendix and cecum', 'Intraperitoneal (cecum variably).'],
  ['Liver, gallbladder and sigmoid colon', 'Intraperitoneal.'],
  ['First part of the duodenum and tail of the pancreas', 'These are intraperitoneal.'],
  ['Kidneys, ureters, adrenal glands, pancreas (except the tail), duodenum (2nd–4th parts), ascending and descending colon, aorta, IVC, esophagus (thoracic), and rectum (part)', 'Correct. Retroperitoneal mnemonic SAD PUCKER: Suprarenal glands, Aorta/IVC, Duodenum (2nd–4th), Pancreas (except tail), Ureters, Colon (ascending, descending), Kidneys, Esophagus, Rectum (part). Retroperitoneal injuries (duodenal rupture, pancreatic trauma, renal injury) may present late; Grey Turner sign (flank ecchymosis) suggests retroperitoneal bleeding.'],
  ['Stomach, jejunum, transverse colon and spleen', 'Intraperitoneal.'],
  ['Ovaries and uterus only', 'Pelvic organs; ovaries are intraperitoneal.']
 ], a:3,
 k:'Retroperitoneal (SAD PUCKER): suprarenals, aorta/IVC, duodenum 2–4, pancreas (not tail), ureters, ascending/descending colon, kidneys, esophagus, rectum.'
},
{
 id:'rn119', s:'Renal', d:'Genetics',
 q:'A 13-year-old girl is referred to a pediatric nephrologist because of 2 years of fatigue, poor growth and persistent bedwetting. Her parents report that she drinks water constantly, keeps a bottle at her bedside, wakes two or three times each night to urinate large volumes of pale urine, and has restarted wetting the bed after years of being dry. She tires easily at school, has fallen from the 50th to below the 3rd percentile for height, and has had a poor appetite with occasional salt craving; she adds salt liberally to her food. She has never had gross hematuria, edema, joint pains, rashes or hearing difficulty, and her blood pressure has been normal at every visit, including today at 104/62 mm Hg. On examination she is small and thin with pallor of the conjunctivae; there is no edema, rash or organomegaly, and ophthalmologic examination including fundoscopy is normal in her case. Urinalysis shows a specific gravity of 1.006 with no blood, protein, glucose or cells, and a water deprivation test shows an inability to concentrate the urine above 320 mOsm/kg. Renal ultrasound shows kidneys at the lower limit of normal size for age with markedly increased cortical echogenicity, loss of corticomedullary differentiation, and several 5-10 mm cysts clustered at the corticomedullary junction. A 15-year-old brother reached end-stage kidney disease and received a transplant last year; he also carries a diagnosis of retinitis pigmentosa with night blindness. Both parents are healthy with normal kidney function and normal renal ultrasounds, and there is no family history in prior generations.',
 labs:[['Creatinine','2.8 mg/dL'],['eGFR','26 mL/min/1.73 m²'],['Urine specific gravity','1.006'],['Maximum urine osmolality','320 mOsm/kg'],['Sodium','134 mEq/L'],['Bicarbonate','18 mEq/L'],['Hemoglobin','9.1 g/dL'],['Urine protein','negative'],['Blood pressure','104/62 mm Hg'],['Height percentile','<3rd']],
 ask:'What is the most likely diagnosis?',
 c:[
  ['Nephronophthisis, an autosomal recessive ciliopathy causing tubulointerstitial fibrosis and corticomedullary cysts that leads to kidney failure in childhood', 'Correct. Nephronophthisis (NPHP genes, primary cilia defects): polyuria, polydipsia (urinary concentrating defect), salt wasting, anemia and growth failure before kidney failure in the teens. Kidneys are normal/small (unlike PKD). Extrarenal features in syndromic forms: retinal degeneration (Senior-Løken), liver fibrosis, cerebellar defects (Joubert). Autosomal dominant tubulointerstitial kidney disease is the adult-onset, AD counterpart.'],
  ['Alport syndrome', 'Hematuria, hearing loss.'],
  ['Central diabetes insipidus', 'Would not cause kidney failure.'],
  ['Primary polydipsia', 'Creatinine would be normal.'],
  ['Medullary sponge kidney', 'Normal function, stones.'],
  ['Autosomal dominant polycystic kidney disease', 'Enlarged kidneys; hypertension; adult onset.']
 ], a:0,
 k:'Nephronophthisis: AR ciliopathy; polyuria, salt wasting, anemia, growth failure, small echogenic kidneys with corticomedullary cysts → ESRD in teens; Senior-Løken (retina).'
},
{
 id:'rn120', s:'Renal', d:'Pathology',
 q:'A 31-year-old woman is referred to a hypertension clinic because her blood pressure remains 168/104 mm Hg despite maximally dosed lisinopril, amlodipine and chlorthalidone taken daily, with pill counts and a pharmacy refill history confirming adherence. Her hypertension was discovered 14 months ago at a pre-employment physical; before that her pressures had always been normal, including during a pregnancy at age 27. She has never smoked, her body mass index is 22 kg/m², she does not use oral contraceptives, NSAIDs, decongestants, licorice or stimulants, and there is no family history of early hypertension or kidney disease. For the past 6 months she has had intermittent bifrontal headaches and a whooshing, pulse-synchronous noise in her right ear, and she describes two brief episodes of neck pain radiating to the jaw. On examination her pressures are equal in both arms, the fundi show grade 2 hypertensive changes, peripheral pulses are full and symmetric, and there is no radio-femoral delay, abdominal striae, thyromegaly or moon facies. A high-pitched systolic-diastolic bruit is audible in the right upper quadrant lateral to the umbilicus. Screening studies show no evidence of pheochromocytoma or primary aldosteronism, and her aldosterone-to-renin ratio is low because renin is markedly elevated. CT angiography of the abdomen demonstrates alternating areas of stenosis and aneurysmal dilation producing a \'string of beads\' appearance involving the mid and distal segments of the right renal artery with sparing of the ostium; the left renal artery is normal and there is no aortic atherosclerotic plaque or calcification.',
 labs:[['Blood pressure','168/104 mm Hg (ref <120/80)'],['Potassium','3.3 mEq/L (ref 3.5-5.0)'],['Bicarbonate','29 mEq/L (ref 22-28)'],['Plasma renin activity','14.2 ng/mL/h (ref 0.5-4.0)'],['Aldosterone','28 ng/dL (ref 4-31)'],['Creatinine','0.9 mg/dL (ref 0.6-1.2)'],['Plasma metanephrines','normal (ref normal)'],['TSH','1.8 µU/mL (ref 0.4-4.0)'],['LDL cholesterol','96 mg/dL (ref <130)'],['Urinalysis','no protein or blood (ref negative)']],
 ask:'What is the underlying vascular process?',
 c:[
  ['Takayasu arteritis', 'Granulomatous large-vessel vasculitis with elevated ESR.'],
  ['Pheochromocytoma', 'Episodic symptoms, high metanephrines.'],
  ['Primary aldosteronism', 'Renin would be low.'],
  ['Atherosclerosis at the renal artery ostium', 'Older smokers; proximal.'],
  ['Polyarteritis nodosa', 'Inflammatory microaneurysms, systemic symptoms.'],
  ['Fibromuscular dysplasia, a nonatherosclerotic, noninflammatory disease of medial smooth muscle and fibrous tissue causing alternating stenoses and dilations', 'Correct. Fibromuscular dysplasia: mostly young to middle-aged women; renal arteries (renovascular hypertension) and carotid/vertebral arteries (headache, pulsatile tinnitus, dissection, stroke); mid-to-distal segments (atherosclerosis affects the ostium in older patients). Renal ischemia → ↑renin → secondary hyperaldosteronism (hypokalemia). Treat with angioplasty (stent rarely needed).']
 ], a:5,
 k:'Fibromuscular dysplasia: young women, string of beads (mid/distal renal, carotid), renovascular HTN (↑renin, hypokalemia), dissection; angioplasty.'
},
{
 id:'rp123', s:'Reproductive', d:'Pharmacology',
 q:'A 29-year-old woman at 30 weeks of pregnancy has regular painful contractions every 4 minutes and cervical dilation to 2 cm. She is given betamethasone and a drug to delay delivery for 48 hours. Within 30 minutes she has tremor, palpitations, pulse 132/min, and later her glucose is 184 mg/dL and potassium 3.1 mEq/L.',
 ask:'Which drug most likely caused these effects, and why?',
 c:[
  ['Oxytocin', 'Stimulates contractions.'],
  ['A β2-adrenergic agonist (terbutaline), which relaxes the myometrium by raising cAMP but also stimulates heart rate, glycogenolysis and potassium uptake into cells', 'Correct. Tocolytics delay preterm delivery to allow steroids (fetal lung maturity) and magnesium (neuroprotection <32 weeks) to act. Terbutaline (β2 agonist): tachycardia, hyperglycemia, hypokalemia, pulmonary edema. Nifedipine (Ca²⁺ channel blocker): hypotension, headache. Indomethacin (COX inhibitor; <32 weeks): oligohydramnios, premature ductus closure. Magnesium: weak tocolytic, toxicity.'],
  ['Betamethasone alone', 'Can raise glucose but not cause tremor and hypokalemia acutely.'],
  ['Magnesium sulfate', 'Flushing, weakness, respiratory depression.'],
  ['Indomethacin, a COX inhibitor', 'Does not cause tachycardia and hyperglycemia.'],
  ['Nifedipine, a calcium channel blocker', 'Hypotension and headache.']
 ], a:1,
 k:'Tocolytics: terbutaline (β2; tachycardia, hyperglycemia, hypokalemia), nifedipine (hypotension), indomethacin (<32 wk; ductus closure, oligohydramnios); give betamethasone.'
},
{
 id:'rp124', s:'Reproductive', d:'Genetics',
 q:'A 31-year-old man and his wife have been unable to conceive for 2 years. He is otherwise healthy except for chronic sinus infections. Semen analysis shows low volume (0.8 mL), acidic pH and no sperm. Fructose is absent from the semen. Exam shows normal testes, but the vas deferens cannot be felt on either side. Testosterone, LH and FSH are normal. Testicular biopsy shows normal spermatogenesis.',
 ask:'What is the most likely genetic cause and its implication?',
 c:[
  ['Mutations in CFTR causing congenital bilateral absence of the vas deferens; sperm can be retrieved surgically for IVF, and the partner should be tested for CFTR carrier status', 'Correct. CBAVD causes obstructive azoospermia; seminal vesicles (which make fructose and alkaline fluid) are often absent too, so semen is low-volume, acidic and fructose-negative. Most men carry two CFTR mutations (often milder ones). Spermatogenesis is normal, so testicular/epididymal sperm extraction with ICSI works. Test the partner because a child could have cystic fibrosis.'],
  ['Primary ciliary dyskinesia with immotile sperm', 'Sperm would be present.'],
  ['Kallmann syndrome', 'Low LH and FSH.'],
  ['Y chromosome microdeletion causing failed spermatogenesis', 'Biopsy shows normal spermatogenesis.'],
  ['Androgen insensitivity syndrome', 'Female phenotype.'],
  ['Klinefelter syndrome (47,XXY)', 'Small testes, high FSH/LH.']
 ], a:0,
 k:'CBAVD: CFTR mutations; obstructive azoospermia, low-volume acidic fructose-negative semen, normal testes/hormones; sperm retrieval + ICSI; test partner.'
},
{
 id:'rp125', s:'Reproductive', d:'Pharmacology',
 q:'A 26-year-old woman with juvenile myoclonic epilepsy has taken a broad-spectrum anticonvulsant for 8 years. She plans to become pregnant next year. Her neurologist discusses switching medications and starting high-dose folic acid before conception. An ultrasound in a prior pregnancy of a woman on the same drug showed a lumbosacral open spinal defect.',
 ask:'Which drug and which embryologic failure are linked?',
 c:[
  ['Lamotrigine, which causes Ebstein anomaly', 'Lithium causes Ebstein anomaly.'],
  ['Carbamazepine, which has no teratogenic effects', 'Carbamazepine also raises NTD risk.'],
  ['Phenytoin, which causes neural tube defects primarily', 'Phenytoin causes fetal hydantoin syndrome (nail/digit hypoplasia, facial changes).'],
  ['Valproate, which raises the risk of neural tube defects from failure of the neural tube to close (around week 4), as well as cognitive impairment', 'Correct. Valproate is the most teratogenic anticonvulsant: neural tube defects (spina bifida; inhibits folate metabolism/histone deacetylase), cardiac defects, craniofacial changes, lower IQ and autism risk. Avoid in women of childbearing potential when possible; lamotrigine or levetiracetam are safer. Folic acid (0.4–4 mg) before conception lowers NTD risk. Elevated AFP indicates open NTDs.'],
  ['Levetiracetam, which causes limb defects', 'Considered relatively safe.'],
  ['Ethosuximide, which causes cleft lip only', 'Not the main concern.']
 ], a:3,
 k:'Valproate: highest teratogenic risk (NTDs, cardiac, ↓IQ, autism); switch to lamotrigine/levetiracetam; folic acid preconception.'
},
{
 id:'rp126', s:'Reproductive', d:'Anatomy',
 q:'A 32-year-old man has a pelvic fracture from a motorcycle crash. He cannot void and there is blood at the urethral meatus. Rectal exam shows a high-riding, boggy prostate. Retrograde urethrogram shows contrast leaking above the urogenital diaphragm.',
 ask:'Which part of the urethra is injured, and what should be avoided?',
 c:[
  ['The penile (spongy) urethra; place a Foley catheter immediately', 'Catheterization may worsen injury.'],
  ['The prostatic urethra from BPH', 'Traumatic injury.'],
  ['The bladder dome; laparotomy is unnecessary', 'Leak is above the urogenital diaphragm from the urethra.'],
  ['The bulbar urethra from a straddle injury; catheterize at once', 'Mechanism is pelvic fracture.'],
  ['The ureter at the pelvic brim', 'Would not cause blood at the meatus.'],
  ['The posterior (membranous/prostatomembranous) urethra; blind urethral catheterization should be avoided until a retrograde urethrogram is done', 'Correct. Pelvic fractures shear the membranous urethra at the urogenital diaphragm, causing a high-riding prostate and blood at the meatus; urine leaks into the retropubic space. Straddle injuries damage the anterior (bulbar) urethra, with urine tracking under Colles fascia into the scrotum, perineum and anterior abdominal wall (not thighs). Suprapubic catheter if urethral injury.']
 ], a:5,
 k:'Pelvic fracture → posterior (membranous) urethral injury: blood at meatus, high-riding prostate; RUG before catheter; straddle → anterior (bulbar).'
},
{
 id:'rp127', s:'Reproductive', d:'Pharmacology',
 q:'A 30-year-old woman with a mechanical mitral valve takes warfarin. She learns she is 10 weeks pregnant. Her cardiologist discusses switching to low-molecular-weight heparin during the first trimester because of the risk of fetal effects.',
 ask:'What fetal effect is warfarin associated with in early pregnancy, and why is heparin preferred?',
 c:[
  ['Phocomelia', 'Thalidomide.'],
  ['Renal tubular dysgenesis', 'ACE inhibitors.'],
  ['Ebstein anomaly', 'Lithium.'],
  ['Neural tube defects from folate antagonism', 'Valproate, methotrexate.'],
  ['Warfarin embryopathy (nasal hypoplasia, stippled epiphyses) from impaired vitamin K-dependent bone proteins; heparins do not cross the placenta', 'Correct. Warfarin crosses the placenta: exposure in weeks 6–12 causes embryopathy (nasal hypoplasia, chondrodysplasia punctata/stippled epiphyses), later exposure causes CNS abnormalities and fetal hemorrhage. Heparin and LMWH are large, charged molecules that do not cross the placenta. Mechanical valves are a special case where risks are weighed carefully. Direct oral anticoagulants are avoided in pregnancy.'],
  ['Discolored teeth', 'Tetracyclines.']
 ], a:4,
 k:'Warfarin embryopathy (wk 6–12): nasal hypoplasia, stippled epiphyses; later CNS/bleeding; heparin/LMWH do not cross placenta.'
},
{
 id:'rp128', s:'Reproductive', d:'Histology',
 q:'A pathologist compares two breast biopsies. In the benign one (a fibroadenoma), ducts are lined by two cell layers: inner luminal epithelial cells and an outer layer of cells positive for p63 and smooth muscle actin, surrounded by an intact basement membrane. In the second biopsy, nests of atypical cells infiltrate the stroma, and p63 staining shows no outer layer around them.',
 ask:'What is the significance of the outer layer?',
 c:[
  ['They are lymphocytes infiltrating the duct', 'Not immune cells.'],
  ['They are adipocytes', 'Not adipose.'],
  ['Myoepithelial cells contract to eject milk (under oxytocin) and their presence around glands marks a benign or in situ lesion; their absence suggests invasive carcinoma', 'Correct. Breast ducts and lobules have luminal cells (milk production, ER/PR) and myoepithelial cells (contractile, p63/SMA/calponin positive) on a basement membrane. Oxytocin acts on myoepithelial cells for milk let-down. In DCIS the myoepithelial layer is preserved; invasive carcinoma lacks it. The same principle (loss of basal cells) is used in prostate cancer.'],
  ['Their absence indicates fibrocystic change', 'Absence suggests invasion.'],
  ['They produce milk proteins under prolactin', 'Luminal cells produce milk.'],
  ['They are fibroblasts of the stroma', 'Epithelial origin with contractile proteins.']
 ], a:2,
 k:'Breast myoepithelial cells: p63/SMA+, contract for milk let-down (oxytocin); preserved in benign and DCIS, absent in invasive carcinoma.'
},
{
 id:'rp129', s:'Reproductive', d:'Microbiology',
 q:'A 3-week-old boy has a persistent runny nose with bloody discharge ("snuffles"), a rash on his palms and soles with peeling, an enlarged liver and spleen, and refuses to move his arms. Radiographs show periostitis and metaphyseal lesions of the long bones. His mother had no prenatal care. Her nontreponemal test is reactive at a high titer.',
 ask:'Which long-term findings will develop if the infant is untreated?',
 c:[
  ['Hydrops fetalis from anemia', 'Parvovirus B19.'],
  ['Periventricular calcifications and hearing loss', 'Congenital CMV.'],
  ['Cataracts and patent ductus arteriosus', 'Congenital rubella.'],
  ['Limb hypoplasia and skin scarring', 'Congenital varicella.'],
  ['Hydrocephalus and chorioretinitis with diffuse calcifications', 'Congenital toxoplasmosis.'],
  ['Notched upper incisors, interstitial keratitis and sensorineural deafness (Hutchinson triad), saber shins and saddle nose', 'Correct. Congenital syphilis (Treponema pallidum crosses the placenta at any stage): early (<2 years) rhinitis, rash on palms/soles, hepatosplenomegaly, periostitis, pseudoparalysis (Parrot). Late: Hutchinson teeth, mulberry molars, interstitial keratitis, CN VIII deafness, saber shins, saddle nose, frontal bossing. Prevent with prenatal screening and penicillin; treat infants with IV penicillin G.']
 ], a:5,
 k:'Congenital syphilis: early snuffles, palm/sole rash, periostitis; late Hutchinson teeth, interstitial keratitis, CN VIII deafness, saber shins, saddle nose; penicillin.'
},
{
 id:'rp130', s:'Reproductive', d:'Pharmacology',
 q:'A 34-year-old woman at 36 weeks with severe preeclampsia receives an IV infusion of magnesium sulfate. She has oliguria (urine output 15 mL/h). Six hours later she is drowsy, with slurred speech and a respiratory rate of 9/min. Patellar reflexes are absent.',
 labs:[['Magnesium','10.2 mg/dL (therapeutic ~5–8)'],['Creatinine','1.6 mg/dL']],
 ask:'Which treatment should be given first, and what is the mechanism?',
 c:[
  ['IV calcium gluconate, which antagonizes magnesium at the neuromuscular junction and cardiac membranes; stop the infusion', 'Correct. Magnesium is renally cleared; oliguria causes accumulation. Toxicity progresses: loss of deep tendon reflexes (first sign, monitor), respiratory depression, cardiac conduction block and arrest. Magnesium blocks presynaptic calcium channels (less ACh release) and NMDA receptors. Treat with IV calcium gluconate, stop magnesium, support breathing; dialysis if needed. Magnesium prevents eclamptic seizures and provides fetal neuroprotection <32 weeks.'],
  ['Sodium bicarbonate', 'Not indicated.'],
  ['Flumazenil', 'Not a benzodiazepine.'],
  ['Physostigmine', 'Not the antidote.'],
  ['Naloxone', 'Not an opioid.'],
  ['Increase the magnesium infusion', 'Worsens toxicity.']
 ], a:0,
 k:'Magnesium toxicity (oliguria): loss of DTRs → respiratory depression → cardiac arrest; stop infusion, IV calcium gluconate.'
},
{
 id:'rp131', s:'Reproductive', d:'Pharmacology',
 q:'A newborn has cyanosis and a large heart on chest x-ray ("box-shaped"). Echocardiogram shows the tricuspid valve leaflets displaced downward into the right ventricle, creating an "atrialized" portion of the RV, with severe tricuspid regurgitation and an atrial septal defect with right-to-left flow. The mother took a mood stabilizer throughout pregnancy for bipolar I disorder.',
 ask:'Which drug is classically associated with this defect?',
 c:[
  ['Lamotrigine', 'Possible oral clefts.'],
  ['Carbamazepine', 'NTDs, craniofacial defects.'],
  ['Phenytoin', 'Fetal hydantoin syndrome.'],
  ['Valproate', 'Neural tube defects.'],
  ['Lithium', 'Correct. First-trimester lithium exposure is linked to Ebstein anomaly (apical displacement of the tricuspid valve, atrialized RV, tricuspid regurgitation, often ASD/PFO and WPW). The absolute risk is lower than once thought; fetal echocardiography is offered. Lithium also causes neonatal hypotonia, hypothyroidism and nephrogenic DI. Clearance rises in pregnancy and falls after delivery, so levels need close monitoring.'],
  ['Isotretinoin', 'Craniofacial, cardiac outflow defects.']
 ], a:4,
 k:'Lithium in pregnancy: Ebstein anomaly (apically displaced tricuspid, atrialized RV), neonatal hypothyroidism, DI; fetal echo.'
},
{
 id:'rp132', s:'Reproductive', d:'Pathology',
 q:'A 56-year-old man has had a painful curvature of his penis to the left during erection for 8 months, making intercourse difficult. He has diabetes and Dupuytren contracture of both palms. Exam shows a firm palpable plaque on the dorsolateral shaft. He has no history of priapism. Penile ultrasound shows a dense plaque in the tunica albuginea.',
 ask:'What is the underlying process?',
 c:[
  ['Balanitis', 'Inflammation of the glans.'],
  ['Localized fibrosis of the tunica albuginea, likely from repeated microtrauma with abnormal TGF-β-driven healing, related to Dupuytren contracture', 'Correct. Peyronie disease: fibrous plaque in the tunica albuginea causing penile curvature, pain and erectile dysfunction. Associated with Dupuytren contracture (palmar fascia fibrosis), diabetes, age. Acute phase is painful; the chronic phase stabilizes. Treatment: observation, intralesional collagenase or verapamil, traction, surgery.'],
  ['Priapism with corporal fibrosis', 'No priapism.'],
  ['Congenital chordee', 'Present from birth with hypospadias.'],
  ['Squamous cell carcinoma of the penis', 'Would be a skin lesion; HPV-related.'],
  ['Penile fracture', 'Sudden pain, swelling and a snap.']
 ], a:1,
 k:'Peyronie disease: fibrous plaque in tunica albuginea → painful curvature, ED; linked to Dupuytren, diabetes; collagenase, surgery.'
},
{
 id:'rs113', s:'Respiratory', d:'Microbiology',
 q:'A 63-year-old man with a body mass index of 36 kg/m², type 2 diabetes with a hemoglobin A1c of 8.6% and hypertension presents on day 8 of an illness that began with fever, dry cough, myalgia and a complete loss of the senses of smell and taste in the absence of nasal obstruction or rhinorrhea. For the past 3 days he has had progressive exertional dyspnea and now breathlessness at rest. Examination shows a temperature of 38.3°C, a respiratory rate of 30/min, an oxygen saturation of 88% on room air falling to 80% on walking a few steps despite appearing less distressed than this would suggest, and fine bibasilar and axillary crackles with no wheeze, no rub and no murmur; the jugular venous pressure is normal and there is no leg swelling. Chest CT shows bilateral, multifocal, peripheral and subpleural ground-glass opacities with a lower lobe predominance, some with superimposed interlobular septal thickening producing a crazy-paving pattern, and no pleural effusion, no cavitation and no lymphadenopathy. Laboratory studies show a lymphocyte count of 600/mm³, a C-reactive protein of 148 mg/L, a ferritin of 1,240 ng/mL, a D-dimer of 2,800 ng/mL and a lactate dehydrogenase of 520 U/L. A nasopharyngeal swab nucleic acid amplification test detects an enveloped, positive-sense single-stranded RNA virus with a nucleocapsid of helical symmetry and a club-shaped surface glycoprotein. Published autopsy series of fatal cases describe diffuse alveolar damage with hyaline membrane formation, type II pneumocyte hyperplasia, capillary microthrombi and endothelial injury with marked intussusceptive angiogenesis.',
 labs:[['Day of illness','8'],['Oxygen saturation','88% at rest, 80% on exertion'],['Lymphocyte count','600/mm³'],['C-reactive protein','148 mg/L'],['Ferritin','1,240 ng/mL'],['D-dimer','2,800 ng/mL'],['Lactate dehydrogenase','520 U/L'],['Chest CT','Peripheral ground-glass, crazy paving'],['Virus genome','Positive-sense single-stranded RNA'],['Autopsy findings','Diffuse alveolar damage, microthrombi']],
 ask:'Which host molecule does the virus use to enter cells?',
 c:[
  ['ICAM-1', 'Rhinovirus.'],
  ['CD21 (CR2)', 'Used by EBV.'],
  ['Sialic acid residues via hemagglutinin', 'Influenza.'],
  ['Angiotensin-converting enzyme 2 (ACE2), bound by the viral spike protein and primed by the host protease TMPRSS2', 'Correct. SARS-CoV-2 (coronavirus, +ssRNA, enveloped) spike protein binds ACE2 on respiratory epithelium (type II pneumocytes, nasal cells), heart, gut, kidney and endothelium; TMPRSS2 cleaves spike for fusion. Severe disease: ARDS (diffuse alveolar damage), hypercoagulability (microthrombi, VTE), cytokine release. Risk factors: age, obesity, diabetes, immunosuppression. Anosmia from infection of olfactory support cells. mRNA vaccines encode spike.'],
  ['The acetylcholine receptor', 'Used by rabies virus.'],
  ['CD4 with CCR5', 'Used by HIV.']
 ], a:3,
 k:'SARS-CoV-2: +ssRNA coronavirus; spike binds ACE2, TMPRSS2 priming; ARDS, microthrombi, anosmia; risk age, obesity, diabetes.'
},
{
 id:'rs114', s:'Respiratory', d:'Histology',
 q:'A 41-year-old man has had progressive exertional dyspnea and a mild cough for 8 months. He is a former smoker. Oxygen saturation falls from 94% at rest to 86% with walking. Chest CT shows bilateral ground-glass opacities with thickened interlobular septa in a geographic "crazy-paving" pattern. Bronchoalveolar lavage returns milky, opaque fluid. Biopsy shows alveoli filled with granular, eosinophilic material that stains strongly with periodic acid–Schiff, with preserved alveolar walls and little inflammation. Serum antibodies against granulocyte-macrophage colony-stimulating factor (GM-CSF) are high.',
 ask:'Which mechanism explains the alveolar material?',
 c:[
  ['Collagen deposits in alveolar walls', 'That is pulmonary fibrosis; walls are preserved here.'],
  ['Type II pneumocytes are absent, so no surfactant is made', 'Surfactant accumulates, not lacking.'],
  ['Autoantibodies block GM-CSF signaling, so alveolar macrophages cannot mature and clear surfactant, which accumulates in the alveoli', 'Correct. Pulmonary alveolar proteinosis: most cases are autoimmune anti-GM-CSF antibodies; GM-CSF is needed for alveolar macrophage maturation and surfactant catabolism. Surfactant (made by type II pneumocytes) builds up as PAS-positive lipoproteinaceous material, causing a diffusion defect (low DLCO) and hypoxemia. Secondary forms occur with silica, hematologic cancers; congenital forms with surfactant protein or GM-CSF receptor mutations. Treat with whole-lung lavage or inhaled GM-CSF; infection risk (Nocardia) is increased.'],
  ['Amyloid fibrils deposit in alveolar septa', 'Congo red positive, not milky lavage.'],
  ['Hyaline membranes form after diffuse alveolar damage', 'ARDS causes inflammation and acute illness.'],
  ['Neutrophil elastase destroys alveolar walls', 'Emphysema.']
 ], a:2,
 k:'Pulmonary alveolar proteinosis: anti-GM-CSF antibodies → macrophages can\'t clear surfactant; PAS+ material, crazy-paving CT, milky lavage; whole-lung lavage, inhaled GM-CSF.'
},
{
 id:'rs115', s:'Respiratory', d:'Pharmacology',
 q:'A 25-year-old woman with moderate persistent asthma was started 2 months ago on a medium-dose inhaled corticosteroid delivered by a pressurized metered-dose inhaler, taken twice daily without a spacer and without any mouth care afterwards; she was shown the technique once and uses a high-velocity actuation with the device held at the lips. Her asthma control has improved markedly, with night waking falling from four times a week to none, rescue inhaler use from daily to twice a month, and her peak flow rising from 72% to 94% of personal best. Over the past 3 weeks, however, she has developed a sore mouth with a burning sensation on eating acidic foods, an altered taste, and a hoarse, breathy voice that is worse at the end of the day and has forced her to cancel a presentation. Examination shows several discrete and confluent white, curd-like plaques on the dorsum and lateral borders of the tongue, the buccal mucosa and the soft palate, which scrape off with a tongue depressor leaving a punctate erythematous, slightly bleeding base, with angular cheilitis; there is no pharyngeal exudate, no ulceration and no cervical lymphadenopathy, and flexible laryngoscopy shows bilateral bowing of the vocal folds with mild erythema and no plaque, nodule or mass. A potassium hydroxide preparation of a scraping shows budding yeasts with pseudohyphae. She is not pregnant, is not diabetic with a hemoglobin A1c of 5.2%, takes no antibiotic and no systemic corticosteroid, does not smoke, does not wear dentures, and HIV testing is negative with a normal total lymphocyte count and normal immunoglobulins.',
 labs:[['Inhaled corticosteroid duration','2 months'],['Spacer used','No'],['Mouth rinsing after dosing','No'],['Oral plaques','Scrape off leaving erythematous base'],['Potassium hydroxide preparation','Budding yeast with pseudohyphae'],['Laryngoscopy','Vocal fold bowing, no mass'],['Hemoglobin A1c','5.2%'],['HIV testing','Negative'],['Systemic corticosteroid or antibiotic','None'],['Asthma control','Markedly improved']],
 ask:'How can this side effect best be prevented?',
 c:[
  ['Increase the dose to suppress the yeast', 'Worsens thrush.'],
  ['Add a leukotriene antagonist to treat the thrush', 'Does not treat candidiasis.'],
  ['Switch to oral prednisone', 'More systemic side effects.'],
  ['Take oral fluconazole prophylaxis daily', 'Not needed; local measures work.'],
  ['Stop inhaled steroids and use albuterol alone', 'Loses asthma control.'],
  ['Use a spacer and rinse the mouth and spit after each dose to reduce steroid deposition in the oropharynx', 'Correct. Inhaled corticosteroids (budesonide, fluticasone) reduce airway inflammation by inhibiting NF-κB-driven cytokine transcription; they are the cornerstone of persistent asthma control. Local side effects: oropharyngeal candidiasis and dysphonia from oropharyngeal deposition. Prevent with spacers and mouth rinsing. Treat thrush with nystatin or clotrimazole. Systemic effects (adrenal suppression, bone loss) are uncommon at usual doses.']
 ], a:5,
 k:'ICS: inhibit NF-κB inflammatory transcription; thrush and dysphonia from oropharyngeal deposition → spacer + rinse; nystatin/clotrimazole.'
},
{
 id:'rs116', s:'Respiratory', d:'Physiology',
 q:'In a classic lung physiology experiment, an excised lung is inflated and deflated with air, and then with saline. Volume is plotted against transpulmonary pressure. With air, the inflation and deflation curves are separated (the deflation curve lies above), and higher pressure is needed to inflate. With saline, the curves overlap and the lung inflates at much lower pressures.',
 ex:[{t:'line',title:'Pressure-volume curves of an excised lung',x:{label:'Transpulmonary pressure (cm H₂O)',min:0,max:30,step:5},y:{label:'Lung volume (% of max)',min:0,max:100},series:[{name:'Air, inflation',pts:[[0,0],[8,5],[12,25],[16,60],[22,85],[28,98]]},{name:'Air, deflation',pts:[[28,98],[20,94],[14,88],[10,78],[6,55],[2,20],[0,8]],dash:true},{name:'Saline',pts:[[0,0],[3,40],[6,75],[9,92],[12,100]]}]}],
 ask:'What explains the differences between the air and saline curves?',
 c:[
  ['Saline increases surface tension', 'It removes the air-liquid interface.'],
  ['Hysteresis is caused by elastin only', 'Mainly surfactant/surface tension.'],
  ['With air, surface tension at the air-liquid interface resists inflation; surfactant behavior differs between inflation and deflation (hysteresis); saline removes the interface and its surface tension', 'Correct. Much of lung elastic recoil comes from surface tension. Saline-filled lungs have no air-liquid interface, so they are more compliant. Hysteresis (different inflation and deflation paths) comes from surfactant (DPPC) spreading and compressing at the interface. Surfactant lowers surface tension, especially at small volumes, preventing alveolar collapse (Laplace). Compliance = ΔV/ΔP (slope); emphysema raises it, fibrosis and RDS lower it.'],
  ['The deflation curve lies below the inflation curve', 'It lies above.'],
  ['Surfactant increases surface tension at low volumes', 'It lowers surface tension.'],
  ['Air-filled lungs are more compliant than saline-filled lungs', 'Saline-filled lungs are more compliant.']
 ], a:2,
 k:'Lung P-V curves: surface tension causes much of recoil; saline removes interface (↑compliance); hysteresis from surfactant; compliance = ΔV/ΔP.'
},
{
 id:'rs117', s:'Respiratory', d:'Pathology',
 q:'A full-term boy is delivered vaginally at 39 weeks to a 27-year-old woman whose only antenatal abnormality was polyhydramnios noted at 32 weeks, for which no cause was identified because she missed her follow-up scan. At delivery he makes respiratory effort but is immediately and severely distressed, with grunting, marked intercostal and subcostal retraction, nasal flaring, a respiratory rate of 80/min and central cyanosis; Apgar scores are 4 and 5. The abdomen is strikingly sunken and scaphoid rather than rounded. Auscultation reveals absent breath sounds over the left hemithorax with audible peristaltic bowel sounds in their place, and the heart sounds are best heard in the right axilla. Preductal oxygen saturation is 72% and postductal saturation is 58%, a gradient of 14 points, despite 100% oxygen delivered by mask, and he becomes progressively more distended and more hypoxemic during the first minutes of bag-mask ventilation, which is stopped in favour of immediate intubation and nasogastric decompression. Chest radiography shows multiple gas-filled bowel loops filling the left hemithorax with the stomach bubble above the diaphragm, marked shift of the mediastinum and heart to the right, a small right lung and no visible left lung aeration, with a paucity of bowel gas in the abdomen and the nasogastric tube tip curling in the left chest. Arterial blood gas shows a pH of 7.11, a PaCO2 of 68 mm Hg and a PaO2 of 34 mm Hg, and echocardiography shows suprasystemic right ventricular pressure with right-to-left shunting across a patent ductus arteriosus and a structurally normal heart.',
 labs:[['Abdomen','Scaphoid'],['Breath sounds, left','Absent; bowel sounds present'],['Heart sounds','Shifted to right axilla'],['Preductal saturation','72%'],['Postductal saturation','58%'],['Arterial pH','7.11'],['PaCO2','68 mm Hg'],['PaO2','34 mm Hg'],['Chest radiograph','Bowel loops in left hemithorax'],['Echocardiography','Suprasystemic right ventricular pressure']],
 ask:'What is the main cause of the infant\'s respiratory failure?',
 c:[
  ['Congenital pulmonary airway malformation', 'Cystic lung mass, not bowel.'],
  ['Pulmonary hypoplasia and pulmonary hypertension from abdominal contents compressing the developing lung, through a posterolateral diaphragmatic defect', 'Correct. Congenital diaphragmatic hernia: most often left posterolateral (Bochdalek), from failure of pleuroperitoneal membrane closure. Herniated bowel compresses the lung during development, causing pulmonary hypoplasia (both sides, worse ipsilateral) and pulmonary hypertension. Scaphoid abdomen, bowel sounds in chest. Avoid bag-mask ventilation (inflates bowel); intubate and decompress. Anterior Morgagni hernias are smaller.'],
  ['Pneumothorax only', 'Bowel loops in the chest.'],
  ['Meconium aspiration', 'No meconium.'],
  ['Tracheoesophageal fistula', 'Choking with feeds; gastric air pattern.'],
  ['Surfactant deficiency from prematurity', 'Term infant.']
 ], a:1,
 k:'CDH: left posterolateral Bochdalek (pleuroperitoneal membrane), scaphoid abdomen, bowel in chest → pulmonary hypoplasia + pulmonary hypertension; avoid bag-mask.'
},
{
 id:'rs118', s:'Respiratory', d:'Microbiology',
 q:'A 54-year-old man with a 25-year history of heavy alcohol use was found unconscious on his kitchen floor 2 weeks ago after a prolonged drinking session, having apparently lain there for several hours; he vomited at some point during the episode. He now presents with 10 days of fever to 38.7°C, drenching night sweats, 5 kg of weight loss, pleuritic right-sided chest pain and a cough productive of large volumes of thick sputum which he and his family describe as foul-smelling and putrid. Examination shows poor dentition with severe periodontal disease, multiple carious and mobile teeth and gingival suppuration, a temperature of 38.5°C, early finger clubbing, and bronchial breathing with coarse crackles and amphoric breath sounds over the right upper posterior chest; there is no rash, no murmur and no focal neurologic deficit. He has no history of tuberculosis exposure, has not travelled, has no known malignancy and has not been hospitalized. Laboratory studies show a white cell count of 18,600/mm³ with 86% neutrophils and toxic granulation, a hemoglobin of 10.2 g/dL, an albumin of 2.6 g/dL and a C-reactive protein of 180 mg/L; HIV testing is negative. Chest radiography shows a 6 cm thick-walled cavity with a shaggy inner margin and a prominent air-fluid level in the posterior segment of the right upper lobe, with surrounding consolidation and no pleural effusion, and CT confirms a single cavity in that segment without endobronchial obstruction or mass. Three induced sputum acid-fast smears and a nucleic acid amplification test for Mycobacterium tuberculosis are negative, and routine sputum culture grows mixed normal flora.',
 labs:[['White blood cells','18,600/mm³ (86% neutrophils)'],['C-reactive protein','180 mg/L'],['Albumin','2.6 g/dL'],['Sputum','Foul-smelling, putrid'],['Dentition','Severe periodontal disease'],['Cavity site','Posterior segment, right upper lobe'],['Cavity features','Thick-walled, air-fluid level'],['Acid-fast smears ×3','Negative'],['Tuberculosis nucleic acid test','Negative'],['HIV','Negative']],
 ask:'Which organisms are most likely, and which treatment is appropriate?',
 c:[
  ['Mycobacterium tuberculosis; four-drug therapy', 'Foul sputum and aspiration risk point to anaerobes; TB still considered.'],
  ['Streptococcus pneumoniae; azithromycin alone', 'Lobar pneumonia, not putrid abscess.'],
  ['Legionella; doxycycline', 'Not cavitary abscess with foul sputum.'],
  ['Pseudomonas; ciprofloxacin', 'Not typical.'],
  ['Mixed oral anaerobes (Peptostreptococcus, Prevotella, Bacteroides, Fusobacterium) from aspiration; treat with ampicillin-sulbactam or clindamycin', 'Correct. Aspiration while unconscious (alcohol, seizures, sedation, dysphagia) delivers oral flora to dependent lung segments: posterior segments of upper lobes and superior segments of lower lobes when supine; right lower lobe when upright (right bronchus is wider and more vertical). Lung abscess with air-fluid level and foul sputum. Treat with ampicillin-sulbactam, amoxicillin-clavulanate or clindamycin.'],
  ['Aspergillus; voriconazole', 'Fungus ball in pre-existing cavity.']
 ], a:4,
 k:'Aspiration lung abscess: oral anaerobes, dependent segments (posterior upper/superior lower lobes supine; RLL upright), foul sputum, air-fluid level; ampicillin-sulbactam or clindamycin.'
},
{
 id:'rs119', s:'Respiratory', d:'Pathology',
 q:'A 58-year-old woman who has never smoked undergoes a CT of the abdomen for right upper quadrant pain, and the lung bases captured on the study show a nodule in the periphery of the left lower lobe. A dedicated thin-section chest CT shows a solitary, well-circumscribed, smoothly marginated 2.0 cm nodule abutting the pleura, with no spiculation, no pleural tag, no cavitation, no satellite nodules, no lymphadenopathy and no effusion. Within the lesion there are several coarse, lobulated clumps of calcification producing a popcorn configuration, and discrete regions with attenuation values between −40 and −120 Hounsfield units, consistent with macroscopic fat. A CT performed 3 years earlier for an unrelated indication, retrieved and compared directly, shows the same lesion at the same site measuring 1.9 cm with identical internal features, giving a calculated volume doubling time of more than 1,000 days. She has no cough, no hemoptysis, no weight loss, no fever and no night sweats, and examination, spirometry and routine laboratory studies are normal; she has no history of malignancy, no tuberculosis exposure, no travel to an endemic mycosis region and no occupational dust exposure. Because she wished for a definitive answer, a CT-guided core biopsy was performed, showing irregular islands and nodules of mature hyaline cartilage with lacunar chondrocytes, interspersed with mature adipose tissue, bundles of bland smooth muscle, myxoid connective tissue and scattered clefts lined by ciliated pseudostratified respiratory epithelium entrapped within the lesion; there is no cytologic atypia, no mitotic activity, no necrosis and no invasion of adjacent lung.',
 labs:[['Nodule size now','2.0 cm'],['Nodule size 3 years ago','1.9 cm'],['Volume doubling time','>1,000 days'],['Margins','Smooth, well circumscribed'],['Calcification','Coarse, popcorn'],['Internal attenuation','−40 to −120 Hounsfield units (fat)'],['Lymphadenopathy','None'],['Smoking history','Never'],['Biopsy','Cartilage, fat, smooth muscle, respiratory clefts'],['Cytologic atypia','Absent']],
 ask:'What is the most likely diagnosis?',
 c:[
  ['Pulmonary sequestration', 'Lung tissue with systemic arterial supply.'],
  ['Bronchial carcinoid tumor', 'Usually central, neuroendocrine cells.'],
  ['Metastatic chondrosarcoma', 'Malignant, multiple, growing.'],
  ['Pulmonary hamartoma, the most common benign lung tumor, composed of disorganized mature tissues native to the lung', 'Correct. Pulmonary hamartoma (actually a benign mesenchymal neoplasm): cartilage, fat, smooth muscle and entrapped respiratory epithelium. CT shows popcorn calcification and fat, with stability over years (≥2 years stable suggests benign). Usually peripheral, asymptomatic. Contrast: granuloma (central or laminated calcification), carcinoid (central, young, neuroendocrine), adenocarcinoma (spiculated, growing).'],
  ['Lung adenocarcinoma', 'Would grow and lack cartilage/fat.'],
  ['Healed tuberculous granuloma', 'Caseating granuloma with central calcification.']
 ], a:3,
 k:'Pulmonary hamartoma: most common benign lung tumor; cartilage, fat, smooth muscle; popcorn calcification, fat on CT, stable for years.'
},
{
 id:'rs120', s:'Respiratory', d:'Pharmacology',
 q:'A 67-year-old man with benign prostatic hyperplasia, for which he takes no medication, and hypertension controlled on amlodipine develops nasal congestion with a head cold and buys an over-the-counter oral decongestant that he must request from the pharmacist because it is kept behind the counter and its sale is logged, owing to its use as a precursor in the illicit manufacture of methamphetamine. He takes two tablets, double the recommended dose, twice on the first day. The following morning he has been unable to pass urine for 14 hours despite a strong urge, with severe suprapubic pain and restlessness. For 2 years he has had hesitancy, a weak intermittent stream, terminal dribbling, a sensation of incomplete emptying and nocturia twice nightly, with an International Prostate Symptom Score of 18. Examination shows a distressed man with a pulse of 104/min, a blood pressure of 172/98 mm Hg compared with a usual reading of 138/84, a tender dull suprapubic mass palpable to the umbilicus, and a smoothly enlarged non-tender prostate of approximately 60 g on digital rectal examination with no nodule or induration. Bladder scan shows a residual volume of 920 mL, and catheterization drains 900 mL with immediate relief. He takes no anticholinergic, no opioid, no tricyclic antidepressant and no monoamine oxidase inhibitor, has no constipation or fecal impaction, no history of urethral stricture or instrumentation, no perineal sensory loss and a normal neurologic examination; urinalysis shows no infection and the creatinine is 1.4 mg/dL, up from 1.0 mg/dL.',
 labs:[['Post-void residual volume','920 mL'],['Volume drained at catheterization','900 mL'],['Blood pressure','172/98 mm Hg (usual 138/84)'],['Pulse','104/min'],['Prostate size','About 60 g, smooth'],['International Prostate Symptom Score','18'],['Urinalysis','No infection'],['Creatinine','1.4 mg/dL (was 1.0)'],['Anticholinergic or opioid use','None'],['Neurologic examination','Normal']],
 ask:'How does the drug cause urinary retention?',
 c:[
  ['It releases norepinephrine and stimulates α1 receptors, contracting smooth muscle in the bladder neck and prostate', 'Correct. Pseudoephedrine is a mixed (mostly indirect) sympathomimetic: α1 vasoconstriction decongests nasal mucosa but raises BP and contracts bladder neck/prostate smooth muscle (retention in BPH); β effects cause tachycardia, insomnia. Avoid in uncontrolled hypertension, BPH, MAOI use. Topical oxymetazoline causes rebound congestion (rhinitis medicamentosa) with prolonged use.'],
  ['It blocks α1 receptors', 'That would relieve retention.'],
  ['It blocks muscarinic receptors on the detrusor', 'Antihistamines with anticholinergic effects do this; pseudoephedrine is α-adrenergic.'],
  ['It inhibits 5α-reductase', 'That shrinks the prostate.'],
  ['It is a β2 agonist that relaxes the detrusor', 'Not its main action.'],
  ['It causes urethral stricture', 'Not a drug effect.']
 ], a:0,
 k:'Pseudoephedrine: indirect/mixed sympathomimetic; α1 → decongestion, HTN, urinary retention in BPH; avoid with MAOIs; oxymetazoline rebound congestion.'
},
{
 id:'sk71', s:'Skin', d:'Microbiology',
 q:'A 34-year-old woman comes to clinic 10 days after returning from a week on the Caribbean coast, where she walked barefoot on the beach and lay on the sand without a towel. Four days after returning she noticed intense itching on the sole of the right foot, worse at night, and then a red raised line appeared. Examination shows a 1- to 3-mm wide, erythematous, serpiginous, slightly elevated track with a vesicular leading edge, curving over the plantar arch and onto the medial border of the foot, with excoriations and a second shorter track on the dorsum of the great toe. Her partner has photographs taken on three consecutive days showing that the track has advanced about 1.5 cm over that time. She has no fever, cough, wheeze, abdominal pain or diarrhea, and no rash elsewhere. There is no local warmth, fluctuance or lymphangitis, and the foot is not swollen. A complete blood count shows mild eosinophilia, and stool examination for ova and parasites is negative on two specimens. She has already tried a topical antifungal cream and an antibiotic ointment without effect, and asks what is moving under her skin and whether it can spread to her lungs.',
 labs:[['White blood cells','8,900/mm³'],['Eosinophils','720/µL'],['Stool ova and parasites','Negative ×2'],['Track advance','About 1.5 cm in 3 days'],['Fever','Absent'],['Chest radiograph','Not indicated'],['Skin findings','Serpiginous track with vesicular leading edge'],['Response to topical antifungal','None'],['Travel','Caribbean beach, barefoot'],['Total IgE','Mildly elevated']],
 ask:'Which organism and treatment are most appropriate?',
 c:[
  ['Animal hookworm larvae (Ancylostoma braziliense) that cannot penetrate beyond the epidermis in humans; treat with ivermectin or albendazole', 'Correct. Cutaneous larva migrans: dog/cat hookworm larvae penetrate skin from contaminated sand or soil and wander in the epidermis, producing creeping serpiginous tracks. Humans are dead-end hosts; it is self-limited but treated with single-dose ivermectin or albendazole. Ivermectin opens glutamate-gated chloride channels in parasite nerve/muscle cells. Contrast: Strongyloides larva currens (rapid, perianal), human hookworms (pulmonary migration, iron deficiency anemia).'],
  ['Scabies mites; permethrin', 'Burrows in finger webs, wrists.'],
  ['Schistosoma cercariae; praziquantel', 'Swimmer itch from fresh water, papules.'],
  ['Onchocerca volvulus; ivermectin', 'River blindness, nodules.'],
  ['Dermatophyte; terbinafine', 'Annular scaly lesions, not moving tracks.'],
  ['Sporothrix; itraconazole', 'Ascending nodules after thorn prick.']
 ], a:0,
 k:'Cutaneous larva migrans: animal hookworm (Ancylostoma braziliense) from sand, serpiginous migrating track; ivermectin or albendazole.'
},
{
 id:'sk72', s:'Skin', d:'Pathology',
 q:'A 68-year-old man with Parkinson disease comes to the clinic because of itchy, flaky skin on his face and scalp for several months. It worsens in winter and when he is stressed. On examination, there are ill-defined pink patches with greasy, yellowish scale on the scalp, eyebrows, nasolabial folds, behind the ears and on the central chest. There are no vesicles, pustules, nail changes or plaques on the elbows and knees. A potassium hydroxide preparation of the scale shows a few round yeast cells. His HIV test is negative.',
 ask:'Which statement about his condition is most accurate?',
 c:[
  ['It is tinea versicolor, with hypopigmented macules on the trunk', 'Tinea versicolor causes fine scaly macules on the trunk, not greasy facial scale.'],
  ['It is allergic contact dermatitis from his shampoo', 'Contact dermatitis follows the exposure pattern and often has vesicles.'],
  ['It is rosacea, treated with oral doxycycline', 'Rosacea causes flushing and papules on the central face without greasy scale on the scalp and chest.'],
  ['It is psoriasis, which needs a biologic', 'Psoriasis causes thick, well-demarcated silvery plaques on extensor surfaces, often with nail pitting.'],
  ['It is a dermatophyte infection that needs oral terbinafine', 'Dermatophytes form annular scaly plaques with hyphae on KOH, not yeast in sebum-rich areas.'],
  ['It is riboflavin deficiency, which explains all his findings', 'B2 deficiency can cause a seborrheic-like rash, but with cheilosis and glossitis; his diet and findings point to seborrheic dermatitis.'],
  ['It is seborrheic dermatitis, an inflammatory reaction in sebum-rich areas linked to Malassezia yeast; it is more common and severe in Parkinson disease and HIV, and responds to topical antifungals such as ketoconazole and mild topical steroids', 'Correct. Seborrheic dermatitis affects areas with many sebaceous glands (scalp, eyebrows, nasolabial folds, ears, central chest) with greasy yellow scale on red patches. An abnormal inflammatory response to Malassezia, which uses sebum lipids, is involved. It is the cause of dandruff in adults and "cradle cap" in infants. It is more common and severe in Parkinson disease and other neurologic disorders and in HIV. Treatment is ketoconazole or selenium sulfide shampoo and cream and short courses of low-potency steroids.']
 ], a:6,
 k:'Seborrheic dermatitis: greasy yellow scale in sebum-rich areas (scalp, brows, nasolabial, ears, chest); Malassezia; worse in Parkinson disease and HIV; ketoconazole, mild steroids.'
},
{
 id:'sk73', s:'Skin', d:'Pathology',
 q:'A 52-year-old man comes to clinic because of an intensely itchy eruption on the wrists and ankles for 3 months that has not responded to emollients or over-the-counter hydrocortisone. Examination shows about 30 flat-topped, shiny, violaceous, polygonal papules 2 to 6 mm across clustered on the flexor wrists, the dorsa of both ankles and the lumbar back; a hand lens shows fine, lacy white lines crossing the surface of the larger papules. New papules have appeared in two linear rows along scratch marks on the forearm. The buccal mucosa shows symmetric lacy white reticulated streaks and a small erosion on the left, and the nails of both thumbs show longitudinal ridging with early scarring at the cuticle. He received a blood transfusion after a motorcycle crash in 1985, drinks two beers most evenings and takes no regular medication; he has never used an antihypertensive or an antimalarial. A punch biopsy shows hyperkeratosis without parakeratosis, wedge-shaped hypergranulosis, a dense band-like lymphocytic infiltrate hugging the dermal-epidermal junction with vacuolar degeneration of the basal layer, sawtooth rete ridges and scattered colloid bodies. He asks why his mouth is involved and what blood test his skin findings call for.',
 labs:[['Papules','Flat-topped, violaceous, polygonal'],['Surface markings','Lacy white striae'],['Koebner phenomenon','Present along scratch marks'],['Oral mucosa','Lacy white reticulated streaks'],['Nails','Longitudinal ridging, early pterygium'],['Biopsy','Band-like infiltrate, sawtooth rete, colloid bodies'],['Parakeratosis','Absent'],['Transfusion history','1985'],['ALT','78 U/L'],['Medication review','No culprit drug']],
 ask:'Which test should be done because of his skin findings?',
 c:[
  ['Antinuclear antibodies', 'Screens for lupus.'],
  ['HIV viral load', 'Not the classic association.'],
  ['Hepatitis C antibody testing', 'Correct. Lichen planus: the 6 Ps (pruritic, purple, polygonal, planar papules and plaques), Wickham striae, oral lacy white lesions, Koebner phenomenon. Histology: band-like CD8 T-cell infiltrate at the junction, sawtooth rete ridges, Civatte bodies, hypergranulosis. Associated with hepatitis C. Erosive oral lichen planus slightly increases squamous cell carcinoma risk. Treat with topical steroids.'],
  ['Anti-desmoglein antibodies', 'Used for pemphigus.'],
  ['Thyroid peroxidase antibodies', 'Not associated.'],
  ['Serum zinc', 'Used for acrodermatitis enteropathica.']
 ], a:2,
 k:'Lichen planus: 6 Ps, Wickham striae, oral lacy lesions, Koebner; band-like infiltrate, sawtooth rete, Civatte bodies; test for hepatitis C.'
},
{
 id:'sk74', s:'Skin', d:'Microbiology',
 q:'A 7-year-old girl is brought by her mother because of 3 weeks of scalp itching that is worst at night and keeps her awake. Four classmates have had the same problem and the school nurse sent a letter home. Her mother has tried an antidandruff shampoo and tea tree oil without improvement. Examination shows numerous 0.5-mm white-gray oval specks cemented to hair shafts, most densely behind both ears and at the nape of the neck, the majority within 5 mm of the scalp surface; they cannot be flicked off with a fingernail and do not slide along the hair, unlike the loose scale seen in dandruff. Two live six-legged insects are recovered by wet combing with a fine-toothed comb over a white towel. The scalp shows excoriations with scattered small crusts, and there are tender, mobile posterior cervical and occipital lymph nodes. There is no fluctuance, no spreading erythema and no fever. Her younger brother has no symptoms but has not been examined, and her mother asks whether the whole family must be treated, whether bedding and soft toys must be discarded, and whether the child must stay home from school.',
 labs:[['Temperature','36.8°C'],['Nits','Cemented to hair shafts, within 5 mm of scalp'],['Live lice recovered','Two by wet combing'],['Scalp','Excoriations with crusts'],['Lymph nodes','Posterior cervical and occipital, tender'],['Response to antidandruff shampoo','None'],['Fungal culture','Not indicated'],['Household contacts','Brother not yet examined'],['School','Outbreak letter issued'],['Duration','3 weeks']],
 ask:'Which statement about this condition and its treatment is correct?',
 c:[
  ['The child should shave her head', 'Not necessary.'],
  ['Oral antibiotics are first-line', 'Topical pediculicides.'],
  ['Head lice transmit epidemic typhus', 'Body lice transmit typhus.'],
  ['Lice are caused by poor hygiene only', 'Any child can get lice.'],
  ['Nits are dandruff flakes from seborrheic dermatitis', 'Dandruff brushes off easily.'],
  ['Head lice (Pediculus humanus capitis) glue eggs (nits) to hair shafts; topical permethrin kills lice by blocking sodium channels in their nerves, with repeat treatment in 7–10 days', 'Correct. Head lice spread by head-to-head contact; nits are cemented near the scalp. Permethrin (Na⁺ channel → paralysis) is first-line; resistance occurs, so alternatives include ivermectin lotion, spinosad and malathion. Repeat to kill newly hatched lice; comb out nits. Body lice live in clothing and transmit Bartonella quintana, Rickettsia prowazekii and Borrelia recurrentis; pubic lice (Phthirus pubis) are sexually transmitted.']
 ], a:5,
 k:'Head lice: nits glued to hair; permethrin (Na⁺ channel), repeat in 7–10 days; body lice transmit Bartonella quintana, R. prowazekii, B. recurrentis.'
},
{
 id:'sk75', s:'Skin', d:'Microbiology',
 q:'A 45-year-old man on day 12 of induction chemotherapy for acute myeloid leukemia has a temperature of 39.6°C and an absolute neutrophil count of 80/mm³. He was started on an antipseudomonal beta-lactam 6 hours earlier. His nurse reports a new lesion on the left thigh that began that morning as a painless red macule about 1 cm across; by evening it has developed a tense hemorrhagic bulla, and by the following morning the bulla has sloughed to leave a 3-cm ulcer with a black necrotic center and a surrounding rim of erythema. Two further similar lesions appear in the gluteal cleft and right axilla over the next 12 hours. The lesions are notably painless. He is hypotensive at 88/52 mm Hg with a pulse of 122/min and requires fluids and norepinephrine. Both aerobic blood culture bottles turn positive at 11 hours, growing an oxidase-positive, non-lactose-fermenting gram-negative rod that produces a blue-green pigment on agar and has a grape-like odor; the isolate is later reported as susceptible to cefepime. Punch biopsy of a lesion edge shows bacterial invasion of the walls of small dermal vessels with thrombosis and surrounding necrosis, with few inflammatory cells. The team is asked to explain the lesion. His family asks why a skin ulcer appeared so quickly and whether the antibiotic started that morning will be enough, given how low his white cell count remains.',
 labs:[['Absolute neutrophil count','80/mm³'],['Temperature','39.6°C'],['Blood pressure','88/52 mm Hg'],['Blood cultures','Oxidase-positive gram-negative rod'],['Pigment','Blue-green (pyocyanin)'],['Lactose fermentation','None'],['Biopsy','Vascular invasion, thrombosis, necrosis'],['Inflammatory cells in lesion','Few'],['Platelets','24,000/mm³'],['Lactate','3.8 mmol/L']],
 ask:'Which organism and mechanism explain the skin lesion?',
 c:[
  ['Vibrio vulnificus from seawater', 'Linked to raw oysters or seawater wounds in liver disease; oxidase positive but no blue-green pigment.'],
  ['Rickettsia rickettsii causing vasculitis', 'Tick-borne; does not grow in routine culture.'],
  ['Aspergillus causing angioinvasive infection', 'A fungus; blood cultures usually negative.'],
  ['Pseudomonas aeruginosa invading the walls of small vessels, causing vasculitis, thrombosis and necrosis (ecthyma gangrenosum)', 'Correct. Ecthyma gangrenosum: necrotic skin lesions from Pseudomonas bacteremia in neutropenic patients; bacteria invade the media and adventitia of vessels (perivascular invasion) with exotoxin A (ADP-ribosylates EF-2) and elastase. Treat urgently with antipseudomonal β-lactams (cefepime, piperacillin-tazobactam, meropenem) ± aminoglycoside. Pseudomonas: aerobic, oxidase positive, pyocyanin, grape odor; also burns, CF, otitis externa, hot tub folliculitis.'],
  ['Bacillus anthracis causing cutaneous anthrax', 'Gram-positive rod; painless eschar with edema.'],
  ['Streptococcus pyogenes causing erysipelas', 'Gram-positive; no eschar.']
 ], a:3,
 k:'Ecthyma gangrenosum: Pseudomonas bacteremia in neutropenia; vascular invasion → necrotic eschar; antipseudomonal β-lactam ± aminoglycoside.'
}
);

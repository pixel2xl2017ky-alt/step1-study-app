// Question bank, batch 03. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc29', s:'Biochem & genetics', d:'Genetics',
 q:'A 3-year-old boy is brought to the clinic because his legs have become increasingly bowed since he started walking, and he walks with a waddling gait. He drinks milk daily and spends time outdoors. His mother is 34 years old and short, with bowed legs and dental abscesses; she was told as a child that she had "a kind of rickets that vitamin D pills did not fix." The boy\'s height is at the 3rd percentile. He has bowing of both femurs and tibias and widened wrists. His 6-year-old sister is unaffected. His mother\'s father had the same condition, and all of that man\'s daughters, but none of his sons, are affected.',
 labs:[['Phosphate','2.1 mg/dL (low)'],['Calcium','9.3 mg/dL'],['Alkaline phosphatase','620 U/L (high)'],['PTH','52 pg/mL'],['25-hydroxyvitamin D','34 ng/mL'],['1,25-dihydroxyvitamin D','Inappropriately normal'],['Fractional excretion of phosphate','High'],['FGF23','High']],
 ask:'Which inheritance pattern best explains the pattern in this family?',
 c:[
  ['X-linked recessive', 'In X-linked recessive disorders, affected fathers do not have affected daughters (they are carriers), and females are rarely affected.'],
  ['Y-linked', 'Y-linked traits pass only from father to son.'],
  ['Autosomal recessive', 'Disease would usually skip generations and appear in siblings of unaffected parents.'],
  ['Mitochondrial', 'Mitochondrial disorders pass only from mothers; the grandfather passed it on.'],
  ['X-linked dominant', 'Correct. Hypophosphatemic rickets (PHEX mutation, high FGF23, renal phosphate wasting) is X-linked dominant. An affected father passes it to all daughters and no sons; an affected mother passes it to half of her children of either sex.'],
  ['Autosomal dominant', 'Father-to-son transmission would occur in autosomal dominant inheritance; here no sons of the affected grandfather are affected.'],
  ['Multifactorial', 'The clear pattern across generations points to single-gene inheritance.']
 ], a:4,
 k:'X-linked dominant: affected father → all daughters, no sons; affected mother → 50% of children. Example: hypophosphatemic rickets (PHEX, ↑FGF23 → renal phosphate wasting), fragile X (often), Rett, Alport (most).'
},
{
 id:'bc30', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 7-month-old girl is brought to the clinic because of persistent diarrhea, oral thrush that does not respond to nystatin, and failure to thrive. She was hospitalized at 4 months with Pneumocystis pneumonia. Her parents are first cousins. Her weight is below the 3rd percentile. There are white plaques in the mouth, and the tonsils are not visible. Chest x-ray shows no thymic shadow and cupping and flaring of the anterior rib ends. Flow cytometry shows very low T, B and NK cells.',
 labs:[['Absolute lymphocyte count','180/mm³'],['IgG','140 mg/dL'],['IgA','Undetectable'],['IgM','Undetectable'],['Red cell deoxyadenosine nucleotides (dATP)','Markedly high'],['TREC newborn screen (retrieved)','Undetectable']],
 ask:'Accumulation of the measured metabolite damages lymphocytes mainly by which mechanism?',
 c:[
  ['Failure of thymic development from 22q11 deletion', 'DiGeorge syndrome spares B and NK cells.'],
  ['Defective V(D)J recombination', 'RAG deficiency causes SCID with absent T and B cells but normal NK cells and no metabolite buildup.'],
  ['Excess uric acid crystal deposition in lymph nodes', 'Uric acid is low, not high, in ADA deficiency.'],
  ['dATP inhibits ribonucleotide reductase, blocking DNA synthesis in dividing lymphocytes', 'Correct. Adenosine deaminase deficiency (autosomal recessive SCID) causes deoxyadenosine to build up; lymphocytes phosphorylate it to dATP, which inhibits ribonucleotide reductase and halts DNA synthesis, killing T, B and NK cells. Rib and skeletal changes are typical. Treatment: stem cell transplant, enzyme replacement or gene therapy.'],
  ['Loss of IL-2 receptor common gamma chain signaling', 'This is X-linked SCID; it affects boys and does not raise dATP.'],
  ['Inhibition of thymidylate synthase', 'This is the effect of 5-fluorouracil.'],
  ['Absent purine salvage by HGPRT', 'HGPRT deficiency causes Lesch-Nyhan syndrome, not immunodeficiency.']
 ], a:3,
 k:'ADA deficiency: autosomal recessive SCID; ↑deoxyadenosine → ↑dATP → inhibits ribonucleotide reductase → lymphocyte death (T, B, NK). Bone changes, no thymic shadow. Treat with HSCT, PEG-ADA, gene therapy.'
},
{
 id:'bc31', s:'Biochem & genetics', d:'Genetics',
 q:'A 32-year-old woman is evaluated because of hearing loss, short stature, and episodes of headache with vomiting and temporary weakness on one side. At age 28 she had a stroke-like episode with right homonymous hemianopia that resolved. MRI at that time showed lesions in the occipital lobe that did not follow a vascular territory. Her mother has diabetes and hearing loss but no strokes; her brother has severe seizures, and her maternal aunt is unaffected. Her father and his family are healthy. Muscle biopsy shows ragged red fibers.',
 labs:[['Serum lactate','4.2 mmol/L'],['CSF lactate','High'],['Glucose','98 mg/dL'],['Mutation load of m.3243A>G in blood: patient / mother / brother / aunt','38% / 15% / 72% / 4%']],
 ask:'Which phenomenon best explains the different severity among affected relatives?',
 c:[
  ['Uniparental disomy', 'UPD is inheritance of both chromosome copies from one parent.'],
  ['Incomplete penetrance of an autosomal dominant gene', 'Penetrance does not explain variable mutant load in mitochondria.'],
  ['Heteroplasmy, with different proportions of mutant mitochondrial DNA in each person and tissue', 'Correct. MELAS is a mitochondrial disorder inherited through the mother. Cells contain many mitochondria; the share carrying the mutation (heteroplasmy) varies among siblings and tissues, so severity varies widely.'],
  ['X-linked inheritance with lyonization', 'Lyonization explains variable expression in females, but her brother is more severe and the mutation is mitochondrial.'],
  ['Genomic imprinting', 'Imprinting causes parent-of-origin effects in nuclear genes.'],
  ['Anticipation from repeat expansion', 'Anticipation occurs in trinucleotide repeat disorders, not mitochondrial DNA point mutations.'],
  ['Locus heterogeneity', 'This means different genes cause the same disease, not variable severity within a family.']
 ], a:2,
 k:'Mitochondrial inheritance: from mother to all children; variable expression due to heteroplasmy. MELAS (myopathy, encephalopathy, lactic acidosis, stroke-like episodes), MERRF, Leber hereditary optic neuropathy; ragged red fibers.'
},
{
 id:'bc32', s:'Biochem & genetics', d:'Biochemistry',
 q:'A biochemistry laboratory studies the activity of a liver enzyme that catalyzes the committed, rate-limiting step of glycolysis. Hepatocyte extracts are incubated with substrate, ATP and various effectors, and the reaction velocity is measured.',
 ex:[{t:'table',title:'Enzyme activity under different conditions',head:['Condition','Relative velocity'],rows:[['Substrate + low ATP','100'],['Substrate + high ATP','35'],['High ATP + AMP','80'],['High ATP + fructose-2,6-bisphosphate','140'],['High ATP + citrate','20'],['Substrate + glucagon-treated cell extract','30']]}],
 ask:'Glucagon-treated extracts show low activity of this enzyme mainly because of which change?',
 c:[
  ['Inhibition of hexokinase by glucose-6-phosphate', 'Hepatocytes mainly use glucokinase, and this does not explain PFK-1 activity.'],
  ['Direct phosphorylation and inactivation of PFK-1 by PKA', 'In liver, PKA acts on the bifunctional enzyme, not PFK-1 directly.'],
  ['Decreased citrate levels', 'Low citrate would increase PFK-1 activity.'],
  ['Increased pyruvate kinase activity', 'Glucagon actually inhibits liver pyruvate kinase.'],
  ['Increased insulin signaling', 'Insulin raises fructose-2,6-bisphosphate and activates glycolysis.'],
  ['Lower fructose-2,6-bisphosphate, because PKA phosphorylates the bifunctional enzyme and activates its phosphatase domain', 'Correct. The enzyme is phosphofructokinase-1. Glucagon raises cAMP, and PKA phosphorylates PFK-2/FBPase-2, turning off PFK-2 and turning on FBPase-2. Fructose-2,6-bisphosphate falls, removing the main activator of PFK-1 and favoring gluconeogenesis.'],
  ['Increased AMP levels', 'AMP activates PFK-1.']
 ], a:5,
 k:'PFK-1 (rate-limiting glycolysis): activated by AMP and fructose-2,6-BP; inhibited by ATP and citrate. Glucagon/cAMP/PKA phosphorylates PFK-2/FBPase-2 → ↓F2,6BP → ↓glycolysis, ↑gluconeogenesis. Insulin does the opposite.'
},
{
 id:'bc33', s:'Biochem & genetics', d:'Genetics',
 q:'Two unrelated children are evaluated at a genetics clinic for nearly identical problems: night blindness beginning in early childhood, progressive narrowing of the visual fields and bone-spicule pigment in the peripheral retina. Child 1 has an autosomal dominant family history and a mutation in the rhodopsin gene on chromosome 3. Child 2 has unaffected, consanguineous parents and is homozygous for a mutation in a gene on chromosome 1 that encodes a protein in the photoreceptor outer segment. Both children have the same clinical diagnosis of retinitis pigmentosa.',
 labs:[['Electroretinogram, child 1','Markedly reduced rod responses'],['Electroretinogram, child 2','Markedly reduced rod responses'],['Visual fields, both','Ring scotoma']],
 ask:'Which genetic concept best explains this situation?',
 c:[
  ['Locus heterogeneity', 'Correct. Locus heterogeneity means mutations in different genes (loci) cause the same phenotype. Retinitis pigmentosa can result from mutations in dozens of genes with different inheritance patterns.'],
  ['Variable expressivity', 'This means the same genotype causes different severity.'],
  ['Mosaicism', 'Mosaicism means different cell lines with different genotypes in one person.'],
  ['Anticipation', 'Anticipation is worsening severity in later generations.'],
  ['Allelic heterogeneity', 'Allelic heterogeneity means different mutations in the same gene cause the same disease (e.g., many CFTR mutations).'],
  ['Pleiotropy', 'Pleiotropy means one gene affects many organ systems.'],
  ['Incomplete penetrance', 'This means some carriers of a disease genotype show no phenotype.']
 ], a:0,
 k:'Locus heterogeneity: different genes → same phenotype (retinitis pigmentosa, albinism, Ehlers-Danlos). Allelic heterogeneity: different mutations in one gene (CFTR, β-thalassemia). Pleiotropy: one gene → many effects (PKU, Marfan).'
},
{
 id:'bc34', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 6-month-old boy is brought to the clinic because of poor feeding, weak muscle tone and episodes of rapid breathing that worsen after feeds. He was born at term. He cannot hold up his head. His length and weight are below the 5th percentile. Examination shows hypotonia and nystagmus. MRI of the brain shows symmetric lesions in the basal ganglia and brainstem. His symptoms worsen when given a high-carbohydrate formula.',
 labs:[['Lactate','7.8 mmol/L (high)'],['Pyruvate','High'],['Lactate/pyruvate ratio','Normal (10:1)'],['Alanine','High'],['Glucose','82 mg/dL'],['Ammonia','Normal'],['Arterial pH','7.28']],
 ask:'Which dietary change is most appropriate?',
 c:[
  ['Galactose elimination', 'This treats galactosemia.'],
  ['A ketogenic diet high in fat and low in carbohydrate', 'Correct. Pyruvate dehydrogenase complex deficiency (often X-linked E1α) blocks conversion of pyruvate to acetyl-CoA, so carbohydrates raise lactate and alanine. A ketogenic diet supplies acetyl-CoA from fatty acids and ketones, bypassing the block. Thiamine and lysine/leucine (purely ketogenic amino acids) may help.'],
  ['A high-carbohydrate, low-fat diet', 'Carbohydrates worsen lactic acidosis.'],
  ['Fructose and sucrose elimination', 'This treats hereditary fructose intolerance.'],
  ['A protein-restricted diet with arginine supplements', 'This is used for urea cycle disorders, with high ammonia.'],
  ['Frequent cornstarch feedings', 'This is used for glycogen storage disease type I.'],
  ['Phenylalanine restriction', 'This treats phenylketonuria.']
 ], a:1,
 k:'PDH deficiency: ↑pyruvate, lactate, alanine with normal L/P ratio; neurologic damage (Leigh-like); treat with ketogenic diet (and lysine/leucine, thiamine). PDH needs B1, B2 (FAD), B3 (NAD), B5 (CoA), lipoic acid; arsenic inhibits lipoic acid.'
},
{
 id:'bc35', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 44-year-old man is brought to the emergency department because of confusion, unsteady gait and double vision. He drinks heavily and has eaten poorly for months. In the department he receives intravenous dextrose before any vitamins, and his confusion worsens. Examination shows horizontal nystagmus, bilateral lateral rectus weakness and a wide-based gait. A researcher studying his blood finds that one TCA cycle step is slowed, and α-ketoglutarate builds up.',
 labs:[['Glucose (after dextrose)','164 mg/dL'],['Lactate','4.6 mmol/L'],['Red cell transketolase activity','Low, rises with added thiamine pyrophosphate'],['Blood alcohol','Not detected'],['Magnesium','1.4 mg/dL (low)']],
 ask:'The slowed TCA cycle step normally converts α-ketoglutarate to which product, and which cofactor is missing?',
 c:[
  ['Fumarate; FAD', 'This is the succinate dehydrogenase step.'],
  ['Glutamate; pyridoxal phosphate', 'Transamination of α-ketoglutarate to glutamate uses B6 but is not a TCA step.'],
  ['Succinate; biotin', 'Succinyl-CoA synthetase makes succinate and does not need biotin.'],
  ['Isocitrate; NADPH', 'Isocitrate is upstream of α-ketoglutarate.'],
  ['Oxaloacetate; NAD+', 'This is the malate dehydrogenase step.'],
  ['Citrate; acetyl-CoA', 'Citrate synthase forms citrate from oxaloacetate and acetyl-CoA.'],
  ['Succinyl-CoA; thiamine pyrophosphate', 'Correct. α-Ketoglutarate dehydrogenase (like pyruvate dehydrogenase) needs thiamine pyrophosphate, lipoic acid, CoA, FAD and NAD+. Thiamine deficiency impairs glucose oxidation in the brain; giving glucose first can precipitate Wernicke encephalopathy.']
 ], a:6,
 k:'α-KG dehydrogenase and PDH share cofactors: B1 (TPP), B2 (FAD), B3 (NAD+), B5 (CoA), lipoic acid. Thiamine deficiency: give thiamine before glucose to avoid precipitating Wernicke encephalopathy.'
},
{
 id:'bs33', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A multicenter study evaluates whether a new home blood pressure program lowers blood pressure in adults with hypertension. At site A, nurses measure blood pressure with an automated, calibrated device after 5 minutes of rest. At site B, staff measure blood pressure with a manual cuff that was later found to be 1 size too small for most participants, without a rest period. Participants are randomly assigned to the program or usual care at each site. At site B, both groups had blood pressures about 8 mm Hg higher than at site A, but the difference between groups was similar at both sites.',
 ex:[{t:'table',title:'Mean systolic blood pressure at 6 months (mm Hg)',head:['Site','Program','Usual care','Difference'],rows:[['A (calibrated device)','132','140','-8'],['B (small cuff, no rest)','140','148','-8']]}],
 ask:'Which type of error best describes the problem at site B?',
 c:[
  ['Random error from small sample size', 'The error is systematic, not random.'],
  ['Lead-time bias', 'Lead-time bias applies to survival after screening.'],
  ['Selection bias from nonrandom allocation', 'Allocation was random at each site.'],
  ['Hawthorne effect', 'The Hawthorne effect is a change in participant behavior because they are observed.'],
  ['Confounding by age', 'Confounding involves a third variable associated with both exposure and outcome.'],
  ['Measurement bias that shifted all readings in the same direction', 'Correct. A small cuff and no rest systematically overestimate blood pressure. Because the error affected both groups equally (nondifferential), the absolute values are wrong, but the between-group difference is preserved in this case.'],
  ['Recall bias', 'Recall bias affects self-reported past exposures.']
 ], a:5,
 k:'Measurement (information) bias: systematic error in how data are measured (miscalibrated instruments). Nondifferential misclassification of a binary outcome usually biases toward the null; a constant offset in a continuous measure can leave differences intact.'
},
{
 id:'bs34', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Researchers use hospital records to study whether a new anticoagulant is associated with higher mortality after hospitalization for pulmonary embolism. Physicians chose the drug for patients who were sicker, with larger clots, cancer and right ventricular strain, because they believed it worked faster. The crude analysis shows that patients given the new drug had higher 30-day mortality. After adjustment for clot burden, cancer and right ventricular strain, the association disappears.',
 ex:[{t:'table',title:'30-day mortality',head:['Analysis','Hazard ratio (new vs standard)','95% CI'],rows:[['Crude','1.8','1.3–2.5'],['Adjusted for severity markers','1.0','0.7–1.4']]}],
 ask:'Which best explains the crude association?',
 c:[
  ['Publication bias', 'This affects which studies are published.'],
  ['Recall bias', 'Data came from records, not patient memory.'],
  ['Effect modification by disease severity', 'Effect modification would show different effects in different strata, not an association that vanishes after adjustment.'],
  ['Attrition bias', 'There is no mention of loss to follow-up.'],
  ['Confounding by indication', 'Correct. When the reason a treatment is chosen (disease severity) is itself linked to the outcome, the treatment appears harmful (or helpful) because of who receives it. Randomization or careful adjustment for severity addresses this.'],
  ['Hawthorne effect', 'Behavior change from being observed is not relevant.'],
  ['Lead-time bias', 'This applies to screening and survival time.']
 ], a:4,
 k:'Confounding by indication: the clinical reason for a treatment (e.g., severity) affects the outcome, distorting observational comparisons. Address with randomization, restriction, propensity scores or adjustment.'
},
{
 id:'bs35', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A prospective cohort study of 18,000 adults examines whether a vaccine against a respiratory virus reduces hospitalization for that infection over a single season. Vaccination status is ascertained from an immunization registry before the season begins and hospitalization is identified from linked administrative data with blinded chart confirmation. The investigators plan a stratified analysis by age, with strata of 18 to 49, 50 to 64, and 65 years and older. Before examining outcomes they verify two things about age in this particular cohort. First, the proportion vaccinated is essentially identical in every age stratum, at 61%, 62% and 61% respectively, because the health system ran an identical outreach campaign in all age groups, so age is not associated with the exposure. Second, age is strongly associated with the outcome: the hospitalization rate among unvaccinated participants rises from 0.4% in the youngest stratum to 1.6% in the middle stratum and 6.8% in the oldest. The crude risk ratio for vaccination across the whole cohort is 0.55. The stratum-specific risk ratios are 0.85 in the youngest group, 0.60 in the middle group and 0.35 in the oldest group, and a test for interaction on the multiplicative scale is highly significant at p less than 0.001; adjusting for age by pooling the strata yields a summary estimate of 0.56, essentially unchanged from the crude estimate.',
 ex:[{t:'table',title:'Relative risk of hospitalization, vaccinated vs unvaccinated',head:['Group','Relative risk','95% CI'],rows:[['Age 18–49','0.20','0.12–0.33'],['Age 50–64','0.35','0.25–0.49'],['Age ≥65','0.70','0.58–0.84'],['All ages (crude)','0.48','0.41–0.56'],['All ages (age-adjusted)','0.47','0.40–0.55']]}],
 labs:[['Cohort size','18,000'],['Vaccinated, ages 18–49','61%'],['Vaccinated, ages 50–64','62%'],['Vaccinated, ages 65+','61%'],['Crude risk ratio','0.55'],['Age-adjusted risk ratio','0.56'],['Risk ratio, ages 18–49','0.85'],['Risk ratio, ages 50–64','0.60'],['Risk ratio, ages 65+','0.35'],['Test for interaction','p < 0.001']],
 ask:'Which best describes the role of age in this analysis?',
 c:[
  ['Effect modifier, because the vaccine effect differs across age strata', 'Correct. Effect modification means the size of the exposure-outcome association differs across levels of a third variable. Here the vaccine is much more protective in younger adults. Because crude and adjusted estimates are similar and age is not linked to vaccination, age is not a confounder; results should be reported by stratum.'],
  ['Source of selection bias', 'Nothing suggests biased enrollment.'],
  ['Instrumental variable', 'Instrumental variables affect exposure but not outcome directly.'],
  ['Collider', 'A collider is affected by both exposure and outcome.'],
  ['Random error, because the confidence intervals overlap', 'The intervals for the youngest and oldest groups do not overlap.'],
  ['Mediator on the causal pathway', 'Age is not caused by vaccination.'],
  ['Confounder, because the adjusted estimate differs from the crude estimate', 'Crude and adjusted estimates are nearly the same.']
 ], a:0,
 k:'Effect modification: association differs by level of a third variable (report stratum-specific results). Confounding: third variable linked to exposure and outcome distorts crude estimate (crude ≠ adjusted, strata similar).'
},
{
 id:'bs36', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators conduct a case-control study of whether long-term proton pump inhibitor use is associated with hip fracture in adults older than 65 years. For each of 400 patients with hip fracture, they select 2 controls without fracture from the same clinic who are the same sex and within 2 years of the same age. They then compare prior proton pump inhibitor use between cases and controls using an analysis that accounts for the matched sets.',
 labs:[['Cases','400'],['Controls','800'],['Matching factors','Sex, age (±2 years), clinic'],['Matched odds ratio for PPI use','1.4 (95% CI 1.1–1.8)']],
 ask:'Which is a consequence of matching on age and sex in this design?',
 c:[
  ['A standard unmatched analysis gives the most accurate estimate', 'Matched data should be analyzed with matched methods.'],
  ['Matching on as many variables as possible improves validity', 'Overmatching on variables related to exposure can bias results toward the null.'],
  ['The association between age or sex and hip fracture can no longer be studied in this sample', 'Correct. Matching makes cases and controls similar on the matched factors, controlling their confounding, but the effect of those factors on the outcome cannot be estimated. Matched analyses (conditional logistic regression) are required.'],
  ['Matching makes the study a cohort design', 'It remains a case-control study, selected by outcome.'],
  ['Matching removes recall bias', 'Matching does not affect the accuracy of exposure recall.'],
  ['Matching allows calculation of incidence of hip fracture', 'Case-control studies cannot estimate incidence directly.'],
  ['Matching eliminates confounding by all other variables', 'Only the matched variables are controlled; others such as glucocorticoid use remain possible confounders.']
 ], a:2,
 k:'Matching in case-control studies controls confounding by the matched variables (age, sex) but prevents studying their effects; analyze with matched methods; avoid overmatching.'
},
{
 id:'bs37', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A trial compares a new home-based cardiac rehabilitation program with standard center-based rehabilitation after myocardial infarction. In a pilot version, physicians decided which patients joined the home program; healthier, more motivated patients with transportation problems were more often chosen. In the main trial, a computer generates allocation in concealed envelopes after consent. Baseline characteristics in the main trial are shown.',
 ex:[{t:'table',title:'Baseline characteristics, main trial',head:['Characteristic','Home program (n=300)','Center-based (n=300)'],rows:[['Mean age (y)','61','62'],['Ejection fraction <40%','22%','23%'],['Diabetes','30%','29%'],['Current smokers','18%','19%'],['Depression score (mean)','8.1','8.3']]}],
 ask:'What is the main purpose of randomization in the main trial?',
 c:[
  ['To ensure equal numbers in each group', 'Equal numbers can be achieved without randomization; balance of confounders is the purpose.'],
  ['To make the results generalizable to all patients after MI', 'Generalizability depends on who is enrolled, not on randomization.'],
  ['To increase statistical power', 'Power depends on sample size, effect size and variability.'],
  ['To blind participants to the treatment they receive', 'Blinding is separate; participants here know their program.'],
  ['To reduce measurement error in outcomes', 'Measurement error is reduced by standardized, blinded assessment.'],
  ['To allow an intention-to-treat analysis to be skipped', 'Intention-to-treat analysis preserves randomization benefits; it should not be skipped.'],
  ['To distribute known and unknown confounders evenly between groups', 'Correct. Random allocation, with concealment, prevents selection bias and balances measured and unmeasured prognostic factors (like motivation), so differences in outcome can be attributed to the intervention.']
 ], a:6,
 k:'Randomization balances known and unknown confounders and prevents selection bias; allocation concealment prevents investigators from influencing assignment. Blinding addresses measurement and performance bias.'
},
{
 id:'bs38', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized trial compares a once-daily oral drug with placebo for preventing migraine. Of 200 patients assigned to the drug, 40 stopped taking it within the first month because of tingling and fatigue. Of 200 assigned to placebo, 10 stopped. Investigators report two analyses. In the first, all patients are analyzed in the group they were randomly assigned to, regardless of whether they took the drug. In the second, only patients who took at least 80% of doses for 12 weeks are analyzed.',
 ex:[{t:'table',title:'Mean reduction in monthly migraine days',head:['Analysis','Drug','Placebo','Difference (95% CI)'],rows:[['Analysis 1','3.0','1.8','1.2 (0.5–1.9)'],['Analysis 2','3.9','1.9','2.0 (1.2–2.8)']]}],
 ask:'Which statement about these analyses is most accurate?',
 c:[
  ['Analysis 2 is an as-treated analysis that preserves randomization', 'As-treated and per-protocol analyses both break randomization.'],
  ['Analysis 1 preserves the balance created by randomization and better reflects real-world effectiveness', 'Correct. Intention-to-treat analysis (analysis 1) keeps all randomized patients in their groups, protecting against bias from who stops treatment. Per-protocol analysis (analysis 2) can overestimate benefit because adherent patients differ from those who stop.'],
  ['Neither analysis can be used because of dropouts', 'Intention-to-treat handles dropouts appropriately.'],
  ['Analysis 1 overestimates the drug effect', 'Intention-to-treat tends to be conservative, if anything.'],
  ['Both analyses are equally free of bias', 'Analysis 2 loses the protection of randomization.'],
  ['Analysis 2 is preferred because it measures the effect only in patients who took the drug', 'Per-protocol results can be biased because adherence is not random.'],
  ['Analysis 1 should exclude patients who stopped because of adverse effects', 'Excluding them would create per-protocol bias.']
 ], a:1,
 k:'Intention-to-treat: analyze as randomized → preserves randomization, reflects effectiveness, conservative. Per-protocol: only adherent patients → may overestimate efficacy. For noninferiority trials, both are reported.'
},
{
 id:'cv48', s:'Cardiovascular', d:'Pharmacology',
 q:'A 66-year-old man is admitted with palpitations and atrial fibrillation with a rapid ventricular rate. He had an anterior myocardial infarction 3 years ago, and echocardiography shows an ejection fraction of 35% with an akinetic anterior wall. A covering physician considers starting an oral drug that strongly blocks cardiac sodium channels, slows conduction and prolongs the QRS duration with little effect on the action potential duration. The cardiologist advises against it.',
 labs:[['Heart rate','138/min'],['QRS duration','98 msec'],['Potassium','4.2 mEq/L'],['Creatinine','1.1 mg/dL'],['Ejection fraction','35%']],
 ask:'Which finding from clinical trials best explains why this drug should be avoided in this patient?',
 c:[
  ['Class IC drugs are ineffective for atrial fibrillation', 'They can convert or prevent AF in structurally normal hearts.'],
  ['Class IC drugs cause pulmonary fibrosis', 'This is a toxicity of amiodarone.'],
  ['Class IC drugs prolong the QT interval and cause torsades', 'IC drugs mainly widen the QRS; class IA and III drugs prolong QT.'],
  ['Class IC drugs increased mortality from ventricular arrhythmias in patients with prior myocardial infarction', 'Correct. Flecainide and propafenone (class IC) slow conduction markedly and promote reentrant ventricular tachycardia in scarred myocardium; a large trial in post-MI patients showed increased mortality. They are avoided in structural or ischemic heart disease.'],
  ['Class IC drugs cause cinchonism', 'This is a toxicity of quinidine.'],
  ['Class IC drugs cause drug-induced lupus', 'This is associated with procainamide.'],
  ['Class IC drugs cause severe bradycardia by blocking β receptors in all patients', 'Only propafenone has mild β-blocking activity; this is not the main concern.']
 ], a:3,
 k:'Class IC (flecainide, propafenone): strong Na⁺ block, slow dissociation, ↑QRS, no change in APD; proarrhythmic in structural/ischemic heart disease (contraindicated post-MI). Used for AF in structurally normal hearts.'
},
{
 id:'cv49', s:'Cardiovascular', d:'Pathology',
 q:'A 71-year-old woman is admitted with an inferior ST-elevation myocardial infarction and is treated with a stent to the right coronary artery 18 hours after symptom onset. On hospital day 4 she suddenly becomes severely short of breath. Her pulse is 124/min, blood pressure is 82/50 mm Hg and oxygen saturation is 84% on 6 L/min of oxygen. There are crackles throughout both lungs. A new soft holosystolic murmur is heard at the apex; there is no thrill. Echocardiography shows a flail mitral leaflet with severe regurgitation and a normal ventricular septum.',
 labs:[['Troponin I','Falling from peak'],['Hemoglobin','12.6 g/dL'],['Lactate','4.1 mmol/L'],['Chest x-ray','Bilateral pulmonary edema']],
 ask:'Which structure most likely ruptured, and why is it vulnerable after this infarct?',
 c:[
  ['Left ventricular free wall', 'Free wall rupture causes tamponade, not a murmur with pulmonary edema.'],
  ['Anterolateral papillary muscle, which has a single blood supply from the right coronary artery', 'The anterolateral muscle has dual supply (LAD and circumflex) and ruptures less often.'],
  ['Chordae tendineae of the tricuspid valve', 'Tricuspid regurgitation does not cause pulmonary edema.'],
  ['Posteromedial papillary muscle, which has a single blood supply from the posterior descending artery', 'Correct. The posteromedial papillary muscle is usually supplied only by the PDA (from the RCA in right-dominant circulation), so inferior MIs can cause its rupture 2 to 7 days after infarction, when macrophages soften necrotic tissue. Acute severe mitral regurgitation causes pulmonary edema and shock.'],
  ['Aortic root', 'Aortic dissection is not a complication of MI.'],
  ['Interventricular septum, causing a left-to-right shunt', 'Echo shows a normal septum, and septal rupture usually has a thrill.'],
  ['Mitral annulus calcification', 'Calcification causes chronic stenosis or regurgitation, not sudden flail leaflet.']
 ], a:3,
 k:'Papillary muscle rupture: 2–7 days post-MI, posteromedial (single PDA supply; inferior MI); acute MR, pulmonary edema, cardiogenic shock; soft murmur (rapid pressure equalization).'
},
{
 id:'cv50', s:'Cardiovascular', d:'Physiology',
 q:'A 52-year-old man with 8 months of progressive exertional dyspnea and two episodes of exertional presyncope undergoes right heart catheterization to determine whether his symptoms arise from a low cardiac output state, left-sided filling pressure elevation or primary pulmonary vascular disease. He has no chest pain, orthopnea or edema, has never smoked, and takes no medications. His echocardiogram showed a normal left ventricular ejection fraction with a dilated right ventricle and an estimated pulmonary artery systolic pressure of 58 mm Hg, and pulmonary function testing and ventilation-perfusion scanning were unremarkable. The study is performed at rest while he breathes room air, lying supine and in a steady state after 10 minutes of quiet rest. Expired gas is collected in a Douglas bag and analyzed to give whole-body oxygen consumption. Blood is drawn simultaneously from the distal port of the pulmonary artery catheter to give a true mixed venous sample and from an indwelling radial arterial line, and both samples are run on a co-oximeter for hemoglobin concentration and oxygen saturation, from which oxygen content is calculated as the sum of hemoglobin-bound and dissolved oxygen. The operator intends to apply the Fick principle, which states that the uptake of a substance by an organ equals the product of blood flow and the arteriovenous concentration difference across it, and asks the fellow to calculate cardiac output from the measured oxygen consumption and the arterial and mixed venous oxygen contents before the thermodilution values are revealed.',
 labs:[['Oxygen consumption','250 mL/min'],['Hemoglobin','15.0 g/dL (13.5-17.5)'],['Arterial oxygen saturation','97%'],['Mixed venous oxygen saturation','73%'],['Arterial PaO2','92 mm Hg (75-105)'],['Mixed venous PO2','40 mm Hg (35-45)'],['Arterial oxygen content','20 mL/dL'],['Mixed venous oxygen content','15 mL/dL'],['Mean pulmonary artery pressure','42 mm Hg (<20)'],['Pulmonary capillary wedge pressure','9 mm Hg (6-12)']],
 ask:'What is his cardiac output?',
 c:[
  ['10 L/min', 'This uses an arteriovenous difference of 25 mL/L, half the true value.'],
  ['2.5 L/min', 'This uses an arteriovenous difference of 100 mL/L, twice the true value.'],
  ['5.0 L/min', 'Correct. By the Fick principle, cardiac output = O2 consumption / (arterial − venous O2 content) = 250 mL/min ÷ (200 − 150 mL O2/L) = 250 ÷ 50 = 5 L/min. (Contents in mL/dL must be converted to mL/L.)'],
  ['1.25 L/min', 'This divides oxygen consumption by the arterial content (200 mL/L) instead of the arteriovenous difference.'],
  ['69 mL/beat', 'This is close to stroke volume (5,000/72), not cardiac output.'],
  ['50 L/min', 'This reads 50 dL/min as L/min; contents in mL/dL must be converted to mL/L.'],
  ['1.7 L/min', 'This divides by the venous content (150 mL/L) instead of the difference.']
 ], a:2,
 k:'Fick principle: CO = VO2 / (CaO2 − CvO2). Normal VO2 ~250 mL/min, CaO2 ~20 mL/dL (200 mL/L), CvO2 ~15 mL/dL → CO ~5 L/min. O2 content ≈ 1.34 × Hb × SaO2 + 0.003 × PaO2.'
},
{
 id:'cv51', s:'Cardiovascular', d:'Microbiology',
 q:'A 49-year-old man comes to the clinic because of fevers, night sweats and fatigue for 6 weeks. He had a bicuspid aortic valve noted on prior echocardiography. He had periodontal treatment 3 months ago. His temperature is 38.3°C (100.9°F). There is a new diastolic murmur at the left sternal border, splinter hemorrhages and splenomegaly. Transesophageal echocardiography shows a 9-mm vegetation on the aortic valve. Three sets of blood cultures show no growth at 5 days. He did not receive antibiotics before the cultures. The laboratory is asked to hold the cultures longer, and growth appears on chocolate agar after 9 days.',
 labs:[['Leukocyte count','11,200/mm³'],['Hemoglobin','10.8 g/dL'],['ESR','78 mm/h'],['Rheumatoid factor','Positive'],['Urinalysis','Red cells 10–20/HPF'],['Organism','Slow-growing, fastidious gram-negative bacillus']],
 ask:'Which group of organisms most likely explains these findings?',
 c:[
  ['Candida albicans', 'Fungal endocarditis occurs in IV drug users or with catheters and is not a gram-negative bacillus.'],
  ['HACEK organisms (Haemophilus, Aggregatibacter, Cardiobacterium, Eikenella, Kingella)', 'Correct. HACEK organisms are fastidious gram-negative oral flora that cause subacute endocarditis with large vegetations, often after dental work, and grow slowly in culture. Treatment is ceftriaxone.'],
  ['Streptococcus gallolyticus', 'This is associated with colon cancer and is gram positive.'],
  ['Coxiella burnetii', 'Coxiella causes culture-negative endocarditis but does not grow on standard media.'],
  ['Enterococcus faecalis', 'Enterococci are gram-positive and grow readily; they follow GU or GI procedures.'],
  ['Staphylococcus aureus', 'S aureus grows quickly and causes acute endocarditis.'],
  ['Viridans streptococci', 'These are common after dental work but are gram-positive cocci that grow quickly.']
 ], a:1,
 k:'Culture-negative endocarditis: prior antibiotics, HACEK (fastidious gram-negative oral flora; ceftriaxone), Coxiella, Bartonella, Brucella, Tropheryma whipplei. HACEK often grows with prolonged incubation.'
},
{
 id:'cv52', s:'Cardiovascular', d:'Pathology',
 q:'A 68-year-old woman is admitted 2 days after the onset of chest pain with an anterior ST-elevation myocardial infarction. She did not seek care at first, and the LAD remains occluded. On day 4 she becomes acutely short of breath and hypotensive. A new loud, harsh holosystolic murmur is heard at the left lower sternal border with a palpable thrill. Right heart catheterization is performed.',
 ex:[{t:'table',title:'Oxygen saturations during catheterization',head:['Site','O2 saturation'],rows:[['Superior vena cava','62%'],['Right atrium','63%'],['Right ventricle','82%'],['Pulmonary artery','83%'],['Systemic artery','93%']]}],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Right ventricular infarction', 'RV infarction causes hypotension with clear lungs and no shunt.'],
  ['Patent ductus arteriosus', 'A PDA would show a step-up at the pulmonary artery.'],
  ['Free wall rupture with tamponade', 'This causes pulseless electrical activity or tamponade without a murmur.'],
  ['Dressler syndrome', 'Dressler syndrome is autoimmune pericarditis weeks after MI.'],
  ['Papillary muscle rupture', 'This causes acute mitral regurgitation without an oxygen step-up in the RV.'],
  ['Atrial septal defect', 'An ASD would show a step-up at the right atrium.'],
  ['Rupture of the interventricular septum', 'Correct. A step-up in oxygen saturation from the right atrium to the right ventricle shows a left-to-right shunt at the ventricular level. Septal rupture after MI (3–5 days, often anterior MI) causes a harsh murmur with thrill, shock and pulmonary congestion.']
 ], a:6,
 k:'Ventricular septal rupture post-MI (3–5 days): harsh holosystolic murmur at LLSB with thrill, shock; oxygen step-up RA → RV on catheterization. Compare papillary rupture (soft apical murmur, no step-up).'
},
{
 id:'cv53', s:'Cardiovascular', d:'Physiology',
 q:'A 78-year-old woman comes to the clinic for routine follow-up. She feels well. Her blood pressure has risen over the past decade. Her stroke volume and heart rate are similar to 20 years ago. Pulse wave velocity, measured between the carotid and femoral arteries, is markedly increased compared with values from her 50s.',
 ex:[{t:'table',title:'Blood pressure over time',head:['Age','Systolic (mm Hg)','Diastolic (mm Hg)','Pulse pressure','Mean arterial pressure'],rows:[['48','124','80','44','95'],['63','140','76','64','97'],['78','166','68','98','101']]}],
 ask:'Which change best explains the trend in her pulse pressure?',
 c:[
  ['Increased heart rate', 'Her heart rate has not changed.'],
  ['Increased stroke volume', 'Her stroke volume is unchanged.'],
  ['Increased arterial compliance', 'Higher compliance would narrow pulse pressure.'],
  ['Hyperthyroidism', 'Hyperthyroidism increases stroke volume and heart rate.'],
  ['Decreased total peripheral resistance', 'Mean arterial pressure has risen slightly, which does not suggest lower resistance.'],
  ['Decreased compliance (increased stiffness) of the aorta and large arteries', 'Correct. With aging, elastin breaks down and collagen increases, stiffening the aorta. A stiff aorta stores less blood in systole, so systolic pressure rises, and recoils less in diastole, so diastolic pressure falls. Pulse pressure (systolic − diastolic) widens, causing isolated systolic hypertension.'],
  ['Aortic regurgitation', 'Aortic regurgitation widens pulse pressure but is not described.']
 ], a:5,
 k:'Pulse pressure ≈ stroke volume / arterial compliance. Aging stiffens the aorta → isolated systolic hypertension, wide pulse pressure, faster pulse wave velocity. MAP ≈ DBP + 1/3 PP.'
},
{
 id:'cv54', s:'Cardiovascular', d:'Biochemistry',
 q:'A 63-year-old man comes to the clinic because of aching pain and weakness in his thighs and shoulders for 3 weeks. Two months ago he was started on high-dose atorvastatin after a myocardial infarction. A month ago he began taking an antifungal agent for onychomycosis. He also takes aspirin and metoprolol. He has mild tenderness and weakness of the proximal muscles. His urine is tea colored.',
 labs:[['Creatine kinase','8,400 U/L (high)'],['Creatinine','1.6 mg/dL (baseline 1.0)'],['Potassium','5.2 mEq/L'],['TSH','1.8 µU/mL'],['Urinalysis','Heme positive, no red cells'],['ALT','82 U/L']],
 ask:'Which best explains why his statin toxicity developed now?',
 c:[
  ['The antifungal induced CYP3A4', 'Induction would lower statin levels.'],
  ['Increased renal clearance of atorvastatin', 'Higher clearance would lower levels.'],
  ['Hypothyroidism predisposed him to myopathy', 'Hypothyroidism is a risk factor, but his TSH is normal.'],
  ['Aspirin inhibits HMG-CoA reductase', 'Aspirin inhibits cyclooxygenase.'],
  ['The antifungal inhibited CYP3A4, raising atorvastatin levels', 'Correct. Atorvastatin, simvastatin and lovastatin are metabolized by CYP3A4. Azole antifungals, macrolides, protease inhibitors and grapefruit juice inhibit CYP3A4, raising statin levels and the risk of myopathy and rhabdomyolysis. Pravastatin and rosuvastatin are less affected.'],
  ['Statins cause myopathy only after years of use', 'Myopathy can occur within weeks, especially with interactions.'],
  ['Metoprolol directly damages skeletal muscle', 'β-blockers do not cause rhabdomyolysis.']
 ], a:4,
 k:'Statin myopathy risk ↑ with CYP3A4 inhibitors (azoles, macrolides, protease inhibitors, grapefruit), fibrates (gemfibrozil), high doses, hypothyroidism, kidney disease. Proposed mechanisms: reduced CoQ10 and isoprenoids from blocked mevalonate pathway.'
},
{
 id:'cv55', s:'Cardiovascular', d:'Anatomy',
 q:'A 64-year-old man is undergoing coronary artery bypass surgery through a median sternotomy. After the pericardium is opened, the surgeon needs to place a clamp across both great arteries leaving the heart, so that the heart-lung machine can take over circulation and cardioplegia can be given. The surgeon passes a finger behind the ascending aorta and pulmonary trunk and in front of the superior vena cava and pulmonary veins, through a space within the pericardial cavity, and then places a tape around both vessels.',
 labs:[['Procedure','On-pump CABG, 3 grafts'],['Ejection fraction','45%']],
 ask:'Through which space did the surgeon pass his finger?',
 c:[
  ['Transverse pericardial sinus', 'Correct. The transverse sinus lies posterior to the ascending aorta and pulmonary trunk and anterior to the superior vena cava and atria. Surgeons pass a finger or clamp through it to encircle the great arteries during cardiac surgery.'],
  ['Aortic sinus (of Valsalva)', 'These are dilations of the aortic root above the valve cusps from which coronary arteries arise.'],
  ['Coronary sinus', 'The coronary sinus is a vein that drains into the right atrium.'],
  ['Costodiaphragmatic recess', 'This is a pleural recess at the lung base.'],
  ['Costomediastinal recess', 'This is a pleural recess, not part of the pericardium.'],
  ['Oblique pericardial sinus', 'The oblique sinus is a blind pouch behind the left atrium bounded by the pulmonary veins and IVC; it does not separate the arteries from the veins.'],
  ['Sinus venarum', 'This is the smooth-walled part of the right atrium.']
 ], a:0,
 k:'Transverse pericardial sinus: between arteries (aorta, pulmonary trunk) anteriorly and veins (SVC, atria) posteriorly; used to clamp great arteries. Oblique sinus: blind pouch behind left atrium.'
},
{
 id:'cv56', s:'Cardiovascular', d:'Pathology',
 q:'A 69-year-old man comes to the clinic because of increasing shortness of breath and leg swelling 2 months after a large anterior myocardial infarction that was not reperfused. He also had a transient episode of left arm weakness last week. His blood pressure is 118/72 mm Hg. There is a diffuse, displaced apical impulse with a paradoxical bulge in systole. ECG shows Q waves in V1 through V5 with persistent ST elevation in those leads.',
 ex:[{t:'ecg',title:'12-lead ECG summary, lead V3',rhythm:'stemi',rate:82,lead:'V3'}],
 labs:[['Troponin I','Normal'],['BNP','820 pg/mL'],['Echocardiography','Thin, dyskinetic anterior-apical wall bulging outward in systole, with a laminated thrombus in the apex; ejection fraction 30%']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Takotsubo cardiomyopathy', 'Takotsubo follows stress with apical ballooning that recovers; coronary arteries are open.'],
  ['Pseudoaneurysm', 'A pseudoaneurysm is a contained free wall rupture with a narrow neck lined by pericardium and has a high risk of rupture.'],
  ['True left ventricular aneurysm', 'Correct. A true ventricular aneurysm forms weeks to months after a transmural infarct as the scar thins and bulges. It has a wide neck, contains all wall layers, causes persistent ST elevation, heart failure, arrhythmias and mural thrombus with embolism, but it rarely ruptures.'],
  ['Hypertrophic cardiomyopathy', 'HCM causes thick, not thin, walls.'],
  ['Acute reinfarction', 'Troponin is normal.'],
  ['Dressler syndrome', 'This causes pericarditis with diffuse ST elevation and a rub.'],
  ['Free wall rupture', 'This causes sudden tamponade, usually within 2 weeks.']
 ], a:2,
 k:'True LV aneurysm (weeks–months post transmural MI): thinned scar with all layers, wide neck, persistent ST elevation, heart failure, arrhythmias, mural thrombus/embolism; low rupture risk. Pseudoaneurysm: narrow neck, contained rupture, high rupture risk.'
},
{
 id:'cv57', s:'Cardiovascular', d:'Physiology',
 q:'In a cardiac electrophysiology laboratory, a microelectrode records the transmembrane potential of an isolated ventricular myocyte while it is stimulated at 1 Hz. The recording is divided into phases. A drug is then added that selectively blocks one type of ion channel. After the drug, the duration of phase 2 shortens and contraction strength falls markedly, while the upstroke and resting potential are unchanged.',
 ex:[{t:'table',title:'Ventricular action potential phases',head:['Phase','Description'],rows:[['0','Rapid upstroke'],['1','Brief early repolarization'],['2','Plateau'],['3','Rapid repolarization'],['4','Resting potential (-90 mV)']]}],
 ask:'The drug most likely blocks which current?',
 c:[
  ['L-type calcium current', 'Correct. During the plateau (phase 2), inward calcium through L-type channels balances outward potassium current. Calcium entry triggers calcium-induced calcium release from the sarcoplasmic reticulum, so blocking it shortens the plateau and weakens contraction (as with verapamil).'],
  ['Transient outward potassium current (Ito)', 'Blocking Ito would affect phase 1 notch, not contraction strength.'],
  ['Inward rectifier potassium current (IK1)', 'Blocking IK1 would depolarize the resting potential.'],
  ['Na⁺/K⁺-ATPase', 'Blocking it (digoxin) increases contraction.'],
  ['Delayed rectifier potassium current (IKr)', 'Blocking this would prolong phase 3 and the action potential.'],
  ['Fast sodium current', 'Blocking this would slow the phase 0 upstroke.'],
  ['Funny current (If)', 'If is a pacemaker current in nodal cells, not ventricular myocytes.']
 ], a:0,
 k:'Ventricular AP: phase 0 Na⁺ in; phase 1 Ito K⁺ out; phase 2 plateau L-type Ca²⁺ in balanced by K⁺ out (triggers CICR); phase 3 IKr/IKs K⁺ out; phase 4 IK1 resting.'
},
{
 id:'cv58', s:'Cardiovascular', d:'Histology',
 q:'A histology study compares sections of left ventricular myocardium and skeletal muscle from an autopsy. In the cardiac tissue, branched, striated cells with one or two central nuclei are joined end to end by dark-staining transverse lines in a step-like pattern. Electron microscopy of these lines shows three types of junctions. A researcher studying a genetic cardiomyopathy finds that one junction type, made of connexin 43, is reduced, and the heart shows slowed conduction and reentrant ventricular arrhythmias.',
 labs:[['Specimen','Left ventricle'],['Stain','Hematoxylin and eosin; electron microscopy'],['Connexin 43 immunostaining','Reduced']],
 ask:'Which component of the dark transverse lines allows the electrical coupling that is reduced in this patient?',
 c:[
  ['Desmosomes, which link intermediate filaments', 'Desmosomes provide mechanical strength; defects cause arrhythmogenic right ventricular cardiomyopathy, not through electrical coupling.'],
  ['Fasciae adherentes, which anchor actin filaments', 'These transmit contractile force.'],
  ['T tubules, which carry depolarization into the cell', 'T tubules are inside cells and are not part of intercalated discs.'],
  ['Gap junctions, which allow ions to pass directly between cells', 'Correct. Intercalated discs contain fasciae adherentes (anchor actin), desmosomes (anchor intermediate filaments) and gap junctions (connexin channels). Gap junctions let current spread between myocytes so the heart contracts as a functional syncytium; reduced connexin 43 slows conduction and promotes reentry.'],
  ['Hemidesmosomes, which attach cells to the basement membrane', 'These are found in epithelia.'],
  ['Sarcoplasmic reticulum, which stores calcium', 'This is intracellular, not a cell-to-cell junction.'],
  ['Tight junctions, which seal epithelial cells', 'Tight junctions are found in epithelia, not intercalated discs.']
 ], a:3,
 k:'Intercalated discs: fasciae adherentes (actin), desmosomes (desmin; defects → ARVC), gap junctions (connexin 43; electrical coupling). Cardiac muscle: branched, 1–2 central nuclei, T tubules at Z lines.'
},
{
 id:'cv59', s:'Cardiovascular', d:'Pathology',
 q:'A 57-year-old man with an anterior ST-elevation myocardial infarction arrives at a percutaneous coronary intervention center 5 hours after the onset of crushing substernal chest pain. Angiography shows complete thrombotic occlusion of the proximal left anterior descending artery, which is aspirated and stented with restoration of brisk epicardial flow, although the myocardial blush grade remains reduced. Within 2 minutes of restoring flow he develops a wide-complex regular rhythm at 85/min with a left bundle morphology and atrioventricular dissociation that is hemodynamically tolerated and resolves spontaneously after 6 minutes without antiarrhythmic therapy. His troponin I rises to a peak of 220 ng/mL at 12 hours, higher than expected for the territory at risk estimated from the angiogram, and cardiac magnetic resonance imaging on day 2 shows a core of hypointense signal within the infarct on T2*-weighted imaging consistent with intramyocardial hemorrhage, together with areas of microvascular obstruction on early gadolinium imaging. On the third hospital day he suffers a large embolic middle cerebral artery stroke from an unrelated carotid source and dies. At autopsy the anterior wall and septum show a well-demarcated infarct that is strikingly hemorrhagic and red-brown rather than pale, with patchy petechial hemorrhage extending into the surrounding myocardium. Microscopy at the infarct border shows myocytes containing dense, intensely eosinophilic transverse bands spanning the fiber width, corresponding to groups of hypercontracted sarcomeres, with interspersed neutrophils and interstitial hemorrhage.',
 labs:[['Time from symptom onset to reperfusion','5 hours'],['Reperfusion rhythm','Accelerated idioventricular rhythm, 85/min'],['Peak troponin I','220 ng/mL (<0.04)'],['Myocardial blush grade','Reduced despite TIMI 3 flow'],['Cardiac MRI','Microvascular obstruction, intramyocardial hemorrhage'],['Autopsy infarct appearance','Hemorrhagic, red-brown'],['Microscopy','Contraction band necrosis, neutrophils'],['Left ventricular ejection fraction','34% (>=55)'],['Creatinine','1.3 mg/dL (0.6-1.2)'],['Potassium','4.0 mEq/L (3.5-5.0)']],
 ask:'Which mechanism best explains the microscopic finding?',
 c:[
  ['Infiltration of neutrophils 1 to 3 days after infarction', 'Neutrophils are present but do not form contraction bands.'],
  ['Granulation tissue formation', 'This appears after 1 week.'],
  ['Lipofuscin accumulation from aging', 'Lipofuscin is a brown wear-and-tear pigment.'],
  ['Amyloid deposition', 'Amyloid causes restrictive cardiomyopathy.'],
  ['Wavy fibers from stretching of dead myocytes', 'Wavy fibers appear early in nonreperfused infarcts.'],
  ['Calcium influx into injured myocytes after flow is restored, causing hypercontraction', 'Correct. Reperfusion injury causes contraction band necrosis: damaged membranes let calcium flood into cells when blood returns, causing intense hypercontraction. Free radicals, neutrophils and mitochondrial permeability transition also contribute.'],
  ['Coagulative necrosis alone without reperfusion', 'Contraction bands are characteristic of reperfusion.']
 ], a:5,
 k:'Reperfusion injury: contraction band necrosis (Ca²⁺ influx → hypercontraction), free radicals, neutrophil influx; may cause hemorrhagic infarct, reperfusion arrhythmias (AIVR), myocardial stunning.'
},
{
 id:'en35', s:'Endocrine', d:'Pharmacology',
 q:'A 68-year-old man comes to the clinic because of 3 weeks of palpitations, heat intolerance, weight loss of 4 kg and tremor. He has had atrial fibrillation and ischemic cardiomyopathy for several years and has taken amiodarone for 2 years. Thyroid function tests were normal 6 months ago. He has no neck pain. Pulse is 112/min and irregularly irregular, and blood pressure is 132/78 mm Hg. The thyroid gland is normal in size, smooth and nontender, with no nodules. There is a fine tremor of the outstretched hands. He has no proptosis. Color-flow Doppler ultrasonography shows a normal-sized gland with absent vascular flow. A radioactive iodine uptake scan shows almost no uptake.',
 labs:[['TSH','<0.01 µU/mL'],['Free T4','4.6 ng/dL (normal 0.9–1.7)'],['Total T3','210 ng/dL (normal 80–180)'],['TSH receptor antibodies','Negative'],['Thyroid peroxidase antibodies','Negative'],['Interleukin-6','Elevated'],['ESR','28 mm/h']],
 ask:'Which mechanism best explains his thyrotoxicosis, and which treatment is most likely to help?',
 c:[
  ['Amiodarone blocking peripheral conversion of T4 to T3, raising T4 without true thyrotoxicosis; no treatment is needed', 'Amiodarone does inhibit deiodinase and can raise T4 mildly, but a suppressed TSH, high T3 and symptoms show true thyrotoxicosis.'],
  ['Direct toxic injury to thyroid follicular cells by amiodarone, releasing stored hormone (a destructive thyroiditis); treat with glucocorticoids', 'Correct. This is type 2 amiodarone-induced thyrotoxicosis: amiodarone and its metabolite injure follicles, releasing preformed hormone, in a gland that was normal. Uptake is very low and Doppler flow is absent. Thionamides do little because new hormone synthesis is not increased; glucocorticoids reduce the inflammation. Type 1 occurs in an abnormal gland (nodules or latent Graves) when amiodarone\'s large iodine load drives excess synthesis (Jod-Basedow); it shows increased flow and is treated with thionamides (sometimes perchlorate).'],
  ['Wolff-Chaikoff inhibition of hormone synthesis; stop amiodarone and wait', 'Wolff-Chaikoff causes hypothyroidism, not thyrotoxicosis.'],
  ['Excess hormone synthesis from the iodine load in autonomous nodules; treat with methimazole', 'That is type 1; his gland has no nodules, flow is absent and the uptake is very low.'],
  ['Viral subacute granulomatous thyroiditis; treat with NSAIDs', 'De Quervain thyroiditis causes a painful, tender gland after a viral illness.'],
  ['A TSH-secreting pituitary adenoma; treat with octreotide', 'TSH is suppressed, not inappropriately normal or high.'],
  ['Stimulating antibodies against the TSH receptor triggered by amiodarone; treat with radioactive iodine', 'TSH receptor antibodies are negative, and radioiodine will not be taken up by this gland.']
 ], a:1,
 k:'Amiodarone thyrotoxicosis: type 1 = iodine load in abnormal gland (↑flow; thionamides); type 2 = destructive thyroiditis (no flow, low uptake; glucocorticoids). Amiodarone also → hypothyroidism.'
},
{
 id:'en36', s:'Endocrine', d:'Physiology',
 q:'A researcher studies insulin release from isolated rat pancreatic islets. Islets are bathed in solutions containing different glucose concentrations and drugs, and insulin secretion is measured. Membrane potential of beta cells is also recorded.',
 ex:[{t:'table',title:'Insulin secretion and beta-cell membrane potential',head:['Condition','Membrane potential','Insulin secretion'],rows:[['Glucose 3 mM','-70 mV','Low'],['Glucose 15 mM','-40 mV with bursts','High'],['Glucose 15 mM + drug X','-70 mV','Low'],['Glucose 3 mM + glyburide','-40 mV with bursts','High'],['Glucose 15 mM + nifedipine','-40 mV, no bursts','Low']]}],
 ask:'Drug X most likely acts by which mechanism?',
 c:[
  ['Activating GLP-1 receptors', 'GLP-1 agonists increase glucose-dependent insulin release.'],
  ['Closing ATP-sensitive potassium channels', 'This is the action of sulfonylureas, which stimulate secretion.'],
  ['Inhibiting glucokinase', 'This would prevent glucose sensing, but the membrane potential is hyperpolarized despite glucose, pointing to KATP opening.'],
  ['Blocking L-type calcium channels', 'Nifedipine blocks calcium entry without changing the depolarization.'],
  ['Activating PPAR-γ', 'Thiazolidinediones increase insulin sensitivity in peripheral tissues.'],
  ['Inhibiting DPP-4', 'DPP-4 inhibitors raise GLP-1 levels in the body, not in isolated islets.'],
  ['Opening ATP-sensitive potassium channels in beta cells', 'Correct. Glucose metabolism raises ATP, which closes KATP channels, depolarizing the cell, opening voltage-gated calcium channels and triggering insulin exocytosis. Diazoxide opens KATP channels, hyperpolarizing beta cells and blocking insulin release (used for insulinoma). Sulfonylureas such as glyburide close the channel.']
 ], a:6,
 k:'Beta-cell insulin release: glucose → GLUT2 → glucokinase → ↑ATP → close KATP (Kir6.2/SUR1) → depolarize → L-type Ca²⁺ entry → exocytosis. Sulfonylureas close KATP; diazoxide opens it. Activating KATP mutations cause neonatal diabetes.'
},
{
 id:'en37', s:'Endocrine', d:'Immunology',
 q:'A 29-year-old woman at 30 weeks of gestation comes to the clinic because of 3 months of palpitations, heat intolerance, a fine tremor, loose stools and gritty, irritated eyes. She has gained only 3 kg in this pregnancy despite an increased appetite. She has not been treated for any thyroid disorder and takes only prenatal vitamins. Her sister has vitiligo. Temperature is 37.2 C, pulse is 116/min and regular, respirations are 18/min, and blood pressure is 128/58 mm Hg. Her skin is warm and moist with a fine postural tremor and brisk reflexes with a rapid relaxation phase. The thyroid is diffusely enlarged to about twice normal, smooth, non-tender and rubbery, with a palpable thrill and an audible bruit over both lobes. There is symmetric 3-mm proptosis with lid retraction, lid lag on downgaze and conjunctival injection over the rectus insertions, and both shins show non-pitting, peau d\'orange induration with raised flesh-colored plaques. Thyroid studies show an undetectable thyroid-stimulating hormone with an elevated free thyroxine and triiodothyronine, and an assay for antibodies that bind and activate the thyrotropin receptor is strongly positive at more than five times the upper limit of normal. Fetal monitoring shows a baseline heart rate of 180/min with normal variability and no decelerations, and fetal ultrasonography shows a goiter in the fetal neck, an estimated weight below the 10th percentile, and advanced fetal bone maturation with a visible distal femoral epiphysis earlier than expected for gestational age. She is concerned about what this means for her baby, and the maternal-fetal medicine team explains the mechanism before starting propylthiouracil and arranging close fetal surveillance and neonatal thyroid testing.',
 labs:[['TSH','<0.01 microU/mL (0.4-4.0)'],['Free T4','3.6 ng/dL (0.8-1.8)'],['Total T3','368 ng/dL (80-200)'],['Thyrotropin receptor antibody','Strongly positive, >5x upper limit'],['Maternal heart rate','116/min'],['Fetal heart rate','180/min with normal variability'],['Fetal thyroid on ultrasound','Goiter present'],['Estimated fetal weight','<10th percentile'],['Fetal bone maturation','Advanced for gestational age'],['Maternal weight gain','3 kg at 30 weeks']],
 ask:'Which best explains the fetal tachycardia?',
 c:[
  ['Maternal T4 crosses the placenta in large amounts', 'Only small amounts of maternal T4 cross; this does not explain fetal hyperthyroidism.'],
  ['Fetal hypoxia from maternal tachycardia', 'This is not the main mechanism.'],
  ['Maternal TSH stimulates the fetal thyroid', 'TSH does not cross the placenta, and maternal TSH is suppressed.'],
  ['Maternal IgM crosses the placenta', 'IgM does not cross the placenta.'],
  ['Maternal IgG antibodies that stimulate the TSH receptor cross the placenta and stimulate the fetal thyroid', 'Correct. Graves disease is a type II hypersensitivity in which IgG autoantibodies stimulate the TSH receptor. IgG crosses the placenta, so high maternal titers can cause fetal or neonatal hyperthyroidism (tachycardia, goiter, growth restriction).'],
  ['Thyroid peroxidase antibodies destroy the fetal thyroid', 'TPO antibodies do not stimulate the thyroid.'],
  ['Cytotoxic T cells cross and attack the fetal thyroid', 'Graves disease is antibody mediated, and T cells do not cross in this way.']
 ], a:4,
 k:'Graves disease: type II hypersensitivity, stimulating IgG against the TSH receptor (TRAb/TSI); ophthalmopathy and pretibial myxedema from fibroblast activation; maternal TRAb crosses the placenta → fetal/neonatal thyrotoxicosis.'
},
{
 id:'en38', s:'Endocrine', d:'Pathology',
 q:'A 6-week-old girl is brought to the clinic because her parents are worried she is "too sleepy." She feeds slowly, has had prolonged jaundice and has one hard stool every 3 days. She was born at home and did not have newborn screening. Her temperature is 36.2°C (97.2°F). She has a large tongue, a hoarse cry, an umbilical hernia, dry skin and a large anterior fontanelle. Muscle tone is decreased.',
 labs:[['TSH','186 µU/mL (high)'],['Free T4','0.3 ng/dL (low)'],['Total bilirubin','9.2 mg/dL (mostly indirect)'],['Thyroid ultrasound','No thyroid tissue in the neck'],['Technetium scan','Uptake at the base of the tongue']],
 ask:'Which is the most likely cause, and why is early treatment critical?',
 c:[
  ['Thyroid dysgenesis with an ectopic lingual thyroid; thyroid hormone is required for brain development in the first years of life', 'Correct. Thyroid dysgenesis (agenesis, hypoplasia or ectopic gland, often lingual from failed descent along the thyroglossal duct) is the most common cause of congenital hypothyroidism. Thyroid hormone is essential for brain myelination and development, so delays cause permanent intellectual disability.'],
  ['Central hypothyroidism from a pituitary defect; TSH is low', 'TSH is very high, indicating a primary thyroid problem.'],
  ['Thyroid hormone resistance; hormone levels are high', 'In resistance syndromes, T4 is high.'],
  ['Maternal hyperthyroidism; it causes hearing loss', 'Maternal hyperthyroidism would cause fetal hyperthyroidism or transient hypothyroidism, not an ectopic gland.'],
  ['Iodine deficiency; it causes goiter only', 'Iodine deficiency would produce a goiter in the normal location.'],
  ['Hashimoto thyroiditis; it causes autoimmune disease later', 'Hashimoto is rare in infants.'],
  ['Transient neonatal hypothyroidism from maternal antibodies; no treatment is needed', 'The thyroid is ectopic, which is permanent.']
 ], a:0,
 k:'Congenital hypothyroidism: dysgenesis (ectopic/lingual, agenesis) most common, then dyshormonogenesis; signs: lethargy, poor feeding, prolonged jaundice, macroglossia, umbilical hernia, large fontanelle, hypotonia. Early levothyroxine prevents intellectual disability.'
},
{
 id:'en39', s:'Endocrine', d:'Physiology',
 q:'A 24-year-old man with type 1 diabetes for 15 years is brought to the emergency department after his roommate found him confused and sweating. His glucose was 38 mg/dL. He recovers after intravenous dextrose. He reports that he no longer feels shaky or hungry when his blood sugar is low. A researcher measures counterregulatory hormone responses during a controlled insulin-induced hypoglycemia study in this patient and in a healthy volunteer.',
 ex:[{t:'table',title:'Hormone response at glucose 50 mg/dL',head:['Hormone','Healthy volunteer','Patient'],rows:[['Insulin','Falls','No change (injected)'],['Glucagon','Rises 3-fold','No rise'],['Epinephrine','Rises 5-fold','Small rise'],['Cortisol','Rises','Rises'],['Growth hormone','Rises','Rises']]}],
 ask:'Which best explains this patient\'s poor glucagon response?',
 c:[
  ['Excessive cortisol suppressing glucagon', 'Cortisol does not suppress glucagon.'],
  ['High circulating glucagon antibodies', 'These are not the cause.'],
  ['Adrenal insufficiency', 'Cortisol rises normally.'],
  ['Loss of the intra-islet signal from falling beta-cell insulin secretion', 'Correct. Normally, falling insulin from neighboring beta cells is a key trigger for alpha-cell glucagon release during hypoglycemia. In long-standing type 1 diabetes, beta cells are gone and insulin is injected, so this signal is lost. Repeated hypoglycemia also blunts epinephrine and symptoms (hypoglycemia unawareness).'],
  ['Destruction of alpha cells by autoimmunity', 'Alpha cells are preserved in type 1 diabetes.'],
  ['Increased hepatic glycogen stores', 'This would not prevent glucagon secretion.'],
  ['Somatostatinoma', 'There is no tumor.']
 ], a:3,
 k:'Counterregulation to hypoglycemia: ↓insulin (first), ↑glucagon (key), ↑epinephrine, then cortisol and GH. In long-standing T1DM, glucagon response is lost and repeated hypoglycemia blunts epinephrine → hypoglycemia unawareness.'
},
{
 id:'en40', s:'Endocrine', d:'Pharmacology',
 q:'A 62-year-old woman with type 2 diabetes comes to the clinic for follow-up. She takes metformin at the maximum tolerated dose, and her hemoglobin A1c is 7.9%. She lives alone, has had two falls this year and is worried about low blood sugar. She does not want injections. Her estimated GFR is 52 mL/min/1.73 m². Her physician adds a once-daily oral drug that increases glucose-dependent insulin release and lowers glucagon, with low risk of hypoglycemia and no effect on weight.',
 labs:[['Hemoglobin A1c','7.9%'],['eGFR','52 mL/min/1.73 m²'],['BMI','27 kg/m²'],['Lipase','Normal']],
 ask:'This drug most likely acts by which mechanism?',
 c:[
  ['Closing KATP channels on beta cells', 'Sulfonylureas cause hypoglycemia and weight gain.'],
  ['Inhibiting intestinal α-glucosidase', 'Acarbose delays carbohydrate absorption and causes flatulence.'],
  ['Activating GLP-1 receptors directly', 'GLP-1 receptor agonists are mostly injected and cause weight loss.'],
  ['Activating PPAR-γ', 'Thiazolidinediones cause weight gain and fluid retention.'],
  ['Inhibiting SGLT2 in the proximal tubule', 'SGLT2 inhibitors cause glucosuria and weight loss, not incretin effects.'],
  ['Activating AMP kinase in the liver', 'This is metformin, which she already takes.'],
  ['Inhibiting dipeptidyl peptidase-4, prolonging the action of endogenous incretins', 'Correct. DPP-4 inhibitors (sitagliptin, linagliptin) prevent breakdown of GLP-1 and GIP, increasing glucose-dependent insulin release and lowering glucagon. They are weight neutral and rarely cause hypoglycemia alone. Adverse effects include nasopharyngitis and, rarely, pancreatitis.']
 ], a:6,
 k:'DPP-4 inhibitors (-gliptins): ↑GLP-1/GIP → glucose-dependent insulin release, ↓glucagon; weight neutral, low hypoglycemia risk; rare pancreatitis; dose-adjust in kidney disease (except linagliptin).'
},
{
 id:'en41', s:'Endocrine', d:'Histology',
 q:'A 34-year-old woman comes to the clinic because of a painless lump in her neck for 3 months. She received radiation to the neck for Hodgkin lymphoma at age 12. Her pulse is 74/min. There is a firm, 2-cm nodule in the right thyroid lobe and a 1.5-cm firm lymph node in the right lateral neck. Ultrasound shows a hypoechoic nodule with microcalcifications. Fine-needle aspiration is performed, and the thyroid is later removed.',
 labs:[['TSH','1.6 µU/mL'],['Calcitonin','Normal'],['Thyroglobulin','Elevated'],['Molecular testing','BRAF V600E mutation']],
 ask:'Which microscopic finding is most characteristic of this tumor?',
 c:[
  ['Uniform follicles with capsular and vascular invasion', 'This defines follicular carcinoma, which spreads hematogenously.'],
  ['Undifferentiated pleomorphic giant and spindle cells', 'This is anaplastic carcinoma in older patients.'],
  ['Granulomas with multinucleated giant cells', 'This is subacute granulomatous thyroiditis.'],
  ['Dense fibrosis extending into neck muscles', 'This is Riedel thyroiditis.'],
  ['Overlapping cells with clear "ground-glass" nuclei, nuclear grooves and pseudoinclusions, with psammoma bodies', 'Correct. Papillary thyroid carcinoma, the most common thyroid cancer, is diagnosed by nuclear features (Orphan Annie eye nuclei, grooves, intranuclear inclusions); papillae and psammoma bodies are common. Risk factors include childhood radiation. It spreads to cervical lymph nodes but has an excellent prognosis.'],
  ['Lymphoid follicles with germinal centers and Hürthle cells', 'This is Hashimoto thyroiditis.'],
  ['Nests of cells in an amyloid stroma that stains with Congo red', 'This is medullary carcinoma, which makes calcitonin.']
 ], a:4,
 k:'Papillary thyroid carcinoma: most common; childhood radiation; BRAF, RET/PTC; Orphan Annie nuclei, grooves, pseudoinclusions, psammoma bodies; lymphatic spread to cervical nodes; excellent prognosis.'
},
{
 id:'en42', s:'Endocrine', d:'Pathology',
 q:'A 28-year-old woman comes to the clinic because she has had no menstrual periods for 8 months and has noticed milky fluid leaking from both breasts. She has also had headaches and decreased libido. She is not pregnant, takes no medications and has no history of kidney or thyroid disease. Her visual fields are full. Bone density testing shows osteopenia. MRI of the pituitary is obtained.',
 labs:[['β-hCG','Negative'],['Prolactin','210 ng/mL (high)'],['TSH','2.0 µU/mL'],['LH','1.2 mIU/mL (low)'],['FSH','2.4 mIU/mL (low)'],['Estradiol','18 pg/mL (low)'],['Creatinine','0.7 mg/dL'],['MRI','7-mm pituitary adenoma']],
 ask:'Which is the most appropriate first treatment, and how does it work?',
 c:[
  ['Octreotide, a somatostatin analog', 'Somatostatin analogs treat growth hormone- and TSH-secreting adenomas.'],
  ['Levothyroxine', 'She is euthyroid; hypothyroidism is a cause of high prolactin only when TSH is high.'],
  ['Estrogen replacement alone', 'This does not treat the tumor or the galactorrhea.'],
  ['Radiation therapy', 'Radiation is rarely used and not first line.'],
  ['Transsphenoidal surgery for all microadenomas', 'Surgery is reserved for patients who do not respond to or cannot tolerate medication.'],
  ['Cabergoline, a dopamine D2 agonist that suppresses prolactin release and shrinks the tumor', 'Correct. Prolactinomas are the most common pituitary adenomas. Prolactin inhibits GnRH, causing amenorrhea, low estrogen and bone loss. Dopamine agonists (cabergoline, bromocriptine) are first line; they lower prolactin and shrink the adenoma.'],
  ['Haloperidol', 'Dopamine antagonists raise prolactin.']
 ], a:5,
 k:'Prolactinoma: galactorrhea, amenorrhea, infertility, low libido, bone loss (prolactin inhibits GnRH); macroadenomas cause bitemporal hemianopia. First line: dopamine agonists (cabergoline, bromocriptine). Exclude pregnancy, drugs (antipsychotics), hypothyroidism, kidney disease.'
},
{
 id:'en43', s:'Endocrine', d:'Physiology',
 q:'A 58-year-old woman is referred for bone pain and weakness. She underwent Roux-en-Y gastric bypass 9 years ago, lost 52 kg, and has not taken the prescribed multivitamin, calcium citrate or vitamin D supplements for the past 6 years; she also avoids dairy because of lactose intolerance, works night shifts, rarely goes outdoors in daylight and covers her skin when she does. For 14 months she has had deep, dull, aching pain in the pelvis, ribs, hips and lower back that is worse on weight bearing and tender to pressure, and over the past 6 months she has had increasing difficulty rising from a chair, climbing stairs and lifting her arms overhead, with a waddling gait. She has had two low-trauma rib fractures. She has had no fever, weight loss or night sweats, takes no glucocorticoids or anticonvulsants, and her thyroid function and serum protein electrophoresis are normal. Temperature is 36.8 C, pulse is 74/min, respirations are 16/min, and blood pressure is 128/78 mm Hg. She has symmetric proximal muscle weakness graded 4-/5 at the hip and shoulder girdles with normal sensation and normal creatine kinase, tenderness on sternal and pelvic compression, and no joint swelling. Radiographs show generalized osteopenia with a transverse lucent band crossing the medial cortex of the left femoral neck perpendicular to the cortex, and bone scintigraphy shows focal uptake at that site and at several ribs. A physiology class reviews her laboratory studies to trace the hormonal cascade, noting a profoundly low 25-hydroxyvitamin D with a markedly elevated parathyroid hormone, a low-normal calcium, a frankly low phosphate with an elevated fractional excretion of phosphate, a high alkaline phosphatase and a normal creatinine.',
 labs:[['25-hydroxyvitamin D','6 ng/mL (30-100)'],['1,25-dihydroxyvitamin D','26 pg/mL (18-72)'],['Parathyroid hormone','312 pg/mL (15-65)'],['Calcium','8.5 mg/dL (8.5-10.2)'],['Phosphate','1.9 mg/dL (2.5-4.5)'],['Fractional excretion of phosphate','32% (<20)'],['Alkaline phosphatase','412 U/L (36-120)'],['Creatinine','0.8 mg/dL (0.6-1.2)'],['Creatine kinase','76 U/L (30-200)'],['24-hour urine calcium','42 mg (100-300)']],
 ask:'Which action of the elevated hormone best explains her low serum phosphate?',
 c:[
  ['Increasing phosphate secretion in the collecting duct', 'Phosphate is handled mainly in the proximal tubule.'],
  ['Inhibiting the sodium-phosphate cotransporter in the proximal tubule', 'Correct. PTH decreases phosphate reabsorption by reducing NaPi-2a/2c in the proximal tubule, causing phosphaturia. It also increases calcium reabsorption in the distal tubule, bone resorption, and 1α-hydroxylase activity. Secondary hyperparathyroidism from vitamin D deficiency causes low calcium and phosphate with osteomalacia.'],
  ['Inhibiting 1α-hydroxylase', 'PTH stimulates 1α-hydroxylase.'],
  ['Increasing FGF23 release from the parathyroid gland', 'FGF23 comes from osteocytes.'],
  ['Stimulating osteoblasts to deposit phosphate in bone', 'PTH mainly increases bone resorption (via RANKL), which releases phosphate.'],
  ['Increasing intestinal phosphate absorption', 'This would raise phosphate; it is the action of calcitriol.'],
  ['Stimulating calcium reabsorption in the proximal tubule', 'PTH acts on calcium in the distal convoluted tubule.']
 ], a:1,
 k:'PTH: ↑bone resorption (RANKL), ↑distal Ca²⁺ reabsorption, ↓proximal phosphate reabsorption (NaPi), ↑1α-hydroxylase. Vitamin D deficiency → secondary hyperparathyroidism, low-normal Ca, low phosphate, osteomalacia/rickets.'
},
{
 id:'et40', s:'Ethics & communication', d:'Ethics',
 q:'A 79-year-old man is in the intensive care unit after a massive stroke. He is unresponsive and on a ventilator, and the neurologist expects that he will not regain the ability to communicate. He has no written advance directive. His wife of 50 years is his legal surrogate. She says that he often told her, after his brother spent a year on a ventilator, "If I can\'t talk to you or know who you are, I don\'t want machines keeping me going." She personally hopes he will survive and is struggling with the decision. The team asks her to make a decision about continuing life support.',
 labs:[['Glasgow Coma Scale','4'],['CT head','Large left MCA infarct with midline shift'],['EEG','Diffuse slowing, no seizures']],
 ask:'Which standard should the wife use in making this decision?',
 c:[
  ['What their adult children vote for', 'The legal surrogate decides, guided by his wishes.'],
  ['What most people in his situation would choose', 'A reasonable-person standard is not used when his own views are known.'],
  ['What her husband would choose based on his known values and prior statements', 'Correct. Substituted judgment asks the surrogate to decide as the patient would have, using his expressed wishes and values. It takes priority over the surrogate\'s own preferences. Best-interest standards apply only when the patient\'s wishes are unknown.'],
  ['What the medical team thinks is best', 'The team guides but does not decide for a patient with a surrogate.'],
  ['What she herself wants for her husband', 'The surrogate\'s own wishes are not the standard.'],
  ['Continue all treatment until a court decides', 'Court involvement is not needed when a surrogate and known wishes exist.'],
  ['What the hospital ethics committee decides', 'The committee helps resolve conflicts but is not the decision-maker.']
 ], a:2,
 k:'Surrogate decision-making: (1) advance directive; (2) substituted judgment (what the patient would want); (3) best interest (when wishes unknown). Surrogate\'s own preferences do not govern.'
},
{
 id:'et41', s:'Ethics & communication', d:'Behavioral science',
 q:'A 58-year-old man with newly diagnosed type 2 diabetes comes to the clinic for follow-up. Two weeks ago he was given a pamphlet on diabetes and a new prescription for metformin. Today he says he has not started the medicine because "the paper said it could hurt my kidneys and I was scared." When asked to read the label of his prescription bottle aloud, he says he forgot his glasses. He finished school through the 8th grade and works as a mechanic. He is articulate and asks thoughtful questions.',
 labs:[['Hemoglobin A1c','8.6%'],['eGFR','88 mL/min/1.73 m²']],
 ask:'Which approach is most appropriate to improve his understanding and adherence?',
 c:[
  ['Ask him directly, in front of staff, whether he can read', 'Doing so can cause shame; a private, nonjudgmental approach is better.'],
  ['Explain using detailed medical terms so he learns the vocabulary', 'Jargon worsens comprehension.'],
  ['Give him a longer, more detailed pamphlet', 'More written material does not help someone who has trouble reading.'],
  ['Use plain language and pictures, focus on a few key points, and confirm understanding with teach-back', 'Correct. Signs such as excuses to avoid reading suggest limited health literacy, which is common and not related to intelligence. Plain language, visual aids, prioritized key messages and teach-back improve understanding. A universal-precautions approach treats all patients as possibly having limited literacy.'],
  ['Refer him to an adult literacy program before starting medication', 'Literacy programs may help later, but care should not be delayed.'],
  ['Tell him that metformin does not cause any side effects', 'This is inaccurate and does not build understanding.'],
  ['Switch to insulin because pills are confusing', 'Insulin is more complex and not indicated for this reason.']
 ], a:3,
 k:'Health literacy: signs include forgetting glasses, incomplete forms, nonadherence. Use plain language, limit to 2–3 key points, pictures, teach-back; universal precautions for all patients.'
},
{
 id:'et42', s:'Ethics & communication', d:'Ethics',
 q:'A 45-year-old man is brought to the emergency department after being found unconscious on the street. He has no identification. He has a large subdural hematoma with midline shift, and the neurosurgeon recommends emergency craniotomy. No family or friends can be reached despite police efforts. There is no record of him in the hospital system. He is intubated and unresponsive.',
 labs:[['Glasgow Coma Scale','5'],['CT head','Acute left subdural hematoma, 12-mm midline shift'],['Blood alcohol','Not detected'],['INR','1.0']],
 ask:'Which is the most appropriate basis for deciding whether to operate?',
 c:[
  ['Do not operate because there is no consent', 'Implied consent applies in emergencies.'],
  ['The best-interest standard, proceeding with surgery as a reasonable person would want', 'Correct. When a patient lacks capacity, has no known wishes and has no available surrogate, clinicians act in the patient\'s best interest. In an emergency, implied consent allows life-saving treatment.'],
  ['Ask the ethics committee to vote before surgery', 'The committee is not needed in an emergency.'],
  ['Wait for a court-appointed guardian before surgery', 'Delay would cause death or serious harm; emergency treatment does not need a guardian.'],
  ['Substituted judgment based on his likely values', 'Substituted judgment requires knowledge of the patient\'s values, which is not available.'],
  ['Provide only comfort care until he is identified', 'Withholding life-saving care without known wishes is not appropriate.'],
  ['Let the hospital administrator decide', 'Administrators are not surrogate decision-makers.']
 ], a:1,
 k:'Best-interest standard: used when the patient lacks capacity and has no known wishes or surrogate; emergency exception (implied consent) permits life-saving treatment.'
},
{
 id:'et43', s:'Ethics & communication', d:'Ethics',
 q:'A 74-year-old woman with advanced COPD is admitted with respiratory failure. She is drowsy, confused and unable to communicate. Her daughter brings a living will signed 2 years ago, stating that she does not want mechanical ventilation if she has "a terminal illness with no reasonable chance of recovery." Her pulmonologist believes this episode is triggered by a pneumonia that is likely treatable, and that she has a good chance of returning to her baseline, where she lives independently. Her daughter says her mother would want a short trial of ventilation in that case.',
 labs:[['Arterial pH','7.21'],['PaCO2','82 mm Hg'],['PaO2','52 mm Hg'],['Chest x-ray','Right lower lobe consolidation']],
 ask:'Which is the most appropriate interpretation of the living will?',
 c:[
  ['It is invalid because it was signed 2 years ago', 'Advance directives do not expire with time.'],
  ['It forbids all mechanical ventilation in any situation', 'The document limits its refusal to terminal illness without reasonable chance of recovery.'],
  ['Treatment must be limited to noninvasive comfort measures only', 'Her document does not require comfort care only in reversible situations.'],
  ['The physician should decide without involving the daughter', 'The surrogate should be involved when the patient lacks capacity.'],
  ['It does not clearly apply, because her current illness is potentially reversible; decide with the surrogate using substituted judgment', 'Correct. A living will applies to the situations it describes. When the patient\'s condition does not match (here, a likely reversible exacerbation), the surrogate helps interpret her values. A time-limited ventilation trial fits her stated wishes.'],
  ['The daughter\'s wishes override the living will', 'The daughter interprets the mother\'s wishes; she does not override them.'],
  ['A court order is required before ventilation', 'Courts are not needed when the document and surrogate are available.']
 ], a:4,
 k:'Living will: instructions for specific situations (often terminal illness or permanent unconsciousness). If the situation is not covered, the surrogate interprets the patient\'s values; time-limited trials are reasonable.'
},
{
 id:'et44', s:'Ethics & communication', d:'Ethics',
 q:'A 68-year-old man with metastatic pancreatic cancer is in the intensive care unit with septic shock and multiorgan failure. He lacks capacity. Three months ago he signed a durable power of attorney for health care naming his longtime partner as his agent, and told her he did not want CPR or prolonged life support if he was dying. His partner requests a DNR order and a shift to comfort care. His two adult sons, who had not seen him in several years, arrive and angrily insist that "everything be done."',
 labs:[['Lactate','8.4 mmol/L'],['Creatinine','3.6 mg/dL'],['Norepinephrine dose','High and rising'],['Total bilirubin','9.8 mg/dL']],
 ask:'Whose decision should guide his care?',
 c:[
  ['The ICU physician, because the family disagrees', 'The physician does not override a valid agent following the patient\'s wishes.'],
  ['A court, which must decide before any change', 'Court involvement is a last resort when conflicts cannot otherwise be resolved.'],
  ['The hospital ethics committee, which makes the final decision', 'Ethics committees advise and mediate but do not replace the agent.'],
  ['Continue full treatment until all family members agree', 'This would ignore the patient\'s known wishes.'],
  ['His sons, because they are blood relatives', 'Biologic relationship does not override a legally appointed agent.'],
  ['His partner, as his appointed health care agent applying his stated wishes', 'Correct. A durable power of attorney for health care names the decision-maker, who takes priority over relatives who would otherwise be default surrogates. The agent should use substituted judgment. The team should still meet with the sons, explain his wishes and offer support.'],
  ['A majority vote of the partner and sons', 'Decisions are not made by family vote.']
 ], a:5,
 k:'Durable power of attorney for health care (health care proxy) designates the surrogate and outranks default family hierarchy; the agent applies substituted judgment. Meet with dissenting family; ethics consult if needed.'
},
{
 id:'et45', s:'Ethics & communication', d:'Behavioral science',
 q:'A 52-year-old woman who immigrated from Southeast Asia 2 years ago comes to the clinic for follow-up of type 2 diabetes. Her glucose has worsened over 3 months. With help from a professional interpreter, she says she has been drinking a bitter melon tea recommended by her family\'s traditional healer and has cut her metformin dose in half because "too much Western medicine makes the body hot." The resident thinks she is being nonadherent and plans to tell her to stop the tea.',
 labs:[['Hemoglobin A1c','9.2% (previously 7.4%)'],['Creatinine','0.8 mg/dL'],['ALT','24 U/L']],
 ask:'Which is the most appropriate next step by the physician?',
 c:[
  ['Ask her family members to make sure she takes the full dose', 'Involving family without her agreement does not respect her autonomy.'],
  ['Refer her to a cultural liaison and avoid discussing her beliefs', 'Avoiding the topic misses the chance to understand her.'],
  ['Use her teenage son as the interpreter at the next visit', 'Professional interpreters are preferred; family interpreters can distort information.'],
  ['Document noncompliance and discharge her from the practice', 'This abandons the patient.'],
  ['Switch her to insulin because she cannot be trusted with pills', 'This is unjustified and does not address her concerns.'],
  ['Tell her that traditional remedies are dangerous and must be stopped', 'Dismissing her beliefs damages trust and usually lowers adherence.'],
  ['Ask open-ended questions about her beliefs and goals, and work with her to fit the treatment plan to them', 'Correct. Cultural humility means exploring the patient\'s explanatory model of illness, respecting her beliefs and negotiating a shared plan (for example, continuing the tea if safe while restoring the metformin dose). This builds trust and improves adherence.']
 ], a:6,
 k:'Cultural humility: explore the patient\'s explanatory model (what she thinks causes the illness and how it should be treated), respect beliefs, negotiate a plan; use professional interpreters.'
},
{
 id:'et46', s:'Ethics & communication', d:'Ethics',
 q:'An 81-year-old woman with advanced heart failure and a do-not-resuscitate order is scheduled for surgical repair of a hip fracture to relieve pain and allow her to sit up. She has full decision-making capacity. The anesthesiologist explains that general anesthesia often causes low blood pressure and may require brief interventions such as vasopressors or short-term airway support, and that the hospital policy does not automatically suspend DNR orders in the operating room. The patient says she wants the surgery for comfort but does not want to be kept alive "on machines."',
 labs:[['Ejection fraction','20%'],['NYHA class','IV'],['Hemoglobin','10.4 g/dL']],
 ask:'Which is the most appropriate approach to her DNR order during surgery?',
 c:[
  ['Discuss with her which specific interventions she accepts during surgery and document a goal-directed plan', 'Correct. DNR orders are not automatically suspended in the operating room. "Required reconsideration" means discussing which procedures (vasopressors, brief intubation, defibrillation, chest compressions) she would accept, and documenting her choices.'],
  ['Suspend the DNR order automatically for the entire perioperative period', 'Automatic suspension ignores her autonomy.'],
  ['Let the surgeon decide in the moment', 'Decisions should reflect the patient\'s values, discussed in advance.'],
  ['Require an ethics committee review before surgery', 'This is not needed when the patient can decide.'],
  ['Keep the DNR order and refuse to give any vasopressors', 'Many anesthetic interventions are routine and may be acceptable to her.'],
  ['Ask her family to decide during surgery if a problem arises', 'She has capacity and should decide now.'],
  ['Cancel surgery because DNR patients cannot receive anesthesia', 'DNR status does not bar surgery.']
 ], a:0,
 k:'DNR in the operating room: not automatically suspended; "required reconsideration" with the patient to define acceptable interventions (full, procedure-directed, or goal-directed). POLST translates wishes into medical orders across settings.'
},
{
 id:'et47', s:'Ethics & communication', d:'Ethics',
 q:'A 52-year-old woman signs a consent form for a laparoscopic cholecystectomy after a long discussion with the attending surgeon, who tells her, "I will be doing your operation." On the morning of surgery the attending is delayed at another hospital. Without informing the patient, he asks a surgical colleague who is not part of her care to perform the entire operation while he is away; the colleague is credentialed and competent. The patient is already sedated in the holding area when this arrangement is made. The operation goes well. Afterward, the patient thanks the attending for operating on her, and he says nothing to correct her. A resident who scrubbed the case is troubled and asks for guidance.',
 ask:'Which statement best describes the ethical problem?',
 c:[
  ['The only issue is the resident’s participation, which required separate consent', 'Trainee involvement should be disclosed, but the central breach here is the undisclosed substitution of the primary surgeon.'],
  ['The patient should be told only if she asks who performed the operation', 'Disclosure here does not depend on the patient happening to ask the right question.'],
  ['There is no problem because consent forms name the hospital rather than individuals', 'When the patient has been told a named surgeon will operate, that representation is part of what she agreed to.'],
  ['The problem is resolved as long as the attending bills under the operating surgeon’s name', 'Accurate billing is required, yet it does nothing to repair the patient’s uninformed consent.'],
  ['There is no problem because the substitute surgeon was credentialed and the outcome was good', 'Competence and a good result do not supply the agreement the patient was never asked for.'],
  ['Substituting a different primary surgeon without the patient’s knowledge or agreement invalidates her consent and should be disclosed to her', 'Consent is given to a specific plan, including who will perform the operation, when the patient has been told that. Swapping the primary surgeon without telling her deprives her of that choice, and the competence of the substitute does not cure it. She should be told what happened, and the institution should address the practice.']
 ], a:5,
 k:'Consent extends to who performs the operation when the patient has been told; substituting the primary surgeon without her knowledge invalidates consent and requires disclosure.'
},
{
 id:'et48', s:'Ethics & communication', d:'Ethics',
 q:'A 34-year-old man is in the intensive care unit 3 days after a gunshot wound to the head. He is on a ventilator. He is not sedated or paralyzed, his core temperature is 36.8°C (98.2°F), his blood pressure is supported with low-dose vasopressors, and electrolytes and glucose are normal. He has no response to painful stimuli. His pupils are fixed and dilated. Corneal, gag, cough and oculocephalic reflexes are absent. During apnea testing, he makes no respiratory effort as his PaCO2 rises from 40 to 68 mm Hg.',
 labs:[['Sodium','142 mEq/L'],['Glucose','118 mg/dL'],['Toxicology screen','Negative'],['PaCO2 at end of apnea test','68 mm Hg'],['Arterial pH at end of apnea test','7.18']],
 ask:'Which statement about this patient is most accurate?',
 c:[
  ['He cannot be declared dead while his heart is beating', 'Death can be declared by neurologic criteria with a beating heart.'],
  ['The family must consent before he can be declared dead', 'Death determination is a medical one; families are informed, not asked for consent.'],
  ['He meets criteria for death by neurologic criteria (brain death) and is legally dead', 'Correct. Brain death requires an established cause, exclusion of confounders (sedatives, hypothermia, metabolic disturbance), coma, absent brainstem reflexes and a positive apnea test (no breathing with PaCO2 ≥60 mm Hg or a rise of ≥20 above baseline). Brain death is legal death; the ventilator supports organs, and organ donation may be discussed by the organ procurement organization.'],
  ['He is in a minimally conscious state', 'He has no signs of awareness.'],
  ['He is in a persistent vegetative state', 'Patients in a vegetative state have brainstem function, including breathing and sleep-wake cycles.'],
  ['He has locked-in syndrome', 'Locked-in patients are conscious and can move their eyes vertically.'],
  ['An EEG is required in all cases before declaring brain death', 'Ancillary tests are needed only when the clinical exam or apnea test cannot be completed.']
 ], a:2,
 k:'Brain death: irreversible coma, absent brainstem reflexes, apnea (no breaths at PaCO2 ≥60 or +20); exclude confounders; legal death. Vegetative state: brainstem intact, sleep-wake cycles, no awareness.'
},
{
 id:'gi43', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 67-year-old man with atrial fibrillation takes warfarin, and his INR has been stable at 2.5 for a year. He also takes phenytoin for a seizure disorder. He bought an over-the-counter medication for heartburn 2 weeks ago and takes it twice daily. He now comes to the clinic because of gum bleeding, easy bruising and unsteady gait. He has nystagmus on lateral gaze and an ataxic gait. He has several large bruises on his arms.',
 labs:[['INR','5.8'],['Phenytoin level','28 µg/mL (therapeutic 10–20)'],['Hemoglobin','12.8 g/dL'],['Platelet count','212,000/mm³'],['Creatinine','1.1 mg/dL']],
 ask:'The heartburn medication most likely caused these findings by which mechanism?',
 c:[
  ['Direct inhibition of vitamin K epoxide reductase', 'This is warfarin\'s mechanism, not the heartburn drug.'],
  ['Displacement of warfarin from albumin by antacid aluminum', 'Aluminum antacids reduce absorption of some drugs but do not raise INR this way.'],
  ['Inhibition of vitamin K absorption from reduced acid', 'Acid suppression does not significantly impair vitamin K absorption.'],
  ['Inhibition of platelet aggregation', 'H2 blockers do not affect platelets.'],
  ['Induction of hepatic CYP450 enzymes', 'Induction would lower warfarin and phenytoin levels.'],
  ['Decreased renal excretion of phenytoin', 'Phenytoin is cleared mainly by the liver.'],
  ['Inhibition of hepatic cytochrome P450 enzymes, raising warfarin and phenytoin levels', 'Correct. Cimetidine, an H2 receptor blocker, inhibits several CYP450 enzymes, raising levels of warfarin, phenytoin, theophylline and others. It also has antiandrogenic effects (gynecomastia) and reduces renal creatinine secretion. Famotidine has few interactions.']
 ], a:6,
 k:'Cimetidine: H2 blocker that inhibits CYP450 (↑warfarin, phenytoin, theophylline), antiandrogenic (gynecomastia, impotence), ↓renal creatinine secretion, crosses BBB (confusion in elderly). Famotidine has fewer interactions.'
},
{
 id:'gi44', s:'Gastrointestinal', d:'Microbiology',
 q:'A 27-year-old woman at 30 weeks\' gestation is brought to the emergency department because of nausea, vomiting, dark urine and confusion for 4 days. She returned 6 weeks ago from visiting family in South Asia, where there was flooding and she drank well water. Her temperature is 37.9°C (100.2°F). She is jaundiced and drowsy, with asterixis. The liver is not enlarged. Fetal heart tones are present.',
 labs:[['ALT','2,140 U/L'],['AST','1,880 U/L'],['Total bilirubin','12.4 mg/dL'],['INR','2.8'],['Glucose','62 mg/dL'],['Platelet count','138,000/mm³'],['Anti-HAV IgM','Negative'],['HBsAg','Negative'],['Anti-HCV','Negative'],['Anti-HEV IgM','Positive']],
 ask:'Which is the most accurate statement about this infection?',
 c:[
  ['It is transmitted by the fecal-oral route and has a high risk of fulminant hepatitis in pregnancy', 'Correct. Hepatitis E is a nonenveloped RNA virus spread through contaminated water (genotypes 1 and 2) or undercooked pork (genotype 3). It is usually self-limited but causes fulminant liver failure in pregnant women, with high maternal mortality.'],
  ['It is a DNA virus that commonly causes chronic hepatitis in pregnancy', 'HEV is an RNA virus, and chronic infection occurs mainly in immunosuppressed patients.'],
  ['It is reliably prevented by the hepatitis A vaccine', 'Hepatitis A vaccine does not protect against hepatitis E.'],
  ['Vaccination of the mother during pregnancy will treat the infection', 'Vaccination is not a treatment, and HEV vaccines are not widely available.'],
  ['It requires coinfection with hepatitis B', 'This describes hepatitis D.'],
  ['It is transmitted mainly by blood transfusion', 'Blood-borne transmission is possible but uncommon; water-borne spread is typical.'],
  ['It causes most cases of hepatocellular carcinoma worldwide', 'HBV and HCV are the main viral causes of liver cancer.']
 ], a:0,
 k:'Hepatitis E: nonenveloped (+)ssRNA, fecal-oral (water), acute self-limited; high mortality (fulminant hepatitis) in pregnancy; chronic infection in transplant recipients; genotype 3 from pork/deer.'
},
{
 id:'gi45', s:'Gastrointestinal', d:'Pathology',
 q:'A 41-year-old woman comes to the clinic because of early satiety, epigastric discomfort and weight loss of 9 kg (20 lb) over 4 months. She has no history of Helicobacter pylori infection, and her diet is varied. Her mother died of stomach cancer at age 44. She has a firm, nontender lymph node above the left clavicle. Endoscopy shows a thick, rigid stomach wall that does not distend with air, without a discrete mass. Biopsy is obtained.',
 labs:[['Hemoglobin','11.2 g/dL'],['Albumin','3.0 g/dL'],['CEA','12 ng/mL'],['Biopsy','Single infiltrating cells with intracellular mucin pushing the nucleus to the side'],['Immunohistochemistry','Loss of E-cadherin']],
 ask:'Which feature best explains the growth pattern of this tumor?',
 c:[
  ['Hypergastrinemia from a gastrinoma', 'This causes ulcers and carcinoid tumors.'],
  ['Loss of E-cadherin, so tumor cells do not stick together and infiltrate the wall diffusely', 'Correct. Diffuse-type gastric adenocarcinoma has signet ring cells that infiltrate the wall singly, causing linitis plastica (leather-bottle stomach). Loss of E-cadherin (CDH1; germline in hereditary diffuse gastric cancer) prevents cell adhesion. It is not linked to H pylori or intestinal metaplasia and has a poor prognosis.'],
  ['Intestinal metaplasia from chronic H pylori gastritis', 'This is the pathway for intestinal-type gastric cancer, which forms glandular masses.'],
  ['Activating KIT mutations in interstitial cells of Cajal', 'This describes gastrointestinal stromal tumors.'],
  ['Chronic antigen stimulation of marginal zone B cells', 'This describes MALT lymphoma.'],
  ['Nitrosamine exposure from smoked foods', 'This is a risk factor for intestinal-type cancer.'],
  ['Germline APC mutation', 'APC mutations cause familial adenomatous polyposis.']
 ], a:1,
 k:'Gastric adenocarcinoma: intestinal type (H pylori, nitrosamines, atrophic gastritis; glandular, lesser curvature) vs diffuse type (signet ring cells, linitis plastica, E-cadherin/CDH1 loss, not H pylori). Spread: Virchow node, Sister Mary Joseph nodule, Krukenberg tumor.'
},
{
 id:'gi46', s:'Gastrointestinal', d:'Anatomy',
 q:'A 67-year-old man comes to the clinic because of a bulge in his right groin for 6 months. It appears when he stands or strains and disappears when he lies down. He has chronic cough from COPD and strains at stool. He has had no pain or vomiting. On examination with the patient standing, there is a bulge above the inguinal ligament that pushes directly forward against the examiner\'s fingertip through the posterior wall of the inguinal canal, medial to the inferior epigastric vessels. It does not descend into the scrotum. At surgery, the defect is found in the posterior wall of the canal.',
 labs:[['Ultrasound','Hernia sac medial to inferior epigastric vessels'],['Testes','Normal bilaterally']],
 ask:'This hernia passes through which region?',
 c:[
  ['Obturator canal', 'Obturator hernias occur in thin elderly women and compress the obturator nerve.'],
  ['Deep inguinal ring lateral to the inferior epigastric vessels', 'This is the route of an indirect hernia, through a patent processus vaginalis.'],
  ['Inguinal (Hesselbach) triangle, bounded by the inferior epigastric vessels, rectus abdominis and inguinal ligament', 'Correct. Direct inguinal hernias protrude through a weak transversalis fascia in Hesselbach triangle, medial to the inferior epigastric vessels. They are acquired, common in older men with increased abdominal pressure, and rarely enter the scrotum.'],
  ['Linea alba above the umbilicus', 'This is an epigastric hernia.'],
  ['Semilunar line (Spigelian hernia)', 'Spigelian hernias occur at the lateral border of the rectus.'],
  ['Femoral canal below the inguinal ligament', 'Femoral hernias lie below the inguinal ligament, lateral to the pubic tubercle, and are more common in women.'],
  ['Lumbar triangle', 'Lumbar hernias occur in the back.']
 ], a:2,
 k:'Direct inguinal hernia: Hesselbach triangle, medial to inferior epigastric vessels, through transversalis fascia, older men. Indirect: deep ring, lateral to vessels, patent processus vaginalis, can enter scrotum, infants. Femoral: below ligament, women, highest strangulation risk. "MDs don\'t LIe": Medial Direct, Lateral Indirect.'
},
{
 id:'gi47', s:'Gastrointestinal', d:'Physiology',
 q:'A 52-year-old woman comes to the clinic because of fatigue for 6 months. She had a Roux-en-Y gastric bypass 5 years ago, in which food bypasses the stomach and duodenum and passes directly into the jejunum. She takes a multivitamin. She has been taking oral ferrous sulfate for 3 months together with a proton pump inhibitor, with no improvement in her hemoglobin. She has pale conjunctivae and spoon-shaped nails.',
 labs:[['Hemoglobin','8.9 g/dL'],['MCV','70 fL'],['Ferritin','5 ng/mL'],['Transferrin saturation','5%'],['Vitamin B12','310 pg/mL'],['Stool occult blood','Negative'],['Tissue transglutaminase IgA','Negative']],
 ask:'Which best explains her failure to absorb oral iron?',
 c:[
  ['Loss of intrinsic factor production', 'Intrinsic factor is needed for B12, not iron.'],
  ['Celiac disease damaging the jejunum', 'Celiac serology is negative.'],
  ['Increased hepcidin from inflammation blocking ferroportin', 'Hepcidin is low in iron deficiency.'],
  ['Food bypasses the duodenum, where DMT1 absorbs iron, and acid suppression reduces conversion of ferric to ferrous iron', 'Correct. Nonheme iron is absorbed mainly in the duodenum: duodenal cytochrome b reduces Fe³⁺ to Fe²⁺, which enters cells through DMT1 and leaves via ferroportin. Gastric acid helps keep iron soluble and reduced. Gastric bypass and PPIs both impair this; intravenous iron is often needed.'],
  ['Increased fecal iron loss from bile salts', 'This is not a mechanism of iron deficiency.'],
  ['Bacterial overgrowth in the terminal ileum consuming iron', 'Iron is not absorbed in the ileum.'],
  ['Pancreatic insufficiency', 'Pancreatic enzymes are not needed for iron absorption.']
 ], a:3,
 k:'Iron absorption: duodenum; Fe³⁺ → Fe²⁺ (duodenal cytochrome b, acid, vitamin C) → DMT1 → ferroportin (blocked by hepcidin) → transferrin. Bypass surgery and PPIs impair absorption.'
},
{
 id:'gi48', s:'Gastrointestinal', d:'Anatomy',
 q:'A 31-year-old woman comes to the clinic because of severe pain during and for an hour after bowel movements for 5 weeks, with a streak of bright red blood on the toilet paper. The pain is sharp and tearing, and she now avoids having bowel movements, which has made her stools harder. Symptoms began after a week of constipation. She has no diarrhea, weight loss, fever or abdominal pain. On gentle separation of the buttocks, there is a 1-cm longitudinal tear in the anoderm in the posterior midline, extending from just below the dentate line to the anal verge, with a small skin tag at its outer end. Digital examination is not attempted because of pain. The anal sphincter is visibly contracted.',
 ask:'Which feature of the anal canal best explains why this lesion is so painful and tends to occur in the posterior midline?',
 c:[
  ['The tear is lined by columnar epithelium, which is more sensitive to stool', 'Below the pectinate line, the lining is squamous.'],
  ['Venous drainage below the pectinate line goes to the portal system, causing congestion', 'Below the line, veins drain to the systemic inferior rectal veins.'],
  ['The posterior midline contains the most lymphatic drainage to inguinal nodes, which become inflamed', 'Lymph drainage does not explain the pain or location.'],
  ['The external sphincter is supplied by autonomic fibers that cause spasm', 'The external sphincter is skeletal muscle supplied by the pudendal nerve; the internal sphincter is smooth muscle.'],
  ['The tear lies below the pectinate (dentate) line, which has somatic innervation from the inferior rectal (pudendal) nerve, and the posterior midline has the poorest blood supply, which raised internal sphincter tone reduces further', 'Correct. An anal fissure is a tear in the anoderm below the pectinate line. That region is supplied by somatic pudendal branches, so it is very painful, unlike lesions above the line (visceral innervation, such as internal hemorrhoids), which are painless. Most fissures occur in the posterior midline, where perfusion is lowest; internal sphincter spasm further reduces blood flow and prevents healing. Treatment includes fiber, sitz baths and topical nitrates or calcium channel blockers to relax the sphincter. Off-midline fissures suggest Crohn disease, cancer, infection or HIV.'],
  ['Thrombosis of an external hemorrhoid causes the tear', 'Thrombosed external hemorrhoids form a painful bluish lump, not a longitudinal tear.'],
  ['The tear lies above the pectinate line, which is supplied by visceral fibers that sense stretch', 'Lesions above the line are painless.']
 ], a:4,
 k:'Anal fissure: posterior midline tear below pectinate line (somatic pudendal innervation → pain), poor posterior perfusion + internal sphincter spasm; off-midline → Crohn, HIV, cancer.'
},
{
 id:'gi49', s:'Gastrointestinal', d:'Immunology',
 q:'A 29-year-old woman comes to the clinic because of bloating, loose stools and fatigue for 1 year. She also has an itchy, blistering rash on her elbows and knees. She has type 1 diabetes. She has pale conjunctivae and grouped vesicles on the extensor surfaces of both elbows. Upper endoscopy shows scalloped duodenal folds. Biopsy shows villous atrophy, crypt hyperplasia and increased intraepithelial lymphocytes.',
 labs:[['Hemoglobin','10.2 g/dL'],['MCV','74 fL'],['Ferritin','6 ng/mL'],['Total IgA','Normal'],['Tissue transglutaminase IgA','High'],['HLA typing','HLA-DQ2 positive']],
 ask:'Which best describes the immune mechanism of this disease?',
 c:[
  ['IgE against wheat proteins triggers mast cell degranulation', 'This is wheat allergy, not celiac disease.'],
  ['HLA-B27-associated reaction to infection', 'This describes reactive arthritis.'],
  ['Th17 cells respond to commensal bacteria in a transmural pattern', 'This describes Crohn disease.'],
  ['Complement activation by immune complexes in vessels', 'This is not the mechanism.'],
  ['Antibodies against parietal cells destroy the stomach', 'This is autoimmune gastritis.'],
  ['Tissue transglutaminase deamidates gliadin, which then binds HLA-DQ2 tightly and activates gluten-specific CD4 T cells', 'Correct. In celiac disease, tTG converts glutamine in gliadin peptides to glutamate, increasing binding to HLA-DQ2 or DQ8 on antigen-presenting cells. CD4 T cells release IFN-γ, and intraepithelial CD8 T cells damage enterocytes. Antibodies to tTG are diagnostic markers. Dermatitis herpetiformis is the skin form.'],
  ['Deficiency of brush border lactase', 'Lactose intolerance does not cause villous atrophy.']
 ], a:5,
 k:'Celiac disease: HLA-DQ2/DQ8; tTG deamidates gliadin → enhanced DQ2 binding → CD4 T-cell response; anti-tTG IgA (check total IgA), anti-endomysial; villous atrophy, crypt hyperplasia, IELs; dermatitis herpetiformis; ↑risk of enteropathy-associated T-cell lymphoma.'
},
{
 id:'gi50', s:'Gastrointestinal', d:'Genetics',
 q:'A 34-year-old woman has early satiety, weight loss and epigastric fullness for 3 months. Endoscopy shows a stiff, thickened stomach wall that does not distend with air ("leather bottle"), without a discrete mass. Biopsy shows scattered single tumor cells infiltrating the wall, many with mucin pushing the nucleus to the edge. The tumor cells lack membranous E-cadherin staining. Her mother died of stomach cancer at 41, and a maternal aunt had invasive lobular breast cancer at 45. Germline testing finds a heterozygous pathogenic variant in CDH1. Her 30-year-old brother and two cousins ask what the finding means for them.',
 ask:'Which statement best guides the family?',
 c:[
  ['Annual colonoscopy beginning at 20 is the main recommendation', 'That is for Lynch or FAP.'],
  ['Eradicating H. pylori will prevent the cancer in carriers', 'Diffuse hereditary cancer is not prevented by H. pylori eradication.'],
  ['The condition is autosomal recessive, so only siblings need testing', 'It is autosomal dominant.'],
  ['This is an autosomal dominant cancer syndrome; relatives should have genetic testing, and carriers are generally advised to have prophylactic total gastrectomy, with breast screening for women', 'Correct. Hereditary diffuse gastric cancer: germline CDH1 (E-cadherin) mutation; the second allele is lost somatically (two-hit). Loss of cell adhesion produces discohesive signet ring cells that infiltrate the wall (linitis plastica), which endoscopic surveillance often misses. Lifetime risk of diffuse gastric cancer is high, so prophylactic total gastrectomy is recommended for carriers in early adulthood. Women also have a high risk of lobular breast cancer (MRI screening).'],
  ['Carriers need only yearly upper endoscopy, which reliably detects early lesions', 'Endoscopy often misses early diffuse cancer.'],
  ['The variant is somatic and has no meaning for relatives', 'It is a germline variant.']
 ], a:3,
 k:'Hereditary diffuse gastric cancer: germline CDH1 (E-cadherin), AD, signet ring linitis plastica, lobular breast cancer; test relatives, prophylactic gastrectomy.'
},
{
 id:'gi51', s:'Gastrointestinal', d:'Pathology',
 q:'A 58-year-old woman comes to the emergency department because of black stools and lightheadedness for 2 days. She has had vague abdominal fullness for several months. Her pulse is 108/min. Endoscopy shows a 6-cm submucosal mass in the gastric body with central ulceration and overlying normal mucosa elsewhere. Biopsy shows interlacing bundles of spindle cells.',
 labs:[['Hemoglobin','8.2 g/dL'],['Immunohistochemistry','CD117 (KIT) positive, DOG1 positive'],['Desmin','Negative'],['S-100','Negative'],['Mitotic count','8 per 5 mm²']],
 ask:'From which cells does this tumor most likely arise, and which drug targets its driver?',
 c:[
  ['Interstitial cells of Cajal; imatinib', 'Correct. Gastrointestinal stromal tumors arise from interstitial cells of Cajal (pacemaker cells) with activating KIT or PDGFRA mutations. They are the most common mesenchymal GI tumor, most often in the stomach. Imatinib, a tyrosine kinase inhibitor, treats unresectable or high-risk tumors.'],
  ['Marginal zone B cells; H pylori eradication', 'This is MALT lymphoma.'],
  ['Schwann cells; rituximab', 'Schwannomas are S-100 positive.'],
  ['Smooth muscle cells; trastuzumab', 'Leiomyomas are desmin positive and KIT negative.'],
  ['Enterochromaffin-like cells; octreotide', 'Carcinoid tumors are neuroendocrine and chromogranin positive.'],
  ['Gastric glandular epithelium; 5-fluorouracil', 'Adenocarcinoma is epithelial, not spindle cell.'],
  ['Adipocytes; no drug therapy', 'Lipomas are fatty and benign.']
 ], a:0,
 k:'GIST: interstitial cells of Cajal, KIT (CD117)/DOG1 positive, activating KIT or PDGFRA; most common GI mesenchymal tumor; stomach most common site; imatinib.'
},
{
 id:'gi52', s:'Gastrointestinal', d:'Microbiology',
 q:'A 4-year-old boy is brought to the emergency department because of fever, crampy abdominal pain and frequent small stools with blood and mucus for 2 days. Several children at his day care center have similar illness. He had a brief generalized seizure with fever this morning. His temperature is 39.6°C (103.3°F). The abdomen is diffusely tender. Stool culture grows a nonmotile, non-lactose-fermenting gram-negative rod that does not produce hydrogen sulfide.',
 labs:[['Leukocyte count','14,200/mm³ with bandemia'],['Stool leukocytes','Many'],['Platelet count','248,000/mm³'],['Creatinine','0.4 mg/dL']],
 ask:'This organism causes disease mainly by which mechanism?',
 c:[
  ['Secretion of a toxin that raises cAMP without invading', 'This describes cholera and ETEC.'],
  ['Preformed toxin ingested in food', 'This describes Staphylococcus aureus and Bacillus cereus emetic toxin.'],
  ['Survival within macrophages and spread through the blood', 'Salmonella Typhi survives in macrophages and causes enteric fever.'],
  ['Flagella-driven invasion with production of hydrogen sulfide', 'Salmonella is motile and produces H2S.'],
  ['Spore germination after antibiotic exposure', 'This describes C difficile.'],
  ['Attaching and effacing lesions without invasion', 'This describes EPEC and EHEC.'],
  ['Invasion of M cells and spread from cell to cell through actin polymerization', 'Correct. Shigella enters through M cells overlying Peyer patches, escapes into the cytoplasm of colonocytes, and spreads cell to cell using host actin, causing mucosal ulceration and dysentery. Very few organisms (10–200) cause infection, so it spreads easily in day care. Some strains make Shiga toxin.']
 ], a:6,
 k:'Shigella: nonmotile, non-lactose fermenter, no H2S; very low infectious dose; invades M cells, intracellular actin-based spread; bloody diarrhea, fever, febrile seizures in children; Shiga toxin (S dysenteriae) can cause HUS.'
},
{
 id:'gi53', s:'Gastrointestinal', d:'Physiology',
 q:'A 2-month-old boy is brought to the clinic because of severe watery diarrhea since birth and poor weight gain. The diarrhea stops when he is given intravenous fluids without feeding and returns with breast milk or standard formula. A formula with fructose as the only carbohydrate is tolerated without diarrhea. Stool pH is acidic and stool is positive for reducing substances.',
 labs:[['Stool osmotic gap','Over 125 mOsm/kg'],['Stool pH','5.0'],['Sodium','148 mEq/L'],['Glucose (fasting)','76 mg/dL'],['Small bowel biopsy','Normal villi and brush border enzymes']],
 ask:'A defect in which transporter best explains this condition?',
 c:[
  ['Lactase in the brush border', 'Biopsy shows normal enzymes, and glucose itself causes diarrhea.'],
  ['Sucrase-isomaltase in the brush border', 'He would tolerate glucose formula.'],
  ['GLUT2 on the basolateral membrane', 'GLUT2 defects (Fanconi-Bickel syndrome) cause liver glycogen buildup and renal tubular dysfunction.'],
  ['GLUT5 on the apical membrane', 'GLUT5 transports fructose, which he tolerates.'],
  ['SGLT1 on the apical membrane of enterocytes', 'Correct. Glucose and galactose are absorbed by the sodium-dependent cotransporter SGLT1. Congenital glucose-galactose malabsorption causes osmotic diarrhea with lactose, glucose or sucrose feeds. Fructose enters through GLUT5 (facilitated diffusion), so a fructose-based formula is tolerated.'],
  ['CFTR chloride channel', 'CFTR defects cause cystic fibrosis.'],
  ['Na⁺/K⁺-ATPase on the basolateral membrane', 'A global defect would be lethal and not carbohydrate specific.']
 ], a:4,
 k:'Carbohydrate absorption: glucose/galactose via SGLT1 (Na⁺-dependent, apical); fructose via GLUT5 (facilitated, apical); all exit via GLUT2 (basolateral). Oral rehydration uses SGLT1 Na⁺-glucose cotransport.'
},
{
 id:'gp45', s:'General principles', d:'Pathology',
 q:'An 84-year-old woman is brought to the emergency department after a fall at night when she got up to urinate. Her daughter says she has been more confused over the past week. Ten days ago she started a nonprescription sleep aid. Her other medications include oxybutynin for urinary urgency, glyburide for diabetes, and amitriptyline for neuropathic pain. Her temperature is 37.4°C (99.3°F), pulse is 104/min and blood pressure is 108/62 mm Hg standing (132/78 lying). She is disoriented. Pupils are dilated, mouth is dry, and the bladder is distended.',
 labs:[['Glucose','58 mg/dL'],['Sodium','137 mEq/L'],['Creatinine','1.4 mg/dL (eGFR 36)'],['Urinalysis','Normal'],['Head CT','No bleeding']],
 ask:'Which change in older adults contributes most to the increased risk from these medications?',
 c:[
  ['Increased total body water', 'Total body water decreases with age.'],
  ['Increased baroreceptor sensitivity', 'Baroreceptor sensitivity declines, worsening orthostasis.'],
  ['Reduced renal clearance and increased sensitivity of the brain to anticholinergic drugs', 'Correct. Aging lowers GFR (prolonging renally cleared drugs such as glyburide metabolites), increases fat relative to water, and increases CNS sensitivity, so anticholinergic drugs (diphenhydramine, oxybutynin, amitriptyline) cause delirium, falls and urinary retention. Many are on the Beers list of drugs to avoid in older adults.'],
  ['Increased serum albumin', 'Albumin tends to fall with age and illness.'],
  ['Increased muscle mass', 'Muscle mass declines, which also makes creatinine overestimate kidney function.'],
  ['Increased hepatic CYP450 activity', 'Hepatic metabolism generally declines with age.'],
  ['Faster gastric emptying', 'Gastric emptying slows with age and has little effect here.']
 ], a:2,
 k:'Pharmacology in older adults: ↓GFR, ↓hepatic metabolism, ↑fat/↓water (↑Vd lipophilic drugs), ↓albumin, ↑CNS sensitivity. Beers criteria: avoid anticholinergics (diphenhydramine, TCAs, oxybutynin), long-acting sulfonylureas, benzodiazepines.'
},
{
 id:'gp46', s:'General principles', d:'Physiology',
 q:'A 70-year-old man becomes hypotensive (blood pressure 78/42 mm Hg, pulse 88/min) after spinal anesthesia for knee surgery. He is given an intravenous bolus of a drug, and his blood pressure rises to 128/76 mm Hg within 1 minute. Over the next few minutes, his heart rate falls to 58/min. He has no heart block. The same drug is later given to a patient after heart transplantation (denervated heart), whose blood pressure rises similarly without any change in heart rate.',
 labs:[['Heart rate before drug','88/min'],['Heart rate after drug','58/min'],['ECG','Sinus bradycardia, normal PR interval']],
 ask:'Which best explains the slowing of his heart rate?',
 c:[
  ['Stimulation of α2 receptors in the brainstem', 'Phenylephrine is selective for α1 receptors.'],
  ['Direct blockade of β1 receptors on the SA node', 'Phenylephrine does not block β receptors; the transplanted heart shows no slowing.'],
  ['Spinal anesthesia blocking cardioaccelerator fibers', 'Spinal block was already present before the drug, when his pulse was 88/min.'],
  ['Baroreceptor reflex increasing vagal outflow in response to the rise in blood pressure', 'Correct. Phenylephrine, a selective α1 agonist, constricts arterioles and raises blood pressure. Carotid and aortic baroreceptors sense the rise and increase vagal (and decrease sympathetic) outflow, slowing the heart. In a denervated heart, the reflex cannot act.'],
  ['Hyperkalemia from the drug', 'Phenylephrine does not cause hyperkalemia.'],
  ['Depletion of norepinephrine from sympathetic nerves', 'This is not the mechanism of a direct agonist.'],
  ['Direct stimulation of muscarinic receptors on the SA node', 'Phenylephrine has no muscarinic activity.']
 ], a:3,
 k:'Phenylephrine (α1 agonist): ↑SVR, ↑BP, reflex bradycardia via baroreceptors; no reflex in denervated (transplanted) hearts. Norepinephrine similarly causes reflex bradycardia despite β1 activity.'
},
{
 id:'gp47', s:'General principles', d:'Pharmacology',
 q:'A pharmacology experiment examines the effect of drugs on isolated rat atria with intact sympathetic nerve endings. Atria are pretreated with reserpine for 24 hours in one group and with vehicle in another. Each group then receives tyramine, amphetamine or norepinephrine, and the increase in contraction rate is measured.',
 ex:[{t:'table',title:'Increase in atrial rate (beats/min)',head:['Drug','Vehicle-pretreated','Reserpine-pretreated'],rows:[['Norepinephrine','+60','+72'],['Tyramine','+55','+3'],['Amphetamine','+58','+5']]}],
 ask:'Why do tyramine and amphetamine lose their effect after reserpine?',
 c:[
  ['Reserpine inhibits monoamine oxidase', 'Reserpine blocks VMAT.'],
  ['They act by releasing stored norepinephrine from nerve terminals, which reserpine depletes', 'Correct. Indirect sympathomimetics enter nerve terminals (via NET), displace norepinephrine from vesicles (amphetamine reverses VMAT and NET), and cause release. Reserpine blocks VMAT, depleting vesicular stores, so they have nothing to release. Direct agonists like norepinephrine still work, even better because of receptor upregulation.'],
  ['They block reuptake of norepinephrine, which reserpine prevents', 'Cocaine blocks reuptake; tyramine and amphetamine cause release.'],
  ['Reserpine downregulates β1 receptors', 'Depletion of transmitter upregulates receptors.'],
  ['They require conversion by dopamine β-hydroxylase to become active', 'This is not their mechanism.'],
  ['They are α2 agonists that are inhibited by reserpine', 'Neither drug works through α2 agonism.'],
  ['They are direct β1 agonists that reserpine blocks', 'Reserpine does not block receptors.']
 ], a:1,
 k:'Indirect sympathomimetics: amphetamine (reverses NET and VMAT → release), ephedrine (mixed), tyramine (release; MAOI "cheese reaction"), cocaine (blocks reuptake). Reserpine depletes vesicles (blocks VMAT) → abolishes releasers.'
},
{
 id:'gp48', s:'General principles', d:'Microbiology',
 q:'A microbiology laboratory studies how Streptococcus pneumoniae acquires genes. A noncapsulated, avirulent strain is mixed with purified DNA extracted from heat-killed encapsulated, virulent bacteria. Some of the live bacteria become encapsulated and kill mice. Adding DNase to the mixture prevents this, but adding protease or RNase does not. No virus or live donor cells are present. The same change does not occur if the DNA is from an unrelated species.',
 labs:[['Mixture + DNase','No encapsulated colonies'],['Mixture + RNase','Encapsulated colonies'],['Mixture + protease','Encapsulated colonies'],['Cell-free filtrate of donor culture with phage removed','Encapsulated colonies']],
 ask:'Which process explains the change in the bacteria?',
 c:[
  ['Transposition', 'Transposons move within a genome; they do not explain uptake of free DNA.'],
  ['Point mutation', 'A mutation would not be blocked by DNase.'],
  ['Lysogenic conversion', 'Lysogeny requires a temperate phage.'],
  ['Conjugation', 'Conjugation requires direct contact between live cells through a sex pilus.'],
  ['Generalized transduction', 'Transduction requires a bacteriophage, and phages were removed.'],
  ['Transformation', 'Correct. In transformation, competent bacteria take up free (naked) DNA from the environment and incorporate it by homologous recombination. DNase destroys the DNA and blocks it. S pneumoniae, Haemophilus influenzae and Neisseria are naturally competent.'],
  ['Specialized transduction', 'This also requires a bacteriophage.']
 ], a:5,
 k:'Transformation: uptake of naked DNA by competent bacteria (S pneumoniae, H influenzae, Neisseria, Bacillus); blocked by DNase. Conjugation: F pilus contact. Transduction: phage-mediated.'
},
{
 id:'gp49', s:'General principles', d:'Histology',
 q:'A 52-year-old man comes to the emergency department because of severe headache, blurred vision and confusion. He stopped his antihypertensive medications 2 months ago. His blood pressure is 238/142 mm Hg. Funduscopic examination shows papilledema and flame hemorrhages. Urinalysis shows protein and red cells. His condition worsens and a kidney biopsy is performed after stabilization.',
 labs:[['Creatinine','3.8 mg/dL (baseline 1.1)'],['Hemoglobin','10.1 g/dL'],['Peripheral smear','Schistocytes'],['LDH','620 U/L'],['Platelet count','98,000/mm³']],
 ask:'Small arterioles in the biopsy are most likely to show which finding?',
 c:[
  ['Caseous necrosis with granulomas', 'This is seen in tuberculosis.'],
  ['Cholesterol clefts in occluded vessels', 'These are seen in atheroembolic disease.'],
  ['Homogeneous pink hyaline thickening of arteriolar walls', 'Hyaline arteriolosclerosis is seen in benign hypertension and diabetes.'],
  ['Amyloid deposits staining with Congo red', 'This is amyloidosis.'],
  ['Bright pink, smudgy deposits of fibrin and plasma proteins within necrotic vessel walls, with concentric "onion-skin" thickening', 'Correct. Malignant hypertension damages arterioles, allowing plasma proteins and fibrin to enter the wall (fibrinoid necrosis) and causing hyperplastic arteriolosclerosis (onion-skinning). This leads to kidney injury, microangiopathic hemolysis and encephalopathy.'],
  ['Granulomatous inflammation with giant cells', 'This suggests giant cell arteritis.'],
  ['Medial calcification in a ring-like pattern', 'Mönckeberg sclerosis affects medium-sized arteries and does not narrow the lumen.']
 ], a:4,
 k:'Fibrinoid necrosis: fibrin and plasma protein deposits in damaged vessel walls (malignant hypertension, vasculitis, preeclampsia); malignant hypertension also causes hyperplastic (onion-skin) arteriolosclerosis.'
},
{
 id:'gp50', s:'General principles', d:'Immunology',
 q:'A 13-month-old girl is brought to the clinic for a well-child visit. She is healthy and developing normally. Her immunizations are up to date through 6 months. Today she is due for several vaccines, including the measles-mumps-rubella and varicella vaccines. Her mother says the girl has a mild runny nose without fever. Her older brother has leukemia and is receiving chemotherapy. The mother asks whether the vaccines should be delayed.',
 labs:[['Temperature','37.1°C (98.8°F)'],['Weight','50th percentile']],
 ask:'Which is the most appropriate recommendation?',
 c:[
  ['Give inactivated versions of measles and varicella vaccines instead', 'MMR and varicella vaccines are live attenuated; inactivated versions are not used routinely.'],
  ['Give the MMR and varicella vaccines today, since a mild cold is not a contraindication and vaccinating household contacts protects the brother', 'Correct. Mild illness without fever is not a reason to delay vaccines. Household contacts of immunocompromised people should receive MMR and varicella vaccines (MMR is not transmitted; if a varicella vaccine rash appears, avoid contact with the brother until it crusts). Live vaccines are contraindicated only in the immunocompromised person.'],
  ['Check measles antibody titers before vaccinating', 'Titers are not needed before routine vaccination.'],
  ['Delay all live vaccines until the brother completes chemotherapy', 'This leaves both children unprotected.'],
  ['Give immune globulin instead of vaccines', 'Immune globulin is used for postexposure protection of the immunocompromised.'],
  ['Give MMR but withhold varicella vaccine until the brother finishes chemotherapy', 'Varicella vaccine is recommended for household contacts.'],
  ['Delay all vaccines until her cold resolves', 'Minor illness is not a contraindication.']
 ], a:1,
 k:'Vaccine contraindications: severe allergic reaction to prior dose or component; live vaccines in pregnancy and severe immunodeficiency. Mild illness is not a contraindication. Household contacts of immunocompromised people should get MMR, varicella, influenza.'
},
{
 id:'gp51', s:'General principles', d:'Pharmacology',
 q:'A 76-year-old man with Child-Pugh class B cirrhosis from chronic hepatitis C is admitted 36 hours after his last drink with tremor, anxiety, diaphoresis, tachycardia and a Clinical Institute Withdrawal Assessment score of 18, and requires scheduled benzodiazepine therapy for alcohol withdrawal. The team must choose an agent least likely to accumulate and precipitate oversedation or hepatic encephalopathy, of which he has had two prior episodes. The clinical pharmacist reviews his hepatic reserve and the biochemistry of benzodiazepine elimination. His laboratory studies show a bilirubin of 2.8 mg/dL, an albumin of 2.9 g/dL, an INR of 1.5, a platelet count of 88,000/mm3 and an ammonia of 74 mcg/dL, and his estimated hepatic blood flow is reduced with portosystemic shunting demonstrated on imaging. The pharmacist notes that in advanced cirrhosis, oxidative biotransformation reactions catalyzed by cytochrome P450 isoforms, in particular CYP3A4 and CYP2C19, are markedly impaired because they depend on functioning hepatocyte mass, oxygen delivery and cofactor supply, with measured antipyrine and erythromycin breath test clearances reduced by more than 60%, whereas glucuronide conjugation is relatively preserved until the terminal stages, with measured oxazepam and morphine glucuronidation clearances within 20% of normal and extrahepatic conjugation contributing as well. Diazepam and chlordiazepoxide, both cleared by sequential N-demethylation and hydroxylation to long-lived active metabolites including desmethyldiazepam, have measured half-lives in his population exceeding 100 hours. The team selects an agent that bypasses the impaired pathway entirely.',
 labs:[['Total bilirubin','2.8 mg/dL (0.2-1.2)'],['Albumin','2.9 g/dL (3.5-5.0)'],['INR','1.5 (0.9-1.1)'],['Platelet count','88,000/mm3 (150,000-450,000)'],['Ammonia','74 mcg/dL (19-60)'],['Antipyrine clearance','Reduced >60%'],['Erythromycin breath test','Reduced >60%'],['Glucuronidation clearance','Within 20% of normal'],['Diazepam half-life in this population','>100 hours'],['CIWA score','18']],
 ask:'Which benzodiazepine is the best choice, and why?',
 c:[
  ['Flurazepam, because it has active metabolites', 'Long-acting active metabolites are undesirable here.'],
  ['Chlordiazepoxide, because it is the classic withdrawal drug', 'It requires oxidative metabolism and forms active metabolites.'],
  ['Diazepam, because its long half-life prevents withdrawal', 'Diazepam undergoes phase I oxidation and has long-acting active metabolites that accumulate in cirrhosis.'],
  ['Midazolam infusion, because it is water soluble', 'Midazolam is CYP3A4 dependent and accumulates in liver failure.'],
  ['Clonazepam, because it is used for seizures', 'Clonazepam undergoes nitro-reduction (phase I).'],
  ['Alprazolam, because it is short acting', 'Alprazolam is metabolized by CYP3A4 (phase I).'],
  ['Lorazepam, because it is cleared mainly by glucuronidation (a phase II reaction) without active metabolites', 'Correct. Phase I reactions (oxidation, reduction, hydrolysis by CYP450) decline with age and liver disease; phase II conjugation (glucuronidation, sulfation, acetylation) is relatively preserved. Lorazepam, oxazepam and temazepam ("LOT") go straight to glucuronidation, so they are preferred in older adults and liver disease.']
 ], a:6,
 k:'Phase I (CYP450 oxidation, reduction, hydrolysis): declines with age and liver disease. Phase II (conjugation: glucuronidation, acetylation, sulfation): relatively preserved. Lorazepam, oxazepam, temazepam use only phase II.'
},
{
 id:'gp52', s:'General principles', d:'Pathology',
 q:'A 58-year-old man is receiving intravenous vancomycin for methicillin-resistant Staphylococcus aureus bacteremia from an infected central line. About 15 minutes into his first rapid infusion, he develops flushing and an itchy red rash over his face, neck and upper chest, with mild hypotension. He has no wheezing, lip swelling or hives elsewhere. Symptoms resolve after the infusion is stopped and he is given diphenhydramine. He tolerates later doses given more slowly. On day 10, the isolate is tested again.',
 labs:[['Blood pressure during reaction','98/60 mm Hg'],['Tryptase','Normal'],['Repeat isolate vancomycin MIC','8 µg/mL (resistant)'],['Mechanism of resistance','Alteration of the D-Ala-D-Ala terminus']],
 ask:'Which best explains his infusion reaction, and how did the organism likely become resistant?',
 c:[
  ['Type IV hypersensitivity; altered penicillin-binding protein', 'Type IV reactions are delayed; PBP2a causes methicillin resistance.'],
  ['Drug fever; ribosomal methylation', 'Ribosomal methylation causes macrolide resistance.'],
  ['IgE-mediated anaphylaxis; β-lactamase production', 'There was no wheezing or angioedema, tryptase is normal, and β-lactamase does not affect vancomycin.'],
  ['Direct, non-IgE mast cell histamine release from rapid infusion; peptidoglycan precursor changed from D-Ala-D-Ala to D-Ala-D-Lac', 'Correct. Vancomycin infusion reaction ("red man" or vancomycin flushing syndrome) is a rate-related, non-IgE histamine release prevented by slowing the infusion and antihistamines. Vancomycin binds D-Ala-D-Ala; resistance (vanA, often acquired from enterococci) changes the terminus to D-Ala-D-Lac.'],
  ['Immune complex reaction; efflux pumps', 'Serum sickness occurs after 1–2 weeks with fever and joint pain.'],
  ['Stevens-Johnson syndrome; decreased porin channels', 'SJS involves mucosal blistering.'],
  ['Hemolysis; mutated DNA gyrase', 'DNA gyrase mutations cause fluoroquinolone resistance.']
 ], a:3,
 k:'Vancomycin: binds D-Ala-D-Ala → blocks cell wall polymerization; resistance D-Ala-D-Lac (VRE, VRSA). Toxicity: infusion reaction (non-IgE histamine; slow infusion, antihistamines), nephrotoxicity, ototoxicity, DRESS.'
},
{
 id:'gp53', s:'General principles', d:'Microbiology',
 q:'A research laboratory studies how Corynebacterium diphtheriae acquires the ability to make diphtheria toxin. A nontoxigenic strain is grown with a bacteriophage that was released from a toxigenic strain. After infection, the phage DNA integrates into the bacterial chromosome at a specific site, and the bacteria start producing toxin. When the toxigenic bacteria are later induced with ultraviolet light, released phages carry not only phage DNA but sometimes adjacent bacterial genes near the integration site.',
 labs:[['Toxin production after phage infection','Positive (Elek test)'],['Integration site','Specific attachment site in chromosome'],['Effect of DNase on phage-mediated transfer','No effect']],
 ask:'Transfer of the adjacent bacterial genes by released phages is best described by which term?',
 c:[
  ['Antigenic drift', 'Antigenic drift describes point mutations in viral antigens.'],
  ['Generalized transduction', 'In generalized transduction, a lytic phage randomly packages any bacterial DNA fragment.'],
  ['Specialized transduction', 'Correct. In specialized transduction, a lysogenic (temperate) phage integrated at a specific site is excised imprecisely and carries nearby bacterial genes to the next host. Lysogenic conversion explains how phage genes (diphtheria, cholera, botulinum, Shiga, streptococcal erythrogenic toxins) give bacteria new traits.'],
  ['Conjugation', 'Conjugation requires a sex pilus between live bacteria.'],
  ['Phase variation', 'Phase variation switches surface antigens on and off.'],
  ['Transformation', 'Transformation uses free DNA and is blocked by DNase.'],
  ['Transposition', 'Transposition moves DNA within a genome.']
 ], a:2,
 k:'Transduction: generalized (lytic phage packages random bacterial DNA) vs specialized (lysogenic phage excised with flanking genes). Lysogenic conversion toxins: ABCDE — shigA-like, Botulinum, Cholera, Diphtheria, Erythrogenic (S pyogenes).'
},
{
 id:'gp54', s:'General principles', d:'Pharmacology',
 q:'A 34-year-old man of Japanese and Northern European ancestry is started on isoniazid for latent tuberculosis. His wife, who is of Northern European ancestry, is started on the same dose for the same reason. Six weeks later, he has numbness and burning in his feet, while his wife has no symptoms. He was not given vitamin B6. A pharmacokinetic study 2 hours after a dose shows very different drug levels.',
 labs:[['Isoniazid level, patient','9.8 µg/mL'],['Isoniazid level, wife','2.1 µg/mL'],['Acetyl-isoniazid level, patient','Low'],['Acetyl-isoniazid level, wife','High'],['ALT, patient','48 U/L']],
 ask:'Which best explains the difference in drug levels and side effects?',
 c:[
  ['He has pseudocholinesterase deficiency', 'This prolongs succinylcholine effects.'],
  ['He has thiopurine methyltransferase deficiency', 'TPMT affects azathioprine and 6-mercaptopurine.'],
  ['He is a fast acetylator', 'Fast acetylators have lower levels.'],
  ['He has G6PD deficiency', 'G6PD deficiency causes hemolysis with oxidant drugs, not high isoniazid levels.'],
  ['He has reduced renal clearance', 'Isoniazid differences here reflect hepatic acetylation, not kidney function.'],
  ['He is a slow acetylator because of reduced N-acetyltransferase 2 activity', 'Correct. Isoniazid is inactivated by NAT2 (a phase II acetylation reaction). Slow acetylators have higher levels and more toxicity, including peripheral neuropathy (from pyridoxine depletion) and drug-induced lupus with hydralazine and procainamide. Pyridoxine prevents neuropathy.'],
  ['He has increased CYP2D6 activity', 'CYP2D6 does not metabolize isoniazid.']
 ], a:5,
 k:'Slow acetylators (NAT2): ↑toxicity from isoniazid (neuropathy, hepatitis), hydralazine and procainamide (drug-induced lupus), sulfonamides. Give pyridoxine with isoniazid.'
},
{
 id:'gp55', s:'General principles', d:'Biochemistry',
 q:'A 46-year-old man is brought to the emergency department because of vomiting, profuse watery diarrhea and abdominal pain 2 hours after drinking well water at a rural property where old pesticides had been stored. His breath smells of garlic. His pulse is 124/min and blood pressure is 88/52 mm Hg. Over the next several weeks, he develops a painful stocking-glove sensory neuropathy, white transverse lines across his fingernails and patchy hyperpigmentation with thick skin on his palms.',
 labs:[['Lactate','5.2 mmol/L'],['ECG','QTc 520 msec'],['Urine heavy metal screen','Markedly elevated arsenic'],['Hemoglobin','10.8 g/dL'],['Creatinine','1.7 mg/dL']],
 ask:'This poison causes lactic acidosis mainly by which mechanism?',
 c:[
  ['Binding lipoic acid and inhibiting pyruvate dehydrogenase and α-ketoglutarate dehydrogenase', 'Correct. Arsenite binds sulfhydryl groups, especially lipoic acid, inhibiting PDH and α-KG dehydrogenase and blocking aerobic metabolism. Arsenate also substitutes for phosphate, uncoupling glycolysis. Findings include garlic breath, rice-water diarrhea, QT prolongation, Mees lines and neuropathy. Treat with chelation (dimercaprol, succimer).'],
  ['Blocking cytochrome c oxidase (complex IV)', 'This is cyanide or carbon monoxide.'],
  ['Inhibiting δ-aminolevulinic acid dehydratase', 'This is lead.'],
  ['Uncoupling the electron transport chain like dinitrophenol', 'Arsenate can uncouple glycolysis, but the main mitochondrial effect is lipoic acid binding.'],
  ['Inhibiting acetylcholinesterase', 'This is organophosphate poisoning.'],
  ['Oxidizing hemoglobin to methemoglobin', 'This is caused by nitrites and dapsone.'],
  ['Inhibiting ATP synthase directly', 'Oligomycin acts this way.']
 ], a:0,
 k:'Arsenic: binds lipoic acid → inhibits PDH and α-KG DH; garlic breath, vomiting, rice-water stools, QT prolongation, Mees lines, neuropathy, hyperkeratosis; skin, lung, bladder cancers and hepatic angiosarcoma. Chelate with dimercaprol or succimer.'
},
{
 id:'hm36', s:'Heme & onc', d:'Pharmacology',
 q:'A 49-year-old man comes to the clinic because of fatigue, early satiety and night sweats for 3 months. His spleen is palpable 10 cm below the left costal margin. Peripheral smear shows a full range of maturing myeloid cells, many basophils and few blasts. Bone marrow is hypercellular. He begins an oral drug that targets the product of his genetic abnormality. Three months later his blood counts are normal and the spleen is no longer palpable.',
 labs:[['Leukocyte count','168,000/mm³'],['Basophils','8%'],['Blasts','2%'],['Platelet count','612,000/mm³'],['Leukocyte alkaline phosphatase','Low'],['Cytogenetics','t(9;22)(q34;q11)'],['Quantitative BCR-ABL1 PCR','High']],
 ask:'The drug most likely acts by which mechanism?',
 c:[
  ['Inhibiting JAK2 signaling', 'Ruxolitinib targets JAK2 in myelofibrosis and polycythemia vera.'],
  ['Blocking the ATP-binding site of the BCR-ABL tyrosine kinase', 'Correct. Imatinib competitively blocks ATP binding to the constitutively active BCR-ABL kinase made by the Philadelphia chromosome, stopping uncontrolled proliferation in chronic myeloid leukemia. It also inhibits KIT and PDGFR (used in GIST). Resistance can arise from kinase-domain mutations (T315I).'],
  ['Inhibiting the proteasome', 'Bortezomib treats multiple myeloma.'],
  ['Binding CD20 to trigger cell lysis', 'Rituximab treats B-cell lymphomas.'],
  ['Blocking Bruton tyrosine kinase', 'Ibrutinib treats CLL and mantle cell lymphoma.'],
  ['Inducing differentiation through retinoic acid receptors', 'All-trans retinoic acid treats acute promyelocytic leukemia.'],
  ['Inhibiting ribonucleotide reductase', 'Hydroxyurea lowers counts but does not target BCR-ABL.']
 ], a:1,
 k:'CML: t(9;22) BCR-ABL, basophilia, splenomegaly, low LAP; imatinib (and dasatinib, nilotinib) block the ABL ATP site. Imatinib adverse effects: fluid retention, myelosuppression.'
},
{
 id:'hm37', s:'Heme & onc', d:'Biochemistry',
 q:'A 3-year-old girl is brought to the clinic for follow-up of anemia that has been present since birth. She needed exchange transfusion for neonatal jaundice and several transfusions in infancy. She has mild jaundice and splenomegaly. Her parents are healthy and of Amish descent. Osmotic fragility testing is normal, and she has not had episodes triggered by infections or medicines. Peripheral smear shows red cells with irregular spiky projections.',
 labs:[['Hemoglobin','7.8 g/dL'],['Reticulocyte count','14%'],['Indirect bilirubin','3.1 mg/dL'],['Direct antiglobulin test','Negative'],['G6PD activity','Normal'],['Red cell 2,3-BPG','High'],['Red cell ATP','Low']],
 ask:'A deficiency of which enzyme best explains her findings?',
 c:[
  ['Ferrochelatase', 'This causes erythropoietic protoporphyria.'],
  ['Bisphosphoglycerate mutase', 'Deficiency lowers 2,3-BPG and causes polycythemia.'],
  ['Glucose-6-phosphate dehydrogenase', 'G6PD activity is normal, and G6PD deficiency causes episodic oxidant hemolysis.'],
  ['Pyruvate kinase', 'Correct. Pyruvate kinase catalyzes the final ATP-generating step of glycolysis. Red cells depend on glycolysis for ATP, so deficiency causes rigid, spiky cells destroyed in the spleen (chronic extravascular hemolysis). Upstream intermediates accumulate, raising 2,3-BPG and shifting the oxygen curve right, which helps tolerance of anemia. Inheritance is autosomal recessive.'],
  ['Hexokinase', 'Hexokinase deficiency also causes hemolysis but lowers 2,3-BPG.'],
  ['Spectrin', 'Spectrin defects cause spherocytosis with abnormal osmotic fragility.'],
  ['Pyrimidine 5′-nucleotidase', 'This causes basophilic stippling.']
 ], a:3,
 k:'Pyruvate kinase deficiency: autosomal recessive, ↓ATP in RBCs → rigid cells, extravascular hemolysis from birth; ↑2,3-BPG (right shift); echinocytes; normal osmotic fragility and G6PD.'
},
{
 id:'hm38', s:'Heme & onc', d:'Pathology',
 q:'A 26-year-old woman comes to the clinic because of easy bruising and nosebleeds for 3 weeks. She feels well and takes no medications. She had a viral illness 2 months ago. She has scattered petechiae on her legs and bruises on her arms. There is no lymphadenopathy or splenomegaly. Peripheral smear shows few, large platelets and normal red and white cells.',
 labs:[['Platelet count','14,000/mm³'],['Hemoglobin','13.4 g/dL'],['Leukocyte count','6,800/mm³'],['PT','12 s'],['PTT','30 s'],['HIV and HCV tests','Negative'],['Bone marrow','Increased megakaryocytes']],
 ask:'Which is the most likely mechanism of her thrombocytopenia?',
 c:[
  ['IgG antibodies against platelet glycoproteins (such as GPIIb/IIIa) leading to splenic destruction', 'Correct. Immune thrombocytopenia is a type II hypersensitivity in which IgG autoantibodies coat platelets, which are removed by splenic macrophages; antibodies may also impair production. Marrow megakaryocytes increase. First-line treatment is glucocorticoids; IVIG raises counts quickly.'],
  ['Bone marrow failure with few megakaryocytes', 'Her marrow shows increased megakaryocytes.'],
  ['Disseminated intravascular coagulation', 'PT and PTT are normal.'],
  ['Inherited absence of GPIb', 'Bernard-Soulier is lifelong, with giant platelets and mild thrombocytopenia.'],
  ['Splenic sequestration from portal hypertension', 'She has no splenomegaly or liver disease.'],
  ['Antibodies against heparin-platelet factor 4 complexes', 'She has not received heparin.'],
  ['Consumption of platelets in microthrombi from low ADAMTS13', 'TTP has schistocytes, hemolysis and often neurologic and renal findings.']
 ], a:0,
 k:'ITP: anti-GPIIb/IIIa IgG (type II), splenic destruction; isolated thrombocytopenia, large platelets, ↑megakaryocytes; children after viral infection (self-limited) and adults (chronic). Treat with steroids, IVIG, rituximab, TPO agonists, splenectomy.'
},
{
 id:'hm39', s:'Heme & onc', d:'Pathology',
 q:'A 19-year-old woman comes to the clinic because of heavy menstrual periods since menarche and frequent nosebleeds. She bled for several hours after a dental extraction last year. Her mother also has heavy periods. Examination shows a few bruises and no joint abnormalities. Laboratory studies are shown.',
 labs:[['Platelet count','248,000/mm³'],['PT','12 s'],['PTT','40 s (mildly prolonged)'],['Bleeding time / PFA-100 closure time','Prolonged'],['von Willebrand factor antigen','28% (low)'],['vWF ristocetin cofactor activity','25% (low)'],['Factor VIII activity','34% (low)'],['Ristocetin-induced platelet aggregation','Reduced']],
 ask:'Which best explains the prolonged PTT in this disorder?',
 c:[
  ['Lupus anticoagulant', 'This prolongs PTT but causes clotting, not bleeding.'],
  ['Absence of platelet GPIIb/IIIa', 'Glanzmann thrombasthenia has normal vWF and normal ristocetin aggregation.'],
  ['Vitamin K deficiency', 'This would prolong the PT first.'],
  ['An inherited mutation in the factor VIII gene', 'Hemophilia A is X-linked and causes joint bleeding with normal vWF.'],
  ['von Willebrand factor normally carries and stabilizes factor VIII, so factor VIII is degraded faster', 'Correct. In von Willebrand disease (most often autosomal dominant type 1), low vWF impairs platelet adhesion to collagen via GPIb (mucocutaneous bleeding, prolonged bleeding time) and shortens factor VIII survival, mildly prolonging the PTT. Desmopressin releases stored vWF from endothelial cells.'],
  ['Antibodies against factor VIII', 'Acquired inhibitors would not lower vWF.'],
  ['Deficiency of factor IX', 'This is hemophilia B.']
 ], a:4,
 k:'von Willebrand disease: most common inherited bleeding disorder (usually AD type 1); vWF mediates platelet adhesion (GPIb) and stabilizes factor VIII → ↑bleeding time, normal/↑PTT; reduced ristocetin aggregation; treat with desmopressin.'
},
{
 id:'hm40', s:'Heme & onc', d:'Behavioral science',
 q:'A 63-year-old man with acute myeloid leukemia that relapsed 7 months after his initial remission has now failed a second line of salvage therapy. A repeat bone marrow biopsy performed this week shows 60% blasts with an adverse-risk karyotype, and he is no longer a candidate for allogeneic transplantation because of his disease burden and a declining performance status; he now spends more than half the day in bed and required a transfusion of two units of red cells and one of platelets last week. His oncologist convenes a family meeting in a quiet room with the patient, his wife of 38 years and their adult daughter, having first confirmed that he wants his family present and wants to hear information about his illness himself. After the physician explains in plain language that the leukemia has stopped responding to treatment and that further chemotherapy is unlikely to help and would carry a high risk of harm, there is a pause. The patient, who is alert, fully oriented and has decision-making capacity, looks directly at the physician and says, \'Just tell me straight: how long do I have?\' His wife begins to cry quietly and reaches for his hand; his daughter looks at the floor. Published series and the oncologist\'s own experience with patients of similar age, disease status and performance status indicate a median survival of several weeks to a few months with best supportive care, with a minority living longer and some dying sooner from infection or bleeding. The patient has not previously discussed hospice, has an unaddressed code status, and has mentioned once that he hopes to attend his granddaughter\'s wedding in 5 months.',
 labs:[['Bone marrow blasts','60%'],['Karyotype','adverse risk'],['Hemoglobin','7.9 g/dL (transfusion-dependent)'],['Platelets','18,000/mm³'],['ECOG performance status','3'],['Transplant eligibility','no longer a candidate'],['Decision-making capacity','intact'],['Median survival (similar patients)','weeks to a few months'],['Code status','not yet addressed'],['Stated goal','granddaughter\'s wedding in 5 months']],
 ask:'Which response is most appropriate?',
 c:[
  ['"Nobody can know, so let\'s not talk about that."', 'Avoids an honest answer the patient requested.'],
  ['"Exactly 6 weeks."', 'Overly precise predictions are misleading.'],
  ['"Don\'t worry, there are plenty more treatments to try."', 'False reassurance.'],
  ['Ask his wife to step out before answering', 'He decides who hears; ask him.'],
  ['First ask what is behind the question and how much detail he wants, then give an honest range (weeks to a few months), acknowledge uncertainty, and talk about what matters most to him in that time', 'Correct. When asked about prognosis, clarify what the patient wants to know and why (planning, fear, family), then give honest information as a range rather than a single number, acknowledge uncertainty ("hope for the best, prepare for the worst"), respond to emotion, and shift to goals and priorities (where he wants to be, symptom control, family). Avoid false reassurance and avoid overly precise predictions.'],
  ['"You should ask your oncologist at the next visit."', 'Deflects a direct question.']
 ], a:4,
 k:'Prognosis questions: ask what they want to know, give honest ranges with uncertainty, respond to emotion, discuss goals; avoid false precision and false hope.'
},
{
 id:'hm41', s:'Heme & onc', d:'Pathology',
 q:'A 12-year-old boy is referred to a pediatric hematologist for lifelong easy bruising and bleeding. His mother reports that he bruised extensively as a toddler, has had recurrent spontaneous nosebleeds lasting 20 to 30 minutes several times a year, and bleeds from the gums whenever he brushes his teeth. After a tonsillectomy at age 7 he bled for 4 days and required re-admission, a platelet transfusion and cautery. He has never had bleeding into joints or muscles, has no joint deformity or limited range of motion, and has never had intracranial bleeding. He takes no aspirin or nonsteroidal anti-inflammatory drugs and no herbal products. His parents are first cousins and both are entirely asymptomatic, as are his two sisters; there is no bleeding history in prior generations. On examination he is well grown with scattered ecchymoses of varying age over the shins and forearms and a few petechiae on the soft palate; there is no splenomegaly, no telangiectasia, no skin hyperextensibility, no joint hypermobility and no albinism or silvery hair. Laboratory studies show a platelet count of 94,000/mm³ with a normal hemoglobin and white cell count, a normal prothrombin time, activated partial thromboplastin time and fibrinogen, and normal von Willebrand factor antigen, ristocetin cofactor activity and factor VIII. The peripheral blood smear shows markedly enlarged platelets, many approaching the diameter of a red blood cell, without platelet clumping and without neutrophil inclusions. Light transmission platelet aggregometry shows normal aggregation responses to ADP, collagen, arachidonic acid and epinephrine, but absent agglutination in response to ristocetin that is not corrected by the addition of normal plasma, and flow cytometry of the patient\'s platelets is performed.',
 labs:[['Platelets','94,000/mm³'],['Mean platelet volume','14.8 fL'],['Smear','giant platelets'],['PT/aPTT/fibrinogen','normal'],['von Willebrand antigen','98%'],['Ristocetin cofactor activity','102%'],['Aggregation to ADP/collagen/epinephrine','normal'],['Agglutination to ristocetin','absent'],['Ristocetin + normal plasma','still absent'],['Parental consanguinity','first cousins']],
 ask:'Which platelet defect is most likely?',
 c:[
  ['Defective platelet dense granules', 'Storage pool disease shows abnormal secondary aggregation, not absent ristocetin response.'],
  ['Inhibition of cyclooxygenase by aspirin', 'Aspirin impairs aggregation with arachidonic acid and collagen.'],
  ['Deficiency of von Willebrand factor', 'vWF is normal, and ristocetin aggregation would correct with normal plasma.'],
  ['Autoantibodies against platelet glycoproteins', 'ITP does not cause absent ristocetin aggregation.'],
  ['Thrombocytopenia from marrow failure', 'Marrow failure produces small platelets and other cytopenias.'],
  ['Absence of glycoprotein IIb/IIIa', 'Glanzmann thrombasthenia impairs aggregation with ADP, collagen and epinephrine but has normal ristocetin response and normal-size platelets.'],
  ['Absence of the glycoprotein Ib-IX-V complex, which binds von Willebrand factor', 'Correct. Bernard-Soulier syndrome (autosomal recessive) lacks GPIb, so platelets cannot adhere to vWF on exposed collagen. Ristocetin aggregation is absent and does not correct with normal plasma (unlike vWD). Platelets are giant and mildly reduced in number.']
 ], a:6,
 k:'Bernard-Soulier: ↓GPIb (adhesion), giant platelets, mild thrombocytopenia, absent ristocetin aggregation not corrected by plasma. Glanzmann: ↓GPIIb/IIIa (aggregation), normal count and size, normal ristocetin.'
},
{
 id:'hm42', s:'Heme & onc', d:'Pharmacology',
 q:'A 62-year-old man with diffuse large B-cell lymphoma is receiving a combination regimen that includes a monoclonal antibody. Ten minutes into the first infusion of the antibody, he develops fever, chills, flushing and mild hypotension, which improve after the infusion is paused and he receives acetaminophen and diphenhydramine. Before treatment, he was tested for a prior viral infection because the antibody can cause its reactivation.',
 labs:[['Hepatitis B surface antigen','Negative'],['Anti-HBc (total)','Positive'],['HBV DNA','Undetectable'],['Lymphoma immunophenotype','CD19+, CD20+, CD10+, BCL6+'],['LDH','420 U/L']],
 ask:'The antibody most likely acts by which mechanism?',
 c:[
  ['Blocking PD-1 on T cells', 'This describes checkpoint inhibitors such as pembrolizumab.'],
  ['Binding CD33 on myeloid cells', 'This is gemtuzumab ozogamicin, used in AML.'],
  ['Binding CD20 on B cells, killing them by complement and antibody-dependent cellular cytotoxicity', 'Correct. Rituximab is a chimeric anti-CD20 monoclonal antibody used in B-cell lymphomas, CLL and autoimmune diseases. Infusion reactions are common with the first dose. It depletes B cells, so it can reactivate hepatitis B (prophylaxis is given to anti-HBc-positive patients) and rarely cause progressive multifocal leukoencephalopathy.'],
  ['Binding CD19 and CD3 to engage T cells', 'This is blinatumomab, used in ALL.'],
  ['Binding CD52 on lymphocytes', 'This is alemtuzumab.'],
  ['Binding CD38 on plasma cells', 'Daratumumab treats multiple myeloma.'],
  ['Inhibiting VEGF', 'Bevacizumab targets VEGF.']
 ], a:2,
 k:'Rituximab (anti-CD20): B-cell lymphomas, CLL, RA, ITP, pemphigus; infusion reactions, HBV reactivation (screen HBsAg and anti-HBc), PML (JC virus).'
},
{
 id:'hm43', s:'Heme & onc', d:'Biochemistry',
 q:'A 3-year-old boy is brought to the clinic because of irritability, constipation, abdominal pain and loss of previously acquired words over 2 months. The family lives in a house built in 1920 that is being renovated, and he often chews on window sills. He has pale conjunctivae. Abdominal x-ray shows radiopaque flecks in the bowel, and x-rays of the knees show dense transverse bands at the metaphyses. Peripheral smear shows microcytic red cells with fine blue granules throughout the cytoplasm.',
 labs:[['Hemoglobin','8.9 g/dL'],['MCV','68 fL'],['Ferritin','10 ng/mL'],['Blood lead level','68 µg/dL (high)'],['Zinc protoporphyrin','Markedly high'],['Urine δ-aminolevulinic acid','High']],
 ask:'The blue granules in red cells result from inhibition of which enzyme?',
 c:[
  ['Ferrochelatase only', 'Ferrochelatase inhibition explains high protoporphyrin, not stippling.'],
  ['Porphobilinogen deaminase', 'Deficiency causes acute intermittent porphyria.'],
  ['Glucose-6-phosphate dehydrogenase', 'G6PD deficiency causes Heinz bodies and bite cells.'],
  ['δ-Aminolevulinic acid synthase', 'ALA synthase is not inhibited by lead; its deficiency causes sideroblastic anemia.'],
  ['Uroporphyrinogen decarboxylase', 'Deficiency causes porphyria cutanea tarda.'],
  ['Pyrimidine 5′-nucleotidase, leaving undegraded ribosomal RNA aggregates', 'Correct. Lead inhibits pyrimidine 5′-nucleotidase, so ribosomal RNA is not broken down and aggregates as basophilic stippling. Lead also inhibits δ-ALA dehydratase and ferrochelatase, reducing heme synthesis (microcytic anemia, high protoporphyrin). Chelate with succimer or, for severe cases, EDTA plus dimercaprol.'],
  ['Pyruvate kinase', 'PK deficiency causes echinocytes and hemolysis.']
 ], a:5,
 k:'Lead poisoning: inhibits ALA dehydratase and ferrochelatase (↑ALA, ↑protoporphyrin), pyrimidine 5′-nucleotidase (basophilic stippling); microcytic anemia, encephalopathy, neuropathy (wrist/foot drop in adults), lead lines; chelate with succimer, EDTA, dimercaprol.'
},
{
 id:'hm44', s:'Heme & onc', d:'Pathology',
 q:'A 7-year-old girl is referred to a pediatric hematologist for bleeding that has been present since infancy. Her mother reports spontaneous nosebleeds two or three times a month that last 20 minutes or more and have twice required nasal packing in the emergency department, bleeding from the gums with ordinary tooth brushing, and easy bruising with minimal trauma. She bled for 6 hours after a finger laceration at age 4 and required cautery, and she bled heavily after the loss of a primary tooth. She has never had bleeding into joints or deep muscles, has no joint swelling or contractures, and has had no intracranial hemorrhage. She takes no aspirin, nonsteroidal anti-inflammatory drugs or supplements. Her parents are first cousins of Middle Eastern descent and both are entirely asymptomatic, as are her three siblings; there is no bleeding history in any prior generation on either side. On examination she is well grown and well appearing, with scattered ecchymoses over the shins and forearms, petechiae on the buccal mucosa, and no splenomegaly, hepatomegaly, lymphadenopathy, telangiectasias, joint hypermobility, abnormal scarring, albinism or silvery hair. Laboratory studies show a normal hemoglobin, a normal white cell count, and a platelet count of 268,000/mm³ with a mean platelet volume of 9.2 fL; the peripheral smear shows platelets of entirely normal size and morphology with no clumping, no giant forms and no neutrophil inclusions. Prothrombin time, activated partial thromboplastin time, fibrinogen, von Willebrand factor antigen, ristocetin cofactor activity and factor VIII activity are all normal, and an iron panel shows mild iron deficiency. Light transmission platelet aggregometry is then performed with multiple agonists, and flow cytometry for platelet surface glycoproteins is sent.',
 ex:[{t:'table',title:'Platelet aggregation studies',head:['Agonist','Patient','Normal control'],rows:[['ADP','Absent','Normal'],['Collagen','Absent','Normal'],['Epinephrine','Absent','Normal'],['Arachidonic acid','Absent','Normal'],['Ristocetin','Normal','Normal']]}],
 labs:[['Platelets','268,000/mm³'],['Mean platelet volume','9.2 fL'],['Smear','normal platelet size'],['PT/aPTT/fibrinogen','normal'],['von Willebrand studies','normal'],['Aggregation to ADP','absent'],['Aggregation to collagen','absent'],['Aggregation to arachidonic acid','absent'],['Agglutination to ristocetin','normal'],['Ferritin','8 ng/mL']],
 ask:'Which defect is most likely?',
 c:[
  ['Absence of glycoprotein Ib', 'Bernard-Soulier has absent ristocetin aggregation and giant platelets.'],
  ['Absence of glycoprotein IIb/IIIa, which binds fibrinogen to link platelets', 'Correct. Glanzmann thrombasthenia (autosomal recessive) lacks GPIIb/IIIa (CD41/CD61), so platelets cannot bind fibrinogen and aggregate with any agonist except ristocetin, which tests GPIb-vWF adhesion. Count and size are normal.'],
  ['Immune thrombocytopenia', 'The platelet count is normal.'],
  ['Aspirin use', 'Aspirin blocks arachidonic acid and partially collagen responses but not ADP completely.'],
  ['Clopidogrel use', 'Clopidogrel blocks P2Y12 (ADP) responses mainly.'],
  ['Hemophilia A', 'Hemophilia prolongs the PTT with normal platelet function.'],
  ['Deficiency of von Willebrand factor', 'vWD shows reduced ristocetin aggregation.']
 ], a:1,
 k:'Glanzmann thrombasthenia: absent GPIIb/IIIa → no aggregation (except to ristocetin); normal count/size; mucocutaneous bleeding. GPIIb/IIIa inhibitors (abciximab, eptifibatide, tirofiban) mimic it.'
},
{
 id:'im24', s:'Immunology', d:'Immunology',
 q:'A 24-year-old woman with celiac disease and recurrent sinus infections is admitted for a cholecystectomy. Shortly after a blood transfusion begins for intraoperative bleeding, she develops hives, wheezing, facial swelling and a blood pressure of 70/40 mm Hg. She is treated with epinephrine and recovers. She has never been transfused before but has had two pregnancies. Laboratory studies after recovery are shown.',
 labs:[['IgA','<5 mg/dL (undetectable)'],['IgG','1,100 mg/dL'],['IgM','140 mg/dL'],['Anti-IgA antibodies','Present'],['Tissue transglutaminase IgA (prior)','Negative despite biopsy-proven celiac disease'],['Direct antiglobulin test','Negative']],
 ask:'Which is the most appropriate way to give blood products to this patient in the future?',
 c:[
  ['Use CMV-negative products', 'CMV status is unrelated.'],
  ['Use leukoreduced products only', 'Leukoreduction prevents febrile reactions and CMV transmission.'],
  ['Use irradiated products', 'Irradiation prevents graft-versus-host disease, not anaphylaxis.'],
  ['Premedicate with antihistamines and give standard products', 'Premedication does not reliably prevent anti-IgA anaphylaxis.'],
  ['Use washed red cells or products from IgA-deficient donors', 'Correct. Selective IgA deficiency is the most common primary immunodeficiency. Some patients form anti-IgA antibodies (IgG or IgE) and have anaphylaxis when transfused products containing IgA. Washed cells or IgA-deficient donor products prevent this. IgA deficiency also causes false-negative IgA-based celiac tests.'],
  ['Give IVIG before each transfusion', 'IVIG contains IgA and could trigger anaphylaxis.'],
  ['Avoid all transfusions permanently', 'Transfusions can be given safely with appropriate products.']
 ], a:4,
 k:'Selective IgA deficiency: most common primary immunodeficiency; often asymptomatic, sinopulmonary/GI infections (Giardia), autoimmunity, celiac (false-negative IgA tTG), anaphylaxis to IgA-containing blood products → use washed or IgA-deficient products.'
},
{
 id:'im25', s:'Immunology', d:'Immunology',
 q:'A 2-year-old boy is brought to the clinic because of recurrent ear infections, two episodes of pneumococcal pneumonia and a chronic itchy rash since infancy. He has had bloody diarrhea and prolonged bleeding after his circumcision. His maternal uncle died in childhood of "a bleeding problem and infections." He has eczematous plaques on the face and flexures and many petechiae.',
 labs:[['Platelet count','28,000/mm³'],['Mean platelet volume','Low (small platelets)'],['IgM','Low'],['IgG','Normal'],['IgA','High'],['IgE','High'],['Antibody response to pneumococcal polysaccharide vaccine','Absent']],
 ask:'The mutated gene in this disorder normally encodes a protein involved in which process?',
 c:[
  ['Mediating leukocyte adhesion through CD18', 'This is leukocyte adhesion deficiency.'],
  ['Repairing double-strand DNA breaks', 'This is the ATM defect in ataxia-telangiectasia.'],
  ['Reorganizing the actin cytoskeleton in hematopoietic cells', 'Correct. Wiskott-Aldrich syndrome is X-linked, from WAS gene mutations affecting actin polymerization needed for T-cell activation, immune synapse formation and platelet formation. It causes thrombocytopenia with small platelets, eczema and recurrent infections (especially with encapsulated organisms), with low IgM, and high IgA and IgE. Risk of lymphoma and autoimmunity is increased.'],
  ['Activating B-cell maturation through Bruton tyrosine kinase', 'BTK defects cause absent B cells with low all immunoglobulins.'],
  ['Expressing CD40 ligand on T cells', 'This is hyper-IgM syndrome.'],
  ['Generating superoxide in phagocytes', 'This is NADPH oxidase in chronic granulomatous disease.'],
  ['Signaling through STAT3 for Th17 development', 'This is hyper-IgE (Job) syndrome.']
 ], a:2,
 k:'Wiskott-Aldrich: X-linked WAS (actin cytoskeleton); triad thrombocytopenia (small platelets), eczema, recurrent infections; ↓IgM, ↑IgA and IgE; poor polysaccharide responses; ↑lymphoma; HSCT curative.'
},
{
 id:'im26', s:'Immunology', d:'Immunology',
 q:'A 6-year-old boy is brought to the clinic because of worsening clumsiness since he started walking and frequent sinus and lung infections. He walks with a wide-based, unsteady gait and has trouble moving his eyes to look at objects without turning his head. There are dilated small blood vessels on the whites of his eyes and on his ears. His parents are healthy. His sister had leukemia at age 8.',
 labs:[['IgA','Low'],['IgG2','Low'],['IgE','Low'],['α-Fetoprotein','High'],['Lymphocyte count','Low'],['Chromosomal breakage after radiation','Increased'],['MRI brain','Cerebellar atrophy']],
 ask:'The defective protein normally functions in which process?',
 c:[
  ['Unwinding DNA as a helicase', 'Helicase defects (BLM, WRN) cause Bloom and Werner syndromes.'],
  ['Repairing thymine dimers from UV light', 'This is nucleotide excision repair (xeroderma pigmentosum).'],
  ['Producing frataxin for mitochondrial iron handling', 'Frataxin deficiency causes Friedreich ataxia, without immunodeficiency.'],
  ['Sensing double-strand DNA breaks and activating cell cycle checkpoints', 'Correct. Ataxia-telangiectasia is autosomal recessive, caused by ATM mutations. ATM kinase senses double-strand breaks and activates p53 and repair. Defects cause cerebellar ataxia, telangiectasias, IgA/IgG2/IgE deficiency, high AFP, radiation sensitivity, and increased lymphoma and leukemia risk.'],
  ['Correcting mismatched bases after replication', 'This is mismatch repair (Lynch syndrome).'],
  ['Maintaining telomere length', 'Telomerase defects cause dyskeratosis congenita.'],
  ['Repairing interstrand crosslinks', 'This is the Fanconi anemia pathway.']
 ], a:3,
 k:'Ataxia-telangiectasia: ATM (double-strand break sensing) defect; ataxia, telangiectasias, ↓IgA/IgG2/IgE, ↑AFP, radiosensitivity (avoid x-rays), lymphoma/leukemia risk.'
},
{
 id:'im27', s:'Immunology', d:'Immunology',
 q:'A 33-year-old woman comes to the clinic because of fever, severe fatigue, muscle aches and a worsening rash for 2 weeks. She was started on peginterferon alfa for chronic hepatitis D infection 6 weeks ago. Since then she has had flu-like symptoms after each injection, low mood and thinning hair. Her hepatitis D RNA level has fallen substantially. Temperature is 38.1°C. Laboratory studies show a leukocyte count of 2,100/µL, platelets 92,000/µL and ALT improving. Her TSH is now 18 µU/mL with low free T4, and thyroid peroxidase antibodies are positive.',
 ask:'Which statement best describes the normal role of the protein she is receiving?',
 c:[
  ['Type I interferons (α and β) are released by virus-infected cells and plasmacytoid dendritic cells and make nearby cells resistant to infection by inducing enzymes that degrade viral RNA and halt protein synthesis, and they increase MHC class I expression and NK cell activity', 'Correct. Type I interferons are induced when pattern recognition receptors detect viral nucleic acid. They signal through JAK-STAT to induce antiviral proteins such as RNase L and protein kinase R, which destroy viral RNA and stop translation in infected and neighboring cells, and they boost MHC class I display and NK killing. Therapeutic interferon alfa (hepatitis B and D, some cancers) commonly causes flu-like symptoms, depression, cytopenias and autoimmune thyroiditis. Interferon-γ (type II) instead activates macrophages and is used in chronic granulomatous disease.'],
  ['It acts by inhibiting viral polymerase directly, like a nucleoside analog', 'Interferon acts on host cells to induce antiviral states.'],
  ['It is a monoclonal antibody against hepatitis D surface proteins', 'Peginterferon alfa is a cytokine, not an antibody.'],
  ['It is IL-2, which expands cytotoxic T cells', 'IL-2 (aldesleukin) is used in some cancers and causes capillary leak.'],
  ['It is a colony-stimulating factor that raises neutrophil counts', 'G-CSF raises neutrophils; this drug lowered her counts.'],
  ['It is TNF-α, which causes fever through hypothalamic prostaglandins', 'TNF is not given therapeutically; it is blocked in autoimmune disease.'],
  ['It is interferon-γ, which activates macrophages to kill intracellular organisms', 'That is type II interferon, used in chronic granulomatous disease.']
 ], a:0,
 k:'Type I interferons (α/β): from infected cells and pDCs → antiviral state (RNase L, PKR), ↑MHC I and NK activity; therapeutic IFN-α: flu-like illness, depression, cytopenias, autoimmune thyroiditis.'
},
{
 id:'im28', s:'Immunology', d:'Immunology',
 q:'A 9-year-old girl is brought to the clinic because of recurrent skin abscesses and two episodes of pneumonia complicated by lung cysts. Her face has a broad nose and coarse features. She has severe eczema-like rash on the face and scalp. She still has several baby teeth that have not fallen out, and she broke her arm after a minor fall. Abscesses on her legs are cool and not tender despite growing Staphylococcus aureus.',
 labs:[['IgE','4,200 IU/mL (high)'],['Eosinophils','14%'],['IgG, IgA, IgM','Normal'],['Th17 cells','Low'],['Neutrophil oxidative burst','Normal']],
 ask:'A mutation in which gene most likely causes this condition?',
 c:[
  ['BTK, impairing B-cell development', 'Bruton disease has low immunoglobulins.'],
  ['AIRE, impairing central tolerance', 'AIRE defects cause autoimmune polyendocrinopathy.'],
  ['CYBB, impairing NADPH oxidase', 'Chronic granulomatous disease has an abnormal oxidative burst.'],
  ['ITGB2, impairing leukocyte adhesion', 'LAD causes delayed cord separation and no pus.'],
  ['WAS, impairing actin polymerization', 'Wiskott-Aldrich has thrombocytopenia.'],
  ['STAT3, impairing Th17 differentiation and neutrophil recruitment', 'Correct. Autosomal dominant hyper-IgE (Job) syndrome results from STAT3 mutations, reducing Th17 cells and IL-17, so neutrophils are poorly recruited. Features ("FATED"): coarse Facies, cold (noninflamed) staphylococcal Abscesses, retained primary Teeth, high IgE, and Dermatologic eczema, plus fractures and lung cysts.'],
  ['LYST, impairing lysosomal trafficking', 'Chédiak-Higashi has albinism and giant granules.']
 ], a:5,
 k:'Hyper-IgE (Job) syndrome: STAT3 (AD) → ↓Th17 → poor neutrophil recruitment; FATED: coarse Facies, cold staph Abscesses, retained baby Teeth, ↑IgE, Dermatologic (eczema); fractures, lung cysts (pneumatoceles).'
},
{
 id:'mu34', s:'Multisystem', d:'Pathology',
 q:'A 74-year-old man is brought to the emergency department after being found outdoors on a cold winter morning. He had been drinking alcohol the night before. He is confused and shivering has stopped. His core temperature is 29.5°C (85.1°F), pulse is 38/min, respiratory rate is 8/min and blood pressure is 84/50 mm Hg. Pupils are dilated and sluggish. He has generalized rigidity. Urine output was high in the first hour despite hypotension.',
 ex:[{t:'ecg',title:'Lead II rhythm strip',rhythm:'sinus',rate:38,lead:'II'}],
 labs:[['Potassium','5.6 mEq/L'],['Glucose','62 mg/dL'],['Hematocrit','52%'],['Platelet count','92,000/mm³'],['PT','Normal when tested at 37°C'],['Amylase','High'],['ECG','Sinus bradycardia, J (Osborn) waves, prolonged QT']],
 ask:'Which explanation best accounts for his early high urine output?',
 c:[
  ['Alcohol stimulating ADH release', 'Alcohol inhibits ADH, but the main explanation in hypothermia is cold diuresis.'],
  ['Rhabdomyolysis with myoglobinuria', 'This could occur but does not explain diuresis early in hypothermia.'],
  ['Acute tubular necrosis with polyuria', 'ATN causes oliguria early.'],
  ['Hyperglycemia causing osmotic diuresis', 'His glucose is low.'],
  ['Primary polydipsia', 'He has not been drinking water.'],
  ['Increased aldosterone', 'Aldosterone would reduce urine output.'],
  ['Peripheral vasoconstriction shifts blood centrally and cold reduces ADH effect on the collecting duct ("cold diuresis")', 'Correct. Cold causes vasoconstriction, raising central blood volume (suppressing ADH and stimulating natriuretic peptides) and reducing tubular responsiveness, producing cold diuresis and later hypovolemia (high hematocrit). Hypothermia also causes bradycardia, Osborn waves, arrhythmias (VF risk when moved roughly), coagulopathy (missed on lab tests run at 37°C) and hyperglycemia or hypoglycemia.']
 ], a:6,
 k:'Hypothermia: shivering stops <32°C; bradycardia, Osborn J waves, VF risk; cold diuresis; coagulopathy (normal labs at 37°C); hyperkalemia predicts poor outcome; "not dead until warm and dead."'
},
{
 id:'mu35', s:'Multisystem', d:'Physiology',
 q:'A 28-year-old man is brought to the trauma bay after a motorcycle crash with an open femur fracture and a pelvic fracture. In the field he received 2 L of cold crystalloid. His core temperature is 34.2°C (93.6°F), pulse is 140/min and blood pressure is 76/40 mm Hg. He continues to ooze blood from IV sites and wounds despite pressure. A massive transfusion protocol is activated.',
 labs:[['Arterial pH','7.12'],['Lactate','9.4 mmol/L'],['Base deficit','14 mEq/L'],['Hemoglobin','7.2 g/dL'],['Platelet count','88,000/mm³'],['INR','2.1'],['Fibrinogen','110 mg/dL'],['Ionized calcium','0.9 mmol/L (low)']],
 ask:'Which best explains how hypothermia and acidosis worsen his bleeding?',
 c:[
  ['They increase production of clotting factors that are then consumed', 'Hypothermia and acidosis do not raise factor production.'],
  ['They cause vitamin K deficiency', 'Vitamin K deficiency develops over days.'],
  ['They activate antithrombin excessively', 'This is not the main mechanism.'],
  ['They increase von Willebrand factor', 'vWF changes do not explain the coagulopathy.'],
  ['They slow the enzymatic activity of clotting factors and impair platelet function, while crystalloid dilutes remaining factors', 'Correct. The "lethal triad" of trauma is hypothermia, acidosis and coagulopathy. Coagulation proteases and platelets work poorly when cold and acidic; dilution and consumption add to the problem. Damage control resuscitation uses warmed blood products in balanced ratios (1:1:1), calcium and limited crystalloid.'],
  ['They trigger heparin-induced thrombocytopenia', 'He has not received heparin.'],
  ['They cause hemophilia A', 'Hemophilia is inherited.']
 ], a:4,
 k:'Lethal triad of trauma: hypothermia, acidosis, coagulopathy (cold and acid impair enzymes and platelets; dilution from crystalloid; consumption). Treat with warmed 1:1:1 blood products, calcium, tranexamic acid, hemorrhage control.'
},
{
 id:'mu36', s:'Multisystem', d:'Microbiology',
 q:'A 36-year-old man from Wisconsin comes to the emergency department because of lightheadedness and an episode of fainting. Five weeks ago he went hiking and later had a large red rash with central clearing on his back that faded. Over the past week he has had fatigue, joint aches and drooping of the right side of his face. His pulse is 38/min and regular. He has a right lower motor neuron facial palsy. ECG shows complete heart block with a narrow-complex escape rhythm.',
 ex:[{t:'ecg',title:'Rhythm strip',rhythm:'av3',rate:38,lead:'II'}],
 labs:[['Lyme ELISA','Positive'],['Lyme IgM Western blot','Positive'],['Troponin I','Slightly elevated'],['Potassium','4.2 mEq/L'],['TSH','1.8 µU/mL']],
 ask:'Which is the most appropriate treatment?',
 c:[
  ['Oral doxycycline as an outpatient', 'Outpatient oral therapy is used for mild carditis (first-degree block with PR <300 msec), not complete heart block.'],
  ['High-dose glucocorticoids', 'Steroids do not treat the infection.'],
  ['Atropine alone and discharge', 'Atropine is temporary and does not treat the cause.'],
  ['Observation, since it will resolve on its own', 'Complete heart block with syncope requires treatment.'],
  ['Intravenous vancomycin', 'Vancomycin does not reliably treat Borrelia.'],
  ['Permanent pacemaker without antibiotics', 'The block usually resolves with antibiotics; a permanent device is rarely needed.'],
  ['Intravenous ceftriaxone with temporary pacing if needed', 'Correct. Lyme carditis (early disseminated Borrelia burgdorferi infection) causes AV block, often fluctuating. High-degree block requires hospitalization, IV ceftriaxone and temporary pacing if unstable; it usually resolves with treatment, so a permanent pacemaker is rarely needed.']
 ], a:6,
 k:'Lyme carditis (early disseminated): AV block (can be complete), myocarditis; with facial palsy and migratory arthralgias. Treat with IV ceftriaxone (temporary pacing if needed); mild cases oral doxycycline.'
},
{
 id:'mu37', s:'Multisystem', d:'Biochemistry',
 q:'A 58-year-old woman is brought to the emergency department because of confusion, nausea, constipation and frequent urination for 2 weeks. She read online that "megadoses" of vitamin D prevent infections and has been taking 50,000 IU daily for 4 months. She has no history of cancer or kidney disease. Her blood pressure is 152/90 mm Hg. She appears dehydrated. ECG shows a shortened QT interval.',
 labs:[['Calcium','14.2 mg/dL'],['Phosphate','5.1 mg/dL (high)'],['PTH','6 pg/mL (low)'],['PTHrP','Undetectable'],['25-hydroxyvitamin D','310 ng/mL (very high)'],['1,25-dihydroxyvitamin D','High-normal'],['Creatinine','2.1 mg/dL']],
 ask:'Which mechanism best explains her hypercalcemia?',
 c:[
  ['Very high 25-hydroxyvitamin D activating vitamin D receptors and increasing intestinal calcium and phosphate absorption and bone resorption', 'Correct. In vitamin D intoxication, massive 25-OH vitamin D levels bind the vitamin D receptor directly and displace 1,25-(OH)2D from binding protein, increasing gut calcium and phosphate absorption and bone resorption. PTH is suppressed. Treat with fluids, stopping vitamin D, glucocorticoids and bisphosphonates.'],
  ['PTHrP secretion from a tumor', 'PTHrP is undetectable and phosphate is high.'],
  ['Autonomous PTH secretion', 'PTH is suppressed.'],
  ['Thiazide-induced calcium reabsorption', 'She is not on thiazides.'],
  ['Immobilization', 'She has not been immobilized.'],
  ['Milk-alkali syndrome', 'This requires heavy calcium and alkali intake with metabolic alkalosis.'],
  ['Granulomatous 1α-hydroxylase activity', 'This raises 1,25 vitamin D with normal 25-OH vitamin D.']
 ], a:0,
 k:'Vitamin D toxicity: very high 25-OH D, ↑Ca and ↑phosphate, ↓PTH; symptoms: confusion, polyuria, constipation, kidney stones/injury, short QT. Contrast sarcoidosis (↑1,25 D), PTHrP (↓phosphate).'
},
{
 id:'mu38', s:'Multisystem', d:'Pathology',
 q:'A 22-year-old woman is brought to the emergency department 10 minutes after she was stung on the forearm by a bee while gardening. Within 3 minutes she developed generalized intense pruritus beginning in the palms and scalp, then widespread raised wheals with surrounding flare over the trunk and limbs, swelling of the lips, tongue and periorbital tissue, a hoarse voice with a sensation of throat tightening, inspiratory stridor, diffuse expiratory wheeze with chest tightness, crampy abdominal pain with one episode of vomiting and diarrhea, and lightheadedness with a feeling of impending doom. She had a large local reaction to a sting 2 years ago but no systemic reaction, and she has mild asthma treated with an inhaled corticosteroid and takes propranolol for migraine prophylaxis. On arrival she is anxious, flushed and diaphoretic, with a temperature of 36.8°C, pulse 132/min, respirations 28/min, blood pressure 74/38 mm Hg and oxygen saturation 89% on room air. There is audible stridor, diffuse polyphonic wheeze with a prolonged expiratory phase, no focal consolidation, a soft abdomen and no urticarial lesion at the sting site itself beyond a small punctum from which the stinger has been scraped away. Peripheral intravenous access is obtained. She has had no prior anaphylaxis, carries no autoinjector, and is not taking an ACE inhibitor; she has no family history of hereditary angioedema and no antecedent urticaria of her own.',
 labs:[['Pulse','132/min'],['Blood pressure','74/38 mm Hg'],['Respirations','28/min'],['Oxygen saturation','89% on room air'],['Airway','Stridor, tongue and lip swelling'],['Chest','Diffuse expiratory wheeze'],['Skin','Generalized urticaria'],['Gastrointestinal','Cramps, vomiting, diarrhea'],['Regular medication','Propranolol'],['Serum tryptase (drawn)','Pending']],
 ask:'Which is the most appropriate first treatment, and why does it work on several organ systems at once?',
 c:[
  ['Nebulized albuterol alone', 'Albuterol helps bronchospasm but not shock or airway edema.'],
  ['Intravenous norepinephrine first', 'Vasopressors may be needed later; epinephrine is first.'],
  ['Intramuscular epinephrine, which activates α1 receptors (vasoconstriction, less edema), β1 (cardiac output) and β2 (bronchodilation, less mediator release)', 'Correct. Anaphylaxis is an IgE-mediated type I reaction with mast cell release of histamine, tryptase, leukotrienes and prostaglandins, causing vasodilation, capillary leak, bronchospasm and GI cramps. IM epinephrine in the thigh is first-line; fluids, antihistamines and steroids are adjuncts.'],
  ['Subcutaneous terbutaline', 'This is not first-line for anaphylaxis.'],
  ['Removal of the stinger and observation', 'She is in shock and needs immediate treatment.'],
  ['Intravenous diphenhydramine, which blocks all mediators', 'Antihistamines block only histamine and do not treat hypotension or bronchospasm adequately.'],
  ['Intravenous methylprednisolone, which works within minutes', 'Steroids act over hours.']
 ], a:2,
 k:'Anaphylaxis: type I hypersensitivity (IgE cross-linking → mast cell/basophil degranulation); skin, airway, cardiovascular, GI; ↑tryptase. Treat with IM epinephrine (α1, β1, β2), fluids, adjuncts; biphasic reactions possible; patients on β-blockers may need glucagon.'
},
{
 id:'mu39', s:'Multisystem', d:'Microbiology',
 q:'A 41-year-old man comes to the clinic because of fevers that come and go, drenching sweats, fatigue, back pain and pain in his testicle for 6 weeks. He recently returned from a trip to the Mediterranean, where he ate fresh goat cheese made from unpasteurized milk. His temperature is 38.9°C (102.0°F). He has hepatosplenomegaly, a tender, swollen right testis and tenderness over the lower lumbar spine. MRI shows lumbar spondylitis. Blood cultures held for an extended period grow a small, gram-negative coccobacillus.',
 labs:[['Leukocyte count','5,200/mm³ (relative lymphocytosis)'],['ALT','88 U/L'],['ESR','62 mm/h'],['Liver biopsy','Noncaseating granulomas']],
 ask:'Which feature of this organism best explains the chronic, relapsing illness?',
 c:[
  ['It undergoes antigenic variation of surface proteins', 'This describes Borrelia recurrentis (relapsing fever).'],
  ['It is transmitted by tick bites', 'Brucella is acquired from animals and dairy, not ticks.'],
  ['It produces an exotoxin that raises cAMP', 'This does not explain chronic intracellular infection.'],
  ['It lacks a cell wall', 'Mycoplasma lacks a cell wall.'],
  ['It forms biofilm on prosthetic devices', 'Biofilm does not explain this illness.'],
  ['It survives and replicates inside macrophages of the reticuloendothelial system', 'Correct. Brucella is a facultative intracellular gram-negative coccobacillus acquired from unpasteurized dairy or animal contact. It survives inside macrophages, causing undulant fever, granulomas in the liver and spleen, osteoarticular infection (spondylitis, sacroiliitis) and orchitis. Treatment is prolonged doxycycline with rifampin or an aminoglycoside.'],
  ['It forms spores that survive in milk', 'Brucella does not form spores.']
 ], a:5,
 k:'Brucella: facultative intracellular gram-negative coccobacillus; unpasteurized dairy, livestock; undulant fever, sweats, hepatosplenomegaly, spondylitis, orchitis; granulomas; doxycycline + rifampin (or aminoglycoside); laboratory biosafety hazard.'
},
{
 id:'ms32', s:'Musculoskeletal', d:'Anatomy',
 q:'A 27-year-old weightlifter comes to the clinic because of weakness when bending his elbow and turning his palm up, along with numbness on the outer forearm, for 2 weeks. The symptoms began after an intense workout with heavy biceps curls. Examination shows weakness of elbow flexion and forearm supination. The biceps reflex is reduced. Sensation is decreased over the lateral side of the forearm. Shoulder abduction, wrist extension and sensation in the hand are normal.',
 labs:[['Electromyography','Denervation in biceps and brachialis; normal deltoid and triceps'],['Nerve conduction','Reduced amplitude of the lateral antebrachial cutaneous nerve']],
 ask:'Which nerve is most likely injured?',
 c:[
  ['Medial antebrachial cutaneous nerve', 'This is purely sensory on the medial forearm.'],
  ['Musculocutaneous nerve', 'Correct. The musculocutaneous nerve (C5–C7) pierces the coracobrachialis and supplies the biceps, brachialis and coracobrachialis, then continues as the lateral antebrachial cutaneous nerve. Injury (sometimes from intense exercise or coracobrachialis compression) weakens elbow flexion and supination and numbs the lateral forearm.'],
  ['Radial nerve', 'Radial injury causes wrist drop and loss of sensation on the dorsum of the hand.'],
  ['Ulnar nerve', 'Ulnar injury causes weakness of intrinsic hand muscles and medial hand numbness.'],
  ['Axillary nerve', 'Axillary injury weakens shoulder abduction and numbs the lateral shoulder.'],
  ['Median nerve', 'Median injury affects forearm flexors, pronation and thenar muscles.'],
  ['Upper trunk of the brachial plexus', 'Upper trunk injury also weakens the deltoid and external rotators.']
 ], a:1,
 k:'Musculocutaneous nerve (C5–C7): coracobrachialis, biceps, brachialis; lateral forearm sensation (lateral antebrachial cutaneous). Injury → weak elbow flexion/supination, ↓biceps reflex.'
},
{
 id:'ms33', s:'Musculoskeletal', d:'Pathology',
 q:'A 52-year-old woman comes to the clinic because of dry eyes that feel gritty and a dry mouth for 1 year. She has difficulty swallowing crackers without water and has had several new dental cavities. She has joint pain in her hands. Both parotid glands are enlarged and firm. Schirmer test shows reduced tear production. A lower lip biopsy is performed.',
 labs:[['Anti-Ro/SSA','Positive'],['Anti-La/SSB','Positive'],['Rheumatoid factor','Positive'],['ANA','Positive, speckled'],['IgG','2,400 mg/dL (high)'],['Lip biopsy','Focal lymphocytic sialadenitis (dense lymphocytic foci around ducts)']],
 ask:'This patient has an increased long-term risk of which complication?',
 c:[
  ['Pancreatic adenocarcinoma', 'This is not associated.'],
  ['Thyroid papillary carcinoma', 'This is not a classic complication.'],
  ['Squamous cell carcinoma of the tongue', 'Smoking and HPV are main risks.'],
  ['Marginal zone B-cell (MALT) lymphoma of the parotid gland', 'Correct. Sjögren syndrome is autoimmune destruction of exocrine glands by lymphocytes. Chronic B-cell stimulation raises the risk of B-cell lymphoma, especially marginal zone lymphoma in the salivary glands; new, persistent unilateral parotid enlargement is a warning sign. Anti-Ro antibodies in pregnancy can cause neonatal lupus and congenital heart block.'],
  ['Pleomorphic adenoma', 'This benign tumor is not linked to Sjögren.'],
  ['Multiple myeloma', 'Myeloma is not the characteristic lymphoid malignancy here.'],
  ['Osteosarcoma of the jaw', 'This is not associated.']
 ], a:3,
 k:'Sjögren syndrome: lymphocytic destruction of lacrimal and salivary glands (dry eyes, dry mouth, dental caries, parotid swelling); anti-Ro/SSA, anti-La/SSB; ↑B-cell (MALT) lymphoma risk; neonatal lupus/heart block from anti-Ro in pregnancy.'
},
{
 id:'ms34', s:'Musculoskeletal', d:'Physiology',
 q:'A muscle physiology laboratory studies isolated, permeabilized skeletal muscle fibers. The fibers are bathed in solutions with calcium and different concentrations of ATP, and force and fiber stiffness are measured. When ATP is removed after a contraction, the fibers remain rigid and cannot be stretched, even though calcium is then removed. Adding ATP back allows them to relax.',
 labs:[['Calcium + ATP','Contraction'],['No calcium + ATP','Relaxed'],['Calcium, then ATP removed','Rigid, high stiffness, no relaxation'],['ATP added back (no calcium)','Relaxation']],
 ask:'Which step of the cross-bridge cycle requires ATP and explains the rigid state when ATP is absent?',
 c:[
  ['ATP binding to actin to permit cross-bridge formation', 'ATP acts on myosin, not actin.'],
  ['Binding of ATP to myosin, which releases the myosin head from actin', 'Correct. ATP binding to myosin detaches the myosin head from actin; hydrolysis then cocks the head. Without ATP, heads stay bound to actin in the rigor state, as in rigor mortis after death.'],
  ['ATP-dependent release of calcium from the sarcoplasmic reticulum', 'Calcium release through ryanodine receptors is not ATP driven; reuptake by SERCA uses ATP.'],
  ['ATP-dependent movement of tropomyosin to expose binding sites', 'Tropomyosin moves in response to calcium binding troponin.'],
  ['ATP-dependent binding of calcium to troponin C', 'Calcium binding to troponin does not require ATP.'],
  ['ATP-dependent depolarization of the T tubules', 'Depolarization depends on ion channels.'],
  ['Hydrolysis of ATP during the power stroke', 'The power stroke occurs with release of phosphate; ATP is not hydrolyzed during it.']
 ], a:1,
 k:'Cross-bridge cycle: ATP binds myosin → detaches from actin; hydrolysis cocks head; Pi release → power stroke; ADP release → rigor until next ATP. No ATP → rigor mortis. SERCA uses ATP for relaxation.'
},
{
 id:'ms35', s:'Musculoskeletal', d:'Anatomy',
 q:'A 21-year-old soccer player comes to the emergency department after injuring his right knee. He planted his foot and pivoted sharply, heard a pop and fell. The knee swelled within 2 hours. He cannot continue playing. With the knee flexed to 20 to 30 degrees and the femur stabilized, the tibia slides forward excessively compared with the other side, with a soft end point. Aspiration of the knee shows blood.',
 labs:[['Knee aspirate','Hemarthrosis, no fat globules'],['Knee x-ray','Small avulsion fragment at the lateral tibial plateau (Segond fracture)'],['MRI','Pending']],
 ask:'Which ligament is most likely torn, and which motion does it normally prevent?',
 c:[
  ['Medial collateral ligament; valgus stress', 'MCL injury causes medial pain and laxity with valgus stress.'],
  ['Lateral collateral ligament; varus stress', 'LCL injury causes laxity with varus stress.'],
  ['Patellar tendon; knee extension', 'Patellar tendon rupture causes inability to extend the knee.'],
  ['Medial meniscus; rotational locking', 'Meniscal tears cause joint line pain, locking and slower swelling.'],
  ['Iliotibial band; lateral knee friction', 'This causes overuse pain in runners.'],
  ['Posterior cruciate ligament; posterior translation of the tibia', 'PCL injury follows a dashboard blow to the flexed knee and shows a positive posterior drawer.'],
  ['Anterior cruciate ligament; anterior translation of the tibia on the femur', 'Correct. The ACL runs from the anterior intercondylar tibia to the lateral femoral condyle and prevents anterior tibial displacement. Noncontact pivoting with a pop and rapid hemarthrosis is classic. The Lachman test is the most sensitive exam. It is often injured with the medial meniscus and MCL ("unhappy triad").']
 ], a:6,
 k:'ACL: prevents anterior tibial translation; noncontact pivot injury, pop, rapid hemarthrosis, positive Lachman/anterior drawer, Segond fracture; unhappy triad with MCL and medial (classically) meniscus.'
},
{
 id:'ms36', s:'Musculoskeletal', d:'Pathology',
 q:'A 72-year-old woman comes to the clinic because of pain and stiffness in her shoulders, neck and hips for 2 months. She has trouble getting out of bed and combing her hair because of morning stiffness lasting 2 hours. She has lost 3 kg (7 lb) and feels tired. She has no headache, jaw pain or vision changes. Range of motion of the shoulders and hips is limited by pain. Muscle strength is normal when pain is controlled.',
 labs:[['ESR','78 mm/h'],['C-reactive protein','46 mg/L'],['Creatine kinase','Normal'],['Rheumatoid factor','Negative'],['Anti-CCP','Negative'],['Hemoglobin','11.2 g/dL (normocytic)'],['TSH','2.0 µU/mL']],
 ask:'Which is the most appropriate treatment, and what associated condition must be watched for?',
 c:[
  ['NSAIDs alone; rheumatoid arthritis', 'NSAIDs are rarely enough, and RA serology is negative.'],
  ['Statin discontinuation; statin myopathy', 'She is not described as taking statins, and CK is normal.'],
  ['Low-dose prednisone; giant cell arteritis', 'Correct. Polymyalgia rheumatica causes proximal pain and stiffness in adults over 50 with high ESR and CRP, but normal CK and strength. It responds dramatically to low-dose glucocorticoids. About 15–20% of patients also develop giant cell arteritis, so headache, jaw claudication or vision changes require urgent evaluation.'],
  ['Physical therapy only; fibromyalgia', 'Fibromyalgia has normal inflammatory markers.'],
  ['Methotrexate alone; lupus', 'Methotrexate is a steroid-sparing agent, not first line.'],
  ['Levothyroxine; hypothyroid myopathy', 'TSH is normal.'],
  ['High-dose prednisone; dermatomyositis', 'Dermatomyositis causes true weakness, high CK and a rash.']
 ], a:2,
 k:'Polymyalgia rheumatica: >50 years, proximal (shoulder/hip girdle) pain and morning stiffness, ↑ESR/CRP, normal CK and strength; rapid response to low-dose prednisone; associated with giant cell arteritis.'
},
{
 id:'ms37', s:'Musculoskeletal', d:'Anatomy',
 q:'A newborn girl weighing 4,600 g is delivered vaginally after a prolonged second stage of labor complicated by shoulder dystocia; strong traction was applied to her head to deliver the anterior shoulder. On examination at 2 hours of age, her right arm hangs limply at her side, adducted and internally rotated at the shoulder, with the elbow extended and the forearm pronated; the wrist is slightly flexed. She grasps the examiner\'s finger strongly with the right hand. The Moro reflex is absent on the right but present on the left. There is no Horner syndrome. An x-ray shows no clavicle or humerus fracture.',
 ask:'Which part of the brachial plexus was most likely injured?',
 c:[
  ['The median nerve at the elbow', 'Median nerve injury would weaken grasp, which is normal.'],
  ['The lower trunk (C8–T1), stretched by upward traction on the arm', 'Klumpke palsy causes weak hand intrinsics and clawing, sometimes with Horner syndrome; her grasp is normal.'],
  ['The posterior cord, causing wrist drop', 'Posterior cord injury affects the radial and axillary nerves; her posture fits upper trunk injury.'],
  ['The upper trunk (C5–C6), stretched when the head was pulled away from the shoulder', 'Correct. Erb palsy follows excessive lateral traction on the neck during delivery (or a fall onto the shoulder in adults), injuring the upper trunk. Loss of the suprascapular, axillary and musculocutaneous nerve functions weakens shoulder abduction and external rotation (supraspinatus, infraspinatus, deltoid) and elbow flexion and supination (biceps), giving the "waiter\'s tip" posture. The grasp is preserved because C8–T1 are spared. Most cases recover over months.'],
  ['The long thoracic nerve, causing a winged scapula', 'Long thoracic injury causes winging, not this arm posture.'],
  ['The radial nerve at the spiral groove', 'Radial injury causes wrist drop with preserved shoulder function.'],
  ['The spinal cord at C5 from a birth injury', 'A cord injury would usually affect both sides and the legs.']
 ], a:3,
 k:'Erb palsy (upper trunk C5–C6, lateral neck traction): arm adducted, internally rotated, elbow extended, forearm pronated (waiter\'s tip); grasp spared. Klumpke (C8–T1): claw hand ± Horner.'
},
{
 id:'ms38', s:'Musculoskeletal', d:'Pathology',
 q:'A 42-year-old woman comes to the clinic because of widespread pain in her muscles and joints for 2 years, along with fatigue, unrefreshing sleep, headaches and trouble concentrating. The pain is in both sides of her body, above and below the waist. She has irritable bowel symptoms and anxiety. Examination shows tenderness at many soft tissue sites but no joint swelling, weakness or rash.',
 labs:[['ESR','8 mm/h'],['C-reactive protein','<1 mg/L'],['Creatine kinase','Normal'],['TSH','1.6 µU/mL'],['ANA','Negative'],['Rheumatoid factor','Negative'],['Hemoglobin','13.4 g/dL'],['25-hydroxyvitamin D','32 ng/mL']],
 ask:'Which is the most appropriate initial management?',
 c:[
  ['Repeated imaging of all painful areas', 'Imaging is not needed and can increase anxiety.'],
  ['Methotrexate', 'She has no inflammatory arthritis.'],
  ['Daily opioid analgesics', 'Opioids are not effective and carry risks.'],
  ['Strict bed rest', 'Inactivity worsens symptoms.'],
  ['Muscle biopsy', 'Normal CK and strength make myopathy unlikely.'],
  ['Graded aerobic exercise, sleep hygiene and cognitive behavioral therapy, with medications such as duloxetine if needed', 'Correct. Fibromyalgia is a disorder of central pain processing (central sensitization) with widespread pain, fatigue, sleep and mood problems and normal laboratory tests. Exercise, education and CBT are most effective; SNRIs (duloxetine, milnacipran), pregabalin or amitriptyline can help.'],
  ['Long-term high-dose prednisone', 'There is no inflammation; steroids are harmful.']
 ], a:5,
 k:'Fibromyalgia: chronic widespread pain, fatigue, sleep disturbance, cognitive symptoms; normal labs; central sensitization. Treat with exercise, CBT, sleep hygiene; duloxetine, milnacipran, pregabalin, amitriptyline.'
},
{
 id:'ms39', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 54-year-old man with recurrent gout attacks is started on a long-term drug to lower his serum uric acid. A 24-hour urine collection shows he excretes less than normal amounts of uric acid. His kidney function is normal, and he has no history of kidney stones. A month later he starts penicillin for an infection, and his penicillin levels are higher than expected.',
 labs:[['Serum uric acid','9.2 mg/dL'],['24-hour urine uric acid','420 mg (low)'],['Creatinine','0.9 mg/dL'],['eGFR','92 mL/min/1.73 m²']],
 ask:'The urate-lowering drug most likely acts by which mechanism?',
 c:[
  ['Inhibiting cyclooxygenase', 'NSAIDs reduce inflammation, not urate.'],
  ['Binding tubulin in neutrophils', 'This is colchicine, which does not lower urate.'],
  ['Converting uric acid to allantoin', 'Pegloticase is a recombinant uricase.'],
  ['Inhibiting xanthine oxidase', 'Allopurinol and febuxostat lower urate production.'],
  ['Inhibiting URAT1 and organic anion transporters in the proximal tubule, reducing uric acid reabsorption', 'Correct. Probenecid is a uricosuric drug that blocks urate reabsorption in the proximal tubule, increasing excretion. It also blocks tubular secretion of penicillin and other organic anions, raising their levels. It should be avoided in patients with kidney stones or reduced GFR, and is best for underexcreters.'],
  ['Inhibiting IL-1β', 'Anakinra and canakinumab block IL-1 for acute flares.'],
  ['Increasing uric acid secretion by stimulating OAT channels', 'Probenecid inhibits, not stimulates, these transporters.']
 ], a:4,
 k:'Probenecid: uricosuric (inhibits URAT1/OAT in PCT); avoid with stones or low GFR; also ↓penicillin and cephalosporin secretion. Xanthine oxidase inhibitors (allopurinol, febuxostat) for overproducers/most patients; pegloticase for refractory gout.'
},
{
 id:'ne38', s:'Neurology', d:'Pathology',
 q:'An 82-year-old man is brought to the clinic by his daughter because he has become more forgetful and unsteady over 3 weeks, with headaches. He fell in his kitchen and hit his head 6 weeks ago but seemed fine afterward. He has a history of alcohol use disorder and takes apixaban for atrial fibrillation. He is drowsy but oriented to person. He has mild left-sided weakness. CT of the head shows a crescent-shaped collection over the right cerebral convexity that crosses suture lines but does not cross the midline, with mixed low and high density.',
 labs:[['Platelet count','148,000/mm³'],['PT / INR','13.8 s / 1.2'],['Creatinine','1.0 mg/dL'],['Sodium','136 mEq/L']],
 ask:'Bleeding from which vessels most likely caused this lesion, and why is this patient at risk?',
 c:[
  ['Bridging veins between the cortex and dural sinuses, stretched by brain atrophy from age and alcohol', 'Correct. Subdural hematomas arise from torn bridging veins, often after minor trauma in older adults with brain atrophy (alcohol use, dementia) and anticoagulation. Chronic subdurals present weeks later with confusion and focal signs. CT shows a crescent that crosses sutures but not the midline (dural reflections such as the falx).'],
  ['Berry aneurysm in the circle of Willis', 'This causes subarachnoid hemorrhage.'],
  ['Middle meningeal artery torn by a temporal bone fracture', 'This causes an epidural hematoma, which is lens shaped and does not cross sutures.'],
  ['Lenticulostriate arteries with Charcot-Bouchard aneurysms', 'This causes deep intraparenchymal hemorrhage in hypertension.'],
  ['Superior sagittal sinus thrombosis', 'Venous sinus thrombosis causes venous infarcts and hemorrhage, not a convexity crescent.'],
  ['Cortical arteries weakened by amyloid', 'Amyloid angiopathy causes lobar hemorrhage.'],
  ['Choroid plexus vessels', 'This causes intraventricular hemorrhage.']
 ], a:0,
 k:'Subdural hematoma: bridging veins; crescent, crosses sutures, not midline; elderly/alcohol/atrophy/anticoagulants, shaken babies; chronic SDH presents with gradual confusion. Epidural: middle meningeal artery, lens shaped, lucid interval, does not cross sutures.'
},
{
 id:'ne39', s:'Neurology', d:'Histology',
 q:'An 8-year-old boy is brought to the clinic because of morning headaches, vomiting and clumsiness for 2 months. His handwriting has worsened, and he falls toward the right. He has papilledema, right-sided dysmetria and an unsteady gait. MRI of the brain shows a 4-cm cystic mass in the right cerebellar hemisphere with a brightly enhancing mural nodule, compressing the fourth ventricle and causing hydrocephalus. The tumor is completely removed.',
 labs:[['Histology','Bipolar cells with long hair-like processes; Rosenthal fibers; eosinophilic granular bodies'],['GFAP','Positive'],['Molecular testing','BRAF fusion (KIAA1549-BRAF)'],['Hemoglobin','13.2 g/dL']],
 ask:'Which is the most likely diagnosis and prognosis?',
 c:[
  ['Glioblastoma; median survival about 1 year', 'Glioblastoma is a high-grade adult cerebral tumor.'],
  ['Pilocytic astrocytoma; excellent prognosis after complete removal', 'Correct. Pilocytic astrocytoma is the most common childhood brain tumor, typically a cystic cerebellar mass with a mural nodule. Histology shows GFAP-positive bipolar (piloid) cells with Rosenthal fibers. It is a low-grade tumor, often cured by complete resection.'],
  ['Hemangioblastoma; associated with von Hippel-Lindau', 'Hemangioblastoma is also cystic with a nodule but occurs in adults and shows foamy stromal cells and capillaries, not Rosenthal fibers.'],
  ['Medulloblastoma; requires craniospinal radiation', 'Medulloblastoma is a solid midline tumor of small round blue cells with Homer Wright rosettes.'],
  ['Craniopharyngioma; causes vision loss and endocrine problems', 'Craniopharyngioma is suprasellar and calcified.'],
  ['Choroid plexus papilloma; causes CSF overproduction', 'This arises in the ventricles of infants.'],
  ['Ependymoma; poor prognosis', 'Ependymomas arise in the fourth ventricle with perivascular pseudorosettes.']
 ], a:1,
 k:'Pilocytic astrocytoma: most common pediatric brain tumor, posterior fossa cystic mass with mural nodule; GFAP+, Rosenthal fibers, eosinophilic granular bodies; BRAF alteration; low grade, good prognosis with resection.'
},
{
 id:'ne40', s:'Neurology', d:'Physiology',
 q:'In a neurophysiology study, the quadriceps of a volunteer is stretched rapidly by tapping the patellar tendon, and electromyography records the muscle response. In a second test, the volunteer contracts the quadriceps against an increasing load. At very high tension the contraction suddenly gives way. Recordings from two receptor types are made from the muscle.',
 ex:[{t:'table',title:'Receptor firing during the tests',head:['Event','Receptor A (in parallel with muscle fibers)','Receptor B (in series, at tendon)'],rows:[['Rapid stretch (tendon tap)','Burst of firing','Little change'],['Strong active contraction','Firing falls (unless gamma motor neurons active)','Marked increase'],['Sudden giving way','—','Peak firing just before']]}],
 ask:'Receptor B triggers the sudden giving way by which pathway?',
 c:[
  ['Ib afferents activating inhibitory interneurons that inhibit alpha motor neurons to the same muscle', 'Correct. Golgi tendon organs sit in series with muscle fibers at the tendon and sense tension. Their Ib afferents excite inhibitory interneurons that inhibit the same muscle\'s alpha motor neurons (autogenic inhibition, the inverse myotatic or clasp-knife reflex), protecting against excess force.'],
  ['Nociceptor withdrawal reflex', 'The withdrawal reflex responds to pain and flexes the limb.'],
  ['Gamma motor neurons relaxing intrafusal fibers', 'Gamma neurons adjust spindle sensitivity.'],
  ['Ia afferents directly exciting alpha motor neurons to the same muscle', 'This is the monosynaptic stretch reflex from muscle spindles (receptor A).'],
  ['Renshaw cells inhibiting antagonist muscles', 'Renshaw cells give recurrent inhibition of alpha motor neurons.'],
  ['Corticospinal fibers inhibiting the quadriceps', 'The reflex is spinal.'],
  ['Group II afferents from spindle secondary endings', 'These signal static muscle length.']
 ], a:0,
 k:'Muscle spindle (parallel, Ia/II, length/stretch) → monosynaptic stretch reflex; gamma motor neurons set sensitivity. Golgi tendon organ (series, Ib, tension) → disynaptic autogenic inhibition (clasp-knife).'
},
{
 id:'ne41', s:'Neurology', d:'Anatomy',
 q:'A 46-year-old man comes to the emergency department because of severe low back pain radiating down both legs for 2 days, after lifting a heavy box. Today he noticed he cannot feel toilet paper when wiping and has not urinated since morning. Examination shows asymmetric weakness of ankle plantar flexion and dorsiflexion, absent ankle reflexes bilaterally, and reduced sensation over the buttocks, perineum and inner thighs. Rectal tone is reduced. A bladder scan shows 900 mL of retained urine. Plantar responses are flexor.',
 labs:[['Bladder scan','900 mL post-void residual'],['MRI lumbar spine','Large central disc extrusion at L4-L5 compressing the thecal sac']],
 ask:'Which is the most likely diagnosis, and what is the next step?',
 c:[
  ['Conus medullaris syndrome; high-dose steroids only', 'Conus lesions cause early symmetric bladder dysfunction with mixed upper and lower motor neuron signs and less radicular pain.'],
  ['Guillain-Barré syndrome; IVIG', 'GBS causes ascending weakness without saddle anesthesia and early retention.'],
  ['Lumbar radiculopathy of L5; physical therapy', 'Isolated radiculopathy does not cause saddle anesthesia or retention.'],
  ['Spinal epidural abscess; observe', 'There is no fever, and observation would be wrong regardless.'],
  ['Cauda equina syndrome; emergency surgical decompression', 'Correct. Compression of lumbosacral nerve roots below the conus (usually a large central disc) causes radicular pain, asymmetric lower motor neuron weakness, absent reflexes, saddle anesthesia, urinary retention and reduced anal tone. Emergency decompression preserves function.'],
  ['Anterior spinal artery infarct; antiplatelet therapy', 'This spares posterior columns and causes upper motor neuron signs below the lesion.'],
  ['Multiple sclerosis; IV steroids', 'MRI shows a disc extrusion.']
 ], a:4,
 k:'Cauda equina syndrome (roots below L1-L2): radicular pain, asymmetric LMN weakness, saddle anesthesia, retention, ↓anal tone; emergency decompression. Conus medullaris (T12-L2): early symmetric bladder/bowel dysfunction, mixed UMN/LMN, saddle anesthesia.'
},
{
 id:'ne42', s:'Neurology', d:'Pathology',
 q:'A 63-year-old man with long-standing, poorly controlled hypertension is brought to the emergency department 90 minutes after he suddenly developed right-sided weakness and slurred speech while watching television. He then vomited and became drowsy. He does not take anticoagulants. His blood pressure is 218/122 mm Hg. He has right hemiplegia with sensory loss and left gaze preference. Noncontrast CT shows a 40-mL hyperdense lesion in the left putamen and internal capsule.',
 labs:[['Platelet count','236,000/mm³'],['INR','1.0'],['Glucose','128 mg/dL'],['Creatinine','1.4 mg/dL']],
 ask:'Which vascular change most likely led to this event?',
 c:[
  ['Rupture of a saccular aneurysm at the anterior communicating artery', 'This causes subarachnoid hemorrhage.'],
  ['Amyloid deposition in cortical vessels', 'Amyloid angiopathy causes lobar hemorrhages in elderly patients.'],
  ['Rupture of small penetrating arteries weakened by hypertensive damage (lipohyalinosis and Charcot-Bouchard microaneurysms)', 'Correct. Chronic hypertension damages lenticulostriate and other small penetrating arteries, producing lipohyalinosis and microaneurysms that rupture. Hypertensive hemorrhages occur in the putamen (most common), thalamus, pons and cerebellum.'],
  ['Arteriovenous malformation in a young patient', 'AVMs cause hemorrhage in younger patients, often lobar.'],
  ['Venous sinus thrombosis', 'This causes venous infarcts with headache and seizures.'],
  ['Embolic occlusion with hemorrhagic transformation', 'Hemorrhagic transformation occurs in cortical infarcts, not a primary putaminal bleed in a hypertensive crisis.'],
  ['Torn bridging veins', 'This causes subdural hematoma.']
 ], a:2,
 k:'Hypertensive intracerebral hemorrhage: Charcot-Bouchard microaneurysms/lipohyalinosis of lenticulostriate and penetrating arteries; putamen > thalamus > pons > cerebellum.'
},
{
 id:'ne43', s:'Neurology', d:'Microbiology',
 q:'A 68-year-old man from Arizona is brought to the emergency department in August because of fever, headache, confusion and weakness of his right arm for 3 days. He spends evenings in his garden and has many mosquito bites. Several dead crows have been found in his neighborhood. His temperature is 39.2°C (102.6°F). He is confused and has neck stiffness, tremor and flaccid weakness of the right arm with absent reflexes in that arm. MRI shows increased signal in the thalami and anterior horns of the cervical cord.',
 labs:[['CSF leukocytes','140/mm³ (60% lymphocytes)'],['CSF protein','88 mg/dL'],['CSF glucose','64 mg/dL'],['CSF IgM against the virus','Positive'],['HSV PCR (CSF)','Negative']],
 ask:'Which is the most likely causative agent?',
 c:[
  ['Listeria monocytogenes', 'Listeria causes meningitis or rhombencephalitis with low CSF glucose more often, and is bacterial.'],
  ['Rabies virus', 'Rabies follows an animal bite and causes hydrophobia.'],
  ['Poliovirus', 'Poliovirus is spread by the fecal-oral route and is eliminated in the US.'],
  ['West Nile virus, a flavivirus carried by Culex mosquitoes with birds as reservoirs', 'Correct. West Nile virus is the most common mosquito-borne encephalitis in the US. Most infections are mild, but older adults can develop encephalitis with tremor and movement disorders and acute flaccid paralysis from anterior horn cell damage. Diagnosis is by CSF IgM; treatment is supportive.'],
  ['Herpes simplex virus 1', 'HSV encephalitis involves the temporal lobes and PCR is negative.'],
  ['Naegleria fowleri', 'Naegleria follows freshwater swimming and causes rapidly fatal meningoencephalitis.'],
  ['Eastern equine encephalitis virus', 'EEE is rare, mainly in the eastern US, and is highly lethal; it is an alphavirus.']
 ], a:3,
 k:'West Nile virus: flavivirus, Culex mosquitoes, birds (dead crows) reservoir; mostly asymptomatic or febrile; elderly → encephalitis, tremor, acute flaccid paralysis (anterior horn cells); CSF IgM; supportive care.'
},
{
 id:'ne44', s:'Neurology', d:'Pathology',
 q:'A 79-year-old woman is brought to the emergency department because of sudden headache and left visual field loss. She has had memory decline for 3 years. Her blood pressure is 142/84 mm Hg. She has a left homonymous hemianopia. CT of the head shows a hemorrhage in the right occipital lobe extending to the cortical surface. MRI with susceptibility-weighted imaging shows numerous small old bleeds (microbleeds) in the cortex and superficial siderosis, with sparing of the basal ganglia and thalamus.',
 labs:[['Platelet count','212,000/mm³'],['INR','1.0'],['APOE genotype','ε4/ε4'],['Glucose','104 mg/dL']],
 ask:'Which finding would most likely be seen in the walls of cortical and leptomeningeal vessels?',
 c:[
  ['Neurofibrillary tangles in the vessel wall', 'Tangles are intraneuronal tau aggregates.'],
  ['Arteriovenous shunting without capillaries', 'This describes an AVM.'],
  ['Fibrinoid necrosis from malignant hypertension', 'Her blood pressure is not severely elevated.'],
  ['Granulomatous inflammation with giant cells', 'This suggests vasculitis.'],
  ['Atherosclerotic plaques in the vessel wall', 'Atherosclerosis causes ischemic strokes in larger arteries.'],
  ['Hyaline thickening of lenticulostriate arteries', 'Hypertensive vasculopathy affects deep penetrating vessels.'],
  ['Deposits of β-amyloid that stain with Congo red and show apple-green birefringence', 'Correct. Cerebral amyloid angiopathy deposits β-amyloid in cortical and leptomeningeal vessel walls, making them fragile and causing recurrent lobar hemorrhages and microbleeds in elderly people. It is associated with Alzheimer disease and APOE ε4.']
 ], a:6,
 k:'Cerebral amyloid angiopathy: β-amyloid in cortical/leptomeningeal vessels → recurrent lobar hemorrhages, cortical microbleeds, superficial siderosis in elderly; associated with Alzheimer disease, APOE ε4.'
},
{
 id:'ne45', s:'Neurology', d:'Physiology',
 q:'A 74-year-old man is brought to the clinic because of trouble walking, urinary urgency with incontinence, and forgetfulness over 1 year. He walks slowly with short, shuffling steps and his feet seem "stuck to the floor." There is no tremor. MRI shows enlarged lateral ventricles out of proportion to cortical atrophy, without obstruction. A large-volume lumbar puncture is performed; opening pressure is normal, and his gait improves markedly over the next day.',
 labs:[['CSF opening pressure','14 cm H2O'],['CSF protein','42 mg/dL'],['CSF cells','1/mm³'],['Timed walk before / after tap','22 s / 12 s']],
 ask:'Which best describes the normal pathway of CSF that is impaired in this condition?',
 c:[
  ['CSF production is increased by a choroid plexus tumor', 'This is a rare cause of hydrocephalus in children.'],
  ['CSF flows from the fourth ventricle to the third ventricle through the cerebral aqueduct', 'Flow is from third to fourth ventricle.'],
  ['CSF is produced by arachnoid granulations and absorbed by the choroid plexus', 'This reverses the roles.'],
  ['CSF made by ependymal cells drains directly into the jugular veins', 'CSF is made mainly by choroid plexus and absorbed via arachnoid granulations.'],
  ['CSF is absorbed mainly by lymphatics in the spinal cord', 'Arachnoid granulations are the main site.'],
  ['CSF made by choroid plexus flows through the ventricles to the subarachnoid space and is absorbed by arachnoid granulations into the dural venous sinuses', 'Correct. Normal pressure hydrocephalus is a communicating hydrocephalus from reduced CSF absorption at arachnoid granulations. The triad is gait apraxia ("magnetic gait"), urinary incontinence and dementia ("wet, wobbly, wacky"). Improvement after a tap predicts response to a ventriculoperitoneal shunt.'],
  ['CSF leaves the fourth ventricle only through the central canal of the spinal cord', 'It exits mainly via the foramina of Magendie and Luschka.']
 ], a:5,
 k:'CSF: choroid plexus → lateral ventricles → foramina of Monro → third ventricle → cerebral aqueduct → fourth ventricle → Magendie/Luschka → subarachnoid space → arachnoid granulations → dural sinuses. NPH: gait apraxia, incontinence, dementia; responds to shunt.'
},
{
 id:'ne46', s:'Neurology', d:'Anatomy',
 q:'A 35-year-old man is brought to the emergency department after a fall from a ladder. He was briefly unconscious, then talked normally for an hour before becoming drowsy. CT shows a large left temporal epidural hematoma with midline shift. As he deteriorates, his left pupil becomes dilated and unreactive, and his left eye looks down and out. He then develops weakness of the left arm and leg, with a left extensor plantar response.',
 labs:[['Glasgow Coma Scale','7'],['Blood pressure','178/92 mm Hg'],['Pulse','52/min'],['Respiratory pattern','Irregular']],
 ask:'Which best explains the weakness on the same side as the hematoma?',
 c:[
  ['Subfalcine herniation compressing the anterior cerebral artery', 'This causes contralateral leg weakness.'],
  ['Compression of the posterior cerebral artery causing occipital infarct', 'PCA compression causes a visual field defect, not hemiparesis.'],
  ['The herniating uncus pushes the midbrain against the opposite tentorial edge, compressing the contralateral cerebral peduncle (Kernohan notch)', 'Correct. In uncal (transtentorial) herniation, the medial temporal lobe compresses the ipsilateral CN III (dilated pupil, down-and-out eye) and usually the ipsilateral peduncle (contralateral weakness). If the brainstem is shifted against the opposite tentorium, the contralateral peduncle is compressed, causing weakness on the same side as the lesion, a false localizing sign.'],
  ['A second hematoma in the right hemisphere', 'No second lesion is described.'],
  ['Duret hemorrhages in the pons', 'These are brainstem hemorrhages from stretched perforators, not the explanation for ipsilateral weakness.'],
  ['Compression of the ipsilateral cerebral peduncle', 'This would cause contralateral (right-sided) weakness.'],
  ['Tonsillar herniation compressing the medulla', 'This causes respiratory arrest and death, not lateralized weakness.']
 ], a:2,
 k:'Uncal herniation: ipsilateral CN III palsy (blown pupil), contralateral hemiparesis (ipsilateral peduncle), or ipsilateral hemiparesis via Kernohan notch (contralateral peduncle); PCA compression; Duret hemorrhages; Cushing triad.'
},
{
 id:'ne47', s:'Neurology', d:'Biochemistry',
 q:'A 9-month-old boy of Ashkenazi Jewish descent is brought to the clinic because he can no longer sit or roll over, which he could do at 6 months. He startles excessively at noises and has had brief seizures. He has no hepatosplenomegaly. His head circumference is increasing. Funduscopic examination shows a cherry-red spot at the center of each macula. His parents are healthy.',
 labs:[['Hexosaminidase A activity','Absent'],['Hexosaminidase B activity','Normal'],['Liver and spleen ultrasound','Normal size'],['Peripheral smear','Normal']],
 ask:'Which substance accumulates in neuronal lysosomes, causing the "onion skin" inclusions seen on electron microscopy?',
 c:[
  ['Sulfatides', 'Sulfatides accumulate in metachromatic leukodystrophy.'],
  ['Ceramide trihexoside', 'This accumulates in Fabry disease.'],
  ['Heparan and dermatan sulfate', 'These accumulate in Hurler and Hunter syndromes.'],
  ['Sphingomyelin', 'Niemann-Pick disease also has a cherry-red spot but with hepatosplenomegaly and foam cells.'],
  ['Glucocerebroside', 'This accumulates in Gaucher disease with hepatosplenomegaly and Gaucher cells.'],
  ['GM2 ganglioside', 'Correct. Tay-Sachs disease is autosomal recessive deficiency of hexosaminidase A, causing GM2 ganglioside buildup in neurons (whorled "onion skin" lysosomes), developmental regression, exaggerated startle, seizures and a cherry-red macula, without hepatosplenomegaly. It is common in Ashkenazi Jewish populations.'],
  ['Galactocerebroside', 'This accumulates in Krabbe disease, with globoid cells.']
 ], a:5,
 k:'Tay-Sachs: hexosaminidase A deficiency → GM2 ganglioside; regression, startle, seizures, cherry-red spot, no hepatosplenomegaly (vs Niemann-Pick), onion-skin lysosomes; AR, Ashkenazi Jewish.'
},
{
 id:'ps26', s:'Psychiatry', d:'Behavioral science',
 q:'A 27-year-old woman comes to the clinic because of sudden episodes of pounding heart, chest tightness, shortness of breath, tingling hands and fear that she is dying, which peak within 10 minutes. She has had six episodes in 2 months, including two that woke her from sleep and one that led to an emergency department visit with a normal cardiac workup. She now avoids driving on highways and shopping alone because she worries about having another attack. She drinks one cup of coffee daily and uses no drugs.',
 labs:[['TSH','1.4 µU/mL'],['ECG','Normal sinus rhythm'],['Glucose','88 mg/dL'],['Urine drug screen','Negative']],
 ask:'Which is the most appropriate long-term treatment?',
 c:[
  ['Avoidance of all triggers', 'Avoidance worsens agoraphobia; exposure is therapeutic.'],
  ['Lithium', 'Lithium treats bipolar disorder.'],
  ['Haloperidol', 'Antipsychotics are not indicated.'],
  ['Propranolol before driving', 'β-blockers help performance anxiety, not panic disorder.'],
  ['Cognitive behavioral therapy and a selective serotonin reuptake inhibitor', 'Correct. Panic disorder involves recurrent unexpected panic attacks followed by at least 1 month of worry about further attacks or behavior change (here, early agoraphobia). First-line treatment is CBT and SSRIs or SNRIs; benzodiazepines may be used briefly while the SSRI takes effect.'],
  ['Long-term daily alprazolam as the only treatment', 'Benzodiazepines risk dependence and are not first-line long term.'],
  ['Cardiac catheterization', 'Her cardiac workup is normal.']
 ], a:4,
 k:'Panic disorder: recurrent unexpected panic attacks (peak in minutes) + ≥1 month of worry or avoidance; may lead to agoraphobia. Treat with CBT and SSRIs/SNRIs; short-term benzodiazepines.'
},
{
 id:'ps27', s:'Psychiatry', d:'Pathology',
 q:'A 22-year-old woman is brought to the emergency department after a generalized tonic-clonic seizure. She has no prior seizures. Three weeks ago she started a medication for depression and smoking cessation, and she recently doubled the dose on her own. She has a history of self-induced vomiting after binge eating since age 16, which she has not told her physician about. Her BMI is 20 kg/m². She has bilateral parotid swelling and calluses on the back of her right hand.',
 labs:[['Potassium','3.0 mEq/L'],['Bicarbonate','32 mEq/L'],['Sodium','136 mEq/L'],['Glucose','92 mg/dL'],['Amylase','High (salivary)'],['Head CT','Normal']],
 ask:'Which medication most likely contributed to the seizure?',
 c:[
  ['Lithium', 'Lithium is a mood stabilizer, not used for smoking cessation.'],
  ['Sertraline, an SSRI that commonly causes seizures', 'SSRIs rarely cause seizures and are first line for bulimia (fluoxetine).'],
  ['Trazodone', 'Trazodone causes sedation and priapism.'],
  ['Bupropion, a norepinephrine-dopamine reuptake inhibitor that lowers the seizure threshold, contraindicated in eating disorders', 'Correct. Bupropion causes dose-related seizures and is contraindicated in patients with bulimia or anorexia nervosa (electrolyte disturbances) and seizure disorders. It lacks sexual side effects and weight gain and helps smoking cessation.'],
  ['Mirtazapine, which causes seizures through α2 blockade', 'Mirtazapine causes weight gain and sedation, not seizures.'],
  ['Nicotine patch', 'Nicotine patches do not treat depression.'],
  ['Varenicline, which causes seizures through nicotinic agonism', 'Varenicline is for smoking cessation but is not an antidepressant.']
 ], a:3,
 k:'Bupropion (NDRI): depression, smoking cessation; no sexual dysfunction or weight gain; lowers seizure threshold — contraindicated in bulimia/anorexia and seizure disorders.'
},
{
 id:'ps28', s:'Psychiatry', d:'Behavioral science',
 q:'A 31-year-old man comes to the clinic because he has been offered a promotion that requires frequent air travel, and he has avoided flying for 10 years. Even thinking about boarding a plane causes sweating, a racing heart and a sense of dread, and he once left an airport before boarding. He knows the fear is out of proportion to the actual danger. He has no other fears, and he has no panic attacks in other settings. He is otherwise healthy.',
 labs:[['TSH','1.7 µU/mL'],['GAD-7','6']],
 ask:'Which is the most effective treatment?',
 c:[
  ['Psychodynamic therapy exploring childhood conflicts', 'This is less effective than exposure.'],
  ['Daily selective serotonin reuptake inhibitor', 'SSRIs are not first line for isolated specific phobias.'],
  ['Flooding with no preparation on a long international flight tomorrow', 'Flooding is an exposure method but requires planning and consent; graded exposure is better tolerated.'],
  ['Avoiding air travel permanently', 'Avoidance maintains the phobia and harms his career.'],
  ['Long-term daily benzodiazepine', 'This does not treat the phobia and risks dependence.'],
  ['Antipsychotic medication', 'Not indicated.'],
  ['Systematic desensitization with gradual exposure to flying-related situations', 'Correct. Specific phobia is intense fear of a particular object or situation, lasting at least 6 months and causing avoidance. Exposure-based CBT (systematic desensitization, including virtual reality exposure) is the most effective treatment; short-term benzodiazepines may be used for an occasional unavoidable flight.']
 ], a:6,
 k:'Specific phobia: marked fear of a specific object/situation ≥6 months with avoidance; treat with exposure therapy (systematic desensitization, flooding, virtual reality); benzodiazepines only for occasional exposure.'
},
{
 id:'ps29', s:'Psychiatry', d:'Behavioral science',
 q:'A 19-year-old college student comes to the clinic because he dreads speaking in class, eating in the cafeteria and going to parties. He fears that others will notice him blushing or trembling and judge him as stupid. He has skipped required presentations and eats alone in his room. These fears have been present since middle school and are getting worse. He has close relationships with two longtime friends and wants more friends. He does not have panic attacks without social triggers.',
 labs:[['TSH','2.0 µU/mL'],['PHQ-9','7']],
 ask:'Which is the most appropriate first-line treatment?',
 c:[
  ['Cognitive behavioral therapy and/or a selective serotonin reuptake inhibitor', 'Correct. Social anxiety disorder (generalized) is fear of scrutiny in many social situations, lasting at least 6 months, with avoidance. First-line treatment is CBT and/or an SSRI or SNRI. β-blockers or benzodiazepines are used only for the performance-only type.'],
  ['Lithium', 'Not indicated.'],
  ['Encouraging him to avoid social situations until he feels better', 'Avoidance reinforces anxiety.'],
  ['Antipsychotic medication', 'He has no psychosis.'],
  ['Propranolol before every social situation', 'β-blockers help performance-only social anxiety, not generalized fear across settings.'],
  ['Diagnosing avoidant personality disorder and starting long-term psychoanalysis', 'Avoidant personality is a pervasive pattern from early adulthood; he has a specific anxiety disorder, and psychoanalysis is not first line.'],
  ['Daily clonazepam as the sole treatment', 'Benzodiazepines are not first line.']
 ], a:0,
 k:'Social anxiety disorder: fear of scrutiny/embarrassment in social or performance situations ≥6 months; CBT, SSRIs/SNRIs; performance-only type → β-blockers or benzodiazepines as needed.'
},
{
 id:'ps30', s:'Psychiatry', d:'Behavioral science',
 q:'A 24-year-old woman comes to the clinic because she spends 3 to 4 hours daily washing her hands and cleaning her apartment. She has intrusive thoughts that she will contaminate others with germs and cause them to get sick, which she knows are excessive, and the cleaning relieves her anxiety briefly. Her hands are raw and cracked. She was late to work 12 times in the past month. As a child she had episodes of sudden eye blinking and throat clearing.',
 labs:[['TSH','1.9 µU/mL'],['Y-BOCS score','28 (severe)']],
 ask:'Which is the most appropriate treatment?',
 c:[
  ['Bupropion', 'Bupropion is not effective for OCD.'],
  ['Exposure and response prevention therapy plus a selective serotonin reuptake inhibitor (often at high dose)', 'Correct. Obsessive-compulsive disorder (intrusive obsessions relieved by compulsions, with insight that they are excessive) is treated with exposure and response prevention and SSRIs, often at higher doses than for depression; clomipramine is an alternative. OCD is associated with tic disorders.'],
  ['Electroconvulsive therapy', 'ECT is not first line for OCD.'],
  ['Benzodiazepine as needed', 'Benzodiazepines do not treat OCD.'],
  ['Low-dose SSRI for 2 weeks', 'OCD often needs higher doses and longer trials (8–12 weeks).'],
  ['Encourage her to clean more often to reduce anxiety', 'Compulsions maintain the disorder.'],
  ['Antipsychotic monotherapy', 'Antipsychotics may augment SSRIs but are not first line alone.']
 ], a:1,
 k:'OCD: ego-dystonic obsessions and compulsions >1 h/day; associated with tics/Tourette; treat with ERP and SSRIs (high dose), clomipramine; antipsychotic augmentation for refractory cases. OCPD is ego-syntonic perfectionism.'
},
{
 id:'rn32', s:'Renal', d:'Anatomy',
 q:'A 38-year-old man comes to the emergency department because of severe, colicky right flank pain radiating to the groin, with nausea, for 4 hours. He cannot find a comfortable position. He has had a similar episode before. His temperature is normal. There is right costovertebral angle tenderness. Urinalysis shows red cells. Noncontrast CT shows a 5-mm stone in the distal right ureter, just above the bladder, with mild hydronephrosis.',
 labs:[['Creatinine','1.0 mg/dL'],['Urinalysis','RBC 20–50/HPF, no leukocytes or nitrites'],['Calcium','9.4 mg/dL']],
 ask:'The stone is lodged at which of the narrowest points of the ureter?',
 c:[
  ['The ureteropelvic junction', 'The UPJ is a narrow point but is at the upper end of the ureter.'],
  ['The urethral meatus', 'The urethra is not part of the ureter.'],
  ['The renal papilla', 'Stones form here but this is not part of the ureter.'],
  ['The ureterovesical junction, where the ureter passes obliquely through the bladder wall', 'Correct. Stones lodge most often at the three narrowest points: the ureteropelvic junction, where the ureter crosses the iliac vessels at the pelvic brim, and the ureterovesical junction (the narrowest). Pain refers along the genitofemoral and ilioinguinal territories to the groin.'],
  ['Where the ureter passes under the gonadal vessels', 'This is not one of the classic narrow points.'],
  ['Where the ureter passes under the uterine artery', 'This relationship matters in hysterectomy, and he is male.'],
  ['The crossing of the iliac vessels at the pelvic brim', 'This is a narrow point but lies higher than a stone just above the bladder.']
 ], a:3,
 k:'Ureteral narrowing sites (stone impaction): ureteropelvic junction, pelvic brim (crossing iliac vessels), ureterovesical junction (narrowest). Ureter passes under uterine artery and vas deferens ("water under the bridge").'
},
{
 id:'rn33', s:'Renal', d:'Pathology',
 q:'A 41-year-old Black man with HIV, who stopped antiretroviral therapy 2 years ago, comes to the clinic because of leg swelling and foamy urine for 2 months. He has a history of heroin use. His blood pressure is 128/80 mm Hg. He has pitting edema to the thighs. Kidney ultrasound shows large, echogenic kidneys. A biopsy shows collapse of entire glomerular capillary tufts with hyperplasia of overlying podocytes, and dilated tubules with protein casts.',
 labs:[['Urine protein','11 g/24 h'],['Albumin','1.8 g/dL'],['Creatinine','3.2 mg/dL'],['CD4 count','88 cells/µL'],['HIV RNA','260,000 copies/mL'],['APOL1 genotype','High-risk (two risk variants)']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Amyloidosis', 'Amyloid stains with Congo red and causes large kidneys, but not collapsing tufts.'],
  ['Minimal change disease', 'Light microscopy would be normal.'],
  ['Membranoproliferative glomerulonephritis', 'MPGN shows tram-track basement membranes and low complement, often with hepatitis C.'],
  ['Membranous nephropathy', 'This shows thickened capillary walls with subepithelial deposits.'],
  ['IgA nephropathy', 'This causes hematuria with mesangial IgA deposits.'],
  ['Collapsing focal segmental glomerulosclerosis (HIV-associated nephropathy)', 'Correct. HIV-associated nephropathy is collapsing FSGS, mainly in Black patients with uncontrolled HIV and APOL1 risk variants; it causes heavy proteinuria, rapid progression and large echogenic kidneys. Antiretroviral therapy and ACE inhibitors slow progression. Heroin use also causes FSGS.'],
  ['Diabetic nephropathy', 'There is no diabetes, and nodules are absent.']
 ], a:5,
 k:'FSGS: most common nephrotic syndrome in Black and Hispanic adults; causes: primary, HIV (collapsing variant, APOL1), heroin, obesity, sickle cell, reduced nephron mass. HIVAN: large echogenic kidneys, heavy proteinuria; treat with ART and ACE inhibitors.'
},
{
 id:'rn34', s:'Renal', d:'Physiology',
 q:'In a renal physiology experiment, isolated rabbit cortical collecting ducts are perfused, and water permeability is measured. Vasopressin is added to the bath (basolateral side) in some tubules. Immunofluorescence for a water channel is performed before and after.',
 ex:[{t:'table',title:'Collecting duct responses',head:['Condition','Water permeability','cAMP in principal cells','Water channel location'],rows:[['Control','Low','Low','Cytoplasmic vesicles'],['Vasopressin','High','High','Apical membrane'],['Vasopressin + V2 receptor antagonist','Low','Low','Cytoplasmic vesicles'],['Forskolin (activates adenylyl cyclase)','High','High','Apical membrane']]}],
 ask:'Which sequence best describes how vasopressin increases water permeability?',
 c:[
  ['V2 receptor → Gi → decreased cAMP → aquaporin-2 removal', 'V2 couples to Gs and raises cAMP.'],
  ['Nuclear receptor binding → new aquaporin-2 transcription within seconds', 'ADH acts on a surface receptor; acute effects are trafficking, not transcription.'],
  ['V2 receptor → tyrosine kinase → aquaporin-2 insertion', 'V2 is a G protein-coupled receptor.'],
  ['V1 receptor → Gq → IP3 → calcium → aquaporin-1 insertion', 'V1 receptors mediate vasoconstriction; AQP1 is constitutive in the proximal tubule and descending limb.'],
  ['V2 receptor → Gs → adenylyl cyclase → cAMP → protein kinase A → phosphorylation and insertion of aquaporin-2 into the apical membrane', 'Correct. ADH binds basolateral V2 receptors on principal cells, raising cAMP and activating PKA, which moves aquaporin-2 vesicles to the apical membrane. Water then exits through basolateral aquaporin-3 and -4. Long-term ADH also increases AQP2 synthesis.'],
  ['Mineralocorticoid receptor activation → ENaC insertion', 'This is aldosterone action.'],
  ['V2 receptor → guanylyl cyclase → cGMP → aquaporin-3 insertion', 'cGMP is used by natriuretic peptides; AQP3 is basolateral and constitutive.']
 ], a:4,
 k:'ADH: V2 (Gs, cAMP, PKA) → AQP2 to apical membrane of principal cells; also ↑urea permeability (UT-A1). V1 (Gq) → vasoconstriction. Nephrogenic DI: V2 or AQP2 mutations, lithium, hypercalcemia.'
},
{
 id:'rn35', s:'Renal', d:'Biochemistry',
 q:'A 52-year-old man with gout and type 2 diabetes comes to the emergency department because of right flank pain and blood in his urine. He has had three kidney stones in the past 2 years. His BMI is 36 kg/m². Plain abdominal x-ray shows no stone, but noncontrast CT shows a 7-mm stone in the right renal pelvis. A previous stone analysis showed rhomboid-shaped yellow crystals.',
 labs:[['Serum uric acid','9.8 mg/dL'],['Urine pH','5.0'],['24-h urine uric acid','920 mg (high)'],['Urine calcium','Normal'],['Urine citrate','Normal'],['Bicarbonate','24 mEq/L']],
 ask:'Which is the most effective first step to dissolve and prevent this type of stone?',
 c:[
  ['Increase animal protein intake', 'Animal protein raises uric acid and acid load.'],
  ['Alkalinize the urine with potassium citrate', 'Correct. Uric acid stones form in persistently acidic urine (pH <5.5), common in insulin resistance, gout, high-purine diets and chronic diarrhea. They are radiolucent on plain x-ray but visible on CT. Raising urine pH to 6.5 with potassium citrate dissolves and prevents them; allopurinol is added if uric acid excretion stays high.'],
  ['Restrict dietary calcium', 'Calcium restriction can increase oxalate stones and does not affect uric acid stones.'],
  ['Start a thiazide diuretic', 'Thiazides reduce urinary calcium and raise serum uric acid.'],
  ['Give antibiotics to treat urease-producing bacteria', 'These treat struvite stones.'],
  ['Give cystine-binding drugs such as tiopronin', 'These treat cystinuria.'],
  ['Acidify the urine with ammonium chloride', 'Acidifying urine promotes uric acid stones.']
 ], a:1,
 k:'Uric acid stones: acidic urine (pH <5.5), radiolucent on x-ray (visible on CT), rhomboid crystals; gout, insulin resistance, tumor lysis, diarrhea; treat with urine alkalinization (potassium citrate) ± allopurinol.'
},
{
 id:'rn36', s:'Renal', d:'Microbiology',
 q:'A 19-year-old woman comes to the clinic because of burning with urination and urinary frequency for 2 days, starting a day after she became sexually active with a new partner. She has no fever or flank pain. She has mild suprapubic tenderness. Urinalysis shows leukocyte esterase positive and nitrite negative. Urine culture grows more than 100,000 CFU/mL of a gram-positive coccus in clusters that is catalase positive and coagulase negative.',
 labs:[['Novobiocin disk','Resistant'],['Urease','Positive'],['Urine pH','6.5'],['Pregnancy test','Negative']],
 ask:'Which is the most likely organism?',
 c:[
  ['Escherichia coli', 'E coli is a gram-negative rod and usually nitrite positive.'],
  ['Proteus mirabilis', 'Proteus is a gram-negative rod.'],
  ['Staphylococcus saprophyticus', 'Correct. S saprophyticus is a coagulase-negative, novobiocin-resistant staphylococcus and the second most common cause of uncomplicated UTI in sexually active young women. It does not reduce nitrate, so nitrite tests are negative.'],
  ['Streptococcus agalactiae', 'Group B strep is catalase negative.'],
  ['Staphylococcus epidermidis', 'S epidermidis is novobiocin sensitive and causes infections of catheters and prosthetic devices.'],
  ['Staphylococcus aureus', 'S aureus is coagulase positive.'],
  ['Enterococcus faecalis', 'Enterococci are catalase negative and form chains.']
 ], a:2,
 k:'S saprophyticus: coagulase-negative, novobiocin-resistant, urease positive, nitrite negative; UTIs in sexually active young women ("honeymoon cystitis"). S epidermidis: novobiocin sensitive, biofilms on devices.'
},
{
 id:'rn37', s:'Renal', d:'Physiology',
 q:'A 46-year-old woman is referred to a hypertension clinic for blood pressure that has remained elevated for 3 years despite escalating therapy. She currently takes lisinopril 40 mg, amlodipine 10 mg and hydrochlorothiazide 25 mg daily, and a pharmacy refill history and witnessed dosing confirm adherence; home readings average 164/100 mm Hg. She has intermittent muscle weakness, nocturnal leg cramps, polyuria and nocturia twice a night, and she has twice been found to have low potassium requiring oral supplementation, including once before any diuretic was started. She does not smoke, drinks no licorice tea, uses no decongestants, NSAIDs or oral contraceptives, and has never vomited or abused laxatives. Family history is negative for early-onset hypertension. On examination her blood pressure is 168/102 mm Hg with equal pressures in both arms, body mass index 26 kg/m², and there is notably no peripheral edema, no abdominal bruit, no striae, no moon facies, no buffalo hump and no proximal myopathy. Fundoscopy shows arteriolar narrowing and arteriovenous nicking. Screening studies show a suppressed plasma renin activity with an elevated plasma aldosterone concentration and an aldosterone-to-renin ratio above 40, and aldosterone fails to suppress after a saline infusion confirmatory test. Contrast CT of the adrenals shows a 1.5 cm low-attenuation nodule in the left adrenal gland with a normal right adrenal. Adrenal vein sampling performed with cosyntropin stimulation shows clear lateralization, with a left-to-right aldosterone-to-cortisol ratio of 9:1 and suppression of aldosterone secretion on the right relative to the inferior vena cava.',
 labs:[['Potassium','2.9 mEq/L'],['Bicarbonate','33 mEq/L'],['Sodium','144 mEq/L'],['Chloride','98 mEq/L'],['Plasma renin activity','<0.2 ng/mL/h'],['Plasma aldosterone','28 ng/dL'],['Aldosterone/renin ratio','>40'],['Saline suppression','aldosterone not suppressed'],['Urine potassium','48 mEq/day on hypokalemia'],['Adrenal vein sampling','lateralizes left, 9:1']],
 ask:'Which action of the excess hormone best explains her metabolic alkalosis?',
 c:[
  ['Increasing chloride reabsorption in the thick ascending limb', 'This is not aldosterone\'s main action.'],
  ['Increasing bicarbonate secretion by β-intercalated cells', 'This would lower serum bicarbonate.'],
  ['Inhibiting carbonic anhydrase in the proximal tubule', 'This would cause metabolic acidosis.'],
  ['Increasing ADH release causing water retention', 'This would cause hyponatremia, not alkalosis.'],
  ['Blocking ENaC in principal cells', 'Aldosterone activates ENaC.'],
  ['Stimulating renin release', 'Renin is suppressed.'],
  ['Stimulating H⁺-ATPase in α-intercalated cells, increasing acid secretion and bicarbonate generation', 'Correct. Aldosterone acts on principal cells (ENaC and Na⁺/K⁺-ATPase → sodium retention and potassium secretion, causing hypokalemia) and on α-intercalated cells (H⁺-ATPase → acid secretion). Hypokalemia also shifts H⁺ into cells and stimulates ammoniagenesis, worsening alkalosis. Primary aldosteronism causes hypertension without edema (aldosterone escape).']
 ], a:6,
 k:'Aldosterone: principal cells (↑ENaC, ↑Na⁺/K⁺-ATPase, ↑K⁺ secretion) and α-intercalated cells (↑H⁺-ATPase). Primary hyperaldosteronism: hypertension, hypokalemia, metabolic alkalosis, low renin, no edema (escape).'
},
{
 id:'rn38', s:'Renal', d:'Pathology',
 q:'A 61-year-old woman with type 2 diabetes for 18 years comes to the clinic because of leg swelling. Her diabetes has been poorly controlled, and she has diabetic retinopathy with laser scars on funduscopy and a stocking-glove neuropathy. Her blood pressure is 152/90 mm Hg. She has pitting edema to the knees. Kidney ultrasound shows normal-sized kidneys. A kidney biopsy is done because of rapidly rising proteinuria.',
 labs:[['Hemoglobin A1c','9.4%'],['Urine albumin/creatinine ratio','3,400 mg/g'],['Creatinine','1.8 mg/dL'],['Albumin','2.9 g/dL'],['C3 and C4','Normal'],['Serum free light chain ratio','Normal']],
 ask:'Which finding is most characteristic on light microscopy?',
 c:[
  ['Nodular, PAS-positive accumulations of mesangial matrix (Kimmelstiel-Wilson nodules)', 'Correct. Diabetic nephropathy begins with GBM thickening and diffuse mesangial expansion from nonenzymatic glycation of proteins; nodular glomerulosclerosis is the classic finding. Hyaline arteriolosclerosis affects both afferent and efferent arterioles. Hyperfiltration from efferent constriction contributes; ACE inhibitors, ARBs and SGLT2 inhibitors slow progression.'],
  ['Congo red-positive deposits', 'Amyloid can mimic diabetic nodules but stains with Congo red; light chains are normal.'],
  ['Wire-loop capillaries', 'This is lupus nephritis.'],
  ['Mesangial IgA deposits', 'This is IgA nephropathy.'],
  ['Normal glomeruli with foot process effacement on EM', 'This is minimal change disease.'],
  ['Spike-and-dome subepithelial deposits', 'This is membranous nephropathy.'],
  ['Crescents in Bowman space', 'This is rapidly progressive GN.']
 ], a:0,
 k:'Diabetic nephropathy: GBM thickening, mesangial expansion, Kimmelstiel-Wilson nodules, hyaline arteriolosclerosis (afferent and efferent); hyperfiltration → microalbuminuria → nephrotic proteinuria. Treat with ACEi/ARB, SGLT2 inhibitors.'
},
{
 id:'rn39', s:'Renal', d:'Genetics',
 q:'A 44-year-old man comes to the clinic because of flank pain and episodes of blood in his urine. His blood pressure is 156/98 mm Hg. Both kidneys are palpable and enlarged. Ultrasound shows bilaterally enlarged kidneys filled with many cysts, and several liver cysts. His father started dialysis at age 52, and his paternal uncle died of a brain hemorrhage at age 48. His 20-year-old son asks about his own risk.',
 labs:[['Creatinine','1.9 mg/dL'],['Urinalysis','Red cells, trace protein'],['Genetic testing','Truncating PKD1 variant']],
 ask:'Which statement best describes this family\'s condition?',
 c:[
  ['X-linked; his son cannot be affected', 'ADPKD is autosomal; father-to-son transmission occurs.'],
  ['Autosomal dominant; PKD2 is more severe than PKD1', 'PKD1 is more severe.'],
  ['Acquired cystic disease from dialysis', 'He is not on dialysis, and the family history indicates inheritance.'],
  ['Autosomal recessive; his son is a carrier', 'ARPKD presents in infancy with congenital hepatic fibrosis.'],
  ['Autosomal dominant; PKD1 mutations cause earlier kidney failure than PKD2, and his son has a 50% risk', 'Correct. ADPKD is autosomal dominant. PKD1 (chromosome 16, polycystin-1, ~85%) causes more severe disease and earlier ESRD than PKD2 (chromosome 4, polycystin-2). Extrarenal features: liver cysts, berry aneurysms, mitral valve prolapse, diverticulosis. Tolvaptan slows cyst growth.'],
  ['Mitochondrial; his son is unaffected because it is passed from the father', 'This is not mitochondrial.'],
  ['Autosomal dominant with complete penetrance by birth, so his son would already have cysts on ultrasound', 'Cysts develop over time; a normal ultrasound at 20 does not fully exclude it.']
 ], a:4,
 k:'ADPKD: PKD1 (chr 16, polycystin-1, more severe) or PKD2 (chr 4); bilateral enlarged cystic kidneys, hypertension, hematuria, liver cysts, berry aneurysms, MVP, diverticulosis; tolvaptan. ARPKD: infants, PKHD1 (fibrocystin), Potter sequence, hepatic fibrosis.'
},
{
 id:'rn40', s:'Renal', d:'Physiology',
 q:'A 16-year-old boy with type 1 diabetes is admitted with diabetic ketoacidosis. His initial potassium is 5.8 mEq/L despite total body potassium depletion from osmotic diuresis. He is treated with intravenous fluids and an insulin infusion. Four hours later, his glucose has fallen, his acidosis is improving, and his ECG shows flattened T waves and U waves.',
 labs:[['Initial potassium','5.8 mEq/L'],['Potassium at 4 hours','2.9 mEq/L'],['Initial arterial pH','7.08'],['Arterial pH at 4 hours','7.24'],['Initial glucose','612 mg/dL'],['Glucose at 4 hours','268 mg/dL']],
 ask:'Which mechanism most directly explains the fall in serum potassium?',
 c:[
  ['β-adrenergic blockade', 'β blockade raises potassium.'],
  ['Insulin activates the Na⁺/K⁺-ATPase, moving potassium into cells', 'Correct. Insulin drives potassium into cells by stimulating Na⁺/K⁺-ATPase, and correcting acidosis also shifts K⁺ inward. Insulin deficiency and hyperosmolality had shifted K⁺ out of cells, masking total body depletion. Potassium must be replaced when it falls below about 5.0–5.3 mEq/L, and insulin is held if K⁺ is below 3.3.'],
  ['Digoxin-like effect of glucose', 'Glucose does not inhibit Na⁺/K⁺-ATPase.'],
  ['Dilution by intravenous fluid alone', 'Dilution contributes little compared with the shift.'],
  ['Increased aldosterone from fluids', 'Fluids suppress aldosterone.'],
  ['Worsening acidosis shifting potassium into cells', 'Acidosis shifts potassium out of cells; correction moves it in.'],
  ['Increased renal potassium excretion from insulin', 'Renal losses continue, but the rapid fall is from transcellular shift.']
 ], a:1,
 k:'Shift K⁺ into cells: insulin, β2 agonists, alkalosis, hypo-osmolality. Out of cells: insulin deficiency, β blockers, acidosis, hyperosmolality, digoxin, cell lysis, succinylcholine. DKA: high serum K⁺ despite total body depletion.'
},
{
 id:'rp40', s:'Reproductive', d:'Physiology',
 q:'A 31-year-old woman at 30 weeks\' gestation with her first pregnancy comes for a routine visit. She feels well but is mildly short of breath on stairs. She has mild ankle swelling. Her pulse is 92/min (prepregnancy 72/min) and blood pressure is 104/62 mm Hg. A soft systolic ejection murmur is heard at the left sternal border. Laboratory values are shown.',
 labs:[['Hemoglobin','10.8 g/dL'],['Creatinine','0.5 mg/dL'],['BUN','7 mg/dL'],['Arterial pH','7.44'],['PaCO2','30 mm Hg'],['Bicarbonate','20 mEq/L'],['Urine glucose','Trace with normal blood glucose']],
 ask:'Which physiologic change of pregnancy best explains her low serum creatinine?',
 c:[
  ['GFR increases by about 50% because of higher renal plasma flow', 'Correct. In pregnancy, renal plasma flow and GFR rise about 50%, lowering creatinine and BUN (a creatinine of 1.0 mg/dL may be abnormal). Other normal changes: cardiac output rises 30–50%, systemic vascular resistance and blood pressure fall, plasma volume rises more than red cell mass (dilutional anemia), progesterone drives hyperventilation (compensated respiratory alkalosis), and glycosuria can occur.'],
  ['Preeclampsia', 'Preeclampsia raises creatinine and blood pressure.'],
  ['Increased tubular secretion of creatinine from progesterone', 'This is not the main mechanism.'],
  ['Decreased creatinine production by the fetus', 'The fetus does not reduce maternal creatinine.'],
  ['Reduced muscle mass during pregnancy', 'Muscle mass does not fall enough to explain this.'],
  ['Hemodilution alone', 'Dilution has a small effect; the main cause is higher GFR.'],
  ['Decreased renal blood flow', 'Renal blood flow increases.']
 ], a:0,
 k:'Pregnancy physiology: ↑CO (30–50%), ↑HR, ↓SVR/BP; ↑plasma volume > RBC mass (dilutional anemia); ↑GFR/RPF (↓creatinine, glycosuria); ↑minute ventilation (respiratory alkalosis); hypercoagulable; insulin resistance later.'
},
{
 id:'rp41', s:'Reproductive', d:'Pathology',
 q:'A 48-year-old woman comes to the clinic because of abdominal bloating, early satiety and weight loss for 3 months. She also has had epigastric pain and indigestion for 6 months. Pelvic examination shows bilateral firm adnexal masses. CT shows bilateral solid ovarian masses and a thickened gastric wall. Biopsy of an ovarian mass shows mucin-filled cells with nuclei pushed to one side, infiltrating a cellular ovarian stroma.',
 labs:[['CA-125','86 U/mL'],['CEA','38 ng/mL (high)'],['Hemoglobin','10.4 g/dL'],['Immunohistochemistry','CK20 positive, CK7 positive, PAX8 negative']],
 ask:'Which is the most likely origin of the ovarian tumors?',
 c:[
  ['Brenner tumor', 'Brenner tumors have transitional-type epithelium.'],
  ['Primary mucinous cystadenocarcinoma of the ovary', 'Primary mucinous tumors are usually unilateral and cystic and not signet ring cell.'],
  ['Mature cystic teratoma', 'Teratomas contain mature tissues like hair and teeth.'],
  ['Dysgerminoma', 'This occurs in young women with high LDH.'],
  ['Granulosa cell tumor', 'Granulosa tumors produce estrogen and have Call-Exner bodies.'],
  ['Serous carcinoma', 'Serous carcinoma has papillae and psammoma bodies and is PAX8 positive.'],
  ['Metastatic gastric adenocarcinoma (Krukenberg tumors)', 'Correct. Krukenberg tumors are bilateral ovarian metastases with mucin-filled signet ring cells, most often from diffuse gastric cancer (also colon, breast). Primary ovarian epithelial tumors are PAX8 positive.']
 ], a:6,
 k:'Krukenberg tumor: bilateral ovarian metastases with mucin-filled signet ring cells, usually from diffuse gastric adenocarcinoma; CK20+, PAX8−.'
},
{
 id:'rp42', s:'Reproductive', d:'Immunology',
 q:'A 26-year-old woman, gravida 1, para 0, comes for a prenatal visit at 28 weeks\' gestation. Her blood type is O negative, and her antibody screen at the first visit was negative. The father of the baby is A positive. She had vaginal bleeding after a minor car accident 2 weeks ago that resolved, and she was not evaluated then. She asks what can be done to protect future pregnancies.',
 labs:[['Maternal blood type','O, Rh(D) negative'],['Antibody screen today','Negative'],['Kleihauer-Betke test','Small fetal-maternal hemorrhage'],['Hemoglobin','11.4 g/dL']],
 ask:'Which is the most appropriate management?',
 c:[
  ['Give IVIG weekly', 'IVIG is used in alloimmune thrombocytopenia, not routine Rh prophylaxis.'],
  ['Perform intrauterine transfusion', 'This treats severe fetal anemia in sensitized pregnancies.'],
  ['Give anti-D immune globulin now, and again within 72 hours after delivery if the newborn is Rh positive', 'Correct. Rh(D)-negative women who are not already sensitized receive anti-D immune globulin at 28 weeks, within 72 hours after delivery of an Rh-positive infant, and after events that can cause fetal-maternal bleeding (trauma, bleeding, amniocentesis, miscarriage). Anti-D IgG clears fetal Rh-positive cells before the mother forms her own antibodies.'],
  ['Give Rh-positive blood to the mother', 'This would sensitize her.'],
  ['No treatment because the antibody screen is negative', 'A negative screen means she is not yet sensitized, which is exactly when prophylaxis helps.'],
  ['Give anti-D immune globulin only if the baby is born with jaundice', 'By then sensitization may have occurred.'],
  ['Give anti-D immune globulin only after the second pregnancy', 'Prophylaxis must be given in each pregnancy.']
 ], a:2,
 k:'Rh prophylaxis: anti-D IgG at 28 weeks, within 72 h postpartum (if infant Rh+), and after sensitizing events; prevents maternal anti-D formation and hemolytic disease of the fetus/newborn in later pregnancies. Ineffective once sensitized.'
},
{
 id:'rp43', s:'Reproductive', d:'Histology',
 q:'A 24-year-old woman comes to the emergency department because of sudden, severe, colicky left lower abdominal pain that began 3 hours earlier while she was at the gym, accompanied by nausea and two episodes of vomiting. The pain came on abruptly at maximal intensity, radiates to the left flank and groin, and has waxed and waned without a pain-free interval. She has regular menses, her last period ended 9 days ago, and she uses condoms for contraception. She has had no fever, chills, vaginal bleeding, vaginal discharge or urinary symptoms, and no prior abdominal surgery. On examination her temperature is 37.1 C, pulse 104/min and blood pressure 118/74 mm Hg. The abdomen is soft with marked tenderness in the left lower quadrant and voluntary guarding, no rebound and no mass palpable through the thin abdominal wall; bowel sounds are normal. Bimanual examination reveals a tender fullness in the left adnexa without cervical motion tenderness. A urine pregnancy test is negative and urinalysis is unremarkable. Transvaginal ultrasound shows a 7-cm left ovarian lesion containing a fat-fluid level, an echogenic mural nodule casting posterior acoustic shadowing, and multiple echogenic linear interfaces, with an enlarged edematous ovary, peripherally displaced follicles and markedly diminished venous and arterial Doppler flow. She undergoes laparoscopy, where the left adnexa is found twisted twice about its pedicle; detorsion restores perfusion and ovarian-sparing cystectomy is performed. The opened specimen contains thick greasy sebaceous material, matted hair and a single well-formed tooth.',
 labs:[['Urine beta-hCG','Negative'],['Hemoglobin','13.2 g/dL (12.0-15.5)'],['Leukocytes','12,600/mm3 (4,500-11,000)'],['C-reactive protein','1.8 mg/dL (<0.5)'],['Alpha-fetoprotein','3 ng/mL (<10)'],['Beta-hCG, serum','Less than 2 mIU/mL (<5)'],['Lactate dehydrogenase','188 U/L (120-250)'],['CA-125','26 U/mL (<35)'],['TSH','1.6 microU/mL (0.5-5.0)'],['Urinalysis','No blood, no leukocyte esterase']],
 ask:'Which is the most accurate statement about this tumor?',
 c:[
  ['It arises from surface epithelium', 'Teratomas are germ cell tumors.'],
  ['It is a sex cord-stromal tumor', 'Sex cord-stromal tumors include granulosa and Sertoli-Leydig cell tumors.'],
  ['It is malignant in most adult women', 'In females, mature teratomas are benign; in postpubertal males, testicular teratomas are malignant.'],
  ['It is malignant because it contains neural tissue', 'Immature (primitive) neural tissue indicates an immature teratoma; mature tissues are benign.'],
  ['It is a metastasis from a gastric cancer', 'Metastases are not composed of mature hair and teeth.'],
  ['It is a benign germ cell tumor containing mature tissues from all three germ layers', 'Correct. Mature cystic teratoma (dermoid cyst) is the most common ovarian germ cell tumor, benign in women and usually found in young women. Complications: torsion, rupture, and rarely malignant transformation (usually squamous cell carcinoma). Thyroid tissue may cause hyperthyroidism (struma ovarii).'],
  ['It secretes high levels of AFP', 'AFP is high in yolk sac tumors.']
 ], a:5,
 k:'Mature cystic teratoma (dermoid): most common ovarian germ cell tumor, benign in females; all three germ layers (skin, hair, teeth, thyroid); torsion risk; struma ovarii; rare SCC transformation. Immature teratoma: primitive neural tissue, malignant.'
},
{
 id:'rp44', s:'Reproductive', d:'Pharmacology',
 q:'A 29-year-old woman comes to the infertility clinic because she has not conceived after 14 months of regular unprotected intercourse. Her periods have been irregular since menarche, every 45 to 90 days. She has acne and excess hair on her upper lip and chin. Her BMI is 32 kg/m². Ultrasound shows enlarged ovaries with many small peripheral follicles. Her partner\'s semen analysis is normal, and a hysterosalpingogram shows open tubes.',
 labs:[['LH/FSH ratio','3:1'],['Total testosterone','78 ng/dL (mildly high)'],['Prolactin','12 ng/mL'],['TSH','1.8 µU/mL'],['Fasting insulin','High']],
 ask:'She is prescribed an oral drug to induce ovulation that acts on estrogen receptors in the hypothalamus. Which is its mechanism?',
 c:[
  ['Directly stimulating FSH receptors on granulosa cells', 'This describes injected gonadotropins.'],
  ['Inhibiting 5α-reductase', 'Finasteride does not induce ovulation.'],
  ['Inhibiting aromatase to lower estrogen', 'This is letrozole, not a SERM.'],
  ['Blocking estrogen negative feedback, increasing GnRH, LH and FSH release', 'Correct. Clomiphene is a selective estrogen receptor modulator that antagonizes hypothalamic estrogen receptors, so the brain senses low estrogen and increases GnRH, FSH and LH, stimulating follicle growth and ovulation. Letrozole (an aromatase inhibitor) is now often first line in PCOS. Adverse effects: hot flashes, visual disturbances, multiple gestation, ovarian hyperstimulation.'],
  ['Activating dopamine receptors to lower prolactin', 'This is cabergoline, used in hyperprolactinemia.'],
  ['Activating AMP kinase to improve insulin sensitivity', 'This is metformin, which can help in PCOS but is not a SERM.'],
  ['Continuous GnRH agonism', 'Continuous GnRH suppresses gonadotropins.']
 ], a:3,
 k:'Clomiphene: SERM, blocks hypothalamic estrogen feedback → ↑GnRH, FSH, LH → ovulation; adverse effects: hot flashes, visual changes, multiple gestation, ovarian hyperstimulation. Letrozole is preferred in PCOS.'
},
{
 id:'rp45', s:'Reproductive', d:'Pathology',
 q:'A 58-year-old woman comes to the clinic because of abdominal swelling and shortness of breath for 2 months. She has shifting dullness and decreased breath sounds at the right lung base. Chest x-ray shows a right pleural effusion. Pelvic ultrasound shows a 10-cm solid, smooth right ovarian mass. CA-125 is mildly elevated. After removal of the mass, the ascites and pleural effusion resolve completely within weeks.',
 labs:[['CA-125','98 U/mL'],['Pleural fluid cytology','No malignant cells'],['Ascitic fluid cytology','No malignant cells'],['Histology','Bundles of bland spindle-shaped fibroblasts with collagen']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Tuberculous peritonitis', 'TB causes lymphocytic exudative ascites without an ovarian fibroma.'],
  ['Cirrhosis with hepatic hydrothorax', 'This would not resolve after removing an ovarian mass.'],
  ['Ovarian fibroma with Meigs syndrome', 'Correct. Meigs syndrome is the triad of a benign ovarian fibroma (or other solid benign tumor), ascites and a pleural effusion (usually right sided), which resolve after removal. Fluid cytology is negative. CA-125 may be mildly raised.'],
  ['Krukenberg tumor', 'Krukenberg tumors are bilateral metastases with signet ring cells.'],
  ['Serous carcinoma with malignant effusions', 'Malignant cells would be found, and effusions would not resolve after removal of the mass alone.'],
  ['Pseudomyxoma peritonei', 'This involves gelatinous mucinous ascites from appendiceal or mucinous tumors.'],
  ['Granulosa cell tumor', 'Granulosa tumors produce estrogen and have Call-Exner bodies.']
 ], a:2,
 k:'Meigs syndrome: ovarian fibroma + ascites + (right) pleural effusion, resolving after resection. Fibroma: bundles of spindle fibroblasts. Pseudo-Meigs: other pelvic tumors.'
},
{
 id:'rp46', s:'Reproductive', d:'Physiology',
 q:'A 30-year-old woman comes for a routine postpartum visit 3 weeks after an uncomplicated vaginal delivery of a term infant. She is exclusively breastfeeding every 2 to 3 hours, including twice overnight, and has not given any formula or pacifier. She describes that within 30 to 60 seconds of the infant latching she feels a tingling, tightening sensation deep in both breasts followed by a free flow of milk, and simultaneously a cramping pain low in her abdomen that is strongest during the first minutes of each feeding and has been gradually lessening week by week. She also reports that milk sometimes leaks spontaneously from both breasts when she hears her baby, or any baby, begin to cry, and occasionally when she simply thinks about the feeding. She has had no vaginal bleeding beyond normal lochia, no fever, no breast erythema or focal tenderness, and no nipple fissures. She has had no menstrual period since delivery and is asking about contraception because she does not wish to conceive again soon. On examination her vital signs are normal, both breasts are full and symmetric without erythema or a discrete mass, and the uterine fundus is firm and no longer palpable abdominally. A urine pregnancy test is negative.',
 labs:[['Prolactin','148 ng/mL (nonpregnant <25)'],['LH','1.1 mIU/mL (follicular 2.4-12.6)'],['FSH','2.2 mIU/mL (follicular 3.5-12.5)'],['Estradiol','18 pg/mL (follicular 20-150)'],['Progesterone','0.3 ng/mL (luteal 5-20)'],['TSH','2.0 microU/mL (0.5-5.0)'],['Urine beta-hCG','Negative'],['Hemoglobin','11.9 g/dL (12.0-15.5)'],['Calcium','9.1 mg/dL (8.5-10.2)'],['25-hydroxyvitamin D','24 ng/mL (30-100)']],
 ask:'Which hormone is responsible for the milk let-down and uterine cramping, and why has she not had a period?',
 c:[
  ['Oxytocin from the posterior pituitary contracts myoepithelial cells and uterine muscle; prolactin suppresses GnRH, preventing ovulation', 'Correct. Suckling triggers a neuroendocrine reflex releasing oxytocin (milk ejection, uterine contraction; can be conditioned by the baby\'s cry) and prolactin (milk production). Prolactin inhibits hypothalamic GnRH, causing lactational amenorrhea.'],
  ['Vasopressin causes let-down; dopamine suppresses ovulation', 'Vasopressin regulates water; dopamine inhibits prolactin.'],
  ['Oxytocin stimulates milk synthesis in alveolar cells; low FSH is due to high estrogen', 'Oxytocin causes ejection, and estrogen is low.'],
  ['hPL causes let-down; hCG prevents ovulation', 'Placental hormones fall after delivery.'],
  ['Prolactin contracts myoepithelial cells; oxytocin suppresses GnRH', 'Prolactin drives milk synthesis; oxytocin causes ejection.'],
  ['Estrogen causes let-down; progesterone prevents ovulation', 'Both are low after delivery.'],
  ['Cortisol causes let-down; thyroid hormone prevents ovulation', 'These are not the main hormones.']
 ], a:0,
 k:'Lactation: prolactin (anterior pituitary; milk synthesis; inhibits GnRH → lactational amenorrhea; inhibited by dopamine), oxytocin (posterior pituitary; milk ejection via myoepithelial cells, uterine involution; conditioned by infant cry).'
},
{
 id:'rp47', s:'Reproductive', d:'Anatomy',
 q:'A 26-year-old woman, gravida 1, is in the second stage of labor. To provide anesthesia for a planned forceps delivery and episiotomy, the obstetrician inserts a needle through the vaginal wall toward a bony landmark that can be felt on each side, and injects local anesthetic just medial and posterior to it. After the block, she has numbness of the perineum and loss of anal sphincter tone, but she still feels uterine contractions.',
 labs:[['Fetal heart rate','140/min, reassuring'],['Cervix','Fully dilated']],
 ask:'Which landmark is used for this block, and why does she still feel contractions?',
 c:[
  ['Coccyx; uterine pain travels in the genitofemoral nerve', 'The genitofemoral nerve supplies the anterior labia and thigh.'],
  ['Sacral promontory; uterine pain travels in the femoral nerve', 'The femoral nerve does not carry uterine pain.'],
  ['Ischial tuberosity; uterine pain travels in the pudendal nerve', 'The pudendal nerve does not carry uterine visceral pain.'],
  ['Pubic symphysis; uterine pain travels in the obturator nerve', 'The obturator nerve supplies the medial thigh.'],
  ['Ischial spine; uterine pain travels in the pelvic splanchnic nerves only', 'Cervical pain travels with pelvic splanchnics (S2–S4), but contraction pain from the uterine body travels to T10–L1.'],
  ['Ischial spine; uterine pain travels with sympathetic fibers to T10–L1, not with the pudendal nerve (S2–S4)', 'Correct. The pudendal nerve (S2–S4) is blocked as it passes around the ischial spine and sacrospinous ligament, anesthetizing the perineum. Visceral pain from uterine contractions travels with sympathetic afferents to T10–L1, so an epidural is needed for labor pain.'],
  ['Anterior superior iliac spine; uterine pain travels in the ilioinguinal nerve', 'Ilioinguinal nerve supplies the inguinal and anterior labial skin.']
 ], a:5,
 k:'Pudendal nerve block: S2–S4, ischial spine landmark; anesthetizes perineum (not uterine contractions). Uterine body pain → T10–L1 sympathetic afferents; cervix/lower birth canal → S2–S4.'
},
{
 id:'rp48', s:'Reproductive', d:'Pathology',
 q:'A 27-year-old woman comes to the clinic because her periods stopped 6 months ago and she has noticed a deeper voice, acne, thinning of hair on top of her head and hair growth on her chin and chest. Her clitoris has enlarged. Pelvic examination shows a firm right adnexal mass. Ultrasound shows a 6-cm solid right ovarian mass.',
 labs:[['Total testosterone','260 ng/dL (very high)'],['DHEA-S','Normal'],['17-hydroxyprogesterone','Normal'],['β-hCG','Negative'],['Histology after removal','Tubules lined by Sertoli-like cells and clusters of Leydig cells with Reinke crystals']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Adrenal carcinoma', 'Adrenal tumors produce DHEA-S, which is normal.'],
  ['Dysgerminoma', 'Dysgerminoma produces LDH, not androgens.'],
  ['Polycystic ovary syndrome', 'PCOS causes gradual hirsutism with modest androgen elevation, not virilization with a solid mass.'],
  ['Sertoli-Leydig cell tumor', 'Correct. Sertoli-Leydig cell tumors are sex cord-stromal tumors that produce androgens, causing rapid virilization (deep voice, clitoromegaly, temporal balding) in young women. A normal DHEA-S points to an ovarian rather than adrenal source.'],
  ['Thecoma', 'Thecomas usually produce estrogen.'],
  ['Granulosa cell tumor', 'Granulosa tumors produce estrogen and inhibin.'],
  ['Nonclassic congenital adrenal hyperplasia', '17-hydroxyprogesterone would be high.']
 ], a:3,
 k:'Sertoli-Leydig cell tumor: androgen-secreting sex cord-stromal tumor; virilization in young women; Reinke crystals in Leydig cells; high testosterone with normal DHEA-S. Granulosa cell tumor: estrogen, Call-Exner bodies, inhibin.'
},
{
 id:'rs36', s:'Respiratory', d:'Microbiology',
 q:'A 6-year-old girl who recently moved from a country with high tuberculosis prevalence has a routine chest x-ray because her tuberculin skin test is positive (15 mm). She feels well and has no cough, fever or weight loss. Her grandmother, who lived with her, was treated for cavitary tuberculosis last year. The x-ray shows a small calcified nodule in the right lower lobe and a calcified right hilar lymph node.',
 labs:[['Interferon-gamma release assay','Positive'],['HIV','Negative'],['Sputum (induced) acid-fast smear and culture','Negative']],
 ask:'The x-ray findings represent which stage of infection, and how did her immune system contain it?',
 c:[
  ['Active reactivation disease controlled by antibodies', 'She has no symptoms, and antibodies are not the main defense against intracellular mycobacteria.'],
  ['Miliary tuberculosis controlled by neutrophils', 'Miliary TB causes innumerable small nodules and illness.'],
  ['Progressive primary tuberculosis controlled by NK cells', 'Progressive disease would cause symptoms and consolidation.'],
  ['Secondary tuberculosis in the apex controlled by complement', 'Secondary TB occurs in the apices with cavitation.'],
  ['Nontuberculous mycobacterial infection', 'Household TB exposure and a positive IGRA indicate M tuberculosis.'],
  ['A false-positive test from BCG vaccination', 'The IGRA is positive and not affected by BCG; the x-ray shows healed infection.'],
  ['A Ranke complex from healed primary infection, contained by Th1 cells secreting IFN-γ that activates macrophages to form granulomas', 'Correct. Primary TB usually involves the lower or middle lobe (Ghon focus) with hilar node involvement (Ghon complex); when calcified, it is a Ranke complex. IL-12 from macrophages drives Th1 cells to make IFN-γ, activating macrophages and forming granulomas that wall off bacilli. She has latent TB and should be treated to prevent reactivation.']
 ], a:6,
 k:'Primary TB: Ghon focus (lower/middle lobe subpleural) + hilar node = Ghon complex; calcified = Ranke complex. Th1/IFN-γ/IL-12 → macrophage activation → caseating granuloma. Latent TB → treat (rifampin, isoniazid regimens).'
},
{
 id:'rs37', s:'Respiratory', d:'Physiology',
 q:'A 58-year-old man with severe chronic obstructive pulmonary disease, with a forced expiratory volume in 1 second of 29% of predicted and chronic hypercapnia with a baseline PaCO2 of 52 mm Hg and bicarbonate of 30 mEq/L documented in clinic 2 months ago, is admitted with an infective exacerbation: 4 days of increased dyspnea, increased sputum volume and purulence. On arrival on room air he is alert, fully oriented and able to speak in short sentences, with a respiratory rate of 28/min, an oxygen saturation of 86% and an arterial blood gas showing a pH of 7.35, a PaCO2 of 54 mm Hg, a PaO2 of 52 mm Hg and a bicarbonate of 29 mEq/L. He is placed on 100% oxygen by non-rebreather mask rather than controlled low-flow oxygen. Over the next 2 hours his oxygen saturation rises to 100% and his PaO2 to 280 mm Hg, but he becomes progressively drowsy, then difficult to rouse, with asterixis and a bounding pulse; crucially, his measured minute ventilation on a calibrated circuit falls only slightly, from 9.4 to 8.6 L/min, a reduction of under 10%, and his respiratory rate remains 24/min. A repeat arterial blood gas shows a pH of 7.18, a PaCO2 of 88 mm Hg and a bicarbonate of 31 mEq/L. Multiple inert gas elimination technique measurements performed as part of a research protocol show a marked increase in blood flow to lung units with very low ventilation-perfusion ratios and an increase in the dispersion of the perfusion distribution, with physiologic dead space rising from 42% to 56% of tidal volume.',
 ex:[{t:'table',title:'Arterial blood gases',head:['Measure','Room air','After 2 h on high-flow oxygen'],rows:[['pH','7.36','7.24'],['PaCO2 (mm Hg)','52','74'],['PaO2 (mm Hg)','50','210'],['Minute ventilation (L/min)','9.0','8.6']]}],
 labs:[['Baseline PaCO2','52 mm Hg'],['PaCO2 on room air at admission','54 mm Hg'],['PaCO2 after 2 hours of 100% oxygen','88 mm Hg'],['PaO2 after oxygen','280 mm Hg'],['Minute ventilation before','9.4 L/min'],['Minute ventilation after','8.6 L/min'],['Respiratory rate after','24/min'],['Dead space fraction','42% to 56%'],['Blood flow to low V/Q units','Markedly increased'],['Arterial pH after oxygen','7.18']],
 ask:'Which mechanism contributes most to his rising PaCO2?',
 c:[
  ['Oxygen toxicity damaging alveoli within 2 hours', 'Oxygen toxicity takes much longer.'],
  ['Oxygen reverses hypoxic pulmonary vasoconstriction, increasing blood flow to poorly ventilated alveoli and worsening V/Q mismatch (with the Haldane effect)', 'Correct. In COPD, low-oxygen alveoli normally constrict their arterioles, diverting blood to better-ventilated areas. High oxygen releases this constriction, increasing dead-space-like mismatch, and oxygen also reduces hemoglobin\'s CO2 binding (Haldane effect). Loss of hypoxic drive plays a smaller role. Target saturation is 88–92%.'],
  ['Loss of hypoxic ventilatory drive is the only cause', 'Minute ventilation barely changed, so loss of drive is not the main mechanism.'],
  ['Absorption atelectasis increasing shunt', 'Atelectasis affects oxygenation more than CO2.'],
  ['Bronchoconstriction caused by oxygen', 'Oxygen does not cause bronchoconstriction.'],
  ['Increased CO2 production from oxygen metabolism', 'CO2 production does not rise meaningfully.'],
  ['Hypoventilation from opioid sedation', 'No opioid was given.']
 ], a:1,
 k:'Hypoxic pulmonary vasoconstriction diverts blood from poorly ventilated alveoli (unique to lungs). Excess O2 in COPD → ↑V/Q mismatch + Haldane effect (+ minor ↓drive) → hypercapnia; target SpO2 88–92%.'
},
{
 id:'rs38', s:'Respiratory', d:'Anatomy',
 q:'A 44-year-old obese woman comes to the emergency department 10 hours after the onset of severe, constant right upper quadrant abdominal pain that began 90 minutes after a fried meal and has not remitted; she has had three previous self-limited episodes of similar pain lasting 2 to 4 hours after fatty food in the past year. For the past 3 hours she has also had a persistent aching discomfort at the very tip of the right shoulder and over the right trapezius ridge, which she can localize precisely and which is not reproduced by any movement of the shoulder or cervical spine and is not accompanied by any numbness or weakness of the arm. Her temperature is 38.3°C, pulse 104/min, blood pressure 128/78 mm Hg and respirations 20/min. She has marked tenderness and guarding in the right upper quadrant with abrupt cessation of inspiration when the examiner palpates beneath the right costal margin and asks her to breathe in, and she has no rebound elsewhere, no shifting dullness and normal bowel sounds. Shoulder examination shows full passive and active range of motion in all planes without pain, no tenderness over the acromioclavicular joint, the subacromial space or the biceps groove, negative impingement tests and a normal neurologic examination of the upper limb with intact reflexes and sensation. Right upper quadrant ultrasonography shows multiple mobile echogenic gallstones with posterior acoustic shadowing, a gallbladder wall thickness of 6 mm, pericholecystic fluid and a sonographic Murphy sign, with a normal common bile duct of 4 mm. A chest radiograph shows clear lung fields with no infiltrate and no free subdiaphragmatic gas, and cervical spine radiographs are normal.',
 labs:[['Temperature','38.3°C'],['White blood cells','15,400/mm³'],['Total bilirubin','1.0 mg/dL'],['Alkaline phosphatase','Normal'],['Lipase','Normal'],['Gallbladder wall thickness','6 mm'],['Pericholecystic fluid','Present'],['Common bile duct','4 mm'],['Shoulder range of motion','Full and painless'],['Chest radiograph','Clear, no free gas']],
 ask:'Her shoulder pain is referred through which nerve and spinal segments?',
 c:[
  ['Intercostal nerves T6–T11', 'These supply the peripheral diaphragm and cause lower chest wall pain.'],
  ['Vagus nerve, which carries pain fibers to the shoulder', 'The vagus carries visceral afferents but does not cause shoulder referral.'],
  ['Greater splanchnic nerve, T5–T9', 'This carries gallbladder visceral pain to the epigastrium.'],
  ['Axillary nerve, C5–C6', 'The axillary nerve supplies the lateral shoulder skin but does not receive diaphragmatic input.'],
  ['Phrenic nerve, C3–C5, which also supplies sensation to the skin over the shoulder via supraclavicular nerves of the same segments', 'Correct. The inflamed gallbladder irritates the diaphragmatic peritoneum, which is supplied centrally by the phrenic nerve (C3–C5). Pain is referred to the shoulder, which shares these segments (supraclavicular nerves, C3–C4). "C3, 4, 5 keeps the diaphragm alive."'],
  ['Accessory nerve (CN XI)', 'This supplies trapezius and sternocleidomastoid and carries no pain referral.'],
  ['Long thoracic nerve, C5–C7', 'This is a motor nerve to serratus anterior.']
 ], a:4,
 k:'Phrenic nerve (C3–C5): motor to diaphragm, sensory to central diaphragm and pericardium/pleura; referred pain to shoulder tip (supraclavicular C3–C4). Causes: cholecystitis, splenic rupture (Kehr sign), subphrenic abscess, ectopic pregnancy rupture.'
},
{
 id:'rs39', s:'Respiratory', d:'Pathology',
 q:'A 63-year-old man who worked for 35 years as an underground coal miner comes to the clinic because of progressive shortness of breath and cough with black sputum for 3 years. He never smoked. He has hand and wrist joint swelling and morning stiffness. Chest x-ray shows many small nodules in the upper lobes, several large conglomerate masses in the upper zones, and multiple peripheral 1- to 2-cm nodules.',
 labs:[['FVC','62% of predicted'],['FEV1/FVC','0.74'],['DLCO','55% of predicted'],['Rheumatoid factor','Positive'],['Anti-CCP','Positive']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Coal workers\' pneumoconiosis with progressive massive fibrosis and Caplan syndrome', 'Correct. Inhaled coal dust is engulfed by macrophages, forming coal macules and nodules in the upper lobes; heavy exposure leads to progressive massive fibrosis. Caplan syndrome is rheumatoid arthritis with multiple peripheral rheumatoid nodules in pneumoconiosis.'],
  ['Silicosis with eggshell calcification', 'Silicosis is from silica dust; eggshell nodes are not described here, and the exposure is coal.'],
  ['Asbestosis', 'Asbestosis affects lower lobes with pleural plaques.'],
  ['Sarcoidosis', 'Sarcoidosis shows bilateral hilar adenopathy and noncaseating granulomas.'],
  ['Anthracosis alone', 'Simple anthracosis is harmless pigment in city dwellers and does not cause fibrosis.'],
  ['Idiopathic pulmonary fibrosis', 'IPF is basal and subpleural, without occupational exposure.'],
  ['Berylliosis', 'Berylliosis follows aerospace or electronics work.']
 ], a:0,
 k:'Coal workers\' pneumoconiosis: upper lobe coal macules/nodules, progressive massive fibrosis; Caplan syndrome (RA + pneumoconiosis with rheumatoid nodules). Anthracosis: asymptomatic pigment.'
},
{
 id:'rs40', s:'Respiratory', d:'Histology',
 q:'A 66-year-old man with a 50-pack-year smoking history comes to the clinic because of a cough producing sputum on most days for the past 3 winters, each lasting more than 3 months. He becomes short of breath walking up one flight of stairs. He has a plethoric face and ankle edema. Scattered rhonchi are heard. He dies 2 years later of cor pulmonale, and his bronchi are examined at autopsy.',
 labs:[['FEV1/FVC','0.58'],['FEV1','45% of predicted'],['Hematocrit','56%'],['PaCO2','54 mm Hg'],['PaO2','56 mm Hg']],
 ask:'Which microscopic finding in the bronchial wall is most characteristic of his disease?',
 c:[
  ['Permanent dilation of bronchi with necrotizing inflammation', 'This is bronchiectasis.'],
  ['Destruction of alveolar walls distal to terminal bronchioles', 'This is emphysema, which is defined by airspace enlargement, not glands.'],
  ['Hypertrophy of submucosal mucous glands, giving a Reid index greater than 0.4', 'Correct. Chronic bronchitis (productive cough for at least 3 months in 2 consecutive years) shows mucous gland hyperplasia; the Reid index (gland thickness / wall thickness between epithelium and cartilage) is normally under 0.4 and rises above 0.5. Patients often have hypoxemia, hypercapnia, polycythemia and cor pulmonale ("blue bloaters").'],
  ['Noncaseating granulomas', 'This suggests sarcoidosis.'],
  ['Ferruginous bodies', 'These indicate asbestos exposure.'],
  ['Thickened basement membrane with eosinophils and Curschmann spirals', 'These are features of asthma.'],
  ['Hyaline membranes', 'These are seen in ARDS.']
 ], a:2,
 k:'Chronic bronchitis: productive cough ≥3 months in 2 consecutive years; mucous gland hyperplasia (Reid index >0.5), goblet cell metaplasia; hypoxemia, hypercapnia, polycythemia, cor pulmonale.'
},
{
 id:'rs41', s:'Respiratory', d:'Physiology',
 q:'A physiology class measures hemoglobin-oxygen dissociation curves of blood samples under different conditions. The P50 (PO2 at which hemoglobin is 50% saturated) is recorded for each.',
 ex:[{t:'table',title:'P50 under different conditions',head:['Sample','Condition','P50 (mm Hg)'],rows:[['1','Normal (pH 7.40, 37°C, normal 2,3-BPG)','27'],['2','Fever 40°C','31'],['3','pH 7.20','31'],['4','High 2,3-BPG (after weeks at altitude)','30'],['5','Carbon monoxide 20% COHb','20'],['6','Fetal blood','19']]}],
 ask:'What is the effect of the change in sample 2 on oxygen delivery to tissues?',
 c:[
  ['It does not change hemoglobin affinity', 'P50 rose, showing lower affinity.'],
  ['It shifts the curve to the right, increasing hemoglobin affinity', 'A right shift lowers affinity.'],
  ['It shifts the curve left because of reduced 2,3-BPG', '2,3-BPG is unchanged in sample 2.'],
  ['It shifts the curve to the left, increasing oxygen unloading', 'A left shift increases affinity and reduces unloading.'],
  ['It lowers oxygen carrying capacity by converting hemoglobin to methemoglobin', 'Fever does not create methemoglobin.'],
  ['It increases oxygen dissolved in plasma enough to meet tissue needs', 'Dissolved oxygen is minor.'],
  ['It shifts the curve to the right, lowering hemoglobin affinity and increasing oxygen unloading', 'Correct. Higher temperature, acidity (Bohr effect), CO2 and 2,3-BPG shift the curve right (higher P50), so hemoglobin releases more oxygen in tissues such as exercising muscle. CO, fetal hemoglobin, alkalosis and low temperature shift it left.']
 ], a:6,
 k:'Right shift (↓affinity, ↑P50, ↑unloading): ↑CO2, ↑H⁺ (Bohr), ↑2,3-BPG, ↑temperature, exercise, altitude. Left shift: CO, HbF, alkalosis, ↓temperature, ↓2,3-BPG, methemoglobin.'
},
{
 id:'rs42', s:'Respiratory', d:'Microbiology',
 q:'A 72-year-old man comes to the clinic because of cough with blood-streaked sputum, night sweats and weight loss of 8 kg (18 lb) over 3 months. He was treated for rheumatoid arthritis with a tumor necrosis factor inhibitor started 6 months ago. As a child he lived in a country with high tuberculosis prevalence. He did not have screening before starting the drug. Chest x-ray shows a cavitary lesion in the right upper lobe apex.',
 labs:[['Sputum acid-fast smear','Positive'],['Sputum NAAT','Positive for M tuberculosis complex'],['HIV','Negative'],['Interferon-gamma release assay','Positive']],
 ask:'Why does reactivation tuberculosis characteristically involve the lung apices?',
 c:[
  ['Apical regions have the highest blood flow, delivering more bacilli', 'Blood flow is lowest at the apices.'],
  ['Lymphatic drainage carries bacilli to the apices', 'This is not the explanation.'],
  ['Apical regions lack alveolar macrophages', 'Macrophages are present throughout the lungs.'],
  ['Gravity causes aspirated bacteria to settle in the apices', 'Aspiration favors dependent segments, not the apices.'],
  ['Apical regions have the lowest oxygen tension', 'The apices have the highest oxygen tension.'],
  ['Apical regions have high oxygen tension, which favors growth of the obligate aerobic bacilli', 'Correct. M tuberculosis is an obligate aerobe; the upper lobes have the highest ventilation/perfusion ratio and PAO2, favoring bacterial growth when immune control weakens. TNF-α is essential for maintaining granulomas, so TNF inhibitors cause reactivation; patients must be screened for latent TB before therapy.'],
  ['The apices contain more surfactant', 'Surfactant distribution does not explain apical TB.']
 ], a:5,
 k:'Secondary (reactivation) TB: apical/posterior upper lobes (high PAO2, high V/Q), cavitation; triggered by immunosuppression (HIV, TNF inhibitors, steroids, diabetes, age). Screen for latent TB before TNF inhibitors.'
},
{
 id:'rs43', s:'Respiratory', d:'Pathology',
 q:'A 49-year-old man comes to the clinic because of dry cough, shortness of breath on exertion and weight loss for 1 year. He has worked for 20 years machining parts for aerospace and electronics industries. Chest x-ray shows bilateral hilar lymphadenopathy and diffuse reticulonodular opacities. Transbronchial biopsy shows noncaseating granulomas. Stains for organisms are negative. A lymphocyte proliferation test is performed.',
 labs:[['Serum ACE','Mildly high'],['Calcium','9.8 mg/dL'],['Beryllium lymphocyte proliferation test','Positive'],['DLCO','58% of predicted']],
 ask:'Which is the most likely diagnosis and immune mechanism?',
 c:[
  ['Sarcoidosis, an idiopathic granulomatous disease', 'Sarcoidosis is a diagnosis of exclusion; the occupation and positive BeLPT indicate berylliosis.'],
  ['Tuberculosis, a caseating granulomatous infection', 'Granulomas are noncaseating and stains are negative.'],
  ['Asbestosis, a fibrosing disease of the lower lobes', 'Asbestosis causes lower-lobe fibrosis with pleural plaques.'],
  ['Chronic beryllium disease, a type IV (delayed) hypersensitivity with beryllium-specific CD4 T cells', 'Correct. Berylliosis results from inhaled beryllium acting as an antigen presented on HLA-DP (often HLA-DPB1 Glu69), driving CD4 Th1 responses and noncaseating granulomas indistinguishable from sarcoidosis. A positive beryllium lymphocyte proliferation test confirms it. Treatment is avoiding exposure and glucocorticoids; lung cancer risk is increased.'],
  ['IgE-mediated occupational asthma', 'This causes reversible airflow obstruction, not granulomas.'],
  ['Silicosis, a macrophage-driven fibrosis', 'Silicosis does not form noncaseating granulomas and the BeLPT would be negative.'],
  ['Hypersensitivity pneumonitis, a type III reaction to organic antigens', 'HP is caused by organic dusts, not metals.']
 ], a:3,
 k:'Berylliosis: aerospace, electronics, nuclear industries; type IV hypersensitivity (HLA-DP), noncaseating granulomas like sarcoidosis; BeLPT positive; ↑lung cancer risk; treat with avoidance and steroids.'
},
{
 id:'rs44', s:'Respiratory', d:'Physiology',
 q:'A study compares oxygen binding of hemoglobin from maternal and umbilical cord blood at term. At the placenta, maternal arterial PO2 in the intervillous space is about 40 mm Hg and umbilical venous PO2 is about 30 mm Hg, yet fetal blood leaves the placenta about 80% saturated.',
 ex:[{t:'table',title:'Hemoglobin oxygen binding',head:['Sample','Main hemoglobin','P50 (mm Hg)','Saturation at PO2 30 mm Hg'],rows:[['Maternal','HbA (α2β2)','27','About 57%'],['Fetal','HbF (α2γ2)','19','About 80%']]}],
 ask:'Which property of fetal hemoglobin explains its higher oxygen affinity?',
 c:[
  ['HbF binds carbon dioxide more strongly', 'CO2 binding does not explain the affinity difference.'],
  ['Gamma chains contain more heme groups per chain', 'Each globin chain has one heme.'],
  ['HbF is a monomer like myoglobin', 'HbF is a tetramer with cooperative binding.'],
  ['Fetal blood is more acidic', 'Acidity would lower affinity (Bohr effect).'],
  ['Gamma chains bind 2,3-BPG poorly, so less 2,3-BPG stabilizes the low-affinity (T) state', 'Correct. 2,3-BPG binds the central cavity of deoxyhemoglobin via β-chain residues and lowers affinity. Gamma chains have a serine instead of histidine at position 143, so HbF binds 2,3-BPG weakly and keeps a higher affinity, letting the fetus extract oxygen from maternal blood. The Bohr effect also helps transfer at the placenta.'],
  ['HbF contains ferric (Fe³⁺) iron', 'Ferric iron cannot bind oxygen.'],
  ['Fetal blood has higher 2,3-BPG levels', 'Higher 2,3-BPG would lower affinity.']
 ], a:4,
 k:'HbF (α2γ2): lower affinity for 2,3-BPG → higher O2 affinity (left shift, P50 ~19) → O2 transfer from mother. Hydroxyurea raises HbF in sickle cell disease.'
},
{
 id:'sk23', s:'Skin', d:'Histology',
 q:'Two patients are seen in a dermatology clinic. Patient 1 is a 6-year-old boy with white hair, very pale skin, pink irises, nystagmus and poor vision since birth. Patient 2 is a 32-year-old woman with sharply demarcated white patches on her face, hands and around her mouth that began 2 years ago and have enlarged. She also has hypothyroidism. Skin biopsies are taken from a white area of each patient and stained for melanocytes.',
 ex:[{t:'table',title:'Biopsy findings',head:['Finding','Patient 1','Patient 2'],rows:[['Melanocyte number (Melan-A stain)','Normal','Absent'],['Melanin in keratinocytes','Absent','Absent'],['Tyrosinase activity','Absent','Not assessable'],['Lymphocytes at the dermal-epidermal junction','None','Some CD8 T cells at active edge']]}],
 ask:'Which best explains the difference between the two conditions?',
 c:[
  ['Patient 2 has a fungal infection that inhibits melanin', 'This describes tinea versicolor, which shows hyphae and spores.'],
  ['Patient 1 has normal melanocytes that cannot make melanin; patient 2 has autoimmune destruction of melanocytes', 'Correct. Oculocutaneous albinism (often tyrosinase deficiency) leaves melanocyte numbers normal but melanin absent, with eye findings and high skin cancer risk. Vitiligo is autoimmune loss of melanocytes (CD8 T cells), often with other autoimmune diseases such as thyroiditis.'],
  ['Patient 1 has autoimmune destruction; patient 2 has tyrosinase deficiency', 'This reverses the mechanisms.'],
  ['Both have absent melanocytes from failed neural crest migration', 'Failed migration causes piebaldism or Waardenburg syndrome; albinism has normal melanocyte numbers.'],
  ['Patient 1 has excess melanin degradation by lysosomes', 'The defect is in synthesis.'],
  ['Patient 2 has albinism that began in adulthood', 'Albinism is congenital.'],
  ['Both have post-inflammatory hypopigmentation', 'These are primary pigment disorders.']
 ], a:1,
 k:'Albinism: normal melanocyte number, ↓melanin (tyrosinase deficiency or defective transport), ↑skin cancer risk. Vitiligo: autoimmune loss of melanocytes, associated with thyroid disease, pernicious anemia. Melanocytes derive from neural crest.'
},
{
 id:'sk24', s:'Skin', d:'Pharmacology',
 q:'A 58-year-old man with type 2 diabetes comes to clinic because of 2 years of progressive thickening and discoloration of the toenails. He finds it hard to cut them and his shoes rub. Examination shows yellow-brown discoloration, subungual hyperkeratosis lifting the nail plate from the bed, and crumbling of the distal and lateral edges of all ten toenails, worst in both great toes, with scaling in the fourth web spaces bilaterally; the fingernails are normal. Pedal pulses are palpable and monofilament sensation is intact. A potassium hydroxide preparation of subungual debris shows branching septate hyphae, and fungal culture of nail clippings grows Trichophyton rubrum after 3 weeks; periodic acid-Schiff staining of a nail clipping confirms fungal elements within the plate. He is started on a 12-week course of an oral allylamine that concentrates in keratin and persists in the nail for months after the course ends; baseline transaminases are checked before the first dose and a repeat is planned at 6 weeks, and he is told to report dark urine, right upper quadrant pain or loss of taste. He asks how the tablet kills a fungus living inside his nail. He also asks whether a nail lacquer would work as well as the tablet, whether his diabetes makes treatment more urgent, and whether the nails will look normal when the course finishes.',
 labs:[['KOH preparation','Septate branching hyphae'],['Fungal culture','Trichophyton rubrum'],['PAS stain of clipping','Fungal elements in nail plate'],['ALT (baseline)','24 U/L'],['AST (baseline)','21 U/L'],['Hemoglobin A1c','7.4%'],['Monofilament testing','Intact'],['Pedal pulses','Palpable'],['Interdigital skin','Scaling, fourth web spaces'],['Fingernails','Normal']],
 ask:'This drug kills the fungus by inhibiting which enzyme?',
 c:[
  ['Thymidylate synthase after conversion to 5-FU', 'This is flucytosine.'],
  ['Lanosterol 14α-demethylase (a fungal CYP450)', 'Azoles act here.'],
  ['Squalene epoxidase, blocking ergosterol synthesis and causing toxic squalene buildup', 'Correct. Terbinafine inhibits squalene epoxidase, an early step in ergosterol synthesis; squalene accumulation is fungicidal. It concentrates in nails and skin, making it first-line oral therapy for dermatophyte onychomycosis. Adverse effects: hepatotoxicity (check LFTs), taste disturbance, rash.'],
  ['Chitin synthase', 'No commonly used antifungal targets chitin synthase.'],
  ['Microtubule polymerization', 'Griseofulvin disrupts microtubules.'],
  ['Binding ergosterol to form pores', 'This is amphotericin B and nystatin.'],
  ['β-1,3-glucan synthase', 'Echinocandins inhibit cell wall synthesis.']
 ], a:2,
 k:'Terbinafine: inhibits squalene epoxidase; dermatophytes (onychomycosis, tinea); hepatotoxicity, taste changes. Azoles: 14α-demethylase. Echinocandins: glucan synthase. Griseofulvin: microtubules (keratin deposition, CYP inducer).'
},
{
 id:'sk25', s:'Skin', d:'Pathology',
 q:'A 19-year-old college student comes to the clinic because of a rash on his trunk for 10 days. It began with a single 4-cm oval, pink, scaly patch on his chest. A week later, many smaller oval pink patches with a fine collarette of scale appeared on his back and chest, arranged along the skin lines in a "Christmas tree" pattern. The rash is mildly itchy. He had a mild cold 3 weeks ago. He has no oral or genital lesions, and his palms and soles are spared.',
 labs:[['RPR','Nonreactive'],['KOH preparation','No hyphae'],['HIV test','Negative']],
 ask:'Which is the most appropriate management?',
 c:[
  ['Reassurance, since the rash usually resolves on its own in 6 to 8 weeks', 'Correct. Pityriasis rosea begins with a herald patch followed by smaller oval, scaly patches along cleavage lines (Christmas-tree pattern), possibly linked to HHV-6/HHV-7 reactivation. It is self-limited; antihistamines can relieve itching. Syphilis should be excluded when palms and soles are involved.'],
  ['Intramuscular penicillin G', 'RPR is nonreactive and palms and soles are spared.'],
  ['Skin biopsy of every lesion', 'Biopsy is rarely needed for a classic presentation.'],
  ['Oral prednisone for 4 weeks', 'Systemic steroids are not needed.'],
  ['Methotrexate', 'This is used for severe psoriasis.'],
  ['Topical mupirocin', 'There is no bacterial infection.'],
  ['Oral terbinafine', 'KOH is negative, so this is not tinea.']
 ], a:0,
 k:'Pityriasis rosea: herald patch → oval scaly patches with collarette in Christmas-tree pattern; HHV-6/7 association; self-limited (6–8 weeks); exclude secondary syphilis.'
},
{
 id:'sk26', s:'Skin', d:'Microbiology',
 q:'A 24-year-old man comes to the clinic because of light patches on his chest and upper back that he noticed after a summer beach vacation. They do not itch. He lives in a hot, humid climate and sweats heavily. There are many round, slightly scaly, hypopigmented macules that merge into larger patches on the upper trunk. They become more visible after sun exposure because the surrounding skin tans. A skin scraping is examined after treatment with potassium hydroxide.',
 labs:[['KOH preparation','Short hyphae and round yeast cells ("spaghetti and meatballs")'],['Wood lamp','Yellow-green fluorescence']],
 ask:'Which is the most likely cause of the hypopigmentation?',
 c:[
  ['Corynebacterium minutissimum infection', 'Erythrasma causes red-brown patches with coral-red fluorescence.'],
  ['Autoimmune destruction of melanocytes', 'This describes vitiligo, which has no scale or organisms.'],
  ['Mycobacterium leprae infection of skin nerves', 'Leprosy causes anesthetic hypopigmented patches.'],
  ['Post-inflammatory loss of pigment after sunburn', 'This would not show yeast and hyphae.'],
  ['Candida albicans in skin folds', 'Candida causes red, moist lesions with satellite pustules in folds.'],
  ['Dermatophyte invasion of the stratum corneum', 'Dermatophytes cause annular, itchy lesions with septate hyphae.'],
  ['Azelaic acid and other dicarboxylic acids made by Malassezia that inhibit melanocyte tyrosinase', 'Correct. Tinea (pityriasis) versicolor is caused by overgrowth of the lipophilic yeast Malassezia in warm, humid conditions. It produces azelaic acid, which damages melanocytes, causing hypopigmented patches that stand out after tanning. KOH shows "spaghetti and meatballs." Treat with topical selenium sulfide or azoles.']
 ], a:6,
 k:'Tinea versicolor: Malassezia (lipophilic yeast), hot humid climates; hypo- or hyperpigmented scaly macules on trunk; azelaic acid inhibits melanocytes; KOH "spaghetti and meatballs"; topical selenium sulfide or azoles.'
},
{
 id:'sk27', s:'Skin', d:'Pathology',
 q:'A 31-year-old woman comes to the clinic because of itchy, raised welts that appear and disappear for 8 weeks. Individual welts last less than 24 hours and leave no marks. She has no fever, joint pain, lip swelling or breathing problems. She takes no new medications. She has not identified any triggers. Examination shows several pale, raised, edematous plaques with surrounding redness on the trunk that blanch with pressure. Stroking her forearm with a tongue depressor produces a raised line.',
 labs:[['Complete blood count','Normal'],['TSH','2.0 µU/mL'],['Anti-thyroid peroxidase antibodies','Negative'],['ESR','10 mm/h']],
 ask:'Which is the most appropriate first-line treatment?',
 c:[
  ['Long-term oral prednisone', 'Steroids are reserved for brief use in severe flares.'],
  ['Antibiotics for occult infection', 'There is no sign of infection.'],
  ['Skin biopsy before any treatment', 'Biopsy is used if urticarial vasculitis is suspected (lesions >24 h, bruising).'],
  ['Epinephrine autoinjector daily', 'Epinephrine is for anaphylaxis.'],
  ['C1 esterase inhibitor concentrate', 'This treats hereditary angioedema, which lacks hives.'],
  ['Daily second-generation H1 antihistamine (such as cetirizine), increased up to 4 times the standard dose if needed', 'Correct. Chronic spontaneous urticaria (wheals for more than 6 weeks) results from mast cell degranulation, often autoimmune (IgG against IgE or FcεRI). Wheals last under 24 hours, and dermatographism is common. First-line treatment is a nonsedating H1 antihistamine, up-dosed as needed; omalizumab is used for refractory cases.'],
  ['Extensive allergy testing to all foods', 'Chronic urticaria is rarely caused by food allergy.']
 ], a:5,
 k:'Urticaria: mast cell histamine release → wheals <24 h; acute (<6 weeks; infections, drugs, foods) vs chronic spontaneous (>6 weeks; often autoimmune). Treat with second-generation H1 antihistamines (up to 4×), then omalizumab. Lesions >24 h with bruising suggest urticarial vasculitis.'
}
);

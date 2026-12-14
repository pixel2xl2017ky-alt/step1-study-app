// Question bank, batch 07. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc58', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 4-month-old boy is brought in for poor feeding, vomiting, diarrhea and failure to gain weight. His urine has a smell like boiled cabbage. Exam shows an enlarged liver, jaundice and swelling of the wrists. Radiographs show rickets despite adequate vitamin D. Laboratory studies show liver dysfunction, a coagulopathy and evidence of a proximal tubule disorder.',
 labs:[['Tyrosine','Elevated'],['Methionine','Elevated'],['Urine succinylacetone','Markedly elevated'],['Alpha-fetoprotein','Very high'],['INR','2.6'],['Phosphate','2.2 mg/dL'],['Urine glucose','Positive (serum glucose normal)']],
 ask:'Deficiency of which enzyme best explains these findings?',
 c:[
  ['Galactose-1-phosphate uridyltransferase', 'Galactosemia causes liver failure and cataracts after milk feeds, with no high tyrosine or succinylacetone.'],
  ['Cystathionine β-synthase', 'Homocystinuria causes lens dislocation and thrombosis.'],
  ['Branched-chain α-ketoacid dehydrogenase', 'Maple syrup urine disease causes sweet-smelling urine and neurologic signs.'],
  ['Homogentisate oxidase', 'Alkaptonuria causes dark urine and ochronosis, not infantile liver failure.'],
  ['Phenylalanine hydroxylase', 'PKU causes musty odor, intellectual disability and fair skin, not liver failure.'],
  ['Fumarylacetoacetate hydrolase, the last step of tyrosine breakdown', 'Correct. Tyrosinemia type I: fumarylacetoacetate hydrolase deficiency builds up fumarylacetoacetate and succinylacetone, which damage liver and proximal tubule (Fanconi syndrome → hypophosphatemic rickets, glycosuria). Cabbage-like odor, liver failure and high risk of hepatocellular carcinoma. Treat with nitisinone (blocks an earlier step, 4-hydroxyphenylpyruvate dioxygenase) and a low tyrosine/phenylalanine diet.']
 ], a:5,
 k:'Tyrosinemia type I: fumarylacetoacetate hydrolase deficiency → succinylacetone; liver failure, Fanconi syndrome/rickets, cabbage odor, HCC risk; nitisinone.'
},
{
 id:'bc59', s:'Biochem & genetics', d:'Genetics',
 q:'A molecular genetics lab studies a 9-year-old boy with progressive calf enlargement and proximal weakness who uses his hands to push himself up from the floor. Creatine kinase is 18,000 U/L. Muscle biopsy shows no dystrophin. Sequencing of the dystrophin gene finds a deletion of 4 nucleotides in exon 44. A comparison patient with milder weakness that began at age 14 has an in-frame deletion of 6 nucleotides, with reduced but present dystrophin.',
 ex:[{t:'table',title:'Sequencing results',head:['Patient','Change','Dystrophin protein'],rows:[['Index boy (age 9)','4-nucleotide deletion, exon 44','Absent'],['Comparison (age 14 onset)','6-nucleotide deletion','Present, shorter, reduced']]}],
 ask:'Why does the index boy lack dystrophin?',
 c:[
  ['The deletion causes a single amino acid substitution', 'This describes a missense mutation.'],
  ['The deletion expands a trinucleotide repeat', 'Repeat expansions cause diseases such as Huntington disease.'],
  ['The deletion removes three amino acids while keeping the reading frame', 'This is the in-frame change seen in the milder patient.'],
  ['The deletion is silent because of codon degeneracy', 'Silent mutations change one base without changing the amino acid.'],
  ['The deletion shifts the reading frame, producing a premature stop codon and a truncated, unstable protein', 'Correct. Deleting a number of nucleotides that is not a multiple of 3 is a frameshift mutation: every codon after it is misread, usually giving an early stop codon and a nonfunctional or degraded protein (Duchenne muscular dystrophy). In-frame deletions (multiples of 3) remove amino acids but keep the frame, giving a partly functional protein (Becker muscular dystrophy).'],
  ['The deletion alters the promoter, preventing transcription', 'The mutation is within an exon.']
 ], a:4,
 k:'Frameshift (indel not a multiple of 3) → misread codons, early stop → absent protein (Duchenne). In-frame deletion → partly functional protein (Becker).'
},
{
 id:'bc60', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 7-year-old girl from a family of Nigerian descent is seen for sunburns that blister easily and for poor vision with rapid side-to-side eye movements. She has very pale skin, white hair and light blue-gray eyes, unlike her parents and brother. Her parents are first cousins. Her neurologic development and blood pressure are normal. A skin biopsy shows normal numbers of melanocytes.',
 ask:'Deficiency of which enzyme or process is most likely?',
 c:[
  ['Phenylalanine hydroxylase', 'PKU causes light skin plus intellectual disability and a musty odor.'],
  ['Failure of neural crest cells to migrate to the skin', 'Melanocytes are present on biopsy.'],
  ['Dopamine β-hydroxylase', 'This causes orthostatic hypotension from low norepinephrine.'],
  ['Autoimmune destruction of melanocytes', 'This is vitiligo; melanocytes would be absent.'],
  ['Tyrosine hydroxylase, which converts tyrosine to DOPA in neurons', 'This deficiency causes a movement disorder from low dopamine, not albinism.'],
  ['Tyrosinase, which converts tyrosine to DOPA and melanin in melanocytes', 'Correct. Oculocutaneous albinism (usually autosomal recessive) results from loss of tyrosinase activity (or defective tyrosine transport). Melanocytes are present but make no melanin, causing pale skin, white hair, nystagmus, poor vision and high risk of skin cancers. Catecholamine synthesis uses tyrosine hydroxylase in neurons and the adrenal medulla, so it is unaffected.']
 ], a:5,
 k:'Albinism: tyrosinase deficiency → no melanin with normal melanocyte numbers; nystagmus, skin cancer risk. Tyrosine hydroxylase (catecholamines) is a separate enzyme.'
},
{
 id:'bc61', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 7-month-old girl of Ashkenazi Jewish descent is brought in for poor feeding, loss of motor skills she had gained and a swollen abdomen. She smiled and rolled over at 3 months but no longer holds up her head. Exam shows a very large liver and spleen, low muscle tone, and a cherry-red spot on the macula. Her reflexes are reduced. Bone marrow aspirate shows lipid-laden macrophages with a foamy appearance.',
 ask:'Accumulation of which lipid best explains her disease?',
 c:[
  ['Sphingomyelin, from deficiency of sphingomyelinase', 'Correct. Niemann-Pick disease type A (autosomal recessive, Ashkenazi Jewish) is sphingomyelinase deficiency. Sphingomyelin builds up in lysosomes, causing foam cells, progressive neurodegeneration, hepatosplenomegaly and a cherry-red spot; death usually occurs in early childhood. Tay-Sachs also has a cherry-red spot but no hepatosplenomegaly and has increased startle.'],
  ['GM2 ganglioside, from hexosaminidase A deficiency', 'Tay-Sachs has no hepatosplenomegaly.'],
  ['Glucocerebroside, from glucocerebrosidase deficiency', 'Gaucher disease has "crumpled tissue paper" macrophages and usually no cherry-red spot.'],
  ['Cerebroside sulfate, from arylsulfatase A deficiency', 'Metachromatic leukodystrophy causes demyelination.'],
  ['Ceramide trihexoside, from α-galactosidase A deficiency', 'Fabry disease is X-linked with neuropathic pain and angiokeratomas.'],
  ['Galactocerebroside, from galactocerebrosidase deficiency', 'Krabbe disease has globoid cells and peripheral neuropathy.']
 ], a:0,
 k:'Niemann-Pick: sphingomyelinase deficiency → sphingomyelin, foam cells, hepatosplenomegaly, cherry-red spot, neurodegeneration; Ashkenazi Jewish; AR.'
},
{
 id:'bc62', s:'Biochem & genetics', d:'Genetics',
 q:'A 3-year-old boy has severe anemia requiring regular transfusions since age 1. His parents are from southern Italy. Exam shows frontal bossing, prominent cheekbones and splenomegaly. Hemoglobin electrophoresis shows no hemoglobin A. DNA analysis of the β-globin gene finds a single base change at the first nucleotide of intron 1, at the junction between exon 1 and intron 1. RT-PCR of red cell precursor mRNA shows abnormally long transcripts.',
 labs:[['Hemoglobin','6.1 g/dL'],['MCV','62 fL'],['HbA','0%'],['HbF','95%'],['HbA2','5%']],
 ask:'Which mechanism best explains the lack of β-globin protein?',
 c:[
  ['The mutation deletes the whole β-globin gene', 'Only one base was changed.'],
  ['The mutation creates a nonsense codon in exon 1', 'The change is in the intron, not an exon codon.'],
  ['The mutation destroys the GT splice donor site, so intron sequences are kept in the mRNA', 'Correct. Introns begin with GT (GU in RNA) and end with AG. A splice-site mutation prevents the spliceosome (snRNPs) from removing the intron. The mature mRNA keeps intron sequence, often adding a premature stop codon and giving no functional protein. Splice mutations are a common cause of β0-thalassemia major; other examples include some cases of Gaucher disease and familial dysautonomia.'],
  ['The mutation replaces glutamate with valine', 'This is the sickle cell mutation, a missense change.'],
  ['The mutation blocks the poly-A tail', 'Poly-A signal mutations are rarer and do not lengthen transcripts.'],
  ['The mutation silences the gene by promoter methylation', 'The mutation is at the exon-intron junction.']
 ], a:2,
 k:'Splice-site mutation (GT…AG intron borders) → intron retained in mRNA → abnormal or absent protein; β-thalassemia, some Gaucher cases.'
},
{
 id:'bc63', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 17-year-old boy has had episodes of burning pain in his hands and feet since childhood, often triggered by exercise, fever or heat. He sweats very little. Exam shows clusters of tiny dark red papules that do not blanch, on the lower abdomen and around the umbilicus, and whorled corneal opacities on slit-lamp exam. His maternal uncle needed dialysis at age 40 and had a stroke at 45. Urinalysis shows protein.',
 labs:[['Creatinine','1.2 mg/dL'],['Urine protein:creatinine','0.9 g/g'],['Leukocyte α-galactosidase A activity','Very low']],
 ask:'Which substance accumulates in his tissues?',
 c:[
  ['Dermatan and heparan sulfate', 'This is a mucopolysaccharidosis (Hunter or Hurler).'],
  ['GM2 ganglioside', 'Tay-Sachs causes infantile neurodegeneration.'],
  ['Glucocerebroside', 'Gaucher disease causes hepatosplenomegaly and bone crises.'],
  ['Galactocerebroside', 'Krabbe disease causes infantile neurodegeneration.'],
  ['Ceramide trihexoside (globotriaosylceramide)', 'Correct. Fabry disease is X-linked recessive α-galactosidase A deficiency. Globotriaosylceramide builds up in vascular endothelium, kidney, heart and nerves. Early: neuropathic pain in hands and feet, angiokeratomas, hypohidrosis, corneal opacities. Later: proteinuria and kidney failure, cardiomyopathy, strokes. Treat with enzyme replacement or migalastat.'],
  ['Sphingomyelin', 'Niemann-Pick causes neurodegeneration and hepatosplenomegaly in infancy.']
 ], a:4,
 k:'Fabry: X-linked α-galactosidase A deficiency → globotriaosylceramide; neuropathic pain, angiokeratomas, hypohidrosis, corneal whorls, kidney failure, cardiomyopathy, stroke.'
},
{
 id:'bc64', s:'Biochem & genetics', d:'Genetics',
 q:'A 2-year-old girl has a white pupillary reflex in the right eye noticed in a family photo. Exam shows a white retinal mass in each eye. Her father had an eye removed for a tumor at age 1, and he later developed a bone tumor in his leg as a teenager. Genetic testing of the girl\'s blood shows one inactivating mutation in a gene on chromosome 13. Tumor tissue shows that the remaining normal copy of the gene has been lost in tumor cells only.',
 ask:'Which concept best explains tumor formation in this girl?',
 c:[
  ['Loss of heterozygosity: a second hit inactivates the remaining normal allele of a tumor suppressor gene', 'Correct. Retinoblastoma follows the two-hit hypothesis. In familial cases, every cell inherits one mutant RB1 allele (germline), and a single somatic event (deletion, mutation, mitotic recombination) knocking out the normal allele causes a tumor. This is loss of heterozygosity. Hereditary cases are often bilateral, appear early and carry risk of osteosarcoma. RB protein normally holds E2F and blocks the G1→S transition.'],
  ['A dominant-negative protein blocking the normal protein', 'Loss of the remaining normal allele, not interference, is shown.'],
  ['Activation of one copy of a proto-oncogene by a point mutation', 'Oncogenes need only one activating hit; RB1 is a tumor suppressor.'],
  ['Genomic imprinting silencing the maternal copy', 'Imprinting is not the mechanism here.'],
  ['Gene amplification raising protein levels', 'This describes oncogenes such as MYCN.'],
  ['Anticipation from trinucleotide repeat expansion', 'This is seen in repeat disorders like Huntington disease.']
 ], a:0,
 k:'Loss of heterozygosity: inherited mutant tumor suppressor + somatic loss of normal allele (two-hit). Hereditary RB: bilateral, early, osteosarcoma risk.'
},
{
 id:'bs59', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A county health department reviews its programs for heart disease. Program 1 offers free community exercise classes and smoking cessation support to all adults. Program 2 offers free blood pressure and cholesterol screening at pharmacies to adults over 40 with no symptoms. Program 3 enrolls people who already had a heart attack in cardiac rehabilitation to lower the chance of disability and another event. A new proposal would add aspirin for people with a diagnosed but symptom-free carotid plaque.',
 ex:[{t:'table',title:'County programs',head:['Program','Who it targets','Main goal'],rows:[['1','All adults','Stop disease from starting'],['2','Adults >40, no symptoms','Find disease early'],['3','Adults after heart attack','Limit disability, prevent recurrence']]}],
 ask:'Which program is an example of secondary prevention?',
 c:[
  ['Program 3, because patients are screened for depression in rehab', 'The program\'s main goal is limiting disability after disease.'],
  ['Program 1, because classes are offered to people at risk', 'Programs for the general population before disease are primary.'],
  ['All three are secondary prevention because they target heart disease', 'Each program acts at a different stage.'],
  ['Program 2, because screening finds risk factors or disease before symptoms so it can be treated early', 'Correct. Primary prevention stops disease before it occurs (exercise, smoking cessation, vaccines). Secondary prevention finds and treats disease early, before symptoms (screening for hypertension, Pap smears, mammograms). Tertiary prevention limits damage and disability after disease is established (cardiac rehab, diabetic foot care). Quaternary prevention protects patients from overmedicalization.'],
  ['Program 3, because it prevents a second heart attack', 'Rehab after an event to reduce disability is tertiary prevention.'],
  ['Program 1, because exercise lowers blood pressure', 'This prevents disease from starting: primary prevention.']
 ], a:3,
 k:'Prevention levels: primary = prevent onset; secondary = screen/detect early, before symptoms; tertiary = reduce disability after disease; quaternary = avoid overmedicalization.'
},
{
 id:'bs60', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 45-year-old man visits his primary care physician with a 6-month history of mild, intermittent low back pain without red flags. He has seen several websites and asks for an MRI of his spine, a full-body CT scan "to check for cancer," and a long list of blood tests. His exam is normal. The physician explains that these tests are unlikely to help, could find harmless abnormalities that lead to more tests and procedures, and could expose him to radiation. She recommends staying active and physical therapy.',
 ask:'The physician\'s approach is best described as which type of prevention?',
 c:[
  ['Secondary prevention, detecting disease early', 'Screening tests would be secondary prevention; here she avoids them.'],
  ['Tertiary prevention, reducing disability from established disease', 'Physical therapy has a tertiary element, but avoiding unneeded tests is quaternary.'],
  ['Primary prevention, preventing back pain from starting', 'He already has back pain.'],
  ['Paternalism, overriding a competent patient\'s wishes', 'She explains her reasoning; avoiding low-value care is not paternalism.'],
  ['Defensive medicine, ordering tests to avoid lawsuits', 'She is doing the opposite.'],
  ['Quaternary prevention, protecting the patient from overmedicalization and harm from unnecessary care', 'Correct. Quaternary prevention identifies patients at risk of overdiagnosis or overtreatment and protects them from unnecessary tests and interventions, which can cause incidental findings, cascades of procedures, radiation and anxiety. Advising against imaging for uncomplicated low back pain is a classic example.']
 ], a:5,
 k:'Quaternary prevention: protect patients from overdiagnosis, overtreatment and harm of unneeded care (e.g., no imaging for uncomplicated low back pain).'
},
{
 id:'bs61', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized trial compares a new antihypertensive drug with placebo in 400 adults. The primary outcome is the change in systolic blood pressure at 12 weeks. The drug group falls by a mean of 9 mm Hg and the placebo group by 5 mm Hg. The authors report a difference of 4 mm Hg, with p = 0.03, and the trial was designed with a significance level of 0.05.',
 ex:[{t:'table',title:'Primary outcome',head:['Group','n','Mean change (mm Hg)'],rows:[['Drug','200','−9'],['Placebo','200','−5'],['Difference','','−4 (95% CI −7.6 to −0.4), p = 0.03']]}],
 ask:'Which statement correctly interprets the p-value?',
 c:[
  ['There is a 3% chance that the drug has no effect', 'The p-value is not the probability that the null hypothesis is true.'],
  ['The result should be accepted as the null hypothesis', 'A p-value under 0.05 leads to rejecting the null hypothesis.'],
  ['If the drug truly had no effect, a difference this large or larger would occur by chance about 3% of the time', 'Correct. The p-value is the probability of seeing a result at least as extreme as observed, assuming the null hypothesis (no difference) is true. Because p < α (0.05), the null hypothesis is rejected. The p-value is not the probability that the null hypothesis is true and does not measure the size or clinical importance of the effect. The 95% CI excludes 0, which agrees with p < 0.05.'],
  ['The drug lowers blood pressure by a clinically important amount', 'Statistical significance does not show clinical importance.'],
  ['There is a 3% chance of a type II error', 'Type II error (β) relates to power, not the p-value.'],
  ['There is a 97% chance that the drug works', 'This misreads the p-value as a probability of the alternative hypothesis.']
 ], a:2,
 k:'p-value = probability of a result at least this extreme if the null hypothesis is true; p < α → reject null; not the chance the null is true, not effect size.'
},
{
 id:'bs62', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators plan a trial of a new drug to prevent migraine. A pilot study suggests it cuts monthly migraine days by 1.0 day compared with placebo, with a standard deviation of 3 days. With a significance level of 0.05 and 80 patients per group, the calculated power is about 40%. The investigators want to raise power to at least 80% before starting.',
 ex:[{t:'line',title:'Power vs sample size (effect 1 day, SD 3, α = 0.05)',x:{label:'Patients per group',min:0,max:300,step:50},y:{label:'Power (%)',min:0,max:100},series:[{name:'Power',pts:[[20,13],[50,27],[80,40],[100,48],[150,65],[200,78],[250,86],[300,92]],dots:true}]}],
 ask:'Which change would most directly increase the study\'s power?',
 c:[
  ['Lower the significance level from 0.05 to 0.01', 'A stricter α makes it harder to reject the null, lowering power.'],
  ['Expect a smaller effect size', 'Smaller effects are harder to detect, lowering power.'],
  ['Reduce follow-up so fewer patients drop out', 'Drop-out matters, but sample size is the most direct lever.'],
  ['Enroll more patients per group', 'Correct. Power (1 − β) is the chance of detecting a true effect. It rises with larger sample size, larger effect size, smaller variability and a larger α. Here about 200–250 per group gives 80% power. Lowering α (e.g., to 0.01) reduces power.'],
  ['Choose a population with more variable migraine frequency', 'More variability lowers power.'],
  ['Apply a Bonferroni correction for several secondary outcomes', 'Correction lowers α and so lowers power.']
 ], a:3,
 k:'Power = 1 − β; ↑ with larger n, larger effect size, less variability, larger α. Plan sample size for ≥80% power.'
},
{
 id:'bs63', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A research group studies a new diet in 300 adults and compares it with a usual diet. They measure 20 different outcomes, including weight, blood pressure, LDL, HDL, triglycerides, glucose, liver enzymes, mood scores and sleep quality. Each outcome is tested at α = 0.05. One outcome, sleep quality, shows p = 0.04; the other 19 show no significant difference. The press release reports that "the diet improves sleep."',
 ask:'What is the most important concern with this conclusion?',
 c:[
  ['Testing many outcomes raises the chance that at least one is significant by chance alone, a type I error', 'Correct. With 20 independent tests at α = 0.05, the chance of at least one false positive is about 1 − 0.95^20 ≈ 64%. One "significant" result among many is likely a type I error (rejecting a true null). Fixes: prespecify a primary outcome, adjust α (e.g., Bonferroni, 0.05/20 = 0.0025), or treat secondary findings as hypothesis-generating.'],
  ['The sample size is too large, causing false negatives', 'Large samples raise power; they don\'t cause false negatives.'],
  ['The p-value means the effect is very large', 'p-values don\'t measure effect size.'],
  ['Confounding by age explains the sleep finding', 'Randomization addresses confounding; the main problem is multiple testing.'],
  ['Selection bias from randomization', 'Randomization reduces selection bias.'],
  ['The study likely has a type II error for sleep quality', 'Type II error is failing to detect a true effect; here a positive result is in question.']
 ], a:0,
 k:'Multiple comparisons inflate type I error (20 tests at 0.05 → ~64% chance of ≥1 false positive); prespecify outcomes, Bonferroni (α/number of tests).'
},
{
 id:'bs64', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A research team runs three analyses from one study of adults with type 2 diabetes. Analysis A compares mean HbA1c between patients on drug X and patients on drug Y. Analysis B compares mean HbA1c among patients on drug X, drug Y and drug Z. Analysis C compares the proportion of patients who reached HbA1c below 7% (yes/no) on drug X versus drug Y.',
 ex:[{t:'table',title:'Planned analyses',head:['Analysis','Outcome','Groups'],rows:[['A','HbA1c (continuous)','2'],['B','HbA1c (continuous)','3'],['C','HbA1c <7% (yes/no)','2']]}],
 ask:'Which set of tests is most appropriate for analyses A, B and C, in that order?',
 c:[
  ['ANOVA, t-test, chi-square test', 'ANOVA is for 3+ groups; A has 2.'],
  ['t-test, ANOVA, chi-square test', 'Correct. A t-test compares means of a continuous variable between 2 groups. ANOVA compares means among 3 or more groups. A chi-square test compares proportions of categorical outcomes between groups. Correlation (Pearson r) measures linear association between two continuous variables.'],
  ['Chi-square test, ANOVA, t-test', 'A and C are mismatched.'],
  ['Chi-square test, t-test, ANOVA', 'Chi-square is for categorical outcomes, not comparing means.'],
  ['t-test, chi-square test, Pearson correlation', 'B compares means among 3 groups; correlation does not compare groups.'],
  ['Pearson correlation, ANOVA, t-test', 'C has a categorical outcome.']
 ], a:1,
 k:'t-test: means, 2 groups; ANOVA: means, ≥3 groups; chi-square: proportions/categorical; correlation: two continuous variables.'
},
{
 id:'bs65', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'An epidemiology study of 500 adults measures daily sodium intake and systolic blood pressure. A second analysis looks at hours of exercise per week and resting heart rate. The scatterplots are summarized below.',
 ex:[{t:'table',title:'Correlation results',head:['Variables','Pearson r','p-value'],rows:[['Sodium intake vs systolic BP','+0.45','<0.001'],['Exercise hours vs resting heart rate','−0.62','<0.001']]}],
 ask:'Which statement is most accurate?',
 c:[
  ['Sodium explains 45% of the variation in blood pressure', 'r² = 0.20, so it explains about 20%.'],
  ['Both correlations prove the effects are causal because p < 0.001', 'Statistical significance does not establish causation.'],
  ['Exercise and heart rate have a stronger linear relationship than sodium and blood pressure, in the opposite direction', 'Correct. The correlation coefficient r runs from −1 to +1. Its sign shows direction and its absolute value shows strength; |−0.62| > |0.45|. r² gives the share of variance explained (0.38 vs 0.20). Correlation does not prove causation.'],
  ['A negative r means there is no relationship', 'A negative r means an inverse relationship.'],
  ['Sodium and blood pressure have the stronger relationship because r is positive', 'Strength depends on the absolute value, not the sign.'],
  ['Exercise causes lower heart rate in 62% of people', 'r is not a percentage of people and does not show causation.']
 ], a:2,
 k:'Correlation r: −1 to +1; sign = direction, |r| = strength; r² = variance explained; correlation ≠ causation.'
},
{
 id:'cv96', s:'Cardiovascular', d:'Physiology',
 q:'A 68-year-old man with peripheral artery disease has calf pain when walking one block, relieved by rest. Angiography shows a smooth stenosis of the right superficial femoral artery that narrows the lumen radius to half of normal over a short segment. A physiology student uses this case to calculate how flow through the segment changes, assuming the pressure gradient, blood viscosity and segment length stay the same.',
 ex:[{t:'table',title:'Poiseuille relationship',head:['Term','Meaning'],rows:[['Q = ΔP / R','Flow = pressure difference / resistance'],['R = 8ηl / πr⁴','η viscosity, l length, r radius']]}],
 ask:'By roughly how much does resistance in the narrowed segment change?',
 c:[
  ['It increases about 16-fold', 'Correct. Resistance is inversely proportional to the fourth power of radius (Poiseuille). Halving the radius raises resistance by 2⁴ = 16 and, at a constant pressure gradient, lowers flow to 1/16. This is why arterioles, which adjust their radius, control most vascular resistance and why modest narrowing can sharply reduce flow.'],
  ['It is unchanged because viscosity is the same', 'Radius change dominates resistance.'],
  ['It doubles', 'This assumes a linear relationship with radius.'],
  ['It increases about 8-fold', 'This uses the cube of the radius.'],
  ['It increases about 4-fold', 'This uses the square of the radius.'],
  ['It decreases by half', 'Narrowing raises resistance.']
 ], a:0,
 k:'Poiseuille: R = 8ηl/πr⁴; halving radius → 16× resistance; arterioles set most of total peripheral resistance.'
},
{
 id:'cv97', s:'Cardiovascular', d:'Pathology',
 q:'A 45-year-old woman has had episodes of lightheadedness and shortness of breath that come on when she stands up or leans forward, along with fevers, weight loss and joint aches for 3 months. Auscultation shows a low-pitched diastolic sound shortly after S2 that changes with position. Her fingers show clubbing. Echocardiography shows a 4-cm mobile, pedunculated mass attached to the interatrial septum near the fossa ovalis that prolapses into the mitral valve in diastole.',
 labs:[['ESR','68 mm/h'],['Hemoglobin','10.6 g/dL'],['IL-6','Elevated'],['Blood cultures','No growth × 3']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is a fibroelastoma on the aortic valve', 'Papillary fibroelastomas are small and on valves.'],
  ['It is a malignant primary tumor that spreads to lymph nodes', 'Myxomas are benign.'],
  ['It is a vegetation from infective endocarditis', 'Cultures are negative and the mass is on the septum.'],
  ['It is a benign tumor most often in the left atrium that can obstruct the mitral valve and embolize', 'Correct. Myxoma is the most common primary cardiac tumor in adults: a benign gelatinous mass, usually in the left atrium attached to the fossa ovalis. It can block mitral inflow (positional syncope, "tumor plop" in diastole), embolize, and cause constitutional symptoms from IL-6. Treat with surgical removal. Rhabdomyoma is the most common in children (tuberous sclerosis). Metastases are the most common cardiac tumors overall.'],
  ['It is the most common cardiac tumor of children and linked to tuberous sclerosis', 'This is rhabdomyoma.'],
  ['It is a thrombus from atrial fibrillation in the left atrial appendage', 'Thrombi form in the appendage and are not pedunculated on the septum.']
 ], a:3,
 k:'Atrial myxoma: benign, left atrium (fossa ovalis), tumor plop, positional syncope, emboli, IL-6 constitutional symptoms. Rhabdomyoma: children, tuberous sclerosis.'
},
{
 id:'cv98', s:'Cardiovascular', d:'Physiology',
 q:'A 19-year-old man faints while having blood drawn. He felt warm, nauseated and lightheaded, became pale and sweaty, and slumped to the floor. He woke within 30 seconds, was oriented, and had no tongue biting or incontinence. During the episode a nurse noted his pulse was 38/min and his blood pressure was 70/40 mm Hg. He has had similar episodes when seeing blood. His ECG and exam afterward are normal.',
 ask:'Which mechanism best explains this episode?',
 c:[
  ['Orthostatic hypotension from autonomic failure', 'That causes hypotension on standing without bradycardia.'],
  ['Outflow obstruction from hypertrophic cardiomyopathy', 'This causes exertional syncope with a murmur.'],
  ['A reflex that increases vagal output and withdraws sympathetic tone, causing bradycardia and vasodilation', 'Correct. Vasovagal (neurally mediated) syncope is triggered by emotion, pain, blood or prolonged standing. Vigorous contraction of an underfilled ventricle may activate ventricular mechanoreceptors (Bezold-Jarisch reflex), with a central response of increased parasympathetic activity (bradycardia) and sympathetic withdrawal (vasodilation, hypotension). Prodrome of warmth, nausea, pallor and sweating, with quick recovery, is typical.'],
  ['A generalized seizure', 'He had a prodrome and fast recovery without confusion.'],
  ['Carotid sinus hypersensitivity in an older adult', 'This occurs in older adults with neck pressure.'],
  ['A cardiac arrhythmia from an accessory pathway', 'There was no prodrome-free sudden collapse or abnormal ECG.']
 ], a:2,
 k:'Vasovagal syncope: trigger (blood, pain, standing) → ↑vagal (bradycardia) + ↓sympathetic (vasodilation); prodrome of nausea, pallor, sweating; quick recovery.'
},
{
 id:'cv99', s:'Cardiovascular', d:'Anatomy',
 q:'A 6-week-old boy is brought in for poor feeding, sweating with feeds and fast breathing. He was born at term with no problems and had no murmur at birth. Now he has a harsh holosystolic murmur at the left lower sternal border with a thrill. The liver edge is 3 cm below the costal margin. Chest x-ray shows cardiomegaly and increased pulmonary vascular markings. Echocardiography shows a defect just below the aortic valve in the thin upper part of the ventricular septum.',
 ex:[{t:'table',title:'Cardiac catheterization O2 saturation',head:['Chamber','O2 saturation'],rows:[['Right atrium','70%'],['Right ventricle','84%'],['Pulmonary artery','84%'],['Left ventricle','97%'],['Aorta','97%']]}],
 ask:'Which statement best explains the timing of his symptoms?',
 c:[
  ['Fetal hemoglobin falls, lowering oxygen delivery', 'This causes physiologic anemia but not shunt-related failure.'],
  ['The ductus arteriosus closes, removing a protective shunt', 'Ductal closure explains symptoms in duct-dependent lesions, not VSD.'],
  ['Right ventricular outflow obstruction worsens', 'This describes tetralogy of Fallot with cyanosis.'],
  ['Pulmonary vascular resistance falls in the first weeks after birth, increasing left-to-right flow across the defect', 'Correct. Membranous ventricular septal defects are the most common congenital heart defect. At birth, high pulmonary vascular resistance limits shunting; as it falls over 4–8 weeks, left-to-right flow rises, causing heart failure (poor feeding, sweating, tachypnea, hepatomegaly). The step-up in O2 saturation from right atrium to right ventricle confirms a ventricular-level shunt. Small muscular VSDs often close on their own.'],
  ['The foramen ovale reopens', 'The step-up is at the ventricle.'],
  ['Pulmonary vascular resistance rises, reversing the shunt', 'Reversal (Eisenmenger) takes years and causes cyanosis.']
 ], a:3,
 k:'VSD (membranous most common): holosystolic murmur LLSB; symptoms appear at 4–8 weeks as pulmonary resistance falls; O2 step-up at RV.'
},
{
 id:'cv100', s:'Cardiovascular', d:'Biochemistry',
 q:'A 56-year-old man with type 2 diabetes and obesity has very high triglycerides despite diet changes. He had pancreatitis last year. He takes atorvastatin for his LDL. His physician adds a drug that activates a nuclear receptor (PPAR-α), increasing lipoprotein lipase activity and fatty acid oxidation. Three weeks later he has diffuse muscle aches, weakness and dark urine.',
 labs:[['Triglycerides (before)','860 mg/dL'],['Creatine kinase','14,500 U/L'],['Creatinine','1.9 mg/dL (baseline 1.0)'],['Urine dipstick','Blood 3+, few RBCs on microscopy']],
 ask:'Which mechanism best explains his new symptoms?',
 c:[
  ['The fibrate triggers an autoimmune myositis with anti-HMGCR antibodies', 'This rare statin effect does not explain an acute drug interaction.'],
  ['The fibrate causes hypokalemia from renal potassium wasting', 'This is not a fibrate effect.'],
  ['The fibrate binds bile acids and blocks fat-soluble vitamin absorption', 'This describes bile acid resins.'],
  ['The fibrate causes flushing via prostaglandin release', 'Niacin causes flushing.'],
  ['Gemfibrozil inhibits statin metabolism and glucuronidation, raising statin levels and causing rhabdomyolysis', 'Correct. Fibrates (gemfibrozil, fenofibrate) activate PPAR-α, increasing lipoprotein lipase and lowering triglycerides; they are first-line for very high triglycerides to prevent pancreatitis. Both fibrates and statins can cause myopathy, and gemfibrozil inhibits statin glucuronidation and OATP1B1 uptake, raising statin levels; fenofibrate is safer with statins. Fibrates also raise gallstone risk (cholesterol in bile).'],
  ['The fibrate blocks HMG-CoA reductase, doubling statin effect', 'Fibrates act on PPAR-α, not HMG-CoA reductase.']
 ], a:4,
 k:'Fibrates: PPAR-α → ↑LPL, ↓TG; myopathy risk ↑ with statins (gemfibrozil inhibits statin metabolism); gallstones.'
},
{
 id:'cv101', s:'Cardiovascular', d:'Pathology',
 q:'A 52-year-old woman with a history of rheumatic fever in childhood has had low-grade fevers, fatigue, night sweats and 5 kg weight loss over 6 weeks. Three months ago she had two teeth extracted without antibiotics. Exam shows a holosystolic murmur at the apex radiating to the axilla, small painless red spots on her palms, tender nodules on the pads of two fingers, splinter hemorrhages and splenomegaly. Three blood cultures grow gram-positive cocci in chains that show partial (green) hemolysis and are optochin resistant.',
 labs:[['WBC','11,200/mm³'],['Hemoglobin','10.1 g/dL'],['ESR','82 mm/h'],['Rheumatoid factor','Positive'],['Urinalysis','Microscopic hematuria']],
 ask:'Which property of the organism helps it attach to her damaged valve?',
 c:[
  ['Production of dextrans that bind fibrin-platelet deposits on damaged valves', 'Correct. Viridans streptococci (e.g., S. sanguinis, S. mutans) from the mouth cause subacute endocarditis on previously damaged valves (rheumatic, congenital). They make dextrans from sucrose, which stick to the sterile fibrin-platelet clots that form on damaged endothelium. The course is slow, with embolic and immune signs: Janeway lesions, Osler nodes, splinter hemorrhages, glomerulonephritis, positive rheumatoid factor.'],
  ['M protein that triggers cross-reacting antibodies', 'This is how group A strep causes rheumatic fever.'],
  ['Bile resistance allowing growth in the gut', 'This describes enterococci or Strep gallolyticus.'],
  ['A polysaccharide capsule that is lysed by optochin', 'S. pneumoniae is optochin sensitive.'],
  ['Biofilm formation on prosthetic material', 'This describes S. epidermidis.'],
  ['Production of coagulase and invasion of normal valves', 'This describes S. aureus, which causes acute endocarditis on normal valves.']
 ], a:0,
 k:'Subacute endocarditis: viridans strep (dental), damaged valves; dextrans bind fibrin-platelet deposits; Osler nodes, Janeway lesions, splinters, GN.'
},
{
 id:'cv102', s:'Cardiovascular', d:'Physiology',
 q:'A cardiology teaching session compares two patients. Patient 1 is a 70-year-old man with long-standing hypertension and a thick, stiff left ventricle; a low-pitched sound is heard just before S1 at the apex with the bell. Patient 2 is a 64-year-old woman with dilated cardiomyopathy and an ejection fraction of 25%; a low-pitched sound is heard just after S2 at the apex. Both sounds are louder with the patient lying on the left side.',
 ex:[{t:'table',title:'Timing of extra sounds',head:['Patient','Timing','Ventricle'],rows:[['1','Late diastole, before S1','Stiff, hypertrophied'],['2','Early diastole, after S2','Dilated, volume overloaded']]}],
 ask:'Which statement best explains the sound in Patient 1?',
 c:[
  ['Closure of the aortic valve', 'This is part of S2.'],
  ['Opening of a stenotic mitral valve', 'An opening snap is high pitched, after S2.'],
  ['Friction between inflamed pericardial layers', 'A pericardial rub is scratchy and has several parts.'],
  ['Rapid early passive filling into a dilated ventricle', 'This is S3, heard in Patient 2.'],
  ['Atrial contraction pushes blood into a stiff ventricle', 'Correct. S4 ("a-stiff-wall") occurs in late diastole when the atrium contracts against a noncompliant ventricle (LVH from hypertension, aortic stenosis, hypertrophic cardiomyopathy, acute MI). It needs atrial contraction, so it is absent in atrial fibrillation. S3 occurs in early diastole during rapid passive filling of a dilated or volume-overloaded ventricle (heart failure, mitral regurgitation); it can be normal in children, athletes and pregnancy.'],
  ['Ejection through a bicuspid aortic valve', 'An ejection click occurs in early systole.']
 ], a:4,
 k:'S4: late diastole, atrial kick into stiff LV (LVH, HCM), absent in AF. S3: early diastole, rapid filling of dilated/volume-overloaded LV (HF, MR); normal in young/pregnancy.'
},
{
 id:'cv103', s:'Cardiovascular', d:'Microbiology',
 q:'A 67-year-old man had a mechanical aortic valve placed 6 weeks ago. He now has fevers, chills and fatigue. Exam shows a new aortic regurgitation murmur. Transesophageal echo shows a vegetation on the sewing ring with a small paravalvular leak. Two blood cultures grow gram-positive cocci in clusters that are catalase positive, coagulase negative and novobiocin sensitive.',
 labs:[['WBC','13,900/mm³'],['CRP','96 mg/L'],['Creatinine','1.1 mg/dL']],
 ask:'Which virulence factor most helps this organism cause this infection?',
 c:[
  ['M protein that resists phagocytosis', 'This is a group A strep factor.'],
  ['Toxic shock syndrome toxin', 'This is an S. aureus superantigen.'],
  ['Dextran production from sucrose', 'This is used by viridans streptococci.'],
  ['Production of a polysaccharide biofilm that adheres to prosthetic material', 'Correct. Staphylococcus epidermidis (coagulase-negative, novobiocin sensitive) is normal skin flora and the most common cause of early prosthetic valve endocarditis (within about 2 months of surgery), as well as catheter and device infections. Its biofilm protects it from antibiotics and immune cells. It is often methicillin resistant; treat with vancomycin plus rifampin and gentamicin, often with surgery.'],
  ['Urease production', 'S. saprophyticus makes urease and causes UTIs; it is novobiocin resistant.'],
  ['Protein A binding the Fc region of IgG', 'This is an S. aureus factor; S. aureus is coagulase positive.']
 ], a:3,
 k:'Early prosthetic valve endocarditis: S. epidermidis (coag-negative, novobiocin sensitive) with biofilm; often methicillin resistant; vancomycin + rifampin + gentamicin.'
},
{
 id:'cv104', s:'Cardiovascular', d:'Pathology',
 q:'A 34-year-old woman with systemic lupus erythematosus is evaluated after a transient episode of right arm weakness and slurred speech that resolved within an hour. She has had joint pains, a malar rash and two miscarriages. Exam shows a soft mitral regurgitation murmur. Echocardiography shows small, flat, wart-like vegetations on both the atrial and ventricular surfaces of the mitral valve leaflets. Blood cultures are negative.',
 labs:[['ANA','Positive 1:640'],['Anti-dsDNA','Positive'],['Anticardiolipin IgG','High titer'],['Lupus anticoagulant','Positive'],['C3','Low'],['Platelets','118,000/mm³']],
 ask:'Which statement best describes these valve lesions?',
 c:[
  ['They are myxomatous changes causing leaflet prolapse', 'This describes mitral valve prolapse.'],
  ['They are bulky, friable bacterial vegetations that destroy the valve', 'This describes acute infective endocarditis.'],
  ['They are sterile vegetations of fibrin and immune complexes on both sides of the valve, linked to antiphospholipid antibodies', 'Correct. Libman-Sacks endocarditis is a nonbacterial endocarditis in SLE, especially with antiphospholipid syndrome. Small, sterile vegetations form on both surfaces of the mitral (and aortic) valve. They can cause regurgitation and embolize, causing strokes. Treat the underlying disease and anticoagulate when antiphospholipid syndrome is present.'],
  ['They are calcified nodules from age-related wear', 'This is degenerative calcific disease.'],
  ['They are fungal vegetations in an immunosuppressed host', 'Blood cultures are negative and vegetations are small and flat.'],
  ['They are vegetations along the lines of closure from rheumatic fever', 'Rheumatic vegetations are small and along closure lines, after strep infection.']
 ], a:2,
 k:'Libman-Sacks endocarditis: SLE (esp. antiphospholipid syndrome); sterile vegetations on both sides of mitral valve; MR, emboli.'
},
{
 id:'cv105', s:'Cardiovascular', d:'Pharmacology',
 q:'A 78-year-old man with atrial fibrillation who takes an oral anticoagulant for stroke prevention is brought in after a fall with a headache and vomiting. CT shows an acute subdural hematoma. His last dose was 4 hours ago. The drug directly binds and blocks the active site of thrombin, and his thrombin time is markedly prolonged. Neurosurgery needs to operate urgently.',
 labs:[['Hemoglobin','12.9 g/dL'],['Platelets','204,000/mm³'],['PT/INR','1.3'],['aPTT','48 s (prolonged)'],['Thrombin time','>120 s'],['Creatinine','1.6 mg/dL']],
 ask:'Which agent is most appropriate to reverse this drug?',
 c:[
  ['Fresh frozen plasma alone', 'FFP does not reliably reverse direct thrombin inhibitors.'],
  ['Andexanet alfa, a decoy factor Xa', 'This reverses factor Xa inhibitors.'],
  ['Protamine sulfate', 'This reverses heparin.'],
  ['Vitamin K', 'This reverses warfarin over hours to days.'],
  ['Platelet transfusion', 'Platelet count is normal and the drug is not antiplatelet.'],
  ['Idarucizumab, a monoclonal antibody fragment that binds the drug', 'Correct. Dabigatran is an oral direct thrombin inhibitor, cleared mostly by the kidney. It prolongs thrombin time and aPTT. Idarucizumab is a humanized antibody fragment that binds dabigatran with high affinity and reverses it within minutes. Hemodialysis can also remove it. Andexanet alfa reverses factor Xa inhibitors (apixaban, rivaroxaban).'],
  ['Aminocaproic acid', 'This inhibits fibrinolysis and does not reverse thrombin inhibition.']
 ], a:5,
 k:'Dabigatran (direct thrombin inhibitor) → reverse with idarucizumab (or dialysis). Xa inhibitors → andexanet alfa. Warfarin → vitamin K + PCC. Heparin → protamine.'
},
{
 id:'cv106', s:'Cardiovascular', d:'Physiology',
 q:'In a cardiology research study, two patients have echocardiograms after years of chronic valve disease. Patient A has severe aortic stenosis. Patient B has severe chronic aortic regurgitation. Researchers compare the shape of their left ventricles and the arrangement of new sarcomeres in biopsy specimens taken during valve surgery.',
 ex:[{t:'table',title:'Echocardiographic findings',head:['Measure','Patient A','Patient B'],rows:[['LV wall thickness','16 mm (thick)','10 mm (normal)'],['LV end-diastolic diameter','46 mm (normal)','72 mm (dilated)'],['LV mass','Increased','Increased'],['Wall thickness:cavity ratio','High','Normal or low']]}],
 ask:'Which statement best explains the pattern in Patient A?',
 c:[
  ['Myocyte hyperplasia increases the number of muscle cells', 'Adult cardiomyocytes grow by hypertrophy, not hyperplasia.'],
  ['Volume overload adds sarcomeres in series, enlarging the chamber', 'This describes eccentric hypertrophy, as in Patient B.'],
  ['Myocyte atrophy with fibrosis', 'Chronic pressure overload causes hypertrophy.'],
  ['Pressure overload adds sarcomeres in parallel, thickening the wall without enlarging the chamber', 'Correct. In concentric hypertrophy (pressure overload: aortic stenosis, hypertension), sarcomeres are added in parallel, thickening the wall and lowering wall stress (Laplace). In eccentric hypertrophy (volume overload: aortic or mitral regurgitation, pregnancy), sarcomeres are added in series, enlarging the chamber. Both raise LV mass.'],
  ['Fatty infiltration thickens the wall', 'This is not how pressure overload remodels the heart.'],
  ['Amyloid deposition stiffens the wall', 'Infiltrative disease is not caused by valve disease.']
 ], a:3,
 k:'Concentric hypertrophy (pressure overload: AS, HTN): sarcomeres in parallel, thick wall. Eccentric (volume overload: AR, MR): sarcomeres in series, dilated chamber.'
},
{
 id:'cv107', s:'Cardiovascular', d:'Pathology',
 q:'A 61-year-old man with metastatic pancreatic adenocarcinoma is admitted with sudden left-sided weakness. In the past month he had a deep vein thrombosis in his right leg and migrating tender cords in the veins of his arms. He has no fever. Echocardiography shows small vegetations along the closure line of the mitral valve, and blood cultures are negative. MRI shows several small infarcts in different vascular territories.',
 labs:[['WBC','8,400/mm³'],['D-dimer','Very high'],['Platelets','156,000/mm³'],['Blood cultures','No growth × 3']],
 ask:'Which mechanism best explains the valve lesions?',
 c:[
  ['A hypercoagulable state from cancer causing sterile fibrin-platelet deposits on valves', 'Correct. Nonbacterial thrombotic (marantic) endocarditis occurs with advanced cancer (especially mucin-producing adenocarcinomas like pancreas) and other hypercoagulable states. Small sterile vegetations of fibrin and platelets form on valves and can embolize, causing strokes in many territories. Migratory superficial thrombophlebitis (Trousseau syndrome) is another sign of cancer-related hypercoagulability.'],
  ['Immune complexes from lupus', 'This describes Libman-Sacks endocarditis.'],
  ['Cross-reacting antibodies after strep infection', 'This describes rheumatic heart disease.'],
  ['Direct tumor invasion of the valve', 'Metastases rarely involve valves this way.'],
  ['Calcification from high calcium levels', 'This does not cause embolizing vegetations.'],
  ['Bacterial seeding from a gut source', 'Blood cultures are negative and he has no fever.']
 ], a:0,
 k:'Marantic (nonbacterial thrombotic) endocarditis: advanced cancer (mucinous adenocarcinoma) or hypercoagulable state; sterile fibrin-platelet vegetations; emboli; Trousseau syndrome.'
},
{
 id:'en73', s:'Endocrine', d:'Physiology',
 q:'A 41-year-old woman has gained weight around her abdomen and face over a year, with purple stretch marks, easy bruising, proximal muscle weakness and new hypertension. She takes no glucocorticoids. Late-night salivary cortisol and 24-hour urine cortisol are high on two occasions, confirming hypercortisolism. Further testing is done to find the source.',
 ex:[{t:'table',title:'Endocrine testing',head:['Test','Result'],rows:[['Morning ACTH','78 pg/mL (high)'],['Low-dose dexamethasone (1 mg overnight) cortisol','16 µg/dL (not suppressed)'],['High-dose dexamethasone (8 mg) cortisol','Fell by 70% from baseline'],['CRH stimulation','Exaggerated ACTH rise']]}],
 ask:'Which is the most likely source of her hypercortisolism?',
 c:[
  ['Adrenocortical carcinoma', 'ACTH would be low, often with androgen excess.'],
  ['Bilateral adrenal hyperplasia from ACTH-independent nodules', 'ACTH would be low.'],
  ['An ACTH-secreting pituitary adenoma', 'Correct. High ACTH means ACTH-dependent Cushing syndrome. Pituitary adenoma cells keep partial feedback sensitivity, so high-dose dexamethasone suppresses cortisol (and CRH raises ACTH). Ectopic ACTH (e.g., small cell lung cancer) usually does not suppress with high-dose dexamethasone. Adrenal tumors cause low ACTH and no suppression. Next step: pituitary MRI, and inferior petrosal sinus sampling if unclear.'],
  ['A cortisol-secreting adrenal adenoma', 'ACTH would be suppressed.'],
  ['Ectopic ACTH from a small cell lung carcinoma', 'Ectopic ACTH usually does not suppress with high-dose dexamethasone.'],
  ['Exogenous glucocorticoid use', 'ACTH would be low, and she takes none.']
 ], a:2,
 k:'Cushing workup: confirm (24-h urine, late-night saliva, 1-mg DST) → ACTH. Low ACTH = adrenal. High ACTH + high-dose DST suppresses = pituitary (Cushing disease); no suppression = ectopic.'
},
{
 id:'en74', s:'Endocrine', d:'Biochemistry',
 q:'A 16-year-old with female external genitalia is evaluated for absent menstruation and no breast development. Blood pressure is 162/100 mm Hg. She has no axillary or pubic hair. Pelvic ultrasound shows no uterus, and karyotype is 46,XY. Gonads are found in the inguinal canals.',
 labs:[['Potassium','2.9 mEq/L'],['Bicarbonate','31 mEq/L'],['Renin','Low'],['Aldosterone','Low'],['Deoxycorticosterone','High'],['Cortisol','Low'],['Testosterone','Low'],['Estradiol','Low']],
 ask:'Deficiency of which enzyme best explains these findings?',
 c:[
  ['11β-hydroxylase', 'This causes hypertension but with virilization from high androgens.'],
  ['17α-hydroxylase', 'Correct. 17α-hydroxylase deficiency blocks cortisol and sex steroid synthesis. Low cortisol raises ACTH, shunting precursors into mineralocorticoids: deoxycorticosterone builds up, causing hypertension and hypokalemia with low renin (aldosterone is low because renin is suppressed). XY patients have no testosterone, so external genitalia are female; anti-Müllerian hormone still removes the uterus. XX patients have normal genitalia but no puberty.'],
  ['Androgen receptor defect', 'Androgen insensitivity has high testosterone and normal blood pressure.'],
  ['5α-reductase', 'This causes ambiguous genitalia at birth with virilization at puberty and normal blood pressure.'],
  ['21-hydroxylase', 'This causes salt wasting or virilization with hypotension and high 17-hydroxyprogesterone.'],
  ['Aromatase', 'Aromatase deficiency causes virilization and high androgens.']
 ], a:1,
 k:'17α-hydroxylase deficiency: ↓cortisol, ↓sex steroids, ↑DOC → HTN, hypokalemia, low renin/aldosterone; XY = female external genitalia, no uterus; XX = no puberty.'
},
{
 id:'en75', s:'Endocrine', d:'Pathology',
 q:'A 38-year-old woman has had episodes of shakiness, sweating, palpitations, confusion and once a seizure, usually in the morning or after skipping meals. The symptoms resolve after she drinks juice. She has gained 8 kg because she eats often to prevent episodes. She takes no medications, and nobody in her home uses diabetes medications. During a supervised 72-hour fast she becomes confused at 18 hours.',
 labs:[['Glucose (symptomatic)','38 mg/dL'],['Insulin','22 µU/mL (high for glucose)'],['C-peptide','4.1 ng/mL (high)'],['Proinsulin','High'],['β-hydroxybutyrate','Low'],['Sulfonylurea screen','Negative']],
 ask:'Which is the most likely cause of her hypoglycemia?',
 c:[
  ['A pancreatic beta-cell tumor secreting insulin', 'Correct. Insulinoma shows Whipple triad (low glucose symptoms, documented low glucose, relief with glucose) with inappropriately high insulin, C-peptide and proinsulin and suppressed ketones. A negative sulfonylurea screen excludes surreptitious sulfonylurea use. Most are small, benign and solitary; some occur in MEN1. Localize with CT/MRI or endoscopic ultrasound and remove surgically.'],
  ['Non-islet cell tumor secreting IGF-2', 'Insulin and C-peptide would be suppressed.'],
  ['Surreptitious injection of insulin', 'Injected insulin gives high insulin with low C-peptide.'],
  ['Adrenal insufficiency', 'This lowers glucose but insulin would be suppressed.'],
  ['Surreptitious sulfonylurea use', 'C-peptide would be high, but the drug screen is negative.'],
  ['Reactive postprandial hypoglycemia', 'Her symptoms occur when fasting, not after meals.']
 ], a:0,
 k:'Insulinoma: Whipple triad, fasting hypoglycemia; ↑insulin, ↑C-peptide, ↑proinsulin, negative sulfonylurea screen. Exogenous insulin: ↓C-peptide.'
},
{
 id:'en76', s:'Endocrine', d:'Physiology',
 q:'Two neurosurgery patients develop low sodium. Patient A is a 50-year-old man 6 days after a subarachnoid hemorrhage; he has dry mucous membranes, tachycardia, orthostatic hypotension and a urine output of 4 L/day. Patient B is a 62-year-old woman with a brain metastasis; she appears euvolemic with normal blood pressure and no edema.',
 ex:[{t:'table',title:'Laboratory results',head:['Test','Patient A','Patient B'],rows:[['Serum sodium','126 mEq/L','125 mEq/L'],['Serum osmolality','262 mOsm/kg','260 mOsm/kg'],['Urine osmolality','540 mOsm/kg','560 mOsm/kg'],['Urine sodium','98 mEq/L','64 mEq/L'],['Volume status','Low','Normal'],['BUN','28 mg/dL','8 mg/dL'],['Uric acid','Low','Low']]}],
 ask:'Which management is most appropriate for Patient A?',
 c:[
  ['Give demeclocycline', 'This is used for chronic SIADH.'],
  ['Restrict free water to 800 mL/day', 'This treats SIADH and could worsen volume depletion in Patient A.'],
  ['Give desmopressin', 'Desmopressin would worsen water retention.'],
  ['Replace volume and sodium with isotonic or hypertonic saline', 'Correct. Patient A has cerebral salt wasting: renal salt loss (possibly from natriuretic peptides) leading to true volume depletion with high urine sodium. Treat with salt and volume replacement (sometimes fludrocortisone). Patient B has SIADH: euvolemic, concentrated urine, high urine sodium; treat with fluid restriction. Volume status is the key difference. Fluid restriction in cerebral salt wasting can worsen cerebral ischemia from vasospasm.'],
  ['Give a loop diuretic', 'Further diuresis would worsen his volume loss.'],
  ['Give a vasopressin receptor antagonist (tolvaptan)', 'This is for SIADH or hypervolemic hyponatremia.']
 ], a:3,
 k:'Cerebral salt wasting vs SIADH: both high urine Na and osm; CSW is hypovolemic (treat with saline), SIADH euvolemic (fluid restriction).'
},
{
 id:'en77', s:'Endocrine', d:'Pharmacology',
 q:'A 35-year-old woman with primary adrenal insufficiency (Addison disease) takes hydrocortisone twice daily. She still feels dizzy when standing and craves salty foods. Her skin is tanned, especially in skin creases. Her blood pressure is 98/60 mm Hg lying down and 82/52 mm Hg standing.',
 labs:[['Sodium','131 mEq/L'],['Potassium','5.5 mEq/L'],['Renin','High'],['ACTH','High'],['Glucose','82 mg/dL']],
 ask:'Which drug should be added, and how does it work?',
 c:[
  ['Hydrochlorothiazide', 'This would worsen sodium loss.'],
  ['Dexamethasone, a pure glucocorticoid with no mineralocorticoid effect', 'This would not correct salt wasting.'],
  ['Fludrocortisone, which activates mineralocorticoid receptors to retain sodium and excrete potassium', 'Correct. In primary adrenal insufficiency, both cortisol and aldosterone are lost. High renin, low sodium, high potassium and orthostasis show mineralocorticoid deficiency. Fludrocortisone is a synthetic mineralocorticoid that acts on principal cells to increase ENaC and Na/K-ATPase, retaining sodium and water and excreting potassium. Side effects: hypertension, edema, hypokalemia. Secondary adrenal insufficiency rarely needs it because aldosterone is regulated by renin.'],
  ['Spironolactone, which blocks mineralocorticoid receptors', 'This would worsen salt loss.'],
  ['Desmopressin, which acts on V2 receptors', 'This treats diabetes insipidus.'],
  ['Midodrine, which activates α1 receptors', 'This raises blood pressure but does not correct sodium and potassium.']
 ], a:2,
 k:'Fludrocortisone: mineralocorticoid agonist (↑ENaC, Na/K-ATPase) for primary adrenal insufficiency and orthostatic hypotension; side effects HTN, edema, hypokalemia.'
},
{
 id:'en78', s:'Endocrine', d:'Pathology',
 q:'A 58-year-old woman has lost 12 kg over 6 months. She has a painful, red, scaly, migrating rash with blisters and crusts on her groin, buttocks and legs that has not responded to antifungal creams. She has a sore, smooth red tongue, new diarrhea and recently had a deep vein thrombosis. CT of the abdomen shows a 5-cm mass in the tail of the pancreas with liver lesions.',
 labs:[['Fasting glucose','212 mg/dL'],['HbA1c','7.8%'],['Hemoglobin','10.4 g/dL'],['Albumin','2.9 g/dL'],['Amino acids','Low'],['Zinc','Low-normal']],
 ask:'Which hormone is most likely secreted by this tumor?',
 c:[
  ['Insulin from beta cells', 'Insulinoma causes hypoglycemia.'],
  ['Gastrin', 'Gastrinoma causes recurrent peptic ulcers.'],
  ['Serotonin', 'Carcinoid syndrome causes flushing, diarrhea and wheezing.'],
  ['Vasoactive intestinal peptide', 'VIPoma causes watery diarrhea, hypokalemia and achlorhydria.'],
  ['Somatostatin from delta cells', 'Somatostatinoma causes diabetes, gallstones and steatorrhea.'],
  ['Glucagon from pancreatic alpha cells', 'Correct. Glucagonoma: the 4 Ds (dermatitis = necrolytic migratory erythema, diabetes, DVT, depression), plus weight loss, anemia, glossitis and low amino acids from excess gluconeogenesis. Usually in the pancreatic tail and often malignant with liver spread. Treat with somatostatin analogs (octreotide) and surgery.']
 ], a:5,
 k:'Glucagonoma: necrolytic migratory erythema, diabetes, DVT, depression, weight loss, low amino acids; pancreatic tail; octreotide.'
},
{
 id:'en79', s:'Endocrine', d:'Physiology',
 q:'A 29-year-old man has had extreme thirst and urinates about 8 L per day since a motorcycle accident with a head injury 3 months ago. He wakes several times a night to urinate. His serum sodium is high-normal. A water deprivation test is done under supervision, followed by a dose of desmopressin.',
 ex:[{t:'line',title:'Water deprivation test',x:{label:'Hours',min:0,max:10,step:2},y:{label:'Urine osmolality (mOsm/kg)',min:0,max:800},series:[{name:'Patient',pts:[[0,110],[2,120],[4,130],[6,140],[8,150],[10,620]],dots:true}],marks:[{x:8,label:'Desmopressin given'}]}],
 labs:[['Serum sodium (end of deprivation)','148 mEq/L'],['Serum osmolality (end of deprivation)','304 mOsm/kg']],
 ask:'Which condition is most likely?',
 c:[
  ['Partial nephrogenic DI from lithium', 'He takes no lithium and responds to desmopressin.'],
  ['Primary polydipsia', 'Urine would concentrate during water deprivation.'],
  ['Central diabetes insipidus', 'Correct. In central DI the posterior pituitary does not release ADH. During water deprivation, urine stays dilute while serum osmolality rises. Desmopressin raises urine osmolality sharply (>50%) because the kidney responds normally. Head trauma, surgery and tumors are common causes. Treat with desmopressin.'],
  ['Osmotic diuresis from hyperglycemia', 'Urine osmolality would not be this low.'],
  ['SIADH', 'SIADH causes concentrated urine and hyponatremia.'],
  ['Nephrogenic diabetes insipidus', 'Urine would stay dilute after desmopressin.']
 ], a:2,
 k:'Water deprivation test: central DI → dilute urine that concentrates with desmopressin; nephrogenic DI → no response; primary polydipsia → concentrates with deprivation.'
},
{
 id:'en80', s:'Endocrine', d:'Pathology',
 q:'A 49-year-old man has had large-volume watery diarrhea for 3 months, about 4 L per day, which continues while fasting. He has muscle weakness and cramps and has lost weight. Stool is like tea in color. CT shows a 3-cm pancreatic mass.',
 labs:[['Potassium','2.4 mEq/L'],['Bicarbonate','15 mEq/L'],['Calcium','11.0 mg/dL'],['Glucose','148 mg/dL'],['Stool osmotic gap','25 mOsm/kg'],['Gastric acid output','Low']],
 ask:'Which mechanism best explains his diarrhea?',
 c:[
  ['Bile acid malabsorption after ileal resection', 'He has had no surgery.'],
  ['Unabsorbed solutes drawing water into the gut lumen', 'This causes osmotic diarrhea, with a high osmotic gap that stops with fasting.'],
  ['Serotonin increasing gut motility', 'Carcinoid causes flushing and wheezing as well.'],
  ['Excess gastric acid inactivating pancreatic enzymes', 'This describes gastrinoma; he has low acid.'],
  ['A hormone that raises cAMP in intestinal epithelial cells, causing chloride and water secretion', 'Correct. VIPoma (Verner-Morrison, WDHA syndrome: watery diarrhea, hypokalemia, achlorhydria) secretes vasoactive intestinal peptide, which raises cAMP in enterocytes, opening CFTR chloride channels. This causes secretory diarrhea (low osmotic gap, continues during fasting). VIP also inhibits gastric acid. Treat with octreotide and surgery.'],
  ['Inflammatory damage to the colonic mucosa', 'Inflammatory diarrhea is bloody with white cells.']
 ], a:4,
 k:'VIPoma: WDHA (watery diarrhea, hypokalemia, achlorhydria); VIP ↑cAMP → Cl⁻ secretion; secretory diarrhea, low osmotic gap; octreotide.'
},
{
 id:'en81', s:'Endocrine', d:'Anatomy',
 q:'A 9-year-old boy has headaches, worsening vision and slowed growth. His height has dropped from the 50th to the 5th percentile over 2 years. He urinates often and drinks a lot of water. Visual field testing shows loss of the outer (temporal) fields in both eyes. MRI shows a suprasellar mass with cystic and solid parts and calcifications. Surgery reveals cysts filled with dark "machinery oil" fluid.',
 labs:[['IGF-1','Low'],['Free T4','Low'],['TSH','Low-normal'],['Serum sodium','147 mEq/L']],
 ask:'From which embryonic structure does this tumor most likely arise?',
 c:[
  ['Notochord remnants', 'These give rise to chordomas.'],
  ['Neuroectoderm of the diencephalon, which forms the posterior pituitary', 'This forms the neurohypophysis.'],
  ['Arachnoid cap cells', 'These give rise to meningiomas.'],
  ['Endoderm of the foregut', 'Foregut endoderm forms the thyroid and others.'],
  ['Neural crest cells', 'Neural crest forms the adrenal medulla and melanocytes, not the pituitary.'],
  ['Remnants of Rathke pouch, which forms the anterior pituitary', 'Correct. Craniopharyngioma arises from remnants of Rathke pouch, an outpouching of oral ectoderm (stomodeum) that forms the anterior pituitary (adenohypophysis). It is the most common supratentorial tumor in children: calcified, cystic, with "machinery oil" fluid. It compresses the optic chiasm (bitemporal hemianopia) and hypothalamus and pituitary (growth failure, hypothyroidism, diabetes insipidus). The posterior pituitary derives from neuroectoderm (downgrowth of the diencephalon).']
 ], a:5,
 k:'Craniopharyngioma: from Rathke pouch (oral ectoderm → anterior pituitary); calcified cystic suprasellar mass, bitemporal hemianopia, growth failure, DI. Posterior pituitary = neuroectoderm.'
},
{
 id:'en82', s:'Endocrine', d:'Physiology',
 q:'A 63-year-old woman with chronic kidney disease stage 4 (eGFR 22 mL/min) has bone pain and muscle weakness. Her diet includes dairy, and she gets regular sun exposure. Radiographs show areas of osteopenia and subperiosteal bone resorption of the fingers.',
 labs:[['Calcium','8.0 mg/dL'],['Phosphate','6.4 mg/dL'],['PTH','480 pg/mL'],['25-hydroxyvitamin D','34 ng/mL (normal)'],['1,25-dihydroxyvitamin D','Low'],['FGF-23','Very high']],
 ask:'Which step in vitamin D activation is most impaired?',
 c:[
  ['Absorption of vitamin D in the jejunum', 'Normal 25-OH D shows normal intake and absorption.'],
  ['24-hydroxylation to inactivate vitamin D', 'This is the inactivation step.'],
  ['25-hydroxylation in the liver', 'Her 25-hydroxyvitamin D is normal.'],
  ['Vitamin D receptor binding in the gut', 'Receptor resistance (rickets type II) would show high calcitriol.'],
  ['Conversion of 7-dehydrocholesterol in the skin', 'She has sun exposure and normal 25-OH D.'],
  ['1α-hydroxylation in the proximal tubule', 'Correct. Vitamin D is hydroxylated in the liver (25-hydroxylase) and then in the proximal tubule by 1α-hydroxylase, which PTH stimulates and phosphate and FGF-23 inhibit. In CKD, loss of renal mass plus high phosphate and FGF-23 lowers calcitriol, so calcium absorption falls; low calcium, high phosphate and low calcitriol drive secondary hyperparathyroidism and renal osteodystrophy. Treat with phosphate binders and calcitriol or analogs.']
 ], a:5,
 k:'Vitamin D: skin/diet → liver 25-hydroxylation → kidney 1α-hydroxylation (↑PTH, ↓phosphate, ↓FGF-23). CKD: ↓calcitriol, ↑phosphate → secondary hyperparathyroidism.'
},
{
 id:'et78', s:'Ethics & communication', d:'Ethics',
 q:'A 74-year-old man has been admitted for weight loss and jaundice. CT and biopsy confirm metastatic pancreatic cancer. He is alert, oriented and has decision-making capacity. Before the physician enters his room, his adult son stops her in the hallway and says, "Please don\'t tell Dad he has cancer. He\'ll give up. Just tell him he has an infection." The patient has not told the team how he wants to receive information.',
 ask:'Which response by the physician is most appropriate?',
 c:[
  ['"I will tell him it is an infection to avoid upsetting him."', 'Lying violates autonomy and trust.'],
  ['"Since you are his next of kin, you can decide what he is told."', 'A competent patient makes his own decisions.'],
  ['"I need to contact the ethics committee before I can talk with him."', 'This is not needed before talking with a competent patient.'],
  ['"I understand you want to protect him. I\'ll ask him how much he wants to know and who he wants involved, and I\'d like you to be there if he agrees."', 'Correct. A competent patient has the right to information about his own diagnosis. The physician should not lie or withhold at a family member\'s request, but she can explore the family\'s concerns and ask the patient how much he wants to know and whether he wants family involved. Some patients choose to waive disclosure; that is their choice, not the family\'s.'],
  ['"I will wait until he asks directly before saying anything."', 'Waiting avoids the conversation he may need to plan his care.'],
  ['"Your father has a right to know, so I will tell him everything right now."', 'Disclosure is right, but she should first acknowledge the son\'s concern and ask the patient how he wants to receive the news.']
 ], a:3,
 k:'Family asks to withhold diagnosis: acknowledge concern, then ask the competent patient how much he wants to know and who to involve; never lie.'
},
{
 id:'et79', s:'Ethics & communication', d:'Behavioral science',
 q:'A 56-year-old woman is in the ICU after a complication from elective surgery. Her husband arrives at the bedside and shouts at the resident: "You people nearly killed her! Nobody tells me anything. I want to know what went wrong!" He is red-faced but has made no threats and is not physically aggressive. Other families are nearby.',
 ask:'What is the most appropriate first response by the resident?',
 c:[
  ['"It wasn\'t my fault; the surgeons did the operation."', 'Blaming others is defensive and unhelpful.'],
  ['"You need to speak with the risk management office."', 'Deflecting avoids his needs.'],
  ['"I can\'t share anything because of privacy rules."', 'If he is her designated contact, information can usually be shared.'],
  ['"Complications happen to everyone; she will be fine."', 'False reassurance minimizes his concerns.'],
  ['"Please calm down, or I\'ll have to call security."', 'Threatening security escalates the situation when there is no danger.'],
  ['"I can see how frightened and angry you are. Let\'s go somewhere private so I can explain what has happened and answer your questions."', 'Correct. With an angry family member, acknowledge and name the emotion, show empathy, avoid becoming defensive and move to a private space. Then give clear, honest information. Security is needed only if there is a threat to safety.']
 ], a:5,
 k:'Angry family: name and acknowledge emotion, empathize, move to private space, give honest information; call security only for threats.'
},
{
 id:'et80', s:'Ethics & communication', d:'Ethics',
 q:'A 67-year-old woman who recently immigrated from Japan is admitted with a newly discovered mass in her liver. Biopsy results are back. Her daughter explains that in their family, serious news is usually shared with family first, and that her mother has said in the past that she prefers her children to handle medical decisions. The patient speaks some English. A professional medical interpreter is available.',
 ask:'What is the most appropriate next step?',
 c:[
  ['Request a psychiatric evaluation for capacity', 'There is no reason to doubt her capacity.'],
  ['Tell the daughter the results and let her decide what to tell her mother', 'The patient must be asked first; the daughter cannot decide for a competent patient.'],
  ['Use the daughter as interpreter to keep the conversation in the family', 'Family members should not interpret; use a professional interpreter.'],
  ['Wait until the patient\'s other children arrive', 'Delay is unnecessary; ask the patient her preference now.'],
  ['Ask the patient, with an interpreter, how she would like to receive information and whether she wants her family to make decisions', 'Correct. Respect for autonomy includes the right to delegate. The physician should ask the patient directly (with a professional interpreter) how much she wants to know and whether she wants her family to receive the information and make decisions. If she chooses that, the physician can respect it and document it.'],
  ['Tell the patient everything immediately because she has a right to know', 'She also has the right to decline information or delegate.']
 ], a:4,
 k:'Cultural requests for family-centered disclosure: ask the competent patient (with a professional interpreter) how she wants information shared; she may delegate.'
},
{
 id:'et81', s:'Ethics & communication', d:'Ethics',
 q:'A 70-year-old man was given a double dose of an anticoagulant because of a transcription error in the pharmacy order. He developed a large thigh hematoma that needed a blood transfusion but has recovered. His physician wants to tell him what happened but is worried that saying "I\'m sorry" will be used against the hospital in court. The hospital is in a state that has an apology law.',
 ask:'Which statement best guides the physician\'s disclosure?',
 c:[
  ['Wait until the hospital finishes its investigation months later', 'Disclosure should be prompt; details can follow.'],
  ['Disclose the error but blame the pharmacist to protect the physician', 'Blaming individuals is not appropriate; focus on systems and the patient.'],
  ['Have the hospital lawyer disclose the error instead of the physician', 'The treating physician should lead disclosure, often with risk management support.'],
  ['Disclose the error promptly, explain what happened and what will prevent it, and express regret; apology laws generally protect expressions of sympathy', 'Correct. Physicians should disclose errors that reach the patient, especially when they cause harm. Prompt, honest disclosure with an apology and a plan to prevent recurrence supports trust and often reduces lawsuits. Many states have apology laws that make statements of sympathy inadmissible as proof of liability (some also protect admissions of fault). Disclosure should also be reported to the hospital\'s safety system.'],
  ['Avoid disclosure since he recovered and has no lasting harm', 'Errors that reach the patient and cause harm should be disclosed.'],
  ['Disclose only if the patient asks what happened', 'Disclosure should be proactive.']
 ], a:3,
 k:'Medical errors: disclose promptly and honestly, apologize, explain prevention; apology laws protect sympathy statements; report to safety system.'
},
{
 id:'et82', s:'Ethics & communication', d:'Ethics',
 q:'A hospital reviews an event in which a 55-year-old man had arthroscopy on the wrong knee. The consent form named the left knee, but the surgical site was not marked, the patient was sedated in the preoperative area, and the operating team skipped the pre-incision pause because the schedule was running late. A root cause analysis is underway.',
 ask:'Which practice would most reliably have prevented this error?',
 c:[
  ['Asking the surgeon to review the chart more carefully', 'Individual vigilance is less reliable than standardized protocols.'],
  ['Marking the site after the patient is asleep', 'Marking should involve the awake patient.'],
  ['Hiring more surgeons to reduce schedule pressure', 'Staffing may help, but the missing protocol steps were the cause.'],
  ['A universal protocol: confirm site with the awake patient, mark the site, and do a time-out with the whole team before incision', 'Correct. The universal protocol for preventing wrong-site, wrong-procedure and wrong-person surgery includes a preprocedure verification, marking of the operative site by the operating physician while the patient is awake and involved, and a time-out with all team members just before incision. These are system safeguards (forcing functions and checklists) rather than relying on individual memory.'],
  ['Disciplining the surgeon so others are more careful', 'Blame does not fix the system; a just culture focuses on processes.'],
  ['Having the patient sign a second consent form', 'The consent was correct; the steps after it failed.']
 ], a:3,
 k:'Wrong-site surgery prevention: universal protocol (verification, site marking with awake patient, team time-out); system fixes over blame.'
},
{
 id:'et83', s:'Ethics & communication', d:'Behavioral science',
 q:'A 32-year-old man has been seeing his 30-year-old family physician for follow-up of hypertension for a year. At today\'s visit he compliments her appearance several times, asks whether she is single and invites her to dinner. She is not interested and wants to keep caring for him as a patient. He has no history of threatening behavior.',
 ask:'What is the most appropriate response by the physician?',
 c:[
  ['Politely but clearly say that she keeps a professional relationship with patients and redirect the visit to his care', 'Correct. Romantic or sexual relationships with current patients are never ethically acceptable. When a patient flirts, the physician should set a clear, respectful boundary and refocus on care. A chaperone can be used for exams if she feels uncomfortable. Transfer of care is reasonable only if the behavior continues and the relationship can no longer be therapeutic.'],
  ['Accept the invitation since they are both adults', 'Dating a current patient is unethical.'],
  ['End the relationship and transfer his care immediately', 'A first episode can be handled by setting boundaries; transfer is for persistent problems.'],
  ['Tell him she will date him after she stops being his physician', 'This is still inappropriate and suggests a relationship.'],
  ['Report him to the police', 'There is no threat or crime.'],
  ['Ignore the comments and continue the visit', 'Clear boundaries prevent misunderstanding.']
 ], a:0,
 k:'Patient flirts: set a clear, respectful professional boundary and redirect; use chaperone if needed; transfer care only if behavior persists.'
},
{
 id:'et84', s:'Ethics & communication', d:'Ethics',
 q:'During an outbreak of a respiratory infection, a 46-year-old man with confirmed infection is admitted with low oxygen. A second-year resident who has no medical conditions and has been fit-tested for an N95 respirator asks the attending whether she can be excused from caring for him because she is afraid of catching the infection and bringing it home to her children. Personal protective equipment is fully available.',
 ask:'What is the most appropriate response by the attending?',
 c:[
  ['Report her to the program director for unprofessional conduct', 'Her concern deserves support and education, not punishment.'],
  ['Tell her that the risk to health care workers is zero', 'Risk is reduced, not eliminated; false reassurance is inappropriate.'],
  ['Acknowledge her fear, review protective measures, and explain that physicians have a duty to care for patients with infectious diseases when proper protection is available', 'Correct. Physicians have an ethical duty to treat patients regardless of their infection status. The duty is strongest when the risk can be reduced with appropriate PPE and training. Exceptions may apply to clinicians at high personal risk (e.g., severe immunosuppression, possibly pregnancy for some pathogens), and institutions owe staff protection, PPE and support.'],
  ['Allow her to care for him only by telephone', 'He needs direct care, and PPE is available.'],
  ['Excuse her because physicians may refuse any patient whose condition they fear', 'Refusing infectious patients out of fear violates professional duty.'],
  ['Assign all infectious patients only to staff without children', 'This is not a fair or sustainable policy.']
 ], a:2,
 k:'Duty to treat: physicians must care for infectious patients when PPE/training reduce risk; exceptions for high-risk clinicians; institutions must protect staff.'
},
{
 id:'et85', s:'Ethics & communication', d:'Ethics',
 q:'During a severe pandemic surge, a hospital has one ventilator left and two patients who need it now. Patient A is a 45-year-old with severe pneumonia and no other medical problems, with a high estimated chance of survival with ventilation. Patient B is a 78-year-old with advanced heart failure, end-stage kidney disease and metastatic cancer, with a low chance of surviving to discharge even with ventilation. The hospital\'s crisis standards of care are in effect, and a triage team (not the treating physicians) makes allocation decisions.',
 ask:'Which principle should most guide the triage decision?',
 c:[
  ['Allocate to the patient with more social value, such as a job', 'Social worth criteria are not ethical.'],
  ['Allocate to the patient most likely to survive and benefit, using clinical criteria applied consistently', 'Correct. Under crisis standards of care, scarce resources are allocated to maximize benefit (lives saved) using objective clinical criteria such as likelihood of short-term survival. Decisions should be made by a separate triage team, applied consistently, and not based on social worth, wealth, race, disability alone or first-come status. Patients who do not receive the resource still receive palliative and other care.'],
  ['Allocate to the older patient because he has waited longer in life', 'Age alone is not a just criterion; prognosis is.'],
  ['Let the treating physicians of each patient argue the case', 'Separating triage from treating teams avoids conflict of interest.'],
  ['Allocate to whoever arrived first', 'First-come allocation does not maximize benefit in crisis standards.'],
  ['Allocate by lottery regardless of prognosis', 'Lotteries may break ties between similar patients, not replace prognosis.']
 ], a:1,
 k:'Scarce resource allocation (crisis standards): maximize benefit by objective survival likelihood; separate triage team; no social worth; all receive comfort care.'
},
{
 id:'et86', s:'Ethics & communication', d:'Ethics',
 q:'A 32-year-old woman at 38 weeks of gestation arrives at a private hospital\'s emergency department with regular painful contractions every 3 minutes. She has no insurance. The hospital does not have a contract with her insurer and the registration clerk suggests sending her by taxi to the county hospital 25 minutes away. She has had two prior rapid deliveries.',
 ask:'What is the hospital\'s legal obligation?',
 c:[
  ['Transfer her to the county hospital because she is uninsured', 'Transfer for financial reasons is prohibited.'],
  ['Provide a medical screening exam and stabilize her, which in active labor generally means delivering the baby, before any transfer', 'Correct. EMTALA requires hospitals with emergency departments that accept Medicare to provide a medical screening exam to anyone who comes to the ED and to stabilize emergency conditions, including active labor, regardless of ability to pay. A woman in active labor is generally considered unstable until delivery, unless a physician certifies that benefits of transfer outweigh risks and the receiving hospital accepts.'],
  ['Ask for payment before examining her', 'Screening and stabilization cannot be delayed for payment questions.'],
  ['Discharge her home until labor is more advanced', 'She is in active labor and needs evaluation.'],
  ['Call her insurance company for approval before treatment', 'Prior authorization cannot delay screening or stabilization.'],
  ['Admit her only if a physician agrees to take her as a private patient', 'EMTALA applies regardless.']
 ], a:1,
 k:'EMTALA: ED must screen and stabilize emergencies (incl. active labor) regardless of payment; no transfer for financial reasons; transfer only with certification and acceptance.'
},
{
 id:'et87', s:'Ethics & communication', d:'Behavioral science',
 q:'A 45-year-old woman who has been deaf since birth and uses American Sign Language comes for results of a breast biopsy, which show invasive cancer. She reads lips somewhat and can write notes. Her 16-year-old son, who signs fluently, has come with her and offers to interpret.',
 ask:'What is the most appropriate way to communicate the diagnosis?',
 c:[
  ['Arrange a qualified ASL medical interpreter (in person or by video) and speak directly to the patient', 'Correct. Patients who use sign language have the right to a qualified medical interpreter (required under disability law). Family members, especially minors, should not interpret because of accuracy, emotional burden and privacy concerns. Speak to the patient, not the interpreter, and check understanding. Lip reading and written notes are not adequate for complex, emotional conversations.'],
  ['Speak slowly and clearly so she can read your lips', 'Lip reading captures only part of speech and is not reliable for complex news.'],
  ['Tell her son the diagnosis and ask him to tell her at home', 'This violates her privacy and autonomy.'],
  ['Postpone telling her until she brings an adult relative', 'She deserves timely disclosure with a professional interpreter.'],
  ['Let her son interpret since he is fluent and she trusts him', 'Minors should not interpret serious medical news.'],
  ['Write the diagnosis on paper and hand it to her', 'Written notes alone are not adequate for this conversation.']
 ], a:0,
 k:'Deaf patient: qualified ASL medical interpreter (in person or video), speak to the patient; not family or minors; lip reading/notes not adequate for serious news.'
},
{
 id:'gi86', s:'Gastrointestinal', d:'Anatomy',
 q:'Two newborns are examined in the delivery room. Baby A has loops of bowel protruding through a 3-cm defect just to the right of a normally inserted umbilical cord; the bowel is exposed, thickened and matted, with no covering membrane. Baby B has bowel and part of the liver protruding through the umbilical ring, covered by a thin translucent sac into which the umbilical cord inserts. Baby B also has a large tongue, a large body size and low blood glucose.',
 ex:[{t:'table',title:'Comparison',head:['Feature','Baby A','Baby B'],rows:[['Location','Right of umbilicus','Through umbilical ring'],['Covering','None','Peritoneum and amnion'],['Liver involved','No','Yes'],['Other anomalies','Rare','Common']]}],
 ask:'Which statement best explains Baby B\'s defect?',
 c:[
  ['Persistence of the vitelline duct', 'This causes a Meckel diverticulum or vitelline fistula.'],
  ['A full-thickness defect of the abdominal wall lateral to the umbilicus', 'This describes gastroschisis (Baby A).'],
  ['Failure of the urachus to close', 'A patent urachus leaks urine from the umbilicus.'],
  ['Incomplete midgut rotation causing volvulus', 'This is malrotation.'],
  ['Failure of the midgut to return to the abdomen after physiologic herniation during weeks 6–10', 'Correct. Omphalocele results from failure of the bowel to return to the abdomen after normal physiologic herniation into the umbilical cord. It is covered by peritoneum and amnion and is often linked to other anomalies and syndromes: trisomies 13 and 18, and Beckwith-Wiedemann syndrome (macroglossia, macrosomia, hypoglycemia, hemihypertrophy). Gastroschisis is a full-thickness wall defect beside the umbilicus without a sac, usually isolated.'],
  ['Weakness of the diaphragm allowing herniation', 'This describes congenital diaphragmatic hernia.']
 ], a:4,
 k:'Omphalocele: midgut fails to return; covered sac; liver often included; trisomy 13/18, Beckwith-Wiedemann. Gastroschisis: right of cord, no sac, usually isolated.'
},
{
 id:'gi87', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 41-year-old woman with obesity (BMI 34 kg/m²) has tried diet and exercise for weight loss. She starts a weight loss drug taken with meals. Two weeks later she has oily spotting on her underwear, flatulence with discharge and urgent, fatty stools, which are worse after high-fat meals. Her physician advises a lower-fat diet and a daily multivitamin taken at bedtime.',
 ask:'Which mechanism best explains this drug\'s effect and side effects?',
 c:[
  ['Binding of bile acids in the gut', 'Bile acid resins mainly lower LDL.'],
  ['Inhibition of SGLT2 in the kidney', 'This causes glucose in the urine and modest weight loss.'],
  ['Activation of GLP-1 receptors, slowing gastric emptying and reducing appetite', 'This describes semaglutide and liraglutide, which cause nausea.'],
  ['Release of norepinephrine to suppress appetite', 'This describes phentermine.'],
  ['Inhibition of gastric and pancreatic lipases, so dietary triglycerides are not broken down and absorbed', 'Correct. Orlistat inhibits gastric and pancreatic lipases, cutting fat absorption by about 30%. Unabsorbed fat causes steatorrhea, oily spotting, fecal urgency and flatus, especially with high-fat meals. It can lower absorption of fat-soluble vitamins (A, D, E, K), so a multivitamin is taken at a separate time.'],
  ['Blocking of intestinal cholesterol uptake via NPC1L1', 'This describes ezetimibe.']
 ], a:4,
 k:'Orlistat: inhibits gastric/pancreatic lipase → ↓fat absorption; steatorrhea, oily spotting; ↓fat-soluble vitamins (give multivitamin separately).'
},
{
 id:'gi88', s:'Gastrointestinal', d:'Pathology',
 q:'A 19-year-old man has had abdominal pain for 18 hours. It began as a dull ache around his umbilicus and has now moved to the right lower quadrant, where it is sharp and constant. He has nausea, vomited once and has no appetite. His temperature is 38.1°C. Exam shows tenderness at a point two-thirds of the way from the umbilicus to the anterior superior iliac spine, with rebound tenderness. Pain in the right lower quadrant increases when the left lower quadrant is pressed.',
 labs:[['WBC','14,600/mm³ with left shift'],['Urinalysis','Normal']],
 ask:'Which mechanism best explains the shift of his pain from the periumbilical area to the right lower quadrant?',
 c:[
  ['Early visceral pain is referred to the T10 dermatome; later, inflammation irritates the parietal peritoneum, causing localized somatic pain', 'Correct. Appendicitis usually begins with luminal obstruction (fecalith or lymphoid hyperplasia), raising pressure and stretching the wall. Visceral afferents from the midgut enter the spinal cord at T10, so pain is felt diffusely around the umbilicus. As inflammation reaches the serosa and parietal peritoneum (somatic innervation), pain localizes to McBurney point. Rovsing sign and rebound reflect peritoneal irritation.'],
  ['Perforation of the appendix is required for the pain to move', 'Pain usually moves before perforation, from peritoneal irritation.'],
  ['Psoas muscle spasm produces the umbilical pain', 'Psoas sign is pain with hip extension.'],
  ['Pain from the cecum is referred to the umbilicus by the vagus nerve', 'Visceral pain travels with sympathetic afferents to T10.'],
  ['The appendix migrates during inflammation', 'The appendix does not move.'],
  ['The right kidney is inflamed', 'Normal urinalysis argues against kidney involvement.']
 ], a:0,
 k:'Appendicitis: obstruction → visceral pain at T10 (periumbilical) → parietal peritoneal irritation → localized RLQ (McBurney); Rovsing, psoas, obturator signs.'
},
{
 id:'gi89', s:'Gastrointestinal', d:'Physiology',
 q:'In a digestion experiment, healthy volunteers eat a standard meal containing 60 g of fat. Investigators then repeat the study after three different interventions and measure fecal fat over 72 hours. Normal fecal fat is under 7 g/day.',
 ex:[{t:'bar',title:'Fecal fat after a 60-g fat meal',cats:['Baseline','Drug blocking pancreatic lipase','Bile acid sequestration','Ileal resection model'],series:[{name:'Fecal fat (g/day)',vals:[4,22,15,18]}],y:{label:'g/day',min:0,max:30}}],
 ask:'Why does bile acid sequestration increase fecal fat even though lipase is active?',
 c:[
  ['Bile acids carry chylomicrons into the portal vein', 'Chylomicrons enter lymphatics.'],
  ['Bile acids hydrolyze triglycerides directly', 'Lipase does the hydrolysis.'],
  ['Bile acids are needed to activate pancreatic lipase from its zymogen', 'Lipase is secreted active; colipase is activated by trypsin.'],
  ['Bile acids are needed for apolipoprotein B-48 synthesis', 'Apo B-48 is made by enterocytes independent of bile.'],
  ['Without bile acids, fatty acids and monoglycerides cannot form micelles to reach the brush border', 'Correct. Pancreatic lipase (with colipase) breaks triglycerides into free fatty acids and 2-monoglycerides. Bile acids emulsify fat and form mixed micelles that carry these products across the unstirred water layer to enterocytes. Inside enterocytes they are re-esterified into triglycerides and packaged into chylomicrons, which enter lymphatics. Bile acids are reabsorbed in the terminal ileum (enterohepatic circulation), so ileal resection also causes fat malabsorption.'],
  ['Bile acids stimulate secretin release to neutralize acid', 'Secretin is released by acid in the duodenum.']
 ], a:4,
 k:'Fat digestion: lipase/colipase → FFA + monoglycerides; bile acid micelles carry them to enterocytes; re-esterified into chylomicrons → lymph. Ileal resection breaks bile recycling.'
},
{
 id:'gi90', s:'Gastrointestinal', d:'Pathology',
 q:'A 22-year-old man has rectal bleeding and loose stools for 2 months. His father died of colon cancer at 38. Colonoscopy shows more than 500 adenomatous polyps carpeting the colon and rectum. Exam shows hard lumps on his jaw, several firm skin cysts and a firm abdominal wall mass. Eye exam shows patches of congenital hypertrophy of the retinal pigment epithelium.',
 ask:'Which genetic change is most likely responsible?',
 c:[
  ['Germline mutation of a DNA mismatch repair gene', 'This is Lynch syndrome, with few polyps.'],
  ['Biallelic MUTYH mutation', 'MUTYH-associated polyposis is autosomal recessive; his father was affected at a young age.'],
  ['Germline STK11 mutation', 'Peutz-Jeghers causes hamartomatous polyps and lip pigmentation.'],
  ['Somatic KRAS mutation in a single polyp', 'This is a later step in sporadic cancer, not inherited polyposis.'],
  ['Germline mutation of APC, a tumor suppressor that normally helps degrade β-catenin', 'Correct. Familial adenomatous polyposis (autosomal dominant) results from germline APC mutation on chromosome 5q. Loss of APC lets β-catenin build up and drive Wnt target genes. Hundreds to thousands of polyps appear in the teens and cancer is nearly certain without prophylactic colectomy. Gardner syndrome adds osteomas, epidermoid cysts and desmoid tumors; Turcot syndrome adds brain tumors.'],
  ['Germline SMAD4 or BMPR1A mutation', 'This causes juvenile polyposis.']
 ], a:4,
 k:'FAP: AD germline APC (5q) → β-catenin buildup; 100s–1000s of adenomas; prophylactic colectomy. Gardner: + osteomas, cysts, desmoids. Turcot: + brain tumors.'
},
{
 id:'gi91', s:'Gastrointestinal', d:'Histology',
 q:'A 66-year-old woman has fatigue, numbness in her feet and a smooth, red tongue. She has hypothyroidism. Endoscopic biopsy of the stomach body shows loss of glands with intestinal metaplasia and lymphocytes, while the antrum is normal.',
 labs:[['Hemoglobin','9.1 g/dL'],['MCV','118 fL'],['Vitamin B12','92 pg/mL'],['Gastrin','Very high'],['Anti-parietal cell antibodies','Positive'],['Anti-intrinsic factor antibodies','Positive']],
 ask:'Loss of which cell type in the gastric body explains both her anemia and high gastrin?',
 c:[
  ['G cells in the antrum, which secrete gastrin', 'G cells are preserved and overactive.'],
  ['Mucous neck cells', 'They secrete mucus and do not affect B12.'],
  ['Enterochromaffin-like cells, which secrete histamine', 'These may actually proliferate from high gastrin.'],
  ['Parietal cells, which secrete acid and intrinsic factor', 'Correct. Autoimmune (type A) gastritis destroys parietal cells in the body and fundus. Loss of intrinsic factor causes vitamin B12 deficiency (pernicious anemia with megaloblastic anemia and neuropathy). Loss of acid removes negative feedback on antral G cells, so gastrin rises. Chief cells (pepsinogen) are also in the body; G cells are in the antrum.'],
  ['Chief cells, which secrete pepsinogen', 'Chief cells don\'t make intrinsic factor.'],
  ['D cells, which secrete somatostatin', 'Loss would raise gastrin but not cause B12 deficiency.']
 ], a:3,
 k:'Gastric body: parietal cells (HCl, intrinsic factor), chief cells (pepsinogen); antrum: G cells (gastrin). Autoimmune gastritis → ↓IF (B12) and ↑gastrin.'
},
{
 id:'gi92', s:'Gastrointestinal', d:'Microbiology',
 q:'A 14-month-old boy in daycare has had vomiting followed by profuse watery, non-bloody diarrhea for 3 days, with low-grade fever. Several other children at the daycare are ill. It is February. He has dry mucous membranes, decreased tears and has had fewer wet diapers. He has not had all of his vaccines. A stool antigen test is positive. Electron microscopy of stool shows a wheel-shaped virus with a double-layered capsid.',
 labs:[['Sodium','148 mEq/L'],['Bicarbonate','16 mEq/L'],['BUN','24 mg/dL'],['Stool WBC','Absent']],
 ask:'Which statement about this virus is most accurate?',
 c:[
  ['It is a protozoan that causes greasy diarrhea from daycare exposure', 'This describes Giardia.'],
  ['It is a bacterium producing Shiga toxin', 'This causes bloody diarrhea.'],
  ['It is a single-stranded positive RNA virus causing cruise ship outbreaks in adults', 'This describes norovirus.'],
  ['It is an enveloped DNA virus that stays latent in neurons', 'This describes herpesviruses.'],
  ['It is a segmented double-stranded RNA virus that damages small intestinal villi', 'Correct. Rotavirus (Reoviridae) is a nonenveloped, segmented dsRNA virus and a leading cause of severe dehydrating diarrhea in young children, peaking in winter and spread in daycares. It infects villous enterocytes, causing malabsorption and secretory diarrhea (enterotoxin NSP4). A live oral vaccine prevents it; vaccination carries a small risk of intussusception.'],
  ['It is a nonenveloped DNA virus causing conjunctivitis', 'This describes adenovirus.']
 ], a:4,
 k:'Rotavirus: segmented dsRNA, nonenveloped, wheel-shaped; winter daycare diarrhea in young children; villous damage; live oral vaccine (intussusception risk).'
},
{
 id:'gi93', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 48-year-old man has burning upper abdominal pain that improves with meals. Endoscopy shows a duodenal ulcer, and biopsy shows curved, gram-negative rods; a urease test is positive. He had clarithromycin for pneumonia last year, and he is allergic to penicillin (hives). His physician prescribes a 14-day four-drug regimen. He later calls because his tongue and stools have turned black.',
 ask:'Which drug in the regimen best explains the black tongue and stools?',
 c:[
  ['Tetracycline', 'Tetracycline can cause photosensitivity and GI upset.'],
  ['Upper GI bleeding from the ulcer', 'Bismuth is the likely benign cause; bleeding would cause symptoms such as dizziness and anemia.'],
  ['Clarithromycin', 'Clarithromycin is not in this regimen and does not darken stool.'],
  ['Metronidazole', 'Metronidazole causes a metallic taste and disulfiram-like reaction.'],
  ['Omeprazole', 'PPIs do not cause black stools.'],
  ['Bismuth subsalicylate, which coats ulcer bases and is antibacterial', 'Correct. Bismuth quadruple therapy (PPI + bismuth + tetracycline + metronidazole) is preferred for H. pylori when clarithromycin resistance is likely (prior macrolide use) or penicillin allergy. Bismuth binds the ulcer base, protects mucosa and has antibacterial effects. It turns the tongue and stools black (harmless, but can be mistaken for melena).']
 ], a:5,
 k:'H. pylori bismuth quadruple therapy (PPI + bismuth + tetracycline + metronidazole) for macrolide exposure or penicillin allergy; bismuth → black tongue/stool.'
},
{
 id:'gi94', s:'Gastrointestinal', d:'Pathology',
 q:'A 41-year-old woman has iron deficiency anemia and fatigue. Colonoscopy finds a single mass in the ascending colon and only one small polyp elsewhere. Her mother had endometrial cancer at 47, and her maternal uncle had colon cancer at 44 and a ureter cancer at 52. The resected tumor is poorly differentiated with mucinous features and many tumor-infiltrating lymphocytes.',
 ex:[{t:'table',title:'Tumor molecular testing',head:['Test','Result'],rows:[['MLH1 protein (IHC)','Present'],['MSH2 protein (IHC)','Absent'],['MSH6 protein (IHC)','Absent'],['Microsatellite testing','High instability'],['BRAF V600E','Not detected']]}],
 ask:'Which mechanism best explains this cancer?',
 c:[
  ['Defective nucleotide excision repair of UV-induced dimers', 'This is xeroderma pigmentosum.'],
  ['Germline APC mutation causing hundreds of adenomas', 'She has few polyps.'],
  ['Defective homologous recombination from BRCA1 mutation', 'BRCA mutations cause breast and ovarian cancer.'],
  ['Inherited loss of DNA mismatch repair, so replication errors in repetitive sequences are not corrected', 'Correct. Lynch syndrome (hereditary nonpolyposis colorectal cancer) is autosomal dominant germline mutation of a mismatch repair gene (MLH1, MSH2, MSH6, PMS2). Uncorrected slippage errors in microsatellites cause microsatellite instability. Cancers are often right-sided, mucinous, with lymphocytes, arising from few polyps, plus endometrial, ovarian, gastric, urinary tract cancers. Loss of MSH2/MSH6 points to an MSH2 germline mutation. MSI-high tumors respond to immune checkpoint inhibitors.'],
  ['Sporadic MLH1 promoter methylation with BRAF mutation', 'This is a sporadic MSI pathway; MLH1 is present and BRAF is negative.'],
  ['Chromosomal instability from APC loss then KRAS and TP53', 'This is the usual sporadic adenoma-carcinoma pathway.']
 ], a:3,
 k:'Lynch syndrome: AD germline mismatch repair defect (MLH1, MSH2, MSH6, PMS2) → MSI; right-sided, mucinous colon ca + endometrial, ovarian, urinary tract; checkpoint inhibitors work.'
},
{
 id:'gi95', s:'Gastrointestinal', d:'Physiology',
 q:'Two adults are evaluated for chronic watery diarrhea. Patient A is a 34-year-old woman whose diarrhea began after a trip abroad and is worse with milk products; it stops when she fasts for 48 hours. Patient B is a 52-year-old man with flushing, wheezing and diarrhea that continues during fasting. Stool electrolytes are measured in both.',
 ex:[{t:'table',title:'Stool studies',head:['Test','Patient A','Patient B'],rows:[['Stool sodium (mEq/L)','30','95'],['Stool potassium (mEq/L)','25','45'],['Stool osmolality (mOsm/kg)','290','290'],['Stool pH','5.2','7.0']]}],
 ask:'What is Patient A\'s stool osmotic gap, and what does it suggest?',
 c:[
  ['180 mOsm/kg, suggesting osmotic diarrhea from unabsorbed solutes', 'Correct. Osmotic gap = 290 − 2 × (Na + K). For A: 290 − 2 × (30 + 25) = 180 (>125, osmotic). For B: 290 − 2 × (95 + 45) = 10 (<50, secretory). Osmotic diarrhea (lactose intolerance, laxatives, malabsorption) stops with fasting; acidic stool pH suggests carbohydrate malabsorption. Secretory diarrhea (carcinoid, VIPoma, cholera) persists during fasting.'],
  ['235 mOsm/kg, suggesting inflammatory diarrhea', 'This subtracts Na + K once; the gap does not diagnose inflammation.'],
  ['55 mOsm/kg, suggesting secretory diarrhea', 'This uses Na + K without doubling.'],
  ['180 mOsm/kg, suggesting secretory diarrhea', 'A high gap points to osmotic diarrhea.'],
  ['10 mOsm/kg, suggesting secretory diarrhea', 'This is Patient B\'s gap.'],
  ['0 mOsm/kg, suggesting normal stool', 'The calculation is incorrect.']
 ], a:0,
 k:'Stool osmotic gap = 290 − 2(Na + K); >125 osmotic (stops with fasting, e.g., lactose intolerance), <50 secretory (persists with fasting, e.g., carcinoid, VIPoma, cholera).'
},
{
 id:'gi96', s:'Gastrointestinal', d:'Anatomy',
 q:'A 55-year-old man with alcohol-related cirrhosis is admitted after vomiting a large amount of bright red blood. He has ascites, a distended network of veins radiating from his umbilicus and enlarged internal hemorrhoids. After stabilization, endoscopy shows large varices in the distal esophagus. A shunt is later placed to lower portal pressure.',
 labs:[['Hemoglobin','7.8 g/dL'],['Platelets','68,000/mm³'],['Albumin','2.6 g/dL'],['INR','1.8']],
 ask:'The esophageal varices result from dilation of an anastomosis between which veins?',
 c:[
  ['Hepatic vein and inferior vena cava', 'This is the normal outflow of the liver.'],
  ['Superior mesenteric vein and inferior mesenteric vein', 'Both are portal tributaries.'],
  ['Splenic vein and left renal vein', 'This is a spontaneous splenorenal shunt, not esophageal varices.'],
  ['Superior rectal vein and middle/inferior rectal veins', 'This causes rectal varices.'],
  ['Left gastric vein (portal) and esophageal veins draining to the azygos (systemic)', 'Correct. Portal hypertension opens portosystemic anastomoses. Esophageal varices: left gastric ↔ esophageal (azygos). Caput medusae: paraumbilical ↔ small epigastric veins of the abdominal wall. Rectal varices: superior rectal (portal) ↔ middle and inferior rectal (systemic). A TIPS shunt connects the portal vein to the hepatic vein.'],
  ['Paraumbilical veins and superficial epigastric veins', 'This anastomosis causes caput medusae.']
 ], a:4,
 k:'Portosystemic anastomoses: esophageal varices (left gastric ↔ azygos), caput medusae (paraumbilical ↔ epigastric), rectal varices (superior ↔ middle/inferior rectal). TIPS: portal → hepatic vein.'
},
{
 id:'gp91', s:'General principles', d:'Microbiology',
 q:'In a virology lab, a student tests four viral samples for their ability to survive treatment with ether and detergent. Each sample is treated, then used to infect cultured cells. Infectivity is measured as plaque-forming units compared with untreated controls. The student also notes which viruses are spread mainly by the fecal-oral route.',
 ex:[{t:'bar',title:'Infectivity after ether/detergent treatment (% of control)',cats:['Virus 1','Virus 2','Virus 3','Virus 4'],series:[{name:'Remaining infectivity (%)',vals:[96,2,91,1]}],y:{label:'%',min:0,max:100}}],
 ask:'Viruses 2 and 4 lost infectivity most likely because they have which structure?',
 c:[
  ['A reverse transcriptase enzyme', 'This does not affect ether sensitivity.'],
  ['A segmented RNA genome', 'Segmentation affects reassortment, not ether sensitivity.'],
  ['An icosahedral symmetry', 'Both enveloped and naked viruses can be icosahedral.'],
  ['A double-stranded DNA genome', 'Genome type does not determine ether sensitivity.'],
  ['A protein capsid without an envelope', 'Naked capsid viruses resist ether (Viruses 1 and 3).'],
  ['A lipid envelope derived from host cell membranes', 'Correct. Enveloped viruses (e.g., herpesviruses, influenza, HIV) have a lipid bilayer from the host membrane that contains viral glycoproteins needed for attachment. Ether and detergents dissolve it, destroying infectivity. Naked (nonenveloped) viruses, such as norovirus, rotavirus, poliovirus, hepatitis A and adenovirus, resist ether, acid and drying, which helps fecal-oral spread.']
 ], a:5,
 k:'Enveloped viruses (host membrane lipid) are killed by ether/detergent, drying and acid; naked viruses resist them and spread fecal-orally (polio, HAV, noro, rota, adeno).'
},
{
 id:'gp92', s:'General principles', d:'Physiology',
 q:'A physiology class reviews four patients with swelling. Patient A has heart failure with leg edema and jugular venous distension. Patient B has nephrotic syndrome with an albumin of 1.6 g/dL. Patient C has a bee sting with local swelling and redness. Patient D had axillary lymph node removal for breast cancer and has a firm, swollen arm that does not pit.',
 ex:[{t:'table',title:'Starling forces',head:['Force','Effect on filtration'],rows:[['Capillary hydrostatic pressure (Pc)','Pushes fluid out'],['Interstitial hydrostatic pressure (Pi)','Pushes fluid in'],['Plasma oncotic pressure (πc)','Pulls fluid in'],['Interstitial oncotic pressure (πi)','Pulls fluid out'],['Capillary permeability (Kf)','Increases filtration']]}],
 ask:'Which change best explains Patient B\'s edema?',
 c:[
  ['Increased capillary hydrostatic pressure', 'This is Patient A.'],
  ['Decreased plasma oncotic pressure', 'Correct. Low albumin (nephrotic syndrome, liver failure, malnutrition) lowers plasma oncotic pressure, so less fluid returns to capillaries. Heart failure raises capillary hydrostatic pressure (Patient A). Inflammation and histamine raise capillary permeability (Patient C). Lymphatic obstruction causes lymphedema with high interstitial protein (Patient D).'],
  ['Lymphatic obstruction', 'This is Patient D.'],
  ['Increased capillary permeability', 'This is Patient C.'],
  ['Increased interstitial hydrostatic pressure', 'This would reduce filtration.'],
  ['Increased plasma oncotic pressure', 'This would reduce edema.']
 ], a:1,
 k:'Edema: ↑Pc (HF, venous obstruction), ↓πc (nephrotic, cirrhosis, malnutrition), ↑Kf (inflammation, burns, sepsis), lymphatic obstruction (lymphedema).'
},
{
 id:'gp93', s:'General principles', d:'Pharmacology',
 q:'A 28-year-old woman has dysuria and urinary frequency for 2 days. She is treated with a combination oral antibiotic. A week later she has a rash. Her physician notes the drug combination blocks two sequential steps in bacterial synthesis of a cofactor needed to make nucleotides; humans get this cofactor from the diet instead.',
 ex:[{t:'table',title:'Folate pathway',head:['Step','Enzyme','Drug'],rows:[['PABA → dihydropteroate','Dihydropteroate synthase','Drug 1'],['Dihydrofolate → tetrahydrofolate','Dihydrofolate reductase','Drug 2']]}],
 ask:'Which statement about this combination is most accurate?',
 c:[
  ['Drug 1 causes hypokalemia by acting as a diuretic', 'Trimethoprim causes hyperkalemia.'],
  ['Both drugs inhibit bacterial cell wall synthesis', 'These drugs act on folate synthesis.'],
  ['Drug 1 is a PABA analog that inhibits dihydropteroate synthase; Drug 2 inhibits bacterial dihydrofolate reductase', 'Correct. Trimethoprim-sulfamethoxazole blocks sequential steps of bacterial folate synthesis: sulfonamides (PABA analogs) inhibit dihydropteroate synthase; trimethoprim inhibits bacterial DHFR. Together they are bactericidal. Side effects: rashes (including Stevens-Johnson syndrome), hemolysis in G6PD deficiency, hyperkalemia (trimethoprim blocks ENaC), raised creatinine, kernicterus in newborns, and megaloblastic anemia.'],
  ['Both drugs inhibit DNA gyrase', 'This describes fluoroquinolones.'],
  ['Drug 1 inhibits human DHFR like methotrexate', 'Trimethoprim, not the sulfonamide, inhibits DHFR, and it targets the bacterial enzyme.'],
  ['Drug 2 binds the 30S ribosome', 'This describes aminoglycosides and tetracyclines.']
 ], a:2,
 k:'TMP-SMX: sulfonamide (PABA analog, dihydropteroate synthase) + trimethoprim (bacterial DHFR); SJS, G6PD hemolysis, hyperkalemia, kernicterus.'
},
{
 id:'gp94', s:'General principles', d:'Histology',
 q:'In a cell biology lab, investigators deprive cultured liver cells of amino acids and growth factors. Within hours, electron microscopy shows double-membrane vesicles engulfing mitochondria and parts of the cytoplasm, which later fuse with acid-filled organelles. Blocking the kinase mTOR in well-fed cells produces the same change. Cells with a mutation in a gene needed for these vesicles die more quickly when starved.',
 ask:'Which process are the investigators observing?',
 c:[
  ['Exocytosis of secretory granules', 'This releases material from the cell.'],
  ['Necrosis, with cell swelling and membrane rupture', 'Necrosis is not regulated this way.'],
  ['Autophagy, in which autophagosomes deliver cell contents to lysosomes for degradation', 'Correct. During nutrient deprivation, mTOR is inhibited, triggering autophagy: double-membrane autophagosomes (formed with proteins such as LC3 and Atg genes) engulf cytoplasm and organelles and fuse with lysosomes. Acid hydrolases break down contents, recycling nutrients. Autophagy also clears damaged organelles and is involved in neurodegenerative disease, aging and cancer.'],
  ['Proteasomal degradation of ubiquitinated proteins', 'Proteasomes degrade individual proteins, not organelles.'],
  ['Apoptosis, with caspase activation and DNA fragmentation', 'Apoptosis causes cell shrinkage and apoptotic bodies.'],
  ['Endocytosis of extracellular material', 'This takes in material from outside the cell.']
 ], a:2,
 k:'Autophagy: starvation/↓mTOR → double-membrane autophagosomes engulf cytoplasm/organelles → fuse with lysosomes → recycling.'
},
{
 id:'gp95', s:'General principles', d:'Pharmacology',
 q:'A 34-year-old woman is treated for bacterial vaginosis with an oral antibiotic. On the third day of treatment she drinks two glasses of wine at a wedding. Within 20 minutes she has facial flushing, a throbbing headache, nausea, vomiting and palpitations. Her heart rate is 118/min. She recovers over a few hours with supportive care. She also notes a metallic taste since starting the drug.',
 ask:'Which mechanism best explains her reaction?',
 c:[
  ['Inhibition of cytochrome P450 raising ethanol concentration', 'The key effect is acetaldehyde buildup.'],
  ['Serotonin excess from MAO inhibition', 'This occurs with linezolid and serotonergic drugs.'],
  ['Histamine release from mast cells', 'This explains red man syndrome with vancomycin.'],
  ['IgE-mediated allergy to the antibiotic', 'Symptoms were triggered by alcohol, not the drug alone.'],
  ['Inhibition of alcohol dehydrogenase, raising ethanol levels', 'This would prolong intoxication, not cause acetaldehyde symptoms; fomepizole acts this way.'],
  ['Inhibition of aldehyde dehydrogenase, causing acetaldehyde to build up', 'Correct. Metronidazole (used for bacterial vaginosis, trichomoniasis, Giardia, amoebae, C. difficile and anaerobes) can cause a disulfiram-like reaction with alcohol. Blocking aldehyde dehydrogenase leads to acetaldehyde buildup, causing flushing, headache, nausea, vomiting and tachycardia. Patients should avoid alcohol during treatment and for a few days afterward. Other drugs with this effect include some cephalosporins and procarbazine.']
 ], a:5,
 k:'Metronidazole + alcohol → disulfiram-like reaction (ALDH inhibition → acetaldehyde): flushing, headache, nausea, tachycardia; metallic taste. Also some cephalosporins, procarbazine.'
},
{
 id:'gp96', s:'General principles', d:'Pathology',
 q:'In an inflammation experiment, investigators inject a small amount of bacterial product into the skin of a volunteer\'s forearm and observe the area under a microscope over 6 hours. First there is a brief blanching, then redness and warmth, then swelling. Fluid collected from the swollen area has a high protein content and specific gravity above 1.020. Neutrophils are seen rolling along and then sticking to the walls of small veins.',
 ask:'Which change is the main cause of the swelling?',
 c:[
  ['Lymphatic obstruction', 'This causes lymphedema, not acute swelling with exudate.'],
  ['Arteriolar vasoconstriction', 'This is brief and causes blanching, not swelling.'],
  ['Increased hydrostatic pressure from venous obstruction', 'This causes a low-protein transudate.'],
  ['Decreased plasma oncotic pressure from low albumin', 'This also causes transudate.'],
  ['Collagen deposition by fibroblasts', 'This happens in healing, not the early phase.'],
  ['Increased permeability of postcapillary venules from endothelial cell contraction', 'Correct. Acute inflammation begins with brief vasoconstriction, then arteriolar vasodilation (redness, warmth, from histamine, prostaglandins, NO), then increased vascular permeability in postcapillary venules. Histamine, bradykinin and leukotrienes cause endothelial contraction and gaps, letting protein-rich fluid (exudate) leak out, causing swelling. Stasis then allows leukocyte margination, rolling (selectins), adhesion (integrins) and transmigration (PECAM-1).']
 ], a:5,
 k:'Acute inflammation: brief vasoconstriction → vasodilation (rubor, calor) → ↑permeability of postcapillary venules (exudate, tumor) → leukocyte rolling, adhesion, transmigration.'
},
{
 id:'gp97', s:'General principles', d:'Microbiology',
 q:'A 19-year-old college student had gonorrhea 1 year ago and was treated. He now has urethral discharge again and a Gram stain shows gram-negative diplococci within neutrophils. He asks why his body did not make him immune and why there is no vaccine. A microbiology instructor uses his case and that of a traveler with relapsing fevers every few days to discuss the same strategy used by some pathogens.',
 ask:'Which mechanism best explains repeated infection in both cases?',
 c:[
  ['IgA protease cleaving mucosal antibodies', 'This aids colonization but does not explain repeated infection.'],
  ['Intracellular survival in macrophages', 'This is typical of Listeria and Mycobacterium.'],
  ['Antigenic variation of surface proteins (pili or outer proteins) that lets the organism escape existing antibodies', 'Correct. Neisseria gonorrhoeae changes the sequence of its pilin and Opa proteins through gene recombination, so antibodies from past infection do not protect, and no vaccine works. Borrelia recurrentis (relapsing fever) changes its surface lipoproteins, causing repeated fevers. Other examples: trypanosomes (VSG) and influenza (drift and shift).'],
  ['Latency in sensory ganglia', 'This describes herpesviruses.'],
  ['Superantigen release that kills T cells', 'Superantigens cause toxic shock, not repeat infection.'],
  ['A polysaccharide capsule that blocks phagocytosis', 'Gonococci lack a true polysaccharide capsule.']
 ], a:2,
 k:'Antigenic variation: N. gonorrhoeae (pilin, Opa), Borrelia recurrentis (relapsing fever), trypanosomes (VSG), influenza → repeat infection, no vaccine.'
},
{
 id:'gp98', s:'General principles', d:'Pharmacology',
 q:'A 37-year-old man with active pulmonary tuberculosis begins four-drug therapy. Two weeks later he calls because his urine, sweat and tears are orange-red. He wears contact lenses, which are now stained. He takes methadone daily for opioid use disorder. He reports new yawning, runny nose and muscle aches.',
 ask:'Which effect of the drug that colors his body fluids best explains his new symptoms?',
 c:[
  ['It causes optic neuritis with red-green color blindness', 'This is ethambutol.'],
  ['It inhibits cytochrome P450 enzymes, raising methadone levels', 'Rifampin induces rather than inhibits CYP450.'],
  ['It strongly induces cytochrome P450 enzymes, increasing methadone metabolism and causing withdrawal', 'Correct. Rifampin inhibits bacterial DNA-dependent RNA polymerase and colors body fluids orange-red. It is a potent CYP450 inducer, lowering levels of many drugs (methadone, warfarin, oral contraceptives, antiretrovirals, azoles), which can cause opioid withdrawal or treatment failure. Other first-line TB drug effects: isoniazid (neuropathy, hepatitis; give B6), pyrazinamide (hyperuricemia, hepatitis), ethambutol (optic neuritis, red-green color loss).'],
  ['It raises uric acid, causing joint pain', 'This is pyrazinamide.'],
  ['It causes vitamin B6 deficiency, leading to neuropathy', 'This is isoniazid.'],
  ['It inhibits mycolic acid synthesis', 'This is the mechanism of isoniazid.']
 ], a:2,
 k:'Rifampin: inhibits bacterial RNA polymerase; orange body fluids; strong CYP450 inducer (↓methadone, warfarin, OCPs). INH: neuropathy (B6). PZA: hyperuricemia. Ethambutol: optic neuritis.'
},
{
 id:'gp99', s:'General principles', d:'Histology',
 q:'A 4-month-old boy has severe hypotonia, seizures and poor feeding since birth. He has a high forehead, a flat face, a large anterior fontanelle, an enlarged liver and stippled calcifications of the patellae on x-ray. Blood testing shows a buildup of very-long-chain fatty acids. Liver biopsy electron microscopy shows that one type of single-membrane organelle containing catalase is absent.',
 ask:'Which function of the missing organelle is most impaired?',
 c:[
  ['Addition of mannose-6-phosphate in the Golgi', 'This defect causes I-cell disease.'],
  ['β-oxidation of very-long-chain fatty acids and synthesis of plasmalogens', 'Correct. Peroxisomes do β-oxidation of very-long-chain and branched fatty acids, α-oxidation of phytanic acid, plasmalogen synthesis (important for myelin) and hydrogen peroxide breakdown by catalase. Zellweger syndrome (PEX gene mutations, peroxisome biogenesis failure) causes hypotonia, seizures, liver dysfunction, craniofacial features and early death. Adrenoleukodystrophy (X-linked) and Refsum disease are other peroxisomal disorders.'],
  ['Mitochondrial β-oxidation of medium-chain fatty acids', 'MCAD deficiency causes fasting hypoketotic hypoglycemia.'],
  ['Lysosomal breakdown of sphingolipids', 'This is affected in lysosomal storage disease.'],
  ['Protein N-glycosylation in the rough ER', 'This is a different organelle.'],
  ['Degradation of ubiquitinated proteins', 'This is done by proteasomes.']
 ], a:1,
 k:'Peroxisome: VLCFA and branched FA oxidation, plasmalogen synthesis, catalase. Zellweger (PEX), X-linked adrenoleukodystrophy, Refsum disease.'
},
{
 id:'gp100', s:'General principles', d:'Biochemistry',
 q:'A 70-year-old man has been in the ICU for 3 weeks with sepsis and has lost much of his muscle mass. A muscle biopsy for research shows smaller muscle fibers without necrosis. The investigators measure markers of protein breakdown in the muscle and find increased levels of ubiquitin-ligase enzymes and of proteins tagged with ubiquitin chains. Treating cultured muscle cells with a drug that blocks a large cytoplasmic protease complex prevents the loss of muscle proteins.',
 ask:'Which mechanism is most responsible for the decrease in fiber size?',
 c:[
  ['Increased mTOR signaling', 'mTOR promotes growth and protein synthesis.'],
  ['Coagulative necrosis', 'There is no necrosis.'],
  ['Decreased hyperplasia of satellite cells', 'Atrophy is mainly protein loss.'],
  ['Ubiquitin-proteasome degradation of muscle proteins', 'Correct. Atrophy is a decrease in cell size from loss of structural proteins and organelles. In disuse, denervation, cachexia and sepsis, cytokines (TNF, IL-6) and glucocorticoids activate ubiquitin ligases (e.g., atrogin-1, MuRF1) that tag proteins for degradation by the 26S proteasome; autophagy also contributes. Bortezomib is a proteasome inhibitor used in multiple myeloma.'],
  ['Replacement of muscle by fat (metaplasia)', 'Metaplasia is a change from one cell type to another.'],
  ['Apoptosis of muscle fibers', 'Fibers are smaller, not lost.']
 ], a:3,
 k:'Atrophy: ↓cell size via ubiquitin-proteasome degradation (atrogin-1, MuRF1) and autophagy; triggered by disuse, denervation, cachexia, glucocorticoids.'
},
{
 id:'gp101', s:'General principles', d:'Physiology',
 q:'A 25-year-old man is brought in after a motorcycle crash with a femur fracture and abdominal injury. On arrival his pulse is 128/min, blood pressure 88/60 mm Hg, respiratory rate 28/min, and he is anxious and confused. His skin is cool and clammy with slow capillary refill. Urine output via catheter is 10 mL in the first hour. FAST exam shows free fluid in the abdomen.',
 ex:[{t:'table',title:'Hemodynamic pattern',head:['Measure','Change'],rows:[['Cardiac output','↓'],['Systemic vascular resistance','↑'],['Pulmonary capillary wedge pressure','↓'],['Mixed venous O2 saturation','↓']]}],
 labs:[['Hemoglobin','9.8 g/dL'],['Lactate','5.4 mmol/L'],['Arterial pH','7.28'],['Bicarbonate','16 mEq/L']],
 ask:'Which compensatory response best explains his cool, clammy skin?',
 c:[
  ['Histamine release causing capillary leak', 'This is anaphylactic shock with flushing.'],
  ['Increased parasympathetic tone', 'Parasympathetic activity falls in shock.'],
  ['Vasodilation from inflammatory cytokines', 'This occurs in distributive (septic) shock, with warm skin.'],
  ['Loss of sympathetic tone from spinal cord injury', 'Neurogenic shock causes bradycardia and warm skin.'],
  ['Baroreceptor-mediated sympathetic activation causing cutaneous vasoconstriction and sweating', 'Correct. Hemorrhagic (hypovolemic) shock: low preload → low cardiac output and PCWP; baroreceptors trigger sympathetic outflow, raising heart rate, contractility and SVR, constricting skin vessels (cool, pale) and causing sweating (sympathetic cholinergic). Poor tissue perfusion causes lactic acidosis and low urine output. Distributive (septic) shock has low SVR and warm skin; cardiogenic shock has high PCWP.'],
  ['Failure of the left ventricle with high filling pressure', 'This is cardiogenic shock; his PCWP is low.']
 ], a:4,
 k:'Hypovolemic shock: ↓CO, ↓PCWP, ↑SVR (sympathetic vasoconstriction → cold, clammy skin), lactic acidosis. Septic: ↓SVR, warm. Cardiogenic: ↑PCWP. Neurogenic: bradycardia, warm.'
},
{
 id:'gp102', s:'General principles', d:'Pharmacology',
 q:'A 52-year-old man undergoing chemotherapy for acute myeloid leukemia has persistent fevers despite broad-spectrum antibiotics while his neutrophil count is very low. CT of the chest shows nodules with a surrounding halo. Bronchoscopy samples grow a mold. He is started on an intravenous antifungal that binds a sterol in fungal cell membranes. During the infusion he has fever, chills and rigors. A week later his creatinine has risen.',
 labs:[['Creatinine','2.1 mg/dL (baseline 0.9)'],['Potassium','2.9 mEq/L'],['Magnesium','1.3 mg/dL'],['Neutrophils','80/mm³']],
 ask:'Which mechanism best explains this drug\'s antifungal effect?',
 c:[
  ['It binds ergosterol and forms pores in the fungal membrane, causing leakage of ions', 'Correct. Amphotericin B is a polyene that binds ergosterol, forming membrane pores. It is used for serious systemic fungal infections (Aspergillus, Mucor, Cryptococcus, endemic fungi). It also binds cholesterol in human cells, causing nephrotoxicity (with potassium and magnesium wasting), infusion reactions (fever, rigors), anemia and arrhythmias. Saline loading and lipid formulations reduce kidney toxicity.'],
  ['It is converted to 5-fluorouracil and blocks DNA synthesis', 'This describes flucytosine.'],
  ['It inhibits ergosterol synthesis by blocking 14α-demethylase', 'This is the mechanism of azoles.'],
  ['It disrupts microtubules in dividing fungi', 'This is griseofulvin.'],
  ['It inhibits squalene epoxidase', 'This is terbinafine.'],
  ['It inhibits β-glucan synthesis in the cell wall', 'This is the mechanism of echinocandins (caspofungin).']
 ], a:0,
 k:'Amphotericin B: binds ergosterol → pores; nephrotoxicity (↓K, ↓Mg), infusion reactions, anemia; saline loading, lipid forms reduce toxicity.'
}
);

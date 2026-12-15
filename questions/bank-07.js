// Question bank, batch 07. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc58', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 4-month-old boy, the first child of unrelated parents, is brought for poor feeding, recurrent vomiting, loose stools and failure to gain weight; he has gained only 600 g since birth and has fallen from the 50th to below the third percentile. His mother reports that his urine and his skin have a distinctive odor she describes as boiled cabbage. Examination shows an irritable, wasted infant with icteric sclerae, a firm liver palpable 5 cm below the costal margin, a spleen tip palpable, mild ascites, and visible widening and swelling of both wrists and ankles with palpable costochondral beading. There is no coarse facial appearance and no corneal clouding. Radiographs of the wrists show cupping, fraying and widening of the metaphyses with generalized osteopenia, diagnostic of rickets, despite documented intake of 400 units of vitamin D daily from birth and a normal 25-hydroxyvitamin D concentration. Laboratory studies show a conjugated hyperbilirubinemia, markedly elevated transaminases, a low albumin and an international normalized ratio of 2.4 that does not correct with vitamin K, together with glycosuria in the presence of normal blood glucose, generalized aminoaciduria, phosphaturia with hypophosphatemia, a normal anion gap metabolic acidosis with an alkaline urine pH, and a markedly raised alpha-fetoprotein. Plasma amino acids show elevated tyrosine and methionine, and urine organic acid analysis shows a compound that also inhibits porphobilinogen synthase, with a raised urinary delta-aminolevulinic acid.',
 labs:[['Total bilirubin','5.8 mg/dL (direct 4.1)'],['International normalized ratio','2.4, vitamin K unresponsive'],['Alpha-fetoprotein','68,000 ng/mL'],['Phosphate','1.8 mg/dL'],['25-hydroxyvitamin D','Normal'],['Urine glucose','Positive with normal blood glucose'],['Urine amino acids','Generalized aminoaciduria'],['Plasma tyrosine','780 µmol/L'],['Urine succinylacetone','Markedly elevated'],['Urine delta-aminolevulinic acid','Elevated']],
 ask:'Deficiency of which enzyme best explains these findings?',
 c:[
  ['Galactose-1-phosphate uridyltransferase', 'Galactosemia causes liver failure and cataracts after milk feeds, with no high tyrosine or succinylacetone.'],
  ['Branched-chain α-ketoacid dehydrogenase', 'Maple syrup urine disease causes sweet-smelling urine and neurologic signs.'],
  ['Cystathionine β-synthase', 'Homocystinuria causes lens dislocation and thrombosis.'],
  ['Homogentisate oxidase', 'Alkaptonuria causes dark urine and ochronosis, not infantile liver failure.'],
  ['Phenylalanine hydroxylase', 'PKU causes musty odor, intellectual disability and fair skin, not liver failure.'],
  ['Fumarylacetoacetate hydrolase, the last step of tyrosine breakdown', 'Correct. Tyrosinemia type I: fumarylacetoacetate hydrolase deficiency builds up fumarylacetoacetate and succinylacetone, which damage liver and proximal tubule (Fanconi syndrome → hypophosphatemic rickets, glycosuria). Cabbage-like odor, liver failure and high risk of hepatocellular carcinoma. Treat with nitisinone (blocks an earlier step, 4-hydroxyphenylpyruvate dioxygenase) and a low tyrosine/phenylalanine diet.']
 ], a:5,
 k:'Tyrosinemia type I: fumarylacetoacetate hydrolase deficiency → succinylacetone; liver failure, Fanconi syndrome/rickets, cabbage odor, HCC risk; nitisinone.'
},
{
 id:'bc59', s:'Biochem & genetics', d:'Biochemistry',
 q:'Researchers study the regulation of a gene that encodes a cell-cycle protein in cultured human cells. They introduce a short, 22-nucleotide double-stranded RNA molecule that is processed in the cytoplasm; one strand is loaded into an Argonaute-containing protein complex. This strand pairs imperfectly with a sequence in the 3′ untranslated region of the target mRNA. Over the next 48 hours, the amount of target protein falls by 70%, while the amount of target mRNA falls by only 20%. Transcription of the target gene, measured by nuclear run-on assays, does not change. When the researchers mutate the 3′ untranslated region binding site, the protein level no longer falls. A second experiment uses a perfectly complementary 21-nucleotide RNA directed at the coding region, which causes rapid cleavage and destruction of the target mRNA.',
 ask:'Which statement best explains the effect of the 22-nucleotide RNA in the first experiment?',
 c:[
  ['It acts as a microRNA: loaded into the RNA-induced silencing complex (RISC), it binds the 3′ UTR with imperfect pairing and mainly represses translation and destabilizes the mRNA, without changing transcription', 'Correct. MicroRNAs are made as hairpin precursors, trimmed by Drosha in the nucleus and Dicer in the cytoplasm, then loaded into RISC with Argonaute. Imperfect pairing with the 3′ UTR (seed region) blocks translation and promotes mRNA decay; one microRNA can regulate many genes, and abnormal microRNA expression contributes to cancer. Small interfering RNAs (siRNAs) pair perfectly with their target and direct Argonaute to cleave it, the basis of drugs such as inclisiran and patisiran.'],
  ['It acts as an antisense oligonucleotide that recruits RNase H to cut the mRNA completely', 'RNase H-mediated cleavage would destroy most of the mRNA, but mRNA fell only 20%.'],
  ['It triggers nonsense-mediated decay by creating a premature stop codon', 'No mutation was introduced into the coding sequence.'],
  ['It causes alternative splicing that removes an exon', 'Binding to the 3′ UTR in the cytoplasm does not change splicing.'],
  ['It inhibits the ribosome globally, lowering all protein synthesis', 'The effect depended on a specific binding site in the target mRNA.'],
  ['It binds the gene promoter and blocks RNA polymerase II', 'Transcription did not change.'],
  ['It methylates CpG islands in the promoter, silencing transcription', 'Methylation would reduce transcription, which was unchanged.']
 ], a:0,
 k:'MicroRNA: Drosha/Dicer processing → RISC (Argonaute); imperfect 3′ UTR pairing → translational repression and mRNA decay; siRNA: perfect pairing → cleavage (inclisiran, patisiran).'
},
{
 id:'bc60', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 7-year-old girl of Nigerian descent is brought by her parents because she blisters after brief sun exposure and because of poor vision. Since infancy she has burned severely after 15 to 20 minutes outdoors even in overcast weather, with blistering and subsequent peeling but never any tanning, and she has had two episodes requiring treatment for extensive sunburn. Her skin is uniformly milk-white, her hair is white with a faint yellow tinge, and her irides are a translucent light blue-grey that transilluminate brightly on slit-lamp examination, all strikingly different from her parents and her 10-year-old brother, who have deeply pigmented skin, dark brown hair and dark brown eyes. Her parents are first cousins. Ophthalmologic examination shows a visual acuity of 20/200 bilaterally, continuous horizontal pendular nystagmus, marked foveal hypoplasia on optical coherence tomography, iris transillumination defects and a hypopigmented fundus with clearly visible choroidal vessels; visual evoked potentials show excessive decussation of optic fibers at the chiasm. Her growth, hearing, bleeding history, immune function, neurologic development, blood pressure and renal function are all normal, and she has no recurrent infections, no easy bruising and no silvery hair sheen. A 4-mm punch biopsy of sun-protected skin shows a normal number and distribution of dendritic melanocytes along the basal layer by Melan-A and S100 immunostaining, but electron microscopy shows stage I and II melanosomes only, with no mature pigmented melanosomes and no melanin on Fontana-Masson staining.',
 labs:[['Skin phenotype','Uniform milk-white, never tans'],['Hair','White with yellow tinge'],['Iris transillumination','Marked'],['Visual acuity','20/200 bilaterally'],['Nystagmus','Horizontal pendular'],['Foveal development','Hypoplastic'],['Melanocyte number on biopsy','Normal'],['Melanosome stage','I and II only'],['Fontana-Masson stain','No melanin'],['Parental relationship','First cousins']],
 ask:'Deficiency of which enzyme or process is most likely?',
 c:[
  ['Phenylalanine hydroxylase', 'PKU causes light skin plus intellectual disability and a musty odor.'],
  ['Tyrosine hydroxylase, which converts tyrosine to DOPA in neurons', 'This deficiency causes a movement disorder from low dopamine, not albinism.'],
  ['Autoimmune destruction of melanocytes', 'This is vitiligo; melanocytes would be absent.'],
  ['Dopamine β-hydroxylase', 'This causes orthostatic hypotension from low norepinephrine.'],
  ['Tyrosinase, which converts tyrosine to DOPA and melanin in melanocytes', 'Correct. Oculocutaneous albinism (usually autosomal recessive) results from loss of tyrosinase activity (or defective tyrosine transport). Melanocytes are present but make no melanin, causing pale skin, white hair, nystagmus, poor vision and high risk of skin cancers. Catecholamine synthesis uses tyrosine hydroxylase in neurons and the adrenal medulla, so it is unaffected.'],
  ['Failure of neural crest cells to migrate to the skin', 'Melanocytes are present on biopsy.']
 ], a:4,
 k:'Albinism: tyrosinase deficiency → no melanin with normal melanocyte numbers; nystagmus, skin cancer risk. Tyrosine hydroxylase (catecholamines) is a separate enzyme.'
},
{
 id:'bc61', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 7-month-old girl of Ashkenazi Jewish descent is brought for evaluation of feeding difficulty, abdominal distension and loss of skills. Her early development was normal: she smiled socially at 6 weeks, cooed at 3 months and rolled from front to back at 4 months. From about 5 months she has regressed, and she no longer holds her head up, no longer rolls, no longer reaches for objects and has lost her social smile. She takes 45 minutes to feed, coughs during feeds and has gained no weight in 2 months. Her parents are second cousins. Examination shows a wasted infant with a weight below the third percentile and a grossly distended abdomen; the liver is palpable 7 cm and the spleen 9 cm below the costal margins, both firm. Tone is markedly reduced with head lag, deep tendon reflexes are diminished throughout, and there is no organomegaly-independent ascites. Funduscopy shows a bright cherry-red spot at each macula surrounded by a pale halo of retinal opacification. There is no coarsening of the facial features, no corneal clouding, no dysostosis multiplex on skeletal survey and no gingival hypertrophy. Chest radiography shows a diffuse reticulonodular interstitial pattern. Laboratory studies show a mild anemia and thrombocytopenia, a cholesterol of 268 mg/dL and transaminases twice the upper limit of normal. Bone marrow aspirate shows numerous large macrophages with abundant uniformly vacuolated, foamy cytoplasm rather than a wrinkled crumpled-tissue-paper appearance, and these cells stain with oil red O.',
 labs:[['Age at regression','5 months'],['Liver below costal margin','7 cm'],['Spleen below costal margin','9 cm'],['Macula','Cherry-red spot, bilateral'],['Corneal clouding','Absent'],['Skeletal survey','Normal'],['Chest radiograph','Reticulonodular interstitial pattern'],['Total cholesterol','268 mg/dL'],['Bone marrow','Foamy vacuolated macrophages'],['Oil red O stain','Positive']],
 ask:'Accumulation of which lipid best explains her disease?',
 c:[
  ['Sphingomyelin, from deficiency of sphingomyelinase', 'Correct. Niemann-Pick disease type A (autosomal recessive, Ashkenazi Jewish) is sphingomyelinase deficiency. Sphingomyelin builds up in lysosomes, causing foam cells, progressive neurodegeneration, hepatosplenomegaly and a cherry-red spot; death usually occurs in early childhood. Tay-Sachs also has a cherry-red spot but no hepatosplenomegaly and has increased startle.'],
  ['Galactocerebroside, from galactocerebrosidase deficiency', 'Krabbe disease has globoid cells and peripheral neuropathy.'],
  ['Ceramide trihexoside, from α-galactosidase A deficiency', 'Fabry disease is X-linked with neuropathic pain and angiokeratomas.'],
  ['GM2 ganglioside, from hexosaminidase A deficiency', 'Tay-Sachs has no hepatosplenomegaly.'],
  ['Glucocerebroside, from glucocerebrosidase deficiency', 'Gaucher disease has "crumpled tissue paper" macrophages and usually no cherry-red spot.'],
  ['Cerebroside sulfate, from arylsulfatase A deficiency', 'Metachromatic leukodystrophy causes demyelination.']
 ], a:0,
 k:'Niemann-Pick: sphingomyelinase deficiency → sphingomyelin, foam cells, hepatosplenomegaly, cherry-red spot, neurodegeneration; Ashkenazi Jewish; AR.'
},
{
 id:'bc62', s:'Biochem & genetics', d:'Genetics',
 q:'A 3-year-old boy whose parents emigrated from Calabria in southern Italy has required red cell transfusion every 4 weeks since the age of 11 months. His hemoglobin before transfusion is typically 6.5 g/dL. Examination shows frontal bossing with prominent malar eminences and maxillary overgrowth producing a chipmunk facies, growth along the third percentile, pallor, mild scleral icterus and a spleen palpable 8 cm below the left costal margin. Skull radiography shows widening of the diploic space with a hair-on-end trabecular pattern, and there is generalized expansion of the medullary cavities of the long bones with cortical thinning. Hemoglobin electrophoresis performed before his first transfusion showed 96% hemoglobin F and 4% hemoglobin A2, with hemoglobin A entirely absent. Both parents have a mild microcytic hypochromic anemia with a hemoglobin A2 of 4.8%. Sequencing of the beta-globin gene identifies a homozygous single base substitution changing G to A at the first nucleotide of the first intron, precisely at the junction between exon 1 and intron 1, altering the invariant dinucleotide at the 5-prime end of the intron; no change is found in the promoter, the polyadenylation signal, the coding sequence or the 3-prime acceptor site. Reverse transcription polymerase chain reaction on erythroid precursor RNA shows a marked reduction of correctly processed transcript and the presence of abnormally long transcripts that, on sequencing, retain intron 1 sequence contiguous with exon 1 and contain a premature in-frame stop codon.',
 labs:[['Pre-transfusion hemoglobin','6.5 g/dL'],['Hemoglobin F','96%'],['Hemoglobin A2','4%'],['Hemoglobin A','Absent'],['Parental hemoglobin A2','4.8% each'],['Mutation position','First nucleotide of intron 1'],['Coding sequence','Normal'],['RT-PCR','Abnormally long transcripts'],['Transcript content','Intron 1 retained'],['Skull radiograph','Hair-on-end pattern']],
 ask:'Which mechanism best explains the lack of β-globin protein?',
 c:[
  ['The mutation creates a nonsense codon in exon 1', 'The change is in the intron, not an exon codon.'],
  ['The mutation destroys the GT splice donor site, so intron sequences are kept in the mRNA', 'Correct. Introns begin with GT (GU in RNA) and end with AG. A splice-site mutation prevents the spliceosome (snRNPs) from removing the intron. The mature mRNA keeps intron sequence, often adding a premature stop codon and giving no functional protein. Splice mutations are a common cause of β0-thalassemia major; other examples include some cases of Gaucher disease and familial dysautonomia.'],
  ['The mutation blocks the poly-A tail', 'Poly-A signal mutations are rarer and do not lengthen transcripts.'],
  ['The mutation deletes the whole β-globin gene', 'Only one base was changed.'],
  ['The mutation silences the gene by promoter methylation', 'The mutation is at the exon-intron junction.'],
  ['The mutation replaces glutamate with valine', 'This is the sickle cell mutation, a missense change.']
 ], a:1,
 k:'Splice-site mutation (GT…AG intron borders) → intron retained in mRNA → abnormal or absent protein; β-thalassemia, some Gaucher cases.'
},
{
 id:'bc63', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 17-year-old boy has had episodes since the age of 6 of excruciating burning pain beginning in the palms and soles and radiating proximally, lasting minutes to several days, triggered reliably by exercise, fever, hot weather and emotional stress, and poorly relieved by nonsteroidal anti-inflammatory drugs; he was told for years that the pain was growing pains or attention-seeking. He sweats almost not at all, even during exertion in hot weather, and becomes flushed and overheated with exercise. He has episodic crampy abdominal pain with diarrhea after meals and has been labelled as having irritable bowel syndrome. Examination shows clusters of 1 to 3 mm dark red, non-blanching papules with a slightly hyperkeratotic surface distributed over the lower abdomen, the periumbilical skin, the buttocks, the groin and the upper thighs in a bathing-trunk distribution, and slit-lamp examination shows bilateral fine, cream-coloured, whorled opacities in the corneal epithelium radiating from a central point, together with tortuous conjunctival and retinal vessels. His maternal uncle began hemodialysis at 40, had a stroke at 45 and died at 52; his mother has mild proteinuria and isolated corneal whorls. Urinalysis shows 2+ protein with oval fat bodies and no red cell casts; the protein-to-creatinine ratio is 1.8 g/g and the estimated glomerular filtration rate is 74 mL/min/1.73 m². Echocardiography shows concentric left ventricular hypertrophy with a wall thickness of 14 mm. Leukocyte enzyme assay shows 2% of mean normal activity.',
 labs:[['Urine protein-to-creatinine ratio','1.8 g/g'],['Estimated glomerular filtration rate','74 mL/min/1.73 m²'],['Urine sediment','Oval fat bodies'],['Left ventricular wall thickness','14 mm'],['Cornea','Whorled epithelial opacities'],['Sweating','Markedly reduced'],['Skin lesions','Angiokeratomas, bathing-trunk distribution'],['Leukocyte enzyme activity','2% of normal'],['Maternal uncle','Dialysis at 40, stroke at 45'],['Mother','Proteinuria and corneal whorls']],
 ask:'Which substance accumulates in his tissues?',
 c:[
  ['Galactocerebroside', 'Krabbe disease causes infantile neurodegeneration.'],
  ['Glucocerebroside', 'Gaucher disease causes hepatosplenomegaly and bone crises.'],
  ['GM2 ganglioside', 'Tay-Sachs causes infantile neurodegeneration.'],
  ['Ceramide trihexoside (globotriaosylceramide)', 'Correct. Fabry disease is X-linked recessive α-galactosidase A deficiency. Globotriaosylceramide builds up in vascular endothelium, kidney, heart and nerves. Early: neuropathic pain in hands and feet, angiokeratomas, hypohidrosis, corneal opacities. Later: proteinuria and kidney failure, cardiomyopathy, strokes. Treat with enzyme replacement or migalastat.'],
  ['Sphingomyelin', 'Niemann-Pick causes neurodegeneration and hepatosplenomegaly in infancy.'],
  ['Dermatan and heparan sulfate', 'This is a mucopolysaccharidosis (Hunter or Hurler).']
 ], a:3,
 k:'Fabry: X-linked α-galactosidase A deficiency → globotriaosylceramide; neuropathic pain, angiokeratomas, hypohidrosis, corneal whorls, kidney failure, cardiomyopathy, stroke.'
},
{
 id:'bc64', s:'Biochem & genetics', d:'Genetics',
 q:'A 2-year-old girl has a white pupillary reflex in the right eye noticed in a family photo. Exam shows a white retinal mass in each eye. Her father had an eye removed for a tumor at age 1, and he later developed a bone tumor in his leg as a teenager. Genetic testing of the girl\'s blood shows one inactivating mutation in a gene on chromosome 13. Tumor tissue shows that the remaining normal copy of the gene has been lost in tumor cells only.',
 ask:'Which concept best explains tumor formation in this girl?',
 c:[
  ['Genomic imprinting silencing the maternal copy', 'Imprinting is not the mechanism here.'],
  ['Gene amplification raising protein levels', 'This describes oncogenes such as MYCN.'],
  ['Loss of heterozygosity: a second hit inactivates the remaining normal allele of a tumor suppressor gene', 'Correct. Retinoblastoma follows the two-hit hypothesis. In familial cases, every cell inherits one mutant RB1 allele (germline), and a single somatic event (deletion, mutation, mitotic recombination) knocking out the normal allele causes a tumor. This is loss of heterozygosity. Hereditary cases are often bilateral, appear early and carry risk of osteosarcoma. RB protein normally holds E2F and blocks the G1→S transition.'],
  ['A dominant-negative protein blocking the normal protein', 'Loss of the remaining normal allele, not interference, is shown.'],
  ['Activation of one copy of a proto-oncogene by a point mutation', 'Oncogenes need only one activating hit; RB1 is a tumor suppressor.'],
  ['Anticipation from trinucleotide repeat expansion', 'This is seen in repeat disorders like Huntington disease.']
 ], a:2,
 k:'Loss of heterozygosity: inherited mutant tumor suppressor + somatic loss of normal allele (two-hit). Hereditary RB: bilateral, early, osteosarcoma risk.'
},
{
 id:'bs59', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A county health department reviews its programs for heart disease. Program 1 offers free community exercise classes and smoking cessation support to all adults. Program 2 offers free blood pressure and cholesterol screening at pharmacies to adults over 40 with no symptoms. Program 3 enrolls people who already had a heart attack in cardiac rehabilitation to lower the chance of disability and another event. A new proposal would add aspirin for people with a diagnosed but symptom-free carotid plaque.',
 ex:[{t:'table',title:'County programs',head:['Program','Who it targets','Main goal'],rows:[['1','All adults','Stop disease from starting'],['2','Adults >40, no symptoms','Find disease early'],['3','Adults after heart attack','Limit disability, prevent recurrence']]}],
 ask:'Which program is an example of secondary prevention?',
 c:[
  ['All three are secondary prevention because they target heart disease', 'Each program acts at a different stage.'],
  ['Program 2, because screening finds risk factors or disease before symptoms so it can be treated early', 'Correct. Primary prevention stops disease before it occurs (exercise, smoking cessation, vaccines). Secondary prevention finds and treats disease early, before symptoms (screening for hypertension, Pap smears, mammograms). Tertiary prevention limits damage and disability after disease is established (cardiac rehab, diabetic foot care). Quaternary prevention protects patients from overmedicalization.'],
  ['Program 3, because it prevents a second heart attack', 'Rehab after an event to reduce disability is tertiary prevention.'],
  ['Program 3, because patients are screened for depression in rehab', 'The program\'s main goal is limiting disability after disease.'],
  ['Program 1, because classes are offered to people at risk', 'Programs for the general population before disease are primary.'],
  ['Program 1, because exercise lowers blood pressure', 'This prevents disease from starting: primary prevention.']
 ], a:1,
 k:'Prevention levels: primary = prevent onset; secondary = screen/detect early, before symptoms; tertiary = reduce disability after disease; quaternary = avoid overmedicalization.'
},
{
 id:'bs60', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 45-year-old man visits his primary care physician with a 6-month history of mild, intermittent low back pain without red flags. He has seen several websites and asks for an MRI of his spine, a full-body CT scan "to check for cancer," and a long list of blood tests. His exam is normal. The physician explains that these tests are unlikely to help, could find harmless abnormalities that lead to more tests and procedures, and could expose him to radiation. She recommends staying active and physical therapy.',
 ask:'The physician\'s approach is best described as which type of prevention?',
 c:[
  ['Defensive medicine, ordering tests to avoid lawsuits', 'She is doing the opposite.'],
  ['Paternalism, overriding a competent patient\'s wishes', 'She explains her reasoning; avoiding low-value care is not paternalism.'],
  ['Secondary prevention, detecting disease early', 'Screening tests would be secondary prevention; here she avoids them.'],
  ['Tertiary prevention, reducing disability from established disease', 'Physical therapy has a tertiary element, but avoiding unneeded tests is quaternary.'],
  ['Primary prevention, preventing back pain from starting', 'He already has back pain.'],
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
  ['The result should be accepted as the null hypothesis', 'A p-value under 0.05 leads to rejecting the null hypothesis.'],
  ['The drug lowers blood pressure by a clinically important amount', 'Statistical significance does not show clinical importance.'],
  ['There is a 3% chance that the drug has no effect', 'The p-value is not the probability that the null hypothesis is true.'],
  ['If the drug truly had no effect, a difference this large or larger would occur by chance about 3% of the time', 'Correct. The p-value is the probability of seeing a result at least as extreme as observed, assuming the null hypothesis (no difference) is true. Because p < α (0.05), the null hypothesis is rejected. The p-value is not the probability that the null hypothesis is true and does not measure the size or clinical importance of the effect. The 95% CI excludes 0, which agrees with p < 0.05.'],
  ['There is a 97% chance that the drug works', 'This misreads the p-value as a probability of the alternative hypothesis.'],
  ['There is a 3% chance of a type II error', 'Type II error (β) relates to power, not the p-value.']
 ], a:3,
 k:'p-value = probability of a result at least this extreme if the null hypothesis is true; p < α → reject null; not the chance the null is true, not effect size.'
},
{
 id:'bs62', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators plan a trial of a new drug to prevent migraine. A pilot study suggests it cuts monthly migraine days by 1.0 day compared with placebo, with a standard deviation of 3 days. With a significance level of 0.05 and 80 patients per group, the calculated power is about 40%. The investigators want to raise power to at least 80% before starting.',
 ex:[{t:'line',title:'Power vs sample size (effect 1 day, SD 3, α = 0.05)',x:{label:'Patients per group',min:0,max:300,step:50},y:{label:'Power (%)',min:0,max:100},series:[{name:'Power',pts:[[20,13],[50,27],[80,40],[100,48],[150,65],[200,78],[250,86],[300,92]],dots:true}]}],
 ask:'Which change would most directly increase the study\'s power?',
 c:[
  ['Lower the significance level from 0.05 to 0.01', 'A stricter α makes it harder to reject the null, lowering power.'],
  ['Apply a Bonferroni correction for several secondary outcomes', 'Correction lowers α and so lowers power.'],
  ['Enroll more patients per group', 'Correct. Power (1 − β) is the chance of detecting a true effect. It rises with larger sample size, larger effect size, smaller variability and a larger α. Here about 200–250 per group gives 80% power. Lowering α (e.g., to 0.01) reduces power.'],
  ['Expect a smaller effect size', 'Smaller effects are harder to detect, lowering power.'],
  ['Choose a population with more variable migraine frequency', 'More variability lowers power.'],
  ['Reduce follow-up so fewer patients drop out', 'Drop-out matters, but sample size is the most direct lever.']
 ], a:2,
 k:'Power = 1 − β; ↑ with larger n, larger effect size, less variability, larger α. Plan sample size for ≥80% power.'
},
{
 id:'bs63', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A research group conducts a 12-week parallel-group randomized trial of a new dietary pattern against the participants\' usual diet in 300 adults, 150 per arm. The protocol registered before enrolment lists body weight as the primary outcome and does not designate any hierarchy among the remaining measures. The investigators measure and compare 20 outcomes between arms: body weight, waist circumference, systolic and diastolic blood pressure, LDL and HDL cholesterol, triglycerides, fasting glucose, hemoglobin A1c, insulin, alanine aminotransferase, aspartate aminotransferase, C-reactive protein, a mood score, a sleep quality score, a fatigue score, a quality of life score, resting heart rate, grip strength and daily step count. Each comparison is made with an independent two-sample t test at a two-sided alpha of 0.05, with no adjustment of the significance threshold and no prespecified ordering or gatekeeping procedure. Body weight, the stated primary outcome, does not differ between arms, with a p value of 0.62, and 18 other comparisons are likewise non-significant. The sleep quality score differs with a p value of 0.04, a difference of 0.6 points on a 20-point instrument whose published minimal clinically important difference is 3 points. The group issues a press release headlined that the diet improves sleep, and submits a manuscript in which sleep quality is described as the main finding and body weight is relegated to a supplementary table.',
 labs:[['Participants','300 (150 per arm)'],['Outcomes compared','20'],['Alpha per comparison','0.05'],['Correction for multiplicity','None'],['Prespecified primary outcome','Body weight'],['Primary outcome p value','0.62'],['Significant comparisons','One (sleep quality, p = 0.04)'],['Sleep score difference','0.6 of 20 points'],['Minimal important difference','3 points'],['Expected false positives at 20 tests','About 1']],
 ask:'What is the most important concern with this conclusion?',
 c:[
  ['Testing many outcomes raises the chance that at least one is significant by chance alone, a type I error', 'Correct. With 20 independent tests at α = 0.05, the chance of at least one false positive is about 1 − 0.95^20 ≈ 64%. One "significant" result among many is likely a type I error (rejecting a true null). Fixes: prespecify a primary outcome, adjust α (e.g., Bonferroni, 0.05/20 = 0.0025), or treat secondary findings as hypothesis-generating.'],
  ['Confounding by age explains the sleep finding', 'Randomization addresses confounding; the main problem is multiple testing.'],
  ['The study likely has a type II error for sleep quality', 'Type II error is failing to detect a true effect; here a positive result is in question.'],
  ['Selection bias from randomization', 'Randomization reduces selection bias.'],
  ['The sample size is too large, causing false negatives', 'Large samples raise power; they don\'t cause false negatives.'],
  ['The p-value means the effect is very large', 'p-values don\'t measure effect size.']
 ], a:0,
 k:'Multiple comparisons inflate type I error (20 tests at 0.05 → ~64% chance of ≥1 false positive); prespecify outcomes, Bonferroni (α/number of tests).'
},
{
 id:'bs64', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A research team runs three analyses from one study of adults with type 2 diabetes. Analysis A compares mean HbA1c between patients on drug X and patients on drug Y. Analysis B compares mean HbA1c among patients on drug X, drug Y and drug Z. Analysis C compares the proportion of patients who reached HbA1c below 7% (yes/no) on drug X versus drug Y.',
 ex:[{t:'table',title:'Planned analyses',head:['Analysis','Outcome','Groups'],rows:[['A','HbA1c (continuous)','2'],['B','HbA1c (continuous)','3'],['C','HbA1c <7% (yes/no)','2']]}],
 ask:'Which set of tests is most appropriate for analyses A, B and C, in that order?',
 c:[
  ['t-test, chi-square test, Pearson correlation', 'B compares means among 3 groups; correlation does not compare groups.'],
  ['Chi-square test, t-test, ANOVA', 'Chi-square is for categorical outcomes, not comparing means.'],
  ['Pearson correlation, ANOVA, t-test', 'C has a categorical outcome.'],
  ['Chi-square test, ANOVA, t-test', 'A and C are mismatched.'],
  ['t-test, ANOVA, chi-square test', 'Correct. A t-test compares means of a continuous variable between 2 groups. ANOVA compares means among 3 or more groups. A chi-square test compares proportions of categorical outcomes between groups. Correlation (Pearson r) measures linear association between two continuous variables.'],
  ['ANOVA, t-test, chi-square test', 'ANOVA is for 3+ groups; A has 2.']
 ], a:4,
 k:'t-test: means, 2 groups; ANOVA: means, ≥3 groups; chi-square: proportions/categorical; correlation: two continuous variables.'
},
{
 id:'bs65', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'An epidemiology research group conducts two cross-sectional analyses within the same cohort of 500 community-dwelling adults aged 35 to 70 years, all measured on the same day at a single research clinic with calibrated equipment and standardized protocols. In the first analysis, daily sodium intake is estimated from a single 24-hour urinary sodium excretion and plotted against systolic blood pressure measured as the mean of three seated readings after 5 minutes of rest. In the second analysis, self-reported hours of moderate-to-vigorous exercise per week, averaged over a 7-day accelerometer record, is plotted against resting heart rate measured after 10 minutes supine. Both scatterplots are examined for linearity, and neither shows curvature, thresholds, clustering or influential outliers on leverage diagnostics; the relationship in each case is well described by a straight line, and the residuals are homoscedastic and approximately normal. The sample size is identical in both analyses and both correlation coefficients are statistically significant at p less than 0.001. The investigators summarize each association with a Pearson correlation coefficient and the corresponding coefficient of determination, and a reviewer asks them to compare the two associations in terms of the direction of the relationship, the strength of the linear association, and the proportion of variance in the outcome that is accounted for by the predictor, while cautioning against causal language.',
 ex:[{t:'table',title:'Correlation results',head:['Variables','Pearson r','p-value'],rows:[['Sodium intake vs systolic BP','+0.45','<0.001'],['Exercise hours vs resting heart rate','−0.62','<0.001']]}],
 labs:[['Participants','500'],['Analysis 1 predictor','24-hour urinary sodium'],['Analysis 1 outcome','Systolic blood pressure'],['Analysis 1 correlation','r = +0.30'],['Analysis 2 predictor','Accelerometer exercise hours'],['Analysis 2 outcome','Resting heart rate'],['Analysis 2 correlation','r = −0.65'],['Linearity','Satisfied in both'],['Outliers','None influential'],['p value (both)','<0.001']],
 ask:'Which statement is most accurate?',
 c:[
  ['Both correlations prove the effects are causal because p < 0.001', 'Statistical significance does not establish causation.'],
  ['Sodium explains 45% of the variation in blood pressure', 'r² = 0.20, so it explains about 20%.'],
  ['Exercise and heart rate have a stronger linear relationship than sodium and blood pressure, in the opposite direction', 'Correct. The correlation coefficient r runs from −1 to +1. Its sign shows direction and its absolute value shows strength; |−0.62| > |0.45|. r² gives the share of variance explained (0.38 vs 0.20). Correlation does not prove causation.'],
  ['Exercise causes lower heart rate in 62% of people', 'r is not a percentage of people and does not show causation.'],
  ['A negative r means there is no relationship', 'A negative r means an inverse relationship.'],
  ['Sodium and blood pressure have the stronger relationship because r is positive', 'Strength depends on the absolute value, not the sign.']
 ], a:2,
 k:'Correlation r: −1 to +1; sign = direction, |r| = strength; r² = variance explained; correlation ≠ causation.'
},
{
 id:'cv96', s:'Cardiovascular', d:'Physiology',
 q:'A 68-year-old man with peripheral artery disease has calf pain when walking one block, relieved by rest. Angiography shows a smooth stenosis of the right superficial femoral artery that narrows the lumen radius to half of normal over a short segment. A physiology student uses this case to calculate how flow through the segment changes, assuming the pressure gradient, blood viscosity and segment length stay the same.',
 ex:[{t:'table',title:'Poiseuille relationship',head:['Term','Meaning'],rows:[['Q = ΔP / R','Flow = pressure difference / resistance'],['R = 8ηl / πr⁴','η viscosity, l length, r radius']]}],
 ask:'By roughly how much does resistance in the narrowed segment change?',
 c:[
  ['It is unchanged because viscosity is the same', 'Radius change dominates resistance.'],
  ['It increases about 8-fold', 'This uses the cube of the radius.'],
  ['It doubles', 'This assumes a linear relationship with radius.'],
  ['It increases about 16-fold', 'Correct. Resistance is inversely proportional to the fourth power of radius (Poiseuille). Halving the radius raises resistance by 2⁴ = 16 and, at a constant pressure gradient, lowers flow to 1/16. This is why arterioles, which adjust their radius, control most vascular resistance and why modest narrowing can sharply reduce flow.'],
  ['It increases about 4-fold', 'This uses the square of the radius.'],
  ['It decreases by half', 'Narrowing raises resistance.']
 ], a:3,
 k:'Poiseuille: R = 8ηl/πr⁴; halving radius → 16× resistance; arterioles set most of total peripheral resistance.'
},
{
 id:'cv97', s:'Cardiovascular', d:'Pathology',
 q:'A 45-year-old woman has had episodes of lightheadedness and shortness of breath that come on when she stands up or leans forward, along with fevers, weight loss and joint aches for 3 months. Auscultation shows a low-pitched diastolic sound shortly after S2 that changes with position. Her fingers show clubbing. Echocardiography shows a 4-cm mobile, pedunculated mass attached to the interatrial septum near the fossa ovalis that prolapses into the mitral valve in diastole.',
 labs:[['ESR','68 mm/h'],['Hemoglobin','10.6 g/dL'],['IL-6','Elevated'],['Blood cultures','No growth × 3']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is a thrombus from atrial fibrillation in the left atrial appendage', 'Thrombi form in the appendage and are not pedunculated on the septum.'],
  ['It is a fibroelastoma on the aortic valve', 'Papillary fibroelastomas are small and on valves.'],
  ['It is a vegetation from infective endocarditis', 'Cultures are negative and the mass is on the septum.'],
  ['It is the most common cardiac tumor of children and linked to tuberous sclerosis', 'This is rhabdomyoma.'],
  ['It is a benign tumor most often in the left atrium that can obstruct the mitral valve and embolize', 'Correct. Myxoma is the most common primary cardiac tumor in adults: a benign gelatinous mass, usually in the left atrium attached to the fossa ovalis. It can block mitral inflow (positional syncope, "tumor plop" in diastole), embolize, and cause constitutional symptoms from IL-6. Treat with surgical removal. Rhabdomyoma is the most common in children (tuberous sclerosis). Metastases are the most common cardiac tumors overall.'],
  ['It is a malignant primary tumor that spreads to lymph nodes', 'Myxomas are benign.']
 ], a:4,
 k:'Atrial myxoma: benign, left atrium (fossa ovalis), tumor plop, positional syncope, emboli, IL-6 constitutional symptoms. Rhabdomyoma: children, tuberous sclerosis.'
},
{
 id:'cv98', s:'Cardiovascular', d:'Physiology',
 q:'A 19-year-old college student is brought to the student health clinic after fainting during a routine blood draw for a scholarship physical. The phlebotomist reports that as the needle was inserted he said he felt suddenly warm and nauseated, his vision dimmed and narrowed, and he complained of ringing in his ears; within 20 seconds he became visibly pale and diaphoretic, his eyes rolled back, and he slumped from the chair to the floor. Two brief jerks of the arms were noted while he was supine. He regained consciousness within 30 seconds of lying flat, knew where he was and what had happened, and was fully oriented with no confusion, no postictal drowsiness, no tongue biting, no incontinence and no focal weakness, though he felt washed out and nauseated for an hour afterward. During the episode the nurse recorded a pulse of 38/min and a blood pressure of 70/40 mm Hg, which returned to 68/min and 118/74 mm Hg within 2 minutes of leg elevation. He reports three previous similar episodes, all triggered by the sight of blood or by having a wound cleaned, each with the same warning symptoms. He has never fainted during exercise, while supine, or without warning, and he has no palpitations, chest pain or exertional dyspnea. There is no family history of sudden death, drowning or unexplained accidents before age 50. He takes no medications. On examination afterward his cardiac, neurologic and orthostatic vital sign assessments are normal, his ECG shows sinus rhythm with normal intervals including a QTc of 410 ms and no pre-excitation, Brugada pattern or epsilon wave, and his echocardiogram is normal.',
 labs:[['Pulse during episode','38/min'],['Blood pressure during episode','70/40 mm Hg'],['Recovery time','<30 s after supine positioning'],['Orthostatic vital signs (clinic)','No significant drop'],['QTc','410 ms (<450 men)'],['ECG','No pre-excitation or Brugada pattern'],['Echocardiogram','Normal'],['Hemoglobin','15.0 g/dL (13.5-17.5)'],['Glucose','92 mg/dL (70-100)'],['Troponin I','<0.01 ng/mL (<0.04)']],
 ask:'Which mechanism best explains this episode?',
 c:[
  ['Orthostatic hypotension from autonomic failure', 'That causes hypotension on standing without bradycardia.'],
  ['A reflex that increases vagal output and withdraws sympathetic tone, causing bradycardia and vasodilation', 'Correct. Vasovagal (neurally mediated) syncope is triggered by emotion, pain, blood or prolonged standing. Vigorous contraction of an underfilled ventricle may activate ventricular mechanoreceptors (Bezold-Jarisch reflex), with a central response of increased parasympathetic activity (bradycardia) and sympathetic withdrawal (vasodilation, hypotension). Prodrome of warmth, nausea, pallor and sweating, with quick recovery, is typical.'],
  ['Outflow obstruction from hypertrophic cardiomyopathy', 'This causes exertional syncope with a murmur.'],
  ['A generalized seizure', 'He had a prodrome and fast recovery without confusion.'],
  ['A cardiac arrhythmia from an accessory pathway', 'There was no prodrome-free sudden collapse or abnormal ECG.'],
  ['Carotid sinus hypersensitivity in an older adult', 'This occurs in older adults with neck pressure.']
 ], a:1,
 k:'Vasovagal syncope: trigger (blood, pain, standing) → ↑vagal (bradycardia) + ↓sympathetic (vasodilation); prodrome of nausea, pallor, sweating; quick recovery.'
},
{
 id:'cv99', s:'Cardiovascular', d:'Anatomy',
 q:'A 6-week-old boy is brought in for poor feeding, sweating with feeds and fast breathing. He was born at term with no problems and had no murmur at birth. Now he has a harsh holosystolic murmur at the left lower sternal border with a thrill. The liver edge is 3 cm below the costal margin. Chest x-ray shows cardiomegaly and increased pulmonary vascular markings. Echocardiography shows a defect just below the aortic valve in the thin upper part of the ventricular septum.',
 ex:[{t:'table',title:'Cardiac catheterization O2 saturation',head:['Chamber','O2 saturation'],rows:[['Right atrium','70%'],['Right ventricle','84%'],['Pulmonary artery','84%'],['Left ventricle','97%'],['Aorta','97%']]}],
 ask:'Which statement best explains the timing of his symptoms?',
 c:[
  ['Pulmonary vascular resistance falls in the first weeks after birth, increasing left-to-right flow across the defect', 'Correct. Membranous ventricular septal defects are the most common congenital heart defect. At birth, high pulmonary vascular resistance limits shunting; as it falls over 4–8 weeks, left-to-right flow rises, causing heart failure (poor feeding, sweating, tachypnea, hepatomegaly). The step-up in O2 saturation from right atrium to right ventricle confirms a ventricular-level shunt. Small muscular VSDs often close on their own.'],
  ['Right ventricular outflow obstruction worsens', 'This describes tetralogy of Fallot with cyanosis.'],
  ['The foramen ovale reopens', 'The step-up is at the ventricle.'],
  ['Pulmonary vascular resistance rises, reversing the shunt', 'Reversal (Eisenmenger) takes years and causes cyanosis.'],
  ['The ductus arteriosus closes, removing a protective shunt', 'Ductal closure explains symptoms in duct-dependent lesions, not VSD.'],
  ['Fetal hemoglobin falls, lowering oxygen delivery', 'This causes physiologic anemia but not shunt-related failure.']
 ], a:0,
 k:'VSD (membranous most common): holosystolic murmur LLSB; symptoms appear at 4–8 weeks as pulmonary resistance falls; O2 step-up at RV.'
},
{
 id:'cv100', s:'Cardiovascular', d:'Biochemistry',
 q:'A 56-year-old man with type 2 diabetes and obesity has very high triglycerides despite diet changes. He had pancreatitis last year. He takes atorvastatin for his LDL. His physician adds a drug that activates a nuclear receptor (PPAR-α), increasing lipoprotein lipase activity and fatty acid oxidation. Three weeks later he has diffuse muscle aches, weakness and dark urine.',
 labs:[['Triglycerides (before)','860 mg/dL'],['Creatine kinase','14,500 U/L'],['Creatinine','1.9 mg/dL (baseline 1.0)'],['Urine dipstick','Blood 3+, few RBCs on microscopy']],
 ask:'Which mechanism best explains his new symptoms?',
 c:[
  ['The fibrate binds bile acids and blocks fat-soluble vitamin absorption', 'This describes bile acid resins.'],
  ['The fibrate causes flushing via prostaglandin release', 'Niacin causes flushing.'],
  ['The fibrate causes hypokalemia from renal potassium wasting', 'This is not a fibrate effect.'],
  ['The fibrate triggers an autoimmune myositis with anti-HMGCR antibodies', 'This rare statin effect does not explain an acute drug interaction.'],
  ['The fibrate blocks HMG-CoA reductase, doubling statin effect', 'Fibrates act on PPAR-α, not HMG-CoA reductase.'],
  ['Gemfibrozil inhibits statin metabolism and glucuronidation, raising statin levels and causing rhabdomyolysis', 'Correct. Fibrates (gemfibrozil, fenofibrate) activate PPAR-α, increasing lipoprotein lipase and lowering triglycerides; they are first-line for very high triglycerides to prevent pancreatitis. Both fibrates and statins can cause myopathy, and gemfibrozil inhibits statin glucuronidation and OATP1B1 uptake, raising statin levels; fenofibrate is safer with statins. Fibrates also raise gallstone risk (cholesterol in bile).']
 ], a:5,
 k:'Fibrates: PPAR-α → ↑LPL, ↓TG; myopathy risk ↑ with statins (gemfibrozil inhibits statin metabolism); gallstones.'
},
{
 id:'cv101', s:'Cardiovascular', d:'Pathology',
 q:'A 52-year-old woman with a history of rheumatic fever in childhood has had low-grade fevers, fatigue, night sweats and 5 kg weight loss over 6 weeks. Three months ago she had two teeth extracted without antibiotics. Exam shows a holosystolic murmur at the apex radiating to the axilla, small painless red spots on her palms, tender nodules on the pads of two fingers, splinter hemorrhages and splenomegaly. Three blood cultures grow gram-positive cocci in chains that show partial (green) hemolysis and are optochin resistant.',
 labs:[['WBC','11,200/mm³'],['Hemoglobin','10.1 g/dL'],['ESR','82 mm/h'],['Rheumatoid factor','Positive'],['Urinalysis','Microscopic hematuria']],
 ask:'Which property of the organism helps it attach to her damaged valve?',
 c:[
  ['A polysaccharide capsule that is lysed by optochin', 'S. pneumoniae is optochin sensitive.'],
  ['Production of dextrans that bind fibrin-platelet deposits on damaged valves', 'Correct. Viridans streptococci (e.g., S. sanguinis, S. mutans) from the mouth cause subacute endocarditis on previously damaged valves (rheumatic, congenital). They make dextrans from sucrose, which stick to the sterile fibrin-platelet clots that form on damaged endothelium. The course is slow, with embolic and immune signs: Janeway lesions, Osler nodes, splinter hemorrhages, glomerulonephritis, positive rheumatoid factor.'],
  ['Production of coagulase and invasion of normal valves', 'This describes S. aureus, which causes acute endocarditis on normal valves.'],
  ['M protein that triggers cross-reacting antibodies', 'This is how group A strep causes rheumatic fever.'],
  ['Bile resistance allowing growth in the gut', 'This describes enterococci or Strep gallolyticus.'],
  ['Biofilm formation on prosthetic material', 'This describes S. epidermidis.']
 ], a:1,
 k:'Subacute endocarditis: viridans strep (dental), damaged valves; dextrans bind fibrin-platelet deposits; Osler nodes, Janeway lesions, splinters, GN.'
},
{
 id:'cv102', s:'Cardiovascular', d:'Physiology',
 q:'A cardiology teaching session compares two patients. Patient 1 is a 70-year-old man with long-standing hypertension and a thick, stiff left ventricle; a low-pitched sound is heard just before S1 at the apex with the bell. Patient 2 is a 64-year-old woman with dilated cardiomyopathy and an ejection fraction of 25%; a low-pitched sound is heard just after S2 at the apex. Both sounds are louder with the patient lying on the left side.',
 ex:[{t:'table',title:'Timing of extra sounds',head:['Patient','Timing','Ventricle'],rows:[['1','Late diastole, before S1','Stiff, hypertrophied'],['2','Early diastole, after S2','Dilated, volume overloaded']]}],
 ask:'Which statement best explains the sound in Patient 1?',
 c:[
  ['Atrial contraction pushes blood into a stiff ventricle', 'Correct. S4 ("a-stiff-wall") occurs in late diastole when the atrium contracts against a noncompliant ventricle (LVH from hypertension, aortic stenosis, hypertrophic cardiomyopathy, acute MI). It needs atrial contraction, so it is absent in atrial fibrillation. S3 occurs in early diastole during rapid passive filling of a dilated or volume-overloaded ventricle (heart failure, mitral regurgitation); it can be normal in children, athletes and pregnancy.'],
  ['Ejection through a bicuspid aortic valve', 'An ejection click occurs in early systole.'],
  ['Closure of the aortic valve', 'This is part of S2.'],
  ['Rapid early passive filling into a dilated ventricle', 'This is S3, heard in Patient 2.'],
  ['Friction between inflamed pericardial layers', 'A pericardial rub is scratchy and has several parts.'],
  ['Opening of a stenotic mitral valve', 'An opening snap is high pitched, after S2.']
 ], a:0,
 k:'S4: late diastole, atrial kick into stiff LV (LVH, HCM), absent in AF. S3: early diastole, rapid filling of dilated/volume-overloaded LV (HF, MR); normal in young/pregnancy.'
},
{
 id:'cv103', s:'Cardiovascular', d:'Microbiology',
 q:'A 67-year-old man comes to the emergency department because of 10 days of fevers to 38.7 C, rigors, drenching night sweats and profound fatigue. Six weeks ago he underwent mechanical aortic valve replacement for severe calcific aortic stenosis; his postoperative course was complicated by a superficial sternal wound infection treated with oral cephalexin and by 5 days of central venous catheter use. He has had no dental work and no injection drug use. Temperature is 38.6 C, pulse is 104/min, respirations are 20/min, and blood pressure is 118/52 mm Hg with a wide pulse pressure. The mechanical closing click is crisp but there is a new grade 2/6 early diastolic decrescendo murmur at the left sternal border that was not present at his 2-week postoperative visit, and the carotid upstrokes are brisk. There are two splinter hemorrhages under the fingernails and no Osler nodes, Janeway lesions or Roth spots; the spleen tip is palpable. Transthoracic echocardiography is non-diagnostic, but transesophageal echocardiography shows a 9-mm mobile vegetation attached to the sewing ring of the prosthesis with partial dehiscence and a small paravalvular jet of regurgitation, and no abscess cavity. Two separate sets of blood cultures drawn an hour apart both grow gram-positive cocci in grape-like clusters within 18 hours. The isolate is catalase positive, coagulase negative, sensitive to a 5-microgram novobiocin disk, and resistant to oxacillin with mecA detected. Scanning electron microscopy of the explanted sewing ring later shows a dense extracellular matrix encasing adherent cocci.',
 labs:[['Blood cultures (2 of 2 sets)','Gram-positive cocci in clusters'],['Catalase','Positive'],['Coagulase','Negative'],['Novobiocin disk','Sensitive'],['Oxacillin','Resistant (mecA positive)'],['Leukocyte count','15,600/mm3 (4,500-11,000)'],['C-reactive protein','14.2 mg/dL (<0.5)'],['Vegetation size','9 mm on sewing ring'],['Paravalvular regurgitation','Small'],['Erythrocyte sedimentation rate','74 mm/h (0-15)']],
 ask:'Which virulence factor most helps this organism cause this infection?',
 c:[
  ['M protein that resists phagocytosis', 'This is a group A strep factor.'],
  ['Urease production', 'S. saprophyticus makes urease and causes UTIs; it is novobiocin resistant.'],
  ['Protein A binding the Fc region of IgG', 'This is an S. aureus factor; S. aureus is coagulase positive.'],
  ['Dextran production from sucrose', 'This is used by viridans streptococci.'],
  ['Production of a polysaccharide biofilm that adheres to prosthetic material', 'Correct. Staphylococcus epidermidis (coagulase-negative, novobiocin sensitive) is normal skin flora and the most common cause of early prosthetic valve endocarditis (within about 2 months of surgery), as well as catheter and device infections. Its biofilm protects it from antibiotics and immune cells. It is often methicillin resistant; treat with vancomycin plus rifampin and gentamicin, often with surgery.'],
  ['Toxic shock syndrome toxin', 'This is an S. aureus superantigen.']
 ], a:4,
 k:'Early prosthetic valve endocarditis: S. epidermidis (coag-negative, novobiocin sensitive) with biofilm; often methicillin resistant; vancomycin + rifampin + gentamicin.'
},
{
 id:'cv104', s:'Cardiovascular', d:'Pathology',
 q:'A 34-year-old woman with systemic lupus erythematosus is evaluated after a transient episode of right arm weakness and slurred speech that resolved within an hour. She has had joint pains, a malar rash and two miscarriages. Exam shows a soft mitral regurgitation murmur. Echocardiography shows small, flat, wart-like vegetations on both the atrial and ventricular surfaces of the mitral valve leaflets. Blood cultures are negative.',
 labs:[['ANA','Positive 1:640'],['Anti-dsDNA','Positive'],['Anticardiolipin IgG','High titer'],['Lupus anticoagulant','Positive'],['C3','Low'],['Platelets','118,000/mm³']],
 ask:'Which statement best describes these valve lesions?',
 c:[
  ['They are calcified nodules from age-related wear', 'This is degenerative calcific disease.'],
  ['They are vegetations along the lines of closure from rheumatic fever', 'Rheumatic vegetations are small and along closure lines, after strep infection.'],
  ['They are myxomatous changes causing leaflet prolapse', 'This describes mitral valve prolapse.'],
  ['They are sterile vegetations of fibrin and immune complexes on both sides of the valve, linked to antiphospholipid antibodies', 'Correct. Libman-Sacks endocarditis is a nonbacterial endocarditis in SLE, especially with antiphospholipid syndrome. Small, sterile vegetations form on both surfaces of the mitral (and aortic) valve. They can cause regurgitation and embolize, causing strokes. Treat the underlying disease and anticoagulate when antiphospholipid syndrome is present.'],
  ['They are bulky, friable bacterial vegetations that destroy the valve', 'This describes acute infective endocarditis.'],
  ['They are fungal vegetations in an immunosuppressed host', 'Blood cultures are negative and vegetations are small and flat.']
 ], a:3,
 k:'Libman-Sacks endocarditis: SLE (esp. antiphospholipid syndrome); sterile vegetations on both sides of mitral valve; MR, emboli.'
},
{
 id:'cv105', s:'Cardiovascular', d:'Pharmacology',
 q:'A 78-year-old man with atrial fibrillation who takes an oral anticoagulant for stroke prevention is brought in after a fall with a headache and vomiting. CT shows an acute subdural hematoma. His last dose was 4 hours ago. The drug directly binds and blocks the active site of thrombin, and his thrombin time is markedly prolonged. Neurosurgery needs to operate urgently.',
 labs:[['Hemoglobin','12.9 g/dL'],['Platelets','204,000/mm³'],['PT/INR','1.3'],['aPTT','48 s (prolonged)'],['Thrombin time','>120 s'],['Creatinine','1.6 mg/dL']],
 ask:'Which agent is most appropriate to reverse this drug?',
 c:[
  ['Vitamin K', 'This reverses warfarin over hours to days.'],
  ['Andexanet alfa, a decoy factor Xa', 'This reverses factor Xa inhibitors.'],
  ['Aminocaproic acid', 'This inhibits fibrinolysis and does not reverse thrombin inhibition.'],
  ['Idarucizumab, a monoclonal antibody fragment that binds the drug', 'Correct. Dabigatran is an oral direct thrombin inhibitor, cleared mostly by the kidney. It prolongs thrombin time and aPTT. Idarucizumab is a humanized antibody fragment that binds dabigatran with high affinity and reverses it within minutes. Hemodialysis can also remove it. Andexanet alfa reverses factor Xa inhibitors (apixaban, rivaroxaban).'],
  ['Protamine sulfate', 'This reverses heparin.'],
  ['Fresh frozen plasma alone', 'FFP does not reliably reverse direct thrombin inhibitors.'],
  ['Platelet transfusion', 'Platelet count is normal and the drug is not antiplatelet.']
 ], a:3,
 k:'Dabigatran (direct thrombin inhibitor) → reverse with idarucizumab (or dialysis). Xa inhibitors → andexanet alfa. Warfarin → vitamin K + PCC. Heparin → protamine.'
},
{
 id:'cv106', s:'Cardiovascular', d:'Physiology',
 q:'In a cardiology research study, two patients have echocardiograms after years of chronic valve disease. Patient A has severe aortic stenosis. Patient B has severe chronic aortic regurgitation. Researchers compare the shape of their left ventricles and the arrangement of new sarcomeres in biopsy specimens taken during valve surgery.',
 ex:[{t:'table',title:'Echocardiographic findings',head:['Measure','Patient A','Patient B'],rows:[['LV wall thickness','16 mm (thick)','10 mm (normal)'],['LV end-diastolic diameter','46 mm (normal)','72 mm (dilated)'],['LV mass','Increased','Increased'],['Wall thickness:cavity ratio','High','Normal or low']]}],
 ask:'Which statement best explains the pattern in Patient A?',
 c:[
  ['Myocyte hyperplasia increases the number of muscle cells', 'Adult cardiomyocytes grow by hypertrophy, not hyperplasia.'],
  ['Fatty infiltration thickens the wall', 'This is not how pressure overload remodels the heart.'],
  ['Myocyte atrophy with fibrosis', 'Chronic pressure overload causes hypertrophy.'],
  ['Amyloid deposition stiffens the wall', 'Infiltrative disease is not caused by valve disease.'],
  ['Volume overload adds sarcomeres in series, enlarging the chamber', 'This describes eccentric hypertrophy, as in Patient B.'],
  ['Pressure overload adds sarcomeres in parallel, thickening the wall without enlarging the chamber', 'Correct. In concentric hypertrophy (pressure overload: aortic stenosis, hypertension), sarcomeres are added in parallel, thickening the wall and lowering wall stress (Laplace). In eccentric hypertrophy (volume overload: aortic or mitral regurgitation, pregnancy), sarcomeres are added in series, enlarging the chamber. Both raise LV mass.']
 ], a:5,
 k:'Concentric hypertrophy (pressure overload: AS, HTN): sarcomeres in parallel, thick wall. Eccentric (volume overload: AR, MR): sarcomeres in series, dilated chamber.'
},
{
 id:'cv107', s:'Cardiovascular', d:'Pathology',
 q:'A 61-year-old man with metastatic pancreatic adenocarcinoma is admitted with sudden left-sided weakness. In the past month he had a deep vein thrombosis in his right leg and migrating tender cords in the veins of his arms. He has no fever. Echocardiography shows small vegetations along the closure line of the mitral valve, and blood cultures are negative. MRI shows several small infarcts in different vascular territories.',
 labs:[['WBC','8,400/mm³'],['D-dimer','Very high'],['Platelets','156,000/mm³'],['Blood cultures','No growth × 3']],
 ask:'Which mechanism best explains the valve lesions?',
 c:[
  ['Bacterial seeding from a gut source', 'Blood cultures are negative and he has no fever.'],
  ['Direct tumor invasion of the valve', 'Metastases rarely involve valves this way.'],
  ['A hypercoagulable state from cancer causing sterile fibrin-platelet deposits on valves', 'Correct. Nonbacterial thrombotic (marantic) endocarditis occurs with advanced cancer (especially mucin-producing adenocarcinomas like pancreas) and other hypercoagulable states. Small sterile vegetations of fibrin and platelets form on valves and can embolize, causing strokes in many territories. Migratory superficial thrombophlebitis (Trousseau syndrome) is another sign of cancer-related hypercoagulability.'],
  ['Cross-reacting antibodies after strep infection', 'This describes rheumatic heart disease.'],
  ['Calcification from high calcium levels', 'This does not cause embolizing vegetations.'],
  ['Immune complexes from lupus', 'This describes Libman-Sacks endocarditis.']
 ], a:2,
 k:'Marantic (nonbacterial thrombotic) endocarditis: advanced cancer (mucinous adenocarcinoma) or hypercoagulable state; sterile fibrin-platelet vegetations; emboli; Trousseau syndrome.'
},
{
 id:'en73', s:'Endocrine', d:'Physiology',
 q:'A 70-year-old woman who lives in a care home in Minnesota rarely goes outdoors. She has chronic kidney disease (eGFR 22) and takes phenytoin for epilepsy. She has diffuse bone pain and proximal muscle weakness, and walks with a waddling gait. Radiographs show pseudofractures (Looser zones) in the femoral necks. A nutrition team traces how vitamin D is normally produced and activated to understand which steps are impaired in her.',
 labs:[['Calcium','8.1 mg/dL'],['Phosphate','4.9 mg/dL'],['Alkaline phosphatase','310 U/L'],['PTH','182 pg/mL'],['25-hydroxyvitamin D','9 ng/mL (low)'],['1,25-dihydroxyvitamin D','low']],
 ask:'Which sequence of vitamin D production is correct?',
 c:[
  ['25-hydroxyvitamin D is the active hormone measured to assess calcitriol action', 'It reflects stores; calcitriol is active.'],
  ['Phenytoin increases vitamin D activation', 'It speeds its inactivation.'],
  ['The kidney performs 25-hydroxylation and the liver performs 1α-hydroxylation', 'Order reversed.'],
  ['UVB converts 7-dehydrocholesterol in skin to cholecalciferol; the liver adds a 25-hydroxyl group (25-hydroxylase); the kidney proximal tubule adds a 1α-hydroxyl group (stimulated by PTH, low phosphate)', 'Correct. Vitamin D: skin (UVB, 7-dehydrocholesterol → D3) or diet (D2/D3) → liver 25-hydroxylation (25-OH D, the best measure of stores) → kidney 1α-hydroxylation (calcitriol; ↑ by PTH and low phosphate, ↓ by FGF23 and calcitriol). Her deficiency has several causes: little sunlight, CKD (less 1α-hydroxylase, high phosphate), and phenytoin (induces CYP enzymes that inactivate vitamin D). Deficiency causes osteomalacia (adults) or rickets (children) with secondary hyperparathyroidism.'],
  ['1α-Hydroxylase is stimulated by FGF23 and high phosphate', 'Both inhibit it.'],
  ['Calcitriol is made in the skin and stored in fat', 'Cholecalciferol is made in skin; calcitriol in kidney.']
 ], a:3,
 k:'Vitamin D: skin UVB (7-dehydrocholesterol) → liver 25-OH → kidney 1α-OH (↑PTH, ↓phosphate; ↓FGF23); 25-OH D measures stores; CKD, phenytoin, low sun → osteomalacia.'
},
{
 id:'en74', s:'Endocrine', d:'Biochemistry',
 q:'A 16-year-old with female external genitalia is brought to the clinic by their mother because menstruation has never begun and there has been no breast development. The patient was raised as a girl, has normal intelligence, attends school without difficulty and reports no headaches, visual change or anosmia. Height is at the 70th percentile and growth has continued slowly without a pubertal growth spurt. The mother reports that an aunt had a similar presentation. The patient has no abdominal or cyclic pelvic pain. Temperature is 36.8 C, pulse is 72/min, respirations are 14/min, and blood pressure is 162/100 mm Hg, confirmed on repeat measurement in both arms with an appropriately sized cuff; there is no radiofemoral delay and no abdominal bruit. Examination shows Tanner stage 1 breasts with no glandular tissue, and strikingly, no axillary or pubic hair whatever. The external genitalia are unambiguously female with a normal clitoris and a short blind-ending vaginal pouch. There are no palpable labial masses, but firm, mobile, non-tender 2-cm masses are palpable in both inguinal canals. Pelvic ultrasonography shows no uterus and no ovaries, and magnetic resonance imaging confirms absent mullerian structures with bilateral inguinal gonads of testicular echotexture. Karyotype is 46,XY with a normal SRY gene by fluorescence in situ hybridization. Laboratory studies show markedly elevated gonadotropins with undetectable testosterone and estradiol, a low cortisol with elevated ACTH but no hyperpigmentation, hypokalemia with metabolic alkalosis, suppressed plasma renin activity and suppressed aldosterone, and a markedly elevated 11-deoxycorticosterone with low 17-hydroxyprogesterone and low androstenedione.',
 labs:[['Karyotype','46,XY (SRY present)'],['Blood pressure','162/100 mm Hg'],['Potassium','2.8 mEq/L (3.5-5.0)'],['Bicarbonate','33 mEq/L (22-28)'],['Plasma renin activity','0.1 ng/mL/h (0.5-4.0)'],['Aldosterone','<2 ng/dL (4-31)'],['11-deoxycorticosterone','Markedly elevated'],['17-hydroxyprogesterone','28 ng/dL (low)'],['Testosterone','<10 ng/dL'],['LH / FSH','42 / 58 mIU/mL (both elevated)']],
 ask:'Deficiency of which enzyme best explains these findings?',
 c:[
  ['21-hydroxylase', 'This causes salt wasting or virilization with hypotension and high 17-hydroxyprogesterone.'],
  ['17α-hydroxylase', 'Correct. 17α-hydroxylase deficiency blocks cortisol and sex steroid synthesis. Low cortisol raises ACTH, shunting precursors into mineralocorticoids: deoxycorticosterone builds up, causing hypertension and hypokalemia with low renin (aldosterone is low because renin is suppressed). XY patients have no testosterone, so external genitalia are female; anti-Müllerian hormone still removes the uterus. XX patients have normal genitalia but no puberty.'],
  ['Androgen receptor defect', 'Androgen insensitivity has high testosterone and normal blood pressure.'],
  ['Aromatase', 'Aromatase deficiency causes virilization and high androgens.'],
  ['11β-hydroxylase', 'This causes hypertension but with virilization from high androgens.'],
  ['5α-reductase', 'This causes ambiguous genitalia at birth with virilization at puberty and normal blood pressure.']
 ], a:1,
 k:'17α-hydroxylase deficiency: ↓cortisol, ↓sex steroids, ↑DOC → HTN, hypokalemia, low renin/aldosterone; XY = female external genitalia, no uterus; XX = no puberty.'
},
{
 id:'en75', s:'Endocrine', d:'Biochemistry',
 q:'Researchers study glucose uptake in isolated rat adipocytes and skeletal muscle strips. Uptake is measured with radiolabeled 2-deoxyglucose before and 20 minutes after adding insulin. Insulin raises uptake about 10-fold in both tissues, with no change in total cellular content of the glucose transporter studied, but its amount in the plasma membrane fraction rises sharply while that in an intracellular vesicle fraction falls. In muscle strips, repeated electrical stimulation without insulin also increases uptake and membrane transporter content. Pretreating cells with wortmannin, an inhibitor of phosphatidylinositol 3-kinase (PI3K), blocks the insulin effect but not the effect of electrical stimulation. In hepatocytes studied in parallel, glucose uptake does not change with insulin.',
 ex:[{t:'bar',title:'2-Deoxyglucose uptake in muscle (relative to baseline)',cats:['Baseline','Insulin','Insulin + wortmannin','Contraction','Contraction + wortmannin'],series:[{name:'Uptake',vals:[1,10,1.3,6,5.8]}],y:{label:'Relative uptake',min:0,max:12,step:2},x:{label:'Condition'}}],
 ask:'Which statement best explains these results?',
 c:[
  ['Insulin increases hepatic GLUT2 in the membrane, which explains most glucose disposal', 'Hepatocyte uptake did not change; GLUT2 is not insulin regulated.'],
  ['Contraction and insulin both require PI3K to move GLUT4', 'Wortmannin blocked only the insulin effect.'],
  ['Insulin increases transcription of the GLUT4 gene, raising total transporter protein', 'Total transporter content did not change in 20 minutes; the transporter was moved, not newly made.'],
  ['Insulin acts through a Gs-coupled receptor that raises cAMP to open glucose channels', 'The insulin receptor is a receptor tyrosine kinase, not a G protein–coupled receptor.'],
  ['Insulin activates its receptor tyrosine kinase, IRS proteins, PI3K and Akt, which move GLUT4 from intracellular vesicles to the cell membrane; contraction moves GLUT4 through a separate, PI3K-independent pathway (for example AMP-activated kinase)', 'Correct. GLUT4 in muscle and adipose tissue is the insulin-responsive transporter. Insulin receptor autophosphorylation recruits IRS-1, which activates PI3K → PIP3 → Akt, triggering translocation of GLUT4 vesicles without new protein synthesis. Exercise raises GLUT4 translocation through AMPK and calcium signaling independent of insulin, which is why exercise lowers glucose in insulin resistance. Liver uses GLUT2, which is not insulin regulated, and brain, red cells and β cells also take up glucose independently of insulin.'],
  ['Insulin activates sodium-glucose cotransporters in muscle and fat', 'SGLT1/2 work in the intestine and kidney.'],
  ['Insulin raises uptake by increasing hexokinase activity only', 'Hexokinase changes would not shift transporter location from vesicles to the membrane.']
 ], a:4,
 k:'Insulin → receptor tyrosine kinase → IRS-1 → PI3K → Akt → GLUT4 translocation (muscle, fat). Exercise moves GLUT4 via AMPK (insulin independent). GLUT2 liver/β cells not insulin regulated.'
},
{
 id:'en76', s:'Endocrine', d:'Physiology',
 q:'Two neurosurgery patients develop low sodium. Patient A is a 50-year-old man 6 days after a subarachnoid hemorrhage; he has dry mucous membranes, tachycardia, orthostatic hypotension and a urine output of 4 L/day. Patient B is a 62-year-old woman with a brain metastasis; she appears euvolemic with normal blood pressure and no edema.',
 ex:[{t:'table',title:'Laboratory results',head:['Test','Patient A','Patient B'],rows:[['Serum sodium','126 mEq/L','125 mEq/L'],['Serum osmolality','262 mOsm/kg','260 mOsm/kg'],['Urine osmolality','540 mOsm/kg','560 mOsm/kg'],['Urine sodium','98 mEq/L','64 mEq/L'],['Volume status','Low','Normal'],['BUN','28 mg/dL','8 mg/dL'],['Uric acid','Low','Low']]}],
 ask:'Which management is most appropriate for Patient A?',
 c:[
  ['Give demeclocycline', 'This is used for chronic SIADH.'],
  ['Restrict free water to 800 mL/day', 'This treats SIADH and could worsen volume depletion in Patient A.'],
  ['Give a vasopressin receptor antagonist (tolvaptan)', 'This is for SIADH or hypervolemic hyponatremia.'],
  ['Give a loop diuretic', 'Further diuresis would worsen his volume loss.'],
  ['Replace volume and sodium with isotonic or hypertonic saline', 'Correct. Patient A has cerebral salt wasting: renal salt loss (possibly from natriuretic peptides) leading to true volume depletion with high urine sodium. Treat with salt and volume replacement (sometimes fludrocortisone). Patient B has SIADH: euvolemic, concentrated urine, high urine sodium; treat with fluid restriction. Volume status is the key difference. Fluid restriction in cerebral salt wasting can worsen cerebral ischemia from vasospasm.'],
  ['Give desmopressin', 'Desmopressin would worsen water retention.']
 ], a:4,
 k:'Cerebral salt wasting vs SIADH: both high urine Na and osm; CSW is hypovolemic (treat with saline), SIADH euvolemic (fluid restriction).'
},
{
 id:'en77', s:'Endocrine', d:'Pharmacology',
 q:'A 35-year-old woman with primary adrenal insufficiency comes to the clinic because of persistent dizziness. She was diagnosed 8 months ago after presenting with an adrenal crisis during a gastroenteritis, with a cortisol of 2 mcg/dL, an ACTH of 980 pg/mL, a failed cosyntropin stimulation test and positive 21-hydroxylase antibodies; she also has autoimmune hypothyroidism on levothyroxine. Since discharge she has taken hydrocortisone 15 mg on waking and 5 mg in the early afternoon, and she carries an emergency injection kit and a medical alert bracelet. Her weight, appetite, nausea and generalized weakness have all improved on this regimen, but she still becomes lightheaded and sees spots whenever she stands quickly or showers, has fainted once while waiting in line, and craves salty foods intensely, adding salt to everything and drinking pickle juice. She has not been instructed to take any second medication. Temperature is 36.7 C, pulse is 78/min supine rising to 104/min on standing, respirations are 14/min, and blood pressure is 98/60 mm Hg supine falling to 82/52 mm Hg after 3 minutes of standing, reproducing her symptoms. Her skin shows persistent diffuse hyperpigmentation that is most pronounced over the palmar creases, knuckles, elbows, buccal mucosa and an old appendectomy scar. She has no edema, her jugular venous pressure is low, and her mucous membranes are slightly dry. Laboratory studies show a low-normal sodium, a high-normal potassium, a mild non-anion-gap metabolic acidosis, a markedly elevated plasma renin activity with a low aldosterone, and a normal creatinine, a pattern indicating that her glucocorticoid replacement alone does not provide adequate mineralocorticoid activity.',
 labs:[['Sodium','132 mEq/L (135-145)'],['Potassium','5.4 mEq/L (3.5-5.0)'],['Bicarbonate','20 mEq/L (22-28)'],['Plasma renin activity','18.4 ng/mL/h (0.5-4.0)'],['Aldosterone','2 ng/dL (4-31)'],['Supine blood pressure','98/60 mm Hg'],['Standing blood pressure','82/52 mm Hg'],['ACTH','640 pg/mL (10-60)'],['Creatinine','0.8 mg/dL (0.6-1.2)'],['21-hydroxylase antibody','Positive']],
 ask:'Which drug should be added, and how does it work?',
 c:[
  ['Hydrochlorothiazide', 'This would worsen sodium loss.'],
  ['Desmopressin, which acts on V2 receptors', 'This treats diabetes insipidus.'],
  ['Midodrine, which activates α1 receptors', 'This raises blood pressure but does not correct sodium and potassium.'],
  ['Spironolactone, which blocks mineralocorticoid receptors', 'This would worsen salt loss.'],
  ['Dexamethasone, a pure glucocorticoid with no mineralocorticoid effect', 'This would not correct salt wasting.'],
  ['Fludrocortisone, which activates mineralocorticoid receptors to retain sodium and excrete potassium', 'Correct. In primary adrenal insufficiency, both cortisol and aldosterone are lost. High renin, low sodium, high potassium and orthostasis show mineralocorticoid deficiency. Fludrocortisone is a synthetic mineralocorticoid that acts on principal cells to increase ENaC and Na/K-ATPase, retaining sodium and water and excreting potassium. Side effects: hypertension, edema, hypokalemia. Secondary adrenal insufficiency rarely needs it because aldosterone is regulated by renin.']
 ], a:5,
 k:'Fludrocortisone: mineralocorticoid agonist (↑ENaC, Na/K-ATPase) for primary adrenal insufficiency and orthostatic hypotension; side effects HTN, edema, hypokalemia.'
},
{
 id:'en78', s:'Endocrine', d:'Pathology',
 q:'A 58-year-old woman has lost 12 kg over 6 months. She has a painful, red, scaly, migrating rash with blisters and crusts on her groin, buttocks and legs that has not responded to antifungal creams. She has a sore, smooth red tongue, new diarrhea and recently had a deep vein thrombosis. CT of the abdomen shows a 5-cm mass in the tail of the pancreas with liver lesions.',
 labs:[['Fasting glucose','212 mg/dL'],['HbA1c','7.8%'],['Hemoglobin','10.4 g/dL'],['Albumin','2.9 g/dL'],['Amino acids','Low'],['Zinc','Low-normal']],
 ask:'Which hormone is most likely secreted by this tumor?',
 c:[
  ['Glucagon from pancreatic alpha cells', 'Correct. Glucagonoma: the 4 Ds (dermatitis = necrolytic migratory erythema, diabetes, DVT, depression), plus weight loss, anemia, glossitis and low amino acids from excess gluconeogenesis. Usually in the pancreatic tail and often malignant with liver spread. Treat with somatostatin analogs (octreotide) and surgery.'],
  ['Somatostatin from delta cells', 'Somatostatinoma causes diabetes, gallstones and steatorrhea.'],
  ['Vasoactive intestinal peptide', 'VIPoma causes watery diarrhea, hypokalemia and achlorhydria.'],
  ['Gastrin', 'Gastrinoma causes recurrent peptic ulcers.'],
  ['Insulin from beta cells', 'Insulinoma causes hypoglycemia.'],
  ['Serotonin', 'Carcinoid syndrome causes flushing, diarrhea and wheezing.']
 ], a:0,
 k:'Glucagonoma: necrolytic migratory erythema, diabetes, DVT, depression, weight loss, low amino acids; pancreatic tail; octreotide.'
},
{
 id:'en79', s:'Endocrine', d:'Pathology',
 q:'A 44-year-old woman is referred after an abdominal CT for flank pain showed a 3.5-cm right adrenal mass with a precontrast attenuation of 38 Hounsfield units and delayed washout. For 2 years she has had episodes, two or three a month, of pounding headache, drenching sweats and palpitations lasting about 20 minutes, during which her home monitor has recorded pressures up to 210/118 mm Hg. Between episodes her blood pressure is 142/88 mm Hg on amlodipine. She takes no antidepressants or decongestants. Plasma free metanephrines drawn supine after 30 minutes of rest are 4.2 times the upper reference limit, and 24-hour urinary fractionated metanephrines are also markedly elevated. Serum potassium and morning cortisol after dexamethasone are normal.',
 ask:'Which statement about her evaluation is most accurate?',
 c:[
  ['Urinary vanillylmandelic acid is the preferred confirmatory test because it is the most sensitive', 'Vanillylmandelic acid is less sensitive and specific than fractionated metanephrines.'],
  ['A beta blocker should be started first to control her tachycardia and palpitations', 'Beta blockade before alpha blockade leaves alpha-mediated vasoconstriction unopposed and can precipitate a crisis.'],
  ['Metanephrine elevations above three times the upper limit are essentially diagnostic, so imaging-guided biochemical confirmation is complete and she should be prepared for surgery with alpha blockade before any beta blockade', 'Plasma free or urinary fractionated metanephrines are the screening tests of choice because catecholamines are metabolized continuously within the tumor. Elevations beyond about threefold are rarely false positives, so confirmatory testing is unnecessary. Preoperative alpha blockade must precede any beta blockade to avoid unopposed alpha vasoconstriction.'],
  ['A percutaneous biopsy of the mass should be done to confirm the diagnosis before surgery', 'Biopsy of a suspected pheochromocytoma can precipitate a hypertensive crisis and is avoided.'],
  ['Genetic testing should be deferred because tumors of this kind are rarely inherited', 'A substantial share of these tumors carry germline variants, so genetic testing is offered regardless of family history.'],
  ['The imaging features suggest a lipid-rich adenoma, so the biochemical results are likely false positives', 'High precontrast attenuation with delayed washout argues against a lipid-rich adenoma.']
 ], a:2,
 k:'Pheochromocytoma is screened with plasma free or urinary fractionated metanephrines; elevations over threefold are essentially diagnostic, biopsy is avoided, and alpha blockade must precede beta blockade before surgery.'
},
{
 id:'en80', s:'Endocrine', d:'Pathology',
 q:'A 49-year-old man comes to the clinic because of 3 months of profuse watery diarrhea. He passes 8 to 12 large-volume stools a day totalling approximately 4 L, which he describes as odorless and the color of weak tea, with no blood, mucus, grease or undigested food. Critically, the diarrhea continues unabated during a supervised 48-hour fast with intravenous hydration, with stool output of 3.6 L on the fasting day. He has profound fatigue, cramping in his calves and thighs, episodic flushing of the face and neck, and has lost 9 kg. He takes no laxatives, magnesium-containing antacids or antibiotics; stool studies for enteric pathogens, Clostridioides difficile toxin, ova and parasites, and fecal fat are negative, and a laxative screen is negative. Colonoscopy with random biopsies shows normal mucosa and no microscopic colitis. Temperature is 36.8 C, pulse is 102/min, respirations are 16/min, and blood pressure is 102/62 mm Hg with an orthostatic fall. He has dry mucous membranes, diminished skin turgor, generalized muscle weakness worst in the proximal legs, and hyporeflexia. Laboratory studies show marked hypokalemia, a non-anion-gap metabolic acidosis from bicarbonate loss in stool, hypercalcemia, hyperglycemia and a low stool osmotic gap of 20 mOsm/kg, consistent with a secretory process. Gastric analysis shows achlorhydria with a fasting gastric pH of 7.1 despite no acid-suppressing medication. Contrast-enhanced CT shows a 3-cm hypervascular mass in the pancreatic tail with two small arterially enhancing hepatic lesions, and gallium-68 DOTATATE positron emission tomography shows intense somatostatin receptor avidity in all three lesions.',
 labs:[['Stool volume (fasting day)','3.6 L'],['Stool osmotic gap','20 mOsm/kg (<50 = secretory)'],['Potassium','2.2 mEq/L (3.5-5.0)'],['Bicarbonate','15 mEq/L (22-28)'],['Anion gap','10 mEq/L (8-12)'],['Calcium','11.2 mg/dL (8.5-10.2)'],['Glucose','164 mg/dL (70-100)'],['Fasting gastric pH','7.1 (1.5-3.5)'],['Fecal fat','Normal'],['DOTATATE PET','Intense uptake, pancreas and liver']],
 ask:'Which mechanism best explains his diarrhea?',
 c:[
  ['Bile acid malabsorption after ileal resection', 'He has had no surgery.'],
  ['Excess gastric acid inactivating pancreatic enzymes', 'This describes gastrinoma; he has low acid.'],
  ['Serotonin increasing gut motility', 'Carcinoid causes flushing and wheezing as well.'],
  ['Unabsorbed solutes drawing water into the gut lumen', 'This causes osmotic diarrhea, with a high osmotic gap that stops with fasting.'],
  ['Inflammatory damage to the colonic mucosa', 'Inflammatory diarrhea is bloody with white cells.'],
  ['A hormone that raises cAMP in intestinal epithelial cells, causing chloride and water secretion', 'Correct. VIPoma (Verner-Morrison, WDHA syndrome: watery diarrhea, hypokalemia, achlorhydria) secretes vasoactive intestinal peptide, which raises cAMP in enterocytes, opening CFTR chloride channels. This causes secretory diarrhea (low osmotic gap, continues during fasting). VIP also inhibits gastric acid. Treat with octreotide and surgery.']
 ], a:5,
 k:'VIPoma: WDHA (watery diarrhea, hypokalemia, achlorhydria); VIP ↑cAMP → Cl⁻ secretion; secretory diarrhea, low osmotic gap; octreotide.'
},
{
 id:'en81', s:'Endocrine', d:'Physiology',
 q:'A 58-year-old woman has severe primary hyperparathyroidism from a large parathyroid adenoma, with bone pain, a recent hip fracture and osteitis fibrosa cystica on x-ray. Before surgery her calcium was 13.4 mg/dL, phosphate 1.8 mg/dL, PTH 980 pg/mL and alkaline phosphatase 620 U/L. The adenoma is removed uneventfully, and PTH falls to 8 pg/mL within an hour. On the third day after surgery she develops perioral numbness, tingling of her fingers and painful hand spasms. Chvostek and Trousseau signs are present. Her neck incision is clean. The surgeon confirms that the three remaining parathyroid glands were left in place and appeared normal.',
 labs:[['Serum calcium','6.9 mg/dL'],['Serum phosphate','1.6 mg/dL'],['Serum magnesium','1.3 mg/dL'],['Serum PTH','42 pg/mL'],['Alkaline phosphatase','590 U/L'],['24-hour urine calcium','Very low']],
 ask:'Which mechanism best explains her low calcium?',
 c:[
  ['Vitamin D toxicity suppressing PTH', 'Vitamin D excess raises calcium.'],
  ['Calcium binding to albumin from respiratory alkalosis', 'This lowers ionized calcium briefly but does not explain a low total calcium with low phosphate and magnesium.'],
  ['Renal calcium wasting from damage to the thick ascending limb', 'Urine calcium is very low, showing the kidney is conserving calcium.'],
  ['Resistance to PTH from a Gs α-subunit defect', 'Pseudohypoparathyroidism is congenital and causes high phosphate.'],
  ['Removal or damage of all parathyroid tissue, causing permanent hypoparathyroidism', 'PTH is measurable and rising, phosphate is low and the other glands were preserved.'],
  ['Sudden removal of high PTH stops bone resorption while bone formation continues, so calcium, phosphate and magnesium move rapidly into demineralized bone', 'Correct. Hungry bone syndrome follows parathyroidectomy for long-standing severe hyperparathyroidism with bone disease (large adenoma, high alkaline phosphatase, osteitis fibrosa cystica). After PTH falls, osteoclast activity drops but osteoblasts keep mineralizing, pulling calcium, phosphate and magnesium into bone. Phosphate is low (unlike hypoparathyroidism, where phosphate is high), PTH recovers, and urine calcium is low. Treatment is generous IV and oral calcium, calcitriol and magnesium replacement.'],
  ['Calcium chelation by citrate from blood transfusion during surgery', 'The surgery was uneventful, and citrate effects are immediate and brief.']
 ], a:5,
 k:'Hungry bone syndrome: after parathyroidectomy for severe HPT bone disease → rapid bone uptake of Ca, phosphate, Mg → ↓Ca with ↓phosphate (vs hypoparathyroidism: ↑phosphate).'
},
{
 id:'en82', s:'Endocrine', d:'Physiology',
 q:'A 63-year-old woman with stage 4 chronic kidney disease from hypertensive nephrosclerosis comes to the clinic because of 6 months of deep aching bone pain in her hips, ribs and shoulders and progressive difficulty rising from a chair or climbing stairs. Her estimated glomerular filtration rate has been stable at 22 mL/min/1.73 m2 for a year and she is not yet on dialysis. Her diet is unrestricted and includes two servings of dairy daily plus a fortified cereal, she gardens outdoors for an hour most days in the summer without sunscreen, and she takes a daily multivitamin containing 800 units of cholecalciferol and no other supplements. She has no history of gastric bypass, celiac disease, pancreatic insufficiency, cholestatic liver disease or anticonvulsant use, and she takes no glucocorticoids. Temperature is 36.8 C, pulse is 74/min, respirations are 16/min, and blood pressure is 148/84 mm Hg. She has proximal muscle weakness with a waddling gait and difficulty with the sit-to-stand test, tenderness on compression of the ribs and over both greater trochanters, and no spinal deformity, joint swelling or rash. Radiographs of the hands show subperiosteal bone resorption along the radial margins of the middle phalanges with tuft erosion, and the pelvis and femora show generalized osteopenia with a linear lucency perpendicular to the cortex of the left femoral neck. Laboratory studies show a normal 25-hydroxyvitamin D concentration consistent with adequate substrate from both skin synthesis and diet, but a low 1,25-dihydroxyvitamin D with hypocalcemia, hyperphosphatemia, elevated parathyroid hormone and elevated alkaline phosphatase, indicating that the limiting step lies downstream of hepatic hydroxylation.',
 labs:[['Estimated GFR','22 mL/min/1.73 m2 (>90)'],['25-hydroxyvitamin D','42 ng/mL (30-100)'],['1,25-dihydroxyvitamin D','11 pg/mL (18-72)'],['Calcium','7.9 mg/dL (8.5-10.2)'],['Phosphate','5.8 mg/dL (2.5-4.5)'],['Parathyroid hormone','428 pg/mL (15-65)'],['Alkaline phosphatase','268 U/L (36-120)'],['Creatinine','2.6 mg/dL (0.6-1.2)'],['FGF23','Elevated'],['Magnesium','2.0 mg/dL (1.7-2.2)']],
 ask:'Which step in vitamin D activation is most impaired?',
 c:[
  ['1α-hydroxylation in the proximal tubule', 'Correct. Vitamin D is hydroxylated in the liver (25-hydroxylase) and then in the proximal tubule by 1α-hydroxylase, which PTH stimulates and phosphate and FGF-23 inhibit. In CKD, loss of renal mass plus high phosphate and FGF-23 lowers calcitriol, so calcium absorption falls; low calcium, high phosphate and low calcitriol drive secondary hyperparathyroidism and renal osteodystrophy. Treat with phosphate binders and calcitriol or analogs.'],
  ['Absorption of vitamin D in the jejunum', 'Normal 25-OH D shows normal intake and absorption.'],
  ['25-hydroxylation in the liver', 'Her 25-hydroxyvitamin D is normal.'],
  ['24-hydroxylation to inactivate vitamin D', 'This is the inactivation step.'],
  ['Conversion of 7-dehydrocholesterol in the skin', 'She has sun exposure and normal 25-OH D.'],
  ['Vitamin D receptor binding in the gut', 'Receptor resistance (rickets type II) would show high calcitriol.']
 ], a:0,
 k:'Vitamin D: skin/diet → liver 25-hydroxylation → kidney 1α-hydroxylation (↑PTH, ↓phosphate, ↓FGF-23). CKD: ↓calcitriol, ↑phosphate → secondary hyperparathyroidism.'
},
{
 id:'et78', s:'Ethics & communication', d:'Ethics',
 q:'A 74-year-old man has been admitted for weight loss and jaundice. CT and biopsy confirm metastatic pancreatic cancer. He is alert, oriented and has decision-making capacity. Before the physician enters his room, his adult son stops her in the hallway and says, "Please don\'t tell Dad he has cancer. He\'ll give up. Just tell him he has an infection." The patient has not told the team how he wants to receive information.',
 ask:'Which response by the physician is most appropriate?',
 c:[
  ['"Since you are his next of kin, you can decide what he is told."', 'A competent patient makes his own decisions.'],
  ['"I need to contact the ethics committee before I can talk with him."', 'This is not needed before talking with a competent patient.'],
  ['"I understand you want to protect him. I\'ll ask him how much he wants to know and who he wants involved, and I\'d like you to be there if he agrees."', 'Correct. A competent patient has the right to information about his own diagnosis. The physician should not lie or withhold at a family member\'s request, but she can explore the family\'s concerns and ask the patient how much he wants to know and whether he wants family involved. Some patients choose to waive disclosure; that is their choice, not the family\'s.'],
  ['"I will wait until he asks directly before saying anything."', 'Waiting avoids the conversation he may need to plan his care.'],
  ['"Your father has a right to know, so I will tell him everything right now."', 'Disclosure is right, but she should first acknowledge the son\'s concern and ask the patient how he wants to receive the news.'],
  ['"I will tell him it is an infection to avoid upsetting him."', 'Lying violates autonomy and trust.']
 ], a:2,
 k:'Family asks to withhold diagnosis: acknowledge concern, then ask the competent patient how much he wants to know and who to involve; never lie.'
},
{
 id:'et79', s:'Ethics & communication', d:'Behavioral science',
 q:'A 56-year-old woman is in the surgical intensive care unit on the second postoperative day after an elective laparoscopic sigmoid colectomy for recurrent diverticulitis, which was complicated intraoperatively by an unrecognized small bowel enterotomy; she developed fever, tachycardia and peritonitis overnight, was returned to the operating room for repair and washout, and is now intubated on low-dose norepinephrine with a rising lactate that is beginning to improve. Her husband, who had been told only that she \'needed a second operation\' in a brief phone call at 3 AM and who has driven 2 hours from their home, arrives at the bedside at 7:30 AM as the overnight resident is finishing rounds at an adjacent bed. He takes in the ventilator, the infusions and his wife\'s appearance, and begins shouting at the resident in the open bay: \'You people nearly killed her! Nobody tells me anything. I want to know what went wrong, right now!\' His face is flushed, his voice is loud enough that two other families at neighboring beds have stopped talking and a nurse has looked up, and he is standing with his hands on the bed rail. He has made no threat of any kind, has not approached the resident, has not raised a hand, and is not intoxicated; he is visibly shaking and his eyes are wet. The resident has the facts of the operative course available, knows a family meeting with the attending surgeon is scheduled for 10 AM, and is aware that a private consultation room is free three doors down the corridor. Security has not been called and no one is at risk of harm.',
 labs:[['Postoperative day','2, after reoperation'],['Clinical status','intubated, low-dose norepinephrine'],['Lactate','improving'],['Family\'s prior information','brief 3 AM phone call'],['Travel','2 hours, arrived 7:30 AM'],['Behavior','shouting, flushed, tearful'],['Threats or aggression','none'],['Intoxication','none'],['Setting','open bay, two other families present'],['Private room available','yes, three doors away']],
 ask:'What is the most appropriate first response by the resident?',
 c:[
  ['"You need to speak with the risk management office."', 'Deflecting avoids his needs.'],
  ['"Complications happen to everyone; she will be fine."', 'False reassurance minimizes his concerns.'],
  ['"I can\'t share anything because of privacy rules."', 'If he is her designated contact, information can usually be shared.'],
  ['"I can see how frightened and angry you are. Let\'s go somewhere private so I can explain what has happened and answer your questions."', 'Correct. With an angry family member, acknowledge and name the emotion, show empathy, avoid becoming defensive and move to a private space. Then give clear, honest information. Security is needed only if there is a threat to safety.'],
  ['"It wasn\'t my fault; the surgeons did the operation."', 'Blaming others is defensive and unhelpful.'],
  ['"Please calm down, or I\'ll have to call security."', 'Threatening security escalates the situation when there is no danger.']
 ], a:3,
 k:'Angry family: name and acknowledge emotion, empathize, move to private space, give honest information; call security only for threats.'
},
{
 id:'et80', s:'Ethics & communication', d:'Ethics',
 q:'A 67-year-old woman who immigrated from Japan 14 months ago to live with her daughter is admitted after an ultrasound and CT performed for 2 months of right upper quadrant discomfort and weight loss revealed a 6 cm mass in the right hepatic lobe with two satellite lesions and portal lymphadenopathy. A core biopsy has returned, and the results are now available. She speaks conversational English sufficient for daily activities such as shopping and greetings, reads very little English, and has used her daughter to communicate at previous medical visits; a professional in-person Japanese medical interpreter is available in the hospital this afternoon. Her 41-year-old daughter, who is fluent in English and has power of attorney for her mother\'s finances but holds no health care proxy, meets the hospitalist in the corridor before rounds and asks that the biopsy result be given to her and her brother first. She explains that in their family serious medical news is customarily conveyed to the family, who then decide together how and when to tell the patient, that her mother cared for her own mother the same way, and that her mother has said more than once over the years that she would want her children to handle medical decisions if she became seriously ill. The daughter asks the physician not to say the word \'cancer\' in her mother\'s room. The patient is alert, fully oriented, scored 29 of 30 on a cognitive screen administered on admission with interpretation, has been asking the nurses what the test showed, and has not previously been asked how she wishes to receive information or who she wants involved.',
 labs:[['Imaging','6 cm hepatic mass, satellites, nodal disease'],['Biopsy result','available, not yet disclosed'],['English proficiency','conversational; reads little'],['Interpreter','professional, in person, available today'],['Cognitive screen','29/30 with interpretation'],['Orientation','full'],['Daughter\'s role','financial power of attorney only'],['Health care proxy','none designated'],['Patient\'s prior statements','family should handle decisions'],['Patient\'s current behavior','asking nurses about results']],
 ask:'What is the most appropriate next step?',
 c:[
  ['Wait until the patient\'s other children arrive', 'Delay is unnecessary; ask the patient her preference now.'],
  ['Tell the patient everything immediately because she has a right to know', 'She also has the right to decline information or delegate.'],
  ['Request a psychiatric evaluation for capacity', 'There is no reason to doubt her capacity.'],
  ['Use the daughter as interpreter to keep the conversation in the family', 'Family members should not interpret; use a professional interpreter.'],
  ['Ask the patient, with an interpreter, how she would like to receive information and whether she wants her family to make decisions', 'Correct. Respect for autonomy includes the right to delegate. The physician should ask the patient directly (with a professional interpreter) how much she wants to know and whether she wants her family to receive the information and make decisions. If she chooses that, the physician can respect it and document it.'],
  ['Tell the daughter the results and let her decide what to tell her mother', 'The patient must be asked first; the daughter cannot decide for a competent patient.']
 ], a:4,
 k:'Cultural requests for family-centered disclosure: ask the competent patient (with a professional interpreter) how she wants information shared; she may delegate.'
},
{
 id:'et81', s:'Ethics & communication', d:'Ethics',
 q:'A nurse on a busy medical ward gives a patient 10 times the intended dose of insulin. The patient becomes hypoglycemic but recovers fully with dextrose. Review finds that the electronic order displayed "10 units" in a small font next to "100 units/mL," two similar insulin pens were stored side by side, and the nurse was covering 8 patients during a staff shortage. She reported the error immediately. One manager wants to fire her to "send a message." Another nurse on a different unit was found to have repeatedly skipped required double-checks despite warnings.',
 ask:'Which approach best reflects a just culture?',
 c:[
  ['Require the first nurse to work extra shifts as a penalty', 'Punitive and unsafe.'],
  ['Console and support the first nurse while fixing the system problems (display, storage, staffing), and address the second nurse\'s at-risk or reckless behavior with coaching or discipline', 'Correct. Just culture distinguishes human error (console, fix systems), at-risk behavior (drift from safe practice; coach and remove incentives) and reckless behavior (conscious disregard of substantial risk; discipline). Punishing honest errors discourages reporting and leaves latent conditions in place. Root cause analysis looks for system causes; error reporting should be encouraged and non-punitive. Disclose the error to the patient.'],
  ['Hide the error from the patient because there was no lasting harm', 'Errors should be disclosed.'],
  ['Fire the first nurse so others are more careful', 'Punishing honest error reduces reporting and leaves causes unfixed.'],
  ['Focus only on retraining the first nurse', 'System factors must be fixed.'],
  ['Take no action with either nurse because errors are purely system problems', 'Individual accountability still applies to reckless or at-risk behavior.']
 ], a:1,
 k:'Just culture: human error → console + fix system; at-risk behavior → coach; reckless → discipline; encourage reporting; disclose errors.'
},
{
 id:'et82', s:'Ethics & communication', d:'Ethics',
 q:'A hospital convenes a root cause analysis after a 55-year-old man underwent arthroscopy on the wrong knee. The patient had been evaluated for 8 months of mechanical left knee pain with locking, and MRI confirmed a left medial meniscal tear; the clinic note, the booking request and the signed consent form all specified the left knee, and the patient had told the preoperative nurse that it was his left knee. The reconstruction of events shows the following: the surgical site was never marked, because the marker was not stocked in the preoperative bay that morning and the nurse intended to find one later; the patient received 2 mg of intravenous midazolam in the preoperative area 20 minutes before transfer, after which he was drowsy and could not reliably participate in verification; the operating room schedule was running 70 minutes behind and the circulating nurse was being pressed by the charge nurse to \'get going\'; the pre-incision pause was not performed because the surgeon was still scrubbing when the patient was positioned and the team believed it had already been done in the holding area; the right leg was prepped and draped first because of the way the patient had been positioned on the table by a technician who had not read the consent; and the surgeon, entering a fully draped field, proceeded on the exposed limb. The error was recognized 25 minutes into the case when diagnostic arthroscopy showed a normal meniscus. The analysis team is asked which single practice, reliably applied, would most likely have prevented the event.',
 labs:[['Documented operative side','left (clinic note, booking, consent)'],['Site marking','not performed'],['Sedation before verification','midazolam 2 mg, patient drowsy'],['Pre-incision pause','omitted'],['Schedule delay','70 minutes behind'],['Positioning','by technician who had not read consent'],['Prep and drape','right leg'],['Error recognized','25 minutes into procedure'],['Findings on wrong side','normal meniscus'],['Patient harm','unnecessary arthroscopy, anesthesia']],
 ask:'Which practice would most reliably have prevented this error?',
 c:[
  ['A universal protocol: confirm site with the awake patient, mark the site, and do a time-out with the whole team before incision', 'Correct. The universal protocol for preventing wrong-site, wrong-procedure and wrong-person surgery includes a preprocedure verification, marking of the operative site by the operating physician while the patient is awake and involved, and a time-out with all team members just before incision. These are system safeguards (forcing functions and checklists) rather than relying on individual memory.'],
  ['Asking the surgeon to review the chart more carefully', 'Individual vigilance is less reliable than standardized protocols.'],
  ['Hiring more surgeons to reduce schedule pressure', 'Staffing may help, but the missing protocol steps were the cause.'],
  ['Disciplining the surgeon so others are more careful', 'Blame does not fix the system; a just culture focuses on processes.'],
  ['Having the patient sign a second consent form', 'The consent was correct; the steps after it failed.'],
  ['Marking the site after the patient is asleep', 'Marking should involve the awake patient.']
 ], a:0,
 k:'Wrong-site surgery prevention: universal protocol (verification, site marking with awake patient, team time-out); system fixes over blame.'
},
{
 id:'et83', s:'Ethics & communication', d:'Behavioral science',
 q:'A 32-year-old man has been seeing a 30-year-old family physician every 3 months for the past year for management of stage 1 hypertension, now well controlled on lisinopril with home readings averaging 124/76 mm Hg. He is pleasant and adherent, has always attended his appointments, and has an otherwise unremarkable history. Over the last two visits the physician has noticed that he arrives early, asks personal questions about her weekend plans and whether she lives nearby, and has twice complimented her hair and clothing. At today\'s visit, after his blood pressure and laboratory results are reviewed, he says that he has been looking forward to the appointment all week, tells her three times in the course of 10 minutes that she looks beautiful, asks directly whether she is single, and then invites her to dinner at a restaurant he has chosen, saying he has already checked that it is near the clinic. He is not intoxicated, shows no disinhibition, confusion or pressured speech, has no psychiatric history and no history of threatening, stalking or boundary-violating behavior, and his tone throughout is friendly rather than hostile. The physician has no romantic interest whatsoever, feels uncomfortable, and is conscious that she is the only physician in the practice accepting new patients, that his hypertension is well controlled under her care, and that he has expressed appreciation for her previously. She wishes to continue caring for him if the boundary can be re-established, and she considers how to respond in the moment, whether to document the exchange, and whether to have a chaperone present at future visits.',
 labs:[['Blood pressure today','124/76 mm Hg'],['Duration of care','1 year, visits every 3 months'],['Adherence','good'],['Intoxication or disinhibition','absent'],['Psychiatric history','none'],['Threatening or stalking behavior','none'],['Physician\'s interest','none'],['Physician\'s preference','continue as his physician'],['Other physicians accepting patients','none in practice'],['Chaperone availability','available on request']],
 ask:'What is the most appropriate response by the physician?',
 c:[
  ['Report him to the police', 'There is no threat or crime.'],
  ['Accept the invitation since they are both adults', 'Dating a current patient is unethical.'],
  ['End the relationship and transfer his care immediately', 'A first episode can be handled by setting boundaries; transfer is for persistent problems.'],
  ['Politely but clearly say that she keeps a professional relationship with patients and redirect the visit to his care', 'Correct. Romantic or sexual relationships with current patients are never ethically acceptable. When a patient flirts, the physician should set a clear, respectful boundary and refocus on care. A chaperone can be used for exams if she feels uncomfortable. Transfer of care is reasonable only if the behavior continues and the relationship can no longer be therapeutic.'],
  ['Ignore the comments and continue the visit', 'Clear boundaries prevent misunderstanding.'],
  ['Tell him she will date him after she stops being his physician', 'This is still inappropriate and suggests a relationship.']
 ], a:3,
 k:'Patient flirts: set a clear, respectful professional boundary and redirect; use chaperone if needed; transfer care only if behavior persists.'
},
{
 id:'et84', s:'Ethics & communication', d:'Ethics',
 q:'During a regional outbreak of a highly transmissible respiratory virus, a 46-year-old man with laboratory-confirmed infection is admitted to a general medical ward with an oxygen saturation of 88% on room air, improving to 94% on 4 liters by nasal cannula, and is assigned to the teaching service. The ward has functioning negative-pressure isolation rooms, a full stock of fit-tested N95 respirators, eye protection, gowns and gloves, and an established donning and doffing protocol with trained observers; the institution\'s occupational health service reports that no clinician using this protocol has acquired the infection in the current wave, and an effective vaccine is available and has been administered to all staff, including the house staff, 4 months ago. A second-year internal medicine resident asks to speak with the attending privately before rounds. She explains that she is frightened of acquiring the infection and transmitting it to her household, which includes a 4-year-old and a 7-month-old, and asks to be excused from participating in this patient\'s care, suggesting that the intern or another resident take him. She is 29 years old, is fully vaccinated and boosted, is not pregnant, is not immunosuppressed, has no chronic cardiopulmonary or renal disease, takes no immunomodulating medication, and has been fit-tested for her respirator within the past year; neither of her children has a medical condition conferring high risk, and no household member is immunocompromised. The team is already short one resident, and reassigning the patient would place him with an intern who is in her first month of training and has not yet cared for a patient requiring this level of isolation.',
 labs:[['Patient oxygen saturation','88% room air, 94% on 4 L'],['Isolation facilities','negative-pressure room available'],['Personal protective equipment','fully stocked, fit-tested'],['Donning/doffing protocol','established, with observers'],['Occupational transmission with protocol','none reported this wave'],['Resident\'s vaccination','complete and boosted'],['Resident\'s risk factors','none (not pregnant, not immunosuppressed)'],['Household members','two young children, no high-risk conditions'],['Team staffing','short one resident'],['Alternative assignee','first-month intern']],
 ask:'What is the most appropriate response by the attending?',
 c:[
  ['Tell her that the risk to health care workers is zero', 'Risk is reduced, not eliminated; false reassurance is inappropriate.'],
  ['Allow her to care for him only by telephone', 'He needs direct care, and PPE is available.'],
  ['Acknowledge her fear, review protective measures, and explain that physicians have a duty to care for patients with infectious diseases when proper protection is available', 'Correct. Physicians have an ethical duty to treat patients regardless of their infection status. The duty is strongest when the risk can be reduced with appropriate PPE and training. Exceptions may apply to clinicians at high personal risk (e.g., severe immunosuppression, possibly pregnancy for some pathogens), and institutions owe staff protection, PPE and support.'],
  ['Assign all infectious patients only to staff without children', 'This is not a fair or sustainable policy.'],
  ['Excuse her because physicians may refuse any patient whose condition they fear', 'Refusing infectious patients out of fear violates professional duty.'],
  ['Report her to the program director for unprofessional conduct', 'Her concern deserves support and education, not punishment.']
 ], a:2,
 k:'Duty to treat: physicians must care for infectious patients when PPE/training reduce risk; exceptions for high-risk clinicians; institutions must protect staff.'
},
{
 id:'et85', s:'Ethics & communication', d:'Ethics',
 q:'During a severe pandemic surge, a hospital has one ventilator left and two patients who need it now. Patient A is a 45-year-old with severe pneumonia and no other medical problems, with a high estimated chance of survival with ventilation. Patient B is a 78-year-old with advanced heart failure, end-stage kidney disease and metastatic cancer, with a low chance of surviving to discharge even with ventilation. The hospital\'s crisis standards of care are in effect, and a triage team (not the treating physicians) makes allocation decisions.',
 ask:'Which principle should most guide the triage decision?',
 c:[
  ['Let the treating physicians of each patient argue the case', 'Separating triage from treating teams avoids conflict of interest.'],
  ['Allocate to whoever arrived first', 'First-come allocation does not maximize benefit in crisis standards.'],
  ['Allocate to the patient with more social value, such as a job', 'Social worth criteria are not ethical.'],
  ['Allocate to the older patient because he has waited longer in life', 'Age alone is not a just criterion; prognosis is.'],
  ['Allocate to the patient most likely to survive and benefit, using clinical criteria applied consistently', 'Correct. Under crisis standards of care, scarce resources are allocated to maximize benefit (lives saved) using objective clinical criteria such as likelihood of short-term survival. Decisions should be made by a separate triage team, applied consistently, and not based on social worth, wealth, race, disability alone or first-come status. Patients who do not receive the resource still receive palliative and other care.'],
  ['Allocate by lottery regardless of prognosis', 'Lotteries may break ties between similar patients, not replace prognosis.']
 ], a:4,
 k:'Scarce resource allocation (crisis standards): maximize benefit by objective survival likelihood; separate triage team; no social worth; all receive comfort care.'
},
{
 id:'et86', s:'Ethics & communication', d:'Ethics',
 q:'A 32-year-old woman, gravida 3 para 2, arrives on foot at the emergency department of a private, for-profit community hospital at 2 AM, accompanied by her sister. She is at 38 weeks and 4 days of gestation by a first-trimester ultrasound and reports regular painful contractions every 3 minutes for the past hour, increasing in intensity, with a sensation of pelvic pressure and a clear fluid leak 40 minutes ago. Her two previous labors were rapid: her first delivered 2 hours after the onset of regular contractions and her second within 45 minutes of arrival at a hospital. She has had no prenatal care in the past 8 weeks, has no insurance, and the registration clerk, after checking her information, tells her that the hospital \'is not in network\' and that she should take a taxi to the county hospital 25 minutes away, offering to call one and noting that the obstetrics unit there \'handles these cases\'. The clerk has not notified the triage nurse or the emergency physician, and no medical screening examination, vital signs, fetal heart rate assessment or cervical examination has been performed; the patient is standing at the registration window breathing through contractions. The hospital has a fully staffed labor and delivery unit with an obstetrician and anesthesiologist in house tonight, operating at half capacity. The emergency physician, walking past, overhears the exchange. The patient states she does not want to go anywhere else and feels she is about to deliver.',
 labs:[['Gestational age','38 weeks 4 days'],['Contractions','every 3 minutes, painful, 1 hour'],['Rupture of membranes','clear fluid, 40 minutes ago'],['Prior labors','both rapid (2 h, 45 min)'],['Medical screening examination','not performed'],['Fetal heart rate assessment','not performed'],['Insurance','none; hospital out of network'],['Distance to county hospital','25 minutes by taxi'],['On-site obstetric staffing','obstetrician and anesthesiologist in house'],['Labor unit capacity','half occupied']],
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
 q:'A 45-year-old woman who has been profoundly deaf since birth comes to the breast clinic to receive the results of a core needle biopsy of a 2.1 cm mass in the left breast, which show an invasive ductal carcinoma that is estrogen receptor positive and HER2 negative, together with a suspicious axillary node on ultrasound. American Sign Language is her first and primary language; she completed high school and reads English at roughly a sixth-grade level, can lip-read perhaps a third of spoken words under ideal conditions, and communicates with hearing colleagues at her workplace mainly through short written notes about concrete tasks. She has brought her 16-year-old son, who is a fluent native signer, and he immediately offers to interpret, saying he has done so at her previous appointments including the one where the biopsy was arranged. The clinic has a contract with a video remote interpreting service that can be connected within 10 minutes and an in-person certified medical ASL interpreter who could attend if the visit were moved to the following morning; the clinic is 30 minutes behind schedule and the surgeon has an operating room case at noon. The information to be conveyed includes the diagnosis, the implications of the abnormal node, the options of lumpectomy with radiation versus mastectomy, sentinel node biopsy, the likely need for endocrine therapy and possibly chemotherapy, and the need for her to make choices among them. The patient looks anxious, signs rapidly to her son, and then looks expectantly at the surgeon.',
 labs:[['Primary language','American Sign Language'],['English reading level','~6th grade'],['Lip-reading comprehension','~1/3 of words ideally'],['Diagnosis to convey','invasive ductal carcinoma, node positive'],['Decisions required','surgery type, nodal staging, systemic therapy'],['Accompanying person','16-year-old son, fluent signer'],['Video remote interpreting','available within 10 minutes'],['In-person certified interpreter','available next morning'],['Clinic running','30 minutes behind'],['Patient\'s hearing','profoundly deaf since birth']],
 ask:'What is the most appropriate way to communicate the diagnosis?',
 c:[
  ['Postpone telling her until she brings an adult relative', 'She deserves timely disclosure with a professional interpreter.'],
  ['Tell her son the diagnosis and ask him to tell her at home', 'This violates her privacy and autonomy.'],
  ['Speak slowly and clearly so she can read your lips', 'Lip reading captures only part of speech and is not reliable for complex news.'],
  ['Write the diagnosis on paper and hand it to her', 'Written notes alone are not adequate for this conversation.'],
  ['Let her son interpret since he is fluent and she trusts him', 'Minors should not interpret serious medical news.'],
  ['Arrange a qualified ASL medical interpreter (in person or by video) and speak directly to the patient', 'Correct. Patients who use sign language have the right to a qualified medical interpreter (required under disability law). Family members, especially minors, should not interpret because of accuracy, emotional burden and privacy concerns. Speak to the patient, not the interpreter, and check understanding. Lip reading and written notes are not adequate for complex, emotional conversations.']
 ], a:5,
 k:'Deaf patient: qualified ASL medical interpreter (in person or video), speak to the patient; not family or minors; lip reading/notes not adequate for serious news.'
},
{
 id:'gi86', s:'Gastrointestinal', d:'Anatomy',
 q:'Two newborns are examined in the delivery room. Baby A has loops of bowel protruding through a 3-cm defect just to the right of a normally inserted umbilical cord; the bowel is exposed, thickened and matted, with no covering membrane. Baby B has bowel and part of the liver protruding through the umbilical ring, covered by a thin translucent sac into which the umbilical cord inserts. Baby B also has a large tongue, a large body size and low blood glucose.',
 ex:[{t:'table',title:'Comparison',head:['Feature','Baby A','Baby B'],rows:[['Location','Right of umbilicus','Through umbilical ring'],['Covering','None','Peritoneum and amnion'],['Liver involved','No','Yes'],['Other anomalies','Rare','Common']]}],
 ask:'Which statement best explains Baby B\'s defect?',
 c:[
  ['Failure of the midgut to return to the abdomen after physiologic herniation during weeks 6–10', 'Correct. Omphalocele results from failure of the bowel to return to the abdomen after normal physiologic herniation into the umbilical cord. It is covered by peritoneum and amnion and is often linked to other anomalies and syndromes: trisomies 13 and 18, and Beckwith-Wiedemann syndrome (macroglossia, macrosomia, hypoglycemia, hemihypertrophy). Gastroschisis is a full-thickness wall defect beside the umbilicus without a sac, usually isolated.'],
  ['Failure of the urachus to close', 'A patent urachus leaks urine from the umbilicus.'],
  ['A full-thickness defect of the abdominal wall lateral to the umbilicus', 'This describes gastroschisis (Baby A).'],
  ['Weakness of the diaphragm allowing herniation', 'This describes congenital diaphragmatic hernia.'],
  ['Incomplete midgut rotation causing volvulus', 'This is malrotation.'],
  ['Persistence of the vitelline duct', 'This causes a Meckel diverticulum or vitelline fistula.']
 ], a:0,
 k:'Omphalocele: midgut fails to return; covered sac; liver often included; trisomy 13/18, Beckwith-Wiedemann. Gastroschisis: right of cord, no sac, usually isolated.'
},
{
 id:'gi87', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 41-year-old woman with a body mass index of 34 kg/m², hypertension and prediabetes has pursued supervised lifestyle modification for 9 months, including a 500 kcal daily deficit documented in a food diary and 180 minutes a week of brisk walking recorded on a tracker, with a weight loss of only 2.5 kg and a recent plateau. After discussion of options she is started on a capsule taken three times daily with each main meal that acts entirely within the gut lumen and is minimally absorbed; it forms a covalent bond with the serine residue at the active site of gastric and pancreatic triglyceride lipases, irreversibly inactivating them, so that approximately 30% of ingested triglyceride is not hydrolyzed to absorbable free fatty acids and monoglycerides and instead passes into the colon. Two weeks later she reports a cluster of new symptoms: oily orange spotting on her underwear that occurs without warning, frequent flatus that is often accompanied by a small discharge of oily material, urgency, and two or three loose, bulky, malodorous stools a day with a visible oil layer in the toilet. She has noticed that these effects are strikingly worse on days when she eats fried food or a cheese-heavy meal, and almost absent on days when she keeps fat intake low; on one occasion after a fast-food dinner she had fecal urgency and a small amount of soiling at work. She has no abdominal pain, no fever, no blood in the stool and no weight regain, having now lost a further 3 kg. Her physician counsels her to distribute fat intake across meals and to keep total fat below 30% of calories, and prescribes a daily multivitamin containing vitamins A, D, E, K and beta-carotene to be taken at bedtime, at least 2 hours apart from the capsules.',
 labs:[['Body mass index','34 kg/m²'],['Weight loss on lifestyle alone','2.5 kg over 9 months'],['Weight loss on drug (2 weeks)','3 kg'],['Stool character','bulky, oily, malodorous'],['Relationship to dietary fat','symptoms track fat intake'],['Abdominal pain / fever / blood','absent'],['Drug absorption','minimal, acts in gut lumen'],['Mechanism','covalent inhibition of lipase active site serine'],['Fraction of triglyceride unabsorbed','~30%'],['Supplement advised','ADEK multivitamin at bedtime']],
 ask:'Which mechanism best explains this drug\'s effect and side effects?',
 c:[
  ['Activation of GLP-1 receptors, slowing gastric emptying and reducing appetite', 'This describes semaglutide and liraglutide, which cause nausea.'],
  ['Blocking of intestinal cholesterol uptake via NPC1L1', 'This describes ezetimibe.'],
  ['Inhibition of SGLT2 in the kidney', 'This causes glucose in the urine and modest weight loss.'],
  ['Release of norepinephrine to suppress appetite', 'This describes phentermine.'],
  ['Inhibition of gastric and pancreatic lipases, so dietary triglycerides are not broken down and absorbed', 'Correct. Orlistat inhibits gastric and pancreatic lipases, cutting fat absorption by about 30%. Unabsorbed fat causes steatorrhea, oily spotting, fecal urgency and flatus, especially with high-fat meals. It can lower absorption of fat-soluble vitamins (A, D, E, K), so a multivitamin is taken at a separate time.'],
  ['Binding of bile acids in the gut', 'Bile acid resins mainly lower LDL.']
 ], a:4,
 k:'Orlistat: inhibits gastric/pancreatic lipase → ↓fat absorption; steatorrhea, oily spotting; ↓fat-soluble vitamins (give multivitamin separately).'
},
{
 id:'gi88', s:'Gastrointestinal', d:'Pathology',
 q:'A 19-year-old man has had abdominal pain for 18 hours. It began as a dull ache around his umbilicus and has now moved to the right lower quadrant, where it is sharp and constant. He has nausea, vomited once and has no appetite. His temperature is 38.1°C. Exam shows tenderness at a point two-thirds of the way from the umbilicus to the anterior superior iliac spine, with rebound tenderness. Pain in the right lower quadrant increases when the left lower quadrant is pressed.',
 labs:[['WBC','14,600/mm³ with left shift'],['Urinalysis','Normal']],
 ask:'Which mechanism best explains the shift of his pain from the periumbilical area to the right lower quadrant?',
 c:[
  ['The appendix migrates during inflammation', 'The appendix does not move.'],
  ['Psoas muscle spasm produces the umbilical pain', 'Psoas sign is pain with hip extension.'],
  ['Early visceral pain is referred to the T10 dermatome; later, inflammation irritates the parietal peritoneum, causing localized somatic pain', 'Correct. Appendicitis usually begins with luminal obstruction (fecalith or lymphoid hyperplasia), raising pressure and stretching the wall. Visceral afferents from the midgut enter the spinal cord at T10, so pain is felt diffusely around the umbilicus. As inflammation reaches the serosa and parietal peritoneum (somatic innervation), pain localizes to McBurney point. Rovsing sign and rebound reflect peritoneal irritation.'],
  ['The right kidney is inflamed', 'Normal urinalysis argues against kidney involvement.'],
  ['Perforation of the appendix is required for the pain to move', 'Pain usually moves before perforation, from peritoneal irritation.'],
  ['Pain from the cecum is referred to the umbilicus by the vagus nerve', 'Visceral pain travels with sympathetic afferents to T10.']
 ], a:2,
 k:'Appendicitis: obstruction → visceral pain at T10 (periumbilical) → parietal peritoneal irritation → localized RLQ (McBurney); Rovsing, psoas, obturator signs.'
},
{
 id:'gi89', s:'Gastrointestinal', d:'Physiology',
 q:'In a digestion experiment, healthy volunteers eat a standard meal containing 60 g of fat. Investigators then repeat the study after three different interventions and measure fecal fat over 72 hours. Normal fecal fat is under 7 g/day.',
 ex:[{t:'bar',title:'Fecal fat after a 60-g fat meal',cats:['Baseline','Drug blocking pancreatic lipase','Bile acid sequestration','Ileal resection model'],series:[{name:'Fecal fat (g/day)',vals:[4,22,15,18]}],y:{label:'g/day',min:0,max:30}}],
 ask:'Why does bile acid sequestration increase fecal fat even though lipase is active?',
 c:[
  ['Bile acids hydrolyze triglycerides directly', 'Lipase does the hydrolysis.'],
  ['Bile acids carry chylomicrons into the portal vein', 'Chylomicrons enter lymphatics.'],
  ['Bile acids are needed for apolipoprotein B-48 synthesis', 'Apo B-48 is made by enterocytes independent of bile.'],
  ['Without bile acids, fatty acids and monoglycerides cannot form micelles to reach the brush border', 'Correct. Pancreatic lipase (with colipase) breaks triglycerides into free fatty acids and 2-monoglycerides. Bile acids emulsify fat and form mixed micelles that carry these products across the unstirred water layer to enterocytes. Inside enterocytes they are re-esterified into triglycerides and packaged into chylomicrons, which enter lymphatics. Bile acids are reabsorbed in the terminal ileum (enterohepatic circulation), so ileal resection also causes fat malabsorption.'],
  ['Bile acids are needed to activate pancreatic lipase from its zymogen', 'Lipase is secreted active; colipase is activated by trypsin.'],
  ['Bile acids stimulate secretin release to neutralize acid', 'Secretin is released by acid in the duodenum.']
 ], a:3,
 k:'Fat digestion: lipase/colipase → FFA + monoglycerides; bile acid micelles carry them to enterocytes; re-esterified into chylomicrons → lymph. Ileal resection breaks bile recycling.'
},
{
 id:'gi90', s:'Gastrointestinal', d:'Pathology',
 q:'A 22-year-old man presents with 2 months of intermittent bright red rectal bleeding mixed with loose stools, three to five times a day, with mild crampy lower abdominal pain and no weight loss. His father died of colorectal cancer at the age of 38 after having had \'his whole colon out\' in his twenties, and a paternal aunt died of an abdominal tumor at 44; no relative has had genetic testing. On examination he is well with a soft, non-tender abdomen and no palpable mass; rectal examination shows fresh blood on the glove. Colonoscopy shows more than 500 sessile and pedunculated polyps ranging from 2 to 12 mm carpeting the entire colon and rectum with normal intervening mucosa, and biopsies of eight of them show tubular and tubulovillous adenomas with low-grade dysplasia and one focus of high-grade dysplasia. Further examination reveals three hard, non-tender, bony protuberances of the mandible and one of the frontal bone, confirmed on panoramic radiography as dense cortical osteomas, together with four firm, mobile, 1 to 2 cm subcutaneous cysts on the back and scalp with central punctae, consistent with epidermoid cysts, and a firm, fixed, non-tender 6 cm mass in the right anterior abdominal wall that on MRI is a desmoid-type fibromatosis. Dilated ophthalmologic examination shows multiple discrete, pigmented, oval patches with depigmented halos in both fundi, consistent with congenital hypertrophy of the retinal pigment epithelium. Upper endoscopy demonstrates multiple fundic gland polyps and two small duodenal adenomas. Germline sequencing is sent, and immunohistochemistry of a resected polyp shows nuclear and cytoplasmic accumulation of beta-catenin.',
 labs:[['Polyp count','>500'],['Polyp histology','tubular/tubulovillous adenomas, one high-grade focus'],['Jaw and skull lesions','multiple osteomas'],['Skin lesions','four epidermoid cysts'],['Abdominal wall mass','6 cm desmoid fibromatosis'],['Ophthalmologic examination','congenital hypertrophy of retinal pigment epithelium'],['Upper endoscopy','fundic gland polyps, duodenal adenomas'],['Paternal history','colorectal cancer, died at 38'],['Beta-catenin immunostain','nuclear and cytoplasmic accumulation'],['Inheritance pattern','autosomal dominant']],
 ask:'Which genetic change is most likely responsible?',
 c:[
  ['Biallelic MUTYH mutation', 'MUTYH-associated polyposis is autosomal recessive; his father was affected at a young age.'],
  ['Germline STK11 mutation', 'Peutz-Jeghers causes hamartomatous polyps and lip pigmentation.'],
  ['Germline mutation of a DNA mismatch repair gene', 'This is Lynch syndrome, with few polyps.'],
  ['Somatic KRAS mutation in a single polyp', 'This is a later step in sporadic cancer, not inherited polyposis.'],
  ['Germline SMAD4 or BMPR1A mutation', 'This causes juvenile polyposis.'],
  ['Germline mutation of APC, a tumor suppressor that normally helps degrade β-catenin', 'Correct. Familial adenomatous polyposis (autosomal dominant) results from germline APC mutation on chromosome 5q. Loss of APC lets β-catenin build up and drive Wnt target genes. Hundreds to thousands of polyps appear in the teens and cancer is nearly certain without prophylactic colectomy. Gardner syndrome adds osteomas, epidermoid cysts and desmoid tumors; Turcot syndrome adds brain tumors.']
 ], a:5,
 k:'FAP: AD germline APC (5q) → β-catenin buildup; 100s–1000s of adenomas; prophylactic colectomy. Gardner: + osteomas, cysts, desmoids. Turcot: + brain tumors.'
},
{
 id:'gi91', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 69-year-old woman with osteoarthritis of both knees comes to the emergency department after vomiting dark material that looks like coffee grounds and passing black stools. For 3 months she has taken naproxen 500 mg twice daily, plus over-the-counter ibuprofen on bad days, and low-dose aspirin for primary prevention. She has had mild epigastric discomfort but thought it was indigestion. She does not drink alcohol and has no history of ulcers. Pulse is 108/min and blood pressure is 98/60 mm Hg. Hemoglobin is 8.2 g/dL. Endoscopy shows a 1.5-cm clean-based ulcer in the gastric antrum and several small erosions. Biopsies show no Helicobacter pylori and no cancer.',
 ask:'Which mechanism best explains how her medications caused the ulcer?',
 c:[
  ['Inhibition of COX-2 in parietal cells increases histamine release', 'Mucosal protection depends mainly on COX-1; COX-2 selective drugs carry less ulcer risk.'],
  ['Infection with H. pylori enhanced by NSAIDs', 'Biopsies show no H. pylori.'],
  ['Inhibition of COX-1 reduces mucosal prostaglandins (PGE2, PGI2), lowering mucus and bicarbonate secretion and mucosal blood flow while acid secretion rises', 'Correct. Gastric prostaglandins made by COX-1 maintain mucosal defense: they stimulate mucus and bicarbonate, keep mucosal blood flow up, aid epithelial repair and inhibit parietal cell acid secretion. NSAIDs and aspirin block this systemically (and also cause direct topical injury), and combining several NSAIDs with aspirin, older age and anticoagulants add to the risk. NSAID ulcers are more often gastric. Prevention includes stopping NSAIDs, using the lowest dose, a proton pump inhibitor, or misoprostol (a PGE1 analog).'],
  ['Stimulation of gastrin release from antral G cells', 'NSAIDs do not directly stimulate gastrin; that pattern is seen with gastrinomas.'],
  ['Inhibition of platelet thromboxane causes ulcers by direct bleeding into the mucosa', 'Reduced thromboxane makes ulcers bleed more but does not create them.'],
  ['Increased leukotriene production causes mucosal vasoconstriction and ulcer formation', 'Shunting to leukotrienes explains aspirin-exacerbated respiratory disease, not ulcers.'],
  ['Inhibition of the proton pump rebound after stopping antacids', 'She was not taking acid suppressants.']
 ], a:2,
 k:'NSAID ulcers: COX-1 inhibition → ↓PGE2/PGI2 → ↓mucus, HCO3⁻, blood flow, ↑acid; gastric > duodenal; risk with aspirin, age, anticoagulants; prevent with PPI or misoprostol.'
},
{
 id:'gi92', s:'Gastrointestinal', d:'Microbiology',
 q:'A 14-month-old boy in daycare has had vomiting followed by profuse watery, non-bloody diarrhea for 3 days, with low-grade fever. Several other children at the daycare are ill. It is February. He has dry mucous membranes, decreased tears and has had fewer wet diapers. He has not had all of his vaccines. A stool antigen test is positive. Electron microscopy of stool shows a wheel-shaped virus with a double-layered capsid.',
 labs:[['Sodium','148 mEq/L'],['Bicarbonate','16 mEq/L'],['BUN','24 mg/dL'],['Stool WBC','Absent']],
 ask:'Which statement about this virus is most accurate?',
 c:[
  ['It is a protozoan that causes greasy diarrhea from daycare exposure', 'This describes Giardia.'],
  ['It is a segmented double-stranded RNA virus that damages small intestinal villi', 'Correct. Rotavirus (Reoviridae) is a nonenveloped, segmented dsRNA virus and a leading cause of severe dehydrating diarrhea in young children, peaking in winter and spread in daycares. It infects villous enterocytes, causing malabsorption and secretory diarrhea (enterotoxin NSP4). A live oral vaccine prevents it; vaccination carries a small risk of intussusception.'],
  ['It is a single-stranded positive RNA virus causing cruise ship outbreaks in adults', 'This describes norovirus.'],
  ['It is a bacterium producing Shiga toxin', 'This causes bloody diarrhea.'],
  ['It is a nonenveloped DNA virus causing conjunctivitis', 'This describes adenovirus.'],
  ['It is an enveloped DNA virus that stays latent in neurons', 'This describes herpesviruses.']
 ], a:1,
 k:'Rotavirus: segmented dsRNA, nonenveloped, wheel-shaped; winter daycare diarrhea in young children; villous damage; live oral vaccine (intussusception risk).'
},
{
 id:'gi93', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 48-year-old man presents with 4 months of burning, gnawing epigastric pain that wakes him at 2 or 3 AM, is relieved within minutes by eating or by drinking milk, and returns 2 to 3 hours after a meal; he has been taking over-the-counter antacids up to six times a day with partial relief. He has lost no weight, has no dysphagia, vomiting, melena or anemia, and takes no nonsteroidal anti-inflammatory drugs or aspirin. Upper endoscopy shows a 1.2 cm clean-based ulcer in the duodenal bulb with no stigmata of recent hemorrhage, no gastric ulcer and no mass; antral biopsies show curved and seagull-shaped gram-negative rods within the surface mucus layer with a dense neutrophilic and lymphoplasmacytic gastritis, and a rapid urease test turns bright pink within 20 minutes. His medication history is important: 14 months ago he received a 5-day course of clarithromycin for community-acquired pneumonia, and at age 16 he developed generalized urticaria within an hour of a dose of amoxicillin, which has been recorded as a penicillin allergy ever since; he has never had an anaphylactic reaction or angioedema and has not been formally tested. Because of prior macrolide exposure and the penicillin allergy, his physician prescribes a 14-day, four-drug regimen consisting of a twice-daily proton pump inhibitor, tetracycline 500 mg four times daily, metronidazole 500 mg three times daily, and a fourth agent that is a heavy-metal salt with both mucosal-protective and direct antibacterial activity, taken four times daily. He is warned to avoid alcohol. Five days into therapy he telephones the office alarmed because he has looked in the mirror and found that his tongue has turned black and furry, and his stools have become uniformly jet black, although he has no abdominal pain, no dizziness, no vomiting and no change in the ulcer symptoms, which have improved.',
 labs:[['Endoscopy','1.2 cm clean-based duodenal ulcer'],['Rapid urease test','positive in 20 minutes'],['Biopsy','curved gram-negative rods, active gastritis'],['Prior macrolide exposure','clarithromycin, 14 months ago'],['Penicillin allergy','urticaria at age 16'],['Hemoglobin','14.6 g/dL (unchanged)'],['Stool occult blood','negative'],['Regimen','PPI, tetracycline, metronidazole, plus a fourth agent'],['New findings','black tongue and black stools'],['Symptoms','improving; no pain or dizziness']],
 ask:'Which drug in the regimen best explains the black tongue and stools?',
 c:[
  ['Upper GI bleeding from the ulcer', 'Bismuth is the likely benign cause; bleeding would cause symptoms such as dizziness and anemia.'],
  ['Metronidazole', 'Metronidazole causes a metallic taste and disulfiram-like reaction.'],
  ['Omeprazole', 'PPIs do not cause black stools.'],
  ['Bismuth subsalicylate, which coats ulcer bases and is antibacterial', 'Correct. Bismuth quadruple therapy (PPI + bismuth + tetracycline + metronidazole) is preferred for H. pylori when clarithromycin resistance is likely (prior macrolide use) or penicillin allergy. Bismuth binds the ulcer base, protects mucosa and has antibacterial effects. It turns the tongue and stools black (harmless, but can be mistaken for melena).'],
  ['Tetracycline', 'Tetracycline can cause photosensitivity and GI upset.'],
  ['Clarithromycin', 'Clarithromycin is not in this regimen and does not darken stool.']
 ], a:3,
 k:'H. pylori bismuth quadruple therapy (PPI + bismuth + tetracycline + metronidazole) for macrolide exposure or penicillin allergy; bismuth → black tongue/stool.'
},
{
 id:'gi94', s:'Gastrointestinal', d:'Pathology',
 q:'A 19-year-old man has had repeated episodes of acute pancreatitis since age 9, with epigastric pain radiating to the back and elevated lipase. He does not drink alcohol, has no gallstones on repeated ultrasounds, and his triglyceride and calcium levels are normal. He takes no medications. His father and paternal grandmother both had recurrent pancreatitis starting in childhood, and his grandmother died of pancreatic cancer at 58. Now he has 6 months of greasy, foul-smelling stools that float, weight loss and new fasting glucose of 142 mg/dL. CT shows a small atrophic pancreas with diffuse calcifications and a dilated, irregular main pancreatic duct.',
 labs:[['Fecal elastase','45 µg/g (normal >200)'],['Lipase (today)','normal'],['HbA1c','7.0%'],['Sweat chloride','22 mmol/L (normal)'],['IgG4','normal']],
 ask:'Which mechanism best explains his disease?',
 c:[
  ['Gallstones obstruct the ampulla', 'No gallstones on imaging.'],
  ['A gain-of-function mutation in cationic trypsinogen (PRSS1) makes trypsin resistant to inactivation, so it autodigests the pancreas repeatedly, leading to chronic pancreatitis', 'Correct. Hereditary pancreatitis: autosomal dominant PRSS1 mutations (e.g., R122H) cause premature or persistent trypsin activity inside the pancreas, because trypsin can no longer cleave and inactivate itself. Recurrent acute pancreatitis from childhood progresses to chronic pancreatitis with calcifications, exocrine insufficiency (steatorrhea, low fecal elastase; treat with pancreatic enzymes) and endocrine insufficiency (type 3c diabetes). Lifetime pancreatic cancer risk is markedly increased. SPINK1 (trypsin inhibitor) and CFTR variants are other genetic causes.'],
  ['Thick secretions from CFTR dysfunction obstruct ducts', 'Sweat chloride is normal and there are no lung symptoms.'],
  ['Alcohol increases protein plugs in ducts', 'He does not drink.'],
  ['IgG4-positive plasma cells infiltrate the pancreas', 'IgG4 is normal; autoimmune pancreatitis causes a sausage-shaped pancreas.'],
  ['Hypertriglyceridemia triggers lipase-mediated injury', 'Triglycerides are normal.']
 ], a:1,
 k:'Hereditary pancreatitis: AD PRSS1 gain of function (trypsin resists inactivation) → recurrent acute → chronic pancreatitis, exocrine/endocrine insufficiency, pancreatic cancer risk.'
},
{
 id:'gi95', s:'Gastrointestinal', d:'Physiology',
 q:'Two adults are evaluated for chronic watery diarrhea. Patient A is a 34-year-old woman whose diarrhea began after a trip abroad and is worse with milk products; it stops when she fasts for 48 hours. Patient B is a 52-year-old man with flushing, wheezing and diarrhea that continues during fasting. Stool electrolytes are measured in both.',
 ex:[{t:'table',title:'Stool studies',head:['Test','Patient A','Patient B'],rows:[['Stool sodium (mEq/L)','30','95'],['Stool potassium (mEq/L)','25','45'],['Stool osmolality (mOsm/kg)','290','290'],['Stool pH','5.2','7.0']]}],
 ask:'What is Patient A\'s stool osmotic gap, and what does it suggest?',
 c:[
  ['235 mOsm/kg, suggesting inflammatory diarrhea', 'This subtracts Na + K once; the gap does not diagnose inflammation.'],
  ['180 mOsm/kg, suggesting secretory diarrhea', 'A high gap points to osmotic diarrhea.'],
  ['180 mOsm/kg, suggesting osmotic diarrhea from unabsorbed solutes', 'Correct. Osmotic gap = 290 − 2 × (Na + K). For A: 290 − 2 × (30 + 25) = 180 (>125, osmotic). For B: 290 − 2 × (95 + 45) = 10 (<50, secretory). Osmotic diarrhea (lactose intolerance, laxatives, malabsorption) stops with fasting; acidic stool pH suggests carbohydrate malabsorption. Secretory diarrhea (carcinoid, VIPoma, cholera) persists during fasting.'],
  ['10 mOsm/kg, suggesting secretory diarrhea', 'This is Patient B\'s gap.'],
  ['55 mOsm/kg, suggesting secretory diarrhea', 'This uses Na + K without doubling.'],
  ['0 mOsm/kg, suggesting normal stool', 'The calculation is incorrect.']
 ], a:2,
 k:'Stool osmotic gap = 290 − 2(Na + K); >125 osmotic (stops with fasting, e.g., lactose intolerance), <50 secretory (persists with fasting, e.g., carcinoid, VIPoma, cholera).'
},
{
 id:'gi96', s:'Gastrointestinal', d:'Pathology',
 q:'A male newborn born at 29 weeks of gestation weighing 1,150 g is in the neonatal intensive care unit. He was fed his mother\'s pumped milk by tube with feeds increased steadily, plus some formula when supply was short. On day 12, he develops feeding intolerance with green gastric residuals, abdominal distension, bloody stools and episodes of apnea and bradycardia. Temperature is unstable. The abdomen is distended and tender with visible bowel loops and redness of the abdominal wall. An abdominal x-ray shows dilated bowel loops with bubbly and linear lucencies within the bowel walls and branching lucencies over the liver. Feeds are stopped, a nasogastric tube is placed, and IV antibiotics are started.',
 labs:[['Leukocyte count','3,200/µL'],['Platelets','64,000/µL'],['Arterial pH','7.21'],['Lactate','4.6 mmol/L'],['Blood culture','Pending']],
 ask:'Which process best explains this condition?',
 c:[
  ['A telescoping segment of ileum into the colon', 'Intussusception occurs mostly at 6 months to 3 years.'],
  ['Immature intestinal barrier and immune responses, abnormal bacterial colonization and feeding of the gut lead to mucosal inflammation and ischemic necrosis, with gas from bacteria entering the bowel wall (pneumatosis intestinalis) and portal veins', 'Correct. Necrotizing enterocolitis mainly affects preterm infants, typically in the terminal ileum and proximal colon, after feeds begin. Immaturity of the mucosal barrier, exaggerated TLR4 signaling to bacteria, dysbiosis and reduced blood flow regulation cause inflammation and coagulative necrosis. Pneumatosis intestinalis and portal venous gas are typical, and pneumoperitoneum means perforation and need for surgery. Human milk feeding lowers the risk. Treatment is bowel rest, decompression and broad antibiotics.'],
  ['Failed recanalization of the duodenum', 'Duodenal atresia causes bilious vomiting in the first day with a double-bubble sign.'],
  ['Thick meconium from cystic fibrosis obstructing the ileum', 'Meconium ileus presents in the first days of life with obstruction, not bloody stools at 2 weeks.'],
  ['Failure of neural crest cells to reach the distal colon', 'Hirschsprung disease causes delayed meconium and distension but not pneumatosis and bloody stools in a preterm infant.'],
  ['Incomplete midgut rotation with twisting around the superior mesenteric artery', 'Malrotation with volvulus causes bilious vomiting and can cause ischemia, but pneumatosis in a feeding preterm infant suggests NEC.'],
  ['Toxin-producing Clostridioides difficile colitis', 'Newborns are commonly colonized by C. difficile without disease.']
 ], a:1,
 k:'Necrotizing enterocolitis: preterm, after enteral feeds; terminal ileum/colon necrosis; pneumatosis intestinalis, portal venous gas, free air = perforation; bowel rest, antibiotics; breast milk protective.'
},
{
 id:'gp91', s:'General principles', d:'Microbiology',
 q:'In a virology lab, a student tests four viral samples for their ability to survive treatment with ether and detergent. Each sample is treated, then used to infect cultured cells. Infectivity is measured as plaque-forming units compared with untreated controls. The student also notes which viruses are spread mainly by the fecal-oral route.',
 ex:[{t:'bar',title:'Infectivity after ether/detergent treatment (% of control)',cats:['Virus 1','Virus 2','Virus 3','Virus 4'],series:[{name:'Remaining infectivity (%)',vals:[96,2,91,1]}],y:{label:'%',min:0,max:100}}],
 ask:'Viruses 2 and 4 lost infectivity most likely because they have which structure?',
 c:[
  ['A reverse transcriptase enzyme', 'This does not affect ether sensitivity.'],
  ['A segmented RNA genome', 'Segmentation affects reassortment, not ether sensitivity.'],
  ['A double-stranded DNA genome', 'Genome type does not determine ether sensitivity.'],
  ['A protein capsid without an envelope', 'Naked capsid viruses resist ether (Viruses 1 and 3).'],
  ['A lipid envelope derived from host cell membranes', 'Correct. Enveloped viruses (e.g., herpesviruses, influenza, HIV) have a lipid bilayer from the host membrane that contains viral glycoproteins needed for attachment. Ether and detergents dissolve it, destroying infectivity. Naked (nonenveloped) viruses, such as norovirus, rotavirus, poliovirus, hepatitis A and adenovirus, resist ether, acid and drying, which helps fecal-oral spread.'],
  ['An icosahedral symmetry', 'Both enveloped and naked viruses can be icosahedral.']
 ], a:4,
 k:'Enveloped viruses (host membrane lipid) are killed by ether/detergent, drying and acid; naked viruses resist them and spread fecal-orally (polio, HAV, noro, rota, adeno).'
},
{
 id:'gp92', s:'General principles', d:'Physiology',
 q:'A physiology class reviews four patients with swelling. Patient A has heart failure with leg edema and jugular venous distension. Patient B has nephrotic syndrome with an albumin of 1.6 g/dL. Patient C has a bee sting with local swelling and redness. Patient D had axillary lymph node removal for breast cancer and has a firm, swollen arm that does not pit.',
 ex:[{t:'table',title:'Starling forces',head:['Force','Effect on filtration'],rows:[['Capillary hydrostatic pressure (Pc)','Pushes fluid out'],['Interstitial hydrostatic pressure (Pi)','Pushes fluid in'],['Plasma oncotic pressure (πc)','Pulls fluid in'],['Interstitial oncotic pressure (πi)','Pulls fluid out'],['Capillary permeability (Kf)','Increases filtration']]}],
 ask:'Which change best explains Patient B\'s edema?',
 c:[
  ['Increased interstitial hydrostatic pressure', 'This would reduce filtration.'],
  ['Increased capillary permeability', 'This is Patient C.'],
  ['Lymphatic obstruction', 'This is Patient D.'],
  ['Increased plasma oncotic pressure', 'This would reduce edema.'],
  ['Increased capillary hydrostatic pressure', 'This is Patient A.'],
  ['Decreased plasma oncotic pressure', 'Correct. Low albumin (nephrotic syndrome, liver failure, malnutrition) lowers plasma oncotic pressure, so less fluid returns to capillaries. Heart failure raises capillary hydrostatic pressure (Patient A). Inflammation and histamine raise capillary permeability (Patient C). Lymphatic obstruction causes lymphedema with high interstitial protein (Patient D).']
 ], a:5,
 k:'Edema: ↑Pc (HF, venous obstruction), ↓πc (nephrotic, cirrhosis, malnutrition), ↑Kf (inflammation, burns, sepsis), lymphatic obstruction (lymphedema).'
},
{
 id:'gp93', s:'General principles', d:'Pharmacology',
 q:'A 28-year-old woman has dysuria and urinary frequency for 2 days. She is treated with a combination oral antibiotic. A week later she has a rash. Her physician notes the drug combination blocks two sequential steps in bacterial synthesis of a cofactor needed to make nucleotides; humans get this cofactor from the diet instead.',
 ex:[{t:'table',title:'Folate pathway',head:['Step','Enzyme','Drug'],rows:[['PABA → dihydropteroate','Dihydropteroate synthase','Drug 1'],['Dihydrofolate → tetrahydrofolate','Dihydrofolate reductase','Drug 2']]}],
 ask:'Which statement about this combination is most accurate?',
 c:[
  ['Drug 1 is a PABA analog that inhibits dihydropteroate synthase; Drug 2 inhibits bacterial dihydrofolate reductase', 'Correct. Trimethoprim-sulfamethoxazole blocks sequential steps of bacterial folate synthesis: sulfonamides (PABA analogs) inhibit dihydropteroate synthase; trimethoprim inhibits bacterial DHFR. Together they are bactericidal. Side effects: rashes (including Stevens-Johnson syndrome), hemolysis in G6PD deficiency, hyperkalemia (trimethoprim blocks ENaC), raised creatinine, kernicterus in newborns, and megaloblastic anemia.'],
  ['Both drugs inhibit bacterial cell wall synthesis', 'These drugs act on folate synthesis.'],
  ['Both drugs inhibit DNA gyrase', 'This describes fluoroquinolones.'],
  ['Drug 1 inhibits human DHFR like methotrexate', 'Trimethoprim, not the sulfonamide, inhibits DHFR, and it targets the bacterial enzyme.'],
  ['Drug 1 causes hypokalemia by acting as a diuretic', 'Trimethoprim causes hyperkalemia.'],
  ['Drug 2 binds the 30S ribosome', 'This describes aminoglycosides and tetracyclines.']
 ], a:0,
 k:'TMP-SMX: sulfonamide (PABA analog, dihydropteroate synthase) + trimethoprim (bacterial DHFR); SJS, G6PD hemolysis, hyperkalemia, kernicterus.'
},
{
 id:'gp94', s:'General principles', d:'Histology',
 q:'In a cell biology laboratory, cultured primary rat hepatocytes are shifted from complete medium to Hanks balanced salt solution lacking amino acids, glucose and serum growth factors, and are followed over 6 hours. Within 60 minutes, immunoblotting shows dephosphorylation of ribosomal protein S6 kinase and of 4E-BP1, indicating loss of signaling through a nutrient-sensing kinase complex, and a lipidated form of a small ubiquitin-like protein appears and increases progressively. Fluorescence microscopy shows this protein redistributing from a diffuse cytosolic pattern into dozens of discrete puncta per cell, and electron microscopy shows crescent-shaped double-membrane structures elongating around portions of cytoplasm, ribosomes and whole mitochondria, closing to form spherical double-membrane vesicles 0.5 to 1.5 micrometers across; by 3 hours these vesicles are seen fused with single-membrane organelles whose lumens are acidic on lysotracker staining and which contain cathepsin and acid phosphatase, with their inner membranes and contents undergoing degradation. Long-lived protein degradation measured by pulse-chase increases threefold and free intracellular amino acid concentrations are maintained. Treating well-fed cells with rapamycin, which inhibits the same nutrient-sensing kinase, reproduces the entire sequence without any nutrient withdrawal, whereas adding bafilomycin blocks the final degradative step and causes the double-membrane vesicles to accumulate. Cells bearing a knockout of a gene required for formation of these vesicles show no puncta, no lipidation and no increase in protein degradation on starvation; they deplete their intracellular amino acid pools, activate caspase-3 and die within 8 hours of starvation, far faster than wild-type cells, which survive more than 24 hours.',
 labs:[['S6 kinase and 4E-BP1','Dephosphorylated within 60 minutes'],['Lipidated marker protein','Progressively increased'],['Fluorescence pattern','Diffuse to dozens of puncta'],['Vesicle membranes','Double, 0.5-1.5 micrometers'],['Vesicle contents','Cytosol, ribosomes, whole mitochondria'],['Fusion partner','Acidic, cathepsin-containing organelle'],['Long-lived protein degradation','Increased 3-fold'],['Effect of rapamycin in fed cells','Reproduces the sequence'],['Effect of bafilomycin','Vesicles accumulate undegraded'],['Knockout cells on starvation','Die within 8 hours']],
 ask:'Which process are the investigators observing?',
 c:[
  ['Endocytosis of extracellular material', 'This takes in material from outside the cell.'],
  ['Necrosis, with cell swelling and membrane rupture', 'Necrosis is not regulated this way.'],
  ['Apoptosis, with caspase activation and DNA fragmentation', 'Apoptosis causes cell shrinkage and apoptotic bodies.'],
  ['Exocytosis of secretory granules', 'This releases material from the cell.'],
  ['Autophagy, in which autophagosomes deliver cell contents to lysosomes for degradation', 'Correct. During nutrient deprivation, mTOR is inhibited, triggering autophagy: double-membrane autophagosomes (formed with proteins such as LC3 and Atg genes) engulf cytoplasm and organelles and fuse with lysosomes. Acid hydrolases break down contents, recycling nutrients. Autophagy also clears damaged organelles and is involved in neurodegenerative disease, aging and cancer.'],
  ['Proteasomal degradation of ubiquitinated proteins', 'Proteasomes degrade individual proteins, not organelles.']
 ], a:4,
 k:'Autophagy: starvation/↓mTOR → double-membrane autophagosomes engulf cytoplasm/organelles → fuse with lysosomes → recycling.'
},
{
 id:'gp95', s:'General principles', d:'Pharmacology',
 q:'A 34-year-old woman comes to the emergency department from a wedding reception because of a severe reaction that began 20 minutes after she drank two glasses of white wine. Three days ago she was prescribed a 7-day course of an oral nitroimidazole antibiotic for bacterial vaginosis diagnosed on the basis of a thin gray discharge, a vaginal pH of 5.2, a positive whiff test and clue cells on wet mount, and she has taken every dose as directed; she was given written instructions she admits she did not read closely. Within 20 minutes of the first glass she developed intense flushing of the face, neck and upper chest with a sensation of heat, a severe throbbing bitemporal headache, profound nausea with three episodes of vomiting, palpitations, dyspnea and lightheadedness. Temperature is 36.9 C, pulse is 118/min, respirations are 22/min, and blood pressure is 96/58 mm Hg; oxygen saturation is 98% on room air. She is flushed and diaphoretic with warm, dry skin and no urticaria, no lip or tongue angioedema, no stridor and no wheeze, and her serum tryptase measured 90 minutes after onset is normal, making an IgE-mediated anaphylactic reaction unlikely. She has no prior history of alcohol intolerance, no Asian ancestry with facial flushing on alcohol, takes no disulfiram, no cephalosporin and no sulfonylurea, and has had no recent mushroom ingestion. She improves over 4 hours with intravenous fluids and antiemetics alone. She also mentions that since starting the antibiotic she has had a persistent unpleasant metallic taste and that her urine has looked darker than usual.',
 labs:[['Serum tryptase (90 min after onset)','4 ng/mL (<11)'],['Pulse','118/min'],['Blood pressure','96/58 mm Hg'],['Oxygen saturation','98% on room air'],['Urticaria and angioedema','Absent'],['Wheeze or stridor','Absent'],['Ethanol','84 mg/dL'],['Blood acetaldehyde','Elevated'],['Vaginal pH at diagnosis','5.2 (3.8-4.5)'],['Wet mount','Clue cells present']],
 ask:'Which mechanism best explains her reaction?',
 c:[
  ['Inhibition of cytochrome P450 raising ethanol concentration', 'The key effect is acetaldehyde buildup.'],
  ['Inhibition of aldehyde dehydrogenase, causing acetaldehyde to build up', 'Correct. Metronidazole (used for bacterial vaginosis, trichomoniasis, Giardia, amoebae, C. difficile and anaerobes) can cause a disulfiram-like reaction with alcohol. Blocking aldehyde dehydrogenase leads to acetaldehyde buildup, causing flushing, headache, nausea, vomiting and tachycardia. Patients should avoid alcohol during treatment and for a few days afterward. Other drugs with this effect include some cephalosporins and procarbazine.'],
  ['Serotonin excess from MAO inhibition', 'This occurs with linezolid and serotonergic drugs.'],
  ['IgE-mediated allergy to the antibiotic', 'Symptoms were triggered by alcohol, not the drug alone.'],
  ['Histamine release from mast cells', 'This explains red man syndrome with vancomycin.'],
  ['Inhibition of alcohol dehydrogenase, raising ethanol levels', 'This would prolong intoxication, not cause acetaldehyde symptoms; fomepizole acts this way.']
 ], a:1,
 k:'Metronidazole + alcohol → disulfiram-like reaction (ALDH inhibition → acetaldehyde): flushing, headache, nausea, tachycardia; metallic taste. Also some cephalosporins, procarbazine.'
},
{
 id:'gp96', s:'General principles', d:'Pathology',
 q:'In a human inflammation study approved by an institutional review board, 10 micrograms of purified bacterial lipopolysaccharide is injected intradermally into the volar forearm of a healthy volunteer, and the site is observed by intravital capillaroscopy, laser Doppler flowmetry and serial sampling over 6 hours. In the first 10 to 30 seconds, flowmetry records a transient fall in cutaneous blood flow with visible blanching of the injection site. Over the next 5 to 15 minutes, flow rises to four times baseline and the site becomes visibly red and measurably warmer by 1.8 C by infrared thermography, with capillaroscopy showing dilated arterioles and engorged capillary beds and a measured fall in local vascular resistance. From about 20 minutes a palpable, non-pitting swelling develops, reaching 11 mm in diameter by 2 hours, and the skin becomes tender. Interstitial fluid aspirated from the swollen area at 90 minutes has a protein concentration of 4.6 g/dL against a plasma value of 7.0, a specific gravity of 1.026, a lactate dehydrogenase ratio to serum of 0.8 and abundant nucleated cells, and intravenously injected fluorescent albumin and 70-kDa dextran both accumulate in the interstitium. Intravital microscopy of the postcapillary venules, but not of arterioles or capillaries, shows leukocytes first marginating and rolling along the endothelium at reduced velocity, then arresting firmly, flattening and crawling, and finally emigrating between endothelial cells; electron microscopy of biopsied venules shows interendothelial gaps 0.1 to 0.4 micrometers wide with retracted, rounded endothelial cells whose junctions have separated, while the basement membrane remains intact.',
 labs:[['Initial flow change','Transient fall, 10-30 seconds'],['Peak blood flow','4-fold baseline at 5-15 minutes'],['Temperature rise','1.8 C by thermography'],['Swelling diameter at 2 hours','11 mm'],['Interstitial fluid protein','4.6 g/dL (plasma 7.0)'],['Specific gravity','1.026 (>1.020 = exudate)'],['Fluid LDH to serum ratio','0.8'],['Tracer leakage','Albumin and 70-kDa dextran accumulate'],['Site of leukocyte rolling','Postcapillary venules only'],['Electron microscopy','Interendothelial gaps 0.1-0.4 micrometers']],
 ask:'Which change is the main cause of the swelling?',
 c:[
  ['Lymphatic obstruction', 'This causes lymphedema, not acute swelling with exudate.'],
  ['Decreased plasma oncotic pressure from low albumin', 'This also causes transudate.'],
  ['Arteriolar vasoconstriction', 'This is brief and causes blanching, not swelling.'],
  ['Increased permeability of postcapillary venules from endothelial cell contraction', 'Correct. Acute inflammation begins with brief vasoconstriction, then arteriolar vasodilation (redness, warmth, from histamine, prostaglandins, NO), then increased vascular permeability in postcapillary venules. Histamine, bradykinin and leukotrienes cause endothelial contraction and gaps, letting protein-rich fluid (exudate) leak out, causing swelling. Stasis then allows leukocyte margination, rolling (selectins), adhesion (integrins) and transmigration (PECAM-1).'],
  ['Increased hydrostatic pressure from venous obstruction', 'This causes a low-protein transudate.'],
  ['Collagen deposition by fibroblasts', 'This happens in healing, not the early phase.']
 ], a:3,
 k:'Acute inflammation: brief vasoconstriction → vasodilation (rubor, calor) → ↑permeability of postcapillary venules (exudate, tumor) → leukocyte rolling, adhesion, transmigration.'
},
{
 id:'gp97', s:'General principles', d:'Microbiology',
 q:'A 19-year-old college student comes to the student health center because of 3 days of yellow urethral discharge and dysuria. He was diagnosed with and treated for gonococcal urethritis 13 months ago with documented test-of-cure, and he has had several new partners since, using condoms inconsistently. Gram stain of the urethral exudate shows abundant neutrophils with intracellular gram-negative diplococci, and a nucleic acid amplification test is positive for Neisseria gonorrhoeae and negative for Chlamydia trachomatis; the isolate from culture differs from his stored prior isolate in its pilin sequence type and Opa protein profile. He asks why having had the infection once did not protect him and why, unlike for meningococcus, no vaccine is available. A microbiology instructor uses his case alongside that of a 44-year-old traveler recently returned from the Horn of Africa who has had four discrete episodes of high fever lasting 3 to 5 days separated by afebrile intervals of about a week, with spirochetes visible on thick blood smears during each febrile episode but in declining numbers between them, and in whom serum obtained during the first episode agglutinates the first isolate but not the organisms recovered during the third. The instructor notes that in both organisms genome sequencing reveals large arrays of silent partial gene cassettes that are recombined into a single expression locus, so that the surface protein displayed changes while the organism persists, and compares this with the variant surface glycoprotein switching of African trypanosomes.',
 labs:[['Urethral Gram stain','Intracellular gram-negative diplococci'],['Nucleic acid amplification test','N. gonorrhoeae positive, C. trachomatis negative'],['Current isolate pilin type','Differs from stored prior isolate'],['Current isolate Opa profile','Differs from prior isolate'],['Traveler fever pattern','4 episodes, afebrile intervals ~1 week'],['Traveler blood smear','Spirochetes during each febrile episode'],['Traveler serum from episode 1','Agglutinates isolate 1 but not isolate 3'],['Genome finding (both organisms)','Silent cassette arrays, single expression locus'],['Comparator organism','African trypanosome VSG switching'],['Protective immunity after prior infection','Absent']],
 ask:'Which mechanism best explains repeated infection in both cases?',
 c:[
  ['Antigenic variation of surface proteins (pili or outer proteins) that lets the organism escape existing antibodies', 'Correct. Neisseria gonorrhoeae changes the sequence of its pilin and Opa proteins through gene recombination, so antibodies from past infection do not protect, and no vaccine works. Borrelia recurrentis (relapsing fever) changes its surface lipoproteins, causing repeated fevers. Other examples: trypanosomes (VSG) and influenza (drift and shift).'],
  ['Latency in sensory ganglia', 'This describes herpesviruses.'],
  ['Superantigen release that kills T cells', 'Superantigens cause toxic shock, not repeat infection.'],
  ['A polysaccharide capsule that blocks phagocytosis', 'Gonococci lack a true polysaccharide capsule.'],
  ['IgA protease cleaving mucosal antibodies', 'This aids colonization but does not explain repeated infection.'],
  ['Intracellular survival in macrophages', 'This is typical of Listeria and Mycobacterium.']
 ], a:0,
 k:'Antigenic variation: N. gonorrhoeae (pilin, Opa), Borrelia recurrentis (relapsing fever), trypanosomes (VSG), influenza → repeat infection, no vaccine.'
},
{
 id:'gp98', s:'General principles', d:'Microbiology',
 q:'A 19-year-old college student is diagnosed with meningococcal meningitis. His roommate and girlfriend are given a single dose of oral ciprofloxacin as prophylaxis. Meanwhile, a 50-year-old man in the same city is diagnosed with pulmonary tuberculosis and begins a four-drug regimen. His physician explains that one of the drugs in his regimen must never be used alone for active tuberculosis and warns him that his urine and tears may turn orange. A sputum isolate later shows a point mutation in a gene encoding a subunit of a bacterial enzyme, which makes the organism resistant to that drug.',
 ask:'Which drug is described, and which mechanism explains its action and the resistance?',
 c:[
  ['Streptomycin, which binds the 30S ribosomal subunit', 'Aminoglycosides cause ototoxicity and nephrotoxicity, not orange fluids.'],
  ['Isoniazid, which inhibits mycolic acid synthesis after activation by KatG', 'Isoniazid resistance involves katG or inhA, and it does not color fluids orange.'],
  ['Rifampin, which inhibits eukaryotic RNA polymerase II', 'Rifampin is selective for bacterial RNA polymerase; α-amanitin inhibits RNA polymerase II.'],
  ['Ciprofloxacin, which inhibits DNA gyrase', 'Fluoroquinolones target gyrase and topoisomerase IV.'],
  ['Ethambutol, which inhibits arabinosyl transferase', 'Ethambutol causes optic neuritis, not orange fluids.'],
  ['Pyrazinamide, which is converted to pyrazinoic acid', 'Pyrazinamide causes hyperuricemia and hepatotoxicity.'],
  ['Rifampin, which inhibits bacterial DNA-dependent RNA polymerase (β subunit encoded by rpoB); a single rpoB mutation can confer resistance, so it is combined with other drugs', 'Correct. Rifampin blocks transcription by binding the β subunit of bacterial RNA polymerase. Resistance arises quickly from rpoB point mutations, so it is used alone only for prophylaxis (latent TB, meningococcal or H. influenzae contacts). It colors body fluids orange-red, strongly induces CYP450 enzymes (reducing levels of warfarin, oral contraceptives, antiretrovirals and methadone) and can cause hepatitis. Rapid molecular tests for rpoB mutations detect rifampin resistance, a marker of multidrug-resistant TB.']
 ], a:6,
 k:'Rifampin: inhibits bacterial DNA-dependent RNA polymerase (rpoB); rapid resistance → combination therapy (monotherapy only for prophylaxis); orange fluids, CYP inducer, hepatotoxic.'
},
{
 id:'gp99', s:'General principles', d:'Histology',
 q:'A 4-month-old boy is referred for severe hypotonia, seizures and failure to thrive. He was born at term to consanguineous parents after a pregnancy complicated by reduced fetal movement, and he has been profoundly floppy since birth, lying in a frog-leg posture with no head control, a weak cry and a poor suck requiring nasogastric feeds. He has had daily focal clonic seizures since the second week of life, poorly responsive to levetiracetam, and he makes no visual fixation. He has never achieved social smiling. Temperature is 36.8 C, pulse is 128/min, respirations are 36/min, and blood pressure is 76/44 mm Hg. He has a high, prominent forehead with a large, widely open anterior fontanelle measuring 6 by 6 cm with splayed metopic and sagittal sutures, a flat midface with a broad nasal bridge, epicanthal folds, a small chin and low-set ears. Neurologic examination shows profound axial and appendicular hypotonia with absent deep tendon reflexes and absent Moro and suck reflexes. The liver edge is palpable 5 cm below the right costal margin and the spleen is not enlarged; the sclerae are mildly icteric. Ophthalmologic examination shows bilateral cataracts and pigmentary retinopathy with an extinguished electroretinogram, and auditory brainstem responses are absent. Radiographs show punctate stippled calcifications in both patellae and in the greater trochanters. Magnetic resonance imaging shows polymicrogyria and germinolytic cysts. Plasma studies show markedly elevated very-long-chain fatty acids with an elevated C26:0 to C22:0 ratio, elevated phytanic and pristanic acids and bile acid intermediates, with reduced erythrocyte plasmalogens. Liver biopsy examined by electron microscopy with catalase immunogold labeling shows a complete absence of a single-membrane cytoplasmic organelle, with catalase found diffusely in the cytosol.',
 labs:[['Very-long-chain fatty acids','Markedly elevated'],['C26:0 to C22:0 ratio','Elevated'],['Phytanic acid','Elevated'],['Pristanic acid','Elevated'],['Bile acid intermediates','Elevated'],['Erythrocyte plasmalogens','Reduced'],['Patellar radiographs','Punctate stippled calcification'],['Electroretinogram','Extinguished'],['Auditory brainstem response','Absent'],['Liver electron microscopy','Organelle absent, catalase cytosolic']],
 ask:'Which function of the missing organelle is most impaired?',
 c:[
  ['Addition of mannose-6-phosphate in the Golgi', 'This defect causes I-cell disease.'],
  ['Lysosomal breakdown of sphingolipids', 'This is affected in lysosomal storage disease.'],
  ['β-oxidation of very-long-chain fatty acids and synthesis of plasmalogens', 'Correct. Peroxisomes do β-oxidation of very-long-chain and branched fatty acids, α-oxidation of phytanic acid, plasmalogen synthesis (important for myelin) and hydrogen peroxide breakdown by catalase. Zellweger syndrome (PEX gene mutations, peroxisome biogenesis failure) causes hypotonia, seizures, liver dysfunction, craniofacial features and early death. Adrenoleukodystrophy (X-linked) and Refsum disease are other peroxisomal disorders.'],
  ['Degradation of ubiquitinated proteins', 'This is done by proteasomes.'],
  ['Mitochondrial β-oxidation of medium-chain fatty acids', 'MCAD deficiency causes fasting hypoketotic hypoglycemia.'],
  ['Protein N-glycosylation in the rough ER', 'This is a different organelle.']
 ], a:2,
 k:'Peroxisome: VLCFA and branched FA oxidation, plasmalogen synthesis, catalase. Zellweger (PEX), X-linked adrenoleukodystrophy, Refsum disease.'
},
{
 id:'gp100', s:'General principles', d:'Biochemistry',
 q:'A 70-year-old man has been in the ICU for 3 weeks with sepsis and has lost much of his muscle mass. A muscle biopsy for research shows smaller muscle fibers without necrosis. The investigators measure markers of protein breakdown in the muscle and find increased levels of ubiquitin-ligase enzymes and of proteins tagged with ubiquitin chains. Treating cultured muscle cells with a drug that blocks a large cytoplasmic protease complex prevents the loss of muscle proteins.',
 ask:'Which mechanism is most responsible for the decrease in fiber size?',
 c:[
  ['Increased mTOR signaling', 'mTOR promotes growth and protein synthesis.'],
  ['Apoptosis of muscle fibers', 'Fibers are smaller, not lost.'],
  ['Coagulative necrosis', 'There is no necrosis.'],
  ['Replacement of muscle by fat (metaplasia)', 'Metaplasia is a change from one cell type to another.'],
  ['Decreased hyperplasia of satellite cells', 'Atrophy is mainly protein loss.'],
  ['Ubiquitin-proteasome degradation of muscle proteins', 'Correct. Atrophy is a decrease in cell size from loss of structural proteins and organelles. In disuse, denervation, cachexia and sepsis, cytokines (TNF, IL-6) and glucocorticoids activate ubiquitin ligases (e.g., atrogin-1, MuRF1) that tag proteins for degradation by the 26S proteasome; autophagy also contributes. Bortezomib is a proteasome inhibitor used in multiple myeloma.']
 ], a:5,
 k:'Atrophy: ↓cell size via ubiquitin-proteasome degradation (atrogin-1, MuRF1) and autophagy; triggered by disuse, denervation, cachexia, glucocorticoids.'
},
{
 id:'gp101', s:'General principles', d:'Physiology',
 q:'A 25-year-old man is brought in after a motorcycle crash with a femur fracture and abdominal injury. On arrival his pulse is 128/min, blood pressure 88/60 mm Hg, respiratory rate 28/min, and he is anxious and confused. His skin is cool and clammy with slow capillary refill. Urine output via catheter is 10 mL in the first hour. FAST exam shows free fluid in the abdomen.',
 ex:[{t:'table',title:'Hemodynamic pattern',head:['Measure','Change'],rows:[['Cardiac output','↓'],['Systemic vascular resistance','↑'],['Pulmonary capillary wedge pressure','↓'],['Mixed venous O2 saturation','↓']]}],
 labs:[['Hemoglobin','9.8 g/dL'],['Lactate','5.4 mmol/L'],['Arterial pH','7.28'],['Bicarbonate','16 mEq/L']],
 ask:'Which compensatory response best explains his cool, clammy skin?',
 c:[
  ['Baroreceptor-mediated sympathetic activation causing cutaneous vasoconstriction and sweating', 'Correct. Hemorrhagic (hypovolemic) shock: low preload → low cardiac output and PCWP; baroreceptors trigger sympathetic outflow, raising heart rate, contractility and SVR, constricting skin vessels (cool, pale) and causing sweating (sympathetic cholinergic). Poor tissue perfusion causes lactic acidosis and low urine output. Distributive (septic) shock has low SVR and warm skin; cardiogenic shock has high PCWP.'],
  ['Histamine release causing capillary leak', 'This is anaphylactic shock with flushing.'],
  ['Loss of sympathetic tone from spinal cord injury', 'Neurogenic shock causes bradycardia and warm skin.'],
  ['Vasodilation from inflammatory cytokines', 'This occurs in distributive (septic) shock, with warm skin.'],
  ['Failure of the left ventricle with high filling pressure', 'This is cardiogenic shock; his PCWP is low.'],
  ['Increased parasympathetic tone', 'Parasympathetic activity falls in shock.']
 ], a:0,
 k:'Hypovolemic shock: ↓CO, ↓PCWP, ↑SVR (sympathetic vasoconstriction → cold, clammy skin), lactic acidosis. Septic: ↓SVR, warm. Cardiogenic: ↑PCWP. Neurogenic: bradycardia, warm.'
},
{
 id:'gp102', s:'General principles', d:'Pharmacology',
 q:'A 52-year-old man undergoing chemotherapy for acute myeloid leukemia has persistent fevers despite broad-spectrum antibiotics while his neutrophil count is very low. CT of the chest shows nodules with a surrounding halo. Bronchoscopy samples grow a mold. He is started on an intravenous antifungal that binds a sterol in fungal cell membranes. During the infusion he has fever, chills and rigors. A week later his creatinine has risen.',
 labs:[['Creatinine','2.1 mg/dL (baseline 0.9)'],['Potassium','2.9 mEq/L'],['Magnesium','1.3 mg/dL'],['Neutrophils','80/mm³']],
 ask:'Which mechanism best explains this drug\'s antifungal effect?',
 c:[
  ['It inhibits ergosterol synthesis by blocking 14α-demethylase', 'This is the mechanism of azoles.'],
  ['It inhibits squalene epoxidase', 'This is terbinafine.'],
  ['It binds ergosterol and forms pores in the fungal membrane, causing leakage of ions', 'Correct. Amphotericin B is a polyene that binds ergosterol, forming membrane pores. It is used for serious systemic fungal infections (Aspergillus, Mucor, Cryptococcus, endemic fungi). It also binds cholesterol in human cells, causing nephrotoxicity (with potassium and magnesium wasting), infusion reactions (fever, rigors), anemia and arrhythmias. Saline loading and lipid formulations reduce kidney toxicity.'],
  ['It disrupts microtubules in dividing fungi', 'This is griseofulvin.'],
  ['It inhibits β-glucan synthesis in the cell wall', 'This is the mechanism of echinocandins (caspofungin).'],
  ['It is converted to 5-fluorouracil and blocks DNA synthesis', 'This describes flucytosine.']
 ], a:2,
 k:'Amphotericin B: binds ergosterol → pores; nephrotoxicity (↓K, ↓Mg), infusion reactions, anemia; saline loading, lipid forms reduce toxicity.'
},
{
 id:'hm72', s:'Heme & onc', d:'Pathology',
 q:'A 64-year-old man has a rapidly enlarging, painless mass in his neck over 6 weeks, with fevers, drenching night sweats and 7 kg weight loss. Exam shows a 6-cm firm cervical lymph node mass and splenomegaly. CT shows bulky lymph nodes in the chest and abdomen. Excisional biopsy of a node shows sheets of large cells, about 3 to 4 times the size of normal lymphocytes, that efface the node architecture.',
 ex:[{t:'table',title:'Immunohistochemistry',head:['Marker','Result'],rows:[['CD20','Positive'],['CD3','Negative'],['CD30','Negative'],['Ki-67','80%'],['BCL6','Positive']]}],
 labs:[['LDH','780 U/L'],['Hemoglobin','11.2 g/dL'],['HIV test','Negative']],
 ask:'Which statement about this lymphoma is most accurate?',
 c:[
  ['It is a T-cell lymphoma linked to HTLV-1', 'This describes adult T-cell leukemia/lymphoma.'],
  ['It arises from mantle zone cells with cyclin D1 overexpression', 'This is mantle cell lymphoma.'],
  ['It is an indolent lymphoma with t(14;18) that is rarely curable', 'This describes follicular lymphoma.'],
  ['It shows a "starry sky" pattern with t(8;14)', 'This describes Burkitt lymphoma.'],
  ['It contains Reed-Sternberg cells that are CD15+ and CD30+', 'This describes Hodgkin lymphoma.'],
  ['It is the most common non-Hodgkin lymphoma in adults and is aggressive but often curable with chemoimmunotherapy', 'Correct. Diffuse large B-cell lymphoma is the most common non-Hodgkin lymphoma in adults. It presents as a rapidly growing mass, often with B symptoms and high LDH. Large CD20+ B cells grow in diffuse sheets with a high proliferation index. It can arise de novo or by transformation of a low-grade lymphoma. R-CHOP (rituximab plus chemotherapy) cures many patients.']
 ], a:5,
 k:'DLBCL: most common adult NHL; large CD20+ B cells, diffuse sheets, high Ki-67; aggressive but often curable with R-CHOP; can transform from low-grade lymphoma.'
},
{
 id:'hm73', s:'Heme & onc', d:'Immunology',
 q:'A 54-year-old woman has fever, jaundice and dark urine 8 days after a hip replacement during which she received 2 units of packed red cells. She had two pregnancies and received a transfusion after a car crash 15 years ago. Pretransfusion antibody screening before surgery was negative, and the units were ABO and Rh(D) compatible. Temperature is 38.2°C, pulse is 98/min and blood pressure is 124/76 mm Hg. Her sclerae are yellow. The surgical wound is clean.',
 labs:[['Hemoglobin','8.1 g/dL (11.0 g/dL 2 days after surgery)'],['Indirect bilirubin','3.6 mg/dL'],['Lactate dehydrogenase','560 U/L'],['Haptoglobin','Low'],['Direct antiglobulin (Coombs) test','Positive for IgG'],['New antibody screen','Positive: anti-Jka (Kidd)'],['Peripheral smear','Spherocytes']],
 ask:'Which mechanism best explains her hemolysis?',
 c:[
  ['Donor antibodies against her neutrophils causing lung injury', 'TRALI causes respiratory distress within 6 hours, not delayed jaundice.'],
  ['Heparin-PF4 antibodies after surgery', 'HIT lowers platelets and causes thrombosis, not hemolysis.'],
  ['A new IgG autoantibody against her own red cells unrelated to the transfusion', 'The antibody is an alloantibody to a donor antigen, identified as anti-Jka.'],
  ['Preformed IgM anti-A or anti-B antibodies fixing complement within minutes', 'Acute hemolytic reactions from ABO mismatch occur during the transfusion and cause intravascular hemolysis.'],
  ['Cytokines from donor leukocytes in the stored unit', 'Febrile nonhemolytic reactions occur within hours and cause no hemolysis.'],
  ['An anamnestic (memory) IgG response to a minor red cell antigen she was sensitized to by earlier pregnancy or transfusion, with antibody levels too low to detect before surgery', 'Correct. Delayed hemolytic transfusion reaction occurs 3–14 days after transfusion in people previously sensitized to minor antigens such as Kidd (Jk), Rh (E, c), Kell and Duffy. Antibody levels fall below detection over time, so the screen is negative, but re-exposure triggers a rapid secondary IgG response. IgG-coated cells are removed mainly by splenic macrophages (extravascular hemolysis, spherocytes, positive IgG DAT). Kidd antibodies are notorious for this pattern. Future units must be antigen negative.'],
  ['Donor T cells attacking her tissues', 'Transfusion-associated graft-versus-host disease causes rash, diarrhea and marrow failure, usually in immunocompromised recipients.']
 ], a:5,
 k:'Delayed hemolytic transfusion reaction: 3–14 days, prior sensitization (pregnancy/transfusion), anamnestic IgG to minor antigens (Kidd, Rh, Kell, Duffy); extravascular hemolysis, DAT+, new antibody.'
},
{
 id:'hm74', s:'Heme & onc', d:'Pharmacology',
 q:'A 66-year-old woman is brought to the emergency department 90 minutes after she suddenly developed weakness of her right arm and face and difficulty speaking while gardening. She has hypertension and atrial fibrillation; she stopped apixaban 5 days ago because of cost. Blood pressure is 172/96 mm Hg, and pulse is 96/min and irregular. She has right facial droop, right arm weakness and expressive aphasia. Noncontrast CT of the head shows no hemorrhage and no early ischemic changes. CT angiography shows no large-vessel occlusion. Her platelet count, INR and glucose are normal. After her blood pressure is lowered below 185/110 mm Hg, she is given an intravenous drug to restore blood flow.',
 ask:'Which statement best describes the drug\'s mechanism and its main risk?',
 c:[
  ['It blocks lysine-binding sites on plasminogen; its main risk is thrombosis', 'That is tranexamic acid, an antifibrinolytic, which does the opposite.'],
  ['It directly inhibits factor Xa; its main risk is bleeding reversed by andexanet alfa', 'Factor Xa inhibitors prevent new clots and are not used to dissolve an acute stroke clot.'],
  ['It converts fibrin-bound plasminogen to plasmin, which cleaves fibrin in the clot; its main risk is bleeding, especially intracranial hemorrhage', 'Correct. Alteplase (recombinant tissue plasminogen activator) and tenecteplase are serine proteases that activate plasminogen, preferentially when it is bound to fibrin, so plasmin breaks down the clot. In acute ischemic stroke they are given within 4.5 hours of onset if CT shows no hemorrhage. The major risk is bleeding, including symptomatic intracranial hemorrhage, which is why blood pressure must be controlled first and recent anticoagulant use, low platelets and recent surgery or bleeding are contraindications. Aminocaproic acid or tranexamic acid and cryoprecipitate can be given for bleeding.'],
  ['It irreversibly inhibits platelet cyclooxygenase; its main risk is gastrointestinal ulcers', 'That is aspirin, an antiplatelet drug, not a thrombolytic.'],
  ['It blocks platelet glycoprotein IIb/IIIa; its main risk is thrombocytopenia', 'GP IIb/IIIa inhibitors are used in coronary interventions, not as stroke thrombolytics.'],
  ['It activates antithrombin to inactivate thrombin and factor Xa; its main risk is thrombocytopenia', 'That describes heparin, which prevents clot extension but does not dissolve clots.'],
  ['It activates plasminogen through a bacterial protein that is antigenic and can cause allergic reactions', 'That describes streptokinase, an older non-fibrin-specific agent.']
 ], a:2,
 k:'Alteplase/tenecteplase (tPA): fibrin-bound plasminogen → plasmin → clot lysis; ischemic stroke ≤4.5 h, STEMI, massive PE; risk hemorrhage; contraindications: bleeding, recent surgery, BP >185/110.'
},
{
 id:'hm75', s:'Heme & onc', d:'Pathology',
 q:'A 58-year-old woman has had painless swelling of lymph nodes in her neck, armpits and groin for 2 years. The nodes have grown and shrunk at times. She feels well and has no fever or weight loss. Exam shows multiple rubbery, nontender nodes. A lymph node biopsy shows crowded nodular structures throughout the node made of small cleaved cells.',
 ex:[{t:'table',title:'Biopsy studies',head:['Test','Result'],rows:[['CD20, CD10','Positive'],['BCL2 in follicles','Positive (normally negative in germinal centers)'],['Cytogenetics','t(14;18)'],['Ki-67','10%']]}],
 ask:'Which mechanism best explains this lymphoma?',
 c:[
  ['A constitutively active tyrosine kinase from BCR-ABL', 'This describes CML.'],
  ['Overexpression of cyclin D1 driving the G1 to S transition', 'This describes mantle cell lymphoma with t(11;14).'],
  ['Overexpression of MYC driving rapid proliferation', 'MYC with t(8;14) drives Burkitt lymphoma.'],
  ['Overexpression of an anti-apoptotic protein because its gene is moved next to the immunoglobulin heavy chain gene', 'Correct. Follicular lymphoma has t(14;18), which places BCL2 next to the IgH promoter on chromosome 14. BCL2 overexpression blocks apoptosis, so B cells in germinal centers survive. It is an indolent lymphoma with waxing and waning painless lymphadenopathy, usually not curable but slow-growing; it can transform to diffuse large B-cell lymphoma.'],
  ['Chronic H. pylori stimulation of B cells', 'This causes gastric MALT lymphoma.'],
  ['Loss of TP53', 'This is not the defining change.']
 ], a:3,
 k:'Follicular lymphoma: t(14;18) → BCL2 overexpression (anti-apoptosis); indolent, waxing-waning nodes; can transform to DLBCL.'
},
{
 id:'hm76', s:'Heme & onc', d:'Biochemistry',
 q:'A 6-year-old boy with standard-risk B-cell acute lymphoblastic leukemia has completed induction, consolidation and interim maintenance with an excellent response and undetectable minimal residual disease. He is about to begin the maintenance phase, which consists of a daily oral purine analog, weekly oral methotrexate, and monthly vincristine with a 5-day steroid pulse. Before writing for the daily oral agent, his oncologist orders a pharmacogenetic test of an enzyme that transfers a methyl group to the drug, shunting it away from the pathway that generates the active thioguanine nucleotides; the enzyme is cytosolic, is encoded by a gene with common loss-of-function variants, and acts alongside xanthine oxidase, which oxidizes the same drug to an inactive thiouric acid. The test shows that the boy carries two nonfunctional alleles, a genotype present in roughly 1 in 300 people, and the team therefore reduces his starting dose to about one tenth of the usual and plans weekly blood counts. His mother, on hearing this, recalls that a 9-year-old cousin treated for the same leukemia several years ago at another center received the full dose of the same oral drug and within 3 weeks developed a white cell count of 500/mm³, a platelet count of 8,000/mm³, profound anemia requiring transfusions, oral mucositis and a bloodstream infection, requiring weeks in hospital and permanent discontinuation of the drug; stored samples from that cousin were later tested and showed the identical genotype. The team also notes that he must not be started on allopurinol without a further large dose reduction, and that a different enzyme deficiency affecting a related inactivation pathway can produce the same toxicity.',
 labs:[['Genotype','two nonfunctional alleles'],['Population frequency of genotype','~1 in 300'],['Planned dose','~10% of standard'],['WBC','5,200/mm³ at baseline'],['Platelets','228,000/mm³ at baseline'],['Hemoglobin','11.8 g/dL'],['ALT','28 U/L'],['Minimal residual disease','undetectable'],['Cousin\'s nadir WBC','500/mm³'],['Cousin\'s nadir platelets','8,000/mm³']],
 ask:'Which enzyme is the test most likely measuring?',
 c:[
  ['N-acetyltransferase', 'Slow acetylators have isoniazid and hydralazine effects.'],
  ['Dihydropyrimidine dehydrogenase', 'This breaks down 5-fluorouracil.'],
  ['UDP-glucuronosyltransferase 1A1', 'Low activity raises irinotecan toxicity.'],
  ['CYP2C19', 'This affects clopidogrel activation.'],
  ['Thiopurine methyltransferase (TPMT)', 'Correct. 6-mercaptopurine (and azathioprine, which is converted to it) is inactivated in part by TPMT methylation and by xanthine oxidase. People with low TPMT (or NUDT15) activity build up active thioguanine nucleotides and risk severe bone marrow suppression, so dose is lowered based on genotype. Allopurinol (xanthine oxidase inhibitor) also raises 6-MP levels and requires a dose reduction.'],
  ['Hypoxanthine-guanine phosphoribosyltransferase', 'HGPRT activates 6-MP; deficiency causes Lesch-Nyhan syndrome.']
 ], a:4,
 k:'6-MP/azathioprine: inactivated by TPMT (and xanthine oxidase); low TPMT → myelosuppression, so test genotype; allopurinol ↑ levels.'
},
{
 id:'hm77', s:'Heme & onc', d:'Pathology',
 q:'A 66-year-old man presents with 4 months of fatigue, drenching night sweats that require changing his bedclothes, and a 7 kg weight loss. He has noticed firm, painless lumps in both sides of his neck, both axillae and both groins, and his wife says his abdomen looks fuller. On examination he has widespread rubbery lymphadenopathy with nodes up to 3 cm in the cervical, axillary, inguinal and epitrochlear regions, a spleen palpable 8 cm below the left costal margin, and no hepatomegaly or Waldeyer ring involvement. A complete blood count shows a mild anemia with a lymphocytosis, and because of iron-deficiency anemia with a positive fecal occult blood test he undergoes colonoscopy, which reveals dozens of 3 to 8 mm sessile polyps scattered from the cecum to the rectum; biopsies of several show dense submucosal lymphoid infiltrates expanding the lamina propria rather than adenomatous epithelium, a pattern the endoscopist labels lymphomatous polyposis. An excisional biopsy of a cervical node shows effacement of the normal architecture by a monotonous proliferation of small to medium lymphocytes with irregular, cleaved, angulated nuclei, inconspicuous nucleoli and scant cytoplasm, growing in a vaguely nodular to diffuse pattern that expands the zones around small, atrophic residual germinal centers; scattered epithelioid histiocytes and hyalinized vessels are present, and there are no proliferation centers or paraimmunoblasts. Immunohistochemistry shows the cells are CD20 positive, CD5 positive, CD23 negative, CD10 negative, BCL2 positive and SOX11 positive with strong nuclear staining for a cell-cycle protein, and fluorescence in situ hybridization demonstrates a t(11;14)(q13;q32) translocation placing the gene for that protein under the control of the immunoglobulin heavy chain enhancer. Bone marrow biopsy shows paratrabecular involvement, and staging confirms disseminated disease.',
 ex:[{t:'table',title:'Flow cytometry and genetics',head:['Test','Result'],rows:[['CD20','Positive'],['CD5','Positive'],['CD23','Negative'],['CD10','Negative'],['Cyclin D1','Strongly positive'],['Cytogenetics','t(11;14)']]}],
 labs:[['Hemoglobin','10.1 g/dL'],['WBC','18,200/mm³ with 62% lymphocytes'],['Platelets','142,000/mm³'],['LDH','412 U/L'],['Immunophenotype','CD20+, CD5+, CD23−, CD10−'],['SOX11','positive'],['Cyclin D1','strongly positive'],['FISH','t(11;14)(q13;q32)'],['Colonoscopy','dozens of lymphoid polyps'],['Bone marrow','paratrabecular involvement']],
 ask:'Which mechanism best explains this lymphoma?',
 c:[
  ['Chronic antigen stimulation by H. pylori', 'This drives MALT lymphoma.'],
  ['Overexpression of cyclin D1, which promotes progression from G1 to S phase', 'Correct. Mantle cell lymphoma has t(11;14), placing CCND1 (cyclin D1) next to the IgH promoter. Cyclin D1 binds CDK4/6 to phosphorylate RB, pushing cells from G1 into S. It is CD5+, CD23− (unlike CLL, which is CD5+, CD23+). It is usually found in older men at an advanced stage, sometimes with GI polyps (lymphomatous polyposis), and is fairly aggressive.'],
  ['MYC overexpression from t(8;14)', 'This is Burkitt lymphoma.'],
  ['Loss of BCL6 leading to plasma cell differentiation', 'This is not the mechanism here.'],
  ['Expression of CD23 with smudge cells', 'This describes CLL.'],
  ['Overexpression of BCL2 blocking apoptosis', 'This is follicular lymphoma with t(14;18).']
 ], a:1,
 k:'Mantle cell lymphoma: t(11;14) → cyclin D1 ↑ (G1→S); CD5+, CD23−; older men, advanced stage, GI polyposis; aggressive.'
},
{
 id:'hm78', s:'Heme & onc', d:'Pharmacology',
 q:'A 62-year-old woman with stage 4 chronic kidney disease from diabetic nephropathy, with an estimated glomerular filtration rate of 18 mL/min/1.73 m², comes to the nephrology clinic with 4 months of worsening fatigue and breathlessness on walking half a block, where previously she managed several blocks. She is not yet on dialysis and has no plans to start in the next several months. Evaluation for her anemia showed no blood loss, a negative fecal occult blood test, normal B12 and folate, a normal thyroid-stimulating hormone, no monoclonal protein and no hemolysis, with an inappropriately low erythropoietin level for her degree of anemia. She was found to be iron deficient and received 1 g of intravenous iron sucrose over 2 months, after which her ferritin rose to 420 ng/mL and her transferrin saturation to 32%, but her hemoglobin remained at 8.6 g/dL and she remained symptomatic. Her nephrologist therefore starts a weekly subcutaneous injection of a recombinant glycoprotein that binds a homodimeric type I cytokine receptor on erythroid progenitors, triggering receptor dimerization and activation of an associated cytoplasmic tyrosine kinase and its downstream STAT5 pathway. Two months later she feels better and walks farther, but her hemoglobin has risen from 8.6 to 13.2 g/dL, overshooting the intended target range, and her blood pressure, previously 132/80 mm Hg on amlodipine and losartan, has climbed to 160/96 mm Hg, requiring the addition of chlorthalidone. She has a history of a transient ischemic attack 3 years ago and has a functioning arteriovenous fistula created in anticipation of dialysis. Her nephrologist reviews the trial evidence on hemoglobin targets with her before adjusting the dose.',
 labs:[['Hemoglobin (now)','13.2 g/dL'],['Hemoglobin (before therapy)','8.6 g/dL'],['eGFR','18 mL/min/1.73 m²'],['Ferritin','420 ng/mL'],['Transferrin saturation','32%'],['Erythropoietin','inappropriately low'],['Blood pressure','160/96 mm Hg'],['Platelets','338,000/mm³'],['Vitamin B12 / folate','normal'],['TSH','2.0 µU/mL']],
 ask:'Which statement about this therapy is most accurate?',
 c:[
  ['It replaces iron stores directly', 'IV iron replaces stores; ESAs stimulate production.'],
  ['It lowers blood pressure by reducing blood viscosity', 'ESAs commonly raise blood pressure.'],
  ['It activates JAK2 signaling in erythroid precursors, and targeting a high hemoglobin raises the risk of hypertension, stroke and thrombosis', 'Correct. Erythropoiesis-stimulating agents (epoetin alfa, darbepoetin) act on erythropoietin receptors on erythroid progenitors, signaling through JAK2/STAT5 to prevent apoptosis and drive red cell production. CKD anemia results from low EPO made by peritubular interstitial cells. Iron must be replete. Aiming for hemoglobin above about 11–12 g/dL raises the risks of hypertension, stroke, thrombosis and cardiovascular events. In some cancers ESAs may promote tumor growth.'],
  ['It is safest to aim for a hemoglobin above 13 g/dL', 'Higher targets increase cardiovascular risk.'],
  ['It acts on myeloid precursors to raise neutrophil counts', 'This describes G-CSF (filgrastim).'],
  ['It stimulates megakaryocytes to raise platelets', 'This describes thrombopoietin receptor agonists.']
 ], a:2,
 k:'ESAs (epoetin, darbepoetin): EPO receptor → JAK2/STAT5; need iron; HTN, thrombosis, stroke; avoid high Hb targets; possible tumor growth.'
},
{
 id:'hm79', s:'Heme & onc', d:'Pathology',
 q:'A 61-year-old woman has had dyspepsia for more than a decade, managed intermittently with over-the-counter antacids and, for the past 2 years, a daily proton pump inhibitor. Over the past 5 months her epigastric burning has become constant rather than episodic, she feels uncomfortably full after a few bites of food, and she has lost 5 kg. She denies vomiting, melena, dysphagia or night sweats, and she has no history of nonsteroidal anti-inflammatory drug use, autoimmune disease, dry eyes or dry mouth, and no family history of gastric cancer. She was born in a region with a high prevalence of childhood Helicobacter pylori infection. On examination she is thin with mild epigastric tenderness, no palpable mass, no hepatomegaly, no left supraclavicular node and no peripheral lymphadenopathy. Upper endoscopy shows diffusely thickened, nodular gastric folds in the antrum and body with loss of the normal rugal pattern and a single shallow 1.5 cm ulcer with a clean base on the lesser curve. Biopsies from multiple sites show a dense, diffuse infiltrate of small to medium lymphocytes with slightly irregular nuclei and abundant pale cytoplasm expanding the lamina propria, with clusters of these cells invading and destroying gastric glands to form lymphoepithelial lesions; scattered reactive germinal centers are colonized by the same cells. Warthin-Starry staining shows curved, seagull-shaped rods along the surface mucus layer. Immunohistochemistry shows the lymphoid cells are CD20 positive, CD5 negative, CD10 negative, CD23 negative and cyclin D1 negative, with kappa light chain restriction. Fluorescence in situ hybridization is negative for t(11;18). Staging CT, bone marrow biopsy and endoscopic ultrasound show disease confined to the gastric mucosa and submucosa without nodal involvement.',
 labs:[['Hemoglobin','11.2 g/dL'],['MCV','78 fL'],['H. pylori stool antigen','positive'],['Biopsy immunophenotype','CD20+, CD5−, CD10−, CD23−'],['Cyclin D1','negative'],['Light chains','kappa-restricted'],['t(11;18)','negative'],['LDH','186 U/L'],['Bone marrow','no involvement'],['Endoscopic ultrasound','mucosa and submucosa only']],
 ask:'Which is the most appropriate first treatment?',
 c:[
  ['Imatinib', 'This is for CML and GIST.'],
  ['Eradication of H. pylori with antibiotics and a proton pump inhibitor', 'Correct. Gastric MALT lymphoma is an extranodal marginal zone B-cell lymphoma driven by chronic antigen stimulation from H. pylori. Lymphoepithelial lesions (lymphocytes destroying glands) are typical. Many localized cases regress after H. pylori eradication; those with t(11;18) are less likely to respond. Other marginal zone lymphomas are linked to Sjögren syndrome and Hashimoto thyroiditis.'],
  ['Total gastrectomy', 'Surgery is not first line for localized MALT lymphoma.'],
  ['Watchful waiting without treatment', 'H. pylori eradication is effective and should be done.'],
  ['R-CHOP chemotherapy', 'This is for aggressive lymphomas such as DLBCL.'],
  ['Radiation to the whole abdomen', 'Radiation is used if the lymphoma persists after eradication.']
 ], a:1,
 k:'MALT (marginal zone) lymphoma: chronic antigen (H. pylori, Sjögren, Hashimoto); CD20+, CD5−, CD10−; lymphoepithelial lesions; regresses with H. pylori eradication (unless t(11;18)).'
},
{
 id:'hm80', s:'Heme & onc', d:'Pathology',
 q:'A 71-year-old man has fatigue, blurred vision, headaches and nosebleeds for 2 months. His fingers turn blue in the cold. Exam shows enlarged lymph nodes and spleen. Fundoscopy shows dilated, sausage-shaped retinal veins and hemorrhages. Bone radiographs show no lytic lesions.',
 ex:[{t:'table',title:'Bone marrow',head:['Test','Result'],rows:[['Cells','Lymphoplasmacytic cells (features between lymphocytes and plasma cells)'],['Mutation','MYD88 L265P']]}],
 labs:[['Hemoglobin','9.4 g/dL'],['Calcium','9.2 mg/dL'],['Creatinine','1.0 mg/dL'],['Serum viscosity','5.8 cP (high)'],['Serum protein electrophoresis','M spike'],['Immunofixation','IgM κ']],
 ask:'Which feature of the monoclonal protein best explains his visual symptoms?',
 c:[
  ['IgM is a large pentamer that raises blood viscosity', 'Correct. Waldenström macroglobulinemia is a lymphoplasmacytic lymphoma that secretes monoclonal IgM. IgM is a pentamer, so high levels raise serum viscosity, causing headaches, visual changes (retinal vein engorgement), bleeding and neurologic symptoms. Unlike multiple myeloma, it usually lacks lytic bone lesions and hypercalcemia. Most have MYD88 L265P. Urgent plasmapheresis treats hyperviscosity.'],
  ['IgE binding to mast cells causes histamine release', 'This is an allergic mechanism.'],
  ['Light chains damage the renal tubules', 'This is myeloma kidney.'],
  ['IgA dimers cause mucosal bleeding', 'This is not typical of Waldenström.'],
  ['Osteoclast activation causes hypercalcemia', 'Calcium is normal and there are no lytic lesions.'],
  ['IgG deposits in the kidneys as amyloid', 'This describes AL amyloidosis or myeloma.']
 ], a:0,
 k:'Waldenström macroglobulinemia: monoclonal IgM (pentamer) → hyperviscosity (vision, headaches, bleeding); no lytic lesions; MYD88 L265P; plasmapheresis.'
},
{
 id:'im45', s:'Immunology', d:'Immunology',
 q:'A 24-year-old woman with peanut allergy diagnosed in childhood eats two bites of a cookie at a party that she was told was nut-free. Within 10 minutes she notices oral tingling, then generalized hives, swelling of her lips and tongue, hoarseness, wheeze and light-headedness, and she vomits once. Her friend gives her epinephrine 0.3 mg intramuscularly in the lateral thigh and calls emergency services. On arrival blood pressure is 78/44 mm Hg, pulse is 128/min and oxygen saturation is 93%; she receives a second dose of epinephrine, intravenous fluids and oxygen, with resolution of the wheeze and return of blood pressure to 112/70 mm Hg within 30 minutes. She is observed for 6 hours for a possible biphasic reaction and discharged with two autoinjectors. Her peanut-specific IgE has been in a high class since age 5, and she has mild asthma. Serum drawn 1 hour after the reaction shows an elevated tryptase that returns to her baseline 3 days later, confirming mast cell degranulation. In the allergy clinic she asks exactly what happened at the cellular level in the minutes after the first bite, and why her first exposure to peanut as a toddler caused only a rash while this reaction was so severe.',
 labs:[['Tryptase (1 hour)','28 ng/mL'],['Tryptase (baseline)','4.8 ng/mL'],['Peanut-specific IgE','> 100 kU/L (class 6)'],['Total IgE','620 IU/mL'],['Ara h 2 component IgE','Strongly positive'],['Eosinophils','540/µL'],['Blood pressure (initial)','78/44 mm Hg'],['Oxygen saturation','93% on room air'],['Response to epinephrine','Prompt'],['Observation period','6 hours, no biphasic reaction']],
 ask:'Which event directly triggered the release of mediators in this reaction?',
 c:[
  ['Immune complexes deposited in vessel walls', 'This is type III hypersensitivity.'],
  ['Complement C1 inhibitor deficiency', 'Hereditary angioedema causes swelling without hives and is bradykinin mediated.'],
  ['IgG antibodies binding red cell antigens and activating complement', 'This is type II hypersensitivity.'],
  ['Direct activation of mast cells without IgE by opioids', 'This is a non-IgE (pseudoallergic) reaction.'],
  ['Cross-linking of allergen-specific IgE bound to Fc epsilon receptors on mast cells', 'Correct. Type I hypersensitivity: on first exposure, Th2 cells (IL-4) drive B cells to make IgE, which binds FcεRI on mast cells and basophils (sensitization). On re-exposure, the allergen cross-links adjacent IgE, triggering degranulation: preformed histamine and tryptase (immediate), then newly made leukotrienes and prostaglandins (late phase). Tryptase confirms mast cell activation. Epinephrine reverses vasodilation and bronchospasm.'],
  ['Sensitized T cells releasing cytokines over 48 hours', 'This is type IV (delayed) hypersensitivity.']
 ], a:4,
 k:'Type I hypersensitivity: IgE on FcεRI cross-linked by allergen → mast cell degranulation (histamine, tryptase; later leukotrienes); tryptase confirms; epinephrine.'
},
{
 id:'im46', s:'Immunology', d:'Immunology',
 q:'Researchers compare how two antigens are displayed to T cells. In experiment 1, cells are infected with a virus, and newly made viral proteins are tagged in the cytosol. Blocking the proteasome, or deleting a transporter in the endoplasmic reticulum membrane, prevents viral peptides from reaching the cell surface in complex with one class of MHC molecule, and CD8+ T cells no longer respond. In experiment 2, dendritic cells take up soluble antigen by endocytosis; blocking endosome acidification or the degradation of a chaperone chain in the endosome prevents display of peptides to CD4+ T cells. A patient is then described who has normal B and NK cells, very low CD8+ T cells, normal CD4+ T cells and chronic viral infections with ulcerating skin vasculitis; his cells express very little MHC class I on the surface.',
 ask:'Which defect best explains this patient\'s findings?',
 c:[
  ['Defective perforin release by cytotoxic cells', 'Perforin defects cause hemophagocytic lymphohistiocytosis with normal MHC expression.'],
  ['A defect in TAP, the transporter that moves proteasome-generated peptides into the endoplasmic reticulum, so MHC class I cannot be loaded and is unstable at the cell surface', 'Correct. MHC class I presents cytosolic peptides: proteasome digestion, TAP transport into the ER, loading onto class I with β2-microglobulin, then display to CD8+ T cells. Without peptide, class I is unstable and surface expression falls, CD8+ T-cell development is impaired, and patients get chronic respiratory infections and necrotizing skin vasculitis (bare lymphocyte syndrome type 1). MHC class II presents endocytosed antigens: the invariant chain blocks the binding groove until it is degraded in the acidified endosome to CLIP, which HLA-DM exchanges for antigenic peptide for CD4+ T cells; defects in class II transcription factors cause bare lymphocyte syndrome type 2 with low CD4+ T cells.'],
  ['A defect in the invariant chain, blocking class II loading', 'That would reduce CD4+ T-cell function, which is normal here.'],
  ['Absent RAG recombinase activity', 'RAG loss removes both T and B cells.'],
  ['A defect in CIITA, the class II transactivator', 'CIITA defects lower MHC class II and CD4+ T cells.'],
  ['Deficiency of CD40 ligand', 'CD40L defects impair class switching, not MHC class I expression.'],
  ['Deficiency of the common γ chain', 'That would also remove NK cells and affect CD4+ T cells.']
 ], a:1,
 k:'MHC I: cytosolic peptides → proteasome → TAP → ER → class I + β2-microglobulin → CD8. MHC II: endosome, invariant chain/CLIP, HLA-DM → CD4. TAP defect = bare lymphocyte syndrome 1.'
},
{
 id:'im47', s:'Immunology', d:'Immunology',
 q:'A teaching file collects four patients seen in one week. Patient 1, a 68-year-old man, received two units of group A red cells in error; within 15 minutes he had back pain, fever and dark urine, with a positive direct antiglobulin test, free hemoglobin in the plasma and a falling haptoglobin. Patient 2, a 29-year-old woman, has a 4-month history of heat intolerance, weight loss, tremor and a diffuse goiter with a bruit; her TSH is undetectable and antibodies that bind and stimulate the TSH receptor are present. Patient 3, a 61-year-old man, has fluctuating ptosis and diplopia that worsen through the day and improve with rest, decremental response on repetitive nerve stimulation, and antibodies against the postsynaptic acetylcholine receptor. Patient 4, a 24-year-old man, has hemoptysis with pulmonary infiltrates and rapidly rising creatinine with dysmorphic red cells in the urine; kidney biopsy shows crescents with smooth linear deposition of IgG along the glomerular basement membrane, and the same linear pattern is seen along alveolar basement membrane. A student is asked what these four otherwise dissimilar illnesses have in common.',
 labs:[['Patient 1 haptoglobin','< 10 mg/dL'],['Patient 1 direct antiglobulin test','Positive'],['Patient 2 TSH','< 0.01 µU/mL'],['Patient 2 TSI','4.8 times reference'],['Patient 3 AChR antibody','12 nmol/L (high)'],['Patient 3 repetitive stimulation','Decremental response'],['Patient 4 creatinine','5.8 mg/dL'],['Patient 4 anti-GBM antibody','Positive'],['Patient 4 biopsy','Linear IgG, crescents'],['All four ANA','Negative or nonspecific']],
 ask:'Which statement best describes the mechanism shared by all four patients?',
 c:[
  ['Superantigens activate many T cells nonspecifically', 'This is toxic shock.'],
  ['Circulating immune complexes deposit in vessel walls', 'This is type III hypersensitivity.'],
  ['IgE cross-linking on mast cells', 'This is type I hypersensitivity.'],
  ['Cytotoxic T cells kill cells presenting self-peptides', 'This is type IV (e.g., type 1 diabetes).'],
  ['Sensitized CD4+ T cells activate macrophages', 'This is type IV hypersensitivity.'],
  ['Antibodies bind antigens fixed on cells or tissue, causing destruction, inflammation or altered receptor function', 'Correct. Type II hypersensitivity is antibody-mediated (IgG or IgM) against cell-surface or matrix antigens. Mechanisms: opsonization and phagocytosis or complement lysis (transfusion reaction, autoimmune hemolytic anemia), inflammation by complement and Fc receptors (Goodpasture), and cellular dysfunction without damage (Graves stimulation, myasthenia blocking).']
 ], a:5,
 k:'Type II hypersensitivity: antibody to fixed antigens → lysis/phagocytosis (AIHA, transfusion), inflammation (Goodpasture), receptor dysfunction (Graves, myasthenia).'
},
{
 id:'im48', s:'Immunology', d:'Immunology',
 q:'A 32-year-old man is bitten on the left calf by a rattlesnake while hiking. In the emergency department he has rapidly spreading swelling, ecchymosis and a coagulopathy, and he receives six vials of an equine-derived whole-IgG antivenom over 4 hours, followed by two further vials the next morning. His swelling and laboratory abnormalities resolve and he is discharged on hospital day 3 with no medications other than acetaminophen. Nine days after the first antivenom dose he returns with 2 days of fever to 38.7°C, a pruritic rash that began on the trunk and has spread to the palms and soles, and pain and stiffness in both wrists, knees and ankles that is worst in the morning. He also has tender, enlarged lymph nodes in the neck and both axillae, and his urine has looked foamy. He reports no new medications, no tick bites and no sexual contacts. Temperature is 38.4°C, pulse is 104/min and blood pressure is 118/72 mm Hg. Examination shows an urticarial and partly serpiginous eruption, symmetric synovitis of the wrists and knees without redness, and generalized tender lymphadenopathy. The bite site is healed with no surrounding erythema. He asks why he has become ill again more than a week after going home.',
 labs:[['White blood cells','11,600/mm³'],['Eosinophils','640/µL'],['Platelets','268,000/mm³'],['Creatinine','1.3 mg/dL'],['Erythrocyte sedimentation rate','68 mm/h'],['C-reactive protein','54 mg/L'],['C3','58 mg/dL (normal 90–180)'],['C4','8 mg/dL (normal 16–47)'],['Urinalysis','2+ protein, no casts'],['Blood cultures','No growth at 48 hours']],
 ask:'Which mechanism best explains his symptoms?',
 c:[
  ['Antibodies against red blood cells', 'This is type II hypersensitivity.'],
  ['Direct toxicity from snake venom', 'Symptoms appeared 9 days later, with immune complex signs.'],
  ['T cells reacting to haptens on the skin', 'This is contact dermatitis (type IV).'],
  ['Antibodies against foreign proteins form immune complexes that deposit in vessels, joints and kidneys and activate complement', 'Correct. Serum sickness is a type III hypersensitivity reaction 5–14 days after exposure to foreign proteins (antivenom, antithymocyte globulin, monoclonal antibodies) or some drugs. The patient makes antibodies, forming circulating immune complexes that deposit in tissues and consume complement (low C3, C4), causing fever, rash, arthralgias, lymphadenopathy and proteinuria. It resolves as the antigen is cleared.'],
  ['A local immune complex reaction at the injection site', 'This is an Arthus reaction, not systemic.'],
  ['IgE-mediated release of histamine within minutes', 'This is type I hypersensitivity.']
 ], a:3,
 k:'Serum sickness: type III, 5–14 days after foreign protein (antivenom, ATG) or drugs; immune complexes → fever, rash, arthralgia, proteinuria, low complement.'
},
{
 id:'im49', s:'Immunology', d:'Immunology',
 q:'A 38-year-old man has received tetanus-diphtheria boosters several times over the past few years, most recently 2 years ago at an urgent care visit. Today he receives another booster after a cut. Eight hours later the injection site on his arm becomes red, swollen, hard and painful, with a small area of darkening in the center by 24 hours. He has no fever, rash or joint pain. Biopsy of a similar lesion in another patient showed fibrinoid necrosis of small vessel walls with neutrophils.',
 labs:[['Anti-tetanus toxoid IgG','Very high'],['C3','Normal']],
 ask:'Which mechanism best explains this reaction?',
 c:[
  ['Systemic immune complex disease with low complement', 'This is serum sickness; his symptoms are local and complement is normal.'],
  ['IgE-mediated mast cell degranulation within minutes', 'This is type I and occurs within minutes.'],
  ['Bacterial infection introduced by the needle', 'Infection would take longer and often cause fever.'],
  ['Local formation of immune complexes in vessel walls at the injection site, activating complement and neutrophils', 'Correct. An Arthus reaction is a localized type III hypersensitivity reaction. In someone with high levels of preformed IgG, injected antigen forms immune complexes in and around small vessels at the site, activating complement and recruiting neutrophils. This causes edema, hemorrhage and sometimes necrosis within 4–12 hours. It can follow frequent tetanus or diphtheria boosters.'],
  ['T cell-mediated induration peaking at 48–72 hours', 'This describes a type IV reaction such as a TB skin test.'],
  ['Antibodies binding fixed antigens on skin cells', 'This describes type II reactions.']
 ], a:3,
 k:'Arthus reaction: local type III; preformed IgG + injected antigen → immune complexes in vessel walls → complement, neutrophils, necrosis in 4–12 h (frequent tetanus boosters).'
},
{
 id:'im50', s:'Immunology', d:'Pharmacology',
 q:'A 48-year-old man with end-stage kidney disease from IgA nephropathy, on hemodialysis for 4 years, is called in for a deceased-donor kidney transplant. He has no donor-specific antibodies, a calculated panel-reactive antibody of 4%, and a negative flow cytometric crossmatch; the organ shares three HLA antigens with him. Because his immunologic risk is judged to be low and the team wants to avoid the fevers, cytopenias and cytomegalovirus risk associated with lymphocyte-depleting induction, they choose a non-depleting chimeric monoclonal antibody directed at the alpha chain of a cytokine receptor expressed on activated but not resting T cells. Two 20 mg doses are planned, one at induction and one on postoperative day 4, with tacrolimus, mycophenolate mofetil and a prednisone taper for maintenance. The graft functions immediately, urine output is brisk and creatinine falls from 7.8 to 1.4 mg/dL by day 5. His total lymphocyte count is unchanged after the infusion, unlike the profound depletion seen in patients given antithymocyte globulin on the same unit, and he asks why his white cell count has not dropped. He also asks whether this antibody will make him more likely to develop an infection or a lymphoma than the depleting drug would, and how long its effect on his T cells lasts after the second dose.',
 labs:[['Creatinine (day 5)','1.4 mg/dL'],['White blood cells','7,100/mm³'],['Absolute lymphocytes','1,850/µL (unchanged)'],['Tacrolimus trough','9.1 ng/mL'],['Panel-reactive antibody','4%'],['Flow crossmatch','Negative'],['CMV serostatus','Donor positive, recipient positive'],['Urine output (day 1)','3,400 mL'],['Potassium','4.2 mEq/L'],['Graft ultrasound','Normal perfusion, no collection']],
 ask:'Which effect best explains how the induction drug prevents rejection?',
 c:[
  ['It blocks IL-2 binding to CD25, preventing clonal expansion of activated T cells', 'Correct. Basiliximab is a monoclonal antibody against CD25 (IL-2 receptor α chain), expressed on activated T cells. Blocking IL-2 signaling prevents T-cell proliferation, reducing acute rejection. It is used for induction in kidney transplants. Calcineurin inhibitors (tacrolimus, cyclosporine) block IL-2 production; sirolimus blocks mTOR signaling downstream of the IL-2 receptor.'],
  ['It binds CD52 and depletes lymphocytes', 'This describes alemtuzumab.'],
  ['It inhibits mTOR, blocking signaling downstream of the IL-2 receptor', 'This describes sirolimus.'],
  ['It inhibits IMP dehydrogenase, blocking purine synthesis in lymphocytes', 'This describes mycophenolate.'],
  ['It blocks CD80/86 costimulation of T cells', 'This describes belatacept.'],
  ['It inhibits calcineurin, preventing IL-2 transcription', 'This describes tacrolimus and cyclosporine.']
 ], a:0,
 k:'Basiliximab: anti-CD25 (IL-2Rα) → blocks IL-2 signaling, T-cell proliferation; transplant induction. Tacrolimus/cyclosporine ↓IL-2 production; sirolimus blocks mTOR.'
},
{
 id:'mu57', s:'Multisystem', d:'Physiology',
 q:'A 30-year-old woman with laboratory-confirmed influenza A is studied with her consent in a clinical physiology unit during the natural course of her illness. On the first evening her oral temperature rises from 37.0 to 39.4°C over 90 minutes. During this rise she reports feeling intensely cold, has visible shivering of the masseters and shoulder girdle, complains of aching, and wraps herself in two blankets and asks for the room to be warmed, even though her forehead and trunk feel hot to the examiner and her core temperature is already above normal. Skin blood flow measured by laser Doppler over the forearm falls by 60% from baseline and her fingers are pale and cool, while heart rate rises to 116/min and oxygen consumption rises by 35%. She then takes 1 g of acetaminophen. Over the following 2 hours her core temperature falls to 37.2°C; during this phase she throws off the blankets, her skin becomes flushed and warm, forearm skin blood flow rises above baseline, and she sweats profusely, soaking the bedsheets. Investigators sampling peripheral blood and cerebrospinal fluid measure a marked rise in circulating interleukin-1 beta, interleukin-6 and tumor necrosis factor alpha before the temperature rise, and a rise and then a fall in a lipid mediator in the cerebrospinal fluid that parallels the temperature curve.',
 labs:[['Peak core temperature','39.4°C'],['Forearm skin blood flow during rise','−60%'],['Oxygen consumption during rise','+35%'],['Heart rate during rise','116/min'],['Subjective sensation during rise','Cold'],['Core temperature after antipyretic','37.2°C'],['Skin blood flow during fall','Above baseline'],['Sweating during fall','Profuse'],['Circulating IL-1β, IL-6, TNF-α','Elevated before rise'],['Cerebrospinal fluid lipid mediator','Parallels temperature curve']],
 ask:'Which step most directly raises the hypothalamic temperature set point?',
 c:[
  ['Loss of sweat gland function', 'This causes hyperthermia, not a raised set point.'],
  ['Leukotriene production by neutrophils', 'Leukotrienes do not raise the hypothalamic set point.'],
  ['Thyroid hormone release raising metabolic rate', 'This causes heat intolerance, not fever.'],
  ['Histamine release from mast cells in the skin', 'This causes vasodilation and itching, not fever.'],
  ['IL-1, IL-6 and TNF-α induce COX-2 in the hypothalamus, increasing prostaglandin E2', 'Correct. Pyrogens (microbial products, IL-1, IL-6, TNF-α) act on the organum vasculosum of the lamina terminalis and hypothalamic endothelium to raise COX-2 and PGE2. PGE2 raises the set point in the preoptic area. The body then conserves and generates heat (vasoconstriction, shivering) so the person feels cold while temperature rises. Antipyretics (acetaminophen, NSAIDs) lower PGE2, resetting the set point; heat loss then causes sweating and flushing.'],
  ['Direct heating of the blood by bacteria', 'Bacteria do not directly heat the body this way.']
 ], a:4,
 k:'Fever: IL-1, IL-6, TNF-α → hypothalamic COX-2 → PGE2 → ↑set point → vasoconstriction, shivering; antipyretics ↓PGE2. Hyperthermia: set point unchanged.'
},
{
 id:'mu58', s:'Multisystem', d:'Microbiology',
 q:'A 58-year-old man from rural Arkansas presents in late June with 5 days of fever to 39.0°C, severe frontal headache, diffuse myalgia, anorexia, nausea and profound malaise. Two weeks earlier he spent 3 days hiking and clearing brush on his property and removed at least six attached ticks from his legs and waist; he recalls that they were small and that one had a single white dot on its back. He has had no travel outside the state, no animal bites, no new medications and no sick contacts. He specifically has no rash anywhere, including the palms, soles, wrists and ankles, which he and his wife have checked daily. Examination shows a temperature of 38.9°C, pulse 96/min, blood pressure 124/76 mm Hg, clear lungs, a soft abdomen with no hepatosplenomegaly, no lymphadenopathy, no conjunctival suffusion, no eschar, no meningismus and a normal neurologic examination. Laboratory studies show leukopenia with a left shift, thrombocytopenia, transaminases about four times the upper limit of normal, a mildly elevated creatinine and a normal bilirubin; blood cultures drawn on admission show no growth at 48 hours, a monospot and acute hepatitis serologies are negative, and malaria smears are negative. Careful review of the peripheral blood smear by an experienced technologist shows rare mulberry-like basophilic intracytoplasmic inclusions within monocytes, and polymerase chain reaction of whole blood is sent.',
 ex:[{t:'table',title:'Peripheral smear',head:['Finding','Result'],rows:[['Monocytes','Some contain mulberry-like cytoplasmic clusters'],['Neutrophils','Normal']]}],
 labs:[['White blood cells','2,600/mm³'],['Platelet count','78,000/mm³'],['Aspartate aminotransferase','168 U/L'],['Alanine aminotransferase','152 U/L'],['Creatinine','1.3 mg/dL'],['Total bilirubin','0.8 mg/dL'],['Rash','Absent'],['Blood cultures','No growth'],['Peripheral smear','Morulae in monocytes'],['Tick exposure','Multiple, 2 weeks prior']],
 ask:'Which statement about the organism is most accurate?',
 c:[
  ['It is a gram-negative bacillus spread by rabbit contact', 'This describes tularemia.'],
  ['It is a spirochete spread by Ixodes ticks that causes erythema migrans', 'This is Lyme disease.'],
  ['It is a rickettsia that causes a rash starting at the wrists and ankles', 'This is Rocky Mountain spotted fever.'],
  ['It is a protozoan that infects red blood cells, causing Maltese cross forms', 'This is babesiosis.'],
  ['It infects neutrophils and is spread by Ixodes ticks', 'This is anaplasmosis.'],
  ['It is an obligate intracellular gram-negative bacterium spread by the lone star tick that infects monocytes', 'Correct. Human monocytic ehrlichiosis (Ehrlichia chaffeensis) is spread by the lone star tick (Amblyomma americanum) in the southeastern and south-central US. It causes fever, headache, myalgias, leukopenia, thrombocytopenia and elevated transaminases, usually without a rash. Morulae (mulberry-like clusters) appear in monocytes. Anaplasma infects granulocytes. Treat with doxycycline without waiting for confirmation.']
 ], a:5,
 k:'Ehrlichiosis: E. chaffeensis, lone star tick; fever, leukopenia, thrombocytopenia, ↑LFTs; morulae in monocytes (Anaplasma: granulocytes); doxycycline.'
},
{
 id:'mu59', s:'Multisystem', d:'Biochemistry',
 q:'A 49-year-old man with long-standing alcohol use disorder is admitted for poor intake and falls. He eats little and drinks daily. Exam shows confusion, nystagmus and a wide-based unsteady gait. He also has a scaly, darkened rash on sun-exposed skin of his neck and hands, diarrhea, a smooth red tongue and perifollicular hemorrhages with corkscrew hairs. He is given IV fluids and vitamins.',
 labs:[['Hemoglobin','10.2 g/dL'],['MCV','112 fL'],['Magnesium','1.2 mg/dL'],['Phosphate','1.9 mg/dL'],['Folate','Low'],['Glucose','74 mg/dL']],
 ask:'Why should thiamine be given before IV glucose in this patient?',
 c:[
  ['Thiamine corrects the macrocytic anemia', 'Folate or B12 would correct macrocytic anemia.'],
  ['Thiamine prevents hypoglycemia', 'Thiamine does not raise glucose.'],
  ['Glucose metabolism uses thiamine-dependent enzymes, so glucose without thiamine can worsen Wernicke encephalopathy', 'Correct. Thiamine (B1) is a cofactor for pyruvate dehydrogenase, α-ketoglutarate dehydrogenase, transketolase and branched-chain ketoacid dehydrogenase. Giving glucose first increases demand on these enzymes and can precipitate or worsen Wernicke encephalopathy (confusion, ophthalmoplegia/nystagmus, ataxia). This patient also has signs of niacin deficiency (pellagra: dermatitis, diarrhea, dementia), vitamin C deficiency (scurvy) and folate deficiency.'],
  ['Thiamine is needed to absorb glucose from the gut', 'IV glucose bypasses the gut.'],
  ['Glucose blocks thiamine from crossing the blood-brain barrier', 'This is not how glucose worsens Wernicke encephalopathy.'],
  ['Glucose causes thiamine to be lost in the urine', 'This is not the mechanism.']
 ], a:2,
 k:'Alcohol use: thiamine (Wernicke-Korsakoff), folate (macrocytosis), niacin (pellagra), vitamin C (scurvy), Mg, phosphate deficiencies. Give thiamine before glucose (thiamine-dependent PDH, α-KGDH).'
},
{
 id:'mu60', s:'Multisystem', d:'Biochemistry',
 q:'A 4-year-old boy who arrived from a refugee camp 2 weeks ago is brought in because he bumps into furniture at dusk. His mother says he eats mostly rice and has had three bouts of pneumonia and prolonged diarrhea this year. He is at the 3rd percentile for weight. Examination shows dry, lusterless conjunctivae with small triangular foamy gray patches lateral to the cornea, a hazy cornea in the right eye, and rough, dry skin with follicular prominence over the arms. Daytime visual acuity is near normal. Complete blood count shows a mild normocytic anemia with a normal ferritin, and serum zinc is normal.',
 ask:'Which deficiency best explains these findings?',
 c:[
  ['Niacin, needed for NAD and NADP', 'Pellagra causes photosensitive dermatitis, diarrhea and dementia without eye changes of this kind.'],
  ['Vitamin A, needed to regenerate rhodopsin and to maintain epithelial differentiation and mucosal immunity', 'Vitamin A deficiency causes night blindness first, then conjunctival xerosis with Bitot spots and eventually corneal ulceration and keratomalacia. It also impairs epithelial barriers and immune function, which explains the repeated respiratory and diarrheal infections, and follicular hyperkeratosis of the skin.'],
  ['Vitamin B12, needed for methylmalonyl-CoA mutase and methionine synthase', 'B12 deficiency causes macrocytic anemia and posterior column findings, not Bitot spots.'],
  ['Vitamin E, a lipid-soluble antioxidant', 'Vitamin E deficiency causes hemolysis and spinocerebellar signs rather than conjunctival changes.'],
  ['Riboflavin, needed for FAD and FMN', 'Riboflavin deficiency causes angular cheilitis, glossitis and corneal vascularization, not night blindness with Bitot spots.'],
  ['Zinc, needed for many metalloenzymes', 'Serum zinc is normal, and zinc deficiency causes perioral and acral dermatitis with diarrhea.']
 ], a:1,
 k:'Vitamin A deficiency: night blindness, conjunctival xerosis with Bitot spots, keratomalacia, follicular hyperkeratosis and impaired mucosal immunity with recurrent infection.'
},
{
 id:'mu61', s:'Multisystem', d:'Microbiology',
 q:'A 46-year-old man from the Missouri Ozarks presents with 4 days of fever to 39.6°C, rigors, severe headache, myalgia and prostration. One week before the illness began he shot, skinned and dressed four wild rabbits with bare hands; two of the rabbits had seemed unusually slow and easy to approach. He has also had numerous tick bites while hunting. Examination shows a temperature of 39.4°C, pulse 88/min despite the fever, and a 1.5 cm punched-out ulcer with a heaped-up edge and an eschar-like dark necrotic base on the lateral aspect of the right index finger, which he first noticed 3 days ago as a small papule. There is tender right epitrochlear and axillary lymphadenopathy, with the largest axillary node measuring 4 cm, warm and fluctuant at its center, and faint overlying erythema. There is no pharyngeal exudate, no conjunctival involvement, no pulmonary finding on examination and no splenomegaly, and a chest radiograph shows a small right pleural effusion with patchy infiltrate. The laboratory is specifically notified before specimens are sent and processing is moved to a biosafety cabinet. Blood cultures remain negative, but aspirate from the axillary node grows, after 5 days, tiny pleomorphic gram-negative coccobacilli that fail to grow on routine sheep blood agar but grow on chocolate and buffered charcoal yeast extract media containing cysteine; the organism is oxidase negative and weakly catalase positive.',
 labs:[['Temperature','39.4°C'],['Pulse','88/min (relative bradycardia)'],['Finger lesion','Punched-out ulcer with necrotic base'],['Regional nodes','4 cm, tender, fluctuant'],['Chest radiograph','Small effusion, patchy infiltrate'],['Routine blood agar','No growth'],['Cysteine-containing media','Growth at 5 days'],['Gram stain','Tiny gram-negative coccobacilli'],['Oxidase','Negative'],['Laboratory precautions','Biosafety cabinet']],
 ask:'Which statement about this organism is most accurate?',
 c:[
  ['It is a spirochete that causes a target-shaped rash', 'This describes Lyme disease.'],
  ['It is a gram-negative rod from cat scratches', 'This describes Bartonella henselae.'],
  ['It is a fungus acquired from rose thorns', 'This describes sporotrichosis.'],
  ['It is a gram-positive rod that forms a painless black eschar', 'This describes cutaneous anthrax, which is painless.'],
  ['It is a gram-negative rod spread by flea bites from rodents with very large buboes', 'This describes plague (Yersinia pestis).'],
  ['It is a facultative intracellular bacterium spread by rabbits, ticks and deer flies, highly infectious to lab workers', 'Correct. Tularemia (Francisella tularensis) is spread by contact with infected rabbits, tick and deer fly bites, or inhalation. Ulceroglandular tularemia causes a skin ulcer with painful regional lymphadenopathy. It survives inside macrophages and is highly infectious in the lab (a potential bioterrorism agent), so labs must be warned. Culture needs cysteine-enriched media. Treat with streptomycin or gentamicin (doxycycline or ciprofloxacin for milder cases).']
 ], a:5,
 k:'Tularemia: Francisella tularensis; rabbits, ticks, deer flies; ulceroglandular; intracellular; lab hazard; cysteine media; streptomycin/gentamicin.'
},
{
 id:'mu62', s:'Multisystem', d:'Biochemistry',
 q:'A 7-year-old girl with Lennox-Gastaut syndrome has 20 to 40 seizures a day despite adequate trials of three antiseizure medications at therapeutic concentrations. Under supervision of a pediatric neurologist and a dietitian she is started on a strictly calculated diet with a 4 to 1 ratio of fat to combined carbohydrate and protein by weight, providing about 90% of calories as long-chain fat, with carbohydrate limited to roughly 10 g a day and protein kept at the minimum required for growth. She is admitted for initiation with close monitoring. Within 48 hours her urine dipstick shows large ketones and her breath has a fruity odor; by 2 weeks her seizure frequency has fallen to fewer than five a day and her alertness has improved. Serial laboratory studies show a blood beta-hydroxybutyrate of 4.6 mmol/L, a bicarbonate of 19 mEq/L with a venous pH of 7.33, and a plasma glucose that remains between 68 and 84 mg/dL throughout, including after a 10-hour overnight fast. Her insulin is low and her glucagon-to-insulin ratio is high, free fatty acids are elevated, and her plasma alanine and lactate are at the low end of normal. She has no inborn error of fatty acid oxidation, a normal acylcarnitine profile and a normal pyruvate dehydrogenase assay. Her parents ask why her blood sugar has not fallen despite her eating almost no carbohydrate.',
 labs:[['Dietary fat:carbohydrate+protein ratio','4:1'],['Urine ketones','Large'],['Beta-hydroxybutyrate','4.6 mmol/L'],['Plasma glucose','68–84 mg/dL'],['Bicarbonate','19 mEq/L'],['Venous pH','7.33'],['Insulin','Low'],['Free fatty acids','Elevated'],['Acylcarnitine profile','Normal'],['Seizure frequency','40/day to <5/day']],
 ask:'Which statement best describes her fuel metabolism on this diet?',
 c:[
  ['Fatty acids are converted into glucose in the liver', 'Even-chain fatty acids cannot make net glucose.'],
  ['The liver makes ketone bodies from fatty acid β-oxidation, and the brain uses them for fuel, sparing glucose', 'Correct. On a ketogenic diet, low insulin and high glucagon promote lipolysis and hepatic β-oxidation; acetyl-CoA is converted to acetoacetate and β-hydroxybutyrate (HMG-CoA synthase is the key enzyme). The liver lacks succinyl-CoA:acetoacetate CoA transferase (thiophorase), so it cannot use ketones; the brain, heart and muscle can. The liver maintains glucose by gluconeogenesis (from glycerol and amino acids) and glycogen. Ketogenic diets reduce seizures in refractory epilepsy and are used in pyruvate dehydrogenase deficiency and GLUT1 deficiency.'],
  ['Glycogen stores provide all of her glucose for weeks', 'Glycogen is used up within about a day.'],
  ['Insulin levels rise to drive fat storage', 'Insulin is low on this diet.'],
  ['The liver uses ketone bodies as its main fuel', 'The liver cannot use ketones because it lacks thiophorase.'],
  ['Red blood cells switch to ketone bodies for energy', 'RBCs lack mitochondria and use only glucose.']
 ], a:1,
 k:'Ketogenic diet: low insulin → lipolysis, hepatic β-oxidation → ketones (liver can\'t use, lacks thiophorase); brain uses ketones; glucose from gluconeogenesis; used for refractory epilepsy, PDH and GLUT1 deficiency.'
},
{
 id:'ms64', s:'Musculoskeletal', d:'Pathology',
 q:'A 15-year-old boy presents with a painless hard lump just above the right knee that he first noticed about a year ago. It has enlarged slowly over that time in proportion to his own growth, and it has not changed in character; over the past 2 months it has become uncomfortable when he kneels on a hard floor, and he notes a snapping sensation when he flexes the knee fully as the hamstring tendon rides over it. He has had no night pain, no fever, no weight loss and no injury, and he is otherwise well with a normal growth velocity. Examination shows a hard, bony, non-tender mass measuring 4 cm fixed to the medial aspect of the distal femoral metaphysis just proximal to the joint line, immobile relative to the bone, with normal overlying skin, no warmth, no erythema, no bruit, no dilated veins and no lymphadenopathy; the knee has full painless range of motion with stable ligaments and no effusion, and the neurovascular examination of the limb is normal. He has one similar smaller lesion at the proximal humerus and no family history of multiple bony lumps or short stature. Radiographs show a pedunculated bony outgrowth arising from the metaphysis of the distal femur, directed away from the knee joint, in which the cortex of the lesion is continuous with the cortex of the femur and the medullary cavity of the lesion is continuous with the medullary cavity of the femur. MRI shows the lesion capped by a layer of cartilage of uniform thickness measuring 1 cm, with no soft tissue mass, no peripheral edema and no bony destruction.',
 labs:[['Age','15 years'],['Lesion site','Distal femoral metaphysis'],['Direction of growth','Away from the joint'],['Cortical continuity','Continuous with femur'],['Medullary continuity','Continuous with femur'],['Cartilage cap thickness','1 cm, uniform'],['Soft tissue mass','Absent'],['Night pain','Absent'],['Other lesions','One at proximal humerus'],['Family history','Negative']],
 ask:'Which statement about this lesion is most accurate?',
 c:[
  ['It is a cartilage tumor inside the medullary cavity of the hand', 'This is an enchondroma.'],
  ['It is a small round blue cell tumor with an onion-skin periosteal reaction', 'This describes Ewing sarcoma.'],
  ['It is a soap bubble lesion at the epiphysis with multinucleated giant cells', 'This is giant cell tumor of bone.'],
  ['It is a malignant tumor with a sunburst pattern and Codman triangle', 'This describes osteosarcoma.'],
  ['It is the most common benign bone tumor, formed by a cartilage-capped outgrowth continuous with the marrow cavity', 'Correct. Osteochondroma is the most common benign bone tumor, usually in adolescent males at the metaphysis of long bones near the knee. It is a mature bone stalk with a cartilage cap; cortex and marrow are continuous with the parent bone. Growth stops at skeletal maturity. Rarely it turns into chondrosarcoma (more likely with multiple lesions, as in hereditary multiple exostoses from EXT mutations, or a thick, growing cap in an adult).'],
  ['It is a small painful lesion relieved by NSAIDs', 'This describes osteoid osteoma.']
 ], a:4,
 k:'Osteochondroma: most common benign bone tumor; cartilage-capped exostosis continuous with marrow; adolescent males near knee; rare transformation to chondrosarcoma (EXT mutations).'
},
{
 id:'ms65', s:'Musculoskeletal', d:'Anatomy',
 q:'A 58-year-old man underwent elective coronary angiography through the right common femoral artery, during which arterial access required three passes and he received unfractionated heparin and a glycoprotein IIb/IIIa inhibitor; manual compression was applied for 20 minutes after sheath removal. Within hours a large, tense hematoma developed in the right groin extending into the upper thigh, with a hemoglobin fall from 13.8 to 10.6 g/dL. Two days later he reports that his right knee gives way when he walks and that he cannot climb stairs or rise from a low chair without using his arms. Examination shows a large ecchymosis over the right groin and anteromedial thigh with a palpable, firm, non-pulsatile mass below the inguinal ligament and no bruit; the limb is warm with strong dorsalis pedis and posterior tibial pulses. Strength testing shows right knee extension of 2/5 with the quadriceps failing to contract against gravity and visible atrophy beginning, right hip flexion of 4−/5, and 5/5 strength in hip adduction, hip abduction, hip extension, knee flexion, ankle dorsiflexion and plantar flexion. The right patellar reflex is absent while the left is 2+, and both ankle reflexes are 2+. Sensation to pinprick and light touch is reduced over the anterior and anteromedial aspect of the right thigh and continuously over the medial aspect of the leg from below the knee to the medial malleolus, with normal sensation over the medial thigh alone, the lateral thigh, the dorsum of the foot and the sole. Straight leg raising is negative and there is no back pain or sphincter disturbance.',
 labs:[['Procedure','Right femoral arterial access'],['Hemoglobin fall','13.8 to 10.6 g/dL'],['Knee extension','2/5 right'],['Hip adduction','5/5'],['Hip flexion','4−/5'],['Patellar reflex','Absent right, 2+ left'],['Sensory loss','Anterior thigh and medial leg to malleolus'],['Dorsal foot sensation','Normal'],['Pulses','Strong'],['Groin','Firm non-pulsatile hematoma']],
 ask:'Which nerve is most likely injured?',
 c:[
  ['Femoral nerve (L2–L4)', 'Correct. The femoral nerve passes under the inguinal ligament lateral to the femoral artery and can be compressed by a groin hematoma or injured by procedures. It supplies the quadriceps (knee extension) and iliacus and sartorius, gives sensation to the anterior thigh and, via the saphenous nerve, the medial leg. Loss causes knee buckling and an absent patellar reflex.'],
  ['Sciatic nerve', 'This affects hamstrings and most of the leg below the knee.'],
  ['Common fibular (peroneal) nerve', 'This causes foot drop.'],
  ['Obturator nerve', 'This causes weak hip adduction and medial thigh numbness.'],
  ['Superior gluteal nerve', 'This causes a Trendelenburg gait.'],
  ['Lateral femoral cutaneous nerve', 'This causes lateral thigh numbness without weakness.']
 ], a:0,
 k:'Femoral nerve (L2–L4): quadriceps (knee extension), patellar reflex, anterior thigh + medial leg (saphenous) sensation; injured by groin hematoma, catheterization, pelvic surgery.'
},
{
 id:'ms66', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 49-year-old woman with rheumatoid arthritis has had liver enzyme elevations and mouth ulcers on methotrexate and wants to switch. Her rheumatologist starts an oral drug that inhibits an enzyme in the de novo pyrimidine synthesis pathway, blocking T-cell proliferation. She is counseled about effective contraception because the drug is teratogenic and stays in the body a long time. If she plans to become pregnant, an accelerated elimination procedure will be needed.',
 ex:[{t:'table',title:'Pyrimidine synthesis',head:['Step','Enzyme'],rows:[['Carbamoyl phosphate formation','CPS II'],['Dihydroorotate → orotate','Dihydroorotate dehydrogenase'],['Orotate → UMP','UMP synthase']]}],
 ask:'Which drug was most likely started, and how is it eliminated quickly if needed?',
 c:[
  ['Azathioprine, a purine analog', 'This affects purine synthesis.'],
  ['Mycophenolate, which inhibits IMP dehydrogenase in purine synthesis', 'This blocks purine, not pyrimidine, synthesis.'],
  ['Hydroxychloroquine, which raises lysosomal pH', 'This is not a pyrimidine synthesis inhibitor.'],
  ['Leflunomide, which inhibits dihydroorotate dehydrogenase; cholestyramine speeds its removal', 'Correct. Leflunomide (active metabolite teriflunomide) inhibits dihydroorotate dehydrogenase, blocking pyrimidine synthesis and T-cell proliferation. It is a DMARD for rheumatoid arthritis. Side effects: diarrhea, hepatotoxicity, hypertension, teratogenicity. Its metabolite undergoes enterohepatic recirculation and has a very long half-life, so cholestyramine or activated charcoal is used to accelerate elimination before pregnancy.'],
  ['Sulfasalazine, which is split by gut bacteria', 'This is not a pyrimidine synthesis inhibitor.'],
  ['Methotrexate, which inhibits dihydrofolate reductase', 'She is switching away from methotrexate.']
 ], a:3,
 k:'Leflunomide: inhibits dihydroorotate dehydrogenase (pyrimidine synthesis) → ↓T-cell proliferation; RA; hepatotoxic, teratogenic; long half-life, remove with cholestyramine.'
},
{
 id:'ms67', s:'Musculoskeletal', d:'Pathology',
 q:'A 56-year-old man has had deep, dull, boring pain in the left hip and pelvis for 6 months. It was initially intermittent and attributed to degenerative disease, but it is now constant, wakes him most nights and is not relieved by rest or by nonsteroidal anti-inflammatory drugs; he has lost 4 kg. Examination shows a firm, deep, non-tender fullness in the left iliac fossa, pain at the extremes of hip rotation with otherwise preserved range of motion, no warmth or erythema, no lymphadenopathy and a normal neurologic examination of the limb. He has no history of radiation, no known hereditary exostoses or enchondromatosis and no prior bone lesion. Radiographs show a large destructive lesion of the left iliac wing measuring 11 cm, with a wide zone of transition, prominent endosteal scalloping of the inner cortex, areas of cortical thickening and expansion, and dense internal mineralization in a pattern of rings, arcs and stippled flocculent densities; there is no periosteal sunburst and no Codman triangle. CT and MRI confirm cortical breakthrough along the inner table with a 4 cm lobulated soft tissue mass extending into the iliacus, with lobules showing very high T2 signal and peripheral septal enhancement. Serum calcium, alkaline phosphatase, prostate-specific antigen and a myeloma screen are normal, and staging CT of the chest shows no pulmonary metastasis. Core needle biopsy shows lobules of hypercellular hyaline cartilage with chondrocytes showing nuclear enlargement, hyperchromasia and occasional binucleation, permeating and entrapping pre-existing lamellar bone trabeculae at the periphery, with myxoid change and no osteoid produced directly by the tumour cells.',
 labs:[['Lesion size','11 cm, left ilium'],['Zone of transition','Wide'],['Endosteal scalloping','Prominent'],['Matrix mineralization','Rings and arcs'],['Soft tissue extension','4 cm into iliacus'],['Alkaline phosphatase','Normal'],['Prostate-specific antigen','Normal'],['Chest CT','No metastasis'],['Biopsy','Atypical hyaline cartilage permeating bone'],['Tumour osteoid','Absent']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is a benign tumor that needs no treatment', 'Chondrosarcoma is malignant.'],
  ['It is metastatic prostate cancer with osteoblastic lesions', 'Biopsy shows malignant cartilage.'],
  ['It is a malignant cartilage tumor of older adults that is treated mainly by surgery because it resists chemotherapy and radiation', 'Correct. Chondrosarcoma is a malignant cartilage-forming tumor, usually in adults aged 40–60, often in the pelvis, proximal femur or shoulder girdle. Radiographs show a lytic lesion with ring-and-arc ("popcorn") calcifications and endosteal scalloping. It can arise de novo or from an enchondroma or osteochondroma. It responds poorly to chemotherapy and radiation, so wide surgical excision is the main treatment.'],
  ['It is multiple myeloma with punched-out lesions', 'Myeloma does not form malignant cartilage.'],
  ['It is the most common primary malignant bone tumor in children, near the knee', 'This is osteosarcoma.'],
  ['It is a small round blue cell tumor with t(11;22)', 'This is Ewing sarcoma, which responds to chemotherapy.']
 ], a:2,
 k:'Chondrosarcoma: malignant cartilage tumor, adults 40–60, pelvis/proximal femur; ring-and-arc calcifications, endosteal scalloping; resistant to chemo/radiation → surgery.'
},
{
 id:'ms68', s:'Musculoskeletal', d:'Physiology',
 q:'A 66-year-old woman with osteoporosis is started on a twice-yearly subcutaneous injection of a monoclonal antibody. Her physician explains how the drug works using a diagram of bone remodeling in which osteoblast-lineage cells express a membrane ligand that binds a receptor on osteoclast precursors, and also secrete a decoy receptor that limits this interaction. PTH and estrogen influence the balance between the ligand and the decoy.',
 ex:[{t:'table',title:'Bone remodeling signals',head:['Molecule','Source','Effect'],rows:[['RANKL','Osteoblasts/stromal cells','Binds RANK on precursors → osteoclast formation'],['OPG','Osteoblasts','Decoy receptor that binds RANKL'],['M-CSF','Osteoblasts','Supports osteoclast precursor survival']]}],
 ask:'Which statement best describes the drug and the physiology?',
 c:[
  ['The drug binds sclerostin to increase bone formation', 'This describes romosozumab.'],
  ['The drug (denosumab) binds RANKL and acts like OPG; estrogen loss after menopause raises RANKL relative to OPG', 'Correct. Osteoblasts make RANKL (and M-CSF), which binds RANK on osteoclast precursors and drives osteoclast formation and activation. OPG is a decoy receptor that binds RANKL. Continuously high PTH raises RANKL and lowers OPG (intermittent PTH is mainly anabolic); estrogen raises OPG and promotes osteoclast apoptosis, so menopause increases bone resorption. Denosumab is a monoclonal antibody that binds RANKL like OPG, reducing resorption. Stopping it can cause rapid bone loss.'],
  ['The drug binds RANK on osteoblasts and stimulates bone formation', 'RANK is on osteoclast precursors; denosumab binds RANKL.'],
  ['The drug activates PTH receptors intermittently to stimulate osteoblasts', 'This describes teriparatide.'],
  ['The drug inhibits farnesyl pyrophosphate synthase in osteoclasts', 'This is the mechanism of bisphosphonates.'],
  ['Estrogen raises RANKL and lowers OPG', 'Estrogen does the opposite.']
 ], a:1,
 k:'Bone remodeling: osteoblast RANKL + M-CSF → osteoclasts; OPG = decoy. Estrogen ↑OPG; menopause ↑RANKL. Denosumab = anti-RANKL; bisphosphonates; teriparatide; romosozumab (anti-sclerostin).'
},
{
 id:'ms69', s:'Musculoskeletal', d:'Biochemistry',
 q:'A 19-year-old woman has frequent dislocations of her shoulders and kneecaps. She bruises easily and her cuts heal into wide, thin, "cigarette paper" scars. Exam shows very stretchy, soft, velvety skin and joints that bend far beyond normal range. Her mother has similar features. Genetic testing shows a mutation in a gene for a type V collagen chain.',
 ex:[{t:'table',title:'Collagen synthesis',head:['Location','Step'],rows:[['Rough ER','Hydroxylation of proline and lysine (vitamin C)'],['Rough ER','Glycosylation; triple helix (procollagen) forms'],['Outside the cell','Cleavage of terminal propeptides (procollagen peptidases)'],['Outside the cell','Cross-linking by lysyl oxidase (copper)']]}],
 ask:'Which statement best explains her condition?',
 c:[
  ['Vitamin C deficiency impairing collagen hydroxylation', 'Scurvy causes gum bleeding and corkscrew hairs; her condition is inherited.'],
  ['A defect in type IV collagen causing hearing loss and hematuria', 'This is Alport syndrome.'],
  ['A defect in collagen structure or processing weakens connective tissue of skin, joints and vessels', 'Correct. Ehlers-Danlos syndrome is a group of disorders of collagen synthesis or structure. Classic type (type V collagen, autosomal dominant) causes skin hyperextensibility, joint hypermobility and atrophic scars. Hypermobile type is most common. Vascular type (type III collagen) can cause rupture of arteries, bowel or uterus. Some forms involve defective procollagen peptidase or lysyl hydroxylase.'],
  ['A defect in type I collagen causing brittle bones and blue sclerae', 'This is osteogenesis imperfecta.'],
  ['A defect in fibrillin-1 causing tall stature and lens dislocation', 'This is Marfan syndrome.'],
  ['A defect in copper transport (ATP7A) impairing lysyl oxidase', 'This is Menkes disease, with kinky hair and neurodegeneration.']
 ], a:2,
 k:'Ehlers-Danlos: collagen defects (classic = type V; vascular = type III); hyperextensible skin, hypermobile joints, atrophic scars, easy bruising; vascular type: arterial/bowel rupture.'
},
{
 id:'ms70', s:'Musculoskeletal', d:'Pathology',
 q:'A 17-year-old boy has had pain in the right mid-thigh for 4 months. The pain is a deep, constant, boring ache that is markedly worse at night, wakes him from sleep most nights between 1 and 3 am, and is unrelated to activity; it is not worse on weight bearing and does not improve with rest. He has discovered that a single dose of ibuprofen relieves it almost completely within 20 to 30 minutes, reliably and reproducibly, and that acetaminophen has no effect at all. He has had no injury, no fever, no night sweats, no weight loss and no preceding illness; he has not travelled and has no risk factors for infection or malignancy. Examination shows mild localized tenderness over the anterolateral aspect of the mid femur with no mass, no swelling, no warmth, no erythema and no overlying skin change, and the hip and knee have a full painless range of motion with normal strength and a normal neurologic and vascular examination. Mild atrophy of the right thigh is attributed to disuse. The white cell count, erythrocyte sedimentation rate, C-reactive protein and alkaline phosphatase are all normal, and blood cultures are negative. Radiographs show a small round radiolucency measuring 9 mm within the thickened cortex of the mid femoral diaphysis, surrounded by a dense rim of uniform reactive sclerosis and marked fusiform periosteal new bone; thin-section CT confirms a sharply marginated intracortical nidus of under 1.5 cm containing a central density, and MRI shows surrounding marrow and soft tissue edema out of proportion to the small size of the lesion.',
 labs:[['Age','17 years'],['Pain character','Night pain, wakes from sleep'],['Response to ibuprofen','Near-complete relief in 20–30 minutes'],['Response to acetaminophen','None'],['Nidus size','9 mm'],['Location','Intracortical, femoral diaphysis'],['Surrounding bone','Dense reactive sclerosis'],['Erythrocyte sedimentation rate','Normal'],['Blood cultures','Negative'],['MRI','Marrow edema out of proportion to lesion']],
 ask:'Which mechanism best explains why NSAIDs relieve his pain?',
 c:[
  ['The pain is from a stress fracture that NSAIDs heal', 'Radiographs show a nidus with reactive sclerosis.'],
  ['NSAIDs block RANKL in the tumor', 'NSAIDs inhibit COX enzymes.'],
  ['The lesion is an infection that NSAIDs treat', 'This is a tumor, not osteomyelitis.'],
  ['The tumor releases histamine', 'Prostaglandins mediate the pain.'],
  ['NSAIDs shrink the tumor directly', 'They relieve pain by blocking prostaglandins, not by shrinking the tumor.'],
  ['The tumor makes high levels of prostaglandins, which NSAIDs block by inhibiting COX', 'Correct. Osteoid osteoma is a benign bone-forming tumor of young males, usually under 2 cm, in the cortex of long bones (femur, tibia). It has a central nidus of osteoid and woven bone surrounded by reactive sclerosis. The nidus produces prostaglandin E2, causing night pain that responds well to NSAIDs. Osteoblastoma is larger (>2 cm), often in the spine, and not NSAID responsive.']
 ], a:5,
 k:'Osteoid osteoma: young males, <2 cm cortical nidus with sclerotic rim; night pain relieved by NSAIDs (tumor PGE2). Osteoblastoma: >2 cm, spine, not NSAID responsive.'
},
{
 id:'ms71', s:'Musculoskeletal', d:'Anatomy',
 q:'A 44-year-old recreational distance runner has had 3 months of burning pain, tingling and a sensation of walking on pebbles affecting the sole of the left foot, including the heel, the arch and the plantar surfaces of all the toes. The symptoms are worst at night, often waking her, and are aggravated by prolonged standing, by running and by wearing stiff shoes, and are partly relieved by removing the shoe and massaging the arch. She sustained a severe inversion sprain of the left ankle 1 year ago that was treated in a walking boot and left her with persistent medial ankle swelling. Examination shows mild fullness and tenderness in the region posterior and inferior to the medial malleolus, with a hindfoot in slight valgus and a flattened medial longitudinal arch on weight bearing. Percussion just behind and below the medial malleolus, between the malleolus and the Achilles tendon, reproduces an electric tingling that radiates distally into the sole and toes, and holding the foot in forced eversion and dorsiflexion for 30 seconds reproduces her symptoms. Sensation to light touch and pinprick is reduced over the plantar surface of the foot and the plantar aspects of the toes, while sensation over the dorsum of the foot, the first web space, the lateral border of the foot and the skin over the posterior heel pad is entirely normal. There is mild weakness of toe flexion and of abduction and adduction of the toes, with early wasting of the abductor hallucis. Ankle dorsiflexion, plantar flexion and inversion strength are 5/5, the ankle reflex is normal, and the posterior tibial pulse is palpable.',
 labs:[['Duration','3 months'],['Symptom location','Entire plantar surface'],['Night symptoms','Prominent'],['Percussion behind medial malleolus','Reproduces tingling into sole'],['Dorsiflexion-eversion test','Positive'],['Dorsal foot sensation','Normal'],['Posterior heel sensation','Normal'],['Toe flexion and intrinsics','Mildly weak'],['Ankle plantar flexion','5/5'],['Prior injury','Inversion sprain 1 year ago']],
 ask:'Which nerve is most likely compressed, and where?',
 c:[
  ['The tibial nerve in the tarsal tunnel behind the medial malleolus, under the flexor retinaculum', 'Correct. Tarsal tunnel syndrome is compression of the tibial nerve (or its plantar branches) in the tarsal tunnel, posterior and inferior to the medial malleolus beneath the flexor retinaculum. Causes include trauma, flat feet, ganglia and swelling. It causes burning pain and numbness of the sole (medial and lateral plantar nerves) with a positive Tinel sign; the heel (calcaneal branches, which often branch earlier) may be spared. Contents: tibialis posterior, flexor digitorum longus, posterior tibial artery and vein, tibial nerve, flexor hallucis longus ("Tom, Dick And Very Nervous Harry").'],
  ['The saphenous nerve at the medial knee', 'This affects the medial leg and ankle sensation.'],
  ['The femoral nerve under the inguinal ligament', 'This causes knee extension weakness.'],
  ['The sural nerve behind the lateral malleolus', 'This causes lateral foot numbness.'],
  ['The common fibular nerve at the fibular neck', 'This causes foot drop and dorsal foot numbness.'],
  ['The deep fibular nerve under the extensor retinaculum', 'This causes numbness between the first and second toes.']
 ], a:0,
 k:'Tarsal tunnel syndrome: tibial nerve under flexor retinaculum behind medial malleolus → burning plantar pain/numbness, Tinel sign; contents "Tom, Dick And Very Nervous Harry".'
},
{
 id:'ne79', s:'Neurology', d:'Genetics',
 q:'A 66-year-old man has had a worsening tremor of his hands when he reaches for objects and an unsteady gait over 3 years. His wife notes he has become forgetful and less motivated. Exam shows an intention tremor, wide-based gait and mild parkinsonism. MRI shows increased T2 signal in the middle cerebellar peduncles. His daughter had early menopause at 39, and his grandson has intellectual disability and autism features.',
 ex:[{t:'table',title:'Genetic testing of FMR1 (CGG repeats)',head:['Person','Repeats'],rows:[['Patient','110'],['Daughter','118'],['Grandson','>400, methylated'],['Normal range','5–44']]}],
 ask:'Which mechanism best explains the patient\'s neurologic disease?',
 c:[
  ['A polyglutamine protein aggregates in striatal neurons', 'This is Huntington disease (CAG repeats).'],
  ['A GAA expansion reduces frataxin', 'This is Friedreich ataxia, with onset in youth.'],
  ['A full mutation silences FMR1 by methylation in the patient', 'His repeat count is in the premutation range.'],
  ['A CTG expansion in DMPK', 'This is myotonic dystrophy.'],
  ['A premutation-range repeat increases FMR1 mRNA, which is toxic to neurons', 'Correct. Fragile X-associated tremor/ataxia syndrome affects older male (and some female) premutation carriers (55–200 CGG repeats). Unlike full mutations, which methylate and silence FMR1, premutations raise FMR1 mRNA, which sequesters RNA-binding proteins (RNA toxicity), causing intention tremor, ataxia, cognitive decline and middle cerebellar peduncle signal. Female premutation carriers can have primary ovarian insufficiency. Repeats expand when passed through mothers, so his grandson has the full mutation.'],
  ['Loss of dopaminergic neurons in the substantia nigra from α-synuclein', 'This is Parkinson disease; his main features are cerebellar.']
 ], a:4,
 k:'FXTAS: FMR1 premutation (55–200 CGG) in older men → RNA toxicity → intention tremor, ataxia, cognitive decline, MCP sign; female premutation → ovarian insufficiency; maternal expansion to full mutation.'
},
{
 id:'ne80', s:'Neurology', d:'Pathology',
 q:'A 9-year-old girl is referred by her school because of difficulty with reading and arithmetic, inattention and the need for extra time on tests; she repeated the second grade. Her parents report that she has always had \'birthmarks\' that were present from infancy and have increased in number. On examination she has eight flat, uniformly light-brown macules with smooth borders ranging from 1.7 to 3.2 cm in greatest diameter over the trunk, buttocks and thighs, along with dense clusters of small brown freckles in both axillae and in the inguinal folds; there are also four soft, violaceous, dome-shaped papules on the back that invaginate when pressed, like a buttonhole. Slit-lamp examination by an ophthalmologist shows multiple small, dome-shaped, tan, raised lesions on the surface of both irides. Her height is at the 10th percentile and her head circumference at the 92nd; she has mild bowing of the right tibia. Her visual acuity is 20/40 in the left eye and 20/20 in the right, with mild dyschromatopsia and a subtle left relative afferent pupillary defect, and the left optic disc is pale. Her blood pressure is 108/68 mm Hg with normal plasma metanephrines. MRI of the orbits and brain shows fusiform enlargement with enhancement of the left intraorbital and intracanalicular optic nerve, and several non-enhancing T2 hyperintense foci in the basal ganglia and brainstem. Her father has more than 40 similar soft cutaneous tumors over his trunk and arms, café-au-lait macules and axillary freckling, and underwent resection of a plexiform lesion of the neck in his twenties.',
 labs:[['Café-au-lait macules','eight, >1.5 cm'],['Axillary and inguinal freckling','present'],['Cutaneous neurofibromas','four on the back'],['Lisch nodules','present, both irides'],['Visual acuity','20/40 left, 20/20 right'],['Afferent pupillary defect','subtle, left'],['Orbital MRI','enhancing left optic nerve glioma'],['Brain MRI','T2 foci in basal ganglia and brainstem'],['Plasma metanephrines','normal'],['Family history','father affected']],
 ask:'Which statement best explains how the gene mutation leads to tumors in this disorder?',
 c:[
  ['Loss of hamartin or tuberin, activating mTOR', 'This is tuberous sclerosis.'],
  ['Loss of merlin, a cytoskeletal protein, causing schwannomas', 'This is NF2 (chromosome 22).'],
  ['Loss of RB causing retinal tumors', 'This is retinoblastoma.'],
  ['Loss of neurofibromin, a GTPase-activating protein, leaves RAS in its active GTP-bound state', 'Correct. Neurofibromatosis type 1 (autosomal dominant, NF1 gene on chromosome 17) features café-au-lait spots, axillary/inguinal freckling, cutaneous neurofibromas, Lisch nodules (iris hamartomas), optic gliomas and bone lesions. Neurofibromin normally speeds RAS GTP hydrolysis; without it, RAS stays active, driving cell growth. Patients also risk malignant peripheral nerve sheath tumors and pheochromocytoma.'],
  ['Activation of GNAQ causing vascular malformations', 'This is Sturge-Weber syndrome.'],
  ['Loss of VHL, stabilizing HIF', 'This is von Hippel-Lindau disease.']
 ], a:3,
 k:'NF1: chromosome 17, neurofibromin (RAS GAP) loss → active RAS; café-au-lait, axillary freckling, neurofibromas, Lisch nodules, optic glioma, pheochromocytoma.'
},
{
 id:'ne81', s:'Neurology', d:'Physiology',
 q:'A neuroscience laboratory performs stereotactic electrolytic lesions of individual hypothalamic nuclei in adult rats and then measures feeding, body weight, drinking, urine output, core temperature and the timing of activity across 3 weeks, with all animals housed in identical conditions on a 12-hour light-dark cycle with free access to standard chow and water. Rats with lesion A begin eating voraciously within 48 hours, more than doubling their daily chow intake, continue to eat beyond the point at which sham-operated animals stop, show no reduction in intake when pre-fed, and gain 180 g over 3 weeks with marked increases in body fat; they also become notably aggressive when handled. Rats with lesion B essentially stop eating altogether, refuse even palatable food offered by hand, lose 22% of their body weight over 2 weeks and require gavage feeding to survive; their drinking also falls. Rats with lesion C maintain normal food intake, body weight and water balance, but their activity, feeding and sleep become distributed randomly across the 24-hour cycle in short bouts with no consolidated rest or activity period, and their body temperature and corticosterone rhythms are abolished, including when they are kept in constant darkness. Rats with lesion D drink more than four times their usual volume of water and pass copious dilute urine with an osmolality of 90 mOsm/kg and a plasma sodium of 152 mEq/L; administration of exogenous desmopressin concentrates their urine promptly, and immunostaining shows loss of a specific magnocellular neuronal population with preserved renal architecture. The investigators ask which nucleus was destroyed in lesion A.',
 labs:[['Lesion A food intake','more than doubled'],['Lesion A weight change','+180 g in 3 weeks'],['Lesion A behavior','aggressive when handled'],['Lesion B food intake','near zero; gavage required'],['Lesion B weight change','−22% body weight'],['Lesion C intake and weight','normal'],['Lesion C rhythms','abolished, also in constant darkness'],['Lesion D water intake','4-fold increase'],['Lesion D urine osmolality','90 mOsm/kg'],['Lesion D response to desmopressin','prompt concentration']],
 ask:'Which nucleus was most likely destroyed in Lesion A?',
 c:[
  ['Anterior nucleus', 'Damage impairs cooling, causing hyperthermia.'],
  ['Lateral nucleus', 'Destroying the hunger center causes weight loss (Lesion B).'],
  ['Supraoptic nucleus', 'This causes diabetes insipidus (Lesion D).'],
  ['Posterior nucleus', 'Damage impairs heat conservation, causing poikilothermia.'],
  ['Suprachiasmatic nucleus', 'This disrupts circadian rhythm (Lesion C).'],
  ['Ventromedial nucleus', 'Correct. The ventromedial nucleus is a satiety center (stimulated by leptin); destroying it causes hyperphagia and obesity (e.g., craniopharyngioma). The lateral nucleus is the hunger center (inhibited by leptin); destroying it causes anorexia (Lesion B). The suprachiasmatic nucleus sets circadian rhythm (Lesion C). The supraoptic and paraventricular nuclei make ADH and oxytocin; damage causes central diabetes insipidus (Lesion D).']
 ], a:5,
 k:'Hypothalamus: ventromedial = satiety (lesion → obesity); lateral = hunger (lesion → anorexia); suprachiasmatic = circadian; supraoptic/paraventricular = ADH/oxytocin; anterior = cooling; posterior = heating.'
},
{
 id:'ne82', s:'Neurology', d:'Microbiology',
 q:'A 12-year-old boy in Texas has had a severe headache, fever, nausea and stiff neck for 2 days. Today he became confused and had a seizure. Six days ago he spent the afternoon swimming and diving in a warm freshwater lake during a heat wave. He also noted a change in his sense of smell before the headache began. CSF analysis is shown. A wet mount of CSF shows motile organisms.',
 labs:[['CSF WBC','2,800/mm³ (mostly neutrophils)'],['CSF RBC','450/mm³'],['CSF glucose','22 mg/dL'],['CSF protein','280 mg/dL'],['CSF Gram stain','No organisms']],
 ask:'How did this organism most likely reach his brain?',
 c:[
  ['It entered the nose and traveled along the olfactory nerves through the cribriform plate', 'Correct. Naegleria fowleri is a free-living amoeba in warm fresh water. When water is forced into the nose (swimming, diving), it invades the olfactory mucosa and travels along olfactory nerves through the cribriform plate to the frontal lobes, causing primary amebic meningoencephalitis. It progresses rapidly and is usually fatal. Altered smell and a neutrophilic CSF with RBCs and negative Gram stain are clues; motile trophozoites may be seen. Treatment includes amphotericin B and miltefosine.'],
  ['It spread through the blood after swallowing contaminated water', 'Naegleria invades through the nose, not the gut.'],
  ['It spread from an ear infection', 'Ear infections can cause bacterial brain abscess.'],
  ['It traveled up sensory nerves after a skin bite', 'This is how rabies spreads.'],
  ['It crossed the blood-brain barrier inside monocytes', 'This "Trojan horse" route is used by some viruses.'],
  ['It spread from a cyst in muscle', 'This describes cysticercosis spread.']
 ], a:0,
 k:'Naegleria fowleri: warm freshwater, nasal entry → olfactory nerves → cribriform plate → rapidly fatal meningoencephalitis; amphotericin B, miltefosine.'
},
{
 id:'ne83', s:'Neurology', d:'Pathology',
 q:'A 24-year-old woman is referred to a neuro-otology clinic because of 14 months of progressive hearing difficulty in both ears. She first noticed that she could not follow conversations in restaurants, then that she had to switch her phone from one ear to the other and could no longer hear a ringtone with the right ear; she also describes a continuous high-pitched ringing in both ears. Over the past 6 months she has become unsteady walking in the dark or on uneven ground and holds the handrail on stairs, though she has no episodic vertigo, no aural fullness and no fluctuation in hearing. She has had no headaches, visual loss, diplopia, facial weakness or numbness, and no limb weakness. Her mother had two brain tumors removed in her thirties, became deaf in both ears by the age of 40, and uses a cochlear implant; a maternal aunt was deaf and died of a spinal tumor. On examination there is bilateral sensorineural hearing loss, worse on the right, with a Weber test lateralizing to the left and bilateral air conduction greater than bone conduction; there is no facial weakness and corneal reflexes are intact, with mild bilateral dysmetria and an unsteady tandem gait. Slit-lamp examination reveals early posterior subcapsular lens opacities in both eyes, and the skin shows no café-au-lait macules, axillary freckling or neurofibromas, with no Lisch nodules on iris examination. Audiometry shows a bilateral high-frequency sensorineural loss with speech discrimination of 48% on the right and 72% on the left. MRI with gadolinium shows avidly enhancing masses at both cerebellopontine angles extending into and widening the internal auditory canals, 1.8 cm on the right and 0.9 cm on the left, together with a separate 1.4 cm dural-based, homogeneously enhancing extra-axial mass over the right frontal convexity with a dural tail.',
 labs:[['Audiometry','bilateral high-frequency SNHL'],['Speech discrimination','48% right, 72% left'],['Weber test','lateralizes to the left'],['Facial nerve function','intact bilaterally'],['Slit lamp','posterior subcapsular cataracts, both eyes'],['Café-au-lait macules','absent'],['Lisch nodules','absent'],['MRI','bilateral internal auditory canal masses'],['Additional lesion','dural-based right frontal mass with tail'],['Family history','mother and aunt affected']],
 ask:'Which gene is most likely mutated?',
 c:[
  ['PTCH1', 'This causes Gorlin syndrome (basal cell carcinomas, medulloblastoma).'],
  ['TSC1 or TSC2', 'This causes tuberous sclerosis.'],
  ['NF2, which encodes merlin on chromosome 22', 'Correct. Neurofibromatosis type 2 (autosomal dominant) results from mutation of NF2 (merlin, a cytoskeletal tumor suppressor) on chromosome 22. Bilateral vestibular schwannomas cause hearing loss, tinnitus and imbalance. Patients also get meningiomas, ependymomas and juvenile cataracts. Unlike NF1, café-au-lait spots are few.'],
  ['RET on chromosome 10', 'This causes MEN2.'],
  ['NF1 on chromosome 17', 'NF1 causes café-au-lait spots and neurofibromas, not bilateral vestibular schwannomas.'],
  ['VHL on chromosome 3', 'This causes hemangioblastomas and renal cell carcinoma.']
 ], a:2,
 k:'NF2: chromosome 22, merlin; bilateral vestibular schwannomas, meningiomas, ependymomas, juvenile cataracts.'
},
{
 id:'ne84', s:'Neurology', d:'Anatomy',
 q:'A 52-year-old man with drug-resistant mesial temporal lobe epilepsy underwent a right anterior temporal lobectomy with amygdalohippocampectomy 6 weeks ago after video-electroencephalographic monitoring, MRI showing right hippocampal sclerosis and concordant neuropsychological testing. His seizures have stopped completely. He has recovered well but has noticed since discharge that he repeatedly bumps his head on the open door of a kitchen cabinet above his left shoulder and twice walked into a low-hanging branch on his left while walking the dog; he also missed a traffic light mounted high on his left at an intersection and has stopped driving. He reports no change in reading, no difficulty recognizing faces, no loss of central vision, no double vision, no flashing lights or floaters, no eye pain and no headache. On examination his best-corrected visual acuity is 20/20 in each eye, color vision is normal with Ishihara plates, pupils are equal and briskly reactive with no relative afferent pupillary defect, extraocular movements are full, and dilated funduscopy shows healthy optic discs and maculae with no pallor or edema. There is no ptosis, no proptosis and no facial sensory loss, and the remainder of the cranial nerve, motor, sensory and cerebellar examination is normal, with no neglect or extinction on double simultaneous stimulation. Formal automated static perimetry demonstrates a dense, congruous defect confined to the superior left quadrant of the visual field in both eyes, aligned precisely along both the vertical and the horizontal meridians, with the inferior fields and the central 5 degrees fully preserved; the pattern is essentially identical in shape and depth between the two eyes.',
 ex:[{t:'table',title:'Visual fields',head:['Eye','Field loss'],rows:[['Left eye','Upper left quadrant'],['Right eye','Upper left quadrant']]}],
 labs:[['Visual acuity','20/20 each eye'],['Color vision','normal'],['Pupils','equal, no afferent defect'],['Funduscopy','normal discs and maculae'],['Perimetry','congruous left superior quadrantanopia'],['Defect borders','respects vertical and horizontal meridians'],['Central 5 degrees','preserved'],['Neglect / extinction','absent'],['Surgery','right anterior temporal lobectomy'],['Seizure outcome','seizure-free 6 weeks']],
 ask:'Damage to which structure best explains this finding?',
 c:[
  ['Right primary visual cortex with macular sparing', 'This causes a left homonymous hemianopia sparing the macula.'],
  ['Parietal optic radiation (Baum loop) on the right', 'This causes a lower left quadrant defect.'],
  ['Left Meyer loop', 'This would cause a right upper quadrant defect.'],
  ['Right optic nerve', 'This causes loss of vision in the right eye only.'],
  ['Meyer loop of the right optic radiation in the temporal lobe', 'Correct. Optic radiations carrying the lower retina (upper visual field) loop forward through the temporal lobe (Meyer loop); damage causes a contralateral superior quadrantanopia ("pie in the sky"). Fibers carrying the upper retina (lower visual field) pass through the parietal lobe (Baum loop); damage causes contralateral inferior quadrantanopia. Temporal lobectomy and MCA strokes can affect Meyer loop.'],
  ['Optic chiasm', 'This causes bitemporal hemianopia.']
 ], a:4,
 k:'Meyer loop (temporal lobe): contralateral superior quadrantanopia ("pie in the sky"). Baum loop (parietal): contralateral inferior quadrantanopia.'
},
{
 id:'ne85', s:'Neurology', d:'Histology',
 q:'In a neuroscience lab, students stain sections of a healthy spinal cord with a basic dye that binds RNA. Large anterior horn motor neurons show coarse blue granules throughout the cell body and dendrites, but none in the axon or at the axon hillock. In a second section from an animal whose sciatic nerve was cut 1 week earlier, the corresponding motor neurons are swollen with eccentric nuclei and the blue granules are dispersed toward the edges of the cell.',
 ask:'What are the blue granules, and what does the change in the second section represent?',
 c:[
  ['Mitochondria; the change is apoptosis', 'Mitochondria do not stain this way, and chromatolysis is not apoptosis.'],
  ['Myelin; the change is demyelination', 'Myelin wraps axons and does not stain with RNA dyes.'],
  ['Neurofilaments; the change is Wallerian degeneration of the cell body', 'Wallerian degeneration occurs distal to the cut in the axon.'],
  ['Rough endoplasmic reticulum (Nissl substance); the change is axonal reaction (central chromatolysis) as the cell increases protein synthesis for repair', 'Correct. Nissl bodies are clusters of rough ER and free ribosomes that make proteins (including neurotransmitter enzymes); they are found in the soma and dendrites but not the axon hillock or axon. After axonal injury, the cell body shows chromatolysis: swelling, peripheral displacement of the nucleus and dispersal of Nissl substance as protein synthesis is increased for regeneration. It peaks around 2–3 weeks.'],
  ['Synaptic vesicles; the change is excitotoxicity', 'Synaptic vesicles are at axon terminals.'],
  ['Lysosomes; the change is lipofuscin accumulation from aging', 'Lipofuscin is yellow-brown and builds up with age.']
 ], a:3,
 k:'Nissl substance = rough ER in soma/dendrites (absent from axon hillock/axon). Axonal reaction (chromatolysis): swollen soma, eccentric nucleus, dispersed Nissl; distal Wallerian degeneration.'
},
{
 id:'ne86', s:'Neurology', d:'Pathology',
 q:'A 3-year-old girl is brought to a pediatric neurology clinic after four focal seizures over 6 months, each consisting of rhythmic jerking of the right hand spreading up the right arm over a minute, lasting 2 to 4 minutes, with retained awareness in two and impaired awareness in two, followed by transient weakness of the right arm for up to an hour. She was born at term with a flat, sharply demarcated, deep red-purple cutaneous vascular stain present at birth covering her left forehead, upper eyelid and the bridge of her nose, which has darkened and thickened slightly with age; the lesion does not blanch completely and does not cross the midline. There is no family history of similar lesions, seizures or neurologic disease, and her parents are unrelated. Her development was initially normal but she has been slow to acquire language, using 20 words where 200 would be expected, and she walks with a slightly circumducted right leg. On examination she has the described facial vascular stain in the distribution of the ophthalmic and maxillary divisions of the trigeminal nerve, mild right hemiparesis with 4+ out of 5 strength in the right arm, increased tone and hyperreflexia on the right with an extensor plantar response, and mild hypoplasia of the right hand compared with the left. Ophthalmologic examination under sedation shows a left corneal diameter of 13 mm with an intraocular pressure of 32 mm Hg in the left eye and 14 mm Hg in the right, with increased cup-to-disc ratio on the left and a diffuse choroidal hemangioma. CT of the head shows serpiginous, parallel \'tram-track\' gyriform calcifications in the left parietal and occipital cortex, and contrast-enhanced MRI shows extensive left-sided leptomeningeal enhancement over the same regions with ipsilateral cortical atrophy and an enlarged ipsilateral choroid plexus.',
 labs:[['Facial stain distribution','left V1 and V2, present at birth'],['Intraocular pressure','32 mm Hg left, 14 mm Hg right'],['Corneal diameter','13 mm left'],['Choroid','diffuse hemangioma, left'],['Motor examination','right hemiparesis, 4+/5 arm'],['Reflexes','hyperreflexia, extensor plantar right'],['CT head','tram-track gyriform calcifications, left'],['MRI','left leptomeningeal enhancement, cortical atrophy'],['Choroid plexus','enlarged, ipsilateral'],['Family history','none']],
 ask:'Which mechanism best explains this condition?',
 c:[
  ['Germline NF1 mutation', 'NF1 causes café-au-lait spots and neurofibromas.'],
  ['A somatic activating mutation in GNAQ causing capillary-venous malformations of the face, eye and leptomeninges', 'Correct. Sturge-Weber syndrome is a sporadic (not inherited) disorder from a somatic mosaic GNAQ activating mutation. It causes a port-wine stain in the V1/V2 distribution, ipsilateral leptomeningeal angiomatosis (seizures, hemiparesis, intellectual disability, tram-track calcifications) and glaucoma. It is a neurocutaneous disorder from abnormal development of neural crest-derived vessels.'],
  ['Infantile hemangioma that will involute', 'Infantile hemangiomas are raised and regress; port-wine stains persist.'],
  ['Loss of VHL leading to hemangioblastomas', 'This is von Hippel-Lindau disease.'],
  ['Autosomal dominant loss of hamartin or tuberin', 'This is tuberous sclerosis.'],
  ['Germline ATM mutation causing telangiectasias', 'This is ataxia-telangiectasia.']
 ], a:1,
 k:'Sturge-Weber: somatic GNAQ mutation (sporadic); port-wine stain V1/V2, ipsilateral leptomeningeal angioma (seizures, tram-track calcifications), glaucoma.'
},
{
 id:'ne87', s:'Neurology', d:'Physiology',
 q:'A vision research laboratory records with suction electrodes from single isolated amphibian rod photoreceptors maintained in darkness and superfused with physiological saline. In complete darkness the investigators measure a steady inward current of approximately 40 pA entering the outer segment and flowing out through the inner segment, a resting membrane potential of about −40 mV that is far more depolarized than that of most neurons, and continuous tonic release of glutamate from the synaptic terminal onto postsynaptic bipolar cells, detectable as a sustained postsynaptic current. When the outer segment is exposed to a brief flash of 500 nm light, the inward current is suppressed in a graded, intensity-dependent manner, the membrane potential becomes more negative, reaching about −70 mV with a saturating flash, and glutamate release from the terminal falls. Several pharmacologic manipulations are then applied. Perfusing the outer segment with a non-hydrolyzable cyclic nucleotide analogue that cannot be degraded keeps the inward current flowing and abolishes the light response. Applying a selective inhibitor of a cyclic nucleotide phosphodiesterase likewise prevents the light-evoked suppression of current. Dialyzing the cell with a non-hydrolyzable GTP analogue causes an irreversible, light-triggered suppression of current that persists after the light is extinguished, and loading the cell with GDP-beta-S abolishes the response entirely. Direct measurement shows that the cytoplasmic concentration of the relevant cyclic nucleotide falls within milliseconds of the flash, and biochemical assay shows that the chromophore bound to the photopigment is isomerized by the flash from its bent to its straight configuration.',
 labs:[['Dark current','~40 pA inward'],['Dark membrane potential','−40 mV'],['Dark glutamate release','tonic and continuous'],['Membrane potential with saturating flash','−70 mV'],['Non-hydrolyzable cyclic nucleotide','abolishes light response'],['Phosphodiesterase inhibitor','abolishes light response'],['Non-hydrolyzable GTP analogue','irreversible suppression of current'],['GDP-beta-S','abolishes response'],['Cytoplasmic cyclic nucleotide after flash','falls within milliseconds'],['Chromophore','isomerized from bent to straight form']],
 ask:'Which sequence best explains the light response?',
 c:[
  ['Light opens sodium channels, depolarizing the rod and increasing glutamate release', 'Photoreceptors hyperpolarize in light.'],
  ['Light raises cGMP, opening potassium channels', 'cGMP falls in light.'],
  ['Light converts all-trans retinal to 11-cis retinal, activating Gq and IP3', 'The isomerization is in the opposite direction, and transducin is the G protein.'],
  ['Light triggers acetylcholine release onto bipolar cells', 'Photoreceptors use glutamate.'],
  ['Light changes 11-cis retinal to all-trans retinal, activating transducin, which activates PDE to lower cGMP and close sodium channels', 'Correct. In darkness, high cGMP keeps cGMP-gated Na+ channels open (the dark current), so rods are depolarized and release glutamate. Light isomerizes 11-cis retinal to all-trans retinal in rhodopsin, activating the G protein transducin, which activates cGMP phosphodiesterase. cGMP falls, channels close and the rod hyperpolarizes, reducing glutamate release. Vitamin A deficiency impairs regeneration of 11-cis retinal, causing night blindness.'],
  ['Light inhibits transducin, raising cGMP', 'Light activates transducin.']
 ], a:4,
 k:'Phototransduction: light → 11-cis to all-trans retinal → transducin → PDE → ↓cGMP → Na⁺ channels close → hyperpolarization → ↓glutamate. Vitamin A deficiency → night blindness.'
},
{
 id:'ne88', s:'Neurology', d:'Biochemistry',
 q:'A 2-year-old girl is brought for evaluation of falls and walking difficulty. She was born at term after an uncomplicated pregnancy, sat at 6 months, walked independently at 13 months, and had about 20 single words and two-word phrases by 20 months. Over the past 8 months she has deteriorated: she began falling several times an hour, then started walking on her toes with stiff, scissoring legs, and 2 months ago she stopped walking altogether and now cruises only with support. Her speech has become slurred and sparse and she has lost words she previously used. She has also become clumsy with her hands, can no longer stack blocks, and has developed episodes of inconsolable crying and apparent pain in her legs. She has had no seizures, no vomiting, no fever and no infections, and her head circumference has tracked the 40th percentile. Her parents are healthy and unrelated with no family history, though a maternal uncle died at age 6 of \'a brain disease\'. On examination she is alert with normal eye contact; there is truncal and appendicular ataxia with intention tremor, dysarthric speech, increased tone in the legs with brisk knee jerks, yet absent ankle reflexes bilaterally and extensor plantar responses. Funduscopy shows mild optic disc pallor without a cherry-red spot, and there is no hepatosplenomegaly. Nerve conduction studies show markedly slowed motor conduction velocities of 22 m/s with prolonged F waves, and cerebrospinal fluid protein is elevated at 142 mg/dL. MRI shows confluent, symmetric, non-enhancing T2 hyperintensity of the periventricular and deep cerebral white matter in a radiating \'tigroid\' pattern with characteristic sparing of the subcortical U fibers. Urine testing shows markedly increased excretion of sulfated glycolipids, and a sural nerve biopsy stained with toluidine blue shows brown-gold metachromatic granules within Schwann cells and macrophages.',
 labs:[['Motor conduction velocity','22 m/s'],['CSF protein','142 mg/dL'],['Knee jerks / ankle jerks','brisk / absent'],['Plantar responses','extensor'],['Funduscopy','mild optic pallor, no cherry-red spot'],['Hepatosplenomegaly','absent'],['MRI','confluent white matter disease, U fibers spared'],['MRI pattern','tigroid'],['Urine sulfatides','markedly increased'],['Nerve biopsy','metachromatic granules on toluidine blue']],
 ask:'Deficiency of which enzyme best explains her disease?',
 c:[
  ['Very-long-chain fatty acid transporter (ABCD1)', 'X-linked adrenoleukodystrophy affects boys with adrenal insufficiency.'],
  ['α-galactosidase A', 'Fabry disease causes painful neuropathy without leukodystrophy.'],
  ['Galactocerebrosidase', 'Krabbe disease shows globoid cells and severe irritability in infancy.'],
  ['Arylsulfatase A', 'Correct. Metachromatic leukodystrophy (autosomal recessive) is arylsulfatase A deficiency, causing buildup of cerebroside sulfate (sulfatide) in myelin-forming cells. This damages central and peripheral myelin, causing progressive ataxia, weakness, loss of reflexes, cognitive decline, white matter disease and slowed nerve conduction. Metachromatic granules appear on staining. Gene therapy is now available for early cases.'],
  ['Sphingomyelinase', 'Niemann-Pick causes hepatosplenomegaly.'],
  ['Hexosaminidase A', 'Tay-Sachs causes a cherry-red spot without peripheral neuropathy.']
 ], a:3,
 k:'Metachromatic leukodystrophy: arylsulfatase A deficiency → sulfatide buildup → central + peripheral demyelination; ataxia, areflexia, regression; metachromatic granules.'
},
{
 id:'ne89', s:'Neurology', d:'Pharmacology',
 q:'A 74-year-old woman is brought to the clinic by her son because of 2 years of gradually worsening memory. She repeats questions, misplaces her keys and recently got lost driving to her sister\'s house. She still dresses and bathes herself but needs help managing her bills. She has no hallucinations, tremor, falls or stepwise decline. Her Montreal Cognitive Assessment score is 18 of 30, with the largest losses in delayed recall. Thyroid function, vitamin B12 and syphilis serology are normal. MRI shows atrophy of the hippocampi and parietal lobes without infarcts. She is diagnosed with mild-to-moderate Alzheimer disease, and a drug is started. Six weeks later she reports loose stools, vivid dreams, and her pulse is 52/min, down from 70/min; an ECG shows sinus bradycardia.',
 ask:'Which drug was most likely started, and which mechanism explains both its intended effect and her side effects?',
 c:[
  ['Sertraline, which blocks serotonin reuptake', 'SSRIs can cause GI upset, but not this cholinergic pattern, and they do not treat memory loss.'],
  ['Lecanemab, an antibody that clears amyloid-β plaques', 'Anti-amyloid antibodies cause amyloid-related imaging abnormalities (edema, microbleeds), not cholinergic effects.'],
  ['Memantine, which blocks NMDA glutamate receptors', 'Memantine causes dizziness, confusion and headache, not cholinergic bradycardia and diarrhea.'],
  ['Pyridostigmine, which inhibits acetylcholinesterase only at the neuromuscular junction', 'Pyridostigmine is a quaternary amine that does not cross the blood-brain barrier, so it would not help memory.'],
  ['Benztropine, which blocks muscarinic receptors', 'Anticholinergics worsen memory and cause tachycardia and constipation.'],
  ['Selegiline, which inhibits monoamine oxidase B', 'MAO-B inhibitors are used in Parkinson disease.'],
  ['Donepezil, which inhibits acetylcholinesterase in the brain and periphery, increasing acetylcholine at muscarinic and nicotinic synapses', 'Correct. Alzheimer disease causes early loss of cholinergic neurons in the nucleus basalis of Meynert. Cholinesterase inhibitors (donepezil, rivastigmine, galantamine) cross the blood-brain barrier and modestly improve cognition. Extra acetylcholine elsewhere causes nausea, diarrhea, vivid dreams, bradycardia and AV block (vagal effects on the heart), and syncope. Memantine, an NMDA receptor antagonist that reduces excitotoxicity, is added for moderate-to-severe disease. Neither changes the underlying disease course; anti-amyloid antibodies (lecanemab) target plaques in early disease.']
 ], a:6,
 k:'Alzheimer drugs: cholinesterase inhibitors (donepezil, rivastigmine, galantamine) → GI upset, bradycardia, vivid dreams; memantine (NMDA antagonist) for moderate–severe; neither stops progression.'
},
{
 id:'ps48', s:'Psychiatry', d:'Behavioral science',
 q:'A behavioral science seminar reviews the coping responses of four people under identifiable stress and asks students to name the defense mechanism each is using. Person A is a 16-year-old boy with frequent intense aggressive urges who has repeatedly been in fights at school; over the past year he has joined an amateur boxing club, trains five mornings a week, has won two regional bouts and has had no further altercations outside the ring, where his coach praises his discipline. Person B is a 42-year-old man who was publicly criticized by his supervisor in a meeting and said nothing at the time; on arriving home he found his teenage son\'s bicycle in the driveway and shouted at him at length over the bicycle, later acknowledging the son had done nothing unusual. Person C is a 51-year-old woman who was told a breast biopsy result would be available the following week; she deliberately decided, consciously and with effort, to put the worry aside until the appointment, told a friend she would "deal with it Thursday," and was able to concentrate and complete a major project at work in the interim, returning to the worry on the appointed day. Person D is a 23-year-old medical student who, after her first anatomy dissection, went to lunch with classmates and exchanged dark jokes about mortality and formaldehyde, laughing with them; she later described the exchange as a relief that let her acknowledge rather than avoid what she had felt.',
 labs:[['Person A: impulse','Aggression'],['Person A: outlet','Competitive boxing, socially valued'],['Person B: original target','Supervisor'],['Person B: actual target','Son'],['Person C: awareness of the postponement','Fully conscious'],['Person C: return to the concern','At the appointment'],['Person D: response','Shared dark humor'],['Person D: emotion','Acknowledged, not avoided'],['Maturity: A, C, D','Mature'],['Maturity: B','Immature']],
 ask:'Which person is using sublimation?',
 c:[
  ['Person A, who channels an unacceptable impulse into a socially valued activity', 'Correct. Sublimation is a mature defense: redirecting an unacceptable impulse into a socially acceptable or admired action that does not conflict with one\'s values. Other mature defenses are suppression (conscious decision to set aside thoughts, Person C), humor (Person D), altruism and anticipation. Displacement (Person B) shifts emotions from the real target to a safer one and is an immature defense.'],
  ['Person B, who redirects anger at his boss onto his wife', 'This is displacement.'],
  ['Person B, because he redirects energy into action', 'Yelling at his wife is displacement, not a valued activity.'],
  ['Person C, who consciously sets aside her worry', 'This is suppression, a different mature defense.'],
  ['All four, because they all cope with stress', 'Each uses a different defense.'],
  ['Person D, who jokes about a stressful topic', 'This is humor, a different mature defense.']
 ], a:0,
 k:'Mature defenses: sublimation (impulse → valued activity), suppression (conscious), humor, altruism, anticipation. Displacement (shift to safer target) is immature.'
},
{
 id:'ps49', s:'Psychiatry', d:'Behavioral science',
 q:'An 8-year-old boy is referred after his third-grade teacher documented that he leaves his seat 10 to 15 times a lesson, blurts out answers before questions are finished, interrupts classmates\' presentations, loses worksheets and pencils weekly, makes careless errors on arithmetic he can perform correctly when supervised, and fails to follow multistep instructions. His parents report the same pattern at home since kindergarten at age 5: he abandons chores halfway through, has lost two lunchboxes and a coat this term, climbs on the back of the sofa while being spoken to, cannot wait his turn in board games, and talks incessantly. He is well liked, shows normal interest in other children, makes good eye contact, plays imaginatively and has age-appropriate language with no repetitive behaviors. Audiometry and vision testing are normal and he has no history of head injury, seizures, snoring or witnessed apnea. Standardized Vanderbilt rating scales completed independently by his teacher and both parents are elevated in both inattention and hyperactivity-impulsivity domains and show impairment in academic and social function in both settings. Intellectual testing shows a full-scale IQ of 104 with no specific learning disorder, and screening for depression and anxiety is negative. Thyroid studies and a lead level are normal, and growth is at the 60th percentile for height and weight with a normal cardiovascular examination and no family history of sudden cardiac death.',
 labs:[['Age at symptom onset','5 years'],['Settings affected','School and home'],['Duration','More than 6 months'],['Teacher rating scale','Elevated, both domains'],['Parent rating scale','Elevated, both domains'],['Full-scale IQ','104'],['Audiometry and vision','Normal'],['Thyroid-stimulating hormone','2.4 mU/L'],['Blood lead level','2 µg/dL'],['Family history of sudden cardiac death','None']],
 ask:'Which statement about the first-line medication for his condition is most accurate?',
 c:[
  ['It is a nonstimulant that activates α1 receptors', 'Guanfacine and clonidine are α2 agonists and are second line.'],
  ['It increases GABA activity to calm the child', 'Benzodiazepines are not used for ADHD.'],
  ['It blocks D2 receptors to reduce hyperactivity', 'Antipsychotics are not first line for ADHD.'],
  ['It is a mood stabilizer that blocks sodium channels', 'This is not used for ADHD.'],
  ['It selectively blocks serotonin reuptake', 'SSRIs are not first line for ADHD.'],
  ['It increases dopamine and norepinephrine in the synapse by blocking their reuptake or increasing their release', 'Correct. ADHD needs symptoms of inattention and/or hyperactivity-impulsivity present before age 12 in two or more settings for at least 6 months, causing impairment. First-line drugs are stimulants (methylphenidate blocks DA/NE reuptake; amphetamines also increase release). Side effects: decreased appetite, insomnia, slowed growth, raised heart rate and blood pressure. Nonstimulants include atomoxetine (NE reuptake inhibitor) and α2 agonists (guanfacine, clonidine). Behavioral therapy is also important.']
 ], a:5,
 k:'ADHD: symptoms before 12, ≥2 settings, ≥6 months; stimulants (methylphenidate, amphetamines ↑DA/NE) first line; atomoxetine, guanfacine/clonidine as alternatives.'
},
{
 id:'ps50', s:'Psychiatry', d:'Behavioral science',
 q:'A 3-year-old boy is brought by his parents because of concern about his speech and behavior. He uses about eight single words and no phrases, does not respond when his name is called even from across a quiet room, and rarely makes eye contact; he does not point to show his parents things he finds interesting, does not bring toys to them to share, and does not look at where they point. He does not engage in pretend play, has never played interactively with another child and does not seek comfort when hurt. He lines up his toy cars by color in long rows for an hour or more at a time and screams inconsolably if one is moved or if his mother takes a different route to daycare. He flaps both hands and spins when excited, covers his ears and cries at the vacuum cleaner and at the hand dryer in public restrooms, and eats only four foods, all beige. Parents first had concerns at 18 months when he lost no skills but failed to acquire new words. Formal audiometry and tympanometry are normal, lead level is normal, and head circumference is at the 75th percentile with a normal neurologic examination.',
 labs:[['Expressive vocabulary','About 8 single words'],['Joint attention (pointing, showing)','Absent'],['Pretend play','Absent'],['Repetitive behaviors','Lining up, hand flapping, spinning'],['Insistence on sameness','Marked'],['Sensory sensitivity','Hyperacusis, food selectivity'],['Age at first parental concern','18 months'],['Loss of previously acquired skills','None'],['Audiometry','Normal'],['Blood lead level','1 µg/dL']],
 ask:'Which statement about this condition is most accurate?',
 c:[
  ['It is caused by childhood vaccines', 'Large studies show no link between vaccines and autism.'],
  ['It shows regression of skills after normal development in girls with hand-wringing', 'This describes Rett syndrome (MECP2).'],
  ['It involves deficits in social communication plus restricted, repetitive behaviors, starting in early development', 'Correct. Autism spectrum disorder requires persistent deficits in social communication and interaction plus restricted, repetitive patterns of behavior, interests or activities (stereotyped movements, insistence on sameness, fixated interests, sensory sensitivities), present in early development. It is more common in boys and is linked with fragile X syndrome, tuberous sclerosis and older parental age. Early intensive behavioral therapy improves outcomes. Vaccines do not cause autism.'],
  ['It is diagnosed only after age 12', 'Symptoms begin in early development.'],
  ['It is best treated with stimulants', 'Stimulants are for ADHD; behavioral therapy is first line for autism.'],
  ['It requires intellectual disability for diagnosis', 'Many autistic people have average or above-average intelligence.']
 ], a:2,
 k:'Autism spectrum disorder: social communication deficits + restricted/repetitive behaviors from early development; boys > girls; fragile X, TSC link; behavioral therapy; no vaccine link.'
},
{
 id:'ps51', s:'Psychiatry', d:'Physiology',
 q:'A 68-year-old woman with severe major depression has stopped eating and drinking and believes her body is rotting. She has not improved with two antidepressants and her weight has fallen to dangerous levels. She has capacity and consents to a course of a treatment given under general anesthesia with a muscle relaxant, in which a brief electrical stimulus causes a generalized seizure. After 6 sessions she is eating and her mood has improved. She notes some trouble remembering events from the weeks around treatment.',
 ask:'Which statement about this treatment is most accurate?',
 c:[
  ['It causes permanent dementia in most patients', 'Memory effects are usually temporary.'],
  ['It is highly effective for severe or psychotic depression, and its main side effect is temporary memory loss', 'Correct. Electroconvulsive therapy induces a controlled generalized seizure under anesthesia and muscle relaxation. It works well and quickly for treatment-resistant, psychotic or catatonic depression, depression with high suicide risk or refusal to eat, and in pregnancy. Common side effects are transient anterograde and retrograde amnesia, headache and confusion. There are no absolute contraindications, but recent MI, stroke and raised intracranial pressure increase risk.'],
  ['It acts slowly over months, like antidepressants', 'It often works faster than antidepressants.'],
  ['It is given without anesthesia', 'It is given under general anesthesia with muscle relaxation.'],
  ['It is contraindicated in pregnancy', 'ECT is considered safe in pregnancy.'],
  ['It works only for schizophrenia', 'It is used mainly for depression, catatonia and mania.']
 ], a:1,
 k:'ECT: severe, psychotic, catatonic or treatment-resistant depression, high suicide risk, pregnancy; fast; transient amnesia, headache; caution with ↑ICP, recent MI/stroke.'
},
{
 id:'ps52', s:'Psychiatry', d:'Behavioral science',
 q:'Two 11-year-old boys from the same classroom are evaluated by a child psychiatrist after separate referrals. Boy A has, for the past 2 years, lost his temper several times a week, argued persistently with his parents and teachers, actively refused to comply with rules such as bedtime and homework, deliberately annoyed his younger sister, and blamed others for his own mistakes; he is touchy and easily annoyed and has twice said spiteful things to a teacher. He has never physically hurt a person or an animal, never destroyed property, never stolen anything and never broken a law. His grades have fallen and his parents describe the household as exhausting. Boy B has, over the past 12 months, repeatedly bullied and threatened smaller classmates, started three physical fights in which he used a stick as a weapon, deliberately burned a neighbor\'s cat with a lighter, set fire to a dumpster behind the school, shoplifted from two stores, broken into a parked car and taken a stereo, stayed out all night without permission on four occasions despite parental prohibition, and run away from home overnight twice. Neither boy has hallucinations, delusions, a mood episode, intellectual disability or a positive urine toxicology screen, and both have normal hearing and vision.',
 labs:[['Boy A: duration','2 years'],['Boy A: aggression to people or animals','None'],['Boy A: property destruction','None'],['Boy A: theft or rule violations','None'],['Boy B: duration','12 months'],['Boy B: aggression to people','Bullying, fights with weapon'],['Boy B: cruelty to animals','Present'],['Boy B: property destruction','Fire setting'],['Boy B: theft and serious rule violations','Present'],['Urine toxicology (both)','Negative']],
 ask:'Which statement best describes these boys?',
 c:[
  ['Boy A has oppositional defiant disorder; Boy B has conduct disorder, which violates the rights of others and can progress to antisocial personality disorder', 'Correct. Oppositional defiant disorder: angry, irritable mood and argumentative, defiant behavior toward authority figures, without serious rule violations. Conduct disorder: repetitive violation of others\' rights or major social norms (aggression to people or animals, destruction of property, deceit or theft, serious rule violations). Conduct disorder in childhood is required for a later diagnosis of antisocial personality disorder (age ≥18). Treatment is mainly psychotherapy and parent training.'],
  ['Boy A has conduct disorder; Boy B has oppositional defiant disorder', 'The labels are reversed.'],
  ['Boy B has intermittent explosive disorder', 'This involves sudden outbursts, not planned theft and fire setting.'],
  ['Both boys have ADHD', 'ADHD involves inattention and hyperactivity, not defiance or rights violations.'],
  ['Both boys have antisocial personality disorder', 'This diagnosis requires age 18 or older.'],
  ['Boy A has disruptive mood dysregulation disorder', 'DMDD requires severe, frequent outbursts with persistent irritability between them.']
 ], a:0,
 k:'ODD: defiance and anger toward authority, no serious rights violations. Conduct disorder: aggression, destruction, theft, rule violations; precursor to antisocial personality disorder (≥18).'
},
{
 id:'ps53', s:'Psychiatry', d:'Behavioral science',
 q:'A 10-year-old boy has had repeated eye blinking, shoulder shrugging and facial grimacing since age 6. For the past 2 years he also makes throat-clearing and sniffing sounds and sometimes repeats words he hears. The movements and sounds come and go, he can hold them back briefly but feels an urge that builds up, and they decrease when he concentrates on a game. He also checks that doors are locked many times and has trouble paying attention in class.',
 ask:'Which statement about this condition is most accurate?',
 c:[
  ['It requires onset after age 18', 'Onset must be before age 18.'],
  ['It needs both multiple motor tics and at least one vocal tic for more than a year, and it often occurs with OCD and ADHD', 'Correct. Tourette disorder requires multiple motor tics and at least one vocal tic for more than 1 year, starting before age 18. Tics are often preceded by an urge and can be briefly suppressed. Coprolalia is uncommon. It is often linked with OCD and ADHD. Treatment: behavioral therapy (habit reversal), α2 agonists (guanfacine, clonidine), and antipsychotics (e.g., aripiprazole) or VMAT inhibitors for severe cases.'],
  ['It is treated first with stimulants at high doses', 'Stimulants are not first line for tics.'],
  ['Most patients have coprolalia', 'Coprolalia occurs in only a minority.'],
  ['Tics cannot be suppressed at all', 'Tics can be briefly suppressed.'],
  ['It is caused by a structural brain lesion visible on MRI', 'MRI is usually normal.']
 ], a:1,
 k:'Tourette: multiple motor + ≥1 vocal tic >1 year, onset <18; premonitory urge, suppressible; OCD and ADHD common; habit reversal, α2 agonists, antipsychotics.'
},
{
 id:'rn68', s:'Renal', d:'Pathology',
 q:'A 62-year-old man who smokes has had blood in his urine and a dull left flank ache for 2 months, with 6 kg weight loss and night sweats. His face looks flushed. Exam shows a palpable left flank mass and a left-sided varicocele that does not go away when he lies down. CT shows a 9-cm enhancing mass in the left kidney with tumor extending into the left renal vein.',
 ex:[{t:'table',title:'Nephrectomy pathology',head:['Feature','Finding'],rows:[['Gross','Golden-yellow mass with hemorrhage'],['Cells','Polygonal cells with clear cytoplasm (glycogen and lipid)'],['Origin','Proximal tubule epithelium'],['Genetics','Loss of chromosome 3p']]}],
 labs:[['Hemoglobin','19.2 g/dL'],['Hematocrit','57%'],['Calcium','11.4 mg/dL'],['Erythropoietin','High'],['Urinalysis','Many RBCs']],
 ask:'Which mechanism best explains his high hemoglobin?',
 c:[
  ['A JAK2 mutation in bone marrow stem cells', 'Polycythemia vera has low EPO.'],
  ['Dehydration causing relative polycythemia', 'EPO is high, indicating true polycythemia from EPO.'],
  ['Testosterone excess from the tumor', 'This is not a typical RCC paraneoplastic effect.'],
  ['Increased red cell survival', 'Polycythemia here is from increased production.'],
  ['Chronic hypoxia from smoking-related lung disease', 'This could raise EPO, but the tumor is the likely source here.'],
  ['Tumor production of erythropoietin', 'Correct. Clear cell renal cell carcinoma arises from proximal tubule cells and is linked to smoking, obesity and VHL loss (3p). Classic triad: hematuria, flank pain, flank mass. Paraneoplastic effects: EPO (polycythemia), PTHrP (hypercalcemia), renin (hypertension), ACTH. It invades the renal vein and IVC; a left-sided varicocele that does not drain lying down suggests left renal vein obstruction (the left gonadal vein drains into it).']
 ], a:5,
 k:'RCC (clear cell, proximal tubule, VHL/3p, smoking): hematuria, flank pain, mass; paraneoplastic EPO, PTHrP, renin, ACTH; renal vein invasion → left varicocele.'
},
{
 id:'rn69', s:'Renal', d:'Biochemistry',
 q:'A 9-year-old boy is admitted with a 3-week history of a rapidly enlarging jaw mass, abdominal fullness and night sweats. Biopsy of the mass shows sheets of intermediate-sized lymphoid cells with a \'starry sky\' pattern and a Ki-67 proliferation index near 100%, and bone marrow examination confirms extensive involvement; his white cell count is 94,000/mm³ with 80% blasts and his lactate dehydrogenase is more than ten times the upper limit of normal. He weighs 28 kg and his pre-treatment creatinine is 0.6 mg/dL with a normal urine output. Because of the holiday weekend he is started on cyclophosphamide, vincristine and prednisone within hours of admission; he receives intravenous fluids at maintenance rates only, and no xanthine oxidase inhibitor or recombinant urate oxidase is given before the first dose. Twenty-four hours after chemotherapy begins he develops painful cramps in both calves, a fluttering sensation in his chest, numbness around his mouth, and his urine output falls to 0.3 mL/kg/h despite continued fluids. On examination he is uncomfortable, heart rate 128/min and irregular, blood pressure 108/66 mm Hg, with a positive Trousseau sign and hyperactive reflexes. A 12-lead electrocardiogram shows tall, narrow, peaked T waves in V2 through V5 with a shortened QT interval and widening of the QRS complex. Urine microscopy shows abundant amorphous urate crystals, and renal ultrasound shows normal-sized echogenic kidneys without obstruction. The oncology fellow reviews what should have been given before the first dose of chemotherapy.',
 labs:[['Potassium','6.8 mEq/L (ref 3.5-5.0)'],['Phosphate','9.2 mg/dL (ref 2.5-4.5)'],['Calcium','6.9 mg/dL (ref 8.6-10.2)'],['Uric acid','16.4 mg/dL (ref 2.5-7.0)'],['Creatinine','2.1 mg/dL (0.6 baseline) (ref 0.3-0.7)'],['LDH','4,820 U/L (ref 140-280)'],['WBC','94,000/mm³ (ref 4,500-13,500)'],['Urine output','0.3 mL/kg/h (ref >1)'],['Urine urate crystals','abundant (ref none)'],['Bicarbonate','18 mEq/L (ref 22-28)']],
 ask:'Which drug, if given before chemotherapy, would have most directly lowered his uric acid by breaking it down?',
 c:[
  ['Colchicine, which inhibits microtubules', 'Colchicine treats gout inflammation.'],
  ['Allopurinol, which converts uric acid to allantoin', 'Allopurinol inhibits xanthine oxidase; it doesn\'t break down existing uric acid.'],
  ['Febuxostat, which converts uric acid to allantoin', 'Febuxostat inhibits xanthine oxidase.'],
  ['Sevelamer, which binds uric acid in the gut', 'Sevelamer binds phosphate.'],
  ['Rasburicase, which converts uric acid to allantoin', 'Correct. Tumor lysis syndrome follows rapid cell death in fast-growing tumors (Burkitt lymphoma, ALL): release of potassium, phosphate and nucleic acids (purines → uric acid). Hyperphosphatemia binds calcium (hypocalcemia), and uric acid and calcium phosphate crystals cause acute kidney injury. Prevention: aggressive IV fluids plus allopurinol (blocks xanthine oxidase, preventing new uric acid) or rasburicase (recombinant urate oxidase, breaks down existing uric acid to soluble allantoin; contraindicated in G6PD deficiency).'],
  ['Probenecid, which increases renal uric acid excretion', 'Increasing urinary uric acid could worsen crystal injury.']
 ], a:4,
 k:'Tumor lysis syndrome: ↑K, ↑phosphate, ↓Ca, ↑uric acid → AKI; prevent with fluids + allopurinol (blocks xanthine oxidase) or rasburicase (urate → allantoin; avoid in G6PD).'
},
{
 id:'rn70', s:'Renal', d:'Physiology',
 q:'In a physiology lab, three healthy volunteers each receive 1 liter of a different IV fluid over 1 hour. Investigators then estimate how the volume distributes among body fluid compartments before the kidneys respond. Volunteer 1 receives 0.9% saline. Volunteer 2 receives 5% dextrose in water. Volunteer 3 receives 3% saline.',
 ex:[{t:'table',title:'Body fluid compartments (70-kg adult)',head:['Compartment','Share of total body water','Volume'],rows:[['Intracellular fluid','2/3','~28 L'],['Extracellular fluid','1/3','~14 L'],['  Interstitial','3/4 of ECF','~10.5 L'],['  Plasma','1/4 of ECF','~3.5 L']]}],
 ask:'In Volunteer 1, approximately how much of the infused liter stays in the plasma?',
 c:[
  ['About 500 mL', 'Distribution between plasma and interstitium is about 1:3, not 1:1.'],
  ['About 83 mL', 'This applies to D5W (free water).'],
  ['About 250 mL', 'Correct. Isotonic saline stays in the ECF because it does not change osmolality, so no water shifts into cells. It distributes between interstitial fluid and plasma in about a 3:1 ratio, leaving about 250 mL in plasma. D5W (Volunteer 2) behaves like free water after glucose is metabolized, spreading through total body water; only about 1/12 (~83 mL) stays in plasma. Hypertonic saline (Volunteer 3) expands the ECF more than its volume by drawing water out of cells.'],
  ['About 1,000 mL', 'Crystalloid does not stay entirely in plasma.'],
  ['About 333 mL', 'This assumes even distribution across ECF and ICF, then all ECF in plasma.'],
  ['About 750 mL', 'This is the amount that goes to the interstitium.']
 ], a:2,
 k:'Isotonic saline stays in ECF (¼ plasma, ¾ interstitial) → ~250 mL/L in plasma. D5W = free water → spreads through total body water (~1/12 in plasma). Hypertonic saline pulls water from cells.'
},
{
 id:'rn71', s:'Renal', d:'Microbiology',
 q:'A 34-year-old man who emigrated from a village in the Nile delta of Egypt 2 years ago comes to a urology clinic because of blood in his urine. For the past 8 months he has noticed that the last few drops at the end of urination are bright red, and more recently the discoloration has involved the whole stream. The bleeding is painless, though he has had increasing urinary frequency and occasional suprapubic discomfort. As a boy he swam and bathed almost daily in irrigation canals and the river, and he recalls an itchy rash on his legs after swimming and, at age 12, several weeks of fever, cough and hives that resolved without treatment. He has no history of smoking, occupational dye or solvent exposure, cyclophosphamide therapy, pelvic radiation or chronic catheterization, and he has lost 4 kg in 3 months. On examination he is afebrile with a soft abdomen, no flank mass, no hepatosplenomegaly and no lower extremity edema. Urinalysis shows large blood with no nitrites and no bacteria, and urine culture is sterile. Cystoscopy reveals diffuse granular \'sandy patch\' mucosal plaques with pale tubercle-like nodules over the trigone and posterior wall, together with a 4 cm solid, ulcerated mass on the right lateral wall. Biopsy of the mass shows an invasive keratinizing squamous cell carcinoma with keratin pearls and intercellular bridges arising adjacent to areas of squamous metaplasia and dense fibrosis; the surrounding lamina propria contains dense collections of eosinophils and granulomas centered on refractile calcified ova. A urine specimen collected between 10 AM and 2 PM and examined by microscopy shows numerous ova approximately 140 µm long with a prominent terminal spine.',
 labs:[['Urine blood','large'],['Urine nitrites','negative'],['Urine culture','no growth'],['Urine ova','terminal-spined, 140 µm'],['Eosinophil count','1,140/mm³'],['Hemoglobin','11.4 g/dL'],['Creatinine','1.1 mg/dL'],['Biopsy','keratinizing squamous cell carcinoma'],['Cystoscopy','sandy patches, 4 cm mass'],['Weight change','-4 kg in 3 months']],
 ask:'Which statement best explains the link between this infection and his cancer?',
 c:[
  ['The infection causes adenocarcinoma from a urachal remnant', 'Urachal adenocarcinoma is at the bladder dome and unrelated.'],
  ['He acquired the infection by eating undercooked fish', 'This describes Clonorchis (cholangiocarcinoma).'],
  ['The parasite causes urothelial carcinoma like aniline dyes do', 'Schistosomiasis causes squamous cell carcinoma.'],
  ['Eggs lodged in the bladder wall cause chronic inflammation and squamous metaplasia that can progress to carcinoma', 'Correct. Schistosoma haematobium is acquired when cercariae from freshwater snails penetrate the skin. Adult worms live in the venous plexus of the bladder and lay eggs (terminal spine) that lodge in the bladder wall, causing granulomas, fibrosis, hematuria and calcification. Chronic irritation leads to squamous metaplasia and squamous cell carcinoma of the bladder. Treat with praziquantel.'],
  ['The worms live in the mesenteric veins and cause portal hypertension', 'This describes S. mansoni and S. japonicum.'],
  ['The parasite produces a toxin that mutates urothelial DNA', 'Cancer results from chronic inflammation, not a toxin.']
 ], a:3,
 k:'Schistosoma haematobium: skin penetration in fresh water; eggs with terminal spine in bladder wall → hematuria, fibrosis, squamous cell carcinoma; praziquantel.'
},
{
 id:'rn72', s:'Renal', d:'Pathology',
 q:'A 3-year-old boy is seen for a firm abdominal mass his mother felt while bathing him. He was born without an iris in either eye. He has had developmental delay, and he has undescended testes and hypospadias. Exam shows a smooth, firm left flank mass that does not cross the midline. CT shows a solid mass arising from the left kidney.',
 ex:[{t:'table',title:'Tumor pathology',head:['Component','Finding'],rows:[['Blastema','Sheets of small round blue cells'],['Epithelium','Primitive tubules and glomeruli'],['Stroma','Spindle cells, some skeletal muscle']]}],
 ask:'Which genetic change best explains this syndrome?',
 c:[
  ['Deletion on chromosome 11p13 including WT1 and the adjacent PAX6 gene', 'Correct. Wilms tumor (nephroblastoma) is the most common renal tumor in children, with a triphasic histology (blastema, epithelium, stroma). WAGR syndrome (Wilms tumor, Aniridia, Genitourinary anomalies, Range of developmental delays) is a contiguous gene deletion on 11p13 involving WT1 and PAX6. Other syndromes: Denys-Drash (WT1 mutation, early nephropathy, ambiguous genitalia) and Beckwith-Wiedemann (11p15, macroglossia, hemihypertrophy).'],
  ['t(11;22) creating EWS-FLI1', 'This is Ewing sarcoma.'],
  ['Mutation of TSC2 on chromosome 16', 'Tuberous sclerosis causes angiomyolipomas.'],
  ['Loss of VHL on chromosome 3p', 'This is linked to renal cell carcinoma in adults.'],
  ['Amplification of MYCN on chromosome 2', 'This is neuroblastoma, which often crosses the midline.'],
  ['Loss of RB1 on chromosome 13', 'This causes retinoblastoma.']
 ], a:0,
 k:'Wilms tumor: triphasic (blastema, epithelium, stroma), child 2–5, flank mass not crossing midline; WAGR (11p13: WT1 + PAX6), Denys-Drash, Beckwith-Wiedemann (11p15).'
},
{
 id:'rn73', s:'Renal', d:'Physiology',
 q:'A 64-year-old man with a 14-year history of type 2 diabetes mellitus comes to his primary care clinic for routine follow-up and is found to have an elevated potassium level on screening laboratory studies. He feels entirely well, has no muscle weakness, palpitations or paresthesias, and his exercise tolerance is unchanged. His medications are metformin 1000 mg twice daily and lisinopril 20 mg daily, which he has taken for 4 years for albuminuria; he takes no potassium supplements, no spironolactone or amiloride, no NSAIDs, no trimethoprim and no heparin, and he has not changed his diet or started a salt substitute. His diabetes has been complicated by background retinopathy and mild distal symmetric polyneuropathy, and he reports occasional postural lightheadedness and early satiety suggesting autonomic involvement. On examination his blood pressure is 138/82 mm Hg without orthostatic change today, heart rate 76/min and regular, and there is no edema, rash or hyperpigmentation. An electrocardiogram shows normal sinus rhythm with normal T wave morphology and a normal QRS duration. His estimated glomerular filtration rate has been stable around 48 mL/min/1.73 m² for 2 years, and renal ultrasound shows normal-sized kidneys without obstruction. A simultaneous urine and serum electrolyte panel is obtained while he is on his usual diet, and plasma renin activity and aldosterone are measured after 2 hours upright; both are low, and the aldosterone fails to rise appropriately for the degree of hyperkalemia.',
 labs:[['Potassium','5.9 mEq/L (ref 3.5-5.0)'],['Bicarbonate','18 mEq/L (ref 22-28)'],['Chloride','112 mEq/L (ref 98-107)'],['Sodium','139 mEq/L (ref 136-145)'],['Anion gap','9 mEq/L (ref 8-12)'],['Urine pH','5.1 (ref 4.5-8.0)'],['Urine anion gap','+14 mEq/L'],['Plasma renin activity','0.3 ng/mL/h (ref 0.5-4.0)'],['Aldosterone','3 ng/dL (ref 4-31)'],['eGFR','48 mL/min/1.73 m² (ref >90)']],
 ask:'Which mechanism best explains his acid-base and potassium findings?',
 c:[
  ['Metformin causes lactic acidosis', 'Lactic acidosis has a high anion gap.'],
  ['The proximal tubule cannot reabsorb bicarbonate', 'This is type 2 RTA, with hypokalemia.'],
  ['Primary hyperaldosteronism causes potassium retention', 'Hyperaldosteronism causes hypokalemia and alkalosis.'],
  ['Low aldosterone effect reduces potassium secretion; high potassium suppresses ammonia production, limiting acid excretion', 'Correct. Type 4 RTA (hyperkalemic) results from hypoaldosteronism or aldosterone resistance, common with diabetic nephropathy (hyporeninemic hypoaldosteronism), ACE inhibitors, ARBs, potassium-sparing diuretics, NSAIDs, heparin and trimethoprim. Low aldosterone reduces K+ and H+ secretion in the collecting duct; hyperkalemia also suppresses proximal tubule ammoniagenesis, reducing acid excretion. This causes a normal anion gap acidosis with acidic urine (pH < 5.5). Treat with fludrocortisone, loop diuretics, potassium restriction and stopping offending drugs.'],
  ['Diarrhea causes loss of bicarbonate', 'He has no diarrhea, and potassium would be low.'],
  ['The α-intercalated cells cannot secrete H+, so urine pH stays above 5.5', 'This is type 1 (distal) RTA, with hypokalemia.']
 ], a:3,
 k:'Type 4 RTA: hypoaldosteronism (diabetes, ACEi/ARB, K-sparing diuretics, NSAIDs, heparin, TMP) → hyperkalemia, ↓ammoniagenesis → NAGMA, urine pH <5.5.'
},
{
 id:'rn74', s:'Renal', d:'Anatomy',
 q:'A 26-year-old man comes to the emergency department because of a painful swelling below his umbilicus that has been enlarging for 5 days. He first noticed tenderness in the midline a few centimeters below the navel, and over the following days the area became red, hot and firm. For the past 2 days he has had fevers to 38.6°C with chills, malaise, and burning pain at the end of urination with increased frequency. When pressed about his history, he recalls that since childhood a small amount of clear, odorless to faintly urine-smelling fluid has intermittently leaked from his umbilicus, especially when he strains or lifts heavy objects, and that his mother used to keep a dressing over it when he was an infant; it was never investigated. He has no history of abdominal surgery, inflammatory bowel disease or trauma, and he takes no medications. On examination there is a 4 cm tender, erythematous, fluctuant midline mass in the infraumbilical abdominal wall, with surrounding cellulitis extending toward the umbilicus; gentle pressure on the mass expresses a drop of cloudy fluid from the umbilical dimple. The abdomen is otherwise soft without peritoneal signs, and the external genitalia and testes are normal. Urinalysis shows pyuria and bacteriuria. Ultrasound of the anterior abdominal wall demonstrates a fluid-filled tubular structure with thickened walls running in the midline from the dome of the bladder to the umbilicus between the transversalis fascia and the peritoneum, with surrounding inflammatory stranding; CT confirms the tract and shows no bowel communication.',
 labs:[['WBC','16,200/mm³ (ref 4,500-11,000)'],['Temperature','38.6°C (ref 36.5-37.5)'],['CRP','92 mg/L (ref <5)'],['Urinalysis','pyuria, bacteriuria (ref negative)'],['Urine culture','E. coli >100,000 CFU/mL (ref no growth)'],['Creatinine','0.9 mg/dL (ref 0.6-1.2)'],['Hemoglobin','14.2 g/dL (ref 13.5-17.5)'],['Platelets','312,000/mm³ (ref 150,000-400,000)'],['Blood cultures','no growth at 48 h (ref no growth)'],['Wound fluid Gram stain','gram-negative rods']],
 ask:'Failure of which embryologic process best explains his condition?',
 c:[
  ['Closure of the lower anterior abdominal wall over the bladder', 'This defect causes bladder exstrophy.'],
  ['Obliteration of the vitelline duct', 'This causes Meckel diverticulum or an omphalomesenteric fistula with stool drainage.'],
  ['Return of the midgut after herniation', 'This causes omphalocele.'],
  ['Fusion of the lower poles of the kidneys', 'This causes a horseshoe kidney.'],
  ['Closure of the processus vaginalis', 'This causes indirect inguinal hernia or hydrocele.'],
  ['Obliteration of the urachus, the remnant of the allantois connecting the bladder to the umbilicus', 'Correct. The allantois becomes the urachus, which normally closes to form the median umbilical ligament. If it stays fully open (patent urachus), urine leaks from the umbilicus. Partial persistence forms a urachal cyst (which can become infected) or a sinus. Urachal remnants also carry a risk of adenocarcinoma of the bladder dome. Bladder exstrophy is a different defect from failure of the lower abdominal wall to close.']
 ], a:5,
 k:'Urachus (from allantois) → median umbilical ligament; patent urachus (urine from umbilicus), urachal cyst (infection), sinus; adenocarcinoma at bladder dome. Vitelline duct → Meckel.'
},
{
 id:'rn75', s:'Renal', d:'Pathology',
 q:'A 66-year-old man comes to the urology clinic because he has seen bright red blood in his urine on and off for 3 weeks. The bleeding is painless, occurs throughout the stream rather than only at the beginning or end, and once included small clots. He has no fever, flank pain, dysuria or urgency, and he has lost no weight. He smoked one pack of cigarettes a day for 40 years and quit 2 years ago, and he worked for 25 years in a factory that manufactured azo dyes, where he recalls handling solvents without gloves. He takes aspirin 81 mg daily but no anticoagulant, and he has no history of stones, radiation or cyclophosphamide exposure. Vital signs are normal. Abdominal and genitourinary examination, including digital rectal examination of the prostate, is unremarkable, and there is no flank mass or costovertebral angle tenderness. Urinalysis shows more than 50 red cells per high-power field that are isomorphic in shape, with no red cell casts, no proteinuria and no pyuria; urine culture is negative and urine cytology shows atypical cells with high nuclear-to-cytoplasmic ratios. CT urography shows no upper tract filling defect, no stone and no hydronephrosis. Cystoscopy reveals a 2.5 cm frond-like papillary mass on the left lateral bladder wall near the ureteral orifice, plus two small satellite lesions. Transurethral resection specimens show a papillary tumor lined by multilayered atypical urothelial cells with loss of polarity, mitoses above the basal layer, and tongues of tumor invading the lamina propria without extension into the muscularis propria.',
 labs:[['Hemoglobin','13.1 g/dL (ref 13.5-17.5)'],['Creatinine','1.0 mg/dL (ref 0.6-1.2)'],['WBC','7,800/mm³ (ref 4,500-11,000)'],['Platelets','244,000/mm³ (ref 150,000-400,000)'],['Urine RBC','>50/hpf, isomorphic (ref 0-2)'],['Urine protein','negative (ref negative)'],['Urine culture','no growth (ref no growth)'],['Urine cytology','atypical urothelial cells'],['PSA','1.4 ng/mL (ref <4.0)'],['Alkaline phosphatase','78 U/L (ref 36-120)']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is benign and rarely recurs', 'Urothelial carcinoma often recurs.'],
  ['It is squamous cell carcinoma caused by Schistosoma infection', 'Biopsy shows urothelial cells, and he has no exposure history.'],
  ['It is clear cell carcinoma linked to VHL', 'That is renal cell carcinoma.'],
  ['It is adenocarcinoma from a urachal remnant at the bladder dome', 'The mass is on the lateral wall.'],
  ['It is the most common bladder cancer, linked to smoking and aromatic amines, and often recurs throughout the urothelium', 'Correct. Urothelial (transitional cell) carcinoma is the most common bladder and ureter/renal pelvis cancer. Risk factors: smoking (most important), aromatic amines (aniline dyes, benzidine), cyclophosphamide and phenacetin. It is multifocal and recurs often ("field effect"). Painless hematuria is the classic symptom. Noninvasive disease is treated with resection plus intravesical BCG; muscle-invasive disease needs cystectomy or chemoradiation.'],
  ['It is caused by HPV infection', 'HPV is not the main cause.']
 ], a:4,
 k:'Urothelial carcinoma: most common bladder cancer; smoking, aniline dyes/aromatic amines, cyclophosphamide, phenacetin; painless hematuria; multifocal recurrence; BCG for superficial.'
},
{
 id:'rn76', s:'Renal', d:'Physiology',
 q:'A 4-year-old boy with growth failure and bowed legs is evaluated. He drinks a lot and urinates frequently. Radiographs show rickets. His eyes show crystal deposits in the cornea on slit-lamp exam, and testing finds high cystine levels inside his white blood cells.',
 labs:[['Sodium','137 mEq/L'],['Potassium','2.9 mEq/L'],['Chloride','114 mEq/L'],['Bicarbonate','15 mEq/L'],['Phosphate','2.0 mg/dL'],['Glucose (serum)','88 mg/dL'],['Urine glucose','Positive'],['Urine amino acids','Generalized increase'],['Urine pH (when acidotic)','5.3']],
 ask:'Which defect best explains his acid-base disturbance?',
 c:[
  ['Loss of gastric acid from vomiting', 'This causes metabolic alkalosis.'],
  ['Defective cystine transporter causing only cystine stones', 'Cystinuria causes stones without Fanconi syndrome.'],
  ['Impaired bicarbonate reabsorption in the proximal tubule', 'Correct. Fanconi syndrome is generalized proximal tubule dysfunction with loss of glucose, amino acids, phosphate, bicarbonate (type 2 RTA) and other solutes. In children it is often caused by cystinosis (lysosomal cystine buildup); in adults by multiple myeloma, drugs (ifosfamide, tenofovir, expired tetracycline) and heavy metals. Bicarbonate wasting causes normal anion gap acidosis with hypokalemia; urine can still be acidified once serum bicarbonate falls enough (urine pH < 5.5). Phosphate loss causes rickets.'],
  ['Failure of α-intercalated cells to secrete H+', 'This is type 1 RTA, with urine pH above 5.5.'],
  ['Low aldosterone causing hyperkalemia', 'This is type 4 RTA; he is hypokalemic.'],
  ['Ketoacid production from diabetes', 'This causes a high anion gap acidosis with high glucose.']
 ], a:2,
 k:'Type 2 RTA / Fanconi: proximal tubule loss of HCO₃⁻, glucose, amino acids, phosphate; NAGMA, hypokalemia, urine pH <5.5 when acidotic; cystinosis (children), myeloma, drugs.'
},
{
 id:'rp77', s:'Reproductive', d:'Microbiology',
 q:'A 27-year-old man returns from a trip to Southeast Asia, where he had unprotected sex. One week later he has two very painful genital ulcers with ragged, undermined edges and a gray, purulent base that bleeds easily. He also has a large, tender, swollen lymph node in his right groin that feels fluctuant. Gram stain from the ulcer base shows small gram-negative rods in parallel chains, described as a "school of fish." Culture grows only on special chocolate agar.',
 labs:[['RPR','Nonreactive'],['HSV PCR','Negative'],['HIV test','Negative']],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Chlamydia trachomatis serovars L1–L3', 'LGV causes a small painless ulcer followed by painful nodes.'],
  ['Haemophilus ducreyi', 'Correct. Chancroid is caused by Haemophilus ducreyi, a gram-negative coccobacillus that forms "school of fish" chains and needs enriched media. It causes painful, ragged ulcers with a purulent base and tender inguinal lymphadenopathy that can become fluctuant buboes. "You do cry with ducreyi." Treat with azithromycin or ceftriaxone. Syphilis causes a painless, clean-based chancre.'],
  ['Neisseria gonorrhoeae', 'Gonorrhea causes urethritis, not genital ulcers.'],
  ['Klebsiella granulomatis', 'Granuloma inguinale causes painless beefy-red ulcers without adenopathy.'],
  ['Herpes simplex virus 2', 'Herpes causes painful grouped vesicles; PCR is negative.'],
  ['Treponema pallidum', 'Syphilis causes a painless chancre, and RPR is negative.']
 ], a:1,
 k:'Chancroid: H. ducreyi; painful ragged ulcers + tender suppurative nodes; "school of fish" gram-negative rods; azithromycin/ceftriaxone. Syphilis chancre is painless.'
},
{
 id:'rp78', s:'Reproductive', d:'Anatomy',
 q:'A 32-year-old man has a bulge in his right groin that appears when he lifts heavy boxes. During repair, the surgeon finds a hernia sac that enters the deep inguinal ring lateral to the inferior epigastric vessels and follows the spermatic cord through the inguinal canal into the scrotum. While dissecting, the surgeon identifies the structures inside the cord and a nerve lying on the cord that, if injured, would cause numbness of the upper medial thigh and anterior scrotum.',
 ask:'Which nerve is at risk, and which type of hernia is this?',
 c:[
  ['Genitofemoral nerve femoral branch; direct hernia', 'The femoral branch supplies the upper anterior thigh and is outside the canal.'],
  ['Femoral nerve; femoral hernia', 'Femoral hernias are below the inguinal ligament; the femoral nerve is not in the canal.'],
  ['Obturator nerve; indirect inguinal hernia', 'The obturator nerve does not pass through the inguinal canal.'],
  ['Iliohypogastric nerve; femoral hernia', 'The iliohypogastric nerve supplies the suprapubic skin.'],
  ['Ilioinguinal nerve; indirect inguinal hernia', 'Correct. An indirect inguinal hernia passes through the deep ring lateral to the inferior epigastric vessels, through the canal within the spermatic cord, and can reach the scrotum; it results from a patent processus vaginalis. A direct hernia goes through Hesselbach triangle medial to the vessels. The spermatic cord contains the ductus deferens, testicular artery, pampiniform plexus, genital branch of the genitofemoral nerve, lymphatics and cremaster. The ilioinguinal nerve runs through the canal on the cord and supplies the upper medial thigh and anterior scrotum or labia.'],
  ['Ilioinguinal nerve; direct inguinal hernia', 'Direct hernias are medial to the inferior epigastric vessels.']
 ], a:4,
 k:'Indirect inguinal hernia: deep ring lateral to inferior epigastrics, patent processus vaginalis. Direct: Hesselbach triangle, medial. Ilioinguinal nerve in canal → medial thigh/anterior scrotum.'
},
{
 id:'rp79', s:'Reproductive', d:'Pathology',
 q:'A 61-year-old woman is referred after her gynecologist noted a vague area of thickening in the upper outer quadrant of the left breast at her annual examination. She has no pain, nipple discharge, skin dimpling or palpable discrete lump, and no axillary adenopathy. She had menarche at 11, menopause at 54, two term pregnancies, and used combined hormone therapy for 6 years. There is no family history of breast or ovarian cancer. Digital mammography shows only subtle architectural distortion in the left upper outer quadrant, with no mass, no spiculated lesion and no microcalcifications; the radiologist notes that the breast tissue is heterogeneously dense and that the abnormality was visible on only one projection. Breast MRI demonstrates a 4.5-cm region of non-mass enhancement in the left breast and two additional smaller areas of non-mass enhancement in the right breast. Ultrasound-guided core biopsy of the left lesion shows small, uniform, round cells with bland nuclei and occasional intracytoplasmic lumina infiltrating the fibrous stroma in single-file linear cords, with some cords arranged concentrically around normal, uninvolved ducts in a targetoid pattern; there is no appreciable desmoplastic reaction and no tubule formation. Immunostaining shows the tumor cells to be estrogen receptor positive, progesterone receptor positive and HER2 negative.',
 ex:[{t:'table',title:'Immunohistochemistry',head:['Marker','Result'],rows:[['E-cadherin','Negative (lost)'],['Estrogen receptor','Positive'],['HER2','Negative']]}],
 labs:[['Hemoglobin','13.0 g/dL (12.0-15.5)'],['Leukocytes','5,900/mm3 (4,500-11,000)'],['Platelets','238,000/mm3 (150,000-400,000)'],['Calcium','9.2 mg/dL (8.5-10.2)'],['Alkaline phosphatase','74 U/L (36-120)'],['AST','21 U/L (10-40)'],['ALT','19 U/L (10-40)'],['Estrogen receptor','98% positive'],['Progesterone receptor','80% positive'],['E-cadherin immunostain','Negative in tumor cells, positive in adjacent normal ducts']],
 ask:'Which statement best explains the growth pattern of this tumor?',
 c:[
  ['BRCA1 loss causes triple-negative medullary features', 'This tumor is ER-positive and lobular.'],
  ['Loss of E-cadherin, a cell adhesion protein, makes the cells discohesive and grow in single file', 'Correct. Invasive lobular carcinoma results from loss of E-cadherin (CDH1), so cells do not stick together and infiltrate in single-file lines. It is often bilateral and multifocal, can be hard to see on mammography, and is usually ER-positive. It tends to spread to unusual sites (peritoneum, GI tract, meninges, ovaries). Hereditary diffuse gastric cancer syndrome (germline CDH1) raises the risk of both lobular breast cancer and signet ring gastric cancer.'],
  ['Dermal lymphatic invasion causes skin edema', 'This describes inflammatory breast cancer.'],
  ['Comedonecrosis inside ducts causes microcalcifications', 'This describes comedo DCIS.'],
  ['HER2 amplification drives rapid proliferation', 'HER2 is negative.'],
  ['Mucin pools surround floating tumor cells', 'This describes mucinous carcinoma.']
 ], a:1,
 k:'Invasive lobular carcinoma: loss of E-cadherin (CDH1) → single-file discohesive cells; often bilateral, multifocal, ER+, subtle on mammogram; unusual metastasis sites.'
},
{
 id:'rp80', s:'Reproductive', d:'Pharmacology',
 q:'A 24-year-old woman comes to an urgent care clinic 3 days (about 70 hours) after unprotected intercourse when a condom broke. Her last menstrual period began 12 days ago, and her cycles are regular every 28 days. She does not want to become pregnant now and asks about her options. She has no medical problems, takes no medications and has a BMI of 23 kg/m². A urine pregnancy test is negative. She is in a monogamous relationship, has tested negative for sexually transmitted infections, and is interested in long-term contraception as well. The physician explains two emergency options: a single oral dose of a progestin pill available without prescription, or placement of an intrauterine device within 5 days.',
 ask:'Which statement best compares how these two options work?',
 c:[
  ['The oral levonorgestrel pill works mainly by delaying or preventing the LH surge and ovulation, so it is less effective if ovulation has already begun; the copper IUD is the most effective option because copper ions are toxic to sperm and ova and impair fertilization and implantation', 'Correct. Levonorgestrel emergency contraception (within 72 hours, less effective with time and in higher BMI) acts before ovulation by suppressing or delaying the LH surge; it does not disrupt an established pregnancy. Ulipristal, a selective progesterone receptor modulator, works up to 5 days and can delay ovulation closer to the LH surge. The copper IUD, placed within 5 days, is the most effective emergency method (failure under 0.1%) through a spermicidal and inflammatory endometrial reaction, and it provides ongoing contraception for up to 10 years or more.'],
  ['The levonorgestrel pill is more effective than the copper IUD at any time within 5 days', 'The copper IUD is the most effective emergency contraceptive.'],
  ['Both options work by ending an implanted pregnancy, like mifepristone', 'Neither disrupts an implanted pregnancy; mifepristone with misoprostol is used for medication abortion.'],
  ['The copper IUD releases progestin that thickens cervical mucus', 'Hormonal IUDs release levonorgestrel; the copper IUD contains no hormone.'],
  ['Both options should be avoided until a blood hCG test confirms she is not pregnant', 'A negative urine test is enough; delay reduces effectiveness.'],
  ['The levonorgestrel pill works mainly by thinning the endometrium after implantation; the copper IUD works mainly by suppressing ovulation', 'Levonorgestrel acts mainly before ovulation, and the copper IUD does not suppress ovulation.'],
  ['The levonorgestrel pill blocks estrogen receptors in the hypothalamus to prevent ovulation', 'Blocking hypothalamic estrogen receptors describes clomiphene, which induces ovulation.']
 ], a:0,
 k:'Emergency contraception: levonorgestrel (≤72 h; delays LH surge/ovulation; less effective with BMI, after surge), ulipristal (≤5 d), copper IUD (≤5 d, most effective, spermicidal; long-term).'
},
{
 id:'rp81', s:'Reproductive', d:'Histology',
 q:'A 7-year-old boy is evaluated for early puberty. Over 6 months he has grown pubic hair, his voice has deepened and he has grown 8 cm. Exam shows a firm, painless mass in the left testis; the right testis is small and prepubertal. Scrotal ultrasound shows a 1.5-cm solid mass in the left testis. After orchiectomy, the tumor is golden brown on cut surface.',
 ex:[{t:'table',title:'Histology',head:['Feature','Finding'],rows:[['Cells','Large polygonal cells with abundant eosinophilic cytoplasm'],['Inclusions','Rod-shaped cytoplasmic crystals'],['Stain','Inhibin positive']]}],
 labs:[['Testosterone','420 ng/dL (high for age)'],['LH','<0.1 mIU/mL (suppressed)'],['AFP','Normal'],['β-hCG','Normal']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is a Sertoli cell tumor forming tubules', 'Sertoli cell tumors usually do not make androgens.'],
  ['It makes very high AFP and has Schiller-Duval bodies', 'This describes yolk sac tumor.'],
  ['It is a sex cord-stromal tumor that makes androgens (or estrogen) and has rod-shaped Reinke crystals', 'Correct. Leydig cell tumors are sex cord-stromal tumors that produce androgens (causing precocious puberty in boys) or estrogens (gynecomastia in men). They are golden brown with Reinke crystals and are usually benign. LH is suppressed because testosterone comes from the tumor. The contralateral testis stays small because it receives no LH stimulation. Germ cell tumor markers (AFP, hCG) are normal.'],
  ['It is a lymphoma in an older man', 'Testicular lymphoma occurs in older men.'],
  ['It is a germ cell tumor with fried-egg cells', 'This describes seminoma.'],
  ['It is caused by a pituitary tumor secreting LH', 'LH is suppressed.']
 ], a:2,
 k:'Leydig cell tumor: sex cord-stromal; golden brown, Reinke crystals, inhibin+; androgens (precocious puberty) or estrogens (gynecomastia); LH suppressed; usually benign.'
},
{
 id:'rp82', s:'Reproductive', d:'Pathology',
 q:'A 48-year-old woman has had a red, swollen, warm right breast for 4 weeks. She was given a course of antibiotics for presumed mastitis without improvement. She is not breastfeeding and has no fever. Exam shows redness over more than a third of the breast, skin thickening with dimpling like an orange peel, and firm, matted right axillary lymph nodes. No discrete mass is felt.',
 ex:[{t:'table',title:'Skin punch biopsy',head:['Feature','Finding'],rows:[['Dermis','Clusters of carcinoma cells within dermal lymphatic channels'],['Inflammatory cells','Few'],['Receptor status','ER negative, HER2 positive']]}],
 ask:'Which mechanism best explains the skin changes?',
 c:[
  ['Malignant cells in the nipple epidermis', 'This is Paget disease of the nipple.'],
  ['Tumor fixation to Cooper ligaments causing retraction', 'This causes dimpling over a mass, not diffuse edema.'],
  ['Duct ectasia with periductal inflammation', 'This causes nipple discharge and retraction.'],
  ['Tumor cells block dermal lymphatics, causing lymphedema and peau d\'orange', 'Correct. Inflammatory breast cancer is an aggressive form in which tumor emboli block dermal lymphatics, causing redness, warmth, edema and peau d\'orange (dimpling at hair follicles tethered by skin ligaments). It often has no discrete mass, is often mistaken for mastitis and has a poor prognosis. It is treated with neoadjuvant chemotherapy (plus HER2-directed therapy here), mastectomy and radiation.'],
  ['Bacterial infection of milk ducts', 'Antibiotics failed, and biopsy shows tumor cells.'],
  ['Fat necrosis after trauma', 'Fat necrosis causes a firm mass after injury.']
 ], a:3,
 k:'Inflammatory breast cancer: dermal lymphatic invasion → erythema, edema, peau d\'orange; often no mass, mimics mastitis; poor prognosis; neoadjuvant chemo.'
},
{
 id:'rp83', s:'Reproductive', d:'Microbiology',
 q:'A 29-year-old man who has sex with men noticed a small painless sore on his penis 4 weeks ago that healed in a few days. Now he has fever, malaise and very painful swelling in his left groin. Exam shows a large tender inguinal mass that is divided into upper and lower parts by the inguinal ligament (a "groove sign"), and a draining sinus tract. He also has rectal pain and bloody discharge.',
 labs:[['RPR','Nonreactive'],['NAAT of rectal swab','Positive for a specific serovar'],['HIV test','Negative']],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Chlamydia trachomatis serovars L1–L3', 'Correct. Lymphogranuloma venereum is caused by the invasive L1–L3 serovars of C. trachomatis, an obligate intracellular bacterium. It begins with a small painless ulcer that heals, followed by painful inguinal lymphadenopathy (buboes) that can drain, with the groove sign. Rectal infection causes proctocolitis and can lead to strictures. Treat with doxycycline for 3 weeks.'],
  ['Treponema pallidum', 'RPR is nonreactive and syphilis nodes are painless.'],
  ['Haemophilus ducreyi', 'Chancroid ulcers are painful.'],
  ['Herpes simplex virus', 'HSV causes painful grouped vesicles.'],
  ['Chlamydia trachomatis serovars D–K', 'These cause urethritis, cervicitis and PID, not LGV.'],
  ['Klebsiella granulomatis', 'Granuloma inguinale causes painless beefy-red ulcers and pseudobuboes.']
 ], a:0,
 k:'LGV: C. trachomatis L1–L3; painless ulcer → painful buboes (groove sign), proctocolitis; doxycycline 3 weeks.'
},
{
 id:'rp84', s:'Reproductive', d:'Physiology',
 q:'Two 30-year-old men are evaluated for infertility and low libido. Man A had mumps orchitis as a teenager and now has small, soft testes. Man B has headaches, visual field loss and a large pituitary mass on MRI; his testes are small. Semen analysis shows very low sperm counts in both.',
 ex:[{t:'table',title:'Hormone levels',head:['Test','Man A','Man B'],rows:[['Testosterone','Low','Low'],['LH','High','Low'],['FSH','High','Low'],['Prolactin','Normal','Normal']]}],
 ask:'Which treatment would most likely restore sperm production in Man B but not in Man A?',
 c:[
  ['Clomiphene, which blocks estrogen feedback on the hypothalamus', 'Clomiphene needs a working pituitary, which Man B lacks.'],
  ['Cabergoline', 'This treats high prolactin; prolactin is normal.'],
  ['Finasteride', 'This blocks DHT formation and is not used here.'],
  ['Testosterone replacement', 'Testosterone treats symptoms but lowers sperm counts by suppressing gonadotropins.'],
  ['Anastrozole', 'Aromatase inhibitors also rely on pituitary response.'],
  ['Gonadotropin therapy (hCG plus FSH) to stimulate the testes', 'Correct. Man A has primary hypogonadism (testicular failure, high LH/FSH, from mumps orchitis, Klinefelter, chemotherapy or radiation). Man B has secondary hypogonadism (low LH/FSH from pituitary or hypothalamic disease). Because Man B\'s testes are intact, giving hCG (acts like LH on Leydig cells) plus FSH (acts on Sertoli cells) can restore spermatogenesis. Testosterone alone treats symptoms but suppresses LH/FSH and sperm production.']
 ], a:5,
 k:'Primary hypogonadism: ↓T, ↑LH/FSH (testis failure). Secondary: ↓T, ↓LH/FSH (pituitary/hypothalamus) → fertility restored with hCG + FSH. Exogenous testosterone suppresses sperm.'
},
{
 id:'rp85', s:'Reproductive', d:'Pathology',
 q:'A 58-year-old woman has had an itchy, scaly, red rash on her left nipple for 4 months that has not improved with steroid cream. The nipple is now eroded and crusted, with a small amount of bloody discharge. Exam shows no palpable breast mass. Mammography shows a cluster of microcalcifications behind the nipple. A skin biopsy of the nipple is done.',
 ex:[{t:'table',title:'Nipple biopsy',head:['Feature','Finding'],rows:[['Epidermis','Large cells with clear cytoplasm and large nuclei scattered among keratinocytes'],['Stains','CK7 positive, HER2 positive, S-100 negative'],['Dermis','No invasion seen']]}],
 ask:'Which finding is most likely to be found in the underlying breast?',
 c:[
  ['Fibroadenoma', 'Fibroadenomas do not spread into the nipple.'],
  ['Melanoma in situ of the nipple', 'Melanoma cells are S-100 positive and CK7 negative.'],
  ['A benign intraductal papilloma', 'Papillomas cause bloody discharge but not Paget cells in the skin.'],
  ['Ductal carcinoma in situ or invasive ductal carcinoma', 'Correct. Paget disease of the nipple is caused by malignant ductal cells spreading from an underlying DCIS or invasive ductal carcinoma into the nipple epidermis, causing eczema-like changes. The cells are CK7+, often HER2+, and S-100 negative (unlike melanoma). Any nonhealing nipple rash should be biopsied. Extramammary Paget disease occurs on the vulva.'],
  ['Squamous cell carcinoma of the skin', 'Paget cells are glandular (CK7+), not squamous.'],
  ['Eczema with no underlying disease', 'Biopsy shows malignant cells.']
 ], a:3,
 k:'Paget disease of the nipple: malignant ductal cells in nipple epidermis (CK7+, HER2+, S-100−) from underlying DCIS or invasive ductal carcinoma; biopsy nonhealing nipple eczema.'
},
{
 id:'rs70', s:'Respiratory', d:'Histology',
 q:'A pulmonary biology laboratory investigates epithelial repair in the distal airway. Adult mice receive a single intraperitoneal dose of naphthalene, a volatile aromatic hydrocarbon that is itself inert but is converted to a cytotoxic epoxide by cytochrome P450 2F2, an enzyme whose expression in the mouse lung is confined almost entirely to one epithelial population of the bronchioles. Within 24 hours, light and electron microscopy of the terminal bronchioles shows selective swelling, vacuolation, exfoliation and death of the dome-shaped, non-ciliated cells that normally project into the lumen between the ciliated cells, with the ciliated cells, the basal cells of the proximal airway, the alveolar type I cells and the alveolar type II cells all structurally intact and viable; alveolar surfactant content and immunostaining for surfactant apoprotein are unchanged. Over the following 2 weeks, a small subset of the same dome-shaped cell population that survives in protected niches adjacent to neuroepithelial bodies and at bronchoalveolar duct junctions, identified by lineage tracing, enters the cell cycle, incorporates thymidine analogue, expands clonally and gives rise both to new cells of its own type and to new ciliated cells, fully restoring a normal bronchiolar epithelium. Immunostaining and bronchoalveolar lavage in uninjured control mice show that these same cells are the source of a 10 kDa anti-inflammatory secretoglobin that inhibits phospholipase A2 in the airway lining fluid, and they also contain abundant agranular endoplasmic reticulum.',
 labs:[['Agent','Naphthalene, P450-activated'],['Enzyme localization','Confined to one bronchiolar cell type'],['Cells killed at 24 hours','Dome-shaped non-ciliated bronchiolar cells'],['Ciliated cells','Intact'],['Alveolar type I and II cells','Intact'],['Surfactant content','Unchanged'],['Source of regeneration','Surviving cells of the same type'],['Progeny','Both own type and ciliated cells'],['Secreted protein','10 kDa anti-inflammatory secretoglobin'],['Ultrastructure','Abundant smooth endoplasmic reticulum']],
 ask:'Which cell type was injured?',
 c:[
  ['Basal cells of the trachea', 'These are stem cells of the larger airways.'],
  ['Type I pneumocytes', 'These line alveoli for gas exchange and are not in bronchioles.'],
  ['Goblet cells', 'Goblet cells make mucus in larger airways and are sparse in terminal bronchioles.'],
  ['Type II pneumocytes', 'These make surfactant and regenerate alveolar epithelium.'],
  ['Alveolar macrophages', 'These are phagocytes in the alveoli.'],
  ['Club (Clara) cells in the bronchioles', 'Correct. Club cells are nonciliated, dome-shaped secretory cells in the terminal and respiratory bronchioles. They secrete club cell secretory protein (anti-inflammatory) and surfactant-like components, detoxify inhaled substances with cytochrome P450 enzymes (which is why naphthalene, bioactivated by P450, kills them), and act as progenitor cells that regenerate bronchiolar epithelium.']
 ], a:5,
 k:'Club cells: nonciliated dome-shaped bronchiolar cells; secrete club cell protein, detoxify via P450, progenitor for bronchiolar epithelium.'
},
{
 id:'rs71', s:'Respiratory', d:'Physiology',
 q:'In an exercise physiology study, a healthy 25-year-old volunteer pedals a stationary bike at increasing intensity while arterial blood gases and ventilation are measured. During moderate exercise below the lactate threshold, his minute ventilation rises from 6 to 45 L/min and his oxygen consumption rises about sevenfold.',
 ex:[{t:'table',title:'Measurements',head:['Measure','Rest','Moderate exercise'],rows:[['Minute ventilation','6 L/min','45 L/min'],['O2 consumption','250 mL/min','1,800 mL/min'],['Arterial PO2','95 mm Hg','?'],['Arterial PCO2','40 mm Hg','?'],['Mixed venous PO2','40 mm Hg','22 mm Hg']]}],
 ask:'Which pattern of arterial PO2 and PCO2 is expected during moderate exercise?',
 c:[
  ['Both fall below normal', 'Arterial PO2 does not fall in healthy people during moderate exercise.'],
  ['Arterial PO2 falls and PCO2 stays normal', 'Healthy lungs keep arterial PO2 near normal.'],
  ['Arterial PO2 stays normal and PCO2 rises', 'Ventilation increases enough to keep PCO2 stable.'],
  ['Arterial PO2 rises sharply and PCO2 falls sharply', 'Ventilation matches metabolic needs during moderate exercise.'],
  ['Both stay close to normal while venous PO2 falls', 'Correct. During moderate aerobic exercise, ventilation rises in proportion to CO2 production, so arterial PO2 and PCO2 stay near normal. More oxygen is extracted by tissues, lowering venous PO2. V/Q matching improves as apical perfusion rises, and pulmonary blood flow increases. Above the lactate threshold, ventilation rises further, lowering PCO2 to compensate for metabolic acidosis.'],
  ['Arterial PO2 falls and PCO2 rises', 'This would suggest hypoventilation, not normal exercise.']
 ], a:4,
 k:'Moderate exercise: ↑ventilation matches ↑CO2 → arterial PO2, PCO2 near normal; ↓venous PO2 (more extraction); improved V/Q; above lactate threshold PCO2 falls.'
},
{
 id:'rs72', s:'Respiratory', d:'Microbiology',
 q:'A public health lecture contrasts two influenza seasons in the same country, drawing on surveillance and sequencing data. In Season 1, the circulating influenza A virus belongs to the same hemagglutinin and neuraminidase subtype that has circulated for the past several years, but sequencing shows the accumulation of a handful of nucleotide substitutions in the five antigenic sites of the hemagglutinin head domain, arising from the error-prone RNA-dependent RNA polymerase which lacks proofreading exonuclease activity. Serum from people infected in previous seasons still neutralizes the new strain, though at reduced titre, and the clinical attack rate is moderate with illness concentrated in the very young and the very old and a vaccine effectiveness of about 40%. In Season 2, a virus appears carrying an entirely different hemagglutinin subtype never previously seen in humans; phylogenetic analysis of its eight genome segments shows that six segments are derived from a human seasonal lineage and two, including the hemagglutinin, from an avian lineage, and epidemiologic investigation traces the emergence to a farm where a pig was simultaneously infected with a human and an avian strain, the pig respiratory epithelium bearing both alpha-2,6 and alpha-2,3 linked sialic acid receptors. Pre-existing neutralizing antibody to the new hemagglutinin is undetectable in almost all age groups, the attack rate is high in young adults, and a pandemic with multiple waves follows.',
 labs:[['Season 1 genetic change','Point substitutions in hemagglutinin head'],['Season 1 pre-existing immunity','Partial'],['Season 1 attack rate','Moderate'],['Season 1 vaccine effectiveness','About 40%'],['Season 2 hemagglutinin subtype','Novel in humans'],['Season 2 genome segments','Six human, two avian'],['Intermediate host','Pig, dual receptor types'],['Genome structure','Eight RNA segments'],['Pre-existing antibody, season 2','Undetectable'],['Season 2 outcome','Pandemic with multiple waves']],
 ask:'Which mechanism best explains the new strain in Season 2?',
 c:[
  ['Phenotypic mixing without genetic change', 'Phenotypic mixing does not create a stable new strain.'],
  ['Reassortment of segmented RNA genomes between two strains infecting the same cell', 'Correct. Influenza has a segmented negative-sense RNA genome (8 segments). When two strains infect the same cell (often in pigs, which have receptors for both human and avian viruses), whole segments can be exchanged (reassortment), creating a new HA or NA subtype: antigenic shift, which can cause pandemics. Antigenic drift is gradual point mutations in HA or NA from error-prone RNA polymerase, causing seasonal epidemics and requiring yearly vaccine updates.'],
  ['Integration of viral DNA into the host genome', 'Influenza does not integrate.'],
  ['Recombination within a single strand of DNA', 'Influenza is an RNA virus with segments.'],
  ['Transfer of plasmids between viruses', 'Plasmids are bacterial.'],
  ['Point mutations in the hemagglutinin gene', 'This is antigenic drift (Season 1).']
 ], a:1,
 k:'Influenza: drift = point mutations in HA/NA (seasonal epidemics); shift = reassortment of segmented genome (new subtype, pandemics; pigs as mixing vessels).'
},
{
 id:'rs73', s:'Respiratory', d:'Pathology',
 q:'A 64-year-old man who has smoked for 45 years has had swelling of his face, neck and arms for 3 weeks, worse when he bends over or lies down. He feels fullness in his head and has mild shortness of breath. Exam shows facial plethora, distended neck veins that do not collapse when he sits up, and dilated veins across his upper chest. Raising both arms above his head causes his face to turn red and congested. CT shows a large right paratracheal mass.',
 labs:[['Sodium','128 mEq/L'],['Biopsy','Small round blue cells with scant cytoplasm, crush artifact']],
 ask:'Which mechanism best explains his swelling?',
 c:[
  ['Tumor compression of the superior vena cava blocks venous return from the head and arms', 'Correct. Superior vena cava syndrome is obstruction of the SVC, usually by a lung tumor (often small cell carcinoma) or lymphoma, or by thrombosis from catheters. It causes swelling and cyanosis of the face, neck and arms, distended neck and chest wall veins (collateral flow), headache, and positive Pemberton sign. Severe cases can cause raised intracranial pressure or airway compromise. His low sodium suggests SIADH from small cell cancer.'],
  ['Allergic angioedema', 'This is sudden and not linked to a mass.'],
  ['Cardiac tamponade', 'Tamponade causes hypotension and muffled heart sounds.'],
  ['Compression of the inferior vena cava', 'This causes leg swelling.'],
  ['Lymphatic obstruction of the thoracic duct', 'This causes chylothorax.'],
  ['Right heart failure from pulmonary hypertension', 'This would cause leg edema and an enlarged liver.']
 ], a:0,
 k:'SVC syndrome: tumor (small cell lung cancer, lymphoma) or catheter thrombosis → facial/arm swelling, plethora, distended neck/chest veins, Pemberton sign.'
},
{
 id:'rs74', s:'Respiratory', d:'Physiology',
 q:'In a physiology study on an isolated perfused lung, investigators measure pulmonary vascular resistance while inflating the lung from residual volume to total lung capacity. They find that resistance is lowest at about functional residual capacity and higher at both extremes. They explain this using two types of pulmonary vessels.',
 ex:[{t:'line',title:'Pulmonary vascular resistance vs lung volume',x:{label:'Lung volume',min:0,max:100,step:20},y:{label:'Resistance (relative)',min:0,max:10},series:[{name:'Total PVR',pts:[[0,8],[20,5.5],[40,3.5],[50,3],[60,3.5],[80,5.5],[100,8.5]]},{name:'Extra-alveolar vessels',pts:[[0,7],[20,4.5],[40,2.5],[50,2],[60,1.6],[80,1.2],[100,1]],dash:true},{name:'Alveolar vessels',pts:[[0,1],[20,1],[40,1],[50,1],[60,1.9],[80,4.3],[100,7.5]],dash:true}]}],
 ask:'Why is pulmonary vascular resistance high at large lung volumes?',
 c:[
  ['Extra-alveolar vessels collapse at high volumes', 'Extra-alveolar vessels are pulled open at high volumes.'],
  ['Blood viscosity increases at high lung volumes', 'Viscosity does not change with lung volume.'],
  ['Alveolar capillaries are stretched and compressed by expanding alveoli', 'Correct. Alveolar vessels (capillaries in alveolar walls) are squeezed and lengthened as alveoli expand, so their resistance rises at high volumes. Extra-alveolar vessels (larger arteries and veins) are pulled open by radial traction at high volumes but narrow at low volumes, raising resistance there (along with hypoxic vasoconstriction). Total PVR is lowest near FRC.'],
  ['Surfactant is depleted at high lung volumes', 'Surfactant affects surface tension, not this pattern.'],
  ['Hypoxic vasoconstriction increases at high volumes', 'Hypoxic vasoconstriction is more relevant at low volumes.'],
  ['Pulmonary arterial pressure falls at high lung volumes', 'This does not explain increased resistance.']
 ], a:2,
 k:'PVR is lowest at FRC. High volume: alveolar vessels compressed. Low volume: extra-alveolar vessels narrow (less radial traction) + hypoxic vasoconstriction.'
},
{
 id:'rs75', s:'Respiratory', d:'Anatomy',
 q:'A 70-year-old woman presents with 4 days of fever to 38.7°C, a cough productive of yellow sputum and right-sided pleuritic chest pain. Examination with her seated shows that over the right anterior chest between the fourth and sixth ribs, in the region bounded medially by the right sternal border and laterally by the mid-axillary line, there are coarse inspiratory crackles, bronchial breath sounds, increased tactile fremitus, dullness to percussion and whispering pectoriloquy; immediately above this zone, over the right second and third interspaces anteriorly, breath sounds are vesicular and resonance is normal. Posteriorly, auscultation and percussion over both lung bases below the scapulae, where the lower lobes project, are entirely normal with vesicular breath sounds, normal fremitus and resonant percussion, and the left chest is normal throughout both front and back. The frontal chest radiograph shows an area of increased opacity in the right lower zone that obscures and blurs the right heart border so that the cardiac silhouette cannot be traced along its right margin, while the right hemidiaphragm remains sharply outlined throughout its length. The lateral radiograph shows a wedge-shaped opacity whose superior margin is formed by a sharply defined horizontal line running anteriorly from the hilum and whose inferior and posterior margin is formed by a second obliquely oriented line running from the hilum downward and forward to the anterior diaphragm, with normal aeration above the first line and behind the second.',
 labs:[['Temperature','38.7°C'],['Site of crackles','Right anterior chest, ribs 4–6'],['Posterior base examination','Normal'],['Tactile fremitus','Increased anteriorly on right'],['Frontal radiograph','Right heart border obscured'],['Right hemidiaphragm','Sharply outlined'],['Lateral radiograph','Opacity between horizontal and oblique fissures'],['Left chest','Normal'],['Percussion anteriorly on right','Dull'],['Whispering pectoriloquy','Present']],
 ask:'Which lobe is most likely involved?',
 c:[
  ['Azygos lobe', 'This is a normal variant in the right upper lobe.'],
  ['Lingula of the left upper lobe', 'The lingula blurs the left heart border.'],
  ['Right lower lobe', 'Right lower lobe disease is heard posteriorly and blurs the diaphragm.'],
  ['Right upper lobe', 'The upper lobe lies above the horizontal fissure.'],
  ['Right middle lobe', 'Correct. The right lung has three lobes separated by the horizontal (minor) fissure at the 4th rib anteriorly and the oblique (major) fissure. The right middle lobe lies anteriorly between these fissures and is best heard on the anterior chest; it borders the right heart, so pneumonia there blurs the right heart border (silhouette sign). The lower lobes are mainly heard posteriorly. The left lung has two lobes; the lingula borders the left heart.'],
  ['Left lower lobe', 'This is heard on the left posterior chest.']
 ], a:4,
 k:'Right lung: 3 lobes; horizontal fissure (4th rib anteriorly) and oblique fissure; middle lobe heard anteriorly, blurs right heart border. Lower lobes heard posteriorly. Lingula blurs left heart border.'
},
{
 id:'rs76', s:'Respiratory', d:'Microbiology',
 q:'A 4-month-old girl born at 34 weeks has had a runny nose for 3 days, followed by cough, fast breathing and poor feeding. It is January and her older brother in daycare has a cold. Her temperature is 38.0°C, respiratory rate is 64/min and oxygen saturation is 91% on room air. Exam shows nasal flaring, intercostal retractions, diffuse wheezes and fine crackles. Chest x-ray shows hyperinflation with patchy atelectasis.',
 ask:'Which feature of the most likely virus explains how it spreads between cells in the airway?',
 c:[
  ['It produces a toxin that ADP-ribosylates Gi', 'This is pertussis toxin.'],
  ['It integrates into the host genome', 'RSV does not integrate.'],
  ['Its F (fusion) glycoprotein causes infected cells to fuse into multinucleated syncytia', 'Correct. Respiratory syncytial virus (a paramyxovirus/pneumovirus, enveloped negative-sense RNA) is the most common cause of bronchiolitis in infants, peaking in winter. Its F protein fuses cell membranes, forming syncytia and spreading cell to cell. Infection of small airways causes mucus plugging, wheezing and hypoxia. Prevention for infants: nirsevimab or palivizumab (monoclonal antibodies against F protein) and maternal vaccination. Treatment is mainly supportive.'],
  ['Its hemagglutinin and neuraminidase mediate release from cells', 'These are influenza proteins.'],
  ['Its capsid resists acid and spreads by the fecal-oral route', 'This describes enteroviruses.'],
  ['It stays latent in sensory ganglia', 'This describes herpesviruses.']
 ], a:2,
 k:'RSV: paramyxovirus, F protein → syncytia; infant bronchiolitis in winter; prevention with nirsevimab/palivizumab (anti-F) or maternal vaccine; supportive care.'
},
{
 id:'rs77', s:'Respiratory', d:'Pathology',
 q:'A 38-year-old woman who has never smoked has had recurrent pneumonia in the same area of her right lung and a cough with occasional blood-streaked sputum for a year. Bronchoscopy shows a smooth, round, pink-red polypoid mass blocking the right middle lobe bronchus. It bleeds easily when touched. She has no flushing or diarrhea.',
 ex:[{t:'table',title:'Resection pathology',head:['Feature','Finding'],rows:[['Pattern','Nests and cords of uniform cells'],['Nuclei','Salt-and-pepper chromatin, few mitoses'],['Stains','Chromogranin and synaptophysin positive'],['Lymph nodes','Negative']]}],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is small cell carcinoma, which is strongly linked to smoking and very aggressive', 'Small cell cancer has high mitotic activity and occurs in smokers.'],
  ['It is a hamartoma with popcorn calcification', 'Hamartomas are peripheral, made of cartilage and fat.'],
  ['It usually causes carcinoid syndrome', 'Carcinoid syndrome is uncommon without metastases.'],
  ['It is adenocarcinoma in situ', 'This is peripheral and does not stain for neuroendocrine markers.'],
  ['It is squamous cell carcinoma with keratin pearls', 'Histology shows neuroendocrine features.'],
  ['It is a low-grade neuroendocrine tumor, unrelated to smoking, that often causes airway obstruction', 'Correct. Bronchial carcinoid tumors are low-grade neuroendocrine tumors arising from Kulchitsky cells. They occur in younger adults, are not linked to smoking, often grow in central airways causing obstruction (recurrent pneumonia, atelectasis) and hemoptysis. Histology: uniform nests with salt-and-pepper chromatin, chromogranin/synaptophysin positive. Carcinoid syndrome is rare unless metastatic. Surgical resection is usually curative.']
 ], a:5,
 k:'Bronchial carcinoid: low-grade neuroendocrine (Kulchitsky), young nonsmokers, central polypoid mass → obstruction, hemoptysis; chromogranin+; carcinoid syndrome rare; resection.'
},
{
 id:'rs78', s:'Respiratory', d:'Physiology',
 q:'Two patients have arterial blood gases drawn. Patient A is a 30-year-old woman who took a large amount of a sedative 2 hours ago and is breathing slowly. Patient B is a 68-year-old man with severe COPD and chronic CO2 retention who is at his usual baseline.',
 ex:[{t:'table',title:'Arterial blood gases',head:['Test','Patient A','Patient B'],rows:[['pH','7.20','7.35'],['PaCO2','70 mm Hg','70 mm Hg'],['HCO₃⁻','27 mEq/L','37 mEq/L']]}],
 ask:'Which statement best explains why Patient B\'s pH is closer to normal?',
 c:[
  ['Over days, the kidneys increase acid excretion and bicarbonate reabsorption', 'Correct. In acute respiratory acidosis, only cellular buffering acts: HCO₃⁻ rises about 1 mEq/L per 10 mm Hg rise in PaCO2 (Patient A: 24 + 3 = 27). In chronic respiratory acidosis, over 3–5 days the kidneys raise H+ excretion (ammonium) and HCO₃⁻ reabsorption, so HCO₃⁻ rises about 3.5–4 mEq/L per 10 mm Hg (Patient B: 24 + 3 × 4.3 ≈ 37). This brings pH closer to normal.'],
  ['Patient A\'s kidneys have already fully compensated', 'Renal compensation takes days.'],
  ['Hemoglobin buffering is greater in chronic disease', 'Cellular buffering is the same; renal compensation adds the difference.'],
  ['Patient B has a superimposed metabolic acidosis', 'His bicarbonate is appropriately high, not low.'],
  ['Patient B\'s lungs excrete bicarbonate', 'Lungs remove CO2, not bicarbonate.'],
  ['Patient B breathes faster to remove CO2', 'His PaCO2 is the same as Patient A\'s.']
 ], a:0,
 k:'Respiratory acidosis: acute ↑HCO₃⁻ ~1 per 10 mm Hg PaCO2 (cell buffers); chronic ~3.5–4 per 10 (renal compensation over 3–5 days).'
},
{
 id:'sk44', s:'Skin', d:'Immunology',
 q:'A 42-year-old man was started on carbamazepine 4 weeks ago after two unprovoked generalized seizures. He now presents with 5 days of fever to 38.9°C, malaise and a progressive rash. Examination shows a confluent morbilliform eruption involving the face, trunk and all four limbs covering about 80% of the body surface, with areas of follicular accentuation and early superficial desquamation on the abdomen, marked edema of the face especially periorbitally, and tender lymphadenopathy in the cervical, axillary and inguinal chains with nodes up to 2 cm. There are no bullae, no epidermal detachment with lateral pressure, and the conjunctival, oral and genital mucosae are entirely spared. The liver edge is palpable 3 cm below the costal margin and mildly tender. He takes no other new medications, has had no recent travel or sick contacts, and a throat swab for streptococcus is negative. Peripheral smear shows atypical lymphocytes. Carbamazepine is stopped. His neurologist asks which reaction this represents, why it began a month rather than days after exposure, which organs must be monitored over the coming weeks, and whether a related anticonvulsant could safely be substituted. His wife asks whether the rash means he can never take a seizure medicine again, and whether their son, who has epilepsy, is at risk of the same reaction.',
 labs:[['Temperature','38.9°C'],['White blood cells','16,800/mm³'],['Eosinophils','2,900/µL'],['Atypical lymphocytes','8% on smear'],['ALT','412 U/L'],['AST','366 U/L'],['Alkaline phosphatase','198 U/L'],['Creatinine','1.5 mg/dL'],['Urinalysis','Mild proteinuria, no casts'],['HHV-6 PCR','Detected in blood']],
 ask:'Which statement about this reaction is most accurate?',
 c:[
  ['It is Stevens-Johnson syndrome with epidermal detachment', 'SJS involves blisters, skin detachment and mucosal lesions.'],
  ['It is a delayed T cell-mediated drug reaction with eosinophilia and organ involvement, and it can involve reactivation of HHV-6', 'Correct. DRESS (drug reaction with eosinophilia and systemic symptoms) appears 2–8 weeks after starting a drug (anticonvulsants like carbamazepine and phenytoin, allopurinol, sulfonamides, vancomycin, minocycline). It causes fever, widespread rash, facial edema, lymphadenopathy, eosinophilia, atypical lymphocytes and organ injury (liver most often, also kidney, lung, heart). It is a type IV hypersensitivity, often with HHV-6 reactivation. Stop the drug and give systemic corticosteroids.'],
  ['It is an IgE-mediated reaction within minutes of a dose', 'DRESS develops weeks after starting the drug.'],
  ['It is a fixed drug eruption that recurs at the same site', 'Fixed drug eruptions are localized.'],
  ['It is serum sickness from immune complexes', 'Serum sickness has low complement and joint pains without marked eosinophilia and hepatitis.'],
  ['It is acute generalized exanthematous pustulosis', 'AGEP causes many small sterile pustules within days.']
 ], a:1,
 k:'DRESS: 2–8 weeks after drug (anticonvulsants, allopurinol, sulfonamides); fever, rash, facial edema, eosinophilia, atypical lymphocytes, hepatitis; type IV, HHV-6; stop drug, steroids.'
},
{
 id:'sk45', s:'Skin', d:'Pathology',
 q:'A 32-year-old woman at 24 weeks of gestation comes to clinic because of brown patches on her face that have appeared over the past 3 months and continue to darken. They are not itchy, painful or scaly, and she has noticed that they become more obvious after weekends spent gardening and fade slightly in winter. She had fainter, similar patches in her twenties while taking a combined oral contraceptive, which resolved about a year after she stopped it. She has Fitzpatrick type IV skin. Examination shows symmetric, irregularly bordered, light to dark brown macular patches with a reticulated edge over both malar prominences, the forehead above the eyebrows and the upper cutaneous lip, sparing the philtrum; there is no erythema, scale, atrophy or follicular accentuation, and the neck and chest are unaffected. Examination with a Wood lamp accentuates the border of the patches on the cheeks and forehead. She uses no fragranced products on her face and takes only a prenatal vitamin; thyroid function is normal. She asks whether the patches will disappear after delivery, whether sunscreen will help, and whether the bleaching cream her cousin used is safe to use now. She also asks whether the darkening means anything is wrong with the baby, and whether she should stop gardening altogether for the rest of the pregnancy.',
 labs:[['Gestational age','24 weeks'],['Distribution','Malar, centrofacial, upper lip'],['Scale or atrophy','Absent'],['Wood lamp','Accentuates pigment border'],['TSH','1.9 µU/mL'],['Prior oral contraceptive use','Similar patches, resolved'],['Skin type','Fitzpatrick IV'],['Sun exposure','Worsens pigment'],['Pruritus','Absent'],['Topical products','Prenatal vitamin only']],
 ask:'Which statement best explains her skin changes?',
 c:[
  ['A malignant proliferation of melanocytes', 'Melanoma is asymmetric with irregular borders.'],
  ['Deposition of iron in the skin', 'Hemochromatosis causes generalized bronze skin.'],
  ['Increased ACTH stimulating melanocortin receptors', 'This happens in Addison disease, with generalized darkening.'],
  ['Estrogen, progesterone and UV light increase melanin production by melanocytes in sun-exposed facial skin', 'Correct. Melasma ("mask of pregnancy") is acquired symmetric hyperpigmentation of the face linked to pregnancy, oral contraceptives and UV exposure, more common in women with darker skin. Hormones and UV stimulate melanocytes to make more melanin (epidermal pattern accentuated by Wood lamp). It often fades after pregnancy. Treatment: strict sun protection, then hydroquinone, retinoids or azelaic acid after pregnancy.'],
  ['Malassezia yeast infection of the stratum corneum', 'Tinea versicolor causes scaly patches on the trunk.'],
  ['Autoimmune destruction of melanocytes', 'This is vitiligo, causing depigmentation.']
 ], a:3,
 k:'Melasma: symmetric facial hyperpigmentation with pregnancy, OCPs, UV; ↑melanin production; sun protection, hydroquinone after pregnancy.'
},
{
 id:'sk46', s:'Skin', d:'Microbiology',
 q:'A 10-month-old girl is brought to clinic for a rash. Four days ago she developed a fever that reached 40.1°C and persisted for 3 days; during that time she was irritable and fed less but remained alert between fevers, with no cough, coryza, conjunctivitis, vomiting or diarrhea. On the second day of fever she had a generalized tonic-clonic seizure lasting 90 seconds at home, after which she returned to her baseline within 20 minutes; she was evaluated in an emergency department, where examination, a complete blood count, urinalysis and a chest radiograph were unremarkable, and she was discharged. Yesterday the fever abruptly resolved, and within hours a rash appeared on the trunk and spread to the neck and proximal arms. Examination today shows a well-appearing, playful infant feeding normally, with numerous 2- to 3-mm blanching rose-pink macules and papules over the trunk, neck and upper arms, sparing the face, palms and soles, with occasional pale halos around individual lesions. There is no desquamation, no conjunctival injection, no mucosal change, no lymphadenopathy beyond small occipital nodes and no hepatosplenomegaly. Her mother asks whether the rash is infectious, whether the seizure will recur or cause harm, and whether this could have been measles.',
 labs:[['Peak temperature','40.1°C for 3 days'],['Rash onset','As fever defervesced'],['Rash distribution','Trunk, neck, proximal arms'],['Palms and soles','Spared'],['White blood cells','6,200/mm³ with relative lymphocytosis'],['Seizure','Generalized, 90 seconds, full recovery'],['Mucosal findings','None'],['Conjunctivae','Clear'],['Occipital nodes','Small, nontender'],['Current appearance','Well and playful']],
 ask:'Which statement about the cause of this illness is most accurate?',
 c:[
  ['It is caused by group A strep producing an erythrogenic toxin', 'Scarlet fever causes a sandpaper rash with sore throat.'],
  ['It is caused by parvovirus B19, which infects red cell precursors', 'Parvovirus causes slapped cheeks and a lacy rash.'],
  ['It is caused by rubella, with postauricular lymph nodes', 'Rubella rash starts on the face with mild fever.'],
  ['It is caused by measles virus, with a rash starting on the face', 'Measles rash starts on the face during fever.'],
  ['It is caused by varicella-zoster virus', 'Chickenpox causes vesicles in different stages.'],
  ['It is caused by human herpesvirus 6, which stays latent in T cells', 'Correct. Roseola infantum (exanthem subitum, sixth disease) is caused by HHV-6 (sometimes HHV-7) in children 6 months to 2 years. High fever for 3–5 days is followed, as the fever breaks, by a pink maculopapular rash on the trunk. Febrile seizures can occur. HHV-6 infects CD4+ T cells and stays latent. It is self-limited.']
 ], a:5,
 k:'Roseola: HHV-6 (or 7), 6–24 months; high fever 3–5 days then rash on trunk as fever breaks; febrile seizures; latent in T cells.'
},
{
 id:'sk47', s:'Skin', d:'Pathology',
 q:'A 54-year-old man with alcohol-related cirrhosis is examined. On his upper chest and face there are several small red lesions with a central red dot and thin radiating vessels; pressing the center makes the whole lesion blanch, and it refills from the center outward. He also has red palms and enlarged breasts. On his trunk there are also many small, bright red, dome-shaped papules that have slowly increased in number since his 30s; his healthy brother has the same papules.',
 ask:'Which mechanism best explains the lesions with radiating vessels?',
 c:[
  ['HHV-8 infection of endothelial cells', 'This is Kaposi sarcoma.'],
  ['Low platelet count causing petechiae', 'Petechiae do not blanch and have no radiating vessels.'],
  ['Benign capillary proliferation that increases with age', 'This describes cherry angiomas, the dome-shaped papules.'],
  ['High estrogen levels from reduced hepatic breakdown cause arteriolar dilation', 'Correct. Spider angiomas (spider telangiectasias) are a central arteriole with radiating small vessels that blanch with central pressure. They are linked to high estrogen (cirrhosis, pregnancy, oral contraceptives) because the damaged liver metabolizes less estrogen; other signs include palmar erythema, gynecomastia and testicular atrophy. Cherry angiomas are benign capillary proliferations that increase with age, are common and are not linked to liver disease.'],
  ['Infection with Bartonella causing vascular proliferation', 'This is bacillary angiomatosis in immunosuppressed people.'],
  ['Germline mutations in ENG or ACVRL1', 'This causes hereditary hemorrhagic telangiectasia.']
 ], a:3,
 k:'Spider angiomas: central arteriole + radiating vessels, blanch; ↑estrogen (cirrhosis, pregnancy). Cherry angiomas: benign capillary papules increasing with age.'
},
{
 id:'sk48', s:'Skin', d:'Histology',
 q:'A 16-year-old boy with comedonal and inflammatory acne of the face, chest and upper back that began at puberty is the subject of a histology teaching session on skin appendages. Biopsies of normal skin from three sites are reviewed. In facial skin, multilobular glands are attached by a short duct to the upper part of each hair follicle; their peripheral cells are small and basophilic, while cells toward the center enlarge and fill with lipid droplets, lose their nuclei and disintegrate entirely, so that the whole cell contributes its contents to the secretion emptying into the follicular canal. These glands are largest and most numerous on the face, scalp, chest and upper back, and immunostaining shows abundant androgen receptor and 5-alpha-reductase in their cells. In skin from the palm, coiled tubular glands in the deep dermis open by a spiral duct directly onto the surface through a pore independent of any follicle, their cells releasing watery secretion without loss of cytoplasm. In axillary skin, larger coiled glands lined by cuboidal cells open into the follicle above the sebaceous duct and release their product by pinching off apical cytoplasm. The students are asked which gland type accounts for the lesions in this patient and how its mode of secretion differs from the others.',
 labs:[['Facial gland structure','Multilobular, attached to follicle'],['Facial gland secretion','Whole cells disintegrate'],['Androgen receptor staining','Abundant in facial glands'],['Distribution','Face, scalp, chest, upper back'],['Palmar gland','Coiled, opens directly onto skin'],['Palmar secretion','Watery, cytoplasm preserved'],['Axillary gland','Opens into follicle above sebaceous duct'],['Axillary secretion','Apical cytoplasm pinched off'],['Acne lesion site','Pilosebaceous unit'],['Onset','Puberty']],
 ask:'Which statement about the glands attached to hair follicles is most accurate?',
 c:[
  ['They are innervated by sympathetic adrenergic fibers that stimulate sebum release', 'Sebum production is controlled mainly by hormones.'],
  ['They secrete by exocytosis without cell loss', 'This is merocrine secretion.'],
  ['They shrink under the influence of androgens', 'Androgens enlarge them.'],
  ['They are apocrine glands found mainly on the face', 'Apocrine glands are in the axillae, groin and areola.'],
  ['They are sebaceous glands that secrete by holocrine secretion and enlarge in response to androgens', 'Correct. Sebaceous glands are attached to hair follicles (pilosebaceous unit) and secrete sebum by holocrine secretion (whole cells disintegrate). Androgens at puberty enlarge them and raise sebum output, contributing to acne along with follicular hyperkeratinization, Cutibacterium acnes and inflammation. Eccrine sweat glands (merocrine) open directly onto the skin and are innervated by sympathetic cholinergic fibers. Apocrine glands in the axillae and groin open into follicles and become active at puberty.'],
  ['They are eccrine glands that secrete sweat by merocrine secretion', 'Eccrine glands open directly onto the skin surface.']
 ], a:4,
 k:'Sebaceous glands: attached to follicles, holocrine, androgen-driven (acne). Eccrine: merocrine, open onto skin, sympathetic cholinergic. Apocrine: axilla/groin, into follicles.'
},
{
 id:'sk49', s:'Skin', d:'Biochemistry',
 q:'A 52-year-old man with hepatitis C and heavy alcohol use has fragile skin on the backs of his hands that blisters and erodes after minor trauma or sun exposure, healing with scars and small white cysts. He also has increased hair growth on his cheeks and temples. His urine looks reddish-brown and fluoresces pink-orange under a Wood lamp. He has no abdominal pain or neurologic symptoms.',
 labs:[['Urine uroporphyrin','Markedly high'],['Urine porphobilinogen','Normal'],['Ferritin','980 ng/mL'],['ALT','88 U/L']],
 ask:'Deficiency of which enzyme best explains this condition?',
 c:[
  ['Uroporphyrinogen decarboxylase', 'Correct. Porphyria cutanea tarda, the most common porphyria, results from reduced hepatic uroporphyrinogen decarboxylase activity (inherited or acquired). Triggers include alcohol, hepatitis C, HIV, iron overload and estrogens. Uroporphyrins build up and cause photosensitive blistering on sun-exposed skin, milia, scarring, hypertrichosis and tea-colored urine, without the abdominal pain or neuropathy of acute porphyrias. Treat with phlebotomy, low-dose hydroxychloroquine and avoiding triggers.'],
  ['Ferrochelatase', 'This causes erythropoietic protoporphyria with painful photosensitivity without blisters.'],
  ['ALA synthase', 'Deficiency causes sideroblastic anemia.'],
  ['Porphobilinogen deaminase', 'Acute intermittent porphyria causes abdominal pain and neuropsychiatric symptoms, not skin blisters.'],
  ['δ-aminolevulinic acid dehydratase', 'This is inhibited by lead.'],
  ['Heme oxygenase', 'This breaks down heme and is not a porphyria enzyme.']
 ], a:0,
 k:'Porphyria cutanea tarda: ↓uroporphyrinogen decarboxylase; alcohol, HCV, iron, estrogen triggers; photosensitive blisters, milia, hypertrichosis, tea urine; phlebotomy, hydroxychloroquine.'
}
);

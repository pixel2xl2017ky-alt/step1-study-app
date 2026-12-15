// Question bank, batch 01. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc14', s:'Biochem & genetics', d:'Biochemistry',
 q:'A research group studies a newly isolated thermophilic bacterium. They synthesize a temperature-sensitive mutant strain and grow it at 30°C, where it divides normally. When the culture is shifted to 42°C, DNA synthesis continues but slows markedly within one generation. Electron microscopy of replicating chromosomes from the shifted culture shows normal replication bubbles and long continuous leading strands. The lagging strands, however, contain many short fragments of about 1,000–2,000 nucleotides that never join together. Labeling with radioactive thymidine shows that these fragments are made at a normal rate and that each fragment is fully extended up to the 5′ end of the next fragment downstream. Treatment of the isolated fragments with an alkali that hydrolyzes RNA does not change their length, showing that the RNA primers have already been removed and replaced with DNA. Purified DNA polymerase I, helicase, primase and single-stranded binding protein from the mutant all show normal activity at 42°C in test-tube assays. Adding a purified enzyme from wild-type cells to extracts of the mutant at 42°C restores the formation of long, continuous lagging strands. This enzyme uses NAD+ as an energy source in bacteria (ATP in human cells) and forms a phosphodiester bond between a 3′-hydroxyl group and an adjacent 5′-phosphate.',
 ask:'The temperature-sensitive mutation most likely affects which enzyme?',
 c:[
  ['DNA polymerase I', 'Pol I removes primers (5′→3′ exonuclease) and fills the gap. The primers are already gone and replaced, and purified Pol I tested normal.'],
  ['DNA gyrase (topoisomerase II)', 'Gyrase relieves supercoils ahead of the fork. Its loss stalls fork movement rather than leaving unjoined fragments.'],
  ['Telomerase', 'Bacteria have circular chromosomes and no telomerase. In eukaryotes it extends chromosome ends, not Okazaki fragments.'],
  ['Helicase', 'Helicase unwinds the double helix. Bubbles form normally and it tested normal.'],
  ['Primase', 'Primase lays down RNA primers. Fragments are being made at a normal rate, so priming works.'],
  ['DNA ligase', 'Correct. Ligase seals the nick between adjacent Okazaki fragments after the primers are replaced, using NAD+ in bacteria and ATP in eukaryotes. Without it the lagging strand stays in pieces.'],
  ['DNA polymerase III', 'Pol III extends primers and makes both strands. Leading strands and fragments are full length, so it works.']
 ], a:5,
 k:'DNA ligase joins Okazaki fragments on the lagging strand by forming the final phosphodiester bond after DNA polymerase I (or RNase H and Pol δ in eukaryotes) replaces the RNA primers.'
},
{
 id:'bc15', s:'Biochem & genetics', d:'Genetics',
 q:'A public health team in an isolated mountain town of 40,000 people is planning a newborn screening program. Phenylketonuria is an autosomal recessive disorder, and records from the regional children\'s hospital over the past 20 years show that about 1 in 10,000 children born in the town have classic phenylketonuria. The population has had little migration in or out for several generations, marriages are random with respect to this trait, and people with the disease now reproduce at nearly normal rates because of dietary treatment. There is no evidence of new mutations or selection for or against carriers. The team wants to estimate how many residents are healthy carriers so it can plan genetic counseling services. A team member proposes that because the disease is so rare, carriers must be rare as well, perhaps 1 in 5,000. Another member points out that the town meets the assumptions of a standard population genetics model. A third member adds that newborn screening will detect affected infants but not carriers, so the carrier estimate must come from a calculation. The town has about 450 births each year. Counseling would be offered to couples who are both carriers, and the team needs a rough number of such couples to plan staff time. The team agrees to use that model to calculate the expected carrier frequency, then compare it with the result of a small sample of carrier testing that is planned next year.',
 ask:'Approximately what proportion of the town\'s residents are expected to be heterozygous carriers?',
 c:[
  ['1 in 1,000', 'This does not follow from the Hardy-Weinberg equations for a disease frequency of 1 in 10,000.'],
  ['1 in 5,000', 'This doubles the disease frequency. Carriers are far more common than affected people for recessive diseases.'],
  ['1 in 100', 'This is q, the frequency of the disease allele, not the carrier frequency (2pq).'],
  ['1 in 50', 'Correct. q² = 1/10,000, so q = 1/100 and p ≈ 1. Carrier frequency 2pq ≈ 2 × 1/100 = 1/50.'],
  ['1 in 200', 'This halves the allele frequency instead of doubling it.'],
  ['1 in 20', 'This would require an allele frequency of about 1 in 40, which would give a disease frequency near 1 in 1,600.'],
  ['1 in 10,000', 'This is the frequency of affected homozygotes (q²).']
 ], a:3,
 k:'Hardy-Weinberg: for an autosomal recessive disease with frequency q², the allele frequency is q and the carrier frequency is about 2q when the disease is rare.'
},
{
 id:'bc16', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 41-year-old woman comes to the clinic for genetic counseling. She was diagnosed with endometrial adenocarcinoma at age 39 and treated with hysterectomy. Her mother was diagnosed with cancer of the ascending colon at age 46, and her maternal uncle had a cancer of the renal pelvis at age 52. Her maternal grandfather died of "stomach cancer" in his 50s, and a maternal cousin had a colon polyp removed at 35. The family is of mixed European ancestry, and there is no consanguinity. She has had no colonoscopy. She takes no medications. She had regular Pap tests, all normal, and has never had genetic testing. She does not smoke and drinks one glass of wine weekly. She exercises three times a week and eats a varied diet. Her body mass index is 23 kg/m². Her father and his relatives have had no cancer. She has two teenage children. Physical examination shows a healed lower midline incision and is otherwise normal. Pathology review of her tumor and her mother\'s colon tumor is requested. Immunohistochemistry on both tumors shows loss of staining for two proteins that normally form a complex in the nucleus, and polymerase chain reaction shows that short tandem repeat sequences in the tumor DNA vary in length compared with her normal tissue. She asks what normally goes wrong in the cells of people in her family.',
 ask:'The normal function of the proteins missing from these tumors is best described as which of the following?',
 c:[
  ['Adding repeats to the ends of chromosomes', 'Telomerase. Repeat length change here is within microsatellites, not at telomeres.'],
  ['Removing deaminated or oxidized single bases using a glycosylase', 'Base excision repair. Defects (for example MUTYH) cause a recessive polyposis syndrome.'],
  ['Excising bulky pyrimidine dimers caused by ultraviolet light', 'Nucleotide excision repair. Its loss causes xeroderma pigmentosum, with skin cancers, not this tumor pattern.'],
  ['Halting the cell cycle at G1 after DNA damage', 'This is a role of p53 (Li-Fraumeni syndrome), not of the missing complex.'],
  ['Joining broken DNA ends directly without a template', 'Nonhomologous end joining. Defects cause immunodeficiency and radiation sensitivity.'],
  ['Repairing double-strand breaks using the sister chromatid as a template', 'Homologous recombination (BRCA1, BRCA2), linked to breast and ovarian cancer.'],
  ['Recognizing and removing base mispairs and small insertion-deletion loops left after DNA replication', 'Correct. Mismatch repair proteins (MLH1, MSH2, MSH6, PMS2) fix replication errors. Loss causes microsatellite instability and Lynch syndrome.']
 ], a:6,
 k:'Lynch syndrome: germline mismatch repair defects (MLH1, MSH2, MSH6, PMS2) cause microsatellite instability and early colon, endometrial, ovarian, stomach and upper urinary tract cancers.'
},
{
 id:'bc17', s:'Biochem & genetics', d:'Genetics',
 q:'A 28-year-old man is referred for evaluation after his 55-year-old father was diagnosed with a hereditary condition. Over many years his father developed hundreds of benign tumors along the colon and had a colectomy, and genetic testing found a pathogenic variant in a tumor suppressor gene. The patient feels well and has no symptoms. His paternal grandmother died at 70 without a colon cancer diagnosis, but genetic testing of her stored tissue sample shows that she carried the same variant. His paternal aunt, who also carries the variant, has had normal colonoscopies through age 50. The genetic counselor explains that the variant is inherited in an autosomal dominant pattern. The patient is confused because two of his relatives carry the variant but have no disease. He asks whether the variant could have "skipped" them and whether he should be tested. A pedigree is drawn showing the carriers without disease as unaffected symbols marked with a carrier dot.',
 ex:[{t:'pedigree',title:'Family pedigree',people:[{id:'g1',g:1,x:1,sex:'m'},{id:'g2',g:1,x:2,sex:'f',c:true,d:true},{id:'f',g:2,x:1,sex:'m',a:true},{id:'m',g:2,x:2,sex:'f'},{id:'au',g:2,x:4,sex:'f',c:true},{id:'p',g:3,x:1,sex:'m',p:true},{id:'s',g:3,x:2,sex:'f'}],couples:[{m:'g1',f:'g2',kids:['f','au']},{m:'f',f:'m',kids:['p','s']}]}],
 ask:'Which genetic principle best explains why the grandmother and aunt carry the variant but have no disease?',
 c:[
  ['Locus heterogeneity', 'Different genes causing the same disease. All relatives here share one variant.'],
  ['Variable expressivity', 'Expressivity describes differing severity among affected people. Here the carriers show no disease at all.'],
  ['Anticipation', 'Anticipation means earlier, more severe disease in later generations, usually from repeat expansion.'],
  ['Genomic imprinting', 'Imprinting makes expression depend on the parent of origin. The father inherited it from his mother and is affected, and the aunt inherited it the same way.'],
  ['Incomplete penetrance', 'Correct. Penetrance is the proportion of people with a genotype who show the phenotype. Some carriers never develop disease.'],
  ['Pleiotropy', 'One gene affecting several organ systems; it does not explain absent disease.'],
  ['Germline mosaicism', 'Mosaicism in a parent explains affected children of unaffected parents without a variant in blood. Here the carriers have the variant.']
 ], a:4,
 k:'Incomplete penetrance: some people with a disease-causing genotype never show the phenotype, so autosomal dominant diseases can appear to skip a generation. Testing at-risk relatives still matters.'
},
{
 id:'bc18', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 52-year-old man undergoes colonoscopy because of iron deficiency anemia. He has had no change in bowel habits. He has a history of hypertension. His parents are not related and neither had colon polyps, though his older brother had "a few dozen" polyps removed at age 48. The colonoscopy shows 37 adenomatous polyps scattered through the colon. Germline testing does not find a variant in APC. Further testing finds two different loss-of-function variants, one on each copy, in a gene that encodes a DNA glycosylase. Researchers who study this enzyme explain that reactive oxygen species often oxidize guanine in DNA to 8-oxoguanine. During replication, DNA polymerase frequently places adenine opposite 8-oxoguanine. The enzyme encoded by this gene normally recognizes the adenine in this mispair and removes it, leaving a site that other enzymes then process. He takes lisinopril and has no other medical problems. Physical examination is normal apart from pale conjunctivae. Hemoglobin is 10.4 g/dL with a mean corpuscular volume of 74 fL and ferritin of 8 ng/mL. His brother was later found to carry the same two variants, and their two children each carry only one. Tumors from patients like this one show an excess of a characteristic mutation in APC and KRAS.',
 ask:'Without this repair, which mutation would be expected to accumulate in the tumor DNA?',
 c:[
  ['Thymine dimers', 'These are made by ultraviolet light and fixed by nucleotide excision repair.'],
  ['Insertion and deletion in microsatellites', 'This is the signature of mismatch repair loss (Lynch syndrome).'],
  ['G:C to T:A transversions', 'Correct. Uncorrected 8-oxoG:A pairs lead to G:C→T:A transversions. MUTYH-associated polyposis is autosomal recessive base excision repair failure.'],
  ['Large deletions of the whole APC gene', 'The base excision defect causes single base changes, not whole-gene deletions.'],
  ['Expansion of trinucleotide repeats', 'Repeat expansion causes diseases such as Huntington disease, not polyposis.'],
  ['C:G to T:A transitions at CpG sites', 'This follows deamination of 5-methylcytosine to thymine, a different lesion.'],
  ['Double-strand breaks with chromosome translocations', 'These result from failed homologous recombination or end joining.']
 ], a:2,
 k:'Base excision repair uses glycosylases to remove damaged or mispaired bases. MUTYH loss lets oxidized guanine pair with adenine, causing G:C→T:A transversions and recessive adenomatous polyposis.'
},
{
 id:'bc19', s:'Biochem & genetics', d:'Genetics',
 q:'A 9-year-old girl is brought to the clinic by her mother, who was recently diagnosed with neurofibromatosis type 1 after she developed a large plexiform neurofibroma of the thigh that required surgery. The mother has more than 20 café-au-lait macules, axillary freckling and many cutaneous neurofibromas. She also has a learning disability. The girl\'s 13-year-old brother has 7 café-au-lait macules and Lisch nodules but no neurofibromas and is a strong student. The girl has 8 café-au-lait macules larger than 5 mm, inguinal freckling and an optic pathway glioma found on MRI after an abnormal eye examination. All three carry the same pathogenic NF1 variant. The mother asks why the disease looks so different in each of them when they all share the same gene change, and whether her daughter will develop a large tumor like hers. The father has no café-au-lait macules and a normal examination.',
 ask:'The different findings among these three family members best illustrate which concept?',
 c:[
  ['Variable expressivity', 'Correct. All three carriers are affected (full penetrance) but the type and severity of features differ.'],
  ['Mosaicism', 'Mosaic (segmental) NF1 affects one body region. These relatives have generalized disease.'],
  ['Locus heterogeneity', 'The family shares one variant in one gene.'],
  ['Codominance', 'Codominance means both alleles are fully expressed, as in ABO blood groups.'],
  ['Allelic heterogeneity', 'This is different variants in one gene causing disease. These relatives share the same variant.'],
  ['Anticipation', 'The mother has the most severe disease, and NF1 is not a repeat-expansion disorder.'],
  ['Incomplete penetrance', 'Penetrance concerns whether disease appears at all. All three show disease.']
 ], a:0,
 k:'Variable expressivity means people with the same genotype show the trait with different severity or features, as in NF1. It differs from incomplete penetrance, where some carriers show no trait.'
},
{
 id:'bc20', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 34-year-old man is brought to the emergency department 14 hours after eating wild mushrooms he picked in a forest. About 8 hours after the meal he developed severe watery diarrhea, abdominal cramps and vomiting. These improved after IV fluids at an urgent care center, but he now feels weak and has dark urine. His wife, who ate a smaller portion, has milder symptoms. He has no other medical problems and takes no medications. Temperature is 37.1°C, pulse is 108/min and blood pressure is 104/66 mm Hg. He has dry mucous membranes and mild right upper quadrant tenderness. He is alert and oriented, without asterixis. The abdomen is soft with normal bowel sounds. Laboratory studies are shown. A toxicologist explains that the toxin in this mushroom is taken up by hepatocytes and binds tightly to an enzyme in the nucleus, so the cells stop making messenger RNA and soon cannot make the proteins they need to survive.',
 labs:[['Sodium','134 mEq/L'],['Potassium','3.4 mEq/L'],['Creatinine','1.6 mg/dL'],['Glucose','62 mg/dL'],['Total bilirubin','2.1 mg/dL'],['AST','1,840 U/L'],['ALT','2,210 U/L'],['Alkaline phosphatase','118 U/L'],['INR','2.3'],['Acetaminophen level','Undetectable']],
 ask:'Which enzyme is most directly inhibited by the toxin?',
 c:[
  ['Reverse transcriptase', 'An RNA-dependent DNA polymerase found in retroviruses and telomerase.'],
  ['RNA polymerase II', 'Correct. α-Amanitin from Amanita phalloides inhibits RNA polymerase II, which makes mRNA, causing hepatocyte necrosis.'],
  ['DNA topoisomerase I', 'Irinotecan and topotecan target this; it is a DNA replication and transcription helper.'],
  ['RNA polymerase III', 'Pol III makes tRNA and 5S rRNA and is inhibited only at very high toxin levels.'],
  ['Peptidyl transferase', 'This ribosomal activity is a translation step, not mRNA synthesis.'],
  ['Bacterial RNA polymerase', 'Rifampin inhibits the bacterial enzyme; it is not the target in human cells.'],
  ['RNA polymerase I', 'Pol I makes most ribosomal RNA in the nucleolus and is relatively resistant to α-amanitin.']
 ], a:1,
 k:'α-Amanitin (death cap mushroom) inhibits eukaryotic RNA polymerase II, blocking mRNA synthesis and causing delayed liver failure after early gastroenteritis.'
},
{
 id:'bc21', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 26-year-old woman comes to the clinic because of joint pain and fatigue for 3 months. She has pain and stiffness in her hands and knees, a rash on her cheeks after sun exposure, and painless sores on the roof of her mouth. She has lost 3 kg. Her medical history is otherwise unremarkable, and she takes no medications. Temperature is 37.6°C. There is an erythematous rash over the malar area that spares the nasolabial folds, and two shallow ulcers on the hard palate. Several metacarpophalangeal joints are tender and swollen. Laboratory studies are shown. Antinuclear antibody is positive at a titer of 1:640, and further testing finds antibodies against small nuclear ribonucleoproteins that contain a set of proteins called Sm proteins. In healthy cells, these particles assemble with small nuclear RNAs in the nucleus to process newly made transcripts.',
 labs:[['Hemoglobin','10.8 g/dL'],['Leukocyte count','3,100/mm³'],['Lymphocytes','600/mm³'],['Platelet count','118,000/mm³'],['ESR','48 mm/h'],['Creatinine','0.9 mg/dL'],['C3','62 mg/dL (low)'],['C4','8 mg/dL (low)'],['Urine protein','2+'],['Urine red cells','8/hpf']],
 ask:'In healthy cells, the target of these antibodies is needed for which step?',
 c:[
  ['Adding the 5′ 7-methylguanosine cap', 'Capping is done by capping enzymes, not snRNPs.'],
  ['Unwinding DNA during replication', 'Helicase does this. Antibodies to DNA (anti-dsDNA) are a different SLE antibody.'],
  ['Exporting histone mRNA from the nucleus', 'Not the role of Sm-containing snRNPs.'],
  ['Removal of introns from pre-mRNA', 'Correct. snRNPs form the spliceosome, which removes introns. Anti-Smith antibodies are highly specific for SLE.'],
  ['Transcription initiation at the TATA box', 'This needs TFIID and other general transcription factors.'],
  ['Attaching amino acids to tRNA', 'Aminoacyl-tRNA synthetases do this in the cytoplasm.'],
  ['Adding the poly-A tail', 'Poly-A polymerase adds the tail after cleavage downstream of AAUAAA.']
 ], a:3,
 k:'snRNPs (with Sm proteins) form the spliceosome that removes introns from pre-mRNA. Anti-Smith antibodies are very specific for SLE; anti-U1 RNP suggests mixed connective tissue disease.'
},
{
 id:'bs19', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A county health department wants to know how common asthma is among middle school students and whether it is related to living near a major highway. In March, trained staff visit 14 schools and give a questionnaire to every student present that day. The questionnaire asks whether a doctor has ever diagnosed asthma, whether the student used an inhaler in the past 12 months, and the student\'s home address. Addresses are mapped to measure distance from the nearest highway. Of 4,200 students who answer, 520 report current asthma. Among students who live within 300 meters of a highway, 18% report current asthma, compared with 11% of those who live farther away. The report states that living near a highway "causes" asthma. A reviewer notes that the data were all collected at one time and that families of children with asthma might have moved away from or toward highways after the diagnosis for reasons such as cost of housing. The reviewer suggests describing the study design correctly in the report.',
 ask:'Which statement best describes this study and what it can show?',
 c:[
  ['A case series of children with asthma', 'Case series describe affected people without a comparison group.'],
  ['A case-control study that compares exposure in children with and without asthma', 'Case-control studies sample by outcome status. Here all students were sampled regardless of asthma.'],
  ['A cross-sectional study that measures prevalence and an association at one time, but cannot show that exposure came before disease', 'Correct. Exposure and outcome are measured at the same time, so temporality is unclear. It yields prevalence, not incidence.'],
  ['An ecological study that compares asthma rates between counties', 'Ecological studies use group-level data. Here data were collected from individual students.'],
  ['A cross-sectional study that proves living near a highway causes asthma', 'Cross-sectional designs cannot establish that exposure came first, so causation cannot be claimed.'],
  ['A randomized trial of highway exposure', 'Exposure was not assigned by investigators.'],
  ['A cohort study that measures the incidence of asthma by exposure', 'Cohorts follow people over time from exposure to new outcomes. No one was followed here.']
 ], a:2,
 k:'Cross-sectional studies measure exposure and disease at one point in time. They estimate prevalence and associations but cannot establish temporality or causation.'
},
{
 id:'bs20', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Researchers enroll 10,000 adults aged 40–60 years who have no history of liver disease. At enrollment, each participant reports how many sugar-sweetened beverages they drink per day. Participants are then followed for 8 years with yearly liver ultrasound and blood tests to identify new cases of nonalcoholic fatty liver disease. Results are shown below. Participants who developed alcohol use disorder during follow-up were excluded, and 4% of participants in each group were lost to follow-up at similar rates.',
 ex:[{t:'table',title:'New fatty liver disease over 8 years',head:['Beverages per day at enrollment','Participants','Developed fatty liver disease','No fatty liver disease'],rows:[['2 or more','2,000','400','1,600'],['Fewer than 2','8,000','640','7,360']]}],
 ask:'What is the relative risk of fatty liver disease for people who drink 2 or more beverages a day compared with those who drink fewer?',
 c:[
  ['8.3', 'This is the number needed to harm (1/0.12), not the relative risk.'],
  ['0.4', 'This inverts the ratio (unexposed/exposed).'],
  ['2.9', 'This is the odds ratio: (400 × 7,360)/(1,600 × 640) ≈ 2.9. A cohort study reports relative risk.'],
  ['0.20', 'This is only the risk in the exposed group.'],
  ['1.6', 'This divides cases (640/400) instead of risks.'],
  ['2.5', 'Correct. Risk in exposed = 400/2,000 = 0.20; unexposed = 640/8,000 = 0.08. RR = 0.20/0.08 = 2.5.'],
  ['0.12', 'This is the absolute risk difference (0.20 − 0.08), the attributable risk.']
 ], a:5,
 k:'In a prospective cohort, relative risk = incidence in exposed ÷ incidence in unexposed: [a/(a+b)] ÷ [c/(c+d)].'
},
{
 id:'bs21', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'In 2025, investigators at a large health system want to know whether working night shifts raises the risk of type 2 diabetes among nurses. They use employment records kept since 2008, which list each nurse\'s shift schedule every year. They identify 6,000 nurses who were employed in 2010 and had no diabetes at that time. Nurses who worked night shifts for at least 3 years between 2008 and 2010 are classified as exposed, and those who worked only day shifts are classified as unexposed. The investigators then search the electronic health record from 2010 through 2024 for new diagnoses of diabetes, defined by hemoglobin A1c of 6.5% or more or a prescription for a diabetes drug. They also record body mass index, family history and physical activity from yearly occupational health visits to adjust for confounding. Over the 14 years, 9% of exposed nurses and 6% of unexposed nurses developed diabetes. No nurse was contacted during the study, and all data already existed when the study began. A reviewer asks the authors to name the design in the title of their paper.',
 ask:'Which study design was used?',
 c:[
  ['Nested case-control study', 'This would select diabetes cases and matched controls from within the cohort.'],
  ['Randomized controlled trial', 'Shift schedules were not assigned by investigators.'],
  ['Prospective cohort study', 'A prospective cohort enrolls people now and follows them into the future.'],
  ['Case-control study', 'Case-control studies start with people who have or do not have the outcome and look back at exposure.'],
  ['Cross-sectional study', 'Exposure and outcome were measured at different times, with follow-up over 14 years.'],
  ['Ecological study', 'Individual-level exposure and outcome data were used.'],
  ['Retrospective (historical) cohort study', 'Correct. People were grouped by past exposure and followed forward in existing records to new outcomes, all after the events occurred.']
 ], a:6,
 k:'A retrospective cohort study identifies exposure from past records and then tracks outcomes that have already happened. Like a prospective cohort, it reports incidence and relative risk.'
},
{
 id:'bs22', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A pharmaceutical company tests a new drug for chronic low back pain. Adults with back pain for more than 3 months are randomly assigned to the new drug or to an identical-appearing capsule containing an inactive substance. Pain is measured on a 0–10 scale at 12 weeks. Patients, the physicians who rate pain and the statisticians who analyze the data all do not know who received which capsule. Midway through the trial, the safety monitoring board notes that 30% of patients taking the new drug report dry mouth, compared with 4% of those receiving the inactive capsule. Several investigators say that they can now guess which patients are taking the active drug. At the end of the trial, pain scores drop by 2.8 points with the drug and 1.9 points with the inactive capsule. A reviewer worries that knowledge of the treatment group may have changed how patients described their pain and how physicians rated it.',
 ask:'Which type of bias is blinding intended to prevent in this trial?',
 c:[
  ['Observer (measurement) and response bias arising from knowledge of the assigned treatment', 'Correct. Blinding keeps patients\' reports and assessors\' ratings from being influenced by knowing the group, which matters most for subjective outcomes such as pain.'],
  ['Confounding by baseline differences', 'Randomization balances known and unknown confounders.'],
  ['Lead-time bias', 'This affects screening studies, where earlier detection lengthens apparent survival.'],
  ['Publication bias', 'This arises when negative studies go unpublished.'],
  ['Attrition bias', 'This results from unequal loss to follow-up, which blinding does not prevent.'],
  ['Selection bias at enrollment', 'Random assignment with allocation concealment prevents selection bias. Blinding acts after assignment.'],
  ['Recall bias', 'This occurs when people with an outcome remember past exposures differently, mainly in case-control studies.']
 ], a:0,
 k:'Blinding prevents observer and participant (response) bias by hiding group assignment; side effects that reveal assignment can unblind a trial. Randomization, not blinding, prevents selection bias and confounding.'
},
{
 id:'bs23', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A research team wants to compare two inhaled drugs for preventing exercise-induced bronchoconstriction in teenagers. Only 24 eligible participants are available. In the first 2 weeks, each participant is randomly assigned to inhale drug A or drug B before a standardized treadmill test, and the fall in FEV1 after exercise is measured. Participants then use no study drug for 1 week. In the next 2 weeks, each participant receives the other drug and repeats the treadmill test. The order of drugs is randomized, and neither the participants nor the technicians know which drug is given. The analysis compares each participant\'s response to drug A with the same participant\'s response to drug B. A reviewer comments that the design is efficient because each participant serves as their own control, but asks the authors to justify the 1-week break.',
 ex:[{t:'line',title:'Mean fall in FEV1 after exercise',x:{label:'Study week',min:0,max:5,step:1},y:{label:'Fall in FEV1 (%)',min:0,max:25,step:5},series:[{name:'Group 1 (A then B)',pts:[[1,8],[2,8],[4,15],[5,15]],dots:true},{name:'Group 2 (B then A)',pts:[[1,16],[2,16],[4,9],[5,9]],dots:true,dash:true}]}],
 ask:'The 1-week break between treatments is mainly intended to reduce which problem?',
 c:[
  ['Selection bias from nonrandom enrollment', 'Randomizing the order addresses allocation; the washout addresses lingering drug effects.'],
  ['Carryover effects from the first drug into the second period', 'Correct. A washout period lets the first treatment\'s effect wear off before the crossover, so the second measurement reflects only the second drug.'],
  ['Regression to the mean', 'A washout does not address extreme baseline values moving toward the average.'],
  ['Confounding by differences between participants', 'Using each person as their own control already removes stable between-person confounders.'],
  ['Loss of statistical power from small sample size', 'Crossover designs increase power, but the washout itself does not.'],
  ['Unblinding by side effects', 'Blinding, not the washout, protects against this.'],
  ['Recall bias', 'The outcome is measured objectively during the study, not recalled.']
 ], a:1,
 k:'In a crossover trial each participant receives every treatment in random order. A washout period between treatments limits carryover effects. Crossover designs need fewer participants but suit only stable chronic conditions.'
},
{
 id:'bs24', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'An analyst collects data from 40 countries on the average daily salt intake per person, taken from national food sales, and the rate of death from stroke per 100,000 people. Countries with higher average salt intake have higher stroke death rates, with a correlation coefficient of 0.72. A newspaper headline states, "People who eat more salt are more likely to die of a stroke." A physician reading the article notes that the analyst had no information about how much salt any individual person ate, whether those who ate the most salt were the ones who had strokes, or about other national differences such as smoking rates, access to blood pressure treatment and average age of the population. The physician writes a letter to the editor about the limitation of drawing individual conclusions from this type of study.',
 ex:[{t:'line',title:'Salt intake and stroke deaths in 40 countries (each dot is one country, selected points shown)',x:{label:'Average salt intake (g/day)',min:4,max:14,step:2},y:{label:'Stroke deaths per 100,000',min:20,max:140,step:20},series:[{name:'Countries',pts:[[5,34],[6,48],[7,52],[8,70],[9,66],[10,88],[11,96],[12,110],[13,124]],dots:true}]}],
 ask:'Concluding that individuals who eat more salt have higher stroke risk from these data is an example of which error?',
 c:[
  ['Recall bias', 'No individuals were asked about past exposure.'],
  ['Reverse causation', 'Strokes do not plausibly increase national salt sales; the problem is applying group data to individuals.'],
  ['Berkson bias', 'This is selection bias from using hospitalized patients.'],
  ['Lead-time bias', 'This applies to screening and survival time.'],
  ['Ecological fallacy', 'Correct. Associations seen between group averages may not hold for individuals within those groups.'],
  ['Type I error', 'A type I error is falsely rejecting a true null hypothesis; the error here is about the unit of analysis.'],
  ['Hawthorne effect', 'This occurs when people change behavior because they are observed.']
 ], a:4,
 k:'Ecological studies compare populations, not individuals. Applying population-level associations to individuals is the ecological fallacy. They are useful for generating hypotheses.'
},
{
 id:'bs25', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A team of researchers combines the results of 9 randomized trials that compared a vitamin D supplement with placebo for preventing fractures in adults older than 65 years. They searched three databases, contacted experts for unpublished trials, and extracted the relative risk of fracture from each study. The forest plot is shown. The pooled relative risk is 0.92 with a 95% confidence interval of 0.78 to 1.08. The I² statistic, which measures the percentage of variation across studies that is due to heterogeneity rather than chance, is 74%. Two trials that gave vitamin D with calcium to nursing home residents showed a clear benefit, while trials that gave vitamin D alone to people living at home showed none. The authors conclude that vitamin D prevents fractures in all older adults.',
 ex:[{t:'table',title:'Forest plot summary (relative risk of fracture, vitamin D vs placebo)',head:['Trial','Setting','Relative risk (95% CI)'],rows:[['1','Nursing home, with calcium','0.68 (0.55–0.84)'],['2','Nursing home, with calcium','0.72 (0.58–0.90)'],['3','Community','1.02 (0.86–1.21)'],['4','Community','1.08 (0.90–1.30)'],['5','Community','0.97 (0.80–1.18)'],['6','Community','1.10 (0.88–1.38)'],['7','Mixed','0.88 (0.70–1.10)'],['8','Community','1.04 (0.84–1.29)'],['9','Mixed','0.95 (0.75–1.20)'],['Pooled','','0.92 (0.78–1.08), I² = 74%']]}],
 ask:'Which statement best evaluates the authors\' conclusion?',
 c:[
  ['It is supported, because meta-analysis by design gives the most reliable answer', 'Pooling heterogeneous trials can hide real differences; combining does not fix poor comparability.'],
  ['It is supported, because the two nursing home trials prove the effect', 'Positive subgroups do not prove benefit in community-dwelling adults, where trials showed none.'],
  ['It is not supported, because the pooled result is not significant and high heterogeneity suggests the effect differs by setting or by calcium use', 'Correct. The pooled CI crosses 1, and I² of 74% means the trials are not estimating one common effect, so a single conclusion for all older adults is not justified.'],
  ['It is not supported, because 9 trials are too few to pool', 'Meta-analyses can pool a small number of trials; the problem here is inconsistency.'],
  ['It is not supported, because meta-analyses cannot include randomized trials', 'Meta-analyses commonly pool randomized trials.'],
  ['It is supported, because heterogeneity increases precision', 'Heterogeneity widens uncertainty and calls for subgroup or random-effects analysis.'],
  ['It is supported, because the pooled relative risk is below 1', 'A point estimate below 1 with a CI that includes 1 is not statistically significant.']
 ], a:2,
 k:'In a meta-analysis, a pooled CI that crosses 1 is not significant, and high heterogeneity (large I²) means the studies differ. Explore subgroups instead of drawing one overall conclusion.'
},
{
 id:'cv24', s:'Cardiovascular', d:'Pathology',
 q:'A 38-year-old woman who immigrated from rural Central America 10 years ago comes to the clinic because of worsening shortness of breath over 8 months. She can now walk only one block before stopping, and she wakes at night coughing and short of breath. Last week she coughed up streaks of blood. She has had several episodes of palpitations lasting hours. As a child she had a long illness with fever, swollen painful knees and ankles that moved from joint to joint, and was in bed for weeks, but she does not know the diagnosis. She takes no medications. She has two children; during her last pregnancy 4 years ago she was admitted for "fluid in the lungs." Temperature is 36.9°C, pulse is 112/min and irregularly irregular, respirations are 22/min and blood pressure is 106/70 mm Hg. She has flushed cheeks. Auscultation at the apex with the bell in the left lateral position shows a loud first heart sound, an opening snap shortly after the second heart sound, and a low-pitched rumbling diastolic murmur. Crackles are heard at both lung bases. An ECG shows atrial fibrillation. Echocardiography shows thickened mitral leaflets with fused commissures and a "hockey stick" appearance of the anterior leaflet, and an enlarged left atrium.',
 ex:[{t:'ecg',rhythm:'afib',rate:112,lead:'II'}],
 labs:[['Hemoglobin','12.1 g/dL'],['Leukocyte count','7,400/mm³'],['ESR','14 mm/h'],['BNP','620 pg/mL'],['Creatinine','0.8 mg/dL'],['TSH','1.9 µU/mL'],['Mitral valve area','1.1 cm² (normal 4–6)'],['Left atrial diameter','5.4 cm'],['Pulmonary artery systolic pressure','54 mm Hg']],
 ask:'Which process caused this patient\'s valve disease?',
 c:[
  ['Dystrophic calcification of a normal valve with aging', 'This causes aortic stenosis in older adults, not commissural fusion of the mitral valve in a young woman.'],
  ['Annular dilation from left ventricular enlargement', 'This causes functional mitral regurgitation, not stenosis with an opening snap.'],
  ['Myxomatous degeneration of the valve leaflets', 'This causes mitral valve prolapse with a midsystolic click and late systolic murmur.'],
  ['Antibodies against streptococcal M protein that cross-react with cardiac proteins, followed by healing with fibrosis', 'Correct. Rheumatic heart disease follows group A streptococcal pharyngitis through molecular mimicry. Repeated inflammation scars the mitral valve, causing commissural fusion and stenosis.'],
  ['Congenital bicuspid valve', 'Bicuspid aortic valves cause aortic stenosis.'],
  ['Infiltration of the valve by amyloid', 'Amyloid causes restrictive cardiomyopathy.'],
  ['Direct bacterial infection of the valve', 'Endocarditis causes vegetations and regurgitation with fever, not years of progressive stenosis.']
 ], a:3,
 k:'Rheumatic heart disease (after group A strep, via molecular mimicry) is the main cause of mitral stenosis: opening snap, diastolic rumble, left atrial enlargement, atrial fibrillation and pulmonary congestion that worsens in pregnancy.'
},
{
 id:'cv25', s:'Cardiovascular', d:'Physiology',
 q:'A second-year medical student is studying the cardiac cycle using a diagram that records several events at the same time in a healthy 22-year-old volunteer. The diagram shows left ventricular pressure, aortic pressure, left atrial pressure, left ventricular volume, an ECG and a phonocardiogram. The student marks five points on the diagram: point 1 at the peak of the R wave; point 2 where the left ventricular pressure first exceeds aortic pressure; point 3 where the left ventricular pressure falls below aortic pressure; point 4 where left ventricular pressure falls below left atrial pressure; and point 5 at the peak of the a wave in the left atrial tracing. The instructor asks the student to identify the period during which all four valves are closed and the ventricular volume stays constant while pressure rises steeply.',
 ex:[{t:'line',title:'Left heart pressures during one cardiac cycle',x:{label:'Time (ms)',min:0,max:800,step:100},y:{label:'Pressure (mm Hg)',min:0,max:130,step:20},series:[{name:'Left ventricle',pts:[[0,8],[50,10],[100,80],[200,120],[300,100],[350,60],[400,10],[500,5],[700,7],[800,8]]},{name:'Aorta',pts:[[0,80],[100,80],[200,118],[300,98],[340,95],[400,90],[600,84],[800,80]],dash:true},{name:'Left atrium',pts:[[0,10],[60,8],[200,6],[330,14],[400,12],[500,6],[720,11],[800,10]]}],marks:[{x:60,y:12,label:'1'},{x:100,y:84,label:'2'},{x:340,y:62,label:'3'},{x:420,y:14,label:'4'},{x:720,y:16,label:'5'}]}],
 ask:'Which interval represents isovolumetric contraction?',
 c:[
  ['Between point 3 and point 4', 'This is isovolumetric relaxation, after aortic valve closure (S2) and before mitral opening.'],
  ['Between point 2 and point 3', 'This is ventricular ejection, when the aortic valve is open.'],
  ['Between point 5 and point 1', 'Late diastole after atrial contraction, with the mitral valve still open.'],
  ['At point 5 only', 'The a wave is atrial contraction, which tops off ventricular filling.'],
  ['Between point 1 and point 2: from mitral valve closure to aortic valve opening', 'Correct. After the mitral valve closes (S1) and before the aortic valve opens, the ventricle contracts with all valves closed, so pressure rises with no change in volume.'],
  ['Between point 4 and point 5', 'This is rapid and slow ventricular filling with the mitral valve open.'],
  ['Between point 1 and point 3', 'This includes both isovolumetric contraction and ejection.']
 ], a:4,
 k:'Isovolumetric contraction runs from mitral valve closure (S1) to aortic valve opening; isovolumetric relaxation runs from aortic valve closure (S2) to mitral valve opening. Both have all valves closed.'
},
{
 id:'cv26', s:'Cardiovascular', d:'Biochemistry',
 q:'Investigators studying early atherosclerosis culture human monocyte-derived macrophages with low-density lipoprotein (LDL) under two conditions. In condition 1, native LDL is added. In condition 2, LDL is first incubated with copper ions to generate reactive oxygen species before it is added. After 48 hours, macrophages in condition 1 contain little lipid, and the uptake of LDL falls over time as the cells\' cholesterol content rises. Macrophages in condition 2 become swollen with cytoplasmic lipid droplets, and uptake continues even after intracellular cholesterol is very high. The cells in condition 2 look like the cells seen in fatty streaks taken from the aortas of young adults who died in accidents. Adding an antibody that blocks one class of cell-surface receptor prevents lipid accumulation in condition 2 but has no effect in condition 1.',
 ex:[{t:'bar',title:'Macrophage cholesteryl ester after 48 hours',cats:['Native LDL','Oxidized LDL','Oxidized LDL + blocking antibody'],series:[{name:'Cholesteryl ester (µg/mg cell protein)',vals:[12,148,18]}],y:{label:'µg/mg protein',min:0,max:160,step:40}}],
 ask:'Which receptor most likely mediates lipid accumulation in condition 2?',
 c:[
  ['Mannose-6-phosphate receptor', 'This sorts lysosomal enzymes in the Golgi.'],
  ['Toll-like receptor 4', 'TLR4 recognizes endotoxin and signals inflammation; it is not the main uptake route for oxidized LDL.'],
  ['Insulin receptor', 'A tyrosine kinase receptor not involved in LDL uptake.'],
  ['LDL receptor-related protein binding ApoE on remnants', 'This clears chylomicron remnants and IDL in the liver.'],
  ['HDL receptor SR-B1', 'SR-B1 takes up cholesteryl ester from HDL in the liver and adrenal glands.'],
  ['Scavenger receptor (for example CD36 or SR-A), which is not downregulated by cellular cholesterol', 'Correct. Oxidized LDL is taken up by scavenger receptors that lack feedback inhibition, so macrophages fill with cholesterol and become foam cells.'],
  ['LDL receptor (ApoB-100 receptor)', 'LDL receptors are downregulated when cell cholesterol rises (SREBP pathway), which is why native LDL uptake falls.']
 ], a:5,
 k:'Oxidized LDL enters macrophages through unregulated scavenger receptors, creating foam cells, the hallmark of fatty streaks, the earliest lesion of atherosclerosis.'
},
{
 id:'cv27', s:'Cardiovascular', d:'Anatomy',
 q:'A 61-year-old man is brought to the emergency department 90 minutes after the onset of crushing chest pain with nausea and sweating. He has hypertension, type 2 diabetes and a 40-pack-year smoking history. Pulse is 48/min and blood pressure is 92/58 mm Hg. He is pale and diaphoretic. Jugular venous pressure is 12 cm H2O with clear lungs, and a right-sided ECG shows ST elevation in V4R. He received aspirin and heparin in the ambulance; nitroglycerin was withheld. An ECG shows ST elevation in leads II, III and aVF, ST depression in V1–V3 and a prolonged PR interval. Emergency coronary angiography shows complete occlusion of a large artery that runs in the coronary sulcus between the right atrium and right ventricle, then gives off the artery in the posterior interventricular groove. The left circumflex artery is small and ends at the left border of the heart. The cardiologist comments that this patient has the most common pattern of coronary circulation.',
 ex:[{t:'ecg',rhythm:'stemi',rate:48,lead:'III'}],
 labs:[['Troponin I','4.8 ng/mL (normal under 0.04)'],['Potassium','4.2 mEq/L'],['Glucose','212 mg/dL'],['Creatinine','1.1 mg/dL'],['Hemoglobin','14.6 g/dL']],
 ask:'Which statement about this patient\'s coronary anatomy is most accurate?',
 c:[
  ['The artery runs in the anterior interventricular groove', 'That is the LAD.'],
  ['The occluded artery is the left main coronary artery', 'Left main occlusion causes massive anterior and lateral infarction, often with shock and widespread ST changes.'],
  ['The posterior descending artery supplies the anterolateral papillary muscle', 'The anterolateral papillary muscle has dual supply from LAD and circumflex. The PDA supplies the posteromedial papillary muscle.'],
  ['He is left dominant, so the posterior descending artery arises from the circumflex', 'In left dominance the circumflex is large and gives off the PDA. Here the circumflex is small.'],
  ['Dominance is defined by which artery supplies the sinoatrial node', 'The SA nodal artery comes from the RCA in most people, but dominance refers to the PDA.'],
  ['The left anterior descending artery supplies the inferior wall', 'The LAD supplies the anterior wall and anterior two-thirds of the septum.'],
  ['He is right dominant, so the posterior descending artery and the AV nodal artery arise from the right coronary artery', 'Correct. Dominance is defined by which artery supplies the posterior descending artery. About 80–85% of people are right dominant; the AV nodal branch usually comes from the RCA, explaining his heart block.']
 ], a:6,
 k:'Coronary dominance is determined by the artery that gives off the posterior descending artery: right dominance (about 85%) from the RCA. Inferior MI with bradycardia suggests RCA occlusion affecting the AV nodal artery.'
},
{
 id:'cv28', s:'Cardiovascular', d:'Pathology',
 q:'A 9-year-old boy is brought to the clinic because of fever and joint pain for 6 days. The pain started in his right knee, which became red and swollen for 2 days, then moved to his left ankle and then his right wrist. He had a sore throat about 3 weeks ago that was not evaluated. He has no rash now, but his mother noticed pink rings on his trunk that came and went. He takes ibuprofen, which helps the pain greatly. Temperature is 38.4°C, pulse is 128/min and blood pressure is 102/62 mm Hg. The right wrist is warm, swollen and tender. A soft blowing holosystolic murmur is heard at the apex that radiates to the axilla. There are firm, painless nodules over the extensor surfaces of the elbows. Laboratory studies are shown. An ECG shows a PR interval of 0.24 seconds with sinus tachycardia. Echocardiography shows mild mitral regurgitation with normal leaflet structure and normal ventricular function. He is admitted and started on high-dose aspirin, and penicillin is given to eradicate any remaining streptococci. A biopsy is not performed, but the pediatric cardiologist describes the expected microscopic findings in the heart.',
 labs:[['Hemoglobin','11.6 g/dL'],['Leukocyte count','13,800/mm³'],['ESR','88 mm/h'],['C-reactive protein','11.2 mg/dL'],['Antistreptolysin O','820 Todd units (high)'],['Anti-DNase B','Elevated'],['Throat culture','No group A streptococci'],['Troponin I','0.06 ng/mL']],
 ask:'Which microscopic finding would most likely be seen in this patient\'s myocardium?',
 c:[
  ['Foci of fibrinoid necrosis surrounded by lymphocytes, plasma cells and large macrophages with slender wavy chromatin', 'Correct. Aschoff bodies with Anitschkow cells ("caterpillar" cells) are characteristic of acute rheumatic carditis, which can affect all three layers of the heart.'],
  ['Noncaseating granulomas with giant cells', 'This is cardiac sarcoidosis.'],
  ['Amyloid deposits between myocytes with apple-green birefringence', 'This causes restrictive cardiomyopathy in older adults.'],
  ['Lymphocytic infiltrate with myocyte necrosis and no granulomas', 'This is typical of viral (for example coxsackie B) myocarditis.'],
  ['Eosinophilic infiltrates without necrosis', 'This suggests hypersensitivity myocarditis from drugs.'],
  ['Neutrophil infiltrates with coagulative necrosis and contraction bands', 'This is acute myocardial infarction or reperfusion injury.'],
  ['Myocyte disarray with interstitial fibrosis', 'This is hypertrophic cardiomyopathy.']
 ], a:0,
 k:'Acute rheumatic fever (Jones criteria: carditis, migratory polyarthritis, subcutaneous nodules, erythema marginatum, chorea) shows Aschoff bodies with Anitschkow cells in the heart; mitral regurgitation is the usual acute valve lesion.'
},
{
 id:'cv29', s:'Cardiovascular', d:'Physiology',
 q:'A 67-year-old man is admitted to the cardiac care unit 3 days after an inferior myocardial infarction because of sudden severe shortness of breath. He had been recovering well and walking in the hallway the day before. He now sits upright, breathing rapidly, and is coughing up pink frothy sputum. Pulse is 118/min, respirations are 30/min and blood pressure is 96/60 mm Hg. Oxygen saturation is 86% on room air. There are crackles over both lung fields. A new loud holosystolic murmur is heard best at the apex and radiates to the left axilla. A pulmonary artery catheter shows large v waves in the pulmonary capillary wedge pressure tracing. Echocardiography shows a flail posterior mitral leaflet with a torn chord attached to a ruptured posteromedial papillary muscle, severe regurgitation, and a hyperdynamic left ventricle of normal size. The intensivist sketches a left ventricular pressure-volume loop comparing his ventricle before and after the rupture to explain the findings to the team.',
 ex:[{t:'line',title:'Left ventricular pressure-volume loops',x:{label:'Left ventricular volume (mL)',min:40,max:200,step:20},y:{label:'Pressure (mm Hg)',min:0,max:140,step:20},series:[{name:'Before rupture',pts:[[130,8],[130,80],[120,118],[70,110],[60,80],[60,6],[130,8]]},{name:'After rupture',pts:[[160,22],[150,40],[120,96],[80,92],[55,60],[55,10],[160,22]],dash:true}]}],
 labs:[['Troponin I','12.4 ng/mL (peak 18 on day 1)'],['Hemoglobin','13.2 g/dL'],['Lactate','3.6 mmol/L'],['Pulmonary capillary wedge pressure','28 mm Hg with v waves to 52 mm Hg'],['Cardiac index','1.9 L/min/m²'],['Arterial pH','7.31']],
 ask:'Which change best explains the shape of the new pressure-volume loop?',
 c:[
  ['The ventricle cannot relax, so diastolic pressure rises while volume stays small', 'This is diastolic dysfunction (for example HCM or restrictive disease), which shifts the filling curve up and left.'],
  ['Blood leaves the ventricle backward into the left atrium during systole, so there is no true isovolumetric contraction and forward stroke volume falls', 'Correct. In acute mitral regurgitation the ventricle ejects into the low-pressure atrium as soon as it contracts, losing the vertical isovolumetric limb. Total stroke volume rises but forward output falls, and preload increases.'],
  ['The aortic valve leaks in diastole, so there is no isovolumetric relaxation', 'This is aortic regurgitation, which removes the isovolumetric relaxation limb and greatly increases end-diastolic volume over time.'],
  ['A ventricular septal defect shunts blood into the right ventricle only in diastole', 'A post-MI septal rupture shunts mostly in systole, and the murmur is loudest at the left sternal border with a step-up in oxygen saturation.'],
  ['Mitral stenosis limits filling, so end-diastolic volume falls', 'Stenosis reduces filling and makes the loop smaller, not wider.'],
  ['Increased afterload makes the loop taller and narrower', 'Aortic stenosis or hypertension raises systolic pressure. Here peak systolic pressure fell.'],
  ['Contractility rises, shifting the end-systolic pressure-volume line to the left', 'Positive inotropy makes the loop wider with a smaller end-systolic volume, without losing the isovolumetric limb.']
 ], a:1,
 k:'Mitral regurgitation removes true isovolumetric contraction (blood leaks to the atrium as soon as the ventricle contracts), increases preload and lowers forward stroke volume. Papillary muscle rupture occurs 2–7 days after MI, often posteromedial (single PDA supply).'
},
{
 id:'cv30', s:'Cardiovascular', d:'Pharmacology',
 q:'A 58-year-old man comes to the emergency department because of chest pressure and lightheadedness that began 45 minutes ago while he was at home. He has stable angina, hypertension and hyperlipidemia. He takes aspirin, metoprolol, atorvastatin and lisinopril, and uses sublingual nitroglycerin about twice a month for chest pain on exertion. Tonight he took one nitroglycerin tablet, felt dizzy and nearly fainted, and his wife called an ambulance. On questioning, he admits that 4 hours ago, before a date with his wife, he took a medication that a friend gave him for erectile dysfunction. Pulse is 116/min and blood pressure is 74/40 mm Hg. He is pale and sweaty but alert. The lungs are clear and the heart sounds are normal. An ECG shows sinus tachycardia without ST elevation. He is placed supine with his legs raised and given IV fluids, and his blood pressure slowly improves. The physician explains to the patient that both drugs act on the same second messenger in vascular smooth muscle.',
 labs:[['Troponin I','Under 0.01 ng/mL'],['Hemoglobin','14.8 g/dL'],['Potassium','4.1 mEq/L'],['Glucose','104 mg/dL'],['Creatinine','1.0 mg/dL']],
 ask:'Which mechanism best explains the severe hypotension?',
 c:[
  ['The other drug blocks α1-adrenergic receptors', 'α-blockers can add to hypotension with PDE-5 inhibitors, but the key nitrate interaction is through cGMP.'],
  ['Nitroglycerin raises cAMP by activating adenylyl cyclase', 'Nitrates work through cGMP. Agents such as milrinone raise cAMP by blocking PDE-3.'],
  ['Nitric oxide raises cGMP by activating guanylyl cyclase, and the other drug blocks cGMP breakdown by phosphodiesterase-5', 'Correct. Nitrates donate NO, which activates soluble guanylyl cyclase. PDE-5 inhibitors (sildenafil, tadalafil) block cGMP degradation, so together they cause profound vasodilation.'],
  ['The other drug inhibits angiotensin-converting enzyme', 'He already takes an ACE inhibitor; PDE-5 inhibitors do not act on ACE.'],
  ['Metoprolol blocked the reflex tachycardia, causing the hypotension', 'He is tachycardic, and β-blockade alone does not explain the sudden drop after nitroglycerin.'],
  ['Nitroglycerin is converted to cyanide, which causes vasodilation', 'Cyanide toxicity is a concern with nitroprusside infusions, not sublingual nitroglycerin.'],
  ['Both drugs block L-type calcium channels in vascular smooth muscle', 'Calcium channel blockers act there; neither nitrates nor PDE-5 inhibitors do.']
 ], a:2,
 k:'Nitrates (NO → guanylyl cyclase → cGMP) and PDE-5 inhibitors (block cGMP breakdown) together cause dangerous hypotension; avoid nitrates within 24–48 hours of a PDE-5 inhibitor.'
},
{
 id:'cv31', s:'Cardiovascular', d:'Pathology',
 q:'A 49-year-old man comes to the clinic because of increasing shortness of breath and swelling of his legs over 4 months. He now becomes breathless walking across a room and sleeps in a recliner. He has had no chest pain. He has drunk about 12 beers a day for 20 years and was hospitalized twice for alcohol withdrawal. He does not use other drugs. He has no family history of heart disease. Temperature is 36.8°C, pulse is 104/min and blood pressure is 108/74 mm Hg. Jugular venous pressure is 14 cm H2O. There are bibasilar crackles, a laterally displaced point of maximal impulse, an S3 gallop, and a soft holosystolic murmur at the apex. There is 2+ pitting edema to the knees. Chest x-ray shows an enlarged globular cardiac silhouette and pulmonary vascular congestion. Echocardiography shows all four chambers dilated, diffusely reduced wall motion and an ejection fraction of 25%. Coronary angiography shows no significant coronary artery disease. He is counseled that stopping alcohol could improve his heart function.',
 labs:[['Hemoglobin','12.4 g/dL'],['Mean corpuscular volume','104 fL'],['Platelet count','128,000/mm³'],['AST','88 U/L'],['ALT','41 U/L'],['γ-Glutamyltransferase','210 U/L'],['Albumin','3.4 g/dL'],['BNP','1,240 pg/mL'],['TSH','2.2 µU/mL'],['Ferritin','180 ng/mL']],
 ask:'Which description best fits the type of heart disease in this patient?',
 c:[
  ['High-output heart failure from thiamine deficiency', 'Wet beriberi causes high output with warm extremities and vasodilation; this patient has low output and a very low ejection fraction. Thiamine deficiency can coexist and should be treated.'],
  ['Takotsubo cardiomyopathy', 'This is a transient apical ballooning after stress, not a 4-month progressive illness.'],
  ['Ischemic cardiomyopathy from multivessel coronary disease', 'Angiography found no significant coronary artery disease.'],
  ['Constrictive pericarditis', 'Constriction has normal ventricular size and function with a pericardial knock.'],
  ['Hypertrophic cardiomyopathy with asymmetric septal thickening', 'HCM shows a thick septum, small cavity and preserved or high ejection fraction.'],
  ['Dilated cardiomyopathy with eccentric hypertrophy and systolic dysfunction', 'Correct. Chronic alcohol use is a toxic cause of dilated cardiomyopathy: sarcomeres added in series, enlarged chambers, low ejection fraction and functional mitral regurgitation. It may improve with abstinence.'],
  ['Restrictive cardiomyopathy with impaired filling', 'Restrictive disease has nondilated ventricles, enlarged atria and diastolic dysfunction.']
 ], a:5,
 k:'Dilated cardiomyopathy: all chambers enlarged, eccentric hypertrophy, systolic dysfunction and S3. Causes include alcohol, doxorubicin, viral myocarditis, peripartum state, genetic (titin) variants, Chagas disease and hemochromatosis.'
},
{
 id:'cv32', s:'Cardiovascular', d:'Physiology',
 q:'A 72-year-old woman with long-standing poorly controlled hypertension is evaluated in a research study of ventricular mechanics. She takes amlodipine and hydrochlorothiazide inconsistently. Her blood pressure in the clinic is 186/98 mm Hg. Echocardiography shows concentric left ventricular hypertrophy with a normal ejection fraction. Investigators use a conductance catheter to record left ventricular pressure-volume loops at baseline and after giving IV phenylephrine to acutely raise systemic vascular resistance, with heart rate and contractility held constant. Preload is held constant by controlling volume. They compare the baseline loop with the loop recorded at peak phenylephrine effect. The patient has no symptoms during the study, and phenylephrine is stopped after 10 minutes. The investigators ask the students in the laboratory to predict the change in the loop.',
 labs:[['Baseline aortic pressure','150/84 mm Hg'],['Phenylephrine aortic pressure','190/104 mm Hg'],['Heart rate','72/min in both'],['End-diastolic volume','120 mL in both'],['Left ventricular wall thickness','1.4 cm (normal under 1.1)']],
 ask:'Compared with baseline, the loop at peak phenylephrine effect most likely shows which change?',
 c:[
  ['Higher aortic valve opening pressure, smaller stroke volume and larger end-systolic volume', 'Correct. Higher afterload means the ventricle must reach a higher pressure before ejecting, so it ejects less and more blood stays behind at end-systole. The loop becomes taller and narrower.'],
  ['Loss of the isovolumetric contraction limb', 'This occurs in mitral regurgitation.'],
  ['Larger stroke volume with a smaller end-systolic volume', 'This occurs with increased contractility or reduced afterload.'],
  ['A steeper end-systolic pressure-volume relationship', 'The slope reflects contractility, which was held constant.'],
  ['Greater end-diastolic volume with the same end-systolic volume', 'This is increased preload, which widens the loop to the right.'],
  ['No change, because stroke volume depends only on preload', 'Stroke volume depends on preload, afterload and contractility.'],
  ['Higher diastolic filling pressures at every volume', 'This reflects reduced compliance (diastolic dysfunction), not an acute afterload change.']
 ], a:0,
 k:'Raising afterload makes the pressure-volume loop taller and narrower: higher ejection pressure, lower stroke volume and higher end-systolic volume. Chronic pressure overload causes concentric hypertrophy.'
},
{
 id:'cv33', s:'Cardiovascular', d:'Microbiology',
 q:'A 31-year-old woman is brought to the emergency department because of high fever, shaking chills and shortness of breath for 3 days. She injects heroin daily and often reuses needles. She has had no recent dental work. Temperature is 39.9°C, pulse is 128/min, respirations are 28/min and blood pressure is 96/54 mm Hg. She has track marks on both forearms and small painless red macules on her palms. A holosystolic murmur at the left lower sternal border becomes louder with inspiration. Chest x-ray shows multiple round nodules in both lungs, some with central cavitation. Three sets of blood cultures grow gram-positive cocci in clusters within 14 hours. The organism forms golden colonies on blood agar, is catalase positive and coagulates rabbit plasma. Echocardiography shows a 1.6-cm vegetation on the tricuspid valve. She is started on IV antibiotics. The microbiologist notes that the organism produces a protein that binds the Fc portion of IgG.',
 labs:[['Leukocyte count','21,600/mm³ with 90% neutrophils'],['Hemoglobin','10.9 g/dL'],['Platelet count','96,000/mm³'],['Creatinine','1.4 mg/dL'],['Lactate','3.2 mmol/L'],['HIV antigen/antibody','Negative'],['Hepatitis C antibody','Positive'],['Urinalysis','Red cells 12/hpf']],
 ask:'The surface protein described helps the organism cause disease mainly by which mechanism?',
 c:[
  ['Shedding a polysaccharide capsule that mimics host antigens', 'Capsule mimicry is typical of group B meningococcus and E. coli K1.'],
  ['Binding antibodies by their Fc region so they cannot opsonize the bacteria or activate complement', 'Correct. Protein A on Staphylococcus aureus binds IgG Fc, blocking opsonization and phagocytosis.'],
  ['Acting as a superantigen that cross-links MHC II and T-cell receptors', 'Toxic shock syndrome toxin does this.'],
  ['Inhibiting protein synthesis by inactivating elongation factor 2', 'Diphtheria toxin and Pseudomonas exotoxin A do this.'],
  ['Converting fibrinogen to fibrin to wall off the infection', 'This is coagulase, which forms a fibrin coat, not the Fc-binding protein.'],
  ['Cleaving IgA at mucosal surfaces', 'IgA protease is made by Neisseria, Haemophilus and Streptococcus pneumoniae.'],
  ['Forming pores in leukocyte membranes', 'Panton-Valentine leukocidin does this in some strains, but it is not the Fc-binding protein.']
 ], a:1,
 k:'Staphylococcus aureus is the main cause of acute endocarditis, including tricuspid endocarditis with septic pulmonary emboli in people who inject drugs. Protein A binds IgG Fc and blocks opsonization; coagulase forms fibrin.'
},
{
 id:'cv34', s:'Cardiovascular', d:'Pathology',
 q:'A 74-year-old man comes to the clinic because of shortness of breath, leg swelling and fatigue for 6 months. He had carpal tunnel surgery on both wrists 5 years ago and was recently told he has lumbar spinal stenosis. His blood pressure, which was high for years, is now low without medication. Pulse is 84/min and blood pressure is 98/64 mm Hg. Jugular venous pressure is elevated and rises with inspiration. There is 2+ leg edema. The lungs have bibasilar crackles. An ECG shows low QRS voltage in the limb leads despite the echocardiogram showing thick walls. Echocardiography shows symmetric thickening of both ventricles to 1.7 cm with a "sparkling" granular appearance, biatrial enlargement and a normal ejection fraction with severe diastolic dysfunction. Cardiac MRI shows diffuse late gadolinium enhancement. A technetium pyrophosphate scan shows intense uptake in the heart. Serum and urine studies show no monoclonal protein. Endomyocardial biopsy shows extracellular material that is salmon pink on Congo red stain and apple-green under polarized light.',
 labs:[['BNP','980 pg/mL'],['Troponin T','0.08 ng/mL (persistently mildly elevated)'],['Creatinine','1.3 mg/dL'],['Albumin','3.9 g/dL'],['Serum free light chain ratio','Normal'],['Serum immunofixation','No monoclonal protein'],['Urine protein','Trace']],
 ask:'Which protein most likely forms the deposits?',
 c:[
  ['β2-microglobulin', 'This deposits in joints of patients on long-term dialysis.'],
  ['Amyloid β', 'This deposits in the brain in Alzheimer disease and amyloid angiopathy.'],
  ['Immunoglobulin light chains', 'AL amyloid comes from a plasma cell clone and would show a monoclonal protein or abnormal light-chain ratio.'],
  ['Serum amyloid A', 'AA amyloid follows chronic inflammation and mainly affects the kidneys.'],
  ['Calcitonin', 'This forms amyloid in medullary thyroid carcinoma.'],
  ['Atrial natriuretic peptide', 'Isolated atrial amyloid is common with aging but does not cause this degree of ventricular disease.'],
  ['Normal (wild-type) transthyretin', 'Correct. Wild-type transthyretin (ATTR) amyloidosis affects older men, often after bilateral carpal tunnel syndrome and spinal stenosis, and causes restrictive cardiomyopathy with low voltage and positive pyrophosphate scan without a monoclonal protein.']
 ], a:6,
 k:'Cardiac amyloidosis causes restrictive cardiomyopathy: thick walls with low ECG voltage, biatrial enlargement and diastolic failure. In older men without a monoclonal protein, think wild-type transthyretin (positive pyrophosphate scan).'
},
{
 id:'cv35', s:'Cardiovascular', d:'Histology',
 q:'A 66-year-old woman dies in a motor vehicle collision. She had type 2 diabetes for 22 years and hypertension for 15 years. Her blood pressure readings in the past year were around 148/88 mm Hg. She took metformin, insulin glargine, lisinopril and atorvastatin. Her last hemoglobin A1c was 8.4%, her creatinine was 1.6 mg/dL, and her urine albumin-to-creatinine ratio was 420 mg/g. At autopsy, the kidneys are symmetrically shrunken with a finely granular surface. Microscopic examination of the kidney shows nodular expansion of the mesangium in many glomeruli. Small arteries and arterioles throughout the kidney show walls that are thickened by a homogeneous, glassy, pink, acellular material on hematoxylin and eosin staining, with narrowing of the lumens. Similar changes are seen in the arterioles of the retina, pancreas and spleen. There is no onion-skin layering, no fibrinoid necrosis and no inflammatory cells in the vessel walls.',
 labs:[['Last hemoglobin A1c','8.4%'],['Last creatinine','1.6 mg/dL'],['Estimated GFR','34 mL/min/1.73 m²'],['Urine albumin-to-creatinine ratio','420 mg/g'],['LDL cholesterol','92 mg/dL']],
 ask:'Which process best explains the arteriolar findings?',
 c:[
  ['Deposition of lipid-laden macrophages in the intima', 'This is atherosclerosis of large and medium arteries.'],
  ['Deposition of amyloid with apple-green birefringence', 'Amyloid can deposit in vessels but is identified by Congo red staining.'],
  ['Concentric proliferation of smooth muscle cells with reduplicated basement membrane', 'This "onion-skin" hyperplastic arteriolosclerosis is seen in malignant hypertension.'],
  ['Leakage of plasma proteins into the vessel wall and increased basement membrane matrix', 'Correct. Hyaline arteriolosclerosis results from plasma protein leaking across injured endothelium plus extra matrix made by smooth muscle cells. It is typical of benign hypertension, diabetes and aging.'],
  ['Fibrinoid necrosis with neutrophils in the wall', 'This is seen in malignant hypertension or vasculitis.'],
  ['Granulomatous inflammation of the vessel wall', 'This is typical of giant cell arteritis or granulomatosis with polyangiitis.'],
  ['Calcification of the media of muscular arteries', 'This is Mönckeberg medial calcific sclerosis, which does not narrow the lumen.']
 ], a:3,
 k:'Hyaline arteriolosclerosis (glassy pink thickening of arteriole walls) comes from protein leakage and extra matrix in long-standing hypertension and diabetes, causing benign nephrosclerosis with finely granular small kidneys.'
},
{
 id:'en15', s:'Endocrine', d:'Pathology',
 q:'A 47-year-old woman comes to the clinic because of a painless lump in the front of her neck that she noticed 2 months ago. She has no hoarseness, trouble swallowing or symptoms of hyperthyroidism. She grew up in a region where table salt was not iodized and lived there until age 30. She has no history of radiation exposure. There is no family history of thyroid cancer. Vital signs are normal. A firm 3.5-cm nodule moves with swallowing in the right lobe of the thyroid; there are no enlarged cervical lymph nodes. Ultrasonography shows a solid hypoechoic nodule with a thick capsule. Fine-needle aspiration shows a follicular neoplasm, and the cytopathologist explains that benign and malignant forms cannot be distinguished on aspiration cytology. She undergoes right hemithyroidectomy. Microscopic examination shows uniform follicles of cells with round nuclei without grooves or clearing, enclosed by a fibrous capsule. In several places, tumor cells penetrate the full thickness of the capsule and are found inside veins just outside the capsule.',
 labs:[['TSH','1.6 µU/mL'],['Free T4','1.2 ng/dL'],['Calcium','9.4 mg/dL'],['Calcitonin','Under 5 pg/mL'],['Thyroglobulin','Elevated']],
 ask:'Which finding establishes that this tumor is malignant, and where is it most likely to spread?',
 c:[
  ['Nuclear grooves and Orphan Annie nuclei; spread to cervical lymph nodes', 'These nuclear features define papillary carcinoma, which spreads through lymphatics. They are absent here.'],
  ['Undifferentiated spindle and giant cells; local invasion of the trachea', 'This is anaplastic carcinoma, which occurs in older adults and grows rapidly.'],
  ['Psammoma bodies; spread to the lungs through lymphatics', 'Psammoma bodies are typical of papillary carcinoma.'],
  ['Amyloid stroma; spread to cervical lymph nodes', 'Amyloid stroma with calcitonin is medullary carcinoma; calcitonin is normal.'],
  ['Capsular and vascular invasion; spread through the blood to bone and lung', 'Correct. Follicular carcinoma is diagnosed by capsular or vascular invasion, not by cell appearance, and spreads hematogenously. It is linked to iodine deficiency and RAS mutations.'],
  ['Hürthle cells alone; spread to the liver', 'Oncocytic (Hürthle) cells can occur in benign or malignant lesions; malignancy still depends on invasion.'],
  ['Cellular atypia and mitoses; spread to the adrenal glands', 'Cytology alone cannot separate follicular adenoma from carcinoma.']
 ], a:4,
 k:'Follicular thyroid carcinoma is distinguished from follicular adenoma only by capsular or vascular invasion on histology (not by FNA). It spreads hematogenously to bone and lung.'
},
{
 id:'en16', s:'Endocrine', d:'Physiology',
 q:'A 2-week-old boy is brought for follow-up after his newborn screening test showed a high TSH. He was born at term after an uncomplicated pregnancy. His mother has no thyroid disease and took prenatal vitamins only. He feeds slowly and sleeps much of the day. He has had more jaundice than his older sister did. Physical examination shows a large anterior fontanel, a protruding tongue, an umbilical hernia and dry skin. A diffusely enlarged thyroid gland is palpable. Thyroid ultrasonography shows a normally located, enlarged gland. A radioactive iodine uptake scan shows high uptake at 2 hours. When potassium perchlorate is given, which blocks further iodide entry into the gland, 60% of the radioactive iodide is discharged from the gland within 1 hour (normal under 10%). Genetic testing finds biallelic loss-of-function variants in a gene encoding a heme-containing enzyme located at the apical membrane of thyroid follicular cells.',
 labs:[['TSH','186 µU/mL'],['Free T4','0.3 ng/dL'],['Thyroglobulin','Very high'],['Total bilirubin','8.2 mg/dL (mostly unconjugated)']],
 ask:'Which step of thyroid hormone synthesis is most likely defective?',
 c:[
  ['Uptake of iodide across the basolateral membrane by the sodium-iodide symporter', 'Symporter defects cause low radioactive iodine uptake, not high uptake with discharge.'],
  ['Synthesis of TSH by the pituitary', 'Central hypothyroidism has a low or normal TSH.'],
  ['Transport of T4 in plasma by thyroxine-binding globulin', 'TBG deficiency lowers total, not free, T4 and causes no disease.'],
  ['Release of T4 and T3 from thyroglobulin by lysosomal proteases', 'A release defect would trap iodinated thyroglobulin and not cause perchlorate discharge.'],
  ['Conversion of T4 to T3 by 5′-deiodinase in peripheral tissues', 'This would leave free T4 normal or high.'],
  ['Embryologic migration of the gland from the foramen cecum', 'Dysgenesis or ectopic glands are the most common causes of congenital hypothyroidism, but this gland is normally placed and enlarged.'],
  ['Oxidation of iodide and its attachment to tyrosine residues on thyroglobulin', 'Correct. Thyroid peroxidase (TPO) oxidizes iodide, iodinates tyrosines (organification) and couples MIT and DIT. Without it, trapped iodide is not bound and is washed out by perchlorate.']
 ], a:6,
 k:'Thyroid peroxidase oxidizes iodide, organifies tyrosine residues on thyroglobulin and couples iodotyrosines. TPO defects cause goitrous congenital hypothyroidism with a positive perchlorate discharge test; thionamides block the same enzyme.'
},
{
 id:'en17', s:'Endocrine', d:'Pharmacology',
 q:'A 27-year-old woman who is 9 weeks pregnant comes to the clinic because of palpitations, heat intolerance and a 4-kg weight loss despite nausea. This is her first pregnancy. Symptoms began before she knew she was pregnant. She has no vomiting severe enough to keep her from eating. Pulse is 116/min and blood pressure is 128/64 mm Hg. She has a fine tremor, warm moist skin, lid lag and a diffusely enlarged, nontender thyroid with a bruit. There is mild proptosis. Thyroid-stimulating immunoglobulin is strongly positive. She is started on propranolol for symptoms, and her physician discusses which antithyroid drug to start. In the second trimester, the plan is to switch to the other drug in the same class. She asks why the drug cannot be the same throughout pregnancy.',
 labs:[['TSH','Under 0.01 µU/mL'],['Free T4','4.6 ng/dL'],['Total T3','380 ng/dL'],['Thyroid-stimulating immunoglobulin','420% of control'],['hCG','92,000 mIU/mL'],['Leukocyte count','7,200/mm³'],['ALT','22 U/L']],
 ask:'Which statement best explains the choice of propylthiouracil for the first trimester?',
 c:[
  ['Methimazole can cause birth defects such as aplasia cutis and choanal atresia when used during organogenesis, while propylthiouracil causes fewer malformations but more liver injury', 'Correct. PTU is preferred in the first trimester to avoid methimazole embryopathy, then methimazole is used later to limit PTU hepatotoxicity.'],
  ['Methimazole is not effective until the second trimester', 'Methimazole is effective at any time.'],
  ['Propylthiouracil blocks the TSH receptor antibodies', 'Neither drug blocks the antibodies; they block hormone synthesis.'],
  ['Propylthiouracil does not cross the placenta', 'Both drugs cross the placenta and can cause fetal hypothyroidism and goiter; the lowest effective dose is used.'],
  ['Only propylthiouracil inhibits thyroid peroxidase', 'Both drugs inhibit thyroid peroxidase.'],
  ['Methimazole causes agranulocytosis, and propylthiouracil does not', 'Agranulocytosis can occur with either drug.'],
  ['Propylthiouracil releases stored hormone faster', 'Neither drug releases stored hormone; stores must be used up before levels fall.']
 ], a:0,
 k:'Thionamides inhibit thyroid peroxidase; PTU also blocks peripheral 5′-deiodinase. Use PTU in the first trimester (methimazole is teratogenic) and methimazole afterward (PTU can cause severe liver injury). Both can cause agranulocytosis.'
},
{
 id:'en18', s:'Endocrine', d:'Biochemistry',
 q:'A 56-year-old man with type 2 diabetes comes to the clinic for a routine visit. He was diagnosed 9 years ago and takes metformin and glipizide. He says he checks his blood glucose about once a week and the readings are "usually under 200." He has no polyuria or polydipsia. He mentions numbness in both feet at night and that he needs brighter light to read. He has hypertension treated with lisinopril. He smokes half a pack of cigarettes daily and drinks alcohol rarely. His father had a stroke at 62. Blood pressure is 142/86 mm Hg and body mass index is 33 kg/m². Funduscopic examination shows microaneurysms and dot-blot hemorrhages. Monofilament sensation is reduced on both soles. The physician orders a laboratory test that reflects average blood glucose over the past 2–3 months. She explains that the result comes from a chemical reaction that also damages collagen in blood vessel walls, the lens and the kidney over many years, because the products formed are long-lived and cross-link proteins.',
 labs:[['Fasting glucose','186 mg/dL'],['Hemoglobin A1c','9.6%'],['Creatinine','1.2 mg/dL'],['Urine albumin-to-creatinine ratio','88 mg/g (normal under 30)'],['LDL cholesterol','134 mg/dL'],['Triglycerides','260 mg/dL'],['Hemoglobin','14.1 g/dL']],
 ask:'Which process forms hemoglobin A1c and the related long-term tissue damage?',
 c:[
  ['Conversion of glucose to glycogen by glycogen synthase', 'This is normal storage in liver and muscle.'],
  ['Nonenzymatic attachment of glucose to free amino groups of proteins', 'Correct. Glucose binds amino groups (on hemoglobin, the N-terminal valine of the β chain) without enzymes. Over time these products form advanced glycation end products that cross-link collagen and activate the RAGE receptor.'],
  ['Enzymatic O-linked glycosylation in the Golgi', 'This is regulated glycosylation of proteins in cells, unrelated to HbA1c.'],
  ['Oxidation of glucose by glucose oxidase', 'This reaction is used in glucose meters, not in the body to make HbA1c.'],
  ['Conversion of glucose to sorbitol by aldose reductase', 'The polyol pathway causes osmotic damage in lens, nerves and retina but does not form HbA1c.'],
  ['Phosphorylation of glucose by hexokinase', 'This traps glucose inside cells for metabolism.'],
  ['Binding of glucose to the heme iron', 'Glucose binds protein amino groups, not heme iron.']
 ], a:1,
 k:'Hemoglobin A1c forms by nonenzymatic glycation of hemoglobin and reflects 2–3 months of glucose. Advanced glycation end products cross-link proteins and contribute to diabetic vascular, renal and lens damage.'
},
{
 id:'en19', s:'Endocrine', d:'Pathology',
 q:'A 78-year-old woman is brought to the clinic by her daughter because of a rapidly growing neck mass over 5 weeks. In the past week she has developed hoarseness, trouble swallowing solid foods and shortness of breath when lying flat. She has lost 6 kg. She has had a multinodular goiter for 20 years, last checked 3 years ago, which was unchanged and benign on two aspirations. She has hypertension and osteoarthritis. She has never smoked. Pulse is 96/min, blood pressure is 148/82 mm Hg and respirations are 20/min. There is inspiratory stridor when she lies down. A hard, fixed, 8-cm mass involves both lobes of the thyroid and extends under the sternocleidomastoid muscles; it does not move with swallowing. Hard lymph nodes are felt in the left neck. Laryngoscopy shows a paralyzed left vocal cord. CT shows a mass invading the trachea and esophagus and several lung nodules. Core biopsy shows sheets of pleomorphic spindle cells and bizarre multinucleated giant cells with many atypical mitoses and areas of necrosis. Immunostaining for thyroglobulin is negative.',
 labs:[['TSH','1.1 µU/mL'],['Free T4','1.0 ng/dL'],['Calcium','9.8 mg/dL'],['Calcitonin','Normal'],['Leukocyte count','12,200/mm³']],
 ask:'Which genetic change is most characteristic of this tumor as it progresses from a preexisting lesion?',
 c:[
  ['RET/PTC rearrangement', 'This is typical of papillary carcinoma, especially after radiation.'],
  ['BCR-ABL fusion', 'This defines chronic myeloid leukemia.'],
  ['Loss of E-cadherin', 'This is characteristic of lobular breast and diffuse gastric cancer.'],
  ['Germline RET activating mutation', 'This causes medullary carcinoma in MEN2; calcitonin is normal.'],
  ['Inactivating mutation of TP53', 'Correct. Anaplastic thyroid carcinoma often arises from a preexisting differentiated tumor or goiter in older adults and acquires TP53 loss as it dedifferentiates. It is highly lethal.'],
  ['PAX8-PPARγ rearrangement', 'This occurs in follicular carcinoma.'],
  ['Activating mutation of the TSH receptor', 'This causes toxic adenomas with hyperthyroidism.']
 ], a:4,
 k:'Anaplastic thyroid carcinoma: older adults, rapidly enlarging invasive neck mass with compression symptoms, undifferentiated spindle and giant cells, TP53 mutations, very poor prognosis.'
},
{
 id:'en20', s:'Endocrine', d:'Physiology',
 q:'A 63-year-old man is admitted for evaluation of new atrial fibrillation. He has a long-standing multinodular goiter that was never treated, and his thyroid function was normal 1 year ago. Two weeks ago he had a CT angiogram of the chest with iodinated contrast to look for a pulmonary embolism after a long flight; no embolism was found. Since then he has had palpitations, sweating, tremor and a 3-kg weight loss. He takes no medications and no supplements. Pulse is 132/min and irregularly irregular and blood pressure is 152/70 mm Hg. He has a fine tremor and warm moist skin. The thyroid is enlarged with several nodules and no bruit. There is no proptosis. A radioactive iodine uptake scan done now would be expected to show low uptake because of the recent iodine load. The endocrinologist explains that people with normal thyroid glands usually shut down hormone production briefly after a large iodine load, but this patient\'s gland responded the opposite way.',
 ex:[{t:'ecg',rhythm:'afib',rate:132,lead:'II'}],
 labs:[['TSH','Under 0.01 µU/mL'],['Free T4','3.8 ng/dL'],['Total T3','260 ng/dL'],['TSH receptor antibodies','Negative'],['Thyroid peroxidase antibodies','Negative'],['Creatinine','0.9 mg/dL']],
 ask:'Which phenomenon best explains this patient\'s hyperthyroidism?',
 c:[
  ['TSH-secreting pituitary adenoma', 'TSH would be normal or high.'],
  ['Factitious thyrotoxicosis from thyroid pills', 'He takes no medications; thyroglobulin would be low.'],
  ['Painless lymphocytic thyroiditis', 'This releases preformed hormone and has low uptake, but it occurs without a nodular goiter and iodine exposure as the trigger.'],
  ['Hydatidiform mole with hCG stimulation', 'Not possible in a man, and hCG is not elevated.'],
  ['Graves disease triggered by contrast', 'Antibodies are negative and there is no eye disease or bruit.'],
  ['Jod-Basedow effect: autonomous nodules make excess hormone when given a large iodine load', 'Correct. In iodine-deficient or nodular glands, autonomous tissue escapes normal regulation and converts the extra iodine into excess hormone.'],
  ['Wolff-Chaikoff effect', 'This is the normal temporary inhibition of organification after excess iodine, which would lower hormone output.']
 ], a:5,
 k:'Jod-Basedow: iodine load (contrast, amiodarone) causes hyperthyroidism in nodular or iodine-deficient glands. Wolff-Chaikoff: iodine excess normally inhibits organification briefly; failure to escape causes hypothyroidism.'
},
{
 id:'en21', s:'Endocrine', d:'Histology',
 q:'A 69-year-old woman comes to the clinic because of a rapidly enlarging neck mass over 6 weeks and a feeling of pressure when she swallows. She has had hypothyroidism for 18 years and takes levothyroxine; her dose has not changed in 5 years. She has also had vitiligo for many years. She has no fever but has had drenching night sweats and lost 4 kg. She has never had radiation to the neck. Vital signs are normal. The thyroid is diffusely enlarged, firm and rubbery, with a dominant firm 5-cm mass in the right lobe. Several enlarged lymph nodes are felt in the right neck. Ultrasonography shows a markedly hypoechoic mass. Core biopsy of the mass shows sheets of large atypical lymphoid cells that stain for CD20. The surrounding thyroid tissue shows a dense lymphoid infiltrate with well-formed germinal centers, atrophic follicles, and follicular cells with abundant granular eosinophilic cytoplasm.',
 labs:[['TSH','2.4 µU/mL (on levothyroxine)'],['Thyroid peroxidase antibodies','1,800 IU/mL (high)'],['Lactate dehydrogenase','420 U/L'],['Hemoglobin','12.0 g/dL'],['Calcium','9.2 mg/dL']],
 ask:'Which feature of the background thyroid disease increased this patient\'s risk of the new tumor?',
 c:[
  ['Amyloid deposition in the stroma', 'This occurs in medullary carcinoma.'],
  ['Dense fibrosis extending into neck muscles', 'This is Riedel thyroiditis, an IgG4-related fibrosing disease.'],
  ['Granulomatous inflammation with giant cells', 'This is subacute (de Quervain) thyroiditis, which is painful and self-limited.'],
  ['Chronic lymphocytic infiltration with germinal centers in Hashimoto thyroiditis, which predisposes to B-cell lymphoma', 'Correct. Long-standing Hashimoto thyroiditis (lymphoid infiltrates with germinal centers and Hürthle cells) raises the risk of primary thyroid lymphoma, usually diffuse large B-cell or marginal zone type.'],
  ['Thyroid-stimulating antibodies causing follicular hyperplasia', 'This is Graves disease.'],
  ['Radiation-induced RET/PTC rearrangement', 'She has no radiation history, and this causes papillary carcinoma.'],
  ['TSH stimulation from inadequate levothyroxine', 'Her TSH is normal on treatment, and TSH stimulation is not the main link to lymphoma.']
 ], a:3,
 k:'Hashimoto thyroiditis shows lymphoid infiltrates with germinal centers and Hürthle cells, anti-TPO antibodies and hypothyroidism. It raises the risk of primary thyroid B-cell lymphoma (rapidly enlarging gland).'
},
{
 id:'en22', s:'Endocrine', d:'Pathology',
 q:'A 34-year-old woman is brought to the emergency department 1 day after an emergency appendectomy because of agitation, fever and a racing heart. She had told the surgical team that she had "a thyroid problem" but had stopped her medication 2 months ago. Since surgery, she has become confused, vomited three times and had diarrhea. Temperature is 40.6°C, pulse is 168/min and irregular, respirations are 28/min and blood pressure is 156/58 mm Hg. She is restless and disoriented. Her eyes are prominent with lid retraction, and a diffuse goiter with a bruit is present. There are crackles at both lung bases and pitting edema at the ankles. The surgical wound is clean. An ECG shows atrial fibrillation with rapid ventricular response. Treatment is started with a β-blocker, propylthiouracil, potassium iodide given 1 hour after the propylthiouracil, IV hydrocortisone and cooling.',
 labs:[['TSH','Under 0.01 µU/mL'],['Free T4','6.2 ng/dL'],['Glucose','188 mg/dL'],['Calcium','10.6 mg/dL'],['AST','96 U/L'],['Total bilirubin','2.4 mg/dL'],['Leukocyte count','13,400/mm³'],['Lactate','2.4 mmol/L']],
 ask:'Why is propylthiouracil given before the iodide in this patient?',
 c:[
  ['To destroy the gland before radioactive treatment', 'Neither drug destroys thyroid tissue; radioactive iodine does.'],
  ['Because hydrocortisone requires PTU to work', 'Hydrocortisone reduces T4-to-T3 conversion and treats relative adrenal insufficiency independently.'],
  ['To block organification first, so the iodide cannot be used as substrate to make more hormone', 'Correct. If iodide came first, the hyperactive gland could use it to make more hormone. After thionamide blockade, iodide inhibits hormone release (and synthesis) through the Wolff-Chaikoff effect.'],
  ['To prevent agranulocytosis caused by iodide', 'Iodide does not cause agranulocytosis; thionamides can.'],
  ['Because propylthiouracil increases iodide absorption', 'PTU does not affect iodide absorption.'],
  ['Because iodide is ineffective until the patient is euthyroid', 'Iodide acts within hours to block release of stored hormone.'],
  ['Because iodide blocks the effect of the β-blocker', 'No such interaction exists.']
 ], a:2,
 k:'Thyroid storm (fever, delirium, tachyarrhythmia, heart failure, GI and liver dysfunction after a trigger such as surgery or infection): β-blocker, PTU (blocks synthesis and T4→T3), iodide at least 1 hour after PTU, glucocorticoids and supportive care.'
},
{
 id:'en23', s:'Endocrine', d:'Physiology',
 q:'A 10-year-old boy is brought to the clinic for evaluation of a goiter and trouble paying attention in school. He has had a fast heartbeat when running but no weight loss, heat intolerance or diarrhea. His height is at the 10th percentile and his bone age is 1.5 years behind his chronologic age. His mother and maternal uncle had goiters and were treated for "hyperthyroidism" with radioactive iodine in their 20s, after which both needed very high doses of levothyroxine and still felt tired. Pulse is 104/min. The thyroid is diffusely enlarged and nontender. There is no proptosis. MRI of the pituitary is normal. A TRH stimulation test produces a normal TSH rise. Sequencing shows a heterozygous missense variant in the ligand-binding domain of the thyroid hormone receptor β gene.',
 labs:[['TSH','4.8 µU/mL (normal 0.5–4.5)'],['Free T4','3.4 ng/dL (normal 0.9–1.7)'],['Free T3','7.9 pg/mL (normal 2.3–4.2)'],['α-subunit to TSH molar ratio','Normal'],['Sex hormone–binding globulin','Normal'],['TSH receptor antibodies','Negative']],
 ask:'Which mechanism best explains the combination of high thyroid hormone levels with a TSH that is not suppressed?',
 c:[
  ['Deiodinase deficiency preventing conversion of T4 to T3', 'Deiodinase defects would lower T3 relative to T4; both are high here.'],
  ['Stimulating antibodies against the TSH receptor', 'Graves disease suppresses TSH, and antibodies are negative.'],
  ['Increased thyroxine-binding globulin raising total hormone levels', 'Binding protein excess raises total, not free, hormone and leaves TSH normal and patients euthyroid.'],
  ['Reduced response of the pituitary and hypothalamus (and some tissues) to T3 because of a defective nuclear thyroid hormone receptor, so negative feedback requires higher hormone levels', 'Correct. Resistance to thyroid hormone (usually autosomal dominant THRB variants that act in a dominant negative way) blunts T3 action at the receptor. The pituitary, which relies on TRβ, needs more hormone to suppress TSH, so T4 and T3 rise with a normal or high TSH. Tissues relying more on TRα, such as the heart, may show thyrotoxic features (tachycardia, attention problems), while others show hypothyroid features (short stature, delayed bone age). Ablating the gland is harmful, as his relatives found.'],
  ['Autonomous hyperfunctioning thyroid nodule', 'Autonomous nodules suppress TSH.'],
  ['Thyroid peroxidase deficiency increasing hormone synthesis', 'TPO defects reduce synthesis and cause congenital hypothyroidism.'],
  ['A TSH-secreting pituitary adenoma escaping feedback', 'A TSHoma would show a high α-subunit/TSH ratio, a blunted TRH response and usually a visible adenoma.']
 ], a:3,
 k:'Resistance to thyroid hormone (THRB): ↑free T4/T3 with normal/↑TSH, normal TRH response and α-subunit; mixed hyper/hypothyroid features. Differ from TSHoma (↑α-subunit, adenoma).'
},
{
 id:'en24', s:'Endocrine', d:'Anatomy',
 q:'A 7-year-old girl is brought to the clinic because of a lump in the middle of her neck that her mother noticed 3 weeks ago, after a cold. It was tender at first but is now painless. She has had no fever since the cold resolved, and no trouble swallowing or breathing. She is growing normally and is doing well in school. Vital signs are normal. Examination shows a 2-cm smooth, round, nontender, cystic mass in the midline of the neck just below the hyoid bone. The mass moves upward when she swallows and when she sticks out her tongue. No other masses or enlarged lymph nodes are felt. Ultrasonography shows a thin-walled cyst and a normal-appearing thyroid gland in the usual location. Thyroid function tests are normal. The surgeon plans to remove the cyst along with the middle portion of the hyoid bone to prevent recurrence.',
 labs:[['TSH','2.1 µU/mL'],['Free T4','1.3 ng/dL']],
 ask:'The mass is a remnant of the path taken by which embryologic structure?',
 c:[
  ['The fourth pharyngeal pouch', 'This forms the superior parathyroids and parafollicular C cells.'],
  ['The second pharyngeal cleft', 'Branchial cleft cysts lie laterally along the anterior border of the sternocleidomastoid and do not move with the tongue.'],
  ['The thyroid primordium descending from the foramen cecum at the base of the tongue', 'Correct. A thyroglossal duct cyst forms from a persistent duct along the path of the descending thyroid. It lies in the midline near the hyoid and moves with swallowing and tongue protrusion.'],
  ['The third pharyngeal pouch', 'This forms the thymus and inferior parathyroids.'],
  ['Lymphatic channels that fail to connect with veins', 'A cystic hygroma usually lies in the posterior triangle and is multiloculated.'],
  ['The first pharyngeal arch', 'This forms the muscles of mastication and parts of the jaw, not a midline neck cyst.'],
  ['Neural crest cells', 'These form C cells, melanocytes and many other tissues, not the thyroglossal tract.']
 ], a:2,
 k:'Thyroglossal duct cysts are midline neck masses that move with swallowing and tongue protrusion, remnants of thyroid descent from the foramen cecum. Branchial cleft cysts are lateral and do not move.'
},
{
 id:'et20', s:'Ethics & communication', d:'Ethics',
 q:'A 58-year-old man is scheduled for an elective laparoscopic cholecystectomy for recurrent biliary colic. He has hypertension and type 2 diabetes. He is a retired engineer and is alert and articulate. In the preoperative area, the surgical resident hands him a consent form and says, "This is the standard form for gallbladder surgery. Please sign here so we can get started on time." The patient asks whether there is any other option and how likely it is that the surgery will be converted to an open operation. The resident replies that the attending already discussed everything in clinic. The patient says the clinic visit was rushed, that he remembers little except that "it\'s routine," and that he is no longer sure he wants surgery. The operating room nurse says the surgeon will be ready in 10 minutes and the schedule is full for the day. The patient asks the resident for advice about what to do.',
 ask:'What is the most appropriate next step by the resident?',
 c:[
  ['Stop and make sure he understands the nature of the procedure, its risks, benefits and alternatives, including no surgery, and answer his questions before he decides', 'Correct. Informed consent is a process, not a signature. It requires disclosure of the diagnosis, the proposed procedure, risks, benefits and alternatives, understanding, and a voluntary decision.'],
  ['Explain that the hospital schedule requires him to decide in the next few minutes', 'Pressure from scheduling undermines voluntariness.'],
  ['Ask his wife to sign the form on his behalf', 'He has decision-making capacity, so only he can consent.'],
  ['Give an anxiolytic so he feels more comfortable signing', 'Sedation before consent can undermine voluntariness and understanding.'],
  ['Tell him that conversion to an open operation does not happen in routine cases', 'This is false reassurance and misstates risk.'],
  ['Postpone the surgery permanently and discharge him', 'His questions may be answered quickly; he should be given the information to decide.'],
  ['Have him sign now, because the attending already discussed the procedure in clinic', 'A signature without understanding is not valid consent; he has raised new questions.']
 ], a:0,
 k:'Valid informed consent requires capacity, disclosure (nature of procedure, risks, benefits, alternatives including no treatment), understanding and voluntariness. It is a discussion, and the patient may change his mind at any time.'
},
{
 id:'et21', s:'Ethics & communication', d:'Behavioral science',
 q:'A 44-year-old woman comes to the clinic for a follow-up visit for hypertension. Her blood pressure today is 156/94 mm Hg, higher than at her last two visits. She was prescribed amlodipine 3 months ago. When the physician asks whether she has been taking it, she looks down and says, "Mostly." She adds that things have been "a lot" at home lately. She is a single mother of two teenagers, recently started a second job, and her own mother moved in with her after a stroke. She has no symptoms of chest pain, headache or vision change. She appears tired. The physician wants to understand what is getting in the way of taking her medication and what matters most to her, without making her feel judged. The visit is scheduled for 20 minutes, and 12 minutes remain.',
 ask:'Which response by the physician is most appropriate?',
 c:[
  ['"You need to take the medicine every day, or you could have a stroke like your mother."', 'Fear-based lecturing tends to cause defensiveness and does not explore barriers.'],
  ['"Let\'s increase your dose so your blood pressure comes down."', 'Increasing the dose without knowing whether she takes it may cause side effects if she resumes it.'],
  ['"Is your stress the reason you are not taking your pills?"', 'This is a leading question that suggests an answer.'],
  ['"How many pills did you miss last week?"', 'A closed, specific question can feel judgmental early in the conversation and gives little insight into barriers.'],
  ['"It sounds like you are carrying a lot right now. Tell me more about what a typical day looks like and how the medication fits into it."', 'Correct. A reflective statement acknowledges her stress, and an open-ended question invites her to explain barriers in her own words.'],
  ['"Why aren\'t you taking your medicine as prescribed?"', '"Why" questions often sound accusatory.'],
  ['"I see this a lot. Most people just forget."', 'This minimizes her situation and closes the conversation.']
 ], a:4,
 k:'To explore nonadherence, use reflective listening and open-ended questions (for example "Tell me more about…") before giving advice; avoid leading, closed or "why" questions early in the conversation.'
},
{
 id:'et22', s:'Ethics & communication', d:'Ethics',
 q:'A research team at a university hospital is enrolling adults with moderate asthma in a trial of a new inhaled drug compared with an approved inhaler. The study has been approved by the institutional review board. A research coordinator approaches a 34-year-old man in the asthma clinic. The patient speaks English well and has a college degree. The coordinator explains the study and says that participants will receive free medications, $50 per visit for 6 visits, and closer monitoring. The patient says he is interested but asks whether he can stop at any time and whether his regular asthma care would change if he refuses. He also asks whether he will know which inhaler he is getting. The coordinator is new and asks the principal investigator which information must be included in the consent discussion.',
 ask:'Which statement must be included in the consent discussion for this research study?',
 c:[
  ['That the free medication is the main benefit of joining', 'Emphasizing incentives can be coercive and misstates the purpose of research.'],
  ['That participation is voluntary, he can withdraw at any time, and refusing or withdrawing will not affect his usual care', 'Correct. Research consent must explain purpose, procedures, risks, benefits, alternatives, confidentiality, compensation, and that participation is voluntary with freedom to withdraw without penalty.'],
  ['That his physician will stop treating him if he refuses', 'Refusal must not affect care.'],
  ['That the institutional review board guarantees the drug is safe', 'IRB approval protects participants but does not guarantee safety.'],
  ['That the new drug is expected to be better than the approved inhaler', 'A trial requires genuine uncertainty (equipoise); promising superiority is misleading.'],
  ['That he must complete all 6 visits to receive any payment', 'Payment should not be structured to pressure participants to stay; prorated payment is preferred.'],
  ['That he will be told which inhaler he receives before each visit', 'Blinding may be part of the design; the consent explains whether and when assignment is revealed.']
 ], a:1,
 k:'Research informed consent requires disclosure of purpose, procedures, risks, benefits, alternatives, confidentiality and compensation, and a clear statement that participation is voluntary and can be stopped at any time without loss of usual care.'
},
{
 id:'et23', s:'Ethics & communication', d:'Ethics',
 q:'A 67-year-old woman with a history of hypertension, osteoarthritis and well-controlled hypothyroidism is admitted for evaluation of weight loss, early satiety and jaundice. She lives alone, manages her own finances, drives, and volunteers at her church twice a week. She is alert and oriented, and she correctly explains her medications and recent test results to the team. CT shows a mass in the head of the pancreas with liver metastases, and biopsy confirms adenocarcinoma. Before the physician meets with her to discuss the results, her son and daughter stop the physician in the hallway. They say their mother is "fragile," that their father died after a long illness 2 years ago, and that she "could not handle" hearing the word cancer. They ask the physician not to tell her the diagnosis and instead to say she has "a blockage" that needs treatment. The patient has not indicated that she wishes to avoid information; at admission she told the nurse, "I want to know what is going on with me." She has no history of depression or suicidal thoughts.',
 ask:'What is the most appropriate response to the children\'s request?',
 c:[
  ['Honor the request, because family members know the patient best', 'Family wishes do not override a capable patient\'s right to know.'],
  ['Obtain a psychiatry consultation before any disclosure', 'There is no sign she lacks capacity or has a psychiatric condition that requires this before disclosure.'],
  ['Tell the patient the diagnosis without speaking further with the children', 'Acknowledging the family\'s fears helps keep their trust while still respecting the patient\'s rights.'],
  ['Invoke therapeutic privilege and withhold the diagnosis', 'Distress or sadness alone does not justify therapeutic privilege, and she has asked to be informed.'],
  ['Tell her she has a blockage and refer her to oncology to discuss the rest', 'This is deception and delays information she has asked for.'],
  ['Acknowledge their concern, explain that their mother has a right to the information, and plan to ask her how much she wants to know and whom she wants present', 'Correct. Therapeutic privilege applies only when disclosure would cause severe, immediate harm, which is rarely met. A capable patient who wants information has a right to it; ask her preferences and involve family as she wishes.'],
  ['Ask the ethics committee to decide whether she should be told', 'Ethics consultation is not needed for a straightforward right-to-know situation.']
 ], a:5,
 k:'A capable patient has the right to her diagnosis. Therapeutic privilege (withholding information) is reserved for rare cases where disclosure itself would cause severe immediate harm. Ask the patient how much she wants to know and who should be present.'
},
{
 id:'et24', s:'Ethics & communication', d:'Ethics',
 q:'A 24-year-old man is brought to the emergency department by ambulance after a motorcycle collision. He was found unresponsive at the scene. He is wearing a medical alert bracelet that lists only "penicillin allergy." His wallet contains a driver\'s license but no advance directive, and no family members can be reached; the police are trying to contact his parents, who live in another state. Pulse is 132/min, blood pressure is 76/40 mm Hg and respirations are 8/min. Glasgow Coma Scale score is 6. The left pupil is dilated and unreactive. Focused ultrasonography shows free fluid in the abdomen. CT of the head shows a large left epidural hematoma with midline shift. The neurosurgeon and trauma surgeon agree that he needs emergency craniotomy and laparotomy within minutes or he will likely die. A nurse asks whether the team can proceed without consent.',
 labs:[['Hemoglobin','7.8 g/dL'],['Arterial pH','7.18'],['Lactate','6.4 mmol/L'],['INR','1.5'],['Blood alcohol','Undetectable'],['Urine drug screen','Negative']],
 ask:'What is the most appropriate action?',
 c:[
  ['Wait until he regains consciousness so he can consent', 'He will likely die before that happens.'],
  ['Ask two physicians to sign as his surrogates', 'Physicians do not become surrogates; the emergency exception itself permits treatment.'],
  ['Perform only the abdominal surgery, because brain surgery is riskier', 'Both procedures are lifesaving; the emergency exception covers needed treatment.'],
  ['Ask the hospital ethics committee to approve the surgery', 'Ethics review is not required in an emergency.'],
  ['Obtain a court order before surgery', 'Courts are not needed for emergency treatment and would cause dangerous delay.'],
  ['Wait until his parents are reached by telephone', 'Delay would likely be fatal; continue trying to reach family, but do not wait.'],
  ['Proceed with surgery now under the emergency exception to informed consent', 'Correct. When a patient lacks capacity, no surrogate is available, and delay would risk death or serious harm, treatment is presumed to be what a reasonable person would want.']
 ], a:6,
 k:'Emergency exception: when a patient lacks capacity, no surrogate or known wishes are available, and delay would cause serious harm, physicians should provide necessary treatment without consent.'
},
{
 id:'et25', s:'Ethics & communication', d:'Behavioral science',
 q:'A 52-year-old man comes to the clinic for a follow-up visit after an emergency department visit for chest pain 1 week ago. Cardiac testing there was negative. He waited 75 minutes in the waiting room today because the clinic was short-staffed. When the physician enters, he stands up and says loudly, "This is ridiculous. I took unpaid time off work for this. Nobody here cares about anyone\'s time." His face is red and his fists are clenched, but he makes no threats and remains on his side of the room. He has hypertension and was recently laid off from his warehouse job, then rehired part-time. The physician feels defensive and is tempted to explain that the delay was not her fault. A nurse is standing just outside the door.',
 ask:'Which response by the physician is most appropriate?',
 c:[
  ['"I\'m sorry you had to wait so long. Losing time from work is a real burden, and I can see why you are upset."', 'Correct. Apologizing for the wait and naming his emotion with empathy usually defuses anger and lets the visit move forward.'],
  ['"Everyone has to wait sometimes."', 'This minimizes his concern.'],
  ['"Let\'s just focus on your chest pain."', 'Ignoring his emotion leaves the anger unaddressed and can block communication.'],
  ['"The delay was not my fault; we are short on nurses today."', 'Defending oneself shifts focus away from the patient and often escalates anger.'],
  ['"Please calm down, or I will have to ask you to leave."', 'He is not threatening anyone; setting limits this early can escalate the situation.'],
  ['"Would you like to see a different physician?"', 'This sidesteps the problem and may feel dismissive.'],
  ['"I will call security to help you calm down."', 'Security is reserved for threats or unsafe behavior.']
 ], a:0,
 k:'With an angry patient, acknowledge the emotion, apologize for the inconvenience when appropriate, and avoid defensiveness. Set limits or involve security only for threatening or unsafe behavior.'
},
{
 id:'et26', s:'Ethics & communication', d:'Ethics',
 q:'A 41-year-old woman collapses at a shopping mall and is brought to the emergency department by ambulance. Bystanders say she suddenly fell and had jerking movements for about 2 minutes. She has no identification, and no one has come with her. On arrival she is unresponsive to voice but withdraws from pain. Temperature is 37.2°C, pulse is 112/min, respirations are 10/min and blood pressure is 148/88 mm Hg. Oxygen saturation is 86% on room air. There is a laceration on her tongue and she has been incontinent of urine. Fingerstick glucose is 38 mg/dL. The physician wants to give IV dextrose, provide oxygen, and protect her airway. A medical student asks how the team can treat her, since she cannot agree to any treatment and no family is present.',
 labs:[['Fingerstick glucose','38 mg/dL'],['Sodium','138 mEq/L'],['Calcium','9.1 mg/dL'],['hCG','Negative']],
 ask:'Which principle best justifies starting treatment now?',
 c:[
  ['Therapeutic privilege', 'This concerns withholding information that could cause harm, not treatment without consent.'],
  ['Physician paternalism overriding a refusal', 'She has not refused; she cannot respond.'],
  ['Mature minor doctrine', 'She is an adult.'],
  ['Presumed consent for research', 'This is clinical care, not research.'],
  ['Court-ordered treatment', 'No court order is needed in an emergency.'],
  ['Implied consent: a reasonable person would want urgent treatment for a life-threatening condition when unable to consent', 'Correct. For an unconscious patient with an emergency, consent is implied, allowing stabilizing treatment without delay.'],
  ['Substituted judgment', 'This requires a surrogate who knows the patient\'s wishes; none is available.']
 ], a:5,
 k:'In an emergency, when a patient cannot consent and no surrogate is available, consent is implied, and physicians should treat life-threatening conditions immediately.'
},
{
 id:'et27', s:'Ethics & communication', d:'Ethics',
 q:'A 10-year-old boy with leukemia in remission is invited to join a research study that compares two schedules of maintenance chemotherapy. Both schedules use standard drugs, but one has more frequent blood draws. His parents have read the study information and want him to join. The boy is in the fourth grade, enjoys soccer, and asks good questions during his clinic visits. When the research nurse explains the study using pictures and simple language, he asks whether he would need "more needle pokes" and whether he could still play soccer. When told he might get more blood draws, he says firmly that he does not want to be in the study. His parents say they will sign the consent form anyway and that "he will get used to it." The study offers no direct benefit over standard therapy, which he can receive outside the study.',
 ask:'How should the investigators proceed?',
 c:[
  ['Enroll him, because only parental permission is legally required', 'Assent from children capable of giving it is required in research, and dissent should usually be honored when there is no direct benefit.'],
  ['Enroll him in the arm with fewer blood draws', 'Assignment is randomized, and enrolling him against his wishes is not appropriate.'],
  ['Respect the boy\'s refusal to give assent and do not enroll him, while continuing standard care', 'Correct. For research without prospect of direct benefit, a child\'s refusal to assent should generally be honored even when parents give permission.'],
  ['Wait until he is 18 years old to ask again', 'His maintenance therapy will end long before then; the question is about this study now.'],
  ['Offer him a toy if he agrees to participate', 'Incentives aimed at overcoming refusal are coercive.'],
  ['Ask the institutional review board to override his refusal', 'IRBs may waive assent only in limited cases, such as when the research offers important direct benefit unavailable elsewhere.'],
  ['Enroll him, but give extra pain control for blood draws', 'This does not respect his refusal.']
 ], a:2,
 k:'Pediatric research needs parental permission plus the child\'s assent when the child is able. When the research offers no direct benefit, a child\'s dissent should generally be respected.'
},
{
 id:'et28', s:'Ethics & communication', d:'Ethics',
 q:'A 16-year-old girl comes to the clinic alone because of a sore throat and fever for 3 days. She has a 9-month-old son who is with a neighbor. She lives with her son in an apartment, supports herself with a job at a grocery store and a housing assistance program, and has not lived with her parents for 2 years. She is not married. She has not been declared emancipated by a court. Temperature is 38.6°C. There is tonsillar exudate and tender anterior cervical lymphadenopathy. A rapid streptococcal antigen test is positive. The physician recommends penicillin. While discussing treatment, she also asks the physician to give her son his scheduled vaccines today, since she brought his vaccine card. The clinic receptionist asks whether a parent or guardian of the 16-year-old must sign for her care.',
 labs:[['Rapid streptococcal antigen test','Positive']],
 ask:'Which statement about consent is most accurate in this situation?',
 c:[
  ['Only an emergency would allow treatment without parental consent', 'Strep pharyngitis is not an emergency, yet she can still consent as described.'],
  ['She needs a parent\'s consent for her own treatment, but can consent for her son', 'Being a parent and self-supporting allows her to consent for herself in most states.'],
  ['She cannot consent for herself or her son until she is 18', 'Minor parents may make decisions for their own children.'],
  ['She can consent only to treatment of sexually transmitted infections', 'Her consent rights extend beyond those limited services.'],
  ['Her parents must consent to her son\'s vaccines', 'The minor mother is her son\'s legal decision maker.'],
  ['She can consent only if a court has declared her emancipated', 'Many states recognize emancipation by circumstances (parenthood, independence) for medical consent.'],
  ['She can consent to her own treatment and to her son\'s vaccinations, because she is a parent and lives independently', 'Correct. In most US states, minors who are parents, married, in the military or financially independent may consent to their own care, and minor parents consent for their children.']
 ], a:6,
 k:'Emancipated minors (married, parents, military, self-supporting and living apart) may consent to their own care. Minor parents can consent for their children. Exact rules vary by state.'
},
{
 id:'et29', s:'Ethics & communication', d:'Behavioral science',
 q:'A 59-year-old woman with fibromyalgia, irritable bowel syndrome and chronic migraine comes to the clinic for the fourth time in 6 weeks. She brings a list of 14 symptoms and asks for a referral to a specialist for each one. She has had normal laboratory tests, colonoscopy, brain MRI and echocardiography in the past year. She says previous physicians "brushed me off." During the visit she interrupts often, and the physician notices feeling irritated and wanting to end the visit quickly. Her vital signs and examination are unchanged from prior visits. She has no weight loss, fever, night sweats or new neurologic findings. She is worried that "something serious is being missed."',
 ask:'Which approach by the physician is most likely to improve care for this patient?',
 c:[
  ['Order specialist referrals for each symptom to reassure her', 'Repeated testing and referrals reinforce worry and risk harm from incidental findings.'],
  ['See her only when she has a new objective finding', 'Symptom-contingent visits encourage more symptom reporting.'],
  ['Ignore the feelings of irritation and proceed as usual', 'Recognizing one\'s own emotional response helps the physician respond thoughtfully rather than reactively.'],
  ['Schedule regular, brief follow-up visits with the same physician, focus on function, and address one or two concerns each visit', 'Correct. Regular scheduled visits (not symptom-driven), continuity, validating her distress and focusing on function reduce unnecessary testing and improve the relationship.'],
  ['Prescribe an opioid to relieve her symptoms', 'Opioids are not effective for fibromyalgia and carry risks.'],
  ['Transfer her care to another physician because of the conflict', 'Ending a relationship is a last resort and would add to her sense of being dismissed.'],
  ['Tell her that her symptoms are psychological and there is nothing wrong with her', 'This dismisses her suffering and damages trust.']
 ], a:3,
 k:'For patients with many unexplained symptoms, use continuity, regularly scheduled visits, empathy, attention to function and limited testing. Recognize your own frustration so it does not shape the care.'
},
{
 id:'gi21', s:'Gastrointestinal', d:'Pathology',
 q:'A 61-year-old man comes to the clinic because of trouble swallowing for 4 months. At first only meat and bread stuck in his lower chest, but now he has trouble with soft foods; liquids still pass. He has lost 9 kg. He has had heartburn several times a week for over 20 years and treated it with over-the-counter antacids. He has never had an endoscopy. He has hypertension and obesity. He smoked a pack of cigarettes daily for 25 years and quit 10 years ago. He drinks 1–2 beers on weekends. There is no family history of cancer. Vital signs are normal. Body mass index is 34 kg/m². Examination shows no lymphadenopathy, and the abdomen is soft without masses. Upper endoscopy shows salmon-colored mucosa extending 6 cm above the gastroesophageal junction and an ulcerated, friable mass at the distal end of that segment. Biopsies are taken.',
 labs:[['Hemoglobin','11.2 g/dL'],['Mean corpuscular volume','76 fL'],['Ferritin','9 ng/mL'],['Albumin','3.2 g/dL'],['Calcium','9.0 mg/dL']],
 ask:'Biopsy of the mass is most likely to show which type of tumor?',
 c:[
  ['Small cell carcinoma', 'Rare in the esophagus.'],
  ['Adenocarcinoma arising from intestinal metaplasia', 'Correct. Chronic reflux causes Barrett esophagus (columnar metaplasia with goblet cells), which can progress through dysplasia to adenocarcinoma in the distal esophagus. Obesity, white race and male sex are risk factors.'],
  ['Leiomyoma', 'A benign smooth muscle tumor covered by normal mucosa, not ulcerated metaplastic mucosa.'],
  ['Signet ring cell carcinoma of the stomach', 'The mass is in the esophagus above the junction, at the end of a Barrett segment.'],
  ['MALT lymphoma', 'Typically gastric and linked to H. pylori.'],
  ['Gastrointestinal stromal tumor', 'GIST arises from interstitial cells of Cajal and usually occurs in the stomach as a submucosal mass.'],
  ['Squamous cell carcinoma', 'Squamous cancer usually occurs in the upper or middle esophagus and is linked to smoking, alcohol, hot liquids and achalasia, not long-standing reflux.']
 ], a:1,
 k:'Distal esophageal adenocarcinoma arises from Barrett metaplasia due to chronic GERD (risk: obesity, male, white). Squamous cell carcinoma affects the upper and middle esophagus and is linked to smoking and alcohol.'
},
{
 id:'gi22', s:'Gastrointestinal', d:'Physiology',
 q:'Investigators study acid secretion in isolated gastric glands from a rabbit. Parietal cell acid output is measured by the accumulation of a weak base inside the glands. Adding histamine increases acid output 4-fold. Adding gastrin alone increases it slightly, but gastrin added to glands that also contain enterochromaffin-like cells increases acid output much more, and this larger effect is blocked by famotidine. Acetylcholine increases acid output, and this effect is blocked by atropine but not by famotidine. When histamine and acetylcholine are added together, acid output rises far more than the sum of their separate effects. Omeprazole abolishes the response to all agents. The investigators then measure intracellular messengers in parietal cells after each agent. A medical student is asked to predict the second messenger for each agent.',
 ex:[{t:'bar',title:'Acid secretion by isolated gastric glands',cats:['Control','Histamine','Acetylcholine','Histamine + acetylcholine','Histamine + omeprazole'],series:[{name:'Acid output (relative units)',vals:[1,4,2.5,11,0.2]}],y:{label:'Relative units',min:0,max:12,step:2}}],
 ask:'Which statement best describes how these agents stimulate the parietal cell?',
 c:[
  ['Gastrin acts mainly by stimulating somatostatin release', 'Somatostatin inhibits acid secretion.'],
  ['Histamine acts through Gi to lower cAMP', 'Gi-linked receptors, such as those for prostaglandin E2 and somatostatin, reduce acid secretion.'],
  ['Acetylcholine acts through a ligand-gated ion channel', 'That is the nicotinic receptor; parietal cells use M3 (Gq).'],
  ['All three act through cAMP', 'Only histamine (H2, Gs) raises cAMP.'],
  ['Histamine acts through H2 receptors and cAMP, while acetylcholine (M3) and gastrin (CCK-B) act through Gq and calcium, which together potentiate acid secretion', 'Correct. Different second-messenger pathways (cAMP and Ca2+) synergize. Gastrin acts largely by releasing histamine from ECL cells, which is why famotidine blunts its effect.'],
  ['Acetylcholine acts through H2 receptors', 'Acetylcholine acts on M3 muscarinic receptors, blocked by atropine.'],
  ['Omeprazole blocks the histamine receptor', 'Omeprazole irreversibly blocks H+/K+-ATPase, the final common step.']
 ], a:4,
 k:'Parietal cell acid: histamine (H2, Gs, cAMP), acetylcholine (M3, Gq, Ca2+) and gastrin (CCK-B, Gq, and indirectly by ECL histamine release) potentiate each other; proton pump inhibitors block the final H+/K+-ATPase step.'
},
{
 id:'gi23', s:'Gastrointestinal', d:'Microbiology',
 q:'A 28-year-old man comes to the clinic because of fatigue, nausea and yellow eyes for 5 days. Two weeks before symptom onset he returned from a 3-week backpacking trip through rural Central America, where he ate street food and drank local water. He had a mild fever and muscle aches before the jaundice started, and now his urine is dark and his stools are pale. He has no history of liver disease, takes no medications, drinks alcohol socially and has not injected drugs or had new sexual partners. He received no vaccines before travel. Temperature is 37.9°C. There is scleral icterus and mild tender hepatomegaly. There is no asterixis. Several other travelers on the same trip have had similar symptoms.',
 labs:[['Total bilirubin','6.4 mg/dL'],['Direct bilirubin','4.8 mg/dL'],['AST','1,620 U/L'],['ALT','2,140 U/L'],['Alkaline phosphatase','210 U/L'],['INR','1.2'],['Anti-HAV IgM','Positive'],['HBsAg','Negative'],['Anti-HBc IgM','Negative'],['Anti-HCV','Negative']],
 ask:'Which statement about this infection is most accurate?',
 c:[
  ['It is caused by a flavivirus that becomes chronic in most people', 'Hepatitis C is a flavivirus that becomes chronic in most people; spread is through blood.'],
  ['It is most dangerous in pregnant women, with high mortality', 'This describes hepatitis E, which is also fecal-oral.'],
  ['It is caused by a DNA virus that often becomes chronic in adults', 'This describes hepatitis B, but chronicity is uncommon after adult infection, and serology is negative.'],
  ['It is spread mainly by sexual contact and blood transfusion', 'Although sexual spread can occur, the fecal-oral route predominates.'],
  ['It requires coinfection with hepatitis B to replicate', 'Hepatitis D requires HBsAg.'],
  ['It is best treated with direct-acting antivirals', 'Hepatitis A is self-limited and needs supportive care only.'],
  ['It is caused by a nonenveloped picornavirus spread by the fecal-oral route that does not cause chronic infection', 'Correct. Hepatitis A is a nonenveloped single-stranded RNA virus that is acid stable, spreads through contaminated food and water, and resolves without chronic carriage. Vaccination prevents it.']
 ], a:6,
 k:'Hepatitis A: fecal-oral, nonenveloped RNA picornavirus, acute hepatitis with anti-HAV IgM, no chronic state; prevent with vaccination for travelers.'
},
{
 id:'gi24', s:'Gastrointestinal', d:'Histology',
 q:'A 54-year-old man comes to the clinic for evaluation of heartburn that has occurred most days for 12 years. Symptoms are worse after large meals and when he lies down at night, and he sometimes wakes with a sour taste and coughing. Omeprazole helps, but he takes it only when symptoms are bad. He has no trouble swallowing, vomiting, black stools or weight loss. He has hypertension treated with amlodipine and obstructive sleep apnea treated with CPAP. He smoked a pack a day for 15 years and quit 8 years ago, and he drinks two glasses of wine most evenings. His father had "stomach problems." Temperature is 36.7°C, pulse is 76/min, respirations are 14/min, blood pressure is 138/84 mm Hg and oxygen saturation is 97% on room air. Body mass index is 36 kg/m². The abdomen is obese, soft and nontender, without masses or organomegaly. Stool is negative for occult blood. Because of his long history of reflux, male sex, age over 50 and obesity, upper endoscopy is performed. It shows tongues of salmon-pink mucosa extending 4 cm above the gastroesophageal junction into the distal esophagus, with no masses or ulcers. Biopsies are taken from four quadrants every 2 cm.',
 labs:[['Hemoglobin','14.6 g/dL'],['Mean corpuscular volume','88 fL'],['Albumin','4.2 g/dL'],['H. pylori stool antigen','Negative']],
 ask:'Which histologic finding in the biopsy specimens confirms the diagnosis suggested by the endoscopy?',
 c:[
  ['More than 15 eosinophils per high-power field', 'This defines eosinophilic esophagitis, which causes food impaction and rings.'],
  ['Keratinized stratified squamous epithelium', 'The normal esophagus is nonkeratinized; keratinization occurs in skin or some oral lesions.'],
  ['Loss of myenteric ganglion cells', 'This is achalasia, a motility disorder diagnosed by manometry.'],
  ['Gastric-type epithelium with parietal cells but no goblet cells', 'Many US guidelines require goblet cells (intestinal metaplasia) to diagnose Barrett esophagus.'],
  ['Large cells with multiple nuclei and intranuclear inclusions', 'These suggest herpes esophagitis.'],
  ['Columnar epithelium with goblet cells replacing the normal stratified squamous epithelium', 'Correct. Barrett esophagus is intestinal metaplasia: nonkeratinized stratified squamous epithelium is replaced by columnar cells with goblet cells, a reversible adaptation to acid that raises adenocarcinoma risk.'],
  ['Basal cell hyperplasia and elongated papillae only', 'These are features of reflux esophagitis without metaplasia.']
 ], a:5,
 k:'Barrett esophagus is intestinal metaplasia of the distal esophagus (columnar epithelium with goblet cells) due to chronic GERD; it is a precursor of esophageal adenocarcinoma and needs surveillance.'
},
{
 id:'gi25', s:'Gastrointestinal', d:'Pathology',
 q:'A 26-year-old woman is brought to the emergency department 2 hours after vomiting bright red blood. She attended a party last night where she drank heavily, and this morning she had repeated forceful retching and vomiting of food and bile for about an hour. The last few episodes contained streaks and then about a half cup of bright red blood. She has had no black stools, abdominal pain, chest pain or trouble swallowing. She has no history of liver disease, ulcers or bleeding disorders, and she takes only an oral contraceptive. She drinks heavily about once a month. She has never been pregnant. Temperature is 37.0°C, pulse is 104/min, respirations are 16/min, blood pressure is 118/74 mm Hg lying and 112/72 mm Hg standing, and oxygen saturation is 99%. Her mucous membranes are dry. The chest is clear with no crepitus in the neck or chest wall. The abdomen is soft with mild epigastric tenderness. There are no stigmata of chronic liver disease. She is given IV fluids and ondansetron, and her vomiting stops. Upper endoscopy is performed the next morning.',
 labs:[['Hemoglobin','12.8 g/dL'],['Platelet count','246,000/mm³'],['INR','1.0'],['BUN','24 mg/dL'],['Creatinine','0.8 mg/dL'],['Lipase','40 U/L'],['hCG','Negative'],['Blood alcohol','62 mg/dL']],
 ask:'Endoscopy is most likely to show which finding?',
 c:[
  ['A longitudinal mucosal tear at the gastroesophageal junction', 'Correct. Mallory-Weiss syndrome is a superficial mucosal laceration from forceful retching, usually after binge drinking or vomiting; most stop bleeding on their own.'],
  ['Diffuse hemorrhagic gastritis', 'Acute erosive gastritis can follow alcohol, but the sequence of retching then bleeding points to a tear.'],
  ['An ulcerated mass at the gastroesophageal junction', 'Cancer would cause progressive dysphagia and weight loss.'],
  ['A deep ulcer in the posterior duodenal bulb', 'Duodenal ulcers usually cause melena and epigastric pain without the retching sequence.'],
  ['A full-thickness esophageal perforation', 'Boerhaave syndrome causes severe chest pain, subcutaneous emphysema and shock, not a small, self-limited bleed.'],
  ['Dilated submucosal veins in the distal esophagus', 'Varices occur with portal hypertension from cirrhosis, which she does not have.'],
  ['Dilated tortuous submucosal arteries in the stomach (Dieulafoy lesion)', 'A Dieulafoy lesion causes sudden massive bleeding unrelated to retching.']
 ], a:0,
 k:'Mallory-Weiss tear: superficial longitudinal laceration at the gastroesophageal junction after forceful retching, causing painless hematemesis that usually stops on its own. Boerhaave is a transmural rupture with mediastinitis.'
},
{
 id:'gi26', s:'Gastrointestinal', d:'Anatomy',
 q:'A 47-year-old man is brought to the emergency department after vomiting a large amount of blood and passing black stools. He has had epigastric pain after meals for 2 months and has been taking ibuprofen daily for back pain. He has no history of liver disease. Pulse is 124/min and blood pressure is 86/52 mm Hg. He is resuscitated with crystalloid and red cells. Upper endoscopy shows a large, deep ulcer on the posterior wall of the body of the stomach along the greater curvature side near the fundus, with an exposed visible vessel. Endoscopic therapy fails to control bleeding, and interventional radiology performs angiography. Contrast injected into the celiac trunk shows extravasation from a branch that arises from the splenic artery and runs to the fundus and upper greater curvature of the stomach. The radiologist explains that embolizing this vessel is safe because the stomach has a rich collateral supply. The patient\'s pulse decreases to 92/min after embolization.',
 labs:[['Hemoglobin on arrival','6.4 g/dL'],['BUN','58 mg/dL'],['Creatinine','1.1 mg/dL'],['INR','1.1'],['Platelet count','212,000/mm³'],['H. pylori stool antigen','Positive']],
 ask:'Which artery is most likely bleeding?',
 c:[
  ['Gastroduodenal artery', 'This bleeds from posterior duodenal ulcers, not gastric fundal ulcers.'],
  ['Short gastric artery', 'Correct. Short gastric arteries arise from the splenic artery and supply the fundus and upper greater curvature. They have poor anastomoses, so the fundus is vulnerable if the splenic artery is occluded.'],
  ['Right gastric artery', 'This arises from the proper hepatic artery and supplies the lower lesser curvature.'],
  ['Inferior phrenic artery', 'This mainly supplies the diaphragm, although it can give small esophageal branches.'],
  ['Left gastric artery', 'This runs along the lesser curvature and is the usual source of lesser-curvature gastric ulcer bleeding.'],
  ['Superior mesenteric artery', 'This supplies midgut structures, not the stomach.'],
  ['Right gastroepiploic artery', 'This arises from the gastroduodenal artery and supplies the lower greater curvature.']
 ], a:1,
 k:'Celiac trunk: left gastric (lesser curvature), splenic (short gastrics to fundus, left gastroepiploic, pancreas) and common hepatic (gastroduodenal, right gastroepiploic, proper hepatic). Posterior duodenal ulcers erode the gastroduodenal artery.'
},
{
 id:'gi27', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 48-year-old woman is referred because of mildly elevated liver enzymes found on routine testing. She has no symptoms. She has type 2 diabetes treated with metformin, hypertension treated with lisinopril, and hypertriglyceridemia. She drinks alcohol only at holidays (about 4 drinks per year) and has never used injection drugs or had a blood transfusion. She takes no supplements or herbal products. Her mother had "a fatty liver." Temperature is 36.8°C, pulse is 78/min and blood pressure is 136/86 mm Hg. Body mass index is 38 kg/m², with central obesity and acanthosis nigricans of the neck. The liver edge is palpable 2 cm below the costal margin and is smooth and nontender. There is no splenomegaly, jaundice, ascites or spider angiomas. Ultrasonography shows a diffusely echogenic liver. A liver biopsy is performed because of concern for fibrosis. It shows large fat droplets in more than 30% of hepatocytes, ballooning degeneration, scattered lobular inflammation and pericellular fibrosis.',
 labs:[['AST','58 U/L'],['ALT','84 U/L'],['Alkaline phosphatase','96 U/L'],['Total bilirubin','0.8 mg/dL'],['Albumin','4.1 g/dL'],['Platelet count','198,000/mm³'],['Hemoglobin A1c','8.1%'],['Triglycerides','310 mg/dL'],['Ferritin','220 ng/mL'],['Hepatitis B and C serology','Negative']],
 ask:'Which metabolic change most directly contributes to fat accumulation in her hepatocytes?',
 c:[
  ['Deficiency of apolipoprotein B-100 prevents VLDL export', 'Hepatic steatosis can occur in hypobetalipoproteinemia, but her triglycerides are high and this is not the usual mechanism.'],
  ['Increased NADH from ethanol metabolism inhibits fatty acid oxidation', 'This mechanism drives alcoholic fatty liver; her alcohol intake is negligible.'],
  ['Increased fatty acid oxidation in mitochondria', 'More oxidation would reduce fat accumulation.'],
  ['Deficiency of lipoprotein lipase', 'This causes chylomicronemia and pancreatitis, not fatty liver from insulin resistance.'],
  ['Insulin resistance increases release of free fatty acids from adipose tissue, which the liver takes up and esterifies into triglyceride faster than it can export them', 'Correct. In metabolic dysfunction-associated steatotic liver disease, insulin resistance fails to suppress lipolysis, flooding the liver with fatty acids, while hyperinsulinemia also drives hepatic de novo lipogenesis.'],
  ['Iron overload damages hepatocyte mitochondria', 'Ferritin is mildly elevated, a common inflammatory finding in fatty liver, not hemochromatosis.'],
  ['Copper accumulation from defective biliary excretion', 'This is Wilson disease, typically in younger patients.']
 ], a:4,
 k:'Metabolic dysfunction-associated steatotic liver disease (formerly NAFLD) is driven by insulin resistance, which increases fatty acid delivery to the liver and de novo lipogenesis; ALT is usually greater than AST, and steatohepatitis can progress to cirrhosis.'
},
{
 id:'gi28', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 72-year-old woman comes to the clinic because of fatigue, numbness in her feet and unsteadiness for 6 months. She has fallen twice at night. She has taken omeprazole 40 mg daily for 9 years after an episode of esophagitis, and she has never tried stopping it. She also takes amlodipine for hypertension and has osteoporosis. She eats a varied diet including meat and dairy. She drinks no alcohol. Pulse is 88/min and blood pressure is 128/76 mm Hg. Conjunctivae are pale. Vibration and joint position sense are reduced in both feet, and the Romberg sign is positive. Ankle reflexes are absent. Her tongue is smooth and red. A bone density scan from last year showed a T-score of −2.8 at the hip. Her physician reviews the risks of long-term therapy with her current acid-reducing medication.',
 labs:[['Hemoglobin','9.8 g/dL'],['Mean corpuscular volume','112 fL'],['Leukocyte count','4,200/mm³ with hypersegmented neutrophils'],['Vitamin B12','138 pg/mL (low)'],['Methylmalonic acid','Elevated'],['Folate','12 ng/mL'],['Magnesium','1.4 mg/dL (low)'],['Intrinsic factor antibodies','Negative']],
 ask:'Which mechanism best explains this patient\'s vitamin deficiency?',
 c:[
  ['Antibodies destroy parietal cells and intrinsic factor', 'This is pernicious anemia, and intrinsic factor antibodies are negative.'],
  ['Dietary deficiency from a vegan diet', 'She eats meat and dairy.'],
  ['The drug inhibits dihydrofolate reductase', 'This is methotrexate or trimethoprim, which causes folate-related macrocytosis.'],
  ['Low gastric acid reduces release of vitamin B12 from food proteins so it cannot bind its carrier proteins', 'Correct. Acid and pepsin free dietary B12 from protein. Long-term proton pump inhibitor use impairs this step, causing deficiency. PPIs also are linked to hypomagnesemia, fractures and C. difficile infection.'],
  ['Bacterial overgrowth consumes B12 in the terminal ileum', 'Low acid can permit some overgrowth, but impaired release from food protein is the main mechanism.'],
  ['The drug directly inhibits ileal B12 receptors', 'PPIs do not block the cubilin receptor in the ileum.'],
  ['Pancreatic insufficiency prevents release of B12 from R-binders', 'This occurs in chronic pancreatitis, which she does not have.']
 ], a:3,
 k:'Long-term proton pump inhibitors can cause vitamin B12 deficiency (less acid to free B12 from food), hypomagnesemia, osteoporotic fractures, C. difficile infection and pneumonia. Reassess the need for long-term use.'
},
{
 id:'gi29', s:'Gastrointestinal', d:'Pathology',
 q:'A 58-year-old man is brought to the emergency department 3 hours after the sudden onset of severe chest pain that began after an episode of violent vomiting. He had been drinking heavily all evening at a wedding and vomited several times. The pain is in the lower chest and upper abdomen, radiates to his back and is worse with swallowing. He has hypertension and drinks about 6 beers daily. He has no history of heart disease. Temperature is 38.4°C, pulse is 126/min, respirations are 28/min, blood pressure is 92/58 mm Hg and oxygen saturation is 93% on room air. He appears ill and sweaty. Crepitus is felt in the soft tissues at the base of the neck. A crunching sound synchronous with the heartbeat is heard over the precordium. Breath sounds are reduced at the left base. The abdomen is tender in the epigastrium with guarding. An ECG shows sinus tachycardia without ST elevation. Chest x-ray shows air in the mediastinum and a left pleural effusion. CT with water-soluble oral contrast shows contrast leaking from the distal left esophagus into the mediastinum.',
 labs:[['Leukocyte count','18,900/mm³'],['Hemoglobin','15.1 g/dL'],['Lipase','52 U/L'],['Troponin I','Under 0.01 ng/mL'],['Lactate','3.8 mmol/L'],['Pleural fluid amylase','Elevated (salivary type)'],['Pleural fluid pH','6.4']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Spontaneous pneumothorax', 'This does not cause mediastinitis or contrast leak.'],
  ['Perforated duodenal ulcer', 'This causes free air under the diaphragm, not mediastinal air with esophageal contrast leak.'],
  ['Spontaneous transmural rupture of the esophagus', 'Correct. Boerhaave syndrome is a full-thickness tear, usually of the left distal esophagus, after forceful vomiting. It causes pneumomediastinum, subcutaneous emphysema, mediastinitis, an acidic effusion with high salivary amylase, and sepsis; it needs urgent surgery.'],
  ['Acute pancreatitis', 'Lipase is normal, and pancreatitis does not cause pneumomediastinum.'],
  ['Mallory-Weiss tear', 'This is a superficial mucosal tear causing hematemesis without perforation or mediastinal air.'],
  ['Inferior wall myocardial infarction', 'The ECG and troponin do not support MI.'],
  ['Aortic dissection', 'Dissection causes tearing pain but not mediastinal air or contrast leaking from the esophagus.']
 ], a:2,
 k:'Boerhaave syndrome: transmural esophageal rupture after forceful vomiting, usually left posterolateral distal esophagus; chest pain, subcutaneous emphysema, Hamman crunch, pneumomediastinum and left effusion. A surgical emergency.'
},
{
 id:'gi30', s:'Gastrointestinal', d:'Physiology',
 q:'In a physiology laboratory, a healthy volunteer has a tube placed into the duodenum, and duodenal and pancreatic secretions are collected through a second tube placed near the ampulla. Hydrochloric acid at a pH of 2.5 is infused into the duodenum at a constant rate. Within minutes the volume of pancreatic secretion rises sharply, and the fluid becomes very rich in bicarbonate, while its enzyme content changes little. Gastric emptying slows. When the duodenal infusion is changed to a solution of fatty acids and amino acids at neutral pH, pancreatic fluid becomes rich in enzymes, and the gallbladder contracts on ultrasonography. The volunteer is then given an IV infusion of a hormone, which reproduces the response to duodenal acid. The investigators note that this hormone also lowers gastric acid secretion and stimulates bile duct cells to secrete bicarbonate-rich fluid.',
 ex:[{t:'line',title:'Pancreatic bicarbonate output',x:{label:'Time (minutes)',min:0,max:60,step:10},y:{label:'Bicarbonate (mEq/15 min)',min:0,max:8,step:2},series:[{name:'Duodenal acid infusion',pts:[[0,0.5],[10,0.6],[15,4.8],[30,6.9],[45,7.1],[60,7]]},{name:'Duodenal fat and amino acids',pts:[[0,0.5],[10,0.6],[15,1.2],[30,1.6],[45,1.7],[60,1.7]],dash:true}],marks:[{x:10,y:0.6,label:'Infusion starts'}]}],
 labs:[['Duodenal pH during acid infusion','2.6'],['Pancreatic fluid bicarbonate (acid infusion)','125 mEq/L'],['Pancreatic fluid bicarbonate (fat infusion)','45 mEq/L']],
 ask:'Which cell type releases the hormone that mediates the response to duodenal acid?',
 c:[
  ['L cells of the ileum', 'L cells release GLP-1 and peptide YY.'],
  ['S cells of the duodenum', 'Correct. Secretin from duodenal S cells responds to acid (pH under about 4.5) and stimulates bicarbonate secretion by pancreatic and biliary ductal cells through cAMP, while inhibiting gastric acid.'],
  ['D cells of the stomach and pancreas', 'D cells release somatostatin, which inhibits most GI secretions.'],
  ['I cells of the duodenum and jejunum', 'I cells release cholecystokinin in response to fat and protein, causing enzyme secretion and gallbladder contraction.'],
  ['G cells of the gastric antrum', 'G cells release gastrin, which stimulates acid secretion.'],
  ['K cells of the duodenum', 'K cells release GIP, which stimulates insulin release.'],
  ['M cells of the duodenum', 'M cells release motilin, which drives the migrating motor complex during fasting.']
 ], a:1,
 k:'Secretin (duodenal S cells) responds to acid in the duodenum and stimulates bicarbonate secretion from pancreatic and biliary duct cells while reducing gastric acid; CCK (I cells) responds to fat and protein to release enzymes and contract the gallbladder.'
},
{
 id:'gi31', s:'Gastrointestinal', d:'Microbiology',
 q:'A 52-year-old man is seen for a routine visit. He feels well. He injected heroin for several years in his 20s but has been in recovery for 25 years. He had a blood transfusion after a car crash in 1988. He drinks 2 beers on weekends. He has no history of jaundice. Vital signs are normal. There are no stigmata of chronic liver disease. One-time screening for a bloodborne infection is recommended for all adults, and his result is positive. Follow-up testing is performed. The physician explains that this virus becomes chronic in most people because its RNA polymerase lacks proofreading, so it constantly changes its envelope proteins and escapes antibodies. Liver elastography shows moderate fibrosis. He is started on an 8-week course of oral antiviral therapy.',
 labs:[['Anti-HCV antibody','Positive'],['HCV RNA','2.4 million IU/mL'],['HCV genotype','1a'],['HBsAg','Negative'],['Anti-HBs','Negative'],['HIV antigen/antibody','Negative'],['ALT','76 U/L'],['AST','62 U/L'],['Platelet count','168,000/mm³'],['Albumin','4.0 g/dL']],
 ask:'Which feature of this virus best explains why no vaccine exists and why most infections become chronic?',
 c:[
  ['A polysaccharide capsule that blocks complement', 'Viruses do not have polysaccharide capsules.'],
  ['A defective envelope that requires another virus to replicate', 'This is hepatitis D.'],
  ['Reassortment of a segmented genome', 'Influenza reassorts segments; HCV is not segmented.'],
  ['Integration of its DNA into the host genome', 'Hepatitis B DNA can integrate; HCV is an RNA virus that does not integrate.'],
  ['Latency in sensory ganglia', 'Herpesviruses establish latency in neurons.'],
  ['High mutation rate in its hypervariable envelope regions from an RNA-dependent RNA polymerase without proofreading', 'Correct. Hepatitis C (a flavivirus) forms quasispecies that escape neutralizing antibodies, leading to chronic infection in most people and frustrating vaccine development.'],
  ['Production of a superantigen', 'Superantigens are bacterial toxins.']
 ], a:5,
 k:'Hepatitis C: enveloped RNA flavivirus spread by blood, chronic in most adults because hypervariable envelope proteins escape antibodies; no vaccine, but direct-acting antivirals cure over 95%.'
},
{
 id:'gp21', s:'General principles', d:'Pharmacology',
 q:'A pharmaceutical company develops a new oral opioid analgesic. In a phase 1 study, healthy volunteers receive 10 mg IV on one day and 40 mg orally on another day, and plasma concentrations are measured. The area under the concentration-time curve after the oral dose is the same as that after the IV dose. The drug is well absorbed from the gut, with more than 95% of the oral dose crossing the intestinal wall into the portal vein, yet only a small fraction reaches the systemic circulation unchanged. Large amounts of an inactive glucuronide metabolite appear in portal blood after oral, but not IV, dosing. In a separate study, volunteers with cirrhosis and a portosystemic shunt have a much higher area under the curve after the same oral dose and become very drowsy.',
 ex:[{t:'line',title:'Plasma concentration after IV and oral doses',x:{label:'Hours',min:0,max:8,step:1},y:{label:'Concentration (ng/mL)',min:0,max:60,step:10},series:[{name:'10 mg IV',pts:[[0,55],[1,36],[2,24],[3,16],[4,11],[6,5],[8,2]]},{name:'40 mg oral',pts:[[0,0],[0.5,14],[1,22],[2,21],[3,15],[4,11],[6,5],[8,2]],dash:true}]}],
 ask:'What is the oral bioavailability of this drug, and which process mainly limits it?',
 c:[
  ['25%, limited by P-glycoprotein efflux into the gut lumen', 'Efflux would reduce the amount reaching portal blood, which is not the case here.'],
  ['4%, limited by renal excretion', 'Renal excretion affects clearance after the drug reaches the circulation, not bioavailability.'],
  ['75%, limited by plasma protein binding', 'Protein binding does not determine bioavailability.'],
  ['40%, limited by first-pass metabolism', 'The dose ratio gives 25%.'],
  ['25%, limited by poor absorption across the gut wall', 'More than 95% crosses into the portal vein, so absorption is not limiting.'],
  ['100%, because the AUCs are equal', 'The AUCs are equal only because 4 times as much was given orally.'],
  ['25%, limited by first-pass metabolism in the liver', 'Correct. F = (AUC oral × IV dose)/(AUC IV × oral dose) = 10/40 = 25%. Absorption is nearly complete, so hepatic first-pass glucuronidation limits it; portosystemic shunting bypasses this, raising levels.']
 ], a:6,
 k:'Bioavailability F = (AUC oral/dose oral) ÷ (AUC IV/dose IV). Drugs with high hepatic extraction (morphine, propranolol, nitroglycerin) have low oral bioavailability from first-pass metabolism, which rises with cirrhosis or shunts.'
},
{
 id:'gp22', s:'General principles', d:'Pharmacology',
 q:'A 19-year-old college student is brought to the emergency department by friends 3 hours after he ate seeds from a plant growing near a campus building, hoping to experience hallucinations. He is agitated, picking at the air and talking to people who are not there. He has no medical history and takes no medications. Temperature is 39.2°C, pulse is 138/min, respirations are 22/min and blood pressure is 152/90 mm Hg. Oxygen saturation is 98%. His skin is flushed, hot and completely dry, including the axillae. The pupils are 8 mm and poorly reactive. Mucous membranes are dry. Bowel sounds are absent. The bladder is distended and palpable above the pubis, and a catheter returns 900 mL of urine. Reflexes are normal and there is no clonus or rigidity. An ECG shows sinus tachycardia with a normal QRS duration.',
 labs:[['Sodium','141 mEq/L'],['Glucose','108 mg/dL'],['Creatine kinase','480 U/L'],['Acetaminophen','Undetectable'],['Salicylate','Undetectable'],['Urine drug screen','Negative']],
 ask:'This patient\'s findings are best explained by blockade of which receptor?',
 c:[
  ['Dopamine D2 receptors', 'D2 blockade causes extrapyramidal effects and, rarely, neuroleptic malignant syndrome with rigidity.'],
  ['GABA-A receptors', 'Positive modulation causes sedation, not agitation and hyperthermia.'],
  ['Serotonin 5-HT2A receptors', 'Agonism causes hallucinations (LSD) but not dry skin and urinary retention.'],
  ['Muscarinic acetylcholine receptors', 'Correct. Jimsonweed (Datura) seeds contain atropine and scopolamine. Anticholinergic toxicity: hot and dry skin, flushing, mydriasis, delirium, tachycardia, urinary retention and absent bowel sounds.'],
  ['α1-adrenergic receptors', 'Blockade causes hypotension and nasal congestion.'],
  ['Nicotinic acetylcholine receptors at the neuromuscular junction', 'Blockade causes paralysis, not this syndrome.'],
  ['β2-adrenergic receptors', 'Blockade causes bronchospasm, not this picture.']
 ], a:3,
 k:'Anticholinergic toxidrome ("hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter, full as a flask"): dry skin is the key difference from sympathomimetic toxicity, which causes sweating.'
},
{
 id:'gp23', s:'General principles', d:'Microbiology',
 q:'A microbiology student is given an unknown bacterial isolate from a patient\'s wound and performs a Gram stain. She heat-fixes a smear, floods it with crystal violet, then adds Gram\'s iodine, which forms a large crystal violet-iodine complex inside the cells. She then rinses the slide briefly with an acetone-alcohol decolorizer and counterstains with safranin. Under the microscope, the cocci appear deep purple. Her lab partner, testing a different isolate, sees pink rods. The instructor asks the students to explain the structural basis of the staining difference and to predict which isolate would be susceptible to lysozyme and which would have an outer membrane containing lipopolysaccharide. The instructor also notes that a third organism, taken from a patient with pneumonia, does not stain well with either dye because of mycolic acids in its envelope, and needs a different stain.',
 ex:[{t:'table',title:'Gram stain results',head:['Isolate','Shape','Color after staining','Lysozyme susceptibility'],rows:[['1','Cocci in clusters','Purple','?'],['2','Rods','Pink','?'],['3','Thin beaded rods','Stains poorly','Not tested']]}],
 ask:'Which structural feature explains why isolate 1 retains the crystal violet-iodine complex?',
 c:[
  ['An outer membrane containing lipopolysaccharide', 'This is a feature of gram-negative bacteria, which lose the dye.'],
  ['Absence of a cell wall', 'Mycoplasma lacks a wall and does not Gram stain.'],
  ['Sterols in the cytoplasmic membrane', 'Sterols are found in Mycoplasma membranes and fungi.'],
  ['A periplasmic space containing β-lactamase', 'The periplasmic space is a gram-negative feature.'],
  ['A thick, highly cross-linked peptidoglycan layer that traps the dye complex when the decolorizer dehydrates it', 'Correct. Gram-positive bacteria have a thick peptidoglycan wall with teichoic acids. Alcohol dehydrates and tightens it, trapping the complex. Gram-negatives have a thin peptidoglycan layer and an outer membrane that alcohol disrupts.'],
  ['A polysaccharide capsule', 'Capsules do not determine Gram stain results.'],
  ['Mycolic acids in the cell envelope', 'These are found in mycobacteria, which need acid-fast staining.']
 ], a:4,
 k:'Gram-positive bacteria have thick peptidoglycan (with teichoic acids) that retains crystal violet; gram-negatives have thin peptidoglycan and an LPS outer membrane. Mycobacteria (mycolic acids), Mycoplasma (no wall) and spirochetes stain poorly.'
},
{
 id:'gp24', s:'General principles', d:'Histology',
 q:'In a study of cell injury, rat hepatocytes are cultured and exposed to a mild, brief period of hypoxia for 20 minutes, then returned to normal oxygen. During hypoxia, ATP levels fall by 60%. Electron microscopy at the end of the hypoxic period shows cell swelling, blebs on the plasma membrane, loss of microvilli, dilated endoplasmic reticulum with detached ribosomes and clumping of nuclear chromatin. Light microscopy shows pale, swollen cells with small clear vacuoles in the cytoplasm. Mitochondria are swollen but contain no amorphous densities, the plasma membrane is intact, lysosomes are intact, and no enzymes leak into the culture medium. One hour after normal oxygen is restored, the cells look normal and ATP levels have recovered. A second culture exposed to severe hypoxia for 3 hours develops large calcium-rich densities in mitochondria and leaks lactate dehydrogenase into the medium.',
 ex:[{t:'bar',title:'Cell ATP and enzyme leak',cats:['Baseline','20-min hypoxia','1 h after reoxygenation','3-h hypoxia'],series:[{name:'ATP (% of baseline)',vals:[100,40,95,8]},{name:'LDH in medium (% of total)',vals:[2,3,2,64]}],y:{label:'Percent',min:0,max:100,step:20}}],
 ask:'Which mechanism best explains the cell swelling after 20 minutes of hypoxia?',
 c:[
  ['Large amorphous densities in mitochondria', 'These indicate irreversible injury, seen only after severe hypoxia.'],
  ['Increased protein synthesis on ribosomes', 'Ribosomes detach from the ER, reducing protein synthesis.'],
  ['Reduced activity of the plasma membrane Na+/K+-ATPase, allowing sodium and water to enter the cell', 'Correct. Low ATP impairs the sodium pump, so sodium and water accumulate, causing cellular swelling (hydropic change), the earliest sign of reversible injury.'],
  ['Rupture of lysosomes releasing hydrolytic enzymes', 'This occurs in irreversible injury.'],
  ['Increased anaerobic glycolysis raising intracellular pH', 'Anaerobic glycolysis produces lactate and lowers pH.'],
  ['Accumulation of lipid droplets from impaired fat export', 'Fatty change can occur but does not explain the clear watery swelling here.'],
  ['Activation of caspases leading to apoptosis', 'Apoptosis causes cell shrinkage, not swelling.']
 ], a:2,
 k:'Reversible injury: ATP depletion → Na+/K+-ATPase failure → cellular swelling, blebs, ER dilation and ribosome detachment. Irreversible injury: membrane damage, lysosomal rupture, mitochondrial amorphous densities and enzyme leakage.'
},
{
 id:'gp25', s:'General principles', d:'Pharmacology',
 q:'A 68-year-old man is admitted with a serious infection caused by a gram-negative organism. The infectious disease team recommends an IV antibiotic that is eliminated almost entirely unchanged by the kidneys. The pharmacist reviews the drug\'s properties: volume of distribution 0.3 L/kg, half-life 2 hours in patients with normal kidney function, and a target average steady-state plasma concentration of 10 mg/L. The patient weighs 80 kg. His creatinine clearance is 100 mL/min, and the drug\'s clearance in this patient is estimated at 6 L/hour. The drug will be given by continuous IV infusion. The pharmacist is asked to calculate the infusion rate needed to maintain the target concentration, assuming 100% bioavailability for IV use.',
 labs:[['Weight','80 kg'],['Creatinine','0.9 mg/dL'],['Creatinine clearance','100 mL/min'],['Drug clearance','6 L/h'],['Target steady-state concentration','10 mg/L']],
 ask:'What maintenance infusion rate will achieve the target concentration?',
 c:[
  ['60 mg/hour', 'Correct. Maintenance rate = clearance × target concentration = 6 L/h × 10 mg/L = 60 mg/h.'],
  ['30 mg/hour', 'This halves the correct value, as if using the half-life in place of clearance.'],
  ['240 mg/hour', 'This is the loading dose (Vd × concentration = 24 L × 10 mg/L), not an hourly rate.'],
  ['600 mg/hour', 'This is 10 times too high.'],
  ['20 mg/hour', 'This uses the half-life instead of clearance.'],
  ['120 mg/hour', 'This doubles the correct value.'],
  ['6 mg/hour', 'This omits the target concentration.']
 ], a:0,
 k:'Maintenance dose rate = clearance × target steady-state concentration (÷ bioavailability for oral drugs). Loading dose = Vd × target concentration.'
},
{
 id:'gp26', s:'General principles', d:'Physiology',
 q:'A 54-year-old woman with atrial fibrillation is started on a new oral antiarrhythmic drug given every 12 hours. The drug follows first-order kinetics and has a half-life of 24 hours in this patient. Her cardiologist asks the resident when the drug will reach its full, stable effect so that the dose can be judged and an ECG check can be timed. The resident plots the expected trough concentrations with repeated dosing and notes that each half-life brings the level halfway closer to its final value. The patient asks whether taking an extra pill on the first day would speed things up. She has normal kidney and liver function and takes no interacting drugs. She is otherwise healthy, with a body mass index of 26 kg/m².',
 ex:[{t:'line',title:'Trough concentration with repeated dosing',x:{label:'Days',min:0,max:6,step:1},y:{label:'Percent of final steady state',min:0,max:100,step:20},series:[{name:'Trough level',pts:[[0,0],[1,50],[2,75],[3,87.5],[4,94],[5,97],[6,98.5]],dots:true}]}],
 ask:'About how long will it take to reach steady state, and what would shorten that time?',
 c:[
  ['About 10 days; a loading dose would have no effect', 'Ten days is too long, and a loading dose does help.'],
  ['It depends on the volume of distribution alone', 'Vd affects half-life but time to steady state follows from half-life.'],
  ['About 4–5 days (4–5 half-lives); a loading dose would reach the target level sooner', 'Correct. Time to steady state depends only on half-life (about 94% at 4 half-lives, 97% at 5), not on dose or dosing interval. A loading dose reaches the target quickly.'],
  ['About 12 hours; giving the dose more often would shorten it', 'Dosing frequency affects fluctuation, not time to steady state.'],
  ['About 2 days; doubling the dose would shorten it', 'Two half-lives reach only 75% of steady state.'],
  ['About 24 hours; doubling the dose would shorten it', 'Steady state takes 4–5 half-lives, and changing the maintenance dose changes the level, not the time to reach it.'],
  ['Steady state is reached after the first dose', 'Only with a correctly chosen loading dose.']
 ], a:2,
 k:'With first-order kinetics, steady state is reached after about 4–5 half-lives regardless of dose or interval. A loading dose gets there faster; the same rule applies to elimination after stopping.'
},
{
 id:'gp27', s:'General principles', d:'Biochemistry',
 q:'A 61-year-old woman has crushing chest pain that began 3 hours ago. ECG shows ST elevation in II, III and aVF. Five days later, after successful stenting, she has new chest pain and ST changes. Her physician reviews the timing and specificity of serum markers. An intern asks why troponin is preferred over total creatine kinase and lactate dehydrogenase, and which marker best identifies a reinfarction a few days after the first event.',
 ex:[{t:'line',title:'Typical marker levels after MI (multiples of upper limit)',x:{label:'Days after onset',min:0,max:10,step:1},y:{label:'Multiple of upper limit',min:0,max:20},series:[{name:'Troponin I',pts:[[0,0],[0.25,3],[1,18],[2,16],[4,10],[7,5],[10,2]]},{name:'CK-MB',pts:[[0,0],[0.25,2],[1,8],[2,3],[3,1],[4,0.5]],dash:true},{name:'LDH',pts:[[0,0],[1,1],[2,2.5],[4,3],[7,2],[10,1]]}]}],
 ask:'Which statement about these markers is correct?',
 c:[
  ['An elevated troponin proves that a coronary artery is blocked', 'Troponin rises with many causes of myocardial injury.'],
  ['Troponin is the most sensitive and specific marker for myocardial injury but stays elevated for 7–10 days; CK-MB falls within 2–3 days, so a new rise helps detect reinfarction', 'Correct. Cardiac troponin I/T: rises 2–4 h, peaks ~24 h, stays elevated 7–10 days; most specific and sensitive. CK-MB (a cardiac-enriched CK isoenzyme; CK-MM in skeletal muscle, CK-BB in brain) rises in 4–6 h and normalizes by 48–72 h, useful for reinfarction. LDH (LDH1 > LDH2 "flip" in heart) is no longer used. Elevated troponin also occurs in myocarditis, PE, sepsis and CKD (injury without MI).'],
  ['Total CK is more specific for the heart than troponin', 'CK is also in skeletal muscle.'],
  ['LDH rises first, within an hour', 'LDH rises late (days).'],
  ['Troponin returns to normal within 24 hours', 'It stays elevated 7–10 days.'],
  ['CK-MB stays elevated for 2 weeks', 'It normalizes in 2–3 days.']
 ], a:1,
 k:'Cardiac markers: troponin most sensitive/specific, ↑ 7–10 d; CK-MB normalizes in 2–3 d (reinfarction); CK isoenzymes MM (muscle), MB (heart), BB (brain).'
},
{
 id:'gp28', s:'General principles', d:'Pharmacology',
 q:'A 79-year-old woman with heart failure and chronic kidney disease is admitted with a urinary tract infection. Her creatinine clearance is 25 mL/min (it was 90 mL/min 15 years ago). The team plans to treat her with an aminoglycoside that is cleared entirely by glomerular filtration. In patients with normal kidney function, the drug has a volume of distribution of 0.25 L/kg and a half-life of 2.5 hours. The pharmacist explains that in this patient the initial dose should be the same as for a patient with normal kidney function, but the dosing schedule must change. Her weight is 60 kg and her serum albumin is normal. She is not on dialysis.',
 labs:[['Creatinine','2.0 mg/dL'],['Creatinine clearance','25 mL/min'],['BUN','44 mg/dL'],['Albumin','3.8 g/dL'],['Weight','60 kg']],
 ask:'How should the dosing of this drug be adjusted for her kidney function?',
 c:[
  ['Increase the loading dose because her half-life is longer', 'Loading dose depends on Vd, not half-life.'],
  ['No change is needed because aminoglycosides are not nephrotoxic', 'Aminoglycosides are nephrotoxic and ototoxic, especially with accumulation.'],
  ['Shorten the dosing interval to keep levels high', 'This would cause accumulation.'],
  ['Reduce both the loading dose and maintenance dose by 75%', 'Reducing the loading dose would delay reaching effective levels.'],
  ['Switch to oral dosing to avoid kidney effects', 'Aminoglycosides are poorly absorbed orally and would not treat a systemic infection.'],
  ['Give the usual loading dose, then lengthen the interval between doses (or reduce maintenance doses) guided by drug levels', 'Correct. Loading dose depends on volume of distribution, which is unchanged. Reduced clearance prolongs half-life, so maintenance dosing must be reduced or spaced out, ideally guided by trough levels.'],
  ['Give the usual regimen and monitor for toxicity only if symptoms develop', 'Accumulation would cause toxicity before symptoms appear.']
 ], a:5,
 k:'In kidney impairment, keep the loading dose (depends on Vd) but reduce or space out maintenance doses (depends on clearance). Monitor levels for narrow-index renally cleared drugs such as aminoglycosides, vancomycin and lithium.'
},
{
 id:'gp29', s:'General principles', d:'Pharmacology',
 q:'A 74-year-old woman is brought to the emergency department because of confusion for 1 day. She was started on a new medication for urinary urgency 4 days ago by her urologist and took extra doses yesterday because the urgency persisted. She also takes diphenhydramine at night for sleep. Temperature is 38.3°C, pulse is 122/min and blood pressure is 148/84 mm Hg. She is agitated and picks at her sheets, and she is oriented only to person. Her skin is warm, flushed and dry. Pupils are 7 mm and sluggish. Mucous membranes are dry and bowel sounds are hypoactive. A bladder scan shows 650 mL. ECG shows sinus tachycardia with a QRS of 88 ms. After a dose of a drug that crosses the blood-brain barrier, her delirium improves within 15 minutes, her pulse slows and she becomes able to answer questions.',
 labs:[['Sodium','139 mEq/L'],['Glucose','112 mg/dL'],['Creatinine','1.1 mg/dL'],['Urinalysis','No leukocytes or nitrites'],['TSH','1.8 µU/mL']],
 ask:'Which drug was most likely given, and how does it work?',
 c:[
  ['Physostigmine, a tertiary amine acetylcholinesterase inhibitor that raises acetylcholine in the brain and periphery', 'Correct. Physostigmine crosses the blood-brain barrier and reverses central and peripheral anticholinergic toxicity (here from oxybutynin plus diphenhydramine). Avoid if a wide QRS suggests tricyclic overdose.'],
  ['Neostigmine, a quaternary amine acetylcholinesterase inhibitor', 'Neostigmine does not cross the blood-brain barrier, so it would not reverse delirium.'],
  ['Atropine, a muscarinic antagonist', 'Atropine would worsen anticholinergic toxicity.'],
  ['Naloxone, an opioid antagonist', 'Opioid toxicity causes miosis and respiratory depression.'],
  ['Flumazenil, a benzodiazepine antagonist', 'She did not take a benzodiazepine.'],
  ['Pralidoxime, which regenerates acetylcholinesterase', 'This treats organophosphate poisoning.'],
  ['Haloperidol, a D2 antagonist', 'Haloperidol does not reverse the anticholinergic cause and has its own anticholinergic and QT effects.']
 ], a:0,
 k:'Physostigmine (tertiary amine, crosses blood-brain barrier) reverses central anticholinergic toxicity; neostigmine and pyridostigmine (quaternary) do not enter the brain. Anticholinergic burden from bladder drugs and antihistamines is a common cause of delirium in older adults.'
},
{
 id:'gp30', s:'General principles', d:'Microbiology',
 q:'A microbiology laboratory studies the growth of Escherichia coli in broth culture. A small inoculum is placed in fresh nutrient broth at 37°C, and the number of viable bacteria is counted every hour. For the first 2 hours the count barely changes while the cells enlarge and make enzymes needed for the new medium. The count then doubles every 20 minutes until about hour 8, when growth slows as nutrients run low and waste accumulates, and the count stays stable for several hours. After 24 hours the count falls steadily. The investigators add penicillin to identical cultures at different time points to learn when the drug kills most effectively. They also note that Bacillus species in a parallel experiment form spores late in the culture.',
 ex:[{t:'line',title:'Bacterial growth curve',x:{label:'Hours',min:0,max:30,step:5},y:{label:'log10 viable cells/mL',min:3,max:10,step:1},series:[{name:'E. coli',pts:[[0,4],[2,4.1],[4,5.8],[6,7.6],[8,9.1],[12,9.3],[20,9.2],[24,9],[30,7.4]]}],marks:[{x:1,y:4.3,label:'A'},{x:5,y:6.9,label:'B'},{x:14,y:9.5,label:'C'},{x:28,y:8,label:'D'}]}],
 ask:'At which phase would penicillin kill the greatest proportion of bacteria?',
 c:[
  ['D, the death phase', 'Cells are dying from nutrient exhaustion, not active growth.'],
  ['A, the lag phase', 'Cells are adapting and not yet dividing rapidly.'],
  ['Equally in all phases', 'Cell wall drugs depend on active growth.'],
  ['B, the exponential (log) phase, when cells are actively building cell wall', 'Correct. β-Lactams inhibit transpeptidases during active cell wall synthesis, so they work best against rapidly dividing bacteria.'],
  ['Only during spore formation', 'Spores are highly resistant to antibiotics.'],
  ['Only in the lag phase, when the wall is thinnest', 'The wall is not being actively remodeled in lag phase.'],
  ['C, the stationary phase', 'Growth equals death; little new wall is made, so β-lactams are less effective. Spores form in this phase.']
 ], a:3,
 k:'Bacterial growth curve: lag, exponential (log), stationary and death phases. Cell wall-active antibiotics work best during exponential growth; spore formers sporulate in stationary phase.'
},
{
 id:'gp31', s:'General principles', d:'Histology',
 q:'A 71-year-old man with atrial fibrillation who stopped taking his anticoagulant 3 months ago develops sudden weakness of his right arm and face and difficulty speaking. He arrives at the hospital 9 hours later, outside the window for thrombolysis, and thrombectomy is not possible. MRI confirms a large infarct in the left middle cerebral artery territory. He dies of aspiration pneumonia 3 weeks later. At autopsy, the infarcted region of the left frontal and parietal lobes is soft and partially cystic. Microscopic examination shows a cavity filled with fluid and lined by many lipid-laden macrophages, with reactive astrocytes forming a glial wall at the edges. There is no coagulative architecture remaining in the center.',
 ask:'Which feature of the brain best explains this pattern of necrosis?',
 c:[
  ['Immune complexes deposit in vessel walls', 'This causes fibrinoid necrosis in vasculitis.'],
  ['Neurons undergo apoptosis without inflammation', 'Ischemic infarction causes necrosis with inflammation.'],
  ['Fibroblasts form a collagen scar', 'The CNS heals with gliosis, not fibrous scar.'],
  ['Granulomatous inflammation with central cheese-like debris', 'This is caseous necrosis, typical of tuberculosis.'],
  ['Brain tissue has high lipid content and little connective tissue, and hydrolytic enzymes digest dead cells, producing liquefactive necrosis', 'Correct. Infarcts in the brain undergo liquefactive necrosis: enzymatic digestion forms a fluid-filled cavity cleared by microglia-derived macrophages, with an astrocytic glial scar.'],
  ['Denaturation of structural proteins preserves the tissue outline', 'This is coagulative necrosis, typical of infarcts in the heart, kidney and spleen.'],
  ['Lipase release causes calcium soap formation', 'This is fat necrosis, typical of pancreatitis.']
 ], a:4,
 k:'Brain infarcts (and abscesses) undergo liquefactive necrosis, leaving a cystic cavity with lipid-laden macrophages and astrocytic gliosis. Most other solid organ infarcts are coagulative.'
},
{
 id:'gp32', s:'General principles', d:'Pharmacology',
 q:'Three patients are admitted to an intensive care unit after overdoses. Patient 1 took a large amount of lithium; patient 2 took a large amount of amitriptyline; patient 3 took a large amount of verapamil. The nephrologist considers emergency hemodialysis and reviews the properties of each drug.',
 ex:[{t:'table',title:'Drug properties',head:['Drug','Molecular weight (Da)','Volume of distribution (L/kg)','Plasma protein binding'],rows:[['Lithium','7','0.7','0%'],['Amitriptyline','277','15','95%'],['Verapamil','455','4','90%']]}],
 ask:'For which patient is hemodialysis most likely to remove a large fraction of the drug, and why?',
 c:[
  ['Patient 2, because amitriptyline has the largest volume of distribution and so is widely available for removal', 'A large Vd means most drug is in tissues, out of reach of dialysis.'],
  ['Patient 3, because verapamil has the highest molecular weight', 'Higher molecular weight and protein binding both limit dialysis.'],
  ['Patient 2, because protein binding speeds diffusion across the membrane', 'Protein-bound drug cannot cross the membrane.'],
  ['All three equally, because dialysis removes any drug from the blood at the same rate', 'Removal depends on size, Vd and protein binding.'],
  ['Patient 3, because calcium channel blockers are excreted unchanged by the kidney', 'Verapamil is cleared mainly by the liver and is highly protein bound.'],
  ['None, because dialysis removes only urea and electrolytes', 'Dialysis removes many small, unbound drugs and toxins.'],
  ['Patient 1, because lithium is small, water soluble, not protein bound and has a small volume of distribution, so most of the drug is in plasma where the dialyzer can reach it', 'Correct. Hemodialysis removes drugs that are small (under about 500 Da for conventional membranes), have a small volume of distribution (under about 1 L/kg), low protein binding and low endogenous clearance. Lithium, methanol, ethylene glycol, salicylates, metformin and theophylline fit these criteria. Drugs with a large volume of distribution (TCAs, digoxin) or high protein binding (verapamil, phenytoin to some extent) are poorly removed because little of the body load is in plasma.']
 ], a:6,
 k:'Dialyzable drugs: small, low Vd (<1 L/kg), low protein binding, water soluble (lithium, salicylate, methanol, ethylene glycol, metformin, theophylline); not TCAs, digoxin, CCBs.'
},
{
 id:'hm17', s:'Heme & onc', d:'Pathology',
 q:'A 68-year-old man comes to the clinic because of fatigue and shortness of breath on exertion for 3 months. He now needs to rest after climbing one flight of stairs, which he could do easily last year. He has noticed that he craves ice and chews it throughout the day. He has had no black or bloody stools, change in bowel habits, abdominal pain or weight loss. He has hypertension treated with losartan and takes low-dose aspirin. He eats a varied diet that includes red meat several times a week. He has never had a colonoscopy. He does not smoke and drinks alcohol rarely. There is no family history of cancer. Temperature is 36.7°C, pulse is 98/min, respirations are 16/min, blood pressure is 134/78 mm Hg and oxygen saturation is 98%. His conjunctivae are pale and his nails are thin and spoon-shaped. A soft systolic flow murmur is heard at the left sternal border. The abdomen is soft and nontender with no masses. Rectal examination shows brown stool that is positive for occult blood. A peripheral blood smear shows small, pale red cells with variation in size and some pencil-shaped cells.',
 labs:[['Hemoglobin','8.6 g/dL'],['Mean corpuscular volume','68 fL'],['Red cell distribution width','19% (high)'],['Reticulocyte count','0.8%'],['Platelet count','462,000/mm³'],['Serum iron','22 µg/dL'],['Total iron-binding capacity','480 µg/dL'],['Transferrin saturation','5%'],['Ferritin','6 ng/mL'],['Creatinine','1.0 mg/dL'],['Carcinoembryonic antigen','6.8 ng/mL']],
 ask:'Which is the most appropriate next step in evaluating the cause of this patient\'s anemia?',
 c:[
  ['Trial of oral iron with no further evaluation', 'Iron should be replaced, but the source of loss must be found.'],
  ['Colonoscopy and upper endoscopy', 'Correct. Iron deficiency in a man or postmenopausal woman is presumed to be GI blood loss until proven otherwise; right-sided colon cancer often presents this way.'],
  ['Hemoglobin electrophoresis', 'This evaluates thalassemia, in which ferritin is normal or high and RDW is usually normal.'],
  ['Serum vitamin B12 and folate levels', 'These cause macrocytic anemia.'],
  ['Bone marrow biopsy', 'Iron studies already establish iron deficiency.'],
  ['Stop aspirin and recheck in 6 months', 'Aspirin may contribute, but cancer must be excluded first.'],
  ['CT of the chest', 'This would not explain occult GI blood loss.']
 ], a:1,
 k:'Iron deficiency anemia (low ferritin, high TIBC, microcytosis, high RDW, thrombocytosis, pica) in men and postmenopausal women warrants upper and lower endoscopy to look for GI bleeding, especially colon cancer.'
},
{
 id:'hm18', s:'Heme & onc', d:'Pharmacology',
 q:'A 63-year-old woman is admitted with a deep vein thrombosis of the left femoral vein and a small pulmonary embolism, 10 days after knee replacement surgery. She has hypertension and obesity, with a body mass index of 36 kg/m². Her weight is 98 kg. Her creatinine clearance is 75 mL/min. She is started on subcutaneous enoxaparin twice daily. The resident asks why this drug was chosen over an IV infusion of the older drug from which it was derived, and what laboratory test would be used to monitor it if needed (for example, if her kidney function worsens or she becomes pregnant). Her platelet count before treatment is 260,000/mm³. She has no history of heparin exposure before her surgery, but she received heparin injections for thromboprophylaxis after the operation.',
 labs:[['Hemoglobin','11.4 g/dL'],['Platelet count','260,000/mm³'],['PT','12.6 s (INR 1.0)'],['aPTT','31 s'],['Creatinine','0.9 mg/dL'],['D-dimer','4.2 µg/mL']],
 ask:'Which statement about enoxaparin compared with unfractionated heparin is most accurate?',
 c:[
  ['It inhibits vitamin K epoxide reductase and is monitored by INR', 'This is warfarin.'],
  ['It must be given as a continuous IV infusion', 'LMWH is given subcutaneously once or twice daily.'],
  ['It has a higher risk of heparin-induced thrombocytopenia than unfractionated heparin', 'HIT is less common with LMWH.'],
  ['It directly inhibits factor Xa without antithrombin', 'Rivaroxaban and apixaban do this; LMWH requires antithrombin.'],
  ['It acts mainly through antithrombin to inhibit factor Xa more than thrombin, has more predictable dosing, and is monitored with anti-factor Xa levels', 'Correct. Low molecular weight heparin chains are too short to bridge antithrombin and thrombin, so they act mostly on Xa. They need little monitoring; anti-Xa levels are used in kidney disease, obesity or pregnancy.'],
  ['It directly inhibits thrombin without antithrombin and is monitored by aPTT', 'Direct thrombin inhibitors (argatroban, dabigatran) act this way.'],
  ['It is fully reversed by protamine and preferred in severe kidney failure', 'Protamine only partly reverses LMWH, and LMWH accumulates in kidney failure, where unfractionated heparin is preferred.']
 ], a:4,
 k:'Unfractionated heparin: antithrombin inhibits thrombin and Xa equally, IV, aPTT monitoring, protamine reversal, safe in kidney failure. LMWH: mainly anti-Xa, subcutaneous, predictable, anti-Xa monitoring, renally cleared, less HIT.'
},
{
 id:'hm19', s:'Heme & onc', d:'Immunology',
 q:'A 63-year-old woman with myelodysplastic syndrome receives her monthly transfusion of 2 units of packed red cells at an infusion center. The units are ABO and Rh compatible. About 50 minutes into the second unit, she develops chills and her temperature rises from 37.0°C to 38.6°C. Pulse rises from 84/min to 104/min; blood pressure stays at 132/80 mm Hg. She has no rash, wheezing, back pain, chest pain or shortness of breath, and oxygen saturation stays at 97% on room air. The transfusion is stopped. A repeat clerical check confirms the correct unit and patient. Plasma is not pink, the direct antiglobulin test is negative, and urine shows no hemoglobin. A Gram stain and culture of the bag later show no organisms. Her symptoms resolve over 2 hours with acetaminophen. She has received many units before, some of them not leukoreduced.',
 ask:'Which mechanism best explains this reaction, and how can it best be prevented?',
 c:[
  ['Donor anti-HLA antibodies injuring recipient lung capillaries; use male-only plasma donors', 'TRALI causes hypoxemia and pulmonary edema.'],
  ['Cytokines released by donor white cells during storage, and recipient antibodies against donor leukocyte HLA antigens; use leukoreduced (prestorage filtered) products', 'Correct. A febrile nonhemolytic transfusion reaction is a temperature rise of at least 1°C during or within hours of transfusion without hemolysis, sepsis or lung injury. It comes from cytokines (IL-1, IL-6, TNF) that donor leukocytes release into stored products and from recipient anti-HLA antibodies (formed after prior transfusions or pregnancies) reacting with donor leukocytes. Prestorage leukoreduction prevents most cases. It is a diagnosis of exclusion: hemolysis and bacterial contamination must be ruled out.'],
  ['ABO-incompatible red cells lysed by complement; improve bedside identification', 'Clerical checks, DAT and plasma color exclude acute hemolysis.'],
  ['Bacterial contamination of the unit; culture future units', 'Bag cultures were negative, and she was not hypotensive.'],
  ['IgE antibodies to donor plasma proteins; give antihistamines before future transfusions', 'Allergic reactions cause urticaria and itching, not fever.'],
  ['Circulatory overload from rapid infusion; give diuretics and slow infusions', 'TACO causes hypertension, dyspnea and pulmonary edema, not isolated fever.'],
  ['Anti-IgA antibodies in an IgA-deficient recipient; use washed products', 'This causes anaphylaxis, with hypotension and bronchospasm.']
 ], a:1,
 k:'Febrile nonhemolytic transfusion reaction: fever/chills within hours, no hemolysis; donor leukocyte cytokines + recipient anti-HLA; prevent with leukoreduction; exclude hemolysis/sepsis.'
},
{
 id:'hm20', s:'Heme & onc', d:'Pathology',
 q:'An 18-month-old boy is brought to the clinic because of pallor, poor feeding and a swollen abdomen. His parents emigrated from southern Italy and are first cousins. He was well until about 6 months of age. He is below the 5th percentile for weight. Temperature is 37.0°C, pulse is 148/min and respirations are 32/min. He is pale and mildly jaundiced. His forehead is prominent and his upper jaw protrudes. The spleen is palpable 6 cm below the costal margin and the liver 4 cm. A skull radiograph shows a "hair-on-end" appearance. A blood smear shows marked microcytosis, target cells, teardrop cells and many nucleated red cells. Hemoglobin electrophoresis is performed. The hematologist explains that his symptoms appeared at 6 months because that is when a switch in globin production normally occurs, and that he will need regular transfusions.',
 labs:[['Hemoglobin','4.6 g/dL'],['Mean corpuscular volume','58 fL'],['Reticulocyte count','4%'],['Nucleated red cells','40/100 leukocytes'],['Ferritin','420 ng/mL'],['Indirect bilirubin','3.1 mg/dL'],['Hemoglobin A','Absent'],['Hemoglobin F','92%'],['Hemoglobin A2','8%']],
 ask:'Which mechanism best explains the severity of the anemia?',
 c:[
  ['Folate deficiency impairs DNA synthesis', 'This causes macrocytic anemia.'],
  ['Iron deficiency limits heme synthesis', 'Ferritin is high.'],
  ['Hemoglobin S polymerizes when deoxygenated', 'This is sickle cell disease.'],
  ['Autoantibodies coat red cells and cause splenic destruction', 'This is autoimmune hemolytic anemia.'],
  ['Deficiency of a red cell membrane protein causes spherocytes', 'This is hereditary spherocytosis.'],
  ['Excess unpaired α-globin chains precipitate in red cell precursors, causing ineffective erythropoiesis in the marrow and hemolysis', 'Correct. In β-thalassemia major, absent β chains leave free α chains that precipitate, killing precursors in the marrow. Marrow expansion causes bone deformities, and extramedullary hematopoiesis enlarges the liver and spleen.'],
  ['Excess β chains form tetramers that bind oxygen too tightly', 'HbH (β4) forms in α-thalassemia.']
 ], a:5,
 k:'β-Thalassemia major: β-globin mutations (often splice or promoter) leave excess α chains that precipitate, causing ineffective erythropoiesis, marrow expansion (hair-on-end skull, chipmunk face), hepatosplenomegaly and transfusion dependence from 6 months, when HbF falls.'
},
{
 id:'hm21', s:'Heme & onc', d:'Physiology',
 q:'A pathology professor shows students a series of slides from autopsies of fetuses at different gestational ages and from a newborn. At 5 weeks of gestation, blood islands containing primitive nucleated red cells are seen outside the embryo. At 12 weeks, large clusters of developing red cells are seen between hepatocytes. At 20 weeks, similar clusters are present in another organ. In the newborn, these clusters are found mostly inside the medullary cavities of bones. The professor then shows a slide from a 38-year-old man with myelofibrosis whose spleen weighs 2,200 g and contains clusters of red cell and platelet precursors. She asks the students where blood cells are mainly formed at each stage and why this man\'s spleen is enlarged.',
 ask:'Which sequence best describes the main sites of blood cell production before birth, and what explains the adult\'s spleen?',
 c:[
  ['Yolk sac, then bone marrow, then liver; the adult has a storage disease', 'The liver precedes the marrow.'],
  ['Yolk sac, then thymus, then marrow; the adult has hereditary spherocytosis', 'The thymus makes T cells, not red cells.'],
  ['Liver, then yolk sac, then thymus; the adult has portal hypertension', 'The yolk sac comes first, and portal hypertension would not produce hematopoietic precursors in the spleen.'],
  ['Yolk sac, then liver, then spleen, then bone marrow; in myelofibrosis, scarred marrow forces production back to the spleen and liver (extramedullary hematopoiesis)', 'Correct. Fetal hematopoiesis moves from yolk sac (3–8 weeks) to liver (6 weeks to birth) and spleen (10–28 weeks) to marrow (from about 18 weeks). Marrow failure or fibrosis revives these sites.'],
  ['Placenta, then liver, then marrow; the adult has an infection', 'The placenta is not a main hematopoietic site.'],
  ['Bone marrow, then liver, then spleen; the adult has a lymphoma', 'Marrow is the last site, not the first, and the spleen contains hematopoietic precursors, not lymphoma.'],
  ['Spleen, then liver, then marrow; the adult has sickle cell disease', 'The yolk sac comes first, and adults with sickle cell disease have small infarcted spleens.']
 ], a:3,
 k:'Fetal blood formation: yolk sac → liver → spleen → bone marrow ("Young Liver Synthesizes Blood"). Marrow fibrosis or failure causes extramedullary hematopoiesis in the liver and spleen.'
},
{
 id:'hm22', s:'Heme & onc', d:'Pathology',
 q:'A 24-year-old woman of Southeast Asian descent is referred for evaluation of anemia found during a prenatal visit. She is 10 weeks pregnant with her first child. She has had mild fatigue for years and was told as a child that she had "weak blood" that did not improve with iron tablets. She has had several episodes of dark urine and yellow eyes during infections. She takes prenatal vitamins only. Pulse is 92/min and blood pressure is 108/66 mm Hg. She is mildly jaundiced. The spleen is palpable 3 cm below the costal margin. Her blood smear shows microcytic hypochromic cells and target cells. Supravital staining with brilliant cresyl blue shows many red cells with "golf ball" inclusions. Her partner is also of Southeast Asian descent and has a mild microcytosis with normal iron studies. Genetic testing shows that she has only one functioning α-globin gene.',
 labs:[['Hemoglobin','8.9 g/dL'],['Mean corpuscular volume','62 fL'],['Reticulocyte count','5%'],['Ferritin','140 ng/mL'],['Indirect bilirubin','2.2 mg/dL'],['Hemoglobin H','12% (normal 0)'],['Hemoglobin A2','1.6% (low)']],
 ask:'The inclusions on supravital staining consist of which hemoglobin?',
 c:[
  ['Tetramers of gamma chains (γ4)', 'Hb Barts forms in fetuses with deletion of all 4 α genes, causing hydrops fetalis.'],
  ['Hemoglobin S polymers', 'These cause sickling, not golf-ball inclusions.'],
  ['Tetramers of beta chains (β4)', 'Correct. HbH disease (deletion of 3 of 4 α genes) leaves excess β chains that form β4 tetramers. These are unstable, precipitate as golf-ball inclusions, and cause hemolysis that worsens with oxidant stress.'],
  ['Aggregated ribosomal RNA', 'Basophilic stippling occurs in lead poisoning and thalassemia, but the golf-ball pattern is HbH.'],
  ['Two alpha and two delta chains (α2δ2)', 'This is HbA2, which is low in α-thalassemia.'],
  ['Denatured hemoglobin from G6PD deficiency', 'Heinz bodies are seen with crystal violet staining after oxidant stress, without microcytosis.'],
  ['Two alpha and two gamma chains (α2γ2)', 'This is normal fetal hemoglobin.']
 ], a:2,
 k:'α-Thalassemia: 1 gene deleted = silent; 2 = trait (mild microcytosis); 3 = HbH disease (β4 tetramers, hemolysis); 4 = Hb Barts (γ4) and hydrops fetalis. Cis deletions are common in Southeast Asia, so offspring of two trait carriers are at risk.'
},
{
 id:'hm23', s:'Heme & onc', d:'Histology',
 q:'A 55-year-old man comes to the clinic because of fatigue and fullness in his left upper abdomen for 4 months. He has had two episodes of pneumonia in the past year. He has no fever, night sweats or weight loss. He is a farmer who has used pesticides for many years. He has no other medical history. Pulse is 88/min and blood pressure is 126/80 mm Hg. The spleen is massively enlarged, extending to the pelvis. There is no lymphadenopathy. A blood smear shows small numbers of lymphocytes with hair-like cytoplasmic projections. Attempts to aspirate bone marrow yield no cells (a "dry tap"). Bone marrow biopsy shows diffuse infiltration by cells with round nuclei and abundant clear cytoplasm, with marrow fibrosis. Flow cytometry shows that the cells are B cells expressing CD11c, CD25 and CD103. The cells stain positive for tartrate-resistant acid phosphatase. Genetic testing finds a BRAF V600E mutation.',
 labs:[['Hemoglobin','9.2 g/dL'],['Leukocyte count','1,800/mm³'],['Absolute neutrophil count','600/mm³'],['Monocytes','0/mm³'],['Platelet count','62,000/mm³'],['Lactate dehydrogenase','240 U/L']],
 ask:'Which treatment is most likely to lead to long-term remission?',
 c:[
  ['Rituximab with bendamustine as first choice', 'Rituximab may be added, but purine analogs are the mainstay.'],
  ['Observation only', 'He has cytopenias and infections, which require treatment.'],
  ['All-trans retinoic acid', 'This treats acute promyelocytic leukemia.'],
  ['Imatinib', 'This targets BCR-ABL in chronic myeloid leukemia.'],
  ['Splenic irradiation alone', 'Radiation may relieve symptoms but does not treat marrow disease.'],
  ['Hydroxyurea alone', 'This controls counts in myeloproliferative neoplasms but does not cure hairy cell leukemia.'],
  ['Cladribine, a purine analog resistant to adenosine deaminase', 'Correct. Hairy cell leukemia responds very well to purine analogs (cladribine or pentostatin); BRAF inhibitors are used for relapsed disease.']
 ], a:6,
 k:'Hairy cell leukemia: older men, massive splenomegaly, pancytopenia with monocytopenia, dry tap, hair-like projections, TRAP positive, CD11c/CD25/CD103, BRAF V600E; treat with cladribine.'
},
{
 id:'hm24', s:'Heme & onc', d:'Pathology',
 q:'A 21-year-old college student comes to the student health center because of fatigue, easy bruising and nosebleeds for 3 weeks. Two months ago she had an illness with fever, nausea and yellow eyes that resolved on its own; viral hepatitis tests at the time were negative. She takes no medications or supplements, does not use drugs and has had no radiation or chemical exposures. Temperature is 37.9°C, pulse is 104/min and blood pressure is 112/70 mm Hg. She has pale conjunctivae, scattered petechiae on her legs and gum bleeding. There is no lymphadenopathy or splenomegaly. A blood smear shows normal-appearing but very few cells of all three lineages and no blasts. Bone marrow biopsy shows a marrow with less than 10% cellularity, replaced by fat, with no fibrosis or abnormal cells.',
 labs:[['Hemoglobin','6.8 g/dL'],['Mean corpuscular volume','98 fL'],['Reticulocyte count','0.1%'],['Leukocyte count','1,200/mm³'],['Absolute neutrophil count','320/mm³'],['Platelet count','9,000/mm³'],['Vitamin B12','Normal'],['Folate','Normal'],['Flow cytometry for CD55 and CD59','Normal'],['ALT','30 U/L']],
 ask:'Which mechanism best explains this patient\'s condition?',
 c:[
  ['T-cell mediated destruction of hematopoietic stem cells', 'Correct. Most acquired aplastic anemia is immune mediated, including after seronegative hepatitis. Treatment is immunosuppression (antithymocyte globulin, cyclosporine) or stem cell transplant.'],
  ['Replacement of the marrow by fibrosis', 'This is myelofibrosis, with teardrop cells and splenomegaly.'],
  ['Parvovirus infection of red cell precursors only', 'Parvovirus causes pure red cell aplasia, not loss of all lineages.'],
  ['Deficiency of DNA synthesis from vitamin B12 deficiency', 'B12 is normal, and the marrow would be hypercellular and megaloblastic.'],
  ['Infiltration of the marrow by leukemic blasts', 'No blasts are seen, and the marrow is hypocellular.'],
  ['Complement-mediated destruction of red cells lacking GPI-anchored proteins', 'This is PNH; flow cytometry is normal, although PNH can coexist with aplastic anemia.'],
  ['Autoantibodies against platelets only', 'Immune thrombocytopenia affects only platelets with a normal marrow.']
 ], a:0,
 k:'Aplastic anemia: pancytopenia with low reticulocytes and an empty, fatty marrow without fibrosis or malignant cells. Most cases are immune (T-cell) mediated; other causes include drugs, radiation, viruses (post-hepatitis) and Fanconi anemia.'
},
{
 id:'hm25', s:'Heme & onc', d:'Genetics',
 q:'A 52-year-old man is evaluated for fatigue, joint pain in the second and third knuckles of both hands, and decreased libido for 2 years. He has type 2 diabetes diagnosed 1 year ago. He drinks 2 beers per week. His skin has a grayish-bronze color. The liver is enlarged and firm. There are bony enlargements of the second and third metacarpophalangeal joints. Testes are small. Liver biopsy shows heavy iron deposits in hepatocytes and early cirrhosis. Genetic testing shows that he is homozygous for a missense variant (C282Y) in the HFE gene. His 48-year-old sister asks whether she should be tested, and his 22-year-old son wonders what his own risk is. The son\'s mother is not known to carry the variant.',
 labs:[['Transferrin saturation','86%'],['Ferritin','3,200 ng/mL'],['ALT','82 U/L'],['AST','64 U/L'],['Glucose (fasting)','168 mg/dL'],['Testosterone','180 ng/dL (low)'],['LH','2.0 mIU/mL (low-normal)']],
 ask:'Which statement about his relatives is most accurate?',
 c:[
  ['His son is an obligate heterozygote, and his sister has a 25% chance of being homozygous and should be screened with iron studies and genetic testing', 'Correct. Hereditary hemochromatosis is autosomal recessive. Every child of a homozygote carries at least one variant; full siblings have a 1-in-4 chance of being homozygous. Penetrance is incomplete and lower in women because of menstrual iron loss.'],
  ['His sister has a 50% chance of being homozygous', 'For two carrier parents, the chance is 25%.'],
  ['Only mitochondrial inheritance from the mother matters', 'HFE is a nuclear gene.'],
  ['His sister cannot be affected because women do not develop the disease', 'Women can be affected; they often present later because of iron loss through menstruation and pregnancy.'],
  ['His son has a 50% chance of being affected', 'The son would be affected only if he also inherited a C282Y variant from his mother.'],
  ['Neither relative needs testing because the disease has incomplete penetrance', 'Screening allows early phlebotomy before organ damage.'],
  ['His son will develop disease because the variant is dominant', 'HFE hemochromatosis is recessive.']
 ], a:0,
 k:'Hereditary hemochromatosis (HFE C282Y, autosomal recessive, incomplete penetrance): low hepcidin and iron overload causing cirrhosis, diabetes, bronze skin, hypogonadism, cardiomyopathy and MCP arthropathy. Screen first-degree relatives; treat with phlebotomy.'
},
{
 id:'hm26', s:'Heme & onc', d:'Pathology',
 q:'A 7-year-old boy with sickle cell disease (HbSS) is brought to the emergency department because of left-sided weakness and slurred speech that began 2 hours ago. He has had several painful crises, one episode of acute chest syndrome and a splenic sequestration crisis at age 2. He takes folic acid and penicillin prophylaxis, but his parents stopped hydroxyurea a year ago because of concerns about side effects. He has never had transcranial Doppler screening. Temperature is 37.2°C, pulse is 112/min and blood pressure is 118/72 mm Hg. He has left facial droop and left arm and leg weakness with increased reflexes. MRI shows an acute infarct in the right middle cerebral artery territory. Angiography shows narrowing of the distal internal carotid and proximal middle cerebral arteries. An emergency treatment is started to lower the percentage of hemoglobin S below 30%.',
 labs:[['Hemoglobin','7.2 g/dL'],['Reticulocyte count','12%'],['Leukocyte count','16,400/mm³'],['Platelet count','420,000/mm³'],['Hemoglobin S','90%'],['Hemoglobin F','6%'],['Lactate dehydrogenase','620 U/L'],['Glucose','98 mg/dL']],
 ask:'Which treatment is most appropriate now?',
 c:[
  ['High-dose glucocorticoids', 'Glucocorticoids do not treat sickle stroke and can trigger crises.'],
  ['IV heparin', 'Anticoagulation is not standard for sickle cell vasculopathy.'],
  ['IV alteplase (tissue plasminogen activator)', 'Stroke in sickle cell disease comes from vasculopathy of large arteries, and thrombolysis is not standard in children.'],
  ['Simple transfusion to a hemoglobin of 14 g/dL', 'Raising hemoglobin too high increases viscosity and worsens ischemia.'],
  ['Emergency splenectomy', 'He has had autosplenectomy, and splenectomy does not treat stroke.'],
  ['Restart hydroxyurea and observe', 'Hydroxyurea works over weeks to months.'],
  ['Exchange transfusion', 'Correct. Exchange transfusion rapidly lowers HbS without raising blood viscosity and is the emergency treatment for acute stroke in sickle cell disease; chronic transfusion then prevents recurrence.']
 ], a:6,
 k:'Sickle cell disease complications: vaso-occlusive pain, acute chest syndrome, stroke (screen with transcranial Doppler), splenic sequestration then autosplenectomy (encapsulated organisms), aplastic crisis (parvovirus B19), priapism and papillary necrosis. Acute stroke needs exchange transfusion.'
},
{
 id:'im13', s:'Immunology', d:'Immunology',
 q:'A 3-year-old boy is referred to an immunologist because of recurrent severe infections. In the past year he has had two episodes of pneumococcal pneumonia with bacteremia and one episode of Staphylococcus aureus osteomyelitis. Each time, his fever was surprisingly low and his CRP rose only slightly despite severe infection, and he did not appear very ill until late in the course. He has had chickenpox and several colds, which resolved normally. He received all routine vaccines, and his antibody responses to tetanus and pneumococcal conjugate vaccines are normal. He was born at term and his growth is at the 25th percentile. His parents are first cousins. Physical examination shows no abnormalities. Neutrophil count and morphology are normal, and a dihydrorhodamine test is normal. Complement levels are normal. In laboratory testing, his blood monocytes produce almost no IL-6 or TNF-α when stimulated with bacterial lipopolysaccharide or other microbial products, though they respond normally to IL-1β added directly. Genetic testing finds biallelic loss-of-function variants in MYD88.',
 labs:[['Leukocyte count','8,200/mm³'],['Absolute neutrophil count','4,900/mm³'],['IgG','920 mg/dL'],['IgA','110 mg/dL'],['IgM','80 mg/dL'],['CD3+ T cells','Normal'],['CD19+ B cells','Normal'],['CH50','Normal']],
 ask:'Which part of the immune system is most directly impaired?',
 c:[
  ['Neutrophil adhesion through CD18 integrins', 'LAD causes very high neutrophil counts and delayed umbilical cord separation.'],
  ['Class switching from IgM to IgG', 'Antibody levels and vaccine responses are normal.'],
  ['T-cell help through CD40 ligand', 'Hyper-IgM syndrome has low IgG and opportunistic infections.'],
  ['NADPH oxidase activity in phagocytes', 'This causes chronic granulomatous disease; the dihydrorhodamine test is normal.'],
  ['Rearrangement of antigen receptor genes in lymphocytes', 'RAG defects cause SCID with absent T and B cells; his lymphocytes and antibody responses are normal.'],
  ['Signaling from pattern-recognition receptors (Toll-like receptors) that detect conserved microbial molecules', 'Correct. MyD88 is the adaptor used by most Toll-like receptors (and the IL-1 receptor) to activate NF-κB. Without it, innate cells fail to sense pathogens and make inflammatory cytokines, so pyogenic infections are severe but blunted in fever and CRP.'],
  ['The membrane attack complex of complement', 'Complement is normal, and this causes Neisseria infections.']
 ], a:5,
 k:'Innate immunity senses pathogen-associated molecular patterns (such as LPS) through pattern-recognition receptors like TLRs; most signal through MyD88 to NF-κB to make IL-1, IL-6 and TNF-α. Defects cause severe pyogenic infections with weak fever and CRP responses.'
},
{
 id:'im14', s:'Immunology', d:'Immunology',
 q:'Immunology researchers study how cells present antigens. In experiment 1, they infect human fibroblasts with influenza virus. Peptides from viral proteins made inside the fibroblasts appear on the cell surface within hours, and cytotoxic T cells from an influenza-immune donor kill the infected fibroblasts. Adding a drug that blocks the proteasome or a viral protein that blocks the TAP transporter prevents killing. In experiment 2, they add heat-killed influenza virions to dendritic cells. Peptides from the virions are displayed on a different class of molecule and activate a different subset of T cells, which then secrete cytokines. Adding a drug that raises the pH of endosomes, or blocking removal of the invariant chain, prevents this second response. Antibodies against CD8 block killing in experiment 1, and antibodies against CD4 block the response in experiment 2.',
 ex:[{t:'table',title:'Effect of inhibitors on T-cell responses',head:['Condition','Experiment 1: killing of infected fibroblasts','Experiment 2: cytokine release by T cells'],rows:[['No inhibitor','85%','High'],['Proteasome inhibitor','6%','High'],['TAP blocked','8%','High'],['Endosomal pH raised','82%','Low'],['Invariant chain removal blocked','84%','Low'],['Anti-CD8','7%','High'],['Anti-CD4','83%','Low']]}],
 ask:'Which statement correctly describes the pathway in experiment 2?',
 c:[
  ['Lipid antigens are presented on CD1 to NK T cells', 'CD1 presents lipids, not influenza peptides.'],
  ['MHC class II is expressed on all nucleated cells, including fibroblasts', 'MHC II is mainly on professional antigen-presenting cells; MHC I is on all nucleated cells.'],
  ['Endocytosed antigens are degraded in acidified endosomes and loaded onto MHC class II after the invariant chain is removed, for recognition by CD4+ T cells', 'Correct. The exogenous pathway uses endosomal proteolysis; the invariant chain (with CLIP) occupies the MHC II groove until HLA-DM swaps in antigenic peptide. Experiment 1 shows the endogenous MHC I pathway (proteasome, TAP, CD8+).'],
  ['Intact antigens are recognized by B-cell receptors without processing', 'B cells see native antigen, but the experiment measures T-cell responses.'],
  ['Superantigens bind MHC II outside the groove', 'Superantigens bypass processing; these responses require it.'],
  ['Cytosolic proteins are degraded by proteasomes and loaded onto MHC class I in the endoplasmic reticulum', 'This is the endogenous pathway shown in experiment 1.'],
  ['Peptides are loaded onto MHC class II in the endoplasmic reticulum by TAP', 'TAP loads MHC I peptides; MHC II is loaded in endosomes.']
 ], a:2,
 k:'MHC I (all nucleated cells): cytosolic proteins → proteasome → TAP → ER loading → CD8+ T cells. MHC II (APCs): endocytosed proteins → acidic endosomes → invariant chain/CLIP replaced via HLA-DM → CD4+ T cells.'
},
{
 id:'im15', s:'Immunology', d:'Pharmacology',
 q:'A 46-year-old man received a deceased-donor kidney transplant 4 months ago for kidney failure from IgA nephropathy. He takes cyclosporine, mycophenolate and prednisone, and also amlodipine for hypertension. Two weeks ago he started a new medication from an outside clinic for a fungal toenail infection. He now has a tremor in both hands, headache and swollen gums. Temperature is 36.8°C, pulse is 82/min and blood pressure is 162/98 mm Hg (it was 132/80 mm Hg a month ago). He has a fine postural tremor and gingival hyperplasia. The transplanted kidney is nontender. There is excess hair growth on his arms and back. Kidney biopsy is not done. His nephrologist reduces the dose of the immunosuppressant and stops the antifungal.',
 labs:[['Creatinine','2.1 mg/dL (baseline 1.3)'],['Potassium','5.8 mEq/L'],['Magnesium','1.3 mg/dL'],['Uric acid','9.4 mg/dL'],['Glucose','142 mg/dL'],['Cyclosporine trough','420 ng/mL (target 150–250)'],['Urinalysis','No blood or protein']],
 ask:'Which mechanism of the immunosuppressant explains its intended effect, and why did toxicity occur?',
 c:[
  ['It inhibits mTOR, blocking the response to IL-2; rifampin raised its level', 'This describes sirolimus, and rifampin lowers levels by inducing CYP3A4.'],
  ['It blocks the IL-2 receptor α chain; the antifungal increased antibody production', 'This describes basiliximab.'],
  ['It inhibits purine synthesis after conversion to 6-mercaptopurine; the antifungal inhibited xanthine oxidase', 'This describes azathioprine with allopurinol.'],
  ['It inhibits inosine monophosphate dehydrogenase; the antifungal blocked its renal excretion', 'This describes mycophenolate, which does not cause these effects.'],
  ['It binds cyclophilin and inhibits calcineurin, blocking NFAT-driven IL-2 transcription in T cells; an azole antifungal inhibited CYP3A4 and raised its level', 'Correct. Calcineurin inhibitors prevent T-cell activation. They are metabolized by CYP3A4, so azoles, macrolides and grapefruit raise levels, causing nephrotoxicity (afferent vasoconstriction), hypertension, hyperkalemia, hypomagnesemia, tremor, gingival hyperplasia and hirsutism.'],
  ['It binds glucocorticoid receptors; the antifungal raised cortisol', 'Steroids do not cause gingival hyperplasia and tremor this way.'],
  ['It blocks CD28 costimulation; the antifungal caused hypertension directly', 'This describes belatacept.']
 ], a:4,
 k:'Cyclosporine (binds cyclophilin) and tacrolimus (binds FKBP) inhibit calcineurin and IL-2 transcription. Toxicity: nephrotoxicity, hypertension, hyperkalemia, hypomagnesemia, tremor, hyperglycemia; cyclosporine also causes gingival hyperplasia and hirsutism. CYP3A4 inhibitors raise levels.'
},
{
 id:'im16', s:'Immunology', d:'Immunology',
 q:'A 58-year-old woman with rheumatoid arthritis that has not responded to methotrexate and a TNF inhibitor is started on a new IV drug. The drug is a fusion protein made of the extracellular domain of a T-cell inhibitory receptor joined to the Fc portion of human IgG1. Her rheumatologist explains that it binds tightly to two molecules, CD80 and CD86, on antigen-presenting cells. In a laboratory test, the patient\'s naive T cells are mixed with dendritic cells presenting a recall antigen. Before treatment, the T cells proliferate and produce IL-2. After treatment, the same T cells recognize the antigen through their T-cell receptors (shown by early calcium flux) but do not proliferate or make IL-2, and some become unresponsive to later stimulation even after the drug is washed out. She has tuberculosis screening before treatment, which is negative.',
 labs:[['ESR','46 mm/h before treatment'],['Rheumatoid factor','Positive'],['Anti-CCP antibodies','Positive'],['Interferon-γ release assay','Negative'],['Hepatitis B surface antigen','Negative']],
 ask:'Which normal interaction does this drug block?',
 c:[
  ['CD40 on B cells binding CD40 ligand on T cells', 'This drives class switching and B-cell activation.'],
  ['TNF-α binding its receptor', 'TNF inhibitors (infliximab, etanercept) do this; she failed one already.'],
  ['PD-1 binding PD-L1', 'Blocking this inhibitory pathway activates T cells (checkpoint inhibitors), the opposite effect.'],
  ['B7 (CD80/86) on antigen-presenting cells binding CD28 on T cells, the second signal needed for full T-cell activation', 'Correct. Abatacept (CTLA-4-Ig) binds B7 and blocks CD28 costimulation. TCR signaling without costimulation leads to anergy.'],
  ['IL-2 binding its receptor', 'Basiliximab blocks the IL-2 receptor α chain.'],
  ['MHC class II binding to the T-cell receptor', 'Signal 1 still occurs (calcium flux is normal).'],
  ['LFA-1 binding ICAM-1', 'This is an adhesion interaction.']
 ], a:3,
 k:'Naive T-cell activation needs signal 1 (TCR with peptide-MHC) and signal 2 (CD28 with B7). Without signal 2, T cells become anergic. Abatacept (CTLA-4-Ig) blocks B7 and treats rheumatoid arthritis.'
},
{
 id:'im17', s:'Immunology', d:'Immunology',
 q:'Researchers culture naive CD4+ T cells from a healthy donor with dendritic cells and an antigen, adding different cytokines to each well. In well 1, IL-12 is added; the T cells produce large amounts of interferon-γ and express the transcription factor T-bet. In well 2, IL-4 is added; the T cells produce IL-4, IL-5 and IL-13 and express GATA-3. In well 3, TGF-β and IL-6 are added; the T cells express RORγt and produce IL-17 and IL-22. In well 4, TGF-β alone is added with IL-2; the cells express FOXP3. The researchers then study blood T cells from four patients: one with an inherited defect in the IL-12 receptor, one with severe allergic asthma, one with chronic mucocutaneous candidiasis from impaired IL-17 signaling, and one with severe autoimmunity in infancy.',
 ex:[{t:'table',title:'T-cell differentiation in culture',head:['Well','Cytokines added','Transcription factor','Main products'],rows:[['1','IL-12','T-bet','Interferon-γ'],['2','IL-4','GATA-3','IL-4, IL-5, IL-13'],['3','TGF-β + IL-6','RORγt','IL-17, IL-22'],['4','TGF-β + IL-2','FOXP3','IL-10, TGF-β']]}],
 ask:'The patient with the IL-12 receptor defect is most likely to have which type of infection?',
 c:[
  ['Recurrent sinopulmonary infections with encapsulated bacteria', 'This reflects antibody deficiency.'],
  ['Disseminated infection with weakly virulent mycobacteria (such as BCG or nontuberculous mycobacteria) and Salmonella', 'Correct. IL-12 drives Th1 cells to make interferon-γ, which activates macrophages to kill intracellular bacteria. Defects in the IL-12/IFN-γ axis cause mendelian susceptibility to mycobacterial disease.'],
  ['Severe helminth infections', 'Th2 responses (IL-4, IL-5, IL-13) defend against helminths.'],
  ['Recurrent catalase-positive bacterial abscesses', 'This reflects chronic granulomatous disease.'],
  ['Recurrent Candida infections of skin and mucosa', 'This reflects impaired Th17 (IL-17) immunity.'],
  ['Recurrent Neisseria meningitis', 'This reflects terminal complement deficiency.'],
  ['Severe recurrent herpes simplex encephalitis', 'This is linked to TLR3 pathway defects.']
 ], a:1,
 k:'Th1 (IL-12 → T-bet → IFN-γ) activates macrophages against intracellular pathogens; Th2 (IL-4 → GATA-3 → IL-4/5/13) for helminths and allergy; Th17 (TGF-β + IL-6 → RORγt → IL-17) for fungi and extracellular bacteria; Treg (TGF-β → FOXP3) for tolerance.'
},
{
 id:'im18', s:'Immunology', d:'Immunology',
 q:'A 4-month-old boy is brought to the clinic because of persistent watery diarrhea since 6 weeks of age, poor weight gain and a scaly rash. He was born at term after an uncomplicated pregnancy. His mother\'s brother died in infancy of "diabetes and diarrhea." The infant\'s weight has fallen from the 50th to below the 3rd percentile. Temperature is 37.3°C, pulse is 152/min and respirations are 38/min. He is thin and irritable. There is a widespread eczematous rash with crusting on the face, trunk and limbs. The abdomen is mildly distended. Laboratory studies show the values below. Small bowel biopsy shows villous atrophy with a dense lymphocytic infiltrate. Flow cytometry shows an absence of CD4+CD25+ T cells that normally express a specific transcription factor.',
 labs:[['Glucose','420 mg/dL'],['C-peptide','Undetectable'],['GAD65 antibodies','Positive'],['TSH','12 µU/mL'],['IgE','2,800 IU/mL (high)'],['Eosinophils','1,600/mm³'],['Hemoglobin','9.4 g/dL'],['Direct antiglobulin test','Positive'],['Albumin','2.6 g/dL']],
 ask:'A mutation in which gene most likely causes this condition?',
 c:[
  ['CD40L', 'Hyper-IgM syndrome causes opportunistic infections.'],
  ['WAS', 'Wiskott-Aldrich causes eczema, thrombocytopenia with small platelets and infections.'],
  ['IL2RG', 'X-linked SCID causes severe infections with absent T and NK cells.'],
  ['BTK', 'X-linked agammaglobulinemia causes bacterial infections from absent B cells.'],
  ['FAS', 'Autoimmune lymphoproliferative syndrome causes lymphadenopathy, splenomegaly and cytopenias.'],
  ['AIRE', 'AIRE defects cause APS-1 (candidiasis, hypoparathyroidism, adrenal insufficiency) through failed central tolerance, usually later in childhood.'],
  ['FOXP3', 'Correct. IPEX syndrome (immune dysregulation, polyendocrinopathy, enteropathy, X-linked) results from loss of FOXP3, the master regulator of regulatory T cells. Early type 1 diabetes, enteropathy, eczema, autoimmune cytopenias and high IgE are typical.']
 ], a:6,
 k:'Regulatory T cells (CD4+CD25+FOXP3+) suppress autoimmunity through IL-10, TGF-β and CTLA-4. FOXP3 loss causes IPEX: X-linked infant enteropathy, type 1 diabetes, eczema, other autoimmunity and high IgE.'
},
{
 id:'mu22', s:'Multisystem', d:'Pathology',
 q:'A 54-year-old man is brought to the emergency department 2 hours after collapsing at work. For the past 3 days he has had fatigue, a dry cough and poor appetite, which he blamed on long shifts. He has type 2 diabetes. Temperature is 38.9°C, pulse is 126/min, respirations are 28/min and blood pressure is 86/48 mm Hg; it rises only to 94/54 mm Hg after 3 L of IV crystalloid. His skin is warm and flushed with brisk capillary refill. Chest x-ray shows a right lower lobe consolidation. A central line is placed, blood cultures are drawn and broad-spectrum antibiotics are started.',
 ex:[{t:'table',title:'Hemodynamic measurements',head:['Measure','Patient','Normal'],rows:[['Cardiac index','4.6 L/min/m²','2.5–4.0'],['Systemic vascular resistance','520 dyn·s/cm⁵','800–1,200'],['Pulmonary capillary wedge pressure','9 mm Hg','6–12'],['Central venous oxygen saturation','79%','65–75%'],['Lactate','5.4 mmol/L','<2']]}],
 ask:'Which mechanism best explains why his tissues remain oxygen starved despite a high cardiac output and high venous oxygen saturation?',
 c:[
  ['Massive pulmonary embolism obstructs the right ventricular outflow', 'That causes low cardiac output with high right-sided pressures.'],
  ['Pressure around the heart prevents diastolic filling', 'Tamponade raises filling pressures and lowers cardiac output.'],
  ['Intravascular volume loss has reduced preload', 'Wedge pressure is normal after fluids, and resistance is low.'],
  ['Cytokine- and nitric oxide-driven vasodilation with capillary leak causes maldistribution of flow and microvascular shunting, and mitochondrial dysfunction impairs oxygen use, so tissues extract less oxygen', 'Correct. In septic shock, PAMPs such as lipid A activate macrophages to release TNF-α, IL-1 and IL-6, inducing inducible nitric oxide synthase. Profound vasodilation lowers systemic vascular resistance and blood pressure despite a raised cardiac output ("warm shock"), while capillary leak lowers effective volume. Blood bypasses capillary beds and mitochondria use oxygen poorly, so extraction falls and central venous oxygen saturation is high even as lactate rises. Treatment is early antibiotics, fluids and norepinephrine.'],
  ['The heart cannot generate enough output, so forward flow fails', 'Cardiac index is high; wedge pressure is normal.'],
  ['Loss of sympathetic tone below a spinal injury', 'Neurogenic shock causes bradycardia after trauma, not fever and consolidation.'],
  ['Hemoglobin cannot release oxygen because of a left-shifted dissociation curve', 'Acidosis and fever shift the curve right, not left.']
 ], a:3,
 k:'Septic (distributive) shock: ↓SVR, ↑CO, normal/low wedge, ↑ScvO2 with ↑lactate (poor extraction, microvascular shunting, mitochondrial dysfunction); antibiotics, fluids, norepinephrine.'
},
{
 id:'mu23', s:'Multisystem', d:'Biochemistry',
 q:'A 2-year-old girl is brought to a clinic in a refugee camp because of weight loss and weakness for 3 months. Her family fled a region with severe food shortages, and she has been eating small amounts of thin porridge and occasional bread, with very little total food. She has had several episodes of diarrhea. Her weight is 58% of the median for her height, and her height is below the 3rd percentile. Temperature is 35.9°C, pulse is 96/min and respirations are 22/min. She appears alert but very thin, with an "old man" face, visible ribs, loose skin folds on the buttocks and thighs, and severe muscle wasting. There is no edema anywhere, including the feet. The abdomen is not distended and the liver is not enlarged. Hair is thin. She has no skin peeling or rash.',
 labs:[['Hemoglobin','9.2 g/dL'],['Glucose','58 mg/dL'],['Albumin','3.3 g/dL'],['Sodium','134 mEq/L'],['Potassium','3.2 mEq/L'],['Phosphate','2.8 mg/dL'],['Magnesium','1.7 mg/dL']],
 ask:'Which finding best distinguishes this child\'s condition from the other main form of severe childhood malnutrition?',
 c:[
  ['Flaky-paint dermatitis', 'This occurs in kwashiorkor.'],
  ['Distended abdomen from ascites', 'This is a kwashiorkor feature.'],
  ['Absence of edema with preserved albumin, reflecting inadequate total energy intake (marasmus)', 'Correct. Marasmus is total calorie deficiency with wasting of muscle and fat but normal or near-normal albumin and no edema. Kwashiorkor has edema, low albumin, fatty liver and skin and hair changes.'],
  ['Markedly low serum albumin', 'Albumin is near normal in marasmus.'],
  ['Pitting edema of the feet and face', 'Edema defines kwashiorkor.'],
  ['An enlarged fatty liver', 'Fatty liver is typical of kwashiorkor from impaired apolipoprotein synthesis.'],
  ['Normal weight for height', 'Weight is severely low.']
 ], a:2,
 k:'Marasmus: total energy deficiency with severe wasting, no edema and near-normal albumin. Kwashiorkor: protein deficiency with edema, low albumin, fatty liver, skin and hair changes. Treat cautiously to avoid refeeding syndrome.'
},
{
 id:'mu24', s:'Multisystem', d:'Pathology',
 q:'A 71-year-old woman is brought to the emergency department from a nursing home because of confusion and fever for 1 day. She has type 2 diabetes, hypertension and a long-term urinary catheter for neurogenic bladder after a spinal cord injury. Temperature is 39.2°C, pulse is 118/min, respirations are 26/min, blood pressure is 82/46 mm Hg and oxygen saturation is 93% on room air. She is drowsy and oriented only to person. Her skin is warm and flushed at first, though her fingers become cool and mottled over the next hours. The urine in the catheter bag is cloudy. Lungs are clear. She receives 30 mL/kg of crystalloid, but her mean arterial pressure stays below 65 mm Hg, so norepinephrine is started. Antibiotics are given after blood and urine cultures are drawn.',
 labs:[['Leukocyte count','22,400/mm³'],['Platelet count','92,000/mm³'],['Lactate','4.8 mmol/L'],['Creatinine','2.3 mg/dL (baseline 0.9)'],['Total bilirubin','2.6 mg/dL'],['INR','1.7'],['Arterial pH','7.28'],['Urinalysis','Many leukocytes, positive nitrite, gram-negative rods']],
 ask:'Which mechanism best explains her low blood pressure despite fluids?',
 c:[
  ['Loss of intravascular volume from bleeding', 'Hypovolemic shock improves with fluids and has high SVR.'],
  ['Widespread vasodilation and capillary leak triggered by cytokines and nitric oxide released in response to bacterial products', 'Correct. In septic shock, endotoxin activates TLR4 on macrophages, releasing TNF, IL-1 and IL-6, and inducible nitric oxide synthase raises NO, causing low systemic vascular resistance. Lactate rises from tissue hypoperfusion and impaired clearance.'],
  ['Loss of sympathetic tone from spinal cord injury', 'Neurogenic shock causes hypotension with bradycardia, without fever or infection.'],
  ['Anaphylaxis from antibiotics', 'The hypotension began before antibiotics were given.'],
  ['Obstruction of blood flow by a large pulmonary embolus', 'Obstructive shock causes right heart strain.'],
  ['Adrenal insufficiency from autoimmune adrenalitis', 'This can contribute in refractory shock but does not explain the overall picture.'],
  ['Pump failure from a large myocardial infarction', 'Cardiogenic shock has cool extremities, high wedge pressure and low output from the start.']
 ], a:1,
 k:'Septic shock: infection with organ dysfunction and hypotension needing vasopressors despite fluids, plus lactate above 2 mmol/L. Cytokines and nitric oxide cause vasodilation (low SVR) and capillary leak; early cultures, antibiotics, fluids and norepinephrine.'
},
{
 id:'mu25', s:'Multisystem', d:'Physiology',
 q:'A 17-year-old boy collapses during an afternoon football practice in August when the temperature is 36°C (97°F) with high humidity. He had been running sprints in full pads for 2 hours. Teammates say he became confused and stumbled before falling. He has no medical history and takes no medications or supplements. On arrival of the athletic trainer, he is disoriented and combative. A rectal temperature is 41.6°C. Pulse is 148/min, respirations are 32/min and blood pressure is 96/50 mm Hg. His skin is hot; it is moist in some areas and dry in others. Pupils are equal and reactive. He has no neck stiffness. The trainer immerses him in an ice water tub before he is transported. In the hospital, his mental status normalizes as his temperature falls, but laboratory studies show organ injury.',
 labs:[['Sodium','146 mEq/L'],['Potassium','5.6 mEq/L'],['Creatinine','2.2 mg/dL'],['Creatine kinase','38,000 U/L'],['AST','420 U/L'],['ALT','310 U/L'],['Platelet count','88,000/mm³'],['INR','1.6'],['Glucose','74 mg/dL'],['Urinalysis','Dipstick 3+ blood, 0–2 red cells/hpf']],
 ask:'Which feature best distinguishes this condition from heat exhaustion?',
 c:[
  ['Central nervous system dysfunction with a core temperature above 40°C', 'Correct. Exertional heat stroke is defined by CNS dysfunction (confusion, seizures, coma) with core temperature above 40°C. It causes rhabdomyolysis, liver injury, DIC and kidney injury. Rapid cold-water immersion saves lives.'],
  ['A temperature of 38.5°C', 'Heat exhaustion has a temperature usually below 40°C.'],
  ['Nausea and headache', 'These occur in heat exhaustion too.'],
  ['Heavy sweating', 'Sweating may persist in exertional heat stroke, so its presence does not exclude the diagnosis.'],
  ['Muscle cramps', 'Heat cramps occur with sodium loss and normal temperature.'],
  ['A normal blood pressure', 'Blood pressure may be normal or low in either.'],
  ['Tachycardia', 'Both conditions cause tachycardia.']
 ], a:0,
 k:'Heat stroke = core temperature above 40°C plus CNS dysfunction, with multiorgan injury (rhabdomyolysis, liver injury, DIC, kidney injury). Heat exhaustion has normal mental status. Treat with immediate cold-water immersion.'
},
{
 id:'mu26', s:'Multisystem', d:'Microbiology',
 q:'A 22-year-old woman is brought to the emergency department because of fever, vomiting, watery diarrhea and dizziness that began suddenly 12 hours ago. She is on the third day of her menstrual period and has been using high-absorbency tampons, changing them about every 10 hours. She has no medical history and takes an oral contraceptive. She has had no sick contacts, recent travel or new foods. Temperature is 40.1°C, pulse is 132/min, respirations are 24/min, blood pressure is 74/40 mm Hg and oxygen saturation is 96% on room air. She is lethargic but oriented. There is a diffuse, blanching, sunburn-like red rash over her trunk and limbs, including the palms. Her conjunctivae are injected and her tongue is bright red. Pelvic examination shows a retained tampon and hyperemic vaginal mucosa without discharge. Neck is supple. Two weeks after recovery, the skin of her palms and soles peels. Blood cultures are negative. A culture of the tampon grows an organism that produces a toxin which binds MHC class II molecules on antigen-presenting cells and the Vβ region of T-cell receptors outside the normal antigen-binding groove.',
 labs:[['Leukocyte count','16,800/mm³'],['Platelet count','84,000/mm³'],['Creatinine','2.1 mg/dL'],['Creatine kinase','1,900 U/L'],['AST','142 U/L'],['Total bilirubin','2.0 mg/dL'],['Calcium','7.4 mg/dL'],['hCG','Negative']],
 ask:'Which mechanism best explains how this toxin causes shock?',
 c:[
  ['It raises cAMP by ADP-ribosylating Gs', 'Cholera and heat-labile E. coli toxins do this, causing watery diarrhea.'],
  ['It lyses red cells by forming membrane pores', 'Hemolysins and α-toxin form pores but do not cause this syndrome.'],
  ['It cleaves SNARE proteins at nerve endings', 'Botulinum and tetanus toxins do this.'],
  ['It cleaves desmoglein 1 in the epidermis', 'Exfoliative toxin causes scalded skin syndrome with blisters, not this rash and shock.'],
  ['It activates a large fraction of all T cells at once, releasing massive amounts of IL-2, interferon-γ and TNF', 'Correct. TSST-1 from Staphylococcus aureus is a superantigen that cross-links MHC II and the TCR Vβ chain without processing, activating up to 20% of T cells and causing a cytokine storm with shock, rash and multiorgan failure.'],
  ['It inactivates elongation factor 2, halting protein synthesis', 'Diphtheria and Pseudomonas exotoxin A do this.'],
  ['Lipid A activates TLR4 on macrophages', 'Endotoxin is a gram-negative product; the organism here is gram-positive.']
 ], a:4,
 k:'Toxic shock syndrome: fever, hypotension, diffuse erythroderma with later desquamation and multiorgan involvement. Superantigens (TSST-1 from S. aureus; streptococcal pyrogenic exotoxins) bind MHC II and TCR Vβ outside the groove, activating many T cells.'
},
{
 id:'mu27', s:'Multisystem', d:'Microbiology',
 q:'A 31-year-old man is admitted with 4 days of fever, severe muscle aches and headache, followed by sudden breathlessness. He spent the previous week cleaning out a long-closed cabin in rural New Mexico, where he swept up rodent droppings and nesting material. Temperature is 39.1°C, pulse is 124/min, blood pressure is 88/54 mm Hg and oxygen saturation is 84% on room air. Chest radiograph shows diffuse bilateral interstitial and alveolar infiltrates with a normal heart size. Hematocrit is 54%, platelets are 58,000/mm³, and the smear shows immunoblasts; lactate dehydrogenase and lactate are elevated. Blood cultures and a respiratory viral panel are negative.',
 ask:'Which organism is most likely, and how was it acquired?',
 c:[
  ['Yersinia pestis, acquired from a flea bite', 'Pneumonic plague gives bloody sputum and a positive blood culture, and usually follows a bubo or close contact with an infected animal.'],
  ['Histoplasma capsulatum, inhaled from bird or bat droppings', 'Histoplasmosis causes granulomatous lung disease over weeks, not sudden noncardiogenic pulmonary edema.'],
  ['Coccidioides immitis, inhaled from dust', 'Coccidioidomycosis causes subacute pneumonia with eosinophilia and erythema nodosum, not abrupt capillary leak with hemoconcentration.'],
  ['Leptospira interrogans, acquired through skin contact with contaminated water', 'Leptospirosis causes conjunctival suffusion with jaundice and kidney injury rather than this pulmonary picture.'],
  ['Francisella tularensis, acquired while skinning a rabbit', 'Tularemia follows handling of infected animals and usually causes ulceroglandular disease or a focal pneumonia.'],
  ['Sin Nombre hantavirus, inhaled from aerosolized rodent urine, droppings or saliva', 'Hantavirus cardiopulmonary syndrome follows inhalation of aerosols from deer mouse excreta in the rural southwestern United States. A febrile prodrome with myalgia is followed by abrupt capillary leak pulmonary edema and shock, with the classic triad of hemoconcentration, thrombocytopenia and circulating immunoblasts. Care is supportive, with extracorporeal support in severe cases.']
 ], a:5,
 k:'Hantavirus cardiopulmonary syndrome: rodent-excreta aerosols, febrile myalgic prodrome, then capillary leak pulmonary edema and shock with hemoconcentration, thrombocytopenia and immunoblasts.'
},
{
 id:'ms16', s:'Musculoskeletal', d:'Pathology',
 q:'A 67-year-old woman comes to the clinic because of pain in both knees for 4 years that has worsened in the past 6 months. The pain is worse after walking and at the end of the day, and improves with rest. She has stiffness for about 10 minutes after getting up in the morning. She has no fever, rash or swelling of other joints. She worked as a house cleaner for 30 years. She has obesity, hypertension and type 2 diabetes, and takes acetaminophen, metformin and lisinopril. She does not smoke. Her mother had "bad knees." Temperature is 36.7°C. Body mass index is 34 kg/m². Both knees have bony enlargement, mild varus deformity and crepitus with movement, with small cool effusions. Range of motion is reduced. There are hard nodules at the distal interphalangeal joints of several fingers. Wrists and metacarpophalangeal joints are normal. Knee radiographs show narrowing of the medial joint spaces, subchondral sclerosis, subchondral cysts and osteophytes. Aspirated knee fluid is clear and yellow.',
 labs:[['ESR','18 mm/h'],['C-reactive protein','0.4 mg/dL'],['Rheumatoid factor','Negative'],['Uric acid','5.8 mg/dL'],['Synovial fluid leukocytes','600/mm³'],['Synovial fluid crystals','None']],
 ask:'Which process is the primary cause of this patient\'s joint disease?',
 c:[
  ['Autoimmune synovial inflammation with pannus formation', 'This is rheumatoid arthritis, with long morning stiffness, MCP and wrist involvement and inflammatory fluid.'],
  ['Bacterial infection of the joint', 'Fluid is noninflammatory and she has no fever.'],
  ['Calcium pyrophosphate crystal deposition', 'Pseudogout shows rhomboid crystals and chondrocalcinosis.'],
  ['Avascular necrosis of the femoral condyles', 'This causes sudden pain and focal subchondral collapse, not bilateral osteophytes.'],
  ['Deposition of monosodium urate crystals', 'Fluid shows no crystals, and gout causes acute inflammatory attacks.'],
  ['Mechanical wear with chondrocyte-driven breakdown of articular cartilage', 'Correct. Osteoarthritis is degeneration of cartilage from mechanical stress, aging and obesity, with chondrocyte production of matrix-degrading enzymes, subchondral sclerosis, cysts, osteophytes and Heberden nodes. Synovial fluid is noninflammatory.'],
  ['HLA-B27-associated enthesitis', 'Spondyloarthropathies affect the spine and entheses in younger patients.']
 ], a:5,
 k:'Osteoarthritis: pain worse with use, under 30 minutes of morning stiffness, Heberden (DIP) and Bouchard (PIP) nodes, joint space narrowing, osteophytes, subchondral sclerosis and cysts; noninflammatory fluid.'
},
{
 id:'ms17', s:'Musculoskeletal', d:'Anatomy',
 q:'A 26-year-old professional volleyball player comes to the clinic because of weakness and a dull ache at the back of his right shoulder for 4 months. He has trouble with spiking because his arm feels weak when he rotates it outward. He recalls no specific injury. He has no neck pain or numbness. He has no medical history and takes no medications. Examination of the right shoulder shows visible wasting of the muscle below the spine of the scapula; the muscle above the spine appears normal. Strength of external rotation with the arm at his side is 3/5 on the right and 5/5 on the left. Abduction strength is normal. Sensation is intact over the shoulder and arm. The neck has full range of motion without pain. MRI of the shoulder shows no rotator cuff tear but a ganglion cyst at the spinoglenoid notch. Nerve conduction studies show denervation of only one muscle.',
 labs:[['Creatine kinase','140 U/L'],['ESR','6 mm/h']],
 ask:'Compression of which nerve at which location best explains these findings?',
 c:[
  ['Long thoracic nerve', 'This causes winging of the scapula from serratus anterior weakness.'],
  ['Musculocutaneous nerve', 'This weakens elbow flexion and reduces forearm sensation.'],
  ['Dorsal scapular nerve', 'This supplies the rhomboids and levator scapulae.'],
  ['Suprascapular nerve at the suprascapular notch, affecting both supraspinatus and infraspinatus', 'This would also weaken abduction and waste the muscle above the spine.'],
  ['Suprascapular nerve at the spinoglenoid notch, affecting only the infraspinatus', 'Correct. The suprascapular nerve supplies supraspinatus and infraspinatus. Compression at the spinoglenoid notch spares supraspinatus (its branch leaves earlier) and weakens external rotation; it is common in overhead athletes.'],
  ['Upper trunk of the brachial plexus', 'This affects many muscles and causes the "waiter\'s tip" posture.'],
  ['Axillary nerve at the surgical neck of the humerus', 'This weakens the deltoid and teres minor and reduces sensation over the lateral shoulder.']
 ], a:4,
 k:'Suprascapular nerve: supraspinatus (first 15° of abduction) and infraspinatus (external rotation). Entrapment at the spinoglenoid notch spares supraspinatus and isolates infraspinatus weakness.'
},
{
 id:'ms18', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 66-year-old man with osteoarthritis of the hips has taken naproxen twice daily for 2 years. He also has hypertension and stable coronary artery disease and takes low-dose aspirin, lisinopril and atorvastatin. Last month he was hospitalized for a bleeding gastric ulcer, which was treated endoscopically; H. pylori testing was negative. His orthopedist suggests switching his anti-inflammatory drug to one that more selectively inhibits one isoform of the target enzyme. His cardiologist is concerned about this choice. Blood pressure is 142/86 mm Hg. Creatinine is 1.3 mg/dL. The team reviews how the isoforms differ: one is constantly expressed in the gastric mucosa and platelets, and the other is induced by inflammation and is also expressed in vascular endothelium, where it makes prostacyclin.',
 ex:[{t:'table',title:'Cyclooxygenase isoforms',head:['','COX-1','COX-2'],rows:[['Expression','Constitutive','Induced by inflammation; constitutive in endothelium and kidney'],['Main products','Gastric protective prostaglandins; platelet thromboxane A2','Inflammatory prostaglandins; endothelial prostacyclin (PGI2)']]}],
 ask:'Which statement best explains the cardiologist\'s concern about a selective COX-2 inhibitor?',
 c:[
  ['Selective COX-2 inhibitors block the antiplatelet effect of aspirin, so they should be avoided', 'Ibuprofen can interfere with aspirin\'s binding to COX-1; this is not the main issue with celecoxib.'],
  ['Selective COX-2 inhibitors cause more gastric ulcers than naproxen', 'They cause fewer ulcers.'],
  ['Selective COX-2 inhibitors reduce endothelial prostacyclin while leaving platelet thromboxane unopposed, raising the risk of thrombotic events', 'Correct. Celecoxib spares COX-1 (less gastric injury and no antiplatelet effect) but tips the balance toward thromboxane, increasing MI and stroke risk; all NSAIDs can raise blood pressure and impair kidney function.'],
  ['Selective COX-2 inhibitors increase prostacyclin production', 'They decrease it.'],
  ['Selective COX-2 inhibitors cause agranulocytosis', 'This is not a typical effect.'],
  ['Selective COX-2 inhibitors are contraindicated with statins', 'There is no important interaction.'],
  ['Selective COX-2 inhibitors irreversibly inhibit platelet COX-1, causing bleeding', 'Aspirin irreversibly inhibits COX-1; celecoxib spares it.']
 ], a:2,
 k:'COX-1: gastric protection and platelet thromboxane. COX-2: inflammation and endothelial prostacyclin. Selective COX-2 inhibitors cause fewer ulcers but raise thrombotic risk; all NSAIDs can worsen hypertension, kidney function and heart failure.'
},
{
 id:'ms19', s:'Musculoskeletal', d:'Pathology',
 q:'A 23-year-old woman comes to the emergency department because of pain and swelling of her right knee for 2 days. A week ago she had fever, aching in her wrists and ankles, and a few small painful bumps on her hands and feet. Those symptoms improved, but now the knee is very painful and she cannot bear weight. She has had two new sexual partners in the past 2 months and uses condoms inconsistently. Her last menstrual period ended 9 days ago. Temperature is 38.4°C, pulse is 104/min and blood pressure is 118/72 mm Hg. The right knee is warm, red and swollen with a large effusion and painful range of motion. There is tenderness and swelling along the tendons on the back of the left wrist and hand. A few small pustules on a red base are present on the fingers and left ankle. Arthrocentesis is performed.',
 labs:[['Leukocyte count','12,400/mm³'],['ESR','64 mm/h'],['Synovial fluid leukocytes','62,000/mm³, 90% neutrophils'],['Synovial fluid Gram stain','No organisms seen'],['Synovial fluid crystals','None'],['Blood cultures','No growth at 48 hours'],['Cervical nucleic acid amplification test','Positive'],['hCG','Negative']],
 ask:'Which organism is the most likely cause of the knee infection?',
 c:[
  ['Staphylococcus aureus', 'The most common cause of septic arthritis overall, but the rash, tenosynovitis and sexual history point to gonococcus.'],
  ['Borrelia burgdorferi', 'Lyme arthritis affects the knee but with less inflammatory fluid and no pustules.'],
  ['Salmonella', 'This causes osteomyelitis in sickle cell disease.'],
  ['Neisseria gonorrhoeae', 'Correct. Disseminated gonococcal infection causes a triad of tenosynovitis, dermatitis (few pustules) and polyarthralgia, or a purulent monoarthritis in sexually active young adults, often after menstruation. Joint fluid cultures and Gram stain are often negative; NAAT of mucosal sites confirms it.'],
  ['Streptococcus pyogenes', 'This causes septic arthritis less commonly and without this rash.'],
  ['Chlamydia trachomatis causing direct joint infection', 'Chlamydia causes reactive arthritis, a sterile inflammation, not purulent arthritis with pustules.'],
  ['Pseudomonas aeruginosa', 'Seen in people who inject drugs, often in the sternoclavicular joint.']
 ], a:3,
 k:'Disseminated gonococcal infection: young sexually active adults (often around menses) with migratory polyarthralgia, tenosynovitis and pustular skin lesions, or purulent monoarthritis; diagnose with NAAT of genital, throat and rectal sites; treat with ceftriaxone.'
},
{
 id:'ms20', s:'Musculoskeletal', d:'Physiology',
 q:'A 24-year-old man is brought to the emergency department 3 hours after his left leg was crushed under a fallen pallet at a warehouse. Radiographs show a closed fracture of the mid-shaft of the left tibia, which is splinted. Over the next 4 hours, his pain increases despite IV morphine and is out of proportion to the injury. Pain is severe when the nurse passively flexes his toes. He reports tingling between the first and second toes. Pulse is 102/min and blood pressure is 138/84 mm Hg. The anterior lower leg is swollen and tense, like wood to the touch. The dorsalis pedis and posterior tibial pulses are palpable, and capillary refill is 2 seconds. The pressure measured in the anterior compartment is 54 mm Hg, and his diastolic pressure is 84 mm Hg. Emergency fasciotomy is performed.',
 labs:[['Creatine kinase','6,400 U/L'],['Potassium','5.0 mEq/L'],['Creatinine','1.1 mg/dL'],['Hemoglobin','13.8 g/dL']],
 ask:'Which mechanism explains the tissue injury in this condition even though distal pulses remain normal?',
 c:[
  ['Venous thrombosis of the popliteal vein', 'DVT causes swelling but rarely compartment syndrome after trauma.'],
  ['Fat embolism from the fracture blocking muscle arterioles', 'Fat embolism causes respiratory and neurologic symptoms with petechiae.'],
  ['Increased arterial pressure forcing fluid out of capillaries', 'The problem is high tissue pressure, not high arterial pressure.'],
  ['Thrombosis of the anterior tibial artery', 'Arterial occlusion would cause pulselessness and pallor early.'],
  ['Direct laceration of the deep fibular nerve by bone fragments', 'Nerve laceration would not explain the tense compartment or pain with passive stretch.'],
  ['Release of potassium from crushed muscle causing vasoconstriction', 'Rhabdomyolysis releases potassium, but it is not the mechanism of compartment syndrome.'],
  ['Rising pressure in a closed fascial space collapses low-pressure capillaries and venules, so tissue perfusion stops before arterial flow is blocked', 'Correct. Compartment syndrome occurs when compartment pressure exceeds capillary perfusion pressure. Pulses usually stay present until late. A difference between diastolic and compartment pressure under 30 mm Hg (here 30) supports fasciotomy.']
 ], a:6,
 k:'Compartment syndrome: pain out of proportion, pain with passive stretch, tense compartment and paresthesias; pulses are often present. Rising pressure collapses capillaries and venules. Treat with fasciotomy (delta pressure under 30 mm Hg).'
},
{
 id:'ms21', s:'Musculoskeletal', d:'Biochemistry',
 q:'A 58-year-old woman comes to the clinic because of diffuse bone pain and weakness for 8 months. She has trouble rising from a chair and climbing stairs, and walks with a waddling gait. She had a gastric bypass operation 9 years ago and stopped taking her supplements 5 years ago. She rarely goes outdoors. She has no history of fractures. Pulse is 76/min and blood pressure is 124/76 mm Hg. There is tenderness to pressure over the ribs, pelvis and tibias. Proximal muscle strength is 4/5 in the hips. Radiographs of the pelvis show bands of low density running perpendicular to the cortex of the femoral necks and pubic rami. A bone biopsy after tetracycline labeling shows wide seams of unmineralized osteoid and a reduced distance between labels.',
 labs:[['Calcium','8.2 mg/dL'],['Phosphate','2.1 mg/dL'],['Alkaline phosphatase','340 U/L'],['25-Hydroxyvitamin D','6 ng/mL (low)'],['PTH','168 pg/mL (high)'],['Creatinine','0.8 mg/dL'],['Albumin','3.8 g/dL'],['Magnesium','1.9 mg/dL']],
 ask:'Which process best explains her bone disease?',
 c:[
  ['Defective type I collagen synthesis', 'This is osteogenesis imperfecta.'],
  ['Defective osteoclast function causing dense brittle bone', 'This is osteopetrosis.'],
  ['Primary overproduction of PTH by a parathyroid adenoma', 'Primary hyperparathyroidism has high calcium.'],
  ['Increased osteoclast and osteoblast activity forming disorganized mosaic bone', 'This is Paget disease, which has high alkaline phosphatase but normal calcium and phosphate.'],
  ['Reduced bone mass with normally mineralized bone', 'This is osteoporosis, in which calcium, phosphate, alkaline phosphatase and PTH are normal.'],
  ['Defective mineralization of newly formed osteoid because of low calcium and phosphate from vitamin D deficiency', 'Correct. Osteomalacia is impaired mineralization of osteoid in adults. Malabsorption after bypass causes vitamin D deficiency, low calcium and phosphate, secondary hyperparathyroidism, high alkaline phosphatase and pseudofractures (Looser zones).'],
  ['Replacement of marrow by plasma cells causing lytic lesions', 'Myeloma has lytic lesions and often normal alkaline phosphatase.']
 ], a:5,
 k:'Osteomalacia (adult) and rickets (child): defective osteoid mineralization from vitamin D, calcium or phosphate deficiency; low calcium and phosphate, high PTH and alkaline phosphatase, Looser zones and proximal weakness.'
},
{
 id:'ms22', s:'Musculoskeletal', d:'Pathology',
 q:'A 27-year-old man comes to the clinic because of a painful swollen right knee and left heel for 1 week. Three weeks ago he had burning with urination and a clear urethral discharge after unprotected sex with a new partner. He also has red, gritty eyes. He has no rash on the palms or soles and no diarrhea. He takes no medications. Temperature is 37.8°C. Both conjunctivae are injected without discharge. The right knee has a warm effusion. There is tenderness where the Achilles tendon attaches to the heel. Two toes on the left foot are diffusely swollen ("sausage digits"). There are painless shallow erosions on the glans of the penis. Arthrocentesis of the knee shows inflammatory fluid without crystals or organisms.',
 labs:[['ESR','48 mm/h'],['C-reactive protein','4.6 mg/dL'],['Synovial fluid leukocytes','18,000/mm³'],['Synovial fluid culture','No growth'],['Urine nucleic acid amplification test','Positive for Chlamydia trachomatis'],['HLA-B27','Positive'],['Rheumatoid factor','Negative']],
 ask:'Which statement best describes the cause of his joint disease?',
 c:[
  ['Lyme arthritis', 'No tick exposure or erythema migrans.'],
  ['A sterile autoimmune arthritis triggered by an infection elsewhere, associated with HLA-B27', 'Correct. Reactive arthritis follows genitourinary (Chlamydia) or enteric (Shigella, Salmonella, Yersinia, Campylobacter) infection with asymmetric oligoarthritis, enthesitis, dactylitis, conjunctivitis or uveitis, urethritis and mucocutaneous lesions.'],
  ['Viral arthritis from parvovirus B19', 'Parvovirus causes symmetric small-joint arthritis without urethritis or enthesitis.'],
  ['Deposition of urate crystals', 'No crystals were found.'],
  ['Disseminated gonococcal infection', 'Gonococcal arthritis is purulent with pustules and tenosynovitis.'],
  ['Direct bacterial infection of the knee by Chlamydia', 'Joint cultures are sterile; the arthritis is immune mediated.'],
  ['Rheumatoid arthritis', 'RA is symmetric and involves small joints of the hands.']
 ], a:1,
 k:'Reactive arthritis: HLA-B27 seronegative spondyloarthropathy weeks after GU (Chlamydia) or GI infection; asymmetric lower-limb arthritis, enthesitis, dactylitis, conjunctivitis/uveitis, urethritis and circinate balanitis or keratoderma.'
},
{
 id:'ms23', s:'Musculoskeletal', d:'Anatomy',
 q:'A 78-year-old woman is brought to the emergency department after she slipped on ice and fell onto her outstretched right arm. She has osteoporosis treated with alendronate. She has severe pain in the right shoulder. Her arm is held against her side and she cannot lift it. There is bruising over the upper arm. Radiographs show a fracture through the surgical neck of the humerus with mild displacement. Two days after the injury, when the pain is better controlled, she still cannot lift her arm away from her side past about 15 degrees, and she has difficulty rotating her arm outward. There is an area of numbness the size of a palm over the lateral side of the upper arm. Elbow, wrist and hand function and sensation are normal.',
 labs:[['Calcium','9.2 mg/dL'],['25-Hydroxyvitamin D','24 ng/mL'],['Alkaline phosphatase','104 U/L']],
 ask:'Which nerve was most likely injured, and which structures does it supply?',
 c:[
  ['Axillary nerve, supplying the deltoid and teres minor and the skin over the lateral shoulder', 'Correct. The axillary nerve and posterior circumflex humeral artery wrap around the surgical neck. Injury causes weak abduction beyond 15 degrees, weak external rotation (teres minor) and numbness over the "regimental badge" area.'],
  ['Ulnar nerve, supplying intrinsic hand muscles', 'Hand function is normal.'],
  ['Long thoracic nerve, supplying serratus anterior', 'This causes winged scapula.'],
  ['Suprascapular nerve, supplying supraspinatus and infraspinatus', 'This affects the first 15° of abduction; she can abduct to 15°.'],
  ['Musculocutaneous nerve, supplying biceps and brachialis', 'Elbow flexion is normal.'],
  ['Median nerve, supplying forearm flexors and thenar muscles', 'Hand function is normal.'],
  ['Radial nerve, supplying the wrist and finger extensors', 'Radial nerve injury follows midshaft fractures and causes wrist drop.']
 ], a:0,
 k:'Surgical neck fracture or anterior shoulder dislocation can injure the axillary nerve (deltoid, teres minor, lateral shoulder skin) and posterior circumflex humeral artery. Midshaft fracture: radial nerve. Medial epicondyle: ulnar nerve. Supracondylar: median nerve.'
},
{
 id:'ne17', s:'Neurology', d:'Pathology',
 q:'A 62-year-old man is brought to the clinic by his wife because of headaches and personality changes for 6 weeks. The headaches are worse in the morning and when he bends over, and he has vomited twice on waking. His wife says he has become apathetic and has stopped paying bills, which he managed for 30 years. Last week he had a seizure that started with jerking of his left hand. He has hypertension and takes lisinopril. He has no history of cancer. He smoked for 20 years and quit 15 years ago. Temperature is 36.8°C, pulse is 64/min and blood pressure is 158/92 mm Hg. He has bilateral papilledema, mild left-sided weakness and a left pronator drift. MRI of the brain shows a 6-cm mass in the right frontal lobe that crosses the corpus callosum into the left hemisphere, with a thick, irregular ring of contrast enhancement around a necrotic center and surrounding edema. CT of the chest, abdomen and pelvis shows no other masses. A biopsy is performed.',
 labs:[['Sodium','138 mEq/L'],['Glucose','108 mg/dL'],['Leukocyte count','8,600/mm³'],['HIV antigen/antibody','Negative'],['IDH1 R132H immunostain','Negative']],
 ask:'Biopsy is most likely to show which features?',
 c:[
  ['Highly pleomorphic astrocytic cells with necrosis surrounded by palisading tumor cells and microvascular proliferation; GFAP positive', 'Correct. Glioblastoma (IDH-wildtype, grade 4) is the most common malignant primary brain tumor of adults. It often crosses the corpus callosum ("butterfly glioma") and shows pseudopalisading necrosis and vascular proliferation.'],
  ['Rosenthal fibers and eosinophilic granular bodies', 'This is pilocytic astrocytoma, a benign cerebellar tumor of children.'],
  ['Round cells with clear cytoplasm ("fried egg") and chicken-wire capillaries', 'This is oligodendroglioma, usually frontal with calcifications.'],
  ['Small round blue cells forming Homer Wright rosettes', 'This is medulloblastoma in the cerebellum of children.'],
  ['Perivascular pseudorosettes', 'This is ependymoma, often in the fourth ventricle of children.'],
  ['Whorls of spindle cells and psammoma bodies attached to the dura', 'This is meningioma, an extra-axial dural mass.'],
  ['Large atypical B cells clustering around vessels', 'Primary CNS lymphoma is linked to HIV and usually periventricular.']
 ], a:0,
 k:'Glioblastoma: most common malignant primary brain tumor in adults; ring-enhancing mass that can cross the corpus callosum; pseudopalisading necrosis, microvascular proliferation, GFAP positive; median survival about 15 months.'
},
{
 id:'ne18', s:'Neurology', d:'Physiology',
 q:'A 64-year-old man with chronic kidney disease is brought to the emergency department because of generalized weakness and palpitations. He recently began taking a potassium supplement and a salt substitute on the advice of a friend. His serum potassium is 7.4 mEq/L. An ECG shows peaked T waves and a widened QRS complex. He receives IV calcium gluconate, insulin with glucose, and albuterol. A medical student asks how a high extracellular potassium affects the excitability of nerve and muscle cells. The attending explains with a diagram that shows the resting membrane potential at normal and high extracellular potassium, along with the threshold potential, and that partial depolarization at rest inactivates many voltage-gated sodium channels.',
 ex:[{t:'line',title:'Membrane potential of a skeletal muscle cell',x:{label:'Extracellular potassium (mEq/L)',min:2,max:10,step:1},y:{label:'Membrane potential (mV)',min:-100,max:-40,step:10},series:[{name:'Resting potential',pts:[[2,-98],[3,-94],[4,-90],[5,-86],[6,-82],[7,-78],[8,-75],[9,-72],[10,-69]]},{name:'Threshold',pts:[[2,-58],[10,-58]],dash:true}]}],
 labs:[['Potassium','7.4 mEq/L'],['Calcium','8.8 mg/dL'],['Bicarbonate','17 mEq/L'],['Creatinine','4.2 mg/dL'],['Glucose','104 mg/dL']],
 ask:'Which statement best explains the effects of hyperkalemia on the resting membrane?',
 c:[
  ['Hyperkalemia opens chloride channels, hyperpolarizing the cell', 'Chloride is not the explanation.'],
  ['The resting potential becomes more negative, moving it away from threshold', 'This occurs with hypokalemia.'],
  ['The potassium gradient across the membrane falls, so the resting potential becomes less negative; sustained depolarization inactivates sodium channels and reduces excitability', 'Correct. The resting potential is mainly set by potassium efflux through leak channels (near the Nernst potential for K+). Higher extracellular K+ depolarizes the membrane, initially raising excitability, then inactivating Na+ channels, causing weakness and conduction slowing. Calcium raises threshold and restores the gap.'],
  ['The Na+/K+-ATPase stops, causing immediate hyperpolarization', 'The pump contributes a small amount; blocking it does not hyperpolarize the cell.'],
  ['Hyperkalemia raises the threshold potential, so the cell cannot fire', 'Calcium (not potassium) raises the threshold.'],
  ['The equilibrium potential for potassium becomes more negative', 'It becomes less negative as extracellular K+ rises.'],
  ['The resting potential is set mainly by sodium, so potassium has little effect', 'Resting permeability is highest to K+.']
 ], a:2,
 k:'Resting membrane potential is set mainly by K+ leak (near E_K). Hyperkalemia depolarizes the resting membrane and inactivates Na+ channels (weakness, wide QRS, arrhythmias); IV calcium stabilizes the membrane by restoring the threshold gap.'
},
{
 id:'ne19', s:'Neurology', d:'Anatomy',
 q:'A 71-year-old man undergoes open repair of a thoracoabdominal aortic aneurysm. He has hypertension and peripheral artery disease and smoked for 50 years. The operation requires prolonged clamping of the aorta above the renal arteries. When he wakes from anesthesia, he cannot move either leg. Examination shows flaccid paralysis of both legs with absent reflexes. He cannot feel a pinprick or temperature below the level of the umbilicus on either side. However, he can tell when his toes are moved up or down with his eyes closed, and he feels the vibration of a tuning fork at both ankles. He has urinary retention. Upper limb strength and sensation are normal. MRI of the spine shows high signal in the anterior two-thirds of the spinal cord from T8 downward.',
 labs:[['Hemoglobin','10.2 g/dL'],['Creatinine','1.6 mg/dL'],['Lactate','2.2 mmol/L']],
 ask:'Which structure\'s blood supply was most likely interrupted?',
 c:[
  ['The basilar artery', 'Basilar occlusion causes brainstem signs and quadriplegia.'],
  ['The posterior spinal arteries', 'These supply the dorsal columns, which are spared.'],
  ['The vertebral arteries', 'These supply the cervical cord and brainstem; his arms are normal.'],
  ['The internal iliac arteries', 'These supply pelvic organs and gluteal muscles, not the spinal cord.'],
  ['The middle cerebral artery', 'MCA strokes affect the face and arm more than the leg.'],
  ['The anterior spinal artery territory, fed in the lower cord by the artery of Adamkiewicz', 'Correct. The anterior spinal artery supplies the anterior two-thirds of the cord (corticospinal and spinothalamic tracts, anterior horns). The great radicular artery usually arises from the aorta at T9–T12; clamping can infarct the cord, sparing the dorsal columns (posterior spinal arteries).'],
  ['The anterior cerebral artery', 'ACA strokes cause contralateral leg weakness, not bilateral paralysis with a sensory level.']
 ], a:5,
 k:'Anterior spinal artery syndrome: bilateral paralysis and loss of pain and temperature below the lesion with preserved vibration and position sense. Causes include aortic surgery or dissection affecting the artery of Adamkiewicz (T9–T12).'
},
{
 id:'ne20', s:'Neurology', d:'Microbiology',
 q:'A 38-year-old woman is brought to the emergency department because of fever, headache and confusion for 2 days. Her husband says she has been acting strangely, smelling burnt rubber that is not there and saying odd things. This morning she had a seizure. She has no medical history and takes no medications. She has not traveled, and she has no animal or insect exposures. Temperature is 39.2°C, pulse is 108/min and blood pressure is 132/84 mm Hg. She is disoriented and has difficulty naming objects. Neck flexion is mildly painful. There is no rash. MRI of the brain shows bilateral but asymmetric high T2 signal in the medial temporal lobes and insula, with areas of hemorrhage. EEG shows periodic sharp waves over the left temporal lobe. Lumbar puncture is performed, and IV treatment is started immediately without waiting for results.',
 labs:[['CSF opening pressure','22 cm H2O'],['CSF leukocytes','140/mm³ (88% lymphocytes)'],['CSF red cells','420/mm³'],['CSF protein','86 mg/dL'],['CSF glucose','62 mg/dL (serum 102)'],['CSF Gram stain','No organisms'],['Sodium','134 mEq/L']],
 ask:'Which drug should be given, and how does it work?',
 c:[
  ['Ceftriaxone and vancomycin, which inhibit cell wall synthesis', 'Bacterial meningitis would show neutrophils and low glucose.'],
  ['Amphotericin B, which binds ergosterol', 'This treats cryptococcal or other fungal meningitis.'],
  ['Oseltamivir, a neuraminidase inhibitor', 'This treats influenza.'],
  ['Ganciclovir, activated by viral UL97 kinase', 'Ganciclovir treats CMV.'],
  ['Ribavirin, which inhibits IMP dehydrogenase', 'Not used for HSV encephalitis.'],
  ['Foscarnet, a pyrophosphate analog that needs no activation', 'Reserved for acyclovir-resistant HSV or CMV.'],
  ['Acyclovir, a guanosine analog activated by viral thymidine kinase that inhibits viral DNA polymerase', 'Correct. Herpes simplex type 1 encephalitis affects the temporal lobes (hemorrhagic necrosis, olfactory hallucinations, aphasia, seizures). Acyclovir is phosphorylated first by viral thymidine kinase, so it works in infected cells. Confirm with CSF HSV PCR.']
 ], a:6,
 k:'HSV-1 encephalitis: fever, altered behavior, olfactory hallucinations, aphasia and seizures with temporal lobe hemorrhagic lesions; lymphocytic CSF with red cells; start IV acyclovir immediately.'
},
{
 id:'ne21', s:'Neurology', d:'Pathology',
 q:'A 52-year-old woman comes to the clinic because of gradually worsening hearing in her left ear and ringing in that ear for 2 years. Over the past few months she has felt unsteady when walking in the dark. She has no vertigo attacks. She has no family history of hearing loss. A Weber test lateralizes to the right ear, and the Rinne test shows air conduction better than bone conduction in both ears. The left corneal reflex is reduced. Facial strength is normal. She has mild left-sided incoordination on finger-to-nose testing. Audiometry shows high-frequency sensorineural hearing loss on the left with poor speech discrimination. MRI shows a 2.5-cm enhancing mass at the left cerebellopontine angle that extends into and widens the internal auditory canal.',
 labs:[['Glucose','96 mg/dL'],['TSH','1.8 µU/mL']],
 ask:'Which type of cell gives rise to this tumor?',
 c:[
  ['Neurons of the spiral ganglion', 'Neuronal tumors are rare here.'],
  ['Oligodendrocytes', 'Oligodendrocytes myelinate CNS axons, not peripheral nerves.'],
  ['Ependymal cells', 'Ependymomas arise in the ventricles.'],
  ['Hair cells of the cochlea', 'Hair cells do not form tumors.'],
  ['Schwann cells of the vestibular portion of cranial nerve VIII', 'Correct. Vestibular schwannoma (acoustic neuroma) arises from Schwann cells, which come from neural crest; it is S-100 positive with Antoni A and B areas and Verocay bodies. Bilateral tumors suggest NF2.'],
  ['Arachnoid cap cells', 'Meningiomas also occur at the CP angle but are dural-based and usually do not widen the internal auditory canal.'],
  ['Astrocytes', 'Astrocytomas are intra-axial.']
 ], a:4,
 k:'Vestibular schwannoma: unilateral sensorineural hearing loss, tinnitus, imbalance; at the cerebellopontine angle it may compress CN V (reduced corneal reflex) and VII. Schwann cell origin, S-100+, Antoni A/B, Verocay bodies; bilateral = NF2.'
},
{
 id:'ne22', s:'Neurology', d:'Histology',
 q:'A 58-year-old woman comes to the clinic because of headaches for 1 year and a seizure 2 weeks ago. Her husband noticed she has been more forgetful. She had a mastectomy for breast cancer 6 years ago and has had no recurrence. Neurologic examination shows mild weakness of the right leg. MRI shows a 4-cm extra-axial mass over the left convexity near the falx, attached to the dura with a "dural tail" of enhancement, compressing but not invading the adjacent brain. CT shows calcifications within the mass and thickening of the overlying bone. The mass is completely removed. Microscopic examination shows whorled clusters of uniform spindle-shaped cells with indistinct borders and scattered concentric laminated calcifications. The cells stain positive for epithelial membrane antigen and progesterone receptor.',
 labs:[['Calcium','9.4 mg/dL'],['Alkaline phosphatase','86 U/L']],
 ask:'The laminated calcifications in this tumor are an example of which process?',
 c:[
  ['Metastatic calcification from hypercalcemia', 'Calcium is normal.'],
  ['Accumulation of hemosiderin from old bleeding', 'Hemosiderin is brown and Prussian blue positive.'],
  ['Lipofuscin accumulation', 'Lipofuscin is a yellow-brown wear-and-tear pigment.'],
  ['Dystrophic calcification in dead or degenerating tumor cells (psammoma bodies)', 'Correct. Meningiomas (from arachnoid cap cells) form whorls and psammoma bodies, which are dystrophic calcifications with normal serum calcium. They are more common in women and often express progesterone receptors.'],
  ['Calcification of metastatic breast cancer', 'The tumor is EMA and PR positive with meningothelial whorls, typical of meningioma.'],
  ['Deposition of amyloid', 'Amyloid stains with Congo red.'],
  ['Ossification by osteoblasts in the tumor', 'Bone thickening (hyperostosis) occurs in adjacent skull, but psammoma bodies are calcified cell remnants.']
 ], a:3,
 k:'Meningioma: extra-axial dural-based mass with dural tail, whorls of spindle cells and psammoma bodies (dystrophic calcification); more common in women. Psammoma bodies also occur in papillary thyroid, serous ovarian and mesothelioma.'
},
{
 id:'ne23', s:'Neurology', d:'Pathology',
 q:'A 6-year-old boy is brought to the clinic because of morning headaches and vomiting for 1 month. His teacher says he has become clumsy, and he has fallen several times on the playground. He walks with a wide-based, unsteady gait. Funduscopic examination shows papilledema. He has truncal ataxia but little limb incoordination. MRI shows a mass in the midline of the cerebellum (vermis) that fills the fourth ventricle and causes obstructive hydrocephalus. MRI of the spine shows small nodules coating the surface of the lower spinal cord. Resection is performed. Microscopic examination shows sheets of small cells with scant cytoplasm and hyperchromatic nuclei, many mitoses, and cells arranged in circles around central fibrillary material.',
 labs:[['Sodium','139 mEq/L'],['Leukocyte count','7,800/mm³'],['CSF cytology','Malignant small round cells']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It arises from ependymal cells and forms perivascular pseudorosettes', 'This describes ependymoma.'],
  ['It is a malignant embryonal tumor that can spread through cerebrospinal fluid ("drop metastases")', 'Correct. Medulloblastoma is the most common malignant brain tumor in children; it arises in the cerebellar vermis, has small round blue cells with Homer Wright rosettes, and seeds the CSF. It is radiosensitive.'],
  ['It arises from the pineal gland and causes Parinaud syndrome', 'This describes germinoma or pineal tumors.'],
  ['It arises from remnants of Rathke pouch and calcifies', 'This describes craniopharyngioma.'],
  ['It is a metastasis from a neuroblastoma', 'Neuroblastoma metastasizes to bone and liver, rarely the cerebellum.'],
  ['It is a benign tumor with Rosenthal fibers and a cystic component', 'This describes pilocytic astrocytoma, usually a cystic lateral cerebellar mass.'],
  ['It is associated with von Hippel-Lindau disease and polycythemia', 'This describes hemangioblastoma.']
 ], a:1,
 k:'Medulloblastoma: children, midline cerebellar (vermis) mass with truncal ataxia and hydrocephalus; small round blue cells with Homer Wright rosettes; spreads through CSF (drop metastases).'
},
{
 id:'ne24', s:'Neurology', d:'Physiology',
 q:'Researchers study conduction in nerve fibers from a rat. They record from three fibers of similar diameter: fiber 1 is unmyelinated, fiber 2 is myelinated and normal, and fiber 3 is myelinated but has been exposed to a toxin that strips myelin from some internodes. In fiber 2, action potentials appear to jump from one gap in the myelin to the next, and conduction is about 50 times faster than in fiber 1. Voltage-gated sodium channels in fiber 2 are clustered densely at the gaps. In fiber 3, conduction slows greatly and fails completely in some segments, even though the axon itself is intact. The researchers compare these results with findings from a 28-year-old woman with multiple sclerosis and a 40-year-old man with Guillain-Barré syndrome.',
 ex:[{t:'bar',title:'Conduction velocity',cats:['Fiber 1 (unmyelinated)','Fiber 2 (myelinated)','Fiber 3 (demyelinated)'],series:[{name:'Velocity (m/s)',vals:[1,50,6]}],y:{label:'m/s',min:0,max:60,step:10}}],
 ask:'Which property of myelin most directly explains the faster conduction in fiber 2?',
 c:[
  ['It increases the axon diameter', 'Diameter is similar among fibers; myelin acts by insulation.'],
  ['It shortens the length constant', 'It lengthens the length constant.'],
  ['It increases the number of sodium channels along the internodes', 'Sodium channels concentrate at the nodes, not internodes.'],
  ['It increases membrane resistance and decreases capacitance, so current spreads farther along the axon between nodes', 'Correct. Myelin insulates the internodes, raising the length constant and reducing the charge needed to depolarize; action potentials regenerate only at nodes of Ranvier (saltatory conduction). Demyelination slows or blocks conduction.'],
  ['It actively pumps sodium into the axon', 'Myelin is a passive insulator.'],
  ['It shortens the refractory period of each channel', 'Myelin does not change channel kinetics.'],
  ['It increases membrane capacitance so the membrane stores more charge', 'Myelin decreases capacitance.']
 ], a:3,
 k:'Myelin increases membrane resistance and lowers capacitance, lengthening the length constant so action potentials jump between nodes of Ranvier (saltatory conduction). CNS myelin is made by oligodendrocytes (lost in MS); PNS myelin by Schwann cells (lost in Guillain-Barré).'
},
{
 id:'ne25', s:'Neurology', d:'Anatomy',
 q:'A 32-year-old man comes to the clinic because he burned both hands while cooking without feeling it. Over the past year he has noticed he cannot feel hot water in the shower on his shoulders and arms. He has mild aching in his neck. He was born with a Chiari I malformation that was found on imaging after a car crash 5 years ago, but he had no symptoms then. Examination shows loss of pain and temperature sensation in a cape-like distribution over both shoulders, arms and the upper chest. Light touch, vibration and position sense are normal everywhere. There is wasting of the small muscles of both hands, and the arm reflexes are reduced. Leg strength, reflexes and sensation are normal. MRI shows a fluid-filled cavity in the center of the cervical spinal cord from C3 to T1 and low-lying cerebellar tonsils.',
 labs:[['Glucose','92 mg/dL'],['Vitamin B12','480 pg/mL']],
 ask:'Damage to which structure best explains the sensory loss?',
 c:[
  ['Thalamic VPL nucleus', 'A thalamic lesion would cause contralateral loss of all sensory modalities.'],
  ['Lateral corticospinal tracts', 'Leg strength is normal.'],
  ['Crossing spinothalamic fibers in the anterior white commissure', 'Correct. A central cord cavity (syrinx) first damages fibers crossing in the anterior white commissure, causing bilateral loss of pain and temperature in a cape distribution with preserved dorsal columns. Expansion into anterior horns causes hand weakness and atrophy.'],
  ['Spinal trigeminal nucleus', 'This would cause facial sensory loss.'],
  ['Spinocerebellar tracts', 'These carry unconscious proprioception and would cause ataxia.'],
  ['Dorsal columns', 'Vibration and position sense are preserved.'],
  ['Dorsal root ganglia', 'Ganglion damage would affect all sensory modalities.']
 ], a:2,
 k:'Syringomyelia: central cord cavity (often with Chiari I) damages crossing spinothalamic fibers in the anterior white commissure → bilateral cape-like loss of pain and temperature with preserved touch, vibration and proprioception; anterior horn damage → hand atrophy.'
},
{
 id:'ne26', s:'Neurology', d:'Biochemistry',
 q:'A 9-month-old girl is brought to the clinic because of developmental delay. She cannot sit without support or reach for toys. Her parents emigrated from a country without routine newborn screening, and she was born at home. She has had eczema since 2 months of age and two episodes of seizure. Her mother notes that the baby\'s urine and skin have a musty, "mousy" smell. Her parents have dark hair and eyes. Examination shows a fair-skinned infant with blond hair and blue eyes, microcephaly, increased muscle tone and eczema on the cheeks and arms. Laboratory testing shows a very high blood phenylalanine. Tetrahydrobiopterin levels are normal. The family asks what caused the light skin and hair.',
 labs:[['Phenylalanine','1,840 µmol/L (normal under 120)'],['Tyrosine','28 µmol/L (low)'],['Tetrahydrobiopterin','Normal'],['TSH','2.2 µU/mL']],
 ask:'Which mechanism best explains her pale skin and hair?',
 c:[
  ['Deficient fumarylacetoacetate hydrolase', 'This causes tyrosinemia type 1 with liver failure.'],
  ['Absent tyrosinase activity from a gene defect', 'This is oculocutaneous albinism, without high phenylalanine or developmental delay.'],
  ['Deficient homogentisate oxidase', 'This causes alkaptonuria with dark urine and ochronosis.'],
  ['Deficient dihydrobiopterin reductase', 'This causes malignant PKU, but tetrahydrobiopterin is normal.'],
  ['Deficient phenylalanine hydroxylase lowers tyrosine, the precursor of melanin, and high phenylalanine inhibits tyrosinase', 'Correct. Classic phenylketonuria is autosomal recessive loss of phenylalanine hydroxylase. Tyrosine becomes essential and melanin falls; phenylalanine and its products (phenylketones) damage the developing brain. A low-phenylalanine diet started early prevents disability.'],
  ['Copper deficiency impairing tyrosinase', 'Menkes disease causes kinky hair and connective tissue problems.'],
  ['Autoimmune destruction of melanocytes', 'This is vitiligo, which causes patchy depigmentation.']
 ], a:4,
 k:'PKU: phenylalanine hydroxylase deficiency (or BH4 deficiency), intellectual disability, seizures, musty odor, eczema and fair skin (low tyrosine and melanin). Tyrosine becomes essential; avoid aspartame. Maternal PKU causes microcephaly and heart defects.'
},
{
 id:'ne27', s:'Neurology', d:'Pathology',
 q:'A 4-year-old boy is brought to the clinic because of morning vomiting and headaches for 3 weeks and a tilted head posture. He has become irritable and unsteady. He was born at term and his development had been normal. Funduscopic examination shows papilledema. He has nystagmus and an unsteady gait. MRI shows a mass arising from the floor of the fourth ventricle, extending through the foramina of Luschka and Magendie into the cerebellopontine angle and cisterna magna, with hydrocephalus. The tumor is resected. Microscopic examination shows uniform cells with round nuclei arranged around blood vessels, with a clear zone of fine cell processes between the nuclei and the vessel wall. In some areas, cells form true rosettes around small central lumens. Immunostaining is positive for GFAP and shows dot-like staining for epithelial membrane antigen.',
 labs:[['Sodium','138 mEq/L'],['CSF cytology','Negative']],
 ask:'Which tumor is most likely?',
 c:[
  ['Ependymoma', 'Correct. Ependymomas in children arise in the fourth ventricle, cause hydrocephalus, and show perivascular pseudorosettes and true ependymal rosettes with dot-like EMA staining. In adults they are more often in the spinal cord.'],
  ['Hemangioblastoma', 'This occurs in adults, often with von Hippel-Lindau disease.'],
  ['Craniopharyngioma', 'This is suprasellar and calcified.'],
  ['Pilocytic astrocytoma', 'This is typically a cystic cerebellar hemisphere mass with Rosenthal fibers.'],
  ['Medulloblastoma', 'This arises in the vermis and shows small round blue cells with Homer Wright rosettes.'],
  ['Choroid plexus papilloma', 'This forms papillary fronds, usually in the lateral ventricles in young children.'],
  ['Schwannoma', 'Schwannomas arise from cranial nerves, not the fourth ventricle floor.']
 ], a:0,
 k:'Ependymoma: children, fourth ventricle mass with hydrocephalus; perivascular pseudorosettes and true rosettes; spinal cord in adults (and NF2).'
},
{
 id:'ps14', s:'Psychiatry', d:'Behavioral science',
 q:'A 41-year-old man comes to the clinic at his wife\'s urging because he "hasn\'t been himself" for 2 months. He wakes at 3 a.m. every night and cannot fall back asleep. He has lost 6 kg without trying because food "has no taste." He used to enjoy coaching his son\'s soccer team but quit because "it doesn\'t matter anyway." He has trouble concentrating at his accounting job and has made several errors. He feels guilty about being "a burden" to his family and says he feels slowed down. He has had thoughts that his family would be better off without him but has no plan or intent, and there are no firearms at home. He has never had a period of elevated mood, decreased need for sleep or racing thoughts. He drinks 1–2 beers on weekends and does not use drugs. He has hypertension treated with amlodipine. His father had depression. Vital signs are normal. He has psychomotor slowing, poor eye contact and a constricted affect. Thought process is logical, without hallucinations or delusions.',
 labs:[['TSH','2.1 µU/mL'],['Hemoglobin','14.4 g/dL'],['Sodium','140 mEq/L'],['Calcium','9.3 mg/dL'],['Vitamin B12','520 pg/mL'],['Urine drug screen','Negative'],['PHQ-9 score','21 (severe)']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Substance-induced depressive disorder', 'Alcohol use is light and the drug screen is negative.'],
  ['Bipolar II disorder', 'This requires at least one hypomanic episode.'],
  ['Depressive disorder due to hypothyroidism', 'TSH is normal.'],
  ['Adjustment disorder with depressed mood', 'This follows an identifiable stressor within 3 months and does not meet full criteria for major depression.'],
  ['Normal grief', 'There is no recent loss.'],
  ['Major depressive disorder', 'Correct. At least 5 of 9 symptoms (depressed mood or anhedonia plus sleep, appetite, energy, concentration, guilt, psychomotor change, suicidal thoughts) for at least 2 weeks with impaired function, and no history of mania.'],
  ['Persistent depressive disorder', 'This requires milder depressive symptoms most days for at least 2 years.']
 ], a:5,
 k:'Major depressive disorder: depressed mood or anhedonia plus at least 5 total SIG E CAPS symptoms for 2 or more weeks with impairment. Always ask about suicidal thoughts and past mania, and exclude medical causes (TSH) and substances.'
},
{
 id:'ps15', s:'Psychiatry', d:'Behavioral science',
 q:'A 35-year-old woman comes to the clinic because she "has always been a gloomy person." She says that for as long as she can remember, and certainly for the past 4 years, she has felt down most days. She has low energy, poor self-esteem, and trouble making decisions. She sleeps 10 hours a night and overeats when stressed. She has never gone more than a few weeks feeling well. She has never had a 2-week period with severe symptoms, thoughts of suicide or loss of interest in everything; she still enjoys reading and her book club. She works as a librarian and has kept her job, though she says work feels "like a chore." She has never had elevated mood or decreased need for sleep. She does not drink alcohol or use drugs. Her mother "was always sad." Vital signs and physical examination are normal. Mental status shows a mildly dysphoric mood, reactive affect and no psychotic features.',
 labs:[['TSH','1.6 µU/mL'],['Hemoglobin','13.2 g/dL'],['Ferritin','64 ng/mL'],['PHQ-9 score','11 (moderate)']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Premenstrual dysphoric disorder', 'Symptoms are not tied to the menstrual cycle.'],
  ['Adjustment disorder', 'There is no stressor, and symptoms are long-standing.'],
  ['Seasonal affective disorder', 'Symptoms are present year-round.'],
  ['Major depressive disorder, single episode', 'Her symptoms have never reached full criteria for a major depressive episode.'],
  ['Cyclothymic disorder', 'This involves alternating hypomanic and depressive symptoms.'],
  ['Borderline personality disorder', 'She has no unstable relationships, impulsivity or self-harm.'],
  ['Persistent depressive disorder (dysthymia)', 'Correct. Depressed mood most days for at least 2 years (1 year in children) with at least 2 other symptoms, never symptom-free for more than 2 months, and no mania.']
 ], a:6,
 k:'Persistent depressive disorder: chronic milder depression for at least 2 years, never well for more than 2 months. If major depressive episodes occur on top, it is sometimes called "double depression."'
},
{
 id:'ps16', s:'Psychiatry', d:'Pharmacology',
 q:'A 52-year-old woman with major depressive disorder and painful diabetic peripheral neuropathy is seen for follow-up. Her depression improved only partly on sertraline, and her burning foot pain keeps her awake. Her physician switches her to a drug that blocks reuptake of both serotonin and norepinephrine and is approved for both depression and diabetic neuropathic pain. Six weeks later her mood and pain have improved. She reports mild nausea that has faded and some sweating. Her blood pressure today is 152/94 mm Hg; it was 128/80 mm Hg before the change. She takes metformin and atorvastatin. She does not drink alcohol. Pulse is 84/min. Physical examination is otherwise unchanged. Liver function tests are normal.',
 labs:[['Hemoglobin A1c','7.2%'],['Sodium','136 mEq/L'],['ALT','24 U/L'],['Creatinine','0.9 mg/dL']],
 ask:'Which effect of her new medication most likely explains the rise in blood pressure?',
 c:[
  ['Increased renin release from serotonin', 'This is not the mechanism.'],
  ['Increased norepinephrine at synapses from blocked norepinephrine reuptake', 'Correct. SNRIs (duloxetine, venlafaxine) raise noradrenergic tone, which can raise blood pressure in a dose-dependent manner. Duloxetine also treats neuropathic pain and fibromyalgia.'],
  ['Blockade of muscarinic receptors', 'SNRIs have little anticholinergic action.'],
  ['Serotonin syndrome', 'She has no clonus, hyperthermia or agitation.'],
  ['Blockade of α1-adrenergic receptors', 'This would lower blood pressure (as with trazodone and tricyclics).'],
  ['Hyponatremia causing volume overload', 'Sodium is normal; SIADH from antidepressants lowers sodium without hypertension.'],
  ['Inhibition of monoamine oxidase', 'SNRIs do not inhibit MAO.']
 ], a:1,
 k:'SNRIs (venlafaxine, duloxetine, levomilnacipran) treat depression, anxiety, neuropathic pain (duloxetine) and fibromyalgia. Norepinephrine effects can raise blood pressure; monitor it.'
},
{
 id:'ps17', s:'Psychiatry', d:'Behavioral science',
 q:'A 24-year-old graduate student is brought to the emergency department by her roommate. For 9 days she has slept only 2–3 hours a night but feels "more energized than ever." She has been talking rapidly, jumping between topics, and staying up all night writing what she says is "a theory that will win the Nobel Prize." She charged $14,000 on credit cards for designer clothes and a plane ticket to Stockholm. She was arrested yesterday after shouting at a police officer who asked her to stop dancing in traffic. Two years ago she had a 6-week period of severe depression. She takes no medications and has no history of substance use. Temperature is 37.0°C, pulse is 96/min and blood pressure is 128/80 mm Hg. She is dressed in bright clothes with heavy makeup, speaks rapidly and is difficult to interrupt. She is irritable when interrupted and believes she has special powers to communicate with famous scientists. She denies hallucinations.',
 labs:[['TSH','1.4 µU/mL'],['Urine drug screen','Negative'],['hCG','Negative'],['Blood alcohol','Undetectable'],['Sodium','139 mEq/L'],['Creatinine','0.7 mg/dL']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Bipolar II disorder', 'Bipolar II has hypomania without marked impairment, psychosis or hospitalization.'],
  ['Substance-induced mania', 'The drug screen is negative.'],
  ['Bipolar I disorder, current episode manic with psychotic features', 'Correct. A manic episode lasts at least 1 week (or any duration if hospitalized) with elevated or irritable mood, increased energy and at least 3 DIG FAST symptoms causing marked impairment or psychosis. One manic episode is enough for bipolar I.'],
  ['Cyclothymic disorder', 'This involves milder mood swings for at least 2 years.'],
  ['Schizoaffective disorder', 'This requires psychosis for at least 2 weeks without mood symptoms.'],
  ['Attention-deficit/hyperactivity disorder', 'ADHD begins in childhood and is not episodic.'],
  ['Schizophrenia', 'Her psychosis occurs only during a mood episode.']
 ], a:2,
 k:'Bipolar I: at least one manic episode (1 week or hospitalization; DIG FAST: distractibility, impulsivity, grandiosity, flight of ideas, activity increase, sleep need decreased, talkativeness). Psychosis or marked impairment means mania, not hypomania.'
},
{
 id:'ps18', s:'Psychiatry', d:'Behavioral science',
 q:'A 33-year-old man comes to the clinic because of depression for 6 weeks. He has low mood, poor sleep, fatigue and trouble concentrating, and he has stopped going to the gym. He had two similar episodes in his 20s. On further questioning, his wife says that about once a year he has periods of 5–7 days when he sleeps only 4 hours a night, is unusually cheerful and talkative, starts many projects at work and is "the life of the party." During those times he functions well at work, and he has never been hospitalized, arrested or had unusual beliefs. Friends notice the change in him. He does not use alcohol or drugs. He takes no medications. Physical examination is normal. His mood is depressed, with no psychotic features. His primary care physician had planned to prescribe sertraline.',
 labs:[['TSH','2.0 µU/mL'],['Urine drug screen','Negative'],['Creatinine','0.9 mg/dL']],
 ask:'Which is the most likely diagnosis, and what is the main concern with starting an antidepressant alone?',
 c:[
  ['Bipolar I disorder; antidepressants are first-line', 'His elevated periods lack marked impairment, so they are hypomanic, not manic.'],
  ['Persistent depressive disorder; antidepressants cause weight gain', 'His depression is episodic.'],
  ['Borderline personality disorder; antidepressants cause dependence', 'His mood shifts last days to weeks, not hours.'],
  ['Seasonal affective disorder; light therapy is preferred', 'No seasonal pattern is described.'],
  ['Bipolar II disorder; an antidepressant alone may trigger hypomania or mania and rapid cycling', 'Correct. Bipolar II requires at least one hypomanic episode (4 or more days, noticeable change, no marked impairment, psychosis or hospitalization) and at least one major depressive episode. Mood stabilizers or specific agents (for example quetiapine or lamotrigine) are preferred.'],
  ['Cyclothymic disorder; antidepressants worsen fatigue', 'He has full major depressive episodes.'],
  ['Major depressive disorder; antidepressants are first-line', 'Screening for past hypomania changes the diagnosis.']
 ], a:4,
 k:'Bipolar II = hypomania (4 or more days, no marked impairment or psychosis) plus major depression. Screen every depressed patient for past mania or hypomania; antidepressant monotherapy can induce switching.'
},
{
 id:'ps19', s:'Psychiatry', d:'Pharmacology',
 q:'A 29-year-old woman with generalized anxiety disorder has taken paroxetine for 14 months with good control of symptoms. She ran out of her prescription while on a 1-week trip and stopped the drug abruptly. Three days later she developed dizziness, nausea, irritability, vivid dreams, flu-like aches and brief "electric shock" sensations in her head when she moves her eyes. She has no fever, rigidity or confusion. She takes no other medications. She has not used alcohol or drugs. Vital signs are normal. Neurologic examination is normal. She is worried that she is "addicted" to her medication. Her physician explains why this happened and how to avoid it in the future. She also mentions that while taking the drug she had trouble reaching orgasm, which she found frustrating.',
 labs:[['Sodium','138 mEq/L'],['Glucose','92 mg/dL']],
 ask:'Which explanation and plan are most appropriate?',
 c:[
  ['Neuroleptic malignant syndrome; give dantrolene', 'NMS follows antipsychotics with rigidity and fever.'],
  ['Benzodiazepine withdrawal; give lorazepam', 'She takes no benzodiazepine.'],
  ['Opioid withdrawal; give buprenorphine', 'She uses no opioids.'],
  ['Serotonin syndrome; give cyproheptadine', 'Serotonin syndrome follows added serotonergic drugs and causes clonus and hyperthermia.'],
  ['Addiction to paroxetine; refer to addiction treatment', 'Discontinuation symptoms do not mean addiction.'],
  ['Antidepressant discontinuation syndrome, most common with short half-life SSRIs such as paroxetine; restart and taper slowly', 'Correct. Abrupt stopping of SSRIs (especially paroxetine and venlafaxine, which have short half-lives) causes dizziness, "brain zaps", nausea, irritability and flu-like symptoms. It is not addiction (no craving or compulsive use). Fluoxetine\'s long half-life makes it least likely.'],
  ['Relapse of anxiety; double the previous dose', 'Brain zaps and flu-like symptoms within days point to discontinuation.']
 ], a:5,
 k:'SSRI/SNRI discontinuation syndrome (paroxetine, venlafaxine): dizziness, brain zaps, nausea, irritability, flu-like symptoms after abrupt stop; taper gradually. Sexual dysfunction is a common SSRI side effect.'
},
{
 id:'rn14', s:'Renal', d:'Physiology',
 q:'A physiology student uses a model of a single glomerulus to predict changes in glomerular filtration rate (GFR) and renal plasma flow (RPF). In the model, each change is applied alone while mean arterial pressure stays at 90 mm Hg. Change 1 is constriction of the afferent arteriole. Change 2 is moderate constriction of the efferent arteriole. Change 3 is a rise in plasma protein concentration. Change 4 is a ureteral stone that raises pressure in Bowman space. The student records the direction of change in GFR, RPF and filtration fraction (GFR ÷ RPF) for each. The instructor then asks about a 68-year-old woman with heart failure whose angiotensin II levels are high, and who is about to start an ACE inhibitor.',
 ex:[{t:'table',title:'Student\'s model predictions (fill in)',head:['Change','GFR','RPF','Filtration fraction'],rows:[['1: Afferent constriction','?','?','?'],['2: Efferent constriction','?','?','?'],['3: Higher plasma protein','?','No change','?'],['4: Higher Bowman space pressure','?','No change','?']]}],
 ask:'Which set of predictions for change 2 (moderate efferent arteriole constriction) is correct?',
 c:[
  ['GFR decreases, RPF decreases, filtration fraction unchanged', 'This describes afferent constriction (change 1).'],
  ['GFR increases, RPF decreases, filtration fraction increases', 'Correct. Efferent constriction raises glomerular capillary hydrostatic pressure (GFR up) while reducing flow (RPF down), so FF rises. Angiotensin II preferentially constricts the efferent arteriole; ACE inhibitors reverse this.'],
  ['GFR decreases, RPF increases, filtration fraction decreases', 'This describes efferent dilation.'],
  ['GFR unchanged, RPF decreases, filtration fraction decreases', 'Filtration fraction must rise if GFR holds while RPF falls.'],
  ['GFR decreases, RPF unchanged, filtration fraction decreases', 'This describes higher plasma protein or Bowman space pressure (changes 3 and 4).'],
  ['GFR increases, RPF unchanged, filtration fraction increases', 'Efferent constriction also reduces flow.'],
  ['GFR increases, RPF increases, filtration fraction unchanged', 'This describes afferent dilation.']
 ], a:1,
 k:'Afferent constriction: GFR and RPF fall, FF same. Efferent constriction: GFR rises, RPF falls, FF rises (angiotensin II). Higher plasma protein or Bowman pressure: GFR and FF fall.'
},
{
 id:'rn15', s:'Renal', d:'Pathology',
 q:'A 22-year-old man comes to the clinic because of cola-colored urine for 2 days. He has had a sore throat, runny nose and low-grade fever for the past 3 days. He had a similar episode of dark urine last year during a cold that resolved on its own. He has no rash, joint pain or abdominal pain. He takes no medications. Temperature is 37.8°C, pulse is 82/min and blood pressure is 134/84 mm Hg. The pharynx is mildly red without exudate. There is no edema. Urinalysis shows red cells, some of which are dysmorphic, and red cell casts. Kidney biopsy is performed. Light microscopy shows mesangial proliferation. Immunofluorescence shows granular deposits in the mesangium. Electron microscopy shows electron-dense deposits in the mesangium.',
 labs:[['Creatinine','1.3 mg/dL'],['BUN','18 mg/dL'],['Urine protein','1+ (0.6 g/day)'],['C3','Normal'],['C4','Normal'],['Antistreptolysin O','Normal'],['ANA','Negative'],['ANCA','Negative']],
 ask:'Which type of antibody most likely forms the deposits?',
 c:[
  ['IgM', 'IgM can be seen in FSGS or minimal deposits but does not explain this picture.'],
  ['IgE', 'IgE does not deposit in glomeruli in nephritis.'],
  ['IgG in a "full house" pattern', 'Lupus nephritis shows IgG, IgA, IgM, C3 and C1q, usually with low complement and positive ANA.'],
  ['IgA', 'Correct. IgA nephropathy (Berger disease) causes hematuria within 1–3 days of a mucosal infection ("synpharyngitic"), with mesangial IgA deposits and normal complement. It is the most common glomerulonephritis worldwide.'],
  ['IgG against the glomerular basement membrane', 'Anti-GBM disease shows linear IgG and often lung hemorrhage.'],
  ['IgG and C3 in subepithelial humps', 'This is poststreptococcal GN, which follows infection by 2–4 weeks and lowers C3.'],
  ['No immunoglobulin (pauci-immune)', 'ANCA vasculitis has few or no deposits and positive ANCA.']
 ], a:3,
 k:'IgA nephropathy: episodic gross hematuria 1–3 days after a URI or GI infection, mesangial IgA deposits, normal complement; related to IgA vasculitis (HSP). Poststreptococcal GN comes 2–4 weeks after infection with low C3.'
},
{
 id:'rn16', s:'Renal', d:'Anatomy',
 q:'A 44-year-old woman undergoes laparoscopic hysterectomy for symptomatic uterine fibroids. During the operation, the surgeon has difficulty controlling bleeding near the lateral cervix and places several clips. On the second day after surgery she has left flank pain, fever of 38.3°C, and nausea. Her urine output is normal. Her abdomen is mildly tender in the left lower quadrant. CT urography shows dilation of the left renal pelvis and ureter down to the level of the cervix, where contrast stops abruptly beside a surgical clip. The right side is normal. A ureteral stent cannot be passed, so a nephrostomy tube is placed. The surgeon reviews the anatomy of the area where the clip was placed.',
 labs:[['Creatinine','1.1 mg/dL (baseline 0.8)'],['Leukocyte count','12,800/mm³'],['Hemoglobin','10.4 g/dL'],['Urinalysis','Few red cells, no bacteria']],
 ask:'Which relationship explains this injury?',
 c:[
  ['The ureter passes beneath the uterine artery about 2 cm lateral to the cervix', 'Correct. "Water under the bridge": the ureter runs under the uterine artery in the base of the broad ligament (cardinal ligament), so clamping the artery can catch the ureter.'],
  ['The ureter runs inside the ovarian (suspensory) ligament', 'The ovarian vessels run in the suspensory ligament; the ureter passes nearby at the pelvic brim, a different site of injury during oophorectomy.'],
  ['The ureter runs within the uterosacral ligament', 'The uterosacral ligament runs posteriorly toward the sacrum.'],
  ['The ureter lies anterior to the bladder neck', 'It enters the bladder posteriorly.'],
  ['The ureter passes through the round ligament', 'The round ligament runs through the inguinal canal.'],
  ['The ureter passes over the uterine artery near the uterine fundus', 'The ureter passes under, near the cervix.'],
  ['The ureter crosses over the internal iliac artery at the cervix', 'It crosses the iliac vessels at the pelvic brim.']
 ], a:0,
 k:'The ureter passes under the uterine artery ("water under the bridge") near the cervix, a common site of ureteral injury during hysterectomy; it is also at risk at the pelvic brim near the ovarian vessels.'
},
{
 id:'rn17', s:'Renal', d:'Physiology',
 q:'A 74-year-old man with heart failure with reduced ejection fraction and chronic kidney disease (baseline creatinine 1.6 mg/dL) is seen 10 days after starting lisinopril. He also takes furosemide, carvedilol and spironolactone. Last week he began taking over-the-counter ibuprofen three times daily for knee pain. He has felt more tired. Pulse is 66/min and blood pressure is 102/60 mm Hg. He has mild ankle edema and no orthostatic changes. His physician explains that the two newest drugs act on opposite arterioles of the glomerulus and that their combination removed the kidney\'s ability to protect its filtration rate when blood flow is reduced.',
 labs:[['Creatinine','2.8 mg/dL'],['BUN','54 mg/dL'],['Potassium','6.1 mEq/L'],['Sodium','134 mEq/L'],['Bicarbonate','19 mEq/L'],['Urinalysis','No blood, no protein, bland sediment'],['Fractional excretion of sodium','0.6%']],
 ask:'Which combination of effects best explains the fall in glomerular filtration rate?',
 c:[
  ['Spironolactone obstructs the ureters', 'It does not cause obstruction.'],
  ['Ibuprofen blocks sodium reabsorption in the loop of Henle', 'That is the action of furosemide.'],
  ['Lisinopril causes interstitial nephritis', 'There is no rash, eosinophilia or white cells in the urine.'],
  ['Carvedilol lowers renal plasma flow by dilating the efferent arteriole', 'β-blockers have little direct effect on glomerular arterioles.'],
  ['Both drugs cause acute tubular necrosis directly', 'FENa under 1% and bland sediment point to a hemodynamic (prerenal) cause.'],
  ['Ibuprofen constricts the efferent arteriole, and lisinopril dilates the afferent arteriole', 'The directions are reversed.'],
  ['Ibuprofen blocks prostaglandin-mediated afferent dilation, and lisinopril removes angiotensin II-mediated efferent constriction', 'Correct. In low-flow states, prostaglandins dilate the afferent arteriole and angiotensin II constricts the efferent arteriole to maintain GFR. Blocking both lowers glomerular pressure ("double whammy"; with diuretics, "triple whammy").']
 ], a:6,
 k:'In low renal perfusion, GFR depends on prostaglandin afferent dilation and angiotensin II efferent constriction. NSAIDs plus ACE inhibitors or ARBs (plus diuretics) can cause prerenal acute kidney injury and hyperkalemia.'
},
{
 id:'rn18', s:'Renal', d:'Pathology',
 q:'A 63-year-old man is admitted because of rapidly worsening kidney function, fatigue and nosebleeds. Over 6 weeks he has had chronic sinus congestion with bloody crusts, a cough with streaks of blood, joint aches and a 5-kg weight loss. His urine has become dark. He has no history of kidney disease, and his creatinine was 0.9 mg/dL a year ago. He takes no medications. Temperature is 37.9°C, pulse is 96/min and blood pressure is 156/92 mm Hg. The nasal mucosa is ulcerated with crusting. There are scattered crackles in both lungs. Chest CT shows multiple nodules, some cavitated. Urinalysis shows dysmorphic red cells and red cell casts. Kidney biopsy shows crescents filling Bowman space in 70% of glomeruli, with fibrinoid necrosis of capillary loops. Immunofluorescence shows little or no immunoglobulin or complement.',
 labs:[['Creatinine','4.6 mg/dL'],['BUN','68 mg/dL'],['Hemoglobin','9.8 g/dL'],['ESR','96 mm/h'],['c-ANCA (anti-PR3)','Strongly positive'],['Anti-GBM antibodies','Negative'],['C3','Normal'],['Urine protein','2+']],
 ask:'The crescents in Bowman space are composed mainly of which cells and material?',
 c:[
  ['Subepithelial immune complex humps', 'This is poststreptococcal glomerulonephritis.'],
  ['Amyloid fibrils', 'Amyloid deposits in the mesangium and stains with Congo red.'],
  ['Effaced podocytes without inflammation', 'This is minimal change disease.'],
  ['Proliferating parietal epithelial cells, infiltrating macrophages and fibrin that leaks through ruptured capillaries', 'Correct. Crescentic (rapidly progressive) glomerulonephritis results from severe capillary wall injury; fibrin in Bowman space triggers parietal epithelial proliferation and macrophage infiltration. Pauci-immune staining plus PR3-ANCA indicates granulomatosis with polyangiitis.'],
  ['Nodular glycosylated matrix', 'Kimmelstiel-Wilson nodules are diabetic.'],
  ['Mesangial cells and IgA deposits', 'This is IgA nephropathy.'],
  ['Collagen IV with basket-weave splitting', 'This is Alport syndrome.']
 ], a:3,
 k:'Rapidly progressive GN = crescents (parietal epithelial cells, macrophages, fibrin). By immunofluorescence: linear (anti-GBM), granular (immune complex: lupus, PSGN, IgA) or pauci-immune (ANCA: GPA with PR3, microscopic polyangiitis and EGPA with MPO).'
},
{
 id:'rn19', s:'Renal', d:'Physiology',
 q:'A 52-year-old man with type 2 diabetes is admitted with diabetic ketoacidosis. Over the next 4 days, as his kidneys adapt to the acid load, researchers measure urinary acid excretion. Titratable acid (mostly phosphate buffer) rises only modestly, while urinary ammonium excretion increases several-fold. In a separate patient with advanced chronic kidney disease (eGFR 18) and a similar acid load, urinary ammonium barely rises and serum bicarbonate stays low.',
 labs:[['Day 1 urinary NH₄⁺','30 mEq/day'],['Day 4 urinary NH₄⁺','160 mEq/day'],['Day 4 titratable acid','40 mEq/day'],['Urine anion gap (day 4)','negative']],
 ask:'Which mechanism explains the large rise in ammonium excretion?',
 c:[
  ['Hyperkalemia stimulates ammoniagenesis', 'Hyperkalemia suppresses it.'],
  ['Increased filtration of phosphate buffers raises titratable acid as the main response', 'Titratable acid rises only modestly; phosphate supply is limited.'],
  ['Proximal tubule cells metabolize more glutamine, producing NH₄⁺ (secreted into the lumen) and new bicarbonate (returned to the blood); NH₃ is then trapped as NH₄⁺ in the acidic collecting duct', 'Correct. Renal ammoniagenesis is the main adaptive response to chronic acidosis: glutamine → glutamate → α-ketoglutarate in the proximal tubule generates 2 NH₄⁺ and 2 new HCO₃⁻. NH₄⁺ is reabsorbed in the thick ascending limb, accumulates in the medullary interstitium and diffuses as NH₃ into the collecting duct, where secreted H⁺ traps it as NH₄⁺ (diffusion trapping). A negative urine anion gap reflects high NH₄⁺ (as NH₄Cl). CKD reduces ammoniagenesis (fewer nephrons), causing metabolic acidosis; hyperkalemia also suppresses it (type 4 RTA).'],
  ['The liver secretes ammonium directly into the urine', 'Urinary ammonium is made by the kidney.'],
  ['Bicarbonate is secreted by α-intercalated cells', 'α-intercalated cells secrete H⁺; β-cells secrete HCO₃⁻.'],
  ['Ammonium is produced from urea by kidney urease', 'Human kidneys do not have urease.']
 ], a:2,
 k:'Ammoniagenesis: PCT glutamine → NH₄⁺ + new HCO₃⁻; diffusion trapping in collecting duct; main adaptive acid excretion; ↓ in CKD and hyperkalemia; negative urine anion gap.'
},
{
 id:'rn20', s:'Renal', d:'Physiology',
 q:'Two patients each undergo a carefully timed 1-hour urine collection in a clinical physiology unit, with simultaneous venous sampling for plasma osmolality at the midpoint of the collection and with bladder emptying confirmed by ultrasound before and after. Patient 1 is a healthy volunteer who drank 2 litres of tap water over 20 minutes immediately before the collection began; over the hour he produces 600 mL of pale urine with a measured osmolality of 60 mOsm/kg, and his plasma osmolality at the midpoint is 282 mOsm/kg with a plasma sodium of 136 mEq/L and an undetectable plasma arginine vasopressin. Patient 2 is a healthy volunteer who was fasted of all fluid overnight for 14 hours before and during the collection; over the hour she produces 30 mL of deep amber urine with a measured osmolality of 1,128 mOsm/kg, and her plasma osmolality at the midpoint is 296 mOsm/kg with a plasma sodium of 143 mEq/L and a plasma arginine vasopressin of 6 pg/mL. Neither has renal disease, neither takes a diuretic, desmopressin, lithium or any other medication, neither has diabetes mellitus and both have a normal creatinine, and the glomerular filtration rate measured by iohexol clearance is normal in both. A trainee is asked to calculate for each subject the volume of solute-free water being added to or removed from the body per minute by the kidney, using the measured urine flow rate, the urine osmolality and the plasma osmolality, and to state the sign of the result in each case.',
 labs:[['Patient 1 urine volume','600 mL in 60 minutes'],['Patient 1 urine osmolality','60 mOsm/kg'],['Patient 1 plasma osmolality','282 mOsm/kg'],['Patient 1 vasopressin','Undetectable'],['Patient 2 urine volume','30 mL in 60 minutes'],['Patient 2 urine osmolality','1,128 mOsm/kg'],['Patient 2 plasma osmolality','296 mOsm/kg'],['Patient 2 vasopressin','6 pg/mL'],['Renal function (both)','Normal'],['Diuretic or desmopressin use','None']],
 ask:'Which statement about free water clearance is correct?',
 c:[
  ['Patient 1 has a positive free water clearance (about +7 mL/min) and patient 2 a negative one (about −1.4 mL/min)', 'Correct. Osmolar clearance C_osm = (U_osm × V)/P_osm; free water clearance C_H2O = V − C_osm. Patient 1: V = 10 mL/min; C_osm = (60 × 10)/282 ≈ 2.1; C_H2O ≈ +7.9 mL/min (dilute urine, low ADH). Patient 2: V = 0.5 mL/min; C_osm = (1,128 × 0.5)/296 ≈ 1.9; C_H2O ≈ −1.4 mL/min (concentrated urine, high ADH). Positive values occur with water loading, diabetes insipidus and primary polydipsia; negative values in dehydration and SIADH.'],
  ['Both have positive free water clearance', 'Concentrated urine means negative free water clearance.'],
  ['Free water clearance is zero when urine is dilute', 'It is zero when urine is isosmotic to plasma.'],
  ['Patient 2 is excreting excess free water', 'He is retaining free water.'],
  ['Patient 1 has a negative free water clearance', 'Dilute urine means positive free water clearance.'],
  ['Free water clearance equals urine flow in both patients', 'Must subtract osmolar clearance.']
 ], a:0,
 k:'Free water clearance = V − (U_osm × V/P_osm); positive with dilute urine (low ADH, DI, water load), negative with concentrated urine (ADH, SIADH, dehydration).'
},
{
 id:'rn21', s:'Renal', d:'Microbiology',
 q:'A 24-year-old woman comes to the clinic because of fever, chills and right flank pain for 1 day. For 3 days before that she had burning on urination and urinary frequency. She is sexually active and uses a spermicide with a diaphragm. She has had two bladder infections in the past year. She is not pregnant. Temperature is 39.1°C, pulse is 110/min and blood pressure is 118/72 mm Hg. She has right costovertebral angle tenderness. Urinalysis shows many white cells, white cell casts, nitrite positive and bacteria. Urine culture grows more than 100,000 colonies/mL of a lactose-fermenting gram-negative rod that is oxidase negative and produces indole. The microbiologist notes that this strain has hair-like surface structures that bind specifically to galactose-containing glycolipids on the uroepithelium of the upper urinary tract.',
 labs:[['Leukocyte count','15,600/mm³'],['Creatinine','0.8 mg/dL'],['hCG','Negative'],['Blood cultures','No growth to date']],
 ask:'Which virulence factor most directly allows this organism to ascend to the kidney?',
 c:[
  ['IgA protease', 'This is made by Neisseria, Haemophilus and S. pneumoniae.'],
  ['Shiga-like toxin', 'This causes bloody diarrhea and hemolytic uremic syndrome.'],
  ['Protein A', 'This is a Staphylococcus aureus factor.'],
  ['Urease', 'Proteus and Klebsiella use urease, which alkalinizes urine and forms struvite stones; E. coli is urease negative.'],
  ['Heat-labile enterotoxin', 'This causes traveler\'s diarrhea.'],
  ['P fimbriae (pyelonephritis-associated pili)', 'Correct. Uropathogenic E. coli use P fimbriae to bind P blood group antigens on kidney epithelium, which favors pyelonephritis. Type 1 fimbriae bind mannose on the bladder.'],
  ['K1 capsule', 'The K1 capsule is linked to neonatal meningitis.']
 ], a:5,
 k:'Uropathogenic E. coli is the most common cause of UTI. Type 1 fimbriae bind bladder mannose (cystitis); P fimbriae bind kidney glycolipids (pyelonephritis). WBC casts localize infection to the kidney.'
},
{
 id:'rn22', s:'Renal', d:'Pathology',
 q:'A 52-year-old man comes to the clinic because of leg swelling, joint aches and a rash on his legs for 2 months. He used injection drugs 25 years ago and has never been treated for any infection. He has had fatigue for years. Temperature is 37.4°C and blood pressure is 152/96 mm Hg. There are raised, nonblanching purple papules on both lower legs. He has 2+ pitting edema. The liver edge is firm. Urinalysis shows red cells, red cell casts and 3+ protein. Kidney biopsy shows enlarged glomeruli with mesangial proliferation and thickened capillary walls that look like "tram tracks" on silver stain. Electron microscopy shows subendothelial deposits. Immunofluorescence shows granular IgM, IgG and C3.',
 labs:[['Creatinine','1.9 mg/dL'],['Albumin','2.6 g/dL'],['Urine protein','3.8 g/day'],['C3','Low'],['C4','Very low'],['Rheumatoid factor','Positive'],['Cryoglobulins','Positive'],['Anti-HCV antibody','Positive'],['HCV RNA','Detectable'],['HBsAg','Negative']],
 ask:'Which is the most likely cause of his kidney disease?',
 c:[
  ['Membranous nephropathy from hepatitis B', 'Membranous disease shows subepithelial deposits and spikes, not tram tracks.'],
  ['Diabetic nephropathy', 'He has no diabetes.'],
  ['Membranoproliferative glomerulonephritis from mixed cryoglobulinemia due to chronic hepatitis C', 'Correct. HCV drives B cells to make IgM rheumatoid factor that binds IgG, forming cryoglobulins that deposit subendothelially, causing MPGN with low C4, palpable purpura and arthralgias. Treat the HCV.'],
  ['Anti-GBM disease', 'This shows linear IgG.'],
  ['FSGS from injection drug use', 'Heroin-associated FSGS shows segmental sclerosis without deposits or low complement.'],
  ['IgA nephropathy', 'IgA would be the dominant deposit, with normal complement.'],
  ['Minimal change disease', 'This shows normal light microscopy.']
 ], a:2,
 k:'Membranoproliferative GN: tram-track basement membrane (subendothelial deposits, mesangial interposition), nephritic-nephrotic picture, low complement. Associations: hepatitis C with mixed cryoglobulinemia, hepatitis B, lupus, C3 nephritic factor.'
},
{
 id:'rp21', s:'Reproductive', d:'Pathology',
 q:'A 71-year-old woman comes to the clinic because of vaginal bleeding for 3 weeks. Her menopause was at age 52. She has had no hormone therapy. She has hypertension and hypothyroidism. Her body mass index is 23 kg/m². She has never been pregnant. She has had no weight loss but reports some abdominal bloating. Pelvic examination shows a small amount of blood from the cervical os and a mildly enlarged uterus. Transvaginal ultrasonography shows an endometrial thickness of 6 mm and a small amount of fluid in the pelvis. Endometrial biopsy shows papillary clusters of highly atypical cells with large pleomorphic nuclei and many mitoses, slit-like spaces, and scattered laminated calcifications. The surrounding endometrium is thin and atrophic. Immunostaining shows strong, diffuse p53 staining.',
 labs:[['Hemoglobin','11.8 g/dL'],['CA-125','188 U/mL'],['Creatinine','0.8 mg/dL']],
 ask:'Which statement best describes this tumor compared with the more common type of endometrial cancer?',
 c:[
  ['It arises from atrophic endometrium in older thin women, is not driven by estrogen, has TP53 mutations and spreads early', 'Correct. Type II (serous) endometrial carcinoma occurs in older women with atrophic endometrium, is aggressive, has TP53 mutations and psammoma bodies, and often spreads to the peritoneum. Type I (endometrioid) arises from estrogen-driven hyperplasia with PTEN or mismatch repair defects.'],
  ['It is usually caused by high-risk HPV infection', 'HPV causes cervical cancer.'],
  ['It is most common in obese women with polycystic ovary syndrome', 'These are type I risk factors.'],
  ['It arises from atypical hyperplasia caused by unopposed estrogen and has a good prognosis', 'This describes type I endometrioid carcinoma.'],
  ['It typically shows PTEN loss and microsatellite instability', 'These are type I features.'],
  ['It arises from smooth muscle and causes a rapidly enlarging uterus', 'This describes leiomyosarcoma.'],
  ['It is a benign polyp with thick-walled vessels', 'An endometrial polyp is benign.']
 ], a:0,
 k:'Endometrial carcinoma: type I (endometrioid, estrogen-related, hyperplasia precursor, PTEN, Lynch) is common with better prognosis; type II (serous, older thin women, atrophic endometrium, TP53, psammoma bodies) is aggressive.'
},
{
 id:'rp22', s:'Reproductive', d:'Physiology',
 q:'A 28-year-old woman is trying to become pregnant and tracks her menstrual cycles. Her cycles are regular, every 28 days. She takes a daily urine test that detects a hormone surge and measures her basal body temperature each morning. On day 13 the urine test turns positive. Her temperature rises by about 0.4°C on day 15 and stays elevated until her period starts on day 29. Her physician draws a diagram of the hormone levels across a typical cycle to explain her results and marks five time points: A (day 3), B (day 12), C (day 14), D (day 21) and E (day 27).',
 ex:[{t:'line',title:'Hormones across a 28-day menstrual cycle',x:{label:'Day of cycle',min:0,max:28,step:2},y:{label:'Relative level',min:0,max:100,step:20},series:[{name:'LH',pts:[[0,10],[10,12],[12,20],[13,85],[14,95],[15,30],[18,12],[28,10]]},{name:'Estradiol',pts:[[0,10],[6,15],[10,40],[12,70],[13,60],[15,25],[21,45],[26,20],[28,10]],dash:true},{name:'Progesterone',pts:[[0,2],[12,3],[14,8],[17,40],[21,70],[25,40],[28,4]]}],marks:[{x:3,y:12,label:'A'},{x:12,y:74,label:'B'},{x:14,y:98,label:'C'},{x:21,y:74,label:'D'},{x:27,y:12,label:'E'}]}],
 ask:'What causes the hormone surge detected on day 13?',
 c:[
  ['hCG from the implanting embryo', 'Implantation occurs about day 21 if conception happens.'],
  ['Rising progesterone acting on the hypothalamus', 'Progesterone rises mainly after ovulation and raises temperature.'],
  ['Rising inhibin B from granulosa cells', 'Inhibin B suppresses FSH; it does not trigger the LH surge.'],
  ['Prolactin release from the pituitary', 'Prolactin inhibits GnRH.'],
  ['Falling progesterone from the corpus luteum', 'This causes menstruation (point E).'],
  ['Falling estradiol in the late follicular phase', 'Estradiol is rising, not falling, before the surge.'],
  ['Sustained high estradiol from the dominant follicle switches its feedback on the pituitary from negative to positive', 'Correct. When estradiol stays high (about 200 pg/mL for about 2 days), it triggers the LH surge, which leads to ovulation about 24–36 hours later. Progesterone from the corpus luteum then raises body temperature.']
 ], a:6,
 k:'Follicular phase: FSH recruits follicles; the dominant follicle makes rising estradiol. Sustained high estradiol gives positive feedback → LH surge → ovulation in 24–36 h. The corpus luteum makes progesterone (temperature rise, secretory endometrium); its decline causes menses.'
},
{
 id:'rp23', s:'Reproductive', d:'Microbiology',
 q:'A 22-year-old man comes to the clinic because of burning urination and a thick yellow discharge from his penis for 3 days. He was treated for the same infection 5 months ago and was cured. He has had several male and female sexual partners in the past year and uses condoms inconsistently. Temperature is 37.2°C. There is a purulent urethral discharge. There are no ulcers or lymphadenopathy. A Gram stain of the discharge shows many neutrophils containing gram-negative diplococci. Nucleic acid amplification testing confirms the diagnosis and is also positive from a throat swab. He asks why he did not become immune after the first infection and why there is still no vaccine.',
 labs:[['Urine nucleic acid amplification test for Chlamydia','Negative'],['HIV antigen/antibody','Negative'],['Syphilis antibody','Negative']],
 ask:'Which feature of the organism best explains repeated infections?',
 c:[
  ['Spore formation', 'Neisseria do not form spores.'],
  ['β-Lactamase production', 'This affects drug resistance, not reinfection.'],
  ['Intracellular growth in inclusion bodies', 'This describes Chlamydia.'],
  ['Latency in sensory ganglia', 'This is a feature of herpesviruses.'],
  ['Antigenic and phase variation of its pili and outer membrane (Opa) proteins', 'Correct. Neisseria gonorrhoeae varies the antigens of its pili through gene recombination and switches Opa proteins on and off, so antibodies from past infection do not protect. It also has IgA protease and lipooligosaccharide.'],
  ['A polysaccharide capsule that blocks phagocytosis', 'N. gonorrhoeae has no capsule; N. meningitidis does, which is why a meningococcal vaccine exists.'],
  ['Production of a superantigen', 'Superantigens are made by S. aureus and S. pyogenes.']
 ], a:4,
 k:'Neisseria gonorrhoeae: gram-negative diplococci in neutrophils, no capsule, ferments glucose only; antigenic variation of pili and Opa proteins allows repeated infection, so no vaccine exists. Treat with ceftriaxone, and test and treat for chlamydia.'
},
{
 id:'rp24', s:'Reproductive', d:'Histology',
 q:'A 29-year-old woman has a routine cervical cancer screening test. She has smoked half a pack of cigarettes daily for 10 years and has had 6 sexual partners. She did not receive the HPV vaccine. Cytology shows high-grade squamous intraepithelial lesion, and testing is positive for HPV type 16. Colposcopy shows an acetowhite area at the transformation zone. Biopsy shows that the full thickness of the squamous epithelium contains immature cells with large hyperchromatic nuclei, a high nuclear-to-cytoplasmic ratio and mitoses near the surface, with loss of normal maturation. The basement membrane is intact and there are no cells in the underlying stroma. Immunostaining shows strong, diffuse block-like p16 staining.',
 labs:[['HPV genotype','16'],['HIV antigen/antibody','Negative'],['hCG','Negative']],
 ask:'Which statement best describes this lesion?',
 c:[
  ['Koilocytes caused by low-risk HPV types 6 and 11', 'Low-risk types cause warts and low-grade changes.'],
  ['Full-thickness dysplasia (carcinoma in situ) caused by HPV E6 and E7 inactivating p53 and Rb, which can progress to invasive carcinoma if untreated', 'Correct. CIN 3 shows atypical cells through the full thickness with intact basement membrane. p16 overexpression marks HPV E7 inactivation of Rb. Excision (LEEP) prevents progression.'],
  ['Reactive changes from inflammation', 'Reactive changes do not cause full-thickness atypia with p16 block staining.'],
  ['Invasive squamous cell carcinoma', 'The basement membrane is intact, so the lesion is not invasive.'],
  ['Low-grade dysplasia confined to the lower third of the epithelium', 'This describes CIN 1, which usually regresses.'],
  ['Squamous metaplasia of the transformation zone', 'Metaplasia is a normal adaptive change.'],
  ['Adenocarcinoma in situ', 'This involves glandular, not squamous, cells.']
 ], a:1,
 k:'Cervical intraepithelial neoplasia arises at the transformation zone from high-risk HPV (16, 18): E6 degrades p53, E7 inactivates Rb (p16 overexpression). CIN 1 is lower third, CIN 3 full thickness with intact basement membrane.'
},
{
 id:'rp25', s:'Reproductive', d:'Pathology',
 q:'A 38-year-old woman comes to the clinic because of heavy menstrual periods for 1 year. Her periods last 8 days, and she soaks a pad every hour on the heaviest days. She also has pelvic pressure, urinary frequency and constipation. She has never been pregnant and is trying to conceive. She is of African descent, and her mother had a hysterectomy for "growths in the womb." Pulse is 92/min and blood pressure is 118/72 mm Hg. Conjunctivae are pale. Pelvic examination shows an irregularly enlarged, firm, nontender uterus the size of a 16-week pregnancy. Ultrasonography shows several well-circumscribed solid masses within the uterine wall and one bulging into the uterine cavity. After surgical removal of the masses, the cut surface shows whorled, white, rubbery tissue sharply demarcated from the surrounding wall. Microscopic examination shows bundles of uniform spindle cells with few mitoses and no necrosis or atypia.',
 labs:[['Hemoglobin','8.9 g/dL'],['Mean corpuscular volume','72 fL'],['Ferritin','7 ng/mL'],['hCG','Negative'],['TSH','1.8 µU/mL']],
 ask:'Which statement about these masses is most accurate?',
 c:[
  ['They are caused by HPV infection', 'HPV causes cervical lesions.'],
  ['They usually secrete hCG', 'hCG-secreting tumors are gestational or germ cell tumors.'],
  ['They grow fastest after menopause', 'Fibroids shrink after menopause; growth then raises concern for sarcoma.'],
  ['They are composed of endometrial glands and stroma within the myometrium', 'This is adenomyosis, which causes a diffusely enlarged, tender uterus.'],
  ['They arise from the ovary', 'These are within the uterine wall.'],
  ['They commonly transform into leiomyosarcoma', 'Leiomyosarcomas arise on their own, not from leiomyomas.'],
  ['They are benign smooth muscle tumors that grow in response to estrogen and progesterone and shrink after menopause', 'Correct. Leiomyomas (fibroids) are the most common uterine tumor, more common in Black women, hormone sensitive, often multiple, and cause heavy bleeding (especially submucosal), pressure and infertility. They rarely, if ever, become malignant.']
 ], a:6,
 k:'Leiomyoma: benign, estrogen- and progesterone-sensitive smooth muscle tumor, often multiple, whorled; heavy bleeding, pressure, infertility; more common in Black women; shrinks after menopause; not a precursor of leiomyosarcoma.'
},
{
 id:'rp26', s:'Reproductive', d:'Anatomy',
 q:'A 34-year-old woman undergoes laparoscopic removal of her left ovary because of a 7-cm complex cyst. She has no other medical history. During the operation, the surgeon identifies a peritoneal fold that runs from the upper pole of the ovary to the lateral pelvic wall. Before dividing it, the surgeon carefully identifies a tubular structure crossing the pelvic brim just medial to this fold. Two hours after surgery, the patient\'s blood pressure falls to 84/50 mm Hg and her pulse rises to 128/min. Her abdomen becomes distended. Repeat laparoscopy shows a large hematoma and active bleeding from vessels within the divided fold, which are ligated.',
 labs:[['Hemoglobin before surgery','13.2 g/dL'],['Hemoglobin after bleeding','7.6 g/dL'],['Platelet count','212,000/mm³'],['INR','1.0']],
 ask:'Which ligament was divided, which vessels did it carry, and which structure must be protected nearby?',
 c:[
  ['Uterosacral ligament carrying the inferior epigastric artery', 'Neither statement is correct.'],
  ['Cardinal ligament carrying the uterine vessels; the ureter passes beneath', 'This is the site of ureteral injury in hysterectomy, not oophorectomy.'],
  ['Ovarian ligament carrying the uterine artery', 'The ovarian ligament connects ovary to uterus and contains no major vessel; the uterine artery runs in the cardinal ligament.'],
  ['Suspensory (infundibulopelvic) ligament carrying the ovarian artery and vein; the ureter crosses nearby at the pelvic brim', 'Correct. The suspensory ligament contains the ovarian vessels (from the aorta and to the IVC on the right or left renal vein on the left). The ureter lies close by at the pelvic brim and can be injured when the ligament is clamped.'],
  ['Broad ligament carrying the internal pudendal artery', 'The internal pudendal artery leaves the pelvis through the greater sciatic foramen.'],
  ['Round ligament carrying the artery of Sampson; the ilioinguinal nerve is nearby', 'The round ligament runs to the inguinal canal and contains a small artery.'],
  ['Mesosalpinx carrying the obturator artery', 'The obturator artery runs along the lateral pelvic wall to the obturator canal.']
 ], a:3,
 k:'Suspensory ligament of the ovary: ovarian vessels; ureter at risk during ligation (pelvic brim). Cardinal ligament: uterine vessels (ureter beneath). Round ligament: to labia majora via inguinal canal. Ovarian ligament: ovary to uterus.'
},
{
 id:'rp27', s:'Reproductive', d:'Pathology',
 q:'A 58-year-old woman comes to the clinic because of pelvic pain and a rapidly enlarging abdomen over 4 months, with irregular vaginal bleeding. She reached menopause at age 51 and takes no hormones. She has never had a diagnosis of fibroids. She has lost 5 kg. Pelvic examination shows a large, irregular, tender uterus. MRI shows a single 12-cm mass arising from the uterine wall with irregular margins and areas of hemorrhage and necrosis. The patient undergoes hysterectomy. The cut surface shows a soft, fleshy mass with hemorrhagic and necrotic areas that invades the myometrium. Microscopic examination shows spindle cells with marked nuclear atypia, more than 15 mitoses per 10 high-power fields and areas of tumor cell necrosis. Chest CT shows several lung nodules.',
 labs:[['Hemoglobin','10.1 g/dL'],['Lactate dehydrogenase','480 U/L'],['CA-125','40 U/mL'],['hCG','Negative']],
 ask:'Which feature most reliably distinguishes this tumor from a leiomyoma?',
 c:[
  ['Presence of multiple tumors', 'Leiomyomas are often multiple; sarcomas are usually single.'],
  ['Presence of estrogen receptors', 'Both may express hormone receptors.'],
  ['Tumor cell necrosis, marked atypia and high mitotic activity', 'Correct. Leiomyosarcoma is diagnosed by at least two of: diffuse moderate to severe atypia, high mitotic count and tumor cell necrosis. It is usually solitary, arises de novo in women 40–60, and spreads through the blood to the lungs.'],
  ['Causing heavy menstrual bleeding', 'Both can cause abnormal bleeding.'],
  ['Location within the myometrium', 'Leiomyomas are also intramural.'],
  ['Whorled white cut surface', 'This is typical of leiomyoma.'],
  ['Composition of smooth muscle cells', 'Both are smooth muscle tumors.']
 ], a:2,
 k:'Uterine leiomyosarcoma: usually solitary, in perimenopausal or postmenopausal women, soft hemorrhagic necrotic mass; diagnosed by atypia, mitoses and tumor necrosis; hematogenous spread to lung. A uterine mass growing after menopause is concerning.'
},
{
 id:'rp28', s:'Reproductive', d:'Pharmacology',
 q:'A 36-year-old woman comes to the clinic to discuss contraception. She has used a combined oral contraceptive containing ethinyl estradiol and levonorgestrel for 10 years and wants to continue. She smokes 20 cigarettes a day and has tried to quit twice. She has migraines without aura about once a month. Her blood pressure has been normal. She has no personal or family history of blood clots, and she has never been pregnant. She takes no other medications. Pulse is 78/min and blood pressure is 124/78 mm Hg. Body mass index is 27 kg/m². Physical examination is normal. Her physician recommends switching to a different method.',
 labs:[['hCG','Negative'],['Total cholesterol','196 mg/dL'],['Glucose','88 mg/dL']],
 ask:'Which risk is the main reason to stop the combined pill in this patient?',
 c:[
  ['Acne', 'Combined pills usually improve acne.'],
  ['Osteoporosis', 'This is a concern with depot medroxyprogesterone, not combined pills.'],
  ['Endometrial cancer', 'Combined pills lower endometrial cancer risk.'],
  ['Infertility after stopping', 'Fertility returns quickly after stopping pills.'],
  ['Ovarian cancer', 'Combined pills lower ovarian cancer risk.'],
  ['Arterial and venous thrombosis, including myocardial infarction and stroke, from estrogen in a smoker over age 35', 'Correct. Estrogen raises hepatic clotting factors; combined with smoking after age 35 this greatly raises cardiovascular risk. Progestin-only methods or IUDs are preferred.'],
  ['Hypokalemia', 'Drospirenone-containing pills can raise potassium; this is not the main concern here.']
 ], a:5,
 k:'Combined hormonal contraceptives raise VTE, stroke and MI risk; avoid in smokers 35 or older, migraine with aura, prior thrombosis, uncontrolled hypertension, estrogen-dependent cancer and liver disease. Benefits include lower endometrial and ovarian cancer risk.'
},
{
 id:'rp29', s:'Reproductive', d:'Physiology',
 q:'A 32-year-old man and his partner are evaluated for infertility after 18 months of trying to conceive. He has been taking testosterone injections that he bought at a gym for 2 years to build muscle. He also takes no other medications. He has noticed his testes "getting smaller." Physical examination shows a muscular man with acne on his back, mild gynecomastia and small, soft testes. Semen analysis shows no sperm. His physician explains that two cell types in the testis normally work together to produce sperm and that the injections disrupted their hormonal control.',
 labs:[['Total testosterone','1,240 ng/dL (normal 300–1,000)'],['LH','Under 0.2 mIU/mL (low)'],['FSH','Under 0.2 mIU/mL (low)'],['Estradiol','68 pg/mL (high)'],['Hematocrit','54%'],['Inhibin B','Low']],
 ask:'Which mechanism best explains his lack of sperm?',
 c:[
  ['Exogenous testosterone suppresses LH, so Leydig cells stop making testosterone and intratesticular testosterone falls to levels too low for spermatogenesis; low FSH also reduces Sertoli cell support', 'Correct. Spermatogenesis needs very high intratesticular testosterone made by Leydig cells under LH, plus FSH acting on Sertoli cells (which make androgen-binding protein and inhibin). Serum testosterone from injections cannot replace the local level.'],
  ['High serum testosterone damages germ cells directly', 'The problem is lack of local testosterone, not toxicity.'],
  ['Sertoli cells become resistant to FSH', 'FSH is low, not ineffective.'],
  ['Antisperm antibodies destroy the sperm', 'This occurs after vasectomy or testicular injury.'],
  ['Primary testicular failure with high gonadotropins', 'Gonadotropins are suppressed, not high.'],
  ['High estradiol blocks the androgen receptor', 'Estradiol contributes to negative feedback and gynecomastia, but does not block androgen receptors.'],
  ['Obstruction of the vas deferens', 'Hormone levels point to suppression of production.']
 ], a:0,
 k:'Leydig cells (LH) make testosterone; Sertoli cells (FSH) support spermatogenesis, make androgen-binding protein and inhibin B, and form the blood-testis barrier. Exogenous androgens suppress LH and FSH, causing testicular atrophy and azoospermia.'
},
{
 id:'rp30', s:'Reproductive', d:'Pathology',
 q:'A 44-year-old woman comes to the clinic because of increasingly painful and heavy menstrual periods for 2 years. The pain begins a day before bleeding and lasts through the period. She has three children, all delivered by cesarean section. Ibuprofen helps only partly. She has no pain between periods and no pain with intercourse. Pulse is 84/min and blood pressure is 122/76 mm Hg. Pelvic examination shows a uniformly enlarged, globular, boggy uterus about the size of a 12-week pregnancy, tender to palpation, with no discrete masses. The ovaries are not enlarged. Ultrasonography shows a diffusely thickened myometrium with small cysts and no well-defined masses. She undergoes hysterectomy. Microscopic examination shows nests of endometrial glands and stroma deep within the myometrium, more than one low-power field below the endometrium, surrounded by hypertrophied smooth muscle.',
 labs:[['Hemoglobin','10.6 g/dL'],['Ferritin','12 ng/mL'],['hCG','Negative'],['CA-125','52 U/mL']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Leiomyoma', 'Fibroids form discrete whorled masses and are usually not tender.'],
  ['Adenomyosis', 'Correct. Endometrial tissue within the myometrium causes a diffusely enlarged, boggy, tender uterus with painful heavy periods, often in multiparous women in their 40s or after uterine surgery.'],
  ['Asherman syndrome', 'Intrauterine scarring causes light or absent periods.'],
  ['Endometriosis', 'Endometriosis is endometrial tissue outside the uterus, causing chronic pelvic pain and painful intercourse.'],
  ['Endometrial polyp', 'A polyp projects into the cavity.'],
  ['Endometrial hyperplasia', 'This affects the endometrium itself and does not cause a boggy myometrium.'],
  ['Leiomyosarcoma', 'This forms a single necrotic mass.']
 ], a:1,
 k:'Adenomyosis: endometrial glands and stroma within the myometrium causing a uniformly enlarged, boggy, tender uterus with dysmenorrhea and heavy bleeding; definitive treatment is hysterectomy.'
},
{
 id:'rs19', s:'Respiratory', d:'Physiology',
 q:'A male infant is born at 29 weeks of gestation after his mother went into preterm labor; she did not receive antenatal glucocorticoids. Within an hour of birth he develops rapid breathing, grunting, nasal flaring and intercostal retractions. His respiratory rate is 80/min and oxygen saturation is 84% on room air. Chest x-ray shows low lung volumes with a diffuse "ground-glass" appearance and air bronchograms. He is given endotracheal surfactant and placed on continuous positive airway pressure, and his oxygenation improves within hours. A resident asks why small alveoli collapse first in this condition and how surfactant prevents that.',
 ex:[{t:'line',title:'Pressure-volume curve of the lungs',x:{label:'Transpulmonary pressure (cm H2O)',min:0,max:30,step:5},y:{label:'Lung volume (% of total capacity)',min:0,max:100,step:20},series:[{name:'Normal lung',pts:[[0,10],[5,40],[10,65],[15,80],[20,90],[30,96]]},{name:'This infant before surfactant',pts:[[0,5],[5,10],[10,20],[15,32],[20,42],[30,55]],dash:true}]}],
 labs:[['Arterial pH','7.24'],['PaCO2','58 mm Hg'],['PaO2','42 mm Hg on room air'],['Glucose','62 mg/dL']],
 ask:'Which statement best explains the role of surfactant?',
 c:[
  ['It reduces compliance so the lung recoils more strongly', 'Surfactant increases compliance; the infant\'s curve is flattened by its absence.'],
  ['It is made by type I pneumocytes and acts mainly in large airways', 'Type II pneumocytes make it, and it acts in alveoli.'],
  ['It thickens the alveolar membrane to improve gas exchange', 'It does not thicken the membrane.'],
  ['It increases airway resistance to slow expiration', 'Surfactant does not act on airway resistance.'],
  ['It lowers surface tension more in small alveoli, equalizing collapsing pressure (P = 2T/r) so small alveoli do not empty into large ones, and increases compliance', 'Correct. By Laplace\'s law, collapsing pressure rises as radius falls. Surfactant (mainly dipalmitoylphosphatidylcholine from type II pneumocytes) lowers surface tension, especially as alveoli shrink, stabilizing them and making the lung more compliant.'],
  ['It raises pulmonary vascular resistance', 'Its absence raises resistance through hypoxia.'],
  ['It increases surface tension to keep alveoli open', 'Surfactant lowers surface tension.']
 ], a:4,
 k:'Laplace: collapsing pressure = 2 × surface tension ÷ radius. Surfactant (DPPC from type II pneumocytes, mature after about 35 weeks; L/S ratio over 2) lowers surface tension, prevents atelectasis and raises compliance.'
},
{
 id:'rs20', s:'Respiratory', d:'Pathology',
 q:'A 66-year-old man comes to the clinic because of increasing shortness of breath over 3 years. He now becomes breathless after walking 50 meters on level ground. He has a mild morning cough with little sputum. He has smoked 1 pack of cigarettes daily since age 18. He has no family history of lung or liver disease. Temperature is 36.8°C, pulse is 92/min, respirations are 22/min and oxygen saturation is 91% on room air. He is thin, breathes through pursed lips and uses neck accessory muscles. The chest is barrel-shaped with hyperresonance and distant breath sounds. Chest CT shows destruction of the central parts of the lobules in the upper lobes, with preserved distal alveoli.',
 labs:[['FEV1','42% of predicted'],['FEV1/FVC','0.48'],['Total lung capacity','128% of predicted'],['Residual volume','190% of predicted'],['DLCO','45% of predicted'],['α1-Antitrypsin level','Normal'],['Hematocrit','46%']],
 ask:'Which mechanism best explains the lung damage in this patient?',
 c:[
  ['Permanent dilation of bronchi from infection', 'This is bronchiectasis.'],
  ['Smoke recruits neutrophils and macrophages that release proteases (elastase), overwhelming antiproteases, while oxidants inactivate α1-antitrypsin', 'Correct. Centriacinar emphysema in smokers involves the respiratory bronchioles of upper lobes. Protease-antiprotease imbalance destroys alveolar walls, reducing elastic recoil and DLCO.'],
  ['Th2-mediated airway inflammation with eosinophils', 'This is asthma, which is reversible.'],
  ['Inherited deficiency of α1-antitrypsin destroying entire acini in lower lobes', 'This causes panacinar emphysema; his level is normal and disease is centriacinar in the upper lobes.'],
  ['Granulomatous inflammation with hilar lymph nodes', 'This is sarcoidosis.'],
  ['Fibroblast proliferation with collagen deposition in the interstitium', 'This is pulmonary fibrosis, a restrictive disease.'],
  ['Hypertrophy of submucosal mucous glands in large airways', 'This is chronic bronchitis, with productive cough and normal DLCO.']
 ], a:1,
 k:'Centriacinar emphysema: smoking, upper lobes, protease-antiprotease and oxidant imbalance; obstructive pattern, high TLC and RV, low DLCO. Panacinar: α1-antitrypsin deficiency, lower lobes.'
},
{
 id:'rs21', s:'Respiratory', d:'Microbiology',
 q:'A 68-year-old man is brought to the emergency department because of fever, shaking chills and right-sided chest pain that is worse with breathing. Symptoms began suddenly yesterday with a single severe rigor. He is coughing up rust-colored sputum. He has chronic obstructive pulmonary disease and type 2 diabetes. He did not receive recommended adult vaccines. Temperature is 39.6°C, pulse is 116/min, respirations are 28/min, blood pressure is 108/66 mm Hg and oxygen saturation is 89% on room air. There is dullness to percussion, increased tactile fremitus, bronchial breath sounds and egophony over the right lower lung. Chest x-ray shows consolidation of the right lower lobe with air bronchograms. Sputum Gram stain shows many neutrophils and gram-positive lancet-shaped diplococci. On blood agar, colonies show a green zone of partial hemolysis. The organism is lysed by bile and inhibited by an optochin disc. When mixed with specific antisera, its capsule appears swollen under the microscope.',
 labs:[['Leukocyte count','19,200/mm³'],['BUN','28 mg/dL'],['Creatinine','1.2 mg/dL'],['Glucose','246 mg/dL'],['Procalcitonin','8.4 ng/mL'],['Urine pneumococcal antigen','Positive']],
 ask:'Which feature of this organism is its main virulence factor and the target of vaccines?',
 c:[
  ['M protein', 'M protein is the main virulence factor of S. pyogenes.'],
  ['Exotoxin that ADP-ribosylates EF-2', 'This is diphtheria or Pseudomonas toxin.'],
  ['Polysaccharide capsule', 'Correct. Streptococcus pneumoniae\'s capsule prevents phagocytosis; the quellung reaction shows capsular swelling with type-specific antisera. Pneumococcal conjugate and polysaccharide vaccines target capsular types.'],
  ['Protein A', 'This is S. aureus.'],
  ['Lipopolysaccharide endotoxin', 'Gram-positive bacteria lack LPS.'],
  ['Pili that undergo antigenic variation', 'This is Neisseria gonorrhoeae.'],
  ['Coagulase', 'This is S. aureus.']
 ], a:2,
 k:'Streptococcus pneumoniae: gram-positive lancet diplococci, α-hemolytic, optochin sensitive, bile soluble, quellung positive; capsule is its main virulence factor; most common cause of lobar community-acquired pneumonia (rusty sputum).'
},
{
 id:'rs22', s:'Respiratory', d:'Anatomy',
 q:'A 58-year-old man with alcohol use disorder is brought to the emergency department because of fever and foul-smelling sputum for 2 weeks. Ten days before symptoms began, he was found unconscious on his bedroom floor after drinking heavily and had vomited; he was lying on his back. He has poor dentition. Temperature is 38.7°C. There are decreased breath sounds and crackles over the posterior right chest. Chest x-ray shows a cavity with an air-fluid level. CT confirms a lung abscess in the right lung at the site most often affected by aspiration in a person lying supine.',
 labs:[['Leukocyte count','17,800/mm³'],['Hemoglobin','11.4 g/dL'],['Albumin','2.9 g/dL'],['Sputum culture','Mixed oral anaerobes'],['HIV antigen/antibody','Negative']],
 ask:'Which segment of the lung is the most likely location of the abscess?',
 c:[
  ['Posterior segment of the right upper lobe or superior segment of the right lower lobe', 'Correct. When supine, aspirated material flows to the dependent posterior segments; the right main bronchus is wider, shorter and more vertical, so the right lung is favored.'],
  ['Medial segment of the right middle lobe', 'This is less dependent in the supine position.'],
  ['Anterior segment of the right upper lobe', 'This is not dependent when supine.'],
  ['Anterior basal segment of the left lower lobe', 'This is not dependent when supine.'],
  ['Apical segment of the left upper lobe', 'This is a site of reactivation tuberculosis, not aspiration.'],
  ['Lingula of the left upper lobe', 'The left bronchus is longer and more horizontal.'],
  ['Basal segments of the right lower lobe', 'These are the usual sites when aspiration occurs while upright.']
 ], a:0,
 k:'Aspiration sites: supine → posterior segment of right upper lobe and superior segment of right lower lobe; upright → basal segments of right lower lobe; right side → lateral right upper lobe and right middle lobe. Lung abscess: anaerobes; treat with ampicillin-sulbactam or clindamycin.'
},
{
 id:'rs23', s:'Respiratory', d:'Physiology',
 q:'A 54-year-old woman with a large pulmonary embolism is mechanically ventilated in the intensive care unit. Her tidal volume is 500 mL and respiratory rate is 16/min. An arterial blood gas and an analysis of mixed expired gas are performed. The PaCO2 is 50 mm Hg and the mixed expired CO2 (PECO2) is 20 mm Hg. Her anatomic dead space is estimated at 150 mL. The intensivist explains that part of each breath ventilates alveoli that receive little or no blood flow because of the clot. She plans to increase minute ventilation to bring the PaCO2 down.',
 labs:[['Arterial pH','7.30'],['PaCO2','50 mm Hg'],['PaO2','68 mm Hg on FiO2 0.5'],['Mixed expired CO2','20 mm Hg'],['Tidal volume','500 mL'],['Respiratory rate','16/min']],
 ask:'What is her physiologic dead space, and what does it imply?',
 c:[
  ['200 mL, from 500 × (20/50)', 'This uses PECO2/PaCO2 instead of (PaCO2 − PECO2)/PaCO2.'],
  ['500 mL, because the whole breath is wasted', 'Some alveolar ventilation is still effective.'],
  ['300 mL, from shunting of blood through unventilated alveoli', 'Shunt is perfusion without ventilation; dead space is ventilation without perfusion.'],
  ['150 mL, equal to anatomic dead space only', 'The calculation gives 300 mL, showing extra alveolar dead space.'],
  ['300 mL, so about 150 mL of alveolar dead space is added to the anatomic dead space', 'Correct. Bohr equation: VD = VT × (PaCO2 − PECO2)/PaCO2 = 500 × (50 − 20)/50 = 300 mL. Physiologic dead space = anatomic (150 mL) + alveolar (150 mL), from ventilated but unperfused alveoli in the embolized region.'],
  ['100 mL, showing reduced dead space from mechanical ventilation', 'Dead space is increased, not reduced.'],
  ['450 mL, from tidal volume minus anatomic dead space times 1.25', 'This is not a valid calculation.']
 ], a:4,
 k:'Bohr equation: physiologic dead space VD = VT × (PaCO2 − PECO2)/PaCO2. Physiologic = anatomic + alveolar dead space. Pulmonary embolism raises alveolar dead space (high V/Q). Alveolar ventilation = (VT − VD) × rate.'
},
{
 id:'rs24', s:'Respiratory', d:'Pathology',
 q:'A 49-year-old woman comes to the clinic because of a chronic cough that produces large amounts of thick, foul-smelling sputum, about a cupful daily, for 3 years. She has had pneumonia four times, and she has occasionally coughed up blood-streaked sputum. As a child she had severe measles complicated by pneumonia. She has never smoked. She has no history of infertility, sinus disease or diarrhea. Temperature is 37.4°C, respirations are 20/min and oxygen saturation is 94% on room air. There are coarse crackles over both lower lobes and clubbing of the fingers. CT of the chest shows dilated bronchi in both lower lobes that are wider than their accompanying arteries ("signet ring" sign), with thickened walls and no tapering toward the periphery.',
 labs:[['Leukocyte count','10,400/mm³'],['Sweat chloride','22 mmol/L (normal)'],['Immunoglobulins','Normal'],['Sputum culture','Pseudomonas aeruginosa'],['FEV1/FVC','0.64'],['Aspergillus IgE','Negative']],
 ask:'Which process best explains the permanent airway changes?',
 c:[
  ['Granulomas obstructing the bronchi', 'This is not the mechanism of bronchiectasis.'],
  ['Interstitial fibrosis with honeycombing', 'This is pulmonary fibrosis.'],
  ['Destruction of alveolar walls distal to terminal bronchioles', 'This is emphysema.'],
  ['Absent dynein arms in cilia', 'She has no sinus disease or infertility to suggest primary ciliary dyskinesia.'],
  ['Reversible bronchoconstriction from eosinophilic inflammation', 'This is asthma.'],
  ['Repeated infection and inflammation destroy smooth muscle and elastic tissue of bronchial walls, causing permanent dilation', 'Correct. Bronchiectasis results from a cycle of impaired clearance, infection and neutrophilic inflammation that damages the airway wall. Causes include prior severe infections (measles, pertussis, TB), cystic fibrosis, ciliary dyskinesia, immune deficiency and ABPA.'],
  ['Defective CFTR chloride channels', 'Sweat chloride is normal.']
 ], a:5,
 k:'Bronchiectasis: permanent bronchial dilation from infection and inflammation (post-infectious, CF, primary ciliary dyskinesia, immunodeficiency, ABPA); copious purulent sputum, hemoptysis, clubbing, signet ring sign on CT.'
},
{
 id:'rs25', s:'Respiratory', d:'Histology',
 q:'A 19-year-old woman with asthma since childhood is brought to the emergency department because of severe shortness of breath for 2 days that has not improved with her albuterol inhaler. She stopped her inhaled corticosteroid a year ago. She has allergic rhinitis and eczema. She was recently exposed to her roommate\'s new cat. Respirations are 32/min, pulse is 128/min and oxygen saturation is 88% on room air. She speaks in short phrases and has diffuse expiratory wheezes. Despite treatment, she deteriorates and requires mechanical ventilation, then recovers. Her sputum is examined during the hospital stay. The pathologist describes spiral-shaped mucus plugs containing shed epithelial cells, and needle-like crystals formed from an eosinophil protein. A bronchial biopsy taken during a later study shows thickened basement membrane, goblet cell hyperplasia and smooth muscle hypertrophy.',
 labs:[['Eosinophils','820/mm³'],['IgE','640 IU/mL'],['Arterial pH (on arrival)','7.36'],['PaCO2 (on arrival)','44 mm Hg'],['PaO2 (on arrival)','58 mm Hg']],
 ask:'Which findings in the sputum are these?',
 c:[
  ['Hyaline membranes', 'These line alveoli in ARDS.'],
  ['Ferruginous bodies', 'These are asbestos fibers coated with iron.'],
  ['Schaumann and asteroid bodies', 'These are found in granulomas such as sarcoidosis.'],
  ['Psammoma bodies', 'These are laminated calcifications in some tumors.'],
  ['Mallory bodies', 'These are in hepatocytes in alcoholic hepatitis.'],
  ['Hemosiderin-laden macrophages', 'These suggest alveolar hemorrhage or heart failure.'],
  ['Curschmann spirals and Charcot-Leyden crystals', 'Correct. Curschmann spirals are mucus casts of small airways with shed epithelium; Charcot-Leyden crystals are made of galectin-10 from eosinophils. Both are typical of asthma. A normal PaCO2 in a severe attack is a warning sign of fatigue.']
 ], a:6,
 k:'Asthma pathology: Curschmann spirals, Charcot-Leyden crystals (eosinophils), thick basement membrane, goblet cell hyperplasia, smooth muscle hypertrophy. In a severe attack, a normal or rising PaCO2 signals impending respiratory failure.'
},
{
 id:'rs26', s:'Respiratory', d:'Microbiology',
 q:'A 61-year-old man is brought to the emergency department because of fever, cough and shortness of breath for 3 days. He drinks about 12 cans of beer daily and was found by a neighbor confused in his apartment. He has poor dentition. Temperature is 39.4°C, pulse is 120/min, respirations are 30/min, blood pressure is 96/58 mm Hg and oxygen saturation is 86% on room air. He is coughing up thick, dark red, gelatinous sputum. There are bronchial breath sounds over the right upper lung. Chest x-ray shows dense consolidation of the right upper lobe with a bulging fissure and an early cavity. Sputum Gram stain shows many neutrophils and plump gram-negative rods surrounded by clear halos. Culture grows mucoid lactose-fermenting colonies that are nonmotile and urease positive.',
 labs:[['Leukocyte count','3,800/mm³'],['Platelet count','98,000/mm³'],['AST','124 U/L'],['ALT','52 U/L'],['Glucose','74 mg/dL'],['Lactate','4.2 mmol/L'],['Blood cultures','Gram-negative rods']],
 ask:'Which organism is most likely causing this pneumonia?',
 c:[
  ['Proteus mirabilis', 'Proteus is a non-lactose fermenter with swarming motility.'],
  ['Escherichia coli', 'E. coli is motile and urease negative, and rarely causes this pneumonia.'],
  ['Pseudomonas aeruginosa', 'Pseudomonas is a non-lactose fermenter and oxidase positive.'],
  ['Klebsiella pneumoniae', 'Correct. Klebsiella causes aspiration-related lobar pneumonia in people with alcohol use disorder or diabetes, with "currant jelly" sputum, upper-lobe involvement, cavitation and abscess. It has a large polysaccharide capsule, is lactose fermenting, nonmotile and urease positive.'],
  ['Streptococcus pneumoniae', 'This is a gram-positive diplococcus.'],
  ['Haemophilus influenzae', 'This is a small gram-negative coccobacillus that needs factors X and V.'],
  ['Legionella pneumophila', 'Legionella stains poorly and grows on charcoal yeast agar.']
 ], a:3,
 k:'Klebsiella pneumoniae: encapsulated, mucoid, lactose fermenter, nonmotile, urease positive; currant-jelly sputum, upper-lobe pneumonia with abscess in alcohol use disorder, diabetes or aspiration; also UTIs and nosocomial infections.'
},
{
 id:'rs27', s:'Respiratory', d:'Physiology',
 q:'A 34-year-old woman is brought to the emergency department after being found unresponsive at home with an empty bottle of oxycodone and a bottle of alprazolam next to her. Respirations are 6/min and shallow, pulse is 64/min and blood pressure is 102/64 mm Hg. Oxygen saturation is 86% on room air. Pupils are pinpoint. Lungs are clear. She responds to naloxone with a rise in respiratory rate. Before naloxone, an arterial blood gas on room air at sea level was obtained. Chest x-ray is normal. The resident is asked to calculate the A-a gradient to decide whether her low oxygen comes from a problem with the lungs themselves.',
 labs:[['Arterial pH','7.22'],['PaCO2','72 mm Hg'],['PaO2','52 mm Hg'],['Bicarbonate','28 mEq/L'],['FiO2','0.21'],['Barometric pressure','760 mm Hg']],
 ask:'What is the A-a gradient, and what is the cause of her hypoxemia?',
 c:[
  ['About 8 mm Hg (normal), so hypoxemia is caused by hypoventilation', 'Correct. PAO2 = 0.21 × (760 − 47) − 72/0.8 = 150 − 90 = 60 mm Hg; A-a = 60 − 52 = 8. A normal gradient with high PaCO2 means pure hypoventilation, here from opioid and benzodiazepine respiratory depression.'],
  ['About 8 mm Hg, so hypoxemia is caused by right-to-left shunt', 'Shunt raises the gradient and does not correct with oxygen.'],
  ['About 8 mm Hg, so hypoxemia is caused by diffusion limitation', 'Diffusion limitation raises the gradient.'],
  ['About 30 mm Hg (high), so hypoxemia is caused by V/Q mismatch', 'The calculation gives a normal gradient.'],
  ['About 60 mm Hg, so hypoxemia is caused by high altitude', 'She is at sea level, and altitude lowers the inspired oxygen with a normal gradient.'],
  ['It cannot be calculated without hemoglobin', 'Hemoglobin is not part of the alveolar gas equation.'],
  ['About 98 mm Hg (high), so hypoxemia is caused by shunt', 'This omits the PaCO2 term from the alveolar gas equation.']
 ], a:0,
 k:'Alveolar gas equation: PAO2 = FiO2(Patm − 47) − PaCO2/0.8. Normal A-a gradient with hypoxemia = hypoventilation or low inspired O2. Raised gradient = V/Q mismatch, shunt or diffusion limitation.'
},
{
 id:'sk12', s:'Skin', d:'Pathology',
 q:'A 72-year-old man comes to the clinic because of a sore on his lower lip that has grown slowly over 6 months and bleeds occasionally. He worked outdoors as a roofer for 40 years without sun protection. He smoked a pipe for 30 years. He received a kidney transplant 8 years ago and takes tacrolimus and mycophenolate. He has had several rough scaly patches frozen off his face and hands in the past. Examination shows a 1.5-cm firm, indurated, ulcerated nodule with a crusted surface on the vermilion border of the lower lip. There are multiple rough scaly papules on his scalp and the backs of his hands. A firm 1-cm submandibular lymph node is palpable. Biopsy of the lip lesion shows atypical squamous cells invading the dermis, forming nests with central keratin pearls and intercellular bridges.',
 labs:[['Creatinine','1.4 mg/dL'],['Tacrolimus trough','7 ng/mL'],['Leukocyte count','5,400/mm³']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['Actinic keratosis, which is confined to the epidermis', 'This lesion invades the dermis.'],
  ['Merkel cell carcinoma, a neuroendocrine tumor', 'This shows small blue cells, not keratin pearls.'],
  ['Basal cell carcinoma, which commonly metastasizes to lymph nodes', 'BCC almost never metastasizes and shows palisading basaloid cells, not keratin pearls.'],
  ['Squamous cell carcinoma, which is much more common in organ transplant recipients and can metastasize, especially from the lip and ear', 'Correct. Cutaneous SCC arises from keratinocytes in sun-damaged skin, often from actinic keratoses. Immunosuppression raises risk greatly (more than basal cell carcinoma). Lip and ear tumors have higher metastatic risk.'],
  ['Melanoma, staged by Breslow depth', 'Melanoma arises from melanocytes and does not form keratin pearls.'],
  ['Keratoacanthoma, which grows over months and is harmless', 'Keratoacanthomas grow over weeks and may regress; this invades and has a node.'],
  ['Seborrheic keratosis', 'This is a benign "stuck-on" lesion.']
 ], a:3,
 k:'Cutaneous squamous cell carcinoma: sun exposure, actinic keratosis precursor, immunosuppression (transplant), arsenic, chronic wounds (Marjolin ulcer); keratin pearls; lower lip lesions; metastasis is uncommon but possible.'
},
{
 id:'sk13', s:'Skin', d:'Microbiology',
 q:'A 3-year-old boy is brought to the emergency department because of fever and a painful red rash that began around his mouth and in his armpits and groin 1 day ago and has spread over his body. Five days ago he had crusted sores on his nose. Temperature is 38.6°C and pulse is 132/min. He is irritable and cries when touched. There is diffuse tender erythema with large, fragile blisters that rupture easily, leaving moist, red, shiny skin. Gentle rubbing of normal-appearing skin causes the top layer to slide off. There are crusts around the nose and mouth. The mucous membranes of the mouth and eyes are not involved. Cultures of the blisters are sterile, but a culture from the nose grows gram-positive cocci in clusters that are coagulase positive. A skin biopsy shows a split high in the epidermis, in the granular layer, without inflammation or necrosis of the full epidermis.',
 labs:[['Leukocyte count','14,200/mm³'],['Creatinine','0.3 mg/dL'],['Sodium','134 mEq/L']],
 ask:'Which mechanism causes the blistering?',
 c:[
  ['IgA deposits at dermal papillae', 'This is dermatitis herpetiformis.'],
  ['Autoantibodies against desmoglein 3', 'This is pemphigus vulgaris, which involves the mouth.'],
  ['Exfoliative toxins cleave desmoglein 1 in the superficial epidermis', 'Correct. Staphylococcal scalded skin syndrome is caused by circulating exfoliative toxins (ETA, ETB) from a local infection; they are serine proteases that cleave desmoglein 1, causing a granular-layer split. Mucosa is spared. Young children are affected because they clear toxin poorly.'],
  ['Cytotoxic T cells cause full-thickness keratinocyte death', 'This is toxic epidermal necrolysis, which involves mucosa and is usually drug-induced.'],
  ['Direct bacterial invasion of the dermis', 'Blister fluid is sterile.'],
  ['Superantigen activation of T cells', 'This causes toxic shock syndrome rash, not intraepidermal blisters.'],
  ['Antibodies against hemidesmosomes', 'This is bullous pemphigoid.']
 ], a:2,
 k:'Staphylococcal scalded skin syndrome: young children; exfoliative toxin cleaves desmoglein 1 (granular layer); positive Nikolsky sign, sterile blisters, no mucosal involvement. Impetigo is the local infection that may precede it.'
},
{
 id:'sk14', s:'Skin', d:'Histology',
 q:'A dermatology resident reviews a biopsy of normal thick skin from the sole of the foot with a medical student. Moving from the dermis toward the surface, the student identifies a single row of columnar cells attached to the basement membrane, some of which are dividing. Above that, several layers of polygonal cells are joined to each other by many spiny-looking connections. Next are flattened cells containing dark basophilic granules. Above these is a thin, clear, eosinophilic band, and at the surface is a thick layer of flat anucleate cells. The resident then shows a slide from a 56-year-old man with psoriasis, in which the outermost layer contains retained nuclei, the granular layer is absent, and there are many mitoses in the lowest layers.',
 ask:'In which layer do the keratinocytes contain keratohyalin granules and begin to release lipids that form the water barrier?',
 c:[
  ['Reticular dermis', 'This is dense irregular connective tissue.'],
  ['Stratum granulosum', 'Correct. Granular layer cells contain keratohyalin granules (filaggrin precursor) and lamellar bodies, which release lipids that seal the skin. Loss of this layer with retained nuclei above it (parakeratosis) is typical of psoriasis.'],
  ['Papillary dermis', 'This is loose connective tissue below the epidermis.'],
  ['Stratum corneum', 'This consists of dead anucleate cells filled with keratin.'],
  ['Stratum lucidum', 'This clear layer is found only in thick skin of palms and soles.'],
  ['Stratum basale', 'The basal layer contains stem cells and melanocytes and is where division occurs.'],
  ['Stratum spinosum', 'The spinous layer has many desmosomes (the "spines") and Langerhans cells.']
 ], a:1,
 k:'Epidermis from bottom up: basale (stem cells, melanocytes), spinosum (desmosomes, Langerhans cells), granulosum (keratohyalin, lamellar bodies), lucidum (thick skin only), corneum. Psoriasis: parakeratosis, loss of granular layer, acanthosis.'
},
{
 id:'sk15', s:'Skin', d:'Pathology',
 q:'A 66-year-old man comes to the clinic because of a rapidly growing bump on his cheek that he first noticed 5 weeks ago. He spends a lot of time fishing and rarely uses sunscreen. He has no other skin lesions of concern and no immunosuppression. Examination shows a 2-cm firm, dome-shaped, flesh-colored nodule with a central crater filled with keratin, giving it a volcano-like appearance. There are no enlarged lymph nodes. Excision shows a cup-shaped proliferation of well-differentiated squamous cells with glassy eosinophilic cytoplasm surrounding a central keratin plug, with lips of epidermis extending over the edges. The pathologist comments that this lesion can resemble a well-differentiated squamous cell carcinoma.',
 ask:'Which feature of this lesion is most characteristic?',
 c:[
  ['Association with hepatitis C and Wickham striae', 'This describes lichen planus.'],
  ['A slowly growing firm dermal nodule that dimples when pinched', 'This describes a dermatofibroma.'],
  ['A pearly papule with rolled borders and telangiectasias that grows over years', 'This describes basal cell carcinoma.'],
  ['A "stuck-on" waxy appearance with horn cysts', 'This describes seborrheic keratosis.'],
  ['A violaceous plaque associated with HHV-8', 'This describes Kaposi sarcoma.'],
  ['Origin from melanocytes with risk of early metastasis', 'This describes melanoma.'],
  ['Rapid growth over weeks, often followed by spontaneous regression', 'Correct. Keratoacanthoma grows rapidly over weeks to a crateriform nodule with a central keratin plug and may regress over months. Because it can be hard to distinguish from SCC, it is usually excised.']
 ], a:6,
 k:'Keratoacanthoma: rapidly growing (weeks) dome-shaped nodule with central keratin crater in older sun-exposed adults; may regress; considered a variant of well-differentiated SCC and usually excised.'
},
{
 id:'sk16', s:'Skin', d:'Pharmacology',
 q:'A 17-year-old girl comes to the clinic because of severe acne for 3 years. She has painful nodules and cysts on her face, chest and back that have left scars. She has tried benzoyl peroxide, topical tretinoin, topical clindamycin and 6 months of oral doxycycline without enough improvement. She is sexually active with one partner and uses condoms. She has no other medical problems. Examination shows many inflamed nodules and cysts with scarring. The dermatologist recommends an oral medication that targets the sebaceous glands and explains that it requires enrollment in a monitoring program because of a serious risk.',
 labs:[['hCG','Negative'],['Triglycerides','118 mg/dL'],['ALT','18 U/L'],['Total cholesterol','162 mg/dL']],
 ask:'Which requirement is most important before and during treatment with this drug?',
 c:[
  ['Checking TPMT activity', 'This applies to azathioprine and 6-mercaptopurine.'],
  ['Annual eye examinations because of retinal toxicity', 'This applies to hydroxychloroquine.'],
  ['Avoiding dairy because it blocks absorption', 'This applies to tetracyclines.'],
  ['Avoiding sunlight because of severe photosensitivity only', 'Photosensitivity can occur, but teratogenicity is the major concern.'],
  ['Screening for latent tuberculosis', 'This is required for TNF inhibitors.'],
  ['Two forms of contraception and repeated negative pregnancy tests, because the drug causes severe birth defects', 'Correct. Isotretinoin (a vitamin A derivative that shrinks sebaceous glands) is highly teratogenic (craniofacial, cardiac and CNS defects). The iPLEDGE program requires contraception and monthly pregnancy tests. Monitor lipids and liver tests.'],
  ['Weekly complete blood counts because of agranulocytosis', 'This is required for clozapine.']
 ], a:5,
 k:'Isotretinoin for severe nodulocystic acne: highly teratogenic (iPLEDGE, two contraceptive methods, monthly pregnancy tests), also causes dry skin and lips, hypertriglyceridemia, liver enzyme rise, and possible mood changes. Avoid tetracyclines with it (intracranial hypertension).'
},
{
 id:'sk17', s:'Skin', d:'Microbiology',
 q:'A 58-year-old woman comes to the clinic because of fever and a painful red area on her right cheek that appeared suddenly yesterday. She had a small scratch near her nose from her cat a few days ago. She has type 2 diabetes. Temperature is 38.9°C and pulse is 104/min. There is a bright red, shiny, raised, warm and tender plaque on the right cheek with sharply demarcated, raised borders that clearly separate it from normal skin. There are no blisters or pus. The right preauricular lymph node is enlarged and tender. The eye and eyelid are not involved. A rapid strep test from her throat is negative.',
 labs:[['Leukocyte count','14,600/mm³'],['ESR','52 mm/h'],['Glucose','188 mg/dL'],['Antistreptolysin O','Pending']],
 ask:'Which organism and depth of infection best fit this presentation?',
 c:[
  ['Bartonella henselae infecting lymph nodes', 'Cat scratch disease causes a papule at the scratch and regional lymphadenopathy weeks later, without this plaque.'],
  ['Herpes zoster infecting a sensory ganglion', 'Zoster causes grouped vesicles in a dermatome.'],
  ['Staphylococcus aureus forming an abscess in the subcutaneous fat', 'An abscess is fluctuant and purulent.'],
  ['Clostridium perfringens infecting muscle', 'Gas gangrene causes crepitus and severe toxicity.'],
  ['Streptococcus pyogenes infecting the upper dermis and superficial lymphatics', 'Correct. Erysipelas is a superficial dermal infection, usually by group A strep, with a sharply demarcated raised border, often on the face or legs. Cellulitis is deeper (dermis and subcutaneous fat) with indistinct borders, often caused by strep or S. aureus.'],
  ['Pasteurella multocida infecting the fascia', 'Pasteurella causes rapid cellulitis within hours of cat bites, not this sharply raised plaque days later.'],
  ['Mixed organisms infecting the fascia (necrotizing fasciitis)', 'Necrotizing fasciitis has pain out of proportion, anesthesia and bullae.']
 ], a:4,
 k:'Erysipelas: group A strep, upper dermis and lymphatics, sharply demarcated raised border (face, legs). Cellulitis: deeper dermis and subcutaneous tissue, indistinct margins (strep or S. aureus). Necrotizing fasciitis: fascia, pain out of proportion, crepitus.'
}
);

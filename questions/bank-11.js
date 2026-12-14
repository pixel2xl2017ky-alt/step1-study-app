// Question bank, batch 11. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc87', s:'Biochem & genetics', d:'Biochemistry',
 q:'A lab amplifies a 300-base-pair region of a viral gene from a patient\'s plasma. The reaction is heated to 95°C, cooled to about 55°C and warmed to 72°C, repeated for 35 cycles. A heat-stable DNA polymerase from a hot-spring bacterium is used. A related test first converts viral RNA into DNA and measures fluorescence each cycle to quantify the viral load.',
 ask:'Which statement about these techniques is most accurate?',
 c:[
  ['PCR uses denaturation, primer annealing and extension; reverse transcription PCR with real-time detection quantifies RNA (e.g., HIV viral load)', 'Correct. PCR steps: denature DNA (~95°C), anneal primers flanking the target (~55°C), extend with Taq polymerase (72°C); product doubles each cycle. RT-PCR uses reverse transcriptase to make cDNA from RNA. Quantitative (real-time) PCR measures fluorescence; fewer cycles to threshold means more starting template. Uses: viral loads, infectious diagnosis, genetic testing, detecting BCR-ABL.'],
  ['RT-PCR detects DNA directly without conversion', 'RT converts RNA to cDNA.'],
  ['PCR measures protein levels', 'Western blot and ELISA detect proteins.'],
  ['Primers bind at 95°C', 'Strands separate at 95°C; primers anneal at lower temperatures.'],
  ['PCR needs a heat-labile polymerase that is replaced each cycle', 'Taq is heat stable.'],
  ['Product amount triples each cycle', 'It doubles each cycle.']
 ], a:0,
 k:'PCR: denature (95°C), anneal primers, extend (Taq, 72°C); doubles each cycle; RT-qPCR quantifies RNA (viral load).'
},
{
 id:'bc88', s:'Biochem & genetics', d:'Genetics',
 q:'A 17-year-old athlete died suddenly during a game. Autopsy showed hypertrophic cardiomyopathy, and testing found a pathogenic MYH7 variant. Cascade testing shows that his 48-year-old father carries the same variant but has a normal echocardiogram and ECG. His 14-year-old sister also carries it.',
 ask:'Which concept best explains the father\'s findings, and what should the sister receive?',
 c:[
  ['Complete penetrance; the father must have a false-negative echo', 'Penetrance is incomplete.'],
  ['Locus heterogeneity; test other genes only', 'Not the concept here.'],
  ['Germline mosaicism in the father; the sister is not at risk', 'The father carries the variant constitutively and so does the sister.'],
  ['Incomplete (age-dependent) penetrance; the sister needs regular echocardiographic and ECG surveillance', 'Correct. Penetrance is the proportion of people with a genotype who show the phenotype. HCM is autosomal dominant (sarcomere genes such as MYH7, MYBPC3) with incomplete, age-dependent penetrance and variable expressivity, so carriers may never or only later show disease. Carriers need periodic screening (echo and ECG every 1–3 years in adolescence), and those with hypertrophy are assessed for sudden death risk (ICD).'],
  ['Genomic imprinting; repeat testing at 18', 'Not relevant.'],
  ['Anticipation; no follow-up is needed', 'Anticipation involves repeat expansions.']
 ], a:3,
 k:'Incomplete (age-dependent) penetrance: carriers without phenotype (HCM, BRCA); carriers need ongoing surveillance.'
},
{
 id:'bc89', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 24-year-old man has an HIV screening test that detects HIV antibodies and p24 antigen. It is reactive. The lab then runs an antibody differentiation assay. A researcher in a different lab separates proteins by size on a gel, transfers them to a membrane and detects a specific protein with a labeled antibody.',
 ask:'Which statement about these protein tests is most accurate?',
 c:[
  ['ELISA detects DNA sequences', 'ELISA detects proteins or antibodies.'],
  ['Western blot is more sensitive and used for screening', 'ELISA is used for screening.'],
  ['ELISA uses antibody–antigen binding with an enzyme-linked color change for sensitive screening; Western blot separates proteins by size before antibody detection', 'Correct. ELISA (and the 4th-generation HIV antigen/antibody immunoassay) detects antigens or antibodies with high sensitivity for screening. Western blot uses electrophoresis, membrane transfer and antibody probing to identify proteins by size; it was once used to confirm HIV. Blotting mnemonic SNoW DRoP: Southern–DNA, Northern–RNA, Western–protein. Southwestern detects DNA-binding proteins.'],
  ['Southern blot detects proteins', 'Southern blot detects DNA.'],
  ['Western blot detects RNA', 'Northern blot detects RNA.'],
  ['ELISA separates proteins by size', 'Western blot does that.']
 ], a:2,
 k:'ELISA: sensitive antigen/antibody detection (screening); Western: proteins by size + antibody; SNoW DRoP (Southern DNA, Northern RNA, Western protein).'
},
{
 id:'bc90', s:'Biochem & genetics', d:'Genetics',
 q:'A 9-month-old infant with spinal muscular atrophy type 1 (SMN1 deletion) receives a one-time IV infusion of a viral vector carrying a functional SMN1 gene. The vector delivers its genome to motor neurons, where it persists mainly as an episome without integrating into host chromosomes. Before treatment, the infant is tested for antibodies against the vector.',
 ask:'Which vector is most likely, and why was antibody testing done?',
 c:[
  ['Herpes simplex virus; it integrates', 'HSV vectors stay episomal and are large.'],
  ['Retrovirus; it integrates only into neurons', 'Retroviruses integrate into dividing cells and pose insertional risk.'],
  ['Lentivirus; it stays episomal', 'Lentiviruses integrate into host DNA.'],
  ['Adenovirus; it is not immunogenic', 'Adenovirus is strongly immunogenic.'],
  ['Adeno-associated virus; preexisting antibodies can neutralize the vector', 'Correct. AAV vectors are small, nonpathogenic, infect dividing and nondividing cells, and mostly stay episomal (low insertional mutagenesis risk). Neutralizing antibodies from natural infection block delivery. Risks: liver toxicity (steroids given) and immune responses. Lentiviral vectors integrate (used for ex vivo stem cell therapy, CAR-T) with insertional oncogenesis risk; adenovirus vectors are highly immunogenic.'],
  ['Bacteriophage; it infects human neurons', 'Phages infect bacteria.']
 ], a:4,
 k:'Gene therapy vectors: AAV (episomal, dividing and nondividing cells, neutralizing antibodies, liver toxicity); lentivirus integrates (CAR-T, ex vivo); adenovirus immunogenic.'
},
{
 id:'bc91', s:'Biochem & genetics', d:'Biochemistry',
 q:'A researcher studies a gene suspected to be deleted in a family. She digests genomic DNA with restriction enzymes, separates fragments by size and hybridizes them with a radiolabeled DNA probe. Separately, she measures the amount of mRNA of the same gene in liver tissue by separating RNA on a gel and probing it.',
 ask:'Which techniques are being used?',
 c:[
  ['Northern blot for DNA and Southern blot for mRNA', 'Reversed.'],
  ['Southern blot for DNA and Northern blot for mRNA', 'Correct. Southern blot detects DNA sequences (deletions, restriction fragment length polymorphisms, repeat expansions such as fragile X). Northern blot detects and sizes RNA to measure gene expression. Western blot detects protein. Microarrays measure expression of many genes or detect copy number variants and SNPs.'],
  ['ELISA for DNA and Western for mRNA', 'Incorrect.'],
  ['Karyotyping and FISH', 'These visualize chromosomes.'],
  ['Southwestern blot for both', 'Southwestern detects DNA-binding proteins.'],
  ['Western blot for both', 'Western blot detects protein.']
 ], a:1,
 k:'Southern = DNA (deletions, RFLP, repeats); Northern = RNA (expression); Western = protein; Southwestern = DNA-binding proteins.'
},
{
 id:'bc92', s:'Biochem & genetics', d:'Genetics',
 q:'A researcher studies tumor cells from a patient with colon cancer. The tumor has no mutation in the MLH1 mismatch repair gene, but MLH1 protein is absent. Bisulfite sequencing shows dense methylation of cytosines in CpG islands of the MLH1 promoter. Treating cultured cells with a DNA methyltransferase inhibitor restores MLH1 expression.',
 ask:'Which statement about this process is most accurate?',
 c:[
  ['Methylation changes the DNA sequence', 'It is epigenetic; the sequence is unchanged.'],
  ['Promoter CpG methylation silences genes by recruiting proteins that compact chromatin, without changing the DNA sequence', 'Correct. DNA methylation (by DNMTs) at CpG islands silences transcription; histone deacetylation and methylation of some residues also condense chromatin (heterochromatin), while histone acetylation opens it. Epigenetic silencing of tumor suppressors (MLH1 in sporadic MSI-high colon cancer, CDKN2A) is common. Methylation underlies imprinting and X inactivation. Azacitidine and decitabine (DNMT inhibitors) treat myelodysplastic syndromes.'],
  ['Histone acetylation silences genes', 'Acetylation activates transcription.'],
  ['Methylation of CpG islands increases transcription', 'It decreases transcription.'],
  ['This is a germline MLH1 mutation (Lynch syndrome)', 'No mutation is present; this is sporadic silencing.'],
  ['Epigenetic changes cannot be reversed', 'Drugs can reverse them.']
 ], a:1,
 k:'Epigenetics: CpG promoter methylation silences genes (sporadic MLH1 MSI colon cancer); histone acetylation opens chromatin; DNMT inhibitors (azacitidine).'
},
{
 id:'bc93', s:'Biochem & genetics', d:'Genetics',
 q:'A patient with severe sickle cell disease receives a therapy in which her own hematopoietic stem cells are removed and edited ex vivo using a guide RNA and a bacterial nuclease to disrupt an erythroid enhancer of BCL11A, a repressor of fetal hemoglobin. The cells are then returned after myeloablative conditioning.',
 ask:'Which statement about this technique is most accurate?',
 c:[
  ['A guide RNA directs Cas9 to cut a matching DNA sequence; repair by nonhomologous end joining introduces small insertions or deletions that disrupt the target', 'Correct. CRISPR-Cas9 uses a guide RNA complementary to the target next to a PAM sequence; Cas9 makes a double-strand break. Nonhomologous end joining introduces indels (knocking out function); homology-directed repair with a template can insert precise changes. Disrupting BCL11A raises HbF, which inhibits HbS polymerization. Concerns include off-target edits.'],
  ['Nonhomologous end joining produces precise, template-guided repair', 'NHEJ is error-prone; HDR uses a template.'],
  ['Raising fetal hemoglobin worsens sickling', 'HbF inhibits sickling.'],
  ['CRISPR edits RNA without changing DNA', 'Cas9 cuts DNA.'],
  ['The technique works by adding a new chromosome', 'It edits existing DNA.'],
  ['Cas9 is guided by a protein antibody', 'It is guided by RNA.']
 ], a:0,
 k:'CRISPR-Cas9: guide RNA + PAM → DSB; NHEJ (indels, knockout) or HDR (precise); BCL11A disruption ↑ HbF in sickle cell.'
},
{
 id:'bs86', s:'Biostatistics & epidemiology', d:'Behavioral science',
 q:'A 67-year-old retired man asks a social worker about his coverage. He also asks about his 30-year-old daughter, who has a low income and is pregnant, and his 70-year-old neighbor, who has low income and lives in a nursing home after a stroke.',
 ask:'Which statement about US public insurance is most accurate?',
 c:[
  ['Medicaid is run only by the federal government', 'It is a joint federal-state program.'],
  ['Pregnant women cannot qualify for Medicaid', 'Pregnancy is a major eligibility group.'],
  ['Medicare is federal insurance for people ≥65 or with disability or ESRD; Medicaid is federal-state insurance based on low income, and covers long-term nursing home care', 'Correct. Medicare: Part A hospital, Part B outpatient/physician, Part C Medicare Advantage (private plans), Part D prescription drugs. It covers only short-term skilled nursing after hospitalization. Medicaid (joint federal and state) covers low-income people, including pregnant women and children, and is the main payer for long-term nursing home care. People eligible for both are "dual eligible."'],
  ['Medicare Part D covers hospital stays', 'Part D covers drugs; Part A covers hospital.'],
  ['Medicare is the main payer for long-term custodial nursing home care', 'Medicaid is.'],
  ['Medicaid is only for people ≥65', 'It is income-based.']
 ], a:2,
 k:'Medicare: ≥65, disability, ESRD (A hospital, B outpatient, C Advantage, D drugs); Medicaid: low income, federal-state, long-term nursing home care.'
},
{
 id:'bs87', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A health system compares two treatments for hepatitis C. Treatment A costs $50,000 more than treatment B and provides 2.5 more quality-adjusted life years on average. The system\'s willingness-to-pay threshold is $100,000 per QALY.',
 ask:'What is the incremental cost-effectiveness ratio, and how should it be interpreted?',
 c:[
  ['$125,000 per QALY; not cost-effective', 'This misdivides.'],
  ['$20,000 per QALY gained, which is below the threshold, so treatment A is considered cost-effective', 'Correct. ICER = Δcost / Δeffect = $50,000 / 2.5 QALY = $20,000 per QALY. Interventions below the willingness-to-pay threshold are considered cost-effective. Cost-effectiveness analysis compares cost per health outcome; cost-benefit analysis converts outcomes to money; cost-utility analysis uses QALYs (a type of cost-effectiveness analysis).'],
  ['$50,000 per QALY; cost-saving', 'Treatment A costs more, so it is not cost-saving.'],
  ['2.5 QALYs per dollar', 'Not a meaningful ratio.'],
  ['The ICER cannot be calculated without mortality data', 'QALYs already incorporate survival.'],
  ['$20,000 per QALY; not cost-effective', 'It is below the threshold.']
 ], a:1,
 k:'ICER = Δcost/ΔQALY; below willingness-to-pay threshold → cost-effective; cost-benefit uses money for outcomes.'
},
{
 id:'bs88', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'An epidemiologist reviews evidence that heavy cigarette smoking causes lung cancer. Cohort studies show a relative risk of about 20, with risk rising with pack-years, smoking preceding cancer by decades, consistent results in many countries, falling risk after quitting and plausible carcinogenic mechanisms in animals.',
 ask:'Which criterion is considered essential for causation?',
 c:[
  ['Statistical significance alone', 'Significance does not establish causation.'],
  ['Temporality: the exposure must precede the outcome', 'Correct. Bradford Hill criteria for causation: strength of association, consistency, specificity, temporality (the only required criterion), biological gradient (dose-response), plausibility, coherence, experimental evidence (e.g., reversibility when exposure stops) and analogy. Smoking and lung cancer satisfy nearly all.'],
  ['Analogy with similar exposures', 'Helpful but not required.'],
  ['A relative risk above 100', 'No fixed number is required.'],
  ['Specificity: the exposure causes only one disease', 'Smoking causes many diseases; specificity is not required.'],
  ['Randomized trials in humans', 'Not required and often impossible.']
 ], a:1,
 k:'Bradford Hill: strength, consistency, specificity, temporality (required), dose-response, plausibility, coherence, experiment, analogy.'
},
{
 id:'bs89', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'In a randomized trial of a new antipsychotic, 30 of 200 patients in the drug group and 10 of 200 in the placebo group developed type 2 diabetes over 2 years.',
 ex:[{t:'table',title:'New-onset diabetes at 2 years',head:['Group','Patients','Diabetes'],rows:[['Drug','200','30'],['Placebo','200','10']]}],
 ask:'What are the absolute risk increase and number needed to harm?',
 c:[
  ['ARI 15%; NNH 7', 'Uses the drug risk alone.'],
  ['ARI 10%; NNH 10', 'Correct. Risk with drug = 30/200 = 15%; placebo = 10/200 = 5%. Absolute risk increase = 15% − 5% = 10% (0.10). Number needed to harm = 1/ARI = 10: for every 10 patients treated for 2 years, one additional case of diabetes occurs. Relative risk = 3.'],
  ['ARI 10%; NNH 100', 'NNH is 1/0.10 = 10.'],
  ['ARI 3; NNH 3', 'Three is the relative risk.'],
  ['ARI 200%; NNH 0.5', 'That is the relative risk increase expressed as a percentage.'],
  ['ARI 5%; NNH 20', 'Uses the placebo risk alone.']
 ], a:1,
 k:'ARI = risk exposed − risk unexposed; NNH = 1/ARI.'
},
{
 id:'bs90', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A screening test for a cancer has sensitivity 90% and specificity 95%. A health department considers using it in two settings: a general population where prevalence is 0.5%, and a high-risk clinic where prevalence is 20%.',
 ex:[{t:'table',title:'Screening 10,000 people in the general population (prevalence 0.5%)',head:['','Disease +','Disease −'],rows:[['Test +','45','498'],['Test −','5','9,452']]}],
 ask:'What is the positive predictive value in the general population, and how would it change in the high-risk clinic?',
 c:[
  ['About 99.9%; unchanged', 'That approximates NPV.'],
  ['About 8%; it would be much higher (about 82%) in the high-risk clinic', 'Correct. PPV = TP/(TP + FP) = 45/(45 + 498) ≈ 8.3%. With low prevalence, most positives are false positives even with a good test. In the clinic (2,000 diseased per 10,000): TP = 1,800, FP = 400 → PPV ≈ 82%. Sensitivity and specificity do not change with prevalence; PPV rises and NPV falls with higher prevalence.'],
  ['About 50%; higher in the clinic', 'Calculation error.'],
  ['About 90%; unchanged in the clinic', 'That is sensitivity.'],
  ['About 95%; lower in the clinic', 'That is specificity; PPV rises with prevalence.'],
  ['About 8%; lower in the clinic', 'PPV rises with prevalence.']
 ], a:1,
 k:'PPV = TP/(TP+FP); low prevalence → low PPV; ↑ prevalence → ↑ PPV, ↓ NPV; sensitivity/specificity unaffected.'
},
{
 id:'bs91', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A radiology group reviews its screening mammography program. To catch more cancers, it proposes lowering the threshold at which a mammogram is called abnormal and sent for further imaging.',
 ex:[{t:'line',title:'Distributions of a test score',x:{label:'Score',min:0,max:100,step:20},y:{label:'Number of women',min:0,max:10},series:[{name:'No cancer',pts:[[0,0],[10,3],[25,9],[40,6],[55,2],[70,0.3],[80,0]]},{name:'Cancer',pts:[[30,0],[45,1],[60,4],[75,8],[90,3],[100,0.5]]}],marks:[{x:55,y:9,label:'Current cutoff'},{x:45,y:7.5,label:'Proposed cutoff'}]}],
 ask:'What will happen if the cutoff is moved from 55 to 45?',
 c:[
  ['Sensitivity will decrease', 'More cancers are detected.'],
  ['PPV will increase', 'More false positives lower PPV.'],
  ['False negatives will increase', 'They decrease.'],
  ['Nothing changes because prevalence is the same', 'Cutoff changes alter test characteristics.'],
  ['Specificity will increase', 'More healthy women will test positive.'],
  ['Sensitivity and NPV will increase; specificity and PPV will decrease, with more false positives', 'Correct. Moving the cutoff toward the healthy distribution calls more people positive: fewer false negatives (↑ sensitivity, ↑ NPV) but more false positives (↓ specificity, ↓ PPV), meaning more recalls and biopsies. Raising the cutoff does the reverse. The best tradeoff depends on the cost of missing disease vs false alarms; ROC curves show this tradeoff.']
 ], a:5,
 k:'Lower cutoff (more positives): ↑ sensitivity, ↑ NPV, ↓ specificity, ↓ PPV; ROC curve shows tradeoff.'
},
{
 id:'bs92', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A large trial compares a new heart failure drug with placebo. A planned interim analysis halfway through shows a 35% reduction in mortality with the drug that crosses a prespecified, very strict boundary (p <0.001). An independent data and safety monitoring board reviews the results.',
 ask:'What is the most appropriate action, and why are strict interim boundaries used?',
 c:[
  ['Investigators should look at results weekly to decide', 'Unplanned looks inflate error.'],
  ['Continue to the end regardless of results', 'Continuing withholds a clearly better treatment.'],
  ['Stop only if the drug causes harm', 'Trials may also stop for benefit or futility.'],
  ['Early stopping for benefit tends to underestimate the effect', 'It tends to overestimate.'],
  ['Stop the trial early for benefit; strict boundaries limit false-positive results from repeated looks at the data', 'Correct. Multiple interim analyses inflate type I error. Prespecified stopping rules (O\'Brien-Fleming, Haybittle-Peto) require very small p-values early, preserving the overall α. Trials can stop for benefit, harm or futility, decided by an independent DSMB. Trials stopped early for benefit may overestimate effect size.'],
  ['Strict boundaries increase type I error', 'They control it.']
 ], a:4,
 k:'Interim analyses: prespecified strict boundaries (O\'Brien-Fleming) control type I error; DSMB stops for benefit, harm or futility; early stops may overestimate effect.'
},
{
 id:'cv144', s:'Cardiovascular', d:'Physiology',
 q:'A 70-year-old woman has 2 weeks of worsening dyspnea, orthopnea and leg swelling. BNP is 1,450 pg/mL. Echocardiogram shows a dilated left ventricle with ejection fraction 25%. She is started on a combination drug containing sacubitril and valsartan in place of her ACE inhibitor after a 36-hour washout.',
 ask:'Which statement about natriuretic peptides and this drug is most accurate?',
 c:[
  ['BNP is released from stretched ventricular myocytes and causes natriuresis and vasodilation via cGMP; sacubitril blocks neprilysin, which degrades natriuretic peptides', 'Correct. ANP (atria) and BNP (ventricles) act on guanylyl cyclase receptors to raise cGMP, causing vasodilation, increased GFR (afferent dilation, efferent constriction), natriuresis and renin/aldosterone inhibition. BNP helps diagnose heart failure (high negative predictive value). Neprilysin inhibition raises natriuretic peptides (and bradykinin), so it is combined with an ARB, not an ACE inhibitor (angioedema risk; 36-hour washout). On sacubitril, NT-proBNP is the better marker because BNP is a neprilysin substrate.'],
  ['BNP causes sodium retention', 'It promotes natriuresis.'],
  ['Sacubitril should be combined with an ACE inhibitor', 'This combination risks angioedema.'],
  ['Sacubitril blocks the angiotensin receptor', 'Valsartan does; sacubitril inhibits neprilysin.'],
  ['BNP is released from the atria in response to low volume', 'It is released from ventricles in response to stretch.'],
  ['Natriuretic peptides act through cAMP', 'They act through cGMP.']
 ], a:0,
 k:'ANP/BNP: stretch → cGMP → natriuresis, vasodilation, ↓ RAAS; sacubitril (neprilysin inhibitor) + valsartan; no ACEi (angioedema, 36-h washout).'
},
{
 id:'cv145', s:'Cardiovascular', d:'Immunology',
 q:'A 55-year-old man had a heart transplant 6 years ago. He now has fatigue and decreased exercise tolerance without chest pain. Coronary angiography shows diffuse, concentric narrowing of the coronary arteries along their full length, including small distal branches. Endomyocardial biopsy shows no acute cellular rejection.',
 ask:'Which statement best describes this process?',
 c:[
  ['Hyperacute rejection from preformed antibodies', 'That happens within minutes.'],
  ['Chronic rejection with intimal smooth muscle proliferation (graft vasculopathy), driven by repeated immune injury to the endothelium', 'Correct. Cardiac allograft vasculopathy is the main long-term limit to survival after heart transplant. Unlike native atherosclerosis (focal, proximal), it is diffuse and concentric. Because the heart is denervated, ischemia is often silent and presents with heart failure, arrhythmias or sudden death. Mechanisms: chronic alloimmune injury (T cells and antibodies to donor HLA), CMV and risk factors. Chronic rejection in other organs: bronchiolitis obliterans (lung), vanishing bile ducts (liver), interstitial fibrosis (kidney).'],
  ['Typical focal atherosclerosis', 'The pattern is diffuse and concentric.'],
  ['Acute cellular rejection with lymphocytic infiltrates', 'The biopsy shows no acute rejection.'],
  ['Graft-versus-host disease', 'GVHD follows marrow transplant.'],
  ['Calcineurin inhibitor nephrotoxicity', 'Not a coronary process.']
 ], a:1,
 k:'Chronic heart transplant rejection: diffuse concentric graft vasculopathy (intimal proliferation), silent ischemia (denervated heart).'
},
{
 id:'cv146', s:'Cardiovascular', d:'Genetics',
 q:'A 4-year-old girl has a harsh systolic ejection murmur loudest at the right upper sternal border. She is very friendly and talkative with strangers, has mild intellectual disability, a broad forehead, full cheeks, a wide mouth and star-like iris pattern. She had high calcium as an infant. Echocardiogram shows narrowing of the ascending aorta just above the aortic valve.',
 ask:'Which genetic change is most likely?',
 c:[
  ['22q11.2 deletion', 'DiGeorge causes conotruncal defects and hypocalcemia.'],
  ['Microdeletion of chromosome 7q11.23 including the elastin gene', 'Correct. Williams syndrome is a 7q11.23 deletion including ELN. Features: elfin facies, overly friendly social personality ("cocktail party"), intellectual disability with relative verbal strength, hypercalcemia (sensitivity to vitamin D), and supravalvular aortic stenosis and peripheral pulmonary stenosis from elastin haploinsufficiency.'],
  ['FBN1 mutation', 'Marfan causes aortic root dilation.'],
  ['PTPN11 mutation', 'Noonan causes pulmonic stenosis.'],
  ['Trisomy 21', 'Down syndrome causes AV septal defects.'],
  ['45,X karyotype', 'Turner causes bicuspid valve and coarctation.']
 ], a:1,
 k:'Williams: 7q11.23 deletion (ELN); elfin face, very friendly, ID, hypercalcemia, supravalvular aortic stenosis.'
},
{
 id:'cv147', s:'Cardiovascular', d:'Pharmacology',
 q:'A 45-year-old woman is brought in after taking a large number of her metoprolol tablets. Heart rate is 38/min, BP 70/40 mm Hg. Glucose is 58 mg/dL. She is confused. ECG shows sinus bradycardia with first-degree AV block. IV fluids and atropine produce little improvement.',
 ask:'Which treatment is most useful next, and how does it work?',
 c:[
  ['Flumazenil', 'This reverses benzodiazepines.'],
  ['Digoxin immune Fab', 'This reverses digoxin.'],
  ['Physostigmine', 'This reverses anticholinergic toxicity and would worsen bradycardia.'],
  ['Naloxone', 'This reverses opioids.'],
  ['Esmolol', 'This is another β-blocker.'],
  ['Glucagon, which activates its own Gs-coupled receptor to raise cAMP in cardiac cells, bypassing the blocked β receptor', 'Correct. β-blocker toxicity causes bradycardia, hypotension, AV block, hypoglycemia (especially in children) and seizures (propranolol, which is lipophilic). Glucagon increases cAMP independently of β receptors. Other measures: high-dose insulin with glucose (improves myocardial energy use), calcium, vasopressors, lipid emulsion and pacing.']
 ], a:5,
 k:'β-blocker overdose: bradycardia, hypotension, hypoglycemia; glucagon (cAMP via own receptor), high-dose insulin-euglycemia, calcium, pressors.'
},
{
 id:'cv148', s:'Cardiovascular', d:'Pharmacology',
 q:'A 58-year-old man with resistant hypertension takes clonidine 0.3 mg three times daily along with other agents. He runs out of clonidine while traveling. Two days later, he has severe headache, sweating, tremor, palpitations and BP 220/124 mm Hg.',
 ask:'Which mechanism explains this reaction?',
 c:[
  ['Hypoglycemia', 'Not related.'],
  ['Unopposed α stimulation from β-blocker withdrawal', 'He stopped clonidine.'],
  ['Serotonin syndrome', 'No serotonergic drugs.'],
  ['Abrupt loss of central α2 agonism removes inhibition of sympathetic outflow, causing a surge of norepinephrine', 'Correct. Clonidine (and guanfacine, methyldopa) stimulates presynaptic α2 receptors in the brainstem, reducing sympathetic outflow. Abrupt withdrawal causes rebound hypertension with catecholamine excess. It should be tapered. Clonidine is also used for ADHD, Tourette syndrome, and opioid withdrawal symptoms. Side effects: sedation, dry mouth, bradycardia.'],
  ['Increased renin release from ACE inhibitor withdrawal', 'Not the mechanism.'],
  ['Pheochromocytoma', 'Timing fits withdrawal.']
 ], a:3,
 k:'Clonidine: central α2 agonist ↓ sympathetic outflow; abrupt withdrawal → rebound hypertension; taper; uses: ADHD, Tourette, opioid withdrawal.'
},
{
 id:'cv149', s:'Cardiovascular', d:'Biochemistry',
 q:'A 42-year-old man had an MI despite an LDL of 98 mg/dL, normal blood pressure and no smoking or diabetes. His father and paternal uncle had MIs before age 50. Further testing shows a very high level of a lipoprotein particle in which ApoB-100 is linked by a disulfide bond to a large glycoprotein structurally similar to plasminogen.',
 ask:'Which statement about this particle is most accurate?',
 c:[
  ['It is produced in the intestine', 'It is made by the liver.'],
  ['Statins reduce it markedly', 'Statins do not lower it much.'],
  ['It is protective like HDL', 'It increases risk.'],
  ['Lipoprotein(a) levels are mostly genetically determined and promote both atherosclerosis and thrombosis', 'Correct. Lp(a) is an LDL-like particle bound to apolipoprotein(a), which resembles plasminogen and may impair fibrinolysis; it also carries oxidized phospholipids. Levels are largely set by the LPA gene, change little with diet or statins, and independently raise risk of premature ASCVD and calcific aortic stenosis. Niacin and PCSK9 inhibitors lower it modestly; targeted therapies are being studied. Measuring it once is recommended in people with premature ASCVD or family history.'],
  ['It is the main carrier of dietary triglycerides', 'That is chylomicrons.'],
  ['It is strongly lowered by diet and exercise', 'Lp(a) changes little with lifestyle.']
 ], a:3,
 k:'Lp(a): LDL + apo(a) (plasminogen-like), genetic, atherogenic and thrombogenic, aortic stenosis; not lowered by lifestyle or statins.'
},
{
 id:'cv150', s:'Cardiovascular', d:'Pharmacology',
 q:'A 66-year-old woman started amlodipine for hypertension 2 months ago. Her BP improved, but she now has swelling of both ankles that does not improve with a diuretic. Her heart, kidney and liver function are normal. Her physician considers the mechanism and alternatives.',
 ask:'Which statement best explains this side effect?',
 c:[
  ['Venous dilation pooling blood in the legs', 'Arteriolar dilation without venous dilation is the mechanism.'],
  ['Hypoalbuminemia', 'Albumin is not affected.'],
  ['Heart failure from negative inotropy', 'Amlodipine has little negative inotropy.'],
  ['Lymphatic obstruction', 'Not related.'],
  ['Sodium retention from aldosterone excess', 'Diuretics would help; this is not volume overload.'],
  ['Preferential dilation of precapillary arterioles raises capillary hydrostatic pressure, causing edema that diuretics do not fix; adding an ACE inhibitor or ARB can reduce it', 'Correct. Dihydropyridine CCBs (amlodipine, nifedipine) act mainly on vascular smooth muscle L-type channels and cause flushing, headache, reflex tachycardia, gingival hyperplasia and peripheral edema. The edema comes from arteriolar but not venous dilation, so it is not volume overload. ACE inhibitors and ARBs dilate venules and reduce it. Non-dihydropyridines (verapamil, diltiazem) act more on the heart and cause bradycardia and constipation.']
 ], a:5,
 k:'Dihydropyridine CCB edema: arteriolar > venous dilation → ↑ capillary pressure; not diuretic responsive; ACEi/ARB helps; also flushing, gingival hyperplasia.'
},
{
 id:'cv151', s:'Cardiovascular', d:'Anatomy',
 q:'A 64-year-old man who smokes has dizziness, blurred vision and lightheadedness when he uses his left arm to paint a ceiling. BP is 154/88 mm Hg in the right arm and 116/72 mm Hg in the left. The left radial pulse is weaker. Duplex ultrasound shows reversed flow in the left vertebral artery during arm exercise.',
 ask:'Where is the lesion?',
 c:[
  ['Stenosis of the left subclavian artery proximal to the origin of the vertebral artery', 'Correct. In subclavian steal syndrome, proximal subclavian stenosis (usually atherosclerosis, also Takayasu) lowers pressure distal to it. During arm exercise, blood flows backward down the ipsilateral vertebral artery to supply the arm, "stealing" from the posterior circulation and causing vertebrobasilar symptoms. Arm BP differs by >15 mm Hg. Left side is more common.'],
  ['Coarctation of the aorta', 'Coarctation causes arm–leg BP differences.'],
  ['Basilar artery thrombosis', 'Symptoms would not depend on arm use.'],
  ['Thoracic outlet syndrome', 'TOS can compress the subclavian but does not typically reverse vertebral flow at rest/exercise in this way.'],
  ['Stenosis distal to the vertebral artery origin', 'This would not reverse vertebral flow.'],
  ['Left internal carotid stenosis', 'Carotid disease causes anterior circulation symptoms.']
 ], a:0,
 k:'Subclavian steal: proximal subclavian stenosis → reversed vertebral flow with arm exercise → vertebrobasilar symptoms; arm BP difference.'
},
{
 id:'cv152', s:'Cardiovascular', d:'Pharmacology',
 q:'A 50-year-old man with severe resistant hypertension starts an oral drug that opens ATP-sensitive potassium channels in arteriolar smooth muscle. Over the next weeks he develops a fast heart rate, ankle edema, and increased hair growth on his face and back. A pericardial effusion is found.',
 ask:'Which drug is he taking, and what should be given with it?',
 c:[
  ['Minoxidil; a dihydropyridine CCB', 'This would worsen reflex tachycardia.'],
  ['Diazoxide; insulin', 'Diazoxide opens K-ATP but is used for hypoglycemia (insulinoma).'],
  ['Clonidine; a diuretic', 'Clonidine is central α2.'],
  ['Hydralazine; an ACE inhibitor alone', 'Hydralazine works by increasing cGMP, not K-ATP.'],
  ['Nitroprusside; thiosulfate', 'Nitroprusside is IV and releases NO.'],
  ['Minoxidil; a β-blocker and a loop diuretic to counter reflex tachycardia and fluid retention', 'Correct. Minoxidil hyperpolarizes arteriolar smooth muscle via K-ATP channels, causing strong arteriolar dilation. Reflex sympathetic activation (tachycardia) and renin-driven sodium retention require a β-blocker and a diuretic. Side effects include hypertrichosis (topical form treats hair loss) and pericardial effusion. Hydralazine (another arteriolar dilator) causes drug-induced lupus.']
 ], a:5,
 k:'Minoxidil: K-ATP opener, arteriolar dilation; give β-blocker + loop diuretic; hypertrichosis, pericardial effusion.'
},
{
 id:'cv153', s:'Cardiovascular', d:'Pharmacology',
 q:'A 70-year-old woman takes verapamil for rate control of atrial fibrillation and angina. She reports hard stools every 3–4 days. Heart rate is 52/min, and ECG shows PR interval 260 ms. Her cardiologist plans to add a β-blocker for further rate control.',
 ask:'Which statement about verapamil is most accurate?',
 c:[
  ['It acts mainly on vascular smooth muscle with little cardiac effect', 'That describes dihydropyridines.'],
  ['It causes diarrhea', 'It causes constipation.'],
  ['It blocks L-type calcium channels in the heart, slowing SA and AV nodal conduction; adding a β-blocker risks severe bradycardia and AV block', 'Correct. Non-dihydropyridine CCBs (verapamil > diltiazem) act on cardiac L-type channels: decrease nodal conduction (class IV antiarrhythmic), heart rate and contractility. Constipation (verapamil) is common, along with gingival hyperplasia. Combining with β-blockers or digoxin can cause bradycardia, heart block and heart failure. Avoid in HFrEF and in WPW with AF.'],
  ['It is safe in heart failure with reduced ejection fraction', 'Negative inotropy is harmful in HFrEF.'],
  ['It blocks sodium channels', 'It blocks calcium channels.'],
  ['It shortens the PR interval', 'It prolongs it.']
 ], a:2,
 k:'Verapamil/diltiazem: cardiac L-type block → ↓ HR, AV conduction, contractility; constipation; avoid with β-blockers (block), HFrEF, WPW-AF.'
},
{
 id:'cv154', s:'Cardiovascular', d:'Pharmacology',
 q:'A 62-year-old man with HFrEF (EF 30%) in sinus rhythm has a resting heart rate of 84/min despite maximum tolerated metoprolol (higher doses caused hypotension). His cardiologist adds a drug that slows the sinus node by blocking the "funny" current, without lowering BP or contractility. He later notices brief flashes of light in his vision.',
 ask:'Which drug is this?',
 c:[
  ['Diltiazem, which blocks L-type calcium channels', 'Reduces contractility; avoided in HFrEF.'],
  ['Digoxin, which inhibits Na+/K+-ATPase', 'Digoxin increases contractility and vagal tone.'],
  ['Amiodarone, which blocks K+ channels', 'Amiodarone has many effects and toxicities.'],
  ['Adenosine, which opens K+ channels in the AV node', 'Very short acting.'],
  ['Ivabradine, which inhibits the If (HCN) channel in SA node pacemaker cells', 'Correct. The funny current (If) is a hyperpolarization-activated Na+/K+ inward current that drives phase 4 depolarization in pacemaker cells. Ivabradine blocks it, slowing the heart rate without affecting contractility or BP. It reduces hospitalizations in HFrEF with HR ≥70 in sinus rhythm. Side effects: luminous phenomena (phosphenes, from retinal HCN channels), bradycardia, atrial fibrillation.'],
  ['Ranolazine, which blocks late sodium current', 'Used for angina.']
 ], a:4,
 k:'Ivabradine: If (HCN) blocker slows SA node without ↓ BP/contractility; HFrEF with HR ≥70 sinus; phosphenes.'
},
{
 id:'cv155', s:'Cardiovascular', d:'Histology',
 q:'A histology student compares capillaries from three tissues by electron microscopy. In skeletal muscle and brain, endothelial cells are joined by tight junctions with a continuous basement membrane. In renal glomeruli and endocrine glands, endothelial cells have small pores. In the liver, spleen and bone marrow, there are large gaps between endothelial cells and a discontinuous basement membrane.',
 ask:'Which statement about these capillaries is most accurate?',
 c:[
  ['All capillaries have the same structure', 'They differ by tissue.'],
  ['Glomerular capillaries are sinusoidal', 'They are fenestrated.'],
  ['Brain capillaries are fenestrated', 'They are continuous with tight junctions.'],
  ['Sinusoids lack any endothelium', 'They have discontinuous endothelium.'],
  ['Liver capillaries are continuous', 'They are sinusoidal.'],
  ['Continuous capillaries (brain, muscle) limit leakage; fenestrated capillaries (kidney, endocrine, intestine) allow small molecule exchange; sinusoids (liver, spleen, marrow) allow cells and proteins to pass', 'Correct. Continuous capillaries with tight junctions form the blood-brain barrier, aided by astrocyte foot processes. Fenestrated capillaries suit filtration and hormone secretion. Sinusoidal (discontinuous) capillaries let plasma proteins and blood cells move between blood and tissue, e.g., liver space of Disse and splenic red pulp.']
 ], a:5,
 k:'Capillaries: continuous (brain BBB, muscle), fenestrated (kidney, endocrine, gut), sinusoidal (liver, spleen, marrow).'
},
{
 id:'en112', s:'Endocrine', d:'Physiology',
 q:'A 40-year-old woman from a remote mountain village has had a slowly enlarging neck for years. She has no symptoms of thyroid dysfunction. Exam shows a large, soft, diffuse goiter. Labs show TSH 5.2 mU/L, free T4 low-normal, and T3 at the upper end of normal. Urinary iodine is very low. Her child has short stature and developmental delay.',
 ask:'Which mechanism explains the goiter?',
 c:[
  ['Low TSH from pituitary failure', 'TSH is mildly high.'],
  ['Low iodine reduces hormone synthesis, mildly raising TSH, which stimulates thyroid growth; the gland preferentially makes T3', 'Correct. Iodine deficiency is the most common cause of goiter worldwide. Low iodine lowers T4 production; TSH rises and stimulates follicular hyperplasia. The gland shifts to making more T3 (uses less iodine), keeping patients clinically euthyroid. Severe deficiency in pregnancy causes congenital hypothyroidism (cretinism). Iodized salt prevents it. Sudden iodine repletion in nodular goiter can cause Jod-Basedow hyperthyroidism.'],
  ['Thyroid cancer', 'Diffuse soft enlargement in an iodine-deficient area suggests endemic goiter.'],
  ['Excess iodine blocks hormone release', 'That is Wolff-Chaikoff.'],
  ['Autoimmune destruction with lymphocytes', 'That is Hashimoto.'],
  ['TSH receptor–stimulating antibodies', 'That is Graves disease with hyperthyroidism.']
 ], a:1,
 k:'Iodine deficiency goiter: ↓ T4 → ↑ TSH → hyperplasia, ↑ T3 preference; cretinism in offspring; iodized salt; Jod-Basedow with repletion.'
},
{
 id:'en113', s:'Endocrine', d:'Pathology',
 q:'A 19-year-old woman has an appendectomy for acute appendicitis. Pathology shows a 0.8-cm firm yellow nodule at the tip of the appendix composed of nests of uniform cells with "salt-and-pepper" chromatin that stain for chromogranin A and synaptophysin. Margins are clear. She has no flushing or diarrhea.',
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It most often causes left-sided valve disease', 'Right-sided disease is typical; the lung inactivates serotonin.'],
  ['Carcinoid syndrome is expected without metastases', 'The liver inactivates serotonin from gut tumors.'],
  ['The best marker is CEA', '5-HIAA and chromogranin A are used.'],
  ['It is a well-differentiated neuroendocrine (carcinoid) tumor; small appendiceal tumors are usually cured by appendectomy, and carcinoid syndrome appears mainly with liver metastases', 'Correct. Neuroendocrine tumors arise from enterochromaffin cells (chromogranin, synaptophysin). The appendix tip is a common site; tumors <2 cm rarely spread. Carcinoid syndrome (flushing, diarrhea, wheezing, right-sided valve disease) occurs when serotonin escapes hepatic metabolism, usually with liver metastases. Measure urine 5-HIAA; treat symptoms with octreotide. Niacin deficiency can occur because tryptophan is diverted to serotonin.'],
  ['It arises from goblet cells', 'It arises from neuroendocrine cells.'],
  ['It is a mucinous adenocarcinoma needing right hemicolectomy', 'Histology shows neuroendocrine cells.']
 ], a:3,
 k:'Appendiceal carcinoid: chromogranin/synaptophysin, tip, <2 cm cured; carcinoid syndrome with liver mets (5-HIAA, octreotide), right heart valves, niacin deficiency.'
},
{
 id:'en114', s:'Endocrine', d:'Pharmacology',
 q:'A 45-year-old man with acromegaly had transsphenoidal surgery, but IGF-1 remains high. Octreotide did not normalize IGF-1 and worsened his gallstones. His endocrinologist starts a daily injection of a modified GH molecule that binds the GH receptor but prevents receptor signaling. GH levels rise after treatment, but IGF-1 falls to normal.',
 ask:'Which drug is this, and why does GH rise?',
 c:[
  ['Recombinant IGF-1', 'This would worsen acromegaly.'],
  ['Mifepristone; it blocks the GH receptor', 'Mifepristone blocks glucocorticoid and progesterone receptors.'],
  ['Pegvisomant, a GH receptor antagonist; blocking IGF-1 production removes negative feedback on GH secretion', 'Correct. Pegvisomant binds GH receptors and blocks dimerization/signaling, lowering hepatic IGF-1. Because IGF-1 normally inhibits GH release, GH rises, so IGF-1 is used to monitor therapy. It does not shrink the tumor (follow with MRI). Monitor liver enzymes. Other acromegaly drugs: somatostatin analogs (octreotide, lanreotide; gallstones), cabergoline (D2 agonist).'],
  ['Pegvisomant; it shrinks the adenoma', 'It does not shrink the tumor.'],
  ['Octreotide; it stimulates GH', 'Octreotide inhibits GH and was already tried.'],
  ['Bromocriptine; it raises IGF-1', 'Dopamine agonists can lower GH modestly.']
 ], a:2,
 k:'Pegvisomant: GH receptor antagonist → ↓ IGF-1, ↑ GH (lost feedback); monitor IGF-1 and LFTs; doesn\'t shrink tumor; octreotide → gallstones.'
},
{
 id:'en115', s:'Endocrine', d:'Genetics',
 q:'A 2-month-old girl is admitted with vomiting, dehydration and a glucose of 640 mg/dL with ketoacidosis. Islet autoantibodies are negative. C-peptide is very low. Genetic testing shows an activating mutation in KCNJ11, which encodes the Kir6.2 subunit of the β-cell ATP-sensitive potassium channel.',
 ask:'Which treatment is most likely to allow her to stop insulin?',
 c:[
  ['Pancreas transplant', 'Not first-line.'],
  ['Diazoxide', 'Diazoxide opens K-ATP channels and would worsen it.'],
  ['Immunosuppression with teplizumab', 'This is not autoimmune.'],
  ['GLP-1 agonist', 'Not effective for this defect.'],
  ['Metformin', 'Metformin does not restore insulin secretion.'],
  ['High-dose oral sulfonylurea, which closes the overactive K-ATP channel to allow insulin release', 'Correct. Neonatal diabetes (onset <6 months) is usually monogenic, not autoimmune. Activating KCNJ11 or ABCC8 (SUR1) mutations keep K-ATP channels open, so β cells cannot depolarize and release insulin. Sulfonylureas bind SUR1 and close the channels, often controlling glucose better than insulin. Some patients also have developmental delay and epilepsy (DEND) because K-ATP channels exist in brain.']
 ], a:5,
 k:'Neonatal diabetes (<6 mo): activating KCNJ11/ABCC8 → K-ATP stays open; sulfonylureas close it and replace insulin.'
},
{
 id:'en116', s:'Endocrine', d:'Physiology',
 q:'A researcher studies two mouse strains. Strain 1 eats constantly and becomes massively obese; injecting a hormone made by adipocytes reverses the obesity. Strain 2 has high levels of that hormone but is equally obese. In humans, a different hormone secreted by the stomach before meals rises after sleep deprivation and increases appetite.',
 ask:'Which statement about these hormones is most accurate?',
 c:[
  ['Leptin from fat suppresses appetite through the arcuate nucleus (strain 2 has leptin receptor resistance); ghrelin from the stomach stimulates hunger', 'Correct. Leptin signals fat stores: it inhibits NPY/AgRP neurons and activates POMC neurons (α-MSH on MC4R) to reduce intake. Leptin deficiency (strain 1) responds to leptin; receptor defects (strain 2) do not. Common obesity has high leptin with resistance. Ghrelin from gastric fundus cells increases hunger and GH release; sleep deprivation raises ghrelin and lowers leptin. MC4R mutations are the most common monogenic obesity.'],
  ['Leptin is made by the stomach', 'It is made by adipocytes.'],
  ['Ghrelin suppresses appetite', 'Ghrelin stimulates appetite.'],
  ['Sleep deprivation lowers ghrelin', 'It raises ghrelin.'],
  ['Most obese people have low leptin', 'Most have high leptin.'],
  ['Leptin stimulates NPY neurons', 'Leptin inhibits NPY/AgRP neurons.']
 ], a:0,
 k:'Leptin (fat): ↓ appetite via arcuate (inhibits NPY/AgRP, activates POMC/MC4R); ghrelin (stomach): ↑ hunger; sleep loss ↑ ghrelin ↓ leptin.'
},
{
 id:'en117', s:'Endocrine', d:'Pharmacology',
 q:'A 54-year-old woman with type 2 diabetes and obesity starts a once-daily injectable drug that mimics an intestinal hormone. She loses 6 kg in 4 months, and her HbA1c falls from 8.6% to 7.0%. Six months later she has severe epigastric pain radiating to the back with vomiting. Lipase is 2,400 U/L.',
 ask:'Which drug and mechanism are most likely?',
 c:[
  ['Pramlintide, an amylin analog used only in type 2 diabetes', 'Pramlintide is used with mealtime insulin, and is less associated with pancreatitis.'],
  ['Sitagliptin, a DPP-4 inhibitor given by injection', 'DPP-4 inhibitors are oral and weight neutral.'],
  ['Insulin glargine', 'Insulin causes weight gain.'],
  ['Empagliflozin', 'SGLT2 inhibitors are oral.'],
  ['Exenatide, which increases gastric emptying', 'GLP-1 agonists slow gastric emptying.'],
  ['Liraglutide, a GLP-1 receptor agonist that increases glucose-dependent insulin secretion, suppresses glucagon and slows gastric emptying', 'Correct. GLP-1 agonists (liraglutide, semaglutide, dulaglutide; tirzepatide is a dual GIP/GLP-1 agonist) promote weight loss and reduce cardiovascular events (some agents). Side effects: nausea, vomiting, possible pancreatitis and gallbladder disease; contraindicated with personal or family history of medullary thyroid carcinoma or MEN2 (rodent C-cell tumors). Hypoglycemia is rare unless combined with insulin or sulfonylureas.']
 ], a:5,
 k:'GLP-1 agonists: ↑ glucose-dependent insulin, ↓ glucagon, slow gastric emptying, weight loss; nausea, pancreatitis, gallbladder disease; avoid with MTC/MEN2.'
},
{
 id:'en118', s:'Endocrine', d:'Anatomy',
 q:'An embryology lecture explains pancreatic development. The pancreas forms from two buds of the foregut endoderm. During gut rotation, one bud swings around behind the duodenum to fuse with the other. Failure of their ducts to fuse leaves two separate drainage systems.',
 ask:'Which statement about pancreatic development is most accurate?',
 c:[
  ['The dorsal bud forms the uncinate process', 'The ventral bud does.'],
  ['The ventral bud forms the uncinate process and part of the head and main duct; the dorsal bud forms the rest; failed duct fusion causes pancreas divisum', 'Correct. The ventral pancreatic bud (with the bile duct) rotates and forms the uncinate process, lower head and proximal main duct (of Wirsung). The dorsal bud forms the body, tail, upper head and accessory duct (of Santorini). Pancreas divisum (most common anomaly) drains most of the gland via the minor papilla; annular pancreas from an abnormal ventral bud encircles the duodenum. Islets and acini both arise from endoderm.'],
  ['The pancreas arises from neural crest', 'It arises from foregut endoderm.'],
  ['The pancreas comes from midgut mesoderm', 'It is foregut endoderm.'],
  ['Pancreas divisum results from an extra bud', 'It results from failed duct fusion.'],
  ['Annular pancreas arises from the dorsal bud', 'It arises from the ventral bud.']
 ], a:1,
 k:'Pancreas: ventral bud (uncinate, lower head, main duct) + dorsal bud (body, tail, accessory duct); divisum = failed fusion; annular from ventral bud.'
},
{
 id:'en119', s:'Endocrine', d:'Biochemistry',
 q:'A 38-year-old woman has episodes of headache, palpitations and sweating with BP up to 230/120 mm Hg. Plasma free metanephrines are very high. CT shows a 5-cm right adrenal mass. A pathologist notes that adrenal medullary tumors can make epinephrine, whereas extra-adrenal paragangliomas mostly make only norepinephrine.',
 ask:'Why can adrenal medullary tumors produce epinephrine?',
 c:[
  ['Sympathetic nerves deliver epinephrine to the tumor', 'The medulla makes epinephrine itself.'],
  ['Tyrosine hydroxylase converts norepinephrine to epinephrine', 'Tyrosine hydroxylase makes DOPA.'],
  ['Aldosterone activates dopamine β-hydroxylase', 'Not the mechanism.'],
  ['Catechol-O-methyltransferase makes epinephrine', 'COMT degrades catecholamines to metanephrines.'],
  ['Cortisol from the adjacent cortex, reaching the medulla via portal blood, induces PNMT, which methylates norepinephrine to epinephrine', 'Correct. Catecholamine synthesis: tyrosine → DOPA (tyrosine hydroxylase, rate-limiting) → dopamine (DOPA decarboxylase, B6) → norepinephrine (dopamine β-hydroxylase, vitamin C, copper) → epinephrine (PNMT, SAM). High cortisol in medullary blood induces PNMT. Pheochromocytoma: treat with α-blockade (phenoxybenzamine) before β-blockade, then surgery. Associated with MEN2, VHL, NF1.'],
  ['PNMT is present in all sympathetic neurons', 'PNMT is mostly in the adrenal medulla.']
 ], a:4,
 k:'Catecholamines: tyrosine → DOPA (TH, rate-limiting) → dopamine → NE (DβH, vitamin C) → Epi (PNMT, induced by cortisol); pheo: α-block before β.'
},
{
 id:'en120', s:'Endocrine', d:'Physiology',
 q:'A 46-year-old woman had a total thyroidectomy for papillary carcinoma yesterday. She now has tingling around her mouth and in her fingers and muscle cramps. Tapping in front of her ear causes twitching of the corner of her mouth, and inflating a BP cuff causes carpal spasm. ECG shows a long QT interval.',
 labs:[['Calcium','6.9 mg/dL'],['Albumin','4.0 g/dL'],['Phosphate','5.6 mg/dL'],['PTH','<5 pg/mL'],['Magnesium','2.0 mg/dL']],
 ask:'What is the cause, and what is the immediate treatment?',
 c:[
  ['Recurrent laryngeal nerve injury; observation', 'That causes hoarseness.'],
  ['Pseudohypoparathyroidism; PTH injection', 'PTH would be high.'],
  ['Inadvertent removal or devascularization of the parathyroid glands; IV calcium gluconate followed by oral calcium and calcitriol', 'Correct. Postsurgical hypoparathyroidism is the most common cause of hypoparathyroidism: low calcium, high phosphate, low PTH. Hypocalcemia increases neuronal excitability (Chvostek and Trousseau signs, tetany, seizures, QT prolongation). Severe symptoms need IV calcium gluconate; long-term therapy is calcium and calcitriol (active vitamin D, since PTH is needed for 1α-hydroxylation). Hungry bone syndrome after parathyroidectomy has low phosphate.'],
  ['Hungry bone syndrome; oral phosphate', 'Phosphate is high, not low.'],
  ['Hypomagnesemia; magnesium sulfate', 'Magnesium is normal.'],
  ['Vitamin D deficiency; ergocalciferol only', 'PTH would be high.']
 ], a:2,
 k:'Post-thyroidectomy hypoparathyroidism: ↓ Ca, ↑ phosphate, ↓ PTH; Chvostek, Trousseau, long QT; IV calcium gluconate, then calcium + calcitriol.'
},
{
 id:'en121', s:'Endocrine', d:'Pharmacology',
 q:'A 52-year-old woman took prednisone 30 mg daily for 4 months for polymyalgia rheumatica and stopped it abruptly 5 days ago. She now has fatigue, nausea, dizziness on standing, abdominal pain and a BP of 84/52 mm Hg. Sodium is 132 mEq/L and potassium is 4.4 mEq/L. Morning cortisol is very low, and ACTH is low.',
 ask:'Why is her potassium normal despite adrenal insufficiency?',
 c:[
  ['Hyperpigmentation would be expected', 'ACTH is low, so no hyperpigmentation.'],
  ['Her kidneys compensate by retaining sodium', 'Her sodium is low.'],
  ['Prednisone has strong mineralocorticoid effects that persist', 'Not the mechanism after stopping.'],
  ['Aldosterone is fully ACTH-dependent', 'ACTH plays a minor role in aldosterone release.'],
  ['She has primary adrenal failure', 'ACTH is low, indicating central suppression.'],
  ['Long-term glucocorticoids suppress CRH and ACTH (secondary/tertiary insufficiency), but aldosterone is controlled mainly by angiotensin II and potassium, so it is preserved', 'Correct. Exogenous glucocorticoids at more than physiologic doses for more than ~3 weeks suppress the HPA axis; abrupt stopping causes adrenal crisis. Because the zona glomerulosa depends on renin-angiotensin, not ACTH, mineralocorticoid function remains, so hyperkalemia and hyperpigmentation are absent (unlike primary adrenal insufficiency). Taper slowly and give stress doses during illness.']
 ], a:5,
 k:'Steroid withdrawal: HPA suppression → secondary/tertiary AI (low ACTH, normal K+, no hyperpigmentation; aldosterone via RAAS); taper, stress dosing.'
},
{
 id:'et117', s:'Ethics & communication', d:'Ethics',
 q:'A 24-year-old woman comes to a male physician for a pelvic exam and Pap test. She seems anxious. The clinic\'s nurses are busy, and the physician considers doing the exam alone to save time.',
 ask:'What is the most appropriate approach?',
 c:[
  ['Refuse to do the exam', 'The exam can proceed with appropriate safeguards.'],
  ['Offer a chaperone for the sensitive exam, explain each step, and let her stop the exam at any time', 'Correct. Chaperones protect patients and clinicians during breast, pelvic, genital and rectal exams. Guidelines recommend offering a chaperone regardless of the clinician\'s or patient\'s gender, respecting the patient\'s preference, documenting the offer and the chaperone\'s name, explaining each step, and stopping if asked. If a patient declines, document it; if the physician prefers a chaperone, the exam may be rescheduled.'],
  ['Ask her boyfriend in the waiting room to act as chaperone', 'Family members are not ideal chaperones.'],
  ['Skip the explanation to reduce anxiety', 'Explaining steps reduces anxiety.'],
  ['Do the exam alone to save time', 'A chaperone should be offered.'],
  ['Require a chaperone even if she refuses one', 'Her preference should be respected and documented.']
 ], a:1,
 k:'Sensitive exams: offer chaperone, explain each step, patient can stop; document offer and chaperone.'
},
{
 id:'et118', s:'Ethics & communication', d:'Behavioral science',
 q:'A 15-year-old boy comes for a sports physical with his mother. The physician wants to ask about substance use, sexual activity, mood and safety. The mother says she wants to stay in the room because "we have no secrets."',
 ask:'What is the most appropriate approach?',
 c:[
  ['Refer the boy to a psychiatrist', 'Not indicated.'],
  ['Ask the mother the sensitive questions instead', 'Ask the adolescent directly.'],
  ['Let the mother stay because she is the legal guardian', 'Private time is standard practice.'],
  ['Skip sensitive questions', 'Screening is important.'],
  ['Explain to both that part of every adolescent visit is done privately, describe the limits of confidentiality, and interview the teen alone', 'Correct. Adolescents are more honest without parents present. The HEADSSS interview (Home, Education, Activities, Drugs, Sexuality, Suicide/depression, Safety) is done privately. Confidentiality is maintained except when there is risk of serious harm (suicide, homicide, abuse). Framing it as routine for every teen reduces parental concern.'],
  ['Promise absolute confidentiality without exceptions', 'There are limits for serious harm.']
 ], a:4,
 k:'Adolescent visit: private interview (HEADSSS), confidentiality with limits (self-harm, harm to others, abuse), frame as routine.'
},
{
 id:'et119', s:'Ethics & communication', d:'Ethics',
 q:'An 88-year-old woman with advanced Alzheimer disease no longer recognizes family, is bedbound, and coughs when eating. She has lost weight. Her son, who is her health care proxy, asks whether she should get a feeding tube. She never expressed wishes about tube feeding.',
 ask:'What is the most appropriate counseling?',
 c:[
  ['The ethics committee must decide', 'The proxy decides with medical guidance.'],
  ['A feeding tube will prevent aspiration pneumonia', 'It does not prevent aspiration.'],
  ['The son\'s own wishes should guide the decision', 'He should use her values (substituted judgment).'],
  ['Feeding tubes are legally required', 'They are not.'],
  ['Explain that feeding tubes in advanced dementia do not prolong life, prevent aspiration or improve comfort, and offer careful hand feeding focused on comfort', 'Correct. Evidence shows PEG tubes in advanced dementia do not improve survival, nutrition, pressure ulcers or aspiration and can cause agitation, restraints and complications. Careful hand feeding for comfort is recommended. The proxy should use substituted judgment (what she would want) and receive support; artificial nutrition is a medical treatment that can be declined.'],
  ['Withholding tube feeding is euthanasia', 'Declining medical treatment is not euthanasia.']
 ], a:4,
 k:'Advanced dementia: feeding tubes don\'t prolong life or prevent aspiration; careful hand feeding; proxy uses substituted judgment.'
},
{
 id:'et120', s:'Ethics & communication', d:'Ethics',
 q:'A 72-year-old man with metastatic lung cancer is in severe pain and air hunger in hospice. He has chosen comfort care. The nurse worries that increasing the morphine dose to relieve his symptoms could hasten his death.',
 ask:'Which principle supports giving enough morphine to relieve his suffering?',
 c:[
  ['Morphine causes death in most hospice patients', 'Properly titrated opioids rarely hasten death.'],
  ['Morphine should be given only at standard doses', 'Doses should be titrated to symptoms.'],
  ['Opioids should be withheld to avoid any risk', 'Undertreating suffering is harmful.'],
  ['The principle of double effect: an action intended to relieve suffering is permissible even if a foreseen but unintended effect is hastened death', 'Correct. Double effect allows treatments with good intent (symptom relief) when the bad effect (possible earlier death) is not intended or the means, and the benefit is proportional. In practice, properly titrated opioids rarely hasten death. This differs from euthanasia and physician-assisted death, where causing death is the intent.'],
  ['The family must approve each dose increase', 'The patient\'s plan guides care.'],
  ['Euthanasia is permitted in comfort care', 'Euthanasia is illegal in most US states.']
 ], a:3,
 k:'Double effect: symptom relief intended, possible hastened death foreseen but unintended → ethical; differs from euthanasia.'
},
{
 id:'et121', s:'Ethics & communication', d:'Ethics',
 q:'A 66-year-old man with ALS who can still speak tells his physician he wants the physician to "give him something to end it" because he fears choking. He lives in a state where physician-assisted death is not legal. He is not depressed on screening and has decision-making capacity.',
 ask:'What is the most appropriate response?',
 c:[
  ['Refer him to another state without addressing symptoms', 'Address symptoms and concerns first.'],
  ['Involuntarily hospitalize him', 'He is not suicidal from a psychiatric illness and has capacity.'],
  ['Explore his fears and suffering, explain that you cannot end his life, and offer aggressive symptom control, palliative care and discussion of declining life-sustaining treatments', 'Correct. Requests to hasten death often reflect fear, pain, loss of control or depression. Physicians should explore the reasons, treat symptoms (opioids and benzodiazepines for dyspnea, anticipatory plans for choking), involve palliative care, and discuss the right to refuse or withdraw treatments such as ventilation or feeding tubes. Euthanasia is illegal in the US; physician-assisted death is legal only in some states.'],
  ['Prescribe a lethal dose because he has capacity', 'This is illegal in his state.'],
  ['Tell him that palliative care is only for cancer', 'Palliative care applies to ALS.'],
  ['Refuse to discuss it further', 'His suffering should be explored.']
 ], a:2,
 k:'Request to hasten death: explore reasons, treat symptoms, palliative care, discuss refusing treatments; euthanasia illegal in US; PAD only in some states.'
},
{
 id:'et122', s:'Ethics & communication', d:'Behavioral science',
 q:'A 58-year-old woman who speaks only Vietnamese is admitted with a new diagnosis of pancreatic cancer. Her 14-year-old grandson, who speaks English and Vietnamese, offers to interpret. A professional interpreter is available by phone.',
 ask:'What is the most appropriate approach?',
 c:[
  ['Use the professional medical interpreter, speak directly to the patient, and avoid using family members, especially minors', 'Correct. Patients with limited English proficiency have a right to professional interpreters (in person, phone or video) under federal law. Family members, especially children, may omit, filter or misunderstand information and face emotional burden. Speak in short segments to the patient (not the interpreter), and use teach-back.'],
  ['Use gestures and simple English', 'Inadequate for informed consent.'],
  ['Give the diagnosis in writing in English', 'She does not read English.'],
  ['Use the grandson because he is available', 'Minors should not interpret, especially for serious news.'],
  ['Speak to the interpreter in the third person about the patient', 'Speak directly to the patient.'],
  ['Wait until an adult family member can interpret', 'A professional interpreter is available now.']
 ], a:0,
 k:'Use professional interpreters, not family (especially minors); speak to the patient directly; teach-back.'
},
{
 id:'et123', s:'Ethics & communication', d:'Behavioral science',
 q:'A 61-year-old man with newly diagnosed metastatic colon cancer asks, "How long do I have?" His oncologist knows that median survival with treatment is around 2–3 years, but individual outcomes vary widely.',
 ask:'What is the most appropriate response?',
 c:[
  ['Tell only his family', 'The patient should decide who is told.'],
  ['Give an exact number of months', 'False precision misleads.'],
  ['First ask what he wants to know and why, then give a range ("many people live 2–3 years, some less, some more"), acknowledge uncertainty and discuss hopes and plans', 'Correct. Prognosis should be shared honestly in a way the patient wants. Explore information preferences first, give realistic ranges rather than a single number, acknowledge uncertainty ("hope for the best, prepare for the worst"), and link to goals of care. Avoid false precision or false reassurance.'],
  ['Avoid the question because prognosis is uncertain', 'Patients have a right to information.'],
  ['Give the worst-case scenario only', 'Give a balanced range.'],
  ['Tell him he will be cured with chemotherapy', 'This is false reassurance.']
 ], a:2,
 k:'Discussing prognosis: ask preferences, give ranges, acknowledge uncertainty, connect to goals of care.'
},
{
 id:'et124', s:'Ethics & communication', d:'Ethics',
 q:'A surgical intern notices that the attending surgeon is about to begin an operation on the left knee, but the consent form and site marking indicate the right knee. The attending is known to be intimidating, and the intern hesitates.',
 ask:'What is the most appropriate action?',
 c:[
  ['Tell the patient\'s family', 'Address it with the team immediately.'],
  ['Stay quiet to avoid conflict', 'This risks wrong-site surgery.'],
  ['Speak up immediately to stop the procedure and verify the site, using clear safety language', 'Correct. Every team member has a duty to raise safety concerns, regardless of hierarchy. Tools like "CUS" (I\'m Concerned, I\'m Uncomfortable, this is a Safety issue) and "stop the line" empower juniors. Hierarchy and intimidation contribute to errors; a culture of safety protects people who speak up.'],
  ['Ask a nurse to speak up instead', 'The intern should speak up directly.'],
  ['Report it after surgery', 'The error should be prevented now.'],
  ['Leave the operating room', 'This does not prevent harm.']
 ], a:2,
 k:'Speak up across hierarchy for safety (CUS, stop the line); hierarchy and intimidation cause errors.'
},
{
 id:'et125', s:'Ethics & communication', d:'Ethics',
 q:'Parents of a healthy 12-month-old girl refuse the MMR vaccine because they read online that it causes autism. There is a measles outbreak in a nearby county. The girl is otherwise well.',
 ask:'What is the most appropriate next step?',
 c:[
  ['Agree that the vaccine is risky', 'This is inaccurate.'],
  ['Report the parents to child protective services', 'Routine vaccine refusal is generally not neglect.'],
  ['Vaccinate the child without consent', 'Consent is needed.'],
  ['Dismiss the family from the practice immediately', 'Keeping the relationship allows future acceptance.'],
  ['Refuse to discuss further', 'Ongoing discussion may change their mind.'],
  ['Listen to their concerns, give clear evidence that MMR does not cause autism, explain the outbreak risk, and keep caring for the child if they still refuse', 'Correct. Parents may refuse vaccines for children; physicians should provide accurate information respectfully, use presumptive recommendations and motivational interviewing, document the refusal, and continue care (dismissal can leave children without care). Courts may intervene only when a refusal places a child at imminent serious risk; routine vaccine refusal usually does not reach that threshold, though rules vary.']
 ], a:5,
 k:'Pediatric vaccine refusal: listen, give evidence, document refusal, continue care; not usually CPS or court unless imminent serious risk.'
},
{
 id:'et126', s:'Ethics & communication', d:'Behavioral science',
 q:'A 35-year-old pregnant woman at 28 weeks says she is unsure about getting the Tdap and influenza vaccines because she worries about harming her baby. She says she trusts her physician but has heard conflicting things.',
 ask:'Which communication approach is most effective?',
 c:[
  ['Show graphic pictures of sick babies', 'Fear-based messaging is less effective.'],
  ['Make a clear, presumptive recommendation, ask about her specific concerns, and explain that maternal antibodies protect the newborn', 'Correct. A strong presumptive recommendation ("Today you\'re due for Tdap and flu vaccines") increases uptake. If hesitant, use open-ended questions, acknowledge concerns, and correct misinformation with simple facts: Tdap at 27–36 weeks transfers anti-pertussis IgG across the placenta to protect newborns too young to be vaccinated; inactivated flu vaccine protects mother and infant. Live vaccines (MMR, varicella) are avoided in pregnancy.'],
  ['End the discussion if she hesitates', 'Explore concerns instead.'],
  ['Present all vaccines as optional with no recommendation', 'A clear recommendation is more effective.'],
  ['Give MMR as well', 'Live vaccines are avoided in pregnancy.'],
  ['Tell her that vaccines are given only after delivery', 'Tdap and flu are given during pregnancy.']
 ], a:1,
 k:'Vaccine hesitancy: presumptive recommendation, explore concerns; Tdap at 27–36 weeks (IgG to newborn), inactivated flu; no live vaccines in pregnancy.'
},
{
 id:'gi130', s:'Gastrointestinal', d:'Pathology',
 q:'A 72-year-old woman with known gallstones has fever with rigors, jaundice and right upper quadrant pain. She becomes confused, and BP falls to 82/50 mm Hg. Labs show WBC 19,000/µL, total bilirubin 5.8 mg/dL (mostly direct) and alkaline phosphatase 480 U/L. Ultrasound shows a dilated common bile duct.',
 ask:'What is the most likely diagnosis and the key treatment?',
 c:[
  ['Primary sclerosing cholangitis; ursodiol', 'This is chronic.'],
  ['Pancreatic cancer; Whipple procedure', 'Fever and septic shock suggest infection.'],
  ['Hepatitis A; supportive care', 'Not with a dilated duct and sepsis.'],
  ['Biliary colic; analgesics', 'Fever and jaundice indicate infection.'],
  ['Acute cholecystitis; cholecystectomy within a week', 'Cholecystitis has normal bilirubin.'],
  ['Acute ascending cholangitis; IV antibiotics and urgent biliary drainage by ERCP', 'Correct. Ascending cholangitis is infection of an obstructed biliary tree, usually from a common bile duct stone, also strictures or tumors. Charcot triad: fever, jaundice, RUQ pain; Reynolds pentad adds hypotension and confusion (septic shock). Organisms: E. coli, Klebsiella, Enterococcus, anaerobes. Treatment: fluids, antibiotics and urgent ERCP with sphincterotomy and stone removal.']
 ], a:5,
 k:'Ascending cholangitis: Charcot triad (fever, jaundice, RUQ pain) ± Reynolds pentad (shock, confusion); antibiotics + urgent ERCP.'
},
{
 id:'gi131', s:'Gastrointestinal', d:'Physiology',
 q:'A researcher gives healthy volunteers the same amount of glucose on two days: orally on day 1 and by IV infusion on day 2, adjusted to produce the same blood glucose curve. Insulin secretion is much higher on day 1. Patients treated with a drug that blocks degradation of the responsible hormones show improved glucose control.',
 ask:'Which explains the greater insulin response to oral glucose?',
 c:[
  ['Cholecystokinin is the main incretin', 'CCK is not the main incretin.'],
  ['Gut hormones GLP-1 (from L cells) and GIP (from K cells) amplify glucose-stimulated insulin release', 'Correct. The incretin effect accounts for up to 70% of insulin release after oral glucose. GLP-1 (ileum/colon L cells) and GIP (duodenum/jejunum K cells) act on Gs-coupled receptors on β cells to boost glucose-dependent insulin secretion. GLP-1 also suppresses glucagon, slows gastric emptying and reduces appetite. DPP-4 rapidly degrades incretins; DPP-4 inhibitors (gliptins) prolong them. The incretin effect is reduced in type 2 diabetes.'],
  ['Gastrin stimulates β cells strongly', 'Not the incretin effect.'],
  ['IV glucose inhibits insulin release', 'Not true.'],
  ['Oral glucose is absorbed faster than IV glucose', 'The glucose curves were matched.'],
  ['Secretin directly stimulates insulin', 'Secretin acts on pancreatic ducts.']
 ], a:1,
 k:'Incretin effect: GLP-1 (L cells) and GIP (K cells) amplify glucose-dependent insulin; DPP-4 degrades them; gliptins inhibit DPP-4.'
},
{
 id:'gi132', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 30-year-old man with untreated celiac disease and chronic steatorrhea has night blindness, easy bruising, bone pain and an unsteady gait. Exam shows dry eyes with foamy spots on the conjunctiva, ecchymoses, and decreased proprioception.',
 labs:[['PT/INR','1.9'],['Calcium','7.9 mg/dL'],['Alkaline phosphatase','260 U/L'],['25-OH vitamin D','6 ng/mL'],['PTH','High']],
 ask:'Which set of deficiencies best explains his findings?',
 c:[
  ['Copper and selenium', 'Not consistent.'],
  ['Fat-soluble vitamins A, D, E and K from fat malabsorption', 'Correct. Fat malabsorption (celiac, cystic fibrosis, cholestasis, pancreatic insufficiency, short bowel, orlistat) reduces absorption of vitamins A (night blindness, Bitot spots, xerophthalmia), D (osteomalacia, secondary hyperparathyroidism), E (ataxia, neuropathy, hemolysis) and K (bleeding with prolonged PT). Treatment: treat the cause and give water-miscible supplements.'],
  ['Water-soluble B vitamins only', 'Night blindness and prolonged PT point to fat-soluble vitamins.'],
  ['Vitamin C and zinc', 'Not consistent.'],
  ['Iron and folate only', 'These cause anemia, not night blindness or bleeding.'],
  ['Thiamine and niacin', 'Not consistent.']
 ], a:1,
 k:'Fat malabsorption → ↓ A (night blindness, Bitot spots), D (osteomalacia), E (ataxia, hemolysis), K (↑ PT).'
},
{
 id:'gi133', s:'Gastrointestinal', d:'Pathology',
 q:'An 80-year-old woman with a history of gallstones has had intermittent colicky abdominal pain, vomiting and distension for 3 days. Abdominal x-ray shows dilated small bowel loops, air in the biliary tree and a round calcified density in the right lower quadrant.',
 ask:'What is the most likely mechanism of her obstruction?',
 c:[
  ['Incarcerated hernia', 'Not consistent with pneumobilia.'],
  ['A large gallstone eroded through a cholecystoenteric fistula into the bowel and lodged at the ileocecal valve', 'Correct. Gallstone ileus (more common in elderly women) occurs when a stone >2.5 cm passes through a fistula between the gallbladder and duodenum and obstructs the narrowest part of the small bowel, the terminal ileum. Rigler triad: small bowel obstruction, pneumobilia and an ectopic gallstone. Treatment: enterolithotomy.'],
  ['Adhesions from prior surgery', 'Air in the biliary tree and an ectopic stone point to gallstone ileus.'],
  ['Volvulus of the sigmoid colon', 'That causes a coffee-bean sign.'],
  ['Paralytic ileus from hypokalemia', 'Not mechanical.'],
  ['Colon cancer', 'Not consistent with pneumobilia.']
 ], a:1,
 k:'Gallstone ileus: cholecystoenteric fistula, stone lodges at ileocecal valve; Rigler triad (SBO, pneumobilia, ectopic stone).'
},
{
 id:'gi134', s:'Gastrointestinal', d:'Microbiology',
 q:'A 60-year-old man with alcohol-related cirrhosis develops fever, hypotension and painful hemorrhagic bullae on his legs 24 hours after eating raw oysters in the Gulf of Mexico in summer. Blood cultures grow a curved, gram-negative, oxidase-positive rod that grows in salty media.',
 ask:'Which organism is most likely, and why was he at high risk?',
 c:[
  ['Vibrio vulnificus; iron overload and liver disease favor its growth and impair clearance', 'Correct. Vibrio vulnificus lives in warm seawater and shellfish; it causes severe wound infections (necrotizing fasciitis) and primary septicemia after raw oyster ingestion, especially in people with liver disease or iron overload (hemochromatosis). Mortality is high. Treatment: doxycycline plus a third-generation cephalosporin and surgical debridement. V. parahaemolyticus causes self-limited gastroenteritis from seafood; V. cholerae causes rice-water diarrhea.'],
  ['Listeria; pregnancy', 'Listeria is gram-positive.'],
  ['Campylobacter; poultry', 'Not consistent.'],
  ['Vibrio cholerae; low stomach acid', 'Cholera causes watery diarrhea without bullae.'],
  ['Aeromonas; freshwater exposure', 'Not from raw oysters.'],
  ['Vibrio parahaemolyticus; immunosuppression', 'This usually causes gastroenteritis.']
 ], a:0,
 k:'Vibrio vulnificus: raw oysters/seawater wounds; sepsis with hemorrhagic bullae in liver disease/iron overload; doxycycline + ceftriaxone, debridement.'
},
{
 id:'gi135', s:'Gastrointestinal', d:'Anatomy',
 q:'A 2-day-old infant with trisomy 21 has bilious vomiting after every feed. Prenatal ultrasound showed polyhydramnios. Abdominal x-ray shows a "double bubble" with some gas beyond. Surgery reveals a ring of pancreatic tissue encircling the second part of the duodenum.',
 ask:'Which embryologic error explains this finding?',
 c:[
  ['Failure of duodenal recanalization', 'That is duodenal atresia.'],
  ['Abnormal rotation of a bifid ventral pancreatic bud that forms a ring around the duodenum', 'Correct. Annular pancreas results when the ventral bud splits and its two parts migrate around the duodenum, fusing with the dorsal bud and encircling it. It causes duodenal obstruction (double bubble, polyhydramnios) and is associated with Down syndrome. Duodenal atresia (failed recanalization) is also linked to Down syndrome and shows a double bubble without distal gas.'],
  ['Failure of the dorsal and ventral ducts to fuse', 'That is pancreas divisum.'],
  ['Failure of neural crest migration', 'That is Hirschsprung disease.'],
  ['Hypertrophy of the pyloric muscle', 'That causes nonbilious vomiting at 2–6 weeks.'],
  ['Malrotation with volvulus', 'Volvulus is a twist of the midgut, not a pancreatic ring.']
 ], a:1,
 k:'Annular pancreas: ventral bud encircles duodenum → obstruction (double bubble), Down syndrome; duodenal atresia = failed recanalization.'
},
{
 id:'gi136', s:'Gastrointestinal', d:'Pathology',
 q:'A 41-year-old man has severe constant epigastric pain radiating to the back, vomiting and leaning forward for relief, after a weekend of heavy drinking. Lipase is 2,100 U/L. CT shows an edematous pancreas with peripancreatic fat stranding. Calcium on day 2 is 7.6 mg/dL.',
 ask:'Which mechanism best explains this condition and the low calcium?',
 c:[
  ['Increased amylase binds calcium', 'Fat necrosis binds calcium.'],
  ['Hypercalcemia from PTH release', 'Calcium is low.'],
  ['Calcitonin excess', 'Not the mechanism.'],
  ['Pancreatic islet destruction causes hypocalcemia', 'Islets do not regulate calcium.'],
  ['Trypsin is activated only in the duodenum', 'In pancreatitis it activates inside the pancreas.'],
  ['Premature activation of trypsin within the pancreas triggers autodigestion; released lipase causes fat necrosis that binds calcium (saponification)', 'Correct. Acute pancreatitis: trypsinogen activation to trypsin inside acinar cells activates other enzymes, causing autodigestion, inflammation and fat necrosis. Causes (I GET SMASHED): idiopathic, gallstones, ethanol, trauma, steroids, mumps, autoimmune, scorpion sting, hypercalcemia/hypertriglyceridemia, ERCP, drugs. Diagnosis needs 2 of 3: typical pain, lipase >3× normal, imaging. Hypocalcemia is a marker of severity. Complications: pseudocyst, necrosis, ARDS, DIC.']
 ], a:5,
 k:'Acute pancreatitis: intrapancreatic trypsin activation → autodigestion; fat necrosis binds Ca (hypocalcemia); gallstones, alcohol, ↑ TG, ↑ Ca, drugs.'
},
{
 id:'gi137', s:'Gastrointestinal', d:'Physiology',
 q:'A 58-year-old man with cirrhosis has become confused and sleepy over 2 days. He had black stools yesterday. Exam shows a flapping tremor of the outstretched hands. Serum ammonia is high. He is started on an oral nonabsorbable sugar and an antibiotic.',
 ask:'How does the sugar help?',
 c:[
  ['It slows bowel transit', 'It speeds transit.'],
  ['It increases hepatic urea cycle activity', 'Not the mechanism.'],
  ['It is absorbed and binds ammonia in the blood', 'Lactulose is not absorbed.'],
  ['It inhibits glutamine synthesis in the brain', 'Not the mechanism.'],
  ['Colonic bacteria ferment lactulose to acids that convert NH3 to NH4+, which is trapped in the gut and excreted', 'Correct. Hepatic encephalopathy results when ammonia and other toxins bypass the failing liver (portosystemic shunting) and reach the brain, where astrocytes convert ammonia to glutamine (swelling, altered neurotransmission). Triggers: GI bleeding (protein load), infection, constipation, sedatives, hypokalemia, alkalosis, dehydration. Lactulose acidifies the colon and is a laxative; rifaximin reduces ammonia-producing bacteria.'],
  ['It alkalinizes the colon', 'It acidifies the colon.']
 ], a:4,
 k:'Hepatic encephalopathy: ammonia bypasses liver (triggers: GI bleed, infection, constipation, sedatives); lactulose traps NH4+; rifaximin.'
},
{
 id:'gi138', s:'Gastrointestinal', d:'Histology',
 q:'A pathology student compares two intestinal biopsies. Biopsy A has tall finger-like projections lined by absorptive cells with a brush border and scattered goblet cells, with crypts between them. Biopsy B has a flat surface without projections, straight tubular crypts packed with many goblet cells, and no Paneth cells.',
 ask:'Which statement about these biopsies is most accurate?',
 c:[
  ['A is colon and B is small intestine', 'Reversed.'],
  ['The colon has Paneth cells in abundance', 'Paneth cells are mainly small intestine.'],
  ['A is esophagus', 'Esophagus has stratified squamous epithelium.'],
  ['The colon has more villi than the ileum', 'The colon lacks villi.'],
  ['B is stomach', 'Stomach has gastric pits and glands.'],
  ['A is small intestine (villi increase surface area for nutrient absorption); B is colon (crypts without villi, many goblet cells, water absorption)', 'Correct. Small intestine has villi, microvilli (brush border with disaccharidases), crypts of Lieberkühn with Paneth cells and stem cells. Duodenum has Brunner glands; ileum has Peyer patches. The colon lacks villi; its crypts are rich in goblet cells, and it absorbs water and electrolytes. Villous atrophy with crypt hyperplasia suggests celiac disease.']
 ], a:5,
 k:'Small intestine: villi, brush border, crypts, Paneth cells; colon: no villi, crypts with many goblet cells, water absorption.'
},
{
 id:'gi139', s:'Gastrointestinal', d:'Pathology',
 q:'A 50-year-old man with 25 years of heavy drinking has recurrent epigastric pain radiating to the back, greasy foul-smelling stools and weight loss. He recently developed diabetes. CT shows pancreatic calcifications and a dilated, irregular pancreatic duct. Lipase is normal.',
 ask:'Which statement about this condition is most accurate?',
 c:[
  ['Irreversible fibrosis destroys acinar and islet tissue, causing exocrine insufficiency (steatorrhea) and endocrine insufficiency (diabetes); lipase may be normal', 'Correct. Chronic pancreatitis: alcohol is the most common adult cause (also cystic fibrosis in children, genetic and autoimmune causes, smoking). Features: chronic pain, calcifications, "chain of lakes" duct, steatorrhea with fat-soluble vitamin deficiency, and diabetes. Lipase is often normal because little tissue remains; fecal elastase is low. Treatment: abstinence, pancreatic enzyme replacement, pain control. Risk of pancreatic adenocarcinoma rises.'],
  ['The condition is reversible with abstinence', 'Fibrosis is irreversible.'],
  ['Steatorrhea comes from bile acid loss', 'It comes from lipase deficiency.'],
  ['Diabetes is unrelated to pancreatitis', 'Islet destruction causes diabetes.'],
  ['Calcifications indicate acute pancreatitis', 'They indicate chronic pancreatitis.'],
  ['Lipase is typically markedly elevated', 'It is often normal because little tissue remains.']
 ], a:0,
 k:'Chronic pancreatitis: alcohol, fibrosis, calcifications, chain-of-lakes duct; steatorrhea + diabetes; lipase often normal; enzyme replacement.'
},
{
 id:'gi140', s:'Gastrointestinal', d:'Microbiology',
 q:'A 7-year-old girl in a rural area of Central America who often walks barefoot is pale and tired. She has eosinophilia and microcytic anemia. Stool exam shows thin-shelled oval eggs. Her 5-year-old brother passed a long, pale, round worm in his stool and has had abdominal cramps; his eggs have a thick, knobby shell.',
 ask:'Which statement about these infections is most accurate?',
 c:[
  ['Both were infected by skin penetration', 'Ascaris eggs are ingested.'],
  ['Ascaris causes iron deficiency through blood sucking', 'Hookworm does.'],
  ['Hookworm eggs have knobby shells', 'Ascaris eggs are knobby.'],
  ['Both are treated with praziquantel', 'Praziquantel treats flukes and tapeworms.'],
  ['Neither causes eosinophilia', 'Tissue-migrating helminths cause eosinophilia.'],
  ['The girl has hookworm (larvae penetrate skin, adults suck blood causing iron deficiency); the boy has Ascaris (eggs ingested, larvae migrate through lungs); both are treated with albendazole', 'Correct. Hookworms (Necator, Ancylostoma) enter through skin of bare feet, migrate through lungs and attach to the small intestine, causing blood loss and iron deficiency anemia. Ascaris lumbricoides is acquired by eating eggs (knobby shell), larvae migrate through lungs (Löffler syndrome) and large adults can cause bowel or biliary obstruction. Both are treated with benzimidazoles (albendazole, mebendazole).']
 ], a:5,
 k:'Hookworm: skin penetration, blood loss → iron deficiency; Ascaris: ingested eggs (knobby), lung migration (Löffler), obstruction; albendazole/mebendazole.'
}
);

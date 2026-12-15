// Question bank, batch 02. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc22', s:'Biochem & genetics', d:'Genetics',
 q:'A 3-year-old girl is brought to a genetics clinic because of developmental delay and seizures. She was born at term after a normal pregnancy. She did not sit until 12 months and still does not walk on her own; when she tries, her gait is jerky and wide-based. She has no words. She laughs often, sometimes for no clear reason, and is described by her parents as a happy child who is fascinated by water. Her seizures began at 18 months and are partly controlled with valproate. She sleeps poorly. Her parents are healthy and unrelated, and her older brother is developing normally. Her head circumference is below the 3rd percentile, though it was normal at birth. She has a wide mouth with widely spaced teeth and a protruding tongue, and her skin and hair are lighter than those of her parents. Muscle tone is reduced in the trunk and increased in the legs. EEG shows high-amplitude slow-wave activity. Chromosomal microarray finds a 5-Mb deletion on chromosome 15q11–q13. Methylation studies show that the deleted region came from one parent and that the remaining copy of the region shows only the methylation pattern of the other parent.',
 labs:[['Karyotype','46,XX'],['Microarray','Deletion 15q11.2–q13.1'],['Methylation at SNRPN','Only paternal pattern present'],['Ammonia','Normal'],['Lactate','Normal'],['Plasma amino acids','Normal']],
 ask:'Loss of which allele explains her condition?',
 c:[
  ['The maternal copy of the 22q11.2 region', 'DiGeorge syndrome is not imprinted and causes heart defects and hypocalcemia.'],
  ['Both copies of the 5p region', 'Cri-du-chat is a 5p deletion with a high-pitched cry.'],
  ['Both copies of a gene on chromosome 7q11.23', 'This is Williams syndrome, with elfin face and supravalvular aortic stenosis.'],
  ['The paternal copy of the 15q11–q13 region, including SNRPN', 'Loss of paternal genes causes Prader-Willi syndrome (hypotonia, feeding problems then obesity, hypogonadism).'],
  ['The maternal copy of MECP2', 'MECP2 is X-linked and causes Rett syndrome in girls after a period of normal development.'],
  ['The paternal copy of FMR1', 'FMR1 is X-linked and causes fragile X syndrome through repeat expansion.'],
  ['The maternal copy of UBE3A, which is the only active copy in neurons because the paternal copy is silenced by imprinting', 'Correct. Angelman syndrome results from loss of maternal UBE3A expression (maternal deletion in most cases, or paternal uniparental disomy, imprinting defect or UBE3A mutation). In neurons the paternal allele is imprinted and silent.']
 ], a:6,
 k:'Imprinting at 15q11–q13: loss of paternal genes causes Prader-Willi; loss of maternal UBE3A causes Angelman (happy demeanor, seizures, ataxia, absent speech). Causes include deletion, uniparental disomy and imprinting center defects.'
},
{
 id:'bc23', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 7-year-old boy is admitted with bacterial meningitis. He is started on IV antibiotics. In a pharmacology seminar the next day, students review how antibiotics target bacterial protein synthesis and why they spare human cytoplasmic ribosomes. The instructor describes four experiments using a cell-free bacterial translation system with radiolabeled amino acids. Drug A binds the 30S subunit and causes the ribosome to misread mRNA, producing faulty proteins and killing the cells; its activity requires oxygen-dependent uptake. Drug B binds the 30S subunit and blocks attachment of aminoacyl-tRNA to the A site. Drug C binds the 50S subunit and blocks peptidyl transferase. Drug D binds the 50S subunit and blocks translocation of the ribosome along the mRNA. Drug E binds the 50S subunit and prevents formation of the 70S initiation complex. Drug C was recommended in the past for this patient\'s type of infection but is now rarely used in children because of a toxicity seen in newborns and a rare fatal marrow effect.',
 ex:[{t:'table',title:'Antibiotic actions in a cell-free system',head:['Drug','Subunit','Step blocked'],rows:[['A','30S','Proofreading (misreading)'],['B','30S','Aminoacyl-tRNA binding to A site'],['C','50S','Peptidyl transferase'],['D','50S','Translocation'],['E','50S','Initiation complex formation']]}],
 ask:'Which drug is drug C?',
 c:[
  ['Rifampin', 'Rifampin inhibits RNA polymerase, not translation.'],
  ['Gentamicin', 'This aminoglycoside (drug A) binds 30S, causes misreading and needs oxygen for uptake.'],
  ['Clindamycin', 'Clindamycin blocks translocation at 50S, like macrolides.'],
  ['Linezolid', 'Linezolid (drug E) prevents formation of the initiation complex at 50S.'],
  ['Azithromycin', 'Macrolides (drug D) block translocation at 50S.'],
  ['Chloramphenicol', 'Correct. Chloramphenicol inhibits 50S peptidyl transferase. It causes gray baby syndrome (newborns cannot glucuronidate it) and dose-independent aplastic anemia.'],
  ['Doxycycline', 'Tetracyclines (drug B) block aminoacyl-tRNA binding at the 30S A site.']
 ], a:5,
 k:'Protein synthesis inhibitors: 30S = aminoglycosides (misreading, bactericidal) and tetracyclines (block tRNA binding); 50S = chloramphenicol (peptidyl transferase), macrolides and clindamycin (translocation), linezolid (initiation complex).'
},
{
 id:'bc24', s:'Biochem & genetics', d:'Genetics',
 q:'A 2-year-old boy is evaluated for short stature and hypoglycemia. He has had several episodes of fasting hypoglycemia since birth. He has a large tongue and was born with an omphalocele that was repaired. His right arm and leg are longer and thicker than his left. He was large for gestational age at birth. Abdominal ultrasonography shows enlarged kidneys and liver and no masses. His parents are healthy and unrelated. Genetic testing of the 11p15.5 region in his blood shows that both copies of this region came from his father and none from his mother, though the rest of his chromosomes are inherited normally. The genetic counselor explains that this mechanism can also explain some cases of other imprinting disorders, and that the child needs regular abdominal ultrasonography until age 8.',
 labs:[['Glucose (fasting)','42 mg/dL'],['Insulin during hypoglycemia','Detectable (inappropriate)'],['α-Fetoprotein','Elevated for age'],['Karyotype','46,XY'],['Microsatellite analysis at 11p15.5','Paternal alleles only']],
 ask:'Which genetic mechanism caused this condition, and why are abdominal scans needed?',
 c:[
  ['A germline WT1 deletion with aniridia; increased risk of Wilms tumor', 'This is WAGR syndrome, which has aniridia and is not caused by UPD.'],
  ['X-linked inheritance; increased risk of neuroblastoma', 'The defect is on chromosome 11.'],
  ['Paternal uniparental disomy causing overexpression of IGF2; increased risk of Wilms tumor and hepatoblastoma', 'Correct. Beckwith-Wiedemann syndrome results from changes at 11p15.5 such as paternal UPD, which doubles expression of the paternally expressed growth gene IGF2. Children are screened for embryonal tumors.'],
  ['Mitochondrial DNA mutation; increased risk of lactic acidosis', 'This is not an imprinting disorder.'],
  ['Trisomy 18; increased risk of heart failure', 'This is Edwards syndrome.'],
  ['Robertsonian translocation; increased risk of leukemia', 'This can cause Down syndrome.'],
  ['Maternal deletion of 15q11–q13; increased risk of obesity', 'This is Angelman syndrome.']
 ], a:2,
 k:'Uniparental disomy: both copies of a chromosome region from one parent; with imprinted genes it causes disease (paternal UPD 11p15 → Beckwith-Wiedemann; maternal UPD 15 → Prader-Willi; paternal UPD 15 → Angelman). Screen BWS for Wilms tumor and hepatoblastoma.'
},
{
 id:'bc25', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 26-year-old man is evaluated for easy bruising and joint hypermobility. He has had recurrent shoulder dislocations since his teens, wide atrophic scars after minor cuts, and bruises with minimal trauma. His older sister has similar findings and had a uterine rupture during her first delivery. He takes no medications. Physical examination shows thin, translucent skin with visible veins on the chest, hyperextensible fingers and elbows, and several wide "cigarette paper" scars on his shins. His platelet count and coagulation tests are normal. Genetic testing reveals a heterozygous missense variant replacing a glycine in a collagen gene. The geneticist explains that every third residue of the collagen α chain must be glycine because of the structure of the triple helix, and that the defect in this family affects a type of collagen found in blood vessels, the uterus and the bowel wall, which places them at risk of arterial and organ rupture.',
 labs:[['Platelet count','248,000/mm³'],['PT','12.4 s'],['aPTT','30 s'],['Von Willebrand factor activity','Normal'],['Platelet function assay','Normal']],
 ask:'Which type of collagen is most likely affected?',
 c:[
  ['Type II collagen', 'Found in cartilage and vitreous; defects cause skeletal dysplasias such as Stickler syndrome.'],
  ['Type VII collagen', 'Anchoring fibrils; defects cause dystrophic epidermolysis bullosa.'],
  ['Type I collagen', 'Defects cause osteogenesis imperfecta (fractures, blue sclerae).'],
  ['Type III collagen', 'Correct. Vascular Ehlers-Danlos syndrome (COL3A1) causes thin translucent skin, easy bruising, and rupture of arteries, uterus and bowel. Type III collagen is abundant in vessels, uterus, skin and granulation tissue.'],
  ['Type X collagen', 'Found in hypertrophic growth plate cartilage.'],
  ['Type V collagen', 'Defects cause classic Ehlers-Danlos syndrome with hyperextensible skin but lower risk of arterial rupture.'],
  ['Type IV collagen', 'Found in basement membranes; defects cause Alport syndrome.']
 ], a:3,
 k:'Collagen types: I (bone, skin, tendon; osteogenesis imperfecta), II (cartilage), III (vessels, uterus, granulation; vascular EDS), IV (basement membrane; Alport, Goodpasture). Glycine must occupy every third position of the triple helix.'
},
{
 id:'bc26', s:'Biochem & genetics', d:'Genetics',
 q:'A 26-year-old woman comes for genetic counseling before pregnancy. Her brother has hemophilia A and has received factor VIII since childhood. Her maternal uncle also had hemophilia A and died of a brain hemorrhage at age 30. Her parents are healthy, and her father has no bleeding disorder. She has had no unusual bleeding herself, and her factor VIII activity is 62%. Her husband is healthy with no family history of bleeding. She has not had genetic testing. She asks what the chance is that her first son will have hemophilia if she has not been tested. The counselor draws a pedigree.',
 ex:[{t:'pedigree',title:'Family pedigree',people:[{id:'gf',g:1,x:1,sex:'m'},{id:'gm',g:1,x:2,sex:'f',c:true},{id:'u',g:2,x:4,sex:'m',a:true,d:true},{id:'f',g:2,x:1,sex:'m'},{id:'m',g:2,x:2,sex:'f',c:true},{id:'b',g:3,x:1,sex:'m',a:true},{id:'p',g:3,x:2,sex:'f',p:true},{id:'h',g:3,x:3,sex:'m'}],couples:[{m:'gf',f:'gm',kids:['m','u']},{m:'f',f:'m',kids:['b','p']},{m:'h',f:'p',kids:[]}]}],
 labs:[['Factor VIII activity (patient)','62% (normal 50–150%)']],
 ask:'What is the chance that her first son will have hemophilia A?',
 c:[
  ['100%', 'Even if she were a carrier, each son has a 50% chance.'],
  ['33%', 'This would apply only with conditional (Bayesian) adjustment using unaffected sons, which do not exist here.'],
  ['12.5%', 'This multiplies by an extra 1/2, as if any child rather than a son.'],
  ['50%', 'This assumes she is definitely a carrier.'],
  ['25%', 'Correct. Her mother is an obligate carrier (an affected son and an affected brother), so the patient has a 1/2 chance of being a carrier, and a carrier\'s son has a 1/2 chance of being affected: 1/2 × 1/2 = 1/4.'],
  ['0%', 'Normal factor VIII activity does not exclude carrier status because of lyonization.'],
  ['6.25%', 'This uses too many probabilities.']
 ], a:4,
 k:'X-linked recessive: a carrier mother passes the variant to half her sons (affected) and half her daughters (carriers); affected fathers pass it to all daughters and no sons. A sister of an affected man with a carrier mother has a 1/2 chance of being a carrier.'
},
{
 id:'bc27', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 45-year-old man received a kidney transplant 6 months ago and takes prednisone, tacrolimus and azathioprine. He has had gout for many years. Three weeks ago, his primary care physician started allopurinol for frequent gout attacks. He now has fever, mouth sores and fatigue. Temperature is 38.6°C and pulse is 108/min. There are shallow ulcers on the buccal mucosa. The rest of the examination is normal. The transplant nephrologist explains that one of his drugs is a prodrug whose active form inhibits an early step in the synthesis of purine nucleotides, and that its inactivation depends on an enzyme also targeted by his new gout medicine. The azathioprine is stopped, and he receives filgrastim.',
 labs:[['Leukocyte count','600/mm³'],['Absolute neutrophil count','90/mm³'],['Hemoglobin','8.4 g/dL'],['Platelet count','34,000/mm³'],['Creatinine','1.4 mg/dL'],['Uric acid','4.2 mg/dL'],['Tacrolimus trough','8 ng/mL (target)']],
 ask:'Which enzyme inhibition explains the toxicity?',
 c:[
  ['Xanthine oxidase, which normally inactivates 6-mercaptopurine', 'Correct. Azathioprine is converted to 6-mercaptopurine, which is inactivated by xanthine oxidase (and TPMT). Allopurinol and febuxostat block xanthine oxidase, raising 6-MP levels and causing marrow suppression; the dose must be cut by about 75% or the combination avoided.'],
  ['Calcineurin, inhibited by tacrolimus at high levels', 'Tacrolimus levels are in range, and it does not cause marrow failure.'],
  ['Dihydrofolate reductase', 'Methotrexate and trimethoprim inhibit this enzyme.'],
  ['Thiopurine methyltransferase, inhibited by allopurinol', 'Allopurinol does not inhibit TPMT, although inherited low TPMT also causes toxicity.'],
  ['Hypoxanthine-guanine phosphoribosyltransferase', 'HGPRT activates 6-MP; allopurinol does not inhibit it.'],
  ['Inosine monophosphate dehydrogenase', 'Mycophenolate inhibits this enzyme.'],
  ['Ribonucleotide reductase', 'Hydroxyurea inhibits this enzyme.']
 ], a:0,
 k:'Azathioprine → 6-mercaptopurine (purine analog that inhibits de novo purine synthesis). It is inactivated by xanthine oxidase and TPMT, so allopurinol or febuxostat, or TPMT deficiency, cause severe marrow suppression.'
},
{
 id:'bc28', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 9-month-old boy is brought to the clinic because of poor growth and pallor. He was born at term and is breastfed with some solid foods. His weight has fallen from the 50th to the 5th percentile. He is pale and has mild developmental delay. There is no hepatomegaly. Blood smear shows large red cells and hypersegmented neutrophils. Treatment with vitamin B12 and folic acid produces no improvement after 1 month. Urine shows large amounts of crystals that are identified as orotic acid. Blood ammonia is normal, and blood urea nitrogen is normal. The infant is treated with oral uridine, and his anemia improves within weeks and his growth begins to recover.',
 labs:[['Hemoglobin','7.6 g/dL'],['Mean corpuscular volume','112 fL'],['Reticulocyte count','0.4%'],['Vitamin B12','Normal'],['Folate','Normal'],['Ammonia','28 µmol/L (normal)'],['Urine orotic acid','Markedly elevated']],
 ask:'Deficiency of which enzyme activity best explains these findings?',
 c:[
  ['Adenosine deaminase', 'This causes SCID.'],
  ['UMP synthase (orotate phosphoribosyltransferase and orotidine decarboxylase)', 'Correct. Hereditary orotic aciduria blocks conversion of orotic acid to UMP in pyrimidine synthesis, causing megaloblastic anemia that does not respond to B12 or folate, with normal ammonia. Uridine bypasses the block.'],
  ['Hypoxanthine-guanine phosphoribosyltransferase', 'This causes Lesch-Nyhan syndrome.'],
  ['Dihydrofolate reductase', 'This would respond to folinic acid and does not cause orotic aciduria.'],
  ['Ornithine transcarbamylase', 'OTC deficiency causes orotic aciduria with hyperammonemia and no megaloblastic anemia.'],
  ['Carbamoyl phosphate synthetase I', 'This causes hyperammonemia without orotic aciduria.'],
  ['Methionine synthase', 'This needs B12 and would respond to it.']
 ], a:1,
 k:'Orotic aciduria: UMP synthase defect in pyrimidine synthesis; megaloblastic anemia unresponsive to B12/folate, normal ammonia; treat with uridine. OTC deficiency also raises orotic acid but with hyperammonemia.'
},
{
 id:'bs26', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Researchers perform a meta-analysis of published randomized trials comparing a new antidepressant with placebo. They searched only articles published in English in major journals and did not include unpublished trials from drug company registries. They plot each trial\'s effect size against its precision (the inverse of its standard error). Large trials cluster near a modest effect, but among smaller trials there are many showing large benefits and almost none showing no benefit or harm, so the plot is lopsided. A later analysis that includes registry data from the regulatory agency finds 12 unpublished small trials, most showing no effect, and the pooled effect falls by 40%.',
 ex:[{t:'line',title:'Funnel plot of trial results (each dot is a trial)',x:{label:'Effect size (standardized mean difference)',min:-0.4,max:1.2,step:0.2},y:{label:'Precision (1/SE)',min:0,max:20,step:5},series:[{name:'Published trials',pts:[[0.3,18],[0.32,16],[0.28,15],[0.35,12],[0.4,10],[0.5,8],[0.6,6],[0.75,5],[0.9,4],[1,3],[1.1,2.5]],dots:true}]}],
 ask:'Which bias best explains the shape of the plot?',
 c:[
  ['Publication bias', 'Correct. Small studies with null or negative results are less likely to be published, so the funnel plot is asymmetric, with a missing corner of small negative studies. Searching trial registries and unpublished data reduces it.'],
  ['Regression to the mean', 'This would affect individual trial results, not the pattern of which trials are published.'],
  ['Recall bias', 'This applies to case-control studies.'],
  ['Lead-time bias', 'This applies to screening and survival.'],
  ['Confounding by indication', 'This affects observational studies of treatment.'],
  ['Selection bias within each trial', 'Randomization addresses selection within trials; the problem is which trials are seen.'],
  ['Measurement bias', 'This affects how outcomes are measured within a study.']
 ], a:0,
 k:'Publication bias: positive studies are more likely to be published; detected by an asymmetric funnel plot (missing small negative trials). Reduce it by trial registration and searching unpublished data.'
},
{
 id:'bs27', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A researcher at a tertiary care hospital wants to know whether chronic obstructive pulmonary disease (COPD) is associated with osteoporotic fractures. She reviews records of all inpatients admitted over 2 years and compares the proportion with hip or vertebral fractures among patients with COPD and those without COPD. She finds a strong association (odds ratio 3.4). A colleague points out that patients with two separate conditions are more likely to be admitted to the hospital than patients with only one, because each condition independently increases the chance of admission. A community-based study of 20,000 adults in the same region later finds a much weaker association (odds ratio 1.3).',
 ex:[{t:'bar',title:'Association between COPD and fractures in two settings',cats:['Hospital inpatients','Community sample'],series:[{name:'Odds ratio',vals:[3.4,1.3]}],y:{label:'Odds ratio',min:0,max:4,step:1}}],
 ask:'Which bias most likely explains the stronger association in the hospital study?',
 c:[
  ['Recall bias', 'Data came from records, not memory.'],
  ['Attrition bias', 'There was no follow-up.'],
  ['Berkson bias, a selection bias that arises when hospitalized patients are used as the study population', 'Correct. Because each condition independently raises the chance of hospitalization, sampling only inpatients creates or distorts an association between them.'],
  ['Lead-time bias', 'This applies to screening.'],
  ['Hawthorne effect', 'Patients were not observed for behavior change.'],
  ['Observer bias', 'Fractures were recorded in charts by clinicians unaware of the study.'],
  ['Healthy worker effect', 'This applies to occupational cohorts compared with the general population.']
 ], a:2,
 k:'Berkson bias: selection bias from using hospitalized patients as cases or controls, which distorts associations between conditions that each lead to admission.'
},
{
 id:'bs28', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'An occupational health researcher studies workers at a chemical plant that makes solvents. He compares death rates of 4,800 current and former plant workers over 20 years with death rates in the general population of the same region, adjusted for age and sex. The standardized mortality ratio for all causes is 0.78, meaning workers died at a lower rate than the general population. The plant\'s management says the results show that working at the plant is good for health. A union representative notes that people with serious illnesses or disabilities are less likely to be hired for, or to stay in, physically demanding factory jobs. Within the cohort, workers with the highest solvent exposure have a 2-fold higher rate of liver cancer than workers with the lowest exposure.',
 labs:[['All-cause standardized mortality ratio','0.78 (95% CI 0.71–0.86)'],['Liver cancer, high vs low exposure','Rate ratio 2.1 (95% CI 1.3–3.4)']],
 ask:'Which bias best explains the low overall standardized mortality ratio?',
 c:[
  ['Publication bias', 'This involves which studies are published.'],
  ['Lead-time bias', 'This applies to screening.'],
  ['Recall bias', 'Deaths came from records.'],
  ['Berkson bias', 'This applies to hospital-based samples.'],
  ['Hawthorne effect', 'This applies when people change behavior because they are observed.'],
  ['Confounding by smoking only', 'Smoking may differ, but it does not explain why workers are healthier overall.'],
  ['Healthy worker effect', 'Correct. Employed people are healthier than the general population, which includes people too ill to work, so comparisons with the general population underestimate occupational risk. Internal comparisons (high vs low exposure) reduce this bias.']
 ], a:6,
 k:'Healthy worker effect: workers are healthier than the general population, so occupational cohorts compared with the general population show falsely low disease rates. Use internal comparison groups.'
},
{
 id:'bs29', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators want to know whether taking acetaminophen during pregnancy is associated with childhood asthma. They identify 400 children aged 6 years with physician-diagnosed asthma and 800 children of the same age without asthma from the same pediatric practices. Trained interviewers ask each child\'s mother how often she took acetaminophen during her pregnancy, more than 6 years earlier. Mothers of children with asthma report regular use more often than mothers of children without asthma (odds ratio 1.9). A reviewer notes that mothers of sick children have often thought hard about what might have caused their child\'s illness, while mothers of healthy children have had little reason to think back. In a later study using pharmacy dispensing records collected during pregnancy, the odds ratio is 1.1 (95% CI 0.9–1.3).',
 ask:'Which bias most likely explains the difference between the two studies?',
 c:[
  ['Selection bias from choosing controls in the same practices', 'Same-source controls usually reduce selection bias.'],
  ['Hawthorne effect', 'This is a change in behavior from being observed.'],
  ['Observer bias from interviewers measuring asthma', 'Asthma was diagnosed by physicians before the study.'],
  ['Lead-time bias', 'This applies to screening programs.'],
  ['Recall bias', 'Correct. In case-control studies that rely on memory, people with the outcome (or their parents) tend to recall exposures more completely, inflating the association. Records collected before the outcome avoid this.'],
  ['Length-time bias', 'This applies to screening programs.'],
  ['Healthy worker effect', 'This applies to occupational cohorts.']
 ], a:4,
 k:'Recall bias: in case-control studies, cases recall past exposures differently from controls. Reduce it with records collected before the outcome or blinded, structured interviews.'
},
{
 id:'bs30', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'In a trial of a new physical therapy program for knee osteoarthritis, 200 patients are randomly assigned to the new program or to standard exercises. The primary outcome is the range of motion of the knee measured with a goniometer by a physical therapist at 12 weeks, and the secondary outcome is a patient-reported pain score. The physical therapists who measure range of motion are the same therapists who deliver the new program and are enthusiastic about it. Measurements in the new-program group are on average 12 degrees better. An independent repeat measurement by a therapist unaware of the group assignment, done on a random sample of 40 patients, shows only a 3-degree difference between groups.',
 ex:[{t:'bar',title:'Improvement in knee range of motion at 12 weeks',cats:['Measured by treating therapists','Measured by blinded therapist'],series:[{name:'New program',vals:[22,13]},{name:'Standard exercises',vals:[10,10]}],y:{label:'Degrees gained',min:0,max:25,step:5}}],
 ask:'Which type of bias most likely explains the difference between the measurements?',
 c:[
  ['Selection bias', 'Patients were randomized.'],
  ['Attrition bias', 'No loss to follow-up is described.'],
  ['Recall bias', 'Outcomes were measured, not recalled.'],
  ['Hawthorne effect', 'Both groups were equally observed.'],
  ['Lead-time bias', 'This applies to screening.'],
  ['Observer bias', 'Correct. When assessors know the group assignment and expect a result, their measurements (especially those that involve judgment) can be skewed. Blinded outcome assessors prevent it.'],
  ['Confounding', 'Randomization balanced confounders.']
 ], a:5,
 k:'Observer (assessor) bias occurs when the person measuring an outcome knows the exposure or treatment. Prevent it by blinding outcome assessors and using objective measures.'
},
{
 id:'bs31', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital quality team wants to improve hand hygiene among clinicians. For 2 weeks, trained observers stand openly in hallways of three medical wards with clipboards and record whether clinicians clean their hands before and after patient contact. Compliance is recorded at 88%. At the same time, electronic counters on alcohol gel dispensers, which staff are not aware of, show that the amount of gel used during the observation weeks was about twice the amount used in the 2 weeks before and after. The team had planned to report that no improvement program was needed because compliance was already high.',
 ex:[{t:'line',title:'Alcohol gel dispenser use on the three wards',x:{label:'Week',min:1,max:6,step:1},y:{label:'Dispenser activations per patient-day',min:0,max:30,step:5},series:[{name:'Gel use',pts:[[1,11],[2,12],[3,24],[4,23],[5,12],[6,11]],dots:true}],marks:[{x:3,y:26,label:'Observers present'},{x:4,y:25,label:''}]}],
 ask:'Which effect best explains why the observed compliance overestimates usual behavior?',
 c:[
  ['Pygmalion effect', 'This is the effect of others\' expectations on performance.'],
  ['Placebo effect', 'This is a response to an inactive treatment.'],
  ['Recall bias', 'Behavior was observed directly.'],
  ['Hawthorne effect', 'Correct. People change their behavior when they know they are being watched. Covert or electronic monitoring gives a more accurate picture of usual practice.'],
  ['Healthy worker effect', 'This applies to occupational mortality studies.'],
  ['Observer bias', 'This concerns the measurer\'s expectations distorting measurement; here the behavior itself changed.'],
  ['Regression to the mean', 'Use rose only while observers were present, then fell back.']
 ], a:3,
 k:'Hawthorne effect: participants change behavior because they know they are being studied. It inflates measured performance in observational quality studies.'
},
{
 id:'bs32', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A health system introduces annual low-dose CT screening for lung cancer in long-time smokers. After 5 years, the analysts compare cancers found by screening with cancers diagnosed because of symptoms in people who were not screened. Screen-detected tumors are smaller, more often stage I and have better 5-year survival. Pathology review shows that many screen-detected tumors are slow-growing adenocarcinomas, while cancers diagnosed between screens or from symptoms are more often fast-growing small cell carcinomas. The analysts are asked whether the better survival proves that screening saves lives. A biostatistician explains that a screening test given at intervals is more likely to catch tumors that spend a long time in the detectable but symptom-free phase.',
 ex:[{t:'bar',title:'Five-year survival by how the cancer was found',cats:['Found by screening','Found by symptoms'],series:[{name:'Five-year survival (%)',vals:[68,22]}],y:{label:'Percent',min:0,max:80,step:20}}],
 ask:'Which bias does the biostatistician describe?',
 c:[
  ['Lead-time bias', 'Lead-time bias is earlier diagnosis that lengthens survival time measured from diagnosis without delaying death. It differs from preferential detection of slow tumors.'],
  ['Length-time bias', 'Correct. Periodic screening preferentially finds slow-growing, less aggressive tumors with long preclinical phases, making screen-detected cancers look more favorable even if screening changes nothing. Randomized trials using mortality as the outcome avoid it.'],
  ['Recall bias', 'Data come from records.'],
  ['Hawthorne effect', 'Behavior change from observation is not involved.'],
  ['Overdiagnosis is impossible with screening', 'Overdiagnosis (finding cancers that would never cause harm) is a related problem, not impossible.'],
  ['Selection bias from volunteers being healthier', 'Volunteer bias is possible, but the described mechanism is tumor growth rate.'],
  ['Berkson bias', 'This applies to hospital-based samples.']
 ], a:1,
 k:'Length-time bias: interval screening finds slower-growing disease, inflating survival of screen-detected cases. Lead-time bias: earlier detection lengthens survival from diagnosis without delaying death. Mortality in randomized trials avoids both.'
},
{
 id:'cv36', s:'Cardiovascular', d:'Physiology',
 q:'A 46-year-old man comes to the clinic because of fatigue and shortness of breath with exertion for 1 year. He has a pounding sensation in his chest when lying on his left side. He has a bicuspid aortic valve found on an echocardiogram 10 years ago, which he has not followed up. He has no chest pain or syncope. Pulse is 84/min and blood pressure is 168/48 mm Hg. His head bobs slightly with each heartbeat. The carotid pulse rises and collapses quickly, and the nail beds show visible pulsation with gentle pressure. The point of maximal impulse is displaced to the sixth intercostal space in the anterior axillary line. A high-pitched, blowing, early diastolic decrescendo murmur is heard at the left sternal border, louder when he leans forward and exhales. Echocardiography shows severe regurgitation through a bicuspid aortic valve, a dilated left ventricle with an end-diastolic volume of 260 mL and an ejection fraction of 55%.',
 ex:[{t:'line',title:'Left ventricular pressure-volume loops',x:{label:'Volume (mL)',min:40,max:280,step:40},y:{label:'Pressure (mm Hg)',min:0,max:180,step:30},series:[{name:'Normal',pts:[[130,8],[130,80],[120,118],[65,105],[55,80],[55,6],[130,8]]},{name:'This patient',pts:[[260,22],[245,52],[230,170],[150,150],[120,60],[110,30],[180,15],[260,22]],dash:true}]}],
 labs:[['BNP','210 pg/mL'],['Hemoglobin','14.8 g/dL'],['TSH','1.6 µU/mL']],
 ask:'Which feature of his pressure-volume loop is most characteristic of his valve disease?',
 c:[
  ['No true isovolumetric relaxation and a very large end-diastolic volume with a large stroke volume', 'Correct. In aortic regurgitation blood flows back into the ventricle as soon as pressure falls below aortic pressure, so there is no true isovolumetric relaxation. Chronic volume overload causes eccentric hypertrophy and a wide loop with high stroke volume and wide pulse pressure.'],
  ['A loop with a steeply rising diastolic filling curve and normal volumes', 'This reflects reduced compliance, as in hypertrophic cardiomyopathy.'],
  ['A loop shifted left with a steeper end-systolic line', 'This shows increased contractility.'],
  ['A small loop with a low end-diastolic volume', 'This occurs with mitral stenosis or reduced filling.'],
  ['A normal loop, because ejection fraction is normal', 'Ejection fraction can stay normal early despite severe volume overload.'],
  ['A tall, narrow loop with high systolic pressure and small stroke volume', 'This occurs in aortic stenosis.'],
  ['No true isovolumetric contraction and a low peak systolic pressure', 'This occurs in mitral regurgitation.']
 ], a:0,
 k:'Aortic regurgitation: early diastolic decrescendo murmur, wide pulse pressure, bounding pulses; no isovolumetric relaxation, large EDV and stroke volume, eccentric hypertrophy. Causes: bicuspid valve, aortic root dilation, endocarditis, rheumatic disease.'
},
{
 id:'cv37', s:'Cardiovascular', d:'Pathology',
 q:'A 67-year-old woman is brought to the emergency department because of crushing chest pain and shortness of breath that began 2 hours ago, shortly after she learned that her son had died in a car crash. She has hypertension and takes amlodipine. She has never had chest pain before. She does not smoke. Pulse is 108/min, blood pressure is 98/64 mm Hg and oxygen saturation is 93% on room air. There are crackles at both lung bases. An ECG shows ST elevation in leads V2–V5. Emergency coronary angiography shows no significant coronary artery stenosis or thrombus. Left ventriculography shows akinesis of the apex and mid-ventricle with vigorous contraction of the base, giving the ventricle a shape like a narrow-necked pot. Six weeks later, echocardiography shows normal wall motion and ejection fraction.',
 ex:[{t:'ecg',rhythm:'stemi',rate:108,lead:'V3'}],
 labs:[['Troponin I','2.6 ng/mL (mildly elevated)'],['BNP','1,100 pg/mL'],['Potassium','4.0 mEq/L'],['TSH','1.4 µU/mL'],['Urine metanephrines','Normal']],
 ask:'Which mechanism is thought to cause this condition?',
 c:[
  ['Viral infection of myocytes', 'Viral myocarditis follows an infection and has diffuse or patchy dysfunction.'],
  ['Spasm of a single epicardial coronary artery', 'Spasm affects one territory; here the pattern extends beyond one artery.'],
  ['Infiltration of the myocardium by amyloid', 'Amyloid causes restrictive disease and does not resolve.'],
  ['Autoimmune pericarditis', 'Pericarditis causes diffuse ST elevation and PR depression without wall motion changes.'],
  ['A surge of catecholamines that stuns the apical myocardium, which has a higher density of β-adrenergic receptors', 'Correct. Takotsubo (stress) cardiomyopathy follows emotional or physical stress, mostly in postmenopausal women; catecholamine excess and microvascular dysfunction cause transient apical ballooning that resolves over weeks.'],
  ['Rupture of an atherosclerotic plaque with thrombosis', 'Angiography shows no plaque rupture or thrombus.'],
  ['Sarcomere protein mutation', 'This causes hypertrophic cardiomyopathy.']
 ], a:4,
 k:'Takotsubo cardiomyopathy: postmenopausal women after acute stress; chest pain, ST elevation, modest troponin, apical ballooning, nonobstructed coronaries; catecholamine-mediated and usually resolves in weeks.'
},
{
 id:'cv38', s:'Cardiovascular', d:'Genetics',
 q:'A 6-year-old girl is brought to the emergency department after she fainted while swimming. She recovered within a minute. She had one previous episode of fainting after being startled by a fire alarm. She has been deaf since birth. Her parents are first cousins and have normal hearing, and they have no history of fainting. A cousin died suddenly at age 10. Vital signs and examination are normal apart from profound bilateral hearing loss. An ECG shows sinus rhythm with a corrected QT interval of 560 ms. Genetic testing shows that she has two loss-of-function variants, one inherited from each parent, in a gene that encodes a subunit of a potassium channel responsible for the slow delayed rectifier current (IKs). Her parents each carry one variant and have QTc intervals of 460 ms.',
 ex:[{t:'ecg',rhythm:'longqt',rate:84,lead:'II'}],
 labs:[['Potassium','4.2 mEq/L'],['Magnesium','2.1 mg/dL'],['Calcium','9.6 mg/dL'],['Glucose','92 mg/dL'],['TSH','2.0 µU/mL']],
 ask:'Which explains why this channel defect also causes deafness?',
 c:[
  ['The variant affects a sodium channel in the cochlear nerve', 'KCNQ1 encodes a potassium channel subunit.'],
  ['The same potassium channel secretes potassium into the endolymph of the inner ear, which is needed for hair cell function', 'Correct. Jervell and Lange-Nielsen syndrome (autosomal recessive KCNQ1 or KCNE1) causes long QT plus congenital sensorineural deafness because IKs channels in the stria vascularis maintain endolymph K+. Romano-Ward syndrome (autosomal dominant) has no deafness.'],
  ['Hypoxic brain injury from repeated arrhythmias damages the auditory cortex', 'The deafness is congenital and inner-ear in origin.'],
  ['Mitochondrial DNA variants cause both findings', 'The inheritance here is autosomal recessive.'],
  ['QT-prolonging drugs given to treat her damaged the cochlea', 'She has had no treatment.'],
  ['Calcium channel defects impair sound transmission in the middle ear', 'The defect is in an inner-ear potassium channel.'],
  ['The variant causes structural malformation of the ossicles', 'Hearing loss is sensorineural.']
 ], a:1,
 k:'Congenital long QT: Romano-Ward (autosomal dominant, no deafness) and Jervell and Lange-Nielsen (autosomal recessive, sensorineural deafness, IKs channel KCNQ1/KCNE1). Triggers include exercise, swimming and startle; risk of torsades and sudden death; treat with β-blockers.'
},
{
 id:'cv39', s:'Cardiovascular', d:'Physiology',
 q:'A physiology class reviews four patients with leg edema. Patient 1 has heart failure with high central venous pressure. Patient 2 has nephrotic syndrome with a serum albumin of 1.8 g/dL. Patient 3 had a radical mastectomy with axillary node dissection and now has swelling of the arm on that side; the fluid is high in protein and the skin has thickened. Patient 4 has a bee sting with local swelling. The instructor writes the equation for fluid movement across capillary walls and asks the students to identify which force has changed in each case. For patient 2, the students note that the oncotic pressure gradient across the capillary has fallen, though some argue that the interstitial oncotic pressure also falls and partly compensates.',
 ex:[{t:'table',title:'Starling forces in a normal systemic capillary',head:['Force','Arterial end','Venous end'],rows:[['Capillary hydrostatic pressure (Pc)','35 mm Hg','15 mm Hg'],['Interstitial hydrostatic pressure (Pi)','−2 mm Hg','−2 mm Hg'],['Capillary oncotic pressure (πc)','25 mm Hg','25 mm Hg'],['Interstitial oncotic pressure (πi)','3 mm Hg','3 mm Hg']]}],
 ask:'Which change best explains the edema in patient 3?',
 c:[
  ['Decreased capillary hydrostatic pressure', 'This would reduce filtration.'],
  ['Increased capillary hydrostatic pressure', 'This explains edema in patient 1 (heart failure).'],
  ['Impaired lymphatic drainage, so filtered fluid and protein accumulate and raise interstitial oncotic pressure', 'Correct. Lymphedema after node dissection removes the route that returns filtered fluid and protein, causing protein-rich, nonpitting edema with skin thickening.'],
  ['Increased capillary oncotic pressure', 'This would pull fluid into capillaries.'],
  ['Decreased capillary oncotic pressure', 'This explains edema in patient 2 (low albumin).'],
  ['Increased capillary permeability', 'This explains patient 4 (histamine-mediated).'],
  ['Increased interstitial hydrostatic pressure', 'This opposes filtration and limits edema.']
 ], a:2,
 k:'Net filtration = Kf[(Pc − Pi) − σ(πc − πi)]. Edema causes: ↑Pc (heart failure, venous obstruction), ↓πc (nephrotic syndrome, liver failure, malnutrition), ↑permeability (inflammation, burns, sepsis), lymphatic obstruction (protein-rich lymphedema).'
},
{
 id:'cv40', s:'Cardiovascular', d:'Pathology',
 q:'A 31-year-old woman comes to the clinic because of shortness of breath, orthopnea and leg swelling 5 weeks after the vaginal delivery of her second child. Her pregnancy was complicated by preeclampsia at 36 weeks. She has no history of heart disease and her previous pregnancy was normal. She does not smoke, drink alcohol or use drugs. She is breastfeeding. Pulse is 112/min, blood pressure is 106/70 mm Hg, respirations are 24/min and oxygen saturation is 92% on room air. Jugular venous pressure is elevated. There are crackles at both lung bases, an S3 gallop and pitting edema of both legs. Chest x-ray shows cardiomegaly and pulmonary vascular congestion. Echocardiography shows a dilated left ventricle with global hypokinesis and an ejection fraction of 28%. Coronary CT angiography is normal. Thyroid function and viral studies are normal.',
 labs:[['BNP','1,640 pg/mL'],['Troponin I','0.08 ng/mL'],['Hemoglobin','11.2 g/dL'],['TSH','1.9 µU/mL'],['Creatinine','0.8 mg/dL'],['D-dimer','1.2 µg/mL']],
 ask:'Which statement about this condition is most accurate?',
 c:[
  ['It is caused by amniotic fluid embolism', 'Amniotic fluid embolism occurs during labor with sudden collapse and DIC.'],
  ['It is a hypertrophic cardiomyopathy unmasked by pregnancy', 'The ventricle is dilated with a low ejection fraction.'],
  ['It results from coronary artery dissection', 'Coronary CT is normal.'],
  ['It is a restrictive cardiomyopathy that does not improve', 'It is dilated and often improves.'],
  ['It is caused by thyrotoxicosis after delivery', 'Thyroid function is normal.'],
  ['ACE inhibitors are safe during a future pregnancy', 'ACE inhibitors are teratogenic; they are used after delivery but stopped before pregnancy.'],
  ['It is a dilated cardiomyopathy of late pregnancy or the first months after delivery; many patients recover, but later pregnancies carry a high risk of relapse', 'Correct. Peripartum cardiomyopathy presents from the last month of pregnancy to 5 months after delivery with systolic heart failure; risk factors include preeclampsia, older age, multiple gestation and African ancestry. A cleaved prolactin fragment may damage vessels; bromocriptine is sometimes used.']
 ], a:6,
 k:'Peripartum cardiomyopathy: new systolic heart failure from the last month of pregnancy to 5 months postpartum without another cause; risk factors include preeclampsia, multiple gestation, older age; many recover, but recurrence risk in later pregnancy is high.'
},
{
 id:'cv41', s:'Cardiovascular', d:'Pharmacology',
 q:'A 78-year-old woman with heart failure with reduced ejection fraction and atrial fibrillation is brought to the clinic because of nausea, poor appetite, confusion and seeing yellow halos around lights for 1 week. She takes digoxin, furosemide, metoprolol, apixaban and lisinopril. Two weeks ago she was started on amiodarone for rhythm control. She has lost her appetite and has been eating little. Pulse is 48/min and irregular, and blood pressure is 112/68 mm Hg. An ECG shows atrial tachycardia with block and frequent premature ventricular beats with scooped ST segments. The physician explains how her heart drug works at the level of the myocyte and why her recent changes may have caused toxicity.',
 labs:[['Digoxin level','3.4 ng/mL (therapeutic 0.5–0.9)'],['Potassium','3.1 mEq/L'],['Magnesium','1.5 mg/dL'],['Creatinine','1.6 mg/dL (baseline 1.1)'],['Sodium','134 mEq/L']],
 ask:'Which mechanism explains how digoxin increases contractility?',
 c:[
  ['It inhibits phosphodiesterase-3', 'This is milrinone.'],
  ['It blocks L-type calcium channels', 'This is the action of verapamil and diltiazem, which reduce contractility.'],
  ['It sensitizes troponin C to calcium', 'This describes levosimendan.'],
  ['It inhibits the Na+/K+-ATPase, raising intracellular sodium, which slows Na+/Ca2+ exchange so more calcium is stored in the sarcoplasmic reticulum', 'Correct. Higher intracellular Ca2+ increases contraction. Digoxin also increases vagal tone, slowing AV conduction. Hypokalemia increases digoxin binding (both compete at the pump), and amiodarone and kidney decline raise its levels.'],
  ['It activates the Na+/K+-ATPase to lower intracellular sodium', 'Digoxin inhibits the pump.'],
  ['It stimulates β1-adrenergic receptors to raise cAMP', 'This is dobutamine.'],
  ['It opens ATP-sensitive potassium channels', 'This does not describe digoxin.']
 ], a:3,
 k:'Digoxin inhibits Na+/K+-ATPase → ↑Na+ in → less Ca2+ out through NCX → ↑contractility; also vagal AV nodal slowing. Toxicity: GI upset, yellow vision, arrhythmias (atrial tachycardia with block, bidirectional VT); worsened by hypokalemia, kidney failure, amiodarone, verapamil, quinidine. Treat with digoxin Fab.'
},
{
 id:'cv42', s:'Cardiovascular', d:'Anatomy',
 q:'A 57-year-old man is brought to the emergency department 1 hour after the onset of severe substernal chest pressure radiating to his left arm while shoveling snow. He has type 2 diabetes, hyperlipidemia and a 30-pack-year smoking history. Pulse is 102/min, blood pressure is 128/80 mm Hg and oxygen saturation is 95%. He is diaphoretic. The lungs are clear. An ECG shows ST elevation in leads V1 through V4 with reciprocal ST depression in II, III and aVF. He receives aspirin, heparin and ticagrelor and is taken for coronary angiography. Two days later, echocardiography shows akinesis of the anterior wall, the apex and the anterior two-thirds of the interventricular septum.',
 ex:[{t:'ecg',rhythm:'stemi',rate:102,lead:'V2'}],
 labs:[['Troponin I','28 ng/mL'],['Glucose','214 mg/dL'],['LDL cholesterol','162 mg/dL'],['Creatinine','1.0 mg/dL'],['Potassium','4.3 mEq/L']],
 ask:'Occlusion of which artery best explains these findings?',
 c:[
  ['Acute marginal artery', 'This supplies the right ventricular free wall.'],
  ['Posterior descending artery', 'The PDA supplies the inferior wall and posterior third of the septum.'],
  ['Sinoatrial nodal artery', 'Its occlusion affects the SA node, not the anterior wall.'],
  ['Left circumflex artery', 'Circumflex occlusion affects the lateral wall (I, aVL, V5–V6).'],
  ['Obtuse marginal artery', 'This is a circumflex branch supplying the lateral wall.'],
  ['Left anterior descending artery', 'Correct. The LAD supplies the anterior wall, apex and anterior two-thirds of the septum (ST elevation in V1–V4). LAD infarcts risk septal rupture, apical aneurysm and thrombus, and heart failure.'],
  ['Right coronary artery', 'RCA occlusion causes inferior ST elevation (II, III, aVF).']
 ], a:5,
 k:'ECG localization: V1–V4 anterior/septal (LAD), II-III-aVF inferior (RCA usually), I-aVL-V5-V6 lateral (circumflex or diagonal), ST depression V1–V3 with tall R posterior. LAD supplies anterior wall, apex and anterior 2/3 of the septum.'
},
{
 id:'cv43', s:'Cardiovascular', d:'Physiology',
 q:'A healthy 24-year-old medical student volunteers for a tilt-table study. While lying flat, his pulse is 64/min and blood pressure is 118/72 mm Hg. When the table is tilted to 70 degrees head-up, about 600 mL of blood pools in the veins of his legs and abdomen. Within seconds his blood pressure falls slightly, then recovers to 116/80 mm Hg, and his pulse rises to 82/min. Calf circumference increases. Plasma norepinephrine rises over the next minutes. In a second session, he is given a drug that blocks autonomic ganglia before tilting; this time his blood pressure falls to 72/40 mm Hg with no rise in heart rate, and he becomes lightheaded, so the table is lowered.',
 ex:[{t:'line',title:'Response to head-up tilt',x:{label:'Seconds after tilt',min:0,max:60,step:10},y:{label:'Value',min:40,max:130,step:15},series:[{name:'Systolic pressure, normal session',pts:[[0,118],[5,104],[15,114],[30,116],[60,116]]},{name:'Pulse, normal session',pts:[[0,64],[5,70],[15,80],[30,82],[60,82]],dash:true},{name:'Systolic pressure, ganglion blocker',pts:[[0,110],[5,92],[15,80],[30,74],[60,72]]}]}],
 labs:[['Plasma norepinephrine, supine','220 pg/mL'],['Plasma norepinephrine, after 5 min of tilt','480 pg/mL']],
 ask:'Which sequence best describes the normal reflex response?',
 c:[
  ['Immediate renin release as the main response within seconds', 'The renin-angiotensin system acts over minutes to hours; the baroreceptor reflex acts within seconds.'],
  ['Cushing reflex', 'This responds to raised intracranial pressure with hypertension and bradycardia.'],
  ['Direct activation of the SA node by stretch of the right atrium', 'The Bainbridge reflex responds to increased, not reduced, atrial filling.'],
  ['Lower stretch of carotid sinus baroreceptors → fewer impulses on the glossopharyngeal nerve → less vagal and more sympathetic outflow → higher heart rate, contractility and vascular resistance', 'Correct. Reduced baroreceptor firing on CN IX (carotid) and CN X (aortic arch) reduces activity of the nucleus tractus solitarius, increasing sympathetic and reducing parasympathetic outflow.'],
  ['Release of atrial natriuretic peptide → vasoconstriction', 'Reduced venous return lowers ANP, which is a vasodilator.'],
  ['Higher stretch of baroreceptors → more vagal outflow → lower heart rate', 'This is the response to a rise in blood pressure.'],
  ['Stimulation of peripheral chemoreceptors by low oxygen → hyperventilation', 'Oxygen does not change with tilt.']
 ], a:3,
 k:'Baroreceptor reflex: carotid sinus (CN IX) and aortic arch (CN X) sense stretch. Standing → ↓stretch → ↓firing → ↑sympathetic, ↓vagal → ↑HR, contractility and SVR. Autonomic failure causes orthostatic hypotension without a heart rate rise.'
},
{
 id:'cv44', s:'Cardiovascular', d:'Pathology',
 q:'A 72-year-old man had a large anterior myocardial infarction. He did not seek care until 3 days after the onset of chest pain and was treated medically. He was improving, but 12 days after the onset of pain he died suddenly at home. At autopsy, the anterior wall of the left ventricle is thin and soft. Microscopic examination of the infarcted area shows abundant new small blood vessels, plump fibroblasts beginning to lay down loose collagen, and macrophages containing debris and hemosiderin. No neutrophils remain, and there is not yet dense scar tissue. A small rupture is not found, but there is a fresh thrombus in a dilated portion of the left ventricle. The pathologist uses the findings to estimate the age of the infarct.',
 labs:[['Troponin at day 3','Peak 42 ng/mL'],['Creatinine','1.2 mg/dL'],['INR','1.0 (no anticoagulant)']],
 ask:'The microscopic findings are most characteristic of which time after infarction?',
 c:[
  ['1–3 days: neutrophil infiltration', 'Neutrophils are gone.'],
  ['Years: calcified aneurysm', 'This is a late finding.'],
  ['4–24 hours: early coagulative necrosis with contraction bands', 'This lacks granulation tissue.'],
  ['2 months or more: dense gray-white scar', 'Collagen is still loose and immature.'],
  ['Under 4 hours: no visible change', 'Changes are clearly present.'],
  ['About 1–2 weeks: granulation tissue with new vessels and early collagen', 'Correct. Timeline: 0–4 h nothing visible; 4–24 h coagulative necrosis and wavy fibers; 1–3 days neutrophils; 3–7 days macrophages (highest rupture risk); 1–2 weeks granulation tissue; 2 weeks to 2 months dense collagen scar.'],
  ['3–7 days: macrophages clearing dead myocytes, with no new vessels', 'Granulation tissue has formed, so it is later than this.']
 ], a:5,
 k:'MI histology timeline: 4–24 h coagulative necrosis; 1–3 days neutrophils; 3–7 days macrophages (rupture risk); 1–2 weeks granulation tissue; over 2 weeks to 2 months collagen scar (aneurysm, mural thrombus later).'
},
{
 id:'cv45', s:'Cardiovascular', d:'Immunology',
 q:'A 66-year-old man comes to the clinic because of fatigue, fever, weight loss and joint aches for 2 months. He has had numbness and weakness of his right foot for 3 weeks and now drags his foot. He has also had some shortness of breath and coughed up blood once. He has no history of asthma or hepatitis. Temperature is 38.0°C and blood pressure is 158/94 mm Hg. There is palpable purpura on both legs. He has right foot drop and decreased sensation over the dorsum of the left hand. Chest CT shows patchy ground-glass opacities without nodules or cavities. Urinalysis shows red cell casts. Kidney biopsy shows necrotizing crescentic glomerulonephritis with few immune deposits. A sural nerve biopsy shows necrotizing inflammation of small vessels without granulomas.',
 labs:[['Creatinine','2.8 mg/dL'],['ESR','92 mm/h'],['Eosinophils','220/mm³'],['p-ANCA (anti-MPO)','Positive'],['c-ANCA (anti-PR3)','Negative'],['Hepatitis B surface antigen','Negative'],['C3 and C4','Normal'],['Anti-GBM antibodies','Negative']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['IgA vasculitis', 'IgA vasculitis shows IgA deposits and usually affects children.'],
  ['Microscopic polyangiitis', 'Correct. MPA is a pauci-immune small-vessel vasculitis with MPO-ANCA affecting kidney (crescentic GN), lung (hemorrhage) and nerves (mononeuritis multiplex), without granulomas or asthma.'],
  ['Eosinophilic granulomatosis with polyangiitis', 'EGPA has asthma and eosinophilia.'],
  ['Polyarteritis nodosa', 'PAN affects medium arteries, spares the lungs and glomeruli, and is ANCA negative; often linked to hepatitis B.'],
  ['Cryoglobulinemic vasculitis', 'This has immune deposits and low complement, usually with hepatitis C.'],
  ['Anti-GBM disease', 'Antibodies are negative, and it shows linear IgG.'],
  ['Granulomatosis with polyangiitis', 'GPA usually has PR3-ANCA, upper airway disease and granulomas with nodules or cavities.']
 ], a:1,
 k:'ANCA vasculitis (pauci-immune): GPA (PR3/c-ANCA, granulomas, sinus, lung nodules, kidney), MPA (MPO/p-ANCA, no granulomas, kidney, lung), EGPA (MPO, asthma, eosinophilia, neuropathy).'
},
{
 id:'cv46', s:'Cardiovascular', d:'Physiology',
 q:'A 28-year-old woman comes to the emergency department because of a sudden onset of rapid, regular palpitations that began 30 minutes ago while she was at rest. She has had similar episodes that stopped on their own. She has no medical history and takes no medications. She drinks coffee in the morning. Pulse is 186/min and regular, blood pressure is 112/70 mm Hg and oxygen saturation is 99%. She feels lightheaded but is alert. An ECG shows a narrow-complex regular tachycardia without visible P waves. After listening for a carotid bruit and hearing none, the physician applies firm massage to the right carotid sinus for 5 seconds while recording the ECG. The tachycardia stops abruptly and sinus rhythm returns at 78/min.',
 labs:[['Potassium','4.0 mEq/L'],['TSH','1.6 µU/mL'],['hCG','Negative'],['Troponin I','Under 0.01 ng/mL']],
 ask:'Which mechanism explains how carotid sinus massage stopped the tachycardia?',
 c:[
  ['Release of adenosine from the carotid body', 'The carotid body is a chemoreceptor, not an adenosine source.'],
  ['It suppresses ventricular automaticity directly', 'Vagal fibers mainly affect the SA and AV nodes.'],
  ['Increased firing from the stretched carotid sinus raises vagal output, which slows conduction and prolongs refractoriness in the AV node, breaking the reentry circuit', 'Correct. AV nodal reentrant tachycardia depends on the AV node; vagal maneuvers (carotid massage, Valsalva) or adenosine terminate it. Atrial flutter would only slow transiently, revealing flutter waves.'],
  ['Carotid massage increases conduction through an accessory pathway', 'Vagal tone does not speed accessory pathway conduction.'],
  ['Decreased baroreceptor firing increases sympathetic tone', 'Massage increases baroreceptor firing.'],
  ['Reduced cerebral blood flow causes a brief cardiac pause', 'The mechanism is reflex vagal activation, not reduced cerebral flow.'],
  ['Direct pressure on the vagus nerve blocks it', 'The reflex increases vagal output.']
 ], a:2,
 k:'Carotid sinus massage ↑baroreceptor firing → ↑vagal tone → slowed AV nodal conduction; it terminates AV node-dependent SVT (AVNRT, AVRT). Avoid with carotid bruits. Adenosine is the drug equivalent.'
},
{
 id:'cv47', s:'Cardiovascular', d:'Pathology',
 q:'A 71-year-old woman was admitted 5 days ago with a first transmural lateral myocardial infarction. She arrived 18 hours after the onset of pain and did not undergo reperfusion therapy. She has hypertension. She had been recovering on the ward, but she now suddenly develops chest pain, becomes unresponsive and has no palpable pulse, although the cardiac monitor continues to show a regular narrow-complex rhythm at 92/min. Before arrest her jugular veins were noted to be markedly distended. Resuscitation is unsuccessful. At autopsy, the pericardial sac contains 450 mL of clotted blood, and there is a slit-like tear through the softened, necrotic left ventricular lateral wall.',
 labs:[['Troponin I (day 1)','36 ng/mL'],['Hemoglobin (day 4)','12.4 g/dL'],['Platelet count','246,000/mm³']],
 ask:'Why is this complication most likely during this time period after infarction?',
 c:[
  ['A mural thrombus has embolized to the brain', 'Embolism would cause stroke, not hemopericardium.'],
  ['Neutrophils release enzymes that dissolve healthy myocardium within hours', 'Neutrophils peak at 1–3 days; the weakest wall comes with macrophage clearing.'],
  ['Dense scar has formed and is stiff and brittle', 'Scar forms weeks later and is strong.'],
  ['An autoimmune reaction against pericardial antigens causes inflammation', 'This describes Dressler syndrome, weeks after MI, causing pericarditis.'],
  ['Macrophages are removing dead myocytes before granulation tissue and collagen have formed, so the wall is at its weakest', 'Correct. Free wall rupture peaks 3–7 days after transmural MI (older women, first MI, hypertension, no reperfusion). It causes hemopericardium and tamponade with pulseless electrical activity.'],
  ['Reperfusion caused hemorrhage into the infarct', 'She did not receive reperfusion therapy.'],
  ['A ventricular arrhythmia ruptured the papillary muscle', 'Papillary rupture causes acute mitral regurgitation, not hemopericardium.']
 ], a:4,
 k:'Free wall rupture: 3–7 (up to 14) days after transmural MI, causing tamponade and PEA. Same window: papillary muscle rupture and septal rupture. Weeks later: ventricular aneurysm, Dressler pericarditis.'
},
{
 id:'en25', s:'Endocrine', d:'Pharmacology',
 q:'A 42-year-old woman with Graves disease has been treated with methimazole for 20 months. Each time the dose is lowered, her hyperthyroidism returns. She has no eye disease. She does not want surgery. She is not pregnant and does not plan pregnancy in the next year. She has no history of thyroid cancer and does not smoke. Her endocrinologist recommends a single oral dose of a drug that is concentrated in the thyroid. Before treatment, a pregnancy test is negative. She is told to stop methimazole a few days before the dose, to avoid close contact with small children for several days afterward, and that her thyroid function will be checked every 4–6 weeks. She asks what long-term effect she should expect.',
 labs:[['TSH','Under 0.01 µU/mL'],['Free T4','2.8 ng/dL'],['TSH receptor antibodies','Positive'],['hCG','Negative'],['24-hour radioiodine uptake','68% (high)']],
 ask:'Which outcome is most likely in the long term after this treatment?',
 c:[
  ['Permanent hypothyroidism requiring lifelong levothyroxine', 'Correct. Radioactive iodine (I-131) is taken up through the sodium-iodide symporter and destroys follicular cells with β radiation. Most patients become hypothyroid. It is contraindicated in pregnancy and breastfeeding and can worsen Graves eye disease.'],
  ['A high risk of thyroid cancer', 'Large studies show no clear increase in thyroid cancer.'],
  ['Lasting infertility', 'Fertility is not usually affected; pregnancy is delayed for 6 months after treatment.'],
  ['Agranulocytosis', 'This is a risk of thionamides.'],
  ['Return of normal thyroid function without further treatment in most patients', 'Hypothyroidism is the expected long-term result.'],
  ['Recurrent laryngeal nerve injury', 'This is a surgical risk.'],
  ['Permanent hypoparathyroidism', 'The parathyroids do not concentrate iodine; this is a risk of surgery.']
 ], a:0,
 k:'Graves treatment: thionamides, radioactive iodine (ablation, usual long-term hypothyroidism, avoid in pregnancy and active eye disease) or thyroidectomy (risks: hypoparathyroidism, recurrent laryngeal nerve injury). β-blockers treat symptoms.'
},
{
 id:'en26', s:'Endocrine', d:'Pathology',
 q:'An 81-year-old woman is brought to the emergency department in January from a poorly heated apartment because her daughter found her drowsy and confused. She has hypothyroidism but ran out of levothyroxine 4 months ago. She was recently treated for pneumonia. Temperature is 33.8°C (rectal), pulse is 46/min, respirations are 8/min and blood pressure is 88/54 mm Hg. She is lethargic and responds only to loud voice. Her face is puffy, and there is nonpitting swelling of the hands and around the eyes. Her skin is cool and dry, her hair is coarse, and her tongue is enlarged. Deep tendon reflexes have a slow relaxation phase. Chest x-ray shows an enlarged cardiac silhouette; echocardiography shows a pericardial effusion without tamponade.',
 labs:[['Sodium','122 mEq/L'],['Glucose','58 mg/dL'],['TSH','86 µU/mL'],['Free T4','0.1 ng/dL'],['Arterial pH','7.26'],['PaCO2','68 mm Hg'],['Creatine kinase','880 U/L'],['Cortisol','14 µg/dL'],['Total cholesterol','320 mg/dL']],
 ask:'Which treatment approach is most appropriate?',
 c:[
  ['Restart oral levothyroxine at her usual dose and recheck TSH in 6 weeks', 'Absorption is unreliable and the condition is life-threatening.'],
  ['Fluid restriction alone', 'She is hypotensive and needs hormone replacement.'],
  ['Radioactive iodine uptake scan before treatment', 'Imaging is not needed and would delay treatment.'],
  ['Propylthiouracil and propranolol', 'These treat hyperthyroidism.'],
  ['Rapid active external warming with heating blankets', 'Rapid warming can cause vasodilation and collapse; use passive rewarming.'],
  ['Hypertonic saline to correct sodium to normal within 6 hours', 'Rapid correction risks osmotic demyelination.'],
  ['IV levothyroxine plus IV hydrocortisone given first or at the same time, with supportive care', 'Correct. Myxedema coma is a medical emergency. Give IV thyroid hormone and stress-dose glucocorticoids until adrenal insufficiency is excluded (thyroid hormone raises cortisol clearance). Warm passively, support ventilation and correct hyponatremia and hypoglycemia.']
 ], a:6,
 k:'Myxedema coma: severe hypothyroidism with altered mental status, hypothermia, bradycardia, hypoventilation, hyponatremia and hypoglycemia, often triggered by infection or cold. Treat with IV levothyroxine plus hydrocortisone and supportive care.'
},
{
 id:'en27', s:'Endocrine', d:'Physiology',
 q:'A 34-year-old night-shift nurse takes part in a study of hormone rhythms. While she follows a normal day schedule for 2 weeks, serum cortisol is measured every 2 hours for 48 hours. Levels peak shortly after waking and are lowest around midnight. She then receives a single dose of an IV drug that mimics the main hormone at 11 p.m., and the next morning\'s cortisol is very low. She also undergoes testing in which an infusion of a hypothalamic peptide raises ACTH and cortisol within 30 minutes. The investigators then review her other lab values after 3 days of the infused hormone given at high doses for a research protocol, noting changes in glucose, white cells and eosinophils.',
 ex:[{t:'line',title:'Serum cortisol over 24 hours on a day schedule',x:{label:'Clock hour',min:0,max:24,step:4},y:{label:'Cortisol (µg/dL)',min:0,max:25,step:5},series:[{name:'Cortisol',pts:[[0,3],[4,6],[7,19],[8,20],[12,12],[16,9],[20,5],[24,3]]}]}],
 labs:[['Glucose after high-dose hormone','148 mg/dL (baseline 88)'],['Leukocyte count after','13,600/mm³ (baseline 6,800)'],['Eosinophils after','0/mm³ (baseline 180)'],['Lymphocytes after','700/mm³ (baseline 2,000)']],
 ask:'Which set of effects is expected from high cortisol?',
 c:[
  ['Increased bone formation and collagen synthesis', 'Cortisol reduces bone formation and collagen synthesis.'],
  ['Increased lymphocytes and decreased neutrophils', 'The reverse occurs.'],
  ['Decreased blood glucose and increased eosinophils', 'Cortisol raises glucose and lowers eosinophils.'],
  ['Increased gluconeogenesis and neutrophils, decreased lymphocytes and eosinophils, and suppressed CRH and ACTH', 'Correct. Cortisol raises glucose (gluconeogenesis, insulin resistance), demarginates neutrophils, lowers lymphocytes and eosinophils, inhibits phospholipase A2 and NF-κB, and gives negative feedback to the hypothalamus and pituitary. Normal cortisol peaks in early morning.'],
  ['Increased ACTH from positive feedback', 'Cortisol inhibits ACTH.'],
  ['Increased prostaglandin synthesis', 'Cortisol inhibits prostaglandin and leukotriene synthesis.'],
  ['Decreased vascular sensitivity to catecholamines', 'Cortisol increases α1 receptor expression and vascular responsiveness.']
 ], a:3,
 k:'Cortisol (morning peak): ↑glucose, ↑neutrophils, ↓lymphocytes, eosinophils and basophils, ↓inflammation (PLA2, NF-κB), ↑vascular α1 response, ↓bone and collagen synthesis; negative feedback on CRH and ACTH.'
},
{
 id:'en28', s:'Endocrine', d:'Genetics',
 q:'A 24-year-old woman is found to have a fasting glucose of 128 mg/dL on routine testing during a job physical. She feels well. Her body mass index is 22 kg/m². She has no polyuria or weight loss. Her mother, maternal grandfather and younger brother were all told they had "mild diabetes" in their teens or 20s; none needed insulin and none had complications. Her mother takes no medication. Her islet autoantibodies are negative, and C-peptide is normal. An oral glucose tolerance test shows a fasting glucose of 128 mg/dL rising only modestly to 172 mg/dL at 2 hours. Genetic testing shows a heterozygous loss-of-function variant in the gene encoding the enzyme that acts as the glucose sensor of the β cell. The physician explains that her glucose is simply "set" higher than normal.',
 labs:[['Fasting glucose','128 mg/dL'],['2-hour glucose (OGTT)','172 mg/dL'],['Hemoglobin A1c','6.4%'],['C-peptide','Normal'],['GAD65 antibodies','Negative'],['Triglycerides','80 mg/dL']],
 ask:'Which statement best describes management of her condition?',
 c:[
  ['Screening her brother for type 1 diabetes antibodies only', 'The family pattern fits MODY; cascade genetic testing is appropriate.'],
  ['Pancreatic islet transplantation', 'Not indicated.'],
  ['Basal-bolus insulin to prevent ketoacidosis', 'She does not have type 1 diabetes; antibodies are negative and C-peptide is normal.'],
  ['High-dose sulfonylureas as first-line therapy', 'These are used for HNF1A MODY, not glucokinase MODY.'],
  ['Usually no drug treatment is needed, because hyperglycemia is mild, stable and rarely causes complications', 'Correct. Glucokinase MODY (MODY 2) raises the β-cell glucose threshold, causing stable mild fasting hyperglycemia that usually needs no treatment (except sometimes in pregnancy). It is autosomal dominant.'],
  ['Bariatric surgery', 'She has a normal body mass index.'],
  ['SGLT2 inhibitors to prevent kidney disease', 'Complications are rare and drugs are not needed.']
 ], a:4,
 k:'MODY: autosomal dominant, young onset, nonobese, antibody negative, preserved C-peptide. GCK (MODY 2): stable mild fasting hyperglycemia, usually no treatment. HNF1A/HNF4A: progressive, sulfonylurea-sensitive.'
},
{
 id:'en29', s:'Endocrine', d:'Pathology',
 q:'A 52-year-old woman comes to the clinic because of a hard, slowly enlarging neck mass for 8 months, with a sense of tightness when swallowing and recent hoarseness. She has no pain, fever or weight loss. She also has had retroperitoneal fibrosis that caused obstruction of her left ureter 2 years ago, treated with a stent, and recurrent swelling of her submandibular glands. Vital signs are normal. The thyroid is stone-hard, fixed to surrounding structures and nontender. There is no lymphadenopathy. A needle biopsy yields almost no cells. Open biopsy shows dense fibrous tissue that replaces the thyroid and extends into the strap muscles, with a lymphoplasmacytic infiltrate and obliterative inflammation of veins. Immunostaining shows many IgG4-positive plasma cells.',
 labs:[['TSH','6.8 µU/mL'],['Free T4','0.9 ng/dL'],['Serum IgG4','420 mg/dL (high)'],['ESR','34 mm/h'],['Thyroid peroxidase antibodies','Low positive'],['Calcium','9.2 mg/dL']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Papillary thyroid carcinoma', 'This shows characteristic nuclear features and papillae.'],
  ['Riedel thyroiditis as part of IgG4-related disease', 'Correct. Riedel thyroiditis is a fibrosing inflammation that extends beyond the capsule into neck structures, mimicking cancer. With retroperitoneal fibrosis and salivary gland involvement, IgG4-related disease is likely; glucocorticoids often help.'],
  ['Subacute granulomatous thyroiditis', 'This is painful and follows a viral illness with granulomas.'],
  ['Thyroid lymphoma', 'Lymphoma shows sheets of atypical lymphocytes.'],
  ['Anaplastic thyroid carcinoma', 'This shows malignant spindle and giant cells, not dense fibrosis with IgG4 plasma cells.'],
  ['Graves disease', 'Graves causes hyperthyroidism with a soft diffuse goiter.'],
  ['Hashimoto thyroiditis, fibrous variant', 'Fibrosis in Hashimoto stays within the capsule.']
 ], a:1,
 k:'Riedel thyroiditis: rock-hard fixed thyroid from fibrosis extending into neck structures, can mimic cancer; associated with IgG4-related disease (retroperitoneal fibrosis, sclerosing sialadenitis, autoimmune pancreatitis).'
},
{
 id:'en30', s:'Endocrine', d:'Physiology',
 q:'A 29-year-old woman with schizophrenia comes to the clinic because she has had no menstrual periods for 6 months and has noticed milky discharge from both nipples. She was started on risperidone 8 months ago, and her psychotic symptoms are well controlled. She is not pregnant and has never been pregnant. She has no headaches or visual changes. She takes no other medications. Vital signs are normal. Milky fluid can be expressed from both breasts. Visual fields are full. Pregnancy test is negative. MRI of the pituitary is normal. Her psychiatrist is considering switching to aripiprazole.',
 labs:[['Prolactin','112 ng/mL (normal under 25)'],['hCG','Negative'],['TSH','1.8 µU/mL'],['FSH','3.2 mIU/mL (low-normal)'],['LH','2.1 mIU/mL (low-normal)'],['Estradiol','24 pg/mL (low)'],['Creatinine','0.7 mg/dL']],
 ask:'Which mechanism best explains her symptoms?',
 c:[
  ['Primary ovarian insufficiency', 'FSH would be high.'],
  ['A prolactin-secreting pituitary adenoma', 'MRI is normal and a drug cause is evident.'],
  ['Estrogen excess stimulating breast tissue', 'Estrogen is low.'],
  ['Stimulation of TRH release, which increases prolactin', 'TSH is normal; primary hypothyroidism raises TRH.'],
  ['Increased dopamine activity in the nigrostriatal pathway', 'Antipsychotics block dopamine there, causing extrapyramidal effects.'],
  ['Decreased renal clearance of prolactin', 'Kidney function is normal.'],
  ['Blockade of D2 receptors on pituitary lactotrophs removes the tonic inhibition by dopamine from the tuberoinfundibular pathway, raising prolactin, which suppresses GnRH', 'Correct. Prolactin is the only anterior pituitary hormone under predominantly inhibitory hypothalamic control (dopamine). High prolactin inhibits GnRH pulsatility, causing low LH, FSH and estrogen. Aripiprazole, a partial D2 agonist, raises prolactin less.']
 ], a:6,
 k:'Dopamine from the tuberoinfundibular pathway tonically inhibits prolactin. D2 blockers (risperidone, haloperidol, metoclopramide) raise prolactin, causing galactorrhea, amenorrhea and low libido through GnRH suppression.'
},
{
 id:'en31', s:'Endocrine', d:'Pharmacology',
 q:'A 54-year-old man with type 2 diabetes, obesity and coronary artery disease is seen for follow-up. His hemoglobin A1c is 8.6% on maximal metformin. He had a myocardial infarction 2 years ago. He has no history of pancreatitis or thyroid cancer, and there is no family history of medullary thyroid cancer or multiple endocrine neoplasia. His body mass index is 37 kg/m². Blood pressure is 132/80 mm Hg. His physician recommends a once-weekly injectable drug that mimics a gut hormone. She explains that it lowers glucose only when glucose is high, slows stomach emptying, and helps with weight loss, and that it has been shown to reduce cardiovascular events.',
 labs:[['Hemoglobin A1c','8.6%'],['Creatinine','1.0 mg/dL'],['Lipase','32 U/L'],['Calcitonin','Normal']],
 ask:'Which statement best describes this drug\'s mechanism?',
 c:[
  ['It activates GLP-1 receptors, increasing glucose-dependent insulin release, lowering glucagon, slowing gastric emptying and reducing appetite', 'Correct. GLP-1 receptor agonists (semaglutide, liraglutide, dulaglutide) cause little hypoglycemia on their own, cause weight loss and lower cardiovascular risk. Side effects: nausea, possible pancreatitis; avoid with a personal or family history of medullary thyroid cancer or MEN2.'],
  ['It inhibits SGLT2 in the proximal tubule', 'This describes the gliflozins.'],
  ['It is an amylin analog given with meals', 'This describes pramlintide.'],
  ['It closes KATP channels on β cells regardless of glucose', 'This describes sulfonylureas, which cause hypoglycemia and weight gain.'],
  ['It inhibits DPP-4, prolonging the action of endogenous incretins', 'This describes oral gliptins, which are weight neutral.'],
  ['It activates PPAR-γ to increase insulin sensitivity', 'This describes thiazolidinediones.'],
  ['It inhibits intestinal α-glucosidase', 'This describes acarbose.']
 ], a:0,
 k:'GLP-1 receptor agonists: glucose-dependent insulin secretion, ↓glucagon, slower gastric emptying, satiety and weight loss, cardiovascular benefit. Risks: GI upset, pancreatitis, gallbladder disease; contraindicated with medullary thyroid cancer or MEN2 history.'
},
{
 id:'en32', s:'Endocrine', d:'Pathology',
 q:'A 31-year-old woman comes to the clinic 3 months after delivering her first child because of palpitations, irritability, heat intolerance and trouble sleeping for 3 weeks. She is breastfeeding. She has no neck pain or fever. She had no thyroid problems before or during pregnancy. Her sister has Hashimoto thyroiditis. Pulse is 108/min and blood pressure is 128/72 mm Hg. She has a fine tremor. The thyroid is mildly enlarged, firm and nontender, with no bruit. There is no proptosis or lid lag beyond mild stare. A technetium uptake scan is avoided because she is breastfeeding; ultrasonography shows a mildly enlarged hypoechoic gland with low blood flow. She is treated with propranolol. Three months later she feels tired and cold, and TSH is 14 µU/mL.',
 labs:[['TSH','Under 0.01 µU/mL'],['Free T4','2.4 ng/dL'],['Total T3/T4 ratio','Low (under 20)'],['TSH receptor antibodies','Negative'],['Thyroid peroxidase antibodies','High'],['ESR','12 mm/h']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Hydatidiform mole', 'She delivered a normal pregnancy.'],
  ['Subacute granulomatous thyroiditis', 'This is painful with a high ESR.'],
  ['Graves disease', 'TSH receptor antibodies are negative and blood flow is low; Graves has high uptake and flow.'],
  ['Factitious thyrotoxicosis', 'The gland is enlarged, and TPO antibodies point to autoimmunity.'],
  ['Toxic adenoma', 'This shows a single hot nodule.'],
  ['Postpartum (painless lymphocytic) thyroiditis', 'Correct. Within a year of delivery, autoimmune destruction releases stored hormone (thyrotoxic phase with low uptake and low blood flow), then hypothyroidism, usually recovering. TPO antibodies are typical; many later develop permanent hypothyroidism. Treat symptoms with β-blockers; thionamides are not useful.'],
  ['Sheehan syndrome', 'This causes hypopituitarism with low TSH and low T4.']
 ], a:5,
 k:'Postpartum thyroiditis: within 12 months of delivery; thyrotoxic phase (low uptake, low flow) then hypothyroid phase; TPO antibodies; β-blockers for symptoms; risk of permanent hypothyroidism and recurrence in later pregnancies.'
},
{
 id:'en33', s:'Endocrine', d:'Physiology',
 q:'A 10-year-old boy is evaluated for short stature. His height has fallen from the 25th percentile at age 4 to below the 1st percentile, and his growth rate is 3 cm per year. He was born at term with normal weight and had low blood glucose as a newborn. He has a high-pitched voice and a "cherubic" face with central fat. His parents are of average height. Bone age is 7 years. MRI of the brain shows a small anterior pituitary gland. During testing, his serum GH does not rise above 3 ng/mL after either arginine or clonidine stimulation. The endocrinologist explains how GH normally acts and how its release is controlled.',
 labs:[['IGF-1','28 ng/mL (low for age)'],['IGF-binding protein 3','Low'],['TSH','2.0 µU/mL'],['Free T4','1.1 ng/dL'],['Morning cortisol','14 µg/dL'],['Celiac serology','Negative'],['Karyotype','46,XY']],
 ask:'Which statement best describes normal regulation of growth hormone?',
 c:[
  ['GH lowers blood glucose by increasing insulin sensitivity', 'GH is diabetogenic.'],
  ['Somatostatin stimulates GH release, and GHRH inhibits it', 'The roles are reversed.'],
  ['GHRH and ghrelin stimulate GH release; somatostatin and IGF-1 inhibit it; GH acts on the liver to make IGF-1, which drives bone growth', 'Correct. GH is released in pulses, mostly during deep sleep, and also rises with hypoglycemia, exercise and stress. It raises blood glucose (anti-insulin) and acts through JAK-STAT; most growth effects are mediated by IGF-1.'],
  ['IGF-1 is made mainly by the pituitary and stimulates GH release', 'IGF-1 is made mainly by the liver and inhibits GH release.'],
  ['Glucose loading stimulates GH release', 'Glucose suppresses GH; failure to suppress is used to diagnose acromegaly.'],
  ['GH is released mainly during REM sleep and suppressed by hypoglycemia', 'Release peaks in slow-wave sleep and is stimulated by hypoglycemia.'],
  ['GH acts through a Gs-coupled receptor to raise cAMP', 'The GH receptor uses JAK2-STAT signaling.']
 ], a:2,
 k:'GH: stimulated by GHRH, ghrelin, deep sleep, hypoglycemia, exercise; inhibited by somatostatin, IGF-1 and glucose. GH → liver IGF-1 → growth; GH is anti-insulin. Deficiency in children: short stature, delayed bone age, hypoglycemia.'
},
{
 id:'en34', s:'Endocrine', d:'Biochemistry',
 q:'A 52-year-old man with poorly controlled type 1 diabetes for 30 years comes to the clinic because of blurry vision and burning pain in both feet. His last hemoglobin A1c was 10.2%. He has had laser treatment for retinopathy. Slit-lamp examination shows cataracts in both eyes. Monofilament and vibration sensation are reduced in both feet in a stocking distribution, and ankle reflexes are absent. A medical student asks why high glucose damages the lens, Schwann cells and retina even though insulin is not needed for glucose to enter these cells. The attending explains that these tissues take up glucose freely and convert excess glucose through a two-step pathway, the second step of which is slow or absent in some of them.',
 labs:[['Hemoglobin A1c','10.2%'],['Fasting glucose','246 mg/dL'],['Creatinine','1.3 mg/dL'],['Urine albumin-to-creatinine ratio','260 mg/g'],['Vitamin B12','Normal']],
 ask:'Which enzyme catalyzes the first step of this pathway?',
 c:[
  ['Sorbitol dehydrogenase, which converts sorbitol to fructose', 'This is the second step, which is slow in these tissues.'],
  ['Glucose 6-phosphate dehydrogenase', 'This is the first step of the pentose phosphate pathway, which makes NADPH.'],
  ['Glycogen synthase', 'This stores glucose as glycogen.'],
  ['Aldolase B', 'This cleaves fructose 1-phosphate in the liver.'],
  ['Hexokinase, which traps glucose as glucose 6-phosphate', 'This is the first step of glycolysis.'],
  ['Galactokinase', 'Galactokinase deficiency causes galactitol cataracts in infants.'],
  ['Aldose reductase, which converts glucose to sorbitol using NADPH', 'Correct. Sorbitol accumulates in tissues with little sorbitol dehydrogenase (lens, Schwann cells, retina, kidney), drawing in water (osmotic damage) and using up NADPH, which reduces glutathione and increases oxidative stress.']
 ], a:6,
 k:'Polyol pathway: aldose reductase (NADPH) converts glucose to sorbitol; sorbitol dehydrogenase converts it to fructose. Tissues low in sorbitol dehydrogenase (lens, Schwann cells, retina, kidney) accumulate sorbitol, causing osmotic and oxidative injury in diabetes.'
},
{
 id:'et30', s:'Ethics & communication', d:'Ethics',
 q:'A 16-year-old girl comes to the clinic alone and asks to talk about ending an 8-week pregnancy. She lives with her parents, attends high school and is not married. She says she cannot tell her parents because her father has been violent in the past, and she is afraid of what he would do. She has thought about her options carefully, has talked with the father of the pregnancy, and understands the procedure and alternatives, including continuing the pregnancy and adoption. She lives in a state that requires parental consent for minors to have an abortion but allows a judge to approve the procedure without parental involvement. She asks the physician whether there is any way she can make the decision without her parents knowing.',
 ask:'Which response by the physician is most appropriate?',
 c:[
  ['Explain that a judicial bypass can allow her to proceed without parental consent, help her connect with that process, and address her safety at home', 'Correct. Where state law requires parental involvement, minors can seek judicial bypass. Her fear of violence also requires safety assessment and possibly reporting of abuse.'],
  ['Refer her for adoption counseling only', 'This ignores her request and her right to information about all options.'],
  ['Ask the father of the pregnancy to give consent', 'He has no legal authority to consent for her.'],
  ['Tell her the procedure cannot be done unless her parents consent', 'Most such states provide a judicial bypass.'],
  ['Perform the procedure without consent from anyone', 'State law must be followed.'],
  ['Tell her she must be emancipated first', 'Pregnancy alone does not emancipate a minor in most states, and bypass is the available route.'],
  ['Call her parents to inform them, because she is a minor', 'This would breach confidentiality and may endanger her.']
 ], a:0,
 k:'Minors can usually consent to contraception, STI care and prenatal care. Abortion rules vary by state; where parental involvement is required, judicial bypass is an option. Always assess safety when a minor reports violence at home.'
},
{
 id:'et31', s:'Ethics & communication', d:'Ethics',
 q:'A 15-year-old boy comes to the clinic for a sports physical, accompanied by his mother, who then waits in the waiting room. When interviewed alone, he says he smokes marijuana with friends on weekends, about once a week, and drank alcohol twice in the past month. He has no thoughts of self-harm, does not drive, and has never used other drugs or had a dangerous episode. His grades are good. He asks the physician not to tell his mother. Afterward, his mother asks the physician privately whether her son "is using drugs," because she found rolling papers in his room.',
 ask:'What is the most appropriate response to the mother?',
 c:[
  ['Tell her about his marijuana and alcohol use because he is a minor', 'His use does not pose an immediate serious risk, so confidentiality should be kept.'],
  ['Report the family to child protective services', 'There is no sign of abuse or neglect.'],
  ['Explain that what adolescents share privately is kept confidential unless there is a risk of serious harm, and encourage her to talk with her son, offering to help facilitate that conversation', 'Correct. Adolescent confidentiality encourages honest disclosure. It can be broken only for serious risk (for example suicidality, abuse, dangerous behavior). The physician can counsel the teen and encourage family communication.'],
  ['Refer the boy to an inpatient substance use program', 'His pattern does not call for inpatient care.'],
  ['Order a urine drug screen without his knowledge to show his mother', 'Testing without consent is inappropriate and damages trust.'],
  ['Tell her the visit is over and refuse to discuss anything', 'The physician can discuss general guidance without disclosing specifics.'],
  ['Tell her that he denied any drug use', 'This would be a lie.']
 ], a:2,
 k:'Keep adolescent disclosures about substance use, sexuality and mental health confidential unless there is serious risk of harm. Interview teens alone, counsel them, and encourage them to involve parents.'
},
{
 id:'et32', s:'Ethics & communication', d:'Ethics',
 q:'A 58-year-old man is admitted to the hospital with newly diagnosed metastatic colon cancer. He is fully alert and has decision-making capacity. While the physician is at the nurses\' station, the patient\'s brother calls and says he is the patient\'s closest family member and lives out of state. He asks for an update on the diagnosis and treatment plan. The patient has not listed anyone as authorized to receive information, and his chart notes that he asked the team to "keep things private until I decide how to tell my family." The brother becomes upset and says he has a right to know because he will be helping pay for care.',
 ask:'What is the most appropriate response to the brother?',
 c:[
  ['Share the information because he is helping pay for care', 'Financial involvement does not grant access to health information.'],
  ['Share only general information, such as that the patient is "stable"', 'Even limited details require permission when the patient has asked for privacy.'],
  ['Tell him to call back when the patient is discharged', 'This avoids the question; the patient can choose to update him.'],
  ['Explain that the physician cannot share any medical information without the patient\'s permission, and offer to let the patient know that he called', 'Correct. A capable patient controls who receives his health information. Even confirming details without permission breaches confidentiality.'],
  ['Share the diagnosis because he is the closest family member', 'Family relationship alone does not permit disclosure.'],
  ['Disclose the information if he answers security questions about the patient', 'Verifying identity does not replace the patient\'s permission.'],
  ['Ask the hospital ethics committee for permission to disclose', 'Not needed; the patient\'s wishes are clear.']
 ], a:3,
 k:'Share health information only with people the capable patient authorizes. Family members, payers or callers have no automatic right to it; offer to pass along the message.'
},
{
 id:'et33', s:'Ethics & communication', d:'Behavioral science',
 q:'A 62-year-old man with newly diagnosed localized prostate cancer comes to discuss treatment. His cancer is low risk (Gleason 3+3, PSA 5.2 ng/mL, small volume). The options include active surveillance, radical prostatectomy and radiation therapy. Each has different risks: surgery and radiation can cause urinary incontinence and erectile dysfunction, while surveillance involves repeated biopsies and the possibility of later treatment. Survival is similar across options for low-risk disease. He is a retired engineer who values his sexual function and is anxious about "living with cancer." He asks, "What would you do, doc?"',
 labs:[['PSA','5.2 ng/mL'],['Gleason score','3+3 (grade group 1)'],['MRI','Small lesion, no extraprostatic spread']],
 ask:'Which approach by the physician is most appropriate?',
 c:[
  ['Refer him to a urologist and a radiation oncologist and let them decide', 'Specialist input helps, but his values should guide the choice.'],
  ['Tell him the decision is his and give him brochures to decide on his own', 'Leaving him alone with the choice is not shared decision-making.'],
  ['Ask his wife to decide for him', 'He has capacity and is the decision maker, though he may involve her.'],
  ['Recommend surveillance without discussing other options', 'This withholds information he needs.'],
  ['Present the options with their benefits and harms in plain terms, ask about his values and concerns, and reach a decision together', 'Correct. Shared decision-making fits choices where several reasonable options exist and the best choice depends on the patient\'s values. Decision aids and absolute risk numbers help.'],
  ['Describe only the relative risk reduction of each treatment', 'Absolute numbers are clearer for decision-making.'],
  ['Recommend surgery because it removes the cancer', 'Survival is similar, and his values matter in choosing.']
 ], a:4,
 k:'Shared decision-making: explain options, benefits and harms (in absolute terms), elicit the patient\'s values and preferences, and decide together, especially for preference-sensitive choices such as low-risk prostate cancer.'
},
{
 id:'et34', s:'Ethics & communication', d:'Ethics',
 q:'A 31-year-old man comes to the clinic for results of testing done 1 week ago after he reported a painless genital ulcer. His HIV antibody/antigen test is positive and confirmed by a differentiation assay. He is married and says he has had unprotected intercourse with his wife throughout the past year. He also had two other female partners in the past 6 months whose contact details he has. When the physician explains the diagnosis and begins discussing partner notification, he becomes tearful and says, "Please do not tell my wife. It will end my marriage. I will start the medicine and use condoms from now on." He agrees to start antiretroviral therapy today. He has no psychiatric history and clearly understands what HIV is and how it is transmitted. The state where he lives allows health departments to notify partners of people with HIV without naming the source patient. The physician has a good relationship with the patient and wants to keep him engaged in care.',
 labs:[['HIV-1/2 antigen/antibody','Reactive'],['HIV-1/HIV-2 differentiation','HIV-1 positive'],['CD4 count','512 cells/µL'],['HIV RNA','48,000 copies/mL'],['RPR','Reactive, 1:32'],['Hepatitis B surface antigen','Negative']],
 ask:'Which is the most appropriate next step by the physician?',
 c:[
  ['Notify only the two other partners and not the wife', 'All exposed partners, including the spouse, should be notified.'],
  ['Encourage him to tell his wife, and explain that if he does not, the health department will notify her confidentially', 'Correct. The wife is an identifiable person at ongoing risk. The physician first encourages the patient to disclose and offers help, while explaining that partner notification through the health department (which does not name the source) will occur if he does not.'],
  ['Keep the diagnosis confidential because he has agreed to use condoms', 'His promise does not protect a partner who has already been exposed and needs testing and possibly treatment; confidentiality has limits when an identifiable third party is at risk.'],
  ['Report the patient to the police for reckless endangerment', 'Law enforcement is not part of standard partner notification.'],
  ['Transfer his care to another physician because of the conflict', 'Disagreement is not a reason to abandon a patient.'],
  ['Delay antiretroviral therapy until he agrees to disclose', 'Treatment should not be made conditional on disclosure; early therapy also lowers transmission risk.'],
  ['Call the wife now and tell her the diagnosis without the patient\'s permission', 'Direct disclosure by the physician is a last resort; the first step is to encourage the patient and use health department notification.']
 ], a:1,
 k:'HIV partner notification: encourage the patient to disclose; if he refuses, the physician or health department notifies identifiable at-risk partners (health department does it without naming the source). Do not delay treatment.'
},
{
 id:'et35', s:'Ethics & communication', d:'Ethics',
 q:'A 24-year-old graduate student comes to the student health clinic because of 4 days of fever, headache and a painful red bump on her forearm that turned into a dark, painless ulcer with surrounding swelling. She works in a research laboratory that handles animal hides imported for a historical textile project. Gram stain of fluid from the lesion edge shows large gram-positive rods in chains, and culture grows nonmotile, nonhemolytic colonies with a "medusa head" appearance. She is started on oral ciprofloxacin. When the physician explains that this infection must be reported to the public health department, she becomes upset and asks that her name not be shared because she worries her laboratory will lose its funding and her advisor will blame her. She does not want her employer told. She lives alone and her symptoms are improving.',
 labs:[['Temperature','38.2°C (100.8°F)'],['Leukocyte count','12,400/mm³'],['Gram stain of lesion','Gram-positive rods in chains'],['Culture','Nonhemolytic colonies, "medusa head" margins'],['Blood cultures','No growth at 48 hours']],
 ask:'Which is the most appropriate response by the physician?',
 c:[
  ['Contact her advisor directly to inform the laboratory', 'The physician reports to public health, not to the employer; public health conducts the workplace investigation.'],
  ['Agree not to report the case because she is improving and lives alone', 'Mandatory reporting does not depend on the patient\'s consent or on clinical improvement.'],
  ['Ask an ethics committee to decide whether reporting is needed', 'The law already requires reporting; there is no dilemma that needs a committee.'],
  ['Tell her that she must inform the police', 'Police notification is not part of disease reporting, though public health may involve other agencies if bioterrorism is suspected.'],
  ['Report the case without her name to protect her privacy', 'Reports of notifiable diseases include identifying information so public health can investigate.'],
  ['Explain that the infection must be reported to public health by law, and that the report is kept confidential within the health department', 'Correct. Anthrax is a nationally notifiable disease. Reporting is required regardless of the patient\'s wishes; the information is shared only with public health authorities, who investigate the source.'],
  ['Report the case only if she develops systemic illness', 'Cutaneous anthrax must also be reported; the source may expose others.']
 ], a:5,
 k:'Reportable diseases (e.g., anthrax, TB, STIs, measles) must be reported to public health regardless of patient wishes; this is a legal exception to confidentiality, and the report goes to the health department, not the employer.'
},
{
 id:'et36', s:'Ethics & communication', d:'Ethics',
 q:'A 38-year-old man is seen in the outpatient psychiatry clinic for follow-up of depression. He lost his job 3 months ago after a dispute with his supervisor and has been drinking more. He is taking sertraline. During the visit he becomes angry and says, "My old boss ruined my life. I bought a handgun last week, and I know where he parks every morning. He is going to pay for what he did." He names the supervisor and the company. When asked, he states that he intends to "make him suffer" and that he has thought about doing it on Monday. He denies thoughts of harming himself. He refuses voluntary admission and gets up to leave. He is alert and oriented, and his speech is coherent.',
 labs:[['PHQ-9 score','16'],['Blood alcohol (point of care)','Not detected'],['Urine drug screen','Negative']],
 ask:'In addition to trying to have the patient evaluated for emergency hospitalization, which is the most appropriate action by the physician?',
 c:[
  ['Keep the statement confidential because it was made in a therapy session', 'Confidentiality is not absolute; a credible threat against an identifiable victim must be acted on.'],
  ['Call the patient\'s former employer\'s human resources office only', 'Protection should reach the person threatened and law enforcement, not only the company.'],
  ['Obtain the patient\'s written consent before warning anyone', 'Consent is not required to fulfill the duty to protect.'],
  ['Increase the sertraline dose and schedule a follow-up visit in 1 week', 'Medication changes do not address the immediate risk to the identified victim.'],
  ['Document the threat and discuss it at the next scheduled visit', 'The threat is specific and imminent; waiting is not reasonable.'],
  ['Tell the patient\'s wife so she can remove the gun', 'Informing a family member alone does not protect the named victim and is not the required step.'],
  ['Take reasonable steps to protect the supervisor, such as warning him and notifying the police', 'Correct. A serious threat of violence against an identifiable person creates a duty to protect (Tarasoff). This overrides confidentiality and may include warning the victim and informing law enforcement.']
 ], a:6,
 k:'Duty to warn/protect (Tarasoff): when a patient makes a credible threat against an identifiable person, the clinician must take reasonable steps (warn the victim, notify police, hospitalize) despite confidentiality. Threats of self-harm alone are handled by hospitalization, not third-party warnings.'
},
{
 id:'et37', s:'Ethics & communication', d:'Behavioral science',
 q:'A 67-year-old man is being discharged after an admission for decompensated heart failure. He has a high-school education, reads at about a sixth-grade level, and lives with his wife, who is present. He is going home on 4 new or changed medications, including furosemide 40 mg twice daily (previously once daily), a lower dose of metoprolol succinate, spironolactone, and potassium chloride, which is now being stopped. The nurse has given him a printed list. He is also asked to weigh himself every morning and call if his weight rises by more than 2 pounds in a day or 5 pounds in a week, and to limit sodium to 2 g daily. When the physician asks, "Do you have any questions?" he says, "No, I understand everything." His previous admission 2 months ago followed a similar discharge, and he returned within 10 days after continuing to take the potassium supplement and only half the diuretic dose.',
 labs:[['Weight at discharge','82 kg (dry weight)'],['Sodium','136 mEq/L'],['Potassium','4.9 mEq/L'],['Creatinine','1.3 mg/dL'],['Ejection fraction','30%']],
 ask:'Which is the most effective way for the physician to confirm that the patient understands his discharge instructions?',
 c:[
  ['Explain the plan only to his wife', 'Family can help, but the patient should be included and his understanding checked directly.'],
  ['Have him sign a form saying he received the instructions', 'A signature documents receipt, not comprehension.'],
  ['Give him a longer, more detailed printed handout', 'More text does not help a patient with limited health literacy and does not confirm understanding.'],
  ['Ask him to explain in his own words how he will take each medication and what he will do if his weight goes up', 'Correct. The teach-back method checks understanding by having the patient restate the plan; gaps can then be corrected. Asking "Do you have any questions?" invites a yes or no answer and often misses misunderstanding.'],
  ['Ask, "Do you understand the instructions?"', 'Closed questions invite automatic agreement and do not reveal what the patient actually understood.'],
  ['Repeat the instructions twice using medical terms precisely', 'Repetition and jargon do not confirm comprehension; plain language plus teach-back does.'],
  ['Refer him to a pharmacist for a 30-minute medication class next month', 'The risk is immediate; understanding must be confirmed before discharge.']
 ], a:3,
 k:'Teach-back: ask the patient to explain the plan in their own words to confirm understanding; especially useful with limited health literacy and complex discharge regimens.'
},
{
 id:'et38', s:'Ethics & communication', d:'Ethics',
 q:'A 26-year-old man is brought to the emergency department by police after neighbors called because he was standing on the ledge of a third-floor apartment balcony shouting that "the voices" told him he could fly. He was diagnosed with schizophrenia 4 years ago and stopped taking his antipsychotic 2 months ago. In the department he is pacing, responding to internal stimuli, and says he plans to "test my wings" as soon as he gets home. He refuses medication and asks to leave. He is not able to describe his illness or the risk of falling, and repeats that he cannot be harmed. He has no family present. His vital signs are normal, and a urine drug screen is negative. There is no evidence of head injury, and his glucose is normal.',
 labs:[['Glucose','96 mg/dL'],['Urine drug screen','Negative'],['Blood alcohol','Not detected'],['TSH','1.9 µU/mL'],['Head CT','Normal']],
 ask:'Which is the most appropriate next step?',
 c:[
  ['Place him on an involuntary emergency psychiatric hold for evaluation', 'Correct. A person with a mental illness who poses an imminent danger to himself (or others), or is gravely disabled, can be held involuntarily for a short period for evaluation and treatment under state law.'],
  ['Ask the police to take him to jail until he is calm', 'He needs psychiatric care, not incarceration.'],
  ['Restart his antipsychotic only if he signs a consent form', 'He lacks capacity to consent; the immediate step is a protective hold, and emergency treatment can be given if needed.'],
  ['Wait for a family member to provide consent before acting', 'Waiting delays urgent care; involuntary hold criteria are met now.'],
  ['Discharge him because he is an adult who refuses treatment', 'Adults may refuse care only when they have capacity; he lacks capacity and is at imminent risk.'],
  ['Refer him to outpatient psychiatry within 24 hours', 'Outpatient care is not safe given his stated plan.'],
  ['Obtain a court order before keeping him in the department', 'Emergency holds are permitted without a court order for a limited time; court review follows later.']
 ], a:0,
 k:'Involuntary psychiatric hold: allowed for a patient with mental illness who is an imminent danger to self or others or is gravely disabled; short-term, without a court order, with later legal review.'
},
{
 id:'et39', s:'Ethics & communication', d:'Ethics',
 q:'An 82-year-old woman is admitted with a urinary tract infection and acute confusion. On day 2 she is found to have a hip fracture after a fall in her room, and orthopedics recommends surgery within 24 hours. On morning rounds she is drowsy, cannot state the date or place, and repeatedly asks for her late husband. In the afternoon she is more alert, correctly states she is in the hospital, understands that her hip is broken, and repeats back the risks and benefits of surgery and the likely result of declining it. She says, "I do not want an operation. I watched my sister die after one." By evening she is again confused. She has no advance directive. Her son, who is her only child, wants the surgery done. A delirium assessment tool was positive in the morning and negative in the afternoon.',
 labs:[['Leukocyte count','13,200/mm³'],['Sodium','134 mEq/L'],['Urine culture','Escherichia coli >100,000 CFU/mL'],['CAM (morning)','Positive'],['CAM (afternoon)','Negative']],
 ask:'Which is the most appropriate approach to the surgical decision?',
 c:[
  ['Ask the orthopedic surgeon to decide what is in her best interest', 'Best-interest standards apply only when no capacitated choice or known wishes exist.'],
  ['Wait until the delirium has fully resolved, regardless of time', 'Surgery timing matters; a decision can be made during a lucid interval.'],
  ['Proceed with surgery because she is confused at times', 'Fluctuating confusion does not erase capacity demonstrated during lucid periods.'],
  ['Follow the son\'s wishes because he is the next of kin', 'A surrogate decides only when the patient lacks capacity.'],
  ['Assess capacity during her lucid period and respect her consistent informed refusal if capacity is present', 'Correct. Capacity is decision specific and can fluctuate. If during a lucid interval she understands, appreciates, reasons and expresses a consistent choice, her refusal stands. Treating the delirium and rechecking also helps.'],
  ['Ask the court to appoint a guardian before deciding', 'Guardianship is not needed if she has capacity for this decision.'],
  ['Give haloperidol and then obtain consent while she is calm', 'Sedation does not create capacity.']
 ], a:4,
 k:'Capacity is decision specific and can fluctuate (e.g., delirium); assess during lucid intervals. A capacitated, consistent refusal must be respected even if family disagrees.'
},
{
 id:'gi32', s:'Gastrointestinal', d:'Pathology',
 q:'A 54-year-old man is brought to the emergency department after vomiting about 2 cups of bright red blood twice in the past hour. He has drunk about 10 beers daily for 20 years. He has had increasing abdominal girth for 3 months. His pulse is 118/min and blood pressure is 88/52 mm Hg. He has scleral icterus, spider angiomas on the chest, palmar erythema, gynecomastia and shifting dullness. The spleen tip is palpable. There are dilated veins radiating from the umbilicus. Upper endoscopy after resuscitation shows large, tortuous bluish columns in the distal esophagus, one with a red spot and active oozing.',
 labs:[['Hemoglobin','8.1 g/dL'],['Platelet count','68,000/mm³'],['INR','1.9'],['Albumin','2.6 g/dL'],['Total bilirubin','3.4 mg/dL'],['AST','112 U/L'],['ALT','48 U/L'],['Sodium','131 mEq/L'],['Creatinine','1.1 mg/dL']],
 ask:'The bleeding vessels most likely represent a dilated anastomosis between which two venous systems?',
 c:[
  ['Hepatic veins and inferior vena cava', 'This is normal outflow; obstruction here causes Budd-Chiari syndrome.'],
  ['Superior rectal and middle/inferior rectal veins', 'This anastomosis produces anorectal varices, not esophageal varices.'],
  ['Splenic vein and left renal vein', 'Spontaneous splenorenal shunts exist but do not cause esophageal varices.'],
  ['Superior mesenteric and inferior mesenteric veins', 'Both belong to the portal system; this is not a portosystemic anastomosis.'],
  ['Short gastric veins and the internal thoracic veins', 'Short gastric veins contribute to gastric fundal varices, not anastomoses with internal thoracic veins.'],
  ['Left gastric vein and esophageal veins draining to the azygos system', 'Correct. Esophageal varices form at the portosystemic anastomosis between the left gastric (coronary) vein of the portal system and esophageal veins draining to the azygos (systemic) system.'],
  ['Paraumbilical veins and superficial epigastric veins', 'This produces caput medusae, which he also has, but not the bleeding esophageal vessels.']
 ], a:5,
 k:'Esophageal varices: portal hypertension (e.g., cirrhosis) opens the left gastric vein to esophageal/azygos anastomosis. Other sites: paraumbilical (caput medusae), rectal (anorectal varices), retroperitoneal.'
},
{
 id:'gi33', s:'Gastrointestinal', d:'Histology',
 q:'A 19-year-old man comes to the clinic because of difficulty swallowing solid food for 2 years. Twice in the past 6 months, a piece of steak became stuck and he had to induce vomiting to clear it. He has no heartburn and did not improve with a 2-month trial of omeprazole. He has asthma, seasonal allergic rhinitis and eczema as a child, and is allergic to peanuts. Vital signs are normal. Physical examination shows no abnormalities. Upper endoscopy shows stacked circular rings in the esophagus, longitudinal furrows and white exudates. Biopsies are taken from the proximal and distal esophagus.',
 labs:[['Leukocyte count','7,800/mm³'],['Eosinophils','7% (high)'],['Total IgE','620 IU/mL (high)'],['Hemoglobin','15.1 g/dL']],
 ask:'Which finding on biopsy best supports the most likely diagnosis?',
 c:[
  ['Intestinal-type columnar epithelium with goblet cells in the distal esophagus', 'This is Barrett esophagus, a complication of chronic reflux.'],
  ['A few eosinophils limited to the distal 2 cm', 'Small numbers of distal eosinophils are seen in reflux esophagitis.'],
  ['More than 15 eosinophils per high-power field in squamous epithelium of both proximal and distal esophagus', 'Correct. Eosinophilic esophagitis is defined by ≥15 eosinophils/HPF, often throughout the esophagus, in a patient with atopy, food impaction, rings and furrows, and no response to acid suppression.'],
  ['Loss of myenteric ganglion cells', 'This describes achalasia, which causes dysphagia to solids and liquids without rings and furrows.'],
  ['Large cells with intranuclear and intracytoplasmic inclusions in the stroma', 'These suggest cytomegalovirus esophagitis.'],
  ['Multinucleated squamous cells with ground-glass nuclei', 'These are herpes simplex esophagitis changes.'],
  ['Pseudohyphae and yeast invading the squamous epithelium', 'This is Candida esophagitis.']
 ], a:2,
 k:'Eosinophilic esophagitis: atopic young male, food impaction, rings/furrows, unresponsive to PPI; biopsy ≥15 eosinophils/HPF through the esophagus. Treat with elimination diet, PPI, or swallowed steroids.'
},
{
 id:'gi34', s:'Gastrointestinal', d:'Anatomy',
 q:'A 17-year-old girl comes to the clinic because of postprandial fullness, bilious vomiting and crampy epigastric pain for 3 weeks. Over the past 4 months she has lost 12 kg (26 lb) during treatment for anorexia nervosa, and she now eats only small meals. Symptoms are worse when she lies on her back and improve when she lies on her left side or leans forward on her knees. Her BMI is 15.8 kg/m². Examination shows a mildly distended upper abdomen with a succussion splash. Contrast CT of the abdomen shows a dilated stomach and proximal duodenum with an abrupt cutoff of the third part of the duodenum and a narrowed aortomesenteric angle of 14° (normal 25° to 60°).',
 labs:[['Sodium','134 mEq/L'],['Potassium','3.1 mEq/L'],['Chloride','90 mEq/L'],['Bicarbonate','32 mEq/L'],['BUN','24 mg/dL'],['Creatinine','0.8 mg/dL']],
 ask:'Loss of which structure most likely led to compression of the duodenum?',
 c:[
  ['The ligament of Treitz', 'This suspends the duodenojejunal flexure; its loss does not explain compression between two arteries.'],
  ['The mesenteric fat pad between the superior mesenteric artery and the aorta', 'Correct. Rapid weight loss shrinks the fat pad that holds the SMA away from the aorta, narrowing the angle and compressing the third part of the duodenum (SMA syndrome).'],
  ['The pancreatic head', 'An annular pancreas can compress the second part of the duodenum, but weight loss does not remove pancreatic tissue.'],
  ['The hepatoduodenal ligament', 'This carries the portal triad and does not hold the SMA.'],
  ['The left renal vein', 'The left renal vein lies in the same aortomesenteric angle and can be compressed (nutcracker), but it does not protect the duodenum.'],
  ['The celiac trunk', 'The celiac trunk passes above the duodenum; median arcuate ligament compression of it causes different symptoms.'],
  ['The greater omentum', 'The omentum hangs anterior to the bowel and does not separate the SMA from the aorta.']
 ], a:1,
 k:'SMA syndrome: rapid weight loss (anorexia, burns, spinal surgery) shrinks the aortomesenteric fat pad, so the SMA compresses the third part of the duodenum; bilious vomiting, worse supine, better prone or left lateral.'
},
{
 id:'gi35', s:'Gastrointestinal', d:'Pathology',
 q:'A 46-year-old woman comes to the clinic because of difficulty swallowing solids for 4 months. She feels food stick high in her throat. She has had fatigue for a year and heavy menstrual periods for many years. She eats a vegetarian diet. Her pulse is 98/min. She has pale conjunctivae, a smooth, red tongue, cracks at the corners of the mouth and thin, spoon-shaped fingernails. A barium swallow shows a thin, shelf-like filling defect in the anterior upper esophagus just below the cricopharyngeus. Endoscopy confirms a thin mucosal membrane that is easily disrupted.',
 labs:[['Hemoglobin','8.4 g/dL'],['MCV','68 fL'],['RDW','18.5% (high)'],['Ferritin','4 ng/mL'],['Serum iron','22 µg/dL'],['TIBC','480 µg/dL'],['Platelet count','462,000/mm³']],
 ask:'This patient is at increased risk for which condition?',
 c:[
  ['Squamous cell carcinoma of the hypopharynx and upper esophagus', 'Correct. Plummer-Vinson syndrome (iron deficiency anemia, esophageal webs, glossitis) increases the risk of squamous cell carcinoma of the postcricoid region and upper esophagus.'],
  ['Adenocarcinoma of the distal esophagus', 'Distal adenocarcinoma arises in Barrett esophagus from chronic reflux.'],
  ['Achalasia', 'Achalasia is a motility disorder unrelated to webs and iron deficiency.'],
  ['Zenker diverticulum', 'This is an outpouching above the cricopharyngeus, not caused by iron deficiency.'],
  ['Pernicious anemia', 'Pernicious anemia causes macrocytic anemia and atrophic gastritis.'],
  ['Gastric MALT lymphoma', 'MALT lymphoma is associated with Helicobacter pylori.'],
  ['Boerhaave syndrome', 'Esophageal rupture follows forceful vomiting.']
 ], a:0,
 k:'Plummer-Vinson syndrome: iron deficiency anemia + upper esophageal web + glossitis/cheilitis; increased risk of squamous cell carcinoma of the upper esophagus and hypopharynx.'
},
{
 id:'gi36', s:'Gastrointestinal', d:'Physiology',
 q:'A 58-year-old man comes to the clinic because of diarrhea, abdominal bloating and weight loss of 6 kg (13 lb) over 6 months. He has 6 to 8 pale, greasy, foul-smelling stools daily that are hard to flush. He was diagnosed with diabetes mellitus 8 months ago and has gallstones on a recent ultrasound. His BMI is 21 kg/m². Abdominal examination is normal. CT of the abdomen shows a 3.5-cm enhancing mass in the head of the pancreas with no biliary dilation. Endoscopic ultrasound-guided biopsy shows a well-differentiated neuroendocrine tumor. Imaging with a radiolabeled analog of the hormone secreted by the tumor shows strong uptake in the mass.',
 labs:[['Fasting glucose','186 mg/dL'],['Hemoglobin A1c','7.8%'],['Fecal fat','24 g/24 h (high)'],['Fecal elastase','Low'],['Serum gastrin','Low'],['Serum calcium','9.1 mg/dL'],['Hemoglobin','12.6 g/dL']],
 ask:'A decrease in which of the following best explains this patient\'s gallstones and steatorrhea?',
 c:[
  ['Gastric acid secretion from somatostatin stimulation of parietal cells', 'Somatostatin inhibits, not stimulates, parietal cells, and low acid does not cause steatorrhea or gallstones.'],
  ['Vasoactive intestinal peptide secretion', 'VIP excess causes watery diarrhea; its decrease does not cause steatorrhea.'],
  ['Motilin-driven migrating motor complexes', 'Reduced motilin activity does not explain fat malabsorption.'],
  ['Bile acid reabsorption in the terminal ileum', 'Ileal disease causes bile acid loss, but this tumor is pancreatic and the mechanism is hormonal.'],
  ['Glucagon release from alpha cells', 'Somatostatin does lower glucagon, but low glucagon does not cause steatorrhea or gallstones.'],
  ['Cholecystokinin release and pancreatic enzyme secretion', 'Correct. A somatostatinoma inhibits release of CCK, secretin and pancreatic enzymes, reducing gallbladder contraction (stones) and fat digestion (steatorrhea). Somatostatin also inhibits insulin, causing diabetes.'],
  ['Gastric inhibitory peptide secretion', 'GIP decrease would modestly lower insulin but does not affect enzyme secretion or gallbladder contraction.']
 ], a:5,
 k:'Somatostatin is a broad inhibitor (CCK, secretin, gastrin, insulin, glucagon, GH). Somatostatinoma: diabetes, gallstones, steatorrhea, achlorhydria. Octreotide analog imaging localizes neuroendocrine tumors.'
},
{
 id:'gi37', s:'Gastrointestinal', d:'Microbiology',
 q:'A 33-year-old man who injects heroin comes to the emergency department because of nausea, dark urine and yellow eyes for 5 days. He has had chronic hepatitis B for 6 years and has not been treated. He was well until 2 weeks ago. His temperature is 37.9°C (100.2°F). He has jaundice, tender hepatomegaly and needle tracks on both arms. He is alert and oriented without asterixis. Serologic testing is performed.',
 labs:[['ALT','1,840 U/L'],['AST','1,520 U/L'],['Total bilirubin','8.2 mg/dL'],['INR','1.6'],['HBsAg','Positive'],['IgM anti-HBc','Negative'],['IgG anti-HBc','Positive'],['HBeAg','Negative'],['Anti-HDV IgM','Positive'],['HCV RNA','Not detected'],['Anti-HAV IgM','Negative']],
 ask:'The agent causing this acute illness requires which component from the other virus to replicate?',
 c:[
  ['Host DNA integration provided by HBV', 'HDV does not integrate into host DNA.'],
  ['Hepatitis B surface antigen for its envelope', 'Correct. Hepatitis D is a defective RNA virus that needs HBsAg as its envelope. Superinfection of a chronic HBV carrier, as here, causes severe acute hepatitis and often chronic HDV infection.'],
  ['Hepatitis B X protein for transcription', 'HBx is a transactivator for HBV; HDV does not require it.'],
  ['Hepatitis C NS5B polymerase', 'HDV depends on HBV, not HCV.'],
  ['Hepatitis B reverse transcriptase for genome replication', 'HDV replicates its circular RNA genome with host RNA polymerase II, not HBV polymerase.'],
  ['Hepatitis B e antigen for viral release', 'HBeAg is a secreted marker of replication and is not used by HDV.'],
  ['Hepatitis B core antigen for its capsid', 'HDV has its own delta antigen; it borrows only the surface antigen.']
 ], a:1,
 k:'Hepatitis D: defective RNA virus that needs HBsAg as its envelope. Coinfection (acute HBV + HDV) or superinfection (chronic HBV carrier; worse, more chronicity). IgM anti-HBc negative with HBsAg positive here = chronic HBV with new HDV superinfection.'
},
{
 id:'gi38', s:'Gastrointestinal', d:'Pathology',
 q:'A 76-year-old man comes to the clinic because of trouble swallowing for 1 year. He feels food catch in his throat and sometimes regurgitates undigested food he ate the day before. He coughs during meals and wakes at night choking. His wife complains of his very bad breath. He has lost 4 kg (9 lb). He has had two episodes of pneumonia in the right lower lobe in the past 6 months. He does not smoke. Examination shows a soft fullness on the left side of the neck that gurgles when pressed. A barium swallow is obtained.',
 ex:[{t:'record',title:'Barium swallow report',sections:[{h:'Findings',rows:[['Pouch','A 3-cm contrast-filled pouch arises from the posterior hypopharynx just above the cricopharyngeus muscle and extends to the left'],['Upper esophageal sphincter','Prominent cricopharyngeal bar'],['Esophageal body','Normal peristalsis, no strictures'],['Lower esophageal sphincter','Normal relaxation']]}]}],
 ask:'This pouch most likely herniates through which area?',
 c:[
  ['The mid-esophageal wall near a tuberculous lymph node', 'A traction diverticulum in the mid esophagus is a true diverticulum from mediastinal inflammation.'],
  ['The piriform recess through the inferior laryngeal nerve entry', 'This is not a recognized site of pulsion diverticula.'],
  ['Killian triangle, between the thyropharyngeal and cricopharyngeal parts of the inferior pharyngeal constrictor', 'Correct. Zenker diverticulum is a false (pulsion) diverticulum through Killian triangle, driven by cricopharyngeal dysfunction; it causes dysphagia, regurgitation, halitosis and aspiration.'],
  ['The space between the superior and middle pharyngeal constrictors', 'This is not the classic weak area for pharyngeal pouches.'],
  ['The distal esophagus just above the lower esophageal sphincter', 'This is an epiphrenic diverticulum, associated with distal motility disorders.'],
  ['The thyrohyoid membrane', 'Laryngoceles herniate through this membrane; they are air-filled, not food-filled.'],
  ['The esophageal hiatus of the diaphragm', 'Herniation here is a hiatal hernia of the stomach.']
 ], a:2,
 k:'Zenker diverticulum: false pulsion diverticulum through Killian triangle (above cricopharyngeus) in older adults; dysphagia, regurgitation of old food, halitosis, aspiration, gurgling neck mass.'
},
{
 id:'gi39', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 9-year-old boy is brought to the emergency department because of repeated vomiting for 1 day followed by confusion and combativeness. One week ago he had fever and a blistering rash on his trunk that was diagnosed as varicella. His mother gave him an over-the-counter pain medicine containing aspirin for the fever. He has had no jaundice. Temperature is 37.4°C (99.3°F). He is disoriented and does not follow commands. Pupils are reactive, and there is no papilledema or neck stiffness. The liver is mildly enlarged. CT of the head shows diffuse cerebral edema. Lumbar puncture shows normal cell counts. A liver biopsy is later obtained.',
 labs:[['Glucose','48 mg/dL'],['Ammonia','224 µmol/L (high)'],['AST','420 U/L'],['ALT','388 U/L'],['Total bilirubin','1.0 mg/dL'],['Prothrombin time','18 s'],['CSF leukocytes','2/mm³']],
 ask:'Liver biopsy is most likely to show which finding, and by what mechanism?',
 c:[
  ['Periportal PAS-positive globules from misfolded protein', 'This is alpha-1 antitrypsin deficiency.'],
  ['Copper deposition from failed biliary excretion', 'This is Wilson disease.'],
  ['Macrovesicular fat from increased NADH from ethanol metabolism', 'This is alcoholic steatosis.'],
  ['Microvesicular fat from mitochondrial injury that impairs beta-oxidation', 'Correct. Reye syndrome follows aspirin use during a viral illness (varicella, influenza). Salicylate metabolites damage mitochondria, impairing beta-oxidation and the urea cycle; the liver shows microvesicular steatosis, with hypoglycemia, hyperammonemia and cerebral edema.'],
  ['Portal lymphocytic infiltrate with interface hepatitis', 'This suggests viral or autoimmune hepatitis.'],
  ['Centrilobular necrosis from NAPQI accumulation', 'This is acetaminophen toxicity.'],
  ['Bridging fibrosis with regenerative nodules', 'This is cirrhosis, which does not develop in days.']
 ], a:3,
 k:'Reye syndrome: aspirin in a child with viral illness (VZV, influenza) → mitochondrial injury → microvesicular steatosis, hypoglycemia, hyperammonemia, encephalopathy with cerebral edema. Avoid aspirin in children (except Kawasaki).'
},
{
 id:'gi40', s:'Gastrointestinal', d:'Physiology',
 q:'A 61-year-old man with familial hypercholesterolemia cannot take statins because of severe myopathy. His physician starts a powdered resin that he mixes with juice. Over 3 months his LDL falls by 20%, but his triglycerides rise from 160 to 230 mg/dL, and he has bloating and constipation. He later has a low vitamin K–dependent clotting factor level, and his levothyroxine dose needs adjustment because absorption fell. Liver biopsy studies in similar patients show increased activity of an enzyme in hepatocytes.',
 ask:'Which hepatic enzyme becomes more active, and why does LDL fall?',
 c:[
  ['Acyl-CoA cholesterol acyltransferase is inhibited, reducing cholesterol storage', 'Not the main mechanism.'],
  ['NPC1L1 is blocked, reducing cholesterol absorption', 'That is ezetimibe.'],
  ['Lipoprotein lipase is activated, clearing triglycerides', 'Triglycerides rose.'],
  ['HMG-CoA reductase is inhibited, lowering cholesterol synthesis', 'Synthesis actually increases as a compensation.'],
  ['Cholesterol 7α-hydroxylase: the resin binds bile acids and interrupts their enterohepatic recirculation, so the liver converts more cholesterol to bile acids and upregulates LDL receptors', 'Correct. About 95% of bile acids are reabsorbed in the terminal ileum (ASBT) and return to the liver, where they suppress cholesterol 7α-hydroxylase (CYP7A1, rate limiting) via FXR. Bile acid sequestrants (cholestyramine, colesevelam) bind bile acids in the gut, so the liver makes more bile acids from cholesterol, depleting hepatic cholesterol and increasing LDL receptor expression. Side effects: raised triglycerides, GI upset, reduced absorption of fat-soluble vitamins and drugs (warfarin, levothyroxine, digoxin).'],
  ['PCSK9 is inhibited, preserving LDL receptors', 'That is a monoclonal antibody effect.']
 ], a:4,
 k:'Bile acid sequestrants: block enterohepatic recirculation → ↑7α-hydroxylase (CYP7A1) → ↓hepatic cholesterol → ↑LDL receptors; ↑TG, GI effects, ↓drug/vitamin absorption.'
},
{
 id:'gi41', s:'Gastrointestinal', d:'Pathology',
 q:'A 41-year-old man is admitted to the burn unit after a house fire with partial- and full-thickness burns over 45% of his body surface area. He is intubated, receives aggressive fluid resuscitation and requires norepinephrine for 2 days. On hospital day 4, his hemoglobin falls from 12.8 to 9.1 g/dL and nasogastric aspirate shows coffee-ground material. He has not received NSAIDs. He has no history of peptic ulcer disease. Upper endoscopy shows multiple shallow erosions and small ulcers in the proximal stomach and duodenum.',
 labs:[['Hemoglobin','9.1 g/dL'],['Platelet count','142,000/mm³'],['INR','1.2'],['BUN','38 mg/dL'],['Creatinine','1.0 mg/dL'],['Lactate','2.8 mmol/L']],
 ask:'Which mechanism most likely caused these lesions?',
 c:[
  ['Vagal stimulation causing gastric acid hypersecretion (Cushing ulcer)', 'Cushing ulcers follow brain injury or raised intracranial pressure, not burns.'],
  ['Cytomegalovirus infection of the mucosa', 'CMV ulcers occur in immunosuppressed patients and take longer to appear.'],
  ['Decreased prostaglandin synthesis from cyclooxygenase inhibition', 'He has not taken NSAIDs.'],
  ['Gastrin-secreting tumor', 'Zollinger-Ellison causes refractory, often distal ulcers unrelated to acute stress.'],
  ['Helicobacter pylori urease activity', 'H pylori causes chronic ulcers, not acute multiple erosions after a burn.'],
  ['Bile reflux after surgery', 'He has had no gastric surgery.'],
  ['Reduced plasma volume causing mucosal ischemia and sloughing (Curling ulcer)', 'Correct. Severe burns cause hypovolemia and splanchnic hypoperfusion, leading to mucosal ischemia and stress erosions (Curling ulcers). Prophylaxis with acid suppression is used in high-risk ICU patients.']
 ], a:6,
 k:'Stress ulcers: Curling ulcer (burns, hypovolemia → mucosal ischemia); Cushing ulcer (brain injury → vagal stimulation → increased acid). NSAIDs cause gastritis via loss of prostaglandin protection.'
},
{
 id:'gi42', s:'Gastrointestinal', d:'Histology',
 q:'A 63-year-old woman comes to the clinic because of fatigue, tingling in her feet and unsteadiness in the dark for 6 months. She has hypothyroidism treated with levothyroxine and vitiligo. She eats a varied diet including meat. Her tongue is smooth and red. Vibration and position sense are reduced in both feet, and the Romberg sign is positive. Upper endoscopy shows thin gastric mucosa in the fundus and body with visible submucosal vessels; the antrum looks normal. Biopsies are taken.',
 labs:[['Hemoglobin','9.6 g/dL'],['MCV','118 fL'],['Vitamin B12','96 pg/mL (low)'],['Methylmalonic acid','High'],['Serum gastrin','820 pg/mL (high)'],['Anti-intrinsic factor antibodies','Positive'],['Anti-parietal cell antibodies','Positive']],
 ask:'Biopsy of the gastric body is most likely to show which finding?',
 c:[
  ['Curved gram-negative rods on the surface of the antral mucosa', 'H pylori gastritis usually starts in the antrum and is not associated with anti-intrinsic factor antibodies.'],
  ['Hyperplasia of parietal cells with thick gastric folds', 'Parietal cell hyperplasia is seen with gastrinoma, where acid is high.'],
  ['Superficial erosions with hemorrhage and no inflammation', 'This is acute erosive gastropathy, as from NSAIDs or stress.'],
  ['Signet ring cells infiltrating the wall', 'This is diffuse gastric carcinoma.'],
  ['Loss of parietal cells with lymphoplasmacytic infiltrate and intestinal metaplasia', 'Correct. Autoimmune atrophic gastritis destroys parietal cells in the body and fundus (sparing the antrum), causing achlorhydria, high gastrin from G-cell stimulation, intrinsic factor loss and B12 deficiency. Intestinal metaplasia raises cancer risk.'],
  ['Giant rugal folds with foveolar hyperplasia and loss of parietal cells', 'This is Ménétrier disease, a protein-losing gastropathy.'],
  ['Noncaseating granulomas in the lamina propria', 'Granulomatous gastritis suggests Crohn disease or sarcoidosis.']
 ], a:4,
 k:'Autoimmune (type A) atrophic gastritis: body/fundus parietal cell loss, anti-parietal cell and anti-IF antibodies, achlorhydria, high gastrin (can cause ECL hyperplasia/carcinoids), B12 deficiency, increased gastric adenocarcinoma risk.'
},
{
 id:'gp33', s:'General principles', d:'Behavioral science',
 q:'A mother brings her son to the clinic for a well-child visit. He was born at term after an uncomplicated pregnancy. She reports that he smiles when people talk to him, turns toward voices and holds his head up steadily when sitting with support. He laughs and squeals but does not yet babble consonant sounds like "ba" or "da." He rolls from his tummy to his back but not yet from back to front. He reaches for toys and brings his hands together at midline, but he cannot sit without support and does not transfer objects from hand to hand. He does not seem bothered by strangers. His growth is along the 50th percentile. The physical examination is normal, and the physician concludes his development is normal.',
 ex:[{t:'table',title:'Growth chart summary',head:['Measure','Value','Percentile'],rows:[['Weight','6.4 kg','50th'],['Length','62 cm','50th'],['Head circumference','40.5 cm','50th']]}],
 ask:'This boy is most likely at which age?',
 c:[
  ['2 months', 'A 2-month-old smiles socially and coos but does not roll over or reach for toys.'],
  ['6 months', 'By 6 months infants sit with little support, transfer objects and babble consonants.'],
  ['1 month', 'A 1-month-old lifts the head briefly when prone and does not yet roll, reach or laugh.'],
  ['4 months', 'Correct. At 4 months infants hold the head steady, roll front to back, reach for objects, bring hands to midline and laugh; they do not yet sit alone, transfer objects or show stranger anxiety.'],
  ['9 months', 'By 9 months infants sit well, crawl, use a pincer grasp and show stranger anxiety.'],
  ['15 months', 'By 15 months toddlers walk alone and use several words.'],
  ['12 months', 'By 12 months infants walk with support, say a few words and point.']
 ], a:3,
 k:'Milestones: 2 mo social smile, coos; 4 mo rolls front-to-back, reaches, laughs, steady head; 6 mo sits with support, transfers, babbles; 9 mo pincer grasp, stranger anxiety, crawls; 12 mo walks, first words.'
},
{
 id:'gp34', s:'General principles', d:'Pathology',
 q:'A 49-year-old woman comes to the clinic because of itching and yellow eyes for 2 weeks. Five weeks ago she was treated for a sinus infection with amoxicillin-clavulanate for 10 days. She has had no fever, abdominal pain or weight loss. She drinks no alcohol. She has no history of liver disease. Temperature is normal. She has scleral icterus and excoriations on her arms. The liver is not enlarged or tender. Abdominal ultrasound shows a normal gallbladder and no bile duct dilation.',
 labs:[['Total bilirubin','6.8 mg/dL'],['Direct bilirubin','5.4 mg/dL'],['Alkaline phosphatase','648 U/L'],['ALT','96 U/L'],['AST','78 U/L'],['INR','1.0'],['Antimitochondrial antibody','Negative'],['Hepatitis serologies','Negative']],
 ask:'Which pattern of liver injury is this most likely, and what does liver biopsy show?',
 c:[
  ['Hepatic adenoma', 'Adenomas are associated with oral contraceptives and do not cause cholestasis.'],
  ['Microvesicular steatosis from mitochondrial damage', 'This is seen with valproate, tetracyclines or aspirin in Reye syndrome.'],
  ['Sinusoidal obstruction with centrilobular congestion', 'This follows pyrrolizidine alkaloids or stem cell transplant conditioning.'],
  ['Hepatocellular injury with centrilobular necrosis', 'This pattern (very high ALT) occurs with acetaminophen or ischemic injury.'],
  ['Florid duct lesion with granulomatous destruction of interlobular ducts', 'This is primary biliary cholangitis, with positive antimitochondrial antibody.'],
  ['Granulomatous hepatitis', 'Granulomas are associated with drugs such as allopurinol or with sarcoidosis.'],
  ['Cholestatic injury with bile plugs in canaliculi and little hepatocyte necrosis', 'Correct. Amoxicillin-clavulanate is a leading cause of drug-induced cholestatic or mixed liver injury, often appearing weeks after the drug is stopped; biopsy shows canalicular bile plugs with minimal necrosis.']
 ], a:6,
 k:'Drug-induced liver injury patterns: hepatocellular (acetaminophen, isoniazid), cholestatic (amoxicillin-clavulanate, anabolic steroids, OCPs, chlorpromazine), microvesicular steatosis (valproate, tetracycline), granulomatous (allopurinol). R ratio = (ALT/ULN)/(ALP/ULN).'
},
{
 id:'gp35', s:'General principles', d:'Pharmacology',
 q:'A pharmacology laboratory studies contraction of isolated guinea pig ileum in response to increasing concentrations of acetylcholine. A control dose-response curve is obtained. The experiment is then repeated in the presence of a fixed concentration of drug X. Washing the tissue for 2 hours does not restore the control response. Results are shown.',
 ex:[{t:'line',title:'Ileal contraction vs acetylcholine concentration',x:{label:'log [acetylcholine] (M)',min:-9,max:-4,step:1},y:{label:'Contraction (% of control maximum)',min:0,max:100,step:20},series:[{name:'Control',pts:[[-9,2],[-8,12],[-7,50],[-6,88],[-5,99],[-4,100]],dots:true},{name:'With drug X',pts:[[-9,1],[-8,6],[-7,25],[-6,44],[-5,49],[-4,50]],dots:true,dash:true}]}],
 ask:'Drug X most likely acts as which type of drug?',
 c:[
  ['Partial agonist acting alone', 'A partial agonist alone would produce some response even without acetylcholine.'],
  ['Positive allosteric modulator', 'A positive modulator increases potency or efficacy.'],
  ['Noncompetitive (irreversible) antagonist', 'Correct. A noncompetitive antagonist lowers the maximal response (efficacy) without changing EC50 much, and high agonist concentrations cannot overcome it. Lack of recovery after washing suggests irreversible binding.'],
  ['Full agonist', 'A full agonist would add to, not reduce, the response.'],
  ['Physiologic antagonist acting on a different receptor', 'This is possible in principle, but lack of washout and a fixed-concentration ceiling fits irreversible receptor blockade.'],
  ['Inverse agonist', 'An inverse agonist reduces constitutive activity, not the maximal agonist response.'],
  ['Competitive antagonist', 'A competitive antagonist shifts the curve to the right with the same maximum.']
 ], a:2,
 k:'Noncompetitive antagonist: lowers Emax, EC50 unchanged, not overcome by more agonist. Competitive antagonist: rightward shift, same Emax. Partial agonist: lower Emax alone, can antagonize a full agonist.'
},
{
 id:'gp36', s:'General principles', d:'Microbiology',
 q:'A 62-year-old man comes to the emergency department because of 10 watery stools daily for 4 days with crampy lower abdominal pain. Two weeks ago he completed a course of clindamycin for a dental abscess. His temperature is 38.4°C (101.1°F) and pulse is 104/min. The abdomen is diffusely tender without guarding. Stool testing is positive for a toxin-producing organism. He is treated with oral fidaxomicin and improves. While he is hospitalized, the infection control team reminds staff that alcohol-based hand rub, which is used for most other organisms on the ward, is not adequate after caring for him, and that room surfaces must be cleaned with a sporicidal agent such as dilute bleach.',
 labs:[['Leukocyte count','18,600/mm³'],['Creatinine','1.4 mg/dL (baseline 0.9)'],['Stool glutamate dehydrogenase antigen','Positive'],['Stool toxin A/B','Positive'],['Lactate','1.6 mmol/L']],
 ask:'Which feature of the organism best explains these infection-control measures?',
 c:[
  ['It forms endospores with a keratin-like coat and dipicolinic acid that resist alcohol and drying', 'Correct. Clostridioides difficile is a spore-forming gram-positive rod. Spores (with a dense coat, dipicolinic acid and calcium) survive alcohol, heat and drying, so soap-and-water handwashing and sporicidal cleaners are required.'],
  ['It lacks a cell wall', 'Mycoplasma lacks a cell wall; C difficile has peptidoglycan.'],
  ['It has mycolic acids in its cell wall', 'Mycolic acids are found in mycobacteria and Nocardia.'],
  ['It produces biofilm on catheters', 'Biofilm explains device infections, not resistance to hand rub on skin.'],
  ['It has a polysaccharide capsule that blocks phagocytosis', 'A capsule helps evade host defenses but does not make it resistant to alcohol.'],
  ['It is an obligate intracellular organism', 'C difficile grows outside cells in the colon.'],
  ['It has an outer membrane with lipopolysaccharide', 'C difficile is gram positive and lacks an outer membrane.']
 ], a:0,
 k:'Spore-forming bacteria: Bacillus and Clostridium (including C difficile). Spores resist alcohol, heat, drying; require soap and water and sporicidal agents (bleach) or autoclaving.'
},
{
 id:'gp37', s:'General principles', d:'Histology',
 q:'A 34-year-old man who recently immigrated from a region with high tuberculosis prevalence comes to the clinic because of cough for 3 months, night sweats and weight loss of 7 kg (15 lb). He lives in a crowded shelter. Temperature is 38.1°C (100.6°F). There are crackles over the right upper lung field. Chest x-ray shows a cavitary lesion in the right upper lobe. Bronchoscopy is performed, and a biopsy specimen of the cavity wall is obtained.',
 labs:[['Sputum acid-fast smear','Positive (3+)'],['HIV test','Negative'],['Leukocyte count','9,200/mm³'],['Interferon-gamma release assay','Positive']],
 ask:'Microscopy of the cavity wall most likely shows which finding?',
 c:[
  ['Neutrophil-rich liquid debris with digested tissue', 'This is liquefactive necrosis, as in abscesses.'],
  ['Central amorphous, granular pink debris with no cell outlines surrounded by epithelioid macrophages and Langhans giant cells', 'Correct. Caseous necrosis is a cheese-like mix of coagulation and liquefaction; on histology it appears as structureless granular eosinophilic material rimmed by a granuloma.'],
  ['Sheets of foamy macrophages filled with organisms', 'This is seen in lepromatous leprosy or Mycobacterium avium in advanced HIV.'],
  ['Preserved ghost outlines of cells with eosinophilic cytoplasm and no nuclei', 'This is coagulative necrosis, as in infarcts.'],
  ['Bright pink smudgy material in vessel walls with neutrophils', 'This is fibrinoid necrosis in vasculitis.'],
  ['Noncaseating granulomas with asteroid bodies', 'This suggests sarcoidosis.'],
  ['Chalky basophilic deposits with outlines of fat cells', 'This is fat necrosis.']
 ], a:1,
 k:'Caseous necrosis: amorphous granular eosinophilic debris without cell outlines, within granulomas; classic in tuberculosis and systemic fungi (e.g., histoplasmosis).'
},
{
 id:'gp38', s:'General principles', d:'Physiology',
 q:'In a physiology laboratory, an anesthetized dog has a resting heart rate of 85/min and blood pressure of 120/80 mm Hg. A drug that blocks nicotinic acetylcholine receptors at autonomic ganglia but not at the neuromuscular junction is given intravenously. Before the drug, injection of norepinephrine raised the mean arterial pressure and caused reflex bradycardia. After the drug is given, the dog\'s heart rate is measured at rest and again after norepinephrine.',
 labs:[['Heart rate before ganglionic blocker','85/min'],['Heart rate after ganglionic blocker','118/min'],['Mean arterial pressure after blocker','68 mm Hg'],['Pupil size after blocker','Mildly dilated']],
 ask:'Which best explains the rise in resting heart rate after the ganglionic blocker, and what happens to the heart rate response to norepinephrine?',
 c:[
  ['The heart is under predominant sympathetic tone, and the reflex bradycardia is enhanced', 'Vascular tone is sympathetic dominant (blood pressure falls), but the heart rate is vagal dominant.'],
  ['The drug blocks the neuromuscular junction, causing respiratory acidosis and tachycardia', 'The drug was chosen to spare the neuromuscular junction.'],
  ['The drug directly stimulates β1 receptors, and the reflex is unchanged', 'A ganglionic blocker does not stimulate adrenergic receptors.'],
  ['The drug blocks muscarinic receptors on the SA node, and the reflex is unchanged', 'The drug acts at nicotinic ganglionic receptors, and baroreflexes need ganglia.'],
  ['Hypotension activates the baroreceptor reflex, which raises the heart rate through sympathetic nerves', 'The reflex cannot work through blocked ganglia.'],
  ['The heart is normally under predominant parasympathetic tone, and the reflex bradycardia to norepinephrine is lost', 'Correct. Ganglionic blockers remove both sympathetic and parasympathetic outflow. Each organ moves away from its dominant tone; for the SA node that is vagal tone, so heart rate rises. Baroreflex responses need ganglia, so reflex bradycardia is abolished and norepinephrine may even raise the rate directly via β1.'],
  ['Adrenal medullary release of epinephrine increases, and the reflex is unchanged', 'Adrenal chromaffin cells have nicotinic receptors, so their release falls.']
 ], a:5,
 k:'Ganglionic blockers (hexamethonium, mecamylamine) remove the dominant autonomic tone: heart (vagal) → tachycardia; arterioles/veins (sympathetic) → hypotension; also block baroreflexes. They prevent reflex bradycardia to norepinephrine.'
},
{
 id:'gp39', s:'General principles', d:'Pharmacology',
 q:'A pharmacologist compares three investigational analgesics in a validated rat tail-flick model. Each drug is given at increasing doses, and the percentage of maximal possible analgesic effect is recorded. The results are shown.',
 ex:[{t:'line',title:'Analgesic effect vs dose',x:{label:'log dose (mg/kg)',min:-2,max:2,step:1},y:{label:'Effect (% of maximum possible)',min:0,max:100,step:20},series:[{name:'Drug A',pts:[[-2,5],[-1.5,20],[-1,50],[-0.5,80],[0,95],[1,98]],dots:true},{name:'Drug B',pts:[[-1,5],[-0.5,20],[0,50],[0.5,80],[1,95],[2,98]],dots:true,dash:true},{name:'Drug C',pts:[[-2,3],[-1.5,12],[-1,30],[-0.5,48],[0,58],[1,60]],dots:true}]}],
 labs:[['Drug A ED50','0.1 mg/kg'],['Drug B ED50','1 mg/kg'],['Drug C ED50','About 0.2 mg/kg'],['Maximal effect A / B / C','98% / 98% / 60%']],
 ask:'Which statement best compares these drugs?',
 c:[
  ['Drug C is the most efficacious because it acts at the lowest doses', 'C has a low ED50 but the lowest maximal effect.'],
  ['Potency and efficacy of drugs A and B are equal', 'Their efficacy is equal, but potency differs 10-fold.'],
  ['Drug B is more potent than drug A because it reaches the same maximum', 'Same maximum means equal efficacy, not greater potency; B needs a higher dose.'],
  ['Drug A is more efficacious than drug B', 'A and B have the same maximal effect.'],
  ['Drug A is more potent than drug B, and drug A is more efficacious than drug C', 'Correct. Potency reflects the dose needed for a given effect (ED50): A needs a 10-fold lower dose than B. Efficacy is the maximal effect: A and B reach about 98%, while C plateaus near 60%, as with a partial agonist.'],
  ['Drug C is a competitive antagonist of drugs A and B', 'C produces an effect by itself, so it is not a pure antagonist.'],
  ['Drug B has a higher therapeutic index than drug A', 'Therapeutic index requires toxicity data, which is not shown.']
 ], a:4,
 k:'Potency = dose for a given effect (ED50; left shift = more potent). Efficacy = maximal effect (Emax; height of plateau). Partial agonists have lower efficacy regardless of potency.'
},
{
 id:'gp40', s:'General principles', d:'Pathology',
 q:'A 36-year-old woman comes to the emergency department because of fever, chills and a very sore throat for 2 days. Seven weeks ago she was diagnosed with Graves disease and started on methimazole 30 mg daily. Her temperature is 39.6°C (103.3°F), pulse is 112/min and blood pressure is 108/66 mm Hg. There are ulcers on the tonsils and soft palate. She has a diffuse nontender goiter. The rest of the examination is normal.',
 labs:[['Leukocyte count','900/mm³'],['Absolute neutrophil count','90/mm³'],['Hemoglobin','12.4 g/dL'],['Platelet count','224,000/mm³'],['Free T4','2.1 ng/dL'],['ALT','34 U/L']],
 ask:'In addition to stopping methimazole, which is the most appropriate next step?',
 c:[
  ['Transfuse granulocytes', 'Granulocyte transfusion is rarely used and is not the first step.'],
  ['Perform a bone marrow biopsy before treatment', 'Treatment should not be delayed for marrow examination.'],
  ['Restart methimazole at a lower dose when the fever resolves', 'Agranulocytosis is a contraindication to further thionamide use.'],
  ['Obtain blood cultures and start broad-spectrum intravenous antibiotics', 'Correct. Methimazole-induced agranulocytosis with fever is a medical emergency; the drug is stopped, cultures are drawn, and broad-spectrum antibiotics are started (with G-CSF in some cases). Propylthiouracil is not a safe switch because of cross-reactivity.'],
  ['Begin high-dose glucocorticoids', 'Steroids do not treat agranulocytosis and increase infection risk.'],
  ['Give a throat swab for rapid streptococcal antigen and treat only if positive', 'Fever with neutropenia needs empiric broad-spectrum therapy without waiting.'],
  ['Switch to propylthiouracil', 'Agranulocytosis can recur with propylthiouracil; both thionamides are avoided.']
 ], a:3,
 k:'Drug-induced agranulocytosis (ANC <500): thionamides, clozapine, carbamazepine, sulfa drugs, dapsone, colchicine. Presents with fever and sore throat; stop drug, culture, broad-spectrum antibiotics.'
},
{
 id:'gp41', s:'General principles', d:'Pharmacology',
 q:'A 48-year-old man with heart failure with reduced ejection fraction is admitted for low cardiac output with cool extremities and rising creatinine. He is started on a continuous infusion of dobutamine at 5 µg/kg/min. Over the first 6 hours, his cardiac index rises from 1.6 to 2.4 L/min/m² and urine output improves. By 72 hours, without any change in dose, cardiac index has fallen back to 1.9 L/min/m². Echocardiography shows no new valve disease or effusion, and there is no infection.',
 labs:[['Cardiac index at 0 h','1.6 L/min/m²'],['Cardiac index at 6 h','2.4 L/min/m²'],['Cardiac index at 72 h','1.9 L/min/m²'],['Dobutamine dose','5 µg/kg/min throughout'],['Potassium','4.2 mEq/L'],['Creatinine','1.6 mg/dL']],
 ask:'Which is the most likely mechanism of the waning response?',
 c:[
  ['Formation of antibodies to dobutamine', 'Small-molecule catecholamines do not trigger neutralizing antibodies.'],
  ['Increased Gi protein activity from α2 stimulation', 'Dobutamine acts mainly on β1 receptors.'],
  ['Depletion of stored norepinephrine from nerve terminals', 'This explains tachyphylaxis to indirect sympathomimetics (e.g., ephedrine), not a direct agonist like dobutamine.'],
  ['Increased expression of β1 receptors', 'Upregulation would increase the response.'],
  ['Induction of hepatic enzymes that metabolize dobutamine', 'The dose is continuous and the effect, not the level, fades; pharmacokinetic tolerance is not the main cause.'],
  ['β-adrenergic receptor phosphorylation by GRK, binding of β-arrestin and internalization of receptors', 'Correct. Continuous agonist exposure leads to receptor desensitization: G protein-coupled receptor kinases phosphorylate the receptor, β-arrestin uncouples it from Gs and promotes internalization, and receptor number falls over time (downregulation).'],
  ['Saturation of plasma protein binding sites', 'Protein binding does not explain loss of effect at constant dose.']
 ], a:5,
 k:'Tachyphylaxis/tolerance to direct β-agonists: GRK phosphorylation → β-arrestin uncoupling → internalization → downregulation. Indirect sympathomimetics show tachyphylaxis from transmitter depletion.'
},
{
 id:'gp42', s:'General principles', d:'Pharmacology',
 q:'A 38-year-old man with HIV has virologic failure on two previous antiretroviral regimens because of multiple resistance mutations in reverse transcriptase and protease. His CD4 count is 210/µL and viral load is 48,000 copies/mL. His infectious disease physician considers adding a drug that does not act on any viral enzyme. Before prescribing it, the physician orders a tropism assay, which shows that his virus uses only one host coreceptor to enter cells, and not CXCR4. He mentions that his brother was told he carries a gene variant that makes him "resistant to HIV" and asks whether this is related.',
 ask:'Which statement best describes the drug and why the assay was needed?',
 c:[
  ['Enfuvirtide binds gp41 and prevents fusion, so it works only against CXCR4-tropic virus', 'Enfuvirtide works regardless of tropism; the tropism test is needed for CCR5 antagonists.'],
  ['Maraviroc binds the host chemokine receptor CCR5 and blocks gp120 from using it, so it works only against CCR5-tropic virus; people homozygous for the CCR5-Δ32 deletion are largely protected from CCR5-tropic HIV', 'Correct. HIV gp120 binds CD4 and then a coreceptor, CCR5 (common early) or CXCR4 (often later). Gp41 then mediates fusion. Maraviroc is a CCR5 antagonist that targets a host protein, so a tropism assay must show CCR5-only virus first. Enfuvirtide blocks gp41 fusion, and ibalizumab binds CD4. Homozygous CCR5-Δ32 confers strong resistance to CCR5-tropic infection.'],
  ['Maraviroc binds CD4 and blocks attachment of gp120 to T cells', 'Ibalizumab, not maraviroc, binds CD4.'],
  ['The drug blocks host CYP3A4 to boost levels of other antiretrovirals', 'That describes ritonavir or cobicistat boosting.'],
  ['The drug blocks CXCR4, so it works only in late-stage disease', 'No approved antiretroviral targets CXCR4.'],
  ['The drug inhibits viral neuraminidase, preventing release of new virions', 'Neuraminidase inhibitors treat influenza.'],
  ['Raltegravir blocks integrase, so the assay checks for integrase mutations', 'Integrase inhibitors act on a viral enzyme; a tropism assay does not assess integrase.']
 ], a:1,
 k:'HIV entry: gp120 binds CD4 + CCR5 or CXCR4; gp41 fusion. Maraviroc = CCR5 antagonist (needs tropism assay); enfuvirtide = gp41; CCR5-Δ32 homozygotes resistant.'
},
{
 id:'gp43', s:'General principles', d:'Pathology',
 q:'A 58-year-old man with diabetes had a large sacral pressure ulcer surgically debrided down to healthy tissue 3 weeks ago, leaving a 6 × 5-cm open wound that has been left to heal without closure. On examination, the base of the wound is filled with moist, beefy-red, granular tissue that bleeds easily, and the wound edges have moved inward so the wound now measures 4 × 3 cm. A biopsy of the wound base shows many new thin-walled capillaries, fibroblasts, a loose matrix and scattered macrophages. Some spindle cells contain bundles of α-smooth muscle actin. A separate surgical incision on his abdomen, closed with sutures at the same time, has healed with a thin linear scar.',
 ask:'Which cells are mainly responsible for the shrinking size of the open wound?',
 c:[
  ['Myofibroblasts, fibroblasts with smooth muscle features that contract and pull the wound edges together during healing by secondary intention', 'Correct. Large open wounds heal by secondary intention: more inflammation, abundant granulation tissue (new capillaries from VEGF and FGF, fibroblasts, loose type III collagen) and wound contraction by myofibroblasts containing α-smooth muscle actin. Type III collagen is later replaced by type I, and tensile strength reaches about 70–80% of normal by 3 months. Sutured incisions heal by primary intention with little granulation tissue and a thin scar. Diabetes, infection, poor perfusion, glucocorticoids and vitamin C or zinc deficiency slow healing.'],
  ['Endothelial cells forming new capillaries', 'Angiogenesis supplies the granulation tissue but does not produce contraction.'],
  ['Mast cells releasing histamine', 'Mast cells add to early inflammation, not contraction.'],
  ['Neutrophils, which release proteases that pull tissue together', 'Neutrophils clear debris in the first days; they do not contract wounds.'],
  ['Platelets releasing PDGF in the clot', 'Platelets act early; PDGF recruits fibroblasts, but contraction comes from myofibroblasts.'],
  ['Keratinocytes migrating across the surface', 'Re-epithelialization covers the wound but does not shrink it.'],
  ['Osteoblasts laying down mineralized matrix', 'Osteoblasts form bone, not soft tissue scar.']
 ], a:0,
 k:'Wound healing: primary intention (sutured, thin scar) vs secondary (open wound: granulation tissue, myofibroblast contraction with α-SMA); type III → type I collagen; ~70–80% strength by 3 months.'
},
{
 id:'gp44', s:'General principles', d:'Pharmacology',
 q:'A researcher studies isolated rat vascular smooth muscle cells. Cells are exposed to phenylephrine, and changes in intracellular messengers are measured within 30 seconds. A second group is pretreated with a phospholipase C inhibitor before phenylephrine. A third group is given isoproterenol, and a fourth group is given clonidine after forskolin.',
 ex:[{t:'table',title:'Change in second messengers after drug exposure',head:['Condition','IP3','Cytosolic Ca²⁺','cAMP'],rows:[['Phenylephrine','↑↑','↑↑','No change'],['PLC inhibitor + phenylephrine','No change','No change','No change'],['Isoproterenol','No change','Slight ↓','↑↑'],['Forskolin + clonidine','No change','No change','↑ (less than forskolin alone)']]}],
 ask:'The receptor activated by phenylephrine most likely signals through which pathway?',
 c:[
  ['A receptor tyrosine kinase activating MAP kinase', 'Insulin and growth factor receptors use this pathway.'],
  ['Guanylyl cyclase that raises cGMP', 'Nitric oxide and natriuretic peptides act through cGMP, causing relaxation.'],
  ['Gq activating phospholipase C, which forms IP3 and DAG and raises cytosolic calcium', 'Correct. α1 receptors couple to Gq, which activates phospholipase C, cleaving PIP2 into IP3 (releases Ca²⁺ from the sarcoplasmic reticulum) and DAG (activates protein kinase C), causing vasoconstriction.'],
  ['Gi inhibiting adenylyl cyclase, which lowers cAMP', 'This describes α2 receptors (clonidine row).'],
  ['A JAK-STAT cytokine receptor', 'This is used by growth hormone, prolactin and cytokines.'],
  ['Gs activating adenylyl cyclase, which raises cAMP', 'This describes β receptors (isoproterenol row).'],
  ['A ligand-gated sodium channel', 'Nicotinic receptors are ion channels; phenylephrine acts on a G protein-coupled receptor.']
 ], a:2,
 k:'GPCR classes: Gq (α1, H1, M1/M3, V1, AT1) → PLC → IP3/DAG → Ca²⁺/PKC; Gs (β1, β2, D1, H2, V2) → ↑cAMP; Gi (α2, M2, D2) → ↓cAMP.'
},
{
 id:'hm27', s:'Heme & onc', d:'Pharmacology',
 q:'A 56-year-old woman with metastatic breast cancer is being treated with an intravenous drug derived from the bark of the Pacific yew tree, given every 3 weeks with premedication including dexamethasone and diphenhydramine. After the fourth cycle she reports numbness and burning in a stocking-glove distribution on both hands and feet. She also had a flushing reaction with wheezing during her first infusion, which resolved after the infusion was slowed. Ankle reflexes are absent, and vibration sense is reduced in the toes. Laboratory studies before this cycle are shown.',
 labs:[['Leukocyte count','2,900/mm³'],['Absolute neutrophil count','1,100/mm³'],['Hemoglobin','10.6 g/dL'],['Platelet count','168,000/mm³'],['ALT','28 U/L'],['Creatinine','0.8 mg/dL']],
 ask:'This drug kills tumor cells by which mechanism?',
 c:[
  ['Cross-linking DNA strands', 'Alkylating agents and platinum compounds cross-link DNA.'],
  ['Blocking estrogen receptors in breast tissue', 'This is tamoxifen; it does not cause this neuropathy pattern or need premedication.'],
  ['Inhibiting thymidylate synthase', 'This is 5-fluorouracil.'],
  ['Inhibiting topoisomerase II', 'Etoposide and anthracyclines act this way.'],
  ['Stabilizing polymerized microtubules so the mitotic spindle cannot break down, arresting cells in M phase', 'Correct. Paclitaxel (a taxane) binds β-tubulin and prevents microtubule depolymerization, blocking mitosis. Adverse effects: myelosuppression, peripheral neuropathy and hypersensitivity (partly from its vehicle, needing premedication).'],
  ['Preventing tubulin polymerization', 'This is the mechanism of vincristine and vinblastine.'],
  ['Inhibiting HER2 tyrosine kinase signaling', 'Trastuzumab targets HER2 and causes cardiotoxicity.']
 ], a:4,
 k:'Taxanes (paclitaxel, docetaxel): stabilize microtubules → M-phase arrest. Toxicity: myelosuppression, neuropathy, hypersensitivity. Contrast vinca alkaloids: inhibit polymerization.'
},
{
 id:'hm28', s:'Heme & onc', d:'Microbiology',
 q:'A 7-year-old boy with hereditary spherocytosis is brought to the emergency department because of extreme tiredness and pallor for 3 days. Ten days ago he had a low-grade fever and runny nose, and his younger sister now has bright red cheeks and a lacy rash on her arms. His baseline hemoglobin is about 10 g/dL. His pulse is 136/min and blood pressure is 94/56 mm Hg. He has pale conjunctivae, a systolic flow murmur and splenomegaly. There is no jaundice beyond his usual mild icterus.',
 labs:[['Hemoglobin','4.2 g/dL'],['Reticulocyte count','0.1% (baseline 8%)'],['Leukocyte count','6,200/mm³'],['Platelet count','212,000/mm³'],['Total bilirubin','1.4 mg/dL'],['LDH','260 U/L'],['MCHC','37.5 g/dL']],
 ask:'The infecting agent most likely causes this crisis by which mechanism?',
 c:[
  ['Infecting B lymphocytes through CD21', 'This is Epstein-Barr virus.'],
  ['Inducing folate deficiency from increased demand', 'Folate deficiency develops more slowly and causes macrocytosis.'],
  ['Increasing splenic sequestration of red cells', 'Sequestration crisis causes falling hemoglobin with a rising reticulocyte count and enlarging spleen.'],
  ['Triggering oxidant damage in G6PD-deficient cells', 'This causes acute hemolysis with bite cells and Heinz bodies.'],
  ['Suppressing all marrow cell lines through bone marrow fibrosis', 'Only the red cell line is affected; white cells and platelets are normal.'],
  ['Causing autoimmune hemolysis with warm IgG antibodies', 'Hemolysis would raise bilirubin, LDH and reticulocytes.'],
  ['Infecting and lysing erythroid progenitor cells through the P antigen', 'Correct. Parvovirus B19 (a ssDNA virus) binds the P antigen on erythroid precursors and kills them, halting red cell production for about a week. In patients with shortened red cell survival (spherocytosis, sickle cell), this causes aplastic crisis with very low reticulocytes.']
 ], a:6,
 k:'Parvovirus B19: ssDNA virus, P antigen on erythroid precursors. Children: erythema infectiosum (slapped cheek). Chronic hemolysis (sickle cell, spherocytosis): transient aplastic crisis with reticulocytopenia. Also hydrops fetalis, arthritis in adults, chronic anemia in immunosuppressed.'
},
{
 id:'hm29', s:'Heme & onc', d:'Pathology',
 q:'A 22-year-old Black college athlete comes to the clinic because of painless red urine for 1 day. He had a hard preseason training session in hot weather 2 days ago and drank little water. He has never had painful crises or hospitalizations. He takes no medications. His blood pressure is 118/72 mm Hg. There is no flank or abdominal tenderness. Urinalysis shows many red cells without casts. CT urography shows a small calcified focus at the tip of a renal papilla in the left kidney with a filling defect in the calyx, and no stones or masses.',
 labs:[['Hemoglobin','15.2 g/dL'],['Peripheral smear','Normal red cells'],['Hemoglobin electrophoresis','HbA 58%, HbS 40%, HbA2 2%'],['Creatinine','1.0 mg/dL'],['Urine specific gravity','1.008'],['Urine protein','Trace']],
 ask:'Which feature of the renal medulla best explains why this lesion developed despite his mild genotype?',
 c:[
  ['Uric acid crystal deposition', 'Uric acid stones form in acidic urine but do not explain sickling-related papillary necrosis.'],
  ['Immune complex deposition in the glomeruli', 'There are no casts or significant proteinuria to suggest glomerulonephritis.'],
  ['Hypoxia, high osmolality and low pH in the vasa recta promote HbS polymerization and red cell sickling', 'Correct. Even in sickle cell trait, the renal medulla\'s hypoxic, hypertonic, acidic environment promotes sickling in the vasa recta, causing papillary ischemia and necrosis (hematuria) and impaired urine concentration (isosthenuria).'],
  ['Bacterial infection ascending from the bladder', 'There are no signs of pyelonephritis.'],
  ['Renal medullary carcinoma', 'This aggressive tumor is associated with sickle trait, but imaging shows no mass.'],
  ['High blood flow to the papillae washes out sickled cells', 'Medullary blood flow is low, which favors sickling.'],
  ['Analgesic nephropathy from NSAID use', 'He takes no medications; NSAIDs are a separate cause of papillary necrosis.']
 ], a:2,
 k:'Sickle cell trait: usually silent, but the renal medulla (hypoxic, hypertonic, acidic) causes sickling → hematuria, papillary necrosis, isosthenuria; also renal medullary carcinoma and exertional rhabdomyolysis.'
},
{
 id:'hm30', s:'Heme & onc', d:'Biochemistry',
 q:'A 51-year-old man comes to the clinic because of fatigue and shortness of breath on exertion for 2 months. He drinks about a pint of vodka daily and eats one small meal a day, rarely including fruits or vegetables. He has no numbness, tingling or memory problems. His pulse is 102/min. He has a sore, smooth red tongue and pale conjunctivae. Neurologic examination is normal, including vibration and position sense. A peripheral blood smear shows large oval red cells and neutrophils with 6 or more nuclear lobes.',
 labs:[['Hemoglobin','8.8 g/dL'],['MCV','114 fL'],['Leukocyte count','3,600/mm³'],['Platelet count','98,000/mm³'],['Serum folate','1.6 ng/mL (low)'],['Vitamin B12','420 pg/mL'],['Homocysteine','High'],['Methylmalonic acid','Normal'],['LDH','840 U/L']],
 ask:'Deficiency of this vitamin most directly impairs which reaction in DNA synthesis?',
 c:[
  ['Joining of Okazaki fragments by DNA ligase', 'Ligase activity does not depend on folate.'],
  ['Methylation of dUMP to dTMP by thymidylate synthase using N5,N10-methylene tetrahydrofolate', 'Correct. Folate provides the one-carbon unit for thymidylate synthase. Without it, dTMP is short, DNA synthesis slows while RNA and cytoplasm keep growing, giving megaloblastic cells. High homocysteine with normal methylmalonic acid distinguishes folate from B12 deficiency.'],
  ['Synthesis of IMP from PRPP', 'Purine synthesis also uses folate, but the key megaloblastic defect is thymidylate synthesis.'],
  ['Reduction of ribonucleotides to deoxyribonucleotides by ribonucleotide reductase', 'This enzyme is blocked by hydroxyurea, not folate deficiency.'],
  ['Conversion of homocysteine to cystathionine', 'This step uses vitamin B6.'],
  ['Conversion of dihydroorotate to orotate', 'This is a pyrimidine synthesis step blocked by leflunomide.'],
  ['Conversion of methylmalonyl-CoA to succinyl-CoA', 'This B12-dependent reaction is intact, as shown by normal methylmalonic acid.']
 ], a:1,
 k:'Folate deficiency (alcohol use, poor diet, pregnancy, methotrexate, phenytoin): megaloblastic anemia, hypersegmented neutrophils, high homocysteine, normal MMA, no neurologic deficits. Folate is needed for thymidylate synthase (dUMP → dTMP).'
},
{
 id:'hm31', s:'Heme & onc', d:'Pathology',
 q:'A 64-year-old woman comes to the clinic because of fatigue and dark urine for 3 weeks. Her fingers and toes turn white then blue and become painful when she goes outside in winter. She had pneumonia 4 weeks ago that was treated with azithromycin. She has no other conditions. Her pulse is 96/min. She has pale conjunctivae and mild jaundice. There is no splenomegaly. The blood sample drawn in the clinic showed visible clumping at room temperature that disappeared when warmed.',
 labs:[['Hemoglobin','8.6 g/dL'],['Reticulocyte count','8%'],['LDH','720 U/L'],['Haptoglobin','Undetectable'],['Indirect bilirubin','2.8 mg/dL'],['Direct antiglobulin test','Positive for C3d, negative for IgG'],['Cold agglutinin titer','1:2,048'],['Mycoplasma IgM','Positive']],
 ask:'Which best describes the antibody causing this hemolysis and the main site of red cell destruction?',
 c:[
  ['Drug-induced IgG against azithromycin-coated red cells', 'Azithromycin is not a typical cause, and the DAT would show IgG.'],
  ['IgG that binds at body temperature, with destruction mainly in the spleen', 'This is warm autoimmune hemolytic anemia; the DAT is IgG positive and spherocytes form.'],
  ['IgE that triggers mast cell degranulation', 'IgE does not cause hemolysis.'],
  ['Antibodies against donor red cells after transfusion', 'She has not been transfused.'],
  ['IgM that binds red cells in cool extremities and fixes complement, with destruction mainly in the liver and intravascularly', 'Correct. Cold agglutinins are IgM antibodies (here after Mycoplasma pneumoniae) that bind at low temperature and fix complement. C3b-coated cells are cleared by liver macrophages, and some complement lysis occurs in vessels. Coombs test is positive for C3 only.'],
  ['IgG that binds in the cold and lyses cells on rewarming (Donath-Landsteiner)', 'Paroxysmal cold hemoglobinuria follows viral infections in children and is IgG, not IgM.'],
  ['No antibody; complement acts on cells lacking GPI anchors', 'This is paroxysmal nocturnal hemoglobinuria, which is DAT negative.']
 ], a:4,
 k:'Warm AIHA: IgG, splenic extravascular hemolysis, spherocytes (SLE, CLL, drugs). Cold AIHA: IgM + complement, agglutination in cold, acrocyanosis (Mycoplasma, EBV, lymphoma, Waldenström); DAT C3 positive.'
},
{
 id:'hm32', s:'Heme & onc', d:'Immunology',
 q:'A 34-year-old man with acute myeloid leukemia is admitted for allogeneic hematopoietic stem cell transplantation from a matched unrelated donor. He has received induction chemotherapy and is now undergoing myeloablative conditioning. Before transplant, serologic testing shows that both he and the donor are negative for antibodies to a herpesvirus that remains latent in leukocytes and can cause pneumonitis, colitis and retinitis in immunosuppressed patients. On day 5 after transplant, his platelet count is 8,000/mm³ and he has gum bleeding, and a platelet transfusion is ordered.',
 labs:[['Leukocyte count','100/mm³'],['Hemoglobin','7.8 g/dL'],['Platelet count','8,000/mm³'],['Recipient CMV IgG','Negative'],['Donor CMV IgG','Negative']],
 ask:'Which modification of the blood product is most important to reduce risk of both this infection and transfusion-associated graft-versus-host disease?',
 c:[
  ['Platelets given with acyclovir prophylaxis instead of product modification', 'Acyclovir has limited CMV activity, and drug prophylaxis does not prevent GVHD.'],
  ['Washed platelets only', 'Washing removes plasma proteins (useful in IgA deficiency or severe allergic reactions) but does not prevent GVHD.'],
  ['Cryoprecipitate', 'Cryoprecipitate replaces fibrinogen and factor VIII, not platelets.'],
  ['Platelets treated with intravenous immunoglobulin', 'This is not a standard product modification.'],
  ['Platelets from an HLA-identical family member without irradiation', 'Related donors increase GVHD risk without irradiation because of shared HLA haplotypes.'],
  ['Leukoreduced (or CMV-seronegative) and irradiated platelets', 'Correct. CMV lives latently in leukocytes, so leukoreduction or CMV-negative donors reduce transmission. Irradiation stops donor T cells from dividing, preventing transfusion-associated GVHD in severely immunosuppressed recipients.'],
  ['Pooled fresh frozen plasma', 'Plasma does not raise platelet counts.']
 ], a:5,
 k:'Blood product modifications: irradiated (prevents TA-GVHD; transplant, severe immunodeficiency, related donors); leukoreduced (reduces CMV, febrile reactions, HLA alloimmunization); washed (IgA deficiency, severe allergic reactions); CMV-negative for seronegative transplant recipients.'
},
{
 id:'hm33', s:'Heme & onc', d:'Pathology',
 q:'A 74-year-old man comes to the clinic because of fatigue and dark urine for 2 months. He had a mechanical aortic valve placed 8 years ago for calcific aortic stenosis and takes warfarin. His INR has been in the target range. His pulse is 92/min. He has pale conjunctivae and mild scleral icterus. There are crisp mechanical valve clicks and a new grade 3/6 systolic murmur at the right upper sternal border. Transesophageal echocardiography shows a paravalvular leak around the prosthesis.',
 labs:[['Hemoglobin','9.1 g/dL'],['Reticulocyte count','6%'],['LDH','1,240 U/L'],['Haptoglobin','Undetectable'],['Direct antiglobulin test','Negative'],['Platelet count','198,000/mm³'],['Urine','Hemosiderin positive'],['Ferritin','18 ng/mL']],
 ask:'A peripheral blood smear is most likely to show which finding?',
 c:[
  ['Bite cells and Heinz bodies', 'These indicate oxidant injury in G6PD deficiency.'],
  ['Teardrop cells', 'Dacrocytes suggest myelofibrosis or marrow infiltration.'],
  ['Spherocytes from immune attack', 'Spherocytes suggest warm AIHA or hereditary spherocytosis; the DAT is negative.'],
  ['Basophilic stippling', 'This suggests lead poisoning or thalassemia.'],
  ['Target cells', 'Target cells are seen in thalassemia, liver disease and HbC.'],
  ['Acanthocytes', 'Spur cells occur with liver disease and abetalipoproteinemia.'],
  ['Schistocytes (helmet cells) from mechanical shearing of red cells', 'Correct. Turbulent flow across a leaking prosthetic valve fragments red cells (microangiopathic/macroangiopathic intravascular hemolysis). Chronic urinary loss of hemosiderin can cause iron deficiency, as here.']
 ], a:6,
 k:'Mechanical valve hemolysis: shear injury → schistocytes, intravascular hemolysis (low haptoglobin, high LDH, hemosiderinuria), DAT negative; chronic iron loss in urine.'
},
{
 id:'hm34', s:'Heme & onc', d:'Physiology',
 q:'A 28-year-old mountaineer from sea level travels to a research station at 4,300 m (14,100 ft) to work for 3 months. Arterial blood gases and blood counts are measured at sea level, after 3 days at altitude and after 6 weeks at altitude. He has no symptoms of altitude illness after the first week.',
 ex:[{t:'table',title:'Laboratory changes with altitude',head:['Measure','Sea level','Day 3','Week 6'],rows:[['PaO2 (mm Hg)','95','48','52'],['PaCO2 (mm Hg)','40','30','28'],['Hemoglobin (g/dL)','14.8','15.6','18.2'],['Reticulocyte count (%)','1.0','2.6','1.8'],['Serum erythropoietin (mU/mL)','12','68','22'],['2,3-BPG (relative)','1.0','1.3','1.3']]}],
 ask:'Which cells sense the stimulus that raises erythropoietin, and through which transcription factor?',
 c:[
  ['Peritubular interstitial fibroblasts in the renal cortex, through stabilization of hypoxia-inducible factor (HIF)', 'Correct. In hypoxia, prolyl hydroxylases are inactive, so HIF-α is not degraded (via von Hippel-Lindau protein) and drives EPO transcription in peritubular interstitial cells. EPO peaks in days, then falls as hemoglobin rises.'],
  ['Macula densa cells, through prostaglandins', 'The macula densa senses tubular sodium chloride.'],
  ['Erythroid progenitors in bone marrow, through GATA1', 'Marrow progenitors respond to EPO; they do not sense hypoxia to make it.'],
  ['Hepatocytes in adults, through NF-κB', 'The liver is the main EPO source in the fetus, and the pathway is HIF, not NF-κB.'],
  ['Juxtaglomerular cells, through renin release', 'JG cells release renin in response to low perfusion, not EPO.'],
  ['Pulmonary arterial smooth muscle, through HIF', 'Pulmonary vessels constrict in hypoxia, but they are not the EPO source.'],
  ['Carotid body glomus cells, through cAMP response element binding protein', 'Carotid bodies drive ventilation (low PaCO2), not EPO production.']
 ], a:0,
 k:'EPO is made by renal peritubular interstitial fibroblasts in response to hypoxia (HIF stabilization; VHL normally degrades HIF). Altitude: hyperventilation, ↑2,3-BPG, ↑EPO → polycythemia over weeks.'
},
{
 id:'hm35', s:'Heme & onc', d:'Pathology',
 q:'A 32-year-old woman comes to the emergency department because of severe abdominal pain and swelling for 2 days. Over the past year she has noticed dark, cola-colored urine on waking that clears by afternoon, and she has had fatigue and episodes of difficulty swallowing. She takes no medications. Her pulse is 106/min. She has scleral icterus, tender hepatomegaly and ascites. Doppler ultrasound shows thrombosis of the hepatic veins.',
 labs:[['Hemoglobin','8.2 g/dL'],['Reticulocyte count','7%'],['Leukocyte count','3,100/mm³'],['Platelet count','92,000/mm³'],['LDH','1,860 U/L'],['Haptoglobin','Undetectable'],['Direct antiglobulin test','Negative'],['Flow cytometry','Loss of CD55 and CD59 on red cells and granulocytes']],
 ask:'The underlying disorder results from an acquired mutation in a gene needed for which process?',
 c:[
  ['Synthesis of glucose-6-phosphate dehydrogenase', 'G6PD deficiency causes episodic oxidant hemolysis, not cytopenias or thrombosis with CD55/59 loss.'],
  ['Production of spectrin in the red cell cytoskeleton', 'This is hereditary spherocytosis, which is inherited and DAT negative with spherocytes.'],
  ['Production of ADAMTS13 to cleave von Willebrand factor', 'TTP causes schistocytes, thrombocytopenia and neurologic signs.'],
  ['Synthesis of glycosylphosphatidylinositol (GPI) anchors that attach complement inhibitors to cell membranes', 'Correct. Paroxysmal nocturnal hemoglobinuria results from somatic PIGA mutation in a stem cell, so cells lack GPI-anchored CD55 (DAF) and CD59 (MIRL) and are lysed by complement. Complications include thrombosis in unusual sites (Budd-Chiari), cytopenias and aplastic anemia. Eculizumab blocks C5.'],
  ['JAK2 signaling', 'JAK2 mutations cause polycythemia vera, which can also cause Budd-Chiari syndrome, but with high counts.'],
  ['Factor V resistance to activated protein C', 'Factor V Leiden causes thrombosis without hemolysis or cytopenias.'],
  ['Synthesis of C1 esterase inhibitor', 'C1 inhibitor deficiency causes hereditary angioedema.']
 ], a:3,
 k:'PNH: acquired PIGA mutation → no GPI anchors → loss of CD55/CD59 → complement-mediated intravascular hemolysis, pancytopenia, thrombosis (hepatic, portal, cerebral veins). Diagnose by flow cytometry; treat with eculizumab.'
},
{
 id:'im19', s:'Immunology', d:'Immunology',
 q:'An immunology laboratory studies antibody responses in mice. Wild-type mice and mice with a targeted defect in one molecule are immunized with a protein antigen in adjuvant and boosted at 4 weeks. The defective molecule is a membrane protein normally expressed on activated CD4+ T cells. Antibody titers are measured 2 weeks after the boost. Germinal centers are examined in the spleen.',
 ex:[{t:'bar',title:'Antigen-specific antibody 2 weeks after boost',cats:['IgM','IgG','IgA','IgE'],series:[{name:'Wild type',vals:[20,100,30,8]},{name:'Knockout',vals:[95,3,2,1]}],y:{label:'Relative titer',min:0,max:100,step:20}}],
 labs:[['Germinal centers, wild type','Many'],['Germinal centers, knockout','Absent'],['Total B cells, knockout','Normal']],
 ask:'The defective molecule most likely binds which receptor on B cells?',
 c:[
  ['CD21', 'CD21 is a complement receptor (and EBV receptor) on B cells that binds C3d.'],
  ['Toll-like receptor 4', 'TLR4 binds lipopolysaccharide.'],
  ['CD40', 'Correct. CD40 ligand (CD154) on activated T helper cells binds CD40 on B cells, a required signal for germinal center formation, class switching (with cytokines) and somatic hypermutation. Without it, B cells make only IgM.'],
  ['CD19', 'CD19 is a B-cell coreceptor marker, not a ligand-binding partner for T cells.'],
  ['CD28', 'CD28 is on T cells and binds B7 (CD80/86) on antigen-presenting cells.'],
  ['MHC class I', 'MHC I presents to CD8 T cells.'],
  ['IL-2 receptor', 'IL-2 drives T-cell proliferation.']
 ], a:2,
 k:'Class switching needs CD40L (T cell)–CD40 (B cell) plus cytokines (IL-4 → IgE, IFN-γ → IgG subclasses, TGF-β/IL-5 → IgA); AID enzyme performs switch recombination. Defect → hyper-IgM, no germinal centers.'
},
{
 id:'im20', s:'Immunology', d:'Pathology',
 q:'A 5-week-old boy is seen by his pediatrician after his state newborn screening result was reported as abnormal. He was born at term and has been feeding well. He has had no infections so far. His parents are first cousins, and a maternal uncle died in infancy of "pneumonia and diarrhea." Physical examination is normal; the tonsils are not visible. A chest x-ray shows no thymic shadow. Rotavirus vaccine, a live oral vaccine, is due at his 2-month visit.',
 labs:[['T-cell receptor excision circles (TRECs)','Undetectable'],['Absolute lymphocyte count','420/mm³ (low)'],['CD3+ T cells','40/µL (very low)'],['CD19+ B cells','620/µL'],['CD16/56+ NK cells','30/µL (low)'],['IgG','520 mg/dL (maternal)'],['Response to PHA mitogen','Absent']],
 ask:'Which is the most appropriate management while awaiting definitive treatment?',
 c:[
  ['Avoid live vaccines, use only irradiated CMV-safe blood products, start Pneumocystis prophylaxis and immunoglobulin, and refer for stem cell transplant', 'Correct. Undetectable TRECs mean few new T cells leave the thymus, as in severe combined immunodeficiency. Live vaccines (rotavirus, BCG, MMR, varicella) can cause fatal infection; transfusions must be irradiated and CMV safe; prophylaxis and IVIG bridge to hematopoietic stem cell transplant.'],
  ['Repeat newborn screening at 6 months', 'Delay risks fatal infection; the diagnosis is already supported by flow cytometry.'],
  ['Give the rotavirus vaccine on schedule because he is well', 'Live vaccines are contraindicated in SCID.'],
  ['Start high-dose glucocorticoids', 'Steroids would worsen immunodeficiency.'],
  ['Order sweat chloride testing', 'Cystic fibrosis is not suggested by these findings.'],
  ['Begin thymus transplantation as the first-line treatment', 'Thymus transplant treats complete DiGeorge syndrome; most SCID is treated with stem cell transplant.'],
  ['Give IVIG only and continue routine care', 'IVIG alone does not replace T-cell function.']
 ], a:0,
 k:'TREC newborn screening detects SCID (low/absent TRECs = few naive T cells). Management: avoid live vaccines, irradiated CMV-negative blood, PJP prophylaxis, IVIG, and early hematopoietic stem cell transplant.'
},
{
 id:'im21', s:'Immunology', d:'Immunology',
 q:'A 2-year-old boy is brought to the clinic because of recurrent ear and sinus infections since age 6 months and two episodes of pneumonia. Three months ago he had severe watery diarrhea, and stool testing showed Cryptosporidium. He also had a chest x-ray last month that showed bilateral interstitial infiltrates, and bronchoalveolar lavage found Pneumocystis jirovecii. His older brother has similar problems. Growth is below the 5th percentile. Lymph nodes and tonsils are small. Flow cytometry shows normal numbers of B and T cells.',
 labs:[['IgM','420 mg/dL (high)'],['IgG','90 mg/dL (low)'],['IgA','Undetectable'],['IgE','Undetectable'],['Absolute neutrophil count','780/mm³'],['CD40L expression on activated T cells','Absent']],
 ask:'Which is the most likely mode of inheritance and underlying defect?',
 c:[
  ['Sporadic; 22q11.2 deletion', 'DiGeorge syndrome has absent thymus, hypocalcemia and cardiac defects.'],
  ['Acquired; HIV infection', 'Normal T-cell numbers and an affected brother suggest an inherited disorder.'],
  ['Autosomal recessive; adenosine deaminase deficiency', 'ADA deficiency causes SCID with low T, B and NK cells.'],
  ['X-linked; defective CD40 ligand on T helper cells', 'Correct. X-linked hyper-IgM syndrome (CD40L deficiency) prevents class switching, giving high or normal IgM and low IgG, IgA and IgE. Because CD40L also activates macrophages, patients get opportunistic infections (Pneumocystis, Cryptosporidium), and neutropenia is common.'],
  ['X-linked; BTK tyrosine kinase defect', 'Bruton agammaglobulinemia has absent B cells and all immunoglobulins are low.'],
  ['X-linked; WASP mutation', 'Wiskott-Aldrich syndrome has eczema, thrombocytopenia with small platelets, and low IgM.'],
  ['Autosomal recessive; NADPH oxidase defect', 'Chronic granulomatous disease causes catalase-positive infections with normal immunoglobulins.']
 ], a:3,
 k:'Hyper-IgM syndrome: most often X-linked CD40L defect → no class switching (↑/normal IgM, ↓IgG/A/E), no germinal centers, opportunistic infections (Pneumocystis, Cryptosporidium), neutropenia.'
},
{
 id:'im22', s:'Immunology', d:'Immunology',
 q:'A 29-year-old woman comes to the clinic because of recurrent sinus infections and two episodes of pneumonia in the past 2 years. She also has had intermittent watery diarrhea for 6 months, and stool testing showed Giardia. She was healthy as a child and received all routine vaccines. Her sister has autoimmune thyroid disease. She has bilateral basilar crackles. CT of the chest shows bronchiectasis in both lower lobes. After vaccination with tetanus toxoid and pneumococcal polysaccharide vaccine, antibody titers do not rise.',
 labs:[['IgG','240 mg/dL (low)'],['IgA','18 mg/dL (low)'],['IgM','22 mg/dL (low)'],['CD19+ B cells','Normal number'],['Switched memory B cells','Low'],['CD4 count','780 cells/µL'],['HIV test','Negative']],
 ask:'Which is the most likely underlying defect?',
 c:[
  ['Terminal complement deficiency', 'C5–C9 deficiency causes Neisseria infections with normal immunoglobulins.'],
  ['Absent CD40 ligand', 'Hyper-IgM syndrome has high or normal IgM.'],
  ['Selective failure of IgA class switching only', 'Selective IgA deficiency has normal IgG and IgM.'],
  ['Thymic aplasia', 'DiGeorge causes T-cell deficiency in infancy.'],
  ['Absence of B cells from a BTK mutation', 'B-cell numbers are normal; Bruton disease starts in infancy in boys.'],
  ['Protein loss through the gut', 'Protein-losing enteropathy lowers IgG but leaves vaccine responses intact and also lowers albumin.'],
  ['Failure of B cells to differentiate into plasma cells', 'Correct. Common variable immunodeficiency presents after childhood (often 20s–30s) with low IgG plus low IgA and/or IgM, poor vaccine responses, normal B-cell numbers, sinopulmonary infections, Giardia, bronchiectasis, and increased autoimmunity and lymphoma risk.']
 ], a:6,
 k:'CVID: low IgG with low IgA and/or IgM, poor vaccine responses, normal B-cell numbers (defective plasma cell differentiation), onset after childhood; sinopulmonary infections, Giardia, bronchiectasis, autoimmunity, lymphoma. Treat with IVIG.'
},
{
 id:'im23', s:'Immunology', d:'Pharmacology',
 q:'A 47-year-old man comes to the transplant clinic 4 months after a deceased-donor kidney transplant. His immunosuppression includes a calcineurin inhibitor, mycophenolate and prednisone. He reports a fine tremor of his hands and new headaches. He started clarithromycin 5 days ago for a sinus infection. His blood pressure is 162/98 mm Hg. He has a fine postural tremor. The graft is nontender.',
 labs:[['Creatinine','2.3 mg/dL (baseline 1.3)'],['Potassium','5.9 mEq/L'],['Magnesium','1.4 mg/dL (low)'],['Glucose','214 mg/dL'],['Drug trough level','22 ng/mL (target 5–10)'],['Urine protein','Negative']],
 ask:'The drug most responsible for these findings acts by which mechanism?',
 c:[
  ['Inhibiting phospholipase A2 and NF-κB', 'This is glucocorticoid action.'],
  ['Binding FK-binding protein (FKBP12), forming a complex that inhibits calcineurin and blocks IL-2 transcription', 'Correct. Tacrolimus binds FKBP12; the complex inhibits calcineurin, preventing NFAT dephosphorylation and IL-2 transcription. Clarithromycin inhibits CYP3A4, raising levels. Toxicity: nephrotoxicity, hyperkalemia, hypomagnesemia, hypertension, tremor, hyperglycemia.'],
  ['Binding cyclophilin to inhibit calcineurin', 'This is cyclosporine; tacrolimus binds FKBP12. Both cause similar toxicity, but cyclosporine more often causes hirsutism and gum hyperplasia.'],
  ['Blocking IL-2 receptor alpha chain', 'Basiliximab is an anti-CD25 antibody used for induction.'],
  ['Blocking CD80/86 binding to CD28', 'Belatacept blocks costimulation.'],
  ['Binding FKBP12 to inhibit mTOR', 'This is sirolimus, which is not nephrotoxic in the same way.'],
  ['Inhibiting inosine monophosphate dehydrogenase', 'This is mycophenolate, which causes GI upset and cytopenias.']
 ], a:1,
 k:'Tacrolimus: binds FKBP12 → inhibits calcineurin → ↓NFAT → ↓IL-2. Toxicity: nephrotoxicity, hypertension, hyperkalemia, hypomagnesemia, neurotoxicity (tremor), diabetes. CYP3A4 substrate (macrolides, azoles raise levels).'
},
{
 id:'mu28', s:'Multisystem', d:'Pathology',
 q:'A 26-year-old man is admitted after a chemical plant fire with full-thickness burns over 40% of his body surface area. He receives fluid by the Parkland formula. On day 2, his temperature is 38.9°C (102.0°F), pulse is 128/min, respiratory rate is 28/min and blood pressure is 92/54 mm Hg despite adequate fluids. He has generalized edema, including the unburned skin. Cultures of blood and wounds show no growth. Chest x-ray shows bilateral patchy opacities.',
 labs:[['Leukocyte count','19,800/mm³'],['Albumin','2.1 g/dL'],['Hematocrit','49%'],['IL-6','Markedly high'],['C-reactive protein','212 mg/L'],['Lactate','3.4 mmol/L'],['PaO2/FiO2','180']],
 ask:'Which mechanism best explains the generalized edema in unburned areas?',
 c:[
  ['Lymphatic obstruction from scarring', 'Scarring occurs late and only at burn sites.'],
  ['Sodium retention from hyperaldosteronism alone', 'Aldosterone contributes little compared with capillary leak.'],
  ['Decreased plasma oncotic pressure from cirrhosis', 'He has no liver disease; protein loss through leaky vessels lowers albumin.'],
  ['Direct thermal damage to all capillaries', 'Unburned capillaries are damaged by circulating mediators, not heat.'],
  ['Cytokines such as TNF-α and IL-1 increase endothelial permeability throughout the body, causing capillary leak', 'Correct. Large burns trigger a systemic inflammatory response: TNF-α, IL-1, IL-6 and other mediators open endothelial junctions everywhere, causing capillary leak, hypovolemia, edema, ARDS and fever even without infection.'],
  ['Increased hydrostatic pressure from heart failure', 'Cardiac function is not the main problem; edema reflects permeability changes.'],
  ['Sepsis from Pseudomonas in the burn wound', 'Cultures are negative; burns alone trigger SIRS.']
 ], a:4,
 k:'SIRS after burns/trauma/pancreatitis: TNF-α, IL-1, IL-6 → systemic endothelial activation and capillary leak (edema, hypovolemia, ARDS), fever and leukocytosis without infection.'
},
{
 id:'mu29', s:'Multisystem', d:'Microbiology',
 q:'A 19-year-old college student is brought to the emergency department because of fever, neck pain and shortness of breath for 3 days. One week ago he had a severe sore throat that started to improve. He now has pain and swelling along the left side of his neck and coughs up small amounts of blood-streaked sputum. His temperature is 39.5°C (103.1°F), pulse is 122/min, respiratory rate is 26/min and blood pressure is 102/64 mm Hg. There is tender swelling along the anterior border of the left sternocleidomastoid muscle. CT of the neck shows a filling defect in the left internal jugular vein, and CT of the chest shows multiple peripheral nodules, some with cavitation.',
 labs:[['Leukocyte count','22,400/mm³'],['Platelet count','84,000/mm³'],['Bilirubin','2.2 mg/dL'],['Creatinine','1.3 mg/dL'],['Blood cultures','Anaerobic gram-negative rods (pending identification)']],
 ask:'Which is the most likely causative organism?',
 c:[
  ['Streptococcus pyogenes', 'Group A strep causes pharyngitis but is a gram-positive coccus and does not typically cause this syndrome.'],
  ['Staphylococcus aureus', 'S aureus causes septic emboli from right-sided endocarditis, but it is a gram-positive coccus.'],
  ['Epstein-Barr virus', 'EBV causes mononucleosis, not septic thrombophlebitis.'],
  ['Bacteroides fragilis', 'B fragilis is an anaerobic gram-negative rod but usually causes intra-abdominal abscesses.'],
  ['Corynebacterium diphtheriae', 'Diphtheria causes a gray pharyngeal pseudomembrane and myocarditis.'],
  ['Fusobacterium necrophorum', 'Correct. Lemierre syndrome is septic thrombophlebitis of the internal jugular vein after pharyngitis in adolescents and young adults, usually from the anaerobic gram-negative rod F necrophorum, with septic emboli to the lungs.'],
  ['Haemophilus influenzae type b', 'Hib causes epiglottitis and meningitis, not jugular vein thrombosis.']
 ], a:5,
 k:'Lemierre syndrome: pharyngitis → septic thrombophlebitis of internal jugular vein → septic pulmonary emboli; usually Fusobacterium necrophorum (anaerobic gram-negative rod). Treat with antibiotics (e.g., ampicillin-sulbactam).'
},
{
 id:'mu30', s:'Multisystem', d:'Genetics',
 q:'A 15-year-old girl is brought to the clinic because of a new painless lump on her back and worsening vision in her left eye. She has had many flat, light brown skin patches since infancy, and her father has similar spots and many soft skin bumps. Her blood pressure is 152/96 mm Hg on repeated readings. She has eleven café-au-lait macules larger than 15 mm and freckling in both armpits and groin. There are several soft, nontender nodules on the trunk. Slit-lamp examination shows pigmented hamartomas on the iris. MRI shows a mass along the left optic nerve. Plasma metanephrines are normal. Renal artery imaging shows narrowing of the right renal artery.',
 labs:[['Plasma metanephrines','Normal'],['Renin activity','High'],['Potassium','3.6 mEq/L'],['Creatinine','0.7 mg/dL']],
 ask:'The gene responsible for this condition normally encodes a protein with which function?',
 c:[
  ['A protein that targets HIF for degradation', 'This is von Hippel-Lindau protein.'],
  ['A transcription factor that controls cell cycle entry (Rb)', 'Rb loss causes retinoblastoma and osteosarcoma.'],
  ['A receptor tyrosine kinase activated by GDNF', 'This is RET, mutated in MEN2.'],
  ['A cytoskeletal protein (merlin) that links the membrane to actin', 'Merlin loss causes NF2, with bilateral vestibular schwannomas.'],
  ['A DNA mismatch repair enzyme', 'Mismatch repair defects cause Lynch syndrome.'],
  ['Hamartin, which inhibits mTOR', 'This is tuberous sclerosis (TSC1).'],
  ['A GTPase-activating protein that turns off RAS', 'Correct. Neurofibromatosis type 1 is autosomal dominant, from loss of neurofibromin (a RAS GTPase-activating protein) on chromosome 17. Findings include café-au-lait macules, axillary/inguinal freckling, neurofibromas, Lisch nodules, optic gliomas, bone lesions, and hypertension from renal artery stenosis or pheochromocytoma.']
 ], a:6,
 k:'NF1: autosomal dominant, NF1 gene (chr 17) encodes neurofibromin, a RAS-GAP. Café-au-lait spots, freckling, neurofibromas, Lisch nodules, optic glioma, pheochromocytoma, renal artery stenosis, scoliosis, learning problems.'
},
{
 id:'mu31', s:'Multisystem', d:'Pharmacology',
 q:'A 31-year-old man is brought to the emergency department 1 hour after he started having chest pain and feeling agitated at a party. He admits to snorting a white powder several times. His temperature is 38.7°C (101.7°F), pulse is 136/min, respiratory rate is 24/min and blood pressure is 198/118 mm Hg. He is diaphoretic and restless. His pupils are 7 mm and reactive. Bowel sounds are present. There is no clonus. An ECG shows sinus tachycardia with 1-mm ST depression in leads V4 to V6. He is given intravenous lorazepam.',
 labs:[['Troponin I','0.06 ng/mL (slightly high)'],['Creatine kinase','1,240 U/L'],['Glucose','148 mg/dL'],['Potassium','3.6 mEq/L'],['Urine drug screen','Positive for benzoylecgonine']],
 ask:'Which mechanism best explains this drug\'s cardiovascular effects?',
 c:[
  ['Antagonizing GABA-A receptors', 'This is not the mechanism of cocaine.'],
  ['Blocking reuptake of norepinephrine, dopamine and serotonin at nerve terminals', 'Correct. Cocaine inhibits monoamine reuptake transporters, increasing synaptic catecholamines and causing a sympathomimetic toxidrome: tachycardia, hypertension, hyperthermia, mydriasis, sweating, agitation, and coronary vasospasm with ischemia. It also blocks sodium channels.'],
  ['Inhibiting monoamine oxidase', 'MAO inhibitors raise monoamines differently and are not snorted recreationally.'],
  ['Blocking muscarinic receptors', 'Anticholinergic toxicity causes dry, flushed skin and absent bowel sounds; he is sweaty with bowel sounds.'],
  ['Activating NMDA receptors', 'PCP and ketamine block (not activate) NMDA receptors and cause nystagmus.'],
  ['Inhibiting acetylcholinesterase', 'Cholinergic toxicity causes miosis, bradycardia and secretions.'],
  ['Stimulating μ-opioid receptors', 'Opioids cause pinpoint pupils, bradypnea and sedation.']
 ], a:1,
 k:'Sympathomimetic toxidrome (cocaine, amphetamines): tachycardia, hypertension, hyperthermia, mydriasis, diaphoresis, agitation. Cocaine blocks NE/DA/5-HT reuptake; treat with benzodiazepines; avoid β-blockers alone (unopposed α).'
},
{
 id:'mu32', s:'Multisystem', d:'Biochemistry',
 q:'A 48-year-old man with a long history of heavy alcohol use is brought to the emergency department because of shortness of breath and leg swelling for 2 weeks. He has eaten mostly polished white rice and drinks a liter of spirits daily. He has burning pain in his feet. His pulse is 124/min and blood pressure is 112/48 mm Hg. His skin is warm and flushed, jugular venous pressure is 14 cm H2O, and there are bibasilar crackles and pitting edema to the knees. Sensation to pinprick and vibration is reduced in the feet. Echocardiography shows a dilated left ventricle with high cardiac output.',
 labs:[['Lactate','6.2 mmol/L'],['Bicarbonate','16 mEq/L'],['Glucose','92 mg/dL'],['Hemoglobin','12.8 g/dL'],['Albumin','3.4 g/dL'],['Red cell transketolase activity','Low, rises with added cofactor']],
 ask:'Lack of the deficient cofactor most directly impairs which reaction, explaining the lactic acidosis?',
 c:[
  ['Conversion of pyruvate to acetyl-CoA by pyruvate dehydrogenase', 'Correct. Thiamine pyrophosphate is a cofactor for pyruvate dehydrogenase, α-ketoglutarate dehydrogenase, transketolase and branched-chain ketoacid dehydrogenase. Without it, pyruvate becomes lactate. Wet beriberi causes high-output heart failure from vasodilation; dry beriberi causes neuropathy.'],
  ['Oxidation of fatty acids in mitochondria', 'Beta-oxidation uses FAD and NAD+ (riboflavin and niacin derivatives).'],
  ['Conversion of lactate to pyruvate by lactate dehydrogenase', 'LDH uses NAD+, not thiamine.'],
  ['Carboxylation of pyruvate to oxaloacetate', 'Pyruvate carboxylase uses biotin.'],
  ['Conversion of methylmalonyl-CoA to succinyl-CoA', 'This uses vitamin B12.'],
  ['Transamination of alanine to pyruvate', 'Transaminases use pyridoxal phosphate (B6).'],
  ['Electron transfer at complex IV', 'Complex IV uses copper and heme, not thiamine.']
 ], a:0,
 k:'Thiamine (B1) is a cofactor for PDH, α-KG dehydrogenase, transketolase, BCKDH. Deficiency: wet beriberi (high-output heart failure, vasodilation), dry beriberi (neuropathy), Wernicke-Korsakoff, lactic acidosis. Give thiamine before glucose.'
},
{
 id:'mu33', s:'Multisystem', d:'Microbiology',
 q:'A 38-year-old woman with HIV who stopped taking antiretroviral therapy 1 year ago comes to the emergency department because of fever, night sweats, weight loss of 9 kg (20 lb) and fatigue for 2 months. She has had headaches for 1 week. Her temperature is 38.9°C (102.0°F). She has diffuse lymphadenopathy, hepatosplenomegaly and mild neck stiffness. Chest x-ray shows innumerable 1- to 2-mm nodules evenly distributed through both lungs. Lumbar puncture is done.',
 labs:[['CD4 count','38 cells/µL'],['Sodium','128 mEq/L'],['Alkaline phosphatase','420 U/L'],['CSF leukocytes','180/mm³ (80% lymphocytes)'],['CSF protein','220 mg/dL'],['CSF glucose','24 mg/dL (serum 98)'],['Cryptococcal antigen','Negative']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Disseminated Mycobacterium avium complex', 'MAC causes fever, hepatosplenomegaly and anemia at low CD4 counts but rarely meningitis or miliary lung nodules.'],
  ['Sarcoidosis', 'Sarcoidosis is not associated with advanced HIV in this way and does not cause low CSF glucose.'],
  ['Cryptococcal meningitis', 'The cryptococcal antigen is negative, and miliary lung nodules are not typical.'],
  ['Bacterial meningitis from Streptococcus pneumoniae', 'This causes a neutrophilic CSF and acute illness.'],
  ['Pneumocystis pneumonia', 'This causes diffuse ground-glass opacities, not miliary nodules or meningitis.'],
  ['Miliary tuberculosis with tuberculous meningitis', 'Correct. Hematogenous spread of Mycobacterium tuberculosis in advanced HIV produces millet-seed lung nodules, liver and spleen involvement and lymphocytic meningitis with high protein and very low glucose. Hyponatremia is common.'],
  ['Primary CNS lymphoma', 'This causes a single ring-enhancing lesion, not miliary nodules.']
 ], a:5,
 k:'Miliary TB: hematogenous spread (often in HIV, young children, elderly); 1–3 mm nodules diffusely, hepatosplenomegaly, meningitis (lymphocytic, high protein, low glucose, basilar), hyponatremia.'
},
{
 id:'ms24', s:'Musculoskeletal', d:'Pathology',
 q:'A 42-year-old man comes to the clinic because of pain and swelling of several fingers and his right heel for 4 months. He has had scaly plaques on his elbows and scalp for 10 years. His whole left fourth finger and right second toe are swollen like sausages. The distal interphalangeal joints of several fingers are tender. His fingernails show small pits and separation of the nail from the nail bed. The right Achilles tendon insertion is tender. Hand x-rays show erosions at the distal interphalangeal joints with new bone formation and a "pencil-in-cup" deformity of one joint.',
 labs:[['Rheumatoid factor','Negative'],['Anti-CCP antibody','Negative'],['ESR','38 mm/h'],['Uric acid','6.2 mg/dL'],['HLA-B27','Positive']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Systemic lupus erythematosus', 'SLE arthritis is nonerosive.'],
  ['Rheumatoid arthritis', 'RA spares the DIP joints and is usually seropositive.'],
  ['Osteoarthritis', 'Heberden nodes involve the DIP joints, but OA lacks dactylitis, enthesitis and pencil-in-cup lesions.'],
  ['Psoriatic arthritis', 'Correct. Psoriatic arthritis is a seronegative spondyloarthropathy with DIP involvement, dactylitis, enthesitis, nail pitting and onycholysis, and pencil-in-cup erosions on x-ray.'],
  ['Gout', 'Gout causes acute episodic attacks with punched-out erosions and overhanging edges.'],
  ['Reactive arthritis', 'Reactive arthritis follows infection and mainly affects large joints of the legs with urethritis and conjunctivitis.'],
  ['Ankylosing spondylitis', 'AS mainly affects the spine and sacroiliac joints.']
 ], a:3,
 k:'Psoriatic arthritis: seronegative, DIP joints, dactylitis (sausage digits), enthesitis, nail pitting/onycholysis, pencil-in-cup deformity, arthritis mutilans; associated with HLA-B27 when axial disease is present.'
},
{
 id:'ms25', s:'Musculoskeletal', d:'Histology',
 q:'A histology course uses a ground section of the mid-shaft of an adult human femur. Under polarized light, students see many cylindrical units made of concentric lamellae around a central canal containing blood vessels and nerves. Small spaces with tiny radiating channels lie between the lamellae. Horizontal channels connect neighboring central canals and the periosteal surface. Between the cylindrical units are irregular fragments of older lamellae. Areas near the outer and inner surfaces show lamellae that run around the whole circumference of the bone.',
 labs:[['Specimen','Adult femur, diaphysis'],['Stain','Ground section, unstained'],['Magnification','100×']],
 ask:'Which structures connect the spaces between lamellae to each other and to the central canal, allowing the cells inside to receive nutrients?',
 c:[
  ['Howship lacunae', 'These are resorption pits made by osteoclasts.'],
  ['Interstitial lamellae', 'These are remnants of old osteons between newer ones.'],
  ['Haversian canals', 'These are the central canals of osteons, containing vessels and nerves.'],
  ['Cement lines', 'These mark the boundaries of osteons where remodeling stopped.'],
  ['Canaliculi containing osteocyte cell processes joined by gap junctions', 'Correct. Osteocytes sit in lacunae and extend processes through canaliculi; gap junctions between processes let nutrients and signals pass from the Haversian canal to cells deep in the osteon.'],
  ['Volkmann canals', 'These are horizontal channels that connect Haversian canals to each other and to the periosteum, not individual lacunae.'],
  ['Sharpey fibers', 'These are collagen fibers anchoring periosteum or tendons to bone.']
 ], a:4,
 k:'Compact bone: osteon = Haversian canal + concentric lamellae; osteocytes in lacunae connected by canaliculi (gap junctions); Volkmann canals connect Haversian canals; interstitial lamellae are old osteon remnants; circumferential lamellae at surfaces.'
},
{
 id:'ms26', s:'Musculoskeletal', d:'Anatomy',
 q:'A 46-year-old woman comes to the clinic 3 weeks after a right modified radical mastectomy with axillary lymph node dissection for breast cancer. She reports that she cannot lift her right arm fully over her head to comb her hair. On examination, when she pushes against the wall with outstretched arms, the medial border of her right scapula lifts away from the chest wall. Shoulder abduction to 90° is strong. Sensation over the lateral shoulder and arm is intact.',
 labs:[['Wound','Healing, no erythema'],['Shoulder x-ray','Normal']],
 ask:'Injury to which nerve, and loss of which muscle, most likely explains these findings?',
 c:[
  ['Dorsal scapular nerve; rhomboids', 'Rhomboid weakness causes milder lateral winging, and this nerve is not in the axillary dissection field.'],
  ['Suprascapular nerve; supraspinatus', 'This causes weak initiation of abduction and weak external rotation.'],
  ['Long thoracic nerve; serratus anterior', 'Correct. The long thoracic nerve (C5–C7) runs on the lateral chest wall in the axilla and can be injured during axillary dissection. Loss of serratus anterior causes winging of the scapula and inability to abduct above 90° because the scapula cannot rotate upward.'],
  ['Musculocutaneous nerve; biceps', 'This causes weak elbow flexion and forearm supination.'],
  ['Thoracodorsal nerve; latissimus dorsi', 'This causes weak arm extension and internal rotation, not winging.'],
  ['Axillary nerve; deltoid', 'This causes weak abduction from 15° to 90° and loss of lateral shoulder sensation.'],
  ['Spinal accessory nerve; trapezius', 'This causes lateral winging and shoulder droop, often after posterior triangle surgery.']
 ], a:2,
 k:'Long thoracic nerve (C5–C7) → serratus anterior; injury (mastectomy, axillary dissection, stab wound) → medial winged scapula, cannot abduct above horizontal.'
},
{
 id:'ms27', s:'Musculoskeletal', d:'Pathology',
 q:'A 4-year-old girl is brought to the clinic because of limping and a swollen right knee for 8 weeks. Her parents notice she is stiff in the mornings and improves after an hour of play. She has had no fever, rash or recent illness. There is no history of trauma. Her right knee and left ankle are swollen and warm with limited range of motion. She has no hepatosplenomegaly or lymphadenopathy. Slit-lamp examination shows cells and flare in the anterior chamber of both eyes, though she has no eye complaints.',
 labs:[['Leukocyte count','8,400/mm³'],['Hemoglobin','11.9 g/dL'],['Platelet count','380,000/mm³'],['ESR','28 mm/h'],['Antinuclear antibody','Positive, 1:320'],['Rheumatoid factor','Negative'],['Knee x-ray','Soft tissue swelling only']],
 ask:'Which is the most likely diagnosis, and what screening does she need?',
 c:[
  ['Systemic juvenile idiopathic arthritis; serial ferritin levels', 'Systemic JIA has daily fevers, salmon rash and organomegaly.'],
  ['Transient synovitis; reassurance', 'Transient synovitis resolves within days and involves the hip.'],
  ['Oligoarticular juvenile idiopathic arthritis; regular slit-lamp eye examinations', 'Correct. Oligoarticular JIA (4 or fewer joints, often knees and ankles) is most common in young girls with positive ANA. ANA positivity raises the risk of asymptomatic anterior uveitis, which can cause blindness, so regular slit-lamp screening is required.'],
  ['Reactive arthritis; stool cultures', 'Reactive arthritis follows infection and is rare at this age.'],
  ['Acute lymphoblastic leukemia; bone marrow biopsy', 'Leukemia can cause joint pain but usually with cytopenias, fever and night pain.'],
  ['Septic arthritis; joint aspiration and antibiotics', 'Septic arthritis is acute, with fever and usually one joint.'],
  ['Lyme arthritis; serologic testing only', 'Lyme arthritis is possible, but positive ANA and uveitis point to JIA.']
 ], a:2,
 k:'Oligoarticular JIA: ≤4 joints (knees, ankles), young girls, ANA positive → high risk of silent anterior uveitis; slit-lamp screening every 3–6 months.'
},
{
 id:'ms28', s:'Musculoskeletal', d:'Immunology',
 q:'A 41-year-old woman comes to the clinic because of pain and stiffness in her hands and wrists for 3 months. Stiffness lasts about 2 hours each morning. She smokes 1 pack of cigarettes daily. Several metacarpophalangeal and proximal interphalangeal joints on both hands and both wrists are swollen and tender. The distal interphalangeal joints are spared. There are no rashes or nail changes. Hand x-rays show periarticular osteopenia without erosions.',
 labs:[['ESR','46 mm/h'],['C-reactive protein','24 mg/L'],['Rheumatoid factor','Positive (IgM)'],['Anti-cyclic citrullinated peptide antibody','Strongly positive'],['Antinuclear antibody','Negative'],['Hemoglobin','11.4 g/dL']],
 ask:'Compared with rheumatoid factor, the second antibody listed has which characteristic?',
 c:[
  ['It is found in most healthy older adults', 'Low-titer RF, not anti-CCP, is common in healthy elderly people.'],
  ['It is less sensitive and less specific than rheumatoid factor', 'Anti-CCP has similar sensitivity and much higher specificity.'],
  ['It is diagnostic of Sjögren syndrome', 'Sjögren is associated with anti-Ro/SSA and anti-La/SSB.'],
  ['It appears only after joint erosions have developed', 'Anti-CCP can precede clinical disease by years.'],
  ['It binds double-stranded DNA', 'Anti-dsDNA is specific for lupus.'],
  ['It is an IgM antibody against the Fc region of IgG', 'This describes rheumatoid factor.'],
  ['It is more specific for rheumatoid arthritis and predicts more erosive disease', 'Correct. Anti-CCP antibodies target citrullinated proteins (citrullination is increased by smoking) and are highly specific (about 95%) for RA, can appear years before symptoms, and predict erosive disease. Rheumatoid factor (IgM against the Fc portion of IgG) is less specific.']
 ], a:6,
 k:'RA serology: RF = IgM anti-Fc of IgG (sensitive, not specific); anti-CCP = antibodies to citrullinated peptides (highly specific, early, predicts erosions; smoking and HLA-DR4 increase risk).'
},
{
 id:'ms29', s:'Musculoskeletal', d:'Microbiology',
 q:'A 24-year-old man from Connecticut comes to the clinic because of a swollen left knee for 3 weeks. He has had two similar episodes in the past 6 months that resolved after a few weeks. Last summer he went camping and later had a large, expanding red rash on his thigh that cleared without treatment, followed by facial droop on one side that improved over a month. He has no fever. The left knee has a large effusion with mild warmth and little pain. Joint aspiration is performed.',
 labs:[['Synovial leukocytes','24,000/mm³ (75% neutrophils)'],['Synovial Gram stain','No organisms'],['Synovial crystals','None'],['Lyme ELISA','Positive'],['Lyme IgG Western blot','Positive (8 of 10 bands)'],['Synovial PCR','Positive for the organism']],
 ask:'Which is the most appropriate treatment?',
 c:[
  ['Oral penicillin V for 7 days', 'Penicillin V is not standard and the duration is too short.'],
  ['Oral doxycycline for 28 days', 'Correct. Lyme arthritis (late disseminated Borrelia burgdorferi infection) causes recurrent large-joint effusions, usually the knee. Oral doxycycline (or amoxicillin) for 28 days is first line; IV ceftriaxone is used if arthritis persists.'],
  ['Methotrexate', 'Methotrexate is for inflammatory arthritis like RA, not infection.'],
  ['Colchicine', 'Colchicine treats crystal arthritis.'],
  ['No treatment because it will resolve on its own', 'Untreated Lyme arthritis can recur for years.'],
  ['Intra-articular glucocorticoid injection alone', 'Steroids do not treat the infection.'],
  ['Arthroscopic washout and IV vancomycin', 'This is for septic arthritis from gram-positive bacteria.']
 ], a:1,
 k:'Lyme disease stages: early localized (erythema migrans), early disseminated (multiple EM, facial palsy, carditis/AV block), late (migratory then monoarticular knee arthritis, encephalopathy). Doxycycline; ceftriaxone for refractory arthritis, carditis or CNS disease.'
},
{
 id:'ms30', s:'Musculoskeletal', d:'Pathology',
 q:'A 52-year-old woman comes to the clinic because of difficulty swallowing and heartburn for 1 year. For 5 years her fingers have turned white, then blue, then red in cold weather. She has tight, shiny skin on her fingers that does not extend above the wrists, and small dilated blood vessels on her face and palms. There are hard white nodules at her fingertips. Her blood pressure is 124/78 mm Hg. Esophageal manometry shows absent peristalsis in the lower two-thirds and low lower esophageal sphincter pressure.',
 labs:[['Antinuclear antibody','Positive, centromere pattern'],['Anti-Scl-70 antibody','Negative'],['Anti-RNA polymerase III','Negative'],['Creatinine','0.8 mg/dL'],['DLCO','62% of predicted'],['Echocardiography','Estimated pulmonary artery systolic pressure 48 mm Hg']],
 ask:'This patient is at greatest risk for which late complication?',
 c:[
  ['Lupus nephritis', 'This occurs in SLE.'],
  ['Rheumatoid nodules', 'These are features of RA.'],
  ['Rapidly progressive interstitial lung disease', 'Interstitial lung disease is more common with diffuse disease and anti-Scl-70.'],
  ['Pulmonary arterial hypertension', 'Correct. Limited cutaneous systemic sclerosis (CREST: calcinosis, Raynaud, esophageal dysmotility, sclerodactyly, telangiectasia) with anticentromere antibodies has a high risk of pulmonary arterial hypertension; her reduced DLCO and elevated pulmonary pressure support this.'],
  ['Achalasia with absent LES relaxation', 'Scleroderma causes low, not high, LES pressure.'],
  ['Scleroderma renal crisis', 'Renal crisis is more common in diffuse disease with anti-RNA polymerase III antibodies.'],
  ['Inflammatory myopathy', 'Overlap is possible but not the classic complication.']
 ], a:3,
 k:'Systemic sclerosis: limited (CREST, anticentromere, pulmonary arterial hypertension) vs diffuse (anti-Scl-70/topoisomerase I → interstitial lung disease; anti-RNA polymerase III → renal crisis, treat with ACE inhibitors).'
},
{
 id:'ms31', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 58-year-old man comes to the emergency department because of severe pain and swelling in his right great toe that began overnight. He has had three similar attacks this year. He has hypertension and chronic kidney disease. Medications include hydrochlorothiazide. The first metatarsophalangeal joint is red, hot and exquisitely tender. Aspiration shows needle-shaped crystals with negative birefringence. He has a history of a GI bleed with NSAIDs. He is treated with a drug that is effective when started early in an attack.',
 labs:[['Serum uric acid','9.4 mg/dL'],['Creatinine','1.8 mg/dL'],['Synovial leukocytes','32,000/mm³'],['Synovial Gram stain','No organisms']],
 ask:'This drug most likely reduces inflammation by which mechanism?',
 c:[
  ['Inhibiting phospholipase A2 by inducing lipocortin', 'This is how glucocorticoids act; they are an alternative, but colchicine is described here.'],
  ['Converting uric acid to allantoin', 'Pegloticase is used for refractory gout.'],
  ['Inhibiting xanthine oxidase', 'Allopurinol and febuxostat lower urate long term but are not started for acute relief.'],
  ['Inhibiting cyclooxygenase', 'NSAIDs work this way but are avoided due to his GI bleed and kidney disease.'],
  ['Binding tubulin and preventing microtubule polymerization in neutrophils, reducing their migration and activation', 'Correct. Colchicine binds tubulin, inhibits microtubule assembly, and impairs neutrophil chemotaxis, degranulation and inflammasome activation. Adverse effects include diarrhea, and doses are reduced in kidney disease.'],
  ['Increasing renal uric acid excretion', 'Probenecid is a uricosuric used for prevention.'],
  ['Blocking IL-6 receptors', 'Tocilizumab is used in RA.']
 ], a:4,
 k:'Colchicine: binds tubulin → inhibits microtubule polymerization → ↓neutrophil chemotaxis and degranulation; used for acute gout, prophylaxis, pericarditis, FMF. Toxicity: diarrhea, myopathy, myelosuppression; reduce dose in renal impairment.'
},
{
 id:'ne28', s:'Neurology', d:'Immunology',
 q:'A 64-year-old man with a 50-pack-year smoking history comes to the clinic because of weakness in his legs for 3 months. He has trouble climbing stairs and getting out of a chair, but his strength seems better after he has been walking for a while. He also has dry mouth, constipation and erectile dysfunction. He has lost 6 kg (13 lb). Examination shows weakness of hip flexors that improves after repeated contraction. Deep tendon reflexes are reduced but increase after 10 seconds of maximal contraction. Eye movements are normal. Chest CT shows a central hilar mass with mediastinal lymphadenopathy.',
 labs:[['Repetitive nerve stimulation, 3 Hz','Decremental response'],['Repetitive nerve stimulation, 50 Hz','Increase in amplitude over 200%'],['Acetylcholine receptor antibodies','Negative'],['Creatine kinase','Normal']],
 ask:'Autoantibodies directed at which target cause this weakness?',
 c:[
  ['Muscle-specific kinase (MuSK)', 'Anti-MuSK myasthenia gravis affects bulbar and neck muscles.'],
  ['Postsynaptic nicotinic acetylcholine receptors', 'This is myasthenia gravis, which worsens with use and often involves the eyes.'],
  ['Myelin-associated glycoprotein', 'Anti-MAG causes a demyelinating neuropathy.'],
  ['Voltage-gated potassium channels', 'These antibodies cause neuromyotonia or limbic encephalitis.'],
  ['Hu (ANNA-1) nuclear antigen', 'Anti-Hu causes sensory neuronopathy and encephalomyelitis.'],
  ['Presynaptic P/Q-type voltage-gated calcium channels', 'Correct. Lambert-Eaton myasthenic syndrome is a paraneoplastic disorder (often small cell lung cancer) with antibodies to presynaptic voltage-gated calcium channels, reducing acetylcholine release. Strength and reflexes improve with repeated use, and autonomic symptoms are common.'],
  ['Ganglioside GQ1b', 'This is Miller Fisher syndrome.']
 ], a:5,
 k:'Lambert-Eaton: antibodies to presynaptic P/Q VGCC (paraneoplastic, small cell lung cancer); proximal weakness that improves with use, hyporeflexia, autonomic symptoms; incremental response at high-frequency stimulation.'
},
{
 id:'ne29', s:'Neurology', d:'Physiology',
 q:'A neurophysiology laboratory records end-plate potentials in an isolated frog sartorius nerve-muscle preparation. The motor nerve is stimulated, and the end-plate potential and muscle contraction are recorded. Several conditions are tested in sequence, each after washout of the previous one.',
 ex:[{t:'table',title:'End-plate responses to nerve stimulation',head:['Condition','End-plate potential','Muscle contraction'],rows:[['Normal Ringer solution','Large, triggers action potential','Present'],['Bath calcium removed','Absent','Absent'],['Drug A added','Larger and prolonged','Present, with fasciculations at first'],['Drug B added','Small, below threshold','Absent'],['Drug C added','Absent; spontaneous miniature potentials also absent','Absent']]}],
 ask:'Drug C most likely acts by which mechanism?',
 c:[
  ['Cleaving SNARE proteins needed for synaptic vesicle fusion', 'Correct. Botulinum toxin cleaves SNARE proteins (SNAP-25, synaptobrevin, syntaxin), so neither evoked nor spontaneous vesicle release occurs, abolishing end-plate potentials and miniature end-plate potentials.'],
  ['Removing extracellular calcium', 'This is the second condition; it blocks evoked but not spontaneous release.'],
  ['Blocking voltage-gated sodium channels in the muscle', 'The end-plate potential would still be present; only the muscle action potential would fail.'],
  ['Inhibiting acetylcholinesterase', 'This is drug A: the end-plate potential becomes larger and longer.'],
  ['Depolarizing nicotinic receptor agonist', 'Succinylcholine causes fasciculations followed by block, with depolarized end plates.'],
  ['Competitively blocking nicotinic receptors', 'This is drug B (e.g., tubocurarine): small end-plate potentials remain, and miniature potentials would still occur but be smaller.'],
  ['Inhibiting choline reuptake', 'Hemicholinium depletes acetylcholine slowly with repeated stimulation.']
 ], a:0,
 k:'NMJ: Ca²⁺ influx through presynaptic VGCC → SNARE-mediated ACh release → nicotinic receptors → end-plate potential. Botulinum cleaves SNAREs; AChE inhibitors prolong EPP; curare blocks receptors; low Ca²⁺ blocks evoked release.'
},
{
 id:'ne30', s:'Neurology', d:'Pathology',
 q:'A 61-year-old woman is brought to the emergency department because of a generalized seizure. Her husband says she has had morning headaches for 3 weeks and has been bumping into objects on her left side. She has a 40-pack-year smoking history and had a mastectomy for breast cancer 6 years ago. She is drowsy but follows commands. There is a left homonymous hemianopia and mild left-sided weakness. MRI of the brain with contrast shows three round, ring-enhancing lesions of different sizes at the junction of gray and white matter, each surrounded by extensive edema.',
 labs:[['Leukocyte count','8,900/mm³'],['Calcium','9.6 mg/dL'],['Sodium','139 mEq/L'],['Chest CT','2.5-cm spiculated mass in the right upper lobe']],
 ask:'Which is the most likely nature of the brain lesions?',
 c:[
  ['Glioblastoma', 'Glioblastoma is usually a single butterfly or irregular mass with central necrosis, not multiple round lesions at the gray-white junction.'],
  ['Metastatic carcinoma', 'Correct. Brain metastases are the most common intracranial tumors in adults. They are usually multiple, well-circumscribed, located at the gray-white junction where vessels narrow, and surrounded by much edema. Lung, breast, melanoma, kidney and colon are common sources.'],
  ['Brain abscess', 'Abscesses can be ring enhancing, but she has no fever and has a known lung mass.'],
  ['Meningioma', 'Meningiomas are extra-axial and attached to the dura.'],
  ['Oligodendroglioma', 'This is a slow-growing calcified frontal tumor.'],
  ['Primary CNS lymphoma', 'Lymphoma is usually periventricular and occurs mainly in immunosuppressed patients.'],
  ['Multiple sclerosis plaques', 'MS plaques are periventricular, ovoid and do not cause this much edema.']
 ], a:1,
 k:'Brain metastases: most common adult brain tumor; multiple, gray-white junction, circumscribed with edema; sources lung > breast > melanoma > kidney > colon.'
},
{
 id:'ne31', s:'Neurology', d:'Anatomy',
 q:'A 58-year-old man comes to the clinic because of numbness and tingling in his feet for 6 months and unsteadiness in the dark. He had a partial gastrectomy 12 years ago for peptic ulcer disease. He follows a regular diet. He has a smooth tongue. Vibration and joint position sense are lost in both feet. The Romberg sign is positive. Strength is mildly reduced in both legs. Knee reflexes are brisk, ankle reflexes are absent, and the plantar responses are extensor. MRI of the spine shows increased T2 signal in the posterior part of the cervical and thoracic spinal cord.',
 labs:[['Hemoglobin','10.2 g/dL'],['MCV','112 fL'],['Vitamin B12','110 pg/mL (low)'],['Methylmalonic acid','High'],['Homocysteine','High'],['Copper','Normal']],
 ask:'Damage to which spinal cord tracts explains the combination of findings?',
 c:[
  ['One half of the spinal cord', 'Brown-Séquard syndrome causes asymmetric findings.'],
  ['Spinocerebellar tracts only', 'This would cause ataxia without upper motor neuron signs or proprioceptive loss.'],
  ['Spinothalamic tracts and anterior horns', 'This pattern fits syringomyelia (cape-like loss of pain and temperature).'],
  ['Dorsal columns only', 'Isolated dorsal column damage (tabes dorsalis) does not cause upper motor neuron signs.'],
  ['Anterior horn cells and lateral corticospinal tracts', 'This is amyotrophic lateral sclerosis, with no sensory loss.'],
  ['Anterior two-thirds of the cord', 'Anterior spinal artery infarct spares the dorsal columns.'],
  ['Dorsal columns and lateral corticospinal tracts, with peripheral neuropathy', 'Correct. Subacute combined degeneration from B12 deficiency damages the dorsal columns (loss of vibration and position sense, Romberg sign) and lateral corticospinal tracts (weakness, hyperreflexia, extensor plantars). Coexisting neuropathy explains absent ankle reflexes.']
 ], a:6,
 k:'Subacute combined degeneration (B12, also copper or nitrous oxide): dorsal columns + lateral corticospinal tracts ± spinocerebellar tracts and peripheral neuropathy.'
},
{
 id:'ne32', s:'Neurology', d:'Microbiology',
 q:'A 34-year-old man is admitted because of fever, agitation and difficulty swallowing for 3 days. Two months ago, while living in a rural area abroad, he was bitten on the hand by a stray dog and did not seek care. He now has painful spasms of his throat when he tries to drink water, and even a breeze on his face triggers spasms. He has periods of confusion and hallucinations alternating with lucidity. Temperature is 39.2°C (102.6°F). He drools and has tingling at the healed bite site. He dies 8 days later. At autopsy, neurons of the hippocampus and Purkinje cells of the cerebellum contain eosinophilic cytoplasmic inclusions.',
 labs:[['CSF leukocytes','60/mm³ (lymphocytes)'],['CSF protein','72 mg/dL'],['CSF glucose','62 mg/dL'],['Skin biopsy from nape of neck','Positive by immunofluorescence for viral antigen']],
 ask:'The causative virus reaches the central nervous system by which route?',
 c:[
  ['Direct extension from middle ear infection', 'This causes bacterial brain abscess.'],
  ['Infecting oligodendrocytes after blood-borne spread', 'JC virus infects oligodendrocytes in PML.'],
  ['Binding acetylcholine receptors at the neuromuscular junction and traveling retrograde along peripheral nerves', 'Correct. Rabies virus (a bullet-shaped, enveloped negative-sense RNA virus) binds nicotinic ACh receptors, then moves by retrograde axonal transport (dynein) to the CNS. The long incubation reflects distance from the bite. Negri bodies are cytoplasmic inclusions in hippocampal and Purkinje neurons.'],
  ['Passing through the cribriform plate from the nasal mucosa', 'This route is used by Naegleria fowleri.'],
  ['Spreading in the bloodstream to the choroid plexus', 'Enteroviruses and bacteria can seed the meninges this way, but rabies travels in nerves.'],
  ['Infecting monocytes that cross the blood-brain barrier', 'This "Trojan horse" route is used by HIV, not rabies.'],
  ['Anterograde axonal transport from sensory ganglia', 'HSV reactivates and spreads this way from latent ganglia.']
 ], a:2,
 k:'Rabies: bullet-shaped negative-sense ssRNA rhabdovirus; binds nicotinic AChR, retrograde transport to CNS; hydrophobia, agitation, then paralysis, coma; Negri bodies (hippocampus, Purkinje cells). Postexposure: wound care, rabies immune globulin plus vaccine.'
},
{
 id:'ne33', s:'Neurology', d:'Pathology',
 q:'A 32-year-old man comes to the clinic because of headaches, unsteady gait and falling to the left for 2 months. His father died of kidney cancer at age 45, and his aunt had surgery for an adrenal tumor. He has a wide-based gait and dysmetria on left finger-to-nose testing. Funduscopic examination shows a reddish vascular lesion with a dilated feeding vessel in the right retina. MRI shows a cystic mass in the left cerebellar hemisphere with an enhancing mural nodule. CT of the abdomen shows multiple bilateral renal cysts and a 2.5-cm solid enhancing mass in the right kidney.',
 labs:[['Hemoglobin','18.6 g/dL (high)'],['Hematocrit','56%'],['Erythropoietin','High'],['Plasma metanephrines','Normal']],
 ask:'The cerebellar tumor most likely secretes which substance that explains his blood count?',
 c:[
  ['Vasopressin', 'Ectopic ADH causes hyponatremia.'],
  ['Parathyroid hormone-related peptide', 'This causes hypercalcemia.'],
  ['Prolactin', 'Prolactinomas are pituitary tumors.'],
  ['Growth hormone', 'This would cause acromegaly.'],
  ['Catecholamines', 'Pheochromocytomas in VHL secrete catecholamines, but his metanephrines are normal.'],
  ['Erythropoietin', 'Correct. Hemangioblastoma (cystic cerebellar tumor with mural nodule of capillaries and foamy stromal cells) can produce erythropoietin, causing secondary polycythemia. With retinal hemangioblastoma, renal cysts and renal cell carcinoma, this is von Hippel-Lindau disease (VHL gene, chromosome 3p).'],
  ['ACTH', 'ACTH production would cause Cushing syndrome, not polycythemia.']
 ], a:5,
 k:'Hemangioblastoma: cerebellum (also retina, spinal cord), cystic with mural nodule, foamy stromal cells and capillaries; may secrete EPO → polycythemia; associated with von Hippel-Lindau disease.'
},
{
 id:'ne34', s:'Neurology', d:'Physiology',
 q:'A sensory physiology study records from single afferent fibers in the median nerve of a healthy volunteer while precise stimuli are applied to the glabrous skin of the fingertip. Four receptor types are identified by their response patterns.',
 ex:[{t:'table',title:'Mechanoreceptor responses in fingertip skin',head:['Receptor','Adaptation','Receptive field','Best stimulus'],rows:[['Type 1','Rapid','Small, sharp borders','Light touch, low-frequency flutter (~30 Hz)'],['Type 2','Slow','Small, sharp borders','Steady pressure, edges and texture'],['Type 3','Very rapid','Large, poorly defined','High-frequency vibration (~250 Hz)'],['Type 4','Slow','Large','Skin stretch']]}],
 ask:'Receptor type 3 is most likely which structure?',
 c:[
  ['Pacinian corpuscle in the deep dermis and subcutaneous tissue', 'Correct. Pacinian corpuscles have onion-like lamellae that filter out steady pressure, so they adapt very rapidly and detect high-frequency vibration over large receptive fields.'],
  ['Merkel disc in the basal epidermis', 'Merkel discs (type 2) adapt slowly and sense pressure, edges and texture.'],
  ['Muscle spindle', 'Muscle spindles sense muscle length.'],
  ['Meissner corpuscle in the dermal papillae', 'Meissner corpuscles (type 1) adapt rapidly, have small fields and sense light touch and flutter.'],
  ['Free nerve ending', 'Free nerve endings sense pain and temperature.'],
  ['Ruffini ending in the dermis', 'Ruffini endings (type 4) adapt slowly and sense stretch.'],
  ['Golgi tendon organ', 'Golgi tendon organs sense muscle tension.']
 ], a:0,
 k:'Mechanoreceptors: Meissner (rapid, small field, light touch, glabrous skin), Pacinian (very rapid, deep, vibration), Merkel (slow, pressure, texture), Ruffini (slow, stretch), free endings (pain, temperature).'
},
{
 id:'ne35', s:'Neurology', d:'Anatomy',
 q:'A 56-year-old man comes to the clinic because of unsteadiness when walking in the dark and episodes of sudden, stabbing pains in his legs for 1 year. He had a painless genital sore in his 20s that was not treated. He walks with a wide-based, foot-slapping gait. Vibration and joint position sense are absent in the legs, and the Romberg sign is positive. Knee and ankle reflexes are absent. Strength is normal, and plantar responses are flexor. His pupils are small, do not constrict to light, but constrict when he focuses on a near object. His right knee is swollen, deformed and painless.',
 labs:[['Serum RPR','Reactive, 1:8'],['Serum FTA-ABS','Reactive'],['CSF VDRL','Reactive'],['CSF leukocytes','18/mm³ (lymphocytes)'],['CSF protein','62 mg/dL']],
 ask:'Degeneration of which structures accounts for his sensory ataxia and absent reflexes?',
 c:[
  ['Ventral roots', 'Ventral root damage causes weakness, not sensory loss.'],
  ['Cerebellar vermis', 'Cerebellar ataxia does not worsen with eyes closed and does not cause absent reflexes or proprioceptive loss.'],
  ['Spinothalamic tracts', 'These carry pain and temperature, not proprioception.'],
  ['Peripheral nerve myelin from autoimmune attack', 'Demyelinating neuropathy does not explain reactive CSF VDRL or Argyll Robertson pupils.'],
  ['Dorsal roots and dorsal columns of the spinal cord', 'Correct. Tabes dorsalis (tertiary neurosyphilis) destroys the dorsal roots and dorsal columns, causing loss of proprioception and vibration, sensory ataxia, absent reflexes (loss of the afferent limb), lightning pains, Charcot joints, and Argyll Robertson pupils.'],
  ['Anterior horn cells', 'Anterior horn loss causes weakness with fasciculations, not sensory ataxia.'],
  ['Lateral corticospinal tracts', 'Damage here causes weakness with upper motor neuron signs.']
 ], a:4,
 k:'Tabes dorsalis: tertiary syphilis, degeneration of dorsal roots/dorsal columns → sensory ataxia, positive Romberg, absent reflexes, lightning pains, Charcot joints, Argyll Robertson pupils (accommodate but do not react).'
},
{
 id:'ne36', s:'Neurology', d:'Pathology',
 q:'A 43-year-old woman is brought to the emergency department 1 hour after the sudden onset of the worst headache of her life while lifting a heavy box. She vomited twice and briefly lost consciousness. She has autosomal dominant polycystic kidney disease and hypertension. She smokes. Her blood pressure is 182/104 mm Hg. She has neck stiffness and photophobia. The right pupil is dilated and poorly reactive, and the right eye is turned down and out. Noncontrast CT of the head shows blood in the basal cisterns.',
 labs:[['Creatinine','1.6 mg/dL'],['Platelet count','248,000/mm³'],['INR','1.0'],['Sodium','139 mEq/L']],
 ask:'The ruptured lesion is most likely located at which site, and what is its structural cause?',
 c:[
  ['Lenticulostriate arteries; Charcot-Bouchard microaneurysms', 'These cause deep intraparenchymal hemorrhage in hypertension.'],
  ['Bridging veins; brain atrophy', 'This causes subdural hematoma.'],
  ['Basilar artery; dissection from trauma', 'Basilar dissection causes brainstem ischemia.'],
  ['Junction of the posterior communicating and internal carotid arteries; congenital weakness of the media at a branch point', 'Correct. Saccular (berry) aneurysms arise at arterial branch points in the circle of Willis where the media is thin. A posterior communicating aneurysm can compress cranial nerve III, causing a dilated pupil and down-and-out eye. ADPKD is a risk factor.'],
  ['Anterior communicating artery; atherosclerosis', 'AComm is the most common site, but it causes visual field defects, not CN III palsy, and berry aneurysms are not mainly atherosclerotic.'],
  ['Cortical arteries; amyloid deposition', 'Amyloid angiopathy causes lobar hemorrhages in older adults.'],
  ['Middle meningeal artery; skull fracture', 'This causes epidural hematoma after trauma.']
 ], a:3,
 k:'Saccular aneurysm: circle of Willis branch points (media weakness); AComm most common; PComm compresses CN III (blown pupil). Risks: ADPKD, Ehlers-Danlos, Marfan, smoking, hypertension. SAH: thunderclap headache, xanthochromia; complications include vasospasm (nimodipine), rebleeding, hydrocephalus, hyponatremia.'
},
{
 id:'ne37', s:'Neurology', d:'Genetics',
 q:'A 34-year-old man comes to the clinic because he has trouble letting go of objects after gripping them and has weakness in his hands. He has had cataracts removed from both eyes. He is balding at the front of his scalp. His mother had cataracts at age 55 and no other symptoms. His 6-year-old son was born with severe hypotonia and needed a ventilator for 2 weeks after birth. On examination he has a long, thin face with drooping eyelids, wasting of the temporalis muscles and weakness of distal hand muscles. After a firm handshake, he takes several seconds to release. Percussion of the thenar eminence produces a sustained contraction. ECG shows first-degree AV block.',
 labs:[['Creatine kinase','310 U/L (mildly high)'],['Glucose','128 mg/dL'],['EMG','Myotonic discharges with "dive-bomber" sound'],['Genetic testing','CTG repeat expansion in DMPK gene (850 repeats)']],
 ask:'Which genetic phenomenon best explains the worsening severity and earlier onset across three generations?',
 c:[
  ['Uniparental disomy', 'UPD is inheritance of two copies from one parent.'],
  ['Germline mosaicism', 'Mosaicism explains affected siblings of unaffected parents.'],
  ['Incomplete penetrance', 'Penetrance describes whether a genotype shows a phenotype, not worsening by generation.'],
  ['Locus heterogeneity', 'This refers to mutations at different genes causing the same phenotype.'],
  ['Genomic imprinting', 'Imprinting affects which parent\'s allele is expressed, as in Prader-Willi and Angelman syndromes.'],
  ['Anticipation from expansion of an unstable trinucleotide repeat', 'Correct. Myotonic dystrophy type 1 is autosomal dominant, caused by CTG repeat expansion in DMPK. The repeat lengthens with transmission, so disease appears earlier and more severely in each generation (anticipation); congenital disease is usually inherited from the mother.'],
  ['Mitochondrial heteroplasmy', 'Mitochondrial disorders pass only through the mother but do not show repeat expansion.']
 ], a:5,
 k:'Myotonic dystrophy type 1: autosomal dominant CTG repeat in DMPK; myotonia, distal weakness, cataracts, frontal balding, testicular atrophy, cardiac conduction defects, insulin resistance; anticipation (congenital form via mother).'
},
{
 id:'ps20', s:'Psychiatry', d:'Behavioral science',
 q:'A 23-year-old man is brought to the clinic by his parents because of strange behavior for 9 months. He dropped out of college, spends most days in his room, and rarely showers. He believes his neighbors installed cameras in the walls to broadcast his thoughts on the internet. He hears two voices commenting on his actions. During the interview, his face shows little expression, he speaks only a few words in response to questions, and he says he does not care about seeing friends or doing things he used to enjoy. He takes no drugs, and a urine drug screen is negative. He has no history of mood episodes. Thyroid function and MRI of the brain are normal. He is started on risperidone.',
 labs:[['Urine drug screen','Negative'],['TSH','2.2 µU/mL'],['MRI brain','No abnormalities']],
 ask:'Which of his symptoms is likely to respond least to the medication?',
 c:[
  ['Insomnia', 'Sleep usually improves with treatment.'],
  ['Thought broadcasting', 'This is a positive symptom.'],
  ['Disorganized behavior', 'Disorganization often improves partly with treatment.'],
  ['Auditory hallucinations of commenting voices', 'Hallucinations are positive symptoms and usually respond well to antipsychotics.'],
  ['Agitation', 'Agitation responds to antipsychotics.'],
  ['Persecutory delusions about cameras', 'Delusions are positive symptoms and usually improve.'],
  ['Flat affect, poverty of speech and loss of motivation', 'Correct. These are negative symptoms of schizophrenia, which respond poorly to antipsychotics compared with positive symptoms (delusions, hallucinations) and are major drivers of long-term disability.']
 ], a:6,
 k:'Schizophrenia: ≥6 months with ≥2 of delusions, hallucinations, disorganized speech/behavior, negative symptoms. Positive symptoms respond to antipsychotics (D2 blockade); negative symptoms (flat affect, alogia, avolition, anhedonia, asociality) respond poorly.'
},
{
 id:'ps21', s:'Psychiatry', d:'Behavioral science',
 q:'A 26-year-old woman is brought to the emergency department by her roommate because she has been talking to people who are not there and saying that the government has implanted a chip in her teeth. The symptoms started 3 weeks ago after her father died suddenly. Before this she was working as an accountant and had no psychiatric history. She has not been sleeping well. She takes no drugs; urine drug screen is negative. Physical examination, glucose, electrolytes, thyroid function and head CT are normal. She is treated with a low-dose antipsychotic. The hallucinations and delusions stop 5 days after admission, about 26 days after they began. At follow-up 2 months later she remains well and has returned to work.',
 labs:[['Urine drug screen','Negative'],['TSH','1.8 µU/mL'],['Head CT','Normal'],['HIV','Negative'],['RPR','Nonreactive']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Delusional disorder', 'Delusional disorder lasts at least 1 month without prominent hallucinations or functional decline.'],
  ['Substance-induced psychotic disorder', 'Drug screen and history are negative.'],
  ['Adjustment disorder', 'Adjustment disorder causes emotional or behavioral symptoms, not psychosis.'],
  ['Schizophrenia', 'Schizophrenia requires at least 6 months of disturbance.'],
  ['Brief psychotic disorder', 'Correct. Psychotic symptoms lasting at least 1 day but less than 1 month, often after a major stressor, with full return to baseline, define brief psychotic disorder.'],
  ['Major depressive disorder with psychotic features', 'She has no depressive episode; psychosis occurs only within mood episodes in this disorder.'],
  ['Schizophreniform disorder', 'Schizophreniform requires symptoms lasting 1 to 6 months.']
 ], a:4,
 k:'Psychosis by duration: brief psychotic disorder 1 day–<1 month; schizophreniform 1–6 months; schizophrenia ≥6 months. Brief psychotic disorder often follows stress and fully resolves.'
},
{
 id:'ps22', s:'Psychiatry', d:'Behavioral science',
 q:'A 54-year-old man is brought to the clinic by his wife because for 8 months he has been convinced that she is having an affair with a coworker. He checks her phone, follows her to work and has hired a private investigator, who found no evidence. He describes his marriage as otherwise loving. He continues to work full time as an engineer, pays the bills and maintains friendships. He denies hallucinations. His speech is organized and his affect is appropriate. He has no history of mood episodes and does not drink alcohol or use drugs. Neurologic examination and cognitive screening are normal.',
 labs:[['MoCA','29/30'],['TSH','1.6 µU/mL'],['Vitamin B12','520 pg/mL'],['MRI brain','Normal for age']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Obsessive-compulsive disorder', 'Obsessions are recognized as excessive; delusions are held with full conviction.'],
  ['Delusional disorder, jealous type', 'Correct. Delusional disorder is one or more fixed false beliefs lasting at least 1 month without other psychotic symptoms; functioning is largely preserved apart from the delusion. Jealous type is a common subtype.'],
  ['Shared psychotic disorder', 'He holds the belief alone; it was not adopted from another person.'],
  ['Major depressive disorder with psychotic features', 'He has no depressive episode.'],
  ['Paranoid personality disorder', 'Paranoid personality is a long-standing pattern of distrust, not a fixed false belief that began recently.'],
  ['Frontotemporal dementia', 'Cognition and behavior outside the delusion are intact.'],
  ['Schizophrenia', 'Schizophrenia requires two or more psychotic symptoms (such as hallucinations or disorganization) and usually functional decline.']
 ], a:1,
 k:'Delusional disorder: ≥1 month of nonbizarre (or bizarre) delusions without other prominent psychotic symptoms; function otherwise preserved. Subtypes: jealous, persecutory, erotomanic, grandiose, somatic.'
},
{
 id:'ps23', s:'Psychiatry', d:'Behavioral science',
 q:'A 31-year-old woman is admitted to the psychiatric unit. Over the past 2 years she has had periods of decreased need for sleep, rapid speech and spending sprees, each lasting several weeks, and two periods of low mood. During all of these episodes she heard voices telling her she was chosen by God. Between mood episodes, including a 4-month period last year when her mood was normal, she continued to hear the voices and believed her neighbors were monitoring her. A urine drug screen is negative. Thyroid function and MRI of the brain are normal.',
 labs:[['Urine drug screen','Negative'],['TSH','2.4 µU/mL'],['Pregnancy test','Negative']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Borderline personality disorder', 'This involves unstable mood and relationships, not sustained manic episodes with psychosis.'],
  ['Bipolar I disorder with psychotic features', 'In bipolar disorder, psychosis occurs only during mood episodes.'],
  ['Major depressive disorder with psychotic features', 'She has had manic episodes.'],
  ['Schizoaffective disorder, bipolar type', 'Correct. Schizoaffective disorder requires mood episodes that occur during most of the illness plus at least 2 weeks of delusions or hallucinations without a mood episode. Psychosis persisting during periods of normal mood distinguishes it from bipolar disorder with psychotic features.'],
  ['Schizophrenia', 'Prominent mood episodes for most of the illness point to schizoaffective disorder.'],
  ['Delusional disorder', 'She has hallucinations and full mood episodes.'],
  ['Cyclothymic disorder', 'Cyclothymia involves mild mood swings without psychosis.']
 ], a:3,
 k:'Schizoaffective disorder: mood episodes (manic or depressive) for most of the illness + ≥2 weeks of psychosis without mood symptoms. Bipolar/MDD with psychotic features: psychosis only during mood episodes.'
},
{
 id:'ps24', s:'Psychiatry', d:'Pharmacology',
 q:'A 72-year-old man with chronic depression and diabetic neuropathy is brought to the emergency department because of confusion and inability to urinate for 1 day. His dose of a psychiatric medication was increased from 50 mg to 150 mg nightly 1 week ago. He also has benign prostatic hyperplasia. His temperature is 37.9°C (100.2°F), pulse is 112/min and blood pressure is 102/64 mm Hg when standing (128/78 lying). His skin is dry and flushed, the pupils are dilated, bowel sounds are reduced, and the bladder is palpable to the umbilicus. ECG shows sinus tachycardia with a QRS duration of 108 msec.',
 labs:[['Glucose','142 mg/dL'],['Sodium','138 mEq/L'],['Creatinine','1.4 mg/dL'],['Bladder scan','1,100 mL'],['Urinalysis','Normal']],
 ask:'Blockade of which receptors best explains his urinary retention, confusion and dry skin, and which other effect explains the standing hypotension?',
 c:[
  ['Dopamine D2 receptors; β1-adrenergic blockade', 'D2 blockade causes extrapyramidal effects; TCAs do not block β1 receptors.'],
  ['Nicotinic receptors at the ganglia; calcium channel blockade', 'TCAs do not block ganglia or calcium channels.'],
  ['Muscarinic acetylcholine receptors; α1-adrenergic blockade', 'Correct. Tricyclic antidepressants such as amitriptyline block muscarinic receptors (dry skin, urinary retention, constipation, confusion, mydriasis, tachycardia), α1 receptors (orthostatic hypotension) and H1 receptors (sedation), and fast sodium channels in toxicity (QRS widening).'],
  ['Opioid receptors; vasopressin antagonism', 'These are not TCA mechanisms.'],
  ['GABA-A receptors; potassium channel blockade', 'TCAs do not act on GABA-A receptors.'],
  ['Histamine H1 receptors; α2-adrenergic agonism', 'H1 blockade causes sedation, and α2 agonism is not a TCA action.'],
  ['Serotonin 5-HT2A receptors; histamine H2 blockade', 'These do not explain anticholinergic signs or orthostasis.']
 ], a:2,
 k:'TCA adverse effects ("3 Cs": convulsions, coma, cardiotoxicity): anticholinergic (muscarinic), α1 blockade (orthostasis), H1 (sedation), Na⁺ channel blockade (wide QRS; treat with sodium bicarbonate). Avoid in elderly (Beers list).'
},
{
 id:'ps25', s:'Psychiatry', d:'Behavioral science',
 q:'A 38-year-old woman comes to the clinic because she has been worrying about many things for over a year. She worries about her children\'s safety, her job performance, money and her parents\' health, even when things are going well. She finds it hard to stop worrying. She has trouble falling asleep, feels tense and tired most days and has trouble concentrating at work. She has no panic attacks, no specific fears, and no repeated rituals. She drinks one glass of wine weekly. Physical examination is normal.',
 labs:[['TSH','1.9 µU/mL'],['Glucose','88 mg/dL'],['Hemoglobin','13.6 g/dL'],['GAD-7 score','15']],
 ask:'Which is the most appropriate first-line long-term pharmacotherapy along with cognitive behavioral therapy?',
 c:[
  ['A selective serotonin reuptake inhibitor such as escitalopram', 'Correct. Generalized anxiety disorder (excessive worry about many things for at least 6 months with restlessness, fatigue, poor concentration, irritability, muscle tension or sleep problems) is treated first with CBT and SSRIs or SNRIs.'],
  ['Zolpidem nightly', 'Treating insomnia alone does not treat GAD.'],
  ['Haloperidol at bedtime', 'Antipsychotics are not first line for anxiety.'],
  ['Methylphenidate for concentration', 'Stimulants can worsen anxiety.'],
  ['Propranolol before work', 'β-blockers help performance anxiety, not generalized worry.'],
  ['Alprazolam daily as needed for worry', 'Benzodiazepines act quickly but risk dependence and are not first-line long-term therapy.'],
  ['Lithium', 'Lithium is a mood stabilizer for bipolar disorder.']
 ], a:0,
 k:'GAD: excessive worry ≥6 months about multiple things + ≥3 of restlessness, fatigue, poor concentration, irritability, muscle tension, sleep disturbance. First line: CBT, SSRIs/SNRIs; buspirone alternative; benzodiazepines short term only.'
},
{
 id:'rn23', s:'Renal', d:'Physiology',
 q:'A renal physiology study infuses glucose at increasing rates into healthy volunteers while measuring plasma glucose, filtered load, reabsorption and urinary excretion. GFR is constant at 125 mL/min. The results are shown.',
 ex:[{t:'line',title:'Glucose titration curve',x:{label:'Plasma glucose (mg/dL)',min:0,max:800,step:100},y:{label:'Glucose (mg/min)',min:0,max:800,step:100},series:[{name:'Filtered load',pts:[[0,0],[200,250],[400,500],[600,750],[640,800]]},{name:'Reabsorbed',pts:[[0,0],[200,250],[250,300],[300,345],[350,370],[400,375],[600,375],[800,375]],dash:true},{name:'Excreted',pts:[[0,0],[200,0],[250,8],[300,30],[400,125],[600,375],[640,425]],dots:true}]}],
 labs:[['Transport maximum (Tm)','375 mg/min'],['Glucose first appears in urine at','About 200 mg/dL'],['Plasma glucose when all nephrons saturated','About 350 mg/dL']],
 ask:'Glucose appears in the urine at a lower plasma concentration than would be predicted from the transport maximum. Which best explains this "splay"?',
 c:[
  ['Osmotic diuresis increases glucose reabsorption', 'Osmotic diuresis reduces water reabsorption; it does not raise glucose transport.'],
  ['GFR falls as plasma glucose rises', 'GFR is held constant in this study.'],
  ['Glucose is secreted by the proximal tubule at high concentrations', 'Glucose is not secreted.'],
  ['Insulin inhibits SGLT2 at high glucose concentrations', 'Insulin does not regulate SGLT2 in this way.'],
  ['Nephrons differ in their filtered load and reabsorptive capacity, so some saturate before others', 'Correct. Splay reflects heterogeneity among nephrons (and the kinetics of SGLT2 carriers): nephrons with high filtration relative to transport capacity saturate first, so glucose appears in urine before the average Tm is reached.'],
  ['Filtered glucose is bound to plasma proteins', 'Glucose is freely filtered.'],
  ['Glucose is reabsorbed in the collecting duct when proximal transport fails', 'The collecting duct does not reabsorb meaningful glucose.']
 ], a:4,
 k:'Glucose titration: threshold ~200 mg/dL (first appears in urine), Tm ~375 mg/min (all nephrons saturated). Splay = nephron heterogeneity. SGLT2 inhibitors lower the threshold; pregnancy lowers it too.'
},
{
 id:'rn24', s:'Renal', d:'Histology',
 q:'A 38-year-old woman comes to the clinic because of fatigue and high blood pressure discovered at a work screening. Since childhood she has had many urinary tract infections, several with fever and flank pain. She was told as a child that urine flowed backward from her bladder toward her kidneys. Her blood pressure is 156/98 mm Hg. Ultrasound shows a small, irregular right kidney with coarse cortical scars overlying blunted, dilated calyces, mainly at the upper and lower poles. A biopsy specimen of the right kidney is obtained.',
 labs:[['Creatinine','1.7 mg/dL'],['Urinalysis','Protein 1+, leukocytes 5–10/HPF, no casts'],['Urine culture','No growth'],['Hemoglobin','11.6 g/dL']],
 ask:'Which finding is most likely seen on microscopy of the scarred areas?',
 c:[
  ['Atrophic tubules filled with eosinophilic colloid-like casts resembling thyroid follicles, with interstitial fibrosis and chronic inflammation', 'Correct. Chronic pyelonephritis (here from vesicoureteral reflux) causes coarse corticomedullary scars over blunted calyces. Microscopy shows "thyroidization": dilated atrophic tubules with eosinophilic casts, interstitial fibrosis and lymphocytes.'],
  ['Hyaline arteriolosclerosis with fine granular cortical surface', 'This is benign nephrosclerosis with symmetric small kidneys.'],
  ['Apple-green birefringent deposits in glomeruli', 'This is amyloidosis.'],
  ['Crescents in Bowman space', 'This is rapidly progressive glomerulonephritis.'],
  ['Noncaseating granulomas with eosinophils in the interstitium', 'This suggests drug-induced acute interstitial nephritis.'],
  ['Neutrophils in tubules forming white cell casts', 'This is acute pyelonephritis.'],
  ['Wire-loop capillary thickening', 'This is lupus nephritis.']
 ], a:0,
 k:'Chronic pyelonephritis: recurrent infection with reflux or obstruction; asymmetric coarse scars over blunted calyces (poles); tubules with eosinophilic casts ("thyroidization"); xanthogranulomatous variant has foamy macrophages.'
},
{
 id:'rn25', s:'Renal', d:'Pharmacology',
 q:'A 66-year-old woman with hypertension comes to the clinic for follow-up 3 months after starting a new antihypertensive medication. Her blood pressure has improved to 132/80 mm Hg. She has had no symptoms. She has osteoporosis and a history of calcium oxalate kidney stones. Her other medications are calcium and vitamin D supplements. Laboratory studies before and after starting the drug are shown.',
 ex:[{t:'table',title:'Laboratory values',head:['Test','Before','3 months after'],rows:[['Sodium (mEq/L)','140','136'],['Potassium (mEq/L)','4.4','3.4'],['Calcium (mg/dL)','9.6','10.4'],['Glucose (mg/dL)','98','118'],['Uric acid (mg/dL)','5.2','7.1'],['Urine calcium (mg/24 h)','280','160']]}],
 ask:'The drug most likely acts by inhibiting which transporter?',
 c:[
  ['Carbonic anhydrase in the proximal tubule', 'Acetazolamide causes metabolic acidosis and can promote calcium phosphate stones.'],
  ['Mineralocorticoid receptor in principal cells', 'Spironolactone causes hyperkalemia.'],
  ['Aquaporin-2 via V2 receptor antagonism', 'Vaptans cause free water loss and raise sodium.'],
  ['Na⁺-Cl⁻ cotransporter in the distal convoluted tubule', 'Correct. Thiazides block NCC in the DCT. They increase calcium reabsorption (useful for calcium stones and osteoporosis), causing mild hypercalcemia, and cause hypokalemia, hyponatremia, hyperglycemia, hyperuricemia and hyperlipidemia.'],
  ['Na⁺-K⁺-2Cl⁻ cotransporter in the thick ascending limb', 'Loop diuretics increase calcium excretion.'],
  ['Epithelial sodium channel in the collecting duct', 'Amiloride is potassium sparing.'],
  ['SGLT2 in the proximal tubule', 'SGLT2 inhibitors lower glucose.']
 ], a:3,
 k:'Thiazides (NCC in DCT): hypo-K, hypo-Na, metabolic alkalosis, hyperGLUC (glucose, lipids, uric acid, calcium). Hypocalciuric effect useful in calcium stones, osteoporosis; also used in nephrogenic DI.'
},
{
 id:'rn26', s:'Renal', d:'Physiology',
 q:'A 4-year-old boy is evaluated for poor growth and bowed legs. He drinks large amounts of water and urinates frequently. His height is below the 3rd percentile. Examination shows widened wrists and bowing of the legs. Urinalysis shows glucose 2+ with a normal blood glucose, and protein 1+. X-rays show rickets. Further testing shows increased urinary excretion of phosphate, amino acids, glucose and bicarbonate. Slit-lamp examination shows crystals in the cornea.',
 labs:[['Serum glucose','86 mg/dL'],['Sodium','137 mEq/L'],['Potassium','2.9 mEq/L'],['Chloride','112 mEq/L'],['Bicarbonate','14 mEq/L'],['Phosphate','2.1 mg/dL (low)'],['Urine pH','5.4'],['Leukocyte cystine content','Markedly high']],
 ask:'Which nephron segment is primarily dysfunctional?',
 c:[
  ['Thick ascending limb of the loop of Henle', 'Dysfunction here (Bartter syndrome) causes hypokalemic metabolic alkalosis.'],
  ['Collecting duct principal cells', 'This would cause problems with potassium and sodium handling, not glycosuria or aminoaciduria.'],
  ['Glomerular filtration barrier', 'Glomerular damage causes heavy proteinuria and edema.'],
  ['Thin descending limb', 'This segment reabsorbs water and does not transport glucose or bicarbonate.'],
  ['Distal convoluted tubule', 'Dysfunction here (Gitelman syndrome) causes hypokalemic alkalosis with low magnesium.'],
  ['Collecting duct α-intercalated cells', 'This causes distal (type 1) RTA with inability to acidify urine below pH 5.5 and no glycosuria.'],
  ['Proximal convoluted tubule', 'Correct. The proximal tubule reabsorbs most filtered sodium, bicarbonate, glucose, amino acids and phosphate. Generalized proximal dysfunction (Fanconi syndrome, here from cystinosis) causes glycosuria with normal blood glucose, aminoaciduria, phosphaturia (rickets), and type 2 renal tubular acidosis with low potassium.']
 ], a:6,
 k:'Proximal tubule reabsorbs ~65% Na/H2O, ~85% HCO3, ~100% glucose and amino acids, most phosphate. Fanconi syndrome (cystinosis, Wilson, multiple myeloma, outdated tetracycline, tenofovir, ifosfamide): glycosuria, aminoaciduria, phosphaturia, type 2 RTA.'
},
{
 id:'rn27', s:'Renal', d:'Pathology',
 q:'A 19-year-old man comes to the clinic because of blood in his urine noticed after a cold. He has had brown urine with several respiratory infections since childhood. His maternal uncle needed dialysis at age 30, and the uncle and the patient both wear hearing aids. Blood pressure is 138/86 mm Hg. Audiometry shows bilateral high-frequency sensorineural hearing loss. Eye examination shows a cone-shaped forward bulging of the central lens. Urinalysis shows red cells, red cell casts and protein 2+. A kidney biopsy is performed.',
 labs:[['Creatinine','1.4 mg/dL'],['Urine protein/creatinine ratio','1.2 g/g'],['C3','Normal'],['ANA','Negative'],['Anti-GBM antibody','Negative']],
 ask:'Electron microscopy of the biopsy most likely shows which finding?',
 c:[
  ['Effacement of podocyte foot processes alone', 'This is minimal change disease.'],
  ['Irregular thinning and thickening of the glomerular basement membrane with splitting into a "basket-weave" pattern', 'Correct. Alport syndrome results from mutated type IV collagen (most often X-linked COL4A5), affecting basement membranes of the glomerulus, cochlea and lens. EM shows lamellated, split GBM. Features: hematuria, sensorineural deafness, anterior lenticonus, progressive renal failure in males.'],
  ['Spike-and-dome subepithelial deposits', 'This is membranous nephropathy.'],
  ['Linear IgG staining along the GBM', 'This is anti-GBM disease; immunofluorescence, not EM, and the antibody test is negative.'],
  ['Subendothelial deposits with wire loops', 'This is lupus nephritis.'],
  ['Mesangial IgA deposits', 'IgA nephropathy also causes hematuria after infections, but not deafness or lenticonus.'],
  ['Subepithelial immune complex humps', 'These are seen in poststreptococcal glomerulonephritis.']
 ], a:1,
 k:'Alport syndrome: type IV collagen mutation (X-linked COL4A5 most common); hematuria, sensorineural hearing loss, ocular findings (anterior lenticonus); EM shows split, basket-weave GBM. "Can\'t see, can\'t pee, can\'t hear a bee."'
},
{
 id:'rn28', s:'Renal', d:'Immunology',
 q:'A 26-year-old woman with systemic lupus erythematosus diagnosed 2 years ago comes to the clinic because of swelling of her legs and foamy urine for 1 month. She has joint pain and a facial rash. Her blood pressure is 154/96 mm Hg. She has a malar rash and pitting edema to the knees. Urinalysis shows red cell casts. A kidney biopsy is performed.',
 labs:[['Creatinine','1.8 mg/dL'],['Urine protein','4.2 g/24 h'],['Albumin','2.6 g/dL'],['C3','42 mg/dL (low)'],['C4','6 mg/dL (low)'],['Anti-dsDNA','High titer'],['Biopsy, light microscopy','Over 50% of glomeruli with endocapillary proliferation and wire-loop thickening'],['Biopsy, immunofluorescence','IgG, IgA, IgM, C3 and C1q ("full house")']],
 ask:'Electron microscopy is most likely to show immune deposits in which location, and which is the most likely class?',
 c:[
  ['Global sclerosis of over 90% of glomeruli; advanced sclerosing lupus nephritis (class VI)', 'Class VI is end-stage scarring, not active proliferation.'],
  ['Subepithelial deposits only; membranous lupus nephritis (class V)', 'Class V causes nephrotic syndrome with subepithelial deposits, without the proliferation and red cell casts seen here.'],
  ['Subendothelial deposits; diffuse proliferative lupus nephritis (class IV)', 'Correct. Class IV (diffuse proliferative) lupus nephritis is the most common and severe form, with subendothelial immune complexes causing wire loops, nephritic and often nephrotic features, low complement and high anti-dsDNA. It requires aggressive immunosuppression.'],
  ['Linear deposits along the GBM; anti-GBM disease', 'Linear IgG is typical of anti-GBM disease.'],
  ['Intramembranous dense deposits; C3 glomerulopathy', 'Dense deposit disease has C3 only staining.'],
  ['No deposits; pauci-immune glomerulonephritis', 'Lupus is immune-complex mediated.'],
  ['Mesangial deposits only; minimal mesangial lupus nephritis (class I)', 'Class I has normal light microscopy and no significant proteinuria.']
 ], a:2,
 k:'Lupus nephritis classes: I minimal mesangial, II mesangial proliferative, III focal (<50%), IV diffuse (≥50%; subendothelial, wire loops, most common/severe), V membranous (subepithelial, nephrotic), VI advanced sclerosing.'
},
{
 id:'rn29', s:'Renal', d:'Physiology',
 q:'In a micropuncture study in rats, fluid samples are collected from different points along the nephron in animals that have been deprived of water for 24 hours, and their osmolality is measured. Plasma osmolality is 300 mOsm/kg. Interstitial osmolality at the papillary tip is 1,200 mOsm/kg.',
 ex:[{t:'table',title:'Tubular fluid osmolality during water deprivation',head:['Sampling site','Osmolality (mOsm/kg)'],rows:[['End of proximal tubule','300'],['Bend of the loop of Henle (papilla)','1,200'],['Early distal convoluted tubule','100'],['Cortical collecting duct','300'],['Final urine','1,150']]}],
 ask:'Which transport property of the thick ascending limb is responsible for the fall in osmolality from the bend of the loop to the early distal tubule?',
 c:[
  ['Urea secretion into the tubule', 'Urea enters the thin limbs but would not lower osmolality.'],
  ['Bicarbonate reabsorption by carbonic anhydrase', 'This occurs mostly proximally.'],
  ['Active reabsorption of glucose', 'Glucose is reabsorbed in the proximal tubule.'],
  ['ADH-dependent water reabsorption', 'ADH acts on the collecting duct, and it would raise, not lower, osmolality.'],
  ['Passive water reabsorption through aquaporin-1', 'This occurs in the descending limb, raising osmolality.'],
  ['Active reabsorption of NaCl through Na⁺-K⁺-2Cl⁻ cotransporters in a segment impermeable to water', 'Correct. The thick ascending limb pumps NaCl out without water (it is the "diluting segment"), making tubular fluid hypotonic (~100 mOsm/kg) and building the medullary gradient used for countercurrent multiplication.'],
  ['Secretion of potassium', 'Potassium secretion occurs mainly in the collecting duct and would not lower osmolality.']
 ], a:5,
 k:'Countercurrent multiplication: descending limb permeable to water (fluid concentrates), thick ascending limb impermeable to water with active NaCl reabsorption via NKCC2 (fluid dilutes to ~100). Loop diuretics wash out the gradient.'
},
{
 id:'rn30', s:'Renal', d:'Pathology',
 q:'A 58-year-old man comes to the clinic because of swelling of his legs and face for 2 months. He has noticed foamy urine. He has no history of diabetes, lupus or hepatitis. He takes no NSAIDs. His blood pressure is 134/84 mm Hg. He has pitting edema to the thighs. Ultrasound shows normal-sized kidneys. Age-appropriate cancer screening is up to date. A kidney biopsy is performed.',
 labs:[['Urine protein','9.6 g/24 h'],['Albumin','1.9 g/dL'],['Total cholesterol','368 mg/dL'],['Creatinine','1.0 mg/dL'],['Urinalysis','Fatty casts, no red cells'],['C3 and C4','Normal'],['Anti-phospholipase A2 receptor antibody','Positive'],['Hepatitis B and C serologies','Negative']],
 ask:'Biopsy is most likely to show which finding?',
 c:[
  ['Crescent formation in most glomeruli', 'This is rapidly progressive (crescentic) glomerulonephritis.'],
  ['Apple-green birefringent deposits on Congo red stain', 'This is amyloidosis.'],
  ['Nodular mesangial sclerosis', 'Kimmelstiel-Wilson nodules are seen in diabetic nephropathy.'],
  ['Normal light microscopy with foot process effacement on EM', 'This is minimal change disease, common in children.'],
  ['Segmental sclerosis of some glomeruli', 'This is FSGS, common in Black and Hispanic adults, with negative anti-PLA2R.'],
  ['Diffuse thickening of capillary walls with subepithelial deposits and "spike and dome" appearance on silver stain', 'Correct. Primary membranous nephropathy, the most common cause of nephrotic syndrome in white adults, is caused by antibodies to the podocyte phospholipase A2 receptor. Immune complexes form beneath the epithelium; silver stain shows spikes of new basement membrane. Risk of renal vein thrombosis is high.'],
  ['Tram-track appearance from GBM splitting with mesangial interposition', 'This is membranoproliferative glomerulonephritis.']
 ], a:5,
 k:'Membranous nephropathy: anti-PLA2R (primary); secondary causes include SLE (class V), hepatitis B/C, solid tumors, NSAIDs, penicillamine. Subepithelial deposits, spike and dome, high risk of renal vein thrombosis.'
},
{
 id:'rn31', s:'Renal', d:'Physiology',
 q:'A 70-year-old man is evaluated for nocturia. He has eaten a very low-protein diet for 1 year because of advice he read online. His urine osmolality after overnight water restriction is 620 mOsm/kg (normal >800). Serum osmolality is 294 mOsm/kg. After desmopressin, urine osmolality rises only to 640 mOsm/kg. After 2 weeks on a normal-protein diet, repeat water restriction produces a urine osmolality of 860 mOsm/kg.',
 labs:[['BUN','5 mg/dL (low)'],['Creatinine','0.9 mg/dL'],['Sodium','140 mEq/L'],['Glucose','94 mg/dL'],['Calcium','9.4 mg/dL'],['Potassium','4.1 mEq/L']],
 ask:'Which mechanism best explains his impaired concentrating ability on the low-protein diet?',
 c:[
  ['Increased GFR causing faster tubular flow', 'GFR is not raised.'],
  ['Hypercalcemia blocking aquaporin-2', 'His calcium is normal.'],
  ['Nephrogenic diabetes insipidus from V2 receptor mutation', 'His concentrating ability normalized with protein, so the receptor works.'],
  ['Primary polydipsia washing out the medulla', 'This was considered, but the fix with protein alone points to urea.'],
  ['Osmotic diuresis from glucose', 'There is no glycosuria.'],
  ['Central diabetes insipidus from low ADH release', 'Response to desmopressin would correct this; it did not.'],
  ['Less urea is available to recycle into the inner medullary interstitium, lowering medullary osmolality', 'Correct. Urea reabsorbed from the inner medullary collecting duct (via ADH-stimulated UT-A1 transporters) contributes up to half of the inner medullary osmolality. Low protein intake means low urea production and a weaker medullary gradient, so urine cannot be maximally concentrated.']
 ], a:6,
 k:'Urea recycling: ADH increases inner medullary collecting duct urea permeability (UT-A1); urea builds inner medullary osmolality, enabling maximal urine concentration. Low-protein diet or malnutrition impairs it.'
},
{
 id:'rp31', s:'Reproductive', d:'Microbiology',
 q:'A 21-year-old woman comes to the clinic because of vaginal discharge and burning on urination for 1 week. She has had two new sexual partners in the past 3 months and uses condoms inconsistently. She is afebrile. Pelvic examination shows a friable cervix with mucopurulent discharge. There is no cervical motion tenderness. Gram stain of the discharge shows many neutrophils but no organisms. A nucleic acid amplification test of vaginal fluid is positive for an organism that cannot be grown on artificial media and lacks the ability to make its own ATP.',
 labs:[['Pregnancy test','Negative'],['Gonorrhea NAAT','Negative'],['HIV test','Negative'],['Trichomonas NAAT','Negative'],['Vaginal pH','4.2']],
 ask:'The infectious form of this organism, which enters host epithelial cells, is best described by which feature?',
 c:[
  ['A small, metabolically inactive elementary body that is taken up by endocytosis', 'Correct. Chlamydia trachomatis is an obligate intracellular bacterium. The elementary body (infectious, "enters") is endocytosed, then converts to a reticulate body (replicating, "replicates") that divides in an inclusion and reorganizes into elementary bodies that are released.'],
  ['A gram-negative diplococcus with pili', 'This describes Neisseria gonorrhoeae.'],
  ['A bacterium without a cell wall', 'Mycoplasma genitalium lacks a cell wall; Chlamydia has a modified cell wall without muramic acid.'],
  ['A spirochete with axial filaments', 'This describes Treponema pallidum.'],
  ['A flagellated protozoan', 'This describes Trichomonas vaginalis.'],
  ['A large, metabolically active reticulate body that infects new cells', 'Reticulate bodies replicate inside cells but are not infectious.'],
  ['A gram-variable rod that adheres to epithelial cells forming clue cells', 'This describes Gardnerella in bacterial vaginosis.']
 ], a:0,
 k:'Chlamydia: obligate intracellular (cannot make ATP). Elementary body = infectious, enters by endocytosis; reticulate body = replicates by binary fission in inclusions. Diagnose by NAAT; treat with doxycycline (azithromycin in pregnancy).'
},
{
 id:'rp32', s:'Reproductive', d:'Genetics',
 q:'A 14-year-old girl is brought to the clinic because her voice has deepened and her clitoris has enlarged over the past 6 months. She has not had a menstrual period. She was born with ambiguous genitalia that were thought to be female. She has a muscular build and acne. Breast development is absent. There is a 3-cm phallus, a perineal urethral opening and a blind vaginal pouch. Bilateral firm gonads are palpable in the labioscrotal folds. Pelvic ultrasound shows no uterus.',
 labs:[['Karyotype','46,XY'],['Testosterone','Normal adult male range'],['Dihydrotestosterone','Low'],['Testosterone/DHT ratio','High'],['LH','Normal'],['Estradiol','Low male range'],['Anti-Müllerian hormone','Normal male range']],
 ask:'A deficiency of which enzyme explains these findings?',
 c:[
  ['21-hydroxylase', 'This causes virilization of 46,XX infants with salt wasting.'],
  ['5α-reductase type 2', 'Correct. 5α-reductase converts testosterone to dihydrotestosterone, which is needed for development of the external male genitalia and prostate. Affected 46,XY infants have ambiguous or female-appearing genitalia; at puberty, high testosterone causes virilization. Internal Wolffian structures (testosterone dependent) are normal, and AMH removes Müllerian structures.'],
  ['17α-hydroxylase', '46,XY patients have female external genitalia, hypertension and hypokalemia, without virilization at puberty.'],
  ['Steroidogenic acute regulatory protein', 'StAR defects cause congenital lipoid adrenal hyperplasia with adrenal insufficiency.'],
  ['Aromatase', 'Aromatase deficiency causes virilization of 46,XX individuals and mothers during pregnancy.'],
  ['Androgen receptor', 'Complete androgen insensitivity causes female external genitalia and breast development with no virilization.'],
  ['17β-hydroxysteroid dehydrogenase type 3', 'This also causes undervirilization with virilization at puberty, but testosterone is low and androstenedione is high.']
 ], a:1,
 k:'5α-reductase deficiency: 46,XY, autosomal recessive, ambiguous/female external genitalia at birth, normal internal male structures, virilization at puberty; high T/DHT ratio.'
},
{
 id:'rp33', s:'Reproductive', d:'Pathology',
 q:'A 61-year-old woman comes to the clinic because of abdominal bloating, early satiety and increasing abdominal girth for 3 months. She has lost 5 kg (11 lb). Her mother had breast cancer at age 42. She has never been pregnant and did not take oral contraceptives. She has shifting dullness. Pelvic examination shows a fixed, irregular mass in the right adnexa. CT shows bilateral complex adnexal masses with solid and cystic areas, ascites and nodules on the omentum ("omental caking"). Paracentesis is performed.',
 labs:[['CA-125','1,480 U/mL (high)'],['CEA','2.1 ng/mL'],['Ascitic fluid cytology','Malignant cells forming papillae with laminated calcifications'],['Germline genetic testing','BRCA1 pathogenic variant']],
 ask:'Which is the most likely tumor type?',
 c:[
  ['Mucinous cystadenocarcinoma', 'Mucinous tumors are usually large, unilateral and associated with pseudomyxoma peritonei, with higher CEA.'],
  ['Dysgerminoma', 'Dysgerminomas occur in young women with high LDH.'],
  ['High-grade serous carcinoma', 'Correct. High-grade serous carcinoma is the most common ovarian cancer, often bilateral, presenting late with peritoneal spread, ascites and high CA-125; psammoma bodies are common. BRCA1/2 mutations raise risk, and many arise from the fallopian tube epithelium. Nulliparity is a risk factor, and oral contraceptives are protective.'],
  ['Mature cystic teratoma', 'Teratomas are benign and contain skin, hair and teeth.'],
  ['Granulosa cell tumor', 'Granulosa tumors secrete estrogen and show Call-Exner bodies.'],
  ['Krukenberg tumor', 'Krukenberg tumors are metastases with signet ring cells, usually from the stomach.'],
  ['Brenner tumor', 'Brenner tumors are usually benign with transitional-type epithelium.']
 ], a:2,
 k:'Serous carcinoma: most common ovarian cancer; bilateral, psammoma bodies, CA-125 for monitoring, BRCA1/2; risk ↑ with nulliparity, ↓ with OCPs, pregnancy, breastfeeding, tubal ligation.'
},
{
 id:'rp34', s:'Reproductive', d:'Physiology',
 q:'A 29-year-old woman, gravida 1, para 0, at 26 weeks\' gestation comes for a prenatal visit. She has no history of diabetes. Her BMI before pregnancy was 31 kg/m². She had a normal fasting glucose at her first visit. Her mother has type 2 diabetes. A 1-hour 50-g glucose challenge test is abnormal, and a 3-hour 100-g oral glucose tolerance test confirms gestational diabetes. She asks why her blood sugar has risen now in pregnancy.',
 labs:[['Glucose challenge (1 h)','168 mg/dL'],['3-h OGTT fasting','102 mg/dL'],['3-h OGTT 1 h','196 mg/dL'],['3-h OGTT 2 h','178 mg/dL'],['3-h OGTT 3 h','138 mg/dL'],['Hemoglobin A1c','5.6%']],
 ask:'Which hormone, produced mainly by the syncytiotrophoblast in increasing amounts during the second half of pregnancy, most contributes to her insulin resistance?',
 c:[
  ['Prolactin from the placenta', 'Prolactin rises from the maternal pituitary, not the syncytiotrophoblast, and is not the main cause.'],
  ['Inhibin A', 'Inhibin A is used in prenatal screening and does not cause insulin resistance.'],
  ['Relaxin', 'Relaxin loosens ligaments and is not a major diabetogenic hormone.'],
  ['Oxytocin', 'Oxytocin is from the posterior pituitary and acts at labor and lactation.'],
  ['Human placental lactogen', 'Correct. hPL (human chorionic somatomammotropin) rises as the placenta grows; it causes maternal insulin resistance and lipolysis, shunting glucose to the fetus. Along with progesterone, cortisol and placental growth hormone, it drives gestational diabetes in susceptible women.'],
  ['Human chorionic gonadotropin', 'hCG peaks at 8–10 weeks and maintains the corpus luteum; it is not the main cause of insulin resistance.'],
  ['Estriol', 'Estriol reflects fetal-placental function and is not a primary cause of insulin resistance.']
 ], a:4,
 k:'Placental hormones: hCG (maintains corpus luteum, peaks ~10 weeks), hPL (insulin resistance, lipolysis; rises with placental mass), progesterone, estriol (fetal adrenal + liver + placenta). Gestational diabetes reflects insulin resistance outpacing beta-cell capacity.'
},
{
 id:'rp35', s:'Reproductive', d:'Histology',
 q:'A 58-year-old woman comes to the clinic because of vaginal bleeding for 2 weeks. Menopause occurred 6 years ago. She has type 2 diabetes and hypertension. Her BMI is 41 kg/m². She has never been pregnant. She has never taken hormone therapy. Pelvic examination shows a normal-sized uterus and blood in the vaginal vault. Transvaginal ultrasound shows an endometrial thickness of 16 mm. An endometrial biopsy is performed.',
 labs:[['Hemoglobin','12.0 g/dL'],['Glucose','164 mg/dL'],['Biopsy','Back-to-back glands with no intervening stroma, nuclear atypia, invasion of underlying stroma'],['Immunohistochemistry','Estrogen receptor positive; PTEN loss'],['p53','Wild-type pattern']],
 ask:'Which best explains the development of this tumor?',
 c:[
  ['High-risk human papillomavirus infection', 'HPV causes cervical, not endometrial, carcinoma.'],
  ['Retained products of conception', 'This is not relevant years after menopause.'],
  ['Smooth muscle proliferation from estrogen', 'This describes leiomyomas.'],
  ['Unopposed estrogen from conversion of androgens by aromatase in adipose tissue', 'Correct. Type I (endometrioid) endometrial carcinoma arises from atypical hyperplasia driven by unopposed estrogen; in postmenopausal obese women, adipose aromatase converts androstenedione to estrone. Other risks: nulliparity, diabetes, tamoxifen, PCOS and Lynch syndrome. PTEN loss is common.'],
  ['Excess progesterone from the corpus luteum', 'Progesterone protects against endometrial hyperplasia.'],
  ['TP53 mutation in an atrophic endometrium', 'This describes type II (serous) carcinoma, which is estrogen independent and has abnormal p53.'],
  ['Ectopic endometrial tissue in the myometrium', 'This is adenomyosis, which is benign.']
 ], a:3,
 k:'Endometrial carcinoma type I (endometrioid): unopposed estrogen → hyperplasia → carcinoma; PTEN, mismatch repair, KRAS; obese, nulliparous, diabetic. Type II (serous): older, atrophic endometrium, p53 mutation, aggressive.'
},
{
 id:'rp36', s:'Reproductive', d:'Pathology',
 q:'A 17-year-old girl is brought to the clinic because of abdominal swelling and pain for 1 month. Her menstrual periods are regular. She is sexually active. A firm, mobile mass is palpable from the pelvis to the umbilicus. Ultrasound shows a 14-cm solid mass in the right ovary. The left ovary is normal. She undergoes surgery. The tumor is solid and tan-white. Microscopy shows sheets of large uniform cells with clear cytoplasm and central nuclei, separated by fibrous septa containing lymphocytes.',
 labs:[['β-hCG','Mildly elevated (pregnancy excluded by ultrasound)'],['LDH','860 U/L (high)'],['α-fetoprotein','Normal'],['CA-125','46 U/mL'],['Karyotype','46,XX']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Granulosa cell tumor', 'Granulosa tumors make estrogen and have Call-Exner bodies.'],
  ['Serous cystadenocarcinoma', 'This occurs in older women, usually bilateral and cystic with papillae.'],
  ['Sertoli-Leydig cell tumor', 'This produces androgens and causes virilization.'],
  ['Immature teratoma', 'Immature teratomas contain primitive neural tissue.'],
  ['Dysgerminoma', 'Correct. Dysgerminoma is the ovarian counterpart of testicular seminoma: young women, large uniform clear cells in sheets with lymphocyte-rich septa, and high LDH (sometimes mild hCG from syncytiotrophoblasts). It is very sensitive to radiation and chemotherapy.'],
  ['Yolk sac tumor', 'Yolk sac tumors have high AFP and Schiller-Duval bodies.'],
  ['Choriocarcinoma', 'Choriocarcinoma has very high hCG with cytotrophoblasts and syncytiotrophoblasts and no villi.']
 ], a:4,
 k:'Ovarian germ cell tumors: dysgerminoma (LDH, sheets of clear cells, lymphocytes; like seminoma), yolk sac (AFP, Schiller-Duval bodies), choriocarcinoma (hCG), teratoma (mature/immature). Common in adolescents and young women.'
},
{
 id:'rp37', s:'Reproductive', d:'Anatomy',
 q:'A 28-year-old woman comes to the clinic because of two pregnancy losses at 18 and 20 weeks\' gestation. Both times she had painless cervical dilation followed by delivery. Her menstrual periods are regular but painful. Pelvic examination shows a single cervix and a normal vagina. Three-dimensional ultrasound shows a uterus with a normal, smooth outer contour and a thick fibrous partition extending from the fundus into the upper two-thirds of the uterine cavity. Kidneys are normal.',
 labs:[['Karyotype','46,XX'],['Antiphospholipid antibodies','Negative'],['TSH','1.7 µU/mL'],['Hemoglobin A1c','5.1%']],
 ask:'This anomaly results from failure of which developmental process?',
 c:[
  ['Resorption of the midline septum after the paramesonephric ducts fuse', 'Correct. Septate uterus (the most common uterine anomaly) results from failed resorption of the septum after normal fusion of the paramesonephric (Müllerian) ducts. The outer contour is normal, and it is linked to recurrent pregnancy loss; hysteroscopic resection is curative.'],
  ['Migration of germ cells to the gonadal ridge', 'This affects gonad development, not uterine shape.'],
  ['Fusion of the paramesonephric ducts', 'Failure of fusion causes bicornuate uterus or uterus didelphys, with an indented or doubled outer contour.'],
  ['Regression of the mesonephric ducts', 'Mesonephric remnants form Gartner duct cysts.'],
  ['Development of one paramesonephric duct', 'This causes unicornuate uterus, often with renal anomalies.'],
  ['Canalization of the vaginal plate', 'This causes a transverse vaginal septum or imperforate hymen.'],
  ['Formation of the paramesonephric ducts', 'Müllerian agenesis (MRKH) causes absent uterus and upper vagina.']
 ], a:0,
 k:'Müllerian anomalies: septate (failed septum resorption, normal external contour, pregnancy loss), bicornuate (incomplete fusion), didelphys (no fusion, double uterus/cervix), unicornuate (one duct fails, renal anomalies), MRKH agenesis.'
},
{
 id:'rp38', s:'Reproductive', d:'Microbiology',
 q:'A 23-year-old woman comes to the emergency department because of lower abdominal pain for 4 days and sharp right upper quadrant pain that worsens with deep breathing for 1 day. She has a new sexual partner and does not use condoms. Her temperature is 38.6°C (101.5°F). There is tenderness in both lower quadrants and in the right upper quadrant. Pelvic examination shows mucopurulent cervical discharge, cervical motion tenderness and bilateral adnexal tenderness. Ultrasound shows a normal gallbladder and no adnexal abscess.',
 labs:[['Leukocyte count','14,600/mm³'],['β-hCG','Negative'],['AST','42 U/L'],['ALT','38 U/L'],['Lipase','30 U/L'],['Cervical NAAT','Positive for Chlamydia trachomatis'],['Urinalysis','Normal']],
 ask:'Laparoscopy is most likely to show which finding in the right upper quadrant?',
 c:[
  ['A distended gallbladder with stones', 'Ultrasound showed a normal gallbladder.'],
  ['Diffuse hepatocellular necrosis', 'Liver enzymes are near normal.'],
  ['Inflamed appendix lying below the liver', 'A high retrocecal appendix is possible but would not explain the pelvic findings.'],
  ['"Violin-string" adhesions between the liver capsule and the anterior abdominal wall', 'Correct. Fitz-Hugh-Curtis syndrome is perihepatitis from spread of pelvic inflammatory disease (Chlamydia or Neisseria gonorrhoeae) to the liver capsule, causing right upper quadrant pleuritic pain; liver enzymes are usually normal. Late findings are violin-string adhesions.'],
  ['Multiple liver abscesses with anchovy-paste fluid', 'This suggests amebic liver abscess.'],
  ['Hepatic congestion with nutmeg pattern', 'This is passive congestion from right heart failure.'],
  ['A perforated duodenal ulcer', 'This causes free air and peritonitis.']
 ], a:3,
 k:'PID (Chlamydia, gonorrhea, anaerobes): cervical motion tenderness, adnexal tenderness; complications include tubo-ovarian abscess, infertility, ectopic pregnancy, and Fitz-Hugh-Curtis perihepatitis (RUQ pain, violin-string adhesions).'
},
{
 id:'rp39', s:'Reproductive', d:'Pathology',
 q:'A 26-year-old woman comes to the emergency department because of sudden, severe right lower abdominal pain with nausea and vomiting that began 3 hours ago while she was dancing. The pain comes in waves. She had a similar but milder episode last week that resolved on its own. Her last menstrual period was 2 weeks ago. Her temperature is 37.6°C (99.7°F), pulse is 108/min and blood pressure is 124/76 mm Hg. There is right lower quadrant tenderness without rebound. Pelvic examination shows a tender right adnexal mass. Transvaginal ultrasound shows an enlarged, edematous right ovary containing a 7-cm cyst, with peripheral follicles and reduced arterial and venous flow on Doppler.',
 labs:[['β-hCG','Negative'],['Leukocyte count','11,800/mm³'],['Hemoglobin','13.2 g/dL'],['Urinalysis','Normal']],
 ask:'Which is the most appropriate next step in management?',
 c:[
  ['Oral contraceptives to suppress the cyst', 'Hormonal therapy does not treat torsion.'],
  ['CT-guided aspiration of the cyst', 'Aspiration does not relieve the twist.'],
  ['Urgent laparoscopy to untwist the ovary and preserve it', 'Correct. Ovarian torsion (twisting of the ovary on the infundibulopelvic and utero-ovarian ligaments, usually with an enlarged ovary or cyst) blocks venous and then arterial flow. Prompt laparoscopic detorsion saves the ovary; even dusky ovaries often recover.'],
  ['Oophorectomy through laparotomy in all cases', 'Detorsion with preservation is preferred, especially in young women.'],
  ['Intravenous antibiotics for tubo-ovarian abscess', 'There is no fever or signs of infection to suggest abscess.'],
  ['Observation with repeat ultrasound in 6 weeks', 'Delay risks ovarian necrosis.'],
  ['Methotrexate injection', 'Methotrexate treats ectopic pregnancy; β-hCG is negative.']
 ], a:2,
 k:'Ovarian torsion: sudden unilateral pain with nausea, often with an enlarged ovary (cyst, tumor); Doppler may show reduced flow (normal flow does not exclude it). Treat with urgent laparoscopic detorsion.'
},
{
 id:'rs28', s:'Respiratory', d:'Pathology',
 q:'A 68-year-old man comes to the clinic because of progressive shortness of breath on exertion and dry cough for 18 months. He is a retired accountant with no occupational exposures, birds or mold at home. He smoked for 30 years and quit 10 years ago. He has no joint pain, rash or muscle weakness. He has clubbing and fine, "Velcro-like" crackles at both lung bases. High-resolution CT shows peripheral, basal reticular opacities with traction bronchiectasis and clusters of subpleural cysts.',
 labs:[['FVC','58% of predicted'],['FEV1/FVC','0.86'],['TLC','62% of predicted'],['DLCO','40% of predicted'],['Antinuclear antibody','Negative'],['Rheumatoid factor','Negative'],['SpO2 at rest / after 6-min walk','94% / 84%']],
 ask:'Which process is central to the pathogenesis of this disease?',
 c:[
  ['Inhalation of silica particles', 'Silicosis affects upper lobes and requires exposure.'],
  ['Mucus plugging from Th2-mediated inflammation', 'This describes asthma.'],
  ['Eosinophilic infiltration from parasites', 'This describes Löffler syndrome.'],
  ['Type III hypersensitivity reaction to inhaled organic antigens', 'This is hypersensitivity pneumonitis, which is upper lobe and centrilobular, with exposure history.'],
  ['Protease-antiprotease imbalance destroying alveolar walls', 'This describes emphysema, which is obstructive with increased TLC.'],
  ['Noncaseating granulomas in lymphatic distribution', 'This describes sarcoidosis.'],
  ['Repeated alveolar epithelial injury with abnormal repair, TGF-β release and fibroblast proliferation', 'Correct. Idiopathic pulmonary fibrosis results from repeated injury to type II pneumocytes with aberrant healing; TGF-β drives fibroblasts to form fibroblastic foci and collagen. Usual interstitial pneumonia pattern shows patchy, subpleural fibrosis of different ages with honeycombing. Treat with antifibrotics (pirfenidone, nintedanib).']
 ], a:6,
 k:'IPF: older smokers, progressive dyspnea, Velcro crackles, clubbing; restrictive (↓TLC, ↓DLCO, normal/↑FEV1/FVC); UIP pattern with basal subpleural honeycombing; TGF-β-driven fibrosis; pirfenidone, nintedanib.'
},
{
 id:'rs29', s:'Respiratory', d:'Pharmacology',
 q:'A 66-year-old woman with COPD comes to the clinic because of persistent shortness of breath on exertion despite using an albuterol inhaler 4 times daily. She has had one exacerbation in the past year. She smoked 2 packs daily for 40 years and quit 2 years ago. She has prolonged expiration and scattered wheezes. Spirometry shows an FEV1 of 52% of predicted with an FEV1/FVC ratio of 0.58. She is started on a once-daily inhaled maintenance drug.',
 labs:[['FEV1','52% of predicted'],['FEV1/FVC','0.58'],['Eosinophils','150/µL'],['SpO2','93% on room air']],
 ask:'The new drug most likely improves airflow by which mechanism?',
 c:[
  ['Blocking leukotriene receptors', 'Montelukast is used in asthma.'],
  ['Reducing airway inflammation through glucocorticoid receptors', 'Inhaled steroids are added for frequent exacerbations or high eosinophils.'],
  ['Stimulating β2 receptors to raise cAMP', 'This is the mechanism of albuterol and long-acting β-agonists.'],
  ['Binding IgE to prevent mast cell activation', 'Omalizumab is used for allergic asthma.'],
  ['Inhibiting phosphodiesterase 4', 'This is roflumilast, an oral drug for frequent exacerbations.'],
  ['Blocking M3 muscarinic receptors on airway smooth muscle and submucosal glands', 'Correct. Tiotropium is a long-acting muscarinic antagonist; it blocks M3 receptors, reducing vagally mediated bronchoconstriction and mucus secretion. It is a first-line maintenance drug in COPD. Adverse effects include dry mouth and urinary retention; it is a quaternary amine with little CNS entry.'],
  ['Adenosine receptor antagonism and phosphodiesterase inhibition', 'This describes theophylline, an oral drug with a narrow therapeutic index.']
 ], a:5,
 k:'Muscarinic antagonists: ipratropium (short-acting), tiotropium (long-acting); block M3 → bronchodilation, ↓secretions. COPD maintenance: LAMA and/or LABA; add ICS if frequent exacerbations with eosinophilia.'
},
{
 id:'rs30', s:'Respiratory', d:'Physiology',
 q:'A 59-year-old woman with interstitial lung disease from systemic sclerosis comes to the clinic because she becomes very short of breath when climbing stairs, although she is comfortable at rest. Her resting oxygen saturation is normal, but it falls during a 6-minute walk test. Arterial blood gases are measured at rest and at peak exercise, while she breathes room air.',
 ex:[{t:'table',title:'Arterial blood gases',head:['Measure','Rest','Peak exercise'],rows:[['PaO2 (mm Hg)','84','58'],['PaCO2 (mm Hg)','36','34'],['A-a gradient (mm Hg)','20','52'],['SaO2','96%','88%'],['Cardiac output (L/min)','5.0','11.5']]}],
 labs:[['DLCO','38% of predicted'],['TLC','70% of predicted'],['Hemoglobin','13.6 g/dL']],
 ask:'Which mechanism best explains why her oxygenation worsens with exercise?',
 c:[
  ['Increased hemoglobin affinity for oxygen', 'Exercise shifts the curve right, lowering affinity.'],
  ['Faster blood flow shortens capillary transit time, so oxygen cannot equilibrate across the thickened alveolar membrane', 'Correct. Normally, oxygen equilibrates within the first third of the 0.75-second capillary transit. A thickened interstitium slows diffusion; at rest there is still time, but during exercise transit time falls (to ~0.25 s) and equilibration is incomplete, widening the A-a gradient.'],
  ['A new right-to-left intracardiac shunt', 'This is possible with pulmonary hypertension, but diffusion limitation is the expected mechanism with low DLCO.'],
  ['Hypoventilation during exercise', 'PaCO2 falls, so ventilation increases.'],
  ['Reduced inspired oxygen pressure', 'She is breathing room air at the same altitude.'],
  ['Dead space ventilation from pulmonary emboli', 'Dead space raises PaCO2 or ventilation need but does not explain this pattern specifically.'],
  ['Carbon monoxide binding to hemoglobin', 'There is no carbon monoxide exposure.']
 ], a:1,
 k:'Diffusion limitation (fibrosis, emphysema): ↓DLCO; hypoxemia appears or worsens with exercise as capillary transit time shortens; improves with supplemental O2 (unlike shunt).'
},
{
 id:'rs31', s:'Respiratory', d:'Microbiology',
 q:'A 20-year-old college student comes to the clinic because of dry cough, headache, sore throat and low-grade fever for 2 weeks. Several students in his dormitory have similar symptoms. He feels well enough to attend class. His temperature is 37.9°C (100.2°F). There are a few scattered crackles. The tympanic membranes show red blisters. Chest x-ray shows patchy interstitial infiltrates in both lower lobes, which look worse than the examination suggests. Blood drawn into a tube and cooled on ice shows clumping of red cells, which disperses on warming.',
 labs:[['Leukocyte count','9,100/mm³'],['Hemoglobin','12.2 g/dL'],['Reticulocyte count','3.4%'],['Cold agglutinin titer','1:256'],['Sputum Gram stain','Few neutrophils, no organisms']],
 ask:'Which feature of the causative organism explains why it does not appear on Gram stain and is not killed by β-lactam antibiotics?',
 c:[
  ['It is an obligate intracellular bacterium', 'This describes Chlamydia, which does have a modified cell wall.'],
  ['It produces β-lactamase', 'β-Lactamase does not explain the absent Gram stain.'],
  ['It has no cell wall; its membrane contains sterols', 'Correct. Mycoplasma pneumoniae lacks peptidoglycan, so it does not Gram stain and β-lactams have no target. Its membrane contains cholesterol, which is needed for growth in culture. Treat with macrolides, doxycycline or fluoroquinolones.'],
  ['It is a gram-negative rod that stains poorly', 'Legionella stains poorly but has a cell wall and is treated with macrolides or fluoroquinolones because it is intracellular.'],
  ['It has a waxy mycolic acid cell wall', 'This describes mycobacteria, which stain acid-fast.'],
  ['It is a fungus with chitin in its wall', 'Fungi are not killed by β-lactams but appear on special stains.'],
  ['It is too thin to see with light microscopy', 'This describes spirochetes such as Treponema.']
 ], a:2,
 k:'Mycoplasma pneumoniae: no cell wall (not seen on Gram stain, β-lactams ineffective), sterol-containing membrane; "walking pneumonia" in young adults, x-ray worse than exam, cold agglutinins (IgM), bullous myringitis, erythema multiforme.'
},
{
 id:'rs32', s:'Respiratory', d:'Pathology',
 q:'A 47-year-old dairy farmer comes to the clinic because of recurrent episodes of fever, chills, cough and shortness of breath that start 4 to 8 hours after he works in the barn feeding cattle moldy hay. The symptoms resolve within 2 days if he stays away. Over the past year he has had more exertional shortness of breath even between episodes. He does not smoke. He has fine inspiratory crackles in both lungs. High-resolution CT shows ground-glass opacities and ill-defined centrilobular nodules in the mid and upper lungs, with air trapping on expiration.',
 labs:[['FVC','70% of predicted'],['FEV1/FVC','0.82'],['DLCO','58% of predicted'],['Serum precipitating antibodies','Positive to thermophilic actinomycetes'],['Bronchoalveolar lavage','Lymphocytes 52% (high); CD4/CD8 ratio low'],['Eosinophils','Normal']],
 ask:'A lung biopsy would most likely show which finding?',
 c:[
  ['Eosinophilic infiltrates with Charcot-Leyden crystals', 'This suggests asthma or eosinophilic pneumonia.'],
  ['Birefringent particles in nodules with concentric collagen', 'This describes silicotic nodules.'],
  ['Ferruginous bodies in fibrotic tissue', 'Asbestos bodies indicate asbestosis.'],
  ['Poorly formed noncaseating granulomas with interstitial lymphocytic infiltrates around bronchioles', 'Correct. Hypersensitivity pneumonitis (farmer\'s lung) is a mixed type III and type IV reaction to inhaled organic antigens such as thermophilic actinomycetes. Biopsy shows bronchiolocentric lymphocytic inflammation and loose granulomas; chronic exposure leads to fibrosis. Avoiding the antigen is key.'],
  ['Hyaline membranes lining alveoli', 'This is diffuse alveolar damage in ARDS.'],
  ['Caseating granulomas with acid-fast bacilli', 'This is tuberculosis.'],
  ['Well-formed noncaseating granulomas along lymphatics with hilar lymphadenopathy', 'This describes sarcoidosis.']
 ], a:3,
 k:'Hypersensitivity pneumonitis: type III/IV reaction to organic antigens (farmer\'s lung, bird fancier\'s lung); symptoms hours after exposure; centrilobular nodules, air trapping; BAL lymphocytosis; loose granulomas; chronic → fibrosis.'
},
{
 id:'rs33', s:'Respiratory', d:'Physiology',
 q:'A 31-year-old woman comes to the clinic because of shortness of breath on exertion and nosebleeds since adolescence. Her father had similar nosebleeds and a stroke at age 50. She has small red spots on her lips, tongue and fingertips that blanch with pressure. She has clubbing. Arterial blood gases are measured on room air and after 20 minutes of breathing 100% oxygen. CT of the chest shows two rounded vascular lesions in the lower lobes with a feeding artery and draining vein.',
 ex:[{t:'table',title:'Arterial blood gases',head:['Condition','PaO2 (mm Hg)','PaCO2 (mm Hg)','SaO2'],rows:[['Room air','62','34','91%'],['100% oxygen','148','34','97%']]}],
 labs:[['Hemoglobin','16.8 g/dL'],['Expected PaO2 on 100% oxygen (no shunt)','Over 500 mm Hg'],['Contrast echocardiography','Bubbles appear in left atrium after 4 cardiac cycles']],
 ask:'Which best explains why her PaO2 rises so little on 100% oxygen?',
 c:[
  ['Blood flowing through the lesions bypasses ventilated alveoli, so added oxygen cannot reach it', 'Correct. Pulmonary arteriovenous malformations (common in hereditary hemorrhagic telangiectasia) create a right-to-left shunt. Shunted blood never meets alveolar gas, so raising the inspired oxygen barely improves PaO2, unlike V/Q mismatch or diffusion limitation.'],
  ['Hypoventilation raises alveolar CO2', 'Her PaCO2 is low, and hypoventilation corrects with oxygen.'],
  ['Left-to-right intracardiac shunt', 'Left-to-right shunts do not cause hypoxemia unless they reverse.'],
  ['Reduced hemoglobin oxygen-carrying capacity', 'Her hemoglobin is high, and this does not explain the PaO2.'],
  ['Increased dead space', 'Dead space affects CO2 removal more than oxygenation.'],
  ['Low ventilation/perfusion ratio in many alveoli', 'Low V/Q areas correct with 100% oxygen because alveolar PO2 eventually rises.'],
  ['Diffusion limitation across a thickened membrane', 'Diffusion limitation improves with 100% oxygen.']
 ], a:0,
 k:'Right-to-left shunt: hypoxemia that does not correct with 100% O2 (e.g., pulmonary AVMs in HHT, intracardiac shunts, atelectasis/ARDS). HHT: autosomal dominant (ENG, ACVRL1), epistaxis, telangiectasias, AVMs (lungs, brain, liver), paradoxical emboli.'
},
{
 id:'rs34', s:'Respiratory', d:'Immunology',
 q:'A 36-year-old Black woman comes to the clinic because of dry cough and fatigue for 4 months. She also has painful red nodules on her shins and swelling of her ankles. She has had increased thirst and urination for 1 month. Her temperature is 37.8°C (100.0°F). There are tender, raised red nodules on both shins. Chest x-ray shows bilateral hilar lymphadenopathy. Transbronchial biopsy shows noncaseating granulomas with multinucleated giant cells. Stains for acid-fast bacilli and fungi are negative.',
 labs:[['Calcium','11.6 mg/dL'],['PTH','8 pg/mL (low)'],['25-hydroxyvitamin D','28 ng/mL'],['1,25-dihydroxyvitamin D','92 pg/mL (high)'],['ACE','High'],['Urine calcium','High'],['Creatinine','1.2 mg/dL']],
 ask:'Which mechanism best explains her hypercalcemia?',
 c:[
  ['Excess vitamin D supplement intake', 'This would raise 25-OH vitamin D, which is normal.'],
  ['PTH-related peptide from a tumor', 'PTHrP-mediated hypercalcemia has low 1,25-vitamin D.'],
  ['Thiazide-induced calcium retention', 'She is not on thiazides.'],
  ['Direct bone destruction by granulomas', 'Bone involvement in sarcoidosis is uncommon and is not the main cause.'],
  ['Parathyroid adenoma producing excess PTH', 'PTH is suppressed.'],
  ['Reduced renal calcium excretion', 'Urine calcium is high.'],
  ['Activated macrophages in granulomas express 1α-hydroxylase, producing calcitriol independent of PTH', 'Correct. Granuloma macrophages, activated by IFN-γ from Th1 cells, express 1α-hydroxylase and convert 25-OH vitamin D to 1,25-(OH)2 vitamin D, raising intestinal calcium absorption. PTH is suppressed. Glucocorticoids treat it by inhibiting the enzyme.']
 ], a:6,
 k:'Sarcoidosis: Th1/IFN-γ noncaseating granulomas; bilateral hilar adenopathy, erythema nodosum (Löfgren syndrome with arthritis and fever), uveitis; hypercalcemia from macrophage 1α-hydroxylase (↑calcitriol, ↓PTH); ↑ACE.'
},
{
 id:'rs35', s:'Respiratory', d:'Pathology',
 q:'A 58-year-old man comes to the clinic because of cough, night sweats and weight loss of 6 kg (13 lb) over 2 months. He worked for 30 years as a sandblaster and quarry worker. He had been told years ago that he had scarring in his lungs. He does not smoke. Chest x-ray shows multiple small nodules in the upper lobes, "eggshell" calcification of hilar lymph nodes, and a new cavity in the right upper lobe. Sputum smear shows acid-fast bacilli.',
 labs:[['Interferon-gamma release assay','Positive'],['HIV test','Negative'],['FVC','68% of predicted'],['DLCO','60% of predicted']],
 ask:'Which mechanism best explains why his occupational lung disease increases the risk of this infection?',
 c:[
  ['Silica causes bronchiectasis that traps bacteria', 'Bronchiectasis is not the main mechanism.'],
  ['Inhaled crystalline particles are taken up by macrophages, damaging phagolysosomes and impairing macrophage killing', 'Correct. In silicosis, silica particles damage macrophage phagolysosomes, causing cell death, inflammation (IL-1, inflammasome activation) and fibrosis, and impairing the killing of mycobacteria. Silicosis increases the risk of tuberculosis; patients with silicosis and latent TB should be treated.'],
  ['Inhaled silica directly kills T cells in lymph nodes', 'Silica primarily damages macrophages.'],
  ['Coal dust causes anthracotic pigment in macrophages', 'Coal workers\' pneumoconiosis is not strongly linked to TB.'],
  ['Beryllium triggers granulomas through hypersensitivity', 'Berylliosis mimics sarcoidosis and is treated with steroids.'],
  ['Asbestos fibers form ferruginous bodies that block airways', 'Asbestosis affects lower lobes and is linked to mesothelioma and lung cancer, not TB.'],
  ['Silica induces IgE-mediated airway inflammation', 'Silicosis is not an allergic disease.']
 ], a:1,
 k:'Silicosis (sandblasting, mining, foundries, quarrying): upper lobe nodules, eggshell calcification of hilar nodes; silica impairs macrophage phagolysosomes → ↑TB risk; also linked to lung cancer.'
},
{
 id:'sk18', s:'Skin', d:'Pathology',
 q:'A 64-year-old Black man comes to the clinic because of a dark, slowly enlarging spot on the sole of his right foot for 1 year. It sometimes bleeds when he walks. He rarely goes in the sun. He has no family history of skin cancer. There is a 2.2-cm irregular, unevenly pigmented brown-black patch on the plantar heel with a raised nodule in its center. There is a dark streak along the nail of the right great toe that extends onto the nail fold. A firm lymph node is palpable in the right groin.',
 labs:[['Biopsy','Atypical melanocytes along the dermal-epidermal junction and invading to a depth of 3.1 mm'],['Mitoses','4/mm²'],['Ulceration','Present'],['LDH','Normal']],
 ask:'Which is the most likely subtype and prognostic factor?',
 c:[
  ['Lentigo maligna melanoma; patient age is the most important factor', 'This occurs on chronically sun-damaged faces of older adults.'],
  ['Subungual hematoma; no treatment is needed', 'A hematoma grows out with the nail and does not invade.'],
  ['Superficial spreading melanoma; size of the lesion is the most important factor', 'Superficial spreading is the most common subtype overall, on sun-exposed trunk and legs; depth, not diameter, predicts outcome.'],
  ['Kaposi sarcoma; HHV-8 status is the main factor', 'Kaposi sarcoma consists of spindle cells and vascular slits.'],
  ['Nodular melanoma; color variation is the most important factor', 'Nodular melanoma grows vertically early but is not location specific.'],
  ['Acral lentiginous melanoma; Breslow depth of invasion is the most important prognostic factor', 'Correct. Acral lentiginous melanoma is the most common melanoma in people with darker skin, occurs on palms, soles and nail beds (Hutchinson sign: pigment extending onto the nail fold), and is not linked to sun exposure. Depth of invasion (Breslow thickness) best predicts metastasis.'],
  ['Pigmented basal cell carcinoma; depth does not matter', 'Basal cell carcinoma has palisading basaloid cells, not atypical melanocytes.']
 ], a:5,
 k:'Melanoma subtypes: superficial spreading (most common), nodular (early vertical growth), lentigo maligna (sun-damaged face, elderly), acral lentiginous (palms, soles, nails; most common in darker skin, not UV related). Breslow depth is the key prognostic factor; BRAF V600E is common in UV-related types.'
},
{
 id:'sk19', s:'Skin', d:'Microbiology',
 q:'A 9-year-old girl is brought to the clinic because of several rough, raised bumps on the backs of her fingers and around her nails that have slowly increased in number over 8 months. They are painless. Her younger brother has similar lesions on his knees. She bites her nails. On examination, there are seven firm, skin-colored, 3–6-mm papules with a rough, cauliflower-like surface on the dorsal fingers and nail folds. Paring the surface of one lesion with a blade reveals tiny black dots, and the normal skin lines do not pass through the lesions. She has no other skin findings and is otherwise healthy.',
 ask:'Which statement about the cause of these lesions is most accurate?',
 c:[
  ['They are squamous cell carcinomas requiring excision', 'Multiple slowly growing papules in a child with a sibling affected point to warts.'],
  ['They are corns caused by repeated pressure, without infection', 'Corns preserve skin lines and lack thrombosed capillaries.'],
  ['They are molluscum contagiosum, caused by a poxvirus with cytoplasmic inclusions', 'Molluscum papules are smooth, dome-shaped and umbilicated.'],
  ['They are seborrheic keratoses from benign proliferation of basal cells', 'Seborrheic keratoses occur in older adults and look stuck on.'],
  ['They are common warts (verruca vulgaris) caused by low-risk human papillomavirus types (such as HPV 2 and 4) infecting basal keratinocytes through small breaks in the skin; the black dots are thrombosed capillaries', 'Correct. Cutaneous HPV infects basal keratinocytes through microtrauma and replicates as cells differentiate, producing papillomatosis, hyperkeratosis and koilocytes (keratinocytes with perinuclear clearing and wrinkled nuclei). Warts spread by contact and autoinoculation (nail biting), interrupt skin lines and show thrombosed capillary loops. Many resolve spontaneously as cell-mediated immunity develops; treatments include salicylic acid and cryotherapy. Widespread warts suggest impaired T-cell immunity. Genital warts are caused by HPV 6 and 11; high-risk types 16 and 18 cause anogenital and oropharyngeal cancers.'],
  ['They are a dermatophyte infection that needs oral terbinafine', 'Dermatophytes cause scaly annular plaques or nail infection, not verrucous papules.'],
  ['They are caused by HPV 16 and 18, so she needs cancer screening', 'Common warts are caused by low-risk cutaneous HPV types.']
 ], a:4,
 k:'Common warts: low-risk cutaneous HPV (2, 4) in basal keratinocytes; koilocytes, papillomatosis; black dots (thrombosed capillaries), interrupt skin lines; spread by contact; genital HPV 6/11.'
},
{
 id:'sk20', s:'Skin', d:'Pathology',
 q:'A 29-year-old woman comes to the clinic for a skin check. She has had many moles since adolescence. Her mother and maternal aunt both had melanoma in their 40s. On examination she has over 100 nevi on her trunk, arms and legs; many are over 6 mm, with irregular borders and variable pigment, including in sun-protected areas such as the buttocks and scalp. One lesion on her back is darker than the others and has changed in size according to her partner. It is excised.',
 labs:[['Biopsy','Junctional nests of melanocytes with bridging between rete ridges, random cytologic atypia, lamellar fibroplasia, no dermal invasion'],['Germline testing','CDKN2A pathogenic variant']],
 ask:'This patient\'s inherited mutation increases melanoma risk by loss of which protein function?',
 c:[
  ['KIT receptor tyrosine kinase', 'KIT is activated in some acral and mucosal melanomas, not inherited loss.'],
  ['p16, which inhibits CDK4 and keeps Rb hypophosphorylated, blocking G1-to-S progression', 'Correct. Familial atypical multiple mole melanoma syndrome is associated with CDKN2A mutations encoding p16 (INK4a). Loss of p16 lets cyclin D-CDK4 phosphorylate Rb, freeing E2F and pushing cells into S phase. Patients need regular skin surveillance; some also have pancreatic cancer risk.'],
  ['Nucleotide excision repair enzymes', 'These are defective in xeroderma pigmentosum.'],
  ['BRAF kinase, which activates MAP kinase signaling', 'Activating BRAF mutations are acquired, not inherited loss of function.'],
  ['PTCH, which inhibits smoothened in hedgehog signaling', 'PTCH loss causes basal cell nevus syndrome.'],
  ['Mismatch repair proteins', 'Mismatch repair loss causes Lynch syndrome.'],
  ['p53 transcription factor', 'TP53 germline loss causes Li-Fraumeni syndrome.']
 ], a:1,
 k:'Dysplastic nevus syndrome (FAMMM): many atypical nevi, family history of melanoma, CDKN2A (p16) mutation; ↑melanoma and pancreatic cancer risk. Dysplastic nevi: architectural disorder, cytologic atypia, lamellar fibroplasia.'
},
{
 id:'sk21', s:'Skin', d:'Microbiology',
 q:'A 16-year-old boy on his high school wrestling team comes to the clinic because of an itchy, spreading rash on his neck and arm for 3 weeks. Several teammates have similar rashes. He used an over-the-counter hydrocortisone cream, which made the rash larger. There are two round, scaly red plaques, 3 and 4 cm across, with raised, scaly advancing borders and clearer centers. Scraping from the border is examined after treatment with potassium hydroxide.',
 labs:[['KOH preparation','Branching septate hyphae'],['Wood lamp','No fluorescence'],['Gram stain','No bacteria']],
 ask:'Which is the most appropriate treatment?',
 c:[
  ['Topical nystatin', 'Nystatin treats Candida but is not effective against dermatophytes.'],
  ['Stronger topical glucocorticoid', 'Steroids suppress local immunity and spread dermatophytes.'],
  ['Topical terbinafine or another topical antifungal', 'Correct. Tinea corporis (often Trichophyton; "tinea gladiatorum" in wrestlers) shows annular plaques with scaly active borders and central clearing; KOH shows septate hyphae. Topical antifungals for 2 to 4 weeks usually cure it. Steroids alone worsen it (tinea incognito).'],
  ['Oral fluconazole once', 'Single-dose fluconazole treats vaginal candidiasis.'],
  ['Topical mupirocin', 'Mupirocin treats bacterial impetigo.'],
  ['Oral acyclovir', 'Acyclovir treats herpes gladiatorum, which shows grouped vesicles.'],
  ['Oral griseofulvin for 8 weeks', 'Oral therapy is needed for tinea capitis or extensive disease, not limited body lesions.']
 ], a:2,
 k:'Tinea (dermatophytes: Trichophyton, Microsporum, Epidermophyton): KOH shows septate hyphae. Corporis/cruris/pedis → topical azoles or terbinafine; capitis and onychomycosis → oral terbinafine/griseofulvin. Steroids cause tinea incognito.'
},
{
 id:'sk22', s:'Skin', d:'Pathology',
 q:'A 6-year-old girl is brought to the clinic because of an itchy rash that has come and gone since infancy. As a baby, the rash was on her cheeks and the outer surfaces of her arms; now it is in the creases of her elbows and behind her knees. She scratches at night and sleeps poorly. She has asthma, and her father has hay fever. There are poorly defined red, scaly, lichenified plaques with excoriations in the antecubital and popliteal fossae. Her skin is generally dry.',
 labs:[['Total IgE','840 IU/mL (high)'],['Eosinophils','8%'],['Genetic testing (research study)','Loss-of-function variant in filaggrin (FLG)']],
 ask:'Which best explains how the gene variant contributes to this condition?',
 c:[
  ['Autoantibodies against desmoglein 3', 'This causes pemphigus vulgaris.'],
  ['IgA deposits at the tips of dermal papillae', 'This is dermatitis herpetiformis.'],
  ['Malassezia overgrowth in sebaceous areas', 'This contributes to seborrheic dermatitis.'],
  ['Defective collagen VII anchoring fibrils', 'This causes dystrophic epidermolysis bullosa.'],
  ['Defective epidermal barrier allows allergen entry and water loss, promoting Th2 inflammation', 'Correct. Filaggrin helps form the stratum corneum barrier and natural moisturizing factor. Loss allows dry skin, allergen penetration and sensitization, driving Th2 cytokines (IL-4, IL-13, IL-31 for itch). Atopic dermatitis is often part of the atopic march with asthma and allergic rhinitis.'],
  ['Accelerated keratinocyte turnover from Th17 cytokines', 'This describes psoriasis, which forms well-demarcated silvery plaques on extensor surfaces.'],
  ['Type IV hypersensitivity to a contact allergen', 'Allergic contact dermatitis is limited to sites of contact.']
 ], a:4,
 k:'Atopic dermatitis: filaggrin mutations → barrier defect → Th2 (IL-4, IL-13, IL-31); infants: face/extensors; children/adults: flexures; part of atopic march. Treat with emollients, topical steroids/calcineurin inhibitors, dupilumab (IL-4Rα) for severe.'
}
);

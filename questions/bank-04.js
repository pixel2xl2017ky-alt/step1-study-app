// Question bank, batch 04. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc36', s:'Biochem & genetics', d:'Genetics',
 q:'A 4-year-old boy is evaluated for developmental delay, a musty body odor and an eczema-like rash. He was born abroad and did not have newborn screening. He has light skin and blond hair, unlike his dark-haired parents and siblings. He has had two seizures. He is hyperactive and has a small head. His parents are first cousins.',
 labs:[['Phenylalanine','1,640 µmol/L (very high)'],['Tyrosine','Low-normal'],['Urine phenylketones','Positive'],['Biopterin studies','Normal']],
 ask:'The fact that a single gene defect causes intellectual disability, light pigmentation, eczema and musty odor best illustrates which genetic principle?',
 c:[
  ['Codominance', 'Codominance means both alleles are expressed, as in ABO blood groups.'],
  ['Pleiotropy', 'Correct. Pleiotropy means one gene affects multiple, seemingly unrelated traits. In phenylketonuria (autosomal recessive phenylalanine hydroxylase deficiency), phenylalanine buildup harms the brain, low tyrosine reduces melanin, and phenyl ketones cause a musty odor.'],
  ['Genomic imprinting', 'Imprinting causes parent-of-origin effects.'],
  ['Incomplete penetrance', 'Incomplete penetrance means not all carriers of a genotype are affected.'],
  ['Variable expressivity', 'Variable expressivity means the same genotype gives differing severity among individuals.'],
  ['Anticipation', 'Anticipation means increasing severity in successive generations.'],
  ['Locus heterogeneity', 'Locus heterogeneity means different genes cause the same phenotype.']
 ], a:1,
 k:'Pleiotropy: one gene → many phenotypic effects (PKU, Marfan, CF, sickle cell). PKU: AR phenylalanine hydroxylase deficiency (or BH4 deficiency); intellectual disability, seizures, fair skin, eczema, musty odor; low-phenylalanine diet, tyrosine becomes essential.'
},
{
 id:'bc37', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 23-year-old woman is brought to the emergency department because of fever, sweating, rapid breathing and confusion. She bought "fat-burning" diet pills online and took more than the recommended dose to lose weight quickly. Her temperature is 41.2°C (106.2°F), pulse is 148/min and respiratory rate is 34/min. Her skin is flushed and soaked with sweat. She has muscle rigidity. She develops cardiac arrest despite cooling.',
 labs:[['Arterial pH','7.18'],['Lactate','12 mmol/L'],['PaCO2','28 mm Hg'],['Creatine kinase','18,400 U/L'],['Potassium','6.2 mEq/L'],['Toxicology','2,4-dinitrophenol detected']],
 ask:'This compound causes hyperthermia by which mechanism?',
 c:[
  ['Increasing serotonin release', 'Serotonin syndrome causes clonus and hyperreflexia.'],
  ['Blocking the ryanodine receptor in muscle', 'Dantrolene does this; malignant hyperthermia involves abnormal ryanodine receptors.'],
  ['Carrying protons across the inner mitochondrial membrane so energy from the proton gradient is released as heat rather than used for ATP synthesis', 'Correct. Uncouplers such as 2,4-dinitrophenol (and high-dose aspirin, and physiologically thermogenin in brown fat) make the inner membrane leaky to protons. Electron transport and oxygen use increase, but ATP synthesis falls, and the energy is released as heat.'],
  ['Blocking muscarinic sweat glands', 'Anticholinergic toxicity causes dry skin.'],
  ['Inhibiting complex I', 'Rotenone and some drugs inhibit complex I.'],
  ['Directly inhibiting ATP synthase', 'Oligomycin blocks ATP synthase, which stops electron transport.'],
  ['Inhibiting cytochrome c oxidase', 'Cyanide and CO block complex IV, which lowers oxygen use and heat production.']
 ], a:2,
 k:'Uncouplers (2,4-DNP, high-dose aspirin, thermogenin/UCP1 in brown fat): ↑O2 consumption, ↓ATP, ↑heat. Electron transport inhibitors (rotenone, antimycin A, cyanide, CO) ↓O2 use. ATP synthase inhibitor: oligomycin.'
},
{
 id:'bc38', s:'Biochem & genetics', d:'Genetics',
 q:'A 26-year-old woman with McCune-Albright syndrome is seen in clinic. Since age 4 she has had precocious puberty, large irregular café-au-lait macules with jagged borders that stop at the midline, and several fractures through bone lesions in her right femur and skull. Imaging shows ground-glass bone lesions. Genetic testing of her blood is negative for the mutation, but testing of a bone lesion is positive. Neither parent is affected.',
 labs:[['Bone lesion DNA','Activating GNAS mutation (R201H)'],['Blood leukocyte DNA','Mutation not detected'],['Alkaline phosphatase','High'],['Phosphate','Low']],
 ask:'Which concept best explains why the mutation is found in some tissues but not others and why the disease is not inherited?',
 c:[
  ['Germline mosaicism in a parent', 'Germline mosaicism leads to affected offspring from unaffected parents, not a mix of tissues within one person.'],
  ['Autosomal recessive inheritance with consanguinity', 'The mutation is activating and acquired.'],
  ['Incomplete penetrance of an inherited mutation', 'The mutation is not present in blood and is not inherited.'],
  ['Somatic mosaicism from a postzygotic mutation; germline mutation would be lethal', 'Correct. McCune-Albright syndrome results from a GNAS activating mutation (constitutive Gs α) that occurs after fertilization, so only some cell lines carry it. A germline mutation in every cell is thought to be lethal, so it is not passed on. Features include polyostotic fibrous dysplasia, café-au-lait spots ("coast of Maine") and endocrine overactivity.'],
  ['Genomic imprinting of GNAS', 'GNAS imprinting is relevant in pseudohypoparathyroidism, not McCune-Albright.'],
  ['Uniparental disomy', 'UPD does not explain tissue-restricted mutations.'],
  ['Mitochondrial heteroplasmy', 'This is a nuclear gene mutation.']
 ], a:3,
 k:'Mosaicism: somatic (postzygotic; McCune-Albright GNAS, segmental NF) vs germline (gonadal; recurrence in siblings). McCune-Albright: fibrous dysplasia, coast-of-Maine café-au-lait, precocious puberty and other endocrine hyperfunction.'
},
{
 id:'bc39', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 36-year-old man is brought to the emergency department after he was found confused at home. He drinks heavily and has eaten nothing for 3 days during a binge. His breath smells of alcohol. He is sweaty and tremulous. His blood alcohol level is high and his glucose is very low, even though he has not taken insulin or other diabetes medications. His liver glycogen stores are presumed depleted after fasting.',
 labs:[['Glucose','34 mg/dL'],['Blood alcohol','240 mg/dL'],['Lactate','5.8 mmol/L'],['β-hydroxybutyrate','High'],['Anion gap','22'],['Insulin','Appropriately low']],
 ask:'Alcohol metabolism causes hypoglycemia in this setting mainly by which mechanism?',
 c:[
  ['A high NADH/NAD+ ratio shifts pyruvate to lactate and oxaloacetate to malate, depleting gluconeogenic substrates', 'Correct. Alcohol and acetaldehyde dehydrogenases generate NADH. A high NADH/NAD+ ratio drives pyruvate → lactate and oxaloacetate → malate, starving gluconeogenesis. After glycogen is used up by fasting, glucose falls. It also favors β-hydroxybutyrate and fatty liver.'],
  ['Alcohol increases peripheral glucose uptake by muscle', 'This is not the main mechanism.'],
  ['Alcohol inhibits glycogen phosphorylase', 'Glycogen is already depleted by fasting.'],
  ['Alcohol directly inhibits glucose-6-phosphatase', 'This is not the main mechanism.'],
  ['Alcohol stimulates insulin release', 'Insulin is appropriately low.'],
  ['Alcohol increases glucagon resistance at the receptor', 'This does not explain the hypoglycemia.'],
  ['Acetaldehyde inhibits pyruvate carboxylase directly', 'The main effect is the redox shift.']
 ], a:0,
 k:'Ethanol metabolism ↑NADH/NAD+: pyruvate → lactate, OAA → malate (↓gluconeogenesis → fasting hypoglycemia), DHAP → glycerol-3-P and ↓FA oxidation (fatty liver), ↑β-hydroxybutyrate (alcoholic ketoacidosis).'
},
{
 id:'bc40', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 24-year-old man from West Africa is brought to the emergency department because of dark urine, back pain and fatigue for 2 days. Three days ago he started taking primaquine for malaria prophylaxis before a trip. He is jaundiced and pale. Peripheral smear shows red cells with pieces "bitten" out of them, and supravital stain shows dark inclusions inside red cells.',
 labs:[['Hemoglobin','7.8 g/dL'],['Reticulocyte count','9%'],['LDH','1,240 U/L'],['Haptoglobin','Undetectable'],['Direct antiglobulin test','Negative'],['Urine','Hemoglobin positive, no red cells'],['G6PD activity (measured 3 months later)','Low']],
 ask:'Which product of the deficient pathway is needed to protect red cells from oxidant damage?',
 c:[
  ['Ribose-5-phosphate for nucleotide synthesis', 'Mature red cells do not synthesize nucleotides.'],
  ['Lactate for export', 'Lactate is a glycolytic end product.'],
  ['ATP for ion pumps', 'ATP comes from glycolysis (pyruvate kinase).'],
  ['2,3-bisphosphoglycerate', '2,3-BPG modulates oxygen affinity.'],
  ['NADH, which reduces methemoglobin', 'NADH-dependent cytochrome b5 reductase reduces methemoglobin; G6PD makes NADPH.'],
  ['FADH2 for the electron transport chain', 'Red cells lack mitochondria.'],
  ['NADPH, which keeps glutathione in its reduced form', 'Correct. Glucose-6-phosphate dehydrogenase is the rate-limiting enzyme of the pentose phosphate pathway, the red cell\'s only source of NADPH. NADPH regenerates reduced glutathione, which neutralizes hydrogen peroxide. Without it, oxidant drugs (primaquine, dapsone, sulfonamides), fava beans and infections denature hemoglobin (Heinz bodies) and cause hemolysis. G6PD activity may be falsely normal right after hemolysis.']
 ], a:6,
 k:'Pentose phosphate pathway: oxidative phase (G6PD, rate limiting) → NADPH (glutathione reduction, fatty acid/steroid synthesis, respiratory burst); nonoxidative (transketolase, B1) → ribose-5-P. G6PD deficiency: X-linked, Heinz bodies, bite cells, oxidant triggers.'
},
{
 id:'bc41', s:'Biochem & genetics', d:'Genetics',
 q:'A 28-year-old woman attends genetic counseling after her 1-year-old son was diagnosed with Down syndrome. The boy has characteristic facial features, hypotonia, a complete atrioventricular septal defect and developmental delay; his karyotype shows 46 chromosomes with an extra copy of the long arm of chromosome 21 attached to the long arm of chromosome 14, reported as 46,XY,der(14;21)(q10;q10),+21, so that he has three functional copies of 21q despite a chromosome count of 46. She herself is phenotypically entirely normal, of average intelligence, and was told in adolescence that she was healthy. Her obstetric history includes two first-trimester miscarriages at 8 and 10 weeks, neither of which was karyotyped, and one older daughter who is healthy and has not been tested. Her karyotype is performed and shows 45 chromosomes, with one chromosome 14 and one chromosome 21 absent as free-standing chromosomes and a single derivative chromosome comprising the long arms of both, with loss only of the short arms, which contain redundant ribosomal RNA genes, so that her total functional genetic material is unchanged. Her partner\'s karyotype is normal. Her mother is found to have the same rearrangement. She is 28 years old, so her age-related risk for a chromosomally abnormal pregnancy would ordinarily be low, and she asks what her recurrence risk is and what prenatal options exist.',
 labs:[['Son karyotype','46,XY,der(14;21),+21'],['Son chromosome count','46'],['Functional copies of 21q in son','Three'],['Maternal karyotype','45 chromosomes with a derivative 14;21'],['Maternal phenotype','Normal'],['Material lost in rearrangement','Acrocentric short arms only'],['Paternal karyotype','Normal'],['Prior miscarriages','Two, not karyotyped'],['Maternal grandmother','Same rearrangement'],['Maternal age','28 years']],
 ask:'Which best describes the mother\'s chromosomes and the implication for future pregnancies?',
 c:[
  ['Her child\'s Down syndrome is from meiotic nondisjunction unrelated to her karyotype', 'The child inherited the translocation chromosome.'],
  ['She has a reciprocal translocation that cannot cause trisomy', 'This is a Robertsonian, not reciprocal, translocation.'],
  ['She has an inversion of chromosome 21', 'No inversion is present.'],
  ['She has monosomy 14, which explains the miscarriages only', 'She has balanced material, not monosomy.'],
  ['Her risk of another affected child is the same as any 28-year-old', 'Her risk is much higher.'],
  ['She is a balanced Robertsonian translocation carrier, and her future pregnancies have a substantially higher risk of Down syndrome than age alone predicts', 'Correct. Robertsonian translocations fuse the long arms of two acrocentric chromosomes (13, 14, 15, 21, 22). Carriers have 45 chromosomes but no missing genetic material, so they are normal, but they can make unbalanced gametes, causing translocation Down syndrome and miscarriages. Recurrence risk is much higher than for nondisjunction (higher when the mother is the carrier).'],
  ['She has mosaic Down syndrome', 'Her karyotype shows a translocation, not a mosaic trisomy.']
 ], a:5,
 k:'Robertsonian translocation: fusion of long arms of acrocentric chromosomes (13, 14, 15, 21, 22); balanced carriers (45 chromosomes) are normal but risk unbalanced offspring (translocation Down syndrome ~4% of cases), recurrent miscarriage.'
},
{
 id:'bc42', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 4-month-old girl is brought to the clinic because of poor feeding, weak cry and breathing difficulty. She was born at term and seemed normal until 2 months of age. She is floppy with very weak muscles, a large tongue and a liver edge palpable 3 cm below the costal margin. Chest x-ray shows massive cardiomegaly. ECG shows a short PR interval with very tall QRS complexes. Her glucose is normal.',
 labs:[['Glucose','86 mg/dL'],['Creatine kinase','1,240 U/L'],['AST','180 U/L'],['Echocardiography','Severe hypertrophic cardiomyopathy'],['Muscle biopsy','Vacuoles filled with PAS-positive material within lysosomes']],
 ask:'A deficiency of which enzyme explains these findings?',
 c:[
  ['Glucose-6-phosphatase', 'Von Gierke disease causes severe fasting hypoglycemia and lactic acidosis.'],
  ['Debranching enzyme', 'Cori disease causes milder hypoglycemia and hepatomegaly, with abnormal glycogen.'],
  ['Muscle glycogen phosphorylase', 'McArdle disease causes exercise cramps and myoglobinuria in young adults.'],
  ['Hexosaminidase A', 'This is Tay-Sachs disease, without cardiomegaly.'],
  ['Lysosomal acid α-1,4-glucosidase (acid maltase)', 'Correct. Pompe disease (glycogen storage disease type II) is a lysosomal storage disorder: glycogen accumulates in lysosomes of heart, skeletal muscle and liver, causing cardiomegaly, hypotonia, macroglossia and early death in infants. Blood glucose is normal because cytoplasmic glycogen metabolism is intact. Enzyme replacement therapy is available.'],
  ['Branching enzyme', 'Andersen disease causes cirrhosis in infancy.'],
  ['Hepatic glycogen phosphorylase', 'Hers disease causes mild hypoglycemia and hepatomegaly.']
 ], a:4,
 k:'Pompe (GSD II): lysosomal acid α-glucosidase (acid maltase) deficiency; cardiomegaly, hypotonia, macroglossia, hepatomegaly; normal glucose; "Pompe trashes the Pump." Enzyme replacement (alglucosidase alfa).'
},
{
 id:'bs39', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized trial compares a new chemotherapy regimen with standard treatment in 400 patients with advanced pancreatic cancer. Survival is analyzed by the Kaplan-Meier method. Some patients are still alive at the end of the study, and others moved away and were lost to follow-up.',
 ex:[{t:'line',title:'Overall survival',x:{label:'Months since randomization',min:0,max:24,step:4},y:{label:'Proportion alive',min:0,max:1,step:0.2},series:[{name:'New regimen',pts:[[0,1],[4,0.86],[8,0.68],[12,0.5],[16,0.36],[20,0.26],[24,0.2]]},{name:'Standard',pts:[[0,1],[4,0.78],[8,0.52],[12,0.34],[16,0.22],[20,0.14],[24,0.1]],dash:true}],marks:[{x:12,y:0.5,label:'Median new'},{x:8.6,y:0.5,label:'Median standard'}]}],
 labs:[['Median survival, new','12 months'],['Median survival, standard','About 8.6 months'],['Log-rank P value','0.002'],['Patients censored','46']],
 ask:'How are patients who were lost to follow-up handled in this analysis?',
 c:[
  ['They are counted as alive for the full 24 months', 'This would bias survival upward.'],
  ['Their survival is imputed from the other group', 'Imputation from the other arm is not used.'],
  ['They are counted as deaths at the time they were lost', 'This would bias survival downward.'],
  ['They are analyzed in the group they finally received', 'Censoring is unrelated to as-treated analysis.'],
  ['They cause the curve to step down', 'Steps occur at deaths; censored observations are often marked with tick marks.'],
  ['They are excluded from the entire analysis', 'Excluding them would discard information and bias results.'],
  ['They are censored: counted as alive up to the last time they were seen, then removed from the number at risk', 'Correct. Kaplan-Meier curves step down at each death. Censored patients (alive at study end or lost) contribute time until last contact and then leave the risk set, so they are not counted as deaths. The analysis assumes censoring is unrelated to outcome. Median survival is read where the curve crosses 0.5.']
 ], a:6,
 k:'Kaplan-Meier: survival probability steps down at each event; censored patients (lost, alive at end) contribute time until censoring; median survival at 50%; compare curves with the log-rank test; assumes noninformative censoring.'
},
{
 id:'bs40', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized double-blind double-dummy trial compares a new oral factor Xa inhibitor with dose-adjusted warfarin in 10,000 patients with non-valvular atrial fibrillation and at least one additional stroke risk factor, with a median follow-up of 2.0 years and 99.5% complete ascertainment of vital status. The primary efficacy outcome is the first occurrence of stroke or systemic embolism, adjudicated by a blinded committee, and the primary analysis is a Cox proportional hazards regression stratified by center and by baseline stroke risk score, with treatment as the only covariate, performed on the intention-to-treat population. Time in therapeutic range for the warfarin arm was 66%. The primary outcome occurred in 180 patients assigned the new drug, a rate of 1.8 events per 100 patient-years, and in 240 patients assigned warfarin, a rate of 2.4 per 100 patient-years. The reported hazard ratio is 0.75 with a 95% confidence interval of 0.62 to 0.91. Inspection of the log-cumulative-hazard plots shows parallel curves and a test of the scaled Schoenfeld residuals against time is non-significant, supporting the proportional hazards assumption over the whole follow-up period. A trainee is asked to state precisely what the reported hazard ratio means, distinguishing it from a risk ratio and from an absolute risk difference, and to note what the model assumes about how the treatment effect behaves over time.',
 labs:[['Participants','10,000'],['Median follow-up','2.0 years'],['Events, new drug','180 (1.8 per 100 patient-years)'],['Events, warfarin','240 (2.4 per 100 patient-years)'],['Hazard ratio','0.75 (0.62–0.91)'],['Analysis population','Intention to treat'],['Model','Cox proportional hazards'],['Proportional hazards test','Non-significant'],['Time in therapeutic range','66%'],['Vital status ascertainment','99.5%']],
 ask:'Which is the most accurate interpretation of the hazard ratio for the primary outcome?',
 c:[
  ['Patients on the new drug survived 25% longer', 'The HR is about event rates, not survival duration.'],
  ['The result is not significant because the HR is less than 1', 'Significance depends on whether the CI includes 1.'],
  ['The hazard ratio equals the odds ratio in this trial', 'They are different measures.'],
  ['The new drug significantly reduced major bleeding', 'The bleeding CI includes 1.'],
  ['The new drug reduces stroke risk by 0.75 percentage points', 'The absolute difference is 0.4 percentage points per year.'],
  ['At any point during follow-up, patients on the new drug had a 25% lower instantaneous rate of stroke or embolism than those on warfarin', 'Correct. A hazard ratio compares the event rate per unit time between groups, assuming it is roughly constant over follow-up. HR 0.75 means a 25% lower hazard; because the CI excludes 1, it is statistically significant. The major bleeding HR has a CI crossing 1, so that difference is not significant.'],
  ['25% of patients on the new drug avoided stroke', 'This misreads a relative measure as an absolute proportion.']
 ], a:5,
 k:'Hazard ratio: ratio of instantaneous event rates (Cox model), assumes proportional hazards; HR <1 favors treatment; CI including 1 = not significant. Absolute risk differences come from event rates.'
},
{
 id:'cv64', s:'Cardiovascular', d:'Pathology',
 q:'A 38-year-old woman who smokes comes to the clinic because of episodes of chest tightness that wake her from sleep between 3 and 5 AM, lasting 10 to 15 minutes, several times a week. She has no chest pain with exercise and can run 5 km without symptoms. She has a history of migraines and Raynaud phenomenon. An ambulatory ECG recorded during an episode is reviewed. Coronary angiography shows no significant stenosis, and an intracoronary provocative test reproduces her symptoms with focal narrowing of the right coronary artery that reverses with nitroglycerin.',
 labs:[['Ambulatory ECG during episode','Transient ST elevation in II, III and aVF, resolving within 15 minutes'],['Troponin I','Normal'],['LDL cholesterol','104 mg/dL'],['Urine drug screen','Negative']],
 ask:'Which is the most appropriate long-term treatment?',
 c:[
  ['Coronary artery bypass grafting', 'Bypass does not treat diffuse or focal spasm in normal arteries.'],
  ['High-intensity statin as the only therapy', 'Statins do not prevent spasm by themselves.'],
  ['A calcium channel blocker, plus smoking cessation', 'Correct. Vasospastic (Prinzmetal) angina causes transient ST elevation from coronary artery spasm, typically at rest in the early morning, often in younger smokers with other vasospastic conditions. Calcium channel blockers and nitrates prevent spasm; quitting smoking is essential.'],
  ['Dual antiplatelet therapy', 'This is for plaque rupture and stents, not vasospasm.'],
  ['Triptan medication for her migraines when attacks occur', 'Triptans are vasoconstrictors and can trigger coronary spasm.'],
  ['Percutaneous coronary stent placement', 'There is no fixed stenosis to stent.'],
  ['A nonselective β-blocker such as propranolol', 'β-blockers can worsen spasm by leaving α-mediated vasoconstriction unopposed.']
 ], a:2,
 k:'Vasospastic (Prinzmetal) angina: rest angina, early morning, transient ST elevation, normal or near-normal coronaries; triggers: smoking, cocaine, triptans, cold; treat with CCBs and nitrates; avoid nonselective β-blockers.'
},
{
 id:'cv65', s:'Cardiovascular', d:'Anatomy',
 q:'A radiology teaching session reviews a posteroanterior chest x-ray of a healthy 30-year-old man. The instructor traces the silhouettes forming the right and left heart borders. A second film from a 55-year-old woman with long-standing mitral stenosis shows a straightened left heart border with a bulge just below the aortic knob and the pulmonary artery, and a double density behind the right heart border.',
 labs:[['Patient 2 echocardiography','Mitral valve area 1.0 cm²; enlarged left atrium (5.6 cm)']],
 ask:'In patient 2, the bulge on the left heart border just below the pulmonary artery represents which structure?',
 c:[
  ['The inferior vena cava', 'The IVC is seen briefly at the right cardiophrenic angle.'],
  ['The left ventricle', 'The left ventricle forms the lower left border, below the appendage.'],
  ['The right atrium', 'The right atrium forms the lower right border.'],
  ['The left atrial appendage', 'Correct. On a PA film, the left border (top to bottom) is formed by the aortic knob, pulmonary trunk, left atrial appendage and left ventricle. The right border is formed by the superior vena cava and right atrium. An enlarged left atrium from mitral stenosis straightens the left border, creates a double density behind the right border and can elevate the left main bronchus.'],
  ['The ascending aorta', 'The ascending aorta can bulge on the upper right border.'],
  ['The superior vena cava', 'The SVC forms the upper right border.'],
  ['The right ventricle', 'The right ventricle forms most of the anterior surface and is not on either border of a PA film.']
 ], a:3,
 k:'PA chest x-ray borders: right = SVC, right atrium (± IVC); left = aortic knob, pulmonary trunk, left atrial appendage, left ventricle. Right ventricle is anterior (not a border on PA view). LA enlargement: straight left border, double density, splayed carina.'
},
{
 id:'cv66', s:'Cardiovascular', d:'Microbiology',
 q:'A 69-year-old man is admitted because of fever, fatigue and weight loss for 6 weeks. He has a new diastolic murmur at the left sternal border. Transesophageal echocardiography shows a vegetation on the aortic valve. Blood cultures grow gram-positive cocci in chains that are nonhemolytic, grow in 40% bile, hydrolyze esculin, and do not grow in 6.5% NaCl. He has no history of dental work. He has iron deficiency anemia that has not been evaluated.',
 labs:[['Hemoglobin','9.6 g/dL'],['MCV','72 fL'],['Ferritin','8 ng/mL'],['Stool occult blood','Positive']],
 ask:'Which is the most important additional evaluation for this patient?',
 c:[
  ['Urine culture and cystoscopy', 'Enterococci are associated with urinary procedures.'],
  ['Bone marrow biopsy', 'Iron deficiency here points to GI blood loss.'],
  ['HIV and hepatitis C testing for injection drug use', 'Injection drug use is linked to S aureus and right-sided endocarditis.'],
  ['CT of the chest for septic emboli', 'This is relevant to right-sided endocarditis.'],
  ['Colonoscopy', 'Correct. Streptococcus gallolyticus (formerly S bovis biotype I) is a group D streptococcus that grows in bile and hydrolyzes esculin but not in 6.5% NaCl (unlike enterococci). Bacteremia or endocarditis with this organism is strongly associated with colorectal cancer, so colonoscopy is needed.'],
  ['Transthoracic echocardiography of the tricuspid valve', 'The aortic vegetation is already seen.'],
  ['Dental panoramic x-ray', 'Viridans streptococci, not S gallolyticus, are linked to dental sources.']
 ], a:4,
 k:'Streptococcus gallolyticus (S bovis): group D, bile-esculin positive, no growth in 6.5% NaCl; endocarditis/bacteremia → colonoscopy (colorectal cancer). Enterococcus: grows in 6.5% NaCl.'
},
{
 id:'cv67', s:'Cardiovascular', d:'Physiology',
 q:'A 25-year-old healthy man with no cardiac history volunteers for an exercise physiology study and performs a graded treadmill protocol to volitional exhaustion while invasive and non-invasive measurements are made simultaneously. At rest, supine and then standing quietly, his heart rate is 65/min, stroke volume 75 mL, cardiac output 4.9 L/min, mean arterial pressure 93 mm Hg with a blood pressure of 120/78 mm Hg, oxygen consumption 250 mL/min, and arteriovenous oxygen content difference 5 mL/dL, from which total peripheral resistance is calculated. At peak exercise, after 14 minutes, his heart rate is 190/min, stroke volume 110 mL, cardiac output 21 L/min, blood pressure 200/76 mm Hg with a mean arterial pressure of 117 mm Hg, oxygen consumption 3,400 mL/min, and arteriovenous oxygen content difference 16 mL/dL. Regional measurements made with indicator dilution show that blood flow to the exercising quadriceps rises more than twenty-fold while flow to the splanchnic bed and kidneys falls to roughly half of resting values and flow to the brain is unchanged; skin flow first falls and then rises as core temperature increases. Interstitial sampling by microdialysis within the exercising muscle shows rising concentrations of adenosine, potassium, hydrogen ion, carbon dioxide and lactate, and local infusion of an adenosine receptor antagonist into the femoral artery blunts part of the hyperemia. Despite markedly increased muscle sympathetic nerve activity recorded by microneurography, vascular conductance in the exercising limb rises steeply, and the calculated total peripheral resistance for the whole circulation falls substantially from rest to peak exercise.',
 ex:[{t:'table',title:'Hemodynamics at rest and peak exercise',head:['Measure','Rest','Peak exercise'],rows:[['Heart rate (/min)','65','185'],['Stroke volume (mL)','80','115'],['Cardiac output (L/min)','5.2','21'],['Systolic BP (mm Hg)','120','185'],['Diastolic BP (mm Hg)','78','72'],['Total peripheral resistance','Baseline','Markedly decreased'],['Arteriovenous O2 difference (mL/dL)','5','15']]}],
 labs:[['Cardiac output (rest)','4.9 L/min'],['Cardiac output (peak)','21 L/min'],['Mean arterial pressure (rest)','93 mm Hg'],['Mean arterial pressure (peak)','117 mm Hg'],['Oxygen consumption (rest)','250 mL/min'],['Oxygen consumption (peak)','3,400 mL/min'],['Arteriovenous O2 difference (rest)','5 mL/dL'],['Arteriovenous O2 difference (peak)','16 mL/dL'],['Quadriceps blood flow','Rises more than 20-fold'],['Muscle sympathetic nerve activity','Markedly increased']],
 ask:'Which best explains the fall in total peripheral resistance during exercise?',
 c:[
  ['Increased venous compliance', 'Muscle pumping and venoconstriction increase venous return.'],
  ['Local metabolites in exercising muscle (adenosine, K⁺, H⁺, CO2, lactate) dilate arterioles, overriding sympathetic constriction there', 'Correct. During exercise, active hyperemia in skeletal muscle from local metabolites causes marked arteriolar dilation, lowering total peripheral resistance even while sympathetic tone constricts vessels in the gut, kidneys and inactive tissues. Cardiac output rises from higher heart rate and stroke volume; systolic pressure rises and diastolic stays similar or falls.'],
  ['Vasodilation of renal and splanchnic vessels', 'These vessels constrict during exercise.'],
  ['Release of atrial natriuretic peptide', 'ANP has a small role and does not explain the large fall.'],
  ['Generalized loss of sympathetic tone', 'Sympathetic activity increases during exercise.'],
  ['Decreased blood viscosity', 'Viscosity rises slightly with hemoconcentration.'],
  ['Parasympathetic vasodilation of skeletal muscle', 'Skeletal muscle arterioles have no significant parasympathetic innervation.']
 ], a:1,
 k:'Exercise: ↑HR, ↑SV, ↑CO; ↑systolic BP, diastolic unchanged or ↓; ↓TPR from metabolic vasodilation (adenosine, K⁺, H⁺, CO2, lactate) in muscle; ↑A-V O2 difference; sympathetic vasoconstriction in viscera.'
},
{
 id:'cv68', s:'Cardiovascular', d:'Pathology',
 q:'A 71-year-old man comes for a routine health maintenance visit and has no complaints. He smoked one pack of cigarettes daily for 45 years and quit 3 years ago, and he has hypertension treated with amlodipine and chlorthalidone, hyperlipidemia on atorvastatin, and coronary artery disease with a stent placed 6 years ago. His older brother died at 68 of a ruptured abdominal aortic aneurysm, and his father had an aortic repair. He specifically denies abdominal, flank or back pain, has no early satiety or weight loss, and has no claudication or blue toes. Temperature is 36.8 C, pulse is 70/min and regular, respirations are 14/min, and blood pressure is 142/80 mm Hg in both arms. Body mass index is 27 kg/m2. On abdominal examination, performed with the knees flexed, there is a non-tender, laterally expansile pulsatile mass palpable to the left of the midline above the umbilicus, estimated at 6 cm in transverse diameter, with a faint bruit; the abdomen is otherwise soft with no organomegaly. Femoral and pedal pulses are symmetric and the feet are warm with no livedo. A screening abdominal ultrasound obtained 1 year ago as part of a one-time screening program had shown an infrarenal aortic diameter of 4.9 cm. The repeat study today shows a fusiform infrarenal aortic dilation measuring 5.8 cm in maximal outer-to-outer diameter with mural thrombus, extending to within 2 cm of the renal arteries and sparing the iliac arteries, with no periaortic fluid, no retroperitoneal hematoma and no inflammatory rind. CT angiography confirms the measurement and shows extensive atheromatous calcification of the aortic wall.',
 labs:[['Aortic diameter (1 year ago)','4.9 cm'],['Aortic diameter (today)','5.8 cm (normal <3.0)'],['Growth rate','0.9 cm/year (>0.5 = rapid)'],['Mural thrombus','Present'],['Periaortic fluid','Absent'],['Creatinine','1.2 mg/dL (0.6-1.2)'],['LDL cholesterol','76 mg/dL (<100)'],['Erythrocyte sedimentation rate','14 mm/h (0-15)'],['Rapid plasma reagin','Negative'],['Hemoglobin','13.8 g/dL (13.5-17.5)']],
 ask:'Which factor most strongly contributes to the development of this lesion?',
 c:[
  ['Smoking, which promotes inflammation and matrix metalloproteinase degradation of elastin and collagen in the aortic wall', 'Correct. Abdominal aortic aneurysms (usually infrarenal) are associated with atherosclerosis; smoking is the strongest modifiable risk factor, along with male sex, age over 65 and family history. Inflammation and MMPs weaken the media. Repair is advised at ≥5.5 cm or rapid growth; men 65–75 who ever smoked should get one-time ultrasound screening.'],
  ['Cystic medial degeneration from fibrillin mutation', 'This causes thoracic aortic root aneurysms in Marfan syndrome.'],
  ['Tertiary syphilis causing endarteritis of the vasa vasorum', 'Syphilis causes thoracic (ascending) aortic aneurysms.'],
  ['Female sex', 'AAA is much more common in men.'],
  ['Diabetes mellitus', 'Diabetes is associated with lower AAA risk.'],
  ['Kawasaki disease in childhood', 'Kawasaki disease causes coronary aneurysms.'],
  ['Giant cell arteritis', 'Giant cell arteritis can cause thoracic aneurysms.']
 ], a:0,
 k:'AAA: infrarenal, older male smokers, atherosclerosis, family history; MMP-mediated wall weakening; screen men 65–75 who ever smoked; repair ≥5.5 cm, growth >0.5 cm/6 months, or symptoms. Thoracic: Marfan, syphilis, hypertension, GCA.'
},
{
 id:'cv69', s:'Cardiovascular', d:'Pharmacology',
 q:'A 28-year-old woman comes to the emergency department because of sudden palpitations for 40 minutes. She has had similar episodes that stopped on their own. Her pulse is 188/min and blood pressure is 112/70 mm Hg. ECG shows a regular narrow-complex tachycardia without visible P waves. Vagal maneuvers do not help. A rapid intravenous bolus of a drug is given through an antecubital vein, followed by a saline flush. She feels brief chest discomfort and flushing, and a few seconds of asystole is seen before sinus rhythm returns.',
 labs:[['Potassium','4.1 mEq/L'],['TSH','1.6 µU/mL'],['Troponin I','Normal']],
 ask:'The drug most likely terminated the arrhythmia by which mechanism?',
 c:[
  ['Inhibiting Na⁺/K⁺-ATPase', 'Digoxin acts this way and takes much longer.'],
  ['Activating A1 receptors in the AV node, which opens K⁺ channels and reduces calcium current, transiently blocking AV conduction', 'Correct. Adenosine, given as a rapid bolus because its half-life is under 10 seconds, activates A1 receptors (Gi), hyperpolarizing AV nodal cells and blocking reentry through the node in AV nodal reentrant tachycardia. Flushing, chest discomfort and brief asystole are expected. Theophylline and caffeine block its effect; dipyridamole enhances it.'],
  ['Blocking fast sodium channels in ventricular muscle', 'This is a class I antiarrhythmic action.'],
  ['Blocking potassium channels to prolong repolarization', 'This is a class III action.'],
  ['Stimulating muscarinic receptors directly', 'Adenosine acts on adenosine receptors, not muscarinic receptors.'],
  ['Increasing If current in the SA node', 'This would speed the rate.'],
  ['Blocking β1 receptors for several hours', 'β-blockers act longer and do not cause brief asystole within seconds.']
 ], a:1,
 k:'Adenosine: A1 (Gi) → ↑K⁺ efflux, ↓Ca²⁺ in AV node; t½ <10 s; terminates AVNRT/AVRT; side effects flushing, chest pain, transient asystole, bronchospasm; blunted by theophylline/caffeine, enhanced by dipyridamole.'
},
{
 id:'cv70', s:'Cardiovascular', d:'Physiology',
 q:'A physiology experiment measures blood flow in the left anterior descending coronary artery and the right coronary artery of an anesthetized dog throughout the cardiac cycle, using an electromagnetic flow probe. Aortic pressure is also recorded.',
 ex:[{t:'line',title:'Phasic left coronary blood flow',x:{label:'Time in cardiac cycle (s)',min:0,max:0.8,step:0.1},y:{label:'Flow (mL/min)',min:0,max:120,step:20},series:[{name:'Left coronary flow',pts:[[0,90],[0.05,40],[0.1,15],[0.2,30],[0.3,35],[0.35,110],[0.45,100],[0.6,85],[0.8,80]]}],marks:[{x:0.05,y:40,label:'Systole begins'},{x:0.35,y:110,label:'Early diastole'}]}],
 ask:'Why is left coronary blood flow lowest during early systole?',
 c:[
  ['Contracting left ventricular muscle compresses intramyocardial vessels, especially in the subendocardium', 'Correct. Left ventricular wall tension in systole squeezes coronary vessels, so most left coronary flow occurs in diastole. The subendocardium is most compressed, making it most vulnerable to ischemia, especially with tachycardia (shorter diastole) or high LV diastolic pressure. Right coronary flow is more even because RV pressure is lower.'],
  ['Metabolic demand is lowest in systole', 'Demand is highest during contraction.'],
  ['Aortic pressure is lowest during systole', 'Aortic pressure is highest in systole.'],
  ['The aortic valve cusps cover the coronary ostia', 'This old idea does not explain the pattern; compression of vessels does.'],
  ['Adenosine is released only in diastole', 'Metabolic regulation is not phasic in this way.'],
  ['Blood viscosity rises in systole', 'Viscosity does not change during the cycle.'],
  ['Sympathetic vasoconstriction peaks in systole', 'Autonomic tone does not change beat to beat this way.']
 ], a:0,
 k:'Left coronary flow occurs mainly in diastole (systolic compression); subendocardium most vulnerable. Tachycardia shortens diastole and reduces perfusion. Coronary perfusion pressure ≈ aortic diastolic − LVEDP. Metabolic autoregulation (adenosine, NO).'
},
{
 id:'cv71', s:'Cardiovascular', d:'Pathology',
 q:'A 66-year-old man comes to the clinic because of 3 months of hoarseness and a loud, brassy cough. He has had no sore throat, dysphagia, hemoptysis or weight loss, and he has never smoked. Thirty-five years ago, while serving overseas, he had a single painless indurated genital ulcer with a clean base and rubbery inguinal nodes that healed spontaneously over several weeks; he never sought care and received no antibiotics. He later had a transient faint rash on his palms and soles that he attributed to detergent. He has had no neurologic symptoms, no memory change, no gait difficulty and no visual complaints. Temperature is 36.8 C, pulse is 72/min and regular, respirations are 16/min, and blood pressure is 158/48 mm Hg in both arms. The carotid upstrokes are bounding and collapse quickly, and there is visible head bobbing. There is a grade 3/6 high-pitched blowing decrescendo diastolic murmur loudest at the right upper sternal border rather than the left, with a systolic flow murmur and a tambour-quality second heart sound; the apical impulse is displaced laterally. Flexible laryngoscopy shows a left vocal cord fixed in the paramedian position with normal mucosa and no mass. Pupils are 2 mm bilaterally, react poorly to bright light but constrict briskly on accommodation, and there is no ptosis. Chest radiograph shows a widened mediastinum, and contrast-enhanced CT shows a saccular 6.4-cm aneurysm of the ascending aorta and arch with sparing of the descending aorta and a thin shell of linear calcification along the wall of the dilated segment. Treponemal antibody testing is reactive with a rapid plasma reagin titer of 1:16, and the resected aorta shows intimal wrinkling likened to tree bark with medial scarring and plasma cell infiltration around small adventitial vessels.',
 labs:[['Treponemal antibody (FTA-ABS)','Reactive'],['Rapid plasma reagin','1:16'],['Aneurysm diameter','6.4 cm, ascending aorta and arch'],['Descending aorta','Normal caliber'],['Aortic wall calcification','Thin linear (eggshell) in dilated segment'],['Blood pressure','158/48 mm Hg (pulse pressure 110)'],['Pupils','Accommodate but do not react to light'],['Cerebrospinal fluid VDRL','Nonreactive'],['Laryngoscopy','Left cord fixed, no mass'],['Left ventricular ejection fraction','54% (>=55)']],
 ask:'Which process most likely caused the aneurysm?',
 c:[
  ['Granulomatous inflammation from giant cell arteritis', 'GCA can involve the aorta, but serology points to syphilis.'],
  ['Hypertension-related hyaline arteriolosclerosis', 'Hyaline change affects small arterioles.'],
  ['Trauma causing an intimal tear', 'Traumatic injury occurs at the isthmus after deceleration.'],
  ['Obliterative endarteritis of the vasa vasorum, causing ischemic loss of the aortic media', 'Correct. Tertiary syphilis inflames the vasa vasorum (plasma cells, obliterative endarteritis), causing medial ischemia, loss of elastic fibers and a wrinkled "tree-bark" intima. Ascending aortic aneurysms can stretch the aortic valve ring (aortic regurgitation) and compress the left recurrent laryngeal nerve (hoarseness).'],
  ['Cystic medial degeneration from defective fibrillin', 'This causes aortic root dilation in young people with Marfan syndrome.'],
  ['Septic emboli from endocarditis forming a mycotic aneurysm', 'Mycotic aneurysms are saccular from infection, often in other arteries.'],
  ['Atherosclerosis of the abdominal aorta', 'Atherosclerotic aneurysms are usually infrarenal.']
 ], a:3,
 k:'Syphilitic aortitis: tertiary syphilis, endarteritis obliterans of vasa vasorum → ascending aorta/arch aneurysm, tree-bark intima, aortic regurgitation, recurrent laryngeal compression.'
},
{
 id:'en44', s:'Endocrine', d:'Anatomy',
 q:'A 54-year-old woman has persistent hypercalcemia after a bilateral neck exploration performed 4 months ago for biochemically confirmed primary hyperparathyroidism. Before surgery her calcium was 11.8 mg/dL with an inappropriately elevated intact parathyroid hormone of 148 pg/mL, a low phosphate, a 24-hour urine calcium of 420 mg with a calcium-creatinine clearance ratio of 0.028 excluding familial hypocalciuric hypercalcemia, and osteoporosis at the distal radius; preoperative sestamibi scanning and ultrasonography had been negative. At operation the surgeon identified and biopsied four parathyroid glands in their expected anatomic positions, two adjacent to the posterior capsule of the upper thyroid poles and two near the lower poles, and all four were reported on frozen and permanent section as normal cellular parathyroid tissue without adenoma or hyperplasia; no abnormal gland was found and nothing was resected. Her intraoperative parathyroid hormone did not fall. Postoperatively her calcium remains 11.6 mg/dL with a parathyroid hormone of 156 pg/mL, and she has had two episodes of renal colic with passage of calcium oxalate stones. Temperature is 36.8 C, pulse is 76/min, respirations are 14/min, and blood pressure is 132/80 mm Hg; examination shows a well-healed neck incision and no palpable mass. Repeat technetium-99m sestamibi scanning with single-photon emission CT fused to CT now shows a 1.6-cm focus of persistent delayed tracer retention in the anterior superior mediastinum, lying within fatty tissue just anterior to the aortic arch and intimately associated with the inferior pole of a residual thymic remnant, well below the level of the thyroid; selective venous sampling shows a parathyroid hormone step-up in the left innominate vein.',
 labs:[['Calcium (preoperative)','11.8 mg/dL (8.5-10.2)'],['Calcium (postoperative)','11.6 mg/dL'],['Intact parathyroid hormone','156 pg/mL (15-65)'],['Phosphate','2.2 mg/dL (2.5-4.5)'],['24-hour urine calcium','420 mg (100-300)'],['Calcium-creatinine clearance ratio','0.028 (>0.02)'],['Intraoperative PTH','No fall after exploration'],['Four glands at surgery','Normal on frozen and permanent section'],['Sestamibi SPECT/CT','1.6-cm anterior mediastinal focus near thymus'],['Venous sampling','PTH step-up, left innominate vein']],
 ask:'The ectopic gland most likely arose from which embryologic structure?',
 c:[
  ['Third pharyngeal arch', 'Arches form muscles and cartilage, not glands.'],
  ['First pharyngeal pouch', 'The first pouch forms the middle ear and auditory tube.'],
  ['Third pharyngeal pouch, which forms the inferior parathyroid glands and thymus', 'Correct. The inferior parathyroids and thymus both come from the third pharyngeal pouch and migrate down together, so an inferior parathyroid can travel too far and lie in the mediastinum near the thymus. Superior parathyroids come from the fourth pouch.'],
  ['Fourth pharyngeal pouch', 'The fourth pouch forms the superior parathyroids, which migrate less and are rarely in the anterior mediastinum.'],
  ['Neural crest', 'Neural crest forms parafollicular C cells and adrenal medulla.'],
  ['Second pharyngeal pouch', 'The second pouch forms the palatine tonsil lining.'],
  ['Thyroglossal duct', 'The thyroglossal duct gives rise to the thyroid.']
 ], a:2,
 k:'Pharyngeal pouches: 1 middle ear; 2 palatine tonsil; 3 inferior parathyroids + thymus (can be ectopic in mediastinum); 4 superior parathyroids + ultimobranchial body (C cells, neural crest).'
},
{
 id:'en45', s:'Endocrine', d:'Pathology',
 q:'A 47-year-old man is brought to the emergency department because of a sudden, severe headache, vomiting and double vision that began 2 hours ago. He had been told of a pituitary mass found on an MRI done for headaches 1 year ago but did not follow up. His blood pressure is 88/50 mm Hg. He is drowsy. He has bitemporal visual field loss and a right eye that is down and out with a dilated pupil. MRI shows hemorrhage into an enlarged sellar mass extending into the right cavernous sinus.',
 labs:[['Sodium','128 mEq/L'],['Glucose','62 mg/dL'],['Cortisol (random)','2 µg/dL (low)'],['TSH','0.2 µU/mL'],['Free T4','0.7 ng/dL'],['Prolactin','Low']],
 ask:'Which is the most urgent treatment?',
 c:[
  ['Octreotide', 'Somatostatin analogs are for GH-secreting tumors.'],
  ['Intravenous levothyroxine before steroids', 'Thyroid hormone before steroids can precipitate adrenal crisis.'],
  ['Hypertonic saline alone', 'Hyponatremia is from cortisol deficiency; steroids are the key.'],
  ['Cabergoline', 'Dopamine agonists are used for prolactinomas, not acute apoplexy.'],
  ['Lumbar puncture for subarachnoid hemorrhage', 'MRI already shows the cause.'],
  ['Desmopressin', 'Diabetes insipidus is uncommon at presentation, and sodium is low.'],
  ['Intravenous hydrocortisone', 'Correct. Pituitary apoplexy is sudden hemorrhage or infarction of a pituitary adenoma. Acute ACTH loss causes adrenal crisis with hypotension, hypoglycemia and hyponatremia, so high-dose IV hydrocortisone is given first. Neurosurgical decompression is considered for vision loss or worsening neurologic signs. Cavernous sinus compression can affect CN III, IV and VI.']
 ], a:6,
 k:'Pituitary apoplexy: hemorrhage into adenoma → thunderclap headache, visual loss, ophthalmoplegia, acute adrenal insufficiency; give IV hydrocortisone first; surgery for visual or neurologic compromise. Postpartum version: Sheehan syndrome.'
},
{
 id:'en46', s:'Endocrine', d:'Physiology',
 q:'A 51-year-old woman had a total thyroidectomy 5 years ago for papillary thyroid cancer and takes levothyroxine. Her parathyroid glands were preserved, and her calcium has been normal. A physiology student asks why removal of the thyroid did not cause problems with calcium. Another patient, a 43-year-old man with a thyroid nodule, has a very high level of a hormone made by the thyroid gland that is used as a tumor marker.',
 labs:[['Patient 1 calcium','9.4 mg/dL'],['Patient 1 PTH','38 pg/mL'],['Patient 2 calcitonin','1,200 pg/mL (high)'],['Patient 2 calcium','9.3 mg/dL']],
 ask:'Which statement about the hormone that is high in patient 2 is most accurate?',
 c:[
  ['It activates 1α-hydroxylase', 'PTH activates 1α-hydroxylase.'],
  ['Its excess causes severe hypocalcemia', 'Patients with medullary carcinoma usually have normal calcium.'],
  ['It increases renal calcium reabsorption', 'Calcitonin modestly increases calcium excretion.'],
  ['Its deficiency after thyroidectomy causes osteoporosis', 'Loss of calcitonin has no clear bone effect.'],
  ['It is made by parafollicular C cells and lowers calcium by inhibiting osteoclasts, but it has little role in daily calcium control in humans', 'Correct. Calcitonin from C cells (neural crest origin) inhibits osteoclast resorption. Removing it after thyroidectomy, or excess from medullary thyroid carcinoma, does not significantly change serum calcium. It is useful as a tumor marker for medullary carcinoma.'],
  ['It is made by follicular cells and raises calcium', 'Follicular cells make T4 and T3; calcitonin lowers calcium.'],
  ['It is the main hormone controlling minute-to-minute calcium levels', 'PTH is the main regulator.']
 ], a:4,
 k:'Calcitonin: parafollicular C cells (neural crest, 4th pouch/ultimobranchial body), ↓osteoclast activity; minor physiologic role; tumor marker for medullary thyroid carcinoma (MEN2). Used for Paget disease and hypercalcemia (tachyphylaxis).'
},
{
 id:'en47', s:'Endocrine', d:'Behavioral science',
 q:'A 54-year-old man with type 2 diabetes comes for follow-up. His hemoglobin A1c has risen from 7.2% to 9.1% over a year. He says he knows he should check his sugar and take his evening metformin, but "life gets in the way." He works night shifts and eats from vending machines. He feels frustrated and says he is not sure he wants to make changes yet but worries about losing his vision like his father.',
 labs:[['Hemoglobin A1c','9.1%'],['BMI','33 kg/m²'],['eGFR','78 mL/min/1.73 m²']],
 ask:'Which is the most appropriate response by the physician?',
 c:[
  ['"Many patients find it easy; you just need more willpower."', 'This is judgmental and unhelpful.'],
  ['"Here is a pamphlet on diabetes complications."', 'Information alone rarely changes behavior.'],
  ['"You need to stop eating from vending machines immediately."', 'Directive commands without exploring readiness are less effective.'],
  ['"I will start insulin because you are not taking your pills."', 'This does not address the barriers and may worsen adherence.'],
  ['"Let\'s discuss this when you are ready to change."', 'This misses the chance to move him toward change.'],
  ['"It sounds like part of you wants to protect your eyesight. What would make taking the evening dose easier with your schedule?"', 'Correct. He is in the contemplation stage (ambivalent about change). Motivational interviewing uses open questions, reflects his own reasons for change (fear of vision loss) and explores practical barriers, building his motivation rather than lecturing.'],
  ['"If you don\'t take your medication, you will go blind like your father."', 'Fear-based warnings tend to increase resistance.']
 ], a:5,
 k:'Stages of change: precontemplation, contemplation, preparation, action, maintenance, relapse. Motivational interviewing: open questions, affirmations, reflective listening, summarizing; elicit the patient\'s own reasons and address barriers.'
},
{
 id:'en48', s:'Endocrine', d:'Pharmacology',
 q:'A 63-year-old woman with type 2 diabetes of 9 years\' duration was started 4 months ago on an oral agent added to metformin because of inadequate glycemic control, and her hemoglobin A1c has fallen from 8.4% to 7.3% with no hypoglycemic episodes. The drug was selected for its ability to improve insulin sensitivity in adipose tissue and skeletal muscle by redistributing fat from visceral to subcutaneous depots and raising circulating adiponectin, rather than by stimulating insulin secretion. She now comes to the clinic because over the past 6 weeks she has gained 4 kg, developed swelling of both ankles that pits and is worse in the evening, and become short of breath on climbing one flight of stairs and when lying flat, requiring two pillows. She has not changed her diet and has had no chest pain or palpitations. She has postmenopausal osteoporosis with a femoral neck T-score of -2.6 and a prior wrist fracture. Temperature is 36.8 C, pulse is 84/min, respirations are 18/min, and blood pressure is 132/80 mm Hg. Jugular venous pressure is 9 cm of water, there are fine bibasilar crackles, and there is 2+ pitting edema to the mid shins without erythema or tenderness. Echocardiography shows a left ventricular ejection fraction of 56% with grade 2 diastolic dysfunction and an elevated estimated filling pressure. Laboratory studies show a normal albumin, normal thyroid function, normal creatinine, a mildly elevated B-type natriuretic peptide and a hemoglobin that has fallen by 1.2 g/dL from dilution; urinalysis shows no proteinuria.',
 labs:[['Hemoglobin A1c (before/after)','8.4% / 7.3% (<5.7)'],['Weight change','+4 kg over 6 weeks'],['B-type natriuretic peptide','148 pg/mL (<100)'],['Left ventricular ejection fraction','56% (>=55)'],['Diastolic function','Grade 2 dysfunction'],['Albumin','4.1 g/dL (3.5-5.0)'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['TSH','1.9 microU/mL (0.4-4.0)'],['Urine protein','Negative'],['Femoral neck T-score','-2.6']],
 ask:'The drug most likely acts by which mechanism?',
 c:[
  ['Activating GLP-1 receptors', 'GLP-1 agonists cause weight loss.'],
  ['Activating AMP kinase', 'This is metformin, which does not cause edema.'],
  ['Inhibiting DPP-4', 'DPP-4 inhibitors are weight neutral.'],
  ['Activating the nuclear receptor PPAR-γ, altering transcription of genes for glucose and lipid metabolism', 'Correct. Thiazolidinediones (pioglitazone) activate PPAR-γ, increasing insulin sensitivity and adiponectin. They cause fluid retention (avoid in heart failure), weight gain, fractures and, for pioglitazone, a possible bladder cancer risk. Hypoglycemia is rare alone.'],
  ['Activating PPAR-α in the liver', 'PPAR-α is targeted by fibrates to lower triglycerides.'],
  ['Closing KATP channels in beta cells', 'Sulfonylureas cause hypoglycemia.'],
  ['Inhibiting SGLT2', 'SGLT2 inhibitors cause weight loss and benefit heart failure.']
 ], a:3,
 k:'Thiazolidinediones (pioglitazone, rosiglitazone): PPAR-γ agonists → ↑insulin sensitivity, ↑adiponectin; weight gain, edema/heart failure (contraindicated in NYHA III–IV), fractures, hepatotoxicity (troglitazone), bladder cancer concern.'
},
{
 id:'en49', s:'Endocrine', d:'Pathology',
 q:'A 9-year-old boy is brought to the clinic because of headaches for 4 months, worsening school performance and bumping into door frames. He drinks large amounts of water and gets up at night to urinate. His growth has slowed from the 50th to the 10th percentile. He has bitemporal hemianopia and papilledema. MRI shows a suprasellar mass with cystic and solid parts and calcifications.',
 labs:[['Serum sodium','148 mEq/L'],['Urine osmolality','120 mOsm/kg'],['IGF-1','Low'],['Free T4','0.7 ng/dL'],['TSH','0.8 µU/mL (inappropriately normal)'],['Morning cortisol','5 µg/dL']],
 ask:'From which embryologic structure does this tumor most likely arise?',
 c:[
  ['Arachnoid cap cells', 'These form meningiomas.'],
  ['Germ cells', 'Germinomas occur in the pineal or suprasellar region but are not calcified cysts.'],
  ['Neuroectoderm of the infundibulum', 'This forms the posterior pituitary.'],
  ['Astrocytes', 'These form astrocytomas.'],
  ['Remnants of Rathke pouch', 'Correct. Craniopharyngioma arises from Rathke pouch remnants (oral ectoderm that forms the anterior pituitary). It is the most common supratentorial tumor in children: a calcified, cystic suprasellar mass with "machinery oil" fluid that compresses the chiasm (bitemporal hemianopia), pituitary and hypothalamus (growth failure, hypothyroidism, diabetes insipidus).'],
  ['Thyroglossal duct', 'This forms the thyroid.'],
  ['Notochord remnants', 'These form chordomas in the clivus or sacrum.']
 ], a:4,
 k:'Craniopharyngioma: Rathke pouch remnant; children (and older adults); calcified cystic suprasellar mass, machinery-oil fluid, cholesterol crystals; bitemporal hemianopia, hypopituitarism, diabetes insipidus.'
},
{
 id:'en50', s:'Endocrine', d:'Physiology',
 q:'Three adults with weight gain, purple abdominal striae, easy bruising and high 24-hour urine cortisol are evaluated for the source of their hypercortisolism. Each has a plasma ACTH level measured and then undergoes low-dose and high-dose dexamethasone suppression tests. None takes glucocorticoid medications. The results are shown.',
 ex:[{t:'table',title:'Dexamethasone suppression testing',head:['Patient','Baseline ACTH','Cortisol after low-dose dex','Cortisol after high-dose dex'],rows:[['A','High','Not suppressed','Suppressed (>50% fall)'],['B','Low','Not suppressed','Not suppressed'],['C','High','Not suppressed','Not suppressed']]}],
 ask:'Which is the most likely cause of hypercortisolism in patient A?',
 c:[
  ['Adrenal carcinoma', 'ACTH would be low.'],
  ['A pituitary ACTH-secreting adenoma (Cushing disease)', 'Correct. Pituitary adenomas retain partial feedback: high-dose dexamethasone suppresses ACTH and cortisol, while low dose does not. Ectopic ACTH (patient C) does not suppress, and adrenal tumors (patient B) have low ACTH.'],
  ['Pseudo-Cushing state from alcohol use', 'Pseudo-Cushing usually suppresses with low-dose dexamethasone.'],
  ['An adrenal adenoma', 'Adrenal tumors suppress ACTH (patient B).'],
  ['Exogenous glucocorticoid use', 'Exogenous steroids suppress ACTH.'],
  ['Ectopic ACTH from small cell lung cancer', 'Ectopic ACTH is not suppressed by high-dose dexamethasone (patient C).'],
  ['Primary adrenal insufficiency', 'This causes low cortisol.']
 ], a:1,
 k:'Cushing workup: confirm (24-h urine cortisol, late-night salivary cortisol, low-dose dex) → ACTH: low = adrenal; high = pituitary (suppresses with high-dose dex, CRH responsive, IPSS gradient) vs ectopic (no suppression).'
},
{
 id:'en51', s:'Endocrine', d:'Biochemistry',
 q:'A 68-year-old man with type 2 diabetes treated with metformin 1,000 mg twice daily is admitted with septic shock from right lower lobe pneumonia. He presented with 3 days of fever, productive cough and confusion, and took his metformin as usual on the morning of admission. His baseline creatinine 3 months ago was 1.3 mg/dL with an estimated glomerular filtration rate of 52 mL/min/1.73 m2. Temperature is 39.1 C, pulse is 128/min, respirations are 32/min, and blood pressure is 78/44 mm Hg after 30 mL/kg of crystalloid, requiring a norepinephrine infusion at 0.2 mcg/kg/min. He is obtunded with cool mottled extremities and a capillary refill time of 5 seconds. Breath sounds are decreased at the right base with bronchial breathing and egophony. His urine output over the first 6 hours is 80 mL despite adequate filling pressures. Laboratory studies show a severe high anion gap metabolic acidosis with a markedly elevated lactate, a creatinine that has risen acutely to 3.4 mg/dL, and a glucose of 142 mg/dL with negative serum ketones, excluding ketoacidosis; his ethanol, salicylate, methanol and ethylene glycol screens are negative and his osmolar gap is normal. Measured metformin concentration drawn on admission is markedly elevated. The intensive care team notes that tissue hypoperfusion and sepsis are generating lactate at a high rate, while two further factors are impairing its clearance: the drug\'s inhibition of hepatic lactate consumption and its accumulation as renal elimination fails. A contrast-enhanced CT of the chest is requested to assess for empyema, and the team discusses holding the drug and arranging hemodialysis.',
 labs:[['Arterial pH','7.02 (7.35-7.45)'],['Bicarbonate','8 mEq/L (22-28)'],['Anion gap','28 mEq/L (8-12)'],['Lactate','14.2 mmol/L (0.5-2.2)'],['Glucose','142 mg/dL (70-100)'],['Serum ketones','Negative'],['Creatinine','3.4 mg/dL (0.6-1.2), baseline 1.3'],['Osmolar gap','6 mOsm/kg (<10)'],['Metformin level','Markedly elevated'],['Urine output (6 hours)','80 mL']],
 ask:'Metformin contributes to lactic acidosis in this setting by which mechanism?',
 c:[
  ['Causing thiamine deficiency', 'Metformin can lower B12, not thiamine.'],
  ['Increasing glucagon secretion', 'This does not cause lactic acidosis.'],
  ['Stimulating insulin release that drives glucose into muscle', 'Metformin does not stimulate insulin secretion.'],
  ['Inhibiting renal lactate secretion', 'Lactate is cleared mainly by the liver.'],
  ['Blocking pyruvate kinase in red cells', 'This is not its mechanism.'],
  ['Causing diabetic ketoacidosis', 'The anion gap here is from lactate.'],
  ['Inhibiting hepatic gluconeogenesis (including from lactate) through effects on mitochondrial complex I and glycerophosphate dehydrogenase, while reduced kidney function raises drug levels', 'Correct. Metformin decreases hepatic gluconeogenesis, so the liver clears less lactate. It is cleared unchanged by the kidneys, so acute kidney injury, shock, hypoxia or iodinated contrast increase the risk of lactic acidosis. It should be held in these situations and avoided when eGFR is below 30.']
 ], a:6,
 k:'Metformin: ↓hepatic gluconeogenesis (AMPK, complex I), ↑insulin sensitivity; no hypoglycemia alone; adverse effects: GI upset, B12 deficiency, lactic acidosis (risk with renal failure, shock, hypoxia, contrast, alcohol). Avoid if eGFR <30.'
},
{
 id:'en52', s:'Endocrine', d:'Pathology',
 q:'A 52-year-old woman has MRI of the brain for chronic headaches. The radiologist reports that the sella turcica is enlarged and filled mostly with CSF, with a thin rim of pituitary tissue flattened against the floor. She has obesity and hypertension. She has had regular menstrual periods until menopause at 50, breastfed two children, and has no visual complaints. Visual fields are normal.',
 labs:[['Morning cortisol','14 µg/dL'],['TSH','2.1 µU/mL'],['Free T4','1.2 ng/dL'],['Prolactin','22 ng/mL (mildly high)'],['IGF-1','Normal for age'],['Sodium','140 mEq/L']],
 ask:'Which is the most appropriate next step?',
 c:[
  ['Transsphenoidal surgery', 'There is no mass to remove.'],
  ['Desmopressin', 'There is no diabetes insipidus.'],
  ['Reassurance with periodic monitoring, since pituitary function is normal', 'Correct. Primary empty sella results from herniation of the arachnoid through a weak diaphragma sellae, flattening the pituitary. It is often found by chance, especially in obese, hypertensive women, and pituitary function is usually normal. Mild hyperprolactinemia can occur from stalk effect. Secondary empty sella follows surgery, radiation or apoplexy.'],
  ['Radiation therapy to the sella', 'This would damage normal pituitary tissue.'],
  ['Cabergoline for the prolactin', 'Mild prolactin elevation without symptoms needs no treatment.'],
  ['Lumbar puncture to remove CSF regularly', 'Not indicated without signs of intracranial hypertension.'],
  ['Lifelong hydrocortisone', 'Her cortisol is normal.']
 ], a:2,
 k:'Empty sella: primary (arachnoid herniation, obese hypertensive women, idiopathic intracranial hypertension; usually normal function) vs secondary (after surgery, radiation, apoplexy, Sheehan; often hypopituitarism).'
},
{
 id:'en53', s:'Endocrine', d:'Physiology',
 q:'A 76-year-old woman with type 2 diabetes is brought from her nursing home because of confusion and decreased oral intake for 5 days. She had a urinary tract infection a week ago. She takes glipizide and metformin. Her pulse is 116/min and blood pressure is 96/58 mm Hg. She has dry mucous membranes and is lethargic but responds to voice. There is no Kussmaul breathing.',
 labs:[['Glucose','1,040 mg/dL'],['Sodium','131 mEq/L'],['Potassium','4.8 mEq/L'],['Bicarbonate','23 mEq/L'],['BUN','74 mg/dL'],['Creatinine','2.4 mg/dL'],['Serum ketones','Trace'],['Arterial pH','7.36'],['Calculated serum osmolality','About 380 mOsm/kg']],
 ask:'Why does this condition typically lack significant ketoacidosis?',
 c:[
  ['Glipizide converts ketones to glucose', 'This is not a mechanism.'],
  ['Glucagon levels are undetectable', 'Glucagon is elevated in HHS.'],
  ['Metformin blocks ketone formation', 'Metformin does not prevent ketosis.'],
  ['Infection suppresses fatty acid release', 'Infection increases counterregulatory hormones.'],
  ['The liver cannot make ketones in elderly people', 'The liver can make ketones at any age.'],
  ['Enough insulin is present to suppress lipolysis and ketogenesis, though not enough to prevent hyperglycemia', 'Correct. In hyperosmolar hyperglycemic state, residual insulin (much lower levels are needed to block lipolysis than to drive glucose uptake) prevents ketosis. Severe hyperglycemia causes osmotic diuresis, profound dehydration and hyperosmolality, leading to confusion. Treatment: aggressive IV fluids, then insulin, with potassium monitoring.'],
  ['Dehydration increases ketone excretion', 'This would not prevent ketoacidosis.']
 ], a:5,
 k:'HHS: older T2DM, glucose often >600, osmolality >320, minimal ketones (residual insulin suppresses lipolysis), profound dehydration, altered mental status; treat with fluids first, then insulin and potassium.'
},
{
 id:'et49', s:'Ethics & communication', d:'Behavioral science',
 q:'A 64-year-old woman with metastatic breast cancer is admitted for pain control. She has been told her cancer is no longer responding to treatment. During the visit she seems withdrawn, and when asked how she is coping, she says, "I used to pray every day, but now I wonder if God has abandoned me." She has a supportive husband. The physician has 15 minutes for the visit.',
 labs:[['Pain score','6/10 on current regimen'],['PHQ-2','2']],
 ask:'Which is the most appropriate response by the physician?',
 c:[
  ['"That sounds very hard. Can you tell me more about what your faith has meant to you and what support might help now?"', 'Correct. Patients\' spiritual concerns affect coping and decisions near the end of life. A brief spiritual history (for example, the FICA approach: Faith, Importance, Community, Address in care) invites the patient to share, shows respect, and can lead to referral to chaplaincy if she wishes.'],
  ['"I am a doctor, so we should focus on your pain."', 'Ignoring her concern misses an important part of her suffering.'],
  ['"I\'ll order a psychiatry consult for depression."', 'Spiritual distress is not the same as depression; explore first.'],
  ['"Let me pray with you now."', 'Physician-led prayer should not be initiated without the patient\'s request.'],
  ['"You should talk to your husband about that."', 'This deflects rather than exploring her distress.'],
  ['"Many people stop believing at the end of life."', 'This is a generalization that dismisses her.'],
  ['"God has not abandoned you; everything happens for a reason."', 'Imposing the physician\'s beliefs is inappropriate.']
 ], a:0,
 k:'Spiritual history (FICA: Faith, Importance, Community, Address in care): open, respectful exploration; offer chaplaincy; do not impose beliefs.'
},
{
 id:'et50', s:'Ethics & communication', d:'Ethics',
 q:'A 27-year-old man is declared dead by neurologic criteria after a motorcycle crash. He is still on a ventilator in the ICU. He is a registered organ donor on his driver\'s license. His parents are at the bedside, grieving. The ICU resident, who has cared for him for 3 days and has a good relationship with the family, asks whether she should now raise organ donation with the parents.',
 labs:[['Brain death examination','Completed, confirmed by apnea test'],['Hemodynamics','Stable on low-dose vasopressor']],
 ask:'Which is the most appropriate approach to organ donation?',
 c:[
  ['Donation cannot proceed unless both parents agree', 'His donor registration is legal consent, though families are informed and supported.'],
  ['Tell the parents that donation will make their grief easier', 'This is coercive.'],
  ['The resident should ask the parents for consent now', 'Requests by treating physicians create perceived conflicts of interest; OPO staff do this.'],
  ['Notify the regional organ procurement organization, whose trained staff approach the family', 'Correct. Hospitals must notify the organ procurement organization about all deaths and imminent deaths. Trained OPO coordinators, separated from the treating team to avoid conflicts of interest, discuss donation with families. His registration as a donor is legally valid consent (first-person authorization).'],
  ['Remove the ventilator now because he is dead', 'Support should continue until the OPO evaluates him for donation.'],
  ['Wait until the parents ask about donation', 'Hospitals are required to notify the OPO.'],
  ['Ask the ethics committee to decide', 'This is not needed for a standard donation process.']
 ], a:3,
 k:'Organ donation: hospitals must refer deaths/imminent deaths to the OPO; trained requesters approach families; donor registration = first-person consent; treating team separate from donation request; dead donor rule.'
},
{
 id:'et51', s:'Ethics & communication', d:'Ethics',
 q:'An 88-year-old man with end-stage dementia, multiorgan failure and septic shock has been in the ICU for 3 weeks. He is on high-dose vasopressors, a ventilator and dialysis, and his condition continues to worsen. The team believes CPR would not restore circulation for more than minutes and would cause rib fractures without benefit. His daughter, the surrogate, insists that "everything be done, including CPR," saying she is not ready to let him go. He left no advance directive.',
 labs:[['Norepinephrine + vasopressin','Maximal doses'],['Lactate','9.8 mmol/L'],['SOFA score','18']],
 ask:'Which is the most appropriate next step?',
 c:[
  ['Perform full CPR indefinitely because the surrogate requested it', 'Physicians are not obligated to provide treatment that cannot achieve its goal, but this is decided through a fair process.'],
  ['Transfer the patient to another hospital without consent', 'This is not appropriate.'],
  ['Stop all treatment today without telling the family', 'This is unethical.'],
  ['Write a DNR order without discussing it', 'Unilateral decisions without communication damage trust and usually violate policy.'],
  ['Meet with the daughter to explore her goals and fears, explain the expected outcome clearly, and involve palliative care and the ethics process if disagreement continues', 'Correct. When a surrogate requests treatment the team considers nonbeneficial, the first step is communication: understanding her values and emotions, explaining the prognosis honestly and recommending a plan. Palliative care and a fair institutional process (ethics consultation, second opinion) help resolve conflicts.'],
  ['Perform a "slow code" to satisfy the family', 'Deceptive partial resuscitation is unethical.'],
  ['Ask a court to appoint a different surrogate immediately', 'Courts are a last resort.']
 ], a:4,
 k:'Requests for nonbeneficial ("futile") treatment: communicate, explore goals, recommend clearly, involve palliative care, use institutional process (ethics consultation, second opinion, possible transfer). No "slow codes."'
},
{
 id:'et52', s:'Ethics & communication', d:'Behavioral science',
 q:'A 44-year-old woman comes to a primary care clinic for a visit she booked because of 5 months of right knee pain that is worse on stairs and after standing at work, and which now wakes her when she rolls over at night. She is a school cafeteria manager on her feet 7 hours a day. Her recorded measurements today are a weight of 104 kg, a height of 1.65 m giving a body mass index of 38 kg/m², a blood pressure of 142/90 mm Hg confirmed on repeat, and a hemoglobin A1c of 6.1% drawn last week. Her knee examination shows medial joint line tenderness, crepitus and a small effusion with full strength and no instability, and weight-bearing radiographs show medial compartment joint space narrowing with osteophytes. In the course of the history she volunteers, without being asked, that she has not had a check-up in 4 years because at her last several visits physicians \'lectured\' her about her weight the moment they walked in: one told her she was \'digging her grave with a fork\', another refused to discuss her shoulder pain until she agreed to a diet plan, and a third weighed her in a hallway where others could hear. She says she left those visits feeling humiliated and stopped making appointments, missing her cervical cancer screening and a mammogram in the interval. She says plainly that she came today only for her knee and that she is \'not here to be told to lose weight again\'. She is articulate, has a supportive partner and is willing to discuss her knee.',
 labs:[['Body mass index','38 kg/m²'],['Weight','104 kg'],['Blood pressure','142/90 mm Hg'],['Hemoglobin A1c','6.1%'],['Knee radiographs','medial joint space narrowing, osteophytes'],['Knee examination','joint line tenderness, small effusion'],['Gap in preventive care','4 years'],['Overdue screening','cervical cancer, mammography'],['Prior experience','repeated weight-focused lecturing'],['Stated agenda today','knee pain only']],
 ask:'Which is the best way for the physician to open a discussion about weight?',
 c:[
  ['"If you don\'t lose weight, you will get diabetes."', 'Threats tend to increase resistance.'],
  ['"Your knee pain is just from your weight."', 'This dismisses her complaint.'],
  ['"Have you tried just eating less and exercising more?"', 'This is simplistic and implies blame.'],
  ['"You are obese and need to lose weight."', 'Blunt labels can feel stigmatizing.'],
  ['Refer directly to bariatric surgery without discussion', 'Shared decision-making should come first.'],
  ['Avoid mentioning weight to prevent upsetting her', 'Avoiding the topic misses a health issue she may want help with.'],
  ['"Would it be all right if we talked about your weight and how it might relate to your knee pain and blood pressure?"', 'Correct. Asking permission, using neutral, person-first language and linking weight to the patient\'s own concerns (knee pain) reduces stigma and builds trust. Weight stigma leads patients to avoid care.']
 ], a:6,
 k:'Discussing weight: ask permission, use neutral terms ("weight," "BMI"), person-first language, link to patient goals, avoid blame; weight stigma reduces care-seeking.'
},
{
 id:'et53', s:'Ethics & communication', d:'Ethics',
 q:'A 71-year-old man with metastatic prostate cancer and a life expectancy of a few months lives in a US state where medical aid in dying is legal. He has full decision-making capacity and no depression on evaluation. He asks his physician to give him a lethal injection when his pain becomes "too much." His pain is moderately controlled with oral morphine.',
 labs:[['Pain score','5/10'],['PHQ-9','3'],['Life expectancy estimate','Under 6 months']],
 ask:'Which statement about his request is most accurate?',
 c:[
  ['Aid in dying is available to anyone with chronic pain', 'Eligibility requires terminal illness and capacity.'],
  ['The request means he is depressed and lacks capacity', 'He was evaluated and has capacity.'],
  ['The physician may give a lethal injection because aid in dying is legal in his state', 'Physician administration is euthanasia and is not legal in any US state.'],
  ['The physician must participate if the patient qualifies', 'Physicians may decline for reasons of conscience but should refer or not obstruct.'],
  ['The patient\'s family must consent', 'The decision belongs to the capable patient.'],
  ['The physician may not give a lethal injection; where legal, aid in dying means prescribing medication that the patient takes himself', 'Correct. Euthanasia (physician-administered lethal drug) is illegal everywhere in the US. In states that allow medical aid in dying, a capable, terminally ill adult (usually under 6 months to live) may receive a prescription that he self-administers, after required waiting periods and confirmations. The physician should also optimize palliative care.'],
  ['Increasing morphine to relieve pain is illegal because it may shorten life', 'Relieving pain is permitted under the doctrine of double effect.']
 ], a:5,
 k:'Medical aid in dying (some US states): capable adult, terminal illness (<6 months), self-administered prescription, safeguards. Euthanasia (physician administers) illegal in the US. Double effect permits symptom relief that may hasten death.'
},
{
 id:'et54', s:'Ethics & communication', d:'Ethics',
 q:'A 58-year-old woman with end-stage pancreatic cancer is dying in hospice care. Despite high-dose opioids, nerve blocks and other measures, she has severe pain and terrible agitation, and she is expected to live only days. She previously told her family and team that she did not want to suffer at the end. Her husband agrees. The team considers giving medication to lower her consciousness until death.',
 labs:[['Opioid dose','High, with repeated titration'],['Palliative care team','Agrees symptoms are refractory']],
 ask:'Which statement about palliative sedation is most accurate?',
 c:[
  ['Sedatives must be given at the highest dose immediately', 'Doses are titrated to symptom relief.'],
  ['It is acceptable only if artificial nutrition is continued', 'Nutrition decisions are separate and based on goals of care.'],
  ['It is ethically acceptable for refractory symptoms near death when the intent is to relieve suffering, with consent from the patient or surrogate', 'Correct. Palliative sedation uses sedatives titrated to relieve refractory suffering in the last days of life. The intent (relief, not death), proportionality and consent distinguish it from euthanasia. Under the principle of double effect, a foreseen but unintended hastening of death is acceptable.'],
  ['It is the same as euthanasia and is illegal', 'Intent and proportional titration distinguish it from euthanasia.'],
  ['It should be used for any patient who is anxious about dying', 'It is reserved for refractory symptoms near death.'],
  ['It can be given without discussing it with the family', 'Consent and communication are required.'],
  ['It requires a court order', 'It is a clinical decision with consent.']
 ], a:2,
 k:'Palliative sedation: proportional sedation for refractory symptoms at end of life with consent; justified by double effect (intent to relieve suffering, not to cause death); distinct from euthanasia.'
},
{
 id:'et55', s:'Ethics & communication', d:'Ethics',
 q:'A 79-year-old man with advanced heart failure (ejection fraction 15%) has been hospitalized four times in 6 months despite optimal therapy. He is not a candidate for transplant or a ventricular assist device. He tells his physician he is tired of the hospital and wants to stay home with his wife. His physician believes he is likely to live less than 6 months.',
 labs:[['NYHA class','IV'],['BNP','3,800 pg/mL'],['Sodium','128 mEq/L']],
 ask:'Which statement about hospice care is most accurate for this patient?',
 c:[
  ['He is eligible for hospice if two physicians certify a life expectancy of 6 months or less and he chooses comfort-focused care', 'Correct. Medicare hospice eligibility requires a terminal prognosis of 6 months or less if the disease follows its usual course, certified by the attending and hospice physicians, and the patient electing comfort-focused care. Patients can live longer and be recertified, and can leave hospice at any time.'],
  ['He must have a DNR order to enroll', 'A DNR order is not required for hospice enrollment.'],
  ['He loses hospice if he lives longer than 6 months', 'Patients can be recertified for further periods.'],
  ['He cannot change his mind once enrolled', 'Patients can revoke hospice at any time.'],
  ['Hospice is available only to patients with cancer', 'Heart failure, COPD, dementia and other illnesses qualify.'],
  ['Hospice can be provided only in a facility', 'Most hospice care is given at home.'],
  ['Choosing hospice means all his medications must stop', 'Medications that improve comfort, including heart failure drugs, can continue.']
 ], a:0,
 k:'Hospice: prognosis ≤6 months if disease runs usual course (2 physicians certify), comfort-focused care, any diagnosis, usually at home; DNR not required; can be recertified or revoked.'
},
{
 id:'et56', s:'Ethics & communication', d:'Behavioral science',
 q:'A 19-year-old male college sophomore comes to the student health clinic for a routine visit required before a study-abroad program. He has no complaints, takes no medications and has no chronic illness. In the pre-visit questionnaire he has written that he has had \'a new partner\' in the past 3 months, and he has left the question about partner gender blank. The clinic protocol calls for a sexual history to determine which screening tests are indicated: gonorrhea and chlamydia nucleic acid amplification testing, including extragenital pharyngeal and rectal swabs if those sites are exposed, syphilis and HIV serology, hepatitis B surface antibody status, discussion of HPV vaccination given his age, and consideration of pre-exposure prophylaxis if indicated. During the visit he sits with his arms crossed, answers in short sentences, looks at the floor rather than the clinician, and twice glances at the half-open examination room door, beyond which his roommate is visible in the waiting area reading on a bench. He has not been asked any sexual history questions before by any clinician. The clinician, who has not previously met him, notices that the room door is ajar, that a medical assistant is restocking a cabinet in the corner, and that the intake nurse had asked the questionnaire items aloud in the hallway. The clinician considers how to set up the conversation and what opening question will elicit accurate information without presuming the gender of his partners, his sexual orientation, or the practices involved.',
 labs:[['Age','19 years'],['Questionnaire','new partner in 3 months; gender left blank'],['Prior sexual history taken','never'],['Observed behavior','arms crossed, avoids eye contact'],['Room conditions','door ajar, assistant present'],['Companion','roommate visible in waiting area'],['Chronic illness','none'],['Medications','none'],['Screening to be guided','GC/CT sites, syphilis, HIV, HBV, HPV, PrEP'],['Clinician-patient relationship','first meeting']],
 ask:'Which is the best way for the physician to begin the sexual history?',
 c:[
  ['"You have a girlfriend, right?"', 'This assumes heterosexuality and invites a closed answer.'],
  ['"I ask all my patients these questions because they are important for health. Have you had sex with men, women, or both?"', 'Correct. Normalizing the questions, ensuring privacy and asking open, nonjudgmental, gender-neutral questions about partners, practices, protection, past STIs and pregnancy prevention (the "5 Ps") help patients answer honestly and guide screening.'],
  ['"Since you\'re young, I won\'t ask about sex today."', 'Young adults have high STI risk and need screening.'],
  ['"Fill out this form and I\'ll read it later."', 'Forms can help but do not replace a respectful conversation.'],
  ['"Are you promiscuous?"', 'This is judgmental.'],
  ['"You\'re using condoms every time, aren\'t you?"', 'Leading questions discourage honest answers.'],
  ['"Let\'s bring your roommate in so you feel more comfortable."', 'The history should be taken privately.']
 ], a:1,
 k:'Sexual history: privacy, normalize, open and gender-neutral questions; 5 Ps (Partners, Practices, Protection from STIs, Past STIs, Pregnancy intentions); avoid assumptions.'
},
{
 id:'et57', s:'Ethics & communication', d:'Ethics',
 q:'A hospitalist is reviewing quality reports from home when she realizes that the laptop bag she left in a coffee shop two hours earlier is gone. The laptop is hospital-issued but was not encrypted, and the spreadsheet open on it contained names, dates of birth, medical record numbers and discharge diagnoses for 430 patients admitted over the past year. She called the shop; no one has turned in the bag. She has not told anyone at the hospital yet because she is worried about losing her job, and she points out that there is no evidence anyone has opened the file or misused the information. Her colleague suggests she simply remote-wipe the device and move on, since the laptop may well be sitting in a lost-and-found somewhere.',
 ask:'Which is the most appropriate next step?',
 c:[
  ['Report the loss immediately to the hospital privacy officer so the breach can be investigated and affected patients notified', 'An unencrypted device holding identifiable health information for 430 patients is a reportable breach. Prompt internal reporting lets the institution investigate, attempt remote wipe, notify the affected patients and the regulator within the required time frame, and offer monitoring. Fear of discipline does not relieve the duty to report.'],
  ['File a police report about the theft and consider the matter closed', 'A police report may help recover property but does nothing about the privacy obligations owed to the patients.'],
  ['Report only the subset of patients whose diagnoses were stigmatizing', 'Breach duties attach to identifiable health information generally, not only to sensitive diagnoses.'],
  ['Wait 30 days to see whether the laptop is returned, then report it if it is not', 'Delay consumes the notification window and the time in which patients could protect themselves; return of the device would not prove the data were unread.'],
  ['Notify the 430 patients directly by letter without involving the institution', 'Individual notification is required, but it must be coordinated by the covered entity, which also owes reports to regulators and must investigate scope.'],
  ['Remote-wipe the device and make no report, since no misuse has been documented', 'Lack of documented misuse does not make the exposure non-reportable, and a wipe may never reach a device that is offline.']
 ], a:0,
 k:'Loss of an unencrypted device containing identifiable patient data is a reportable privacy breach: report internally at once so the institution can investigate and notify affected patients and regulators.'
},
{
 id:'et58', s:'Ethics & communication', d:'Ethics',
 q:'Paramedics are called to the home of an 84-year-old man with metastatic prostate cancer who was found unresponsive and pulseless by his daughter. On the refrigerator is a signed, state-approved out-of-hospital do-not-resuscitate order with his physician’s signature, and a portable medical order form listing comfort-focused care only. The daughter, who lives out of state and arrived yesterday, says she was not involved in that decision and shouts at the crew to "do everything." The patient’s wife, who is present, confirms that he completed the forms three months ago with his oncologist and repeatedly said he did not want chest compressions or a breathing machine. The crew has not yet begun resuscitation.',
 ask:'Which is the most appropriate action?',
 c:[
  ['Begin compressions but withhold intubation as a compromise', 'Partial resuscitation against a valid order still violates the patient’s refusal and offers no benefit here.'],
  ['Resuscitate because the order is more than 30 days old', 'These orders do not expire on a set schedule; they stand until revoked.'],
  ['Ask the daughter to sign a form revoking her father’s order', 'Only the patient, while capable, or a legally authorized agent acting on his known wishes may revoke such an order.'],
  ['Transport the patient to the emergency department while performing resuscitation and let the physician there decide', 'Transport with resuscitation imposes exactly the interventions the order declines, and the order is as valid in the field as in hospital.'],
  ['Honor the out-of-hospital order, provide comfort measures, and support the daughter while explaining her father’s documented wishes', 'A valid portable do-not-resuscitate order is a physician order reflecting the patient’s own decision while he had capacity. It remains in force; a family member’s objection does not revoke it. The crew should withhold resuscitation, attend to the family, and arrange grief support and follow-up with the oncologist.'],
  ['Begin full resuscitation because a family member at the scene objects', 'Surrogates cannot override the documented contemporaneous choices of a patient who had capacity when the order was written.']
 ], a:4,
 k:'A valid out-of-hospital DNR/portable medical order is a standing physician order that must be honored; an objecting family member cannot override a capable patient’s documented refusal.'
},
{
 id:'gi54', s:'Gastrointestinal', d:'Histology',
 q:'A 64-year-old woman comes to the clinic because of watery, nonbloody diarrhea for 4 months, 6 to 8 times daily, including at night. She has lost 3 kg (7 lb). She has rheumatoid arthritis and takes naproxen and omeprazole. She also has autoimmune thyroiditis. Stool studies for infection are negative. Colonoscopy shows normal-appearing mucosa. Random biopsies are obtained throughout the colon.',
 labs:[['Stool osmotic gap','40 mOsm/kg (low)'],['Fecal calprotectin','Mildly elevated'],['Tissue transglutaminase IgA','Negative'],['TSH','2.2 µU/mL'],['Biopsy','Thick subepithelial collagen band (>10 µm) with increased intraepithelial lymphocytes and lamina propria inflammation']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Celiac disease', 'Celiac serology is negative and the findings are colonic.'],
  ['Irritable bowel syndrome', 'IBS does not cause nocturnal diarrhea or abnormal biopsies.'],
  ['Pseudomembranous colitis', 'This shows yellow plaques and follows antibiotics.'],
  ['Ulcerative colitis', 'UC causes bloody diarrhea with visible continuous inflammation.'],
  ['Collagenous colitis, a form of microscopic colitis', 'Correct. Microscopic colitis causes chronic watery diarrhea, mainly in middle-aged and older women, with normal-appearing colonoscopy. Biopsies show a thickened subepithelial collagen band (collagenous) or many intraepithelial lymphocytes (lymphocytic). NSAIDs, PPIs and SSRIs are associated, and it is linked to autoimmune disease. Budesonide is effective.'],
  ['Ischemic colitis', 'Ischemic colitis causes acute pain and bleeding.'],
  ['Crohn colitis', 'Crohn disease shows ulcers, skip lesions and granulomas.']
 ], a:4,
 k:'Microscopic colitis (collagenous, lymphocytic): older women, chronic watery diarrhea, normal colonoscopy; diagnosis by biopsy; associated with NSAIDs, PPIs, SSRIs, autoimmune disease; treat with budesonide and stop offending drugs.'
},
{
 id:'gi55', s:'Gastrointestinal', d:'Pathology',
 q:'A 52-year-old man comes to the clinic because of epigastric pain, nausea, swelling of his legs and weight loss for 4 months. He has pitting edema to the knees. Upper endoscopy shows massively enlarged, convoluted gastric folds in the body and fundus, sparing the antrum. Biopsy shows marked foveolar hyperplasia with cystic dilation of glands and loss of parietal and chief cells.',
 labs:[['Albumin','2.1 g/dL'],['Urine protein','Negative'],['Liver enzymes','Normal'],['Gastric pH','6.5 (high)'],['Serum gastrin','Normal'],['TGF-α in gastric mucosa','Increased']],
 ask:'Which best explains his edema?',
 c:[
  ['Nephrotic syndrome', 'Urine protein is negative.'],
  ['Protein loss through the hyperplastic gastric mucosa', 'Correct. Ménétrier disease is a hyperplastic gastropathy driven by excess TGF-α signaling through EGFR, causing giant rugal folds, foveolar hyperplasia, loss of parietal cells (low acid) and protein-losing gastropathy with hypoalbuminemia and edema. It increases gastric cancer risk. Cetuximab (anti-EGFR) may help.'],
  ['Cirrhosis with reduced albumin synthesis', 'Liver tests are normal.'],
  ['Heart failure', 'Nothing suggests heart failure.'],
  ['Lymphatic obstruction from lymphoma', 'Biopsy shows hyperplasia, not lymphoma.'],
  ['Malabsorption from celiac disease', 'The lesion is gastric.'],
  ['Gastrinoma causing hypersecretion', 'Gastrin is normal and acid is low.']
 ], a:1,
 k:'Ménétrier disease: TGF-α/EGFR-driven foveolar hyperplasia, giant rugal folds (body/fundus), ↓parietal cells (hypochlorhydria), protein-losing gastropathy (hypoalbuminemia, edema), ↑gastric cancer risk.'
},
{
 id:'gi56', s:'Gastrointestinal', d:'Anatomy',
 q:'A 74-year-old thin woman comes to the emergency department because of a painful lump in her right groin that appeared 12 hours ago and has steadily worsened. Since the lump appeared she has vomited five times, the last episode bilious, and her abdomen has become progressively distended; she has passed neither stool nor flatus since yesterday morning. She recalls a smaller, painless bulge in the same area that came and went for the past 6 months and that she could previously push back. She has had four vaginal deliveries, has chronic constipation, and has lost 5 kg over the past year. She has hypertension treated with amlodipine and has never had abdominal surgery. Temperature is 37.6 C, pulse is 112/min, respirations is 22/min, and blood pressure is 128/76 mm Hg. She appears uncomfortable. The abdomen is distended and tympanitic with high-pitched tinkling bowel sounds and mild diffuse tenderness without peritoneal signs. In the right groin there is a tender, firm, irreducible 3-cm mass located below the inguinal ligament and lateral to the pubic tubercle, with mild overlying erythema; the mass does not transmit a cough impulse and does not extend into the labium. The left groin is normal and femoral pulses are equal. Upright abdominal radiograph shows multiple dilated loops of small bowel with air-fluid levels and no colonic gas. CT of the abdomen and pelvis confirms a loop of small bowel passing through a narrow defect medial to the femoral vein with proximal dilation, wall thickening and surrounding fat stranding, and she is taken for urgent operative repair.',
 labs:[['Hemoglobin','13.2 g/dL (12-16)'],['Leukocyte count','17,200/mm3 (4,500-11,000)'],['Sodium','132 mEq/L (135-145)'],['Potassium','3.1 mEq/L (3.5-5.0)'],['Chloride','92 mEq/L (98-107)'],['Bicarbonate','31 mEq/L (22-28)'],['Urea nitrogen','32 mg/dL (7-18)'],['Creatinine','1.4 mg/dL (0.6-1.2)'],['Lactate','2.8 mmol/L (0.5-2.2)'],['Albumin','3.1 g/dL (3.5-5.0)']],
 ask:'The hernia passes through a canal bordered medially by which structure?',
 c:[
  ['The deep inguinal ring', 'This is the entry for indirect inguinal hernias.'],
  ['The obturator membrane', 'Obturator hernias pass through the obturator canal.'],
  ['The sartorius muscle', 'Sartorius forms the lateral border of the femoral triangle, not the canal.'],
  ['The inferior epigastric vessels', 'These separate direct from indirect inguinal hernias above the ligament.'],
  ['The femoral artery', 'The femoral vein, not the artery, is the lateral border of the canal.'],
  ['The lacunar ligament', 'Correct. A femoral hernia passes through the femoral canal below the inguinal ligament, bordered anteriorly by the inguinal ligament, posteriorly by the pectineal ligament, medially by the lacunar ligament and laterally by the femoral vein. The narrow, rigid ring makes incarceration and strangulation common, so urgent repair is needed. They are more common in women.'],
  ['The rectus abdominis muscle', 'This borders the inguinal (Hesselbach) triangle.']
 ], a:5,
 k:'Femoral canal: anterior inguinal ligament, posterior pectineal ligament, medial lacunar ligament, lateral femoral vein; contains lymphatics and Cloquet node. Femoral hernias: below and lateral to pubic tubercle, women, high strangulation risk. Femoral sheath order lateral→medial: nerve (outside), artery, vein, lymphatics (NAVeL).'
},
{
 id:'gi57', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 22-year-old woman is found to have mild jaundice during evaluation for nausea after starting an oral contraceptive. She feels otherwise well and has had brief episodes of yellow eyes during illnesses. She has no itching. Examination shows mild scleral icterus and no hepatosplenomegaly. A liver biopsy taken during an earlier, unrelated surgery showed a dark, black-brown liver with pigment in hepatocytes.',
 labs:[['Total bilirubin','4.6 mg/dL'],['Direct bilirubin','3.4 mg/dL'],['ALT','22 U/L'],['Alkaline phosphatase','82 U/L'],['Urinary coproporphyrin I fraction','Over 80% of total'],['Ultrasound','Normal bile ducts']],
 ask:'A defect in which protein explains this condition?',
 c:[
  ['Bile salt export pump', 'BSEP defects cause progressive familial intrahepatic cholestasis with itching and liver damage.'],
  ['ATP7B copper transporter', 'This is Wilson disease.'],
  ['UDP-glucuronosyltransferase', 'Deficiency causes unconjugated hyperbilirubinemia (Gilbert, Crigler-Najjar).'],
  ['Heme oxygenase', 'This enzyme makes biliverdin from heme.'],
  ['Biliverdin reductase', 'This converts biliverdin to bilirubin.'],
  ['Hepatic uptake transporter OATP only', 'OATP defects contribute to Rotor syndrome, which lacks black liver.'],
  ['MRP2, the canalicular transporter that secretes conjugated bilirubin into bile', 'Correct. Dubin-Johnson syndrome is an autosomal recessive defect in MRP2 (ABCC2), causing conjugated hyperbilirubinemia with normal liver enzymes and a black liver from pigment. It is benign but can worsen with pregnancy or oral contraceptives. Rotor syndrome is similar but without black pigment.']
 ], a:6,
 k:'Hereditary hyperbilirubinemias: unconjugated — Gilbert (mild ↓UGT, stress/fasting), Crigler-Najjar I (absent UGT, kernicterus), II (phenobarbital responsive); conjugated — Dubin-Johnson (MRP2, black liver), Rotor (no pigment, milder).'
},
{
 id:'gi58', s:'Gastrointestinal', d:'Pathology',
 q:'A 29-year-old man with ulcerative colitis diagnosed 3 years ago comes to the emergency department because of 10 bloody stools daily, fever and abdominal distension for 3 days. He stopped his mesalamine 2 months ago. His temperature is 39.1°C (102.4°F), pulse is 124/min and blood pressure is 102/64 mm Hg. The abdomen is distended and tender with decreased bowel sounds. Abdominal x-ray shows the transverse colon dilated to 8 cm without free air.',
 labs:[['Hemoglobin','9.4 g/dL'],['Leukocyte count','18,200/mm³'],['Albumin','2.6 g/dL'],['C-reactive protein','188 mg/L'],['Potassium','3.0 mEq/L'],['Stool C difficile toxin','Negative']],
 ask:'Which feature of this disease helps explain why this complication occurs?',
 c:[
  ['Severe inflammation extending into the muscularis propria paralyzes the colonic smooth muscle', 'Correct. Ulcerative colitis is normally limited to mucosa and submucosa, extending continuously from the rectum. In fulminant disease, inflammation reaches the muscular layer, causing loss of motility and toxic megacolon, with risk of perforation. Hypokalemia, opioids and anticholinergics are triggers. Treatment: IV steroids, bowel rest, and surgery if no improvement.'],
  ['Volvulus from a long mesentery', 'Volvulus causes a twisted loop, not inflammatory dilation.'],
  ['Ischemia from embolism to the superior mesenteric artery', 'This causes pain out of proportion to the exam.'],
  ['Pseudo-obstruction from electrolyte loss without inflammation', 'Ogilvie syndrome is noninflammatory; here inflammation is severe.'],
  ['Transmural granulomatous inflammation with fistulas', 'This is typical of Crohn disease.'],
  ['Skip lesions that obstruct the bowel', 'UC is continuous without skip lesions.'],
  ['Loss of ganglion cells from birth', 'This describes Hirschsprung disease.']
 ], a:0,
 k:'Ulcerative colitis: continuous from rectum, mucosa/submucosa, crypt abscesses, pseudopolyps, lead-pipe colon; complications: toxic megacolon (inflammation into muscularis), colorectal cancer, primary sclerosing cholangitis (p-ANCA).'
},
{
 id:'gi59', s:'Gastrointestinal', d:'Microbiology',
 q:'A 24-year-old man comes to the clinic because of fever, headache, abdominal pain and constipation for 10 days. Three weeks ago he returned from visiting family in South Asia, where he ate street food. His temperature is 39.8°C (103.6°F) with a pulse of 74/min. There are faint pink macules on his abdomen. The spleen is palpable. Blood cultures grow a motile gram-negative rod that does not ferment lactose and produces hydrogen sulfide.',
 labs:[['Leukocyte count','3,400/mm³'],['ALT','98 U/L'],['Platelet count','124,000/mm³']],
 ask:'Which feature of this organism best explains how it spreads through the body?',
 c:[
  ['It attaches and effaces colonic cells without invasion', 'This describes enteropathogenic and enterohemorrhagic E coli.'],
  ['It is transmitted mainly by animals such as chickens', 'Nontyphoidal Salmonella has animal reservoirs; S Typhi infects only humans.'],
  ['It is an obligate intracellular parasite of red cells', 'This describes malaria or Babesia.'],
  ['It survives within macrophages and travels through lymphatics and blood to the liver, spleen and bone marrow', 'Correct. Salmonella enterica serotype Typhi invades through M cells of Peyer patches, survives inside macrophages, and spreads to the reticuloendothelial system, causing typhoid fever: fever with relative bradycardia, rose spots, abdominal pain, constipation or diarrhea, hepatosplenomegaly. It has a Vi capsule; humans are the only reservoir, and the gallbladder can harbor chronic carriage.'],
  ['It spreads cell to cell using actin tails', 'This describes Shigella and Listeria.'],
  ['It secretes a toxin that raises cAMP without invading', 'This describes cholera.'],
  ['It forms spores that germinate in the colon', 'This describes C difficile.']
 ], a:3,
 k:'Typhoid (S Typhi): human reservoir, Vi capsule, intracellular survival in macrophages; fever, relative bradycardia, rose spots, constipation, hepatosplenomegaly, leukopenia; complications: intestinal perforation, chronic gallbladder carriage. Treat with ceftriaxone or azithromycin.'
},
{
 id:'gi60', s:'Gastrointestinal', d:'Physiology',
 q:'A 26-year-old man comes to the clinic because of bloating, crampy abdominal pain, flatulence and loose stools 30 minutes to 2 hours after drinking milk or eating ice cream. Symptoms resolve when he avoids dairy. His parents emigrated from East Asia. He has no weight loss or blood in the stool. A test is performed after he drinks 50 g of lactose.',
 ex:[{t:'line',title:'Breath hydrogen after lactose load',x:{label:'Minutes after lactose',min:0,max:180,step:30},y:{label:'Breath H2 (ppm above baseline)',min:0,max:80,step:20},series:[{name:'Patient',pts:[[0,0],[30,4],[60,18],[90,42],[120,64],[150,58],[180,50]],dots:true},{name:'Normal',pts:[[0,0],[30,2],[60,3],[90,4],[120,5],[150,4],[180,3]],dash:true}],marks:[{x:120,y:20,label:'Positive threshold ≥20 ppm'}]}],
 labs:[['Stool pH','5.2 (acidic)'],['Stool osmotic gap','Over 125 mOsm/kg'],['Tissue transglutaminase IgA','Negative']],
 ask:'What is the source of the hydrogen in his breath?',
 c:[
  ['Lactase producing hydrogen as it breaks down lactose', 'Lactase hydrolyzes lactose to glucose and galactose without releasing hydrogen.'],
  ['Gastric acid reacting with lactose', 'This does not produce hydrogen.'],
  ['Colonic bacteria fermenting undigested lactose', 'Correct. Lactase deficiency (most often adult-onset primary hypolactasia, common in people of Asian, African and Native American descent) leaves lactose undigested. Colonic bacteria ferment it to hydrogen, short-chain fatty acids and gas, causing a rise in breath hydrogen, acidic stool and osmotic diarrhea with a high osmotic gap.'],
  ['Liver metabolism of galactose', 'Galactose metabolism does not produce breath hydrogen.'],
  ['Human intestinal cells metabolizing glucose', 'Human cells do not produce hydrogen gas.'],
  ['Pancreatic enzyme breakdown of lactose', 'Pancreatic enzymes do not digest lactose.'],
  ['Small intestinal yeast overgrowth', 'Bacteria, not yeast, are the main hydrogen producers.']
 ], a:2,
 k:'Lactose intolerance: ↓brush border lactase → osmotic diarrhea (↑osmotic gap, acidic stool), bloating; hydrogen breath test positive (colonic fermentation); biopsy normal in primary form; secondary after mucosal injury (viral gastroenteritis, celiac).'
},
{
 id:'gi61', s:'Gastrointestinal', d:'Pathology',
 q:'A 24-year-old woman comes to the clinic because of crampy right lower abdominal pain, diarrhea without blood, and weight loss for 8 months. Recently she noticed air bubbles and stool in her urine. She smokes. She has a tender fullness in the right lower quadrant and perianal skin tags with a draining opening near the anus. Colonoscopy shows deep linear ulcers in the terminal ileum separated by normal-appearing mucosa, giving a cobblestone appearance; the rectum is normal. CT shows thickened terminal ileum with a fistula to the bladder.',
 labs:[['Hemoglobin','10.6 g/dL'],['Albumin','3.0 g/dL'],['C-reactive protein','46 mg/L'],['Vitamin B12','160 pg/mL (low)'],['Urinalysis','Mixed enteric bacteria'],['ASCA antibody','Positive']],
 ask:'Which histologic feature best explains her fistulas?',
 c:[
  ['Pseudomembranes of fibrin and neutrophils', 'This is C difficile colitis.'],
  ['Inflammation limited to the mucosa and submucosa', 'This describes ulcerative colitis, which rarely causes fistulas.'],
  ['Transmural inflammation that extends through the full thickness of the bowel wall, often with noncaseating granulomas', 'Correct. Crohn disease can involve any part of the GI tract (most often terminal ileum), with skip lesions, cobblestoning, transmural inflammation (fistulas, strictures, abscesses) and noncaseating granulomas. Smoking worsens Crohn disease. Ileal disease causes B12 deficiency and bile acid malabsorption.'],
  ['Thick subepithelial collagen band', 'This is collagenous colitis.'],
  ['Villous atrophy with intraepithelial lymphocytes', 'This is celiac disease.'],
  ['Crypt abscesses with continuous rectal involvement', 'These are typical of ulcerative colitis.'],
  ['Foamy macrophages with PAS-positive granules', 'This is Whipple disease.']
 ], a:2,
 k:'Crohn disease: mouth to anus (terminal ileum), skip lesions, transmural inflammation (fistulas, strictures), noncaseating granulomas, cobblestone, creeping fat; Th1/Th17; smoking worsens; B12 deficiency, gallstones, oxalate stones; ASCA positive.'
},
{
 id:'gi62', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 68-year-old postmenopausal woman with severe bilateral knee and hip osteoarthritis takes naproxen 500 mg twice daily, which is the only agent that allows her to walk and which she has needed continuously for 3 years; acetaminophen, topical agents, physical therapy and intra-articular injections have all been inadequate, and she is not a surgical candidate because of severe chronic obstructive pulmonary disease. Four years ago she was admitted with hematemesis and was found to have a bleeding gastric ulcer requiring endoscopic clipping and transfusion of 3 units; Helicobacter pylori testing was negative then and again recently. She is therefore at high risk of recurrent nonsteroidal anti-inflammatory drug-induced ulceration. Her physician discusses co-therapy and proposes a synthetic analogue of prostaglandin E1, taken four times daily with meals and at bedtime, which replaces the mucosal prostaglandins suppressed by cyclooxygenase inhibition: it binds the EP3 receptor on parietal cells to reduce acid secretion and, more importantly, stimulates mucus and bicarbonate secretion and mucosal blood flow, restoring the protective barrier. She is counseled that diarrhea and abdominal cramping occur in up to a third of users and may limit tolerance, and that the drug has been shown in randomized trials to reduce endoscopic and clinical ulcer complications in this setting. Her 24-year-old granddaughter, who is 11 weeks pregnant and has troublesome heartburn, is present at the visit and asks whether she might take the same medication, mentioning that she has seen it prescribed for \'stomach protection\' and wonders whether it would be safer than the omeprazole her obstetrician suggested.',
 labs:[['Current NSAID','naproxen 500 mg twice daily'],['Prior ulcer complication','bleeding gastric ulcer, 3 units transfused'],['H. pylori testing','negative, twice'],['Menopausal status','postmenopausal'],['Hemoglobin','12.8 g/dL'],['Drug class proposed','prostaglandin E1 analogue'],['Dosing','four times daily with food'],['Common adverse effect','diarrhea and cramping'],['Granddaughter','11 weeks pregnant, asking about same drug'],['Granddaughter\'s current option','omeprazole suggested by obstetrician']],
 ask:'Which best describes this drug\'s protective mechanism and its main contraindication?',
 c:[
  ['It eradicates H pylori; it is contraindicated in penicillin allergy', 'This describes antibiotics used in triple therapy.'],
  ['It blocks H2 receptors; it is contraindicated in elderly patients', 'This describes H2 blockers.'],
  ['It blocks the proton pump; it is contraindicated in kidney disease', 'This describes PPIs.'],
  ['It coats the ulcer base; it is contraindicated with low phosphate', 'This describes sucralfate, which needs acid to work.'],
  ['It neutralizes acid; it is contraindicated with kidney failure', 'This describes antacids.'],
  ['It inhibits COX-1; it is contraindicated with asthma', 'NSAIDs inhibit COX.'],
  ['It increases gastric mucus and bicarbonate secretion and decreases acid; it is contraindicated in pregnancy because it causes uterine contractions', 'Correct. Misoprostol, a PGE1 analog, replaces the prostaglandins that NSAIDs block, increasing mucus and bicarbonate, improving mucosal blood flow and reducing acid. It causes diarrhea and can induce abortion (used with mifepristone for medical abortion and for cervical ripening).']
 ], a:6,
 k:'Misoprostol (PGE1 analog): ↑mucus and HCO3⁻, ↓acid; prevents NSAID ulcers; adverse effects: diarrhea; abortifacient (contraindicated in pregnancy); also cervical ripening, medical abortion, postpartum hemorrhage.'
},
{
 id:'gi63', s:'Gastrointestinal', d:'Histology',
 q:'A 5-year-old boy is brought to the clinic by his mother, who noticed a small red cherry-like mass protruding from his anus after a bowel movement 3 days ago; it retracted spontaneously after a few minutes. She has also seen streaks of bright red blood on the outside of formed stools and on the toilet paper about twice a week for the past 2 months. He has no abdominal pain, no change in stool caliber, no diarrhea, no weight loss and no fever. His appetite and growth are normal and he has met all developmental milestones. He takes no medications. There is no family history of colorectal cancer, polyposis syndromes, inflammatory bowel disease or early gastrointestinal malignancy; both grandparents had screening colonoscopies in their sixties that were normal. Temperature is 36.9 C, pulse is 92/min and blood pressure is 96/58 mm Hg. He is at the 55th percentile for height and the 60th percentile for weight. The abdomen is soft and non-tender with no mass or organomegaly, and there are no mucocutaneous pigmented macules on the lips, buccal mucosa, palms or soles. Perianal inspection shows no fissure, fistula, skin tag or hemorrhoid. Colonoscopy to the cecum shows a single 1.5-cm smooth, bright red, pedunculated polyp on a long stalk in the rectum 7 cm from the anal verge, with normal intervening mucosa and no other lesions in the colon or terminal ileum; the polyp is removed by snare. Histology shows cystically dilated mucus-filled glands in an abundant edematous, inflamed lamina propria, with intact non-dysplastic epithelium and no arborizing smooth muscle core.',
 labs:[['Hemoglobin','11.9 g/dL (11.5-15.5)'],['Mean corpuscular volume','78 fL (77-95)'],['Ferritin','14 ng/mL (10-60)'],['Platelet count','338,000/mm3 (150,000-450,000)'],['Albumin','4.2 g/dL (3.5-5.0)'],['C-reactive protein','0.3 mg/dL (<0.5)'],['Erythrocyte sedimentation rate','8 mm/h (0-15)'],['Fecal occult blood','Positive'],['Fecal calprotectin','38 mcg/g (<50)'],['INR','1.0 (0.9-1.1)']],
 ask:'Which is the most likely diagnosis and implication?',
 c:[
  ['Inflammatory pseudopolyp from ulcerative colitis', 'He has no colitis.'],
  ['Tubular adenoma, a precursor of colon cancer', 'Adenomas show dysplastic epithelium.'],
  ['Familial adenomatous polyposis', 'FAP causes hundreds of adenomas.'],
  ['Hyperplastic polyp', 'Hyperplastic polyps are small, serrated and seen in adults.'],
  ['Solitary juvenile polyp, a hamartoma with no increased cancer risk when single', 'Correct. Juvenile polyps are the most common polyps in children, usually in the rectum, causing painless bleeding or prolapse. They are hamartomas with cystic glands. A single polyp needs no surveillance, but juvenile polyposis syndrome (multiple polyps, SMAD4 or BMPR1A) increases colorectal cancer risk.'],
  ['Rectal prolapse from cystic fibrosis', 'Biopsy shows a polyp, not prolapsed mucosa.'],
  ['Peutz-Jeghers polyp with mucocutaneous pigmentation', 'Peutz-Jeghers polyps have arborizing smooth muscle and are associated with lip freckles.']
 ], a:4,
 k:'Juvenile polyp: children, rectum, hamartoma with cystic mucus-filled glands; solitary = no cancer risk; juvenile polyposis syndrome (SMAD4, BMPR1A) = ↑cancer risk. Peutz-Jeghers: STK11, hamartomas with smooth muscle, lip pigmentation.'
},
{
 id:'gi64', s:'Gastrointestinal', d:'Pathology',
 q:'A 67-year-old man comes to the emergency department with 3 days of steadily worsening left lower quadrant abdominal pain, fever and constipation. The pain began as a vague ache and is now constant and sharp, worse with movement and coughing, and he has passed no stool for 3 days and little flatus for 1 day; he has had two episodes of vomiting today. He describes a long-standing diet almost devoid of fruit, vegetables and whole grains, consisting largely of white bread, processed meat and cheese, and he has had chronic constipation with hard pellet-like stools requiring straining for years. He has had two previous milder episodes of left-sided abdominal pain over the past 3 years, each resolving with oral antibiotics, and a colonoscopy 4 years ago reported \'numerous diverticula in the sigmoid colon\' with no polyps or masses. On examination his temperature is 38.6°C (101.5°F), heart rate 108/min and blood pressure 134/82 mm Hg. The abdomen is distended with left lower quadrant tenderness, voluntary guarding and rebound, and a tender, ill-defined, fixed mass approximately 4 cm across is palpable in the left iliac fossa; bowel sounds are hypoactive, and rectal examination reveals tenderness anteriorly on the left with no gross blood. There is no pneumaturia, fecaluria or air in the urine on urinalysis. Contrast-enhanced CT of the abdomen and pelvis shows marked sigmoid wall thickening over a 12 cm segment, numerous small saccular outpouchings along the mesenteric border of the sigmoid, extensive pericolic fat stranding, several locules of extraluminal gas, and a 3 cm rim-enhancing pericolic fluid collection; the proximal colon is normal and there is no free intraperitoneal air.',
 labs:[['Temperature','38.6°C'],['WBC','17,200/µL with left shift'],['C-reactive protein','168 mg/L'],['Lactate','1.6 mmol/L'],['Urinalysis','no air or feculent material'],['CT','sigmoid wall thickening with multiple outpouchings'],['Pericolic collection','3 cm, rim-enhancing'],['Extraluminal gas','several small locules'],['Free intraperitoneal air','absent'],['Prior colonoscopy','numerous sigmoid diverticula']],
 ask:'The outpouchings most likely form by which mechanism?',
 c:[
  ['Transmural granulomatous inflammation', 'This describes Crohn disease.'],
  ['Herniation of all layers of the bowel wall', 'That would be a true diverticulum, like a Meckel diverticulum.'],
  ['Failure of vitelline duct obliteration', 'This causes Meckel diverticulum.'],
  ['High intraluminal pressure pushes mucosa and submucosa through weak points where vasa recta penetrate the muscular wall', 'Correct. Diverticula of the colon are false (pulsion) diverticula containing only mucosa and submucosa, forming where vasa recta enter the muscularis, mainly in the sigmoid. Low-fiber diets raise intraluminal pressure. Inflammation (diverticulitis) causes LLQ pain and fever and can lead to abscess, perforation, fistula or stricture. Painless diverticular bleeding comes from the vasa recta.'],
  ['Traction from inflamed lymph nodes', 'Traction diverticula occur in the esophagus.'],
  ['Ischemic necrosis of the colonic wall', 'Ischemia causes colitis, not outpouchings.'],
  ['Loss of ganglion cells', 'This causes Hirschsprung disease.']
 ], a:3,
 k:'Colonic diverticulosis: false (pulsion) diverticula at vasa recta entry sites, sigmoid, low fiber; complications: painless bleeding (vasa recta), diverticulitis (LLQ pain, fever), abscess, perforation, colovesical fistula (pneumaturia), stricture.'
},
{
 id:'gp56', s:'General principles', d:'Histology',
 q:'A 38-year-old woman has a cervical biopsy after an abnormal Pap test. A second sample, from a 61-year-old man, is a lymph node containing metastatic tumor from an unknown primary. A pathology resident compares the two specimens.',
 ex:[{t:'table',title:'Biopsy findings',head:['Feature','Cervical biopsy','Lymph node tumor'],rows:[['Architecture','Disordered maturation in the lower two-thirds of the epithelium; basement membrane intact','Sheets of cells with no recognizable tissue pattern'],['Nuclei','Enlarged, hyperchromatic','Marked pleomorphism, bizarre giant nuclei'],['Mitoses','Above the basal layer','Many, including abnormal (tripolar) forms'],['Differentiation','Partial squamous maturation at surface','None identifiable']]}],
 ask:'Which best describes the two specimens?',
 c:[
  ['The cervical lesion is invasive carcinoma', 'The basement membrane is intact.'],
  ['The cervical lesion is dysplasia (potentially reversible, not invasive); the lymph node tumor is anaplastic (undifferentiated)', 'Correct. Dysplasia is disordered growth with atypia and loss of maturation, without invasion; high-grade dysplasia involving the full thickness is carcinoma in situ. Anaplasia is complete lack of differentiation, marked by pleomorphism, giant cells and abnormal mitoses, a hallmark of malignancy.'],
  ['Both specimens show metaplasia', 'Metaplasia is replacement of one mature cell type by another.'],
  ['The cervical lesion is hyperplasia', 'Hyperplasia is increased cell number without atypia.'],
  ['The lymph node tumor is well differentiated', 'It has no recognizable differentiation.'],
  ['Both specimens show irreversible dysplasia', 'Low-grade dysplasia often regresses.'],
  ['The lymph node shows hypertrophy', 'Hypertrophy is increased cell size without atypia.']
 ], a:1,
 k:'Hyperplasia (↑number) → metaplasia (cell type swap) → dysplasia (atypia, loss of maturation, reversible; full thickness = carcinoma in situ) → invasion (through basement membrane). Anaplasia: no differentiation, pleomorphism, abnormal mitoses.'
},
{
 id:'gp61', s:'General principles', d:'Microbiology',
 q:'A microbiology laboratory studies a hospital outbreak of Klebsiella pneumoniae that resists carbapenems. Isolates from three patients on different wards carry the same carbapenemase gene. In one isolate the gene sits on a plasmid; in another it is on the chromosome; in a third it is on a different plasmid. Sequencing shows that in every case the gene is flanked by identical inverted repeat sequences and lies next to a gene encoding an enzyme that cuts and rejoins DNA. When the gene is moved into a laboratory strain lacking recA, it can still jump from a plasmid to the chromosome.',
 ask:'Which process best explains how the resistance gene moves between DNA molecules within a cell?',
 c:[
  ['Point mutation in a penicillin-binding protein', 'A point mutation would not create an identical gene flanked by inverted repeats in different locations.'],
  ['Homologous recombination between the plasmid and the chromosome', 'Homologous recombination needs RecA and sequence similarity; the gene moved in a recA-negative strain.'],
  ['Generalized transduction by a bacteriophage', 'Transduction carries DNA between cells inside a phage head.'],
  ['Transformation by uptake of free DNA', 'Transformation moves DNA between cells, not between DNA molecules within one cell.'],
  ['Conjugation through a sex pilus', 'Conjugation transfers plasmids between cells, but it does not explain jumping into the chromosome.'],
  ['Transposition by a mobile element that encodes its own transposase', 'Correct. Transposons are DNA segments flanked by inverted repeats that carry a transposase; they jump between plasmid and chromosome without needing homology or RecA. They spread resistance genes (for example, vanA, carbapenemases) and can then be passed to other bacteria on plasmids.']
 ], a:5,
 k:'Transposition: transposon (inverted repeats + transposase) jumps between plasmid and chromosome, no homology or RecA needed. Transfer between cells: conjugation (pilus, plasmid), transduction (phage), transformation (naked DNA).'
},
{
 id:'gp62', s:'General principles', d:'Pharmacology',
 q:'Researchers study the renal excretion of two drugs in healthy volunteers. Drug A is a weak acid with a pKa of 3.5 that is filtered and secreted into the tubule. Drug B is a weak base with a pKa of 9.5. Each volunteer receives a test dose of one drug on two occasions: once after taking ammonium chloride to acidify the urine (urine pH 5.0) and once after IV sodium bicarbonate to alkalinize the urine (urine pH 8.0). Urine flow is kept equal on both days. Only the uncharged (nonionized) form of each drug can diffuse back across the tubular epithelium into the blood.',
 ex:[{t:'table',title:'Fraction of dose excreted unchanged in urine over 24 hours',head:['Drug','Urine pH 5.0','Urine pH 8.0'],rows:[['Drug A (weak acid, pKa 3.5)','18%','61%'],['Drug B (weak base, pKa 9.5)','58%','14%']]}],
 ask:'Which statement best explains these results?',
 c:[
  ['Alkaline urine ionizes the weak acid so it is trapped in the tubule and excreted, while acidic urine ionizes the weak base; this is why bicarbonate is given to speed elimination of weak acids such as salicylates and phenobarbital', 'Correct. By the Henderson-Hasselbalch relationship, a weak acid is mostly ionized when pH is above its pKa and a weak base when pH is below its pKa. Ionized drug cannot cross membranes easily, so it is trapped in the tubular fluid and excreted ("ion trapping"). Urine alkalinization with bicarbonate increases excretion of weak acids (salicylate, phenobarbital, methotrexate). Acidifying urine for weak bases (amphetamines) is no longer recommended because it can worsen rhabdomyolysis-related kidney injury.'],
  ['Acidic urine increases secretion of weak acids by organic anion transporters', 'Excretion of drug A fell in acidic urine.'],
  ['The nonionized form is trapped in the tubule because it cannot cross lipid membranes', 'The nonionized form crosses membranes readily; the ionized form is trapped.'],
  ['Alkaline urine makes the weak acid uncharged, so more is filtered at the glomerulus', 'Filtration does not depend on charge in this way; ionization reduces back-diffusion.'],
  ['Urine pH changes the drugs\' pKa values', 'pKa is a fixed property of each drug.'],
  ['Weak bases are best eliminated by alkalinizing the urine', 'Alkaline urine leaves weak bases nonionized, so they are reabsorbed.'],
  ['Urine pH changes protein binding of both drugs in plasma', 'The effect is explained by trapping in the tubule, not plasma binding.']
 ], a:0,
 k:'Ion trapping: weak acid ionized when pH > pKa, weak base when pH < pKa; ionized drug is trapped in urine. Alkalinize urine (bicarbonate) for weak acids: salicylates, phenobarbital, methotrexate.'
},
{
 id:'gp63', s:'General principles', d:'Pathology',
 q:'A 74-year-old man has sudden pain in the back of his right ankle while stepping off a curb. He heard a pop and now cannot rise onto his toes. Ten days ago he started an oral antibiotic for a complicated urinary tract infection. He also takes prednisone for polymyalgia rheumatica and has chronic kidney disease. Squeezing the right calf does not cause plantar flexion. Ultrasound shows a full-thickness tear of the Achilles tendon. The antibiotic inhibits bacterial topoisomerase II and IV.',
 labs:[['Creatinine','1.9 mg/dL'],['Glucose','128 mg/dL'],['Creatine kinase','140 U/L'],['QTc','470 ms']],
 ask:'Which drug class most likely contributed, and which factors in his history increase the risk?',
 c:[
  ['A macrolide, with QT prolongation as the main risk', 'Macrolides prolong QT but do not cause tendon rupture and act on the 50S subunit.'],
  ['Nitrofurantoin, with kidney disease raising the risk', 'Nitrofurantoin causes pulmonary and neuropathic toxicity and is avoided in renal failure, but does not rupture tendons.'],
  ['An aminoglycoside, with kidney disease raising the risk', 'Aminoglycosides cause nephrotoxicity and ototoxicity and act on the 30S subunit.'],
  ['A fluoroquinolone, with older age, corticosteroid use and kidney disease increasing the risk of tendon rupture', 'Correct. Fluoroquinolones (ciprofloxacin, levofloxacin) inhibit DNA gyrase (topo II) and topo IV. Adverse effects: tendinopathy and rupture (risk higher over age 60, with steroids, renal failure, transplant), QT prolongation, cartilage damage in children, aortic aneurysm, dysglycemia and CNS effects. Absorption falls with divalent cations.'],
  ['Trimethoprim-sulfamethoxazole, with older age raising the risk', 'TMP-SMX causes hyperkalemia, rash and marrow suppression, not tendon rupture.'],
  ['A beta-lactam, with steroid use raising the risk', 'Beta-lactams inhibit cell wall synthesis and do not cause tendon rupture.']
 ], a:3,
 k:'Fluoroquinolones: DNA gyrase/topo IV inhibitors. Toxicity: tendinitis/rupture (age >60, steroids, CKD), QT prolongation, cartilage damage (avoid in children/pregnancy), aortic aneurysm, dysglycemia.'
},
{
 id:'gp64', s:'General principles', d:'Pharmacology',
 q:'A company develops a new oral drug for heart failure. After animal testing, the drug is given to 40 healthy adult volunteers to learn its half-life and tolerability at rising doses. Next, 250 patients with heart failure receive the drug to find an effective dose and watch for side effects. Then 4,200 patients are randomized to the drug or to standard therapy, and the primary outcome is death or hospitalization. The drug is approved. Two years after it reaches the market, reports describe a rare severe skin reaction that occurred in about 1 in 20,000 users.',
 ask:'At which stage of drug development was this rare adverse effect most likely to be detected?',
 c:[
  ['Phase I trial in healthy volunteers', 'Phase I is small and focuses on safety, dosing and pharmacokinetics.'],
  ['Preclinical animal studies', 'Animal studies may miss human-specific immune skin reactions.'],
  ['Phase IV postmarketing surveillance in the general population', 'Correct. Phase IV follows the approved drug in large, diverse populations and finds rare or long-term adverse effects that earlier trials were too small to detect. Phase I tests safety and pharmacokinetics in a small group of healthy volunteers, phase II tests efficacy and dosing in a few hundred patients, and phase III compares the drug with standard care in a large randomized trial before approval.'],
  ['Phase 0 microdosing study', 'Phase 0 uses tiny doses in a few people to study pharmacokinetics.'],
  ['Phase II trial in patients with the disease', 'Phase II enrolls hundreds of patients and would rarely see a 1 in 20,000 event.'],
  ['Phase III randomized controlled trial', 'Even 4,200 patients make a 1 in 20,000 event unlikely to appear.']
 ], a:2,
 k:'Trial phases: I = healthy volunteers, safety/PK; II = small patient group, efficacy/dosing; III = large RCT vs standard care; IV = postmarketing surveillance for rare or long-term adverse effects.'
},
{
 id:'gp65', s:'General principles', d:'Behavioral science',
 q:'A 2-year-old girl is brought for a well-child visit. Her parents are concerned because she seems less advanced than a cousin of the same age. She walks well, runs, and kicks a ball. She stacks 6 blocks. She uses about 50 words and has started putting two words together, such as "more milk". She plays next to other children but not with them. She follows two-step commands. Growth is normal along the 40th percentile. Hearing screen is normal.',
 ask:'Which statement best describes her development?',
 c:[
  ['She should be speaking in full sentences of 4 or more words', 'Three-word sentences are expected at about 3 years.'],
  ['Her motor, language and social skills are appropriate for her age, and routine follow-up is enough', 'Correct. At 24 months: runs, kicks a ball, climbs stairs, stacks about 6 blocks; about 50 words and two-word phrases, follows two-step commands; parallel play. Language that is 50% understandable to strangers is expected at age 2. A child who has no single words by 16 months or no two-word phrases by 24 months needs evaluation.'],
  ['Parallel play is a sign of autism spectrum disorder', 'Parallel play is normal at 2; cooperative play develops around 3–4 years.'],
  ['She has a gross motor delay', 'Running and kicking a ball are on track.'],
  ['She needs a formal hearing evaluation by audiology', 'The hearing screen is normal and her speech is on track.'],
  ['She has a language delay and needs referral to speech therapy', 'Fifty words and two-word phrases are typical at 2 years.']
 ], a:1,
 k:'Age 2 milestones: runs, kicks ball, stacks 6 blocks, 2-word phrases (~50 words), 2-step commands, parallel play. Age 3: tricycle, copies circle, 3-word sentences, cooperative play begins.'
},
{
 id:'gp66', s:'General principles', d:'Microbiology',
 q:'A 10-month-old boy who has not been vaccinated is brought to the emergency department with fever, irritability and a bulging fontanelle. Lumbar puncture shows cloudy fluid with many neutrophils. Gram stain shows small gram-negative coccobacilli. The organism grows on chocolate agar but not on blood agar unless placed near Staphylococcus aureus. Researchers note that the vaccine for this organism links its polysaccharide capsule (polyribosylribitol phosphate) to a protein such as tetanus toxoid.',
 labs:[['CSF white cells','2,800/μL (90% neutrophils)'],['CSF glucose','18 mg/dL'],['CSF protein','220 mg/dL'],['Serum glucose','90 mg/dL']],
 ask:'Why does linking the capsule to a protein make the vaccine effective in infants?',
 c:[
  ['The protein makes the vaccine a live attenuated vaccine', 'Conjugate vaccines are inactivated subunit vaccines.'],
  ['The protein increases IgM production by marginal zone B cells', 'T-independent responses already produce IgM; the benefit of conjugation is T-cell help for IgG and memory.'],
  ['The protein neutralizes an exotoxin made by the organism', 'H influenzae type b disease is due to its capsule, not an exotoxin; the carrier protein is unrelated to Hib toxins.'],
  ['The protein causes the polysaccharide to be presented on MHC class I', 'MHC I presents intracellular peptides to CD8 T cells, not polysaccharides.'],
  ['The protein recruits helper T cells, which drive class switching, affinity maturation and memory against the polysaccharide', 'Correct. Pure polysaccharides are T-independent antigens: they cause weak IgM responses with little memory and work poorly before age 2. Conjugating them to a protein lets B cells present peptides on MHC II to CD4 T cells, which give CD40L and cytokine help for IgG class switching and memory. This is used for Hib, pneumococcal and meningococcal vaccines.'],
  ['The protein activates complement directly to kill the bacteria', 'Toxoid carriers do not act as complement activators.']
 ], a:4,
 k:'Polysaccharide capsules are T-independent antigens (weak in children <2). Conjugation to protein recruits CD4 T cell help (MHC II, CD40L) for IgG switching and memory: Hib, PCV, MenACWY. Capsule (PRP) is the main Hib virulence factor.'
},
{
 id:'gp67', s:'General principles', d:'Pharmacology',
 q:'A 35-year-old man has a painful, red, swollen area on his forearm with a pustule after a scrape. Culture grows gram-positive cocci in clusters that are catalase positive and coagulase positive. Penicillin G is ineffective, but the organism is killed by dicloxacillin. A laboratory adds a substance that inactivates penicillin G in the culture; when clavulanate is added, penicillin G activity returns. The organism is not killed when the cell wall target is altered in a separate laboratory strain.',
 ask:'Which mechanism explains why penicillin G failed but dicloxacillin worked?',
 c:[
  ['The organism has a ribosomal methylase', 'Ribosomal methylation causes macrolide and clindamycin resistance.'],
  ['The organism has D-Ala-D-Lac instead of D-Ala-D-Ala', 'This explains vancomycin resistance.'],
  ['The organism has an altered penicillin-binding protein (PBP2a)', 'That is MRSA, which would also resist dicloxacillin and would not be rescued by clavulanate.'],
  ['The organism has lost porin channels', 'Porin loss affects gram-negative bacteria, which have an outer membrane.'],
  ['The organism uses an efflux pump to remove penicillin G', 'Efflux pumps mainly explain tetracycline and macrolide resistance; clavulanate would not restore activity.'],
  ['The organism makes a beta-lactamase that hydrolyzes penicillin G, while dicloxacillin has a bulky side chain that blocks access to the beta-lactam ring', 'Correct. Penicillins bind penicillin-binding proteins (transpeptidases) and block peptidoglycan cross-linking. Penicillinase cleaves the beta-lactam ring. Penicillinase-resistant drugs (dicloxacillin, nafcillin, oxacillin) have bulky R groups. MRSA resists them by an altered PBP (PBP2a from mecA). Clavulanate, sulbactam and tazobactam inhibit beta-lactamase.']
 ], a:5,
 k:'Penicillins block PBP transpeptidases. Beta-lactamase resistance: bulky penicillinase-resistant drugs (dicloxacillin, nafcillin) or add clavulanate/sulbactam/tazobactam. MRSA = PBP2a (mecA) → vancomycin.'
},
{
 id:'hm45', s:'Heme & onc', d:'Physiology',
 q:'In a physiology laboratory, students measure oxygen saturation of two purified proteins at different oxygen partial pressures. Protein A is a single polypeptide chain with one heme group, isolated from skeletal muscle. Protein B has four subunits, each with a heme group, isolated from red blood cells. The resulting curves are shown. At a PO2 of 40 mm Hg, which matches venous blood from working muscle, protein A is nearly fully saturated while protein B has given up about a quarter of its oxygen.',
 ex:[{t:'line',title:'Oxygen saturation curves',x:{label:'PO2 (mm Hg)',min:0,max:100,step:20},y:{label:'Saturation (%)',min:0,max:100,step:20},series:[{name:'Protein A',pts:[[0,0],[2,50],[5,72],[10,84],[20,92],[40,96],[60,98],[100,99]]},{name:'Protein B',dash:true,pts:[[0,0],[10,10],[20,32],[26,50],[30,58],[40,75],[60,90],[80,95],[100,97]]}]}],
 ask:'Which property of protein B explains the sigmoidal shape of its curve?',
 c:[
  ['Protein B binds 2,3-BPG, which raises its affinity', '2,3-BPG stabilizes the T state and lowers affinity (right shift); it does not create the sigmoid shape.'],
  ['Binding of oxygen to one subunit increases the oxygen affinity of the remaining subunits (positive cooperativity)', 'Correct. Hemoglobin (protein B) is a tetramer. Oxygen binding shifts it from the tense (T, low affinity) to relaxed (R, high affinity) state, giving a sigmoidal curve and allowing large oxygen unloading over the range of tissue PO2. Myoglobin (protein A) is a monomer with a hyperbolic curve and very low P50 (~1–2 mm Hg); it stores oxygen in muscle.'],
  ['Each subunit of protein B binds oxygen independently', 'Independent binding gives a hyperbolic curve like myoglobin.'],
  ['Protein B has a higher oxygen affinity than protein A at all pressures', 'Protein B has a higher P50 (~26 mm Hg), meaning lower affinity.'],
  ['Protein B is a monomer with a single binding site', 'Protein B is a tetramer.'],
  ['Protein B contains ferric (Fe3+) iron', 'Fe3+ (methemoglobin) cannot bind oxygen.']
 ], a:1,
 k:'Myoglobin: monomer, hyperbolic curve, low P50, oxygen storage. Hemoglobin: tetramer, positive cooperativity (T→R), sigmoidal curve, P50 ~26 mm Hg; right shift with ↑CO2, H+, 2,3-BPG, temperature.'
},
{
 id:'hm46', s:'Heme & onc', d:'Pathology',
 q:'A 27-year-old woman has swelling and pain in her left calf 3 weeks after starting a combined estrogen-progestin oral contraceptive. Her father had a pulmonary embolism at age 45. Duplex ultrasound shows a clot in the left popliteal vein. Coagulation studies are done after treatment ends. When activated protein C is added to her plasma, her activated partial thromboplastin time lengthens much less than in normal plasma. Genetic testing finds a single nucleotide change causing an arginine-to-glutamine substitution (R506Q).',
 labs:[['Platelets','245,000/μL'],['PT','12 s'],['aPTT','30 s'],['APC resistance ratio','1.6 (normal >2.0)'],['Antithrombin activity','98%'],['Protein C activity','105%'],['Protein S activity','92%']],
 ask:'Which mechanism best explains her tendency to form clots?',
 c:[
  ['Deficiency of antithrombin', 'Antithrombin activity is normal.'],
  ['Increased von Willebrand factor', 'This would not cause APC resistance.'],
  ['Reduced activity of protein C', 'Protein C activity is normal.'],
  ['A mutant factor V that resists cleavage by activated protein C', 'Correct. Factor V Leiden (R506Q) removes the cleavage site for activated protein C, so factor Va stays active and generates more thrombin. It is the most common inherited thrombophilia in people of European ancestry. Estrogen raises the risk further. Testing shows APC resistance with normal protein C, protein S and antithrombin.'],
  ['A prothrombin gene variant that raises prothrombin levels', 'The prothrombin G20210A variant is in the untranslated region and would not cause APC resistance.'],
  ['Antiphospholipid antibodies', 'These prolong the aPTT and are acquired; a point mutation was found.']
 ], a:3,
 k:'Factor V Leiden: R506Q, factor Va resists APC inactivation → venous thrombosis (worse with estrogen, pregnancy). Most common inherited thrombophilia in White populations. Test: APC resistance assay or genotype.'
},
{
 id:'hm47', s:'Heme & onc', d:'Microbiology',
 q:'A 68-year-old man from coastal Massachusetts has fever, chills, fatigue and dark urine for 1 week in July. He had his spleen removed after a car crash 10 years ago. He gardens and recalls removing a tick last month. He is pale and jaundiced. Peripheral smear shows small ring forms inside red cells, some arranged in tetrads that look like a cross. No banana-shaped gametocytes or pigment are seen. He has not traveled outside the region.',
 labs:[['Hemoglobin','8.1 g/dL'],['Reticulocytes','6%'],['LDH','780 U/L'],['Haptoglobin','<10 mg/dL'],['Indirect bilirubin','3.4 mg/dL'],['Platelets','82,000/μL'],['Parasitemia','8%']],
 ask:'Which treatment is most appropriate for this infection?',
 c:[
  ['Atovaquone plus azithromycin', 'Correct. Babesia microti, carried by Ixodes ticks in the Northeast and upper Midwest, causes hemolytic anemia with ring forms and Maltese cross tetrads without pigment. Asplenic, older and immunocompromised patients get severe disease. Treat with atovaquone plus azithromycin; exchange transfusion for very high parasitemia or severe hemolysis. Coinfection with Lyme disease or anaplasmosis can occur.'],
  ['Primaquine', 'Primaquine eliminates hypnozoites of P vivax and P ovale.'],
  ['Benznidazole', 'This treats Chagas disease.'],
  ['Chloroquine', 'Chloroquine treats sensitive Plasmodium; Babesia does not respond.'],
  ['Doxycycline alone', 'Doxycycline treats Lyme disease and anaplasmosis but not babesiosis.'],
  ['Ivermectin', 'Ivermectin treats Strongyloides and onchocerciasis.']
 ], a:0,
 k:'Babesiosis: Ixodes tick (Northeast US), hemolytic anemia, ring forms and Maltese cross tetrads, no pigment; severe in asplenia. Treat atovaquone + azithromycin; exchange transfusion if severe.'
},
{
 id:'hm48', s:'Heme & onc', d:'Pathology',
 q:'A 33-year-old woman has a stroke-like episode with sudden headache and seizure in her second month of pregnancy. MRI shows thrombosis of the superior sagittal sinus. Her mother had a deep vein thrombosis after hip surgery. Work-up shows a heterozygous guanine-to-adenine change at nucleotide 20210 in the 3-prime untranslated region of a gene encoding a clotting factor. The coding sequence of the protein is normal.',
 labs:[['Platelets','230,000/μL'],['PT','11.5 s'],['aPTT','29 s'],['APC resistance ratio','2.6 (normal)'],['Prothrombin (factor II) activity','140% (normal 70–120%)'],['Antithrombin activity','100%'],['Lupus anticoagulant','Negative']],
 ask:'How does this variant most likely increase her risk of thrombosis?',
 c:[
  ['It inhibits plasminogen activation', 'This variant does not affect fibrinolysis.'],
  ['It makes factor Va resistant to activated protein C', 'This is factor V Leiden, and the APC resistance test is normal.'],
  ['It increases the amount of a normal protein, prothrombin, so more thrombin is generated', 'Correct. The prothrombin G20210A variant in the 3-prime UTR increases mRNA stability and protein levels without changing structure, raising prothrombin activity and venous clot risk (deep veins, cerebral sinuses), especially with pregnancy or estrogen. It is the second most common inherited thrombophilia after factor V Leiden.'],
  ['It causes an antibody against phospholipids', 'Lupus anticoagulant is negative.'],
  ['It produces an abnormal prothrombin that cannot be inhibited by antithrombin', 'The protein structure is normal; the change is in the UTR.'],
  ['It reduces protein S production', 'Protein S is not encoded by this gene.']
 ], a:2,
 k:'Prothrombin G20210A: 3-prime UTR mutation → ↑prothrombin levels → venous thrombosis (DVT, cerebral sinus), worse with pregnancy/estrogen. Second most common inherited thrombophilia.'
},
{
 id:'hm49', s:'Heme & onc', d:'Pathology',
 q:'A 41-year-old man with HIV who stopped antiretroviral therapy 2 years ago comes to the emergency department because of 3 weeks of confusion, personality change and weakness of his left arm. He has had no fever. He has lost 6 kg. He is oriented to person only, and there is mild left arm weakness. His CD4 count is 28/µL and HIV viral load is 410,000 copies/mL. Serum Toxoplasma IgG is negative. MRI of the brain shows a single 3-cm periventricular mass in the right frontal lobe that crosses into the corpus callosum, with homogeneous contrast enhancement and surrounding edema. Thallium SPECT shows increased uptake in the lesion. Lumbar puncture is performed; cerebrospinal fluid PCR is positive for Epstein-Barr virus DNA, and cytology shows a few atypical large lymphoid cells.',
 ask:'Which statement best describes this tumor?',
 c:[
  ['It is a glioblastoma arising from astrocytes, unrelated to his immune status', 'Glioblastoma can cross the corpus callosum, but EBV DNA and lymphoid cells in CSF in profound immunosuppression point to lymphoma.'],
  ['It is progressive multifocal leukoencephalopathy from JC virus', 'PML causes nonenhancing white matter lesions without mass effect.'],
  ['It is Kaposi sarcoma from HHV-8 spreading to the brain', 'Kaposi sarcoma rarely involves the brain.'],
  ['It is a T-cell lymphoma caused by HTLV-1 Tax protein', 'HTLV-1 causes adult T-cell leukemia/lymphoma, not EBV-positive CNS lymphoma.'],
  ['It is a Toxoplasma abscess that will shrink with pyrimethamine and sulfadiazine', 'His Toxoplasma IgG is negative, and thallium uptake and EBV DNA favor lymphoma.'],
  ['It is primary CNS lymphoma, usually a diffuse large B-cell lymphoma driven by EBV when T-cell immunity is profoundly reduced', 'Correct. Primary CNS lymphoma in advanced HIV (CD4 under 50) is nearly always EBV-associated diffuse large B-cell lymphoma, because loss of EBV-specific cytotoxic T cells allows infected B cells to proliferate. It usually forms one (sometimes several) periventricular, enhancing lesions that may cross the corpus callosum, with thallium uptake and EBV DNA in CSF. CNS toxoplasmosis, the main alternative, typically causes multiple ring-enhancing lesions at the gray-white junction and basal ganglia in Toxoplasma IgG-positive patients. Diagnosis often needs biopsy; treatment includes high-dose methotrexate and restarting antiretroviral therapy. In immunocompetent older adults, PCNSL also occurs without EBV.'],
  ['It is a cryptococcal mass (cryptococcoma) with a gelatinous capsule', 'Cryptococcus usually causes meningitis with a positive CSF antigen, not EBV-positive lymphoid cells.']
 ], a:5,
 k:'Primary CNS lymphoma in AIDS (CD4 <50): EBV-driven DLBCL; solitary periventricular enhancing mass crossing corpus callosum, thallium+, CSF EBV DNA; vs toxoplasmosis (multiple ring lesions, IgG+).'
},
{
 id:'hm50', s:'Heme & onc', d:'Pathology',
 q:'A 31-year-old man has a pulmonary embolism. Several relatives on his mother\'s side had venous clots before age 40. He is started on an intravenous unfractionated heparin infusion. Despite several dose increases over 24 hours, his activated partial thromboplastin time stays near baseline. Platelet count is stable. A plasma test shows low activity of a serine protease inhibitor that normally neutralizes thrombin and factor Xa.',
 labs:[['Platelets','220,000/μL (stable)'],['aPTT at baseline','30 s'],['aPTT on heparin (24 h)','34 s (target 60–90 s)'],['Anti-Xa level','Low'],['Antithrombin activity','45%'],['Protein C activity','100%'],['Factor V Leiden','Negative']],
 ask:'Which mechanism best explains why heparin is not working?',
 c:[
  ['Heparin acts by enhancing antithrombin, so low antithrombin levels limit its effect', 'Correct. Heparin binds antithrombin and greatly speeds its inactivation of thrombin (IIa) and factor Xa. In antithrombin deficiency (inherited, or acquired in nephrotic syndrome, liver disease or heavy heparin use) heparin has little effect. Options include antithrombin concentrate or a direct thrombin or factor Xa inhibitor.'],
  ['He has factor V Leiden', 'This test was negative, and it would not cause heparin resistance.'],
  ['He has a vitamin K deficiency', 'Heparin does not depend on vitamin K.'],
  ['Heparin-induced thrombocytopenia has developed', 'Platelets are stable, and HIT develops after 5–10 days.'],
  ['Heparin is being cleared rapidly by the kidneys', 'Unfractionated heparin is cleared mainly by the reticuloendothelial system, and antithrombin is low.'],
  ['He has antibodies that neutralize heparin', 'HIT antibodies target PF4–heparin complexes and do not prevent aPTT prolongation.']
 ], a:0,
 k:'Antithrombin deficiency: inherited (autosomal dominant) or acquired (nephrotic syndrome, liver disease); causes venous thrombosis and heparin resistance (poor aPTT response). Use antithrombin concentrate or direct thrombin/Xa inhibitors.'
},
{
 id:'hm51', s:'Heme & onc', d:'Histology',
 q:'A 22-year-old woman has fever, sore throat and fatigue. She has posterior cervical lymphadenopathy and a palpable spleen. A peripheral blood smear is reviewed under oil immersion. The technologist notes many large lymphocytes with abundant pale blue cytoplasm that bulges around adjacent red cells, along with normal-appearing neutrophils that have 3 to 5 nuclear lobes. A few cells have bilobed nuclei and large orange-red cytoplasmic granules. The heterophile antibody test is positive.',
 labs:[['White cells','14,500/μL'],['Lymphocytes','62% (18% atypical)'],['Neutrophils','30%'],['Eosinophils','2%'],['AST','88 U/L'],['ALT','104 U/L']],
 ask:'The large atypical lymphocytes on her smear are most likely which cell type?',
 c:[
  ['Activated CD8+ T cells responding to virus-infected B cells', 'Correct. In infectious mononucleosis, Epstein-Barr virus infects B cells through CD21. The atypical lymphocytes (Downey cells) are reactive cytotoxic CD8+ T cells with abundant cytoplasm that scallops around red cells. Bilobed cells with orange-red granules are eosinophils; multilobed cells are neutrophils.'],
  ['Plasma cells', 'Plasma cells have eccentric clock-face nuclei and a perinuclear clearing.'],
  ['Lymphoblasts', 'Blasts have fine chromatin and nucleoli and suggest leukemia.'],
  ['Monocytes', 'Monocytes have kidney-shaped nuclei and gray-blue cytoplasm with vacuoles.'],
  ['Basophils', 'Basophils have bilobed nuclei with dense dark purple granules.'],
  ['EBV-infected B cells', 'The infected B cells are not the large atypical cells seen on smear.'],
  ['Natural killer cells', 'NK cells are large granular lymphocytes, but the reactive cells in mononucleosis are mostly CD8+ T cells.']
 ], a:0,
 k:'Smear ID: neutrophil 3–5 lobes; eosinophil bilobed + orange-red granules; basophil dark purple granules; monocyte kidney nucleus; plasma cell clock-face; atypical lymphocyte (mono) = reactive CD8+ T cell.'
},
{
 id:'hm52', s:'Heme & onc', d:'Genetics',
 q:'A 7-year-old boy has easy bruising and fatigue. He is short, has café-au-lait spots, and was born with an absent right thumb and a small radius. His parents are first cousins. Blood counts show pancytopenia and macrocytosis. Bone marrow is hypocellular with fat replacing marrow. When his cultured lymphocytes are exposed to diepoxybutane or mitomycin C, many chromosome breaks and radial figures form, much more than in control cells.',
 labs:[['Hemoglobin','8.2 g/dL'],['MCV','106 fL'],['White cells','2,400/μL'],['Platelets','38,000/μL'],['Reticulocytes','0.4%'],['Fetal hemoglobin','9%']],
 ask:'Defective repair of which type of DNA damage best explains his findings?',
 c:[
  ['Double-strand breaks repaired by end joining in lymphocytes', 'Ataxia-telangiectasia and nonhomologous end joining defects present differently.'],
  ['DNA mismatches after replication', 'Mismatch repair defects cause Lynch syndrome.'],
  ['Telomere shortening from telomerase deficiency', 'Dyskeratosis congenita causes marrow failure with nail dystrophy, leukoplakia and reticular pigmentation.'],
  ['Deaminated bases removed by glycosylases', 'Base excision repair defects are not the cause of Fanconi anemia.'],
  ['Thymine dimers from ultraviolet light', 'Nucleotide excision repair defects cause xeroderma pigmentosum.'],
  ['Interstrand DNA cross-links', 'Correct. Fanconi anemia (mostly autosomal recessive, FANC genes) impairs repair of interstrand cross-links, so cross-linking agents cause chromosome breakage (diagnostic test). Features: progressive marrow failure with macrocytosis and high HbF, short stature, thumb and radial anomalies, café-au-lait spots, and risk of AML and squamous cell cancers.']
 ], a:5,
 k:'Fanconi anemia: defective interstrand cross-link repair (DEB/mitomycin breakage test); marrow failure, macrocytosis, ↑HbF, short stature, absent thumbs/radial defects, café-au-lait; AML risk.'
},
{
 id:'hm53', s:'Heme & onc', d:'Pathology',
 q:'A 46-year-old woman with a new left leg deep vein thrombosis is started on warfarin alone without a heparin bridge. On day 3 she develops painful purple patches on her thighs and breasts that become black and blistered. Biopsy shows small-vessel thrombi in the dermis and subcutaneous fat with skin necrosis. Her sister had a similar clot history. A plasma test performed before warfarin was started shows low activity of a vitamin K-dependent anticoagulant protein.',
 labs:[['INR (day 3)','2.1'],['Platelets','210,000/μL'],['Protein C activity (pre-treatment)','38%'],['Protein S activity','90%'],['Antithrombin','97%']],
 ask:'Which mechanism best explains her skin lesions?',
 c:[
  ['Warfarin directly damages endothelial cells', 'Warfarin acts by blocking vitamin K epoxide reductase, not by direct injury.'],
  ['Warfarin lowers protein C faster than factors II and X, creating a short period of increased clotting', 'Correct. Protein C has a short half-life (like factor VII), so warfarin depletes it before the long-lived factors II and X fall. People with protein C deficiency become transiently hypercoagulable, causing microvascular thrombosis and skin necrosis in fatty areas. Starting heparin first (bridging) prevents this.'],
  ['Warfarin causes small-vessel vasculitis with immune complexes', 'Biopsy shows thrombi, not vasculitis.'],
  ['Warfarin causes an immune response against platelet factor 4', 'This is heparin-induced thrombocytopenia, and platelets are normal.'],
  ['Warfarin causes bleeding into the skin from excess anticoagulation', 'The lesions are thrombotic, and the INR is not very high.'],
  ['Calcification of small arteries from kidney failure', 'Calciphylaxis occurs in end-stage renal disease.']
 ], a:1,
 k:'Warfarin-induced skin necrosis: protein C (short half-life) falls first → transient hypercoagulability, especially with protein C deficiency. Prevent by heparin bridging.'
},
{
 id:'im29', s:'Immunology', d:'Immunology',
 q:'A 3-year-old boy has had repeated skin abscesses and pneumonias caused by Staphylococcus aureus and streptococci since infancy. His hair is silvery gray and his skin is pale, and his parents are first cousins. He has nystagmus and bruises easily. Examination shows mild hepatosplenomegaly. A peripheral smear shows neutrophils containing giant cytoplasmic granules. Studies show his neutrophils migrate slowly and fail to fuse lysosomes with phagosomes.',
 labs:[['White cells','2,100/μL'],['Neutrophils','800/μL'],['Platelets','140,000/μL'],['Bleeding time','Prolonged'],['Dihydrorhodamine test','Normal'],['IgG','Normal']],
 ask:'A defect in which process best explains his findings?',
 c:[
  ['Myeloperoxidase activity', 'MPO deficiency is usually mild, with Candida infections.'],
  ['Antibody class switching', 'IgG is normal.'],
  ['Lysosomal trafficking because of a mutated LYST gene', 'Correct. Chediak-Higashi syndrome (autosomal recessive, LYST) disrupts microtubule-dependent fusion of lysosomes with phagosomes. Findings: giant granules in neutrophils, recurrent pyogenic infections, partial albinism, peripheral neuropathy, nystagmus, bleeding (defective platelet dense granules) and a later lymphohistiocytic accelerated phase.'],
  ['Integrin-mediated neutrophil adhesion', 'Leukocyte adhesion deficiency causes high neutrophil counts, delayed umbilical cord separation and no pus.'],
  ['IL-12 receptor signaling', 'This causes disseminated mycobacterial disease.'],
  ['NADPH oxidase activity', 'Chronic granulomatous disease gives an abnormal dihydrorhodamine test, which is normal here.']
 ], a:2,
 k:'Chediak-Higashi: LYST mutation, defective phagolysosome fusion; giant granules, recurrent pyogenic infections, partial albinism, nystagmus, neuropathy, bleeding, neutropenia.'
},
{
 id:'im30', s:'Immunology', d:'Genetics',
 q:'A 5-month-old boy has had persistent thrush, chronic diarrhea and failure to thrive since 2 months of age. He now has Pneumocystis pneumonia. His mother\'s brother died in infancy of infections. Chest radiograph shows no thymic shadow. Newborn screening for T-cell receptor excision circles was abnormal, but follow-up was missed. Flow cytometry shows very low T cells and NK cells with normal numbers of B cells. Sequencing finds a mutation in a gene on the X chromosome encoding a receptor chain shared by several interleukin receptors.',
 labs:[['Absolute lymphocyte count','600/μL'],['CD3+ T cells','40/μL'],['CD19+ B cells','480/μL'],['CD56+ NK cells','10/μL'],['IgG','150 mg/dL'],['IgA','<7 mg/dL']],
 ask:'Loss of which signaling component best explains the absence of T and NK cells?',
 c:[
  ['Adenosine deaminase', 'ADA deficiency is autosomal recessive and lowers T, B and NK cells.'],
  ['CD40 ligand', 'This causes hyper-IgM syndrome with normal T cell numbers.'],
  ['RAG1 or RAG2 recombinase', 'RAG defects lack T and B cells but keep NK cells.'],
  ['The common gamma chain shared by the IL-2, IL-4, IL-7, IL-9, IL-15 and IL-21 receptors', 'Correct. X-linked SCID (IL2RG mutation) blocks signaling through the common gamma chain and its partner JAK3. Without IL-7, T cells do not develop; without IL-15, NK cells do not develop. B cells are present but nonfunctional without T-cell help. Treatment is hematopoietic stem cell transplant; avoid live vaccines.'],
  ['The IL-12 receptor beta-1 chain', 'This causes mycobacterial infections with normal lymphocyte numbers.'],
  ['Bruton tyrosine kinase', 'BTK deficiency causes absent B cells.']
 ], a:3,
 k:'X-linked SCID: IL2RG (common gamma chain) → T−B+NK−. JAK3 deficiency: same phenotype, autosomal recessive. ADA: T−B−NK−. RAG: T−B−NK+. Absent thymic shadow, low TRECs on newborn screen.'
},
{
 id:'im31', s:'Immunology', d:'Immunology',
 q:'A 14-year-old girl is evaluated for recurrent thrush and brittle, ridged nails since early childhood. At age 6 she had tetany from hypocalcemia and was found to have hypoparathyroidism; at age 11 she developed fatigue, hyperpigmentation and salt craving and was diagnosed with primary adrenal insufficiency. Her parents are first cousins, and a younger brother has oral candidiasis and vitiligo. Examination shows thickened nail plates, angular cheilitis, patchy hair loss and enamel hypoplasia. Antibodies against interferon-omega and against 21-hydroxylase are present. T- and B-cell counts and immunoglobulin levels are normal, and she has had no serious bacterial or viral infections.',
 ask:'Which defect best explains these findings?',
 c:[
  ['Autoantibodies against the TSH receptor and the adrenal cortex from molecular mimicry after infection', 'Molecular mimicry does not explain the inherited, consanguineous pattern or the ectodermal findings.'],
  ['Mutation in FOXP3, so regulatory T cells fail to develop', 'IPEX presents in male infants with intractable diarrhea, type 1 diabetes and eczema, not with candidiasis and ectodermal changes.'],
  ['Failure of the third and fourth pharyngeal pouches to develop', 'That causes hypoparathyroidism with thymic aplasia and cardiac outflow defects, with low T-cell counts from birth.'],
  ['Deficiency of the terminal complement components', 'Terminal complement deficiency predisposes to recurrent Neisseria infection, not to multiple endocrinopathies.'],
  ['Loss of function of AIRE, so medullary thymic epithelial cells cannot display tissue-restricted self antigens for negative selection', 'AIRE drives expression of peripheral self antigens in the thymic medulla. Without it, autoreactive T cells escape negative selection, producing autoimmune polyendocrinopathy–candidiasis–ectodermal dystrophy: chronic mucocutaneous candidiasis (from autoantibodies against IL-17 and IL-22), hypoparathyroidism and adrenal insufficiency, with normal counts of lymphocytes.'],
  ['Mutation in the common gamma chain shared by several interleukin receptors', 'That causes severe combined immunodeficiency in infancy with absent T cells and life-threatening infections.']
 ], a:4,
 k:'AIRE loss blocks thymic display of tissue-restricted self antigens, so autoreactive T cells escape negative selection: candidiasis, hypoparathyroidism and adrenal insufficiency with normal lymphocyte counts.'
},
{
 id:'im32', s:'Immunology', d:'Immunology',
 q:'A 7-year-old boy has had 8 months of diarrhea, swelling of both legs and poor growth. He has had three episodes of bacterial pneumonia in the past year and one bout of cellulitis. Examination shows pitting edema to the knees and a protuberant abdomen. Serum albumin is 1.9 g/dL, total protein 3.6 g/dL, IgG 190 mg/dL (normal 600–1,500), IgA and IgM are also low, and the absolute lymphocyte count is 620/mm³ with a low CD4 count. Liver enzymes, urinalysis and kidney function are normal. Stool alpha-1 antitrypsin clearance is markedly elevated. Small bowel biopsy shows dilated lacteals in the villi without villous atrophy or inflammation.',
 ask:'Which mechanism best explains his immune findings?',
 c:[
  ['Absent Bruton tyrosine kinase preventing B-cell maturation', 'X-linked agammaglobulinemia gives absent B cells and very low immunoglobulins from infancy, with normal albumin.'],
  ['Autoantibodies against immunoglobulin G shortening its half-life', 'Such antibodies are not a recognized cause of combined protein and lymphocyte loss.'],
  ['Loss of immunoglobulin and lymphocytes into the gut from obstructed intestinal lymphatics', 'Intestinal lymphangiectasia leaks lymph into the bowel lumen, which carries away albumin, immunoglobulins and recirculating lymphocytes. The result is a secondary immunodeficiency with hypogammaglobulinemia and lymphopenia; the raised stool alpha-1 antitrypsin clearance confirms enteric protein loss.'],
  ['Urinary loss of immunoglobulins from glomerular injury', 'Urinalysis and kidney function are normal, so renal loss is not the route.'],
  ['Thymic hypoplasia from a chromosome 22q11 deletion', 'That presents in infancy with hypocalcemia and cardiac defects rather than enteric protein loss.'],
  ['An intrinsic block in B-cell differentiation into plasma cells', 'Common variable immunodeficiency does not cause hypoalbuminemia, edema or enteric protein loss.']
 ], a:2,
 k:'Intestinal lymphangiectasia causes protein-losing enteropathy: enteric loss of albumin, immunoglobulins and lymphocytes gives secondary hypogammaglobulinemia with lymphopenia, shown by high stool alpha-1 antitrypsin clearance.'
},
{
 id:'im33', s:'Immunology', d:'Immunology',
 q:'A 19-year-old man is admitted with fever, headache and stiff neck. CSF shows gram-negative diplococci. He recovers with ceftriaxone. He had meningococcal meningitis 3 years ago and his brother had meningococcemia. He received the meningococcal conjugate vaccine at age 11. He has had no other serious infections. A total hemolytic complement assay (CH50) is nearly zero; C3 and C4 levels are normal.',
 labs:[['C3','118 mg/dL (normal)'],['C4','30 mg/dL (normal)'],['CH50','<10 U/mL (low)'],['AH50','Low'],['IgG','Normal'],['Spleen','Present on ultrasound']],
 ask:'Deficiency of which complement component(s) is most likely?',
 c:[
  ['Decay-accelerating factor (CD55)', 'DAF deficiency (PNH) causes hemolysis.'],
  ['C3', 'C3 is normal; C3 deficiency causes severe pyogenic infections and immune complex disease.'],
  ['Mannose-binding lectin', 'MBL deficiency would not lower CH50 and AH50 to near zero.'],
  ['C1q', 'C1q deficiency causes lupus-like disease, and AH50 would be normal.'],
  ['C1 esterase inhibitor', 'This causes hereditary angioedema, not infections.'],
  ['C5 through C9, the membrane attack complex', 'Correct. Terminal complement deficiency prevents formation of the membrane attack complex, which is needed to lyse Neisseria. Patients get recurrent Neisseria infections, often from uncommon serogroups. CH50 and AH50 are both low with normal C3 and C4. Vaccinate against meningococcus (including group B). Eculizumab causes the same risk.']
 ], a:5,
 k:'C5–C9 (MAC) deficiency → recurrent Neisseria. Low CH50 and AH50, normal C3/C4. Eculizumab (anti-C5) has the same risk: vaccinate. Early classical (C1q, C2, C4) deficiency → SLE-like disease.'
},
{
 id:'im34', s:'Immunology', d:'Pharmacology',
 q:'A 38-year-old man with a kidney transplant takes an immunosuppressant that is a prodrug converted to 6-mercaptopurine. After 6 weeks he has fever and sores in his mouth. Before the drug was started, testing of a liver enzyme that methylates thiopurines was not done. His blood counts now show severe pancytopenia. His creatinine is stable. He recently started a drug for gout.',
 labs:[['White cells','900/μL'],['Hemoglobin','8.0 g/dL'],['Platelets','42,000/μL'],['Creatinine','1.3 mg/dL'],['Uric acid','4.0 mg/dL'],['TPMT activity','Intermediate']],
 ask:'Which combination best explains his marrow suppression?',
 c:[
  ['Inhibition of inosine monophosphate dehydrogenase', 'Mycophenolate inhibits IMPDH and is not metabolized by xanthine oxidase.'],
  ['Reduced thiopurine methyltransferase plus xanthine oxidase inhibition, both of which raise active thioguanine nucleotides', 'Correct. Azathioprine becomes 6-MP, which is inactivated by TPMT and xanthine oxidase. Low TPMT activity or co-administration of allopurinol or febuxostat (xanthine oxidase inhibitors) increases toxic thioguanine nucleotides, causing marrow suppression. Azathioprine dose must be reduced or the combination avoided. It inhibits purine synthesis and lymphocyte proliferation.'],
  ['Antibody against CD25', 'Basiliximab is used in induction and rarely causes marrow suppression.'],
  ['Inhibition of dihydrofolate reductase', 'This is methotrexate, and its toxicity is not linked to TPMT.'],
  ['Inhibition of mTOR', 'Sirolimus causes hyperlipidemia and poor wound healing.'],
  ['Blockade of calcineurin and IL-2 transcription', 'This describes cyclosporine and tacrolimus, which cause nephrotoxicity.']
 ], a:1,
 k:'Azathioprine → 6-MP (purine antimetabolite). Inactivated by TPMT and xanthine oxidase: low TPMT or allopurinol/febuxostat → severe myelosuppression. Check TPMT before starting.'
},
{
 id:'mu40', s:'Multisystem', d:'Physiology',
 q:'A 16-year-old boy is having surgery for a broken femur under general anesthesia with an inhaled anesthetic and succinylcholine. Forty minutes into the operation, the anesthesiologist sees a rise in end-tidal carbon dioxide despite higher ventilation, a heart rate of 150/min, and rigidity of the jaw and limbs. His temperature then climbs rapidly to 40.8°C (105.4°F). His uncle had a similar reaction during surgery. The urine turns dark brown.',
 labs:[['End-tidal CO2','78 mm Hg'],['Arterial pH','7.12'],['Potassium','6.6 mEq/L'],['Creatine kinase','18,400 U/L'],['Lactate','8 mmol/L'],['Urine dipstick','Blood positive, few red cells']],
 ask:'Which mechanism underlies this reaction, and which drug reverses it?',
 c:[
  ['Release of histamine from mast cells, treated with epinephrine', 'Anaphylaxis causes hypotension and bronchospasm, not hyperthermia and rigidity.'],
  ['Pseudocholinesterase deficiency, treated with ventilation', 'This causes prolonged paralysis, not rigidity and fever.'],
  ['Excess serotonin activity, treated with cyproheptadine', 'Serotonin syndrome causes clonus and hyperreflexia after serotonergic drugs.'],
  ['Central dopamine blockade, treated with bromocriptine', 'This describes neuroleptic malignant syndrome, which develops over days after antipsychotics.'],
  ['Uncontrolled calcium release from the sarcoplasmic reticulum through a mutant ryanodine receptor, treated with dantrolene', 'Correct. Malignant hyperthermia is usually autosomal dominant (RYR1). Volatile anesthetics and succinylcholine trigger sustained calcium release, causing rigidity, hypermetabolism (high CO2, heat), acidosis, hyperkalemia and rhabdomyolysis. Stop triggering agents, give dantrolene (blocks RYR1), cool and treat hyperkalemia.'],
  ['Excess thyroid hormone, treated with propylthiouracil', 'Thyroid storm does not cause muscle rigidity and high CK during anesthesia.']
 ], a:4,
 k:'Malignant hyperthermia: RYR1 (AD), triggered by volatile anesthetics/succinylcholine; ↑ETCO2, rigidity, tachycardia, hyperthermia, hyperkalemia, rhabdomyolysis. Treat with dantrolene.'
},
{
 id:'mu41', s:'Multisystem', d:'Physiology',
 q:'A 27-year-old man of East Asian descent wakes at 3 AM unable to move his arms or legs. The previous evening he ate a large pasta dinner and drank several sugary drinks after a hard workout. He has lost 6 kg over 3 months, with palpitations, heat intolerance, sweating and tremor. Exam shows symmetric flaccid weakness of the limbs with reduced reflexes; he can breathe and speak normally and sensation is intact. There is a mildly enlarged thyroid, fine tremor and warm, moist skin. Pulse is 118/min. ECG shows U waves.',
 labs:[['Potassium','1.9 mEq/L'],['TSH','<0.01 mU/L'],['Free T4','4.1 ng/dL'],['Creatine kinase','mildly elevated'],['Urine potassium','low']],
 ask:'What is the mechanism of his paralysis?',
 c:[
  ['Excess thyroid hormone (and insulin after a carbohydrate meal) increases Na⁺/K⁺-ATPase activity, shifting potassium into cells and causing hypokalemic paralysis', 'Correct. Thyrotoxic periodic paralysis: mostly Asian men with hyperthyroidism (often Graves), triggered by carbohydrate-rich meals, rest after exercise, alcohol. Thyroid hormone and β-adrenergic stimulation upregulate Na⁺/K⁺-ATPase; insulin further drives K⁺ into cells. Total body K⁺ is normal (low urine K⁺), so give small amounts of potassium carefully (rebound hyperkalemia risk) and a nonselective β-blocker (propranolol); treat the hyperthyroidism to prevent recurrences. Familial hypokalemic periodic paralysis (CACNA1S) is similar without thyrotoxicosis.'],
  ['Renal potassium wasting from excess aldosterone', 'Urine potassium is low, pointing to a shift.'],
  ['Gastrointestinal potassium loss from diarrhea', 'No diarrhea; low urine K reflects a shift.'],
  ['Thyroid hormone directly blocks the neuromuscular junction', 'The weakness is from potassium shift.'],
  ['Autoantibodies to acetylcholine receptors', 'Myasthenia does not cause hypokalemia.'],
  ['Demyelination of peripheral nerves after infection', 'Guillain-Barré is ascending and not linked to hypokalemia.']
 ], a:0,
 k:'Thyrotoxic periodic paralysis: Asian men, hyperthyroid; carbs/rest after exercise → ↑Na⁺/K⁺-ATPase shift → hypokalemic paralysis; cautious K⁺, propranolol, treat thyroid.'
},
{
 id:'mu42', s:'Multisystem', d:'Immunology',
 q:'A 27-year-old man from Turkey has had painful mouth sores for 3 years, appearing in crops of three to six shallow ulcers that heal over 2 weeks without scarring. He has also had recurrent painful scrotal ulcers that heal with scars, and two episodes of blurred vision with eye pain diagnosed as uveitis with hypopyon. He has tender red nodules on both shins and painful swelling of the right knee. Two days after a venipuncture he noticed a 4-mm pustule at the needle site. Erythrocyte sedimentation rate is 54 mm/h, antinuclear antibody and ANCA are negative, HIV serology is negative, and herpes simplex polymerase chain reaction from an ulcer is negative.',
 ask:'Which diagnosis is most likely?',
 c:[
  ['Recurrent herpes simplex infection', 'Recurrent herpes causes grouped vesicles and a positive polymerase chain reaction, and does not cause hypopyon uveitis or pathergy.'],
  ['Granulomatosis with polyangiitis', 'This affects the upper airway, lungs and kidneys with ANCA positivity, not recurrent genital ulcers with pathergy.'],
  ['Systemic lupus erythematosus', 'Lupus oral ulcers are usually painless and antinuclear antibody would be expected to be positive.'],
  ['Behçet disease', 'Behçet disease is a variable-vessel vasculitis marked by recurrent painful oral and genital aphthous ulcers with uveitis, erythema nodosum and arthritis. Pathergy, a pustule forming at a needle-stick site, is characteristic, and the condition is most common along the old Silk Road. Severe disease is treated with corticosteroids and immunosuppression.'],
  ['Crohn disease', 'Crohn disease can cause oral ulcers and erythema nodosum but not pathergy, and he has no bowel symptoms.'],
  ['Reactive arthritis', 'Reactive arthritis follows enteric or genital infection with conjunctivitis and urethritis rather than recurrent scarring genital ulcers.']
 ], a:3,
 k:'Behçet disease: recurrent painful oral and genital aphthous ulcers, uveitis with hypopyon, erythema nodosum and arthritis, with pathergy at needle-stick sites.'
},
{
 id:'mu43', s:'Multisystem', d:'Pathology',
 q:'A 24-year-old man has had fever to 40.1°C for 2 weeks, 6 weeks after a serologically confirmed primary Epstein-Barr virus infection from which he had seemed to recover. He now has drenching sweats, severe fatigue and anorexia with a 5 kg weight loss. Examination shows a temperature of 39.8°C, a liver palpable 5 cm and a spleen 8 cm below the costal margins, a faint evanescent maculopapular rash on the trunk, and cervical lymphadenopathy; there is no meningismus, no murmur and no joint swelling. His blood counts, normal 3 weeks ago, have fallen progressively on serial testing. Blood cultures, repeat EBV serology with viral load, HIV testing, echocardiography and CT of the chest, abdomen and pelvis show no abscess, vegetation or mass, and a peripheral smear shows no blasts or atypical lymphocytosis beyond scattered reactive forms. Laboratory studies show pancytopenia, a ferritin of 28,000 ng/mL, a fasting triglyceride of 460 mg/dL, a fibrinogen of 95 mg/dL with a mildly elevated D-dimer, transaminases four times the upper limit of normal, a sodium of 130 mEq/L and a lactate dehydrogenase of 1,260 U/L. Soluble interleukin-2 receptor (soluble CD25) is 12,400 U/mL. Bone marrow aspirate is not dysplastic but shows numerous activated macrophages that have engulfed erythrocytes, neutrophils and platelets. Natural killer cell cytotoxic function is markedly reduced and perforin expression on flow cytometry is diminished.',
 labs:[['Hemoglobin','7.9 g/dL'],['Platelet count','38,000/mm³'],['Absolute neutrophil count','680/mm³'],['Ferritin','28,000 ng/mL'],['Triglycerides','460 mg/dL'],['Fibrinogen','95 mg/dL'],['Soluble CD25','12,400 U/mL'],['Bone marrow','Hemophagocytosis'],['NK cell cytotoxicity','Markedly reduced'],['Perforin expression','Diminished']],
 ask:'Which process best explains these findings?',
 c:[
  ['Antibody-mediated destruction of red cells and platelets', 'Evans syndrome does not explain very high ferritin, triglycerides and hemophagocytosis.'],
  ['Consumption of clotting factors from disseminated intravascular coagulation alone', 'DIC lowers fibrinogen but does not explain hemophagocytosis or high ferritin.'],
  ['Uncontrolled activation of cytotoxic T cells and macrophages with a cytokine storm, often from impaired lymphocyte cytotoxicity', 'Correct. Hemophagocytic lymphohistiocytosis (HLH) can be primary (perforin, UNC13D mutations) or triggered by infection (often EBV), cancer or autoimmune disease. Failure to kill infected cells leads to ongoing IFN-gamma–driven macrophage activation, causing fever, splenomegaly, cytopenias, very high ferritin, high triglycerides, low fibrinogen and hemophagocytosis.'],
  ['Iron overload from hereditary hemochromatosis', 'Hemochromatosis raises ferritin slowly and does not cause fever and cytopenias.'],
  ['Clonal expansion of B cells infected by EBV', 'This describes lymphoma, but the marrow shows hemophagocytosis without a clonal population.'],
  ['Neutrophilic infiltration of the marrow from sepsis', 'The marrow shows macrophages eating blood cells.']
 ], a:2,
 k:'HLH: defective cytotoxic lymphocyte killing (perforin) or triggers (EBV, malignancy) → IFN-gamma-driven macrophage activation. Fever, splenomegaly, cytopenias, ferritin very high, ↑TG, ↓fibrinogen, ↑sIL-2R, hemophagocytosis.'
},
{
 id:'mu44', s:'Multisystem', d:'Biochemistry',
 q:'A 41-year-old woman underwent Roux-en-Y gastric bypass 4 years ago for a body mass index of 48 kg/m² and lost 50 kg, with sustained weight loss and resolution of her diabetes. She took the prescribed multivitamin, calcium, vitamin D and parenteral supplement for the first 2 years but stopped all of them 2 years ago when her insurance changed, and she has not attended follow-up since. Over the past 8 months she has developed increasing fatigue, numbness and burning paresthesia of both feet that has ascended to the mid-calf, and an unsteady gait that is markedly worse in the dark and when she washes her hair in the shower, with two falls. Examination shows conjunctival and palmar pallor, a smooth depapillated tongue, symmetric loss of vibration sense at both great toes and medial malleoli and of joint position sense at the toes, preserved pinprick above the ankles, brisk knee reflexes with absent ankle jerks, bilateral extensor plantar responses and a markedly positive Romberg sign. Strength is 5/5 throughout and there is no sensory level, no bowel or bladder disturbance and no cognitive change beyond mild forgetfulness. Laboratory studies show a macrocytic anemia with hypersegmented neutrophils, and MRI of the cervical spine shows symmetric high T2 signal in the dorsal columns from C2 to C6 in an inverted V pattern.',
 labs:[['Hemoglobin','9.2 g/dL'],['Mean corpuscular volume','112 fL'],['Hypersegmented neutrophils','Present'],['Vitamin B12','98 pg/mL'],['Methylmalonic acid','2.4 µmol/L'],['Homocysteine','38 µmol/L'],['Folate','Normal'],['Ferritin','9 ng/mL'],['Copper','Normal'],['Cervical MRI','Dorsal column T2 hyperintensity C2–C6']],
 ask:'Which mechanism best explains her neurologic findings?',
 c:[
  ['Thiamine deficiency from bypass of the ileum', 'Thiamine deficiency causes neuropathy and Wernicke encephalopathy, but methylmalonic acid would be normal.'],
  ['Loss of intrinsic factor and gastric acid from bypassing most of the stomach, leading to vitamin B12 deficiency', 'Correct. Roux-en-Y bypass excludes most of the stomach (less acid and intrinsic factor) and the duodenum. Common deficiencies: B12 (dorsal column and corticospinal tract damage), iron (duodenal absorption, low acid), calcium and vitamin D, folate, thiamine and copper. The normal MCV with high RDW reflects combined iron and B12 deficiency.'],
  ['Hypocalcemia from vitamin D deficiency', 'Hypocalcemia causes tetany and paresthesias around the mouth, not dorsal column loss.'],
  ['Folate deficiency from bypassing the jejunum', 'Folate is normal, and folate deficiency does not raise methylmalonic acid.'],
  ['Copper deficiency causing myelopathy', 'Copper is normal.'],
  ['Vitamin E deficiency from fat malabsorption', 'Vitamin E deficiency can cause ataxia but does not explain the B12 and MMA results.']
 ], a:1,
 k:'After gastric bypass: deficiencies in B12 (less IF/acid), iron (duodenal bypass), calcium/vitamin D, folate, thiamine, copper. B12 deficiency: subacute combined degeneration with ↑MMA and homocysteine.'
},
{
 id:'ms40', s:'Musculoskeletal', d:'Anatomy',
 q:'A 20-year-old college football player is tackled from the outside while his right foot is planted. He feels a pop and his knee swells within 2 hours. The next day, examination shows a large effusion. With the knee bent 20 degrees, the tibia moves forward excessively when pulled (positive Lachman test). Applying an outward force to the knee while pushing the ankle inward opens the medial joint line. Flexing and rotating the knee causes a painful click along the medial joint line.',
 ask:'Which group of structures is most likely injured?',
 c:[
  ['Anterior cruciate ligament, medial collateral ligament and medial meniscus', 'Correct. A lateral blow to a planted knee causes valgus stress and rotation, injuring the ACL (positive Lachman and anterior drawer), the MCL (laxity with valgus stress) and the medial meniscus (McMurray click, joint line tenderness). The medial meniscus is attached to the MCL, so it tears with it. Lateral meniscus tears are actually common with acute ACL tears.'],
  ['Posterior cruciate ligament alone', 'The Lachman test assesses the ACL.'],
  ['Patellar tendon and quadriceps tendon', 'These cause loss of knee extension.'],
  ['Posterior cruciate ligament, lateral collateral ligament and lateral meniscus', 'PCL injury causes posterior drawer, and varus stress tests the LCL.'],
  ['Prepatellar bursa', 'Bursitis causes superficial swelling without ligament instability.'],
  ['Anterior cruciate ligament, lateral collateral ligament and lateral meniscus', 'Valgus opening points to the MCL, not the LCL.']
 ], a:0,
 k:'"Unhappy triad": lateral blow to planted knee → ACL (Lachman/anterior drawer), MCL (valgus laxity), meniscus tear (McMurray). PCL: posterior drawer. LCL: varus laxity.'
},
{
 id:'ms41', s:'Musculoskeletal', d:'Pathology',
 q:'A 70-year-old man has had slowly progressive weakness over 5 years, beginning with difficulty rising from low chairs and tripping over his toes, and progressing to frequent falls and an inability to grip hand tools, turn a key or open a jar; he now cannot climb stairs without a rail. Progression has been gradual and relentless with no fluctuation, no diurnal variation, no ptosis, no diplopia, no bulbar symptoms other than mild difficulty swallowing solids, and no pain. Examination shows marked asymmetric wasting and weakness of both quadriceps, graded 3/5 with the knee buckling on standing, and of the long finger flexors, with flexor digitorum profundus weakness of 3/5 such that he cannot make a tight fist, while shoulder abduction, elbow extension and hip flexion remain 4+/5 to 5/5; ankle dorsiflexion is 4−/5. There is no rash over the knuckles, eyelids or chest, no Raynaud phenomenon, no arthritis and no cardiopulmonary involvement. Reflexes are preserved and sensation is normal apart from mild distal vibratory loss attributable to age. Creatine kinase is 620 U/L, myositis-specific and myositis-associated antibody panels including anti-Jo-1 and anti-Mi-2 are negative, and an anti-cytosolic 5-nucleotidase 1A antibody is positive. Electromyography shows a mixed pattern with both short-duration and long-duration motor unit potentials and abundant fibrillation potentials. He completed 6 months of prednisone at 1 mg/kg daily followed by 3 months of intravenous immunoglobulin with no improvement and continued decline. Muscle biopsy shows endomysial inflammation with CD8-positive T cells surrounding and invading morphologically non-necrotic fibers, scattered fibers containing rimmed vacuoles, and congophilic inclusions with apple-green birefringence; electron microscopy shows 15 to 18 nm tubulofilamentous inclusions.',
 labs:[['Duration','5 years, progressive'],['Quadriceps strength','3/5'],['Finger flexor strength','3/5'],['Creatine kinase','620 U/L'],['Myositis-specific antibodies','Negative'],['Anti-cNT1A antibody','Positive'],['Response to corticosteroids','None'],['Response to immunoglobulin','None'],['Biopsy','Rimmed vacuoles, CD8 invasion of intact fibers'],['Congo red','Positive with birefringence']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Dermatomyositis', 'Dermatomyositis has a rash and perifascicular atrophy with perimysial CD4 inflammation.'],
  ['Steroid myopathy', 'Steroid myopathy has normal CK and no inflammation on biopsy.'],
  ['Myasthenia gravis', 'Myasthenia causes fatigable weakness with normal CK.'],
  ['Amyotrophic lateral sclerosis', 'ALS has fasciculations and upper motor neuron signs, not inflammatory myopathy.'],
  ['Inclusion body myositis', 'Correct. Inclusion body myositis is the most common acquired myopathy after age 50. It affects quadriceps and finger flexors asymmetrically, progresses slowly, and responds poorly to steroids. Biopsy: endomysial CD8 T cells, rimmed vacuoles, amyloid inclusions. Anti-cN1A may be positive.'],
  ['Polymyositis', 'Polymyositis causes symmetric proximal weakness, higher CK, and usually responds to steroids.']
 ], a:4,
 k:'Inclusion body myositis: age >50, quadriceps and finger flexor weakness, slow, steroid-resistant; biopsy shows rimmed vacuoles, amyloid, CD8 endomysial inflammation. Polymyositis: proximal, CD8 endomysial, responds to steroids.'
},
{
 id:'ms42', s:'Musculoskeletal', d:'Anatomy',
 q:'A 7-year-old boy falls from monkey bars onto his outstretched right hand. In the emergency department, his elbow is swollen and deformed. X-rays show a displaced extension-type supracondylar fracture of the humerus, with the distal fragment displaced posteriorly. Before reduction, his radial pulse is weak, his hand is pale, and he cannot make an "OK" sign: he cannot flex the tip of his thumb or the tip of his index finger, though sensation over the palm and fingers is normal. The fracture is reduced and pinned that night. The next morning, he has severe forearm pain that is worse when the nurse passively extends his fingers, and the forearm is tense.',
 ask:'Which structures were most likely injured by the fracture, and what complication developed?',
 c:[
  ['The musculocutaneous nerve; loss of elbow flexion', 'This nerve is not typically injured by supracondylar fractures.'],
  ['The ulnar nerve and the radial artery; carpal tunnel syndrome', 'The ulnar nerve is more at risk in flexion-type fractures and medial pinning, and this picture is not carpal tunnel syndrome.'],
  ['The median nerve at the wrist; thenar atrophy', 'Sensation is normal, pointing to the anterior interosseous branch, not the main median nerve at the wrist.'],
  ['No nerve; the findings are from pain alone', 'Specific loss of thumb and index flexion with normal sensation indicates anterior interosseous nerve injury.'],
  ['The brachial artery and the anterior interosseous branch of the median nerve; forearm compartment syndrome, which can lead to Volkmann ischemic contracture if not treated with fasciotomy', 'Correct. In extension-type supracondylar fractures, the proximal fragment\'s sharp edge is driven forward into the antecubital fossa, injuring the brachial artery and the median nerve, especially its anterior interosseous branch (motor only: flexor pollicis longus, lateral flexor digitorum profundus, pronator quadratus), which prevents the "OK" sign without sensory loss. Ischemia and swelling can cause compartment syndrome; pain on passive finger extension is an early sign, and emergency fasciotomy prevents muscle necrosis and fibrotic contracture of the forearm flexors (Volkmann).'],
  ['The radial nerve in the spiral groove; wrist drop', 'Radial nerve injury causes wrist drop, not loss of the OK sign.'],
  ['The axillary nerve; deltoid weakness', 'The axillary nerve is injured with surgical neck fractures or shoulder dislocation.']
 ], a:4,
 k:'Supracondylar humerus fracture (child, extension type): brachial artery + median/anterior interosseous nerve (no OK sign, no sensory loss); compartment syndrome → fasciotomy; else Volkmann contracture.'
},
{
 id:'ms43', s:'Musculoskeletal', d:'Pathology',
 q:'A 68-year-old woman develops sudden severe mid-thoracic back pain while lifting a laundry basket, with no fall and no other injury; the pain is worse on sitting up and on coughing and eases when she lies flat. She reached menopause at 48, has never used hormone therapy, has smoked 15 cigarettes a day for 40 years, drinks 3 units of alcohol most evenings, weighs 48 kg with a body mass index of 18.5 kg/m², exercises little and has a maternal history of hip fracture at 72. She takes no corticosteroid, anticonvulsant, proton pump inhibitor or aromatase inhibitor. Examination shows marked thoracic kyphosis, tenderness on percussion over T12, a loss of 4 cm in measured height compared with her documented adult height, a rib-to-pelvis distance of one fingerbreadth, and a normal neurologic examination of the lower limbs with intact perineal sensation and sphincter tone. Radiographs of the thoracolumbar spine show an anterior wedge compression deformity of T12 with 35% loss of anterior vertebral height, generalized increased radiolucency of the vertebral bodies with accentuation of the vertical trabeculae, and no lytic lesion, no pedicle destruction, no paraspinal mass and no disc space narrowing. Dual-energy x-ray absorptiometry gives a T-score of −3.1 at the femoral neck and −3.4 at the lumbar spine. Serum calcium, phosphate, alkaline phosphatase, albumin, creatinine, parathyroid hormone, 25-hydroxyvitamin D, thyroid-stimulating hormone, serum protein electrophoresis, 24-hour urinary calcium and tissue transglutaminase antibodies are all normal, and bone biopsy, had it been performed, would be expected to show reduced trabecular volume with normally mineralized osteoid.',
 labs:[['Femoral neck T-score','−3.1'],['Lumbar spine T-score','−3.4'],['Height loss','4 cm'],['Calcium and phosphate','Normal'],['Alkaline phosphatase','Normal'],['Parathyroid hormone','Normal'],['25-hydroxyvitamin D','Normal'],['Serum protein electrophoresis','Normal'],['24-hour urinary calcium','Normal'],['Radiograph','T12 wedge compression, no lytic lesion']],
 ask:'Which mechanism best explains her bone loss?',
 c:[
  ['Excess PTH from a parathyroid adenoma', 'PTH and calcium are normal.'],
  ['Infiltration by plasma cells causing lytic lesions', 'Myeloma is less likely with normal SPEP and calcium.'],
  ['Impaired mineralization of osteoid from vitamin D deficiency', 'Osteomalacia has low calcium or phosphate and high ALP.'],
  ['Disorganized bone remodeling with mosaic pattern', 'Paget disease has very high ALP.'],
  ['Failure of osteoclasts to resorb bone', 'This describes osteopetrosis, with dense brittle bone.'],
  ['Loss of estrogen increases osteoclast activity (through RANKL) so bone resorption exceeds formation, with normal mineralization', 'Correct. Postmenopausal osteoporosis: estrogen loss raises RANKL and IL-6 and lowers OPG, increasing osteoclast activity and reducing trabecular bone mass. Calcium, phosphate, ALP and PTH are normal. Vertebral compression fractures are common. Treatment includes bisphosphonates, denosumab, and calcium and vitamin D.']
 ], a:5,
 k:'Osteoporosis: ↓bone mass with normal mineralization; labs normal. Postmenopausal: estrogen loss → ↑RANKL/osteoclasts. DEXA T-score ≤ −2.5. Treat bisphosphonates, denosumab, teriparatide.'
},
{
 id:'ms44', s:'Musculoskeletal', d:'Anatomy',
 q:'A 23-year-old man falls onto his outstretched right hand while skateboarding. He has pain on the thumb side of the wrist. There is tenderness in the depression between the tendons of extensor pollicis longus and extensor pollicis brevis. Initial wrist radiographs are read as normal. He is not given a splint and returns 4 months later with persistent wrist pain. Repeat imaging shows a fracture through the waist of a carpal bone with sclerosis and collapse of its proximal fragment.',
 ask:'Why is the proximal fragment of this bone at particular risk of necrosis?',
 c:[
  ['The fracture usually involves the lunate, which dislocates into the carpal tunnel', 'Lunate dislocation can compress the median nerve, but snuffbox tenderness points to the scaphoid.'],
  ['Its proximal pole is covered by the transverse carpal ligament, which compresses vessels', 'The transverse carpal ligament forms the roof of the carpal tunnel and does not supply the scaphoid.'],
  ['It is a sesamoid bone with no direct blood supply', 'The pisiform is the sesamoid carpal bone.'],
  ['Its blood supply enters at the distal pole and flows backward to the proximal pole, so a waist fracture cuts off the proximal fragment', 'Correct. The scaphoid is the most commonly fractured carpal bone (fall on outstretched hand, anatomic snuffbox tenderness). The dorsal branches of the radial artery enter distally, so waist fractures can cause avascular necrosis of the proximal pole and nonunion. Initial radiographs may be normal: immobilize in a thumb spica splint and repeat imaging or MRI.'],
  ['It is supplied only by the ulnar artery, which is often injured', 'The scaphoid is supplied by branches of the radial artery.'],
  ['Its blood supply comes from the median nerve vasa nervorum', 'This is not a source of bone blood supply.']
 ], a:3,
 k:'Scaphoid fracture: FOOSH, anatomic snuffbox tenderness, early films may be normal. Retrograde blood supply (radial artery, distal entry) → proximal pole AVN and nonunion. Treat with thumb spica.'
},
{
 id:'ms45', s:'Musculoskeletal', d:'Physiology',
 q:'In a laboratory study, strips of rat aortic smooth muscle are attached to a force transducer. Adding phenylephrine causes a slow, sustained contraction. Pretreating the strips with a drug that raises cyclic GMP (for example, a nitric oxide donor) markedly weakens the contraction. A second drug that inhibits Rho kinase also weakens it. Removing calcium from the bath and adding a calcium chelator abolishes the response. The results are shown.',
 ex:[{t:'bar',title:'Peak tension after phenylephrine',cats:['Control','NO donor','Rho kinase inhibitor','No calcium'],series:[{name:'Tension (% of control)',vals:[100,35,45,5]}],y:{label:'% of control',min:0,max:120,step:20}}],
 ask:'In these cells, which event directly allows the myosin cross-bridge to cycle?',
 c:[
  ['Calcium release through ryanodine receptors activated by dihydropyridine receptors physically', 'Mechanical coupling is typical of skeletal muscle.'],
  ['Dephosphorylation of myosin light chains by myosin phosphatase', 'Phosphatase activity causes relaxation.'],
  ['ATP binding to myosin heads, which attaches myosin to actin', 'ATP binding releases myosin from actin.'],
  ['Increased cyclic AMP activating MLCK', 'cAMP via PKA phosphorylates and inhibits MLCK, causing relaxation.'],
  ['Phosphorylation of the myosin regulatory light chain by calcium-calmodulin–activated myosin light-chain kinase', 'Correct. In smooth muscle, calcium binds calmodulin, which activates MLCK. MLCK phosphorylates the myosin light chain, allowing cross-bridge cycling. Myosin light-chain phosphatase reverses this; cGMP/PKG activates the phosphatase (relaxation), while Rho kinase inhibits it (calcium sensitization). Smooth muscle has no troponin.'],
  ['Calcium binding to troponin C, which moves tropomyosin', 'This regulates skeletal and cardiac muscle.']
 ], a:4,
 k:'Smooth muscle contraction: Ca2+–calmodulin → MLCK → myosin light chain phosphorylation → cross-bridge cycling. Relaxation: MLC phosphatase (↑ by NO/cGMP). Rho kinase inhibits phosphatase. No troponin.'
},
{
 id:'ms46', s:'Musculoskeletal', d:'Pathology',
 q:'A 6-year-old boy has had several fractures from minor falls. He has an enlarged head, crowded teeth, and has had recurrent infections. His vision has worsened and he has facial weakness on the left. Examination shows a large liver and spleen and pale skin. Radiographs show diffusely dense, chalky bones without a marrow cavity, with a "bone-in-bone" appearance in the vertebrae. His parents are related.',
 labs:[['Hemoglobin','8.4 g/dL'],['White cells','3,200/μL'],['Platelets','78,000/μL'],['Calcium','8.6 mg/dL'],['Phosphate','4.2 mg/dL'],['Nucleated red cells on smear','Present']],
 ask:'Which mechanism underlies his condition?',
 c:[
  ['FGFR3 gain of function', 'Achondroplasia causes short limbs and normal bone density.'],
  ['Excess osteoclast activity from high PTH', 'Hyperparathyroidism causes bone loss and high calcium.'],
  ['Osteoclasts cannot acidify the resorption pit, often from carbonic anhydrase II or proton pump mutations, so bone is not resorbed', 'Correct. Osteopetrosis (marble bone disease) results from defective osteoclast function (carbonic anhydrase II, TCIRG1, CLCN7). Bone is dense but brittle. Marrow space is filled, causing pancytopenia and extramedullary hematopoiesis (hepatosplenomegaly). Narrow foramina compress cranial nerves. Stem cell transplant can cure it because osteoclasts arise from monocytes.'],
  ['Defective type I collagen synthesis', 'Osteogenesis imperfecta causes fractures with blue sclerae and thin bones.'],
  ['Disordered remodeling caused by excess osteoclasts followed by osteoblasts', 'Paget disease occurs in older adults.'],
  ['Mineralization failure from vitamin D deficiency', 'Rickets causes soft bones and bowing.']
 ], a:2,
 k:'Osteopetrosis: failed osteoclast resorption (carbonic anhydrase II, proton pump, CLCN7) → dense brittle bone, pancytopenia, extramedullary hematopoiesis, cranial nerve palsies, bone-in-bone. Treat with stem cell transplant.'
},
{
 id:'ms47', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 44-year-old woman has rheumatoid arthritis that remains active despite methotrexate. Her rheumatologist plans to add a monoclonal antibody that binds a cytokine made by macrophages that drives synovial inflammation and granuloma maintenance. Before the drug is started, an interferon-gamma release assay is ordered. She was born in the Philippines and had a BCG vaccine. The assay is positive and chest radiograph shows a calcified nodule in the right upper lobe.',
 labs:[['ESR','52 mm/h'],['CRP','28 mg/L'],['Interferon-gamma release assay','Positive'],['Hepatitis B surface antigen','Negative'],['HIV','Negative']],
 ask:'Why is this result important before starting the drug?',
 c:[
  ['Blocking TNF-alpha impairs granuloma maintenance and can reactivate latent tuberculosis, so latent infection should be treated first', 'Correct. TNF-alpha inhibitors (infliximab, adalimumab, etanercept) are used for RA, IBD, psoriasis and ankylosing spondylitis. TNF keeps granulomas intact, so these drugs can reactivate latent TB (often extrapulmonary) and also hepatitis B, and raise fungal infection risk. Screen with IGRA or skin test and treat latent TB first. The IGRA is not affected by BCG.'],
  ['The IGRA is falsely positive because of BCG vaccination, so no action is needed', 'IGRAs use antigens absent from BCG, so this is a true positive.'],
  ['The drug activates T cells and worsens autoimmunity', 'TNF blockers suppress immune responses.'],
  ['The drug causes pulmonary fibrosis that would worsen the lung nodule', 'Methotrexate can cause pneumonitis, but this is not the reason for TB screening.'],
  ['The drug depletes B cells, causing progressive multifocal leukoencephalopathy', 'This is a risk of rituximab.'],
  ['The drug blocks IL-6 and causes hepatitis B reactivation', 'IL-6 blockers (tocilizumab) are a different class; TNF blockers are the concern here.']
 ], a:0,
 k:'TNF-alpha inhibitors (infliximab, adalimumab, certolizumab, golimumab, etanercept decoy receptor): screen for latent TB (reactivation, often disseminated) and HBV before starting; also fungal infections.'
},
{
 id:'ne48', s:'Neurology', d:'Pathology',
 q:'A 66-year-old man has cardiac arrest during heart surgery and has a prolonged period of low blood pressure before circulation is restored. After he wakes, he can move his hands and feet but cannot lift his arms at the shoulders or flex his hips well. He has trouble recognizing objects he sees and has some visual field loss. Sensation in his face and hands is preserved. MRI shows wedge-shaped areas of infarction at the borders between the territories of the anterior and middle cerebral arteries and between the middle and posterior cerebral arteries on both sides.',
 ask:'Which mechanism best explains the location of these infarcts?',
 c:[
  ['Lipohyalinosis of small penetrating arteries', 'This causes small lacunar infarcts in deep structures.'],
  ['Basilar artery occlusion', 'This causes brainstem signs and locked-in syndrome.'],
  ['Thrombosis of the superior sagittal sinus', 'Venous infarcts cross arterial territories and are often hemorrhagic.'],
  ['An embolus blocking the middle cerebral artery stem', 'This causes contralateral face and arm weakness with aphasia or neglect on one side.'],
  ['Vasospasm after subarachnoid hemorrhage', 'This occurs days after aneurysm rupture.'],
  ['Global low perfusion damages the zones at the far ends of two adjacent arterial territories, where perfusion pressure is lowest', 'Correct. Watershed (border zone) infarcts occur with systemic hypotension. The ACA–MCA border zone supplies proximal arm and leg ("man in a barrel"); the MCA–PCA border zone causes higher visual processing deficits. The hippocampus (CA1), Purkinje cells and cortical layers 3, 5 and 6 are also very sensitive to hypoxia.']
 ], a:5,
 k:'Watershed infarcts: systemic hypotension → ACA–MCA border (bilateral proximal arm/leg weakness, "man in a barrel") and MCA–PCA border (higher-order visual deficits). Most sensitive neurons: hippocampal CA1, Purkinje cells, neocortex.'
},
{
 id:'ne49', s:'Neurology', d:'Behavioral science',
 q:'A 28-year-old medical resident takes part in a sleep study. After a normal baseline night, he stays awake for 36 hours and then is allowed to sleep. Polysomnography on the recovery night is compared with baseline. During the period of sleep deprivation he had trouble concentrating, slower reaction times and brief lapses into microsleep.',
 ex:[{t:'bar',title:'Minutes in each stage',cats:['N1','N2','N3 (slow-wave)','REM'],series:[{name:'Baseline night',vals:[30,220,80,100]},{name:'Recovery night',vals:[15,190,150,110]}],y:{label:'Minutes',min:0,max:250,step:50}}],
 ask:'Which statement best explains the change in his first recovery night?',
 c:[
  ['Slow-wave sleep increases because of high melatonin', 'Melatonin regulates timing, not the slow-wave rebound.'],
  ['N1 sleep increases to restore memory', 'N1 decreased.'],
  ['REM sleep decreases because of high adenosine', 'REM did not decrease, and adenosine promotes non-REM sleep.'],
  ['Slow-wave sleep rebounds first, reflecting the homeostatic need for sleep that builds up with time awake', 'Correct. Sleep pressure (process S, linked to adenosine buildup) rises with time awake. After total deprivation, N3 (slow-wave, delta waves) rebounds first; REM rebound follows, especially after REM-selective deprivation. Deprivation impairs attention and reaction time. Caffeine blocks adenosine receptors.'],
  ['Sleep becomes more fragmented with more awakenings', 'Recovery sleep is usually deeper and more consolidated.'],
  ['The circadian clock in the suprachiasmatic nucleus has reset by 12 hours', 'The circadian process is separate from sleep pressure and did not shift.']
 ], a:3,
 k:'Sleep deprivation: ↑adenosine (homeostatic drive) → slow-wave (N3) rebound first, then REM rebound. N3 = delta waves; REM = beta-like EEG, atonia. SCN controls circadian timing via melatonin.'
},
{
 id:'ne50', s:'Neurology', d:'Physiology',
 q:'Researchers inject several substances into the bloodstream of laboratory mice and measure how much reaches brain tissue after 30 minutes. A small lipid-soluble molecule enters quickly. Glucose enters readily. A large charged dye stays in blood vessels of most of the brain but does stain tissue near the floor of the fourth ventricle and the hypothalamus. Electron microscopy of most brain capillaries shows endothelial cells joined by continuous tight junctions surrounded by astrocyte foot processes.',
 ask:'Which statement best explains why glucose enters the brain while the dye does not?',
 c:[
  ['Glucose passes through gaps between endothelial cells', 'Brain capillaries have no gaps; tight junctions seal them.'],
  ['Glucose crosses the endothelium on specific carrier proteins (GLUT1), while the tight junctions block passive passage of large charged molecules', 'Correct. The blood-brain barrier is formed by endothelial tight junctions, a basement membrane and astrocyte foot processes. Lipid-soluble molecules diffuse through; glucose and amino acids use carriers (GLUT1). The area postrema (vomiting center) and hypothalamic organs (OVLT, median eminence) lack a barrier so they can sense blood contents.'],
  ['Choroid plexus epithelium blocks the dye throughout the brain', 'The choroid plexus forms the blood-CSF barrier, not the capillary barrier described.'],
  ['Glucose enters by pinocytosis, which is common in brain endothelium', 'Brain endothelium has very little transcytosis.'],
  ['Astrocytes actively pump the dye back into blood', 'The main barrier is endothelial tight junctions.'],
  ['The dye is too lipid-soluble to cross membranes', 'Lipid solubility would increase entry; the dye is charged.']
 ], a:1,
 k:'Blood-brain barrier: endothelial tight junctions + basement membrane + astrocyte foot processes. Lipid-soluble molecules diffuse; glucose uses GLUT1. Circumventricular organs (area postrema, OVLT) lack a BBB.'
},
{
 id:'ne51', s:'Neurology', d:'Pathology',
 q:'A 71-year-old man has had three episodes in the past month of sudden loss of vision in his right eye, "like a shade coming down," each lasting about 5 minutes. Yesterday he had 20 minutes of weakness and clumsiness in his left hand. He has hypertension, diabetes and smokes. A bruit is heard over the right side of his neck. Brain MRI shows no infarct. Duplex ultrasound and CT angiography show an 80% stenosis of the right internal carotid artery with an ulcerated plaque.',
 labs:[['LDL cholesterol','162 mg/dL'],['Hemoglobin A1c','7.8%'],['ECG','Sinus rhythm']],
 ask:'Which mechanism most likely caused his episodes?',
 c:[
  ['Vertebrobasilar insufficiency', 'This would cause vertigo and bilateral vision symptoms, not monocular loss.'],
  ['Emboli from an atherosclerotic plaque in the internal carotid artery traveling to the ophthalmic and middle cerebral arteries', 'Correct. Transient monocular vision loss (amaurosis fugax, ophthalmic artery emboli) and transient contralateral hand weakness (MCA) point to carotid disease on the same side as the eye. A TIA has no infarct on imaging. Symptomatic stenosis of 70–99% benefits from carotid endarterectomy, plus antiplatelet drugs and statins.'],
  ['Emboli from the left atrium due to atrial fibrillation', 'He is in sinus rhythm, and the carotid lesion explains both events.'],
  ['Retinal migraine', 'This occurs in younger people with headache.'],
  ['Giant cell arteritis of the temporal artery', 'GCA causes headache, jaw pain and high ESR in older adults.'],
  ['Small vessel lipohyalinosis in the internal capsule', 'This would not cause monocular vision loss.']
 ], a:1,
 k:'Carotid stenosis TIA: amaurosis fugax (ipsilateral eye) + contralateral hemiparesis. Symptomatic 70–99% stenosis → carotid endarterectomy. TIA = no infarct on imaging.'
},
{
 id:'ne52', s:'Neurology', d:'Anatomy',
 q:'A 68-year-old man trips and falls forward, striking his chin on the ground and forcing his neck backward. He has known cervical spondylosis. He now has marked weakness of both arms and hands, while his legs are only mildly weak. He has burning pain in his arms and loss of pain and temperature sensation over his shoulders and arms. He has some difficulty urinating. Radiographs show no fracture. MRI shows narrowing of the spinal canal at C4–C6 with spinal cord swelling.',
 ask:'Which structures are most involved, and why are the arms worse than the legs?',
 c:[
  ['The dorsal columns only', 'This causes loss of vibration and position sense without weakness.'],
  ['The anterior two-thirds of the cord, sparing the dorsal columns', 'Anterior cord syndrome causes paralysis and pain loss below the lesion in both arms and legs.'],
  ['Central cord fibers, including the medial (arm) parts of the corticospinal tracts and crossing spinothalamic fibers', 'Correct. Central cord syndrome follows hyperextension in older adults with cervical spondylosis. Damage to the central gray matter and the most medial parts of the lateral corticospinal tracts (which carry arm fibers, with leg fibers placed laterally) causes greater weakness in the arms. Crossing spinothalamic fibers give a cape-like loss of pain and temperature.'],
  ['One side of the cord', 'Brown-Séquard syndrome causes ipsilateral weakness and contralateral pain loss.'],
  ['The cauda equina', 'This is below L1 and affects the legs and saddle region.'],
  ['Peripheral nerve roots at C5–C8', 'Root damage would not cause bladder dysfunction or leg weakness.']
 ], a:2,
 k:'Central cord syndrome: hyperextension in elderly with spondylosis (or syringomyelia); arms > legs weakness (arm fibers medial in corticospinal tract), cape-like pain/temperature loss, variable bladder dysfunction.'
},
{
 id:'ne53', s:'Neurology', d:'Microbiology',
 q:'A 6-year-old boy in a region with low vaccination rates develops fever, sore throat and headache, followed 3 days later by severe muscle pain and weakness of his right leg. Examination shows a floppy, weak right leg with absent reflexes and no sensory loss. His left leg and arms are normal. Weeks later, the leg has visible muscle wasting and fasciculations. CSF shows a mild increase in lymphocytes with normal glucose. Stool is positive for an RNA virus.',
 ask:'Which cells are damaged by this virus?',
 c:[
  ['Lower motor neurons in the anterior horn of the spinal cord', 'Correct. Poliovirus (picornavirus, fecal–oral) replicates in the oropharynx and gut, spreads by blood and infects anterior horn motor neurons. It causes asymmetric flaccid paralysis with loss of reflexes, atrophy and fasciculations, but normal sensation. Prevented by inactivated (Salk) or oral live (Sabin) vaccine.'],
  ['The neuromuscular junction', 'Botulism causes descending, symmetric paralysis with cranial nerve signs.'],
  ['Upper motor neurons in the cortex', 'Upper motor neuron damage causes spasticity and hyperreflexia.'],
  ['Dorsal root ganglion neurons', 'This would cause sensory loss.'],
  ['Schwann cells of peripheral nerves', 'Guillain-Barré syndrome is symmetric, ascending and demyelinating.'],
  ['Oligodendrocytes', 'Damage to oligodendrocytes causes CNS demyelination.']
 ], a:0,
 k:'Poliovirus: picornavirus, fecal–oral; destroys anterior horn cells → asymmetric flaccid paralysis, areflexia, atrophy, fasciculations, normal sensation; lymphocytic CSF.'
},
{
 id:'ne54', s:'Neurology', d:'Pathology',
 q:'A 29-year-old woman has had blurred vision and pain on moving her left eye for 4 days. Two years ago she had numbness of her right leg that resolved over a month. Examination shows a left relative afferent pupillary defect and decreased color vision in that eye. When she bends her neck forward, she feels an electric shock down her spine. MRI shows several oval white matter lesions perpendicular to the lateral ventricles and one enhancing lesion. CSF has oligoclonal bands not present in serum.',
 labs:[['CSF white cells','8/μL (lymphocytes)'],['CSF protein','48 mg/dL'],['CSF IgG index','High'],['Aquaporin-4 antibody','Negative'],['Vitamin B12','Normal']],
 ask:'Which process best explains her disease?',
 c:[
  ['Peripheral nerve demyelination by molecular mimicry', 'Guillain-Barré syndrome affects peripheral nerves.'],
  ['Inherited defect in a peroxisomal transporter', 'Adrenoleukodystrophy affects boys with adrenal insufficiency.'],
  ['Viral destruction of oligodendrocytes in an immunosuppressed host', 'This describes PML.'],
  ['Antibodies against aquaporin-4 on astrocytes', 'This causes neuromyelitis optica; the antibody is negative.'],
  ['Autoreactive T cells and antibodies attacking CNS myelin, causing demyelinating plaques with relative axon sparing that are separated in time and space', 'Correct. Multiple sclerosis: autoimmune CNS demyelination (oligodendrocyte myelin) with periventricular plaques (Dawson fingers), optic neuritis, internuclear ophthalmoplegia, Lhermitte sign and Uhthoff phenomenon. CSF shows oligoclonal IgG bands. Acute attacks: high-dose steroids; disease-modifying therapy reduces relapses.'],
  ['Deficiency of arylsulfatase A', 'Metachromatic leukodystrophy is an inherited childhood disorder.']
 ], a:4,
 k:'MS: autoimmune CNS demyelination, lesions separated in time and space; optic neuritis, INO, Lhermitte sign; periventricular plaques; oligoclonal bands. NMO: aquaporin-4 antibody (astrocytes).'
},
{
 id:'ne55', s:'Neurology', d:'Physiology',
 q:'A 54-year-old man is brought to the emergency department after a fall from a ladder. He was talking initially but became drowsy over 2 hours. CT shows a large lens-shaped epidural hematoma with midline shift. His vital signs over the next hour are shown. He now has a dilated, nonreactive right pupil and irregular breathing.',
 ex:[{t:'table',title:'Vital signs',head:['Time','BP (mm Hg)','Heart rate (/min)','Respirations (/min)'],rows:[['Arrival','148/86','88','16'],['30 min','176/82','68','14'],['60 min','210/78','48','8, irregular']]}],
 ask:'Which mechanism best explains the rise in blood pressure?',
 c:[
  ['Spinal shock with loss of sympathetic tone', 'Spinal shock causes hypotension and bradycardia.'],
  ['Pain from the head injury activates the sympathetic system', 'Pain causes tachycardia, not bradycardia.'],
  ['Loss of baroreceptor function from vagus nerve injury', 'Baroreceptors are intact and produce the bradycardia.'],
  ['Hypovolemia from blood loss into the skull', 'The skull cannot hold enough blood to cause hypovolemia.'],
  ['Release of ADH causing volume overload', 'ADH effects take hours and would not explain this pattern.'],
  ['Rising intracranial pressure lowers cerebral perfusion, so brainstem ischemia triggers a sympathetic surge to raise arterial pressure', 'Correct. Cerebral perfusion pressure = mean arterial pressure − intracranial pressure. As ICP rises, brainstem ischemia triggers sympathetic activation and hypertension; baroreceptors then cause reflex bradycardia. With brainstem compression, breathing becomes irregular (Cushing triad). Uncal herniation compresses CN III (dilated pupil).']
 ], a:5,
 k:'Cushing reflex: ↑ICP → ↓CPP → brainstem ischemia → sympathetic hypertension → baroreceptor bradycardia; irregular respirations. CPP = MAP − ICP.'
},
{
 id:'ne56', s:'Neurology', d:'Histology',
 q:'A 42-year-old architect presents after a first generalized tonic-clonic seizure witnessed at work, preceded by a 30-second sensation of an unpleasant metallic smell. For the past year he has had intermittent dull left frontal headaches, worse on waking, which he attributed to stress, and his wife reports that he has seemed slightly slowed and short-tempered over several months. He has no fever, weight loss, night sweats or focal weakness, no history of head trauma, cancer or immunosuppression, and he takes no medications. On examination he is alert and fully oriented with a normal fundus, intact cranial nerves, full strength and normal coordination, though he performs slightly below expectation on a verbal fluency task. MRI of the brain shows a 4.5 cm expansile mass centered in the left frontal cortex and extending into the subcortical white matter, with blurring of the gray-white junction, T2 hyperintensity, minimal surrounding edema, little or no contrast enhancement, and coarse chunky foci of susceptibility artifact on gradient-echo sequences; CT confirms dense, nodular intratumoral calcification. He undergoes gross total resection. Histologic sections show sheets of monotonous cells with uniformly round nuclei, delicate chromatin and conspicuous perinuclear clearing created by fixation artifact, giving a \'fried egg\' appearance, embedded in a dense network of fine, branching, arborizing capillaries resembling chicken wire; there are scattered microcalcifications, occasional perineuronal satellitosis and subpial accumulation of tumor cells, with fewer than 2 mitoses per 10 high-power fields, no microvascular proliferation and no necrosis. Molecular testing shows a canonical IDH1 R132H mutation with whole-arm codeletion of 1p and 19q, a TERT promoter mutation, and retained ATRX expression with no p53 overexpression.',
 labs:[['Tumor location','left frontal cortex and white matter'],['Tumor size','4.5 cm'],['Calcification','coarse, nodular on CT'],['Contrast enhancement','minimal'],['Histology','round nuclei, perinuclear halos'],['Vasculature','fine branching \'chicken-wire\' capillaries'],['Mitoses','<2 per 10 HPF'],['IDH1','R132H mutant'],['1p/19q','whole-arm codeletion'],['ATRX / p53','retained / not overexpressed']],
 ask:'Which tumor is most likely?',
 c:[
  ['Ependymoma', 'This forms perivascular pseudorosettes, often in the fourth ventricle.'],
  ['Metastatic renal cell carcinoma', 'Clear cell RCC has clear cells but no 1p/19q codeletion or IDH mutation.'],
  ['Pilocytic astrocytoma', 'This is a childhood cerebellar tumor with Rosenthal fibers.'],
  ['Oligodendroglioma', 'Correct. Oligodendrogliomas are slow-growing, often frontal, and present with seizures. They are calcified, with "fried egg" cells (clear perinuclear halo) and "chicken-wire" capillaries. Diagnosis requires IDH mutation and 1p/19q codeletion, which also predicts better response to chemotherapy.'],
  ['Meningioma', 'Meningiomas are dural-based with whorls and psammoma bodies.'],
  ['Glioblastoma', 'Glioblastoma has pseudopalisading necrosis and is usually IDH wild-type.']
 ], a:3,
 k:'Oligodendroglioma: adult frontal lobe, seizures, calcified; "fried egg" cells, chicken-wire capillaries; IDH mutant + 1p/19q codeletion.'
},
{
 id:'ne57', s:'Neurology', d:'Pathology',
 q:'A 43-year-old man with HIV infection diagnosed 9 years ago, who stopped antiretroviral therapy 2 years ago after losing insurance and has not attended clinic since, presents with 6 weeks of progressive neurologic decline. His partner reports that he first became clumsy with the right hand, dropping utensils and mis-keying his phone, then developed a dragging right foot, and over the past 3 weeks has had increasing difficulty finding words, substituting \'the thing\' for common objects and pausing mid-sentence; he has also become apathetic. He has had no fever, no headache, no neck stiffness, no seizures, no visual loss and no weight loss, and the deficits have accumulated steadily without fluctuation or remission. He takes no immunomodulatory agents such as natalizumab or rituximab, and has had no transplant. On examination he is afebrile and alert, with a fluent but anomic aphasia and preserved comprehension, a right homonymous visual field defect on confrontation, 4 out of 5 strength in the right arm with right-sided hyperreflexia and an extensor right plantar response, and right-sided dysmetria out of proportion to weakness; there is no papilledema, no meningismus and no rash. MRI shows multiple asymmetric, confluent areas of T2 and FLAIR hyperintensity in the subcortical and periventricular white matter of the left frontal and parietal lobes extending into the subcortical U fibers and across the splenium, with scalloped margins abutting the cortex, no mass effect, no midline shift, no surrounding edema and no contrast enhancement; the overlying cortex and the basal ganglia are spared. Cerebrospinal fluid shows 3 lymphocytes/µL, a protein of 44 mg/dL, normal glucose, negative Gram stain, bacterial and fungal cultures, negative cryptococcal antigen and negative toxoplasma PCR, and a positive quantitative PCR for a polyomavirus.',
 labs:[['CD4 count','54/mm³'],['HIV RNA','380,000 copies/mL'],['CSF cells / protein','3/µL / 44 mg/dL'],['CSF cryptococcal antigen','negative'],['CSF toxoplasma PCR','negative'],['CSF polyomavirus PCR','positive'],['MRI','asymmetric non-enhancing white matter lesions'],['Mass effect','absent'],['U fibers','involved'],['Course','steady progression over 6 weeks']],
 ask:'Which process best explains his findings?',
 c:[
  ['Cryptococcal meningitis', 'This causes headache and high opening pressure.'],
  ['HIV-associated neurocognitive disorder', 'This causes diffuse cognitive decline, not focal asymmetric deficits.'],
  ['Reactivation of JC virus that destroys oligodendrocytes, causing demyelination', 'Correct. Progressive multifocal leukoencephalopathy occurs in profound immunosuppression (AIDS, natalizumab, rituximab). JC virus infects oligodendrocytes, causing nonenhancing white matter lesions without mass effect and rapidly progressive focal deficits. Restoring immunity (ART) is the main treatment.'],
  ['Primary CNS lymphoma', 'This is usually a single enhancing lesion with positive EBV in CSF.'],
  ['Cytomegalovirus ventriculitis', 'CMV causes periventricular enhancement and confusion.'],
  ['Toxoplasma infection causing ring-enhancing abscesses', 'Toxoplasmosis produces ring-enhancing lesions with mass effect, and IgG is negative.']
 ], a:2,
 k:'PML: JC virus reactivation (AIDS, natalizumab, rituximab) destroys oligodendrocytes → nonenhancing multifocal white matter lesions, no mass effect. Treat by restoring immunity.'
},
{
 id:'ne58', s:'Neurology', d:'Anatomy',
 q:'Two patients are seen in the same clinic. Patient 1, a 34-year-old woman, woke up with drooping of the entire left side of her face. She cannot close her left eye or wrinkle her left forehead, sounds are unusually loud in her left ear, and food tastes strange. Patient 2, a 70-year-old man, had a stroke affecting the right motor cortex. He has drooping of the left lower face but can wrinkle his forehead and close both eyes.',
 ask:'Which statement best explains why forehead movement is spared in patient 2?',
 c:[
  ['The forehead muscles are supplied by the trigeminal nerve', 'The trigeminal nerve supplies muscles of chewing; the facial nerve supplies the forehead.'],
  ['The stroke damaged the facial nerve after it left the brainstem', 'This would cause whole-face weakness.'],
  ['The forehead is supplied by the oculomotor nerve', 'The oculomotor nerve lifts the eyelid but does not wrinkle the forehead.'],
  ['The upper face motor neurons receive input from both cerebral hemispheres, while the lower face receives input mainly from the opposite hemisphere', 'Correct. The part of the facial nucleus that supplies the forehead gets bilateral corticobulbar input, so an upper motor neuron lesion (stroke) spares the forehead and affects only the contralateral lower face. A lower motor neuron lesion (Bell palsy, CN VII) paralyzes the whole ipsilateral face and may cause hyperacusis (stapedius), loss of taste (chorda tympani) and dry eye.'],
  ['Patient 2 has a lesion of the facial nucleus in the pons', 'Nuclear lesions cause whole-face weakness on the same side.'],
  ['The upper face receives only input from the same hemisphere', 'Upper face input is bilateral.']
 ], a:3,
 k:'Facial palsy: UMN lesion (stroke) → contralateral lower face only (forehead spared, bilateral input). LMN lesion (Bell palsy) → whole ipsilateral face ± hyperacusis, taste loss, dry eye.'
},
{
 id:'ps31', s:'Psychiatry', d:'Behavioral science',
 q:'Two patients are evaluated after the same apartment building fire, which happened 3 weeks ago. Patient 1, a 32-year-old woman, has had nightmares and intrusive memories of the fire since it happened. She avoids the street where the building stood, feels detached, startles easily and cannot sleep. Patient 2, a 40-year-old man, has had the same symptoms, but they started right after a building fire he survived 5 months ago and have continued since, causing him to miss work.',
 ask:'Which diagnoses best fit patient 1 and patient 2?',
 c:[
  ['Panic disorder for patient 1 and major depressive disorder for patient 2', 'Neither pattern fits the trauma-related symptoms.'],
  ['Generalized anxiety disorder for patient 1 and PTSD for patient 2', 'GAD involves diffuse worry, not trauma-linked intrusions.'],
  ['Acute stress disorder for both', 'Patient 2 has had symptoms for more than a month.'],
  ['Post-traumatic stress disorder for both', 'Patient 1 has had symptoms for less than a month.'],
  ['Adjustment disorder for both', 'Adjustment disorder lacks the full trauma symptom pattern.'],
  ['Acute stress disorder for patient 1 and post-traumatic stress disorder for patient 2', 'Correct. Both disorders follow trauma with intrusions, avoidance, negative mood and arousal. Acute stress disorder lasts 3 days to 1 month; PTSD lasts more than 1 month. Treatment: trauma-focused cognitive behavioral therapy; SSRIs or SNRIs for PTSD; prazosin may help nightmares.']
 ], a:5,
 k:'Trauma-related disorders: acute stress disorder = 3 days to 1 month; PTSD = >1 month. Symptoms: intrusions, avoidance, negative mood/cognition, hyperarousal. Treat with trauma-focused CBT, SSRIs/SNRIs.'
},
{
 id:'ps32', s:'Psychiatry', d:'Biochemistry',
 q:'A 47-year-old man with alcohol use disorder wants to stay sober after a detox admission. He chooses a medicine that will make him feel sick if he drinks. Two weeks later, at a wedding, he has one glass of wine. Within 15 minutes he has flushing, throbbing headache, nausea, vomiting, a racing heart and sweating. He recovers over a few hours. Blood drawn during the episode shows a high level of a metabolite of ethanol.',
 labs:[['Blood ethanol','Low'],['Blood acetaldehyde','Markedly high'],['Glucose','92 mg/dL'],['Heart rate','124/min'],['Blood pressure','94/60 mm Hg']],
 ask:'Which enzyme does his medicine inhibit?',
 c:[
  ['Dopamine beta-hydroxylase', 'Disulfiram does inhibit this weakly, but the reaction is caused by acetaldehyde.'],
  ['Aldehyde dehydrogenase', 'Correct. Disulfiram inhibits aldehyde dehydrogenase, so acetaldehyde builds up after alcohol, causing flushing, nausea, headache, tachycardia and hypotension. It works only if taken consistently. Similar reactions occur with metronidazole, some cephalosporins and sulfonylureas, and are common in people with ALDH2 variants (East Asian flushing).'],
  ['Monoamine oxidase', 'MAO inhibitors cause hypertensive crisis with tyramine.'],
  ['Cytochrome P450 2E1', 'CYP2E1 metabolizes ethanol in heavy drinkers but is not the main target here.'],
  ['Alcohol dehydrogenase', 'Fomepizole inhibits alcohol dehydrogenase and is used in methanol and ethylene glycol poisoning.'],
  ['Catalase', 'Catalase is a minor pathway for ethanol metabolism.']
 ], a:1,
 k:'Disulfiram inhibits aldehyde dehydrogenase → acetaldehyde accumulates → flushing, nausea, tachycardia, hypotension. Other AUD drugs: naltrexone (opioid antagonist), acamprosate (NMDA). Disulfiram-like reaction: metronidazole, cephalosporins, sulfonylureas.'
},
{
 id:'ps33', s:'Psychiatry', d:'Behavioral science',
 q:'A 45-year-old man comes to his physician 6 weeks after being laid off from his job of 20 years. He feels sad and worried about money, cries at times, and has trouble focusing on job applications. He sleeps somewhat poorly but has normal appetite and energy. He still enjoys time with his children and denies thoughts of death or self-harm. He has no history of psychiatric illness. His symptoms are more than expected for the situation and are affecting his job search.',
 ask:'Which diagnosis best fits his symptoms?',
 c:[
  ['Adjustment disorder with mixed anxiety and depressed mood', 'Correct. Adjustment disorder: emotional or behavioral symptoms within 3 months of an identifiable stressor, out of proportion or causing impairment, not meeting criteria for another disorder, and resolving within 6 months after the stressor ends. Treat with psychotherapy.'],
  ['Major depressive disorder', 'He lacks enough symptoms: he still enjoys activities and has normal energy and appetite.'],
  ['Post-traumatic stress disorder', 'A job loss is not a traumatic event involving threatened death or injury.'],
  ['Generalized anxiety disorder', 'GAD requires at least 6 months of excessive worry about many things.'],
  ['Normal grief', 'Grief refers to loss of a loved one.'],
  ['Persistent depressive disorder', 'This requires at least 2 years of depressed mood.']
 ], a:0,
 k:'Adjustment disorder: symptoms within 3 months of a stressor, more than expected or impairing, not another disorder; resolves within 6 months after the stressor ends. Treat with psychotherapy.'
},
{
 id:'ps34', s:'Psychiatry', d:'Behavioral science',
 q:'A 38-year-old woman has attended her primary care clinic 14 times in the past 12 months, plus 3 emergency department visits, for diffuse abdominal pain, low back pain, daily headaches and profound fatigue, all of which have been present for more than 2 years. She has undergone upper endoscopy, colonoscopy, CT of the abdomen and pelvis with contrast, MRI of the lumbar spine and brain, abdominal ultrasonography, and extensive laboratory testing including inflammatory markers, celiac serologies, thyroid studies and autoantibodies, all of which were normal or showed only incidental findings. She spends 3 to 4 hours most days reading about her symptoms, keeps a detailed symptom diary with pain scores, has seen four specialists and two alternative practitioners, and has reorganized her life around the symptoms, cancelling social plans and limiting exercise for fear of aggravating them. She is convinced the symptoms signify a serious undiagnosed disease and is persistently anxious and distressed about her health. She is not exaggerating or fabricating anything for external gain: she continues to work full time, has not sought disability, declined a medical leave her employer offered, and says plainly that she wants an explanation and to feel better, not time off. Examination is consistently normal apart from diffuse tenderness to light palpation. She becomes tearful when told the latest MRI is normal and asks what test should be done next.',
 labs:[['Symptom duration','More than 2 years'],['Clinic visits in 12 months','14'],['Endoscopy and colonoscopy','Normal'],['CT abdomen and pelvis','Normal'],['MRI brain and lumbar spine','Normal'],['Erythrocyte sedimentation rate','8 mm/h'],['Thyroid-stimulating hormone','2.1 mU/L'],['Celiac serologies','Negative'],['Secondary gain sought','None'],['Hours per day on symptoms','3–4']],
 ask:'Which approach is most appropriate?',
 c:[
  ['Confront her about faking symptoms for gain', 'Malingering involves external gain; she is not seeking it.'],
  ['Start an antipsychotic for delusional disorder', 'Her beliefs are not delusional; she can accept some reassurance.'],
  ['Order additional imaging at each visit to reassure her', 'More testing reinforces illness behavior and risks harm.'],
  ['Tell her that her symptoms are imaginary', 'Her symptoms are real to her; dismissing them damages the relationship.'],
  ['Schedule regular brief visits with one primary physician, avoid unnecessary tests, and offer cognitive behavioral therapy', 'Correct. Somatic symptom disorder: one or more distressing physical symptoms with excessive thoughts, feelings or behaviors about them for at least 6 months. Symptoms are not intentionally produced. Management: one primary physician, regular scheduled visits, limited testing, acknowledging symptoms, CBT and treating coexisting depression or anxiety.'],
  ['Refer her to several specialists for second opinions', 'Multiple specialists fragment care.']
 ], a:4,
 k:'Somatic symptom disorder: distressing symptoms + excessive thoughts/behaviors ≥6 months; not intentional. Manage with one physician, regular brief visits, limited tests, CBT. Illness anxiety disorder: worry about having illness with few or no symptoms.'
},
{
 id:'ps35', s:'Psychiatry', d:'Pharmacology',
 q:'A 72-year-old woman is referred to psychiatry 5 months after the death of her husband with a major depressive episode characterized by persistent depressed mood, anhedonia, poor concentration and hopelessness without suicidal intent. The most disabling features are a near-total loss of appetite with a 7-kg unintentional weight loss over 4 months and severe initial and middle insomnia, with about 4 hours of fragmented sleep nightly. She has heart failure with a reduced ejection fraction, atrial fibrillation and hypertension, and takes carvedilol, sacubitril-valsartan, furosemide and apixaban; a previous trial of sertraline was stopped after 3 weeks because of nausea and worsening insomnia, and her cardiologist is concerned about QT prolongation and about adding a drug that would increase bleeding risk further. She lives alone, and her daughter is worried that she is becoming frail. Her psychiatrist selects an antidepressant that antagonizes presynaptic alpha-2 adrenergic autoreceptors and heteroreceptors, thereby increasing release of both norepinephrine and serotonin, and that also blocks histamine H1 and serotonin 5-HT2 and 5-HT3 receptors; the 5-HT3 blockade is expected to reduce rather than cause nausea. It is given at bedtime. After 4 weeks she is sleeping 7 hours, her appetite has returned and she has regained 2 kg, with mild morning grogginess as the only side effect and no change in her QT interval.',
 labs:[['Weight change before treatment','−7 kg in 4 months'],['Sleep before treatment','About 4 hours, fragmented'],['Prior sertraline trial','Stopped for nausea, insomnia'],['Ejection fraction','32%'],['QTc interval','438 ms'],['Sodium','137 mEq/L'],['Albumin','3.4 g/dL'],['Weight change after 4 weeks','+2 kg'],['Sleep after 4 weeks','About 7 hours'],['Main side effect','Morning sedation']],
 ask:'Which drug did she most likely receive?',
 c:[
  ['Bupropion', 'Bupropion inhibits NE and dopamine reuptake, causes weight loss and lowers the seizure threshold.'],
  ['Sertraline', 'SSRIs inhibit serotonin reuptake and are less sedating.'],
  ['Venlafaxine', 'Venlafaxine inhibits serotonin and NE reuptake and can raise blood pressure.'],
  ['Trazodone', 'Trazodone blocks 5-HT2 and alpha-1 receptors and can cause priapism, but it does not block alpha-2 receptors.'],
  ['Phenelzine', 'Phenelzine is an MAO inhibitor requiring dietary restrictions.'],
  ['Mirtazapine', 'Correct. Mirtazapine is an alpha-2 antagonist (↑NE and 5-HT release) that also blocks 5-HT2, 5-HT3 and H1 receptors. It causes sedation and increased appetite and weight gain, useful in older or underweight patients with insomnia. It causes less sexual dysfunction than SSRIs. Rarely it causes agranulocytosis.']
 ], a:5,
 k:'Mirtazapine: alpha-2 antagonist (↑NE, 5-HT), blocks 5-HT2/5-HT3/H1 → sedation, appetite and weight gain, few sexual side effects. Good for depression with insomnia and weight loss.'
},
{
 id:'ps36', s:'Psychiatry', d:'Behavioral science',
 q:'A 24-year-old woman suddenly cannot move her right arm after an argument with her partner the evening before. She seems calm about the weakness. Examination shows no strength in the right arm, but when the examiner drops her arm over her face, it moves aside and avoids her face. Reflexes and muscle tone are normal and symmetric. While she is busy doing a task with her left hand, she steadies a cup with her right hand without difficulty. Brain MRI and nerve conduction studies are normal.',
 ask:'Which diagnosis best explains her symptoms?',
 c:[
  ['Acute ischemic stroke', 'Normal reflexes, tone and MRI with inconsistent signs argue against stroke.'],
  ['Functional neurological symptom disorder (conversion disorder)', 'Correct. Conversion disorder causes neurologic symptoms (weakness, nonepileptic seizures, blindness) that are incompatible with neurologic disease, often after stress, and are not intentionally produced. Exam signs (arm drop that avoids the face, normal use when distracted, Hoover sign for leg weakness) show inconsistency. Patients may appear unconcerned. Treat with education, physical therapy and psychotherapy.'],
  ['Multiple sclerosis', 'MRI is normal.'],
  ['Somatic symptom disorder', 'This involves excessive worry about symptoms over months.'],
  ['Factitious disorder', 'Factitious disorder is deliberate, to take on the sick role.'],
  ['Malingering', 'Malingering is deliberate and for external gain, which is not described.']
 ], a:1,
 k:'Conversion (functional neurological symptom) disorder: neurologic symptoms inconsistent with disease (arm drop test, Hoover sign), often after stress, not intentional; may show indifference. Malingering = external gain; factitious = sick role.'
},
{
 id:'rn41', s:'Renal', d:'Genetics',
 q:'A 24-year-old woman is referred after urine dipstick testing at a pre-employment physical showed blood. She has no symptoms, gross hematuria, flank pain or recent infection. Her mother and maternal aunt have had "blood in the urine" for decades without kidney problems, and neither has hearing loss. Blood pressure is 116/72 mm Hg. Examination, including hearing and eyes, is normal. Urine microscopy on three occasions shows 10–20 dysmorphic red cells per high-power field and no casts. The urine albumin-to-creatinine ratio is normal. A kidney biopsy shows normal glomeruli on light microscopy and negative immunofluorescence. Electron microscopy shows uniform thinning of the glomerular basement membrane to about half the normal width, with no splitting.',
 labs:[['Serum creatinine','0.7 mg/dL'],['Serum C3 and C4','Normal'],['Antinuclear antibodies','Negative']],
 ask:'Which statement best describes her condition?',
 c:[
  ['Alport syndrome with expected progression to kidney failure and deafness', 'Alport syndrome shows a split, basket-weave GBM and usually hearing loss.'],
  ['Anti-GBM disease with antibodies to the α3 chain', 'Anti-GBM disease causes linear IgG and rapidly progressive kidney failure.'],
  ['Thin basement membrane nephropathy, usually from heterozygous COL4A3 or COL4A4 variants, causing isolated glomerular hematuria with a good prognosis in most people', 'Correct. Thin basement membrane nephropathy (benign familial hematuria) is common and autosomal dominant. It causes persistent microscopic hematuria with dysmorphic red cells, normal kidney function, no hearing or eye findings and a uniformly thin GBM. Some patients later develop proteinuria, so blood pressure, urine protein and creatinine are monitored. Alport syndrome (often X-linked COL4A5) causes progressive kidney failure, hearing loss and eye defects, with GBM splitting.'],
  ['Poststreptococcal glomerulonephritis', 'There was no infection, complement is normal and there are no deposits.'],
  ['IgA nephropathy with mesangial deposits', 'Immunofluorescence is negative.'],
  ['Medullary sponge kidney with stones', 'Dysmorphic red cells point to a glomerular source.'],
  ['Minimal change disease', 'Minimal change disease causes nephrotic syndrome, not isolated hematuria.']
 ], a:2,
 k:'Thin basement membrane nephropathy: AD heterozygous COL4A3/COL4A4; isolated microscopic glomerular hematuria, normal function, thin GBM on EM; good prognosis (vs Alport: split GBM, deafness).'
},
{
 id:'rn42', s:'Renal', d:'Physiology',
 q:'Researchers study calcium handling along the nephron in rats using micropuncture. At baseline, most filtered calcium is reabsorbed in the proximal tubule and thick ascending limb. When PTH is infused, urinary calcium falls even though filtered calcium rises because of higher plasma calcium. The change in reabsorption is found mostly in one segment, where calcium enters cells through apical TRPV5 channels and leaves through a basolateral sodium-calcium exchanger.',
 ex:[{t:'bar',title:'Fraction of filtered calcium reabsorbed by segment',cats:['Proximal tubule','Thick ascending limb','Distal convoluted tubule','Collecting duct'],series:[{name:'Baseline',vals:[65,22,9,1]},{name:'PTH infusion',vals:[62,24,13,1]}],y:{label:'% of filtered load',min:0,max:70,step:10}}],
 ask:'In which segment does PTH mainly increase calcium reabsorption?',
 c:[
  ['Glomerulus', 'The glomerulus filters, not reabsorbs.'],
  ['Collecting duct', 'Little calcium is reabsorbed here.'],
  ['Distal convoluted tubule', 'Correct. PTH acts on the DCT to increase active, transcellular calcium reabsorption (TRPV5 entry, calbindin, basolateral NCX and calcium ATPase). It also inhibits phosphate reabsorption in the proximal tubule and stimulates 1-alpha-hydroxylase. Thiazides also increase DCT calcium reabsorption.'],
  ['Thick ascending limb', 'TAL reabsorption is paracellular, driven by the lumen-positive potential; loop diuretics block it.'],
  ['Thin descending limb', 'This segment reabsorbs water.'],
  ['Proximal tubule', 'Proximal calcium reabsorption is mostly passive and follows sodium; PTH mainly lowers phosphate reabsorption here.']
 ], a:2,
 k:'Calcium reabsorption: PCT ~65% (passive), TAL ~20% (paracellular, lumen-positive), DCT ~10% (active, regulated by PTH; thiazides increase). PTH also ↓phosphate reabsorption (PCT) and ↑calcitriol.'
},
{
 id:'rn43', s:'Renal', d:'Histology',
 q:'A histology slide of a renal glomerulus shows the vascular pole. Specialized smooth muscle cells in the wall of the afferent arteriole contain dense granules. Next to them, the wall of the distal tubule where it touches the glomerulus has crowded, tall cells with closely packed nuclei. In an experiment, a rat is given a loop diuretic, which blocks NaCl uptake into these tubule cells, and plasma renin activity rises sharply.',
 ask:'What is the main function of the tall, crowded tubule cells?',
 c:[
  ['They support glomerular capillaries and contract', 'This describes mesangial cells.'],
  ['They secrete renin into the bloodstream', 'Renin is secreted by the juxtaglomerular (granular) cells of the afferent arteriole.'],
  ['They filter plasma', 'Filtration occurs through the glomerular capillary wall and podocytes.'],
  ['They sense NaCl delivery in the tubular fluid and signal the afferent arteriole and granular cells (tubuloglomerular feedback and renin release)', 'Correct. The macula densa (distal tubule) senses NaCl through NKCC2. Low NaCl stimulates renin release from juxtaglomerular (granular) cells and dilates the afferent arteriole; high NaCl causes adenosine-mediated afferent constriction (tubuloglomerular feedback). Loop diuretics block NKCC2 here, so the macula densa senses low NaCl and renin rises.'],
  ['They produce erythropoietin', 'EPO comes from peritubular interstitial fibroblasts.'],
  ['They reabsorb water under ADH control', 'This is the principal cell of the collecting duct.']
 ], a:3,
 k:'JGA: juxtaglomerular cells (afferent arteriole, secrete renin) + macula densa (distal tubule, senses NaCl via NKCC2) + extraglomerular mesangial cells. Low NaCl → ↑renin, afferent dilation.'
},
{
 id:'rn44', s:'Renal', d:'Pharmacology',
 q:'A 46-year-old woman with bipolar disorder has taken lithium for 15 years with good control. She now urinates large volumes, including several times at night, and is always thirsty. Her lithium level is in the therapeutic range. During a water deprivation test, her urine stays dilute. After desmopressin is given, urine osmolality rises only slightly. Her psychiatrist wants to keep lithium because other drugs have failed.',
 labs:[['Sodium','145 mEq/L'],['Serum osmolality','298 mOsm/kg'],['Urine osmolality (after deprivation)','160 mOsm/kg'],['Urine osmolality (after desmopressin)','185 mOsm/kg'],['Calcium','10.4 mg/dL'],['Lithium','0.8 mEq/L']],
 ask:'Which drug would best treat her polyuria, and why?',
 c:[
  ['Spironolactone, because it blocks aldosterone production', 'Spironolactone blocks the aldosterone receptor and does not block lithium entry.'],
  ['Furosemide, because it increases free water excretion', 'Loop diuretics would worsen water loss.'],
  ['Conivaptan, because it blocks V2 receptors', 'This would worsen water loss.'],
  ['Demeclocycline, because it increases aquaporin-2', 'Demeclocycline causes nephrogenic DI and is used for SIADH.'],
  ['Amiloride, because it blocks the epithelial sodium channels through which lithium enters collecting duct cells', 'Correct. Lithium enters principal cells through ENaC and interferes with aquaporin-2 expression, causing nephrogenic diabetes insipidus. Amiloride blocks ENaC, reducing lithium entry, and is the preferred treatment. Thiazides also reduce urine volume but raise lithium levels.'],
  ['Desmopressin, because it replaces missing ADH', 'Her kidneys do not respond to desmopressin.']
 ], a:4,
 k:'Lithium-induced nephrogenic DI: lithium enters principal cells via ENaC and impairs aquaporin-2. Treat with amiloride (blocks ENaC); thiazides also help but raise lithium levels.'
},
{
 id:'rn45', s:'Renal', d:'Pathology',
 q:'A 45-year-old man with nephrotic syndrome from membranous nephropathy has sudden left flank pain and gross hematuria. His left testicle has become swollen and there are prominent veins in the left side of the scrotum. His creatinine has risen. CT with contrast shows a filling defect in the left renal vein extending toward the inferior vena cava, and the left kidney is enlarged.',
 labs:[['Albumin','1.8 g/dL'],['24-h urine protein','11 g'],['Creatinine','1.9 mg/dL (was 1.1)'],['Antithrombin activity','52%'],['Fibrinogen','620 mg/dL'],['Anti-PLA2R antibody','Positive']],
 ask:'Which mechanism best explains his clot?',
 c:[
  ['Urinary loss of antithrombin with increased liver production of clotting factors', 'Correct. In nephrotic syndrome, small anticoagulant proteins like antithrombin are lost in urine, while the liver makes more fibrinogen and other factors. This hypercoagulable state causes venous thrombosis, especially renal vein thrombosis (most common with membranous nephropathy). The left gonadal vein drains into the left renal vein, so thrombosis can cause a left varicocele.'],
  ['Loss of immunoglobulins in the urine', 'This increases infection risk, not clotting.'],
  ['Antiphospholipid antibodies', 'These are not associated with membranous nephropathy here.'],
  ['Heparin-induced thrombocytopenia', 'He has not received heparin.'],
  ['Factor V Leiden mutation', 'This is inherited and not explained by his kidney disease.'],
  ['Compression of the left renal vein between the aorta and superior mesenteric artery', 'Nutcracker syndrome causes hematuria and varicocele but not a clot with nephrotic syndrome.']
 ], a:0,
 k:'Nephrotic syndrome: loss of antithrombin III (and protein C/S) + ↑hepatic clotting factors → hypercoagulability; renal vein thrombosis (esp. membranous) → flank pain, hematuria, left varicocele.'
},
{
 id:'rn46', s:'Renal', d:'Physiology',
 q:'A 58-year-old woman with chronic kidney disease stage 4 has itching and bone pain. Her phosphate level has been rising. Researchers studying patients like her measure a hormone made by osteocytes that rises early in kidney disease, before phosphate itself rises. In mice, giving this hormone increases urinary phosphate and lowers calcitriol; mice lacking it have high phosphate and high calcitriol.',
 labs:[['eGFR','22 mL/min/1.73m2'],['Phosphate','5.8 mg/dL'],['Calcium','8.4 mg/dL'],['PTH','320 pg/mL'],['1,25-dihydroxyvitamin D','Low'],['FGF23','Markedly high']],
 ask:'Which effects does this hormone have on the kidney?',
 c:[
  ['It blocks the calcium-sensing receptor in the parathyroid gland', 'Cinacalcet activates this receptor; FGF23 does not block it.'],
  ['It inhibits aldosterone secretion', 'FGF23 does not act on aldosterone.'],
  ['It increases calcium reabsorption in the distal tubule', 'This is a PTH effect.'],
  ['It increases phosphate reabsorption and stimulates 1-alpha-hydroxylase', 'These are the opposite effects.'],
  ['It stimulates erythropoietin release', 'EPO is released in response to hypoxia.'],
  ['It reduces proximal tubule sodium-phosphate cotransporters and inhibits 1-alpha-hydroxylase', 'Correct. FGF23 (from osteocytes, with klotho as coreceptor) lowers NaPi-2a/2c in the proximal tubule (phosphaturia) and inhibits 1-alpha-hydroxylase (less calcitriol), reducing gut phosphate absorption. In CKD, FGF23 rises early, contributing to low calcitriol and secondary hyperparathyroidism. Excess FGF23 causes X-linked hypophosphatemic rickets and tumor-induced osteomalacia.']
 ], a:5,
 k:'FGF23 (osteocytes, klotho): ↓proximal phosphate reabsorption (NaPi) and ↓1-alpha-hydroxylase. ↑ early in CKD. Excess → X-linked hypophosphatemia, tumor-induced osteomalacia.'
},
{
 id:'rn47', s:'Renal', d:'Anatomy',
 q:'A 19-year-old thin man has had intermittent visible blood in his urine and a dull ache in his left flank for 6 months, worse with standing. He has a left-sided scrotal swelling that feels like a "bag of worms" and is more prominent when he stands. Urinalysis shows red cells without casts or protein. Doppler ultrasound and CT angiography show compression of a vessel as it passes between two large arteries, with dilated veins upstream.',
 ask:'Which vessel is compressed, and between which structures?',
 c:[
  ['The third part of the duodenum, between the aorta and the SMA', 'This is SMA syndrome, which causes bowel obstruction.'],
  ['The right renal vein, between the IVC and the liver', 'The right renal vein is short and drains directly into the IVC.'],
  ['The left common iliac vein, between the right common iliac artery and the spine', 'This is May-Thurner syndrome, which causes left leg DVT.'],
  ['The left renal vein, between the abdominal aorta and the superior mesenteric artery', 'Correct. The left renal vein crosses anterior to the aorta, under the SMA. Compression (nutcracker syndrome) raises pressure in the left renal vein, causing hematuria, flank pain and a left varicocele because the left gonadal vein drains into it. The right gonadal vein drains directly into the IVC.'],
  ['The left renal artery, between the aorta and the left crus', 'Arterial compression would cause hypertension, not varicocele.'],
  ['The inferior vena cava, between the liver and diaphragm', 'This would affect both sides and the legs.']
 ], a:3,
 k:'Nutcracker syndrome: left renal vein compressed between aorta and SMA → hematuria, flank pain, left varicocele (left gonadal vein → left renal vein). SMA syndrome compresses duodenum.'
},
{
 id:'rn48', s:'Renal', d:'Physiology',
 q:'A 24-year-old man with type 1 diabetes mellitus diagnosed at age 11 comes to the emergency department with 1 day of vomiting, diffuse abdominal pain and progressive shortness of breath. He ran out of his insulin pens 2 days ago because his prescription lapsed and has taken no basal or bolus insulin since; before that his control had been reasonable on a pump-free regimen of glargine and lispro. Over the preceding week he had polyuria, nocturia and intense thirst, drinking several liters of sugar-free fluids a day, and he has lost 4 kg. He denies fever, cough, dysuria, diarrhea, chest pain or alcohol or salicylate ingestion, and he has no history of pancreatitis or prior ketoacidosis. On examination his temperature is 36.8°C, heart rate 124/min, blood pressure 102/62 mm Hg, respirations 32/min with deep, unlabored, sighing breaths, and oxygen saturation 99% on room air. He appears dehydrated with sunken eyes, dry mucous membranes and poor skin turgor; his breath has a distinctly fruity odor. The abdomen is diffusely tender without guarding or rebound and bowel sounds are hypoactive. He is drowsy but fully oriented, with no focal neurologic signs. Urinalysis shows 4+ glucose and large ketones with no nitrites or leukocyte esterase, and a chest radiograph and electrocardiogram are unremarkable apart from sinus tachycardia. Serum beta-hydroxybutyrate is markedly elevated, and his venous blood gas and serum chemistries drawn before any fluid or insulin was administered are shown below.',
 labs:[['Glucose','622 mg/dL'],['Sodium','130 mEq/L'],['Potassium','5.4 mEq/L'],['Chloride','92 mEq/L'],['Bicarbonate','12 mEq/L'],['pH (venous)','7.14'],['PaCO₂','26 mm Hg'],['Beta-hydroxybutyrate','8.6 mmol/L'],['Creatinine','1.5 mg/dL'],['Serum osmolality','306 mOsm/kg']],
 ask:'Which statement best describes his acid-base disorder?',
 c:[
  ['High anion gap metabolic acidosis (gap 26) with appropriate respiratory compensation from ketoacids', 'Correct. Anion gap = Na − (Cl + HCO3) = 134 − 108 = 26 (normal about 8–12). Diabetic ketoacidosis adds unmeasured anions (acetoacetate, beta-hydroxybutyrate). Winter formula: expected PCO2 = 1.5 × 10 + 8 ± 2 = 21–25, so 24 shows appropriate compensation. Other high gap causes: lactate, renal failure, methanol, ethylene glycol, salicylates.'],
  ['Normal anion gap metabolic acidosis from bicarbonate loss', 'The gap is high, and there is no diarrhea or RTA.'],
  ['Metabolic alkalosis from vomiting', 'Vomiting may cause some alkalosis, but bicarbonate is very low.'],
  ['High anion gap metabolic acidosis with a separate respiratory acidosis', 'The PCO2 falls within the expected range.'],
  ['Metabolic acidosis with a separate respiratory alkalosis', 'The PCO2 is not lower than expected.'],
  ['Respiratory alkalosis with metabolic compensation', 'The pH is acidemic, so the primary disorder is acidosis.']
 ], a:0,
 k:'Anion gap = Na − (Cl + HCO3), normal ~8–12. High gap causes: ketoacids, lactate, uremia, methanol, ethylene glycol, salicylates. Winter formula: PCO2 = 1.5 × HCO3 + 8 ± 2.'
},
{
 id:'rn49', s:'Renal', d:'Pathology',
 q:'A 66-year-old woman has fever, a widespread itchy red rash and joint aches 12 days after starting a new antibiotic for sinusitis. She also takes omeprazole. Her creatinine has risen from 0.9 to 2.6 mg/dL. Urinalysis shows white cells and white cell casts without bacteria; a urine stain shows eosinophils. Kidney biopsy shows interstitial edema with infiltrates of lymphocytes, plasma cells and eosinophils, and normal glomeruli.',
 labs:[['Creatinine','2.6 mg/dL'],['Eosinophils (blood)','9%'],['Urine protein','Trace'],['Urine culture','No growth'],['Complement C3','Normal']],
 ask:'Which mechanism best explains her kidney injury?',
 c:[
  ['Prerenal azotemia from vomiting', 'Prerenal injury has a bland urine sediment.'],
  ['Immune complex deposits in the glomerular basement membrane', 'Glomeruli are normal on biopsy.'],
  ['A hypersensitivity reaction to drugs, with T-cell and eosinophil infiltration of the renal interstitium', 'Correct. Acute interstitial nephritis is usually drug-induced (beta-lactams, other antibiotics, NSAIDs, PPIs, diuretics). It causes fever, rash, eosinophilia, sterile pyuria and white cell casts, with interstitial inflammation. Stop the drug; steroids may help.'],
  ['Ischemic necrosis of tubular epithelial cells', 'Acute tubular necrosis causes muddy brown casts without rash or eosinophilia.'],
  ['Ascending bacterial infection of the kidney', 'Urine culture is negative.'],
  ['Crystal precipitation in the tubules', 'This occurs with acyclovir or methotrexate, without rash.']
 ], a:2,
 k:'Acute interstitial nephritis: drug hypersensitivity (beta-lactams, PPIs, NSAIDs, sulfa, rifampin, diuretics) → fever, rash, eosinophilia, WBC casts, sterile pyuria. Stop the drug ± steroids.'
},
{
 id:'rp49', s:'Reproductive', d:'Microbiology',
 q:'A 26-year-old woman comes to the clinic because of 3 weeks of a thin, gray-white vaginal discharge with an unpleasant fishy odor that she notices most strongly after intercourse and after showering. She has no vulvar itching, no burning with urination, no pelvic pain, no dyspareunia and no fever. She has been with the same male partner for 2 years, uses condoms inconsistently, and has had no new partners. Two months ago she began douching weekly with a commercial preparation because she thought it would help her feel cleaner, and she also switched to a scented body wash. She is not pregnant, takes no antibiotics, and has no history of diabetes. On speculum examination the vulva and vaginal mucosa appear normal in color with no erythema, edema, excoriation or ulceration, and the cervix is normal without friability, motion tenderness or mucopurulent discharge. A thin, homogeneous gray discharge smoothly coats the vaginal walls and pools in the posterior fornix. Vaginal pH measured on the lateral wall is 5.2. Adding 10% potassium hydroxide to a sample of the discharge immediately releases an intensified fishy amine odor. Saline wet mount microscopy shows squamous epithelial cells whose peripheral borders are obscured by dense clusters of adherent coccobacilli, with very few leukocytes and almost no lactobacilli.',
 labs:[['Vaginal pH','5.2 (3.8-4.5)'],['Whiff (KOH) test','Positive'],['Saline wet mount','Clue cells present, less than 1 leukocyte per epithelial cell'],['KOH wet mount','No hyphae or pseudohyphae'],['Motile trichomonads','Not seen'],['Nucleic acid amplification, gonorrhea','Negative'],['Nucleic acid amplification, chlamydia','Negative'],['Urine beta-hCG','Negative'],['Gram stain (Nugent score)','9 (7-10 consistent with bacterial vaginosis)'],['Lactobacillus morphotypes','Markedly reduced']],
 ask:'Which process best explains her condition?',
 c:[
  ['Infection with a gram-negative diplococcus', 'Gonorrhea causes cervicitis with purulent discharge.'],
  ['Estrogen deficiency with thinning of the vaginal lining', 'Atrophic vaginitis occurs after menopause.'],
  ['Overgrowth of a yeast', 'Candida causes thick white discharge, itching and normal pH.'],
  ['Infection with a flagellated protozoan', 'Trichomonas causes frothy yellow-green discharge, itching, strawberry cervix and motile trophozoites.'],
  ['Loss of hydrogen peroxide–producing lactobacilli with overgrowth of Gardnerella vaginalis and other anaerobes', 'Correct. Bacterial vaginosis results from a shift in vaginal flora (not a classic STI), with fewer lactobacilli and overgrowth of Gardnerella and anaerobes. Findings: thin gray discharge, pH >4.5, positive whiff test (amines), clue cells, no inflammation. Treat with metronidazole or clindamycin.'],
  ['Infection with an obligate intracellular bacterium', 'Chlamydia causes cervicitis, often silent, not clue cells.']
 ], a:4,
 k:'Bacterial vaginosis: ↓lactobacilli, Gardnerella/anaerobe overgrowth; thin gray fishy discharge, pH >4.5, positive whiff test, clue cells, no inflammation. Treat metronidazole or clindamycin.'
},
{
 id:'rp50', s:'Reproductive', d:'Pathology',
 q:'A 31-year-old woman has heavy vaginal bleeding 3 months after a molar pregnancy was evacuated. She also has a cough and has coughed up blood. Pelvic exam shows a dark red nodule in the vagina. Chest radiograph shows several round "cannonball" nodules in both lungs. Her beta-hCG level, which had fallen after the evacuation, is now rising. Biopsy of the vaginal nodule shows sheets of malignant cytotrophoblast and syncytiotrophoblast with hemorrhage and no chorionic villi.',
 labs:[['Beta-hCG','185,000 mIU/mL (rising)'],['Hemoglobin','9.0 g/dL'],['TSH','0.1 mU/L'],['Free T4','2.2 ng/dL']],
 ask:'Which feature best supports this diagnosis, and how is it usually treated?',
 c:[
  ['Placental site trophoblastic tumor with intermediate trophoblast; treat by hysterectomy', 'PSTT produces low hCG and is less chemosensitive.'],
  ['Malignant trophoblast without villi spreading through blood vessels; it usually responds well to methotrexate-based chemotherapy', 'Correct. Choriocarcinoma follows a molar pregnancy (about half), miscarriage or normal pregnancy. It spreads through blood to lungs (cannonball lesions), vagina, brain and liver. Very high hCG can cause hyperthyroidism (hCG shares a subunit with TSH) and theca lutein cysts. It is very sensitive to chemotherapy (methotrexate, or multi-drug for high-risk disease).'],
  ['Invasive mole with villi in the myometrium; treat by hysterectomy alone', 'An invasive mole has villi.'],
  ['Germ cell tumor with Schiller-Duval bodies; treat with surgery', 'Yolk sac tumors make AFP.'],
  ['Hydropic chorionic villi with trophoblast overgrowth; treat by suction curettage', 'Villi are absent, ruling out a hydatidiform mole.'],
  ['Metastatic lung adenocarcinoma; treat with targeted therapy', 'The biopsy and very high hCG point to a trophoblastic tumor.']
 ], a:1,
 k:'Choriocarcinoma: malignant cyto- and syncytiotrophoblast, no villi; after mole/pregnancy; hematogenous spread to lungs (cannonball), very high hCG (± hyperthyroidism, theca lutein cysts); highly chemosensitive (methotrexate).'
},
{
 id:'rp51', s:'Reproductive', d:'Physiology',
 q:'A 12-year-old girl is brought to her pediatrician by her mother, who is concerned that her daughter has started puberty too early compared with her classmates. Over the past 12 months the girl has developed small mounds of breast tissue, and her mother reports that she has outgrown two pairs of shoes and seems to have gained height quickly. The girl has had no vaginal bleeding or discharge, no headaches, no visual changes, no galactorrhea and no abdominal pain. She has no history of head trauma, central nervous system infection, cranial irradiation or chronic illness, and takes no medications, supplements or topical hormone preparations. Her mother had menarche at 12 years and her father\'s growth spurt was reportedly average. On examination her height is at the 65th percentile, up from the 50th percentile a year ago, her weight is at the 60th percentile, and her blood pressure is 102/64 mm Hg. Breast examination shows elevation of the breast and papilla as a small mound with widening of the areolar diameter, without separate projection of the papilla. There is sparse, long, slightly pigmented, mostly straight hair along the labia majora. There is no clitoromegaly, no acne, no hirsutism, no axillary odor beyond mild, no abdominal mass, and no cafe-au-lait macules. A radiograph of the left hand and wrist is read as a bone age of 12 years and 3 months.',
 labs:[['Height percentile','65th (up from 50th)'],['Growth velocity','8.2 cm/year (prepubertal 5-6)'],['Bone age','12 years 3 months (chronologic 12 years)'],['LH, early morning','1.8 mIU/mL (prepubertal <0.3)'],['FSH','3.4 mIU/mL'],['Estradiol','24 pg/mL (prepubertal <15)'],['TSH','2.4 microU/mL (0.5-5.0)'],['Prolactin','10 ng/mL (<25)'],['DHEA-sulfate','78 mcg/dL (35-430)'],['Pelvic ultrasound','Uterus 5.4 cm with endometrial stripe, ovaries with multiple small follicles']],
 ask:'Which statement best describes her pubertal development?',
 c:[
  ['She is at Tanner stage 4 and should have had menarche', 'Tanner 4 has a secondary mound of areola; her findings fit stage 2.'],
  ['Her pubertal changes are caused by adrenal androgens alone', 'Breast development reflects ovarian estrogen.'],
  ['She is at Tanner stage 2, which is normal timing; thelarche usually comes first, followed by the growth spurt and then menarche', 'Correct. In girls, puberty normally starts between 8 and 13 years; thelarche (breast budding, Tanner 2) is usually first, then pubarche, peak height velocity and menarche (about 2–3 years after thelarche, average ~12.5 years). It is driven by pulsatile GnRH release. Precocious puberty in girls is defined as before age 8.'],
  ['She has precocious puberty and needs a GnRH agonist', 'Puberty at 11–12 years is normal timing.'],
  ['She has delayed puberty and needs karyotyping', 'Delayed puberty is no breast development by age 13.'],
  ['Menarche usually comes before breast development', 'Menarche is a late event.']
 ], a:2,
 k:'Female puberty sequence: thelarche (Tanner 2, ~10 years) → pubarche → growth spurt → menarche (~12.5 years). Precocious puberty: before 8 in girls, 9 in boys. Delayed: no breast by 13, no testicular growth by 14.'
},
{
 id:'rp52', s:'Reproductive', d:'Behavioral science',
 q:'A 58-year-old man with hypertension, type 2 diabetes and depression tells his physician, after some hesitation, that he has had trouble getting and keeping an erection for 6 months. He still has morning erections at times. He takes hydrochlorothiazide, metoprolol and sertraline. He is embarrassed and says he does not want his wife to know he brought this up. He asks whether "it is all in his head."',
 labs:[['Hemoglobin A1c','8.4%'],['Total testosterone (morning)','420 ng/dL'],['LDL cholesterol','150 mg/dL'],['TSH','2.1 mU/L']],
 ask:'Which response by the physician is most appropriate?',
 c:[
  ['Acknowledge that this is common and treatable, explain likely contributors (vascular disease, diabetes, medicines, mood), and review his medicines and treatment options', 'Correct. Erectile dysfunction is often multifactorial: vascular disease, diabetes (nerve and vessel damage), medicines (thiazides, beta-blockers, SSRIs), depression and performance anxiety. Morning erections suggest some intact function. A nonjudgmental, normalizing approach and taking a sexual history are key. ED can be an early sign of cardiovascular disease. PDE-5 inhibitors are first-line if no nitrate use.'],
  ['Order penile ultrasound before discussing anything further', 'History and simple labs come first.'],
  ['Reassure him that it is psychological and will resolve on its own', 'He has several physical risk factors; dismissing them is inaccurate.'],
  ['Stop all his medicines today', 'Abruptly stopping beta-blockers and antidepressants can be dangerous.'],
  ['Refer him directly to a urologist without discussion', 'Primary care can start evaluation and treatment.'],
  ['Tell him he must include his wife in the discussion before treatment', 'He has the right to confidential discussion.']
 ], a:0,
 k:'Erectile dysfunction: often multifactorial (vascular, diabetes, drugs like thiazides/beta-blockers/SSRIs, depression). Take a nonjudgmental sexual history; ED can signal CVD. PDE-5 inhibitors first-line (avoid with nitrates).'
},
{
 id:'rp53', s:'Reproductive', d:'Pathology',
 q:'A 34-year-old woman, gravida 3 para 2, at 32 weeks of gestation comes to labor and delivery because she awoke to find her bedding soaked with bright red blood. She estimates the loss at roughly a cup, and bleeding has continued as light spotting since. She has no abdominal pain, no back pain, no contractions, and no history of trauma, intercourse in the past week, or leakage of fluid; fetal movement is normal. Her two previous deliveries were by cesarean, the first for breech presentation and the second a repeat at term, and she has had no other uterine surgery. She does not smoke and takes only prenatal vitamins. She missed her 20-week anatomy ultrasound because of a scheduling problem and has had no imaging this pregnancy. On arrival her blood pressure is 118/70 mm Hg and pulse is 92/min. The abdomen is soft and entirely nontender, and the uterus is relaxed with no palpable contractions and a fundal height appropriate for dates; the fetus is in transverse lie. External monitoring shows a fetal heart rate baseline of 145/min with moderate variability, accelerations and no decelerations. A sterile speculum examination is deferred and the resident, before any examination that could disturb the lower uterine segment, orders transabdominal ultrasound, which shows an anterior placenta whose lower edge completely covers the internal cervical os.',
 labs:[['Hemoglobin','10.9 g/dL (12.0-15.5)'],['Hematocrit','33% (36-46)'],['Platelets','226,000/mm3 (150,000-400,000)'],['Blood type','O negative'],['Antibody screen','Negative'],['Fibrinogen','462 mg/dL (pregnancy 350-650)'],['Prothrombin time','12.6 s (11-15)'],['Kleihauer-Betke','0.1% fetal cells'],['Cervical length','3.4 cm'],['Fetal fibronectin','Not obtained']],
 ask:'Which statement best describes her condition and the step to avoid?',
 c:[
  ['Uterine rupture; tocolytics should be avoided', 'Rupture causes severe pain and fetal distress.'],
  ['Vasa previa; amniotomy is safe', 'Vasa previa bleeding is fetal blood with fetal distress after membrane rupture.'],
  ['Placental abruption; ultrasound should be avoided', 'Abruption causes painful bleeding with a tender, firm uterus.'],
  ['Placenta previa; ultrasound should be avoided', 'Ultrasound is the diagnostic test.'],
  ['Placenta previa; digital vaginal examination should be avoided because it can cause severe bleeding', 'Correct. In placenta previa, the placenta lies over or near the internal os, causing painless third-trimester bleeding. Risk factors: prior cesarean, multiparity, advanced age, smoking. Avoid digital exams until previa is excluded by ultrasound. Prior cesarean with previa raises the risk of placenta accreta.'],
  ['Cervical polyp; speculum exam should be avoided', 'A gentle speculum exam is acceptable; digital exam is avoided.']
 ], a:4,
 k:'Placenta previa: placenta over the internal os → painless bright red bleeding; risk factors prior cesarean, multiparity. No digital exam until ultrasound. Abruption: painful, tender uterus. Previa + prior cesarean → accreta risk.'
},
{
 id:'rp54', s:'Reproductive', d:'Histology',
 q:'A 36-year-old woman comes to the clinic because of 2 years of breast discomfort and lumpiness. She describes bilateral heaviness, aching and tenderness that begins about 7 to 10 days before each menstrual period, peaks just before bleeding starts, and resolves within a few days afterward, at which point the lumps feel smaller. She has had no nipple discharge, skin dimpling, nipple retraction, erythema, fever or weight loss. She has two children, breastfed both, has never used hormone therapy, and has no family history of breast or ovarian cancer. On examination both breasts contain multiple ill-defined areas of nodularity, most prominent in the upper outer quadrants, with two discrete mobile, smooth, slightly tender masses measuring 1.5 and 2.5 cm in the left breast; there is no skin change, no nipple abnormality and no axillary adenopathy. Ultrasound shows several anechoic lesions with posterior acoustic enhancement and imperceptible walls in both breasts, along with a 1.2-cm hypoechoic area of indistinct texture in the left upper outer quadrant. Ultrasound-guided aspiration of the largest lesion yields 6 mL of clear straw-colored fluid, after which the mass is no longer palpable and does not recur at 6 weeks. Core needle biopsy of the adjacent firm area shows dilated cysts, several lined by cells with abundant granular eosinophilic cytoplasm and apical snouts, together with dense stromal fibrosis and mild ductal epithelial hyperplasia of usual type, and no atypia.',
 labs:[['Hemoglobin','12.8 g/dL (12.0-15.5)'],['Leukocytes','6,400/mm3 (4,500-11,000)'],['Platelets','272,000/mm3 (150,000-400,000)'],['Cyst fluid cytology','Benign apocrine cells, no malignant cells'],['Cyst fluid appearance','Clear straw-colored'],['TSH','1.8 microU/mL (0.5-5.0)'],['Prolactin','11 ng/mL (<25)'],['Calcium','9.3 mg/dL (8.5-10.2)'],['Alkaline phosphatase','62 U/L (36-120)'],['Mammographic density','Category C, heterogeneously dense']],
 ask:'What does this finding imply for her risk of breast cancer?',
 c:[
  ['A slightly increased risk because of sclerosing adenosis', 'Sclerosing adenosis is not described.'],
  ['A strong increase because of BRCA1 mutation', 'Nothing suggests a hereditary syndrome.'],
  ['A markedly increased risk similar to carcinoma in situ', 'This applies to DCIS or LCIS.'],
  ['A moderately increased risk because of atypical ductal hyperplasia', 'No atypia is present.'],
  ['An increased risk because the cyst fluid was clear', 'Clear fluid suggests a simple benign cyst.'],
  ['No meaningful increase in risk, because these are nonproliferative changes', 'Correct. Fibrocystic change is common in women aged 20–50, with cyclic tenderness and bilateral lumps. Nonproliferative changes (cysts, fibrosis, apocrine metaplasia) do not raise cancer risk. Proliferative lesions without atypia (sclerosing adenosis, usual ductal hyperplasia) slightly raise risk; atypical hyperplasia raises it more.']
 ], a:5,
 k:'Fibrocystic change: cyclic bilateral tender lumps; nonproliferative (cysts, fibrosis, apocrine metaplasia) = no ↑ cancer risk; sclerosing adenosis/ductal hyperplasia = slight ↑; atypical hyperplasia = moderate ↑.'
},
{
 id:'rp55', s:'Reproductive', d:'Microbiology',
 q:'A 29-year-old woman comes to the clinic because of 1 week of vaginal discharge, vulvar itching and burning, and pain on urination that she localizes to the vulva as the urine passes rather than to the suprapubic area. The discharge is copious, yellow-green and frothy with a foul odor, and she has noticed staining of her underwear and discomfort with intercourse. She began a new sexual relationship 3 weeks ago and uses condoms inconsistently; her partner reports mild urethral irritation. She has no fever, no lower abdominal pain, no abnormal bleeding and no history of pelvic inflammatory disease, and she is not pregnant on urine testing. She has not douched or used any new soap, spermicide or topical product. Temperature is 36.9 C, pulse is 72/min, respirations are 14/min, and blood pressure is 112/70 mm Hg. The vulva is erythematous and excoriated. Speculum examination shows copious frothy yellow-green discharge pooling in the posterior fornix, diffusely erythematous and inflamed vaginal walls, and punctate subepithelial hemorrhages over the ectocervix producing a stippled appearance, with no cervical motion tenderness on bimanual examination and no adnexal mass or tenderness, arguing against upper tract infection. Vaginal pH measured on the lateral wall with narrow-range paper is 6.0. A saline wet mount examined immediately shows numerous polymorphonuclear leukocytes and abundant pear-shaped organisms slightly larger than a leukocyte, moving with a jerky tumbling motility propelled by four anterior flagella and an undulating membrane; a potassium hydroxide preparation shows no hyphae or pseudohyphae and no clue cells are seen, and nucleic acid amplification testing is positive for this organism and negative for chlamydia and gonorrhea.',
 labs:[['Vaginal pH','6.0 (3.8-4.5)'],['Saline wet mount','Motile pear-shaped flagellated organisms'],['Leukocytes on wet mount','Numerous'],['Potassium hydroxide preparation','No hyphae'],['Clue cells','Absent'],['Cervix','Punctate subepithelial hemorrhages'],['Cervical motion tenderness','Absent'],['Nucleic acid amplification testing','Positive for this organism'],['Chlamydia and gonorrhea','Negative'],['Pregnancy test','Negative']],
 ask:'Which treatment is most appropriate, and who else should be treated?',
 c:[
  ['Topical clindamycin for her only', 'Clindamycin treats bacterial vaginosis.'],
  ['Oral metronidazole for her and her sexual partner(s)', 'Correct. Trichomonas vaginalis is a sexually transmitted flagellated protozoan. It causes frothy yellow-green discharge, itching, dysuria, strawberry cervix and pH >4.5, with motile trophozoites on wet mount (or NAAT). Treat the patient and partners with metronidazole; test for other STIs.'],
  ['Oral doxycycline for her only', 'Doxycycline treats chlamydia.'],
  ['Intramuscular ceftriaxone for her and her partner', 'Ceftriaxone treats gonorrhea.'],
  ['Topical estrogen', 'Estrogen treats atrophic vaginitis.'],
  ['Oral fluconazole for her only', 'Fluconazole treats Candida.']
 ], a:1,
 k:'Trichomoniasis: flagellated motile protozoan; frothy yellow-green discharge, strawberry cervix, pH >4.5. Treat patient and partners with metronidazole.'
},
{
 id:'rp56', s:'Reproductive', d:'Pathology',
 q:'A 37-year-old woman, gravida 2 para 1, at 34 weeks of gestation is brought to the emergency department by ambulance 40 minutes after a high-speed motor vehicle collision in which she was the restrained driver. She reports severe constant abdominal pain that began immediately and dark red vaginal bleeding that has soaked two pads. She smokes a pack of cigarettes daily and admits to using cocaine twice in the past week, most recently the evening before the crash. Her prenatal care has been sporadic. On arrival her blood pressure is 104/62 mm Hg, pulse 122/min, and respirations 24/min. The abdomen is rigid, exquisitely tender, and the uterus is firm between frequent low-amplitude contractions occurring every 90 seconds; the fundal height is greater than expected for dates. There is dark blood at the introitus without clot. Continuous fetal monitoring shows a baseline of 155/min with minimal variability and repetitive late decelerations following each contraction. Ultrasound shows a retroplacental hypoechoic collection and no placenta previa. Approximately 1 hour after admission, the nursing staff notes continuous oozing of blood around both peripheral intravenous catheter sites and from the sites of recent venipuncture, and the vaginal blood no longer forms a clot in the collection basin. She is taken for emergency cesarean delivery with massive transfusion protocol activated.',
 labs:[['Hemoglobin','8.4 g/dL (12.0-15.5)'],['Platelets','62,000/mm3 (150,000-400,000)'],['Fibrinogen','84 mg/dL (pregnancy 350-650)'],['D-dimer','Greater than 20 mcg/mL (<0.5)'],['Prothrombin time','22.4 s (11-15)'],['aPTT','58 s (25-40)'],['Peripheral smear','Schistocytes present'],['Kleihauer-Betke','2.4% fetal cells'],['Lactate','4.6 mmol/L (0.5-2.2)'],['Urine toxicology','Positive for cocaine metabolites']],
 ask:'Which process best explains her bleeding from IV sites?',
 c:[
  ['HELLP syndrome alone', 'HELLP features hemolysis and high liver enzymes with hypertension.'],
  ['Placenta previa with bleeding from the lower uterine segment', 'Previa is painless.'],
  ['Inherited von Willebrand disease', 'This would not cause sudden DIC findings.'],
  ['Separation of the placenta releases tissue factor into her circulation, causing disseminated intravascular coagulation', 'Correct. Placental abruption is premature separation of the placenta, causing painful bleeding, a firm tender uterus and fetal distress. Risk factors: trauma, hypertension, smoking, cocaine. Release of tissue factor (thromboplastin) can trigger DIC (low fibrinogen and platelets, prolonged PT, high D-dimer).'],
  ['Dilutional coagulopathy from IV fluids', 'Too little fluid has been given to explain these values.'],
  ['Immune thrombocytopenia during pregnancy', 'This would not prolong PT or lower fibrinogen.']
 ], a:3,
 k:'Placental abruption: painful bleeding, tender firm uterus, fetal distress; risk factors trauma, hypertension, smoking, cocaine. Complication: DIC (tissue factor release).'
},
{
 id:'rp57', s:'Reproductive', d:'Anatomy',
 q:'Two men are evaluated on the same afternoon in a urology clinic. The first, a 70-year-old, reports 2 years of progressive difficulty starting his urinary stream, a stream that is weak and intermittent, a sensation of incomplete emptying, and waking three times each night to urinate. He has no hematuria, dysuria, fever or bone pain, and no weight loss. Digital rectal examination reveals a symmetrically enlarged prostate of smooth, rubbery consistency with a preserved median sulcus and no nodules; post-void residual volume by bladder ultrasound is 180 mL. The second, a 66-year-old, presents only because his brother was recently diagnosed with prostate cancer; he voids normally, has no nocturia, and feels entirely well. On digital rectal examination the prostate is of normal overall size but contains a hard, irregular, fixed nodule on the posterior surface of the right lobe, and the median sulcus on that side is effaced. Transrectal ultrasound-guided biopsy of the nodule later shows adenocarcinoma with a Gleason score of 3+4. The attending physician asks the students to explain, in terms of prostatic zonal anatomy and its relationship to the prostatic urethra and the rectal wall, why one man has obstructive symptoms with no palpable nodule while the other has a palpable nodule with no symptoms at all.',
 labs:[['Prostate-specific antigen (patient 1)','3.2 ng/mL (<4)'],['Prostate-specific antigen (patient 2)','11.4 ng/mL (<4)'],['Creatinine (patient 1)','1.3 mg/dL (0.6-1.2)'],['Creatinine (patient 2)','0.9 mg/dL (0.6-1.2)'],['Urinalysis (both)','No blood, no leukocyte esterase, no nitrites'],['Hemoglobin (patient 2)','14.8 g/dL (13.5-17.5)'],['Alkaline phosphatase (patient 2)','96 U/L (36-120)'],['Calcium (patient 2)','9.3 mg/dL (8.5-10.2)'],['Testosterone (patient 2)','388 ng/dL (300-1,000)'],['Post-void residual (patient 1)','180 mL (<50)']],
 ask:'Which prostate zones are most likely involved in each patient?',
 c:[
  ['Transition zone in patient 1, peripheral zone in patient 2', 'Correct. Benign prostatic hyperplasia arises in the transition (periurethral) zone, compressing the urethra and causing obstructive symptoms. Prostate adenocarcinoma usually arises in the peripheral zone (posterior), palpable on rectal exam, and often causes no urinary symptoms early.'],
  ['Central zone in both patients', 'The central zone surrounds the ejaculatory ducts and is rarely affected.'],
  ['Peripheral zone in patient 1, transition zone in patient 2', 'This is reversed.'],
  ['Peripheral zone in both patients', 'BPH arises in the transition zone.'],
  ['Anterior fibromuscular stroma in patient 1, central zone in patient 2', 'The anterior stroma has no glands.'],
  ['Transition zone in both patients', 'Carcinoma usually arises in the peripheral zone.']
 ], a:0,
 k:'Prostate zones: BPH = transition (periurethral) zone → obstructive symptoms. Carcinoma = peripheral zone (posterior, palpable on DRE), often asymptomatic early.'
},
{
 id:'rs45', s:'Respiratory', d:'Genetics',
 q:'A 44-year-old man who has never smoked has worsening shortness of breath for 2 years. His brother has had cirrhosis since age 30. Examination shows a barrel chest and decreased breath sounds. Spirometry shows obstruction, and CT shows emphysema mainly in the lower lobes. Liver biopsy shows round pink globules in periportal hepatocytes that stain with PAS and resist diastase. Protein electrophoresis shows an almost absent alpha-1 globulin band.',
 labs:[['FEV1/FVC','0.52'],['DLCO','48% predicted'],['ALT','64 U/L'],['Alpha-1 antitrypsin level','Very low'],['Phenotype','PiZZ']],
 ask:'Which mechanism explains both his liver disease and his lung disease?',
 c:[
  ['Excess elastase made by the liver', 'The liver makes the inhibitor, not elastase.'],
  ['Iron deposition damaging both organs', 'Hemochromatosis causes cirrhosis, diabetes and cardiomyopathy, not emphysema.'],
  ['A misfolded protein is retained in the hepatocyte endoplasmic reticulum, injuring the liver, while low circulating levels leave lung elastin unprotected from neutrophil elastase', 'Correct. Alpha-1 antitrypsin deficiency (codominant SERPINA1; PiZ allele) causes misfolded protein to polymerize in hepatocyte ER (PAS-positive, diastase-resistant globules, cirrhosis, HCC risk). Low serum levels allow unopposed elastase, causing panacinar emphysema, lower lobes first, at a young age; smoking accelerates it.'],
  ['Centriacinar emphysema from smoking', 'He never smoked, and lower lobe panacinar disease is typical of AAT deficiency.'],
  ['Defective chloride channel causing thick secretions', 'Cystic fibrosis causes bronchiectasis and biliary cirrhosis with upper lobe disease.'],
  ['Copper accumulation in hepatocytes and the lung', 'Wilson disease affects liver and brain.']
 ], a:2,
 k:'Alpha-1 antitrypsin deficiency (PiZZ, codominant): misfolded AAT in hepatocyte ER (PAS+, diastase-resistant) → cirrhosis; low serum AAT → panacinar lower-lobe emphysema in young adults.'
},
{
 id:'rs46', s:'Respiratory', d:'Behavioral science',
 q:'A 52-year-old woman who smokes 20 cigarettes a day and has a 30 pack-year history presents specifically to discuss stopping. She has set a quit date 2 weeks from today and has arranged for her partner, who also smokes, to quit at the same time. She made two serious previous attempts: one using nicotine patches alone, which failed at 5 weeks when intense cravings returned during a stressful period, and one unaided, which failed within 4 days. She smokes her first cigarette 20 minutes after waking and has a Fagerström score of 6. She has no history of seizures, no head injury, no anorexia nervosa or bulimia, no alcohol or benzodiazepine dependence and no current or past depression, bipolar disorder or psychosis, and she takes no monoamine oxidase inhibitor; her renal function is normal. Her physician discusses the options and she chooses an oral agent that binds with high affinity and high selectivity to the alpha-4 beta-2 subtype of the neuronal nicotinic acetylcholine receptor in the ventral tegmental area, where it produces a submaximal, approximately 40 to 60%, degree of receptor activation compared with nicotine, releasing a modest amount of dopamine in the nucleus accumbens, while simultaneously occupying the receptor so that nicotine inhaled from a cigarette cannot bind and cannot produce its usual surge of dopamine. She is advised to start the drug 1 week before her quit date, to titrate the dose over that week, to take it after food with a full glass of water, and that nausea and unusually vivid or strange dreams are the commonest adverse effects.',
 labs:[['Smoking history','30 pack-years'],['Fagerström score','6'],['Time to first cigarette','20 minutes'],['Previous attempts','Patches (5 weeks), unaided (4 days)'],['Seizure history','None'],['Eating disorder','None'],['Psychiatric history','None'],['Renal function','Normal'],['Receptor occupancy','Partial activation plus blockade'],['Counselled side effects','Nausea, vivid dreams']],
 ask:'Which mechanism best explains why this drug reduces both cravings and the reward from smoking?',
 c:[
  ['It inhibits the enzyme that metabolizes nicotine', 'Blocking nicotine metabolism would prolong its effects.'],
  ['It is a competitive antagonist at muscarinic receptors', 'Varenicline acts on nicotinic receptors.'],
  ['It is an opioid antagonist that reduces reward', 'Naltrexone is used for alcohol and opioid use disorders.'],
  ['It is a full agonist that replaces nicotine', 'That describes nicotine replacement.'],
  ['It blocks dopamine and norepinephrine reuptake', 'This is bupropion.'],
  ['It is a partial agonist: it gives enough receptor stimulation to ease withdrawal while blocking the full effect of nicotine', 'Correct. Varenicline is a partial agonist at the alpha-4 beta-2 nicotinic receptor. It reduces cravings and withdrawal by mild stimulation and reduces the reward of smoking by occupying the receptor. Side effects: nausea, vivid dreams, insomnia. Bupropion (NE/DA reuptake inhibitor) and nicotine replacement are other options; combining counseling and medicine works best.']
 ], a:5,
 k:'Varenicline: partial agonist at alpha-4 beta-2 nicotinic receptor → ↓craving and ↓reward. Side effects: nausea, vivid dreams. Bupropion: NE/DA reuptake inhibitor (avoid in seizures, eating disorders).'
},
{
 id:'rs47', s:'Respiratory', d:'Microbiology',
 q:'A 38-year-old man from Kentucky has fever, cough and weight loss for 6 weeks. He recently helped clear out an old barn with bird and bat droppings. He has HIV and his CD4 count is 60/μL. Examination shows a large liver and spleen, enlarged lymph nodes and ulcers in his mouth. Chest radiograph shows diffuse small nodules. Bone marrow biopsy shows macrophages packed with tiny oval yeasts (2–4 μm).',
 labs:[['White cells','2,600/μL'],['Platelets','74,000/μL'],['AST','140 U/L'],['LDH','780 U/L'],['Urine antigen','Positive'],['Ferritin','4,200 ng/mL']],
 ask:'Which organism is most likely?',
 c:[
  ['Blastomyces dermatitidis', 'Blastomyces is a large yeast with a broad-based bud and causes skin and bone lesions.'],
  ['Cryptococcus neoformans', 'Cryptococcus has a thick capsule and causes meningitis.'],
  ['Leishmania donovani', 'Leishmania amastigotes in macrophages have a kinetoplast and occur in tropical regions.'],
  ['Histoplasma capsulatum', 'Correct. Histoplasma is endemic in the Ohio and Mississippi River valleys and is found in bird and bat droppings. The small yeasts live inside macrophages. In AIDS it disseminates: fever, hepatosplenomegaly, pancytopenia, oral ulcers. Diagnosis: urine antigen, culture. Treat with amphotericin B then itraconazole.'],
  ['Pneumocystis jirovecii', 'Pneumocystis causes diffuse interstitial pneumonia and does not live inside macrophages as yeasts.'],
  ['Coccidioides immitis', 'Coccidioides forms spherules with endospores and is found in the Southwest.']
 ], a:3,
 k:'Histoplasma: Ohio/Mississippi valleys, bird/bat droppings, small yeast inside macrophages; disseminated in AIDS (hepatosplenomegaly, pancytopenia, oral ulcers). Urine antigen. Itraconazole; amphotericin B for severe.'
},
{
 id:'rs48', s:'Respiratory', d:'Pathology',
 q:'A 61-year-old woman has sudden shortness of breath and sharp pain on the right side of her chest when she breathes in, 5 days after hip replacement. She coughed up a little blood. Her heart rate is 118/min, respiratory rate 28/min and oxygen saturation 88% on room air. CT angiography shows a filling defect in a branch of the right lower lobe pulmonary artery and a wedge-shaped density at the lung base touching the pleura.',
 labs:[['pH','7.49'],['PaO2','58 mm Hg'],['PaCO2','30 mm Hg'],['A-a gradient','52 mm Hg (high)'],['D-dimer','High'],['Troponin','Normal']],
 ask:'Which mechanism best explains her low oxygen level?',
 c:[
  ['Reduced oxygen-carrying capacity from anemia', 'Anemia lowers oxygen content, not PaO2.'],
  ['Blood is diverted from blocked vessels to other lung areas, which become overperfused relative to their ventilation (V/Q mismatch)', 'Correct. In pulmonary embolism, the blocked area becomes dead space (high V/Q), while the redirected blood overperfuses other regions (low V/Q), causing hypoxemia with a high A-a gradient. Hyperventilation causes respiratory alkalosis. Infarcts are wedge-shaped, hemorrhagic and peripheral, causing pleuritic pain and hemoptysis; the dual blood supply (bronchial arteries) makes infarction uncommon in healthy lungs.'],
  ['Low inspired oxygen', 'She is breathing room air at normal pressure.'],
  ['Hypoventilation from chest pain', 'Her PaCO2 is low, showing hyperventilation.'],
  ['A complete anatomic right-to-left shunt through the heart', 'No intracardiac shunt is described.'],
  ['Diffusion block from thickened alveolar walls', 'Nothing suggests interstitial disease.']
 ], a:1,
 k:'PE: V/Q mismatch (dead space + overperfused regions) → hypoxemia with ↑A-a gradient, respiratory alkalosis. Infarcts are wedge-shaped, hemorrhagic, pleural-based (dual blood supply makes them less common).'
},
{
 id:'rs49', s:'Respiratory', d:'Physiology',
 q:'In a physiology laboratory, red blood cells are placed in a solution and exposed to carbon dioxide at tissue levels. Within seconds, bicarbonate appears in the solution outside the cells, and chloride moves into the cells, while the pH inside the cells changes little. When acetazolamide is added, bicarbonate formation slows markedly. When a drug that blocks a red cell membrane anion exchanger (band 3) is added instead, bicarbonate stays inside the cells and chloride does not enter.',
 ask:'Which statement best describes how most carbon dioxide is carried in the blood?',
 c:[
  ['As bicarbonate made in plasma by plasma carbonic anhydrase', 'The enzyme is inside red cells.'],
  ['Mainly dissolved in plasma', 'Dissolved CO2 is about 5–10%.'],
  ['As carbonic acid in plasma', 'Carbonic acid quickly dissociates; plasma has little carbonic anhydrase.'],
  ['Bound to albumin', 'Plasma proteins carry only a small amount as carbamino compounds.'],
  ['As bicarbonate in plasma, formed inside red cells by carbonic anhydrase and exchanged for chloride (chloride shift)', 'Correct. About 70% of CO2 is carried as bicarbonate. In red cells, carbonic anhydrase converts CO2 and water to H2CO3, which forms H+ (buffered by hemoglobin) and HCO3−. HCO3− leaves via the band 3 Cl−/HCO3− exchanger (chloride shift). About 20% is carried as carbaminohemoglobin and 10% dissolved. The process reverses in the lungs.'],
  ['Mainly bound to the heme iron of hemoglobin', 'CO2 binds to amino groups of globin (carbamino), not heme iron.']
 ], a:4,
 k:'CO2 transport: ~70% bicarbonate (RBC carbonic anhydrase, chloride shift via band 3), ~20% carbaminohemoglobin, ~10% dissolved. Reverses in lungs.'
},
{
 id:'rs50', s:'Respiratory', d:'Anatomy',
 q:'A 70-year-old man with chronic heart failure has a large right pleural effusion causing orthopnea, and a therapeutic thoracentesis is planned at the bedside. He is seated upright, leaning forward over a padded bedside table with his arms resting on a pillow, a position that widens the posterior intercostal spaces and allows fluid to collect dependently. He is cooperative, is not coughing, has a normal platelet count and coagulation screen, and takes no anticoagulant. Bedside ultrasonography performed by the operator with the probe in the posterior axillary and scapular lines demonstrates a large anechoic effusion with a measured depth of 6 cm extending from the seventh to the tenth intercostal spaces at the posterior scapular line, a freely floating atelectatic lower lobe, clear visualization of the diaphragm and the liver below it, and no loculation or septation. Before selecting a site, the supervising physician reviews with the resident that the pleural reflection extends approximately two rib spaces below the lower border of the lung, reaching ribs 8 and 10 at the midclavicular line, ribs 10 and 12 at the midaxillary line and ribs 10 and 12 posteriorly at the paravertebral line, and that the intercostal vein, artery and nerve run together in the costal groove on the inferior aspect of each rib, with a smaller collateral bundle running along the superior border of the rib below, so that the safest point of entry within an intercostal space is defined by this arrangement. The resident must choose both the interspace and the position of the needle within it.',
 labs:[['Patient position','Upright, leaning forward'],['Effusion depth on ultrasound','6 cm'],['Fluid extent','7th to 10th interspaces, scapular line'],['Loculation','None'],['Diaphragm','Clearly visualized'],['Platelet count and coagulation','Normal'],['Anticoagulant use','None'],['Neurovascular bundle','In costal groove of each rib'],['Pleural reflection, paravertebral line','Rib 12'],['Lower lung border, paravertebral line','Rib 10']],
 ask:'Where should the needle be placed to remove fluid safely?',
 c:[
  ['In the 5th intercostal space at the anterior axillary line', 'This is the safe triangle for chest tubes; in a sitting patient it lies above most of the fluid.'],
  ['In the 2nd intercostal space at the midclavicular line', 'This is used for needle decompression of tension pneumothorax.'],
  ['In the 12th intercostal space at the midaxillary line', 'There is no 12th intercostal space, and this is below the pleura.'],
  ['In the 8th or 9th intercostal space at the posterior scapular line, passing over the upper edge of the lower rib', 'Correct. At the midaxillary line the lung ends at rib 8 and the pleura at rib 10; posteriorly (scapular line) lung reaches rib 10 and pleura rib 12, but fluid fills the costodiaphragmatic recess. Needles go above the lower rib because the intercostal vein, artery and nerve (VAN) run in the groove under each rib. Going below rib 10 risks the liver or spleen.'],
  ['Directly over the middle of a rib', 'The needle should pass in the intercostal space over the upper rib edge.'],
  ['In the 11th intercostal space, just under the lower edge of the upper rib', 'This is too low and hits the neurovascular bundle.']
 ], a:3,
 k:'Thoracentesis: posteriorly at scapular line, between ribs 7–9, over the superior edge of the lower rib (VAN runs under each rib). Pleura extends 2 ribs below lung (midclavicular 6/8, midaxillary 8/10, paravertebral 10/12).'
},
{
 id:'rs51', s:'Respiratory', d:'Pathology',
 q:'A 22-year-old man sustains a closed, comminuted mid-shaft fracture of the right femur in a motorcycle crash, with no head injury, no chest trauma on CT, no long bone fracture elsewhere and no intra-abdominal injury; he is neurologically normal on arrival with a Glasgow Coma Scale of 15, and is placed in skeletal traction awaiting intramedullary nailing. Thirty-six hours after the injury he becomes acutely confused and agitated, pulling at his lines, with a Glasgow Coma Scale falling to 12, and develops tachypnea at 34/min with an oxygen saturation of 84% on room air requiring 60% oxygen. His temperature is 38.4°C and pulse 128/min with a blood pressure of 108/64 mm Hg. Examination shows a crop of 2 mm non-blanching red-brown petechiae confined to the upper anterior chest, both anterior axillary folds, the supraclavicular fossae, the conjunctivae and the oral mucosa, with none on the lower limbs; the fractured thigh is swollen but the compartments are soft and the distal pulses are intact, with no calf tenderness and no clinically evident deep vein thrombosis. Chest radiography shows diffuse bilateral patchy alveolar opacities sparing the apices in a snowstorm pattern, and CT pulmonary angiography shows no filling defect in any pulmonary artery. Dilated funduscopy shows scattered cotton-wool spots and small retinal hemorrhages with intravascular fat globules visible in some retinal vessels. Laboratory studies show a platelet count fallen from 260,000 to 84,000/mm³, a hemoglobin fallen from 13.6 to 10.1 g/dL without external bleeding, a normal prothrombin time and fibrinogen, an unremarkable blood film without schistocytes, and fat droplets seen on Sudan staining of a spun urine specimen.',
 labs:[['Interval after fracture','36 hours'],['Oxygen saturation','84% on room air'],['Platelet count','84,000/mm³ (was 260,000)'],['Hemoglobin','10.1 g/dL (was 13.6)'],['Prothrombin time and fibrinogen','Normal'],['Blood film','No schistocytes'],['Petechiae distribution','Chest, axillae, conjunctivae'],['Chest radiograph','Diffuse bilateral patchy opacities'],['CT pulmonary angiography','No filling defect'],['Urine Sudan stain','Fat droplets']],
 ask:'Which process best explains his findings?',
 c:[
  ['Pulmonary contusion from blunt chest trauma', 'Contusions appear within hours and do not cause petechiae.'],
  ['Fat globules from marrow enter the circulation and block small vessels, then break down into free fatty acids that injure endothelium', 'Correct. Fat embolism syndrome follows long bone fractures (especially femur) or orthopedic surgery, usually 24–72 hours later. Triad: hypoxemia (ARDS-like lung injury), neurologic changes and petechial rash (chest, axilla, conjunctivae), with thrombocytopenia. Fat droplets can pass through lungs to the brain. Treatment is supportive; early fixation of fractures reduces risk.'],
  ['Amniotic fluid in the maternal circulation', 'This occurs during delivery.'],
  ['A large clot from the leg veins blocking the main pulmonary artery', 'A large PE does not cause petechiae or fat in urine.'],
  ['Air entering a central vein during transport', 'Air embolism occurs immediately during line placement or trauma.'],
  ['Bacterial infection of the lungs after aspiration', 'Aspiration pneumonia does not cause petechiae.']
 ], a:1,
 k:'Fat embolism syndrome: 24–72 h after long bone fracture; hypoxemia, confusion, petechiae (chest, axilla, conjunctiva), thrombocytopenia. Mechanical blockage + free fatty acid endothelial injury.'
},
{
 id:'rs52', s:'Respiratory', d:'Physiology',
 q:'Students compare oxygen binding by hemoglobin under two conditions that model the tissues and the lungs. In "tissue" conditions (PCO2 46 mm Hg, pH 7.36), the oxygen dissociation curve lies to the right of the curve under "lung" conditions (PCO2 40 mm Hg, pH 7.40). In a second experiment, deoxygenated blood is found to carry more CO2 than oxygenated blood at the same PCO2.',
 ex:[{t:'line',title:'Oxygen dissociation curves',x:{label:'PO2 (mm Hg)',min:0,max:100,step:20},y:{label:'Saturation (%)',min:0,max:100,step:20},series:[{name:'Lung conditions',pts:[[0,0],[10,12],[20,35],[27,50],[40,76],[60,90],[100,98]]},{name:'Tissue conditions',dash:true,pts:[[0,0],[10,8],[20,26],[32,50],[40,65],[60,85],[100,97]]}]}],
 ask:'Which pair of effects explains these two findings?',
 c:[
  ['The Haldane effect for the curve shift and the Bohr effect for CO2 carriage', 'This is reversed.'],
  ['Positive cooperativity for both', 'Cooperativity explains the sigmoid shape, not these shifts.'],
  ['Increased 2,3-BPG for both', 'No change in 2,3-BPG is described.'],
  ['Carbon monoxide binding for both', 'CO shifts the curve left.'],
  ['The Fick principle for both', 'Fick relates oxygen consumption and cardiac output.'],
  ['The Bohr effect (CO2 and H+ lower hemoglobin\'s oxygen affinity) and the Haldane effect (deoxygenated hemoglobin binds more CO2 and H+)', 'Correct. Bohr effect: in tissues, high CO2 and H+ shift the curve right, helping oxygen unloading. Haldane effect: in lungs, oxygen binding causes hemoglobin to release CO2 and H+, helping CO2 unloading; in tissues, deoxyhemoglobin takes up more CO2 and H+.']
 ], a:5,
 k:'Bohr effect: ↑CO2/H+ ↓ hemoglobin O2 affinity (right shift) → O2 unloading in tissues. Haldane effect: O2 binding releases CO2/H+ in lungs; deoxyHb carries more CO2.'
},
{
 id:'sk28', s:'Skin', d:'Genetics',
 q:'A 3-year-old girl is referred because of blisters on the hands and feet since she began walking at 11 months. The blisters appear within hours of prolonged walking, running or playing in warm weather, are most numerous on the plantar surfaces and the palms after she grips playground bars, and are provoked by friction rather than by heat alone. They are tense, filled with clear fluid, 5 to 15 mm across, and heal within a week leaving no scar, no milia and no change in pigmentation. She has never had blisters in the mouth, the eyes or the perianal area, her nails are normal and intact, her teeth are normally formed, and her growth and development are on track. Her father had identical blisters as a child that improved markedly after adolescence, and a paternal aunt is similarly affected; no one in the family has scarring, nail loss, difficulty swallowing or anemia. Examination today shows three intact tense bullae on the right sole and two eroded areas on the left heel, with normal skin elsewhere. Electron microscopy of a freshly induced blister shows the plane of separation within the cytoplasm of the basal keratinocytes above an intact basement membrane, with clumped tonofilaments, and immunofluorescence mapping localizes type VII collagen and laminin-332 to the floor of the blister.',
 labs:[['Age at onset','11 months, with walking'],['Provoking factor','Friction, warm weather'],['Healing','No scarring, no milia'],['Mucosal involvement','None'],['Nails and teeth','Normal'],['Family history','Father and paternal aunt'],['Electron microscopy','Split within basal keratinocytes'],['Tonofilaments','Clumped'],['Type VII collagen','On blister floor'],['Laminin-332','On blister floor']],
 ask:'A mutation in which gene(s) is most likely?',
 c:[
  ['Desmoglein 3', 'Antibodies to desmoglein 3 cause pemphigus vulgaris, an acquired suprabasal split.'],
  ['BP180 (type XVII collagen)', 'Autoantibodies cause bullous pemphigoid; mutations cause junctional EB.'],
  ['Filaggrin', 'Filaggrin loss causes ichthyosis vulgaris and atopic dermatitis.'],
  ['Laminin-332', 'Junctional EB splits within the lamina lucida.'],
  ['Keratin 5 or keratin 14', 'Correct. Epidermolysis bullosa simplex is usually autosomal dominant, caused by mutations in keratin 5 or 14, the intermediate filaments of basal keratinocytes. Friction makes basal cells break apart, causing blisters that heal without scars. Deeper forms: junctional EB (laminin-332, in the lamina lucida) and dystrophic EB (type VII collagen, anchoring fibrils, scarring).'],
  ['Type VII collagen', 'Dystrophic EB splits below the basement membrane and scars.']
 ], a:4,
 k:'Epidermolysis bullosa: simplex (keratin 5/14, basal cell split, AD, no scarring); junctional (laminin-332, BP180, lamina lucida); dystrophic (type VII collagen, sublamina densa, scarring).'
},
{
 id:'sk29', s:'Skin', d:'Microbiology',
 q:'A 6-year-old boy is brought in because of bumps on his trunk and arms that his mother first noticed 3 months ago and that have slowly increased in number. His 4-year-old sister, who shares his bath, has developed about six similar bumps. Examination shows approximately 20 firm, smooth, waxy, skin-colored to pearly dome-shaped papules 2 to 4 mm in diameter scattered over the chest, abdomen, axillae and upper arms, many with a central depression; several lesions lie within a patch of eczema on the left antecubital fossa and are surrounded by a halo of erythema and fine scale. None is tender, and there is no fever, lymphadenopathy or mucosal involvement. He has atopic dermatitis treated with emollients and intermittent hydrocortisone. A lesion is expressed with a curette and the white core is examined microscopically, showing enlarged keratinocytes containing large, homogeneous, eosinophilic cytoplasmic inclusions that displace the nucleus to the periphery; no multinucleate giant cells are present. His mother asks whether the bumps are warts, whether they need to be removed, whether he can swim or share towels, and how long they will take to clear on their own. She also wants to know whether the bumps around the eczema patch are a different problem, and whether scratching is what has spread them along his arm.',
 labs:[['Number of lesions','About 20'],['Morphology','Umbilicated dome-shaped papules'],['Mucosal involvement','None'],['Sibling affected','Yes'],['Curette preparation','Eosinophilic cytoplasmic inclusions'],['Multinucleate giant cells','Absent'],['Surrounding eczema','Present on left arm'],['Fever','Absent'],['HIV risk factors','None'],['Duration','3 months']],
 ask:'Which feature best describes the cause of these lesions?',
 c:[
  ['A parvovirus infecting erythroid precursors', 'Parvovirus B19 causes slapped-cheek rash.'],
  ['A bacterial infection with Staphylococcus aureus', 'Impetigo causes honey-colored crusts.'],
  ['A poxvirus that replicates in the cytoplasm, forming eosinophilic inclusion bodies', 'Correct. Molluscum contagiosum is a poxvirus (large, enveloped, double-stranded DNA) that, unusually for a DNA virus, replicates in the cytoplasm. It causes umbilicated papules spread by contact; Henderson-Paterson (molluscum) bodies are seen. Lesions resolve on their own over months; extensive lesions suggest immunodeficiency (HIV) in adults.'],
  ['A dermatophyte fungus', 'Tinea causes scaly annular plaques.'],
  ['A herpesvirus with intranuclear inclusions', 'HSV and VZV cause vesicles with multinucleated giant cells.'],
  ['A papillomavirus that causes koilocytes', 'HPV causes warts with koilocytes, not umbilicated papules.']
 ], a:2,
 k:'Molluscum contagiosum: poxvirus (cytoplasmic DNA replication); umbilicated dome-shaped papules; molluscum bodies (eosinophilic cytoplasmic inclusions); widespread in HIV.'
},
{
 id:'sk30', s:'Skin', d:'Pathology',
 q:'A 28-year-old woman with epilepsy started lamotrigine 2 weeks ago. She now has fever, sore eyes and painful mouth sores, followed by dusky red target-like spots on her trunk that are blistering. The top layer of her skin separates with gentle sideways pressure (positive Nikolsky sign). About 8% of her body surface area is detached. Biopsy shows full-thickness necrosis of the epidermis with a sparse inflammatory infiltrate and a subepidermal split.',
 labs:[['White cells','4,000/μL'],['Creatinine','0.9 mg/dL'],['Glucose','108 mg/dL'],['Mycoplasma PCR','Negative']],
 ask:'Which mechanism best explains her skin damage?',
 c:[
  ['A cytotoxic T-cell reaction to the drug that causes widespread keratinocyte apoptosis', 'Correct. Stevens-Johnson syndrome (<10% body surface) and toxic epidermal necrolysis (>30%) are type IV (cytotoxic CD8 T cell) reactions, with granulysin and Fas ligand causing keratinocyte death. Common triggers: anticonvulsants (lamotrigine, carbamazepine), allopurinol, sulfonamides, NSAIDs, nevirapine. HLA-B*15:02 is linked to carbamazepine SJS in some Asian groups. Stop the drug and give burn-unit care.'],
  ['IgE-mediated mast cell degranulation', 'Urticaria does not cause epidermal necrosis.'],
  ['Immune complex deposition in small vessels', 'This causes palpable purpura (vasculitis).'],
  ['Antibodies against desmoglein 1 and 3', 'Pemphigus causes intraepidermal acantholysis, not full-thickness necrosis.'],
  ['A toxin made by Staphylococcus aureus that cleaves desmoglein 1', 'Staphylococcal scalded skin syndrome splits the upper epidermis and spares mucosa.'],
  ['Antibodies against hemidesmosome proteins', 'Bullous pemphigoid causes tense blisters without mucosal necrosis.']
 ], a:0,
 k:'SJS (<10% BSA)/TEN (>30%): type IV cytotoxic T-cell reaction → keratinocyte apoptosis, full-thickness necrosis, mucosal involvement. Triggers: anticonvulsants, allopurinol, sulfa, NSAIDs. Stop drug, supportive care.'
},
{
 id:'sk31', s:'Skin', d:'Histology',
 q:'In a contact hypersensitivity experiment, a hapten is painted on shaved mouse skin. Within 4 hours, a population of dendritic cells residing in the suprabasal epidermis takes up the hapten; these cells express CD1a, S-100 and langerin, extend processes between keratinocytes and form junctions with them through E-cadherin. After hapten application they downregulate E-cadherin, detach from the surrounding keratinocytes, upregulate CCR7 and MHC class II, and migrate through dermal lymphatics to the draining lymph node, where they are found in the paracortex presenting hapten-modified peptides to naive T cells; adoptive transfer of these cells alone to a naive mouse transfers sensitization to the hapten. Electron microscopy of the epidermal population shows distinctive rod-shaped cytoplasmic organelles with a central striated line and a vesicular dilation at one end, giving a tennis racket profile. In a separate clinical case reviewed at the same session, a 14-month-old boy has a seborrheic-looking scalp eruption with petechiae, lytic skull lesions and polyuria from diabetes insipidus; biopsy of a skin lesion shows sheets of cells with grooved coffee-bean nuclei that stain for CD1a and langerin and contain the same organelles. The students are asked to name the epidermal population carrying the hapten, to explain how adoptive transfer proves its role, and to say what the infant’s biopsy findings have in common with it.',
 labs:[['Markers','CD1a, S-100, langerin'],['Location','Suprabasal epidermis'],['Adhesion molecule','E-cadherin, downregulated after hapten'],['Migration receptor','CCR7 upregulated'],['Node localization','Paracortex'],['Adoptive transfer','Transfers sensitization'],['Electron microscopy','Tennis racket granules'],['Infant biopsy','Grooved nuclei, CD1a positive'],['Infant skull','Lytic lesions'],['Infant pituitary','Diabetes insipidus']],
 ask:'Which cells are being described?',
 c:[
  ['Melanocytes', 'Melanocytes are in the basal layer and make melanin in melanosomes.'],
  ['Keratinocytes in the stratum basale', 'Keratinocytes do not migrate to lymph nodes.'],
  ['Langerhans cells, antigen-presenting dendritic cells of the epidermis', 'Correct. Langerhans cells (from bone marrow monocyte lineage) live in the stratum spinosum, express CD1a, S-100 and langerin (CD207), and have Birbeck granules (tennis racket shape). They take up antigens and present them to T cells in lymph nodes (contact dermatitis sensitization). Clonal growth causes Langerhans cell histiocytosis (lytic bone lesions, rash, diabetes insipidus).'],
  ['Plasma cells', 'Plasma cells secrete antibodies and are in the dermis.'],
  ['Merkel cells', 'Merkel cells are touch receptors with neuroendocrine granules.'],
  ['Mast cells', 'Mast cells are in the dermis and contain histamine granules.']
 ], a:2,
 k:'Langerhans cells: epidermal dendritic APCs (CD1a, S-100, langerin), Birbeck granules (tennis racket); migrate to lymph nodes. Langerhans cell histiocytosis: lytic bone lesions, rash, DI.'
},
{
 id:'sk32', s:'Skin', d:'Pathology',
 q:'A 26-year-old woman comes to clinic because of painful lumps on both shins for 2 weeks. She also reports 3 weeks of low-grade fever to 38.1°C, aching in both ankles that makes walking uncomfortable, a dry cough and fatigue. Examination shows six tender, warm, poorly demarcated erythematous nodules 2 to 5 cm across over the pretibial surfaces of both legs, with overlying skin that is smooth and intact; the older lesions have taken on a bruise-like yellow-green hue. None has ulcerated, suppurated or formed a sinus. Both ankles are mildly swollen and tender over the joint line with full range of motion. There is no rash elsewhere, no oral or genital ulceration and no lymphadenopathy. She has not traveled, has no diarrhea, takes no oral contraceptive, and a pregnancy test is negative; a throat swab and antistreptolysin O titer are negative, and a tuberculin skin test is nonreactive. Chest radiography shows symmetric bilateral hilar lymphadenopathy with clear lung fields. An incisional biopsy of a nodule extends into the subcutis and shows widening of the fibrous septa between fat lobules with lymphocytes, neutrophils and small granulomatous collections, no vasculitis, and no fat necrosis within the lobules themselves. She asks whether the lumps will leave scars, whether the chest x-ray finding and the leg lumps are one illness or two, and whether she needs a lung biopsy to find out.',
 labs:[['Temperature','38.1°C'],['Erythrocyte sedimentation rate','72 mm/h'],['Antistreptolysin O titer','Negative'],['Tuberculin skin test','Nonreactive'],['Pregnancy test','Negative'],['Chest radiograph','Bilateral hilar lymphadenopathy'],['Serum calcium','9.8 mg/dL'],['Angiotensin-converting enzyme','Mildly elevated'],['Biopsy','Septal panniculitis without vasculitis'],['Ulceration','None']],
 ask:'Which statement best describes these skin lesions?',
 c:[
  ['They are infected hair follicles', 'Folliculitis causes pustules around hair follicles.'],
  ['They are noncaseating granulomas in the dermis from sarcoidosis', 'Biopsy shows septal panniculitis, not granulomas.'],
  ['They are a lobular panniculitis with vasculitis that ulcerates', 'Erythema induratum (TB) affects calves and ulcerates.'],
  ['They are metastatic deposits of lymphoma', 'Nodules from lymphoma do not show septal panniculitis.'],
  ['They are calcified deposits from hypercalcemia', 'Calcinosis is firm and not inflamed.'],
  ['They are a reactive septal panniculitis linked to infections, sarcoidosis, IBD and drugs, and usually heal without scarring', 'Correct. Erythema nodosum is a hypersensitivity septal panniculitis causing tender red shin nodules. Causes: streptococcal infection, sarcoidosis (Löfgren syndrome: erythema nodosum, hilar adenopathy, arthritis, fever), IBD, TB, coccidioidomycosis, histoplasmosis, pregnancy and oral contraceptives. Treat the cause; it resolves without scars.']
 ], a:5,
 k:'Erythema nodosum: septal panniculitis, tender red shin nodules; causes sarcoidosis (Löfgren), strep, IBD, TB, fungi, pregnancy/OCPs. Resolves without scarring.'
},
{
 id:'sk33', s:'Skin', d:'Microbiology',
 q:'A 74-year-old man with rheumatoid arthritis on methotrexate comes to clinic with 3 days of burning, stabbing pain and marked sensitivity to clothing over the right side of the chest, which preceded any visible change in the skin and was initially investigated as possible cardiac pain. Yesterday, clusters of small clear vesicles on an erythematous base appeared, and today they form a band extending from the right paraspinal region around the lateral chest wall to the right sternal border, stopping abruptly at the anterior midline, with normal skin above and below the band. Some vesicles have become pustular. He is afebrile and well. He had chickenpox at age 6 and has never received a zoster vaccine. His daughter has just given birth and is staying in the house with his 3-week-old granddaughter, who has had no vaccinations, and his son-in-law has never had chickenpox. A Tzanck smear scraped from the base of a fresh vesicle shows multinucleated giant cells with molded nuclei, and direct fluorescent antibody testing of vesicle fluid is positive. He is started on valacyclovir within 72 hours of rash onset and asks where the virus has been for the past 68 years, whether he is infectious, and what precautions the household needs.',
 labs:[['Pain before rash','3 days'],['Rash distribution','Single dermatome, stops at midline'],['Tzanck smear','Multinucleated giant cells'],['Direct fluorescent antibody','Positive'],['Temperature','36.9°C'],['Immunosuppression','Methotrexate'],['Prior chickenpox','Age 6'],['Zoster vaccination','None'],['Household contacts','Newborn, nonimmune adult'],['Time from rash onset to therapy','< 72 hours']],
 ask:'Where has the virus been living, and what should he be told?',
 c:[
  ['In B lymphocytes; he can spread it by saliva', 'This describes Epstein-Barr virus.'],
  ['In the trigeminal ganglion; he can spread shingles directly', 'The chest rash comes from a thoracic dorsal root ganglion, and contacts get chickenpox, not shingles.'],
  ['In the anterior horn cells; he cannot spread it', 'VZV is latent in sensory, not motor, neurons.'],
  ['In the dorsal root ganglion of that nerve; he can spread varicella to people who are not immune through contact with the blister fluid', 'Correct. Varicella-zoster virus becomes latent in sensory ganglia (dorsal root or trigeminal) after chickenpox and reactivates with age or weak immunity, causing a painful dermatomal rash (shingles). Contact with lesions can cause chickenpox in non-immune people. Treat with acyclovir or valacyclovir; recombinant zoster vaccine is given to adults 50 and older. Complications: postherpetic neuralgia.'],
  ['In the sacral ganglia; he can spread it by sexual contact', 'This describes HSV-2.'],
  ['In the skin cells of the chest; he cannot spread it', 'VZV is latent in neurons, and lesions are contagious.']
 ], a:3,
 k:'VZV: latent in dorsal root/trigeminal ganglia; reactivation = dermatomal painful vesicles (zoster); Tzanck multinucleated giant cells; contagious to non-immune (chickenpox). Acyclovir; recombinant vaccine ≥50; postherpetic neuralgia.'
},
{
 id:"bs41", s:"Biostatistics & epidemiology", d:"Biostatistics",
 q:"A state birth-defects surveillance program investigates whether use of over-the-counter oral decongestants in early pregnancy is associated with gastroschisis, a full-thickness abdominal wall defect that occurs in about 4 of every 10,000 live births. Investigators identify all 200 infants born with gastroschisis in the state over a 6-year period from the mandatory registry, confirmed by review of surgical records. For comparison, they randomly select 800 infants born without any major structural anomaly from birth certificates during the same years, frequency-matched to cases by year of birth. Trained interviewers who are unaware of the study hypothesis conduct a standardized telephone interview with each mother within 24 months of delivery, asking about all medications taken from 1 month before conception through the end of the first trimester, using a calendar with pictures of common product packages to aid recall. Mothers of 30 case infants and 50 control infants report decongestant use in the first trimester. The study team reports the crude measure of association along with its 95% confidence interval, which is 1.6 to 4.3, and then a version adjusted for maternal age, smoking and pre-pregnancy body mass index that changes the estimate very little. At the department meeting, the epidemiologist presenting the findings is asked whether the result can be explained to obstetricians as a statement about how much more likely an exposed pregnancy is to be affected than an unexposed one.",
 labs:[["Cases (gastroschisis)","200"],["Controls (no major anomaly)","800"],["Exposed cases","30"],["Exposed controls","50"],["Unexposed cases","170"],["Unexposed controls","750"],["Birth prevalence of gastroschisis","About 4 per 10,000"],["Crude estimate, 95% CI","1.6 to 4.3"],["Adjusted estimate","Similar to crude"],["Interviewers","Blinded to hypothesis"]],
 ask:"Which statement about the measure of association in this study is most accurate?",
 c:[
  ["The relative risk can be calculated directly as (30/200) ÷ (50/800) = 2.4","That is the ratio of the proportion exposed among cases to the proportion exposed among controls, which is neither the odds ratio nor a risk ratio. Because subjects were sampled by outcome, the investigators chose the case-to-control ratio, so risks of disease cannot be calculated from these data."],
  ["The odds ratio is about 2.6, but it overstates the relative risk substantially because the outcome is uncommon","The odds ratio diverges from the relative risk when the outcome is common, and it then exaggerates the effect. With a rare outcome the two are nearly equal."],
  ["The odds ratio approximates the relative risk only when the exposure is rare in the population","The approximation depends on the rarity of the outcome, not of the exposure."],
  ["The incidence of gastroschisis among exposed pregnancies is 30/80, or 38%","Cases and controls were sampled separately, so the 80 exposed infants are not a cohort; incidence cannot be calculated in a case-control design."],
  ["The odds ratio is about 0.38, indicating that decongestants are protective","This inverts the calculation. Exposure is more common among cases, so the odds ratio is above 1."],
  ["The attributable risk in exposed pregnancies is 2.6 per 10,000 births","Attributable (absolute) risk requires incidence in each exposure group, which a case-control study does not provide without outside population data."],
  ["The odds ratio is about 2.6, and because gastroschisis is rare it closely approximates the relative risk","Correct. In a case-control study the odds ratio is ad/bc = (30 × 750) / (170 × 50) ≈ 2.6. When an outcome is rare (roughly under 10% in the population, the rare disease assumption), the odds of disease approximate the risk of disease in both exposure groups, so the odds ratio approximates the relative risk. Here, with a birth prevalence of 0.04%, it is reasonable to tell clinicians that exposed pregnancies had about 2.6 times the risk, provided bias and confounding are adequately handled."]
 ], a:6,
 k:"Case-control OR = ad/bc. With a rare outcome (rare disease assumption, roughly <10%), OR ≈ RR. Incidence, risk and attributable risk cannot be computed directly from case-control sampling."
},
{
 id:"bs42", s:"Biostatistics & epidemiology", d:"Biostatistics",
 q:"A 66-year-old woman comes to her primary care physician with a full-page magazine advertisement for a new once-yearly intravenous drug for osteoporosis. The headline reads \"Cuts your risk of hip fracture in HALF,\" and smaller print cites a randomized, placebo-controlled trial in postmenopausal women with low bone density. She has never had a fracture, does not smoke, drinks no alcohol and walks daily. Her mother had a hip fracture at age 81. Dual-energy x-ray absorptiometry last month showed a femoral neck T-score of −2.6. Her serum calcium, 25-hydroxyvitamin D and creatinine are normal, and she has no dental procedures planned. She says, \"If it halves my risk, I would be foolish to refuse it, right?\" The physician reviews the trial publication cited in the advertisement. Over 3 years, hip fracture occurred in 2.0% of women given placebo and 1.0% of women given the drug, a statistically significant difference. Acute-phase reactions with fever and myalgias in the first 3 days after the infusion occurred in 30% of women given the drug and 6% given placebo. The trial population was similar to her in age and bone density. The physician wants to describe the expected benefit in the way that research on risk communication shows patients understand most accurately, so that she can weigh it against the side effects and the cost of the infusion visits, and the physician does not want to bias the decision in either direction.",
 labs:[["Femoral neck T-score","−2.6"],["Prior fracture","None"],["Hip fracture, placebo (3 years)","2.0%"],["Hip fracture, drug (3 years)","1.0%"],["Acute-phase reaction, placebo","6%"],["Acute-phase reaction, drug","30%"],["Serum calcium","9.6 mg/dL (8.4-10.2)"],["25-hydroxyvitamin D","34 ng/mL (30-100)"],["Creatinine","0.8 mg/dL (0.6-1.2)"]],
 ask:"Which statement best communicates the expected benefit to this patient?",
 c:[
  ["\"This drug will lower your risk of a hip fracture by 50%.\"","This is the relative risk reduction. It is accurate but, without the baseline risk, patients consistently overestimate the benefit; it is the framing used in the advertisement."],
  ["\"The drug prevents about 50 hip fractures for every 100 women treated.\"","This confuses the relative risk reduction with an absolute number of events prevented."],
  ["\"Your chance of a hip fracture goes down by about 1 percentage point every year.\"","The 1% absolute difference is over 3 years, not per year."],
  ["\"The odds ratio for hip fracture with this drug is 0.5.\"","Odds ratios are poorly understood by patients and add nothing here."],
  ["\"Out of 100 women like you treated for 3 years, about 2 would have a hip fracture without the drug and about 1 with it, so about 1 in 100 avoids a fracture; about 24 more in 100 would have a flu-like reaction after the infusion.\"","Correct. Presenting absolute risks with the same denominator and time frame for both benefit and harm (natural frequencies) is understood best and lets the patient weigh trade-offs. ARR = 2% − 1% = 1% over 3 years, so the number needed to treat is 100; the absolute risk increase for acute-phase reactions is 24%, so the number needed to harm is about 4."],
  ["\"About 99 out of 100 women taking the drug avoid a hip fracture, so it works in almost everyone.\"","Most women avoid a fracture with or without the drug; this framing attributes the baseline good outcome to the treatment."],
  ["\"Two women need to be treated to prevent one hip fracture.\"","NNT = 1/ARR = 1/0.01 = 100, not 2; dividing 1 by the relative risk reduction gives the wrong answer."]
 ], a:4,
 k:"Communicate treatment effects as absolute risks (natural frequencies with a common denominator and time frame) for both benefits and harms; relative risk reductions alone overstate benefit, especially when baseline risk is low."
},
{
 id:"bs43", s:"Biostatistics & epidemiology", d:"Biostatistics",
 q:"A randomized, double-blind trial enrolls 6,000 patients aged 50 to 80 years who have stable atherosclerotic disease, defined as a prior myocardial infarction, symptomatic peripheral artery disease or a previous ischemic stroke, and who are already taking low-dose aspirin. Patients with atrial fibrillation, a prior intracranial hemorrhage, an estimated glomerular filtration rate below 30 mL/min or any other indication for anticoagulation are excluded. Participants are assigned to add either a low-intensity oral factor Xa inhibitor or a matching placebo to aspirin and are followed for 12 months, with 98% completing follow-up. The primary efficacy outcome is a composite of cardiovascular death, myocardial infarction or stroke, and the primary safety outcome is major bleeding according to a standardized international definition. All events are adjudicated by a committee unaware of treatment assignment. Among the 3,000 patients in the combination group, 90 have a primary efficacy event and 120 have major bleeding. Among the 3,000 patients in the aspirin-only group, 120 have a primary efficacy event and 75 have major bleeding; most bleeds in both groups are gastrointestinal, and there are 6 fatal bleeds in each group. A hospital formulary committee reviewing the trial asks the clinical pharmacist to summarize the safety result in a single number that can be presented alongside the number needed to treat so that prescribers can weigh benefit and harm for patients similar to those enrolled. The pharmacist calculates the measure based on the 1-year cumulative incidence of the primary safety outcome in each group.",
 labs:[["Combination group, n","3,000"],["Aspirin-only group, n","3,000"],["Efficacy events, combination","90 (3.0%)"],["Efficacy events, aspirin only","120 (4.0%)"],["Major bleeding, combination","120 (4.0%)"],["Major bleeding, aspirin only","75 (2.5%)"],["Fatal bleeds","6 in each group"],["Follow-up completed","98%"],["Duration","12 months"]],
 ask:"What is the number needed to harm for major bleeding with the combination over 1 year?",
 c:[
  ["About 25","This is 1/0.04, the reciprocal of the bleeding risk in the combination group rather than the difference between groups."],
  ["About 40","This is 1/0.025, the reciprocal of the bleeding risk on aspirin alone."],
  ["About 67","Correct. Absolute risk increase = 4.0% − 2.5% = 1.5%; NNH = 1/0.015 ≈ 67. About 1 additional major bleed occurs for every 67 patients treated for a year. For comparison, ARR for the efficacy outcome = 4.0% − 3.0% = 1.0%, so NNT = 100. Round NNT up and NNH down in practice, and compare them in light of how severe each outcome is."],
  ["About 100","This is the number needed to treat for the efficacy outcome (1/0.01)."],
  ["About 1.6","This is the relative risk of bleeding (4.0/2.5), not a number needed to harm."],
  ["About 167","This uses a 0.6% difference, which does not correspond to the data."],
  ["About 500","This would apply to fatal bleeding only if there had been a difference of 6 events per 3,000; fatal bleeds were equal in both groups."]
 ], a:2,
 k:"NNH = 1/absolute risk increase (risk with treatment − risk without). Present it with the NNT over the same time period and weigh the severity of each outcome."
},
{
 id:"bs44", s:"Biostatistics & epidemiology", d:"Biostatistics",
 q:"A research team is developing a blood test to help exclude bacterial meningitis in febrile infants aged 1 to 3 months who present to emergency departments, so that lumbar puncture and hospital admission could be avoided in some infants. In a prospective derivation study at 12 hospitals, 2,400 consecutive febrile infants have a panel of six candidate serum biomarkers measured on arrival, using a single prespecified cut-off for each biomarker that was chosen before the study began. Every infant then undergoes the reference standard evaluation, which consists of cerebrospinal fluid culture and polymerase chain reaction together with 7-day telephone follow-up, and the laboratory staff measuring the biomarkers are unaware of the reference result. Bacterial meningitis is confirmed in 60 infants. The sensitivity and specificity of each biomarker at its cut-off are shown in the exhibit. The team intends to carry forward the single marker whose negative result would produce the largest reduction in the probability of meningitis, regardless of the pretest probability at the hospital where it is later used, because the planned clinical rule will be applied in emergency departments with different case mixes. A statistician on the team points out that predictive values calculated in this cohort would not transfer to other sites, and recommends ranking the candidates by a measure that combines sensitivity and specificity and that can be multiplied by the pretest odds at any site to give the post-test odds.",
 ex:[{t:"table",title:"Diagnostic accuracy of candidate biomarkers at prespecified cut-offs",head:["Biomarker","Sensitivity","Specificity"],rows:[["Marker 1","99%","20%"],["Marker 2","97%","90%"],["Marker 3","90%","95%"],["Marker 4","80%","98%"],["Marker 5","98%","50%"],["Marker 6","70%","99%"]]}],
 labs:[["Infants studied","2,400"],["Bacterial meningitis","60 (2.5%)"],["Reference standard","CSF culture and PCR, 7-day follow-up"],["Cut-offs","Prespecified"],["Laboratory staff","Blinded to reference result"]],
 ask:"A negative result on which biomarker would most lower the probability of bacterial meningitis?",
 c:[
  ["Marker 1","Although it is the most sensitive, its poor specificity gives LR− = 0.01/0.20 = 0.05, higher than Marker 2. Many true negatives are mixed with the false negatives it avoids, so a negative result is less informative than its sensitivity suggests."],
  ["Marker 2","Correct. The negative likelihood ratio is (1 − sensitivity)/specificity, and the smallest LR− lowers probability the most. Marker 2: 0.03/0.90 ≈ 0.033, the lowest of the six (Marker 5 0.04, Marker 1 0.05, Marker 3 ≈ 0.11, Marker 4 ≈ 0.20, Marker 6 ≈ 0.30). Because likelihood ratios do not depend on prevalence, post-test odds = pretest odds × LR at any site: with a pretest probability of 2.5% (odds ≈ 0.026), a negative Marker 2 gives post-test odds ≈ 0.00085, a probability below 0.1%."],
  ["Marker 3","LR− = 0.10/0.95 ≈ 0.11, about three times higher than Marker 2."],
  ["Marker 4","LR− = 0.20/0.98 ≈ 0.20; a negative result misses 1 in 5 cases."],
  ["Marker 5","LR− = 0.02/0.50 = 0.04, close to but higher than Marker 2 because its specificity is lower."],
  ["Marker 6","LR− = 0.30/0.99 ≈ 0.30. Marker 6 has the highest LR+ (0.70/0.01 = 70), so a positive result best rules in meningitis, but a negative result changes the probability least."]
 ], a:1,
 k:"LR− = (1 − sensitivity)/specificity; the lowest LR− best rules out. LR+ = sensitivity/(1 − specificity) best rules in. LRs do not depend on prevalence: post-test odds = pretest odds × LR."
},
{
 id:"bs45", s:"Biostatistics & epidemiology", d:"Biostatistics",
 q:"A health system plans to offer a new point-of-care blood test for hepatitis C antibody in two settings. In a validation study against confirmatory laboratory testing, the test had a sensitivity of 90% and a specificity of 95%, and these values were stable across age, sex and ethnic groups. The first setting is an addiction medicine clinic serving adults who currently inject drugs, where previous laboratory surveys found that about 30% of attending patients have hepatitis C antibodies. The second setting is a general workplace wellness program offering the test to all adult employees who request it during annual health fairs, where the expected prevalence, based on national data for adults of similar age with no reported risk factors, is about 1%. The program manager proposes printing the same counseling leaflet for both settings, stating that \"a positive result means you very likely have been infected with hepatitis C,\" and asks the medical director whether this is reasonable. The medical director notes that confirmatory testing is available in both settings, but that the leaflet will be given immediately after the result and before confirmation, and that unnecessary alarm could lead some workers to avoid follow-up or to disclose a presumed infection. The director decides to calculate, for 10,000 people tested in each setting, how many positive results will be true positives, and then to estimate the probability of infection after a positive result in the workplace program.",
 labs:[["Sensitivity","90%"],["Specificity","95%"],["Prevalence, addiction clinic","30%"],["Prevalence, workplace program","1%"],["People tested per setting (planning)","10,000"],["Confirmatory testing","Available in both settings"]],
 ask:"What is the approximate probability of hepatitis C antibodies after a positive result in the workplace program?",
 c:[
  ["About 90%","That is the sensitivity, the probability of a positive result given disease, not of disease given a positive result."],
  ["About 95%","That is the specificity."],
  ["About 89%","This is the positive predictive value in the addiction clinic: 2,700 true positives ÷ (2,700 + 350 false positives) ≈ 89%."],
  ["About 15%","Correct. Of 10,000 workers, 100 have antibodies: 90 test positive (true positives). Of 9,900 without, 5% (495) test positive (false positives). PPV = 90/(90 + 495) ≈ 15%. By Bayes theorem, the post-test probability depends on the pretest probability: the same test has a PPV of about 89% when prevalence is 30%. The leaflet should differ between settings, and positives need confirmation."],
  ["About 50%","This would require equal numbers of true and false positives."],
  ["About 1%","That is the pretest probability; a positive result raises it substantially."],
  ["About 5%","That is the false-positive rate (1 − specificity), not the predictive value."]
 ], a:3,
 k:"Bayes: post-test probability depends on pretest probability. With low prevalence, even a specific test yields many false positives (low PPV); sensitivity and specificity do not change with prevalence, predictive values do."
},
{
 id:"cv60", s:"Cardiovascular", d:"Physiology",
 q:"A 61-year-old man with heart failure with reduced ejection fraction from a prior anterior myocardial infarction comes for follow-up. He has dyspnea when climbing one flight of stairs and has had no hospital admissions in the past year. He takes sacubitril-valsartan, a mineralocorticoid receptor antagonist, an SGLT2 inhibitor and the highest tolerated dose of a β1-selective blocker; attempts to increase the β-blocker caused symptomatic hypotension and fatigue. His blood pressure is 102/64 mm Hg, and pulse is 80/min and regular. An ECG shows sinus rhythm with a rate of 80/min and no conduction abnormality. Echocardiography shows a left ventricular ejection fraction of 30%. His physician adds a drug that slows the sinus rate without lowering blood pressure or myocardial contractility. Six weeks later his resting heart rate is 64/min, blood pressure is unchanged and his exercise tolerance is better. He reports transient bright visual flashes in dim light, which the physician explains are caused by the drug acting on a related channel in the retina. To illustrate the drug's action, a physiology instructor shows a recording from an isolated sinoatrial node cell before and after the drug is added to the bath (exhibit). The maximum diastolic potential, the threshold potential, the upstroke and the peak of the action potential are unchanged; only the slope of the slow depolarization between beats is reduced, so threshold is reached later and the cycle length increases from about 750 to about 940 ms.",
 ex:[{t:"line",title:"Sinoatrial node cell membrane potential",x:{label:"Time (ms)",min:0,max:1000,step:200},y:{label:"Membrane potential (mV)",min:-70,max:20,step:10},series:[{name:"Before drug",pts:[[0,-60],[200,-52],[400,-46],[520,-40],[560,10],[640,-20],[750,-60],[950,-52]]},{name:"After drug",pts:[[0,-60],[200,-54],[400,-49],[600,-44],[710,-40],[750,10],[830,-20],[940,-60]]}]}],
 labs:[["Heart rate before drug","80/min, sinus"],["Heart rate after 6 weeks","64/min, sinus"],["Blood pressure","102/64 mm Hg (unchanged)"],["LV ejection fraction","30%"],["PR interval","168 ms"],["QRS duration","96 ms"],["Potassium","4.4 mEq/L (3.5-5.0)"],["Creatinine","1.1 mg/dL (0.6-1.2)"]],
 ask:"The added drug most likely inhibits which current?",
 c:[
  ["L-type calcium current responsible for the nodal action potential upstroke","L-type Ca2+ channel blockers (verapamil, diltiazem) slow nodal upstroke and AV conduction and reduce contractility; here the upstroke and blood pressure are unchanged."],
  ["Fast sodium current of phase 0","Nodal cells depolarize through Ca2+ channels; fast Na+ current drives phase 0 in working myocytes and Purkinje fibers."],
  ["Acetylcholine-activated potassium current","Activating IK-ACh (as vagal stimulation and adenosine do) hyperpolarizes the maximum diastolic potential; inhibiting it would speed the rate."],
  ["Delayed rectifier potassium current of repolarization","Blocking IKr prolongs repolarization (class III effect, QT prolongation) and does not selectively flatten diastolic depolarization."],
  ["Hyperpolarization-activated \"funny\" sodium current carried by HCN channels","Correct. The If current, carried mainly by Na+ through HCN4 channels, opens at hyperpolarized potentials and drives early phase 4 depolarization in pacemaker cells. Ivabradine blocks If, flattening phase 4 and slowing the sinus rate without negative inotropy or vasodilation; blockade of retinal HCN channels causes phosphenes. Sympathetic β1 stimulation raises cAMP, which binds HCN channels and increases If (steeper slope, faster rate); vagal M2 stimulation lowers cAMP and activates IK-ACh (flatter slope, more negative diastolic potential)."],
  ["Sodium-potassium ATPase current","Na+/K+-ATPase inhibition (digoxin) increases contractility and has vagal effects; it does not selectively change phase 4 slope."],
  ["T-type calcium current at the end of diastole","T-type Ca2+ current contributes to late phase 4, but no clinically used heart-failure drug acts by blocking it, and the drug's retinal effects point to HCN channels."]
 ], a:4,
 k:"Pacemaker phase 4: If (HCN, \"funny\" Na+ current) then T-type Ca2+; upstroke via L-type Ca2+. Sympathetic ↑cAMP ↑If (↑slope); vagal ↓cAMP and ↑IK-ACh (↓slope, hyperpolarization). Ivabradine blocks If: ↓HR only (phosphenes)."
},
{
 id:"cv61", s:"Cardiovascular", d:"Pathology",
 q:"A 58-year-old man comes to the emergency department because of chest pressure at rest. For the past 2 years he has had a predictable, retrosternal tightness that radiates to his left arm when he walks quickly uphill or carries groceries up two flights of stairs; it always resolves within 5 minutes of rest or with sublingual nitroglycerin, and an exercise stress test 18 months ago showed 2-mm horizontal ST depression at a high workload. Over the past 4 days the pain has changed: it now comes on with minimal activity such as walking to the mailbox, and this morning he had a 20-minute episode while sitting watching television that was only partly relieved by two nitroglycerin tablets. He has hypertension, type 2 diabetes mellitus and hyperlipidemia, and has smoked one pack of cigarettes daily for 35 years. He takes aspirin, a statin, metoprolol and metformin. Blood pressure is 148/88 mm Hg, pulse is 72/min and oxygen saturation is 97% on room air. The lungs are clear, there is no murmur and the jugular venous pressure is normal. An ECG during an episode of pain in the department shows 1.5-mm horizontal ST depression in leads V4 to V6 that resolves when the pain subsides. High-sensitivity troponin is within the reference range on arrival and again 3 hours later. A chest x-ray is normal, and a CT angiogram of the chest shows no aortic dissection or pulmonary embolism.",
 labs:[["hs-troponin T, arrival","8 ng/L (<14)"],["hs-troponin T, 3 hours","9 ng/L (<14)"],["Hemoglobin","14.6 g/dL (13.5-17.5)"],["TSH","1.8 microU/mL (0.4-4.0)"],["LDL cholesterol","118 mg/dL"],["Hemoglobin A1c","7.6%"],["Creatinine","1.0 mg/dL (0.6-1.2)"],["ECG during pain","Transient 1.5-mm ST depression V4-V6"]],
 ask:"Which process best explains the change in his symptoms over the past 4 days?",
 c:[
  ["Disruption of a coronary plaque with a partially occlusive platelet-rich thrombus, without myocardial necrosis","Correct. Unstable angina (new, rest or crescendo angina) and NSTEMI result from rupture of a thin fibrous cap over a lipid-rich core (or plaque erosion), exposing collagen and tissue factor so that a nonocclusive thrombus forms, sometimes with distal embolization and vasoconstriction. Normal troponins distinguish unstable angina from NSTEMI. Stable angina reflects a fixed stenosis causing supply-demand mismatch only on exertion. Treat with antiplatelet therapy, anticoagulation and risk-guided angiography."],
  ["Gradual growth of a fixed, stable fibrous plaque narrowing the lumen by more than 70%","A stable, thick-capped plaque that limits flow causes predictable exertional (stable) angina, his pattern for the previous 2 years. A sudden change to rest and crescendo pain implies an acute plaque event."],
  ["Complete thrombotic occlusion of an epicardial artery with transmural infarction","This produces STEMI with ST elevation and rising troponin."],
  ["Transient focal spasm of a coronary artery with normal or near-normal coronary arteries","Vasospastic angina causes transient ST elevation, typically at night or early morning, often in younger smokers without exertional angina."],
  ["Coronary microvascular dysfunction with normal epicardial arteries","Microvascular angina occurs mostly in women with exertional symptoms and normal angiograms; it does not explain an abrupt crescendo pattern in a man with known obstructive disease."],
  ["Increased myocardial oxygen demand from tachycardia or anemia","Demand-related ischemia is excluded by a normal heart rate, hemoglobin and thyroid function."],
  ["Embolism of left atrial thrombus into a coronary artery","Coronary embolism needs a source such as atrial fibrillation or endocarditis; he is in sinus rhythm with no murmur."]
 ], a:0,
 k:"Stable angina: fixed stenosis, thick fibrous cap, ischemia only with exertion. Unstable angina/NSTEMI: plaque rupture (thin cap, lipid core, macrophage MMPs) or erosion → nonocclusive platelet-rich thrombus; troponin normal in UA, elevated in NSTEMI."
},
{
 id:"cv62", s:"Cardiovascular", d:"Pharmacology",
 q:"A 54-year-old woman with heterozygous familial hypercholesterolemia is enrolled in a lipid clinic research substudy. She had a myocardial infarction 3 years ago. Two different statins caused proximal muscle pain with creatine kinase elevations that resolved each time the drug was stopped, so she is first treated for 8 weeks with ezetimibe alone. Her LDL cholesterol falls from 212 to 176 mg/dL, about 17%. The substudy measures plasma noncholesterol sterols, expressed relative to total cholesterol, as markers of cholesterol absorption and synthesis: campesterol and sitosterol are plant sterols that enter the body only through intestinal absorption, and lathosterol is an intermediate of the cholesterol biosynthetic pathway released from the liver in proportion to the rate of synthesis (exhibit). The investigators note that her LDL response to ezetimibe alone is smaller than would be predicted from the fall in absorption markers. A low-dose, every-other-day statin regimen is then started at the same time as ezetimibe is continued, and she tolerates it without symptoms. Eight weeks later her LDL cholesterol is 104 mg/dL, a reduction considerably greater than the investigators had projected by simply adding the LDL lowering expected from each drug given alone at these doses. Her triglycerides, liver enzymes, creatine kinase and thyroid function remain normal throughout. Her adherence is confirmed by pill counts at each visit. The investigators write a discussion section explaining why ezetimibe and a statin act synergistically.",
 ex:[{t:"bar",title:"Plasma sterol markers (ratio to cholesterol, % of baseline)",cats:["Campesterol","Sitosterol","Lathosterol"],y:{label:"% of baseline",min:0,max:200,step:50},series:[{name:"Baseline",vals:[100,100,100]},{name:"Ezetimibe alone",vals:[45,50,165]},{name:"Ezetimibe + statin",vals:[50,55,70]}]}],
 labs:[["LDL cholesterol, baseline","212 mg/dL"],["LDL cholesterol, ezetimibe alone","176 mg/dL"],["LDL cholesterol, ezetimibe + statin","104 mg/dL"],["Triglycerides","140 mg/dL (<150)"],["ALT","26 U/L (10-40)"],["Creatine kinase","110 U/L (30-200)"],["TSH","2.2 microU/mL (0.4-4.0)"],["Prior myocardial infarction","3 years ago"]],
 ask:"Which mechanism best explains the limited response to ezetimibe alone and the synergy with the statin?",
 c:[
  ["Ezetimibe induces hepatic CYP3A4, lowering statin levels","Ezetimibe is glucuronidated and has no clinically important CYP effects; and lower statin levels would not produce synergy."],
  ["Ezetimibe inhibits PCSK9 secretion, increasing LDL receptor recycling","PCSK9 is inhibited by monoclonal antibodies (evolocumab, alirocumab) and by inclisiran (siRNA). Statins actually raise PCSK9 via SREBP-2."],
  ["Ezetimibe binds bile acids in the intestinal lumen and interrupts enterohepatic circulation","That is the mechanism of bile acid sequestrants such as cholestyramine, which also upregulate hepatic synthesis but act by a different mechanism."],
  ["Ezetimibe activates PPAR-α, increasing lipoprotein lipase activity","That is the mechanism of fibrates, which mainly lower triglycerides."],
  ["Ezetimibe inhibits microsomal triglyceride transfer protein, reducing VLDL assembly","That is lomitapide, used in homozygous familial hypercholesterolemia; it causes hepatic steatosis."],
  ["Reduced cholesterol delivery from the gut causes the liver to increase its own cholesterol synthesis through SREBP-2 activation of HMG-CoA reductase, which the statin blocks","Correct. Ezetimibe blocks the NPC1L1 sterol transporter on enterocytes (falling campesterol and sitosterol). Less cholesterol reaches the liver in chylomicron remnants, hepatocyte sterol content falls, SREBP-2 is released and increases transcription of both the LDL receptor and HMG-CoA reductase. The compensatory rise in synthesis (rising lathosterol) blunts the LDL lowering. A statin blocks that compensation, so LDL receptor expression rises further; conversely, statins raise intestinal absorption, which ezetimibe blocks."],
  ["Ezetimibe increases hepatic cholesterol excretion into bile through ABCG5/ABCG8","ABCG5/8 transporters export sterols from enterocytes and hepatocytes; their loss causes sitosterolemia. Ezetimibe acts on NPC1L1 uptake, not on these exporters."]
 ], a:5,
 k:"Ezetimibe blocks intestinal NPC1L1 → ↓cholesterol absorption → ↓hepatic sterol → SREBP-2 ↑LDL receptors and ↑HMG-CoA reductase (compensatory synthesis). Adding a statin blocks synthesis → synergistic LDL lowering."
},
{
 id:"cv63", s:"Cardiovascular", d:"Physiology",
 q:"In a physiology laboratory, an anesthetized, mechanically ventilated dog is studied with the autonomic nervous system pharmacologically blocked so that reflex changes in heart rate, contractility and vascular tone do not occur. The heart is bypassed with a pump whose output can be set by the investigators, and right atrial pressure is measured continuously through a catheter. For each pump setting, the investigators record the steady-state right atrial pressure and the flow returning to the right atrium, constructing a venous return curve. When pump flow is stopped entirely, pressures throughout the circulation equalize within several seconds, and the right atrial pressure at zero flow is recorded as the mean systemic filling pressure. Making right atrial pressure more negative than about 0 mm Hg does not increase flow further because the large veins entering the chest collapse. After the control curve is recorded, the investigators perform a single intervention while ventilation, temperature, hematocrit and the autonomic blockade are held constant, and repeat the measurements 10 minutes later after the hemodynamics have stabilized. The second curve is shifted to the right and parallel to the control curve, so that the slope, which reflects the resistance to venous return, is unchanged, but the right atrial pressure at zero flow rises from 7 to 10 mm Hg. The plateau flow at negative right atrial pressures also increases in proportion. The investigators ask students to name the intervention.",
 ex:[{t:"line",title:"Venous return curves",x:{label:"Right atrial pressure (mm Hg)",min:-4,max:12,step:2},y:{label:"Venous return (L/min)",min:0,max:8,step:1},series:[{name:"Control",pts:[[-4,5],[0,5],[2,3.6],[4,2.1],[6,0.7],[7,0]]},{name:"After intervention",pts:[[-4,7.1],[0,7.1],[2,5.7],[4,4.3],[6,2.9],[8,1.4],[10,0]]}]}],
 labs:[["Mean systemic filling pressure, control","7 mm Hg"],["Mean systemic filling pressure, after","10 mm Hg"],["Slope of curve","Unchanged"],["Plateau flow, control","5.0 L/min"],["Plateau flow, after","7.1 L/min"],["Autonomic reflexes","Pharmacologically blocked"],["Hematocrit","Unchanged"]],
 ask:"Which intervention most likely produced the second curve?",
 c:[
  ["Arteriolar dilation with a reduction in total peripheral resistance","Lowering arteriolar resistance rotates the curve clockwise (steeper slope) without changing the x-intercept, because resistance to venous return falls while mean systemic filling pressure is unchanged."],
  ["Hemorrhage of 20% of the blood volume","Volume loss lowers mean systemic filling pressure and shifts the curve to the left."],
  ["Infusion of a large volume of isotonic saline","Correct. Mean systemic filling pressure (the x-intercept) depends on stressed blood volume and venous compliance. Volume infusion or venoconstriction (sympathetic tone, which moves blood from unstressed to stressed volume) raises it and shifts the venous return curve right in parallel, so more blood returns at any right atrial pressure. Changes in arteriolar resistance alter the slope instead. Steady-state cardiac output lies where this curve intersects the cardiac function curve."],
  ["Increased myocardial contractility","Positive inotropy shifts the cardiac function (Frank-Starling) curve upward, not the venous return curve; and with the pump setting flow, contractility is irrelevant here."],
  ["Increased venous compliance with venodilation","Venodilation (e.g., nitrates) increases unstressed volume, lowering mean systemic filling pressure and shifting the curve left."],
  ["Increased positive end-expiratory pressure","PEEP raises intrathoracic and right atrial pressure, which reduces venous return along the existing curve."],
  ["Opening a large arteriovenous fistula","An AV fistula lowers total peripheral resistance and resistance to venous return, rotating the curve clockwise (steeper) with little change in the intercept."]
 ], a:2,
 k:"Venous return curve: x-intercept = mean systemic filling pressure (↑ with volume or venoconstriction → parallel right shift; ↓ with hemorrhage or venodilation). Slope reflects resistance to venous return (↓TPR → steeper). CO = intersection with cardiac function curve."
},
{
 id:"gp57", s:"General principles", d:"Pharmacology",
 q:"A 47-year-old woman comes to the oncology clinic to discuss adjuvant treatment after lumpectomy and radiation for a 1.8-cm invasive ductal carcinoma of the left breast that is strongly estrogen- and progesterone-receptor positive and HER2 negative; sentinel lymph nodes were negative. She is still having regular menstrual periods and does not plan further pregnancies. Her physician plans 5 years of an oral selective estrogen receptor modulator. The patient mentions that after a dental extraction last year she took acetaminophen with codeine as prescribed and had essentially no pain relief, while a coworker given the same prescription after a similar procedure felt drowsy and comfortable. She also takes paroxetine for panic disorder, which has been very effective, and she is reluctant to change it. Because of the codeine history, her physician orders a pharmacogenomic panel. The report shows that she carries two nonfunctional alleles of a hepatic cytochrome P450 gene that is responsible for converting codeine to morphine, consistent with a poor metabolizer phenotype; her genotypes for CYP2C19, CYP2C9, VKORC1, TPMT, DPYD and UGT1A1 are reported as normal function. HLA-B*57:01 and HLA-B*15:02 are absent. Her liver enzymes, bilirubin and creatinine are normal. The oncologist explains that the planned medication depends on the same enzyme for part of its effect, and that both her genotype and one of her current medications are relevant to the decision about which endocrine therapy to use.",
 labs:[["Tumor","1.8-cm invasive ductal, ER+/PR+, HER2−"],["Nodes","Sentinel nodes negative"],["Menopausal status","Premenopausal"],["Pharmacogenomic result","Two nonfunctional alleles (poor metabolizer)"],["CYP2C19, CYP2C9, TPMT, DPYD","Normal function"],["HLA-B*57:01","Absent"],["ALT","22 U/L (10-40)"],["Total bilirubin","0.6 mg/dL (0.1-1.0)"],["Creatinine","0.7 mg/dL (0.6-1.2)"]],
 ask:"Formation of which active metabolite is most likely to be reduced in this patient?",
 c:[
  ["Endoxifen from tamoxifen","Correct. The enzyme is CYP2D6. Tamoxifen is a prodrug converted largely by CYP2D6 to endoxifen (and 4-hydroxytamoxifen), metabolites with far greater estrogen receptor affinity. CYP2D6 poor metabolizers, and patients taking strong CYP2D6 inhibitors such as paroxetine, fluoxetine or bupropion, form less endoxifen. The same enzyme converts codeine (and tramadol) to active opioid metabolites: poor metabolizers get little analgesia, while ultrarapid metabolizers (gene duplication) risk opioid toxicity. Other CYP2D6 substrates include metoprolol, many TCAs and antipsychotics."],
  ["6-Thioguanine nucleotides from azathioprine","Thiopurine activation and inactivation depend on TPMT and NUDT15, which are normal."],
  ["The active thiol metabolite of clopidogrel","Clopidogrel activation depends mainly on CYP2C19, which is normal in her."],
  ["SN-38 from irinotecan","SN-38 is formed by carboxylesterases and inactivated by UGT1A1; UGT1A1*28 increases toxicity."],
  ["Acetylated isoniazid","Isoniazid acetylation depends on NAT2 (slow and fast acetylators)."],
  ["5-Fluorouracil inactivation products","Fluoropyrimidine breakdown depends on DPYD, which is normal; deficiency causes severe toxicity."],
  ["The active metabolite of losartan","Losartan is converted to its more potent carboxylic acid metabolite by CYP2C9 (and CYP3A4), not by this enzyme."]
 ], a:0,
 k:"CYP2D6 activates prodrugs codeine (→ morphine), tramadol and tamoxifen (→ endoxifen). Poor metabolizers (or strong inhibitors: paroxetine, fluoxetine, bupropion) → less effect; ultrarapid (duplication) → opioid toxicity."
},
{
 id:"gp58", s:"General principles", d:"Pathology",
 q:"A 16-year-old girl comes to the dermatology clinic for follow-up of moderate inflammatory acne. Six weeks ago she started an oral antibiotic together with topical benzoyl peroxide and a topical retinoid, and her acne has improved. Four days ago, after an afternoon at an outdoor swimming pool, she developed a painful, burning redness with mild blistering confined to her forehead, nose, cheeks, the V of her neck and the backs of her hands; areas covered by her swimsuit are spared. Her friends who were with her for the same amount of time had no burn. She also asks about the color of her teeth, which has bothered her for years. Examination shows confluent erythema with a few small vesicles in a sharply demarcated sun-exposed distribution. Her permanent incisors and first molars have yellow-gray to brown horizontal bands across the crowns with intact, smooth enamel; her mother reports that the girl was treated repeatedly for chest infections at ages 2 to 4 years while the family lived abroad, but does not know which medicines were used. Under an ultraviolet lamp, the bands fluoresce bright yellow. There is no history of blistering with ordinary sun exposure before this summer, and her urine is normal in color. Her younger brother, who was born after the family moved, has normal teeth. Plain radiographs of the teeth show normal enamel and dentin thickness and normal pulp chambers. The family drinks municipal water.",
 labs:[["Urine porphyrins","Normal"],["Plasma porphyrins","Normal"],["Fluoride in home water","Within recommended range"],["Enamel and dentin on radiograph","Normal thickness"],["Tooth fluorescence under UV","Bright yellow bands"],["ALT","18 U/L (10-40)"],["Pregnancy test","Negative"]],
 ask:"Which is the most likely explanation for the discoloration of her teeth?",
 c:[
  ["Congenital erythropoietic porphyria with porphyrin deposition in teeth","This causes reddish-brown teeth (erythrodontia), lifelong blistering photosensitivity, red urine and hemolysis; porphyrin levels are normal."],
  ["Excess fluoride ingestion during enamel formation","Dental fluorosis causes white chalky flecks or brown mottling with pitted enamel; her water fluoride is normal."],
  ["Autosomal dominant dentinogenesis imperfecta","This causes opalescent gray-blue teeth with obliterated pulp chambers and early wear; radiographs are normal."],
  ["Calcium chelation and incorporation of a tetracycline-class antibiotic into developing teeth","Correct. Tetracyclines chelate calcium and are incorporated into the hydroxyapatite of teeth and bone during mineralization, producing permanent yellow-gray-brown banding that fluoresces under UV light. Exposure during tooth development (second half of pregnancy through about age 8) is the risk, so tetracyclines are generally avoided in pregnancy and young children (short courses of doxycycline excepted). Her current acne antibiotic, most likely doxycycline, explains the phototoxic, exaggerated sunburn reaction; other tetracycline adverse effects include pill esophagitis, idiopathic intracranial hypertension and reduced absorption with antacids, iron and dairy."],
  ["Amelogenesis imperfecta","Defective enamel causes thin, pitted or soft enamel that chips; her enamel is smooth and normal on radiographs."],
  ["Neonatal hyperbilirubinemia with biliverdin staining of developing teeth","Bilirubin staining causes green discoloration of primary teeth; it does not explain bands in permanent teeth."],
  ["Osteogenesis imperfecta type I","OI can be associated with dentinogenesis imperfecta, blue sclerae and fractures, none of which are present."]
 ], a:3,
 k:"Tetracyclines chelate Ca2+ and deposit in developing teeth and bone (yellow-brown banding, UV fluorescence); avoid in pregnancy and age <8 (short doxycycline courses excepted). Also cause phototoxicity, pill esophagitis, pseudotumor cerebri; absorption ↓ by divalent cations."
},
{
 id:"gp59", s:"General principles", d:"Physiology",
 q:"In a crossover study in healthy volunteers, investigators characterize an oral β-adrenergic antagonist under development for patients with coronary artery disease who also have chronic obstructive pulmonary disease or asthma. Each volunteer receives either a single oral dose of the study drug or placebo on separate days, 1 week apart, in random order. Two hours after each dose, a standardized intravenous infusion of isoproterenol is given while heart rate is recorded, forearm blood flow is measured by venous occlusion plethysmography during brachial artery infusion of isoproterenol, and specific airway conductance is measured by body plethysmography after inhalation of nebulized isoproterenol. Plasma renin activity is measured during a period of upright posture, and fasting plasma glucose and potassium are measured before and after an infusion of epinephrine. Volunteers abstain from caffeine for 24 hours before each session. The study drug has no measurable effect on resting blood pressure response to phenylephrine and does not alter the response of the forearm vessels to infused norepinephrine in the presence of propranolol. It has no partial agonist activity: resting heart rate is slightly lower than with placebo and does not rise at low doses. The pharmacology team summarizes the results in the table and asks a student to identify which currently available drug has the receptor profile most similar to the study drug at this dose, noting that this property is relative and diminishes at higher doses.",
 ex:[{t:"table",title:"Responses after study drug compared with placebo",head:["Measurement","Placebo","Study drug"],rows:[["Rise in heart rate with isoproterenol","+34/min","+7/min"],["Rise in forearm blood flow with isoproterenol","+190%","+175%"],["Rise in airway conductance with inhaled isoproterenol","+42%","+38%"],["Upright plasma renin activity","3.1 ng/mL/h","1.2 ng/mL/h"],["Fall in serum potassium with epinephrine","−0.6 mEq/L","−0.55 mEq/L"],["Rise in blood pressure with phenylephrine","+22 mm Hg","+21 mm Hg"]]}],
 labs:[["Partial agonist activity","None"],["α1 blockade","None"],["Resting heart rate","Slightly lower than placebo"],["Selectivity at higher doses","Diminishes"]],
 ask:"The study drug most closely resembles which agent?",
 c:[
  ["Propranolol","A nonselective β blocker would also block β2-mediated vasodilation, bronchodilation and the epinephrine-induced fall in potassium."],
  ["Labetalol","Labetalol is nonselective β plus α1 blockade; it would blunt the phenylephrine pressor response and β2 effects."],
  ["Pindolol","Pindolol is nonselective with intrinsic sympathomimetic (partial agonist) activity; resting heart rate falls little."],
  ["Carvedilol","Carvedilol blocks β1, β2 and α1 receptors."],
  ["Butoxamine","Butoxamine is an experimental β2-selective antagonist; it would block the vascular, airway and potassium responses and spare the heart."],
  ["Phentolamine","Phentolamine is a nonselective α antagonist, which would abolish the phenylephrine response."],
  ["Metoprolol","Correct. The drug blocks β1 receptors (cardiac chronotropy, juxtaglomerular renin release) while sparing β2 responses (vascular and bronchial smooth muscle relaxation, Na+/K+-ATPase-mediated potassium shift into cells) and α1 responses. β1-selective (\"cardioselective\") blockers are metoprolol, atenolol, bisoprolol, esmolol, betaxolol and nebivolol (which also releases NO). Selectivity is dose dependent, but these agents are preferred and generally tolerated in COPD and well-controlled asthma."]
 ], a:6,
 k:"β1 (Gs): heart rate, contractility, renin. β2 (Gs): bronchodilation, vasodilation, K+ uptake, glycogenolysis. β1-selective (A–M: atenolol, betaxolol, bisoprolol, esmolol, metoprolol; nebivolol) spare β2 at usual doses; selectivity is relative."
},
{
 id:"gp60", s:"General principles", d:"Pharmacology",
 q:"A 29-year-old woman comes to her obstetrician for her first prenatal visit. A home pregnancy test was positive 2 weeks ago. Her menstrual cycles have been regular every 28 days, and the first day of her last menstrual period was 8 weeks ago; she and her partner had been trying to conceive and she had used an ovulation predictor kit that was positive on cycle day 13. She is worried because on cycle day 23 she went to an emergency department with right lower quadrant pain and fever. At that visit a urine pregnancy test was negative, and she underwent contrast-enhanced CT of the abdomen and pelvis, which showed uncomplicated appendicitis. She then had an uncomplicated laparoscopic appendectomy under general anesthesia and received a short course of intravenous antibiotics and opioid analgesics. She has had no bleeding or cramping since. She has read online that radiation and medications in early pregnancy cause birth defects and asks whether the pregnancy is likely to be affected. She is otherwise healthy, takes a prenatal vitamin with folic acid that she began 3 months before conception, and does not smoke or drink alcohol. Transvaginal ultrasonography today shows a single intrauterine pregnancy with a crown-rump length consistent with 8 weeks 0 days of gestation and normal fetal cardiac activity. The fetal radiation dose from the CT was estimated by the medical physicist to be well below the level associated with malformations.",
 labs:[["First day of last menstrual period","8 weeks ago"],["Positive ovulation test","Cycle day 13"],["CT and surgery","Cycle day 23"],["Urine hCG at time of CT","Negative"],["Crown-rump length","Consistent with 8 weeks 0 days"],["Fetal cardiac activity","Present, 158/min"],["Serum hCG today","Appropriate for gestational age"]],
 ask:"Which statement best describes the effect of the exposures at the time they occurred?",
 c:[
  ["The exposures occurred during organogenesis, when the risk of major structural malformations is highest","Organogenesis spans about weeks 3 to 8 after conception (weeks 5 to 10 after the last menstrual period). Her exposures occurred about 9 to 10 days after conception."],
  ["The exposures occurred during the fetal period, when they mainly cause growth restriction and functional defects","The fetal period begins at week 9 after conception; exposures then mainly affect growth and the central nervous system."],
  ["The exposures occurred in the preimplantation and early implantation period, when injury either causes loss of the conceptus or is repaired without malformation","Correct. In the first 2 weeks after fertilization (\"all-or-none\" period), the cells of the blastocyst are totipotent or pluripotent: a severe insult kills enough cells to cause loss of the pregnancy, while a lesser one is compensated by the remaining cells without structural defects. The period of greatest teratogenic susceptibility is embryonic weeks 3 to 8 (organogenesis), when, for example, neural tube closure occurs by day 28; later fetal exposures cause growth restriction, functional and CNS effects. A viable, appropriately sized pregnancy now indicates the conceptus survived unaffected."],
  ["The exposures cause neural tube defects because the neural tube was closing at that time","The neural tube closes during week 4 after conception (by about day 28), after her exposures."],
  ["The exposures most likely cause limb reduction defects, which form in the second week after conception","Limb buds appear in week 4 and digits form through weeks 6 to 8 after conception."],
  ["The exposures cannot affect the embryo because the placenta excludes drugs and radiation","Most drugs cross the placenta, and radiation is not blocked; the protection here comes from the stage of development, not from the placenta."]
 ], a:2,
 k:"Teratogen timing: weeks 0–2 after conception = all-or-none (loss or normal); weeks 3–8 = organogenesis (highest risk of major malformations); week 9 onward = fetal period (growth restriction, CNS/functional defects)."
}
);

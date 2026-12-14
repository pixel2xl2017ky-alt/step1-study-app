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
  ['Genomic imprinting', 'Imprinting causes parent-of-origin effects.'],
  ['Pleiotropy', 'Correct. Pleiotropy means one gene affects multiple, seemingly unrelated traits. In phenylketonuria (autosomal recessive phenylalanine hydroxylase deficiency), phenylalanine buildup harms the brain, low tyrosine reduces melanin, and phenyl ketones cause a musty odor.'],
  ['Variable expressivity', 'Variable expressivity means the same genotype gives differing severity among individuals.'],
  ['Incomplete penetrance', 'Incomplete penetrance means not all carriers of a genotype are affected.'],
  ['Codominance', 'Codominance means both alleles are expressed, as in ABO blood groups.'],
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
  ['Directly inhibiting ATP synthase', 'Oligomycin blocks ATP synthase, which stops electron transport.'],
  ['Blocking the ryanodine receptor in muscle', 'Dantrolene does this; malignant hyperthermia involves abnormal ryanodine receptors.'],
  ['Increasing serotonin release', 'Serotonin syndrome causes clonus and hyperreflexia.'],
  ['Inhibiting cytochrome c oxidase', 'Cyanide and CO block complex IV, which lowers oxygen use and heat production.'],
  ['Carrying protons across the inner mitochondrial membrane so energy from the proton gradient is released as heat rather than used for ATP synthesis', 'Correct. Uncouplers such as 2,4-dinitrophenol (and high-dose aspirin, and physiologically thermogenin in brown fat) make the inner membrane leaky to protons. Electron transport and oxygen use increase, but ATP synthesis falls, and the energy is released as heat.'],
  ['Blocking muscarinic sweat glands', 'Anticholinergic toxicity causes dry skin.'],
  ['Inhibiting complex I', 'Rotenone and some drugs inhibit complex I.']
 ], a:4,
 k:'Uncouplers (2,4-DNP, high-dose aspirin, thermogenin/UCP1 in brown fat): ↑O2 consumption, ↓ATP, ↑heat. Electron transport inhibitors (rotenone, antimycin A, cyanide, CO) ↓O2 use. ATP synthase inhibitor: oligomycin.'
},
{
 id:'bc38', s:'Biochem & genetics', d:'Genetics',
 q:'A 26-year-old woman with McCune-Albright syndrome is seen in clinic. Since age 4 she has had precocious puberty, large irregular café-au-lait macules with jagged borders that stop at the midline, and several fractures through bone lesions in her right femur and skull. Imaging shows ground-glass bone lesions. Genetic testing of her blood is negative for the mutation, but testing of a bone lesion is positive. Neither parent is affected.',
 labs:[['Bone lesion DNA','Activating GNAS mutation (R201H)'],['Blood leukocyte DNA','Mutation not detected'],['Alkaline phosphatase','High'],['Phosphate','Low']],
 ask:'Which concept best explains why the mutation is found in some tissues but not others and why the disease is not inherited?',
 c:[
  ['Mitochondrial heteroplasmy', 'This is a nuclear gene mutation.'],
  ['Incomplete penetrance of an inherited mutation', 'The mutation is not present in blood and is not inherited.'],
  ['Germline mosaicism in a parent', 'Germline mosaicism leads to affected offspring from unaffected parents, not a mix of tissues within one person.'],
  ['Uniparental disomy', 'UPD does not explain tissue-restricted mutations.'],
  ['Somatic mosaicism from a postzygotic mutation; germline mutation would be lethal', 'Correct. McCune-Albright syndrome results from a GNAS activating mutation (constitutive Gs α) that occurs after fertilization, so only some cell lines carry it. A germline mutation in every cell is thought to be lethal, so it is not passed on. Features include polyostotic fibrous dysplasia, café-au-lait spots ("coast of Maine") and endocrine overactivity.'],
  ['Autosomal recessive inheritance with consanguinity', 'The mutation is activating and acquired.'],
  ['Genomic imprinting of GNAS', 'GNAS imprinting is relevant in pseudohypoparathyroidism, not McCune-Albright.']
 ], a:4,
 k:'Mosaicism: somatic (postzygotic; McCune-Albright GNAS, segmental NF) vs germline (gonadal; recurrence in siblings). McCune-Albright: fibrous dysplasia, coast-of-Maine café-au-lait, precocious puberty and other endocrine hyperfunction.'
},
{
 id:'bc39', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 36-year-old man is brought to the emergency department after he was found confused at home. He drinks heavily and has eaten nothing for 3 days during a binge. His breath smells of alcohol. He is sweaty and tremulous. His blood alcohol level is high and his glucose is very low, even though he has not taken insulin or other diabetes medications. His liver glycogen stores are presumed depleted after fasting.',
 labs:[['Glucose','34 mg/dL'],['Blood alcohol','240 mg/dL'],['Lactate','5.8 mmol/L'],['β-hydroxybutyrate','High'],['Anion gap','22'],['Insulin','Appropriately low']],
 ask:'Alcohol metabolism causes hypoglycemia in this setting mainly by which mechanism?',
 c:[
  ['Alcohol increases glucagon resistance at the receptor', 'This does not explain the hypoglycemia.'],
  ['A high NADH/NAD+ ratio shifts pyruvate to lactate and oxaloacetate to malate, depleting gluconeogenic substrates', 'Correct. Alcohol and acetaldehyde dehydrogenases generate NADH. A high NADH/NAD+ ratio drives pyruvate → lactate and oxaloacetate → malate, starving gluconeogenesis. After glycogen is used up by fasting, glucose falls. It also favors β-hydroxybutyrate and fatty liver.'],
  ['Alcohol inhibits glycogen phosphorylase', 'Glycogen is already depleted by fasting.'],
  ['Alcohol directly inhibits glucose-6-phosphatase', 'This is not the main mechanism.'],
  ['Acetaldehyde inhibits pyruvate carboxylase directly', 'The main effect is the redox shift.'],
  ['Alcohol increases peripheral glucose uptake by muscle', 'This is not the main mechanism.'],
  ['Alcohol stimulates insulin release', 'Insulin is appropriately low.']
 ], a:1,
 k:'Ethanol metabolism ↑NADH/NAD+: pyruvate → lactate, OAA → malate (↓gluconeogenesis → fasting hypoglycemia), DHAP → glycerol-3-P and ↓FA oxidation (fatty liver), ↑β-hydroxybutyrate (alcoholic ketoacidosis).'
},
{
 id:'bc40', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 24-year-old man from West Africa is brought to the emergency department because of dark urine, back pain and fatigue for 2 days. Three days ago he started taking primaquine for malaria prophylaxis before a trip. He is jaundiced and pale. Peripheral smear shows red cells with pieces "bitten" out of them, and supravital stain shows dark inclusions inside red cells.',
 labs:[['Hemoglobin','7.8 g/dL'],['Reticulocyte count','9%'],['LDH','1,240 U/L'],['Haptoglobin','Undetectable'],['Direct antiglobulin test','Negative'],['Urine','Hemoglobin positive, no red cells'],['G6PD activity (measured 3 months later)','Low']],
 ask:'Which product of the deficient pathway is needed to protect red cells from oxidant damage?',
 c:[
  ['NADH, which reduces methemoglobin', 'NADH-dependent cytochrome b5 reductase reduces methemoglobin; G6PD makes NADPH.'],
  ['2,3-bisphosphoglycerate', '2,3-BPG modulates oxygen affinity.'],
  ['ATP for ion pumps', 'ATP comes from glycolysis (pyruvate kinase).'],
  ['NADPH, which keeps glutathione in its reduced form', 'Correct. Glucose-6-phosphate dehydrogenase is the rate-limiting enzyme of the pentose phosphate pathway, the red cell\'s only source of NADPH. NADPH regenerates reduced glutathione, which neutralizes hydrogen peroxide. Without it, oxidant drugs (primaquine, dapsone, sulfonamides), fava beans and infections denature hemoglobin (Heinz bodies) and cause hemolysis. G6PD activity may be falsely normal right after hemolysis.'],
  ['FADH2 for the electron transport chain', 'Red cells lack mitochondria.'],
  ['Ribose-5-phosphate for nucleotide synthesis', 'Mature red cells do not synthesize nucleotides.'],
  ['Lactate for export', 'Lactate is a glycolytic end product.']
 ], a:3,
 k:'Pentose phosphate pathway: oxidative phase (G6PD, rate limiting) → NADPH (glutathione reduction, fatty acid/steroid synthesis, respiratory burst); nonoxidative (transketolase, B1) → ribose-5-P. G6PD deficiency: X-linked, Heinz bodies, bite cells, oxidant triggers.'
},
{
 id:'bc41', s:'Biochem & genetics', d:'Genetics',
 q:'A 28-year-old woman comes for counseling after her 1-year-old son was diagnosed with Down syndrome. His karyotype shows 46 chromosomes with an extra chromosome 21 attached to chromosome 14. She has had two miscarriages. Her karyotype is shown below, and she has normal features.',
 labs:[['Child karyotype','46,XY,der(14;21)(q10;q10),+21'],['Mother karyotype','45,XX,der(14;21)(q10;q10)'],['Father karyotype','46,XY']],
 ask:'Which best describes the mother\'s chromosomes and the implication for future pregnancies?',
 c:[
  ['She has a reciprocal translocation that cannot cause trisomy', 'This is a Robertsonian, not reciprocal, translocation.'],
  ['She has mosaic Down syndrome', 'Her karyotype shows a translocation, not a mosaic trisomy.'],
  ['Her risk of another affected child is the same as any 28-year-old', 'Her risk is much higher.'],
  ['She has an inversion of chromosome 21', 'No inversion is present.'],
  ['She has monosomy 14, which explains the miscarriages only', 'She has balanced material, not monosomy.'],
  ['She is a balanced Robertsonian translocation carrier, and her future pregnancies have a substantially higher risk of Down syndrome than age alone predicts', 'Correct. Robertsonian translocations fuse the long arms of two acrocentric chromosomes (13, 14, 15, 21, 22). Carriers have 45 chromosomes but no missing genetic material, so they are normal, but they can make unbalanced gametes, causing translocation Down syndrome and miscarriages. Recurrence risk is much higher than for nondisjunction (higher when the mother is the carrier).'],
  ['Her child\'s Down syndrome is from meiotic nondisjunction unrelated to her karyotype', 'The child inherited the translocation chromosome.']
 ], a:5,
 k:'Robertsonian translocation: fusion of long arms of acrocentric chromosomes (13, 14, 15, 21, 22); balanced carriers (45 chromosomes) are normal but risk unbalanced offspring (translocation Down syndrome ~4% of cases), recurrent miscarriage.'
},
{
 id:'bc42', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 4-month-old girl is brought to the clinic because of poor feeding, weak cry and breathing difficulty. She was born at term and seemed normal until 2 months of age. She is floppy with very weak muscles, a large tongue and a liver edge palpable 3 cm below the costal margin. Chest x-ray shows massive cardiomegaly. ECG shows a short PR interval with very tall QRS complexes. Her glucose is normal.',
 labs:[['Glucose','86 mg/dL'],['Creatine kinase','1,240 U/L'],['AST','180 U/L'],['Echocardiography','Severe hypertrophic cardiomyopathy'],['Muscle biopsy','Vacuoles filled with PAS-positive material within lysosomes']],
 ask:'A deficiency of which enzyme explains these findings?',
 c:[
  ['Muscle glycogen phosphorylase', 'McArdle disease causes exercise cramps and myoglobinuria in young adults.'],
  ['Lysosomal acid α-1,4-glucosidase (acid maltase)', 'Correct. Pompe disease (glycogen storage disease type II) is a lysosomal storage disorder: glycogen accumulates in lysosomes of heart, skeletal muscle and liver, causing cardiomegaly, hypotonia, macroglossia and early death in infants. Blood glucose is normal because cytoplasmic glycogen metabolism is intact. Enzyme replacement therapy is available.'],
  ['Debranching enzyme', 'Cori disease causes milder hypoglycemia and hepatomegaly, with abnormal glycogen.'],
  ['Glucose-6-phosphatase', 'Von Gierke disease causes severe fasting hypoglycemia and lactic acidosis.'],
  ['Hepatic glycogen phosphorylase', 'Hers disease causes mild hypoglycemia and hepatomegaly.'],
  ['Hexosaminidase A', 'This is Tay-Sachs disease, without cardiomegaly.'],
  ['Branching enzyme', 'Andersen disease causes cirrhosis in infancy.']
 ], a:1,
 k:'Pompe (GSD II): lysosomal acid α-glucosidase (acid maltase) deficiency; cardiomegaly, hypotonia, macroglossia, hepatomegaly; normal glucose; "Pompe trashes the Pump." Enzyme replacement (alglucosidase alfa).'
},
{
 id:'bs39', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized trial compares a new chemotherapy regimen with standard treatment in 400 patients with advanced pancreatic cancer. Survival is analyzed by the Kaplan-Meier method. Some patients are still alive at the end of the study, and others moved away and were lost to follow-up.',
 ex:[{t:'line',title:'Overall survival',x:{label:'Months since randomization',min:0,max:24,step:4},y:{label:'Proportion alive',min:0,max:1,step:0.2},series:[{name:'New regimen',pts:[[0,1],[4,0.86],[8,0.68],[12,0.5],[16,0.36],[20,0.26],[24,0.2]]},{name:'Standard',pts:[[0,1],[4,0.78],[8,0.52],[12,0.34],[16,0.22],[20,0.14],[24,0.1]],dash:true}],marks:[{x:12,y:0.5,label:'Median new'},{x:8.6,y:0.5,label:'Median standard'}]}],
 labs:[['Median survival, new','12 months'],['Median survival, standard','About 8.6 months'],['Log-rank P value','0.002'],['Patients censored','46']],
 ask:'How are patients who were lost to follow-up handled in this analysis?',
 c:[
  ['They are censored: counted as alive up to the last time they were seen, then removed from the number at risk', 'Correct. Kaplan-Meier curves step down at each death. Censored patients (alive at study end or lost) contribute time until last contact and then leave the risk set, so they are not counted as deaths. The analysis assumes censoring is unrelated to outcome. Median survival is read where the curve crosses 0.5.'],
  ['Their survival is imputed from the other group', 'Imputation from the other arm is not used.'],
  ['They are counted as alive for the full 24 months', 'This would bias survival upward.'],
  ['They are analyzed in the group they finally received', 'Censoring is unrelated to as-treated analysis.'],
  ['They are counted as deaths at the time they were lost', 'This would bias survival downward.'],
  ['They cause the curve to step down', 'Steps occur at deaths; censored observations are often marked with tick marks.'],
  ['They are excluded from the entire analysis', 'Excluding them would discard information and bias results.']
 ], a:0,
 k:'Kaplan-Meier: survival probability steps down at each event; censored patients (lost, alive at end) contribute time until censoring; median survival at 50%; compare curves with the log-rank test; assumes noninformative censoring.'
},
{
 id:'bs40', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized trial of a new anticoagulant versus warfarin in 10,000 patients with atrial fibrillation reports the primary outcome of stroke or systemic embolism over a median of 2 years, analyzed with a Cox proportional hazards model.',
 labs:[['Event rate, new drug','1.2% per year'],['Event rate, warfarin','1.6% per year'],['Hazard ratio (new vs warfarin)','0.75'],['95% CI','0.62 to 0.91'],['Major bleeding hazard ratio','0.88 (0.76 to 1.02)']],
 ask:'Which is the most accurate interpretation of the hazard ratio for the primary outcome?',
 c:[
  ['25% of patients on the new drug avoided stroke', 'This misreads a relative measure as an absolute proportion.'],
  ['The result is not significant because the HR is less than 1', 'Significance depends on whether the CI includes 1.'],
  ['At any point during follow-up, patients on the new drug had a 25% lower instantaneous rate of stroke or embolism than those on warfarin', 'Correct. A hazard ratio compares the event rate per unit time between groups, assuming it is roughly constant over follow-up. HR 0.75 means a 25% lower hazard; because the CI excludes 1, it is statistically significant. The major bleeding HR has a CI crossing 1, so that difference is not significant.'],
  ['The hazard ratio equals the odds ratio in this trial', 'They are different measures.'],
  ['The new drug significantly reduced major bleeding', 'The bleeding CI includes 1.'],
  ['Patients on the new drug survived 25% longer', 'The HR is about event rates, not survival duration.'],
  ['The new drug reduces stroke risk by 0.75 percentage points', 'The absolute difference is 0.4 percentage points per year.']
 ], a:2,
 k:'Hazard ratio: ratio of instantaneous event rates (Cox model), assumes proportional hazards; HR <1 favors treatment; CI including 1 = not significant. Absolute risk differences come from event rates.'
},
{
 id:'cv64', s:'Cardiovascular', d:'Pathology',
 q:'A 38-year-old woman who smokes comes to the clinic because of episodes of chest tightness that wake her from sleep between 3 and 5 AM, lasting 10 to 15 minutes, several times a week. She has no chest pain with exercise and can run 5 km without symptoms. She has a history of migraines and Raynaud phenomenon. An ambulatory ECG recorded during an episode is reviewed. Coronary angiography shows no significant stenosis, and an intracoronary provocative test reproduces her symptoms with focal narrowing of the right coronary artery that reverses with nitroglycerin.',
 labs:[['Ambulatory ECG during episode','Transient ST elevation in II, III and aVF, resolving within 15 minutes'],['Troponin I','Normal'],['LDL cholesterol','104 mg/dL'],['Urine drug screen','Negative']],
 ask:'Which is the most appropriate long-term treatment?',
 c:[
  ['Percutaneous coronary stent placement', 'There is no fixed stenosis to stent.'],
  ['Coronary artery bypass grafting', 'Bypass does not treat diffuse or focal spasm in normal arteries.'],
  ['Triptan medication for her migraines when attacks occur', 'Triptans are vasoconstrictors and can trigger coronary spasm.'],
  ['Dual antiplatelet therapy', 'This is for plaque rupture and stents, not vasospasm.'],
  ['A nonselective β-blocker such as propranolol', 'β-blockers can worsen spasm by leaving α-mediated vasoconstriction unopposed.'],
  ['A calcium channel blocker, plus smoking cessation', 'Correct. Vasospastic (Prinzmetal) angina causes transient ST elevation from coronary artery spasm, typically at rest in the early morning, often in younger smokers with other vasospastic conditions. Calcium channel blockers and nitrates prevent spasm; quitting smoking is essential.'],
  ['High-intensity statin as the only therapy', 'Statins do not prevent spasm by themselves.']
 ], a:5,
 k:'Vasospastic (Prinzmetal) angina: rest angina, early morning, transient ST elevation, normal or near-normal coronaries; triggers: smoking, cocaine, triptans, cold; treat with CCBs and nitrates; avoid nonselective β-blockers.'
},
{
 id:'cv65', s:'Cardiovascular', d:'Anatomy',
 q:'A radiology teaching session reviews a posteroanterior chest x-ray of a healthy 30-year-old man. The instructor traces the silhouettes forming the right and left heart borders. A second film from a 55-year-old woman with long-standing mitral stenosis shows a straightened left heart border with a bulge just below the aortic knob and the pulmonary artery, and a double density behind the right heart border.',
 labs:[['Patient 2 echocardiography','Mitral valve area 1.0 cm²; enlarged left atrium (5.6 cm)']],
 ask:'In patient 2, the bulge on the left heart border just below the pulmonary artery represents which structure?',
 c:[
  ['The left ventricle', 'The left ventricle forms the lower left border, below the appendage.'],
  ['The right atrium', 'The right atrium forms the lower right border.'],
  ['The inferior vena cava', 'The IVC is seen briefly at the right cardiophrenic angle.'],
  ['The right ventricle', 'The right ventricle forms most of the anterior surface and is not on either border of a PA film.'],
  ['The left atrial appendage', 'Correct. On a PA film, the left border (top to bottom) is formed by the aortic knob, pulmonary trunk, left atrial appendage and left ventricle. The right border is formed by the superior vena cava and right atrium. An enlarged left atrium from mitral stenosis straightens the left border, creates a double density behind the right border and can elevate the left main bronchus.'],
  ['The ascending aorta', 'The ascending aorta can bulge on the upper right border.'],
  ['The superior vena cava', 'The SVC forms the upper right border.']
 ], a:4,
 k:'PA chest x-ray borders: right = SVC, right atrium (± IVC); left = aortic knob, pulmonary trunk, left atrial appendage, left ventricle. Right ventricle is anterior (not a border on PA view). LA enlargement: straight left border, double density, splayed carina.'
},
{
 id:'cv66', s:'Cardiovascular', d:'Microbiology',
 q:'A 69-year-old man is admitted because of fever, fatigue and weight loss for 6 weeks. He has a new diastolic murmur at the left sternal border. Transesophageal echocardiography shows a vegetation on the aortic valve. Blood cultures grow gram-positive cocci in chains that are nonhemolytic, grow in 40% bile, hydrolyze esculin, and do not grow in 6.5% NaCl. He has no history of dental work. He has iron deficiency anemia that has not been evaluated.',
 labs:[['Hemoglobin','9.6 g/dL'],['MCV','72 fL'],['Ferritin','8 ng/mL'],['Stool occult blood','Positive']],
 ask:'Which is the most important additional evaluation for this patient?',
 c:[
  ['Dental panoramic x-ray', 'Viridans streptococci, not S gallolyticus, are linked to dental sources.'],
  ['CT of the chest for septic emboli', 'This is relevant to right-sided endocarditis.'],
  ['Urine culture and cystoscopy', 'Enterococci are associated with urinary procedures.'],
  ['Bone marrow biopsy', 'Iron deficiency here points to GI blood loss.'],
  ['HIV and hepatitis C testing for injection drug use', 'Injection drug use is linked to S aureus and right-sided endocarditis.'],
  ['Colonoscopy', 'Correct. Streptococcus gallolyticus (formerly S bovis biotype I) is a group D streptococcus that grows in bile and hydrolyzes esculin but not in 6.5% NaCl (unlike enterococci). Bacteremia or endocarditis with this organism is strongly associated with colorectal cancer, so colonoscopy is needed.'],
  ['Transthoracic echocardiography of the tricuspid valve', 'The aortic vegetation is already seen.']
 ], a:5,
 k:'Streptococcus gallolyticus (S bovis): group D, bile-esculin positive, no growth in 6.5% NaCl; endocarditis/bacteremia → colonoscopy (colorectal cancer). Enterococcus: grows in 6.5% NaCl.'
},
{
 id:'cv67', s:'Cardiovascular', d:'Physiology',
 q:'A 25-year-old healthy man performs a graded treadmill test while measurements are taken at rest and at peak exercise.',
 ex:[{t:'table',title:'Hemodynamics at rest and peak exercise',head:['Measure','Rest','Peak exercise'],rows:[['Heart rate (/min)','65','185'],['Stroke volume (mL)','80','115'],['Cardiac output (L/min)','5.2','21'],['Systolic BP (mm Hg)','120','185'],['Diastolic BP (mm Hg)','78','72'],['Total peripheral resistance','Baseline','Markedly decreased'],['Arteriovenous O2 difference (mL/dL)','5','15']]}],
 ask:'Which best explains the fall in total peripheral resistance during exercise?',
 c:[
  ['Decreased blood viscosity', 'Viscosity rises slightly with hemoconcentration.'],
  ['Increased venous compliance', 'Muscle pumping and venoconstriction increase venous return.'],
  ['Generalized loss of sympathetic tone', 'Sympathetic activity increases during exercise.'],
  ['Release of atrial natriuretic peptide', 'ANP has a small role and does not explain the large fall.'],
  ['Local metabolites in exercising muscle (adenosine, K⁺, H⁺, CO2, lactate) dilate arterioles, overriding sympathetic constriction there', 'Correct. During exercise, active hyperemia in skeletal muscle from local metabolites causes marked arteriolar dilation, lowering total peripheral resistance even while sympathetic tone constricts vessels in the gut, kidneys and inactive tissues. Cardiac output rises from higher heart rate and stroke volume; systolic pressure rises and diastolic stays similar or falls.'],
  ['Vasodilation of renal and splanchnic vessels', 'These vessels constrict during exercise.'],
  ['Parasympathetic vasodilation of skeletal muscle', 'Skeletal muscle arterioles have no significant parasympathetic innervation.']
 ], a:4,
 k:'Exercise: ↑HR, ↑SV, ↑CO; ↑systolic BP, diastolic unchanged or ↓; ↓TPR from metabolic vasodilation (adenosine, K⁺, H⁺, CO2, lactate) in muscle; ↑A-V O2 difference; sympathetic vasoconstriction in viscera.'
},
{
 id:'cv68', s:'Cardiovascular', d:'Pathology',
 q:'A 71-year-old man comes for a routine visit. He smoked 1 pack daily for 45 years and has hypertension and coronary artery disease. His older brother died of a ruptured aneurysm. He has no symptoms. There is a pulsatile, nontender mass above the umbilicus. Ultrasound shows an infrarenal aortic dilation of 5.8 cm, up from 4.9 cm 1 year ago.',
 labs:[['Creatinine','1.1 mg/dL'],['LDL cholesterol','118 mg/dL'],['Blood pressure','148/88 mm Hg']],
 ask:'Which factor most strongly contributes to the development of this lesion?',
 c:[
  ['Tertiary syphilis causing endarteritis of the vasa vasorum', 'Syphilis causes thoracic (ascending) aortic aneurysms.'],
  ['Cystic medial degeneration from fibrillin mutation', 'This causes thoracic aortic root aneurysms in Marfan syndrome.'],
  ['Kawasaki disease in childhood', 'Kawasaki disease causes coronary aneurysms.'],
  ['Female sex', 'AAA is much more common in men.'],
  ['Smoking, which promotes inflammation and matrix metalloproteinase degradation of elastin and collagen in the aortic wall', 'Correct. Abdominal aortic aneurysms (usually infrarenal) are associated with atherosclerosis; smoking is the strongest modifiable risk factor, along with male sex, age over 65 and family history. Inflammation and MMPs weaken the media. Repair is advised at ≥5.5 cm or rapid growth; men 65–75 who ever smoked should get one-time ultrasound screening.'],
  ['Diabetes mellitus', 'Diabetes is associated with lower AAA risk.'],
  ['Giant cell arteritis', 'Giant cell arteritis can cause thoracic aneurysms.']
 ], a:4,
 k:'AAA: infrarenal, older male smokers, atherosclerosis, family history; MMP-mediated wall weakening; screen men 65–75 who ever smoked; repair ≥5.5 cm, growth >0.5 cm/6 months, or symptoms. Thoracic: Marfan, syphilis, hypertension, GCA.'
},
{
 id:'cv69', s:'Cardiovascular', d:'Pharmacology',
 q:'A 28-year-old woman comes to the emergency department because of sudden palpitations for 40 minutes. She has had similar episodes that stopped on their own. Her pulse is 188/min and blood pressure is 112/70 mm Hg. ECG shows a regular narrow-complex tachycardia without visible P waves. Vagal maneuvers do not help. A rapid intravenous bolus of a drug is given through an antecubital vein, followed by a saline flush. She feels brief chest discomfort and flushing, and a few seconds of asystole is seen before sinus rhythm returns.',
 labs:[['Potassium','4.1 mEq/L'],['TSH','1.6 µU/mL'],['Troponin I','Normal']],
 ask:'The drug most likely terminated the arrhythmia by which mechanism?',
 c:[
  ['Increasing If current in the SA node', 'This would speed the rate.'],
  ['Blocking fast sodium channels in ventricular muscle', 'This is a class I antiarrhythmic action.'],
  ['Blocking potassium channels to prolong repolarization', 'This is a class III action.'],
  ['Inhibiting Na⁺/K⁺-ATPase', 'Digoxin acts this way and takes much longer.'],
  ['Activating A1 receptors in the AV node, which opens K⁺ channels and reduces calcium current, transiently blocking AV conduction', 'Correct. Adenosine, given as a rapid bolus because its half-life is under 10 seconds, activates A1 receptors (Gi), hyperpolarizing AV nodal cells and blocking reentry through the node in AV nodal reentrant tachycardia. Flushing, chest discomfort and brief asystole are expected. Theophylline and caffeine block its effect; dipyridamole enhances it.'],
  ['Stimulating muscarinic receptors directly', 'Adenosine acts on adenosine receptors, not muscarinic receptors.'],
  ['Blocking β1 receptors for several hours', 'β-blockers act longer and do not cause brief asystole within seconds.']
 ], a:4,
 k:'Adenosine: A1 (Gi) → ↑K⁺ efflux, ↓Ca²⁺ in AV node; t½ <10 s; terminates AVNRT/AVRT; side effects flushing, chest pain, transient asystole, bronchospasm; blunted by theophylline/caffeine, enhanced by dipyridamole.'
},
{
 id:'cv70', s:'Cardiovascular', d:'Physiology',
 q:'A physiology experiment measures blood flow in the left anterior descending coronary artery and the right coronary artery of an anesthetized dog throughout the cardiac cycle, using an electromagnetic flow probe. Aortic pressure is also recorded.',
 ex:[{t:'line',title:'Phasic left coronary blood flow',x:{label:'Time in cardiac cycle (s)',min:0,max:0.8,step:0.1},y:{label:'Flow (mL/min)',min:0,max:120,step:20},series:[{name:'Left coronary flow',pts:[[0,90],[0.05,40],[0.1,15],[0.2,30],[0.3,35],[0.35,110],[0.45,100],[0.6,85],[0.8,80]]}],marks:[{x:0.05,y:40,label:'Systole begins'},{x:0.35,y:110,label:'Early diastole'}]}],
 ask:'Why is left coronary blood flow lowest during early systole?',
 c:[
  ['Contracting left ventricular muscle compresses intramyocardial vessels, especially in the subendocardium', 'Correct. Left ventricular wall tension in systole squeezes coronary vessels, so most left coronary flow occurs in diastole. The subendocardium is most compressed, making it most vulnerable to ischemia, especially with tachycardia (shorter diastole) or high LV diastolic pressure. Right coronary flow is more even because RV pressure is lower.'],
  ['Sympathetic vasoconstriction peaks in systole', 'Autonomic tone does not change beat to beat this way.'],
  ['Adenosine is released only in diastole', 'Metabolic regulation is not phasic in this way.'],
  ['Aortic pressure is lowest during systole', 'Aortic pressure is highest in systole.'],
  ['Metabolic demand is lowest in systole', 'Demand is highest during contraction.'],
  ['The aortic valve cusps cover the coronary ostia', 'This old idea does not explain the pattern; compression of vessels does.'],
  ['Blood viscosity rises in systole', 'Viscosity does not change during the cycle.']
 ], a:0,
 k:'Left coronary flow occurs mainly in diastole (systolic compression); subendocardium most vulnerable. Tachycardia shortens diastole and reduces perfusion. Coronary perfusion pressure ≈ aortic diastolic − LVEDP. Metabolic autoregulation (adenosine, NO).'
},
{
 id:'cv71', s:'Cardiovascular', d:'Pathology',
 q:'A 66-year-old man comes to the clinic because of hoarseness and a brassy cough for 3 months. He had a painless genital ulcer 35 years ago that was never treated. He has a diastolic decrescendo murmur at the right upper sternal border and a widened pulse pressure. Chest CT shows aneurysmal dilation of the ascending aorta and arch with eggshell-like calcification of the wall.',
 labs:[['RPR','Reactive, 1:4'],['FTA-ABS','Reactive'],['HIV','Negative'],['Blood pressure','158/54 mm Hg']],
 ask:'Which process most likely caused the aneurysm?',
 c:[
  ['Septic emboli from endocarditis forming a mycotic aneurysm', 'Mycotic aneurysms are saccular from infection, often in other arteries.'],
  ['Granulomatous inflammation from giant cell arteritis', 'GCA can involve the aorta, but serology points to syphilis.'],
  ['Atherosclerosis of the abdominal aorta', 'Atherosclerotic aneurysms are usually infrarenal.'],
  ['Trauma causing an intimal tear', 'Traumatic injury occurs at the isthmus after deceleration.'],
  ['Obliterative endarteritis of the vasa vasorum, causing ischemic loss of the aortic media', 'Correct. Tertiary syphilis inflames the vasa vasorum (plasma cells, obliterative endarteritis), causing medial ischemia, loss of elastic fibers and a wrinkled "tree-bark" intima. Ascending aortic aneurysms can stretch the aortic valve ring (aortic regurgitation) and compress the left recurrent laryngeal nerve (hoarseness).'],
  ['Hypertension-related hyaline arteriolosclerosis', 'Hyaline change affects small arterioles.'],
  ['Cystic medial degeneration from defective fibrillin', 'This causes aortic root dilation in young people with Marfan syndrome.']
 ], a:4,
 k:'Syphilitic aortitis: tertiary syphilis, endarteritis obliterans of vasa vasorum → ascending aorta/arch aneurysm, tree-bark intima, aortic regurgitation, recurrent laryngeal compression.'
},
{
 id:'en44', s:'Endocrine', d:'Anatomy',
 q:'A 54-year-old woman has persistent hypercalcemia after neck exploration for primary hyperparathyroidism, during which four normal-appearing parathyroid glands were found in their usual places but no adenoma. A technetium-99m sestamibi scan with SPECT/CT now shows a focus of uptake in the anterior mediastinum, near the thymus.',
 labs:[['Calcium','11.6 mg/dL'],['PTH','142 pg/mL (high)'],['Phosphate','2.3 mg/dL'],['25-hydroxyvitamin D','30 ng/mL'],['24-h urine calcium','High']],
 ask:'The ectopic gland most likely arose from which embryologic structure?',
 c:[
  ['Neural crest', 'Neural crest forms parafollicular C cells and adrenal medulla.'],
  ['Second pharyngeal pouch', 'The second pouch forms the palatine tonsil lining.'],
  ['Third pharyngeal pouch, which forms the inferior parathyroid glands and thymus', 'Correct. The inferior parathyroids and thymus both come from the third pharyngeal pouch and migrate down together, so an inferior parathyroid can travel too far and lie in the mediastinum near the thymus. Superior parathyroids come from the fourth pouch.'],
  ['Thyroglossal duct', 'The thyroglossal duct gives rise to the thyroid.'],
  ['Third pharyngeal arch', 'Arches form muscles and cartilage, not glands.'],
  ['First pharyngeal pouch', 'The first pouch forms the middle ear and auditory tube.'],
  ['Fourth pharyngeal pouch', 'The fourth pouch forms the superior parathyroids, which migrate less and are rarely in the anterior mediastinum.']
 ], a:2,
 k:'Pharyngeal pouches: 1 middle ear; 2 palatine tonsil; 3 inferior parathyroids + thymus (can be ectopic in mediastinum); 4 superior parathyroids + ultimobranchial body (C cells, neural crest).'
},
{
 id:'en45', s:'Endocrine', d:'Pathology',
 q:'A 47-year-old man is brought to the emergency department because of a sudden, severe headache, vomiting and double vision that began 2 hours ago. He had been told of a pituitary mass found on an MRI done for headaches 1 year ago but did not follow up. His blood pressure is 88/50 mm Hg. He is drowsy. He has bitemporal visual field loss and a right eye that is down and out with a dilated pupil. MRI shows hemorrhage into an enlarged sellar mass extending into the right cavernous sinus.',
 labs:[['Sodium','128 mEq/L'],['Glucose','62 mg/dL'],['Cortisol (random)','2 µg/dL (low)'],['TSH','0.2 µU/mL'],['Free T4','0.7 ng/dL'],['Prolactin','Low']],
 ask:'Which is the most urgent treatment?',
 c:[
  ['Intravenous levothyroxine before steroids', 'Thyroid hormone before steroids can precipitate adrenal crisis.'],
  ['Octreotide', 'Somatostatin analogs are for GH-secreting tumors.'],
  ['Intravenous hydrocortisone', 'Correct. Pituitary apoplexy is sudden hemorrhage or infarction of a pituitary adenoma. Acute ACTH loss causes adrenal crisis with hypotension, hypoglycemia and hyponatremia, so high-dose IV hydrocortisone is given first. Neurosurgical decompression is considered for vision loss or worsening neurologic signs. Cavernous sinus compression can affect CN III, IV and VI.'],
  ['Hypertonic saline alone', 'Hyponatremia is from cortisol deficiency; steroids are the key.'],
  ['Cabergoline', 'Dopamine agonists are used for prolactinomas, not acute apoplexy.'],
  ['Lumbar puncture for subarachnoid hemorrhage', 'MRI already shows the cause.'],
  ['Desmopressin', 'Diabetes insipidus is uncommon at presentation, and sodium is low.']
 ], a:2,
 k:'Pituitary apoplexy: hemorrhage into adenoma → thunderclap headache, visual loss, ophthalmoplegia, acute adrenal insufficiency; give IV hydrocortisone first; surgery for visual or neurologic compromise. Postpartum version: Sheehan syndrome.'
},
{
 id:'en46', s:'Endocrine', d:'Physiology',
 q:'A 51-year-old woman had a total thyroidectomy 5 years ago for papillary thyroid cancer and takes levothyroxine. Her parathyroid glands were preserved, and her calcium has been normal. A physiology student asks why removal of the thyroid did not cause problems with calcium. Another patient, a 43-year-old man with a thyroid nodule, has a very high level of a hormone made by the thyroid gland that is used as a tumor marker.',
 labs:[['Patient 1 calcium','9.4 mg/dL'],['Patient 1 PTH','38 pg/mL'],['Patient 2 calcitonin','1,200 pg/mL (high)'],['Patient 2 calcium','9.3 mg/dL']],
 ask:'Which statement about the hormone that is high in patient 2 is most accurate?',
 c:[
  ['It is the main hormone controlling minute-to-minute calcium levels', 'PTH is the main regulator.'],
  ['Its excess causes severe hypocalcemia', 'Patients with medullary carcinoma usually have normal calcium.'],
  ['Its deficiency after thyroidectomy causes osteoporosis', 'Loss of calcitonin has no clear bone effect.'],
  ['It is made by follicular cells and raises calcium', 'Follicular cells make T4 and T3; calcitonin lowers calcium.'],
  ['It activates 1α-hydroxylase', 'PTH activates 1α-hydroxylase.'],
  ['It increases renal calcium reabsorption', 'Calcitonin modestly increases calcium excretion.'],
  ['It is made by parafollicular C cells and lowers calcium by inhibiting osteoclasts, but it has little role in daily calcium control in humans', 'Correct. Calcitonin from C cells (neural crest origin) inhibits osteoclast resorption. Removing it after thyroidectomy, or excess from medullary thyroid carcinoma, does not significantly change serum calcium. It is useful as a tumor marker for medullary carcinoma.']
 ], a:6,
 k:'Calcitonin: parafollicular C cells (neural crest, 4th pouch/ultimobranchial body), ↓osteoclast activity; minor physiologic role; tumor marker for medullary thyroid carcinoma (MEN2). Used for Paget disease and hypercalcemia (tachyphylaxis).'
},
{
 id:'en47', s:'Endocrine', d:'Behavioral science',
 q:'A 54-year-old man with type 2 diabetes comes for follow-up. His hemoglobin A1c has risen from 7.2% to 9.1% over a year. He says he knows he should check his sugar and take his evening metformin, but "life gets in the way." He works night shifts and eats from vending machines. He feels frustrated and says he is not sure he wants to make changes yet but worries about losing his vision like his father.',
 labs:[['Hemoglobin A1c','9.1%'],['BMI','33 kg/m²'],['eGFR','78 mL/min/1.73 m²']],
 ask:'Which is the most appropriate response by the physician?',
 c:[
  ['"Here is a pamphlet on diabetes complications."', 'Information alone rarely changes behavior.'],
  ['"It sounds like part of you wants to protect your eyesight. What would make taking the evening dose easier with your schedule?"', 'Correct. He is in the contemplation stage (ambivalent about change). Motivational interviewing uses open questions, reflects his own reasons for change (fear of vision loss) and explores practical barriers, building his motivation rather than lecturing.'],
  ['"Many patients find it easy; you just need more willpower."', 'This is judgmental and unhelpful.'],
  ['"If you don\'t take your medication, you will go blind like your father."', 'Fear-based warnings tend to increase resistance.'],
  ['"You need to stop eating from vending machines immediately."', 'Directive commands without exploring readiness are less effective.'],
  ['"I will start insulin because you are not taking your pills."', 'This does not address the barriers and may worsen adherence.'],
  ['"Let\'s discuss this when you are ready to change."', 'This misses the chance to move him toward change.']
 ], a:1,
 k:'Stages of change: precontemplation, contemplation, preparation, action, maintenance, relapse. Motivational interviewing: open questions, affirmations, reflective listening, summarizing; elicit the patient\'s own reasons and address barriers.'
},
{
 id:'en48', s:'Endocrine', d:'Pharmacology',
 q:'A 63-year-old woman with type 2 diabetes was started on an oral drug 4 months ago that improves insulin sensitivity in fat and muscle. Her hemoglobin A1c fell from 8.4% to 7.3%. She now comes to the clinic because of weight gain of 4 kg (9 lb), ankle swelling and shortness of breath when lying flat. She has a history of osteoporosis.',
 labs:[['BNP','620 pg/mL (high)'],['ALT','30 U/L'],['Hemoglobin A1c','7.3%'],['Echocardiography','Ejection fraction 40%']],
 ask:'The drug most likely acts by which mechanism?',
 c:[
  ['Activating AMP kinase', 'This is metformin, which does not cause edema.'],
  ['Activating PPAR-α in the liver', 'PPAR-α is targeted by fibrates to lower triglycerides.'],
  ['Activating the nuclear receptor PPAR-γ, altering transcription of genes for glucose and lipid metabolism', 'Correct. Thiazolidinediones (pioglitazone) activate PPAR-γ, increasing insulin sensitivity and adiponectin. They cause fluid retention (avoid in heart failure), weight gain, fractures and, for pioglitazone, a possible bladder cancer risk. Hypoglycemia is rare alone.'],
  ['Activating GLP-1 receptors', 'GLP-1 agonists cause weight loss.'],
  ['Inhibiting DPP-4', 'DPP-4 inhibitors are weight neutral.'],
  ['Closing KATP channels in beta cells', 'Sulfonylureas cause hypoglycemia.'],
  ['Inhibiting SGLT2', 'SGLT2 inhibitors cause weight loss and benefit heart failure.']
 ], a:2,
 k:'Thiazolidinediones (pioglitazone, rosiglitazone): PPAR-γ agonists → ↑insulin sensitivity, ↑adiponectin; weight gain, edema/heart failure (contraindicated in NYHA III–IV), fractures, hepatotoxicity (troglitazone), bladder cancer concern.'
},
{
 id:'en49', s:'Endocrine', d:'Pathology',
 q:'A 9-year-old boy is brought to the clinic because of headaches for 4 months, worsening school performance and bumping into door frames. He drinks large amounts of water and gets up at night to urinate. His growth has slowed from the 50th to the 10th percentile. He has bitemporal hemianopia and papilledema. MRI shows a suprasellar mass with cystic and solid parts and calcifications.',
 labs:[['Serum sodium','148 mEq/L'],['Urine osmolality','120 mOsm/kg'],['IGF-1','Low'],['Free T4','0.7 ng/dL'],['TSH','0.8 µU/mL (inappropriately normal)'],['Morning cortisol','5 µg/dL']],
 ask:'From which embryologic structure does this tumor most likely arise?',
 c:[
  ['Neuroectoderm of the infundibulum', 'This forms the posterior pituitary.'],
  ['Remnants of Rathke pouch', 'Correct. Craniopharyngioma arises from Rathke pouch remnants (oral ectoderm that forms the anterior pituitary). It is the most common supratentorial tumor in children: a calcified, cystic suprasellar mass with "machinery oil" fluid that compresses the chiasm (bitemporal hemianopia), pituitary and hypothalamus (growth failure, hypothyroidism, diabetes insipidus).'],
  ['Germ cells', 'Germinomas occur in the pineal or suprasellar region but are not calcified cysts.'],
  ['Arachnoid cap cells', 'These form meningiomas.'],
  ['Thyroglossal duct', 'This forms the thyroid.'],
  ['Astrocytes', 'These form astrocytomas.'],
  ['Notochord remnants', 'These form chordomas in the clivus or sacrum.']
 ], a:1,
 k:'Craniopharyngioma: Rathke pouch remnant; children (and older adults); calcified cystic suprasellar mass, machinery-oil fluid, cholesterol crystals; bitemporal hemianopia, hypopituitarism, diabetes insipidus.'
},
{
 id:'en50', s:'Endocrine', d:'Physiology',
 q:'Three adults with weight gain, purple abdominal striae, easy bruising and high 24-hour urine cortisol are evaluated for the source of their hypercortisolism. Each has a plasma ACTH level measured and then undergoes low-dose and high-dose dexamethasone suppression tests. None takes glucocorticoid medications. The results are shown.',
 ex:[{t:'table',title:'Dexamethasone suppression testing',head:['Patient','Baseline ACTH','Cortisol after low-dose dex','Cortisol after high-dose dex'],rows:[['A','High','Not suppressed','Suppressed (>50% fall)'],['B','Low','Not suppressed','Not suppressed'],['C','High','Not suppressed','Not suppressed']]}],
 ask:'Which is the most likely cause of hypercortisolism in patient A?',
 c:[
  ['Exogenous glucocorticoid use', 'Exogenous steroids suppress ACTH.'],
  ['Primary adrenal insufficiency', 'This causes low cortisol.'],
  ['A pituitary ACTH-secreting adenoma (Cushing disease)', 'Correct. Pituitary adenomas retain partial feedback: high-dose dexamethasone suppresses ACTH and cortisol, while low dose does not. Ectopic ACTH (patient C) does not suppress, and adrenal tumors (patient B) have low ACTH.'],
  ['Ectopic ACTH from small cell lung cancer', 'Ectopic ACTH is not suppressed by high-dose dexamethasone (patient C).'],
  ['An adrenal adenoma', 'Adrenal tumors suppress ACTH (patient B).'],
  ['Adrenal carcinoma', 'ACTH would be low.'],
  ['Pseudo-Cushing state from alcohol use', 'Pseudo-Cushing usually suppresses with low-dose dexamethasone.']
 ], a:2,
 k:'Cushing workup: confirm (24-h urine cortisol, late-night salivary cortisol, low-dose dex) → ACTH: low = adrenal; high = pituitary (suppresses with high-dose dex, CRH responsive, IPSS gradient) vs ectopic (no suppression).'
},
{
 id:'en51', s:'Endocrine', d:'Biochemistry',
 q:'A 68-year-old man with type 2 diabetes takes metformin 1,000 mg twice daily. He is admitted with septic shock from pneumonia. His blood pressure is 78/44 mm Hg despite fluids, and he needs norepinephrine. His urine output has fallen, and a contrast CT of the chest is planned.',
 labs:[['Arterial pH','7.14'],['Lactate','11.2 mmol/L'],['Bicarbonate','10 mEq/L'],['Anion gap','26'],['Creatinine','3.1 mg/dL (baseline 1.0)'],['Glucose','164 mg/dL']],
 ask:'Metformin contributes to lactic acidosis in this setting by which mechanism?',
 c:[
  ['Increasing glucagon secretion', 'This does not cause lactic acidosis.'],
  ['Causing thiamine deficiency', 'Metformin can lower B12, not thiamine.'],
  ['Blocking pyruvate kinase in red cells', 'This is not its mechanism.'],
  ['Inhibiting hepatic gluconeogenesis (including from lactate) through effects on mitochondrial complex I and glycerophosphate dehydrogenase, while reduced kidney function raises drug levels', 'Correct. Metformin decreases hepatic gluconeogenesis, so the liver clears less lactate. It is cleared unchanged by the kidneys, so acute kidney injury, shock, hypoxia or iodinated contrast increase the risk of lactic acidosis. It should be held in these situations and avoided when eGFR is below 30.'],
  ['Inhibiting renal lactate secretion', 'Lactate is cleared mainly by the liver.'],
  ['Stimulating insulin release that drives glucose into muscle', 'Metformin does not stimulate insulin secretion.'],
  ['Causing diabetic ketoacidosis', 'The anion gap here is from lactate.']
 ], a:3,
 k:'Metformin: ↓hepatic gluconeogenesis (AMPK, complex I), ↑insulin sensitivity; no hypoglycemia alone; adverse effects: GI upset, B12 deficiency, lactic acidosis (risk with renal failure, shock, hypoxia, contrast, alcohol). Avoid if eGFR <30.'
},
{
 id:'en52', s:'Endocrine', d:'Pathology',
 q:'A 52-year-old woman has MRI of the brain for chronic headaches. The radiologist reports that the sella turcica is enlarged and filled mostly with CSF, with a thin rim of pituitary tissue flattened against the floor. She has obesity and hypertension. She has had regular menstrual periods until menopause at 50, breastfed two children, and has no visual complaints. Visual fields are normal.',
 labs:[['Morning cortisol','14 µg/dL'],['TSH','2.1 µU/mL'],['Free T4','1.2 ng/dL'],['Prolactin','22 ng/mL (mildly high)'],['IGF-1','Normal for age'],['Sodium','140 mEq/L']],
 ask:'Which is the most appropriate next step?',
 c:[
  ['Radiation therapy to the sella', 'This would damage normal pituitary tissue.'],
  ['Reassurance with periodic monitoring, since pituitary function is normal', 'Correct. Primary empty sella results from herniation of the arachnoid through a weak diaphragma sellae, flattening the pituitary. It is often found by chance, especially in obese, hypertensive women, and pituitary function is usually normal. Mild hyperprolactinemia can occur from stalk effect. Secondary empty sella follows surgery, radiation or apoplexy.'],
  ['Transsphenoidal surgery', 'There is no mass to remove.'],
  ['Lifelong hydrocortisone', 'Her cortisol is normal.'],
  ['Cabergoline for the prolactin', 'Mild prolactin elevation without symptoms needs no treatment.'],
  ['Desmopressin', 'There is no diabetes insipidus.'],
  ['Lumbar puncture to remove CSF regularly', 'Not indicated without signs of intracranial hypertension.']
 ], a:1,
 k:'Empty sella: primary (arachnoid herniation, obese hypertensive women, idiopathic intracranial hypertension; usually normal function) vs secondary (after surgery, radiation, apoplexy, Sheehan; often hypopituitarism).'
},
{
 id:'en53', s:'Endocrine', d:'Physiology',
 q:'A 76-year-old woman with type 2 diabetes is brought from her nursing home because of confusion and decreased oral intake for 5 days. She had a urinary tract infection a week ago. She takes glipizide and metformin. Her pulse is 116/min and blood pressure is 96/58 mm Hg. She has dry mucous membranes and is lethargic but responds to voice. There is no Kussmaul breathing.',
 labs:[['Glucose','1,040 mg/dL'],['Sodium','131 mEq/L'],['Potassium','4.8 mEq/L'],['Bicarbonate','23 mEq/L'],['BUN','74 mg/dL'],['Creatinine','2.4 mg/dL'],['Serum ketones','Trace'],['Arterial pH','7.36'],['Calculated serum osmolality','About 380 mOsm/kg']],
 ask:'Why does this condition typically lack significant ketoacidosis?',
 c:[
  ['Metformin blocks ketone formation', 'Metformin does not prevent ketosis.'],
  ['Glipizide converts ketones to glucose', 'This is not a mechanism.'],
  ['Glucagon levels are undetectable', 'Glucagon is elevated in HHS.'],
  ['Infection suppresses fatty acid release', 'Infection increases counterregulatory hormones.'],
  ['Enough insulin is present to suppress lipolysis and ketogenesis, though not enough to prevent hyperglycemia', 'Correct. In hyperosmolar hyperglycemic state, residual insulin (much lower levels are needed to block lipolysis than to drive glucose uptake) prevents ketosis. Severe hyperglycemia causes osmotic diuresis, profound dehydration and hyperosmolality, leading to confusion. Treatment: aggressive IV fluids, then insulin, with potassium monitoring.'],
  ['Dehydration increases ketone excretion', 'This would not prevent ketoacidosis.'],
  ['The liver cannot make ketones in elderly people', 'The liver can make ketones at any age.']
 ], a:4,
 k:'HHS: older T2DM, glucose often >600, osmolality >320, minimal ketones (residual insulin suppresses lipolysis), profound dehydration, altered mental status; treat with fluids first, then insulin and potassium.'
},
{
 id:'et49', s:'Ethics & communication', d:'Behavioral science',
 q:'A 64-year-old woman with metastatic breast cancer is admitted for pain control. She has been told her cancer is no longer responding to treatment. During the visit she seems withdrawn, and when asked how she is coping, she says, "I used to pray every day, but now I wonder if God has abandoned me." She has a supportive husband. The physician has 15 minutes for the visit.',
 labs:[['Pain score','6/10 on current regimen'],['PHQ-2','2']],
 ask:'Which is the most appropriate response by the physician?',
 c:[
  ['"I am a doctor, so we should focus on your pain."', 'Ignoring her concern misses an important part of her suffering.'],
  ['"God has not abandoned you; everything happens for a reason."', 'Imposing the physician\'s beliefs is inappropriate.'],
  ['"That sounds very hard. Can you tell me more about what your faith has meant to you and what support might help now?"', 'Correct. Patients\' spiritual concerns affect coping and decisions near the end of life. A brief spiritual history (for example, the FICA approach: Faith, Importance, Community, Address in care) invites the patient to share, shows respect, and can lead to referral to chaplaincy if she wishes.'],
  ['"I\'ll order a psychiatry consult for depression."', 'Spiritual distress is not the same as depression; explore first.'],
  ['"Many people stop believing at the end of life."', 'This is a generalization that dismisses her.'],
  ['"Let me pray with you now."', 'Physician-led prayer should not be initiated without the patient\'s request.'],
  ['"You should talk to your husband about that."', 'This deflects rather than exploring her distress.']
 ], a:2,
 k:'Spiritual history (FICA: Faith, Importance, Community, Address in care): open, respectful exploration; offer chaplaincy; do not impose beliefs.'
},
{
 id:'et50', s:'Ethics & communication', d:'Ethics',
 q:'A 27-year-old man is declared dead by neurologic criteria after a motorcycle crash. He is still on a ventilator in the ICU. He is a registered organ donor on his driver\'s license. His parents are at the bedside, grieving. The ICU resident, who has cared for him for 3 days and has a good relationship with the family, asks whether she should now raise organ donation with the parents.',
 labs:[['Brain death examination','Completed, confirmed by apnea test'],['Hemodynamics','Stable on low-dose vasopressor']],
 ask:'Which is the most appropriate approach to organ donation?',
 c:[
  ['Notify the regional organ procurement organization, whose trained staff approach the family', 'Correct. Hospitals must notify the organ procurement organization about all deaths and imminent deaths. Trained OPO coordinators, separated from the treating team to avoid conflicts of interest, discuss donation with families. His registration as a donor is legally valid consent (first-person authorization).'],
  ['The resident should ask the parents for consent now', 'Requests by treating physicians create perceived conflicts of interest; OPO staff do this.'],
  ['Tell the parents that donation will make their grief easier', 'This is coercive.'],
  ['Donation cannot proceed unless both parents agree', 'His donor registration is legal consent, though families are informed and supported.'],
  ['Ask the ethics committee to decide', 'This is not needed for a standard donation process.'],
  ['Remove the ventilator now because he is dead', 'Support should continue until the OPO evaluates him for donation.'],
  ['Wait until the parents ask about donation', 'Hospitals are required to notify the OPO.']
 ], a:0,
 k:'Organ donation: hospitals must refer deaths/imminent deaths to the OPO; trained requesters approach families; donor registration = first-person consent; treating team separate from donation request; dead donor rule.'
},
{
 id:'et51', s:'Ethics & communication', d:'Ethics',
 q:'An 88-year-old man with end-stage dementia, multiorgan failure and septic shock has been in the ICU for 3 weeks. He is on high-dose vasopressors, a ventilator and dialysis, and his condition continues to worsen. The team believes CPR would not restore circulation for more than minutes and would cause rib fractures without benefit. His daughter, the surrogate, insists that "everything be done, including CPR," saying she is not ready to let him go. He left no advance directive.',
 labs:[['Norepinephrine + vasopressin','Maximal doses'],['Lactate','9.8 mmol/L'],['SOFA score','18']],
 ask:'Which is the most appropriate next step?',
 c:[
  ['Perform a "slow code" to satisfy the family', 'Deceptive partial resuscitation is unethical.'],
  ['Ask a court to appoint a different surrogate immediately', 'Courts are a last resort.'],
  ['Transfer the patient to another hospital without consent', 'This is not appropriate.'],
  ['Meet with the daughter to explore her goals and fears, explain the expected outcome clearly, and involve palliative care and the ethics process if disagreement continues', 'Correct. When a surrogate requests treatment the team considers nonbeneficial, the first step is communication: understanding her values and emotions, explaining the prognosis honestly and recommending a plan. Palliative care and a fair institutional process (ethics consultation, second opinion) help resolve conflicts.'],
  ['Stop all treatment today without telling the family', 'This is unethical.'],
  ['Perform full CPR indefinitely because the surrogate requested it', 'Physicians are not obligated to provide treatment that cannot achieve its goal, but this is decided through a fair process.'],
  ['Write a DNR order without discussing it', 'Unilateral decisions without communication damage trust and usually violate policy.']
 ], a:3,
 k:'Requests for nonbeneficial ("futile") treatment: communicate, explore goals, recommend clearly, involve palliative care, use institutional process (ethics consultation, second opinion, possible transfer). No "slow codes."'
},
{
 id:'et52', s:'Ethics & communication', d:'Behavioral science',
 q:'A 44-year-old woman comes for an annual visit. Her BMI is 38 kg/m², her blood pressure is 142/90 mm Hg, and her hemoglobin A1c is 6.1%. In the past, she says, doctors have "lectured" her about her weight, and she has avoided checkups for 4 years. She came today because of knee pain.',
 labs:[['BMI','38 kg/m²'],['Hemoglobin A1c','6.1%'],['LDL cholesterol','138 mg/dL']],
 ask:'Which is the best way for the physician to open a discussion about weight?',
 c:[
  ['"Have you tried just eating less and exercising more?"', 'This is simplistic and implies blame.'],
  ['"If you don\'t lose weight, you will get diabetes."', 'Threats tend to increase resistance.'],
  ['"Your knee pain is just from your weight."', 'This dismisses her complaint.'],
  ['"You are obese and need to lose weight."', 'Blunt labels can feel stigmatizing.'],
  ['"Would it be all right if we talked about your weight and how it might relate to your knee pain and blood pressure?"', 'Correct. Asking permission, using neutral, person-first language and linking weight to the patient\'s own concerns (knee pain) reduces stigma and builds trust. Weight stigma leads patients to avoid care.'],
  ['Refer directly to bariatric surgery without discussion', 'Shared decision-making should come first.'],
  ['Avoid mentioning weight to prevent upsetting her', 'Avoiding the topic misses a health issue she may want help with.']
 ], a:4,
 k:'Discussing weight: ask permission, use neutral terms ("weight," "BMI"), person-first language, link to patient goals, avoid blame; weight stigma reduces care-seeking.'
},
{
 id:'et53', s:'Ethics & communication', d:'Ethics',
 q:'A 71-year-old man with metastatic prostate cancer and a life expectancy of a few months lives in a US state where medical aid in dying is legal. He has full decision-making capacity and no depression on evaluation. He asks his physician to give him a lethal injection when his pain becomes "too much." His pain is moderately controlled with oral morphine.',
 labs:[['Pain score','5/10'],['PHQ-9','3'],['Life expectancy estimate','Under 6 months']],
 ask:'Which statement about his request is most accurate?',
 c:[
  ['Aid in dying is available to anyone with chronic pain', 'Eligibility requires terminal illness and capacity.'],
  ['The physician may not give a lethal injection; where legal, aid in dying means prescribing medication that the patient takes himself', 'Correct. Euthanasia (physician-administered lethal drug) is illegal everywhere in the US. In states that allow medical aid in dying, a capable, terminally ill adult (usually under 6 months to live) may receive a prescription that he self-administers, after required waiting periods and confirmations. The physician should also optimize palliative care.'],
  ['The request means he is depressed and lacks capacity', 'He was evaluated and has capacity.'],
  ['Increasing morphine to relieve pain is illegal because it may shorten life', 'Relieving pain is permitted under the doctrine of double effect.'],
  ['The physician may give a lethal injection because aid in dying is legal in his state', 'Physician administration is euthanasia and is not legal in any US state.'],
  ['The physician must participate if the patient qualifies', 'Physicians may decline for reasons of conscience but should refer or not obstruct.'],
  ['The patient\'s family must consent', 'The decision belongs to the capable patient.']
 ], a:1,
 k:'Medical aid in dying (some US states): capable adult, terminal illness (<6 months), self-administered prescription, safeguards. Euthanasia (physician administers) illegal in the US. Double effect permits symptom relief that may hasten death.'
},
{
 id:'et54', s:'Ethics & communication', d:'Ethics',
 q:'A 58-year-old woman with end-stage pancreatic cancer is dying in hospice care. Despite high-dose opioids, nerve blocks and other measures, she has severe pain and terrible agitation, and she is expected to live only days. She previously told her family and team that she did not want to suffer at the end. Her husband agrees. The team considers giving medication to lower her consciousness until death.',
 labs:[['Opioid dose','High, with repeated titration'],['Palliative care team','Agrees symptoms are refractory']],
 ask:'Which statement about palliative sedation is most accurate?',
 c:[
  ['Sedatives must be given at the highest dose immediately', 'Doses are titrated to symptom relief.'],
  ['It is ethically acceptable for refractory symptoms near death when the intent is to relieve suffering, with consent from the patient or surrogate', 'Correct. Palliative sedation uses sedatives titrated to relieve refractory suffering in the last days of life. The intent (relief, not death), proportionality and consent distinguish it from euthanasia. Under the principle of double effect, a foreseen but unintended hastening of death is acceptable.'],
  ['It requires a court order', 'It is a clinical decision with consent.'],
  ['It should be used for any patient who is anxious about dying', 'It is reserved for refractory symptoms near death.'],
  ['It is acceptable only if artificial nutrition is continued', 'Nutrition decisions are separate and based on goals of care.'],
  ['It can be given without discussing it with the family', 'Consent and communication are required.'],
  ['It is the same as euthanasia and is illegal', 'Intent and proportional titration distinguish it from euthanasia.']
 ], a:1,
 k:'Palliative sedation: proportional sedation for refractory symptoms at end of life with consent; justified by double effect (intent to relieve suffering, not to cause death); distinct from euthanasia.'
},
{
 id:'et55', s:'Ethics & communication', d:'Ethics',
 q:'A 79-year-old man with advanced heart failure (ejection fraction 15%) has been hospitalized four times in 6 months despite optimal therapy. He is not a candidate for transplant or a ventricular assist device. He tells his physician he is tired of the hospital and wants to stay home with his wife. His physician believes he is likely to live less than 6 months.',
 labs:[['NYHA class','IV'],['BNP','3,800 pg/mL'],['Sodium','128 mEq/L']],
 ask:'Which statement about hospice care is most accurate for this patient?',
 c:[
  ['Hospice can be provided only in a facility', 'Most hospice care is given at home.'],
  ['He loses hospice if he lives longer than 6 months', 'Patients can be recertified for further periods.'],
  ['He cannot change his mind once enrolled', 'Patients can revoke hospice at any time.'],
  ['Choosing hospice means all his medications must stop', 'Medications that improve comfort, including heart failure drugs, can continue.'],
  ['He must have a DNR order to enroll', 'A DNR order is not required for hospice enrollment.'],
  ['Hospice is available only to patients with cancer', 'Heart failure, COPD, dementia and other illnesses qualify.'],
  ['He is eligible for hospice if two physicians certify a life expectancy of 6 months or less and he chooses comfort-focused care', 'Correct. Medicare hospice eligibility requires a terminal prognosis of 6 months or less if the disease follows its usual course, certified by the attending and hospice physicians, and the patient electing comfort-focused care. Patients can live longer and be recertified, and can leave hospice at any time.']
 ], a:6,
 k:'Hospice: prognosis ≤6 months if disease runs usual course (2 physicians certify), comfort-focused care, any diagnosis, usually at home; DNR not required; can be recertified or revoked.'
},
{
 id:'et56', s:'Ethics & communication', d:'Behavioral science',
 q:'A 19-year-old college student comes to the student health clinic for a routine visit. He has had a new sexual partner in the past 3 months. The physician wants to take a sexual history to guide screening and counseling. The patient seems nervous and avoids eye contact. His roommate is in the waiting room.',
 labs:[['Visit type','Preventive care'],['Immunizations','HPV series incomplete']],
 ask:'Which is the best way for the physician to begin the sexual history?',
 c:[
  ['"Are you promiscuous?"', 'This is judgmental.'],
  ['"You\'re using condoms every time, aren\'t you?"', 'Leading questions discourage honest answers.'],
  ['"Fill out this form and I\'ll read it later."', 'Forms can help but do not replace a respectful conversation.'],
  ['"I ask all my patients these questions because they are important for health. Have you had sex with men, women, or both?"', 'Correct. Normalizing the questions, ensuring privacy and asking open, nonjudgmental, gender-neutral questions about partners, practices, protection, past STIs and pregnancy prevention (the "5 Ps") help patients answer honestly and guide screening.'],
  ['"Let\'s bring your roommate in so you feel more comfortable."', 'The history should be taken privately.'],
  ['"You have a girlfriend, right?"', 'This assumes heterosexuality and invites a closed answer.'],
  ['"Since you\'re young, I won\'t ask about sex today."', 'Young adults have high STI risk and need screening.']
 ], a:3,
 k:'Sexual history: privacy, normalize, open and gender-neutral questions; 5 Ps (Partners, Practices, Protection from STIs, Past STIs, Pregnancy intentions); avoid assumptions.'
},
{
 id:'et57', s:'Ethics & communication', d:'Ethics',
 q:'A 42-year-old woman who is a Jehovah\'s Witness is admitted with heavy uterine bleeding from fibroids. Her hemoglobin is 5.8 g/dL and she is lightheaded. She has full decision-making capacity. She understands that she may die without a transfusion and clearly refuses blood products, consistent with her long-held beliefs and a signed advance directive card. Her sister, who is not a Jehovah\'s Witness, begs the team to transfuse her.',
 labs:[['Hemoglobin','5.8 g/dL'],['Ferritin','4 ng/mL'],['Pulse','118/min'],['Blood pressure','98/60 mm Hg']],
 ask:'Which is the most appropriate management?',
 c:[
  ['Follow her sister\'s wishes', 'The sister is not the decision-maker for a capable patient.'],
  ['Wait until she loses consciousness and then transfuse', 'Her prior refusal remains valid when she loses capacity.'],
  ['Obtain a court order to transfuse', 'Courts uphold capable adults\' refusals; orders are sought mainly for children.'],
  ['Respect her refusal and use blood-sparing strategies such as IV iron, erythropoietin, hormonal control of bleeding and minimizing blood draws', 'Correct. A capable adult may refuse any treatment, including life-saving blood, on religious grounds. The team should respect her choice, discuss which alternatives she accepts (some accept certain fractions or cell salvage), and use bloodless strategies.'],
  ['Ask a psychiatrist to declare her incompetent', 'Religious refusal does not indicate incapacity.'],
  ['Transfuse her because her life is in danger', 'Transfusing a capable adult against her will is battery.'],
  ['Discharge her since she refuses treatment', 'She should receive all other acceptable care.']
 ], a:3,
 k:'Capable adults may refuse life-saving treatment (e.g., Jehovah\'s Witness refusing blood); refusal persists if capacity is lost; offer acceptable alternatives (IV iron, ESA, cell salvage if acceptable, hemostatic agents).'
},
{
 id:'et58', s:'Ethics & communication', d:'Ethics',
 q:'A 7-year-old boy is brought to the emergency department after being struck by a car. He has a ruptured spleen and is in hemorrhagic shock. His hemoglobin is 5.1 g/dL and falling. His parents are Jehovah\'s Witnesses and refuse a blood transfusion for him, though they consent to surgery. The surgeon believes he will die without transfusion during surgery.',
 labs:[['Hemoglobin','5.1 g/dL'],['Pulse','168/min'],['Blood pressure','62/30 mm Hg'],['Lactate','6.4 mmol/L']],
 ask:'Which is the most appropriate action?',
 c:[
  ['Ask the child whether he wants a transfusion and follow his answer', 'A 7-year-old cannot make this decision.'],
  ['Ask the hospital chaplain to decide', 'The chaplain can support the family but does not make medical decisions.'],
  ['Transfer him to another hospital that accepts the refusal', 'Transfer would delay life-saving care.'],
  ['Respect the parents\' refusal and proceed without blood', 'Parents\' rights do not extend to refusing life-saving care for a minor.'],
  ['Transfuse the child as needed to save his life, informing the parents and following hospital policy', 'Correct. Parents cannot refuse life-saving treatment for a child on religious grounds. In an emergency, physicians may give life-saving transfusion without waiting for a court; in nonemergencies, a court order is obtained. Bloodless strategies should still be used when they suffice.'],
  ['Delay surgery until a court order is obtained', 'Delay would likely be fatal in this emergency.'],
  ['Give only crystalloid and hope for stabilization', 'This will not correct life-threatening blood loss.']
 ], a:4,
 k:'Minors: parents cannot refuse life-saving treatment on religious grounds; emergencies → treat; nonemergent conflicts → court order. Exceptions to parental consent also include emergencies and certain confidential services.'
},
{
 id:'gi54', s:'Gastrointestinal', d:'Histology',
 q:'A 64-year-old woman comes to the clinic because of watery, nonbloody diarrhea for 4 months, 6 to 8 times daily, including at night. She has lost 3 kg (7 lb). She has rheumatoid arthritis and takes naproxen and omeprazole. She also has autoimmune thyroiditis. Stool studies for infection are negative. Colonoscopy shows normal-appearing mucosa. Random biopsies are obtained throughout the colon.',
 labs:[['Stool osmotic gap','40 mOsm/kg (low)'],['Fecal calprotectin','Mildly elevated'],['Tissue transglutaminase IgA','Negative'],['TSH','2.2 µU/mL'],['Biopsy','Thick subepithelial collagen band (>10 µm) with increased intraepithelial lymphocytes and lamina propria inflammation']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Crohn colitis', 'Crohn disease shows ulcers, skip lesions and granulomas.'],
  ['Celiac disease', 'Celiac serology is negative and the findings are colonic.'],
  ['Irritable bowel syndrome', 'IBS does not cause nocturnal diarrhea or abnormal biopsies.'],
  ['Ischemic colitis', 'Ischemic colitis causes acute pain and bleeding.'],
  ['Collagenous colitis, a form of microscopic colitis', 'Correct. Microscopic colitis causes chronic watery diarrhea, mainly in middle-aged and older women, with normal-appearing colonoscopy. Biopsies show a thickened subepithelial collagen band (collagenous) or many intraepithelial lymphocytes (lymphocytic). NSAIDs, PPIs and SSRIs are associated, and it is linked to autoimmune disease. Budesonide is effective.'],
  ['Pseudomembranous colitis', 'This shows yellow plaques and follows antibiotics.'],
  ['Ulcerative colitis', 'UC causes bloody diarrhea with visible continuous inflammation.']
 ], a:4,
 k:'Microscopic colitis (collagenous, lymphocytic): older women, chronic watery diarrhea, normal colonoscopy; diagnosis by biopsy; associated with NSAIDs, PPIs, SSRIs, autoimmune disease; treat with budesonide and stop offending drugs.'
},
{
 id:'gi55', s:'Gastrointestinal', d:'Pathology',
 q:'A 52-year-old man comes to the clinic because of epigastric pain, nausea, swelling of his legs and weight loss for 4 months. He has pitting edema to the knees. Upper endoscopy shows massively enlarged, convoluted gastric folds in the body and fundus, sparing the antrum. Biopsy shows marked foveolar hyperplasia with cystic dilation of glands and loss of parietal and chief cells.',
 labs:[['Albumin','2.1 g/dL'],['Urine protein','Negative'],['Liver enzymes','Normal'],['Gastric pH','6.5 (high)'],['Serum gastrin','Normal'],['TGF-α in gastric mucosa','Increased']],
 ask:'Which best explains his edema?',
 c:[
  ['Protein loss through the hyperplastic gastric mucosa', 'Correct. Ménétrier disease is a hyperplastic gastropathy driven by excess TGF-α signaling through EGFR, causing giant rugal folds, foveolar hyperplasia, loss of parietal cells (low acid) and protein-losing gastropathy with hypoalbuminemia and edema. It increases gastric cancer risk. Cetuximab (anti-EGFR) may help.'],
  ['Nephrotic syndrome', 'Urine protein is negative.'],
  ['Lymphatic obstruction from lymphoma', 'Biopsy shows hyperplasia, not lymphoma.'],
  ['Malabsorption from celiac disease', 'The lesion is gastric.'],
  ['Heart failure', 'Nothing suggests heart failure.'],
  ['Cirrhosis with reduced albumin synthesis', 'Liver tests are normal.'],
  ['Gastrinoma causing hypersecretion', 'Gastrin is normal and acid is low.']
 ], a:0,
 k:'Ménétrier disease: TGF-α/EGFR-driven foveolar hyperplasia, giant rugal folds (body/fundus), ↓parietal cells (hypochlorhydria), protein-losing gastropathy (hypoalbuminemia, edema), ↑gastric cancer risk.'
},
{
 id:'gi56', s:'Gastrointestinal', d:'Anatomy',
 q:'A 74-year-old thin woman comes to the emergency department because of a painful lump in her right groin for 12 hours, with vomiting and abdominal distension. She has had a smaller, painless groin bulge for months. There is a tender, firm, irreducible mass below the inguinal ligament and lateral to the pubic tubercle. Abdominal x-ray shows dilated small bowel loops with air-fluid levels.',
 labs:[['Leukocyte count','13,800/mm³'],['Lactate','2.6 mmol/L'],['Creatinine','1.2 mg/dL']],
 ask:'The hernia passes through a canal bordered medially by which structure?',
 c:[
  ['The deep inguinal ring', 'This is the entry for indirect inguinal hernias.'],
  ['The sartorius muscle', 'Sartorius forms the lateral border of the femoral triangle, not the canal.'],
  ['The obturator membrane', 'Obturator hernias pass through the obturator canal.'],
  ['The femoral artery', 'The femoral vein, not the artery, is the lateral border of the canal.'],
  ['The inferior epigastric vessels', 'These separate direct from indirect inguinal hernias above the ligament.'],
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
  ['Hepatic uptake transporter OATP only', 'OATP defects contribute to Rotor syndrome, which lacks black liver.'],
  ['Heme oxygenase', 'This enzyme makes biliverdin from heme.'],
  ['UDP-glucuronosyltransferase', 'Deficiency causes unconjugated hyperbilirubinemia (Gilbert, Crigler-Najjar).'],
  ['Bile salt export pump', 'BSEP defects cause progressive familial intrahepatic cholestasis with itching and liver damage.'],
  ['MRP2, the canalicular transporter that secretes conjugated bilirubin into bile', 'Correct. Dubin-Johnson syndrome is an autosomal recessive defect in MRP2 (ABCC2), causing conjugated hyperbilirubinemia with normal liver enzymes and a black liver from pigment. It is benign but can worsen with pregnancy or oral contraceptives. Rotor syndrome is similar but without black pigment.'],
  ['Biliverdin reductase', 'This converts biliverdin to bilirubin.'],
  ['ATP7B copper transporter', 'This is Wilson disease.']
 ], a:4,
 k:'Hereditary hyperbilirubinemias: unconjugated — Gilbert (mild ↓UGT, stress/fasting), Crigler-Najjar I (absent UGT, kernicterus), II (phenobarbital responsive); conjugated — Dubin-Johnson (MRP2, black liver), Rotor (no pigment, milder).'
},
{
 id:'gi58', s:'Gastrointestinal', d:'Pathology',
 q:'A 29-year-old man with ulcerative colitis diagnosed 3 years ago comes to the emergency department because of 10 bloody stools daily, fever and abdominal distension for 3 days. He stopped his mesalamine 2 months ago. His temperature is 39.1°C (102.4°F), pulse is 124/min and blood pressure is 102/64 mm Hg. The abdomen is distended and tender with decreased bowel sounds. Abdominal x-ray shows the transverse colon dilated to 8 cm without free air.',
 labs:[['Hemoglobin','9.4 g/dL'],['Leukocyte count','18,200/mm³'],['Albumin','2.6 g/dL'],['C-reactive protein','188 mg/L'],['Potassium','3.0 mEq/L'],['Stool C difficile toxin','Negative']],
 ask:'Which feature of this disease helps explain why this complication occurs?',
 c:[
  ['Volvulus from a long mesentery', 'Volvulus causes a twisted loop, not inflammatory dilation.'],
  ['Skip lesions that obstruct the bowel', 'UC is continuous without skip lesions.'],
  ['Pseudo-obstruction from electrolyte loss without inflammation', 'Ogilvie syndrome is noninflammatory; here inflammation is severe.'],
  ['Transmural granulomatous inflammation with fistulas', 'This is typical of Crohn disease.'],
  ['Loss of ganglion cells from birth', 'This describes Hirschsprung disease.'],
  ['Ischemia from embolism to the superior mesenteric artery', 'This causes pain out of proportion to the exam.'],
  ['Severe inflammation extending into the muscularis propria paralyzes the colonic smooth muscle', 'Correct. Ulcerative colitis is normally limited to mucosa and submucosa, extending continuously from the rectum. In fulminant disease, inflammation reaches the muscular layer, causing loss of motility and toxic megacolon, with risk of perforation. Hypokalemia, opioids and anticholinergics are triggers. Treatment: IV steroids, bowel rest, and surgery if no improvement.']
 ], a:6,
 k:'Ulcerative colitis: continuous from rectum, mucosa/submucosa, crypt abscesses, pseudopolyps, lead-pipe colon; complications: toxic megacolon (inflammation into muscularis), colorectal cancer, primary sclerosing cholangitis (p-ANCA).'
},
{
 id:'gi59', s:'Gastrointestinal', d:'Microbiology',
 q:'A 24-year-old man comes to the clinic because of fever, headache, abdominal pain and constipation for 10 days. Three weeks ago he returned from visiting family in South Asia, where he ate street food. His temperature is 39.8°C (103.6°F) with a pulse of 74/min. There are faint pink macules on his abdomen. The spleen is palpable. Blood cultures grow a motile gram-negative rod that does not ferment lactose and produces hydrogen sulfide.',
 labs:[['Leukocyte count','3,400/mm³'],['ALT','98 U/L'],['Platelet count','124,000/mm³']],
 ask:'Which feature of this organism best explains how it spreads through the body?',
 c:[
  ['It is transmitted mainly by animals such as chickens', 'Nontyphoidal Salmonella has animal reservoirs; S Typhi infects only humans.'],
  ['It spreads cell to cell using actin tails', 'This describes Shigella and Listeria.'],
  ['It is an obligate intracellular parasite of red cells', 'This describes malaria or Babesia.'],
  ['It attaches and effaces colonic cells without invasion', 'This describes enteropathogenic and enterohemorrhagic E coli.'],
  ['It forms spores that germinate in the colon', 'This describes C difficile.'],
  ['It survives within macrophages and travels through lymphatics and blood to the liver, spleen and bone marrow', 'Correct. Salmonella enterica serotype Typhi invades through M cells of Peyer patches, survives inside macrophages, and spreads to the reticuloendothelial system, causing typhoid fever: fever with relative bradycardia, rose spots, abdominal pain, constipation or diarrhea, hepatosplenomegaly. It has a Vi capsule; humans are the only reservoir, and the gallbladder can harbor chronic carriage.'],
  ['It secretes a toxin that raises cAMP without invading', 'This describes cholera.']
 ], a:5,
 k:'Typhoid (S Typhi): human reservoir, Vi capsule, intracellular survival in macrophages; fever, relative bradycardia, rose spots, constipation, hepatosplenomegaly, leukopenia; complications: intestinal perforation, chronic gallbladder carriage. Treat with ceftriaxone or azithromycin.'
},
{
 id:'gi60', s:'Gastrointestinal', d:'Physiology',
 q:'A 26-year-old man comes to the clinic because of bloating, crampy abdominal pain, flatulence and loose stools 30 minutes to 2 hours after drinking milk or eating ice cream. Symptoms resolve when he avoids dairy. His parents emigrated from East Asia. He has no weight loss or blood in the stool. A test is performed after he drinks 50 g of lactose.',
 ex:[{t:'line',title:'Breath hydrogen after lactose load',x:{label:'Minutes after lactose',min:0,max:180,step:30},y:{label:'Breath H2 (ppm above baseline)',min:0,max:80,step:20},series:[{name:'Patient',pts:[[0,0],[30,4],[60,18],[90,42],[120,64],[150,58],[180,50]],dots:true},{name:'Normal',pts:[[0,0],[30,2],[60,3],[90,4],[120,5],[150,4],[180,3]],dash:true}],marks:[{x:120,y:20,label:'Positive threshold ≥20 ppm'}]}],
 labs:[['Stool pH','5.2 (acidic)'],['Stool osmotic gap','Over 125 mOsm/kg'],['Tissue transglutaminase IgA','Negative']],
 ask:'What is the source of the hydrogen in his breath?',
 c:[
  ['Gastric acid reacting with lactose', 'This does not produce hydrogen.'],
  ['Colonic bacteria fermenting undigested lactose', 'Correct. Lactase deficiency (most often adult-onset primary hypolactasia, common in people of Asian, African and Native American descent) leaves lactose undigested. Colonic bacteria ferment it to hydrogen, short-chain fatty acids and gas, causing a rise in breath hydrogen, acidic stool and osmotic diarrhea with a high osmotic gap.'],
  ['Lactase producing hydrogen as it breaks down lactose', 'Lactase hydrolyzes lactose to glucose and galactose without releasing hydrogen.'],
  ['Pancreatic enzyme breakdown of lactose', 'Pancreatic enzymes do not digest lactose.'],
  ['Human intestinal cells metabolizing glucose', 'Human cells do not produce hydrogen gas.'],
  ['Small intestinal yeast overgrowth', 'Bacteria, not yeast, are the main hydrogen producers.'],
  ['Liver metabolism of galactose', 'Galactose metabolism does not produce breath hydrogen.']
 ], a:1,
 k:'Lactose intolerance: ↓brush border lactase → osmotic diarrhea (↑osmotic gap, acidic stool), bloating; hydrogen breath test positive (colonic fermentation); biopsy normal in primary form; secondary after mucosal injury (viral gastroenteritis, celiac).'
},
{
 id:'gi61', s:'Gastrointestinal', d:'Pathology',
 q:'A 24-year-old woman comes to the clinic because of crampy right lower abdominal pain, diarrhea without blood, and weight loss for 8 months. Recently she noticed air bubbles and stool in her urine. She smokes. She has a tender fullness in the right lower quadrant and perianal skin tags with a draining opening near the anus. Colonoscopy shows deep linear ulcers in the terminal ileum separated by normal-appearing mucosa, giving a cobblestone appearance; the rectum is normal. CT shows thickened terminal ileum with a fistula to the bladder.',
 labs:[['Hemoglobin','10.6 g/dL'],['Albumin','3.0 g/dL'],['C-reactive protein','46 mg/L'],['Vitamin B12','160 pg/mL (low)'],['Urinalysis','Mixed enteric bacteria'],['ASCA antibody','Positive']],
 ask:'Which histologic feature best explains her fistulas?',
 c:[
  ['Villous atrophy with intraepithelial lymphocytes', 'This is celiac disease.'],
  ['Transmural inflammation that extends through the full thickness of the bowel wall, often with noncaseating granulomas', 'Correct. Crohn disease can involve any part of the GI tract (most often terminal ileum), with skip lesions, cobblestoning, transmural inflammation (fistulas, strictures, abscesses) and noncaseating granulomas. Smoking worsens Crohn disease. Ileal disease causes B12 deficiency and bile acid malabsorption.'],
  ['Inflammation limited to the mucosa and submucosa', 'This describes ulcerative colitis, which rarely causes fistulas.'],
  ['Pseudomembranes of fibrin and neutrophils', 'This is C difficile colitis.'],
  ['Thick subepithelial collagen band', 'This is collagenous colitis.'],
  ['Foamy macrophages with PAS-positive granules', 'This is Whipple disease.'],
  ['Crypt abscesses with continuous rectal involvement', 'These are typical of ulcerative colitis.']
 ], a:1,
 k:'Crohn disease: mouth to anus (terminal ileum), skip lesions, transmural inflammation (fistulas, strictures), noncaseating granulomas, cobblestone, creeping fat; Th1/Th17; smoking worsens; B12 deficiency, gallstones, oxalate stones; ASCA positive.'
},
{
 id:'gi62', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 68-year-old woman with severe osteoarthritis takes naproxen daily and has had a bleeding gastric ulcer in the past. Her physician considers adding a drug to protect the stomach that is a prostaglandin E1 analog. She is postmenopausal. Her granddaughter, who is 24 and pregnant, asks whether she should also take the drug for heartburn.',
 labs:[['Hemoglobin','12.1 g/dL'],['H pylori stool antigen','Negative'],['Creatinine','0.9 mg/dL']],
 ask:'Which best describes this drug\'s protective mechanism and its main contraindication?',
 c:[
  ['It blocks the proton pump; it is contraindicated in kidney disease', 'This describes PPIs.'],
  ['It neutralizes acid; it is contraindicated with kidney failure', 'This describes antacids.'],
  ['It blocks H2 receptors; it is contraindicated in elderly patients', 'This describes H2 blockers.'],
  ['It increases gastric mucus and bicarbonate secretion and decreases acid; it is contraindicated in pregnancy because it causes uterine contractions', 'Correct. Misoprostol, a PGE1 analog, replaces the prostaglandins that NSAIDs block, increasing mucus and bicarbonate, improving mucosal blood flow and reducing acid. It causes diarrhea and can induce abortion (used with mifepristone for medical abortion and for cervical ripening).'],
  ['It inhibits COX-1; it is contraindicated with asthma', 'NSAIDs inhibit COX.'],
  ['It coats the ulcer base; it is contraindicated with low phosphate', 'This describes sucralfate, which needs acid to work.'],
  ['It eradicates H pylori; it is contraindicated in penicillin allergy', 'This describes antibiotics used in triple therapy.']
 ], a:3,
 k:'Misoprostol (PGE1 analog): ↑mucus and HCO3⁻, ↓acid; prevents NSAID ulcers; adverse effects: diarrhea; abortifacient (contraindicated in pregnancy); also cervical ripening, medical abortion, postpartum hemorrhage.'
},
{
 id:'gi63', s:'Gastrointestinal', d:'Histology',
 q:'A 5-year-old boy is brought to the clinic after his mother saw a small, red, cherry-like mass protruding from his anus after a bowel movement, with bright red blood on the stool. He is otherwise well. There is no family history of colon cancer. Colonoscopy shows a single 1.5-cm smooth, pedunculated polyp in the rectum, which is removed.',
 labs:[['Hemoglobin','11.8 g/dL'],['Histology','Dilated, mucus-filled cystic glands in an inflamed, edematous lamina propria; no dysplasia']],
 ask:'Which is the most likely diagnosis and implication?',
 c:[
  ['Solitary juvenile polyp, a hamartoma with no increased cancer risk when single', 'Correct. Juvenile polyps are the most common polyps in children, usually in the rectum, causing painless bleeding or prolapse. They are hamartomas with cystic glands. A single polyp needs no surveillance, but juvenile polyposis syndrome (multiple polyps, SMAD4 or BMPR1A) increases colorectal cancer risk.'],
  ['Peutz-Jeghers polyp with mucocutaneous pigmentation', 'Peutz-Jeghers polyps have arborizing smooth muscle and are associated with lip freckles.'],
  ['Familial adenomatous polyposis', 'FAP causes hundreds of adenomas.'],
  ['Inflammatory pseudopolyp from ulcerative colitis', 'He has no colitis.'],
  ['Rectal prolapse from cystic fibrosis', 'Biopsy shows a polyp, not prolapsed mucosa.'],
  ['Hyperplastic polyp', 'Hyperplastic polyps are small, serrated and seen in adults.'],
  ['Tubular adenoma, a precursor of colon cancer', 'Adenomas show dysplastic epithelium.']
 ], a:0,
 k:'Juvenile polyp: children, rectum, hamartoma with cystic mucus-filled glands; solitary = no cancer risk; juvenile polyposis syndrome (SMAD4, BMPR1A) = ↑cancer risk. Peutz-Jeghers: STK11, hamartomas with smooth muscle, lip pigmentation.'
},
{
 id:'gi64', s:'Gastrointestinal', d:'Pathology',
 q:'A 67-year-old man comes to the emergency department because of left lower abdominal pain, fever and constipation for 3 days. He eats a low-fiber diet. His temperature is 38.6°C (101.5°F). There is left lower quadrant tenderness with a palpable, tender mass. CT shows sigmoid colon wall thickening with multiple outpouchings, surrounding fat stranding and a 3-cm pericolic abscess.',
 labs:[['Leukocyte count','16,800/mm³'],['Lactate','1.4 mmol/L'],['Urinalysis','Normal']],
 ask:'The outpouchings most likely form by which mechanism?',
 c:[
  ['High intraluminal pressure pushes mucosa and submucosa through weak points where vasa recta penetrate the muscular wall', 'Correct. Diverticula of the colon are false (pulsion) diverticula containing only mucosa and submucosa, forming where vasa recta enter the muscularis, mainly in the sigmoid. Low-fiber diets raise intraluminal pressure. Inflammation (diverticulitis) causes LLQ pain and fever and can lead to abscess, perforation, fistula or stricture. Painless diverticular bleeding comes from the vasa recta.'],
  ['Ischemic necrosis of the colonic wall', 'Ischemia causes colitis, not outpouchings.'],
  ['Loss of ganglion cells', 'This causes Hirschsprung disease.'],
  ['Failure of vitelline duct obliteration', 'This causes Meckel diverticulum.'],
  ['Traction from inflamed lymph nodes', 'Traction diverticula occur in the esophagus.'],
  ['Transmural granulomatous inflammation', 'This describes Crohn disease.'],
  ['Herniation of all layers of the bowel wall', 'That would be a true diverticulum, like a Meckel diverticulum.']
 ], a:0,
 k:'Colonic diverticulosis: false (pulsion) diverticula at vasa recta entry sites, sigmoid, low fiber; complications: painless bleeding (vasa recta), diverticulitis (LLQ pain, fever), abscess, perforation, colovesical fistula (pneumaturia), stricture.'
},
{
 id:'gp56', s:'General principles', d:'Histology',
 q:'A 38-year-old woman has a cervical biopsy after an abnormal Pap test. A second sample, from a 61-year-old man, is a lymph node containing metastatic tumor from an unknown primary. A pathology resident compares the two specimens.',
 ex:[{t:'table',title:'Biopsy findings',head:['Feature','Cervical biopsy','Lymph node tumor'],rows:[['Architecture','Disordered maturation in the lower two-thirds of the epithelium; basement membrane intact','Sheets of cells with no recognizable tissue pattern'],['Nuclei','Enlarged, hyperchromatic','Marked pleomorphism, bizarre giant nuclei'],['Mitoses','Above the basal layer','Many, including abnormal (tripolar) forms'],['Differentiation','Partial squamous maturation at surface','None identifiable']]}],
 ask:'Which best describes the two specimens?',
 c:[
  ['The cervical lesion is hyperplasia', 'Hyperplasia is increased cell number without atypia.'],
  ['The cervical lesion is dysplasia (potentially reversible, not invasive); the lymph node tumor is anaplastic (undifferentiated)', 'Correct. Dysplasia is disordered growth with atypia and loss of maturation, without invasion; high-grade dysplasia involving the full thickness is carcinoma in situ. Anaplasia is complete lack of differentiation, marked by pleomorphism, giant cells and abnormal mitoses, a hallmark of malignancy.'],
  ['Both specimens show irreversible dysplasia', 'Low-grade dysplasia often regresses.'],
  ['Both specimens show metaplasia', 'Metaplasia is replacement of one mature cell type by another.'],
  ['The lymph node tumor is well differentiated', 'It has no recognizable differentiation.'],
  ['The cervical lesion is invasive carcinoma', 'The basement membrane is intact.'],
  ['The lymph node shows hypertrophy', 'Hypertrophy is increased cell size without atypia.']
 ], a:1,
 k:'Hyperplasia (↑number) → metaplasia (cell type swap) → dysplasia (atypia, loss of maturation, reversible; full thickness = carcinoma in situ) → invasion (through basement membrane). Anaplasia: no differentiation, pleomorphism, abnormal mitoses.'
}
);

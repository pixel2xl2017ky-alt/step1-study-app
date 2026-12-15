// Question bank, batch 16. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'cv201', s:'Cardiovascular', d:'Histology',
 q:'A forensic pathology conference reviews heart tissue from four patients who died at different times after an acute occlusion of the left anterior descending coronary artery, to teach the timeline of myocardial infarction. Patient 1, a 58-year-old man, died suddenly 2 hours after the onset of chest pain; routine light microscopy of the anterior wall appears normal, although a special stain shows loss of a dehydrogenase enzyme activity in the region. Patient 2, a 64-year-old woman, died 2 days after the onset of pain; the myocytes are intensely eosinophilic with loss of nuclei and cross-striations, while their outlines are preserved, and there is a dense infiltrate of a cell type with multilobed nuclei at the margins. Patient 3, a 71-year-old man, died 7 days after infarction of a complication involving rupture of the free wall; the center of the infarct is soft and yellow, with numerous cells clearing away dead myocytes. Patient 4, a 66-year-old woman, died 2 months after infarction of an arrhythmia; the anterior wall is thin, white, and firm. The pathologist asks the students to explain why patient 3 was at highest risk of wall rupture at that time and which cell type dominates the infarct. Findings are summarized.',
 labs:[['Patient 1 (2 hours)','Normal H&E; loss of TTC/dehydrogenase staining'],['Patient 2 (2 days)','Coagulative necrosis, neutrophil infiltrate'],['Patient 3 (7 days)','Soft yellow center, phagocytic cells'],['Patient 3 cause of death','Free-wall rupture with tamponade'],['Patient 4 (2 months)','Dense collagen scar'],['Patient 2 troponin','Markedly elevated'],['Patient 3 granulation tissue','Beginning at margins'],['Patient 4 wall thickness','Thin'],['Artery occluded (all)','Left anterior descending'],['Patient 1 ECG','ST elevation V1-V4']],
 ask:'At 7 days, the infarct in patient 3 is dominated by which cells, and why is the wall prone to rupture?',
 c:[
  ['Fibroblasts depositing dense collagen, making the wall stiff and brittle', 'Dense collagen gives a strong scar; it forms after weeks.'],
  ['Macrophages removing necrotic tissue before enough collagen has been laid down, so the wall is at its weakest', 'Correct. MI timeline: 0-4 h no light microscopic change (dehydrogenase loss with TTC stain); 4-24 h coagulative necrosis begins; 1-3 days neutrophils; 3-10 days macrophages phagocytose necrotic myocytes, with granulation tissue starting at the margins: the softest period, with risk of free-wall, septal, or papillary muscle rupture. 1-3 weeks granulation tissue; over 2 months dense scar.'],
  ['Calcium deposits in necrotic myocytes, causing dystrophic calcification', 'Calcification can occur later and does not explain rupture at 7 days.'],
  ['Neutrophils releasing proteases, making the wall weakest at 1 day', 'Neutrophils peak at 1-3 days; the wall is weakest later, during macrophage removal.'],
  ['Eosinophils releasing major basic protein', 'Eosinophils are not the dominant cells after infarction.'],
  ['Regenerating cardiac myocytes that replace the infarct', 'Cardiac myocytes are permanent cells and do not regenerate meaningfully.'],
  ['Lymphocytes attacking myocardial antigens, causing autoimmune pericarditis', 'Dressler syndrome occurs weeks later with pericarditis, not wall rupture.']
 ], a:1,
 k:'MI histology: <4 h none; 4-24 h coagulative necrosis; 1-3 d neutrophils; 3-10 d macrophages (weakest, rupture risk); 1-3 wk granulation tissue; >2 mo dense scar.'
},
{
 id:'cv202', s:'Cardiovascular', d:'Physiology',
 q:'A 69-year-old man with long-standing poorly controlled hypertension and severe aortic stenosis is evaluated before valve replacement. He has exertional chest pressure and dyspnea, but his coronary angiogram shows no significant stenoses. His blood pressure has averaged 160/90 mm Hg for 20 years. Echocardiography shows concentric left ventricular hypertrophy with a wall thickness of 16 mm, a small cavity, and preserved ejection fraction. A second patient, a 58-year-old woman with dilated cardiomyopathy after chemotherapy, has an enlarged, thin-walled ventricle with an ejection fraction of 25% and the same systolic pressure. The cardiologist explains to students that the force each segment of the ventricular wall must generate depends on the pressure in the chamber, the radius of the chamber, and the wall thickness, and that this relationship explains both the adaptive thickening in the first patient and the high oxygen demand in the second. The students are asked to calculate how the wall stress changes in the first patient after the ventricle hypertrophies and why chest pain can occur without coronary blockage. They are also asked which drug strategy would reduce wall stress in the second patient. Findings are summarized.',
 labs:[['Patient 1 aortic valve area','0.7 cm2 (3-4)'],['Patient 1 peak LV systolic pressure','210 mm Hg'],['Patient 1 LV wall thickness','16 mm (6-10)'],['Patient 1 LV end-diastolic diameter','42 mm (42-58)'],['Patient 1 coronary angiogram','No significant stenosis'],['Patient 2 LV end-diastolic diameter','68 mm'],['Patient 2 LV wall thickness','7 mm'],['Patient 2 ejection fraction','25%'],['Patient 2 systolic pressure','130 mm Hg'],['Both: myocardial oxygen demand','Elevated']],
 ask:'Which of the following best explains the hypertrophy in patient 1 according to the law of Laplace?',
 c:[
  ['Laplace law applies only to blood vessels, not the heart', 'It applies to any pressurized hollow chamber, including the ventricle.'],
  ['Volume overload causes concentric hypertrophy by adding sarcomeres in parallel', 'Volume overload causes eccentric hypertrophy (sarcomeres in series).'],
  ['Wall stress depends only on the radius, so a small cavity has no stress', 'Pressure and thickness also determine stress.'],
  ['Wall stress is inversely proportional to pressure, so higher pressure lowers stress', 'Wall stress rises with pressure.'],
  ['Wall stress is proportional to pressure times radius divided by wall thickness, so thickening the wall normalizes stress despite high pressure', 'Correct. Laplace: wall stress = (P x r) / (2h). Pressure overload (aortic stenosis, hypertension) causes concentric hypertrophy (sarcomeres added in parallel), increasing thickness to normalize stress, but at the cost of reduced coronary flow reserve, high oxygen demand, and subendocardial ischemia (angina without coronary disease). Dilated ventricles (large r, thin h) have high wall stress; afterload reduction lowers it.'],
  ['Hypertrophy increases wall stress and improves coronary flow', 'Hypertrophy lowers stress per unit of wall but reduces coronary reserve.'],
  ['Wall stress is proportional to wall thickness, so thicker walls have more stress', 'Wall thickness is in the denominator; thickening reduces stress.']
 ], a:4,
 k:'Laplace: wall stress = P x r / 2h; pressure overload gives concentric hypertrophy (parallel sarcomeres) to normalize stress; volume overload gives eccentric hypertrophy; dilated thin ventricles have high stress and oxygen demand.'
},
{
 id:'cv203', s:'Cardiovascular', d:'Pathology',
 q:'A 62-year-old man is brought to the emergency department 90 minutes after the onset of crushing substernal chest pain with nausea and sweating. He has hypertension and smokes. Temperature is 36.8 C, pulse 54/min, respirations 18/min, and blood pressure 92/58 mm Hg. Jugular venous pressure is elevated to 12 cm with a rise during inspiration. The lungs are clear to auscultation, and oxygen saturation is 97% on room air. There are no murmurs. ECG shows ST-segment elevation in leads II, III, and aVF, and in right-sided lead V4R, with ST elevation greater in lead III than in lead II. While waiting for the catheterization laboratory, he is given sublingual nitroglycerin for persistent pain, and within 5 minutes his blood pressure falls to 68/40 mm Hg and he becomes lightheaded. The physician gives a rapid intravenous bolus of normal saline, and his blood pressure rises to 98/62 mm Hg. Angiography shows a proximal occlusion of the right coronary artery, which is opened with a stent. The cardiologist explains to the students why nitroglycerin was dangerous for this patient and why fluids helped. Laboratory studies and other findings are shown.',
 labs:[['Troponin I','6.4 ng/mL (<0.04)'],['Jugular venous pressure','12 cm (<8)'],['Kussmaul sign','Present'],['Lungs','Clear'],['Right atrial pressure','16 mm Hg (2-6)'],['Pulmonary capillary wedge pressure','8 mm Hg (6-12)'],['Cardiac index','1.8 L/min/m2 (2.5-4.0)'],['V4R','ST elevation 1.5 mm'],['Right ventricle on echocardiogram','Dilated, hypokinetic'],['Potassium','4.1 mEq/L (3.5-5.0)']],
 ask:'Which of the following best explains the response to nitroglycerin?',
 c:[
  ['Nitroglycerin caused complete heart block', 'Nitrates do not cause AV block; the low pulse reflects RCA ischemia of the AV node.'],
  ['The left ventricle was overloaded, and nitroglycerin caused pulmonary edema', 'The lungs are clear and the wedge pressure is low.'],
  ['Nitroglycerin caused coronary steal from the left ventricle', 'Coronary steal is a concern with some arteriolar dilators, not the main mechanism here.'],
  ['Papillary muscle rupture caused acute mitral regurgitation', 'There is no murmur and no pulmonary edema.'],
  ['Cardiac tamponade from free-wall rupture', 'Rupture occurs days later, and fluids alone would not stabilize tamponade from rupture.'],
  ['The infarcted right ventricle depends on high preload, and venodilation lowered RV filling and left ventricular output', 'Correct. Right ventricular infarction complicates inferior MI from proximal RCA occlusion: hypotension, elevated JVP (Kussmaul sign) with clear lungs, ST elevation in V4R. The stunned RV is preload-dependent; nitrates, diuretics, and morphine reduce venous return and can precipitate shock. Treatment is IV fluids, avoiding venodilators, and reperfusion; inotropes if needed.'],
  ['Nitroglycerin caused an allergic reaction with vasodilation', 'This is a hemodynamic effect, not allergy.']
 ], a:5,
 k:'RV infarction (proximal RCA, inferior MI): hypotension, high JVP, Kussmaul sign, clear lungs, ST elevation in V4R; preload dependent, so avoid nitrates/diuretics/morphine and give IV fluids.'
},
{
 id:'cv204', s:'Cardiovascular', d:'Pharmacology',
 q:'A 63-year-old woman with heart failure with reduced ejection fraction from a prior anterior myocardial infarction comes for follow-up. She has dyspnea when walking one block (NYHA class III) despite taking lisinopril, carvedilol, spironolactone, and furosemide at optimal doses. Her ejection fraction is 28%. The cardiologist recommends replacing lisinopril with a combination tablet that contains an angiotensin receptor blocker and an inhibitor of an enzyme that normally degrades natriuretic peptides, bradykinin, and substance P. The cardiologist explains that lisinopril must be stopped for 36 hours before the first dose because combining it with the new drug substantially increases the risk of a serious adverse effect. The patient asks how the new drug helps her heart and why it is combined with an angiotensin receptor blocker rather than given alone. A medical student also asks why a laboratory marker commonly used to monitor heart failure will be harder to interpret after the change, while a related marker will not. Temperature is 36.7 C, pulse 72/min, and blood pressure 118/72 mm Hg. She has bibasilar crackles and trace ankle edema. Laboratory studies are shown.',
 labs:[['Ejection fraction','28% (55-70)'],['NT-proBNP','2,840 pg/mL (<125)'],['BNP','620 pg/mL (<100)'],['Potassium','4.6 mEq/L (3.5-5.0)'],['Sodium','136 mEq/L (136-145)'],['Creatinine','1.2 mg/dL (0.6-1.1)'],['eGFR','48 mL/min/1.73 m2'],['Blood pressure','118/72 mm Hg'],['NYHA class','III'],['History of angioedema','None']],
 ask:'The enzyme inhibited by the new component is responsible for which effect?',
 c:[
  ['Synthesis of aldosterone in the adrenal cortex', 'Aldosterone synthase is not the target; spironolactone blocks its receptor.'],
  ['Opening of the funny current in the sinoatrial node', 'Ivabradine blocks the If current.'],
  ['Breakdown of natriuretic peptides; inhibiting neprilysin raises BNP and ANP, promoting natriuresis and vasodilation', 'Correct. Sacubitril inhibits neprilysin, which degrades ANP, BNP, bradykinin, and angiotensin II. Higher natriuretic peptides cause natriuresis, vasodilation, and reduced fibrosis. It is combined with valsartan because neprilysin inhibition alone also raises angiotensin II. A 36-hour washout from ACE inhibitors is required because combined bradykinin accumulation causes angioedema. BNP rises (it is a substrate), so NT-proBNP is preferred for monitoring.'],
  ['Conversion of angiotensin I to angiotensin II', 'This is ACE, inhibited by lisinopril.'],
  ['Release of renin from juxtaglomerular cells', 'Aliskiren inhibits renin; beta blockers reduce its release.'],
  ['Degradation of cAMP in cardiac myocytes', 'This is phosphodiesterase 3, inhibited by milrinone.'],
  ['Reabsorption of glucose in the proximal tubule', 'SGLT2 inhibitors act here and are also beneficial in heart failure.']
 ], a:2,
 k:'Sacubitril-valsartan (ARNI): neprilysin inhibition raises ANP/BNP/bradykinin (natriuresis, vasodilation); combined with ARB because angiotensin II also rises; 36-hour ACE inhibitor washout (angioedema); monitor NT-proBNP, not BNP.'
},
{
 id:'cv205', s:'Cardiovascular', d:'Microbiology',
 q:'A 47-year-old man is brought to the emergency department because of high fever, chills, and worsening shortness of breath for 3 days. Ten days ago, he was diagnosed with a right lower lobe pneumonia with a moderate parapneumonic effusion, and he was discharged on oral antibiotics, which he stopped after 2 days because of nausea. He has a history of alcohol use disorder. Temperature is 39.6 C, pulse 132/min, respirations 28/min, and blood pressure 86/58 mm Hg, falling by 18 mm Hg during inspiration. Jugular veins are distended, and heart sounds are distant. There is a friction rub. Echocardiography shows a large pericardial effusion with fibrinous strands and right ventricular diastolic collapse. Emergency pericardiocentesis removes 450 mL of thick, cloudy fluid, and his blood pressure improves. Gram stain of the fluid shows many neutrophils and gram-positive diplococci. He is started on intravenous antibiotics, and a surgical drain is placed because the fluid reaccumulates. The cardiologist explains that this infection most often arises by contiguous spread from an adjacent focus and that, without adequate drainage, it frequently leads to a late complication. Laboratory studies are shown.',
 labs:[['Pericardial fluid leukocytes','42,000/mm3, 95% neutrophils'],['Pericardial fluid glucose','12 mg/dL (serum 110)'],['Pericardial fluid LDH','2,400 U/L'],['Pericardial fluid Gram stain','Gram-positive diplococci'],['Pericardial fluid culture','Streptococcus pneumoniae'],['Blood cultures','Streptococcus pneumoniae'],['Leukocytes','24,600/mm3 (4,500-11,000)'],['Lactate','4.2 mmol/L (0.5-2.2)'],['Creatinine','1.8 mg/dL (0.7-1.3)'],['Chest CT','Right lower lobe consolidation, loculated empyema']],
 ask:'Which of the following best describes this condition?',
 c:[
  ['Rheumatic pancarditis', 'Rheumatic fever follows streptococcal pharyngitis and affects valves.'],
  ['Dressler syndrome after myocardial infarction', 'This autoimmune pericarditis follows MI and is sterile.'],
  ['Malignant pericardial effusion from lung cancer', 'Malignant effusions are bloody with malignant cells, not neutrophils and bacteria.'],
  ['Viral pericarditis, treated with NSAIDs and colchicine', 'Viral pericarditis causes a small serous effusion without purulent fluid or bacteremia.'],
  ['Tuberculous pericarditis with lymphocytic exudate', 'TB pericarditis is subacute with lymphocytes and high adenosine deaminase.'],
  ['Uremic pericarditis from kidney failure', 'Uremic pericarditis occurs with very high BUN and is sterile.'],
  ['Purulent bacterial pericarditis from contiguous spread of a pneumonia and empyema, requiring drainage plus antibiotics because constriction often follows', 'Correct. Purulent pericarditis is usually caused by Staphylococcus aureus, Streptococcus pneumoniae, or other streptococci, spreading from pneumonia/empyema, endocarditis, surgery, or bacteremia. Features: high fever, tamponade, purulent fluid with low glucose and high neutrophils. Treatment requires drainage (pericardiocentesis or pericardiotomy) and IV antibiotics; it is often fatal untreated, and constrictive pericarditis is a common late complication.']
 ], a:6,
 k:'Purulent pericarditis: S. aureus, pneumococcus; contiguous spread from pneumonia/empyema or bacteremia; neutrophilic low-glucose fluid, tamponade; drainage + IV antibiotics; constriction often follows.'
},
{
 id:'cv206', s:'Cardiovascular', d:'Genetics',
 q:'A 19-year-old man with a progressive gait disorder that began at age 10 is evaluated by a cardiologist because of palpitations and exertional chest discomfort. He now uses a wheelchair for long distances, has slurred speech, and has had progressive scoliosis requiring spinal fusion. He was diagnosed with diabetes mellitus last year. His parents are healthy, and his younger sister has a similar but milder gait disorder. Temperature is 36.8 C, pulse 104/min and irregular, and blood pressure 112/68 mm Hg. He has dysarthria, limb ataxia, absent ankle and knee reflexes with extensor plantar responses, loss of vibration and position sense in the legs, and pes cavus. ECG shows atrial fibrillation with widespread T-wave inversions. Echocardiography shows concentric left ventricular hypertrophy with a wall thickness of 15 mm and normal ejection fraction. Cardiac MRI shows patchy fibrosis. Genetic testing reveals expansion of a GAA trinucleotide repeat in the first intron of a gene on both alleles. The neurologist explains that the protein encoded by this gene is located in mitochondria. The cardiologist explains to the family which manifestation of this disease is the most common cause of death. Laboratory studies are shown.',
 labs:[['Gene','FXN, biallelic GAA expansion'],['Repeat size (smaller allele)','820 repeats (normal <33)'],['Frataxin level','Markedly reduced'],['ECG','Atrial fibrillation, diffuse T-wave inversion'],['LV wall thickness','15 mm (6-10)'],['Ejection fraction','58%'],['Troponin I','0.08 ng/mL (<0.04)'],['Hemoglobin A1c','7.6%'],['Nerve conduction','Absent sensory potentials'],['Cardiac MRI','Patchy myocardial fibrosis']],
 ask:'Which of the following best describes the cardiac disease and its importance in this condition?',
 c:[
  ['Restrictive cardiomyopathy from amyloid deposition', 'Amyloid causes restriction with low voltage, not this genetic ataxia.'],
  ['Conduction block from CTG repeat expansion', 'Conduction disease from CTG expansion occurs in myotonic dystrophy, an autosomal dominant disease.'],
  ['Hypertrophic cardiomyopathy from sarcomere protein mutation, unrelated to the ataxia', 'The cardiomyopathy is part of Friedreich ataxia, not a separate sarcomere disease.'],
  ['Hypertrophic cardiomyopathy from mitochondrial iron accumulation and oxidative injury, which can progress to systolic failure and arrhythmias and is the leading cause of death', 'Correct. Friedreich ataxia is autosomal recessive (GAA repeat in FXN intron 1, reduced transcription of frataxin, a mitochondrial iron-sulfur cluster protein). Loss causes mitochondrial iron accumulation and oxidative damage in neurons, myocardium, and beta cells: ataxia, areflexia, posterior column loss, pes cavus, scoliosis, diabetes, and hypertrophic cardiomyopathy. Cardiomyopathy (arrhythmias, heart failure) is the most common cause of death.'],
  ['Dilated cardiomyopathy from absent dystrophin', 'Dystrophin loss causes Duchenne cardiomyopathy, an X-linked disease.'],
  ['Cardiac involvement is rare and does not affect survival', 'Cardiac disease is common and the main cause of death.'],
  ['Arrhythmogenic right ventricular cardiomyopathy from desmosome mutation', 'ARVC involves fibrofatty RV replacement and desmosomal genes.']
 ], a:3,
 k:'Friedreich ataxia: AR GAA repeat in FXN (frataxin, mitochondrial iron); ataxia, areflexia, posterior column loss, pes cavus, scoliosis, diabetes, hypertrophic cardiomyopathy (leading cause of death).'
},
{
 id:'cv207', s:'Cardiovascular', d:'Biochemistry',
 q:'A cardiac metabolism laboratory studies isolated perfused rat hearts with radiolabeled substrates to determine which fuels the heart oxidizes under different conditions. In the fasting state, with normal oxygen delivery, about 60% to 80% of the ATP produced by the heart comes from oxidation of one class of substrate, with the remainder from glucose, lactate, and ketones. When insulin and glucose are increased, glucose oxidation rises. When coronary flow is reduced to simulate ischemia, oxidation of the dominant fuel falls sharply, anaerobic glycolysis increases, and lactate is released. A drug that partially inhibits the final enzyme of the major oxidative pathway for the dominant fuel shifts metabolism toward glucose, which produces more ATP per molecule of oxygen consumed, and reduces angina in patients. In hearts from mice lacking a transport enzyme on the outer mitochondrial membrane, the dominant fuel cannot enter mitochondria, and the hearts become hypertrophied with lipid droplets in myocytes. The students are asked to identify the dominant fuel and the transport step. Each condition is studied in six hearts. Results are summarized.',
 labs:[['ATP from fatty acids (fasting)','60-80%'],['ATP from glucose (fasting)','About 15%'],['ATP from lactate and ketones','Remainder'],['Effect of ischemia','Fatty acid oxidation falls, lactate released'],['Effect of insulin and glucose','Glucose oxidation increases'],['Drug effect','Inhibits beta-oxidation thiolase; shifts to glucose'],['ATP per O2, glucose vs fatty acid','Glucose higher (about 10% more)'],['Knockout mouse enzyme','Carnitine palmitoyltransferase I'],['Knockout phenotype','Hypertrophy, lipid droplets'],['Hearts per condition','6']],
 ask:'Which of the following best describes myocardial fuel use in the fasting, well-oxygenated heart?',
 c:[
  ['Long-chain fatty acids are the main fuel, entering mitochondria via the carnitine shuttle for beta-oxidation', 'Correct. The adult heart derives most ATP from fatty acid beta-oxidation; long-chain acyl-CoA enters mitochondria via carnitine palmitoyltransferase I (outer membrane; inhibited by malonyl-CoA), carnitine-acylcarnitine translocase, and CPT II. Glucose yields more ATP per oxygen, so in ischemia shifting toward glucose (trimetazidine, ranolazine partly) is advantageous. Defects in carnitine transport cause cardiomyopathy with lipid accumulation.'],
  ['Medium-chain fatty acids are the main fuel, requiring carnitine', 'Medium-chain fatty acids enter mitochondria without carnitine and are minor dietary components.'],
  ['Ketone bodies are the main fuel under all conditions', 'Ketones contribute more in prolonged fasting or heart failure but are not dominant normally.'],
  ['Glycogen stores supply most of the energy in the fasting heart', 'Cardiac glycogen is a small reserve used during acute stress.'],
  ['Amino acids are the main fuel, entering via transamination', 'Amino acids are a minor fuel for the heart.'],
  ['Glucose is the main fuel, entering mitochondria via the pyruvate carrier', 'Glucose provides a minority of ATP in the fasting heart.'],
  ['Lactate is the main fuel, produced locally by anaerobic glycolysis', 'Lactate is taken up from blood and oxidized, but it is not the main fuel; ischemic hearts release lactate.']
 ], a:0,
 k:'Heart: fatty acids supply 60-80% of ATP (carnitine shuttle via CPT I, inhibited by malonyl-CoA); glucose more O2-efficient, favored in ischemia; carnitine defects cause cardiomyopathy.'
},
{
 id:'cv208', s:'Cardiovascular', d:'Anatomy',
 q:'A 64-year-old man undergoes coronary artery bypass grafting through a median sternotomy for three-vessel coronary artery disease. He has diabetes and hypertension. After opening the pericardium, the cardiothoracic surgeon prepares to establish cardiopulmonary bypass and must place a clamp across the ascending aorta to isolate the heart from the circulation while protecting the pulmonary trunk. The surgeon asks the medical student assisting the operation to pass a finger through a passage in the pericardial cavity that lies directly behind the ascending aorta and pulmonary trunk and in front of the superior vena cava and left atrium. Placing a finger or tape through this space allows the surgeon to encircle both great arteries and then separate them before clamping. Later in the operation, the surgeon lifts the apex of the heart upward to inspect the posterior surface and finds a blind-ended recess behind the left atrium, bounded by the reflections of pericardium around the pulmonary veins and the inferior vena cava. The student is asked to identify the passage used to encircle the great arteries. Intraoperative findings are summarized below.',
 labs:[['Procedure','Coronary artery bypass grafting'],['Approach','Median sternotomy'],['Passage location','Behind ascending aorta and pulmonary trunk'],['Passage anterior boundary','Ascending aorta and pulmonary trunk'],['Passage posterior boundary','Superior vena cava and left atrium'],['Recess behind left atrium','Blind-ended'],['Recess boundaries','Pericardial reflections around pulmonary veins and IVC'],['Ejection fraction','50%'],['Grafts placed','3'],['Bypass time','92 minutes']],
 ask:'Which space did the student pass a finger through?',
 c:[
  ['The costomediastinal recess', 'This is a pleural recess, not pericardial.'],
  ['The oblique pericardial sinus', 'The oblique sinus is the blind recess behind the left atrium, which cannot be passed through.'],
  ['The ductus arteriosus', 'The ductus closes after birth and becomes the ligamentum arteriosum.'],
  ['The foramen ovale', 'The foramen ovale is between the atria, not in the pericardial cavity.'],
  ['The coronary sinus', 'The coronary sinus is a venous channel in the posterior atrioventricular groove.'],
  ['The transverse pericardial sinus', 'Correct. The transverse pericardial sinus lies between the arterial reflection (ascending aorta and pulmonary trunk) anteriorly and the venous reflection (SVC, left atrium, pulmonary veins) posteriorly. Surgeons pass a finger or ligature through it to encircle the great arteries for clamping or cannulation. The oblique pericardial sinus is a blind-ended recess behind the left atrium, bounded by the pulmonary veins and IVC reflections.'],
  ['The superior mediastinum above the arch', 'The superior mediastinum lies outside the pericardium.']
 ], a:5,
 k:'Transverse pericardial sinus: behind ascending aorta and pulmonary trunk, in front of SVC/left atrium; used to clamp great arteries in cardiac surgery. Oblique sinus: blind recess behind left atrium (pulmonary veins and IVC).'
},
{
 id:'cv209', s:'Cardiovascular', d:'Histology',
 q:'A 61-year-old man dies suddenly at home. He had hypertension, type 2 diabetes, and hyperlipidemia, and smoked a pack of cigarettes daily. He had chest pain that began 1 hour before he collapsed. At autopsy, the left anterior descending coronary artery contains an occlusive thrombus overlying an atherosclerotic plaque. Microscopy of the plaque shows a large central core of necrotic debris containing cholesterol clefts, foamy cells, and calcium, covered by a thin layer of connective tissue that is torn. The thin layer contains few smooth muscle cells and many macrophages and T lymphocytes at its shoulder region. In contrast, a plaque in the right coronary artery is narrower in lumen but has a thick, collagen-rich covering with many smooth muscle cells and a small lipid core. The pathologist explains to students which plaque was more vulnerable to rupture and why, and how inflammatory cells weaken the connective tissue covering of plaques. The pathologist also explains the origin of the foamy cells in the core and the role of a lipoprotein that becomes modified in the intima. The students are asked to identify the features of the vulnerable plaque. Findings are summarized.',
 labs:[['LAD plaque fibrous cap','Thin, ruptured'],['LAD plaque lipid core','Large, necrotic'],['LAD cap shoulder','Macrophages, T cells'],['LAD cap smooth muscle cells','Few'],['RCA plaque fibrous cap','Thick, collagen-rich'],['RCA plaque lipid core','Small'],['RCA luminal narrowing','80%'],['LAD luminal narrowing before rupture','About 50%'],['Foam cells','Macrophages with oxidized LDL'],['Thrombus','Occlusive, on LAD plaque']],
 ask:'Which feature best explains why the LAD plaque ruptured?',
 c:[
  ['A thick collagen-rich cap with many smooth muscle cells', 'This describes the stable RCA plaque.'],
  ['A small lipid core with abundant elastin', 'Small lipid cores are associated with stable plaques.'],
  ['Extensive calcification making the plaque rigid', 'Dense calcification is associated with stable plaques; spotty calcium may add risk but is not the main factor.'],
  ['Endothelial overgrowth sealing the plaque', 'Endothelial coverage protects against thrombosis.'],
  ['A thin fibrous cap weakened by macrophage matrix metalloproteinases and T-cell interferon-gamma, over a large lipid core', 'Correct. Vulnerable plaques have large necrotic lipid cores, thin fibrous caps with few smooth muscle cells, and many inflammatory cells. Macrophages secrete matrix metalloproteinases that degrade collagen, and T cells release interferon-gamma that inhibits smooth muscle collagen synthesis. Rupture exposes thrombogenic core contents (tissue factor), causing thrombosis and acute coronary syndrome, often at plaques with only moderate stenosis. Foam cells are macrophages (and smooth muscle cells) that took up oxidized LDL via scavenger receptors.'],
  ['Neutrophil infiltration of the media', 'Neutrophils are not the main inflammatory cells in atherosclerotic plaques.'],
  ['The high degree of luminal narrowing', 'Highly stenotic plaques with thick caps (like the RCA) are more stable; many ruptures occur at moderate stenoses.']
 ], a:4,
 k:'Vulnerable plaque: large necrotic lipid core, thin fibrous cap, few SMCs, many macrophages (MMPs) and T cells (IFN-gamma); rupture exposes tissue factor causing thrombosis; foam cells take up oxidized LDL via scavenger receptors.'
},
{
 id:'rs148', s:'Respiratory', d:'Pathology',
 q:'A 66-year-old man is evaluated for progressive exertional dyspnea and cough with black sputum for 5 years. He worked underground in a bituminous coal mine in West Virginia for 32 years, mainly as a roof bolter and continuous miner operator, before retiring at 58. He has never smoked. He also has rheumatoid arthritis diagnosed 3 years ago, treated with methotrexate. Temperature is 36.8 C, pulse 88/min, respirations 22/min, and blood pressure 134/80 mm Hg. Oxygen saturation is 89% on room air. There are scattered crackles and wheezes. Chest radiograph shows numerous small rounded opacities predominantly in the upper lung zones, and several large, irregular masses in both upper lobes, up to 4 cm in diameter, with surrounding emphysema. A small number of peripheral nodules of 1 to 2 cm are also present. A biopsy of one of the large masses shows dense black pigment, collagen, and some necrosis. A separate peripheral nodule shows a necrotic center surrounded by palisading histiocytes and a rim of dust. The occupational pulmonologist explains that the disease is caused by inhaled particles engulfed by a specific cell, which releases fibrogenic cytokines. She has had no recent travel, fever, or sick contacts. Results are shown.',
 labs:[['FEV1','52% of predicted'],['FVC','64% of predicted'],['FEV1/FVC','0.62'],['DLCO','48% of predicted'],['Rheumatoid factor','Positive'],['Anti-CCP','Positive'],['Chest radiograph','Upper-zone small opacities, conglomerate masses'],['Large mass biopsy','Black pigment, collagen, necrosis'],['Peripheral nodule biopsy','Palisading histiocytes around necrosis with dust rim'],['Sputum AFB','Negative x3']],
 ask:'Which of the following best explains his findings?',
 c:[
  ['Pulmonary tuberculosis with cavitation', 'AFB smears are negative; the masses are fibrotic coal lesions.'],
  ['Asbestosis with pleural plaques and lower-lobe fibrosis', 'Asbestosis affects lower lobes and causes pleural plaques.'],
  ['Coal workers pneumoconiosis progressing to progressive massive fibrosis, plus rheumatoid pneumoconiotic nodules (Caplan syndrome)', 'Correct. Coal dust is phagocytosed by alveolar macrophages, which release cytokines (IL-1, TNF, TGF-beta) causing fibrosis. Simple CWP shows coal macules and small upper-zone nodules; complicated disease (progressive massive fibrosis) forms large conglomerate masses with emphysema. Caplan syndrome is rheumatoid arthritis with pneumoconiosis and multiple rheumatoid nodules in the lungs.'],
  ['Methotrexate pneumonitis', 'Methotrexate causes acute or subacute interstitial pneumonitis, not upper-lobe conglomerate masses.'],
  ['Berylliosis with granulomas', 'Beryllium exposure (aerospace, electronics) causes noncaseating granulomas.'],
  ['Sarcoidosis with noncaseating granulomas', 'Sarcoidosis has hilar adenopathy and granulomas, not coal pigment masses.'],
  ['Anthracosis without clinical significance', 'Anthracosis is harmless pigment seen in urban dwellers; this man has massive fibrosis and physiologic impairment.']
 ], a:2,
 k:'Coal workers pneumoconiosis: macrophages ingest coal dust, release fibrogenic cytokines; upper-lobe nodules, progressive massive fibrosis; Caplan syndrome = RA + pneumoconiosis with rheumatoid lung nodules.'
},
{
 id:'rs149', s:'Respiratory', d:'Pharmacology',
 q:'A 69-year-old man is evaluated for progressive dyspnea on exertion and a dry cough for 18 months. He is a retired accountant who smoked for 20 years and quit 25 years ago. He has no joint pains, rashes, muscle weakness, or exposure to birds, molds, or occupational dusts, and he takes no medications associated with lung toxicity. Temperature is 36.8 C, pulse 84/min, respirations 20/min, and blood pressure 128/76 mm Hg. Oxygen saturation is 93% at rest and falls to 85% after walking. There are fine bibasilar end-inspiratory crackles that sound like Velcro, and digital clubbing. High-resolution CT shows subpleural, basal-predominant reticulation with traction bronchiectasis and honeycombing, without ground-glass opacities. Serologies for connective tissue disease are negative. A multidisciplinary team diagnoses the most common idiopathic interstitial pneumonia. The pulmonologist explains that corticosteroids are not helpful and may be harmful, and recommends one of two oral drugs that slow the decline in lung function. One drug inhibits several receptor tyrosine kinases, including receptors for PDGF, FGF, and VEGF; the other reduces fibroblast proliferation and TGF-beta production by an incompletely understood mechanism and causes photosensitivity. Laboratory studies are shown.',
 labs:[['FVC','62% of predicted'],['FEV1/FVC','0.86'],['DLCO','44% of predicted'],['6-minute walk','310 m with desaturation to 85%'],['ANA','Negative'],['Rheumatoid factor','Negative'],['Anti-CCP','Negative'],['Myositis panel','Negative'],['Hypersensitivity pneumonitis panel','Negative'],['CT pattern','Usual interstitial pneumonia']],
 ask:'The first drug described acts by which mechanism?',
 c:[
  ['Inhibiting PDGF, FGF, and VEGF receptor tyrosine kinases, which reduces fibroblast proliferation and migration (nintedanib)', 'Correct. Idiopathic pulmonary fibrosis (UIP pattern: basal subpleural honeycombing, traction bronchiectasis) is driven by repeated epithelial injury and aberrant fibroblast activation. Nintedanib (intracellular tyrosine kinase inhibitor of PDGFR, FGFR, VEGFR; diarrhea, hepatotoxicity) and pirfenidone (antifibrotic, reduces TGF-beta; photosensitivity, GI upset) slow FVC decline. Steroids and immunosuppression are harmful in IPF. Lung transplant is the only cure.'],
  ['Inhibiting mTOR, blocking smooth muscle cell proliferation', 'Sirolimus is used for lymphangioleiomyomatosis.'],
  ['Inhibiting calcineurin, reducing T-cell activation', 'Immunosuppression is not effective in IPF and is harmful.'],
  ['Inhibiting phosphodiesterase 4, reducing inflammation', 'Roflumilast is used in COPD with chronic bronchitis.'],
  ['Blocking endothelin receptors, dilating pulmonary arteries', 'Bosentan treats pulmonary arterial hypertension.'],
  ['Inhibiting BCR-ABL tyrosine kinase', 'Imatinib targets BCR-ABL in CML.'],
  ['Blocking IL-5, reducing eosinophilic inflammation', 'Mepolizumab treats eosinophilic asthma.']
 ], a:0,
 k:'IPF (UIP: basal subpleural honeycombing): steroids harmful; nintedanib (PDGFR/FGFR/VEGFR TKI; diarrhea, LFTs) or pirfenidone (anti-TGF-beta; photosensitivity) slow FVC decline; transplant is curative.'
},
{
 id:'rs150', s:'Respiratory', d:'Microbiology',
 q:'A 21-year-old college student comes to the student health clinic because of a hoarse voice and sore throat for 10 days, followed by a persistent dry cough for 2 weeks. She has had low-grade fevers and headache. Several students in her dormitory have had similar illnesses this semester. She has no chest pain, sputum, or shortness of breath at rest. Temperature is 37.8 C, pulse 88/min, respirations 18/min, and blood pressure 112/70 mm Hg. Oxygen saturation is 97%. There are a few scattered crackles over the left lower lung field. Chest radiograph shows a patchy subsegmental infiltrate in the left lower lobe. A cold agglutinin test is negative. A nasopharyngeal swab multiplex PCR is positive for an organism that cannot be grown on artificial media. The physician explains that the organism exists in two forms: a small, infectious, metabolically inactive form that enters cells by endocytosis, and a larger, metabolically active intracellular form that replicates by binary fission within a membrane-bound inclusion. The organism is resistant to beta-lactams. The student is treated with an oral antibiotic and improves. Laboratory studies are shown.',
 labs:[['Leukocytes','8,400/mm3 (4,500-11,000)'],['Cold agglutinins','Negative'],['Nasopharyngeal PCR','Positive for the organism'],['Mycoplasma pneumoniae PCR','Negative'],['Influenza PCR','Negative'],['SARS-CoV-2 PCR','Negative'],['Sputum Gram stain','No sputum produced'],['Chest radiograph','Patchy left lower lobe infiltrate'],['CRP','2.4 mg/dL (<0.5)'],['Oxygen saturation','97%']],
 ask:'Which organism is the most likely cause?',
 c:[
  ['Coxiella burnetii, transmitted by aerosols from livestock', 'Q fever follows animal exposure and causes hepatitis and fever.'],
  ['Chlamydia pneumoniae (Chlamydophila), an obligate intracellular bacterium with elementary and reticulate bodies', 'Correct. C. pneumoniae causes atypical community-acquired pneumonia in young adults, often with prominent pharyngitis, laryngitis (hoarseness), and prolonged cough, spread by respiratory droplets. Chlamydiae are obligate intracellular (cannot make their own ATP) with an infectious elementary body and a replicating reticulate body; their cell wall lacks classic peptidoglycan (muramic acid), so beta-lactams fail. Treat with a macrolide or doxycycline.'],
  ['Chlamydia psittaci, transmitted from birds', 'Psittacosis requires bird exposure.'],
  ['Bordetella pertussis, causing paroxysmal cough', 'Pertussis causes paroxysms with whoop and lymphocytosis, not pneumonia with hoarseness.'],
  ['Streptococcus pneumoniae, an encapsulated diplococcus', 'Pneumococcus causes lobar pneumonia with high fever and productive cough; it grows readily.'],
  ['Mycoplasma pneumoniae, which lacks a cell wall', 'Mycoplasma also causes walking pneumonia, but PCR is negative; it grows on Eaton agar and has no elementary bodies.'],
  ['Legionella pneumophila, grown on charcoal yeast extract', 'Legionella causes severe pneumonia with hyponatremia and diarrhea in older patients.']
 ], a:1,
 k:'Chlamydia pneumoniae: atypical pneumonia in young adults with pharyngitis/hoarseness; obligate intracellular (elementary body infects, reticulate body replicates); no muramic acid, so beta-lactams fail; macrolide or doxycycline.'
},
{
 id:'rs151', s:'Respiratory', d:'Anatomy',
 q:'A 46-year-old woman comes to the clinic because of hoarseness and a weak, breathy voice since she had a total thyroidectomy for papillary thyroid cancer 3 weeks ago. She also chokes occasionally when drinking thin liquids. She has no difficulty breathing at rest. She takes levothyroxine. Her calcium levels were normal after surgery. Temperature is 36.8 C, pulse 72/min, and blood pressure 118/72 mm Hg. The voice is breathy, and she cannot sustain a vowel sound for long. Flexible laryngoscopy shows that the left vocal fold is fixed in a paramedian position and does not move toward the midline during phonation, leaving a gap between the folds; the right vocal fold moves normally. Sensation of the supraglottic larynx is intact, and the cricothyroid muscles contract normally, keeping her ability to raise pitch. The surgeon explains to the students which nerve was injured, its course, and which muscle is the only abductor of the vocal folds. The surgeon also explains why bilateral injury of this nerve would be an airway emergency. A voice therapist begins exercises, and injection augmentation of the fold is planned. He has no history of lung disease, and his last chest radiograph 3 years ago was normal. Findings are summarized.',
 labs:[['Left vocal fold','Fixed, paramedian'],['Right vocal fold','Normal motion'],['Glottic closure','Incomplete'],['Supraglottic sensation','Intact'],['Cricothyroid function','Normal (pitch elevation intact)'],['Calcium','9.2 mg/dL (8.5-10.2)'],['PTH','32 pg/mL (10-65)'],['TSH','0.8 uU/mL (on levothyroxine)'],['Maximum phonation time','6 seconds (>15)'],['Aspiration on swallow study','Thin liquids, intermittent']],
 ask:'Which nerve was most likely injured?',
 c:[
  ['The phrenic nerve, which supplies the diaphragm', 'Phrenic injury causes diaphragmatic paralysis.'],
  ['The glossopharyngeal nerve, which supplies stylopharyngeus', 'This affects the gag reflex sensory limb and pharyngeal elevation.'],
  ['The ansa cervicalis, which supplies the infrahyoid muscles', 'Ansa cervicalis injury does not affect the vocal folds.'],
  ['The left recurrent laryngeal nerve, which supplies all intrinsic laryngeal muscles except the cricothyroid, including the posterior cricoarytenoid', 'Correct. The recurrent laryngeal nerve (from the vagus; on the left it loops under the aortic arch, on the right under the subclavian artery) runs in the tracheoesophageal groove near the inferior thyroid artery, where it is at risk in thyroidectomy. It supplies all intrinsic laryngeal muscles except the cricothyroid, and below-fold sensation. The posterior cricoarytenoid is the only abductor; bilateral injury leaves folds near the midline, causing stridor and airway obstruction.'],
  ['The internal branch of the superior laryngeal nerve, which supplies supraglottic sensation', 'Her supraglottic sensation is intact.'],
  ['The external branch of the superior laryngeal nerve, which supplies the cricothyroid', 'Injury causes loss of pitch elevation; her cricothyroid works normally.'],
  ['The hypoglossal nerve, which supplies the tongue muscles', 'This would cause tongue deviation, not vocal fold paralysis.']
 ], a:3,
 k:'Recurrent laryngeal nerve: all intrinsic laryngeal muscles except cricothyroid (superior laryngeal external branch) and subglottic sensation; posterior cricoarytenoid is the only abductor; thyroidectomy risk near inferior thyroid artery; left loops under aortic arch.'
},
{
 id:'rs152', s:'Respiratory', d:'Histology',
 q:'A 31-year-old man who emigrated from the Philippines 4 years ago is evaluated for cough, night sweats, and a weight loss of 6 kg over 3 months. He works in a restaurant kitchen. Temperature is 38.1 C, pulse 96/min, respirations 20/min, and blood pressure 118/72 mm Hg. There are crackles over the right upper lung. Chest radiograph shows a cavity in the apical segment of the right upper lobe with surrounding infiltrate. Sputum acid-fast smears are positive, and nucleic acid amplification confirms the organism. Because of an atypical radiographic appearance, a bronchoscopic biopsy had been performed before the sputum results, and the pathologist reviews it with students. The lesion shows a central area of amorphous, pink, cheese-like necrosis surrounded by large cells with abundant pale cytoplasm and elongated nuclei resembling epithelial cells, multinucleated giant cells with nuclei arranged in a horseshoe at the periphery, and an outer rim of lymphocytes and fibroblasts. The pathologist explains how this structure forms through interaction between two immune cell types and a cytokine produced by one of them. The students are asked which cytokine is most critical for maintaining the structure. HIV testing is negative. He has no fever or recent weight loss. Results are shown.',
 labs:[['Sputum AFB smear','Positive (3+)'],['Sputum NAAT','Mycobacterium tuberculosis detected'],['Rifampin resistance (rpoB)','Not detected'],['HIV test','Negative'],['Biopsy center','Caseous necrosis'],['Epithelioid cells','Present'],['Giant cells','Langhans type'],['Outer rim','Lymphocytes, fibroblasts'],['Leukocytes','9,200/mm3 (4,500-11,000)'],['ESR','68 mm/h (0-15)']],
 ask:'Which of the following best describes the formation and maintenance of this lesion?',
 c:[
  ['IgE-mediated mast cell degranulation recruits eosinophils', 'Type I responses are involved in helminth and allergic disease.'],
  ['Neutrophils form an abscess with liquefactive necrosis', 'Neutrophilic abscesses occur in bacterial infections such as S. aureus.'],
  ['IL-10 from regulatory T cells activates macrophages', 'IL-10 suppresses macrophage activation.'],
  ['B cells produce antibodies that wall off the organism', 'Antibodies have a minor role in containing TB.'],
  ['Th2 cells release IL-4 and IL-13 to form granulomas', 'Th2 granulomas occur in schistosomiasis; TB granulomas are Th1-driven.'],
  ['Complement membrane attack complexes kill the bacilli', 'Mycobacteria resist complement lysis.'],
  ['Th1 CD4 T cells release interferon-gamma to activate macrophages into epithelioid cells and giant cells, while TNF-alpha from macrophages maintains the granuloma', 'Correct. Caseating granulomas in TB: macrophages present mycobacterial antigens with IL-12, driving Th1 differentiation; Th1 cells secrete IFN-gamma, activating macrophages (epithelioid cells, Langhans giant cells) to contain bacilli. TNF-alpha is essential for granuloma formation and maintenance; TNF inhibitors (infliximab, adalimumab) can reactivate latent TB, so screening is required before use. Caseous necrosis is a combination of coagulative and liquefactive features.']
 ], a:6,
 k:'TB granuloma: IL-12 drives Th1, IFN-gamma activates macrophages (epithelioid cells, Langhans giant cells), TNF-alpha maintains granuloma (anti-TNF reactivates latent TB); caseous necrosis.'
},
{
 id:'rs153', s:'Respiratory', d:'Physiology',
 q:'A 58-year-old man with severe pneumonia develops worsening hypoxemia and bilateral infiltrates and is intubated in the intensive care unit for acute respiratory distress syndrome. He is ventilated with a tidal volume of 6 mL/kg of predicted body weight. On an inspired oxygen fraction of 1.0 and zero end-expiratory pressure, his PaO2 is 64 mm Hg. The team increases the positive end-expiratory pressure (PEEP) in steps from 5 to 15 cm H2O. With each increase, his PaO2 improves. At a PEEP of 15 cm H2O, his blood pressure falls from 118/72 to 88/54 mm Hg, his heart rate rises, and his urine output decreases; a fluid bolus partly restores his blood pressure. The intensivist explains to students how PEEP improves oxygenation and why it caused hypotension. A CT scan performed in a research protocol shows dependent lung regions that are collapsed at zero PEEP and become aerated at higher PEEP. The team also monitors for a complication caused by alveolar overdistension. The students are asked to explain the mechanism of improved oxygenation. Results are shown.',
 labs:[['PEEP 0: PaO2 (FiO2 1.0)','64 mm Hg'],['PEEP 10: PaO2 (FiO2 1.0)','148 mm Hg'],['PEEP 15: PaO2 (FiO2 1.0)','212 mm Hg'],['PEEP 15: blood pressure','88/54 mm Hg'],['PEEP 15: cardiac output','Decreased 22%'],['Shunt fraction (PEEP 0)','38%'],['Shunt fraction (PEEP 15)','16%'],['Plateau pressure (PEEP 15)','28 cm H2O (<30)'],['CT dependent regions','Collapsed at PEEP 0, aerated at PEEP 15'],['Tidal volume','6 mL/kg predicted body weight']],
 ask:'Which of the following best explains the effects of PEEP?',
 c:[
  ['PEEP increases minute ventilation and lowers PaCO2', 'PEEP mainly affects oxygenation; ventilation depends on tidal volume and rate.'],
  ['PEEP recruits collapsed alveoli and keeps them open at end-expiration, reducing shunt; it also raises intrathoracic pressure, reducing venous return and cardiac output', 'Correct. In ARDS, flooded and collapsed alveoli cause intrapulmonary shunt (refractory to oxygen). PEEP recruits alveoli, increases functional residual capacity, and prevents cyclic collapse (atelectrauma), improving oxygenation. Higher intrathoracic pressure reduces venous return (preload), lowering cardiac output and blood pressure, especially when hypovolemic. Excess PEEP risks overdistension (barotrauma, pneumothorax) and increases dead space.'],
  ['PEEP increases cardiac contractility, raising oxygen delivery', 'PEEP does not increase contractility and lowered cardiac output here.'],
  ['PEEP reduces surfactant production', 'PEEP does not reduce surfactant; it helps keep alveoli open.'],
  ['PEEP dilates pulmonary arteries, increasing perfusion of ventilated alveoli', 'PEEP can increase pulmonary vascular resistance, not dilate vessels.'],
  ['PEEP increases the inspired oxygen concentration delivered to alveoli', 'FiO2 is unchanged; PEEP improves oxygenation by recruitment.'],
  ['PEEP increases afterload on the left ventricle, causing hypotension', 'PEEP actually reduces LV afterload; hypotension results from reduced preload.']
 ], a:1,
 k:'PEEP: recruits collapsed alveoli, raises FRC, reduces shunt and atelectrauma; raises intrathoracic pressure, lowering venous return and cardiac output (hypotension); excess causes barotrauma and dead space.'
},
{
 id:'rs154', s:'Respiratory', d:'Pathology',
 q:'A 71-year-old man comes to the clinic because of dull, aching right chest pain, progressive dyspnea, and a weight loss of 7 kg over 4 months. He worked for 25 years as a boiler maker in a naval shipyard, starting in the 1960s. He never smoked. Temperature is 37.2 C, pulse 92/min, respirations 22/min, and blood pressure 128/78 mm Hg. There is dullness to percussion and absent breath sounds over the lower two thirds of the right hemithorax. Chest CT shows a large right pleural effusion and a nodular, rind-like thickening that encases the entire right lung, extends into the fissures, and invades the chest wall at one point. Calcified pleural plaques are present on the left diaphragm. Thoracentesis shows an exudative, blood-tinged effusion, and cytology is inconclusive. A thoracoscopic biopsy shows malignant cells forming tubules and papillae as well as sheets of spindle cells. Immunohistochemistry is positive for calretinin, WT1, and cytokeratin 5/6, and negative for CEA, TTF-1, and claudin-4. Electron microscopy shows long, slender, branching surface microvilli. The pathologist explains how this tumor differs from an adenocarcinoma spreading to the pleura. Results are shown.',
 labs:[['Pleural fluid','Exudative, blood-tinged'],['Pleural fluid cytology','Inconclusive'],['Calretinin','Positive'],['WT1','Positive'],['Cytokeratin 5/6','Positive'],['CEA','Negative'],['TTF-1','Negative'],['Electron microscopy','Long slender microvilli'],['Histologic pattern','Biphasic (epithelioid and sarcomatoid)'],['Contralateral pleura','Calcified plaques']],
 ask:'Which of the following is the most likely diagnosis?',
 c:[
  ['Squamous cell carcinoma of the lung', 'Squamous cell carcinoma forms central masses with keratin pearls and is linked to smoking.'],
  ['Primary effusion lymphoma', 'This occurs in HIV with HHV-8, without a solid pleural mass.'],
  ['Malignant pleural mesothelioma', 'Correct. Mesothelioma is strongly associated with asbestos (long latency, 30-40 years, no smoking requirement). It grows as a pleural rind encasing the lung, with hemorrhagic exudative effusion. Histology may be epithelioid, sarcomatoid, or biphasic. Markers: calretinin, WT1, cytokeratin 5/6, D2-40 positive; CEA, TTF-1, claudin-4 negative; long slender microvilli on EM (adenocarcinoma has short microvilli). BAP1 loss is common. Prognosis is poor.'],
  ['Metastatic lung adenocarcinoma to the pleura', 'Adenocarcinoma is TTF-1, CEA, and claudin-4 positive with short microvilli.'],
  ['Benign asbestos pleural effusion', 'Benign effusions lack malignant cells and invasive pleural masses.'],
  ['Pleural tuberculosis', 'TB effusions are lymphocytic with high adenosine deaminase; there is no malignant tumor.'],
  ['Solitary fibrous tumor of the pleura', 'This is a localized, often benign tumor (STAT6 positive), not a diffuse rind.']
 ], a:2,
 k:'Mesothelioma: asbestos (long latency, not smoking-related), pleural rind, hemorrhagic effusion; calretinin, WT1, CK5/6 positive, CEA/TTF-1 negative; long slender microvilli; poor prognosis.'
},
{
 id:'rs155', s:'Respiratory', d:'Pharmacology',
 q:'A 17-year-old boy is brought to the emergency department by friends because he is agitated, confused, and hallucinating after drinking several bottles of an over-the-counter cough syrup at a party to get high. He has no medical history and takes no medications except an antidepressant started 2 months ago for depression. Temperature is 38.9 C, pulse 128/min, respirations 22/min, and blood pressure 158/96 mm Hg. He is diaphoretic, has dilated pupils, rapid horizontal and vertical nystagmus, tremor, and clonus that is more prominent in the legs, with hyperreflexia. He is ataxic. The toxicologist explains to the students that the cough suppressant in the syrup is a dextrorotatory opioid derivative that does not act mainly at mu receptors at therapeutic doses; it acts centrally on the medullary cough center and at high doses antagonizes a glutamate receptor subtype, producing dissociative effects similar to ketamine and phencyclidine. In combination with his antidepressant, the drug also contributed to a dangerous syndrome. He is treated with benzodiazepines, cooling, and supportive care. Laboratory studies are shown.',
 labs:[['Temperature','38.9 C'],['Creatine kinase','1,450 U/L (40-200)'],['Sodium','140 mEq/L (136-145)'],['Glucose','118 mg/dL (70-100)'],['Acetaminophen level','<10 mcg/mL'],['Salicylate level','Undetectable'],['Urine drug screen','Positive for phencyclidine (false positive)'],['Antidepressant','Fluoxetine'],['Clonus','Present, lower limbs'],['Nystagmus','Horizontal and vertical']],
 ask:'Which of the following best describes the mechanism of the cough suppressant and the syndrome produced?',
 c:[
  ['A GABA-A agonist causing sedative withdrawal', 'This picture is toxicity, not withdrawal.'],
  ['A mu-opioid agonist causing respiratory depression and miosis', 'Dextromethorphan has minimal mu activity; he has mydriasis and agitation.'],
  ['An antimuscarinic agent causing anticholinergic toxicity', 'Anticholinergic toxicity causes dry skin and absent bowel sounds, not diaphoresis and clonus.'],
  ['A dopamine antagonist causing neuroleptic malignant syndrome', 'NMS causes rigidity with bradyreflexia and develops over days.'],
  ['A histamine H1 antagonist causing seizures', 'Some cough syrups contain antihistamines, but the described drug acts on NMDA receptors.'],
  ['An NMDA receptor antagonist and serotonin reuptake inhibitor at high doses, producing dissociative effects and serotonin syndrome with SSRIs', 'Correct. Dextromethorphan is a centrally acting antitussive (sigma-1 agonist, weak serotonin reuptake inhibitor) with little mu-opioid activity; at high doses it antagonizes NMDA receptors (dissociation, nystagmus, hallucinations) and can cause a false-positive PCP screen. Combined with SSRIs or MAOIs, it can cause serotonin syndrome (hyperthermia, clonus, hyperreflexia, autonomic instability). Naloxone has limited effect.'],
  ['A sympathomimetic causing amphetamine toxicity', 'Sympathomimetics do not cause nystagmus and clonus typically.']
 ], a:5,
 k:'Dextromethorphan: central antitussive (sigma-1), weak SRI, high dose NMDA antagonist (dissociation, nystagmus, false-positive PCP); serotonin syndrome with SSRIs/MAOIs; treat with benzodiazepines and cooling.'
},
{
 id:'rn144', s:'Renal', d:'Histology',
 q:'A 38-year-old woman is evaluated for severe hypertension that has been difficult to control for 1 year, despite three medications. She has headaches but no palpitations, sweating, or weight gain. Her blood pressure is 186/112 mm Hg. She has no abdominal bruit. Laboratory studies show low potassium, metabolic alkalosis, and markedly elevated plasma renin activity with elevated aldosterone. Renal artery imaging is normal. CT shows a 2-cm solid mass in the cortex of the right kidney. Selective renal vein sampling shows high renin from the right kidney. The mass is removed by partial nephrectomy, and her blood pressure normalizes. Histology shows sheets of polygonal cells with eosinophilic cytoplasm containing rhomboid crystals on electron microscopy, arising from modified smooth muscle cells. The pathologist reviews the normal structure from which this tumor arises with the students: a specialized region where the distal tubule contacts its own glomerulus, made up of three cell types. One cell type senses the sodium chloride concentration in the tubular fluid, another secretes the hormone, and the third lies between the arterioles. The students are asked which cells sense tubular sodium chloride. Laboratory studies are shown.',
 labs:[['Blood pressure','186/112 mm Hg'],['Potassium','2.9 mEq/L (3.5-5.0)'],['Bicarbonate','31 mEq/L (22-28)'],['Plasma renin activity','24 ng/mL/h (0.5-3.5)'],['Aldosterone','58 ng/dL (4-31)'],['Renal artery Doppler','Normal'],['Right renal vein renin','Markedly elevated'],['Tumor cells','Modified smooth muscle, rhomboid renin crystals'],['Tumor immunostain','Renin positive'],['Blood pressure after resection','122/78 mm Hg']],
 ask:'Which cells of the juxtaglomerular apparatus sense tubular sodium chloride?',
 c:[
  ['Extraglomerular mesangial (lacis) cells', 'Lacis cells transmit signals but do not sense NaCl directly.'],
  ['Juxtaglomerular granular cells of the afferent arteriole', 'JG cells secrete renin and act as baroreceptors; they do not sense tubular NaCl.'],
  ['Intercalated cells of the collecting duct', 'Intercalated cells handle acid-base transport.'],
  ['Macula densa cells of the thick ascending limb at its junction with the distal tubule', 'Correct. The juxtaglomerular apparatus consists of macula densa cells (specialized tubular epithelial cells sensing NaCl delivery via NKCC2, signaling through adenosine and prostaglandins for tubuloglomerular feedback and renin release), juxtaglomerular (granular) cells (modified smooth muscle of the afferent arteriole that secrete renin and sense perfusion pressure, with beta-1 input), and extraglomerular mesangial (lacis) cells. A JG cell tumor (reninoma) causes secondary hyperaldosteronism.'],
  ['Principal cells of the collecting duct', 'Principal cells reabsorb sodium via ENaC under aldosterone.'],
  ['Proximal tubule cells with a brush border', 'Proximal cells reabsorb most filtered sodium but do not regulate renin.'],
  ['Podocytes of the visceral epithelium', 'Podocytes form the filtration slit diaphragm.']
 ], a:3,
 k:'JGA: macula densa (senses NaCl via NKCC2; tubuloglomerular feedback, renin signals), JG granular cells (afferent arteriole, renin, baroreceptor, beta-1), lacis cells; reninoma = JG cell tumor causing secondary hyperaldosteronism.'
},
{
 id:'rn146', s:'Renal', d:'Pathology',
 q:'A nephrology teaching conference compares four patients who each present with hematuria, red cell casts, hypertension, and a rising creatinine. Patient 1 is an 8-year-old boy with puffy eyes and cola-colored urine 3 weeks after impetigo, with low serum C3 and subepithelial humps on electron microscopy. Patient 2 is a 23-year-old man with hemoptysis and a rapidly rising creatinine, with linear IgG along the glomerular basement membrane. Patient 3 is a 30-year-old woman with a malar rash, arthritis, and low C3 and C4, with subendothelial "wire loop" deposits. Patient 4 is a 64-year-old man with sinusitis and lung nodules, with crescents and no immune deposits. The instructor asks the students to identify the features shared by all forms of the nephritic syndrome and contrasts them with the nephrotic syndrome. The instructor emphasizes that, in nephritic disease, inflammation damages the glomerular capillary wall, allowing red cells to leak into Bowman space, and that proteinuria is usually below a certain threshold. The students are also asked why these patients retain salt and water. The shared laboratory pattern is summarized below.',
 labs:[['Urine red cells','Dysmorphic, numerous'],['Red cell casts','Present'],['Proteinuria','Usually <3.5 g/day'],['Blood pressure','Elevated'],['Creatinine','Elevated'],['Urine output','Reduced (oliguria)'],['Edema','Periorbital, mild'],['Serum albumin','Normal or mildly low'],['Lipiduria','Absent'],['Fractional excretion of sodium','Low']],
 ask:'Which of the following best describes the shared features of these conditions?',
 c:[
  ['Heavy proteinuria above 3.5 g/day with hypoalbuminemia and hyperlipidemia', 'This defines nephrotic syndrome.'],
  ['Crystals in the urine with flank pain', 'This suggests nephrolithiasis.'],
  ['Isolated microscopic hematuria with normal blood pressure and creatinine', 'This can occur in thin basement membrane disease, not active nephritis.'],
  ['Glucosuria with normal blood glucose and phosphaturia', 'This indicates proximal tubule dysfunction (Fanconi syndrome).'],
  ['Glomerular inflammation causing hematuria with red cell casts, hypertension, oliguria, azotemia, and proteinuria usually below nephrotic range', 'Correct. Nephritic syndrome reflects inflammatory injury to glomerular capillaries: dysmorphic RBCs and red cell casts, reduced GFR (azotemia, oliguria), salt and water retention (hypertension, periorbital edema), and proteinuria usually under 3.5 g/day. Causes include poststreptococcal GN, IgA nephropathy, anti-GBM disease, lupus, and ANCA vasculitis. Nephrotic syndrome has heavy proteinuria, hypoalbuminemia, edema, hyperlipidemia, and lipiduria.'],
  ['White cell casts with eosinophiluria and fever', 'This suggests acute interstitial nephritis.'],
  ['Muddy brown granular casts after hypotension', 'These indicate acute tubular necrosis.']
 ], a:4,
 k:'Nephritic syndrome: hematuria with dysmorphic RBCs and red cell casts, hypertension, oliguria, azotemia, proteinuria <3.5 g/day; causes PSGN, IgA, anti-GBM, lupus, ANCA vasculitis. Nephrotic: >3.5 g/day, low albumin, edema, hyperlipidemia.'
},
{
 id:'rn147', s:'Renal', d:'Pharmacology',
 q:'A 56-year-old man with end-stage kidney disease from diabetic nephropathy has been on hemodialysis three times weekly for 2 years. He has itching and bone pain. He takes insulin, lisinopril, an erythropoiesis-stimulating agent, and calcium acetate with meals. His dietitian has counseled him to limit dairy, cola drinks, and processed foods. On his monthly laboratory studies, his phosphate remains high, and his calcium is now at the upper limit of normal. A recent abdominal radiograph shows calcification of his iliac arteries, and echocardiography shows calcification of the mitral annulus. The nephrologist decides to switch him from calcium acetate to a different phosphate binder that contains no calcium or metal and works by binding phosphate through ion exchange in the gut lumen; the drug also lowers LDL cholesterol by binding bile acids. The nephrologist explains why continuing the calcium-based binder could worsen his vascular calcification. The patient asks how phosphate retention leads to his high parathyroid hormone level. Laboratory studies are shown.',
 labs:[['Phosphate','7.4 mg/dL (3.0-4.5)'],['Calcium','10.2 mg/dL (8.5-10.2)'],['Calcium-phosphate product','75 mg2/dL2 (<55)'],['PTH','680 pg/mL (target 150-600 in dialysis)'],['Alkaline phosphatase','168 U/L (25-100)'],['25-hydroxyvitamin D','24 ng/mL (30-100)'],['Bicarbonate','20 mEq/L (22-28)'],['Albumin','3.8 g/dL (3.5-5.5)'],['LDL cholesterol','118 mg/dL'],['Vascular calcification','Iliac arteries, mitral annulus']],
 ask:'Which drug was most likely started?',
 c:[
  ['Calcitriol', 'Calcitriol increases gut absorption of calcium and phosphate, worsening hyperphosphatemia.'],
  ['Calcium carbonate', 'This is another calcium-based binder and would add calcium.'],
  ['Aluminum hydroxide', 'Aluminum causes encephalopathy, osteomalacia, and anemia with long-term use.'],
  ['Lanthanum carbonate', 'Lanthanum is a metal-based binder and does not lower LDL.'],
  ['Cinacalcet', 'Cinacalcet is a calcimimetic that lowers PTH, not a phosphate binder.'],
  ['Ferric citrate', 'Ferric citrate is an iron-based binder, not an ion-exchange polymer.'],
  ['Sevelamer', 'Correct. Phosphate binders: calcium-based (calcium acetate, carbonate; risk of hypercalcemia and vascular calcification), sevelamer (nonabsorbed polymer, calcium-free, lowers LDL, may cause GI upset), lanthanum (metal, can accumulate), iron-based binders (ferric citrate, sucroferric oxyhydroxide), and aluminum (toxic, avoided). Phosphate retention and reduced calcitriol lower ionized calcium and directly stimulate PTH; FGF23 rises, causing secondary hyperparathyroidism.']
 ], a:6,
 k:'Phosphate binders: calcium-based (hypercalcemia, vascular calcification), sevelamer (calcium/metal-free, lowers LDL), lanthanum, iron-based; avoid aluminum. CKD-MBD: high phosphate, low calcitriol, high FGF23, secondary hyperparathyroidism.'
},
{
 id:'rn148', s:'Renal', d:'Microbiology',
 q:'A 72-year-old woman with a long-term indwelling urinary catheter after a spinal cord injury is brought to the clinic because her catheter has been blocking repeatedly and her urine has become cloudy with a strong ammonia smell. She has had intermittent low-grade fevers and right flank discomfort. Temperature is 37.9 C, pulse 96/min, and blood pressure 122/76 mm Hg. There is mild right costovertebral angle tenderness. Urinalysis shows a urine pH of 8.5, many leukocytes, and coffin-lid-shaped crystals. Urine culture grows a gram-negative rod that swarms across the blood agar plate in waves and does not ferment lactose. CT shows a large branching stone filling the renal pelvis and several calyces of the right kidney. The urologist explains that the stone formed because of an enzyme produced by the organism and that the stone must be removed completely because bacteria live within it. The infectious disease consultant explains that antibiotics alone will not cure the infection. Previous episodes in this patient involved a different organism that was not an enzyme producer. Results are shown.',
 labs:[['Urine pH','8.5 (4.5-8.0)'],['Urine crystals','Coffin-lid shaped'],['Urine leukocytes','>50/hpf'],['Urine culture','Swarming gram-negative rod, non-lactose fermenter'],['Urease test','Positive'],['Leukocytes','12,400/mm3 (4,500-11,000)'],['Creatinine','1.2 mg/dL (0.6-1.1)'],['CT','Right staghorn calculus'],['Stone composition (later)','Magnesium ammonium phosphate'],['Blood cultures','No growth']],
 ask:'Which of the following best explains the stone formation?',
 c:[
  ['Bacterial urease splits urea into ammonia, alkalinizing the urine and precipitating magnesium ammonium phosphate (struvite)', 'Correct. Proteus mirabilis (swarming motility, non-lactose fermenter, urease positive) and other urease producers (Klebsiella, Staphylococcus saprophyticus) hydrolyze urea to ammonia and CO2, raising urine pH; ammonium combines with magnesium and phosphate to form struvite (coffin-lid crystals), producing staghorn calculi. Bacteria persist inside the stone, so complete removal plus antibiotics is needed.'],
  ['Hypercalciuria causing calcium oxalate stones', 'Calcium oxalate stones form in acidic to neutral urine with envelope-shaped crystals.'],
  ['Sulfonamide crystals from antibiotic use', 'Drug crystals are uncommon and not caused by bacteria.'],
  ['Defective cystine reabsorption', 'Cystinuria produces hexagonal crystals in acidic urine.'],
  ['Hyperoxaluria from fat malabsorption', 'Enteric hyperoxaluria causes calcium oxalate stones.'],
  ['Distal renal tubular acidosis causing calcium phosphate stones', 'Type 1 RTA causes calcium phosphate stones with alkaline urine but no infection.'],
  ['Acidic urine causing uric acid precipitation', 'Uric acid stones form in acidic urine and are radiolucent.']
 ], a:0,
 k:'Struvite (magnesium ammonium phosphate) stones: urease-producing bacteria (Proteus, Klebsiella, S. saprophyticus) alkalinize urine; coffin-lid crystals, staghorn calculi; remove stone completely plus antibiotics.'
},
{
 id:'rn149', s:'Renal', d:'Genetics',
 q:'A 41-year-old woman is evaluated after a CT scan performed for abdominal pain shows a 3.5-cm enhancing solid mass in the upper pole of the left kidney and several cysts in both kidneys and the pancreas. She had surgery at age 29 for a cerebellar tumor that caused headaches and unsteadiness, and she has had laser treatment for vascular lesions in both retinas. Her father died of kidney cancer at age 50. Temperature is 36.8 C, pulse 76/min, and blood pressure 128/80 mm Hg. Plasma metanephrines are normal. The kidney mass is removed by partial nephrectomy. On cut section, the tumor is golden yellow with areas of hemorrhage. Histology shows nests of cells with clear cytoplasm, rich in lipid and glycogen, separated by a delicate network of thin-walled blood vessels. Genetic testing confirms a germline mutation, and the tumor shows loss of the remaining normal allele on the short arm of chromosome 3. The pathologist explains to the students which normal kidney structure this tumor arises from. The oncologist mentions that a drug targeting a transcription factor downstream of the mutated protein is now available for tumors in patients with this syndrome. Results are shown.',
 labs:[['Kidney mass','3.5 cm, golden yellow'],['Histology','Clear cells with lipid and glycogen, delicate vasculature'],['Chromosome 3p','Loss of remaining allele in tumor'],['Germline gene','VHL'],['Plasma metanephrines','Normal'],['Hemoglobin','14.8 g/dL (12-16)'],['Calcium','9.6 mg/dL (8.5-10.2)'],['Creatinine','0.8 mg/dL (0.6-1.1)'],['Pancreatic cysts','Multiple'],['Prior tumors','Cerebellar hemangioblastoma, retinal angiomas']],
 ask:'This tumor arises from which cells?',
 c:[
  ['Medullary interstitial cells', 'These give rise to renomedullary interstitial cell tumors, which are benign.'],
  ['Juxtaglomerular cells', 'These give rise to reninomas.'],
  ['Urothelial cells of the renal pelvis', 'These give rise to urothelial carcinoma, often with hematuria and smoking history.'],
  ['Perivascular epithelioid cells', 'These form angiomyolipomas, associated with tuberous sclerosis.'],
  ['Epithelial cells of the proximal convoluted tubule', 'Correct. Clear cell renal cell carcinoma, the most common RCC type and the type in von Hippel-Lindau disease, arises from proximal tubule epithelium. Loss of both VHL alleles (3p) stabilizes HIF-2-alpha, increasing VEGF, PDGF, and EPO (rich vasculature, sometimes polycythemia). Belzutifan inhibits HIF-2-alpha. Papillary RCC also arises from proximal tubule; chromophobe RCC and oncocytoma arise from intercalated cells of the collecting duct.'],
  ['Intercalated cells of the collecting duct', 'These give rise to chromophobe carcinoma and oncocytoma.'],
  ['Metanephric blastema', 'Blastema gives rise to Wilms tumor in children.']
 ], a:4,
 k:'Clear cell RCC: from proximal tubule; VHL loss (chromosome 3p) stabilizes HIF (VEGF, EPO); belzutifan inhibits HIF-2-alpha; chromophobe/oncocytoma from intercalated cells; angiomyolipoma in tuberous sclerosis.'
},
{
 id:'rn150', s:'Renal', d:'Anatomy',
 q:'A 3-year-old girl is brought to the clinic after her third febrile urinary tract infection in 1 year. Each episode included fever of 39 C or higher, vomiting, and irritability, and urine cultures grew Escherichia coli. She is toilet trained and has no constipation. Her older brother had a similar history and was treated surgically. Temperature today is 36.9 C, pulse 104/min, and blood pressure 98/60 mm Hg. Examination is normal. Renal ultrasound shows mild dilation of the left renal pelvis. A voiding cystourethrogram is performed: contrast instilled into the bladder through a catheter flows backward into the left ureter and renal pelvis during voiding, with mild dilation of the ureter and blunting of the calyces. A DMSA renal scan shows a small area of reduced uptake at the upper pole of the left kidney. The pediatric urologist explains to the students that the problem results from an abnormally short course of the ureter through the bladder wall, which normally acts as a flap valve when the bladder contracts. The parents ask why the first-degree relatives of affected children are also screened and whether she will outgrow the condition. Results are shown.',
 labs:[['Urine cultures (3 episodes)','Escherichia coli'],['Ultrasound','Mild left pelvic dilation'],['Voiding cystourethrogram','Reflux into left ureter and pelvis, calyceal blunting'],['Reflux grade','III of V'],['DMSA scan','Left upper pole scar'],['Creatinine','0.3 mg/dL (0.2-0.4)'],['Blood pressure','98/60 mm Hg'],['Bladder function','Normal'],['Constipation','None'],['Sibling history','Brother treated surgically']],
 ask:'Which of the following best explains this condition?',
 c:[
  ['Horseshoe kidney trapped under the inferior mesenteric artery', 'Horseshoe kidney predisposes to obstruction and stones but is not seen here.'],
  ['Obstruction at the ureteropelvic junction', 'UPJ obstruction causes hydronephrosis without reflux on VCUG.'],
  ['A ureterocele obstructing the ureteric orifice', 'A ureterocele is a cystic dilation of the distal ureter.'],
  ['Posterior urethral valves causing bladder outlet obstruction', 'Valves occur in boys and cause secondary reflux with bladder thickening.'],
  ['Duplicated collecting system with ectopic ureter draining to the vagina', 'This causes continuous dribbling in girls.'],
  ['Neurogenic bladder from spina bifida', 'She has normal bladder function and no neurologic disease.'],
  ['A short intravesical (submucosal) ureteral tunnel from a laterally displaced ureteric orifice, so the ureterovesical junction does not close during voiding', 'Correct. Primary vesicoureteral reflux results from a short submucosal tunnel at the ureterovesical junction (ectopic lateral ureteric bud insertion), so bladder contraction does not compress the ureter. Reflux of infected urine causes pyelonephritis and renal scarring (reflux nephropathy, hypertension, CKD). It is familial (screen siblings) and lower grades often resolve with growth as the tunnel lengthens. VCUG diagnoses and grades it; DMSA detects scars.']
 ], a:6,
 k:'Primary VUR: short intravesical ureteral tunnel (lateral orifice) so UVJ flap valve fails; febrile UTIs, renal scarring (DMSA); diagnose with VCUG; familial; low grades resolve with growth.'
},
{
 id:'rn151', s:'Renal', d:'Histology',
 q:'A 6-year-old boy is evaluated for growth failure, bowed legs, excessive thirst, and frequent urination. He was born at term and grew normally until age 2. His parents are first cousins. Temperature is 36.8 C, pulse 96/min, and blood pressure 96/60 mm Hg. Height is below the 3rd percentile. There is widening of the wrists and bowing of the legs. Slit-lamp examination shows crystals in the corneas. Laboratory studies show low potassium, low phosphate, low bicarbonate with normal anion gap, and glucose in the urine despite normal blood glucose. Urine also contains amino acids and low-molecular-weight proteins. Measurement of a nonprotein amino acid inside his white blood cells is markedly elevated. The nephrologist explains to the students that the tubular segment affected normally reabsorbs most of the filtered glucose, amino acids, phosphate, bicarbonate, and water, and that its cells have a dense apical surface specialization and abundant mitochondria and endocytic vesicles that make them especially vulnerable to injury. The students are asked to describe the histology of the affected segment. A drug that depletes the accumulated substance is started. His younger sister is healthy, and his parents have no kidney disease. He drinks several liters of water each day and wakes at night to urinate. Laboratory studies are shown.',
 labs:[['Potassium','2.9 mEq/L (3.5-5.0)'],['Phosphate','2.1 mg/dL (4.0-5.6)'],['Bicarbonate','15 mEq/L (22-28)'],['Anion gap','10 mEq/L (8-12)'],['Blood glucose','88 mg/dL (70-100)'],['Urine glucose','2+'],['Urine amino acids','Generalized aminoaciduria'],['Leukocyte cystine','Markedly elevated'],['Corneal crystals','Present'],['Wrist radiograph','Rachitic changes']],
 ask:'Which feature best describes the cells of the affected tubular segment?',
 c:[
  ['Stratified squamous keratinized epithelium', 'This is skin, not kidney.'],
  ['Cuboidal cells with a tall microvillous brush border, abundant mitochondria, and basolateral infoldings', 'Correct. Proximal convoluted tubule cells have a brush border (microvilli, large surface for reabsorption), many mitochondria supplying Na+/K+-ATPase in basolateral infoldings, and endocytic apparatus for filtered proteins. Fanconi syndrome is generalized proximal dysfunction (glucosuria, aminoaciduria, phosphaturia, type 2 RTA, hypokalemia, rickets); in children, nephropathic cystinosis (lysosomal cystine accumulation, corneal crystals) is the most common cause; cysteamine depletes cystine.'],
  ['Simple squamous cells with no microvilli', 'This describes the thin limbs of the loop of Henle.'],
  ['Transitional epithelium with umbrella cells', 'This lines the renal pelvis and bladder.'],
  ['Cuboidal cells without a brush border but with many mitochondria', 'This describes the thick ascending limb and distal tubule.'],
  ['Podocytes with interdigitating foot processes', 'Podocytes cover glomerular capillaries.'],
  ['Tall columnar cells with no brush border and few mitochondria', 'Collecting duct principal cells have few microvilli.']
 ], a:1,
 k:'Proximal tubule: cuboidal cells with brush border, abundant mitochondria, basolateral infoldings, endocytosis; Fanconi syndrome (glucosuria, aminoaciduria, phosphaturia, type 2 RTA); cystinosis (corneal crystals, cysteamine) in children.'
},
{
 id:'gi180', s:'Gastrointestinal', d:'Anatomy',
 q:'A 74-year-old man is evaluated for crampy left-sided abdominal pain followed by bloody diarrhea. Two days ago he underwent repair of an abdominal aortic aneurysm with a tube graft, and the surgeon notes that a large vessel arising from the front of the aorta about 3 to 4 cm above its bifurcation was ligated during the repair. He has hypertension, coronary artery disease, and a 50-pack-year smoking history. Since surgery he has needed intravenous fluids for low blood pressure on two occasions. Temperature is 37.9 C, pulse 108/min, respirations 20/min, and blood pressure 104/64 mm Hg. The abdomen is mildly distended with tenderness in the left upper and left lower quadrants, without guarding. Stool is maroon and positive for blood. Lactate is mildly elevated. Flexible sigmoidoscopy shows pale, edematous mucosa with patchy ulceration and submucosal hemorrhage beginning near the junction of the transverse and descending colon and extending to the upper sigmoid colon; the rectum appears normal. The vascular surgeon explains to the students that one region of the colon is especially vulnerable to low flow because it lies at the end of two arterial territories, connected only by a marginal artery that may be poorly developed, and that the rectum was spared because of a separate blood supply. Laboratory studies are shown.',
 labs:[['Hemoglobin','11.2 g/dL (13.5-17.5)'],['Leukocytes','16,800/mm3 (4,500-11,000)'],['Lactate','2.9 mmol/L (0.5-2.2)'],['Creatinine','1.4 mg/dL (0.7-1.3)'],['Bicarbonate','20 mEq/L (22-28)'],['Amylase','62 U/L (25-125)'],['Troponin I','Normal'],['Stool culture','Pending'],['Sigmoidoscopy','Ischemic colitis, splenic flexure to upper sigmoid'],['Rectum','Spared']],
 ask:'Which artery normally supplies the most vulnerable region of colon involved here, together with a branch of the vessel that was ligated?',
 c:[
  ['Internal pudendal artery meeting the inferior epigastric artery', 'These vessels do not supply the colon.'],
  ['Short gastric arteries meeting the left gastric artery', 'These supply the gastric fundus.'],
  ['Middle colic artery, a branch of the superior mesenteric artery, meeting the left colic artery near the splenic flexure', 'Correct. The splenic flexure (Griffiths point) is a watershed between the SMA (middle colic) and IMA (left colic) territories, linked by the marginal artery of Drummond, which can be thin. IMA ligation during aortic repair plus hypotension causes ischemic colitis of the left colon. The rectum is spared because the middle and inferior rectal arteries arise from the internal iliac and internal pudendal arteries. The rectosigmoid junction (Sudeck point) is a second watershed.'],
  ['Left gastroepiploic artery meeting the right gastroepiploic artery', 'These supply the greater curvature of the stomach.'],
  ['Inferior pancreaticoduodenal artery meeting the superior pancreaticoduodenal artery', 'This is the celiac-SMA anastomosis around the duodenum and pancreatic head.'],
  ['Ileocolic artery meeting the right colic artery at the cecum', 'The cecum and right colon are supplied by the SMA and are affected mainly in shock states, not this distribution.'],
  ['Superior rectal artery meeting the middle rectal artery', 'This connection supplies the rectum, which is spared.']
 ], a:2,
 k:'Watershed areas of colon: splenic flexure (SMA middle colic / IMA left colic, marginal artery of Drummond) and rectosigmoid; IMA ligation in aortic surgery or hypotension causes left-sided ischemic colitis; rectum spared (internal iliac supply).'
},
{
 id:'gi181', s:'Gastrointestinal', d:'Histology',
 q:'A 58-year-old woman undergoes a distal pancreatectomy for a 2-cm cystic lesion in the pancreatic tail found on CT performed after a minor car accident. She has no abdominal pain, weight loss, diabetes, or history of pancreatitis. She drinks alcohol rarely and has never smoked. Temperature is 36.7 C, pulse 72/min, and blood pressure 124/78 mm Hg. Examination is unremarkable. The resected lesion is a benign serous cystadenoma. As part of a teaching conference, the pathologist shows the students the normal pancreas next to the lesion. Most of the gland consists of clusters of pyramidal epithelial cells arranged around tiny lumens. The base of each cell is intensely basophilic, and the apical cytoplasm is packed with bright eosinophilic granules. Small pale cells extend into the lumens of these clusters. Scattered among the clusters are paler, rounded islands of cells with a rich capillary network. Electron microscopy of the pyramidal cells shows stacks of rough endoplasmic reticulum at the base, a prominent Golgi apparatus, and numerous dense membrane-bound granules at the apex. The pathologist asks the students to explain the staining pattern and the function of the apical granules. Preoperative laboratory studies are shown.',
 labs:[['Glucose, fasting','94 mg/dL (70-100)'],['Hemoglobin A1c','5.3% (4.0-5.6)'],['Lipase','38 U/L (10-140)'],['Amylase','70 U/L (25-125)'],['CA 19-9','14 U/mL (0-37)'],['CEA, cyst fluid','Low'],['Cyst fluid amylase','Low'],['Bilirubin, total','0.6 mg/dL (0.1-1.2)'],['Alkaline phosphatase','78 U/L (40-130)'],['Lesion histology','Serous cystadenoma']],
 ask:'Which of the following best describes the apical granules in the pyramidal cells?',
 c:[
  ['Zymogen granules storing inactive digestive proenzymes, released by exocytosis in response to cholecystokinin and acetylcholine', 'Correct. Pancreatic acinar cells are polarized: basal basophilia reflects abundant rough ER (RNA) making secretory proteins; apical eosinophilic zymogen granules store proenzymes (trypsinogen, chymotrypsinogen, procarboxypeptidase, prolipase) plus active amylase and lipase. CCK (I cells) and vagal ACh trigger exocytosis via Gq/calcium. Pale centroacinar cells begin the duct and, with duct cells, secrete bicarbonate under secretin (cAMP).'],
  ['Secretory granules containing insulin, released by rising glucose', 'Insulin granules are in beta cells of the islets (the pale rounded islands).'],
  ['Lysosomes containing acid hydrolases for intracellular digestion', 'Lysosomes are not concentrated at the apex for secretion.'],
  ['Mucin granules that stain pale with eosin', 'Mucin granules are pale and characterize goblet and duct cells.'],
  ['Granules storing bicarbonate released in response to secretin', 'Bicarbonate is secreted by centroacinar and duct cells through CFTR and chloride-bicarbonate exchange, not stored in granules.'],
  ['Glycogen granules used as an energy store', 'Glycogen is not packaged in membrane-bound eosinophilic apical granules.'],
  ['Peroxisomes that oxidize very-long-chain fatty acids', 'Peroxisomes are not apical secretory granules.']
 ], a:0,
 k:'Pancreatic acinar cell: basal basophilia (rough ER), apical eosinophilic zymogen granules (proenzymes); CCK and ACh trigger exocytosis; centroacinar and duct cells secrete bicarbonate (secretin); islets are pale endocrine clusters.'
},
{
 id:'gi182', s:'Gastrointestinal', d:'Physiology',
 q:'A 9-year-old boy is evaluated for intermittent episodes of a red, scaly rash on sun-exposed skin and unsteady gait that occur after febrile illnesses. During the episodes he also has mild confusion that resolves within days. His parents are first cousins. He eats a normal diet, has normal growth, and has never had diarrhea, edema, or signs of protein malnutrition. Temperature is 36.8 C, pulse 88/min, and blood pressure 100/64 mm Hg. Height and weight are at the 50th percentile. There is a resolving scaly, hyperpigmented rash on the cheeks, neck, and dorsal hands. Neurologic examination shows mild ataxia. Urine chromatography shows large amounts of neutral amino acids, including tryptophan, with normal urinary cystine, lysine, arginine, and ornithine. Genetic testing shows biallelic loss of function of an apical sodium-dependent neutral amino acid transporter in the kidney and intestine. Supplementation with nicotinamide is started. The resident is puzzled that the child is well nourished despite being unable to absorb free neutral amino acids from the gut. The attending explains that most dietary protein is not absorbed as free amino acids. Laboratory studies are shown.',
 labs:[['Albumin','4.3 g/dL (3.5-5.0)'],['Total protein','7.1 g/dL (6.0-8.3)'],['Urine neutral amino acids','Markedly increased'],['Urine tryptophan','Markedly increased'],['Urine cystine','Normal'],['Urine dibasic amino acids','Normal'],['Plasma tryptophan','Low-normal'],['Hemoglobin','12.8 g/dL (11.5-15.5)'],['Glucose','86 mg/dL (70-100)'],['Ammonia','28 umol/L (15-45)']],
 ask:'Which mechanism best explains why this child has normal protein nutrition?',
 c:[
  ['The dibasic amino acid transporter carries all neutral amino acids', 'The dibasic transporter (defective in cystinuria) carries cystine, ornithine, lysine, and arginine.'],
  ['Neutral amino acids are absorbed by passive diffusion through tight junctions', 'Paracellular amino acid absorption is minimal.'],
  ['Intact proteins are taken up by pinocytosis throughout the small intestine', 'Uptake of intact protein is minimal after infancy.'],
  ['Brush-border peptidases leave many dipeptides and tripeptides, which are absorbed by a proton-coupled oligopeptide transporter and hydrolyzed inside enterocytes', 'Correct. Protein digestion yields free amino acids and di- and tripeptides. Di- and tripeptides enter enterocytes via PEPT1 (H+-coupled), are cleaved by cytosolic peptidases, and leave as amino acids. This route is independent of the neutral amino acid transporter defective in Hartnup disease (SLC6A19), so protein nutrition is preserved, while tryptophan loss can cause pellagra-like niacin deficiency (rash, ataxia), treated with nicotinamide.'],
  ['Pepsin fully converts dietary protein to free amino acids in the stomach', 'Pepsin produces large peptides; it is not required for protein digestion.'],
  ['Colonic bacteria convert neutral amino acids to absorbable forms', 'Colonic bacterial metabolism does not supply meaningful amino acids.'],
  ['The liver synthesizes all essential amino acids when intake is low', 'Essential amino acids, including tryptophan, cannot be synthesized.']
 ], a:3,
 k:'Protein absorption: brush-border peptidases yield free amino acids plus di/tripeptides; di/tripeptides enter via H+-coupled PEPT1, so Hartnup patients (neutral amino acid transporter defect) stay well nourished but can lose tryptophan (pellagra; give nicotinamide).'
},
{
 id:'gi183', s:'Gastrointestinal', d:'Pathology',
 q:'A 61-year-old man is evaluated for progressive difficulty swallowing solid food over the past 4 months. Meat and bread feel as if they stick behind the lower sternum, while liquids pass without difficulty. He has had heartburn and regurgitation for more than 20 years and has taken antacids intermittently. He has lost 2 kg. He has obesity and hypertension and has smoked 20 pack-years. Temperature is 36.8 C, pulse 76/min, and blood pressure 136/84 mm Hg. BMI is 33 kg/m2. Examination is unremarkable. Upper endoscopy shows salmon-colored mucosa extending 4 cm above the gastroesophageal junction and a smooth, circumferential narrowing at the distal end of the salmon-colored segment, without a mass. The narrowing is dilated. Biopsies of the salmon-colored mucosa show columnar epithelium with scattered goblet cells, without dysplasia. Biopsies of the narrowing show inflammation and submucosal fibrosis without malignancy. A barium study before endoscopy showed a short, tapered distal narrowing and a small sliding hiatal hernia. The gastroenterologist explains to the students that both endoscopic findings are complications of the same long-standing process and that the biopsy finding increases the long-term risk of a particular cancer. Laboratory studies are shown.',
 labs:[['Hemoglobin','13.6 g/dL (13.5-17.5)'],['MCV','88 fL (80-100)'],['Albumin','4.0 g/dL (3.5-5.0)'],['Ferritin','74 ng/mL (24-336)'],['Endoscopy','Salmon mucosa 4 cm; distal smooth stricture'],['Salmon mucosa biopsy','Columnar with goblet cells, no dysplasia'],['Stricture biopsy','Fibrosis, inflammation, no cancer'],['Hiatal hernia','Small, sliding'],['Helicobacter pylori','Negative'],['Eosinophils per HPF','Less than 5']],
 ask:'Which cancer is this patient at increased risk of developing, and where would it most likely arise?',
 c:[
  ['Gastrointestinal stromal tumor of the stomach', 'GIST arises from interstitial cells of Cajal and is not related to Barrett esophagus.'],
  ['Signet ring cell carcinoma of the gastric body', 'Diffuse gastric cancer is linked to CDH1 mutations, not GERD.'],
  ['Squamous cell carcinoma of the upper and middle esophagus', 'Squamous cell carcinoma is linked to alcohol, tobacco, hot liquids, achalasia, and lye, and arises higher.'],
  ['Adenocarcinoma of the duodenum', 'Duodenal cancer is associated with familial adenomatous polyposis.'],
  ['Gastric MALT lymphoma of the antrum', 'MALT lymphoma is associated with Helicobacter pylori, which is negative.'],
  ['Adenocarcinoma of the distal esophagus', 'Correct. Chronic GERD causes peptic stricture (fibrosis, solid-food dysphagia) and Barrett esophagus (intestinal metaplasia: columnar cells with goblet cells). Barrett progresses through dysplasia to adenocarcinoma in the distal third. Management: PPI therapy, surveillance endoscopy, and ablation or resection for dysplasia. Risk factors include male sex, white race, obesity, and smoking.'],
  ['Small cell carcinoma of the esophagus', 'This is rare and not a Barrett complication.']
 ], a:5,
 k:'GERD complications: erosive esophagitis, peptic stricture (solid-food dysphagia), Barrett esophagus (intestinal metaplasia with goblet cells) leading to distal esophageal adenocarcinoma; risks: male, obesity, smoking, hiatal hernia.'
},
{
 id:'gi184', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 52-year-old woman with newly diagnosed breast cancer is scheduled to begin chemotherapy with doxorubicin and cyclophosphamide. During a previous cycle of cisplatin for a different cancer years ago, she had severe vomiting that began within hours and then returned 2 to 4 days later, despite treatment with a drug that blocks serotonin receptors on vagal afferents. She is anxious about nausea and asks how it can be prevented. She has no other medical conditions and takes no medications. Temperature is 36.7 C, pulse 84/min, and blood pressure 122/76 mm Hg. Examination shows a 2.8-cm left breast mass and a palpable axillary node. The oncologist plans a regimen of ondansetron, dexamethasone, and a third drug that acts centrally in the nucleus tractus solitarius and area postrema by blocking the receptor for a neuropeptide released during chemotherapy. The pharmacist notes that this third drug is particularly useful for the delayed phase of vomiting, is a moderate inhibitor of CYP3A4, and requires adjustment of the dexamethasone dose. The students are asked to identify the receptor blocked by this drug. Laboratory studies are shown.',
 labs:[['Hemoglobin','12.9 g/dL (12-16)'],['Leukocytes','7,200/mm3 (4,500-11,000)'],['Platelets','262,000/mm3 (150,000-400,000)'],['Creatinine','0.8 mg/dL (0.6-1.1)'],['AST','22 U/L (10-40)'],['ALT','19 U/L (7-56)'],['Bilirubin, total','0.5 mg/dL (0.1-1.2)'],['Ejection fraction','62%'],['Potassium','4.2 mEq/L (3.5-5.0)'],['Pregnancy test','Negative']],
 ask:'The third drug blocks which receptor?',
 c:[
  ['Neurokinin-1 receptor for substance P', 'Correct. Aprepitant (and fosaprepitant) blocks NK1 receptors for substance P in the area postrema and nucleus tractus solitarius. Combined with a 5-HT3 antagonist and dexamethasone, it prevents both acute and delayed chemotherapy-induced vomiting from highly emetogenic regimens (cisplatin, anthracycline plus cyclophosphamide). It inhibits CYP3A4, raising dexamethasone levels.'],
  ['Muscarinic M1 receptor in the vestibular system', 'Scopolamine blocks muscarinic receptors and treats motion sickness.'],
  ['Dopamine D2 receptor in the chemoreceptor trigger zone', 'D2 antagonists include metoclopramide and prochlorperazine.'],
  ['Motilin receptor as an agonist', 'Erythromycin stimulates motilin receptors to increase gastric emptying.'],
  ['Histamine H1 receptor in the vestibular nuclei', 'H1 antagonists such as meclizine treat motion sickness.'],
  ['Cannabinoid CB1 receptor as an agonist', 'Dronabinol is a CB1 agonist, not a receptor blocker.'],
  ['5-HT3 receptor on vagal afferents', 'This is ondansetron, which mainly prevents acute vomiting.']
 ], a:0,
 k:'Aprepitant: NK1 (substance P) antagonist in area postrema/NTS; prevents acute and delayed chemotherapy vomiting with 5-HT3 antagonist plus dexamethasone; CYP3A4 inhibitor.'
},
{
 id:'gi185', s:'Gastrointestinal', d:'Microbiology',
 q:'Eleven members of a family are seen in an urgent care clinic with nausea and vomiting that began between 1 and 4 hours after a midday birthday lunch. Several also have abdominal cramps, but none has fever, bloody stools, or neurologic symptoms. The meal included chicken, salad, and a large batch of fried rice. The rice had been boiled the previous evening, left in a covered pot on the kitchen counter overnight, and then stir-fried at high heat just before serving. Family members who did not eat the rice are well. Temperature in the most ill patient is 37.0 C, pulse 104/min, and blood pressure 108/70 mm Hg; mucous membranes are dry. Examination shows mild diffuse abdominal tenderness. All patients improve with oral or intravenous fluids within 24 hours. The local health department cultures the leftover rice and isolates a large, aerobic, spore-forming, gram-positive rod. An investigator explains to the students why stir-frying at high heat did not prevent the illness, contrasting this with a second form of illness caused by the same organism that produces watery diarrhea 8 to 16 hours after eating meat or vegetables. Laboratory studies in the most ill patient are shown.',
 labs:[['Sodium','141 mEq/L (136-145)'],['Potassium','3.4 mEq/L (3.5-5.0)'],['Bicarbonate','29 mEq/L (22-28)'],['BUN','24 mg/dL (7-20)'],['Creatinine','1.0 mg/dL (0.6-1.1)'],['Leukocytes','9,800/mm3 (4,500-11,000)'],['Stool leukocytes','Negative'],['Rice culture','Gram-positive spore-forming rods, more than 10^6/g'],['Onset after meal','1-4 hours'],['Attack rate in rice eaters','11 of 12']],
 ask:'Which mechanism best explains why reheating the rice did not prevent illness?',
 c:[
  ['A coagulase-positive gram-positive coccus contaminated the rice after cooking', 'Staphylococcus aureus also causes rapid vomiting, but the isolate is a spore-forming rod.'],
  ['The organism invades the intestinal mucosa after surviving gastric acid', 'Invasion would cause fever and inflammatory diarrhea, which are absent.'],
  ['Fermentation of rice starch produced an osmotic diarrhea', 'Rapid-onset vomiting reflects a preformed toxin, not osmotic diarrhea.'],
  ['The toxin acts as a superantigen in the bloodstream', 'Systemic superantigen effects would cause fever, rash, and shock.'],
  ['Spores survived boiling, germinated at room temperature, and produced a preformed heat-stable emetic toxin that is not destroyed by frying', 'Correct. Bacillus cereus spores survive cooking; when rice is held at room temperature, they germinate and produce cereulide, a heat-stable, protease-resistant emetic toxin. Reheating kills vegetative cells but not the toxin, so vomiting begins within 1 to 6 hours. The diarrheal form is caused by heat-labile enterotoxins made in the gut after eating contaminated meat or vegetables (8 to 16 hours).'],
  ['Frying produced a toxin that blocks acetylcholine release', 'Botulinum toxin causes descending paralysis, and it is heat-labile.'],
  ['Reheating activated a heat-labile toxin that stimulates adenylate cyclase', 'Heat-labile toxins are destroyed, not activated, by heat.']
 ], a:4,
 k:'Bacillus cereus: spores survive cooking; reheated rice held at room temperature has preformed heat-stable emetic toxin (cereulide), vomiting in 1-6 h; diarrheal form from heat-labile enterotoxin, 8-16 h.'
},
{
 id:'gi186', s:'Gastrointestinal', d:'Genetics',
 q:'A 2-day-old boy has not passed stool since birth. He was born at 39 weeks to parents of northern European descent after an uncomplicated pregnancy, although a prenatal ultrasound showed echogenic bowel. He began vomiting green fluid on the second day and his abdomen has become progressively distended. Temperature is 36.9 C, pulse 158/min, and respirations 44/min. The abdomen is distended with visible loops of bowel, and the anus is normally placed. Abdominal radiograph shows dilated loops of small bowel of varying caliber, few air-fluid levels, and a soapy bubble appearance in the right lower quadrant. A contrast enema shows a small unused colon, and contrast refluxing into the terminal ileum outlines thick, inspissated pellets that obstruct the lumen. The obstruction is relieved by repeated enemas. The neonatologist orders a test of sweat and genetic testing and explains to the parents that the thick, dehydrated intestinal contents reflect a defect in a membrane channel. Both parents are healthy, and the mother had a brother who died in childhood of lung infections. Laboratory studies are shown.',
 labs:[['Sweat chloride','78 mmol/L (less than 30)'],['Immunoreactive trypsinogen, newborn screen','Elevated'],['CFTR genotype','F508del / F508del'],['Sodium','138 mEq/L (136-145)'],['Potassium','4.6 mEq/L (3.5-5.0)'],['Glucose','74 mg/dL (40-100)'],['Hemoglobin','17.2 g/dL (14-22)'],['Contrast enema','Microcolon, ileal pellets'],['Rectal biopsy','Ganglion cells present'],['Fecal elastase','Low']],
 ask:'Which mechanism best explains the intestinal obstruction in this infant?',
 c:[
  ['Twisting of the midgut around a narrow mesenteric base', 'Midgut volvulus causes bilious vomiting with malrotation, not inspissated meconium.'],
  ['Vascular accident during fetal life causing ileal atresia', 'Jejunoileal atresia from vascular accident does not explain abnormal sweat chloride.'],
  ['Overactive epithelial sodium channel causing excess sodium secretion', 'ENaC is overactive in the airway in CF, increasing sodium absorption, not secretion.'],
  ['Misfolded chloride channel is degraded in the endoplasmic reticulum, reducing chloride and bicarbonate secretion and water movement into the intestinal lumen', 'Correct. F508del CFTR misfolds and is degraded by the proteasome before reaching the apical membrane. Loss of chloride (and bicarbonate) secretion dehydrates intestinal contents, and pancreatic insufficiency adds undigested protein, producing thick meconium that obstructs the distal ileum (meconium ileus, about 15% of CF newborns). Contrast enema can be diagnostic and therapeutic. Sweat chloride is elevated because sweat duct reabsorption fails.'],
  ['Gain-of-function chloride channel causing secretory diarrhea', 'This would cause diarrhea, as in cholera, not obstruction.'],
  ['Absence of ganglion cells in the distal colon', 'Hirschsprung disease is excluded by ganglion cells on rectal biopsy.'],
  ['Failure of recanalization of the duodenum', 'Duodenal atresia causes a double bubble and is associated with Down syndrome.']
 ], a:3,
 k:'Meconium ileus: neonatal CF (F508del misfolded CFTR degraded; low chloride/bicarbonate/water secretion) causes thick meconium blocking distal ileum, microcolon, soap-bubble sign; sweat chloride over 60.'
},
{
 id:'gi187', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 6-day-old girl is evaluated for jaundice, poor feeding, and vomiting. She was born at term and has been exclusively breastfed. Over the past 2 days she has become lethargic. Temperature is 36.4 C, pulse 172/min, and respirations 50/min. She is jaundiced, and the liver edge is palpable 4 cm below the costal margin. Bilateral early lens opacities are seen on red reflex testing. Blood is drawn for culture, and a urine test is positive for reducing substances but negative on a glucose oxidase dipstick. The state newborn screen returns abnormal. The neonatologist stops breast milk, starts a soy-based formula, and begins antibiotics. Liver biopsy is not performed, but the team explains to the students that the liver injury results from accumulation inside hepatocytes of a phosphorylated sugar that cannot be converted further, which also traps phosphate and depletes ATP. The blood culture later grows a gram-negative rod. The students are asked to identify the enzyme and the metabolite. Laboratory studies are shown.',
 labs:[['Bilirubin, total','15.4 mg/dL'],['Bilirubin, direct','4.1 mg/dL (0-0.3)'],['AST','188 U/L (10-40)'],['ALT','142 U/L (7-56)'],['INR','2.4 (0.8-1.2)'],['Glucose','42 mg/dL (40-100)'],['Urine reducing substances','Positive'],['Urine dipstick glucose','Negative'],['Blood culture','Escherichia coli'],['Red blood cell enzyme activity','Absent']],
 ask:'Which enzyme is deficient, and which metabolite accumulates in the liver?',
 c:[
  ['UDP-galactose-4-epimerase; UDP-glucose', 'Epimerase deficiency is usually benign and limited to red cells.'],
  ['Glucose-6-phosphatase; glucose-6-phosphate', 'Von Gierke disease causes fasting hypoglycemia, lactic acidosis, and hepatomegaly, not cataracts or E. coli sepsis.'],
  ['Galactokinase; galactose-1-phosphate', 'Galactokinase deficiency prevents formation of galactose-1-phosphate, so it causes cataracts without liver disease.'],
  ['Lactase; lactose', 'Lactase deficiency causes osmotic diarrhea, not liver failure.'],
  ['Aldolase B; fructose-1-phosphate', 'Hereditary fructose intolerance appears when fructose or sucrose is introduced, not with breast milk.'],
  ['Fructokinase; fructose', 'Essential fructosuria is benign.'],
  ['Galactose-1-phosphate uridyltransferase; galactose-1-phosphate', 'Correct. Classic galactosemia: GALT normally converts galactose-1-phosphate plus UDP-glucose to glucose-1-phosphate plus UDP-galactose. Galactose-1-phosphate accumulates in liver, kidney, and brain, trapping phosphate and causing hepatocellular injury (jaundice, coagulopathy, hypoglycemia). Galactitol (aldose reductase) causes cataracts. E. coli sepsis is characteristic. Lactose in breast milk must be stopped.']
 ], a:6,
 k:'Classic galactosemia: GALT deficiency; galactose-1-phosphate accumulates in liver (phosphate trapping, liver failure, hypoglycemia, coagulopathy), galactitol causes cataracts; E. coli sepsis; urine reducing sugar positive with negative glucose oxidase.'
},
{
 id:'gi188', s:'Gastrointestinal', d:'Anatomy',
 q:'A 24-year-old man is brought to the emergency department after a high-speed motorcycle collision in which he struck the handlebars. He reports epigastric and back pain. Temperature is 36.9 C, pulse 112/min, respirations 22/min, and blood pressure 108/70 mm Hg. There is a contusion across the upper abdomen and mild epigastric tenderness without peritoneal signs. Focused ultrasound shows no free fluid in the peritoneal cavity. CT of the abdomen with contrast shows a small amount of fluid and gas bubbles tracking around the right kidney and along the right psoas muscle, with a defect in the wall of an organ that curves around the head of the pancreas; no free intraperitoneal air is seen. Amylase is elevated. The surgeon explains to the students that the injured organ lies mostly behind the peritoneum, so early leakage remains contained and physical signs may be delayed, and that the same space contains other organs that may be injured in such collisions. The patient is taken to the operating room, where a tear in the second and third portions of the injured organ is repaired. He was wearing a helmet but no other protective gear, and he did not lose consciousness. Laboratory studies are shown.',
 labs:[['Hemoglobin','13.8 g/dL (13.5-17.5)'],['Leukocytes','14,200/mm3 (4,500-11,000)'],['Amylase','310 U/L (25-125)'],['Lipase','96 U/L (10-140)'],['AST','36 U/L (10-40)'],['ALT','30 U/L (7-56)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Urinalysis','No blood'],['FAST exam','No free fluid'],['CT','Retroperitoneal gas and fluid near right kidney']],
 ask:'Which other structure shares the same peritoneal relationship as the injured organ segment?',
 c:[
  ['Tail of the pancreas', 'The pancreatic tail lies in the splenorenal ligament and is intraperitoneal.'],
  ['Transverse colon', 'The transverse colon is intraperitoneal with its own mesentery.'],
  ['Ascending colon', 'Correct. The injured organ is the duodenum (parts 2 to 4 are retroperitoneal; the first part is mostly intraperitoneal). Retroperitoneal structures include the adrenal glands, aorta and IVC, duodenum (2-4), pancreas (except tail), ureters, colon (ascending and descending), kidneys, esophagus (thoracic and abdominal), rectum (partially). Retroperitoneal injury can leak without free intraperitoneal fluid on FAST.'],
  ['Jejunum', 'The jejunum is suspended by the mesentery.'],
  ['Sigmoid colon', 'The sigmoid colon has a mesentery.'],
  ['Spleen', 'The spleen is intraperitoneal.'],
  ['Stomach', 'The stomach is intraperitoneal.']
 ], a:2,
 k:'Retroperitoneal: suprarenals, aorta/IVC, duodenum (parts 2-4), pancreas (not tail), ureters, ascending/descending colon, kidneys, esophagus, rectum; retroperitoneal duodenal injury may not show free fluid.'
},
{
 id:'gi189', s:'Gastrointestinal', d:'Histology',
 q:'A 47-year-old woman undergoes laparoscopic cholecystectomy for recurrent episodes of right upper quadrant pain after fatty meals. Ultrasound showed multiple gallstones and a diffusely thickened gallbladder wall containing small cystic spaces with comet-tail artifacts. She has obesity and has had three pregnancies. Temperature before surgery is 36.8 C, pulse 78/min, and blood pressure 128/80 mm Hg. There is mild right upper quadrant tenderness without a Murphy sign. Surgery is uncomplicated. At the teaching conference the pathologist shows the resected gallbladder. The mucosa is thrown into folds and lined by a single layer of tall columnar cells with no goblet cells. Beneath the mucosa, the lamina propria lies directly on an irregular layer of smooth muscle. Outpouchings of the mucosal epithelium extend deep into the muscular wall and contain small stones. The pathologist emphasizes that the absence of one wall layer found elsewhere in the gut tube allows these outpouchings to form and allows tumors to spread early into the liver. The students are asked to identify the missing layer and the outpouchings. Laboratory studies are shown.',
 labs:[['Leukocytes','7,600/mm3 (4,500-11,000)'],['Bilirubin, total','0.7 mg/dL (0.1-1.2)'],['Alkaline phosphatase','92 U/L (40-130)'],['AST','26 U/L (10-40)'],['ALT','30 U/L (7-56)'],['Lipase','40 U/L (10-140)'],['Ultrasound','Gallstones, thickened wall with comet tails'],['Wall histology','Mucosa and muscle without intervening layer'],['Intramural spaces','Epithelium-lined, with stones'],['Dysplasia','None']],
 ask:'Which of the following best describes the gallbladder wall in this specimen?',
 c:[
  ['No epithelium; the sinuses are cholesterol granulomas', 'The epithelium is present.'],
  ['No submucosa or muscularis mucosae; Rokitansky-Aschoff sinuses are mucosal herniations into the muscle layer', 'Correct. The gallbladder wall has mucosa (simple tall columnar epithelium, lamina propria), a muscularis externa, perimuscular connective tissue, and serosa or adventitia (on the liver side), with no submucosa and no muscularis mucosae. Increased pressure from chronic cholecystitis or gallstones pushes mucosa into the muscle (Rokitansky-Aschoff sinuses; adenomyomatosis gives comet-tail artifacts). Lack of submucosa and adventitial contact with the liver allow early spread of gallbladder carcinoma.'],
  ['No muscularis externa; the sinuses are dilated lymphatic vessels', 'The gallbladder has smooth muscle, and the sinuses are lined by epithelium.'],
  ['Stratified squamous lining; the sinuses are keratin cysts', 'The gallbladder is lined by simple columnar epithelium.'],
  ['No serosa anywhere; the sinuses are crypts of Lieberkuhn', 'The free surface has serosa; crypts are intestinal and have goblet cells.'],
  ['Goblet cell-rich lining; the sinuses are intestinal metaplasia', 'Normal gallbladder lacks goblet cells.'],
  ['No lamina propria; the sinuses are Brunner glands', 'Brunner glands are submucosal duodenal glands.']
 ], a:1,
 k:'Gallbladder histology: simple columnar epithelium, lamina propria, muscularis externa, no submucosa or muscularis mucosae; Rokitansky-Aschoff sinuses are mucosal herniations into muscle (chronic cholecystitis, adenomyomatosis); early liver invasion by carcinoma.'
},
{
 id:'en156', s:'Endocrine', d:'Immunology',
 q:'A 38-year-old woman is evaluated for fatigue, weight gain of 5 kg, constipation, and cold intolerance over 8 months. Her menstrual periods have become heavier. Her mother has hypothyroidism and her sister has vitiligo. She takes no medications. Temperature is 36.2 C, pulse 56/min, and blood pressure 132/88 mm Hg. Her skin is dry, and the outer eyebrows are thin. The thyroid is diffusely enlarged, firm, rubbery, and nontender. Ankle reflexes show a delayed relaxation phase. Laboratory studies confirm primary hypothyroidism with high titers of antibodies against a thyroid enzyme. Ultrasound shows a diffusely heterogeneous, hypoechoic gland without nodules. Levothyroxine is started. In a teaching discussion, the endocrinologist explains that the antibodies are a sensitive diagnostic marker and predict progression in people with normal thyroid function, but that most of the loss of follicular cells is caused by another arm of the immune system. A fine-needle aspirate performed years ago for a suspected nodule had shown many lymphocytes and large cells with abundant pink granular cytoplasm. The students are asked to name the main effector mechanism destroying the thyroid. She has no history of neck irradiation. Laboratory studies are shown.',
 labs:[['TSH','24.6 uU/mL (0.4-4.0)'],['Free T4','0.5 ng/dL (0.9-1.7)'],['Anti-thyroid peroxidase antibody','1,240 IU/mL (less than 35)'],['Anti-thyroglobulin antibody','Elevated'],['TSH receptor antibody','Negative'],['Total cholesterol','258 mg/dL (less than 200)'],['Sodium','137 mEq/L (136-145)'],['Hemoglobin','11.6 g/dL (12-16)'],['Creatine kinase','310 U/L (40-150)'],['Prior cytology','Lymphocytes and oncocytic cells']],
 ask:'Which immune mechanism is mainly responsible for destruction of thyroid follicular cells in this disease?',
 c:[
  ['Granulomatous inflammation following a viral infection', 'This is subacute granulomatous (de Quervain) thyroiditis, which is painful.'],
  ['Dense fibrosis extending into neck structures', 'This is Riedel thyroiditis, an IgG4-related disease.'],
  ['IgE-mediated mast cell degranulation', 'Type I hypersensitivity does not destroy the thyroid.'],
  ['Antibodies that block the TSH receptor as the sole mechanism', 'Blocking antibodies occur in some patients but are negative here and are not the main mechanism.'],
  ['Immune complex deposition in follicular basement membranes', 'Immune complex deposition is not the main mechanism of Hashimoto thyroiditis.'],
  ['CD8+ cytotoxic T cells inducing apoptosis of thyrocytes through perforin, granzyme, and Fas ligand', 'Correct. In Hashimoto thyroiditis, loss of tolerance (HLA-DR3/DR5, CTLA-4 and PTPN22 variants) leads to CD4 Th1 activation and CD8 cytotoxic T-cell killing of thyrocytes, plus cytokine-mediated apoptosis. Anti-TPO and anti-thyroglobulin antibodies are markers (and may contribute through ADCC) but are not the main cause of destruction. Histology shows lymphoid follicles with germinal centers and Hurthle cells.'],
  ['Antibodies that stimulate the TSH receptor', 'TSH receptor stimulation causes Graves disease and hyperthyroidism.']
 ], a:5,
 k:'Hashimoto thyroiditis: CD8 cytotoxic T-cell and cytokine-mediated apoptosis of thyrocytes (type IV); anti-TPO/anti-thyroglobulin are markers predicting progression; HLA-DR3/DR5, CTLA-4; Hurthle cells, germinal centers.'
},
{
 id:'en157', s:'Endocrine', d:'Biochemistry',
 q:'A 2-week-old infant is evaluated for vomiting, poor feeding, and weight loss. The infant was born at term with completely female-appearing external genitalia, and karyotype testing performed because of the illness shows 46,XY. Temperature is 36.5 C, pulse 176/min, and blood pressure 58/32 mm Hg. The infant appears dehydrated and has diffuse hyperpigmentation of the skin. There are no palpable gonads in the labia. Laboratory studies show low sodium, high potassium, and very low levels of all adrenal and gonadal steroids, with markedly elevated ACTH and plasma renin. CT shows massively enlarged adrenal glands with a low-density, fat-like appearance. Biopsy is not performed, but the endocrinologist explains to the students that the adrenal cortical cells are packed with lipid droplets because the first step of steroid synthesis cannot proceed, and that continued ACTH stimulation causes further accumulation that damages the cells. Genetic testing shows a mutation in a protein needed for the substrate to reach the enzyme that performs this step. Hydrocortisone, fludrocortisone, and salt are started. Laboratory studies are shown.',
 labs:[['Sodium','124 mEq/L (135-145)'],['Potassium','6.8 mEq/L (3.5-6.0)'],['Glucose','48 mg/dL (40-100)'],['Cortisol','Undetectable'],['Aldosterone','Undetectable'],['17-hydroxyprogesterone','Low'],['Testosterone','Undetectable'],['ACTH','Markedly elevated'],['Plasma renin activity','Markedly elevated'],['Karyotype','46,XY']],
 ask:'Which step of hormone synthesis is defective in this infant?',
 c:[
  ['Delivery of cholesterol to the inner mitochondrial membrane for conversion to pregnenolone by side-chain cleavage enzyme', 'Correct. All steroid hormones derive from cholesterol. StAR protein moves cholesterol to the inner mitochondrial membrane, where CYP11A1 (desmolase) cleaves the side chain to form pregnenolone, the rate-limiting step stimulated by ACTH and LH. StAR loss causes congenital lipoid adrenal hyperplasia: deficiency of all adrenal and gonadal steroids, salt wasting, undervirilized 46,XY infants, and lipid-laden adrenals.'],
  ['Conversion of androgens to estrogens by aromatase', 'Aromatase deficiency causes maternal virilization, not salt wasting.'],
  ['Conversion of pregnenolone to 17-hydroxypregnenolone by 17-alpha-hydroxylase', 'This causes hypertension and hypokalemia with high mineralocorticoids.'],
  ['Conversion of 11-deoxycortisol to cortisol by 11-beta-hydroxylase', 'This causes hypertension and virilization.'],
  ['Conversion of progesterone to 11-deoxycorticosterone by 21-hydroxylase', '21-hydroxylase deficiency raises 17-hydroxyprogesterone and androgens.'],
  ['Conversion of testosterone to dihydrotestosterone by 5-alpha-reductase', 'This affects only external male genitalia, not adrenal steroids.'],
  ['Conversion of HMG-CoA to mevalonate by HMG-CoA reductase', 'Steroidogenic tissues use LDL cholesterol; this step is not the defect.']
 ], a:0,
 k:'Steroid synthesis begins with cholesterol: StAR transports it into mitochondria; CYP11A1 side-chain cleavage forms pregnenolone (rate-limiting, ACTH/LH stimulated); StAR defect causes lipoid CAH with loss of all steroids.'
},
{
 id:'en158', s:'Endocrine', d:'Anatomy',
 q:'A 2-year-old boy is evaluated for a firm abdominal mass found by his mother while bathing him. Over the past month he has been irritable, has lost weight, and has had intermittent fevers. Temperature is 37.8 C, pulse 136/min, and blood pressure 112/70 mm Hg. There is periorbital bruising and proptosis of the right eye. A hard, irregular mass crosses the midline of the abdomen. CT shows a large suprarenal mass with fine calcifications, displacing but not arising from the left kidney, and encasing the aorta. Urine studies show elevated catecholamine metabolites. Biopsy shows small round blue cells forming rosettes around fibrillary neuropil. Tumor genetics show amplification of an oncogene. The oncologist explains to the students that the tumor arises in a part of the adrenal gland whose embryologic origin differs from the rest of the gland, and that similar tumors may arise anywhere along the sympathetic chain. The students are asked to identify the origin of the tissue involved and the origin of the surrounding tissue that makes steroid hormones. His mother says he was born at term after an uncomplicated pregnancy and was developing normally until the past few months, walking and saying several words. Laboratory studies are shown.',
 labs:[['Hemoglobin','9.4 g/dL (11-14)'],['Platelets','118,000/mm3 (150,000-400,000)'],['Urine vanillylmandelic acid','Markedly elevated'],['Urine homovanillic acid','Markedly elevated'],['Lactate dehydrogenase','1,240 U/L (110-295)'],['Ferritin','420 ng/mL (7-140)'],['MYCN','Amplified'],['Cortisol','Normal'],['Creatinine','0.3 mg/dL (0.2-0.4)'],['Bone marrow','Tumor cells present']],
 ask:'What are the embryologic origins of the involved adrenal tissue and of the steroid-producing tissue around it?',
 c:[
  ['Medulla from neuroectoderm of the neural tube; cortex from paraxial mesoderm', 'Neural tube gives CNS neurons; paraxial mesoderm forms somites.'],
  ['Medulla from endoderm; cortex from neural crest', 'The medulla is neural crest and the cortex mesoderm.'],
  ['Medulla from mesoderm; cortex from neural crest', 'This reverses the origins.'],
  ['Medulla from surface ectoderm; cortex from endoderm', 'Neither layer forms these tissues.'],
  ['Medulla from neural crest; cortex from intermediate mesoderm (coelomic mesothelium)', 'Correct. Neuroblastoma arises from neural crest cells of the adrenal medulla or sympathetic ganglia. The medulla (chromaffin cells, modified postganglionic sympathetic neurons) is neural crest; the cortex (zona glomerulosa, fasciculata, reticularis) derives from mesoderm (coelomic epithelium near the urogenital ridge). Neuroblastoma: catecholamine metabolites, Homer Wright rosettes, MYCN amplification, opsoclonus-myoclonus, periorbital metastases.'],
  ['Both from the third pharyngeal pouch', 'The third pouch forms the thymus and inferior parathyroid glands.'],
  ['Both medulla and cortex from the urogenital ridge endoderm', 'The medulla derives from neural crest.']
 ], a:4,
 k:'Adrenal: cortex from mesoderm (coelomic epithelium), medulla from neural crest (chromaffin cells); neuroblastoma arises from neural crest (adrenal medulla or sympathetic chain): VMA/HVA, MYCN, Homer Wright rosettes.'
},
{
 id:'en159', s:'Endocrine', d:'Histology',
 q:'A 34-year-old man is evaluated for a 2.5-cm firm nodule in the right lobe of the thyroid found during a routine examination. He has had intermittent watery diarrhea and episodes of facial flushing for a year. His father had a thyroid operation at age 40 and later had an adrenal tumor removed after episodes of severe hypertension. Temperature is 36.8 C, pulse 84/min, and blood pressure 132/84 mm Hg. A firm right thyroid nodule and an enlarged right cervical lymph node are palpable. Plasma metanephrines are normal. Total thyroidectomy with neck dissection is performed. Microscopy shows sheets of spindle and polygonal cells in a stroma containing amorphous, pink, acellular deposits. These deposits show apple-green birefringence under polarized light after Congo red staining. Immunohistochemistry of the tumor cells is positive for chromogranin. Germline testing finds a mutation in a receptor tyrosine kinase gene, and the patient is told that his children should be tested so that thyroidectomy can be done before cancer develops. The pathologist asks the students what the stromal deposits are made of. Laboratory studies are shown.',
 labs:[['Calcitonin','1,860 pg/mL (less than 8)'],['CEA','42 ng/mL (less than 3)'],['TSH','1.8 uU/mL (0.4-4.0)'],['Calcium','9.4 mg/dL (8.5-10.2)'],['PTH','42 pg/mL (10-65)'],['Plasma metanephrines','Normal'],['Thyroglobulin','Normal'],['Congo red','Apple-green birefringence'],['Chromogranin A immunostain','Positive'],['Germline gene','RET mutation']],
 ask:'The stromal deposits are formed from which protein?',
 c:[
  ['Transthyretin', 'Transthyretin amyloid affects the heart and nerves.'],
  ['Calcitonin derived from the tumor cells', 'Correct. Medullary thyroid carcinoma arises from parafollicular C cells and secretes calcitonin, which deposits in the stroma as localized amyloid (AE type). Tumors may also secrete CEA, serotonin, and other peptides causing diarrhea and flushing. Germline RET mutations (MEN2A, MEN2B) warrant prophylactic thyroidectomy in childhood. Calcitonin and CEA serve as tumor markers.'],
  ['Thyroglobulin from follicular cells', 'Thyroglobulin is a marker for follicular cell carcinomas, not medullary carcinoma.'],
  ['Immunoglobulin light chains', 'AL amyloid occurs with plasma cell disorders.'],
  ['Beta-2 microglobulin', 'This deposits in long-term dialysis patients.'],
  ['Serum amyloid A protein', 'AA amyloid occurs with chronic inflammation.'],
  ['Islet amyloid polypeptide', 'Amylin deposits in islets in type 2 diabetes.']
 ], a:1,
 k:'Medullary thyroid carcinoma: from parafollicular C cells; stromal amyloid made of calcitonin (Congo red); calcitonin and CEA markers; RET mutations (MEN2) warrant prophylactic thyroidectomy.'
},
{
 id:'en160', s:'Endocrine', d:'Physiology',
 q:'A 41-year-old woman is evaluated for weight gain of 12 kg over 18 months, mainly around the abdomen and face, along with easy bruising, new purple striae on the abdomen, and proximal muscle weakness that makes it hard to climb stairs. She has developed hypertension and prediabetes. She works a regular daytime schedule and does not take glucocorticoid creams, inhalers, injections, or other medications. Temperature is 36.8 C, pulse 84/min, and blood pressure 152/94 mm Hg. She has a rounded face, a fat pad over the upper back, wide violaceous abdominal striae, and thin skin with bruises. A morning cortisol drawn at 8 AM in clinic is within the reference range. The endocrinologist explains to the students that in healthy people serum cortisol follows a strong daily pattern driven by the suprachiasmatic nucleus, and that a single morning value is therefore a poor screening test. She orders a saliva sample collected at 11 PM at home on two nights, along with other screening tests. Laboratory studies are shown.',
 labs:[['Cortisol, 8 AM serum','19 ug/dL (5-23)'],['Late-night salivary cortisol, night 1','0.42 ug/dL (less than 0.09)'],['Late-night salivary cortisol, night 2','0.38 ug/dL (less than 0.09)'],['24-hour urine free cortisol','168 ug/day (less than 50)'],['Cortisol after 1 mg dexamethasone','9.6 ug/dL (less than 1.8)'],['ACTH','58 pg/mL (10-60)'],['Glucose, fasting','118 mg/dL (70-100)'],['Potassium','3.7 mEq/L (3.5-5.0)'],['Sodium','142 mEq/L (136-145)'],['Leukocytes','11,200/mm3 (4,500-11,000)']],
 ask:'Which of the following best describes normal cortisol secretion and the abnormality shown by the late-night test?',
 c:[
  ['Cortisol follows a monthly cycle linked to the menstrual cycle', 'Cortisol does not follow the menstrual cycle.'],
  ['Cortisol peaks around midnight and is lowest in the early morning', 'This reverses the normal rhythm.'],
  ['Cortisol is secreted at a constant rate throughout the day', 'Cortisol has a strong circadian rhythm.'],
  ['Cortisol secretion is driven by renin and angiotensin II', 'Aldosterone, not cortisol, is mainly regulated by angiotensin II.'],
  ['Cortisol peaks in the late afternoon and is lowest at noon', 'The peak is in the early morning.'],
  ['Cortisol rises after meals in proportion to blood glucose', 'Cortisol is not mainly regulated by meals.'],
  ['Cortisol peaks shortly after waking and reaches its lowest level around midnight; loss of the late-evening nadir is an early sign of cortisol excess', 'Correct. CRH and ACTH pulses, set by the suprachiasmatic nucleus, make cortisol highest in the early morning (with a further rise after waking) and lowest near midnight. In Cushing syndrome, the nadir is lost, so late-night salivary cortisol rises even when morning values are normal. Screening tests: late-night salivary cortisol, 24-hour urine free cortisol, and 1-mg overnight dexamethasone suppression. Night-shift work can shift the rhythm and cause false results.']
 ], a:6,
 k:'Cortisol circadian rhythm: peak early morning, nadir near midnight (suprachiasmatic nucleus to CRH/ACTH); Cushing loses the nadir, so late-night salivary cortisol is a key screen, with 24-h urine free cortisol and 1-mg dexamethasone test.'
},
{
 id:'en161', s:'Endocrine', d:'Pathology',
 q:'A 29-year-old woman is evaluated 4 months after delivering her second child because of palpitations, anxiety, heat intolerance, and a 4-kg weight loss over 3 weeks. She is breastfeeding. She has no neck pain, eye symptoms, or recent viral illness, and does not take iodine supplements, amiodarone, or thyroid hormone. After her first pregnancy, she had a similar episode followed by several months of fatigue. Temperature is 37.0 C, pulse 112/min, and blood pressure 128/72 mm Hg. There is a fine tremor. The thyroid is slightly enlarged, firm, and nontender, without a bruit. There is no proptosis or pretibial edema. Laboratory studies show suppressed TSH and elevated free T4. Because she is breastfeeding, a radioactive iodine uptake scan is avoided, and Doppler ultrasound is performed instead, showing a hypoechoic gland with decreased blood flow. The endocrinologist explains to the students that this condition causes thyrotoxicosis without increased hormone synthesis, often followed by a hypothyroid phase, and that drugs that block hormone synthesis would not help. Propranolol is started. Laboratory studies are shown.',
 labs:[['TSH','Less than 0.01 uU/mL (0.4-4.0)'],['Free T4','3.1 ng/dL (0.9-1.7)'],['Total T3','188 ng/dL (80-180)'],['T3 to T4 ratio','Low'],['Anti-thyroid peroxidase antibody','Elevated'],['TSH receptor antibody','Negative'],['ESR','14 mm/h (0-20)'],['Thyroglobulin','Elevated'],['Doppler ultrasound','Decreased vascularity'],['Leukocytes','7,400/mm3 (4,500-11,000)']],
 ask:'Which mechanism best explains her thyrotoxicosis?',
 c:[
  ['Placental hCG stimulates the TSH receptor', 'hCG-mediated hyperthyroidism occurs in the first trimester or with molar pregnancy.'],
  ['Granulomatous inflammation after a viral infection', 'Subacute thyroiditis is painful with a high ESR.'],
  ['TSH receptor-stimulating antibodies increase hormone synthesis', 'This describes Graves disease, with high uptake, high blood flow, and positive receptor antibodies.'],
  ['Lymphocytic inflammation disrupts follicles and releases preformed thyroid hormone, so uptake of iodine is low', 'Correct. Postpartum (painless, silent) thyroiditis is a lymphocytic thyroiditis, usually in women with anti-TPO antibodies, presenting 1 to 6 months postpartum. Follicle destruction releases stored hormone and thyroglobulin; synthesis falls, so radioactive iodine uptake and blood flow are low. Thionamides do not help; beta-blockers control symptoms. A hypothyroid phase may follow, and it often recurs after later pregnancies.'],
  ['Surreptitious ingestion of levothyroxine', 'Exogenous hormone suppresses thyroglobulin, which is high here.'],
  ['An autonomous nodule produces excess hormone', 'A toxic adenoma shows a focal nodule with high uptake.'],
  ['A TSH-secreting pituitary adenoma drives the gland', 'TSH would be normal or high, not suppressed.']
 ], a:3,
 k:'Painless (postpartum) thyroiditis: lymphocytic, anti-TPO positive; release of preformed hormone (high thyroglobulin), low RAIU and blood flow, no pain, normal ESR; treat with beta-blocker; hypothyroid phase may follow; recurs.'
},
{
 id:'en162', s:'Endocrine', d:'Pharmacology',
 q:'A 46-year-old man with Cushing disease from an ACTH-secreting pituitary adenoma had transsphenoidal surgery 6 months ago, but cortisol excess persists. He has poorly controlled hypertension, type 2 diabetes, proximal muscle weakness, and recurrent skin infections. Further surgery and radiation are planned, and while awaiting the effects of these treatments, he is started on an oral drug that is also used as an antifungal agent. Temperature is 36.8 C, pulse 86/min, and blood pressure 158/96 mm Hg. He has central obesity, purple striae, and thin skin. Two months later his urine free cortisol is near normal, but he reports breast tenderness and decreased libido, and examination shows enlarged, tender breast tissue under both nipples. His liver enzymes have risen. The endocrinologist explains to the students that the drug inhibits several cytochrome P450 enzymes in the adrenal and gonads, explaining both its benefit and the new findings, and that it also inhibits hepatic drug metabolism, so his other medications must be reviewed. He had no response to a somatostatin analog tried earlier, and he cannot afford a newer drug that his insurance has declined to cover. Laboratory studies are shown.',
 labs:[['24-hour urine free cortisol, before','412 ug/day (less than 50)'],['24-hour urine free cortisol, now','58 ug/day (less than 50)'],['Testosterone, total','182 ng/dL (300-1,000)'],['Estradiol','42 pg/mL (10-40)'],['AST','92 U/L (10-40)'],['ALT','128 U/L (7-56)'],['Bilirubin, total','0.9 mg/dL (0.1-1.2)'],['Potassium','3.9 mEq/L (3.5-5.0)'],['Glucose, fasting','132 mg/dL (70-100)'],['ACTH','98 pg/mL (10-60)']],
 ask:'Which mechanism best explains both the therapeutic effect and the breast enlargement?',
 c:[
  ['Adrenolytic destruction of the zona fasciculata', 'Mitotane is adrenolytic and is used in adrenocortical carcinoma.'],
  ['Dopamine agonism reducing ACTH release', 'Cabergoline is sometimes used but does not cause gynecomastia this way.'],
  ['Blockade of glucocorticoid receptors, raising cortisol levels', 'This is mifepristone, which raises measured cortisol.'],
  ['Androgen receptor antagonism', 'Spironolactone and flutamide block androgen receptors; ketoconazole lowers androgen synthesis.'],
  ['Somatostatin receptor agonism reducing ACTH secretion', 'Pasireotide lowers ACTH and causes hyperglycemia.'],
  ['Inhibition of steroidogenic cytochrome P450 enzymes, including side-chain cleavage, 17,20-lyase, and 11-beta-hydroxylase, lowering cortisol and testosterone', 'Correct. Ketoconazole inhibits fungal 14-alpha-demethylase and, at higher doses, human steroidogenic P450 enzymes (CYP11A1, CYP17, CYP11B1), lowering cortisol and androgens. Reduced testosterone relative to estrogen causes gynecomastia and low libido. It is hepatotoxic and a strong CYP3A4 inhibitor. Related drugs: levoketoconazole, osilodrostat and metyrapone (11-beta-hydroxylase), and mifepristone (glucocorticoid receptor antagonist).'],
  ['Inhibition of aromatase', 'Aromatase inhibition would reduce estrogen and prevent gynecomastia.']
 ], a:5,
 k:'Ketoconazole for Cushing: inhibits steroidogenic P450s (CYP11A1, CYP17, CYP11B1), lowering cortisol and testosterone (gynecomastia, low libido); hepatotoxic; strong CYP3A4 inhibitor.'
},
{
 id:'en163', s:'Endocrine', d:'Genetics',
 q:'A 32-year-old man is referred for mild hypercalcemia found on routine blood testing before a job physical. He has no kidney stones, fractures, abdominal pain, constipation, or mood changes. He takes no supplements, lithium, or thiazide diuretics. His mother and maternal uncle have been told they have high calcium, and his uncle had neck surgery for it that did not lower his calcium. Temperature is 36.7 C, pulse 70/min, and blood pressure 122/76 mm Hg. Examination is normal. Bone density and renal ultrasound are normal. Serum calcium is elevated with a slightly high-normal PTH, magnesium is mildly elevated, and 24-hour urine calcium is low. The endocrinologist calculates the ratio of calcium clearance to creatinine clearance and explains to the students that the condition results from reduced sensitivity of a cell-surface receptor in the parathyroid glands and the thick ascending limb of the kidney, so a higher calcium level is needed to suppress PTH, and the kidney avoids excreting calcium. He advises against surgery and recommends screening of his relatives. Laboratory studies are shown.',
 labs:[['Calcium','10.9 mg/dL (8.5-10.2)'],['Ionized calcium','5.8 mg/dL (4.6-5.3)'],['PTH','58 pg/mL (10-65)'],['Phosphate','2.8 mg/dL (2.5-4.5)'],['Magnesium','2.6 mg/dL (1.7-2.2)'],['25-hydroxyvitamin D','34 ng/mL (30-100)'],['24-hour urine calcium','62 mg/day (100-300)'],['Calcium to creatinine clearance ratio','0.004 (more than 0.02 in hyperparathyroidism)'],['Creatinine','0.9 mg/dL (0.7-1.3)'],['Sestamibi scan','Not done']],
 ask:'Which genetic abnormality best explains this condition?',
 c:[
  ['Loss-of-function mutation of 24-hydroxylase (CYP24A1)', 'This causes high 1,25-dihydroxyvitamin D with hypercalciuria and stones.'],
  ['Germline RET mutation', 'RET causes MEN2 with medullary thyroid cancer and pheochromocytoma.'],
  ['Heterozygous loss-of-function mutation of the calcium-sensing receptor, inherited in an autosomal dominant pattern', 'Correct. Familial hypocalciuric hypercalcemia: inactivating CaSR (a Gq-coupled GPCR) mutation raises the set point for PTH suppression and increases calcium reabsorption in the thick ascending limb. Findings: lifelong mild hypercalcemia, normal or mildly high PTH, low urine calcium (clearance ratio below 0.01), family history, failed parathyroidectomy. Benign; no surgery. Homozygous loss causes neonatal severe hyperparathyroidism.'],
  ['Gain-of-function mutation of the calcium-sensing receptor', 'Activating mutations cause autosomal dominant hypocalcemia with hypercalciuria.'],
  ['Mutation of the PTH receptor (Jansen metaphyseal chondrodysplasia)', 'This causes hypercalcemia with low PTH and skeletal dysplasia.'],
  ['CDC73 (parafibromin) mutation', 'This causes hyperparathyroidism-jaw tumor syndrome, often with parathyroid carcinoma.'],
  ['Germline MEN1 mutation causing parathyroid hyperplasia', 'MEN1 causes primary hyperparathyroidism with high urine calcium and other endocrine tumors.']
 ], a:2,
 k:'Familial hypocalciuric hypercalcemia: autosomal dominant heterozygous inactivating CaSR mutation; mild hypercalcemia, normal/high PTH, low urine calcium (clearance ratio below 0.01); benign, no parathyroidectomy.'
},
{
 id:'rp158', s:'Reproductive', d:'Histology',
 q:'A 66-year-old man is referred after his prostate-specific antigen rose from 3.1 to 6.8 ng/mL over 2 years. He has mild nocturia and a weak urinary stream but no hematuria, bone pain, or weight loss. His brother was diagnosed with prostate cancer at age 62. Temperature is 36.7 C, pulse 72/min, and blood pressure 134/82 mm Hg. Digital rectal examination shows a moderately enlarged prostate with a firm, nontender nodule in the left posterior lobe. MRI shows a suspicious lesion in the left peripheral zone, and transrectal needle biopsies are taken. On review, the pathologist shows the students two areas. In the first, glands of various sizes have papillary infoldings and are lined by tall secretory cells resting on a distinct layer of flattened cells; some lumens contain round, laminated, pink concretions. In the second area, small, crowded glands with straight luminal borders infiltrate between smooth muscle bundles; their cells have enlarged nuclei with prominent nucleoli. Immunostains for high-molecular-weight cytokeratin and p63 are performed. The pathologist explains which normal feature distinguishes benign from malignant glands. He has no history of urinary infections. Laboratory studies are shown.',
 labs:[['PSA, 2 years ago','3.1 ng/mL (less than 4.0)'],['PSA, now','6.8 ng/mL (less than 4.0)'],['Free PSA','9% (more than 25% favors benign)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Alkaline phosphatase','82 U/L (40-130)'],['Hemoglobin','14.2 g/dL (13.5-17.5)'],['Urinalysis','Normal'],['MRI','Left peripheral zone lesion'],['p63 stain, area 1','Positive basal layer'],['p63 stain, area 2','Negative']],
 ask:'Which feature of the glands in the first area indicates benign prostatic tissue?',
 c:[
  ['A single layer of luminal cells only', 'A single layer suggests carcinoma.'],
  ['Absence of the fibromuscular stroma around the glands', 'The prostate has abundant fibromuscular stroma.'],
  ['Stratified squamous lining of the glands', 'Prostatic glands are lined by columnar epithelium.'],
  ['A continuous outer layer of basal cells beneath the luminal secretory cells', 'Correct. Normal and hyperplastic prostate glands have two cell layers: luminal columnar secretory cells (making PSA and acid phosphatase) and an outer basal cell layer (p63 and high-molecular-weight cytokeratin positive), surrounded by fibromuscular stroma. Corpora amylacea (laminated concretions) are common in benign glands. Adenocarcinoma, usually in the peripheral zone, has small infiltrating glands that lack basal cells, with prominent nucleoli; it is graded by Gleason pattern.'],
  ['Prominent nucleoli in the luminal cells', 'Prominent nucleoli suggest carcinoma.'],
  ['Goblet cells in the gland lining', 'Goblet cells are not a feature of the prostate.'],
  ['Positive staining for PSA', 'Both benign and malignant prostatic cells make PSA.']
 ], a:3,
 k:'Prostate glands: luminal secretory cells over basal cells (p63, HMW cytokeratin), fibromuscular stroma, corpora amylacea; carcinoma (peripheral zone) lacks basal cells, has prominent nucleoli, infiltrative small glands.'
},
{
 id:'rp159', s:'Reproductive', d:'Physiology',
 q:'A 34-year-old woman and her partner are undergoing in vitro fertilization because of bilateral tubal blockage from past pelvic inflammatory disease. After ovarian stimulation, oocytes are retrieved and fertilized in the laboratory. One embryo is cultured for 5 days until it forms a fluid-filled cavity with an inner cell mass and an outer cell layer, and the embryo is transferred into her uterus. She takes progesterone supplements. She has no other medical conditions. Temperature is 36.8 C, pulse 76/min, and blood pressure 116/72 mm Hg. Pelvic examination is normal. The reproductive endocrinologist explains to the students that in a natural cycle, fertilization would have occurred in a different location, and that the embryo must hatch from its glycoprotein shell before attaching to the endometrium. A serum pregnancy test is scheduled 9 days after transfer, and a second test is drawn 2 days later. The students are asked which embryonic cells first produce the hormone measured and what that hormone does. Laboratory studies are shown.',
 labs:[['hCG, day 9 after transfer','126 mIU/mL'],['hCG, day 11 after transfer','268 mIU/mL'],['Progesterone','28 ng/mL'],['Estradiol','310 pg/mL'],['TSH','1.6 uU/mL (0.4-4.0)'],['Hemoglobin','12.8 g/dL (12-16)'],['Blood type','A positive'],['Rubella immunity','Immune'],['Endometrial thickness at transfer','10 mm'],['Embryo stage at transfer','Expanded blastocyst']],
 ask:'Which cells first secrete the hormone measured, and what is its main role in early pregnancy?',
 c:[
  ['Corpus luteum; it stimulates follicle growth', 'The corpus luteum makes progesterone, not hCG.'],
  ['Decidual cells; it initiates ovulation', 'Decidual cells make prolactin; ovulation is triggered by an LH surge.'],
  ['Anterior pituitary gonadotrophs; it stimulates the placenta', 'hCG is a placental hormone.'],
  ['Cytotrophoblast; it directly stimulates endometrial gland secretion', 'Cytotrophoblast is the inner layer and does not secrete most of the hCG.'],
  ['Inner cell mass; it stimulates the embryo to grow', 'The inner cell mass forms the embryo proper.'],
  ['Syncytiotrophoblast; it maintains the corpus luteum so progesterone secretion continues', 'Correct. Fertilization normally occurs in the ampulla of the uterine tube. The blastocyst hatches from the zona pellucida and implants around day 6 to 7, when syncytiotrophoblast invades the endometrium and secretes hCG, detectable in serum about 8 days after fertilization and doubling every 2 to 3 days. hCG acts on LH receptors to maintain the corpus luteum (progesterone) until the placenta takes over at 8 to 10 weeks.'],
  ['Hypoblast; it suppresses maternal immune responses', 'The hypoblast forms the yolk sac lining.']
 ], a:5,
 k:'Fertilization in ampulla; blastocyst hatches and implants day 6-7; syncytiotrophoblast secretes hCG (detectable ~day 8, doubles every 2-3 days), which maintains the corpus luteum until the placenta makes progesterone at 8-10 weeks.'
},
{
 id:'rp160', s:'Reproductive', d:'Pathology',
 q:'A 58-year-old woman is evaluated for 2 months of intermittent light vaginal bleeding. Her last menstrual period was 6 years ago. Three years ago she had a lumpectomy and radiation for estrogen receptor-positive breast cancer and has since taken an oral drug daily to reduce the risk of recurrence; she has also had hot flashes since starting it. She has obesity and hypertension. Temperature is 36.8 C, pulse 76/min, and blood pressure 136/84 mm Hg. BMI is 33 kg/m2. Pelvic examination shows a normal cervix and a small, nontender uterus with blood in the vaginal vault. Transvaginal ultrasound shows a thickened endometrium with a focal echogenic lesion and a feeding vessel on Doppler. Hysteroscopy shows a smooth, soft projection from the fundus, which is resected. Histology shows irregularly shaped, dilated endometrial glands in a dense fibrous stroma with thick-walled blood vessels at the base, covered by surface epithelium, without atypia. The oncologist explains to the students that the breast cancer drug acts as an estrogen antagonist in the breast but has a different effect in the uterus, increasing the risk of this lesion and of cancer. She has no history of abnormal Pap tests. Laboratory studies are shown.',
 labs:[['Hemoglobin','12.1 g/dL (12-16)'],['Endometrial thickness','14 mm (4 mm or less postmenopausal)'],['Doppler','Single feeding vessel'],['FSH','68 mIU/mL (postmenopausal range)'],['Estradiol','Less than 20 pg/mL'],['Platelets','248,000/mm3 (150,000-400,000)'],['INR','1.0 (0.8-1.2)'],['TSH','2.0 uU/mL (0.4-4.0)'],['Polyp histology','Benign, no atypia'],['Glucose, fasting','104 mg/dL (70-100)']],
 ask:'Which mechanism best explains the endometrial lesion in this patient?',
 c:[
  ['Progesterone excess from a luteal cyst', 'She is postmenopausal; progesterone opposes endometrial growth.'],
  ['Pure estrogen receptor antagonism in the uterus', 'Tamoxifen acts as an agonist in the endometrium.'],
  ['Trophoblastic proliferation after pregnancy', 'She has not been pregnant recently.'],
  ['Aromatase inhibition lowering estrogen', 'Aromatase inhibitors cause endometrial atrophy, not polyps.'],
  ['Partial estrogen agonist activity of tamoxifen in the endometrium, stimulating endometrial growth', 'Correct. Tamoxifen is a selective estrogen receptor modulator: antagonist in breast, agonist in endometrium and bone. Endometrial agonism causes polyps, hyperplasia, and endometrial carcinoma (and rarely sarcoma). Endometrial polyps are localized overgrowths of glands and stroma with thick-walled vessels, causing postmenopausal or intermenstrual bleeding. Raloxifene lacks endometrial agonism; aromatase inhibitors lower estrogen.'],
  ['Ectopic endometrial tissue within the myometrium', 'This describes adenomyosis.'],
  ['Monoclonal proliferation of smooth muscle', 'This describes a leiomyoma.']
 ], a:4,
 k:'Endometrial polyp: glands and fibrous stroma with thick-walled vessels; abnormal or postmenopausal bleeding; tamoxifen (SERM agonist in endometrium) raises risk of polyps, hyperplasia, and carcinoma; raloxifene does not.'
},
{
 id:'rp161', s:'Reproductive', d:'Pharmacology',
 q:'A 26-year-old woman, gravida 2, para 1, at 30 weeks of gestation comes to the labor unit with regular painful contractions every 5 minutes for 3 hours. Her previous child was born at 33 weeks. She has no fever, vaginal bleeding, or leakage of fluid. Temperature is 36.9 C, pulse 92/min, and blood pressure 118/72 mm Hg. The cervix is dilated 3 cm and 70% effaced. Fetal heart tracing is reassuring. Group B streptococcal culture is pending. Tocolysis is started to delay delivery, magnesium sulfate is given for fetal neuroprotection, and intramuscular betamethasone is given in two doses 24 hours apart. The obstetrician explains to the students that the main benefit of the betamethasone comes from its effects on specific cells in the fetal lungs, and that it also lowers the risk of brain bleeding and bowel injury in the newborn. The pediatric team asks which lung cells are targeted and what product they increase. Laboratory studies are shown.',
 labs:[['Gestational age','30 weeks 2 days'],['Leukocytes','10,800/mm3 (6,000-16,000 in pregnancy)'],['Hemoglobin','11.4 g/dL (11-14)'],['Glucose','96 mg/dL'],['Urinalysis','Negative'],['Fetal fibronectin','Positive'],['Cervical length','14 mm'],['Group B streptococcus','Pending'],['Estimated fetal weight','1,480 g'],['Amniotic fluid index','Normal']],
 ask:'Betamethasone reduces neonatal respiratory distress mainly by which effect?',
 c:[
  ['Inducing type II pneumocytes to increase surfactant synthesis and accelerate lung maturation', 'Correct. Antenatal corticosteroids (betamethasone or dexamethasone, which cross the placenta) given at 24 to 34 weeks when preterm delivery is expected within 7 days induce type II pneumocyte enzymes for dipalmitoylphosphatidylcholine synthesis, thin alveolar walls, and increase lung fluid clearance. They reduce respiratory distress syndrome, intraventricular hemorrhage, necrotizing enterocolitis, and neonatal death. Benefit is greatest 24 hours to 7 days after dosing.'],
  ['Stimulating type I pneumocytes to divide and form new alveoli', 'Type I cells do not divide; type II cells are progenitors.'],
  ['Stimulating club cells to secrete mucus', 'Club cells secrete protective proteins; surfactant is from type II cells.'],
  ['Increasing fetal hemoglobin oxygen affinity', 'Corticosteroids do not change fetal hemoglobin.'],
  ['Relaxing bronchial smooth muscle through beta-2 receptors', 'This is the action of beta-2 agonists.'],
  ['Closing the ductus arteriosus', 'Indomethacin, not corticosteroids, closes the ductus.'],
  ['Suppressing fetal immune responses to prevent infection', 'Steroids do not prevent infection.']
 ], a:0,
 k:'Antenatal corticosteroids (betamethasone) at 24-34 weeks: induce type II pneumocyte surfactant synthesis and lung maturation; reduce RDS, IVH, NEC, and mortality; maximal benefit 24 h to 7 days.'
},
{
 id:'rp162', s:'Reproductive', d:'Microbiology',
 q:'A 31-year-old man is evaluated for painful swelling in the left groin for 2 weeks. About 3 weeks before that, he noticed a small painless bump on the shaft of his penis that healed within a few days. He has had several new male partners in the past 3 months and uses condoms inconsistently. He also reports fever and malaise. Temperature is 38.1 C, pulse 96/min, and blood pressure 124/78 mm Hg. There is a tender, fluctuant mass of matted inguinal nodes on the left, with overlying violaceous skin. A linear depression runs across the mass where the inguinal ligament separates inguinal and femoral nodes. No genital ulcer is currently present. A rectal swab is also obtained because he reports anal discharge and tenesmus. Nucleic acid amplification testing of the rectal swab is positive, and further genotyping identifies an invasive serotype. The infectious disease physician explains to the students that, unlike the serotypes that cause urethritis, this organism infects mononuclear cells and spreads through lymphatics. Doxycycline for 3 weeks is started, and the node is aspirated. He has no history of injection drug use. He received treatment for urethral gonorrhea 2 years ago and tested negative for HIV 6 months ago. Laboratory studies are shown.',
 labs:[['Leukocytes','12,400/mm3 (4,500-11,000)'],['ESR','48 mm/h (0-15)'],['Rectal NAAT','Positive for Chlamydia trachomatis'],['Genotyping','Serovar L2'],['Treponemal antibody','Negative'],['HIV antigen/antibody','Negative'],['Herpes simplex PCR','Negative'],['Gonorrhea NAAT','Negative'],['Node aspirate Gram stain','No organisms'],['Groove sign','Present']],
 ask:'Which feature of this organism best explains its ability to cause this illness?',
 c:[
  ['Spirochete that disseminates through the bloodstream', 'Syphilis causes a painless chancre with nontender nodes; the treponemal test is negative.'],
  ['Obligate intracellular bacterium whose L serovars infect macrophages and spread through lymphatics to regional nodes', 'Correct. Lymphogranuloma venereum is caused by Chlamydia trachomatis serovars L1 to L3: painless papule or ulcer, then painful suppurative inguinal buboes (groove sign), and proctocolitis in men who have sex with men. The infectious elementary body enters cells and becomes a replicating reticulate body. L serovars invade lymphatic tissue and macrophages. Treat with doxycycline for 21 days. Serovars D to K cause urethritis and cervicitis; A to C cause trachoma.'],
  ['Neurotropic DNA virus that establishes latency in sensory ganglia', 'Herpes simplex causes painful vesicles and is PCR negative.'],
  ['Encapsulated gram-negative rod seen as Donovan bodies in macrophages', 'Klebsiella granulomatis causes painless beefy red ulcers without lymphadenopathy.'],
  ['Gram-negative coccobacillus causing painful ulcers with ragged edges', 'Haemophilus ducreyi (chancroid) causes painful ulcers with tender nodes.'],
  ['Gram-negative diplococcus that resists phagocytosis by pili', 'Gonorrhea NAAT is negative.'],
  ['Organism lacking a cell wall that adheres to urethral epithelium', 'Mycoplasma genitalium causes urethritis without buboes.']
 ], a:1,
 k:'Lymphogranuloma venereum: Chlamydia trachomatis L1-L3; transient painless papule, then painful suppurative inguinal nodes (groove sign), proctocolitis; obligate intracellular, invades lymphatics/macrophages; doxycycline 21 days.'
},
{
 id:'rp163', s:'Reproductive', d:'Anatomy',
 q:'A 9-month-old boy is brought for a well-child visit. His parents report that the right side of his scrotum has always looked empty. He was born at 35 weeks of gestation and has otherwise been healthy and growing well. Temperature is 36.8 C, pulse 118/min, and respirations 28/min. The left testis is in the scrotum and normal in size. The right hemiscrotum is small and underdeveloped, and no testis can be brought into it even after warm-up and with the child in a squatting position; a small mobile mass is palpable in the right inguinal canal. The penis is normal with the urethral meatus at the tip. Ultrasound confirms a normal-appearing testis in the inguinal canal. Surgical repair is planned within the next few months. The surgeon explains to the students that descent of the testis depends on a ligament-like cord attached to its lower pole that guides it into the scrotum under the influence of hormones, and that the same structure persists in women in a different form. Laboratory studies are shown.',
 labs:[['Karyotype','46,XY'],['Testosterone (mini-puberty, 2 months)','Normal'],['LH','Normal for age'],['FSH','Normal for age'],['Anti-Mullerian hormone','Normal for age'],['Inhibin B','Normal for age'],['Ultrasound','Right testis in inguinal canal'],['Left testis volume','Normal'],['Hernia sac','Suspected'],['Urinalysis','Normal']],
 ask:'In females, this guiding structure becomes which of the following?',
 c:[
  ['The cardinal ligament', 'This is condensed pelvic connective tissue carrying the uterine vessels.'],
  ['The Gartner duct', 'This is a remnant of the mesonephric duct.'],
  ['The uterine tubes', 'These derive from the paramesonephric ducts.'],
  ['The broad ligament', 'The broad ligament is a peritoneal fold.'],
  ['The labia majora', 'These derive from the labioscrotal swellings, the homolog of the scrotum.'],
  ['The suspensory ligament of the ovary', 'This derives from the cranial suspensory ligament and carries ovarian vessels.'],
  ['The ovarian ligament and the round ligament of the uterus', 'Correct. The gubernaculum connects the lower pole of the gonad to the labioscrotal swelling and guides testicular descent (transabdominal phase by INSL3 and AMH; inguinoscrotal phase by androgens). In females it becomes the ovarian ligament and round ligament of the uterus. Cryptorchidism is more common in preterm infants; orchiopexy at 6 to 18 months reduces infertility and torsion risk and eases cancer detection.']
 ], a:6,
 k:'Gubernaculum: guides testicular descent (INSL3, androgens); female remnant is the ovarian ligament plus round ligament of the uterus; cryptorchidism more common in preterm boys; orchiopexy by 6-18 months.'
},
{
 id:'rp164', s:'Reproductive', d:'Histology',
 q:'A 29-year-old man and his wife are evaluated for infertility after 18 months of regular unprotected intercourse. He has had chronic sinusitis since childhood, but no cough, diarrhea, or poor growth. He has normal libido and erections. Temperature is 36.8 C, pulse 70/min, and blood pressure 120/76 mm Hg. Testes are normal in size and consistency, and the heads of the epididymides are slightly enlarged. Neither vas deferens can be felt in the spermatic cord. Two semen analyses are performed. Transrectal ultrasound shows small, underdeveloped structures that normally lie posterior to the bladder base and join the vas deferens to form the ejaculatory ducts. Genetic testing is ordered. The urologist explains to the students that these paired glands normally produce most of the ejaculate volume, including a sugar used by sperm for energy and alkaline fluid, and are lined by a highly folded mucosa. Sperm retrieval directly from the testis for in vitro fertilization is discussed. Laboratory studies are shown.',
 labs:[['Semen volume','0.6 mL (1.4 or more)'],['Semen pH','6.6 (7.2 or more)'],['Sperm concentration','None seen'],['Semen fructose','Absent'],['Testosterone','540 ng/dL (300-1,000)'],['FSH','5.2 mIU/mL (1.5-12.4)'],['LH','4.8 mIU/mL (1.7-8.6)'],['Sweat chloride','48 mmol/L (less than 30)'],['CFTR testing','F508del and R117H'],['Testicular biopsy','Normal spermatogenesis']],
 ask:'Which structures normally contribute most of the ejaculate volume and its fructose, and are missing or underdeveloped in this man?',
 c:[
  ['Prostate gland, lined by two cell layers', 'The prostate contributes about 25% of volume, with an acidic, PSA-rich fluid lacking fructose.'],
  ['Rete testis, lined by simple cuboidal epithelium', 'The rete testis carries sperm and fluid from the tubules.'],
  ['Seminal vesicles, lined by a highly folded pseudostratified columnar epithelium', 'Correct. Seminal vesicles contribute about 70% of semen volume: alkaline fluid with fructose (sperm energy), semenogelin (coagulation), and prostaglandins. Their mucosa is highly folded, with pseudostratified or simple columnar epithelium containing lipofuscin, and a smooth muscle wall. Congenital bilateral absence of the vas deferens (CFTR mutations) often includes seminal vesicle hypoplasia: low-volume, acidic, fructose-negative azoospermia with normal spermatogenesis.'],
  ['Bulbourethral glands, lined by mucous cells', 'These secrete a small amount of pre-ejaculate mucus.'],
  ['Epididymis, lined by pseudostratified columnar epithelium with stereocilia', 'The epididymis stores and matures sperm but adds little volume.'],
  ['Seminiferous tubules, lined by Sertoli cells', 'Spermatogenesis is normal on biopsy.'],
  ['Urethral glands of Littre', 'These secrete mucus into the penile urethra.']
 ], a:2,
 k:'Seminal vesicles: about 70% of semen, alkaline, fructose, semenogelin; folded mucosa with columnar epithelium. CBAVD (CFTR) causes low-volume, acidic, fructose-negative azoospermia with normal spermatogenesis.'
},
{
 id:'rp165', s:'Reproductive', d:'Physiology',
 q:'A 31-year-old woman, gravida 1, para 0, at 26 weeks of gestation is seen for a routine prenatal visit. She feels well and reports normal fetal movement. Her BMI before pregnancy was 31 kg/m2, and her mother has type 2 diabetes. A glucose challenge test at 24 weeks was abnormal, and a 3-hour oral glucose tolerance test now shows two elevated values. A first-trimester hemoglobin A1c was normal. Temperature is 36.8 C, pulse 86/min, and blood pressure 118/70 mm Hg. Fundal height is 27 cm. The obstetrician explains to the students that insulin resistance normally rises during the second half of pregnancy, mainly because of hormones made by the placenta, and that this shift ensures a steady supply of glucose and amino acids to the fetus while the mother uses more fatty acids for energy. In women whose beta cells cannot compensate, hyperglycemia develops. She is referred for nutrition counseling and glucose monitoring. The students are asked to name the hormone most responsible. She has no history of gestational diabetes. Laboratory studies are shown.',
 labs:[['Glucose challenge, 1 hour','168 mg/dL (less than 140)'],['OGTT fasting','98 mg/dL (less than 95)'],['OGTT 1 hour','192 mg/dL (less than 180)'],['OGTT 2 hour','150 mg/dL (less than 155)'],['OGTT 3 hour','128 mg/dL (less than 140)'],['Hemoglobin A1c, first trimester','5.4% (4.0-5.6)'],['Hemoglobin','11.6 g/dL (11-14)'],['Urinalysis','Glucose trace, protein negative'],['Ultrasound','Fetal growth 70th percentile'],['TSH','1.9 uU/mL (0.4-4.0)']],
 ask:'Which hormone, produced by the syncytiotrophoblast, is mainly responsible for the increased maternal insulin resistance?',
 c:[
  ['Inhibin A', 'Inhibin A suppresses FSH and is a screening marker.'],
  ['Relaxin', 'Relaxin softens connective tissue and has little effect on insulin sensitivity.'],
  ['Human chorionic gonadotropin', 'hCG maintains the corpus luteum and peaks at 8 to 10 weeks.'],
  ['Thyrotropin-releasing hormone', 'TRH is hypothalamic.'],
  ['Prostaglandin E2', 'This helps ripen the cervix.'],
  ['Human placental lactogen', 'Correct. Human placental lactogen (human chorionic somatomammotropin), made by syncytiotrophoblast in proportion to placental mass, rises through the second and third trimesters. It has growth hormone-like and prolactin-like actions: increases maternal insulin resistance and lipolysis, sparing glucose for the fetus, and prepares the breast. Together with placental growth hormone, progesterone, and cortisol, it underlies gestational diabetes in women with limited beta-cell reserve.'],
  ['Oxytocin', 'Oxytocin causes uterine contraction and milk ejection.']
 ], a:5,
 k:'Human placental lactogen: syncytiotrophoblast, rises with placental mass; GH-like anti-insulin effects (insulin resistance, lipolysis) spare glucose for the fetus; drives gestational diabetes when beta cells cannot compensate.'
},
{
 id:'ne168', s:'Neurology', d:'Physiology',
 q:'A 6-year-old boy is brought to the clinic because of episodes during which he sits up in bed about 1 to 2 hours after falling asleep, screams, and appears terrified, with a racing heart, sweating, and dilated pupils. He does not respond to his parents and cannot be comforted, and after several minutes he falls back asleep. In the morning he has no memory of the events. On other nights he has been found walking calmly into the kitchen, with his eyes open but unresponsive. The episodes are more frequent when he is overtired or has a fever. His father had similar episodes as a child. Development and school performance are normal. Temperature is 36.8 C, pulse 92/min, and blood pressure 98/60 mm Hg. Neurologic examination is normal. Because his parents are worried about seizures, an overnight video polysomnogram is performed. During a typical episode, the recording shows a sudden arousal from a sleep stage occupying much of the first third of the night, without epileptiform discharges. The sleep specialist explains to the students how this stage differs from the stage in which vivid dreaming occurs. Results are shown.',
 labs:[['Total sleep time','9.2 hours'],['Episode timing','70-100 minutes after sleep onset'],['EEG before arousal','High-amplitude 0.5-2 Hz waves over more than 20% of epoch'],['Epileptiform discharges','None'],['REM latency','95 minutes'],['REM percent','22%'],['Apnea-hypopnea index','0.6 events/h (less than 1)'],['Periodic limb movements','None'],['Ferritin','48 ng/mL (7-140)'],['Oxygen saturation, minimum','95%']],
 ask:'In which sleep stage do these episodes arise, and which EEG feature defines it?',
 c:[
  ['Relaxed wakefulness, with alpha waves', 'Alpha waves occur with eyes closed while awake.'],
  ['REM sleep, with loss of normal atonia', 'REM sleep behavior disorder causes dream enactment in older adults and synucleinopathies.'],
  ['Active wakefulness, with beta waves', 'Beta waves occur in alert wakefulness.'],
  ['Stage N1, with theta waves', 'N1 is light sleep at sleep onset.'],
  ['REM sleep, with low-voltage sawtooth waves and muscle atonia', 'Nightmares arise in REM and are remembered; REM is concentrated later in the night.'],
  ['Stage N2, with sleep spindles and K-complexes', 'N2 is the most abundant stage overall but is not the source of these events.'],
  ['Stage N3, with high-amplitude, low-frequency delta waves', 'Correct. Sleep terrors and sleepwalking are NREM parasomnias arising from N3 (slow-wave, deep sleep), which is most abundant in the first third of the night and in children. N3 shows delta waves (under 4 Hz, high amplitude); arousal threshold is high, and patients have amnesia for events. Benzodiazepines suppress N3. In contrast, REM has a low-voltage, mixed-frequency (sawtooth) EEG, vivid dreams, and atonia; nightmares arise in REM with recall.']
 ], a:6,
 k:'Sleep stages: awake beta/alpha, N1 theta, N2 spindles and K-complexes, N3 delta (slow-wave; sleepwalking, night terrors, enuresis; early night, children), REM sawtooth with atonia and dreams (nightmares).'
},
{
 id:'ne169', s:'Neurology', d:'Pathology',
 q:'A 16-year-old girl is evaluated for 6 weeks of worsening morning headaches, vomiting, and blurred vision. Over the past week she has had double vision when looking into the distance and difficulty looking upward. She has had no fever, seizures, or head trauma. Temperature is 36.8 C, pulse 58/min, and blood pressure 142/88 mm Hg. Fundoscopy shows bilateral papilledema. Her eyes are deviated slightly downward at rest, upward gaze is limited, pupils react poorly to light but better to near targets, and attempts at upward gaze cause the eyes to jerk backward into the orbits. Strength, sensation, and coordination are normal. MRI shows marked enlargement of both lateral ventricles and the third ventricle with smooth periventricular high signal, while the fourth ventricle is normal in size. A small mass is present at the back of the third ventricle compressing a narrow channel in the midbrain. The neurosurgeon explains to the students that lumbar puncture is dangerous here and plans an endoscopic procedure that makes an opening in the floor of the third ventricle. Laboratory studies are shown.',
 labs:[['Lateral ventricles','Markedly enlarged'],['Third ventricle','Enlarged'],['Fourth ventricle','Normal'],['Periventricular signal','Transependymal edema'],['Serum alpha-fetoprotein','Normal'],['Serum beta-hCG','Normal'],['Sodium','139 mEq/L (136-145)'],['Glucose','88 mg/dL (70-100)'],['Hemoglobin','13.2 g/dL (12-16)'],['Visual acuity','20/40 both eyes']],
 ask:'Where is cerebrospinal fluid flow obstructed?',
 c:[
  ['Arachnoid granulations', 'This causes communicating hydrocephalus with all ventricles enlarged.'],
  ['Central canal of the spinal cord', 'Obstruction here does not enlarge the ventricles.'],
  ['Interventricular foramen of Monro', 'This would enlarge only the lateral ventricle(s), not the third ventricle.'],
  ['Choroid plexus overproduction', 'Choroid plexus papilloma raises production and enlarges all ventricles.'],
  ['Cerebral aqueduct of Sylvius', 'Correct. Dilated lateral and third ventricles with a normal fourth ventricle localize obstruction to the cerebral aqueduct, here compressed by a pineal region mass (also causing Parinaud syndrome: vertical gaze palsy, light-near dissociation, convergence-retraction nystagmus). Noncommunicating (obstructive) hydrocephalus causes raised intracranial pressure; lumbar puncture risks herniation. Endoscopic third ventriculostomy bypasses the aqueduct. Other causes include congenital aqueductal stenosis.'],
  ['Foramina of Luschka and Magendie', 'This would also enlarge the fourth ventricle, as in Dandy-Walker malformation.'],
  ['Superior sagittal sinus thrombosis', 'This impairs absorption and enlarges all ventricles or causes intracranial hypertension.']
 ], a:4,
 k:'Obstructive hydrocephalus: level shown by which ventricles dilate; lateral + third with normal fourth means aqueduct (aqueductal stenosis, pineal tumor with Parinaud syndrome); avoid lumbar puncture; endoscopic third ventriculostomy.'
},
{
 id:'ne170', s:'Neurology', d:'Pharmacology',
 q:'A 49-year-old man who works as an accountant is evaluated for a resting tremor of the right hand that began 1 year ago. The tremor disappears when he reaches for objects and worsens when he is anxious. He has mild slowness when typing but no falls, freezing, cognitive problems, or hallucinations. He has no other medical conditions. Temperature is 36.7 C, pulse 72/min, and blood pressure 126/80 mm Hg. Examination shows a 4- to 5-Hz pill-rolling tremor of the right hand at rest, mild cogwheel rigidity of the right wrist, and slightly reduced finger-tapping speed on the right. Gait and postural reflexes are normal. Because his main problem is tremor and he wishes to delay dopaminergic therapy, he is started on trihexyphenidyl. The neurologist explains to the students that, in the striatum, dopamine and acetylcholine have opposing effects, and that the drug works by correcting an imbalance between them. He warns the patient about side effects such as dry mouth, constipation, and blurred vision, and notes that this drug class is avoided in older adults. His father had a similar tremor beginning in his 60s. He does not drink alcohol, and the tremor does not improve after a glass of wine. Laboratory studies are shown.',
 labs:[['Ceruloplasmin','28 mg/dL (20-40)'],['TSH','1.8 uU/mL (0.4-4.0)'],['Vitamin B12','520 pg/mL (200-900)'],['Creatinine','0.9 mg/dL (0.7-1.3)'],['AST','24 U/L (10-40)'],['ALT','22 U/L (7-56)'],['Glucose','92 mg/dL (70-100)'],['Brain MRI','Normal'],['Dopamine transporter scan','Reduced left putamen uptake'],['Montreal Cognitive Assessment','29/30']],
 ask:'Which mechanism explains how this drug improves his tremor?',
 c:[
  ['Blocks muscarinic receptors in the striatum, reducing the relative excess of cholinergic activity caused by dopamine loss', 'Correct. Loss of nigrostriatal dopamine leaves striatal cholinergic interneurons relatively overactive. Antimuscarinics (trihexyphenidyl, benztropine) restore the balance and mainly improve tremor and rigidity, not bradykinesia. Side effects: dry mouth, constipation, urinary retention, blurred vision, and confusion or hallucinations, so they are avoided in older adults and in dementia.'],
  ['Inhibits catechol-O-methyltransferase in the periphery', 'This describes entacapone.'],
  ['Inhibits peripheral DOPA decarboxylase', 'This describes carbidopa.'],
  ['Converts to dopamine in surviving nigrostriatal neurons', 'This describes levodopa.'],
  ['Blocks NMDA glutamate receptors and increases dopamine release', 'This describes amantadine.'],
  ['Directly stimulates D2 receptors', 'This describes pramipexole and ropinirole.'],
  ['Irreversibly inhibits monoamine oxidase B', 'This describes selegiline and rasagiline.']
 ], a:0,
 k:'Antimuscarinics for Parkinson (trihexyphenidyl, benztropine): block striatal muscarinic receptors to correct cholinergic excess; best for tremor and rigidity in younger patients; avoid in elderly (confusion, retention).'
},
{
 id:'ne171', s:'Neurology', d:'Anatomy',
 q:'A 37-year-old woman with relapsing-remitting multiple sclerosis is evaluated for double vision and facial weakness that began 3 days ago. Images are side by side and worse when she looks to the right. Temperature is 36.8 C, pulse 78/min, and blood pressure 118/74 mm Hg. On attempted rightward gaze, neither eye moves past the midline to the right, while convergence is preserved. Leftward gaze is normal. There is weakness of the entire right side of the face, including the forehead, with inability to close the right eye fully. Hearing, facial sensation, taste, tongue, and palate are normal. Limb strength and sensation are normal. MRI shows a new enhancing lesion in the dorsal tegmentum of the caudal pons on the right, beneath a bulge in the floor of the fourth ventricle. The neurologist explains to the students that one cranial nerve nucleus lies here and that fibers from a second nucleus loop around it, explaining both findings. She is treated with high-dose corticosteroids. The students are asked to identify the structures damaged. Laboratory studies are shown.',
 labs:[['MRI lesion','Right dorsal caudal pons, enhancing'],['CSF oligoclonal bands','Present (known)'],['Glucose','94 mg/dL (70-100)'],['Hemoglobin','13.4 g/dL (12-16)'],['Leukocytes','7,100/mm3 (4,500-11,000)'],['Vitamin B12','610 pg/mL (200-900)'],['Acetylcholine receptor antibody','Negative'],['Audiogram','Normal'],['Taste testing','Normal'],['Visual evoked potentials','Prolonged left (old)']],
 ask:'Which structures are damaged by this lesion?',
 c:[
  ['The right medial longitudinal fasciculus', 'An MLF lesion causes internuclear ophthalmoplegia with failure of adduction, not facial palsy.'],
  ['The right trigeminal motor nucleus in the mid pons', 'This causes jaw weakness and deviation.'],
  ['The right abducens nucleus and the right facial nerve fibers looping around it at the facial colliculus', 'Correct. The abducens nucleus contains motor neurons to the ipsilateral lateral rectus and interneurons projecting through the contralateral MLF to the oculomotor nucleus, so a nuclear lesion causes ipsilateral horizontal gaze palsy (both eyes cannot look toward the lesion). The facial nerve genu loops over it, forming the facial colliculus, so ipsilateral lower motor neuron facial palsy accompanies it. Convergence is spared.'],
  ['The right abducens nerve in the cavernous sinus', 'A nerve lesion affects only the right lateral rectus, not gaze of both eyes.'],
  ['The left frontal eye field', 'Frontal eye field lesions cause gaze deviation, not facial palsy of the forehead.'],
  ['The right oculomotor nucleus in the midbrain', 'This causes ptosis, mydriasis, and down-and-out eye.'],
  ['The right facial nerve at the stylomastoid foramen', 'This causes facial palsy alone.']
 ], a:2,
 k:'Facial colliculus (dorsal caudal pons): abducens nucleus plus facial nerve genu; lesion gives ipsilateral horizontal gaze palsy (nucleus has MLF interneurons) and ipsilateral LMN facial palsy; MS, pontine infarct.'
},
{
 id:'ne172', s:'Neurology', d:'Histology',
 q:'A 7-year-old boy is evaluated for 2 months of morning headaches and vomiting, followed by clumsiness and a wide-based, unsteady gait. His teacher has noticed that he now falls frequently in the playground. Temperature is 36.8 C, pulse 72/min, and blood pressure 118/76 mm Hg. Fundoscopy shows bilateral papilledema. He has truncal ataxia and cannot walk heel to toe, while finger-to-nose testing is only mildly abnormal. MRI shows a solid, enhancing mass in the midline cerebellar vermis filling the fourth ventricle, with enlargement of the lateral and third ventricles. The tumor is resected. Microscopy shows sheets of densely packed small cells with round to oval hyperchromatic nuclei and scant cytoplasm. In many areas the tumor cells form rings around a central zone of pink fibrillary material without a central vessel or lumen. Immunostains are positive for synaptophysin. The neuro-oncologist explains to the students that this tumor has a strong tendency to spread through the cerebrospinal fluid and orders an additional study before planning radiation and chemotherapy. He has no family history of brain tumors or cancer syndromes. His development and growth had been normal before these symptoms, and he has no birthmarks or skin lesions. Laboratory studies are shown.',
 labs:[['Tumor location','Cerebellar vermis, fourth ventricle'],['Histology','Small round blue cells with rosettes around fibrillary centers'],['Synaptophysin','Positive'],['GFAP','Negative in tumor cells'],['Ki-67 index','Very high'],['Molecular subgroup','Non-WNT, non-SHH'],['Sodium','138 mEq/L (136-145)'],['Hemoglobin','12.6 g/dL (11.5-15.5)'],['Postoperative CSF cytology','Pending'],['Ventricles','Lateral and third dilated']],
 ask:'Which additional study is most important before planning treatment?',
 c:[
  ['Urine catecholamine metabolites to detect an adrenal primary', 'Homer Wright rosettes also occur in neuroblastoma, but this tumor is a primary cerebellar tumor.'],
  ['Measurement of serum prolactin', 'Prolactin is used for pituitary tumors.'],
  ['Serum alpha-fetoprotein and beta-hCG to detect germ cell components', 'These are useful for pineal germ cell tumors, not vermian medulloblastoma.'],
  ['MRI of the entire spine with lumbar CSF cytology to detect leptomeningeal drop metastases', 'Correct. Medulloblastoma, an embryonal (primitive neuroectodermal) tumor of the cerebellar vermis in children, shows small round blue cells forming Homer Wright rosettes (cells around neurofibrillary centers, no lumen). It seeds the CSF, producing drop metastases in the spinal cord and cauda equina, so staging requires spine MRI and CSF cytology. Treatment: resection, craniospinal irradiation, chemotherapy. WNT subgroup has the best prognosis.'],
  ['Genetic testing for NF2 to detect bilateral schwannomas', 'NF2 is associated with schwannomas, meningiomas, and ependymomas.'],
  ['Echocardiogram to detect cardiac rhabdomyomas', 'This is screening in tuberous sclerosis.'],
  ['Renal ultrasound to detect cysts and renal cell carcinoma', 'This is part of screening in von Hippel-Lindau disease with hemangioblastoma.']
 ], a:3,
 k:'Medulloblastoma: children, cerebellar vermis, small round blue cells with Homer Wright rosettes (synaptophysin+); compresses fourth ventricle; CSF drop metastases, so stage with spine MRI and CSF cytology; craniospinal radiation.'
},
{
 id:'ne173', s:'Neurology', d:'Physiology',
 q:'A 45-year-old man is evaluated 3 months after recovering from pneumococcal meningitis because his wife reports he has become forgetful and apathetic and has begun to walk with short, shuffling steps. He has had two episodes of urinary incontinence. He has no headache, fever, or vomiting. Temperature is 36.8 C, pulse 74/min, and blood pressure 128/80 mm Hg. He is oriented but slow to respond. Fundoscopy is normal. Gait is broad-based and magnetic, with difficulty lifting his feet. Strength and sensation are normal. MRI shows enlargement of all four ventricles out of proportion to the cortical sulci, with no mass or obstruction within the ventricular system. A lumbar puncture shows a normal opening pressure, and removal of 30 mL of fluid noticeably improves his gait the next day. The neurologist explains to the students where cerebrospinal fluid is made, how it normally flows and leaves the brain, and which step is impaired in this patient. A ventriculoperitoneal shunt is planned. Laboratory studies are shown.',
 labs:[['Opening pressure','16 cm H2O (10-20)'],['CSF leukocytes','2/mm3 (0-5)'],['CSF protein','42 mg/dL (15-45)'],['CSF glucose','62 mg/dL (40-70)'],['CSF culture','No growth'],['Timed walk before tap','22 seconds'],['Timed walk after tap','14 seconds'],['Ventricles','All four enlarged'],['Sodium','139 mEq/L (136-145)'],['Vitamin B12','480 pg/mL (200-900)']],
 ask:'Which step in cerebrospinal fluid circulation is most likely impaired?',
 c:[
  ['Flow through the cerebral aqueduct', 'Aqueductal block spares the fourth ventricle.'],
  ['Absorption through arachnoid granulations into the dural venous sinuses', 'Correct. CSF (about 500 mL/day) is secreted mainly by choroid plexus ependymal cells (Na+/K+-ATPase, carbonic anhydrase), flows from lateral ventricles through the foramina of Monro, third ventricle, aqueduct, fourth ventricle, and foramina of Luschka and Magendie into the subarachnoid space, and is absorbed through arachnoid granulations into the superior sagittal sinus. Meningitis or subarachnoid hemorrhage scars the granulations, causing communicating hydrocephalus, here with the normal-pressure triad (gait, incontinence, cognitive decline).'],
  ['Reabsorption by the choroid plexus', 'The choroid plexus secretes CSF rather than absorbing it.'],
  ['Exit through the foramina of Luschka and Magendie', 'This would be noncommunicating hydrocephalus with raised pressure and no subarachnoid flow.'],
  ['Secretion by the choroid plexus', 'Secretion is not reduced; reduced secretion would not enlarge the ventricles.'],
  ['Production by the ependyma of the central canal', 'The central canal contributes little CSF.'],
  ['Flow through the interventricular foramina', 'This would enlarge only the lateral ventricles.']
 ], a:1,
 k:'CSF: made by choroid plexus, flows lateral ventricles to foramina of Monro, third ventricle, aqueduct, fourth ventricle, Luschka/Magendie to subarachnoid space, absorbed by arachnoid granulations into dural sinuses; post-meningitis scarring causes communicating hydrocephalus.'
},
{
 id:'ne174', s:'Neurology', d:'Pathology',
 q:'A 63-year-old woman is evaluated for rapidly progressive memory loss, confusion, and personality change over 3 months. Her husband says she was managing the household budget normally in the spring but now cannot dress herself. She also has unsteady gait and sudden jerks of her arms, especially when startled by a loud noise. She has no fever, headache, or history of blood transfusion, neurosurgery, or growth hormone injections. Temperature is 36.8 C, pulse 80/min, and blood pressure 130/82 mm Hg. She is disoriented and has prominent startle myoclonus, limb ataxia, and brisk reflexes. Brain MRI diffusion-weighted imaging shows high signal in the cerebral cortex in a ribbon pattern and in the caudate and putamen. EEG shows periodic sharp-wave complexes at about one per second. Cerebrospinal fluid analysis shows normal cells and protein, but a specialized amplification assay is positive. She dies 2 months later. Autopsy shows neuronal loss, gliosis, and many small vacuoles in the gray matter without inflammation. The pathologist explains to the students how the causative agent replicates. She has no family history of dementia or neurologic disease. Testing for thyroid disease, vitamin deficiencies, syphilis, and autoimmune encephalitis is unrevealing. Laboratory studies are shown.',
 labs:[['CSF leukocytes','1/mm3 (0-5)'],['CSF protein','38 mg/dL (15-45)'],['CSF 14-3-3 protein','Positive'],['CSF RT-QuIC','Positive'],['CSF total tau','Markedly elevated'],['EEG','Periodic sharp-wave complexes, 1 Hz'],['TSH','1.6 uU/mL (0.4-4.0)'],['Vitamin B12','440 pg/mL (200-900)'],['Treponemal antibody','Negative'],['Anti-thyroid peroxidase antibody','Negative']],
 ask:'Which mechanism best explains propagation of the disease in her brain?',
 c:[
  ['A slow virus replicates in oligodendrocytes', 'This describes JC virus in progressive multifocal leukoencephalopathy.'],
  ['Extracellular amyloid-beta plaques spread between cortical regions', 'Alzheimer disease progresses over years without periodic sharp waves.'],
  ['Antibodies against neuronal surface receptors cause encephalitis', 'Autoimmune encephalitis shows CSF inflammation.'],
  ['Expanded CAG repeats produce toxic huntingtin', 'Huntington disease is inherited and slowly progressive.'],
  ['A misfolded protein rich in beta-pleated sheet converts normal alpha-helical prion protein into the same abnormal form', 'Correct. Creutzfeldt-Jakob disease: PrPSc (protease-resistant, beta-sheet rich) templates conversion of normal PrPC (alpha-helical, encoded by PRNP), causing spongiform encephalopathy (vacuoles, neuronal loss, gliosis, no inflammation). Features: rapidly progressive dementia, startle myoclonus, ataxia, periodic sharp waves, cortical ribboning on DWI, CSF 14-3-3 and RT-QuIC. Most cases are sporadic; others are familial or acquired (iatrogenic, variant from bovine prions). Prions resist standard sterilization.'],
  ['Defective measles virus persists in neurons', 'This describes subacute sclerosing panencephalitis.'],
  ['Intracellular alpha-synuclein aggregates form Lewy bodies', 'Lewy body dementia progresses more slowly with parkinsonism and hallucinations.']
 ], a:4,
 k:'CJD: prion PrPSc (beta-sheet) converts normal PrPC (alpha-helix); spongiform change without inflammation; rapidly progressive dementia, startle myoclonus, periodic sharp waves, DWI cortical ribboning, CSF 14-3-3 and RT-QuIC.'
},
{
 id:'ne175', s:'Neurology', d:'Pharmacology',
 q:'A 71-year-old woman is evaluated for burning, stabbing pain over the right side of her chest wall that has persisted for 4 months after a rash in the same area healed. Light touch from clothing triggers severe pain. She has had trouble sleeping. She has type 2 diabetes and chronic kidney disease. Temperature is 36.7 C, pulse 76/min, and blood pressure 134/78 mm Hg. There is a band of faint scarring and hypopigmentation over the right T6 dermatome, with allodynia to light brushing. The rest of the examination is normal. Her physician starts an oral medication that was originally designed as a GABA analog but does not act on GABA receptors. The physician explains that the drug binds to a subunit of a channel on presynaptic terminals in the dorsal horn, reducing release of excitatory neurotransmitters. Because of her kidney function, the dose is reduced, and she is warned about dizziness and sleepiness, especially if she takes opioids. The students are asked which molecular target is involved. She lives alone and has had two falls in the past year. She also takes metformin, lisinopril, and atorvastatin, and she drinks no alcohol. Laboratory studies are shown.',
 labs:[['Creatinine','1.8 mg/dL (0.6-1.1)'],['eGFR','28 mL/min/1.73 m2 (more than 60)'],['Hemoglobin A1c','7.2% (4.0-5.6)'],['Sodium','138 mEq/L (136-145)'],['Potassium','4.8 mEq/L (3.5-5.0)'],['AST','20 U/L (10-40)'],['ALT','18 U/L (7-56)'],['Hemoglobin','11.9 g/dL (12-16)'],['Pain score','8 of 10'],['Prior rash','Varicella zoster, T6']],
 ask:'This drug most likely acts by binding to which target?',
 c:[
  ['The alpha-2-delta subunit of presynaptic voltage-gated calcium channels', 'Correct. Gabapentin (and pregabalin) binds alpha-2-delta subunits of voltage-gated calcium channels, reducing calcium entry and release of glutamate and substance P. Uses: postherpetic neuralgia, diabetic neuropathy, partial seizures, fibromyalgia (pregabalin). Excreted unchanged by the kidney, so reduce the dose in CKD. Adverse effects: sedation, dizziness, ataxia, edema; respiratory depression with opioids.'],
  ['Voltage-gated sodium channels, prolonging inactivation', 'This describes carbamazepine, phenytoin, and lamotrigine.'],
  ['Synaptic vesicle protein SV2A', 'This describes levetiracetam.'],
  ['Mu opioid receptors in the dorsal horn', 'This describes opioids, which gabapentin is not.'],
  ['GABA-A receptor chloride channels, increasing opening frequency', 'This describes benzodiazepines.'],
  ['GABA transaminase, blocked irreversibly', 'This describes vigabatrin.'],
  ['T-type calcium channels in thalamic neurons', 'This describes ethosuximide, used in absence seizures.']
 ], a:0,
 k:'Gabapentin/pregabalin: bind alpha-2-delta subunit of presynaptic voltage-gated Ca channels, reducing excitatory transmitter release; postherpetic neuralgia, neuropathy, seizures; renal excretion (dose in CKD); sedation, more respiratory depression with opioids.'
},
{
 id:'ne176', s:'Neurology', d:'Anatomy',
 q:'A 52-year-old woman is evaluated for 6 months of hoarseness, difficulty swallowing liquids, and a pulsing noise in her left ear that keeps time with her heartbeat. She has also noticed that her left shoulder droops and that she has trouble shrugging it. Temperature is 36.8 C, pulse 76/min, and blood pressure 128/80 mm Hg. Otoscopy shows a red, pulsatile mass behind the lower part of the left eardrum. The soft palate deviates to the right when she says ah, the left gag reflex is reduced, and the left vocal cord is immobile on laryngoscopy. There is weakness and atrophy of the left trapezius and sternocleidomastoid. Tongue movements are normal. Facial strength and sensation are normal. CT and MRI show an enhancing mass with a salt-and-pepper appearance expanding one opening in the posterior skull base and eroding its margins. The surgeon explains to the students that three cranial nerves and a major vein pass through this opening, while the nerve to the tongue exits through a separate canal nearby. Laboratory studies are shown.',
 labs:[['Plasma metanephrines','Normal'],['Hemoglobin','13.4 g/dL (12-16)'],['Sodium','140 mEq/L (136-145)'],['Calcium','9.4 mg/dL (8.5-10.2)'],['TSH','1.7 uU/mL (0.4-4.0)'],['Audiogram','Mild left conductive hearing loss'],['Laryngoscopy','Left vocal cord paralysis'],['Imaging','Enhancing mass, salt-and-pepper appearance'],['SDHD testing','Pending'],['Creatinine','0.8 mg/dL (0.6-1.1)']],
 ask:'Through which skull opening do the affected cranial nerves exit?',
 c:[
  ['Foramen magnum', 'This transmits the spinal cord, vertebral arteries, and spinal roots of XI, but not IX and X.'],
  ['Jugular foramen', 'Correct. The jugular foramen transmits cranial nerves IX, X, and XI and the internal jugular vein (sigmoid sinus). A jugular paraganglioma (glomus jugulare) causes pulsatile tinnitus, a vascular retrotympanic mass, and jugular foramen (Vernet) syndrome: loss of gag and palatal deviation away from the lesion (IX, X), hoarseness (recurrent laryngeal X), and trapezius/SCM weakness (XI). The hypoglossal nerve (XII) exits through the hypoglossal canal.'],
  ['Superior orbital fissure', 'This transmits III, IV, V1, and VI.'],
  ['Foramen ovale', 'This transmits V3.'],
  ['Stylomastoid foramen', 'This transmits the facial nerve after it leaves the facial canal.'],
  ['Internal acoustic meatus', 'This transmits CN VII and VIII.'],
  ['Hypoglossal canal', 'This transmits CN XII; tongue movement is normal.']
 ], a:1,
 k:'Jugular foramen: CN IX, X, XI and internal jugular vein; glomus jugulare causes pulsatile tinnitus, retrotympanic mass, loss of gag, hoarseness, trapezius/SCM weakness; XII exits the hypoglossal canal.'
},
{
 id:'ps100', s:'Psychiatry', d:'Behavioral science',
 q:'A 44-year-old man is evaluated for low mood, low energy, and poor concentration for 6 months. Over the past 3 years he applied for more than 60 jobs after his factory closed, attended every interview he was offered, and retrained in two fields, but each attempt ended in rejection. He says, "It does not matter what I do, nothing changes, so why bother." He recently stopped answering calls from a recruiter who offered him an interview and no longer applies for jobs, even for positions he is clearly qualified for. He sleeps 10 hours a night and has lost interest in fishing. He denies thoughts of suicide. Temperature is 36.8 C, pulse 72/min, and blood pressure 126/80 mm Hg. Mental status examination shows a flat affect and slowed speech without psychotic features. His psychiatrist describes to the students a classic animal experiment in which dogs exposed to inescapable shocks later failed to escape shocks that they easily could have avoided, while dogs that could control the shocks escaped normally. She explains that the same concept is used as a model of depression and guides cognitive therapy. His wife says he used to be energetic and optimistic and spent weekends fishing with friends. Screening results are shown.',
 labs:[['PHQ-9 score','18 (moderately severe)'],['GAD-7 score','7'],['Suicide risk screen','Negative'],['AUDIT-C','2'],['TSH','2.1 uU/mL (0.4-4.0)'],['Hemoglobin','14.6 g/dL (13.5-17.5)'],['Vitamin B12','410 pg/mL (200-900)'],['Glucose','92 mg/dL (70-100)'],['Job applications, past 3 years','More than 60'],['Applications, past 3 months','None']],
 ask:'Which concept best explains his current behavior?',
 c:[
  ['Extinction: a behavior stops because it is no longer reinforced', 'Extinction describes stopping a behavior when reinforcement ends; it does not explain failure to act when reward is available again.'],
  ['Negative reinforcement: removing an unpleasant stimulus increases a behavior', 'Negative reinforcement increases a behavior.'],
  ['Displacement: shifting emotion onto a safer target', 'Displacement is a defense mechanism unrelated to this pattern.'],
  ['Habituation: decreased response to a repeated harmless stimulus', 'Habituation concerns repeated neutral stimuli.'],
  ['Identification: adopting traits of another person', 'This defense is unrelated.'],
  ['Secondary gain: benefits from being ill', 'He gains nothing from remaining unemployed.'],
  ['Learned helplessness: repeated uncontrollable failures lead to the belief that actions do not affect outcomes, so the person stops trying even when success is possible', 'Correct. Learned helplessness (Seligman) arises when outcomes seem independent of behavior; the person stops attempting to escape or succeed even when control returns. It models depression (hopelessness, passivity) and is addressed in cognitive behavioral therapy by challenging beliefs about lack of control and scheduling achievable activities.']
 ], a:6,
 k:'Learned helplessness: after uncontrollable aversive events, an organism stops trying to escape or succeed even when control is possible; a model of depression; addressed by CBT.'
},
{
 id:'ps101', s:'Psychiatry', d:'Pharmacology',
 q:'A 17-year-old boy is evaluated for long-standing inattention, disorganization, and impulsivity that have caused failing grades and two car accidents. Symptoms began in early childhood and occur at home, at school, and at work. He had a period of misusing prescription stimulants obtained from a friend last year, and his mother asks for a treatment with no abuse potential. He has no history of tics, heart disease, or seizures. Temperature is 36.8 C, pulse 76/min, and blood pressure 118/72 mm Hg. Examination is normal. The psychiatrist prescribes a nonstimulant medication that selectively blocks reuptake of one neurotransmitter, increasing its levels and those of dopamine in the prefrontal cortex but not in the nucleus accumbens, which explains the low misuse potential. He warns the family about a boxed warning for suicidal thoughts in young people and explains that full benefit takes several weeks. He also notes that the drug is metabolized by CYP2D6 and may raise heart rate and blood pressure, and that rare liver injury has been reported. Laboratory studies are shown.',
 labs:[['Vanderbilt rating, inattention','8 of 9 items'],['Vanderbilt rating, hyperactivity','6 of 9 items'],['Urine drug screen','Negative'],['ECG','Normal sinus rhythm, QTc 410 ms'],['AST','22 U/L (10-40)'],['ALT','20 U/L (7-56)'],['TSH','1.9 uU/mL (0.4-4.0)'],['Hemoglobin','14.8 g/dL (13.5-17.5)'],['PHQ-9 score','4'],['Heart rate','76/min']],
 ask:'Which drug was most likely prescribed, and what is its mechanism?',
 c:[
  ['Modafinil, a wakefulness-promoting agent', 'Modafinil is not approved for ADHD.'],
  ['Bupropion, a norepinephrine and dopamine reuptake inhibitor', 'Bupropion is used off label but lowers the seizure threshold.'],
  ['Atomoxetine, a selective norepinephrine reuptake inhibitor', 'Correct. Atomoxetine blocks the norepinephrine transporter; in prefrontal cortex the NET also clears dopamine, so both rise there, but not in the striatum or nucleus accumbens, giving no abuse potential. It is used for ADHD with substance-use concerns. Adverse effects: suicidal ideation (boxed warning), raised heart rate and blood pressure, GI upset, rare hepatotoxicity; CYP2D6 metabolism (interaction with fluoxetine, paroxetine).'],
  ['Fluoxetine, a selective serotonin reuptake inhibitor', 'SSRIs do not treat ADHD.'],
  ['Guanfacine, an alpha-2A agonist', 'Guanfacine is a nonstimulant but not a reuptake inhibitor.'],
  ['Amphetamine, which reverses monoamine transporters', 'This is a stimulant with misuse potential.'],
  ['Methylphenidate, a dopamine and norepinephrine reuptake blocker', 'This is a stimulant with misuse potential.']
 ], a:2,
 k:'Atomoxetine: selective NE reuptake inhibitor (raises NE and DA in prefrontal cortex, not nucleus accumbens), nonstimulant ADHD drug without abuse potential; boxed warning suicidality; raises HR/BP; CYP2D6; rare hepatotoxicity.'
},
{
 id:'ps102', s:'Psychiatry', d:'Pathology',
 q:'A 68-year-old woman comes to the clinic 7 weeks after her husband of 45 years died suddenly of a heart attack. She cries every day, often when she sees his chair or hears a song they enjoyed. She has trouble falling asleep and has lost 2 kg. Several times she has heard his voice calling her name as she was falling asleep. She says she misses him terribly and sometimes wishes she could be with him, but she has no plans or intent to harm herself. She still enjoys visits from her grandchildren, has resumed her weekly church choir, and laughs when friends share stories about her husband. She does not feel worthless and does not blame herself for his death. She has no history of depression. Temperature is 36.7 C, pulse 76/min, and blood pressure 132/80 mm Hg. Mental status examination shows a sad but reactive affect, linear thought process, and no delusions. Her daughter asks whether she needs an antidepressant. Screening results are shown.',
 labs:[['Time since death','7 weeks'],['PHQ-9 score','9 (mild)'],['Suicide risk screen','Passive wish to be with husband; no plan or intent'],['Guilt or worthlessness','Absent'],['Functioning','Attends choir, sees family'],['TSH','2.4 uU/mL (0.4-4.0)'],['Hemoglobin','12.8 g/dL (12-16)'],['Sodium','139 mEq/L (136-145)'],['Montreal Cognitive Assessment','28/30'],['AUDIT-C','1']],
 ask:'Which of the following is the most appropriate interpretation of her symptoms?',
 c:[
  ['Persistent depressive disorder', 'This requires at least 2 years of symptoms.'],
  ['Adjustment disorder with depressed mood', 'Adjustment disorder is not diagnosed when the reaction is normal bereavement.'],
  ['Prolonged grief disorder; begin targeted psychotherapy', 'This requires at least 12 months after the death in adults.'],
  ['Normal grief; provide support and follow-up without antidepressant therapy', 'Correct. Normal grief includes waves of sadness triggered by reminders, sleep and appetite changes, and brief illusions or hallucinations of the deceased; self-esteem is preserved, positive emotions remain, and function returns. Features suggesting major depression include pervasive anhedonia, worthlessness, guilt unrelated to the loss, psychomotor slowing, active suicidal ideation, or psychosis. Prolonged grief disorder requires persistent yearning causing impairment for at least 12 months in adults.'],
  ['Posttraumatic stress disorder', 'She has no intrusive trauma memories, avoidance, or hyperarousal.'],
  ['Brief psychotic disorder; start an antipsychotic', 'Hearing the voice of the deceased is common in normal grief.'],
  ['Major depressive disorder; start an SSRI', 'She retains enjoyment and self-worth and functions well.']
 ], a:3,
 k:'Normal grief: waves of sadness with reminders, sleep/appetite change, illusions of the deceased; preserved self-esteem and capacity for joy; depression suggested by worthlessness, global anhedonia, active suicidality, psychosis; prolonged grief disorder after 12 months.'
},
{
 id:'ps103', s:'Psychiatry', d:'Behavioral science',
 q:'A developmental psychology class observes three children during a series of tasks. The first child, age 4 years, watches as the examiner pours water from a short, wide glass into a tall, narrow glass and states that the tall glass now has more water. She also says the moon follows her because it wants to play. The second child, age 8 years, watches the same task and states that the amount of water is the same because nothing was added or removed and the water can be poured back. However, when asked a hypothetical question, "If all purple animals can fly, and a dog is purple, can it fly?" he insists that dogs cannot be purple and refuses to answer. The third child, age 14 years, answers the hypothetical question logically and proposes a systematic plan to find which of several variables controls the swing rate of a pendulum. The instructor asks the students to classify each child by stage of cognitive development and to identify the stage of the second child. All three children attend the same school and have no developmental concerns. Each task is administered individually by the same examiner. Observations are summarized.',
 labs:[['Child 1 age','4 years'],['Child 1 conservation','Absent'],['Child 1 reasoning','Egocentric, animistic'],['Child 2 age','8 years'],['Child 2 conservation','Present, explains reversibility'],['Child 2 hypothetical reasoning','Unable'],['Child 3 age','14 years'],['Child 3 hypothetical reasoning','Present'],['Child 3 pendulum task','Systematic testing of variables'],['All children','Typical development']],
 ask:'Which stage of cognitive development best describes the second child?',
 c:[
  ['Latency stage', 'This is a Freudian psychosexual stage.'],
  ['Preoperational stage', 'This describes the 4-year-old, who lacks conservation.'],
  ['Sensorimotor stage', 'This stage ends around age 2 with object permanence.'],
  ['Postconventional morality', 'This is a Kohlberg stage of moral reasoning.'],
  ['Formal operational stage', 'This describes the 14-year-old with hypothetical reasoning.'],
  ['Concrete operational stage', 'Correct. Piaget stages: sensorimotor (0 to 2 years; object permanence), preoperational (2 to 7; symbolic play, egocentrism, animism, no conservation), concrete operational (7 to 11; conservation, reversibility, logic about concrete objects, but not abstract or hypothetical reasoning), and formal operational (11 and older; abstract, hypothetical, deductive reasoning). The 8-year-old shows conservation but cannot reason about hypothetical premises.'],
  ['Industry versus inferiority', 'This is an Erikson psychosocial stage, not a Piaget stage.']
 ], a:5,
 k:'Piaget: sensorimotor (0-2, object permanence), preoperational (2-7, egocentrism, animism, no conservation), concrete operational (7-11, conservation, reversibility), formal operational (11+, abstract and hypothetical reasoning).'
},
{
 id:'ps104', s:'Psychiatry', d:'Pharmacology',
 q:'A 9-year-old boy with attention-deficit/hyperactivity disorder is evaluated because his motor tics have worsened since he began a stimulant 3 months ago. He has frequent eye blinking, shoulder shrugging, and throat clearing, which have been present for more than a year, and he has trouble falling asleep. His attention has improved on the stimulant, but his parents want to stop it. Temperature is 36.8 C, pulse 98/min, and blood pressure 108/66 mm Hg. Examination shows frequent eye blinking and shoulder shrugs. The stimulant is tapered off, and an extended-release drug is started that stimulates receptors on postsynaptic dendritic spines in the prefrontal cortex, strengthening network signaling, and also reduces central sympathetic outflow. The psychiatrist explains that this drug can help both ADHD and tics and warns the parents about daytime sleepiness, low blood pressure, and a dangerous effect if it is stopped suddenly. The students are asked to name the receptor and the risk on abrupt withdrawal. Laboratory studies are shown.',
 labs:[['Vanderbilt rating, inattention','7 of 9 items'],['Yale Global Tic Severity Score','28 (moderate)'],['ECG','Normal sinus rhythm'],['Heart rate on stimulant','98/min'],['Blood pressure on stimulant','108/66 mm Hg'],['TSH','2.0 uU/mL (0.4-4.0)'],['Ferritin','52 ng/mL (7-140)'],['Antistreptolysin O','Normal'],['Hemoglobin','12.9 g/dL (11.5-15.5)'],['Sleep onset latency','About 60 minutes']],
 ask:'Which receptor does this drug act on, and what is the main risk if it is stopped abruptly?',
 c:[
  ['Norepinephrine transporter inhibitor; serotonin syndrome', 'Atomoxetine inhibits NET; withdrawal is not dangerous.'],
  ['GABA-B receptor agonist; withdrawal seizures', 'Baclofen treats spasticity.'],
  ['Alpha-1 receptor antagonist; first-dose syncope', 'Prazosin blocks alpha-1 and is used for nightmares.'],
  ['Alpha-2A adrenergic receptor agonist; rebound hypertension and tachycardia', 'Correct. Guanfacine and clonidine are alpha-2 agonists. Guanfacine is selective for alpha-2A; in the prefrontal cortex it enhances working memory and attention, and both reduce sympathetic outflow. They treat ADHD (alone or with stimulants), tics, and Tourette syndrome. Adverse effects: sedation, hypotension, bradycardia; abrupt discontinuation causes rebound hypertension, so they are tapered.'],
  ['Muscarinic receptor antagonist; urinary retention', 'Antimuscarinics do not treat ADHD.'],
  ['Dopamine D2 receptor antagonist; tardive dyskinesia', 'D2 antagonists treat tics but are not ADHD drugs.'],
  ['Beta-1 receptor antagonist; rebound angina', 'Beta-blockers do not treat ADHD.']
 ], a:3,
 k:'Alpha-2 agonists (guanfacine alpha-2A, clonidine): nonstimulant ADHD drugs, also treat tics; sedation, hypotension, bradycardia; abrupt stop causes rebound hypertension, so taper.'
},
{
 id:'ps105', s:'Psychiatry', d:'Pathology',
 q:'A 58-year-old woman is brought to the clinic by her adult son, who is worried about her beliefs. For the past year she has been convinced that neighbors are pumping poisonous gas through the vents of the house she shares with her 62-year-old sister. The two sisters have taped the vents, stopped using the kitchen, and lived in near isolation for many years. The older sister, who has a long history of schizophrenia, first voiced the belief and is now hospitalized for an unrelated surgery. The younger sister has no history of psychiatric illness, hallucinations, mood symptoms, or substance use. She works part time and functions well outside the home. Temperature is 36.8 C, pulse 72/min, and blood pressure 128/80 mm Hg. Mental status examination shows organized thinking, a fixed belief about the gas, and no hallucinations, disorganized speech, or negative symptoms. Over the 3 weeks her sister is hospitalized, she begins to say she is no longer sure about the gas. The psychiatrist explains to the students how this pattern is classified under current criteria and which intervention is usually most effective. She says she has never doubted her sister, who has always made decisions for both of them. Results are shown.',
 labs:[['Duration of belief','1 year'],['Hallucinations','None'],['Disorganized speech','None'],['Negative symptoms','None'],['Mood episodes','None'],['Urine drug screen','Negative'],['TSH','1.8 uU/mL (0.4-4.0)'],['MRI brain','Normal'],['Montreal Cognitive Assessment','29/30'],['Belief after 3 weeks apart','Weakening']],
 ask:'Which of the following best describes this condition and its most effective initial treatment?',
 c:[
  ['Conversion disorder; reassure', 'She has no neurologic symptoms.'],
  ['Paranoid personality disorder; begin psychodynamic therapy', 'Paranoid personality lacks a fixed delusion.'],
  ['Schizophrenia; begin a long-acting injectable antipsychotic', 'She lacks hallucinations, disorganization, and negative symptoms.'],
  ['Brief psychotic disorder; observe for remission within 1 month', 'Her belief has lasted 1 year.'],
  ['Schizoaffective disorder; start a mood stabilizer and antipsychotic', 'She has no mood episodes.'],
  ['Obsessive-compulsive disorder with poor insight; start an SSRI', 'She does not have obsessions or compulsions.'],
  ['Shared delusion (folie a deux), classified as delusional disorder; separating her from the primary person often leads to improvement', 'Correct. Shared psychotic features: a person in a close, isolated relationship adopts the delusion of a dominant partner with a psychotic disorder. DSM-5 classifies it as delusional disorder (or other specified psychotic disorder). Separation from the primary person often causes the belief to fade; antipsychotics may be added if it persists. The primary person is treated for the underlying illness.']
 ], a:6,
 k:'Shared psychotic features (folie a deux): a dependent partner adopts the delusion of a dominant partner with psychosis; DSM-5 delusional disorder; separation often resolves it.'
},
{
 id:'ms133', s:'Musculoskeletal', d:'Genetics',
 q:'A couple comes for genetic counseling before planning their first pregnancy. Both partners have achondroplasia. The 31-year-old woman is 125 cm tall, and the 34-year-old man is 131 cm tall. Each has the same heterozygous point mutation in a receptor gene, confirmed by testing in childhood. Each has a short-limbed short stature with a normal trunk, a large head with frontal bossing, and trident hands. The woman had surgery for spinal stenosis last year. Both of their own parents were of average height. They ask what outcomes are possible for their children and whether the mutations they carry are likely to have been inherited. Temperature in the woman is 36.8 C, pulse 72/min, and blood pressure 118/74 mm Hg. Examination confirms the features described. The geneticist draws a Punnett square and explains to the students that one possible genotype is usually lethal soon after birth because of a very small chest and severe narrowing at the base of the skull, and explains why most affected people are born to parents of average height. Results are shown.',
 labs:[['Woman: FGFR3','c.1138G>A heterozygous'],['Man: FGFR3','c.1138G>A heterozygous'],['Woman: parents','Average height'],['Man: parents','Average height'],['Woman: height','125 cm'],['Man: height','131 cm'],['Woman: spinal stenosis','Lumbar, repaired'],['Man: spinal stenosis','None'],['Woman: karyotype','46,XX'],['Man: karyotype','46,XY']],
 ask:'Which statement best describes the possible outcomes of each pregnancy for this couple?',
 c:[
  ['Risk is close to that of the general population because their mutations were new', 'New mutations in the parents are still transmitted to offspring with 50% risk each.'],
  ['50% achondroplasia and 50% average stature, with no lethal risk', 'This applies to one affected parent and one unaffected parent.'],
  ['All sons affected and all daughters carriers', 'This pattern describes X-linked inheritance.'],
  ['25% achondroplasia, 50% carriers, 25% unaffected', 'Achondroplasia is not autosomal recessive; there are no unaffected carriers.'],
  ['25% average stature, 50% heterozygous achondroplasia, and 25% homozygous, usually lethal skeletal dysplasia', 'Correct. Achondroplasia is autosomal dominant: a gain-of-function FGFR3 mutation (G380R) inhibits chondrocyte proliferation in growth plates, impairing endochondral ossification. Two heterozygous parents have 25% risk of homozygous disease (lethal, small thorax and foramen magnum stenosis), 50% heterozygous, and 25% unaffected. About 80% of cases are new mutations from the father (associated with advanced paternal age).'],
  ['100% achondroplasia, because both parents are affected', 'Each parent passes either the normal or the mutant allele.'],
  ['Outcome depends on which parent transmits the allele because of imprinting', 'FGFR3 is not imprinted.']
 ], a:4,
 k:'Achondroplasia: autosomal dominant FGFR3 gain of function; most are new paternal mutations (advanced paternal age); two affected parents: 25% lethal homozygous, 50% affected, 25% unaffected.'
},
{
 id:'ms134', s:'Musculoskeletal', d:'Immunology',
 q:'A 46-year-old woman is evaluated for 4 months of pain and swelling in the small joints of both hands and both wrists, with 90 minutes of morning stiffness. She has smoked 25 pack-years. She has had no rash, oral ulcers, or eye symptoms. Temperature is 37.1 C, pulse 84/min, and blood pressure 126/78 mm Hg. Examination shows warm, swollen, tender metacarpophalangeal and proximal interphalangeal joints and wrists bilaterally, with sparing of the distal interphalangeal joints. Hand radiographs show periarticular osteopenia and early marginal erosions. Two antibody tests are positive. The rheumatologist explains to the students that one antibody is also found in some healthy older adults and in other chronic infections and diseases, while the other is directed against proteins whose arginine residues have been modified by a calcium-dependent enzyme activated in the lungs of smokers, and is much more specific and predictive of erosive disease. Methotrexate is started. The students are asked to describe the first antibody. Laboratory studies are shown.',
 labs:[['Rheumatoid factor','148 IU/mL (less than 14)'],['Anti-cyclic citrullinated peptide antibody','312 U/mL (less than 20)'],['ESR','52 mm/h (0-20)'],['C-reactive protein','3.4 mg/dL (less than 0.5)'],['Antinuclear antibody','Negative'],['Hemoglobin','11.2 g/dL (12-16)'],['Platelets','448,000/mm3 (150,000-400,000)'],['Hepatitis C antibody','Negative'],['Uric acid','4.6 mg/dL (2.5-6.0)'],['Creatinine','0.7 mg/dL (0.6-1.1)']],
 ask:'The less specific antibody in this patient is best described as which of the following?',
 c:[
  ['An IgM antibody directed against the Fc portion of IgG', 'Correct. Rheumatoid factor is usually IgM against the Fc region of IgG, forming immune complexes; it is sensitive but not specific (Sjogren syndrome, hepatitis C with cryoglobulinemia, endocarditis, older adults). Anti-CCP antibodies target citrullinated peptides (arginine converted to citrulline by peptidylarginine deiminase, promoted by smoking and HLA-DR4 shared epitope); they are highly specific, appear early, and predict erosions.'],
  ['An IgE antibody against joint collagen', 'IgE is not involved.'],
  ['An IgG antibody against citrullinated vimentin and fibrinogen', 'This describes anti-CCP, the more specific antibody.'],
  ['An IgG antibody against double-stranded DNA', 'This is specific for lupus.'],
  ['An IgA antibody against tissue transglutaminase', 'This is the celiac disease marker.'],
  ['An IgG antibody against neutrophil proteinase 3', 'This is c-ANCA.'],
  ['An IgM antibody against cardiolipin', 'This is an antiphospholipid antibody.']
 ], a:0,
 k:'Rheumatoid factor: IgM against Fc of IgG; sensitive, not specific (Sjogren, HCV, endocarditis, elderly). Anti-CCP: against citrullinated proteins (PAD enzyme, smoking, HLA-DR4); specific, early, predicts erosions.'
},
{
 id:'ms135', s:'Musculoskeletal', d:'Microbiology',
 q:'A 67-year-old man who gardens is brought to the emergency department with jaw stiffness and difficulty swallowing for 2 days, followed by painful spasms of his back and abdominal muscles. Ten days ago he stepped on a rusty nail through his garden shoe and cleaned the wound himself. He cannot recall his last vaccination. Temperature is 37.8 C, pulse 118/min, respirations 22/min, and blood pressure 162/94 mm Hg. He is alert. He cannot open his mouth more than 1 cm, has a fixed, sardonic grin, and has rigid abdominal and back muscles. Touching him or making loud noises triggers painful generalized spasms with arching of the back. He sweats profusely. The puncture wound on the sole has a small area of necrotic tissue. Cultures are not useful. The infectious disease physician explains to the students that the toxin travels by retrograde axonal transport to the spinal cord, and that its action on certain interneurons explains the clinical picture. He is admitted to the intensive care unit. Laboratory studies are shown.',
 labs:[['Leukocytes','12,800/mm3 (4,500-11,000)'],['Creatine kinase','1,840 U/L (40-150)'],['Calcium','9.2 mg/dL (8.5-10.2)'],['Magnesium','1.9 mg/dL (1.7-2.2)'],['Glucose','128 mg/dL (70-100)'],['Strychnine screen','Negative'],['Wound culture','Mixed flora'],['Creatinine','1.2 mg/dL (0.7-1.3)'],['Arterial pH','7.36 (7.35-7.45)'],['Last tetanus vaccine','Unknown']],
 ask:'Which mechanism explains his muscle rigidity and spasms?',
 c:[
  ['Toxin increases cAMP in neurons', 'This is cholera and pertussis toxin.'],
  ['Toxin is a phospholipase causing myonecrosis', 'Clostridium perfringens alpha toxin causes gas gangrene.'],
  ['Toxin cleaves synaptobrevin in inhibitory interneurons, preventing release of GABA and glycine onto motor neurons', 'Correct. Tetanospasmin, from Clostridium tetani (spore-forming anaerobic gram-positive rod in soil), enters motor nerve terminals, travels retrograde to the spinal cord and brainstem, and cleaves synaptobrevin (a SNARE protein) in Renshaw cells and other inhibitory interneurons, blocking GABA and glycine release. Results: trismus, risus sardonicus, opisthotonus, spasms, autonomic instability. Treat with human tetanus immune globulin, wound debridement, metronidazole, benzodiazepines, and vaccine.'],
  ['Toxin acts as a superantigen activating T cells', 'Superantigens cause toxic shock.'],
  ['Antibodies block acetylcholine receptors', 'This is myasthenia gravis.'],
  ['Toxin blocks acetylcholine release at the neuromuscular junction', 'This is botulinum toxin, which causes flaccid paralysis.'],
  ['Toxin inactivates elongation factor 2', 'This is diphtheria and Pseudomonas exotoxin A.']
 ], a:2,
 k:'Tetanus: Clostridium tetani tetanospasmin travels retrograde to spinal cord, cleaves synaptobrevin in inhibitory interneurons (no GABA/glycine), causing trismus, risus sardonicus, opisthotonus; treat with TIG, debridement, metronidazole, benzodiazepines, vaccine.'
},
{
 id:'ms136', s:'Musculoskeletal', d:'Anatomy',
 q:'A 28-year-old professional golfer is evaluated for pain in the base of the left palm for 3 weeks, which began when he struck the ground hard while swinging a club. His grip feels weak, and he has noticed tingling in his little finger and the ulnar half of his ring finger. Temperature is 36.7 C, pulse 64/min, and blood pressure 118/72 mm Hg. There is point tenderness over the hypothenar eminence about 2 cm distal and radial to the pisiform. Sensation is reduced on the palmar surface of the little finger and ulnar half of the ring finger, but sensation over the dorsal ulnar hand is normal. He has weakness of finger abduction and adduction and a positive Froment sign. Flexion of the distal joint of the little finger is normal. Standard wrist radiographs are normal, but a carpal tunnel view and CT show a fracture through a hook-shaped bony process. The hand surgeon explains to the students that this bony process forms one boundary of a canal through which a nerve and artery pass, explaining his symptoms. He is right-handed but grips with both hands. Laboratory studies are shown.',
 labs:[['Carpal tunnel view','Fracture of hook'],['CT','Nonunited fracture through hook'],['Nerve conduction','Ulnar slowing across wrist'],['Dorsal ulnar sensory response','Normal'],['First dorsal interosseous EMG','Denervation changes'],['Allen test','Delayed ulnar refill'],['Hemoglobin','15.0 g/dL (13.5-17.5)'],['Uric acid','5.1 mg/dL (3.4-7.0)'],['C-reactive protein','0.2 mg/dL (less than 0.5)'],['Glucose','88 mg/dL (70-100)']],
 ask:'Which nerve is affected, and in which canal is it compressed?',
 c:[
  ['Median nerve in the carpal tunnel', 'Median compression causes thenar weakness and radial-sided numbness.'],
  ['Recurrent branch of the median nerve', 'This affects thenar muscles only.'],
  ['Deep branch of the radial nerve in the supinator', 'This causes finger drop without sensory loss.'],
  ['Superficial radial nerve at the wrist', 'This causes dorsal radial hand numbness.'],
  ['Ulnar nerve in the cubital tunnel', 'Cubital tunnel compression would also affect dorsal ulnar sensation and FDP to the little finger.'],
  ['Ulnar nerve in Guyon canal', 'Correct. The hook of the hamate and the pisiform bound Guyon canal, through which the ulnar nerve and artery pass. Hook of hamate fractures (golf, baseball, racquet sports) injure the deep and superficial branches: intrinsic weakness (interossei, adductor pollicis, Froment sign) and palmar sensory loss of the little and ulnar ring fingers. Dorsal sensation is spared because the dorsal cutaneous branch leaves proximal to the wrist; FDP to the little finger is spared because it is supplied in the forearm.'],
  ['Anterior interosseous nerve in the forearm', 'This causes weakness of thumb and index flexion without sensory loss.']
 ], a:5,
 k:'Hook of hamate fracture (golf, baseball): ulnar nerve and artery in Guyon canal; intrinsic weakness, palmar ulnar sensory loss; dorsal sensation and FDP spared (branches leave proximally).'
},
{
 id:'ms137', s:'Musculoskeletal', d:'Histology',
 q:'A 63-year-old man is evaluated for a swollen right knee for 3 weeks. He has had osteoarthritis of both knees for years, and the swelling began after a long hike. He has no fever, rash, or history of gout. Temperature is 36.8 C, pulse 76/min, and blood pressure 134/82 mm Hg. The right knee has a moderate effusion with mild warmth, crepitus, and reduced flexion. Arthrocentesis yields 40 mL of clear, pale yellow, highly viscous fluid that forms a long string between the fingers. The fluid is sent for analysis. Later, a synovial biopsy taken during arthroscopy is shown to students at a teaching conference. The lining is one to three cells thick and rests directly on loose, highly vascular connective tissue without a basement membrane. The pathologist explains that two populations of lining cells exist: one derived from bone marrow that removes debris and another that resembles fibroblasts. The students are asked which lining cells produce the component responsible for the high viscosity of the fluid. He has no history of trauma, and he takes acetaminophen as needed. He is otherwise healthy and active. Laboratory studies are shown.',
 labs:[['Synovial fluid appearance','Clear, pale yellow'],['Synovial fluid viscosity','High, long string sign'],['Synovial leukocytes','620/mm3 (less than 200 normal; less than 2,000 noninflammatory)'],['Neutrophils','18%'],['Crystals','None'],['Gram stain','No organisms'],['Glucose, synovial','Similar to serum'],['Protein, synovial','2.1 g/dL'],['Knee radiograph','Joint space narrowing, osteophytes'],['ESR','12 mm/h (0-20)']],
 ask:'Which cells produce the main component responsible for the viscosity of synovial fluid?',
 c:[
  ['Plasma cells in the subintima, which secrete immunoglobulins', 'Immunoglobulins do not provide viscosity.'],
  ['Type B (fibroblast-like) synoviocytes, which secrete hyaluronan and lubricin', 'Correct. The synovial membrane has an intima of 1 to 3 cell layers without a basement membrane: type A macrophage-like synoviocytes (bone marrow derived, phagocytic) and type B fibroblast-like synoviocytes, which secrete hyaluronic acid (viscosity, shock absorption) and lubricin (boundary lubrication). Synovial fluid is an ultrafiltrate of plasma plus these products. Inflammation degrades hyaluronan and lowers viscosity.'],
  ['Osteoblasts, which secrete osteoid', 'Osteoblasts form bone.'],
  ['Chondrocytes in the articular cartilage, which secrete type I collagen', 'Chondrocytes make type II collagen and aggrecan in cartilage.'],
  ['Mast cells in the subintima, which secrete heparin', 'Heparin is not the main component of synovial fluid.'],
  ['Type A (macrophage-like) synoviocytes, which secrete hyaluronan', 'Type A cells are phagocytic and do not mainly secrete hyaluronan.'],
  ['Endothelial cells of synovial capillaries, which secrete mucin', 'Endothelium allows plasma ultrafiltration but does not make hyaluronan.']
 ], a:1,
 k:'Synovium: intima 1-3 cells thick, no basement membrane; type A synoviocytes are macrophage-like, type B fibroblast-like secrete hyaluronan (viscosity) and lubricin; inflammation lowers viscosity.'
},
{
 id:'ms138', s:'Musculoskeletal', d:'Physiology',
 q:'In a physiology laboratory, students compare isolated strips of three muscle types from an experimental animal: a skeletal muscle from the limb, ventricular muscle from the heart, and smooth muscle from the urinary bladder. Each strip is placed in a bath, and the investigators measure contraction after electrical stimulation or an agonist while changing conditions. In the first experiment, removal of calcium from the bath abolishes contraction of the cardiac strip within seconds, but the skeletal strip continues to contract normally for several minutes. In the second experiment, a peptide that binds troponin C and blocks its calcium-binding site is added; it abolishes contraction in two of the strips but does not affect the third. In the third experiment, an inhibitor of an enzyme that phosphorylates the regulatory light chain of myosin is added, which abolishes contraction only in the same third strip. The instructor asks the students to explain these results using the molecular regulation of contraction in each muscle type. Each strip is kept at body temperature in an oxygenated physiological salt solution. Results are summarized.',
 labs:[['Experiment 1: zero bath calcium, skeletal','Contraction preserved'],['Experiment 1: zero bath calcium, cardiac','Contraction abolished'],['Experiment 2: troponin C blocker, skeletal','Abolished'],['Experiment 2: troponin C blocker, cardiac','Abolished'],['Experiment 2: troponin C blocker, bladder','Unchanged'],['Experiment 3: light-chain kinase inhibitor, skeletal','Unchanged'],['Experiment 3: light-chain kinase inhibitor, cardiac','Unchanged'],['Experiment 3: light-chain kinase inhibitor, bladder','Abolished'],['Striations, skeletal and cardiac','Present'],['Striations, bladder','Absent']],
 ask:'Which statement best explains the results in the bladder smooth muscle?',
 c:[
  ['Contraction occurs without calcium through ATP alone', 'Smooth muscle contraction requires a rise in calcium.'],
  ['Calcium binds calmodulin, which activates myosin light-chain kinase to phosphorylate myosin and permit cross-bridge cycling; troponin is absent', 'Correct. Smooth muscle lacks troponin; calcium-calmodulin activates MLCK, which phosphorylates the myosin regulatory light chain (myosin phosphatase relaxes). Skeletal muscle uses troponin C and calcium released from the sarcoplasmic reticulum by mechanical coupling of DHP receptors to RyR1, so it does not depend on extracellular calcium. Cardiac muscle needs calcium-induced calcium release triggered by L-type channel influx, so zero bath calcium abolishes contraction.'],
  ['Calcium binds troponin C and moves tropomyosin away from myosin-binding sites on actin', 'This describes skeletal and cardiac muscle.'],
  ['Phosphorylation of actin by protein kinase A triggers contraction', 'PKA phosphorylation of MLCK reduces smooth muscle contraction.'],
  ['Contraction requires calcium-induced calcium release triggered by L-type channel influx', 'This describes cardiac muscle.'],
  ['Contraction depends on direct mechanical coupling of DHP receptors to ryanodine receptors', 'This describes skeletal muscle excitation-contraction coupling.'],
  ['Calcium binds tropomyosin directly to expose actin sites', 'Tropomyosin does not bind calcium.']
 ], a:1,
 k:'Muscle regulation: skeletal (troponin C; DHP-RyR1 mechanical coupling; no need for extracellular Ca), cardiac (troponin C; Ca-induced Ca release from L-type influx), smooth (no troponin; Ca-calmodulin activates MLCK to phosphorylate myosin light chain).'
},
{
 id:'ms139', s:'Musculoskeletal', d:'Pathology',
 q:'A 52-year-old woman is evaluated for progressive difficulty climbing stairs, rising from a chair, and lifting groceries onto shelves over 4 months. She has also developed a dry cough and shortness of breath when walking, and the skin on the sides of her fingers has become rough and cracked. She has no rash on her face or eyelids, and no muscle pain at rest. She takes no statins or other medications. Temperature is 37.2 C, pulse 88/min, respirations 20/min, and blood pressure 126/80 mm Hg. Strength is 4/5 in the hip flexors, deltoids, and neck flexors, with normal distal strength, normal reflexes, and normal sensation. Fine crackles are heard at both lung bases. Muscle biopsy shows inflammatory cells surrounding and invading individual non-necrotic muscle fibers within the endomysium, without perifascicular atrophy or rimmed vacuoles. Chest CT shows bilateral basilar reticular opacities. The rheumatologist explains to the students the type of immune cell invading the fibers and the antibody responsible for her lung and skin findings, and recommends screening for cancer. She has no history of cancer and is up to date on screening. Her mother had rheumatoid arthritis, and she has no family history of muscle disease. Laboratory studies are shown.',
 labs:[['Creatine kinase','4,860 U/L (40-150)'],['Aldolase','24 U/L (less than 8)'],['AST','112 U/L (10-40)'],['ALT','98 U/L (7-56)'],['Antinuclear antibody','Positive, cytoplasmic'],['Anti-Jo-1 antibody','Positive'],['Anti-HMGCR antibody','Negative'],['TSH','2.2 uU/mL (0.4-4.0)'],['EMG','Short, small, polyphasic potentials with fibrillations'],['DLCO','58% of predicted']],
 ask:'Which immune cell is mainly responsible for muscle fiber injury in this patient?',
 c:[
  ['CD8+ cytotoxic T lymphocytes invading MHC class I-expressing muscle fibers in the endomysium', 'Correct. Polymyositis: symmetric proximal weakness, high CK and aldolase, myopathic EMG, endomysial CD8+ T-cell invasion of fibers that upregulate MHC class I. Anti-Jo-1 (histidyl-tRNA synthetase) defines antisynthetase syndrome: interstitial lung disease, mechanic hands, arthritis, Raynaud. Dermatomyositis is CD4+ and complement-mediated perimysial and perivascular injury with perifascicular atrophy. Screen for malignancy; treat with steroids.'],
  ['Neutrophils responding to bacterial infection of muscle', 'Pyomyositis is a focal abscess.'],
  ['Macrophages removing necrotic fibers without lymphocytes after anti-HMGCR antibodies', 'Immune-mediated necrotizing myopathy shows necrosis with few lymphocytes; anti-HMGCR is negative.'],
  ['Antibodies against acetylcholine receptors', 'Myasthenia gravis causes fatigable weakness with normal CK.'],
  ['CD4+ T cells and complement deposits around perimysial blood vessels', 'This describes dermatomyositis with perifascicular atrophy.'],
  ['Eosinophils releasing major basic protein', 'Eosinophilic myositis is rare and parasitic or idiopathic.'],
  ['IgE-coated mast cells degranulating in muscle', 'Type I hypersensitivity is not involved.']
 ], a:0,
 k:'Polymyositis: endomysial CD8+ T cells attack MHC I-expressing fibers; proximal weakness, high CK; anti-Jo-1 antisynthetase syndrome (ILD, mechanic hands); dermatomyositis is CD4/complement perivascular with perifascicular atrophy.'
},
{
 id:'sk93', s:'Skin', d:'Genetics',
 q:'A 24-year-old man with a lifelong blistering skin disease is evaluated for a nonhealing wound on his left shin that has grown over 3 months and now bleeds easily. Since birth, minor friction has caused blisters that heal with scarring and small white cysts. Over the years his fingers and toes have fused into mitten-like hands, and he has had repeated dilation of esophageal strictures. His parents, who are first cousins, are unaffected, and a younger sister has the same disease. Temperature is 36.9 C, pulse 92/min, and blood pressure 112/70 mm Hg. BMI is 17 kg/m2. There are widespread atrophic scars, milia, absent nails, and fusion of the digits. On the left shin is a 4-cm ulcer with raised, rolled, firm edges and a friable, granular base. A tender lymph node is palpable in the left groin. Biopsies of the ulcer edge are taken. A skin biopsy from childhood had shown a split beneath the basement membrane, with absent staining for a structural protein that forms the anchoring fibrils. The dermatologist explains to the students the most important long-term complication of this disease. He works from home as a graphic designer. Laboratory studies are shown.',
 labs:[['Childhood biopsy split level','Sublamina densa'],['Anchoring fibril protein stain','Absent'],['Gene testing','COL7A1, biallelic null mutations'],['Hemoglobin','9.2 g/dL (13.5-17.5)'],['Ferritin','12 ng/mL (24-336)'],['Albumin','2.9 g/dL (3.5-5.0)'],['Zinc','52 ug/dL (60-120)'],['Ulcer edge biopsy','Keratinizing squamous cell carcinoma'],['Inguinal node','Enlarged, tender'],['Creatinine','0.6 mg/dL (0.7-1.3)']],
 ask:'Which genetic defect and associated complication best fit this patient?',
 c:[
  ['Dominant-negative keratin 5 or 14 mutation, with a high risk of basal cell carcinoma', 'Keratin 5/14 defects cause EB simplex with intraepidermal splits that heal without scarring.'],
  ['Filaggrin loss of function, with eczema herpeticum', 'Filaggrin defects cause ichthyosis vulgaris and atopic dermatitis.'],
  ['Recessive loss of type VII collagen, with a high risk of aggressive cutaneous squamous cell carcinoma in chronic wounds', 'Correct. Recessive dystrophic epidermolysis bullosa (biallelic COL7A1 null mutations) eliminates anchoring fibrils, causing sublamina densa blistering with scarring, milia, pseudosyndactyly, esophageal strictures, anemia, and malnutrition. Chronic wounds and scarring create a fibrotic microenvironment, and aggressive, metastasizing squamous cell carcinoma is the leading cause of death in early adulthood. Dominant dystrophic EB (dominant-negative COL7A1 missense) is milder.'],
  ['Autoantibodies against type VII collagen, with associated inflammatory bowel disease', 'Epidermolysis bullosa acquisita is acquired and autoimmune, not familial.'],
  ['Loss of desmoglein 3, with oral erosions', 'This describes pemphigus vulgaris, an autoimmune disease.'],
  ['Recessive laminin-332 mutation, with early death from airway involvement', 'Junctional EB splits in the lamina lucida.'],
  ['Defective nucleotide excision repair, with melanoma', 'This describes xeroderma pigmentosum.']
 ], a:2,
 k:'Recessive dystrophic EB: biallelic COL7A1 null (no anchoring fibrils), sublamina densa blisters with scarring, milia, mitten hands, esophageal strictures; aggressive SCC in chronic wounds is the main cause of death.'
},
{
 id:'sk94', s:'Skin', d:'Histology',
 q:'A 34-year-old woman is evaluated for diffuse hair shedding that began 2 months ago. She finds large amounts of hair on her pillow and in the shower drain and has noticed that her ponytail is thinner. Four months ago she was hospitalized for 10 days with severe COVID-19 pneumonia and high fevers. She has no scalp itching, scaling, or patches of complete hair loss, and her periods are regular. Temperature is 36.8 C, pulse 72/min, and blood pressure 116/72 mm Hg. There is diffuse thinning over the entire scalp without scarring, redness, or broken hairs. A gentle pull test removes 8 hairs from several areas. Under the microscope, the shed hairs have small, white, club-shaped roots without a sheath. Examination of the nails and skin is normal. The dermatologist explains to the students the normal growth cycle of the hair follicle and why the shedding began months after her illness rather than during it, and reassures her that regrowth is expected. She takes no new medications and has not dieted. Her mother and sister have normal hair. She is now back at work full time and feels well except for anxiety about the hair loss. Laboratory studies are shown.',
 labs:[['Hair pull test','8 hairs, club-shaped roots'],['Proportion of telogen hairs','About 35% (normal 10-15%)'],['TSH','1.9 uU/mL (0.4-4.0)'],['Ferritin','46 ng/mL (24-336)'],['Hemoglobin','12.6 g/dL (12-16)'],['Zinc','82 ug/dL (60-120)'],['Antinuclear antibody','Negative'],['Rapid plasma reagin','Nonreactive'],['Total testosterone','32 ng/dL (15-70)'],['Vitamin D, 25-hydroxy','34 ng/mL (30-100)']],
 ask:'Which mechanism best explains her hair loss?',
 c:[
  ['Compulsive pulling of hair', 'Trichotillomania causes irregular patches with broken hairs.'],
  ['Androgen-driven miniaturization of follicles over the crown', 'Androgenetic alopecia is gradual and patterned.'],
  ['T-cell attack on anagen hair bulbs causing round patches of loss', 'Alopecia areata causes patchy loss with exclamation point hairs.'],
  ['Arrest of mitotic activity in the bulb matrix during the growth phase, causing hairs to break within weeks', 'This describes anagen effluvium from chemotherapy, with tapered broken hairs soon after exposure.'],
  ['Destruction of follicular stem cells in the bulge region', 'This causes scarring alopecia, which is absent here.'],
  ['Fungal invasion of the hair shaft', 'Tinea capitis causes scaling patches with broken hairs.'],
  ['A severe stress pushed many growing follicles prematurely into the resting phase, and those hairs were shed about 2 to 4 months later', 'Correct. Hair follicles cycle through anagen (active growth, years; about 85% to 90% of scalp hairs), catagen (involution, weeks), and telogen (rest, about 3 months, ending in shedding). In telogen effluvium, a stressor (fever, illness, surgery, childbirth, crash diet) shifts anagen follicles into telogen together, and shedding of club hairs occurs 2 to 4 months later. It is nonscarring and usually resolves within 6 months.']
 ], a:6,
 k:'Hair cycle: anagen (growth, 85-90%), catagen, telogen (rest, about 3 months, then shed); telogen effluvium: stress shifts follicles to telogen, diffuse shedding of club hairs 2-4 months later, nonscarring, self-limited.'
},
{
 id:'sk95', s:'Skin', d:'Pathology',
 q:'A 29-year-old man of Han Chinese ancestry is brought to the emergency department with fever, painful skin, and peeling 3 weeks after starting carbamazepine for trigeminal neuralgia. It began with fever and a sore throat, followed by burning eyes, painful mouth sores, and a dusky red rash on the trunk that spread to the face and limbs. Temperature is 39.2 C, pulse 124/min, and blood pressure 102/64 mm Hg. There are hemorrhagic erosions of the lips, conjunctival injection with discharge, and genital erosions. Dusky purpuric macules with central blisters cover the trunk; gentle lateral pressure causes the skin to slide off, and about 35% of the body surface area shows detachment. Skin biopsy shows full-thickness necrosis of the epidermis with a subepidermal split and only sparse inflammatory cells in the dermis. Direct immunofluorescence is negative. Carbamazepine is stopped and he is transferred to a burn unit. The physician explains the immune mechanism and a test that could have prevented this reaction. Laboratory studies are shown.',
 labs:[['Body surface area detached','35%'],['Leukocytes','4,200/mm3 (4,500-11,000)'],['Eosinophils','1%'],['ALT','88 U/L (7-56)'],['BUN','34 mg/dL (7-20)'],['Bicarbonate','18 mEq/L (22-28)'],['Glucose','262 mg/dL (70-100)'],['Skin biopsy','Full-thickness epidermal necrosis'],['Direct immunofluorescence','Negative'],['HLA typing','HLA-B*15:02 positive']],
 ask:'Which mechanism best explains this reaction?',
 c:[
  ['Immune complex deposition in dermal vessels', 'This causes vasculitis or serum sickness.'],
  ['Autoantibodies against hemidesmosome BP180', 'Bullous pemphigoid shows linear IgG and C3 at the basement membrane.'],
  ['Phototoxic injury from drug absorption of ultraviolet light', 'Phototoxicity is limited to sun-exposed skin.'],
  ['Staphylococcal exfoliative toxin cleaving desmoglein 1', 'Staphylococcal scalded skin syndrome splits the granular layer and spares mucosa.'],
  ['IgE cross-linking on mast cells with histamine release', 'This causes urticaria and anaphylaxis within minutes.'],
  ['Drug-specific CD8+ cytotoxic T cells restricted by a particular HLA class I allele release granulysin and Fas ligand, causing widespread keratinocyte apoptosis', 'Correct. Toxic epidermal necrolysis (over 30% detachment; SJS under 10%; overlap 10% to 30%) is a type IV (delayed T-cell) reaction 4 to 28 days after drugs such as carbamazepine, lamotrigine, allopurinol, sulfonamides, and phenytoin. Granulysin, perforin, and Fas ligand cause keratinocyte death. HLA-B*15:02 predisposes to carbamazepine-induced SJS/TEN in Southeast Asian populations; screen before starting. Stop the drug, provide burn-unit care.'],
  ['Autoantibodies against desmoglein 1 and 3', 'Pemphigus shows intraepidermal acantholysis and positive immunofluorescence.']
 ], a:5,
 k:'SJS/TEN: type IV CD8 T-cell reaction (granulysin, Fas ligand) to drugs (carbamazepine, lamotrigine, allopurinol, sulfa); full-thickness epidermal necrosis, mucosal involvement; HLA-B*15:02 screening before carbamazepine in Asian patients.'
},
{
 id:'sk96', s:'Skin', d:'Microbiology',
 q:'A 61-year-old woman with obesity and poorly controlled type 2 diabetes is evaluated for an itchy, burning rash under both breasts and in the groin folds for 3 weeks. It began during a hot, humid summer after she completed a course of antibiotics for a urinary tract infection. Temperature is 36.8 C, pulse 82/min, and blood pressure 138/84 mm Hg. BMI is 38 kg/m2. There are bright red, moist, macerated plaques in the inframammary and inguinal folds with scalloped borders. Small red papules and pustules lie scattered just beyond the edges of the main plaques. The labia majora are also involved. Her mouth shows no white plaques. A potassium hydroxide preparation of skin scrapings from the edge of a lesion is performed, and culture is sent. The dermatologist explains to the students how the microscopic findings and the pattern of satellite lesions distinguish this infection from a dermatophyte infection of the groin, and why her diabetes and recent antibiotics predisposed her to it. Laboratory studies are shown.',
 labs:[['KOH preparation','Budding yeast with pseudohyphae'],['Culture','Creamy white colonies; germ tube positive'],['Wood lamp','No fluorescence'],['Hemoglobin A1c','10.1% (4.0-5.6)'],['Glucose','246 mg/dL (70-100)'],['Leukocytes','8,600/mm3 (4,500-11,000)'],['HIV antigen/antibody','Negative'],['Creatinine','0.9 mg/dL (0.6-1.1)'],['Recent antibiotics','Ciprofloxacin, 7 days'],['Satellite lesions','Present']],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Corynebacterium minutissimum, a gram-positive rod', 'Erythrasma shows coral-red fluorescence under Wood lamp.'],
  ['Sporothrix schenckii, a dimorphic fungus with cigar-shaped yeast', 'Sporotrichosis causes nodular lymphangitic spread after plant injury.'],
  ['Streptococcus pyogenes, a gram-positive coccus in chains', 'Streptococcal intertrigo is possible but the KOH shows yeast.'],
  ['Cryptococcus neoformans, an encapsulated yeast', 'Cryptococcus causes meningitis in immunocompromised hosts.'],
  ['Candida albicans, a dimorphic yeast that forms pseudohyphae and germ tubes', 'Correct. Cutaneous candidiasis (intertrigo) causes beefy red, moist plaques in skin folds with satellite papules and pustules. KOH shows budding yeast with pseudohyphae; C. albicans forms germ tubes at 37 C. Risks: diabetes, obesity, moisture, antibiotics (loss of bacterial flora), steroids, immunosuppression. Treat with topical azoles or nystatin and keep areas dry. Tinea cruris spares the scrotum and has a scaly advancing border with central clearing and hyphae on KOH.'],
  ['Malassezia furfur, a yeast with spaghetti-and-meatballs appearance', 'This causes tinea versicolor, with hypopigmented or hyperpigmented scaly macules.'],
  ['Trichophyton rubrum, a dermatophyte that forms septate hyphae', 'Dermatophytes show branching septate hyphae and spare satellite pustules.']
 ], a:4,
 k:'Cutaneous candidiasis: beefy red macerated plaques in folds with satellite pustules; KOH budding yeast and pseudohyphae, germ tube positive; risks diabetes, obesity, antibiotics; tinea has scaly border with hyphae and no satellites.'
},
{
 id:'sk97', s:'Skin', d:'Pharmacology',
 q:'A 22-year-old college wrestler is evaluated for an itchy rash on his right forearm and neck for 3 weeks. Several teammates have similar rashes. Temperature is 36.7 C, pulse 60/min, and blood pressure 114/70 mm Hg. There are three round, red plaques, 2 to 4 cm in diameter, with raised, scaly, advancing borders and partial central clearing. There are no satellite pustules, and the scalp, nails, and feet are normal. A potassium hydroxide preparation of scale from the border shows branching septate hyphae. He is prescribed a cream to apply once daily for 1 to 2 weeks. The pharmacist explains to the students that this drug is fungicidal against dermatophytes because it inhibits an enzyme early in the sterol synthesis pathway, causing a toxic intermediate to build up inside the fungal cell while depleting the membrane sterol. She notes that a different topical drug commonly used for thrush and diaper rash would not work here because dermatophytes are relatively resistant to it. The students are asked which enzyme is inhibited. He trains daily with close skin contact and shares mats with teammates. He has no other medical conditions and takes no medications. He has not used any creams before this visit. Laboratory studies are shown.',
 labs:[['KOH preparation','Branching septate hyphae'],['Fungal culture','Trichophyton tonsurans'],['Wood lamp','No fluorescence'],['Lesion count','3'],['Body surface area','Less than 2%'],['Scalp involvement','None'],['Nail involvement','None'],['Glucose','86 mg/dL (70-100)'],['Hemoglobin','15.4 g/dL (13.5-17.5)'],['ALT','22 U/L (7-56)']],
 ask:'The prescribed cream most likely inhibits which fungal enzyme?',
 c:[
  ['Thymidylate synthase', 'Flucytosine is converted to 5-FU, which inhibits thymidylate synthase.'],
  ['Microtubule polymerization (beta-tubulin)', 'Griseofulvin disrupts microtubules and is oral.'],
  ['Chitin synthase', 'No approved antifungal targets chitin synthase.'],
  ['Squalene epoxidase', 'Correct. Terbinafine (and naftifine, butenafine) inhibits squalene epoxidase, depleting ergosterol and accumulating toxic squalene, which makes it fungicidal against dermatophytes. Topical use treats tinea corporis, cruris, and pedis; oral terbinafine treats onychomycosis (monitor liver). Nystatin binds ergosterol and is used for Candida, but has poor activity against dermatophytes. Azoles inhibit lanosterol 14-alpha-demethylase.'],
  ['Lanosterol 14-alpha-demethylase', 'This is the azole target; azoles are usually fungistatic.'],
  ['Binding to ergosterol to form membrane pores', 'This is the mechanism of nystatin and amphotericin B, not an enzyme.'],
  ['Beta-1,3-glucan synthase', 'This is the echinocandin target; they are intravenous.']
 ], a:3,
 k:'Terbinafine: inhibits squalene epoxidase (ergosterol depletion, toxic squalene), fungicidal for dermatophytes (tinea; onychomycosis orally); azoles inhibit 14-alpha-demethylase; nystatin binds ergosterol and is for Candida.'
},
{
 id:'hm152', s:'Heme & onc', d:'Pathology',
 q:'A 32-year-old man is evaluated for fatigue, episodes of dark cola-colored urine that are worst in the morning, and intermittent difficulty swallowing and abdominal pain. Two months ago he was treated for a clot in the hepatic veins that caused abdominal swelling. He takes warfarin. Temperature is 36.8 C, pulse 98/min, and blood pressure 118/72 mm Hg. He has pale conjunctivae and mild scleral icterus. The liver is enlarged and mildly tender, without ascites. Laboratory studies show hemolytic anemia with a negative direct antiglobulin test, and his first morning urine is dark and positive for blood on dipstick without red cells on microscopy. Flow cytometry of red cells and granulocytes shows absence of two surface proteins that are normally attached to the membrane by a glycolipid anchor. The hematologist plans to start an intravenous monoclonal antibody against a complement protein and explains to the students the mechanism of the disease and an essential step that must be completed before therapy. Laboratory studies are shown.',
 labs:[['Hemoglobin','8.1 g/dL (13.5-17.5)'],['Reticulocytes','6.2% (0.5-1.5)'],['Lactate dehydrogenase','1,640 U/L (110-250)'],['Haptoglobin','Undetectable (30-200)'],['Bilirubin, indirect','2.6 mg/dL (0.2-0.8)'],['Direct antiglobulin test','Negative'],['Urine hemosiderin','Positive'],['Leukocytes','3,600/mm3 (4,500-11,000)'],['Platelets','108,000/mm3 (150,000-400,000)'],['Flow cytometry','CD55 and CD59 absent on 80% of granulocytes']],
 ask:'Before starting the planned therapy, which of the following is most important?',
 c:[
  ['Measurement of TPMT activity', 'This is required before azathioprine.'],
  ['Testing for JC virus antibodies', 'This is required before natalizumab.'],
  ['Measurement of G6PD activity', 'This is required before primaquine or rasburicase.'],
  ['Vaccination against Neisseria meningitidis', 'Correct. Paroxysmal nocturnal hemoglobinuria: acquired PIGA mutation in a hematopoietic stem cell prevents GPI anchor synthesis, so CD55 (DAF) and CD59 (MIRL) are lost and complement (MAC) lyses red cells (intravascular hemolysis, hemoglobinuria, hemosiderinuria), with thrombosis (hepatic vein, cerebral) and cytopenias. Eculizumab or ravulizumab binds C5, blocking MAC formation; because MAC defends against Neisseria, meningococcal vaccination is required beforehand.'],
  ['Vaccination against Streptococcus pneumoniae only', 'Pneumococcal vaccines are reasonable but the key risk with C5 inhibition is meningococcal infection.'],
  ['Screening for hepatitis B infection', 'This is important before rituximab.'],
  ['Screening for latent tuberculosis', 'This is required before TNF-alpha inhibitors.']
 ], a:3,
 k:'PNH: acquired PIGA mutation, loss of GPI-anchored CD55/CD59, complement-mediated intravascular hemolysis, thrombosis (Budd-Chiari), cytopenias; flow cytometry diagnosis; eculizumab (anti-C5) requires meningococcal vaccination.'
},
{
 id:'hm153', s:'Heme & onc', d:'Pharmacology',
 q:'A 19-year-old woman is scheduled for removal of impacted wisdom teeth. She has had heavy menstrual periods since menarche, frequent nosebleeds lasting more than 15 minutes, and prolonged bleeding after a tooth extraction at age 14. Her mother has similar symptoms. She takes no aspirin or other medications. Temperature is 36.8 C, pulse 76/min, and blood pressure 112/70 mm Hg. Examination shows a few small bruises on the legs and no joint abnormalities. Laboratory studies show mildly reduced von Willebrand factor antigen and activity in a proportional pattern, with a normal multimer distribution. A test dose of a synthetic drug given intravenously 1 hour earlier raised her von Willebrand factor and factor VIII levels about threefold. The hematologist plans to give the same drug before the procedure and explains to the students the receptor it acts on, the cells that release the stored proteins, and why it is effective in this type of the disease. He also warns about restricting water intake for 24 hours afterward. She has no history of joint bleeding or easy bleeding from small cuts. Her father and brother have no bleeding problems. She has never received blood products and has not had surgery before. Laboratory studies are shown.',
 labs:[['Platelets','248,000/mm3 (150,000-400,000)'],['PT','12.4 s (11-13.5)'],['aPTT','38 s (25-35)'],['vWF antigen','34% (50-150)'],['vWF activity','32% (50-150)'],['Factor VIII','42% (50-150)'],['vWF multimers','Normal distribution'],['vWF antigen after test dose','108%'],['Factor VIII after test dose','126%'],['Sodium','139 mEq/L (136-145)']],
 ask:'Which mechanism explains the effect of the drug?',
 c:[
  ['Inhibits plasminogen activation to stabilize clots', 'This is tranexamic acid or aminocaproic acid.'],
  ['Activates platelet glycoprotein IIb/IIIa', 'No drug activates GPIIb/IIIa for this purpose.'],
  ['Stimulates vasopressin V1 receptors on vascular smooth muscle, causing vasoconstriction', 'V1 effects cause vasoconstriction, not vWF release.'],
  ['Inhibits ADAMTS13 to increase large vWF multimers', 'No such drug is used; ADAMTS13 deficiency causes TTP.'],
  ['Stimulates vasopressin V2 receptors on endothelial cells, releasing von Willebrand factor and factor VIII stored in Weibel-Palade bodies', 'Correct. Desmopressin (DDAVP) is a V2-selective vasopressin analog that triggers endothelial release of stored vWF (with factor VIII bound) from Weibel-Palade bodies via cAMP. It works in type 1 vWD (quantitative deficiency, normal vWF function) and mild hemophilia A, but not type 3 (no vWF) and is risky in type 2B. Water retention can cause hyponatremia; tachyphylaxis occurs with repeated doses. Antifibrinolytics (tranexamic acid) help mucosal bleeding.'],
  ['Stimulates thrombopoietin receptors to raise platelet production', 'This is romiplostim or eltrombopag.'],
  ['Supplies recombinant von Willebrand factor', 'Concentrate replacement is used in type 3 or when desmopressin fails.']
 ], a:4,
 k:'Desmopressin: V2 agonist releases vWF and factor VIII from endothelial Weibel-Palade bodies; effective in type 1 vWD and mild hemophilia A (not type 3, caution type 2B); hyponatremia risk, tachyphylaxis.'
},
{
 id:'hm154', s:'Heme & onc', d:'Genetics',
 q:'A 5-year-old girl is evaluated for pallor and fatigue. She had jaundice requiring phototherapy as a newborn. Her father had his spleen removed as a young man and later had gallstones, and her paternal grandmother has a similar history. Temperature is 36.8 C, pulse 112/min, and blood pressure 96/58 mm Hg. She has mild scleral icterus, and the spleen tip is palpable 3 cm below the left costal margin. The peripheral smear shows many small, dense, round red cells without central pallor and polychromatic cells. The direct antiglobulin test is negative. To confirm the diagnosis, the hematologist orders a flow cytometry test that measures binding of a fluorescent dye to a membrane transport protein on the red cells, explaining that this test is more sensitive and specific than older tests that measure lysis of cells in dilute salt solutions. The hematologist explains to the parents the inheritance pattern seen in their family and the risk to future children, and discusses delaying splenectomy until she is older. She is otherwise healthy and developing normally. She attends preschool and has had no recent infections. Her mother has no history of anemia, jaundice, or gallstones, and her maternal relatives are unaffected. Laboratory studies are shown.',
 labs:[['Hemoglobin','9.4 g/dL (11.5-15.5)'],['MCV','78 fL (77-95)'],['MCHC','38.2 g/dL (32-36)'],['Reticulocytes','8.4% (0.5-1.5)'],['Bilirubin, indirect','2.4 mg/dL (0.2-0.8)'],['Lactate dehydrogenase','412 U/L (110-295)'],['Direct antiglobulin test','Negative'],['Eosin-5-maleimide binding','Reduced to 62% of control'],['Osmotic fragility','Increased'],['G6PD activity','Normal']],
 ask:'Which statement best describes this disorder in her family?',
 c:[
  ['Autosomal recessive beta-globin mutation', 'Beta-thalassemia causes microcytosis and target cells.'],
  ['Autosomal dominant defect in ankyrin, band 3, or beta-spectrin, with a 50% risk to each child of an affected parent', 'Correct. Hereditary spherocytosis is usually autosomal dominant (about 75%), most often ankyrin (ANK1), band 3 (SLC4A1), or beta-spectrin (SPTB); alpha-spectrin and some ankyrin forms are recessive. Loss of vertical membrane links causes membrane loss, spherocytes, high MCHC, and splenic trapping. EMA binding (band 3) by flow cytometry is the preferred test; osmotic fragility is older. Complications: pigment gallstones, aplastic crisis with parvovirus B19.'],
  ['X-linked recessive defect in G6PD, affecting mainly sons', 'G6PD is normal, and affected females in each generation argue against X-linked.'],
  ['Acquired antibody against Rh antigens', 'The direct antiglobulin test is negative.'],
  ['Acquired PIGA mutation', 'This causes paroxysmal nocturnal hemoglobinuria.'],
  ['Autosomal recessive defect in pyruvate kinase', 'Pyruvate kinase deficiency causes echinocytes, not spherocytes.'],
  ['Autosomal dominant defect in alpha- and beta-spectrin horizontal interactions causing elliptical cells', 'This describes hereditary elliptocytosis.']
 ], a:1,
 k:'Hereditary spherocytosis: mostly autosomal dominant (ankyrin, band 3, beta-spectrin); spherocytes, high MCHC, DAT negative; EMA binding test preferred over osmotic fragility; gallstones, parvovirus aplastic crisis.'
},
{
 id:'hm155', s:'Heme & onc', d:'Microbiology',
 q:'A 46-year-old man from a lakeside region of northern Finland is evaluated for fatigue, numbness in both feet, and unsteadiness in the dark for 4 months. He frequently eats home-prepared raw and lightly salted freshwater fish, including pike and perch. He has occasional mild abdominal discomfort and recently noticed a long, flat, ribbon-like segment in his stool. He does not drink alcohol and eats meat and dairy regularly. Temperature is 36.7 C, pulse 92/min, and blood pressure 122/76 mm Hg. He has pale conjunctivae and a smooth, red tongue. Vibration and position sense are reduced in the feet, and the Romberg test is positive. Stool microscopy shows operculated eggs. Antibodies against intrinsic factor and parietal cells are negative. The infectious disease physician explains to the students how the parasite causes his anemia and neurologic findings and plans a single dose of an antiparasitic drug plus vitamin replacement. Laboratory studies are shown.',
 labs:[['Hemoglobin','9.0 g/dL (13.5-17.5)'],['MCV','118 fL (80-100)'],['Vitamin B12','112 pg/mL (200-900)'],['Methylmalonic acid','Elevated'],['Homocysteine','Elevated'],['Folate','12 ng/mL (more than 4)'],['Anti-intrinsic factor antibody','Negative'],['Eosinophils','6%'],['Stool ova','Operculated eggs'],['Peripheral smear','Hypersegmented neutrophils']],
 ask:'Which mechanism best explains the anemia in this patient?',
 c:[
  ['The worm attaches to the mucosa and causes chronic blood loss', 'Hookworms cause iron deficiency anemia with microcytosis.'],
  ['The worm causes folate malabsorption by flattening villi', 'Folate is normal.'],
  ['The fish tapeworm competes for and absorbs dietary vitamin B12 in the small intestine', 'Correct. Diphyllobothrium latum (fish tapeworm), acquired by eating raw or undercooked freshwater fish containing plerocercoid larvae, can grow to meters in the small intestine and take up vitamin B12 (dissociating it from intrinsic factor), causing megaloblastic anemia and subacute combined degeneration. Diagnosis: operculated eggs or proglottids in stool. Treatment: praziquantel or niclosamide plus B12.'],
  ['The worm destroys gastric parietal cells', 'Parietal cell loss is autoimmune; antibodies are negative.'],
  ['The parasite causes hemolysis of red cells in the blood', 'Malaria and Babesia cause hemolysis.'],
  ['Larvae form hydatid cysts in the liver', 'This describes Echinococcus.'],
  ['Larvae migrate to the brain and cause seizures', 'This describes neurocysticercosis from Taenia solium eggs.']
 ], a:2,
 k:'Diphyllobothrium latum: raw freshwater fish; tapeworm absorbs vitamin B12 causing megaloblastic anemia and neurologic deficits; operculated eggs in stool; praziquantel plus B12.'
},
{
 id:'hm156', s:'Heme & onc', d:'Histology',
 q:'A 56-year-old man is evaluated for fatigue, early satiety, and two episodes of pneumonia in the past 6 months. He has no fever, night sweats, or enlarged lymph nodes. Temperature is 36.8 C, pulse 88/min, and blood pressure 124/78 mm Hg. The spleen is palpable 10 cm below the left costal margin. There is no lymphadenopathy. Laboratory studies show pancytopenia with very few monocytes. The peripheral smear shows a small number of medium-sized lymphoid cells with oval nuclei and abundant pale blue cytoplasm with fine, hair-like projections around the edges. An attempt at bone marrow aspiration yields no material, and the core biopsy shows infiltrating cells with clear cytoplasm spaced apart in a fried-egg pattern, with increased reticulin fibers. Flow cytometry shows a clonal B-cell population positive for CD11c, CD25, and CD103. Cytochemistry of the abnormal cells shows an acid phosphatase that resists inhibition by tartrate. A mutation in a serine-threonine kinase gene is found. The hematologist explains to the students why aspiration failed and recommends a drug with a high response rate. He has no history of radiation or chemical exposures. He works as an office manager, does not smoke, and has no family history of blood cancers. Laboratory studies are shown.',
 labs:[['Hemoglobin','9.6 g/dL (13.5-17.5)'],['Leukocytes','1,800/mm3 (4,500-11,000)'],['Absolute monocytes','20/mm3 (200-800)'],['Platelets','68,000/mm3 (150,000-400,000)'],['Flow cytometry','CD19, CD20, CD11c, CD25, CD103 positive'],['TRAP','Positive'],['BRAF','V600E mutation'],['Marrow aspirate','Dry tap'],['Marrow reticulin','Increased'],['Lactate dehydrogenase','198 U/L (110-250)']],
 ask:'Which treatment is most appropriate, and what is its mechanism?',
 c:[
  ['Bortezomib, a proteasome inhibitor', 'Bortezomib treats multiple myeloma.'],
  ['Vincristine, which blocks microtubule assembly', 'Vincristine is used in ALL and lymphomas.'],
  ['All-trans retinoic acid, which induces differentiation', 'ATRA treats acute promyelocytic leukemia.'],
  ['Hydroxyurea, which inhibits ribonucleotide reductase', 'Hydroxyurea is used in myeloproliferative neoplasms.'],
  ['Ibrutinib, which inhibits Bruton tyrosine kinase', 'Ibrutinib is used for CLL and mantle cell lymphoma.'],
  ['Cladribine, a purine analog resistant to adenosine deaminase that accumulates in lymphocytes and causes apoptosis', 'Correct. Hairy cell leukemia is an indolent mature B-cell neoplasm of middle-aged men: hairy projections, TRAP positive, CD11c/CD25/CD103, BRAF V600E, splenomegaly without nodes, pancytopenia with monocytopenia, and dry tap from marrow fibrosis. Cladribine (2-CdA) resists ADA, is phosphorylated in lymphocytes, and induces apoptosis; pentostatin (ADA inhibitor) is an alternative. Many patients achieve long remissions; BRAF inhibitors are used for relapse.'],
  ['Imatinib, a BCR-ABL tyrosine kinase inhibitor', 'Imatinib treats chronic myeloid leukemia.']
 ], a:5,
 k:'Hairy cell leukemia: B cells with hairy projections, TRAP+, CD11c/CD25/CD103, BRAF V600E; massive splenomegaly, pancytopenia, monocytopenia, dry tap (fibrosis); cladribine (ADA-resistant purine analog) or pentostatin.'
},
{
 id:'hm157', s:'Heme & onc', d:'Physiology',
 q:'A 38-year-old woman with type 2 diabetes is evaluated because her hemoglobin A1c is much lower than expected from her home glucose readings. Over the past 3 months her fingerstick glucose values have averaged about 190 mg/dL, and continuous glucose monitoring confirms a similar average, yet her A1c is 5.4%. She has hereditary spherocytosis and an enlarged spleen and has had two episodes of gallstone pain. She takes metformin. Temperature is 36.8 C, pulse 84/min, and blood pressure 122/76 mm Hg. She has mild scleral icterus and splenomegaly. The endocrinologist explains to the students the normal lifespan of red blood cells and where and how old red cells are removed, and why that explains the discrepancy. She also reviews how the heme from destroyed red cells is converted to the pigment that causes jaundice. She recommends using a different marker of glycemic control. Laboratory studies are shown.',
 labs:[['Hemoglobin A1c','5.4% (4.0-5.6)'],['Mean glucose by continuous monitoring','188 mg/dL'],['Fructosamine','392 umol/L (200-285)'],['Hemoglobin','10.2 g/dL (12-16)'],['Reticulocytes','7.8% (0.5-1.5)'],['MCHC','37.6 g/dL (32-36)'],['Bilirubin, indirect','2.2 mg/dL (0.2-0.8)'],['Lactate dehydrogenase','368 U/L (110-250)'],['Haptoglobin','12 mg/dL (30-200)'],['Creatinine','0.7 mg/dL (0.6-1.1)']],
 ask:'Which statement best explains why her hemoglobin A1c is falsely low?',
 c:[
  ['Her red cells survive much less than the normal 120 days before removal by splenic macrophages, so they have less time to accumulate glycated hemoglobin', 'Correct. Normal red cells circulate about 120 days; aged cells lose deformability and are removed mainly by splenic red pulp macrophages (extravascular hemolysis). Heme is converted by heme oxygenase to biliverdin (releasing iron and CO) and then by biliverdin reductase to unconjugated bilirubin. A1c reflects average glucose over red cell lifespan, so hemolysis, blood loss, or recent transfusion lowers it falsely. Fructosamine (glycated albumin, about 2 to 3 weeks) is an alternative.'],
  ['Increased hemoglobin F in her red cells', 'She does not have increased fetal hemoglobin.'],
  ['Metformin directly lowers glycation of hemoglobin', 'Metformin lowers glucose but does not change glycation per unit glucose.'],
  ['Glucose cannot enter spherocytes', 'Red cells take up glucose via GLUT1 regardless of shape.'],
  ['Hyperbilirubinemia interferes chemically with the A1c assay', 'Bilirubin does not explain the low value.'],
  ['Her red cells survive longer than 120 days', 'Longer survival, as in asplenia or iron deficiency, raises A1c.'],
  ['Red cells are mainly destroyed intravascularly in the liver sinusoids', 'Most normal red cell removal is extravascular in the spleen.']
 ], a:0,
 k:'Red cell lifespan about 120 days; aged cells removed by splenic macrophages; heme to biliverdin (heme oxygenase) to unconjugated bilirubin; shortened lifespan (hemolysis) falsely lowers A1c; use fructosamine.'
},
{
 id:'hm158', s:'Heme & onc', d:'Pathology',
 q:'A 30-year-old woman, gravida 3, para 2, at 26 weeks of gestation is referred because of a rising antibody titer. Her blood type is O negative. Her first pregnancy, 6 years ago in another country, resulted in a healthy term infant who is Rh positive; she does not recall receiving any injections during or after that pregnancy. Her second child required phototherapy and an exchange transfusion for severe jaundice after birth. Her current partner is the father of all three children and is Rh positive. Temperature is 36.8 C, pulse 84/min, and blood pressure 114/70 mm Hg. Fundal height is 26 cm. Doppler ultrasound shows an increased peak systolic velocity in the fetal middle cerebral artery, and there is a small pericardial effusion and mild ascites in the fetus. The maternal-fetal medicine specialist explains to the students why her first child was unaffected, how the disease affects the current fetus, and what could have prevented it. Intrauterine transfusion is planned. Her second pregnancy was managed elsewhere and she did not receive any injections then either. She has no history of blood transfusion. Laboratory studies are shown.',
 labs:[['Maternal blood type','O, Rh(D) negative'],['Anti-D titer','1:128 (critical 1:16 or more)'],['Paternal blood type','A, Rh(D) positive, homozygous'],['Fetal MCA peak velocity','1.7 multiples of the median'],['Fetal ascites','Present'],['Fetal pericardial effusion','Small'],['Maternal hemoglobin','11.4 g/dL (11-14)'],['Maternal indirect antiglobulin test','Positive'],['Cell-free fetal DNA RHD','Positive'],['Maternal platelets','224,000/mm3 (150,000-400,000)']],
 ask:'Which of the following would most likely have prevented this disease?',
 c:[
  ['Folic acid supplementation before conception', 'Folate prevents neural tube defects.'],
  ['Maternal intravenous immunoglobulin after her first delivery', 'IVIG is not used to prevent Rh sensitization.'],
  ['Selecting an ABO-compatible partner', 'ABO incompatibility actually partly protects against Rh sensitization; it is not a prevention strategy.'],
  ['Exchange transfusion of the first infant', 'Treating the first infant does not prevent maternal sensitization.'],
  ['Phototherapy of the first infant at birth', 'Phototherapy treats jaundice but does not prevent sensitization.'],
  ['Anti-D immune globulin given now during this pregnancy', 'Once sensitized, anti-D immune globulin does not help.'],
  ['Anti-D immune globulin given at 28 weeks and within 72 hours after delivery of her first Rh-positive child', 'Correct. Hemolytic disease of the fetus and newborn: an Rh-negative mother exposed to fetal Rh-positive cells (usually at the first delivery) makes IgM, then IgG anti-D after re-exposure. IgG crosses the placenta, coats fetal red cells, and causes extravascular hemolysis, anemia (raised MCA velocity), heart failure, and hydrops; postnatally severe unconjugated hyperbilirubinemia and kernicterus. Anti-D immune globulin clears fetal cells before sensitization; it is useless once anti-D has formed.']
 ], a:6,
 k:'Rh hemolytic disease: Rh-negative mother sensitized at first delivery makes IgG anti-D that crosses the placenta in later pregnancies (anemia, hydrops, hyperbilirubinemia); prevent with anti-D immune globulin at 28 weeks and within 72 h of delivery or bleeding.'
},
{
 id:'hm159', s:'Heme & onc', d:'Pharmacology',
 q:'A 58-year-old man of East Asian ancestry is brought to the emergency department with crushing chest pain 4 months after a drug-eluting stent was placed in his left anterior descending artery for a heart attack. Since then he has taken aspirin, atorvastatin, metoprolol, and a second antiplatelet drug that is a prodrug requiring activation in the liver. He also takes omeprazole for heartburn. He reports taking all medications as prescribed. Temperature is 36.8 C, pulse 102/min, and blood pressure 108/70 mm Hg. ECG shows ST-segment elevation in the anterior leads. Angiography shows thrombosis within the stent, which is treated. Genetic testing reveals that he carries two loss-of-function alleles of the hepatic enzyme that activates the second antiplatelet drug. The cardiologist explains to the students the target of the drug, why it failed, and that his other heartburn medication may have contributed. He switches him to a drug that does not need this activation. Laboratory studies are shown.',
 labs:[['Troponin I','24 ng/mL (less than 0.04)'],['Platelet function, P2Y12 reaction units','312 PRU (high on-treatment reactivity above 208)'],['CYP2C19 genotype','*2/*2 (poor metabolizer)'],['Platelets','236,000/mm3 (150,000-400,000)'],['Hemoglobin','14.2 g/dL (13.5-17.5)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['LDL cholesterol','68 mg/dL'],['Potassium','4.1 mEq/L (3.5-5.0)'],['aPTT','30 s (25-35)'],['ALT','26 U/L (7-56)']],
 ask:'Which mechanism best explains failure of the second antiplatelet drug?',
 c:[
  ['Poor conversion of clopidogrel to its active metabolite, which irreversibly blocks the platelet P2Y12 ADP receptor', 'Correct. Clopidogrel is a prodrug activated mainly by CYP2C19; poor metabolizers (common in East Asian populations) have little active metabolite, high on-treatment platelet reactivity, and more stent thrombosis. Omeprazole inhibits CYP2C19 and may further reduce activation. Prasugrel (CYP-independent activation) and ticagrelor (direct, reversible P2Y12 blocker) are alternatives. Aspirin irreversibly inhibits COX-1 thromboxane A2 synthesis.'],
  ['Antibodies against the drug-platelet complex causing thrombosis', 'This describes heparin-induced thrombocytopenia; platelets are normal.'],
  ['Failure of aspirin to block glycoprotein IIb/IIIa', 'Aspirin inhibits COX-1; IIb/IIIa is blocked by abciximab, eptifibatide, and tirofiban.'],
  ['Rapid metabolism of ticagrelor by CYP3A4', 'Ticagrelor does not need activation.'],
  ['Blockade of PAR-1 thrombin receptors', 'This is vorapaxar.'],
  ['Inhibition of phosphodiesterase III in platelets', 'This is cilostazol and dipyridamole.'],
  ['Induction of hepatic enzymes by atorvastatin', 'Atorvastatin does not meaningfully reduce clopidogrel effect.']
 ], a:0,
 k:'Clopidogrel: prodrug activated by CYP2C19, irreversible P2Y12 (ADP) blocker; poor metabolizers and omeprazole reduce effect (stent thrombosis); prasugrel or ticagrelor (reversible, direct) alternatives; aspirin inhibits COX-1.'
},
{
 id:'im94', s:'Immunology', d:'Immunology',
 q:'A 4-year-old boy is evaluated after he developed hives, lip swelling, and wheezing within minutes of eating a cookie containing peanut butter at a party. He received intramuscular epinephrine from the school nurse and recovered. He has had eczema since infancy, and his mother has allergic rhinitis. Two years ago he ate a small amount of peanut without symptoms, but since then he has avoided it. Temperature is 36.8 C, pulse 102/min, and blood pressure 98/60 mm Hg. Examination shows dry, lichenified patches in the elbow creases and no wheezing. An immunologist explains to the students that the first exposure through inflamed skin likely sensitized him, leading B cells specific for peanut proteins to switch the class of antibody they produce. She explains that this switch requires contact with a helper T cell through CD40 and CD40 ligand and a particular cytokine made by the type of helper T cell that predominates in allergic disease, and that the antibody then binds high-affinity receptors on tissue mast cells. He has no history of other food reactions. Laboratory studies are shown.',
 labs:[['Total IgE','620 IU/mL (less than 60)'],['Peanut-specific IgE','38 kU/L (less than 0.35)'],['Ara h 2 component IgE','Elevated'],['Eosinophils','8% (1-4)'],['Tryptase, 1 hour after reaction','16 ng/mL (less than 11.4)'],['Tryptase, baseline','4.2 ng/mL (less than 11.4)'],['IgG','Normal for age'],['IgA','Normal for age'],['IgM','Normal for age'],['Skin prick test, peanut','12-mm wheal']],
 ask:'Which cytokine is most important for switching B cells to produce the antibody responsible for this reaction?',
 c:[
  ['Transforming growth factor-beta', 'TGF-beta promotes switching to IgA.'],
  ['Interleukin-4', 'Correct. IgE class switching requires CD40L-CD40 signaling plus IL-4 (and IL-13) from Th2 cells (and T follicular helper cells), acting through STAT6 to direct switch recombination by activation-induced cytidine deaminase to the epsilon constant region. IgE binds FcepsilonRI on mast cells and basophils; re-exposure cross-links IgE and triggers degranulation (histamine, tryptase), a type I hypersensitivity. IL-5 activates eosinophils; IFN-gamma inhibits IgE switching.'],
  ['Interleukin-17', 'IL-17 recruits neutrophils.'],
  ['Interleukin-12', 'IL-12 drives Th1 differentiation, opposing allergy.'],
  ['Interleukin-5', 'IL-5 promotes eosinophil growth and activation, not IgE switching.'],
  ['Interferon-gamma', 'IFN-gamma from Th1 cells inhibits IgE switching and promotes IgG subclasses that fix complement.'],
  ['Interleukin-2', 'IL-2 drives T-cell proliferation.']
 ], a:1,
 k:'IgE class switch: CD40L-CD40 plus IL-4/IL-13 from Th2 (STAT6, AID); IgE binds FcepsilonRI on mast cells; re-exposure cross-links and degranulates (type I hypersensitivity); IFN-gamma inhibits, TGF-beta drives IgA.'
},
{
 id:'im95', s:'Immunology', d:'Immunology',
 q:'In an immunology research laboratory, students analyze blood lymphocytes from a healthy adult volunteer by flow cytometry. Among CD19-positive B cells, about 65% express both surface IgM and surface IgD, have not undergone somatic hypermutation, and lack CD27, while the rest are mainly IgM-negative IgD-negative cells expressing IgG or IgA together with CD27. Single-cell sequencing of the double-positive cells shows that the heavy chains of IgM and IgD in each cell share the same variable region and therefore the same antigen specificity. The DNA of these cells still contains the genes for all heavy chain constant regions downstream of the rearranged variable region, without deletion of any intervening segments. After the cells are stimulated with antigen and helper T-cell signals in culture for several days, some begin to express IgG, and the DNA between the variable region and the gamma constant gene is found to have been deleted. The instructor asks the students to explain how the double-positive cells produce two antibody classes at once. Results are shown.',
 labs:[['CD19+ B cells','12% of lymphocytes'],['IgM+ IgD+ CD27- cells','65% of B cells'],['IgG+ or IgA+ CD27+ cells','30% of B cells'],['Somatic hypermutation, IgM+ IgD+ cells','None'],['Variable region, IgM vs IgD in same cell','Identical'],['Constant region genes, IgM+ IgD+ cells','All present'],['After stimulation','Some cells IgG+'],['DNA after switching','Intervening constant genes deleted'],['Activation-induced cytidine deaminase in naive cells','Not expressed'],['Light chain per cell','Single (kappa or lambda)']],
 ask:'Which mechanism allows the naive B cells to express IgM and IgD at the same time?',
 c:[
  ['Expression of a surrogate light chain', 'Surrogate light chain is used by pre-B cells.'],
  ['Class switch recombination that deletes the mu constant region', 'This would remove IgM expression and is irreversible.'],
  ['Alternative splicing of one long primary RNA transcript containing the mu and delta constant regions', 'Correct. Mature naive B cells coexpress IgM and IgD with the same VDJ (same specificity) by alternative RNA splicing and polyadenylation of a transcript spanning C-mu and C-delta, which lie next to each other; no DNA is deleted. Class switching to IgG, IgA, or IgE requires AID-mediated switch recombination, which deletes intervening DNA and is irreversible. IgD on naive B cells serves as an antigen receptor; its secreted form has unclear function.'],
  ['Junctional diversity from TdT', 'TdT adds N nucleotides during VDJ joining.'],
  ['Somatic hypermutation of the variable region', 'This changes affinity, not isotype, and has not occurred.'],
  ['Rearrangement of a second variable region on the other chromosome', 'This would give a different specificity.'],
  ['Allelic exclusion of one heavy chain locus', 'Allelic exclusion ensures one specificity but does not explain two isotypes.']
 ], a:2,
 k:'IgD: coexpressed with IgM on naive B cells (same VDJ) by alternative RNA splicing of mu-delta transcript, no DNA deletion; class switching (IgG/IgA/IgE) is AID-mediated DNA recombination, irreversible.'
},
{
 id:'im96', s:'Immunology', d:'Immunology',
 q:'A 19-year-old college student is brought to the emergency department with fever, headache, neck stiffness, and a spreading purple rash for 12 hours. This is his second episode of meningococcal infection; the first occurred at age 14. His older brother also had meningococcal meningitis twice. He was vaccinated against meningococcus before college. Temperature is 39.8 C, pulse 128/min, and blood pressure 88/50 mm Hg. He has nuchal rigidity and nonblanching petechiae and purpura on the legs and trunk. Cerebrospinal fluid shows gram-negative diplococci. He is treated with ceftriaxone and fluids and recovers. Before discharge, an immunologist orders a screening test of complement activity, which shows no lysis of antibody-coated sheep red cells and no lysis of unsensitized rabbit red cells, and then measures individual components. She explains to the students why this defect leads mainly to infections with one genus of bacteria and that his relatives should be tested. Laboratory studies are shown.',
 labs:[['CH50','Undetectable'],['AH50','Undetectable'],['C3','Normal'],['C4','Normal'],['C5','Normal'],['C6','Normal'],['C7','Undetectable'],['IgG','Normal'],['CSF culture','Neisseria meningitidis serogroup Y'],['HIV antigen/antibody','Negative']],
 ask:'Which function is lost in this patient?',
 c:[
  ['Alternative pathway amplification by factor B', 'Factor B loss would leave CH50 normal.'],
  ['Regulation of C1 activation by C1 esterase inhibitor', 'This deficiency causes hereditary angioedema.'],
  ['Antibody production against polysaccharide capsules', 'IgG is normal.'],
  ['Clearance of immune complexes by C1q', 'C1q is upstream; its loss causes lupus.'],
  ['Formation of the membrane attack complex (C5b-C9) that forms pores in bacterial outer membranes', 'Correct. Terminal complement deficiencies (C5, C6, C7, C8, C9) prevent MAC assembly, which is critical for killing Neisseria (thin peptidoglycan, outer membrane accessible to lysis). Patients have recurrent, often milder, meningococcal and gonococcal infections, frequently with uncommon serogroups; both CH50 and AH50 are low. Opsonization (C3b) and chemotaxis (C5a with C5 present) are preserved. Eculizumab mimics this defect.'],
  ['C3b opsonization of encapsulated bacteria', 'C3 is normal; C3 deficiency causes severe pyogenic infections.'],
  ['C5a-mediated neutrophil chemotaxis', 'C5 is normal.']
 ], a:4,
 k:'Terminal complement (C5-C9) deficiency: no membrane attack complex; recurrent Neisseria infections; CH50 and AH50 low; vaccinate; eculizumab causes the same risk.'
},
{
 id:'im97', s:'Immunology', d:'Immunology',
 q:'A 27-year-old woman is brought to the emergency department with decreased urine output and fatigue for 3 days. One week ago she had a mild upper respiratory infection. She has had no diarrhea. Her aunt had kidney failure of unknown cause at age 30. Temperature is 37.0 C, pulse 104/min, and blood pressure 172/104 mm Hg. She is pale, with scattered petechiae on the legs. There is no neurologic deficit. Laboratory studies show anemia with schistocytes on the smear, low platelets, and acute kidney injury. ADAMTS13 activity is normal, and stool testing for Shiga toxin is negative. Kidney biopsy shows thrombi in glomerular capillaries and arterioles with endothelial swelling. Genetic testing identifies a heterozygous loss-of-function mutation in a plasma protein that normally binds C3b on host cell surfaces, accelerates decay of the alternative pathway C3 convertase, and serves as a cofactor for factor I. The nephrologist explains to the students why host endothelium is injured and starts a monoclonal antibody that blocks a later complement component. She takes an oral contraceptive pill and no other medications. She has no history of autoimmune disease, rash, joint pain, or recent cancer treatment. She has not taken any drugs known to cause thrombotic microangiopathy, such as quinine or calcineurin inhibitors. Laboratory studies are shown.',
 labs:[['Hemoglobin','7.8 g/dL (12-16)'],['Platelets','42,000/mm3 (150,000-400,000)'],['Schistocytes','Many'],['Lactate dehydrogenase','1,280 U/L (110-250)'],['Haptoglobin','Undetectable (30-200)'],['Creatinine','4.6 mg/dL (0.6-1.1)'],['ADAMTS13 activity','78% (more than 60)'],['Stool Shiga toxin','Negative'],['C3','Low'],['Direct antiglobulin test','Negative']],
 ask:'Which defect best explains this condition?',
 c:[
  ['Deficiency of ADAMTS13, causing large vWF multimers', 'This causes TTP; ADAMTS13 activity is normal.'],
  ['Deficiency of C1 esterase inhibitor, causing bradykinin excess', 'This causes hereditary angioedema.'],
  ['Antibodies against platelet glycoprotein IIb/IIIa', 'Immune thrombocytopenia causes no hemolysis or kidney injury.'],
  ['Deficiency of CD55 and CD59 on red cells', 'This causes PNH without kidney thrombi on biopsy.'],
  ['Shiga toxin damage to glomerular endothelium', 'This causes typical HUS after bloody diarrhea.'],
  ['Deficiency of C2, impairing clearance of immune complexes', 'C2 deficiency causes lupus-like disease.'],
  ['Deficiency of complement factor H, allowing uncontrolled alternative pathway activation on endothelial cells', 'Correct. Atypical hemolytic uremic syndrome results from dysregulated alternative pathway activity, most often factor H mutations (also factor I, CD46/MCP, C3, factor B gain of function, or anti-factor H antibodies). Without factor H, C3b deposits on endothelium, MAC forms, and thrombotic microangiopathy follows (anemia, thrombocytopenia, kidney injury), often triggered by infection. Treated with C5 inhibitors (eculizumab) after meningococcal vaccination.']
 ], a:6,
 k:'Complement regulators: factor H/I and MCP (CD46) control alternative pathway on host cells; deficiency causes atypical HUS (thrombotic microangiopathy, low C3); treat with eculizumab; DAF/CD59 loss = PNH; C1-INH loss = HAE.'
},
{
 id:'im98', s:'Immunology', d:'Immunology',
 q:'A 12-year-old girl is evaluated for a photosensitive rash on her cheeks and arms, painful mouth sores, and joint pains for 2 months. She has had three episodes of pneumonia caused by encapsulated bacteria since age 5. Her parents are first cousins, and an older sister died of kidney disease at age 16. Temperature is 37.6 C, pulse 96/min, and blood pressure 118/76 mm Hg. There are erythematous plaques on the malar area and dorsal forearms, palatal ulcers, and tender, swollen wrists. Urinalysis shows protein and red cells. Laboratory studies show positive antinuclear antibodies. The CH50 is undetectable, while the AH50 is normal. Further testing shows complete absence of the first component of the classical pathway, with normal C2, C3, and C4. The rheumatologist explains to the students that more than 90% of people with this rare complete deficiency develop lupus and that the deficiency predisposes to autoimmunity by interfering with a housekeeping function of complement. The students are asked to identify that function. Laboratory studies are shown.',
 labs:[['Antinuclear antibody','1:640, speckled'],['Anti-Smith antibody','Positive'],['Anti-dsDNA','Weakly positive'],['CH50','Undetectable'],['AH50','Normal'],['C1q','Absent'],['C2','Normal'],['C3','Normal'],['C4','Normal'],['Urine protein to creatinine ratio','1.2 (less than 0.2)']],
 ask:'Which function of the deficient component normally protects against this disease?',
 c:[
  ['Release of bradykinin to regulate vascular permeability', 'C1 esterase inhibitor deficiency increases bradykinin.'],
  ['Formation of the membrane attack complex to lyse autoreactive B cells', 'MAC does not remove autoreactive lymphocytes.'],
  ['Generation of C5a to recruit regulatory T cells', 'C5a recruits neutrophils.'],
  ['Inactivation of C3 convertase on host cells', 'This is the role of factor H and DAF.'],
  ['Class switching of B cells to IgG', 'Class switching depends on T-cell help.'],
  ['Clearance of apoptotic cells and immune complexes, limiting exposure of nuclear antigens to the immune system', 'Correct. Early classical pathway deficiencies (C1q, C1r/s, C4, C2) strongly predispose to SLE (C1q over 90%). C1q binds apoptotic blebs and immune complexes and promotes their phagocytic clearance and C3b-mediated transport; without it, nuclear antigens persist, breaking tolerance. CH50 is low while AH50 is normal. Patients also have infections with encapsulated organisms.'],
  ['Negative selection of autoreactive T cells in the thymus', 'This depends on AIRE, not complement.']
 ], a:5,
 k:'Early classical complement deficiency (C1q, C4, C2) predisposes to SLE because C1q clears apoptotic cells and immune complexes; CH50 low, AH50 normal; C1q deficiency gives the highest lupus risk.'
},
{
 id:'gp192', s:'General principles', d:'Biochemistry',
 q:'A 58-year-old man is evaluated for bleeding gums, easy bruising, and leg pain for 2 months. He lives alone, has a long history of alcohol use disorder, and says he eats mostly white bread, canned meat, and coffee, with no fruit or vegetables. Temperature is 36.8 C, pulse 92/min, and blood pressure 114/70 mm Hg. He has swollen, purplish, bleeding gums and several loose teeth. There are perifollicular hemorrhages on the legs with corkscrew-shaped hairs, and a large bruise on the back of the right thigh. An old leg wound has reopened. Laboratory studies show normal platelets and normal clotting times. The physician explains to the students that a key step in building a fibrous structural protein fails in this condition, so the protein chains cannot form stable triple helices and are degraded or secreted in a weak form, explaining the fragile blood vessels and poor wound healing. She asks the students where in the cell this step takes place and which cofactor is required. He has had no fever, weight loss, or night sweats. He takes no medications or vitamins. He smokes one pack of cigarettes a day. His last dental visit was many years ago. Laboratory studies are shown.',
 labs:[['Platelets','224,000/mm3 (150,000-400,000)'],['PT','12.6 s (11-13.5)'],['aPTT','31 s (25-35)'],['Bleeding time','Prolonged'],['Hemoglobin','10.8 g/dL (13.5-17.5)'],['MCV','102 fL (80-100)'],['Plasma ascorbic acid','0.08 mg/dL (0.4-2.0)'],['Albumin','3.1 g/dL (3.5-5.0)'],['Ferritin','28 ng/mL (24-336)'],['Folate','2.4 ng/mL (more than 4)']],
 ask:'Which step of collagen synthesis is impaired, and where does it occur?',
 c:[
  ['Transcription of collagen genes in the nucleus', 'Transcription is not vitamin C dependent.'],
  ['Cleavage of terminal propeptides outside the cell', 'Defective peptidase causes dermatosparaxis-type Ehlers-Danlos syndrome.'],
  ['Glycosylation of hydroxylysine in the Golgi apparatus', 'Glycosylation follows hydroxylation and does not require vitamin C.'],
  ['Hydroxylation of proline and lysine residues on pro-alpha chains in the rough endoplasmic reticulum', 'Correct. Collagen synthesis: translation of pre-pro-alpha chains (Gly-X-Y repeats) into the RER; hydroxylation of proline and lysine by prolyl and lysyl hydroxylases (requiring vitamin C and iron); glycosylation of hydroxylysine; triple helix formation (procollagen) and secretion; extracellular cleavage of propeptides by procollagen peptidases; cross-linking by lysyl oxidase (copper). Scurvy (vitamin C deficiency) blocks hydroxylation, weakening the triple helix.'],
  ['Glycine substitution in the triple helix during translation', 'Glycine substitutions cause osteogenesis imperfecta.'],
  ['Assembly of fibrils in lysosomes', 'Lysosomes degrade, not assemble, collagen.'],
  ['Cross-linking of tropocollagen by lysyl oxidase in the extracellular space', 'This requires copper and is impaired in Menkes disease.']
 ], a:3,
 k:'Collagen: hydroxylation of proline/lysine in RER (vitamin C, iron; scurvy), glycosylation, triple helix, secretion, propeptide cleavage (EDS), lysyl oxidase cross-linking (copper; Menkes); glycine substitutions cause OI.'
},
{
 id:'gp193', s:'General principles', d:'Genetics',
 q:'A 29-year-old woman and her partner come for preconception counseling. Neither has a family history of genetic disease, and both are of northern European ancestry. Temperature in the woman is 36.8 C, pulse 72/min, and blood pressure 116/72 mm Hg. Examination is normal. The genetic counselor explains that in their population an autosomal recessive disease affecting chloride channels occurs in about 1 in 2,500 live births, and that the population is assumed to be in Hardy-Weinberg equilibrium. Carrier screening has not yet been done. The woman asks what the chance is that a child of theirs would be affected if they are not tested. The counselor first calculates the carrier frequency, then the chance that both are carriers, and then the chance that a child of two carriers is affected. She also explains that, after testing, the woman was found to be a carrier while her partner declined testing, and asks the students to recalculate the risk for that situation. The woman has a healthy sister who has not had carrier testing. The partner is an only child, and his parents have not been tested either. Neither partner has symptoms of lung or digestive disease. Population data are shown.',
 labs:[['Disease incidence','1 in 2,500 births'],['Inheritance','Autosomal recessive'],['Assumed equilibrium','Hardy-Weinberg'],['Family history, woman','Negative'],['Family history, partner','Negative'],['Ancestry','Northern European'],['Woman, carrier test','Positive (later)'],['Partner, carrier test','Declined'],['Consanguinity','None'],['Prior pregnancies','None']],
 ask:'After the woman is found to be a carrier and her partner is untested, what is the chance that their first child will be affected?',
 c:[
  ['About 1 in 4', 'This applies only if both are known carriers.'],
  ['About 1 in 50', 'This is the allele frequency, not the risk.'],
  ['About 1 in 625', 'This multiplies two carrier frequencies without the 1/4 factor and ignores her known status.'],
  ['About 1 in 25', 'This is the chance the partner is a carrier.'],
  ['About 1 in 200', 'This would apply with a carrier frequency of 1 in 50.'],
  ['About 1 in 2,500', 'This is the risk when neither partner is tested.'],
  ['About 1 in 100', 'Correct. q squared = 1/2,500, so q = 1/50 and the carrier frequency 2pq is about 2q = 1/25. With the woman a known carrier (probability 1), the partner has a 1/25 chance of being a carrier, and two carriers have a 1/4 chance per child: 1 x 1/25 x 1/4 = 1/100. If neither were tested, the risk is 1/25 x 1/25 x 1/4 = 1/2,500, the population incidence.']
 ], a:6,
 k:'Hardy-Weinberg: q from square root of disease incidence; carrier frequency about 2q; risk to child = P(parent 1 carrier) x P(parent 2 carrier) x 1/4; known carrier plus untested partner: 2q x 1/4.'
},
{
 id:'gp194', s:'General principles', d:'Pathology',
 q:'A 54-year-old woman with long-standing, poorly controlled rheumatoid arthritis is evaluated for leg swelling and foamy urine for 3 months. She has had active synovitis for most of the past 20 years because she could not afford biologic therapy and took only intermittent prednisone. Temperature is 36.8 C, pulse 84/min, and blood pressure 128/78 mm Hg. She has ulnar deviation and swan-neck deformities of the fingers, synovitis of the wrists, and pitting edema to the knees. The liver edge is palpable. Laboratory studies show nephrotic-range proteinuria. A kidney biopsy shows amorphous, pink, acellular material in the glomerular mesangium and capillary walls that stains with Congo red and shows apple-green birefringence under polarized light. Immunohistochemistry identifies the protein. The pathologist explains to the students that the deposited protein is derived from a circulating acute-phase reactant made by the liver in response to cytokines released during persistent inflammation. Laboratory studies are shown.',
 labs:[['Urine protein','6.8 g/24 h (less than 0.15)'],['Albumin','2.2 g/dL (3.5-5.0)'],['Total cholesterol','312 mg/dL (less than 200)'],['Creatinine','1.4 mg/dL (0.6-1.1)'],['C-reactive protein','6.2 mg/dL (less than 0.5)'],['ESR','78 mm/h (0-20)'],['Serum free light chain ratio','Normal'],['Serum protein electrophoresis','No monoclonal band'],['Congo red','Apple-green birefringence'],['Immunohistochemistry','Positive for serum amyloid A']],
 ask:'Which mechanism best explains her kidney disease?',
 c:[
  ['Prednisone damages podocytes directly', 'Corticosteroids treat, not cause, podocytopathy.'],
  ['Wild-type transthyretin deposits with age', 'This mainly affects the heart.'],
  ['Chronic IL-1, IL-6, and TNF-alpha drive hepatic production of serum amyloid A, which is cleaved and deposited as AA amyloid', 'Correct. Chronic inflammation (rheumatoid arthritis, inflammatory bowel disease, bronchiectasis, osteomyelitis, familial Mediterranean fever, injection drug use) leads to sustained hepatic SAA production; incomplete degradation by macrophages forms AA fibrils (beta-pleated sheet). Kidney (nephrotic syndrome), liver, spleen, and gut are affected. Other outcomes of chronic inflammation: fibrosis, granulation tissue, anemia of chronic disease, and cancer.'],
  ['Nonenzymatic glycation thickens the basement membrane', 'This describes diabetic nephropathy.'],
  ['Immune complexes deposit in the subepithelial space', 'This describes membranous nephropathy; Congo red would be negative.'],
  ['Monoclonal plasma cells produce immunoglobulin light chains that deposit as amyloid', 'AL amyloid is unlikely with a normal light chain ratio.'],
  ['Beta-2 microglobulin accumulates from reduced filtration', 'This occurs in long-term dialysis.']
 ], a:2,
 k:'Chronic inflammation outcomes: fibrosis, anemia of chronic disease, AA amyloidosis (IL-1/IL-6/TNF drive hepatic serum amyloid A); AA amyloid causes nephrotic syndrome; seen in RA, IBD, bronchiectasis, FMF.'
},
{
 id:'gp195', s:'General principles', d:'Physiology',
 q:'A 27-year-old man and his wife are evaluated for infertility after 14 months of trying to conceive. He is a competitive bodybuilder and admits that he has injected testosterone and other anabolic steroids in cycles for 3 years to build muscle. He has noticed that his testes have become smaller and that he has some tenderness under the nipples. Temperature is 36.8 C, pulse 64/min, and blood pressure 142/88 mm Hg. He is very muscular, with acne on the back and mild gynecomastia. Testes are soft and measure about 12 mL each (normal 15 to 25 mL). Semen analysis shows no sperm. The endocrinologist explains to the students why the injected hormone, despite being the main male androgen, causes loss of sperm production and testicular shrinkage, describing the feedback loops between the hypothalamus, pituitary, and testis, and the high local concentration of the hormone normally needed inside the testis. He advises stopping the injections. Laboratory studies are shown.',
 labs:[['Serum testosterone','1,480 ng/dL (300-1,000)'],['LH','Less than 0.2 mIU/mL (1.7-8.6)'],['FSH','Less than 0.2 mIU/mL (1.5-12.4)'],['Estradiol','68 pg/mL (10-40)'],['Inhibin B','Low'],['Hematocrit','53% (41-50)'],['HDL cholesterol','24 mg/dL (more than 40)'],['ALT','64 U/L (7-56)'],['Sperm concentration','None seen'],['Prolactin','10 ng/mL (2-18)']],
 ask:'Which mechanism best explains his azoospermia?',
 c:[
  ['Antisperm antibodies form after steroid injections', 'This would not explain low gonadotropins.'],
  ['Negative feedback suppresses GnRH, LH, and FSH, so Leydig cells stop making intratesticular testosterone and Sertoli cells lose FSH support', 'Correct. Exogenous androgens (and aromatized estradiol) suppress hypothalamic GnRH and pituitary LH/FSH. Without LH, Leydig cells stop producing testosterone, so intratesticular levels (normally far above serum) fall; without FSH, Sertoli cells lose support (low inhibin B, low ABP), and spermatogenesis stops, causing testicular atrophy and infertility. Effects include gynecomastia, erythrocytosis, low HDL, and acne. Recovery after stopping can take months.'],
  ['Obstruction of the vas deferens by muscle hypertrophy', 'Muscle growth does not obstruct the ducts; hormones are suppressed.'],
  ['Testosterone stimulates inhibin release, which blocks LH', 'Inhibin suppresses FSH and is low here.'],
  ['High prolactin suppresses GnRH', 'Prolactin is normal.'],
  ['Positive feedback by estradiol causes an LH surge', 'Estradiol positive feedback occurs in the female midcycle.'],
  ['Exogenous testosterone directly destroys germ cells by toxicity', 'Germ cells are not directly destroyed; the effect is hormonal and reversible.']
 ], a:1,
 k:'Exogenous androgens: negative feedback suppresses GnRH/LH/FSH; low intratesticular testosterone and Sertoli support cause azoospermia and testicular atrophy; gynecomastia (aromatization), erythrocytosis, low HDL.'
},
{
 id:'gp196', s:'General principles', d:'Pharmacology',
 q:'A 66-year-old man with a seizure disorder controlled for years on phenytoin is admitted for a severe flare of ulcerative colitis with profuse bloody diarrhea and poor oral intake for 2 weeks. He has lost 6 kg. His usual phenytoin dose has not changed. He has had no seizures, unsteadiness, or double vision. Temperature is 37.6 C, pulse 104/min, and blood pressure 108/66 mm Hg. He has mild abdominal tenderness and edema of the ankles. There is no nystagmus or ataxia. A routine total phenytoin level is reported as below the target range. The admitting resident proposes increasing the phenytoin dose. The clinical pharmacist advises against this and explains to the students that phenytoin is normally about 90% bound to a plasma protein, that only the unbound drug crosses into the brain and is cleared by the liver, and that his illness has changed the relationship between total and active drug. She orders a different measurement. He takes no other medications. Before this flare, his albumin was normal and his total phenytoin levels were consistently in the target range. He has not missed any doses, according to his wife and pharmacy records. He has no liver or kidney disease. Laboratory studies are shown.',
 labs:[['Total phenytoin','7.2 ug/mL (10-20)'],['Free phenytoin','1.6 ug/mL (1-2)'],['Albumin','1.9 g/dL (3.5-5.0)'],['Creatinine','0.9 mg/dL (0.7-1.3)'],['AST','28 U/L (10-40)'],['ALT','24 U/L (7-56)'],['Hemoglobin','9.8 g/dL (13.5-17.5)'],['C-reactive protein','8.4 mg/dL (less than 0.5)'],['Sodium','134 mEq/L (136-145)'],['Stool output','8-10 bloody stools/day']],
 ask:'Why should the phenytoin dose not be increased?',
 c:[
  ['The total level is falsely low due to laboratory interference from bilirubin', 'There is no bilirubin interference here.'],
  ['Low albumin lowers the free fraction, so more drug is bound and inactive', 'Low albumin increases the free fraction.'],
  ['Phenytoin is renally cleared and accumulates in kidney failure', 'Phenytoin is hepatically metabolized and kidney function is normal.'],
  ['Low albumin raises the free fraction, so the unbound (active) concentration is therapeutic despite a low total level', 'Correct. Highly protein-bound drugs (phenytoin, warfarin, valproate) have more free fraction when albumin is low (malnutrition, liver disease, nephrotic syndrome, inflammation) or when displaced by another drug (or uremia). Clearance of the free drug adjusts, so the free level stays similar while the total level falls. Raising the dose based on total level risks toxicity; measure free phenytoin.'],
  ['Inflammation induces CYP2C9, so higher doses would be needed', 'Inflammation tends to reduce CYP activity, and the free level is adequate.'],
  ['Phenytoin follows first-order kinetics at all doses', 'Phenytoin follows zero-order kinetics at therapeutic doses, adding to overdose risk.'],
  ['Phenytoin is not absorbed during diarrhea, so dose increases are ineffective', 'Absorption may vary, but the free level is therapeutic.']
 ], a:3,
 k:'Protein binding: low albumin or displacement raises free fraction; total level falls but free (active) level stays therapeutic; dose by free level (phenytoin, valproate); phenytoin has zero-order kinetics.'
},
{
 id:'gp197', s:'General principles', d:'Microbiology',
 q:'A 71-year-old man is admitted with fever, cough, and confusion. A chest radiograph shows right lower lobe consolidation, and blood cultures grow gram-positive diplococci that are alpha-hemolytic and optochin sensitive. He is treated with ceftriaxone and vancomycin and recovers. Susceptibility testing shows high-level resistance to penicillin. The microbiology laboratory sequences the strain and finds that its genes for penicillin-binding proteins are mosaics: segments of the genes closely match the corresponding genes of commensal viridans streptococci in the mouth, which are naturally less susceptible to penicillin. No beta-lactamase is produced and no plasmids are found. The laboratory director explains to the students that this species can take up naked DNA released from dead bacteria in its environment and incorporate it into its chromosome by homologous recombination, a process that does not require a virus or cell-to-cell contact. Laboratory studies are shown.',
 labs:[['Blood culture','Streptococcus pneumoniae'],['Optochin','Sensitive'],['Bile solubility','Soluble'],['Penicillin MIC','4 ug/mL (resistant)'],['Ceftriaxone MIC','1 ug/mL'],['Vancomycin MIC','0.5 ug/mL'],['Beta-lactamase','Negative'],['Plasmids','None detected'],['pbp2x, pbp2b, pbp1a','Mosaic genes with viridans segments'],['Leukocytes','18,400/mm3 (4,500-11,000)']],
 ask:'By which mechanism did this organism most likely acquire penicillin resistance?',
 c:[
  ['Conjugation: transfer of a plasmid through a sex pilus', 'No plasmid is present, and conjugation requires cell contact.'],
  ['Specialized transduction: transfer of genes next to a prophage insertion site', 'This transfers toxin genes such as diphtheria and cholera toxins.'],
  ['Point mutation in DNA gyrase', 'Gyrase mutations cause fluoroquinolone resistance.'],
  ['Generalized transduction: packaging of random bacterial DNA in a phage', 'Transduction requires a bacteriophage.'],
  ['Transposition of a beta-lactamase gene', 'No beta-lactamase is produced.'],
  ['Transformation: uptake of free DNA from related streptococci and recombination into the chromosome, producing altered penicillin-binding proteins', 'Correct. Naturally competent bacteria (Streptococcus pneumoniae, Haemophilus influenzae, Neisseria) take up naked DNA and recombine it (transformation). Pneumococcal penicillin resistance arises from mosaic PBP genes acquired from viridans streptococci, lowering beta-lactam affinity; no beta-lactamase is involved, so beta-lactamase inhibitors do not help. DNase blocks transformation.'],
  ['Acquisition of an efflux pump on a phage', 'Efflux pumps cause macrolide and tetracycline resistance.']
 ], a:5,
 k:'Transformation: competent bacteria (S. pneumoniae, H. influenzae, Neisseria) take up naked DNA and recombine it; pneumococcal penicillin resistance from mosaic PBP genes (viridans streptococci), no beta-lactamase; DNase-sensitive.'
},
{
 id:'gp198', s:'General principles', d:'Immunology',
 q:'A 5-month-old boy is evaluated for chronic diarrhea, failure to thrive, persistent oral thrush, and a cough that began 2 weeks ago. He had a severe rash after a live vaccine was given abroad. Newborn screening was not performed. Temperature is 38.4 C, pulse 156/min, and respirations 52/min. He is below the 3rd percentile for weight. There is oral thrush, and no tonsils or palpable lymph nodes. Chest radiograph shows bilateral interstitial infiltrates and no thymic shadow. Bronchoalveolar lavage shows Pneumocystis jirovecii. Flow cytometry shows almost no T cells and nonfunctional B cells, while natural killer cells, neutrophils, and monocytes are present in normal numbers. Despite profound immunodeficiency, he has not had repeated invasive pyogenic infections in the first months of life. The immunologist explains to the students which arms of immunity are intact and why, and plans a hematopoietic stem cell transplant. The students are asked which feature distinguishes the missing arm from the intact one. His parents are not related, and there is no family history of early infant deaths or immune disorders. His mother had an uncomplicated pregnancy. He was breastfed and received no blood transfusions. He has an older sister who is healthy. Laboratory studies are shown.',
 labs:[['CD3+ T cells','40/mm3 (2,500-5,500)'],['CD19+ B cells','620/mm3 (300-2,000)'],['CD16/56+ NK cells','480/mm3 (170-1,100)'],['Neutrophils','4,200/mm3 (1,500-8,500)'],['IgG','Low (maternal decline)'],['IgA','Undetectable'],['IgM','Undetectable'],['T-cell receptor excision circles','Absent'],['Lymphocyte proliferation to mitogens','Absent'],['IL7R gene','Pathogenic variant']],
 ask:'Which feature is characteristic of the immune arm that is missing in this infant?',
 c:[
  ['Receptors generated by somatic gene rearrangement, giving highly diverse antigen specificity and immunologic memory', 'Correct. Adaptive immunity (T and B cells) uses RAG-mediated VDJ recombination to create diverse, clonally distributed receptors, with clonal expansion and memory; responses take days at first and are faster on re-exposure. Innate immunity (neutrophils, macrophages, NK cells, complement, epithelial barriers) uses germline-encoded pattern-recognition receptors, responds within hours, and has no classic memory. IL-7 receptor alpha deficiency causes T-negative, B-positive, NK-positive SCID: T cells are absent and B cells are present but nonfunctional without T-cell help.'],
  ['Germline-encoded pattern-recognition receptors such as Toll-like receptors', 'These belong to innate immunity, which is intact.'],
  ['Phagocytosis and killing using an oxidative burst', 'This is neutrophil and macrophage function, which is intact.'],
  ['Response within minutes to hours of first exposure', 'Rapid response is typical of innate immunity.'],
  ['Release of acute-phase proteins by the liver', 'Acute-phase responses are part of innate immunity.'],
  ['Activation of complement by mannose-binding lectin', 'The lectin pathway is innate.'],
  ['Killing of cells lacking MHC class I without prior sensitization', 'This is NK cell function, which is intact.']
 ], a:0,
 k:'Adaptive immunity: T and B cells with RAG-generated diverse receptors, clonal expansion, memory, slower first response; innate: germline PRRs (TLRs), rapid, no memory (neutrophils, macrophages, NK, complement); SCID removes adaptive arm.'
},
{
 id:'gp199', s:'General principles', d:'Biochemistry',
 q:'In a biochemistry laboratory, students study the kinetics of a purified liver enzyme that converts a substrate to product. They measure the initial reaction velocity at several substrate concentrations, first without any added compound and then in the presence of a fixed concentration of an experimental drug that resembles the substrate in structure. They plot the data and calculate the maximum velocity and the substrate concentration that gives half-maximal velocity. They also find that adding a very large amount of substrate overcomes the effect of the drug. In a third experiment, a different compound that binds the enzyme at a separate site is tested and lowers the maximum velocity without changing the half-maximal substrate concentration. The instructor asks the students to interpret the effect of the experimental drug and to predict what the double-reciprocal plot would show. Results are summarized.',
 labs:[['Without drug: Vmax','100 umol/min'],['Without drug: Km','2 mM'],['With structurally similar drug: Vmax','100 umol/min'],['With structurally similar drug: Km','6 mM'],['Effect reversed by high substrate','Yes'],['With separate-site compound: Vmax','50 umol/min'],['With separate-site compound: Km','2 mM'],['Separate-site compound reversed by high substrate','No'],['Enzyme concentration','Constant'],['Temperature and pH','Constant']],
 ask:'Which statement best describes the structurally similar drug?',
 c:[
  ['It is an irreversible inhibitor that destroys the enzyme', 'Irreversible inhibition cannot be overcome by substrate.'],
  ['It is a noncompetitive inhibitor: it lowers Vmax without changing Km', 'This describes the separate-site compound.'],
  ['It is an uncompetitive inhibitor: it lowers both Vmax and Km', 'This gives parallel lines on a double-reciprocal plot.'],
  ['It is an allosteric activator that lowers Km', 'Km increased, indicating inhibition.'],
  ['It is a competitive inhibitor: it raises the apparent Km without changing Vmax, and the Lineweaver-Burk lines intersect on the y-axis', 'Correct. Competitive inhibitors resemble substrate and bind the active site, so high substrate overcomes them: apparent Km increases (lower apparent affinity), Vmax unchanged; on a Lineweaver-Burk plot (1/V vs 1/[S]), the y-intercept (1/Vmax) is the same and the slope rises. Noncompetitive inhibitors bind another site, lower Vmax, leave Km unchanged, and lines intersect on the x-axis. Potency of a drug relates to Km/EC50; efficacy to Vmax.'],
  ['It increases the amount of enzyme', 'Enzyme concentration was constant; more enzyme would raise Vmax.'],
  ['It has no effect because Vmax is unchanged', 'Km tripled, so the reaction is slower at low substrate concentrations.']
 ], a:4,
 k:'Enzyme kinetics: competitive inhibitor raises Km, same Vmax, overcome by substrate, LB lines cross on y-axis; noncompetitive lowers Vmax, same Km, lines cross on x-axis; uncompetitive lowers both (parallel lines).'
},
{
 id:'gp200', s:'General principles', d:'Genetics',
 q:'A 3-year-old girl is evaluated for recurrent respiratory infections, poor weight gain, and greasy, foul-smelling stools. Sweat chloride is elevated, and genetic testing shows that she is homozygous for a common pathogenic variant in the gene that causes cystic fibrosis. Her parents are surprised because only her mother carries the variant; her father tested negative on full gene sequencing, and paternity was confirmed by DNA markers on other chromosomes. A prenatal chorionic villus sample from this pregnancy had shown trisomy 7 confined to the placenta, while later amniocentesis showed a normal karyotype. Testing with DNA markers along chromosome 7 shows that the girl has two identical copies of one maternal chromosome 7 and no paternal chromosome 7. Temperature is 37.2 C, pulse 112/min, and respirations 28/min. She is at the 5th percentile for weight. The geneticist explains to the students how this situation most likely arose and why it allowed her to have a recessive disease with only one carrier parent. Her mother is healthy and was 37 years old at the time of the pregnancy. The girl has had two hospitalizations for pneumonia, and Pseudomonas aeruginosa has been isolated from her sputum. She has a healthy older brother. Results are shown.',
 labs:[['Sweat chloride','96 mmol/L (less than 30)'],['CFTR genotype','F508del homozygous'],['Mother, CFTR','F508del heterozygous'],['Father, CFTR sequencing','No variants'],['Paternity markers, other chromosomes','Confirmed'],['Chromosome 7 markers','Two identical maternal copies, no paternal'],['Karyotype','46,XX'],['Chorionic villus sample','Trisomy 7'],['Amniocentesis karyotype','46,XX'],['Fecal elastase','Low']],
 ask:'Which mechanism best explains her disease?',
 c:[
  ['Nonpaternity, with a biological father who carries the variant', 'Paternity was confirmed.'],
  ['Germline mosaicism in the father', 'The child has no paternal chromosome 7.'],
  ['Robertsonian translocation involving chromosome 7', 'Robertsonian translocations involve acrocentric chromosomes.'],
  ['Maternal uniparental heterodisomy', 'Heterodisomy gives two different maternal chromosomes, unlikely to make her homozygous.'],
  ['A new mutation arose on the paternal chromosome in the sperm of the father', 'Markers show no paternal chromosome 7.'],
  ['Trisomy rescue with loss of the paternal chromosome 7, producing maternal uniparental isodisomy that made the CFTR variant homozygous', 'Correct. Uniparental disomy often follows trisomy rescue (loss of one of three chromosomes in a trisomic conceptus; here confined placental mosaicism was a clue) or monosomy rescue. Isodisomy (two identical copies, from a meiosis II error or duplication) can unmask a recessive disease with only one carrier parent. Heterodisomy (both homologs from one parent) does not. UPD of imprinted regions (chromosomes 11, 15) causes imprinting disorders.'],
  ['Loss of imprinting of the CFTR gene', 'CFTR is not imprinted.']
 ], a:5,
 k:'Uniparental disomy: usually trisomy rescue (placental mosaicism clue); isodisomy can unmask a recessive disease with one carrier parent (e.g. CF); heterodisomy does not; UPD of imprinted regions causes Prader-Willi, Angelman, Beckwith-Wiedemann.'
},
{
 id:'bc121', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 9-month-old boy of Ashkenazi Jewish descent is evaluated for loss of milestones. He smiled, rolled over, and sat with support by 6 months, but over the past 3 months he has stopped sitting, no longer reaches for toys, and seems not to follow faces. He startles excessively and extends his arms and legs in response to ordinary household sounds. His parents are healthy. Temperature is 36.9 C, pulse 120/min, and respirations 30/min. Head circumference is at the 90th percentile. He has generalized hypotonia with brisk reflexes. Fundoscopy shows a bright red spot at the center of each macula surrounded by a pale, whitish retina. The liver and spleen are not enlarged. Leukocyte enzyme testing is ordered. The geneticist explains to the students that neurons in this disease become swollen with membrane-bound inclusions arranged in concentric layers like an onion and that the pale retina around the macula reflects ganglion cells filled with stored lipid. The students are asked to identify the enzyme and the stored substance. He was born at term after an uneventful pregnancy, and his newborn screening was normal. He has no seizures yet. His parents have a healthy older daughter. Both of their families come from the same community. Laboratory studies are shown.',
 labs:[['Hexosaminidase A activity','Less than 1% of normal'],['Hexosaminidase B activity','Normal'],['Beta-glucocerebrosidase','Normal'],['Sphingomyelinase','Normal'],['Galactocerebrosidase','Normal'],['Arylsulfatase A','Normal'],['Liver span','Normal for age'],['Spleen','Not palpable'],['Brain MRI','Thalamic hyperdensity, white matter changes'],['HEXA gene','Two pathogenic variants']],
 ask:'Which substance accumulates in the neurons of this patient?',
 c:[
  ['Globotriaosylceramide', 'Fabry disease causes neuropathic pain and angiokeratomas.'],
  ['Sphingomyelin', 'Niemann-Pick disease also has a cherry-red spot but causes hepatosplenomegaly and foam cells.'],
  ['GM2 ganglioside', 'Correct. Tay-Sachs disease: autosomal recessive HEXA deficiency (hexosaminidase A) causes lysosomal accumulation of GM2 ganglioside in neurons (onion-skin lamellar inclusions). Features: developmental regression from about 6 months, exaggerated startle (hyperacusis), cherry-red macula, macrocephaly, no hepatosplenomegaly (unlike Niemann-Pick). Carrier frequency is higher in Ashkenazi Jewish populations.'],
  ['Cerebroside sulfate', 'Metachromatic leukodystrophy is due to arylsulfatase A deficiency.'],
  ['Galactocerebroside', 'Krabbe disease causes globoid cells and peripheral neuropathy.'],
  ['Glucocerebroside', 'Gaucher disease causes hepatosplenomegaly and bone crises.'],
  ['Heparan sulfate and dermatan sulfate', 'These accumulate in Hurler and Hunter syndromes with coarse facies.']
 ], a:2,
 k:'Tay-Sachs: AR hexosaminidase A (HEXA) deficiency, GM2 ganglioside; regression, hyperacusis startle, cherry-red spot, onion-skin lysosomes, no hepatosplenomegaly; Ashkenazi Jewish.'
},
{
 id:'bc122', s:'Biochem & genetics', d:'Genetics',
 q:'A 2-week-old boy is evaluated for severe hypotonia and poor feeding requiring a nasogastric tube. He was born at 38 weeks after a pregnancy with reduced fetal movements. Temperature is 36.7 C, pulse 140/min, and respirations 38/min. He has a weak cry, almond-shaped eyes, a thin upper lip, small hands and feet, and undescended testes. Chromosomal microarray shows no deletion. The geneticist orders a methylation-specific test of a region on chromosome 15 and explains to the students that, at this region, certain genes are normally expressed only from the copy inherited from one parent because the other copy is silenced, and that the mark responsible for silencing is erased and reset during formation of eggs and sperm according to the sex of the parent. The test shows only the methylation pattern associated with the maternal chromosome. Further testing reveals two maternal copies of chromosome 15. The geneticist explains how the silencing mark is maintained in body cells after fertilization. His mother is 42 years old and had an uncomplicated pregnancy apart from reduced movement. His father is healthy. There is no family history of developmental disorders. He has a healthy older sister, now 6 years old. Results are shown.',
 labs:[['Chromosomal microarray','No deletion'],['Methylation-specific PCR at SNRPN','Only maternal (methylated) pattern'],['Chromosome 15 markers','Two maternal copies'],['Karyotype','46,XY'],['Glucose','68 mg/dL (40-100)'],['Creatine kinase','Normal'],['TSH','2.8 uU/mL (0.7-6.4)'],['Sodium','139 mEq/L (136-145)'],['Testes','Bilateral undescended'],['Brain MRI','Normal']],
 ask:'Which mechanism silences the imprinted genes on the maternal copy of this region?',
 c:[
  ['Point mutations introduced into maternal genes', 'Imprinting is epigenetic and does not change DNA sequence.'],
  ['MicroRNA degradation of maternal transcripts in each cell', 'Imprinting acts at the DNA and chromatin level.'],
  ['Random X-inactivation of maternal genes', 'Chromosome 15 is an autosome; X-inactivation is random and limited to X.'],
  ['Deletion of the maternal genes during oogenesis', 'Imprinting silences genes without deleting them.'],
  ['Methylation of cytosines in CpG islands of the imprinting control region, established in the germline and copied to daughter cells by maintenance DNA methyltransferase', 'Correct. Genomic imprinting relies on parent-specific DNA methylation of CpG sites (with associated histone marks), set in eggs or sperm and preserved after fertilization by DNMT1 during replication. At 15q11-q13, paternal SNRPN and other genes are active and their maternal copies methylated and silent; loss of paternal expression (deletion, maternal UPD, imprinting defect) causes Prader-Willi syndrome. Methylation testing detects all three causes.'],
  ['Trinucleotide repeat expansion of maternal genes', 'Repeat expansions cause anticipation disorders.'],
  ['Histone acetylation that compacts maternal chromatin', 'Histone acetylation relaxes chromatin and activates transcription.']
 ], a:4,
 k:'Imprinting: parent-specific CpG methylation of imprinting control regions set in germline, maintained by DNMT1; 15q11-q13 maternal copy silenced, so loss of paternal expression (deletion, maternal UPD, imprinting defect) gives Prader-Willi; methylation testing detects all.'
},
{
 id:'bc123', s:'Biochem & genetics', d:'Biochemistry',
 q:'Four people develop flushing of the face and upper body, a throbbing headache, a peppery or metallic taste in the mouth, palpitations, and diarrhea within 20 minutes of eating grilled tuna steaks at a restaurant. Two also develop hives and mild wheezing. None has a known fish allergy, and all have eaten tuna many times before without symptoms. The tuna had been left unrefrigerated on a loading dock for several hours before being frozen. Temperature in the most ill person is 37.0 C, pulse 118/min, and blood pressure 96/58 mm Hg. There is diffuse erythema of the face and chest and scattered urticarial wheals. All improve within hours after treatment with antihistamines. The health department tests the remaining fish. An investigator explains to the students that bacteria growing in the warm fish converted one of its abundant free amino acids into a compound by removing a carboxyl group, and that cooking and freezing do not destroy this product. The students are asked to identify the reaction. Similar outbreaks have been reported at other restaurants supplied by the same distributor. No one in the group has a history of asthma or chronic urticaria. Laboratory studies are shown.',
 labs:[['Fish histamine level','Markedly elevated'],['Fish appearance','Normal'],['Serum tryptase, most ill person','4.6 ng/mL (less than 11.4)'],['Leukocytes','8,200/mm3 (4,500-11,000)'],['Potassium','3.9 mEq/L (3.5-5.0)'],['Glucose','104 mg/dL (70-100)'],['ECG','Sinus tachycardia'],['Symptom onset','10-30 minutes after eating'],['Affected','4 of 4 who ate tuna'],['Prior fish allergy','None']],
 ask:'Which reaction produced the toxic compound in the fish?',
 c:[
  ['Decarboxylation of histidine to histamine by a pyridoxal phosphate-dependent decarboxylase', 'Correct. Scombroid poisoning: bacteria in improperly stored dark-meat fish (tuna, mackerel, mahi-mahi) decarboxylate free histidine to histamine (histidine decarboxylase, a vitamin B6-dependent enzyme in humans too). Histamine is heat stable, so cooking does not help. Symptoms mimic allergy (flushing, headache, urticaria, diarrhea), but tryptase is normal because mast cells are not activated. Treat with H1 and H2 antihistamines.'],
  ['Formation of ciguatoxin by dinoflagellates', 'Ciguatera causes temperature reversal and occurs in reef fish.'],
  ['Decarboxylation of ornithine to putrescine', 'Putrescine is a polyamine that may increase toxicity but is not the main toxin.'],
  ['Hydroxylation of tyrosine to DOPA', 'This is the first step of catecholamine synthesis.'],
  ['IgE-mediated mast cell degranulation', 'No allergy is present, and tryptase is normal.'],
  ['Decarboxylation of glutamate to GABA', 'GABA does not cause flushing and urticaria.'],
  ['Hydroxylation of tryptophan to serotonin', 'Serotonin synthesis requires tryptophan hydroxylase and does not cause this syndrome.']
 ], a:0,
 k:'Histidine decarboxylase (B6) converts histidine to histamine; scombroid poisoning from bacterial decarboxylation in spoiled tuna/mackerel: flushing, headache, urticaria, normal tryptase; heat stable; treat with antihistamines.'
},
{
 id:'bc124', s:'Biochem & genetics', d:'Genetics',
 q:'A newborn boy is evaluated for severe hypotonia, poor suck, and breathing difficulty requiring ventilation. The pregnancy was complicated by excess amniotic fluid and reduced fetal movement. He has a tented upper lip, facial weakness, and bilateral clubfeet. His 31-year-old mother has had mild hand stiffness and difficulty letting go of objects for several years, which she thought was normal. She has early cataracts and frontal hair thinning. On examination, she cannot relax her grip quickly after a handshake, and tapping the base of her thumb causes a sustained contraction. Her own father developed cataracts at age 60 but had no muscle symptoms. Genetic testing of the family shows repeat expansions in the same gene in all three. The geneticist explains to the students why the infant is much more severely affected and why this severe neonatal form occurs almost exclusively when the gene is inherited from the mother. Results are shown.',
 labs:[['Grandfather: CTG repeats','62'],['Mother: CTG repeats','480'],['Infant: CTG repeats','More than 1,500'],['Normal repeat number','5-34'],['Gene','DMPK, 3-prime untranslated region'],['Infant: creatine kinase','Normal'],['Mother: EMG','Myotonic discharges'],['Mother: ECG','First-degree AV block'],['Mother: glucose','Impaired tolerance'],['Infant: brain MRI','Ventriculomegaly']],
 ask:'Which mechanism best explains the severity of the disease in the infant?',
 c:[
  ['Mitochondrial inheritance with heteroplasmy', 'The repeats are nuclear and transmitted by both sexes.'],
  ['Contraction of the repeat during spermatogenesis', 'The infant inherited a larger expansion from the mother.'],
  ['Paternal imprinting of the DMPK gene', 'DMPK is not imprinted.'],
  ['Large expansion of an unstable CTG repeat during maternal transmission, an example of anticipation', 'Correct. Myotonic dystrophy type 1 is an autosomal dominant CTG repeat expansion in the DMPK 3-prime UTR; the toxic RNA sequesters splicing regulators (muscleblind), causing missplicing (chloride channel, insulin receptor). Repeats expand across generations (anticipation): mild cataracts (grandfather), classic adult disease (mother), congenital DM1 with huge expansions almost always from the mother. Huntington disease expands mainly through the father; fragile X CGG through the mother.'],
  ['Expansion of a CAG repeat encoding polyglutamine', 'This describes Huntington disease and spinocerebellar ataxias.'],
  ['New mutation in the infant unrelated to the mother', 'The mother and grandfather carry expansions.'],
  ['Expansion of a GAA repeat that reduces frataxin expression', 'This describes Friedreich ataxia, which is recessive.']
 ], a:3,
 k:'Myotonic dystrophy type 1: AD CTG expansion in DMPK 3-prime UTR (RNA toxicity); anticipation; congenital DM1 (hypotonia, respiratory failure) almost always maternally transmitted; HD expands paternally, fragile X maternally.'
},
{
 id:'bc125', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 34-year-old man who recently emigrated from a country with a high tuberculosis burden is evaluated for fatigue 4 months after starting treatment for latent tuberculosis. He takes a single drug daily and was not given any vitamin supplements. He also reports numbness and tingling in his feet. He drinks alcohol heavily on weekends. Temperature is 36.8 C, pulse 96/min, and blood pressure 118/74 mm Hg. He has pale conjunctivae and reduced pinprick sensation in a stocking distribution. Laboratory studies show a microcytic anemia with high serum iron and ferritin. A bone marrow aspirate stained with Prussian blue shows nucleated red cell precursors with blue granules arranged in a ring around the nucleus. The hematologist explains to the students that the drug depleted a vitamin required by the first and rate-limiting enzyme of heme synthesis in the mitochondria, and asks which two substrates this enzyme combines. Vitamin replacement is started. Laboratory studies are shown.',
 labs:[['Hemoglobin','8.6 g/dL (13.5-17.5)'],['MCV','72 fL (80-100)'],['RDW','19% (11.5-14.5)'],['Serum iron','212 ug/dL (60-170)'],['Ferritin','680 ng/mL (24-336)'],['Transferrin saturation','74% (20-50)'],['Pyridoxal 5-phosphate','Low'],['Lead','Less than 5 ug/dL'],['Bone marrow','Ring sideroblasts'],['Free erythrocyte protoporphyrin','Low']],
 ask:'Which substrates are combined by the enzyme affected in this patient?',
 c:[
  ['Acetyl-CoA and oxaloacetate', 'These form citrate in the TCA cycle.'],
  ['Protoporphyrin IX and ferrous iron', 'Ferrochelatase, also inhibited by lead, inserts iron.'],
  ['Serine and palmitoyl-CoA', 'These form sphingosine in sphingolipid synthesis.'],
  ['Two molecules of aminolevulinic acid', 'ALA dehydratase (inhibited by lead) combines two ALA molecules to form porphobilinogen.'],
  ['Glutamate and cysteine', 'These begin glutathione synthesis.'],
  ['Arginine and glycine', 'These form creatine with methionine.'],
  ['Glycine and succinyl-CoA', 'Correct. Aminolevulinic acid synthase (ALAS2 in erythroid cells), in mitochondria, condenses glycine and succinyl-CoA to delta-aminolevulinic acid and requires pyridoxal phosphate (B6). Isoniazid depletes B6 (also causing neuropathy), producing sideroblastic anemia: microcytosis, iron overload, ring sideroblasts (iron-laden mitochondria). Other causes: alcohol, lead, copper deficiency, X-linked ALAS2 mutations. Give pyridoxine.']
 ], a:6,
 k:'Heme synthesis: ALA synthase (mitochondria, rate-limiting, B6) condenses glycine and succinyl-CoA; isoniazid B6 depletion causes sideroblastic anemia (microcytic, iron overload, ring sideroblasts); lead inhibits ALA dehydratase and ferrochelatase.'
},
{
 id:'bc126', s:'Biochem & genetics', d:'Genetics',
 q:'A 41-year-old woman, gravida 2, para 1, at 20 weeks of gestation is referred after an anatomy ultrasound showed fetal growth restriction, a strawberry-shaped skull, bilateral choroid plexus cysts, a ventricular septal defect, persistently clenched hands with overlapping fingers, and rounded soles of the feet. Excess amniotic fluid is present. Her first child, born when she was 28, is healthy. Neither partner has a family history of chromosomal disease. Temperature is 36.8 C, pulse 82/min, and blood pressure 124/78 mm Hg. Fundal height is 21 cm. Amniocentesis shows 47 chromosomes with three copies of chromosome 18 in all cells examined. DNA marker studies show that the extra chromosome 18 came from the mother. The counselor explains to the couple the most likely cause of the abnormality, why its risk increases with maternal age, and the chance that a future pregnancy would be affected. Results are shown.',
 labs:[['Karyotype','47,XY,+18 (nonmosaic)'],['Origin of extra chromosome','Maternal'],['Parental karyotypes','Normal'],['First-trimester PAPP-A','Low'],['First-trimester free beta-hCG','Low'],['Second-trimester AFP','Low'],['Second-trimester unconjugated estriol','Low'],['Fetal echocardiogram','VSD'],['Fetal growth','Below 3rd percentile'],['Amniotic fluid index','Increased']],
 ask:'Which mechanism most likely caused this fetal condition?',
 c:[
  ['Uniparental disomy of chromosome 18', 'UPD involves two copies, not three.'],
  ['Nondisjunction of chromosome 18 during maternal meiosis, which becomes more frequent as oocytes age', 'Correct. Most full trisomy 18 (Edwards syndrome) results from maternal meiotic nondisjunction, which rises with maternal age (oocytes arrested in prophase I for decades, with weakening cohesion). With normal parental karyotypes, recurrence risk is low (about 1% or age-related risk). Features: clenched hands with overlapping fingers, rocker-bottom feet, VSD, micrognathia, prominent occiput, choroid plexus cysts; most die within the first year.'],
  ['Postzygotic mitotic nondisjunction producing mosaicism', 'All cells are trisomic, and the extra chromosome is maternal.'],
  ['Microdeletion of chromosome 18q', 'A deletion would not produce 47 chromosomes.'],
  ['Triploidy from fertilization by two sperm', 'Triploidy has 69 chromosomes.'],
  ['An unbalanced Robertsonian translocation inherited from a parent', 'Robertsonian translocations involve acrocentric chromosomes (13, 14, 15, 21, 22), and parental karyotypes are normal.'],
  ['Paternal meiotic nondisjunction associated with advanced paternal age', 'The extra chromosome is maternal.']
 ], a:1,
 k:'Trisomy 18: usually maternal meiotic nondisjunction (rises with maternal age); low recurrence with normal parental karyotypes; clenched hands, rocker-bottom feet, VSD, choroid plexus cysts, strawberry skull; all screening markers low.'
},
{
 id:'mu139', s:'Multisystem', d:'Histology',
 q:'A 52-year-old man is evaluated 6 months after two serious illnesses in the same year. In January, he took large amounts of acetaminophen for a dental abscess while drinking heavily and developed acute liver injury with an ALT above 4,000 U/L; he was treated with N-acetylcysteine and recovered completely. In June, he had a large anterior wall myocardial infarction that was treated with a stent after a delay of 8 hours. Temperature is 36.8 C, pulse 72/min, and blood pressure 118/72 mm Hg. He has mild exertional dyspnea and bibasilar crackles. Liver tests are now normal, and ultrasound shows a normal-sized liver. Echocardiography shows a thin, akinetic anterior wall. Cardiac MRI shows dense late gadolinium enhancement through the full thickness of the anterior wall. A pathology instructor uses his case to compare how different tissues respond to injury, explaining that the outcome depends on whether the surviving specialized cells can re-enter the cell cycle and on whether the connective tissue framework survives. He has since stopped drinking alcohol. He takes aspirin, a statin, a beta-blocker, and an ACE inhibitor daily. Laboratory studies are shown.',
 labs:[['ALT, January peak','4,280 U/L (7-56)'],['ALT, now','28 U/L (7-56)'],['INR, January peak','3.1 (0.8-1.2)'],['INR, now','1.0 (0.8-1.2)'],['Troponin I, June peak','86 ng/mL (less than 0.04)'],['Ejection fraction','34% (55-70)'],['Anterior wall thickness','5 mm (normal 8-11)'],['Late gadolinium enhancement','Transmural anterior'],['BNP','420 pg/mL (less than 100)'],['Albumin','4.0 g/dL (3.5-5.0)']],
 ask:'Which statement best explains the different outcomes in his liver and heart?',
 c:[
  ['Cardiac healing failed because N-acetylcysteine was not given', 'N-acetylcysteine replenishes glutathione for acetaminophen toxicity only.'],
  ['Hepatocytes are stable cells that re-enter the cell cycle from G0 and regenerate on an intact reticulin framework, whereas cardiac myocytes are permanent cells that cannot divide, so necrotic myocardium is replaced by scar', 'Correct. Labile cells (epidermis, GI epithelium, marrow) divide continuously from stem cells; stable (quiescent) cells (hepatocytes, proximal tubule, fibroblasts) are in G0 but can re-enter the cycle; permanent cells (cardiac myocytes, neurons, skeletal muscle with limited satellite cell repair) cannot. Regeneration needs an intact extracellular matrix; otherwise healing is by fibrosis.'],
  ['Hepatocytes are permanent cells, but liver stem cells replace them completely after any injury', 'Hepatocytes themselves are stable cells that divide after injury.'],
  ['The heart lacks fibroblasts', 'Cardiac fibroblasts produce the scar.'],
  ['Cardiac myocytes regenerate from bone marrow cells after 6 months', 'Bone marrow cells do not meaningfully regenerate myocardium.'],
  ['Cardiac myocytes are labile cells that continuously divide', 'Cardiac myocytes are essentially nondividing.'],
  ['Both tissues heal by scar formation, but the liver scar is not visible on imaging', 'The liver regenerated; acetaminophen injury with intact framework heals without fibrosis.']
 ], a:1,
 k:'Cell regeneration: labile (epithelia, marrow), stable/quiescent in G0 (hepatocytes, tubules) regenerate if matrix intact, permanent (cardiac myocytes, neurons) heal by fibrosis.'
},
{
 id:'mu140', s:'Multisystem', d:'Anatomy',
 q:'A 3-week-old boy is brought to the clinic because his umbilicus has remained wet since the cord fell off. His mother notices clear, yellowish fluid dripping from the navel, especially when he cries or strains, and the diaper area around the navel smells like urine. He was born at term and has been feeding and growing well. Temperature is 36.9 C, pulse 136/min, and respirations 36/min. The umbilical stump has healed, but there is a small moist opening at its center that leaks clear fluid with crying. There is no granulation tissue, no stool, and no surrounding redness. Fluid from the opening is collected and tested. Ultrasound shows a tubular structure extending from the umbilicus along the midline anterior abdominal wall toward the dome of the bladder. A voiding cystourethrogram shows contrast flowing from the bladder into this channel and out of the umbilicus, with no obstruction of the urethra. The pediatric surgeon explains to the students the embryologic origin of the channel and the structure it normally becomes. He has no fever, feeding problems, or abdominal distension. His urine stream is normal. His parents report no other medical concerns, and his newborn screen was normal. Laboratory studies are shown.',
 labs:[['Umbilical fluid creatinine','48 mg/dL'],['Serum creatinine','0.3 mg/dL (0.2-0.4)'],['Umbilical fluid urea','High'],['Umbilical fluid pH','6.2'],['Umbilical fluid bilirubin','Negative'],['Urinalysis','Normal'],['Ultrasound','Tubular tract umbilicus to bladder dome'],['VCUG','Bladder to umbilicus fistula'],['Posterior urethral valves','Absent'],['Leukocytes','9,400/mm3 (5,000-19,500)']],
 ask:'This channel is a persistent remnant of which embryologic structure?',
 c:[
  ['Mesonephric duct, whose remnant forms the ductus deferens', 'This forms male genital ducts.'],
  ['Cloacal membrane, whose remnant forms the anal membrane', 'This forms the anal and urogenital membranes.'],
  ['Vitelline duct, whose remnant normally disappears', 'A patent vitelline duct drains meconium or stool.'],
  ['Ductus venosus, whose remnant becomes the ligamentum venosum', 'This lies in the liver.'],
  ['Umbilical arteries, whose remnants become the medial umbilical ligaments', 'These are obliterated arteries.'],
  ['Allantois, whose remnant normally becomes the median umbilical ligament', 'Correct. The allantois (from the yolk sac hindgut) becomes the urachus, connecting the fetal bladder to the umbilicus, which normally obliterates into the median umbilical ligament. A patent urachus leaks urine from the umbilicus; partial persistence causes a urachal cyst, sinus, or diverticulum and later urachal adenocarcinoma. Bladder outlet obstruction can keep it open. The vitelline duct remnant (Meckel diverticulum, vitelline fistula) leaks stool.'],
  ['Umbilical vein, whose remnant becomes the ligamentum teres', 'The umbilical vein carries blood, not urine.']
 ], a:5,
 k:'Urachus (allantois remnant) normally becomes median umbilical ligament; patent urachus leaks urine from umbilicus (high creatinine fluid), cysts, adenocarcinoma; vitelline duct remnant (Meckel, fistula) leaks stool; umbilical arteries become medial umbilical ligaments.'
},
{
 id:'mu141', s:'Multisystem', d:'Pharmacology',
 q:'A 26-year-old woman is evaluated for a painful wound on her right thigh. Three days ago she felt a mild sting while putting on jeans that had been stored in a box in the attic in Missouri. Within hours the area became red and painful, and it then developed a central blister. Over the past day she has had fever, muscle aches, and dark urine. Temperature is 38.4 C, pulse 112/min, and blood pressure 112/70 mm Hg. There is a 6-cm area on the thigh with a central dusky, violaceous, depressed area of necrosis surrounded by a pale ring and an outer zone of redness, a red, white, and blue pattern. She has mild scleral icterus. A brown spider with a violin-shaped mark on its back was found in the jeans. The toxicologist explains to the students that the main venom enzyme cleaves a component of cell membranes, triggering complement activation, neutrophil infiltration, platelet aggregation, and thrombosis in small vessels, and that the same mechanism can destroy red cells. Supportive treatment is begun. She has no history of medical problems and takes no medications. She has not traveled recently. No one else in her household is ill. Laboratory studies are shown.',
 labs:[['Hemoglobin','9.4 g/dL (12-16)'],['Reticulocytes','4.8% (0.5-1.5)'],['Lactate dehydrogenase','820 U/L (110-250)'],['Haptoglobin','Undetectable (30-200)'],['Bilirubin, indirect','2.8 mg/dL (0.2-0.8)'],['Direct antiglobulin test','Positive (C3)'],['Urinalysis','Positive for blood, no red cells'],['Platelets','132,000/mm3 (150,000-400,000)'],['Creatinine','1.1 mg/dL (0.6-1.1)'],['Creatine kinase','240 U/L (40-150)']],
 ask:'Which venom component is mainly responsible for her skin necrosis and hemolysis?',
 c:[
  ['Tetrodotoxin, which blocks voltage-gated sodium channels', 'This causes paralysis after puffer fish ingestion.'],
  ['Hyaluronidase alone, which spreads the venom', 'Hyaluronidase aids spread but does not cause necrosis by itself.'],
  ['Alpha-latrotoxin, which triggers massive neurotransmitter release', 'This is black widow venom, causing muscle cramps and rigidity without necrosis.'],
  ['Phospholipase A2 neurotoxin blocking acetylcholine release', 'This describes some snake venoms.'],
  ['Bacterial superantigen introduced by the bite', 'There is no toxic shock picture.'],
  ['Thrombin-like enzyme that consumes fibrinogen', 'This occurs with pit viper envenomation.'],
  ['Sphingomyelinase D, which cleaves membrane sphingomyelin and triggers complement-mediated injury, thrombosis, and hemolysis', 'Correct. Brown recluse (Loxosceles reclusa, violin-shaped marking, south-central US) venom contains sphingomyelinase D, which damages membranes, activates complement and neutrophils, and causes microvascular thrombosis, producing dermonecrosis (red, white, and blue sign) and, rarely, systemic loxoscelism with intravascular hemolysis (often DAT positive), especially in children. Treatment is supportive: wound care, analgesia, monitoring for hemolysis.']
 ], a:6,
 k:'Brown recluse (Loxosceles): sphingomyelinase D causes dermonecrosis (red-white-blue lesion), complement activation, thrombosis, and occasional hemolysis; supportive care; black widow alpha-latrotoxin causes neurotransmitter release and cramps.'
},
{
 id:'mu142', s:'Multisystem', d:'Microbiology',
 q:'A 48-year-old man who works as a forestry technician in northern Wisconsin is evaluated for 3 months of cough, weight loss, and enlarging skin lesions. Two months ago he was treated with antibiotics for presumed pneumonia without improvement. He now has wart-like, crusted plaques on his face and forearm and pain in his left lower leg. He is not immunocompromised. Temperature is 37.9 C, pulse 96/min, and blood pressure 126/80 mm Hg. There are two 3-cm verrucous plaques with raised, irregular borders and small pustules on the face and right forearm. The left tibia is tender. Chest radiograph shows a right upper lobe mass-like consolidation. Radiograph of the left tibia shows a lytic lesion. Biopsy of a skin lesion shows pseudoepitheliomatous hyperplasia with microabscesses and large, round, thick-walled yeasts 8 to 15 micrometers in diameter, each with a single bud attached by a wide base. The infectious disease physician explains to the students how the organism is acquired and its geographic distribution, and starts itraconazole. He camps near streams and beaver dams and often clears brush. His dog was treated for a similar lung infection last year. He has no history of travel outside the Midwest. Laboratory studies are shown.',
 labs:[['Leukocytes','12,600/mm3 (4,500-11,000)'],['ESR','64 mm/h (0-15)'],['Calcium','9.4 mg/dL (8.5-10.2)'],['Alkaline phosphatase','148 U/L (40-130)'],['HIV antigen/antibody','Negative'],['Urine antigen','Positive (cross-reacts with Histoplasma)'],['Sputum culture at 25 C','Mold with conidia'],['Skin biopsy','Thick-walled yeasts with broad-based budding'],['Tibia radiograph','Lytic lesion'],['Glucose','96 mg/dL (70-100)']],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Mycobacterium tuberculosis, acid-fast rods in caseating granulomas', 'The biopsy shows yeasts.'],
  ['Paracoccidioides brasiliensis, yeast with multiple buds like a ship wheel', 'Paracoccidioides occurs in Latin America.'],
  ['Blastomyces dermatitidis, a dimorphic fungus inhaled from soil and decaying wood near the Great Lakes and the Ohio and Mississippi river valleys', 'Correct. Blastomycosis: inhaled conidia convert to large, thick, double-contoured yeasts with broad-based budding at body temperature. Pulmonary disease may mimic pneumonia or cancer; dissemination involves skin (verrucous lesions with pseudoepitheliomatous hyperplasia), bone (lytic lesions), and prostate. It occurs in healthy hosts. Itraconazole treats mild to moderate disease; amphotericin B treats severe disease.'],
  ['Sporothrix schenckii, cigar-shaped yeast after thorn injury', 'Sporotrichosis spreads along lymphatics from a skin wound.'],
  ['Histoplasma capsulatum, small intracellular yeasts in macrophages', 'Histoplasma yeasts are small (2 to 4 micrometers) and inside macrophages.'],
  ['Cryptococcus neoformans, encapsulated yeast with narrow-based buds', 'Cryptococcus has a thick capsule and narrow budding.'],
  ['Coccidioides immitis, spherules filled with endospores', 'Coccidioides occurs in the southwestern desert and forms spherules.']
 ], a:2,
 k:'Blastomyces: Great Lakes, Ohio/Mississippi valleys; inhaled from soil/wood; large thick-walled yeast with broad-based budding; pneumonia, verrucous skin lesions, lytic bone, prostate; itraconazole or amphotericin B.'
},
{
 id:'mu143', s:'Multisystem', d:'Pathology',
 q:'A 34-year-old man is in the burn intensive care unit 3 weeks after sustaining full-thickness flame burns to 55% of his body surface area. He survived the initial resuscitation and has undergone several excision and grafting procedures. Despite tube feeding of 3,500 kcal/day, he has lost 9 kg of mostly lean body mass, his wounds are healing slowly, and his muscles are visibly wasted. Temperature is 38.6 C, pulse 132/min, respirations 26/min, and blood pressure 134/76 mm Hg. Cultures from blood and wounds are negative. Indirect calorimetry shows a resting energy expenditure about 1.8 times the predicted value. Urinary nitrogen excretion is markedly elevated. The burn surgeon explains to the students that this state results from a sustained rise in a group of hormones released in response to severe injury and inflammation, and that a commonly used drug that blocks one of these hormone effects reduces heart rate, energy expenditure, and muscle breakdown in burn patients. Laboratory studies are shown.',
 labs:[['Resting energy expenditure','180% of predicted'],['Urine norepinephrine','Markedly elevated'],['Cortisol','36 ug/dL (5-23)'],['Glucagon','Elevated'],['Glucose','212 mg/dL (70-100)'],['Insulin','Elevated'],['Urine urea nitrogen','28 g/day (12-20)'],['Albumin','1.9 g/dL (3.5-5.0)'],['Prealbumin','8 mg/dL (16-35)'],['Blood cultures','Negative']],
 ask:'Which drug most directly targets the main driver of his hypermetabolism?',
 c:[
  ['Propranolol, which blocks beta-adrenergic effects of sustained catecholamine release', 'Correct. After major burns, sustained catecholamine surges (with cortisol, glucagon, and inflammatory cytokines) drive hypermetabolism: tachycardia, raised energy expenditure, insulin resistance and hyperglycemia, lipolysis, and skeletal muscle proteolysis that can last for months. Nonselective beta-blockade with propranolol lowers heart rate and resting energy expenditure and reduces muscle wasting. Oxandrolone (anabolic steroid), insulin, early excision and grafting, and warm rooms also help.'],
  ['Furosemide, which removes edema fluid', 'Diuretics do not affect hypermetabolism.'],
  ['Glucagon, which mobilizes energy stores', 'Glucagon is already high and promotes catabolism.'],
  ['Octreotide, which lowers growth hormone', 'Recombinant growth hormone is anabolic; lowering it would not help.'],
  ['Hydrocortisone, which replaces deficient cortisol', 'Cortisol is high and adds to catabolism.'],
  ['Epinephrine infusion, which supports blood pressure', 'Catecholamines drive the problem.'],
  ['Levothyroxine, which raises metabolic rate', 'This would worsen hypermetabolism.']
 ], a:0,
 k:'Burn hypermetabolism: sustained catecholamines plus cortisol, glucagon, cytokines cause tachycardia, high energy expenditure, insulin resistance, muscle proteolysis for months; propranolol and oxandrolone reduce catabolism.'
},
{
 id:'mu144', s:'Multisystem', d:'Physiology',
 q:'A 45-year-old astronaut is studied before, during, and after a 6-month mission on a space station. Within hours of reaching orbit, she reported facial puffiness, nasal congestion, and a feeling of fullness in her head, and her legs appeared thinner. Over the first 2 days, she had increased urine output and drank less than usual. Measurements show that her plasma volume fell by about 15% over the first week and remained low. On return to Earth, she felt lightheaded when standing for the first time, and a tilt test showed a sharp rise in heart rate with a fall in blood pressure. Temperature after landing is 36.8 C, pulse 112/min when standing, and blood pressure 96/62 mm Hg standing. The flight surgeon explains to the students the sequence of events in the first days of microgravity, starting from the redistribution of blood and fluid toward the upper body and the response of stretch receptors in the heart. She had no medical problems before the mission and exercised regularly on board the station. Results are shown.',
 labs:[['Central venous pressure, day 1 in orbit','Transiently increased'],['Leg volume, day 2','Decreased about 1 L each'],['Plasma ANP, day 1','Increased'],['Plasma ADH, day 1','Decreased'],['Urine output, days 1-2','Increased'],['Plasma volume, week 1','Decreased 15%'],['Red cell mass, month 1','Decreased'],['Urine calcium, month 3','Increased'],['Standing heart rate after landing','112/min'],['Standing blood pressure after landing','96/62 mm Hg']],
 ask:'Which mechanism best explains her loss of plasma volume early in flight?',
 c:[
  ['Hyperglycemia from stress causes osmotic diuresis', 'Glucose is not the cause.'],
  ['Increased ADH causes free water retention', 'ADH falls.'],
  ['Increased renin and aldosterone cause water loss', 'Renin and aldosterone fall; they would retain sodium.'],
  ['Increased capillary hydrostatic pressure in the legs causes edema', 'Leg volume falls.'],
  ['Headward fluid shift distends the atria, increasing atrial natriuretic peptide and reducing ADH secretion, causing natriuresis and diuresis', 'Correct. In microgravity, loss of hydrostatic gradients shifts about 2 L of fluid from the legs to the chest and head (puffy face, bird legs). Atrial and low-pressure stretch receptors sense volume expansion: ANP rises, ADH and renin-aldosterone fall, and the kidneys excrete sodium and water, with reduced thirst. Plasma volume falls, and red cell mass later declines; on return, hypovolemia and reduced baroreflex function cause orthostatic intolerance. Bone loss (hypercalciuria) also occurs from unloading.'],
  ['Loss of gravity causes fluid to pool in the legs, lowering ADH', 'Fluid shifts away from the legs.'],
  ['Increased sweating removes plasma water', 'Sweating is not the main cause.']
 ], a:4,
 k:'Microgravity: headward fluid shift stretches atria (ANP up, ADH/renin down), diuresis and natriuresis, lower plasma volume and later red cell mass; orthostatic intolerance on return; bone loss with hypercalciuria.'
},
{
 id:'mu145', s:'Multisystem', d:'Biochemistry',
 q:'A newborn girl is evaluated for a small head, a heart murmur, and low birth weight. She was born at 38 weeks to a 26-year-old mother who has a genetic metabolic disorder diagnosed by newborn screening. The mother followed a special diet throughout childhood but stopped it as a teenager; she has mild learning difficulties and did not resume the diet during pregnancy. The father is unaffected and not a known carrier. Temperature is 36.8 C, pulse 148/min, and respirations 42/min. Birth weight is at the 2nd percentile, and head circumference is below the 1st percentile. She has a long philtrum, thin upper lip, and a harsh systolic murmur. Echocardiography shows a ventricular septal defect. The infant newborn screen is normal. The mother had an elevated level of an amino acid in her blood during pregnancy. The geneticist explains to the students why the infant is affected even though she does not have the same disease as her mother, and how this could have been prevented. The pregnancy was otherwise uncomplicated, with no alcohol, tobacco, or drug use. The mother did not attend preconception counseling and began prenatal care at 14 weeks. Laboratory studies are shown.',
 labs:[['Mother: plasma phenylalanine, mid-pregnancy','22 mg/dL (target 2-6 in pregnancy)'],['Mother: diagnosis','Phenylketonuria'],['Infant: phenylalanine','Normal'],['Infant: newborn screen','Normal'],['Infant: PAH genotype','Heterozygous carrier'],['Infant: head circumference','Below 1st percentile'],['Infant: echocardiogram','Ventricular septal defect'],['Infant: birth weight','Below 3rd percentile'],['Infant: glucose','62 mg/dL (40-100)'],['Infant: TSH','Normal']],
 ask:'Which mechanism best explains the abnormalities in this infant?',
 c:[
  ['The infant inherited PKU from both parents', 'The infant is a heterozygous carrier with normal screening.'],
  ['The infant lacks phenylalanine hydroxylase activity in the liver', 'Her screen is normal.'],
  ['Maternal alcohol use caused fetal alcohol syndrome', 'There is no alcohol history; overlapping features are due to phenylalanine.'],
  ['High maternal phenylalanine crosses the placenta and is concentrated in the fetus, acting as a teratogen on the brain and heart', 'Correct. Maternal PKU syndrome: uncontrolled maternal hyperphenylalaninemia is teratogenic (the placenta actively transports and concentrates phenylalanine), causing microcephaly, intellectual disability, growth restriction, and congenital heart defects, regardless of fetal genotype. Prevention: strict phenylalanine-restricted diet (blood phenylalanine 2 to 6 mg/dL) before conception and throughout pregnancy. PKU is phenylalanine hydroxylase deficiency (or BH4 deficiency); tyrosine becomes essential.'],
  ['Deficiency of tetrahydrobiopterin in the infant', 'BH4 deficiency would cause high infant phenylalanine.'],
  ['Maternal antibodies against fetal enzymes cause damage', 'No antibody mechanism is involved.'],
  ['Maternal tyrosine excess causes fetal toxicity', 'Tyrosine is low, not high, in untreated PKU.']
 ], a:3,
 k:'Maternal PKU: high maternal phenylalanine is teratogenic (microcephaly, ID, growth restriction, CHD) regardless of fetal genotype; prevent with strict diet before and during pregnancy.'
},
{
 id:'mu146', s:'Multisystem', d:'Behavioral science',
 q:'A 29-year-old woman, at 22 weeks of gestation, comes to the clinic for a prenatal visit. Her partner, who drove her, stays in the room and answers several questions for her. She has missed two appointments and has a bruise on her upper arm, which she says happened when she bumped into a door. She appears anxious and makes little eye contact. Temperature is 36.8 C, pulse 96/min, and blood pressure 118/72 mm Hg. Fundal height is 22 cm and fetal heart tones are normal. There are fingertip-shaped bruises on the inner left upper arm and a healing bruise on the right side of the neck. The physician plans to screen for intimate partner violence, as recommended for all women of reproductive age, and explains to the students that pregnancy is a time of increased risk and that the approach to screening matters. The partner insists on staying for the rest of the visit. Results are shown.',
 labs:[['Missed prenatal visits','2'],['Bruises','Inner upper arm, neck'],['Explanation','Bumped into a door'],['Hemoglobin','11.2 g/dL (11-14)'],['Urinalysis','Normal'],['Fetal heart rate','148/min'],['Fundal height','22 cm'],['PHQ-9 score','14'],['Partner present','Yes, answers for her'],['Previous emergency visits','3 in the past year']],
 ask:'Which of the following is the most appropriate next step?',
 c:[
  ['Report the partner to police immediately without her consent', 'For competent adults, reporting is generally her choice unless law requires it.'],
  ['Defer screening until after delivery', 'Pregnancy is a high-risk period; screening should not be delayed.'],
  ['Ask about violence now with the partner present', 'Asking in front of a possible abuser endangers her and prevents disclosure.'],
  ['Give the couple a pamphlet on healthy relationships', 'This does not allow safe disclosure.'],
  ['Refer her to a psychiatrist for depression only', 'Depression may be linked to abuse, which must be addressed.'],
  ['Confront the partner about the bruises', 'Confrontation may escalate danger.'],
  ['Arrange to speak with her alone, for example during a urine sample collection, and ask directly and privately about safety at home', 'Correct. Intimate partner violence screening should be done privately, without the partner (or children over age 2) present, using direct, nonjudgmental questions. Red flags: partner who answers for the patient, missed appointments, injuries inconsistent with the story (neck, upper inner arm), depression, and pregnancy. If positive, assess immediate danger (including strangulation and weapons), document, offer resources and safety planning, and respect her decisions; mandatory reporting rules for competent adults vary by jurisdiction.']
 ], a:6,
 k:'IPV screening: screen all women of reproductive age privately without partner present; red flags include partner answering for patient, missed visits, inconsistent injuries, pregnancy; assess danger, safety plan, resources, respect autonomy.'
},
{
 id:'mu147', s:'Multisystem', d:'Genetics',
 q:'A 19-year-old man is evaluated by a psychiatrist for 6 months of hearing voices and believing that neighbors are plotting against him. He had a heart operation as an infant for a defect in which a single great artery arises from both ventricles, and he required speech therapy for hypernasal speech caused by a cleft of the palate hidden beneath the mucosa. He had low calcium levels with seizures as a newborn and frequent infections in early childhood. He has had learning difficulties throughout school. Temperature is 36.8 C, pulse 76/min, and blood pressure 118/72 mm Hg. He has a long face, hooded eyelids, a bulbous nasal tip, and small ears. A sternotomy scar is present. Chromosomal microarray shows a 3-megabase deletion. His younger brother, who carries the same deletion, had only a mild heart defect and normal calcium. The geneticist explains to the students that the same deletion can produce syndromes once described under different names and why features vary between family members. Laboratory studies are shown.',
 labs:[['Chromosomal microarray','3-Mb deletion at 22q11.2'],['TBX1','Deleted'],['Calcium','8.2 mg/dL (8.5-10.2)'],['PTH','12 pg/mL (10-65)'],['CD3+ T cells','Low-normal'],['Echocardiogram','Repaired truncus arteriosus'],['Palate','Submucous cleft, repaired'],['Brother: microarray','Same deletion'],['Brother: echocardiogram','Small VSD'],['TSH','2.3 uU/mL (0.4-4.0)']],
 ask:'Which statement best describes this condition?',
 c:[
  ['Schizophrenia is unrelated to the deletion', 'Psychiatric illness is a well-known feature.'],
  ['It is inherited in an X-linked recessive pattern', 'Transmission is autosomal dominant.'],
  ['DiGeorge and velocardiofacial syndromes are variable expressions of the same 22q11.2 microdeletion, which disrupts third and fourth pharyngeal pouch development and raises the risk of schizophrenia', 'Correct. 22q11.2 deletion syndrome (TBX1 among deleted genes) impairs neural crest migration into pharyngeal pouches 3 and 4 and arches: thymic hypoplasia (T-cell deficiency), parathyroid hypoplasia (hypocalcemia), conotruncal defects (truncus arteriosus, tetralogy, interrupted aortic arch), palatal defects, characteristic facies, learning problems, and about 25% lifetime risk of schizophrenia. Expressivity varies even within families; most deletions are new but transmission is autosomal dominant.'],
  ['The brothers have different deletions explaining different severity', 'They share the same deletion; variable expressivity explains the difference.'],
  ['Velocardiofacial syndrome is caused by deletion on chromosome 7q11', 'Chromosome 7q11.23 deletion causes Williams syndrome.'],
  ['The condition results from first and second pharyngeal arch failure only', 'First arch failure causes Treacher Collins syndrome.'],
  ['DiGeorge syndrome is caused by a trinucleotide repeat on chromosome 22', 'It is a microdeletion, not a repeat expansion.']
 ], a:2,
 k:'22q11.2 deletion (DiGeorge/velocardiofacial): third/fourth pouch defects, thymic aplasia, hypocalcemia, conotruncal heart defects (truncus, tetralogy), cleft palate, facies, schizophrenia risk; variable expressivity; autosomal dominant.'
},
{
 id:'mu148', s:'Multisystem', d:'Immunology',
 q:'A 63-year-old man is evaluated for 2 months of fatigue, fever, weight loss, joint aches, and numbness of his left foot, followed in the past week by coughing up blood and dark urine. He has no history of asthma, sinus disease, or nasal symptoms. Temperature is 38.1 C, pulse 102/min, respirations 22/min, and blood pressure 156/94 mm Hg. There is palpable purpura on both legs and left foot drop. Crackles are heard over both lung fields. Chest CT shows bilateral ground-glass opacities consistent with alveolar hemorrhage. Urinalysis shows red cell casts. Kidney biopsy shows a focal necrotizing glomerulonephritis with crescents and little or no immunoglobulin or complement on immunofluorescence. There are no granulomas in the biopsy tissue. The rheumatologist explains to the students the antibody involved and how it is thought to activate neutrophils to injure small vessels. Laboratory studies are shown.',
 labs:[['Creatinine','3.4 mg/dL (0.7-1.3)'],['Urinalysis','Red cell casts, protein 2+'],['Hemoglobin','9.1 g/dL (13.5-17.5)'],['ANCA immunofluorescence','Perinuclear'],['Anti-myeloperoxidase','148 U/mL (less than 20)'],['Anti-proteinase 3','Negative'],['Anti-GBM antibody','Negative'],['C3','Normal'],['Eosinophils','2%'],['Kidney biopsy','Pauci-immune crescentic GN, no granulomas']],
 ask:'Which diagnosis best explains these findings?',
 c:[
  ['Polyarteritis nodosa', 'PAN spares the lungs and glomeruli and is ANCA negative.'],
  ['Anti-GBM disease', 'Anti-GBM is negative and immunofluorescence would be linear.'],
  ['Lupus nephritis', 'Lupus shows immune complex deposits and low complement.'],
  ['Eosinophilic granulomatosis with polyangiitis', 'EGPA has asthma and eosinophilia.'],
  ['IgA vasculitis', 'IgA vasculitis shows IgA deposits.'],
  ['Microscopic polyangiitis with p-ANCA directed against myeloperoxidase', 'Correct. Microscopic polyangiitis is a pauci-immune necrotizing small-vessel vasculitis without granulomas: pulmonary hemorrhage, crescentic glomerulonephritis, purpura, mononeuritis multiplex. MPO-ANCA (perinuclear pattern) binds MPO exposed on cytokine-primed neutrophils, triggering degranulation and endothelial injury. Treatment: glucocorticoids with rituximab or cyclophosphamide; plasma exchange in severe cases.'],
  ['Granulomatosis with polyangiitis with c-ANCA against proteinase 3', 'GPA involves the upper airways and granulomas; PR3-ANCA is negative.']
 ], a:5,
 k:'Microscopic polyangiitis: pauci-immune small-vessel vasculitis without granulomas; MPO-ANCA (p-ANCA); pulmonary hemorrhage, crescentic GN, purpura, mononeuritis; ANCA activates primed neutrophils; steroids plus rituximab or cyclophosphamide.'
},
{
 id:'mu149', s:'Multisystem', d:'Histology',
 q:'A 58-year-old woman with metastatic breast cancer that is estrogen receptor positive and HER2 negative starts treatment with letrozole plus an oral drug that selectively inhibits two cyclin-dependent kinases. Two months later she has fatigue, and her blood counts show neutropenia without fever, which recovers during a planned 1-week break each cycle. In a research laboratory, students study the drug in breast cancer cells in culture. Treated cells accumulate in the G1 phase, and Western blots show that a tumor suppressor protein remains in its underphosphorylated form, bound to a transcription factor needed to express genes for S phase. In a second cell line lacking this tumor suppressor because of a gene deletion, the drug has no effect on the cell cycle. In a third line, DNA damage from radiation causes G1 arrest through a different tumor suppressor that induces expression of an inhibitor of cyclin-dependent kinases. The instructor asks the students to explain the action of the drug. She has no other medical problems. Her tumor was previously treated with tamoxifen after surgery 6 years ago. Results are shown.',
 labs:[['Treated cells in G1','78% (control 45%)'],['Tumor suppressor phosphorylation, treated','Underphosphorylated'],['E2F bound to tumor suppressor, treated','Increased'],['Cell line lacking tumor suppressor','No G1 arrest with drug'],['Radiation, wild-type cells','G1 arrest with p21 induction'],['Radiation, TP53-null cells','No G1 arrest'],['Patient: neutrophils','980/mm3 (1,500-8,000)'],['Patient: hemoglobin','11.4 g/dL (12-16)'],['Patient: platelets','148,000/mm3 (150,000-400,000)'],['Patient: ALT','30 U/L (7-56)']],
 ask:'Which mechanism best explains how the drug arrests tumor cells in G1?',
 c:[
  ['Stabilization of microtubules, causing M-phase arrest', 'Taxanes arrest cells in M phase.'],
  ['Phosphorylation of Rb releasing E2F', 'This would promote S-phase entry.'],
  ['Activation of p53 to induce p21', 'p53 acts in the radiation experiment; the drug works without p53 involvement.'],
  ['Inhibition of topoisomerase II causing double-strand breaks', 'This is etoposide and anthracyclines.'],
  ['Inhibition of cyclin D-CDK4/6 keeps Rb underphosphorylated so it continues to sequester E2F and block transcription of S-phase genes', 'Correct. At the G1/S checkpoint, cyclin D-CDK4/6 (then cyclin E-CDK2) phosphorylates Rb, releasing E2F to drive S-phase genes. CDK4/6 inhibitors (palbociclib, ribociclib, abemaciclib) keep Rb active, causing G1 arrest; they require functional Rb. p53, activated by DNA damage, induces p21 (a CDK inhibitor) to arrest cells in G1 or triggers apoptosis via BAX. Neutropenia is the main toxicity.'],
  ['Degradation of the estrogen receptor', 'Fulvestrant degrades the estrogen receptor.'],
  ['Inhibition of HER2 tyrosine kinase', 'The tumor is HER2 negative.']
 ], a:4,
 k:'G1/S checkpoint: cyclin D-CDK4/6 phosphorylates Rb releasing E2F; CDK4/6 inhibitors (palbociclib) keep Rb bound to E2F (G1 arrest; need intact Rb; neutropenia); p53 induces p21 after DNA damage.'
},
{
 id:'mu150', s:'Multisystem', d:'Anatomy',
 q:'A 31-year-old man and his wife are evaluated for infertility after 2 years of trying to conceive. He has had a chronic productive cough and recurrent sinus infections since childhood and was treated for several episodes of pneumonia and ear infections. He has normal sexual function. Temperature is 36.8 C, pulse 72/min, and blood pressure 118/76 mm Hg. Heart sounds are loudest on the right side of the chest, and the point of maximal impulse is in the right fifth intercostal space. Coarse crackles are heard at both lung bases, and there is digital clubbing. Chest radiograph shows the cardiac apex pointing to the right, a right-sided gastric bubble, and dilated, thick-walled bronchi in the lower lobes. Semen analysis shows a normal sperm count with almost no motile sperm, although most sperm are alive by viability staining. Nasal nitric oxide is very low. Electron microscopy of nasal epithelial cells is performed. The pulmonologist explains to the students why one structural defect explains his lung, sinus, fertility, and organ position findings. His wife has normal ovulation and patent fallopian tubes. He has never smoked. Results are shown.',
 labs:[['Sperm concentration','48 million/mL (15 or more)'],['Progressive motility','1% (32% or more)'],['Sperm viability','78% alive'],['Nasal nitric oxide','Very low'],['Sweat chloride','18 mmol/L (less than 30)'],['Electron microscopy of cilia','Absent outer dynein arms'],['Sputum culture','Haemophilus influenzae'],['Chest CT','Lower lobe bronchiectasis'],['ECG','Right axis, inverted P in lead I'],['Immunoglobulins','Normal']],
 ask:'Which defect best explains all of his findings?',
 c:[
  ['Alpha-1 antitrypsin deficiency', 'This causes panacinar emphysema.'],
  ['Antibodies against sperm', 'This would not explain lung disease or situs inversus.'],
  ['Absent vas deferens', 'Sperm are present; the problem is motility.'],
  ['Absent dynein arms in the microtubule axoneme, impairing ciliary and flagellar motion and leftward nodal flow during embryonic development', 'Correct. Primary ciliary dyskinesia (autosomal recessive, often DNAH5/DNAI1): absent or defective dynein ATPase arms in the 9+2 axoneme. Poor mucociliary clearance causes chronic sinusitis, otitis, and bronchiectasis; immotile sperm flagella cause male infertility (and ectopic pregnancy or subfertility in women). Embryonic nodal cilia fail to establish left-right asymmetry, so about half have situs inversus (Kartagener syndrome). Nasal nitric oxide is low.'],
  ['IgA deficiency with recurrent infections', 'Immunoglobulins are normal.'],
  ['Defective CFTR chloride channel', 'Sweat chloride is normal, and CF does not cause situs inversus.'],
  ['Defective tight junction proteins', 'Tight junction defects do not cause this combination.']
 ], a:3,
 k:'Primary ciliary dyskinesia (Kartagener): dynein arm defect; chronic sinusitis, bronchiectasis, otitis, immotile sperm (infertility), situs inversus in about half (nodal cilia); low nasal NO; sweat chloride normal.'
},
{
 id:'mu151', s:'Multisystem', d:'Pharmacology',
 q:'A 41-year-old man is evaluated 6 hours after eating a large grilled barracuda at a seaside restaurant in the Caribbean. He first developed nausea, vomiting, and watery diarrhea, followed by tingling around the mouth and in the hands and feet. He now reports that cold drinks feel burning hot and that touching cold metal feels painful and hot. His teeth feel loose, and he has itching and aching muscles. His wife ate a different fish and is well. Temperature is 36.6 C, pulse 52/min, and blood pressure 96/60 mm Hg. There is perioral and distal paresthesia with reversal of hot and cold sensation, but strength and reflexes are normal. There is no rash, flushing, or wheezing. The toxicologist explains that the illness is caused by a heat-stable toxin that accumulates through the food chain in large reef fish, and that it binds a site on voltage-gated sodium channels that increases their opening. He treats the slow heart rate and dehydration and explains that sensory symptoms may last for weeks. Laboratory studies are shown.',
 labs:[['Sodium','138 mEq/L (136-145)'],['Potassium','3.6 mEq/L (3.5-5.0)'],['Bicarbonate','24 mEq/L (22-28)'],['Glucose','98 mg/dL (70-100)'],['Creatine kinase','182 U/L (40-150)'],['ECG','Sinus bradycardia 52/min'],['Tryptase','Normal'],['Stool culture','Negative'],['Fish histamine level','Normal'],['Nerve conduction','Prolonged sensory latencies']],
 ask:'Which mechanism best explains the toxin effects?',
 c:[
  ['Domoic acid activates glutamate receptors', 'Amnesic shellfish poisoning causes memory loss and seizures.'],
  ['Ciguatoxin binds voltage-gated sodium channels and keeps them open, causing persistent depolarization and spontaneous firing of nerves', 'Correct. Ciguatera poisoning comes from ciguatoxins made by dinoflagellates (Gambierdiscus) and concentrated in large predatory reef fish (barracuda, grouper, snapper). The toxin opens voltage-gated sodium channels, causing GI symptoms, paresthesias, temperature reversal (cold allodynia), itching, bradycardia, and hypotension. It is heat stable. Treatment is supportive (atropine for bradycardia; mannitol is debated). Symptoms may recur with alcohol or fish.'],
  ['Botulinum toxin blocks acetylcholine release', 'Botulism causes descending paralysis.'],
  ['Tetrodotoxin blocks voltage-gated sodium channels, preventing action potentials', 'Tetrodotoxin (puffer fish) causes paralysis and respiratory failure.'],
  ['Histamine formed by bacteria causes flushing and urticaria', 'Scombroid causes flushing, and fish histamine is normal.'],
  ['Organophosphates inhibit acetylcholinesterase', 'This causes cholinergic crisis.'],
  ['Saxitoxin blocks sodium channels after eating shellfish', 'Paralytic shellfish poisoning causes weakness, not temperature reversal.']
 ], a:1,
 k:'Ciguatera: ciguatoxin from dinoflagellates in large reef fish; opens voltage-gated Na channels; GI symptoms, paresthesias, hot-cold reversal, bradycardia; heat stable; supportive care. Contrast tetrodotoxin/saxitoxin (block Na channels).'
},
{
 id:'mu152', s:'Multisystem', d:'Microbiology',
 q:'A 32-year-old woman at 30 weeks of gestation who lives near Phoenix, Arizona, is evaluated for 3 weeks of fever, cough, headache, and painful red nodules on her shins. Over the past week, her headache has worsened and she has become confused. She works outdoors at a construction site, and a dust storm occurred a month ago. Temperature is 38.6 C, pulse 112/min, and blood pressure 118/70 mm Hg. She has tender, red nodules on both shins and mild neck stiffness. Chest radiograph shows a right hilar adenopathy and patchy infiltrate. Lumbar puncture shows elevated opening pressure and a lymphocytic pleocytosis with low glucose. Biopsy of a skin lesion that later develops on her neck shows large, round, thick-walled structures filled with many small round bodies. Serologic tests are positive. The infectious disease physician explains to the students the organism and its geographic distribution and why her pregnancy raises the risk of spread beyond the lungs. She starts treatment. Laboratory studies are shown.',
 labs:[['CSF opening pressure','28 cm H2O (10-20)'],['CSF leukocytes','220/mm3, 80% lymphocytes'],['CSF glucose','28 mg/dL (40-70)'],['CSF protein','164 mg/dL (15-45)'],['CSF complement fixation antibody','Positive'],['Serum complement fixation titer','1:64'],['Eosinophils','12% (1-4)'],['Skin biopsy','Spherules with endospores'],['HIV antigen/antibody','Negative'],['Calcium','9.4 mg/dL (8.5-10.2)']],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Coccidioides immitis or posadasii, a dimorphic fungus that forms spherules filled with endospores in tissue', 'Correct. Coccidioidomycosis (Valley fever) is acquired by inhaling arthroconidia from desert soil in the southwestern US and northern Mexico, especially after dust storms or digging. In tissue it forms spherules with endospores. Primary disease: pneumonia, hilar adenopathy, erythema nodosum, eosinophilia. Dissemination (meningitis, skin, bone) is more common in pregnancy (third trimester), HIV, immunosuppression, and people of Filipino or African ancestry. Meningitis is treated with fluconazole; amphotericin B is preferred for severe disease early in pregnancy because azoles are teratogenic.'],
  ['Pneumocystis jirovecii, cysts on silver stain', 'Pneumocystis occurs with low CD4 counts.'],
  ['Cryptococcus neoformans, encapsulated budding yeast', 'Cryptococcus has a capsule and no spherules.'],
  ['Aspergillus fumigatus, septate hyphae with acute-angle branching', 'Aspergillus forms hyphae.'],
  ['Blastomyces dermatitidis, thick-walled yeasts with broad-based budding', 'Blastomyces does not form spherules.'],
  ['Mycobacterium tuberculosis, acid-fast rods', 'Tissue shows spherules, not acid-fast rods.'],
  ['Histoplasma capsulatum, small yeasts inside macrophages', 'Histoplasma is in the Ohio and Mississippi valleys and forms small intracellular yeasts.']
 ], a:0,
 k:'Coccidioides: southwestern US desert soil arthroconidia; spherules with endospores; pneumonia, erythema nodosum, eosinophilia; dissemination (meningitis, skin, bone) higher in pregnancy, HIV, Filipino/African ancestry; fluconazole, amphotericin B in early pregnancy.'
},
{
 id:'mu153', s:'Multisystem', d:'Pathology',
 q:'A 66-year-old man with metastatic pancreatic adenocarcinoma is evaluated for profound weight loss. Over 4 months he has lost 14 kg, including obvious loss of muscle in his temples, shoulders, and thighs, even though he and his family report that he eats about 1,800 kcal per day with nutritional supplements. He has fatigue, early satiety, and difficulty climbing stairs. He has no vomiting, diarrhea, or steatorrhea, and takes pancreatic enzymes. Temperature is 37.4 C, pulse 92/min, and blood pressure 108/66 mm Hg. BMI has fallen from 26 to 21 kg/m2. There is temporal wasting and reduced grip strength. CT shows marked loss of skeletal muscle cross-sectional area and visceral fat compared with 4 months ago. The oncologist explains to the students that this syndrome differs from simple starvation, that it cannot be fully reversed by feeding, and that it is driven by circulating mediators released by the tumor and the host immune response that activate pathways of protein breakdown in muscle and lipolysis in fat. Laboratory studies are shown.',
 labs:[['Weight loss','14 kg in 4 months'],['Albumin','2.8 g/dL (3.5-5.0)'],['C-reactive protein','6.8 mg/dL (less than 0.5)'],['IL-6','Elevated'],['TNF-alpha','Elevated'],['Hemoglobin','10.1 g/dL (13.5-17.5)'],['Glucose','104 mg/dL (70-100)'],['Fecal elastase','Low (on enzymes)'],['TSH','2.0 uU/mL (0.4-4.0)'],['CT skeletal muscle index','Low']],
 ask:'Which mechanism best explains his muscle wasting?',
 c:[
  ['Hyperthyroidism from tumor secretion of TSH', 'TSH is normal.'],
  ['Cytokines such as TNF-alpha and IL-6 activate NF-kappa-B and the ubiquitin-proteasome pathway in skeletal muscle, increasing proteolysis despite food intake', 'Correct. Cancer cachexia is a multifactorial syndrome of skeletal muscle loss (with or without fat loss) not fully reversed by nutrition. TNF-alpha (cachectin), IL-1, IL-6, and tumor factors (proteolysis-inducing factor, lipid-mobilizing factor) activate NF-kappa-B and ubiquitin ligases (MuRF1, atrogin-1), autophagy, and lipolysis, while causing anorexia and an acute-phase response. Simple starvation spares protein by ketoadaptation.'],
  ['Malabsorption from pancreatic insufficiency', 'He takes enzymes and has no steatorrhea.'],
  ['Insulin excess from the tumor driving glucose into muscle', 'Insulin is anabolic.'],
  ['Excess cortisol from ectopic ACTH', 'He has no features of Cushing syndrome.'],
  ['Simple starvation from inadequate caloric intake', 'His intake is adequate; starvation alone spares muscle early.'],
  ['Denervation of muscle from tumor invasion of nerves', 'Muscle loss is generalized.']
 ], a:1,
 k:'Cancer cachexia: TNF-alpha, IL-1, IL-6, tumor factors activate NF-kB and ubiquitin-proteasome proteolysis and lipolysis; muscle loss not reversed by feeding; differs from starvation.'
},
{
 id:'mu154', s:'Multisystem', d:'Physiology',
 q:'A 25-year-old healthy man volunteers for a cardiopulmonary exercise test in a physiology laboratory. He cycles on an ergometer while the workload is increased every minute until exhaustion. Measurements are made at rest, at moderate exercise, and at peak exercise, including cardiac output, heart rate, stroke volume, arterial and mixed venous oxygen content, oxygen uptake, minute ventilation, and blood lactate. The instructor notes that at moderate exercise, ventilation rises in proportion to carbon dioxide production, while above a certain workload lactate begins to accumulate and ventilation rises out of proportion to oxygen uptake. Arterial oxygen content remains nearly constant at all levels. The students are asked to use the Fick principle to describe how the body increases oxygen delivery and uptake during maximal exercise and which factor contributes the largest increase. Results are shown.',
 labs:[['Rest: oxygen uptake','250 mL/min'],['Rest: cardiac output','5.0 L/min'],['Rest: heart rate','65/min'],['Rest: arteriovenous O2 difference','5 mL/dL'],['Peak: oxygen uptake','3,600 mL/min'],['Peak: cardiac output','24 L/min'],['Peak: heart rate','190/min'],['Peak: arteriovenous O2 difference','15 mL/dL'],['Peak: arterial O2 content','20 mL/dL (unchanged)'],['Peak: lactate','10 mmol/L (rest 1)']],
 ask:'Which statement best describes his response at peak exercise?',
 c:[
  ['Mixed venous oxygen content increased', 'Mixed venous content falls with greater extraction.'],
  ['Lactate rose because arterial PO2 fell below normal', 'Arterial oxygen is normal; lactate reflects glycolytic flux above the threshold.'],
  ['Oxygen uptake rose mainly because arterial oxygen content increased', 'Arterial content is unchanged.'],
  ['Oxygen uptake rose about 14-fold through a nearly 5-fold rise in cardiac output (mainly heart rate) and a 3-fold rise in oxygen extraction, with arterial oxygen content unchanged', 'Correct. Fick: VO2 = cardiac output x (CaO2 - CvO2). Here 24 L/min x 150 mL/L = 3,600 mL/min. Cardiac output rises via heart rate (dominant at high workloads) and stroke volume (rises early, then plateaus); extraction increases from muscle vasodilation, capillary recruitment, rightward shift of the O2-hemoglobin curve (CO2, acid, temperature, 2,3-BPG), and lower venous PO2. Arterial PO2 and content stay normal. Above the lactate threshold, anaerobic glycolysis rises, and buffering of lactic acid by bicarbonate adds CO2 and drives ventilation.'],
  ['Oxygen extraction fell as blood flowed faster through muscle', 'The arteriovenous difference tripled.'],
  ['Cardiac output rose only through stroke volume, with heart rate unchanged', 'Heart rate tripled.'],
  ['Ventilation limited exercise because arterial PCO2 rose markedly', 'Healthy people are limited by cardiac output, not ventilation.']
 ], a:3,
 k:'Exercise: VO2 = CO x (a-v O2 difference); CO up about 4-5x (HR dominant; SV plateaus), extraction up about 3x (vasodilation, right shift); arterial O2 content unchanged; lactate threshold: anaerobic glycolysis, extra CO2 from bicarbonate buffering drives ventilation; limit is cardiac output.'
},
{
 id:'bs123', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators conduct a randomized controlled trial comparing early surgery with physical therapy for adults with symptomatic lumbar disc herniation. A total of 400 patients are randomized, 200 to each group. The primary outcome is disability score at 1 year. During follow-up, 50 patients assigned to physical therapy cross over and undergo surgery because their pain worsens, and 20 patients assigned to surgery decline the operation and receive physical therapy instead. Patients who cross over from physical therapy to surgery tend to be those with the most severe symptoms. In the primary analysis, the investigators compare outcomes according to the group to which patients were originally assigned, regardless of the treatment they actually received. A reviewer argues that this underestimates the benefit of surgery and proposes comparing patients according to the treatment received. The trial statistician explains to the students why the original approach was chosen as the primary analysis. Randomization was done centrally with concealed allocation, and baseline characteristics were similar in the two groups. Outcome assessors were blinded to treatment assignment. Results are shown.',
 labs:[['Randomized to surgery','200'],['Randomized to physical therapy','200'],['Surgery group, did not have surgery','20'],['Therapy group, crossed to surgery','50'],['Crossover patients','More severe symptoms'],['Loss to follow-up','12 total, balanced'],['Mean disability improvement, assigned surgery','24 points'],['Mean disability improvement, assigned therapy','19 points'],['Difference by assignment','5 points (95% CI 1 to 9)'],['Difference by treatment received','11 points']],
 ask:'Which is the main advantage of the primary analysis used by the investigators?',
 c:[
  ['It removes patients who were lost to follow-up', 'ITT includes all randomized patients, using methods to handle missing data.'],
  ['It allows patients to choose their treatment', 'Treatment assignment is by randomization.'],
  ['It preserves the balance of known and unknown confounders created by randomization, avoiding selection bias from crossover', 'Correct. Intention-to-treat analysis compares groups as randomized, keeping the benefits of randomization and reflecting real-world effectiveness. Because crossover and nonadherence are often related to prognosis (here, sicker patients crossed to surgery), analyzing by treatment received (as-treated or per-protocol) can introduce bias. ITT tends to bias toward the null when crossover is common, which makes it conservative for superiority trials.'],
  ['It produces a larger treatment effect than other analyses', 'ITT tends to dilute the effect when crossover occurs.'],
  ['It increases statistical power by excluding crossovers', 'Excluding patients does not increase power and adds bias.'],
  ['It eliminates the need for blinding', 'ITT does not replace blinding.'],
  ['It gives the most accurate estimate of efficacy in patients who fully adhere', 'That describes per-protocol analysis.']
 ], a:2,
 k:'Intention-to-treat: analyze by randomized assignment; preserves randomization and prevents bias from nonadherence/crossover; reflects effectiveness; biased toward the null with crossover.'
},
{
 id:'bs124', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A pharmaceutical company conducts a randomized noninferiority trial comparing a new once-weekly oral anticoagulant with standard daily therapy for preventing recurrent venous thromboembolism. A total of 3,000 patients are randomized. During the study, 9% of patients in the new drug group and 6% in the standard group stop taking their assigned drug or take it inconsistently. The prespecified noninferiority margin is an absolute difference of 2 percentage points in recurrence. The investigators report two analyses: one including all randomized patients in their assigned groups, and another restricted to patients who took at least 80% of doses and had no major protocol violations. A reviewer notes that in noninferiority trials, nonadherence makes the two treatments look more alike. The statistician explains to the students why regulators expect the second analysis to also be reported and what its limitation is. Results are shown.',
 labs:[['Randomized','3,000 (1,500 per group)'],['Nonadherent, new drug','9%'],['Nonadherent, standard drug','6%'],['Noninferiority margin','2 percentage points'],['Recurrence, all randomized: new vs standard','3.1% vs 2.8%'],['Difference, all randomized','0.3% (95% CI -0.9 to 1.5)'],['Recurrence, adherent only: new vs standard','2.9% vs 2.4%'],['Difference, adherent only','0.5% (95% CI -0.7 to 1.7)'],['Major bleeding','Similar'],['Adherence related to baseline illness','Yes']],
 ask:'Which statement best describes the analysis restricted to adherent patients?',
 c:[
  ['It is the preferred primary analysis for superiority trials', 'ITT is preferred for superiority trials.'],
  ['It shows that the new drug is superior', 'Neither analysis shows superiority.'],
  ['It is an as-treated analysis based on the drug actually received regardless of assignment', 'As-treated analysis regroups patients by treatment received.'],
  ['It eliminates confounding because patients were randomized', 'Excluding nonadherent patients can reintroduce confounding.'],
  ['It is a subgroup analysis by sex', 'It is defined by adherence, not by baseline subgroup.'],
  ['It is a per-protocol analysis that better estimates the effect when the drug is taken as directed and is less likely to hide a real difference in noninferiority trials, but it can break randomization and introduce bias', 'Correct. Per-protocol analysis includes only patients who adhered to the protocol. It estimates efficacy under ideal use. In noninferiority trials, ITT can make treatments appear similar because nonadherence dilutes differences, so both analyses should support noninferiority. Because adherence is often linked to prognosis, per-protocol analysis loses the protection of randomization and may be confounded.'],
  ['It is an intention-to-treat analysis that preserves randomization', 'This describes the analysis of all randomized patients.']
 ], a:5,
 k:'Per-protocol: analyze only adherent patients; estimates efficacy, important in noninferiority trials (ITT biases toward similarity), but loses randomization and risks bias; as-treated groups by treatment received.'
},
{
 id:'bs125', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A medical education researcher studies whether a new reading program improves the reading scores of children with learning difficulties. At the start of the school year, 60 children are tested and then randomly assigned to two classrooms taught by the same teacher. The researcher tells the teacher, but not the children or the parents, that the children in one classroom scored highest on a special test that predicts rapid intellectual growth this year; in reality, the test scores were similar in both classrooms. Both classrooms use the same reading program. At the end of the year, children in the classroom described to the teacher as high potential show much larger gains in reading scores. Observers who watched the lessons note that the teacher gave these children more praise, more time to answer questions, and more challenging material. The researcher explains to the students the name of this phenomenon and how it can bias clinical research. The researcher plans to publish the findings and use them to argue that expectations matter in clinical research. The teacher was not told the study hypothesis. Results are shown.',
 labs:[['Children randomized','60 (30 per classroom)'],['Baseline reading score, classroom A','82'],['Baseline reading score, classroom B','81'],['Teacher told','Classroom A high potential'],['Program used','Same in both classrooms'],['End-of-year score, classroom A','98'],['End-of-year score, classroom B','88'],['Teacher praise per lesson, A vs B','14 vs 6'],['Children aware of label','No'],['Parents aware of label','No']],
 ask:'Which phenomenon best explains the difference between classrooms?',
 c:[
  ['Pygmalion effect: the expectations of the investigator or teacher change their behavior and lead subjects to meet those expectations', 'Correct. In the Pygmalion (Rosenthal) effect, the belief of a researcher or teacher in the potential of subjects changes the way they treat them, producing the expected outcome. In clinical research it is a form of observer-expectancy bias, reduced by blinding investigators and outcome assessors. Contrast with the Hawthorne effect (subjects change behavior because they know they are being observed) and the placebo effect (subject belief).'],
  ['Placebo effect: subjects improve because they believe they are receiving treatment', 'Both groups received the same program, and children were unaware.'],
  ['Hawthorne effect: subjects change their behavior because they know they are being studied', 'The children did not know about the label; the effect came from the teacher.'],
  ['Lead-time bias: earlier detection appears to prolong survival', 'This applies to screening.'],
  ['Golem effect: low expectations lower performance', 'The effect here is from high expectations.'],
  ['Regression to the mean: extreme values move toward the average on retesting', 'Baseline scores were similar, not extreme.'],
  ['Recall bias: inaccurate memory of past exposures', 'No recall of exposures is involved.']
 ], a:0,
 k:'Pygmalion effect: investigator or teacher expectations change their behavior and subjects meet those expectations (observer-expectancy bias; reduce by blinding); Hawthorne effect: subjects change because they know they are observed.'
},
{
 id:'bs126', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A team of investigators plans a randomized, double-blind trial to determine whether a new oral drug lowers systolic blood pressure more than placebo in adults with resistant hypertension. Participants will be randomized to the drug or placebo for 12 weeks, and the primary outcome will be the mean change in seated office systolic blood pressure from baseline. The investigators plan a two-sided test with a significance level of 0.05 and 90% power to detect a difference of 6 mm Hg between groups, assuming a standard deviation of 14 mm Hg. During a protocol meeting, a medical student is asked to write the statistical hypotheses that will be tested in the primary analysis and to explain what it would mean to reject the first of them. The statistician reminds the team that the hypotheses must be stated before the data are collected and that the test cannot prove the first hypothesis true. The trial is funded by the drug manufacturer and will be monitored by an independent data safety board. The protocol is registered publicly before the first participant is enrolled, as journals require. Protocol details are shown.',
 labs:[['Design','Randomized, double-blind, placebo-controlled'],['Population','Adults with resistant hypertension'],['Primary outcome','Mean change in systolic BP at 12 weeks'],['Test','Two-sided'],['Significance level (alpha)','0.05'],['Power (1 - beta)','90%'],['Clinically important difference','6 mm Hg'],['Assumed standard deviation','14 mm Hg'],['Planned sample size','Calculated from above'],['Hypotheses stated','Before enrollment']],
 ask:'Which statement correctly gives the null hypothesis for the primary analysis?',
 c:[
  ['The study has a 90% chance of showing no difference', 'Power is the probability of detecting a true difference.'],
  ['The mean change in systolic blood pressure differs between the drug and placebo groups', 'This is the two-sided alternative hypothesis.'],
  ['The standard deviation of the change is 14 mm Hg in both groups', 'This is a planning assumption, not a hypothesis.'],
  ['The drug lowers blood pressure more than placebo', 'This is a one-sided alternative hypothesis.'],
  ['The mean change in systolic blood pressure is the same in the drug and placebo groups', 'Correct. The null hypothesis (H0) states no difference between groups (mean change drug = mean change placebo); the alternative hypothesis (H1) for a two-sided test states that the means differ. Rejecting H0 at alpha 0.05 means the observed difference would be unlikely if H0 were true. Failing to reject H0 does not prove no effect. Type I error (alpha) is rejecting a true H0; type II error (beta) is failing to reject a false H0.'],
  ['There is a 5% chance that the drug works', 'Alpha is the threshold for type I error, not the probability that the drug works.'],
  ['The drug lowers systolic blood pressure by at least 6 mm Hg more than placebo', 'This resembles an alternative hypothesis with an effect size.']
 ], a:4,
 k:'Null hypothesis: no difference between groups; alternative: a difference exists (two-sided) or in one direction (one-sided); reject H0 if p below alpha; failing to reject does not prove H0; type I error = alpha, type II = beta.'
},
{
 id:'bs127', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized trial compares a new inhaled drug with placebo for reducing asthma exacerbations requiring oral corticosteroids over 1 year in 800 adults with moderate asthma. The annual rate of exacerbations is 0.42 per patient in the drug group and 0.55 per patient in the placebo group, a rate ratio of 0.76. The investigators report a p-value of 0.03, with a 95% confidence interval for the rate ratio of 0.60 to 0.97. Several statements about the results are proposed at a journal club. One resident says there is a 3% chance that the drug does not work. Another says the result shows a large and clinically important effect. A third says the probability of observing a difference this large or larger, if the drug truly had no effect, is 3%. The faculty member asks the students to identify the correct interpretation and to explain why the confidence interval adds useful information. Results are shown.',
 labs:[['Patients randomized','800'],['Exacerbation rate, drug','0.42 per patient-year'],['Exacerbation rate, placebo','0.55 per patient-year'],['Rate ratio','0.76'],['95% confidence interval','0.60 to 0.97'],['p-value','0.03'],['Prespecified alpha','0.05'],['Adverse events','Similar'],['Dropouts','8% in each group'],['Analysis','Intention to treat']],
 ask:'Which statement is the correct interpretation of the p-value?',
 c:[
  ['There is a 97% probability that the drug works', 'This misinterprets the p-value.'],
  ['The result would be reproduced in 97% of future trials', 'The p-value does not predict replication.'],
  ['There is a 3% chance that the study had a type II error', 'Type II error concerns failing to detect a real effect.'],
  ['There is a 3% probability that the drug does not work', 'The p-value is not the probability that the null hypothesis is true.'],
  ['The drug reduces exacerbations by 3%', 'The p-value is not an effect size.'],
  ['The effect of the drug is large and clinically important', 'Statistical significance does not establish clinical importance.'],
  ['If the drug truly had no effect, a difference at least this large would be observed by chance in about 3% of similar trials', 'Correct. The p-value is the probability of obtaining a result as extreme or more extreme than the one observed, assuming the null hypothesis is true. It is not the probability that the null hypothesis is true or that the drug does not work, and it does not measure effect size or clinical importance. The 95% CI (0.60 to 0.97) excludes 1, consistent with p below 0.05, and shows the range of plausible effects, some of which are small.']
 ], a:6,
 k:'p-value: probability of a result at least as extreme if H0 is true; not the probability H0 is true, not effect size or clinical importance; CI shows plausible effect range; CI excluding null value corresponds to p below alpha.'
},
{
 id:'bs128', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Researchers want to know whether a 12-week supervised exercise program lowers fasting blood glucose in adults with prediabetes. They enroll 40 adults and measure fasting glucose in each participant at baseline and again after the 12-week program. There is no control group in this pilot study. The differences between the two measurements in each participant are approximately normally distributed. The mean fasting glucose falls from 112 mg/dL at baseline to 105 mg/dL at 12 weeks. A student proposes comparing the baseline group mean with the 12-week group mean using a test designed for two independent groups. The biostatistician explains that this would ignore an important feature of the data and recommends a different test that analyzes the within-person differences, which usually increases power by removing variability between people. Results are shown.',
 labs:[['Participants','40'],['Measurements','Baseline and 12 weeks, same people'],['Baseline fasting glucose, mean','112 mg/dL'],['12-week fasting glucose, mean','105 mg/dL'],['Mean within-person change','-7 mg/dL'],['SD of within-person change','10 mg/dL'],['SD of baseline values','14 mg/dL'],['Distribution of differences','Approximately normal'],['Control group','None'],['Outcome type','Continuous']],
 ask:'Which statistical test is most appropriate to compare glucose before and after the program?',
 c:[
  ['Chi-square test', 'Chi-square compares categorical proportions.'],
  ['Independent two-sample t-test', 'This ignores that the same people were measured twice.'],
  ['Pearson correlation coefficient', 'Correlation measures association, not a change in means.'],
  ['One-way analysis of variance', 'ANOVA compares three or more independent group means.'],
  ['Fisher exact test', 'Fisher exact test is for small categorical tables.'],
  ['McNemar test', 'McNemar test compares paired categorical (yes/no) outcomes.'],
  ['Paired t-test', 'Correct. A paired t-test compares means of two related measurements (same subjects before and after, or matched pairs) by testing whether the mean within-pair difference is zero; it removes between-subject variability. Here t = mean difference / (SD of differences / square root of n) = -7 / (10/6.3), about -4.4. The independent two-sample t-test is for two separate groups; ANOVA compares three or more group means; chi-square compares proportions; the Wilcoxon signed-rank test is a nonparametric alternative for paired data. Without a control group, regression to the mean and other changes limit causal inference.']
 ], a:6,
 k:'Paired t-test: compares means of related measurements (before/after, matched) by testing mean within-pair difference; independent t-test for two separate groups; ANOVA for 3+ groups; McNemar for paired categorical; Wilcoxon signed-rank nonparametric.'
},
{
 id:'et164', s:'Ethics & communication', d:'Ethics',
 q:'A 68-year-old man is admitted to a medical ward for management of a diabetic foot infection. He is alert and stable and is receiving intravenous antibiotics. On the morning of his second day, a second-year resident who is Black enters the room to examine him. The patient says, "I do not want you taking care of me. Get me a white doctor." He is not confused, has no fever, and is not in distress. There is no medical emergency. Another resident on the team is available, and the attending physician is nearby. The resident, visibly upset, leaves the room and informs the attending physician. The hospital has a policy that discourages discriminatory requests but allows reasonable reassignments when patient care will not be compromised. Temperature is 37.3 C, pulse 84/min, and blood pressure 136/82 mm Hg. The foot wound is improving. The attending physician considers how to respond to both the patient and the resident. The medical student on the team asks what the most appropriate approach is. The patient has been in the hospital before and has no documented history of violence. The resident has not cared for him previously. No other staff members have reported problems with him during this admission. Relevant details are shown.',
 labs:[['Patient decision-making capacity','Intact'],['Delirium screen','Negative'],['Clinical status','Stable, improving'],['Medical emergency','No'],['Alternative physician available','Yes'],['Hospital policy','Discourages discrimination; allows reasonable reassignment'],['Resident response','Distressed'],['Wound','Improving'],['Leukocytes','9,800/mm3 (4,500-11,000)'],['Glucose','164 mg/dL (70-100)']],
 ask:'Which of the following is the most appropriate response?',
 c:[
  ['Ignore the comment and have the resident return later', 'This leaves both the patient request and the resident distress unaddressed.'],
  ['Request a psychiatric consultation to assess his capacity', 'Prejudiced views do not indicate incapacity.'],
  ['Explore the reason for the request with the patient, state that the hospital does not support discrimination, and, since he is stable and another physician is available, consider reassignment while supporting the resident and letting the resident decide whether to continue', 'Correct. For a stable, competent patient making a discriminatory request, the physician should explore the reasons (for example, past experiences or fears), set clear expectations about respect, and weigh patient autonomy against the harm to staff. In nonemergencies, reassignment may be reasonable when care is not compromised, with the affected clinician included in the decision and supported (debriefing, reporting). In emergencies or when no alternative is available, care should not be delayed.'],
  ['Insist that the resident continue caring for him regardless of what the resident wants', 'The resident should be supported and included in the decision.'],
  ['Inform the patient that he must accept any physician or leave the hospital', 'Ultimatums are not appropriate for a stable patient who needs care.'],
  ['Discharge the patient against medical advice because of his behavior', 'His infection requires care; discharging him would be harmful.'],
  ['Immediately reassign the resident without discussion', 'Accommodating without discussion ignores the resident and the opportunity to address the request.']
 ], a:2,
 k:'Discriminatory request for a different physician: explore reasons, set expectations of respect; if stable, competent, nonemergency, and alternative available, reassignment may be reasonable with the clinician involved and supported; never delay emergency care.'
},
{
 id:'et165', s:'Ethics & communication', d:'Ethics',
 q:'A 54-year-old woman is brought to the emergency department by her daughter with 3 days of fever, productive cough, and shortness of breath. She belongs to a religious community that relies on prayer for healing and avoids most medical treatment. She agreed to come only because her daughter insisted. Temperature is 39.1 C, pulse 108/min, respirations 24/min, blood pressure 118/72 mm Hg, and oxygen saturation 91% on room air. Crackles are heard over the right lower lung. Chest radiograph shows right lower lobe consolidation. She is alert and oriented. The physician explains the diagnosis of pneumonia, the recommended treatment with antibiotics and oxygen, the likely benefits, and the risk that without treatment the infection could worsen and could be fatal. She repeats the information accurately, explains that accepting antibiotics would violate her deeply held beliefs, and states that she accepts the risk of dying. She agrees to oxygen and fluids but declines antibiotics. Her daughter begs the physician to give antibiotics anyway. She has no history of mental illness or cognitive impairment. She lives independently and manages her own finances. She has thought about this possibility before and discussed it with her religious leaders. Results are shown.',
 labs:[['Orientation','Alert and oriented x3'],['Understanding','Repeats diagnosis, treatment, risks accurately'],['Appreciation','Applies information to herself'],['Reasoning','Consistent with longstanding beliefs'],['Choice','Clear and stable'],['Leukocytes','16,800/mm3 (4,500-11,000)'],['Lactate','1.8 mmol/L (0.5-2.2)'],['Creatinine','1.0 mg/dL (0.6-1.1)'],['Oxygen saturation on 2 L','95%'],['Advance directive','Not available']],
 ask:'Which of the following is the most appropriate action?',
 c:[
  ['Respect her informed refusal of antibiotics, continue the treatments she accepts, and keep the option open by revisiting her decision as her condition changes', 'Correct. An adult with decision-making capacity (understanding, appreciation, reasoning, and a clear choice) may refuse any treatment, including life-saving treatment, for religious or other reasons. The physician should ensure the refusal is informed and voluntary (free of coercion), offer acceptable alternatives, document the discussion, and revisit the decision. Family members cannot override a capable patient.'],
  ['Obtain a court order to treat her', 'Courts generally uphold the refusal of a capable adult; this is used for minors.'],
  ['Administer antibiotics because the condition could be fatal', 'Treating a capable adult against her will is battery.'],
  ['Discharge her because she refuses recommended care', 'She still accepts oxygen and fluids and should receive care.'],
  ['Request an ethics consultation and give antibiotics while waiting', 'Treatment cannot be given against her wishes while awaiting consultation.'],
  ['Follow the request of her daughter because she is the next of kin', 'Surrogates decide only when the patient lacks capacity.'],
  ['Request a psychiatric evaluation because her refusal is irrational', 'A refusal based on religious belief is not evidence of incapacity.']
 ], a:0,
 k:'Capable adults may refuse any treatment, including life-saving, for religious reasons; confirm capacity and informed, voluntary refusal; continue accepted care, revisit; family cannot override.'
},
{
 id:'et166', s:'Ethics & communication', d:'Ethics',
 q:'A 46-year-old man who is a Jehovah Witness is scheduled for elective hip replacement in 6 weeks. At the preoperative visit he states that he will not accept transfusion of whole blood, red cells, white cells, platelets, or plasma, even if he would die without them. He carries a signed advance directive card stating this. He asks what can be done to make the surgery as safe as possible. Temperature is 36.8 C, pulse 72/min, and blood pressure 128/80 mm Hg. Examination shows severe hip osteoarthritis. Laboratory studies show mild iron deficiency anemia from chronic use of anti-inflammatory drugs. The surgeon notes that some patients of this faith accept certain blood fractions or procedures, while others do not, and that the decision is personal. The anesthesiologist asks the medical student what should be done next. Laboratory studies are shown.',
 labs:[['Hemoglobin','11.6 g/dL (13.5-17.5)'],['MCV','76 fL (80-100)'],['Ferritin','12 ng/mL (24-336)'],['Platelets','286,000/mm3 (150,000-400,000)'],['PT','12.2 s (11-13.5)'],['aPTT','30 s (25-35)'],['Creatinine','0.9 mg/dL (0.7-1.3)'],['Stool occult blood','Positive (once)'],['Advance directive','Refuses blood and major components'],['Decision-making capacity','Intact']],
 ask:'Which of the following is the most appropriate next step?',
 c:[
  ['Ask his religious elders to decide what he will accept', 'The decision belongs to the patient.'],
  ['Discuss which blood fractions and blood conservation methods he will accept, document his choices, and optimize his hemoglobin with iron and possibly erythropoietin before surgery', 'Correct. A capable adult Jehovah Witness may refuse blood and major components, and the physician must respect this. Acceptance of fractions (albumin, clotting factors) and techniques (cell salvage in a continuous circuit, acute normovolemic hemodilution) varies, so discuss each specifically and document. Patient blood management: treat iron deficiency (IV iron), consider erythropoietin, stop drugs that cause bleeding, meticulous hemostasis, tranexamic acid, and minimize phlebotomy.'],
  ['Proceed without addressing his anemia', 'Optimizing hemoglobin reduces risk.'],
  ['Assume he refuses all blood fractions and cell salvage', 'Acceptance of fractions and techniques varies and must be asked.'],
  ['Obtain a court order allowing transfusion in an emergency', 'Courts do not override competent adult refusals in this setting.'],
  ['Refuse to perform the surgery because he declines blood', 'Elective surgery can proceed with blood conservation; a surgeon unwilling to operate should arrange transfer.'],
  ['Plan to transfuse if hemoglobin falls below 7 g/dL despite his wishes', 'Transfusing against the wishes of a capable adult is battery.']
 ], a:1,
 k:'Jehovah Witness adult: respect refusal of blood and major components; ask specifically about fractions and cell salvage (individual choice), document; patient blood management (IV iron, EPO, tranexamic acid, cell salvage, hemostasis).'
},
{
 id:'et167', s:'Ethics & communication', d:'Ethics',
 q:'A 58-year-old woman who recently moved from Guatemala and speaks only a Mayan language and limited Spanish is seen in the clinic with her 12-year-old granddaughter, who speaks English and Spanish fluently. The woman has had vaginal bleeding for 2 months, and the physician needs to take a detailed history, perform a pelvic examination, and discuss the possibility of cancer and the need for a biopsy. The granddaughter offers to interpret, and the woman nods when asked through the girl whether this is acceptable. The clinic has access to telephone and video interpreters for many languages, including her language, through a service that usually connects within several minutes. Temperature is 36.8 C, pulse 78/min, and blood pressure 134/80 mm Hg. The woman appears anxious. The medical student asks whether it would be faster to use the granddaughter. The physician explains the responsibility of the clinic and the risks of using family members, especially children. The patient has no previous records at this clinic. She lives with her son, who works during the day. The granddaughter usually helps the family with errands and appointments. The patient has never had a gynecologic examination before and is worried about it. Relevant details are shown.',
 labs:[['Preferred language','Mayan language (Kiche)'],['Spanish ability','Limited'],['English ability','None'],['Available interpreter','Video and telephone service, about 5 minutes'],['Companion','Granddaughter, age 12'],['Topic','Postmenopausal bleeding, possible cancer'],['Examination needed','Pelvic examination'],['Hemoglobin','11.2 g/dL (12-16)'],['Urgency','Not an emergency'],['Literacy','Limited']],
 ask:'Which of the following is the most appropriate approach?',
 c:[
  ['Speak to the granddaughter instead of the patient', 'Communication should be directed to the patient.'],
  ['Use the granddaughter because the patient agreed', 'A child should not interpret sensitive medical information.'],
  ['Communicate in Spanish because she has some Spanish ability', 'Limited proficiency risks misunderstanding; use her preferred language.'],
  ['Use a trained medical interpreter in her preferred language for the history, examination, and discussion, rather than the granddaughter', 'Correct. Patients with limited English proficiency should have access to qualified medical interpreters (in person, video, or telephone) in their preferred language. Family members, and especially children, may omit or alter information, lack medical vocabulary, and inhibit discussion of sensitive topics, and interpreting can burden the child. In a true emergency, an ad hoc interpreter may be used briefly until a professional is available. Speak directly to the patient, use short sentences, and confirm understanding with teach-back.'],
  ['Ask a bilingual clinic receptionist without medical interpreter training', 'Untrained staff are less reliable than qualified interpreters.'],
  ['Use gestures and diagrams without an interpreter', 'This is inadequate for informed consent.'],
  ['Postpone the visit until she learns English', 'Delaying care is inappropriate.']
 ], a:3,
 k:'Use trained medical interpreters (in person, video, phone) in the preferred language; avoid family, especially children, except briefly in emergencies; speak to the patient and use teach-back.'
},
{
 id:'et168', s:'Ethics & communication', d:'Ethics',
 q:'A 47-year-old man is waiting in an emergency department room with abdominal pain that began 6 hours ago. He has been waiting for 3 hours for the results of a CT scan. When the physician enters, the patient stands up, raises his voice, and says, "This is ridiculous. Nobody has told me anything. I could be dying and you people do not care." He is not threatening anyone, has no weapon, and remains on his side of the room. Temperature is 37.2 C, pulse 98/min, and blood pressure 142/88 mm Hg. He has mild right lower quadrant tenderness. The CT scan has just been read as showing uncomplicated appendicitis, and the surgical team has been called. The physician stands calmly near the open door and considers how to respond. The medical student asks which statement would be the best first response. Relevant details are shown.',
 labs:[['Time waiting','3 hours'],['Threats or weapons','None'],['Agitation','Verbal, raised voice'],['CT abdomen','Uncomplicated appendicitis'],['Leukocytes','13,400/mm3 (4,500-11,000)'],['C-reactive protein','4.2 mg/dL (less than 0.5)'],['Lactate','1.2 mmol/L (0.5-2.2)'],['Pain score','7 of 10'],['Analgesia given','None yet'],['Surgery consult','Called']],
 ask:'Which of the following is the most appropriate initial response?',
 c:[
  ['"It is not my fault; the radiology department was slow."', 'Blaming others is defensive and unhelpful.'],
  ['"Your scan is normal, so there is nothing to worry about."', 'This is untrue; the scan shows appendicitis.'],
  ['Leave the room and return when he has calmed down', 'This delays care and worsens frustration.'],
  ['"Please calm down. There are sicker patients here than you."', 'This dismisses his feelings and escalates conflict.'],
  ['"You have been waiting a long time in pain without any updates, and I can see how frustrating and frightening that is. I have your results now and want to go over them with you."', 'Correct. With an angry patient who is not dangerous, the first step is to acknowledge and name the emotion with empathy, without arguing or becoming defensive, and then provide information and a plan (results, pain control, next steps). Maintain a calm voice and safe positioning near an exit. Apologizing for the wait is appropriate. Escalate to security only if there is a threat to safety.'],
  ['"If you keep yelling, I will have to call security."', 'Threats escalate when the patient is not dangerous.'],
  ['Order a sedative to calm him', 'Chemical restraint is not indicated for verbal frustration without danger.']
 ], a:4,
 k:'Angry patient: stay calm and safe, acknowledge and name the emotion with empathy, apologize for delays, avoid defensiveness or threats, then give information and a plan; escalate only for danger.'
},
{
 id:'et169', s:'Ethics & communication', d:'Ethics',
 q:'A 71-year-old woman with early-stage breast cancer meets with her surgeon to choose between two options with similar long-term survival: breast-conserving surgery followed by several weeks of daily radiation, or mastectomy without radiation. She lives 90 minutes from the radiation center and cares for her husband, who has dementia. She has asked detailed questions about recovery time, appearance, and the risk of recurrence in the same breast, and she understands the information. After a long pause she asks, "If you were in my position, what would you do?" Temperature is 36.7 C, pulse 76/min, and blood pressure 132/78 mm Hg. Examination shows a 1.4-cm mass in the left breast with no palpable axillary nodes. The surgeon has a personal preference but wants to avoid replacing her values with his own. The medical student asks how the surgeon should respond. Relevant details are shown.',
 labs:[['Tumor size','1.4 cm'],['Axillary nodes','Not palpable'],['Receptor status','ER+, PR+, HER2-'],['Options','Lumpectomy plus radiation vs mastectomy'],['Long-term survival','Similar'],['Distance to radiation center','90 minutes each way'],['Caregiving duties','Husband with dementia'],['Understanding','Accurate'],['Decision-making capacity','Intact'],['Preference stated','Not yet']],
 ask:'Which of the following is the most appropriate response?',
 c:[
  ['State his personal choice and recommend she do the same', 'Personal preferences may not fit her values and circumstances.'],
  ['Decline to answer because the decision is hers alone', 'Refusing leaves her without support; she asked for guidance.'],
  ['Tell her to ask her husband to decide', 'Her husband has dementia and the decision is hers.'],
  ['Give her more statistics and ask her to decide at the next visit', 'She already understands the data; she wants help weighing it.'],
  ['Recommend mastectomy because it avoids radiation', 'This may be right for her but should follow exploration of her values.'],
  ['Explore what matters most to her, such as travel, caregiving, and appearance, and then offer a recommendation that reflects her priorities', 'Correct. When a patient asks what the physician would do, shared decision making calls for clarifying her values, goals, and practical constraints, then offering a recommendation grounded in those values (not simply the personal preference of the physician). Physicians may share an opinion when asked, but should make clear it is one input and that both options are reasonable. Avoid both refusing to answer and imposing a choice.'],
  ['Refer her to another surgeon for a second opinion before any discussion', 'A second opinion is reasonable but does not answer her question.']
 ], a:5,
 k:'"What would you do?": explore the values, goals, and constraints of the patient, then offer a recommendation based on them (shared decision making); avoid refusing or imposing personal preference.'
},
{
 id:'et170', s:'Ethics & communication', d:'Ethics',
 q:'A 63-year-old man was diagnosed 1 week ago with metastatic colon cancer involving the liver and lungs. He has met with the oncologist and plans to start chemotherapy next week. He is functionally independent and still working part time. At this visit he asks, "How long do I have? I need to know whether I will see the wedding of my daughter next summer." His wife is present. Temperature is 36.8 C, pulse 80/min, and blood pressure 128/80 mm Hg. He has mild hepatomegaly. The oncologist knows that median survival for patients with similar disease receiving modern treatment is about 2 to 3 years, but that individual outcomes vary widely depending on response to treatment and tumor biology. The resident asks how best to answer his question without giving false hope or taking hope away. Relevant details are shown.',
 labs:[['Diagnosis','Metastatic colon adenocarcinoma'],['Metastases','Liver, lung'],['Performance status','ECOG 1'],['CEA','86 ng/mL (less than 3)'],['Albumin','3.8 g/dL (3.5-5.0)'],['Bilirubin, total','0.8 mg/dL (0.1-1.2)'],['Tumor molecular testing','Pending'],['Planned treatment','Chemotherapy next week'],['Median survival estimate','About 2-3 years with treatment'],['Wedding date','10 months away']],
 ask:'Which of the following is the most appropriate response?',
 c:[
  ['Tell him he will certainly attend the wedding', 'False reassurance is dishonest.'],
  ['Give him statistics for untreated disease to prepare him for the worst', 'This is inaccurate for his planned care.'],
  ['Say that he should focus on treatment rather than survival', 'This dismisses his question.'],
  ['Tell him that no one can know and avoid giving any estimate', 'This withholds information he has requested.'],
  ['Acknowledge the importance of the wedding, give an honest estimate as a range based on similar patients while explaining the uncertainty, and say that many people in his situation live well beyond 10 months', 'Correct. When asked about prognosis, first clarify what the patient wants to know, then give honest information framed as ranges (best case, typical, worst case), explain uncertainty and what could change the estimate (response to treatment), and support hope while preparing for possible outcomes (hope for the best, prepare for the worst). Tie the answer to his goals, such as the wedding, and plan to revisit as more information emerges.'],
  ['Ask his wife whether he should be told', 'He is a capable adult who has asked directly.'],
  ['Give an exact number of months he will live', 'Precise predictions are inaccurate and can mislead.']
 ], a:4,
 k:'Prognosis questions: ask what the patient wants to know; give honest ranges with uncertainty, link to goals, hope for the best and prepare for the worst; avoid exact numbers or false reassurance; revisit.'
},
{
 id:'et171', s:'Ethics & communication', d:'Ethics',
 q:'A 74-year-old woman is admitted for weight loss and jaundice. Imaging and biopsy confirm pancreatic adenocarcinoma with liver metastases. Before the physician meets with her, her son and daughter stop the physician in the hallway and ask that their mother not be told the diagnosis. They explain that in their family and culture, serious illness is discussed among the children, and that hearing the word cancer would make her give up hope. The patient is alert, oriented, and has full decision-making capacity. She has not previously stated how she wants medical information to be handled. Temperature is 36.9 C, pulse 84/min, and blood pressure 122/76 mm Hg. She has scleral icterus and mild epigastric tenderness. The physician has not yet spoken with the patient about the results. The medical student asks what the physician should do next. The family members are clearly loving and attentive and have stayed at her bedside since admission. They say that her own mother was never told about her cancer. The patient has asked the nurses several times why she is turning yellow and what the tests showed, and she seems worried and confused. Relevant details are shown.',
 labs:[['Diagnosis','Pancreatic adenocarcinoma, liver metastases'],['Bilirubin, total','8.2 mg/dL (0.1-1.2)'],['CA 19-9','2,840 U/mL (less than 37)'],['Decision-making capacity','Intact'],['Patient previous preference','Not stated'],['Family request','Withhold diagnosis'],['Advance directive','None'],['Health care proxy','Not designated'],['Treatment decisions pending','Biliary stent, chemotherapy'],['Orientation','Alert and oriented x3']],
 ask:'Which of the following is the most appropriate next step?',
 c:[
  ['Agree to the request and tell the patient she has a liver inflammation', 'Deceiving a capable patient violates autonomy and informed consent.'],
  ['Have the son sign consent for treatment', 'The patient has capacity and must consent herself or delegate.'],
  ['Acknowledge the concerns of the family, then ask the patient privately how much she wants to know about her condition and who she wants involved in decisions', 'Correct. Patients with capacity have the right to information about their diagnosis, but they also have the right to decline it or to delegate. Rather than simply agreeing with or overruling the family, the physician should ask the patient how she prefers to receive information and make decisions (for example, "Some people want all the details; others prefer that family handle them. What would you prefer?"). If she wants to know, disclose with sensitivity; if she prefers to delegate, respect and document that choice.'],
  ['Tell the patient the full diagnosis immediately without asking her preferences', 'Her own preference about information should be explored first.'],
  ['Ask the ethics committee to decide before speaking to the patient', 'Ethics consultation is not the first step.'],
  ['Tell the family that withholding information is illegal and refuse to discuss it further', 'Respectful engagement with the family is more helpful.'],
  ['Discharge the patient and let the family discuss it at home', 'She needs care and decisions about treatment.']
 ], a:2,
 k:'Family asks to withhold diagnosis: acknowledge their concern, then ask the capable patient how much she wants to know and who should be involved; disclose if she wishes, respect and document delegation if she prefers; do not deceive.'
},
{
 id:'et172', s:'Ethics & communication', d:'Ethics',
 q:'A 66-year-old man has been receiving palliative chemotherapy for metastatic lung cancer for 4 months. At diagnosis, he told the oncologist that he wanted his wife to receive the details and make treatment decisions with the team, and this was documented. Since then his wife has asked the team to describe the treatment to him only as medicine to strengthen his lungs. Recent scans show progression despite treatment, and the oncologist plans to discuss stopping chemotherapy and enrolling in hospice. Today, while his wife is out of the room, the patient looks directly at the physician and asks, "Is it cancer, and is it getting worse? I want the truth." Temperature is 36.8 C, pulse 92/min, respirations 20/min, and blood pressure 118/74 mm Hg. He is alert and has capacity. The physician feels torn between the earlier arrangement and the direct question. His wife has been present for nearly every visit and has asked repeatedly that the word cancer not be used in front of him. She believes that knowing would make him lose hope. The nurses report that he has been asking questions about his treatment more often in recent weeks. Relevant details are shown.',
 labs:[['Diagnosis','Metastatic non-small cell lung cancer'],['Latest CT','Progression in liver and bone'],['Decision-making capacity','Intact'],['Earlier documented preference','Wife to receive details'],['Current request','Wants the truth now'],['Performance status','ECOG 2'],['Albumin','3.0 g/dL (3.5-5.0)'],['Calcium','10.6 mg/dL (8.5-10.2)'],['Pain score','5 of 10'],['Hospice discussion','Planned']],
 ask:'Which of the following is the most appropriate response?',
 c:[
  ['Ask for a psychiatric evaluation before answering', 'There is no reason to doubt his capacity.'],
  ['Wait until his wife returns and ask her permission to answer', 'The patient, not his wife, controls his information.'],
  ['Tell him that the illness is under control', 'This is false reassurance.'],
  ['Defer the conversation to the next clinic visit', 'Delaying an answer to a direct question is inappropriate.'],
  ['Continue to describe the treatment as lung-strengthening medicine', 'This is a lie and violates his autonomy.'],
  ['Tell him to ask his wife, since she handles his medical information', 'He has asked directly; deflecting maintains deception.'],
  ['Answer his questions honestly, because his current request as a capable patient overrides the earlier arrangement, and then offer to include his wife in further discussions', 'Correct. A capable patient may change his preferences about information at any time. When he directly asks for the truth, the physician must answer honestly and sensitively; continuing a family arrangement that conceals the diagnosis would be collusion and deception. Afterward, explore his concerns, discuss next steps (including stopping chemotherapy and hospice), and offer to involve his wife as he wishes.']
 ], a:6,
 k:'Collusion: a capable patient may change preferences anytime; when he asks directly, answer honestly and sensitively, then involve family as he wishes; continuing family-requested concealment is deception.'
},
{
 "id": "rn145",
 "s": "Renal",
 "d": "Physiology",
 "q": "A 64-year-old woman comes to the physician because of 3 weeks of progressive muscle weakness and cramping of the legs. She was found to have resistant hypertension 2 months ago and was started on a thiazide diuretic, with an increase in dose 3 weeks ago. She also takes a long-acting inhaled bronchodilator for asthma and reports using it more often since a recent upper respiratory illness. Her temperature is 36.8 C, pulse is 82/min, respirations are 15/min, and blood pressure is 152/92 mm Hg. Examination shows symmetric proximal weakness of the hip and shoulder girdles, diminished deep tendon reflexes and no sensory loss. There is no edema and the lungs are clear. Electrocardiography shows flattened T waves with prominent U waves and a prolonged QU interval. Her physician explains that most filtered potassium is reclaimed before the distal nephron, so that the amount appearing in the urine is set almost entirely by secretion from principal cells of the cortical collecting duct through apical channels, driven by the lumen-negative voltage that sodium reabsorption through the epithelial sodium channel creates, and amplified by aldosterone and by high distal flow. Both the diuretic and the bronchodilator are contributing through different mechanisms. Laboratory studies are shown.",
 "labs": [
  [
   "Potassium",
   "2.4 mEq/L (normal 3.5-5.0)"
  ],
  [
   "Sodium",
   "136 mEq/L (normal 135-145)"
  ],
  [
   "Bicarbonate",
   "32 mEq/L (normal 22-28)"
  ],
  [
   "Chloride",
   "94 mEq/L (normal 98-106)"
  ],
  [
   "Magnesium",
   "1.4 mg/dL (normal 1.7-2.4)"
  ],
  [
   "Creatinine",
   "1.0 mg/dL (normal 0.6-1.2)"
  ],
  [
   "Arterial pH",
   "7.49 (normal 7.35-7.45)"
  ],
  [
   "Urine potassium",
   "44 mEq/L"
  ],
  [
   "Urine sodium",
   "72 mEq/L"
  ],
  [
   "Plasma renin and aldosterone",
   "both elevated"
  ]
 ],
 "ask": "Which of the following best explains the renal potassium loss in this patient?",
 "c": [
  [
   "Impaired potassium reabsorption in the proximal tubule",
   "Proximal reabsorption of potassium follows sodium and water and is not the regulated step; urinary potassium is set in the collecting duct."
  ],
  [
   "Reduced activity of the sodium-potassium-2-chloride cotransporter in the thick ascending limb",
   "Thiazides do not act at this site, and a defect there would also waste calcium rather than retain it."
  ],
  [
   "Shift of potassium out of cells because of metabolic alkalosis",
   "Alkalosis shifts potassium into cells rather than out, and the urine potassium is inappropriately high for the hypokalemia."
  ],
  [
   "Increased sodium delivery to the cortical collecting duct raises the lumen-negative voltage across principal cells and drives potassium secretion through apical channels",
   "Thiazides block the sodium-chloride cotransporter in the distal convoluted tubule, so more sodium and more flow reach the cortical collecting duct. Sodium entry through the epithelial sodium channel makes the lumen more electronegative, which favors potassium exit through apical potassium channels, and the accompanying volume contraction raises aldosterone, which increases both the channel number and the driving force."
  ],
  [
   "Loss of potassium in the stool from altered colonic secretion",
   "A urine potassium of 44 mEq/L during hypokalemia indicates renal rather than gastrointestinal loss."
  ],
  [
   "Decreased aldosterone action on the collecting duct",
   "Aldosterone is elevated and its action promotes rather than limits potassium secretion."
  ],
  [
   "Direct inhibition of apical potassium channels by the diuretic",
   "Thiazides do not block these channels; they act on the upstream sodium-chloride cotransporter."
  ]
 ],
 "a": 3,
 "k": "Urinary potassium excretion is determined by secretion from cortical collecting duct principal cells: sodium entry through the epithelial sodium channel creates a lumen-negative voltage that drives potassium out through apical channels, and thiazide-induced distal sodium delivery, high flow and secondary hyperaldosteronism all increase it. Beta-2 agonists add an intracellular shift, and hypomagnesemia makes the hypokalemia refractory."
}
);

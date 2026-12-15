// Question bank, batch 17. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'cv210', s:'Cardiovascular', d:'Physiology',
 q:'A 76-year-old man is evaluated for exertional chest pressure and lightheadedness for 6 months. Last week he nearly fainted while climbing stairs. He has hypertension and hyperlipidemia. Temperature is 36.8 C, pulse 68/min, and blood pressure 118/86 mm Hg. The carotid upstroke is weak and delayed. There is a harsh crescendo-decrescendo systolic murmur at the right upper sternal border radiating to both carotids, with a soft single second heart sound and a fourth heart sound. Echocardiography shows a heavily calcified trileaflet aortic valve with markedly reduced opening, concentric left ventricular hypertrophy, and normal ejection fraction. Cardiac catheterization is performed before valve replacement, and simultaneous left ventricular and aortic pressures are recorded along with left ventricular volumes to construct a pressure-volume loop. The cardiologist compares his loop with that of a healthy person of the same age and asks the students to describe how the loop has changed and why the ventricle has thickened. The resulting loops are summarized in the figure.',
 ex:[{t:'line',title:'Left ventricular pressure-volume loops',x:{label:'LV volume (mL)',min:40,max:160,step:20},y:{label:'LV pressure (mm Hg)',min:0,max:220,step:40},series:[{name:'Healthy',pts:[[50,8],[120,10],[124,80],[118,120],[90,125],[55,100],[50,8]]},{name:'Patient',dash:true,pts:[[55,16],[118,22],[122,190],[110,205],[80,200],[58,180],[55,16]]}]}],
 labs:[['Aortic valve area','0.7 cm2 (3-4)'],['Mean transvalvular gradient','52 mm Hg (less than 5)'],['Peak LV systolic pressure','205 mm Hg'],['Aortic systolic pressure','120 mm Hg'],['LV end-diastolic pressure','22 mm Hg (4-12)'],['Ejection fraction','62%'],['LV wall thickness','15 mm (6-11)'],['BNP','310 pg/mL (less than 100)'],['Hemoglobin','13.8 g/dL (13.5-17.5)'],['Creatinine','1.1 mg/dL (0.7-1.3)']],
 ask:'Which change in the pressure-volume loop best reflects his valve disease?',
 c:[
  ['Large increase in end-diastolic volume and stroke volume with normal pressures', 'This is the volume overload of aortic regurgitation.'],
  ['Shift of the loop to the right with a low ejection fraction from systolic failure', 'His ejection fraction is preserved.'],
  ['Reduced peak pressure and smaller loop from decreased afterload', 'Afterload is increased in aortic stenosis.'],
  ['Increased end-diastolic volume with flattened diastolic filling curve from a compliant ventricle', 'Concentric hypertrophy makes the ventricle stiffer, not more compliant.'],
  ['Loss of the isovolumetric relaxation phase as blood leaks back into the atrium', 'This describes mitral regurgitation.'],
  ['Much higher peak systolic pressure with a similar stroke volume, and a steeper end-diastolic pressure-volume relation from the stiff hypertrophied ventricle', 'Correct. Aortic stenosis is a pressure overload: the ventricle must generate a much higher systolic pressure to eject across the narrowed valve (tall loop, increased afterload), with stroke volume preserved until late. Concentric hypertrophy (sarcomeres added in parallel, by Laplace law to normalize wall stress) reduces compliance, so diastolic pressures rise for the same volume (diastolic dysfunction, S4). Late, ejection fraction falls and the loop shifts right.'],
  ['Loss of the isovolumetric contraction phase with a very wide loop', 'This describes aortic regurgitation or mitral regurgitation, with volume overload.']
 ], a:5,
 k:'Aortic stenosis PV loop: tall loop (high LV systolic pressure, increased afterload), preserved stroke volume early, steep diastolic curve from concentric hypertrophy (S4); late EF falls. Volume overload (AR, MR) widens loops.'
},
{
 id:'cv211', s:'Cardiovascular', d:'Pathology',
 q:'A 24-year-old man who plays competitive soccer collapses during a match and is resuscitated with an automated external defibrillator, which delivered a shock for ventricular tachycardia. For several months he had palpitations during exercise and one episode of near-fainting. His uncle died suddenly at age 35 while jogging. Temperature is 36.8 C, pulse 84/min, and blood pressure 122/74 mm Hg. Cardiac examination is normal. ECG at rest shows T-wave inversions in leads V1 through V3 and a small notch at the end of the QRS complex in V1. Signal-averaged ECG shows late potentials. Holter monitoring shows frequent premature ventricular complexes with a left bundle branch block morphology. Echocardiogram shows a dilated right ventricle with regional wall motion abnormalities. Cardiac MRI shows fatty infiltration and late enhancement of the right ventricular free wall. Genetic testing identifies a pathogenic variant in a gene encoding a cell junction protein. The cardiologist explains the pathology and plans an implantable defibrillator and exercise restriction. He takes no medications or supplements and denies use of stimulants or performance-enhancing drugs. His paternal uncle died suddenly at age 35 while jogging, and no cause was found at autopsy. He has never fainted before today. Laboratory studies are shown.',
 labs:[['ECG','T inversion V1-V3, epsilon wave'],['Holter','PVCs with LBBB morphology, nonsustained VT'],['RV end-diastolic volume','Markedly increased'],['LV ejection fraction','58%'],['Cardiac MRI','RV fat and fibrosis'],['Troponin I','0.08 ng/mL (less than 0.04)'],['Potassium','4.1 mEq/L (3.5-5.0)'],['Magnesium','2.0 mg/dL (1.7-2.2)'],['Urine drug screen','Negative'],['Genetic test','PKP2 (plakophilin-2) variant']],
 ask:'Which pathologic process best explains his condition?',
 c:[
  ['Viral myocarditis with lymphocytic infiltrates', 'MRI shows fibrofatty replacement, and there is a family history.'],
  ['Defective desmosomes cause myocyte detachment and death with fibrofatty replacement of the right ventricular myocardium', 'Correct. Arrhythmogenic right ventricular cardiomyopathy (usually autosomal dominant mutations in desmosomal proteins: plakophilin-2, desmoplakin, desmoglein-2) weakens cell adhesion, especially under mechanical stress of exercise, leading to myocyte loss and fibrofatty replacement, mostly of the RV. Scar creates reentrant ventricular tachycardia (LBBB morphology), epsilon waves, and T-wave inversions in V1-V3. It is a cause of sudden death in young athletes; treat with ICD and exercise restriction.'],
  ['Mutation of a cardiac sodium channel causing coved ST elevation', 'This describes Brugada syndrome, without structural disease.'],
  ['Amyloid deposition in the ventricular walls', 'Amyloidosis causes restrictive cardiomyopathy in older adults.'],
  ['Asymmetric septal hypertrophy with myocyte disarray from sarcomere mutations', 'This describes hypertrophic cardiomyopathy.'],
  ['Anomalous coronary artery compressed between the great vessels', 'Coronary anomalies cause ischemia but not RV fibrofatty change.'],
  ['Potassium channel mutation prolonging the QT interval', 'This describes congenital long QT syndrome.']
 ], a:1,
 k:'ARVC: desmosomal mutations (PKP2, DSP, DSG2), autosomal dominant; fibrofatty replacement of RV; epsilon wave, T inversions V1-V3, VT with LBBB morphology; sudden death in athletes; ICD, exercise restriction.'
},
{
 id:'cv212', s:'Cardiovascular', d:'Pharmacology',
 q:'A 67-year-old man with heart failure with reduced ejection fraction from a prior anterior myocardial infarction is seen for follow-up. He has dyspnea when walking one block. He takes sacubitril-valsartan, carvedilol, dapagliflozin, and furosemide. His ejection fraction is 28%. Temperature is 36.7 C, pulse 64/min, and blood pressure 112/70 mm Hg. There is mild ankle edema and no crackles. The cardiologist adds a drug that blocks a hormone receptor in the kidney and heart, explaining that, in addition to its diuretic effect, it reduces cardiac fibrosis and remodeling and lowers mortality. He asks the patient to return in 1 week for laboratory testing and warns him about a specific dangerous laboratory abnormality, particularly when combined with his other medications and with kidney impairment. The cardiologist chooses a version of the drug that is more selective, explaining to the students that the older drug in this class can cause breast enlargement and impotence in men. Laboratory studies before starting the drug are shown.',
 labs:[['Ejection fraction','28% (55-70)'],['NT-proBNP','1,840 pg/mL (less than 125)'],['Sodium','137 mEq/L (136-145)'],['Potassium','4.6 mEq/L (3.5-5.0)'],['Creatinine','1.3 mg/dL (0.7-1.3)'],['eGFR','56 mL/min/1.73 m2 (more than 60)'],['Magnesium','2.0 mg/dL (1.7-2.2)'],['Hemoglobin','13.2 g/dL (13.5-17.5)'],['NYHA class','III'],['Heart rate','64/min']],
 ask:'Which drug was most likely added, and what laboratory abnormality must be monitored?',
 c:[
  ['Hydralazine with nitrate; lupus-like syndrome', 'This combination is a vasodilator therapy.'],
  ['Spironolactone; hypokalemia', 'Spironolactone causes hyperkalemia and gynecomastia.'],
  ['Digoxin; hypokalemia-related toxicity', 'Digoxin inhibits Na/K-ATPase and does not lower mortality.'],
  ['Hydrochlorothiazide; hyponatremia', 'Thiazides do not improve survival in HFrEF.'],
  ['Tolvaptan, a vasopressin antagonist; hypernatremia', 'Tolvaptan treats hyponatremia.'],
  ['Ivabradine; bradycardia', 'Ivabradine blocks the funny current in the SA node, not a hormone receptor.'],
  ['Eplerenone, a selective mineralocorticoid receptor antagonist; hyperkalemia', 'Correct. Mineralocorticoid receptor antagonists (spironolactone, eplerenone) block aldosterone in the collecting duct and in myocardium and vessels, reducing fibrosis, remodeling, and mortality in HFrEF (NYHA II-IV, EF 35% or less). They are potassium sparing, so hyperkalemia is the main risk, especially with ACE inhibitors, ARBs, ARNI, or reduced eGFR; check potassium and creatinine within a week. Spironolactone also blocks androgen receptors (gynecomastia); eplerenone is more selective.']
 ], a:6,
 k:'MRAs (spironolactone, eplerenone) in HFrEF: block aldosterone, reduce fibrosis and mortality; hyperkalemia risk (check K and creatinine), especially with ACEI/ARB/ARNI or CKD; spironolactone causes gynecomastia, eplerenone selective.'
},
{
 id:'cv213', s:'Cardiovascular', d:'Microbiology',
 q:'A 52-year-old man with known mitral valve prolapse and regurgitation is evaluated for 6 weeks of low-grade fevers, night sweats, fatigue, and a 4-kg weight loss. Two months ago he had a dental extraction. Over the past week he has noticed dark urine and swelling around his ankles. Temperature is 38.1 C, pulse 96/min, and blood pressure 148/92 mm Hg. There is a holosystolic murmur at the apex radiating to the axilla, louder than recorded previously. Painless red macules are present on the palms, tender nodules on two fingertips, and splinter hemorrhages under several nails. The spleen tip is palpable. Three sets of blood cultures grow alpha-hemolytic, optochin-resistant gram-positive cocci in chains. Echocardiogram shows a 9-mm vegetation on the anterior mitral leaflet. Urinalysis shows red cell casts and protein. The infectious disease physician explains to the students that the kidney findings are not caused by bacteria lodging in the kidney and that they usually improve with antibiotic treatment. Laboratory studies are shown.',
 labs:[['Blood cultures','Viridans group streptococci, 3 of 3'],['Penicillin MIC','0.06 ug/mL (susceptible)'],['ESR','78 mm/h (0-15)'],['Rheumatoid factor','Positive'],['C3','52 mg/dL (90-180)'],['C4','8 mg/dL (10-40)'],['Creatinine','1.9 mg/dL (0.7-1.3)'],['Urinalysis','Red cell casts, protein 2+'],['Hemoglobin','10.4 g/dL (13.5-17.5)'],['Echocardiogram','9-mm mitral vegetation']],
 ask:'Which mechanism best explains his kidney disease?',
 c:[
  ['Septic emboli forming kidney abscesses', 'This is more typical of Staphylococcus aureus acute endocarditis.'],
  ['Anti-glomerular basement membrane antibodies', 'Complement would be normal, and linear staining would be seen.'],
  ['Direct nephrotoxicity of penicillin', 'He has not yet been treated.'],
  ['Deposition of circulating immune complexes in glomeruli, activating complement and causing glomerulonephritis', 'Correct. Subacute endocarditis by viridans streptococci on a damaged valve causes prolonged bacteremia and antigenemia; immune complexes deposit in glomeruli (low C3/C4, often positive rheumatoid factor), causing proliferative glomerulonephritis with red cell casts, and in skin (Osler nodes). Janeway lesions and splinter hemorrhages are embolic or vasculitic. Antibiotics (penicillin G or ceftriaxone) usually resolve the nephritis.'],
  ['IgA deposition after mucosal infection', 'IgA nephropathy has normal complement.'],
  ['Renal artery embolism causing cortical infarction', 'Infarction causes flank pain and hematuria without red cell casts.'],
  ['Prerenal azotemia from heart failure', 'Red cell casts indicate glomerulonephritis.']
 ], a:3,
 k:'Subacute (viridans) endocarditis on damaged valve: prolonged antigenemia causes immune complex GN (low C3/C4, RF positive, red cell casts) and Osler nodes; resolves with antibiotics; septic emboli more with S. aureus.'
},
{
 id:'cv214', s:'Cardiovascular', d:'Genetics',
 q:'A 9-year-old girl is evaluated for yellow bumps on her elbows, knees, and the webs between her fingers that have grown over 2 years. She has had no chest pain or shortness of breath, but she becomes tired with running. Both of her parents have high cholesterol and take statins; her father had a myocardial infarction at age 41. The parents are second cousins. Temperature is 36.8 C, pulse 88/min, and blood pressure 104/66 mm Hg. There are yellow-orange plaques in the finger webs, raised yellow nodules over the elbows and knees, and thickened Achilles tendons. A soft systolic ejection murmur is heard at the right upper sternal border. Echocardiography shows thickening of the aortic root and mild supravalvular narrowing. Genetic testing shows that she has inherited a nonfunctional allele of the same gene from each parent. High-dose atorvastatin and ezetimibe are started, but 3 months later her LDL cholesterol has fallen only slightly. The lipid specialist explains to the students why statins work poorly in her and plans weekly removal of LDL by an extracorporeal procedure. Laboratory studies are shown.',
 labs:[['LDL cholesterol','742 mg/dL (less than 110 in children)'],['LDL after 3 months of treatment','640 mg/dL'],['Total cholesterol','812 mg/dL (less than 170)'],['Triglycerides','98 mg/dL (less than 90)'],['HDL cholesterol','36 mg/dL (more than 45)'],['LDLR genotype','Biallelic null variants'],['Mother LDL','236 mg/dL'],['Father LDL','248 mg/dL'],['TSH','2.0 uU/mL (0.5-4.5)'],['Urine protein','Negative']],
 ask:'Why do statins produce only a small reduction in LDL in this patient?',
 c:[
  ['She produces too much ApoB-48 from the intestine', 'ApoB-48 is on chylomicrons; triglycerides are normal.'],
  ['Ezetimibe blocks the effect of statins', 'Ezetimibe adds to statin effect by blocking intestinal absorption.'],
  ['Her PCSK9 is absent, preventing statin action', 'PCSK9 loss would lower LDL.'],
  ['Her HMG-CoA reductase is resistant to statins', 'Statin target is normal.'],
  ['Statins lower plasma LDL mainly by upregulating hepatic LDL receptors, which she cannot make', 'Correct. Familial hypercholesterolemia is caused mostly by LDLR mutations (also APOB, PCSK9 gain of function). Heterozygotes (about 1 in 250) have LDL around 200 to 400 and early coronary disease; homozygotes have LDL over 500, xanthomas in childhood, aortic stenosis, and coronary events in youth. Statins inhibit HMG-CoA reductase, lowering hepatocyte cholesterol, activating SREBP2 and increasing LDL receptors; with null alleles, there are no receptors to upregulate. Options: LDL apheresis, lomitapide (MTP inhibitor), evinacumab (ANGPTL3 antibody), liver transplant.'],
  ['She lacks lipoprotein lipase', 'Lipoprotein lipase deficiency raises triglycerides and chylomicrons.'],
  ['Statins are not absorbed in children', 'Statins are absorbed and are used in children with FH.']
 ], a:4,
 k:'Homozygous FH (biallelic LDLR null): LDL over 500, childhood xanthomas, aortic root disease, early MI; statins work by upregulating LDL receptors so are weak; LDL apheresis, lomitapide, evinacumab.'
},
{
 id:'cv215', s:'Cardiovascular', d:'Biochemistry',
 q:'A 7-year-old boy is brought to the emergency department with severe epigastric pain radiating to the back and vomiting for 1 day. He has had two similar but milder episodes in the past year. His parents are first cousins. Temperature is 37.6 C, pulse 118/min, and blood pressure 102/64 mm Hg. Small yellow papules with red bases are scattered over his buttocks and the backs of his arms. Fundoscopy shows creamy white retinal vessels. The liver and spleen are enlarged. When his blood is drawn, the plasma looks milky, and after standing overnight in the refrigerator, a creamy layer floats on top of clear plasma. Lipase is elevated. Lipoprotein lipase activity measured after an injection of heparin is low, but it returns to normal when plasma from a healthy donor is added to the assay. Genetic testing confirms a defect in an apolipoprotein. The physician explains to the students the role of the missing protein and starts a very-low-fat diet. He has no history of abdominal trauma, and he takes no medications. His parents say he has had small yellow bumps on his elbows and knees for about a year, and they noticed that his blood sample looked milky at a prior visit. Laboratory studies are shown.',
 labs:[['Triglycerides','4,820 mg/dL (less than 90)'],['Total cholesterol','412 mg/dL (less than 170)'],['Lipase','1,480 U/L (10-140)'],['Plasma after refrigeration','Creamy top layer, clear below'],['Post-heparin lipoprotein lipase activity','Low'],['Lipase activity with donor plasma added','Normal'],['LPL gene','No variants'],['Glucose','96 mg/dL (70-100)'],['Sodium','131 mEq/L (136-145)'],['Hemoglobin','12.6 g/dL (11.5-15.5)']],
 ask:'Which apolipoprotein is most likely deficient?',
 c:[
  ['ApoC-II, the cofactor that activates lipoprotein lipase on capillary endothelium', 'Correct. ApoC-II (on chylomicrons and VLDL) activates lipoprotein lipase to hydrolyze triglycerides. Its deficiency, like LPL deficiency, causes familial chylomicronemia (type I): very high triglycerides, creamy supernatant, eruptive xanthomas, lipemia retinalis, hepatosplenomegaly, and recurrent pancreatitis. Adding normal plasma supplies ApoC-II and restores activity. Other apolipoproteins: ApoB-48 (chylomicron assembly), ApoB-100 (LDL receptor binding), ApoE (remnant uptake), ApoA-I (activates LCAT).'],
  ['ApoE, which mediates remnant uptake by the liver', 'ApoE2 homozygosity causes dysbetalipoproteinemia with remnants.'],
  ['ApoB-100, which binds the LDL receptor', 'ApoB-100 defects raise LDL, not chylomicrons.'],
  ['ApoC-III, an inhibitor of lipoprotein lipase', 'Loss of ApoC-III lowers triglycerides.'],
  ['ApoB-48, needed to secrete chylomicrons from enterocytes', 'Absent ApoB-48 causes abetalipoproteinemia with low lipids.'],
  ['ApoA-I, which activates LCAT', 'ApoA-I deficiency lowers HDL.'],
  ['Apo(a), which forms lipoprotein(a)', 'Lp(a) raises atherosclerotic risk, not chylomicrons.']
 ], a:0,
 k:'ApoC-II activates lipoprotein lipase; deficiency (or LPL deficiency) gives familial chylomicronemia: creamy layer, TG over 1,000, eruptive xanthomas, lipemia retinalis, pancreatitis; ApoB-48 chylomicron assembly, ApoB-100 LDLR binding, ApoE remnant uptake, ApoA-I LCAT.'
},
{
 id:'cv216', s:'Cardiovascular', d:'Anatomy',
 q:'A 2-week-old boy is evaluated for rapid breathing, sweating during feeds, and poor weight gain. He was born at term after an uncomplicated pregnancy. Temperature is 36.9 C, pulse 172/min, respirations 64/min, and oxygen saturation 88% on room air. He has bounding peripheral pulses with a wide pulse pressure, a loud single second heart sound, and a systolic ejection click followed by a systolic murmur along the left sternal border. The liver is enlarged. Chest radiograph shows cardiomegaly and increased pulmonary vascular markings. Echocardiography shows a single large arterial vessel arising from both ventricles over a ventricular septal defect, giving rise to the coronary arteries, the aorta, and the pulmonary arteries. He also had low calcium on his first day of life. The pediatric cardiologist explains to the students that the defect results from failure of migration of a particular population of cells into the outflow tract, where they normally form a spiraling wall. Laboratory studies are shown.',
 labs:[['Oxygen saturation','88% on room air'],['Calcium','6.9 mg/dL (8.5-10.5)'],['PTH','Low'],['Chromosomal microarray','22q11.2 deletion'],['CD3+ T cells','Low'],['Echocardiogram','Single arterial trunk over VSD'],['Truncal valve','Four leaflets, mild regurgitation'],['BNP','Elevated'],['Hemoglobin','15.8 g/dL (14-22)'],['Chest radiograph','Cardiomegaly, plethoric lungs']],
 ask:'Failure of which embryologic process caused this heart defect?',
 c:[
  ['Development of the sinus venosus', 'This forms the smooth part of the right atrium and coronary sinus.'],
  ['Closure of the ductus arteriosus', 'Ductal closure is a postnatal event.'],
  ['Neural crest cell migration into the truncal and bulbar ridges to form the spiral aorticopulmonary septum', 'Correct. Neural crest cells migrate into the outflow tract, forming truncal and bulbar ridges that fuse and spiral into the aorticopulmonary septum. Complete failure causes persistent truncus arteriosus; failure to spiral causes transposition of the great arteries; unequal division causes tetralogy of Fallot. Neural crest defects in 22q11.2 deletion also affect the thymus and parathyroids (hypocalcemia).'],
  ['Persistence of the right sixth aortic arch', 'The sixth arches form pulmonary arteries and the ductus.'],
  ['Failure of the muscular interventricular septum to grow', 'Muscular VSDs alone do not create a single arterial trunk.'],
  ['Growth of the septum primum and septum secundum', 'These form the atrial septum.'],
  ['Fusion of the endocardial cushions', 'Endocardial cushion defects cause atrioventricular septal defects, common in Down syndrome.']
 ], a:2,
 k:'Truncus arteriosus: failure of neural crest migration into truncal/bulbar ridges (no aorticopulmonary septum); failure to spiral gives TGA; unequal division gives tetralogy; associated with 22q11.2 deletion.'
},
{
 id:'cv217', s:'Cardiovascular', d:'Histology',
 q:'An 81-year-old woman with type 2 diabetes and chronic kidney disease is evaluated for leg pain. Plain radiographs of her lower legs, taken after a minor fall, show the tibial and dorsalis pedis arteries outlined by continuous, regular calcification resembling pipes or rail tracks. Her ankle pressure measurement gives a falsely high reading because the arteries cannot be compressed. She has no pain in her calves with walking, and her feet are warm with palpable pulses. Temperature is 36.7 C, pulse 74/min, and blood pressure 142/78 mm Hg. A toe-brachial index is normal. Months later, she dies of unrelated pneumonia, and autopsy is performed. Sections of the tibial artery show ring-like deposits of calcium within the tunica media, without lipid deposits, inflammation, or narrowing of the lumen; the intima is normal. The pathologist explains to the students how this process differs from the more common disease of the intima in large arteries. Laboratory studies before her death are shown.',
 labs:[['Ankle-brachial index','1.6 (0.9-1.3)'],['Toe-brachial index','0.82 (more than 0.7)'],['Hemoglobin A1c','7.8% (4.0-5.6)'],['Creatinine','2.4 mg/dL (0.6-1.1)'],['Phosphate','5.6 mg/dL (2.5-4.5)'],['Calcium','9.6 mg/dL (8.5-10.2)'],['PTH','188 pg/mL (10-65)'],['LDL cholesterol','92 mg/dL'],['Leg radiograph','Pipe-stem arterial calcification'],['Pulses','Palpable']],
 ask:'Which statement best describes this lesion?',
 c:[
  ['Fibromuscular dysplasia with medial hyperplasia', 'This causes a string-of-beads appearance in renal arteries.'],
  ['Cystic medial degeneration of elastic tissue', 'This affects the aorta in Marfan syndrome.'],
  ['Granulomatous inflammation of the arterial wall', 'This describes giant cell arteritis.'],
  ['Atherosclerosis: lipid-laden intimal plaques narrowing the lumen', 'Atherosclerosis involves the intima and narrows vessels.'],
  ['Hyaline arteriolosclerosis: pink hyaline thickening of arteriolar walls', 'This affects arterioles in hypertension and diabetes.'],
  ['Hyperplastic arteriolosclerosis: onion-skin thickening', 'This occurs in malignant hypertension.'],
  ['Medial calcific sclerosis: calcification of the internal elastic lamina and media of muscular arteries without luminal narrowing', 'Correct. Monckeberg medial calcific sclerosis affects muscular arteries (femoral, tibial, radial, uterine) in older adults, diabetes, and CKD (high phosphate, hyperparathyroidism). Calcium deposits in the media form rings (pipe-stem arteries) without obstructing the lumen, so it is usually clinically silent, but it makes arteries noncompressible, falsely raising the ankle-brachial index; toe pressures are used instead. Atherosclerosis involves the intima with lipid plaques that narrow the lumen.']
 ], a:6,
 k:'Monckeberg medial calcific sclerosis: medial calcification of muscular arteries (elderly, diabetes, CKD), pipe-stem on x-ray, no luminal narrowing; falsely high ABI; differs from intimal atherosclerosis.'
},
{
 id:'cv218', s:'Cardiovascular', d:'Physiology',
 q:'In a cardiovascular physiology laboratory, students record simultaneous pressures in the left atrium, left ventricle, and aorta of an anesthetized animal, along with an ECG and a phonocardiogram, while the heart beats at 75/min. They label the events of a single cardiac cycle on the recordings. The first heart sound occurs shortly after the QRS complex, when left ventricular pressure rises above left atrial pressure. For a brief period after this, ventricular pressure rises steeply while ventricular volume does not change. The aortic valve then opens and blood is ejected. Later, after the T wave, ventricular pressure falls below aortic pressure, producing a small notch in the aortic pressure tracing and the second heart sound. The ventricular pressure then falls steeply while ventricular volume again stays constant, until it falls below left atrial pressure. The instructor asks the students to identify the event that ends the second period of constant volume. The animal is ventilated at a constant rate, and its body temperature is kept at 37 C with a warming blanket. Recordings are made over several cycles and averaged, and the timing of each heart sound is marked against the pressure tracings. Results are summarized.',
 labs:[['Heart rate','75/min'],['Left atrial pressure, mean','8 mm Hg'],['LV end-diastolic pressure','10 mm Hg'],['LV peak systolic pressure','122 mm Hg'],['Aortic systolic pressure','120 mm Hg'],['Aortic diastolic pressure','80 mm Hg'],['S1 timing','Just after QRS'],['S2 timing','After T wave, with dicrotic notch'],['LV end-diastolic volume','120 mL'],['LV end-systolic volume','50 mL']],
 ask:'Which event ends the period of isovolumetric relaxation?',
 c:[
  ['Closure of the mitral valve', 'This begins isovolumetric contraction.'],
  ['Closure of the aortic valve', 'Aortic closure begins isovolumetric relaxation.'],
  ['Opening of the mitral valve when left ventricular pressure falls below left atrial pressure', 'Correct. Cardiac cycle: mitral valve closes (S1) at start of systole, then isovolumetric contraction until the aortic valve opens; ejection until the aortic valve closes (S2, dicrotic notch); isovolumetric relaxation until LV pressure falls below LA pressure and the mitral valve opens, starting rapid filling (S3 in volume overload), then diastasis and atrial contraction (S4 with stiff ventricle; a wave). An opening snap in mitral stenosis occurs at mitral opening.'],
  ['Peak of the T wave', 'The T wave represents ventricular repolarization.'],
  ['Atrial contraction', 'Atrial contraction occurs at the end of diastole.'],
  ['Closure of the pulmonary valve', 'Pulmonary valve closure contributes to S2 on the right side.'],
  ['Opening of the aortic valve', 'This ends isovolumetric contraction.']
 ], a:2,
 k:'Cardiac cycle: S1 mitral/tricuspid closure, isovolumetric contraction to aortic opening, ejection, S2 aortic/pulmonic closure (dicrotic notch), isovolumetric relaxation ends at mitral opening (opening snap in MS), rapid filling (S3), atrial kick (S4).'
},
{
 id:'cv219', s:'Cardiovascular', d:'Pathology',
 q:'A 49-year-old man is evaluated for 3 months of progressive shortness of breath, orthopnea, and leg swelling. He has drunk about a liter of vodka daily for more than 10 years. He has no chest pain and no history of hypertension or diabetes. Temperature is 36.8 C, pulse 108/min and irregularly irregular, and blood pressure 108/72 mm Hg. Jugular venous pressure is elevated. There are bibasilar crackles, a third heart sound, a holosystolic murmur at the apex, and pitting edema to the knees. The liver is enlarged, and there are spider angiomas. ECG shows atrial fibrillation. Echocardiogram shows dilation of all four chambers with globally reduced contraction and an ejection fraction of 22%; the walls are thin. Coronary angiography shows normal coronary arteries. Tests for thyroid disease, iron overload, and viral infection are negative. The cardiologist explains to the students the mechanism of the cardiomyopathy and the most important intervention that may restore heart function. Laboratory studies are shown.',
 labs:[['Ejection fraction','22% (55-70)'],['LV end-diastolic diameter','68 mm (less than 58)'],['Coronary angiography','Normal'],['BNP','1,640 pg/mL (less than 100)'],['MCV','106 fL (80-100)'],['GGT','310 U/L (8-61)'],['AST','112 U/L (10-40)'],['ALT','48 U/L (7-56)'],['Ferritin','220 ng/mL (24-336)'],['TSH','1.8 uU/mL (0.4-4.0)']],
 ask:'Which intervention is most likely to improve his ventricular function?',
 c:[
  ['Coronary artery bypass grafting', 'His coronary arteries are normal.'],
  ['Complete abstinence from alcohol, which can lead to partial or full recovery of ejection fraction', 'Correct. Alcoholic cardiomyopathy is a dilated cardiomyopathy caused by direct toxic effects of ethanol and acetaldehyde on myocytes (mitochondrial injury, oxidative stress, impaired contractile proteins and calcium handling), often with thiamine deficiency contributing (wet beriberi). It causes eccentric hypertrophy with systolic dysfunction and arrhythmias such as atrial fibrillation (holiday heart). Abstinence, plus standard HFrEF therapy, can reverse the dysfunction.'],
  ['Septal myectomy to relieve outflow obstruction', 'This treats hypertrophic obstructive cardiomyopathy.'],
  ['High-dose levothyroxine', 'Thyroid function is normal.'],
  ['Immunosuppression for myocarditis', 'There is no evidence of myocarditis.'],
  ['Pericardiectomy', 'This treats constrictive pericarditis, not a dilated ventricle.'],
  ['Phlebotomy to reduce iron stores', 'Ferritin is normal; hemochromatosis is excluded.']
 ], a:1,
 k:'Alcoholic cardiomyopathy: dilated cardiomyopathy (eccentric hypertrophy, low EF) from ethanol/acetaldehyde myocyte toxicity (and thiamine deficiency); atrial fibrillation; abstinence may reverse dysfunction.'
},
{
 id:'rs156', s:'Respiratory', d:'Microbiology',
 q:'A 6-week-old girl is brought to the emergency department after two episodes at home in which she stopped breathing and turned blue for several seconds after a coughing spell. She had a runny nose and mild cough for a week, followed by worsening bouts of rapid coughing that end in gagging and vomiting. She has not received any vaccines yet. Her 15-year-old brother has had a lingering cough for 3 weeks. Her mother received no vaccines during the pregnancy. Temperature is 37.1 C, pulse 164/min, respirations 48/min, and oxygen saturation 95% on room air between episodes. During a coughing spell in the department she becomes red, then cyanotic, and has a brief pause in breathing. The lungs are clear between episodes. Chest radiograph is normal. A nasopharyngeal swab is sent for PCR. The pediatrician explains to the students how the toxin causes the striking blood count and discusses a strategy that protects infants too young to be vaccinated. She is admitted for monitoring and treated with azithromycin. She was born at term after an uncomplicated pregnancy and has fed well until the past 2 days. Her mother did not receive the recommended vaccine during pregnancy, and an older brother has had a cough for 3 weeks. She has not yet received any routine immunizations. Laboratory studies are shown.',
 labs:[['Leukocytes','42,600/mm3 (5,000-19,500)'],['Lymphocytes','76%'],['Hemoglobin','11.2 g/dL (9-14)'],['Platelets','612,000/mm3 (150,000-400,000)'],['Glucose','52 mg/dL (60-100)'],['Nasopharyngeal PCR','Bordetella pertussis positive'],['Chest radiograph','Normal'],['Echocardiogram','Mild pulmonary hypertension'],['Sodium','137 mEq/L (136-145)'],['Brother, PCR','Positive']],
 ask:'Which strategy would most likely have prevented this infection in this infant?',
 c:[
  ['Giving the infant palivizumab monthly', 'Palivizumab prevents RSV.'],
  ['Vaccinating the mother with the live attenuated measles vaccine before delivery', 'Live vaccines are contraindicated in pregnancy and do not prevent pertussis.'],
  ['Giving the infant a single dose of BCG vaccine', 'BCG protects against tuberculosis.'],
  ['Vaccinating the mother with Tdap between 27 and 36 weeks of each pregnancy, so that antitoxin IgG crosses the placenta', 'Correct. Pertussis is most dangerous in infants under 3 months (apnea, extreme lymphocytosis, pulmonary hypertension, death). Pertussis toxin ADP-ribosylates Gi, raising cAMP and blocking lymphocyte homing (lymphocytosis), and causing hypoglycemia via insulin release. Maternal Tdap in every pregnancy provides transplacental IgG; cocooning (vaccinating contacts) and the infant DTaP series at 2, 4, 6 months add protection. Azithromycin is used for treatment and close-contact prophylaxis.'],
  ['Giving the infant DTaP at birth', 'DTaP starts at 2 months; neonatal immune responses are weak.'],
  ['Treating the mother with azithromycin during pregnancy', 'Prophylaxis is not routine without exposure.'],
  ['Breastfeeding alone', 'Breast milk does not provide reliable protection.']
 ], a:3,
 k:'Pertussis in young infants: apnea, cyanosis, marked lymphocytosis (toxin increases cAMP via Gi inhibition), hypoglycemia, pulmonary hypertension; prevent with maternal Tdap at 27-36 weeks each pregnancy plus cocooning; azithromycin.'
},
{
 id:'rs157', s:'Respiratory', d:'Anatomy',
 q:'A 52-year-old woman is evaluated for hoarseness and weakness of her voice that began immediately after a total thyroidectomy for multinodular goiter 3 weeks ago. She has no difficulty breathing at rest but becomes short of breath when talking for long periods. Temperature is 36.8 C, pulse 76/min, and blood pressure 124/78 mm Hg. The neck incision has healed. Laryngoscopy shows that the left vocal fold is fixed in a paramedian position, while the right moves normally. Sensation of the supraglottic larynx is normal, and the cricothyroid muscles contract normally when she produces high-pitched sounds. The surgeon explains to the students that the injured nerve supplies all intrinsic laryngeal muscles except one, and that both the nerve and most laryngeal cartilages develop from a specific pharyngeal arch. She plans voice therapy. The students are asked which arch gives rise to the nerve and the cartilages it serves. Laboratory studies are shown.',
 labs:[['Laryngoscopy','Left vocal fold fixed, paramedian'],['Supraglottic sensation','Normal'],['Cricothyroid function','Normal'],['Calcium','8.7 mg/dL (8.5-10.2)'],['PTH','38 pg/mL (10-65)'],['TSH on levothyroxine','1.8 uU/mL (0.4-4.0)'],['Pathology','Benign multinodular goiter'],['Swallowing study','Mild penetration with thin liquids'],['Laryngeal EMG','Left thyroarytenoid denervation'],['Peak expiratory flow','Normal']],
 ask:'The injured nerve and most of the laryngeal cartilages it serves derive from which pharyngeal arch?',
 c:[
  ['Sixth arch: recurrent laryngeal nerve and the cricoid, arytenoid, corniculate, and cuneiform cartilages', 'Correct. The recurrent laryngeal nerve (branch of the vagus) is the nerve of the sixth arch and supplies all intrinsic laryngeal muscles except the cricothyroid; it is at risk in thyroidectomy (passing near the inferior thyroid artery), causing hoarseness. The sixth arch forms the arytenoid, cricoid, corniculate, and cuneiform cartilages. The fourth arch (superior laryngeal nerve) forms the thyroid cartilage and cricothyroid muscle, which tenses the cords for high pitch.'],
  ['First arch: mandibular nerve and Meckel cartilage', 'This arch forms muscles of mastication.'],
  ['Third pharyngeal pouch: thymus and inferior parathyroids', 'These are endodermal pouch derivatives.'],
  ['Fourth arch: superior laryngeal nerve and the thyroid cartilage', 'Superior laryngeal function (cricothyroid, supraglottic sensation) is normal.'],
  ['Third arch: glossopharyngeal nerve and the greater horn of the hyoid', 'CN IX supplies stylopharyngeus.'],
  ['Second arch: facial nerve and the stapes and styloid process', 'This arch forms muscles of facial expression.'],
  ['Second pharyngeal pouch: palatine tonsil', 'Pouches are endodermal and do not form cartilage.']
 ], a:0,
 k:'Sixth arch: recurrent laryngeal nerve (all intrinsic laryngeal muscles except cricothyroid), arytenoid, cricoid, corniculate, cuneiform; fourth arch: superior laryngeal nerve, thyroid cartilage, cricothyroid; RLN injury in thyroidectomy causes hoarseness.'
},
{
 id:'rs158', s:'Respiratory', d:'Histology',
 q:'A 58-year-old man with a 45-pack-year smoking history is evaluated for a cough productive of clear sputum on most days for the past 4 winters and increasing dyspnea. He works as a welder. Temperature is 36.8 C, pulse 88/min, respirations 20/min, and oxygen saturation 92% on room air. There are scattered wheezes and coarse crackles that clear with coughing. Spirometry shows airflow obstruction with incomplete reversibility. He dies 2 years later after a car accident, and lung tissue is examined at autopsy for a teaching conference. The large bronchi show enlarged submucosal mucous glands. In the terminal bronchioles, which normally lack cartilage and glands, the lining shows many goblet cells and luminal mucus plugs, with fibrosis and inflammation of the walls. The pathologist points out that a specific nonciliated dome-shaped cell, which normally predominates in this location, has been largely replaced. The students are asked to identify the normal cell and its functions. Laboratory studies before his death are shown.',
 labs:[['FEV1','52% of predicted'],['FEV1/FVC','0.58 (more than 0.70)'],['Post-bronchodilator FEV1 change','6%'],['DLCO','78% of predicted'],['Arterial PO2','66 mm Hg (75-100)'],['Arterial PCO2','46 mm Hg (35-45)'],['Hemoglobin','16.8 g/dL (13.5-17.5)'],['Alpha-1 antitrypsin','Normal'],['Eosinophils','2%'],['Sputum culture','Normal flora']],
 ask:'Which normal cell of the terminal bronchiole has been replaced, and what are its functions?',
 c:[
  ['Type II pneumocyte, which secretes surfactant in alveoli', 'Type II cells are alveolar.'],
  ['Basal cell of the bronchus, which is a progenitor in large airways', 'Basal cells are in larger airways.'],
  ['Alveolar macrophage, which removes particles', 'Macrophages are not epithelial lining cells.'],
  ['Pulmonary neuroendocrine cell, which senses hypoxia', 'These are scattered and give rise to carcinoid and small cell tumors.'],
  ['Club cell, which secretes protective proteins and surfactant-like material, detoxifies inhaled toxins with cytochrome P450, and serves as a progenitor cell', 'Correct. Club (Clara) cells are nonciliated, dome-shaped cells in terminal and respiratory bronchioles. They secrete club cell secretory protein (anti-inflammatory) and a surfactant-like component, metabolize xenobiotics via P450 enzymes, and regenerate bronchiolar epithelium. In smokers with chronic bronchitis, goblet cell metaplasia replaces club cells in small airways, causing mucus plugging and obstruction, while submucosal glands enlarge (Reid index).'],
  ['Type I pneumocyte, which forms the gas exchange surface', 'Type I cells line alveoli, not bronchioles.'],
  ['Ciliated pseudostratified columnar cell with goblet cells', 'This lines larger airways.']
 ], a:4,
 k:'Club cells: nonciliated dome-shaped cells of terminal bronchioles; secrete CC16 and surfactant-like material, P450 detoxification, progenitors; replaced by goblet cell metaplasia in smokers (mucus plugging in chronic bronchitis).'
},
{
 id:'rs159', s:'Respiratory', d:'Physiology',
 q:'A 56-year-old man with obesity and hypertension is evaluated because his wife reports loud snoring and episodes in which he stops breathing during sleep. He wakes up with headaches and falls asleep during meetings. Temperature is 36.8 C, pulse 84/min, and blood pressure 148/94 mm Hg. BMI is 38 kg/m2. Neck circumference is 47 cm, and the oropharynx is crowded with a large tongue. Overnight polysomnography is performed. During normal sleep, the students learn, minute ventilation falls and arterial PCO2 rises slightly, the response to carbon dioxide is blunted, and the tone of the dilator muscles of the upper airway falls, especially during one stage. In this patient, recordings show repeated episodes during which airflow stops while chest and abdominal movements continue, each ending with a brief arousal and a surge in heart rate and blood pressure. These events are longest and most frequent during the stage associated with dreaming. The sleep specialist explains why this stage worsens airway collapse. He drinks two beers most evenings and takes no sleep medications. His collar size has increased over the past several years. Results are shown.',
 labs:[['Apnea-hypopnea index','42 events/h (less than 5)'],['Event type','Obstructive (effort present)'],['Longest event, REM','68 s'],['Longest event, N2','32 s'],['Oxygen saturation nadir','74%'],['Time with saturation below 90%','21%'],['Arousal index','38/h'],['Morning arterial PCO2','44 mm Hg (35-45)'],['Hemoglobin','16.2 g/dL (13.5-17.5)'],['Epworth Sleepiness Scale','16 (normal less than 10)']],
 ask:'Which feature of the dreaming stage of sleep best explains why his apneas are longest then?',
 c:[
  ['Loss of central respiratory drive with no breathing effort', 'This describes central apnea; his events show effort.'],
  ['Bronchoconstriction from increased vagal tone', 'Bronchoconstriction does not cause pharyngeal collapse.'],
  ['Slow-wave delta activity increases upper airway muscle tone', 'N3 sleep tends to stabilize breathing.'],
  ['Increased diaphragm activity during REM pulls the airway closed', 'Diaphragm activity is maintained but is not the cause.'],
  ['Increased chemosensitivity to CO2 causes periodic breathing', 'Chemosensitivity falls in REM.'],
  ['Generalized skeletal muscle atonia reduces upper airway dilator and accessory muscle tone, while ventilatory responses to hypoxia and hypercapnia are at their weakest', 'Correct. During sleep, ventilatory drive and chemosensitivity fall and upper airway muscle tone decreases. In REM sleep, skeletal muscle atonia (except diaphragm and eye muscles) further relaxes the genioglossus and pharyngeal dilators and intercostals, and arousal responses are blunted, so obstructive apneas are longer with deeper desaturation. Obstructive sleep apnea causes sympathetic surges, hypertension, daytime sleepiness, and is treated with CPAP and weight loss.'],
  ['Increased metabolic rate with higher oxygen demand', 'Metabolic rate is lower during sleep.']
 ], a:5,
 k:'Sleep breathing: lower ventilation, slight PCO2 rise, blunted chemosensitivity, reduced upper airway tone; REM atonia worsens obstructive apnea (longer events, deeper desaturation); OSA: effort present, sympathetic surges, hypertension, CPAP.'
},
{
 id:'rs160', s:'Respiratory', d:'Pathology',
 q:'A 34-year-old Black woman is evaluated for a dry cough and mild exertional dyspnea for 4 months. She also has had red, painful eyes treated as conjunctivitis and a few raised red-brown plaques around her nose. She has never smoked and works as a teacher. Temperature is 37.1 C, pulse 82/min, and blood pressure 118/74 mm Hg. Lungs are clear. There are violaceous plaques on the nose and cheeks. Chest radiograph shows bilateral hilar lymphadenopathy and reticular opacities in the upper zones. CT shows nodules along the bronchovascular bundles and interlobular septa. Transbronchial biopsy shows tightly formed granulomas composed of epithelioid histiocytes and multinucleated giant cells, some containing star-shaped inclusions, without necrosis; stains for acid-fast bacilli and fungi are negative. Bronchoalveolar lavage is performed. The pulmonologist explains the immune basis of the disease to the students and the expected finding in the lavage fluid. Laboratory studies are shown.',
 labs:[['Calcium','10.9 mg/dL (8.5-10.2)'],['1,25-dihydroxyvitamin D','Elevated'],['PTH','10 pg/mL (10-65)'],['ACE level','Elevated'],['24-hour urine calcium','Elevated'],['FVC','74% of predicted'],['DLCO','68% of predicted'],['Tuberculin test','Negative (anergy)'],['Biopsy','Noncaseating granulomas with asteroid bodies'],['Fungal and AFB stains','Negative']],
 ask:'Which bronchoalveolar lavage finding is most consistent with this disease?',
 c:[
  ['Increased CD8+ T cells with a low CD4 to CD8 ratio', 'This pattern suggests hypersensitivity pneumonitis.'],
  ['Milky fluid with PAS-positive material', 'This suggests pulmonary alveolar proteinosis.'],
  ['Lymphocytosis with an increased CD4+ to CD8+ T-cell ratio', 'Correct. Sarcoidosis is a Th1-driven (CD4, IFN-gamma, TNF-alpha) granulomatous disease of unknown antigen, causing noncaseating granulomas with asteroid and Schaumann bodies along lymphatics. BAL shows lymphocytosis with CD4:CD8 above 3.5. Macrophage 1-alpha-hydroxylase raises calcitriol (hypercalcemia, hypercalciuria) and epithelioid cells make ACE. Peripheral anergy is common. Lupus pernio, uveitis, and erythema nodosum may occur; glucocorticoids treat symptomatic disease.'],
  ['Many neutrophils with bacteria', 'This suggests bacterial pneumonia.'],
  ['Many eosinophils', 'This suggests eosinophilic pneumonia.'],
  ['Hemosiderin-laden macrophages', 'This suggests alveolar hemorrhage.'],
  ['Ferruginous bodies in macrophages', 'These indicate asbestos exposure.']
 ], a:2,
 k:'Sarcoidosis: Th1 CD4 granulomas (noncaseating, asteroid bodies) along lymphatics; BAL lymphocytosis with high CD4:CD8; hypercalcemia from macrophage 1-alpha-hydroxylase; high ACE; anergy; lupus pernio, uveitis.'
},
{
 id:'rs161', s:'Respiratory', d:'Pharmacology',
 q:'A 19-year-old man with cystic fibrosis is seen for a routine visit. He has a daily cough producing thick, sticky green sputum that he struggles to clear, and two exacerbations in the past year requiring intravenous antibiotics. He uses airway clearance with a vest twice daily, takes pancreatic enzymes, and receives a CFTR modulator combination. Temperature is 36.8 C, pulse 88/min, respirations 18/min, and oxygen saturation 95% on room air. There are coarse crackles over both upper lobes and digital clubbing. Sputum culture grows Pseudomonas aeruginosa. The pulmonologist reviews his inhaled therapies. One inhaled drug cleaves the long strands of extracellular DNA released by dead neutrophils that make the sputum viscous. A second inhaled solution draws water into the airway surface liquid by osmosis. A third drug, which is also used as an antidote in a common overdose, breaks bonds between cysteine residues in mucin glycoproteins. The students are asked which of these was designed specifically for purulent CF sputum. He takes inhaled dornase alfa, hypertonic saline, pancreatic enzymes with meals, and fat-soluble vitamins. His last sputum culture grew mucoid Pseudomonas aeruginosa. He attends college and does chest physiotherapy twice daily with a vest device. Laboratory studies are shown.',
 labs:[['FEV1','64% of predicted'],['Sweat chloride','98 mmol/L (less than 30)'],['CFTR genotype','F508del homozygous'],['Sputum culture','Pseudomonas aeruginosa, mucoid'],['Sputum DNA content','Markedly elevated'],['Leukocytes','10,400/mm3 (4,500-11,000)'],['Fecal elastase','Low'],['Glucose','104 mg/dL (70-100)'],['Vitamin D, 25-hydroxy','28 ng/mL (30-100)'],['BMI','19 kg/m2']],
 ask:'Which inhaled drug specifically targets the material that makes infected CF sputum viscous?',
 c:[
  ['Dextromethorphan, which suppresses cough centrally', 'Cough suppression is harmful in CF.'],
  ['Guaifenesin, which increases airway secretion volume', 'Guaifenesin is an oral expectorant.'],
  ['Ivacaftor, which potentiates CFTR channel opening', 'This is a CFTR modulator, not a mucolytic.'],
  ['Dornase alfa, recombinant human DNase I that cleaves extracellular neutrophil DNA', 'Correct. Purulent CF sputum is thick because of DNA released from dead neutrophils. Dornase alfa hydrolyzes this DNA, reducing viscosity, improving FEV1, and decreasing exacerbations. Hypertonic saline osmotically rehydrates airway surface liquid. N-acetylcysteine breaks disulfide bonds in mucin (also the acetaminophen antidote, which replenishes glutathione) but can provoke bronchospasm. Guaifenesin is an oral expectorant of modest benefit.'],
  ['N-acetylcysteine, which breaks disulfide bonds in mucins', 'NAC acts on mucin disulfide bonds, not DNA, and has limited benefit in CF.'],
  ['Inhaled tobramycin, which kills Pseudomonas', 'This is an antibiotic.'],
  ['Hypertonic saline, which hydrates airway surface liquid', 'This acts by osmosis, not on DNA.']
 ], a:3,
 k:'Mucoactive drugs: dornase alfa cleaves neutrophil DNA in CF sputum; hypertonic saline hydrates airway liquid; N-acetylcysteine breaks mucin disulfide bonds (also acetaminophen antidote, may cause bronchospasm); guaifenesin expectorant.'
},
{
 id:'rs162', s:'Respiratory', d:'Microbiology',
 q:'A 28-year-old man is brought to the emergency department with fever, sore throat, and difficulty swallowing for 3 days, and now noisy breathing. He recently returned from a 3-month volunteer trip to a region with an ongoing outbreak of a vaccine-preventable disease. He was raised in a family that declined childhood vaccines. Temperature is 38.3 C, pulse 118/min, respirations 24/min, and blood pressure 118/70 mm Hg. There is marked swelling of the anterior neck. A gray, tightly adherent membrane covers the tonsils and posterior pharynx and bleeds when scraped. ECG shows first-degree AV block and ST-T changes. Throat swabs are sent for culture on a special medium, and a test for toxin production is requested. The infectious disease physician gives an equine antitoxin immediately, before culture results are available, along with erythromycin, explaining to the students why waiting would be dangerous. Laboratory studies are shown.',
 labs:[['Leukocytes','16,200/mm3 (4,500-11,000)'],['Platelets','118,000/mm3 (150,000-400,000)'],['Troponin I','0.38 ng/mL (less than 0.04)'],['ECG','First-degree AV block, ST-T changes'],['Creatinine','1.2 mg/dL (0.7-1.3)'],['Throat culture, tellurite agar','Pending'],['Elek test','Pending'],['Rapid strep antigen','Negative'],['Monospot','Negative'],['Vaccination record','None']],
 ask:'Why is antitoxin given before culture confirmation?',
 c:[
  ['Antitoxin prevents secondary bacterial pneumonia', 'This is not its purpose.'],
  ['Antitoxin is needed to prevent rheumatic fever', 'Rheumatic fever follows group A strep infection.'],
  ['Antitoxin kills the bacteria directly in the pharynx', 'Antitoxin neutralizes toxin; antibiotics kill bacteria.'],
  ['Antitoxin is more effective than antibiotics at eradicating carriage', 'Antibiotics eradicate carriage.'],
  ['Culture is not useful for confirming diphtheria', 'Culture on tellurite agar is useful.'],
  ['Antitoxin reverses toxin that has already ADP-ribosylated elongation factor 2', 'Once inside cells, the toxin effect cannot be reversed.'],
  ['Antitoxin can neutralize only circulating toxin that has not yet entered cells; toxin already bound and internalized continues to inhibit protein synthesis', 'Correct. Diphtheria toxin (encoded by a lysogenic beta-prophage) has a B subunit that binds HB-EGF receptors, and the A subunit ADP-ribosylates elongation factor 2, halting protein synthesis and killing cells (pseudomembrane, myocarditis, neuropathy). Antitoxin neutralizes only free toxin, so it must be given on clinical suspicion. Antibiotics (erythromycin or penicillin) stop toxin production and transmission. Vaccination with toxoid prevents disease.']
 ], a:6,
 k:'Diphtheria: toxin from beta-prophage; B binds HB-EGF, A ADP-ribosylates EF-2; pseudomembrane, bull neck, myocarditis, neuropathy; give equine antitoxin early (neutralizes only free toxin) plus erythromycin/penicillin; toxoid vaccine.'
},
{
 id:'rs163', s:'Respiratory', d:'Anatomy',
 q:'A woman gives birth at 25 weeks of gestation after preterm rupture of membranes and unstoppable labor. The 760-g boy is intubated in the delivery room because of severe respiratory distress and receives surfactant through the endotracheal tube. Temperature is 36.4 C, pulse 158/min, and oxygen saturation 86% on mechanical ventilation with 60% oxygen. Chest radiograph shows low lung volumes with a ground-glass pattern and air bronchograms. Over the following months, he requires prolonged ventilation and oxygen. At a teaching conference, the neonatologist explains that his lungs were born in a developmental stage in which terminal bronchioles had begun to form respiratory bronchioles and primitive alveolar sacs, capillaries were just approaching the airway epithelium, and type II cells were starting to make surfactant. She explains that the next stages, during which true alveoli multiply, normally continue after birth for years, and that ventilation and oxygen may disrupt them. The students are asked to identify the stage at birth. His mother received only one dose of antenatal corticosteroids before delivery because labor progressed quickly. Apgar scores were 3 and 6 at 1 and 5 minutes. His blood glucose is normal, and a blood culture is drawn. Laboratory studies are shown.',
 labs:[['Gestational age','25 weeks'],['Birth weight','760 g'],['Chest radiograph','Ground glass, air bronchograms'],['FiO2 requirement','60%'],['Arterial PCO2','58 mm Hg (35-45)'],['Arterial pH','7.24 (7.35-7.45)'],['Lecithin-sphingomyelin ratio, amniotic','1.1 (mature 2.0 or more)'],['Glucose','58 mg/dL (40-100)'],['Hemoglobin','14.2 g/dL (13-20)'],['Antenatal steroids','One dose, 6 hours before birth']],
 ask:'In which stage of lung development were his lungs at birth?',
 c:[
  ['Canalicular stage', 'Correct. Lung development: embryonic (weeks 4-7: lung buds, bronchi), pseudoglandular (5-17: conducting airways to terminal bronchioles; no gas exchange), canalicular (16-26: respiratory bronchioles, vascularization, type I and II cells, earliest viability), saccular (26 to birth: terminal sacs, more surfactant), and alveolar (36 weeks to about 8 years: alveoli multiply). Infants born in the canalicular stage have surfactant deficiency and risk bronchopulmonary dysplasia (arrested alveolarization).'],
  ['Alveolar stage', 'This begins near term and continues into childhood.'],
  ['Saccular stage', 'This begins around 26 weeks, slightly later than his birth.'],
  ['Postnatal remodeling stage', 'There is no stage by this name; alveolar multiplication continues after birth.'],
  ['Embryonic stage', 'This stage forms lung buds and main bronchi.'],
  ['Laryngotracheal groove stage', 'This occurs in week 4.'],
  ['Pseudoglandular stage', 'No respiratory bronchioles or gas exchange units exist in this stage, so survival is impossible.']
 ], a:0,
 k:'Lung development: embryonic (4-7 wk), pseudoglandular (5-17, conducting airways), canalicular (16-26, respiratory bronchioles, capillaries, type II cells; viability), saccular (26-birth), alveolar (36 wk to 8 y); preterm infants risk RDS and BPD.'
},
{
 id:'rs164', s:'Respiratory', d:'Histology',
 q:'A 44-year-old woman was admitted 5 days ago with severe acute pancreatitis caused by gallstones. On day 2 she developed rapidly worsening shortness of breath and hypoxemia requiring intubation. Temperature is 38.2 C, pulse 118/min, and blood pressure 98/60 mm Hg on a norepinephrine infusion. Chest radiograph shows bilateral diffuse opacities. Echocardiography shows normal left ventricular function, and pulmonary capillary wedge pressure is normal. Despite low tidal volume ventilation and prone positioning, she dies on day 6. At autopsy, the lungs are heavy, firm, and red. Microscopy shows alveolar walls lined by eosinophilic, glassy membranes, edema and fibrin in the alveolar spaces, and loss of the thin lining cells of the alveoli. In some areas, cuboidal cells are proliferating along the alveolar walls. The pathologist explains to the students what the membranes are made of and which cells are responsible for repairing the alveolar surface if a patient survives. She had no lung disease before this illness and does not smoke. She received large volumes of intravenous fluid during the first day of admission. Cardiac echocardiography shows normal left ventricular function, and there is no evidence of fluid overload. Laboratory studies before her death are shown.',
 labs:[['Arterial PO2 on FiO2 0.8','64 mm Hg'],['PaO2/FiO2 ratio','80 (severe, 100 or less)'],['PEEP','14 cm H2O'],['Pulmonary capillary wedge pressure','10 mm Hg (6-12)'],['Lipase','2,840 U/L (10-140)'],['Lactate','3.6 mmol/L (0.5-2.2)'],['Leukocytes','18,900/mm3 (4,500-11,000)'],['Creatinine','2.1 mg/dL (0.6-1.1)'],['Ejection fraction','60%'],['Autopsy','Diffuse alveolar damage, exudative and early proliferative']],
 ask:'Which cells proliferate to restore the alveolar epithelium in survivors?',
 c:[
  ['Alveolar macrophages, which convert into epithelial cells', 'Macrophages clear debris but do not become epithelium.'],
  ['Goblet cells, which migrate from bronchi', 'Goblet cells are not alveolar progenitors.'],
  ['Club cells of the alveoli', 'Club cells are bronchiolar, though they help repair small airways.'],
  ['Fibroblasts, which form new alveolar lining', 'Fibroblasts make scar, not epithelium.'],
  ['Type I pneumocytes, which divide to replace lost neighbors', 'Type I cells cannot divide.'],
  ['Type II pneumocytes, which divide and differentiate into type I pneumocytes', 'Correct. ARDS produces diffuse alveolar damage. In the exudative phase, injury to type I cells and endothelium (neutrophil proteases, cytokines) lets protein-rich fluid leak; hyaline membranes form from fibrin and plasma proteins mixed with necrotic epithelial debris. In the proliferative phase, type II pneumocytes, the alveolar progenitors, proliferate (cuboidal cells) and differentiate into type I cells; fibroblasts may cause fibrosis. Noncardiogenic: normal wedge pressure.'],
  ['Endothelial cells, which transform into pneumocytes', 'Endothelium repairs capillaries only.']
 ], a:5,
 k:'ARDS (diffuse alveolar damage): type I cell and endothelial injury, hyaline membranes (fibrin, plasma proteins, necrotic cells); repair by type II pneumocyte proliferation into type I cells; fibrosis possible; normal wedge pressure.'
},
{
 id:'rn152', s:'Renal', d:'Physiology',
 q:'A 32-year-old woman with Sjogren syndrome is evaluated for weakness and a kidney stone. She has had dry eyes and dry mouth for years. Temperature is 36.8 C, pulse 84/min, and blood pressure 112/70 mm Hg. Examination shows dry mucous membranes and mild proximal muscle weakness. Laboratory studies show a normal anion gap metabolic acidosis with low potassium. Her urine pH remains above 6.0 despite systemic acidosis. CT shows calcium phosphate deposits in both renal medullas. The nephrologist explains to the students that normally the kidney excretes the daily acid load in two forms: hydrogen ions buffered by filtered phosphate as titratable acid, and a second, larger and adaptable component generated from an amino acid in the proximal tubule and trapped in the collecting duct lumen. She calculates the urine anion gap and explains that the cells in the collecting duct that pump hydrogen ions into the lumen are not working in this patient, limiting excretion of this second component. She takes artificial tears and pilocarpine for dry mouth. She has no diarrhea or vomiting and takes no diuretics or laxatives. Her kidney stone passed spontaneously and was composed of calcium phosphate. A renal ultrasound shows small calcium deposits in both renal medullas. Laboratory studies are shown.',
 labs:[['Sodium','139 mEq/L (136-145)'],['Potassium','2.9 mEq/L (3.5-5.0)'],['Chloride','114 mEq/L (98-106)'],['Bicarbonate','15 mEq/L (22-28)'],['Serum anion gap','10 mEq/L (8-12)'],['Urine pH','6.4'],['Urine sodium','40 mEq/L'],['Urine potassium','38 mEq/L'],['Urine chloride','52 mEq/L'],['Urine anion gap','Positive (+26)']],
 ask:'Which mechanism best explains the positive urine anion gap?',
 c:[
  ['Excess unmeasured organic anions in the urine', 'Organic anions such as ketones raise the serum anion gap.'],
  ['Increased titratable acid excretion', 'Titratable acid does not affect the urine anion gap.'],
  ['Aldosterone deficiency causing low ammonium production', 'Type 4 RTA causes hyperkalemia.'],
  ['Increased chloride secretion by beta-intercalated cells', 'Beta-intercalated cells secrete bicarbonate.'],
  ['Failure of alpha-intercalated cells to secrete hydrogen ions, so less ammonia is trapped as ammonium (with chloride) in the urine', 'Correct. Acid is excreted as titratable acid (H+ with phosphate) and ammonium. Proximal tubule cells make NH3/NH4+ from glutamine (generating new bicarbonate); in the collecting duct, alpha-intercalated cells secrete H+ by H+-ATPase and H+/K+-ATPase, trapping NH3 as NH4+ (excreted with chloride). In distal (type 1) RTA (Sjogren, amphotericin, lithium), H+ secretion fails: urine pH over 5.5, low NH4+ (positive urine anion gap), hypokalemia, calcium phosphate stones, nephrocalcinosis. In diarrhea, NH4+ rises and the urine gap is negative.'],
  ['Failure of proximal bicarbonate reabsorption', 'Proximal (type 2) RTA allows urine pH below 5.5 once bicarbonate falls.'],
  ['Increased ammonium excretion, as occurs with diarrhea', 'Diarrhea causes a negative urine anion gap.']
 ], a:4,
 k:'Renal acid excretion: titratable acid (phosphate) and ammonium (glutamine in PCT; trapped as NH4+ by alpha-intercalated cell H+ secretion); distal RTA: urine pH over 5.5, positive urine anion gap, hypokalemia, stones; diarrhea gives negative urine AG.'
},
{
 id:'rn153', s:'Renal', d:'Pathology',
 q:'A 4-year-old boy is brought to the clinic with swelling around his eyes for 1 week, which is worst in the morning, and swelling of his legs and scrotum. He had a mild upper respiratory infection 2 weeks ago. His urine looks foamy. Temperature is 36.8 C, pulse 102/min, and blood pressure 98/60 mm Hg. There is periorbital edema, pitting edema of the legs, scrotal edema, and mild ascites. Urinalysis shows 4+ protein without red cells or casts. A 24-hour urine collection confirms heavy proteinuria. He is started on oral prednisone without a kidney biopsy, and his proteinuria resolves completely within 3 weeks. The pediatric nephrologist explains to the students that if a biopsy had been done, light microscopy would most likely have looked normal, and that electron microscopy would show a specific abnormality. She also explains why patients with this condition are prone to blood clots and infections. Laboratory studies are shown.',
 labs:[['Urine protein','4+'],['Urine protein to creatinine ratio','6.2 (less than 0.2)'],['Albumin','1.6 g/dL (3.5-5.0)'],['Total cholesterol','412 mg/dL (less than 170)'],['Creatinine','0.3 mg/dL (0.2-0.4)'],['C3','Normal'],['C4','Normal'],['Urine red cells','None'],['Antithrombin III','Low'],['IgG','Low']],
 ask:'Which electron microscopy finding would most likely be seen in his glomeruli?',
 c:[
  ['Mesangial IgA deposits', 'This describes IgA nephropathy, usually with hematuria.'],
  ['Diffuse effacement of podocyte foot processes without immune deposits', 'Correct. Minimal change disease, the most common cause of nephrotic syndrome in children (often after infections or vaccines), shows normal light microscopy, negative immunofluorescence, and foot process effacement on EM, with selective albuminuria; it responds to steroids. Nephrotic syndrome: proteinuria over 3.5 g/day (adults), hypoalbuminemia, edema, hyperlipidemia. Loss of antithrombin III and increased hepatic clotting factors cause hypercoagulability (renal vein thrombosis); loss of IgG and complement raises infection risk (pneumococcal peritonitis).'],
  ['Segmental sclerosis with hyalinosis on light microscopy', 'This describes FSGS, which is often steroid-resistant.'],
  ['Subepithelial humps', 'This describes poststreptococcal GN with nephritic features.'],
  ['Thin basement membrane with splitting', 'This describes Alport syndrome.'],
  ['Subendothelial deposits with tram-track basement membrane', 'This describes membranoproliferative GN.'],
  ['Subepithelial spike-and-dome deposits', 'This describes membranous nephropathy in adults.']
 ], a:1,
 k:'Nephrotic syndrome: heavy proteinuria, hypoalbuminemia, edema, hyperlipidemia; hypercoagulability (ATIII loss), infections (IgG loss). Minimal change in children: normal LM, foot process effacement on EM, steroid responsive.'
},
{
 id:'rn154', s:'Renal', d:'Pharmacology',
 q:'A 68-year-old man is hospitalized with Pseudomonas pneumonia after a stroke. He is treated with intravenous piperacillin-tazobactam plus a second antibiotic given once daily for 10 days. During this time he also undergoes a CT scan of the chest with intravenous contrast. He has type 2 diabetes and takes lisinopril, which is continued. Temperature is now 37.2 C, pulse 88/min, and blood pressure 128/74 mm Hg. He is euvolemic. On day 9 his creatinine has risen from 1.0 to 2.6 mg/dL, and urine output is preserved. Urinalysis shows muddy brown granular casts and renal tubular epithelial cells, and his magnesium and potassium have fallen. The physician explains to the students that the second antibiotic is taken up into proximal tubule cells by endocytosis after binding to a receptor on the brush border, accumulates in lysosomes, and causes tubular cell necrosis. He also notes that this drug can damage the inner ear. He has no prior kidney disease, and his creatinine at admission was 0.9 mg/dL. He has received no nonsteroidal anti-inflammatory drugs. He has been eating poorly and receives intravenous fluids. Urine output has fallen only slightly, and he has no rash, fever, or eosinophilia. Laboratory studies are shown.',
 labs:[['Creatinine, day 1','1.0 mg/dL (0.7-1.3)'],['Creatinine, day 9','2.6 mg/dL (0.7-1.3)'],['BUN to creatinine ratio','12'],['Fractional excretion of sodium','3.2% (less than 1% prerenal)'],['Urine sediment','Muddy brown granular casts, tubular cells'],['Potassium','3.2 mEq/L (3.5-5.0)'],['Magnesium','1.3 mg/dL (1.7-2.2)'],['Urine output','1.8 L/day'],['Trough drug level','Elevated'],['Audiogram','High-frequency hearing loss']],
 ask:'Which drug most likely caused his kidney injury?',
 c:[
  ['Lisinopril, causing efferent arteriole dilation', 'ACE inhibitors reduce GFR hemodynamically without casts.'],
  ['Tazobactam, causing papillary necrosis', 'Papillary necrosis is linked to NSAIDs and sickle cell disease.'],
  ['Piperacillin, causing acute interstitial nephritis', 'AIN causes white cell casts, eosinophiluria, rash, and fever.'],
  ['Vancomycin, causing crystal nephropathy', 'Vancomycin nephrotoxicity occurs but is not linked to megalin uptake or ototoxicity in this way.'],
  ['Amphotericin B, causing distal tubular injury', 'Amphotericin causes distal RTA and hypokalemia but is not used here.'],
  ['Acyclovir, causing crystal precipitation', 'Acyclovir crystals cause obstruction and are not used here.'],
  ['Gentamicin, an aminoglycoside taken up by megalin in the proximal tubule', 'Correct. Aminoglycosides (gentamicin, tobramycin, amikacin) bind megalin-cubilin on proximal tubule brush borders, accumulate in lysosomes, and cause acute tubular necrosis, typically nonoliguric, after 5 to 10 days, with magnesium and potassium wasting. Risk rises with duration, high troughs, volume depletion, older age, and other nephrotoxins (contrast, vancomycin, NSAIDs, ACE inhibitors). They are also ototoxic. Once-daily dosing and trough monitoring reduce risk.']
 ], a:6,
 k:'Aminoglycoside nephrotoxicity: megalin-mediated proximal tubule uptake, lysosomal accumulation, nonoliguric ATN after 5-10 days with Mg/K wasting; ototoxicity; risk with high trough, contrast, vancomycin, NSAIDs; once-daily dosing.'
},
{
 id:'rn155', s:'Renal', d:'Microbiology',
 q:'An 81-year-old man with an indwelling urinary catheter after prostate surgery develops fever, chills, and suprapubic pain on day 10 of a hospital stay. He has received ceftriaxone for 5 days for a skin infection. Temperature is 38.6 C, pulse 108/min, and blood pressure 112/68 mm Hg. There is suprapubic tenderness. Urinalysis shows pyuria and bacteria. Urine culture grows more than 100,000 colonies/mL of a gram-positive coccus in pairs and short chains that is catalase negative, grows in 6.5% sodium chloride, hydrolyzes esculin in the presence of bile, and does not lyse red cells. Susceptibility testing shows resistance to ceftriaxone and susceptibility to ampicillin and vancomycin. The catheter is replaced. The infectious disease physician explains to the students why the organism was selected out by his recent antibiotic and why it resists all cephalosporins. Laboratory studies are shown.',
 labs:[['Urine culture','Gram-positive cocci, more than 100,000/mL'],['Catalase','Negative'],['Growth in 6.5% NaCl','Positive'],['Bile esculin','Positive'],['Hemolysis','Gamma'],['Ceftriaxone','Resistant'],['Ampicillin','Susceptible'],['Vancomycin','Susceptible'],['Leukocytes','15,600/mm3 (4,500-11,000)'],['Creatinine','1.2 mg/dL (0.7-1.3)']],
 ask:'Which mechanism best explains the intrinsic resistance of this organism to cephalosporins?',
 c:[
  ['Methylation of the 23S ribosomal RNA', 'This causes macrolide resistance.'],
  ['Production of extended-spectrum beta-lactamase', 'ESBLs are produced by gram-negative rods.'],
  ['Penicillin-binding proteins with low affinity for cephalosporins', 'Correct. Enterococcus faecalis (group D, bile esculin positive, grows in 6.5% NaCl) is intrinsically resistant to cephalosporins because its PBPs (especially PBP5) bind them poorly, so cephalosporin use selects for enterococcal UTI, particularly with catheters and instrumentation. Ampicillin is the drug of choice for susceptible strains; vancomycin for resistant ones; VRE (vanA, D-Ala-D-Lac) may need linezolid or daptomycin.'],
  ['Mutation in DNA gyrase', 'This causes fluoroquinolone resistance.'],
  ['Lack of a cell wall', 'Enterococci have a cell wall.'],
  ['Efflux pumps removing cephalosporins', 'Efflux is not the main mechanism.'],
  ['Alteration of peptidoglycan precursors to D-Ala-D-Lac', 'This causes vancomycin resistance.']
 ], a:2,
 k:'Enterococcus: gram-positive cocci, catalase negative, bile esculin and 6.5% NaCl positive; intrinsic cephalosporin resistance (low-affinity PBPs); catheter UTI after cephalosporins; ampicillin first choice; VRE via vanA.'
},
{
 id:'rn156', s:'Renal', d:'Genetics',
 q:'A newborn boy is evaluated in the neonatal intensive care unit for respiratory distress. Prenatal ultrasound at 22 weeks showed very little amniotic fluid and two large, bright kidneys. His parents are healthy and unrelated, and their first child, a girl, is healthy. Temperature is 36.8 C, pulse 150/min, respirations 64/min, and blood pressure 92/58 mm Hg, which is high for his age. He has a flattened nose, low-set ears, and positional deformities of the feet. Both flanks contain large, smooth masses. Ultrasound shows symmetrically enlarged, uniformly echogenic kidneys with loss of corticomedullary differentiation and many tiny cysts; the liver is slightly echogenic. The nephrologist explains to the students that the disease affects a protein located on a sensory organelle on the surface of tubular cells, and that the cysts are elongated dilations of one tubular segment arranged in a radial pattern from medulla to cortex. The parents ask about the chance of recurrence. Apgar scores were 4 and 7 at 1 and 5 minutes. He has a flattened nose, a receding chin, low-set ears, and bowed legs from the low fluid volume. The bladder is small on ultrasound, and he has made only a few milliliters of urine since birth. Laboratory studies are shown.',
 labs:[['Creatinine, day 3','1.6 mg/dL (0.3-1.0)'],['Sodium','131 mEq/L (135-145)'],['Kidney length','7 cm each (normal about 4.5)'],['Gene','PKHD1, two pathogenic variants'],['Protein affected','Fibrocystin (on primary cilia)'],['Mother, ultrasound','Normal kidneys'],['Father, ultrasound','Normal kidneys'],['Liver ultrasound','Mildly echogenic'],['Chest radiograph','Small lungs'],['Urine output','Low']],
 ask:'Which statement best describes the kidney cysts and the recurrence risk for future children?',
 c:[
  ['Cysts from the proximal tubule caused by VHL; 50% risk', 'VHL causes cysts and carcinoma in adults.'],
  ['Large cysts from all nephron segments; 50% risk', 'This describes ADPKD, autosomal dominant with adult onset.'],
  ['Acquired cysts from long-term dialysis; no genetic risk', 'He has never been on dialysis.'],
  ['Fusiform dilation of collecting ducts radiating through the cortex; 25% risk in each future pregnancy', 'Correct. Autosomal recessive polycystic kidney disease (PKHD1, fibrocystin on primary cilia, a ciliopathy) causes dilated collecting ducts arranged radially, enlarging both kidneys symmetrically; it presents prenatally or in infancy with oligohydramnios (Potter sequence, pulmonary hypoplasia), hypertension, and kidney failure, and always involves congenital hepatic fibrosis (portal hypertension later). Two carrier parents have a 25% recurrence risk. ADPKD cysts arise from all segments and grow later.'],
  ['Cysts limited to the corticomedullary junction; 50% risk', 'This describes autosomal dominant tubulointerstitial kidney disease or nephronophthisis.'],
  ['Disorganized tissue with cartilage and cysts; minimal recurrence risk', 'This describes multicystic dysplastic kidney, usually unilateral.'],
  ['Dilated medullary collecting ducts with stones; minimal recurrence risk', 'This describes medullary sponge kidney in adults.']
 ], a:3,
 k:'ARPKD: PKHD1 fibrocystin (ciliopathy); radially dilated collecting ducts, huge echogenic kidneys, oligohydramnios/Potter, hypertension, congenital hepatic fibrosis; 25% recurrence; ADPKD cysts arise throughout nephron.'
},
{
 id:'rn157', s:'Renal', d:'Anatomy',
 q:'A 6-year-old girl is evaluated because she has always had damp underwear despite normal voiding patterns and being fully toilet trained at age 3. Her mother says she voids normally several times a day but is never completely dry between voids. She has had two urinary tract infections. Temperature is 36.8 C, pulse 92/min, and blood pressure 100/64 mm Hg. Examination of the genitalia shows a normal urethral meatus and a tiny opening just lateral to it in the vestibule, from which drops of clear urine appear continuously. Ultrasound shows a duplex right kidney with a dilated upper pole collecting system and a dilated ureter. MRI urography shows that the ureter draining the upper pole inserts outside the bladder, while the lower pole ureter enters the bladder normally but refluxes. The urologist explains to the students the embryologic error that causes a duplex system and the rule that determines where each ureter inserts. Laboratory studies are shown.',
 labs:[['Ultrasound','Right duplex kidney, upper pole hydronephrosis'],['Upper pole ureter','Ectopic, opens in vestibule'],['Lower pole ureter','Orthotopic, reflux grade II'],['Voiding cystourethrogram','Reflux into right lower pole'],['DMSA scan','Poor upper pole function'],['Creatinine','0.4 mg/dL (0.3-0.7)'],['Urinalysis','Normal'],['Urine culture','No growth'],['Left kidney','Normal'],['Bladder function','Normal']],
 ask:'Which embryologic event explains her duplex system?',
 c:[
  ['Early splitting of the ureteric bud, or two buds arising from the mesonephric duct', 'Correct. A duplex collecting system arises when the ureteric bud bifurcates early (partial duplication) or two buds arise from the mesonephric duct (complete duplication). By the Weigert-Meyer rule, the upper pole ureter inserts inferior and medial (and may be ectopic, below the sphincter in girls, causing continuous dribbling, or obstructed with a ureterocele), while the lower pole ureter inserts superior and lateral with a short tunnel and tends to reflux.'],
  ['Persistent allantois connecting bladder to umbilicus', 'This causes a patent urachus.'],
  ['Fusion of the lower poles of both kidneys', 'This causes a horseshoe kidney.'],
  ['Abnormal migration of the kidney into the chest', 'Thoracic kidney is a migration anomaly.'],
  ['Failure of the metanephric blastema to form nephrons', 'This causes renal agenesis or dysplasia.'],
  ['Incomplete recanalization at the ureteropelvic junction', 'This causes UPJ obstruction of a single system.'],
  ['Failure of the paramesonephric ducts to fuse', 'This causes uterine anomalies.']
 ], a:0,
 k:'Duplicated ureter: early ureteric bud split or two buds; Weigert-Meyer: upper pole ureter inserts inferomedial (ectopic or ureterocele, obstruction, continuous dribbling in girls), lower pole superolateral (reflux).'
},
{
 id:'rn158', s:'Renal', d:'Histology',
 q:'A 66-year-old man with a 50-pack-year smoking history is evaluated for painless gross hematuria on three occasions over 2 months. He worked for 30 years in a dye manufacturing plant. Temperature is 36.8 C, pulse 76/min, and blood pressure 138/84 mm Hg. Examination is unremarkable. CT urography shows a 2-cm filling defect in the bladder. Cystoscopy shows a papillary tumor, which is resected. At a teaching conference, the pathologist shows the students normal bladder mucosa adjacent to the tumor. It is lined by an epithelium five to seven cells thick. The basal cells are small and cuboidal, while the most superficial cells are large, dome-shaped, and sometimes binucleated, with a thickened apical membrane composed of rigid protein plaques that fold into the cytoplasm when the bladder is empty. The pathologist asks the students to identify the epithelium, explain the function of the plaques, and name the other organs it lines. Laboratory studies are shown.',
 labs:[['Urinalysis','Many red cells, no casts'],['Urine cytology','Atypical urothelial cells'],['CT urography','2-cm bladder filling defect'],['Upper tracts','No filling defects'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Hemoglobin','13.6 g/dL (13.5-17.5)'],['Tumor histology','Low-grade papillary urothelial carcinoma'],['Muscularis propria','Not invaded'],['Normal mucosa','5-7 cell layers, umbrella cells'],['PSA','1.4 ng/mL (less than 4.0)']],
 ask:'Which feature best describes the normal lining shown?',
 c:[
  ['Simple cuboidal epithelium of the collecting duct', 'This lines collecting ducts, proximal to the calyces.'],
  ['Keratinized stratified squamous epithelium resistant to abrasion', 'This is skin; squamous metaplasia may occur with schistosomiasis.'],
  ['Simple squamous epithelium for diffusion', 'This lines the thin limbs and alveoli.'],
  ['Stratified columnar epithelium of large glands', 'This lines large excretory ducts.'],
  ['Urothelium (transitional epithelium) with umbrella cells whose uroplakin plaques form a permeability barrier and allow stretching; it lines the renal pelvis, ureters, bladder, and proximal urethra', 'Correct. Urothelium is a stratified epithelium whose superficial umbrella cells have asymmetric unit membranes of uroplakin plaques and tight junctions, creating a barrier to urine and allowing the bladder to expand (cells flatten when stretched, plaques fold into fusiform vesicles when empty). It lines the renal calyces and pelvis, ureters, bladder, and proximal urethra. Urothelial carcinoma (smoking, aromatic amines, cyclophosphamide) can occur anywhere along it.'],
  ['Pseudostratified ciliated columnar epithelium that moves mucus', 'This lines the respiratory tract.'],
  ['Simple columnar epithelium with microvilli for absorption', 'This lines the intestine and proximal tubule-like segments.']
 ], a:4,
 k:'Urothelium: stratified with umbrella cells (uroplakin plaques, tight junctions) forming a urine barrier and stretching; lines calyces, pelvis, ureters, bladder, proximal urethra; urothelial carcinoma risk from smoking, aromatic amines.'
},
{
 id:'rn159', s:'Renal', d:'Physiology',
 q:'In a renal physiology experiment, investigators infuse sodium bicarbonate into an anesthetized animal at increasing rates while measuring plasma bicarbonate concentration, glomerular filtration rate, and urinary bicarbonate excretion. Up to a plasma bicarbonate concentration of about 26 mEq/L, essentially no bicarbonate appears in the urine. Above this concentration, urinary excretion rises steeply in parallel with the filtered load. In a second experiment, the animal receives a drug that inhibits an enzyme on the brush border and inside cells of the first part of the nephron. Urinary bicarbonate, sodium, and potassium excretion rise, urine pH rises to 8, and plasma bicarbonate falls over several days to a new steady state of about 18 mEq/L, at which point urinary bicarbonate excretion falls again. In a third experiment, volume depletion and raised angiotensin II increase the reabsorptive threshold. The instructor asks the students to explain how most filtered bicarbonate is normally reclaimed. Blood pressure and renal blood flow are kept constant throughout the study, and arterial PCO2 is held at 40 mm Hg by adjusting ventilation. Urine is collected through bladder catheters in 20-minute periods, and the filtered load is calculated for each period. Results are summarized.',
 labs:[['Bicarbonate threshold, control','About 26 mEq/L'],['Filtered bicarbonate, control','About 4,300 mEq/day'],['Fraction reabsorbed in proximal tubule','About 80%'],['Drug: urine pH','8.0'],['Drug: urine bicarbonate','Markedly increased'],['Drug: urine potassium','Increased'],['Drug: new plasma bicarbonate','18 mEq/L'],['Drug: urine bicarbonate at steady state','Low'],['Angiotensin II infusion','Threshold increased'],['Volume depletion','Threshold increased']],
 ask:'Which mechanism best explains proximal tubule bicarbonate reabsorption and the effect of the drug?',
 c:[
  ['Bicarbonate is directly transported intact across the apical membrane by a bicarbonate channel', 'Filtered bicarbonate is reclaimed indirectly as CO2.'],
  ['Bicarbonate is reabsorbed mainly in the collecting duct by beta-intercalated cells', 'Beta cells secrete bicarbonate; most reabsorption is proximal.'],
  ['Hydrogen ions are secreted only by H+-ATPase in the proximal tubule', 'NHE3 does most proximal H+ secretion.'],
  ['Bicarbonate is secreted proximally and reabsorbed distally', 'Proximal tubule reabsorbs, not secretes, bicarbonate.'],
  ['The drug blocks aldosterone receptors', 'Spironolactone affects the collecting duct and causes hyperkalemia.'],
  ['Secreted H+ (via Na+/H+ exchanger NHE3) combines with filtered bicarbonate, luminal carbonic anhydrase forms CO2 that enters the cell, and intracellular bicarbonate exits basolaterally with sodium; acetazolamide blocks carbonic anhydrase', 'Correct. About 80% of filtered bicarbonate is reclaimed in the proximal tubule: NHE3 secretes H+, which with filtered HCO3- forms H2CO3; brush-border carbonic anhydrase IV converts it to CO2 and water, which enter the cell, where CA II regenerates H+ and HCO3-; HCO3- leaves via the basolateral NBCe1 cotransporter. Angiotensin II stimulates NHE3 (contraction alkalosis). Acetazolamide causes bicarbonaturia, alkaline urine, potassium loss, and self-limited proximal RTA.'],
  ['The drug blocks the Na-K-2Cl cotransporter', 'Loop diuretics cause metabolic alkalosis.']
 ], a:5,
 k:'Proximal HCO3- reabsorption (about 80%): NHE3 H+ secretion, luminal CA IV forms CO2, intracellular CA II regenerates HCO3-, basolateral NBCe1 exit; angiotensin II stimulates NHE3; acetazolamide (CA inhibitor) causes bicarbonaturia and proximal RTA.'
},
{
 id:'gi190', s:'Gastrointestinal', d:'Physiology',
 q:'A 72-year-old woman is evaluated for 3 months of large-volume watery diarrhea passed with mucus, weakness, and lightheadedness. She has had no blood in her stool, fever, or weight loss beyond 2 kg. She takes no laxatives or diuretics. Temperature is 36.7 C, pulse 104/min, and blood pressure 98/60 mm Hg, falling to 84/52 mm Hg on standing. Her mucous membranes are dry. Abdominal examination is normal, but rectal examination reveals a soft, velvety mass at the fingertip. Stool output is about 2 L of mucus-rich fluid per day. Colonoscopy shows a 6-cm sessile, villous-appearing lesion in the rectum, and biopsy shows a villous adenoma with low-grade dysplasia. The gastroenterologist explains to the students how the colon normally handles water, sodium, and potassium, and why this lesion has produced her electrolyte abnormalities. She also explains why her kidneys are conserving sodium avidly. Endoscopic resection is planned after fluid and electrolyte repletion. Laboratory studies are shown.',
 labs:[['Sodium','131 mEq/L (136-145)'],['Potassium','2.6 mEq/L (3.5-5.0)'],['Chloride','92 mEq/L (98-106)'],['Bicarbonate','30 mEq/L (22-28)'],['BUN','38 mg/dL (7-20)'],['Creatinine','1.6 mg/dL (0.6-1.1)'],['Stool potassium','72 mEq/L'],['Stool sodium','98 mEq/L'],['Urine sodium','Less than 10 mEq/L'],['Aldosterone','Elevated']],
 ask:'Which feature of normal colonic transport best explains her low potassium?',
 c:[
  ['The colon absorbs potassium actively against a gradient', 'The colon normally secretes potassium.'],
  ['The colon absorbs sodium through aldosterone-regulated epithelial sodium channels and secretes potassium, and the adenoma secretes large amounts of potassium-rich mucus', 'Correct. The colon absorbs most of the remaining water (to about 100 to 200 mL of stool daily) by electroneutral NaCl absorption and electrogenic Na+ absorption through ENaC (stimulated by aldosterone), creating a lumen-negative potential that drives K+ secretion through BK channels. Large villous adenomas secrete potassium-rich mucus (McKittrick-Wheelock syndrome), causing hypokalemia, volume depletion with secondary hyperaldosteronism (more K+ secretion), and prerenal kidney injury.'],
  ['Potassium is lost through vomiting of gastric acid', 'She has diarrhea, not vomiting.'],
  ['The small intestine secretes potassium in exchange for glucose', 'Glucose absorption is coupled with sodium (SGLT1).'],
  ['The colon absorbs most dietary water, about 8 L per day', 'The small intestine absorbs most fluid; the colon absorbs about 1 to 2 L.'],
  ['Hypokalemia results from kidney tubular potassium wasting caused by the tumor', 'Potassium is lost mainly in stool.'],
  ['The colon absorbs bicarbonate and secretes chloride', 'The colon secretes bicarbonate in exchange for chloride; villous adenoma can cause alkalosis or acidosis.']
 ], a:1,
 k:'Colon: absorbs Na via ENaC (aldosterone) and NaCl, about 1-2 L water, secretes K+ (BK channels) and HCO3-; villous adenoma secretes K-rich mucus: hypokalemia, volume depletion, prerenal AKI.'
},
{
 id:'gi191', s:'Gastrointestinal', d:'Pathology',
 q:'A 44-year-old woman with type 1 diabetes for 28 years is evaluated for 6 months of early satiety, bloating, and vomiting of undigested food eaten many hours earlier. Her blood glucose has become erratic, with several episodes of hypoglycemia shortly after meals followed by high readings later in the day. She has numbness in both feet and lightheadedness on standing. Temperature is 36.8 C, pulse 96/min, and blood pressure 128/80 mm Hg supine and 102/66 mm Hg standing, with no change in heart rate. There is a succussion splash. Sensation to monofilament is absent in both feet. Upper endoscopy shows a small amount of retained food in the stomach but no ulcer, mass, or obstruction of the pylorus. The gastroenterologist orders a study in which she eats a standardized low-fat egg meal labeled with a radioactive tracer, and images are taken over 4 hours. She explains to the students the cause and the reason for the hypoglycemic episodes. She takes insulin glargine and insulin lispro with meals. She has no abdominal pain between episodes and no blood in her vomit. She also has numbness in both feet. Results are shown.',
 labs:[['Gastric retention at 2 hours','82% (less than 60%)'],['Gastric retention at 4 hours','38% (less than 10%)'],['Hemoglobin A1c','8.9% (4.0-5.6)'],['Glucose before scan','142 mg/dL'],['Upper endoscopy','Retained food, no obstruction'],['TSH','2.1 uU/mL (0.4-4.0)'],['Potassium','3.6 mEq/L (3.5-5.0)'],['Creatinine','1.1 mg/dL (0.6-1.1)'],['Urine albumin to creatinine ratio','210 mg/g (less than 30)'],['Heart rate variability','Reduced']],
 ask:'Which mechanism best explains her symptoms and erratic glucose control?',
 c:[
  ['Small bowel bacterial overgrowth consuming glucose', 'This does not explain retained food in the stomach.'],
  ['Excess gastrin causing ulcers', 'There are no ulcers.'],
  ['Autonomic neuropathy of vagal and enteric nerves with loss of interstitial cells of Cajal delays gastric emptying, so insulin peaks before glucose is absorbed', 'Correct. Diabetic gastroparesis results from vagal and enteric neuropathy, loss of interstitial cells of Cajal (pacemakers), and smooth muscle changes, delaying emptying without obstruction. Diagnosis: exclude obstruction by endoscopy, then 4-hour gastric emptying scintigraphy (over 10% retained at 4 hours). Mealtime insulin acts before food is absorbed, causing early hypoglycemia and late hyperglycemia. Management: small low-fat meals, glucose control, prokinetics (metoclopramide, erythromycin).'],
  ['Hypothyroidism slowing gut motility', 'TSH is normal.'],
  ['Mechanical pyloric obstruction from a peptic ulcer', 'Endoscopy showed no obstruction.'],
  ['Accelerated gastric emptying causing dumping syndrome', 'Emptying is delayed, not rapid.'],
  ['Autoimmune destruction of parietal cells', 'Autoimmune gastritis causes B12 deficiency, not delayed emptying.']
 ], a:2,
 k:'Diabetic gastroparesis: vagal/enteric neuropathy and ICC loss delay emptying; exclude obstruction by endoscopy, confirm with 4-h scintigraphy; early postprandial hypoglycemia then hyperglycemia; small low-fat meals, prokinetics.'
},
{
 id:'gi192', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 58-year-old man with alcohol-associated cirrhosis is brought to the emergency department by his wife because of 2 days of increasing confusion and sleepiness. He has had constipation for a week and takes no sedatives. He has not drunk alcohol for a year. Temperature is 36.8 C, pulse 92/min, and blood pressure 108/66 mm Hg. He is drowsy but arousable and disoriented to date. There is asterixis, jaundice, spider angiomas, and ascites. Rectal examination shows hard stool without blood. Diagnostic paracentesis shows no infection. The hepatologist starts a syrup to be given by mouth until he has two to three soft bowel movements daily, and later adds a poorly absorbed oral antibiotic to prevent recurrence. She explains to the students how colonic bacteria convert the syrup into products that alter the fate of a toxic nitrogenous compound, and how the antibiotic adds to this effect. Laboratory studies are shown.',
 labs:[['Ammonia','148 umol/L (15-45)'],['Sodium','132 mEq/L (136-145)'],['Potassium','3.4 mEq/L (3.5-5.0)'],['Bilirubin, total','4.2 mg/dL (0.1-1.2)'],['Albumin','2.6 g/dL (3.5-5.0)'],['INR','1.9 (0.8-1.2)'],['Glucose','98 mg/dL (70-100)'],['Ascitic fluid neutrophils','80/mm3 (less than 250)'],['Blood cultures','No growth'],['CT head','No hemorrhage']],
 ask:'Which mechanism best explains how the syrup treats his encephalopathy?',
 c:[
  ['Colonic bacteria ferment it to organic acids that lower luminal pH, converting ammonia to poorly absorbed ammonium and causing an osmotic laxative effect', 'Correct. Lactulose is a nonabsorbable disaccharide; colonic bacteria ferment it to lactic and acetic acids, acidifying the lumen so NH3 becomes NH4+ (trapped and excreted), favoring non-urease-producing flora, and speeding transit (osmotic diarrhea). Rifaximin, a minimally absorbed rifamycin, reduces ammonia-producing gut bacteria and prevents recurrence. Precipitants of hepatic encephalopathy: constipation, GI bleeding, infection, hypokalemia, sedatives.'],
  ['It is absorbed and enhances hepatic urea cycle enzymes', 'Lactulose is not absorbed.'],
  ['It binds ammonia in the bloodstream and carries it to the kidneys', 'Lactulose acts in the colon lumen.'],
  ['It blocks GABA receptors in the brain', 'This was proposed for flumazenil, not lactulose.'],
  ['It kills all colonic bacteria', 'This describes broad antibiotics; lactulose changes bacterial metabolism.'],
  ['It supplies branched-chain amino acids', 'Lactulose is a sugar.'],
  ['It alkalinizes the colon to increase ammonia absorption', 'Acidification reduces ammonia absorption.']
 ], a:0,
 k:'Hepatic encephalopathy: lactulose (bacterial fermentation acidifies colon, NH3 to NH4+ trapping, laxative) titrated to 2-3 soft stools; rifaximin reduces ammonia-producing bacteria; precipitants: constipation, GI bleed, infection, hypokalemia, sedatives.'
},
{
 id:'gi193', s:'Gastrointestinal', d:'Microbiology',
 q:'A 9-month-old boy who attends day care is brought to the emergency department in February with vomiting followed by frequent, profuse, watery, nonbloody diarrhea for 3 days and low-grade fever. Several children at his day care have had similar illness. He was born abroad and has not received the vaccines usually given at 2 and 4 months. Temperature is 38.1 C, pulse 168/min, and blood pressure 82/50 mm Hg. He is lethargic, with sunken eyes and fontanelle, dry mucous membranes, and capillary refill of 3 seconds. Stool antigen testing is positive for a wheel-shaped, nonenveloped virus with a segmented double-stranded RNA genome. He is rehydrated intravenously and then with oral rehydration solution. His diarrhea worsens transiently when a cow milk-based formula is restarted. The pediatrician explains to the students the two mechanisms by which this virus causes diarrhea. Laboratory studies are shown.',
 labs:[['Sodium','134 mEq/L (136-145)'],['Potassium','3.3 mEq/L (3.5-5.0)'],['Bicarbonate','14 mEq/L (22-28)'],['BUN','28 mg/dL (5-18)'],['Glucose','64 mg/dL (60-100)'],['Stool antigen','Rotavirus positive'],['Stool leukocytes','Negative'],['Stool reducing substances','Positive after formula'],['Leukocytes','10,200/mm3 (6,000-17,500)'],['Weight loss','About 8%']],
 ask:'Which mechanism best explains the diarrhea caused by this virus?',
 c:[
  ['Pancreatic insufficiency', 'Pancreatic function is normal.'],
  ['Destruction of mature villus tip enterocytes reduces absorption and lactase, while a viral enterotoxin raises intracellular calcium and stimulates chloride secretion', 'Correct. Rotavirus (segmented dsRNA, reovirus family) infects mature enterocytes at villus tips, causing blunting, malabsorption, and transient lactase deficiency (osmotic diarrhea). Its nonstructural protein NSP4 acts as an enterotoxin, increasing intracellular calcium and chloride secretion, and activating enteric nerves. It is the classic winter day care diarrhea of infants; prevention with live oral vaccine (small intussusception risk).'],
  ['Invasion of colonic mucosa causing bloody inflammatory diarrhea', 'Stool is nonbloody without leukocytes.'],
  ['Infection of crypt stem cells causing total villous loss', 'Rotavirus infects villus tip cells.'],
  ['A toxin that ADP-ribosylates Gs, raising cAMP', 'This is cholera toxin and E. coli heat-labile toxin.'],
  ['Bile acid malabsorption in the ileum', 'This is not caused by rotavirus.'],
  ['A toxin that inactivates the 60S ribosome', 'This is Shiga toxin.']
 ], a:1,
 k:'Rotavirus: segmented dsRNA, nonenveloped; infects villus tip enterocytes (malabsorption, transient lactase loss) and NSP4 enterotoxin increases Ca and Cl secretion; winter day care diarrhea; live oral vaccine.'
},
{
 id:'gi194', s:'Gastrointestinal', d:'Genetics',
 q:'A 36-year-old woman is evaluated for frequent, greasy, foul-smelling stools, weight loss, and new diabetes. Since age 8 she has had many episodes of acute pancreatitis that required hospitalization, and over the past 5 years the attacks have been replaced by chronic upper abdominal pain. She does not drink alcohol or smoke. Her father and paternal aunt had a similar history, and her aunt died of pancreatic cancer at 52. Temperature is 36.8 C, pulse 78/min, and blood pressure 118/72 mm Hg. BMI is 18 kg/m2. Mild epigastric tenderness is present. CT shows a small atrophic pancreas with diffuse calcifications and a dilated pancreatic duct. Genetic testing shows a heterozygous gain-of-function variant in the gene encoding cationic trypsinogen. She is started on pancreatic enzymes and insulin. The gastroenterologist explains to the students the mechanism of her disease and the most serious long-term risk she now faces, and discusses screening. She drinks no alcohol and has never smoked. She has no history of gallstones, and her triglyceride level has always been normal. Her father and paternal aunt also had repeated pancreatitis starting in childhood, and her aunt later developed pancreatic cancer at age 52. Laboratory studies are shown.',
 labs:[['Fecal elastase','42 ug/g (more than 200)'],['Fecal fat','Increased'],['Glucose, fasting','186 mg/dL (70-100)'],['Hemoglobin A1c','8.4% (4.0-5.6)'],['Lipase','18 U/L (10-140)'],['Vitamin D, 25-hydroxy','14 ng/mL (30-100)'],['Albumin','3.3 g/dL (3.5-5.0)'],['Triglycerides','92 mg/dL (less than 150)'],['Calcium','9.2 mg/dL (8.5-10.2)'],['PRSS1 variant','R122H, heterozygous']],
 ask:'Which statement best describes her condition and its most serious long-term risk?',
 c:[
  ['Autosomal recessive SPINK1 loss with no cancer risk', 'Her variant is in PRSS1 and dominant.'],
  ['Cystic fibrosis with meconium ileus', 'CFTR disease presents differently and is recessive.'],
  ['Autoimmune pancreatitis with IgG4 plasma cells', 'Autoimmune pancreatitis responds to steroids and lacks a family pattern.'],
  ['Autosomal dominant trypsinogen mutation resistant to inactivation causes recurrent then chronic pancreatitis, with a greatly increased risk of pancreatic adenocarcinoma', 'Correct. Hereditary pancreatitis (PRSS1 gain of function, such as R122H) makes trypsin resistant to autolysis, so premature intrapancreatic activation causes recurrent acute pancreatitis from childhood, progressing to chronic pancreatitis with exocrine insufficiency (steatorrhea, fat-soluble vitamin deficiency) and type 3c diabetes. Lifetime pancreatic cancer risk is very high (roughly 40-50 times; up to 40% by age 70), especially in smokers, so surveillance is considered. SPINK1 and CFTR variants are other genetic risks.'],
  ['Hypertriglyceridemia-induced pancreatitis', 'Triglycerides are normal.'],
  ['Autosomal dominant mutation causing pancreatic islet tumors', 'This describes MEN1.'],
  ['Pancreas divisum causing obstruction', 'Divisum is anatomic, not familial dominant.']
 ], a:3,
 k:'Hereditary pancreatitis: AD PRSS1 gain of function (trypsin resists inactivation); childhood recurrent acute then chronic pancreatitis, exocrine insufficiency, type 3c diabetes; markedly increased pancreatic adenocarcinoma risk (avoid smoking, surveillance).'
},
{
 id:'gi195', s:'Gastrointestinal', d:'Anatomy',
 q:'A 74-year-old thin woman is brought to the emergency department with crampy abdominal pain, distension, and vomiting for 18 hours. She has not passed stool or gas since yesterday. She noticed a small, painful lump in her right groin this morning that she cannot push back in. She has chronic constipation and a chronic cough from COPD. Temperature is 37.6 C, pulse 108/min, and blood pressure 132/80 mm Hg. The abdomen is distended with high-pitched bowel sounds. A firm, tender, 3-cm mass lies in the upper medial thigh just below the inguinal ligament and lateral and inferior to the pubic tubercle; it is not reducible and has no cough impulse. Abdominal radiograph shows dilated small bowel loops with air-fluid levels. CT shows a loop of small bowel passing through a narrow opening medial to the femoral vein. She is taken for urgent surgery. The surgeon explains to the students how this hernia is distinguished from the more common groin hernia by its position relative to bony and ligamentous landmarks and why it has a high risk of strangulation. She has never had abdominal surgery. She lives alone and has lost weight over the past year. Laboratory studies are shown.',
 labs:[['Leukocytes','14,200/mm3 (4,500-11,000)'],['Lactate','2.8 mmol/L (0.5-2.2)'],['Sodium','134 mEq/L (136-145)'],['Potassium','3.4 mEq/L (3.5-5.0)'],['Bicarbonate','26 mEq/L (22-28)'],['Creatinine','1.3 mg/dL (0.6-1.1)'],['Amylase','98 U/L (25-125)'],['Abdominal radiograph','Small bowel obstruction'],['CT','Bowel through femoral canal'],['Hernia position','Below inguinal ligament, lateral to pubic tubercle']],
 ask:'Which feature best distinguishes this hernia from an inguinal hernia?',
 c:[
  ['It passes lateral to the femoral artery', 'The femoral canal is medial to the femoral vein.'],
  ['It protrudes through the linea alba above the umbilicus', 'This is an epigastric hernia.'],
  ['It passes through the deep inguinal ring lateral to the inferior epigastric vessels', 'This describes an indirect inguinal hernia.'],
  ['It passes through the obturator canal', 'Obturator hernias cause medial thigh pain (Howship-Romberg sign) and are rarely palpable.'],
  ['It protrudes through the semilunar line below the arcuate line', 'This is a Spigelian hernia.'],
  ['It passes through Hesselbach triangle medial to the inferior epigastric vessels', 'This describes a direct inguinal hernia.'],
  ['It passes below the inguinal ligament through the femoral canal, appearing inferior and lateral to the pubic tubercle', 'Correct. Femoral hernias pass through the femoral ring into the femoral canal (bounded by inguinal ligament anteriorly, pectineal ligament posteriorly, lacunar ligament medially, femoral vein laterally), below the inguinal ligament and inferolateral to the pubic tubercle. They are more common in older women, rarely reducible, and have a high strangulation risk because of the narrow, rigid ring. Inguinal hernias lie above the ligament, superomedial to the pubic tubercle (indirect: through deep ring lateral to inferior epigastric vessels; direct: through Hesselbach triangle).']
 ], a:6,
 k:'Femoral hernia: through femoral canal (medial to femoral vein; lacunar, pectineal, inguinal ligament borders), below inguinal ligament, inferolateral to pubic tubercle; older women; high strangulation risk; inguinal hernias lie above the ligament.'
},
{
 id:'gi196', s:'Gastrointestinal', d:'Histology',
 q:'A 24-year-old man with Crohn disease of the terminal ileum is evaluated for persistent symptoms. He has had crampy right lower quadrant pain, diarrhea, and weight loss for 2 years. Genetic testing performed in a research study shows that he carries two loss-of-function variants in a gene encoding an intracellular sensor of bacterial cell wall muramyl dipeptide. Temperature is 37.4 C, pulse 88/min, and blood pressure 118/72 mm Hg. There is right lower quadrant tenderness. At a teaching conference, the pathologist shows his ileal biopsy next to a normal ileal sample. In the normal ileum, the base of each intestinal gland contains pyramidal cells with large, bright red apical granules. These cells normally secrete antimicrobial peptides and enzymes that help control bacteria in the crypts and protect the stem cells nearby. In his biopsy, these cells have abnormal, reduced granules, and there are granulomas and transmural inflammation. The pathologist asks the students to identify these cells and their products. He has had no prior surgery and does not smoke. He has tried mesalamine and two courses of prednisone, with only brief improvement. He reports occasional night sweats but no perianal pain or drainage. His brother also has Crohn disease. Laboratory studies are shown.',
 labs:[['C-reactive protein','3.2 mg/dL (less than 0.5)'],['Fecal calprotectin','620 ug/g (less than 50)'],['Hemoglobin','11.4 g/dL (13.5-17.5)'],['Albumin','3.3 g/dL (3.5-5.0)'],['Vitamin B12','188 pg/mL (200-900)'],['NOD2 genotype','Two loss-of-function variants'],['Ileal biopsy','Granulomas, transmural inflammation'],['Crypt base cells','Reduced, abnormal granules'],['Stool culture','Negative'],['ASCA','Positive']],
 ask:'Which cells contain the apical granules described, and what do they secrete?',
 c:[
  ['Goblet cells, which secrete mucin', 'Goblet cells have pale mucin granules and are found throughout villi and crypts.'],
  ['Brunner glands, which secrete alkaline mucus', 'These are duodenal submucosal glands.'],
  ['Enterocytes, which absorb nutrients', 'Enterocytes have a brush border, not red apical granules.'],
  ['Enteroendocrine cells, which secrete hormones basally', 'These have basal granules and secrete CCK, secretin, and serotonin.'],
  ['Paneth cells, which secrete alpha-defensins, lysozyme, and phospholipase A2', 'Correct. Paneth cells at the base of small intestinal crypts (most numerous in the ileum) have large eosinophilic apical granules containing alpha-defensins, lysozyme, and secretory phospholipase A2, controlling crypt bacteria and supporting adjacent Lgr5+ stem cells. NOD2 (CARD15) senses muramyl dipeptide and is highly expressed in Paneth cells; loss-of-function variants and autophagy genes (ATG16L1) impair Paneth cell function and predispose to ileal Crohn disease.'],
  ['M cells, which transport antigens to Peyer patches', 'M cells overlie lymphoid follicles and lack prominent granules.'],
  ['Tuft cells, which secrete IL-25', 'Tuft cells are rare chemosensory cells.']
 ], a:4,
 k:'Paneth cells: base of small intestinal crypts (ileum), eosinophilic granules with alpha-defensins, lysozyme, PLA2; support stem cells; NOD2/ATG16L1 defects impair them in ileal Crohn disease.'
},
{
 id:'gi197', s:'Gastrointestinal', d:'Physiology',
 q:'A 2-month-old boy is evaluated for chronic constipation since birth. He did not pass meconium until 3 days of age and now has a bowel movement only every 4 to 5 days, often after a rectal thermometer is inserted, when he passes an explosive stool. He has a distended abdomen and feeds poorly. Temperature is 36.9 C, pulse 140/min, and respirations 36/min. The abdomen is distended and tympanitic. Rectal examination shows a tight anal canal and an empty rectum, followed by a gush of stool and gas when the finger is removed. Anorectal manometry is performed: when a balloon in the rectum is inflated, the internal anal sphincter fails to relax. Rectal suction biopsy shows no ganglion cells in the submucosal plexus and increased acetylcholinesterase-positive nerve fibers. The pediatric surgeon explains to the students how defecation is normally triggered by rectal distension and which reflex is missing in this infant. Laboratory studies are shown.',
 labs:[['Rectoanal inhibitory reflex','Absent'],['Rectal biopsy, ganglion cells','Absent'],['Acetylcholinesterase staining','Increased nerve fibers'],['Contrast enema','Narrow rectum, dilated proximal colon'],['Transition zone','Rectosigmoid'],['Sweat chloride','18 mmol/L (less than 30)'],['TSH','2.6 uU/mL (0.7-6.4)'],['Sodium','138 mEq/L (135-145)'],['Hemoglobin','11.0 g/dL (9-14)'],['Karyotype','46,XY']],
 ask:'Which normal reflex is absent in this infant?',
 c:[
  ['The gastrocolic reflex increasing colonic motility after meals', 'This is not tested by rectal balloon distension.'],
  ['Relaxation of the puborectalis muscle by the pelvic splanchnic nerves', 'The puborectalis is skeletal muscle relaxed voluntarily.'],
  ['Receptive relaxation of the stomach', 'This is a vagovagal reflex in the stomach.'],
  ['Sympathetic contraction of the internal sphincter during distension', 'Sympathetic tone contracts the internal sphincter but is not the defecation reflex.'],
  ['Migrating motor complex during fasting', 'This occurs in the stomach and small intestine.'],
  ['Rectal distension triggering relaxation of the internal anal sphincter through enteric inhibitory neurons', 'Correct. Rectal distension activates stretch receptors, triggering the rectoanal inhibitory reflex: myenteric neurons release NO and VIP to relax the internal anal sphincter (smooth muscle, involuntary), creating the urge to defecate; the external sphincter (skeletal muscle, pudendal nerve) is then voluntarily relaxed with the puborectalis, and abdominal pressure rises. In Hirschsprung disease (failure of neural crest migration, RET mutations), aganglionic distal colon remains contracted and the reflex is absent.'],
  ['Voluntary contraction of the external anal sphincter by the pudendal nerve', 'This is voluntary, not the missing reflex.']
 ], a:5,
 k:'Defecation: rectal distension triggers rectoanal inhibitory reflex (enteric NO/VIP relax internal sphincter), then voluntary relaxation of external sphincter and puborectalis; absent in Hirschsprung (aganglionosis, RET).'
},
{
 id:'gi198', s:'Gastrointestinal', d:'Pathology',
 q:'A 35-year-old man is evaluated for 4 months of diarrhea with large, pale, greasy stools, fatigue, and a 9-kg weight loss. The symptoms began while he was working for 2 years with a relief organization in Haiti and have continued since his return 2 months ago. He has a sore tongue and numbness in his feet. He does not drink alcohol. Temperature is 36.8 C, pulse 92/min, and blood pressure 110/68 mm Hg. He has pallor, glossitis, and reduced vibration sense in the feet. Stool tests for ova, parasites, and Giardia antigen are negative on three samples. Tissue transglutaminase IgA is negative with a normal total IgA. Upper endoscopy with biopsies shows villous blunting with lymphocytes and plasma cells in the lamina propria throughout the duodenum, and terminal ileal biopsies show similar changes. A gluten-free diet started by his primary physician produced no improvement. The infectious disease physician recommends a treatment with two components. He drank filtered water but often ate food from street vendors. He has no fever or blood in the stool. He took a course of metronidazole from a local clinic without benefit. He has noticed burning of his tongue and numbness in his feet over the past month. Laboratory studies are shown.',
 labs:[['Hemoglobin','9.2 g/dL (13.5-17.5)'],['MCV','114 fL (80-100)'],['Folate','1.8 ng/mL (more than 4)'],['Vitamin B12','148 pg/mL (200-900)'],['Albumin','3.0 g/dL (3.5-5.0)'],['D-xylose absorption','Low'],['Fecal fat','Increased'],['Tissue transglutaminase IgA','Negative'],['Stool ova and parasites','Negative x3'],['Small bowel biopsy','Villous blunting, duodenum and ileum']],
 ask:'Which treatment is most appropriate?',
 c:[
  ['Strict lifelong gluten-free diet', 'He did not respond, and serology is negative.'],
  ['Pancreatic enzyme replacement', 'D-xylose is low, indicating mucosal, not pancreatic, disease.'],
  ['Tetracycline and folic acid for several months', 'Correct. Tropical sprue is an acquired malabsorption in residents or long-term visitors to the tropics (Caribbean, South Asia), probably from enteric bacterial overgrowth or infection, causing villous blunting throughout the small intestine (including ileum, so B12 and folate deficiency), megaloblastic anemia, and steatorrhea. Low D-xylose absorption indicates mucosal disease. It responds to tetracycline (or doxycycline) plus folic acid, with B12 if deficient. Celiac disease is excluded by serology and lack of gluten response.'],
  ['Doxycycline plus hydroxychloroquine for 1 year', 'This treats Whipple disease, which shows PAS-positive macrophages.'],
  ['Corticosteroids for autoimmune enteropathy', 'There is no evidence of autoimmune enteropathy.'],
  ['Metronidazole for presumed giardiasis', 'Giardia testing is negative, and giardiasis does not usually cause ileal disease.'],
  ['Lactase supplements alone', 'Lactase deficiency does not cause megaloblastic anemia.']
 ], a:2,
 k:'Tropical sprue: tropics residents/visitors; villous blunting of entire small bowel (duodenum to ileum), steatorrhea, folate and B12 deficiency (megaloblastic anemia); low D-xylose; treat tetracycline plus folate.'
},
{
 id:'en164', s:'Endocrine', d:'Immunology',
 q:'A 4-day-old girl in the newborn nursery is evaluated for irritability, poor feeding despite vigorous sucking, sweating, and weight loss of 11% since birth. Her mother had Graves disease treated with radioactive iodine 3 years ago and has since taken levothyroxine; her thyroid function was normal throughout the pregnancy. The infant was born at 38 weeks. Temperature is 37.9 C, pulse 212/min, respirations 64/min, and blood pressure 88/50 mm Hg. She is jittery and flushed, with prominent eyes and a small, smooth goiter. The liver is enlarged. Echocardiography shows a structurally normal heart with mildly reduced function. The neonatologist explains to the students that although the mother no longer has a functioning thyroid gland, a substance she still carries crossed the placenta and is acting on the infant, and that the condition will resolve on its own within a few months as this substance is cleared. Methimazole and propranolol are started. She was born at 39 weeks after an uncomplicated vaginal delivery. Her mother has taken levothyroxine since treatment and had antibodies measured during the third trimester, which were high. The infant has a fine tremor of both hands and a small, smooth goiter. Laboratory studies are shown.',
 labs:[['Infant TSH','Less than 0.01 uU/mL'],['Infant free T4','5.8 ng/dL (newborn 1.0-3.5)'],['Infant TSH receptor antibody','Strongly positive'],['Mother TSH receptor antibody','Strongly positive'],['Mother free T4','1.3 ng/dL (on levothyroxine)'],['Infant hemoglobin','15.2 g/dL (14-22)'],['Infant platelets','98,000/mm3 (150,000-400,000)'],['Infant bilirubin','12.4 mg/dL'],['Infant glucose','62 mg/dL (40-100)'],['Echocardiogram','Normal structure, mild dysfunction']],
 ask:'Which mechanism best explains the infant illness?',
 c:[
  ['Maternal levothyroxine crossed the placenta in toxic amounts', 'Levothyroxine crosses poorly and her levels are normal.'],
  ['Placental hCG stimulated the fetal thyroid', 'hCG falls after delivery and would not cause this.'],
  ['Maternal T cells attacked the fetal thyroid', 'T-cell transfer does not explain this course.'],
  ['The infant has a gain-of-function TSH receptor mutation', 'Germline activation would not resolve over months.'],
  ['Maternal IgM antibodies crossed the placenta', 'IgM does not cross the placenta.'],
  ['Maternal IgG antibodies that stimulate the TSH receptor crossed the placenta and activated the fetal thyroid', 'Correct. Graves disease is a type II hypersensitivity in which IgG thyroid-stimulating immunoglobulins activate the TSH receptor (Gs, cAMP). Because they are IgG, they cross the placenta, and can cause fetal and neonatal hyperthyroidism even if the mother is euthyroid after ablation or on levothyroxine. Monitor maternal TRAb in the third trimester. Neonatal disease resolves as maternal IgG is cleared (weeks to months); treat with methimazole and beta-blockers.'],
  ['Maternal TSH crossed the placenta', 'TSH does not cross the placenta.']
 ], a:5,
 k:'Neonatal Graves: maternal IgG TSH receptor-stimulating antibodies cross the placenta (even after maternal ablation); fetal/neonatal tachycardia, goiter, poor weight gain; transient; methimazole plus propranolol; monitor maternal TRAb.'
},
{
 id:'en165', s:'Endocrine', d:'Biochemistry',
 q:'In a biochemistry laboratory, students study glycogen breakdown in isolated rat hepatocytes incubated without glucose. When glucagon is added, glucose release into the medium increases within minutes. This response is blocked by an inhibitor of adenylate cyclase and reproduced by a cell-permeable cAMP analog. When epinephrine is added, glucose release also increases; this response is only partly blocked by the adenylate cyclase inhibitor, but is further blocked by an alpha-1 receptor antagonist and is accompanied by a rise in intracellular calcium. In each case, the investigators find that the enzyme that releases glucose-1-phosphate from glycogen has shifted from a less active to a more active form. They also find that after insulin is added, this enzyme shifts back. The instructor asks the students to explain the covalent modification responsible for activation of this enzyme and the cofactor it requires. The hepatocytes are isolated by collagenase digestion of livers from rats fasted overnight. Cells are kept in a buffered salt solution at 37 C with constant oxygen supply. Glucose in the medium is measured every 5 minutes. Intracellular cyclic AMP is measured in parallel samples, and enzyme activities are measured in cell extracts. Results are summarized.',
 labs:[['Glucagon','Glucose release increased 4-fold'],['Glucagon plus adenylate cyclase inhibitor','No increase'],['cAMP analog alone','Glucose release increased'],['Epinephrine','Glucose release increased'],['Epinephrine plus alpha-1 antagonist','Partly reduced'],['Intracellular calcium with epinephrine','Increased'],['Phosphorylase a fraction, glucagon','80% (basal 15%)'],['Insulin added after glucagon','Phosphorylase a fraction falls'],['Enzyme cofactor','Pyridoxal phosphate'],['Glycogen synthase activity, glucagon','Decreased']],
 ask:'How is the glycogen-cleaving enzyme activated in these hepatocytes?',
 c:[
  ['Allosteric activation by glucose-6-phosphate', 'Glucose-6-phosphate inhibits phosphorylase and activates glycogen synthase.'],
  ['Phosphorylation of glycogen phosphorylase by phosphorylase kinase, which is activated by protein kinase A and by calcium-calmodulin', 'Correct. Glucagon (Gs, cAMP, PKA) phosphorylates and activates phosphorylase kinase, which phosphorylates glycogen phosphorylase b to the active a form; PKA also phosphorylates and inactivates glycogen synthase. Epinephrine acts via beta (cAMP) and alpha-1 (Gq, calcium-calmodulin activating phosphorylase kinase). Glycogen phosphorylase uses pyridoxal phosphate to cleave alpha-1,4 bonds, producing glucose-1-phosphate; debranching enzyme handles alpha-1,6 branches. Insulin activates protein phosphatase 1, reversing this.'],
  ['Binding of ATP to phosphorylase, activating it', 'ATP inhibits muscle phosphorylase; AMP activates it.'],
  ['Proteolytic cleavage of an inactive proenzyme', 'Phosphorylase is regulated by covalent phosphorylation, not cleavage.'],
  ['Dephosphorylation of glycogen phosphorylase by protein phosphatase 1', 'Dephosphorylation inactivates phosphorylase; insulin promotes it.'],
  ['Phosphorylation of glycogen synthase, activating it', 'Phosphorylation inactivates glycogen synthase.'],
  ['Thiamine-dependent decarboxylation', 'Thiamine is used by dehydrogenase complexes, not phosphorylase.']
 ], a:1,
 k:'Glycogenolysis: glucagon/epinephrine (cAMP-PKA; alpha-1 Ca-calmodulin) activate phosphorylase kinase, which phosphorylates glycogen phosphorylase (b to a; PLP cofactor) and inactivates glycogen synthase; insulin activates PP1 to reverse.'
},
{
 id:'en166', s:'Endocrine', d:'Anatomy',
 q:'A 2-day-old boy with Down syndrome is evaluated for bilious vomiting after every feed. Prenatal ultrasound showed excess amniotic fluid. Temperature is 36.8 C, pulse 148/min, and respirations 42/min. He has upslanting palpebral fissures, a flat nasal bridge, and a single palmar crease. The upper abdomen is mildly distended. An abdominal radiograph shows a dilated stomach and a dilated proximal duodenum, with a small amount of gas in the distal bowel. At surgery, a ring of pancreatic tissue completely encircles the second part of the duodenum. The surgeon bypasses the obstruction with a duodenoduodenostomy rather than cutting the ring. At a teaching conference the embryologist explains how the pancreas normally forms from two buds and how this anomaly develops, and asks the students to name the germ layer that gives rise to the endocrine islet cells that are present in the encircling tissue. Laboratory studies are shown.',
 labs:[['Karyotype','47,XY,+21'],['Abdominal radiograph','Dilated stomach and duodenum, distal gas present'],['Sodium','134 mEq/L (135-145)'],['Potassium','3.4 mEq/L (3.5-5.0)'],['Chloride','92 mEq/L (98-106)'],['Bicarbonate','30 mEq/L (22-28)'],['Glucose','62 mg/dL (40-100)'],['Echocardiogram','Atrioventricular septal defect'],['Operative finding','Annular pancreas around D2'],['Bilirubin, total','6.2 mg/dL']],
 ask:'Which statement best explains this anomaly and the origin of the islet cells?',
 c:[
  ['The bifid ventral pancreatic bud encircled the duodenum as it rotated; islet cells, like acinar and duct cells, derive from foregut endoderm', 'Correct. The pancreas forms from dorsal and ventral buds of foregut endoderm. The ventral bud (forming the uncinate process, inferior head, and main duct proximal part) rotates behind the duodenum to fuse with the dorsal bud. If a bifid ventral bud migrates around both sides, it forms an annular pancreas, causing duodenal obstruction (associated with Down syndrome). Acinar, duct, and islet cells all arise from endoderm; mesenchyme forms connective tissue.'],
  ['Failure of the dorsal and ventral ducts to fuse; islet cells from neural crest', 'Failure of duct fusion causes pancreas divisum, and islets are not neural crest.'],
  ['Hypertrophy of the pyloric muscle; islet cells from neural crest', 'Pyloric stenosis causes nonbilious vomiting at 2 to 6 weeks.'],
  ['Failure of duodenal recanalization; islet cells from mesoderm', 'This causes duodenal atresia; islets are endodermal.'],
  ['Persistence of the vitelline duct; islet cells from ectoderm', 'Vitelline duct remnants cause Meckel diverticulum.'],
  ['Ectopic pancreatic tissue in the stomach wall; islet cells from ectoderm', 'Heterotopic pancreas does not encircle the duodenum.'],
  ['Malrotation of the midgut with Ladd bands; islet cells from mesoderm', 'This causes volvulus; islets are endodermal.']
 ], a:0,
 k:'Pancreas: dorsal and ventral buds of foregut endoderm; ventral bud rotation forms uncinate/head; bifid ventral bud encircling duodenum = annular pancreas (Down syndrome, duodenal obstruction); islets, acini, ducts from endoderm.'
},
{
 id:'en167', s:'Endocrine', d:'Histology',
 q:'A 62-year-old woman with severe asthma and chronic obstructive lung disease has taken prednisone 20 mg daily for most of the past 3 years. She is admitted with pneumonia and dies suddenly of a pulmonary embolism on day 4. She had developed central obesity, easy bruising, and osteoporotic vertebral fractures. At autopsy, both adrenal glands are small and thin. Microscopy shows that the middle and inner layers of the adrenal cortex, which normally consist of columns of large lipid-laden cells and a network of smaller cells with lipofuscin, are markedly thinned, while the thin outer layer of small cells in rounded clusters under the capsule is preserved. The medulla appears normal. The pathologist explains to the students why the outer layer is spared and what clinical problem her atrophied glands would have caused if her prednisone had been stopped suddenly. Laboratory studies before her death are shown.',
 labs:[['Morning cortisol (off prednisone 24 h)','2.1 ug/dL (5-23)'],['ACTH','Less than 5 pg/mL (10-60)'],['Aldosterone','12 ng/dL (4-31)'],['Plasma renin activity','Normal'],['Sodium','139 mEq/L (136-145)'],['Potassium','4.2 mEq/L (3.5-5.0)'],['DHEA-S','Low'],['Glucose','148 mg/dL (70-100)'],['Bone density T-score','-3.1'],['Adrenal glands at autopsy','Small, thin cortex, glomerulosa preserved']],
 ask:'Why is the outer cortical layer preserved in this patient?',
 c:[
  ['ACTH stimulates only the zona glomerulosa', 'ACTH mainly stimulates fasciculata and reticularis.'],
  ['The zona glomerulosa derives from neural crest and is resistant to atrophy', 'The cortex is mesodermal.'],
  ['The zona glomerulosa is part of the adrenal medulla', 'It is the outer cortex.'],
  ['The zona glomerulosa is supplied by a separate artery', 'Blood supply is shared; regulation explains the difference.'],
  ['Aldosterone feedback suppresses ACTH', 'Aldosterone does not regulate ACTH.'],
  ['The zona glomerulosa is stimulated directly by prednisone', 'Prednisone does not stimulate glomerulosa cells.'],
  ['The zona glomerulosa is regulated mainly by angiotensin II and potassium rather than ACTH, so suppression of ACTH does not cause it to atrophy', 'Correct. Exogenous glucocorticoids suppress CRH and ACTH, causing atrophy of the ACTH-dependent zona fasciculata (cortisol; large lipid-laden spongiocytes) and zona reticularis (androgens). The zona glomerulosa (aldosterone) depends mainly on angiotensin II and potassium and is preserved, so mineralocorticoid function is normal and hyperkalemia is absent. Abrupt withdrawal causes secondary adrenal insufficiency (hypotension, hypoglycemia, hyponatremia), so steroids must be tapered. The medulla is neural crest derived.']
 ], a:6,
 k:'Exogenous glucocorticoids suppress ACTH: fasciculata and reticularis atrophy; glomerulosa (angiotensin II, K+) spared, so aldosterone normal; abrupt withdrawal causes secondary adrenal insufficiency without hyperkalemia; taper.'
},
{
 id:'en168', s:'Endocrine', d:'Physiology',
 q:'A 66-year-old man with type 2 diabetes and chronic kidney disease is seen 2 weeks after his physician increased his lisinopril dose and added an oral potassium supplement for leg cramps. He reports muscle weakness and palpitations. Temperature is 36.8 C, pulse 54/min, and blood pressure 126/72 mm Hg. Strength is mildly reduced in the legs. ECG shows peaked T waves. Laboratory studies show hyperkalemia with a normal anion gap metabolic acidosis. Plasma renin and aldosterone are both low. The nephrologist explains to the students that aldosterone secretion from the adrenal cortex is normally controlled mainly by two stimuli acting on glomerulosa cells, and that in this patient one stimulus is blocked by his medication while the other is impaired by his diabetes, which damages the cells that release renin. She also explains how the high potassium normally should have increased aldosterone. Potassium supplements are stopped, and a diuretic and a potassium binder are started. He also takes metformin and atorvastatin and uses no salt substitute. He has had no vomiting or diarrhea, and his urine output is normal. His creatinine was 1.6 mg/dL 3 months ago. He drinks little water and eats several bananas daily because he read they help with cramps. Laboratory studies are shown.',
 labs:[['Potassium','6.4 mEq/L (3.5-5.0)'],['Sodium','137 mEq/L (136-145)'],['Chloride','110 mEq/L (98-106)'],['Bicarbonate','19 mEq/L (22-28)'],['Anion gap','8 mEq/L (8-12)'],['Creatinine','1.8 mg/dL (0.7-1.3)'],['Plasma renin activity','Low'],['Aldosterone','Low'],['Cortisol, morning','15 ug/dL (5-23)'],['Urine pH','5.2']],
 ask:'Which stimuli normally increase aldosterone secretion by zona glomerulosa cells?',
 c:[
  ['Cortisol acting on mineralocorticoid receptors', 'Cortisol does not stimulate aldosterone synthesis.'],
  ['Vasopressin acting on V2 receptors', 'V2 receptors regulate water reabsorption.'],
  ['Thyroid hormone acting on nuclear receptors', 'Thyroid hormone is not a main regulator.'],
  ['Atrial natriuretic peptide and dopamine', 'These inhibit aldosterone release.'],
  ['Angiotensin II acting on AT1 receptors and a rise in plasma potassium depolarizing the cells; ACTH has only a minor role', 'Correct. Aldosterone secretion is driven mainly by angiotensin II (AT1, Gq, calcium) and hyperkalemia (depolarization opens voltage-gated calcium channels), both increasing aldosterone synthase (CYP11B2). ACTH contributes acutely. Diabetes can cause hyporeninemic hypoaldosteronism (type 4 RTA: hyperkalemia, mild acidosis, urine pH below 5.5); ACE inhibitors, ARBs, NSAIDs, heparin, and potassium-sparing diuretics worsen it.'],
  ['Low plasma potassium and high sodium', 'Low potassium suppresses aldosterone.'],
  ['ACTH alone, with no role for potassium', 'ACTH is a minor regulator; potassium is a major one.']
 ], a:4,
 k:'Aldosterone regulation: angiotensin II (AT1) and hyperkalemia (depolarization, Ca influx) increase CYP11B2; ACTH minor; hyporeninemic hypoaldosteronism in diabetes (type 4 RTA) worsened by ACEI/ARB, NSAIDs, heparin, K-sparing diuretics.'
},
{
 id:'en169', s:'Endocrine', d:'Pathology',
 q:'A 46-year-old woman is evaluated for a lump in the front of her neck that she noticed in the mirror 1 month ago. She has no pain, voice change, difficulty swallowing, palpitations, weight change, or heat or cold intolerance. She had no radiation exposure in childhood, and there is no family history of thyroid cancer or endocrine tumors. Temperature is 36.7 C, pulse 76/min, and blood pressure 122/76 mm Hg. A firm, nontender, 2.2-cm nodule moves with swallowing in the right lobe of the thyroid. There is no cervical lymphadenopathy. The endocrinologist explains to the students the order of the evaluation: first a blood test to determine whether the nodule might be producing hormone autonomously, since such nodules are rarely malignant, then imaging to assess its features, and then a tissue sample if indicated. The first blood test is normal, and ultrasound is performed. The endocrinologist asks the students what to do next. Laboratory studies are shown.',
 labs:[['TSH','1.6 uU/mL (0.4-4.0)'],['Free T4','1.2 ng/dL (0.9-1.7)'],['Ultrasound size','2.2 cm, solid'],['Echogenicity','Hypoechoic'],['Margins','Irregular'],['Calcifications','Microcalcifications'],['Shape','Taller than wide'],['Cervical lymph nodes','Normal'],['Calcitonin','Normal'],['Calcium','9.4 mg/dL (8.5-10.2)']],
 ask:'Which is the most appropriate next step?',
 c:[
  ['Start levothyroxine to shrink the nodule', 'TSH suppression is not recommended.'],
  ['Measure serum thyroglobulin', 'Thyroglobulin does not distinguish benign from malignant nodules.'],
  ['Repeat ultrasound in 2 years', 'Suspicious features warrant biopsy now.'],
  ['Ultrasound-guided fine-needle aspiration of the nodule', 'Correct. Thyroid nodule evaluation: measure TSH first; if low, do radionuclide scan (hot nodules are rarely cancer). If TSH is normal or high, ultrasound guides biopsy decisions: suspicious features (solid, hypoechoic, irregular margins, microcalcifications, taller-than-wide, suspicious nodes) warrant FNA at 1 cm or larger. Cytology is reported in Bethesda categories. Papillary carcinoma is most common.'],
  ['CT of the neck with iodinated contrast', 'CT is not the next step and may delay radioiodine therapy if needed.'],
  ['Total thyroidectomy without biopsy', 'Tissue diagnosis guides surgery.'],
  ['Radioactive iodine uptake scan', 'Scintigraphy is indicated only when TSH is low.']
 ], a:3,
 k:'Thyroid nodule: TSH first; low TSH, scintigraphy (hot nodule rarely cancer); normal/high TSH, ultrasound; suspicious features (hypoechoic, microcalcifications, irregular, taller-than-wide) and 1 cm or more, FNA (Bethesda).'
},
{
 id:'en170', s:'Endocrine', d:'Pharmacology',
 q:'A 38-year-old woman with known pituitary disease is evaluated in an endocrine testing unit to assess whether her pituitary can still respond to a fall in cortisol, because she has fatigue, weight loss, and low morning cortisol. She had a large pituitary tumor removed 6 months ago. Temperature is 36.6 C, pulse 84/min, and blood pressure 104/66 mm Hg. She is thin and pale. At midnight she takes an oral drug that blocks the final step of cortisol synthesis in the adrenal cortex. Blood is drawn at 8 AM the next morning. The endocrinologist explains to the students that, in a healthy person, the fall in cortisol removes negative feedback, ACTH rises, and the adrenal makes large amounts of the cortisol precursor that accumulates behind the blocked enzyme. She notes that the same drug can be used to lower cortisol in Cushing syndrome but can raise blood pressure and androgen levels. She had a large pituitary adenoma removed through the nose 2 years ago and later received radiation therapy. She takes levothyroxine and estrogen replacement. She has had no headaches or visual changes since surgery. Results are shown.',
 labs:[['Cortisol, 8 AM after drug','1.8 ug/dL (expected below 7)'],['11-deoxycortisol, 8 AM after drug','2.1 ug/dL (normal response more than 7)'],['ACTH, 8 AM after drug','12 pg/mL (expected rise above 75)'],['Baseline morning cortisol','3.2 ug/dL (5-23)'],['Sodium','132 mEq/L (136-145)'],['Potassium','4.3 mEq/L (3.5-5.0)'],['Glucose','68 mg/dL (70-100)'],['Free T4','0.9 ng/dL (0.9-1.7)'],['TSH','0.8 uU/mL (0.4-4.0)'],['Prolactin','6 ng/mL (2-29)']],
 ask:'Which drug was used, and what do the results show?',
 c:[
  ['Cosyntropin, synthetic ACTH; results indicate congenital adrenal hyperplasia', 'Cosyntropin stimulates the adrenal directly.'],
  ['Mitotane, an adrenolytic; results indicate adrenal carcinoma', 'Mitotane is not a test drug.'],
  ['Dexamethasone, a glucocorticoid; results indicate Cushing disease', 'Dexamethasone suppression tests autonomy of cortisol excess.'],
  ['Ketoconazole, a CYP17 inhibitor; results indicate primary adrenal insufficiency', 'Primary insufficiency would show high ACTH.'],
  ['Spironolactone, a mineralocorticoid antagonist; results indicate hyperaldosteronism', 'Spironolactone does not affect cortisol synthesis.'],
  ['Mifepristone, a glucocorticoid receptor blocker; results indicate glucocorticoid resistance', 'Mifepristone raises cortisol by blocking feedback.'],
  ['Metyrapone, an 11-beta-hydroxylase inhibitor; the absent rise in ACTH and 11-deoxycortisol indicates secondary (pituitary) adrenal insufficiency', 'Correct. Metyrapone blocks 11-beta-hydroxylase (CYP11B1), the last step from 11-deoxycortisol to cortisol. Normally, falling cortisol raises ACTH and 11-deoxycortisol; failure of both to rise indicates impaired pituitary ACTH reserve (secondary adrenal insufficiency). In Cushing syndrome, metyrapone lowers cortisol, but accumulated 11-deoxycorticosterone and androgens may cause hypertension, hypokalemia, and hirsutism.']
 ], a:6,
 k:'Metyrapone: 11-beta-hydroxylase (CYP11B1) inhibitor; test of ACTH reserve (normal: ACTH and 11-deoxycortisol rise; no rise = secondary adrenal insufficiency); treats Cushing; can cause hypertension, hypokalemia, hirsutism.'
},
{
 id:'en171', s:'Endocrine', d:'Genetics',
 q:'A 24-year-old man with Kallmann syndrome and his wife come to discuss having children. He was diagnosed at 17 when he had not entered puberty and noted that he could not smell. Genetic testing showed a mutation in an X-linked gene encoding an extracellular matrix protein that guides the migration of certain neurons from the nasal placode into the forebrain. He has been treated with testosterone injections and is now well virilized, but his testes remain small. Temperature is 36.8 C, pulse 70/min, and blood pressure 120/76 mm Hg. He is tall, with long arms, and has small soft testes, 3 mL each. Semen analysis shows no sperm. The endocrinologist explains to the students why testosterone injections, although they produce virilization, will not produce sperm, and describes a treatment given by a small pump under the skin that can restore fertility by mimicking the natural pattern of a hypothalamic hormone. Laboratory studies are shown.',
 labs:[['Testosterone (on therapy)','520 ng/dL (300-1,000)'],['LH','Less than 0.2 mIU/mL (1.7-8.6)'],['FSH','Less than 0.2 mIU/mL (1.5-12.4)'],['Inhibin B','Low'],['Sperm count','None'],['Testicular volume','3 mL each (15-25)'],['Smell identification test','Anosmia'],['MRI','Absent olfactory bulbs'],['Gene','ANOS1 (KAL1)'],['Karyotype','46,XY']],
 ask:'Which treatment can restore spermatogenesis in this patient?',
 c:[
  ['Testicular sperm extraction without hormone therapy', 'Without gonadotropins there is no spermatogenesis.'],
  ['Pulsatile GnRH given every 90 to 120 minutes by subcutaneous pump, or injections of hCG and FSH', 'Correct. Kallmann syndrome (ANOS1/KAL1 X-linked; FGFR1, others) results from failed migration of GnRH neurons with olfactory neurons: hypogonadotropic hypogonadism with anosmia. Exogenous testosterone virilizes but suppresses LH/FSH and cannot achieve the high intratesticular testosterone and FSH needed for spermatogenesis. Pulsatile GnRH stimulates pituitary LH and FSH; continuous GnRH (or agonists) would instead downregulate GnRH receptors. Alternatively, hCG (LH-like) plus FSH can induce spermatogenesis.'],
  ['Aromatase inhibitor to raise testosterone', 'This also requires an intact axis.'],
  ['Higher doses of testosterone', 'More testosterone further suppresses gonadotropins.'],
  ['Clomiphene to block estrogen feedback', 'Clomiphene needs intact hypothalamic GnRH neurons.'],
  ['Continuous GnRH agonist infusion', 'Continuous GnRH downregulates receptors and suppresses LH/FSH.'],
  ['Kisspeptin receptor antagonist', 'Blocking kisspeptin would reduce GnRH.']
 ], a:1,
 k:'Kallmann (ANOS1/KAL1, FGFR1): GnRH neuron migration failure, anosmia, hypogonadotropic hypogonadism; testosterone virilizes but no sperm; fertility via pulsatile GnRH (continuous suppresses) or hCG plus FSH.'
},
{
 id:'en172', s:'Endocrine', d:'Biochemistry',
 q:'A 41-year-old woman underwent total thyroidectomy 6 weeks ago for a 3-cm papillary thyroid carcinoma with two involved central neck lymph nodes. She has been taking levothyroxine since surgery. Her surgeon refers her for radioactive iodine therapy to destroy remaining thyroid tissue and microscopic cancer. Temperature is 36.7 C, pulse 72/min, and blood pressure 118/74 mm Hg. The neck incision has healed, and there are no palpable masses. Before treatment, she is told to follow a low-iodine diet for 2 weeks, avoid iodinated CT contrast, and receive two injections of a recombinant hormone on the 2 days before the dose, while continuing levothyroxine. The nuclear medicine physician explains to the students that the effectiveness of the treatment depends on how the remaining thyroid cells handle iodide: how it is taken up, how it is retained by binding to protein in the follicle, and which hormone controls these steps. He also explains why a recent large iodine load would reduce the treatment effect. She has no other medical problems and is not pregnant or breastfeeding. A pregnancy test before treatment is negative. She has a 4-year-old son at home. Laboratory studies are shown.',
 labs:[['TSH before injections','0.6 uU/mL (0.4-4.0)'],['TSH after injections','138 uU/mL'],['Thyroglobulin, stimulated','4.2 ng/mL'],['Thyroglobulin antibody','Negative'],['Urine iodine','Low (after diet)'],['Pathology','Papillary carcinoma, 2 of 8 nodes positive'],['Calcium','8.9 mg/dL (8.5-10.2)'],['PTH','28 pg/mL (10-65)'],['Pregnancy test','Negative'],['Neck ultrasound','No residual mass']],
 ask:'Which mechanism best explains why recombinant hormone and a low-iodine diet increase the effect of radioactive iodine?',
 c:[
  ['TSH increases expression of the sodium-iodide symporter and thyroid peroxidase activity, and low body iodine reduces competition by stable iodide, so more radioiodine is trapped and organified', 'Correct. Thyroid follicular cells (and most differentiated thyroid cancers) take up iodide via basolateral NIS, then iodinate thyroglobulin through pendrin and TPO, retaining the isotope; I-131 beta emission kills the cells. TSH (endogenous after levothyroxine withdrawal, or recombinant TSH) upregulates NIS and organification. A low-iodine diet and avoiding contrast reduce dilution of radioiodine by stable iodide. Stimulated thyroglobulin then serves as a tumor marker.'],
  ['A low-iodine diet induces the Wolff-Chaikoff effect, increasing organification', 'Wolff-Chaikoff is caused by high iodide and reduces organification.'],
  ['Calcitonin increases iodide trapping by follicular cells', 'Calcitonin does not regulate iodide transport.'],
  ['Recombinant thyroglobulin carries radioiodine into cells', 'The injected hormone is TSH, not thyroglobulin.'],
  ['Recombinant TSH converts papillary cells into medullary cells', 'Medullary carcinoma arises from C cells and does not take up iodine.'],
  ['Levothyroxine directly increases NIS expression', 'Levothyroxine suppresses TSH and reduces uptake.'],
  ['TSH blocks NIS so that radioiodine stays in the blood longer', 'TSH stimulates NIS.']
 ], a:0,
 k:'Radioiodine therapy: NIS uptake and TPO organification retain I-131 in follicular/differentiated cancer cells; TSH (recombinant or withdrawal) upregulates NIS; low-iodine diet and avoiding contrast reduce stable iodide competition; stimulated thyroglobulin as marker.'
},
{
 id:'rp166', s:'Reproductive', d:'Pathology',
 q:'A 15-year-old girl is evaluated for irregular, heavy menstrual bleeding. Her first period was at age 13, and since then her cycles have varied from 3 weeks to 4 months apart. Her most recent period started 9 days ago after 3 months without bleeding and has been heavy, soaking a pad every 2 hours, with small clots. She is not sexually active, takes no medications, and has had no nosebleeds, gum bleeding, or bleeding after dental work; there is no family history of bleeding disorders. Temperature is 36.8 C, pulse 98/min, and blood pressure 108/66 mm Hg. She is pale. BMI is 22 kg/m2, and there is no hirsutism, acne, or galactorrhea. External genital examination is normal. Pelvic ultrasound shows a normal uterus with a thickened endometrium and normal ovaries. The gynecologist classifies her bleeding using a standard system and explains to the students the hormonal mechanism of this bleeding pattern in the years after menarche. Hormonal therapy is started. She has no nosebleeds or bleeding from her gums, and there is no family history of bleeding disorders. She is not sexually active. She takes no medications. She has missed several days of school this week because of fatigue and lightheadedness when standing. Laboratory studies are shown.',
 labs:[['Hemoglobin','9.6 g/dL (12-16)'],['Ferritin','8 ng/mL (15-150)'],['Platelets','286,000/mm3 (150,000-400,000)'],['PT','12.4 s (11-13.5)'],['aPTT','30 s (25-35)'],['von Willebrand factor activity','92% (50-150)'],['Pregnancy test','Negative'],['TSH','1.9 uU/mL (0.4-4.0)'],['Prolactin','11 ng/mL (2-29)'],['Day 21 progesterone (prior cycle)','Less than 1 ng/mL']],
 ask:'Which mechanism best explains her bleeding?',
 c:[
  ['Von Willebrand disease impairing platelet adhesion', 'vWF activity is normal.'],
  ['Endometrial carcinoma', 'Endometrial cancer is very rare at her age.'],
  ['Hypothyroidism causing anovulation', 'TSH is normal.'],
  ['Submucosal leiomyoma distorting the cavity', 'Ultrasound shows a normal uterus.'],
  ['Progesterone withdrawal after a normal luteal phase', 'Normal withdrawal bleeding is regular and follows ovulation.'],
  ['Anovulatory cycles from an immature hypothalamic-pituitary axis cause unopposed estrogen stimulation of the endometrium, which outgrows its support and sheds irregularly', 'Correct. Under PALM-COEIN (structural: polyp, adenomyosis, leiomyoma, malignancy/hyperplasia; nonstructural: coagulopathy, ovulatory dysfunction, endometrial, iatrogenic, not classified), this is AUB-O. Without ovulation there is no corpus luteum and no progesterone, so estrogen-driven endometrium becomes thick and fragile and sheds unpredictably and heavily. It is common in adolescence and perimenopause and with PCOS, thyroid disease, or hyperprolactinemia. Screen adolescents with heavy bleeding for von Willebrand disease.'],
  ['Adenomyosis causing an enlarged, boggy uterus', 'The uterus is normal and adenomyosis affects older multiparous women.']
 ], a:5,
 k:'AUB PALM-COEIN; AUB-O (anovulatory): no corpus luteum, unopposed estrogen thickens endometrium that sheds irregularly and heavily; adolescents, perimenopause, PCOS, thyroid, prolactin; screen for vWD.'
},
{
 id:'rp167', s:'Reproductive', d:'Pharmacology',
 q:'A 63-year-old woman is evaluated 4 months after starting a medication for osteoporosis. A bone density scan last year showed a T-score of -2.7 at the lumbar spine. She chose this drug because it also lowers her risk of invasive breast cancer; her mother and sister had breast cancer. She now has swelling and pain in her left calf that began 2 days ago. She also reports more frequent hot flashes and leg cramps since starting the drug. She has no vaginal bleeding. Temperature is 36.9 C, pulse 92/min, and blood pressure 132/80 mm Hg. The left calf is swollen and tender, 3 cm larger than the right. Compression ultrasound shows a thrombus in the left popliteal vein. The physician explains to the students that the drug acts as an estrogen agonist in some tissues and an antagonist in others, which explains its benefits and adverse effects, and that unlike a related drug it does not stimulate the endometrium. The drug is stopped and anticoagulation begun. Her mother had breast cancer at age 64. She has had no fractures. She has a history of a deep vein thrombosis 10 years ago after a long flight, which was treated with warfarin for 3 months, and she is not currently taking an anticoagulant. Laboratory studies are shown.',
 labs:[['Lumbar spine T-score','-2.7'],['Compression ultrasound','Left popliteal vein thrombus'],['D-dimer','Elevated'],['Platelets','248,000/mm3 (150,000-400,000)'],['PT','12.6 s (11-13.5)'],['aPTT','31 s (25-35)'],['Creatinine','0.8 mg/dL (0.6-1.1)'],['Calcium','9.6 mg/dL (8.5-10.2)'],['Endometrial thickness','3 mm (4 or less postmenopausal)'],['Mammogram','Normal']],
 ask:'Which drug did she most likely take?',
 c:[
  ['Anastrozole, an aromatase inhibitor', 'Aromatase inhibitors cause bone loss.'],
  ['Alendronate, a bisphosphonate', 'Bisphosphonates cause esophagitis and jaw osteonecrosis, not VTE.'],
  ['Raloxifene, a selective estrogen receptor modulator with agonist action on bone and antagonist action on breast and endometrium', 'Correct. Raloxifene is a SERM that acts as an estrogen agonist in bone (reduces vertebral fractures) and liver, and an antagonist in breast (reduces ER-positive breast cancer) and endometrium (no hyperplasia or cancer risk, unlike tamoxifen). Adverse effects: venous thromboembolism (estrogen-like effect on clotting factors), hot flashes, leg cramps, and fatal stroke risk in high-risk women. Contraindicated with prior VTE.'],
  ['Denosumab, a RANKL antibody', 'Denosumab does not cause VTE or hot flashes.'],
  ['Tamoxifen, which stimulates the endometrium', 'Tamoxifen is an endometrial agonist and is not used for osteoporosis.'],
  ['Teriparatide, a PTH analog', 'Teriparatide is anabolic and does not lower breast cancer risk.'],
  ['Conjugated estrogens alone', 'Unopposed estrogen raises endometrial cancer risk.']
 ], a:2,
 k:'Raloxifene: SERM agonist in bone/liver, antagonist in breast and endometrium; treats osteoporosis and lowers ER+ breast cancer risk; VTE, hot flashes, leg cramps, stroke; no endometrial cancer risk (unlike tamoxifen).'
},
{
 id:'rp168', s:'Reproductive', d:'Microbiology',
 q:'A 3-day-old boy is evaluated because he failed his newborn hearing screen in both ears. He was born at 37 weeks to a 22-year-old mother who works in a day care center. During the first trimester, she had a week of fever, fatigue, and sore throat that was thought to be a viral illness. Birth weight is at the 4th percentile, and head circumference is at the 2nd percentile. Temperature is 36.8 C, pulse 146/min, and respirations 42/min. There are scattered purple-blue papules and petechiae on the trunk, the liver and spleen are enlarged, and he is jaundiced. Ophthalmologic examination shows chorioretinitis. Cranial ultrasound shows calcifications lining the lateral ventricles. Urine is collected for a PCR test within his first 3 weeks of life. The neonatologist explains to the students the infection most consistent with these findings, its importance as a cause of hearing loss, and the antiviral therapy offered. Laboratory studies are shown.',
 labs:[['Platelets','42,000/mm3 (150,000-400,000)'],['Bilirubin, direct','3.8 mg/dL (0-0.3)'],['ALT','124 U/L (7-56)'],['Urine PCR','Positive'],['Cranial ultrasound','Periventricular calcifications'],['Hearing screen','Failed bilaterally'],['Toxoplasma IgM','Negative'],['Rubella IgM','Negative'],['Treponemal antibody, mother','Negative'],['HSV PCR, blood','Negative']],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Toxoplasma gondii', 'Toxoplasmosis causes diffuse intracranial calcifications and hydrocephalus; IgM is negative.'],
  ['Treponema pallidum', 'Congenital syphilis causes rhinitis, rash on palms and soles, and bone lesions.'],
  ['Rubella virus', 'Rubella causes cataracts, PDA, and deafness; IgM is negative.'],
  ['Zika virus', 'Zika causes severe microcephaly with subcortical calcifications after travel exposure.'],
  ['Cytomegalovirus', 'Correct. Congenital CMV, the most common congenital infection and leading nongenetic cause of sensorineural hearing loss, causes microcephaly, periventricular calcifications, chorioretinitis, hepatosplenomegaly, jaundice, petechiae and blueberry muffin rash (extramedullary hematopoiesis), and growth restriction. Diagnosis: urine or saliva PCR within 3 weeks of life. Symptomatic infants receive valganciclovir. Toxoplasmosis causes diffuse (parenchymal) calcifications and hydrocephalus; rubella causes cataracts, PDA, and deafness.'],
  ['Herpes simplex virus', 'Neonatal HSV presents with vesicles, encephalitis, or sepsis, and PCR is negative.'],
  ['Parvovirus B19', 'Parvovirus causes fetal anemia and hydrops.']
 ], a:4,
 k:'Congenital CMV: most common congenital infection; SNHL, microcephaly, periventricular calcifications, chorioretinitis, HSM, petechiae/blueberry muffin; urine/saliva PCR within 3 weeks; valganciclovir. Toxo: diffuse calcifications, hydrocephalus.'
},
{
 id:'rp169', s:'Reproductive', d:'Anatomy',
 q:'A 29-year-old woman is evaluated after her second miscarriage at 18 weeks of gestation. Her first pregnancy ended in a preterm breech delivery at 32 weeks. She has regular menstrual cycles and mild menstrual cramps. Temperature is 36.8 C, pulse 76/min, and blood pressure 116/72 mm Hg. Speculum examination shows a single normal cervix and vagina. A three-dimensional pelvic ultrasound and MRI are performed. They show a uterus with a deep indentation of the outer fundal contour of more than 1 cm, dividing the upper uterus into two horns that join above a single cervix, each with its own endometrial cavity. The kidneys are both present and normal. The gynecologist explains to the students that this anomaly results from a problem in the formation of the uterus from a pair of embryonic ducts, distinguishes it from a related anomaly with a normal external contour, and explains why kidney imaging was performed. Laboratory studies are shown.',
 labs:[['3D ultrasound','Fundal indentation more than 1 cm, two horns'],['Cervix','Single'],['Vagina','Single, normal'],['Kidneys','Both present'],['Karyotype','46,XX'],['Antiphospholipid antibodies','Negative'],['TSH','1.8 uU/mL (0.4-4.0)'],['Hemoglobin A1c','5.1% (4.0-5.6)'],['Prolactin','9 ng/mL (2-29)'],['Parental karyotypes','Normal']],
 ask:'Which embryologic error explains her uterine anomaly?',
 c:[
  ['Persistence of the mesonephric ducts', 'This may cause Gartner duct cysts.'],
  ['Agenesis of the paramesonephric ducts', 'This causes Mayer-Rokitansky-Kuster-Hauser syndrome with absent uterus.'],
  ['Failure of resorption of the uterine septum after normal fusion', 'This gives a septate uterus with a normal outer contour.'],
  ['Incomplete fusion of the paired paramesonephric (Mullerian) ducts', 'Correct. The uterus, cervix, and upper vagina form when the paramesonephric ducts fuse and then the median septum is resorbed. Incomplete fusion gives a bicornuate uterus (indented fundus, two horns, one cervix); complete failure of fusion gives uterus didelphys (two uteri, two cervices); failed septal resorption gives a septate uterus (normal external contour), the most common and most linked to miscarriage. These anomalies cause recurrent second-trimester loss, preterm birth, and malpresentation. Because the mesonephric ducts induce the paramesonephric ducts, renal anomalies often coexist.'],
  ['Exposure to diethylstilbestrol in utero', 'DES causes a T-shaped uterus, not a bicornuate one.'],
  ['Complete failure of fusion of the paramesonephric ducts', 'This gives uterus didelphys with two cervices.'],
  ['Failure of the urogenital sinus to canalize', 'This causes vaginal atresia or transverse septum.']
 ], a:3,
 k:'Mullerian anomalies: incomplete fusion = bicornuate; no fusion = didelphys; failed septum resorption = septate (normal contour, most common, miscarriage); agenesis = MRKH; renal anomalies coexist; recurrent second-trimester loss, malpresentation.'
},
{
 id:'rp170', s:'Reproductive', d:'Histology',
 q:'A 47-year-old woman is called back after a screening mammogram showed a cluster of fine, linear, branching calcifications in the upper outer quadrant of the left breast. She has no palpable mass, nipple discharge, or skin changes. Her mother had breast cancer at 60. Temperature is 36.7 C, pulse 72/min, and blood pressure 122/78 mm Hg. Breast examination is normal. A stereotactic core biopsy is performed. At a teaching conference, the pathologist shows the biopsy alongside normal breast tissue. The normal breast is composed of lobules, each consisting of small acini that drain into a terminal duct and are surrounded by loose, cellular connective tissue. Each acinus and duct is lined by an inner layer of cuboidal luminal cells and an outer layer of contractile cells resting on a basement membrane. In the biopsy, ducts are expanded and filled with atypical cells with central necrosis and calcification, but the outer contractile layer and basement membrane are intact. The pathologist asks the students to explain the significance of this outer layer. She has never had a breast biopsy. Her mother had breast cancer at age 68. She takes no hormone therapy. Laboratory studies are shown.',
 labs:[['Mammogram','Fine linear branching calcifications'],['Palpable mass','None'],['Biopsy','Ducts filled with atypical cells, comedo necrosis'],['Myoepithelial markers (p63, SMMHC)','Intact around ducts'],['Basement membrane','Intact'],['Estrogen receptor','Positive'],['Axillary ultrasound','Normal'],['Hemoglobin','13.4 g/dL (12-16)'],['BRCA testing','Pending'],['Calcium','9.4 mg/dL (8.5-10.2)']],
 ask:'Which statement best describes the outer cell layer and its significance in this biopsy?',
 c:[
  ['Myoepithelial cells, which contract to eject milk; their intact presence around the ducts indicates carcinoma in situ rather than invasive carcinoma', 'Correct. The breast terminal duct lobular unit (TDLU), where most carcinomas arise, is lined by luminal epithelial cells and an outer myoepithelial layer (p63, smooth muscle myosin, calponin positive) on a basement membrane. Myoepithelial cells contract under oxytocin. Ductal carcinoma in situ fills ducts but leaves myoepithelium and basement membrane intact; invasive carcinoma lacks myoepithelial cells. Comedo DCIS has central necrosis with calcifications seen on mammography.'],
  ['Myoepithelial cells; their presence indicates invasive carcinoma', 'Invasive carcinoma lacks myoepithelial cells.'],
  ['Adipocytes surrounding each acinus', 'Fat lies in the interlobular stroma.'],
  ['Basal keratinocytes that form a squamous layer', 'Breast ducts are not lined by squamous epithelium except near the nipple.'],
  ['Fibroblasts that form the lobular stroma', 'Fibroblasts are in the stroma outside the basement membrane.'],
  ['Luminal cells that secrete milk proteins; their presence indicates benign tissue', 'The outer layer is myoepithelial, not luminal.'],
  ['Plasma cells that secrete IgA into milk', 'Plasma cells are in the stroma, not a continuous layer.']
 ], a:0,
 k:'Breast TDLU: luminal cells plus outer myoepithelial cells (p63, SMMHC; contract under oxytocin) on basement membrane; DCIS keeps myoepithelium (in situ), invasive carcinoma lacks it; comedo DCIS shows necrosis and calcifications.'
},
{
 id:'rp171', s:'Reproductive', d:'Physiology',
 q:'A 31-year-old woman, gravida 2, para 1, at 41 weeks of gestation is admitted for induction of labor. Her cervix is long, closed, and firm. Temperature is 36.8 C, pulse 82/min, and blood pressure 118/74 mm Hg. Fetal heart tracing is reassuring. She first receives a vaginal medication that softens and dilates the cervix by changing collagen and proteoglycan content and also stimulates contractions. Eight hours later, her cervix is soft and 3 cm dilated, and an intravenous infusion of a peptide hormone is started and gradually increased. Contractions become regular and strong. The obstetrician explains to the students that during late pregnancy, the uterus becomes much more sensitive to this hormone because of increased receptors and gap junctions, and that stretch of the cervix during labor further increases its release through a positive feedback reflex. She also explains how this hormone and the vaginal medication interact. Her first delivery 3 years ago was a spontaneous vaginal birth at 40 weeks. She has no history of uterine surgery. Her pregnancy has been uncomplicated, and an ultrasound this week showed a normal amniotic fluid volume and a fetus with the head down. Laboratory studies are shown.',
 labs:[['Gestational age','41 weeks 1 day'],['Bishop score, initial','3'],['Bishop score, after 8 hours','7'],['Contractions, after infusion','Every 3 min, 60 s'],['Fetal heart rate','140/min, moderate variability'],['Hemoglobin','11.8 g/dL (11-14)'],['Platelets','236,000/mm3 (150,000-400,000)'],['Group B streptococcus','Negative'],['Estimated fetal weight','3,600 g'],['Amniotic fluid index','8 cm']],
 ask:'Which statement best describes the hormone infused and its role in parturition?',
 c:[
  ['Relaxin, which stimulates strong contractions', 'Relaxin softens connective tissue.'],
  ['Vasopressin acting on V2 receptors in the uterus', 'V2 receptors are in the collecting duct.'],
  ['Oxytocin acts on Gq-coupled myometrial receptors, which increase late in pregnancy, raising calcium and stimulating prostaglandin release; cervical stretch triggers more oxytocin release (Ferguson reflex)', 'Correct. Oxytocin (from the posterior pituitary, made in supraoptic and paraventricular nuclei) binds Gq receptors, increasing IP3 and calcium for contraction and stimulating decidual prostaglandin synthesis. Late pregnancy increases oxytocin receptors and connexin-43 gap junctions; falling progesterone function and rising estrogen and CRH promote this. Prostaglandins (PGE2 dinoprostone, PGE1 misoprostol) ripen the cervix and stimulate contractions. Cervical stretch triggers the Ferguson positive-feedback reflex.'],
  ['Prolactin, which acts on myometrial receptors', 'Prolactin stimulates milk production.'],
  ['Oxytocin acting on Gs receptors to raise cAMP', 'cAMP relaxes smooth muscle; oxytocin uses Gq.'],
  ['Progesterone, which increases uterine contractility at term', 'Progesterone maintains uterine quiescence.'],
  ['hCG acting on LH receptors in the myometrium', 'hCG maintains the corpus luteum in early pregnancy.']
 ], a:2,
 k:'Parturition: oxytocin (Gq, Ca, prostaglandin release), receptors and gap junctions rise near term; Ferguson reflex (cervical stretch increases oxytocin); prostaglandins (dinoprostone, misoprostol) ripen cervix; progesterone maintains quiescence.'
},
{
 id:'rp172', s:'Reproductive', d:'Pathology',
 q:'A 68-year-old woman is evaluated for an itchy rash on her vulva that has not improved over 8 months despite treatment with antifungal creams and a topical steroid. Temperature is 36.7 C, pulse 74/min, and blood pressure 134/78 mm Hg. There is a well-demarcated, moist, red plaque with white scaly islands, resembling cake icing, involving the left labium majus and extending to the perineum. There are no palpable inguinal nodes. Biopsy shows large cells with abundant pale cytoplasm and prominent nucleoli, scattered singly and in clusters within all layers of the squamous epidermis. The cells contain mucin that stains with periodic acid-Schiff and mucicarmine, and they are positive for cytokeratin 7 and negative for S100 and HMB-45. The dermal tissue shows no invasion. The gynecologic oncologist explains to the students how this lesion is distinguished from a melanoma and why a workup for other cancers is recommended. Laboratory studies are shown.',
 labs:[['Biopsy','Large pale intraepidermal cells'],['PAS stain','Positive'],['Mucicarmine','Positive'],['Cytokeratin 7','Positive'],['S100','Negative'],['HMB-45','Negative'],['Dermal invasion','None'],['Colonoscopy','Pending'],['Urine cytology','Pending'],['Mammogram','Normal']],
 ask:'Which statement best describes this lesion?',
 c:[
  ['Lichen simplex chronicus from scratching', 'This shows thickened skin without atypical cells.'],
  ['Extramammary Paget disease: intraepithelial adenocarcinoma cells with mucin, keratin positive and melanocytic marker negative, sometimes associated with underlying or nearby adenocarcinoma', 'Correct. Extramammary Paget disease of the vulva presents as a pruritic, red, eczema-like plaque with white islands in older women. Paget cells are large, pale, mucin-containing (PAS and mucicarmine positive) cells within the epidermis, CK7 positive and S100/HMB-45 negative (unlike melanoma, which is mucin negative and S100/HMB-45 positive). Most are primary intraepithelial, but some are associated with adenocarcinoma of skin adnexa, rectum, bladder, or cervix, so workup is advised. Paget disease of the nipple almost always indicates underlying breast carcinoma.'],
  ['Squamous cell carcinoma in situ caused by HPV', 'VIN shows atypical keratinocytes without mucin.'],
  ['Candidal intertrigo', 'It did not respond to antifungals, and biopsy shows tumor cells.'],
  ['Bartholin gland carcinoma', 'This presents as a mass, not an intraepidermal plaque.'],
  ['Melanoma in situ with pagetoid spread', 'Melanoma is S100 and HMB-45 positive and mucin negative.'],
  ['Lichen sclerosus with thinning of the epidermis', 'Lichen sclerosus shows white atrophic skin and dermal hyalinization.']
 ], a:1,
 k:'Extramammary Paget disease (vulva): pruritic red plaque; intraepidermal mucin-containing adenocarcinoma cells (PAS, CK7 positive; S100/HMB-45 negative, unlike melanoma); may be associated with internal adenocarcinoma.'
},
{
 id:'rp173', s:'Reproductive', d:'Pharmacology',
 q:'A 62-year-old man is evaluated for difficulty achieving and maintaining erections for 1 year. He has normal libido and morning erections have become infrequent. He has hypertension, hyperlipidemia, and stable angina for which he uses sublingual tablets once or twice a month when climbing hills. He also takes amlodipine and atorvastatin. Temperature is 36.8 C, pulse 72/min, and blood pressure 134/82 mm Hg. Genital examination is normal, and testes are of normal size. The physician explains to the students the normal mechanism of erection: parasympathetic nerves and endothelium release a gas that activates an enzyme in the smooth muscle of the corpora cavernosa, producing a second messenger that relaxes the muscle. He considers prescribing a drug that prolongs the action of this second messenger and explains to the patient why it could be dangerous with one of his current medications. Laboratory studies are shown.',
 labs:[['Testosterone, morning','462 ng/dL (300-1,000)'],['Prolactin','8 ng/mL (2-18)'],['Hemoglobin A1c','5.7% (4.0-5.6)'],['LDL cholesterol','98 mg/dL'],['TSH','2.2 uU/mL (0.4-4.0)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['ECG','Normal sinus rhythm'],['Exercise tolerance','More than 6 METs'],['ALT','24 U/L (7-56)'],['Current medications','Nitroglycerin as needed, amlodipine, atorvastatin']],
 ask:'Which mechanism explains the proposed drug and its interaction risk?',
 c:[
  ['Inhibition of 5-alpha-reductase', 'Finasteride can worsen erectile function.'],
  ['Prostaglandin E1 injected into the corpora', 'Alprostadil raises cAMP and is a second-line therapy.'],
  ['Dopamine agonism in the hypothalamus', 'This is not the mechanism of first-line ED drugs.'],
  ['Inhibition of phosphodiesterase type 5, raising cGMP; combined with nitrates, it can cause severe hypotension', 'Correct. NO from nerves and endothelium activates soluble guanylate cyclase, increasing cGMP, which relaxes cavernosal smooth muscle (via PKG, lower calcium) to allow inflow and erection. PDE5 inhibitors (sildenafil, tadalafil) prevent cGMP breakdown. Nitrates also raise cGMP through NO, so the combination can cause profound hypotension; nitrates are contraindicated within 24 hours of sildenafil (48 hours of tadalafil). Other uses: pulmonary hypertension, BPH (tadalafil). Sildenafil also inhibits PDE6 (blue vision).'],
  ['Stimulation of soluble guanylate cyclase directly', 'Riociguat stimulates sGC; it is used for pulmonary hypertension.'],
  ['Alpha-1 receptor blockade relaxing smooth muscle', 'Alpha blockers treat BPH and can add hypotension but act differently.'],
  ['Inhibition of phosphodiesterase type 3, raising cAMP in the heart', 'PDE3 inhibitors such as milrinone are inotropes.']
 ], a:3,
 k:'Erection: NO activates soluble guanylate cyclase, cGMP relaxes cavernosal smooth muscle; PDE5 inhibitors (sildenafil, tadalafil) preserve cGMP; contraindicated with nitrates (hypotension); sildenafil PDE6 blue vision; also for pulmonary hypertension.'
},
{
 id:'ne177', s:'Neurology', d:'Histology',
 q:'A 34-year-old man is evaluated 10 days after a deep laceration to his right forearm from broken glass. The wound was repaired in an emergency department. He now cannot extend his wrist or fingers and has numbness over the back of his hand near the thumb. Temperature is 36.8 C, pulse 72/min, and blood pressure 122/78 mm Hg. Examination confirms wrist drop and reduced sensation in the first dorsal web space. Exploration shows a transected radial nerve, which is repaired. In a related research study, investigators examine spinal cord motor neurons whose axons were cut experimentally 10 days earlier. Compared with uninjured neurons, the injured cell bodies are swollen and rounded, the nucleus has moved to the edge of the cell, and the basophilic clumps normally scattered through the cytoplasm have dispersed and become hard to see, especially in the center of the cell. These changes are reversible as the axon regenerates. The instructor asks the students what the basophilic clumps represent and why they change. He is right-handed and works as a carpenter. He has no other medical problems. He did not lose much blood at the time of the injury, and the wound has healed without infection. Results are summarized.',
 labs:[['Injured neuron soma','Swollen, rounded'],['Nucleus position','Eccentric'],['Basophilic clumps','Dispersed (central)'],['Axon distal to cut','Wallerian degeneration'],['Schwann cells','Proliferating, forming bands'],['Macrophages','Clearing myelin debris'],['Regeneration rate','About 1 mm/day'],['Nerve conduction, radial','Absent distal response'],['Creatine kinase','Normal'],['Glucose','92 mg/dL (70-100)']],
 ask:'What do the basophilic clumps represent, and why do they disperse after injury?',
 c:[
  ['Mitochondria clustered around the nucleus', 'Mitochondria are not basophilic clumps.'],
  ['Myelin sheaths around the cell body', 'Myelin surrounds axons, not the soma.'],
  ['Neurofibrillary tangles of hyperphosphorylated tau', 'Tangles occur in Alzheimer disease, not axon injury.'],
  ['Lipofuscin granules that accumulate with age', 'Lipofuscin is yellow-brown wear-and-tear pigment.'],
  ['Synaptic vesicles stored in the cell body', 'Synaptic vesicles are at axon terminals.'],
  ['Nissl substance (rough endoplasmic reticulum and ribosomes) that disperses during chromatolysis as the neuron reorganizes protein synthesis for axon regeneration', 'Correct. Nissl bodies are stacks of rough ER and free ribosomes in neuronal cell bodies and dendrites (absent in the axon hillock and axon), staining with basic dyes. After axonal injury, the cell body undergoes chromatolysis: swelling, peripheral displacement of the nucleus, and central dispersion of Nissl substance, reflecting increased synthesis of proteins for regrowth. Distal to the injury, Wallerian degeneration occurs; Schwann cells guide regeneration in peripheral nerves.'],
  ['Lewy bodies made of alpha-synuclein', 'Lewy bodies occur in Parkinson disease.']
 ], a:5,
 k:'Nissl substance = RER and ribosomes in soma/dendrites (not axon hillock/axon); axonal injury causes chromatolysis (swollen soma, eccentric nucleus, central Nissl dispersion) with Wallerian degeneration distally; peripheral regeneration about 1 mm/day.'
},
{
 id:'ne178', s:'Neurology', d:'Physiology',
 q:'A 26-year-old man is brought to the emergency department after a motorcycle crash with a severe head injury. His Glasgow Coma Scale is 6, and he is intubated. Temperature is 37.2 C, pulse 92/min, and blood pressure 132/80 mm Hg. CT shows diffuse cerebral edema with small hemorrhages, compressed ventricles, and effacement of the basal cisterns, but no large mass that requires surgery. An intracranial pressure monitor is placed. The neurosurgeon explains to the students that the skull is a rigid box containing brain, blood, and cerebrospinal fluid, so that an increase in one must be offset by a decrease in another, and that perfusion of the brain depends on the difference between two pressures. As a temporary measure while other treatments are prepared, the ventilator rate is increased to lower his arterial carbon dioxide, which quickly lowers his intracranial pressure. Measurements before and after this step are shown.',
 labs:[['Mean arterial pressure, before','96 mm Hg'],['Intracranial pressure, before','32 mm Hg (5-15)'],['Arterial PCO2, before','40 mm Hg'],['Arterial PCO2, after','32 mm Hg'],['Intracranial pressure, after','22 mm Hg'],['Mean arterial pressure, after','95 mm Hg'],['Sodium','142 mEq/L (136-145)'],['Glucose','138 mg/dL (70-140)'],['Hemoglobin','12.8 g/dL (13.5-17.5)'],['Temperature','37.2 C']],
 ask:'Which statement best explains the effect of hyperventilation?',
 c:[
  ['Hyperventilation raises mean arterial pressure, increasing perfusion', 'MAP is unchanged.'],
  ['Hyperventilation improves oxygen delivery by raising PO2', 'The main effect is through PCO2.'],
  ['Lower PCO2 causes osmotic removal of water from brain tissue', 'This is the mechanism of mannitol, not hyperventilation.'],
  ['Hyperventilation increases CSF production', 'CSF production is not acutely increased.'],
  ['Hyperventilation lowers ICP permanently by reducing edema', 'The effect wanes over hours as CSF bicarbonate adjusts.'],
  ['Lower PCO2 dilates cerebral vessels, increasing blood flow to injured brain', 'Hypocapnia causes vasoconstriction.'],
  ['Lower arterial PCO2 constricts cerebral arterioles, reducing cerebral blood volume and intracranial pressure and raising cerebral perfusion pressure from about 64 to 73 mm Hg', 'Correct. By the Monro-Kellie doctrine, increased brain volume must be offset by less CSF or blood. Cerebral perfusion pressure = MAP minus ICP (here 96 - 32 = 64, then 95 - 22 = 73). Cerebral vessels are highly responsive to PCO2: hypocapnia raises perivascular pH and causes vasoconstriction, decreasing blood volume within minutes. The effect is temporary and excessive hyperventilation risks ischemia, so it is a bridge to osmotic therapy (mannitol, hypertonic saline) or surgery.']
 ], a:6,
 k:'Monro-Kellie: fixed skull volume; CPP = MAP - ICP; hypocapnia constricts cerebral arterioles, reducing blood volume and ICP rapidly (temporary bridge, ischemia risk); osmotic therapy, surgery; Cushing reflex with herniation.'
},
{
 id:'ne179', s:'Neurology', d:'Pathology',
 q:'A 19-year-old woman is evaluated for 8 months of hand tremor, slurred speech, drooling, and clumsiness, along with irritability and declining grades. Her older brother died of liver failure at 17. Temperature is 36.8 C, pulse 76/min, and blood pressure 116/72 mm Hg. She has a fixed, open-mouthed smile, dysarthria, and a coarse tremor of the arms that becomes large and flapping when she holds her arms outstretched with elbows flexed. Slit-lamp examination shows golden-brown rings at the edge of each cornea. The liver edge is palpable. MRI shows symmetric high signal in the putamen and thalamus. After the diagnosis is confirmed, she is started on a chelating agent. Once she has stabilized, the hepatologist plans long-term maintenance with a mineral salt taken between meals and explains to the students how this therapy prevents reaccumulation by acting in the intestine. Laboratory studies are shown.',
 labs:[['Ceruloplasmin','6 mg/dL (20-40)'],['24-hour urine copper','420 ug/day (less than 40)'],['Serum free copper','Elevated'],['AST','86 U/L (10-40)'],['ALT','98 U/L (7-56)'],['Hemoglobin','10.8 g/dL (12-16)'],['Reticulocytes','4.2% (0.5-1.5)'],['ATP7B','Two pathogenic variants'],['MRI','Putamen and thalamus high signal'],['Slit lamp','Kayser-Fleischer rings']],
 ask:'How does the maintenance therapy prevent copper reaccumulation?',
 c:[
  ['Zinc increases biliary excretion of copper directly', 'Biliary excretion remains impaired.'],
  ['Zinc competes with copper for binding to albumin', 'This is not the main mechanism.'],
  ['Zinc increases ceruloplasmin synthesis', 'Ceruloplasmin does not rise meaningfully.'],
  ['Zinc chelates copper in the bloodstream for urinary excretion', 'Chelators, not zinc, increase urinary excretion.'],
  ['Zinc induces metallothionein in enterocytes, which binds dietary copper and is lost when the cells shed into stool', 'Correct. Wilson disease (ATP7B, autosomal recessive) impairs copper incorporation into ceruloplasmin and biliary excretion, so copper accumulates in liver, brain (putamen: wing-beating tremor, dystonia, dysarthria, psychiatric changes), and cornea (Kayser-Fleischer rings, nearly always present with neurologic disease), and may cause Coombs-negative hemolysis. Chelators (penicillamine, trientine) increase urinary copper; zinc induces intestinal metallothionein, which traps copper and blocks absorption (maintenance, presymptomatic cases).'],
  ['Zinc blocks copper uptake into neurons', 'The action is in the intestine.'],
  ['Zinc restores ATP7B function in hepatocytes', 'It does not correct the gene defect.']
 ], a:4,
 k:'Wilson disease neurologic: putaminal copper (wing-beating tremor, dysarthria, dystonia, psychiatric), Kayser-Fleischer rings, low ceruloplasmin, high urine copper; chelation (penicillamine, trientine); zinc maintenance induces enterocyte metallothionein to block absorption.'
},
{
 id:'ne180', s:'Neurology', d:'Pharmacology',
 q:'A 29-year-old woman with obesity is evaluated for frequent migraines. She has throbbing, one-sided headaches with nausea and light sensitivity about 10 days per month despite using a triptan, and she has missed work several times. She has no aura. She would like to lose weight and has no history of depression. She plans no pregnancy in the next 2 years and uses an intrauterine device. She has had one kidney stone in the past. Temperature is 36.8 C, pulse 76/min, and blood pressure 118/74 mm Hg. BMI is 34 kg/m2. Neurologic examination is normal. The neurologist discusses preventive options and starts a drug that enhances GABA activity, blocks voltage-gated sodium channels, and weakly inhibits carbonic anhydrase. She explains that weight loss is common with this drug, and warns about tingling of the fingers, word-finding difficulty, and the possibility of another kidney stone. She also advises effective contraception. Laboratory studies are shown.',
 labs:[['Headache days per month','10'],['Brain MRI','Normal'],['Bicarbonate, baseline','25 mEq/L (22-28)'],['Creatinine','0.7 mg/dL (0.6-1.1)'],['Calcium','9.4 mg/dL (8.5-10.2)'],['Urine citrate','Normal'],['Pregnancy test','Negative'],['Hemoglobin','13.2 g/dL (12-16)'],['ALT','18 U/L (7-56)'],['Intraocular pressure','Normal']],
 ask:'Which drug was most likely started?',
 c:[
  ['Propranolol', 'Propranolol is a beta-blocker that may cause fatigue but not kidney stones.'],
  ['Lithium', 'Lithium prevents cluster headache, not migraine.'],
  ['Valproate', 'Valproate causes weight gain and is highly teratogenic.'],
  ['Amitriptyline', 'Amitriptyline causes weight gain and anticholinergic effects.'],
  ['Sumatriptan', 'Sumatriptan is an acute treatment, not prevention.'],
  ['Topiramate', 'Correct. Topiramate (Na channel blockade, GABA-A enhancement, AMPA/kainate inhibition, weak carbonic anhydrase inhibition) prevents migraine and seizures. Adverse effects: weight loss, paresthesias, cognitive slowing and word-finding difficulty, calcium phosphate kidney stones and metabolic acidosis (carbonic anhydrase inhibition), angle-closure glaucoma, and teratogenicity (cleft lip/palate). Other preventives: propranolol, amitriptyline, valproate, CGRP antibodies.'],
  ['Verapamil', 'Verapamil is a calcium channel blocker used for cluster headache prevention.']
 ], a:5,
 k:'Topiramate for migraine prevention: Na channel blockade, GABA enhancement, carbonic anhydrase inhibition; weight loss, paresthesias, word-finding problems, kidney stones, metabolic acidosis, angle-closure glaucoma, teratogenic.'
},
{
 id:'ne181', s:'Neurology', d:'Anatomy',
 q:'A 38-year-old man is evaluated for double vision that began after he struck his head in a bicycle crash 1 week ago. He sees two images, one above the other and slightly tilted, which is worst when reading or walking down stairs. He has noticed that tilting his head to the left makes the double vision better. Temperature is 36.8 C, pulse 70/min, and blood pressure 124/78 mm Hg. The right eye sits slightly higher than the left in primary gaze. The vertical separation increases when he looks to the left and down, and when his head is tilted toward the right shoulder. Pupils are equal and reactive, there is no ptosis, and lateral gaze is full. The neurologist explains to the students that the affected nerve is the only cranial nerve to exit from the back of the brainstem, has the longest intracranial course, and crosses before leaving, making it vulnerable to head trauma. The students are asked which nerve and muscle are affected. He wore a helmet and did not lose consciousness. He has no headache, vomiting, or weakness. He has no history of eye problems or strabismus as a child, and he wears no glasses. He has started to hold his head tilted to one side. Laboratory studies are shown.',
 labs:[['Right hypertropia','Present in primary gaze'],['Worse on gaze','Left and down'],['Worse on head tilt','Toward right shoulder'],['Pupils','Equal and reactive'],['Ptosis','Absent'],['Abduction','Full'],['CT head','No hemorrhage'],['Glucose','94 mg/dL (70-100)'],['Hemoglobin A1c','5.3% (4.0-5.6)'],['Acetylcholine receptor antibody','Negative']],
 ask:'Which nerve and muscle are most likely affected?',
 c:[
  ['Left superior rectus muscle', 'This would cause the left eye to be lower.'],
  ['Medial longitudinal fasciculus', 'MLF lesions cause internuclear ophthalmoplegia.'],
  ['Right abducens nerve, lateral rectus muscle', 'CN VI palsy causes horizontal diplopia with abduction deficit.'],
  ['Right trochlear nerve, superior oblique muscle', 'Correct. The superior oblique (CN IV) depresses the eye in adduction and intorts it. Palsy causes hypertropia of the affected eye, vertical diplopia worse when looking down and toward the opposite side (reading, stairs) and on tilting the head toward the affected side; patients tilt the head away from the lesion to compensate. CN IV exits the dorsal midbrain, decussates, and has the longest intracranial course, so it is prone to trauma.'],
  ['Right oculomotor nerve, inferior rectus muscle', 'CN III palsy causes ptosis, mydriasis, and down-and-out eye.'],
  ['Left trochlear nerve, superior oblique muscle', 'The right eye is higher, so the right superior oblique is weak.'],
  ['Right oculomotor nerve, inferior oblique muscle', 'Inferior oblique weakness causes hypotropia in adduction.']
 ], a:3,
 k:'Trochlear (CN IV) palsy: superior oblique weakness, ipsilateral hypertropia, vertical diplopia worse looking down and away (stairs, reading) and with ipsilateral head tilt; head tilt away compensates; dorsal exit, decussates, long course, trauma.'
},
{
 id:'ne182', s:'Neurology', d:'Histology',
 q:'A 42-year-old woman is evaluated 6 months after surgical repair of a transected median nerve at the level of the elbow, caused by a deep laceration. She asks when she can expect feeling to return to her fingertips and strength to return to the muscles of her thumb. Temperature is 36.7 C, pulse 72/min, and blood pressure 118/74 mm Hg. A Tinel sign (tingling in the median distribution when tapping over the nerve) is present at mid-forearm, about 18 cm distal to the repair site, and has advanced steadily since surgery. The thenar muscles remain weak and atrophic, and the radial three and a half fingers remain numb. The hand surgeon explains to the students that the advancing Tinel sign marks the tips of regenerating axons, which grow at a fairly constant rate. He explains that this rate matches the speed of a transport system carrying structural proteins of the axon, rather than the faster system that moves membrane-bound vesicles. The students are asked to estimate the rate of regrowth and the motor responsible for the faster system. She is right-handed. Results are shown.',
 labs:[['Time since repair','6 months (about 180 days)'],['Tinel sign distance from repair','18 cm'],['Distance from repair to thenar muscles','About 30 cm'],['Thenar EMG','Denervation, no reinnervation yet'],['Median sensory response','Absent'],['Forearm flexor EMG','Early reinnervation potentials'],['Glucose','90 mg/dL (70-100)'],['Hemoglobin A1c','5.2% (4.0-5.6)'],['Vitamin B12','520 pg/mL (200-900)'],['TSH','1.7 uU/mL (0.4-4.0)']],
 ask:'Which statement best describes regeneration and axonal transport in this patient?',
 c:[
  ['Axons regrow at about 1 mm per day, matching slow axonal transport of cytoskeletal proteins; fast anterograde transport of vesicles uses kinesin on microtubules', 'Correct. The Tinel sign advanced 180 mm in 180 days, about 1 mm/day; the thenar muscles at 300 mm will need roughly 4 more months. Slow axonal transport (about 1 to 5 mm/day) carries neurofilaments, tubulin, and actin and sets the rate of regeneration. Fast anterograde transport (up to 400 mm/day) moves vesicles and mitochondria toward the plus ends of microtubules by kinesin; fast retrograde transport toward the soma uses dynein (route for rabies, HSV, tetanus toxin).'],
  ['Axons regrow at about 1 cm per day, driven by dynein', 'This overestimates regrowth; dynein moves cargo toward the cell body.'],
  ['Axons regrow at about 1 mm per day, matching fast retrograde transport by kinesin', 'Kinesin is anterograde; retrograde uses dynein.'],
  ['Regeneration rate is set by fast anterograde transport of vesicles', 'Slow transport of cytoskeletal proteins limits regrowth.'],
  ['Regenerating axons grow only in the central nervous system', 'Peripheral nerves regenerate; CNS axons regenerate poorly.'],
  ['Schwann cells transport proteins along the axon at 1 mm per day', 'Schwann cells guide regrowth but do not transport axonal proteins.'],
  ['Axons regrow at about 0.1 mm per day, driven by actin-myosin', 'Regeneration is faster, and myosin is not the main axonal motor.']
 ], a:0,
 k:'Axonal transport: slow (1-5 mm/day, cytoskeletal proteins) sets peripheral regeneration about 1 mm/day; fast anterograde (kinesin, plus end) vesicles; fast retrograde (dynein, minus end; rabies, HSV, tetanus toxin).'
},
{
 id:'ne183', s:'Neurology', d:'Physiology',
 q:'A 66-year-old man with long-standing, poorly controlled hypertension is brought to the emergency department with headache and blurred vision. He has not taken his medications for 2 weeks. Temperature is 36.9 C, pulse 88/min, and blood pressure 228/132 mm Hg. He is alert and oriented, without focal deficits. Fundoscopy shows flame hemorrhages and cotton-wool spots without papilledema. Creatinine is mildly elevated above his baseline. He is started on an intravenous infusion of a short-acting antihypertensive. The resident proposes lowering his blood pressure to 120/80 mm Hg within the first hour. The attending physician explains that this could cause a stroke and that the target is to lower mean arterial pressure by no more than about 25% in the first hours. She draws a graph to show the students how cerebral blood flow normally stays constant over a range of perfusion pressures and how this range has changed in this patient. He has smoked for 40 years and takes amlodipine, lisinopril, and hydrochlorothiazide when he remembers. He has no history of stroke. He drinks alcohol rarely and does not use cocaine or other drugs. The relevant values are shown.',
 labs:[['Blood pressure','228/132 mm Hg'],['Mean arterial pressure','164 mm Hg'],['Target MAP at 1 hour','About 125-130 mm Hg'],['Normal autoregulatory range (MAP)','About 60-150 mm Hg'],['Creatinine','1.6 mg/dL (baseline 1.2)'],['Urinalysis','Protein 1+, few red cells'],['Troponin I','0.02 ng/mL (less than 0.04)'],['Hemoglobin','14.0 g/dL (13.5-17.5)'],['Platelets','188,000/mm3 (150,000-400,000)'],['CT head','No hemorrhage']],
 ask:'Why is rapid lowering of his blood pressure to normal dangerous?',
 c:[
  ['The infusion causes cyanide toxicity in all patients', 'Cyanide toxicity occurs with prolonged nitroprusside use.'],
  ['Lowering blood pressure increases intracranial pressure', 'This is not the main danger.'],
  ['Chronic hypertension shifts the cerebral autoregulation curve to the right, so a normal pressure falls below his lower limit and cerebral blood flow drops', 'Correct. Cerebral autoregulation keeps blood flow nearly constant over a range of perfusion pressures by myogenic arteriolar constriction and dilation (plus metabolic factors). In chronic hypertension, arteriolar remodeling shifts the curve to the right, so both the lower and upper limits are higher. Abrupt lowering to normal can reduce flow below the new lower limit, causing ischemic stroke (also in kidneys and heart). Above the upper limit, breakthrough hyperperfusion causes hypertensive encephalopathy and PRES.'],
  ['Rapid lowering causes cerebral vasoconstriction through hypercapnia', 'PCO2 does not change with antihypertensives.'],
  ['Chronic hypertension shifts the curve to the left, so higher pressures are required', 'The curve shifts right.'],
  ['Cerebral blood flow depends mainly on cardiac output, which falls with treatment', 'Flow is regulated locally.'],
  ['Autoregulation is lost entirely in chronic hypertension', 'Autoregulation persists but is shifted.']
 ], a:2,
 k:'Cerebral autoregulation: constant flow over MAP about 60-150 (myogenic); chronic hypertension shifts curve right; lower MAP by no more than about 25% in first hours to avoid ischemia; above upper limit, hypertensive encephalopathy/PRES.'
},
{
 id:'ne184', s:'Neurology', d:'Pathology',
 q:'A 29-year-old woman is evaluated for blurred vision in her right eye with pain on eye movement for 5 days. Two years ago she had numbness of both legs that resolved after a month. She also notes that her symptoms worsen after a hot shower or exercise and improve when she cools down. Temperature is 36.8 C, pulse 72/min, and blood pressure 116/72 mm Hg. Visual acuity is 20/100 in the right eye, with reduced color vision and a relative afferent pupillary defect. The optic disc appears normal. There is mild hyperreflexia in the legs with a Babinski sign on the left. MRI shows multiple ovoid white matter lesions perpendicular to the lateral ventricles, some enhancing, and a lesion in the cervical spinal cord. Cerebrospinal fluid shows oligoclonal bands not present in serum. The neurologist explains to the students the pathology of the lesions, why heat worsens her symptoms, and why disability may accumulate over time. She has no other medical problems and takes no medications. Her maternal aunt has a neurologic condition that required infusion therapy. She grew up in Minnesota and has smoked for 10 years. Laboratory studies are shown.',
 labs:[['MRI brain','Periventricular ovoid lesions (Dawson fingers), some enhancing'],['MRI spine','Cervical cord lesion'],['CSF oligoclonal bands','Present (absent in serum)'],['CSF IgG index','Elevated'],['CSF leukocytes','6/mm3 (0-5)'],['CSF protein','44 mg/dL (15-45)'],['Aquaporin-4 antibody','Negative'],['MOG antibody','Negative'],['Vitamin B12','480 pg/mL (200-900)'],['Visual evoked potential, right','Delayed P100']],
 ask:'Which pathologic process best explains her lesions and the effect of heat?',
 c:[
  ['Viral infection of oligodendrocytes by JC virus', 'This causes PML in immunosuppressed patients.'],
  ['Antibodies against aquaporin-4 on astrocytes', 'This is neuromyelitis optica; the antibody is negative.'],
  ['Hereditary lysosomal enzyme deficiency destroying myelin', 'Leukodystrophies are symmetric and progressive.'],
  ['Primary axonal degeneration from mitochondrial mutation', 'Leber hereditary optic neuropathy is painless and lacks brain plaques.'],
  ['Autoreactive T cells and B cells cause perivenular inflammation with loss of myelin and oligodendrocytes; demyelinated axons conduct poorly and fail further with higher temperature', 'Correct. Multiple sclerosis plaques show perivenular lymphocytic and macrophage infiltration, demyelination with relative axonal preservation early, oligodendrocyte loss, and gliosis; chronic plaques have axonal loss, which drives progressive disability. Demyelinated axons have exposed internodes and redistributed sodium channels, so conduction is slow and fragile; heat shortens action potentials and causes conduction block (Uhthoff phenomenon). Lesions are disseminated in time and space; CSF shows intrathecal IgG (oligoclonal bands).'],
  ['Ischemic small-vessel disease of the white matter', 'This occurs in older patients with vascular risk factors.'],
  ['Copper deficiency causing myelopathy', 'Copper deficiency does not cause optic neuritis or periventricular lesions.']
 ], a:4,
 k:'MS: perivenular T/B-cell inflammation, demyelination, oligodendrocyte loss, gliosis, later axonal loss (progression); Dawson fingers, oligoclonal bands; Uhthoff (heat causes conduction block in demyelinated axons); NMO has AQP4 antibodies.'
},
{
 id:'ne185', s:'Neurology', d:'Pharmacology',
 q:'A 58-year-old man with migraine is evaluated for a better way to treat his attacks. He has had migraines with nausea and light sensitivity since his 20s, about four times a month. He used a triptan for years, but 1 year ago he had a myocardial infarction treated with a stent, and his cardiologist told him to stop the triptan. Over-the-counter analgesics provide little relief, and he wants to avoid opioids. Temperature is 36.8 C, pulse 64/min, and blood pressure 128/78 mm Hg. Neurologic examination is normal. The neurologist prescribes an oral drug for use at the onset of an attack. She explains to the students that during attacks, trigeminal sensory neurons release a peptide that dilates meningeal vessels and transmits pain, and that the new drug blocks the receptor for this peptide without constricting coronary arteries. She mentions that a monthly injectable antibody acting on the same pathway can be used for prevention. Laboratory studies are shown.',
 labs:[['Headache days per month','4'],['ECG','Old anterior Q waves, sinus rhythm'],['Ejection fraction','52%'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['ALT','26 U/L (7-56)'],['LDL cholesterol','62 mg/dL'],['Hemoglobin','14.4 g/dL (13.5-17.5)'],['Potassium','4.2 mEq/L (3.5-5.0)'],['Brain MRI','Normal'],['Current medications','Aspirin, clopidogrel, atorvastatin, metoprolol']],
 ask:'Which drug was most likely prescribed?',
 c:[
  ['Propranolol, a beta-blocker', 'Propranolol is preventive; he already takes metoprolol.'],
  ['Ergotamine, a vasoconstrictor', 'Ergots constrict vessels and are contraindicated.'],
  ['Erenumab, a CGRP receptor antibody given orally', 'Erenumab is an injectable preventive, not an oral acute drug.'],
  ['Oxycodone, an opioid', 'He wants to avoid opioids, and they are not recommended.'],
  ['Metoclopramide alone', 'Metoclopramide treats nausea and is an adjunct.'],
  ['Rizatriptan, a 5-HT1B/1D agonist', 'Triptans constrict coronary arteries and are contraindicated after MI.'],
  ['Ubrogepant, a calcitonin gene-related peptide receptor antagonist', 'Correct. CGRP released from trigeminal afferents causes meningeal vasodilation and pain transmission in migraine. Gepants (ubrogepant, rimegepant) are small-molecule CGRP receptor antagonists for acute treatment (rimegepant and atogepant also prevent) and do not cause vasoconstriction, so they are options when triptans (5-HT1B/1D agonists, coronary vasoconstriction) are contraindicated in coronary disease. Monoclonal antibodies against CGRP (fremanezumab, galcanezumab) or its receptor (erenumab) prevent migraine. Lasmiditan (5-HT1F) is another non-vasoconstrictor option.']
 ], a:6,
 k:'CGRP in migraine: trigeminal release causes vasodilation and pain; gepants (ubrogepant, rimegepant) receptor antagonists for acute use without vasoconstriction (OK in CAD); CGRP monoclonal antibodies prevent; triptans/ergots contraindicated in CAD.'
},
{
 id:'ps106', s:'Psychiatry', d:'Behavioral science',
 q:'A 15-year-old girl is brought to her pediatrician by her mother, who is worried about rapid changes in her behavior. Over the past year she has dyed her hair several colors, joined and quit three clubs, changed her friend group twice, and announced different career goals almost every month. She spends hours discussing questions such as who she really is and what she believes. She argues with her parents about rules but maintains good grades, sleeps and eats normally, and has close friends. She denies sadness, substance use, or self-harm, and says she feels mostly good but confused about what she wants. Temperature is 36.8 C, pulse 72/min, and blood pressure 108/66 mm Hg. Examination is normal. Screening questionnaires are within normal ranges. The pediatrician reassures the mother and explains to the students that this behavior reflects a normal psychosocial task of her developmental stage, describing the stage by the name of the theorist who proposed eight stages across the life span. Screening results are shown.',
 labs:[['PHQ-A score','3 (minimal)'],['GAD-7 score','4 (minimal)'],['CRAFFT substance screen','0'],['Suicide risk screen','Negative'],['School performance','Stable, good grades'],['Sleep','8-9 hours'],['Appetite','Normal'],['Peer relationships','Close friends'],['Family conflict','Arguments about rules'],['Self-harm','None']],
 ask:'Which psychosocial stage best describes her current developmental task?',
 c:[
  ['Initiative versus guilt', 'This applies to preschool children.'],
  ['Identity versus role confusion', 'Correct. Erikson stages: trust vs mistrust (0-1), autonomy vs shame and doubt (1-3), initiative vs guilt (3-6), industry vs inferiority (6-12), identity vs role confusion (adolescence: experimenting with roles, values, and appearance to form a coherent identity), intimacy vs isolation (young adulthood), generativity vs stagnation (middle age), and integrity vs despair (late life). Her experimentation with appearance, groups, and goals is normal adolescent identity formation.'],
  ['Industry versus inferiority', 'This applies to school-age children mastering skills.'],
  ['Autonomy versus shame and doubt', 'This applies to toddlers.'],
  ['Integrity versus despair', 'This applies to late adulthood.'],
  ['Generativity versus stagnation', 'This applies to middle adulthood.'],
  ['Intimacy versus isolation', 'This applies to young adults forming close relationships.']
 ], a:1,
 k:'Erikson: trust vs mistrust (0-1), autonomy vs shame (1-3), initiative vs guilt (3-6), industry vs inferiority (6-12), identity vs role confusion (adolescence), intimacy vs isolation, generativity vs stagnation, integrity vs despair.'
},
{
 id:'ps107', s:'Psychiatry', d:'Pharmacology',
 q:'A 72-year-old woman with severe major depressive disorder is admitted to the psychiatry unit. Over 6 weeks she has stopped eating and drinking, lost 8 kg, and stays in bed. She believes her insides are rotting and that she deserves to die. She has not responded to two antidepressants at adequate doses. Temperature is 36.7 C, pulse 98/min, and blood pressure 108/64 mm Hg. She is thin and dehydrated, with psychomotor slowing and very little speech. Mental status examination shows nihilistic delusions. She has no history of seizures, recent stroke, or brain tumor, and her cardiac evaluation is unremarkable. After discussion with the patient, who has decision-making capacity for the procedure, and her family, a treatment is chosen that works quickly in severe, psychotic, and treatment-resistant depression. It is given under brief general anesthesia with a muscle relaxant, two to three times weekly. The psychiatrist explains its most common lasting adverse effect to the family. She has had two prior depressive episodes that responded to medication, but trials of two antidepressants during this episode had no effect. She has no history of mania. She has hypertension and mild aortic stenosis. Her daughter is her health care proxy. Laboratory studies are shown.',
 labs:[['Sodium','148 mEq/L (136-145)'],['BUN','38 mg/dL (7-20)'],['Creatinine','1.3 mg/dL (0.6-1.1)'],['Albumin','3.0 g/dL (3.5-5.0)'],['TSH','2.0 uU/mL (0.4-4.0)'],['ECG','Sinus rhythm, normal intervals'],['Brain MRI','Mild small-vessel changes, no mass'],['PHQ-9 score','26 (severe)'],['Montreal Cognitive Assessment','Unable to complete'],['Weight loss','8 kg in 6 weeks']],
 ask:'Which adverse effect of this treatment is most common?',
 c:[
  ['Permanent seizure disorder', 'ECT does not cause epilepsy.'],
  ['Serotonin syndrome', 'This occurs with serotonergic drug combinations.'],
  ['Structural brain damage on MRI', 'ECT does not cause structural brain damage.'],
  ['Tardive dyskinesia', 'This is caused by long-term dopamine antagonists.'],
  ['Memory loss, especially retrograde amnesia for events around the treatment period, which usually improves over weeks to months', 'Correct. Electroconvulsive therapy induces a generalized seizure under anesthesia and muscle relaxation and is the most effective and rapid treatment for severe, psychotic, catatonic, or treatment-resistant depression, and for depression with suicidality or refusal to eat; it is safe in pregnancy and older adults. Common adverse effects: transient confusion, headache, and memory impairment (retrograde more than anterograde), usually improving. There are no absolute contraindications, but recent MI, stroke, or raised intracranial pressure increase risk.'],
  ['Agranulocytosis', 'This is linked to clozapine.'],
  ['Weight gain and diabetes', 'These occur with some antipsychotics.']
 ], a:4,
 k:'ECT: fastest, most effective for severe/psychotic/catatonic/treatment-resistant depression, suicidality, not eating; safe in pregnancy and elderly; adverse: transient confusion, headache, retrograde amnesia (improves); caution with raised ICP, recent MI or stroke.'
},
{
 id:'ps108', s:'Psychiatry', d:'Pathology',
 q:'A 34-year-old man with bipolar I disorder is brought to the emergency department by his sister, who found him standing motionless in his kitchen for hours. For 3 days he has not spoken, eaten, or drunk. Temperature is 37.4 C, pulse 104/min, and blood pressure 138/86 mm Hg. He stares fixedly, does not respond to questions, and maintains unusual postures for long periods. When the examiner raises his arm, it stays in the raised position, and there is mild resistance to passive movement that matches the force applied. He repeats a phrase spoken by the examiner. There is no fever, rigidity of the lead-pipe type, or recent antipsychotic exposure. Creatine kinase is mildly elevated. The psychiatrist explains to the students that this syndrome can occur with mood disorders, psychotic disorders, and medical illnesses, and describes a diagnostic and therapeutic test that often produces rapid improvement. Laboratory studies are shown.',
 labs:[['Creatine kinase','620 U/L (40-150)'],['Sodium','147 mEq/L (136-145)'],['BUN','32 mg/dL (7-20)'],['Creatinine','1.3 mg/dL (0.7-1.3)'],['Leukocytes','9,800/mm3 (4,500-11,000)'],['TSH','1.9 uU/mL (0.4-4.0)'],['Urine drug screen','Negative'],['Lithium level','Undetectable'],['CT head','Normal'],['Bush-Francis Catatonia Rating Scale','22']],
 ask:'Which is the most appropriate initial treatment?',
 c:[
  ['Intravenous lorazepam', 'Correct. Catatonia (stupor, mutism, staring, posturing, waxy flexibility, catalepsy, echolalia, echopraxia, negativism) occurs most often with mood disorders (especially bipolar), psychotic disorders, and medical conditions. A lorazepam challenge (often 1 to 2 mg IV) is both diagnostic and therapeutic, with rapid improvement in most patients; ECT is used if benzodiazepines fail or for malignant catatonia. Antipsychotics should be avoided initially because they may worsen catatonia or precipitate neuroleptic malignant syndrome. Supportive care addresses dehydration and DVT risk.'],
  ['Intravenous phenytoin', 'This is an antiseizure drug and is not indicated.'],
  ['Intramuscular haloperidol', 'High-potency antipsychotics may worsen catatonia or cause NMS.'],
  ['Observation until he speaks', 'Catatonia can be life threatening and requires treatment.'],
  ['Dantrolene', 'Dantrolene treats malignant hyperthermia.'],
  ['Oral lithium', 'Lithium is slow and does not treat acute catatonia.'],
  ['Physostigmine', 'Physostigmine treats anticholinergic toxicity.']
 ], a:0,
 k:'Catatonia: stupor, mutism, posturing, waxy flexibility, echolalia, negativism; often bipolar, psychotic, or medical illness; IV lorazepam is diagnostic and therapeutic; ECT if refractory or malignant; avoid antipsychotics initially (NMS).'
},
{
 id:'ps109', s:'Psychiatry', d:'Behavioral science',
 q:'A 58-year-old man was told 3 weeks ago that he has metastatic pancreatic cancer. At his first visit after the diagnosis, he insisted that the scans must belong to someone else and requested a second opinion. At his second visit, he shouted at the nurses for making him wait and said his doctors should have found the cancer earlier. Today, he tells the oncologist, "If I can just live long enough to walk my daughter down the aisle in June, I promise I will quit smoking and do everything you say." He is tearful at times but has been sleeping and eating. Temperature is 36.8 C, pulse 84/min, and blood pressure 126/78 mm Hg. He is thin and jaundiced. Mental status examination shows a sad but reactive affect, organized thinking, and no suicidal ideation. The oncologist explains to the students a well-known model of the emotional responses people may have to news of a terminal illness and notes that these responses do not always follow a fixed order. He is married and has two adult children. He worked as an engineer until his diagnosis and has no history of psychiatric illness. His wife says he has always been a private person who handles problems on his own. Relevant details are shown.',
 labs:[['Diagnosis','Metastatic pancreatic adenocarcinoma'],['Time since diagnosis','3 weeks'],['First visit response','Disbelief, second opinion'],['Second visit response','Anger at staff'],['Today','Offers promises for more time'],['Sleep','Adequate'],['Appetite','Reduced'],['Suicidal ideation','None'],['PHQ-9 score','8'],['Bilirubin, total','6.2 mg/dL (0.1-1.2)']],
 ask:'Which stage does his statement today best represent?',
 c:[
  ['Depression', 'He is sad at times, but his statement is an offer of a deal.'],
  ['Anger', 'Anger was seen at his second visit.'],
  ['Bargaining', 'Correct. The Kubler-Ross model describes denial (disbelief, seeking other opinions), anger (blaming staff or doctors), bargaining (promises in exchange for more time), depression (sadness, withdrawal), and acceptance (calm preparation). Stages may occur in any order, overlap, or recur. Recognizing them helps clinicians respond with empathy rather than reacting to anger or confronting denial abruptly.'],
  ['Sublimation', 'This is channeling impulses into constructive activity.'],
  ['Denial', 'Denial was seen at his first visit.'],
  ['Acceptance', 'Acceptance involves calm acknowledgment of death.'],
  ['Displacement', 'This is a defense mechanism of redirecting emotion to a safer target.']
 ], a:2,
 k:'Kubler-Ross responses to terminal illness: denial, anger, bargaining (promises for more time), depression, acceptance; not necessarily in order; respond with empathy.'
},
{
 id:'ps110', s:'Psychiatry', d:'Pharmacology',
 q:'A 52-year-old woman is evaluated after her husband found her in the kitchen at 3 AM cooking eggs, with no memory of the event the next morning. Two nights earlier, she had sent several text messages during the night that she does not remember. She began a new sleep medication 1 week ago for chronic insomnia and took it with a glass of wine on both nights. She has no prior sleepwalking. Temperature is 36.7 C, pulse 70/min, and blood pressure 122/76 mm Hg. Neurologic and mental status examinations are normal. The physician explains to the students that the drug is not a benzodiazepine in structure but binds a specific subunit site on the same receptor complex, has a short half-life, and has little anticonvulsant or muscle-relaxing effect. He stops the drug and explains that these complex behaviors are a boxed warning, and that the medication dose should be lower in women because of slower clearance. Cognitive behavioral therapy for insomnia is recommended. She has no history of sleepwalking or seizures. She drinks one glass of wine with dinner on most nights. She has no history of depression. Laboratory studies are shown.',
 labs:[['Insomnia duration','2 years'],['Insomnia Severity Index','19 (moderate)'],['Alcohol use','1-2 glasses wine nightly'],['TSH','2.2 uU/mL (0.4-4.0)'],['Ferritin','78 ng/mL (24-336)'],['AST','24 U/L (10-40)'],['ALT','20 U/L (7-56)'],['Apnea-hypopnea index (prior study)','3 events/h (less than 5)'],['PHQ-9 score','5'],['Urine drug screen','Positive for the prescribed drug only']],
 ask:'Which drug was most likely prescribed, and what is its mechanism?',
 c:[
  ['Phenobarbital, which prolongs chloride channel opening', 'Barbiturates are not used for insomnia.'],
  ['Trazodone, a serotonin antagonist and reuptake inhibitor', 'Trazodone may cause priapism and orthostasis.'],
  ['Triazolam, a benzodiazepine', 'Triazolam is a benzodiazepine, not a structurally distinct drug.'],
  ['Zolpidem, a nonbenzodiazepine that binds the benzodiazepine site of GABA-A receptors containing the alpha-1 subunit', 'Correct. Z-drugs (zolpidem, zaleplon, eszopiclone) act at the benzodiazepine site of GABA-A receptors with selectivity for alpha-1 (BZ1) subunits, mainly sedative with little anxiolytic, anticonvulsant, or muscle-relaxant effect. They have short half-lives and are reversed by flumazenil. Boxed warning: complex sleep behaviors (sleepwalking, sleep-driving, cooking) with amnesia, increased by alcohol. Women need lower zolpidem doses. CBT-I is first-line for chronic insomnia.'],
  ['Diphenhydramine, an H1 antagonist', 'Diphenhydramine is anticholinergic and not a GABA-A drug.'],
  ['Ramelteon, a melatonin receptor agonist', 'Ramelteon acts on MT1/MT2 receptors and does not cause complex sleep behaviors.'],
  ['Suvorexant, an orexin receptor antagonist', 'Suvorexant blocks orexin receptors.']
 ], a:3,
 k:'Zolpidem (Z-drugs): nonbenzodiazepine at GABA-A BZ site, alpha-1 selective; sedative, short half-life, flumazenil reverses; complex sleep behaviors with amnesia (boxed warning), worse with alcohol; lower dose in women; CBT-I first line.'
},
{
 id:'ps111', s:'Psychiatry', d:'Pathology',
 q:'A 31-year-old woman is evaluated because she has not left her apartment except for brief trips with her partner for 8 months. Two years ago she had a sudden episode of racing heart, chest tightness, and a sense of doom on a crowded train. Since then she has avoided trains, buses, shopping malls, movie theaters, and standing in lines because she fears she would not be able to escape or get help if she felt faint or panicky. She works from home and has her groceries delivered. She is distressed by how small her world has become. Temperature is 36.8 C, pulse 84/min, and blood pressure 118/74 mm Hg. Examination is normal. Mental status examination shows an anxious affect without psychotic features or depressive symptoms. Thyroid testing and an ECG are normal. The psychiatrist explains the diagnosis to the students, noting that it can occur with or without panic disorder, and recommends first-line treatments. Screening results are shown.',
 labs:[['Duration of avoidance','8 months'],['Situations feared','Public transit, malls, theaters, lines, outside home alone'],['Reason for fear','Escape difficult or help unavailable'],['Panic attacks, past month','1'],['PHQ-9 score','6'],['GAD-7 score','12'],['TSH','1.7 uU/mL (0.4-4.0)'],['ECG','Normal sinus rhythm'],['Urine drug screen','Negative'],['Alcohol use','None']],
 ask:'Which diagnosis and first-line treatment are most appropriate?',
 c:[
  ['Paranoid personality disorder; antipsychotic', 'She has no pervasive distrust.'],
  ['Posttraumatic stress disorder; prazosin', 'There was no traumatic event.'],
  ['Avoidant personality disorder; psychodynamic therapy', 'Avoidant personality involves fear of rejection and inadequacy.'],
  ['Social anxiety disorder; propranolol before events', 'Her fear is of being trapped, not of scrutiny by others.'],
  ['Generalized anxiety disorder; buspirone', 'Her anxiety is focused on situations, with avoidance.'],
  ['Agoraphobia; cognitive behavioral therapy with graded exposure and an SSRI', 'Correct. Agoraphobia is fear or avoidance of at least two situations (public transport, open spaces, enclosed places, crowds or lines, being outside home alone) because escape might be difficult or help unavailable, lasting 6 months or more. It may coexist with panic disorder (diagnosed separately). First-line treatment: CBT with in vivo exposure and SSRIs or SNRIs; benzodiazepines only short term.'],
  ['Specific phobia of trains; exposure therapy alone', 'Her fear involves many situations, not a single object.']
 ], a:5,
 k:'Agoraphobia: fear/avoidance of 2 or more situations (transit, open/enclosed spaces, crowds, outside alone) because escape or help is hard, 6 months or more; with or without panic disorder; CBT with exposure plus SSRI/SNRI.'
},
{
 id:'ms140', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 64-year-old woman with polymyalgia rheumatica has taken prednisone for 14 months, starting at 15 mg daily and now tapered to 7.5 mg daily. Her shoulder and hip stiffness have resolved. She now presents with sudden severe mid-back pain that began when she lifted a bag of groceries. She is postmenopausal and has not taken calcium, vitamin D, or other bone medications. Temperature is 36.8 C, pulse 80/min, and blood pressure 136/82 mm Hg. She has round facies and thin skin with bruises. There is point tenderness over the T11 spinous process without neurologic deficits. Radiographs show a new wedge compression fracture of T11. Bone density testing shows osteoporosis at the spine. The rheumatologist explains to the students the main mechanism by which glucocorticoids weaken bone, notes that fracture risk rises within the first months of therapy, and starts a bisphosphonate with calcium and vitamin D. Laboratory studies are shown.',
 labs:[['Lumbar spine T-score','-2.9'],['Femoral neck T-score','-2.1'],['Calcium','9.2 mg/dL (8.5-10.2)'],['25-hydroxyvitamin D','18 ng/mL (30-100)'],['PTH','62 pg/mL (10-65)'],['Alkaline phosphatase','88 U/L (40-130)'],['Serum osteocalcin','Low'],['Urine calcium','Elevated'],['ESR','12 mm/h (0-30)'],['Glucose','128 mg/dL (70-100)']],
 ask:'Which mechanism is mainly responsible for glucocorticoid-induced bone loss?',
 c:[
  ['Increased renal 1-alpha-hydroxylase activity raising calcitriol', 'Glucocorticoids reduce calcium absorption.'],
  ['Increased growth hormone secretion', 'Glucocorticoids reduce growth hormone and IGF-1 effects.'],
  ['Mineralization defect from vitamin D deficiency alone', 'Osteomalacia features (high alkaline phosphatase, low phosphate) are absent.'],
  ['Direct stimulation of PTH secretion causing high-turnover bone loss', 'PTH is not the main driver.'],
  ['Increased estrogen production', 'Glucocorticoids may lower sex steroids.'],
  ['Inhibition of osteoclasts causing brittle bone', 'Osteoclast inhibition is the action of bisphosphonates and denosumab.'],
  ['Suppression of osteoblast formation and function with increased osteoblast and osteocyte apoptosis', 'Correct. Glucocorticoids mainly decrease bone formation: they inhibit osteoblast differentiation (reduced Wnt signaling, more sclerostin and Dkk-1), promote osteoblast and osteocyte apoptosis (low osteocalcin), and transiently increase resorption (more RANKL, less OPG). They also reduce intestinal calcium absorption and increase urinary calcium. Fracture risk rises within 3 to 6 months, especially in the spine (trabecular bone), even at doses of 2.5 to 7.5 mg prednisone. Prevent with calcium, vitamin D, and bisphosphonates; avascular necrosis is another skeletal complication.']
 ], a:6,
 k:'Glucocorticoid-induced osteoporosis: mainly reduced osteoblast formation and increased osteoblast/osteocyte apoptosis, plus transient increased resorption and reduced calcium absorption; early vertebral fractures; calcium, vitamin D, bisphosphonate; AVN risk.'
},
{
 id:'ms141', s:'Musculoskeletal', d:'Immunology',
 q:'A 26-year-old woman is evaluated for joint pain, fatigue, and a facial rash for 3 months. The rash worsens in sunlight and spares the folds next to her nose. She also has painless ulcers on the roof of her mouth and swelling of both hands. Temperature is 37.8 C, pulse 92/min, and blood pressure 138/86 mm Hg. There is an erythematous rash over both cheeks and the bridge of the nose, palatal ulcers, and synovitis of the wrists and small joints of the hands. Urinalysis shows protein and red cells. Laboratory studies show a positive antinuclear antibody and two highly specific autoantibodies. The rheumatologist explains to the students that one specific antibody fluctuates with disease activity, especially kidney involvement, and that the other remains positive regardless of activity because it targets a protein complex involved in processing messenger RNA in the nucleus. The students are asked to identify the target of this second antibody. She has had two miscarriages in the past 3 years. She takes no medications except an oral contraceptive. Her mother has hypothyroidism. She has noticed that her fingers turn white and then blue when exposed to cold, and she has had some patchy hair loss. Laboratory studies are shown.',
 labs:[['Antinuclear antibody','1:1,280, speckled and homogeneous'],['Anti-dsDNA','480 IU/mL (less than 30)'],['Anti-Smith antibody','Positive'],['Anti-U1 RNP','Positive'],['C3','52 mg/dL (90-180)'],['C4','6 mg/dL (10-40)'],['Urine protein to creatinine ratio','1.4 (less than 0.2)'],['Creatinine','1.1 mg/dL (0.6-1.1)'],['Platelets','108,000/mm3 (150,000-400,000)'],['Anti-histone antibody','Negative']],
 ask:'Which target is recognized by the antibody that remains stable regardless of disease activity?',
 c:[
  ['Histone proteins', 'Anti-histone antibodies suggest drug-induced lupus.'],
  ['Core proteins of small nuclear ribonucleoproteins that make up the spliceosome', 'Correct. Anti-Smith antibodies target the Sm core proteins of snRNPs (U1, U2, U4/U6, U5) that form the spliceosome for pre-mRNA splicing; they are highly specific for SLE but do not track activity. Anti-dsDNA antibodies are also specific and their titers, with low C3/C4, track activity, especially lupus nephritis. ANA is sensitive but not specific. Anti-U1 RNP alone suggests mixed connective tissue disease; anti-histone suggests drug-induced lupus.'],
  ['Centromere proteins', 'Anticentromere suggests limited systemic sclerosis.'],
  ['Ro (SSA) ribonucleoprotein', 'Anti-Ro occurs in Sjogren syndrome and neonatal lupus.'],
  ['Double-stranded DNA', 'Anti-dsDNA tracks disease activity.'],
  ['Histidyl-tRNA synthetase', 'Anti-Jo-1 suggests antisynthetase syndrome.'],
  ['Topoisomerase I', 'Anti-Scl-70 suggests diffuse systemic sclerosis.']
 ], a:1,
 k:'SLE antibodies: ANA sensitive; anti-dsDNA specific, tracks activity/nephritis with low C3/C4; anti-Smith (snRNP Sm proteins, spliceosome) specific, stable; anti-histone drug-induced; anti-U1 RNP MCTD.'
},
{
 id:'ms142', s:'Musculoskeletal', d:'Microbiology',
 q:'A 16-year-old boy from Connecticut is evaluated for a swollen right knee for 3 weeks. He has had two similar episodes of knee swelling over the past 4 months, each lasting a few weeks. Last summer he hiked in wooded areas and remembers an expanding red rash on his thigh with central clearing, which faded without treatment. He has no fever, back pain, urethral discharge, or diarrhea. Temperature is 37.1 C, pulse 76/min, and blood pressure 118/72 mm Hg. The right knee has a large effusion with mild warmth, but he can bear weight and has only moderate pain. Other joints are normal. There is no rash or facial weakness. Arthrocentesis yields cloudy fluid; Gram stain and culture are negative. Serologic testing is ordered. The physician explains to the students the organism, its vector, and the recommended treatment. Laboratory studies are shown.',
 labs:[['Synovial leukocytes','24,000/mm3, 70% neutrophils'],['Synovial Gram stain','No organisms'],['Synovial culture','No growth'],['Crystals','None'],['Lyme ELISA','Positive'],['Western blot IgG','Positive, 7 of 10 bands'],['Synovial PCR','Positive for Borrelia DNA'],['ESR','34 mm/h (0-15)'],['ECG','Normal PR interval'],['HLA-B27','Negative']],
 ask:'Which treatment is most appropriate?',
 c:[
  ['Colchicine for gout', 'No crystals are present.'],
  ['Observation only', 'Untreated Lyme arthritis may persist.'],
  ['Oral doxycycline for 28 days', 'Correct. Lyme arthritis is a late manifestation of Borrelia burgdorferi (spirochete transmitted by Ixodes scapularis ticks, northeastern and upper Midwest US), presenting months after erythema migrans as intermittent or persistent large-joint (usually knee) monoarthritis with large effusions, often out of proportion to pain. Serology (two-tier) and synovial PCR support the diagnosis. Treat with oral doxycycline (or amoxicillin) for 28 days; IV ceftriaxone is used for refractory arthritis or neurologic disease.'],
  ['Intravenous vancomycin for septic arthritis', 'Culture is negative and the course is chronic.'],
  ['Arthroscopic synovectomy as first-line therapy', 'Surgery is reserved for refractory cases.'],
  ['Methotrexate for juvenile idiopathic arthritis', 'Lyme serology and PCR are positive.'],
  ['Ceftriaxone plus azithromycin for gonococcal arthritis', 'He has no urethritis or skin pustules.']
 ], a:2,
 k:'Lyme arthritis: Borrelia burgdorferi (Ixodes tick), months after erythema migrans; intermittent large-joint monoarthritis (knee) with big effusion; two-tier serology, synovial PCR; doxycycline 28 days (IV ceftriaxone if refractory or neuro).'
},
{
 id:'ms143', s:'Musculoskeletal', d:'Anatomy',
 q:'A 61-year-old woman with osteoarthritis of the right knee is evaluated for sudden pain and swelling of her right calf that began yesterday while gardening. For several months she had noticed fullness behind the knee that increased with activity. Temperature is 36.9 C, pulse 84/min, and blood pressure 132/78 mm Hg. The right calf is swollen and tender, with bruising near the medial ankle (crescent sign). The knee has a small effusion with crepitus. Compression ultrasound of the leg veins shows no thrombus. Ultrasound of the posterior knee shows a fluid collection communicating with the joint through a narrow neck between two structures on the medial side of the popliteal fossa, with fluid tracking down into the calf between muscle layers. The physician explains to the students the anatomy of this cyst and why its rupture mimics a common vascular emergency. She explains that treating the underlying knee disease usually controls it. She takes naproxen occasionally for knee pain. She has no history of blood clots, recent travel, or surgery, and she does not take hormone therapy. She has not had fever or chills. She walks with a slight limp because of knee pain. Laboratory studies are shown.',
 labs:[['Venous compression ultrasound','No deep vein thrombosis'],['Popliteal ultrasound','Ruptured cyst with neck to joint'],['Calf fluid','Tracking along medial gastrocnemius'],['D-dimer','Mildly elevated'],['Knee radiograph','Medial joint space narrowing, osteophytes'],['Leukocytes','8,400/mm3 (4,500-11,000)'],['C-reactive protein','1.1 mg/dL (less than 0.5)'],['Uric acid','5.2 mg/dL (2.5-6.0)'],['Rheumatoid factor','Negative'],['Platelets','262,000/mm3 (150,000-400,000)']],
 ask:'Between which structures does this cyst typically arise?',
 c:[
  ['The popliteal artery and popliteal vein', 'A cyst between vessels would be an aneurysm or vascular lesion.'],
  ['The iliotibial band and the lateral femoral condyle', 'This is the site of iliotibial band friction.'],
  ['The patellar tendon and the tibial tuberosity', 'This is the location of the deep infrapatellar bursa.'],
  ['The soleus and the tibialis posterior', 'These are deep calf muscles distal to the fossa.'],
  ['The lateral head of the gastrocnemius and the biceps femoris tendon', 'The bursa is on the medial side.'],
  ['The sartorius, gracilis, and semitendinosus insertions', 'This is the pes anserine bursa on the medial tibia.'],
  ['The medial head of the gastrocnemius and the semimembranosus tendon', 'Correct. A popliteal (Baker) cyst is distension of the gastrocnemius-semimembranosus bursa, which communicates with the knee joint through a valve-like opening between the medial head of the gastrocnemius and the semimembranosus. Joint effusions from osteoarthritis, rheumatoid arthritis, or meniscal tears fill it. Rupture releases fluid into the calf, causing pain, swelling, and ecchymosis that mimics DVT (pseudothrombophlebitis); ultrasound distinguishes them. The popliteal fossa is bounded by biceps femoris (superolateral), semimembranosus/semitendinosus (superomedial), and the two gastrocnemius heads (inferior), and contains the tibial nerve, popliteal vein, and artery (superficial to deep).']
 ], a:6,
 k:'Baker (popliteal) cyst: gastrocnemius-semimembranosus bursa between medial gastrocnemius head and semimembranosus, fills from knee effusion (OA, RA); rupture mimics DVT; popliteal fossa: tibial nerve, vein, artery superficial to deep.'
},
{
 id:'ms144', s:'Musculoskeletal', d:'Histology',
 q:'A 5-year-old boy is evaluated for short stature and an unusually large head with a soft spot that has not closed. His mother says he can bring his shoulders together in front of his chest, which delights his classmates. His father has a similar head shape, missing teeth, and also can touch his shoulders together. Temperature is 36.8 C, pulse 96/min, and blood pressure 98/60 mm Hg. Height is at the 5th percentile. He has frontal bossing, a widely open anterior fontanelle, hypertelorism, and delayed eruption of permanent teeth with extra teeth seen on dental radiographs. Chest radiograph shows absent lateral portions of both clavicles. Skull radiographs show wide sutures and many small bones within them. Long bones appear normal in length. Genetic testing identifies a heterozygous loss-of-function mutation in a transcription factor required for osteoblast differentiation. The endocrinologist explains to the students why the bones most affected are those that form by one particular process. He was born at term after an uncomplicated pregnancy and has met his developmental milestones on time. His hearing is normal, and he does well in kindergarten. His father had several dental surgeries as a child to remove extra teeth and has narrow, sloping shoulders. Laboratory studies are shown.',
 labs:[['Height','5th percentile'],['Anterior fontanelle','Open, 4 cm'],['Clavicles','Lateral portions absent'],['Skull radiograph','Wide sutures, wormian bones'],['Dental radiograph','Supernumerary teeth, delayed eruption'],['Calcium','9.6 mg/dL (8.8-10.8)'],['Phosphate','5.0 mg/dL (4.0-5.6)'],['Alkaline phosphatase','Low-normal'],['Gene','RUNX2, heterozygous loss of function'],['Father','Similar features']],
 ask:'Why are the skull and clavicles most affected in this disorder?',
 c:[
  ['Membranous bones contain no osteoblasts at any stage', 'Osteoblasts form directly from mesenchyme in membranous bones.'],
  ['These bones form by intramembranous ossification, in which mesenchymal cells differentiate directly into osteoblasts, a step that requires RUNX2', 'Correct. Intramembranous ossification (flat skull bones, parts of the clavicle, mandible) converts mesenchyme directly into osteoblasts that lay down woven bone without a cartilage model; RUNX2 (CBFA1) is the master regulator of osteoblast differentiation. Cleidocranial dysplasia (autosomal dominant RUNX2 haploinsufficiency) causes absent or hypoplastic clavicles, delayed closure of fontanelles and sutures with wormian bones, and dental anomalies. Endochondral ossification (long bones, vertebrae, base of skull) replaces a hyaline cartilage model and is disrupted in achondroplasia (FGFR3).'],
  ['Type I collagen is defective in these bones', 'Collagen defects cause osteogenesis imperfecta with fractures and blue sclerae.'],
  ['These bones form by endochondral ossification from a cartilage template', 'Long bones form by endochondral ossification and are near normal here.'],
  ['Mineralization fails because of vitamin D deficiency', 'Calcium and phosphate are normal.'],
  ['These bones lack osteoclasts, so they cannot remodel', 'Osteoclast failure causes osteopetrosis.'],
  ['Growth plate chondrocytes proliferate excessively', 'Chondrocyte proliferation relates to endochondral growth.']
 ], a:1,
 k:'Intramembranous ossification (flat skull bones, clavicle, mandible): mesenchyme directly to osteoblasts (RUNX2); cleidocranial dysplasia (AD RUNX2): absent clavicles, open fontanelles, wormian bones, supernumerary teeth; endochondral (long bones) via cartilage model.'
},
{
 id:'ms145', s:'Musculoskeletal', d:'Physiology',
 q:'A 66-year-old man is evaluated for back pain, fatigue, and constipation for 3 months. He has lost 4 kg. Temperature is 36.8 C, pulse 88/min, and blood pressure 132/80 mm Hg. He has pallor and tenderness over several thoracic and lumbar spinous processes. Skeletal survey shows multiple sharply defined lytic lesions in the skull, spine, and pelvis, without surrounding sclerosis. A bone scan performed earlier at another hospital was reported as nearly normal. Serum protein electrophoresis shows a monoclonal spike, and bone marrow biopsy shows sheets of plasma cells. The hematologist explains to the students that the tumor cells release factors that increase a membrane protein on marrow stromal cells which binds its receptor on osteoclast precursors, while decreasing its decoy receptor, and also secrete a protein that blocks osteoblast differentiation. She explains why this combination produces purely lytic lesions that are poorly seen on bone scan, and plans therapy including a monoclonal antibody against the membrane protein. He has no history of cancer. He takes no medications other than occasional acetaminophen for back pain. He has had two episodes of pneumonia in the past 6 months. He has noticed foamy urine and increased thirst over the past several weeks. Laboratory studies are shown.',
 labs:[['Calcium','12.4 mg/dL (8.5-10.2)'],['Total protein','9.6 g/dL (6.0-8.3)'],['Albumin','3.2 g/dL (3.5-5.0)'],['Creatinine','1.8 mg/dL (0.7-1.3)'],['Hemoglobin','9.2 g/dL (13.5-17.5)'],['M-protein','IgG kappa, 4.2 g/dL'],['PTH','8 pg/mL (10-65)'],['Alkaline phosphatase','82 U/L (40-130)'],['Bone marrow plasma cells','48%'],['Bone scan','Nearly normal']],
 ask:'Which mechanism best explains his bone lesions and their appearance on bone scan?',
 c:[
  ['Osteoblastic metastases from prostate cancer', 'Prostate metastases are sclerotic and bone scan positive.'],
  ['Osteomalacia from phosphate wasting', 'The lesions are lytic, not a mineralization defect.'],
  ['Increased osteoprotegerin blocks osteoclasts', 'OPG is decreased.'],
  ['Increased RANKL and decreased osteoprotegerin activate osteoclasts, while tumor-derived DKK1 suppresses osteoblasts, so there is resorption without new bone formation', 'Correct. In multiple myeloma, plasma cells and stroma increase RANKL and reduce OPG (the decoy receptor), driving osteoclast formation (also MIP-1 alpha, IL-6). DKK1 and sclerostin block Wnt signaling and osteoblast differentiation, so lesions are purely lytic, alkaline phosphatase is normal, and bone scans (which detect osteoblastic activity) miss them; use skeletal survey, CT, or MRI. Hypercalcemia with low PTH results. Treatments include denosumab (anti-RANKL) or bisphosphonates.'],
  ['Vitamin D excess from tumor 1-alpha-hydroxylase', 'This occurs in lymphoma and granulomatous disease.'],
  ['Increased PTH secretion drives osteoclast activity', 'PTH is suppressed.'],
  ['Tumor cells produce PTH-related peptide, raising alkaline phosphatase', 'This is typical of squamous cell carcinomas; ALP is normal.']
 ], a:3,
 k:'Myeloma bone disease: RANKL up, OPG down (osteoclast activation), DKK1 blocks osteoblasts; purely lytic lesions, normal ALP, negative bone scan; hypercalcemia with low PTH; denosumab or bisphosphonates.'
},
{
 id:'ms146', s:'Musculoskeletal', d:'Pathology',
 q:'A 32-year-old man is evaluated after radiographs taken for a jammed finger showed an incidental lesion in the proximal phalanx of his left index finger. He has had no pain before the injury. Temperature is 36.7 C, pulse 70/min, and blood pressure 122/76 mm Hg. There is mild tenderness of the injured finger without deformity. Radiographs show a well-defined, central, lytic lesion in the medullary cavity of the phalanx with a thin intact cortex and stippled, ring-and-arc calcifications. There is a small nondisplaced fracture through the lesion. Biopsy is performed during treatment of the fracture and shows lobules of mature hyaline cartilage with bland chondrocytes in lacunae, without atypia. The orthopedic surgeon explains to the students the nature of this lesion, and that patients with many such lesions throughout the skeleton, especially with soft tissue vascular tumors, have a much higher risk of malignant transformation. He also mentions the genetic changes found in these tumors. Laboratory studies are shown.',
 labs:[['Radiograph','Central lytic lesion, ring-and-arc calcification'],['Cortex','Thin, intact, pathologic fracture'],['Periosteal reaction','None'],['Biopsy','Lobules of benign hyaline cartilage'],['Mitoses','None'],['IDH1 mutation in tumor','Present'],['Calcium','9.4 mg/dL (8.5-10.2)'],['Alkaline phosphatase','74 U/L (40-130)'],['ESR','8 mm/h (0-15)'],['Other lesions on survey','None']],
 ask:'Which statement best describes this lesion?',
 c:[
  ['Enchondroma, a benign intramedullary cartilage tumor most common in the small bones of the hands, with high malignant risk when multiple (Ollier disease or Maffucci syndrome)', 'Correct. Enchondromas are benign hyaline cartilage tumors in the medullary cavity, most often in the hands and feet, often found incidentally or after pathologic fracture, with ring-and-arc calcifications. Somatic IDH1/IDH2 mutations are common. Multiple enchondromas (Ollier disease) or with hemangiomas (Maffucci syndrome) carry a high risk of chondrosarcoma. Solitary hand lesions rarely transform; pain or growth in a large central lesion suggests chondrosarcoma.'],
  ['Osteochondroma, a cartilage-capped bony outgrowth', 'Osteochondromas project from the bone surface.'],
  ['Fibrous dysplasia with ground-glass matrix', 'Fibrous dysplasia has woven bone, not cartilage.'],
  ['Osteoid osteoma with a radiolucent nidus', 'Osteoid osteoma causes night pain relieved by NSAIDs.'],
  ['Unicameral bone cyst with a fallen fragment', 'Simple cysts contain fluid, not cartilage.'],
  ['Chondrosarcoma, a malignant cartilage tumor of the hand', 'There is no atypia, cortical destruction, or soft tissue mass.'],
  ['Giant cell tumor with soap-bubble appearance', 'GCT occurs at the epiphysis of long bones.']
 ], a:0,
 k:'Enchondroma: benign medullary hyaline cartilage, hands/feet, ring-and-arc calcification, pathologic fracture; IDH1/2 mutations; multiple (Ollier, Maffucci with hemangiomas) high chondrosarcoma risk.'
},
{
 id:'sk98', s:'Skin', d:'Histology',
 q:'A 26-year-old man comes to the clinic because of bothersome body odor that began in his teens and has worsened since he started a job that requires heavy physical work outdoors. He showers twice a day and uses an antiperspirant, but by midafternoon his shirts are stained yellow in the armpits and coworkers have commented on the smell. He also reports that his palms become drenched with sweat during job interviews and when he is nervous, so that papers become wet when he handles them. He has no fevers, weight loss, palpitations, or night sweats. He takes no medications. Temperature is 36.9 C, pulse 74/min, and blood pressure 122/78 mm Hg. The axillae have a musky odor but no rash, erythema, or nodules. The palms are visibly moist. Thyroid examination is normal. A dermatology resident takes a punch biopsy of axillary skin for a teaching conference and compares it with a biopsy of palmar skin taken from another patient. The axillary specimen shows large coiled glands in the deep dermis and subcutis with wide lumens, lined by cells with apical cytoplasmic blebs that pinch off into the lumen, and ducts that open into hair follicles. The palmar specimen shows small coiled glands with narrow lumens whose ducts spiral through the epidermis to open directly onto the skin surface. Laboratory studies are shown.',
 labs:[['TSH','1.8 microU/mL (0.5-4.5)'],['Free T4','1.2 ng/dL (0.9-1.7)'],['Glucose, fasting','88 mg/dL (70-99)'],['Hemoglobin','15.2 g/dL (13.5-17.5)'],['Leukocyte count','6,800/mm3 (4,500-11,000)'],['Sodium','140 mEq/L (136-145)'],['Axillary biopsy','Large deep glands, wide lumen, apical blebs, open into follicles'],['Palmar biopsy','Small coiled glands, narrow lumen, open onto surface'],['Gram stain of axillary sweat','Mixed gram-positive flora'],['Fungal stain','Negative']],
 ask:'Which feature best explains why the axillary glands, unlike the palmar glands, produce body odor?',
 c:[
  ['Apocrine gland ducts reabsorb sodium and chloride, concentrating the sweat', 'Duct reabsorption of NaCl through CFTR and ENaC is the key function of eccrine ducts and is defective in cystic fibrosis.'],
  ['Apocrine glands are innervated by sympathetic cholinergic fibers acting on M3 receptors', 'That describes eccrine glands. Apocrine glands respond mainly to adrenergic stimulation and circulating catecholamines, as in emotional stress.'],
  ['Axillary odor arises from fungal colonization of the hair shaft', 'Fungal stains are negative; odor comes from bacterial breakdown of apocrine secretion.'],
  ['Apocrine glands are present from birth and respond to thermal stimuli', 'Apocrine glands become functional at puberty under androgen influence and are not thermoregulatory.'],
  ['Axillary glands use holocrine secretion in which whole cells disintegrate', 'Holocrine secretion is the mode of sebaceous glands, not apocrine sweat glands.'],
  ['Apocrine glands secrete a protein- and lipid-rich product into hair follicles that skin bacteria break down into odorous compounds', 'Correct. Apocrine glands (axilla, areola, anogenital skin) become active at puberty, are larger with wide lumens, empty into the hair follicle above the sebaceous duct, and secrete a viscous fluid rich in proteins and lipids. The fluid is odorless when secreted; resident bacteria (corynebacteria, staphylococci) metabolize it into volatile fatty acids and thioalcohols that smell. Eccrine glands (palms, soles, forehead, everywhere) open directly onto the skin, secrete a watery hypotonic fluid for thermoregulation, and are sympathetic but cholinergic (muscarinic M3), which is why palmar hyperhidrosis responds to anticholinergics or botulinum toxin.'],
  ['Eccrine glands of the axilla secrete urea that is converted to ammonia', 'Eccrine sweat is mostly water and salt and contributes little to odor.']
 ], a:5,
 k:'Apocrine glands open into hair follicles, become active at puberty, and make a protein-lipid secretion that bacteria turn into odor; eccrine glands open onto the skin, make watery sweat, and are sympathetic cholinergic.'
},
{
 id:'sk99', s:'Skin', d:'Pathology',
 q:'A 16-year-old boy is brought to the clinic by his mother because of worsening facial blemishes over the past 2 years. He is embarrassed to go to school and has started avoiding photographs. He has tried several over-the-counter washes without lasting improvement. He has no other medical problems and takes no medications or supplements. He does not use anabolic steroids. He plays basketball and often wears a headband. Temperature is 36.8 C, pulse 70/min, and blood pressure 118/72 mm Hg. Examination of the forehead, nose, and chin shows many 1-2 mm skin-colored papules with closed central pores and several dark-topped open pores. There are also scattered red papules and a few small pustules on the cheeks, but no nodules, cysts, or scars. The chest and back show a few similar lesions. There is no hirsutism or other sign of androgen excess. Expression of a dark-topped lesion yields a plug of keratinous material. The physician explains that the earliest lesion in this disorder forms before any bacteria or inflammation are involved, and that understanding it guides the choice of first-line topical therapy. Laboratory studies, obtained for another reason, are shown.',
 labs:[['Total testosterone','520 ng/dL (age-appropriate)'],['DHEA-S','Normal for age'],['Hemoglobin','14.8 g/dL (13.5-17.5)'],['Leukocyte count','7,200/mm3 (4,500-11,000)'],['ALT','18 U/L (10-40)'],['Glucose, fasting','84 mg/dL (70-99)'],['Lesion type, forehead','Open and closed comedones'],['Lesion type, cheeks','Inflammatory papules, few pustules'],['Nodules or cysts','None'],['Scarring','None']],
 ask:'Which process is the first step in the formation of the open and closed comedones seen in this patient?',
 c:[
  ['Eccrine duct occlusion by keratin', 'Eccrine duct occlusion causes miliaria (heat rash), not comedones.'],
  ['Atrophy of sebaceous glands from low androgen levels', 'Sebaceous glands enlarge and secrete more under androgen stimulation at puberty.'],
  ['Oxidation of dirt trapped in an open pore', 'The dark color of a blackhead comes from oxidized melanin and lipids, not dirt.'],
  ['Proliferation of Cutibacterium acnes, which is the initiating event', 'C. acnes proliferates after the follicle is plugged and drives inflammatory lesions; it does not start comedone formation.'],
  ['Abnormal keratinization and shedding of follicular epithelial cells, which plugs the pilosebaceous follicle (microcomedone)', 'Correct. Acne starts with follicular hyperkeratinization: keratinocytes in the infundibulum proliferate and stick together, forming a microcomedone. Androgen-driven sebum production, Cutibacterium acnes growth in the sebum-filled plugged follicle, and inflammation follow. A closed comedone (whitehead) has a covered pore; an open comedone (blackhead) is dark from oxidized melanin and lipid, not dirt. Topical retinoids normalize follicular keratinization and are first-line for comedonal acne.'],
  ['Neutrophil rupture of the follicular wall', 'Follicle wall rupture causes inflammatory papules and nodules, a later step.'],
  ['Infection of the follicle by Staphylococcus aureus', 'S. aureus causes folliculitis and furuncles, not comedones.']
 ], a:4,
 k:'Acne begins with follicular hyperkeratinization forming a microcomedone, followed by androgen-driven sebum, C. acnes overgrowth, and inflammation; topical retinoids target the first step.'
},
{
 id:'sk100', s:'Skin', d:'Microbiology',
 q:'A 72-year-old woman comes to the emergency department because of a painful rash on her forehead that began 2 days ago. Three days before the rash appeared she had burning pain and tingling over the right side of her forehead and scalp that kept her awake. She has rheumatoid arthritis treated with methotrexate and low-dose prednisone. She had chickenpox as a child and has not received a shingles vaccine. Temperature is 37.6 C, pulse 88/min, and blood pressure 138/82 mm Hg. Examination shows grouped vesicles on an erythematous base on the right forehead, upper eyelid, and scalp that stop sharply at the midline. Several vesicles are present on the side and tip of the nose. The right conjunctiva is injected, and she has mild photophobia. Visual acuity is 20/30 in the right eye. A Tzanck smear of vesicle scrapings shows multinucleated giant cells with intranuclear inclusions, and PCR is sent. The physician notes the lesion on the nose and requests urgent ophthalmology evaluation. Laboratory studies are shown.',
 labs:[['Leukocyte count','8,900/mm3 (4,500-11,000)'],['Hemoglobin','12.4 g/dL (12.0-16.0)'],['Platelet count','220,000/mm3 (150,000-400,000)'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['ALT','24 U/L (10-40)'],['Tzanck smear','Multinucleated giant cells'],['Vesicle fluid PCR','Varicella-zoster virus DNA detected'],['HSV-1/2 PCR','Negative'],['Fluorescein stain, right cornea','Small dendritiform lesions'],['Visual acuity, right eye','20/30']],
 ask:'The lesion on the tip of the nose predicts eye involvement because both sites are supplied by which nerve?',
 c:[
  ['Infraorbital nerve from the maxillary division', 'V2 supplies the cheek, upper lip, and side of the nose but not the cornea.'],
  ['Supraorbital nerve', 'This supplies the forehead and upper eyelid, not the nasal tip or globe.'],
  ['Oculomotor nerve', 'CN III is motor to extraocular muscles and carries parasympathetics; it has no cutaneous territory.'],
  ['Lacrimal nerve', 'The lacrimal branch of V1 supplies the lateral upper eyelid and lacrimal gland, not the nose tip.'],
  ['Facial nerve', 'The facial nerve is motor to facial muscles; zoster of the geniculate ganglion causes Ramsay Hunt syndrome with ear vesicles.'],
  ['Great auricular nerve', 'This cervical plexus branch supplies skin over the parotid and ear.'],
  ['Nasociliary branch of the ophthalmic division of the trigeminal nerve', 'Correct. Herpes zoster is reactivation of varicella-zoster virus latent in sensory ganglion neurons; here, the trigeminal (Gasserian) ganglion, V1. The nasociliary nerve supplies the tip and side of the nose (external nasal branch) and the cornea, iris, and ciliary body (long ciliary nerves), so vesicles on the nose (Hutchinson sign) predict ocular involvement. Treatment is an acyclovir-family drug (valacyclovir, famciclovir), which needs phosphorylation by viral thymidine kinase. Risk rises with age and immune suppression; the recombinant glycoprotein E vaccine prevents it.']
 ], a:6,
 k:'Zoster ophthalmicus with vesicles on the nasal tip (Hutchinson sign) predicts eye involvement because the nasociliary branch of V1 supplies both the nasal tip and the cornea.'
},
{
 id:'sk101', s:'Skin', d:'Pharmacology',
 q:'A 41-year-old man comes to the clinic for follow-up of plaque psoriasis that has not improved with high-potency topical corticosteroids, a vitamin D analog, and 6 months of methotrexate. He has thick plaques on his elbows, knees, scalp, and lower back covering about 15% of his body surface area. He also has nail pitting and morning stiffness in two fingers. He drinks alcohol socially and has a body mass index of 31 kg/m2. Temperature is 36.9 C, pulse 76/min, and blood pressure 134/84 mm Hg. Examination shows well-demarcated erythematous plaques with silvery scale, and the distal joint of the right index finger is swollen. He has no history of inflammatory bowel disease. The dermatologist plans to begin a monoclonal antibody that blocks the cytokine made by a T-helper subset that recruits neutrophils and drives keratinocyte hyperproliferation in psoriatic plaques. Before the first dose, the dermatologist orders screening tests and reviews his vaccinations. Laboratory studies are shown.',
 labs:[['Hemoglobin','15.0 g/dL (13.5-17.5)'],['Leukocyte count','7,600/mm3 (4,500-11,000)'],['ALT','36 U/L (10-40)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Interferon-gamma release assay','Pending'],['Hepatitis B surface antigen','Pending'],['HIV antibody','Pending'],['Rheumatoid factor','Negative'],['Body surface area involved','15%'],['Skin biopsy','Parakeratosis, Munro microabscesses, elongated rete ridges']],
 ask:'Which statement about the planned therapy is most accurate?',
 c:[
  ['It blocks IL-4 and IL-13 signaling', 'Dupilumab blocks the IL-4 receptor alpha chain and treats atopic dermatitis, a Th2 disease.'],
  ['It is safe to give live vaccines during therapy', 'Live vaccines are avoided during biologic immunosuppression.'],
  ['It depletes CD20-positive B cells', 'Rituximab targets B cells and is used for pemphigus and lymphoma, not psoriasis.'],
  ['It inhibits calcineurin, reducing IL-2 transcription in T cells', 'This describes cyclosporine and tacrolimus, small-molecule drugs rather than monoclonal antibodies.'],
  ['It binds IgE and prevents mast cell activation', 'Omalizumab treats allergic asthma and chronic urticaria.'],
  ['It blocks IL-17A, the Th17 cytokine that drives keratinocyte proliferation; it raises the risk of mucocutaneous candidiasis and may worsen inflammatory bowel disease', 'Correct. Th17 cells (induced by IL-23 from dendritic cells) make IL-17, which recruits neutrophils (Munro microabscesses) and drives keratinocyte proliferation. Anti-IL-17A antibodies (secukinumab, ixekizumab) and anti-IL-23 p19 antibodies (guselkumab, risankizumab) work well in psoriasis and psoriatic arthritis. Because IL-17 is key to mucosal antifungal defense, Candida infections increase, and IL-17 blockade can flare Crohn disease. As with all biologics, screen for latent TB and hepatitis B and avoid live vaccines.'],
  ['It blocks IL-5, reducing eosinophils', 'Mepolizumab blocks IL-5 and treats eosinophilic asthma.']
 ], a:5,
 k:'IL-17 and IL-23 blockers treat psoriasis by blocking the Th17 axis; they raise the risk of Candida infection, can flare Crohn disease, and need TB and hepatitis B screening first.'
},
{
 id:'sk102', s:'Skin', d:'Histology',
 q:'A 9-month-old boy is brought to the clinic because his parents are worried that he overheats easily. During a summer heat wave he developed a temperature of 40.1 C without signs of infection and became lethargic until cooled with wet towels. He has very little hair, and his first teeth have not appeared. His maternal uncle had similar problems as a child, wore dentures from adolescence, and avoided outdoor sports. Temperature today is 37.2 C, pulse 120/min, and respirations 30/min. The infant has sparse, fine, light-colored scalp hair, absent eyebrows, a prominent forehead, a saddle nose, and thin, dry skin around the eyes. No sweat is seen on the skin after he cries vigorously. Dental radiographs show only a few conical tooth buds. A skin biopsy shows a normal epidermis but absence of eccrine glands and very few hair follicles. Genetic testing shows a hemizygous mutation in a gene for a signaling ligand needed for the epithelial-mesenchymal interactions that form skin appendages. He has had several episodes of high fever with no infection found. His mother has a few missing teeth. Laboratory studies are shown.',
 labs:[['Sweat test','No sweat collected after pilocarpine'],['Hemoglobin','11.6 g/dL (10.5-13.5)'],['Leukocyte count','9,400/mm3 (6,000-17,500)'],['Sodium','139 mEq/L (136-145)'],['TSH','2.6 microU/mL (0.7-6.0)'],['Skin biopsy','Absent eccrine glands, few hair follicles'],['Dental radiograph','Few conical tooth buds'],['Blood culture','No growth'],['Gene','EDA (ectodysplasin A), hemizygous'],['Maternal uncle','Similar features']],
 ask:'From which embryonic tissue do the structures missing in this infant (sweat glands, hair follicles, and tooth enamel) originate?',
 c:[
  ['Endoderm', 'Endoderm lines the gut and respiratory tract and forms their glands.'],
  ['Neuroectoderm', 'Neuroectoderm forms the brain, spinal cord, and retina.'],
  ['Surface ectoderm, through downgrowths induced by the underlying mesenchyme', 'Correct. Hair follicles, sebaceous, eccrine, apocrine, and mammary glands, nails, and tooth enamel (ameloblasts) arise as placodes of surface ectoderm that invaginate under signals from mesenchyme (dermal papilla). X-linked hypohidrotic ectodermal dysplasia (EDA, ectodysplasin, a TNF-family ligand that activates NF-kB) disrupts placode formation, causing absent sweating with hyperthermia, sparse hair, and few conical teeth. Melanocytes come from neural crest, the dermis from mesoderm, and dentin from neural crest mesenchyme.'],
  ['Paraxial mesoderm', 'The dermatome of paraxial mesoderm forms the dermis of the back, not glands or hair follicles.'],
  ['Lateral plate mesoderm', 'This forms the dermis of the limbs and ventral body wall.'],
  ['Intermediate mesoderm', 'This forms the kidneys and gonads.'],
  ['Neural crest', 'Neural crest gives rise to melanocytes, dentin-forming odontoblasts, and much of the facial mesenchyme, but not the epithelial appendages.']
 ], a:2,
 k:'Hair follicles, sweat and sebaceous glands, nails, and enamel come from surface ectoderm placodes; X-linked hypohidrotic ectodermal dysplasia (EDA) causes absent sweating, sparse hair, and few teeth.'
},
{
 id:'hm160', s:'Heme & onc', d:'Genetics',
 q:'A 58-year-old man with chronic myeloid leukemia returns to the hematology clinic for routine monitoring. He was diagnosed 4 years ago after a routine blood count showed a leukocyte count of 98,000/mm3 and splenomegaly. He started imatinib and achieved a major molecular response within 18 months. Over the past 6 months his BCR-ABL1 transcript level has risen steadily despite good adherence confirmed by pharmacy refill records and a therapeutic trough level. He was switched to a second-generation drug 3 months ago, but transcript levels continued to climb. He now reports early satiety and fatigue. Temperature is 37.0 C, pulse 84/min, and blood pressure 132/80 mm Hg. The spleen tip is palpable 4 cm below the left costal margin. There is no lymphadenopathy. Bone marrow examination shows chronic phase disease with 3% blasts. Sequencing of the kinase domain of the fusion gene shows a single point mutation that replaces threonine with isoleucine at the gatekeeper position, which blocks binding of most ATP-competitive inhibitors. He has no other medical problems. He has taken his medication with food as instructed, and he takes no other drugs that affect drug metabolism. He has no history of heart disease, stroke, or peripheral vascular disease, and his blood pressure and lipids are well controlled without medications. Laboratory studies are shown.',
 labs:[['Leukocyte count','42,000/mm3 (4,500-11,000)'],['Basophils','6%'],['Blasts, blood','1%'],['Hemoglobin','12.2 g/dL (13.5-17.5)'],['Platelet count','510,000/mm3 (150,000-400,000)'],['BCR-ABL1 (IS), 6 months ago','0.08%'],['BCR-ABL1 (IS), today','12%'],['Karyotype','t(9;22)(q34;q11)'],['Kinase domain mutation','T315I'],['Imatinib trough level','Therapeutic']],
 ask:'Which drug is most appropriate for this patient?',
 c:[
  ['Ponatinib, a third-generation tyrosine kinase inhibitor active against the T315I mutation', 'Correct. The BCR-ABL1 fusion from t(9;22) makes a constitutively active tyrosine kinase. Resistance to imatinib, dasatinib, nilotinib, and bosutinib often comes from kinase-domain point mutations; T315I, the gatekeeper mutation, removes a hydrogen bond and blocks access of these drugs to the ATP pocket. Ponatinib (and asciminib, which binds the myristoyl pocket allosterically) remains active. Ponatinib carries a risk of arterial occlusion and thrombosis, so cardiovascular risk is managed carefully.'],
  ['A higher dose of imatinib', 'Dose escalation does not overcome the T315I mutation, and the trough is already therapeutic.'],
  ['All-trans retinoic acid', 'ATRA treats acute promyelocytic leukemia with PML-RARA, not CML.'],
  ['Dasatinib', 'Dasatinib, a second-generation inhibitor, does not inhibit T315I-mutant BCR-ABL1.'],
  ['Hydroxyurea alone as definitive therapy', 'Hydroxyurea lowers counts temporarily but does not target BCR-ABL1 or change the course of disease.'],
  ['Nilotinib', 'Nilotinib also fails against T315I.'],
  ['Rituximab', 'CML is a myeloid neoplasm without CD20 expression.']
 ], a:0,
 k:'The T315I gatekeeper mutation in BCR-ABL1 causes resistance to imatinib and second-generation TKIs; ponatinib (or asciminib) is active against it.'
},
{
 id:'hm161', s:'Heme & onc', d:'Microbiology',
 q:'A 44-year-old man with HIV infection comes to the emergency department because of 3 weeks of increasing shortness of breath and abdominal swelling. He was diagnosed with HIV 10 years ago and stopped antiretroviral therapy 2 years ago. He has had night sweats and has lost 7 kg. He has no lymph node enlargement that he has noticed. Temperature is 38.0 C, pulse 108/min, respirations 24/min, and blood pressure 108/68 mm Hg. Oxygen saturation is 91% on room air. There is dullness to percussion and absent breath sounds over the lower half of the right chest, and shifting dullness of the abdomen. No skin lesions are seen. No lymphadenopathy or mass is found on physical examination or CT scan. Thoracentesis yields 1.5 L of cloudy fluid. Cytology shows large malignant lymphoid cells with abundant cytoplasm and prominent nucleoli that lack CD20 and other B-cell markers but express CD138 and CD45. Immunostaining of the cell nuclei is positive for latency-associated nuclear antigen, and in situ hybridization is also positive for Epstein-Barr virus. He has no history of injection drug use. His last CD4 count, 3 years ago, was 410/mm3. Laboratory studies are shown.',
 labs:[['CD4+ T-lymphocyte count','62/mm3 (500-1,500)'],['HIV viral load','280,000 copies/mL'],['Hemoglobin','10.1 g/dL (13.5-17.5)'],['LDH, serum','610 U/L (100-250)'],['Pleural fluid LDH','1,450 U/L'],['Pleural fluid protein/serum protein','0.7'],['Pleural fluid cytology','Large atypical lymphoid cells, CD20-negative, CD138-positive'],['LANA-1 immunostain','Positive'],['EBER in situ hybridization','Positive'],['Adenosine deaminase, pleural fluid','Normal']],
 ask:'Which virus is required for the diagnosis of this malignancy?',
 c:[
  ['Human papillomavirus', 'HPV causes cervical, anal, and oropharyngeal carcinomas.'],
  ['Human T-lymphotropic virus 1', 'HTLV-1 causes adult T-cell leukemia/lymphoma with hypercalcemia and flower cells.'],
  ['Epstein-Barr virus alone', 'EBV is often present but is not required; HHV-8 is the defining virus.'],
  ['Cytomegalovirus', 'CMV causes retinitis, colitis, and pneumonitis in AIDS but is not oncogenic.'],
  ['Human herpesvirus 8 (Kaposi sarcoma-associated herpesvirus)', 'Correct. Primary effusion lymphoma is a large B-cell lymphoma that grows in body cavities (pleural, peritoneal, pericardial) without a mass, usually in advanced HIV. Cells have plasmablastic features and lose B-cell markers (CD20-negative) while expressing CD138. HHV-8 infection (shown by LANA-1 staining) is required for diagnosis, and most cases are also co-infected with EBV. HHV-8 also causes Kaposi sarcoma and multicentric Castleman disease.'],
  ['Hepatitis C virus', 'HCV is linked to splenic marginal zone lymphoma and cryoglobulinemia.'],
  ['JC virus', 'JC virus causes progressive multifocal leukoencephalopathy.']
 ], a:4,
 k:'Primary effusion lymphoma is a body-cavity B-cell lymphoma in advanced HIV that lacks CD20 and requires HHV-8 (LANA-1 positive), often with EBV co-infection.'
},
{
 id:'hm162', s:'Heme & onc', d:'Histology',
 q:'A 63-year-old woman with rheumatoid arthritis comes to the clinic because of 2 weeks of painful mouth sores and fatigue. Three weeks ago she was seen at an urgent care center for a urinary tract infection and given trimethoprim-sulfamethoxazole. She takes methotrexate once weekly for arthritis but says she became confused about the schedule and took it daily for 5 days last week. She has no diarrhea, rash, or bleeding. Temperature is 37.4 C, pulse 98/min, and blood pressure 118/70 mm Hg. Examination shows several shallow ulcers on the buccal mucosa and tongue and pallor of the conjunctivae. There is no jaundice or splenomegaly. Her joints show chronic deformities without active synovitis. A peripheral blood smear shows macro-ovalocytes and many neutrophils with six or more nuclear lobes. Laboratory studies are shown.',
 labs:[['Hemoglobin','8.9 g/dL (12.0-16.0)'],['Mean corpuscular volume','112 fL (80-100)'],['Leukocyte count','2,300/mm3 (4,500-11,000)'],['Platelet count','82,000/mm3 (150,000-400,000)'],['Reticulocyte count','0.4%'],['Vitamin B12','480 pg/mL (200-900)'],['Folate, serum','6.4 ng/mL (more than 4.0)'],['Methylmalonic acid','Normal'],['Creatinine','1.5 mg/dL (0.6-1.2)'],['Smear','Macro-ovalocytes, neutrophils with 6 or more lobes']],
 ask:'Which agent is the most appropriate antidote for the cause of the abnormal neutrophils?',
 c:[
  ['Mesna', 'Mesna protects the bladder from acrolein from cyclophosphamide.'],
  ['Folic acid', 'Folic acid must be reduced by DHFR, the blocked enzyme, so it does not reverse methotrexate toxicity well.'],
  ['Dexrazoxane', 'Dexrazoxane protects against anthracycline cardiotoxicity.'],
  ['Leucovorin (folinic acid), a reduced folate that bypasses dihydrofolate reductase', 'Correct. Methotrexate inhibits dihydrofolate reductase, so cells cannot make tetrahydrofolate for thymidylate and purine synthesis. DNA synthesis slows while RNA and cytoplasm keep growing, causing megaloblastic change: macro-ovalocytes and hypersegmented neutrophils (5 or more lobes), mucositis, and pancytopenia. Trimethoprim adds to DHFR inhibition, and kidney injury slows methotrexate clearance. Leucovorin is already reduced and rescues normal cells; ordinary folic acid needs DHFR and does not work as well.'],
  ['Intramuscular cyanocobalamin', 'B12 and methylmalonic acid are normal, so this is not B12 deficiency.'],
  ['Pyridoxine', 'Pyridoxine treats isoniazid toxicity and sideroblastic anemia.'],
  ['Filgrastim alone', 'G-CSF may support neutrophil counts but does not reverse the folate block.']
 ], a:3,
 k:'Hypersegmented neutrophils mean impaired DNA synthesis; methotrexate (DHFR inhibition, worse with trimethoprim and kidney injury) is reversed by leucovorin.'
},
{
 id:'hm163', s:'Heme & onc', d:'Physiology',
 q:'A 34-year-old woman comes to the clinic because of fatigue and dark urine for 1 week. She has a history of hereditary spherocytosis but has never needed transfusion. Ten days ago she had a sore throat and low-grade fever. Temperature is 37.1 C, pulse 102/min, and blood pressure 112/70 mm Hg. She has mild scleral icterus and pallor. The spleen tip is palpable. A hematology fellow is asked to judge whether her bone marrow is responding well to the anemia. The fellow notes that the reported reticulocyte percentage overstates marrow output when the hematocrit is low, because each reticulocyte is a percentage of fewer red cells, and because reticulocytes released early under high erythropoietin stay in the blood longer before maturing. The fellow uses a normal hematocrit of 45% and a maturation correction factor of 2 for this hematocrit. Laboratory studies are shown.',
 labs:[['Hemoglobin','7.0 g/dL (12.0-16.0)'],['Hematocrit','22.5% (36-46)'],['Mean corpuscular volume','88 fL (80-100)'],['MCHC','37.5 g/dL (32-36)'],['Reticulocyte count','8%'],['Total bilirubin','3.6 mg/dL (0.1-1.0)'],['Indirect bilirubin','3.2 mg/dL'],['LDH','420 U/L (100-250)'],['Haptoglobin','Undetectable'],['Direct antiglobulin test','Negative']],
 ask:'What is her reticulocyte production index, and what does it indicate?',
 c:[
  ['4.0; the marrow response is adequate', 'This is the hematocrit-corrected count without the maturation correction.'],
  ['2.0; the marrow response is adequate for hemolysis', 'Correct. Corrected reticulocyte count = 8% x (22.5/45) = 4%. Dividing by the maturation factor of 2 gives an RPI of 2.0. An RPI above 2 (or at 2 to 3) shows an appropriate marrow response, as in hemolysis or blood loss; an RPI below 2 means underproduction (iron, B12, or folate deficiency, marrow failure, aplastic crisis). In spherocytosis, a falling reticulocyte count after a viral illness would raise concern for parvovirus B19 aplastic crisis, which is not the case here.'],
  ['8.0; the marrow response is exaggerated', 'The raw percentage overstates production when the hematocrit is low.'],
  ['16.0; the marrow is maximally stimulated', 'Multiplying rather than dividing gives an impossible value.'],
  ['0.5; this indicates parvovirus B19 aplastic crisis', 'Aplastic crisis would show a very low reticulocyte count, not 8%.'],
  ['1.0; the marrow response is inadequate', 'This results from dividing by the maturation factor twice.'],
  ['2.0; interpretation requires a bone marrow biopsy', 'The value is right, but the RPI itself answers the question: about 2 or more indicates an appropriate response without a biopsy.']
 ], a:1,
 k:'RPI = reticulocyte % x (Hct/45) / maturation factor; above about 2 means adequate marrow response (hemolysis, bleeding), below 2 means underproduction.'
},
{
 id:'hm164', s:'Heme & onc', d:'Pathology',
 q:'A 4-year-old boy is brought to the clinic because of 3 weeks of tiredness, pallor, and leg pain that wakes him at night. His parents noticed bruises on his shins and back that they cannot explain, and he has had two nosebleeds this week. He has refused to walk to the bus stop. He has no siblings with similar problems and was previously healthy. Temperature is 38.1 C, pulse 128/min, and blood pressure 96/58 mm Hg. He is pale with scattered petechiae and ecchymoses. There are enlarged, nontender cervical and inguinal lymph nodes. The liver edge is 3 cm and the spleen tip 4 cm below the costal margins. Tenderness is present over the tibias without swelling. Testicular examination is normal. Bone marrow aspirate shows replacement of normal marrow by small to medium blasts with scant cytoplasm and no granules. Flow cytometry and cytogenetics are performed. He has had no recent infections, and his immunizations are up to date. He has no known exposure to radiation or chemicals. His parents are healthy, and he has no features of Down syndrome. Chest radiograph shows no mediastinal mass. He is started on intravenous fluids and allopurinol. Laboratory studies are shown.',
 labs:[['Hemoglobin','6.8 g/dL (11.0-14.0)'],['Leukocyte count','38,000/mm3 (5,500-15,500)'],['Blasts, blood','62%'],['Platelet count','18,000/mm3 (150,000-400,000)'],['Uric acid','8.9 mg/dL (2.0-5.5)'],['LDH','1,240 U/L (150-500)'],['Marrow blasts','90%'],['Myeloperoxidase stain','Negative'],['Flow cytometry','CD10, CD19, TdT positive'],['Cytogenetics','t(12;21) ETV6-RUNX1, hyperdiploid']],
 ask:'Which feature of this disease explains why the central nervous system and testes must be included in treatment?',
 c:[
  ['Immature B cells normally home to the testes', 'Testicular involvement reflects a protected site, not normal B-cell homing.'],
  ['Leukemic lymphoblasts seed sanctuary sites behind blood-brain and blood-testis barriers, where most systemic drugs do not reach well', 'Correct. Precursor B-cell ALL (TdT-positive, CD10-positive, CD19-positive, MPO-negative) is the most common childhood cancer, peaking at ages 2 to 5. The CNS and testes are sanctuary sites, so treatment includes intrathecal methotrexate (and cytarabine), and relapse can occur there. t(12;21) and hyperdiploidy predict a good prognosis; t(9;22) and KMT2A rearrangement predict a poor one. Tumor lysis syndrome (high uric acid, potassium, phosphate) is a risk when therapy starts.'],
  ['Auer rods in blasts target neural tissue', 'Auer rods are a feature of myeloid blasts (AML, especially APL).'],
  ['Hypercalcemia from blasts damages the brain', 'Hypercalcemia is a feature of HTLV-1 adult T-cell leukemia and myeloma, not childhood ALL.'],
  ['The t(12;21) translocation causes resistance to all systemic chemotherapy', 't(12;21) is a favorable finding with good response to therapy.'],
  ['The disease arises from a mature germinal center B cell', 'ALL arises from a precursor (TdT-positive) lymphoblast; germinal center B cells give rise to follicular and Burkitt lymphoma.'],
  ['Lymphoblasts express myeloperoxidase that damages the blood-brain barrier', 'Lymphoblasts are MPO-negative.']
 ], a:1,
 k:'Childhood precursor B-ALL (TdT, CD10, CD19) needs CNS-directed therapy (intrathecal methotrexate) because the CNS and testes are sanctuary sites; t(12;21) and hyperdiploidy predict a good outcome.'
},
{
 id:'hm165', s:'Heme & onc', d:'Pharmacology',
 q:'A 37-year-old woman is admitted with gum bleeding, heavy menstrual bleeding, and large bruises that appeared over 5 days. She has no prior medical problems and takes no medications. Temperature is 37.3 C, pulse 104/min, and blood pressure 114/70 mm Hg. She has gingival oozing and widespread ecchymoses. There is no lymphadenopathy or splenomegaly. A peripheral smear shows abnormal promyelocytes with heavy granules and bundles of Auer rods. Coagulation studies show disseminated intravascular coagulation. Molecular testing confirms the diagnosis, and she is started immediately on all-trans retinoic acid together with a second drug that is not a cytotoxic chemotherapy agent. Before the second drug is given, the team obtains a baseline electrocardiogram and checks electrolytes, and they plan to repeat the electrocardiogram twice weekly. On day 9 she develops fever, weight gain of 4 kg, dyspnea, and bilateral pulmonary infiltrates; dexamethasone is started and her symptoms improve. She has had no recent infections and has no family history of blood disorders. She is not pregnant. She has not been exposed to chemicals or radiation. An echocardiogram is normal. Head CT shows no intracranial bleeding. Cryoprecipitate and platelets are given to correct the coagulopathy. Laboratory studies at diagnosis are shown.',
 labs:[['Leukocyte count','3,200/mm3 (4,500-11,000)'],['Hemoglobin','8.6 g/dL (12.0-16.0)'],['Platelet count','21,000/mm3 (150,000-400,000)'],['Fibrinogen','78 mg/dL (200-400)'],['D-dimer','Markedly elevated'],['Prothrombin time','19 s (11-13.5)'],['Molecular test','PML-RARA fusion, t(15;17)'],['Potassium','3.6 mEq/L (3.5-5.0)'],['Magnesium','1.9 mg/dL (1.7-2.2)'],['QTc, baseline','430 ms']],
 ask:'What is the mechanism of action of the second drug, and why is the electrocardiogram monitored?',
 c:[
  ['The drug blocks FLT3 signaling and causes heart block', 'FLT3 inhibitors such as midostaurin are used in FLT3-mutated AML, not as standard APL therapy.'],
  ['The drug is a hypomethylating agent that causes bradycardia', 'Azacitidine is a hypomethylating agent used in MDS; it is not the APL partner of ATRA.'],
  ['The drug activates RARA directly and shortens the QT interval', 'That describes ATRA, and neither drug shortens the QT interval.'],
  ['The drug inhibits the BCR-ABL1 tyrosine kinase and causes fluid retention', 'This describes imatinib in CML.'],
  ['Arsenic trioxide inhibits topoisomerase II and causes dilated cardiomyopathy', 'This describes anthracyclines such as daunorubicin.'],
  ['Arsenic trioxide causes degradation of the PML-RARA fusion protein and promotes differentiation and apoptosis; it prolongs the QT interval', 'Correct. Acute promyelocytic leukemia (t(15;17), PML-RARA) blocks myeloid differentiation at the promyelocyte stage. ATRA binds the RARA part and arsenic trioxide binds the PML part, both leading to degradation of the fusion protein; blasts then mature into neutrophils. Arsenic prolongs the QT interval and can cause torsades de pointes, so potassium and magnesium are kept normal and ECGs are repeated. Both drugs can cause differentiation syndrome (fever, weight gain, edema, lung infiltrates), treated with dexamethasone.'],
  ['The drug inhibits ribonucleotide reductase and causes atrial fibrillation', 'Hydroxyurea inhibits ribonucleotide reductase; it does not cause characteristic arrhythmias.']
 ], a:5,
 k:'Arsenic trioxide (with ATRA) degrades PML-RARA in APL; it prolongs QT (monitor ECG, keep K and Mg normal), and both drugs can cause differentiation syndrome.'
},
{
 id:'hm166', s:'Heme & onc', d:'Genetics',
 q:'A 29-year-old woman comes to a cancer genetics clinic after being diagnosed with breast cancer. Her family history is striking. Her brother died of an adrenocortical carcinoma at age 3. Her mother had an osteosarcoma of the femur at age 17 and died of a brain tumor (choroid plexus carcinoma) at 38. A maternal aunt had a rhabdomyosarcoma in childhood and breast cancer at age 33. The patient had an osteosarcoma at age 14 treated with surgery and chemotherapy. Her current tumor is invasive ductal carcinoma, 2.3 cm, estrogen receptor-positive and HER2-positive. Temperature is 36.8 C and pulse 78/min. Examination shows a healed scar over the left knee and a breast mass. Germline testing is performed. The genetic counselor discusses screening for other family members and the advice to avoid radiation therapy when another option exists. She has no history of radiation exposure other than chest radiographs for staging. She has a 6-year-old son and asks whether he should be tested. Her mother had two siblings who also developed cancer at young ages. The oncology team is planning surgery and drug therapy. She has had no other tumors since age 14. Laboratory studies are shown.',
 labs:[['Germline BRCA1','No pathogenic variant'],['Germline BRCA2','No pathogenic variant'],['Germline TP53','Pathogenic missense variant, heterozygous'],['Germline PTEN','No pathogenic variant'],['Tumor ER','Positive'],['Tumor HER2','Positive (3+)'],['Hemoglobin','12.8 g/dL (12.0-16.0)'],['Leukocyte count','6,900/mm3 (4,500-11,000)'],['CA 15-3','Mildly elevated'],['Family pattern','Autosomal dominant, multiple early cancers']],
 ask:'Which statement about this syndrome is most accurate?',
 c:[
  ['It is caused by germline RB1 mutation causing retinoblastoma and osteosarcoma', 'RB1 mutation causes retinoblastoma and osteosarcoma but not adrenocortical carcinoma or choroid plexus carcinoma.'],
  ['It is autosomal recessive, so both parents must be carriers', 'Inheritance is autosomal dominant, as seen in three generations here.'],
  ['It is caused by a germline TP53 mutation; one normal allele remains, and tumors form when the second allele is lost, so radiation exposure that damages DNA raises the risk of new cancers', 'Correct. Li-Fraumeni syndrome (autosomal dominant germline TP53 mutation) causes sarcomas, breast cancer at young age, brain tumors, adrenocortical carcinoma, and leukemia (SBLA cancers). Following the two-hit model, the tumor suppressor fails only when the second allele is lost. p53 normally halts the cell cycle at G1 (through p21) or triggers apoptosis after DNA damage, so carriers are prone to radiation-induced cancers; whole-body MRI is used for screening.'],
  ['It is caused by a germline activating mutation in a proto-oncogene', 'TP53 is a tumor suppressor; one hit is inherited and the second is acquired.'],
  ['It is caused by a mutation in the gene that repairs double-strand breaks by homologous recombination', 'This describes BRCA1 and BRCA2, which were negative.'],
  ['It is a DNA mismatch repair defect causing colon and endometrial cancer', 'That is Lynch syndrome (MLH1, MSH2, MSH6, PMS2).'],
  ['It is caused by PTEN mutation with hamartomas and thyroid cancer', 'That is Cowden syndrome.']
 ], a:2,
 k:'Li-Fraumeni syndrome: autosomal dominant germline TP53 mutation causing sarcomas, early breast cancer, brain tumors, adrenocortical carcinoma, and leukemia; carriers should avoid radiation when possible.'
},
{
 id:'hm167', s:'Heme & onc', d:'Microbiology',
 q:'A 61-year-old man with poorly controlled diabetes is brought to the emergency department 12 hours after undergoing endoscopic removal of a bile duct stone. He developed fever, severe abdominal pain, and dark red urine over 4 hours. He is confused and cannot give further history. Temperature is 39.6 C, pulse 136/min, and blood pressure 82/44 mm Hg. He is jaundiced and has a tender right upper quadrant. Blood drawn for testing appears dark red, and the plasma is pink-red after centrifugation. A smear shows many spherocytes and red cell ghosts with no schistocytes. Within 6 hours, gram-positive rods that are large, boxcar-shaped, and lack spores in culture grow in anaerobic blood culture bottles. CT shows gas within a liver abscess. Laboratory studies are shown.',
 labs:[['Hemoglobin','6.1 g/dL (13.5-17.5)'],['Hematocrit','10% (41-53)'],['MCHC','46 g/dL (32-36)'],['Plasma free hemoglobin','Markedly elevated'],['Haptoglobin','Undetectable'],['LDH','4,800 U/L (100-250)'],['Total bilirubin','6.8 mg/dL (0.1-1.0)'],['Potassium','6.4 mEq/L (3.5-5.0)'],['Direct antiglobulin test','Negative'],['Urine','Dark red, dipstick positive for blood, no red cells seen']],
 ask:'Which bacterial product is most responsible for the rapid destruction of red cells in this patient?',
 c:[
  ['Antibody coating of red cells followed by splenic removal', 'The direct antiglobulin test is negative; this is direct toxin damage.'],
  ['Superantigen activation of T cells', 'Superantigens (TSST-1, SpeA) cause toxic shock without direct hemolysis.'],
  ['Shiga-like toxin causing microangiopathic hemolysis', 'Shiga toxin causes HUS with schistocytes, which are absent here.'],
  ['Exotoxin A inhibiting elongation factor 2', 'This is a Pseudomonas aeruginosa toxin.'],
  ['Alpha toxin, a phospholipase C (lecithinase) that hydrolyzes membrane lecithin', 'Correct. Clostridium perfringens (large, boxcar, gram-positive anaerobic rod; spores rarely seen in culture) can enter the blood from the biliary tree or bowel and cause massive intravascular hemolysis. Alpha toxin is a lecithinase that cleaves phosphatidylcholine in red cell membranes, producing spherocytes and ghosts, free hemoglobin in plasma and urine, and hyperkalemia; the falsely high MCHC reflects free hemoglobin. Mortality is very high without immediate antibiotics (penicillin plus clindamycin) and source control.'],
  ['Lipopolysaccharide endotoxin', 'Gram-positive organisms lack LPS.'],
  ['Streptolysin O', 'This oxygen-labile hemolysin is made by Streptococcus pyogenes.']
 ], a:4,
 k:'Clostridium perfringens sepsis can cause massive intravascular hemolysis through alpha toxin (lecithinase, phospholipase C), with spherocytes, free plasma hemoglobin, and hyperkalemia.'
},
{
 id:'hm168', s:'Heme & onc', d:'Histology',
 q:'A 24-year-old woman is referred to hematology because of a low platelet count found before a planned knee arthroscopy. She was told at age 12 that she had immune thrombocytopenia and was treated with several courses of prednisone and intravenous immunoglobulin, without any rise in her platelet count. She has had mild nosebleeds and easy bruising but no serious bleeding. Over the past 2 years she has noticed difficulty hearing high-pitched sounds. Her father has a low platelet count, wears hearing aids, and was recently told he has protein in his urine. Temperature is 36.8 C, pulse 76/min, and blood pressure 124/80 mm Hg. She has a few small bruises on the shins and no splenomegaly or lymphadenopathy. The automated analyzer reports a very low platelet count, but a hematologist reviewing the peripheral smear sees many platelets as large as red cells that the machine counted as red cells, and pale blue cytoplasmic inclusions in most neutrophils. Platelet aggregation with ristocetin is normal. Laboratory studies are shown.',
 labs:[['Platelet count, automated','28,000/mm3 (150,000-400,000)'],['Platelet count, manual smear','64,000/mm3'],['Mean platelet volume','Not measurable (too large)'],['Hemoglobin','13.1 g/dL (12.0-16.0)'],['Leukocyte count','6,800/mm3 (4,500-11,000)'],['Neutrophil inclusions','Pale blue, spindle-shaped, most cells'],['Ristocetin aggregation','Normal'],['Urine protein-to-creatinine','0.4 g/g (less than 0.2)'],['Audiogram','Bilateral high-frequency hearing loss'],['Gene','MYH9 variant, heterozygous']],
 ask:'Which statement best explains her low platelet count and its proper management?',
 c:[
  ['An inherited defect in nonmuscle myosin heavy chain IIA impairs platelet formation from megakaryocytes, producing few giant platelets; steroids and splenectomy for ITP are not helpful', 'Correct. MYH9-related disorder (autosomal dominant) causes macrothrombocytopenia with neutrophil inclusions (Dohle-like bodies containing aggregated myosin), and later sensorineural hearing loss, nephropathy, and cataracts. Myosin IIA is needed for proplatelet formation, so megakaryocytes release fewer, larger platelets. Analyzers miss giant platelets, falsely lowering the count. Recognizing inherited thrombocytopenia on the smear prevents needless immunosuppression or splenectomy for misdiagnosed ITP; platelet transfusion or desmopressin covers surgery if needed.'],
  ['Autoantibodies against glycoprotein IIb/IIIa cause splenic destruction of platelets', 'This is ITP, which does not cause neutrophil inclusions, hearing loss, or a family pattern, and did not respond to treatment.'],
  ['Absent platelet alpha granules give large gray platelets', 'Gray platelet syndrome lacks neutrophil inclusions and kidney or hearing disease.'],
  ['EDTA in the collection tube causes platelet clumping', 'Pseudothrombocytopenia from clumping does not cause giant platelets, neutrophil inclusions, or family disease.'],
  ['Absent glycoprotein Ib-IX-V prevents adhesion to von Willebrand factor', 'Bernard-Soulier syndrome also has giant platelets, but ristocetin aggregation is absent and there are no neutrophil inclusions.'],
  ['Bone marrow failure from a stem cell defect', 'Red and white cell counts are normal; only platelets are affected.'],
  ['A WAS gene defect produces small platelets with eczema and infections', 'Wiskott-Aldrich syndrome has small platelets and is X-linked.']
 ], a:0,
 k:'MYH9-related disorder: autosomal dominant macrothrombocytopenia with neutrophil Dohle-like inclusions, later hearing loss and nephritis; often misdiagnosed as ITP, so look at the smear before steroids or splenectomy.'
},
{
 id:'im99', s:'Immunology', d:'Immunology',
 q:'A 67-year-old man is admitted with community-acquired pneumonia. Two days before admission he developed fever, a cough productive of rust-colored sputum, and right-sided pleuritic chest pain. He has chronic obstructive pulmonary disease and takes inhaled bronchodilators. Temperature is 39.2 C, pulse 112/min, respirations 26/min, and blood pressure 118/72 mm Hg. Oxygen saturation is 90% on room air. There are bronchial breath sounds and egophony over the right lower lobe. Chest radiograph shows right lower lobe consolidation. Blood cultures grow gram-positive lancet-shaped diplococci. He is treated with intravenous ceftriaxone. A medical student is asked to explain to the team how one of the proteins on his laboratory panel, which rose sharply within 24 hours of his symptoms, helps defend against this organism and why levels of some other liver proteins fell at the same time. Laboratory studies are shown.',
 labs:[['C-reactive protein','212 mg/L (less than 10)'],['Procalcitonin','8.4 ng/mL (less than 0.1)'],['Ferritin','780 ng/mL (24-336)'],['Fibrinogen','620 mg/dL (200-400)'],['Albumin','2.9 g/dL (3.5-5.5)'],['Transferrin','160 mg/dL (200-360)'],['Leukocyte count','18,400/mm3 (4,500-11,000)'],['Neutrophils','88% with bands'],['IL-6','Markedly elevated'],['Blood culture','Streptococcus pneumoniae']],
 ask:'Which function of C-reactive protein is most relevant to defense against this organism?',
 c:[
  ['It directly lyses the bacterial capsule', 'Encapsulated pneumococci resist direct lysis; opsonization is the key defense.'],
  ['It inhibits hepatocyte synthesis of albumin', 'IL-6 and TNF, not CRP, shift hepatic synthesis away from albumin.'],
  ['It binds iron and starves bacteria of it', 'Lactoferrin and the hepcidin-driven fall in serum iron limit iron availability; CRP does not bind iron.'],
  ['It binds phosphocholine on the bacterial surface and activates the classical complement pathway through C1q, leading to opsonization', 'Correct. IL-6 (with IL-1 and TNF-alpha) from macrophages drives hepatocytes to make positive acute phase reactants: CRP, serum amyloid A, fibrinogen, ferritin, hepcidin, haptoglobin, and complement. CRP is a pentraxin that binds phosphocholine in the pneumococcal cell wall and on damaged cells, then activates C1q to start the classical pathway and deposit C3b for opsonization. Albumin and transferrin are negative acute phase reactants that fall as hepatic synthesis shifts.'],
  ['It acts as a chemokine that recruits neutrophils', 'IL-8 (CXCL8) is the main neutrophil chemokine.'],
  ['It neutralizes bacterial exotoxins by binding them', 'Toxin neutralization is mainly done by IgG antibodies.'],
  ['It binds mannose on the bacterial surface and activates MASP proteases', 'This is mannose-binding lectin, which activates the lectin pathway.']
 ], a:3,
 k:'CRP, made by the liver under IL-6, binds phosphocholine on microbes and activates the classical pathway via C1q for opsonization; albumin and transferrin are negative acute phase reactants.'
},
{
 id:'im100', s:'Immunology', d:'Immunology',
 q:'A 24-year-old nursing student has a tuberculin skin test as part of required screening before starting clinical rotations. She was born in the Philippines and received a vaccine at birth, as is routine there. She moved to the United States at age 12. She feels well and has no cough, fever, night sweats, or weight loss. She has no known exposure to anyone with active tuberculosis. Temperature is 36.7 C, pulse 72/min, and blood pressure 112/70 mm Hg. Examination shows a small round scar on the left deltoid. Lungs are clear. Seventy-two hours after the intradermal injection of purified protein derivative on her forearm, there is 14 mm of firm induration. The occupational health physician explains why the reaction took 2 to 3 days to appear and orders a blood test that uses antigens absent from the vaccine strain. She has never been treated for tuberculosis and has no chronic medical conditions. She has not traveled outside the United States since moving. She does not smoke or use injection drugs. She lives with her parents and two siblings, all of whom are healthy. She has never had a tuberculin skin test before. Laboratory studies and imaging are shown.',
 labs:[['Tuberculin skin test','14 mm induration at 72 hours'],['Interferon-gamma release assay','Negative'],['Chest radiograph','Clear'],['HIV antibody','Negative'],['Leukocyte count','6,200/mm3 (4,500-11,000)'],['Hemoglobin','13.2 g/dL (12.0-16.0)'],['ALT','18 U/L (10-40)'],['Sputum','Not obtained (no symptoms)'],['Deltoid scar','Present'],['IGRA antigens','ESAT-6 and CFP-10']],
 ask:'Which statement best explains both the skin test result and the blood test result?',
 c:[
  ['The skin reaction is mediated by preformed IgE on mast cells', 'IgE-mediated reactions appear within minutes as wheals, not as delayed induration.'],
  ['The blood test measures antibodies to mycobacterial antigens', 'IGRAs measure T-cell IFN-gamma release, not antibodies.'],
  ['The induration is caused by neutrophils responding to the PPD solution', 'The infiltrate is mainly CD4 T cells and macrophages.'],
  ['The skin reaction is caused by immune complex deposition in vessel walls', 'Arthus (type III) reactions peak at 4 to 8 hours with edema and hemorrhage.'],
  ['A negative blood test means her T cells cannot respond to any antigen', 'IGRA kits include a mitogen positive control to confirm T-cell function.'],
  ['The 14 mm induration proves active tuberculosis', 'A positive skin test shows sensitization, not active disease; she is asymptomatic with a clear radiograph.'],
  ['The skin reaction is a delayed T-cell response to antigens shared by BCG and M. tuberculosis, while the blood test uses ESAT-6 and CFP-10, which BCG lacks', 'Correct. The tuberculin reaction is a type IV hypersensitivity: memory Th1 cells recognize mycobacterial antigens, release IFN-gamma, and recruit macrophages over 48 to 72 hours, causing induration. BCG (live attenuated M. bovis) shares PPD antigens, so a vaccinated person may have a positive skin test. IGRAs measure IFN-gamma from T cells stimulated with ESAT-6 and CFP-10, encoded in the RD1 region deleted from BCG, so a negative IGRA here argues against latent TB.']
 ], a:6,
 k:'The tuberculin test is type IV (Th1, IFN-gamma, macrophages, 48-72 h) and can be positive after BCG; IGRAs use ESAT-6/CFP-10, absent from BCG, so they are not affected by vaccination.'
},
{
 id:'im101', s:'Immunology', d:'Immunology',
 q:'A 45-year-old man is receiving intravenous vancomycin for methicillin-resistant Staphylococcus aureus osteomyelitis of the foot. He has diabetes and chronic kidney disease. He has received vancomycin before without problems. Today a new nurse runs the 1.5 g dose over 20 minutes instead of the ordered 2 hours. Ten minutes into the infusion he reports itching and warmth over his face, neck, and upper chest. Temperature is 37.0 C, pulse 102/min, and blood pressure 108/66 mm Hg (baseline 128/78). There is intense flushing and a blotchy red rash over the face, neck, and upper torso. There is no wheezing, stridor, lip or tongue swelling, or hives on the limbs. The infusion is stopped and he is given diphenhydramine. Symptoms resolve over 40 minutes. The infusion is restarted at a slower rate without recurrence. A serum tryptase is drawn 1 hour after onset. Laboratory studies are shown.',
 labs:[['Serum tryptase','Normal'],['Vancomycin-specific IgE','Not detected'],['Total IgE','Normal'],['Eosinophil count','220/mm3 (less than 500)'],['Creatinine','1.9 mg/dL (0.7-1.3)'],['Glucose','188 mg/dL (70-99)'],['Leukocyte count','11,800/mm3 (4,500-11,000)'],['ESR','78 mm/h (0-15)'],['Bone culture','MRSA'],['Infusion rate','1.5 g over 20 minutes']],
 ask:'What is the mechanism of this reaction?',
 c:[
  ['Bradykinin excess from ACE inhibition', 'ACE inhibitor angioedema lacks flushing and involves lip and tongue swelling.'],
  ['IgG immune complexes activating complement', 'Immune complex reactions such as serum sickness appear 1 to 2 weeks after exposure.'],
  ['Drug-specific T cells causing a delayed rash', 'T-cell-mediated drug eruptions appear days later.'],
  ['IgE cross-linking on mast cells after prior sensitization', 'This is true anaphylaxis; tryptase is normal, IgE is undetected, and rechallenge at a slower rate was tolerated.'],
  ['Direct, IgE-independent mast cell degranulation through the MRGPRX2 receptor, related to the rate of infusion', 'Correct. Vancomycin infusion reaction (formerly red man syndrome) is an anaphylactoid reaction: the drug directly activates mast cells (via MRGPRX2) to release histamine without prior sensitization or IgE. It depends on rate and dose, so slowing the infusion and giving antihistamines prevents it, and the drug can be continued. Opioids, radiocontrast, and some neuromuscular blockers act similarly. True anaphylaxis requires prior sensitization, involves IgE cross-linking of FcepsilonRI, and is suggested by elevated tryptase.'],
  ['IgG antibodies against platelet glycoproteins', 'Vancomycin can cause immune thrombocytopenia, but that does not cause flushing.'],
  ['Carcinoid release of serotonin', 'Carcinoid flushing is unrelated to drug infusion.']
 ], a:4,
 k:'Vancomycin infusion reaction is anaphylactoid: direct, IgE-independent mast cell histamine release (MRGPRX2) that depends on infusion rate; slow the infusion and give antihistamines.'
},
{
 id:'im102', s:'Immunology', d:'Immunology',
 q:'A 22-year-old woman comes to the allergy clinic because of sneezing, itchy eyes, and a runny nose every spring for the past 5 years. Symptoms start in April and stop in June. She also reports itching of her mouth and throat when she eats raw apples or cherries, but cooked apple pie causes no symptoms. She has never had hives, throat swelling, or breathing problems. She takes an oral antihistamine as needed and stopped it 7 days ago at the clinic instruction. Temperature is 36.8 C and pulse 70/min. The nasal mucosa is pale and boggy with clear discharge. The conjunctivae are injected. The allergist places small drops of standardized extracts on the forearm and pricks the skin through each drop, along with two control solutions. After 15 minutes, results are read. She has no pets at home, and her symptoms do not change when she visits friends with cats. Her symptoms are worse on windy days and better after rain. She has no family history of asthma. Her younger brother has eczema. She has never had an allergic reaction to medications. Results are shown.',
 labs:[['Positive control (histamine)','6 mm wheal'],['Negative control (saline)','0 mm wheal'],['Birch tree pollen','9 mm wheal with flare'],['Grass pollen','2 mm wheal'],['Ragweed pollen','0 mm wheal'],['Dust mite','0 mm wheal'],['Cat dander','0 mm wheal'],['Peanut','0 mm wheal'],['Total IgE','280 IU/mL (less than 100)'],['Eosinophils, nasal smear','Increased']],
 ask:'Which statement best explains why the patient stopped her antihistamine before this test?',
 c:[
  ['Antihistamines increase eosinophil counts and confuse the result', 'Antihistamines do not raise eosinophils.'],
  ['The test measures histamine-mediated wheal and flare from IgE-armed skin mast cells, so H1 blockers would suppress the response and cause false negatives', 'Correct. Skin prick testing introduces allergen into the epidermis; if specific IgE is bound to skin mast cells, cross-linking releases histamine, giving a wheal (edema from venule leak) and flare (axon reflex vasodilation) within 15 minutes. H1 antihistamines block this and are stopped for several days; the histamine control confirms the skin can react. Her birch allergy with oral itching from raw apples and cherries is pollen-food allergy syndrome, in which heat-labile food proteins cross-react with birch pollen.'],
  ['Antihistamines block IgE synthesis by plasma cells', 'H1 blockers act on histamine receptors and do not change IgE production.'],
  ['The test measures IgG antibodies that antihistamines destroy', 'Prick tests detect IgE sensitization; antihistamines do not affect antibody levels.'],
  ['The test measures complement activation in the skin', 'Wheal and flare are from mast cell mediators, mainly histamine.'],
  ['Antihistamines would cause a false-positive reaction to saline', 'Antihistamines suppress reactions; they do not cause false positives.'],
  ['The test measures delayed T-cell responses read at 48 hours', 'That is patch testing for contact dermatitis (type IV).']
 ], a:1,
 k:'Skin prick tests detect specific IgE by mast cell histamine release (wheal and flare at 15 minutes); stop H1 antihistamines first and include histamine and saline controls.'
},
{
 id:'im103', s:'Immunology', d:'Immunology',
 q:'A 27-year-old woman at 18 weeks of gestation is found to have syphilis on routine prenatal screening. She has no symptoms. Her partner was treated for syphilis 2 months ago. She reports that at age 15 she developed hives, lip swelling, and wheezing within 20 minutes of a dose of amoxicillin and was treated with epinephrine in an emergency department. She has no other drug allergies. Temperature is 36.7 C, pulse 84/min, and blood pressure 110/68 mm Hg. Fetal heart tones are 148/min. There is no rash, chancre, or lymphadenopathy. Skin testing with penicillin major and minor determinants is positive. Because no alternative drug reliably prevents congenital syphilis, the obstetrics team admits her to a monitored unit, where she receives oral penicillin in doses that start very small and double every 15 minutes until a full dose is reached, followed by benzathine penicillin G intramuscularly. She has no reaction. She has no other medical problems and takes only a prenatal vitamin. She has had no previous pregnancy losses. She has not received any penicillin since the reaction at age 15. Her partner has completed his own treatment. She is very anxious about the baby and agrees to the procedure after a long discussion of risks and benefits. Laboratory studies are shown.',
 labs:[['RPR','1:32'],['Treponemal antibody (EIA)','Positive'],['HIV antibody','Negative'],['Penicillin skin test, major determinant','Positive'],['Penicillin skin test, minor determinants','Positive'],['Hemoglobin','11.4 g/dL (11.0-14.0)'],['Leukocyte count','8,200/mm3 (4,500-11,000)'],['Tryptase during procedure','Normal'],['Gestational age','18 weeks'],['Fetal ultrasound','No hydrops or hepatomegaly']],
 ask:'Which best explains how this procedure allows safe treatment?',
 c:[
  ['It induces regulatory T cells that end the allergy permanently within hours', 'Allergen immunotherapy works over months and involves regulatory T cells and IgG4; rapid desensitization is temporary.'],
  ['It blocks histamine receptors so that degranulation causes no symptoms', 'Antihistamine premedication is not the mechanism of desensitization.'],
  ['Gradually increasing doses cause a temporary state of mast cell unresponsiveness to the drug, which lasts only while the drug is continued', 'Correct. Rapid drug desensitization gives small, increasing doses over hours. Mast cells become temporarily tolerant: IgE receptors are engaged in a way that does not trigger full degranulation, and signaling is dampened. The state lasts only as long as the drug is in the body; if treatment stops for more than about 24 to 48 hours, desensitization must be repeated. Penicillin is the only recommended treatment for syphilis in pregnancy because it treats the fetus, so allergic patients are desensitized.'],
  ['It works by giving a different beta-lactam with no cross-reactivity', 'The same drug, penicillin, is given in increasing doses.'],
  ['It depletes complement so immune complexes cannot form', 'Penicillin anaphylaxis is IgE-mediated, not complement-dependent.'],
  ['It permanently eliminates penicillin-specific IgE', 'The effect is temporary; IgE persists and the allergy returns after the drug is stopped.'],
  ['It switches IgE to IgM production', 'Class switching does not reverse to IgM.']
 ], a:2,
 k:'Rapid drug desensitization (incremental doses) makes mast cells temporarily unresponsive to the drug; it is used for penicillin-allergic pregnant women with syphilis and must be repeated after a gap in therapy.'
},
{
 id:'gp201', s:'General principles', d:'Pathology',
 q:'A 66-year-old man comes to the clinic because of a painful, swollen left calf that developed over 2 days. Three months ago he had a clot in his right arm that was treated with warfarin, and 6 weeks ago a clot appeared in a superficial vein of his chest wall while his INR was in the therapeutic range. He has lost 9 kg over 4 months, has had dull upper abdominal pain that radiates to his back, and has noticed that his stools float and are hard to flush. He smoked for 40 years. Temperature is 37.2 C, pulse 92/min, and blood pressure 128/78 mm Hg. He has mild scleral icterus. The left calf is swollen and tender. A tender cord is palpable over the right anterior chest. Duplex ultrasound shows a new deep vein thrombosis in the left popliteal vein. CT of the abdomen shows a hypodense mass in the head of the pancreas with dilation of the bile and pancreatic ducts. He takes no medications other than warfarin. He has no history of clotting before 3 months ago and no family history of clotting disorders. He drinks alcohol rarely. Laboratory studies are shown.',
 labs:[['INR (on warfarin)','2.6'],['Platelet count','420,000/mm3 (150,000-400,000)'],['D-dimer','Markedly elevated'],['Total bilirubin','3.1 mg/dL (0.1-1.0)'],['Alkaline phosphatase','420 U/L (40-120)'],['CA 19-9','1,850 U/mL (less than 37)'],['Glucose, fasting','168 mg/dL (70-99)'],['Albumin','3.0 g/dL (3.5-5.5)'],['Hemoglobin','11.9 g/dL (13.5-17.5)'],['Fecal elastase','Low']],
 ask:'Which mechanism most likely explains his recurrent clots at different sites?',
 c:[
  ['Ectopic ACTH production causing hypercortisolism', 'ACTH-secreting tumors (often small cell lung cancer) cause hypokalemia and hypertension.'],
  ['Release of PTH-related peptide', 'PTHrP causes hypercalcemia, not thrombosis.'],
  ['Erythropoietin secretion causing polycythemia', 'Hemoglobin is low, not high.'],
  ['Heparin-induced platelet activation', 'He has not received heparin, and the platelet count is high.'],
  ['Antibodies against phospholipid-binding proteins', 'Antiphospholipid syndrome causes clots and pregnancy loss but is not tied to this tumor picture.'],
  ['Tumor cells release tissue factor and procoagulant mucins that activate coagulation', 'Correct. Migratory thrombophlebitis (Trousseau syndrome) is a paraneoplastic hypercoagulable state most linked to mucin-secreting adenocarcinomas, classically pancreas, stomach, and lung. Tumor cells and microparticles express tissue factor, which activates factor VII and the extrinsic pathway, and mucins activate platelets and selectins. Clots recur at unusual or changing sites and often despite warfarin; low molecular weight heparin works better.'],
  ['Factor V Leiden resistance to activated protein C', 'An inherited defect would not explain the new onset with weight loss and a pancreatic mass.']
 ], a:5,
 k:'Trousseau syndrome is migratory thrombophlebitis from tumor tissue factor and mucins, classically in pancreatic adenocarcinoma, and often resists warfarin.'
},
{
 id:'gp202', s:'General principles', d:'Physiology',
 q:'A 71-year-old man with chronic kidney disease is brought to the emergency department because of generalized weakness and palpitations for 1 day. He recently started lisinopril and spironolactone for heart failure, and he uses a salt substitute on his food. He has not started dialysis. Temperature is 36.8 C, pulse 48/min and irregular, and blood pressure 108/64 mm Hg. He has symmetric weakness of the legs with reduced reflexes. An ECG shows peaked T waves, a widened QRS complex, and flattened P waves. A student asks why a high potassium level, which should make the cell membrane less negative and therefore closer to threshold, ends up making muscle and heart cells harder to excite. The resident draws the membrane potential and sodium channel states on a whiteboard. Laboratory studies are shown.',
 labs:[['Potassium','7.6 mEq/L (3.5-5.0)'],['Sodium','134 mEq/L (136-145)'],['Bicarbonate','16 mEq/L (22-28)'],['Creatinine','4.8 mg/dL (0.7-1.3)'],['BUN','86 mg/dL (7-20)'],['Glucose','122 mg/dL (70-99)'],['Calcium','8.6 mg/dL (8.4-10.2)'],['Magnesium','2.4 mg/dL (1.7-2.2)'],['ECG','Peaked T waves, QRS 150 ms'],['Resting membrane potential (estimated)','Less negative than normal']],
 ask:'Which mechanism explains the reduced excitability despite the depolarized resting membrane potential?',
 c:[
  ['High potassium hyperpolarizes the membrane', 'Raising extracellular potassium depolarizes the membrane, as the Nernst equation predicts.'],
  ['High potassium lowers the threshold potential, making cells more excitable', 'Excitability falls; calcium, not potassium, mainly shifts threshold.'],
  ['High potassium opens additional voltage-gated sodium channels permanently', 'Depolarization inactivates, rather than opens, sodium channels.'],
  ['Sustained depolarization closes the inactivation gates of voltage-gated sodium channels, so fewer channels are available to open', 'Correct. Raising extracellular potassium reduces the potassium gradient and depolarizes the resting membrane (closer to threshold). However, persistent depolarization causes sodium channels to enter the inactivated state (h gate closed), and they cannot reopen until the membrane repolarizes. With fewer available sodium channels, the upstroke is slower and smaller, conduction slows (wide QRS), and excitability falls, leading to weakness and arrhythmia. IV calcium stabilizes the membrane by raising the threshold, restoring the gap between resting potential and threshold.'],
  ['High potassium directly blocks the Na-K-ATPase', 'The pump is stimulated by high potassium; insulin and beta-agonists use this to shift potassium into cells.'],
  ['High potassium removes the resting potential by closing all leak channels', 'Leak channels remain open; the potassium equilibrium potential shifts.'],
  ['High potassium increases calcium entry through L-type channels, causing tetany', 'Hyperkalemia causes weakness, not tetany.']
 ], a:3,
 k:'Hyperkalemia depolarizes the resting membrane, which inactivates voltage-gated sodium channels, lowering excitability and slowing conduction; IV calcium restores the threshold gap.'
},
{
 id:'gp203', s:'General principles', d:'Pharmacology',
 q:'A pharmacology research group studies three new drugs that relax isolated rings of human bronchial smooth muscle precontracted with methacholine. Rings are mounted in organ baths, and increasing concentrations of each drug are added to separate baths. Relaxation is expressed as a percentage of the maximal relaxation produced by a high concentration of papaverine. Drug X and Drug Y both bind the beta-2 adrenergic receptor; Drug Z acts through a different signaling pathway. All three curves are sigmoid on a log scale. The investigators report the concentration giving half of each drug maximal effect (EC50) and the maximal effect (Emax). The group leader wants to choose a candidate for further work that will give the greatest possible relaxation of airway muscle in severe bronchospasm, regardless of how much drug is needed, as long as side effects are acceptable. The results are shown in the graph and table.',
 ex:[{t:'line',title:'Concentration-response curves for bronchial relaxation',x:{label:'log concentration (nM)',min:-1,max:4,step:1},y:{label:'Relaxation (% of maximum)',min:0,max:100,step:20},series:[{name:'Drug X',pts:[[-1,4],[0,20],[0.5,35],[1,48],[1.5,56],[2,58],[3,60],[4,60]]},{name:'Drug Y',pts:[[-1,0],[0,2],[1,10],[1.5,25],[2,50],[2.5,75],[3,92],[4,98]]},{name:'Drug Z',pts:[[-1,0],[0,0],[1,2],[2,8],[3,30],[3.5,48],[4,58]],dash:true}]}],
 labs:[['Drug X EC50','10 nM'],['Drug X Emax','60%'],['Drug Y EC50','100 nM'],['Drug Y Emax','98%'],['Drug Z EC50','About 3,000 nM'],['Drug Z Emax','About 60%'],['Receptor, X and Y','Beta-2 adrenergic'],['Receptor, Z','Other pathway'],['Precontraction','Methacholine'],['Reference full relaxation','Papaverine']],
 ask:'Which statement best describes these drugs and the choice for further development?',
 c:[
  ['Drug X should be chosen because it is the most potent and therefore produces the greatest effect', 'Higher potency does not mean a higher maximal effect.'],
  ['Drug X is a competitive antagonist because its curve is shifted left', 'An antagonist alone produces no effect; Drug X produces relaxation.'],
  ['Drug Y is more potent than Drug X', 'Drug Y needs a 10-fold higher concentration to reach half its maximal effect.'],
  ['Efficacy is determined by the EC50 value', 'EC50 reflects potency; Emax reflects efficacy.'],
  ['Drug Z is more potent than Drug X because it acts on a different receptor', 'Drug Z has the highest EC50, so it is the least potent.'],
  ['Drug Z has the same efficacy as Drug Y', 'Drug Z plateaus near 60%, far below Drug Y.'],
  ['Drug X is more potent than Drug Y, but Drug Y has greater efficacy and should be chosen; Drug X behaves as a partial agonist', 'Correct. Potency is the concentration needed for a given effect (lower EC50 means more potent), seen as a leftward shift. Efficacy is the maximal effect (Emax), seen as curve height. Drug X has a lower EC50 (more potent) but plateaus at 60% (partial agonist at the same receptor), while Drug Y reaches nearly full relaxation (full agonist, higher efficacy). For maximal effect, efficacy matters more than potency. A partial agonist can also act as an antagonist when a full agonist is present.']
 ], a:6,
 k:'Potency is the EC50 (leftward shift); efficacy is Emax (curve height). For the greatest possible effect choose the drug with highest efficacy; a lower-Emax agonist at the same receptor is a partial agonist.'
},
{
 id:'gp204', s:'General principles', d:'Microbiology',
 q:'A 58-year-old woman is receiving chemotherapy for acute myeloid leukemia and develops fever while neutropenic. She has had several courses of intravenous vancomycin over the past 3 months. Temperature is 39.0 C, pulse 118/min, and blood pressure 102/60 mm Hg. A tunneled central line site is mildly red. Blood cultures from the line and a peripheral vein grow gram-positive cocci in pairs and short chains that are catalase-negative, grow in 6.5% sodium chloride, and hydrolyze esculin in bile. Susceptibility testing shows high-level resistance to vancomycin. Molecular testing of the isolate finds a gene cluster inside a mobile DNA element that can cut itself out and insert into plasmids or the chromosome, and the same element is found in an unrelated enterococcal species from another patient on the same unit. The infection control team explains how this element changes the drug target and how it spread between strains. She has been hospitalized for 3 weeks and has received cefepime, vancomycin, and fluconazole during this admission. She has no allergies. The line was placed 2 months ago. The infection control team notes that two other patients on the same unit have had resistant organisms in their stool. An echocardiogram shows no valve vegetations. Laboratory studies are shown.',
 labs:[['Absolute neutrophil count','80/mm3 (1,500-8,000)'],['Hemoglobin','7.8 g/dL (12.0-16.0)'],['Platelet count','14,000/mm3 (150,000-400,000)'],['Lactate','2.6 mmol/L (0.5-2.2)'],['Creatinine','1.1 mg/dL (0.6-1.2)'],['Organism','Enterococcus faecium'],['Vancomycin MIC','More than 256 microg/mL'],['Ampicillin','Resistant'],['Linezolid','Susceptible'],['Resistance genes','vanA cluster on a transposon (Tn1546)']],
 ask:'How does this resistance element prevent vancomycin from working?',
 c:[
  ['It changes the terminal D-alanine-D-alanine of cell wall precursors to D-alanine-D-lactate, which vancomycin binds poorly', 'Correct. Vancomycin binds the D-Ala-D-Ala end of peptidoglycan precursors, blocking transglycosylation and transpeptidation. The vanA operon, carried on transposon Tn1546 (often on a plasmid), encodes enzymes that make D-Ala-D-Lac instead, lowering vancomycin binding about 1,000-fold. Transposons are DNA segments that move by transposase between sites in the same cell (chromosome to plasmid), and plasmid transfer by conjugation then spreads them between strains and species. Linezolid or daptomycin is used for VRE.'],
  ['It encodes an efflux pump that removes vancomycin from the cytoplasm', 'Vancomycin acts outside the cell membrane on cell wall precursors.'],
  ['It makes a beta-lactamase that cleaves vancomycin', 'Vancomycin is a glycopeptide, not a beta-lactam.'],
  ['It alters penicillin-binding protein 2a', 'Altered PBP2a (mecA) gives methicillin resistance in S. aureus.'],
  ['It mutates DNA gyrase', 'Gyrase mutations cause fluoroquinolone resistance.'],
  ['It was transferred between species by bacteriophage transduction only', 'Transposons spread mainly by moving onto plasmids that transfer by conjugation.'],
  ['It methylates the 23S ribosomal RNA', 'Ribosomal methylation (erm) causes macrolide resistance.']
 ], a:0,
 k:'vanA (on transposon Tn1546) changes D-Ala-D-Ala to D-Ala-D-Lac, blocking vancomycin binding; transposons jump between DNA sites and spread via conjugative plasmids.'
},
{
 id:'gp205', s:'General principles', d:'Immunology',
 q:'A vaccine research group studies the antibody response to a protein-conjugated vaccine in healthy adult volunteers who have never been exposed to the antigen. Volunteers receive a first dose on day 0 and a booster of the same vaccine on day 60. Serum is collected at intervals, and antigen-specific IgM and IgG are measured by ELISA, along with the avidity of the IgG antibodies (how tightly they bind). The investigators plot the titers on a log scale. After the first dose, IgM appears around day 7 and peaks at day 10 to 14, while IgG rises more slowly. After the booster, the response is much faster and larger. Lymph node biopsies taken from a subset of volunteers after the booster show large germinal centers. The results are shown in the graph and table.',
 ex:[{t:'line',title:'Antigen-specific antibody titers after vaccination',x:{label:'Day',min:0,max:100,step:10},y:{label:'log10 titer',min:0,max:5,step:1},series:[{name:'IgM',pts:[[0,0],[5,0.5],[10,2.2],[14,2.4],[21,1.6],[30,0.9],[60,0.4],[65,1.2],[70,1.4],[80,0.8],[100,0.4]]},{name:'IgG',pts:[[0,0],[7,0.2],[14,1.5],[21,2.2],[30,2.4],[60,1.8],[63,2.6],[67,4],[70,4.5],[80,4.4],[100,4.1]]}]}],
 labs:[['Day of first IgM detection','7'],['Peak IgM, primary','Day 14'],['Peak IgG, primary','Day 30, log titer 2.4'],['Peak IgG, after booster','Day 70, log titer 4.5'],['Lag before IgG rise, booster','About 3 days'],['IgG avidity, day 30','Low'],['IgG avidity, day 80','High'],['Germinal centers after booster','Large'],['Antigen','Protein-conjugated vaccine'],['Volunteers','Antigen-naive adults']],
 ask:'Which process best explains the higher avidity of IgG after the booster dose?',
 c:[
  ['Somatic hypermutation of immunoglobulin variable genes in germinal center B cells, with selection of cells whose receptors bind antigen best', 'Correct. In germinal centers, activation-induced cytidine deaminase (AID) introduces point mutations into variable regions (somatic hypermutation). B cells with higher-affinity receptors capture more antigen from follicular dendritic cells and get more help from T follicular helper cells, so they survive (affinity maturation). Memory B cells formed after the first dose respond faster to the booster with a short lag, mostly IgG, at higher titers and higher avidity. Class switching (also AID-dependent, with CD40L and cytokines) changes isotype but not affinity.'],
  ['VDJ recombination in the bone marrow', 'VDJ recombination creates the initial diversity before antigen exposure.'],
  ['Class switching from IgM to IgG', 'Class switching changes the constant region (isotype), not antigen binding strength.'],
  ['T-independent activation of B cells by polysaccharide', 'Polysaccharide antigens alone give weak memory and little affinity maturation; conjugation to protein gives T-cell help.'],
  ['Alternative splicing producing membrane versus secreted antibody', 'This determines the form of the antibody, not its affinity.'],
  ['Clonal deletion of self-reactive B cells', 'Negative selection removes self-reactive cells; it does not increase affinity.'],
  ['Increased production of pentameric IgM', 'Pentameric IgM has high avidity from many binding sites, but IgM is a small part of the booster response.']
 ], a:0,
 k:'Booster responses are faster, larger, mostly IgG, and higher in avidity because germinal center B cells undergo somatic hypermutation and affinity selection (affinity maturation).'
},
{
 id:'gp206', s:'General principles', d:'Biochemistry',
 q:'A 64-year-old man is seen in the preoperative clinic 10 days before an elective hip replacement. He has stable coronary artery disease with a stent placed 3 years ago, and he takes low-dose aspirin daily, along with atorvastatin and metoprolol. He has no history of bleeding problems. Temperature is 36.7 C, pulse 62/min, and blood pressure 128/76 mm Hg. Examination is unremarkable except for limited, painful hip rotation. After discussion with his cardiologist, the surgeon asks him to stop aspirin 7 days before surgery. A medical student asks why the antiplatelet effect lasts so long when aspirin itself has a plasma half-life of only about 20 minutes, while the effect of ibuprofen on platelets wears off within a day. The attending explains the type of enzyme inhibition each drug causes and the biology of the platelet. Laboratory studies are shown.',
 labs:[['Platelet count','238,000/mm3 (150,000-400,000)'],['Hemoglobin','14.1 g/dL (13.5-17.5)'],['PT','12.2 s (11-13.5)'],['aPTT','30 s (25-35)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Thromboxane B2, serum','Markedly reduced'],['Arachidonic acid aggregation','Absent'],['ADP aggregation','Mildly reduced secondary wave'],['Platelet life span','About 7-10 days'],['Aspirin plasma half-life','About 20 minutes']],
 ask:'Which statement best explains why aspirin must be stopped days before surgery?',
 c:[
  ['Aspirin is a reversible competitive inhibitor with a long half-life', 'Aspirin has a very short half-life; its long effect comes from irreversible inhibition.'],
  ['Aspirin is stored in platelet granules and released slowly', 'Aspirin is not stored in platelets.'],
  ['Aspirin destroys platelets, which take 7 days to be replaced', 'The platelet count is normal; platelets remain but cannot make thromboxane.'],
  ['Aspirin irreversibly acetylates platelet COX-1, and platelets lack a nucleus to make new enzyme, so function returns only as new platelets are made', 'Correct. Aspirin covalently acetylates a serine in the active site of COX-1 (and COX-2), an irreversible inhibition that lowers Vmax and cannot be overcome by more substrate. Anucleate platelets cannot synthesize new COX-1, so thromboxane A2 production stays low for the platelet life span (7 to 10 days); about 10% of platelets are replaced daily. Ibuprofen is a reversible competitive inhibitor whose effect ends as the drug is cleared.'],
  ['Aspirin raises the Km of COX-1 without changing Vmax', 'Raising Km without changing Vmax describes competitive inhibition.'],
  ['Aspirin inhibits synthesis of vitamin K-dependent clotting factors', 'That describes warfarin; PT is normal here.'],
  ['Aspirin blocks the platelet P2Y12 receptor irreversibly', 'Clopidogrel and prasugrel irreversibly block P2Y12; aspirin targets COX-1.']
 ], a:3,
 k:'Aspirin irreversibly acetylates COX-1; anucleate platelets cannot make new enzyme, so the effect lasts the platelet life span (stop about 7 days before surgery), unlike reversible NSAIDs.'
},
{
 id:'gp207', s:'General principles', d:'Genetics',
 q:'A 31-year-old woman and her husband come to a genetics clinic after the birth of their second child with Down syndrome. Their first child, a 4-year-old daughter, has Down syndrome with a karyotype of 46,XX,der(21;21)(q10;q10),+21. Their newborn son has the same type of karyotype. The mother is healthy and has had no miscarriages. The father is 33 years old and healthy. The couple would like to have another child and asks about their chances. Parental karyotypes are performed. The mother has 45 chromosomes, including one chromosome made of two long arms of chromosome 21 joined at the centromere, and no other copy of chromosome 21. The father has a normal karyotype. Temperature, pulse, and blood pressure are normal in both parents. Examination of the mother is normal. Laboratory studies are shown.',
 labs:[['First child karyotype','46,XX,der(21;21)(q10;q10),+21'],['Second child karyotype','46,XY,der(21;21)(q10;q10),+21'],['Mother karyotype','45,XX,der(21;21)(q10;q10)'],['Father karyotype','46,XY'],['Mother age','31 years'],['Prior miscarriages','None'],['Maternal TSH','2.1 microU/mL (0.5-4.5)'],['Maternal hemoglobin','13.0 g/dL (12.0-16.0)'],['Prior pregnancy screening','Not done'],['Family history','No other affected relatives']],
 ask:'What is the chance that a future pregnancy carried to term by this couple will result in a child with Down syndrome?',
 c:[
  ['About 10 to 15%', 'This is the empiric risk for a female 14;21 translocation carrier.'],
  ['Zero, because the mother has a balanced karyotype', 'Balanced carriers are healthy but produce unbalanced gametes.'],
  ['About 1%, the same as the general population at her age', 'This applies to nondisjunction trisomy, not a 21;21 carrier.'],
  ['About 50%', 'Half would be expected if she had one normal 21 and one translocation chromosome, which is not the case.'],
  ['About 2 to 3%, the risk for a male 14;21 carrier', 'The father has a normal karyotype; the mother carries a 21;21 translocation.'],
  ['About 25%, as in autosomal recessive inheritance', 'Down syndrome is not inherited in a recessive pattern.'],
  ['Nearly 100%, because every egg either contains the fused 21;21 chromosome (giving trisomy 21) or lacks chromosome 21 (giving nonviable monosomy)', 'Correct. A Robertsonian translocation fuses the long arms of two acrocentric chromosomes (13, 14, 15, 21, 22). A balanced carrier of a 21;21 translocation has two copies of 21q on one chromosome. Each gamete carries either that chromosome (two doses of 21q, so the zygote has trisomy 21) or no chromosome 21 (monosomy 21, which miscarries). All liveborn children have Down syndrome, so options include donor eggs. For a 14;21 carrier mother, the observed risk is about 10 to 15%.']
 ], a:6,
 k:'A parent with a 21;21 Robertsonian translocation produces only trisomic or monosomic zygotes, so nearly all liveborn children have Down syndrome.'
},
{
 id:'gp208', s:'General principles', d:'Pathology',
 q:'A 62-year-old man comes to the clinic because of 6 months of fatigue, swelling of his legs, and foamy urine. He has also noticed that his tongue seems larger and that he bites it when eating, and that he bruises easily around his eyes after coughing. He has numbness and tingling in both hands at night. He becomes lightheaded when he stands up quickly. Temperature is 36.6 C, pulse 88/min, and blood pressure 102/68 mm Hg supine and 82/56 mm Hg standing. Examination shows macroglossia with tooth indentations, purpura around both eyes, pitting edema to the knees, and a positive Tinel sign at both wrists. The liver edge is 4 cm below the costal margin. Echocardiography shows thick ventricular walls with a sparkling appearance and diastolic dysfunction, while the ECG shows low voltage. A fat pad aspirate stained with Congo red shows apple-green birefringence under polarized light. He has no history of chronic infection or inflammatory disease. He takes no medications other than occasional ibuprofen for hand pain. Laboratory studies are shown.',
 labs:[['Urine protein','6.8 g/24 h'],['Albumin','2.2 g/dL (3.5-5.5)'],['Creatinine','1.4 mg/dL (0.7-1.3)'],['Serum free lambda light chain','310 mg/L (5.7-26.3)'],['Serum free kappa light chain','12 mg/L (3.3-19.4)'],['Kappa/lambda ratio','0.04 (0.26-1.65)'],['Serum immunofixation','Monoclonal lambda light chain'],['Bone marrow','12% lambda-restricted plasma cells'],['NT-proBNP','4,200 pg/mL (less than 125)'],['Calcium','9.1 mg/dL (8.4-10.2)']],
 ask:'What is the precursor protein of the deposits in this patient, and how does it differ from the amyloid seen with chronic inflammation?',
 c:[
  ['Amyloid precursor protein (A-beta)', 'This forms plaques in Alzheimer disease and cerebral amyloid angiopathy.'],
  ['Immunoglobulin light chains (AL) made by a plasma cell clone, unlike serum amyloid A (AA), an acute phase protein in chronic inflammation', 'Correct. All amyloid forms beta-pleated sheet fibrils that stain with Congo red and show apple-green birefringence. In AL amyloidosis, a clonal plasma cell disorder (often lambda) secretes light chains that misfold and deposit in the heart, kidney (nephrotic syndrome), tongue, nerves (carpal tunnel, autonomic neuropathy), and vessels (periorbital purpura). AA amyloid comes from serum amyloid A made by the liver under IL-6 in chronic inflammation (rheumatoid arthritis, familial Mediterranean fever). Treatment of AL targets the plasma cell clone.'],
  ['Islet amyloid polypeptide (amylin)', 'Amylin deposits in islets in type 2 diabetes.'],
  ['Beta-2 microglobulin', 'This deposits in long-term dialysis patients.'],
  ['Mutant transthyretin', 'Hereditary ATTR amyloid causes neuropathy and cardiomyopathy without a monoclonal light chain.'],
  ['Calcitonin', 'Calcitonin-derived amyloid occurs in medullary thyroid carcinoma.'],
  ['Serum amyloid A protein made by the liver', 'This is AA amyloid, from chronic inflammation; this patient has a monoclonal lambda light chain.']
 ], a:1,
 k:'AL amyloid comes from monoclonal light chains (often lambda) and causes nephrotic syndrome, restrictive cardiomyopathy, macroglossia, and periorbital purpura; AA amyloid comes from serum amyloid A in chronic inflammation.'
},
{
 id:'gp209', s:'General principles', d:'Physiology',
 q:'A physiology laboratory measures body fluid compartments in a healthy 70-kg male volunteer using indicator-dilution methods. Each tracer is injected intravenously, allowed to distribute, and corrected for urinary losses. Heavy water (deuterium oxide) is given first, followed by inulin and then Evans blue dye, which binds tightly to plasma albumin. After equilibration, plasma concentrations are measured. The hematocrit is 45%. Students are asked to calculate each compartment volume as the amount of tracer given divided by its equilibrium concentration, and then to derive the compartments that cannot be measured directly. The results are shown.',
 ex:[{t:'table',title:'Indicator-dilution data',head:['Tracer','Amount injected','Equilibrium plasma concentration','Distributes in'],rows:[['Deuterium oxide','84 g','2 g/L','Total body water'],['Inulin','1,400 mg','100 mg/L','Extracellular fluid'],['Evans blue','30 mg','10 mg/L','Plasma volume'],['Hematocrit','45%','-','-']]}],
 labs:[['Body weight','70 kg'],['Hematocrit','45%'],['Plasma sodium','140 mEq/L (136-145)'],['Plasma osmolality','288 mOsm/kg (275-295)'],['Plasma albumin','4.3 g/dL (3.5-5.5)'],['Urinary tracer losses','Corrected'],['Equilibration time, inulin','About 1 hour'],['Equilibration time, deuterium','About 3 hours'],['Blood pressure','118/74 mm Hg'],['Condition','Fasting, euvolemic']],
 ask:'Based on these data, what are his intracellular fluid volume and total blood volume?',
 c:[
  ['Intracellular fluid 11 L; blood volume 5.5 L', '11 L is the interstitial fluid volume.'],
  ['Intracellular fluid 42 L; blood volume 5.5 L', '42 L is total body water, not ICF.'],
  ['Intracellular fluid 56 L; blood volume 5.5 L', 'ICF cannot exceed total body water.'],
  ['Intracellular fluid 28 L; blood volume 3 L', 'Plasma volume must be divided by (1 minus hematocrit) to give blood volume.'],
  ['Intracellular fluid 28 L; blood volume 6.7 L', 'Dividing plasma volume by the hematocrit rather than by (1 minus hematocrit) gives this incorrect value.'],
  ['Intracellular fluid 28 L; blood volume about 5.5 L', 'Correct. Total body water = 84 g / 2 g/L = 42 L (60% of 70 kg). ECF = 1,400 mg / 100 mg/L = 14 L. ICF = TBW minus ECF = 28 L (two-thirds of TBW). Plasma volume = 30 mg / 10 mg/L = 3 L. Blood volume = plasma volume / (1 minus hematocrit) = 3 / 0.55, about 5.5 L. Interstitial fluid = ECF minus plasma = 11 L. Inulin and mannitol mark ECF, Evans blue and radio-albumin mark plasma, and labeled red cells mark red cell volume.'],
  ['Intracellular fluid 14 L; blood volume 3 L', '14 L is the ECF and 3 L is the plasma volume.']
 ], a:5,
 k:'TBW (D2O), ECF (inulin), and plasma (Evans blue) are measured by dilution; ICF = TBW - ECF, interstitial = ECF - plasma, and blood volume = plasma / (1 - Hct).'
},
{
 id:'bc127', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 19-year-old woman is brought to the emergency department 90 minutes after a family member found her confused, vomiting, and then having a generalized seizure. She was recently started on medication for latent tuberculosis after a positive screening test at her new job. Her family found an empty pill bottle of that medication next to her, and she had been upset after an argument. She has no history of seizures. On arrival she has a second generalized tonic-clonic seizure lasting 3 minutes that does not stop after two doses of intravenous lorazepam. Temperature is 37.9 C, pulse 132/min, respirations 28/min, and blood pressure 146/88 mm Hg. Pupils are 5 mm and reactive. Arterial blood gas shows a severe anion gap metabolic acidosis. The toxicologist recommends a gram-for-gram dose of a specific vitamin, given intravenously, and the seizures stop within minutes. Laboratory studies are shown.',
 labs:[['Arterial pH','7.02 (7.35-7.45)'],['Bicarbonate','8 mEq/L (22-28)'],['Anion gap','28 mEq/L (8-16)'],['Lactate','14 mmol/L (0.5-2.2)'],['Glucose','164 mg/dL (70-99)'],['Sodium','140 mEq/L (136-145)'],['Creatine kinase','1,800 U/L (20-200)'],['ALT','32 U/L (10-40)'],['Serum ethanol','Not detected'],['Head CT','Normal']],
 ask:'Which enzymatic step is impaired, causing seizures that do not respond to benzodiazepines?',
 c:[
  ['GABA transaminase breakdown of GABA', 'GABA transaminase also uses PLP, but its loss would raise GABA; vigabatrin blocks it to treat seizures.'],
  ['Glutamine synthetase in astrocytes', 'This enzyme detoxifies ammonia and is not B6-dependent.'],
  ['Tyrosine hydroxylase in dopamine synthesis', 'Tyrosine hydroxylase uses tetrahydrobiopterin, not B6.'],
  ['Monoamine oxidase in serotonin breakdown', 'MAO inhibition causes hypertensive or serotonergic reactions, not B6-responsive seizures.'],
  ['Glutamate decarboxylase conversion of glutamate to GABA, which needs pyridoxal phosphate', 'Correct. Isoniazid depletes vitamin B6: it forms a hydrazone with pyridoxine and inhibits pyridoxine phosphokinase, lowering pyridoxal 5-phosphate (PLP). Glutamate decarboxylase (GAD) needs PLP to make GABA, so GABA falls while excitatory glutamate builds up. Benzodiazepines enhance GABA-A receptor responses but work poorly when little GABA is present. Prolonged seizures cause lactic acidosis. IV pyridoxine restores GABA synthesis; therapeutic isoniazid is given with B6 to prevent neuropathy.'],
  ['Thiamine-dependent pyruvate dehydrogenase', 'Thiamine treats Wernicke encephalopathy, not isoniazid seizures.'],
  ['Acetylcholinesterase in synapses', 'Inhibition causes cholinergic crisis, treated with atropine and pralidoxime.']
 ], a:4,
 k:'Isoniazid depletes pyridoxal phosphate, the cofactor of glutamate decarboxylase, so GABA falls and seizures resist benzodiazepines; IV pyridoxine is the antidote.'
},
{
 id:'bc128', s:'Biochem & genetics', d:'Genetics',
 q:'A 36-year-old woman at 11 weeks of gestation comes for prenatal counseling after a cell-free DNA screening test from her blood was reported as high risk for trisomy 13. This is her second pregnancy; her first child is healthy. She has no family history of chromosome disorders. She is anxious and asks whether the result means the fetus definitely has the condition and whether she should make decisions now. Temperature is 36.8 C, pulse 84/min, and blood pressure 112/70 mm Hg. Transvaginal ultrasound shows a single fetus with heart activity and a nuchal translucency of 2.1 mm; no structural abnormality is seen at this stage. The counselor explains that the cell-free DNA in maternal blood comes mostly from the placenta, not the fetus itself, and that for rarer trisomies the positive predictive value is lower than for trisomy 21. She has not had any bleeding or abdominal pain. She has no history of cancer or organ transplant. Her prior pregnancy was uncomplicated, and her child was born at term. Her partner is 38 years old and healthy. She has been taking a prenatal vitamin with folic acid since before conception and does not smoke or drink alcohol. Laboratory studies are shown.',
 labs:[['Cell-free DNA, chromosome 13','High risk'],['Cell-free DNA, chromosome 21','Low risk'],['Cell-free DNA, chromosome 18','Low risk'],['Fetal fraction','9%'],['Nuchal translucency','2.1 mm (normal)'],['Maternal age','36 years'],['Estimated PPV, trisomy 13 at this age','About 50%'],['Maternal hemoglobin','12.1 g/dL (11.0-14.0)'],['Blood type','O positive'],['Rubella IgG','Immune']],
 ask:'Which is the most appropriate next step?',
 c:[
  ['Perform a fetal MRI now', 'MRI at 11 weeks cannot establish a chromosomal diagnosis.'],
  ['Treat the result as diagnostic and discuss termination', 'Screening results should be confirmed with diagnostic testing before decisions.'],
  ['Offer a diagnostic test that samples fetal or placental cells for karyotype, such as chorionic villus sampling now or amniocentesis after 15 weeks', 'Correct. Cell-free DNA testing is a screening test; its DNA comes from placental trophoblast, so confined placental mosaicism can give false positives, and for rare trisomies the positive predictive value is modest. Decisions should follow a diagnostic test: CVS (10 to 13 weeks; also subject to placental mosaicism) or amniocentesis (15 weeks or later; samples fetal cells in amniotic fluid). Patau syndrome (trisomy 13) features include holoprosencephaly, cleft lip and palate, polydactyly, and cutis aplasia.'],
  ['Reassure her because the nuchal translucency is normal', 'A normal NT does not rule out trisomy 13.'],
  ['Obtain maternal serum alpha-fetoprotein', 'AFP screens for neural tube defects and is not diagnostic for trisomy.'],
  ['Obtain a parental karyotype only', 'Most trisomy 13 is from nondisjunction; parental karyotype does not test the fetus.'],
  ['Repeat the cell-free DNA test in 4 weeks', 'Repeating a screening test does not provide a diagnosis.']
 ], a:2,
 k:'Cell-free DNA is screening (placental DNA, false positives from placental mosaicism, lower PPV for rare trisomies); confirm with CVS or amniocentesis before decisions.'
},
{
 id:'bc129', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 23-year-old woman is brought to the emergency department because of confusion and vomiting that began 1 day after she started a high-protein diet supplement to build muscle. She has always disliked meat and has had occasional episodes of severe headache and vomiting after large meals since childhood. Her younger brother died at 4 days of age of what was called overwhelming sepsis. She takes no medications. Temperature is 36.9 C, pulse 96/min, respirations 24/min, and blood pressure 124/76 mm Hg. She is disoriented and has asterixis. There is no jaundice or hepatomegaly. A genetic test later shows a heterozygous pathogenic variant in an X-linked gene for a mitochondrial urea cycle enzyme, and the team explains why a woman can be affected when she has one normal copy. Laboratory studies are shown.',
 labs:[['Ammonia, plasma','268 micromol/L (15-50)'],['BUN','4 mg/dL (7-20)'],['Glucose','92 mg/dL (70-99)'],['Arterial pH','7.48 (7.35-7.45)'],['PCO2','30 mm Hg (35-45)'],['ALT','46 U/L (10-40)'],['INR','1.1'],['Plasma citrulline','Low'],['Plasma glutamine','Markedly elevated'],['Urine orotic acid','Markedly elevated']],
 ask:'Which statement best explains her disease and the elevated orotic acid?',
 c:[
  ['Carbamoyl phosphate synthetase I deficiency', 'CPS I deficiency has hyperammonemia with low orotic acid and is autosomal recessive.'],
  ['Acute liver failure', 'Normal INR and near-normal ALT argue against liver failure.'],
  ['Mitochondrial inheritance from her mother', 'The gene is X-linked; she has a heterozygous variant, not an mtDNA mutation.'],
  ['Hereditary orotic aciduria from UMP synthase deficiency', 'This causes megaloblastic anemia with orotic aciduria but no hyperammonemia.'],
  ['Arginase deficiency', 'Arginase deficiency causes spastic diplegia with high arginine and little hyperammonemia.'],
  ['Ornithine transcarbamylase deficiency; carbamoyl phosphate cannot join ornithine and is diverted into pyrimidine synthesis, while unfavorable X-inactivation in liver cells leaves her with too little enzyme', 'Correct. OTC deficiency is the most common urea cycle disorder and is X-linked. Accumulated carbamoyl phosphate leaks into the cytosol and enters pyrimidine synthesis, raising orotic acid, while citrulline is low. Hemizygous males often die as newborns; heterozygous females can be symptomatic if X-inactivation favors the mutant allele in hepatocytes, often presenting after protein loads. Hyperammonemia causes respiratory alkalosis and encephalopathy. Treatment includes protein restriction and nitrogen scavengers such as sodium phenylbutyrate.'],
  ['Argininosuccinate lyase deficiency', 'This raises argininosuccinic acid and citrulline and is autosomal recessive.']
 ], a:5,
 k:'OTC deficiency (X-linked) causes hyperammonemia with low citrulline and high orotic acid; heterozygous females can be affected by skewed X-inactivation.'
},
{
 id:'bc130', s:'Biochem & genetics', d:'Genetics',
 q:'A 2-year-old girl is evaluated for developmental delay and a heart murmur. She was born at term with low birth weight and had poor feeding and irritability as an infant. She started walking at 20 months and says only a few words. Her parents say she is very friendly with strangers and loves music. She had high blood calcium measured once in infancy. Temperature is 36.9 C, pulse 118/min, and blood pressure 112/68 mm Hg in the right arm. She has a broad forehead, periorbital fullness, a short upturned nose, a long philtrum, full lips, and a star-like pattern in the irises. A harsh systolic murmur is heard at the upper right sternal border radiating to the neck. Echocardiography shows narrowing of the aorta just above the valve. A standard G-banded karyotype is normal. The geneticist explains that the suspected deletion is too small to see on a routine karyotype and orders a test to confirm it. Her parents are healthy and unrelated, and there is no family history of heart disease or developmental delay. She was treated with a low-calcium formula as an infant. Her hearing is sensitive to loud noises, and she covers her ears when the vacuum cleaner runs. Her growth is at the 5th percentile. Laboratory studies are shown.',
 labs:[['Calcium','10.9 mg/dL (8.8-10.8)'],['Phosphate','5.2 mg/dL (4.5-6.5)'],['PTH','Low-normal'],['Creatinine','0.3 mg/dL (0.2-0.4)'],['TSH','3.2 microU/mL (0.7-6.0)'],['Hemoglobin','11.8 g/dL (10.5-13.5)'],['G-banded karyotype','46,XX, normal'],['Echocardiogram','Supravalvular aortic stenosis'],['Renal ultrasound','Normal'],['Hearing test','Hyperacusis']],
 ask:'Which test is most appropriate to confirm the diagnosis?',
 c:[
  ['Fluorescence in situ hybridization or chromosomal microarray to detect a microdeletion at 7q11.23 including the elastin gene', 'Correct. Williams syndrome is a 1.5 to 1.8 Mb deletion of 7q11.23, below the resolution of routine G-banding (about 5 to 10 Mb). FISH with an ELN probe or chromosomal microarray (which detects copy number changes across the genome) confirms it. Elastin haploinsufficiency causes supravalvular aortic stenosis and arterial stenoses; other features are elfin facies, overfriendly personality, intellectual disability with strong verbal skills, and hypercalcemia (increased sensitivity to vitamin D).'],
  ['Southern blot for trinucleotide repeat expansion', 'Repeat expansion testing is used for fragile X and Huntington disease.'],
  ['Sequencing of FBN1', 'FBN1 mutations cause Marfan syndrome with aortic root dilation, not stenosis.'],
  ['FISH for 22q11.2 deletion', '22q11.2 deletion causes conotruncal heart defects, hypocalcemia, and thymic hypoplasia.'],
  ['Sweat chloride testing', 'Sweat testing diagnoses cystic fibrosis.'],
  ['Repeat routine karyotype at higher magnification', 'A deletion this small is usually not visible on standard karyotype.'],
  ['Methylation analysis of 15q11-q13', 'This tests for Prader-Willi and Angelman syndromes.']
 ], a:0,
 k:'Williams syndrome (7q11.23 microdeletion, ELN) is below karyotype resolution; confirm by FISH or chromosomal microarray. Features: supravalvular aortic stenosis, hypercalcemia, elfin face, friendly personality.'
},
{
 id:'bc131', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 6-day-old boy is brought to the emergency department because of poor feeding, vomiting, and lethargy that began on day 4. His parents are from a Mennonite community and are first cousins. He was born at home after an uncomplicated pregnancy and has not had newborn screening. His mother says his diapers and ear wax have a sweet, burnt-sugar smell. Temperature is 36.4 C, pulse 150/min, and respirations 50/min. He alternates between lethargy and stiff extension of the arms and legs with bicycling movements. The anterior fontanelle is full. Urine dinitrophenylhydrazine test is positive for keto acids. Plasma amino acid analysis is performed. The team starts a special formula and arranges dialysis, and the metabolic specialist also starts a vitamin that some patients with this disorder respond to. Laboratory studies are shown.',
 labs:[['Glucose','48 mg/dL (50-90)'],['Ammonia','62 micromol/L (less than 110 in newborns)'],['Arterial pH','7.24 (7.35-7.45)'],['Anion gap','22 mEq/L (8-16)'],['Plasma leucine','2,100 micromol/L (50-200)'],['Plasma isoleucine','Elevated'],['Plasma valine','Elevated'],['Alloisoleucine','Present'],['Urine keto acids','Positive'],['Head ultrasound','Cerebral edema']],
 ask:'Which enzyme is deficient, and which vitamin is used as a cofactor supplement?',
 c:[
  ['Phenylalanine hydroxylase; tetrahydrobiopterin', 'PKU raises phenylalanine and causes a musty odor, not acute neonatal encephalopathy.'],
  ['Propionyl-CoA carboxylase; biotin', 'Propionic acidemia causes acidosis and hyperammonemia without branched-chain amino acid elevation.'],
  ['Cystathionine beta-synthase; pyridoxine', 'Homocystinuria causes lens dislocation and thrombosis.'],
  ['Branched-chain alpha-keto acid dehydrogenase; thiamine (B1)', 'Correct. Maple syrup urine disease is an autosomal recessive deficiency of branched-chain alpha-keto acid dehydrogenase, a mitochondrial complex like pyruvate dehydrogenase that uses thiamine pyrophosphate, lipoate, CoA, FAD, and NAD. Leucine, isoleucine, and valine and their keto acids build up; alloisoleucine is diagnostic. Leucine is the most neurotoxic, causing cerebral edema and encephalopathy. Treatment restricts branched-chain amino acids; a minority respond to thiamine. It is common in Mennonite populations.'],
  ['Methylmalonyl-CoA mutase; vitamin B12', 'Methylmalonic acidemia raises methylmalonic acid.'],
  ['Fumarylacetoacetate hydrolase; niacin', 'Tyrosinemia type 1 causes liver failure and is treated with nitisinone.'],
  ['Isovaleryl-CoA dehydrogenase; riboflavin', 'Isovaleric acidemia causes a sweaty-feet odor and affects only leucine catabolism.']
 ], a:3,
 k:'Maple syrup urine disease: branched-chain alpha-keto acid dehydrogenase deficiency (thiamine-dependent) raising leucine, isoleucine, valine; alloisoleucine is diagnostic; leucine causes cerebral edema.'
},
{
 id:'bc132', s:'Biochem & genetics', d:'Genetics',
 q:'A 3-week-old girl is brought to the clinic because her parents are worried about her unusual cry, which sounds like a mewing kitten. She was born at 38 weeks weighing 2.2 kg. She has fed poorly and has gained little weight. Her parents, both 28 years old, are healthy; they had two miscarriages before this pregnancy. Temperature is 36.8 C, pulse 150/min, and respirations 40/min. She has microcephaly, a round face, widely spaced eyes, epicanthal folds, low-set ears, and a small jaw. Muscle tone is low. A soft systolic murmur is heard at the left sternal border; echocardiography shows a small ventricular septal defect. A chromosome microarray shows a terminal deletion of the short arm of one chromosome 5 together with a small gain of material from the end of chromosome 10. The geneticist recommends a further test before the couple plans another pregnancy. Her parents are not related, and there is no family history of intellectual disability or birth defects. The pregnancy was uncomplicated, and prenatal ultrasound was normal apart from mild growth restriction. The two miscarriages occurred at 8 and 10 weeks. The parents would like to have another child and ask about the chance that this will happen again. Laboratory studies are shown.',
 labs:[['Birth weight','2.2 kg'],['Head circumference','Below 3rd percentile'],['Microarray','Deletion 5p15.2-pter; gain 10q26-qter'],['Echocardiogram','Small ventricular septal defect'],['Hemoglobin','15.2 g/dL (14.0-24.0)'],['Glucose','74 mg/dL (50-90)'],['TSH','4.1 microU/mL (0.7-11)'],['Hearing screen','Passed'],['Prior pregnancies','Two miscarriages'],['Parental ages','28 years each']],
 ask:'Which is the most appropriate next step for the parents?',
 c:[
  ['Sweat chloride test of both parents', 'Sweat testing is for cystic fibrosis carriers and is not relevant.'],
  ['Mitochondrial DNA sequencing of the mother', 'This is a nuclear chromosome rearrangement.'],
  ['Karyotype or FISH of both parents to look for a balanced reciprocal translocation between chromosomes 5 and 10', 'Correct. Cri-du-chat syndrome results from a 5p deletion (CTNND2 and TERT region), with a high-pitched cat-like cry, microcephaly, hypertelorism, intellectual disability, and heart defects. Most are new deletions, but about 10 to 15% come from a parent with a balanced translocation; here the extra 10q material and two miscarriages strongly suggest it. Parental testing defines recurrence risk and allows prenatal or preimplantation testing.'],
  ['Trinucleotide repeat testing of the father', 'Repeat expansions do not cause chromosomal deletions.'],
  ['Repeat microarray on the infant in 1 year', 'The result is clear; the question is recurrence risk in the parents.'],
  ['No further testing, because the deletion most likely arose new in the infant', 'A minority are inherited from a balanced translocation carrier, which the 10q gain suggests here.'],
  ['DNA methylation analysis of the infant', 'Methylation testing is for imprinting disorders.']
 ], a:2,
 k:'Cri-du-chat (5p deletion) is usually de novo, but an extra segment from another chromosome or recurrent miscarriages suggests a parental balanced translocation: karyotype or FISH the parents.'
},
{
 id:'mu155', s:'Multisystem', d:'Biochemistry',
 q:'A 15-month-old boy is brought to the emergency department because he was difficult to wake this morning. He had a stomach virus for 2 days with vomiting and has eaten almost nothing since yesterday afternoon. He was previously healthy, although his parents recall that a cousin died suddenly in infancy, and they were told it was sudden infant death. Newborn screening was done in another country and the results are not available. Temperature is 37.4 C, pulse 148/min, and respirations 32/min. He is lethargic and responds only to pain. The liver edge is 3 cm below the costal margin. There is no rash or neck stiffness. A bedside glucose is low, and a urine dipstick shows no ketones. He improves within minutes of intravenous dextrose. Acylcarnitine analysis is sent and shows a characteristic pattern. Laboratory studies are shown.',
 labs:[['Glucose','32 mg/dL (60-100)'],['Urine ketones','Negative'],['Beta-hydroxybutyrate, serum','0.1 mmol/L (low for fasting)'],['Free fatty acids','Markedly elevated'],['Ammonia','88 micromol/L (15-50)'],['ALT','112 U/L (10-40)'],['Uric acid','8.6 mg/dL (2.0-5.5)'],['Lactate','1.8 mmol/L (0.5-2.2)'],['Acylcarnitines','Elevated C8 (octanoylcarnitine)'],['Urine organic acids','Dicarboxylic acids, hexanoylglycine']],
 ask:'Why does this child develop hypoglycemia during fasting?',
 c:[
  ['Glucose-6-phosphatase is deficient, so glycogen cannot release free glucose', 'Von Gierke disease causes hypoglycemia with lactic acidosis and high triglycerides, and ketones may be present.'],
  ['Glycogen phosphorylase in muscle is deficient', 'McArdle disease causes exercise intolerance, not fasting hypoglycemia.'],
  ['Insulin levels are inappropriately high', 'Hyperinsulinism suppresses lipolysis, so free fatty acids would be low, not high.'],
  ['Carnitine is in excess and blocks gluconeogenesis', 'Carnitine is often secondarily low in MCAD deficiency.'],
  ['Fatty acid beta-oxidation stalls, so there is too little acetyl-CoA to activate pyruvate carboxylase for gluconeogenesis and too little to make ketones', 'Correct. Medium-chain acyl-CoA dehydrogenase (MCAD) deficiency, the most common fatty acid oxidation disorder (autosomal recessive), blocks oxidation of C6 to C12 acyl-CoAs. In fasting, the liver relies on fatty acid oxidation for energy, ATP, and acetyl-CoA; acetyl-CoA activates pyruvate carboxylase (gluconeogenesis) and feeds ketogenesis. The result is hypoketotic hypoglycemia, liver dysfunction, hyperammonemia, and possible sudden death. Elevated C8 acylcarnitine is characteristic. Management is avoidance of fasting and prompt glucose during illness.'],
  ['The liver cannot store glycogen because glycogen synthase is defective', 'Glycogen synthase deficiency causes fasting hypoglycemia with ketosis, not hypoketosis with C8 elevation.'],
  ['Cortisol deficiency prevents gluconeogenesis', 'Adrenal insufficiency would not give elevated C8 acylcarnitine or dicarboxylic aciduria.']
 ], a:4,
 k:'MCAD deficiency causes hypoketotic hypoglycemia in fasting: without beta-oxidation there is not enough acetyl-CoA to activate pyruvate carboxylase or form ketones; C8 acylcarnitine is high.'
},
{
 id:'mu156', s:'Multisystem', d:'Behavioral science',
 q:'A sleep medicine course presents overnight polysomnography from three healthy volunteers of different ages: a 1-month-old infant, a 25-year-old man, and a 78-year-old woman. None of them takes medication, and none has symptoms of a sleep disorder. Each recording lasts a full night in a quiet laboratory, and sleep stages are scored by standard criteria. The older woman reports that she now goes to bed at 9 PM, wakes before 5 AM, and naps in the afternoon, and that her sleep feels lighter than it used to, though she feels rested. Students are asked to describe how sleep architecture changes across the life span and to decide which of her findings are normal for her age. A summary of the recordings is shown.',
 ex:[{t:'bar',title:'Percentage of total sleep time by stage',cats:['N1','N2','N3 (slow wave)','REM'],series:[{name:'Infant (1 month)',vals:[5,20,25,50]},{name:'Adult (25 years)',vals:[5,50,20,25]},{name:'Older adult (78 years)',vals:[12,60,5,20]}],y:{label:'% of sleep',max:60}}],
 labs:[['Total sleep time, infant','15.5 hours/24 h'],['Total sleep time, adult','7.5 hours'],['Total sleep time, older adult','6.2 hours'],['Sleep onset REM, infant','Yes (active sleep at onset)'],['REM latency, adult','90 minutes'],['Awakenings after sleep onset, older adult','8 per night'],['Sleep efficiency, older adult','78%'],['Sleep efficiency, adult','94%'],['Apnea-hypopnea index, older adult','3/h (normal)'],['Periodic limb movements, older adult','None']],
 ask:'Which change in sleep with normal aging is shown by these recordings?',
 c:[
  ['N3 sleep increases with age, explaining lighter sleep', 'N3 decreases with age; lighter sleep reflects more N1 and awakenings.'],
  ['The circadian phase shifts later in older adults', 'A delayed phase is typical of adolescents; older adults advance.'],
  ['Her findings indicate obstructive sleep apnea', 'Her apnea-hypopnea index is normal.'],
  ['REM sleep increases to about half of sleep in older adults', 'REM is about 50% in newborns and falls with age.'],
  ['Older adults need about 2 more hours of sleep than young adults', 'Sleep need does not rise with age; total sleep time decreases.'],
  ['REM latency becomes longer than 3 hours with normal aging', 'REM latency is about 90 minutes in adults and short REM latency is seen in depression and narcolepsy.'],
  ['Slow-wave (N3) sleep declines markedly, nighttime awakenings increase, and the sleep phase shifts earlier', 'Correct. With age, total sleep time and sleep efficiency fall, N3 (deep, delta-wave) sleep declines greatly, N1 and awakenings increase, and the circadian rhythm advances (earlier bedtime and waking). REM declines slightly. Infants spend about half of sleep in REM (active sleep) and can enter REM at sleep onset, supporting brain development. Growth hormone release is linked to N3 sleep, and night terrors and sleepwalking arise from N3, which is why they are childhood disorders.']
 ], a:6,
 k:'Aging reduces N3 sleep, sleep efficiency, and total sleep, increases awakenings and N1, and advances the sleep phase; infants spend about 50% of sleep in REM.'
},
{
 id:'mu157', s:'Multisystem', d:'Immunology',
 q:'A 54-year-old woman comes to the clinic because of a rash on her legs, joint aches, and numbness in her feet for 3 months. The rash comes and goes and is worse in cold weather. She also reports fatigue. She received multiple blood transfusions after a car accident in 1988. Temperature is 37.1 C, pulse 84/min, and blood pressure 148/92 mm Hg. Examination shows palpable purpura on both lower legs, mild swelling of the hands without synovitis, and decreased light touch and vibration sense in a stocking distribution. The liver edge is palpable and firm. A blood sample drawn into a tube kept at room temperature forms a white precipitate after refrigeration overnight that dissolves again when warmed to 37 C. Skin biopsy shows leukocytoclastic vasculitis of small vessels with immune deposits. Laboratory studies are shown.',
 labs:[['Cryocrit','6%'],['Rheumatoid factor','Strongly positive'],['C4','4 mg/dL (15-45)'],['C3','78 mg/dL (90-180)'],['Creatinine','1.6 mg/dL (0.6-1.2)'],['Urinalysis','Protein 2+, red cell casts'],['ALT','88 U/L (10-40)'],['Platelet count','112,000/mm3 (150,000-400,000)'],['Cryoprecipitate content','Polyclonal IgG and monoclonal IgM kappa'],['Hepatitis C RNA','2.4 million IU/mL']],
 ask:'Which mechanism best explains the vasculitis in this patient?',
 c:[
  ['Antibodies against type IV collagen in glomerular basement membranes', 'Anti-GBM disease gives linear IgG deposits without purpura from cryoglobulins.'],
  ['A B-cell clone driven by chronic HCV makes IgM rheumatoid factor that binds IgG, forming cold-precipitating immune complexes that deposit in small vessels and activate complement', 'Correct. Mixed cryoglobulinemia (type II: monoclonal IgM with RF activity plus polyclonal IgG) is most often caused by chronic hepatitis C, which stimulates B cells (in part via the E2 protein binding CD81). The immune complexes precipitate in the cold, deposit in small vessels (type III hypersensitivity), and consume complement, with C4 low out of proportion. Features are purpura, arthralgia, neuropathy, and membranoproliferative glomerulonephritis. Treating HCV with direct-acting antivirals is key.'],
  ['IgE-mediated mast cell degranulation in response to cold', 'Cold urticaria causes hives, not purpura with low complement.'],
  ['Direct HCV infection of endothelial cells', 'The injury is immune-complex mediated.'],
  ['T-cell mediated granulomatous inflammation of medium arteries', 'This describes giant cell or other granulomatous vasculitis, not small-vessel immune complexes.'],
  ['IgA immune complexes deposit in vessel walls', 'IgA vasculitis has IgA deposits and normal complement.'],
  ['ANCA binding to neutrophil proteinase 3', 'ANCA vasculitis is pauci-immune, without cryoglobulins or low complement.']
 ], a:1,
 k:'HCV-associated mixed cryoglobulinemia: monoclonal IgM rheumatoid factor plus IgG form cold-precipitating immune complexes causing purpura, arthralgia, neuropathy, and MPGN with low C4.'
},
{
 id:'mu158', s:'Multisystem', d:'Histology',
 q:'A 17-year-old boy is evaluated for fatigue and frequent infections. Over the past year his fingernails have become ridged and thin, and he has developed a lacy, reticulated darkening of the skin on his neck and upper chest. He has white patches on his tongue that do not scrape off. His maternal grandfather died of bone marrow failure and his uncle died of lung scarring at age 40. Temperature is 37.0 C, pulse 92/min, and blood pressure 110/68 mm Hg. Examination confirms nail dystrophy, reticulated hyperpigmentation, and oral leukoplakia. A bone marrow biopsy shows marked hypocellularity without fibrosis or malignant cells. Flow-FISH measurement of telomere length in his leukocytes is performed, and genetic testing finds a pathogenic variant in a gene encoding a component of the enzyme complex that adds TTAGGG repeats to chromosome ends. He was born at term and developed normally. He has had several episodes of pneumonia and sinusitis over the past 2 years. He does not smoke. His mother is healthy except for early graying of her hair and mild nail changes. He has no history of exposure to chemotherapy, radiation, or toxic chemicals. Chest radiograph is normal. Laboratory studies are shown.',
 labs:[['Hemoglobin','9.1 g/dL (13.5-17.5)'],['Mean corpuscular volume','104 fL (80-100)'],['Leukocyte count','2,600/mm3 (4,500-11,000)'],['Platelet count','58,000/mm3 (150,000-400,000)'],['Reticulocyte count','0.5%'],['Bone marrow cellularity','10% (normal for age 60-70%)'],['Telomere length','Below 1st percentile for age'],['Chromosome breakage with diepoxybutane','Normal'],['Gene variant','DKC1 (dyskerin), X-linked'],['Pulmonary function','DLCO mildly reduced']],
 ask:'Which normal function is lost in this disorder?',
 c:[
  ['Nucleotide excision repair of thymine dimers', 'Defects cause xeroderma pigmentosum.'],
  ['Removal of RNA primers by RNase H and DNA polymerase I', 'Primer removal is normal; the end-replication problem is solved by telomerase.'],
  ['Synthesis of ribosomes in the nucleolus', 'Diamond-Blackfan anemia is a ribosomopathy affecting only red cells.'],
  ['Homologous recombination repair of double-strand breaks', 'Defects (BRCA1, BRCA2) raise breast and ovarian cancer risk.'],
  ['Telomerase, a reverse transcriptase with an RNA template, maintains chromosome ends in stem cells; without it, telomeres shorten until cells undergo senescence', 'Correct. DNA polymerase cannot fully replicate the lagging strand end, so telomeres shorten with each division. Telomerase (TERT reverse transcriptase plus TERC RNA template, stabilized by dyskerin) adds TTAGGG repeats in stem and germ cells. Dyskeratosis congenita, a telomere biology disorder, causes the triad of nail dystrophy, lacy pigmentation, and oral leukoplakia, plus marrow failure, pulmonary fibrosis, liver disease, and cancer. Short telomeres trigger a DNA damage response and p53-mediated senescence. Most cancers reactivate telomerase to become immortal.'],
  ['Mismatch repair of replication errors', 'Defects cause Lynch syndrome and microsatellite instability.'],
  ['Repair of DNA interstrand cross-links', 'This is the Fanconi anemia pathway; chromosome breakage testing is normal here.']
 ], a:4,
 k:'Telomerase (TERT + TERC RNA, dyskerin) maintains telomeres in stem cells; dyskeratosis congenita (nail dystrophy, lacy pigmentation, leukoplakia) causes marrow failure and pulmonary fibrosis from short telomeres.'
},
{
 id:'mu159', s:'Multisystem', d:'Anatomy',
 q:'A newborn boy develops severe respiratory distress within minutes of birth at 39 weeks. The pregnancy had no prenatal ultrasound. He has a scaphoid abdomen and a barrel-shaped chest. Temperature is 36.6 C, pulse 172/min, and respirations 80/min with grunting and retractions. Oxygen saturation is 72% in the right hand and 60% in the foot despite oxygen. Breath sounds are absent on the left, and bowel sounds are heard in the left chest. Heart sounds are loudest to the right of the sternum. Chest radiograph shows loops of bowel in the left hemithorax with the heart and mediastinum shifted to the right and the nasogastric tube tip in the chest. The infant is intubated, and bag-mask ventilation is avoided. Echocardiography shows high pulmonary artery pressure with right-to-left flow across the ductus arteriosus. The mother had no prenatal care and took no medications during pregnancy. Delivery was vaginal with Apgar scores of 3 and 5 at 1 and 5 minutes. There is no family history of birth defects. The infant has no other visible anomalies. He is given surfactant and is placed on high-frequency ventilation, and a nasogastric tube is placed to decompress the bowel. Laboratory studies are shown.',
 labs:[['Arterial pH','7.08 (7.35-7.45)'],['PaCO2','78 mm Hg (35-45)'],['PaO2','32 mm Hg on 100% oxygen'],['Preductal saturation','72%'],['Postductal saturation','60%'],['Hemoglobin','16.8 g/dL (14.0-24.0)'],['Glucose','62 mg/dL (50-90)'],['Echocardiogram','Pulmonary hypertension, right-to-left ductal shunt'],['Chest radiograph','Bowel in left chest, mediastinal shift to right'],['Lactate','6.2 mmol/L (0.5-2.2)']],
 ask:'Failure of which embryonic structure to close most likely caused this condition, and why is the infant hypoxemic?',
 c:[
  ['The pleuropericardial membranes failed to fuse', 'This causes pericardial defects, not bowel in the chest.'],
  ['The esophageal hiatus was too large, causing a sliding hernia', 'Hiatal hernias are acquired in adults and do not cause pulmonary hypoplasia.'],
  ['The umbilical ring failed to close', 'This causes an umbilical hernia or omphalocele.'],
  ['The left pleuroperitoneal membrane failed to close, so bowel entered the chest and the lungs were hypoplastic with pulmonary hypertension', 'Correct. The diaphragm forms from the septum transversum (central tendon), pleuroperitoneal membranes, body wall mesoderm, and esophageal mesentery (crura). A posterolateral (Bochdalek) hernia, most often on the left, results from failure of the pleuroperitoneal membrane to close. Bowel in the thorax during development compresses the lungs, causing pulmonary hypoplasia (fewer airways and vessels) and pulmonary hypertension with right-to-left ductal shunting. Bag-mask ventilation is avoided because it fills the herniated bowel with air. The phrenic nerve (C3 to C5) innervates the diaphragm because it arises in the neck.'],
  ['Midgut rotation failed', 'Malrotation causes volvulus, not intrathoracic bowel.'],
  ['The septum transversum failed to form, causing an anterior retrosternal hernia', 'An anterior parasternal (Morgagni) hernia is less common, usually right-sided, and often mild.'],
  ['The ductus arteriosus failed to close, causing bowel herniation', 'The ductus is part of the circulation; the right-to-left shunt is a result of pulmonary hypertension.']
 ], a:3,
 k:'Bochdalek hernia: left pleuroperitoneal membrane fails to close; bowel in the chest causes pulmonary hypoplasia and pulmonary hypertension; avoid bag-mask ventilation.'
},
{
 id:'mu160', s:'Multisystem', d:'Pharmacology',
 q:'A 34-year-old man is brought to the emergency department 1 hour after he was bitten on the left hand by a snake while clearing brush in Arizona. He describes the snake as having a triangular head, heat-sensing pits between the eyes and nostrils, and a rattle on its tail. He has burning pain spreading up the forearm and a metallic taste in his mouth. Temperature is 37.2 C, pulse 112/min, and blood pressure 104/66 mm Hg. Two puncture wounds are present on the dorsum of the hand with surrounding swelling, bruising, and hemorrhagic blebs extending to the mid forearm. The swelling is marked every 30 minutes and is progressing. There is oozing from the puncture sites and from an intravenous line in the right arm. Neurologic examination is normal. The limb is kept at heart level and splinted, and no tourniquet, incision, or ice is used. He has no medical problems and takes no medications. He has no allergies and has never been treated with sheep or horse proteins. His last tetanus vaccine was 3 years ago. He did not apply a tourniquet or attempt to suck out the venom, and he arrived by ambulance. He has no chest pain, abdominal pain, or difficulty breathing. Laboratory studies are shown.',
 labs:[['Platelet count','42,000/mm3 (150,000-400,000)'],['Fibrinogen','52 mg/dL (200-400)'],['PT','28 s (11-13.5)'],['aPTT','48 s (25-35)'],['D-dimer','Elevated'],['Hemoglobin','14.0 g/dL (13.5-17.5)'],['Creatine kinase','1,200 U/L (20-200)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Smear','No schistocytes'],['Urinalysis','Positive for blood, few red cells']],
 ask:'What is the mechanism of the coagulopathy and the most appropriate treatment?',
 c:[
  ['Venom thrombin-like enzymes cleave fibrinogen directly and deplete it; treat with antivenom made from antibody fragments that neutralize the venom', 'Correct. Pit viper (crotalid) venoms contain metalloproteinases (local tissue damage, bleeding) and thrombin-like serine proteases that cleave fibrinogen into abnormal fibrin that is quickly broken down, causing low fibrinogen and high PT and aPTT without classic DIC from tissue factor. Platelets also fall. Antivenom (ovine Fab or equine F(ab)2 fragments) binds venom components; it is given for progressive swelling or coagulopathy, with repeat dosing until control. Fresh frozen plasma alone is consumed quickly while venom remains.'],
  ['Venom blocks vitamin K epoxide reductase; treat with vitamin K', 'This describes warfarin or rodenticide; venom acts directly on fibrinogen.'],
  ['Hemophilia unmasked by trauma; give factor VIII', 'The low fibrinogen and platelets point to venom.'],
  ['Venom causes immune thrombocytopenia; treat with corticosteroids', 'Thrombocytopenia here is from venom consumption, not antibodies.'],
  ['Thrombotic microangiopathy from ADAMTS13 deficiency; treat with plasma exchange', 'No schistocytes are seen.'],
  ['Venom blocks acetylcholine receptors; treat with neostigmine', 'Neurotoxic venoms (coral snakes, some rattlesnakes) cause weakness; this patient has coagulopathy and normal neurologic findings.'],
  ['Venom activates plasminogen only; treat with tranexamic acid', 'Antifibrinolytics do not neutralize venom and are not first-line.']
 ], a:0,
 k:'Pit viper envenomation: thrombin-like enzymes deplete fibrinogen (high PT/aPTT, low fibrinogen and platelets) and metalloproteinases damage tissue; give antivenom, keep the limb at heart level, no tourniquet.'
},
{
 id:'mu161', s:'Multisystem', d:'Microbiology',
 q:'A 42-year-old man comes to a travel clinic in Europe because of 6 weeks of daytime sleepiness, headaches, and personality changes. His wife says he falls asleep during conversations and meals but lies awake at night, and he has become irritable and apathetic. Four months ago he spent 3 weeks on a safari in Uganda and remembers a painful insect bite on his calf that formed a red swollen lump. He had several weeks of fevers that came and went after returning. Temperature is 37.9 C, pulse 96/min, and blood pressure 122/78 mm Hg. He has enlarged, nontender lymph nodes in the posterior cervical triangle. He is drowsy and has a slow, shuffling gait. A blood smear and cerebrospinal fluid are examined, and a flagellated extracellular protozoan with an undulating membrane is seen. He took mefloquine for malaria prevention during the trip. He had no diarrhea and drank bottled water. He has no history of psychiatric illness and drinks alcohol rarely. His wife says he has had trouble concentrating at work and has fallen asleep while driving. He has also had itching and transient swelling of his face. Laboratory studies are shown.',
 labs:[['Hemoglobin','11.2 g/dL (13.5-17.5)'],['Platelet count','118,000/mm3 (150,000-400,000)'],['IgM, serum','Markedly elevated'],['CSF leukocytes','42/mm3, mostly lymphocytes'],['CSF protein','88 mg/dL (15-45)'],['CSF IgM','Elevated'],['CSF microscopy','Trypomastigotes and morular (Mott) cells'],['Blood smear','Trypomastigotes'],['Malaria smear','Negative'],['Lymph node aspirate','Trypomastigotes']],
 ask:'Which feature of this organism allows it to cause waves of fever and avoid immune clearance?',
 c:[
  ['It secretes an IgA protease', 'IgA proteases are made by bacteria such as Neisseria and Haemophilus.'],
  ['It lives inside red cells where antibodies cannot reach', 'Plasmodium and Babesia are intraerythrocytic; trypanosomes are extracellular.'],
  ['It forms cysts in the heart and gut muscle', 'T. cruzi (Chagas disease) invades cells and causes cardiomyopathy and megacolon.'],
  ['It survives inside macrophage phagolysosomes', 'Leishmania survives in macrophages.'],
  ['It forms hypnozoites in the liver', 'Hypnozoites are a feature of Plasmodium vivax and ovale.'],
  ['It is protected by a polysaccharide capsule', 'Protozoa do not have bacterial-type capsules.'],
  ['Antigenic variation of its variant surface glycoprotein coat, so each new population escapes the antibodies made against the last', 'Correct. Trypanosoma brucei (rhodesiense in East Africa, gambiense in West and Central Africa) is spread by the tsetse fly, which leaves a chancre. The parasite switches among a large repertoire of variant surface glycoprotein genes, so each antibody response clears only one population before a new variant grows, giving cyclic fevers and very high IgM. Posterior cervical lymph nodes (Winterbottom sign) occur, and CNS invasion causes the sleeping sickness stage. CNS disease is treated with drugs that cross the blood-brain barrier such as fexinidazole or, for East African disease, melarsoprol; suramin is used for early East African disease.']
 ], a:6,
 k:'African trypanosomiasis (tsetse fly): antigenic variation of the VSG coat causes recurrent fever waves and high IgM; posterior cervical nodes, then CNS sleeping sickness.'
},
{
 id:'mu162', s:'Multisystem', d:'Pathology',
 q:'A 19-year-old woman is brought to the emergency department after fainting during a long run. She has been restricting food intake for 2 years and runs 15 km daily. She says she feels fat although she weighs 39 kg and is 165 cm tall (BMI 14.3 kg/m2). Her last menstrual period was 14 months ago. She denies vomiting or laxative use. Temperature is 35.6 C, pulse 38/min, and blood pressure 82/50 mm Hg. She has fine downy hair on her back and arms, dry yellow-tinged skin, cold hands, and swelling of both feet. ECG shows sinus bradycardia with a QTc of 490 ms. A dual-energy x-ray absorptiometry scan done in the past shows low bone density for age. She is admitted and nutrition is planned. The team plans to start feeding slowly and to check electrolytes daily, explaining a danger of the first days of refeeding. She is a college student and a member of the cross-country team. She has no history of heart disease and takes no medications. She eats one small meal a day of salad and drinks only water and black coffee. Her parents say she has become withdrawn and spends hours exercising. She denies thoughts of suicide. Laboratory studies are shown.',
 labs:[['Potassium','3.3 mEq/L (3.5-5.0)'],['Phosphate','2.8 mg/dL (2.5-4.5)'],['Magnesium','1.7 mg/dL (1.7-2.2)'],['Glucose','58 mg/dL (70-99)'],['LH','Low'],['Estradiol','Undetectable'],['Free T4','0.9 ng/dL (0.9-1.7)'],['Free T3','Low'],['Cortisol, morning','Elevated'],['DXA Z-score, lumbar spine','-2.6']],
 ask:'Which change during refeeding poses the most immediate danger?',
 c:[
  ['Hyperkalemia from cell breakdown', 'Potassium falls, not rises, during refeeding.'],
  ['Insulin release drives phosphate, potassium, and magnesium into cells, causing low phosphate with heart failure, arrhythmia, and weakness', 'Correct. In starvation, total body phosphate, potassium, and magnesium are depleted even if serum levels are near normal. Carbohydrate refeeding raises insulin, which drives glucose and phosphate into cells for glycolysis and ATP synthesis, and shifts potassium and magnesium inward. Severe hypophosphatemia (low ATP and 2,3-BPG) causes heart failure, arrhythmia, respiratory failure, rhabdomyolysis, and hemolysis; thiamine deficiency can also be unmasked. Feeding starts slowly with electrolyte and thiamine replacement. Other features of anorexia nervosa are functional hypothalamic amenorrhea, low bone density, low T3, high cortisol, bradycardia, and lanugo.'],
  ['Rapid rise of estrogen causing thrombosis', 'Estrogen recovers slowly; refeeding does not cause sudden estrogen excess.'],
  ['Hyperthyroidism from recovery of T3', 'T3 recovers gradually and does not become excessive.'],
  ['Hypernatremia from sodium loading', 'Refeeding causes sodium and fluid retention with edema, not usually hypernatremia.'],
  ['Hypercalcemia from sudden bone formation', 'Refeeding does not cause acute hypercalcemia.'],
  ['Hypoglycemia from glucagon excess', 'Refeeding raises insulin, and glucose rises at first.']
 ], a:1,
 k:'Refeeding syndrome: insulin drives phosphate, potassium, and magnesium into cells, and hypophosphatemia causes heart failure, arrhythmia, and weakness; refeed slowly with electrolytes and thiamine.'
},
{
 id:'mu163', s:'Multisystem', d:'Physiology',
 q:'A 29-year-old woman at 32 weeks of gestation comes for a routine prenatal visit. She is healthy and has had an uncomplicated pregnancy. She reports mild shortness of breath when climbing stairs, swelling of her ankles at the end of the day, and needing to urinate more often. She asks whether these findings and her blood test results are normal or signs of a problem. Temperature is 36.9 C, pulse 92/min, respirations 18/min, and blood pressure 104/62 mm Hg. Her prepregnancy pulse was 70/min and blood pressure 116/74 mm Hg. A soft systolic ejection murmur is heard at the left sternal border. There is mild pitting edema of the ankles. Fundal height is 32 cm. Laboratory studies and arterial blood gas are shown.',
 labs:[['Hemoglobin','10.8 g/dL (nonpregnant 12.0-16.0)'],['Creatinine','0.5 mg/dL (nonpregnant 0.6-1.2)'],['BUN','6 mg/dL (7-20)'],['Arterial pH','7.44 (7.35-7.45)'],['PaCO2','30 mm Hg (35-45)'],['Bicarbonate','20 mEq/L (22-28)'],['Fibrinogen','520 mg/dL (200-400)'],['Total T4','Elevated'],['Free T4','Normal'],['Alkaline phosphatase','220 U/L (40-120)']],
 ask:'Which finding best reflects a normal physiologic change of pregnancy driven by progesterone?',
 c:[
  ['Elevated alkaline phosphatase indicates biliary obstruction', 'The placenta produces alkaline phosphatase.'],
  ['Elevated total T4 indicates hyperthyroidism', 'Estrogen raises TBG; free T4 is normal.'],
  ['Increased minute ventilation causing a low PaCO2 with a compensated respiratory alkalosis', 'Correct. Progesterone stimulates the respiratory center, increasing tidal volume and minute ventilation (respiratory rate changes little), so PaCO2 falls to about 30 mm Hg, aiding fetal CO2 transfer; the kidney compensates by lowering bicarbonate. Other normal changes: plasma volume rises more than red cell mass (dilutional anemia), cardiac output rises 30 to 50%, systemic vascular resistance and blood pressure fall in the second trimester, GFR rises about 50% (low creatinine and BUN), clotting factors and fibrinogen rise, estrogen raises TBG (high total T4, normal free T4), and placental alkaline phosphatase rises.'],
  ['The systolic murmur indicates valvular disease', 'A soft flow murmur from increased cardiac output is normal.'],
  ['Creatinine of 0.5 mg/dL indicates muscle wasting', 'Low creatinine reflects higher GFR in pregnancy.'],
  ['Elevated fibrinogen indicates active inflammation', 'Estrogen increases hepatic synthesis of clotting factors, a normal change.'],
  ['Hemoglobin of 10.8 g/dL indicates iron deficiency', 'Mild dilutional anemia is expected; iron studies would be needed to diagnose deficiency.']
 ], a:2,
 k:'Pregnancy: progesterone raises minute ventilation (low PaCO2, compensated respiratory alkalosis); also dilutional anemia, higher GFR, lower BP, higher fibrinogen, high total T4 with normal free T4.'
},
{
 id:'mu164', s:'Multisystem', d:'Biochemistry',
 q:'A 7-year-old boy is brought to the clinic because his teacher reports that his handwriting and school performance have declined over 6 months, and he has become clumsy and inattentive. His parents have noticed that he seems to have a tan even in winter. A maternal uncle died in childhood of a neurologic illness that was never diagnosed. Temperature is 36.8 C, pulse 102/min, and blood pressure 88/52 mm Hg. Examination shows diffuse darkening of the skin, darker gums, and hyperpigmented knuckles. He has brisk reflexes and mild spasticity of the legs, and he has trouble with visual tasks. MRI of the brain shows symmetric white matter disease in the parieto-occipital regions with contrast enhancement at the edges. Plasma testing shows elevated levels of fatty acids with more than 22 carbons. Laboratory studies are shown.',
 labs:[['Sodium','131 mEq/L (136-145)'],['Potassium','5.4 mEq/L (3.5-5.0)'],['Glucose','66 mg/dL (70-99)'],['Cortisol, morning','2 microg/dL (5-23)'],['ACTH','640 pg/mL (10-60)'],['Plasma C26:0','Markedly elevated'],['C26:0/C22:0 ratio','Elevated'],['Gene','ABCD1 variant, hemizygous'],['MRI','Parieto-occipital demyelination with enhancement'],['Mother','Carrier']],
 ask:'Which process is defective in this disorder?',
 c:[
  ['Alpha-oxidation of phytanic acid', 'Refsum disease causes retinitis pigmentosa, neuropathy, and ichthyosis.'],
  ['Mitochondrial beta-oxidation of medium-chain fatty acids', 'MCAD deficiency causes fasting hypoketotic hypoglycemia, not leukodystrophy.'],
  ['Formation of peroxisomes', 'Zellweger syndrome causes neonatal hypotonia, seizures, and liver disease.'],
  ['Lysosomal breakdown of galactocerebroside', 'Krabbe disease causes leukodystrophy with globoid cells, without adrenal failure or VLCFA elevation.'],
  ['Lysosomal breakdown of sulfatides', 'Metachromatic leukodystrophy (arylsulfatase A) lacks adrenal involvement.'],
  ['Transport of very-long-chain fatty acids into peroxisomes for beta-oxidation', 'Correct. X-linked adrenoleukodystrophy is caused by mutations in ABCD1, a peroxisomal membrane transporter that brings very-long-chain fatty acids (VLCFA, C24 and longer) into peroxisomes, where they are shortened by beta-oxidation. VLCFA build up in white matter (inflammatory demyelination) and the adrenal cortex (primary adrenal insufficiency with high ACTH and skin darkening). Zellweger syndrome is a defect in peroxisome biogenesis (PEX genes); Refsum disease is a defect in alpha-oxidation of phytanic acid. Hematopoietic stem cell transplant can halt early cerebral disease.'],
  ['Steroid 21-hydroxylation in the adrenal cortex', '21-hydroxylase deficiency does not cause white matter disease.']
 ], a:5,
 k:'X-linked adrenoleukodystrophy: ABCD1 defect blocks VLCFA transport into peroxisomes, causing demyelination and primary adrenal insufficiency with high VLCFA.'
},
{
 id:'mu165', s:'Multisystem', d:'Behavioral science',
 q:'A 52-year-old man comes to the clinic for follow-up of type 2 diabetes, hypertension, and obesity. He has smoked one pack of cigarettes daily for 30 years. At the last three visits he said he was not interested in quitting. Today he says, "My brother just had a heart attack at 55, and it scared me. I know I should probably quit, and I have been thinking about it, but smoking is the only way I deal with stress at work. Maybe in a few months, after this busy season." He has not set a date or tried any quitting aids. Temperature is 36.8 C, pulse 84/min, and blood pressure 146/90 mm Hg. Body mass index is 34 kg/m2. Examination shows nicotine staining of the fingers and scattered wheezes. He works as a manager in a busy warehouse and has two teenage children. He has tried nicotine gum once for a few days but did not like the taste. He walks very little and eats fast food for lunch most days. He takes metformin, lisinopril, and atorvastatin but admits he often forgets doses. Laboratory studies are shown.',
 labs:[['Hemoglobin A1c','8.4% (less than 5.7)'],['LDL cholesterol','148 mg/dL (less than 100)'],['HDL cholesterol','34 mg/dL (more than 40)'],['Triglycerides','260 mg/dL (less than 150)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Urine albumin-to-creatinine','62 mg/g (less than 30)'],['FEV1/FVC','0.68 (more than 0.70)'],['Carboxyhemoglobin','6% (less than 3 in nonsmokers)'],['Hemoglobin','16.4 g/dL (13.5-17.5)'],['Pack-years','30']],
 ask:'Which is the most appropriate approach at this visit, based on his stage of change?',
 c:[
  ['Accept his decision and not discuss smoking again until he raises it', 'Clinicians should address tobacco use at every visit.'],
  ['Focus only on relapse prevention strategies', 'Relapse prevention is for maintenance after quitting.'],
  ['Set a quit date for tomorrow and prescribe varenicline', 'This fits the preparation stage; he is still ambivalent.'],
  ['Tell him firmly that he must quit or he will die like his brother', 'Confrontation tends to increase resistance; his brother is alive, and scare tactics are not effective.'],
  ['Give him written materials and end the discussion', 'Materials alone do less than a brief, patient-centered conversation.'],
  ['Explore his mixed feelings, including the pros and cons of smoking and of quitting, to build his own motivation for change', 'Correct. He is in the contemplation stage: aware of the problem and considering change within about 6 months, but ambivalent and without a plan. Motivational interviewing fits best: open questions, reflecting his own reasons (his brother), and discussing the pros and cons. Precontemplation (not considering change) calls for raising awareness; preparation (planning within 1 month) calls for setting a quit date and offering pharmacotherapy; action and maintenance call for support and relapse prevention. Relapse is a normal part of the cycle.'],
  ['Refer him for inpatient addiction treatment', 'This is not proportionate for this stage and setting.']
 ], a:5,
 k:'Contemplation (thinking about change, ambivalent, no plan) calls for motivational interviewing that explores pros and cons; preparation calls for a quit date and medications.'
},
{
 id:'mu166', s:'Multisystem', d:'Immunology',
 q:'A 6-year-old boy is brought to the emergency department because of a rash on his legs and buttocks for 4 days, swelling and pain of both ankles, and crampy abdominal pain that came in waves today. He had an upper respiratory infection 2 weeks ago. Over the past 6 hours he has vomited twice and passed a stool mixed with red mucus. Temperature is 37.4 C, pulse 118/min, and blood pressure 108/66 mm Hg. Examination shows palpable purpura over the buttocks and the backs of the legs, swollen tender ankles, and a sausage-shaped mass in the right upper abdomen. He draws up his knees during episodes of pain. Abdominal ultrasound shows a target sign in the right upper quadrant. Skin biopsy shows leukocytoclastic vasculitis with granular deposits on immunofluorescence. Laboratory studies are shown.',
 labs:[['Platelet count','340,000/mm3 (150,000-400,000)'],['Hemoglobin','12.0 g/dL (11.5-15.5)'],['PT','12.0 s (11-13.5)'],['aPTT','30 s (25-35)'],['Creatinine','0.4 mg/dL (0.3-0.7)'],['Urinalysis','Microscopic hematuria, protein 1+'],['C3','Normal'],['Serum IgA','Elevated'],['Skin immunofluorescence','IgA deposits in small vessel walls'],['Stool','Positive for blood']],
 ask:'Which statement about this disease and its abdominal complication is most accurate?',
 c:[
  ['Kidney disease is caused by anti-GBM antibodies', 'The kidney lesion shows mesangial IgA deposits.'],
  ['Purpura is caused by low platelets', 'Platelets are normal; purpura is from vasculitis.'],
  ['IgA immune complexes cause small-vessel vasculitis; bowel wall edema and hemorrhage act as a lead point for ileocolic intussusception, and the kidney lesion resembles IgA nephropathy', 'Correct. IgA vasculitis (Henoch-Schonlein purpura), the most common childhood vasculitis, often follows an upper respiratory infection. Galactose-deficient IgA1 forms immune complexes that deposit in small vessels of the skin, gut, joints, and kidney. Classic tetrad: palpable purpura with normal platelets, arthritis or arthralgia, abdominal pain, and kidney involvement (hematuria, mesangial IgA deposits). Intestinal wall hemorrhage can serve as a lead point for intussusception, often ileoileal. Complement is usually normal.'],
  ['The intussusception lead point is most likely a Meckel diverticulum', 'In IgA vasculitis the lead point is usually bowel wall hemorrhage and edema.'],
  ['Complement C3 is typically low', 'C3 is usually normal in IgA vasculitis.'],
  ['The disease is caused by ANCA and is pauci-immune', 'Immunofluorescence shows IgA deposits.'],
  ['The disease involves medium-sized coronary arteries', 'Kawasaki disease involves coronary arteries.']
 ], a:2,
 k:'IgA vasculitis (HSP): IgA immune complex small-vessel vasculitis with palpable purpura and normal platelets, arthritis, abdominal pain (intussusception risk), and IgA nephritis.'
},
{
 id:'mu167', s:'Multisystem', d:'Histology',
 q:'A cancer biology laboratory compares cultured colon carcinoma cells with normal colon epithelial cells grown in the same medium with plenty of oxygen. The investigators measure glucose uptake, lactate release, and oxygen use. They also perform PET imaging in a patient with colon cancer using a glucose analog labeled with fluorine-18 (FDG), which is taken up and phosphorylated but not further metabolized. The tumor and its liver metastases are intensely bright on PET. Students are asked to explain why the cancer cells consume so much glucose and release lactate even though oxygen is available, and how this helps rapidly dividing cells. The tumor cells and normal cells are matched for passage number and grown at the same density. Glucose and lactate are measured in the medium every hour. The results of the culture experiment are shown.',
 ex:[{t:'table',title:'Metabolic measurements in culture (21% oxygen)',head:['Measurement','Normal colon epithelium','Colon carcinoma cells'],rows:[['Glucose uptake (relative)','1.0','8.5'],['Lactate release (relative)','1.0','12.0'],['Oxygen consumption (relative)','1.0','0.9'],['Fraction of glucose to lactate','About 10%','About 80%'],['Pyruvate kinase isoform','PKM1','PKM2'],['GLUT1 expression','Low','High'],['Mitochondrial DNA mutations','None','None']]}],
 labs:[['Culture oxygen level','21%'],['Hypoxia-inducible factor 1-alpha','Increased in tumor cells'],['MYC expression','Increased in tumor cells'],['PET SUVmax, primary tumor','14 (normal colon about 2)'],['PET SUVmax, liver metastasis','11'],['CEA, serum','48 ng/mL (less than 3)'],['Patient hemoglobin','10.9 g/dL (13.5-17.5)'],['KRAS','Mutated'],['APC','Mutated'],['TP53','Mutated']],
 ask:'Which statement best explains this metabolic pattern in cancer cells?',
 c:[
  ['Cancer cells favor aerobic glycolysis (Warburg effect), which provides intermediates for building nucleotides, amino acids, and lipids needed for cell division', 'Correct. Many tumors use glycolysis and lactate production even with oxygen present. Although it yields less ATP per glucose, rapid glycolysis supplies carbon for biosynthesis (pentose phosphate pathway for ribose and NADPH, serine, glycerol for lipids). Oncogenes (MYC, RAS, PI3K-AKT) and HIF-1-alpha increase GLUT1 and glycolytic enzymes, and PKM2 slows the last glycolytic step to divert intermediates. FDG-PET detects this high glucose uptake. Reprogramming of energy metabolism is a hallmark of cancer.'],
  ['Tumor cells oxidize fatty acids instead of glucose', 'Glucose uptake is greatly increased.'],
  ['Cancer cells lack mitochondria and cannot use oxygen', 'Oxygen use is similar; mitochondria are present and functional.'],
  ['Lactate production is caused by mitochondrial DNA mutations in all cancers', 'No mtDNA mutations were found; the shift is driven by signaling.'],
  ['FDG accumulates in tumors because they cannot phosphorylate it', 'FDG is phosphorylated and trapped because it cannot proceed further in glycolysis.'],
  ['Cancer cells use glycolysis because the culture is hypoxic', 'The culture is at 21% oxygen; glycolysis occurs despite oxygen.'],
  ['Glycolysis yields more ATP per glucose than oxidative phosphorylation', 'Glycolysis yields 2 ATP per glucose versus about 30 to 32 from full oxidation.']
 ], a:0,
 k:'The Warburg effect: cancer cells use aerobic glycolysis (high GLUT1, PKM2, MYC, HIF-1) to supply biosynthetic building blocks; FDG-PET detects the high glucose uptake.'
},
{
 id:'mu168', s:'Multisystem', d:'Anatomy',
 q:'A 30-year-old woman comes to the clinic because she has just learned she is pregnant. She has epilepsy and has taken valproate for 6 years, and she has had acne treated with isotretinoin, which she stopped 3 months ago. She asks how her medications may have affected the baby. By her menstrual history she is 9 weeks pregnant (7 weeks after conception). Temperature is 36.8 C, pulse 76/min, and blood pressure 110/70 mm Hg. Pelvic ultrasound confirms a single live intrauterine pregnancy at 9 weeks. She has had no seizures in 3 years. The physician explains that the effect of a harmful exposure depends strongly on when in development it occurs, and draws a timeline of human development. Laboratory studies are shown.',
 labs:[['hCG, quantitative','86,000 mIU/mL'],['Gestational age by ultrasound','9 weeks (7 weeks after conception)'],['Valproate level','82 microg/mL (50-100)'],['Folate, red cell','Normal'],['Hemoglobin','12.6 g/dL (11.0-14.0)'],['ALT','22 U/L (10-40)'],['TSH','1.6 microU/mL (0.5-4.5)'],['Rubella IgG','Immune'],['Blood type','A positive'],['Last isotretinoin dose','3 months ago']],
 ask:'Which statement about the timing of teratogen exposure is most accurate?',
 c:[
  ['The neural tube closes at about 12 weeks after conception', 'The neural tube closes during week 4.'],
  ['Teratogen effects do not depend on timing, only on dose', 'Timing, dose, and genetic susceptibility all matter.'],
  ['Valproate should be stopped abruptly now to prevent all malformations', 'Abrupt withdrawal risks seizures; neural tube closure has already occurred.'],
  ['Weeks 3 to 8 after conception are the period of organogenesis, when exposure most often causes major structural malformations; exposures in the first 2 weeks usually cause either loss of the embryo or no effect', 'Correct. During weeks 0 to 2 after conception (preimplantation and bilaminar disc), an injury tends to cause death or complete recovery (all-or-none). Weeks 3 to 8 (embryonic period) are when organs form, and teratogens cause major malformations; the neural tube closes by week 4, so valproate exposure here raises neural tube defect risk (about 1 to 2%). After week 8 (fetal period), exposure tends to affect growth and function, such as brain development. Isotretinoin is cleared within about 1 month, so stopping 3 months before conception poses no added risk.'],
  ['Isotretinoin stopped 3 months before conception carries the same risk as current use', 'Isotretinoin is cleared within about a month.'],
  ['The first 2 weeks after conception carry the highest risk of single organ malformations', 'Exposure then usually causes all-or-none effects.'],
  ['The fetal period (after week 8) carries the highest risk of major structural malformations', 'Major organ formation is complete by week 8.']
 ], a:3,
 k:'Weeks 0-2 after conception: all-or-none; weeks 3-8: organogenesis and major malformations (neural tube closes by week 4); after week 8: growth and functional effects.'
},
{
 id:'mu169', s:'Multisystem', d:'Pharmacology',
 q:'A 45-year-old man is brought to the emergency department 40 minutes after eating a meal prepared by a friend who brought a pufferfish home from a fishing trip. Within 20 minutes of eating he noticed tingling around his lips and tongue, then numbness of his fingers, lightheadedness, and difficulty speaking. His friend has similar but milder symptoms. On arrival, he has trouble swallowing and his arms are weak. Temperature is 36.4 C, pulse 54/min, respirations 10/min and shallow, and blood pressure 86/50 mm Hg. Pupils are 5 mm and sluggish. Deep tendon reflexes are absent. Sensation is reduced in the hands and feet. He remains alert and follows commands by blinking. Oxygen saturation is falling, and he is intubated and given supportive care. Nerve conduction studies are performed later in the day. Laboratory studies are shown.',
 labs:[['Arterial pH','7.28 (7.35-7.45)'],['PaCO2','58 mm Hg (35-45)'],['Glucose','104 mg/dL (70-99)'],['Sodium','139 mEq/L (136-145)'],['Potassium','4.0 mEq/L (3.5-5.0)'],['Calcium','9.2 mg/dL (8.4-10.2)'],['Creatine kinase','110 U/L (20-200)'],['Cholinesterase, red cell','Normal'],['Nerve conduction','Reduced amplitude, slowed conduction'],['ECG','Sinus bradycardia, PR 220 ms']],
 ask:'What is the mechanism of this toxin?',
 c:[
  ['It keeps voltage-gated sodium channels open', 'Ciguatoxin and batrachotoxin open sodium channels; tetrodotoxin blocks them.'],
  ['It inhibits acetylcholinesterase', 'Red cell cholinesterase is normal, and there is no cholinergic excess.'],
  ['It blocks release of acetylcholine by cleaving SNARE proteins', 'Botulinum toxin acts over 12 to 36 hours with descending paralysis, and sensory symptoms are absent.'],
  ['It releases histamine from decomposed fish muscle', 'Scombroid poisoning causes flushing and headache, not paralysis.'],
  ['It blocks potassium channels, prolonging action potentials', 'Dendrotoxin and 4-aminopyridine block potassium channels.'],
  ['It blocks postsynaptic nicotinic receptors', 'Alpha-bungarotoxin from some snakes does this; tetrodotoxin acts on sodium channels.'],
  ['It blocks voltage-gated sodium channels from the outside, preventing action potentials in nerve and muscle', 'Correct. Tetrodotoxin (pufferfish) binds the outer pore of voltage-gated sodium channels and blocks sodium entry, preventing depolarization of nerves and skeletal muscle; perioral tingling, ascending weakness, respiratory failure, and hypotension follow. Patients may stay alert. Treatment is supportive, with ventilation until the toxin clears. Saxitoxin (paralytic shellfish poisoning) acts the same way. Ciguatoxin, in contrast, opens sodium channels and causes reversal of hot and cold sensation.']
 ], a:6,
 k:'Tetrodotoxin (pufferfish) and saxitoxin block voltage-gated sodium channels, causing paresthesias, paralysis, and respiratory failure; treatment is supportive.'
},
{
 id:'mu170', s:'Multisystem', d:'Microbiology',
 q:'A 28-year-old man from Egypt comes to the clinic because of abdominal swelling and an episode of vomiting blood. He grew up in a farming village along the Nile and often swam and worked in irrigation canals as a child. He drinks no alcohol and has no history of hepatitis. Temperature is 36.9 C, pulse 98/min, and blood pressure 108/64 mm Hg. He is not jaundiced and has no spider angiomas, palmar erythema, or asterixis. The spleen is markedly enlarged, extending 10 cm below the costal margin, and there is mild ascites. Upper endoscopy shows large esophageal varices. Ultrasound shows thick, echogenic bands of fibrosis around the portal vein branches. Liver biopsy shows granulomas around eggs with a lateral spine and dense periportal fibrosis, while the hepatic lobules and architecture are preserved. Laboratory studies are shown.',
 labs:[['Albumin','3.8 g/dL (3.5-5.5)'],['Total bilirubin','0.9 mg/dL (0.1-1.0)'],['ALT','32 U/L (10-40)'],['INR','1.1'],['Platelet count','62,000/mm3 (150,000-400,000)'],['Leukocyte count','3,200/mm3 (4,500-11,000)'],['Eosinophils','9%'],['Stool','Eggs with lateral spine'],['Hepatic venous pressure gradient','Normal'],['Hepatitis B and C serologies','Negative']],
 ask:'Which statement best explains the type of portal hypertension in this patient?',
 c:[
  ['Sinusoidal fibrosis from cirrhosis causes the hypertension', 'Cirrhosis would impair synthetic function and raise the hepatic venous pressure gradient.'],
  ['Right heart failure raises hepatic venous pressure', 'There is no evidence of heart failure, and it would be post-hepatic.'],
  ['Hepatic vein thrombosis causes post-sinusoidal obstruction', 'Budd-Chiari syndrome causes painful hepatomegaly and ascites.'],
  ['The adult worms live in the bile ducts and cause biliary cirrhosis', 'Clonorchis lives in bile ducts; Schistosoma adults live in veins.'],
  ['Eggs lodge in small portal venules and cause granulomas and periportal pipestem fibrosis, giving presinusoidal portal hypertension with preserved liver function', 'Correct. Schistosoma mansoni cercariae penetrate skin in fresh water (snail host); adults live in the mesenteric veins and release eggs that travel to the liver and lodge in portal venules. Th2-driven granulomas and fibrosis (Symmers pipestem fibrosis) block flow before the sinusoids, so the hepatic venous pressure gradient (which reflects sinusoidal pressure) is normal and liver synthetic function is preserved, despite varices and splenomegaly with hypersplenism. Praziquantel is the treatment. S. haematobium causes bladder disease and squamous cell carcinoma.'],
  ['The eggs cause squamous cell carcinoma of the bladder', 'This is S. haematobium, not S. mansoni.'],
  ['The infection was acquired by eating undercooked fish', 'Schistosomes are acquired through skin contact with fresh water.']
 ], a:4,
 k:'Schistosoma mansoni eggs cause periportal pipestem fibrosis and presinusoidal portal hypertension with varices and splenomegaly but preserved liver function and normal HVPG.'
},
{
 id:'bs129', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators at a pediatric hospital study whether a rare complication, acute kidney injury, is more common after a new contrast agent than after the standard agent in infants undergoing cardiac catheterization. Because the procedure is uncommon in infants, only 24 infants are enrolled over 2 years, and each is assigned to one of the two agents by random allocation. Kidney injury is defined by a rise in creatinine of at least 50% within 72 hours. A research assistant enters the results into a 2 x 2 table and plans a chi-square test, but the biostatistician points out that several of the expected counts in the cells are below 5. The investigators want a valid P value for the comparison of two proportions. Parents gave written consent, and the investigators were not aware of which agent each infant received. The two groups had similar weights, ages, and cardiac diagnoses. All infants received the same hydration protocol. Creatinine was measured each morning for 3 days. The results are shown.',
 ex:[{t:'table',title:'Acute kidney injury after catheterization',head:['Contrast agent','Kidney injury','No kidney injury','Total'],rows:[['New agent','1','11','12'],['Standard agent','5','7','12'],['Total','6','18','24']]}],
 labs:[['Expected count, new agent with injury','3'],['Expected count, standard agent with injury','3'],['Cells with expected count below 5','2 of 4'],['Outcome type','Binary (yes or no)'],['Groups','Two independent groups'],['Sample size','24'],['Allocation','Random'],['Mean age','5 months'],['Baseline creatinine, both groups','Similar'],['Planned alpha','0.05']],
 ask:'Which statistical test is most appropriate for these data?',
 c:[
  ['Paired t-test', 'The groups are independent, and the outcome is not continuous.'],
  ['Fisher exact test', 'Correct. Fisher exact test compares proportions in a 2 x 2 table of two independent groups and gives an exact P value from the hypergeometric distribution. It is used instead of the chi-square test when the sample is small, usually when any expected cell count is below 5, because the chi-square approximation becomes unreliable. Both tests compare categorical variables; t-tests and ANOVA compare means of continuous variables.'],
  ['Two-sample t-test', 'The outcome is categorical (injury yes or no), not a continuous mean.'],
  ['One-way analysis of variance', 'ANOVA compares means of three or more groups.'],
  ['Pearson correlation coefficient', 'Correlation measures linear association between two continuous variables.'],
  ['Chi-square test without correction', 'The chi-square approximation is unreliable when expected counts are below 5.'],
  ['McNemar test', 'McNemar test is for paired categorical data, such as the same patients before and after.']
 ], a:1,
 k:'Use the Fisher exact test instead of chi-square for a 2 x 2 table of independent groups when expected cell counts are small (under 5).'
},
{
 id:'bs130', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A public health researcher examines the relationship between average daily sodium intake and systolic blood pressure in 400 adults in a community survey. Sodium intake is estimated from 24-hour urine collections, and blood pressure is measured three times and averaged. The researcher plots each participant as a point on a scatter plot and calculates a Pearson correlation coefficient. The scatter plot shows that higher sodium intake tends to go with higher systolic pressure, but the points are widely spread around the line. A news reporter later writes that the study proves that eating more salt causes high blood pressure in 45% of people. The results are shown.',
 ex:[{t:'table',title:'Correlation results',head:['Measure','Value'],rows:[['Pearson r','+0.45'],['95% confidence interval for r','0.37 to 0.52'],['P value','Less than 0.001'],['Number of participants','400'],['Regression slope','2.1 mm Hg per g of sodium/day']]}],
 labs:[['Mean urinary sodium','3.6 g/day'],['Mean systolic pressure','128 mm Hg'],['Age range','25-70 years'],['Antihypertensive use','Excluded'],['Distribution of both variables','Approximately normal'],['Outliers','None influential'],['Study design','Cross-sectional'],['Blood pressure readings','Mean of 3'],['Sodium measure','24-hour urine'],['Response rate','78%']],
 ask:'Which statement best interprets these results?',
 c:[
  ['There is a weak negative association', 'The correlation is positive and moderate.'],
  ['The relationship is not statistically significant', 'The P value is below 0.001, and the confidence interval excludes 0.'],
  ['A correlation of 0.45 means the slope of the line is 0.45 mm Hg per g', 'The correlation coefficient is unitless and differs from the regression slope.'],
  ['A correlation of 0.45 shows a strong nonlinear relationship', 'Pearson r measures linear relationships; it does not describe nonlinear ones.'],
  ['Salt intake causes hypertension in 45% of people', 'Correlation does not prove causation, and r is not a percentage of people.'],
  ['Sodium explains 45% of the variation in systolic pressure', 'The proportion of variance explained is r squared, about 20%.'],
  ['There is a moderate positive linear association, and sodium intake accounts for about 20% of the variation in systolic pressure in this sample', 'Correct. Pearson r ranges from -1 to +1; its sign gives direction and its size gives strength of a linear relationship. An r of 0.45 is a moderate positive correlation. The coefficient of determination, r squared (0.45 x 0.45, about 0.20), is the proportion of variance in one variable explained by the other. Correlation in a cross-sectional study does not prove causation, and r does not describe the percentage of people affected.']
 ], a:6,
 k:'Pearson r gives direction and strength of a linear association; r squared is the fraction of variance explained; correlation does not show causation.'
},
{
 id:'bs131', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital quality team studies risk factors for surgical site infection after colon surgery in 2,400 patients. The outcome is whether an infection occurred within 30 days (yes or no). The team wants to estimate the association of each candidate factor with infection while adjusting for the others at the same time, and to report the strength of each association as an odds ratio with a 95% confidence interval. The candidate factors include diabetes (yes or no), body mass index (continuous), smoking (yes or no), operation length in hours (continuous), and whether a laparoscopic approach was used. The statistician fits a single multivariable model. The hospital uses electronic records, and infections were confirmed by a nurse using standard definitions. All patients received antibiotic prophylaxis before incision. The team chose variables before looking at the data. No variables were strongly correlated with each other, and the model fit the data well on standard tests. The results are shown.',
 ex:[{t:'table',title:'Multivariable model for surgical site infection',head:['Variable','Adjusted odds ratio','95% CI','P value'],rows:[['Diabetes','1.9','1.4-2.6','Less than 0.001'],['BMI, per 5 kg/m2','1.3','1.1-1.5','0.002'],['Current smoking','1.6','1.1-2.3','0.01'],['Operation length, per hour','1.2','1.05-1.35','0.006'],['Laparoscopic approach','0.55','0.40-0.76','Less than 0.001']]}],
 labs:[['Patients','2,400'],['Infections','216 (9%)'],['Outcome type','Binary'],['Mean BMI','29 kg/m2'],['Diabetes prevalence','22%'],['Smokers','18%'],['Laparoscopic cases','48%'],['Median operation length','3.1 hours'],['Missing data','Less than 2%'],['Follow-up','30 days']],
 ask:'Which statistical method did the team most likely use?',
 c:[
  ['Multiple linear regression', 'Linear regression is for a continuous outcome such as blood pressure, not infection yes or no.'],
  ['Pearson correlation', 'Correlation measures linear association between two continuous variables.'],
  ['Multiple logistic regression', 'Correct. Logistic regression models a binary (dichotomous) outcome as a function of one or more predictors, which can be categorical or continuous. The coefficient for each predictor, exponentiated, is an odds ratio adjusted for the other variables in the model. Linear regression is used for a continuous outcome; Cox proportional hazards regression is used for time-to-event outcomes and gives hazard ratios.'],
  ['Chi-square test', 'Chi-square compares proportions but does not adjust for several variables at once.'],
  ['Analysis of variance', 'ANOVA compares means of a continuous outcome across groups.'],
  ['Kaplan-Meier analysis', 'Kaplan-Meier estimates survival curves without adjustment.'],
  ['Cox proportional hazards regression', 'Cox regression analyzes time to event and gives hazard ratios.']
 ], a:2,
 k:'Logistic regression models a binary outcome and gives odds ratios adjusted for other variables; linear regression is for continuous outcomes, Cox regression for time-to-event.'
},
{
 id:'bs132', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators compare length of hospital stay between patients with community-acquired pneumonia treated in a new early-discharge program and those receiving usual care. Forty patients are in each group. Most patients stay 3 to 5 days, but a few in each group stay more than 30 days because of complications, so the data are strongly skewed to the right, and a test of normality is rejected. The sample is too small to rely on the central limit theorem for this degree of skew. The investigators want to compare the two independent groups without assuming that the data follow a normal distribution. The results are shown.',
 ex:[{t:'table',title:'Length of stay (days)',head:['Group','Median','Interquartile range','Mean','Range'],rows:[['Early-discharge program','3','2-5','6.4','1-42'],['Usual care','5','4-7','8.1','2-38']]}],
 labs:[['Patients per group','40'],['Normality test (both groups)','Rejected, P less than 0.01'],['Skew','Right (positive)'],['Groups','Independent'],['Outcome','Length of stay, days'],['Outliers','Several above 30 days'],['Allocation','Consecutive enrollment'],['Mean age','64 years'],['Readmission within 30 days','Similar in both groups'],['Planned alpha','0.05']],
 ask:'Which test is most appropriate to compare the two groups?',
 c:[
  ['Chi-square test', 'Length of stay is continuous, not categorical.'],
  ['Paired t-test', 'The groups are independent and the data are skewed.'],
  ['Two-sample t-test', 'The t-test assumes approximately normal data, which is violated here.'],
  ['Wilcoxon rank-sum (Mann-Whitney U) test', 'Correct. Nonparametric tests use ranks rather than raw values and do not assume a normal distribution, so they are robust to skew and outliers. The Wilcoxon rank-sum (Mann-Whitney U) test compares two independent groups; it is the nonparametric counterpart of the two-sample t-test. The Wilcoxon signed-rank test is for paired data (counterpart of the paired t-test), and the Kruskal-Wallis test compares three or more groups (counterpart of ANOVA). Medians and interquartile ranges are the right summaries for skewed data.'],
  ['Kruskal-Wallis test', 'Kruskal-Wallis compares three or more groups.'],
  ['Fisher exact test', 'Fisher exact test compares proportions in small samples.'],
  ['Wilcoxon signed-rank test', 'Signed-rank is for paired data, not independent groups.']
 ], a:3,
 k:'For skewed data in two independent groups, use the Wilcoxon rank-sum (Mann-Whitney U) test; signed-rank for paired data; Kruskal-Wallis for three or more groups.'
},
{
 id:'bs133', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A health department reviews household income in a county to plan eligibility for a nutrition assistance program. Data from 5,000 households show that most earn modest amounts, but a small number of very wealthy households earn many times the typical amount. The analyst draws a histogram that shows a tall peak at lower incomes and a long tail extending to the right. A council member asks which single number best describes the income of a typical household and why the reported average seems higher than what most residents earn. The summary statistics are shown.',
 ex:[{t:'bar',title:'Household income distribution',cats:['0-25k','25-50k','50-75k','75-100k','100-150k','150-250k','Over 250k'],series:[{name:'Households',vals:[1100,1650,1050,550,380,190,80]}],y:{label:'Number of households',max:1800}}],
 labs:[['Households','5,000'],['Mode (most common range)','25-50k'],['Median income','44,000 dollars'],['Mean income','61,000 dollars'],['Standard deviation','52,000 dollars'],['Minimum','0'],['Maximum','2.4 million dollars'],['Interquartile range','28,000-72,000 dollars'],['Skewness','Positive (right)'],['Missing responses','3%']],
 ask:'Which statement best describes this distribution?',
 c:[
  ['The standard deviation shows that the distribution is symmetric', 'The standard deviation measures spread, not symmetry.'],
  ['The mean is the best measure of a typical household', 'The mean is pulled upward by a few very high incomes.'],
  ['It is normally distributed because the sample is large', 'A large sample does not make a skewed population normal.'],
  ['The mode is the best summary for income data', 'The mode is a range here and is not usually the preferred summary.'],
  ['It is positively skewed, with mean greater than median greater than mode; the median best describes a typical household', 'Correct. In a right (positively) skewed distribution, the tail is on the right, and a few very high values pull the mean toward the tail, so mean > median > mode. The median is resistant to outliers and best summarizes the typical value in skewed data. In a negatively (left) skewed distribution, mean < median < mode. In a normal distribution, mean, median, and mode are equal.'],
  ['It is negatively skewed, with mean less than median', 'The tail extends to the right, and the mean exceeds the median.'],
  ['Mean, median, and mode are equal', 'They are equal only in a symmetric unimodal distribution.']
 ], a:4,
 k:'In positive (right) skew, mean > median > mode; the median is the best summary of a typical value in skewed data.'
},
{
 id:'bs134', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A pharmacology researcher measures how quickly 300 healthy adult volunteers clear a test dose of isoniazid. Blood levels are drawn 3 hours after a standard oral dose. When the results are plotted as a histogram, the researcher sees two distinct peaks rather than one: one group has low drug levels at 3 hours and another has high levels, with relatively few people in between. Genotyping of a liver enzyme gene in a subset shows that the high-level group mostly carries two reduced-function alleles. The researcher reports the mean drug level for the whole sample and is told by a reviewer that this single number is misleading. Volunteers fasted overnight and took the dose with water at 8 AM. None took other medications or drank alcohol during the study. The assay has a coefficient of variation of 4%. The volunteers came from several ethnic backgrounds. The researcher notes that the overall standard deviation is very large relative to the spread within each group. The data are shown.',
 ex:[{t:'bar',title:'Isoniazid levels 3 hours after a test dose',cats:['0-1','1-2','2-3','3-4','4-5','5-6','6-7','7-8'],series:[{name:'Volunteers',vals:[22,68,44,18,24,58,48,18]}],y:{label:'Number of volunteers',max:80}}],
 labs:[['Volunteers','300'],['Mean level, whole sample','About 3.8 microg/mL'],['Peak 1','1-2 microg/mL'],['Peak 2','5-6 microg/mL'],['Fraction in high-level group','About half'],['Genotype, high-level group','Two reduced-function NAT2 alleles'],['Dose','Standard oral dose'],['Sample time','3 hours'],['Liver tests','Normal in all'],['Kidney function','Normal in all']],
 ask:'Which statement best describes these data?',
 c:[
  ['The two peaks are caused by measurement error', 'The genotype data show a biologic cause.'],
  ['The mode and the mean are the same', 'There are two modes, and the mean falls between them.'],
  ['The standard deviation alone describes the two groups', 'A single standard deviation hides the two separate groups.'],
  ['The distribution is normal, so the mean is the best summary', 'A normal distribution has a single peak.'],
  ['Slow acetylators have lower drug levels', 'Slow acetylators clear the drug more slowly and have higher levels.'],
  ['The distribution is bimodal, reflecting two subpopulations (fast and slow acetylators), so a single mean describes neither group well', 'Correct. A bimodal distribution has two peaks, often because the sample combines two distinct groups. Isoniazid is cleared by N-acetyltransferase 2; slow acetylators (reduced-function NAT2 alleles, common in many populations) reach higher levels and have more toxicity (neuropathy, hepatitis, drug-induced lupus). The mean of a bimodal sample falls in the valley between the peaks, where few individuals lie. The groups should be described separately.'],
  ['The distribution is positively skewed', 'Skewed distributions have one peak with a tail; this has two peaks.']
 ], a:5,
 k:'A bimodal distribution (two peaks) suggests two subpopulations, such as fast and slow NAT2 acetylators of isoniazid; a single mean is misleading.'
},
{
 id:'et173', s:'Ethics & communication', d:'Ethics',
 q:'A 79-year-old man is admitted to the hospital with pneumonia. He has severe chronic obstructive pulmonary disease requiring home oxygen, heart failure with an ejection fraction of 20%, and stage 4 chronic kidney disease. He has been hospitalized four times in the past year. He is alert, oriented, and able to discuss his care, and he has no advance directive on file. Temperature is 38.2 C, pulse 104/min, respirations 26/min, and blood pressure 108/64 mm Hg. Oxygen saturation is 89% on 4 L/min of oxygen. He is treated with antibiotics and is improving slowly. On the second day, the resident sits down with him to discuss what should happen if his heart stops or he cannot breathe on his own. He lives alone in an apartment and has a daughter who lives nearby and visits often. He was a mechanic for 40 years and enjoys watching baseball with his grandson. During this admission he has said several times that he is tired of being in and out of the hospital. He has never discussed with his physicians what he would want if he became critically ill, and nobody has asked him before. His daughter is not present today. He has asked the resident to be honest with him. Laboratory studies are shown.',
 labs:[['Leukocyte count','14,200/mm3 (4,500-11,000)'],['BNP','1,450 pg/mL (less than 100)'],['Creatinine','3.4 mg/dL (0.7-1.3)'],['eGFR','17 mL/min/1.73 m2'],['Arterial pH','7.36 (7.35-7.45)'],['PaCO2','52 mm Hg (35-45)'],['Albumin','2.8 g/dL (3.5-5.5)'],['Ejection fraction','20%'],['FEV1','28% predicted'],['Hospitalizations in past year','4']],
 ask:'Which is the most appropriate way for the resident to begin this discussion?',
 c:[
  ['"Before we talk about specific treatments, can you tell me what you understand about your health and what matters most to you as you think about the future?"', 'Correct. Code status discussions work best when they begin with the patient understanding of his illness and his goals and values, then link medical options (CPR, intubation) to those goals with a recommendation. Starting with open questions avoids a menu of procedures out of context. Patients with severe multi-organ disease have poor outcomes after in-hospital CPR, and the clinician can share this honestly once goals are known.'],
  ['"Do you want us to do everything if your heart stops?"', '"Everything" is vague and frames limits on treatment as doing less for him.'],
  ['"I will put you down as do-not-resuscitate because CPR will not work for you."', 'Unilateral decisions without discussion do not respect autonomy.'],
  ['"Would you like CPR, intubation, defibrillation, and pressors? Please answer yes or no to each."', 'A checklist of procedures without context does not help him make a choice aligned with his goals.'],
  ['"We should wait until you are sicker to talk about this."', 'Discussions are best held while the patient can participate.'],
  ['"Your family should decide this, so I will call your daughter."', 'He has decision-making capacity and is the decision maker.'],
  ['"Most people your age choose to be full code, so I will mark that."', 'This assumes a choice without learning his values.']
 ], a:0,
 k:'Begin code status discussions by asking what the patient understands about his illness and what matters most, then tie CPR and intubation options to those goals with a recommendation.'
},
{
 id:'et174', s:'Ethics & communication', d:'Ethics',
 q:'A 68-year-old woman with metastatic pancreatic cancer comes to the oncology clinic with her husband. Her disease has progressed through two lines of chemotherapy, and she has lost 12 kg. She now spends most of the day in bed and needs help bathing. She has abdominal pain controlled with long-acting opioids. Temperature is 36.9 C, pulse 98/min, and blood pressure 102/64 mm Hg. She has temporal wasting, ascites, and jaundice. Her performance status no longer allows further chemotherapy. When the oncologist raises the topic of hospice, her husband says, "Hospice means giving up. We are not ready to stop fighting." The patient looks down and says nothing. She has been married for 42 years and has three adult children who live in other states. She enjoyed gardening and cooking until a few months ago. During the last visit she told a nurse that she was tired of feeling sick from treatment and wanted to spend more time at home. Her husband has been her main caregiver and has not slept well. Her pain is controlled, but she has had more confusion in the evenings. She has not completed an advance directive. Laboratory studies are shown.',
 labs:[['Total bilirubin','4.8 mg/dL (0.1-1.0)'],['Albumin','2.4 g/dL (3.5-5.5)'],['CA 19-9','14,200 U/mL (less than 37)'],['Hemoglobin','9.4 g/dL (12.0-16.0)'],['Creatinine','1.1 mg/dL (0.6-1.2)'],['Sodium','131 mEq/L (136-145)'],['ECOG performance status','3'],['CT','Progressive liver metastases, ascites'],['Weight change','-12 kg in 3 months'],['Opioid dose','Stable']],
 ask:'Which is the most appropriate response by the oncologist?',
 c:[
  ['"Then we will try a third line of chemotherapy."', 'Offering ineffective treatment to avoid a hard conversation does not serve the patient.'],
  ['"Many families feel that way. Hospice is not giving up; it focuses on keeping her comfortable and at home, with her care team still involved. I would like to hear what she is hoping for."', 'Correct. The response acknowledges the emotion, corrects the misconception, and turns to the patient, who is the decision maker. Hospice (in the United States, for life expectancy of 6 months or less if the disease runs its usual course) provides symptom control, nursing, equipment, and family support, usually at home; patients may leave hospice if they change their mind. Earlier hospice enrollment improves symptom control and caregiver outcomes.'],
  ['"You are in denial; she is dying and hospice is the only choice."', 'This is confrontational and dismisses the husband and the patient.'],
  ['"Your husband is the decision maker, so we will follow his wishes."', 'The patient has capacity and is the decision maker.'],
  ['"Hospice requires that she stop all her pain medicines."', 'Hospice continues and adjusts pain medicines.'],
  ['"I will let you two discuss it and you can call me."', 'Leaving without exploring what the patient wants misses the moment.'],
  ['"We can revisit hospice when she can no longer eat."', 'Delaying the discussion deprives her of support that could help now.']
 ], a:1,
 k:'When hospice is raised, acknowledge emotion, explain that hospice is active comfort-focused care (not giving up), and ask about the goals of the patient.'
},
{
 id:'et175', s:'Ethics & communication', d:'Ethics',
 q:'A 46-year-old man comes to the clinic for follow-up after being diagnosed with colon cancer that has spread to his liver. Eighteen months ago he saw the same physician for rectal bleeding, and it was attributed to hemorrhoids without a colonoscopy being ordered. The physician has reviewed the chart and agrees that a colonoscopy should have been ordered then. The patient enters the room and says loudly, "You told me it was hemorrhoids! If you had done your job, I would not be dying!" He is red-faced and shaking. Temperature is 36.8 C, pulse 104/min, and blood pressure 152/94 mm Hg. His wife is with him and is crying. He had been well until 6 weeks ago, when he developed fatigue and weight loss. He works as an electrician and has two young children. His oncologist has started chemotherapy and says his disease may be controlled for some time but is unlikely to be cured. He has not returned to work. His wife says he has not slept well since the diagnosis. The physician had asked him to come in to review his care and had prepared to discuss what happened at the earlier visit. Laboratory studies from his recent evaluation are shown.',
 labs:[['CEA','86 ng/mL (less than 3)'],['Hemoglobin','10.2 g/dL (13.5-17.5)'],['Ferritin','9 ng/mL (24-336)'],['ALT','58 U/L (10-40)'],['Alkaline phosphatase','210 U/L (40-120)'],['Colonoscopy','Sigmoid adenocarcinoma'],['CT','Three liver metastases'],['Prior visit, 18 months ago','Rectal bleeding, no colonoscopy ordered'],['KRAS','Wild type'],['Oncology referral','Completed']],
 ask:'Which is the most appropriate response by the physician?',
 c:[
  ['"I will transfer your care to another doctor so you do not have to see me."', 'Transfer may be offered later if he wishes, but it does not replace disclosure.'],
  ['"You should speak with the hospital lawyer instead of me."', 'Deflecting to the legal department avoids the duty to disclose.'],
  ['"Please calm down or I will have to ask you to leave."', 'This escalates the conflict and ignores his distress.'],
  ['"You are right to be angry. I should have ordered a colonoscopy when you came in with bleeding, and I am very sorry. I want to help you get the best care from here, and I will make sure this is reviewed."', 'Correct. When an error has occurred, the physician should acknowledge the anger, disclose the error honestly, apologize, and explain next steps, including reporting through the institution patient safety process. Honest disclosure is an ethical duty, supports trust, and does not by itself increase lawsuits; many states have apology laws. The physician stays with the patient and focuses on his current needs.'],
  ['"I understand. Let us move on to discussing chemotherapy."', 'Ignoring his anger and the error damages trust.'],
  ['"It would not have mattered, because the cancer was already advanced then."', 'This is speculative and minimizes the error.'],
  ['"Hemorrhoids were the most likely cause at the time, so I did nothing wrong."', 'The physician has concluded that an error occurred; defending it is dishonest.']
 ], a:3,
 k:'When a patient is angry about a real error, acknowledge the emotion, disclose the error, apologize, and commit to next steps and institutional review.'
},
{
 id:'et176', s:'Ethics & communication', d:'Ethics',
 q:'A 38-year-old woman comes to the clinic to review the results of a breast biopsy. She found a lump 2 weeks ago. She has two young children and works as a teacher. The physician sits down, confirms she would like her results now, and tells her that the biopsy shows invasive breast cancer. The patient begins to cry quietly and covers her face with her hands. The room is quiet for several seconds. Her vital signs at check-in were temperature 36.7 C, pulse 92/min, and blood pressure 126/80 mm Hg. Results of the biopsy and staging tests ordered so far are shown.',
 labs:[['Biopsy','Invasive ductal carcinoma, grade 2'],['Estrogen receptor','Positive'],['Progesterone receptor','Positive'],['HER2','Negative'],['Tumor size on ultrasound','1.8 cm'],['Axillary ultrasound','No suspicious nodes'],['Hemoglobin','13.2 g/dL (12.0-16.0)'],['ALT','20 U/L (10-40)'],['Alkaline phosphatase','74 U/L (40-120)'],['Genetic testing','Pending']],
 ask:'Which is the most appropriate next action by the physician?',
 c:[
  ['Leave the room to give her privacy and return in 30 minutes', 'Leaving can feel like abandonment.'],
  ['Stay with her in silence, offer tissues, and then say, "This is a lot to hear. Take your time."', 'Correct. After bad news, patients often cannot absorb further information. Allowing silence, showing presence, and naming the emotion (empathic response) lets her process the news. Once she is ready, the physician can ask what she would like to know next. Detailed treatment information is best given after the emotional response has been acknowledged, in line with the SPIKES approach.'],
  ['Ask her to call a family member to come and hear the rest', 'Support may help, but she should first be allowed to respond and choose.'],
  ['Change the subject to her children to distract her', 'Distraction ignores her emotion.'],
  ['Tell her that she should not cry because this cancer is very treatable', 'Reassurance that dismisses emotion does not help; prognosis can be discussed when she is ready.'],
  ['Hand her printed materials about breast cancer and schedule a follow-up', 'Materials do not replace an empathic response in the moment.'],
  ['Immediately explain the stage and treatment options in detail', 'Detailed information while she is crying is unlikely to be absorbed.']
 ], a:1,
 k:'When a patient cries after bad news, allow silence, stay present, and acknowledge the emotion before giving further information.'
},
{
 id:'et177', s:'Ethics & communication', d:'Ethics',
 q:'A 55-year-old man with type 2 diabetes comes to the clinic for follow-up. His hemoglobin A1c has risen despite metformin and a second oral agent, and the physician recommends starting insulin. The patient says, "My father went on insulin and lost his leg a year later. I watched him give up. I do not want to end up like him." His voice breaks as he speaks. He has no other complaints. Temperature is 36.8 C, pulse 80/min, and blood pressure 136/84 mm Hg. Body mass index is 31 kg/m2. Monofilament sensation is reduced in both feet. Laboratory studies are shown.',
 labs:[['Hemoglobin A1c','10.2% (less than 5.7)'],['Fasting glucose','212 mg/dL (70-99)'],['Creatinine','1.1 mg/dL (0.7-1.3)'],['eGFR','74 mL/min/1.73 m2'],['Urine albumin-to-creatinine','48 mg/g (less than 30)'],['LDL cholesterol','98 mg/dL'],['Triglycerides','210 mg/dL (less than 150)'],['Current drugs','Metformin, sulfonylurea'],['Retinal examination','Mild nonproliferative retinopathy'],['Foot examination','Reduced monofilament sensation']],
 ask:'Which response by the physician is the best example of an empathic statement?',
 c:[
  ['"You need to start insulin or you will lose your leg too."', 'This uses fear and threat rather than empathy.'],
  ['"Many patients do fine on insulin, so there is nothing to worry about."', 'Premature reassurance does not acknowledge his feelings.'],
  ['"Insulin does not cause amputations; high blood sugar does."', 'The fact is correct, but it skips his emotion and may feel dismissive.'],
  ['"Why are you so worried about insulin?"', 'A why question can sound judgmental.'],
  ['"I will give you a pamphlet about insulin."', 'This does not respond to the emotion he expressed.'],
  ['"Let us not talk about your father; let us focus on you."', 'This dismisses his concern.'],
  ['"It sounds like watching what happened to your father was really frightening, and you are worried insulin means the same thing for you."', 'Correct. This statement names and understands the emotion (fear) and links it to his experience, which corresponds to the Naming and Understanding steps of the NURSE approach (Name, Understand, Respect, Support, Explore). Responding to emotion before giving facts helps the patient feel heard; then the physician can explain that insulin did not cause the amputation his father had and that it treats high glucose, which is what damages vessels and nerves.']
 ], a:6,
 k:'Empathic statements name and validate the emotion of the patient (NURSE: Name, Understand, Respect, Support, Explore) before giving medical facts.'
},
{
 id:'et178', s:'Ethics & communication', d:'Ethics',
 q:'A 62-year-old woman is seen in the clinic after a new diagnosis of atrial fibrillation found during a pre-employment physical. The physician spends 15 minutes explaining stroke risk, the reasons for anticoagulation, how to take apixaban twice daily, the signs of bleeding to watch for, and which over-the-counter pain medicines to avoid. The patient nods throughout and says she understands. She has a high school education and works as a store manager. Temperature is 36.7 C, pulse 88/min and irregularly irregular, and blood pressure 134/82 mm Hg. Before ending the visit, the physician wants to make sure the key points were understood, since studies show patients often recall less than half of what they are told. She lives with her husband, who also takes several medications. She has never taken a blood thinner before. She has no history of falls or bleeding. She reads well but says medical words can be confusing. She has a smartphone and uses a pill organizer for a vitamin. Her pharmacy is near her home. The physician has prepared a printed sheet that summarizes the plan. She plans to start the medication tonight and has a follow-up appointment in 2 weeks. Laboratory studies are shown.',
 labs:[['ECG','Atrial fibrillation, ventricular rate 88/min'],['CHA2DS2-VASc score','3'],['TSH','2.0 microU/mL (0.5-4.5)'],['Hemoglobin','13.4 g/dL (12.0-16.0)'],['Platelet count','246,000/mm3 (150,000-400,000)'],['Creatinine','0.8 mg/dL (0.6-1.2)'],['ALT','22 U/L (10-40)'],['Echocardiogram','Normal ejection fraction, mild left atrial enlargement'],['Prior bleeding','None'],['Planned drug','Apixaban twice daily']],
 ask:'Which statement by the physician is the best way to confirm her understanding?',
 c:[
  ['"Please read this handout and sign that you understood."', 'A signature does not show understanding.'],
  ['"Let me repeat everything once more from the start."', 'Repetition without checking adds information but does not confirm understanding.'],
  ['"I have given you a lot of information. To be sure I explained it clearly, can you tell me in your own words how you will take this medicine and what signs would make you call us?"', 'Correct. The teach-back method asks the patient to explain the plan in her own words, which checks understanding and puts responsibility for clarity on the clinician rather than testing the patient. It reveals gaps that can be corrected right away and improves adherence and safety, especially for high-risk drugs such as anticoagulants. Pairing teach-back with a brief summary of the key points and written instructions works best.'],
  ['"I am sure you got all that."', 'This assumes understanding without checking it.'],
  ['"Do you have any questions?"', 'Many patients do not know what they missed and say no.'],
  ['"Your pharmacist will explain everything again."', 'This hands off a responsibility that belongs to the prescriber as well.'],
  ['"Do you understand everything?"', 'Yes-or-no questions usually get a yes and do not reveal gaps.']
 ], a:2,
 k:'Use teach-back (ask the patient to explain the plan in her own words) to confirm understanding, rather than yes-or-no questions such as "Do you understand?"'
},
{
 id:'et179', s:'Ethics & communication', d:'Ethics',
 q:'A 44-year-old man comes to the clinic for an annual examination. On a screening questionnaire, he reports drinking 4 to 5 beers on most weeknights and 8 or more on Saturdays. He has not tried to cut down, has no morning drinking, and denies problems at work or with family, though his wife has commented on his drinking. He has no withdrawal symptoms between drinks. Temperature is 36.8 C, pulse 84/min, and blood pressure 146/94 mm Hg. Body mass index is 29 kg/m2. Examination shows mild hepatomegaly without stigmata of chronic liver disease. He asks whether his blood pressure is a problem. He works as a sales representative and often has drinks with clients. He is married and has two children in high school. He does not smoke and has never used other drugs. He says he drinks to relax after work. He had a minor car accident last year but says he was not drinking at the time. His father had liver disease. He seems surprised that his drinking is considered a health risk and says most of his friends drink more than he does. Laboratory studies are shown.',
 labs:[['AUDIT-C score','9 (positive at 4 or more for men)'],['GGT','112 U/L (8-61)'],['AST','58 U/L (10-40)'],['ALT','34 U/L (10-40)'],['MCV','101 fL (80-100)'],['Triglycerides','248 mg/dL (less than 150)'],['Glucose, fasting','98 mg/dL (70-99)'],['Uric acid','8.0 mg/dL (3.5-7.2)'],['Drinks per week','About 30'],['Withdrawal symptoms','None']],
 ask:'Which is the most appropriate next step by the physician?',
 c:[
  ['Start disulfiram today', 'Disulfiram requires motivation and a goal of abstinence; it is not the first step at screening.'],
  ['Order a liver biopsy before discussing drinking', 'A biopsy is not needed to start counseling.'],
  ['Report his drinking to his employer', 'This would violate confidentiality.'],
  ['Tell him he is an alcoholic and must stop drinking completely', 'Labeling is confrontational and less effective than brief, patient-centered advice.'],
  ['Admit him for medically supervised alcohol withdrawal', 'He has no withdrawal symptoms and does not need inpatient detoxification now.'],
  ['Give clear feedback linking his drinking to his blood pressure and liver tests, advise cutting down to low-risk limits, and work with him to set a specific goal', 'Correct. Screening, brief intervention, and referral to treatment (SBIRT) is effective for unhealthy drinking. A brief intervention (often using the FRAMES elements: Feedback, Responsibility, Advice, Menu of options, Empathy, Self-efficacy) personalizes the risks, advises a change, and agrees on a goal, with follow-up. His AST greater than ALT, high GGT, and macrocytosis support heavy use. Referral to specialty treatment is added for alcohol use disorder that does not respond or for withdrawal risk.'],
  ['Defer discussion until his blood pressure is controlled', 'His drinking is likely contributing to his blood pressure.']
 ], a:5,
 k:'Unhealthy drinking found on screening (AUDIT-C) calls for a brief intervention: personalized feedback, clear advice, and a shared goal (SBIRT, FRAMES).'
},
{
 id:'et180', s:'Ethics & communication', d:'Ethics',
 q:'A 41-year-old woman comes to the clinic for knee pain that has worsened over 6 months. She works as a receptionist and walks little during the day. She has prediabetes and hypertension. Temperature is 36.8 C, pulse 78/min, and blood pressure 138/86 mm Hg. Body mass index is 36 kg/m2. Both knees have crepitus without effusion. Radiographs show mild medial joint space narrowing. After examining her, the physician would like to discuss weight as part of her knee and metabolic care. The patient has said at earlier visits that she feels judged when doctors bring up her weight. Laboratory studies are shown.',
 labs:[['Hemoglobin A1c','6.2% (less than 5.7)'],['Fasting glucose','112 mg/dL (70-99)'],['LDL cholesterol','138 mg/dL'],['Triglycerides','186 mg/dL (less than 150)'],['ALT','44 U/L (10-40)'],['TSH','1.9 microU/mL (0.5-4.5)'],['Creatinine','0.8 mg/dL (0.6-1.2)'],['Knee radiograph','Mild medial joint space narrowing'],['Waist circumference','104 cm'],['Body mass index','36 kg/m2']],
 ask:'Which is the most appropriate way for the physician to begin?',
 c:[
  ['"Have you ever thought about trying harder to diet?"', 'This implies she has not tried and is judgmental.'],
  ['"Here is a 1,200-calorie diet sheet; follow it strictly."', 'A prescribed diet without discussion is unlikely to succeed.'],
  ['"Your knees hurt because you eat too much."', 'This blames her and oversimplifies.'],
  ['"I will not mention your weight because you feel judged."', 'Avoiding the topic withholds important care.'],
  ['"Would it be all right if we talked about your weight and how it may relate to your knees and blood sugar?"', 'Correct. Asking permission respects autonomy, lowers defensiveness, and invites partnership, which fits motivational interviewing. Person-first, neutral language (weight, body mass index) is preferred over labels. After permission, the physician can explore her goals and past experiences and link weight to issues she cares about (knee pain, diabetes risk). Modest weight loss (5 to 10%) reduces knee load and lowers progression to diabetes.'],
  ['"You are obese and need to lose weight."', 'Labeling language is stigmatizing and tends to reduce engagement.'],
  ['"You should have surgery for your weight."', 'Jumping to surgery without discussion is premature.']
 ], a:4,
 k:'Begin weight discussions by asking permission, using neutral person-first language, and linking weight to the concerns of the patient.'
},
{
 id:'et181', s:'Ethics & communication', d:'Ethics',
 q:'A 24-year-old patient comes to the clinic as a new patient for a routine visit. The registration form lists a legal name and sex assigned at birth of female, and a separate box lists the name Alex. When the medical assistant calls out the legal name in the waiting room, the patient looks uncomfortable. In the examination room, the patient appears anxious. Temperature is 36.7 C, pulse 92/min, and blood pressure 118/74 mm Hg. The physician enters the room to begin the visit. The patient takes no medications and has no known medical problems. Laboratory studies from a previous clinic, brought by the patient, are shown.',
 labs:[['Hemoglobin','13.6 g/dL (12.0-17.5)'],['Creatinine','0.8 mg/dL (0.6-1.2)'],['ALT','18 U/L (10-40)'],['Lipids','Normal'],['TSH','1.4 microU/mL (0.5-4.5)'],['HIV antibody','Negative'],['Immunizations','Up to date'],['Prior visits','Annual checkups'],['Registration form, preferred name','Alex'],['Registration form, pronouns','Left blank']],
 ask:'Which is the most appropriate way for the physician to begin?',
 c:[
  ['"Hi, I am Dr. Rivera, and I use she and her pronouns. What name would you like me to use, and what pronouns do you use?"', 'Correct. Introducing yourself with your own pronouns and asking what name and pronouns the patient uses signals respect and safety without assumptions. Using the name and pronouns the patient uses builds trust and improves engagement in care. Clinics can record chosen name and gender identity in the record so staff use them consistently. Questions about gender identity should be asked in a neutral way and only when relevant beyond that.'],
  ['"I will call you by your legal name, since that is what is on your insurance."', 'This ignores the name the patient listed and may cause distress.'],
  ['"Your sex at birth is what matters medically, so I will use that."', 'Clinical needs based on anatomy can be addressed without disregarding identity.'],
  ['Ask the medical assistant what pronouns to use', 'The patient should be asked directly.'],
  ['"Are you a boy or a girl?"', 'This is disrespectful and not how identity is asked.'],
  ['"Why do you go by Alex?"', 'Asking for justification is intrusive and not needed.'],
  ['Avoid using any name or pronouns during the visit', 'Avoidance is awkward and does not build rapport.']
 ], a:0,
 k:'Introduce yourself with your pronouns and ask every patient what name and pronouns they use; use them consistently.'
}
);

// Question bank, batch 18. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'cv220', s:'Cardiovascular', d:'Pharmacology',
 q:'A 67-year-old man with heart failure with reduced ejection fraction returns to the clinic 2 weeks after dapagliflozin was added to his regimen of sacubitril-valsartan, metoprolol succinate, spironolactone, and furosemide. He does not have diabetes. He reports that his breathing is better and he has lost 1.5 kg. He has had no lightheadedness, vomiting, or reduced urine output. Temperature is 36.7 C, pulse 68/min, and blood pressure 112/70 mm Hg without orthostatic change. Jugular venous pressure is normal, the lungs are clear, and there is trace ankle edema. His primary care physician is concerned about a small rise in creatinine on the new laboratory panel and asks whether the new drug should be stopped. The cardiologist explains how the drug acts on the kidney and why this change is expected. Laboratory studies are shown.',
 labs:[['Creatinine, before drug','1.30 mg/dL (0.7-1.3)'],['Creatinine, today','1.45 mg/dL'],['eGFR, before','56 mL/min/1.73 m2'],['eGFR, today','49 mL/min/1.73 m2'],['Potassium','4.6 mEq/L (3.5-5.0)'],['Sodium','138 mEq/L (136-145)'],['Glucose','96 mg/dL (70-99)'],['Urine glucose','4+'],['Hematocrit, before and today','40% and 42%'],['NT-proBNP','Down 30% from baseline']],
 ask:'Which mechanism best explains the small fall in eGFR, and what is the appropriate action?',
 c:[
  ['More sodium reaches the macula densa, which triggers afferent arteriolar constriction and lowers glomerular pressure; the dip is expected and the drug should be continued', 'Correct. SGLT2 inhibitors block sodium-glucose reabsorption in the proximal tubule, so more sodium chloride reaches the macula densa. Tubuloglomerular feedback constricts the afferent arteriole, lowering intraglomerular pressure and GFR by a small amount early (often under 30%). This reduction in hyperfiltration protects the kidney over time, slowing loss of GFR. The drugs lower heart failure hospitalization and death in patients with or without diabetes. A small rise in hematocrit reflects hemoconcentration and higher erythropoietin.'],
  ['The drug causes acute tubular necrosis, and it should be stopped', 'The rise is small, he is well, and this pattern is hemodynamic, not tubular injury.'],
  ['The drug dilates the efferent arteriole, raising GFR', 'Efferent dilation lowers glomerular pressure, but the main SGLT2 effect is afferent constriction through tubuloglomerular feedback.'],
  ['The drug blocks creatinine secretion in the distal tubule, so true GFR is unchanged', 'Trimethoprim and cimetidine block creatinine secretion; SGLT2 inhibitors truly lower GFR slightly.'],
  ['The drug causes interstitial nephritis requiring steroids', 'There is no fever, rash, or pyuria, and the pattern is expected.'],
  ['The drug activates the renin-angiotensin system, constricting the efferent arteriole', 'SGLT2 inhibition does not act by raising angiotensin II effects on the efferent arteriole.'],
  ['Glucosuria causes osmotic diuresis with severe volume depletion, so the drug should be stopped', 'He has no signs of volume depletion; glucosuria is expected.']
 ], a:0,
 k:'SGLT2 inhibitors raise distal NaCl delivery, causing tubuloglomerular feedback afferent constriction and an early small expected eGFR dip that protects the kidney long term; continue the drug.'
},
{
 id:'cv221', s:'Cardiovascular', d:'Microbiology',
 q:'A 61-year-old man is evaluated for a widened mediastinum found on a chest radiograph taken before knee surgery. He has no chest pain. He recalls a painless genital sore in his twenties that went away without treatment, followed by a rash on his palms. He has never been tested for sexually transmitted infections. Temperature is 36.8 C, pulse 76/min, and blood pressure 156/58 mm Hg. A blowing diastolic decrescendo murmur is heard along the right sternal border. Pupils are small and react to accommodation but not to light. CT angiography shows a saccular aneurysm of the ascending aorta with eggshell calcification, sparing the abdominal aorta. A nontreponemal test is negative, and the laboratory is asked to perform additional testing. Laboratory studies are shown.',
 labs:[['RPR','Nonreactive'],['Treponemal antibody (EIA)','Reactive'],['FTA-ABS','Reactive'],['HIV antibody','Negative'],['LDL cholesterol','104 mg/dL'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['CSF VDRL','Pending'],['CT angiography','Ascending aortic aneurysm, 5.8 cm'],['Echocardiogram','Moderate aortic regurgitation, dilated root'],['ESR','28 mm/h (0-20)']],
 ask:'Which statement best explains the serologic results?',
 c:[
  ['The treponemal tests are false positives caused by lupus', 'False-positive results from lupus or pregnancy typically affect nontreponemal tests.'],
  ['Dark-field microscopy of blood should be used for diagnosis', 'Dark-field examination is used for moist primary or secondary lesions, not late disease.'],
  ['The treponemal antibodies indicate HIV coinfection', 'HIV testing is negative, and treponemal tests are specific for T. pallidum.'],
  ['The RPR result shows that the aortic aneurysm cannot be syphilitic', 'RPR is often negative in late syphilis.'],
  ['Nontreponemal antibody titers often fall to nonreactive in late syphilis, while treponemal antibodies usually stay positive for life, so a reverse algorithm detects late disease', 'Correct. Nontreponemal tests (RPR, VDRL) detect antibodies to cardiolipin-lecithin-cholesterol released from damaged cells; titers track activity and can become nonreactive years later even without treatment. Treponemal tests (EIA, FTA-ABS, TP-PA) detect antibodies to T. pallidum antigens and generally remain positive for life. Late syphilis, such as cardiovascular syphilis (aortitis from endarteritis of the vasa vasorum) or tabes dorsalis, can therefore be missed by RPR alone. Argyll Robertson pupils suggest neurosyphilis, so CSF is examined. Treatment is penicillin.'],
  ['The RPR is negative because syphilis has been cured', 'A positive treponemal test with untreated history and late findings indicates untreated late syphilis.'],
  ['The prozone effect from very high antibody levels is the only explanation', 'Prozone occurs with very high titers, usually in secondary syphilis, not late disease.']
 ], a:4,
 k:'In late syphilis (aortitis, tabes), RPR/VDRL may be nonreactive while treponemal tests stay positive; reverse-sequence testing finds late disease.'
},
{
 id:'cv222', s:'Cardiovascular', d:'Genetics',
 q:'A 46-year-old man comes to the clinic because of exertional chest tightness and lightheadedness while climbing stairs for 3 months. He has no hypertension, diabetes, or tobacco use. His father had "a heart valve replaced" at age 52. Temperature is 36.6 C, pulse 72/min, and blood pressure 118/86 mm Hg. Carotid upstrokes are slow and weak. A harsh crescendo-decrescendo systolic murmur is heard at the right upper sternal border, radiating to the carotids, preceded by an early systolic ejection click. Transthoracic echocardiography shows a heavily calcified aortic valve with two cusps (a raphe between fused right and left cusps), a mean gradient of 46 mm Hg, and a valve area of 0.8 cm2. The ascending aorta measures 4.6 cm. Left ventricular wall thickness is increased. He jogged regularly until a year ago, when he began to tire sooner than his friends, and he has since stopped running. He has not fainted, but twice he had to sit down on the stairs at work until the lightheadedness passed. There is no history of rheumatic fever. An electrocardiogram shows left ventricular hypertrophy with secondary repolarization changes. His brother, age 41, has not been evaluated. Laboratory studies are shown.',
 labs:[['Mean aortic valve gradient','46 mm Hg'],['Aortic valve area','0.8 cm2 (normal 3-4)'],['Ascending aorta diameter','4.6 cm (normal less than 3.7)'],['LV ejection fraction','60%'],['LV wall thickness','1.4 cm (0.6-1.1)'],['LDL cholesterol','96 mg/dL'],['Calcium','9.4 mg/dL (8.4-10.2)'],['Creatinine','0.9 mg/dL (0.7-1.3)'],['Karyotype','46,XY'],['Coronary angiography','No significant stenosis']],
 ask:'Which statement best explains this presentation at his age and the finding in the ascending aorta?',
 c:[
  ['Syphilitic aortitis caused both the valve stenosis and aortic dilation', 'Syphilis causes aortic regurgitation from root dilation, not calcific stenosis.'],
  ['Turner syndrome is confirmed by the finding', 'His karyotype is 46,XY.'],
  ['Age-related calcification of a tricuspid valve explains stenosis in the 40s', 'Senile calcific stenosis of a tricuspid valve usually appears after age 70.'],
  ['A congenital bicuspid valve has higher mechanical stress and calcifies decades earlier than a tricuspid valve, and it is often accompanied by an intrinsic aortopathy of the ascending aorta', 'Correct. Bicuspid aortic valve occurs in about 1 to 2% of people (more in men, and often in Turner syndrome; familial clustering with NOTCH1 variants). Abnormal leaflet stress leads to calcific aortic stenosis in the 40s to 60s, versus the 70s and 80s for tricuspid valves. Many have an associated aortopathy (medial degeneration) with ascending aorta dilation and dissection risk, which is monitored independently of valve disease. An ejection click is typical. Coarctation should be looked for.'],
  ['Rheumatic heart disease that began in the aortic valve', 'Rheumatic disease affects the mitral valve first and causes commissural fusion.'],
  ['Hypertrophic cardiomyopathy explains the murmur and aortic size', 'HCM murmur increases with Valsalva and lacks a click and valve calcification.'],
  ['Marfan syndrome causes calcified bicuspid valves', 'Marfan syndrome causes aortic root dilation and mitral prolapse, not bicuspid valve stenosis.']
 ], a:3,
 k:'Bicuspid aortic valve causes calcific aortic stenosis decades earlier (40s-60s) and is associated with ascending aortic dilation; check for coarctation and Turner syndrome.'
},
{
 id:'cv223', s:'Cardiovascular', d:'Biochemistry',
 q:'A 9-year-old boy is evaluated for poor growth and unsteady gait. Since infancy he has had pale, bulky, foul-smelling stools. Over the past year he has had trouble walking in the dark and has fallen several times. His parents are first cousins; both have normal cholesterol levels on recent testing, and neither has symptoms. Temperature is 36.8 C, pulse 92/min, and blood pressure 100/62 mm Hg. Height and weight are below the 3rd percentile. He has loss of vibration and position sense in the feet, absent ankle reflexes, and a positive Romberg sign. Fundoscopy shows patchy retinal pigmentation. A blood smear shows many red cells with irregular spiky projections. Duodenal biopsy shows enterocytes with clear, lipid-filled cytoplasm. Laboratory studies are shown.',
 labs:[['Total cholesterol','28 mg/dL (less than 170)'],['Triglycerides','6 mg/dL (less than 75)'],['LDL cholesterol','Undetectable'],['ApoB-100 and ApoB-48','Undetectable'],['Vitamin E','Undetectable'],['Vitamin A','Low'],['INR','1.6'],['Smear','Acanthocytes'],['Father LDL cholesterol','102 mg/dL'],['Mother LDL cholesterol','96 mg/dL']],
 ask:'Why are the lipid levels of the parents normal, and what does this indicate about the defect?',
 c:[
  ['The disorder is caused by LDL receptor deficiency', 'LDL receptor defects cause very high LDL, not undetectable LDL.'],
  ['The disorder is autosomal recessive loss of microsomal triglyceride transfer protein, so one working copy in each parent is enough for normal lipoprotein assembly', 'Correct. Abetalipoproteinemia is caused by biallelic MTTP mutations; MTP loads lipid onto apoB-48 in enterocytes and apoB-100 in hepatocytes. Without it, no chylomicrons, VLDL, or LDL form, so fat-soluble vitamins are malabsorbed (vitamin E deficiency causes spinocerebellar degeneration and retinopathy) and acanthocytes form. Heterozygous parents are normal. In contrast, familial hypobetalipoproteinemia (APOB truncation) is codominant: heterozygous parents have low LDL. High-dose vitamin E and a low-fat diet are treatment.'],
  ['The defect is mitochondrial, inherited from the mother', 'MTP is encoded in the nuclear genome.'],
  ['The disorder is caused by dominant APOB mutation, so the parents should have low LDL', 'Normal parental LDL argues against APOB-related hypobetalipoproteinemia.'],
  ['The disorder is caused by lipoprotein lipase deficiency', 'LPL deficiency causes very high triglycerides and pancreatitis.'],
  ['The defect is in bile acid synthesis', 'Bile acid defects cause cholestasis without absent apoB lipoproteins.'],
  ['The defect is X-linked and parents are unaffected carriers', 'The father cannot be a carrier of an X-linked disorder passed to a son.']
 ], a:1,
 k:'Abetalipoproteinemia (MTTP, autosomal recessive): no apoB lipoproteins, acanthocytes, vitamin E deficiency; carrier parents are normal, unlike codominant APOB hypobetalipoproteinemia.'
},
{
 id:'cv224', s:'Cardiovascular', d:'Anatomy',
 q:'A 2-month-old girl with Down syndrome is evaluated for poor feeding and sweating during feeds. She takes 45 minutes to finish a bottle and has gained little weight. A heart defect was suspected on prenatal ultrasound, but the family missed follow-up. Temperature is 36.9 C, pulse 168/min, respirations 64/min, and oxygen saturation 94% on room air. She has upslanting palpebral fissures, a flat nasal bridge, and a single palmar crease. There are subcostal retractions and a liver edge 3 cm below the costal margin. A holosystolic murmur is heard at the lower left sternal border and apex, and the second heart sound is loud. ECG shows a superior (left) QRS axis. Echocardiography shows a large defect at the center of the heart involving the lower atrial septum, the inlet ventricular septum, and a single common atrioventricular valve with regurgitation. Laboratory studies are shown.',
 labs:[['Karyotype','47,XX,+21'],['Weight','At 1st percentile'],['Hemoglobin','11.2 g/dL (9.0-14.0)'],['Sodium','134 mEq/L (136-145)'],['TSH','5.1 microU/mL (0.7-6.0)'],['ECG axis','Minus 90 degrees (superior)'],['Echocardiogram','Complete atrioventricular septal defect'],['Pulmonary artery pressure','Near systemic'],['Chest radiograph','Cardiomegaly, increased pulmonary vascular markings'],['BNP','Elevated']],
 ask:'Failure of which embryologic structures to develop normally causes this defect?',
 c:[
  ['Neural crest cells migrating to the outflow tract', 'Neural crest defects cause conotruncal anomalies (tetralogy, truncus) as in 22q11 deletion.'],
  ['The septum secundum alone', 'Isolated secundum defects involve the fossa ovalis region and do not include the AV valves.'],
  ['The endocardial cushions, which normally form the atrioventricular septum, the lower atrial septum, the inlet ventricular septum, and the mitral and tricuspid valves', 'Correct. The superior and inferior endocardial cushions fuse to divide the common atrioventricular canal into right and left canals and contribute to the septum primum, the membranous and inlet ventricular septum, and the AV valves. Failure causes atrioventricular septal (canal) defects, the most typical heart defect in Down syndrome, with a superior QRS axis. Large left-to-right shunts cause heart failure in infancy and early pulmonary hypertension, so repair is done within months.'],
  ['The ductus arteriosus', 'A patent ductus arises from the sixth arch artery and is extracardiac.'],
  ['The truncal and bulbar ridges', 'Failure of the conotruncal ridges causes truncus arteriosus or transposition.'],
  ['The muscular ventricular septum alone', 'Muscular VSDs do not include an atrial defect or a common AV valve.'],
  ['The sinus venosus', 'Sinus venosus defects lie near the superior vena cava with anomalous pulmonary venous return.']
 ], a:2,
 k:'Endocardial cushion failure causes atrioventricular septal defects (common AV valve, primum ASD, inlet VSD, superior QRS axis), the typical heart defect in Down syndrome.'
},
{
 id:'cv225', s:'Cardiovascular', d:'Histology',
 q:'A 28-year-old woman is evaluated for episodes of lightheadedness when she lies on her left side and a 4-kg weight loss over 6 months. She also reports low-grade fevers and joint aches. She has many small brown spots on her lips and eyelids that have been present since adolescence, and she had a thyroid nodule removed last year. Her mother died suddenly at 40 after a stroke. Temperature is 37.7 C, pulse 88/min, and blood pressure 108/70 mm Hg. A low-pitched sound is heard in early diastole after the second heart sound, followed by a soft diastolic rumble at the apex that changes with position. Echocardiography shows a mobile mass attached by a stalk to the atrial septum that prolapses into the mitral valve in diastole. The mass is removed surgically. Microscopy shows scattered stellate and plump cells, some forming small vascular-like rings, within an abundant pale blue myxoid matrix rich in glycosaminoglycans, with areas of old hemorrhage. Her symptoms began about 8 months ago and have become more frequent. She has had no chest pain. Her cardiologist notes that the extra sound is heard best when she sits up and leans forward. After removal of the mass, her fevers and joint aches resolve. Laboratory studies are shown.',
 labs:[['ESR','62 mm/h (0-20)'],['CRP','48 mg/L (less than 10)'],['Hemoglobin','10.8 g/dL (12.0-16.0)'],['IL-6, serum','Elevated'],['Leukocyte count','9,100/mm3 (4,500-11,000)'],['Blood cultures','No growth'],['Echocardiogram','Pedunculated left atrial mass, 4 cm'],['Mass immunostain','Calretinin positive'],['Skin examination','Lentigines on lips and eyelids'],['Germline gene','PRKAR1A variant']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is a metastatic tumor, the most common cardiac tumor in adults overall', 'Metastases are more common overall, but this histology is a primary myxoma.'],
  ['It is an angiosarcoma of the right atrium', 'Angiosarcoma is malignant, right-sided, and shows atypical vascular channels.'],
  ['It is an infected vegetation from endocarditis', 'Blood cultures are negative, and histology shows a neoplasm.'],
  ['It is a papillary fibroelastoma on the valve surface', 'Fibroelastomas are small frond-like valve tumors in older adults.'],
  ['It is a rhabdomyoma associated with tuberous sclerosis', 'Rhabdomyomas occur in children, in the ventricles, with spider cells.'],
  ['It is a thrombus from atrial fibrillation', 'She is in sinus rhythm, and thrombi lack myxoma cells.'],
  ['It is a benign myxoma of the left atrium; this familial form with lentigines and endocrine tumors is Carney complex, which tends to cause multiple and recurrent myxomas', 'Correct. Cardiac myxoma is the most common primary heart tumor in adults, usually in the left atrium attached at the fossa ovalis. Histology shows stellate (lepidic) myxoma cells in a glycosaminoglycan-rich myxoid stroma with hemosiderin. Ball-valve obstruction of the mitral orifice causes positional syncope and a tumor plop; tumor IL-6 causes fever, weight loss, and high ESR; fragments embolize. Carney complex (PRKAR1A, autosomal dominant) includes myxomas, spotty lentigines, and endocrine tumors (adrenal, thyroid, pituitary), and needs lifelong echo surveillance.']
 ], a:6,
 k:'Cardiac myxoma: left atrial, stellate cells in myxoid matrix, positional syncope, tumor plop, IL-6 constitutional symptoms; familial cases in Carney complex (PRKAR1A, lentigines, endocrine tumors).'
},
{
 id:'cv226', s:'Cardiovascular', d:'Physiology',
 q:'A 74-year-old man is evaluated for fatigue and lightheadedness for 2 weeks. He takes no medications that slow the heart. Temperature is 36.7 C, pulse 38/min and regular, and blood pressure 148/62 mm Hg. Examination of the internal jugular vein with the head of the bed at 45 degrees shows intermittent very large pulsations in the neck that occur irregularly, at no constant relation to the arterial pulse. The first heart sound varies in intensity from beat to beat. A teaching team records the jugular venous pressure waveform with a catheter and compares it with a normal tracing. In the normal tracing, a wave follows the P wave on the ECG, an x descent follows, then a c wave, a v wave in late systole, and a y descent after the tricuspid valve opens. The ECG shows P waves at 82/min and QRS complexes at 38/min with no consistent relation between them. Laboratory studies and the tracings are shown.',
 ex:[{t:'line',title:'Jugular venous pressure tracing (patient)',x:{label:'Time (s)',min:0,max:4,step:0.5},y:{label:'Pressure (mm Hg)',min:0,max:24,step:4},series:[{name:'Patient JVP',pts:[[0,6],[0.3,8],[0.5,6],[0.8,7],[1,20],[1.2,7],[1.5,6],[1.8,8],[2,6],[2.3,9],[2.5,6],[2.8,7],[3.1,22],[3.3,7],[3.6,6],[4,7]]}]}],
 labs:[['Atrial rate','82/min'],['Ventricular rate','38/min'],['PR intervals','Variable, no relation'],['QRS width','138 ms'],['Potassium','4.4 mEq/L (3.5-5.0)'],['TSH','2.1 microU/mL (0.5-4.5)'],['Troponin I','Normal'],['Lyme serology','Negative'],['Digoxin level','Not taking'],['Echocardiogram','Normal ejection fraction']],
 ask:'What causes the intermittent very large waves in his jugular venous pulse?',
 c:[
  ['Severe tricuspid regurgitation produces giant v waves', 'Tricuspid regurgitation produces large cv waves with every beat, not intermittent waves.'],
  ['Cardiac tamponade produces a blunted y descent', 'Tamponade causes pulsus paradoxus and a blunted y descent, not cannon waves.'],
  ['Constrictive pericarditis produces a steep y descent', 'A prominent y descent is not an intermittent large positive wave.'],
  ['Kussmaul sign causes JVP to rise with every inspiration', 'Kussmaul sign is a respiratory variation, not a beat-related cannon wave.'],
  ['Tricuspid stenosis produces large a waves with every beat', 'In tricuspid stenosis, large a waves are regular.'],
  ['The right atrium sometimes contracts against a closed tricuspid valve during ventricular systole, producing cannon a waves', 'Correct. In complete (third-degree) heart block, atria and ventricles beat independently (AV dissociation). When atrial contraction happens to fall during ventricular systole, the atrium pushes blood against a closed tricuspid valve, producing intermittent cannon a waves; S1 varies because the PR interval varies. Regular cannon waves occur in junctional rhythms. Other JVP patterns: absent a waves in atrial fibrillation, large a waves in tricuspid stenosis or pulmonary hypertension, large cv waves in tricuspid regurgitation, and a steep y descent in constrictive pericarditis. This patient needs a pacemaker.'],
  ['Atrial fibrillation produces large a waves', 'Atrial fibrillation abolishes a waves.']
 ], a:5,
 k:'Intermittent cannon a waves come from atrial contraction against a closed tricuspid valve in AV dissociation (complete heart block); large cv waves = tricuspid regurgitation; absent a waves = atrial fibrillation.'
},
{
 id:'cv227', s:'Cardiovascular', d:'Pathology',
 q:'A 14-year-old girl is evaluated for a murmur heard during a sports physical. She has no symptoms and runs cross-country. She was born at term and has no known syndromes, and her development and facial appearance are normal. Temperature is 36.7 C, pulse 72/min, and blood pressure 108/68 mm Hg. There is a prominent a wave in the jugular venous pulse and a right ventricular lift. An early systolic ejection click is heard at the left upper sternal border, followed by a harsh crescendo-decrescendo systolic murmur that radiates to the back. The click becomes softer and occurs earlier during inspiration, while the murmur becomes louder. The second heart sound is widely split with a soft pulmonic component. Echocardiography shows a thin, mobile, dome-shaped pulmonary valve that opens incompletely, with dilation of the main pulmonary artery beyond it. She has never had fainting, chest pain, or bluish lips, and she keeps up with her teammates during races. Her pediatrician had noted a soft murmur at age 3, but no evaluation was done at the time. There is no family history of heart disease. An electrocardiogram shows right axis deviation and tall R waves in lead V1. Laboratory studies are shown.',
 labs:[['Peak pulmonary valve gradient','62 mm Hg'],['Right ventricular wall thickness','Increased'],['Main pulmonary artery','Dilated (poststenotic)'],['Left ventricle','Normal size and function'],['ECG','Right axis deviation, RV hypertrophy'],['Oxygen saturation','99% on room air'],['Hemoglobin','13.4 g/dL (12.0-16.0)'],['Genetic testing','No PTPN11 variant'],['Chest radiograph','Prominent main pulmonary artery'],['Exercise test','Normal capacity']],
 ask:'Why does the ejection click get softer during inspiration, unlike other right-sided sounds?',
 c:[
  ['The click comes from mitral valve prolapse', 'Mitral prolapse causes a midsystolic click that moves with preload changes but is heard at the apex.'],
  ['The click comes from the aortic valve, a left-sided structure', 'The click is pulmonic, from the domed pulmonary valve.'],
  ['Inspiration increases venous return, raising right ventricular end-diastolic pressure enough to partly open the domed valve before systole, so less excursion occurs when systole begins', 'Correct. In valvular pulmonary stenosis, the ejection click is produced when the domed valve snaps open. During inspiration, increased venous return and right atrial contraction raise RV diastolic pressure above the low pulmonary artery diastolic pressure, partially opening the valve before ejection, so the click is softer and earlier. It is the only right-sided sound that decreases with inspiration. The murmur, like other right-sided murmurs, increases with inspiration. Balloon valvuloplasty is treatment for significant gradients.'],
  ['Inspiration lowers right ventricular diastolic pressure', 'Inspiration raises right ventricular filling and diastolic pressure.'],
  ['The click disappears because the stenosis worsens with inspiration', 'The gradient does not worsen; the valve is partly opened before systole.'],
  ['Inspiration closes the pulmonary valve completely', 'The valve does not close more completely during inspiration.'],
  ['Inspiration reduces venous return to the right heart', 'Inspiration increases right-sided venous return.']
 ], a:2,
 k:'Pulmonic stenosis ejection click softens with inspiration (higher RV diastolic pressure partly opens the domed valve beforehand); it is the only right-sided sound that decreases with inspiration.'
},
{
 id:'cv228', s:'Cardiovascular', d:'Pharmacology',
 q:'A 71-year-old woman with heart failure with reduced ejection fraction is admitted for worsening shortness of breath and leg swelling. She takes furosemide 80 mg orally twice daily at home and reports adherence, but her weight has risen 6 kg over 2 weeks. She also takes sacubitril-valsartan, carvedilol, and spironolactone. Temperature is 36.8 C, pulse 92/min, and blood pressure 128/76 mm Hg. Jugular venous pressure is 14 cm, there are crackles at both bases, and there is 3+ pitting edema to the thighs. She is given high-dose intravenous furosemide, but after 48 hours her urine output remains low and her urine sodium falls quickly between doses. The team adds a second diuretic that acts in a different segment of the nephron, and over the next 24 hours she has a brisk diuresis. Her ejection fraction is 25%, and she has been hospitalized twice this year for similar episodes. She limits her salt intake and has not taken nonsteroidal anti-inflammatory drugs. Her kidney function was near her baseline on admission. Bedside ultrasound shows a dilated inferior vena cava with little respiratory variation. Laboratory studies are shown.',
 labs:[['Sodium','134 mEq/L (136-145)'],['Potassium','3.6 mEq/L (3.5-5.0)'],['Bicarbonate','30 mEq/L (22-28)'],['Creatinine','1.4 mg/dL (0.6-1.2)'],['BUN','38 mg/dL (7-20)'],['Urine sodium, 2 h after dose','92 mEq/L'],['Urine sodium, 6 h after dose','18 mEq/L'],['Net fluid balance, 48 h','Minus 400 mL'],['NT-proBNP','6,800 pg/mL (less than 125)'],['Magnesium','1.7 mg/dL (1.7-2.2)']],
 ask:'Which mechanism best explains her resistance to the loop diuretic and the response to the added drug?',
 c:[
  ['Loop diuretics stimulate ADH release, which blocks diuresis', 'ADH can cause hyponatremia but does not explain loss of natriuresis.'],
  ['Adding acetazolamide is effective because it acts on the distal tubule', 'Acetazolamide acts in the proximal tubule.'],
  ['The added drug works by raising potassium', 'Thiazides lower potassium.'],
  ['The proximal tubule stops reabsorbing sodium', 'Proximal reabsorption increases rather than stops in heart failure.'],
  ['Collecting duct principal cells stop responding to aldosterone', 'Aldosterone responsiveness is not the main issue; she already takes spironolactone.'],
  ['Furosemide is not secreted into the tubule because of high albumin', 'Loop diuretics are protein-bound and secreted by organic anion transporters; low albumin and uremic anions, not high albumin, impair delivery.'],
  ['Chronic loop diuretic use causes hypertrophy and increased sodium reabsorption in the distal convoluted tubule, so adding a thiazide blocks the downstream compensation', 'Correct. Loop diuretics inhibit NKCC2 in the thick ascending limb. With chronic use, more sodium reaches the distal convoluted tubule, which hypertrophies and increases NCC-mediated reabsorption; post-diuretic sodium retention between doses also blunts the effect. Adding a thiazide-type drug (metolazone, chlorothiazide) gives sequential nephron blockade and restores diuresis, at the cost of marked hypokalemia, hyponatremia, and hypomagnesemia, so electrolytes are checked closely. Gut edema can also reduce oral absorption, favoring IV dosing.']
 ], a:6,
 k:'Loop diuretic resistance comes from distal tubule hypertrophy and post-diuretic sodium retention; add a thiazide (sequential nephron blockade) and watch potassium, sodium, and magnesium.'
},
{
 id:'cv229', s:'Cardiovascular', d:'Microbiology',
 q:'A 52-year-old man who moved to the United States from rural Bolivia 20 years ago is evaluated for palpitations and an episode of fainting. He grew up in an adobe house with a thatched roof where insects bit him at night. He has had difficulty swallowing solid food for years. Temperature is 36.8 C, pulse 52/min and irregular, and blood pressure 112/70 mm Hg. A third heart sound is heard, and there is mild leg edema. ECG shows right bundle branch block with left anterior fascicular block and frequent premature ventricular beats. Echocardiography shows a dilated left ventricle with an ejection fraction of 35% and an apical aneurysm with thrombus. A barium swallow shows a dilated esophagus with a narrowed distal end. A peripheral blood smear is examined and shows no parasites. Laboratory studies are shown.',
 labs:[['Blood smear','No trypomastigotes'],['Trypanosoma cruzi ELISA','Positive'],['T. cruzi immunofluorescent antibody','Positive'],['Blood PCR for T. cruzi','Negative'],['Troponin I','Mildly elevated'],['BNP','820 pg/mL (less than 100)'],['Potassium','4.2 mEq/L (3.5-5.0)'],['Ejection fraction','35%'],['Holter monitor','Nonsustained ventricular tachycardia'],['Esophagram','Megaesophagus']],
 ask:'Which statement best explains how the diagnosis is made at this stage of the disease?',
 c:[
  ['A thick blood smear is the most sensitive test in chronic disease', 'Smears are useful in acute disease and congenital infection, not the chronic phase.'],
  ['A single positive ELISA is enough to confirm the diagnosis', 'Cross-reactivity (for example with Leishmania) is why two different tests are used.'],
  ['Myocardial biopsy showing amastigotes is required for diagnosis', 'Biopsy is not needed when serology is positive.'],
  ['A negative PCR rules out chronic infection', 'Parasitemia is intermittent, so PCR is often negative in chronic disease.'],
  ['Stool examination for ova is the diagnostic test', 'T. cruzi is a blood and tissue protozoan, not an intestinal parasite.'],
  ['In the chronic phase, parasites are scarce in the blood and live as intracellular amastigotes in tissue, so diagnosis relies on two positive serologic tests', 'Correct. Chagas disease (T. cruzi, transmitted by triatomine bug feces, blood transfusion, or congenitally) has an acute phase with circulating trypomastigotes that can be seen on smears. In the chronic phase, parasitemia is low and intermittent, and amastigotes persist in cardiac muscle and enteric ganglia, causing dilated cardiomyopathy with apical aneurysm, conduction disease (RBBB, LAFB), ventricular arrhythmia, megaesophagus, and megacolon. Two different serologic tests confirm chronic infection. Blood banks screen donors.'],
  ['Lymph node aspirate showing trypomastigotes is required', 'This applies to African trypanosomiasis, not Chagas disease.']
 ], a:5,
 k:'Chronic Chagas disease has scarce blood parasites (intracellular amastigotes), so diagnosis uses two different positive serologies; acute disease shows trypomastigotes on smear.'
},
{
 id:'rs165', s:'Respiratory', d:'Physiology',
 q:'A 32-year-old woman with systemic lupus erythematosus is admitted with 2 days of cough, shortness of breath, and blood-streaked sputum. Her lupus had been quiet until 2 weeks ago, when she stopped taking hydroxychloroquine and prednisone. Temperature is 37.9 C, pulse 112/min, respirations 28/min, and blood pressure 128/82 mm Hg. Oxygen saturation is 89% on room air. There are diffuse crackles in both lungs. Chest radiograph shows bilateral fluffy alveolar infiltrates. Her hemoglobin has fallen by 3 g/dL in 2 days without bleeding elsewhere. Pulmonary function testing performed with portable equipment shows a diffusing capacity for carbon monoxide that is higher than predicted. Serial bronchoalveolar lavage samples from the same segment become increasingly bloody. Laboratory studies are shown.',
 labs:[['Hemoglobin','8.1 g/dL (12.0-16.0; 11.2 two days ago)'],['DLCO','135% of predicted'],['FVC','62% of predicted'],['Anti-dsDNA','Markedly elevated'],['C3','Low'],['C4','Low'],['Urinalysis','Red cell casts, protein 2+'],['BAL','Progressively bloody return; hemosiderin-laden macrophages'],['Platelet count','168,000/mm3 (150,000-400,000)'],['INR','1.0']],
 ask:'Why is the DLCO increased in this patient?',
 c:[
  ['The surface area for diffusion has increased', 'Alveolar filling reduces effective gas exchange area.'],
  ['The lupus has caused emphysema', 'Emphysema lowers DLCO by destroying alveolar walls.'],
  ['Pulmonary fibrosis has developed', 'Fibrosis lowers DLCO.'],
  ['Carbon monoxide is diffusion-limited only in health', 'CO uptake is diffusion-limited in health and disease; the extra hemoglobin is what raises it here.'],
  ['Red cells in the alveolar spaces bind inhaled carbon monoxide, adding to uptake by blood in the capillaries', 'Correct. DLCO measures carbon monoxide uptake, which depends on alveolar membrane area and thickness and on hemoglobin available to bind CO. Diffuse alveolar hemorrhage (seen in lupus, ANCA vasculitis, anti-GBM disease) puts hemoglobin directly in the alveoli, raising DLCO even though gas exchange is impaired. Other causes of high DLCO are polycythemia, increased pulmonary blood volume (early left heart failure, exercise, supine position), left-to-right shunts, and asthma. Low DLCO occurs with emphysema, fibrosis, anemia, and pulmonary vascular disease.'],
  ['Anemia increases carbon monoxide binding', 'Anemia lowers DLCO, which is why results are corrected for hemoglobin.'],
  ['Alveolar walls are thinner because of inflammation', 'Inflammation and edema thicken the alveolar barrier, which would lower DLCO.']
 ], a:4,
 k:'DLCO rises with diffuse alveolar hemorrhage (alveolar hemoglobin binds CO), polycythemia, increased pulmonary blood volume, left-to-right shunts, and asthma; it falls with emphysema, fibrosis, anemia, and pulmonary vascular disease.'
},
{
 id:'rs166', s:'Respiratory', d:'Pathology',
 q:'A 64-year-old woman comes to the clinic because of dry cough, low-grade fever, and shortness of breath on exertion that began 2 weeks ago. Ten weeks ago she completed a course of radiation therapy to the left chest wall and axilla after a mastectomy for breast cancer. She does not smoke. She has no sick contacts. Temperature is 37.8 C, pulse 96/min, respirations 22/min, and blood pressure 126/78 mm Hg. Oxygen saturation is 93% on room air. There are fine crackles over the upper left chest. Chest CT shows ground-glass opacity and consolidation in the left upper lobe with a sharp straight border that matches the shape of the radiation field and does not follow lobar or segmental anatomy. Laboratory studies are shown.',
 labs:[['Leukocyte count','9,800/mm3 (4,500-11,000)'],['Procalcitonin','0.08 ng/mL (less than 0.1)'],['CRP','38 mg/L (less than 10)'],['Sputum culture','Normal flora'],['Respiratory viral panel','Negative'],['DLCO','64% of predicted'],['FVC','78% of predicted'],['Radiation dose to lung','Moderate'],['Concurrent chemotherapy','None'],['Echocardiogram','Normal']],
 ask:'Which process best explains this condition?',
 c:[
  ['Radiation-generated free radicals damage alveolar epithelial and endothelial cells, causing exudative inflammation that can progress to fibrosis', 'Correct. Radiation pneumonitis typically appears 1 to 3 months after thoracic radiation. Ionizing radiation forms hydroxyl radicals that damage DNA and membranes in type II pneumocytes and endothelial cells, causing diffuse alveolar damage and capillary leak, with cytokines such as TGF-beta driving later fibrosis (6 to 12 months). The opacity matches the radiation field rather than anatomic boundaries. Symptomatic cases are treated with glucocorticoids.'],
  ['Lymphangitic spread of breast cancer', 'Lymphangitic carcinomatosis gives interstitial thickening that does not follow a straight field border.'],
  ['Eosinophilic pneumonia from a drug reaction', 'There is no eosinophilia or new drug.'],
  ['Bacterial pneumonia in the radiated lobe', 'Procalcitonin and cultures are negative, and the shape follows the radiation field.'],
  ['Hypersensitivity pneumonitis from an inhaled antigen', 'There is no exposure history, and changes are confined to the field.'],
  ['Pulmonary embolism with infarction', 'Infarcts are wedge-shaped, pleura-based, and not field-shaped.'],
  ['Cardiogenic pulmonary edema', 'Echocardiography is normal, and edema is bilateral and gravity dependent.']
 ], a:0,
 k:'Radiation pneumonitis develops 1-3 months after thoracic radiation; free radical injury to pneumocytes and endothelium causes infiltrates with straight edges matching the field, and TGF-beta drives later fibrosis.'
},
{
 id:'rs167', s:'Respiratory', d:'Pharmacology',
 q:'A 78-year-old man is brought to the emergency department by his daughter because of confusion that began 2 days ago. He has seasonal allergies and started taking an over-the-counter antihistamine 3 times daily for sneezing and itchy eyes, along with a nighttime sleep aid containing the same drug. He has benign prostatic hyperplasia and mild memory problems. Temperature is 37.9 C, pulse 112/min, and blood pressure 142/84 mm Hg. He is disoriented and picks at the bed sheets. Pupils are 6 mm and react sluggishly. Skin is warm, flushed, and dry. Bowel sounds are decreased, and the bladder is palpable to the umbilicus; catheterization yields 900 mL of urine. ECG shows sinus tachycardia. Laboratory studies are shown.',
 labs:[['Glucose','104 mg/dL (70-99)'],['Sodium','140 mEq/L (136-145)'],['Creatinine','1.3 mg/dL (0.7-1.3)'],['Leukocyte count','8,200/mm3 (4,500-11,000)'],['Urinalysis','Normal'],['Head CT','No acute findings'],['Urine drug screen','Negative'],['TSH','2.4 microU/mL (0.5-4.5)'],['Bladder scan before catheter','900 mL'],['QTc','448 ms']],
 ask:'Which drug would have been least likely to cause these effects?',
 c:[
  ['Hydroxyzine', 'Hydroxyzine is sedating and anticholinergic.'],
  ['Loratadine, a second-generation H1 antagonist that is a P-glycoprotein substrate and barely crosses the blood-brain barrier and has little antimuscarinic activity', 'Correct. First-generation H1 antihistamines (diphenhydramine, chlorpheniramine, hydroxyzine, promethazine) are lipophilic, cross the blood-brain barrier, and block muscarinic, alpha-adrenergic, and serotonin receptors, causing sedation, delirium, urinary retention, dry skin, and mydriasis, especially in older adults (Beers list). Second-generation drugs (loratadine, fexofenadine, cetirizine) are less lipophilic, are pumped out by P-glycoprotein, and are more H1-selective, so they cause little sedation or anticholinergic toxicity.'],
  ['Doxylamine', 'Doxylamine is a first-generation sleep aid with anticholinergic effects.'],
  ['Diphenhydramine', 'This is the classic sedating, anticholinergic first-generation drug in sleep aids.'],
  ['Promethazine', 'Promethazine is a phenothiazine antihistamine with strong anticholinergic effects.'],
  ['Cyproheptadine', 'Cyproheptadine is a sedating first-generation antihistamine that also blocks serotonin receptors.'],
  ['Chlorpheniramine', 'This first-generation antihistamine also causes sedation and anticholinergic effects.']
 ], a:1,
 k:'First-generation H1 blockers cross the blood-brain barrier and block muscarinic receptors (sedation, delirium, urinary retention); second-generation drugs (loratadine, fexofenadine) are P-gp substrates with little CNS or anticholinergic effect.'
},
{
 id:'rs168', s:'Respiratory', d:'Microbiology',
 q:'A 58-year-old man is evaluated for 2 months of cough, night sweats, and 8-kg weight loss. Over the past week he has coughed up small amounts of blood. He emigrated from Vietnam 30 years ago and was told he had a positive skin test as a young adult but never took treatment. He was recently started on high-dose prednisone for an inflammatory eye disease. Temperature is 38.1 C, pulse 98/min, respirations 20/min, and blood pressure 122/76 mm Hg. There are crackles over the right upper chest. Chest radiograph shows a thick-walled cavity in the apical segment of the right upper lobe with surrounding infiltrate and a calcified node in the right hilum. Sputum stains show many acid-fast bacilli. He works as a cook in a busy restaurant and lives with his wife, his adult daughter, and two young grandchildren. He has type 2 diabetes treated with metformin and has smoked half a pack of cigarettes daily for 30 years. He drinks two beers on most evenings. His wife has a mild cough but no other symptoms. The local health department has been notified, and he is placed in an airborne isolation room with negative pressure. Laboratory studies are shown.',
 labs:[['Sputum acid-fast smear','3+ positive'],['Sputum NAAT for M. tuberculosis','Positive'],['Rifampin resistance (rpoB)','Not detected'],['HIV antibody','Negative'],['Glucose, fasting','142 mg/dL (70-99)'],['Hemoglobin','11.8 g/dL (13.5-17.5)'],['Albumin','3.1 g/dL (3.5-5.5)'],['Chest radiograph','Right apical cavity, calcified hilar node'],['ALT','24 U/L (10-40)'],['Prednisone dose','40 mg daily for 6 weeks']],
 ask:'Why did this reactivation disease develop in the upper lobe apex?',
 c:[
  ['Neutrophils in the apex kill mycobacteria poorly', 'Control depends on T-cell and macrophage immunity rather than regional neutrophil differences.'],
  ['The organism prefers low oxygen environments', 'M. tuberculosis is an obligate aerobe.'],
  ['The apices have the lowest ventilation', 'Ventilation is lower at the apices, but V/Q and oxygen tension are highest there.'],
  ['The apices have a high oxygen tension relative to blood flow, which favors growth of this strictly aerobic organism after immune control weakened', 'Correct. Primary tuberculosis usually involves the lower or middle lobes (Ghon focus) and hilar nodes and is controlled by Th1 cells and IFN-gamma-activated macrophages forming granulomas. Reactivation (secondary TB) follows loss of cell-mediated control (steroids, HIV, TNF inhibitors, diabetes, aging) and favors the apical posterior segments, where V/Q is highest and alveolar oxygen tension is greatest. Caseous necrosis liquefies and drains into a bronchus, forming cavities that are highly infectious. He needs airborne isolation and a four-drug regimen.'],
  ['Primary tuberculosis normally starts in the apex', 'Primary infection usually begins in the lower or middle lobes.'],
  ['The apices receive the most blood flow', 'Blood flow is lowest at the apices in the upright lung.'],
  ['Glucocorticoids directly stimulate mycobacterial growth', 'Steroids impair macrophage and T-cell function; they do not stimulate the organism.']
 ], a:3,
 k:'Reactivation TB favors the lung apices (highest V/Q and oxygen tension for this obligate aerobe) when cell-mediated immunity falls (steroids, HIV, TNF blockers); cavities form from liquefied caseous necrosis.'
},
{
 id:'rs169', s:'Respiratory', d:'Anatomy',
 q:'A 33-year-old woman with type 1 diabetes delivers a boy by scheduled cesarean section at 37 weeks of gestation because of fetal macrosomia. Her glucose control during pregnancy was poor, with a hemoglobin A1c of 8.9% at 20 weeks. Within 2 hours of birth the 4.6-kg infant develops tachypnea, grunting, nasal flaring, and subcostal retractions. He also has jitteriness and a low blood glucose. Temperature is 36.8 C, pulse 162/min, and respirations 76/min. Oxygen saturation is 86% on room air. Chest radiograph shows low lung volumes with a diffuse fine granular pattern and air bronchograms. An amniotic fluid sample taken before delivery had shown a low lecithin-to-sphingomyelin ratio and absent phosphatidylglycerol despite the term gestational age. The pregnancy was also complicated by polyhydramnios, and the mother required increasing insulin doses throughout the third trimester. Labor did not occur before the cesarean section. The infant has a plethoric appearance and an enlarged liver. There is no fever, and blood cultures are drawn. He is placed on continuous positive airway pressure and later requires intubation and administration of exogenous surfactant through the endotracheal tube, after which his oxygenation improves rapidly over several hours. Laboratory studies are shown.',
 labs:[['Birth weight','4.6 kg (above 97th percentile)'],['Glucose','28 mg/dL (40-90)'],['Arterial pH','7.24 (7.35-7.45)'],['PaCO2','58 mm Hg (35-45)'],['PaO2','44 mm Hg on 40% oxygen'],['Hematocrit','64% (45-65)'],['Calcium','7.2 mg/dL (8.5-10.5)'],['L/S ratio, amniotic fluid','1.4 (mature at least 2.0)'],['Phosphatidylglycerol','Absent'],['Chest radiograph','Ground-glass pattern, air bronchograms']],
 ask:'Why is lung maturation delayed in this infant despite near-term delivery?',
 c:[
  ['Fetal hypothyroidism caused by maternal diabetes', 'Maternal diabetes does not cause fetal hypothyroidism.'],
  ['Maternal ketoacidosis destroys alveolar cells', 'There is no history of DKA, and the defect is in surfactant production.'],
  ['Excess fetal cortisol blocks type I pneumocyte formation', 'Cortisol promotes surfactant; insulin opposes it.'],
  ['Maternal insulin crosses the placenta and suppresses fetal lungs', 'Insulin does not cross the placenta; the fetus makes its own insulin.'],
  ['Fetal hyperinsulinemia, a response to maternal hyperglycemia, inhibits surfactant production by type II pneumocytes', 'Correct. Surfactant (mainly dipalmitoylphosphatidylcholine) is made by type II pneumocytes beginning around 20 weeks, with mature levels after about 35 weeks (L/S ratio at least 2, phosphatidylglycerol present). Glucocorticoids and thyroid hormone accelerate production; insulin antagonizes the cortisol effect. In poorly controlled maternal diabetes, glucose crosses the placenta, the fetus makes excess insulin, and surfactant is delayed, so infants of diabetic mothers can develop respiratory distress syndrome even near term. Neonatal hypoglycemia, polycythemia, and hypocalcemia also occur.'],
  ['Macrosomia compresses the lungs in utero', 'Lung size is not reduced by fetal size.'],
  ['Cesarean delivery causes surfactant deficiency in all term infants', 'Cesarean delivery raises the risk of transient tachypnea from retained fluid, not surfactant deficiency.']
 ], a:4,
 k:'Surfactant matures after about 35 weeks (L/S at least 2, phosphatidylglycerol); fetal hyperinsulinemia from maternal diabetes delays it, while glucocorticoids and thyroid hormone speed it.'
},
{
 id:'rs170', s:'Respiratory', d:'Histology',
 q:'A 61-year-old man is evaluated for progressive shortness of breath over 5 years. He worked for 30 years cutting and polishing stone countertops, often without a respirator, and for several years before that in a sandblasting shop. He does not smoke. Temperature is 36.8 C, pulse 84/min, and blood pressure 132/80 mm Hg. Oxygen saturation is 92% on room air. There are scattered crackles in the upper lung fields. Chest radiograph shows multiple small nodules in both upper lobes, some coalescing, and enlarged hilar lymph nodes with thin rims of calcification. A transbronchial biopsy shows well-circumscribed nodules made of concentric, whorled layers of dense, hyalinized collagen with few cells in the center and dust-laden macrophages at the edge. Under polarized light, weakly birefringent small particles are seen within the nodules. His symptoms began gradually, first with cough and then with breathlessness climbing hills. He has lost 4 kg over the past year. Two of his former coworkers have been diagnosed with lung disease. Pulmonary function testing shows a restrictive pattern with reduced lung volumes and a low diffusing capacity. A tuberculin skin test is planned because of concern for a complication that is more common with this type of exposure. Laboratory studies are shown.',
 labs:[['FVC','68% of predicted'],['FEV1/FVC','0.80'],['DLCO','58% of predicted'],['Interferon-gamma release assay','Positive'],['Sputum acid-fast smear','Negative x 3'],['ANA','Weakly positive'],['Rheumatoid factor','Negative'],['Hemoglobin','15.1 g/dL (13.5-17.5)'],['Chest radiograph','Upper lobe nodules, eggshell hilar calcification'],['Biopsy','Whorled hyalinized collagen nodules, birefringent particles']],
 ask:'Which statement best explains the cause of these nodules and the recommendation for latent TB treatment?',
 c:[
  ['The nodules are caseating tuberculous granulomas', 'Smears are negative, and nodules show hyalinized collagen rather than caseation.'],
  ['The particles directly infect macrophages like bacteria', 'Silica is an inorganic particle, not an infectious agent.'],
  ['Beryllium causes noncaseating granulomas from a T-cell response', 'Chronic beryllium disease mimics sarcoidosis with granulomas.'],
  ['Asbestos fibers form ferruginous bodies that cause lower lobe fibrosis', 'Asbestosis affects lower lobes and shows iron-coated fibers, not whorled silicotic nodules.'],
  ['Coal dust causes macules around respiratory bronchioles', 'Coal workers pneumoconiosis forms coal macules with anthracotic pigment.'],
  ['Macrophages ingest silica particles that damage phagolysosome membranes, activate the NLRP3 inflammasome, and stimulate fibroblasts; impaired macrophage function raises the risk of tuberculosis', 'Correct. Silicosis (quarrying, sandblasting, foundries, engineered stone) causes upper lobe silicotic nodules: concentric layers of hyalinized collagen with weakly birefringent silica, and eggshell calcification of hilar nodes. Silica is engulfed by alveolar macrophages, ruptures phagolysosomes, triggers NLRP3 inflammasome IL-1 release, and drives fibrosis. Damaged macrophages kill mycobacteria poorly, so silicosis greatly increases TB risk, and latent TB should be treated. Silica is also a lung carcinogen.'],
  ['Sarcoidosis causes noncaseating granulomas without dust exposure', 'The whorled collagen nodules with silica and occupational history point to silicosis.']
 ], a:5,
 k:'Silicotic nodules are whorled hyalinized collagen with weakly birefringent silica (upper lobes, eggshell hilar nodes); silica damages macrophage phagolysosomes (NLRP3) and raises TB risk.'
},
{
 id:'rs171', s:'Respiratory', d:'Physiology',
 q:'A respiratory physiology class studies airflow resistance along the airway tree. In a healthy volunteer, resistance is measured with body plethysmography during quiet breathing and then during forced breathing. The instructor explains that resistance of a single tube, by Poiseuille law, is inversely proportional to the radius to the fourth power, so the narrowest single airways would be expected to have the highest resistance. However, the measured contribution of each airway generation tells a different story. Students also examine a patient with asthma in whom resistance rises sharply when the medium-sized bronchi constrict. The volunteer has no lung disease and does not smoke. Measurements are repeated three times and averaged, and the resistance of each airway generation is calculated from a model of the airway tree. Data from the volunteer are shown.',
 ex:[{t:'bar',title:'Share of total airway resistance by airway generation',cats:['Nose and mouth','Trachea','Medium bronchi (gen 2-7)','Small bronchi','Bronchioles under 2 mm'],series:[{name:'Percent of airway resistance below larynx',vals:[0,15,60,15,10]}],y:{label:'% of resistance',max:70}}],
 labs:[['Total airway resistance','1.5 cm H2O/L/s (normal 0.5-2.0)'],['Airway generations','About 23'],['Cross-sectional area at generation 15','Many times trachea'],['Flow in terminal bronchioles','Slow, largely diffusion'],['Airflow in trachea','Turbulent'],['Airflow in small airways','Laminar'],['Lung volume during test','Functional residual capacity'],['Effect of lung volume','Resistance falls as volume rises'],['Asthma patient resistance','5.8 cm H2O/L/s'],['Bronchodilator response, asthma','Resistance falls 45%']],
 ask:'Why do the medium-sized bronchi contribute the most to total airway resistance?',
 c:[
  ['Resistance is highest at low lung volume because of high radial traction', 'Radial traction is lowest at low volume, which raises resistance.'],
  ['Although each small airway is narrow, the small airways are arranged in parallel in huge numbers, so their total cross-sectional area is very large, while medium bronchi are fewer and have turbulent flow', 'Correct. Resistance in parallel adds as reciprocals, so the enormous number of small airways gives a very large total cross-sectional area and low combined resistance. Medium-sized bronchi (about generations 2 to 7) are few, carry fast and often turbulent flow, and account for most resistance. Small airway disease can therefore advance silently (the quiet zone). Resistance falls with higher lung volume because radial traction holds airways open, and bronchoconstriction of medium bronchi in asthma raises resistance sharply.'],
  ['Small airways are arranged in series, so their resistances cancel', 'Branches at each generation are in parallel, not series.'],
  ['Medium bronchi lack cartilage and collapse easily', 'Bronchi contain cartilage; bronchioles do not.'],
  ['The trachea has the smallest radius of all airways', 'The trachea is the largest single airway.'],
  ['Poiseuille law does not apply to any airway', 'Poiseuille law applies to each tube, but parallel arrangement changes the total.'],
  ['Airflow in the bronchioles is turbulent, lowering resistance', 'Flow in small airways is laminar and slow.']
 ], a:1,
 k:'Medium-sized bronchi give most airway resistance; small airways, though narrow, are in parallel with a huge total cross-section (the quiet zone); resistance falls as lung volume rises.'
},
{
 id:'rs172', s:'Respiratory', d:'Pathology',
 q:'A boy is born at 38 weeks of gestation by scheduled repeat cesarean section without labor. His mother has well-controlled asthma and no diabetes. Apgar scores are 8 and 9. Within 1 hour he develops a respiratory rate of 88/min with mild grunting and nasal flaring. Temperature is 36.9 C, pulse 150/min, and oxygen saturation 93% on room air, rising to 98% with 30% oxygen by nasal cannula. He feeds poorly because of fast breathing. Chest radiograph shows mildly increased lung volumes, prominent perihilar streaks, and fluid in the fissures, without a granular pattern. He is monitored with supportive care, and by 36 hours his breathing has returned to normal without antibiotics or surfactant. Laboratory studies are shown.',
 labs:[['Arterial pH','7.33 (7.35-7.45)'],['PaCO2','48 mm Hg (35-45)'],['PaO2','68 mm Hg on 30% oxygen'],['Glucose','58 mg/dL (40-90)'],['Leukocyte count','14,000/mm3 (9,000-30,000)'],['CRP','Less than 5 mg/L'],['Blood culture','No growth at 48 h'],['Hematocrit','52% (45-65)'],['Chest radiograph','Perihilar streaking, fluid in fissures'],['Gestational age','38 weeks']],
 ask:'Which mechanism best explains this condition?',
 c:[
  ['Group B streptococcal pneumonia', 'Cultures and CRP are negative, and recovery occurred without antibiotics.'],
  ['Surfactant deficiency from lung immaturity', 'Respiratory distress syndrome shows a ground-glass pattern with low volumes in preterm infants.'],
  ['Delayed clearance of fetal lung fluid, because the catecholamine and steroid surge of labor normally activates epithelial sodium channels that move fluid out of the alveoli', 'Correct. Transient tachypnea of the newborn results from retained fetal lung fluid. Before birth, the lung epithelium secretes chloride-rich fluid. During labor, catecholamines and glucocorticoids switch alveolar cells to absorb sodium through ENaC, drawing fluid into the interstitium and lymphatics. Without labor (elective cesarean), more fluid remains, causing tachypnea, perihilar streaking, and fissure fluid that resolve within 24 to 72 hours with supportive care.'],
  ['Pneumothorax from vigorous resuscitation', 'No resuscitation was needed, and the radiograph shows no free air.'],
  ['Persistent pulmonary hypertension of the newborn', 'PPHN causes severe hypoxemia with pre- and postductal differences.'],
  ['Congenital diaphragmatic hernia', 'Bowel would be seen in the chest.'],
  ['Aspiration of meconium-stained fluid', 'There was no meconium, and meconium aspiration shows patchy infiltrates with hyperinflation.']
 ], a:2,
 k:'Transient tachypnea of the newborn is retained fetal lung fluid (no labor-induced ENaC activation), common after cesarean without labor; perihilar streaks and fissure fluid resolve in 1-3 days.'
},
{
 id:'rs173', s:'Respiratory', d:'Pharmacology',
 q:'A pharmacology laboratory compares two nasal decongestants, pseudoephedrine and phenylephrine, using isolated rat tail arteries that are rich in sympathetic nerve endings. Each drug causes concentration-dependent contraction of the artery rings. The experiment is repeated in arteries from rats pretreated for 24 hours with reserpine, which blocks vesicular monoamine transporters so that sympathetic nerve terminals lose their stored norepinephrine. In a third set, the arteries are pretreated with cocaine before the drug is added. Contraction is expressed as a percentage of the maximum response to potassium chloride. The tissues are kept in oxygenated physiologic solution at 37 C. Each drug is tested at concentrations from 10 nanomolar to 100 micromolar, added in increasing steps. In all three sets, the alpha-1 receptor antagonist prazosin abolishes the contractions, while a beta receptor antagonist has no effect. Tissue norepinephrine content is measured at the end of the experiment and is very low in the reserpine-treated arteries. The results are shown.',
 ex:[{t:'table',title:'Arterial contraction (% of maximal KCl response)',head:['Condition','Pseudoephedrine','Phenylephrine'],rows:[['Control arteries','62%','80%'],['After reserpine pretreatment','18%','86%'],['After cocaine pretreatment','24%','92%'],['With prazosin (alpha-1 blocker)','4%','6%']]}],
 labs:[['Tissue norepinephrine after reserpine','Less than 5% of control'],['Tyramine response after reserpine','Abolished'],['Norepinephrine response after reserpine','Increased'],['Temperature of bath','37 C'],['Repeated doses of pseudoephedrine','Response declines'],['Repeated doses of phenylephrine','Response maintained'],['Prazosin effect','Blocks both'],['Beta blocker effect','No change'],['Tissue','Rat tail artery'],['Replicates','6 per condition']],
 ask:'Which statement best explains the effect of reserpine and cocaine on pseudoephedrine?',
 c:[
  ['Pseudoephedrine is a direct alpha-1 agonist that reserpine blocks at the receptor', 'Reserpine acts on vesicle storage, not on receptors.'],
  ['Phenylephrine depends on stored norepinephrine', 'Phenylephrine response was preserved after reserpine.'],
  ['Pseudoephedrine blocks alpha-2 receptors on nerve terminals', 'Alpha-2 antagonism would not be abolished by reserpine in this way.'],
  ['Pseudoephedrine acts mainly indirectly by entering nerve terminals through the norepinephrine transporter and releasing stored norepinephrine, so depleting stores or blocking uptake reduces its effect', 'Correct. Pseudoephedrine (like ephedrine, amphetamine, and tyramine) is a mixed or indirect sympathomimetic: it is carried into the terminal by NET and displaces norepinephrine from vesicles. Reserpine empties the stores, and cocaine blocks NET entry, so both blunt the response, and repeated doses cause tachyphylaxis as stores run down. Phenylephrine is a direct alpha-1 agonist, so its effect persists (and is even enhanced by denervation-like supersensitivity or blocked reuptake). Both effects end with prazosin because released norepinephrine acts on alpha-1 receptors.'],
  ['Cocaine increases the effect of all sympathomimetics', 'Cocaine enhances direct agonists and norepinephrine but blocks indirect agents that need NET to enter.'],
  ['Pseudoephedrine acts on beta-2 receptors to relax the vessel', 'Beta blockade did not change the response, and the drug contracted the artery.'],
  ['Pseudoephedrine inhibits monoamine oxidase', 'MAO inhibition is not its main mechanism.']
 ], a:3,
 k:'Pseudoephedrine is a mixed/indirect sympathomimetic (enters via NET, releases norepinephrine): blunted by reserpine or cocaine and shows tachyphylaxis; phenylephrine is a direct alpha-1 agonist.'
},
{
 id:'rn160', s:'Renal', d:'Pathology',
 q:'A 34-year-old Black man comes to the clinic because of swelling of his legs and face for 1 month. He has HIV infection diagnosed 6 years ago and stopped antiretroviral therapy 2 years ago. Temperature is 36.9 C, pulse 86/min, and blood pressure 138/86 mm Hg. He has periorbital edema and 3+ pitting edema of both legs. Renal ultrasound shows large, echogenic kidneys. Kidney biopsy shows glomeruli with collapse of capillary loops and overlying hypertrophied, hyperplastic podocytes, and microcystic dilation of tubules. Immunofluorescence shows no immune complex deposits. Electron microscopy shows diffuse effacement of podocyte foot processes and tubuloreticular inclusions in endothelial cells. Genetic testing identifies two risk variants in a gene that is common in people of West African ancestry. Laboratory studies are shown.',
 labs:[['Urine protein','9.6 g/24 h'],['Albumin','1.9 g/dL (3.5-5.5)'],['Creatinine','2.8 mg/dL (0.7-1.3)'],['Total cholesterol','340 mg/dL'],['CD4+ T-lymphocyte count','140/mm3 (500-1,500)'],['HIV viral load','160,000 copies/mL'],['Urinalysis','Protein 4+, oval fat bodies'],['C3 and C4','Normal'],['Hepatitis B and C','Negative'],['Gene','APOL1, two risk alleles']],
 ask:'Which statement best describes this kidney disease?',
 c:[
  ['It is the collapsing variant of focal segmental glomerulosclerosis, driven by podocyte injury from HIV infection in a person with two APOL1 risk alleles', 'Correct. FSGS is a podocytopathy with segmental sclerosis in some glomeruli and foot process effacement. Causes include primary (circulating factor), genetic (NPHS1, NPHS2), adaptive (obesity, reduced nephron mass), and secondary forms (HIV, heroin, sickle cell, pamidronate). HIV-associated nephropathy is a collapsing FSGS with microcystic tubules and rapid progression; two APOL1 variants (protective against trypanosomes, common with West African ancestry) greatly increase risk. Antiretroviral therapy and RAAS blockade are mainstays.'],
  ['It is minimal change disease, which progresses slowly and responds well to steroids', 'Minimal change has normal glomeruli on light microscopy and rarely causes kidney failure.'],
  ['It is postinfectious glomerulonephritis with subepithelial humps', 'There are no immune deposits or nephritic features.'],
  ['It is IgA nephropathy with mesangial deposits', 'Immunofluorescence is negative.'],
  ['It is membranous nephropathy from antibodies to phospholipase A2 receptor', 'Membranous nephropathy shows subepithelial deposits on EM and granular IgG.'],
  ['It is diabetic nephropathy with Kimmelstiel-Wilson nodules', 'He has no diabetes and no nodular sclerosis.'],
  ['It is amyloidosis with Congo red-positive deposits', 'The biopsy shows collapsing glomeruli, not amyloid.']
 ], a:0,
 k:'Collapsing FSGS (HIV-associated nephropathy) is a podocytopathy with collapsed capillaries and microcystic tubules, strongly linked to two APOL1 risk alleles (West African ancestry).'
},
{
 id:'rn161', s:'Renal', d:'Pharmacology',
 q:'An 81-year-old woman is brought to the clinic by her son because she has become forgetful and confused over the past 6 weeks. Two months ago she was started on oxybutynin for urinary urgency and leaking before reaching the toilet several times a day. Since then her urgency has improved, but she has had dry mouth, constipation, and blurred vision, and last week she got lost driving to her church. She lives alone and was managing her own finances until recently. She has hypertension treated with amlodipine and mild memory complaints that her doctor had been watching. Temperature is 36.7 C, pulse 92/min, and blood pressure 138/78 mm Hg. She is oriented to person and place but not to date. Her mouth is dry and her pupils are 5 mm. A screening cognitive test score has fallen by 4 points since her last visit 6 months ago. Urinalysis is normal and a post-void residual volume is small. The physician stops the drug and wants to treat her overactive bladder with a medication that relaxes the detrusor without blocking muscarinic receptors. She has had no falls, fever, or urinary tract infections recently. Laboratory studies are shown.',
 labs:[['Sodium','138 mEq/L (136-145)'],['Glucose','98 mg/dL (70-99)'],['Creatinine','1.0 mg/dL (0.6-1.2)'],['TSH','2.2 microU/mL (0.5-4.5)'],['Vitamin B12','520 pg/mL (200-900)'],['Urinalysis','Normal'],['Post-void residual','40 mL'],['Cognitive screening score','22/30 (26/30 six months ago)'],['Calcium','9.4 mg/dL (8.4-10.2)'],['Head CT','Mild age-related atrophy']],
 ask:'Which drug best meets this goal, and how does it work?',
 c:[
  ['Neostigmine, an acetylcholinesterase inhibitor', 'Neostigmine increases bladder contraction.'],
  ['Tamsulosin, an alpha-1A blocker', 'Tamsulosin relaxes prostatic and bladder neck smooth muscle in men with BPH.'],
  ['Bethanechol, a muscarinic agonist', 'Bethanechol increases detrusor contraction and is used for urinary retention.'],
  ['Tolterodine, a selective M3 antagonist that does not cause cognitive effects', 'Tolterodine is still an antimuscarinic with similar risks in older adults.'],
  ['Finasteride, a 5-alpha reductase inhibitor', 'Finasteride shrinks the prostate and has no role in a woman with urge incontinence.'],
  ['Desmopressin, which stops all urine production', 'Desmopressin reduces nighttime urine but risks hyponatremia in older adults and does not relax the detrusor.'],
  ['Mirabegron, a beta-3 adrenergic agonist that relaxes the detrusor during bladder filling', 'Correct. Overactive bladder (urge incontinence) results from involuntary detrusor contractions driven by parasympathetic M3 receptors. Antimuscarinics (oxybutynin, tolterodine, solifenacin) reduce urgency but cause dry mouth, constipation, and, especially with tertiary amines such as oxybutynin that cross the blood-brain barrier, confusion and cognitive decline in older adults. Mirabegron and vibegron stimulate beta-3 receptors, which relax the detrusor through cAMP, and avoid anticholinergic burden; mirabegron can raise blood pressure.']
 ], a:6,
 k:'Antimuscarinics for overactive bladder (especially oxybutynin) can cause confusion in older adults; mirabegron (beta-3 agonist) relaxes the detrusor without anticholinergic effects.'
},
{
 id:'rn162', s:'Renal', d:'Microbiology',
 q:'A 16-year-old boy who moved from rural Malawi 6 months ago is evaluated for intermittent blood in his urine, especially at the end of urination, and burning when he urinates. He also has mild lower abdominal discomfort. As a child he swam and fished in Lake Malawi and nearby streams nearly every day, and several of his friends had similar symptoms. He has had no fever, weight loss, or sexual contacts. Temperature is 36.8 C, pulse 76/min, and blood pressure 118/72 mm Hg. Examination is normal except for mild suprapubic tenderness. Two urine samples collected in the early morning showed blood but no parasites. The physician asks the laboratory to examine a urine sample collected between 10 AM and 2 PM after exercise, concentrated by centrifugation or filtration. This sample shows large oval eggs with a sharp terminal spine. Ultrasound shows irregular thickening of the bladder wall with some calcification. He is treated with a single-day course of an oral drug. He has not been treated for any parasitic infection. His younger brother, who still lives in Malawi, has similar symptoms. He attends school regularly and plays soccer. Laboratory studies are shown.',
 labs:[['Urinalysis','Red cells 50/hpf, no casts'],['Urine eggs, morning sample','None seen'],['Urine eggs, midday sample','Many, terminal spine'],['Eosinophils','12% (1-4)'],['Hemoglobin','12.1 g/dL (13.5-17.5)'],['Creatinine','0.9 mg/dL (0.7-1.3)'],['Urine culture','No growth'],['Stool ova','None'],['Bladder ultrasound','Wall thickening with calcification'],['HIV antibody','Negative']],
 ask:'Why was the midday urine sample needed to make the diagnosis, and how does the treatment work?',
 c:[
  ['Egg excretion by adult worms in the bladder venous plexus peaks around midday; praziquantel increases worm membrane permeability to calcium, causing paralysis and tegument damage', 'Correct. Schistosoma haematobium cercariae penetrate skin in fresh water, and adult pairs live in the vesical venous plexus, releasing eggs that pass through the bladder wall into urine. Egg output follows a daily rhythm with a peak between about 10 AM and 2 PM, and exercise increases it, so midday concentrated samples are most sensitive. Praziquantel opens worm calcium channels, causing spastic paralysis and exposing tegument antigens to immune attack. Chronic infection causes bladder fibrosis, calcification, obstructive uropathy, and squamous cell carcinoma.'],
  ['The treatment works by depolarizing the neuromuscular junction through nicotinic receptors', 'Pyrantel pamoate does this; it treats pinworm and hookworm.'],
  ['Midday urine is needed because the organism is killed by morning cortisol', 'Cortisol does not kill schistosomes.'],
  ['The treatment works by binding glutamate-gated chloride channels', 'Ivermectin acts on these channels; it is used for strongyloides and filariasis.'],
  ['Eggs are only produced at night, but they appear in urine at midday', 'Egg output peaks around midday, not overnight.'],
  ['The eggs are excreted in stool, and urine testing is unhelpful', 'S. haematobium eggs are found in urine; S. mansoni eggs are in stool.'],
  ['The treatment works by inhibiting microtubule assembly in the worm', 'Albendazole and mebendazole inhibit beta-tubulin; praziquantel acts on calcium channels.']
 ], a:0,
 k:'S. haematobium eggs (terminal spine) are best found in midday, post-exercise concentrated urine; praziquantel raises worm calcium permeability, causing paralysis.'
},
{
 id:'rn163', s:'Renal', d:'Anatomy',
 q:'A 52-year-old man is evaluated for blood in his urine and a sensation of incomplete emptying for 3 months. He also reports passing small amounts of mucus in his urine. He has never smoked and has no exposure to dyes or industrial chemicals. As a child he had recurrent drainage of clear fluid from his umbilicus that stopped on its own. Temperature is 36.8 C, pulse 78/min, and blood pressure 132/82 mm Hg. A firm mass is palpable in the lower midline below the umbilicus. CT shows a partly calcified midline mass extending from the dome of the bladder upward toward the umbilicus, lying between the transversalis fascia and the peritoneum. Cystoscopy shows a mass at the bladder dome covered by normal-appearing mucosa at its edges. Biopsy shows a mucin-producing gland-forming tumor with signet ring cells and no urothelial carcinoma in situ in the surrounding bladder. He has no history of urinary tract infections or kidney stones. He drinks alcohol rarely. His father had colon cancer at age 70, and colonoscopy done last year was normal. Urine cytology shows a few atypical glandular cells. Laboratory studies are shown.',
 labs:[['Urinalysis','Red cells 40/hpf, mucus present'],['Urine cytology','Atypical glandular cells'],['CEA','12 ng/mL (less than 3)'],['CA 19-9','68 U/mL (less than 37)'],['Hemoglobin','13.2 g/dL (13.5-17.5)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Colonoscopy','Normal'],['CT','Calcified midline mass from bladder dome toward umbilicus'],['Histology','Mucinous adenocarcinoma'],['Surrounding urothelium','No carcinoma in situ']],
 ask:'From which embryologic structure did this tumor most likely arise?',
 c:[
  ['The umbilical arteries, which become the medial umbilical ligaments', 'The medial umbilical ligaments are lateral to the median ligament and are arterial remnants.'],
  ['The mesonephric duct', 'The mesonephric duct forms the ureteric bud and male ducts, not the bladder dome tract.'],
  ['Normal transitional epithelium of the trigone', 'Urothelial carcinoma usually arises from urothelium elsewhere, with carcinoma in situ, and is not mucinous.'],
  ['The umbilical vein, which becomes the ligamentum teres', 'The ligamentum teres runs to the liver in the falciform ligament.'],
  ['The paramesonephric duct', 'Paramesonephric ducts form the uterus and tubes in females.'],
  ['A remnant of the urachus, the canal from the allantois that normally becomes the median umbilical ligament', 'Correct. The allantois arises from the yolk sac and joins the cloaca; its intra-abdominal part, the urachus, connects the bladder dome to the umbilicus and normally fibroses into the median umbilical ligament. Incomplete obliteration gives a patent urachus (urine at the umbilicus), urachal cyst, sinus, or diverticulum. Persistent urachal epithelium can undergo glandular metaplasia and give rise to urachal adenocarcinoma, a mucinous tumor at the bladder dome, often calcified, that spreads toward the umbilicus. Partial cystectomy with umbilectomy is the usual treatment.'],
  ['The vitelline duct, which normally becomes nothing', 'Vitelline duct remnants cause Meckel diverticulum or umbilical fecal drainage.']
 ], a:5,
 k:'Urachal remnants (allantois, between bladder dome and umbilicus) can give rise to mucinous adenocarcinoma at the bladder dome, often calcified; the urachus normally becomes the median umbilical ligament.'
},
{
 id:'rn164', s:'Renal', d:'Histology',
 q:'A 58-year-old woman with chronic obstructive pulmonary disease is admitted for respiratory failure and intubated. Her baseline arterial PCO2 is about 60 mm Hg with a high serum bicarbonate. On mechanical ventilation, her minute ventilation is set high, and within several hours her PCO2 falls to 40 mm Hg. She also received a loop diuretic for leg edema. Temperature is 37.2 C, pulse 96/min, and blood pressure 116/70 mm Hg. Over the next 2 days her arterial pH rises and she develops occasional premature ventricular beats. Her urine pH, which had been acidic, rises to 7.8, and the urine contains bicarbonate. The nephrology fellow explains to the students which cells in the collecting duct are responsible for the change in urine composition, and why giving intravenous saline and potassium chloride will help the kidney correct the alkalosis. Laboratory studies are shown.',
 labs:[['Arterial pH','7.56 (7.35-7.45)'],['PaCO2','40 mm Hg (35-45)'],['Bicarbonate','36 mEq/L (22-28)'],['Potassium','3.1 mEq/L (3.5-5.0)'],['Chloride','88 mEq/L (98-106)'],['Sodium','138 mEq/L (136-145)'],['Urine pH','7.8'],['Urine chloride','12 mEq/L'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['Magnesium','1.8 mg/dL (1.7-2.2)']],
 ask:'Which cells excrete bicarbonate into the urine, and what transporter do they use?',
 c:[
  ['Principal cells, using ENaC', 'Principal cells handle sodium and potassium, not bicarbonate.'],
  ['Distal convoluted tubule cells, using NCC', 'NCC reabsorbs sodium chloride.'],
  ['Beta-intercalated cells, using AE1 on the apical membrane', 'AE1 is basolateral in alpha cells; beta cells use pendrin apically.'],
  ['Alpha-intercalated cells, using apical H+-ATPase', 'These secrete acid, not bicarbonate.'],
  ['Proximal tubule cells, using NHE3', 'Proximal cells reabsorb most filtered bicarbonate.'],
  ['Thick ascending limb cells, using NKCC2', 'NKCC2 reabsorbs sodium, potassium, and chloride.'],
  ['Beta-intercalated cells, using the apical chloride-bicarbonate exchanger pendrin, which needs luminal chloride', 'Correct. In the cortical collecting duct, alpha-intercalated cells secrete H+ via apical H+-ATPase and H+/K+-ATPase (acid excretion, potassium reabsorption), with basolateral AE1. Beta-intercalated cells have the reverse polarity: apical pendrin secretes bicarbonate in exchange for chloride, and basolateral H+-ATPase. In metabolic alkalosis (posthypercapnic, diuretic), beta cells excrete the excess bicarbonate, but they need chloride delivery; chloride depletion keeps the alkalosis going, so saline and KCl correct it. Principal cells reabsorb sodium via ENaC and secrete potassium via ROMK.']
 ], a:6,
 k:'Beta-intercalated cells excrete bicarbonate via apical pendrin (Cl-/HCO3- exchange), which needs luminal chloride, so chloride depletion sustains metabolic alkalosis; alpha cells secrete H+.'
},
{
 id:'rn165', s:'Renal', d:'Physiology',
 q:'A 66-year-old man is evaluated for muscle cramps, palpitations, and tingling around his mouth for 2 weeks. He has taken omeprazole daily for 6 years for reflux and was recently started on hydrochlorothiazide. Two weeks ago his potassium was found to be low and he was given oral potassium chloride, but repeat levels have stayed low despite adherence. Temperature is 36.8 C, pulse 98/min, and blood pressure 136/80 mm Hg. Tapping in front of the ear causes twitching of the corner of the mouth. Inflating a blood pressure cuff above systolic pressure for 3 minutes causes flexion of the wrist. ECG shows a prolonged QT interval and occasional premature ventricular beats. Fractional excretion of magnesium is low, indicating the kidney is conserving magnesium appropriately. Laboratory studies are shown.',
 labs:[['Magnesium','0.7 mg/dL (1.7-2.2)'],['Potassium','2.9 mEq/L (3.5-5.0)'],['Calcium','6.9 mg/dL (8.4-10.2)'],['Albumin','4.1 g/dL (3.5-5.5)'],['PTH','14 pg/mL (10-65), inappropriately low'],['Phosphate','3.8 mg/dL (2.5-4.5)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Fractional excretion of magnesium','1% (low)'],['Urine potassium','48 mEq/L'],['QTc','510 ms']],
 ask:'Why has his hypokalemia not corrected with potassium supplements?',
 c:[
  ['The kidney is wasting magnesium because of a tubular defect', 'Low fractional excretion shows renal conservation, pointing to gut loss.'],
  ['Magnesium deficiency increases PTH secretion, causing potassium loss', 'Severe hypomagnesemia lowers PTH secretion and action.'],
  ['The PPI blocks potassium absorption in the stomach', 'PPIs block H+/K+-ATPase in parietal cells but do not cause meaningful potassium malabsorption.'],
  ['Potassium is shifted into cells by low magnesium', 'The problem is ongoing renal potassium secretion, shown by high urine potassium.'],
  ['Low intracellular magnesium removes its normal block of ROMK channels in the collecting duct, so potassium keeps being secreted into the urine until magnesium is replaced', 'Correct. Long-term proton pump inhibitors can impair intestinal magnesium absorption through TRPM6/7 channels; the kidney responds by conserving magnesium (low fractional excretion). About 60% of filtered magnesium is reabsorbed paracellularly in the thick ascending limb, driven by the lumen-positive potential (claudin-16 and -19), with fine control in the DCT by TRPM6. Magnesium normally blocks potassium efflux through ROMK; deficiency causes renal potassium wasting resistant to replacement. Hypomagnesemia also lowers PTH release and causes PTH resistance, giving hypocalcemia. Replace magnesium first.'],
  ['Hypocalcemia causes renal potassium wasting', 'Hypocalcemia does not explain resistant potassium loss.'],
  ['The thiazide blocks magnesium reabsorption in the proximal tubule', 'Most magnesium is reabsorbed in the thick ascending limb; thiazides cause mild magnesium wasting in the DCT.']
 ], a:4,
 k:'Hypomagnesemia (e.g., from long-term PPIs) causes refractory hypokalemia (unblocked ROMK secretion) and hypocalcemia (low PTH release and action); replace magnesium first.'
},
{
 id:'rn166', s:'Renal', d:'Pathology',
 q:'A 49-year-old man is evaluated for leg swelling and foamy urine for 4 months. He has injected heroin for 20 years and has had many episodes of skin abscesses at injection sites, which he often drains himself; he now injects under the skin because his veins are scarred. He has also had a draining sinus over his left tibia from chronic osteomyelitis for 3 years. Temperature is 37.4 C, pulse 92/min, and blood pressure 122/76 mm Hg. There are many scars and several active abscesses on his arms and thighs, a draining sinus over the tibia, and 3+ pitting edema of both legs. The liver edge is palpable 3 cm below the costal margin. Renal ultrasound shows enlarged kidneys of normal echotexture, each about 14 cm long, despite a reduced GFR. Kidney biopsy shows amorphous, pale pink deposits in the mesangium and capillary walls that stain with Congo red and show apple-green birefringence; immunostaining of the deposits is positive for serum amyloid A and negative for kappa and lambda light chains. He has no history of diabetes, hypertension, or hepatitis C infection. Laboratory studies are shown.',
 labs:[['Urine protein','8.2 g/24 h'],['Albumin','1.8 g/dL (3.5-5.5)'],['Creatinine','2.2 mg/dL (0.7-1.3)'],['CRP','86 mg/L (less than 10)'],['Serum free light chain ratio','Normal'],['Serum immunofixation','No monoclonal protein'],['Urinalysis','Protein 4+, few red cells, no casts'],['Hepatitis C antibody','Positive, RNA negative'],['HIV antibody','Negative'],['Kidney length','14 cm each']],
 ask:'Which intervention would do the most to slow progression of his kidney disease?',
 c:[
  ['High-dose glucocorticoids for minimal change disease', 'The biopsy shows amyloid, not minimal change disease.'],
  ['Antiviral therapy for hepatitis C', 'HCV RNA is negative, so there is no active infection.'],
  ['Plasmapheresis to remove circulating antibodies', 'Amyloid deposits are not antibody-mediated.'],
  ['Controlling the chronic infections, because AA amyloid forms from serum amyloid A, an acute phase protein made by the liver in response to IL-6 during ongoing inflammation', 'Correct. Secondary (AA) amyloidosis complicates chronic inflammation: skin-popping abscesses, chronic osteomyelitis, bronchiectasis, rheumatoid arthritis, inflammatory bowel disease, and familial Mediterranean fever. IL-1, IL-6, and TNF drive hepatic synthesis of SAA, which is cleaved and deposited as fibrils, especially in the kidney (nephrotic syndrome), liver, and spleen. Kidneys are often normal or large despite falling GFR. Treating the source of inflammation lowers SAA and can stabilize or improve kidney function; anti-IL-6 or IL-1 drugs are options in inflammatory diseases.'],
  ['Hemodialysis to remove amyloid precursor', 'Dialysis can cause beta-2 microglobulin amyloid and does not treat AA amyloid.'],
  ['Chemotherapy directed at a plasma cell clone', 'This treats AL amyloid; there is no monoclonal protein and staining is for SAA.'],
  ['Tafamidis to stabilize transthyretin', 'Tafamidis treats ATTR amyloid cardiomyopathy.']
 ], a:3,
 k:'AA amyloid (serum amyloid A, from IL-6-driven hepatic synthesis in chronic inflammation such as skin-popping abscesses) causes nephrotic syndrome with large kidneys; treat the inflammatory source.'
},
{
 id:'gi199', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 27-year-old man with Crohn disease of the ileum and colon comes to the clinic because his diarrhea and abdominal pain have returned over 2 months. He also has a draining fistula near the anus that had healed. He began infliximab infusions every 8 weeks 18 months ago and had a complete response for a year. He received the drug alone, without other immunosuppressants, and missed two infusions 6 months ago when he changed jobs. After the last two infusions he had flushing, chest tightness, and itching during the infusion that resolved when the rate was slowed. Temperature is 37.3 C, pulse 88/min, and blood pressure 118/72 mm Hg. There is right lower quadrant tenderness and a perianal fistula opening with purulent drainage. Colonoscopy shows active ulcers in the terminal ileum and colon. Therapeutic drug monitoring is performed just before his next scheduled dose. He smokes a pack of cigarettes daily and has been advised to quit. He has no fever, weight loss, or joint pain. His stool tests for Clostridioides difficile and other infections are negative. Laboratory studies are shown.',
 labs:[['Infliximab trough level','Undetectable (target above 5 microg/mL)'],['Anti-infliximab antibodies','High titer'],['CRP','42 mg/L (less than 10)'],['Fecal calprotectin','820 microg/g (less than 50)'],['Hemoglobin','11.4 g/dL (13.5-17.5)'],['Albumin','3.2 g/dL (3.5-5.5)'],['Stool C. difficile','Negative'],['Interferon-gamma release assay','Negative (6 months ago)'],['Hepatitis B surface antigen','Negative'],['MRI pelvis','Perianal fistula without abscess']],
 ask:'Which best explains his loss of response, and how could it have been made less likely?',
 c:[
  ['TNF-alpha levels rose above what the drug can bind, requiring a higher dose of the same drug', 'With high anti-drug antibodies and undetectable levels, dose escalation usually fails.'],
  ['The fistula caused malabsorption of the drug', 'IV dosing bypasses absorption.'],
  ['He formed antibodies against the chimeric antibody, which clear the drug; giving an immunomodulator such as azathioprine with infliximab and avoiding gaps in dosing lowers this risk', 'Correct. Infliximab is a chimeric (mouse-human) monoclonal antibody against TNF-alpha, used for Crohn disease, including fistulizing disease. Its foreign parts make it immunogenic, especially with episodic dosing or treatment gaps. Anti-drug antibodies speed clearance (undetectable trough) and cause infusion reactions. Combination therapy with azathioprine or methotrexate reduces antibody formation and improves response. With high antibody titers, switching to another anti-TNF drug (adalimumab) or another class (vedolizumab, ustekinumab) is appropriate.'],
  ['He developed resistance from mutations in the TNF gene', 'Loss of response here is immune-mediated clearance of the drug.'],
  ['He developed a lupus-like reaction that inactivated the drug', 'Drug-induced lupus causes arthralgias and rash, not loss of drug levels.'],
  ['He developed latent tuberculosis that blocked the drug', 'TB is a risk of therapy but does not cause loss of response.'],
  ['The drug was degraded by intestinal proteases', 'Infliximab is given intravenously.']
 ], a:2,
 k:'Infliximab (chimeric anti-TNF) can provoke anti-drug antibodies (undetectable trough, infusion reactions, loss of response), more likely with gaps or monotherapy; combining with azathioprine reduces immunogenicity.'
},
{
 id:'gi200', s:'Gastrointestinal', d:'Microbiology',
 q:'A 31-year-old woman comes to the clinic because of bloating, cramps, and loose stools whenever she drinks milk or eats ice cream, which began 6 weeks ago. Before this, she drank milk daily without problems. Two months ago, after a week-long backpacking trip in the Rocky Mountains where she drank water from streams, she had 3 weeks of foul-smelling, greasy diarrhea, belching, and bloating. A stool antigen test was positive, and she took a course of an antiparasitic drug with resolution of the greasy diarrhea. She has no weight loss now and no blood in her stool. Temperature is 36.7 C, pulse 72/min, and blood pressure 112/70 mm Hg. Examination shows mild abdominal distension with active bowel sounds. A hydrogen breath test after a lactose drink shows a large rise in breath hydrogen, and stool from the episode shows a low pH. Repeat stool antigen testing is negative. Her symptoms improve when she avoids dairy, and she tolerates hard cheese and yogurt better than milk. She has no family history of celiac disease or inflammatory bowel disease, and she is of Northern European descent. Her parents and siblings drink milk without symptoms. Laboratory studies are shown.',
 labs:[['Stool Giardia antigen, initial','Positive'],['Stool Giardia antigen, now','Negative'],['Breath hydrogen rise after lactose','62 ppm (positive above 20)'],['Stool pH after lactose','5.2 (more than 6)'],['Stool osmotic gap','140 mOsm/kg (high)'],['Tissue transglutaminase IgA','Negative'],['Total IgA','Normal'],['Hemoglobin','12.8 g/dL (12.0-16.0)'],['Albumin','4.1 g/dL (3.5-5.5)'],['Stool leukocytes','None']],
 ask:'Which statement best explains her current symptoms?',
 c:[
  ['Persistent Giardia infection requiring a second course of treatment', 'The antigen test is now negative and symptoms occur only with dairy.'],
  ['The parasite damaged the brush border of the small intestine, causing temporary loss of lactase, so undigested lactose causes an osmotic diarrhea and is fermented by colonic bacteria', 'Correct. Giardia trophozoites attach to the duodenal and jejunal epithelium with a ventral sucking disk and cause villus blunting and loss of brush border enzymes without invading. Lactase is the brush border enzyme most sensitive to injury, so secondary (acquired) lactose intolerance is common after giardiasis and other enteric infections and usually resolves within weeks to months. Undigested lactose draws water into the lumen (high osmotic gap) and is fermented by colonic bacteria into hydrogen and short-chain fatty acids (acidic stool, gas).'],
  ['Secretory diarrhea from a bacterial toxin', 'The osmotic gap is high, indicating osmotic diarrhea.'],
  ['Selective IgA deficiency causing chronic infection', 'Total IgA is normal.'],
  ['Primary adult-type lactase nonpersistence that began suddenly', 'Primary lactase nonpersistence develops gradually and would not appear abruptly after an infection.'],
  ['Invasive colitis with mucosal ulceration', 'There are no stool leukocytes or blood.'],
  ['Celiac disease triggered by the infection', 'Celiac serology is negative with normal IgA.']
 ], a:1,
 k:'Giardia (and other enteric infections) can damage the brush border and cause secondary lactase deficiency, with osmotic diarrhea, positive hydrogen breath test, and acidic stool that resolve over time.'
},
{
 id:'gi201', s:'Gastrointestinal', d:'Anatomy',
 q:'A 44-year-old man is brought to the operating room after a car crash because of hemorrhagic shock and a liver laceration seen on CT. Temperature is 35.9 C, pulse 138/min, and blood pressure 76/40 mm Hg despite transfusion. At laparotomy there is a deep laceration of the right liver lobe with brisk bleeding. The surgeon passes a finger through the epiploic foramen and compresses the free edge of the lesser omentum between finger and thumb, then applies a soft vascular clamp across it. Bleeding from the laceration slows greatly but does not stop, and dark blood continues to well up from deep within the laceration near the back of the liver. The attending tells the resident that the remaining bleeding comes from vessels not controlled by this maneuver. Laboratory studies are shown.',
 labs:[['Hemoglobin','6.2 g/dL (13.5-17.5)'],['Lactate','7.8 mmol/L (0.5-2.2)'],['Arterial pH','7.18 (7.35-7.45)'],['INR','1.9'],['Fibrinogen','110 mg/dL (200-400)'],['Platelet count','92,000/mm3 (150,000-400,000)'],['Units transfused','8 red cells, 6 plasma, 1 platelets'],['CT','Grade IV laceration, right lobe, near hepatic veins'],['Ionized calcium','0.9 mmol/L (1.1-1.3)'],['Core temperature','35.9 C']],
 ask:'Which structures are compressed by this maneuver, and which vessels are still bleeding?',
 c:[
  ['The ligamentum venosum; bleeding continues from the bile duct', 'The ligamentum venosum is the remnant of the ductus venosus.'],
  ['The hepatogastric ligament with the left gastric artery; bleeding continues from the portal vein', 'The Pringle maneuver clamps the hepatoduodenal ligament, which contains the portal vein.'],
  ['The inferior vena cava; bleeding continues from the portal vein', 'The IVC lies behind the epiploic foramen and is not in the clamped ligament.'],
  ['The falciform ligament with the umbilical vein; bleeding continues from the hepatic artery', 'The falciform ligament holds the ligamentum teres, not the portal triad.'],
  ['The hepatoduodenal ligament with the hepatic artery, portal vein, and common bile duct is clamped; bleeding continues from the hepatic veins or retrohepatic inferior vena cava', 'Correct. The Pringle maneuver clamps the hepatoduodenal ligament, the free edge of the lesser omentum that forms the anterior border of the epiploic foramen and contains the portal triad (proper hepatic artery, portal vein, common bile duct). It stops inflow to the liver. Persistent bleeding despite the Pringle maneuver suggests hepatic vein or retrohepatic caval injury, since these outflow vessels drain directly into the IVC. The liver functional segments (Couinaud) are defined by hepatic veins and portal pedicles, allowing segmental resection.'],
  ['The gastroduodenal artery; bleeding continues from the splenic vein', 'The GDA runs behind the duodenum and is not part of the portal triad.'],
  ['The coronary ligament; bleeding continues from the cystic artery', 'The coronary ligament attaches the liver to the diaphragm.']
 ], a:4,
 k:'The Pringle maneuver clamps the hepatoduodenal ligament (hepatic artery, portal vein, bile duct) at the epiploic foramen; continued bleeding means hepatic vein or retrohepatic IVC injury.'
},
{
 id:'gi202', s:'Gastrointestinal', d:'Histology',
 q:'A pathology resident is given four unlabeled small intestinal and gastric biopsy slides from a teaching set and asked to identify each by its histologic features. One specimen came from a 50-year-old man undergoing upper endoscopy for epigastric pain. It shows villi lined by columnar absorptive cells with scattered goblet cells and a brush border, and deep to the muscularis mucosae, in the submucosa, there are clusters of coiled tubular glands with pale, mucous-filled cells whose ducts open into the bases of the crypts. Some of these glands appear enlarged. The man has a history of peptic ulcer disease. The attending asks the resident to identify the segment and explain the function of the submucosal glands. Additional findings from the case are shown.',
 labs:[['Biopsy site by endoscopy report','Not labeled'],['Villi','Present, normal height'],['Goblet cells','Present'],['Submucosal glands','Present, mucous, hyperplastic'],['Paneth cells','Present at crypt bases'],['Peyer patches','Absent'],['Parietal cells','Absent'],['Helicobacter pylori stain, gastric biopsy','Positive'],['Gastrin, serum','Normal'],['Clinical history','Duodenal ulcer, 2 years ago']],
 ask:'Which segment is this biopsy from, and what do the submucosal glands secrete?',
 c:[
  ['Duodenum; Brunner glands secrete pepsinogen', 'Pepsinogen comes from gastric chief cells.'],
  ['Colon; crypts secrete chloride', 'The colon lacks villi.'],
  ['Ileum; Peyer patches secrete IgA', 'Peyer patches are lymphoid aggregates, absent here.'],
  ['Duodenum; Brunner glands secrete alkaline mucus that protects the mucosa from gastric acid', 'Correct. Brunner glands are found only in the submucosa of the duodenum (mainly proximal) and are the key feature distinguishing it. They secrete an alkaline, bicarbonate-rich mucus (and epidermal growth factor) that neutralizes acid entering from the stomach. They can become hyperplastic with peptic ulcer disease. The jejunum has tall villi and prominent plicae; the ileum has Peyer patches in the lamina propria and submucosa; the stomach lacks villi.'],
  ['Esophagus; submucosal glands secrete acid', 'Esophageal submucosal glands secrete mucus, and the esophagus is lined by squamous epithelium without villi.'],
  ['Stomach antrum; G cells secrete gastrin', 'The stomach lacks villi and Brunner glands.'],
  ['Jejunum; plicae circulares secrete digestive enzymes', 'The jejunum lacks submucosal glands.']
 ], a:3,
 k:'Brunner glands in the submucosa identify the duodenum; they secrete alkaline bicarbonate-rich mucus that neutralizes gastric acid and enlarge in peptic ulcer disease.'
},
{
 id:'gi203', s:'Gastrointestinal', d:'Physiology',
 q:'A 3-day-old boy is evaluated in the newborn nursery for yellow skin that began on the second day of life and has spread from his face to his chest. He was born at 38 weeks by vaginal delivery after an uncomplicated pregnancy, and his birth weight was 3.4 kg. He is exclusively breastfed and nurses 8 to 10 times a day. He is alert and active, with 5 wet diapers and 3 yellow seedy stools each day. Both parents are healthy, the mother is blood type O positive, and the infant is A positive. Temperature is 36.9 C, pulse 140/min, and respirations 42/min. He has jaundice to the level of the nipples, no hepatosplenomegaly, and a normal neurologic examination. The pediatrician tells the parents that this is a normal process and explains several reasons why newborns have higher bilirubin levels than older children. His mother had no infections during pregnancy, and her membranes ruptured 4 hours before delivery. There is no family history of anemia, liver disease, or jaundice in previous children. He has had no fever, poor feeding, or lethargy. His weight is 6% below birth weight. Cord blood direct antiglobulin test was negative. Laboratory studies are shown.',
 labs:[['Total bilirubin','11.2 mg/dL'],['Direct (conjugated) bilirubin','0.4 mg/dL'],['Hemoglobin','17.8 g/dL (14.0-24.0)'],['Reticulocyte count','3% (normal for age)'],['Direct antiglobulin test','Negative'],['Infant blood type','A positive'],['Weight change','Minus 5% from birth'],['G6PD screen','Normal'],['Phototherapy threshold for age','Not reached'],['Urine','Pale yellow']],
 ask:'Which factor contributes to this physiologic jaundice?',
 c:[
  ['Excess colonic bacteria converting bilirubin to urobilinogen', 'Newborns have few gut bacteria, which reduces conversion and increases reabsorption.'],
  ['Biliary atresia blocking bile flow', 'Biliary atresia causes conjugated hyperbilirubinemia with pale stools.'],
  ['Breast milk causing increased red cell destruction', 'Breast milk jaundice is linked to factors in milk that affect conjugation and enterohepatic circulation, not hemolysis.'],
  ['Absent hepatic uptake transporters as in Rotor syndrome', 'Rotor syndrome causes conjugated hyperbilirubinemia.'],
  ['Increased conjugation of bilirubin that the liver cannot excrete', 'The direct fraction is normal; the problem is limited conjugation.'],
  ['Low activity of UDP-glucuronosyltransferase in the newborn liver, together with a high red cell mass and short red cell life span, and increased enterohepatic recirculation of bilirubin', 'Correct. Physiologic jaundice appears after 24 hours, peaks on days 3 to 5, and is unconjugated. Newborns produce more bilirubin (higher hematocrit, fetal red cells with shorter life span), conjugate less (UGT1A1 activity is low and matures over weeks), and reabsorb more because the sterile gut lacks bacteria to convert bilirubin to urobilinogen and intestinal beta-glucuronidase deconjugates bilirubin. Jaundice in the first 24 hours, conjugated hyperbilirubinemia, or rapidly rising levels are pathologic. Phototherapy converts bilirubin to water-soluble isomers.'],
  ['ABO hemolytic disease', 'The DAT is negative and reticulocytes are normal.']
 ], a:5,
 k:'Physiologic neonatal jaundice (unconjugated, after 24 h): more bilirubin production, immature UGT1A1, and increased enterohepatic recirculation (sterile gut, beta-glucuronidase).'
},
{
 id:'gi204', s:'Gastrointestinal', d:'Pathology',
 q:'A 69-year-old woman is evaluated for 8 months of bloating, abdominal distension, and loose, foul-smelling stools, and a 6-kg weight loss. She had a partial gastrectomy with a gastrojejunostomy (Billroth II) 15 years ago for a bleeding ulcer and has systemic sclerosis with tight skin of the fingers. She takes a proton pump inhibitor daily. She has numbness and tingling in both feet and unsteady gait in the dark. Temperature is 36.8 C, pulse 86/min, and blood pressure 118/70 mm Hg. The abdomen is distended and tympanic. Vibration and position sense are reduced in the toes. A glucose breath test shows an early rise in breath hydrogen within 60 minutes. Jejunal aspirate culture grows more than 10 to the fifth colony-forming units per milliliter of mixed colonic-type bacteria. She eats a varied diet, does not drink alcohol, and has not traveled recently. She has had no blood in her stools. Her symptoms worsen after meals rich in carbohydrates. Her physician notes that she has several risk factors for a common condition that explains both her bowel symptoms and her neurologic findings. Laboratory studies are shown.',
 labs:[['Hemoglobin','10.4 g/dL (12.0-16.0)'],['Mean corpuscular volume','108 fL (80-100)'],['Vitamin B12','140 pg/mL (200-900)'],['Folate, serum','24 ng/mL (more than 4, high)'],['Methylmalonic acid','Elevated'],['Fecal fat','Increased'],['Albumin','3.2 g/dL (3.5-5.5)'],['Vitamin D, 25-hydroxy','12 ng/mL (30-100)'],['Glucose breath test','Early hydrogen rise'],['Intrinsic factor antibodies','Negative']],
 ask:'Which mechanism best explains the combination of low vitamin B12 and high folate in this patient?',
 c:[
  ['Folate supplementation blocking B12 absorption', 'Folate does not block B12 absorption.'],
  ['Diphyllobothrium latum infestation', 'This fish tapeworm takes up B12 but does not explain high folate and bacterial counts.'],
  ['Overgrowing bacteria consume vitamin B12 in the small intestine and synthesize folate', 'Correct. Small intestinal bacterial overgrowth develops with stasis (blind loops after Billroth II, strictures, diverticula), dysmotility (systemic sclerosis, diabetes), and low acid (PPIs, gastrectomy). Bacteria take up B12 before it can be absorbed in the ileum and produce folate, giving the classic pattern of low B12 with normal or high folate. They also deconjugate bile acids, causing fat malabsorption and fat-soluble vitamin deficiency. Diagnosis is by breath test or jejunal culture; rifaximin and treating the cause are used.'],
  ['Pancreatic insufficiency causing failure to free B12 from R-binder', 'This can contribute to B12 malabsorption but does not raise folate.'],
  ['Terminal ileal resection', 'She has no ileal resection.'],
  ['Dietary B12 deficiency from veganism', 'She has a clear structural and motility cause.'],
  ['Autoimmune destruction of parietal cells', 'Intrinsic factor antibodies are negative, and folate would not be high.']
 ], a:2,
 k:'SIBO (blind loops, dysmotility, low acid) causes low B12 with high folate (bacteria consume B12 and make folate) and fat malabsorption from bile acid deconjugation.'
},
{
 id:'gi205', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 28-year-old man with mild to moderate ulcerative colitis comes to the clinic because he and his wife have been trying to conceive for 14 months without success. He has taken sulfasalazine for 3 years with good control of his colitis, and he also has occasional headaches and nausea that he attributes to the drug. His wife has had a normal fertility evaluation. Temperature is 36.7 C, pulse 72/min, and blood pressure 120/74 mm Hg. Examination is normal, with normal testicular size. Semen analysis shows a low sperm count with reduced motility and abnormal forms. The gastroenterologist recommends switching to a related drug that delivers the same active compound to the colon without the sulfonamide part. Laboratory studies are shown.',
 labs:[['Sperm concentration','8 million/mL (more than 15)'],['Motility','22% (more than 40)'],['Normal morphology','2% (more than 4)'],['FSH','5.2 mIU/mL (1.5-12.4)'],['Testosterone','540 ng/dL (300-1,000)'],['Hemoglobin','13.0 g/dL (13.5-17.5)'],['Folate','3.2 ng/mL (more than 4)'],['Fecal calprotectin','62 microg/g (less than 50)'],['Creatinine','0.9 mg/dL (0.7-1.3)'],['Colonoscopy, last year','Mild proctosigmoiditis']],
 ask:'Which statement best explains how sulfasalazine works and the cause of his low sperm count?',
 c:[
  ['The drug inhibits dihydrofolate reductase in Sertoli cells', 'Sulfasalazine impairs folate absorption but does not inhibit DHFR like methotrexate.'],
  ['The drug is activated in the liver by CYP3A4', 'Activation depends on colonic bacterial azoreductase.'],
  ['The drug blocks TNF-alpha, which is needed for spermatogenesis', 'Sulfasalazine is not an anti-TNF drug.'],
  ['The colitis itself, not the drug, causes oligospermia', 'Oligospermia is a known reversible drug effect that improves after switching.'],
  ['5-ASA is absorbed in the stomach and causes oligospermia', 'Sulfasalazine passes intact to the colon; sulfapyridine, not 5-ASA, causes oligospermia.'],
  ['The drug lowers testosterone by blocking LH', 'His testosterone and FSH are normal.'],
  ['Colonic bacteria cleave the azo bond to release 5-aminosalicylic acid, which acts locally in the colon, and sulfapyridine, which is absorbed and causes reversible oligospermia and other side effects', 'Correct. Sulfasalazine is 5-ASA linked by an azo bond to sulfapyridine; the bond protects the drug through the small intestine until colonic bacterial azoreductases split it. 5-ASA (mesalamine) acts topically on colonic mucosa, inhibiting cyclooxygenase and lipoxygenase products, NF-kB, and free radicals. Sulfapyridine is absorbed and causes most side effects: reversible oligospermia, headache, nausea, rash, hemolysis in G6PD deficiency, agranulocytosis, and folate malabsorption. Mesalamine formulations avoid sulfapyridine.']
 ], a:6,
 k:'Sulfasalazine = 5-ASA + sulfapyridine (azo bond split by colonic bacteria); 5-ASA acts locally, while sulfapyridine causes reversible oligospermia, rash, folate malabsorption, and hemolysis in G6PD deficiency.'
},
{
 id:'gi206', s:'Gastrointestinal', d:'Microbiology',
 q:'A 36-year-old man comes to the emergency department because of 10 days of bloody diarrhea with mucus, crampy lower abdominal pain, and urgency. He returned from a 3-month volunteer project in rural India 4 weeks ago. He is passing 8 to 10 small stools a day. Temperature is 37.9 C, pulse 102/min, and blood pressure 114/72 mm Hg. There is diffuse lower abdominal tenderness without peritoneal signs. Colonoscopy shows scattered small ulcers with raised edges and normal mucosa between them in the cecum and ascending colon. Biopsy of an ulcer shows a narrow neck through the mucosa that widens into a broad base in the submucosa, with necrotic debris and few neutrophils at the edges. Organisms with a single nucleus containing a central dot, and engulfed red blood cells in their cytoplasm, are seen at the base. Laboratory studies are shown.',
 labs:[['Leukocyte count','12,800/mm3 (4,500-11,000)'],['Eosinophils','2% (1-4)'],['Hemoglobin','12.8 g/dL (13.5-17.5)'],['Stool antigen, E. histolytica','Positive'],['Stool culture','No Salmonella, Shigella, Campylobacter'],['Shiga toxin','Negative'],['C. difficile toxin','Negative'],['ALT','30 U/L (10-40)'],['Liver ultrasound','Normal'],['Serology, E. histolytica','Positive']],
 ask:'Which feature of this organism explains the characteristic shape of the colonic ulcers?',
 c:[
  ['The organism produces Shiga toxin that kills endothelial cells', 'Shiga toxin testing is negative, and Shigella causes shallow ulcers with many neutrophils.'],
  ['Trophozoites lyse epithelial cells on contact using pore-forming proteins and cysteine proteases, then spread laterally in the looser submucosa, producing flask-shaped ulcers', 'Correct. Entamoeba histolytica is acquired by ingesting cysts in contaminated food or water. Trophozoites attach to colonic epithelium by a Gal/GalNAc lectin, kill cells by contact (amoebapores, apoptosis), and digest matrix with cysteine proteases. They penetrate the mucosa and fan out in the submucosa, forming flask-shaped ulcers with undermined edges. Erythrophagocytic trophozoites are diagnostic. They can reach the liver via the portal vein (abscess). Treatment is metronidazole followed by a luminal agent (paromomycin) to clear cysts.'],
  ['The organism invades through M cells into Peyer patches', 'Salmonella and Yersinia use M cells in the ileum.'],
  ['The organism attaches with a ventral disk without invading', 'Giardia attaches with a ventral disk and does not cause ulcers.'],
  ['The organism forms pseudomembranes of fibrin and neutrophils', 'Pseudomembranes are typical of C. difficile.'],
  ['The organism forms granulomas around eggs', 'Schistosome eggs cause granulomas, not flask-shaped ulcers.'],
  ['The organism produces an enterotoxin that raises cAMP', 'Cholera-like toxins cause watery secretory diarrhea without ulcers.']
 ], a:1,
 k:'E. histolytica trophozoites kill cells on contact and spread in the submucosa, forming flask-shaped ulcers with erythrophagocytic trophozoites; treat with metronidazole then a luminal agent.'
},
{
 id:'gi207', s:'Gastrointestinal', d:'Anatomy',
 q:'A 42-year-old woman undergoes laparoscopic cholecystectomy for recurrent biliary colic from gallstones. She has no history of jaundice or pancreatitis. Preoperative ultrasound showed multiple gallstones without bile duct dilation. During the operation, the surgeon retracts the fundus of the gallbladder upward and the infundibulum laterally to open a triangular space. The surgeon dissects fat and tissue in this space until only two structures are seen entering the gallbladder, and the lower part of the gallbladder is separated from the liver bed. The surgeon then pauses and has the resident confirm this view before clipping and dividing anything, explaining that misidentifying a structure in this area is the main cause of serious bile duct injury. Preoperative laboratory studies are shown.',
 labs:[['Total bilirubin','0.6 mg/dL (0.1-1.0)'],['Alkaline phosphatase','82 U/L (40-120)'],['ALT','24 U/L (10-40)'],['Lipase','32 U/L (less than 60)'],['Leukocyte count','7,200/mm3 (4,500-11,000)'],['Hemoglobin','13.6 g/dL (12.0-16.0)'],['Ultrasound','Multiple gallstones, CBD 4 mm'],['INR','1.0'],['Platelet count','248,000/mm3 (150,000-400,000)'],['BMI','29 kg/m2']],
 ask:'Which structure normally runs within this triangle and is clipped during the operation, together with the cystic duct?',
 c:[
  ['The cystic artery, usually a branch of the right hepatic artery, which runs within the hepatocystic (Calot) triangle bounded by the cystic duct, common hepatic duct, and inferior edge of the liver', 'Correct. The hepatocystic triangle is bounded by the cystic duct, the common hepatic duct, and the inferior surface of the liver; it contains the cystic artery (often from the right hepatic artery) and the cystic lymph node. The critical view of safety, with only the cystic duct and cystic artery entering the gallbladder, is confirmed before clipping to avoid mistaking the common bile duct or right hepatic artery for cystic structures. Variants, such as a right hepatic artery looping into the triangle, are common.'],
  ['The right gastric artery', 'The right gastric artery runs along the lesser curvature.'],
  ['The left hepatic artery', 'The left hepatic artery supplies the left lobe and is not in the triangle.'],
  ['The common bile duct', 'The common bile duct lies below the triangle and must not be clipped.'],
  ['The proper hepatic artery', 'The proper hepatic artery lies in the hepatoduodenal ligament medial to the bile duct.'],
  ['The portal vein', 'The portal vein lies behind the bile duct in the hepatoduodenal ligament.'],
  ['The gastroduodenal artery', 'The GDA runs behind the first part of the duodenum.']
 ], a:0,
 k:'The hepatocystic (Calot) triangle (cystic duct, common hepatic duct, liver edge) contains the cystic artery, usually from the right hepatic artery; confirm the critical view of safety before clipping.'
},
{
 id:'gi208', s:'Gastrointestinal', d:'Histology',
 q:'A 9-month-old boy is brought to the emergency department because of episodes of severe crying with drawing up of his legs every 15 to 20 minutes for 6 hours, with vomiting. Between episodes he is quiet and pale. One week ago he had a cold with runny nose and fever, and the family pediatrician noted swollen lymph nodes in the neck. He has had one stool with dark red mucus in the past hour. He received a rotavirus vaccine series on schedule months ago. Temperature is 37.6 C, pulse 150/min, and blood pressure 88/52 mm Hg. A sausage-shaped mass is felt in the right upper abdomen, and the right lower quadrant feels empty. Ultrasound shows a target sign in the right upper quadrant. An air enema reduces the intussusception, showing the lead point at the ileocecal valve, and follow-up ultrasound shows enlarged lymphoid tissue in the distal ileal wall. He was born at term and has grown normally. He has no prior abdominal surgery or bleeding problems, and no family history of bowel disorders. He had not received any new foods recently. Blood cultures are drawn. His immunizations are otherwise up to date. Laboratory studies are shown.',
 labs:[['Leukocyte count','13,600/mm3 (6,000-17,500)'],['Hemoglobin','11.2 g/dL (10.5-13.5)'],['Sodium','134 mEq/L (136-145)'],['Bicarbonate','19 mEq/L (22-28)'],['Stool','Blood and mucus'],['Respiratory viral PCR (last week)','Adenovirus positive'],['Ultrasound','Target sign, ileocolic'],['Free air on radiograph','None'],['Lead point','Thickened terminal ileal lymphoid tissue'],['Meckel scan','Not performed']],
 ask:'Which structures most likely served as the lead point for the intussusception?',
 c:[
  ['Hirschsprung disease aganglionic segment', 'Hirschsprung causes functional obstruction, not intussusception.'],
  ['Gastric parietal cell hyperplasia', 'This is unrelated to the ileocecal region.'],
  ['Colonic adenomatous polyp', 'Polyps are rare lead points in infants.'],
  ['Peyer patches in the terminal ileum that enlarged after a viral infection', 'Correct. Peyer patches are organized lymphoid follicles in the lamina propria and submucosa of the ileum, covered by M cells that sample antigens. After viral infections (especially adenovirus), these lymphoid aggregates become hyperplastic and can serve as a lead point for ileocolic intussusception, the most common cause of bowel obstruction in children 6 to 36 months old. Pathologic lead points (Meckel diverticulum, polyps, lymphoma, IgA vasculitis hematoma) are more likely outside this age range. Air or contrast enema both diagnoses and treats.'],
  ['Hypertrophied pyloric muscle', 'Pyloric stenosis causes nonbilious vomiting at 2 to 8 weeks.'],
  ['A Meckel diverticulum', 'Meckel diverticulum is a pathologic lead point, more common in older children, and the lead point here was lymphoid tissue.'],
  ['Brunner glands in the duodenum', 'Brunner glands are in the duodenum and do not cause ileocolic intussusception.']
 ], a:3,
 k:'Hyperplastic Peyer patches in the terminal ileum after viral infection (e.g., adenovirus) are the usual lead point for ileocolic intussusception in infants 6-36 months.'
},
{
 id:'en173', s:'Endocrine', d:'Anatomy',
 q:'A 44-year-old woman undergoes total thyroidectomy for a large multinodular goiter compressing her trachea. During the operation, the surgeon ligates the superior and inferior thyroid arteries close to the gland on both sides. Some bleeding near the lower poles required additional ligation. She has no prior neck surgery or kidney disease. The next morning she reports tingling around her mouth and in her fingertips, and muscle cramps in her hands. Her voice is normal. Temperature is 37.0 C, pulse 88/min, and blood pressure 128/80 mm Hg. Tapping over the facial nerve in front of the ear causes twitching of the upper lip, and inflating a blood pressure cuff causes spasm of the hand. ECG shows a prolonged QT interval. Laboratory studies are shown.',
 labs:[['Calcium, total','6.8 mg/dL (8.4-10.2)'],['Ionized calcium','0.86 mmol/L (1.12-1.32)'],['Albumin','4.0 g/dL (3.5-5.5)'],['PTH','4 pg/mL (10-65)'],['Phosphate','5.6 mg/dL (2.5-4.5)'],['Magnesium','2.0 mg/dL (1.7-2.2)'],['Preoperative calcium','9.4 mg/dL'],['Preoperative PTH','42 pg/mL'],['QTc','486 ms'],['Laryngoscopy','Normal vocal cord movement']],
 ask:'Which artery most likely provided the main blood supply to the injured structures?',
 c:[
  ['The vertebral artery', 'The vertebral artery supplies the brainstem and cerebellum.'],
  ['The internal thoracic artery', 'This supplies the anterior chest wall.'],
  ['The lingual artery', 'The lingual artery supplies the tongue.'],
  ['The thyroid ima artery', 'The thyroid ima artery is an inconstant vessel from the brachiocephalic trunk or arch.'],
  ['The superior thyroid artery, a branch of the external carotid', 'The superior thyroid artery supplies the upper thyroid and only some upper parathyroids.'],
  ['The inferior thyroid artery, a branch of the thyrocervical trunk, which supplies most parathyroid glands', 'Correct. The parathyroid glands receive most of their blood supply from the inferior thyroid artery (from the thyrocervical trunk of the subclavian artery). Ligation of this artery close to the gland or removal or bruising of the glands during thyroidectomy causes transient or permanent hypoparathyroidism, with low PTH, hypocalcemia, high phosphate, perioral tingling, Chvostek and Trousseau signs, and prolonged QT. Surgeons ligate the inferior thyroid artery branches close to the thyroid capsule to preserve the parathyroid supply. The recurrent laryngeal nerve runs near the inferior thyroid artery, and the external branch of the superior laryngeal nerve near the superior thyroid artery.'],
  ['The superior laryngeal artery', 'This supplies the larynx, not the parathyroid glands.']
 ], a:5,
 k:'The parathyroids are supplied mainly by the inferior thyroid artery (thyrocervical trunk); devascularization during thyroidectomy causes hypoparathyroidism with hypocalcemia and high phosphate.'
},
{
 id:'en174', s:'Endocrine', d:'Histology',
 q:'A 35-year-old man is admitted after a severe head injury in a motorcycle crash with a fracture through the base of the skull. MRI shows transection of the pituitary stalk. On day 1 his urine output rises to 400 mL/h with dilute urine and his sodium rises. On days 5 to 9, despite the earlier problem, his urine becomes concentrated and his sodium falls while he receives the same fluids. After day 10, dilute high-volume urine returns and persists. A neuropathologist explains the three phases using a histology slide of a normal posterior pituitary, which shows unmyelinated axons, pituicytes (specialized glial cells), fenestrated capillaries, and scattered round eosinophilic swellings along the axons. He was previously healthy and took no medications. In the intensive care unit his blood pressure was stable after resuscitation, and his serum glucose was controlled with insulin. His cortisol and thyroid hormone levels were checked and were normal for critical illness. Desmopressin was given during the first phase, then held during the second phase. He had no prior history of pituitary or kidney disease. Laboratory studies across the phases are shown.',
 labs:[['Day 1 urine output','400 mL/h'],['Day 1 urine osmolality','110 mOsm/kg'],['Day 1 sodium','151 mEq/L (136-145)'],['Day 7 urine osmolality','620 mOsm/kg'],['Day 7 sodium','128 mEq/L'],['Day 14 urine osmolality','95 mOsm/kg'],['Day 14 sodium','149 mEq/L'],['Response to desmopressin, day 14','Urine osmolality rises to 600'],['Cortisol, morning','Low'],['Free T4','Low-normal']],
 ask:'What do the eosinophilic axonal swellings contain, and how do they explain the second (concentrated urine) phase?',
 c:[
  ['They are pituicyte nuclei producing ADH', 'Pituicytes are glia and do not make hormones.'],
  ['They are Rathke cysts containing colloid', 'Rathke cleft cysts are remnants of the anterior pituitary pouch.'],
  ['They are Lewy bodies containing alpha-synuclein', 'Lewy bodies occur in Parkinson disease neurons.'],
  ['They are acidophils storing growth hormone', 'Acidophils are in the anterior pituitary.'],
  ['They store CRH that triggers cortisol-mediated water retention', 'CRH is released into the portal system at the median eminence, not stored in the posterior lobe.'],
  ['They are Hassall corpuscles from thymic remnants', 'Hassall corpuscles are in the thymic medulla.'],
  ['They are Herring bodies storing ADH and oxytocin with neurophysins; as the cut axons degenerate, stored ADH is released unregulated, causing a temporary SIADH-like phase', 'Correct. ADH and oxytocin are made in the supraoptic and paraventricular nuclei, packaged with neurophysin carriers, and transported down axons to the posterior pituitary, where they are stored in axonal dilations called Herring bodies and released into fenestrated capillaries. After stalk transection, a triphasic response may occur: initial diabetes insipidus (no release), then uncontrolled release of stored hormone from degenerating terminals (hyponatremia), then permanent central DI once stores are gone. Central DI responds to desmopressin.']
 ], a:6,
 k:'Herring bodies are axonal dilations in the posterior pituitary storing ADH/oxytocin with neurophysin; stalk transection can cause triphasic DI, then SIADH (release of stores), then permanent DI.'
},
{
 id:'en175', s:'Endocrine', d:'Physiology',
 q:'A 26-year-old woman comes to the clinic because of rapidly increasing hair growth on her face, chest, and abdomen, acne, and a deepening voice over 5 months. Her menstrual periods stopped 3 months ago. She has gained 6 kg and has new purple streaks on her abdomen. She takes no medications or supplements. Temperature is 36.8 C, pulse 92/min, and blood pressure 152/94 mm Hg. She has coarse hair on the chin, upper lip, and chest, temporal balding, clitoral enlargement, facial rounding, and wide purple striae. Pelvic ultrasound shows normal ovaries. CT of the abdomen shows a 9-cm heterogeneous left adrenal mass with irregular borders and areas of necrosis. The right adrenal gland appears thin. She was previously healthy and had regular periods until a year ago. There is no family history of endocrine disease. She has no headaches or visual changes. She has proximal muscle weakness, easy bruising, and thin skin. Her physician notes that the combination of rapid virilization with features of cortisol excess points to a particular kind of tumor. Her family is worried because the changes have progressed quickly over a few months. Laboratory studies are shown.',
 labs:[['DHEA-S','1,450 microg/dL (35-430)'],['Testosterone, total','210 ng/dL (8-60)'],['17-hydroxyprogesterone','Mildly elevated'],['Cortisol, 24-h urine','520 microg/24 h (less than 50)'],['ACTH','Less than 5 pg/mL (10-60)'],['Cortisol after 1 mg dexamethasone','22 microg/dL (less than 1.8)'],['LH','Low'],['FSH','Low'],['Potassium','3.4 mEq/L (3.5-5.0)'],['hCG','Negative']],
 ask:'Which finding best indicates that the androgen excess comes from the adrenal gland rather than the ovary?',
 c:[
  ['The hypokalemia', 'Low potassium reflects cortisol excess acting on mineralocorticoid receptors.'],
  ['The markedly elevated DHEA-S, which is made almost entirely by the zona reticularis of the adrenal cortex', 'Correct. DHEA and its sulfate are produced in the zona reticularis under ACTH stimulation (17-alpha-hydroxylase and 17,20-lyase activity); DHEA-S comes almost only from the adrenal, so very high levels suggest an adrenal source, while the ovary produces mainly testosterone and androstenedione. DHEA is a weak androgen converted peripherally to testosterone. Rapid virilization with Cushing features, low ACTH, and a large irregular adrenal mass suggest adrenocortical carcinoma, which often secretes multiple steroids; the opposite adrenal atrophies from ACTH suppression.'],
  ['The negative hCG', 'This excludes pregnancy but not an ovarian source.'],
  ['The elevated testosterone', 'Testosterone can come from the ovary or adrenal, so it does not localize the source.'],
  ['The elevated urine cortisol', 'Cortisol excess shows a cortisol-secreting tumor but does not alone localize androgen origin.'],
  ['The low LH and FSH', 'Gonadotropins are suppressed by any source of excess sex steroids.'],
  ['The mildly elevated 17-hydroxyprogesterone', 'Mild elevation is nonspecific and occurs in many tumors.']
 ], a:1,
 k:'DHEA-S comes almost entirely from the adrenal zona reticularis, so very high DHEA-S localizes androgen excess to the adrenal (e.g., adrenocortical carcinoma), while ovarian tumors raise testosterone.'
},
{
 id:'en176', s:'Endocrine', d:'Pathology',
 q:'A 52-year-old man comes to the clinic 18 months after a successful kidney transplant. Before transplant he had 9 years of hemodialysis for kidney failure from polycystic kidney disease, during which he had high PTH levels treated with calcitriol, phosphate binders, and cinacalcet. Since transplant his graft has worked well. He now reports fatigue, constipation, and aching bones. Temperature is 36.7 C, pulse 76/min, and blood pressure 134/82 mm Hg. Examination shows a healed right lower quadrant incision and a nontender graft. A sestamibi scan shows increased uptake in all four parathyroid glands. Laboratory studies are shown.',
 labs:[['Calcium','11.6 mg/dL (8.4-10.2)'],['Phosphate','2.1 mg/dL (2.5-4.5)'],['PTH','420 pg/mL (10-65)'],['Creatinine','1.2 mg/dL (0.7-1.3)'],['25-hydroxyvitamin D','34 ng/mL (30-100)'],['1,25-dihydroxyvitamin D','Normal'],['Alkaline phosphatase','168 U/L (40-120)'],['Urine calcium','Low-normal'],['Albumin','4.2 g/dL (3.5-5.5)'],['Sestamibi scan','Uptake in all four glands']],
 ask:'Which process best explains his current hypercalcemia?',
 c:[
  ['Years of stimulation during kidney failure caused parathyroid hyperplasia that now secretes PTH autonomously even though the kidney now handles phosphate and vitamin D normally', 'Correct. In chronic kidney disease, phosphate retention, low calcitriol, and low calcium stimulate PTH (secondary hyperparathyroidism) with diffuse, then nodular, hyperplasia. The hyperplastic glands may lose calcium-sensing receptor and vitamin D receptor expression and become autonomous. After transplant, PTH stays high despite normal kidney function, producing hypercalcemia and hypophosphatemia: tertiary hyperparathyroidism. Treatment is subtotal parathyroidectomy (or cinacalcet).'],
  ['Primary hyperparathyroidism from a single adenoma', 'All four glands are enlarged after long-standing kidney failure.'],
  ['Vitamin D toxicity', 'Vitamin D levels are normal, and PTH would be suppressed.'],
  ['Secondary hyperparathyroidism from continued kidney failure', 'His graft works well, and calcium is high, not low.'],
  ['Immobilization hypercalcemia', 'Immobilization suppresses PTH.'],
  ['PTH-related peptide from a malignancy', 'PTHrP-mediated hypercalcemia suppresses PTH.'],
  ['Familial hypocalciuric hypercalcemia', 'FHH is lifelong with very low urine calcium and mild PTH changes.']
 ], a:0,
 k:'Tertiary hyperparathyroidism: after long secondary hyperparathyroidism (CKD), hyperplastic glands secrete PTH autonomously, causing hypercalcemia after kidney transplant; treat with parathyroidectomy or cinacalcet.'
},
{
 id:'en177', s:'Endocrine', d:'Pharmacology',
 q:'A 49-year-old woman with Cushing syndrome from an ectopic ACTH-secreting tumor that cannot be found on imaging is evaluated for worsening blood glucose. She has type 2 diabetes that developed after her Cushing syndrome began and now requires high insulin doses. She has hypertension, proximal muscle weakness, and easy bruising. She is not a candidate for bilateral adrenalectomy at this time because of poor wound healing and active infection. Temperature is 36.8 C, pulse 88/min, and blood pressure 158/96 mm Hg. She has facial rounding, a dorsal fat pad, wide purple striae, and thin skin. The endocrinologist starts a drug that blocks the glucocorticoid receptor. Within 6 weeks her glucose and blood pressure improve. The team warns her that a laboratory test commonly used to follow other Cushing treatments will not be useful with this drug and asks her to report certain symptoms. Her cortisol excess has been confirmed by high late-night salivary cortisol and lack of suppression with dexamethasone. Inferior petrosal sinus sampling showed no central to peripheral ACTH gradient. Laboratory studies are shown before and 6 weeks after starting the drug.',
 labs:[['Fasting glucose, before','248 mg/dL'],['Fasting glucose, 6 weeks','132 mg/dL'],['Serum cortisol, before','38 microg/dL'],['Serum cortisol, 6 weeks','52 microg/dL'],['ACTH, before and after','Elevated, unchanged'],['Potassium, 6 weeks','3.0 mEq/L (3.5-5.0)'],['Blood pressure, 6 weeks','146/90 mm Hg'],['Weight change','Minus 4 kg'],['Endometrial thickness, ultrasound','Increased'],['hCG','Negative']],
 ask:'Which statement best describes this drug and why serum cortisol is not used to monitor it?',
 c:[
  ['Osilodrostat blocks aldosterone synthase only', 'Osilodrostat inhibits 11-beta-hydroxylase and lowers cortisol.'],
  ['Pasireotide lowers ACTH from a pituitary tumor', 'Pasireotide is a somatostatin analog for pituitary Cushing disease and lowers cortisol.'],
  ['Metyrapone blocks 11-beta-hydroxylase and lowers cortisol', 'Metyrapone lowers cortisol and raises 11-deoxycortisol.'],
  ['Ketoconazole inhibits steroid synthesis and lowers cortisol', 'Ketoconazole lowers cortisol, so cortisol monitoring would work.'],
  ['Mifepristone blocks glucocorticoid (and progesterone) receptors, so cortisol levels stay high or rise while tissue effects fall; the high cortisol can activate mineralocorticoid receptors and cause hypokalemia', 'Correct. Mifepristone is a glucocorticoid receptor antagonist (and a progesterone receptor antagonist used in pregnancy termination). It improves hyperglycemia in Cushing syndrome without lowering cortisol; cortisol may rise further, so monitoring is clinical (glucose, weight, symptoms). Excess cortisol overwhelms 11-beta-HSD2 and activates mineralocorticoid receptors, causing hypokalemia and hypertension (treated with spironolactone). Antiprogestin effects cause endometrial thickening. Adrenal insufficiency symptoms with high cortisol can occur and are treated with dexamethasone.'],
  ['Mitotane destroys the adrenal cortex', 'Mitotane is adrenolytic and lowers cortisol over time.'],
  ['Mifepristone lowers cortisol by blocking ACTH release', 'ACTH is unchanged and cortisol rises.']
 ], a:4,
 k:'Mifepristone blocks glucocorticoid (and progesterone) receptors: in Cushing syndrome it improves glucose while cortisol stays high (monitor clinically); high cortisol can cause hypokalemia via mineralocorticoid receptors.'
},
{
 id:'en178', s:'Endocrine', d:'Genetics',
 q:'A 38-year-old man is evaluated for kidney stones and recurrent duodenal ulcers. He has had three ulcers despite proton pump inhibitor therapy and has chronic diarrhea. His mother had parathyroid surgery at 40, and his sister has a prolactin-secreting pituitary tumor. Temperature is 36.8 C, pulse 78/min, and blood pressure 128/80 mm Hg. Examination is unremarkable. Imaging shows several small tumors in the duodenal wall and pancreas. Four-gland parathyroid hyperplasia is found at surgery. Genetic testing identifies a germline heterozygous nonsense variant in a gene encoding a nuclear protein that interacts with histone methyltransferases and represses cell growth. DNA from his parathyroid and duodenal tumors is analyzed. Laboratory studies are shown.',
 labs:[['Calcium','11.4 mg/dL (8.4-10.2)'],['PTH','142 pg/mL (10-65)'],['Fasting gastrin','1,200 pg/mL (less than 100)'],['Gastric pH','1.2'],['Secretin stimulation','Paradoxical rise in gastrin'],['Prolactin','18 ng/mL (2-18)'],['IGF-1','Normal'],['Germline gene','MEN1 nonsense variant, heterozygous'],['Tumor DNA at MEN1 locus','Loss of the normal allele'],['Chromogranin A','Elevated']],
 ask:'Which statement best explains the finding in the tumor DNA?',
 c:[
  ['Each tumor arises from a new germline mutation in a different gene', 'One germline MEN1 variant predisposes all the tumors.'],
  ['The normal allele is lost because of imprinting of the paternal copy', 'Loss is somatic deletion or mutation, not imprinting.'],
  ['MEN1 is a tumor suppressor gene; the inherited first hit is in every cell, and tumors arise in endocrine cells that lose the remaining normal allele, as predicted by the two-hit model', 'Correct. MEN1 encodes menin, a nuclear scaffold protein that regulates transcription and suppresses endocrine cell growth. Familial MEN1 (autosomal dominant) follows Knudson two-hit model: a germline loss-of-function variant plus somatic loss of heterozygosity in the parathyroid, pituitary, and pancreatic or duodenal neuroendocrine cells (gastrinoma, insulinoma). Multiple tumors and earlier onset reflect the inherited hit. Relatives should be offered genetic testing. MEN2, in contrast, is caused by activating RET mutations (a proto-oncogene, one hit is enough).'],
  ['The tumors arise because of microsatellite instability from mismatch repair loss', 'That describes Lynch syndrome.'],
  ['MEN1 is a proto-oncogene, and tumors arise from a single activating mutation', 'This describes RET in MEN2, not MEN1.'],
  ['The tumors are caused by trinucleotide repeat expansion in MEN1', 'MEN1 is not a repeat-expansion disorder.'],
  ['The tumors carry a gain-of-function mutation that makes menin overactive', 'Menin is lost, not activated.']
 ], a:2,
 k:'MEN1 (menin) is a tumor suppressor: germline first hit plus somatic loss of the second allele causes parathyroid, pituitary, and pancreatic/duodenal neuroendocrine tumors; MEN2 is activating RET.'
},
{
 id:'en179', s:'Endocrine', d:'Biochemistry',
 q:'In a liver biochemistry experiment, isolated rat hepatocytes are incubated in a medium with a high glucose concentration. The investigators measure the activity of the liver isoform of pyruvate kinase and the rate of lactate and fatty acid production. When glucagon is added, pyruvate kinase activity falls within minutes, and phosphoenolpyruvate accumulates and is diverted toward glucose production. When insulin is added along with glucagon, pyruvate kinase activity is restored. The change in activity is reversed by treating cell extracts with a purified phosphatase. Adding fructose-1,6-bisphosphate to the extracts also increases enzyme activity. Each condition is run in triplicate. Separate extracts are tested with and without added alanine. The liver isoform responds differently from the muscle isoform, which is studied in parallel under the same conditions as a control. Radiolabeled phosphate is incorporated into the liver enzyme only after glucagon treatment. The results are shown.',
 ex:[{t:'table',title:'Hepatic pyruvate kinase activity (% of control)',head:['Condition','Activity','Phosphorylation state of enzyme'],rows:[['Control (glucose only)','100%','Low'],['Glucagon','35%','High'],['Glucagon + insulin','92%','Low'],['Glucagon, then phosphatase-treated extract','96%','Low'],['Glucagon + fructose-1,6-bisphosphate added','78%','High']]}],
 labs:[['Cyclic AMP with glucagon','Increased 8-fold'],['Cyclic AMP with glucagon + insulin','Near control'],['Protein kinase A activity with glucagon','Increased'],['Phosphoenolpyruvate with glucagon','Increased'],['Lactate output with glucagon','Decreased'],['Glucose output with glucagon','Increased'],['Alanine (allosteric inhibitor)','Further inhibits'],['ATP (allosteric inhibitor)','Further inhibits'],['Muscle pyruvate kinase response to glucagon','None'],['Temperature','37 C']],
 ask:'Which mechanism best explains how insulin restores hepatic pyruvate kinase activity?',
 c:[
  ['Insulin raises cAMP to activate pyruvate kinase', 'Insulin lowers cAMP.'],
  ['Insulin acts only by increasing transcription, which takes days', 'The effect seen here occurs within minutes through phosphorylation changes.'],
  ['Insulin blocks fructose-1,6-bisphosphate formation', 'Fructose-1,6-bisphosphate activates pyruvate kinase; insulin favors its formation.'],
  ['Insulin phosphorylates pyruvate kinase, activating it', 'Phosphorylation inactivates the liver enzyme; insulin promotes dephosphorylation.'],
  ['Insulin lowers cAMP (through phosphodiesterase activation) and activates protein phosphatases, keeping liver pyruvate kinase dephosphorylated and active', 'Correct. In the liver, glucagon raises cAMP, activating protein kinase A, which phosphorylates and inactivates the L isoform of pyruvate kinase so that phosphoenolpyruvate is diverted to gluconeogenesis. Insulin activates phosphodiesterase 3B (lowering cAMP) and protein phosphatase 1, so the enzyme stays dephosphorylated and active, favoring glycolysis and lipogenesis. Pyruvate kinase is also activated by fructose-1,6-bisphosphate (feed-forward) and inhibited by ATP and alanine. The muscle isoform is not regulated by PKA, so glucagon does not affect it.'],
  ['Insulin increases alanine, which activates pyruvate kinase', 'Alanine inhibits pyruvate kinase.'],
  ['Insulin converts the liver isoform to the muscle isoform', 'Isoforms are separate gene products.']
 ], a:4,
 k:'Glucagon (cAMP, PKA) phosphorylates and inactivates hepatic pyruvate kinase; insulin lowers cAMP and activates phosphatases to keep it active; fructose-1,6-bisphosphate activates, ATP and alanine inhibit.'
},
{
 id:'en180', s:'Endocrine', d:'Anatomy',
 q:'A 48-year-old woman is evaluated for 6 months of headaches, loss of her menstrual periods, and milky discharge from both breasts. She also reports that she bumps into door frames on both sides. She takes no medications. Temperature is 36.7 C, pulse 72/min, and blood pressure 122/78 mm Hg. Visual field testing shows loss of the outer half of the visual field in both eyes. Expressed nipple discharge is milky. MRI shows a 3.2-cm sellar mass with suprasellar extension that compresses the optic chiasm and displaces the pituitary stalk; the tumor does not take up the stain for prolactin on later pathology. Before surgery, the endocrinologist explains why the prolactin level is mildly raised even though the tumor itself does not make prolactin. Laboratory studies are shown.',
 labs:[['Prolactin','62 ng/mL (less than 25)'],['Prolactin after dilution of the sample','62 ng/mL (no hook effect)'],['LH','1.2 mIU/mL (low)'],['FSH','2.4 mIU/mL (low)'],['Estradiol','Low'],['Free T4','0.8 ng/dL (0.9-1.7)'],['TSH','1.1 microU/mL (inappropriately normal)'],['Cortisol, morning','7 microg/dL (5-23)'],['IGF-1','Low-normal'],['Pathology (later)','Nonfunctioning gonadotroph adenoma']],
 ask:'Which mechanism best explains the mild hyperprolactinemia?',
 c:[
  ['Stalk compression blocks TRH, which normally inhibits prolactin', 'TRH stimulates prolactin; loss of TRH would not raise it.'],
  ['Hypothyroidism raises prolactin through high TSH', 'TSH is inappropriately normal, consistent with central hypothyroidism.'],
  ['The posterior pituitary releases prolactin when compressed', 'The posterior pituitary releases ADH and oxytocin.'],
  ['Compression of the pituitary stalk interrupts the hypophyseal portal veins that carry dopamine from the hypothalamus, releasing lactotrophs from tonic inhibition', 'Correct. Hypothalamic releasing and inhibiting hormones reach the anterior pituitary through the hypophyseal portal system: they are secreted into the primary capillary plexus in the median eminence and carried by portal veins down the stalk to a secondary plexus. Prolactin is the only anterior pituitary hormone under predominantly inhibitory control (dopamine on D2 receptors). Stalk compression (stalk effect) cuts off dopamine, so prolactin rises modestly (usually under about 100 ng/mL), while other hormones fall. Large prolactinomas usually give much higher levels.'],
  ['The tumor secretes prolactin directly', 'Pathology shows a nonfunctioning gonadotroph adenoma, and the level is only mildly raised.'],
  ['Low estrogen stimulates prolactin secretion', 'Estrogen stimulates, not inhibits, prolactin.'],
  ['A laboratory hook effect falsely lowers the measurement', 'Dilution showed no hook effect.']
 ], a:3,
 k:'Hypothalamic hormones reach the anterior pituitary through the hypophyseal portal veins; stalk compression blocks dopamine and causes mild hyperprolactinemia (stalk effect), with other pituitary hormones low.'
},
{
 id:'rp174', s:'Reproductive', d:'Microbiology',
 q:'A 29-year-old woman at 10 weeks of gestation comes to the clinic 3 weeks after returning from a month in Puerto Rico. During her trip she had 4 days of low-grade fever, an itchy red rash, joint pains in her hands, and red eyes without discharge. Her symptoms resolved without treatment. She lived for years in Central America, where she had dengue fever as a teenager. Temperature is 36.8 C, pulse 80/min, and blood pressure 110/70 mm Hg. Examination is normal. Fetal heart activity is present. Serologic testing for a mosquito-borne flavivirus is reported as positive IgM, and the laboratory comments that the result may be affected by her prior infection and recommends a more specific neutralizing antibody test. Laboratory studies are shown.',
 labs:[['Zika IgM','Positive'],['Dengue IgM','Positive'],['Dengue IgG','Positive'],['Zika RNA, serum (RT-PCR)','Negative'],['Zika RNA, urine (RT-PCR)','Negative'],['Plaque reduction neutralization, Zika','High titer'],['Plaque reduction neutralization, dengue','Low titer'],['Hemoglobin','12.6 g/dL (11.0-14.0)'],['Platelet count','220,000/mm3 (150,000-400,000)'],['First-trimester ultrasound','Normal for gestational age']],
 ask:'Why did the laboratory recommend neutralization testing for this patient?',
 c:[
  ['Neutralization testing is used to decide whether she has rubella immunity', 'Rubella immunity is tested by IgG immunoassay.'],
  ['IgM tests for Zika become falsely negative during pregnancy', 'IgM may be positive in pregnancy; the problem is cross-reactivity.'],
  ['Antibodies to related flaviviruses (dengue and Zika) cross-react in IgM assays, especially after prior dengue infection, so neutralizing antibody titers are needed to identify the infecting virus', 'Correct. Zika and dengue are flaviviruses spread by Aedes mosquitoes, with shared envelope antigens. IgM immunoassays often cross-react, particularly in people previously infected with another flavivirus. Plaque reduction neutralization testing measures virus-specific neutralizing antibodies and helps distinguish them. RT-PCR is only positive during a short window after infection. Zika in pregnancy can cause congenital Zika syndrome (severe microcephaly, subcortical calcifications, eye and limb anomalies), so serial ultrasound follow-up is recommended.'],
  ['Neutralization testing detects viral RNA directly', 'PRNT measures antibodies that neutralize live virus, not RNA.'],
  ['Neutralization testing is needed to detect bacterial coinfection', 'PRNT is specific to viral neutralizing antibodies.'],
  ['A negative RT-PCR excludes recent Zika infection', 'RNA is detectable only briefly, so negative PCR does not exclude infection weeks earlier.'],
  ['IgG to dengue proves current Zika infection', 'Dengue IgG shows past dengue infection.']
 ], a:2,
 k:'Flavivirus IgM tests (Zika, dengue) cross-react, especially after prior dengue; plaque reduction neutralization testing identifies the virus. Zika in pregnancy causes congenital microcephaly and calcifications.'
},
{
 id:'rp175', s:'Reproductive', d:'Anatomy',
 q:'A 24-year-old woman comes to a fertility clinic with her husband. She was diagnosed at age 16 with absence of the uterus and upper vagina after she had not started menstruating despite normal breast development. She used vaginal dilators to create a functional vagina and has a satisfying sexual relationship. Her husband and she would like to have a biologically related child. She has cyclic breast tenderness and mood changes each month. Temperature is 36.7 C, pulse 70/min, and blood pressure 114/72 mm Hg. She has normal breasts, normal pubic and axillary hair, and a vagina of normal depth ending blindly with no cervix. Pelvic MRI shows normal ovaries with follicles and no uterus. A renal ultrasound done at diagnosis showed a single right kidney. She was told at diagnosis that her ovaries were normal and that her karyotype was 46,XX. She has had no surgeries. Her sister had regular periods and two children. The couple asks what their options are and whether any child of theirs would have the same condition. They have read about uterine transplantation and ask how it compares with other approaches. She takes no medications. Laboratory studies are shown.',
 labs:[['Karyotype','46,XX'],['FSH','6 mIU/mL (follicular phase normal)'],['LH','7 mIU/mL'],['Estradiol','Normal for cycle'],['Progesterone, day 21','12 ng/mL (ovulatory)'],['Testosterone','28 ng/dL (8-60, female range)'],['AMH','3.1 ng/mL (normal)'],['Pelvic MRI','Normal ovaries, absent uterus'],['Renal ultrasound','Single right kidney'],['Husband semen analysis','Normal']],
 ask:'Which option allows this couple to have a genetically related child, and why?',
 c:[
  ['Hormone therapy to grow a uterus', 'The uterus is absent, not underdeveloped from low hormones.'],
  ['IVF with donor eggs, because her ovaries do not ovulate', 'Her ovaries ovulate, shown by luteal-phase progesterone.'],
  ['Adoption is the only option because Mullerian agenesis includes ovarian failure', 'Ovaries are normal in Mullerian agenesis.'],
  ['Gonadectomy first because of cancer risk from Y material', 'She has a 46,XX karyotype and normal ovaries.'],
  ['Ovulation induction with clomiphene and intercourse', 'She has no uterus to carry a pregnancy.'],
  ['Intrauterine insemination with husband sperm', 'There is no uterus.'],
  ['In vitro fertilization using her own eggs with a gestational carrier, because her ovaries develop separately from the Mullerian ducts and function normally', 'Correct. Mullerian (paramesonephric) agenesis (MRKH syndrome) causes absence of the uterus, cervix, and upper two-thirds of the vagina in a 46,XX woman. The ovaries arise from the gonadal ridge, not the Mullerian ducts, so they produce estrogen and ovulate normally (normal breasts, cyclic symptoms, luteal progesterone). The lower vagina comes from the urogenital sinus. Her own oocytes can be retrieved for IVF, and embryos transferred to a gestational carrier; uterus transplantation is another option. Renal anomalies are common because the Mullerian and mesonephric ducts develop together.']
 ], a:6,
 k:'Mullerian agenesis (MRKH): absent uterus and upper vagina with normal ovaries (separate origin), so IVF with her own eggs plus a gestational carrier can give a genetically related child; check kidneys.'
},
{
 id:'rp176', s:'Reproductive', d:'Histology',
 q:'A 19-year-old woman who is 26 weeks pregnant comes for a routine prenatal visit. She asks about a "red area" on her cervix that was mentioned at a prior speculum examination. She has no bleeding or discharge. She has not had a Pap test because screening begins at age 21. Temperature is 36.7 C, pulse 84/min, and blood pressure 108/66 mm Hg. Speculum examination shows a pink, smooth outer cervix with a large, red, velvety area surrounding the external os, and several small yellowish dome-shaped cysts near the border between the two areas. Colposcopy shows that the red area is columnar epithelium, with an area of grape-like villi being replaced by smooth, pale tissue at its edge. Biopsy of the edge area shows immature squamous cells growing under and replacing columnar cells, with no atypia. She is in a monogamous relationship and has had one sexual partner. She received two doses of the HPV vaccine at age 12. Her pregnancy has been uncomplicated, and fetal growth is normal. She does not smoke. Testing for gonorrhea and chlamydia at her first prenatal visit was negative. She is worried that the red area means she has cancer. Laboratory studies are shown.',
 labs:[['Gestational age','26 weeks'],['Vaginal pH','4.0 (3.8-4.5)'],['Wet mount','Lactobacilli, no clue cells or trichomonads'],['Gonorrhea and chlamydia NAAT','Negative'],['HIV antibody','Negative'],['Biopsy, edge of red area','Immature squamous metaplasia, no dysplasia'],['Nabothian cysts','Present'],['Hemoglobin','11.2 g/dL (11.0-14.0)'],['HPV testing','Not indicated at this age'],['Rh type','Positive']],
 ask:'Which statement best explains the red area and the change seen at its edge?',
 c:[
  ['The squamous cells are migrating from the vagina to cover a wound', 'Metaplasia arises from local reserve cells.'],
  ['The red area is cervicitis caused by chlamydia', 'Testing is negative, and the red area is normal columnar epithelium.'],
  ['The change is keratinization caused by vitamin A excess', 'Vitamin A deficiency, not excess, can cause squamous metaplasia elsewhere.'],
  ['The red area is high-grade dysplasia caused by HPV', 'Biopsy shows benign metaplasia without atypia.'],
  ['Low estrogen during pregnancy causes the columnar epithelium to shrink', 'Estrogen is high in pregnancy and causes eversion.'],
  ['High estrogen everts endocervical columnar epithelium onto the ectocervix, where the acidic vaginal environment drives reserve cells to undergo squamous metaplasia, forming the transformation zone', 'Correct. The squamocolumnar junction moves outward during puberty, pregnancy, and oral contraceptive use (high estrogen enlarges the cervix and everts columnar epithelium, an ectropion). Exposed to the acidic vaginal pH, subcolumnar reserve cells form immature, then mature, squamous epithelium (squamous metaplasia). The area between the original and new junction is the transformation zone. Nabothian cysts form when metaplastic epithelium covers gland openings. Immature metaplastic cells are the most vulnerable to high-risk HPV, which is why dysplasia arises here.'],
  ['The yellow cysts are abscesses requiring drainage', 'Nabothian cysts are benign retention cysts.']
 ], a:5,
 k:'Estrogen (puberty, pregnancy, OCPs) everts columnar epithelium (ectropion); acidic vaginal pH drives squamous metaplasia, forming the transformation zone, the site most vulnerable to HPV.'
},
{
 id:'rp177', s:'Reproductive', d:'Physiology',
 q:'A 31-year-old woman comes to the clinic 7 days after a vaginal delivery of a healthy term girl because her breast milk has not come in. She is putting the baby to the breast every 2 to 3 hours, but the breasts feel soft and the baby seems hungry and has lost 11% of birth weight. After delivery the placenta was delivered in pieces, and she has had heavy, bright red bleeding since then with passage of clots. She had a normal pregnancy. Temperature is 37.6 C, pulse 102/min, and blood pressure 108/64 mm Hg. The uterus is enlarged and soft at the level of the umbilicus. Ultrasound shows a 4-cm echogenic mass with blood flow in the uterine cavity. She did not have hypertension or diabetes during pregnancy. Her labor lasted 14 hours, and she lost an estimated 700 mL of blood at delivery. She has not had headaches, visual changes, dizziness on standing, or excessive thirst. She feels tired. She took iron during pregnancy. Her blood type is O positive. Her husband is helping with night feedings, and she is eager to continue breastfeeding. Laboratory studies are shown.',
 labs:[['Hemoglobin','9.1 g/dL (12.0-16.0)'],['hCG, quantitative','4,200 mIU/mL (elevated for 7 days postpartum)'],['Prolactin','220 ng/mL (high, appropriate)'],['Progesterone','14 ng/mL (elevated for postpartum)'],['TSH','2.0 microU/mL (0.5-4.5)'],['Cortisol, morning','15 microg/dL (5-23)'],['Glucose','92 mg/dL (70-99)'],['Infant weight loss','11%'],['Ultrasound','Retained placental tissue'],['Platelet count','220,000/mm3 (150,000-400,000)']],
 ask:'Which mechanism best explains her failure to begin full milk production?',
 c:[
  ['Retained placental tissue continues to produce progesterone, which blocks the action of prolactin on the breast and prevents lactogenesis', 'Correct. During pregnancy, estrogen and progesterone develop the ducts and alveoli, and prolactin rises, but high placental progesterone prevents copious milk secretion. Delivery of the placenta causes a sudden fall in progesterone, allowing prolactin to start full milk production (lactogenesis II) by days 2 to 4. Retained placental fragments keep progesterone (and hCG) up, delaying milk coming in. Suckling maintains prolactin (via reduced dopamine) and triggers oxytocin for milk ejection. Removing the tissue usually restores lactation.'],
  ['Prolactin is too low because of pituitary infarction', 'Prolactin is appropriately high; Sheehan syndrome would show low prolactin and hypotension from major hemorrhage.'],
  ['Hypothyroidism is preventing milk production', 'TSH is normal.'],
  ['Breast milk is being produced but the baby has a tongue-tie', 'Soft breasts and absent milk point to failure of production.'],
  ['Infrequent suckling is the main cause', 'She nurses every 2 to 3 hours.'],
  ['High estrogen from the placenta directly destroys alveoli', 'Estrogen does not destroy alveoli.'],
  ['Oxytocin is absent, so milk is not produced', 'Oxytocin causes milk ejection, not production.']
 ], a:0,
 k:'Lactogenesis begins when progesterone falls after placental delivery; retained placenta keeps progesterone high and delays milk. Prolactin drives production; oxytocin drives ejection.'
},
{
 id:'rp178', s:'Reproductive', d:'Pathology',
 q:'A 23-year-old woman is brought to the emergency department because of sudden, severe right lower abdominal pain that began during intercourse 2 hours ago, followed by lightheadedness. Her last menstrual period began 24 days ago, and her cycles are regular every 28 days. She uses condoms for contraception and has no history of pelvic infection. She takes no anticoagulants. Temperature is 36.9 C, pulse 118/min, and blood pressure 96/58 mm Hg. The abdomen is tender with guarding in the right lower quadrant and mild distension. Pelvic examination shows right adnexal tenderness without cervical motion tenderness. Transvaginal ultrasound shows a 3.5-cm right ovarian cyst with a thick, crenulated wall and a ring of peripheral blood flow, and moderate free fluid with echoes in the pelvis and around the liver. She has had no vaginal bleeding or discharge, and she has never been pregnant. She has had milder episodes of one-sided pelvic pain in the middle of her cycle before. She has no history of bleeding disorders. A urine pregnancy test is negative. Two large-bore intravenous lines are placed, and she is given fluids, after which her pulse falls to 102/min. The gynecologist reviews her timing in the menstrual cycle. Laboratory studies are shown.',
 labs:[['Urine hCG','Negative'],['Serum hCG','Less than 5 mIU/mL'],['Hemoglobin','9.8 g/dL (12.0-16.0; 13.1 a month ago)'],['Leukocyte count','10,200/mm3 (4,500-11,000)'],['Platelet count','246,000/mm3 (150,000-400,000)'],['INR','1.0'],['Progesterone','11 ng/mL (luteal)'],['Ultrasound','Right ovarian cyst with peripheral ring of flow, hemoperitoneum'],['Urinalysis','Normal'],['Gonorrhea and chlamydia NAAT','Negative']],
 ask:'Which diagnosis best explains her findings?',
 c:[
  ['Acute appendicitis', 'Appendicitis does not cause hemoperitoneum with a falling hemoglobin.'],
  ['Rupture of a hemorrhagic corpus luteum cyst in the luteal phase', 'Correct. After ovulation, the follicle becomes a vascular corpus luteum that secretes progesterone. Bleeding into it can form a corpus luteum cyst, which may rupture, often with intercourse or exercise in the luteal phase (late cycle), causing pain and hemoperitoneum. Ultrasound shows a thick-walled cyst with a peripheral ring of blood flow. A negative hCG excludes ectopic pregnancy. Follicular cysts form in the first half of the cycle from failure to ovulate, are thin-walled, and usually resolve. Most corpus luteum cysts are managed conservatively unless bleeding is ongoing.'],
  ['Ruptured ectopic pregnancy', 'Serum hCG is undetectable.'],
  ['Ovarian torsion', 'Torsion shows absent or reduced flow and usually an enlarged ovary, and is less likely to cause hemoperitoneum.'],
  ['Endometrioma rupture', 'Endometriomas have ground-glass contents and cause chronic pelvic pain.'],
  ['Follicular cyst rupture before ovulation', 'She is in the luteal phase with luteal progesterone, and the cyst has a thick wall.'],
  ['Tubo-ovarian abscess', 'There is no fever, cervical motion tenderness, or complex abscess.']
 ], a:1,
 k:'Hemorrhagic corpus luteum cyst rupture: luteal-phase pain (often after intercourse), hemoperitoneum, thick-walled cyst with ring of flow, negative hCG.'
},
{
 id:'rp179', s:'Reproductive', d:'Pharmacology',
 q:'A 30-year-old woman comes to the clinic because of new acne, oily skin, and hair growth on her chin, and her voice has become hoarse and lower over 4 months. Seven months ago she began a medication for pelvic pain from endometriosis after first-line treatments failed. Her pain and painful periods have improved, and her menstrual periods have stopped. She has gained 4 kg and has swelling of her ankles. Temperature is 36.8 C, pulse 78/min, and blood pressure 132/84 mm Hg. Examination shows acne on the face and back, coarse dark hairs on the chin, and mild ankle edema. Pelvic examination shows atrophic vaginal mucosa. Laboratory studies are shown.',
 labs:[['Total testosterone','52 ng/dL (8-60)'],['Free testosterone','Elevated'],['Sex hormone-binding globulin','Low'],['LH','Low'],['FSH','Low'],['Estradiol','Low'],['HDL cholesterol','28 mg/dL (more than 50)'],['LDL cholesterol','168 mg/dL'],['ALT','62 U/L (10-40)'],['hCG','Negative']],
 ask:'Which drug most likely caused these effects?',
 c:[
  ['Norethindrone acetate, a progestin', 'Progestins can cause mild acne, but voice change and these lipid shifts point to danazol.'],
  ['Spironolactone', 'Spironolactone is antiandrogenic and reduces acne and hirsutism.'],
  ['Danazol, a synthetic androgen derivative that suppresses the midcycle gonadotropin surge and has androgenic effects', 'Correct. Danazol (derived from ethisterone) inhibits pituitary gonadotropin release and ovarian steroid synthesis, producing a low-estrogen state that shrinks endometriotic tissue. It binds androgen receptors and lowers SHBG (raising free testosterone), causing acne, hirsutism, weight gain, voice deepening (which can be permanent), lower HDL, higher LDL, and liver injury. It is teratogenic (virilizes female fetuses). It is rarely used now because of these effects; GnRH agonists or antagonists and progestins are preferred. Danazol also treats hereditary angioedema.'],
  ['Elagolix, an oral GnRH antagonist', 'Elagolix causes hypoestrogenic effects such as hot flashes and bone loss.'],
  ['Leuprolide, a continuous GnRH agonist', 'Leuprolide causes low estrogen and hot flashes, not androgenic effects.'],
  ['Letrozole, an aromatase inhibitor', 'Letrozole lowers estrogen but does not cause virilization or voice change.'],
  ['Combined oral contraceptives', 'COCs raise SHBG and reduce acne and hirsutism.']
 ], a:2,
 k:'Danazol (synthetic androgen; suppresses gonadotropins) treats endometriosis but causes acne, hirsutism, voice deepening, weight gain, low HDL, and liver injury; it is teratogenic.'
},
{
 id:'rp180', s:'Reproductive', d:'Microbiology',
 q:'A 26-year-old woman at 38 weeks of gestation is admitted in active labor. She was diagnosed with HIV infection at 30 weeks during her first prenatal visit and started antiretroviral therapy, but she has taken it inconsistently because of nausea and housing problems. She has had no opportunistic infections. Temperature is 37.0 C, pulse 92/min, and blood pressure 118/76 mm Hg. The cervix is 5 cm dilated, and membranes are intact. Fetal heart tracing is reassuring. Her most recent viral load, drawn 1 week ago, is shown along with other studies. The obstetric team reviews the options for reducing the risk that the infant becomes infected and plans care for the infant after birth. She asks whether she will be able to breastfeed. Laboratory studies are shown.',
 labs:[['HIV RNA, 1 week ago','24,000 copies/mL'],['CD4+ T-lymphocyte count','310/mm3 (500-1,500)'],['Hepatitis B surface antigen','Negative'],['Syphilis EIA','Negative'],['Group B streptococcus','Negative'],['Hemoglobin','11.0 g/dL (11.0-14.0)'],['Gestational age','38 weeks'],['Cervical dilation','5 cm'],['Membranes','Intact'],['HIV resistance genotype','No major mutations']],
 ask:'Which measure is most appropriate during labor to reduce transmission to the infant?',
 c:[
  ['Encourage breastfeeding to pass maternal antibodies', 'Breastfeeding can transmit HIV and is avoided where safe alternatives exist.'],
  ['Artificial rupture of membranes and fetal scalp electrode to speed delivery', 'Invasive procedures that expose the fetus to maternal blood are avoided.'],
  ['Immediate cesarean section now as the only intervention needed', 'Cesarean benefit is uncertain once labor is advanced with intact membranes; zidovudine and infant prophylaxis are still needed.'],
  ['No intervention, because transmission occurs only during pregnancy', 'Most transmission occurs around the time of delivery.'],
  ['Give the infant HIV immune globulin only', 'Antiretroviral drugs, not immune globulin, are used.'],
  ['Delay delivery until the viral load is undetectable', 'Labor is already active, and delay is not possible or safe.'],
  ['Intravenous zidovudine during labor, followed by antiretroviral prophylaxis for the newborn and formula feeding', 'Correct. Most perinatal HIV transmission occurs around delivery, through exposure to maternal blood and genital secretions. Risk is highest with high maternal viral load. When viral load is above 1,000 copies/mL near delivery, intrapartum IV zidovudine is given (it crosses the placenta and gives the infant pre-exposure prophylaxis); scheduled cesarean at 38 weeks is preferred if done before labor or membrane rupture, but its benefit is uncertain once labor is advanced. The newborn receives antiretroviral prophylaxis (often combination therapy at high risk), and in the United States breastfeeding is avoided.']
 ], a:6,
 k:'To prevent perinatal HIV transmission with viral load over 1,000 near delivery: IV zidovudine in labor, infant antiretroviral prophylaxis, avoid invasive procedures and breastfeeding; scheduled cesarean before labor if possible.'
},
{
 id:'rp181', s:'Reproductive', d:'Anatomy',
 q:'A 58-year-old woman comes to the clinic because she noticed a dimple in the skin of her left breast when she raised her arms to brush her hair. She has not felt a lump. She has no nipple discharge or pain. She went through menopause at 52 and took combined hormone therapy for 4 years. Her mother had breast cancer at 70. Temperature is 36.7 C, pulse 74/min, and blood pressure 128/78 mm Hg. When she raises her arms above her head, the skin of the upper outer quadrant of the left breast puckers inward. A firm, irregular, 1.8-cm mass is palpable deep to the dimple. There is no nipple retraction and no palpable axillary lymph node. Mammography shows a spiculated mass at that site, and core biopsy confirms invasive ductal carcinoma. She has never smoked and drinks a glass of wine most evenings. Her last mammogram 2 years ago was normal. She had her first child at age 31 and breastfed for 6 months. She has no bone pain, cough, or weight loss. Her physician explains that the skin dimple has an anatomic explanation related to the structure of the breast. Further testing of the tumor is planned. Laboratory studies are shown.',
 labs:[['Core biopsy','Invasive ductal carcinoma, grade 2'],['Estrogen receptor','Positive'],['Progesterone receptor','Positive'],['HER2','Negative'],['Ki-67','15%'],['Axillary ultrasound','No suspicious nodes'],['Hemoglobin','13.0 g/dL (12.0-16.0)'],['Alkaline phosphatase','78 U/L (40-120)'],['Calcium','9.4 mg/dL (8.4-10.2)'],['Mammogram','Spiculated mass, left upper outer quadrant']],
 ask:'Involvement of which structures by the tumor causes the skin dimpling?',
 c:[
  ['Lactiferous ducts shortened by tumor', 'Duct involvement causes nipple retraction.'],
  ['The long thoracic nerve', 'This nerve supplies serratus anterior; injury causes winged scapula.'],
  ['The pectoralis major muscle', 'Muscle invasion fixes the tumor to the chest wall but does not by itself dimple the skin.'],
  ['Montgomery glands of the areola', 'These are sebaceous glands of the areola.'],
  ['Dermal lymphatics blocked by tumor emboli', 'Lymphatic blockage causes peau d orange edema, not a focal dimple.'],
  ['Suspensory ligaments (of Cooper), fibrous bands that run from the deep fascia through the breast to the dermis; tumor infiltration and fibrosis shorten them and pull the skin inward', 'Correct. Cooper ligaments support the breast by connecting the deep pectoral fascia to the skin. Invasive carcinoma with its desmoplastic stroma shortens these bands, causing skin dimpling, especially when the arms are raised. Peau d orange instead reflects dermal lymphatic blockage, with edema around anchored hair follicles, as in inflammatory breast cancer. Nipple retraction results from involvement of the lactiferous ducts. The upper outer quadrant is the most common site because it contains the most glandular tissue.'],
  ['The internal thoracic artery', 'This artery supplies the medial breast and is not involved in dimpling.']
 ], a:5,
 k:'Breast skin dimpling comes from tumor shortening Cooper (suspensory) ligaments; peau d orange comes from dermal lymphatic blockage; nipple retraction from duct involvement.'
},
{
 id:'rp182', s:'Reproductive', d:'Histology',
 q:'A 41-year-old woman with a germline BRCA1 pathogenic variant undergoes risk-reducing surgery to remove both ovaries and fallopian tubes. She has completed childbearing. Her mother died of high-grade serous ovarian cancer at 52. Preoperative imaging, pelvic examination, and CA-125 were normal. The pathologist processes the entire fimbriated ends of both tubes. Most of the tubal mucosa shows normal epithelium with ciliated cells and nonciliated secretory (peg) cells arranged in branching folds. In one fimbria, a small area of epithelium shows loss of cilia, crowded cells with enlarged, atypical nuclei, mitoses, and loss of polarity, without invasion. Immunostaining of this area shows strong diffuse p53 expression and a high Ki-67 index. Laboratory and pathology findings are shown.',
 labs:[['Germline gene','BRCA1 pathogenic variant'],['CA-125, preoperative','18 U/mL (less than 35)'],['Pelvic ultrasound','Normal ovaries'],['Right ovary','No tumor'],['Left ovary','No tumor'],['Right fimbria','Focal atypical epithelium, no invasion'],['p53 immunostain','Strong diffuse (mutant pattern)'],['Ki-67','High in the focus'],['Peritoneal washings','Negative'],['Left tube','Normal ciliated and secretory cells']],
 ask:'What is the significance of the focus in the fimbria?',
 c:[
  ['It is serous tubal intraepithelial carcinoma, arising from secretory cells, considered the precursor of many high-grade serous carcinomas of the ovary and peritoneum', 'Correct. The fallopian tube is lined by ciliated cells that move the ovum and secretory (peg) cells that nourish it. Many high-grade serous carcinomas, especially in BRCA carriers, start as serous tubal intraepithelial carcinoma (STIC) in the fimbria: secretory cells with TP53 mutation (p53 signature, then STIC) that later shed onto the ovary and peritoneum. This is why salpingectomy, with careful sectioning of the fimbria, reduces ovarian cancer risk.'],
  ['It is chronic salpingitis from prior infection', 'Salpingitis shows inflammation and adhesions, not atypical epithelium.'],
  ['It is a site of ectopic implantation', 'There is no trophoblast or pregnancy.'],
  ['It is endometriosis of the tube', 'Endometriosis contains endometrial glands and stroma.'],
  ['It is metastatic breast cancer', 'Metastatic deposits are not limited to the surface epithelium with this pattern.'],
  ['It is a benign Walthard cell rest', 'Walthard rests are benign urothelial-like nests.'],
  ['It is a normal finding of hormonal change in the luteal phase', 'Atypia, mitoses, and mutant p53 are not normal changes.']
 ], a:0,
 k:'Tubal epithelium has ciliated and secretory (peg) cells; serous tubal intraepithelial carcinoma in the fimbria (TP53-mutant secretory cells) is the precursor of many high-grade serous ovarian cancers, especially in BRCA carriers.'
},
{
 id:'ne186', s:'Neurology', d:'Anatomy',
 q:'A 27-year-old woman comes to the clinic because of daily headaches for 3 months that are worse when she lies down and in the morning, and for 1 week she has had horizontal double vision when looking at distant objects. She hears a whooshing sound in her ears in time with her pulse. She has gained 12 kg over the past year and recently started taking a tetracycline antibiotic for acne. Temperature is 36.8 C, pulse 78/min, and blood pressure 124/80 mm Hg. Body mass index is 36 kg/m2. Fundoscopy shows bilateral swelling of the optic discs with blurred margins. She cannot fully move the left eye outward, and double vision worsens on looking to the left. The rest of the neurologic examination is normal. MRI of the brain shows no mass or hydrocephalus, with an empty sella and flattening of the back of the eyeballs. Lumbar puncture with the patient lying on her side shows a high opening pressure. She has no history of head injury or blood clots, and she does not take oral contraceptives. Her visual fields show enlarged blind spots. Laboratory studies are shown.',
 labs:[['CSF opening pressure','38 cm H2O (10-25)'],['CSF cell count','1/mm3'],['CSF protein','24 mg/dL (15-45)'],['CSF glucose','62 mg/dL'],['MR venography','Narrowed transverse sinuses, no thrombosis'],['Hemoglobin','13.0 g/dL (12.0-16.0)'],['TSH','2.0 microU/mL (0.5-4.5)'],['Visual field testing','Enlarged blind spots'],['hCG','Negative'],['Recent drug','Minocycline']],
 ask:'Why is the left abducens nerve affected even though there is no lesion along its path?',
 c:[
  ['It crosses the midline before exiting the brainstem', 'Only CN IV exits dorsally and decussates.'],
  ['It passes through the superior orbital fissure with the optic nerve', 'The optic nerve passes through the optic canal.'],
  ['It is affected by direct compression from the empty sella', 'Empty sella is a sign of raised pressure, not a cause of CN VI palsy.'],
  ['It has a long intracranial course and is stretched over the petrous ridge of the temporal bone when intracranial pressure is high, making its palsy a false localizing sign', 'Correct. CN VI leaves the brainstem at the pontomedullary junction, ascends the clivus, bends sharply over the petrous apex beneath the petroclinoid (Gruber) ligament into Dorello canal, and runs through the cavernous sinus to the lateral rectus. Its long course and fixation points make it vulnerable to downward brainstem displacement in raised ICP. In idiopathic intracranial hypertension (young obese women; vitamin A, tetracyclines), papilledema, pulsatile tinnitus, and sixth nerve palsy occur with normal imaging and CSF composition. Acetazolamide and weight loss are treatments; vision must be monitored.'],
  ['It is the shortest cranial nerve and is compressed first', 'It has one of the longest intracranial courses.'],
  ['It runs in the lateral wall of the cavernous sinus where pressure is highest', 'CN VI runs within the sinus next to the internal carotid, but this does not explain IIH palsy.'],
  ['The tetracycline is directly toxic to the nerve', 'Tetracyclines are linked to IIH; the palsy comes from raised pressure.']
 ], a:3,
 k:'CN VI palsy is a false localizing sign of raised ICP (long intracranial course, stretched over the petrous apex); seen in idiopathic intracranial hypertension with papilledema and pulsatile tinnitus.'
},
{
 id:'ne187', s:'Neurology', d:'Histology',
 q:'A 72-year-old man with a 9-year history of resting tremor, rigidity, and slow movement dies of aspiration pneumonia. His symptoms began in the right hand and later spread to both sides. They responded well to levodopa-carbidopa for many years, although he developed dose-related involuntary writhing movements. In the last 2 years of life he developed mild cognitive slowing, constipation, and acting out his dreams at night. At autopsy, the substantia nigra appears pale to the naked eye. Microscopy of the midbrain shows loss of pigmented neurons with free melanin in the tissue, and some remaining neurons contain round, eosinophilic cytoplasmic inclusions with a dense core and a pale surrounding halo. Similar inclusions are present in the dorsal motor nucleus of the vagus and locus coeruleus. In his last year, he also had visual hallucinations of small animals, falls, and lightheadedness on standing. He had lost his sense of smell many years before the tremor began. His family wants to understand the cause of his illness and whether it can be inherited. His brother is 68 and healthy. There was no exposure to toxins or prior use of antipsychotic drugs. Brain weight was normal. Pathology findings are shown.',
 labs:[['Substantia nigra','Pale, loss of pigmented neurons'],['Inclusions','Round, eosinophilic, dense core with halo'],['Alpha-synuclein immunostain','Positive in inclusions'],['Tau immunostain','Negative in inclusions'],['Ubiquitin stain','Positive'],['Locus coeruleus','Involved'],['Dorsal motor nucleus of vagus','Involved'],['Hippocampus','Mild neuronal loss'],['Amyloid plaques','Sparse'],['Striatum','No significant neuronal loss']],
 ask:'What are these inclusions, and which protein do they mainly contain?',
 c:[
  ['Pick bodies made of tau', 'Pick bodies are round tau inclusions in frontotemporal dementia.'],
  ['Lewy bodies, composed mainly of aggregated alpha-synuclein', 'Correct. Lewy bodies are intracytoplasmic eosinophilic inclusions with a dense core and pale halo, made of misfolded alpha-synuclein with ubiquitin. In Parkinson disease, they form in dopaminergic neurons of the substantia nigra pars compacta, causing loss of nigrostriatal input to the striatum; they also form early in the dorsal motor vagal nucleus and olfactory bulb (constipation, anosmia, REM sleep behavior disorder) and later in the cortex. Dementia with Lewy bodies has widespread cortical Lewy bodies early.'],
  ['Negri bodies from rabies virus', 'Negri bodies occur in rabies, in Purkinje and hippocampal neurons.'],
  ['Huntingtin nuclear inclusions', 'Huntington disease shows striatal neuron loss and nuclear inclusions.'],
  ['Neurofibrillary tangles made of hyperphosphorylated tau', 'Tau stain is negative; tangles occur in Alzheimer disease and progressive supranuclear palsy.'],
  ['Prion protein plaques', 'Prion disease shows spongiform change.'],
  ['Hirano bodies made of actin', 'Hirano bodies are rod-shaped and occur in hippocampal neurons with aging.']
 ], a:1,
 k:'Lewy bodies are eosinophilic alpha-synuclein inclusions (dense core, halo) in substantia nigra neurons in Parkinson disease, also in the dorsal vagal nucleus and locus coeruleus.'
},
{
 id:'ne188', s:'Neurology', d:'Physiology',
 q:'A 46-year-old man who has worked for 22 years operating a metal stamping press comes to the clinic because he has trouble understanding speech in noisy restaurants and hears ringing in both ears. He wore ear protection only some of the time. He has no ear pain, discharge, or vertigo, and no family history of hearing loss. He takes no ototoxic medications. Temperature is 36.7 C, pulse 72/min, and blood pressure 130/82 mm Hg. Otoscopy is normal. A tuning fork placed on the forehead is heard equally in both ears, and air conduction is better than bone conduction on both sides. An audiogram shows symmetric hearing loss with a notch at a particular frequency and partial recovery at higher frequencies. Audiogram results are shown.',
 ex:[{t:'line',title:'Audiogram (both ears similar)',x:{label:'Frequency (kHz)',min:0,max:8,step:1},y:{label:'Hearing threshold (dB, higher = worse)',min:0,max:70,step:10},series:[{name:'Air conduction',pts:[[0.25,10],[0.5,10],[1,15],[2,25],[3,45],[4,60],[6,45],[8,30]]},{name:'Bone conduction',pts:[[0.25,10],[0.5,10],[1,15],[2,25],[3,45],[4,60]],dash:true}]}],
 labs:[['Weber test','Midline'],['Rinne test','Air greater than bone, both sides'],['Tympanometry','Normal'],['Speech in noise','Reduced'],['Otoacoustic emissions','Reduced at 3-6 kHz'],['Glucose','94 mg/dL (70-99)'],['TSH','1.8 microU/mL (0.5-4.5)'],['MRI internal auditory canals','Normal'],['Noise exposure','22 years, often unprotected'],['Hearing at 0.5 kHz','Normal']],
 ask:'Damage to which part of the cochlea best explains the audiogram?',
 c:[
  ['A vestibular schwannoma of cranial nerve VIII', 'MRI is normal, and schwannomas cause asymmetric loss.'],
  ['The vestibular hair cells of the semicircular canals', 'These sense rotation, not sound.'],
  ['The tympanic membrane', 'Otoscopy and tympanometry are normal.'],
  ['The auditory cortex in the temporal lobe', 'Cortical lesions rarely cause a frequency-specific notch.'],
  ['Outer hair cells in the basal turn of the cochlea, where the stiff, narrow basilar membrane responds to high frequencies around 4 kHz', 'Correct. The cochlea is tonotopic: the basilar membrane near the base (oval window) is narrow and stiff and vibrates best at high frequencies, while the apex is wide and floppy and responds to low frequencies. Noise-induced hearing loss damages outer hair cells (the cochlear amplifier) and later inner hair cells in the region tuned to about 3 to 6 kHz, giving a notch at 4 kHz with recovery at 8 kHz. Air and bone conduction are equally reduced (sensorineural). Presbycusis also starts at the base but slopes down steadily at high frequencies.'],
  ['Hair cells in the apex of the cochlea, which respond to high frequencies', 'The apex responds to low frequencies.'],
  ['The ossicles of the middle ear', 'Ossicular damage causes conductive loss with an air-bone gap.']
 ], a:4,
 k:'Cochlear tonotopy: base (narrow, stiff) = high frequencies, apex = low; noise damages outer hair cells in the basal region, producing a 4-kHz notch on the audiogram.'
},
{
 id:'ne189', s:'Neurology', d:'Pathology',
 q:'A 34-year-old woman is evaluated for weakness and numbness of both legs and difficulty urinating for 5 days. Eight months ago she had sudden severe loss of vision in her left eye with pain on eye movement, which improved only partly; at that time she also had 2 weeks of persistent hiccups and vomiting. She was told she probably had multiple sclerosis and was started on interferon beta, but her symptoms have since worsened. Temperature is 36.9 C, pulse 84/min, and blood pressure 122/76 mm Hg. Visual acuity is 20/200 in the left eye with a pale optic disc. There is spastic weakness of both legs, a sensory level at T6, and bilateral extensor plantar responses. MRI of the spine shows a long lesion of the central cord extending over 7 vertebral segments. Brain MRI shows a lesion in the area postrema and no typical periventricular lesions. She has no other medical history and takes no other medications. She has no family history of neurologic disease. Between attacks she had walked normally. Her neurologist reviews the course and the imaging and suspects that the initial diagnosis was incorrect. She has had no fever or recent infections. Laboratory studies are shown.',
 labs:[['Serum aquaporin-4 IgG','Positive'],['MOG antibody','Negative'],['CSF leukocytes','68/mm3, many neutrophils'],['CSF oligoclonal bands','Absent'],['CSF protein','72 mg/dL (15-45)'],['ANA','Positive 1:160'],['Anti-SSA (Ro)','Positive'],['Vitamin B12','Normal'],['Spine MRI','Lesion C7-T6, central cord'],['Brain MRI','Area postrema lesion']],
 ask:'Which statement best explains the target of this disease and the right approach to treatment?',
 c:[
  ['T cells attack myelin basic protein on oligodendrocytes', 'This describes MS; NMOSD is antibody-mediated against astrocytes.'],
  ['Antibodies target acetylcholine receptors at the neuromuscular junction', 'That is myasthenia gravis.'],
  ['It is subacute combined degeneration from B12 deficiency', 'B12 is normal, and there is optic neuritis.'],
  ['It is multiple sclerosis, and interferon beta should be continued', 'Aquaporin-4 IgG and long cord lesions indicate NMOSD, which interferon can worsen.'],
  ['Antibodies target ganglioside GM1 on peripheral nerves', 'This describes forms of Guillain-Barre syndrome.'],
  ['JC virus destroys oligodendrocytes', 'PML is caused by JC virus in immunosuppressed patients.'],
  ['IgG antibodies to aquaporin-4 on astrocyte foot processes activate complement and destroy astrocytes; treatment targets B cells, complement, or IL-6 signaling, and some MS drugs such as interferon beta can worsen it', 'Correct. Neuromyelitis optica spectrum disorder is an astrocytopathy: anti-aquaporin-4 IgG binds water channels on astrocyte end-feet, fixes complement, and causes secondary demyelination and necrosis. Features include severe optic neuritis, longitudinally extensive transverse myelitis (3 or more segments), and area postrema syndrome (intractable hiccups or vomiting); CSF often has neutrophils and lacks oligoclonal bands. It is associated with other autoimmune diseases. Attacks are treated with steroids and plasma exchange; prevention uses rituximab, eculizumab, inebilizumab, or satralizumab. Interferon beta, natalizumab, and fingolimod can worsen NMOSD.']
 ], a:6,
 k:'NMOSD: anti-aquaporin-4 IgG destroys astrocytes (complement), causing severe optic neuritis, long cord lesions, and area postrema syndrome; treat with B-cell, complement, or IL-6 blockade; MS drugs such as interferon beta can worsen it.'
},
{
 id:'ne190', s:'Neurology', d:'Pharmacology',
 q:'A 79-year-old woman with Alzheimer disease is brought to the clinic by her daughter. She was diagnosed 4 years ago and has taken donepezil since then. Over the past year she has needed help dressing and bathing, has become lost in her own neighborhood, and no longer recognizes some relatives. Her daughter asks whether another medicine could help. Temperature is 36.6 C, pulse 64/min, and blood pressure 128/74 mm Hg. She is pleasant and oriented only to person. Her cognitive screening score has dropped to 12 of 30. The neurologist adds a drug that blocks a glutamate receptor channel, explaining that it acts mainly when the channel is opened excessively and leaves normal signaling largely intact. Laboratory studies are shown.',
 labs:[['Cognitive screening score','12/30'],['Creatinine','1.0 mg/dL (0.6-1.2)'],['eGFR','52 mL/min/1.73 m2'],['Sodium','139 mEq/L (136-145)'],['TSH','2.4 microU/mL (0.5-4.5)'],['Vitamin B12','610 pg/mL (200-900)'],['ECG','Sinus rhythm, 64/min, PR 210 ms'],['MRI (prior)','Hippocampal and parietal atrophy'],['Functional status','Needs help with dressing and bathing'],['Current drug','Donepezil 10 mg daily']],
 ask:'Which statement best describes how the added drug works?',
 c:[
  ['It is a high-affinity NMDA blocker like phencyclidine', 'High-affinity blockers such as PCP and ketamine cause dissociative effects; memantine has low affinity.'],
  ['It removes amyloid plaques by binding amyloid-beta', 'Anti-amyloid antibodies such as lecanemab do this.'],
  ['It inhibits acetylcholinesterase like donepezil', 'This would duplicate donepezil; memantine acts on NMDA receptors.'],
  ['It is a competitive antagonist at the glutamate binding site', 'Memantine is uncompetitive and binds within the channel.'],
  ['Memantine is a low-affinity uncompetitive NMDA receptor antagonist that enters and blocks the open channel, reducing excitotoxic calcium influx while allowing normal transient signaling', 'Correct. Excess glutamate acting on NMDA receptors may cause excitotoxic calcium entry and neuronal injury. Memantine binds inside the open channel at or near the magnesium site (uncompetitive, use-dependent). Its fast off-rate allows physiologic glutamate signals while blocking sustained low-level activation. It is approved for moderate to severe Alzheimer disease, alone or with a cholinesterase inhibitor; side effects include dizziness, headache, confusion, and constipation, and the dose is reduced in kidney impairment.'],
  ['It is an AMPA receptor agonist that improves memory', 'Memantine does not stimulate AMPA receptors.'],
  ['It increases dopamine release in the striatum', 'Memantine is not a dopaminergic drug, despite being related to amantadine.']
 ], a:4,
 k:'Memantine is a low-affinity, uncompetitive (open-channel) NMDA antagonist that limits excitotoxicity while sparing normal signaling; used in moderate to severe Alzheimer disease, adjusted for kidney function.'
},
{
 id:'ne191', s:'Neurology', d:'Anatomy',
 q:'A 37-year-old man comes to the clinic because he woke up this morning with the right side of his face drooping. He noticed food collecting in his right cheek at breakfast and that sounds seem uncomfortably loud in his right ear. He has had pain behind his right ear for 2 days. He has no rash, weakness of his arm or leg, or trouble speaking. He has no fever. Temperature is 36.8 C, pulse 76/min, and blood pressure 124/80 mm Hg. He cannot wrinkle his right forehead, close his right eye fully, or raise the right corner of his mouth. Taste is reduced on the front of the right side of the tongue. Tear production measured with filter paper strips is normal on both sides. There are no vesicles in the ear canal. The rest of the neurologic examination is normal. He has no history of diabetes, hypertension, recent travel, tick bites, or trauma. He had a cold 2 weeks ago. He is worried that he is having a stroke. His physician explains that the pattern of weakness helps localize the problem and tests other functions of the nerve to determine where along its course it is affected. Laboratory studies are shown.',
 labs:[['Glucose','96 mg/dL (70-99)'],['Hemoglobin A1c','5.3% (less than 5.7)'],['Lyme serology','Negative'],['HIV antibody','Negative'],['Leukocyte count','7,000/mm3 (4,500-11,000)'],['ESR','8 mm/h (0-15)'],['Schirmer test, right','Normal'],['Taste, anterior two-thirds right tongue','Reduced'],['Stapedius reflex, right','Absent'],['Brain imaging','Not indicated']],
 ask:'Where along the facial nerve is the lesion most likely located?',
 c:[
  ['In the contralateral motor cortex', 'A cortical lesion would spare the forehead because of bilateral upper facial innervation.'],
  ['In the parotid gland, affecting only some branches', 'Parotid lesions affect peripheral branches and spare taste and hearing changes.'],
  ['At the stylomastoid foramen, beyond the chorda tympani', 'A lesion there would spare taste and the stapedius.'],
  ['In the facial canal between the geniculate ganglion and the origin of the nerve to stapedius, sparing the greater petrosal nerve but involving stapedius, chorda tympani, and motor fibers', 'Correct. Whole-face weakness including the forehead indicates a lower motor neuron facial lesion (Bell palsy). Branches localize the lesion: the greater petrosal nerve (lacrimation) leaves at the geniculate ganglion, then the nerve to stapedius (dampens loud sound), then the chorda tympani (taste to the anterior two-thirds and submandibular and sublingual glands), before the nerve exits the stylomastoid foramen. Normal tearing with hyperacusis and taste loss places the lesion just distal to the geniculate ganglion. An upper motor neuron lesion (stroke) spares the forehead.'],
  ['In the trigeminal nerve', 'The trigeminal nerve supplies facial sensation and chewing muscles.'],
  ['In the facial nucleus in the pons, with sixth nerve involvement', 'There is no horizontal gaze palsy or other brainstem sign.'],
  ['Proximal to the geniculate ganglion in the internal acoustic meatus', 'This would also reduce tearing via the greater petrosal nerve.']
 ], a:3,
 k:'Bell palsy is an LMN facial lesion (forehead involved); branch testing localizes it: greater petrosal (tears) at the geniculate, then stapedius (hyperacusis), then chorda tympani (taste).'
},
{
 id:'ne192', s:'Neurology', d:'Physiology',
 q:'A 61-year-old man is in the intensive care unit 4 days after cardiac arrest with return of circulation after 25 minutes of resuscitation. He has not received sedatives or paralytics for 48 hours. His body temperature was controlled at 36 C for the first day. He does not open his eyes or move to pain. Pupils are 4 mm and react to light. With the head held still, 50 mL of ice water is infused into the right ear canal after confirming the tympanic membrane is intact. Both eyes deviate slowly and steadily toward the right ear and remain there, with no fast movement back toward the left. The test is repeated on the left with the opposite result. Rapid turning of the head to the left moves both eyes to the right. Laboratory studies are shown.',
 labs:[['Sodium','141 mEq/L (136-145)'],['Glucose','128 mg/dL (70-99)'],['Creatinine','1.1 mg/dL (0.7-1.3)'],['Ammonia','28 micromol/L (15-50)'],['Core temperature','36.8 C'],['Toxicology screen','Negative'],['EEG','Diffuse slowing, no seizures'],['Head CT','Mild diffuse edema'],['Neuron-specific enolase','Elevated'],['Sedative levels','Undetectable']],
 ask:'What do these eye movement findings indicate?',
 c:[
  ['The patient is awake and malingering', 'An awake person shows fast nystagmus away from the cold ear.'],
  ['There is a medial longitudinal fasciculus lesion', 'An MLF lesion would cause failure of adduction of one eye.'],
  ['The brainstem vestibulo-ocular pathways are intact, but the cortex is not producing the fast corrective phase, consistent with coma rather than brain death', 'Correct. Cold water in one ear reduces endolymph flow signals from that horizontal canal, mimicking head rotation to the opposite side. The vestibular nuclei drive the eyes slowly toward the cold ear via CN VI and III through the MLF (brainstem reflex). In an awake person, the cortex adds a fast corrective nystagmus away from the cold ear (COWS: cold opposite, warm same refers to the fast phase). In coma with an intact brainstem, only the tonic slow deviation is seen; doll eye movements are also preserved. Absent responses suggest brainstem failure, as in brain death.'],
  ['There is bilateral sixth nerve palsy', 'Both eyes abducted and adducted appropriately.'],
  ['The reflex shows the right vestibular nerve is destroyed', 'Normal deviation toward the cold right ear shows the right vestibular pathway works.'],
  ['The response shows a cerebellar lesion', 'The slow tonic deviation is a brainstem reflex; it does not localize to the cerebellum.'],
  ['The brainstem is not functioning, consistent with brain death', 'Brain death would show no eye movement with caloric testing.']
 ], a:2,
 k:'Cold caloric in coma with an intact brainstem: slow tonic deviation toward the cold ear without fast correction (cortical); awake: fast nystagmus away (COWS); no response suggests brainstem failure.'
},
{
 id:'ne193', s:'Neurology', d:'Pathology',
 q:'A 6-year-old girl is brought to the emergency department because of fever, irritability, headache, and unsteady walking that began 3 days ago and has progressed to drowsiness. Two weeks ago she had fever, cough, and runny nose that were diagnosed as a viral upper respiratory infection. She has had all routine vaccines. She has no prior neurologic problems. Temperature is 38.4 C, pulse 118/min, and blood pressure 104/66 mm Hg. She is lethargic but rousable and has mild neck stiffness, bilateral weakness of the legs worse on the left, brisk reflexes, and a wide-based gait. MRI of the brain shows multiple large, fluffy, poorly marginated lesions in the white matter of both hemispheres, the cerebellum, and the thalami, all of similar age and all enhancing; similar lesions are seen in the spinal cord. Laboratory studies are shown.',
 labs:[['CSF leukocytes','42/mm3, lymphocytes'],['CSF protein','58 mg/dL (15-45)'],['CSF glucose','60 mg/dL'],['CSF oligoclonal bands','Absent'],['CSF HSV PCR','Negative'],['CSF enterovirus PCR','Negative'],['Serum MOG antibody','Positive'],['Serum aquaporin-4 IgG','Negative'],['Blood culture','No growth'],['Leukocyte count','11,200/mm3 (5,500-15,500)']],
 ask:'Which statement best describes this condition?',
 c:[
  ['It is neuromyelitis optica', 'Aquaporin-4 IgG is negative, and there is no optic neuritis.'],
  ['It is acute disseminated encephalomyelitis, a monophasic immune-mediated demyelination that follows an infection or vaccination, with encephalopathy and lesions all of the same age', 'Correct. ADEM usually affects children 1 to 3 weeks after a viral infection, likely through molecular mimicry with myelin antigens (MOG antibodies are often present). It causes multifocal neurologic deficits with encephalopathy (required for diagnosis), large poorly marginated white and deep gray matter lesions that are all the same age, and often no oligoclonal bands. It is usually monophasic and treated with high-dose steroids, with IVIG or plasma exchange if needed. MS, in contrast, has lesions separated in time and space, usually without encephalopathy, and oligoclonal bands.'],
  ['It is progressive multifocal leukoencephalopathy', 'PML occurs in immunosuppressed people without encephalopathic fever after infection.'],
  ['It is subacute sclerosing panencephalitis from measles', 'SSPE appears years after measles, and she is vaccinated.'],
  ['It is herpes simplex encephalitis', 'HSV PCR is negative, and HSV causes temporal lobe necrosis, not disseminated demyelination.'],
  ['It is a brain abscess from bacterial spread', 'Lesions are multiple, symmetric, demyelinating, and cultures are negative.'],
  ['It is the first attack of multiple sclerosis', 'Encephalopathy, simultaneous large lesions, and absent oligoclonal bands favor ADEM.']
 ], a:1,
 k:'ADEM: monophasic post-infectious demyelination in children with encephalopathy and multifocal lesions of the same age (often MOG antibody), usually without oligoclonal bands; treat with steroids.'
},
{
 id:'ne194', s:'Neurology', d:'Pharmacology',
 q:'A 31-year-old woman with relapsing-remitting multiple sclerosis comes to the clinic to discuss changing therapy. She has had two relapses in the past year while taking interferon beta, which also gave her flu-like symptoms after each injection. MRI shows four new enhancing lesions. She has no other medical problems and uses an intrauterine device for contraception. Temperature is 36.8 C, pulse 72/min, and blood pressure 116/72 mm Hg. Neurologic examination shows mild right leg weakness and an internuclear ophthalmoplegia. The neurologist recommends a monthly infusion of a monoclonal antibody that prevents lymphocytes from entering the brain, but first orders a blood test because of the risk of a specific brain infection. Laboratory studies are shown.',
 labs:[['JC virus antibody','Negative'],['Hepatitis B surface antigen','Negative'],['Interferon-gamma release assay','Negative'],['Leukocyte count','5,800/mm3 (4,500-11,000)'],['Lymphocyte count','1,600/mm3 (1,000-4,800)'],['ALT','22 U/L (10-40)'],['Neutralizing antibodies to interferon beta','Positive'],['MRI brain','Four new gadolinium-enhancing lesions'],['hCG','Negative'],['Varicella IgG','Positive']],
 ask:'Which statement best describes how the planned drug works?',
 c:[
  ['Natalizumab binds alpha-4 integrin on lymphocytes and blocks their adhesion to VCAM-1 on brain endothelium, preventing entry into the CNS; it carries a risk of progressive multifocal leukoencephalopathy', 'Correct. Activated lymphocytes use alpha-4 beta-1 integrin (VLA-4) to bind VCAM-1 on blood-brain barrier endothelium before migrating into the CNS. Natalizumab blocks this step and is highly effective in relapsing MS, but reduced CNS immune surveillance allows JC virus reactivation and PML; risk rises with JC antibody positivity, prior immunosuppressants, and longer treatment. Interferon beta reduces relapses modestly by shifting cytokines and reducing T-cell migration; flu-like symptoms and neutralizing antibodies limit it.'],
  ['It is a random polymer resembling myelin basic protein', 'Glatiramer acetate acts as a decoy for myelin-reactive T cells.'],
  ['It depletes CD20-positive B cells', 'Ocrelizumab and ofatumumab deplete B cells; they are infusions but do not target integrins.'],
  ['It activates the Nrf2 antioxidant pathway', 'Dimethyl fumarate acts this way.'],
  ['It depletes CD52-positive lymphocytes', 'Alemtuzumab targets CD52 and causes autoimmunity.'],
  ['It blocks sphingosine-1-phosphate receptors, trapping lymphocytes in lymph nodes', 'Fingolimod and siponimod are oral S1P modulators.'],
  ['It inhibits pyrimidine synthesis in proliferating lymphocytes', 'Teriflunomide inhibits dihydroorotate dehydrogenase.']
 ], a:0,
 k:'Natalizumab blocks alpha-4 integrin (VLA-4) binding to VCAM-1, stopping lymphocyte entry into the CNS; PML risk (JC virus) rises with JC antibody positivity and duration.'
},
{
 id:'ps112', s:'Psychiatry', d:'Behavioral science',
 q:'A 44-year-old man is referred to a sleep laboratory for insomnia. For 2 months he has woken at 4 AM every day and cannot fall back asleep. He feels sad most of the day, has lost interest in fishing and his children, has lost 5 kg without trying, has trouble concentrating at work, and feels guilty and worthless. He has no thoughts of suicide. He does not drink alcohol or use drugs, and his partner has not noticed snoring or pauses in breathing. Temperature is 36.7 C, pulse 76/min, and blood pressure 124/78 mm Hg. He appears sad with slowed speech. Overnight polysomnography is performed and compared with normal values for his age. His symptoms began after his company was sold and his job changed. His family history includes depression in his mother. His appetite has decreased, and he has stopped exercising. The results are shown.',
 ex:[{t:'table',title:'Polysomnography results',head:['Measure','Patient','Normal for age'],rows:[['Sleep latency','28 min','10-20 min'],['REM latency','42 min','About 90 min'],['REM sleep','28% of sleep','20-25%'],['REM density (eye movements per minute)','High','Normal'],['N3 (slow-wave) sleep','4%','15-20%'],['Final awakening','4:05 AM','Usual 6:30 AM'],['Apnea-hypopnea index','2/h','Less than 5/h']]}],
 labs:[['TSH','2.1 microU/mL (0.5-4.5)'],['Hemoglobin','14.4 g/dL (13.5-17.5)'],['Glucose','92 mg/dL (70-99)'],['PHQ-9 score','19 (moderately severe)'],['Alcohol use','None'],['Periodic limb movements','None'],['Sleep efficiency','76%'],['Total sleep time','5.4 hours'],['Nighttime awakenings','6'],['Caffeine','One cup in the morning']],
 ask:'Which pattern of sleep changes is characteristic of his condition?',
 c:[
  ['Frequent apneas with oxygen desaturation', 'His apnea-hypopnea index is normal.'],
  ['Absence of REM sleep', 'REM is increased.'],
  ['Increased N1 sleep only, with otherwise normal architecture', 'The pattern involves REM and N3 changes.'],
  ['Delayed sleep phase with late awakening', 'He wakes early, not late.'],
  ['Sleep-onset REM periods within 5 minutes with cataplexy', 'This suggests narcolepsy; he has no cataplexy and REM latency is 42 minutes.'],
  ['Shortened REM latency, increased REM sleep and REM density, reduced slow-wave sleep, and early morning awakening', 'Correct. Major depressive disorder changes sleep architecture: REM sleep appears early (short REM latency), with more total REM and more eye movements, while N3 slow-wave sleep is reduced; sleep is fragmented with early morning awakening. Most antidepressants (SSRIs, TCAs, MAOIs) suppress REM sleep. Short REM latency also occurs in narcolepsy, where REM can begin within 15 minutes of sleep onset (sleep-onset REM periods), along with cataplexy and sleepiness.'],
  ['Increased slow-wave sleep and long REM latency', 'This is the opposite of depression.']
 ], a:5,
 k:'Depression: short REM latency, more REM and REM density, less N3, fragmented sleep with early morning awakening; antidepressants suppress REM.'
},
{
 id:'ps113', s:'Psychiatry', d:'Pharmacology',
 q:'A 70-year-old woman comes to the clinic because it takes her more than an hour to fall asleep most nights for 4 months. Once asleep, she sleeps until 6 AM and feels reasonably rested. She has tried sleep hygiene measures, including a regular schedule, no caffeine after noon, and no screens in bed, with some benefit. She fell last winter and fractured her wrist. She drinks a glass of wine on weekends. Her friend gave her a few of her own lorazepam tablets, which helped, but she worries about addiction and falls. She takes amlodipine for hypertension. Temperature is 36.6 C, pulse 70/min, and blood pressure 132/78 mm Hg. Examination is normal, including gait. Cognitive screening is normal. The physician prescribes a drug for sleep onset that acts on receptors in the suprachiasmatic nucleus and has no potential for abuse. She has no symptoms of depression or anxiety, no leg discomfort at night, and no snoring. She does not nap. Her husband died 2 years ago, and she lives alone. She has a cup of tea in the evening and reads in bed. She would like a drug that is safe for an older adult and will not make her unsteady. Laboratory studies are shown.',
 labs:[['TSH','1.9 microU/mL (0.5-4.5)'],['Ferritin','88 ng/mL (15-150)'],['Hemoglobin','13.2 g/dL (12.0-16.0)'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['ALT','18 U/L (10-40)'],['Sleep diary, sleep latency','70 minutes'],['Sleep diary, total sleep','6.5 hours'],['PHQ-9','3'],['GAD-7','4'],['Apnea risk screening','Low']],
 ask:'Which drug was most likely prescribed?',
 c:[
  ['Suvorexant, an orexin receptor antagonist', 'Suvorexant acts on orexin receptors in the lateral hypothalamus pathway, not melatonin receptors, and is a scheduled drug.'],
  ['Doxepin at low dose, an H1 antagonist', 'Low-dose doxepin is used for sleep maintenance, not onset, and acts on H1 receptors.'],
  ['Trazodone, a 5-HT2A antagonist', 'Trazodone is used off-label and causes orthostasis and priapism.'],
  ['Zolpidem, a GABA-A receptor modulator at the alpha-1 subunit', 'Zolpidem is a Z-drug with fall risk and complex sleep behaviors and is scheduled.'],
  ['Temazepam, a benzodiazepine', 'Benzodiazepines carry dependence and fall risk.'],
  ['Ramelteon, an agonist at MT1 and MT2 melatonin receptors in the suprachiasmatic nucleus', 'Correct. Melatonin from the pineal gland is released in darkness and acts on MT1 (reduces SCN firing, promoting sleep onset) and MT2 (shifts circadian phase) receptors in the suprachiasmatic nucleus. Ramelteon (and tasimelteon) are MT1/MT2 agonists that shorten sleep latency without dependence, withdrawal, or abuse potential, and with little impairment of gait, making them suitable for older adults with sleep-onset insomnia. It is metabolized by CYP1A2, so fluvoxamine should be avoided. Benzodiazepines and Z-drugs increase falls and confusion in older adults.'],
  ['Diphenhydramine, an H1 antagonist', 'Diphenhydramine is anticholinergic and on the Beers list.']
 ], a:5,
 k:'Ramelteon is an MT1/MT2 melatonin receptor agonist (suprachiasmatic nucleus) for sleep-onset insomnia without abuse potential; preferred over benzodiazepines in older adults.'
},
{
 id:'ps114', s:'Psychiatry', d:'Pathology',
 q:'A 5-year-old girl is brought to the clinic by her parents because her kindergarten teacher reports that she has not spoken a single word at school since starting 5 months ago. She communicates with classmates by pointing and nodding and has made one friend with whom she plays without speaking. At home she talks freely and in full sentences with her parents and siblings, sings songs, and tells long stories, but she becomes silent when relatives or neighbors visit. Her hearing and language milestones were normal. She is described as shy and slow to warm up. Her mother had social anxiety as a teenager. Temperature is 36.7 C, pulse 96/min. During the visit she hides behind her mother, avoids eye contact with the physician, and does not speak, although she whispers to her mother when she thinks the physician is not listening. A home video shows her speaking with normal articulation and vocabulary. Her preschool teachers last year described the same pattern. She eats and sleeps well and has no repetitive behaviors or unusual interests. There have been no major stressors at home. Her language at home is normal for age. Results of testing are shown.',
 labs:[['Hearing screen','Normal'],['Speech articulation (home video)','Normal'],['Expressive vocabulary at home','Age appropriate'],['Receptive language testing (nonverbal responses)','Normal'],['Social reciprocity at home','Normal'],['Restricted or repetitive behaviors','None'],['Duration','5 months'],['Language spoken at home','English, same as school'],['Developmental milestones','Normal'],['TSH','2.2 microU/mL (0.7-6.0)']],
 ask:'Which diagnosis best fits, and what is the recommended first-line treatment?',
 c:[
  ['Expressive language disorder; begin speech therapy', 'Her language at home is normal.'],
  ['Autism spectrum disorder; begin applied behavior analysis for social deficits', 'She has normal social reciprocity and no restricted behaviors at home.'],
  ['Reactive attachment disorder; place in foster care', 'She has secure family relationships.'],
  ['Hearing loss; refer for audiology and hearing aids', 'Hearing is normal.'],
  ['Conversion disorder; reassure and wait', 'The selective pattern and anxiety point to selective mutism.'],
  ['Oppositional defiant disorder; begin parent management training', 'She is not defiant; she is anxious.'],
  ['Selective mutism, an anxiety disorder; treat with behavioral therapy that gradually increases speaking demands, with an SSRI if needed', 'Correct. Selective mutism is a consistent failure to speak in specific social situations where speech is expected (school) despite speaking in others (home), lasting at least 1 month (not just the first month of school), not explained by a language disorder, unfamiliarity with the language, or autism. It is closely linked to social anxiety and behavioral inhibition. Treatment is behavioral (stimulus fading, shaping, contingency management) and cognitive behavioral therapy; SSRIs such as fluoxetine are added for severe or persistent cases.']
 ], a:6,
 k:'Selective mutism: consistent failure to speak in specific settings (school) despite normal speech elsewhere, for at least 1 month; an anxiety disorder treated with behavioral therapy and SSRIs if needed.'
},
{
 id:'ps115', s:'Psychiatry', d:'Behavioral science',
 q:'A 42-year-old man is evaluated for 2 years of irritability, depressed mood, and impulsive outbursts, followed over the past year by restless, jerky, dance-like movements of his face, hands, and trunk that he cannot suppress. He has become disorganized at work and was recently fired. His father developed similar symptoms in his 40s and died in a nursing home, and his paternal grandmother was "never right in her later years." Temperature is 36.8 C, pulse 78/min, and blood pressure 124/80 mm Hg. He has frequent brief involuntary movements of the face and fingers, motor impersistence when sustaining tongue protrusion, and slowed saccades. He scores poorly on tests of planning and set shifting. MRI shows atrophy of the caudate nuclei with enlarged frontal horns. Genetic testing shows an expanded CAG repeat in HTT. He has two children, ages 16 and 19, and his sister, age 38, has no symptoms. He drinks alcohol only rarely and has no history of head injury. He was not exposed to antipsychotic drugs. He has lost 7 kg over the past year despite eating well. His wife asks whether their children could develop the same illness and at what age. Laboratory studies are shown.',
 labs:[['HTT CAG repeat length','44 (normal less than 27)'],['TSH','2.0 microU/mL (0.5-4.5)'],['Ceruloplasmin','Normal'],['Smear for acanthocytes','None'],['Calcium','9.4 mg/dL (8.4-10.2)'],['Glucose','92 mg/dL (70-99)'],['MRI','Caudate atrophy, boxcar ventricles'],['PHQ-9','14'],['Cognitive testing','Executive dysfunction'],['Father','Similar illness, onset 46']],
 ask:'Which pattern of neurotransmitter change is characteristic of this disorder?',
 c:[
  ['Decreased norepinephrine in the locus coeruleus alone', 'This is not the main change in Huntington disease.'],
  ['Increased serotonin and norepinephrine', 'This is not the Huntington pattern.'],
  ['Decreased dopamine in the substantia nigra with increased acetylcholine', 'This is the Parkinson disease pattern.'],
  ['Decreased acetylcholine in the nucleus basalis of Meynert alone', 'This is characteristic of Alzheimer disease.'],
  ['Decreased GABA and acetylcholine with relatively increased dopamine activity in the striatum', 'Correct. Huntington disease (autosomal dominant CAG expansion in HTT, anticipation especially with paternal transmission) causes loss of GABAergic medium spiny neurons in the caudate and putamen, particularly the indirect pathway, with loss of cholinergic interneurons. Reduced GABA and ACh with relatively unopposed dopamine produces chorea. NMDA-mediated excitotoxicity may contribute. Dopamine-depleting drugs (tetrabenazine, deutetrabenazine, VMAT2 inhibitors) or antipsychotics reduce chorea. Other patterns: Alzheimer (low ACh), Parkinson (low dopamine), depression (low serotonin, norepinephrine), anxiety (low GABA, serotonin; high NE), schizophrenia (high mesolimbic dopamine).'],
  ['Increased GABA and acetylcholine with decreased dopamine', 'This is the reverse of the Huntington pattern.'],
  ['Increased glutamate release causing reduced dopamine', 'Excitotoxicity may contribute, but dopamine activity is relatively increased.']
 ], a:4,
 k:'Huntington disease: loss of striatal GABAergic (indirect pathway) and cholinergic neurons, so GABA and ACh fall with relatively high dopamine; VMAT2 inhibitors reduce chorea.'
},
{
 id:'ps116', s:'Psychiatry', d:'Pharmacology',
 q:'A 55-year-old woman comes to the clinic because of trouble staying asleep for 6 months. She falls asleep easily but wakes at 2 AM and lies awake for 2 hours most nights. Cognitive behavioral therapy for insomnia helped partly. She does not snore. She takes no other medications. She asks for a sleep medicine that works differently from the benzodiazepines her mother became dependent on. Temperature is 36.8 C, pulse 72/min, and blood pressure 126/80 mm Hg. Examination is normal. The physician considers prescribing a drug that blocks receptors for a hypothalamic neuropeptide that promotes wakefulness, but first asks about a history that would make this drug inappropriate. Laboratory studies are shown.',
 labs:[['TSH','2.2 microU/mL (0.5-4.5)'],['Hemoglobin','13.1 g/dL (12.0-16.0)'],['Ferritin','64 ng/mL (15-150)'],['ALT','20 U/L (10-40)'],['Creatinine','0.8 mg/dL (0.6-1.2)'],['Sleep diary, wake after sleep onset','110 minutes'],['Sleep diary, sleep latency','12 minutes'],['PHQ-9','4'],['Epworth Sleepiness Scale','6 (normal)'],['STOP-BANG','1 (low risk)']],
 ask:'Which history is a contraindication to this drug, and why?',
 c:[
  ['Asthma, because the drug blocks beta-2 receptors', 'Orexin antagonists do not affect beta receptors.'],
  ['Restless legs syndrome, because the drug blocks dopamine', 'Orexin antagonists do not block dopamine receptors.'],
  ['Depression, because the drug depletes serotonin', 'It does not deplete serotonin.'],
  ['Narcolepsy, because suvorexant blocks orexin receptors and narcolepsy with cataplexy is caused by loss of orexin-producing neurons', 'Correct. Orexin (hypocretin) neurons in the lateral hypothalamus promote wakefulness by activating monoaminergic and cholinergic arousal centers and stabilize transitions between sleep and wake. Suvorexant, lemborexant, and daridorexant are dual orexin receptor antagonists that help sleep onset and maintenance. Narcolepsy type 1 results from autoimmune loss of orexin neurons (low CSF hypocretin), so blocking orexin is contraindicated. Side effects include next-day sleepiness, sleep paralysis, and hypnagogic hallucinations. These drugs are Schedule IV.'],
  ['Glaucoma, because the drug is strongly anticholinergic', 'Anticholinergic effects are typical of diphenhydramine and TCAs.'],
  ['Prior use of melatonin', 'Melatonin use is not a contraindication.'],
  ['Hypertension, because the drug raises blood pressure', 'This is not a typical effect.']
 ], a:3,
 k:'Suvorexant and other dual orexin receptor antagonists treat insomnia; they are contraindicated in narcolepsy (loss of orexin neurons) and can cause sleepiness, sleep paralysis, and hallucinations.'
},
{
 id:'ps117', s:'Psychiatry', d:'Pathology',
 q:'A 23-year-old graduate student comes to the clinic because she spends 4 to 5 hours a day washing her hands and checking that her stove, door locks, and windows are secure. She has intrusive worries that she will contaminate others with germs or cause a fire that kills her roommates. She knows these fears are excessive and wishes she could stop, but she feels intense anxiety until she completes the washing or checking a set number of times. Her hands are raw and cracked. She has fallen behind in her research. She has no hallucinations, and her mood is anxious but not depressed. She has never been treated. Temperature is 36.8 C, pulse 82/min, and blood pressure 118/74 mm Hg. The skin of both hands is red, scaly, and fissured. Laboratory studies and screening results are shown.',
 labs:[['Yale-Brown Obsessive Compulsive Scale','28 (severe)'],['Insight','Good (recognizes fears as excessive)'],['PHQ-9','8'],['Tic history','None'],['Body dysmorphic concerns','None'],['TSH','1.8 microU/mL (0.5-4.5)'],['Hemoglobin','13.0 g/dL (12.0-16.0)'],['Urine drug screen','Negative'],['hCG','Negative'],['Hand examination','Irritant dermatitis']],
 ask:'Which is the most appropriate initial treatment?',
 c:[
  ['Cognitive behavioral therapy with exposure and response prevention, combined with an SSRI at a higher dose than used for depression', 'Correct. Obsessive-compulsive disorder involves obsessions (intrusive, unwanted thoughts) that cause anxiety and compulsions (repetitive behaviors or mental acts) that reduce it; insight varies, and symptoms are ego-dystonic. First-line treatment is exposure and response prevention, in which the patient faces the feared trigger and refrains from the compulsion, and/or an SSRI, often at higher doses and for longer (8 to 12 weeks) than for depression. Clomipramine is an alternative. Augmentation with an antipsychotic, or deep brain stimulation, is reserved for resistant cases. OCD is linked to cortico-striato-thalamo-cortical circuits.'],
  ['Lithium', 'Lithium is not a treatment for OCD.'],
  ['A benzodiazepine taken whenever she feels the urge to wash', 'Benzodiazepines are not effective for OCD and carry dependence risk.'],
  ['An antipsychotic as monotherapy', 'Antipsychotics are used only as augmentation in resistant OCD.'],
  ['Bupropion', 'Bupropion is not effective for OCD.'],
  ['Reassurance that her hands are clean each time she asks', 'Reassurance acts as a compulsion and maintains the cycle.'],
  ['Psychodynamic therapy focusing on childhood conflict', 'This is not first-line for OCD.']
 ], a:0,
 k:'OCD: ego-dystonic obsessions and anxiety-reducing compulsions; first-line treatment is exposure and response prevention and/or high-dose SSRI (clomipramine alternative).'
},
{
 id:'ps118', s:'Psychiatry', d:'Behavioral science',
 q:'A 9-year-old boy is evaluated because of struggles at school. His teacher says he has trouble following multi-step directions and is behind his classmates in reading and math. He was born at 34 weeks and had mild delays in speech. He has friends and plays soccer. Hearing and vision screens are normal. A psychologist administers a standardized intelligence test with subtests of verbal comprehension, perceptual reasoning, working memory, and processing speed. The test is normed so that scores in the population are normally distributed with a fixed mean and standard deviation. His full-scale score is 70, and adaptive functioning assessments show limitations in academic skills and independent self-care compared with peers. The results are shown.',
 labs:[['Full-scale IQ','70'],['Verbal comprehension index','72'],['Perceptual reasoning index','74'],['Working memory index','68'],['Processing speed index','71'],['Adaptive behavior composite','Below average (deficits in conceptual and practical domains)'],['Hearing screen','Normal'],['Vision screen','Normal'],['Fragile X testing','Negative'],['Chromosomal microarray','Normal']],
 ask:'Which statement best interprets his full-scale score?',
 c:[
  ['IQ scores change greatly from year to year in school-aged children', 'IQ is relatively stable after early childhood.'],
  ['IQ tests have a mean of 50 and a standard deviation of 10', 'The mean is 100 and the SD is 15.'],
  ['His score is 2 standard deviations below the mean of 100 (SD 15), at about the 2nd percentile, which together with adaptive deficits is consistent with mild intellectual disability', 'Correct. Standardized intelligence tests (such as the Wechsler scales for children and adults) have a mean of 100 and a standard deviation of 15. A score of 70 is 2 SD below the mean, at about the 2nd percentile. Intellectual disability requires deficits in intellectual function (usually IQ about 70 or lower, allowing for measurement error) and in adaptive function, with onset during development; severity is based on adaptive function. IQ is fairly stable after early childhood and correlates with school performance.'],
  ['His score shows a specific learning disorder rather than global impairment', 'All indices are similarly low, pointing to global impairment.'],
  ['IQ alone, without adaptive function, is enough to diagnose intellectual disability', 'Adaptive deficits are also required.'],
  ['His score is 1 standard deviation below the mean, which is average', 'One SD below the mean is 85.'],
  ['His score is at the 16th percentile', 'The 16th percentile corresponds to about 85.']
 ], a:2,
 k:'IQ tests: mean 100, SD 15; a score of 70 is 2 SD below (about the 2nd percentile); intellectual disability requires both low IQ and adaptive deficits with developmental onset.'
},
{
 id:'ms147', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 61-year-old woman comes to the clinic to discuss treatment for osteoporosis. A bone density scan shows a T-score of -2.6 at the lumbar spine and -1.8 at the femoral neck. She had a vertebral compression fracture found incidentally on a chest radiograph. She went through menopause at 50 and still has frequent hot flashes. Her sister had breast cancer at 55. She has no history of blood clots, stroke, or liver disease, and she has severe esophageal reflux that makes her unable to take oral bisphosphonates. Temperature is 36.7 C, pulse 72/min, and blood pressure 126/78 mm Hg. Examination shows mild thoracic kyphosis. The physician discusses an oral drug that acts as an estrogen agonist in bone but an antagonist in breast and uterus, and explains its expected benefits and drawbacks. Laboratory studies are shown.',
 labs:[['T-score, lumbar spine','-2.6'],['T-score, femoral neck','-1.8'],['Calcium','9.5 mg/dL (8.4-10.2)'],['25-hydroxyvitamin D','36 ng/mL (30-100)'],['Creatinine','0.8 mg/dL (0.6-1.2)'],['Alkaline phosphatase','88 U/L (40-120)'],['TSH','2.0 microU/mL (0.5-4.5)'],['PTH','42 pg/mL (10-65)'],['Spine radiograph','T12 compression fracture'],['Mammogram','Normal']],
 ask:'Which statement about the planned drug is most accurate?',
 c:[
  ['Raloxifene works by binding RANKL', 'Denosumab is the RANKL antibody.'],
  ['Raloxifene lowers vertebral fracture and invasive breast cancer risk but has not been shown to reduce hip fractures, and it can worsen hot flashes and raise the risk of venous clots', 'Correct. Raloxifene is a selective estrogen receptor modulator: an agonist in bone (reduces osteoclast activity) and an antagonist in breast and endometrium (no endometrial cancer risk, unlike tamoxifen). It reduces vertebral fractures and estrogen receptor-positive invasive breast cancer, but not hip or nonvertebral fractures. Side effects include hot flashes, leg cramps, and venous thromboembolism; it is avoided in women with prior clots. It fits a younger postmenopausal woman with mainly spine osteoporosis and breast cancer risk.'],
  ['Raloxifene is an anabolic drug that builds new bone', 'It is antiresorptive; teriparatide and abaloparatide are anabolic.'],
  ['Raloxifene increases endometrial cancer risk like tamoxifen', 'Raloxifene is an antagonist in the endometrium.'],
  ['Raloxifene lowers the risk of venous thromboembolism', 'SERMs raise VTE risk.'],
  ['Raloxifene reduces hip fractures more than bisphosphonates', 'Raloxifene has not been shown to reduce hip fractures.'],
  ['Raloxifene relieves hot flashes', 'Raloxifene can worsen hot flashes.']
 ], a:1,
 k:'Raloxifene (SERM): bone agonist, breast and uterine antagonist; reduces vertebral (not hip) fractures and invasive ER-positive breast cancer; causes hot flashes and VTE.'
},
{
 id:'ms148', s:'Musculoskeletal', d:'Microbiology',
 q:'A 34-year-old woman who teaches first grade comes to the clinic because of pain and stiffness in both hands, wrists, and knees for 10 days. The stiffness lasts about an hour in the morning. Three weeks ago several children in her class had bright red cheeks followed by a lacy rash on their arms, and she had a few days of mild fever, headache, and muscle aches. She has no history of joint problems. Temperature is 37.1 C, pulse 78/min, and blood pressure 118/74 mm Hg. There is mild swelling and tenderness of the metacarpophalangeal and proximal interphalangeal joints of both hands and both wrists. There is a faint lacy rash on her thighs. There are no nodules or deformities. She is worried that she has rheumatoid arthritis like her aunt. Laboratory studies are shown.',
 labs:[['Parvovirus B19 IgM','Positive'],['Parvovirus B19 IgG','Positive'],['Rheumatoid factor','Weakly positive (low titer)'],['Anti-CCP antibodies','Negative'],['ESR','28 mm/h (0-20)'],['CRP','12 mg/L (less than 10)'],['Hemoglobin','12.1 g/dL (12.0-16.0)'],['Reticulocyte count','0.6%'],['ANA','Negative'],['Hand radiographs','No erosions']],
 ask:'Which statement best describes the likely course and management of her arthritis?',
 c:[
  ['It is early rheumatoid arthritis that requires methotrexate now', 'Anti-CCP is negative and there is clear recent parvovirus infection.'],
  ['It is reactive arthritis that affects the large joints of the legs', 'Reactive arthritis is asymmetric, follows GI or GU infection, and involves large leg joints.'],
  ['It is gout affecting multiple joints', 'Gout would show crystals and is unlikely in this pattern.'],
  ['It will cause erosive joint damage without antiviral treatment', 'Parvovirus arthritis does not cause erosions, and there is no antiviral therapy.'],
  ['It is lupus arthritis requiring hydroxychloroquine', 'ANA is negative.'],
  ['It is septic arthritis requiring joint aspiration and antibiotics', 'Polyarticular symmetric involvement after a viral illness without high fever is not septic arthritis.'],
  ['It is a viral arthritis from parvovirus B19 that usually resolves within weeks without joint damage; treat symptoms with NSAIDs', 'Correct. In adults, especially women, parvovirus B19 often causes acute symmetric polyarthritis of the small joints of the hands, wrists, and knees, closely mimicking rheumatoid arthritis, sometimes with transient low-titer rheumatoid factor. It is thought to be immune complex mediated, coinciding with antibody production. It is self-limited (weeks, occasionally months) and does not cause erosions. Anti-CCP antibodies are specific for RA and are negative here. Positive parvovirus IgM confirms recent infection. Pregnant contacts need counseling because of fetal hydrops risk.']
 ], a:6,
 k:'Parvovirus B19 in adults (especially women) causes acute symmetric small-joint polyarthritis mimicking RA (sometimes low-titer RF) that resolves without erosions; anti-CCP is negative.'
},
{
 id:'ms149', s:'Musculoskeletal', d:'Anatomy',
 q:'A 26-year-old man comes to the emergency department after cutting his right palm on a broken glass while washing dishes. The cut is a 2-cm laceration over the base of the thumb at the thenar eminence, just distal to the wrist crease. He has no numbness of his fingers. Temperature is 36.8 C, pulse 84/min, and blood pressure 126/80 mm Hg. Bleeding is controlled with pressure. He can flex all finger joints, including the thumb interphalangeal joint, against resistance. He can adduct the thumb normally and spread and close his fingers. Sensation over the palmar surfaces of the thumb, index, and middle fingers is normal. However, he cannot bring the pad of his thumb to touch the pad of his little finger, and when asked to raise his thumb straight up from the palm, it is weak. He is right-handed and works as a guitar teacher. He has no history of hand injury or arthritis, and he takes no medications. His tetanus immunization is up to date. The laceration does not appear to involve the flexor tendons on exploration under local anesthesia. The surgeon notes that the wound lies over the course of a small nerve branch that curves back toward the thenar muscles. Laboratory and examination findings are shown.',
 labs:[['Thumb opposition','Absent'],['Thumb abduction (palmar)','Weak'],['Thumb adduction','Normal'],['Thumb interphalangeal flexion','Normal'],['Finger abduction and adduction','Normal'],['Sensation, lateral 3.5 digits','Normal'],['Sensation, palm over thenar eminence','Normal'],['Hypothenar muscle function','Normal'],['Radiograph of hand','No fracture or foreign body'],['Hemoglobin','14.8 g/dL (13.5-17.5)']],
 ask:'Which nerve has most likely been injured?',
 c:[
  ['The posterior interosseous nerve', 'This supplies wrist and finger extensors.'],
  ['The anterior interosseous nerve', 'AIN injury weakens flexor pollicis longus (thumb IP flexion), which is normal.'],
  ['The deep branch of the ulnar nerve', 'This supplies adductor pollicis and the interossei, which work normally.'],
  ['The recurrent (motor) branch of the median nerve', 'Correct. After passing through the carpal tunnel, the median nerve gives off its recurrent (thenar motor) branch, which curves back superficially into the thenar muscles (abductor pollicis brevis, opponens pollicis, superficial head of flexor pollicis brevis). Because it lies just under the skin, a superficial cut at the thenar eminence can sever it, causing loss of opposition and palmar abduction with normal sensation (digital sensory branches and the palmar cutaneous branch are spared). Thumb adduction (adductor pollicis) and interossei are ulnar-innervated; flexor pollicis longus is innervated by the anterior interosseous branch.'],
  ['The main trunk of the median nerve at the elbow', 'This would cause forearm flexor weakness and sensory loss.'],
  ['The superficial branch of the radial nerve', 'This is sensory to the dorsal hand.'],
  ['The palmar cutaneous branch of the median nerve', 'This is sensory to the central palm and is intact.']
 ], a:3,
 k:'The recurrent branch of the median nerve lies superficially at the thenar eminence; cutting it causes loss of thumb opposition and abduction with normal sensation.'
},
{
 id:'ms150', s:'Musculoskeletal', d:'Histology',
 q:'A 2-year-old boy is evaluated for bowed legs and delayed walking. He was exclusively breastfed until 18 months without supplements and eats a limited diet with little dairy. He has dark skin and spends most of his time indoors. Temperature is 36.8 C, pulse 112/min. He has widened wrists, bowing of both legs, a row of bead-like swellings along both sides of the chest, and frontal bossing. A radiograph of the wrist shows wide, frayed, cupped metaphyses of the radius and ulna. A bone biopsy from a teaching archive of a similar case shows the growth plate with normal resting and proliferative zones but a greatly expanded, disorganized zone of large swollen cells that extends far into the metaphysis, with little calcified cartilage at its base and thick seams of unmineralized osteoid on trabeculae. He has had no fractures and no seizures. His older sister, who was formula fed, has no similar problems. His mother also had little sun exposure during pregnancy and took no prenatal vitamins. He has some dental delay, with only 8 teeth. His muscle tone is low, and he has a waddling gait when he walks with support. The pediatrician starts treatment and plans repeat radiographs in 3 months. Laboratory studies are shown.',
 labs:[['Calcium','8.6 mg/dL (8.8-10.8)'],['Phosphate','2.9 mg/dL (4.5-6.5)'],['Alkaline phosphatase','1,450 U/L (150-420)'],['25-hydroxyvitamin D','6 ng/mL (30-100)'],['1,25-dihydroxyvitamin D','Normal'],['PTH','188 pg/mL (10-65)'],['Creatinine','0.3 mg/dL (0.2-0.4)'],['Urine phosphate','High'],['Wrist radiograph','Cupped, frayed metaphyses'],['Hemoglobin','10.6 g/dL (10.5-13.5)']],
 ask:'Failure of which step at the growth plate best explains the expanded zone seen in this disorder?',
 c:[
  ['Fusion of the epiphyseal plate', 'The plate is open and widened.'],
  ['Production of type II collagen by resting chondrocytes', 'Collagen production is not the defect here.'],
  ['Mineralization of the cartilage matrix in the zone of hypertrophy (provisional calcification), which normally signals apoptosis of hypertrophic chondrocytes and vascular invasion', 'Correct. The growth plate has a resting zone, a proliferative zone (stacked columns of dividing chondrocytes), a hypertrophic zone (enlarging chondrocytes that make type X collagen and mineralize the matrix), and a zone of provisional calcification where calcified cartilage is invaded by vessels and replaced with bone. In rickets, low phosphate (from vitamin D deficiency and secondary hyperparathyroidism) prevents hypertrophic chondrocyte apoptosis and matrix mineralization, so the hypertrophic zone expands and becomes disorganized, producing widened, cupped, frayed metaphyses and rachitic rosary.'],
  ['Osteoclast resorption of mineralized bone', 'Osteoclasts are not the primary defect; in osteopetrosis they fail.'],
  ['Osteoblast synthesis of osteoid', 'Osteoid is made in excess but not mineralized.'],
  ['Proliferation of chondrocytes in the proliferative zone', 'Proliferation is reduced in achondroplasia (FGFR3), not in rickets.'],
  ['Slipping of the epiphysis through the hypertrophic zone', 'This is SCFE, a mechanical problem in adolescents.']
 ], a:2,
 k:'Growth plate zones: resting, proliferative, hypertrophic, provisional calcification; in rickets low phosphate blocks hypertrophic chondrocyte apoptosis and matrix mineralization, expanding the hypertrophic zone.'
},
{
 id:'ms151', s:'Musculoskeletal', d:'Pathology',
 q:'An 8-year-old girl is brought to the clinic because of a limp and pain in her left knee for 6 weeks. She has had no injury. Her parents say she has always been the shortest in her class and has grown only 2 cm in the past year. She is often tired, feels cold, and has constipation. Her school performance has declined. Temperature is 36.3 C, pulse 62/min, and blood pressure 98/64 mm Hg. Her height is below the 3rd percentile and her weight is at the 50th percentile. Her skin is dry, and reflexes show delayed relaxation. Examination of the knee is normal, but internal rotation of the left hip is limited and painful, and the thigh rotates outward when the hip is flexed. Hip radiographs show posterior and medial displacement of the left femoral epiphysis relative to the neck. Bone age is delayed by 3 years. She was born at term and grew along the 50th percentile until age 4. She has had no fractures or prior hip problems. Her mother has hypothyroidism. She has no headaches or visual changes. The orthopedic surgeon plans pinning of the hip and asks the pediatrician to evaluate the underlying cause. Laboratory studies are shown.',
 labs:[['TSH','86 microU/mL (0.7-6.0)'],['Free T4','0.3 ng/dL (0.9-1.7)'],['Thyroid peroxidase antibodies','Positive'],['IGF-1','Low for age'],['Cholesterol, total','248 mg/dL (less than 170)'],['Calcium','9.6 mg/dL (8.8-10.8)'],['Phosphate','4.8 mg/dL (4.5-6.5)'],['Creatinine','0.4 mg/dL (0.3-0.7)'],['Bone age','5 years (chronologic 8)'],['Hip radiograph','Left slipped capital femoral epiphysis']],
 ask:'Which feature of her presentation most strongly calls for an endocrine evaluation?',
 c:[
  ['Knee pain with a normal knee examination', 'Referred knee pain is typical of any SCFE and does not point to an endocrine cause.'],
  ['Absence of trauma', 'Most SCFE occurs without major trauma.'],
  ['Limited internal rotation of the hip', 'This is a typical sign of SCFE regardless of cause.'],
  ['Normal calcium and phosphate', 'These argue against renal osteodystrophy but do not prompt testing.'],
  ['Slipped capital femoral epiphysis in a child under 10 years old with short stature and slow growth', 'Correct. SCFE usually occurs in obese adolescents during the growth spurt, when the physis is weakened through the hypertrophic zone. Atypical SCFE (age under 10 or over 16, short or thin, or bilateral) suggests an endocrine cause: hypothyroidism, growth hormone deficiency or treatment, hypogonadism, or renal osteodystrophy. Hypothyroidism leaves the physis open and wide, with delayed bone age. Knee pain is referred from the hip through the obturator nerve. Treatment is in situ screw fixation and correcting the underlying condition, with close watch on the other hip.'],
  ['Obligate external rotation with hip flexion', 'This is a classic sign of SCFE of any cause.'],
  ['Female sex', 'SCFE is more common in boys, but sex alone does not indicate an endocrine cause.']
 ], a:4,
 k:'SCFE outside the usual profile (under 10, short/thin, bilateral, slow growth) calls for endocrine testing, especially hypothyroidism and growth hormone problems; knee pain is referred from the hip.'
},
{
 id:'ms152', s:'Musculoskeletal', d:'Pharmacology',
 q:'A 72-year-old woman with severe osteoporosis comes to the clinic after a second vertebral fracture despite 5 years of alendronate. Her T-score at the spine is -3.4. She has no history of cancer, radiation, or Paget disease, and her alkaline phosphatase is normal. The endocrinologist recommends daily subcutaneous injections of a peptide that is identical to the first 34 amino acids of a hormone she already makes, which normally raises blood calcium. She asks how a hormone that causes bone loss in people with a parathyroid tumor could build bone. Temperature is 36.6 C, pulse 70/min, and blood pressure 128/76 mm Hg. Examination shows kyphosis and tenderness over the lower thoracic spine. Laboratory studies are shown.',
 labs:[['Calcium','9.3 mg/dL (8.4-10.2)'],['25-hydroxyvitamin D','42 ng/mL (30-100)'],['PTH','38 pg/mL (10-65)'],['Alkaline phosphatase','74 U/L (40-120)'],['Creatinine','0.8 mg/dL (0.6-1.2)'],['T-score, lumbar spine','-3.4'],['T-score, total hip','-2.9'],['P1NP after 3 months of treatment','Rising'],['Calcium 4 hours after dose','Transiently 10.4 mg/dL'],['Prior treatment','Alendronate for 5 years']],
 ask:'Which mechanism best explains why this drug builds bone?',
 c:[
  ['It is converted to calcitriol, which mineralizes bone', 'PTH stimulates calcitriol formation, but this is not the anabolic mechanism.'],
  ['Brief daily peaks of PTH activity stimulate osteoblast formation and survival more than they stimulate osteoclasts, whereas continuously high PTH favors RANKL-driven resorption', 'Correct. Teriparatide (PTH 1-34) given intermittently produces short peaks that activate PTH1 receptors on osteoblast-lineage cells, increasing osteoblast numbers (reduced apoptosis, lower sclerostin, activation of lining cells), so bone formation exceeds resorption (the anabolic window). Continuous PTH, as in primary hyperparathyroidism, raises RANKL and lowers OPG, favoring osteoclastic resorption. Teriparatide and abaloparatide (PTHrP analog) reduce vertebral and nonvertebral fractures. Side effects include transient hypercalcemia and orthostasis; it is avoided in those with high osteosarcoma risk (Paget disease, prior radiation, open epiphyses).'],
  ['It binds RANKL and prevents osteoclast formation', 'Denosumab binds RANKL.'],
  ['It lowers calcium, which stimulates bone formation', 'It transiently raises calcium.'],
  ['Continuous high PTH levels are anabolic', 'Continuous PTH is catabolic; intermittent dosing is anabolic.'],
  ['It directly inhibits osteoclasts like a bisphosphonate', 'It is anabolic; it does not inhibit osteoclasts directly.'],
  ['It inhibits sclerostin as an antibody', 'Romosozumab is the anti-sclerostin antibody.']
 ], a:1,
 k:'Intermittent PTH (teriparatide) is anabolic: brief peaks favor osteoblast formation and survival; continuous PTH raises RANKL and favors resorption. Avoid with osteosarcoma risk.'
},
{
 id:'ms153', s:'Musculoskeletal', d:'Microbiology',
 q:'A 12-year-old boy with sickle cell disease (HbSS) is brought to the emergency department because of 5 days of fever and worsening pain and swelling of his left lower leg. He had a pain crisis in the same leg 3 weeks ago, which improved with hydration and analgesics. He had his spleen removed at age 4 after repeated splenic sequestration. He also had several days of loose stools 2 weeks ago after a family barbecue. Temperature is 39.2 C, pulse 118/min, and blood pressure 108/64 mm Hg. The left tibia is warm, swollen, and tender over the mid shaft, and he will not bear weight. MRI shows marrow edema with a subperiosteal fluid collection along the diaphysis. Bone aspirate shows gram-negative rods that do not ferment lactose and produce hydrogen sulfide. He takes hydroxyurea and folic acid and has received pneumococcal and meningococcal vaccines. He has had no prior bone infections. Several family members who attended the barbecue also had diarrhea that resolved. His younger brother does not have sickle cell disease. The orthopedic team drains the collection, and blood cultures grow the same organism. He has no drug allergies. Laboratory studies are shown.',
 labs:[['Leukocyte count','24,600/mm3 (4,500-13,500)'],['Hemoglobin','6.9 g/dL (baseline 8.0)'],['Reticulocyte count','12%'],['CRP','148 mg/L (less than 10)'],['ESR','94 mm/h (0-20)'],['Blood culture','Gram-negative rods'],['Bone aspirate culture','Salmonella enterica, non-typhoidal'],['Smear','Sickle cells, Howell-Jolly bodies'],['LDH','620 U/L (100-250)'],['Stool culture','Salmonella, same serotype']],
 ask:'Which factors best explain why this organism causes osteomyelitis in patients like him?',
 c:[
  ['Hydroxyurea directly suppresses neutrophil killing of Salmonella', 'He is not described as taking hydroxyurea, and this is not the mechanism.'],
  ['Salmonella binds sickle hemoglobin and is carried into bone by red cells', 'Salmonella is not carried in red cells.'],
  ['Pseudomonas from puncture wounds is the usual cause in sickle cell disease', 'Pseudomonas follows puncture wounds through sneakers.'],
  ['Infection spreads directly from the bowel to the tibia through lymphatics', 'Spread is hematogenous.'],
  ['Salmonella is the most common cause of osteomyelitis in the general population', 'S. aureus is the most common cause in the general population.'],
  ['Absent splenic function impairs clearance of encapsulated and gut organisms from blood, and bowel microinfarcts let Salmonella enter the circulation and seed infarcted bone', 'Correct. In sickle cell disease, Salmonella is a leading cause of osteomyelitis (Staphylococcus aureus remains common too). Vaso-occlusion causes bowel microinfarcts that allow gut organisms to enter the blood; splenic dysfunction (autosplenectomy or splenectomy) and impaired opsonization reduce clearance; and infarcted, devitalized bone in long-bone diaphyses provides a site for infection. Distinguishing osteomyelitis from a bone infarct is difficult; blood or bone cultures help. Treatment includes antibiotics active against both Salmonella and S. aureus until cultures return.'],
  ['Low IgE levels in sickle cell disease allow Salmonella growth', 'IgE does not defend against Salmonella.']
 ], a:5,
 k:'Sickle cell disease predisposes to Salmonella osteomyelitis: bowel microinfarcts let gut organisms into blood, asplenia impairs clearance, and infarcted bone is seeded; cover Salmonella and S. aureus.'
},
{
 id:'sk103', s:'Skin', d:'Pathology',
 q:'A 34-year-old woman comes to the clinic because of a firm bump on her right lower leg that she noticed 1 year ago after an insect bite. It has not changed in size, is occasionally itchy, and catches on her razor when she shaves. She has no family history of skin cancer. Temperature is 36.7 C, pulse 72/min. There is a 6-mm, firm, light brown, dome-shaped papule on the right shin. When the skin on either side is pinched together, the center of the lesion dimples downward. Dermoscopy shows a central white scar-like area with a fine brown network at the edge. She asks for it to be removed for cosmetic reasons. A punch excision is performed. Microscopy shows a poorly demarcated proliferation of spindle cells in the dermis that wrap around thick collagen bundles at the edge (collagen trapping), with overlying epidermal thickening and increased basal pigmentation. She has no other similar lesions and no history of skin cancer, and she does not use tanning beds. She has fair skin and a few freckles. The lesion does not bleed or ulcerate. She takes oral contraceptives and no other medications. Her dermatologist explains that this lesion is common in adult women, especially on the legs, and that it is benign. Pathology results are shown.',
 labs:[['Lesion size','6 mm'],['Dimple sign','Present'],['Dermoscopy','Central white patch, peripheral network'],['Histology','Dermal spindle cells, collagen trapping'],['Epidermis','Acanthosis, basal hyperpigmentation'],['Factor XIIIa stain','Positive'],['CD34 stain','Negative'],['Mitoses','Rare'],['Margins','Clear'],['Melanocytic atypia','None']],
 ask:'Which diagnosis best fits this lesion?',
 c:[
  ['Dermatofibroma, a benign fibrohistiocytic proliferation often following minor trauma such as an insect bite', 'Correct. Dermatofibromas are common firm papules on the legs of adults, often after minor trauma. The dimple sign (central depression when pinched) reflects tethering of the dermal fibrous tissue to the overlying skin. Histology shows dermal spindle cells and histiocytes with collagen trapping at the periphery, and overlying acanthosis with basal hyperpigmentation; they are factor XIIIa positive and CD34 negative. They are benign and need no treatment unless symptomatic. Dermatofibrosarcoma protuberans, by contrast, is CD34 positive, grows slowly into a large plaque, and infiltrates fat in a honeycomb pattern.'],
  ['Dermatofibrosarcoma protuberans', 'DFSP is CD34 positive, larger, and infiltrates fat.'],
  ['Basal cell carcinoma', 'BCC shows basaloid nests with peripheral palisading.'],
  ['Seborrheic keratosis', 'Seborrheic keratoses are stuck-on epidermal lesions with horn cysts.'],
  ['Keloid', 'Keloids extend beyond a scar and contain thick glassy collagen without the dimple sign.'],
  ['Neurofibroma', 'Neurofibromas are soft and invaginate when pressed (buttonhole sign).'],
  ['Nodular melanoma', 'There is no melanocytic atypia, and dermoscopy shows a benign pattern.']
 ], a:0,
 k:'Dermatofibroma: firm leg papule after minor trauma with the dimple sign; dermal spindle cells with collagen trapping, factor XIIIa positive, CD34 negative (unlike DFSP).'
},
{
 id:'sk104', s:'Skin', d:'Microbiology',
 q:'A 41-year-old man who imports goat hides and makes traditional drums comes to the clinic because of a sore on his right forearm that began as an itchy bump 5 days ago. It became a blister, then broke open, and now has a black center. It is not painful. He also has mild fever and fatigue. Temperature is 37.9 C, pulse 92/min, and blood pressure 128/80 mm Hg. On the forearm there is a 2-cm painless ulcer with a black, depressed eschar surrounded by small vesicles and marked nonpitting edema of the surrounding skin. There are enlarged, tender lymph nodes in the right axilla. A swab of vesicle fluid shows large gram-positive rods in chains. On blood agar, the organism forms large, gray, nonhemolytic colonies with irregular, wavy edges, and it is nonmotile. He handles raw hides imported from several countries in West Africa and does not wear gloves. He has no history of diabetes or immunodeficiency. He has not traveled recently. He has no cough, shortness of breath, nausea, or diarrhea. The public health department is notified, and the hides in his shop are tested. Laboratory studies are shown.',
 labs:[['Gram stain','Large gram-positive rods in chains, some with capsules'],['Colony morphology','Nonhemolytic, irregular wavy edges'],['Motility','Nonmotile'],['Spores','Seen in culture, not in tissue'],['Leukocyte count','11,200/mm3 (4,500-11,000)'],['Blood culture','No growth at 24 hours'],['PCR','Positive for protective antigen gene'],['Chest radiograph','Normal mediastinum'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['Occupation','Handles imported animal hides']],
 ask:'Which feature distinguishes this organism from a related, common environmental Bacillus species that is usually a contaminant?',
 c:[
  ['It is nonmotile, nonhemolytic, and has a capsule of poly-D-glutamic acid', 'Correct. Bacillus anthracis is a large, spore-forming, gram-positive rod; unlike B. cereus and most other Bacillus species, it is nonmotile and nonhemolytic on sheep blood agar, forming medusa-head colonies. Its capsule is made of poly-D-glutamate (a protein, not polysaccharide) and is antiphagocytic. Its tripartite toxin combines protective antigen with edema factor (adenylyl cyclase, causing massive edema) and lethal factor (a protease that cleaves MAP kinase kinases). Cutaneous anthrax from hides or wool causes a painless black eschar with edema; ciprofloxacin or doxycycline treats it.'],
  ['It is gram-negative', 'B. anthracis is gram-positive.'],
  ['It grows only on charcoal yeast extract', 'BCYE is used for Legionella.'],
  ['It is motile and beta-hemolytic', 'B. cereus, the common relative, is motile and hemolytic.'],
  ['It does not form spores', 'B. anthracis forms spores in culture and the environment.'],
  ['It is an obligate anaerobe', 'Bacillus species are aerobes or facultative anaerobes; Clostridium species are anaerobes.'],
  ['It has a polysaccharide capsule like pneumococcus', 'The capsule is polypeptide (D-glutamate).']
 ], a:0,
 k:'Bacillus anthracis: nonmotile, nonhemolytic, spore-forming gram-positive rod with a poly-D-glutamate capsule (unlike motile, hemolytic B. cereus); painless black eschar with edema.'
},
{
 id:'sk105', s:'Skin', d:'Pharmacology',
 q:'A 47-year-old man with moderate to severe plaque psoriasis and psoriatic arthritis has been well controlled on low-dose oral methotrexate once weekly for 2 years, taken with folic acid. A student asks why such a low weekly dose works for inflammatory disease when much higher doses are used to kill cancer cells. The rheumatologist explains that at low doses, the drug acts by increasing a natural anti-inflammatory signal released from cells. The patient drinks one beer a week, has no liver disease, and has normal kidney function. He reports that he has started drinking several cups of coffee a day, and asks whether this matters. Temperature is 36.8 C, pulse 72/min, and blood pressure 128/80 mm Hg. He has a few thin plaques on the elbows and no active synovitis. Laboratory studies are shown.',
 labs:[['Hemoglobin','14.6 g/dL (13.5-17.5)'],['Leukocyte count','5,900/mm3 (4,500-11,000)'],['Platelet count','216,000/mm3 (150,000-400,000)'],['ALT','34 U/L (10-40)'],['Albumin','4.3 g/dL (3.5-5.5)'],['Creatinine','0.9 mg/dL (0.7-1.3)'],['MCV','92 fL (80-100)'],['Liver elastography','Normal stiffness'],['Body surface area involved','2%'],['Methotrexate dose','15 mg once weekly']],
 ask:'Which mechanism best explains the anti-inflammatory effect of low-dose methotrexate?',
 c:[
  ['Complete inhibition of DHFR kills all proliferating keratinocytes', 'This is closer to the high-dose anticancer mechanism.'],
  ['Inhibition of calcineurin in T cells', 'Cyclosporine and tacrolimus inhibit calcineurin.'],
  ['Blocking of IL-17A', 'Secukinumab and ixekizumab block IL-17A.'],
  ['Blocking of TNF-alpha binding to its receptor', 'Anti-TNF biologics do this.'],
  ['Depletion of adenosine, which is proinflammatory', 'Adenosine is anti-inflammatory, and its levels rise.'],
  ['Inhibition of thymidylate synthase only', 'Fluorouracil inhibits thymidylate synthase.'],
  ['Inhibition of AICAR transformylase leads to buildup of AICAR, which increases release of adenosine that acts on A2A receptors to suppress inflammatory cells', 'Correct. At low weekly doses, methotrexate polyglutamates inhibit AICAR transformylase in purine synthesis. Accumulated AICAR inhibits adenosine deaminase and AMP deaminase, increasing extracellular adenosine, which signals through A2A receptors on neutrophils, macrophages, and T cells to reduce inflammation. High-dose antineoplastic effects come mainly from dihydrofolate reductase inhibition in rapidly dividing cells. Adenosine receptor antagonists such as caffeine may slightly blunt the anti-inflammatory effect. Folic acid reduces side effects (mucositis, cytopenias, liver toxicity) without losing efficacy.']
 ], a:6,
 k:'Low-dose methotrexate works in inflammation mainly by inhibiting AICAR transformylase, raising extracellular adenosine (A2A receptors); high-dose antitumor effect is via DHFR inhibition.'
},
{
 id:'sk106', s:'Skin', d:'Histology',
 q:'A neuroscience laboratory studies touch receptors in the glabrous skin of the human fingertip. Microelectrodes recorded from single sensory nerve fibers in the median nerve of awake volunteers (microneurography) while a probe applies sustained pressure, vibration, or texture to the skin. One class of fibers responds with a high firing rate at the start of a sustained indentation and keeps firing steadily throughout it, with small receptive fields and the ability to resolve fine spatial details such as Braille dots. Skin biopsies of the same area, stained with antibodies to cytokeratin 20, show clusters of oval cells with dense-core granules in the basal layer of the epidermis at the tips of rete ridges, each in contact with a disc-shaped nerve terminal. The results of the recordings are shown.',
 ex:[{t:'table',title:'Responses of four types of touch fibers',head:['Fiber type','Adaptation','Receptive field','Best stimulus'],rows:[['Type 1 (slowly adapting)','Slow','Small, sharp borders','Sustained pressure, edges, Braille'],['Type 2 (slowly adapting)','Slow','Large','Skin stretch'],['Type 3 (rapidly adapting)','Rapid','Small','Low-frequency flutter, slip'],['Type 4 (rapidly adapting)','Rapid','Large, diffuse','High-frequency vibration']]}],
 labs:[['CK20-positive cells','Basal epidermis, rete ridge tips'],['Dense-core granules on EM','Present'],['Nerve terminal shape','Disc'],['Firing during sustained pressure','Continuous'],['Spatial resolution','About 1 mm'],['Afferent fiber type','A-beta, myelinated'],['Conduction velocity','About 50 m/s'],['Piezo2 channel expression','Present in receptor cells'],['Location of deep lamellated corpuscles','Subcutaneous tissue'],['Volunteers','12 healthy adults']],
 ask:'Which receptor do the CK20-positive cells with disc-shaped endings form, and what is its main function?',
 c:[
  ['Langerhans cells that present antigen', 'Langerhans cells are dendritic cells with Birbeck granules.'],
  ['Pacinian corpuscles, which detect high-frequency vibration', 'Pacinian corpuscles are deep, lamellated, and rapidly adapting.'],
  ['Free nerve endings for pain and temperature', 'Free endings are unencapsulated C and A-delta fibers.'],
  ['Meissner corpuscles, rapidly adapting receptors for light flutter', 'Meissner corpuscles are rapidly adapting and lie in dermal papillae.'],
  ['Melanocytes that transfer pigment', 'Melanocytes contain melanosomes, not dense-core neurosecretory granules.'],
  ['Merkel cell-neurite complexes, slowly adapting type 1 mechanoreceptors for sustained light pressure, edges, and fine form', 'Correct. Merkel cells are neural crest-derived (or epidermal-derived) cells in the basal epidermis with dense-core granules and CK20 expression; with disc-shaped A-beta nerve endings they form slowly adapting type 1 receptors that encode sustained pressure, edges, and fine spatial detail (reading Braille). Meissner corpuscles (dermal papillae) are rapidly adapting and detect flutter and slip; Pacinian corpuscles (deep dermis and subcutis) detect high-frequency vibration; Ruffini endings detect skin stretch. Merkel cell carcinoma arises from cells with this phenotype (CK20 perinuclear dot).'],
  ['Ruffini endings, which detect skin stretch', 'Ruffini endings are slowly adapting type 2 with large fields.']
 ], a:5,
 k:'Merkel cells (basal epidermis, CK20, dense-core granules) with disc nerve endings are slowly adapting type 1 mechanoreceptors for sustained pressure and fine form; Meissner = flutter, Pacinian = vibration, Ruffini = stretch.'
},
{
 id:'sk107', s:'Skin', d:'Pathology',
 q:'A 7-week-old girl is brought to the clinic because of a red, raised spot on her upper eyelid that was barely visible at birth as a faint pink patch and has grown quickly over the past 4 weeks. It does not bleed. She was born at 34 weeks, and she is feeding and growing well. There is no family history of vascular birthmarks. Temperature is 36.9 C, pulse 140/min, and respirations 38/min. On the left upper eyelid there is a 2-cm bright red, soft, lobulated, compressible plaque that partly covers the pupil when her eye is open. There are no other skin lesions, and the rest of the examination is normal. An ophthalmologist confirms that the lesion is causing astigmatism. Laboratory studies are shown.',
 labs:[['Lesion size at birth','Faint pink macule'],['Lesion size now','2 cm, raised'],['Ophthalmology','Partial visual axis obstruction, astigmatism'],['Hemoglobin','10.8 g/dL (9.0-14.0)'],['Platelet count','290,000/mm3 (150,000-400,000)'],['Glucose','82 mg/dL (60-100)'],['Heart rate and blood pressure','Normal for age'],['Echocardiogram (before therapy)','Normal'],['Immunostain of similar lesions','GLUT1 positive'],['Number of skin lesions','One']],
 ask:'Which statement about this lesion and its treatment is most accurate?',
 c:[
  ['It should be observed only, because hemangiomas regress before causing lasting problems', 'Periorbital lesions can cause permanent amblyopia and need treatment.'],
  ['It is a pyogenic granuloma that requires excision', 'Pyogenic granulomas are friable, bleed easily, and are uncommon this early.'],
  ['It is a port-wine stain that will not change and should be treated with laser only', 'Port-wine stains are capillary malformations present at birth that do not proliferate rapidly.'],
  ['It is Kaposi sarcoma caused by HHV-8', 'Kaposi sarcoma does not present this way in infants.'],
  ['It is an infantile hemangioma, a GLUT1-positive benign endothelial tumor that proliferates over the first months and then slowly involutes; oral propranolol is indicated because it threatens vision', 'Correct. Infantile hemangiomas are the most common tumor of infancy, more frequent in girls and preterm infants. They appear in the first weeks, grow rapidly for 3 to 6 months, then involute over years. They express GLUT1 (unlike congenital hemangiomas and vascular malformations). Most need no treatment, but those threatening vision (periorbital, causing amblyopia), the airway, or causing ulceration or disfigurement are treated with oral propranolol, which causes vasoconstriction, reduces VEGF and bFGF signaling, and promotes apoptosis. Infants are monitored for hypoglycemia and bradycardia.'],
  ['It is a venous malformation that grows in proportion with the child without regressing', 'Venous malformations are present at birth, are GLUT1 negative, and grow proportionally.'],
  ['It is a cherry hemangioma that will persist for life', 'Cherry angiomas occur in adults.']
 ], a:4,
 k:'Infantile hemangioma: GLUT1-positive, appears after birth, proliferates months then involutes; treat with propranolol if it threatens vision, airway, or causes ulceration.'
},
{
 id:'sk108', s:'Skin', d:'Microbiology',
 q:'A 7-year-old boy is brought to the clinic because his urine has looked like cola for 2 days, and his face is puffy in the mornings. Three weeks ago he had crusted sores around his nose and mouth that were treated with a topical ointment from a friend, and the sores healed slowly over 2 weeks. He has not had a sore throat. Temperature is 36.9 C, pulse 92/min, and blood pressure 138/88 mm Hg (above the 99th percentile for age). There is periorbital and mild ankle edema. A few healed hypopigmented spots are present around the nares. There is no rash, joint swelling, or heart murmur. Laboratory studies are shown.',
 labs:[['Urinalysis','Red cell casts, protein 2+'],['Creatinine','1.1 mg/dL (0.3-0.7)'],['C3','28 mg/dL (90-180)'],['C4','Normal'],['Anti-DNase B','Elevated'],['Antistreptolysin O','Normal'],['Throat culture','Negative'],['Potassium','5.2 mEq/L (3.5-5.0)'],['Albumin','3.6 g/dL (3.5-5.5)'],['Skin swab from earlier sores','Not obtained']],
 ask:'Which statement best explains the complication and the antibody results?',
 c:[
  ['Staphylococcal exfoliative toxin damaged the glomeruli', 'Exfoliative toxin cleaves desmoglein 1 in the skin.'],
  ['Skin infection with a nephritogenic strain of Streptococcus pyogenes caused immune complex glomerulonephritis; anti-DNase B rises after skin infection, while ASO often stays low because skin lipids inactivate streptolysin O', 'Correct. Impetigo is caused by Staphylococcus aureus and/or S. pyogenes (honey-colored crusts). Group A strep skin infection can trigger poststreptococcal glomerulonephritis 2 to 6 weeks later (versus 1 to 3 weeks after pharyngitis), with hematuria, red cell casts, edema, hypertension, and low C3 from alternative pathway activation. Skin infection does not cause acute rheumatic fever. ASO titers are often low after skin infection because cholesterol in skin binds streptolysin O, so anti-DNase B is the preferred test.'],
  ['The nephritis is caused by IgA deposits after infection', 'IgA nephropathy occurs during or days after infection with normal C3.'],
  ['The infection caused acute rheumatic fever with carditis', 'Rheumatic fever follows pharyngitis, not skin infection.'],
  ['The normal ASO excludes streptococcal infection', 'ASO is often normal after skin infection.'],
  ['Prompt oral antibiotics for the impetigo would have reliably prevented the nephritis', 'Antibiotics treat impetigo but have not been shown to prevent PSGN.'],
  ['The glomerulonephritis is caused by anti-GBM antibodies', 'Anti-GBM disease does not lower C3 and is not linked to impetigo.']
 ], a:1,
 k:'Impetigo with nephritogenic S. pyogenes can cause PSGN (not rheumatic fever) 2-6 weeks later with low C3; anti-DNase B is preferred because ASO stays low after skin infection.'
},
{
 id:'hm169', s:'Heme & onc', d:'Physiology',
 q:'A 26-year-old woman, gravida 2, para 1, at 30 weeks of gestation is brought to the emergency department after a car crash in which her abdomen struck the steering wheel. She has mild abdominal pain and no vaginal bleeding. Her blood type is O negative. Her first child was born 3 years ago, and she did not receive any prenatal care or injections during that pregnancy. In this pregnancy she received a standard dose of anti-D immune globulin at 28 weeks. Temperature is 36.8 C, pulse 98/min, and blood pressure 118/72 mm Hg. Fetal heart rate tracing is reassuring. A test of her blood is performed to estimate how much fetal blood has entered her circulation. She weighs 64 kg. She has no history of blood transfusion. Her first child was healthy. Ultrasound shows a normal placenta without evidence of abruption, and the fetus is active. The obstetrician wants to determine whether the standard additional dose of anti-D immune globulin will be enough after this trauma or whether a larger dose is needed. Laboratory studies are shown.',
 labs:[['Maternal blood type','O negative'],['Antibody screen','Weakly positive for anti-D (consistent with recent anti-D immune globulin)'],['Fetal red cells in maternal blood (Kleihauer-Betke)','1.2%'],['Estimated fetal whole blood volume in mother','About 60 mL'],['Standard anti-D dose covers','30 mL fetal whole blood'],['Hemoglobin','11.6 g/dL (11.0-14.0)'],['Fibrinogen','380 mg/dL'],['Fetal ultrasound','Normal, no placental abruption seen'],['Partner blood type','A positive'],['First child','Rh positive, born without prophylaxis']],
 ask:'Which statement best describes the next step and its rationale?',
 c:[
  ['ABO incompatibility makes sensitization certain', 'ABO incompatibility actually lowers Rh sensitization risk by clearing fetal cells.'],
  ['Give IVIG to the mother to prevent sensitization', 'Anti-D immune globulin, not IVIG, is used.'],
  ['The first pregnancy is spared because IgG cannot cross the placenta', 'IgG crosses the placenta; the first response is mainly IgM.'],
  ['Give additional anti-D immune globulin according to the size of the fetal bleed, because the antibody clears Rh-positive fetal cells before her immune system is sensitized; prior sensitization from the first pregnancy must also be checked', 'Correct. When Rh-positive fetal red cells enter an Rh-negative mother, she may make anti-D IgG, which crosses the placenta in later pregnancies and causes hemolytic disease of the fetus and newborn. The first pregnancy is usually spared because the first response is IgM, which does not cross the placenta. Anti-D immune globulin given at 28 weeks, after delivery of an Rh-positive infant, and after events such as trauma or bleeding removes fetal cells before sensitization. The Kleihauer-Betke test (fetal hemoglobin resists acid elution) estimates the bleed size to calculate additional vials. Antibody titers help distinguish passive anti-D from true sensitization, a risk given her unprotected first delivery.'],
  ['Anti-D immune globulin works by suppressing all maternal B cells', 'It clears fetal Rh-positive cells; it does not suppress all B cells.'],
  ['Give anti-D only after delivery', 'A traumatic bleed needs prompt coverage.'],
  ['No anti-D is needed because she received a dose at 28 weeks', 'The 28-week dose does not cover a large fetomaternal hemorrhage.']
 ], a:3,
 k:'Rh-negative mothers get anti-D immune globulin at 28 weeks, after delivery, and after bleeding or trauma; the Kleihauer-Betke test sizes fetomaternal hemorrhage to dose extra anti-D. First responses are IgM, so first pregnancies are spared.'
},
{
 id:'hm170', s:'Heme & onc', d:'Pathology',
 q:'A 58-year-old man with follicular lymphoma diagnosed 6 years ago has been observed without treatment because his small lymph nodes caused no symptoms. He now comes to the clinic because of rapid enlargement of a lymph node in his left neck over 4 weeks, drenching night sweats, fevers, and an 8-kg weight loss. Temperature is 38.2 C, pulse 96/min, and blood pressure 128/78 mm Hg. A 6-cm firm, fixed left cervical mass is present, along with several small, soft nodes elsewhere. PET-CT shows intense uptake in the neck mass and lower uptake in other nodes. Excisional biopsy of the neck mass shows sheets of large cells, with nuclei more than twice the size of a normal lymphocyte, prominent nucleoli, a diffuse growth pattern, and frequent mitoses, with a high Ki-67 index. He has had no prior chemotherapy or radiation. His bone marrow biopsy at diagnosis showed minimal involvement. He has no history of HIV infection or immunosuppression. His physician explains that this course is a known complication of his original disease that occurs at a rate of a few percent per year, and that genetic changes in the tumor cells are responsible. Treatment with combination chemotherapy and an anti-CD20 antibody is planned. Laboratory studies are shown.',
 labs:[['LDH','780 U/L (100-250)'],['Hemoglobin','11.9 g/dL (13.5-17.5)'],['Calcium','10.2 mg/dL (8.4-10.2)'],['Uric acid','8.4 mg/dL (3.5-7.2)'],['Biopsy, neck','Diffuse sheets of large B cells, CD20 positive'],['Ki-67','80%'],['BCL2','Positive'],['t(14;18)','Present'],['PET SUVmax, neck','24'],['PET SUVmax, other nodes','5']],
 ask:'Which statement best explains this change in his disease?',
 c:[
  ['DLBCL is an indolent lymphoma that should be observed', 'DLBCL is aggressive and treated promptly.'],
  ['This is Burkitt lymphoma from a new t(8;14) translocation', 'Burkitt shows a starry-sky pattern with medium cells and Ki-67 near 100%.'],
  ['The indolent follicular lymphoma has undergone histologic transformation to diffuse large B-cell lymphoma, an aggressive lymphoma that grows quickly but can be cured with combination chemoimmunotherapy', 'Correct. Follicular lymphoma (t(14;18), BCL2 overexpression blocking apoptosis) is indolent; about 2 to 3% per year transform to diffuse large B-cell lymphoma, marked by rapid nodal growth, B symptoms, high LDH, and a node with much higher PET uptake. DLBCL, the most common non-Hodgkin lymphoma in adults, shows sheets of large CD20-positive B cells with a high proliferation index. Unlike indolent lymphomas, it is often curable with R-CHOP (rituximab, cyclophosphamide, doxorubicin, vincristine, prednisone). Tumor lysis prophylaxis is needed.'],
  ['The follicular lymphoma has transformed into Hodgkin lymphoma with Reed-Sternberg cells', 'The biopsy shows sheets of large CD20-positive B cells, not Reed-Sternberg cells.'],
  ['This is an infection such as tuberculous lymphadenitis', 'Biopsy shows malignant large cells.'],
  ['This change is CLL Richter transformation', 'Richter transformation refers to CLL or SLL; this patient had follicular lymphoma.'],
  ['The t(14;18) translocation activates MYC', 't(14;18) involves BCL2; MYC is involved in t(8;14).']
 ], a:2,
 k:'Follicular lymphoma (t(14;18), BCL2) can transform to diffuse large B-cell lymphoma (rapid growth, B symptoms, high LDH, sheets of large CD20+ cells), which is aggressive but potentially curable with R-CHOP.'
},
{
 id:'hm171', s:'Heme & onc', d:'Pharmacology',
 q:'A 66-year-old man with newly diagnosed multiple myeloma comes to the clinic to begin treatment. He had back pain from a vertebral lesion, anemia, and an IgG kappa monoclonal protein. He is not a transplant candidate because of heart failure. The hematologist plans a regimen including an oral drug that is a derivative of an agent once withdrawn because it caused severe limb defects in babies. The physician explains that the drug works by redirecting a cellular enzyme complex to destroy two transcription factors that myeloma cells depend on. Before starting, the physician prescribes daily aspirin and explains a specific risk program for the drug. Temperature is 36.7 C, pulse 78/min, and blood pressure 124/72 mm Hg. Laboratory studies are shown.',
 labs:[['Serum monoclonal protein','IgG kappa, 3.8 g/dL'],['Hemoglobin','9.6 g/dL (13.5-17.5)'],['Calcium','10.1 mg/dL (8.4-10.2)'],['Creatinine','1.3 mg/dL (0.7-1.3)'],['Beta-2 microglobulin','4.2 mg/L (less than 2.5)'],['Bone marrow plasma cells','38%'],['Cytogenetics','No high-risk lesions'],['Platelet count','168,000/mm3 (150,000-400,000)'],['Prior VTE','None'],['Partner','Of childbearing potential']],
 ask:'Which statement best describes this drug?',
 c:[
  ['It is a monoclonal antibody against CD38', 'Daratumumab targets CD38.'],
  ['It inhibits RANKL to prevent bone lesions', 'Denosumab inhibits RANKL.'],
  ['Lenalidomide binds cereblon in an E3 ubiquitin ligase complex, causing degradation of Ikaros and Aiolos (IKZF1 and IKZF3); it raises thrombosis risk and is teratogenic', 'Correct. Immunomodulatory drugs (thalidomide, lenalidomide, pomalidomide) bind cereblon, changing the substrate specificity of the CRL4 ubiquitin ligase so that IKZF1 and IKZF3 are degraded by the proteasome; this kills myeloma cells and enhances T-cell and NK-cell function (and, in del(5q) MDS, degrades CK1-alpha). They raise venous thromboembolism risk, especially with steroids, so aspirin or anticoagulation is used. All are teratogenic (thalidomide phocomelia), so a restricted program requires contraception and pregnancy testing; lenalidomide passes into semen, so men use condoms.'],
  ['It is a BCL-2 inhibitor that causes tumor lysis', 'Venetoclax inhibits BCL-2.'],
  ['It is a proteasome inhibitor that causes peripheral neuropathy', 'Bortezomib and carfilzomib are proteasome inhibitors.'],
  ['It is an alkylating agent that cross-links DNA', 'Melphalan and cyclophosphamide are alkylating agents.'],
  ['It is a nuclear export inhibitor', 'Selinexor blocks XPO1.']
 ], a:2,
 k:'Lenalidomide (thalidomide analog) binds cereblon to degrade IKZF1/IKZF3 in myeloma; it causes VTE (give aspirin or anticoagulant) and is teratogenic (restricted program, contraception for both partners).'
},
{
 id:'hm172', s:'Heme & onc', d:'Genetics',
 q:'A 24-year-old woman comes to a genetics clinic before planning a pregnancy. Her father has severe hemophilia A and has had many joint bleeds treated with factor VIII concentrate. Her mother has no bleeding history. The patient has had heavy menstrual periods since menarche and bled for 2 days after a wisdom tooth extraction. She is healthy otherwise. Temperature is 36.7 C, pulse 74/min, and blood pressure 114/70 mm Hg. Examination shows no bruising or joint deformity. Her partner has no bleeding disorder. Genetic testing confirms that she carries the same F8 intron 22 inversion as her father. She asks about her chances of having an affected child and why she herself has bleeding symptoms. Laboratory studies are shown.',
 labs:[['Factor VIII activity','34% (50-150)'],['von Willebrand factor antigen','95% (50-150)'],['aPTT','38 s (25-35)'],['PT','12.1 s (11-13.5)'],['Platelet count','248,000/mm3 (150,000-400,000)'],['Ferritin','11 ng/mL (15-150)'],['F8 intron 22 inversion','Heterozygous'],['Father factor VIII activity','Less than 1%'],['Partner factor VIII activity','Normal'],['Blood type','A positive']],
 ask:'Which statement best describes her reproductive risks and her own low factor VIII level?',
 c:[
  ['Her children have a 25% chance of being affected regardless of sex', 'Risk depends on sex in X-linked inheritance.'],
  ['She is an obligate carrier; each son has a 50% chance of hemophilia and each daughter a 50% chance of being a carrier, and her low factor VIII reflects skewed X-inactivation', 'Correct. Hemophilia A is X-linked recessive. An affected father passes his X to all daughters, so every daughter is an obligate carrier, and no sons are affected (they receive his Y). A carrier mother transmits the mutant X to half her children: 50% of sons affected and 50% of daughters carriers. Because of random X-inactivation (lyonization), some carriers inactivate more normal X chromosomes in factor VIII-producing cells and have low levels with bleeding; carriers with factor VIII under 40% are classified as having mild hemophilia. Prenatal sexing and testing, or preimplantation testing, are options.'],
  ['Her daughters will be affected because the trait is dominant', 'Daughters of a carrier mother and unaffected father are carriers or unaffected.'],
  ['Her bleeding means she has two mutant X chromosomes', 'She is heterozygous; skewed inactivation explains the low level.'],
  ['Her low factor VIII is caused by von Willebrand disease', 'vWF antigen is normal.'],
  ['All of her sons will be affected', 'Each son has a 50% risk, depending on which X he inherits.'],
  ['None of her children can be affected because her partner is unaffected', 'X-linked recessive transmission comes from the carrier mother.']
 ], a:1,
 k:'Daughters of a man with hemophilia are obligate carriers; their sons have a 50% risk and daughters a 50% chance of being carriers; skewed X-inactivation can give carriers low factor levels and bleeding.'
},
{
 id:'hm173', s:'Heme & onc', d:'Histology',
 q:'A pathology course reviews thymus specimens. The first is from a 2-year-old child who died after a car crash. At low power, each lobule has a dark-staining outer region packed with small lymphocytes and a paler central region with fewer lymphocytes. In the pale center there are round, layered, eosinophilic structures made of concentric flattened epithelial cells, some with keratinized centers. Higher power of the dark outer region shows many dividing cells and macrophages containing apoptotic debris. A second specimen, from a 70-year-old adult, shows that most of the gland has been replaced by fat, with scattered small islands of lymphoid tissue. Students are asked how the structures and regions relate to T-cell development. Both specimens were stained with hematoxylin and eosin. Immunostains show that cells in the outer region express both CD4 and CD8, while most lymphocytes in the central region express only one. Epithelial cells throughout the gland express keratin, and some in the central region express a transcription factor that drives expression of many tissue-restricted proteins. A third specimen, from an infant with a cardiac defect and low calcium, shows a very small thymus. Additional findings are shown.',
 labs:[['Cortex','Dense small thymocytes, many apoptotic'],['Medulla','Paler, fewer thymocytes'],['Layered eosinophilic structures','In medulla, keratin positive'],['CD4/CD8 in cortex','Mostly double positive'],['CD4/CD8 in medulla','Mostly single positive'],['AIRE expression','Medullary epithelial cells'],['Macrophages with debris','Cortex'],['Adult thymus','Largely fat replaced'],['Germinal centers','Absent'],['Blood-thymus barrier','Present in cortex']],
 ask:'Which statement about the layered eosinophilic structures and the regions of the thymus is most accurate?',
 c:[
  ['They are granulomas from infection', 'They are normal structures made of epithelial cells.'],
  ['The adult thymus enlarges and becomes more cellular with age', 'The thymus involutes and is replaced by fat with age.'],
  ['They are germinal centers where B cells undergo affinity maturation', 'Germinal centers form in lymph nodes and spleen, not the normal thymus.'],
  ['They are Hassall corpuscles in the medulla, made by epithelial reticular cells; the cortex is where positive selection occurs, and the medulla is where negative selection and regulatory T-cell development occur', 'Correct. The thymus has a cortex packed with immature CD4+CD8+ thymocytes undergoing positive selection on cortical epithelial cells (MHC restriction); most die by apoptosis and are cleared by macrophages. The medulla contains single-positive cells undergoing negative selection against self-antigens displayed by medullary epithelial cells expressing AIRE and by dendritic cells. Hassall corpuscles are concentric whorls of epithelial reticular cells in the medulla that secrete TSLP, helping dendritic cells induce regulatory T cells. The thymus involutes with age and is replaced by fat. Germinal centers are absent in normal thymus.'],
  ['The cortex is where negative selection by AIRE occurs', 'AIRE is expressed by medullary epithelial cells.'],
  ['They are Hassall corpuscles in the cortex where positive selection occurs', 'Hassall corpuscles are medullary.'],
  ['They are Birbeck granules of Langerhans cells', 'Birbeck granules are tennis-racket organelles seen on electron microscopy.']
 ], a:3,
 k:'Thymus: cortex (dense, double-positive thymocytes, positive selection, apoptosis) and medulla (single-positive, negative selection via AIRE, Hassall corpuscles that make TSLP and help Treg development); involutes with age.'
},
{
 id:'hm174', s:'Heme & onc', d:'Physiology',
 q:'A hematology laboratory studies platelet adhesion using a flow chamber coated with type I collagen. Whole blood from healthy donors is perfused over the collagen surface at two shear rates: a low rate similar to large veins and a high rate similar to small arteries and arterioles. Platelet coverage of the surface is measured after 5 minutes by microscopy. The experiment is repeated with blood treated with an antibody that blocks platelet glycoprotein Ib, with blood from a patient with type 3 von Willebrand disease who lacks von Willebrand factor, and with blood treated with an antibody that blocks the collagen receptor glycoprotein VI. Each experiment is repeated with blood from five donors. Platelet adhesion is measured by fluorescence microscopy after labeling the platelets. The investigators also record the speed at which platelets roll along the surface before they come to a firm stop. Red cell counts and hematocrit are adjusted to the same value in all samples before perfusion. The results are shown.',
 ex:[{t:'bar',title:'Platelet coverage of collagen (% of surface)',cats:['Normal blood','Anti-GPIb antibody','Type 3 vWD blood','Anti-GPVI antibody'],series:[{name:'Low shear (venous)',vals:[38,34,33,8]},{name:'High shear (arteriolar)',vals:[52,4,5,14]}],y:{label:'% coverage',max:60}}],
 labs:[['Low shear rate','100/s'],['High shear rate','1,800/s'],['Hematocrit of samples','40%'],['Anticoagulant','Thrombin inhibitor'],['vWF antigen, vWD sample','Undetectable'],['Platelet count, all samples','Normal'],['Fibrinogen','Normal'],['GPIb blocking confirmed','Yes'],['Ristocetin aggregation, vWD sample','Absent'],['Temperature','37 C']],
 ask:'Which statement best explains these results?',
 c:[
  ['Collagen binds directly to GPIIb/IIIa without activation', 'GPIIb/IIIa must be activated and mainly binds fibrinogen and vWF.'],
  ['Shear has no effect on platelet adhesion', 'Adhesion patterns changed greatly with shear.'],
  ['GPVI is not involved in platelet adhesion to collagen', 'Blocking GPVI reduced coverage, especially at low shear.'],
  ['Fibrinogen binding to GPIb mediates adhesion at high shear', 'Fibrinogen binds GPIIb/IIIa and mediates aggregation.'],
  ['GPIb is needed at low shear but not at high shear', 'The data show GPIb is essential at high shear.'],
  ['von Willebrand factor is needed only for aggregation, not adhesion', 'vWF is critical for adhesion at high shear.'],
  ['Under high shear, platelets must first be captured by von Willebrand factor bound to collagen through GPIb before GPVI and integrins can hold them; at low shear, direct binding to collagen through GPVI is sufficient', 'Correct. Platelet adhesion depends on flow. At high shear in arterioles and stenotic arteries, platelets move too fast to bind collagen directly; vWF binds exposed collagen, unfolds under shear to expose its A1 domain, and tethers platelets through GPIb-IX-V. GPVI (collagen) and integrin alpha-2-beta-1 then activate and firmly attach platelets, and GPIIb/IIIa mediates aggregation. At low shear, platelets can bind collagen directly via GPVI and alpha-2-beta-1. This is why vWF deficiency and Bernard-Soulier syndrome cause mucosal bleeding and why vWF is central to arterial thrombosis.']
 ], a:6,
 k:'At high (arterial) shear, platelet adhesion requires vWF bound to collagen and platelet GPIb; at low shear, GPVI and alpha-2-beta-1 bind collagen directly; GPIIb/IIIa mediates aggregation.'
},
{
 id:'hm175', s:'Heme & onc', d:'Pathology',
 q:'A 71-year-old man is brought to the clinic by his wife because of 3 weeks of headaches, blurred vision, dizziness, and nosebleeds. He has also had fatigue, weight loss, and numbness in his feet for several months. Temperature is 36.8 C, pulse 88/min, and blood pressure 146/86 mm Hg. Fundoscopy shows dilated, segmented ("sausage-link") retinal veins with scattered hemorrhages. He has small lymph nodes in the neck and axillae and a palpable spleen tip. Vibration sense is reduced in the feet. Bone survey shows no lytic lesions. Bone marrow biopsy shows infiltration by small lymphocytes, plasmacytoid lymphocytes, and plasma cells, with increased mast cells. Molecular testing shows a single point mutation in a signaling adaptor protein. Laboratory studies are shown.',
 labs:[['Serum IgM','5,200 mg/dL (40-230)'],['Serum protein electrophoresis','Monoclonal spike'],['Immunofixation','IgM kappa'],['Serum viscosity','5.8 cP (1.4-1.8)'],['Hemoglobin','9.8 g/dL (13.5-17.5)'],['Calcium','9.2 mg/dL (8.4-10.2)'],['Creatinine','1.1 mg/dL (0.7-1.3)'],['Anti-MAG antibody','Positive'],['MYD88','L265P mutation'],['Bone survey','No lytic lesions']],
 ask:'Which statement best describes this disease and the immediate management of his symptoms?',
 c:[
  ['Waldenstrom macroglobulinemia, a lymphoplasmacytic lymphoma secreting monoclonal IgM; pentameric IgM causes hyperviscosity, which is treated urgently with plasmapheresis', 'Correct. Waldenstrom macroglobulinemia is a lymphoplasmacytic lymphoma with monoclonal IgM; most cases carry MYD88 L265P, which drives NF-kB signaling (and BTK inhibitors are effective). Large pentameric IgM raises serum viscosity, causing headache, visual blurring, mucosal bleeding, and sausage-link retinal veins. Because IgM stays mostly intravascular, plasmapheresis quickly lowers viscosity. IgM can also act against myelin-associated glycoprotein (neuropathy) or as cold agglutinins or cryoglobulins. Unlike myeloma, lytic bone lesions and hypercalcemia are absent.'],
  ['Monoclonal gammopathy of undetermined significance, requiring observation only', 'MGUS has a small spike and no end-organ damage.'],
  ['Chronic lymphocytic leukemia with smudge cells', 'CLL shows small lymphocytes in blood and rarely a large IgM spike.'],
  ['Hairy cell leukemia with BRAF mutation', 'Hairy cell leukemia causes pancytopenia, splenomegaly, and a dry tap without IgM spike.'],
  ['Multiple myeloma with IgG spike, treated first with bisphosphonates', 'Myeloma usually has IgG or IgA, lytic lesions, and hypercalcemia.'],
  ['Cryoglobulinemia from hepatitis C, treated only with antivirals', 'There is no evidence of HCV, and a large IgM spike points to lymphoma.'],
  ['Polycythemia vera causing hyperviscosity, treated with phlebotomy', 'Hemoglobin is low, not high.']
 ], a:0,
 k:'Waldenstrom macroglobulinemia: lymphoplasmacytic lymphoma with monoclonal IgM (MYD88 L265P); pentameric IgM causes hyperviscosity (headache, blurred vision, bleeding, sausage-link retinal veins) treated with plasmapheresis; no lytic lesions.'
},
{
 id:'hm176', s:'Heme & onc', d:'Pharmacology',
 q:'A 52-year-old woman with acute myeloid leukemia achieved remission after induction chemotherapy and is now receiving consolidation with high-dose cytarabine given twice daily on days 1, 3, and 5. On day 5, she reports that her eyes are red, painful, and sensitive to light, and later that day she has trouble writing and walking. She has no headache or fever. Her kidney function has declined since induction. Temperature is 36.9 C, pulse 86/min, and blood pressure 124/78 mm Hg. Both conjunctivae are injected. She has slurred speech, nystagmus, intention tremor in both arms, and a wide-based unsteady gait. MRI of the brain shows no bleed or mass. The next dose is held. Laboratory studies are shown.',
 labs:[['Creatinine','1.9 mg/dL (0.6-1.2; 0.8 before induction)'],['Leukocyte count','1,200/mm3 (4,500-11,000)'],['Platelet count','42,000/mm3 (150,000-400,000)'],['ALT','46 U/L (10-40)'],['Bilirubin','1.0 mg/dL (0.1-1.0)'],['Sodium','139 mEq/L (136-145)'],['Glucose','104 mg/dL (70-99)'],['MRI brain','No acute lesion'],['Steroid eye drops','Not used'],['Cytarabine dose','3 g/m2 per dose']],
 ask:'Which statement best describes cytarabine and these toxicities?',
 c:[
  ['Cytarabine inhibits topoisomerase II and causes cardiotoxicity', 'Anthracyclines and etoposide inhibit topoisomerase II.'],
  ['Cytarabine binds tubulin and causes peripheral neuropathy', 'Vincristine causes neuropathy by binding tubulin.'],
  ['Cytarabine inhibits dihydrofolate reductase and is reversed by leucovorin', 'This describes methotrexate.'],
  ['Cytarabine is an alkylating agent that causes hemorrhagic cystitis', 'Cyclophosphamide causes hemorrhagic cystitis.'],
  ['Cytarabine is a pyrimidine analog that is phosphorylated to ara-CTP and incorporated into DNA, inhibiting DNA polymerase in S phase; high doses cause cerebellar toxicity, more likely with kidney impairment, and chemical conjunctivitis that steroid eye drops help prevent', 'Correct. Cytarabine (ara-C) is a cytidine analog activated by deoxycytidine kinase to ara-CTP, which inhibits DNA polymerase and terminates chain elongation; it is S-phase specific and central to AML therapy. Main toxicity is myelosuppression. High-dose cytarabine causes cerebellar syndrome (dysarthria, nystagmus, ataxia) due to Purkinje cell injury, with risk raised by age and reduced kidney clearance of its metabolite uracil arabinoside; the drug must be stopped. Conjunctivitis is prevented with corticosteroid eye drops. Other effects include fever, rash, and hepatotoxicity.'],
  ['Cytarabine is a purine analog activated by HGPRT', '6-mercaptopurine and 6-thioguanine are purine analogs activated by HGPRT.'],
  ['Cytarabine causes pulmonary fibrosis as its main dose-limiting effect', 'Bleomycin and busulfan cause pulmonary fibrosis.']
 ], a:4,
 k:'Cytarabine (cytidine analog, ara-CTP, S-phase DNA polymerase inhibitor) is key in AML; high doses cause cerebellar toxicity (worse with kidney impairment) and conjunctivitis (prevent with steroid eye drops).'
},
{
 id:'im104', s:'Immunology', d:'Immunology',
 q:'A research study follows siblings of children with type 1 diabetes to learn how the disease develops. A 6-year-old girl whose brother has type 1 diabetes has been tested every 6 months since age 2 for autoantibodies against several islet proteins, and she has had oral glucose tolerance tests every year. She has no symptoms. At age 3, antibodies to insulin appeared. At age 4, antibodies to glutamic acid decarboxylase (GAD65) developed, and at age 5, antibodies to the tyrosine phosphatase IA-2 and the zinc transporter ZnT8 appeared. Her latest glucose tolerance test shows impaired glucose tolerance without symptoms. She carries the HLA-DR3/DR4-DQ8 genotype. Temperature is 36.7 C, pulse 90/min. Examination is normal. She eats a normal diet and is growing along the 50th percentile. Her parents ask what the antibodies mean for her future. Her results over time are shown.',
 ex:[{t:'table',title:'Islet autoantibodies over time',head:['Age','Insulin','GAD65','IA-2','ZnT8','2-h glucose (mg/dL)'],rows:[['2 years','Negative','Negative','Negative','Negative','98'],['3 years','Positive','Negative','Negative','Negative','102'],['4 years','Positive','Positive','Negative','Negative','110'],['5 years','Positive','Positive','Positive','Positive','128'],['6 years','Positive','Positive','Positive','Positive','164']]}],
 labs:[['HLA genotype','DR3/DR4-DQ8'],['Hemoglobin A1c','5.8% (less than 5.7)'],['Fasting glucose','96 mg/dL (70-99)'],['C-peptide response','Reduced first-phase insulin release'],['TSH','2.4 microU/mL (0.7-6.0)'],['Tissue transglutaminase IgA','Negative'],['Total IgA','Normal'],['Weight','50th percentile'],['Urine ketones','Negative'],['Sibling','Type 1 diabetes at age 7']],
 ask:'Which process best explains the appearance of antibodies against more and more islet proteins over time?',
 c:[
  ['Polyclonal B-cell activation by a superantigen', 'Superantigens activate T cells broadly and do not cause ordered antibody accumulation.'],
  ['Class switching from IgM to IgG against the same epitope', 'Class switching changes isotype, not the antigen recognized.'],
  ['Passive transfer of antibodies from her mother', 'Maternal antibodies wane in infancy and would not appear later.'],
  ['Loss of central tolerance from AIRE deficiency', 'AIRE deficiency causes multiple endocrine autoimmunity from birth, with candidiasis.'],
  ['Molecular mimicry with a single viral protein', 'Mimicry can start autoimmunity but does not explain spread to many proteins.'],
  ['Epitope spreading, in which ongoing tissue damage releases and presents new self-antigens, so the autoimmune response broadens from one target to others', 'Correct. Autoimmunity often begins against one self-antigen (here insulin) and then broadens. Inflammation and beta-cell death release additional proteins that antigen-presenting cells process and present, activating new autoreactive T cells and B cells against other epitopes of the same protein (intramolecular) and other proteins (intermolecular). This epitope spreading is seen in type 1 diabetes, pemphigus, lupus, and multiple sclerosis. Having two or more islet autoantibodies marks stage 1 type 1 diabetes, with a high lifetime risk of clinical disease; teplizumab (anti-CD3) can delay onset.'],
  ['Somatic hypermutation creating antibodies to new targets', 'Hypermutation refines affinity to the same antigen.']
 ], a:5,
 k:'Epitope spreading: tissue damage exposes new self-antigens, broadening autoimmunity over time (e.g., insulin, then GAD65, IA-2, ZnT8 in type 1 diabetes); two or more islet antibodies predict clinical diabetes.'
},
{
 id:'im105', s:'Immunology', d:'Immunology',
 q:'A 34-year-old woman is evaluated for recurrent sinus infections and two episodes of pneumococcal pneumonia over 3 years. She has needed antibiotics 5 to 6 times a year for sinusitis. She has no diarrhea, skin abscesses, or fungal infections, and has never had meningitis. She has no autoimmune disease. Temperature is 36.8 C, pulse 76/min, and blood pressure 118/72 mm Hg. Examination shows mild nasal congestion and no lymphadenopathy or splenomegaly. Total immunoglobulin levels and lymphocyte subsets are normal. She is given the 23-valent pneumococcal polysaccharide vaccine and a tetanus toxoid booster, and antibody levels are measured 4 weeks later. The results are shown.',
 labs:[['IgG','1,050 mg/dL (700-1,600)'],['IgA','210 mg/dL (70-400)'],['IgM','110 mg/dL (40-230)'],['IgG subclasses','Normal'],['CD19+ B cells','Normal'],['CD4 and CD8 T cells','Normal'],['Tetanus antibody, before and after','0.3 to 4.8 IU/mL (protective)'],['Pneumococcal serotypes protective after vaccine','3 of 23 (expected most)'],['CH50','Normal'],['HIV antibody','Negative']],
 ask:'Which defect best explains her infections?',
 c:[
  ['Terminal complement deficiency', 'CH50 is normal, and these cause Neisseria infections.'],
  ['Chronic granulomatous disease', 'CGD causes catalase-positive bacterial and fungal infections.'],
  ['X-linked agammaglobulinemia', 'B cells and immunoglobulins are normal.'],
  ['DiGeorge syndrome with T-cell deficiency', 'T cells are normal.'],
  ['Selective IgA deficiency', 'IgA is normal.'],
  ['Specific polysaccharide antibody deficiency, an impaired response to T-independent polysaccharide antigens despite normal immunoglobulin levels and normal protein vaccine responses', 'Correct. Polysaccharide capsules are T-independent antigens that activate B cells (largely marginal zone B cells) without T-cell help. Some patients have normal IgG, IgA, IgM, and subclasses but fail to make antibodies to pneumococcal polysaccharides, while responding normally to protein antigens such as tetanus toxoid. This causes recurrent sinopulmonary infections with encapsulated bacteria. Diagnosis requires vaccine challenge testing. Children under 2 normally respond poorly to polysaccharides, which is why conjugate vaccines are used. Treatment includes conjugate vaccines, prophylactic antibiotics, or immunoglobulin replacement.'],
  ['Common variable immunodeficiency', 'CVID requires low IgG with low IgA or IgM.']
 ], a:5,
 k:'Specific polysaccharide antibody deficiency: normal Ig levels and protein vaccine responses but poor response to pneumococcal polysaccharide (T-independent) antigens, causing recurrent sinopulmonary infections.'
},
{
 id:'im106', s:'Immunology', d:'Immunology',
 q:'A 3-year-old boy is evaluated for recurrent skin infections, gum disease, and pneumonia since infancy. His umbilical cord separated at 5 weeks. His parents are first cousins of Middle Eastern descent. He has severe developmental delay, short stature, and distinctive facial features. Temperature is 37.6 C, pulse 120/min. He has inflamed gums with early tooth loss, and a skin infection on his leg with surrounding redness but little pus. Laboratory testing shows a very high blood neutrophil count. Flow cytometry shows normal CD18 expression on neutrophils, but absent staining for sialyl Lewis X (CD15s). His red blood cells type as group O, but his serum agglutinates group O red cells from a blood donor. Laboratory studies are shown.',
 labs:[['Leukocyte count','42,000/mm3 (5,500-15,500)'],['Neutrophils','82%'],['CD18 on neutrophils','Normal'],['CD15s (sialyl Lewis X)','Absent'],['Red cell H antigen','Absent (Bombay phenotype)'],['Anti-H antibody','Present'],['Immunoglobulins','Normal'],['Dihydrorhodamine test','Normal'],['Height','Below 3rd percentile'],['Gene','SLC35C1 (GDP-fucose transporter)']],
 ask:'Which defect best explains his infections and his blood type finding?',
 c:[
  ['Antibody deficiency allows recurrent infections', 'Immunoglobulins are normal.'],
  ['A defect in fucose transport into the Golgi prevents fucosylation of sialyl Lewis X, so neutrophils cannot roll on selectins, and the H antigen is also absent', 'Correct. Leukocyte adhesion deficiency type 2 is an autosomal recessive defect in the GDP-fucose transporter (SLC35C1). Without fucosylation, neutrophils lack sialyl Lewis X, the ligand for E- and P-selectin, so rolling fails and neutrophils cannot leave vessels (high blood counts, little pus, periodontitis). The H antigen, also fucosylated, is missing (Bombay phenotype, with anti-H that agglutinates group O cells), and patients have intellectual disability and short stature. Some respond to oral fucose. LAD1 is a CD18 (beta-2 integrin) defect with delayed cord separation; LAD3 involves kindlin-3 integrin activation.'],
  ['Defective NADPH oxidase prevents killing', 'The DHR test is normal.'],
  ['A lysosomal trafficking defect causes giant granules', 'This describes Chediak-Higashi syndrome.'],
  ['Absent PECAM-1 blocks transmigration', 'The defect is in selectin ligand formation.'],
  ['Absent CD18 prevents firm adhesion through LFA-1', 'CD18 is normal; this describes LAD1.'],
  ['Absent neutrophils from congenital neutropenia', 'The neutrophil count is very high.']
 ], a:1,
 k:'LAD type 2: GDP-fucose transporter defect, no sialyl Lewis X (no selectin rolling), neutrophilia without pus, Bombay blood phenotype, intellectual disability; may respond to oral fucose.'
},
{
 id:'im107', s:'Immunology', d:'Immunology',
 q:'A 29-year-old woman is evaluated for a facial rash in sun-exposed areas, joint pains, and mouth ulcers for 1 year. She has also had two episodes of pneumococcal pneumonia and one of otitis media as an adult. Her brother had similar skin problems and died of meningitis at 20. Temperature is 36.9 C, pulse 82/min, and blood pressure 118/74 mm Hg. She has an erythematous rash on the cheeks and arms, painless oral ulcers, and tender swollen wrists. Complement testing shows that the total hemolytic complement activity is essentially zero, while the alternative pathway assay is normal. C3 and C4 levels are normal. Laboratory studies are shown.',
 labs:[['CH50','Undetectable'],['AH50 (alternative pathway)','Normal'],['C3','Normal'],['C4','Normal'],['C2 level','Undetectable'],['ANA','Positive 1:320, speckled'],['Anti-Ro (SSA)','Positive'],['Anti-dsDNA','Negative'],['Urinalysis','Normal'],['C1 esterase inhibitor','Normal']],
 ask:'Why does this complement deficiency predispose to a lupus-like illness?',
 c:[
  ['Loss of the membrane attack complex prevents lysis of autoreactive B cells', 'MAC loss causes Neisseria infections, not lupus.'],
  ['Unregulated bradykinin causes autoimmunity', 'C1 inhibitor deficiency causes angioedema, and C1 inhibitor is normal.'],
  ['Excess C3 activation consumes complement and causes nephritis', 'C3 is normal.'],
  ['Absent mannose-binding lectin prevents T-cell activation', 'MBL is part of the lectin pathway, and MBL deficiency mainly causes childhood infections.'],
  ['Early classical pathway components are needed to clear immune complexes and apoptotic cell debris; without them, self-antigens persist and drive autoimmunity', 'Correct. Deficiency of C1q, C1r/s, C4, or C2 (C2 is the most common) impairs classical pathway activation. C1q and C3b/C4b normally help remove apoptotic cells and solubilize immune complexes for clearance by red cells (CR1) and macrophages. Without them, nuclear antigens linger, breaking tolerance and causing a lupus-like disease (often photosensitive with anti-Ro) and, from poor opsonization, infections with encapsulated bacteria. CH50 is low with normal AH50. Terminal component (C5-C9) deficiency causes Neisseria infections instead, and C3 deficiency causes severe pyogenic infections.'],
  ['Deficient decay-accelerating factor causes red cell lysis', 'DAF deficiency (PNH) causes hemolysis.'],
  ['Absent properdin causes failure of the alternative pathway', 'AH50 is normal.']
 ], a:4,
 k:'Early classical complement deficiency (C1q, C4, C2) impairs clearance of immune complexes and apoptotic debris, causing SLE-like disease and encapsulated bacterial infections; CH50 low, AH50 normal.'
},
{
 id:'im108', s:'Immunology', d:'Immunology',
 q:'A 9-month-old boy from a country where BCG vaccination is routine at birth is evaluated for fever, weight loss, and swollen lymph nodes on the left side of his neck and in the left axilla for 2 months. The BCG scar on his left upper arm became an ulcer that has not healed. His parents are first cousins, and an older sibling died in infancy of a "tuberculosis-like" illness. Temperature is 38.4 C, pulse 140/min. He has hepatosplenomegaly and matted left axillary nodes. Biopsy of a node shows poorly formed granulomas with many acid-fast bacilli; culture grows Mycobacterium bovis BCG. Lymphocyte counts and immunoglobulins are normal. Flow cytometry studies of his cells and genetic testing are performed. The infectious disease team considers adding a cytokine to his antimycobacterial therapy. He received all other routine vaccines without problems. His growth has fallen from the 50th to the 5th percentile. He has had no other unusual infections, and there is no history of chronic diarrhea or thrush. HIV testing is negative. Neutrophil oxidative burst testing is normal. His cells produce little interferon-gamma after stimulation with mycobacterial antigens, but the response to added interferon-gamma is normal. Laboratory studies are shown.',
 labs:[['Lymphocyte count','Normal'],['Immunoglobulins','Normal'],['HIV PCR','Negative'],['Dihydrorhodamine test','Normal'],['IFN-gamma production by T cells after IL-12','Absent'],['IFN-gamma receptor expression','Normal'],['STAT1 phosphorylation after IFN-gamma','Normal'],['IL-12 receptor beta-1 expression','Absent'],['Node culture','M. bovis BCG'],['Liver biopsy','Granulomas with acid-fast bacilli']],
 ask:'Which statement best describes the defect and the role of the cytokine being considered?',
 c:[
  ['Severe combined immunodeficiency, so IL-2 should be given', 'Lymphocyte counts and immunoglobulins are normal.'],
  ['IFN-gamma receptor deficiency, so IFN-gamma therapy will not help', 'IFN-gamma receptor expression and STAT1 signaling are normal.'],
  ['Th2 deficiency, so IL-4 should be given', 'Th1 immunity, not Th2, controls mycobacteria.'],
  ['Chronic granulomatous disease, so IFN-gamma prophylaxis will restore NADPH oxidase', 'The DHR test is normal.'],
  ['IL-12 deficiency, so IL-12 replacement is the standard treatment', 'The receptor, not IL-12 itself, is absent, so IL-12 would not work.'],
  ['TNF-alpha excess, so a TNF inhibitor should be added', 'TNF inhibitors worsen mycobacterial infections.'],
  ['IL-12 receptor beta-1 deficiency prevents T cells and NK cells from making IFN-gamma in response to IL-12; giving recombinant IFN-gamma can help because the IFN-gamma receptor pathway is intact', 'Correct. Macrophages infected with mycobacteria make IL-12, which acts on T and NK cells (IL-12 receptor) to induce IFN-gamma; IFN-gamma then activates macrophages through its receptor and STAT1 to kill intracellular bacteria. Defects anywhere in this axis cause Mendelian susceptibility to mycobacterial disease (disseminated BCG, nontuberculous mycobacteria, Salmonella). Because his IFN-gamma receptor works, recombinant IFN-gamma can bypass the IL-12 receptor defect. In complete IFN-gamma receptor deficiency, IFN-gamma therapy is useless, and stem cell transplant is needed. Live vaccines (BCG) are contraindicated in these disorders.']
 ], a:6,
 k:'IL-12 receptor beta-1 deficiency blocks IL-12-induced IFN-gamma, causing disseminated mycobacterial (BCG) infection; recombinant IFN-gamma helps because the IFN-gamma receptor is intact (unlike IFNGR deficiency).'
},
{
 id:'im109', s:'Immunology', d:'Immunology',
 q:'A 31-year-old man with HIV infection diagnosed 3 years ago comes to the clinic to discuss changing his treatment because of side effects. His physician considers a drug that blocks a chemokine coreceptor on host cells, and first sends a test on the virus in his blood to see which coreceptor it uses. The physician also mentions a well-known case in which a man was cured of HIV after a stem cell transplant from a donor whose cells lacked a functional copy of this coreceptor. The patient asks how the virus enters his cells and why some people are resistant to infection. Temperature is 36.7 C, pulse 72/min, and blood pressure 120/76 mm Hg. Examination is normal. He is taking a combination of three antiretroviral drugs, with an undetectable viral load and a CD4 count of 640/mm3. He has had diarrhea and insomnia since starting his current regimen. He has had no opportunistic infections. His partner is HIV negative and takes pre-exposure prophylaxis. He has no hepatitis B or C infection. The tropism assay determines whether the virus uses the CCR5 or the CXCR4 coreceptor. He has had no recent illnesses or hospital stays. Laboratory studies are shown.',
 labs:[['HIV RNA','Less than 50 copies/mL'],['CD4+ T-lymphocyte count','620/mm3 (500-1,500)'],['Viral tropism assay (proviral DNA)','R5-tropic'],['HLA-B*57:01','Negative'],['Hepatitis B surface antigen','Negative'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['ALT','28 U/L (10-40)'],['LDL cholesterol','162 mg/dL'],['Current regimen side effects','Insomnia, vivid dreams'],['Resistance mutations','None']],
 ask:'Which statement best explains viral entry and the resistance seen in some people?',
 c:[
  ['HIV gp120 binds CD4 and then a chemokine coreceptor, usually CCR5 early in infection; people homozygous for the CCR5 delta-32 deletion lack surface CCR5 and are highly resistant to R5-tropic virus', 'Correct. HIV gp120 binds CD4, changes shape, and binds a coreceptor, CCR5 (on macrophages and memory T cells, used by most transmitted strains) or CXCR4 (on naive T cells, often later in disease). gp41 then mediates membrane fusion. Homozygous CCR5 delta-32 deletion prevents CCR5 expression and confers strong resistance to R5 virus; heterozygotes progress more slowly. Maraviroc blocks CCR5 and works only for R5-tropic virus, so a tropism assay is needed first. Transplant from a CCR5 delta-32 homozygous donor has cured a few patients.'],
  ['The tropism test is needed before starting integrase inhibitors', 'Tropism testing is needed for CCR5 antagonists, not integrase inhibitors.'],
  ['CXCR4 is the main coreceptor of transmitted virus', 'Most transmitted strains use CCR5.'],
  ['The virus enters by binding MHC class I', 'HIV uses CD4, not MHC class I.'],
  ['Resistance comes from mutations in the CD4 gene', 'CD4 mutations are not the known resistance mechanism.'],
  ['HIV gp41 binds CD4 directly, and gp120 mediates fusion', 'gp120 binds CD4 and coreceptor; gp41 mediates fusion.'],
  ['Maraviroc blocks reverse transcriptase', 'Maraviroc is a CCR5 antagonist.']
 ], a:0,
 k:'HIV gp120 binds CD4 then CCR5 (R5) or CXCR4 (X4); gp41 fuses membranes; CCR5 delta-32 homozygotes resist R5 virus; maraviroc needs a tropism assay.'
},
{
 id:'gp210', s:'General principles', d:'Pharmacology',
 q:'A 58-year-old man with hypertension and stable angina comes to the clinic because of fatigue and lightheadedness since he started metoprolol 2 months ago. His resting heart rate fell from 78 to 48/min, and he feels tired on his morning walks. The cardiologist switches him to pindolol. Two months later he reports more energy, his resting heart rate is 68/min, and his blood pressure remains controlled. During exercise testing, however, his peak heart rate is still well below that seen before any beta blocker. A student asks how pindolol can lower blood pressure and blunt exercise tachycardia while leaving the resting heart rate higher than metoprolol did. He has no history of asthma, diabetes, or heart failure. He walks 3 miles every morning. Before starting any beta blocker, his peak heart rate during exercise testing was 152/min. His physician explains that pindolol has a property that metoprolol lacks. An electrocardiogram shows sinus rhythm with normal intervals. His angina has not worsened after the switch. He takes aspirin and a statin as well. He does not smoke and drinks alcohol rarely. Laboratory and test results are shown.',
 labs:[['Resting heart rate on metoprolol','48/min'],['Resting heart rate on pindolol','68/min'],['Resting heart rate before any drug','78/min'],['Peak exercise heart rate, no drug','152/min'],['Peak exercise heart rate, pindolol','118/min'],['Blood pressure on pindolol','128/80 mm Hg'],['Potassium','4.4 mEq/L (3.5-5.0)'],['Glucose','98 mg/dL (70-99)'],['TSH','1.8 microU/mL (0.5-4.5)'],['ECG on pindolol','Sinus rhythm, PR 160 ms']],
 ask:'Which property of pindolol best explains these findings?',
 c:[
  ['It is an inverse agonist that lowers baseline receptor activity', 'An inverse agonist would lower resting heart rate further.'],
  ['It also blocks alpha-1 receptors', 'Labetalol and carvedilol block alpha-1; pindolol does not.'],
  ['It blocks only beta-2 receptors, sparing the heart', 'Pindolol is nonselective.'],
  ['It is a partial agonist at beta receptors (intrinsic sympathomimetic activity), giving some stimulation when sympathetic tone is low but blocking the larger effect of catecholamines when tone is high', 'Correct. A partial agonist binds the receptor with submaximal efficacy. At rest, when catecholamine levels are low, pindolol activates beta receptors slightly, so resting heart rate falls less; during exercise, when catecholamines are high, it occupies receptors and prevents full agonist effects, acting as an antagonist. Beta blockers with intrinsic sympathomimetic activity (pindolol, acebutolol) cause less bradycardia but are avoided after myocardial infarction because they lack the mortality benefit of pure antagonists. Buprenorphine at mu-opioid receptors is another partial agonist.'],
  ['It is a noncompetitive antagonist that cannot be overcome', 'Noncompetitive blockade would not explain a higher resting rate.'],
  ['It is a full agonist at beta-1 receptors', 'A full agonist would raise heart rate and blood pressure.'],
  ['It has membrane-stabilizing (sodium channel) activity that raises heart rate', 'Membrane-stabilizing activity does not raise heart rate.']
 ], a:3,
 k:'Partial agonists (pindolol and acebutolol with intrinsic sympathomimetic activity; buprenorphine) stimulate when endogenous tone is low and antagonize when it is high; pindolol causes less resting bradycardia.'
},
{
 id:'gp211', s:'General principles', d:'Microbiology',
 q:'A 39-year-old man with untreated HIV infection comes to the clinic because of 6 weeks of profuse watery diarrhea, up to 12 stools a day, with cramps, nausea, and a 9-kg weight loss. He has no blood in his stool. He drinks well water at his rural home and recently cared for a sick calf. Temperature is 37.4 C, pulse 108/min, and blood pressure 98/62 mm Hg. He has dry mucous membranes and temporal wasting. A stool sample is processed with a routine ova and parasite examination that shows no organisms. The laboratory then applies a modified stain using a weaker decolorizing acid. Round 4 to 6 micrometer structures that stain bright red against a blue background are seen. Laboratory studies are shown.',
 labs:[['CD4+ T-lymphocyte count','42/mm3 (500-1,500)'],['HIV RNA','310,000 copies/mL'],['Sodium','132 mEq/L (136-145)'],['Potassium','2.9 mEq/L (3.5-5.0)'],['Bicarbonate','17 mEq/L (22-28)'],['Creatinine','1.6 mg/dL (0.7-1.3)'],['Stool ova and parasite exam','Negative'],['Modified acid-fast stain','Red round oocysts, 4-6 micrometers'],['Stool culture','No bacterial pathogens'],['C. difficile toxin','Negative']],
 ask:'Which organism is most likely seen?',
 c:[
  ['Cyclospora cayetanensis', 'Cyclospora oocysts are larger (8-10 micrometers) and stain variably.'],
  ['Cytomegalovirus', 'CMV is diagnosed by biopsy showing inclusions, not stool stains.'],
  ['Cryptosporidium parvum or hominis, whose oocysts retain the stain after weak acid decolorization', 'Correct. Acid-fast organisms resist decolorization because of lipid-rich walls (mycolic acids in mycobacteria). Weakly acid-fast (modified stain) organisms include Nocardia and the coccidian parasites Cryptosporidium (4 to 6 micrometer oocysts), Cyclospora (8 to 10 micrometers, variable staining), and Cystoisospora (large oval oocysts). Cryptosporidium, spread through contaminated water and calves, causes self-limited diarrhea in healthy people but chronic, severe watery diarrhea when CD4 counts are low. Routine ova and parasite exams often miss it. Restoring immunity with antiretroviral therapy is key; nitazoxanide helps in immunocompetent people.'],
  ['Mycobacterium avium complex', 'MAC is a strongly acid-fast rod, not a round oocyst.'],
  ['Microsporidia', 'Microsporidia are tiny spores seen with modified trichrome stains.'],
  ['Giardia lamblia', 'Giardia is seen on routine exams as pear-shaped trophozoites or cysts and is not acid-fast.'],
  ['Entamoeba histolytica', 'E. histolytica causes bloody diarrhea and is not acid-fast.']
 ], a:2,
 k:'Modified acid-fast stain detects Cryptosporidium (4-6 micrometer oocysts), Cyclospora, Cystoisospora, and Nocardia; Cryptosporidium causes chronic watery diarrhea with low CD4 counts and is missed by routine O and P exams.'
},
{
 id:'gp212', s:'General principles', d:'Immunology',
 q:'A 63-year-old man with metastatic melanoma is treated with a combination of two monoclonal antibodies that release brakes on T cells. After the third dose he develops 8 to 10 watery stools a day with cramps, and he later develops headache and fatigue. His tumors are shrinking on imaging. Temperature is 37.4 C, pulse 98/min, and blood pressure 102/64 mm Hg. Colonoscopy shows diffuse colitis with ulcers, and biopsy shows lymphocytic infiltration with crypt apoptosis. MRI of the head shows enlargement of the pituitary gland. The oncologist explains that one of the antibodies blocks a receptor that competes with a costimulatory receptor for binding to B7 molecules on antigen-presenting cells. Laboratory studies are shown.',
 labs:[['Stool culture','Negative'],['C. difficile toxin','Negative'],['Cortisol, morning','2 microg/dL (5-23)'],['ACTH','Low'],['TSH','0.2 microU/mL (0.5-4.5)'],['Free T4','0.6 ng/dL (0.9-1.7)'],['Sodium','132 mEq/L (136-145)'],['CRP','64 mg/L (less than 10)'],['Colon biopsy','Lymphocytic colitis with crypt apoptosis'],['Pituitary MRI','Diffuse enlargement']],
 ask:'Which statement best explains how this antibody causes these adverse effects?',
 c:[
  ['Blocking CTLA-4 lets CD28 bind B7 freely, strengthening the second signal for T-cell activation and reducing regulatory T-cell control, so self-reactive T cells attack the colon and pituitary', 'Correct. Naive T-cell activation needs signal 1 (TCR binding peptide-MHC) and signal 2 (CD28 binding B7-1/B7-2 on antigen-presenting cells). Activated T cells and regulatory T cells express CTLA-4, which binds B7 with higher affinity, outcompeting CD28 and removing B7 from APCs, ending the response. Ipilimumab blocks CTLA-4, enhancing priming against tumors but also against self, causing immune-related adverse events: colitis, hypophysitis (typical of anti-CTLA-4), dermatitis, hepatitis. PD-1 inhibitors act later, in tissues, and more often cause thyroiditis and pneumonitis. Treatment is glucocorticoids and hormone replacement.'],
  ['The antibody stimulates IL-2 production by tumor cells', 'Tumor cells do not make IL-2 in response.'],
  ['The antibody depletes B cells, causing autoantibody loss', 'B-cell depletion is caused by rituximab.'],
  ['The drug causes infectious colitis from immunosuppression', 'Cultures are negative, and the drug activates immunity.'],
  ['Blocking CD28 prevents T-cell activation, causing infections', 'Abatacept blocks CD28 binding; checkpoint inhibitors do the opposite.'],
  ['The antibody causes a type I hypersensitivity reaction in the colon', 'This is T-cell mediated autoimmunity, not IgE-mediated.'],
  ['Blocking PD-L1 on tumor cells directly kills colon cells', 'The injury is T-cell mediated; PD-L1 blockade does not directly kill cells.']
 ], a:0,
 k:'CTLA-4 outcompetes CD28 for B7 and ends T-cell priming; ipilimumab (anti-CTLA-4) boosts priming and causes immune-related colitis and hypophysitis; treat with steroids.'
},
{
 id:'gp213', s:'General principles', d:'Biochemistry',
 q:'A microbiology class grows Escherichia coli in a minimal medium containing equal small amounts of glucose and lactose as the only carbon sources. Bacterial density is measured every 30 minutes, and samples are assayed for beta-galactosidase activity and intracellular cyclic AMP. The culture first grows rapidly, then growth stops for about 40 minutes, and then growth resumes at a somewhat slower rate. A second culture of a mutant strain lacking adenylyl cyclase is grown in the same medium. The investigators repeat the experiment twice with similar results. The results are shown.',
 ex:[{t:'line',title:'Growth of E. coli on glucose plus lactose',x:{label:'Time (hours)',min:0,max:6,step:1},y:{label:'log cell density',min:0,max:5,step:1},series:[{name:'Wild type',pts:[[0,0.5],[1,1.3],[2,2.1],[2.5,2.5],[3,2.5],[3.2,2.55],[4,3.1],[5,3.7],[6,4.2]]},{name:'Adenylyl cyclase mutant',pts:[[0,0.5],[1,1.3],[2,2.1],[2.5,2.5],[3,2.5],[4,2.55],[5,2.6],[6,2.6]],dash:true}]}],
 labs:[['Beta-galactosidase, 0-2.5 h (wild type)','Very low'],['Beta-galactosidase, after 3 h (wild type)','High'],['Cyclic AMP, 0-2.5 h','Low'],['Cyclic AMP, 2.5-3 h','Rising'],['Glucose in medium at 2.5 h','Undetectable'],['Lactose in medium at 2.5 h','Unchanged'],['Beta-galactosidase in mutant after 3 h','Very low'],['Allolactose formed','Yes, after glucose is gone'],['Lac repressor','Normal in both strains'],['CAP protein','Normal in both strains']],
 ask:'Which statement best explains the pause in growth and the failure of the mutant to grow on lactose?',
 c:[
  ['cAMP binds the repressor and releases it from the operator', 'cAMP binds CAP; allolactose binds the repressor.'],
  ['Lactose is used first, then glucose', 'Glucose is used first, then lactose.'],
  ['When glucose runs out, cAMP rises and binds CAP, which together with release of the repressor by allolactose activates lac operon transcription; the mutant cannot make cAMP, so the operon is not activated', 'Correct. This two-phase growth (diauxie) reflects catabolite repression. While glucose is present, cAMP is low (and glucose transport limits lactose entry, inducer exclusion), so the lac operon is barely transcribed. When glucose is depleted, adenylyl cyclase activity raises cAMP, which binds catabolite activator protein (CAP); cAMP-CAP binds near the promoter and recruits RNA polymerase. Lactose converted to allolactose binds the lac repressor and releases it from the operator. Both are needed for high expression; the lag reflects time to make the enzymes. Without cAMP, the operon stays off even when the repressor is released.'],
  ['The pause occurs because lactose is toxic until glucose is used up', 'Lactose is not toxic.'],
  ['Glucose directly binds the repressor and keeps it on the operator', 'Glucose acts through cAMP-CAP and inducer exclusion, not by binding the repressor.'],
  ['CAP-cAMP represses the operon when glucose is absent', 'CAP-cAMP activates the operon.'],
  ['The mutant cannot form allolactose because it lacks beta-galactosidase genes', 'The mutant lacks adenylyl cyclase, not the lac genes.']
 ], a:2,
 k:'Diauxic growth: glucose is used first (low cAMP, catabolite repression); when glucose is gone, cAMP-CAP activates and allolactose releases the repressor, turning on the lac operon; no cAMP, no induction.'
},
{
 id:'gp214', s:'General principles', d:'Genetics',
 q:'A 15-year-old girl is evaluated for short stature and absent breast development. She has always been the shortest in her class. She has had no menstrual periods. Temperature is 36.7 C, pulse 76/min, and blood pressure 122/76 mm Hg in the right arm and 108/70 mm Hg in the leg. Height is below the 1st percentile. She has a low posterior hairline, a broad chest with widely spaced nipples, and Tanner stage 1 breasts. Pelvic ultrasound shows a small uterus and streak gonads. Echocardiography shows a bicuspid aortic valve. A karyotype from 30 blood cells shows 45,X in 26 cells and 46,XY in 4 cells. Fluorescence in situ hybridization confirms Y chromosome material in a portion of cells. Laboratory studies are shown.',
 labs:[['Karyotype','45,X[26]/46,XY[4]'],['FSH','88 mIU/mL (high)'],['LH','32 mIU/mL (high)'],['Estradiol','Undetectable'],['AMH','Undetectable'],['Testosterone','Low (female range)'],['TSH','3.6 microU/mL (0.5-4.5)'],['Thyroid peroxidase antibodies','Positive'],['Renal ultrasound','Horseshoe kidney'],['Pelvic ultrasound','Streak gonads, prepubertal uterus']],
 ask:'Which management step is specifically required because of her chromosome finding?',
 c:[
  ['No special action, because only a minority of cells contain Y material', 'Even low-level Y mosaicism raises gonadoblastoma risk.'],
  ['Screening her parents for Turner syndrome', 'Turner mosaicism arises after fertilization and is not inherited.'],
  ['Removal of the uterus, because it will become malignant', 'The uterus is normal and can support pregnancy with donor eggs.'],
  ['Immediate in vitro fertilization with her own eggs', 'Streak gonads do not contain usable eggs.'],
  ['Removal of both gonads, because streak gonads containing Y chromosome material carry a high risk of gonadoblastoma', 'Correct. Mosaicism means two or more cell lines with different genotypes in one person, arising after fertilization (for example, loss of a sex chromosome during an early mitotic division). In Turner syndrome mosaicism with a Y-containing cell line, the dysgenetic gonads have a substantial risk of gonadoblastoma (which can progress to dysgerminoma), so prophylactic gonadectomy is recommended. She also needs estrogen replacement to induce puberty, growth hormone for height, and monitoring for aortic disease, kidney anomalies, thyroid disease, and hearing loss.'],
  ['Testosterone therapy to induce male puberty', 'She has a female phenotype and identity; estrogen is used for puberty.'],
  ['Repeat karyotype in 5 years to see if the Y cells disappear', 'Waiting delays needed prevention.']
 ], a:4,
 k:'Turner mosaicism with Y material (45,X/46,XY) raises gonadoblastoma risk in streak gonads, so prophylactic gonadectomy is needed; mosaicism arises from postzygotic errors.'
},
{
 id:'gp215', s:'General principles', d:'Pathology',
 q:'A 64-year-old woman comes to the clinic because of swelling of both ankles for 2 months. She started amlodipine 10 mg daily 10 weeks ago for hypertension. The swelling is worse at the end of the day and improves overnight. She has no shortness of breath, orthopnea, weight gain elsewhere, or foamy urine. Her primary care physician added furosemide, but the swelling did not improve, and she felt lightheaded. Temperature is 36.7 C, pulse 72/min, and blood pressure 128/78 mm Hg. Jugular venous pressure is normal, the lungs are clear, and there is 2+ pitting edema of both ankles. The liver is not enlarged. Laboratory studies are shown.',
 labs:[['Albumin','4.2 g/dL (3.5-5.5)'],['Urine protein','Negative'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['ALT','20 U/L (10-40)'],['TSH','1.8 microU/mL (0.5-4.5)'],['BNP','42 pg/mL (less than 100)'],['Echocardiogram','Normal function, normal right heart pressure'],['Venous duplex','No thrombosis, no venous insufficiency'],['Sodium','139 mEq/L (136-145)'],['Hemoglobin','13.2 g/dL (12.0-16.0)']],
 ask:'Which mechanism best explains her edema and its poor response to diuretics?',
 c:[
  ['Lymphatic obstruction causes nonpitting edema', 'The edema pits and there is no lymphatic disease.'],
  ['Increased capillary permeability from an allergic reaction', 'There are no signs of allergy or inflammation.'],
  ['The drug causes renal sodium retention like NSAIDs', 'Calcium channel blocker edema is not mainly from sodium retention.'],
  ['The drug dilates precapillary arterioles more than venules, raising capillary hydrostatic pressure in the legs without whole-body sodium retention', 'Correct. Dihydropyridine calcium channel blockers (amlodipine, nifedipine) cause dose-related ankle edema by arteriolar vasodilation without matching venodilation, so more pressure is transmitted to the capillaries and fluid filters into the interstitium (Starling forces). Because total body sodium is not increased, diuretics help little and may cause volume depletion. Adding an ACE inhibitor or ARB (which dilates venules too), lowering the dose, or switching drugs reduces it. Other edema mechanisms are low oncotic pressure (nephrotic syndrome, cirrhosis), increased permeability (inflammation), sodium retention (heart failure, kidney disease), and lymphatic obstruction.'],
  ['Heart failure causes sodium retention and venous congestion', 'BNP, JVP, and echocardiography are normal.'],
  ['Hypoalbuminemia lowers plasma oncotic pressure', 'Albumin is normal.'],
  ['Hypothyroidism causes myxedema', 'TSH is normal.']
 ], a:3,
 k:'Dihydropyridine calcium channel blocker edema comes from precapillary arteriolar dilation raising capillary hydrostatic pressure; diuretics help little; adding an ACE inhibitor or ARB or lowering the dose helps.'
},
{
 id:'gp216', s:'General principles', d:'Pharmacology',
 q:'A pharmacology laboratory studies a G protein-coupled receptor that is expressed at high levels in a cultured cell line. In these cells, the receptor shows measurable activity even without any ligand, producing a baseline level of cyclic AMP. The investigators add three compounds alone and in combination and measure cAMP as a percentage of baseline. Compound X is the natural hormone. Compound Y binds the same site. Compound Z also binds the same site. The cell line is derived from human embryonic kidney cells and does not express the receptor normally; the receptor gene was added to the cells in the laboratory. In cells without the added receptor, none of the compounds changes cAMP. The receptor is coupled to the stimulatory G protein. Each compound is tested at a concentration high enough to occupy nearly all receptors. The results are shown.',
 ex:[{t:'bar',title:'cAMP response (% of unstimulated baseline)',cats:['No drug','X alone','Y alone','Z alone','X + Y','X + Z'],series:[{name:'cAMP',vals:[100,400,100,40,110,45]}],y:{label:'% of baseline',max:450}}],
 labs:[['Receptor type','Gs-coupled GPCR'],['Receptor expression','High (constitutive activity present)'],['Baseline cAMP','Measurable without ligand'],['Binding site','X, Y, and Z compete for the same site'],['Effect of Y on Z response','Y blocks the decrease caused by Z'],['Pertussis toxin','No effect'],['Cholera toxin','Raises cAMP in all conditions'],['Forskolin','Raises cAMP in all conditions'],['Cell viability','Normal'],['Replicates','4 per condition']],
 ask:'Which statement correctly classifies compounds Y and Z?',
 c:[
  ['Z is a partial agonist because it lowers cAMP', 'Partial agonists raise activity above baseline when given alone.'],
  ['Y is a neutral antagonist with no effect on baseline activity, and Z is an inverse agonist that lowers constitutive receptor activity below baseline', 'Correct. Some receptors are partly active without ligand (constitutive activity), especially when overexpressed. An agonist (X) increases activity. A neutral antagonist (Y) binds without changing baseline activity but blocks both agonists and inverse agonists. An inverse agonist (Z) stabilizes the inactive state and lowers activity below baseline. Many drugs labeled antagonists, such as H1 antihistamines and some beta blockers and antipsychotics, are inverse agonists at constitutively active receptors.'],
  ['Y and Z are both agonists acting on a Gi-coupled receptor', 'The receptor is Gs-coupled, and pertussis toxin has no effect.'],
  ['Y is a physiologic antagonist acting at a different receptor', 'Y binds the same site.'],
  ['Z is a noncompetitive antagonist acting on adenylyl cyclase', 'Z competes at the same receptor site and forskolin still works.'],
  ['Y is a partial agonist and Z is a full agonist', 'Neither raised cAMP above baseline.'],
  ['Y is an inverse agonist and Z is a neutral antagonist', 'Y did not change baseline; Z lowered it.']
 ], a:1,
 k:'With constitutive receptor activity: agonists raise activity, neutral antagonists leave baseline unchanged but block other ligands, and inverse agonists lower activity below baseline (e.g., H1 antihistamines).'
},
{
 id:'gp217', s:'General principles', d:'Microbiology',
 q:'A 22-year-old woman comes to the clinic because of vaginal discharge and pain with urination for 5 days. She has had two new sexual partners in the past 2 months and uses condoms inconsistently. She also has pain in her right wrist and small pustules on her forearms. Temperature is 37.9 C, pulse 92/min, and blood pressure 116/72 mm Hg. Pelvic examination shows mucopurulent cervical discharge and cervical friability without adnexal tenderness. The right wrist has tenosynovitis. Swabs from the cervix and a skin pustule are sent for culture along with nucleic acid testing. The laboratory plates the cervical sample on a chocolate agar medium that contains vancomycin, colistin, nystatin, and trimethoprim and incubates it in carbon dioxide. She has no history of sexually transmitted infections and has never been pregnant. Her last menstrual period began 6 days ago. She takes oral contraceptives and has no drug allergies. She has had no abdominal pain or rash elsewhere. Her physician explains that the medium is designed to grow her suspected organism while suppressing the many other bacteria and fungi that normally live in the genital tract. Blood cultures are also drawn. Laboratory studies are shown.',
 labs:[['Gram stain, cervical','Gram-negative diplococci inside neutrophils'],['Culture medium','Chocolate agar with vancomycin, colistin, nystatin, trimethoprim'],['Growth','Oxidase-positive colonies at 48 hours'],['Carbohydrate use','Glucose only, not maltose'],['NAAT, gonorrhea','Positive'],['NAAT, chlamydia','Negative'],['HIV antibody','Negative'],['RPR','Nonreactive'],['hCG','Negative'],['Blood culture','Pending']],
 ask:'What is the purpose of the antimicrobials added to this culture medium?',
 c:[
  ['They promote growth of Mycobacterium tuberculosis', 'Lowenstein-Jensen medium is used for mycobacteria.'],
  ['They provide the X and V factors needed for growth', 'X and V factors are needed for Haemophilus and are released by heating blood in chocolate agar.'],
  ['They provide iron and cysteine for growth', 'Iron and cysteine are added to BCYE for Legionella.'],
  ['They inhibit Chlamydia so it does not overgrow', 'Chlamydia does not grow on agar; it is obligately intracellular.'],
  ['They kill N. gonorrhoeae so that other pathogens can be detected', 'The antibiotics select for, not against, Neisseria.'],
  ['They detect antibiotic resistance in the isolate', 'Susceptibility testing is done separately.'],
  ['They suppress the normal flora of the genital tract (gram-positive bacteria, other gram-negatives, yeast, and Proteus swarming) so that Neisseria gonorrhoeae can grow', 'Correct. Thayer-Martin medium is chocolate agar (heated blood that releases nutrients) made selective by vancomycin (gram-positives), colistin (most gram-negatives other than Neisseria), nystatin (fungi), and trimethoprim (Proteus swarming). N. gonorrhoeae is fastidious and grows best in CO2. Sites with many other organisms (cervix, rectum, pharynx) need selective media; sterile sites such as blood, joint fluid, or CSF can be plated on plain chocolate agar. N. gonorrhoeae ferments only glucose, while N. meningitidis uses glucose and maltose. Disseminated gonococcal infection causes tenosynovitis, dermatitis, and arthritis.']
 ], a:6,
 k:'Thayer-Martin = chocolate agar plus vancomycin, colistin, nystatin, trimethoprim to suppress normal flora so N. gonorrhoeae grows from nonsterile sites; gonococci use glucose only.'
},
{
 id:'gp218', s:'General principles', d:'Immunology',
 q:'An immunology laboratory studies antibody class switching using naive human B cells purified from blood. Cells are cultured for 10 days with different combinations of stimuli, and the antibody isotypes secreted into the medium are measured. All cultures that receive a stimulus mimicking the interaction with an activated helper T cell produce antibodies, while B cells cultured with cytokines alone make only small amounts of IgM. The investigators also test B cells from a boy with recurrent Pneumocystis pneumonia and very high IgM, whose T cells are known to be abnormal, cultured with soluble CD40 ligand. The cultures are done in triplicate, and cell viability is similar in all wells at the end of the experiment. The results are shown.',
 ex:[{t:'table',title:'Secreted antibody isotypes after 10 days',head:['Culture condition','IgM','IgG','IgA','IgE'],rows:[['Cytokines only (no CD40 signal)','Low','None','None','None'],['CD40 ligand alone','High','Low','None','None'],['CD40 ligand + IL-4','Moderate','Moderate','None','High'],['CD40 ligand + TGF-beta','Moderate','Low','High','None'],['CD40 ligand + IFN-gamma','Moderate','High (opsonizing subclasses)','None','None'],['Patient B cells + CD40 ligand + IL-4','Moderate','Moderate','None','High']]}],
 labs:[['B-cell purity','Over 98% CD19+'],['AID expression with CD40L','Induced'],['AID expression without CD40L','Not induced'],['Patient T-cell CD40L after activation','Absent'],['Patient B-cell CD40','Normal'],['Patient serum IgM','High'],['Patient serum IgG, IgA, IgE','Low'],['Patient lymph node biopsy (prior)','No germinal centers'],['Viability, all cultures','Over 85%'],['Replicates','3 per condition']],
 ask:'Which conclusion is best supported by these data?',
 c:[
  ['The patient lacks CD40 on his B cells', 'His B-cell CD40 is normal; his T cells lack CD40L.'],
  ['Cytokines alone are sufficient to cause class switching', 'Cytokines alone produced only small amounts of IgM.'],
  ['IFN-gamma induces switching to IgA', 'IFN-gamma drives opsonizing IgG subclasses.'],
  ['CD40 ligand alone gives high IgE', 'IgE required IL-4.'],
  ['The patient B cells cannot class switch because they lack AID', 'His B cells switched normally with CD40L.'],
  ['CD40 signaling is required to induce class switching, and the cytokine present determines the isotype; the patient B cells switch normally when given CD40 ligand, so his defect lies in his T cells', 'Correct. Class switch recombination requires CD40 on B cells to be engaged by CD40L on activated T follicular helper cells, which induces activation-induced cytidine deaminase (AID). Cytokines direct the target: IL-4 (and IL-13) to IgE and IgG4, TGF-beta to IgA, and IFN-gamma to opsonizing IgG subclasses. X-linked hyper-IgM syndrome is caused by absent CD40L on T cells; the B cells themselves are normal, so they switch when CD40L is supplied. Patients lack germinal centers and have opportunistic infections such as Pneumocystis because CD40L also activates macrophages.'],
  ['TGF-beta induces switching to IgE', 'TGF-beta drives IgA; IL-4 drives IgE.']
 ], a:5,
 k:'Class switching requires CD40-CD40L (inducing AID) plus cytokines that pick the isotype: IL-4 to IgE, TGF-beta to IgA, IFN-gamma to opsonizing IgG; X-linked hyper-IgM is a T-cell CD40L defect.'
},
{
 id:'bc133', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 46-year-old man comes to the clinic because of a hot, swollen, painful big toe that woke him from sleep 2 days ago. This is his third attack in a year. He recently started drinking 2 to 3 liters a day of sweetened soft drinks and fruit juices while working outdoors in the summer heat, and he drinks beer on weekends. He takes no diuretics. Temperature is 37.6 C, pulse 88/min, and blood pressure 142/88 mm Hg. Body mass index is 33 kg/m2. The first metatarsophalangeal joint is red, swollen, and exquisitely tender. Joint aspiration shows needle-shaped crystals that are negatively birefringent. A research study he joins gives him an intravenous fructose load and measures serum uric acid and purine metabolites in his blood over 60 minutes. He has no history of kidney stones or kidney disease. His father also had gout. He eats red meat several times a week. He has no tophi. After the attack resolves, his physician advises him to reduce his intake of sweetened beverages, and he asks why sugar would affect his gout. Laboratory studies are shown.',
 labs:[['Serum uric acid, fasting','8.9 mg/dL (3.5-7.2)'],['Serum uric acid, 60 min after fructose','10.4 mg/dL'],['Hepatic ATP after fructose (MR spectroscopy)','Fell 40%'],['Plasma inosine and hypoxanthine after fructose','Increased'],['Serum phosphate after fructose','Fell'],['Triglycerides','286 mg/dL (less than 150)'],['Creatinine','1.0 mg/dL (0.7-1.3)'],['24-h urine uric acid','420 mg (underexcretor range)'],['Joint fluid','Monosodium urate crystals, 28,000 WBC/mm3'],['Glucose','104 mg/dL (70-99)']],
 ask:'Which mechanism best explains how a fructose load raises his uric acid?',
 c:[
  ['Fructose causes tumor lysis', 'There is no cell lysis.'],
  ['Fructose activates HGPRT, recycling purines', 'Increased salvage would lower uric acid.'],
  ['Fructokinase rapidly phosphorylates fructose using ATP and trapping phosphate, so ATP falls and AMP rises, and AMP is degraded through inosine and hypoxanthine to uric acid by xanthine oxidase', 'Correct. Hepatic fructokinase is not feedback regulated, so a fructose load quickly converts ATP to ADP and traps phosphate as fructose-1-phosphate. Low phosphate releases inhibition of AMP deaminase, and AMP is broken down to IMP, inosine, hypoxanthine, xanthine, and uric acid (xanthine oxidase). Fructose also feeds lipogenesis (high triglycerides). Sugary drinks, alcohol (especially beer, with purines and lactate competing for renal excretion), red meat, obesity, and diuretics raise gout risk. Most people with gout underexcrete uric acid.'],
  ['Fructose increases kidney uric acid excretion', 'Excretion does not rise enough to offset production.'],
  ['Fructose is converted directly to uric acid', 'Fructose carbons do not become uric acid; purine nucleotide breakdown does.'],
  ['Fructose inhibits xanthine oxidase', 'Inhibiting xanthine oxidase would lower uric acid; allopurinol works this way.'],
  ['Fructose blocks PRPP synthetase', 'PRPP synthetase overactivity, not inhibition, raises uric acid.']
 ], a:2,
 k:'Fructose loads deplete hepatic ATP and phosphate via unregulated fructokinase; AMP is degraded to uric acid, so sugary drinks raise gout risk (as do beer, obesity, diuretics).'
},
{
 id:'bc134', s:'Biochem & genetics', d:'Genetics',
 q:'A 6-year-old boy is evaluated for intellectual disability, hyperactivity, poor eye contact, and hand flapping. He has a long face, large protruding ears, and soft, hyperextensible finger joints. His mother had early menopause at 38. Genetic testing shows more than 200 CGG repeats in the 5-prime untranslated region of the FMR1 gene with methylation of the promoter. A neuroscience lecture uses his case to explain what the missing protein normally does in neurons. In mouse models lacking the protein, dendritic spines are long, thin, and immature, and protein synthesis at synapses after metabotropic glutamate receptor activation is greatly increased. The lecturer presents data comparing normal and knockout neurons. Laboratory and experimental findings are shown.',
 labs:[['FMR1 CGG repeats','More than 200, methylated'],['FMRP protein in lymphocytes','Absent'],['Mother FMR1 repeats','Premutation (88)'],['Synaptic protein synthesis after mGluR5 activation (mouse knockout)','Increased 3-fold'],['Dendritic spines (knockout)','Long, thin, immature'],['Long-term depression (knockout)','Exaggerated'],['Karyotype','46,XY'],['TSH','2.0 microU/mL (0.7-6.0)'],['Echocardiogram','Mitral valve prolapse'],['Testicular volume','Normal for age']],
 ask:'What is the normal function of the protein missing in this child?',
 c:[
  ['It is a methyltransferase that silences the FMR1 gene', 'Methylation silences FMR1; FMRP is the product that is lost.'],
  ['It is an RNA-binding protein that represses translation of specific messenger RNAs at synapses, limiting protein synthesis triggered by metabotropic glutamate receptors', 'Correct. Fragile X syndrome results from CGG expansion over 200 in FMR1, which causes promoter methylation and silencing, so FMR protein (FMRP) is absent. FMRP binds mRNAs and stalls their translation in dendrites. Without it, mGluR5-driven local protein synthesis is excessive, producing immature dendritic spines and abnormal synaptic plasticity, which underlies intellectual disability and autism features. Other features are macroorchidism after puberty, long face, large ears, joint laxity, and mitral prolapse. Premutation carriers (55-200) risk primary ovarian insufficiency and late-onset tremor-ataxia.'],
  ['It is an enzyme that synthesizes glutamate', 'FMRP is not a metabolic enzyme.'],
  ['It is a toxic protein made from the expanded repeat', 'The expanded gene is silenced; toxic RNA occurs in the premutation, not the full mutation.'],
  ['It is a structural protein of the myelin sheath', 'FMRP is a neuronal RNA-binding protein.'],
  ['It is an ion channel that conducts calcium', 'FMRP is not an ion channel.'],
  ['It is a transcription factor that activates neuronal genes', 'FMRP acts on mRNA translation, not transcription.']
 ], a:1,
 k:'Fragile X: CGG expansion over 200 methylates and silences FMR1; FMRP normally represses synaptic mRNA translation, so its loss causes excessive mGluR5-driven protein synthesis and immature dendritic spines.'
},
{
 id:'bc135', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 9-year-old boy is evaluated because he cries and has burning, stinging pain in his hands and face within 10 minutes of going outside on sunny days, even in winter. The pain lasts for hours and is relieved by cold water. His skin does not blister, but it becomes red and swollen after longer exposure. He avoids outdoor recess. Temperature is 36.8 C, pulse 88/min. Examination shows mild thickening of the skin over the knuckles and small shallow scars on the nose, but no blisters, hypertrichosis, or hyperpigmentation. His urine is normal in color. Testing of his blood shows a markedly elevated level of a heme precursor in red cells, which fluoresces under ultraviolet light. Genetic testing finds a variant in the gene for the enzyme that inserts iron into the porphyrin ring. His older sister has similar but milder symptoms. His parents have no skin problems. He has had no abdominal pain, dark urine, or neurologic symptoms. He has no anemia. His family is told that the disorder can also affect the liver over time, and that it is different from the more common type of porphyria that causes blisters in adults. He is otherwise healthy and growing normally. Laboratory studies are shown.',
 labs:[['Erythrocyte free protoporphyrin','Markedly elevated'],['Zinc protoporphyrin','Mildly elevated'],['Urine porphyrins','Normal'],['Urine porphobilinogen','Normal'],['Plasma fluorescence peak','About 634 nm'],['Hemoglobin','12.0 g/dL (11.5-15.5)'],['MCV','77 fL (77-95)'],['ALT','34 U/L (10-40)'],['Gallbladder ultrasound','Small gallstones'],['Gene','FECH (ferrochelatase)']],
 ask:'Which statement best explains his symptoms and the normal urine?',
 c:[
  ['Ferrochelatase deficiency causes protoporphyrin to accumulate in red cells and skin, where light activates it to damage tissue; protoporphyrin is not water soluble, so it is excreted in bile rather than urine', 'Correct. Erythropoietic protoporphyria is caused by reduced ferrochelatase, the last enzyme of heme synthesis (in mitochondria), which inserts Fe2+ into protoporphyrin IX. Protoporphyrin builds up in red cells, plasma, skin, and liver. Light (around 400 nm) excites it, generating reactive oxygen species that cause immediate painful phototoxicity without blistering, unlike porphyria cutanea tarda (UROD deficiency, blisters, hypertrichosis). Protoporphyrin is hydrophobic and excreted in bile, so urine is normal, and it can cause gallstones and liver disease. Afamelanotide or sun protection reduce attacks.'],
  ['Porphobilinogen deaminase deficiency causes acute neurovisceral attacks', 'This is acute intermittent porphyria; there is no neurovisceral illness and PBG is normal.'],
  ['ALA dehydratase inhibition by lead causes photosensitivity', 'Lead does not cause this phototoxic pain.'],
  ['Uroporphyrinogen decarboxylase deficiency causes water-soluble porphyrins in urine', 'This describes porphyria cutanea tarda with blisters and dark urine.'],
  ['Xeroderma pigmentosum causes failed DNA repair after UV', 'XP causes freckling and skin cancers, not immediate pain.'],
  ['Heme oxygenase deficiency causes high bilirubin', 'Heme oxygenase breaks down heme and is not involved.'],
  ['ALA synthase deficiency causes sideroblastic anemia', 'X-linked sideroblastic anemia is an ALAS2 deficiency without photosensitivity.']
 ], a:0,
 k:'Erythropoietic protoporphyria (ferrochelatase deficiency): protoporphyrin builds up in red cells and skin, causing immediate painful phototoxicity without blisters; it is excreted in bile (normal urine) and can cause gallstones and liver disease.'
},
{
 id:'bc136', s:'Biochem & genetics', d:'Genetics',
 q:'A couple who are first cousins come for preconception counseling. Their fathers are brothers. Neither has any known genetic disease, and there is no family history of autosomal recessive disorders. They have heard that children of cousins have a higher chance of birth defects and ask how genetic relatedness changes the chance that their child will inherit two identical copies of a gene variant from a shared ancestor. The genetic counselor draws a pedigree tracing the path from the shared grandparents through both parents to their future child and explains the calculation. The counselor also offers expanded carrier screening. The key values are shown.',
 labs:[['Relationship','First cousins (fathers are brothers)'],['Shared ancestors','Two paternal grandparents'],['Proportion of genes shared by first cousins','1/8'],['Background risk of birth defects','About 3%'],['Added risk for first-cousin couples','About 2-3%'],['Known recessive disease in family','None'],['Expanded carrier screening','Offered'],['Maternal age','29'],['Paternal age','31'],['Ancestry','Same community']],
 ask:'What is the probability that their child will be homozygous by descent at any given gene locus (the inbreeding coefficient)?',
 c:[
  ['0, because no recessive disease is known in the family', 'Unknown shared carrier variants still create risk.'],
  ['1/2', 'This is the proportion of genes shared by a parent and child.'],
  ['1/8', 'This is the proportion of genes the cousins share, not the inbreeding coefficient of their child.'],
  ['1/32', 'This counts only one shared ancestor.'],
  ['1/64', 'This is the inbreeding coefficient for the child of second cousins.'],
  ['1/16', 'Correct. First cousins share about 1/8 of their genes by descent. The inbreeding coefficient of their child, the chance that at a given locus both alleles are identical copies from one shared ancestor, is 1/16. This can be calculated by tracing paths through each shared grandparent: each path has 5 transmissions (child, two parents, two siblings back to the grandparent), giving (1/2)^5 = 1/32 per ancestor, and 2 ancestors give 1/16. This raises the risk of autosomal recessive disease, adding roughly 2 to 3% to the 3% background risk of birth defects. Carrier screening can identify specific shared risks.'],
  ['1/4', 'This is the chance that full siblings share both alleles identical by descent at a locus.']
 ], a:5,
 k:'First cousins share 1/8 of genes; their child has an inbreeding coefficient of 1/16, raising recessive disease risk (about 2-3% added to the 3% background).'
},
{
 id:'bc137', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 28-year-old woman comes to the clinic because of a large bruise on her thigh after she fell on a bicycle 10 days ago. She noticed the bruise was purple-blue at first, then turned green around the edges after a few days, and now is mostly yellow. She has no other bruises and no history of bleeding problems. A student asks what causes these color changes. The physician explains that macrophages in the tissue break down the hemoglobin from the leaked red cells, and that the first step releases a gas that the body also exhales in small amounts. Temperature is 36.8 C, pulse 74/min, and blood pressure 116/72 mm Hg. Examination shows a 10-cm yellow-green ecchymosis on the lateral thigh. Laboratory studies are shown.',
 labs:[['Hemoglobin','13.6 g/dL (12.0-16.0)'],['Platelet count','262,000/mm3 (150,000-400,000)'],['PT','12.1 s (11-13.5)'],['aPTT','29 s (25-35)'],['Total bilirubin','0.8 mg/dL (0.1-1.0)'],['Carboxyhemoglobin','1.4% (less than 3 in nonsmokers)'],['Exhaled carbon monoxide','Normal'],['Ferritin','52 ng/mL (15-150)'],['Haptoglobin','Normal'],['Bruise color sequence','Purple-blue, green, yellow']],
 ask:'Which enzyme catalyzes the first step that changes the color of the bruise from purple to green?',
 c:[
  ['Xanthine oxidase, which oxidizes purines', 'Xanthine oxidase acts on purines, not heme.'],
  ['ALA synthase, which begins heme synthesis', 'This is the first enzyme of heme synthesis.'],
  ['Ferrochelatase, which inserts iron into protoporphyrin', 'Ferrochelatase is a heme synthesis enzyme.'],
  ['Biliverdin reductase, which forms green bilirubin', 'Biliverdin reductase forms yellow bilirubin from green biliverdin.'],
  ['Heme oxygenase, which opens the heme ring to form green biliverdin, releasing iron and carbon monoxide', 'Correct. In macrophages, heme oxygenase (inducible HO-1) cleaves heme to biliverdin (green), free iron (stored as ferritin and hemosiderin, golden brown), and carbon monoxide, the only endogenous source of CO (raising carboxyhemoglobin slightly in hemolysis). Biliverdin reductase then converts biliverdin to bilirubin (yellow). Unconjugated bilirubin binds albumin and is carried to the liver for conjugation by UGT1A1. This sequence explains a bruise changing from purple to green to yellow.'],
  ['UDP-glucuronosyltransferase, which conjugates bilirubin', 'Conjugation occurs in the liver, not in the bruise.'],
  ['Myeloperoxidase, which gives pus a green color', 'Myeloperoxidase is a neutrophil enzyme, not part of heme breakdown in bruises.']
 ], a:4,
 k:'Heme oxygenase cleaves heme to green biliverdin, iron, and carbon monoxide; biliverdin reductase forms yellow bilirubin, explaining the purple-green-yellow bruise sequence.'
},
{
 id:'bc138', s:'Biochem & genetics', d:'Genetics',
 q:'A 30-year-old woman and her partner are referred for genetic counseling during preconception planning. The son of her sister has spinal muscular atrophy type 1, confirmed by absence of both copies of exon 7 of SMN1. The woman underwent SMN1 copy number testing, which showed two copies of SMN1, and she was told she is "not a carrier." Her partner has not yet been tested. She asks whether a result of two copies rules out being a carrier. The counselor explains how the test works and why the result lowers but does not remove her risk, given her family history and her ancestry. Her ancestry is mixed African American and European. Her sister and the father of the affected child were both confirmed to be carriers after the diagnosis. The woman has no symptoms and normal muscle strength. The counselor explains that most carriers have one copy of SMN1 on one chromosome 5 and none on the other, but that some people carry two copies on the same chromosome. The results are shown.',
 labs:[['Patient SMN1 copy number','2'],['Patient SMN1 c.*3+80T>G variant (linked to duplication)','Present'],['Sister SMN1 copy number','1 (carrier)'],['Nephew SMN1 copy number','0'],['Partner SMN1 copy number','Pending'],['Test method','Quantitative PCR of exon 7 copy number'],['Population carrier frequency','About 1 in 50'],['Proportion of carriers with 2+0 arrangement (some ancestries)','Higher, up to about 1 in 3 in African ancestry'],['Patient ancestry','African American'],['Partner ancestry','European']],
 ask:'Why does a result of two SMN1 copies not fully rule out carrier status for her?',
 c:[
  ['Her result is a laboratory error, and repeating the same test will show one copy', 'The issue is test design, not error.'],
  ['Her two copies may both be SMN2, which the test cannot distinguish', 'The assay distinguishes SMN1 from SMN2 at exon 7.'],
  ['SMA is X-linked, so carrier testing in women is unreliable', 'SMA is autosomal recessive.'],
  ['The test counts total copies; she could have two copies on one chromosome 5 and none on the other (a 2+0 silent carrier), which is more likely given the duplication-linked variant and her ancestry', 'Correct. SMA (autosomal recessive) is usually caused by homozygous deletion of SMN1 exon 7; SMN2 copy number modifies severity, and therapies (nusinersen, risdiplam, gene therapy) target this pathway. Carrier testing by quantitative PCR measures SMN1 copy number but not which chromosome carries the copies. A 2+0 carrier has a duplicated SMN1 on one chromosome and a deletion on the other, giving a normal count. Linked markers such as c.*3+80T>G increase the likelihood of a duplication, and 2+0 arrangements are more common in some ancestries, so residual risk is reported and partner testing guides overall risk.'],
  ['She has an extra SMN1 copy that will make her children affected', 'Duplication itself does not cause disease.'],
  ['The test detects only point mutations, not deletions', 'The test measures exon 7 copy number, which detects the common deletion.'],
  ['Carrier status cannot be tested in relatives of affected children', 'Testing is offered to relatives.']
 ], a:3,
 k:'SMN1 copy-number carrier testing can miss 2+0 carriers (duplication on one chromosome, deletion on the other), more common in some ancestries; report residual risk and test the partner.'
},
{
 id:'bc139', s:'Biochem & genetics', d:'Biochemistry',
 q:'A cell biology class studies how cells regulate iron uptake and storage. Cultured human cells are grown in iron-poor medium or iron-rich medium for 24 hours. The investigators measure mRNA and protein for transferrin receptor 1 (which takes iron into cells) and ferritin (which stores iron). They also measure binding of a cytoplasmic protein to stem-loop structures in the untranslated regions of these mRNAs. In iron-poor cells, the binding protein attaches to a stem-loop in the 5-prime UTR of ferritin mRNA and to several stem-loops in the 3-prime UTR of transferrin receptor mRNA. The protein is the same one that, in its iron-bound form, acts as the enzyme aconitase. Cells grown in iron-rich medium are also tested after a mutation is introduced into the stem-loop of the ferritin mRNA. Protein levels are measured by immunoblotting, and mRNA levels by quantitative PCR. The results are shown.',
 ex:[{t:'table',title:'Cellular responses to iron (relative to baseline)',head:['Measurement','Iron-poor medium','Iron-rich medium'],rows:[['Binding protein attached to stem-loops','High','Low'],['Ferritin mRNA','Unchanged','Unchanged'],['Ferritin protein','Low','High'],['Transferrin receptor mRNA','High (stable)','Low (degraded)'],['Transferrin receptor protein','High','Low'],['Cellular iron uptake','Increased','Decreased']]}],
 labs:[['Cell type','Cultured hepatoma cells'],['Iron-poor medium','Deferoxamine added'],['Iron-rich medium','Ferric ammonium citrate added'],['Binding protein activity with iron','Lost (iron-sulfur cluster forms)'],['Ferritin mRNA translation, iron-poor','Blocked at initiation'],['Transferrin receptor mRNA half-life, iron-poor','Long'],['Transferrin receptor mRNA half-life, iron-rich','Short'],['DMT1 3-prime stem-loop','Present'],['Ferroportin 5-prime stem-loop','Present'],['Replicates','3']],
 ask:'Which statement best explains how iron controls these two proteins?',
 c:[
  ['Iron acts as a transcription factor that increases ferritin gene transcription', 'Ferritin mRNA levels do not change; control is at translation.'],
  ['Iron regulates both proteins through microRNAs only', 'The data show an RNA-binding protein acting on stem-loops.'],
  ['Transferrin receptor mRNA is degraded when iron is low', 'It is stabilized when iron is low.'],
  ['The binding protein promotes ferritin translation in low iron', 'Binding at the 5-prime IRE blocks ferritin translation.'],
  ['Hepcidin binds the stem-loops directly', 'Hepcidin is a hormone that degrades ferroportin, not an RNA-binding protein.'],
  ['Both proteins rise in iron deficiency', 'Ferritin falls while transferrin receptor rises.'],
  ['In low iron, iron regulatory proteins bind iron-responsive elements, blocking ferritin translation (5-prime site) and stabilizing transferrin receptor mRNA (3-prime sites); in high iron, the proteins release the mRNAs, reversing both effects', 'Correct. Iron regulatory proteins (IRP1, IRP2) sense cytosolic iron. When iron is low, they bind iron-responsive elements (IREs). Binding at a 5-prime IRE (ferritin, ferroportin) blocks translation; binding at 3-prime IREs (transferrin receptor, DMT1) protects mRNA from degradation. So iron deficiency raises iron uptake and lowers storage and export. When iron is high, IRP1 forms an iron-sulfur cluster (becoming aconitase) and IRP2 is degraded, so ferritin is made and transferrin receptor mRNA is broken down. This post-transcriptional control acts within individual cells, while hepcidin controls body iron at the level of absorption and release.']
 ], a:6,
 k:'Iron regulatory proteins bind IREs when iron is low: 5-prime IRE (ferritin, ferroportin) blocks translation; 3-prime IRE (transferrin receptor, DMT1) stabilizes mRNA; high iron reverses this.'
},
{
 id:'mu171', s:'Multisystem', d:'Pathology',
 q:'An 82-year-old woman is brought to the clinic by her son after her third fall in 6 months. She lives alone and recently fell in the bathroom at night while getting up to urinate. She has lost 5 kg over the past year without trying, feels exhausted, walks slowly, and has trouble getting out of a chair. She takes amlodipine, hydrochlorothiazide, oxybutynin for urinary urgency, zolpidem for sleep, and a nighttime cold medicine containing diphenhydramine. Temperature is 36.6 C, pulse 76/min, and blood pressure 142/78 mm Hg lying and 118/66 mm Hg after standing for 3 minutes, with lightheadedness. Grip strength is weak. She takes 18 seconds to stand from a chair, walk 3 meters, turn, walk back, and sit down. Vision is corrected with glasses. Cognitive screening shows mild impairment. Laboratory studies are shown.',
 labs:[['Sodium','132 mEq/L (136-145)'],['Potassium','3.4 mEq/L (3.5-5.0)'],['Creatinine','1.1 mg/dL (0.6-1.2)'],['eGFR','46 mL/min/1.73 m2'],['Hemoglobin','11.8 g/dL (12.0-16.0)'],['25-hydroxyvitamin D','14 ng/mL (30-100)'],['TSH','2.6 microU/mL (0.5-4.5)'],['Vitamin B12','410 pg/mL (200-900)'],['Albumin','3.4 g/dL (3.5-5.5)'],['Timed Up and Go','18 seconds (fall risk above 12)']],
 ask:'Which intervention is most likely to reduce her risk of future falls?',
 c:[
  ['Stopping or reducing the sedating, anticholinergic, and blood pressure-lowering drugs and starting a supervised exercise program with strength and balance training', 'Correct. Frailty (weight loss, exhaustion, weakness, slow gait, low activity) raises the risk of falls, disability, and death. Falls usually have several causes: medications (sedatives, anticholinergics, antihypertensives causing orthostatic hypotension, diuretics), weakness, gait and balance problems, vision, cognition, and the home environment. The most effective interventions are exercise with balance and strength training and medication review (deprescribing zolpidem, diphenhydramine, oxybutynin, and adjusting antihypertensives), plus home safety changes and vitamin D repletion if deficient. Hip protectors and bisphosphonates reduce fracture risk rather than falls.'],
  ['Prescribing bed rest until her strength returns', 'Bed rest worsens deconditioning.'],
  ['Starting high-dose vitamin D alone without other changes', 'Vitamin D alone, especially high intermittent doses, does not reliably prevent falls.'],
  ['Adding a benzodiazepine to improve sleep quality', 'Benzodiazepines increase falls in older adults.'],
  ['Placing a urinary catheter to avoid nighttime trips', 'Catheters cause infection and are not a fall prevention method.'],
  ['Restraining her in bed at night', 'Restraints increase injuries and are not a prevention strategy.'],
  ['Increasing the diuretic dose to treat low sodium', 'Diuretics worsen orthostasis and low sodium.']
 ], a:0,
 k:'Fall prevention in frail older adults: deprescribe sedating, anticholinergic, and orthostasis-causing drugs, and use strength and balance exercise plus home safety; frailty = weight loss, exhaustion, weakness, slow gait, low activity.'
},
{
 id:'mu172', s:'Multisystem', d:'Physiology',
 q:'A full-term newborn girl is delivered at home in winter by a relative and is brought to the hospital 3 hours later. She was dried briefly but not wrapped and was left uncovered for some time in a cool room. Temperature is 35.1 C, pulse 168/min, and respirations 62/min. She is pale and lethargic, with cool extremities and mild respiratory distress, but she does not shiver. She is placed under a radiant warmer and given intravenous dextrose. The neonatologist explains to students how newborns generate heat and why cold stress caused her low blood sugar and fast breathing. A biopsy taken from a similar infant at autopsy (from a teaching archive) shows fat cells between the shoulder blades with many small lipid droplets and abundant mitochondria. Laboratory studies are shown.',
 labs:[['Glucose','32 mg/dL (40-90)'],['Arterial pH','7.24 (7.35-7.45)'],['PaCO2','36 mm Hg (35-45)'],['Bicarbonate','15 mEq/L (22-28)'],['Lactate','4.8 mmol/L (0.5-2.2)'],['Plasma norepinephrine','Markedly elevated'],['Free fatty acids','Elevated'],['Oxygen saturation','90% on room air'],['Hematocrit','52% (45-65)'],['Blood culture','Pending']],
 ask:'Which mechanism is the main source of heat production in a newborn during cold stress?',
 c:[
  ['Glycolysis in red blood cells', 'Red cells do not contribute meaningfully to heat production.'],
  ['Insulin-driven glucose oxidation in muscle', 'Insulin is not the driver of nonshivering thermogenesis.'],
  ['Vasodilation of skin vessels to absorb ambient heat', 'Cold causes vasoconstriction to conserve heat.'],
  ['Norepinephrine acting on beta-3 receptors in brown adipose tissue activates lipolysis and uncoupling protein 1 (thermogenin), which lets protons leak across the inner mitochondrial membrane so energy is released as heat instead of ATP', 'Correct. Newborns cannot shiver effectively and rely on nonshivering thermogenesis in brown fat (between the scapulae, around the neck, kidneys, and great vessels). Cold triggers sympathetic norepinephrine release; beta-3 receptors raise cAMP, activate hormone-sensitive lipase, and the released fatty acids activate UCP1, which dissipates the proton gradient as heat. This consumes oxygen and glucose, so cold stress causes hypoglycemia, hypoxemia, metabolic acidosis, and increased breathing. Brown fat has many mitochondria (iron-containing cytochromes give its color) and multilocular lipid droplets.'],
  ['Increased thyroid hormone release causing heat within minutes', 'Thyroid effects are slower and not the main acute mechanism.'],
  ['Shivering of skeletal muscle', 'Newborns have limited shivering ability.'],
  ['Breakdown of white fat for ATP synthesis', 'White fat stores energy and has few mitochondria and no UCP1.']
 ], a:3,
 k:'Newborn nonshivering thermogenesis: norepinephrine (beta-3) activates brown fat lipolysis and UCP1 (thermogenin), uncoupling oxidative phosphorylation to make heat; cold stress causes hypoglycemia and acidosis.'
},
{
 id:'mu173', s:'Multisystem', d:'Biochemistry',
 q:'A 14-month-old girl is evaluated for developmental delay, coarse facial features, and noisy breathing. She sat at 10 months and is not yet standing. She has had frequent ear infections and an umbilical hernia. Temperature is 36.9 C, pulse 120/min, and respirations 32/min. She has a large head, thick lips, a large tongue, a flat nasal bridge, and cloudy corneas. The liver and spleen are enlarged. She has stiff joints and a hump in her lower back. A heart murmur of mitral regurgitation is heard. Urine testing shows excess glycosaminoglycans. Enzyme assays of her leukocytes show absent activity of alpha-L-iduronidase. Her parents ask about treatment options, including an intravenous enzyme infusion they read about. Laboratory studies are shown.',
 labs:[['Urine glycosaminoglycans','Markedly elevated (dermatan and heparan sulfate)'],['Leukocyte alpha-L-iduronidase','Absent'],['Iduronate-2-sulfatase','Normal'],['Echocardiogram','Thickened mitral valve, regurgitation'],['Spine radiograph','Gibbus, beaked vertebrae'],['Ophthalmology','Corneal clouding'],['Hearing','Mixed hearing loss'],['Hemoglobin','11.4 g/dL (10.5-13.5)'],['ALT','42 U/L (10-40)'],['Gene','IDUA, biallelic pathogenic variants']],
 ask:'Why is hematopoietic stem cell transplantation preferred over enzyme infusion alone for this child?',
 c:[
  ['Stem cells replace the defective gene in every cell of the body', 'Donor cells engraft in blood-derived lineages and cross-correct other cells; they do not replace every cell.'],
  ['Stem cell transplant corrects corneal clouding and skeletal disease completely', 'Bone and eye changes improve little after transplant.'],
  ['Enzyme infusion causes the glycosaminoglycans to build up faster', 'ERT reduces storage outside the brain.'],
  ['The disease is caused by a mitochondrial enzyme that infusions cannot reach', 'The defect is in a lysosomal enzyme.'],
  ['Enzyme infusion cannot enter any cell because it lacks mannose-6-phosphate', 'Recombinant enzyme carries mannose-6-phosphate and enters most cells.'],
  ['Infused enzyme does not cross the blood-brain barrier, while donor-derived cells (including microglia) can supply enzyme within the brain and preserve cognition if done early', 'Correct. Hurler syndrome (MPS I, autosomal recessive, alpha-L-iduronidase deficiency) causes lysosomal accumulation of dermatan and heparan sulfate with coarse features, corneal clouding, hepatosplenomegaly, dysostosis multiplex, heart valve disease, airway problems, and progressive intellectual disability. Enzyme replacement (laronidase) taken up via mannose-6-phosphate receptors improves organ disease but does not enter the brain. Hematopoietic stem cell transplant before about age 2 provides donor cells that engraft as microglia and secrete enzyme taken up by neighboring cells (cross-correction), slowing neurologic decline. Hunter syndrome (MPS II) is X-linked without corneal clouding.'],
  ['Stem cell transplant is preferred because the disease is X-linked', 'MPS I is autosomal recessive.']
 ], a:5,
 k:'Hurler syndrome (MPS I, alpha-L-iduronidase, AR): ERT does not cross the blood-brain barrier, so early stem cell transplant (donor microglia cross-correct) is preferred to preserve cognition; Hunter is X-linked without corneal clouding.'
},
{
 id:'mu174', s:'Multisystem', d:'Behavioral science',
 q:'A 34-year-old internal medicine resident calls the program director 2 days after a patient she cared for died. The patient, a 58-year-old man, received a tenfold overdose of insulin because she made an error in an electronic order, which a pharmacist and nurse also did not catch. The patient developed severe hypoglycemia and died despite resuscitation. The error was disclosed to the family. Since then the resident has not slept, has replayed the events constantly, feels intense guilt and shame, doubts whether she should continue in medicine, and is afraid to write orders. She has no thoughts of harming herself, and she has no history of depression. Her vital signs at her employee health visit were normal. Screening results are shown.',
 labs:[['PHQ-9','11'],['Suicidal ideation','Denied'],['GAD-7','14'],['Sleep','About 3 hours per night'],['Alcohol use','Unchanged, 2 drinks per week'],['Prior psychiatric history','None'],['Work hours, past month','78 per week'],['Root cause analysis','Pending, systems factors identified'],['Peer support program','Available at hospital'],['Time since event','2 days']],
 ask:'Which response by the program director is most appropriate?',
 c:[
  ['Wait until she develops depression before offering help', 'Early support is more effective.'],
  ['Advise her not to talk about the event with anyone', 'Isolation worsens second victim distress; confidential peer support helps.'],
  ['Prescribe a benzodiazepine and have her continue her schedule', 'Medication without support or evaluation is not appropriate.'],
  ['Begin disciplinary proceedings before the analysis is complete', 'Punitive approaches discourage reporting; a just culture looks at systems first.'],
  ['Arrange prompt confidential peer support and time off from clinical duties as needed, while the institution analyzes the system failures, and screen for depression and safety', 'Correct. Clinicians involved in a serious adverse event often become second victims, with guilt, intrusive memories, insomnia, anxiety, and loss of confidence; some leave medicine or develop depression or suicidal thoughts. Effective responses include early, structured, confidential peer support, time off if needed, access to mental health care, and a just culture that recognizes system contributions (here, failed pharmacy and nursing checks) while supporting learning. Burnout prevention also relies mainly on system-level changes such as workload and staffing.'],
  ['Tell her to return to work immediately so she does not lose confidence', 'Forcing an immediate return without support can worsen distress.'],
  ['Remove her from the program because she made an error', 'Errors are common and often reflect system failures.']
 ], a:4,
 k:'Clinicians involved in serious errors (second victims) need early confidential peer support, time off if needed, mental health screening, and a just-culture review of system causes.'
},
{
 id:'mu175', s:'Multisystem', d:'Immunology',
 q:'A 44-year-old man with acute myeloid leukemia underwent allogeneic hematopoietic stem cell transplant from an HLA-matched unrelated donor 30 days ago. His counts have recovered. Over the past 5 days he has developed an itchy red rash that began on his palms, soles, and ears and has spread to his trunk, along with large-volume watery diarrhea (2 liters a day) with cramps, and yellowing of his eyes. Temperature is 37.4 C, pulse 104/min, and blood pressure 110/68 mm Hg. There is a maculopapular rash over about 60% of his body surface with some blistering on the palms. He is jaundiced, and the abdomen is diffusely tender. Skin biopsy shows vacuolar change of the basal layer with scattered apoptotic keratinocytes surrounded by lymphocytes. Colon biopsy shows crypt cell apoptosis. Stool infectious studies are negative. Laboratory studies are shown.',
 labs:[['Total bilirubin','5.4 mg/dL (0.1-1.0)'],['Alkaline phosphatase','320 U/L (40-120)'],['ALT','82 U/L (10-40)'],['Leukocyte count','5,200/mm3 (4,500-11,000)'],['Platelet count','68,000/mm3 (150,000-400,000)'],['Stool C. difficile','Negative'],['CMV PCR, blood','Negative'],['Donor chimerism','100% donor'],['Skin biopsy','Basal vacuolization, apoptotic keratinocytes'],['Colon biopsy','Crypt apoptosis']],
 ask:'Which mechanism causes this condition?',
 c:[
  ['Hepatic sinusoidal obstruction syndrome from conditioning', 'SOS causes painful hepatomegaly, weight gain, and ascites, not rash and diarrhea.'],
  ['Donor T cells recognize the recipient tissues as foreign, attacking the skin, liver bile ducts, and gut epithelium', 'Correct. Acute graft-versus-host disease occurs when immunocompetent donor T cells in the graft are activated by host antigen-presenting cells displaying minor histocompatibility antigens (even with HLA matching), aided by cytokines released by conditioning damage. They target epithelium of the skin (rash starting on palms, soles, ears), gut (secretory diarrhea, crypt apoptosis), and liver (bile duct injury, cholestasis). First-line treatment is systemic glucocorticoids. Transfusion-associated GVHD is prevented by irradiating blood products for immunocompromised recipients. Chronic GVHD resembles scleroderma and sicca syndrome.'],
  ['Drug reaction to antibiotics', 'The combination of skin, gut, and liver injury with these biopsy findings points to GVHD.'],
  ['Cytomegalovirus reactivation causing colitis and hepatitis', 'CMV PCR is negative, and biopsies show apoptosis typical of GVHD.'],
  ['Engraftment syndrome from neutrophil recovery', 'Engraftment syndrome causes fever and capillary leak around count recovery without crypt apoptosis.'],
  ['Recipient T cells reject the donor marrow', 'Graft rejection causes count failure; chimerism is 100% donor.'],
  ['Preformed recipient antibodies attack donor cells', 'Hyperacute reactions are antibody-mediated and occur early.']
 ], a:1,
 k:'Acute GVHD: donor T cells attack host skin (palms, soles), gut (secretory diarrhea, crypt apoptosis), and liver (cholestasis), even with HLA matching (minor antigens); treat with steroids; irradiate blood to prevent transfusion GVHD.'
},
{
 id:'mu176', s:'Multisystem', d:'Histology',
 q:'A 62-year-old man and a 64-year-old woman are both diagnosed with colon adenocarcinoma in the same week and meet in the oncology waiting room. The man tells the woman that his tumor was "well differentiated" and that hers was called "poorly differentiated," so his must be the less serious cancer. Their pathology reports are reviewed by a student. The man has a tumor that forms well-organized glands resembling normal colon, but it has invaded through the bowel wall and spread to 6 regional lymph nodes and the liver. The woman has a tumor with solid sheets of cells, little gland formation, and many mitoses, but it is confined to the submucosa with no involved lymph nodes and no distant spread. The pathologist reports both a numeric grade and a stage based on the TNM system. The oncologist explains to the patient which of the two findings is the better predictor of his prognosis and why. The results are shown.',
 ex:[{t:'table',title:'Comparison of pathology reports',head:['Feature','Man','Woman'],rows:[['Differentiation','Well differentiated (low grade)','Poorly differentiated (high grade)'],['Depth of invasion (T)','Through bowel wall (T4)','Submucosa (T1)'],['Lymph nodes (N)','6 positive (N2)','0 positive (N0)'],['Distant metastasis (M)','Liver (M1)','None (M0)'],['Overall stage','IV','I']]}],
 labs:[['CEA, man','68 ng/mL (less than 3)'],['CEA, woman','2.1 ng/mL'],['CT, man','Two liver metastases'],['CT, woman','No metastases'],['Mismatch repair status, man','Proficient'],['Mismatch repair status, woman','Proficient'],['Lymph nodes examined, man','18'],['Lymph nodes examined, woman','16'],['Margins, both','Negative'],['Performance status, both','Good']],
 ask:'Which statement best compares their prognoses?',
 c:[
  ['The man has a better prognosis because his tumor is well differentiated', 'Grade matters less than stage; he has metastatic disease.'],
  ['The woman has a worse prognosis because her tumor has many mitoses', 'Mitotic activity is part of grade and is outweighed by stage.'],
  ['Their prognoses are the same because both have colon adenocarcinoma', 'Extent of spread differs greatly.'],
  ['The CEA levels show that both have equal tumor burden', 'His CEA is far higher, reflecting greater tumor burden.'],
  ['Grade and stage mean the same thing', 'Grade is microscopic differentiation; stage is extent of spread.'],
  ['Prognosis cannot be estimated without genetic testing', 'Stage provides a strong estimate.'],
  ['The woman has a better prognosis, because stage (extent of spread: tumor size or depth, nodes, metastases) predicts outcome more strongly than histologic grade (differentiation)', 'Correct. Grade describes how much tumor cells resemble normal tissue (differentiation, mitoses, pleomorphism), assessed under the microscope. Stage describes the extent of spread, usually by TNM (tumor size or depth, lymph node involvement, distant metastasis). For most cancers, stage is the stronger predictor of prognosis and guides treatment. Her stage I tumor is usually cured by surgery despite high grade; his stage IV disease has a much poorer outlook despite low grade.']
 ], a:6,
 k:'Grade = microscopic differentiation; stage = extent of spread (TNM). Stage is the stronger predictor of prognosis for most cancers.'
},
{
 id:'mu177', s:'Multisystem', d:'Anatomy',
 q:'A 29-year-old woman at 12 weeks of gestation with twins comes for a first-trimester ultrasound. This is a spontaneous pregnancy. Ultrasound shows two fetuses of the same sex in a single placental mass. A thin dividing membrane separates the two amniotic sacs, and where the membrane meets the placenta, it forms a sharp T shape without a wedge of placental tissue extending between the layers. The physician explains what this means about when the embryo split and why the pregnancy will be monitored with ultrasound every 2 weeks starting at 16 weeks. Ultrasound findings are shown.',
 labs:[['Number of fetuses','2, same sex'],['Placental masses','1'],['Dividing membrane','Thin, T sign at placenta'],['Lambda (twin peak) sign','Absent'],['Crown-rump lengths','Concordant'],['Nuchal translucency, both','Normal'],['Amniotic fluid','Equal in both sacs'],['Fetal bladders','Both visible'],['Maternal hemoglobin','11.8 g/dL (11.0-14.0)'],['Conception','Spontaneous']],
 ask:'When did the embryo most likely divide, and what is the main reason for close monitoring?',
 c:[
  ['After day 13, giving conjoined twins', 'The fetuses are separate with a dividing membrane.'],
  ['Monitoring is because monochorionic twins have different sexes', 'Monochorionic twins are monozygotic and the same sex.'],
  ['Between about days 4 and 8 after fertilization, after the chorion formed but before the amnion; the shared placenta has vascular connections that can cause twin-twin transfusion syndrome', 'Correct. Monozygotic twins form when one embryo splits. Splitting at days 0 to 3 (two-cell to morula) gives dichorionic diamniotic twins with separate placentas (or fused, lambda sign). Splitting at days 4 to 8 (inner cell mass of the blastocyst, after chorion formation) gives monochorionic diamniotic twins (T sign), the most common type. Days 8 to 12 give monochorionic monoamniotic twins (cord entanglement), and after day 13 conjoined twins. Monochorionic placentas share vascular anastomoses; unbalanced flow causes twin-twin transfusion syndrome, which ultrasound surveillance looks for (fluid discordance, bladder size).'],
  ['Days 8 to 12, giving a single amniotic sac', 'There is a dividing membrane, so there are two amnions.'],
  ['The twins are dizygotic from two eggs', 'Dizygotic twins form two separate placentas and are dichorionic.'],
  ['Monitoring is mainly for maternal preeclampsia', 'Preeclampsia risk is higher in twins, but TTTS is the specific reason for this schedule.'],
  ['Within the first 3 days, giving separate chorions and amnions', 'That gives dichorionic twins, with the lambda sign.']
 ], a:2,
 k:'Monozygotic twinning: days 0-3 dichorionic-diamniotic (lambda sign), days 4-8 monochorionic-diamniotic (T sign), days 8-12 monoamniotic, after day 13 conjoined; monochorionic twins risk twin-twin transfusion syndrome.'
},
{
 id:'mu178', s:'Multisystem', d:'Pharmacology',
 q:'A 19-year-old man is brought to the emergency department by friends after he became agitated and confused at a party where he smoked a product sold in a gas station as herbal incense. Within 30 minutes he began yelling that people were trying to kill him, then vomited twice and had a brief generalized seizure. He has smoked marijuana occasionally for 2 years and has never had a reaction like this. He takes no medications. His friends say the package was labeled not for human consumption. Temperature is 38.4 C, pulse 138/min, respirations 22/min, and blood pressure 168/98 mm Hg. He is diaphoretic, paranoid, and pulls at his intravenous line. Pupils are 5 mm and reactive. Conjunctivae are injected. Muscle tone is increased without clonus. A standard urine drug immunoassay is negative for all classes, including cannabinoids. Serum creatinine is mildly increased, and creatine kinase is elevated. An electrocardiogram shows sinus tachycardia only. His symptoms resolve over 18 hours with benzodiazepines, intravenous fluids, and supportive care. A toxicology laboratory later identifies an indazole carboxamide compound in the product. His friends said he had smoked several times before. Laboratory studies are shown.',
 labs:[['Urine drug immunoassay','Negative for all panels, including THC'],['Creatine kinase','3,200 U/L (20-200)'],['Creatinine','1.5 mg/dL (0.6-1.2)'],['Potassium','3.4 mEq/L (3.5-5.0)'],['Glucose','142 mg/dL (70-100)'],['Troponin I','Undetectable'],['Ethanol','Undetectable'],['Arterial pH','7.36 (7.35-7.45)'],['ECG','Sinus tachycardia, QTc 440 ms'],['Mass spectrometry of product','Indazole carboxamide synthetic cannabinoid']],
 ask:'Which property of the substance best explains both the severity of the reaction and the negative urine screen?',
 c:[
  ['It is a high-potency full agonist at the CB1 receptor that is structurally unlike THC, so the immunoassay antibody does not recognize it', 'Correct. Synthetic cannabinoids (sold as K2 or Spice) are full agonists at CB1 receptors with much higher potency than THC, which is a partial agonist. Full agonism explains severe agitation, psychosis, seizures, tachycardia, hypertension, kidney injury, and rhabdomyolysis, which are rare with marijuana. Their chemical structures differ from THC metabolites, so standard immunoassays that detect THC-COOH are negative; mass spectrometry is needed. Treatment is supportive with benzodiazepines.'],
  ['It is a serotonin 5-HT2A agonist like LSD that cross-reacts with no assay', 'Hallucinogens rarely cause seizures and rhabdomyolysis at usual doses, and the product was a cannabinoid.'],
  ['It is an inverse agonist at CB1 receptors', 'Inverse agonists such as rimonabant reduce CB1 signaling and cause no intoxication.'],
  ['It is an NMDA receptor antagonist like phencyclidine', 'PCP causes nystagmus and often a positive PCP screen; the product was a cannabinoid.'],
  ['It blocks dopamine reuptake and is not included on standard panels', 'Cocaine and other reuptake blockers are not the active agent here.'],
  ['It is a partial agonist at CB1 receptors that is cleared too fast to detect', 'THC itself is the partial agonist; synthetic products are full agonists, and rapid clearance does not explain the negative screen.'],
  ['It acts mainly at CB2 receptors on immune cells', 'CB2 receptors are mostly peripheral and immune; psychiatric and seizure effects reflect CB1 action.']
 ], a:0,
 k:'Synthetic cannabinoids are high-potency full CB1 agonists (THC is partial) causing agitation, psychosis, seizures, and kidney injury, and are missed by THC immunoassays.'
},
{
 id:'mu179', s:'Multisystem', d:'Microbiology',
 q:'A 38-year-old man who immigrated from a sheep-raising region of central Asia 3 years ago is evaluated for 4 months of a dull ache in the right upper abdomen and early fullness after meals. He grew up on a farm where dogs ate scraps from slaughtered sheep, and he often played with the dogs. He has no fever, weight loss, or jaundice. He takes no medications. Temperature is 37.0 C, pulse 76/min, and blood pressure 122/78 mm Hg. The liver edge is palpable 4 cm below the costal margin and is smooth and nontender. There is no splenomegaly. Ultrasonography shows a 9-cm cyst in the right lobe of the liver with a thick wall, internal floating membranes, and many small daughter cysts within it, giving a honeycomb appearance. Chest radiograph is normal. Laboratory studies are shown. The surgeon plans removal of the cyst after a course of albendazole and warns the operating team that spilling the cyst contents must be avoided. He has no cough or chest pain. His brother, who also lived on the farm, had a similar cyst removed from his lung years ago. He has had no recent travel.',
 labs:[['Eosinophils','9% (1-4)'],['Leukocyte count','7,600/mm3 (4,500-11,000)'],['Total bilirubin','0.8 mg/dL (0.1-1.0)'],['Alkaline phosphatase','150 U/L (40-120)'],['ALT','34 U/L (10-40)'],['Echinococcus IgG ELISA','Positive'],['Stool ova and parasites','Negative'],['Entamoeba serology','Negative'],['Ultrasound','9-cm cyst with daughter cysts and membranes'],['Hemoglobin','14.6 g/dL (13.5-17.5)']],
 ask:'Which complication is the surgical team most concerned about if the cyst ruptures during the operation?',
 c:[
  ['Hepatic encephalopathy from release of ammonia', 'Cyst rupture does not release ammonia.'],
  ['Spread of amebic trophozoites to the brain', 'Amebic abscesses contain anchovy-paste material; serology is negative for Entamoeba.'],
  ['Neurocysticercosis from released Taenia solium eggs', 'Cysticercosis follows ingestion of pork tapeworm eggs, not hydatid rupture.'],
  ['Anaphylaxis from release of antigenic cyst fluid, along with seeding of protoscolices that form new cysts', 'Correct. Echinococcus granulosus is a dog tapeworm; sheep are the usual intermediate host, and humans become accidental hosts by swallowing eggs from dog feces. Larvae form slow-growing hydatid cysts, most often in the liver, then the lung, with daughter cysts and hydatid sand. Rupture of the cyst during surgery or trauma releases fluid rich in antigens that can trigger anaphylaxis and spreads protoscolices that seed new cysts. Treatment is albendazole with surgery or PAIR (puncture, aspiration, injection of a scolicidal agent such as hypertonic saline, reaspiration). Stool is negative because humans do not harbor adult worms.'],
  ['Septic shock from gram-negative bacteria inside the cyst', 'Uninfected hydatid cysts are not filled with bacteria.'],
  ['Release of adult worms that block the bile duct', 'Humans are intermediate hosts and do not harbor adult Echinococcus worms; Ascaris can block the bile duct.'],
  ['Massive hemorrhage because the cyst is filled with blood', 'Hydatid cysts contain clear fluid, not blood.']
 ], a:3,
 k:'Echinococcus granulosus (dog-sheep cycle) forms hepatic hydatid cysts with daughter cysts; rupture risks anaphylaxis and seeding; treat with albendazole plus surgery or PAIR.'
},
{
 id:'mu180', s:'Multisystem', d:'Pharmacology',
 q:'A 78-year-old woman is brought to her primary care physician by her daughter because of new urinary incontinence and confusion over the past 3 weeks. Two months ago she was started on donepezil for mild memory loss. One month later she developed urinary urgency and leaking, and an urgent care clinician prescribed oxybutynin. Since then she has become more forgetful, has had a dry mouth and constipation, and twice got lost in her own neighborhood. She also takes amlodipine for hypertension, which was started a year ago, and furosemide, which was added 6 months ago for ankle swelling. Temperature is 37.1 C, pulse 92/min, and blood pressure 138/80 mm Hg. Her mouth is dry and the pupils are 5 mm. Bowel sounds are decreased. She has 1+ ankle edema. She scores 20 of 30 on a cognitive screen, down from 26 three months ago. Postvoid residual volume is 180 mL. Laboratory studies are shown. The physician reviews the medication list and notes that several of her drugs were each started to treat a side effect of another. She lives alone, and her daughter checks on her daily.',
 labs:[['Sodium','134 mEq/L (136-145)'],['Potassium','3.6 mEq/L (3.5-5.0)'],['Creatinine','1.2 mg/dL (0.6-1.2)'],['Glucose','96 mg/dL (70-100)'],['TSH','2.1 uU/mL (0.4-4.0)'],['Vitamin B12','480 pg/mL (200-900)'],['Urinalysis','No leukocytes or nitrites'],['Postvoid residual','180 mL (under 50)'],['Cognitive screen','20/30 (26/30 three months ago)'],['Medications','Donepezil, oxybutynin, amlodipine, furosemide']],
 ask:'Which explanation best describes the chain of events, and what is the most appropriate next step?',
 c:[
  ['Urinary tract infection causing delirium, requiring antibiotics', 'The urinalysis is negative.'],
  ['Overactive bladder needing a second antimuscarinic drug', 'Adding more anticholinergic burden would worsen cognition and retention.'],
  ['Normal pressure hydrocephalus requiring lumbar puncture', 'NPH causes gait problems with incontinence and dementia; the timing points to drugs.'],
  ['Hypothyroidism causing cognitive decline', 'TSH is normal.'],
  ['Rapidly progressive Alzheimer disease needing a higher dose of donepezil', 'The decline followed an anticholinergic drug, and raising donepezil could worsen incontinence.'],
  ['Heart failure requiring a higher furosemide dose', 'Edema from amlodipine is not caused by volume overload.'],
  ['A prescribing cascade: donepezil caused urge incontinence and oxybutynin (anticholinergic) worsened cognition and retention, while amlodipine caused edema treated with furosemide; stop oxybutynin and reassess the other pairs', 'Correct. A prescribing cascade happens when a drug adverse effect is misread as a new condition and treated with another drug. Cholinesterase inhibitors increase bladder contractions and can cause urge incontinence; adding an antimuscarinic such as oxybutynin opposes the donepezil effect, worsens memory, and causes dry mouth, constipation, and urinary retention in older adults (Beers criteria). Dihydropyridine calcium channel blockers cause dose-related ankle edema from arteriolar dilation, which does not respond well to diuretics and may cause hyponatremia. Deprescribing addresses the root drugs.']
 ], a:6,
 k:'Prescribing cascade: a drug side effect is treated with another drug (donepezil incontinence treated with oxybutynin; amlodipine edema treated with furosemide); deprescribe the culprit, avoid anticholinergics in older adults.'
},
{
 id:'mu181', s:'Multisystem', d:'Physiology',
 q:'A 32-year-old man is brought to the emergency department 30 minutes after his motorcycle struck a guardrail. He has an open fracture of the right femur and an unstable pelvis. Paramedics placed a pelvic binder and gave 500 mL of crystalloid. He has no history of illness and takes no medications. He weighs 80 kg. On arrival, he is anxious and confused but follows commands. Temperature is 36.2 C, pulse 136/min, respirations 32/min, and blood pressure 82/58 mm Hg. Skin is cool and pale, and capillary refill is 4 seconds. There is no urine in the Foley catheter after 20 minutes. A focused ultrasound shows no free intraperitoneal fluid and no pericardial effusion. Chest radiograph shows no hemothorax. Laboratory studies drawn on arrival are shown. The trauma surgeon estimates the blood loss and activates the massive transfusion protocol.',
 labs:[['Hemoglobin','12.8 g/dL (13.5-17.5)'],['Lactate','5.6 mmol/L (0.5-2.2)'],['Base deficit','-10 mEq/L (-2 to +2)'],['Arterial pH','7.24 (7.35-7.45)'],['INR','1.5 (0.8-1.2)'],['Fibrinogen','140 mg/dL (200-400)'],['Platelet count','168,000/mm3 (150,000-400,000)'],['Ionized calcium','1.02 mmol/L (1.12-1.32)'],['Urine output','None in 20 minutes'],['FAST','Negative']],
 ask:'Which statement best describes this hemorrhage and its management?',
 c:[
  ['Class I hemorrhage; the normal hemoglobin rules out major bleeding', 'Hemoglobin lags behind acute blood loss.'],
  ['Neurogenic shock from spinal injury', 'Neurogenic shock causes bradycardia and warm skin.'],
  ['Class IV hemorrhage (more than 40% of blood volume) from pelvic and femoral bleeding; the normal-looking hemoglobin reflects no time for equilibration, and balanced blood products should be given', 'Correct. Estimated blood volume is about 70 mL/kg, roughly 5.6 L here. Class I (under 15%) shows few signs; class II (15-30%) brings tachycardia and narrowed pulse pressure; class III (30-40%) brings hypotension and confusion; class IV (over 40%) brings marked hypotension, very fast pulse, lethargy, and no urine. Early hemoglobin can stay near normal because whole blood is lost and fluid has not shifted in to dilute it. Treatment is hemorrhage control (pelvic binder, angioembolization, fixation) with balanced plasma, platelets, and red cells, plus calcium and tranexamic acid, while limiting crystalloid.'],
  ['Class III hemorrhage in which blood pressure is still normal', 'Blood pressure is low, and anuria and confusion indicate more severe loss.'],
  ['Cardiac tamponade requiring pericardiocentesis', 'Ultrasound showed no effusion.'],
  ['Class II hemorrhage that should be treated with 4 liters of crystalloid', 'Hypotension and anuria exceed class II, and large crystalloid volumes worsen coagulopathy.'],
  ['Septic shock from the open fracture', 'Sepsis does not develop within 30 minutes of injury.']
 ], a:2,
 k:'Hemorrhagic shock classes: hypotension appears at class III (30-40%), anuria and lethargy at class IV (over 40%); hemoglobin lags; use hemorrhage control and balanced 1:1:1 transfusion.'
},
{
 id:'mu182', s:'Multisystem', d:'Biochemistry',
 q:'A 24-year-old woman with type 1 diabetes is brought to the emergency department because of 1 day of vomiting, abdominal pain, and rapid breathing. She ran out of insulin 2 days ago. Temperature is 37.4 C, pulse 124/min, respirations 30/min and deep, and blood pressure 102/64 mm Hg. Her mucous membranes are dry, and her breath has a fruity odor. Laboratory studies show an anion gap metabolic acidosis. The urine dipstick test, which uses the nitroprusside reaction, shows only small ketones, while a serum beta-hydroxybutyrate level is very high. She is treated with intravenous insulin, fluids, and potassium. Twelve hours later, her anion gap has closed and she feels better, but the urine dipstick now shows large ketones. The nurse is concerned that she is getting worse. Laboratory studies at presentation and at 12 hours are shown.',
 labs:[['Glucose, admission','520 mg/dL (70-100)'],['Anion gap, admission','28 mEq/L (8-12)'],['Bicarbonate, admission','8 mEq/L (22-28)'],['Urine ketones (nitroprusside), admission','Small'],['Serum beta-hydroxybutyrate, admission','7.8 mmol/L (under 0.4)'],['Glucose, 12 hours','190 mg/dL'],['Anion gap, 12 hours','11 mEq/L'],['Bicarbonate, 12 hours','20 mEq/L'],['Urine ketones (nitroprusside), 12 hours','Large'],['Serum beta-hydroxybutyrate, 12 hours','0.9 mmol/L']],
 ask:'Which explanation best accounts for the change in the urine ketone result?',
 c:[
  ['The test is falsely positive because of the dextrose infusion', 'Glucose does not react with nitroprusside.'],
  ['Ketones are excreted only when the kidney is failing', 'Ketonuria reflects filtered load, not kidney failure.'],
  ['The patient has developed a new lactic acidosis', 'The anion gap has closed.'],
  ['Insulin increases hepatic ketone production', 'Insulin suppresses lipolysis and ketogenesis.'],
  ['The nitroprusside test detects acetoacetate and not beta-hydroxybutyrate; as the NADH/NAD+ ratio falls with treatment, beta-hydroxybutyrate is oxidized to acetoacetate, so the dipstick rises while ketoacidosis resolves', 'Correct. In DKA, a high hepatic NADH/NAD+ ratio favors reduction of acetoacetate to beta-hydroxybutyrate, which can be 5-10 times more abundant. Nitroprusside reacts with acetoacetate (and weakly with acetone) but not beta-hydroxybutyrate, so dipsticks can underestimate ketosis at presentation, particularly in alcoholic ketoacidosis. With insulin, the redox state normalizes and beta-hydroxybutyrate is converted back to acetoacetate, so the dipstick may rise as she improves. Monitoring uses the anion gap or serum beta-hydroxybutyrate.'],
  ['Beta-hydroxybutyrate is converted to glucose after insulin', 'Ketone bodies are not gluconeogenic substrates in humans.'],
  ['The dipstick detects only acetone, which rises after treatment', 'Nitroprusside mainly detects acetoacetate.']
 ], a:4,
 k:'Urine nitroprusside detects acetoacetate, not beta-hydroxybutyrate; early DKA (high NADH) can show small ketones, and the dipstick may rise during recovery; monitor anion gap or serum BHB.'
},
{
 id:'mu183', s:'Multisystem', d:'Immunology',
 q:'A 9-year-old boy with systemic juvenile idiopathic arthritis diagnosed 4 months ago is admitted because of 3 days of high fever, lethargy, and a spreading rash. Since diagnosis, he has had daily spiking fevers, a salmon-colored evanescent rash, and arthritis of the knees and wrists, treated with naproxen and a tapering dose of prednisone. Over the past 3 days his fever has become continuous rather than spiking, and he has become drowsy. He has had nosebleeds and oozing from his intravenous site. Temperature is 40.1 C, pulse 148/min, respirations 28/min, and blood pressure 88/52 mm Hg. He has a fixed, nonblanching rash, cervical lymphadenopathy, and the liver and spleen are each palpable 4 cm below the costal margins. Bone marrow aspirate shows macrophages that have engulfed red cells and platelets. Laboratory studies obtained 2 weeks ago and today are shown. The team notes that some inflammatory markers have risen while one has fallen sharply. He has no recent infections or new medications. His sibling and parents are healthy. He was given his routine vaccines on schedule.',
 labs:[['Ferritin, today','28,000 ng/mL (2 weeks ago 1,100)'],['ESR, today','12 mm/h (2 weeks ago 88)'],['Platelet count, today','62,000/mm3 (2 weeks ago 520,000)'],['Leukocyte count, today','3,100/mm3 (2 weeks ago 18,400)'],['Fibrinogen, today','90 mg/dL (200-400)'],['Triglycerides, fasting','420 mg/dL (under 150)'],['AST','380 U/L (10-40)'],['D-dimer','Markedly elevated'],['Soluble IL-2 receptor (CD25)','Markedly elevated'],['Blood cultures','No growth']],
 ask:'Which feature best explains the falling ESR, and which therapy targets the underlying process?',
 c:[
  ['Bone marrow failure from naproxen; stop the drug and give filgrastim', 'Hemophagocytosis and high ferritin point to macrophage activation.'],
  ['Consumption of fibrinogen by intravascular coagulation lowers the ESR; treat macrophage activation syndrome with high-dose glucocorticoids and IL-1 blockade such as anakinra', 'Correct. Macrophage activation syndrome is a secondary form of hemophagocytic lymphohistiocytosis that complicates systemic JIA and adult-onset Still disease. Uncontrolled activation of T cells and macrophages produces a cytokine storm (IFN-gamma, IL-1, IL-18) with persistent fever, cytopenias, very high ferritin, high triglycerides, liver injury, coagulopathy, and hemophagocytosis. The ESR falls because fibrinogen, which drives red cell rouleaux, is consumed, so a falling ESR with rising ferritin and dropping platelets is a warning sign. Treatment includes high-dose steroids, anakinra, and cyclosporine.'],
  ['Kawasaki disease; give intravenous immunoglobulin and aspirin', 'Kawasaki disease causes a high ESR and high platelets.'],
  ['Improvement of arthritis lowers the ESR; continue naproxen alone', 'Rising ferritin and cytopenias show worsening, not improvement.'],
  ['Bacterial sepsis lowers the ESR; give antibiotics only', 'Sepsis raises the ESR, and cultures are negative.'],
  ['Iron overload from transfusions; start chelation', 'Ferritin here is an acute phase marker of macrophage activation, not iron overload.'],
  ['Acute lymphoblastic leukemia lowers the ESR; start chemotherapy', 'The marrow shows hemophagocytosis rather than blasts.']
 ], a:1,
 k:'Macrophage activation syndrome (secondary HLH) in sJIA: persistent fever, cytopenias, very high ferritin, high triglycerides, low fibrinogen with falling ESR, hemophagocytosis; treat with steroids and anakinra.'
},
{
 id:'mu184', s:'Multisystem', d:'Pathology',
 q:'A 62-year-old man is evaluated for 3 episodes of painless gross hematuria over the past month. He worked for 30 years in a factory that made dyes for textiles and rubber and was exposed to chemical dust and fumes before protective equipment was required. He has smoked one pack of cigarettes daily for 40 years. He has no flank pain, fever, or dysuria. He takes no medications. Temperature is 36.8 C, pulse 78/min, and blood pressure 138/84 mm Hg. Abdominal and genital examinations are normal. Urinalysis shows many red cells with normal morphology and no casts. Urine cytology shows atypical cells with high nuclear to cytoplasmic ratios. CT urography shows a 2-cm filling defect in the bladder wall. Cystoscopic biopsy confirms a papillary tumor. A colleague at the factory was diagnosed with a similar cancer last year. Laboratory studies are shown. The physician explains that both his cigarettes and his job exposures contain a similar class of chemical. He has no family history of cancer. He has no flank mass or bone pain. He worked without gloves or a respirator for much of his career.',
 labs:[['Urine red cells','Over 50/hpf, normal morphology'],['Urine protein','Negative'],['Red cell casts','None'],['Urine cytology','Atypical urothelial cells'],['Creatinine','1.0 mg/dL (0.6-1.2)'],['Hemoglobin','13.2 g/dL (13.5-17.5)'],['PSA','1.8 ng/mL (under 4.0)'],['Urine culture','No growth'],['CT urography','2-cm bladder filling defect'],['Biopsy','Papillary urothelial carcinoma']],
 ask:'Which class of chemical in both exposures is most closely linked to this cancer, and how does it cause cancer?',
 c:[
  ['Radon gas, which releases alpha particles into the bladder', 'Radon is linked to lung cancer.'],
  ['Vinyl chloride, which causes cancer by forming free radicals in liver sinusoids', 'Vinyl chloride causes hepatic angiosarcoma.'],
  ['Benzene, which acts directly on urothelium without metabolism', 'Benzene is linked to acute myeloid leukemia.'],
  ['Aflatoxin, which causes a TP53 codon 249 mutation in the bladder', 'Aflatoxin is linked to hepatocellular carcinoma.'],
  ['Arsenic, which works only through promoting cell growth', 'Arsenic is linked to skin cancer, lung cancer, and angiosarcoma; dye workers have aromatic amine exposure.'],
  ['Aromatic amines (such as benzidine and 2-naphthylamine), activated by hepatic metabolism to compounds excreted in urine that form DNA adducts in urothelium', 'Correct. Aromatic amines used in dye and rubber manufacturing and present in tobacco smoke are procarcinogens. Hepatic N-hydroxylation and conjugation produce metabolites excreted in urine; in the acidic bladder they release reactive electrophiles that bind DNA of urothelial cells, causing mutations. This explains the high rates of bladder cancer in dye workers. Slow acetylators have higher risk. Other urothelial carcinogens include cyclophosphamide (acrolein), phenacetin, aristolochic acid, and Schistosoma haematobium (squamous cancer).'],
  ['Asbestos fibers that induce reactive oxygen species in the bladder wall', 'Asbestos is linked to mesothelioma and lung cancer.']
 ], a:5,
 k:'Aromatic amines (benzidine, 2-naphthylamine) in dye/rubber work and cigarette smoke are metabolized in the liver and excreted in urine, forming DNA adducts that cause urothelial carcinoma.'
},
{
 id:'mu185', s:'Multisystem', d:'Physiology',
 q:'An investigator studies oxygen transfer across the human placenta. Blood samples are taken from the maternal radial artery, the uterine vein, the umbilical vein, and the umbilical artery of healthy women undergoing scheduled cesarean delivery at term. The partial pressure of oxygen and the hemoglobin oxygen saturation are measured in each sample, and oxygen dissociation curves are built for maternal and fetal blood under the same conditions of pH 7.40 and 37 C. Fetal blood has a hemoglobin concentration of 17 g/dL, while maternal blood has 12 g/dL. The fetal curve lies well to the left of the maternal curve. The investigator notes that the umbilical vein, which carries blood to the fetus, has a lower partial pressure of oxygen than the uterine vein, yet its saturation is higher. Results are shown in the table and graph.',
 ex:[{t:'line',title:'Oxygen dissociation curves',x:{label:'PO2 (mm Hg)',min:0,max:100,step:20},y:{label:'Saturation (%)',min:0,max:100},series:[{name:'Fetal',pts:[[0,0],[10,25],[19,50],[30,78],[40,88],[60,95],[100,99]]},{name:'Maternal',pts:[[0,0],[10,12],[20,33],[27,50],[40,75],[60,90],[100,97]],dash:true}]}],
 labs:[['Maternal arterial PO2','95 mm Hg, saturation 97%'],['Uterine vein PO2','38 mm Hg, saturation 70%'],['Umbilical vein PO2','30 mm Hg, saturation 80%'],['Umbilical artery PO2','18 mm Hg, saturation 45%'],['P50, maternal blood','27 mm Hg'],['P50, fetal blood','19 mm Hg'],['Hemoglobin, maternal','12 g/dL'],['Hemoglobin, fetal','17 g/dL']],
 ask:'Which molecular feature best explains the position of the fetal curve?',
 c:[
  ['Fetal hemoglobin (alpha2 gamma2) binds 2,3-bisphosphoglycerate weakly because the gamma chain lacks a key positively charged residue, giving higher oxygen affinity', 'Correct. HbF has gamma chains in which serine replaces a histidine that, in beta chains, binds 2,3-BPG in the central cavity. Lower 2,3-BPG binding stabilizes the relaxed form, lowers P50, and shifts the curve left, so fetal blood is more saturated at a given PO2. Together with higher fetal hemoglobin concentration and the double Bohr effect (fetal CO2 and acid moving to the mother), this lets oxygen move from mother to fetus despite low umbilical PO2.'],
  ['Fetal hemoglobin contains iron in the ferric state', 'Ferric iron cannot carry oxygen.'],
  ['Fetal hemoglobin binds carbon monoxide instead of oxygen', 'HbF carries oxygen normally.'],
  ['Fetal blood is more acidic, which increases oxygen affinity', 'Acidity decreases affinity (Bohr effect).'],
  ['Fetal red cells contain more 2,3-bisphosphoglycerate than maternal cells', 'Fetal red cells do not have more 2,3-BPG; the issue is weaker binding.'],
  ['Fetal blood has a higher temperature, which shifts the curve left', 'Higher temperature shifts the curve right.'],
  ['Fetal hemoglobin is made of four alpha chains', 'HbF is alpha2 gamma2; four beta chains form HbH.']
 ], a:0,
 k:'HbF (alpha2 gamma2) binds 2,3-BPG weakly, lowering P50 and shifting the curve left so fetal blood loads oxygen at low placental PO2; helped by high fetal Hb and the double Bohr effect.'
},
{
 id:'mu186', s:'Multisystem', d:'Pharmacology',
 q:'A 23-year-old woman is brought to the emergency department from a nightclub after friends found her unresponsive on a couch. They say she had a few drinks and took a clear liquid from a small bottle that someone offered her, which she was told would make her feel relaxed and euphoric. She became drowsy within 20 minutes and then could not be woken. Temperature is 35.9 C, pulse 52/min, respirations 9/min, and blood pressure 104/66 mm Hg. Oxygen saturation is 93% on room air. Glasgow Coma Scale score is 5. Pupils are 3 mm and reactive. There are no signs of trauma. She does not respond to naloxone. She is monitored with supplemental oxygen and airway support. About 3 hours later, she abruptly wakes up, becomes agitated, pulls off her oxygen mask, and asks to go home. A urine immunoassay is negative. She has no history of medical illness, seizures, or psychiatric disease. She takes no medications and has no known drug allergies. Her friends say they did not see her use any injected drugs. She has no needle marks on examination. Head CT is normal. Laboratory studies are shown.',
 labs:[['Urine drug immunoassay','Negative for opiates, benzodiazepines, amphetamines, cocaine, THC'],['Blood ethanol','60 mg/dL (legal driving limit 80)'],['Glucose','92 mg/dL (70-100)'],['Arterial pH','7.33 (7.35-7.45)'],['Arterial PCO2','50 mm Hg (35-45)'],['Sodium','139 mEq/L (136-145)'],['Anion gap','11 mEq/L (8-12)'],['Acetaminophen','Undetectable'],['Salicylate','Undetectable'],['ECG','Sinus bradycardia, normal intervals']],
 ask:'Which mechanism of the likely agent best explains her course?',
 c:[
  ['Benzodiazepine binding at the GABA-A receptor causing increased chloride channel opening frequency', 'Benzodiazepines are usually detected by the immunoassay and do not cause abrupt awakening.'],
  ['Serotonin release like MDMA causing hyperthermia and hyponatremia', 'MDMA causes hyperthermia and tachycardia.'],
  ['Inhibition of acetylcholinesterase causing a cholinergic crisis', 'Organophosphates cause secretions and miosis with fasciculations.'],
  ['NMDA receptor antagonism like ketamine causing dissociation with hypertension', 'Ketamine raises pulse and blood pressure.'],
  ['Alpha-2 agonism like clonidine causing coma with miosis', 'Clonidine overdose can mimic opioids but does not end abruptly with agitation after a few hours.'],
  ['GHB acts as an agonist at GABA-B receptors and its own receptor, causing rapid, deep coma with bradycardia that ends abruptly as the short-acting drug is cleared', 'Correct. Gamma-hydroxybutyrate is a club drug and has been used in drug-facilitated assault. It is a GABA metabolite that acts at GABA-B and specific GHB receptors, causing euphoria, then sedation, respiratory depression, bradycardia, hypothermia, and coma that is potentiated by alcohol. Its short half-life explains the abrupt awakening, often with agitation, in a few hours. It is not detected on standard immunoassays and does not respond to naloxone or flumazenil; care is supportive with airway protection. Sodium oxybate is used for narcolepsy with cataplexy.'],
  ['Mu opioid receptor agonism, as shown by the lack of response to naloxone', 'Opioid toxicity would respond to naloxone and usually causes pinpoint pupils.']
 ], a:5,
 k:'GHB (GABA-B and GHB receptor agonist): rapid deep coma, bradycardia, respiratory depression worsened by alcohol, abrupt awakening within hours; not on routine screens, no antidote.'
},
{
 id:'bs135', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A pediatric endocrinologist evaluates a 10-year-old boy whose parents are worried that he is the shortest child in his class. He was born at term with normal weight, has no chronic illness, and eats well. His father is 170 cm tall, and his mother is 155 cm tall. His height is 128 cm. In the reference population of 10-year-old boys used by the clinic, height follows a normal distribution with a mean of 138 cm and a standard deviation of 5 cm. His growth velocity over the past year was 5.5 cm, which is normal for his age. Bone age is equal to his chronological age. Physical examination shows normal body proportions and no dysmorphic features. The parents ask what percentage of boys his age are shorter than he is. He plays basketball and is the fastest runner in his class. His older brother was also short as a child, had a growth spurt at age 15, and reached a normal adult height. The parents ask whether he needs growth hormone treatment. His diet includes dairy, meat, and vegetables, and he has no gastrointestinal symptoms. Laboratory and growth data are shown.',
 labs:[['Height','128 cm'],['Reference mean height, age 10','138 cm'],['Reference standard deviation','5 cm'],['Growth velocity, past year','5.5 cm/year (normal 4-6)'],['Bone age','10 years'],['IGF-1','Normal for age'],['TSH','Normal'],['Celiac serology','Negative'],['Karyotype','Not indicated'],['Mid-parental height','About 169 cm (adult)']],
 ask:'Approximately what percentage of 10-year-old boys in the reference population are shorter than this child?',
 c:[
  ['About 0.15%', 'About 0.15% lie below 3 SD under the mean.'],
  ['About 50%', 'Half of values lie below the mean.'],
  ['About 16%', 'About 16% lie below 1 SD under the mean (z = -1).'],
  ['About 32%', 'About 32% lie outside 1 SD in both tails combined.'],
  ['About 2.5%', 'Correct. The z-score is (128 - 138) / 5 = -2.0, two standard deviations below the mean. In a normal distribution, about 95% of values lie within 2 SD of the mean, leaving 2.5% in each tail, so about 2.5% of boys are shorter (more precisely 2.3%). With normal growth velocity, a bone age equal to his age, and short parents, he most likely has familial short stature, which is a normal variant.'],
  ['About 10%', 'A z-score near -1.28 corresponds to the 10th percentile.'],
  ['About 5%', 'About 5% lie outside 2 SD in both tails combined.']
 ], a:4,
 k:'z-score = (value - mean)/SD; in a normal distribution 68%, 95%, and 99.7% lie within 1, 2, and 3 SD, so z = -2 is about the 2.5th percentile.'
},
{
 id:'bs136', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 54-year-old woman visits her primary care physician after a home stool DNA test for colorectal cancer came back positive. She has no symptoms, no change in bowel habits, no rectal bleeding, and no weight loss. She has no family history of colon cancer and has never had a colonoscopy. She asks how likely it is that she has cancer. The physician looks up the test characteristics from a large validation study and the prevalence of colorectal cancer in average-risk adults of her age who undergo screening. She also notes that the test frequently detects advanced precancerous polyps, but the patient asks specifically about cancer. Physical examination is normal. The data used by the physician are shown.',
 labs:[['Prevalence of colorectal cancer in screened population','1%'],['Sensitivity for cancer','92%'],['Specificity','87%'],['Hemoglobin','13.6 g/dL (12-16)'],['Mean corpuscular volume','89 um3 (80-100)'],['Ferritin','60 ng/mL (15-200)'],['Patient age','54 years'],['Family history','None'],['Symptoms','None'],['Test result','Positive']],
 ask:'Approximately what is the probability that this woman has colorectal cancer?',
 c:[
  ['About 50%', 'This would require far higher prevalence or specificity.'],
  ['About 7%', 'Correct. In 10,000 screened adults, 100 have cancer and 9,900 do not. True positives are 0.92 x 100 = 92. False positives are 0.13 x 9,900 = about 1,287. Positive predictive value is 92 / (92 + 1,287) = about 6.7%. Because cancer is uncommon in screening, most positive results are false positives, even with high sensitivity; a positive stool test still requires colonoscopy.'],
  ['About 25%', 'This overestimates the number of true positives relative to false positives.'],
  ['About 87%', 'This is the specificity.'],
  ['About 1%', 'This is the pretest probability before the positive result.'],
  ['About 92%', 'This is the sensitivity, the chance of a positive test given cancer.'],
  ['About 99.9%', 'The negative predictive value is very high, but that applies to negative results.']
 ], a:1,
 k:'PPV = TP/(TP + FP); at low prevalence (1%), even a sensitive test (92%) with specificity 87% gives a PPV near 7%, so most positives are false.'
},
{
 id:'bs137', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators evaluate a point-of-care D-dimer assay for diagnosing deep venous thrombosis in adults presenting to an emergency department with unilateral leg swelling. Each of 400 consecutive patients has the D-dimer test and a compression ultrasound of the leg, which serves as the reference standard. The ultrasonographers are unaware of the D-dimer result. Patients with known cancer, recent surgery, or pregnancy are included. The results are shown. The investigators want to report a single number that summarizes how much a positive result increases the odds of disease and that does not depend on the prevalence of disease in their population.',
 ex:[{t:'table',title:'D-dimer vs compression ultrasound',head:['','DVT present','DVT absent','Total'],rows:[['D-dimer positive','90','150','240'],['D-dimer negative','10','150','160'],['Total','100','300','400']]}],
 labs:[['Patients','400 consecutive'],['Reference standard','Compression ultrasound'],['Blinding','Ultrasonographers blinded'],['Prevalence of DVT in sample','25%'],['Age range','22-88 years'],['Included groups','Cancer, recent surgery, pregnancy'],['Assay','Point-of-care quantitative D-dimer'],['Cutoff','500 ng/mL']],
 ask:'What is the positive likelihood ratio of this test?',
 c:[
  ['9.0', 'This divides sensitivity by (1 - sensitivity).'],
  ['0.375', 'This is the positive predictive value (90/240).'],
  ['0.2', 'This is the negative likelihood ratio, (1 - sensitivity) / specificity.'],
  ['1.8', 'Correct. Sensitivity = 90/100 = 0.90. Specificity = 150/300 = 0.50. LR+ = sensitivity / (1 - specificity) = 0.90 / 0.50 = 1.8. Likelihood ratios do not depend on prevalence. An LR+ under 2 means a positive D-dimer barely raises the probability of DVT, which reflects its low specificity, because many conditions (cancer, surgery, pregnancy, age) raise D-dimer. Its value lies in a low LR- (0.10/0.50 = 0.2) for ruling out DVT in low-risk patients.'],
  ['0.94', 'This is the negative predictive value (150/160).'],
  ['0.9', 'This is the sensitivity.'],
  ['0.6', 'This is the posttest odds of DVT after a positive result (90/150), not the likelihood ratio.']
 ], a:3,
 k:'LR+ = sensitivity/(1 - specificity); LR- = (1 - sensitivity)/specificity; LRs do not depend on prevalence; D-dimer has a low LR- and a low LR+.'
},
{
 id:'bs138', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 46-year-old man comes to the emergency department because of 2 hours of chest pressure that started while he was shoveling snow and has now eased. He has hypertension and smokes. Temperature is 36.8 C, pulse 88/min, and blood pressure 148/90 mm Hg. Examination is normal. The initial electrocardiogram is normal, and a high-sensitivity troponin is below the limit of detection. Based on his age, risk factors, and the nature of the pain, the emergency physician estimates his pretest probability of an acute coronary syndrome at 20%. The physician considers an exercise treadmill test and looks up its performance for coronary disease in this setting. The test result is positive with 2-mm horizontal ST depression at peak exercise. He has no history of coronary disease or diabetes. His father had a myocardial infarction at age 60. He is able to exercise to 10 METs on a standard protocol and stops because of fatigue, without chest pain. Blood pressure rises normally with exercise. The emergency physician uses the test result to update the probability of disease. He has a normal resting electrocardiogram and normal kidney function. The test data are shown.',
 labs:[['Pretest probability','20%'],['Exercise ECG positive likelihood ratio','4'],['Exercise ECG negative likelihood ratio','0.4'],['High-sensitivity troponin','Below detection'],['Initial ECG','Normal'],['Treadmill result','2-mm horizontal ST depression at peak'],['LDL cholesterol','162 mg/dL (under 100)'],['Glucose','98 mg/dL (70-100)'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['Smoking','25 pack-years']],
 ask:'What is the approximate posttest probability of coronary disease after the positive treadmill test?',
 c:[
  ['100%', 'Odds of 1.0 correspond to a 50% probability, not 100%.'],
  ['80%', 'This incorrectly multiplies the probability (20%) by the LR (4) without converting to odds.'],
  ['67%', 'This would follow an LR of 8.'],
  ['33%', 'This would follow an LR of 2.'],
  ['9%', 'This would follow a negative test: 0.25 x 0.4 = 0.1 odds, or about 9%.'],
  ['20%', 'This is the pretest probability.'],
  ['50%', 'Correct. Convert probability to odds: 0.20 / 0.80 = 0.25. Multiply by the LR+: 0.25 x 4 = 1.0. Convert back: odds / (1 + odds) = 1.0 / 2.0 = 0.50. Posttest odds = pretest odds x likelihood ratio, which is how a Fagan nomogram works. The result moves him into an intermediate range where angiography or imaging may be needed.']
 ], a:6,
 k:'Posttest odds = pretest odds x LR; convert probability to odds (p/(1 - p)) and back (odds/(1 + odds)); do not multiply probability directly by the LR.'
},
{
 id:'bs139', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A county health department tracks a measles outbreak that began when an unvaccinated traveler returned from abroad. Measles has a basic reproduction number (R0) of about 15 in a fully susceptible population. In this county, 88% of the population is immune from vaccination or past infection. The health department models how many secondary cases each case will produce at the start of the outbreak and asks what level of immunity would be needed to stop sustained spread. The epidemiologist notes that immunity is clustered: one school district has only 70% immunity, while the rest of the county is above 92%. Over 6 weeks, 46 cases occur, most in the low-coverage school district. The health department starts a vaccination campaign in the school district and excludes unvaccinated students from school for 21 days after exposure. Most cases occurred in children under age 12, and 6 were hospitalized with pneumonia. No deaths occurred. Public health workers trace contacts of each case and offer vaccine to susceptible contacts within 72 hours of exposure. The data are shown.',
 labs:[['R0 of measles','About 15'],['County immunity','88%'],['School district immunity','70%'],['Rest of county immunity','Above 92%'],['Cases over 6 weeks','46'],['Cases in low-coverage district','39'],['Two-dose MMR effectiveness','About 97%'],['Incubation period','About 10-12 days'],['Infectious period','4 days before to 4 days after rash'],['Secondary attack rate, unvaccinated household contacts','About 90%']],
 ask:'What is the approximate effective reproduction number in the county as a whole, and what immunity threshold is needed for herd immunity?',
 c:[
  ['Effective R of 15; herd immunity threshold 100%', 'Re falls as immunity rises; full immunity is not required.'],
  ['Effective R of about 0.12; herd immunity threshold about 12%', 'This confuses the susceptible fraction with Re.'],
  ['Effective R of about 1.8; herd immunity threshold about 93%', 'Correct. The effective reproduction number Re = R0 x the susceptible fraction = 15 x 0.12 = 1.8, so each case produces almost 2 new cases and the outbreak can grow. The herd immunity threshold is 1 - 1/R0 = 1 - 1/15 = about 93%. In the school district, Re = 15 x 0.30 = 4.5, explaining the clustered spread. Pockets of low coverage sustain outbreaks even when county-wide coverage looks high.'],
  ['Effective R of about 4.5; herd immunity threshold about 70%', 'Re of 4.5 applies only to the school district.'],
  ['Effective R of about 13; herd immunity threshold about 88%', 'This multiplies R0 by the immune fraction rather than the susceptible fraction.'],
  ['Effective R of about 0.8; herd immunity threshold about 85%', 'Re is above 1, which is why cases are rising.'],
  ['Effective R of about 1.8; herd immunity threshold about 50%', 'A threshold of 50% corresponds to R0 = 2.']
 ], a:2,
 k:'Effective reproduction number Re = R0 x susceptible fraction; herd immunity threshold = 1 - 1/R0 (about 93-95% for measles); clusters of low coverage sustain outbreaks.'
},
{
 id:'bs140', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A health system compares three strategies for preventing recurrent stroke in patients with atrial fibrillation. Analysts build a decision model over 10 years using published trial data, with costs measured in dollars and benefits in quality-adjusted life-years (QALYs). Strategy A is aspirin alone. Strategy B is warfarin with monitoring. Strategy C is a direct oral anticoagulant. The health system uses a willingness-to-pay threshold of 100,000 dollars per QALY gained. The analysts present the average cost and QALYs per patient for each strategy and ask the committee to identify which strategies should be excluded and which should be adopted. The results are shown.',
 ex:[{t:'table',title:'Cost-effectiveness results per patient over 10 years',head:['Strategy','Cost (dollars)','QALYs'],rows:[['A: Aspirin','20,000','6.00'],['B: Warfarin','34,000','5.95'],['C: Direct oral anticoagulant','32,000','6.20']]}],
 labs:[['Time horizon','10 years'],['Discount rate','3% per year'],['Willingness to pay','100,000 dollars per QALY'],['Perspective','Health system'],['Model type','Markov model'],['Sensitivity analysis','Results stable across ranges'],['Data source','Published trials'],['Population','Atrial fibrillation with prior stroke']],
 ask:'Which conclusion is best supported by these data?',
 c:[
  ['Warfarin should be adopted because it has an ICER of 280,000 dollars per QALY', 'B gives fewer QALYs than A and is dominated by C.'],
  ['The ICER of C versus A is 600,000 dollars per QALY, so it should be rejected', 'This misplaces a decimal; 12,000/0.20 = 60,000.'],
  ['Warfarin is dominated by the direct oral anticoagulant, and the anticoagulant has an ICER of 60,000 dollars per QALY versus aspirin, so it should be adopted', 'Correct. A strategy is dominated when another costs less and gives more benefit; C costs 2,000 dollars less than B and gives 0.25 more QALYs, so B is excluded. The incremental cost-effectiveness ratio of C versus A is (32,000 - 20,000) / (6.20 - 6.00) = 12,000 / 0.20 = 60,000 dollars per QALY, below the 100,000 threshold, so C is cost-effective.'],
  ['The direct oral anticoagulant has an ICER of 5,161 dollars per QALY and should be adopted', 'This divides total cost by total QALYs (an average ratio), not the incremental ratio.'],
  ['No strategy is cost-effective because all exceed 1,000 dollars per QALY', 'Cost-effectiveness is judged by the ICER against the threshold.'],
  ['Warfarin dominates aspirin because it costs more', 'Dominance requires lower cost and greater benefit.'],
  ['Aspirin should be adopted because it is the cheapest', 'Lowest cost does not mean best value; C gives more QALYs at an acceptable ICER.']
 ], a:2,
 k:'Dominated strategy = costs more and gives less benefit; ICER = difference in cost / difference in effect between strategies, compared with a willingness-to-pay threshold.'
},
{
 id:'bs141', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators conduct a prospective cohort study of 60,000 adults without kidney disease to examine whether regular use of a class of acid-suppressing drugs is linked to chronic kidney disease. Participants report medication use at baseline and every 2 years, and kidney function is measured over 10 years. Users of the drug are older and have more diabetes and hypertension than nonusers, so the analysis adjusts for these factors. Among users, investigators also compare those who took the drug once daily with those who took it twice daily, and those who used it for less than 1 year, 1 to 5 years, or more than 5 years. A sensitivity analysis excluding patients with early kidney function decline produces similar results. The investigators also report that the association is present in men and women and in each age group. A prior study in another country found a similar association. The cohort had less than 5% loss to follow-up over the study period. The adjusted hazard ratios are shown.',
 ex:[{t:'bar',title:'Adjusted hazard ratio for chronic kidney disease by use',cats:['Nonuser','Under 1 y','1-5 y','Over 5 y'],series:[{name:'Hazard ratio',vals:[1,1.1,1.3,1.6]}],y:{label:'Hazard ratio',max:2}}],
 labs:[['Participants','60,000'],['Follow-up','10 years'],['Once daily users, HR','1.2'],['Twice daily users, HR','1.5'],['Adjusted for','Age, diabetes, hypertension, NSAIDs'],['Nonuser rate of CKD','8 per 1,000 person-years'],['Over 5 years use, 95% CI','1.4-1.8'],['Sensitivity analysis','Similar after excluding early decline']],
 ask:'Which criterion for causation is best demonstrated by the comparisons among users?',
 c:[
  ['Consistency', 'Consistency is replication across different studies and populations.'],
  ['Biologic gradient (dose-response)', 'Correct. Risk rises with higher daily dose (HR 1.2 vs 1.5) and longer duration (1.1, 1.3, 1.6), which is a biologic gradient, one of the Bradford Hill criteria. A dose-response relationship makes confounding or chance less likely, though it does not prove causation alone. Other criteria include strength, consistency, specificity, temporality, plausibility, coherence, experiment, and analogy.'],
  ['Temporality', 'Temporality means exposure precedes outcome; the cohort design supports it, but the comparisons shown test dose-response.'],
  ['Experimental evidence', 'Experiment would require changing exposure, such as a trial or stopping the drug.'],
  ['Specificity', 'Specificity means one cause leads to one effect.'],
  ['Coherence', 'Coherence means agreement with known natural history and biology.'],
  ['Analogy', 'Analogy compares to similar known causal relationships.']
 ], a:1,
 k:'Bradford Hill biologic gradient: risk increases with dose or duration of exposure, supporting causation; other criteria include temporality, strength, consistency, specificity, plausibility, coherence, experiment, analogy.'
},
{
 id:'et182', s:'Ethics & communication', d:'Ethics',
 q:'A 58-year-old man has been in the hospital for 6 days for cellulitis of the left leg that required intravenous antibiotics. He has type 2 diabetes and has been living in his car for 4 months since losing his job and his apartment. His infection has improved, he is afebrile, and he can now be switched to oral antibiotics. He needs daily dressing changes for a small open wound, insulin twice daily, and refrigeration for his insulin. He has decision-making capacity and wants to leave. The hospital administrator asks the team to discharge him today because his bed is needed and he no longer meets criteria for inpatient care. Temperature is 36.8 C, pulse 78/min, and blood pressure 132/80 mm Hg. The redness has receded well within marked borders. The social worker reports that a respite care program for people experiencing homelessness has a bed available tomorrow, and a shelter with a clinic is nearby. He has no family nearby and no friends who can host him. He has a cell phone and can come to follow-up appointments by bus. He does not use alcohol or drugs. His wound has been healing well with daily dressing changes in the hospital. Laboratory studies are shown.',
 labs:[['Leukocyte count','7,800/mm3 (4,500-11,000)'],['Glucose, fasting','168 mg/dL (70-100)'],['Hemoglobin A1c','9.4% (under 5.7)'],['Creatinine','0.9 mg/dL (0.6-1.2)'],['CRP','8 mg/L (under 10)'],['Wound size','2 x 1 cm, clean granulation'],['Housing','Living in car'],['Insurance','Recently enrolled in Medicaid'],['Respite program bed','Available tomorrow'],['Decision-making capacity','Intact']],
 ask:'Which action is most appropriate?',
 c:[
  ['Ask him to sign out against medical advice so the hospital is protected', 'He is not refusing care; this misuses AMA discharge.'],
  ['Discharge him to a shelter that has no medical services without notifying it', 'Coordination is needed so his wound and insulin needs are met.'],
  ['Keep him in the hospital until he has permanent housing', 'Hospitalization is not a housing solution; respite care meets his needs.'],
  ['Arrange a safe discharge plan, coordinating with the social worker to transfer him to the respite program with oral antibiotics, insulin supplies, wound care, and follow-up', 'Correct. Physicians must plan a safe discharge that meets the medical needs of the patient, including access to medications, refrigeration, wound care, and follow-up. Medical respite programs provide recovery care for people without housing. Discharging him to his car today without these supports would risk readmission and harm; a short delay to reach a safe setting is justified, and the team should involve him in planning.'],
  ['Discharge him today to his car with prescriptions because he no longer needs inpatient care', 'An unsafe discharge without access to refrigeration and wound care risks harm.'],
  ['Transfer him to a psychiatric unit because homelessness suggests mental illness', 'Homelessness is not a psychiatric diagnosis; he has capacity.'],
  ['Stop his insulin because he cannot store it', 'Stopping insulin would be dangerous; alternatives exist.']
 ], a:3,
 k:'Safe discharge for patients without housing requires a plan meeting medical needs (medication storage, wound care, follow-up), such as medical respite, coordinated with social work.'
},
{
 id:'et183', s:'Ethics & communication', d:'Ethics',
 q:'A 47-year-old man is admitted for chest pain. High-sensitivity troponin is rising, and an electrocardiogram shows ST depression in the lateral leads. Cardiology recommends coronary angiography today. On the morning of the procedure, he tells the nurse he wants to leave because his teenage son has a championship game tonight and he has no one to watch his dog. He is alert, oriented, and calm. He can describe his diagnosis, the risk of a heart attack or death if he leaves, and the benefits of angiography, and he restates these accurately. He says he understands the danger but still wants to leave and might come back tomorrow. He has no history of psychiatric illness and has not used alcohol or drugs. Temperature is 36.9 C, pulse 84/min, and blood pressure 136/84 mm Hg. He is currently pain free on a heparin infusion. Laboratory studies are shown.',
 labs:[['Troponin, 0 hours','45 ng/L (under 14)'],['Troponin, 3 hours','110 ng/L'],['ECG','ST depression V5-V6'],['Hemoglobin','14.6 g/dL (13.5-17.5)'],['Creatinine','1.0 mg/dL (0.6-1.2)'],['Glucose','104 mg/dL (70-100)'],['Blood ethanol','Undetectable'],['Urine drug screen','Negative'],['Orientation','Fully oriented'],['Capacity assessment','Understands, appreciates, reasons, chooses']],
 ask:'Which action is most appropriate?',
 c:[
  ['Tell him that insurance will not pay for his stay if he leaves against medical advice', 'This is false and coercive.'],
  ['Sedate him until the angiography is done', 'Treatment without consent of a capable patient is battery.'],
  ['Discharge him without prescriptions because he refused treatment', 'Patients leaving AMA still deserve harm-reducing care.'],
  ['Place him on an involuntary hold because his choice is unwise', 'Unwise choices do not mean incapacity; he has capacity.'],
  ['Explore his concerns, try to solve barriers (such as care for his dog), and if he still declines, respect his choice while offering aspirin and other medications, a follow-up plan, and an open invitation to return', 'Correct. A patient with decision-making capacity can refuse recommended care, including leaving against medical advice. The physician should understand his reasons, address solvable barriers, clearly explain risks, and document the discussion. If he still leaves, the team should not withhold care in retaliation: provide medications, prescriptions, follow-up, and return precautions. AMA discharge does not cause insurers to deny payment, a common myth.'],
  ['Ask security to stop him from leaving', 'Restraining a capable patient is not justified.'],
  ['Require him to sign the AMA form before discussing alternatives', 'The form is less important than the conversation and documentation.']
 ], a:4,
 k:'A capable patient may leave against medical advice; explore reasons, address barriers, explain risks, document, and still provide medications, follow-up, and an open door to return.'
},
{
 id:'et184', s:'Ethics & communication', d:'Ethics',
 q:'A 78-year-old woman is admitted with pneumonia. On the second night, she becomes confused and agitated, pulls at her intravenous line, and tries to climb out of bed. She has mild dementia at baseline. The night nurse pages the covering resident and asks for an order for wrist restraints because she is worried the patient will fall or pull out her line. The patient is oriented only to herself, has fluctuating attention, and is picking at the bed sheets. Temperature is 38.0 C, pulse 102/min, and blood pressure 138/82 mm Hg. Oxygen saturation is 93% on 2 L/min of oxygen. There are no focal neurologic findings. Her daughter, who is her health care proxy, lives nearby. The room is dark, she has not had her glasses or hearing aids since admission, and she received diphenhydramine for sleep earlier in the night. She lives alone and was independent in daily activities before this illness. She has no history of alcohol use. She is receiving intravenous antibiotics and is not hypoglycemic. The resident has not yet examined her tonight. Her daughter can be reached by phone. The night nurse is caring for five other patients. Laboratory studies are shown.',
 labs:[['Leukocyte count','14,200/mm3 (4,500-11,000)'],['Sodium','134 mEq/L (136-145)'],['Glucose','128 mg/dL (70-100)'],['Creatinine','1.1 mg/dL (0.6-1.2)'],['Arterial PO2','68 mm Hg (75-100)'],['Confusion Assessment Method','Positive for delirium'],['Medications given tonight','Diphenhydramine 25 mg'],['Glasses, hearing aids','Not with patient'],['Health care proxy','Daughter'],['Fall risk score','High']],
 ask:'Which action is most appropriate?',
 c:[
  ['Wait until morning and let the day team decide', 'Delirium and safety need prompt attention.'],
  ['Give another dose of diphenhydramine to help her sleep', 'Anticholinergics worsen delirium in older adults.'],
  ['Start a benzodiazepine for agitation', 'Benzodiazepines worsen delirium except in alcohol withdrawal.'],
  ['Place restraints without an order because it is an emergency', 'Restraints require an order, documentation, and reassessment.'],
  ['Order wrist restraints for the rest of the hospitalization to prevent falls', 'Prolonged restraint increases harm.'],
  ['Restrain her because her daughter is not present to consent', 'Absence of the proxy does not justify restraint.'],
  ['Treat the delirium with nonpharmacologic measures first (stop diphenhydramine, provide glasses and hearing aids, lighting, reorientation, family presence, a sitter), using restraints only as a last resort for imminent danger, time-limited, and with frequent reassessment', 'Correct. Physical restraints in delirious older adults increase agitation, injury, and delirium duration, and are not proven to prevent falls. They should be used only when less restrictive measures fail and there is imminent risk of serious harm, with a time-limited order, documentation, monitoring, and early removal. Anticholinergic drugs such as diphenhydramine worsen delirium. Calling the daughter to sit with her and treating the pneumonia address the cause.']
 ], a:6,
 k:'Delirium in older adults: remove deliriogenic drugs and use nonpharmacologic measures; physical restraints only as a last resort for imminent harm, time-limited, ordered, documented, and reassessed.'
},
{
 id:'et185', s:'Ethics & communication', d:'Ethics',
 q:'A 70-year-old man with moderate Alzheimer disease is hospitalized for a hip fracture. Two years ago, a court found him legally incompetent to manage his finances after he lost large sums to a telephone scam, and it appointed his daughter as guardian of his estate only. The orthopedic surgeon recommends hip fixation. When the surgeon explains the procedure, the patient listens, repeats in his own words that his hip is broken, that surgery would let him walk again, and that it carries some risk of infection or death, and he says he wants the operation so he can return to his garden. He asks the same question again 10 minutes later but gives the same answer when it is explained. The resident says that because a court has declared him incompetent, his daughter must sign the consent. Temperature is 37.0 C, pulse 84/min, and blood pressure 134/76 mm Hg. He lives with his wife, who helps him with daily tasks. He has had no prior surgeries. The anesthesiologist agrees that he understands the risks. His daughter agrees with his decision and wants him to have surgery. Assessment data are shown.',
 labs:[['Mini-Mental State Examination','19/30'],['Understanding of procedure','Can explain in own words'],['Appreciation of situation','States hip is broken and needs repair'],['Reasoning','Compares surgery with no surgery'],['Choice','Consistently wants surgery'],['Court order','Guardian of estate (finances) only'],['Health care proxy document','None'],['Sodium','138 mEq/L (136-145)'],['Hemoglobin','11.8 g/dL (13.5-17.5)'],['Delirium screen','Negative']],
 ask:'Which statement best describes who may consent to this surgery?',
 c:[
  ['The patient may consent because capacity is decision specific and assessed by the physician, and the court finding of incompetence covers only his finances', 'Correct. Competence is a legal determination made by a court, while capacity is a clinical judgment, made by the treating physician, about a specific decision at a specific time. He shows understanding, appreciation, reasoning, and a consistent choice for this decision, so he can consent despite dementia. The guardianship is limited to his estate, so it does not transfer medical decisions. Memory lapses alone do not remove capacity if he can grasp the decision when it is explained.'],
  ['His daughter must consent because he was declared incompetent', 'The court order is limited to financial matters.'],
  ['A court must approve the surgery', 'Court approval is not needed for a capable patient.'],
  ['He lacks capacity because his MMSE score is below 24', 'Screening scores do not determine decision-specific capacity.'],
  ['No one can consent until a psychiatrist evaluates him', 'Any physician can assess capacity; psychiatry is consulted in hard cases.'],
  ['The hospital ethics committee must consent on his behalf', 'Ethics committees advise; they do not consent.'],
  ['Surgery should be delayed until his dementia improves', 'Alzheimer disease will not improve, and delay harms him.']
 ], a:0,
 k:'Competence is a legal status decided by courts; capacity is a decision-specific clinical judgment by the physician; a person with dementia or limited guardianship may still have capacity for a given decision.'
},
{
 id:'et186', s:'Ethics & communication', d:'Ethics',
 q:'A 27-year-old woman at 39 weeks of gestation who is incarcerated in a state prison is brought to the labor and delivery unit in active labor. She is accompanied by a corrections officer who has placed her in leg shackles and handcuffs attached to a belly chain. She has no history of violence while incarcerated, has no escape attempts, and is cooperative. Her cervix is 6 cm dilated. Temperature is 37.0 C, pulse 96/min, and blood pressure 124/78 mm Hg. The fetal heart rate tracing is category I. The nurse needs to place the patient in different positions, and the anesthesiologist needs her to sit up and curl forward for an epidural. The officer says prison policy requires restraints at all times outside the facility. The patient says she is frightened and asks if the chains can be removed. The obstetric team reviews the situation. She has been incarcerated for 8 months for a nonviolent drug offense and has received regular prenatal care at the prison clinic. She has no complications in this pregnancy. This is her second pregnancy. The officer is courteous and says he is following orders. The hospital has its own written policy on restraints. Relevant information is shown.',
 labs:[['Gestational age','39 weeks'],['Cervical dilation','6 cm'],['Fetal heart tracing','Category I'],['History of violence in custody','None'],['Escape risk assessment','Low'],['Restraints in place','Leg shackles, handcuffs, belly chain'],['Requested procedure','Epidural anesthesia'],['Hemoglobin','11.6 g/dL (12-16)'],['Platelet count','220,000/mm3 (150,000-400,000)'],['Group B streptococcus','Negative']],
 ask:'Which action by the obstetrician is most appropriate?',
 c:[
  ['Discuss her medical history in front of the officer without her consent', 'Incarcerated patients retain confidentiality rights.'],
  ['Request a court order before any further labor care', 'Labor care should not be delayed.'],
  ['Proceed with the epidural with her handcuffed in the lying position', 'Restraints compromise safe positioning and care.'],
  ['Remove the shackles yourself without speaking to the officer', 'Communicating with custody staff is appropriate and safer for all.'],
  ['Delay the epidural until after delivery so restraints can remain', 'Withholding analgesia because of restraints is not justified.'],
  ['Advocate with the officer and supervisors to remove the restraints, explaining that shackling during labor endangers the woman and fetus and is restricted by law and professional standards', 'Correct. Restraint of pregnant women in labor, delivery, and the postpartum period interferes with positioning, epidurals, emergency cesarean delivery, and fall prevention, and harms mother and fetus. Federal law for federal prisons and most state laws restrict it, and professional bodies oppose it except in rare cases of serious immediate threat, using the least restrictive method. Incarcerated patients have the same rights to dignity, privacy, and informed consent as other patients.'],
  ['Defer completely to the officer because corrections policy overrides medical judgment', 'Physicians should advocate for the safety of the patient.']
 ], a:5,
 k:'Shackling women in labor endangers mother and fetus and is restricted by law and professional standards; physicians should advocate for removal; incarcerated patients keep rights to dignity and confidentiality.'
},
{
 id:'et187', s:'Ethics & communication', d:'Ethics',
 q:'A 34-year-old man in a county jail began a hunger strike 18 days ago to protest his treatment. He drinks water but refuses all food. He is transferred to the hospital for monitoring. He has no history of mental illness. On interview, he is calm and articulate, explains that he understands he may develop serious complications or die, and says that his protest is a political act and he does not want to die but will not eat. He describes the risks of refeeding and asks what will happen if he loses consciousness. He has written a statement refusing forced feeding, witnessed by his attorney. Temperature is 36.4 C, pulse 58/min, and blood pressure 102/64 mm Hg. He has lost 9 kg. The warden asks the medical team to insert a feeding tube against his will. Laboratory studies are shown.',
 labs:[['Weight loss','9 kg (12%)'],['Glucose','62 mg/dL (70-100)'],['Potassium','3.4 mEq/L (3.5-5.0)'],['Phosphate','2.8 mg/dL (3.0-4.5)'],['Urine ketones','Large'],['Thiamine','Low-normal'],['Psychiatric evaluation','No mental illness; capacity intact'],['Written refusal','Signed and witnessed'],['Duration of fast','18 days'],['Fluids','Drinking water']],
 ask:'Which response by the physician is most appropriate?',
 c:[
  ['Respect his informed refusal of feeding, keep offering food, nutrition, and medical monitoring, and decline to force-feed him while discussing his wishes if he loses capacity', 'Correct. A person with capacity who makes an informed, voluntary choice to refuse food has the right to refuse. The World Medical Association Declaration of Malta states that physicians should not force-feed competent hunger strikers, as forced feeding is considered degrading. The physician should remain independent from the prison authorities, check capacity and voluntariness, offer vitamins and food, monitor for complications, and clarify his advance wishes about loss of consciousness.'],
  ['Give sedatives so he can be fed without resisting', 'Covert or forced feeding of a capable person is not ethical.'],
  ['Insert a feeding tube because the warden requests it', 'Physicians owe their duty to the patient, not to the custodial authority.'],
  ['Feed him while asleep without telling him', 'Deception and treatment without consent are not acceptable.'],
  ['Stop all medical monitoring because he refuses food', 'He can still receive monitoring and care.'],
  ['Declare that he lacks capacity because refusing food is irrational', 'Refusing food as a protest can be a capable choice.'],
  ['Tell him his refusal is not valid because he is incarcerated', 'Incarceration does not remove the right to refuse treatment.']
 ], a:0,
 k:'A capable hunger striker may refuse feeding; physicians should not force-feed (Declaration of Malta), keep offering nutrition and monitoring, and act independently of custodial authorities.'
},
{
 id:'et188', s:'Ethics & communication', d:'Ethics',
 q:'A research ethics course discusses a historical study in which investigators followed several hundred Black men with untreated syphilis for 40 years to observe the natural history of the disease. The men were told they were receiving treatment for bad blood, were not informed of their diagnosis, and were actively prevented from receiving penicillin after it became standard therapy. Investigators offered free meals and burial insurance to encourage participation. Public exposure of the study led to a national commission that produced a report setting out the core ethical principles for research with human subjects, which remain the basis of federal research regulations. The instructor lists features of the study and asks students to match them with the principles in the report. The study began in 1932 and ended in 1972 after a news story. In 1947, penicillin was widely available as the standard treatment for syphilis. Many of the wives of the participants became infected, and some of their children were born with congenital syphilis. The commission report was published in 1979. Students compare the study with later research rules. The study features are summarized.',
 labs:[['Duration','40 years'],['Participants','Black men with syphilis, poor and rural'],['Disclosure','Diagnosis not disclosed'],['Treatment','Penicillin withheld after it became standard'],['Incentives','Meals, burial insurance'],['Consent','No informed consent'],['Outcome','Deaths, infected spouses and children'],['Result','National commission report on research ethics']],
 ask:'Which principle of this report is most directly violated by recruiting only poor, rural men who bore the burdens of the research without fair access to its benefits?',
 c:[
  ['Confidentiality', 'Confidentiality is part of protecting participants but is not a principle of the report.'],
  ['Clinical equipoise', 'Equipoise concerns uncertainty between trial arms.'],
  ['Respect for persons', 'Respect for persons relates to informed consent; it was violated, but the selection of subjects falls under justice.'],
  ['Fidelity', 'Fidelity is not one of the three principles of the report.'],
  ['Justice, the fair distribution of the burdens and benefits of research among groups', 'Correct. The Belmont Report sets out three principles: respect for persons (informed consent and protection of those with diminished autonomy), beneficence (do no harm, maximize benefits and minimize risks), and justice (fair selection of subjects so that vulnerable or disadvantaged groups do not carry research burdens while others benefit). The US Public Health Service syphilis study violated all three; choosing poor Black men because they were easy to manipulate is an injustice. The report underlies the Common Rule and IRB review.'],
  ['Beneficence', 'Beneficence relates to the balance of risk and benefit; withholding penicillin violated it.'],
  ['Nonmaleficence as a separate principle of the report', 'The report folds harm avoidance into beneficence.']
 ], a:4,
 k:'Belmont Report principles: respect for persons (consent), beneficence (risk-benefit), and justice (fair selection of subjects and distribution of burdens and benefits); prompted by the syphilis study.'
},
{
 id:'et189', s:'Ethics & communication', d:'Ethics',
 q:'A hospitalist notices that patients on her medical ward often wait many hours for discharge after being medically ready. She plans a project in which the unit will start writing discharge orders by 10 AM, using a checklist reviewed during morning rounds. She will measure the time from medically ready to leaving the hospital before and after the change using data already collected in the electronic record, and she will run several plan-do-study-act cycles to refine the checklist. The change follows best practice, poses no additional risk to patients, and the results will be used to improve care on her unit. A colleague asks whether she needs to obtain written informed consent from every patient and approval from the institutional review board. She also hopes to present the results at a regional meeting. Project details are shown.',
 labs:[['Intervention','Discharge-before-10 AM checklist'],['Design','Plan-do-study-act cycles'],['Outcome measure','Time from medically ready to discharge'],['Data source','Existing electronic record data'],['Randomization','None'],['Added risk to patients','None beyond usual care'],['Goal','Improve local care processes'],['Baseline median wait','5.2 hours'],['Patients per month','About 180'],['Plan','Present at regional meeting']],
 ask:'Which statement best describes the oversight of this project?',
 c:[
  ['It is exempt only if she removes all data after the project', 'Data retention does not define QI status.'],
  ['It must be registered as a clinical trial', 'Trial registration applies to prospective interventional research assigning participants.'],
  ['The hospital ethics committee must approve every PDSA cycle', 'Ethics committees advise on clinical cases, not each QI cycle.'],
  ['No review of any kind is needed because data are used', 'Institutions commonly require a QI determination; privacy rules still apply.'],
  ['It is human subjects research because she plans to present it, so full IRB review and written consent are needed', 'Presentation alone does not turn QI into research.'],
  ['It is quality improvement designed to improve local care using standard practices, so it generally does not need individual consent or full IRB review, though many institutions ask for a QI determination before publication', 'Correct. Research is a systematic investigation designed to produce generalizable knowledge and requires IRB oversight and usually informed consent. Quality improvement uses established practices to improve care processes locally, often with PDSA cycles and routine data, and poses minimal added risk, so it usually falls outside the federal definition of research. Intent to publish does not by itself make QI research, but many institutions have a process to confirm the QI status of a project. Randomizing patients to an untested intervention would make it research.'],
  ['Each patient must sign consent because discharge orders change', 'Routine care process changes do not require individual research consent.']
 ], a:5,
 k:'Quality improvement (local, established practices, PDSA, minimal risk) differs from research (designed for generalizable knowledge); QI usually needs no individual consent or full IRB review, though institutions may require a determination.'
},
{
 id:'et190', s:'Ethics & communication', d:'Ethics',
 q:'Researchers propose a randomized trial comparing two widely used strategies for patients with septic shock: early norepinephrine with restricted fluids versus a liberal fluid strategy with later vasopressors. Both strategies are within current guidelines, and existing observational studies give conflicting results. Expert surveys show that intensivists are divided about which is better. A reviewer on the institutional review board asks whether it is ethical to randomize patients when some physicians are confident that one arm is better. An interim analysis by the data safety monitoring board is planned at 50% enrollment. Many patients will be unable to consent at the time of enrollment, and the protocol includes consent from surrogates. Trial details are shown.',
 labs:[['Arm 1','Early norepinephrine, restricted fluids'],['Arm 2','Liberal fluids, later vasopressor'],['Guideline status','Both acceptable'],['Observational data','Conflicting'],['Survey of intensivists','About evenly divided'],['Primary outcome','90-day mortality'],['Sample size','1,600'],['Interim analysis','At 50% enrollment by DSMB'],['Consent','Patient or surrogate'],['Stopping rules','Prespecified for benefit or harm']],
 ask:'Which concept best justifies randomizing patients in this trial?',
 c:[
  ['Therapeutic misconception', 'This is the false belief of participants that research procedures are designed for their individual benefit.'],
  ['Placebo justification', 'There is no placebo arm.'],
  ['Beneficence alone, because both arms are guaranteed to help', 'No arm is guaranteed to help; the uncertainty justifies the trial.'],
  ['Clinical equipoise: genuine uncertainty in the expert community about which treatment is better, even if individual physicians have preferences', 'Correct. Clinical equipoise exists when there is honest professional disagreement among informed experts about the comparative merits of treatments. It justifies randomization because no patient is knowingly assigned to an inferior treatment. Individual physician preference does not remove equipoise. When accumulating data show clear benefit or harm, equipoise is lost, and the data safety monitoring board stops the trial.'],
  ['Distributive justice', 'Justice concerns fair selection of subjects rather than the decision to randomize.'],
  ['Double effect', 'Double effect concerns actions with good intended and bad foreseen effects.'],
  ['Minimal risk', 'Septic shock trials involve more than minimal risk.']
 ], a:3,
 k:'Clinical equipoise (genuine uncertainty in the expert community about which treatment is better) justifies randomization; trials stop when the DSMB finds clear benefit or harm.'
}
);

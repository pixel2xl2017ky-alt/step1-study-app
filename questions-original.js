// Practice questions written for this app. MIT License, like the rest of the app.
// Not yet reviewed by a physician or medical educator.
//
// Format of one question:
//   id    short unique ID, shown in the app (for example 'cv3')
//   s     organ system, d  discipline
//   q     the patient case
//   ex    optional exhibits: graphs, EKG strips, patient charts, tables. See exhibits.js for the formats.
//   labs  optional table of results: [['Sodium','134 mEq/L'], ...]
//   ask   optional question line shown under the case and labs
//   c     answer choices: [choice text, why it is right or wrong]. Put the choices in any order;
//         the app shuffles them every time.
//   a     position of the right answer in c, counting from 0
//   x     optional explanation of the whole case
//   k     educational objective: the one thing to remember
// Write every question in your own words. Never copy from a commercial question bank.
// Run "node tools/check_questions.js" before opening a pull request.
window.ORIGINAL_QUESTIONS=[
{
 id:'cv1', s:'Cardiovascular', d:'Pharmacology',
 q:'A 64-year-old man comes to the clinic for a follow-up visit 2 weeks after a medication change. He has heart failure with reduced ejection fraction (ejection fraction 30%) from an anterior myocardial infarction 3 years ago. He gets short of breath after one flight of stairs and sleeps on two pillows. He takes lisinopril, carvedilol, furosemide and atorvastatin. At his last visit spironolactone was added to reduce his risk of death. He also has type 2 diabetes and takes metformin. He does not smoke and drinks alcohol rarely. He was hospitalized 6 months ago for fluid overload and has not been admitted since. He weighs himself every morning, and his weight has been stable at 92 kg. He follows a low-salt diet and uses a salt substitute on his food because his wife read that it is healthier. He takes no NSAIDs or supplements. He is a retired bus mechanic and walks to his mailbox daily. Temperature is 36.8°C, pulse is 62/min, respirations are 16/min and blood pressure is 108/68 mm Hg. Jugular venous pressure is 7 cm H2O. There are faint crackles at both lung bases and trace ankle edema. An ECG shows sinus rhythm with old Q waves in V1–V4 and peaked T waves.',
 labs:[['Sodium','136 mEq/L'], ['Potassium','6.0 mEq/L (was 4.6 before the change)'], ['Bicarbonate','21 mEq/L'], ['BUN','28 mg/dL'], ['Creatinine','1.4 mg/dL (was 1.2)'], ['Glucose','142 mg/dL'], ['Magnesium','2.0 mg/dL'], ['Hemoglobin A1c','7.1%']],
 ask:'The newly added drug most likely caused the change in potassium by acting at which site?',
 c:[
  ['Collecting duct principal cells, mineralocorticoid receptor', 'Spironolactone blocks aldosterone at principal cells, reducing ENaC and ROMK activity, so less K+ is secreted. Added to an ACE inhibitor, hyperkalemia is a real risk.'],
  ['Early distal tubule, Na-Cl cotransporter', 'The thiazide site. Thiazides also lower potassium.'],
  ['Thick ascending limb, Na-K-2Cl cotransporter', 'Furosemide\'s site. Loop diuretics cause hypokalemia, not hyperkalemia.'],
  ['Proximal tubule, carbonic anhydrase', 'Acetazolamide\'s site. It causes hypokalemia and a metabolic acidosis.'],
  ['Collecting duct, V2 receptor', 'The ADH receptor. Vaptans block it and cause free-water loss, not hyperkalemia.'],
  ["Collecting duct intercalated cells, H+-ATPase", "Intercalated cells secrete acid; blocking them causes acidosis, but the potassium-sparing effect of this class comes from blocking aldosterone's action on principal cells."],
  ["Collecting duct principal cells, epithelial sodium channel (ENaC)", "Amiloride and triamterene block ENaC directly and also raise potassium, but they do not bind the mineralocorticoid receptor, and this drug is a receptor antagonist."]
 ],
 a:0,
 k:'Potassium-sparing diuretics (spironolactone, eplerenone, amiloride, triamterene) plus an ACE inhibitor or ARB: monitor potassium.'
},
{
 id:'rn1', s:'Renal', d:'Pharmacology',
 q:'A 31-year-old woman comes to the clinic because of 4 months of excessive thirst and urination. She now urinates every 1–2 hours, including several times a night, and carries a large water bottle everywhere. She has bipolar I disorder that has been stable on lithium for 6 years; her last lithium level was in the therapeutic range. She takes no other medications. She does not smoke or drink alcohol. Her mother has type 2 diabetes. She works as a dental hygienist and lives with her husband. She has had no headaches, vision changes, head injury or changes in her periods. She does not drink large amounts of coffee or tea. Her mood has been stable, and she has had no recent hospitalizations. Her psychiatrist has kept her lithium dose the same for 4 years. She has noticed a slight tremor of her hands for years. She has had no weight change, muscle weakness or constipation. Temperature is 37.0°C, pulse is 84/min and blood pressure is 118/74 mm Hg. Her mucous membranes are slightly dry. The rest of the examination, including a neurologic examination, is normal. Fingerstick glucose is 96 mg/dL. She is admitted for a supervised water deprivation test.',
 ex:[
  {"t":"table","title":"Water deprivation test","head":["Time","Serum sodium (mEq/L)","Serum osmolality (mOsm/kg)","Urine osmolality (mOsm/kg)"],"rows":[["Start","146","298","110"],["After 6 hours without water","149","306","120"],["1 hour after desmopressin","149","305","135"]]}
 ],
 labs:[['Sodium','145 mEq/L'], ['Calcium','10.1 mg/dL'], ['Serum osmolality','298 mOsm/kg'], ['Urine osmolality','110 mOsm/kg'], ['TSH','3.8 μU/mL']],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Central diabetes insipidus', 'Urine osmolality would rise by more than 50% after desmopressin.'],
  ['Nephrogenic diabetes insipidus', 'Little response to desmopressin means the collecting duct can\'t respond to ADH. Lithium enters principal cells through ENaC and downregulates aquaporin-2. Amiloride, which blocks lithium entry, and thiazides are used.'],
  ['Osmotic diuresis from hyperglycemia', 'Urine osmolality would be high, not dilute.'],
  ['SIADH', 'Causes concentrated urine and hyponatremia, the opposite picture.'],
  ['Primary polydipsia', 'Serum sodium would be low-normal and urine would concentrate with water deprivation.'],
  ["Lithium-induced partial central diabetes insipidus", "Lithium causes nephrogenic, not central, diabetes insipidus by reducing aquaporin-2 response to ADH; the poor response to desmopressin points to the kidney."]
 ],
 a:1,
 k:'After desmopressin, central DI concentrates urine and nephrogenic DI does not. Causes of nephrogenic DI: lithium, demeclocycline, hypercalcemia, hypokalemia.'
},
{
 id:'bc1', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 4-month-old girl is brought to the emergency department because she was hard to wake this morning. Her parents say she has been irritable, sweaty and shaky about 2–3 hours after each feeding for several weeks, and she settles when fed. She was born at term after an uncomplicated pregnancy. She is breastfed every 3 hours during the day but slept 6 hours last night for the first time. Her weight is at the 15th percentile and her length at the 40th. She has full cheeks and a protruding abdomen. Her parents are healthy and are not related. Her older brother is well. She takes no medicines and has received her 2-month and 4-month vaccines. She has not had diarrhea or fever. Her mother says she seems to need to feed more often than other babies. She has not had a seizure before today. Her parents have noticed that she bruises easily after minor bumps. Temperature is 36.6°C, pulse is 168/min and respirations are 44/min. The liver edge is firm and palpable 6 cm below the right costal margin; the spleen is not enlarged. Muscle tone and heart examination are normal. A glucagon injection given in the emergency department does not raise her blood glucose.',
 labs:[['Glucose','38 mg/dL'], ['Lactate','6.8 mmol/L (high)'], ['Uric acid','8.9 mg/dL (high)'], ['Triglycerides','520 mg/dL'], ['Urine ketones','Small'], ['AST / ALT','88 / 74 U/L'], ['Creatine kinase','Normal'], ['Sodium','138 mEq/L'], ['Bicarbonate','15 mEq/L'], ['Cholesterol','220 mg/dL'], ['Platelet function','Mildly prolonged bleeding time']],
 ask:'A deficiency of which enzyme is the most likely cause?',
 c:[
  ['Muscle glycogen phosphorylase', 'McArdle disease (type V): exercise cramps and myoglobinuria, no liver involvement.'],
  ['Lysosomal acid α-glucosidase', 'Pompe disease (type II): cardiomegaly and hypotonia, with normal glucose.'],
  ['Glucose-6-phosphatase', 'Von Gierke disease (glycogen storage disease type I). Glucose-6-phosphate can\'t be released as free glucose from glycogenolysis or gluconeogenesis, causing fasting hypoglycemia, lactic acidosis, hyperuricemia and hypertriglyceridemia. Treat with frequent feeds and cornstarch; avoid fructose and galactose.'],
  ['Aldolase B', 'Hereditary fructose intolerance: symptoms start when fructose or sucrose enters the diet.'],
  ['Debranching enzyme', 'Cori disease (type III): milder, with normal lactate.'],
  ["Glycogen synthase", "Glycogen synthase deficiency causes fasting hypoglycemia with ketosis but a small liver with little stored glycogen, and no lactic acidosis or high uric acid."],
  ["Liver glycogen phosphorylase", "Hers disease causes a large liver and mild fasting hypoglycemia, but lactate and uric acid stay normal because glucose-6-phosphate can still be released as glucose from gluconeogenesis."]
 ],
 a:2,
 k:'Fasting hypoglycemia + high lactate + hepatomegaly → glucose-6-phosphatase deficiency.'
},
{
 id:'ne1', s:'Neurology', d:'Microbiology',
 q:'An 18-year-old college freshman is brought to the emergency department by his roommate because of fever, severe headache and confusion that began 10 hours ago. He lives in a crowded dormitory and his roommate says he seemed well yesterday. He has no medical problems and takes no medications. His immunizations were up to date through childhood, but he did not receive the vaccines recommended before college. Temperature is 39.8°C, pulse is 124/min, respirations are 24/min and blood pressure is 92/54 mm Hg. He is drowsy and oriented only to person. Flexing his neck causes his hips and knees to flex. There are scattered petechiae and small purpura on his legs and trunk. Lumbar puncture shows an opening pressure of 34 cm H2O, a white cell count of 2,400/mm³ (95% neutrophils), glucose of 18 mg/dL and protein of 240 mg/dL. Gram stain of the cerebrospinal fluid shows gram-negative diplococci. Empiric antibiotics and fluids are started.',
 ask:'His roommate, who is well, asks what he should do. Which is the most appropriate prophylaxis for the roommate?',
 c:[
  ['Amoxicillin', 'Doesn\'t clear nasopharyngeal carriage of N. meningitidis.'],
  ['Doxycycline', 'Not used for meningococcal prophylaxis.'],
  ['Vancomycin', 'Part of empiric treatment for meningitis (for resistant pneumococcus), not prophylaxis.'],
  ['Rifampin', 'Close contacts of meningococcal disease get rifampin, ciprofloxacin or one dose of ceftriaxone to clear carriage.'],
  ['Vaccination alone', 'A vaccine doesn\'t protect quickly enough. Close contacts need antibiotics.'],
  ["Ceftriaxone given only if he develops a fever", "Waiting for symptoms is too late; close contacts of meningococcal disease need prophylaxis right away, whatever their symptoms."]
 ],
 a:3,
 k:'Neisseria meningitidis: gram-negative diplococcus that ferments maltose and glucose; petechial rash; can cause Waterhouse-Friderichsen syndrome.'
},
{
 id:'ne2', s:'Neurology', d:'Pathology',
 q:'A 70-year-old right-handed man is brought to the emergency department 50 minutes after his wife noticed that his face was drooping and he dropped his coffee cup. He has hypertension, hyperlipidemia and atrial fibrillation; he stopped taking apixaban 2 weeks ago because of nosebleeds. He takes amlodipine and atorvastatin. He smoked for 30 years and quit 10 years ago. Temperature is 36.9°C, pulse is 96/min and irregularly irregular, and blood pressure is 168/94 mm Hg. He follows commands and understands questions, but his speech is slow, effortful and broken into short phrases, and he is clearly frustrated by it. He cannot repeat a sentence. There is weakness of the lower right face, sparing the forehead. Right arm strength is 2/5 and right leg strength is 4/5. Sensation is mildly reduced on the right arm. Visual fields are full. A noncontrast head CT shows no bleeding.',
 ask:'Occlusion of which artery best explains these findings?',
 c:[
  ['Basilar artery', 'Causes locked-in syndrome or bilateral brainstem signs.'],
  ['Right middle cerebral artery', 'Would affect the left side of the body.'],
  ['Left posterior cerebral artery', 'Causes contralateral homonymous hemianopia with macular sparing.'],
  ['Left anterior cerebral artery', 'Would cause leg weakness more than arm.'],
  ['Left middle cerebral artery, superior division', 'Supplies the lateral motor cortex for the face and arm, and Broca area in the dominant hemisphere, causing expressive aphasia.'],
  ["Left middle cerebral artery, inferior division", "The inferior division supplies Wernicke area and the temporal lobe; it causes fluent aphasia and a visual field cut, not nonfluent speech with face and arm weakness."]
 ],
 a:4,
 k:'MCA: face and arm. ACA: leg. Dominant MCA: aphasia. Non-dominant MCA: hemineglect.'
},
{
 id:'en1', s:'Endocrine', d:'Immunology',
 q:'A 32-year-old woman comes to the clinic because of 3 months of weight loss of 6 kg despite a good appetite, palpitations, frequent loose stools and feeling hot when others are comfortable. Her periods have become lighter. Her friends say her eyes look "staring", and her eyes feel gritty. She has no neck pain and has not been sick recently. She takes no medications or supplements. Her aunt has vitiligo. She works as a paralegal and has been sleeping poorly. She has had no recent iodine contrast studies, and she does not smoke. She is not pregnant; her last period was 2 weeks ago. Her grandmother had a goiter. She has noticed her hair is finer and falls out when she brushes it. She has had no neck pain, and her symptoms began gradually. She has had no recent pregnancy. She has had no swelling or pain in her neck and no difficulty swallowing. She drinks two cups of coffee a day. Temperature is 37.4°C, pulse is 112/min and regular, and blood pressure is 138/62 mm Hg. Both eyes protrude, with lid retraction and lid lag. The thyroid is diffusely enlarged, smooth and non-tender, with a bruit. Her hands have a fine tremor. The skin over both shins is thickened, raised and orange-peel textured. Reflexes are brisk.',
 labs:[['TSH','Under 0.01 µU/mL'], ['Free T4','4.1 ng/dL'], ['Radioactive iodine uptake','Diffusely increased'], ['TSH receptor-stimulating antibodies','Positive'], ['Total T3','310 ng/dL'], ['Hemoglobin','13.0 g/dL'], ['Calcium','10.0 mg/dL'], ['Alkaline phosphatase','148 U/L']],
 ask:'Which mechanism is responsible for her disease?',
 c:[
  ['Antibodies that stimulate the TSH receptor', 'Graves disease, a type II hypersensitivity. The same immune process activates fibroblasts behind the eyes and in the shins, causing ophthalmopathy and pretibial myxedema.'],
  ['An autonomous hyperfunctioning nodule', 'Toxic adenoma: a single nodule and no eye or skin changes.'],
  ['Granulomatous inflammation after a viral infection', 'Subacute (de Quervain) thyroiditis: a painful, tender gland.'],
  ['Antibodies against thyroid peroxidase destroying follicles', 'Hashimoto thyroiditis, which usually causes hypothyroidism.'],
  ['A TSH-secreting pituitary adenoma', 'TSH would be high, not suppressed.'],
  ["Excess iodine intake triggering hormone release from an abnormal gland", "Iodine-induced hyperthyroidism shows low radioiodine uptake and no eye disease or pretibial changes."]
 ],
 a:0,
 k:'Only Graves disease causes ophthalmopathy and pretibial myxedema.'
},
{
 id:'hm1', s:'Heme & onc', d:'Biochemistry',
 q:'A 25-year-old man comes to the emergency department because his urine has turned dark brown and his eyes have become yellow over the past day. Three days ago he started trimethoprim-sulfamethoxazole for a urinary tract infection after a urethral catheter was placed for a knee operation. He feels tired and short of breath on stairs. He has had similar but milder episodes as a child after eating fava beans. His family emigrated from southern Italy. He works as a graduate student and runs several times a week. He has had no fever, back pain or rash, and he has not traveled recently. He takes no other medications and drinks alcohol occasionally. He received all routine childhood vaccines. He has never had a blood transfusion. His maternal uncle had \'anemia attacks\' after illnesses. He has no history of gallstones. He has had no recent illnesses other than his urinary infection. His sister, age 22, has never had similar episodes. Temperature is 37.2°C, pulse is 108/min and blood pressure is 122/70 mm Hg. His sclerae are icteric and his conjunctivae are pale. The spleen tip is palpable. A peripheral smear shows red cells with "bites" taken out of them, and a supravital stain shows small dark inclusions inside red cells.',
 labs:[['Hemoglobin','8.4 g/dL'], ['Reticulocytes','7%'], ['LDH','780 U/L'], ['Haptoglobin','Undetectable'], ['Indirect bilirubin','4.6 mg/dL'], ['Direct Coombs test','Negative'], ['Urinalysis','Positive for blood, no red cells'], ['White cells','9,800/mm³'], ['Platelets','240,000/mm³'], ['AST / ALT','58 / 24 U/L']],
 ask:'Reduced activity of which enzyme is the most likely cause?',
 c:[
  ['Uroporphyrinogen decarboxylase', 'Porphyria cutanea tarda: blistering photosensitivity.'],
  ['Glucose-6-phosphate dehydrogenase', 'G6PD makes NADPH in the pentose phosphate pathway. NADPH keeps glutathione reduced; without it, oxidant stress (sulfa drugs, primaquine, dapsone, fava beans, infection) denatures hemoglobin into Heinz bodies, which splenic macrophages bite out. X-linked recessive.'],
  ['Spectrin', 'Hereditary spherocytosis causes spherocytes, and spectrin is a structural protein, not an enzyme.'],
  ['Ferrochelatase', 'Inhibited in lead poisoning; linked to sideroblastic anemia.'],
  ['Pyruvate kinase', 'Causes hemolysis without Heinz bodies, and isn\'t triggered by oxidant drugs.'],
  ["Hexokinase", "Hexokinase deficiency causes a lifelong hemolytic anemia without episodes linked to drugs or infection, and Heinz bodies and bite cells are not typical."]
 ],
 a:1,
 k:'Oxidant drug → episodic hemolysis with bite cells and Heinz bodies → G6PD deficiency.'
},
{
 id:'rs1', s:'Respiratory', d:'Pathology',
 q:'A 66-year-old man comes to the clinic because of shortness of breath that has slowly worsened over 3 years. He now stops to rest after walking one block. He has a mild cough with little sputum. He has smoked 1 pack a day for 50 years and still smokes. He worked as an accountant. He takes no medications. He is thin, with a BMI of 19, and sits leaning forward with his hands on his knees. Temperature is 36.7°C, pulse is 92/min, respirations are 22/min and oxygen saturation is 92% on room air. He breathes out through pursed lips. The chest is barrel-shaped and hyperresonant, and breath sounds are distant with a prolonged expiratory phase. There is no clubbing. Chest x-ray shows flattened diaphragms, hyperlucent lungs with fewer vascular markings in the upper zones, and a narrow heart shadow.',
 ex:[
  {"t":"table","title":"Pulmonary function tests","head":["Measure","Result (% predicted)"],"rows":[["FEV1","42%"],["FVC","78%"],["FEV1/FVC","0.55"],["Total lung capacity","128%"],["Residual volume","185%"],["DLCO","46%"],["FEV1 after bronchodilator","Improved 4%"]]}
 ],
 ask:'Which pattern of lung damage is most likely?',
 c:[
  ['Chronic bronchitis', 'Obstructive, but DLCO is usually normal.'],
  ['Panacinar emphysema', 'Seen with alpha-1 antitrypsin deficiency: lower lobes, younger patients.'],
  ['Centriacinar emphysema', 'Smoking destroys respiratory bronchioles, mostly in the upper lobes. Lost alveolar walls lower DLCO, and lost elastic recoil traps air, raising TLC.'],
  ['Idiopathic pulmonary fibrosis', 'Restrictive: FEV1/FVC normal or high and TLC decreased.'],
  ['Asthma', 'DLCO is normal or high, and the obstruction reverses with a bronchodilator.'],
  ["Bronchiectasis", "Permanent airway dilation causes daily large volumes of purulent sputum and recurrent infections, not the upper-lobe air-space loss of smokers."]
 ],
 a:2,
 k:'Obstructive pattern + low DLCO → emphysema.'
},
{
 id:'gi1', s:'Gastrointestinal', d:'Immunology',
 q:'A 27-year-old woman comes to the clinic because of 1 year of bloating, gas and loose, bulky stools that float, along with fatigue. She has lost 4 kg without trying. Her periods are regular. For several months she has had an intensely itchy rash of small blisters on her elbows, knees and buttocks. She has autoimmune thyroiditis and takes levothyroxine. Her sister has type 1 diabetes. She does not smoke and drinks alcohol socially. She works as a software engineer and has been missing workouts because of fatigue. She has had no fever, night sweats or blood in her stool. Her last menstrual period was 2 weeks ago. Her mother has had iron deficiency anemia for years. A recent course of iron tablets did not raise her hemoglobin. She has noticed that her symptoms worsen after eating pasta or bread. Her thyroid levels have been hard to keep stable. She has had no mouth sores or joint pain. She drinks two cups of coffee a day. Temperature is 36.8°C, pulse is 88/min and blood pressure is 106/68 mm Hg. Her conjunctivae are pale. The abdomen is mildly distended and soft, with active bowel sounds. There are grouped, excoriated vesicles on the extensor surfaces of both elbows and knees.',
 labs:[['Hemoglobin','9.6 g/dL'], ['MCV','74 fL'], ['Ferritin','6 ng/mL'], ['Tissue transglutaminase IgA','Strongly positive'], ['Duodenal biopsy','Villous atrophy, crypt hyperplasia, many intraepithelial lymphocytes'], ['Total IgA','Normal'], ['TSH','5.8 μU/mL'], ['25-hydroxyvitamin D','14 ng/mL'], ['Albumin','3.4 g/dL'], ['Folate','Low']],
 ask:'Which HLA type is most strongly associated with her condition?',
 c:[
  ['HLA-DR2 (DR15)', 'Multiple sclerosis and Goodpasture syndrome.'],
  ['HLA-B27', 'Seronegative spondyloarthropathies.'],
  ['HLA-DR4', 'Rheumatoid arthritis.'],
  ['HLA-DQ2 or DQ8', 'Celiac disease. Tissue transglutaminase modifies gliadin so it binds DQ2/DQ8 and activates T cells. The rash is dermatitis herpetiformis. Screen with IgA anti-tTG while the patient is eating gluten.'],
  ['HLA-B51', 'Behçet disease.'],
  ["HLA-A3", "HLA-A3 is linked to hereditary hemochromatosis, not gluten-sensitive enteropathy."]
 ],
 a:3,
 k:'Celiac disease affects the distal duodenum and proximal jejunum, so iron and folate are malabsorbed. Long-term risk: enteropathy-associated T-cell lymphoma.'
},
{
 id:'hm2', s:'Heme & onc', d:'Pharmacology',
 q:'A 58-year-old woman comes to the anticoagulation clinic for a routine check. She has had a mechanical mitral valve for 8 years and takes warfarin. Her INR has been stable between 2.5 and 3.5 for the past year; at her last visit 4 weeks ago it was 2.8. Two weeks ago, after her grandson was diagnosed with tuberculosis, she had a positive interferon-gamma release assay and a normal chest x-ray. She was started on daily rifampin for latent tuberculosis. Her warfarin dose has not changed, and she has not changed her diet or missed doses. She also takes metoprolol. She feels well. She lives alone and is a retired schoolteacher. She has not had nosebleeds, dark stools or blood in her urine. She has not started any herbal products, and she has not been ill. Her liver tests were normal 6 months ago, and she drinks one glass of wine a week. Her last echocardiogram showed a normally functioning mechanical valve. She has not been told to change her warfarin dose. Her tuberculosis doctor said that the rifampin will last 4 months. She eats about the same amount of leafy green vegetables every week. She has had no diarrhea or recent antibiotics other than rifampin. Her pharmacist did not flag any interactions when filling the prescription. Temperature is 36.7°C, pulse is 72/min and blood pressure is 124/76 mm Hg. A crisp mechanical click is heard. There is no bruising or bleeding.',
 labs:[['INR today','1.6'], ['Hemoglobin','13.2 g/dL'], ['Platelets','228,000/mm³'], ['ALT','24 U/L'], ['Creatinine','0.8 mg/dL']],
 ask:'What will most likely happen to her INR, and why?',
 c:[
  ['It falls, because rifampin increases vitamin K absorption', 'Not a known effect.'],
  ['It rises, because rifampin displaces warfarin from albumin', 'Not the main mechanism; rifampin works through enzyme induction.'],
  ['It rises, because rifampin inhibits CYP2C9', 'Rifampin induces these enzymes; it doesn\'t inhibit them.'],
  ['It stays the same', 'This is a major, well-known interaction.'],
  ['It falls, because rifampin induces CYP enzymes', 'Rifampin strongly induces CYP2C9 and CYP3A4, speeding warfarin metabolism. The INR falls and the warfarin dose must go up, then back down when rifampin stops.'],
  ["It falls, because rifampin reduces vitamin K-dependent factor synthesis", "Rifampin does not change how the liver makes clotting factors; it speeds up warfarin breakdown by inducing CYP enzymes."]
 ],
 a:4,
 k:'CYP inducers: rifampin, carbamazepine, phenytoin, St John\'s wort, chronic alcohol. Inhibitors: azole antifungals, macrolides (not azithromycin), amiodarone, grapefruit juice.'
},
{
 id:'bs1', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A health department pilots a new rapid blood test for hepatitis C in community clinics. To evaluate it, 1,000 adults attending the clinics are tested with the rapid test, and everyone also has the standard laboratory RNA test, which is treated as the reference. Staff running the rapid test do not know the RNA results. Of the 200 people with infection by the RNA test, 180 have a positive rapid test. Of the 800 people without infection, 760 have a negative rapid test. A clinic director wants to know how much to trust a positive rapid result when talking with patients. The clinics serve a population in which about 20% of adults have hepatitis C, mostly from injection drug use. The rapid test costs much less than the RNA test and gives results in 20 minutes. People who test positive on the rapid test are given an appointment for confirmatory testing and treatment. The director is considering using the same rapid test at a college health center, where the prevalence of hepatitis C is about 1%. The rapid test is read by trained clinic staff, and its results are not affected by recent drug use. Indeterminate results occurred in fewer than 1% of tests and were excluded. The director also notes that the rapid test kit costs $8 per test.',
 labs:[['RNA positive, rapid test positive','180'], ['RNA positive, rapid test negative','20'], ['RNA negative, rapid test positive','40'], ['RNA negative, rapid test negative','760']],
 ask:'What is the positive predictive value of the rapid test in this population?',
 c:[
  ['About 82%', 'PPV = true positives / all positives = 180 / (180 + 40) = 81.8%.'],
  ['About 97%', 'That\'s the negative predictive value: 760 / (760 + 20) = 97.4%.'],
  ['18%', 'Not a standard measure for these numbers.'],
  ['95%', 'That\'s specificity: 760 / 800.'],
  ['90%', 'That\'s sensitivity: 180 / 200.'],
  ["About 3%", "This is the false-positive share among people without disease (1 minus specificity), not the chance that a positive test is a true positive."]
 ],
 a:0,
 k:'PPV and NPV change with prevalence; sensitivity and specificity don\'t.'
},
{
 id:'rn2', s:'Renal', d:'Pathology',
 q:'A 5-year-old boy is brought to the clinic because his eyes have been puffy for a week, worst in the morning, and now his legs and scrotum are swollen. His shoes no longer fit. His urine looks foamy but not red. Two weeks ago he had a mild cold. He has no medical problems and takes no medications. His growth has been normal. He attends kindergarten, and his vaccinations are up to date. His appetite has been lower than usual, and his parents say he seems tired. He has had no fever, diarrhea, sore throat or decreased urination. His older sister has asthma. There is no family history of kidney disease. His parents say he has been eating less and playing quietly. He has never had blood in his urine. He has not taken ibuprofen or other medicines for his cold. He was born at term and has had no previous hospital stays. Temperature is 36.9°C, pulse is 96/min and blood pressure is 98/60 mm Hg. He has swelling around both eyes, pitting edema of the legs to the knees, scrotal swelling and shifting dullness of the abdomen. There is no rash or joint swelling.',
 labs:[['Urine protein','4+, no blood'], ['Urine protein-to-creatinine ratio','6.2'], ['Serum albumin','1.6 g/dL'], ['Total cholesterol','390 mg/dL'], ['Creatinine','0.3 mg/dL'], ['C3','Normal'], ['Sodium','134 mEq/L'], ['Hemoglobin','14.0 g/dL'], ['C4','Normal']],
 ask:'A kidney biopsy, if done, would most likely show normal glomeruli on light microscopy with effacement of podocyte foot processes on electron microscopy. Which is the most appropriate treatment?',
 c:[
  ['Cyclophosphamide as first-line', 'Reserved for frequent relapses or steroid resistance.'],
  ['Corticosteroids', 'Minimal change disease, the most common nephrotic syndrome in children. It responds well to steroids, so children are usually treated without a biopsy.'],
  ['Dialysis', 'Kidney function is usually preserved.'],
  ['Antibiotics for post-streptococcal disease', 'That\'s a nephritic picture, with blood in the urine and low complement.'],
  ['Plasma exchange', 'Used for anti-GBM disease.'],
  ["ACE inhibitor alone", "An ACE inhibitor reduces protein loss in many kidney diseases but does not treat minimal change disease, which responds to corticosteroids."],
  ["Rituximab as first-line", "Rituximab is used for disease that keeps relapsing or depends on steroids, not as first treatment in a child."]
 ],
 a:1,
 k:'Child with nephrotic syndrome and normal light microscopy → minimal change disease → steroids.'
},
{
 id:'gi2', s:'Gastrointestinal', d:'Microbiology',
 q:'A local health department investigates an outbreak. Four coworkers ate lunch together at a restaurant at 12:30 PM. By 2:30 PM all four had sudden nausea, repeated vomiting and stomach cramps. Two had a few loose stools later. None had fever or bloody stools, and all felt well by the next morning. All four had fried rice; one also had chicken and one had a salad. The restaurant cooks large batches of rice in the morning, leaves it at room temperature, and stir-fries portions to order. The four coworkers are healthy adults aged 26 to 51 who work at an insurance office. None had traveled recently, and none had been in contact with sick children. They drank bottled water with lunch. One takes omeprazole for reflux, and one is pregnant. Similar illnesses have not occurred among people who ate at the restaurant without rice. The patients had normal vital signs when examined except for mild tachycardia, and stool cultures are pending. The health department also interviewed 11 people who ate at the restaurant that day without symptoms; none of them had fried rice. The restaurant\'s refrigerators were working, and the cooks had no illness. Leftover rice from that morning\'s batch is sent for testing and grows large gram-positive rods that form spores. Heating the leftover rice to 100°C for 10 minutes does not destroy its ability to cause vomiting in an animal test.',
 labs:[['Onset of symptoms after eating','1–2 hours'], ['Main symptom','Vomiting'], ['Fever','None'], ['Duration','Under 24 hours']],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Campylobacter jejuni', 'Undercooked poultry; bloody diarrhea after 2–5 days.'],
  ['Vibrio parahaemolyticus', 'Raw or undercooked shellfish.'],
  ['Bacillus cereus', 'Spores survive cooking, then make a heat-stable emetic toxin while the rice sits warm. Preformed toxin means a short incubation.'],
  ['Clostridium perfringens', 'Reheated meats; watery diarrhea after 8–16 hours.'],
  ['Salmonella enteritidis', 'Eggs and poultry; fever and diarrhea after 12–72 hours.'],
  ["Staphylococcus aureus", "Staphylococcal food poisoning also starts within hours, but it follows foods handled after cooking such as salads and pastries, not reheated rice."]
 ],
 a:2,
 k:'Vomiting 1–6 hours after eating (preformed toxin): Staphylococcus aureus (mayonnaise, custard) or Bacillus cereus (rice).'
},
{
 id:'ps1', s:'Psychiatry', d:'Pharmacology',
 q:'A 45-year-old woman is brought to the emergency department because of a sudden, severe headache at the back of her head that began 1 hour ago at a wine tasting, where she ate several aged cheeses and cured sausage. She also has palpitations, sweating and nausea. She has major depressive disorder that did not improve with two SSRIs, and she started phenelzine 2 months ago with good effect. She takes no other medications. She does not smoke. She is a high school principal and lives with her husband. She has had migraines in the past, but they were never this severe and never came with palpitations. She has not used cocaine or amphetamines, and she does not take decongestants or herbal supplements. She has no history of high blood pressure. Her husband says she had been feeling better than she had in years. She has no history of thyroid disease or kidney disease. Her phenelzine dose was increased 2 weeks ago. She has no history of heart disease and did not take any cold medicine. Her husband says she had about 2 glasses of red wine. She is allergic to penicillin. Temperature is 37.6°C, pulse is 118/min, respirations are 20/min and blood pressure is 220/120 mm Hg. She is anxious and sweating, with dilated pupils. There is no muscle rigidity, clonus or hyperthermia. Neurologic examination is otherwise normal. A noncontrast head CT shows no bleeding.',
 labs:[['Glucose','128 mg/dL'], ['Creatinine','0.9 mg/dL'], ['Troponin I','Normal'], ['Urine drug screen','Negative'], ['Plasma metanephrines','Mildly high']],
 ask:'Which mechanism best explains her symptoms?',
 c:[
  ['Histamine release from mast cells', 'Scombroid poisoning causes flushing and is linked to fish.'],
  ['Dopamine receptor blockade', 'The mechanism of antipsychotics.'],
  ['Excess serotonin from blocked reuptake', 'Serotonin syndrome needs another serotonergic drug, and causes clonus and hyperthermia.'],
  ['Tyramine is not broken down and releases stored norepinephrine', 'MAO-A in the gut normally breaks down dietary tyramine. With MAO inhibited, tyramine reaches nerve terminals and displaces norepinephrine, causing a hypertensive crisis.'],
  ['Alcohol inhibits phenelzine metabolism', 'Not the cause of this reaction.'],
  ["Excess serotonin from combining two serotonergic drugs", "Serotonin syndrome causes fever, clonus and diarrhea after combining serotonergic drugs; this reaction followed aged cheese and wine."]
 ],
 a:3,
 k:'MAOI + tyramine (aged cheese, cured meats, tap beer, some wines) → hypertensive crisis. Treat with phentolamine.'
},
{
 id:'ne3', s:'Neurology', d:'Pathology',
 q:'A 67-year-old man is brought to the clinic by his wife because over 18 months he has become slower and less steady. He takes a long time to button his shirt, his handwriting has become small, and his face shows little expression. His right hand shakes when it is resting in his lap, but the shaking stops when he reaches for a cup. He has constipation and has lost his sense of smell. His wife says he shouts and kicks in his sleep. He has hypertension treated with lisinopril and has never taken antipsychotic or antiemetic drugs. Vital signs are normal. He has a resting "pill-rolling" tremor of the right hand, rigidity of both arms with a ratchet-like quality when the wrist is moved, and slow finger tapping. He walks with small shuffling steps, reduced arm swing and turns slowly. Memory testing is normal.',
 ask:'Which finding is most expected in his brain at autopsy?',
 c:[
  ['Neurofibrillary tangles and amyloid plaques in the hippocampus', 'Alzheimer disease.'],
  ['Pick bodies in the frontal and temporal lobes', 'Frontotemporal dementia.'],
  ['Atrophy of the caudate nucleus', 'Huntington disease: chorea, autosomal dominant CAG repeat.'],
  ['Spongiform change in the cortex', 'Prion disease: rapidly progressive dementia with myoclonus.'],
  ['Loss of pigmented neurons in the substantia nigra pars compacta, with Lewy bodies', 'Parkinson disease: dopaminergic neurons are lost, and Lewy bodies contain α-synuclein.'],
  ["Neuronal loss in the cerebellar Purkinje layer", "Purkinje cell loss causes ataxia, as in alcohol damage, not tremor at rest, rigidity and slow movement."]
 ],
 a:4,
 k:'Parkinson disease, TRAP: tremor at rest, rigidity, akinesia or bradykinesia, postural instability.'
},
{
 id:'rs2', s:'Respiratory', d:'Microbiology',
 q:'A 38-year-old man comes to the emergency department because of 3 weeks of dry cough, low-grade fevers and shortness of breath that has worsened to the point that he is breathless walking across a room. He was diagnosed with HIV 2 years ago but stopped antiretroviral therapy and has not seen a doctor since. He has lost 7 kg. He smokes half a pack a day. He works as a line cook and lives with a roommate. He has had night sweats and poor appetite. He has not traveled outside the country and has no known tuberculosis exposure. His last CD4 count 2 years ago was 410/mm³. He has had unprotected sex with male partners. He stopped his antiretroviral drugs because of nausea and the cost of travel to the clinic. He has not taken any antibiotics for prophylaxis. He has had painful swallowing for a week. He has no pets and has not been in caves or near bird droppings. He has never had tuberculosis testing. Temperature is 38.1°C, pulse is 110/min, respirations are 28/min and oxygen saturation is 91% at rest, falling to 82% after walking 20 meters. There is white plaque on his tongue that scrapes off. The lungs sound nearly clear. Chest x-ray shows faint bilateral haziness, and CT shows diffuse ground-glass opacities.',
 ex:[
  {"t":"img","title":"Chest x-ray","src":"images/pneumocystis-chest-xray.jpg","alt":"Chest x-ray with faint haziness spread through both lungs.","credit":"Samir (Wikimedia Commons user), Public domain, via <a href=\"https://commons.wikimedia.org/wiki/File:PCP_CAP_CXR.JPG\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 labs:[['CD4 count','90/µL'], ['Arterial PaO2 on room air','62 mm Hg'], ['LDH','520 U/L'], ['Bronchoalveolar lavage, silver stain','Clusters of cup- and disc-shaped cysts'], ['White cells','4,200/mm³'], ['Hemoglobin','11.8 g/dL'], ['HIV RNA','310,000 copies/mL'], ['Serum (1→3)-β-D-glucan','High'], ['Sputum acid-fast smears (3)','Negative']],
 ask:'Which organism is responsible?',
 c:[
  ['Pneumocystis jirovecii', 'A fungus. Treat with TMP-SMX, adding steroids if the patient is hypoxic. Prophylaxis starts when CD4 is below 200.'],
  ['Mycobacterium avium complex', 'Usually CD4 below 50, with disseminated disease rather than this picture.'],
  ['Cryptococcus neoformans', 'Usually meningitis; India ink shows a thick capsule.'],
  ['Streptococcus pneumoniae', 'Lobar consolidation and a faster course.'],
  ['Histoplasma capsulatum', 'Small yeasts inside macrophages; Ohio and Mississippi River valleys.'],
  ["Aspergillus fumigatus", "Invasive aspergillosis occurs with neutropenia or high-dose steroids and causes nodules with a halo, not diffuse ground-glass change with a very high LDH."],
  ["Cytomegalovirus", "Cytomegalovirus causes pneumonitis mainly after transplant; in AIDS it causes retinitis and colitis at very low CD4 counts."]
 ],
 a:0,
 k:'In HIV: CD4 below 200 → TMP-SMX to prevent Pneumocystis. CD4 below 100 with positive Toxoplasma IgG → TMP-SMX also covers Toxoplasma.'
},
{
 id:'en2', s:'Endocrine', d:'Physiology',
 q:'A 19-year-old woman is brought to the emergency department because of 1 day of vomiting, abdominal pain and drowsiness. She has had type 1 diabetes since age 9. She had a stomach virus 3 days ago and stopped her insulin because she was not eating. She has been very thirsty and urinating often. She is a college sophomore living in a dormitory. She has had no diarrhea, urinary symptoms or cough. She does not drink alcohol or use drugs. Her last menstrual period was 1 week ago. Her most recent hemoglobin A1c, 3 months ago, was 8.4%. She has lived in the dormitory since August. She uses an insulin pen and checks her glucose three times a day. Her roommate says she has been vomiting since last night and has had trouble keeping down water. She has had no fever or chills. She lost 2 kg over the week. Her roommate found her glucose meter, which read \'HI\' this morning. Temperature is 37.4°C, pulse is 124/min, respirations are 30/min and deep, and blood pressure is 94/58 mm Hg. Her breath smells fruity. Her mucous membranes are dry and capillary refill is slow. The abdomen is diffusely tender without rebound. She is drowsy but answers questions. An ECG shows sinus tachycardia with slightly peaked T waves.',
 labs:[['Glucose','540 mg/dL'], ['Arterial pH','7.12'], ['Bicarbonate','9 mEq/L'], ['Sodium','131 mEq/L'], ['Potassium','5.4 mEq/L'], ['Chloride','95 mEq/L'], ['Serum β-hydroxybutyrate','Very high'], ['Creatinine','1.3 mg/dL'], ['Phosphate','3.8 mg/dL'], ['Magnesium','1.9 mg/dL'], ['White cells','15,400/mm³'], ['Lipase','Normal'], ['Urine pregnancy test','Negative']],
 ask:'Which statement about her potassium is correct?',
 c:[
  ['The high potassium comes from kidney failure', 'It comes from potassium shifting out of cells.'],
  ['Total body potassium is depleted despite the high serum level', 'Without insulin, and with hyperosmolality, potassium shifts out of cells and is lost in the urine. Insulin drives it back in, so serum potassium falls fast. Add potassium to fluids once it is 3.3–5.2, and hold insulin if it is below 3.3.'],
  ['Insulin will raise her potassium further', 'Insulin lowers serum potassium.'],
  ['Total body potassium is increased', 'The serum level is high, but body stores are low.'],
  ['She needs a potassium binder', 'Potassium will fall once insulin starts.'],
  ["The high potassium comes from cells being destroyed", "Cell breakdown raises potassium in tumor lysis or crush injury; here insulin deficiency and high osmolality shift potassium out of cells."]
 ],
 a:1,
 k:'DKA: high serum potassium, low total body potassium. Replace it before it drops.'
},
{
 id:'hm3', s:'Heme & onc', d:'Pathology',
 q:'A 68-year-old man comes to the clinic because of 3 months of low back pain that is worse at night, fatigue and constipation. He has also been thirsty and urinating more often. He had pneumonia twice this year. He has hypertension treated with amlodipine. He does not smoke. He is a retired truck driver who lives with his wife. He has had no fever, night sweats or urinary hesitancy. He has lost 3 kg over 3 months. His father died of colon cancer at 80. His last screening colonoscopy 4 years ago was normal. He has had no bleeding problems and no numbness in his feet. He has noticed foamy urine. He has had no fevers, rash or swollen lymph nodes. He has not been exposed to radiation or chemicals at work. He takes no NSAIDs. His wife says he has been more forgetful and drowsy this month. Temperature is 36.8°C, pulse is 90/min and blood pressure is 142/84 mm Hg. He is pale. There is point tenderness over the L2 and L3 vertebrae. The rest of the examination is normal. A peripheral smear shows red cells stacked in long chains like coins. An x-ray of the skull shows multiple small "punched-out" lytic lesions without surrounding sclerosis.',
 labs:[['Hemoglobin','9.5 g/dL'], ['Calcium','12.4 mg/dL'], ['Creatinine','2.1 mg/dL'], ['Total protein','9.8 g/dL'], ['Albumin','3.2 g/dL'], ['Alkaline phosphatase','Normal'], ['Urine dipstick protein','Trace'], ['White cells','4,100/mm³'], ['Platelets','168,000/mm³'], ['ESR','98 mm/h'], ['Urine protein-to-creatinine ratio','2.8 (dipstick shows only trace)'], ['β2-microglobulin','High']],
 ask:'Which test result would best support the diagnosis?',
 c:[
  ['High PTH', 'The hypercalcemia of myeloma suppresses PTH.'],
  ['A BCR-ABL fusion', 'Chronic myeloid leukemia.'],
  ['An M spike on serum protein electrophoresis', 'Multiple myeloma, a cancer of monoclonal plasma cells. CRAB: hypercalcemia, renal injury, anemia, bone lesions. Confirm with a bone marrow biopsy showing clonal plasma cells.'],
  ['High alkaline phosphatase with osteoblastic lesions', 'Fits prostate cancer metastases. Myeloma lesions are lytic, and alkaline phosphatase is often normal.'],
  ['A positive direct Coombs test', 'Autoimmune hemolytic anemia.'],
  ["Low serum free light chains", "Myeloma raises the involved free light chain; low levels do not support the diagnosis."]
 ],
 a:2,
 k:'Rouleaux + CRAB features → multiple myeloma. Bence Jones protein = free light chains in urine.'
},
{
 id:'ms2', s:'Musculoskeletal', d:'Genetics',
 q:'A 20-year-old college basketball player is referred to the clinic after a preparticipation examination. He is 203 cm tall with an arm span of 215 cm. He has worn glasses since childhood for severe nearsightedness. He had a spontaneous pneumothorax at age 17. His father died suddenly at age 42 while shoveling snow. He takes no medications and does not use drugs. Pulse is 68/min and blood pressure is 124/64 mm Hg. He has long, thin fingers (he can overlap his thumb and fifth finger around his wrist), a sunken chest, flat feet, and joints that bend back further than normal. There is a soft early diastolic murmur at the left sternal border. Slit-lamp examination shows both lenses displaced upward and outward. Echocardiography shows dilation of the aortic root to 4.6 cm.',
 ask:'A mutation in which gene is most likely?',
 c:[
  ['Cystathionine β-synthase', 'Homocystinuria: lenses displaced down and in, intellectual disability, blood clots.'],
  ['COL3A1', 'Vascular Ehlers-Danlos syndrome: fragile vessels and hollow organs.'],
  ['FGFR3', 'Achondroplasia: short limbs.'],
  ['FBN1 (fibrillin-1)', 'Marfan syndrome, autosomal dominant. The biggest risk is aortic dissection; beta-blockers or ARBs slow root dilation.'],
  ['COL1A1', 'Osteogenesis imperfecta: fractures and blue sclerae.'],
  ["TGFBR2", "Loeys-Dietz syndrome shares aortic disease with Marfan, but it causes widely spaced eyes, a split uvula and twisted arteries, not lens dislocation."]
 ],
 a:3,
 k:'Lens dislocation: Marfan goes up and out; homocystinuria goes down and in.'
},
{
 id:'cv3', s:'Cardiovascular', d:'Pathology',
 q:'A 78-year-old man comes to the office after fainting while climbing the stairs to his third-floor apartment. He was unconscious for a few seconds and woke without confusion. For 6 months he has had chest tightness when walking uphill that goes away within minutes of rest, and he now stops after two blocks because of shortness of breath. He has hypertension and hyperlipidemia, treated with lisinopril and atorvastatin. He has never had rheumatic fever. He smoked for 20 years and quit 30 years ago. He lives alone in a third-floor walk-up apartment and still drives. He has had no palpitations, fever or weight loss. He has no history of radiation to the chest or kidney disease. He takes no NSAIDs. His brother had a heart valve replaced at 80. He drinks a glass of wine with dinner. Temperature is 36.7°C, pulse is 76/min and blood pressure is 118/86 mm Hg. A harsh crescendo-decrescendo systolic murmur is heard best at the right upper sternal border and radiates to both carotid arteries; the second heart sound is soft and single. Carotid pulses are weak and delayed. There are no crackles or edema. ECG shows left ventricular hypertrophy. Serum calcium and phosphate are normal.',
 ex:[
  {"t":"table","title":"Echocardiogram","head":["Measure","Result"],"rows":[["Aortic valve","Heavily calcified cusps with restricted motion"],["Aortic valve area","0.7 cm²"],["Mean gradient","52 mm Hg"],["Ejection fraction","60%"],["Left ventricle","Concentric hypertrophy"]]},
  {"t":"audio","title":"Heart sounds","src":"audio/aortic-stenosis.mp3","where":"Stethoscope at the right upper sternal border.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 labs:[['Hemoglobin','13.4 g/dL'], ['Creatinine','1.1 mg/dL'], ['BNP','420 pg/mL'], ['LDL cholesterol','92 mg/dL']],
 ask:'Which process most likely caused this patient\'s valve disease?',
 c:[
  ['Myxomatous degeneration of the valve leaflets', 'Causes mitral valve prolapse, with a midsystolic click.'],
  ['Metastatic calcification from high serum calcium', 'Needs high serum calcium or phosphate, and affects normal tissue such as the kidneys and lungs.'],
  ['Commissural fusion after group A streptococcal infection', 'Rheumatic heart disease fuses commissures, but it nearly always involves the mitral valve and shows up at a younger age.'],
  ['Destruction of the leaflets by bacterial vegetations', 'Endocarditis destroys leaflets and causes regurgitation, usually with fever.'],
  ['Dystrophic calcification of a trileaflet valve', 'Calcium deposits in injured tissue while serum calcium stays normal. This is the usual cause of aortic stenosis after about age 70.'],
  ["Congenital bicuspid valve with early calcification", "A bicuspid valve calcifies earlier, usually in the 40s and 50s; at this age a normal trileaflet valve is the more common cause."]
 ],
 a:4,
 x:'Exertional syncope and angina, a crescendo-decrescendo murmur radiating to the carotids, and weak, delayed carotid pulses point to aortic stenosis. In older adults the usual cause is age-related calcific disease: years of mechanical stress injure the cusps, lipid and inflammatory cells collect, and calcium deposits on the damaged tissue.',
 k:'Aortic stenosis in older adults comes from dystrophic calcification of a once-normal trileaflet valve. Look for syncope, angina and dyspnea on exertion, with weak, delayed carotid pulses.'
},
{
 id:'rn3', s:'Renal', d:'Physiology',
 q:'A 23-year-old man is brought to the emergency department by his roommate because of 1 day of nausea, vomiting and diffuse abdominal pain, and increasing drowsiness. He has had type 1 diabetes since age 10. He lost his job last month, his insurance lapsed, and he ran out of insulin 3 days ago. He has been very thirsty. He drinks alcohol on weekends but not in the past week, and he does not use drugs. He lives alone in an apartment. He has had no diarrhea, chest pain or cough. He has not taken any medications for the pain. His last hemoglobin A1c, 6 months ago, was 7.9%. He was hospitalized once at age 15 for a similar episode. He has had no recent infections. He uses no herbal remedies. His roommate found an empty glucose meter vial and several unopened insulin pen needles in the trash. He has not been vomiting blood. He has had no headaches or vision problems. He does not take any over-the-counter drugs. Temperature is 37.2°C, pulse is 118/min, respirations are 30/min and deep, and blood pressure is 96/60 mm Hg. His breath smells fruity. Mucous membranes are dry. The abdomen is soft with mild diffuse tenderness. He is drowsy but follows commands. Serum β-hydroxybutyrate is very high and serum osmolality is 312 mOsm/kg.',
 labs:[['Sodium','134 mEq/L'], ['Potassium','5.4 mEq/L'], ['Chloride','98 mEq/L'], ['Bicarbonate','10 mEq/L'], ['Glucose','520 mg/dL'], ['Arterial pH','7.21'], ['PaCO2','24 mm Hg'], ['BUN','32 mg/dL'], ['Creatinine','1.6 mg/dL'], ['Lactate','2.1 mmol/L'], ['Serum ethanol','Not detected']],
 ask:'Which best describes this patient\'s acid-base status?',
 c:[
  ['Anion gap metabolic acidosis with appropriate respiratory compensation', 'The measured PaCO2 of 24 falls in the expected range of 21 to 25.'],
  ['Non-anion gap metabolic acidosis with appropriate respiratory compensation', 'The anion gap is 26, not normal.'],
  ['Anion gap metabolic acidosis with a second, metabolic alkalosis', 'Vomiting can add a metabolic alkalosis, but the gap rose by 14 and bicarbonate fell by 14, so nothing is hiding.'],
  ['Primary respiratory alkalosis with metabolic compensation', 'The patient is acidemic, so the primary process can\'t be an alkalosis.'],
  ['Anion gap metabolic acidosis with a second, respiratory acidosis', 'A second respiratory acidosis would leave PaCO2 above 25 mm Hg.'],
  ["Non-anion gap metabolic acidosis with a second, respiratory alkalosis", "The anion gap is high here, and the measured PCO2 matches the expected compensation, so there is no second respiratory process."]
 ],
 a:0,
 x:'The pH and bicarbonate are both low, so the main problem is a metabolic acidosis. The anion gap is 134 − (98 + 10) = 26 mEq/L, from ketoacids in diabetic ketoacidosis. Winters formula gives the expected PaCO2: 1.5 × 10 + 8 = 23, give or take 2. The measured 24 mm Hg is in range, so breathing is compensating as expected.',
 k:'In a metabolic acidosis, expected PaCO2 = 1.5 × bicarbonate + 8 ± 2 (Winters formula). A measured PaCO2 outside that range means a second respiratory disorder.'
},
{
 id:'ne4', s:'Neurology', d:'Pharmacology',
 q:'A 46-year-old man comes to the clinic because of numbness and burning in both feet for 3 weeks. The burning is worse at night, and he says walking on the floor feels like walking on sand. Four months ago a work screening for his new job at a nursing home found a positive interferon-gamma release assay. His chest x-ray was normal, and he started a 9-month course of a single oral drug. He takes no other medications. He drinks 4 or 5 beers a day and eats one meal a day. He does not smoke. Temperature is 36.8°C, pulse is 78/min and blood pressure is 128/80 mm Hg. Pinprick and vibration sense are reduced in both feet up to the ankles, and ankle reflexes are absent. Strength is normal. Gait is steady. There is no ophthalmoplegia, nystagmus or confusion.',
 labs:[['Hemoglobin','12.9 g/dL'], ['MCV','96 fL'], ['AST / ALT','52 / 48 U/L'], ['Vitamin B12','Normal'], ['HbA1c','5.4%']],
 ask:'The cofactor most likely depleted in this patient is needed for which reaction?',
 c:[
  ['Oxidative decarboxylation of pyruvate to acetyl-CoA', 'Needs thiamine (B1). Heavy drinking is a distractor here.'],
  ['Transamination of alanine to pyruvate', 'Transaminases such as ALT use pyridoxal phosphate, the active form of vitamin B6.'],
  ['Conversion of methylmalonyl-CoA to succinyl-CoA', 'Needs vitamin B12.'],
  ['Methylation of homocysteine to methionine', 'Needs vitamin B12 and folate. B12 deficiency causes neuropathy too, but the timing fits the drug.'],
  ['Carboxylation of pyruvate to oxaloacetate', 'Needs biotin.'],
  ["Hydroxylation of proline residues in collagen", "Proline hydroxylation needs vitamin C, not vitamin B6."]
 ],
 a:1,
 x:'Nine months of a single drug for latent tuberculosis means isoniazid. Isoniazid binds pyridoxal and speeds its loss in urine, causing vitamin B6 deficiency and a stocking-pattern neuropathy. Pyridoxal phosphate is the cofactor for transaminases (ALT, AST), for ALA synthase in heme synthesis, and for making GABA, serotonin and the catecholamines.',
 k:'Isoniazid depletes vitamin B6 and causes peripheral neuropathy. Give pyridoxine with isoniazid, especially to people with alcohol use, diabetes, malnutrition, HIV or pregnancy.'
},
{
 id:'cv4', s:'Cardiovascular', d:'Pharmacology',
 q:'A 72-year-old woman comes to the clinic because of 2 weeks of intermittent palpitations, fatigue and mild shortness of breath when she walks her dog. She has had no chest pain or fainting. She has hypertension and type 2 diabetes, treated with lisinopril and metformin. She has no history of stroke, heart failure or bleeding. She drinks two glasses of wine on weekends and does not smoke. She lives with her husband and volunteers at a library. She has had no fever, weight loss, heat intolerance or sleep apnea symptoms; her husband says she does not snore. She has never had a heart attack. She drinks one cup of coffee in the morning. Her mother had a stroke at 78. She has had no bleeding from her stomach or kidneys, and she does not take aspirin or NSAIDs. She asks what the main danger of this rhythm is. Her daughter, a nurse, checked her pulse at home and found it irregular. Temperature is 36.8°C, pulse is about 110/min and irregularly irregular, respirations are 16/min and blood pressure is 138/84 mm Hg. The first heart sound varies in intensity. The lungs are clear, and there is no edema. Thyroid examination is normal. TSH, electrolytes and kidney function are normal. Echocardiography shows a mildly enlarged left atrium and an ejection fraction of 60%. Her rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"afib","seed":11}
 ],
 labs:[['Hemoglobin','13.2 g/dL'], ['Platelets','236,000/mm³'], ['Creatinine','0.9 mg/dL'], ['Hemoglobin A1c','6.9%']],
 ask:'In addition to controlling her heart rate, which treatment is most important to prevent the most serious complication of this rhythm?',
 c:[
  ['Amiodarone', 'A rhythm-control drug. It does not remove the need for anticoagulation.'],
  ['Aspirin alone', 'Antiplatelet therapy alone prevents far fewer strokes in atrial fibrillation than anticoagulation and still causes bleeding.'],
  ['Apixaban', 'Her CHA2DS2-VASc score is 4 (age 65–74, female sex, hypertension and diabetes). Atrial fibrillation lets blood stagnate in the left atrial appendage, and the clots that form can travel to the brain. A direct oral anticoagulant greatly lowers stroke risk.'],
  ['Clopidogrel', 'Antiplatelet drugs are for arterial platelet-rich clots such as coronary stents, not the stasis clots of atrial fibrillation.'],
  ['Digoxin', 'Controls rate at rest but does nothing to prevent clots.'],
  ["Aspirin and clopidogrel together", "Dual antiplatelet therapy prevents fewer strokes than an anticoagulant in atrial fibrillation and causes a similar bleeding risk."]
 ],
 a:2,
 x:'The strip shows an irregularly irregular rhythm with no P waves and a wavy baseline: atrial fibrillation. Rate control relieves symptoms, but the main threat is a stroke from a left atrial thrombus. Risk is estimated with CHA2DS2-VASc (heart failure, hypertension, age 75 or older counts double, diabetes, prior stroke counts double, vascular disease, age 65–74, female sex).',
 k:'Atrial fibrillation causes stasis in the left atrial appendage. Anticoagulate patients with an elevated CHA2DS2-VASc score to prevent embolic stroke.'
},
{
 id:'cv5', s:'Cardiovascular', d:'Physiology',
 q:'A 68-year-old man comes to the emergency department because he has had two episodes of lightheadedness this week; during one he fell in his kitchen and bruised his hip. He did not lose bladder control or bite his tongue and recovered right away. He has hypertension treated with hydrochlorothiazide and has never taken β-blockers, calcium channel blockers or digoxin. Two years ago an ECG showed right bundle branch block. He is a retired postal worker and still gardens daily. He has had no chest pain, palpitations or shortness of breath. He drinks one beer a day and quit smoking 25 years ago. His brother had a pacemaker placed at age 75. He has had no recent illness, tick bites or travel, and he has not been camping. He takes no herbal products or eye drops. His last echocardiogram, done for a heart murmur 3 years ago, showed mild aortic sclerosis with normal valve opening and normal ejection fraction. He has noticed that he tires more easily when he works in his garden, and he has had to sit down twice this month. Temperature is 36.7°C, pulse is 48/min, respirations are 14/min and blood pressure is 124/70 mm Hg. He is alert. There is a bruise over the left hip. Heart sounds are regular with occasional pauses. Electrolytes, TSH and troponin are normal. His rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"mobitz2","rate":72}
 ],
 labs:[['Sodium','138 mEq/L'], ['Potassium','4.2 mEq/L'], ['Creatinine','1.0 mg/dL'], ['Glucose','104 mg/dL']],
 ask:'Where is the conduction block most likely located, and what is the best management?',
 c:[
  ['Sinoatrial node; atropine only', 'A sinus pause would drop the P wave as well. Here the P wave is present but not conducted.'],
  ['Accessory pathway; catheter ablation', 'An accessory pathway shortens the PR interval and makes a delta wave; it does not drop beats.'],
  ['AV node; stop a beta-blocker', 'He takes no AV nodal blocking drugs, and the pattern is not nodal.'],
  ['Below the AV node in the His-Purkinje system; permanent pacemaker', 'The PR interval stays the same before the dropped beat and the QRS is wide, so the block is infranodal. It can progress suddenly to complete heart block.'],
  ['AV node; observe, since it is usually benign', 'That describes Mobitz type I (Wenckebach), where the PR interval lengthens before a dropped beat.'],
  ["AV node; temporary pacing until the infarction heals", "AV nodal block in an inferior infarction often recovers; block below the node with a wide escape rhythm does not and needs a permanent pacemaker."]
 ],
 a:3,
 x:'The strip shows P waves at a regular rate, a constant PR interval in conducted beats, and some P waves with no QRS after them: second-degree AV block, Mobitz type II. The wide QRS points to disease in the His-Purkinje system. Atropine works on the AV node and helps little here.',
 k:'Mobitz II: constant PR, then a sudden dropped QRS. The block is below the AV node, can progress to complete heart block, and needs a pacemaker.'
},
{
 id:'cv6', s:'Cardiovascular', d:'Pathology',
 q:'A 58-year-old man is brought to the emergency department 40 minutes after crushing pain began in the center of his chest while he was mowing the lawn. The pain spreads to his jaw, and he is nauseated and sweating. He has type 2 diabetes, hypertension and hyperlipidemia and smokes 1 pack a day. He takes metformin, lisinopril and atorvastatin. Temperature is 36.6°C, pulse is 54/min, respirations are 20/min, blood pressure is 92/60 mm Hg and oxygen saturation is 96% on room air. He is pale and clammy. The jugular venous pressure is 12 cm H2O and rises with inspiration. The lungs are clear. Heart sounds are soft with no murmur. The ECG shows ST elevation in leads II, III and aVF with ST depression in I and aVL; a right-sided lead V4R also shows ST elevation. Lead II is shown.',
 ex:[
  {"t":"ecg","rhythm":"stemi","rate":56}
 ],
 ask:'Which artery is most likely occluded?',
 c:[
  ['Left main coronary artery', 'Usually causes widespread ST depression with ST elevation in aVR, and is often catastrophic.'],
  ['Posterior descending artery from the left circumflex', 'In left-dominant circulation this is possible, but it would not explain the right ventricular signs and nodal bradycardia as well.'],
  ['Left circumflex artery', 'Causes lateral changes in I, aVL, V5 and V6.'],
  ['Left anterior descending artery', 'Causes ST elevation in V1–V4 (anterior wall).'],
  ['Right coronary artery', 'Supplies the inferior wall in most people, and the SA and AV nodes. That explains the bradycardia, and right ventricular involvement explains low blood pressure with high neck veins and clear lungs.'],
  ["Left anterior descending artery, diagonal branch", "Diagonal branch occlusion causes ST elevation in the lateral leads I and aVL, not in II, III and aVF."]
 ],
 a:4,
 x:'ST elevation in II, III and aVF means an inferior infarction, usually from the right coronary artery. The RCA also supplies the AV node in most people (bradycardia, AV block) and the right ventricle. Right ventricular infarction causes hypotension with raised neck veins and clear lungs; such patients depend on preload, so nitrates can drop pressure sharply.',
 k:'Inferior ST elevation (II, III, aVF) means right coronary artery occlusion. Watch for bradycardia and right ventricular infarction, and avoid nitrates when the right ventricle is involved.'
},
{
 id:'cv7', s:'Cardiovascular', d:'Physiology',
 q:'A 66-year-old man is brought to the emergency department by his daughter because of 1 day of generalized weakness and tingling around his mouth. He has end-stage kidney disease from diabetes and receives hemodialysis three times a week, but he missed his last two sessions because his ride fell through. He also takes lisinopril, insulin and calcium acetate. He ate a large plate of oranges and bananas yesterday. Temperature is 36.9°C, pulse is 70/min, respirations are 18/min and blood pressure is 150/90 mm Hg. He has a working arteriovenous fistula in the left forearm. There are faint crackles at both lung bases and 1+ ankle edema. Strength is 4/5 in all limbs. Serum potassium is 7.1 mEq/L, bicarbonate is 17 mEq/L and BUN is 98 mg/dL. His rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"peakedT","rate":70}
 ],
 ask:'Which treatment acts first to protect his heart?',
 c:[
  ['Intravenous calcium gluconate', 'Raises the threshold potential of cardiac cells, restoring the gap between resting and threshold potentials. It works within minutes but does not lower potassium.'],
  ['Inhaled albuterol', 'Shifts potassium into cells through β2 receptors, also slower than calcium.'],
  ['Intravenous insulin with glucose', 'Shifts potassium into cells within 15–30 minutes, but does not directly stabilize the membrane.'],
  ['Sodium polystyrene sulfonate', 'Removes potassium through the gut over hours.'],
  ['Urgent hemodialysis', 'Removes potassium definitively but takes time to arrange.'],
  ["Intravenous sodium bicarbonate", "Bicarbonate shifts potassium into cells mainly when there is acidosis, and it works more slowly; calcium protects the heart within minutes."]
 ],
 a:0,
 x:'Tall, narrow, peaked T waves are an early ECG sign of hyperkalemia. As potassium rises further the P wave flattens, the QRS widens and a sine-wave pattern can lead to ventricular fibrillation. Calcium is given first to stabilize the myocardium, then insulin with glucose and albuterol to shift potassium into cells, then dialysis or binders to remove it.',
 k:'Hyperkalemia with ECG changes: give IV calcium first to stabilize cardiac membranes, then shift potassium into cells, then remove it.'
},
{
 id:'cv8', s:'Cardiovascular', d:'Pharmacology',
 q:'A 24-year-old man comes to the clinic because of episodes of a racing heartbeat since his teens. The episodes start and stop suddenly, last 10–30 minutes and sometimes make him lightheaded. He can sometimes stop them by bearing down. He has never fainted. He takes no medications, drinks coffee daily and does not use drugs. His uncle had a "heart rhythm operation". Between episodes he feels well. He is a graduate student in engineering. He has no history of thyroid disease and has not lost weight. He has never had chest pain with exercise and plays recreational soccer. He drinks two cups of coffee and one energy drink a day. Episodes do not seem related to caffeine or exercise. During one episode last year, a paramedic recorded a regular narrow-complex tachycardia at 210/min that stopped after an IV drug was given. His mother has hypothyroidism. He has never been told he has a heart murmur. He has not lost consciousness during sports and has no chest pain. He does not use marijuana, vaping products or pre-workout supplements. He has never had an exercise stress test. His father had a \'fast heartbeat\' corrected with a catheter procedure at 40, and his sister has never had symptoms. Temperature is 36.8°C, pulse is 72/min and regular, and blood pressure is 122/76 mm Hg. Heart and lung examinations are normal. Echocardiography is normal. His resting rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"wpw","rate":70}
 ],
 labs:[['TSH','1.6 μU/mL'], ['Potassium','4.1 mEq/L'], ['Magnesium','2.1 mg/dL'], ['Hemoglobin','15.2 g/dL']],
 ask:'If he develops atrial fibrillation, which drug should be avoided?',
 c:[
  ['Procainamide', 'Slows conduction in the accessory pathway, so it is a preferred drug for pre-excited atrial fibrillation.'],
  ['Verapamil', 'Blocking the AV node sends more atrial impulses down the accessory pathway, which can cause a very fast ventricular rate and ventricular fibrillation.'],
  ['Ibutilide', 'A class III drug that can be used for pre-excited atrial fibrillation.'],
  ['Synchronized cardioversion', 'Appropriate if he is unstable.'],
  ['Catheter ablation of the pathway', 'The definitive treatment.'],
  ["Amiodarone", "Amiodarone slows both the AV node and the accessory pathway and can be used, although procainamide or ibutilide are preferred."]
 ],
 a:1,
 x:'A short PR interval and a slurred upstroke of the QRS (delta wave) show ventricular pre-excitation through an accessory pathway (bundle of Kent): Wolff-Parkinson-White pattern. The pathway has no decremental conduction like the AV node does. AV nodal blockers (adenosine, calcium channel blockers, beta-blockers, digoxin) must be avoided in pre-excited atrial fibrillation.',
 k:'Wolff-Parkinson-White: short PR, delta wave. In atrial fibrillation, avoid AV nodal blockers; use procainamide or cardioversion.'
},
{
 id:'cv9', s:'Cardiovascular', d:'Pharmacology',
 q:'A 52-year-old woman is brought to the emergency department after fainting at home while watching television. Her husband says she slumped over for about 20 seconds and then woke without confusion. She has had palpitations twice since yesterday. Five days ago she started a new medication for a respiratory infection. She also takes hydrochlorothiazide for hypertension and has had diarrhea for 3 days. She has no history of heart disease, and there is no family history of sudden death. Temperature is 37.4°C, pulse is 62/min and blood pressure is 132/80 mm Hg. Examination shows a few crackles at the right lung base and is otherwise normal. Serum potassium is 3.4 mEq/L and magnesium is 1.4 mEq/L. Her rhythm strip between episodes is shown, and a monitor later captures the second strip during another brief episode.',
 ex:[
  {"t":"ecg","rhythm":"longqt","rate":62,"title":"Strip 1, between episodes (lead II)"},
  {"t":"ecg","rhythm":"torsades","title":"Strip 2, during an episode (lead II)"}
 ],
 ask:'Which newly started drug most likely caused this?',
 c:[
  ['Levothyroxine', 'Can cause tachycardia or atrial fibrillation, not QT prolongation.'],
  ['Lisinopril', 'Tends to raise potassium and does not prolong QT.'],
  ['Azithromycin', 'Macrolides block cardiac potassium (IKr) channels, which lengthens repolarization and the QT interval. Low potassium and magnesium add to the risk of torsades de pointes.'],
  ['Metformin', 'Not associated with QT prolongation.'],
  ['Amlodipine', 'A dihydropyridine calcium channel blocker; it does not prolong the QT interval.'],
  ["Omeprazole", "Proton pump inhibitors can lower magnesium with long use, but they do not directly lengthen the QT interval."]
 ],
 a:2,
 x:'Strip 1 shows a long QT interval; strip 2 shows polymorphic ventricular tachycardia twisting around the baseline, torsades de pointes. Drugs that block IKr include class IA and III antiarrhythmics, macrolides, fluoroquinolones, antipsychotics such as haloperidol, methadone, ondansetron and some antidepressants. Treat with IV magnesium sulfate.',
 k:'QT-prolonging drugs (antiarrhythmics, macrolides, fluoroquinolones, antipsychotics, methadone, ondansetron) plus low potassium or magnesium can trigger torsades de pointes. Treat with IV magnesium.'
},
{
 id:'cv10', s:'Cardiovascular', d:'Physiology',
 q:'A cardiology research group follows a 62-year-old man with an initially normal heart over 8 years using cardiac catheterization. Over that time he develops exertional chest pain and lightheadedness. His blood pressure in the arm stays near 125/80 mm Hg throughout, and his coronary arteries remain free of significant narrowing. A new murmur appears during the study. Left ventricular pressure-volume loops recorded at the start and end of the study are shown.',
 ex:[
  {"t":"line","title":"Left ventricular pressure-volume loops","x":{"label":"Left ventricular volume (mL)","min":0,"max":200,"step":25},"y":{"label":"Left ventricular pressure (mm Hg)","min":0,"max":240,"step":40},"series":[{"name":"Before","pts":[[50,6],[70,7],[100,9],[120,10],[120,80],[115,118],[100,124],[80,120],[55,100],[50,90],[50,6]]},{"name":"After","dash":true,"pts":[[55,10],[80,12],[105,15],[120,18],[120,110],[115,200],[100,215],[80,205],[62,180],[55,160],[55,10]]}]}
 ],
 ask:'Which condition most likely explains the change?',
 c:[
  ['Aortic regurgitation', 'Would greatly enlarge end-diastolic volume and remove the isovolumetric relaxation phase.'],
  ['Mitral regurgitation', 'Blood leaks back to the atrium during systole, so there is no true isovolumetric contraction and end-diastolic volume increases.'],
  ['Dilated cardiomyopathy', 'The loop shifts right with a larger volume and a smaller stroke volume, not a taller loop.'],
  ['Aortic stenosis', 'The ventricle must generate a much higher pressure to open the stiff valve, so the loop gets taller with a similar stroke volume, and the hypertrophied wall raises diastolic pressure.'],
  ['Mitral stenosis', 'Lowers left ventricular filling, so end-diastolic volume and pressure fall.'],
  ["Hypertrophic cardiomyopathy with outflow obstruction", "Obstructive hypertrophic cardiomyopathy causes a murmur that gets louder with standing or Valsalva, and the carotid upstroke is brisk, not slow and weak."]
 ],
 a:3,
 x:'The new loop peaks above 200 mm Hg while stroke volume (width) stays about 65 mL. A high systolic pressure is needed to eject through a narrowed aortic valve (pressure overload). Concentric hypertrophy then stiffens the ventricle, raising diastolic pressures along the bottom of the loop.',
 k:'Aortic stenosis makes the pressure-volume loop taller (high systolic pressure, similar stroke volume) with a raised diastolic limb from concentric hypertrophy.'
},
{
 id:'cv11', s:'Cardiovascular', d:'Pathology',
 q:'A 17-year-old boy is brought to the emergency department after collapsing during a basketball game. A coach used an automated defibrillator, which delivered one shock, and he regained consciousness. He has had chest pain and lightheadedness with hard exercise for a year but did not tell anyone. He takes no medications and denies using stimulants. His father died suddenly at age 35, and a cousin has a "thick heart". He is a high school junior and plays basketball year-round. He has never been told he has a heart murmur, and his sports physicals have been brief. He drinks one energy drink before games. He has had no recent fever, cough or viral illness. His mother is healthy, and his 12-year-old sister has never been evaluated. He has no joint hypermobility or vision problems. He has had no rash, joint pain or swollen glands. His blood pressure at his last physical was normal. He has never fainted at rest or while lying down. Temperature is 36.8°C, pulse is 88/min and blood pressure is 118/70 mm Hg. The carotid pulse rises briskly and has two peaks. There is a harsh crescendo-decrescendo systolic murmur at the left lower sternal border that does not radiate to the neck. The murmur gets louder when he stands up from squatting and during Valsalva, and softer with sustained handgrip. ECG shows left ventricular hypertrophy with deep, narrow Q waves in the lateral leads. Echocardiography shows a septum 24 mm thick.',
 ex:[
  {"t":"audio","title":"Heart sounds","src":"audio/hcm-murmur.mp3","where":"Stethoscope at the left lower sternal border, standing.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 labs:[['Troponin I','Mildly elevated'], ['Potassium','4.0 mEq/L'], ['Magnesium','2.0 mg/dL'], ['Urine drug screen','Negative']],
 ask:'Which finding is most likely on cardiac biopsy?',
 c:[
  ['Granulomas with giant cells', 'Sarcoid or giant cell myocarditis.'],
  ['Fibrofatty replacement of the right ventricle', 'Arrhythmogenic right ventricular cardiomyopathy, which does not cause this murmur.'],
  ['Amyloid deposits', 'Restrictive cardiomyopathy in older adults.'],
  ['Lymphocytic infiltrate with myocyte necrosis', 'Viral myocarditis, usually after a viral illness.'],
  ['Myofiber disarray with interstitial fibrosis', 'Hypertrophic cardiomyopathy: disorganized, hypertrophied myocytes, usually from autosomal dominant mutations in sarcomere proteins such as β-myosin heavy chain or myosin-binding protein C.'],
  ["Iron deposits in cardiac myocytes", "Iron overload causes a dilated or restrictive cardiomyopathy, usually with liver disease and diabetes, not asymmetric septal thickening in a young athlete."]
 ],
 a:4,
 x:'Standing lowers venous return, so the left ventricle is smaller and the outflow tract narrows more against the thickened septum; the murmur grows louder. Handgrip raises afterload, keeps the ventricle fuller and softens the murmur. Hypertrophic cardiomyopathy is the classic cause of sudden cardiac death in young athletes.',
 k:'Hypertrophic cardiomyopathy: autosomal dominant sarcomere mutations, myofiber disarray, and an outflow murmur that gets louder with less preload (standing, Valsalva).'
},
{
 id:'cv12', s:'Cardiovascular', d:'Physiology',
 q:'A 71-year-old woman comes to the emergency department because of 3 days of palpitations, fatigue and mild shortness of breath. She had rheumatic fever as a child and has mild mitral stenosis. She also has COPD and uses an albuterol inhaler. She does not drink alcohol. She lives with her daughter and walks to church every week. She has had no chest pain, fever or cough beyond her usual morning sputum. She has not missed any doses of her inhaler and has not been using it more than usual. She does not smoke now but smoked for 30 years. Two weeks ago she was treated for a COPD flare with a short course of prednisone and azithromycin, and she still uses her inhaler about four times a day. She has had no fever, leg swelling or recent travel. Her last echocardiogram, 2 years ago, showed a mitral valve area of 1.8 cm² and a mildly enlarged left atrium. She drinks one cup of tea in the morning. Temperature is 36.9°C, pulse is 150/min and regular, respirations are 20/min, blood pressure is 128/78 mm Hg and oxygen saturation is 94% on room air. Neck veins show rapid flutter-like pulsations. There is a soft low-pitched diastolic rumble at the apex. There are scattered wheezes. Carotid massage briefly slows the ventricular rate and reveals regular sawtooth waves. TSH is normal. Her rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"flutter","ratio":2}
 ],
 labs:[['Potassium','3.9 mEq/L'], ['Magnesium','1.9 mg/dL'], ['Troponin I','Normal'], ['Hemoglobin','12.8 g/dL']],
 ask:'Where does the abnormal circuit driving this rhythm most commonly run?',
 c:[
  ['Around the tricuspid annulus in the right atrium', 'Typical atrial flutter is a macro-reentrant loop in the right atrium through the cavotricuspid isthmus, which is the target of ablation.'],
  ['Through an accessory pathway', 'Causes AV reentrant tachycardia, without flutter waves.'],
  ['In the ventricular septum', 'Ventricular tachycardia makes wide QRS complexes.'],
  ['Within the AV node', 'AV nodal reentry causes a narrow-complex tachycardia with hidden P waves, not sawtooth waves.'],
  ['Around the pulmonary veins in the left atrium', 'The usual trigger site for atrial fibrillation.'],
  ["Around a scar in the left ventricle", "Scar-related reentry causes ventricular tachycardia with wide QRS complexes, not a sawtooth atrial rhythm."]
 ],
 a:0,
 x:'Sawtooth flutter waves at about 300/min with 2:1 conduction give a regular ventricular rate near 150/min. Typical flutter is a counterclockwise reentrant circuit in the right atrium that passes through the isthmus between the tricuspid valve and inferior vena cava.',
 k:'Atrial flutter: sawtooth waves near 300/min, often 2:1 conduction (rate about 150). The circuit runs through the right atrial cavotricuspid isthmus.'
},
{
 id:'cv13', s:'Cardiovascular', d:'Pathology',
 q:'A 45-year-old man comes to the clinic because of 1 week of fatigue, lightheadedness when standing and shortness of breath when climbing stairs. He lives in Connecticut and hikes in the woods most weekends. Three weeks ago he had an expanding red patch with a clear center on his thigh, along with fever, muscle aches and headache, which went away without treatment. He has also had pain in his left knee. He takes no medications. Temperature is 37.6°C, pulse is 38/min and regular, and blood pressure is 108/66 mm Hg. Cannon a waves are seen in the jugular venous pulse. The first heart sound varies in loudness. The left knee has a small effusion. There is mild weakness of the left side of the face, including the forehead. His rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"av3"}
 ],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Coxsackievirus B', 'Causes myocarditis after a viral illness, without this rash.'],
  ['Borrelia burgdorferi', 'Lyme disease. Erythema migrans is followed weeks later by early disseminated disease, which can cause AV block, facial nerve palsy and meningitis.'],
  ['Rickettsia rickettsii', 'Rocky Mountain spotted fever: rash starting on the wrists and ankles, not a single expanding ring.'],
  ['Corynebacterium diphtheriae', 'Its toxin can cause myocarditis, with a pharyngeal pseudomembrane.'],
  ['Trypanosoma cruzi', 'Chagas disease causes cardiomyopathy and conduction disease, but in people from Latin America.'],
  ["Streptococcus pyogenes", "Rheumatic fever follows strep throat by weeks and causes carditis with migratory polyarthritis, not a target rash after a hike."]
 ],
 a:1,
 x:'P waves and QRS complexes march at their own rates with no relationship: third-degree (complete) AV block with a slow, wide escape rhythm. After erythema migrans in a tick-endemic area, this points to Lyme carditis, which usually resolves with IV ceftriaxone and sometimes a temporary pacemaker.',
 k:'Lyme carditis can cause any degree of AV block, including complete heart block, weeks after erythema migrans.'
},
{
 id:'rs3', s:'Respiratory', d:'Physiology',
 q:'A 26-year-old woman comes to the clinic because of episodes of wheezing, chest tightness and coughing over 6 months. Symptoms are worse at night, when she wakes about twice a week, and when she runs outdoors on cold mornings. She had eczema as a child, and she sneezes when near cats. She takes no medications. She has never smoked. Her mother has hay fever. Today she has had symptoms since a cold 1 week ago. Temperature is 36.9°C, pulse is 96/min, respirations are 22/min and oxygen saturation is 95% on room air. She speaks in full sentences. There are scattered high-pitched expiratory wheezes in both lungs and a prolonged expiratory phase. There is no clubbing. Her flow-volume loop at this visit is shown beside a normal loop. Repeat testing 15 minutes after inhaled albuterol shows FEV1 increased by 18%.',
 ex:[
  {"t":"line","title":"Flow-volume loops","x":{"label":"Volume exhaled from total lung capacity (L)","min":0,"max":6,"step":1},"y":{"label":"Flow (L/s)","min":-6,"max":10,"step":2},"series":[{"name":"Normal","pts":[[0,0],[0.3,8],[0.7,9],[1.5,7.5],[2.5,5.5],[3.5,3.2],[4.5,1],[4.8,0],[4.5,-3.5],[3.5,-5],[2.4,-5.2],[1.2,-4.6],[0.3,-2.5],[0,0]]},{"name":"Patient","dash":true,"pts":[[0.6,0],[0.8,5],[1.1,5.4],[1.6,3.6],[2.2,2.2],[3,1.1],[3.6,0.4],[3.8,0],[3.6,-3.2],[2.8,-4.6],[2,-4.8],[1.2,-4.2],[0.7,-2],[0.6,0]]}]},
  {"t":"audio","title":"Lung sounds","src":"audio/wheezes.mp3","where":"Stethoscope over the back, one inhale and one exhale per cycle.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 ask:'Which set of changes is most consistent with her loop?',
 c:[
  ['Normal FEV1/FVC, decreased total lung capacity', 'Restriction: the loop is narrow but tall with a normal shape.'],
  ['Increased FEV1/FVC with decreased compliance', 'Seen with pulmonary fibrosis.'],
  ['Decreased FEV1/FVC, increased residual volume', 'Obstruction: low peak flow, a scooped-out expiratory limb and air trapping that shifts the loop toward higher lung volumes.'],
  ['Flattened inspiratory limb only', 'A variable extrathoracic obstruction such as vocal cord paralysis.'],
  ['Flattened inspiratory and expiratory limbs', 'A fixed upper airway obstruction such as tracheal stenosis.'],
  ["Normal FEV1/FVC with a reduced diffusing capacity", "A reduced diffusing capacity with normal spirometry suggests pulmonary vascular disease or early interstitial disease, not airflow obstruction."]
 ],
 a:2,
 x:'The patient loop has a low peak flow and a concave expiratory limb as small airways narrow during forced expiration. It starts and ends at higher lung volumes because air is trapped. Asthma is a reversible obstruction: FEV1 improves by at least 12% after a bronchodilator.',
 k:'Obstructive disease: low FEV1/FVC, a scooped expiratory flow-volume curve, and air trapping (high residual volume).'
},
{
 id:'rs4', s:'Respiratory', d:'Physiology',
 q:'A 61-year-old woman develops sudden shortness of breath and sharp right-sided chest pain that worsens with breathing on day 5 after a right hip replacement. She has been mostly in bed because of pain. She has breast cancer treated with tamoxifen and is obese (BMI 34). She received a reduced dose of prophylactic heparin because of oozing from the wound. Before surgery she walked daily and had no lung disease. She has not traveled recently. Her mother had a stroke at 70. She has had no cough, fever before today or leg pain before surgery. She takes acetaminophen and oxycodone for pain. She lives with her husband, who drove her to the hospital for surgery. She has never smoked. She had one previous pregnancy without complications. She has not had a clot before. Her surgery took 2 hours under spinal anesthesia without problems. She has had no recent heart problems. Temperature is 37.8°C, pulse is 112/min, respirations are 28/min, blood pressure is 118/74 mm Hg and oxygen saturation is 89% on room air. The lungs are clear. The right calf is swollen and tender. Heart sounds are normal. ECG shows sinus tachycardia. Arterial blood is drawn while she breathes room air at sea level.',
 labs:[['Arterial pH','7.48'], ['PaCO2','32 mm Hg'], ['PaO2','62 mm Hg'], ['Hemoglobin','11.2 g/dL'], ['Platelets','212,000/mm³'], ['Troponin I','Mildly elevated'], ['BNP','180 pg/mL'], ['D-dimer','High']],
 ask:'What is her alveolar-arterial (A-a) oxygen gradient? (Assume FiO2 0.21, barometric pressure 760 mm Hg, water vapor 47 mm Hg and respiratory quotient 0.8.)',
 c:[
  ['About 150 mm Hg', 'This is the inspired oxygen pressure, not the gradient.'],
  ['About 20 mm Hg', 'Roughly normal for her age; the calculation gives far more.'],
  ['About 88 mm Hg', 'Results from forgetting to subtract PaCO2/0.8.'],
  ['About 48 mm Hg', 'PAO2 = 0.21 × (760 − 47) − 32/0.8 = 150 − 40 = 110 mm Hg. A-a gradient = 110 − 62 = 48 mm Hg.'],
  ['About 10 mm Hg', 'A normal value for a young adult; her gradient is much wider.'],
  ["About 0 mm Hg", "A zero gradient would mean all alveolar oxygen reaches the blood, which does not happen even in healthy lungs."]
 ],
 a:3,
 x:'A raised A-a gradient means oxygen is not getting from alveoli into blood normally, as with V/Q mismatch, shunt or diffusion problems. In pulmonary embolism, blocked arteries create dead space and divert flow to other regions, causing V/Q mismatch. Hypoxemia drives hyperventilation, producing respiratory alkalosis.',
 k:'A-a gradient = [FiO2 × (Patm − 47) − PaCO2/0.8] − PaO2. It is raised by V/Q mismatch (such as pulmonary embolism), shunt and diffusion defects, and normal in hypoventilation and high altitude.'
},
{
 id:'rs5', s:'Respiratory', d:'Physiology',
 q:'Three members of a family are brought to the emergency department on a cold January morning. They woke with headaches, nausea and confusion; the family dog was found lethargic. They heat their house with an old gas furnace that a technician called "overdue for service". The mother, age 38, has a throbbing headache and is drowsy but follows commands. She has no medical problems. The family moved into the house 4 months ago. The father and the 12-year-old son have similar but milder symptoms. The family ate dinner together at home last night. Nobody has had fever, cough, diarrhea or rash. The family smoke detector works, but there is no carbon monoxide detector. The mother works as a school librarian and is not pregnant. Her husband smokes outside on the porch, never inside. None of the family members take medications regularly, and no one has heart disease. The mother has had two cups of coffee this morning and took no medicines. She has had no chest pain. She has not been near a fire, and nobody in the family smokes indoors. Temperature is 36.9°C, pulse is 112/min, respirations are 22/min and blood pressure is 128/80 mm Hg. Pulse oximetry reads 99% on room air. Her skin and lips are pink. Arterial PaO2 is 98 mm Hg. A blood sample is sent to a research laboratory, where its oxygen-hemoglobin dissociation curve is compared with a normal curve at the same hemoglobin concentration.',
 ex:[
  {"t":"line","title":"Oxygen content of blood vs PO2","x":{"label":"PO2 (mm Hg)","min":0,"max":100,"step":20},"y":{"label":"Oxygen content (mL O2/dL)","min":0,"max":22,"step":4},"series":[{"name":"Normal blood","pts":[[0,0],[10,3],[20,7],[27,10],[35,13],[40,15],[50,17],[60,18.4],[80,19.4],[100,19.8]]},{"name":"Patient","dash":true,"pts":[[0,0],[5,3],[10,6],[15,7.8],[20,8.6],[30,9.4],[40,9.7],[60,9.9],[100,10]]}]}
 ],
 labs:[['Carboxyhemoglobin','28%'], ['Lactate','3.6 mmol/L'], ['Arterial pH','7.31'], ['Troponin I','Normal'], ['Measured oxygen saturation (co-oximetry)','70%'], ['Hemoglobin','13.8 g/dL']],
 ask:'Which best explains the patient curve?',
 c:[
  ['Lower hemoglobin concentration from anemia', 'Anemia lowers maximum content but does not shift the curve left.'],
  ['Increased 2,3-bisphosphoglycerate', 'Shifts the curve right, helping oxygen release.'],
  ['Methemoglobinemia from nitrates', 'Also shifts left and lowers content, but pulse oximetry tends to read about 85% and the blood is chocolate-colored.'],
  ['Cyanide inhibiting cytochrome oxidase', 'Blocks oxygen use in mitochondria; the dissociation curve is normal and venous blood stays highly oxygenated.'],
  ['Carbon monoxide bound to hemoglobin', 'CO occupies binding sites, lowering oxygen content, and keeps the remaining sites holding oxygen more tightly (left shift), so less is released in tissues. PaO2 and the standard pulse oximeter stay normal.'],
  ["Hypothermia", "Cooling shifts the curve to the left but does not lower the oxygen-carrying capacity the way carbon monoxide does."]
 ],
 a:4,
 x:'The patient curve reaches only half the normal oxygen content and is shifted to the left. Carbon monoxide binds hemoglobin about 240 times more avidly than oxygen. A standard pulse oximeter cannot tell carboxyhemoglobin from oxyhemoglobin; co-oximetry is needed. Treat with 100% oxygen, or hyperbaric oxygen if severe.',
 k:'Carbon monoxide lowers oxygen content and shifts the dissociation curve left, while PaO2 and standard pulse oximetry stay normal.'
},
{
 id:'rs6', s:'Respiratory', d:'Pathology',
 q:'A 34-year-old woman comes to the clinic because of 2 months of dry cough, fatigue, mild shortness of breath and aching in her ankles. Three weeks ago tender red bumps appeared on both shins. She also has blurred vision and redness in her right eye. She is a schoolteacher, has never smoked, has not traveled and has no known exposure to tuberculosis. She has had no night sweats, hemoptysis or weight loss. She has no pets or birds at home and no exposure to farm dust, molds or industrial chemicals. Her sister has lupus. She takes no medications and has no allergies. She is of African American descent. She has had no rash on her face or mouth sores. She has had no kidney stones but has been urinating more often at night. She has had no weight change. She has no known heart disease, and she has had no palpitations or fainting. Her blood pressure has always been normal. Temperature is 37.6°C, pulse is 84/min and oxygen saturation is 96% on room air. There are tender, warm, red nodules on both shins. The right eye is red with cells in the anterior chamber. The lungs are clear. Chest x-ray shows bilateral hilar lymphadenopathy with clear lung fields. An interferon-gamma release assay is negative.',
 ex:[
  {"t":"img","title":"Chest x-ray","src":"images/sarcoidosis-hilar-nodes.jpg","alt":"Chest x-ray with enlarged lymph nodes at both hila and clear lung fields.","credit":"Ostrowska M et al. (Basic and clinical andrology, 2022), <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9118738\" target=\"_blank\" rel=\"noopener\">PubMed Central (found with Open-i)</a> (resized)"}
 ],
 labs:[['Calcium','11.3 mg/dL'], ['PTH','8 pg/mL (low)'], ['1,25-dihydroxyvitamin D','High'], ['Angiotensin-converting enzyme','High'], ['Creatinine','1.1 mg/dL'], ['24-hour urine calcium','High'], ['Antinuclear antibodies','Negative'], ['Lung function','Mildly reduced DLCO; normal FEV1/FVC']],
 ask:'A transbronchial biopsy is most likely to show which finding?',
 c:[
  ['Noncaseating granulomas', 'Sarcoidosis. Activated macrophages in granulomas express 1α-hydroxylase, making calcitriol and raising calcium, which suppresses PTH.'],
  ['Caseating granulomas with acid-fast bacilli', 'Tuberculosis. Its granulomas have central caseous necrosis.'],
  ['Ferruginous bodies', 'Asbestosis, with lower-lobe fibrosis and pleural plaques.'],
  ['Eosinophils with Charcot-Leyden crystals', 'Asthma or eosinophilic lung disease.'],
  ['Small round blue cells', 'Small cell carcinoma, a central mass in a smoker.'],
  ["Hyaline membranes lining alveoli", "Hyaline membranes mark diffuse alveolar damage, as in acute respiratory distress syndrome, not a slowly developing disease with hilar nodes."]
 ],
 a:0,
 x:'Bilateral hilar lymphadenopathy, erythema nodosum and hypercalcemia in a young Black woman are classic for sarcoidosis. Other features include uveitis, a raised ACE level and restrictive lung disease. Many cases resolve; steroids are used for organ-threatening disease.',
 k:'Sarcoidosis: noncaseating granulomas, bilateral hilar lymphadenopathy, erythema nodosum, and hypercalcemia from granuloma 1α-hydroxylase making calcitriol.'
},
{
 id:'rs7', s:'Respiratory', d:'Pathology',
 q:'A 63-year-old man is brought to the clinic by his wife because of 1 month of confusion, poor appetite, nausea and headache. He has a chronic cough and has lost 6 kg over 3 months, and recently noticed swelling of his face and neck in the morning. He has smoked 1.5 packs a day for 30 years (45 pack-years). He takes no medications and drinks alcohol rarely. Temperature is 36.8°C, pulse is 80/min and blood pressure is 126/80 mm Hg without changes on standing. He is oriented to person and place only. Mucous membranes are moist, neck veins are flat and there is no edema. The lungs have reduced breath sounds near the right hilum. A chest CT shows a large central mass near the right hilum with enlarged mediastinal lymph nodes.',
 labs:[['Serum sodium','121 mEq/L'], ['Serum osmolality','255 mOsm/kg'], ['Urine osmolality','610 mOsm/kg'], ['Urine sodium','58 mEq/L']],
 ask:'A biopsy of the mass is most likely to show which features?',
 c:[
  ['Keratin pearls and intercellular bridges', 'Squamous cell carcinoma, also central in smokers, but it makes PTH-related peptide (hypercalcemia), not ADH.'],
  ['Small cells with scant cytoplasm and neuroendocrine markers such as chromogranin', 'Small cell carcinoma, which can secrete ADH (SIADH) or ACTH and cause Lambert-Eaton syndrome.'],
  ['Glands with mucin and TTF-1 staining', 'Adenocarcinoma, usually peripheral and the most common lung cancer in nonsmokers.'],
  ['Large pleomorphic cells without differentiation', 'Large cell carcinoma, peripheral, sometimes producing hCG.'],
  ['Uniform cells in nests with salt-and-pepper chromatin', 'Bronchial carcinoid, in younger patients, sometimes causing flushing and diarrhea.'],
  ["Spindle cells with dense pink cytoplasm and smooth muscle markers", "Smooth muscle tumors are rare in the lung and do not cause hormone syndromes."]
 ],
 a:1,
 x:'Low serum sodium and osmolality with inappropriately concentrated urine and high urine sodium in a euvolemic patient is SIADH. In a heavy smoker with a central mass, the source is small cell carcinoma, a neuroendocrine tumor of Kulchitsky cells.',
 k:'Small cell lung cancer: central, smokers, neuroendocrine markers, and paraneoplastic SIADH, ACTH (Cushing) or Lambert-Eaton syndrome.'
},
{
 id:'rs8', s:'Respiratory', d:'Genetics',
 q:'A 3-year-old boy is brought to the clinic because of his fourth pneumonia in 18 months and a cough that produces thick sputum most mornings. His parents say his stools are bulky, greasy and very foul-smelling, and they float. He had a bowel blockage at birth that needed surgery. He eats well but is below the 5th percentile for weight and the 25th for height. His parents notice he tastes salty when they kiss him. He attends preschool three mornings a week, and his vaccinations are up to date. His parents are healthy and are not related. An older sister is healthy. He has had no rashes. His parents say he coughs more after colds, and he has needed antibiotics many times. He was born at term, and his newborn screen result was never reviewed because the family moved twice. He has never had heat stroke. His mother had two miscarriages before he was born. He has not had any surgeries other than the one at birth. His sweat test was done at an accredited center. Temperature is 37.9°C, pulse is 120/min, respirations are 34/min and oxygen saturation is 93% on room air. There is clubbing of the fingers. Coarse crackles are heard over both upper lobes. Nasal polyps are seen. Sputum culture grows Pseudomonas aeruginosa. Sweat chloride is 82 mmol/L on two tests.',
 ex:[
  {"t":"audio","title":"Lung sounds","src":"audio/coarse-crackles.mp3","where":"Stethoscope over the upper back.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 labs:[['Fecal elastase','Very low'], ['Albumin','3.1 g/dL'], ['Vitamin E','Low'], ['Vitamin A','Low'], ['INR','1.4'], ['Sodium','134 mEq/L']],
 ask:'The most common mutation in his disease causes which defect?',
 c:[
  ['Absent dynein arms in cilia', 'Primary ciliary dyskinesia: infections and infertility, sometimes situs inversus, with normal sweat chloride.'],
  ['Lack of α1-antitrypsin secretion', 'Causes emphysema and liver disease in adults.'],
  ['A misfolded protein that is broken down before it reaches the cell surface', 'The ΔF508 deletion in CFTR causes misfolding; the protein is retained in the endoplasmic reticulum and degraded.'],
  ['Deficient surfactant production', 'Neonatal respiratory distress in premature infants.'],
  ['A channel that reaches the surface but cannot open', 'A gating mutation, such as G551D, which responds to ivacaftor. Less common than ΔF508.'],
  ["Reduced channel numbers from abnormal mRNA splicing", "Splicing mutations make less normal protein and cause milder disease; the common mutation causes misfolding."],
  ["A channel with reduced conduction through the pore", "Conduction mutations cause milder disease and are much less common than misfolding."]
 ],
 a:2,
 x:'Cystic fibrosis is autosomal recessive. CFTR is a chloride channel; in sweat glands it reabsorbs chloride, so sweat chloride is high. In airways and the pancreas, less chloride and water secretion makes thick mucus, leading to infections (Pseudomonas, S. aureus) and pancreatic insufficiency with fat malabsorption.',
 k:'Cystic fibrosis: autosomal recessive CFTR defect, most often ΔF508 misfolding and degradation. Sweat chloride above 60 mmol/L.'
},
{
 id:'rs9', s:'Respiratory', d:'Pathology',
 q:'A 42-year-old man comes to the clinic because of shortness of breath that has slowly worsened for 2 years; he now has trouble climbing a flight of stairs. He has never smoked and works as an office manager. He takes no medications. His brother developed cirrhosis in his 30s without drinking alcohol, and his father died of "emphysema" at 50. Temperature is 36.8°C, pulse is 88/min and oxygen saturation is 93% on room air. He has a barrel chest and diminished breath sounds, most marked at the bases. The liver edge is firm and palpable 2 cm below the costal margin. Pulmonary function tests show an FEV1/FVC of 0.52 with a high total lung capacity and low DLCO. Chest CT shows hyperinflation with loss of lung tissue that is worst in the lower lobes. Liver biopsy shows round pink globules in hepatocytes that stain with PAS after diastase.',
 ask:'Which mechanism best explains his lung disease?',
 c:[
  ['Permanent bronchial dilation after infection', 'Bronchiectasis, with large volumes of foul sputum.'],
  ['Mucous gland hyperplasia from irritants', 'Chronic bronchitis, a productive cough in smokers.'],
  ['Collagen deposition in the interstitium', 'Pulmonary fibrosis, a restrictive pattern.'],
  ['Unopposed neutrophil elastase destroying alveolar walls', 'α1-antitrypsin deficiency. Without this protease inhibitor, elastase breaks down elastin throughout the acinus, causing panacinar emphysema in the lower lobes at a young age.'],
  ['Thickened bronchial walls with eosinophils', 'Asthma, which is reversible and episodic.'],
  ["Repeated aspiration of gastric contents", "Aspiration damages the dependent lower lung segments with pneumonia and scarring, not even emphysema in the lower lobes."]
 ],
 a:3,
 x:'Misfolded α1-antitrypsin (PiZZ) builds up in hepatocytes, causing PAS-positive globules and cirrhosis, and too little reaches the lungs to block elastase. Smoking speeds the damage. Smoking-related emphysema, in contrast, is centriacinar and worst in the upper lobes.',
 k:'α1-antitrypsin deficiency: panacinar emphysema of the lower lobes in young adults plus liver disease from retained misfolded protein.'
},
{
 id:'rs10', s:'Respiratory', d:'Physiology',
 q:'A healthy 30-year-old man who lives at sea level flies to a mountain city at 4,000 m (about 13,000 ft) to begin a 3-week research project. He exercises regularly and takes no medications. On the evening he arrives he has a mild headache and trouble sleeping. Arterial blood gas measurements are taken 1 hour after arrival and again after 3 weeks at the same altitude, along with other measurements of acclimatization.',
 ex:[
  {"t":"table","title":"Arterial blood measurements","head":["Measure","1 hour after arrival","After 3 weeks"],"rows":[["PaO2 (mm Hg)","48","55"],["PaCO2 (mm Hg)","32","27"],["Arterial pH","7.50","7.45"],["Bicarbonate (mEq/L)","24","18"]]}
 ],
 ask:'Which other change is expected after 3 weeks compared with the first hour after arrival?',
 c:[
  ['Lower minute ventilation', 'Ventilation keeps rising over the first days (ventilatory acclimatization) as the kidneys correct the alkalosis that was holding it back.'],
  ['Higher arterial pH', 'pH is highest right after arrival, from hyperventilation. Over days the kidneys excrete bicarbonate, so pH falls back toward normal.'],
  ['Lower red cell 2,3-BPG', '2,3-BPG rises, helping oxygen unload.'],
  ['Lower hematocrit', 'Erythropoietin from the kidney raises hematocrit over weeks.'],
  ['Higher pulmonary artery pressure', 'Hypoxic vasoconstriction of pulmonary arteries raises pulmonary pressure, which persists and can cause right ventricular hypertrophy.'],
  ["Lower arterial PO2", "Acclimatization raises ventilation over weeks, so arterial PO2 rises slightly rather than falls."],
  ["Lower capillary density in skeletal muscle", "Acclimatization does not reduce muscle capillaries; if anything, capillary density rises with long stays at altitude."]
 ],
 a:4,
 x:'Low inspired oxygen drives peripheral chemoreceptors and ventilation, causing respiratory alkalosis. Acclimatization brings renal bicarbonate loss (pH falls toward normal), more 2,3-BPG, more erythropoietin and red cells, more capillaries and mitochondria. Hypoxic pulmonary vasoconstriction is sustained, so pulmonary artery pressure stays high.',
 k:'High altitude: hyperventilation and respiratory alkalosis, renal bicarbonate loss, more 2,3-BPG and red cells, and sustained hypoxic pulmonary vasoconstriction.'
},
{
 id:'rs11', s:'Respiratory', d:'Pathology',
 q:'A female infant is born at 29 weeks\' gestation by emergency cesarean delivery because of maternal preeclampsia with severe features. The mother is 34, has type 1 diabetes with poor glucose control during pregnancy, and was not in labor. The mother had received routine prenatal care since 10 weeks\' gestation. She did not smoke or use drugs, and her group B streptococcus status was unknown. Her membranes were intact until delivery, and the amniotic fluid was clear. There was no maternal fever. Delivery was performed within 6 hours of the decision, and no medications were given to the mother before delivery other than magnesium sulfate and antihypertensives. The infant weighs 1,250 g. Apgar scores are 5 and 7. Within an hour she has grunting, nasal flaring, intercostal retractions and a respiratory rate of 72/min, with cyanosis that improves only partly with oxygen. Breath sounds are decreased in both lungs. Chest x-ray shows diffuse fine ground-glass opacities with air bronchograms and low lung volumes. The mother had one previous pregnancy, which ended in a term birth. Her hemoglobin A1c at 28 weeks was 8.9%. The mother had an ultrasound at 20 weeks that showed normal fetal anatomy and normal amniotic fluid. Her group B streptococcus culture was not done.',
 labs:[['Infant glucose at 1 hour','38 mg/dL'], ['Infant arterial pH','7.24'], ['Infant PaCO2','58 mm Hg'], ['Infant PaO2 on 60% oxygen','48 mm Hg'], ['Infant white cells','10,200/mm³'], ['Infant blood culture','Pending']],
 ask:'Which treatment given to the mother 48 hours before delivery would most likely have reduced the risk of this condition?',
 c:[
  ['Betamethasone', 'Antenatal corticosteroids speed type II pneumocyte maturation and surfactant production.'],
  ['Indomethacin', 'A tocolytic that can close the fetal ductus arteriosus.'],
  ['Insulin', 'Maternal diabetes delays surfactant production; insulin given to the mother does not cross the placenta.'],
  ['Thyroxine', 'Not used to promote lung maturation.'],
  ['Magnesium sulfate', 'Given before early preterm birth to protect the fetal brain, not the lungs.'],
  ["Antibiotics for group B streptococcus", "Intrapartum antibiotics prevent newborn group B strep infection, not surfactant deficiency."]
 ],
 a:0,
 x:'Neonatal respiratory distress syndrome comes from too little surfactant (dipalmitoylphosphatidylcholine) from type II pneumocytes. Without it, surface tension collapses alveoli at the end of expiration. Risk is higher with prematurity, maternal diabetes (fetal insulin suppresses surfactant) and cesarean delivery without labor. A lecithin-sphingomyelin ratio below 1.5 in amniotic fluid predicts it.',
 k:'Neonatal respiratory distress syndrome: surfactant deficiency in premature infants. Antenatal steroids speed lung maturity.'
},
{
 id:'rs12', s:'Respiratory', d:'Pathology',
 q:'A 68-year-old man comes to the clinic because of 3 years of slowly worsening shortness of breath and a dry cough. He worked for 30 years as a pipe fitter in a navy shipyard, where he cut and fitted insulation around boilers and pipes. He smoked a pack a day for 20 years and quit 15 years ago. Temperature is 36.8°C, pulse is 86/min and oxygen saturation is 92% on room air. There is clubbing of the fingers. Fine "Velcro" crackles are heard at both lung bases. Pulmonary function tests show a restrictive pattern with a low DLCO. Chest CT shows interstitial fibrosis in the lower lobes and calcified plaques on the diaphragmatic and lateral pleura. A biopsy shows golden-brown, beaded rods in the interstitium that stain with Prussian blue.',
 ex:[
  {"t":"audio","title":"Lung sounds","src":"audio/fine-crackles.mp3","where":"Stethoscope over the lower back, at the lung bases.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 ask:'Which tumor is he at greatest risk of developing?',
 c:[
  ['Hepatic angiosarcoma', 'Linked to vinyl chloride and arsenic.'],
  ['Bronchogenic carcinoma', 'Lung cancer is the most common cancer in asbestos-exposed people, and smoking multiplies the risk.'],
  ['Bladder urothelial carcinoma', 'Linked to aromatic amines and smoking.'],
  ['Nasopharyngeal carcinoma', 'Linked to Epstein-Barr virus.'],
  ['Malignant mesothelioma', 'Strongly linked to asbestos, but rarer than lung carcinoma even in exposed workers.'],
  ["Small cell carcinoma of the larynx", "Asbestos is not a recognized cause of laryngeal small cell carcinoma, and lung cancer is much more common."]
 ],
 a:1,
 x:'Asbestosis causes lower-lobe fibrosis and calcified pleural plaques; biopsy may show ferruginous (asbestos) bodies, golden-brown rods with a beaded look. Mesothelioma is the tumor most specific to asbestos, but bronchogenic carcinoma is more common.',
 k:'Asbestos exposure: lower-lobe fibrosis and pleural plaques. Lung carcinoma is the most common resulting cancer; mesothelioma is the most specific.'
},
{
 id:'rs13', s:'Respiratory', d:'Physiology',
 q:'A 24-year-old man is brought to the emergency department 20 minutes after being stabbed in the right side of his chest. He is very short of breath and anxious. He takes no medications. He was stabbed during an argument outside a bar. He has no medical problems, and his friend says he had been drinking. He has no known allergies. He has no other wounds on his back, abdomen or limbs. Temperature is 36.4°C, pulse is 136/min, respirations are 34/min, blood pressure is 78/50 mm Hg and oxygen saturation is 84% on a non-rebreather mask. There is a 2-cm wound in the right fifth intercostal space at the midaxillary line. Breath sounds are absent on the right, and the right chest is hyperresonant and moves poorly with breathing. The trachea is shifted to the left and the neck veins are distended. Heart sounds are normal and not muffled. The abdomen is soft. A bedside ultrasound shows no fluid around the heart.',
 ex:[
  {"t":"img","title":"Chest x-ray","src":"images/tension-pneumothorax-right.jpg","alt":"Chest x-ray with a large right pneumothorax, no lung markings on the right, and the trachea and heart pushed to the left.","credit":"Tirimanna R et al. (Journal of medical case reports, 2022), <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8861998\" target=\"_blank\" rel=\"noopener\">PubMed Central (found with Open-i)</a> (resized)"}
 ],
 ask:'Which mechanism best explains his low blood pressure?',
 c:[
  ['Septic vasodilation', 'Too soon after injury and does not explain the chest findings.'],
  ['Loss of blood volume from a lacerated lung', 'Hemorrhage would flatten the neck veins.'],
  ['Rising intrathoracic pressure compressing the great veins and lowering venous return', 'Tension pneumothorax: a one-way valve lets air into the pleural space on each breath. Pressure builds, shifts the mediastinum and kinks and compresses the venae cavae, so preload and cardiac output fall.'],
  ['Pericardial blood compressing the ventricles', 'Cardiac tamponade also causes hypotension and distended neck veins, but breath sounds would be present and the trachea midline.'],
  ['Vagal reflex from pain', 'Would cause bradycardia, not tachycardia.'],
  ["Air in the pulmonary veins causing systemic air embolism", "Air embolism after chest trauma is rare and causes sudden stroke or heart attack signs, not a shifted trachea with absent breath sounds."]
 ],
 a:2,
 x:'Absent breath sounds, hyperresonance and tracheal deviation away from the injured side, with shock and distended neck veins, are tension pneumothorax. Treat right away with needle decompression and then a chest tube, without waiting for imaging.',
 k:'Tension pneumothorax: tracheal shift away, hyperresonance, absent breath sounds and obstructive shock from reduced venous return. Decompress immediately.'
},
{
 id:'rs14', s:'Respiratory', d:'Microbiology',
 q:'A 58-year-old man is brought to the emergency department because of 3 days of high fever, dry cough and shortness of breath, along with watery diarrhea and increasing confusion. He returned 5 days ago from a convention at a large hotel with a pool and hot tub. He smokes a pack a day, drinks 4 beers a night and has type 2 diabetes. He works as a sales manager. His colleagues at the convention have not been ill. He has had no recent contact with sick children, birds or farm animals. He received an influenza vaccine this year. He has had mild muscle aches and a headache. He has had no chest pain, rash or neck stiffness. His urine has been darker. He takes metformin and no other medications. He has never had pneumonia. He has not had a seizure. He has no pets at home. His wife has not been ill. Temperature is 40.1°C, pulse is 92/min, respirations are 26/min, blood pressure is 118/70 mm Hg and oxygen saturation is 89% on room air. He is oriented to person only. Crackles are heard over the right lower lobe. The abdomen is soft. Chest x-ray shows consolidation of the right lower lobe. Sputum Gram stain shows many neutrophils but few organisms.',
 labs:[['Sodium','128 mEq/L'], ['AST / ALT','96 / 84 U/L'], ['Creatinine','1.6 mg/dL'], ['Phosphorus','1.9 mg/dL'], ['White cells','15,800/mm³'], ['CRP','28 mg/dL'], ['Creatine kinase','1,100 U/L'], ['Urinalysis','Protein and red cells'], ['Influenza PCR','Negative']],
 ask:'Which test is best to confirm the most likely cause?',
 c:[
  ['Acid-fast stain of sputum', 'For tuberculosis.'],
  ['Cold agglutinin titer', 'Suggests Mycoplasma, usually milder walking pneumonia in young people.'],
  ['India ink stain of sputum', 'Detects Cryptococcus.'],
  ['Urine antigen test', 'Legionella pneumophila: an intracellular gram-negative rod spread by aerosolized water. The urine antigen detects serogroup 1, the most common.'],
  ['Growth on blood agar', 'Legionella needs buffered charcoal yeast extract agar with cysteine and iron.'],
  ["Sputum Gram stain showing gram-positive diplococci", "Gram-positive diplococci point to pneumococcus; the likely organism here stains poorly on Gram stain and is best confirmed by urine antigen."],
  ["Rising antibody titers in paired serum samples", "Paired serology can confirm the infection, but only weeks later, so it does not guide treatment now."]
 ],
 a:3,
 x:'Pneumonia with high fever, diarrhea, confusion and hyponatremia after exposure to water systems suggests Legionnaires disease. It stains poorly on Gram stain (silver stain shows it). Treat with a macrolide such as azithromycin or a fluoroquinolone.',
 k:'Legionella: pneumonia with diarrhea, confusion and hyponatremia after contaminated water aerosols. Urine antigen; grows on charcoal yeast extract agar.'
},
{
 id:'rs15', s:'Respiratory', d:'Physiology',
 q:'In a physiology study, a healthy 25-year-old volunteer breathes normally while seated upright. Researchers use inhaled and injected radioactive tracers to measure regional ventilation and blood flow, along with alveolar gas, in slices of lung from the base to the apex. The volunteer then lies flat and the measurements are repeated; in this position the differences between the top and bottom of the lung become much smaller.',
 ask:'In the upright position, which is true at the apex of the lung compared with the base?',
 c:[
  ['Higher alveolar PCO2', 'PCO2 is lower at the apex.'],
  ['Higher ventilation per unit volume', 'Basal alveoli are smaller and on a steeper part of the compliance curve, so they are ventilated more.'],
  ['Higher blood flow per unit volume', 'Gravity sends more blood to the base.'],
  ['Lower alveolar PO2', 'A high V/Q makes alveolar PO2 higher at the apex.'],
  ['Higher ventilation-perfusion ratio', 'Both fall toward the apex, but blood flow falls more, so V/Q is highest at the apex (about 3) and lowest at the base (about 0.6).'],
  ["Higher arterial-to-alveolar oxygen difference", "The apex has a high ventilation-perfusion ratio, so its blood leaves well oxygenated; the alveolar-arterial gap does not come from the apex."]
 ],
 a:4,
 x:'Because the apex is ventilated well relative to its blood flow, alveolar gas there has a higher PO2 and lower PCO2. That oxygen-rich environment is one reason reactivated tuberculosis favors the apices.',
 k:'In the upright lung, ventilation and perfusion both rise toward the base, but perfusion rises more, so V/Q is highest at the apex.'
},
{
 id:'rs16', s:'Respiratory', d:'Pathology',
 q:'A 52-year-old woman comes to the clinic because of a cough for 2 months and a 3-kg weight loss. She has never smoked and does not live with smokers. She is a schoolteacher and has no occupational exposures. Her home has tested normal for radon. She takes no medications. Temperature is 36.8°C, pulse is 80/min and oxygen saturation is 97% on room air. Examination is normal. Chest CT shows a 3-cm spiculated mass in the periphery of the left upper lobe and no enlarged lymph nodes. PET-CT later shows spread to the right lung and bones. Biopsy shows malignant glands that make mucin and stain for TTF-1 and napsin A. Molecular testing finds a deletion in exon 19 of a receptor tyrosine kinase gene; ALK, ROS1 and BRAF testing is negative.',
 ask:'Which targeted drug is most appropriate?',
 c:[
  ['Osimertinib', 'An EGFR tyrosine kinase inhibitor. EGFR mutations are common in lung adenocarcinoma, especially in nonsmokers and women.'],
  ['Vemurafenib', 'Targets BRAF V600E, as in melanoma.'],
  ['Trastuzumab', 'Targets HER2, used mainly in breast and gastric cancer.'],
  ['Imatinib', 'Targets BCR-ABL and c-KIT.'],
  ['Rituximab', 'An anti-CD20 antibody for B-cell lymphomas.'],
  ["Crizotinib", "Crizotinib targets ALK or ROS1 rearrangements, not the EGFR mutation found in this tumor."],
  ["Bevacizumab", "Bevacizumab blocks VEGF and is not chosen by tumor mutation; it is also avoided in squamous tumors because of bleeding."]
 ],
 a:0,
 x:'Adenocarcinoma is the most common lung cancer overall and in people who never smoked; it is usually peripheral. Testing for driver mutations (EGFR, ALK, ROS1, KRAS, BRAF) guides therapy. ALK rearrangements respond to drugs such as alectinib.',
 k:'Lung adenocarcinoma: peripheral, most common in nonsmokers, TTF-1 and mucin positive. EGFR mutations respond to EGFR tyrosine kinase inhibitors.'
},
{
 id:'rs17', s:'Respiratory', d:'Pathology',
 q:'A 48-year-old man is admitted to the intensive care unit with severe acute pancreatitis after a weekend of heavy drinking. He has severe epigastric pain radiating to the back, and his lipase is 12 times normal. He receives large volumes of IV fluids. On day 2 he becomes severely short of breath. He has no history of heart disease. He has no history of lung disease and has never smoked. Before this illness he walked his dog daily without difficulty. His fluid balance over 24 hours is positive by 6 L. He has had no aspiration events witnessed by the nursing staff. He has been drinking 10 to 12 beers a day for 5 years but has never had withdrawal seizures. His wife says he vomited several times before arrival, but nobody saw him choke. He takes no medications. He has had no chest pain, and his ECG shows only sinus tachycardia. Temperature is 38.4°C, pulse is 122/min, respirations are 34/min and blood pressure is 102/64 mm Hg. Oxygen saturation is 86% on a non-rebreather mask. Diffuse crackles are heard in both lungs. Jugular venous pressure is not raised. He is intubated; PaO2 is 58 mm Hg on 60% oxygen. Chest x-ray shows bilateral patchy opacities. Echocardiography shows normal left ventricular size and function and no valve disease. BNP is normal.',
 labs:[['White cells','16,400/mm³'], ['Hemoglobin','15.8 g/dL'], ['Calcium','7.6 mg/dL'], ['Triglycerides','220 mg/dL'], ['Creatinine','1.5 mg/dL'], ['Lactate','3.4 mmol/L']],
 ask:'Which finding would most likely be seen in his lungs at this stage?',
 c:[
  ['Thickened arterioles with plexiform lesions', 'Pulmonary arterial hypertension.'],
  ['Hyaline membranes lining the alveoli', 'Acute respiratory distress syndrome. Endothelial and epithelial injury lets protein-rich fluid leak in, and fibrin and necrotic cells form hyaline membranes.'],
  ['Neutrophils filling one lobe', 'Lobar pneumonia.'],
  ['Collapsed alveoli from a plugged bronchus', 'Atelectasis from mucus.'],
  ['Hemosiderin-laden macrophages', 'Seen in chronic left heart failure.'],
  ["Intra-alveolar fibroblast plugs with collagen", "Organizing fibrosis comes in the later proliferative phase, after 1 to 3 weeks, not in the first days."]
 ],
 a:1,
 x:'ARDS is acute hypoxemic respiratory failure with bilateral opacities not explained by heart failure. Triggers include sepsis, pneumonia, aspiration, pancreatitis and trauma. Neutrophils release proteases and free radicals that damage the alveolar-capillary membrane (diffuse alveolar damage). Low tidal volume ventilation improves survival.',
 k:'ARDS: diffuse alveolar damage with hyaline membranes and protein-rich edema after injuries such as sepsis or pancreatitis, with normal heart function.'
},
{
 id:'ms3', s:'Musculoskeletal', d:'Pathology',
 q:'A 56-year-old man comes to the emergency department at 4 AM because he woke with severe pain in his right big toe; even the bed sheet touching it is unbearable. He had a similar but milder episode in the same toe 2 years ago that went away in a week. He drinks 6 beers a day and ate a large steak dinner last night. He has hypertension, and his doctor started a new blood pressure pill 2 weeks ago in addition to amlodipine. He also has obesity (BMI 33) and takes no other drugs. He works as a sales manager and eats out often. His father had gout and kidney stones. He has never had a kidney stone himself. He has had no recent injury to the foot, insect bite or skin infection. He has been drinking more beer since a new job started 3 months ago. Temperature is 37.9°C, pulse is 98/min and blood pressure is 146/90 mm Hg. The first metatarsophalangeal joint of the right foot is red, hot, swollen and exquisitely tender. There are no skin breaks or other affected joints. Serum uric acid is 9.4 mg/dL and creatinine is 1.0 mg/dL. The joint is aspirated.',
 ex:[
  {"t":"table","title":"Synovial fluid analysis","head":["Test","Result"],"rows":[["Appearance","Cloudy, yellow"],["White cells","28,000/mm³, 85% neutrophils"],["Gram stain","No organisms"],["Polarized light microscopy","Needle-shaped crystals, yellow when parallel to the compensator axis"]]},
  {"t":"img","title":"Joint fluid under compensated polarized light","src":"images/urate-crystal-polarized.jpg","alt":"A needle-shaped crystal in joint fluid under polarized light, among white blood cells.","credit":"Ed Uthman from Houston, TX, USA, <a href=\"https://creativecommons.org/licenses/by/2.0\" target=\"_blank\" rel=\"noopener\">CC BY 2.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Gout_-_monosodium_urate_crystals_in_joint_fluid_%281%29.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 labs:[['White cells','11,200/mm³'], ['ESR','48 mm/h'], ['Glucose','118 mg/dL'], ['Triglycerides','260 mg/dL'], ['Joint fluid','24,000 white cells/mm³, Gram stain negative']],
 ask:'Which new drug most likely triggered this attack?',
 c:[
  ['Losartan', 'Losartan slightly increases uric acid excretion.'],
  ['Spironolactone', 'Not a usual cause of hyperuricemia.'],
  ['Hydrochlorothiazide', 'Thiazides reduce uric acid excretion by competing for the same proximal tubule transporters, raising serum urate.'],
  ['Doxazosin', 'An α1 blocker that does not change urate.'],
  ['Amlodipine', 'Not linked to gout.'],
  ["Furosemide", "Loop diuretics can also raise uric acid, but the drug newly added for blood pressure here is the thiazide."]
 ],
 a:2,
 x:'Needle-shaped crystals that are negatively birefringent (yellow when parallel to the compensator) are monosodium urate: gout. Alcohol (especially beer, which also has purines) and thiazide or loop diuretics raise urate. Treat the attack with an NSAID, colchicine or a steroid; lower urate long-term with allopurinol or febuxostat.',
 k:'Gout: negatively birefringent needle-shaped urate crystals. Thiazide and loop diuretics, alcohol and cell turnover raise urate.'
},
{
 id:'ms4', s:'Musculoskeletal', d:'Pathology',
 q:'A 74-year-old woman comes to the emergency department because her right knee became hot, swollen and painful over 2 days, and she can barely walk. She has had no injury or fever. She has primary hyperparathyroidism and is waiting for surgery, as well as osteoarthritis of both knees and hypothyroidism treated with levothyroxine. Temperature is 37.8°C, pulse is 90/min and blood pressure is 136/82 mm Hg. The right knee is warm, red and has a large effusion; movement is painful. The other joints are normal. Serum calcium is 11.2 mg/dL, and the white cell count is 11,800/mm³. An x-ray of the knee shows joint space narrowing and a thin line of calcium within the cartilage. Synovial fluid has 22,000 white cells/mm³, mostly neutrophils, with a negative Gram stain. Polarized microscopy shows rhomboid crystals that are blue when parallel to the compensator axis.',
 ask:'Which crystal is most likely present?',
 c:[
  ['Basic calcium phosphate', 'Causes calcific tendinitis; not birefringent on routine microscopy.'],
  ['Cholesterol', 'Flat plates with notched corners in chronic effusions.'],
  ['Monosodium urate', 'Needle-shaped and negatively birefringent.'],
  ['Calcium pyrophosphate dihydrate', 'Rhomboid, weakly positively birefringent crystals (blue when parallel). The cartilage calcification is chondrocalcinosis.'],
  ['Calcium oxalate', 'Seen in kidney stones and ethylene glycol poisoning.'],
  ["Hydroxyapatite with negative birefringence", "Basic calcium phosphate crystals are not birefringent and are seen only as clumps; they do not cause chondrocalcinosis on x-ray."]
 ],
 a:3,
 x:'Pseudogout (calcium pyrophosphate deposition disease) usually affects the knee or wrist of older adults. It is associated with hyperparathyroidism, hemochromatosis, hypothyroidism and hypomagnesemia.',
 k:'Pseudogout: rhomboid, positively birefringent calcium pyrophosphate crystals and chondrocalcinosis, often in the knee. Linked to hyperparathyroidism and hemochromatosis.'
},
{
 id:'ms5', s:'Musculoskeletal', d:'Immunology',
 q:'A 45-year-old woman comes to the clinic because of painful swelling of the small joints of both hands and both wrists for 4 months. Each morning her hands are stiff for about 2 hours before loosening up, and she has trouble opening jars. She is tired and has lost 2 kg. She has smoked a pack a day for 20 years. She takes ibuprofen as needed. Her mother had "arthritis that deformed her hands". Temperature is 37.3°C and other vital signs are normal. The second and third metacarpophalangeal joints and the proximal interphalangeal joints of both hands, and both wrists, are swollen, warm and tender. Squeezing across the knuckles is painful. The distal interphalangeal joints are spared. There is a firm, non-tender nodule over the right olecranon. Hand x-rays show soft tissue swelling and early erosions at the edges of the MCP joints.',
 labs:[['ESR','52 mm/h'], ['C-reactive protein','3.8 mg/dL'], ['Rheumatoid factor','Positive'], ['Anti-cyclic citrullinated peptide','Strongly positive'], ['Hemoglobin','11.2 g/dL']],
 ask:'Which structure drives the joint destruction in her disease?',
 c:[
  ['Enthesitis at tendon insertions', 'Seronegative spondyloarthritis.'],
  ['Neutrophils digesting cartilage after bacterial infection', 'Septic arthritis, usually one joint.'],
  ['Osteophytes at the joint margin', 'Osteoarthritis, affecting distal and proximal interphalangeal joints (Heberden and Bouchard nodes).'],
  ['Urate tophi', 'Chronic gout.'],
  ['Pannus of inflamed, proliferating synovium', 'Rheumatoid arthritis. Synovial fibroblasts, macrophages and lymphocytes form pannus, which releases TNF-α, IL-1, IL-6 and enzymes that erode cartilage and bone.'],
  ["Immune complexes depositing in the articular cartilage", "Immune complexes cause inflammation in lupus, which rarely destroys joints; erosions in this disease come from invading synovium."]
 ],
 a:4,
 x:'Symmetric small-joint arthritis of the hands with long morning stiffness and anti-CCP antibodies (highly specific) is rheumatoid arthritis, associated with HLA-DR4. Methotrexate is first-line; TNF inhibitors are added when needed (screen for latent TB first).',
 k:'Rheumatoid arthritis: symmetric MCP, PIP and wrist synovitis sparing the DIP joints; anti-CCP is specific; pannus erodes cartilage and bone.'
},
{
 id:'ms6', s:'Musculoskeletal', d:'Immunology',
 q:'A 24-year-old man comes to the clinic because of 1 year of low back pain and stiffness in his lower back and buttocks. The stiffness is worst when he wakes and after sitting for long periods, lasts more than an hour each morning, and improves with exercise and a hot shower; rest makes it worse. Ibuprofen helps a lot. Six months ago he had a painful red left eye with sensitivity to light and blurred vision that an ophthalmologist treated with steroid drops. He has no diarrhea, rash or urinary symptoms. He takes no other medications. He works as a warehouse supervisor and plays recreational basketball. He has had no recent infections and is in a monogamous relationship. He has no history of psoriasis. His father has had back problems for years. He has had no fever or weight loss. He has had no back injury. His pain does not spread down his legs, and he has no numbness or weakness. He has no family history of inflammatory bowel disease. Vital signs are normal. There is tenderness over both sacroiliac joints and the left Achilles tendon insertion. His clinic chart is shown.',
 ex:[
  {"t":"record","title":"Clinic chart","sections":[{"h":"Examination","rows":[["Modified Schober test","2 cm increase (normal at least 5 cm)"],["Chest expansion","2 cm (normal at least 5 cm)"],["Sacroiliac joints","Tender on both sides"]]},{"h":"Results","rows":[["Pelvic x-ray","Erosions and sclerosis of both sacroiliac joints"],["ESR","38 mm/h"],["Rheumatoid factor","Negative"]]}]}
 ],
 labs:[['CRP','2.4 mg/dL (high)'], ['Hemoglobin','13.6 g/dL']],
 ask:'Which gene is most strongly associated with his disease?',
 c:[
  ['HLA-B27', 'Ankylosing spondylitis and the other seronegative spondyloarthritides (reactive, psoriatic and inflammatory bowel disease arthritis).'],
  ['HLA-DR3', 'Type 1 diabetes, SLE, Graves disease.'],
  ['HLA-DR4', 'Rheumatoid arthritis.'],
  ['HLA-B51', 'Behçet disease.'],
  ['HLA-DQ2', 'Celiac disease.'],
  ["HLA-A3", "HLA-A3 is linked to hemochromatosis arthropathy of the second and third knuckles, not inflammatory back pain."]
 ],
 a:0,
 x:'Inflammatory back pain in a young man (better with activity, worse with rest), limited spinal motion, bilateral sacroiliitis and anterior uveitis are ankylosing spondylitis. Late changes include a fused "bamboo spine". NSAIDs are first-line, then TNF or IL-17 inhibitors.',
 k:'Ankylosing spondylitis: HLA-B27, inflammatory back pain, bilateral sacroiliitis, reduced spinal mobility and anterior uveitis.'
},
{
 id:'ms7', s:'Musculoskeletal', d:'Genetics',
 q:'A 5-year-old boy is brought to the clinic because his kindergarten teacher noticed that he falls more than other children and can\'t keep up on the playground. He walked at 18 months and has always run awkwardly. He walks on his toes. His parents say he pushes on his thighs with his hands to stand up from the floor. He has mild learning difficulties. His mother\'s brother used a wheelchair by age 12 and died at 19 of heart and breathing problems. He was born at term after an uncomplicated pregnancy and had no problems as a newborn. His vaccinations are up to date. His hearing and vision screens were normal. He has no seizures. His 2-year-old sister is developing normally. Vital signs are normal. He has weakness of the hips and shoulders, a waddling gait and an exaggerated lower back curve. His calves are large and firm. Reflexes are reduced at the knees. Sensation is normal.',
 labs:[['Creatine kinase','15,000 U/L'], ['AST / ALT','210 / 180 U/L']],
 ex:[{"t":"pedigree","title":"Family pedigree","people":[{"id":"g1","g":1,"x":2,"sex":"m"},{"id":"g2","g":1,"x":3,"sex":"f"},{"id":"fa","g":2,"x":1,"sex":"m"},{"id":"mo","g":2,"x":2,"sex":"f"},{"id":"un","g":2,"x":3,"sex":"m","a":1,"d":1,"note":"died at 19"},{"id":"pt","g":3,"x":1,"sex":"m","a":1,"p":1},{"id":"si","g":3,"x":2,"sex":"f"}],"couples":[{"m":"g1","f":"g2","kids":["mo","un"]},{"m":"fa","f":"mo","kids":["pt","si"]}]}],
 ask:'Which mutation is most likely?',
 c:[
  ['A CTG repeat expansion in DMPK', 'Myotonic dystrophy: grip that cannot release, cataracts, frontal balding.'],
  ['A frameshift deletion in the dystrophin gene', 'Duchenne muscular dystrophy. Frameshift deletions produce no functional dystrophin, which links the cytoskeleton to the extracellular matrix, so fibers tear and are replaced by fat and fibrous tissue (pseudohypertrophy).'],
  ['A GAA repeat in frataxin', 'Friedreich ataxia.'],
  ['Deletion of SMN1', 'Spinal muscular atrophy: a floppy infant with tongue fasciculations and normal CK.'],
  ['An in-frame deletion in the dystrophin gene', 'Becker dystrophy: a shorter but partly working protein, milder and later onset.'],
  ["A point mutation in the dystrophin gene that adds a stop codon", "A nonsense mutation also causes Duchenne, but most cases come from large deletions that shift the reading frame."],
  ["A trinucleotide repeat in the androgen receptor gene", "Kennedy disease causes adult-onset weakness with gynecomastia, not childhood weakness with large calves."]
 ],
 a:1,
 x:'Using the hands to climb up the legs (Gowers sign) shows proximal weakness. Duchenne is X-linked recessive, so it affects boys and passes through carrier mothers. Dilated cardiomyopathy and respiratory failure are common causes of death.',
 k:'Duchenne muscular dystrophy: X-linked frameshift deletion in dystrophin, Gowers sign, calf pseudohypertrophy and very high CK.'
},
{
 id:'ms8', s:'Musculoskeletal', d:'Immunology',
 q:'A 31-year-old woman comes to the clinic because of drooping eyelids and double vision for 2 months. Both get worse toward the evening and after reading, and improve after rest. Lately her jaw tires when chewing steak, and her voice becomes nasal after talking for a long time. She has had no numbness. She has hypothyroidism treated with levothyroxine. She works as a graphic designer and spends long hours at a computer screen. She has had no fever, weight loss or recent infection. She does not drink alcohol or use drugs. She has noticed her arms tire when she blow-dries her hair. Her symptoms do not change with heat or cold. She has had no breathing trouble or trouble swallowing. Her symptoms have not been affected by any new medicines. Her sister has rheumatoid arthritis. She has had no recent vaccinations or new medicines, including antibiotics or magnesium supplements. She has never had surgery. She has two children and is not pregnant. Vital signs are normal. She has bilateral ptosis that worsens after she looks upward for 60 seconds, and an ice pack placed over her eyelids for 2 minutes improves it. Eye movements are weak in several directions without a pattern of a single nerve. Neck flexion is weak. Reflexes and sensation are normal. Chest CT shows an enlarged anterior mediastinal mass. Repetitive nerve stimulation is performed.',
 ex:[
  {"t":"bar","title":"Compound muscle action potential amplitude with repeated nerve stimulation at 3 per second","cats":["1st","2nd","3rd","4th","5th"],"series":[{"name":"Patient","vals":[100,82,70,64,62]}],"y":{"label":"Amplitude (% of first response)","min":0,"max":120,"step":20},"x":{"label":"Stimulus"}}
 ],
 labs:[['Acetylcholine receptor antibodies','Positive'], ['TSH','2.0 μU/mL'], ['Creatine kinase','Normal'], ['Forced vital capacity','90% of predicted']],
 ask:'What is the target of the antibodies causing her disease?',
 c:[
  ['Presynaptic voltage-gated calcium channels', 'Lambert-Eaton syndrome: strength improves with repeated use and the response increases with fast stimulation.'],
  ['Acetylcholinesterase', 'Blocking the enzyme would increase, not decrease, acetylcholine signaling.'],
  ['Postsynaptic nicotinic acetylcholine receptors', 'Myasthenia gravis. Fewer working receptors mean that, as acetylcholine release falls with repeated stimuli, more endplates fail to reach threshold, so the response decreases.'],
  ['Myelin of peripheral nerves', 'Guillain-Barré syndrome: ascending weakness and lost reflexes.'],
  ['Synaptobrevin', 'The target of botulinum toxin, not antibodies.'],
  ["Muscle-specific kinase (MuSK)", "Anti-MuSK antibodies cause a minority of cases, often with prominent face and throat weakness; most patients have antibodies against the acetylcholine receptor."]
 ],
 a:2,
 x:'Fatigable weakness of eye, bulbar and limb muscles with a decrementing response to repeated stimulation is myasthenia gravis. Many patients have a thymoma or thymic hyperplasia. Treat with pyridostigmine, immunosuppression and sometimes thymectomy.',
 k:'Myasthenia gravis: antibodies to postsynaptic nicotinic ACh receptors, fatigable ptosis and diplopia, and a decremental response on repetitive stimulation.'
},
{
 id:'ms9', s:'Musculoskeletal', d:'Pathology',
 q:'A 15-year-old boy is brought to the clinic because of 2 months of deep, aching pain above his left knee that now wakes him at night and does not improve with ibuprofen. He noticed swelling in the same area 2 weeks ago. He plays soccer but recalls no injury. He had surgery for a malignant eye tumor in infancy, and his father had the same eye tumor. Temperature is 37.0°C. There is a firm, tender, fixed mass over the lower thigh just above the knee, with warm skin and dilated veins over it. Knee motion is slightly limited. Alkaline phosphatase is 420 U/L and LDH is raised. An x-ray of the distal femur shows a destructive lesion in the metaphysis with a sunburst pattern of new bone and lifting of the periosteum.',
 ex:[
  {"t":"img","title":"X-ray of the distal femur","src":"images/osteosarcoma-distal-femur.jpg","alt":"Front view x-ray of the knee with a destructive bone-forming lesion in the metaphysis of the distal femur, outlined by a box.","credit":"Scott Dulebohn, MD, S Bhimji MD, <a href=\"https://creativecommons.org/licenses/by/4.0\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Osteosarcoma1.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 ask:'Which condition increases the risk of this tumor?',
 c:[
  ['Long-term steroid use', 'Causes avascular necrosis and osteoporosis.'],
  ['Neurofibromatosis type 2', 'Associated with schwannomas and meningiomas.'],
  ['Multiple hereditary exostoses', 'Raises the risk of chondrosarcoma.'],
  ['Hereditary retinoblastoma', 'Germline RB1 mutation raises the risk of osteosarcoma. Paget disease of bone and prior radiation are other risk factors.'],
  ['EWS-FLI1 translocation', 'The t(11;22) of Ewing sarcoma, which arises in the diaphysis with onion-skin layering.'],
  ["Li-Fraumeni syndrome from TP53 mutation", "Li-Fraumeni also raises osteosarcoma risk, but it brings sarcomas, breast cancer and brain tumors in young relatives, not the eye tumor in this history."]
 ],
 a:3,
 x:'Osteosarcoma is the most common primary bone cancer in teenagers. It occurs in the metaphysis of long bones near the knee, and lifts the periosteum (Codman triangle) with a sunburst pattern of new bone. Tumor cells make osteoid.',
 k:'Osteosarcoma: teenagers, metaphysis near the knee, Codman triangle and sunburst pattern. Risks include hereditary retinoblastoma, Li-Fraumeni, Paget disease and radiation.'
},
{
 id:'ms10', s:'Musculoskeletal', d:'Pathology',
 q:'A 70-year-old man comes to the clinic because of 1 year of aching pain in his pelvis and right thigh, worse at night. He says his hats no longer fit and his wife has noticed he is turning up the television. He has had no weight loss, fever or night sweats. He takes no medications. He is a retired carpenter who lives with his wife. He has had no fever, cough or urinary symptoms. He has no history of cancer. His father had similar bone problems in old age. He does not smoke and drinks a glass of wine with dinner. He has no kidney stones and no history of fractures. He has not noticed weakness or numbness in his legs. He finds that ibuprofen eases the pain at night. He has had no headaches or numbness in his face. He has had no bone fractures. He lives in a two-story house and still climbs stairs. His hat size has increased by two sizes over 5 years. Vital signs are normal. His forehead is prominent. His right thigh bone feels bowed and the overlying skin is warm. Hearing is reduced on both sides, with a conductive and sensorineural pattern. An x-ray of the pelvis shows thickened, coarse trabeculae and cortical thickening of the right femur and pelvis; a skull x-ray shows patchy, cotton-wool areas of increased density.',
 ex:[
  {"t":"img","title":"X-ray of the pelvis","src":"images/paget-disease-pelvis.jpg","alt":"Pelvis x-ray with thickened, coarse trabeculae and cortical thickening of the right hip bone.","credit":"Jmarchn, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Paget%27s_disease_of_Right_Hip_Bone.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 labs:[['Calcium','9.6 mg/dL'], ['Phosphorus','3.7 mg/dL'], ['Alkaline phosphatase','610 U/L'], ['PTH','42 pg/mL'], ['Urine N-telopeptide','High'], ['25-hydroxyvitamin D','32 ng/mL'], ['Serum protein electrophoresis','Normal'], ['PSA','1.2 ng/mL']],
 ask:'Bone biopsy would most likely show which feature?',
 c:[
  ['Brown tumors with osteoclasts and hemorrhage', 'Hyperparathyroidism, with high calcium and PTH.'],
  ['Wide unmineralized osteoid seams', 'Osteomalacia, with low calcium or phosphate.'],
  ['Sheets of plasma cells', 'Multiple myeloma, with hypercalcemia and normal alkaline phosphatase.'],
  ['Thin trabeculae with otherwise normal mineralization', 'Osteoporosis, with normal labs.'],
  ['Mosaic pattern of lamellar bone with irregular cement lines', 'Paget disease of bone: cycles of overactive osteoclasts then disorganized osteoblast activity create thick but weak bone.'],
  ["Reactive woven bone around a central nidus", "A nidus of woven bone is osteoid osteoma, a small painful lesion in young people, not widespread bone thickening with high alkaline phosphatase."]
 ],
 a:4,
 x:'Isolated high alkaline phosphatase with normal calcium, phosphate and PTH in an older adult with an enlarging skull and hearing loss (from nerve compression) points to Paget disease. Complications include high-output heart failure from bone arteriovenous shunts and osteosarcoma. Bisphosphonates are the treatment.',
 k:'Paget disease of bone: isolated high alkaline phosphatase, enlarging skull, hearing loss, and a mosaic bone pattern. Treat with bisphosphonates.'
},
{
 id:'ms11', s:'Musculoskeletal', d:'Anatomy',
 q:'A 38-year-old man is brought to the emergency department after falling 2 meters off a ladder onto his outstretched right arm. He has severe pain in the middle of his upper arm. He works as a roofer and is right-handed. He has no medical problems and takes no medications. He did not hit his head or lose consciousness. He has no neck or back pain. He has had a tetanus vaccine within the past 5 years. His elbow and shoulder can be moved without much pain. There are no open wounds. He has no numbness in his little finger. He landed directly on his upper arm on the edge of a step. He has had no previous injuries to the arm. He has no diabetes or alcohol use. He feels tingling but no pain in his fingers. He can make a fist and spread his fingers apart. Temperature is 36.8°C, pulse is 104/min and blood pressure is 138/84 mm Hg. The right upper arm is swollen and deformed midway between the shoulder and elbow. Radial pulse is normal. He cannot extend his wrist or fingers at the metacarpophalangeal joints, and the wrist hangs down when the forearm is held out palm down. Elbow extension is strong. Finger abduction and thumb opposition are normal. He has numbness over the back of his hand between the thumb and index finger. An x-ray shows a displaced fracture of the middle of the humeral shaft.',
 labs:[['Hemoglobin','14.6 g/dL'], ['Creatine kinase','Normal'], ['X-ray of elbow and shoulder','No fracture or dislocation']],
 ask:'Which nerve is injured?',
 c:[
  ['Radial nerve', 'Runs in the radial groove along the mid-shaft of the humerus and supplies the wrist and finger extensors.'],
  ['Axillary nerve', 'Injured in surgical neck fractures or shoulder dislocation; weak deltoid.'],
  ['Musculocutaneous nerve', 'Weak elbow flexion and numbness of the lateral forearm.'],
  ['Median nerve', 'Weak thumb opposition and lateral finger flexion, injured in supracondylar fractures.'],
  ['Ulnar nerve', 'Claw hand, injured at the medial epicondyle.'],
  ["Posterior interosseous nerve only", "The posterior interosseous branch spares the triceps and the skin of the hand; this injury causes sensory loss as well."]
 ],
 a:0,
 x:'Wrist drop with numbness over the first dorsal web space after a mid-shaft humeral fracture is radial nerve injury. Triceps is often spared because its branches leave above the groove.',
 k:'Mid-shaft humeral fracture injures the radial nerve: wrist drop and numbness of the dorsal first web space.'
},
{
 id:'ms12', s:'Musculoskeletal', d:'Immunology',
 q:'A 52-year-old woman comes to the clinic because of 3 months of increasing weakness. She now has trouble climbing stairs, getting out of low chairs and lifting her arms to brush her hair. She has no double vision or trouble swallowing. She has noticed a purple rash on her upper eyelids and a red rash over her upper chest that worsens in the sun. She has lost 5 kg and has felt bloated. She takes no medications, including statins. Vital signs are normal. There is a violet rash on both upper eyelids with mild swelling, a red rash on the upper chest in a V shape, and scaly red-purple bumps over the knuckles. Hip and shoulder strength is 3/5; hand grip and reflexes are normal. Pelvic examination shows a firm, fixed right adnexal mass.',
 ex:[
  {"t":"img","title":"Back of the hand","src":"images/gottron-papules.jpg","alt":"Scaly red-purple papules and patches over the knuckles and finger joints on the back of the hand.","credit":"Mohammad2018, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Gottron_papules_.dermatomyocitis.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 labs:[['Creatine kinase','4,200 U/L'], ['Aldolase','High'], ['ANA','Positive'], ['Anti-Mi-2','Positive'], ['Muscle biopsy','Inflammation around fascicles with atrophy at the edges of fascicles']],
 ask:'Which cancer is she most likely to have?',
 c:[
  ['Small cell lung cancer only', 'Linked to Lambert-Eaton syndrome; dermatomyositis has a broader list.'],
  ['Ovarian cancer', 'Dermatomyositis is a paraneoplastic syndrome in some adults, most often with ovarian, lung, stomach and colon cancers, so age-appropriate cancer screening is done.'],
  ['Renal cell carcinoma', 'Linked to polycythemia and hypercalcemia.'],
  ['Pheochromocytoma', 'Linked to MEN 2.'],
  ['Thymoma', 'Associated with myasthenia gravis.'],
  ["Thyroid cancer", "Thyroid cancer is not one of the cancers most linked to this muscle disease; ovarian cancer is, and she has an adnexal mass."]
 ],
 a:1,
 x:'Heliotrope rash and Gottron papules with symmetric proximal weakness and a high CK are dermatomyositis. Biopsy shows perimysial inflammation and perifascicular atrophy (CD4 T cells and complement against capillaries). Antibodies include anti-Jo-1 (with interstitial lung disease) and anti-Mi-2.',
 k:'Dermatomyositis: heliotrope rash, Gottron papules, proximal weakness, perifascicular atrophy. Screen for cancer, especially ovarian.'
},
{
 id:'ms13', s:'Musculoskeletal', d:'Pathology',
 q:'A 22-year-old man is brought to the emergency department by friends who found him on the floor of his bedroom after a night of heavy drinking and cocaine use. He had been lying on his left side for an estimated 14 hours. He now has severe aching in his left thigh and arm. He takes no medications. He is a college student studying business. He has no medical problems and no family history of muscle disease. He did not have a seizure that friends saw. He has had no fever or recent illness. He does not take statins or other drugs regularly. His friends say he had snorted cocaine at around midnight. They are not sure whether he vomited. He has not urinated since being found. He drank about 15 beers and several shots of vodka. His friends say he uses cocaine only at parties. He has no history of seizures or heat illness. Temperature is 37.4°C, pulse is 112/min and blood pressure is 108/66 mm Hg. Mucous membranes are dry. The left thigh and arm are swollen, firm and tender; distal pulses are present. His urine is dark brown. Urinalysis is strongly positive for blood, but microscopy shows no red cells; there are pigmented granular casts.',
 labs:[['Creatine kinase','48,000 U/L'], ['Potassium','6.2 mEq/L'], ['Calcium','7.4 mg/dL'], ['Phosphorus','6.8 mg/dL'], ['Creatinine','2.4 mg/dL'], ['Urine dipstick','Large blood'], ['Uric acid','11 mg/dL'], ['Bicarbonate','17 mEq/L'], ['Glucose','98 mg/dL'], ['Urine drug screen','Cocaine metabolite positive'], ['Compartment pressure, left thigh','18 mm Hg (not elevated)']],
 ask:'What most directly causes the kidney injury?',
 c:[
  ['Calcium oxalate crystals from ethylene glycol', 'Would cause an anion gap acidosis and envelope-shaped crystals.'],
  ['Hemoglobin from intravascular hemolysis', 'Serum would be pink and CK normal.'],
  ['Myoglobin precipitating in tubules and damaging tubular cells', 'Rhabdomyolysis. Myoglobin forms casts and its heme iron causes oxidative injury, worsened by low blood volume and acidic urine.'],
  ['Immune complexes in the glomeruli', 'Glomerulonephritis would show red cells and casts in the urine.'],
  ['Uric acid crystals from tumor lysis', 'Seen after chemotherapy.'],
  ["Low blood pressure reducing kidney blood flow alone", "Low perfusion can add to the injury, but the dark urine with a positive dipstick and no red cells points to pigment toxic to tubules."]
 ],
 a:2,
 x:'A positive dipstick for blood with no red cells means myoglobin or hemoglobin; the huge CK points to muscle breakdown. Injured muscle releases potassium and phosphate and binds calcium (early hypocalcemia). Treat with large volumes of IV fluid.',
 k:'Rhabdomyolysis: very high CK, dipstick blood without red cells, high potassium and phosphate, low calcium, and acute tubular injury from myoglobin. Give aggressive IV fluids.'
},
{
 id:'ms14', s:'Musculoskeletal', d:'Anatomy',
 q:'A 58-year-old house painter comes to the clinic because of 3 months of aching pain on the outside of his right shoulder. The pain is worse when he reaches overhead to paint ceilings and when he lies on that side at night. He has had no injury. He takes ibuprofen. He has painted houses for 30 years and is right-handed. He has had no numbness, tingling or neck pain. He has not had fever or weight loss. He has hypertension treated with amlodipine. He does not smoke. Vital signs are normal. There is tenderness over the front of the shoulder below the acromion. Pain occurs when he raises his arm out to the side between 60 and 120 degrees, but not below or above that range. He has trouble starting abduction from his side against resistance. External and internal rotation strength are normal. Holding his arm in abduction with the thumb pointing down and pressing it downward reproduces his pain. Sensation and reflexes are normal.',
 ask:'Which muscle is most likely injured?',
 c:[
  ['Deltoid', 'Abducts from 15 to 90 degrees; supplied by the axillary nerve.'],
  ['Teres minor', 'Externally rotates and adducts.'],
  ['Infraspinatus', 'Externally rotates the arm.'],
  ['Supraspinatus', 'Starts the first 15 degrees of abduction and is the rotator cuff muscle most often injured, impinged under the acromion.'],
  ['Subscapularis', 'Internally rotates.'],
  ["Teres major", "The teres major is not part of the rotator cuff and helps adduct and medially rotate the arm, not start abduction."]
 ],
 a:3,
 x:'A painful arc and weak initiation of abduction suggest supraspinatus tendinopathy or tear from impingement, common in people who work overhead. The supraspinatus is supplied by the suprascapular nerve.',
 k:'Supraspinatus starts abduction (first 15 degrees) and is the rotator cuff muscle most often injured.'
},
{
 id:'sk1', s:'Skin', d:'Immunology',
 q:'A 52-year-old woman comes to the clinic because of painful sores in her mouth for 6 weeks that make eating difficult, and, more recently, blisters on her chest and back. The blisters are fragile, break easily and leave raw, painful areas that crust over. She has lost 3 kg. She takes no new medications. Temperature is 37.2°C and other vital signs are normal. There are shallow, painful erosions on the gums, palate and inner cheeks. On the trunk there are flaccid blisters and several large, raw eroded patches. Gently rubbing normal-looking skin next to a blister makes the top layer slide off. A biopsy from the edge of a blister shows separation of keratinocytes just above the basal layer, with a single row of basal cells remaining attached to the basement membrane.',
 ex:[
  {"t":"img","title":"Skin of the back","src":"images/pemphigus-vulgaris-back.jpg","alt":"Flaccid blisters and raw, crusted erosions on the skin of the back.","credit":"Malik AM et al. (Medicina (Kaunas, Lithuania), 2021), <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8540565\" target=\"_blank\" rel=\"noopener\">PubMed Central (found with Open-i)</a> (resized)"}
 ],
 ask:'Direct immunofluorescence of a skin biopsy would most likely show which pattern?',
 c:[
  ['Granular IgA at the tips of dermal papillae', 'Dermatitis herpetiformis, linked to celiac disease.'],
  ['IgG and C3 in a line along the basement membrane', 'Bullous pemphigoid: tense blisters, usually in older adults, sparing the mouth.'],
  ['IgM in vessel walls', 'Seen in some vasculitis.'],
  ['No immunoglobulin deposits', 'Seen with non-immune blistering such as erythema multiforme.'],
  ['IgG in a net-like pattern around epidermal cells', 'Pemphigus vulgaris: antibodies against desmoglein 3 (and 1) separate keratinocytes from each other (acantholysis), making flaccid intraepidermal blisters.'],
  ["IgG along the basement membrane and around cells together", "Paraneoplastic pemphigus can show both patterns, but it usually comes with severe mouth ulcers and a known tumor."]
 ],
 a:4,
 x:'Mouth involvement, flaccid blisters and a positive Nikolsky sign are pemphigus vulgaris, a type II hypersensitivity. Biopsy shows a split just above the basal layer, with basal cells still attached like a row of tombstones.',
 k:'Pemphigus vulgaris: anti-desmoglein IgG, flaccid intraepidermal blisters with mouth involvement, Nikolsky sign, net-like immunofluorescence.'
},
{
 id:'sk2', s:'Skin', d:'Immunology',
 q:'An 81-year-old man in a nursing home is evaluated because of 1 month of intense itching followed by blisters on his thighs, groin and lower abdomen. Before the blisters appeared he had itchy, hive-like red patches. He has Parkinson disease, dementia and hypertension and takes carbidopa-levodopa and amlodipine. He has needed help with bathing and dressing for 2 years. His family says he has not started any new medications in the past year. He has had no fever, weight loss or diarrhea. The staff use the same soap and laundry detergent as always, and no other residents have a rash. He has had no new pets, and the staff have not changed his bedding. His mouth and eyes are normal. He has lost 2 kg over the month because the itching keeps him up. He uses a walker and spends most of the day sitting. His daughter visits weekly and says he has been scratching at night. Vital signs are normal. There are many tense, dome-shaped blisters 1–3 cm across filled with clear fluid, some on red, swollen skin and some on normal-appearing skin, on the arms, sides of the trunk, inner thighs and groin. A few have broken and are crusted but heal without scars. His mouth is not affected. Rubbing nearby skin does not separate it. Biopsy shows a blister beneath the epidermis with many eosinophils, and immunofluorescence shows linear IgG and C3 along the basement membrane.',
 ex:[
  {"t":"img","title":"Skin of the arm and side of the trunk","src":"images/bullous-pemphigoid-arm.jpg","alt":"Many tense, dome-shaped blisters, some with clear fluid and some crusted, on the arm and side of the trunk.","credit":"Md Radzi AB et al. (Medicine, 2023), <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9875989\" target=\"_blank\" rel=\"noopener\">PubMed Central (found with Open-i)</a> (resized)"}
 ],
 labs:[['White cells','9,600/mm³ (eosinophils 12%)'], ['IgE','High'], ['Creatinine','1.1 mg/dL'], ['Albumin','3.4 g/dL']],
 ask:'What does the autoantibody in his disease target?',
 c:[
  ['Hemidesmosome protein BP180 (type XVII collagen)', 'Bullous pemphigoid: antibodies at the dermal-epidermal junction activate complement and eosinophils, separating the whole epidermis to form a tense subepidermal blister.'],
  ['Desmoglein 3', 'Pemphigus vulgaris, with fragile blisters and mouth sores.'],
  ['Type VII collagen', 'Epidermolysis bullosa acquisita.'],
  ['Tissue transglutaminase', 'Celiac disease and dermatitis herpetiformis.'],
  ['Double-stranded DNA', 'Systemic lupus erythematosus.'],
  ["Hemidesmosome protein BP230", "BP230 antibodies occur in bullous pemphigoid, but the main disease-causing antibody targets BP180."]
 ],
 a:0,
 x:'Bullous pemphigoid is the most common autoimmune blistering disease in older adults. Immunofluorescence shows linear IgG and C3 along the basement membrane. Blisters are tense because the whole epidermis forms the roof.',
 k:'Bullous pemphigoid: antibodies to hemidesmosomes (BP180, BP230), tense subepidermal blisters in older adults, little mouth involvement, linear basement membrane staining.'
},
{
 id:'sk3', s:'Skin', d:'Pathology',
 q:'A 33-year-old man comes to the clinic because of a rash on his elbows, knees and scalp that has come and gone for 3 years and worsened after a stressful job change. It itches mildly. Over the past few months his fingers have become swollen and painful, especially the end joints. He drinks 4 beers a day and smokes. His father had a similar rash. He takes no medications. Vital signs are normal. There are sharply outlined, thick, red plaques with silvery-white scale on the elbows, knees, lower back and behind the ears and scalp margin. Scraping a plaque produces tiny bleeding points. Several fingernails have small pits and one has yellow-brown discoloration lifting from the nail bed. The right third finger is diffusely swollen. A skin biopsy is performed.',
 ex:[
  {"t":"img","title":"Skin of the forearm","src":"images/psoriasis-plaque-arm.jpg","alt":"A large, sharply outlined red plaque covered with thick silvery-white scale on the forearm.","credit":"MediaJet, <a href=\"https://creativecommons.org/licenses/by-sa/3.0\" target=\"_blank\" rel=\"noopener\">CC BY-SA 3.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:An_Arm_Covered_With_Plaque_Type_Psoriasis.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 ask:'Which histologic finding is most expected?',
 c:[
  ['Interface dermatitis with dead keratinocytes', 'Lichen planus or erythema multiforme.'],
  ['Thickened epidermis with parakeratosis and neutrophil collections in the stratum corneum', 'Psoriasis: rapid keratinocyte turnover keeps nuclei in the scale (parakeratosis), the granular layer thins, and neutrophils collect as Munro microabscesses.'],
  ['Atypical melanocytes in the dermis', 'Melanoma.'],
  ['Acantholysis above the basal layer', 'Pemphigus vulgaris.'],
  ['Spongiosis with eosinophils', 'Eczema or contact dermatitis.'],
  ["Granulomas in the dermis", "Dermal granulomas occur in sarcoidosis and granuloma annulare, not in silvery scaling plaques."]
 ],
 a:1,
 x:'Silvery-scaled plaques on extensor surfaces with nail pitting and bleeding points when scale is removed (Auspitz sign) are psoriasis. It is driven by Th17 and Th1 cytokines (IL-17, IL-23, TNF-α), which are targets for biologic drugs. Some patients develop psoriatic arthritis.',
 k:'Psoriasis: silvery plaques on extensor surfaces, nail pitting, epidermal thickening with parakeratosis and Munro microabscesses; IL-17 and IL-23 drive it.'
},
{
 id:'sk4', s:'Skin', d:'Pathology',
 q:'A 47-year-old man comes to the clinic because his wife noticed a new mole on his upper back that has grown over 6 months. It sometimes itches and bled once. He has fair skin, red hair and freckles, had several blistering sunburns as a teenager, and works outdoors as a landscaper. His sister had a melanoma removed. He takes no medications. He has had no weight loss, cough, headache or bone pain. He has not used tanning beds. He has two other small moles on his chest that have not changed. He drinks two beers on weekends and does not smoke. He uses sunscreen only at the beach. He had a basal cell carcinoma removed from his nose 3 years ago. He has had no change in vision. His father died of a heart attack at 70. He works long days outside during summer and usually wears a baseball cap. He has never had a skin check by a dermatologist. He has no other medical problems. Vital signs are normal. On the upper back there is a 9-mm asymmetric lesion with irregular, notched borders and several shades of brown, black and blue-gray, with a small raised area. There are no palpable lymph nodes in the armpits or neck. The lesion is removed with a narrow margin and sent to pathology.',
 ex:[
  {"t":"table","title":"Pathology report","head":["Feature","Finding"],"rows":[["Diagnosis","Atypical melanocytes invading the dermis"],["Thickness from granular layer (Breslow depth)","2.6 mm"],["Ulceration","Present"],["Margins","Clear"]]},
  {"t":"img","title":"Lesion on the upper back (circled in ink before removal)","src":"images/melanoma-upper-back.jpg","alt":"An asymmetric pigmented skin lesion with irregular borders and several shades of brown, circled with a purple marker.","credit":"Dermanonymous, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Malignant_Melanoma_right_upper_medial_back.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 labs:[['LDH','Normal'], ['Hemoglobin','14.8 g/dL'], ['Liver tests','Normal']],
 ask:'Which feature in the report best predicts his prognosis?',
 c:[
  ['Diameter on the skin surface', 'Size helps raise suspicion but does not set the prognosis.'],
  ['Age at diagnosis', 'Less important than the depth of the tumor.'],
  ['Breslow depth', 'The depth of invasion is the most important predictor of spread to lymph nodes and survival.'],
  ['Clear margins', 'Shows the excision removed the visible tumor, not its metastatic risk.'],
  ['Color variation', 'A warning sign for diagnosis, not prognosis.'],
  ["Number of moles elsewhere on the body", "Many moles raise the chance of getting melanoma but do not predict how this tumor will behave."]
 ],
 a:2,
 x:'The ABCDE warning signs (asymmetry, border irregularity, color variation, diameter over 6 mm, evolution) suggest melanoma. Once the diagnosis is made, the depth of invasion (and ulceration) determines the stage. Melanomas with a BRAF V600E mutation can be treated with BRAF inhibitors.',
 k:'Melanoma prognosis depends mainly on Breslow depth (thickness of invasion), with ulceration also worsening outlook.'
},
{
 id:'sk5', s:'Skin', d:'Pathology',
 q:'A 70-year-old retired farmer comes to the clinic because of a slowly growing bump on the side of his nose that he first noticed a year ago. It recently started bleeding in the center and doesn\'t heal. He did not use sunscreen for most of his life. He had a kidney transplant 10 years ago and takes tacrolimus and prednisone. Vital signs are normal. On the left side of his nose there is a 9-mm pearly, translucent papule with rolled edges, small branching blood vessels over its surface, and a central crusted ulcer. There are no palpable lymph nodes. He has many rough, scaly patches on his forehead and the backs of his hands. A biopsy of the nose lesion shows nests of dark-staining basaloid cells with a palisading row of nuclei at the edges.',
 ex:[
  {"t":"img","title":"Lesion on the side of the nose","src":"images/basal-cell-carcinoma-nose.jpg","alt":"A pearly papule with a rolled edge, fine surface blood vessels and a central crusted ulcer on the side of the nose.","credit":"James Heilman, MD, <a href=\"https://creativecommons.org/licenses/by-sa/3.0\" target=\"_blank\" rel=\"noopener\">CC BY-SA 3.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Basal_cell_carcinoma3.JPG\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 ask:'How is this tumor most likely to behave?',
 c:[
  ['It often spreads early to lymph nodes', 'Typical of melanoma.'],
  ['It usually regresses on its own', 'Keratoacanthoma can regress.'],
  ['It arises from actinic keratosis and often metastasizes', 'Squamous cell carcinoma can arise from actinic keratosis; its metastatic rate is low but higher than basal cell.'],
  ['It invades locally but rarely spreads to distant sites', 'Basal cell carcinoma: the most common skin cancer. It can destroy nearby tissue but almost never metastasizes.'],
  ['It produces keratin pearls', 'A feature of squamous cell carcinoma.'],
  ["It is usually linked to a germline PTCH1 mutation", "Germline PTCH1 mutations cause many such tumors at a young age in nevoid basal cell carcinoma syndrome; most single tumors come from sun damage."]
 ],
 a:3,
 x:'A pearly papule with rolled borders and telangiectasias on sun-exposed skin of the upper face is basal cell carcinoma. Histology shows nests of basaloid cells with peripheral palisading. Hedgehog pathway mutations (PTCH1) are common.',
 k:'Basal cell carcinoma: pearly papule with rolled edges and telangiectasias, palisading nests; invades locally, rarely metastasizes.'
},
{
 id:'sk6', s:'Skin', d:'Immunology',
 q:'A 29-year-old woman comes to the clinic because of an itchy rash on her left wrist for 2 days. It began as redness and has developed small, weeping blisters. Three days before the rash started, she began wearing a new costume-jewelry bracelet. Last year she had a similar itchy rash under the metal button of her jeans. She has seasonal allergies but no asthma and takes no medications. She works as a hair stylist and wears gloves when using hair dye. She has not started new soaps, lotions or medications. She has had no fever. Her husband has no rash, and there are no pets at home. She wears the same rubber gloves at work as always and has no rash on her hands. She has no history of eczema. She tried an antihistamine, which did not help the rash. She lives with her husband in an apartment and has no new laundry detergent. She has had no swelling of her lips or tongue, and she has never had hives. She tolerated her ear piercings in childhood, but she has had itching from cheap earrings since. Vital signs are normal. There is a sharply outlined band of red, swollen skin with tiny vesicles and crusting around the left wrist exactly where the bracelet sits. The rest of her skin is normal. A biopsy is not needed, but patch testing later shows a reaction to nickel at 72 hours.',
 labs:[['White cells','7,400/mm³'], ['Eosinophils','2%'], ['Total IgE','Normal'], ['Patch test, nickel sulfate','Positive at 72 hours'], ['Patch test, rubber accelerators','Negative']],
 ask:'Which mechanism causes this reaction?',
 c:[
  ['Direct toxic damage from the metal', 'An irritant reaction would not need prior sensitization or take days.'],
  ['IgG against skin cell surface proteins', 'Type II hypersensitivity.'],
  ['IgE on mast cells releasing histamine within minutes', 'Type I hypersensitivity, like hives.'],
  ['Immune complexes in vessel walls', 'Type III hypersensitivity.'],
  ['Sensitized T cells releasing cytokines 48–72 hours after contact', 'Type IV (delayed) hypersensitivity: nickel acts as a hapten; Langerhans cells present it to T cells, which return on re-exposure.'],
  ["Antibodies against the metal fixing complement in the skin", "Complement-fixing antibodies cause type II or III reactions, which do not appear 2 to 3 days after contact in the shape of the object."]
 ],
 a:4,
 x:'Allergic contact dermatitis to nickel, poison ivy (urushiol) or other agents is a type IV reaction, appearing 1–3 days after contact. Skin shows spongiosis (fluid between keratinocytes). Patch testing confirms the trigger.',
 k:'Allergic contact dermatitis (nickel, poison ivy) is a type IV delayed hypersensitivity mediated by T cells, appearing 48–72 hours after exposure.'
},
{
 id:'sk7', s:'Skin', d:'Microbiology',
 q:'A 22-year-old woman comes to the clinic because of a rash that appeared 2 days ago on her hands and forearms. The spots are mildly itchy and burning. She feels otherwise well. A week ago she had a painful cluster of blisters on her upper lip, as she gets a few times a year. She takes no medications, including antibiotics or seizure drugs. Temperature is 37.1°C. On the palms, backs of the hands, forearms and soles there are round, raised spots 1–2 cm across, each with a dusky center, a paler middle ring and a red outer ring. Her lips have a healing crust at the corner, but her mouth, eyes and genitals have no erosions. There are no blisters or skin peeling, and rubbing the skin does not detach it.',
 ask:'What is the most likely trigger of her rash?',
 c:[
  ['Herpes simplex virus', 'The most common trigger of erythema multiforme, an immune reaction to the virus.'],
  ['Streptococcus pyogenes', 'Causes scarlet fever or erysipelas.'],
  ['Borrelia burgdorferi', 'Causes erythema migrans, a single expanding ring.'],
  ['Sulfonamide antibiotic', 'Drugs more often cause Stevens-Johnson syndrome, with mucosal involvement and skin peeling.'],
  ['Parvovirus B19', 'Causes a slapped-cheek rash.'],
  ["Mycoplasma pneumoniae", "Mycoplasma is the most common trigger in children and often causes more mouth involvement; in adults with recurring episodes, herpes simplex is the usual trigger."]
 ],
 a:0,
 x:'Erythema multiforme minor: targetoid lesions on the extremities, including palms and soles, after HSV infection (or Mycoplasma). Stevens-Johnson syndrome and toxic epidermal necrolysis are separate, drug-induced conditions with mucosal involvement and epidermal detachment.',
 k:'Erythema multiforme: target lesions on the extremities, most often triggered by herpes simplex virus.'
},
{
 id:'sk8', s:'Skin', d:'Pathology',
 q:'A 16-year-old girl comes to the clinic with her mother because of dark, velvety patches on the back of her neck and in her armpits that have spread over a year. Her mother thinks it is dirt that won\'t wash off. Her periods have been irregular since they began at age 12, coming every 2–3 months, and she has acne. Her father has type 2 diabetes. She drinks several sodas a day. BMI is 34. She is in 11th grade and plays clarinet in the school band. She does not smoke or drink alcohol. She has had no headaches, vision changes or milky discharge from her breasts. She takes no medications or supplements. Her mother has hypothyroidism. She has gained 15 kg in 2 years. She has no history of seizures or medication use. Her friends have teased her about her skin, and she wears scarves to school. Her mother says she snores loudly and is tired during the day. She has no history of seizures, kidney disease or thyroid problems. She has not had vision changes. She skips breakfast most days and eats fast food after school. Blood pressure is 132/84 mm Hg. There is thick, dark, velvety skin with small skin tags on the back and sides of the neck and in both armpits. There is mild coarse hair on the upper lip and chin. The thyroid is normal.',
 ex:[
  {"t":"img","title":"Skin of the armpit","src":"images/acanthosis-nigricans-armpit.jpg","alt":"Thick, dark, velvety skin in the armpit.","credit":"Mark F. Brady; Prashanth Rawla., <a href=\"https://creativecommons.org/licenses/by-sa/4.0\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Acanthosis_nigricans.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 labs:[['Fasting glucose','108 mg/dL'], ['Hemoglobin A1c','6.0%'], ['Total testosterone','Mildly high'], ['Triglycerides','198 mg/dL'], ['ALT','52 U/L'], ['TSH','2.6 μU/mL']],
 ask:'Which finding is most likely on further testing?',
 c:[
  ['Low TSH', 'Hyperthyroidism does not cause this.'],
  ['High fasting insulin', 'Acanthosis nigricans in a young person usually reflects insulin resistance; high insulin activates IGF-1 receptors on keratinocytes and fibroblasts.'],
  ['High serum iron', 'Hemochromatosis gives a bronze color.'],
  ['Positive ANA', 'Seen in lupus and other autoimmune diseases.'],
  ['Low cortisol', 'Addison disease darkens skin creases and scars, without velvety thickening.'],
  ["High serum prolactin", "High prolactin causes milk discharge and missed periods but not velvety dark skin in skin folds."]
 ],
 a:1,
 x:'Acanthosis nigricans is linked to obesity, type 2 diabetes and polycystic ovary syndrome. In an older adult with sudden widespread lesions, a hidden gastric adenocarcinoma should be considered.',
 k:'Acanthosis nigricans: velvety dark skin in folds, usually from insulin resistance; sudden onset in an older adult may signal visceral cancer.'
},
{
 id:'sk9', s:'Skin', d:'Immunology',
 q:'A 26-year-old man comes to the clinic because of an extremely itchy rash on his elbows, knees, upper back and buttocks for 6 months. The itching is so intense he scratches until he bleeds. He also has bloating, gas and loose stools for about a year and has lost 3 kg. He has type 1 diabetes. He takes insulin. He works as an accountant and lives with his partner. He has had no fever, joint pain or mouth sores. Over-the-counter hydrocortisone cream has not helped. His partner has no rash, and nobody at home has scabies. His mother has autoimmune thyroid disease. His diabetes has been harder to control, with several low glucose readings at night. He has had no oral ulcers. He has not traveled outside the country. He has noticed that the rash flares after he eats pizza or beer. He has had no weight loss over the past 3 months apart from what he described. He has never had a skin biopsy before. Vital signs are normal. There are groups of small blisters and many scratched, crusted papules on the outer elbows, knees and buttocks. He is mildly pale. A skin biopsy shows small collections of neutrophils at the tips of the dermal papillae, and immunofluorescence shows granular IgA in the same location. Hemoglobin is 11.4 g/dL with a low ferritin, and tissue transglutaminase IgA is positive.',
 ex:[
  {"t":"img","title":"Skin of the buttocks","src":"images/dermatitis-herpetiformis-buttocks.jpg","alt":"Grouped red papules and small vesicles on both buttocks.","credit":"Nguyen CN et al. (Medicina (Kaunas, Lithuania), 2021), <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8400185\" target=\"_blank\" rel=\"noopener\">PubMed Central (found with Open-i)</a> (resized)"}
 ],
 labs:[['Total IgA','Normal'], ['TSH','2.2 μU/mL'], ['Albumin','3.6 g/dL'], ['25-hydroxyvitamin D','16 ng/mL'], ['Hemoglobin A1c','7.8%']],
 ask:'Which treatment will control both his rash and gut symptoms over time?',
 c:[
  ['Valacyclovir', 'The name sounds herpes-like, but no virus is involved.'],
  ['Oral prednisone', 'Not the main treatment.'],
  ['A gluten-free diet', 'Dermatitis herpetiformis is the skin form of celiac disease: IgA against transglutaminase deposits in the papillae. Removing gluten treats both.'],
  ['A lactose-free diet', 'Would ease secondary lactose intolerance but not the cause.'],
  ['Topical antifungal cream', 'Not fungal.'],
  ["Oral dapsone alone", "Dapsone quickly controls the itching rash but does nothing for the gut damage."]
 ],
 a:2,
 x:'Dapsone relieves the itch quickly, but a strict gluten-free diet is the long-term treatment. Celiac disease is associated with HLA-DQ2 and DQ8 and an increased risk of enteropathy-associated T-cell lymphoma.',
 k:'Dermatitis herpetiformis: itchy grouped vesicles on extensor surfaces, granular IgA in dermal papillae, linked to celiac disease. Treat with a gluten-free diet (and dapsone).'
},
{
 id:'sk10', s:'Skin', d:'Pathology',
 q:'A 66-year-old man comes to the clinic for a skin check. He worked outdoors as a roofer for 40 years and rarely used sunscreen. He has fair skin. He takes lisinopril for hypertension. He lives with his wife and now does woodworking as a hobby. He has never had skin cancer. He has had no weight loss or new lumps. He smoked a pack a day for 20 years and quit 15 years ago. He drinks alcohol rarely. Vital signs are normal. On his forehead, bald scalp, ears and the backs of his hands there are many rough, scaly, pink-brown patches 3–10 mm across that feel like sandpaper and are easier to feel than see. None are tender, bleeding or thick. His skin shows diffuse wrinkling and blotchy pigmentation. A biopsy of one patch shows atypical keratinocytes in the lower part of the epidermis with overlying parakeratosis, without invasion of the dermis.',
 ex:[
  {"t":"img","title":"Biopsy of one patch (H&E stain)","src":"images/actinic-keratosis-biopsy.jpg","alt":"Skin biopsy with crowded, atypical keratinocytes in the lower part of the epidermis, parakeratosis on the surface and no invasion of the dermis.","credit":"Mikael Häggström, M.D., <a href=\"http://creativecommons.org/publicdomain/zero/1.0/deed.en\" target=\"_blank\" rel=\"noopener\">CC0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Histopathology_of_actinic_keratosis.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 ask:'Which cancer can these lesions progress to?',
 c:[
  ['Melanoma', 'Arises from melanocytes.'],
  ['Basal cell carcinoma', 'Arises on its own, not from these lesions.'],
  ['Merkel cell carcinoma', 'A rare neuroendocrine skin cancer linked to polyomavirus.'],
  ['Squamous cell carcinoma', 'Actinic keratoses are precancerous lesions with atypical keratinocytes; a small share progress to squamous cell carcinoma.'],
  ['Kaposi sarcoma', 'Caused by HHV-8, mostly in immunosuppressed people.'],
  ["Actinic lentigo", "Solar lentigines are harmless flat brown spots and do not progress to cancer."]
 ],
 a:3,
 x:'Actinic keratosis comes from UV damage (UVB causes pyrimidine dimers and TP53 mutations). Treat with cryotherapy or topical 5-fluorouracil. Squamous cell carcinoma is also linked to immunosuppression, arsenic and chronic wounds (Marjolin ulcer).',
 k:'Actinic keratosis: rough, scaly sun-damaged patches that can progress to squamous cell carcinoma.'
},
{
 id:'rp2', s:'Reproductive', d:'Physiology',
 q:'A 21-year-old woman comes to the clinic because her periods have been irregular since they started at age 13, coming every 2–3 months, and she has not had one in 4 months. She is not sexually active. She has acne on her face and back that has not improved with topical treatments, and she shaves dark hair on her chin every few days. She has gained 10 kg over 2 years. Her mother has type 2 diabetes. She takes no medications. BMI is 33 and blood pressure is 134/86 mm Hg. There is coarse dark hair on the upper lip, chin, chest and lower abdomen, and dark velvety skin in the armpits. There is no clitoral enlargement or deepening of the voice. A urine pregnancy test is negative. Pelvic ultrasound shows enlarged ovaries with more than 20 small follicles arranged around the edge of each ovary. She works as a barista and is studying nursing. She has never had blood clots or migraines, and she does not smoke. She has had no milky discharge from her breasts, headaches or vision changes. She has not used anabolic steroids or hair-growth products. Her sister also has irregular periods.',
 ex:[
  {"t":"table","title":"Hormone results","head":["Test","Result","Reference"],"rows":[["LH","22 mIU/mL","2–15"],["FSH","6 mIU/mL","3–10"],["Total testosterone","78 ng/dL","15–70"],["Prolactin","12 ng/mL","under 25"],["17-hydroxyprogesterone","Normal",""],["TSH","2.1 µU/mL","0.4–4.0"]]}
 ],
 labs:[['Total testosterone','Mildly high'], ['DHEA-S','Normal'], ['17-hydroxyprogesterone','Normal'], ['Prolactin','Normal'], ['TSH','2.1 μU/mL'], ['LH-to-FSH ratio','3:1']],
 ask:'Which long-term risk is most increased if she does not ovulate for years?',
 c:[
  ['Cervical squamous cell carcinoma', 'Caused by HPV.'],
  ['Osteoporosis', 'Estrogen levels are normal or high in this condition, which protects bone.'],
  ['Ovarian germ cell tumor', 'Not linked to polycystic ovary syndrome.'],
  ['Breast fibroadenoma', 'Not linked to this condition.'],
  ['Endometrial carcinoma', 'Without ovulation there is no progesterone, so estrogen stimulates the endometrium unopposed, causing hyperplasia and raising cancer risk.'],
  ["Ovarian epithelial carcinoma", "Fewer ovulations lower, not raise, the risk of epithelial ovarian cancer."]
 ],
 a:4,
 x:'Polycystic ovary syndrome: anovulation, androgen excess and polycystic ovaries, often with a high LH-to-FSH ratio and insulin resistance. Androgens are converted to estrone in fat. Treatment includes weight loss, combined oral contraceptives (protect the endometrium), metformin, and letrozole or clomiphene for fertility.',
 k:'Polycystic ovary syndrome: anovulation, hyperandrogenism, high LH-to-FSH ratio and insulin resistance. Unopposed estrogen raises endometrial cancer risk.'
},
{
 id:'rp3', s:'Reproductive', d:'Physiology',
 q:'As part of a fertility research study, a healthy 28-year-old woman with regular 28-day cycles has blood drawn every day for one cycle. She is not using hormonal contraception and is not pregnant. Her basal body temperature, measured each morning, rises by about 0.4°C after day 14 and stays up until day 27. An endometrial biopsy on day 22 shows coiled glands filled with secretions. Serum levels of three hormones, P, Q and R, are shown, with day 1 as the first day of menstruation.',
 ex:[
  {"t":"line","title":"Serum hormones across one menstrual cycle (relative units)","x":{"label":"Day of cycle","min":1,"max":28,"step":3},"y":{"label":"Relative level","min":0,"max":10,"step":2},"series":[{"name":"Hormone P","pts":[[1,1.2],[4,1.6],[7,2.2],[10,3.6],[12,5.8],[13,4.6],[14,3],[16,2.4],[19,3.6],[22,4.6],[25,3.4],[28,1.3]]},{"name":"Hormone Q","dash":true,"pts":[[1,0.3],[10,0.3],[13,0.5],[15,1.5],[18,5.2],[21,8.4],[23,7.8],[26,3.4],[28,0.6]]},{"name":"Hormone R","pts":[[1,1.2],[10,1.4],[12,2.2],[13,8.8],[14,9.4],[15,4],[17,1.2],[28,1]]}],"marks":[{"x":21,"y":8.4,"label":"X"}]}
 ],
 ask:'Hormone Q peaks at point X. Which structure is the main source of hormone Q at that time?',
 c:[
  ['Corpus luteum', 'After ovulation the corpus luteum makes progesterone, which peaks about a week after ovulation (day 21).'],
  ['Anterior pituitary gonadotrophs', 'Make LH (hormone R, which surges just before ovulation) and FSH.'],
  ['Granulosa cells of the dominant follicle', 'Make estradiol in the follicular phase (hormone P).'],
  ['Placental syncytiotrophoblast', 'Makes hCG and later progesterone only in pregnancy.'],
  ['Adrenal cortex', 'Makes small amounts of sex steroids, without a cyclic peak.'],
  ["Theca interna cells of the dominant follicle", "Theca cells make androgens that granulosa cells turn into estrogen; they are not the main source of progesterone after ovulation."]
 ],
 a:0,
 x:'Hormone P is estradiol (rises with follicle growth, peaks just before ovulation, small second rise in the luteal phase). Hormone R is LH (surge on day 13–14 triggers ovulation). Hormone Q is progesterone from the corpus luteum, which keeps the endometrium secretory. Without hCG from a pregnancy, the corpus luteum regresses and progesterone falls, bringing menstruation.',
 k:'Progesterone from the corpus luteum peaks about 7 days after ovulation (day 21 of a 28-day cycle). Measuring it then confirms ovulation.'
},
{
 id:'rp4', s:'Reproductive', d:'Genetics',
 q:'A 16-year-old girl is brought to the clinic because she has not started menstruating. She has always been the shortest in her class and does not have breast development. She had swelling of the hands and feet as a newborn. She does well in school but has trouble with math and spatial tasks. She takes no medications. She is 142 cm tall (below the 3rd percentile). She lives with her parents and an older brother who went through puberty normally. She has had no headaches, vision changes or change in her sense of smell. She is on the school chess team. She has had no previous surgeries. She had frequent ear infections as a young child. Her parents are of average height. Her mother had a normal pregnancy and delivery. She has had no fractures or bone pain. Her hearing has been tested twice and is mildly reduced on both sides. She has had no kidney infections. Her teachers say she is a hard worker. Blood pressure is 122/76 mm Hg. She has a broad chest with widely spaced nipples, folds of skin on the sides of her neck, a low hairline at the back, and short fourth metacarpals. There is no breast tissue; pubic hair is sparse. FSH and LH are very high and estradiol is low. Pelvic ultrasound shows a small uterus and streak-like ovaries.',
 labs:[['TSH','3.2 μU/mL'], ['Glucose, fasting','94 mg/dL'], ['Creatinine','0.6 mg/dL'], ['Renal ultrasound','Kidneys joined at the lower poles']],
 ask:'Which cardiovascular finding is she most likely to have?',
 c:[
  ['Mitral valve prolapse with aortic root dilation', 'Typical of Marfan syndrome.'],
  ['Bicuspid aortic valve or coarctation of the aorta', 'Turner syndrome (45,X) is linked to these left-sided defects; coarctation may show as stronger arm pulses than leg pulses.'],
  ['Endocardial cushion defect', 'Down syndrome.'],
  ['Tetralogy of Fallot', 'Associated with 22q11 deletion.'],
  ['Supravalvular aortic stenosis', 'Williams syndrome.'],
  ["Hypertrophic cardiomyopathy", "Hypertrophic cardiomyopathy is linked to Noonan syndrome, which can look like this condition but occurs in both sexes with a normal karyotype."]
 ],
 a:1,
 x:'Turner syndrome: short stature, lack of puberty from streak ovaries (high FSH and LH, low estrogen), webbed neck, lymphedema at birth and horseshoe kidney. Most commonly from nondisjunction in the father. Growth hormone and estrogen replacement are used.',
 k:'Turner syndrome (45,X): short stature, primary amenorrhea with high FSH, and bicuspid aortic valve or coarctation of the aorta.'
},
{
 id:'rp5', s:'Reproductive', d:'Genetics',
 q:'A 32-year-old man comes to the clinic with his wife because they have been unable to conceive after 2 years of regular intercourse without contraception. She has had a normal evaluation. He has a low sex drive and occasional trouble keeping an erection. He needed extra help in school with reading. He takes no medications and does not use anabolic steroids. He works as a high school history teacher. He has had no testicular injury, mumps or radiation. He has never had surgery on his scrotum. He does not smoke and drinks socially. He has no headaches or vision problems. His mother was 41 when he was born. He had mild learning problems in reading and spelling as a child and needed tutoring. He has had no injuries to his genitals. His wife has regular periods and has been pregnant once before, with a previous partner. He does not use marijuana or anabolic steroids. He has never had mumps or radiation. He is 191 cm tall with long legs relative to his trunk (arm span exceeds height). He has sparse facial and body hair, mild breast enlargement on both sides, and a female pattern of fat distribution. Both testes are small (about 3 mL) and firm. The penis is normal. Semen analysis on two occasions shows no sperm.',
 ex:[
  {"t":"table","title":"Hormone results","head":["Test","Result","Reference"],"rows":[["Testosterone","180 ng/dL","300–1,000"],["LH","28 mIU/mL","2–9"],["FSH","45 mIU/mL","2–10"],["Inhibin B","Undetectable",""]]}
 ],
 labs:[['Testosterone','Low'], ['FSH','Very high'], ['LH','High'], ['Estradiol','High-normal'], ['Prolactin','Normal']],
 ask:'Which karyotype is most likely?',
 c:[
  ['46,XY with a Y microdeletion', 'Causes low sperm count but normal hormones and body shape.'],
  ['46,XX with SRY translocation', 'A male with a similar picture but usually short.'],
  ['47,XXY', 'Klinefelter syndrome: seminiferous tubules scar, so inhibin falls and FSH rises; Leydig cells fail, so testosterone falls and LH rises.'],
  ['45,X', 'Turner syndrome, in phenotypic females.'],
  ['47,XYY', 'Tall but with normal fertility and hormones.'],
  ["46,XX with 21-hydroxylase deficiency", "This would cause virilized genitals at birth in a genetic female, not small testes and tall stature in a man."]
 ],
 a:2,
 x:'Primary hypogonadism (high LH and FSH, low testosterone) with tall stature, gynecomastia and small firm testes is Klinefelter syndrome. Extra X chromosomes form Barr bodies. Risks include breast cancer, osteoporosis and some learning difficulties.',
 k:'Klinefelter syndrome (47,XXY): small firm testes, infertility, gynecomastia, tall stature; low testosterone with high LH and FSH.'
},
{
 id:'rp6', s:'Reproductive', d:'Pathology',
 q:'A 27-year-old man comes to the clinic because he noticed a firm, painless lump in his left testis while showering 3 weeks ago. He has had a dull ache in his lower abdomen recently. He had surgery as a toddler to bring his left testis down into the scrotum. He takes no medications. He works as a firefighter and exercises daily. He has no fever, urinary symptoms or penile discharge, and he has had one sexual partner for 4 years. He has not had any recent injury to the scrotum. He has not noticed any breast changes. His father had prostate cancer at 72. He had the procedure on his testis at age 2. He has had no weight loss, cough or breast swelling. He has not taken testosterone or anabolic steroids. He has had no testicular pain. He has no family history of testicular cancer. Vital signs are normal. There is a 2-cm hard, nontender mass in the lower pole of the left testis that cannot be separated from it. It does not light up when a flashlight is held against the scrotum. The right testis is normal. There are no enlarged lymph nodes in the groin. Scrotal ultrasound shows a solid, irregular mass within the testis. CT of the abdomen shows enlarged lymph nodes beside the aorta.',
 ex:[
  {"t":"table","title":"Serum tumor markers","head":["Marker","Result","Reference"],"rows":[["α-fetoprotein (AFP)","1,850 ng/mL","under 10"],["β-hCG","Under 2 mIU/mL","under 2"],["Lactate dehydrogenase","Mildly raised",""]]}
 ],
 labs:[['α-fetoprotein','Very high'], ['β-hCG','Normal'], ['LDH','Mildly high'], ['Hemoglobin','14.9 g/dL']],
 ask:'Which tumor type is most likely?',
 c:[
  ['Choriocarcinoma', 'Makes very high hCG, sometimes causing hyperthyroidism or gynecomastia.'],
  ['Classic seminoma', 'AFP is never raised in pure seminoma.'],
  ['Leydig cell tumor', 'A sex cord-stromal tumor that makes androgens or estrogens; Reinke crystals.'],
  ['Yolk sac tumor', 'Makes AFP. Histology shows Schiller-Duval bodies, which look like primitive glomeruli. Often part of a mixed germ cell tumor in adults.'],
  ['Testicular lymphoma', 'Most common in men over 60.'],
  ["Embryonal carcinoma", "Embryonal carcinoma also raises AFP in some cases, but it occurs in young men and does not form Schiller-Duval bodies."]
 ],
 a:3,
 x:'A painless testicular mass that does not transilluminate is cancer until proven otherwise, and is removed through the groin. A raised AFP means a nonseminomatous component, such as yolk sac tumor or embryonal carcinoma. Do not biopsy through the scrotum.',
 k:'Testicular germ cell tumors: AFP points to yolk sac tumor (Schiller-Duval bodies); very high hCG points to choriocarcinoma; pure seminoma does not raise AFP.'
},
{
 id:'rp7', s:'Reproductive', d:'Genetics',
 q:'A 24-year-old woman comes to the emergency department at 11 weeks\' gestation by her last period because of vaginal bleeding for 2 days. She has had severe nausea and vomiting for 3 weeks and cannot keep food down; she has lost 4 kg. She also has palpitations and heat intolerance. This is her first pregnancy. Temperature is 37.3°C, pulse is 114/min and blood pressure is 152/96 mm Hg. Her uterus is soft and enlarged to the size expected at 16 weeks. No fetal heart tones are heard. Speculum examination shows dark blood from the cervical opening and a few grape-like cysts. Urine shows 2+ protein. Serum β-hCG is 250,000 mIU/mL; TSH is low and free T4 is mildly high. Ultrasound shows a "snowstorm" pattern filling the uterus with no fetus or amniotic sac, and large cysts on both ovaries. The uterine contents are removed by suction.',
 ex:[
  {"t":"img","title":"Pelvic ultrasound","src":"images/complete-mole-ultrasound.jpg","alt":"Ultrasound of the uterus filled with a mass of many small cystic spaces, with no fetus or amniotic sac.","credit":"Braga A et al. (Diagnostics (Basel, Switzerland), 2025), <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12386084\" target=\"_blank\" rel=\"noopener\">PubMed Central (found with Open-i)</a> (resized)"}
 ],
 ask:'Which genetic finding is most likely in the tissue?',
 c:[
  ['45,X', 'A common cause of miscarriage, not a molar pregnancy.'],
  ['69,XXY with chromosomes from both parents', 'A partial mole: two sperm fertilize one normal egg; some fetal parts are present.'],
  ['46,XX with chromosomes from both parents', 'A normal female conceptus.'],
  ['47,XX,+21', 'Down syndrome; not a mole.'],
  ['46,XX with all chromosomes from the father', 'Complete hydatidiform mole: one sperm fertilizes an egg that lost its own nucleus, then duplicates. There is no fetal tissue and villi are swollen with diffuse trophoblast growth.'],
  ["46,XY with all chromosomes from the father", "A 46,XY complete mole is possible but less common; most complete moles are 46,XX."]
 ],
 a:4,
 x:'Complete moles make very high hCG, which causes severe vomiting and can stimulate the TSH receptor (hyperthyroidism) and theca lutein cysts. After removal, hCG is followed to zero because complete moles carry a 15–20% risk of persistent disease and a small risk of choriocarcinoma.',
 k:'Complete hydatidiform mole: 46,XX all paternal, no fetus, very high hCG, snowstorm ultrasound. Follow hCG after evacuation.'
},
{
 id:'rp8', s:'Reproductive', d:'Pathology',
 q:'A 31-year-old woman at 34 weeks\' gestation in her first pregnancy comes to the clinic because of a headache for 1 day that did not improve with acetaminophen, along with spots in her vision and pain under her right ribs. Her face and hands have become swollen over a week. She works as a bank teller and has been on leave for a week. Her pregnancy has been uncomplicated until now, and her glucose screen was normal. She has noticed decreased urination over 2 days. She has had no vaginal bleeding, leakage of fluid or contractions. She takes a prenatal vitamin. She has felt the baby move less today. She has had no seizures. She has had no fever or rash. Her mother had preeclampsia in her first pregnancy. This is her first prenatal visit in 3 weeks. Her blood pressure was normal at her first prenatal visit. She has no history of kidney disease or hypertension. Temperature is 36.9°C, pulse is 92/min and blood pressure is 164/108 mm Hg, and 166/110 mm Hg 4 hours later. There is swelling of the face, hands and legs. Reflexes are brisk with 2 beats of clonus. The right upper abdomen is tender. Fetal heart rate is 140/min, and ultrasound shows a fetus small for its age.',
 labs:[['Urine protein-to-creatinine ratio','0.9'], ['Platelets','92,000/mm³'], ['AST','140 U/L'], ['ALT','128 U/L'], ['LDH','620 U/L'], ['Creatinine','1.1 mg/dL'], ['Smear','A few schistocytes'], ['Uric acid','7.2 mg/dL'], ['Hemoglobin','10.6 g/dL'], ['Bilirubin, total','1.6 mg/dL'], ['Fibrinogen','Normal']],
 ask:'What is the underlying cause of her condition?',
 c:[
  ['Abnormal remodeling of maternal spiral arteries by trophoblasts', 'Preeclampsia: shallow trophoblast invasion leaves narrow spiral arteries, the placenta becomes ischemic and releases antiangiogenic factors such as soluble FLT-1 that damage maternal endothelium.'],
  ['Cardiomyopathy of pregnancy', 'Causes heart failure, usually near or after delivery.'],
  ['Autoimmune destruction of platelets', 'Would not cause hypertension and liver injury.'],
  ['Excess catecholamines from an adrenal tumor', 'Pheochromocytoma is rare and causes episodic symptoms.'],
  ['Pre-existing kidney disease', 'She would have had protein in the urine or high blood pressure earlier.'],
  ["Excess thyroid hormone from human chorionic gonadotropin", "High hCG can cause mild hyperthyroidism, as in twin or molar pregnancy, but it does not cause hypertension with protein in the urine."]
 ],
 a:0,
 x:'New hypertension after 20 weeks with proteinuria or organ damage is preeclampsia; with severe features (pressure 160/110 or more, low platelets, liver injury, headache) delivery is planned. HELLP (hemolysis, elevated liver enzymes, low platelets) may develop. Magnesium sulfate prevents seizures (eclampsia).',
 k:'Preeclampsia: abnormal spiral artery remodeling, placental ischemia and maternal endothelial injury. Give magnesium to prevent seizures; delivery is the cure.'
},
{
 id:'rp9', s:'Reproductive', d:'Pathology',
 q:'A 28-year-old woman is brought to the emergency department because of sudden, severe pain in her lower abdomen that began 2 hours ago and now also hurts in her right shoulder. She has had light vaginal spotting for 3 days. Her last period was 7 weeks ago; her cycles are usually regular. She had pelvic inflammatory disease from chlamydia 3 years ago that was treated with antibiotics. She has been trying to conceive for a year. She does not use contraception. Temperature is 37.1°C, pulse is 124/min, respirations are 22/min and blood pressure is 88/56 mm Hg. She is pale and sweating. The abdomen is distended and diffusely tender with guarding and rebound. Pelvic examination shows a small amount of blood in the vagina, a closed cervical opening, and marked tenderness when the cervix is moved and in the left adnexa. β-hCG is 3,400 mIU/mL and hemoglobin is 9.2 g/dL. Transvaginal ultrasound shows an empty uterus and a large amount of free fluid in the pelvis.',
 ask:'What is the most likely site of the pregnancy?',
 c:[
  ['Inside the uterus, too early to see', 'At an hCG of 3,400, an intrauterine pregnancy should be visible on transvaginal ultrasound.'],
  ['Ampulla of the fallopian tube', 'The most common site of ectopic pregnancy. Scarring from earlier infection slows the embryo, which implants in the tube and can rupture.'],
  ['Ovary', 'A rare site.'],
  ['Cervix', 'A rare site.'],
  ['Abdominal cavity', 'Very rare.'],
  ["Isthmus of the fallopian tube", "The isthmus is a less common site and more likely to rupture early; the ampulla is the most common site."]
 ],
 a:1,
 x:'Pain, bleeding, a positive pregnancy test, an empty uterus and signs of bleeding into the abdomen point to a ruptured ectopic pregnancy, which needs urgent surgery. Risk factors include past pelvic inflammatory disease (Chlamydia), previous ectopic pregnancy, tubal surgery and IVF. A stable, unruptured ectopic can be treated with methotrexate.',
 k:'Ectopic pregnancy usually occurs in the ampulla of the fallopian tube. Pelvic inflammatory disease scarring is a major risk factor.'
},
{
 id:'rp10', s:'Reproductive', d:'Pathology',
 q:'A 30-year-old woman comes to the clinic because she and her husband have been unable to conceive for 2 years. She has had severe cramping pain that starts a few days before each period and lasts through it, getting worse over 5 years and no longer helped by ibuprofen. She also has deep pain during intercourse and painful bowel movements during her periods. Her cycles are regular. Her husband\'s semen analysis is normal. She takes no medications. Vital signs are normal. On pelvic examination the uterus is fixed and tilted backward, and there are tender nodules along the ligaments behind the uterus; a tender, enlarged left ovary is felt. Ultrasound shows a 5-cm cyst with uniform low-level echoes on the left ovary and a smaller one on the right. At laparoscopy, both ovaries have cysts filled with thick, dark brown fluid, and there are dark "powder-burn" spots and scarring on the lining of the pelvis.',
 ask:'What is the most likely diagnosis?',
 c:[
  ['Pelvic inflammatory disease', 'Fever and cervical motion tenderness, without chocolate cysts.'],
  ['Ovarian serous cystadenoma', 'A clear, fluid-filled tumor, not cyclical pain.'],
  ['Endometriosis', 'Endometrial glands and stroma outside the uterus bleed cyclically. Ovarian "chocolate cysts" are endometriomas.'],
  ['Leiomyomas', 'Benign smooth muscle tumors causing heavy bleeding and an irregular uterus.'],
  ['Adenomyosis', 'Endometrial tissue inside the uterine muscle, causing an enlarged, soft uterus.'],
  ["Ovarian torsion", "Torsion causes sudden severe one-sided pain, not years of painful periods and pain with intercourse."],
  ["Polycystic ovary syndrome", "PCOS causes irregular periods and excess androgens, not cyclic pelvic pain and infertility with fixed tender nodules."]
 ],
 a:2,
 x:'Retrograde menstruation is the leading theory. Cyclic pain, painful intercourse and bowel symptoms, and infertility are typical. Treat with NSAIDs and hormonal suppression (continuous contraceptives, progestins, GnRH analogs) or surgery.',
 k:'Endometriosis: ectopic endometrial tissue causing cyclic pelvic pain, dyspareunia, infertility and ovarian chocolate cysts.'
},
{
 id:'rp11', s:'Reproductive', d:'Physiology',
 q:'A 16-year-old is brought to the clinic because she has not had a menstrual period. She has always been raised as a girl and identifies as female. Breast development began at age 11 and is now complete. She has had surgery as a child for what was thought to be bilateral inguinal hernias. She takes no medications. She is 175 cm tall. She plays volleyball for her high school team. She has no headaches, vision changes or problems with her sense of smell. Her mother\'s sister never had periods and was unable to have children. She has had no abdominal pain. She has acne that is mild. She has no history of headaches, vision changes or problems with smell. She has not had breast discharge. Her body build is slim and tall. She has never had a pelvic examination. She is worried about whether she can have children. Her parents are not related. She has never used hormone treatments. Vital signs are normal. Breasts are fully developed (Tanner stage 5), but pubic and armpit hair is very sparse (Tanner stage 1). External genitalia are female. The vagina is short and ends blindly; no cervix is seen. Firm, oval masses are felt in both inguinal canals. Pelvic ultrasound shows no uterus or ovaries.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["Karyotype","46,XY"],["Testosterone","Above the normal male range"],["LH","High"],["Estradiol","Normal female range"]]}
 ],
 labs:[['Karyotype','46,XY'], ['Testosterone','High for a female, normal for a male'], ['LH','High'], ['Estradiol','Normal for a female'], ['Anti-Müllerian hormone','Normal for a male']],
 ask:'What is the most likely cause?',
 c:[
  ['5α-reductase deficiency', 'Ambiguous genitalia at birth that virilize at puberty; no breast development.'],
  ['Müllerian agenesis', '46,XX with normal pubic hair and ovaries.'],
  ['Turner syndrome', '45,X, short stature and no breast development.'],
  ['Androgen receptor defect', 'Androgen insensitivity: the testes make testosterone and anti-Müllerian hormone, so there is no uterus, but tissues cannot respond to androgens. Testosterone is converted to estrogen, causing breast development.'],
  ['21-hydroxylase deficiency', 'Virilizes 46,XX females.'],
  ["Aromatase deficiency", "Aromatase deficiency in a 46,XY person causes tall stature and poor bone maturation, not female external genitals."]
 ],
 a:3,
 x:'Androgen insensitivity syndrome is X-linked. The undescended testes carry a risk of cancer and are removed after puberty.',
 k:'Androgen insensitivity (46,XY): female appearance with breasts, little body hair, blind vagina, no uterus, inguinal testes, and high testosterone.'
},
{
 id:'rp12', s:'Reproductive', d:'Pharmacology',
 q:'A 66-year-old man comes to the clinic because of 2 years of urinary symptoms that are getting worse. He has to strain to start urinating, his stream is weak and stops and starts, and he feels his bladder isn\'t empty afterward. He gets up three times a night to urinate. He has had no blood in his urine, bone pain or weight loss. He has hypertension treated with lisinopril. Vital signs are normal. The bladder is not palpable. Rectal examination shows a smooth, rubbery, symmetrically enlarged prostate without nodules or tenderness. Urinalysis is normal and creatinine is 1.0 mg/dL. PSA is 4.6 ng/mL (it was 3.9 two years ago). Ultrasound after voiding shows 120 mL left in the bladder. He would like a medication that will make the prostate smaller over time and lower his risk of needing surgery.',
 ask:'Which drug works by blocking conversion of testosterone to its more potent form, shrinking the prostate over months?',
 c:[
  ['Leuprolide', 'A GnRH agonist used for prostate cancer.'],
  ['Tamsulosin', 'An α1A blocker that relaxes prostate smooth muscle within days, without shrinking the gland.'],
  ['Tadalafil', 'A PDE-5 inhibitor that helps urinary symptoms modestly.'],
  ['Flutamide', 'An androgen receptor blocker used in prostate cancer.'],
  ['Finasteride', 'Inhibits 5α-reductase type 2, lowering dihydrotestosterone, the main driver of prostate growth. Also lowers PSA by about half.'],
  ["Spironolactone", "Spironolactone weakly blocks the androgen receptor but does not stop conversion to dihydrotestosterone and is not used for prostate enlargement."]
 ],
 a:4,
 x:'Benign prostatic hyperplasia arises in the transition zone around the urethra. Dihydrotestosterone drives growth of stromal and glandular cells. Combining an α1 blocker and a 5α-reductase inhibitor works better than either alone.',
 k:'BPH: transition-zone nodular growth driven by DHT. 5α-reductase inhibitors (finasteride) shrink the gland; α1 blockers (tamsulosin) relax smooth muscle.'
},
{
 id:'rp13', s:'Reproductive', d:'Pharmacology',
 q:'A 48-year-old woman comes to the clinic because she found a lump in her left breast while showering 1 month ago. She has had no nipple discharge or skin changes. Her periods are still regular. Her mother had breast cancer at 60. She takes no medications. She works as an accountant and has two children, whom she breastfed. Her first period was at age 12, and her first child was born when she was 31. She does not take hormone therapy. She has had no bone pain, headaches or cough. She drinks alcohol occasionally and does not smoke. She has had no weight loss. She had a normal mammogram 2 years ago. She has had no change in breast size or shape. Her younger sister had a benign breast cyst. She has had no previous breast biopsies. She takes calcium and vitamin D supplements. Her clinical breast examinations have been normal in the past. Vital signs are normal. There is a 2.5-cm hard, irregular, nontender mass in the upper outer left breast and a 1-cm firm lymph node in the left armpit. Mammography shows a spiculated mass with microcalcifications. Core biopsy shows invasive ductal carcinoma that is estrogen receptor negative and progesterone receptor negative; HER2 is amplified on in situ hybridization. A baseline echocardiogram shows an ejection fraction of 62%. Her oncologist plans chemotherapy combined with a monoclonal antibody against the amplified receptor.',
 labs:[['Hemoglobin','13.4 g/dL'], ['Alkaline phosphatase','82 U/L'], ['Calcium','9.4 mg/dL'], ['Liver tests','Normal'], ['BRCA1/2 testing','Negative']],
 ask:'Which serious adverse effect of that antibody should be monitored during treatment?',
 c:[
  ['Decline in left ventricular function', 'Trastuzumab blocks HER2 signaling that heart muscle cells use to survive stress, causing a usually reversible cardiomyopathy. Echocardiograms are done during treatment.'],
  ['Pulmonary fibrosis', 'Linked to bleomycin and busulfan.'],
  ['Peripheral neuropathy', 'Linked to vincristine, taxanes and platinum drugs.'],
  ['Hyperglycemia', 'Not a typical effect of trastuzumab.'],
  ['Hemorrhagic cystitis', 'Linked to cyclophosphamide and ifosfamide.'],
  ["Hearing loss", "Hearing loss is a toxicity of cisplatin, not of HER2-targeted antibodies."]
 ],
 a:0,
 x:'HER2 (ERBB2) is a receptor tyrosine kinase; amplification predicts response to trastuzumab, a monoclonal antibody. Unlike anthracycline cardiotoxicity, trastuzumab cardiotoxicity is not dose-dependent and often recovers when the drug is stopped.',
 k:'HER2-positive breast cancer is treated with trastuzumab, which can cause reversible cardiomyopathy; monitor heart function.'
},
{
 id:'rp14', s:'Reproductive', d:'Microbiology',
 q:'A 38-year-old woman comes to the clinic because of vaginal bleeding after intercourse for 3 months and a watery, blood-tinged discharge. She has not had cervical cancer screening in 15 years and never received the HPV vaccine. She has had 8 lifetime sexual partners. She smokes a pack a day and has HIV that is well controlled with antiretroviral therapy. She works as a cashier. She has had no fever, weight loss or pelvic pain. Her last menstrual period was 1 week ago. She was treated for chlamydia 10 years ago. Her latest CD4 count is 560/mm³ and her viral load is undetectable. Vital signs are normal. Speculum examination shows a 3-cm friable, ulcerated mass on the cervix that bleeds when touched. The rest of the pelvic examination is normal, with no spread to the pelvic side walls. Biopsy of the mass shows invasive squamous cell carcinoma, and testing of the tumor detects HPV type 16 DNA.',
 ask:'Which viral proteins most directly drove this cancer?',
 c:[
  ['HBx from hepatitis B virus', 'Linked to liver cancer.'],
  ['E6 and E7 from HPV 16 or 18', 'E6 helps degrade p53 and E7 inactivates Rb, removing two key brakes on the cell cycle.'],
  ['Tax from HTLV-1', 'Linked to adult T-cell leukemia.'],
  ['Large T antigen from polyomavirus', 'Linked to Merkel cell carcinoma.'],
  ['LMP-1 from Epstein-Barr virus', 'Linked to nasopharyngeal carcinoma and some lymphomas.'],
  ["Bcl-2 overexpression from a t(14;18) translocation", "This translocation drives follicular lymphoma and does not involve a virus."]
 ],
 a:1,
 x:'High-risk HPV infects the transformation zone of the cervix. Precancerous lesions (cervical intraepithelial neoplasia) are found by Pap smears and HPV testing and can be treated before cancer forms. The HPV vaccine prevents infection. Advanced cervical cancer can block the ureters and cause kidney failure.',
 k:'High-risk HPV (16, 18) causes cervical cancer: E6 inactivates p53 and E7 inactivates Rb. Screening and vaccination prevent it.'
},
{
 id:'rp15', s:'Reproductive', d:'Physiology',
 q:'A 17-year-old boy is brought to the clinic because he has not gone through puberty. His friends shave and their voices have deepened, but he has no facial or body hair and his voice is high-pitched. He is otherwise healthy and does well in school. He says he has never been able to smell coffee or perfume. He had surgery for a cleft lip as an infant. His maternal uncle had a similar problem. He takes no medications. He plays on his school\'s soccer team and is in 11th grade. His parents are of average height. He has had no headaches, vision changes or head injury. He does not use anabolic steroids, and he has never had mumps. He has had no fractures. He was born at term after an uncomplicated pregnancy, and his newborn examination showed a small penis but descended testes. His parents are not related. He has had no seizures. His hearing is normal. He reports no gender identity concerns and wants to look like his friends. He has never had a head MRI. He is 175 cm tall with long arms and legs. There is no facial, armpit or pubic hair. Testes are 3 mL each, and the penis is small. There is no breast enlargement. Visual fields are normal.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["Testosterone","Low"],["LH","Low"],["FSH","Low"],["MRI of the brain","Olfactory bulbs not seen; pituitary normal"]]}
 ],
 labs:[['Testosterone','Low'], ['FSH','Low'], ['LH','Low'], ['Prolactin','Normal'], ['MRI of the brain','Absent olfactory bulbs; normal pituitary']],
 ask:'Which process failed during his embryonic development?',
 c:[
  ['Descent of the testes', 'Cryptorchidism does not cause low LH and FSH or anosmia.'],
  ['Development of the anterior pituitary from Rathke pouch', 'Would affect several pituitary hormones.'],
  ['Migration of GnRH neurons from the olfactory placode to the hypothalamus', 'Kallmann syndrome: GnRH neurons start in the nose area and travel with olfactory nerves; when migration fails, the patient lacks both smell and GnRH.'],
  ['SRY expression', 'Would cause a female appearance.'],
  ['Seminiferous tubule formation', 'Would cause primary hypogonadism with high LH and FSH.'],
  ["Failure of the gonadal ridge to form", "Absent gonads would cause a different picture with no testes at all; here the testes are present but small because of low GnRH."]
 ],
 a:2,
 x:'Low testosterone with low LH and FSH is hypogonadotropic (secondary) hypogonadism. With anosmia, it is Kallmann syndrome, most often from KAL1 (ANOS1) mutations. Treatment is testosterone, or pulsatile GnRH or gonadotropins for fertility.',
 k:'Kallmann syndrome: failed migration of GnRH neurons with olfactory neurons, causing anosmia and hypogonadotropic hypogonadism (low LH, FSH and sex hormones).'
},
{
 id:'rp16', s:'Reproductive', d:'Physiology',
 q:'A 29-year-old woman comes to the clinic 3 months after the vaginal delivery of her second child. Her delivery was complicated by a retained placenta and severe bleeding; she lost about 2.5 L of blood and received 6 units of red cells. Since then she has been unable to breastfeed because no milk came in, and her periods have not returned. She feels very tired, cold all the time and lightheaded when standing, and has gained 3 kg. Her pubic and armpit hair is thinning. She is a high school English teacher on maternity leave. She has had no headaches or vision changes. She has had no fever, vaginal discharge or pelvic pain. She has felt down since the birth but enjoys her children. She takes a prenatal vitamin and iron tablets. Her first delivery, 3 years ago, was uncomplicated. Her husband says she has been sleeping much more than usual. She has had no seizures. She has had no excessive thirst or urination. She has had no change in vision. She has not been eating well because she feels tired. Temperature is 36.1°C, pulse is 58/min and blood pressure is 96/60 mm Hg, falling to 84/52 mm Hg when she stands. Her skin is pale and dry, and her reflexes relax slowly. She urinates a normal amount.',
 labs:[['Sodium','131 mEq/L'], ['Potassium','4.2 mEq/L'], ['Glucose','64 mg/dL'], ['Free T4','Low'], ['TSH','Low-normal'], ['8 AM cortisol','2.4 µg/dL'], ['Prolactin','Low'], ['FSH and LH','Low'], ['Estradiol','Low'], ['Urine osmolality','480 mOsm/kg']],
 ask:'Which structure was damaged?',
 c:[
  ['Hypothalamus', 'Not typically injured by blood loss.'],
  ['Posterior pituitary', 'Would cause diabetes insipidus, which is less common here.'],
  ['Ovaries', 'Would not explain lack of milk and fatigue.'],
  ['Anterior pituitary', 'Sheehan syndrome: the pituitary enlarges in pregnancy and, with severe blood loss, can infarct. Prolactin, gonadotropins, TSH and ACTH fall.'],
  ['Adrenal cortex', 'Would not explain failure of lactation.'],
  ["Pituitary stalk", "Stalk damage also lowers most pituitary hormones but raises prolactin, because dopamine can no longer reach the pituitary."]
 ],
 a:3,
 x:'Failure to lactate is often the first sign. Hypothyroidism explains feeling cold and tired, and loss of ACTH can cause adrenal insufficiency. Replace cortisol before thyroid hormone to avoid adrenal crisis.',
 k:'Sheehan syndrome: postpartum pituitary infarction after severe bleeding; failure to lactate and amenorrhea are early signs.'
},
{
 id:'rn4', s:'Renal', d:'Physiology',
 q:'In a renal physiology laboratory, a healthy 24-year-old male volunteer receives a priming dose and then a steady IV infusion of inulin and para-aminohippuric acid (PAH). He drinks water to keep urine flow steady. After 1 hour of equilibration, urine is collected through a catheter over 20 minutes, and blood is drawn at the midpoint of the collection. Neither substance is bound to plasma proteins at these doses.',
 ex:[
  {"t":"table","title":"Measurements","head":["Measurement","Value"],"rows":[["Urine flow","2 mL/min"],["Plasma inulin","1 mg/mL"],["Urine inulin","60 mg/mL"],["Plasma PAH","0.02 mg/mL"],["Urine PAH","6 mg/mL"],["Hematocrit","40%"]]}
 ],
 ask:'What is the filtration fraction?',
 c:[
  ['0.10', 'Would need a renal plasma flow of 1,200 mL/min.'],
  ['0.40', 'Would need a GFR of 240 mL/min.'],
  ['0.12', 'Results from using renal blood flow (1,000 mL/min) instead of plasma flow.'],
  ['0.25', 'Results from dividing by renal blood flow incorrectly.'],
  ['0.20', 'GFR = (60 × 2)/1 = 120 mL/min. Renal plasma flow = (6 × 2)/0.02 = 600 mL/min. Filtration fraction = 120/600 = 0.20.'],
  ["0.80", "This would mean four fifths of plasma is filtered, which is not possible; it reverses the ratio of plasma flow to filtration rate."]
 ],
 a:4,
 x:'Inulin is filtered but neither reabsorbed nor secreted, so its clearance equals GFR. PAH is filtered and secreted so completely that its clearance estimates renal plasma flow. Renal blood flow = RPF/(1 − hematocrit) = 600/0.6 = 1,000 mL/min.',
 k:'Clearance = (urine concentration × urine flow)/plasma concentration. Inulin clearance is GFR, PAH clearance is renal plasma flow, and filtration fraction = GFR/RPF (normally about 20%).'
},
{
 id:'rn5', s:'Renal', d:'Immunology',
 q:'An 8-year-old boy is brought to the clinic because his urine has looked like cola for 2 days and his eyes are puffy in the mornings. He has also had a headache. Three weeks ago he had a sore throat with fever that went away without antibiotics. He takes no medications. He is in third grade and his vaccinations are up to date. He has had no diarrhea, abdominal pain or joint pain. He has not been taking ibuprofen. His older brother had a sore throat at the same time and is now well. There is no family history of kidney disease or deafness. He lives with his parents and two brothers. He has had no rash on his legs, nosebleeds or hearing loss. He has not had a cough or coughed up blood. He drinks juice and water and has not eaten unusual foods. His teacher says he has been tired in class this week. Temperature is 37.0°C, pulse is 90/min and blood pressure is 138/90 mm Hg, high for his age. There is swelling around both eyes and mild ankle edema. The throat is normal. There is no rash or joint swelling. He is urinating less than usual.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["Urinalysis","Red cell casts, 2+ protein"],["Serum C3","Low"],["Anti-streptolysin O and anti-DNase B","Raised"],["Creatinine","1.1 mg/dL"]]}
 ],
 labs:[['Urinalysis','Large blood, 2+ protein, red cell casts'], ['Creatinine','1.1 mg/dL'], ['C3','Low'], ['C4','Normal'], ['Antistreptolysin O titer','High'], ['Hemoglobin','12.0 g/dL']],
 ask:'Which finding is expected on electron microscopy of a kidney biopsy?',
 c:[
  ['Subepithelial immune complex "humps"', 'Poststreptococcal glomerulonephritis: immune complexes deposit on the outer side of the basement membrane and activate complement.'],
  ['Mesangial IgA deposits', 'IgA nephropathy, with blood in the urine during or within days of an infection.'],
  ['Linear IgG along the basement membrane', 'Anti-GBM disease, often with lung bleeding.'],
  ['Effacement of podocyte foot processes only', 'Minimal change disease, a nephrotic syndrome without red cell casts.'],
  ['Splitting of the basement membrane', 'Alport syndrome, with hearing loss and eye problems.'],
  ["Subendothelial deposits with a 'tram-track' basement membrane", "This is membranoproliferative glomerulonephritis, which is usually slower and often linked to hepatitis C, not a recent skin infection."]
 ],
 a:0,
 x:'Nephritic syndrome (blood and red cell casts, hypertension, edema, mild proteinuria) 2–4 weeks after a group A streptococcal throat or skin infection is poststreptococcal glomerulonephritis, a type III hypersensitivity. Light microscopy shows enlarged, hypercellular glomeruli. Most children recover fully.',
 k:'Poststreptococcal glomerulonephritis: nephritic syndrome weeks after strep infection, low C3, and subepithelial humps on electron microscopy.'
},
{
 id:'rn6', s:'Renal', d:'Pharmacology',
 q:'A 68-year-old man comes to the clinic for follow-up of high blood pressure that has been hard to control despite amlodipine and hydrochlorothiazide. His pressure was normal until 2 years ago. He has smoked a pack a day for 45 years and has peripheral artery disease with leg pain when walking. He has had two episodes of sudden shortness of breath from fluid in his lungs, despite a normal ejection fraction. Blood pressure is 172/98 mm Hg. A whooshing bruit is heard on both sides of the upper abdomen. Femoral pulses are weak. Two weeks ago lisinopril was added, and his blood pressure is now 148/88 mm Hg. Serum creatinine has risen from 1.1 to 2.0 mg/dL, and potassium from 4.3 to 5.3 mEq/L. Urinalysis shows no blood or protein. Ultrasound shows both kidneys small, the right 8.9 cm and the left 9.2 cm.',
 ask:'What best explains the rise in creatinine?',
 c:[
  ['Allergic interstitial nephritis', 'Would cause fever, rash and eosinophils in the urine.'],
  ['Loss of angiotensin II constriction of the efferent arterioles', 'With bilateral renal artery stenosis, GFR depends on angiotensin II squeezing the efferent arteriole to keep glomerular pressure up. Blocking it lowers GFR.'],
  ['Constriction of the afferent arterioles', 'ACE inhibitors do not do this; NSAIDs reduce afferent dilation.'],
  ['Tubular necrosis from drug toxicity', 'ACE inhibitors are not directly toxic to tubules.'],
  ['Bladder outlet obstruction', 'Unrelated to the new drug.'],
  ["Reduced cardiac output from the new drug", "ACE inhibitors lower blood pressure but usually improve heart function; the creatinine rise comes from the kidney's own blood flow changes."]
 ],
 a:1,
 x:'Renal artery stenosis (atherosclerotic in older adults, fibromuscular dysplasia in younger women) lowers kidney perfusion and activates renin. ACE inhibitors and ARBs can cause acute kidney injury when both kidneys are affected.',
 k:'In bilateral renal artery stenosis, ACE inhibitors or ARBs can sharply lower GFR by removing angiotensin II constriction of efferent arterioles.'
},
{
 id:'rn7', s:'Renal', d:'Physiology',
 q:'A 35-year-old woman comes to the clinic because of left flank pain and blood in her urine from a kidney stone she passed last week, her third stone in 2 years. She has dry eyes and a dry mouth that have made it hard to eat crackers without water, and she has had swelling of the glands in front of her ears. She has also felt weak with muscle cramps. She takes no medications. She works as a librarian. She has had no fever and no joint swelling. She drinks about 2 L of water a day. She has had no diarrhea, and she does not take laxatives or diuretics. Her mother has rheumatoid arthritis. Her stones were analyzed after the last episode and were made of calcium phosphate. She has never had gout or bowel surgery. Her dentist has noticed many new cavities over the past 2 years. She has had no rash on her legs or numbness in her feet. She does not take vitamin C or calcium supplements. Vital signs are normal. Her eyes are red, with reduced tear production on testing. Strength is 4/5 in her legs. Anti-Ro (SSA) and anti-La (SSB) antibodies are positive. Abdominal x-ray shows small calcifications in both kidneys. Urine pH is 6.5, and remains above 5.5 after a dose of ammonium chloride.',
 labs:[['Sodium','138 mEq/L'], ['Potassium','2.9 mEq/L'], ['Chloride','114 mEq/L'], ['Bicarbonate','15 mEq/L'], ['Arterial pH','7.30'], ['Calcium','9.2 mg/dL'], ['Creatinine','0.9 mg/dL'], ['Urine citrate','Low']],
 ask:'Which nephron segment is defective?',
 c:[
  ['Aldosterone action in principal cells', 'Type 4 RTA, with high potassium.'],
  ['Distal convoluted tubule Na-Cl cotransport', 'Gitelman syndrome, also an alkalosis.'],
  ['α-intercalated cells of the collecting duct secreting H+', 'Type 1 (distal) RTA: the kidney cannot acidify urine, so urine pH stays above 5.5, potassium is wasted and calcium phosphate stones form.'],
  ['Proximal tubule bicarbonate reabsorption', 'Type 2 RTA: urine can still be acidified below 5.5 once serum bicarbonate falls.'],
  ['Thick ascending limb Na-K-2Cl cotransport', 'Bartter syndrome, which causes metabolic alkalosis.'],
  ["Collecting duct urea transporter", "Urea transport sets urine concentrating ability and does not affect acid secretion."]
 ],
 a:2,
 x:'The anion gap is 138 − (114 + 15) = 9: a normal anion gap (hyperchloremic) acidosis. Distal RTA is linked to autoimmune diseases such as Sjögren and lupus, amphotericin B and obstructive uropathy. Alkaline urine and high urine calcium favor calcium phosphate stones.',
 k:'Type 1 (distal) RTA: normal anion gap acidosis, urine pH above 5.5, hypokalemia and calcium phosphate stones. Associated with Sjögren syndrome and amphotericin B.'
},
{
 id:'rn8', s:'Renal', d:'Genetics',
 q:'A 38-year-old man comes to the clinic because of dull pain in both flanks for several months and an episode of red urine last week after playing basketball. He has had headaches. He takes no medications. His mother needed dialysis at age 55, and his maternal uncle died suddenly of a brain hemorrhage at age 46. He works as a high school basketball coach. He has had no fever, rash or recent sore throat. He has had no hearing or vision problems. He takes ibuprofen occasionally for headaches. He drinks two beers on weekends and does not smoke. Blood pressure is 158/96 mm Hg. Both flanks are full and lumpy, and both kidneys are easily felt. A soft midsystolic click is heard at the apex. The liver edge is palpable. Urinalysis shows red cells and 1+ protein. Serum creatinine is 1.5 mg/dL. Ultrasound shows enlarged kidneys, each with many cysts of various sizes.',
 ask:'Which other finding is most likely in this patient?',
 c:[
  ['Angiomyolipomas with seizures', 'Tuberous sclerosis.'],
  ['Hearing loss', 'Alport syndrome.'],
  ['Pancreatic insufficiency', 'Cystic fibrosis.'],
  ['Liver cysts', 'Autosomal dominant polycystic kidney disease (PKD1 or PKD2) often causes liver cysts. Other associations are berry aneurysms and mitral valve prolapse.'],
  ['Retinal hemangioblastomas', 'Von Hippel-Lindau disease.'],
  ["Lens dislocation", "Lens dislocation occurs in Marfan syndrome and homocystinuria, not in polycystic kidney disease."],
  ["Intracranial aneurysm already ruptured", "Berry aneurysms are linked to this disease, but most do not rupture; liver cysts are the most common finding outside the kidney."]
 ],
 a:3,
 x:'Enlarged kidneys with many cysts, hypertension (from renin), blood in the urine and a family history of kidney failure and brain hemorrhage point to ADPKD. Polycystin defects alter ciliary signaling. Tolvaptan slows cyst growth.',
 k:'ADPKD: bilateral enlarged cystic kidneys, hypertension, liver cysts, berry aneurysms and mitral valve prolapse.'
},
{
 id:'en3', s:'Endocrine', d:'Physiology',
 q:'A 44-year-old woman comes to the clinic because her blood pressure remains high despite taking lisinopril, amlodipine and chlorthalidone at full doses; she says she takes them every day. She has had muscle weakness, cramps in her legs and frequent urination at night for several months. She does not use licorice, decongestants or NSAIDs. Her pressure was first found to be high at age 36. She works as an office manager. She has had no headaches, palpitations or sweating episodes. She has gained no weight and has no easy bruising. She drinks one cup of coffee daily, and she does not drink alcohol. Her mother had high blood pressure starting at age 60. She has had two episodes of muscle weakness so severe she could not climb stairs. She has never had kidney disease. Her urine output is about 2.5 L a day. She has had no episodes of flushing or diarrhea. Blood pressure is 168/102 mm Hg in both arms, and pulse is 76/min. There is no edema, abdominal bruit, moon face or stretch marks. ECG shows U waves. Her chlorthalidone was stopped and replaced with another drug 4 weeks before the tests below were drawn. CT shows a 1.5-cm nodule in the left adrenal gland.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result","Reference"],"rows":[["Potassium","2.8 mEq/L","3.5–5.0"],["Bicarbonate","31 mEq/L","22–28"],["Sodium","143 mEq/L","136–146"],["Plasma aldosterone","34 ng/dL","under 15"],["Plasma renin activity","Suppressed",""]]}
 ],
 labs:[['Aldosterone after saline infusion','Not suppressed'], ['Creatinine','0.8 mg/dL'], ['Magnesium','1.9 mg/dL'], ['Urine potassium','48 mEq/day (high despite low serum potassium)']],
 ask:'Which finding is expected?',
 c:[
  ['Marked peripheral edema', 'Escape from sodium retention (aldosterone escape) prevents edema.'],
  ['Low urine potassium', 'Potassium is wasted in the urine.'],
  ['High plasma renin', 'Renin is suppressed in primary disease; high renin suggests renal artery stenosis.'],
  ['Hyponatremia', 'Sodium is normal or high.'],
  ['Hypertension that improves with spironolactone', 'Blocking mineralocorticoid receptors corrects the potassium and lowers pressure. Primary hyperaldosteronism (Conn syndrome) is often from an adrenal adenoma or bilateral hyperplasia.'],
  ["High urine sodium with low blood pressure", "Low blood pressure with salt wasting fits adrenal insufficiency, the opposite of an aldosterone-secreting tumor."]
 ],
 a:4,
 x:'High aldosterone with low renin means the adrenal is making aldosterone on its own. Aldosterone increases ENaC and potassium and hydrogen secretion, causing hypertension, hypokalemia and metabolic alkalosis. An adenoma is removed; bilateral hyperplasia is treated with spironolactone or eplerenone.',
 k:'Primary hyperaldosteronism: hypertension, hypokalemia, metabolic alkalosis, high aldosterone with suppressed renin, no edema.'
},
{
 id:'en4', s:'Endocrine', d:'Physiology',
 q:'A 39-year-old woman comes to the clinic because of weight gain of 12 kg over a year, mostly around her abdomen and face, along with easy bruising, weakness climbing stairs and irregular periods. She has had acne and some new facial hair. She feels depressed and sleeps poorly. She takes no medications, including steroid creams, inhalers or injections. She works as a realtor and has two children. She has had no headaches or vision changes. She does not drink alcohol. Her mother has type 2 diabetes. She has had no kidney stones. She has not taken any weight loss products. She has had no kidney stones or fractures. She has noticed thinning of the hair on her scalp. She has not had recurrent infections. Blood pressure is 158/96 mm Hg. Her face is round and red, with a fat pad between the shoulder blades and above the collarbones. There are wide, purple stretch marks on the abdomen and thighs, and bruises on her arms. Her arms and legs are thin compared with her trunk, and her hip strength is 4/5. Fasting glucose is 138 mg/dL and potassium is 3.8 mEq/L. Tests are done in steps.',
 ex:[
  {"t":"table","title":"Test results","head":["Test","Result"],"rows":[["24-hour urine free cortisol","3 times the upper limit of normal"],["Plasma ACTH","High"],["Low-dose dexamethasone suppression","Cortisol not suppressed"],["High-dose dexamethasone suppression","Cortisol suppressed by more than 50%"]]}
 ],
 labs:[['Late-night salivary cortisol','High on two nights'], ['Hemoglobin A1c','6.6%'], ['White cells','11,200/mm³ with few eosinophils'], ['Sodium','142 mEq/L']],
 ask:'What is the most likely source of excess cortisol?',
 c:[
  ['Pituitary corticotroph adenoma', 'Cushing disease. ACTH is high and still partly responds to negative feedback, so high-dose dexamethasone suppresses it.'],
  ['Adrenal carcinoma', 'ACTH would be low; often with androgen excess.'],
  ['Exogenous glucocorticoid use', 'ACTH would be low, and she takes no medications.'],
  ['Small cell lung cancer making ACTH', 'Ectopic ACTH is high but does not suppress with high-dose dexamethasone.'],
  ['Adrenal adenoma', 'ACTH would be low.'],
  ["Ectopic CRH from a carcinoid tumor", "Ectopic CRH is very rare; a pituitary tumor is far more common and fits suppression of cortisol with high-dose dexamethasone."]
 ],
 a:0,
 x:'Confirm hypercortisolism (urine cortisol, late-night salivary cortisol or low-dose dexamethasone test), then check ACTH. High ACTH means a pituitary or ectopic source; the high-dose test or pituitary MRI and petrosal sinus sampling separates them.',
 k:'Cushing disease (pituitary ACTH adenoma): high ACTH that suppresses with high-dose dexamethasone. Ectopic ACTH does not suppress; adrenal sources have low ACTH.'
},
{
 id:'en5', s:'Endocrine', d:'Pathology',
 q:'A 41-year-old woman comes to the clinic because of episodes of pounding headache, heavy sweating, a racing heartbeat and anxiety that come on suddenly several times a week and last 15–30 minutes. She has lost 4 kg and has had tremors. She works as a nurse manager. She has had no chest pain with exercise. She does not drink coffee, and she has not used cocaine or amphetamines. Her sister had a parathyroid operation. She has had no diarrhea or flushing. Between episodes her blood pressure is about 150/94 mm Hg. During one episode in the clinic it is 220/124 mm Hg and her pulse is 132/min; she is pale and sweating. She takes no medications and does not use stimulants. Her father had a "thyroid cancer" and kidney stones. Fasting glucose is 128 mg/dL. Plasma free metanephrines are 6 times the upper limit of normal. CT shows a 4-cm mass in the right adrenal gland. Surgery is planned.',
 ask:'Before surgery, which drug should be started first?',
 c:[
  ['Hydrochlorothiazide', 'Does not address catecholamine excess.'],
  ['Phenoxybenzamine', 'An irreversible α-blocker given 1–2 weeks before surgery to control blood pressure; β-blockers are added afterward if needed.'],
  ['Spironolactone', 'For aldosterone excess.'],
  ['Octreotide', 'For carcinoid and acromegaly.'],
  ['Propranolol', 'Starting a β-blocker first leaves α1 receptors unopposed, which can cause severe hypertension.'],
  ["Labetalol", "Labetalol has more beta than alpha blockade and can cause a hypertensive crisis if given first; an alpha-blocker must be started first."]
 ],
 a:1,
 x:'Pheochromocytoma is a catecholamine-secreting tumor of adrenal medulla chromaffin cells. It is linked to MEN 2A and 2B, von Hippel-Lindau disease and neurofibromatosis type 1. Histology shows nests of cells (zellballen) staining for chromogranin.',
 k:'Pheochromocytoma: episodic headache, sweating, palpitations and hypertension with high metanephrines. Give an α-blocker (phenoxybenzamine) before any β-blocker.'
},
{
 id:'en6', s:'Endocrine', d:'Genetics',
 q:'A 34-year-old man comes to the clinic because of a hard lump in his neck that he noticed while shaving. He has had watery diarrhea several times a day for 6 months and occasional flushing. He has had episodes of headaches with sweating and palpitations. His father had a thyroid cancer removed at 40 and then had an adrenal tumor; his paternal aunt had a high calcium level that needed parathyroid surgery. He takes no medications. Blood pressure is 152/96 mm Hg. There is a 2.5-cm hard, nontender nodule in the right lobe of the thyroid and a firm lymph node beside it. Serum calcitonin and CEA are very high. Fine-needle aspiration shows spindle-shaped and polygonal cells in a pink, amorphous background that stains with Congo red, and the cells stain for calcitonin.',
 ask:'Which gene is most likely mutated?',
 c:[
  ['VHL', 'Von Hippel-Lindau: hemangioblastomas, renal cell carcinoma, pheochromocytoma.'],
  ['BRAF', 'Papillary thyroid carcinoma.'],
  ['RET', 'MEN 2: medullary thyroid carcinoma, pheochromocytoma, and either hyperparathyroidism (2A) or mucosal neuromas with a marfanoid build (2B). Family members are tested, and carriers have the thyroid removed early.'],
  ['MEN1 (menin)', 'MEN 1: parathyroid, pituitary and pancreatic tumors.'],
  ['APC', 'Familial adenomatous polyposis.'],
  ["NF1", "Neurofibromatosis type 1 raises the risk of pheochromocytoma, but not medullary thyroid cancer, and it causes café-au-lait spots and neurofibromas."]
 ],
 a:2,
 x:'Medullary thyroid carcinoma arises from parafollicular C cells, which make calcitonin. Its stroma contains amyloid made from calcitonin. RET is a receptor tyrosine kinase proto-oncogene.',
 k:'Medullary thyroid carcinoma: C cells, calcitonin, amyloid stroma. With pheochromocytoma it suggests MEN 2 from a RET mutation.'
},
{
 id:'en7', s:'Endocrine', d:'Physiology',
 q:'Researchers studying risk for diabetes enroll three adults who have fasted overnight. Each drinks a solution containing 75 g of glucose, and plasma glucose is measured every 30 minutes for 2 hours; fasting insulin and C-peptide are also measured. Subject 1 is a 30-year-old woman with a normal BMI. Subject 2 is a 52-year-old man with a BMI of 34 and darkened skin folds on his neck. Subject 3 is a 24-year-old woman with a normal BMI who has lost 6 kg over 2 months and has been very thirsty; her sister has Hashimoto thyroiditis and she has positive antibodies against glutamic acid decarboxylase.',
 ex:[
  {"t":"line","title":"Plasma glucose after a 75-g oral glucose load","x":{"label":"Minutes after glucose","min":0,"max":120,"step":30},"y":{"label":"Plasma glucose (mg/dL)","min":50,"max":350,"step":50},"series":[{"name":"Subject 1","pts":[[0,85],[30,140],[60,125],[90,105],[120,95]],"dots":true},{"name":"Subject 2","dash":true,"pts":[[0,112],[30,190],[60,205],[90,185],[120,168]],"dots":true},{"name":"Subject 3","pts":[[0,160],[30,250],[60,300],[90,295],[120,280]],"dots":true}]},
  {"t":"table","title":"Fasting insulin","head":["Subject","Fasting insulin"],"rows":[["1","Normal"],["2","High"],["3","Undetectable; C-peptide undetectable"]]}
 ],
 ask:'Which statement about subject 3 is most accurate?',
 c:[
  ['She is injecting insulin', 'Would give high insulin with low C-peptide.'],
  ['She has insulin resistance with compensatory high insulin', 'That describes subject 2, who has prediabetes (impaired fasting glucose and impaired glucose tolerance).'],
  ['Her results are normal', 'Fasting glucose of 126 mg/dL or more, or 200 or more at 2 hours, is diabetes.'],
  ['She has an absolute lack of insulin from loss of β cells', 'No insulin or C-peptide with high glucose means β cells are gone, as in type 1 diabetes. She is at risk of ketoacidosis.'],
  ['She has an insulinoma', 'Would cause low glucose with high insulin and C-peptide.'],
  ["She is taking a sulfonylurea", "A sulfonylurea raises both insulin and C-peptide; her low C-peptide shows her own β cells make little insulin."]
 ],
 a:3,
 x:'Subject 1 is normal. Subject 2 has a fasting glucose of 100–125 and a 2-hour value of 140–199: prediabetes with insulin resistance. Subject 3 meets diabetes criteria with no insulin or C-peptide, so the cause is β-cell destruction.',
 k:'Diabetes: fasting glucose 126 mg/dL or more, or 2-hour OGTT 200 or more. Absent C-peptide shows no endogenous insulin (type 1); C-peptide also separates injected insulin from insulinoma.'
},
{
 id:'en8', s:'Endocrine', d:'Pathology',
 q:'A 36-year-old woman comes to the clinic because of 4 months of fatigue, weight loss of 6 kg, poor appetite, nausea and dizziness when she stands up. She craves salty chips. Her friends say she looks tanned, though she has not been in the sun. Her periods have become irregular. She has hypothyroidism from Hashimoto thyroiditis and takes levothyroxine. She has no history of tuberculosis and does not take steroids. She works as a high school counselor. She has had no fever, cough or night sweats, and she has not traveled. She has had no headaches or vision changes. She does not smoke or drink alcohol. Her sister has type 1 diabetes. She has had no vomiting. She has had no abdominal pain or diarrhea. She has noticed that her symptoms worsened after a viral illness a month ago. She has not had any recent surgery or head injury. Temperature is 36.8°C, pulse is 104/min and blood pressure is 88/56 mm Hg, falling to 76/48 mm Hg when she stands. Her skin is darker, especially in the creases of her palms, over the knuckles, in a recent scar and on her gums. There are white patches of vitiligo on her hands. Armpit and pubic hair is sparse.',
 labs:[['Sodium','128 mEq/L'], ['Potassium','5.9 mEq/L'], ['Glucose','62 mg/dL'], ['8 AM cortisol','2 µg/dL'], ['ACTH','Very high'], ['BUN','26 mg/dL'], ['Creatinine','1.1 mg/dL'], ['Renin','Very high'], ['21-hydroxylase antibodies','Positive'], ['Cortisol 60 minutes after cosyntropin','3 μg/dL (no rise)']],
 ask:'What is the most common cause of this condition in high-income countries?',
 c:[
  ['Stopping long-term steroids', 'Also lowers ACTH.'],
  ['Tuberculosis of the adrenals', 'The most common cause worldwide.'],
  ['Pituitary tumor', 'Secondary insufficiency: ACTH would be low and there would be no darkening or high potassium.'],
  ['Meningococcal bleeding into the adrenals', 'Waterhouse-Friderichsen syndrome, sudden and severe.'],
  ['Autoimmune destruction of the adrenal cortex', 'Primary adrenal insufficiency (Addison disease). Loss of cortisol and aldosterone causes low sodium, high potassium and low pressure; high ACTH (from POMC, which also makes MSH) darkens skin.'],
  ["Congenital adrenal hyperplasia", "Congenital adrenal hyperplasia usually shows at birth or in childhood with abnormal genitals or early puberty, not in a previously healthy adult."]
 ],
 a:4,
 x:'High potassium and skin darkening separate primary from secondary adrenal insufficiency. Treat with hydrocortisone and fludrocortisone, and increase the dose during illness.',
 k:'Addison disease: autoimmune adrenal destruction, low cortisol and aldosterone, high ACTH with hyperpigmentation, low sodium and high potassium.'
},
{
 id:'en9', s:'Endocrine', d:'Physiology',
 q:'A 52-year-old woman comes to the clinic after passing a kidney stone last month, her second in 3 years. Over the past year she has also felt down and tired, had trouble concentrating, been constipated and been thirsty and urinating often. She has had aching in her bones. She takes no vitamin D, calcium supplements, lithium or thiazide diuretics. Her family has no history of high calcium. She works as a middle school principal and walks for exercise. Her periods stopped at age 50. She drinks two cups of coffee a day and does not smoke. She has had no fever, weight loss or cough. She has had no fractures. Her mother had osteoporosis and a hip fracture at age 80. She has never had neck surgery or radiation to the neck. Vital signs are normal. Examination is normal; no neck mass is felt. A bone density scan shows osteoporosis, worst at the forearm.',
 labs:[['Calcium','11.8 mg/dL'], ['Phosphorus','2.2 mg/dL'], ['PTH','118 pg/mL'], ['24-hour urine calcium','High']],
 ask:'Which cause is most likely?',
 c:[
  ['Parathyroid adenoma', 'Primary hyperparathyroidism, most often a single adenoma. High PTH raises calcium and lowers phosphate (less reabsorbed in the proximal tubule).'],
  ['Vitamin D toxicity', 'Would suppress PTH and raise phosphate.'],
  ['Chronic kidney disease', 'Causes secondary hyperparathyroidism with low or normal calcium and high phosphate.'],
  ['Breast cancer metastases', 'Would suppress PTH.'],
  ['Familial hypocalciuric hypercalcemia', 'Urine calcium would be low.'],
  ["Sarcoidosis making active vitamin D", "Granulomas make calcitriol and raise calcium, but PTH would be suppressed, not high."],
  ["Lithium therapy", "Lithium can raise PTH and calcium, but she takes no lithium."]
 ],
 a:0,
 x:'Symptoms of hypercalcemia: stones, bones, abdominal groans and psychiatric moans. Bone can show osteitis fibrosa cystica. Treat with surgery when symptoms or complications are present.',
 k:'Primary hyperparathyroidism: high calcium, low phosphate, high (not suppressed) PTH, high urine calcium; usually a single adenoma.'
},
{
 id:'hm4', s:'Heme & onc', d:'Pathology',
 q:'Two women come to the same clinic on the same day because of fatigue and shortness of breath with exertion. Patient 1 is a 34-year-old woman with very heavy menstrual periods from uterine fibroids for 2 years; she craves ice and has brittle, spoon-shaped nails. Patient 2 is a 46-year-old woman with rheumatoid arthritis that has been poorly controlled for 3 years; she has swollen, tender hand joints and morning stiffness, and her periods stopped 2 years ago. Neither has blood in her stool or takes NSAIDs regularly. Patient 1 works as a nurse and eats meat several times a week; she has had no weight loss. Patient 2 works as a bookkeeper; she takes hydroxychloroquine and prednisone 5 mg daily, and she has lost 2 kg over 6 months. Neither woman has kidney disease, and neither drinks alcohol heavily. Both have normal-colored stools. Both have pale conjunctivae. Their blood results are shown. Patient 1 has also noticed restless legs at night and has been chewing ice from her freezer daily. Patient 2 has not had fever, night sweats or a change in bowel habits. Her last colonoscopy, 1 year ago, was normal. Neither woman follows a vegetarian diet, has had gastric surgery or has symptoms of celiac disease. Both have normal kidney function.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Patient 1","Patient 2"],"rows":[["Hemoglobin (g/dL)","9.1","9.4"],["MCV (fL)","71","78"],["Serum iron","Low","Low"],["Total iron-binding capacity","High","Low"],["Ferritin","Low","High"],["Clinical setting","Heavy periods","Rheumatoid arthritis"]]}
 ],
 ask:'What mainly causes the anemia in patient 2?',
 c:[
  ['Vitamin B12 deficiency', 'Causes macrocytic anemia.'],
  ['Hepcidin blocking iron release from macrophages and gut absorption', 'Anemia of chronic disease: IL-6 raises hepcidin, which degrades ferroportin and traps iron in storage (high ferritin).'],
  ['Blood loss', 'Patient 1 fits iron deficiency from blood loss.'],
  ['Lead inhibiting heme synthesis', 'Causes basophilic stippling and ringed sideroblasts.'],
  ['Defective globin chain synthesis', 'Thalassemia: iron studies are normal or iron is high.'],
  ["Bone marrow replaced by fibrosis", "Marrow fibrosis causes teardrop cells and a large spleen, not low iron with high ferritin."]
 ],
 a:1,
 x:'Iron deficiency: low iron, high TIBC (more transferrin), low ferritin. Anemia of chronic disease: low iron, low or normal TIBC, high ferritin (an acute-phase reactant). Iron is present but locked away.',
 k:'Anemia of chronic disease: inflammation raises hepcidin, which blocks ferroportin; iron and TIBC are low and ferritin is high.'
},
{
 id:'hm5', s:'Heme & onc', d:'Pathology',
 q:'A 60-year-old woman comes to the clinic because of 6 months of tingling and numbness in her feet that has spread to her fingers, along with unsteadiness that is worst in the dark and when she closes her eyes in the shower. She also feels tired and short of breath on stairs, and her tongue is sore. She has hypothyroidism and patches of vitiligo. She eats meat and does not drink alcohol. She takes levothyroxine and no acid-reducing drugs. Pulse is 98/min. Her conjunctivae are pale and her sclerae slightly yellow. The tongue is smooth, red and shiny. Vibration and position sense are reduced in both feet. The Romberg test is positive. Knee reflexes are brisk, ankle reflexes are absent, and both toes point up when the soles are stroked.',
 labs:[['Hemoglobin','8.9 g/dL'], ['MCV','118 fL'], ['Smear','Hypersegmented neutrophils'], ['Methylmalonic acid','High'], ['Homocysteine','High']],
 ask:'What is the most likely cause?',
 c:[
  ['Alcohol-related liver disease', 'Causes macrocytosis without megaloblastic changes or high methylmalonic acid.'],
  ['Hypothyroidism', 'Mild macrocytosis only.'],
  ['Antibodies against intrinsic factor or parietal cells', 'Pernicious anemia: autoimmune gastritis destroys parietal cells, so vitamin B12 cannot be absorbed in the ileum.'],
  ['Methotrexate', 'Blocks folate metabolism.'],
  ['Low dietary folate', 'Folate deficiency causes megaloblastic anemia but normal methylmalonic acid and no nerve damage.'],
  ["Fish tapeworm infection", "Diphyllobothrium can cause B12 deficiency, but it needs raw freshwater fish, and it does not explain antibodies or atrophic gastritis."]
 ],
 a:2,
 x:'B12 is a cofactor for methylmalonyl-CoA mutase (raised MMA) and methionine synthase (raised homocysteine). Lack of B12 damages the dorsal columns and corticospinal tracts (subacute combined degeneration). Autoimmune disorders such as vitiligo and thyroiditis often coexist.',
 k:'Pernicious anemia: B12 deficiency with high MMA and homocysteine, megaloblastic anemia and subacute combined degeneration of the spinal cord.'
},
{
 id:'hm6', s:'Heme & onc', d:'Pharmacology',
 q:'A 67-year-old man is on day 7 after a total knee replacement. He received IV unfractionated heparin starting on the day of surgery for clot prevention. He had heparin once before, during a heart catheterization 4 years ago. Today his left calf is swollen and painful, and a red, tender skin patch has developed around a heparin injection site. He has no bleeding. He is a retired electrician and was walking without help before surgery. He has had no chest pain or shortness of breath. He has no history of clots, and there is no family history of clots or bleeding. He takes amlodipine for hypertension. He has been walking in the hallway with physical therapy twice a day. His wound looks clean, and he has had no fever. He received IV fluids and cefazolin around the surgery but no other new medicines. His wife says he has had no nosebleeds or blood in his urine. He wears compression stockings. He has not had any recent blood transfusions. His surgical drain was removed on day 2. Temperature is 37.4°C, pulse is 92/min and blood pressure is 134/78 mm Hg. The left calf is 3 cm larger around than the right. Ultrasound shows a clot in the left popliteal vein. His platelet count was 260,000/mm³ before surgery, 248,000/mm³ on day 2 and 95,000/mm³ today. PT and fibrinogen are normal. He has no signs of infection, and he has received no other new drugs.',
 labs:[['Heparin-PF4 antibody (ELISA)','Strongly positive'], ['Serotonin release assay','Positive'], ['D-dimer','High']],
 ask:'What is the mechanism of this complication?',
 c:[
  ['Direct inhibition of platelet production', 'Not how heparin acts.'],
  ['Dilution from IV fluids', 'Would not cause clotting.'],
  ['Antibodies against GPIIb/IIIa', 'Seen in immune thrombocytopenia, which causes bleeding.'],
  ['IgG against heparin-platelet factor 4 complexes activating platelets', 'Heparin-induced thrombocytopenia type 2: antibodies activate platelets, which are then removed, and the activation causes clots.'],
  ['Consumption of platelets by sepsis', 'No signs of infection.'],
  ["Antibodies against platelet glycoprotein Ib-IX", "Antibodies to platelet glycoproteins cause immune thrombocytopenia, which causes bleeding rather than new clots, and has no link to heparin timing."]
 ],
 a:3,
 x:'A platelet fall of more than 50% 5–10 days after starting heparin, with new clots, is HIT. Stop all heparin, including flushes, and give a non-heparin anticoagulant such as argatroban, bivalirudin or fondaparinux.',
 k:'Heparin-induced thrombocytopenia: antibodies to heparin-PF4 activate platelets, lowering the count 5–10 days in and causing clots. Stop heparin; use argatroban.'
},
{
 id:'hm7', s:'Heme & onc', d:'Physiology',
 q:'A 7-year-old boy is brought to the emergency department because his right knee became swollen and very painful after he fell from his bicycle onto grass this afternoon. He has had several similar episodes in the same knee and one in his left elbow. As a toddler he had a large bruise on his forehead after a minor bump, and he bled for a long time after a tooth was pulled. He does not have nosebleeds or bleeding gums. He takes no medications. His mother\'s brother has a "bleeding disorder" and walks with a limp. He is in second grade and plays soccer. He has never had heavy bleeding from his gums or nose. His mother has no bleeding problems, but she bruises easily. His maternal grandfather bled a lot after a tooth was pulled. He has received all his vaccines by intramuscular injection without large bruises after the first one. He takes no aspirin or ibuprofen. His parents say the knee episodes happen after only minor bumps, and each has taken about a week to settle. Temperature is 37.1°C, pulse is 110/min and blood pressure is 104/64 mm Hg. The right knee is warm, tense and swollen, held bent, and painful to move. There are a few large bruises on his legs but no petechiae. His coagulation results are shown.',
 ex:[
  {"t":"pedigree","title":"Family pedigree","people":[{"id":"g1","g":1,"x":2,"sex":"m","a":1},{"id":"g2","g":1,"x":3,"sex":"f"},{"id":"fa","g":2,"x":1,"sex":"m"},{"id":"mo","g":2,"x":2,"sex":"f"},{"id":"un","g":2,"x":3,"sex":"m","a":1},{"id":"pt","g":3,"x":1.5,"sex":"m","a":1,"p":1}],"couples":[{"m":"g1","f":"g2","kids":["mo","un"]},{"m":"fa","f":"mo","kids":["pt"]}]},
  {"t":"table","title":"Coagulation tests","head":["Test","Result","Reference"],"rows":[["Platelets","250,000/mm³","150,000–400,000"],["Bleeding time","Normal",""],["PT","12 s","11–15"],["PTT","62 s","25–40"],["PTT after mixing with normal plasma","33 s",""]]}
 ],
 ask:'Which factor is most likely deficient?',
 c:[
  ['Factor XII', 'Prolongs PTT without causing bleeding.'],
  ['Von Willebrand factor', 'Would prolong the bleeding time and cause mucosal bleeding.'],
  ['Factor VII', 'Would prolong the PT.'],
  ['Fibrinogen', 'Would prolong PT, PTT and thrombin time.'],
  ['Factor VIII', 'Hemophilia A, X-linked recessive: prolonged PTT that corrects with normal plasma, normal PT and platelets, and bleeding into joints and muscles.'],
  ["Factor XIII", "Factor XIII deficiency causes delayed bleeding and poor wound healing, but the PT and PTT are both normal."],
  ["Factor XI", "Factor XI deficiency causes milder bleeding, mainly after surgery, and is not X-linked."]
 ],
 a:4,
 x:'Correction on mixing means a missing factor rather than an inhibitor. Hemophilia B (factor IX) looks the same; factor assays separate them. Treat with factor VIII concentrate or emicizumab; desmopressin helps mild cases.',
 k:'Hemophilia A: X-linked factor VIII deficiency; long PTT that corrects with mixing, normal PT and bleeding time, and joint bleeds.'
},
{
 id:'hm8', s:'Heme & onc', d:'Pathology',
 q:'A 34-year-old woman is brought to the emergency department by her husband because of 2 days of fever, headache, and episodes of confusion and slurred speech that come and go. This morning she noticed purple spots on her legs. She has had no diarrhea. She takes an oral contraceptive. She had a similar but milder episode 2 years ago that resolved after a hospital treatment. She works as an elementary school teacher. She has had no recent travel, tick bites or sick contacts. She has had no nosebleeds or heavy periods. She does not drink alcohol or use drugs. Her urine has been slightly darker for a day. She has had no seizures. Her husband says she was well until 3 days ago. She has not had a recent new medication other than her contraceptive, which she has taken for 5 years. She has had no nausea or abdominal pain. She has no history of lupus or other autoimmune disease. She is not pregnant; her last period was 2 weeks ago. Her husband has not been ill. Temperature is 38.3°C, pulse is 108/min and blood pressure is 148/88 mm Hg. She is pale and her sclerae are slightly yellow. There are petechiae on her legs. She is oriented to person only, with mild weakness of the right hand that improves over an hour.',
 labs:[['Hemoglobin','7.8 g/dL'], ['Platelets','18,000/mm³'], ['Smear','Many schistocytes'], ['LDH','1,450 U/L'], ['Creatinine','1.6 mg/dL'], ['PT and PTT','Normal'], ['Reticulocytes','8%'], ['Haptoglobin','Undetectable'], ['Indirect bilirubin','3.4 mg/dL'], ['Direct Coombs test','Negative'], ['Fibrinogen','Normal'], ['Urinalysis','Blood and protein']],
 ask:'Which deficiency causes her disorder?',
 c:[
  ['ADAMTS13', 'Thrombotic thrombocytopenic purpura: without this protease, very large von Willebrand multimers build up and form platelet clots in small vessels. Usually autoantibodies against ADAMTS13.'],
  ['Factor V Leiden', 'Causes venous clots.'],
  ['Glycoprotein Ib', 'Bernard-Soulier syndrome, with large platelets and bleeding.'],
  ['Protein C', 'Venous clots and warfarin skin necrosis.'],
  ['Antithrombin', 'Causes venous clots, not hemolysis.'],
  ["Antibodies against heparin-platelet factor 4", "Heparin-induced thrombocytopenia causes clots and low platelets, but no hemolysis with schistocytes or kidney injury, and she received no heparin."]
 ],
 a:0,
 x:'Microangiopathic hemolysis (schistocytes, high LDH) with low platelets and normal clotting times separates TTP from DIC. Fever, neurologic and kidney problems can occur. Treat urgently with plasma exchange, steroids and sometimes caplacizumab; platelet transfusion can worsen it.',
 k:'TTP: ADAMTS13 deficiency, schistocytes, low platelets, normal PT and PTT, neurologic and kidney findings. Treat with plasma exchange.'
},
{
 id:'hm9', s:'Heme & onc', d:'Pathology',
 q:'A 29-year-old woman at 37 weeks\' gestation is admitted in labor. Two hours later she develops sudden severe abdominal pain and a rigid, tender uterus, with dark vaginal bleeding. She has used cocaine during the pregnancy. Fetal heart rate drops, and she has an emergency cesarean delivery. During surgery and afterward she bleeds from her IV sites, the incision and her gums, and blood oozes from a urinary catheter. She had little prenatal care. She had a normal blood count at 28 weeks. She has had no fever before labor, and her membranes ruptured 1 hour before the pain began. She has no personal or family history of bleeding problems. She smokes half a pack a day. Temperature is 37.4°C, pulse is 132/min and blood pressure is 84/52 mm Hg. There are bruises and petechiae over her arms and chest. Her coagulation results are shown.',
 ex:[
  {"t":"table","title":"Coagulation tests","head":["Test","Result"],"rows":[["Platelets","42,000/mm³"],["PT","24 s (long)"],["PTT","58 s (long)"],["Fibrinogen","Low"],["D-dimer","Very high"],["Smear","Schistocytes"]]}
 ],
 ask:'What is the underlying process?',
 c:[
  ['Dilution from transfusion', 'Possible, but does not explain the high D-dimer and schistocytes.'],
  ['Widespread activation of clotting that uses up platelets and factors', 'Disseminated intravascular coagulation: tissue factor from the placenta triggers clotting throughout the body, consuming factors and platelets, while fibrinolysis raises D-dimer.'],
  ['Vitamin K deficiency', 'Long PT first, normal platelets and D-dimer.'],
  ['Liver failure', 'Low factors, but D-dimer is usually not this high.'],
  ['Autoantibodies against ADAMTS13', 'TTP: normal PT and PTT.'],
  ["A dilutional loss of factors from blood loss alone", "Bleeding with replacement can dilute factors, but it does not raise D-dimer this high or cause schistocytes."]
 ],
 a:1,
 x:'DIC is triggered by obstetric complications, sepsis, trauma, cancer and acute promyelocytic leukemia. Treat the cause and replace what is missing (platelets, plasma, cryoprecipitate for fibrinogen).',
 k:'DIC: low platelets and fibrinogen, long PT and PTT, high D-dimer and schistocytes; triggers include placental abruption, sepsis and APL.'
},
{
 id:'im2', s:'Immunology', d:'Immunology',
 q:'A 26-year-old woman comes to the clinic because of 3 months of painful, swollen finger joints and wrists, fatigue and low-grade fevers. She has had a red rash across her cheeks and nose that spares the folds beside her nose and worsens in the sun, as well as painless sores on the roof of her mouth. Over 2 weeks her ankles have become swollen and her urine foamy. She takes no medications. Her family is from Jamaica. She works as a hotel receptionist. She has had no recent sore throat or skin infection. She has had hair thinning and two episodes of chest pain that worsened when she lay down. She has had no miscarriages or blood clots. She has had no recent new medications, hair dye or sun lamps. She has never been pregnant. She drinks alcohol rarely. Her mother has hypothyroidism. She has had no seizures or psychiatric symptoms. Temperature is 37.9°C, pulse is 94/min and blood pressure is 152/96 mm Hg. There is a red rash over the cheeks and bridge of the nose, ulcers on the hard palate, and tender swelling of several finger joints and both wrists without deformity. There is a soft friction rub at the left sternal border and pitting edema of both ankles. Urine shows 3+ protein and red cell casts.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["ANA","Positive, 1:1,280"],["Anti-double-stranded DNA","Positive"],["C3 and C4","Low"],["Platelets","92,000/mm³"]]},
  {"t":"audio","title":"Heart sounds","src":"audio/friction-rub.mp3","where":"Stethoscope at the left sternal border, sitting up and leaning forward.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 labs:[['Antinuclear antibodies','Positive, 1:640'], ['Anti-double-stranded DNA','High'], ['C3 and C4','Low'], ['Hemoglobin','10.2 g/dL'], ['Platelets','118,000/mm³'], ['Creatinine','1.4 mg/dL']],
 ask:'What causes her kidney disease?',
 c:[
  ['IgA deposits in the mesangium', 'IgA nephropathy.'],
  ['Amyloid deposits', 'Would cause nephrotic syndrome without red cell casts.'],
  ['Immune complexes deposited in glomeruli', 'Lupus nephritis: complexes of DNA and antibody deposit and activate complement (type III hypersensitivity), lowering C3 and C4.'],
  ['T cells attacking tubular cells', 'Acute interstitial nephritis.'],
  ['Antibodies to glomerular basement membrane collagen', 'Goodpasture syndrome.'],
  ["Complement-activating antibodies against podocyte phospholipase A2 receptor", "Anti-PLA2R antibodies cause primary membranous nephropathy, which causes nephrotic syndrome without the other signs of systemic autoimmune disease."]
 ],
 a:2,
 x:'Systemic lupus erythematosus affects mostly young women. Anti-dsDNA titers track kidney disease activity and are specific; anti-Smith is the most specific antibody. Diffuse proliferative glomerulonephritis is the most common serious form.',
 k:'SLE kidney disease is a type III hypersensitivity: immune complexes in glomeruli with low complement and anti-dsDNA antibodies.'
},
{
 id:'im3', s:'Immunology', d:'Immunology',
 q:'A 2-day-old girl in the newborn nursery has twitching of her arms and face followed by a 30-second seizure. She was born at term after an uncomplicated pregnancy. Her mother is 28, healthy, and took prenatal vitamins only. The parents are not related, and there is no family history of heart disease or seizures. The infant has fed poorly and tired quickly with each feeding. Her blood glucose is 72 mg/dL, and she has no fever. The pregnancy was uncomplicated, and the mother had normal ultrasounds except for a possible heart abnormality noted at 20 weeks that was not followed up. The infant was born by vaginal delivery with Apgar scores of 8 and 9. Her mother says the baby has had no vomiting or diarrhea. She has not received any vaccines yet other than hepatitis B. There are no rashes. The mother\'s own calcium level is normal. Her father has a cleft palate that was repaired in childhood. On examination she has widely spaced eyes, small low-set ears, a small jaw, a short groove above her lip, and an opening in the roof of her mouth. A loud harsh murmur is heard, and she becomes blue when crying. Echocardiography shows a single great artery leaving both ventricles. Serum calcium is 6.4 mg/dL, phosphorus is high, and PTH is undetectable. A chest x-ray shows no thymic shadow. Fluorescence in situ hybridization shows a small deletion on chromosome 22.',
 labs:[['Ionized calcium','Low'], ['Magnesium','2.0 mg/dL'], ['Absolute lymphocyte count','1,200/mm³'], ['CD3+ T cells','Very low'], ['Immunoglobulins','Normal for age (maternal IgG)']],
 ask:'Which infections is she most at risk of?',
 c:[
  ['None; immunity is normal', 'Missing thymus means T-cell deficiency.'],
  ['Encapsulated bacteria from lack of antibodies only', 'X-linked agammaglobulinemia, which starts after 6 months.'],
  ['Catalase-positive organisms from defective phagocyte killing', 'Chronic granulomatous disease.'],
  ['Viral and fungal infections from lack of T cells', 'DiGeorge syndrome: the third and fourth pharyngeal pouches fail to develop, so the thymus and parathyroids are missing. Low T cells allow viral, fungal and Pneumocystis infections.'],
  ['Neisseria from complement deficiency', 'Terminal complement (C5–C9) deficiency.'],
  ["Recurrent Staphylococcus aureus skin infections with high IgE", "High IgE syndrome causes cold skin abscesses and eczema, with normal T-cell numbers."]
 ],
 a:3,
 x:'22q11.2 deletion syndrome: cardiac defects (truncus arteriosus, tetralogy of Fallot), abnormal face, thymic absence, cleft palate and low calcium from missing parathyroids. Severity of the immune defect varies.',
 k:'DiGeorge (22q11.2 deletion): failed third and fourth pharyngeal pouches; no thymus (T-cell deficiency) and no parathyroids (hypocalcemia), plus heart defects.'
},
{
 id:'im4', s:'Immunology', d:'Immunology',
 q:'A 9-month-old boy is brought to the clinic because he has had three middle ear infections and a pneumonia since he was 6 months old. The pneumonia was caused by Streptococcus pneumoniae and needed hospital care. Last month he had giardia diarrhea. He was well for the first 6 months of life. He has received all routine vaccines except rotavirus. His mother\'s brother died of repeated infections as a child. He attends day care 5 days a week. He was born at term after an uncomplicated pregnancy and breastfed until 6 months. He has had no eczema, bloody stools or unusual bleeding. He has no problems with viral infections such as chickenpox. His 4-year-old sister is healthy. He has had no problems with fungal infections or thrush. He has had no unusual reactions to vaccines, including the measles vaccine he has not yet received. His mother has had no unusual infections. He has had no chronic diarrhea apart from the giardia episode. He has not had eczema or low platelets. His growth was at the 40th percentile until 6 months. He is at the 10th percentile for weight. His tonsils are barely visible, and no lymph nodes can be felt in the neck, armpits or groin. Both eardrums are red and bulging. His laboratory results are shown.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["IgG, IgA, IgM","All very low"],["CD19+ B cells","Almost absent"],["CD3+ T cells","Normal"]]}
 ],
 labs:[['IgG','Very low'], ['IgA','Undetectable'], ['IgM','Very low'], ['CD19+ B cells','Absent'], ['CD3+ T cells','Normal'], ['Response to tetanus vaccine','None']],
 ask:'Which gene is most likely mutated?',
 c:[
  ['CD40 ligand', 'Hyper-IgM syndrome: high IgM, low others, with Pneumocystis risk.'],
  ['WAS', 'Wiskott-Aldrich: eczema and low platelets.'],
  ['Adenosine deaminase', 'Severe combined immunodeficiency: T cells also absent.'],
  ['NADPH oxidase', 'Chronic granulomatous disease.'],
  ['BTK (Bruton tyrosine kinase)', 'X-linked agammaglobulinemia: B cells fail to mature past the pre-B stage. Infections begin after maternal IgG fades at about 6 months.'],
  ["RAG1 or RAG2", "RAG defects cause severe combined immunodeficiency with absent T and B cells, not isolated loss of B cells."]
 ],
 a:4,
 x:'Absent B cells, lymphoid tissue and all antibody classes in a boy, with an affected maternal uncle, point to X-linked agammaglobulinemia. Treat with regular IV immunoglobulin. Avoid live vaccines.',
 k:'Bruton (X-linked) agammaglobulinemia: BTK mutation, absent B cells and all immunoglobulins, infections with encapsulated bacteria after 6 months.'
},
{
 id:'im5', s:'Immunology', d:'Pharmacology',
 q:'A 19-year-old man is brought to the emergency department by friends 15 minutes after he ate a cookie at a party that, unknown to him, contained peanuts. He has a known peanut allergy but did not bring his epinephrine autoinjector. Within 10 minutes he developed itchy hives, swelling of his lips and tongue, a hoarse voice, chest tightness and lightheadedness. He has asthma treated with inhaled fluticasone. He is a college sophomore studying biology. He had a similar but milder reaction at age 8. He has not had a recent illness. He takes no β-blockers or other medications besides his inhaler. He drank two beers at the party. He has no other known food or drug allergies. He has had no reaction to any other food he ate at the party. He has no heart disease. His friends gave him an antihistamine pill 10 minutes ago, which has not helped. He weighs 72 kg. He has not lost consciousness. He has used his inhaler twice since the reaction began without relief. His friends brought the cookie wrapper, which lists peanut flour. Temperature is 37.0°C, pulse is 132/min, respirations are 28/min, blood pressure is 74/40 mm Hg and oxygen saturation is 89% on room air. He is anxious and flushed with raised hives over his trunk. His lips and tongue are swollen, and there is inspiratory stridor and diffuse expiratory wheezing.',
 ex:[
  {"t":"audio","title":"Breath sounds","src":"audio/stridor-wheeze.mp3","where":"Stethoscope over the neck and upper chest.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 labs:[['Serum tryptase (drawn on arrival)','High'], ['Glucose','104 mg/dL']],
 ask:'Which drug should be given first, and how does it help?',
 c:[
  ['Intramuscular epinephrine, which constricts blood vessels and opens the airways', 'α1 effects raise blood pressure and reduce swelling; β2 effects relax bronchial smooth muscle and stabilize mast cells.'],
  ['Oral diphenhydramine', 'Treats itching and hives but not shock or airway narrowing.'],
  ['IV famotidine', 'An H2 blocker that adds little in the emergency.'],
  ['Inhaled albuterol', 'Helps wheezing only.'],
  ['IV methylprednisolone', 'Acts over hours.'],
  ["Intravenous fluids alone", "Fluids help low blood pressure but do not stop mast cell mediator release or reverse airway swelling."]
 ],
 a:0,
 x:'Anaphylaxis is a type I hypersensitivity: allergen cross-links IgE on mast cells and basophils, releasing histamine, tryptase and leukotrienes. Serum tryptase may be raised. Patients should carry an epinephrine autoinjector.',
 k:'Anaphylaxis: IgE-mediated mast cell release. Give IM epinephrine first.'
},
{
 id:'im6', s:'Immunology', d:'Immunology',
 q:'A 45-year-old man with kidney failure from IgA nephropathy receives a kidney transplant from a deceased donor. He had two blood transfusions and a failed first kidney transplant 8 years ago. He has been receiving hemodialysis three times a week for 6 years, and his dialysis access works well. He has hypertension treated with amlodipine. He has no history of diabetes or heart disease. He is blood type A, and the donor is blood type A. Because the organ became available urgently, the final crossmatch result was not yet available when surgery began. He received induction with antithymocyte globulin, tacrolimus and steroids. Within 10 minutes of the vascular clamps being removed, the transplanted kidney, initially pink and firm, turns blue, mottled and soft, and produces no urine. A biopsy taken in the operating room shows clots in small arteries and glomerular capillaries with neutrophils lining the vessel walls.',
 ask:'What caused this rejection?',
 c:[
  ['Recipient CD8 T cells recognizing donor MHC class I', 'Acute cellular rejection, over weeks.'],
  ['Preformed antibodies in the recipient against donor antigens', 'Hyperacute rejection: antibodies to ABO or HLA antigens bind endothelium, activate complement and cause clotting in the graft within minutes.'],
  ['Calcineurin inhibitor toxicity', 'Damages kidneys over time.'],
  ['Slow intimal thickening of graft arteries', 'Chronic rejection, over months to years.'],
  ['Donor T cells attacking recipient tissues', 'Graft-versus-host disease, mainly after bone marrow transplants.'],
  ["Recipient CD4 T cells recognizing donor MHC class II over weeks", "Cell-mediated acute rejection takes days to weeks to begin, not minutes after the vessels are joined."]
 ],
 a:1,
 x:'Hyperacute rejection is a type II hypersensitivity and is prevented by crossmatching. The graft must be removed.',
 k:'Hyperacute rejection: preformed recipient antibodies (ABO or HLA) cause graft thrombosis within minutes; prevented by crossmatch.'
},
{
 id:'im7', s:'Immunology', d:'Immunology',
 q:'A 3-year-old boy is brought to the clinic for evaluation of repeated infections. At age 1 he had a skin abscess on his neck that grew Staphylococcus aureus; at 2 he had a liver abscess, also S. aureus; and this year he had pneumonia from Aspergillus. Each infection needed drainage and long courses of antibiotics. He has had no trouble with common colds or viral infections. His mother\'s brother died of a fungal infection as a child. He attends day care. He was born at term, and his vaccinations are up to date, including the BCG vaccine given in his birth country before the family moved. He has had no eczema, bleeding or chronic diarrhea. His older sister is healthy. He has had no problems with his umbilical cord separating after birth. He has not had chronic diarrhea or mouth ulcers. His mother has had mouth sores and skin rashes on sun-exposed skin. His liver abscess needed surgical drainage. He has not had recurrent ear or sinus infections with common bacteria. His growth is at the 10th percentile. There are scars from previous abscesses and enlarged lymph nodes in his neck. His neutrophil count is normal, and immunoglobulin levels are normal. A dihydrorhodamine flow cytometry test is performed on him, his mother and a healthy control. His growth was normal until age 1, and he has had no fevers between infections.',
 ex:[
  {"t":"bar","title":"Dihydrorhodamine (DHR) flow cytometry after neutrophil stimulation","cats":["Healthy control","Patient","Patient's mother"],"series":[{"name":"Neutrophils showing oxidative burst (%)","vals":[98,2,52]}],"y":{"label":"Neutrophils with oxidative burst (%)","min":0,"max":100,"step":20}}
 ],
 labs:[['White cells','12,400/mm³'], ['Neutrophils','7,800/mm³'], ['IgG','High-normal'], ['Dihydrorhodamine test (patient)','No fluorescence after stimulation'], ['Dihydrorhodamine test (mother)','Two populations: normal and absent'], ['Liver abscess culture','Staphylococcus aureus']],
 ask:'Which enzyme is defective?',
 c:[
  ['Lysosomal trafficking regulator', 'Chédiak-Higashi syndrome: albinism and giant granules.'],
  ['Adenosine deaminase', 'Severe combined immunodeficiency.'],
  ['NADPH oxidase', 'Chronic granulomatous disease: neutrophils cannot make superoxide to kill catalase-positive organisms (S. aureus, Aspergillus, Serratia, Burkholderia, Nocardia). The mother\'s half-normal result shows she is an X-linked carrier.'],
  ['Myeloperoxidase', 'Usually mild, with Candida infections; the DHR test is normal.'],
  ['LFA-1 integrin (CD18)', 'Leukocyte adhesion deficiency: very high neutrophil counts and delayed cord separation.'],
  ["Glucose-6-phosphate dehydrogenase in neutrophils", "Severe neutrophil G6PD deficiency can impair killing, but it is very rare and comes with hemolysis."]
 ],
 a:2,
 x:'Catalase-positive organisms break down their own hydrogen peroxide, so neutrophils that cannot make their own reactive oxygen cannot kill them. The test of choice is the DHR flow cytometry assay (older: nitroblue tetrazolium). Prophylaxis uses TMP-SMX and itraconazole; interferon-γ helps.',
 k:'Chronic granulomatous disease: NADPH oxidase defect, infections with catalase-positive organisms, abnormal DHR test; often X-linked.'
},
{
 id:'bs3', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A biotechnology company develops a new blood test for pancreatic cancer that measures a panel of circulating proteins. To evaluate it, researchers enroll 1,000 adults aged 50–80 who were referred for a pancreatic mass or for unexplained weight loss and new diabetes. Each person has the blood test and then a biopsy or surgical specimen, which serves as the reference standard. Pathologists reading the biopsies do not know the blood test results. The results are shown.',
 ex:[
  {"t":"table","title":"Results","head":["","Cancer on biopsy","No cancer on biopsy"],"rows":[["Test positive","90","45"],["Test negative","10","855"]]}
 ],
 ask:'What is the specificity of the test?',
 c:[
  ['99%', 'That is the negative predictive value: 855/(855 + 10), about 98.8%.'],
  ['67%', 'That is the positive predictive value: 90/(90 + 45).'],
  ['90%', 'That is the sensitivity: 90/(90 + 10).'],
  ['95%', 'Specificity = true negatives/(true negatives + false positives) = 855/(855 + 45) = 95%.'],
  ['10%', 'That is the false-negative rate.'],
  ["33%", "This is the false-positive rate among people with a positive test (1 minus the positive predictive value), not specificity."]
 ],
 a:3,
 x:'Sensitivity is about people with the disease (how many test positive); specificity is about people without it (how many test negative). A highly specific test rules a disease in when positive (SpPIn); a highly sensitive test rules it out when negative (SnNOut).',
 k:'Specificity = TN/(TN + FP). Sensitivity = TP/(TP + FN). Predictive values depend on prevalence; sensitivity and specificity do not.'
},
{
 id:'bs4', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators run a double-blind, placebo-controlled randomized trial of a new drug that lowers lipoprotein(a). They enroll 2,000 adults aged 55–75 who have diabetes or a previous heart attack and an LDL already below 100 mg/dL on statins. Participants are randomly assigned 1:1 to monthly injections of the drug or placebo and followed for 5 years. The primary outcome is the first heart attack or stroke. Fewer than 2% of participants are lost to follow-up, and the analysis is by intention to treat.',
 ex:[
  {"t":"bar","title":"Heart attack or stroke within 5 years","cats":["Placebo (n = 1,000)","New drug (n = 1,000)"],"series":[{"name":"Events (%)","vals":[10,6]}],"y":{"label":"Patients with an event (%)","min":0,"max":12,"step":2}}
 ],
 ask:'How many patients must be treated for 5 years to prevent one event?',
 c:[
  ['40', 'That is the relative risk reduction expressed as a percent.'],
  ['4', 'That is the absolute risk reduction in percentage points, not the NNT.'],
  ['17', 'Results from dividing by the treated group rate (1/0.06).'],
  ['10', 'Results from using the control rate alone.'],
  ['25', 'Absolute risk reduction = 10% − 6% = 4% = 0.04. Number needed to treat = 1/0.04 = 25.'],
  ["0.6", "This is the relative risk (6% divided by 10%), not the number needed to treat."]
 ],
 a:4,
 x:'Relative risk = 0.06/0.10 = 0.6, so the relative risk reduction is 40%. Absolute risk reduction is 4 percentage points. Number needed to treat = 1/ARR. A relative reduction can sound large even when the absolute benefit is small.',
 k:'Number needed to treat = 1/absolute risk reduction. Relative risk reduction = 1 − relative risk.'
},
{
 id:'bs5', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Epidemiologists want to know whether working with aniline dyes raises the risk of bladder cancer. They identify 200 people with newly diagnosed bladder cancer from hospital records in an industrial region and 400 people without bladder cancer from the same hospitals\' outpatient clinics, matched for age, sex and smoking status. Trained interviewers ask every participant about their jobs over their lifetime and whether they worked with dyes. The results are shown.',
 ex:[
  {"t":"table","title":"Exposure to aniline dyes","head":["","Bladder cancer","No bladder cancer"],"rows":[["Exposed","60","40"],["Not exposed","140","360"]]}
 ],
 ask:'Which measure of association should be reported, and what is its value?',
 c:[
  ['Odds ratio of about 3.9', 'OR = (a × d)/(b × c) = (60 × 360)/(40 × 140) = 21,600/5,600 ≈ 3.9.'],
  ['Attributable risk of 30%', 'Also needs incidence.'],
  ['Odds ratio of about 0.26', 'The inverse, from mixing up the cells.'],
  ['Prevalence ratio of 1.5', 'Not the right measure for this design.'],
  ['Relative risk of 3.0', 'Relative risk needs incidence, which a case-control study cannot measure.'],
  ["Hazard ratio of 3.0", "A hazard ratio needs follow-up time to events, which a case-control design does not provide."]
 ],
 a:0,
 x:'This is a case-control study: people are chosen by outcome and asked about past exposure. It is efficient for rare diseases but prone to recall bias. The odds ratio approximates the relative risk when the disease is rare.',
 k:'Case-control studies report odds ratios: OR = ad/bc. Cohort studies and trials report relative risk.'
},
{
 id:'bs6', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A country introduces a low-dose CT screening program for lung cancer in adults who smoke heavily. Ten years later, health officials compare outcomes with the 10 years before the program. Cancers are now found at an average of 2.5 years earlier than before. Five-year survival measured from the date of diagnosis has risen from 15% to 30%. However, the age-adjusted number of lung cancer deaths per 100,000 people in the screened age group has not changed, and smoking rates were stable over both periods.',
 ask:'Which bias best explains the apparent improvement?',
 c:[
  ['Recall bias', 'Applies to questions about past exposures.'],
  ['Lead-time bias', 'Screening finds the cancer earlier, so survival is measured from an earlier starting point even though death occurs at the same time.'],
  ['Confounding', 'A third variable linked to both exposure and outcome.'],
  ['Selection bias', 'Not supported here, since the whole population was compared.'],
  ['Observer bias', 'Arises when outcome assessors know group assignment.'],
  ["Length-time bias", "Length-time bias comes from screening finding slow-growing disease more often; here the gain comes only from earlier diagnosis of the same tumors."]
 ],
 a:1,
 x:'Survival from diagnosis can rise without anyone living longer. Comparing mortality rates in the whole population, ideally in a randomized trial, avoids lead-time bias. Length-time bias, a related problem, means screening picks up slower-growing tumors.',
 k:'Lead-time bias: earlier diagnosis lengthens measured survival without delaying death. Use mortality rates to judge screening.'
},
{
 id:'bs7', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A university group runs a randomized trial of a new non-opioid pain drug after knee surgery. They enroll 40 patients (20 per group), based on what they could recruit in 6 months, without a sample size calculation. The average pain score is 1.2 points lower (on a 10-point scale) with the drug than with placebo, but the difference is not statistically significant (p = 0.18). A pharmaceutical company then runs a larger trial of 600 patients with the same design and finds the drug lowers the pain score by 1.1 points (p < 0.001). Experts agree a 1-point difference matters to patients.',
 ask:'Which best describes the first trial?',
 c:[
  ['It proved the drug does not work', 'Failing to reject the null hypothesis is not proof of no effect.'],
  ['It had too high a specificity', 'Specificity describes tests, not trials.'],
  ['It probably made a type II error because of low power', 'With a small sample, the study failed to detect a real effect.'],
  ['Its p-value was too low', 'A p-value of 0.18 is above the usual 0.05 cutoff.'],
  ['It made a type I error', 'A type I error is finding an effect that is not there.'],
  ["It showed confounding by indication", "Confounding by indication affects observational studies; in a randomized trial, the groups are balanced by chance."]
 ],
 a:2,
 x:'Power = 1 − β, the chance of detecting a real effect. It rises with sample size, effect size and a higher α. Calculating sample size before a study keeps power at about 80% or more.',
 k:'Type II error (β): missing a real effect, usually from too small a sample. Power = 1 − β.'
},
{
 id:'bs8', s:'Ethics & communication', d:'Ethics',
 q:'A 17-year-old girl comes to the clinic alone and asks for a prescription for oral contraceptives. She has had one sexual partner, her boyfriend of 6 months who is 18, and they use condoms most of the time. She says the relationship is consensual and she feels safe. She is a high school junior, plays on the softball team and works part-time at a grocery store. She has a learner\'s permit for driving. She has had no symptoms of sexually transmitted infections and was screened for chlamydia and gonorrhea 4 months ago with negative results. She completed the HPV vaccine series at age 12. She asks that her parents not be told because they would be very upset; her mother is the person who usually brings her to appointments and is listed on her insurance. She has no history of blood clots, migraines with aura or high blood pressure, and she does not smoke. Her mother called the clinic last week to ask whether her daughter had been seen. The physician has seen the patient yearly since age 12 and knows her family well. She works part-time for 12 hours a week. She has had no symptoms of depression. She is in good health and takes no medications. She asks whether her insurance statement will show the prescription. Blood pressure is 112/70 mm Hg. A urine pregnancy test is negative. She lives in a state that follows standard US rules on minors\' consent.',
 labs:[['Urine chlamydia and gonorrhea test','Sent today']],
 ask:'What should the doctor do?',
 c:[
  ['Tell her parents but prescribe the pill', 'Breaks confidentiality without a safety reason.'],
  ['Refuse because she is a minor', 'Would deny appropriate care.'],
  ['Refer her to an ethics committee', 'Not necessary for routine care.'],
  ['Prescribe the contraceptive and keep her visit confidential', 'In most US states, minors can consent to contraception, sexually transmitted infection care and prenatal care without a parent, and their privacy should be protected.'],
  ['Require a parent\'s consent first', 'Not needed for contraception in most states.'],
  ["Prescribe the contraceptive but tell her parents if she has side effects", "Confidentiality covers the whole service; promising to tell parents would break it without a safety reason."]
 ],
 a:3,
 x:'The doctor can encourage her to talk with her parents but should not require it. Confidentiality can be broken when there is a serious risk to the patient or others, such as suspected abuse or a plan for suicide.',
 k:'Minors can consent to contraception, STI treatment, prenatal care and substance use treatment without parental consent; protect their confidentiality.'
},
{
 id:'ph1', s:'General principles', d:'Pharmacology',
 q:'In a pharmacology laboratory, a strip of guinea pig ileum is suspended in an oxygenated bath and attached to a force transducer. Increasing concentrations of acetylcholine are added and the contraction is recorded as a percentage of the maximum. The bath is washed, and the experiment is repeated twice more: once after adding a fixed concentration of drug X and once after adding a fixed concentration of drug Y. Each drug is left in the bath for 30 minutes before acetylcholine is added. When the bath is later washed repeatedly, the response to acetylcholine fully returns after drug X but not after drug Y.',
 ex:[
  {"t":"line","title":"Contraction of ileum vs acetylcholine concentration","x":{"label":"log [acetylcholine] (M)","min":-9,"max":-3,"step":1},"y":{"label":"Contraction (% of maximum)","min":0,"max":100,"step":20},"series":[{"name":"Acetylcholine alone","pts":[[-9,2],[-8,10],[-7.5,25],[-7,50],[-6.5,75],[-6,90],[-5,99],[-4,100],[-3,100]]},{"name":"With drug X","dash":true,"pts":[[-9,0],[-7,3],[-6,10],[-5.5,25],[-5,50],[-4.5,75],[-4,90],[-3,99]]},{"name":"With drug Y","pts":[[-9,1],[-8,5],[-7.5,12],[-7,25],[-6.5,38],[-6,45],[-5,49],[-4,50],[-3,50]]}]}
 ],
 ask:'Which drug could act like drug X?',
 c:[
  ['Phenoxybenzamine', 'An irreversible α antagonist; irreversible antagonists lower the maximum response, like drug Y.'],
  ['A partial agonist', 'Would lower the maximum effect on its own.'],
  ['Bethanechol', 'A muscarinic agonist.'],
  ['Pyridostigmine', 'Blocks acetylcholinesterase, which would shift the curve left.'],
  ['Atropine', 'A competitive (reversible) muscarinic antagonist: the curve shifts right (higher EC50) and enough acetylcholine still reaches the full response.'],
  ["Propranolol", "Propranolol blocks β receptors and would slow the heart, but it would not block the response to acetylcholine in this experiment."]
 ],
 a:4,
 x:'A competitive antagonist increases EC50 without changing efficacy (Emax). A noncompetitive or irreversible antagonist lowers Emax (drug Y). Potency is shown by EC50; efficacy by the maximum response.',
 k:'Competitive antagonists shift the dose-response curve right with the same maximum; noncompetitive antagonists lower the maximum.'
},
{
 id:'ph2', s:'General principles', d:'Pharmacology',
 q:'In a phase 1 study, a healthy 70-kg volunteer receives a single IV bolus of 640 mg of a new antibiotic over 1 minute. Blood is sampled at intervals over 24 hours and plasma drug concentrations are measured. The drug distributes quickly, is not bound to plasma proteins and is eliminated by the kidneys. The concentrations are shown.',
 ex:[
  {"t":"line","title":"Plasma drug concentration after an IV dose","x":{"label":"Hours after dose","min":0,"max":24,"step":4},"y":{"label":"Plasma concentration (mg/L)","min":0,"max":40,"step":10},"series":[{"name":"Drug","dots":true,"pts":[[0,32],[2,26.9],[4,22.6],[6,19],[8,16],[12,11.3],[16,8],[20,5.7],[24,4]]}]}
 ],
 ask:'What are this drug\'s half-life and volume of distribution?',
 c:[
  ['Half-life 8 hours; volume of distribution 20 L', 'Concentration halves from 32 to 16 mg/L in 8 hours. Vd = dose/initial concentration = 640 mg/32 mg/L = 20 L.'],
  ['Half-life 4 hours; volume of distribution 20 L', 'At 4 hours the level is about 22.6, not 16.'],
  ['Half-life 12 hours; volume of distribution 20 L', 'At 12 hours it is 11.3, which is less than half.'],
  ['Half-life 8 hours; volume of distribution 40 L', 'Would need an initial concentration of 16 mg/L.'],
  ['Half-life 16 hours; volume of distribution 10 L', 'Doesn\'t fit the curve or the calculation.'],
  ["Half-life 8 hours; volume of distribution 2 L", "A 2 L volume would give a starting concentration ten times higher than measured."]
 ],
 a:0,
 x:'The curve falls by the same fraction per unit time: first-order elimination. Clearance = 0.693 × Vd/half-life = 0.693 × 20/8 ≈ 1.7 L/h. With repeated dosing, steady state is reached after about 4–5 half-lives (here about 32–40 hours).',
 k:'Vd = dose/initial plasma concentration. Half-life is the time for the level to halve. Steady state takes about 4–5 half-lives.'
},
{
 id:'bc2', s:'Biochem & genetics', d:'Biochemistry',
 q:'A biochemist studies a purified enzyme from human liver that converts a substrate S into product. The reaction rate is measured at several substrate concentrations with enzyme concentration held constant. The experiment is repeated with a fixed concentration of a drug that is structurally similar to S. The data are plotted as a double-reciprocal (Lineweaver-Burk) plot.',
 ex:[
  {"t":"line","title":"Lineweaver-Burk plot","x":{"label":"1/[S] (1/mM)","min":-2,"max":4,"step":1},"y":{"label":"1/V (min/µmol)","min":0,"max":3,"step":0.5},"series":[{"name":"No inhibitor","pts":[[-2,0],[0,0.5],[4,1.5]]},{"name":"With inhibitor","dash":true,"pts":[[-1,0],[0,0.5],[4,2.5]]}]}
 ],
 ask:'Which statement about the inhibitor is correct?',
 c:[
  ['It lowers both Km and Vmax', 'Uncompetitive inhibition: parallel lines.'],
  ['It raises Km without changing Vmax', 'The y-intercept (1/Vmax) is unchanged and the x-intercept (−1/Km) moves toward zero: competitive inhibition. High substrate can overcome it.'],
  ['It lowers Vmax without changing Km', 'That would raise the y-intercept with the same x-intercept (noncompetitive).'],
  ['It binds irreversibly to the active site', 'Would lower Vmax.'],
  ['It acts as an allosteric activator', 'Would lower Km or raise Vmax.'],
  ["It lowers Km and raises Vmax", "No inhibitor raises Vmax; that pattern does not occur."]
 ],
 a:1,
 x:'Without inhibitor, −1/Km = −2, so Km = 0.5 mM; with inhibitor −1/Km = −1, so Km = 1 mM. Vmax = 1/0.5 = 2 µmol/min in both. Competitive inhibitors look like the substrate (for example methotrexate and dihydrofolate).',
 k:'Competitive inhibitors raise Km, leave Vmax unchanged, and their Lineweaver-Burk lines cross at the y-axis.'
},
{
 id:'bc3', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 2-year-old boy is brought to the clinic because he bites his lips and fingers so badly that he has open sores, and his parents have padded his crib. He also has writhing, twisting movements of his arms and legs and still cannot sit without support. He seemed normal until about 6 months of age. He was born at term after an uncomplicated pregnancy. His newborn screening was normal. He has had no seizures. His vaccinations are up to date, and his hearing test was normal. His parents are healthy and not related, and his older sister is developing normally. His parents have seen orange, sand-like crystals in his diapers. His mother\'s brother had a similar condition. He takes no medications. Vital signs are normal. There are healing wounds on his lower lip and fingertips. Muscle tone is increased with brisk reflexes and slow, writhing movements. Serum uric acid is 11.8 mg/dL, and the urine uric acid-to-creatinine ratio is very high.',
 ask:'Which enzyme is deficient?',
 c:[
  ['Phenylalanine hydroxylase', 'PKU: intellectual disability and musty odor.'],
  ['Xanthine oxidase', 'Deficiency would lower uric acid.'],
  ['Hypoxanthine-guanine phosphoribosyltransferase (HGPRT)', 'Lesch-Nyhan syndrome, X-linked recessive: purines cannot be salvaged, so de novo synthesis and uric acid rise, causing gout, self-injury and dystonia.'],
  ['Ornithine transcarbamylase', 'High ammonia and orotic acid.'],
  ['Adenosine deaminase', 'Causes severe combined immunodeficiency.'],
  ["Adenylosuccinate lyase", "Adenylosuccinate lyase deficiency causes autism and seizures, but not high uric acid or self-biting."]
 ],
 a:2,
 x:'HGPRT converts hypoxanthine and guanine back into nucleotides. Without it, PRPP builds up and drives purine synthesis, and the excess purines become uric acid. Allopurinol lowers uric acid but does not prevent the neurologic disease.',
 k:'Lesch-Nyhan syndrome: X-linked HGPRT deficiency; hyperuricemia, self-mutilation, dystonia and intellectual disability.'
},
{
 id:'bc4', s:'Biochem & genetics', d:'Genetics',
 q:'A couple comes to a genetics clinic before planning another pregnancy. Their 3-year-old daughter has phenylketonuria found on newborn screening; she follows a special diet and is developing normally. The mother is 31 years old, works as a pharmacist and takes a prenatal vitamin. The father is 34 and works as an electrician. The mother has had one previous miscarriage at 8 weeks. Both parents are of Irish descent. They have no other children together. Neither parent has the disease, and both have normal phenylalanine levels. They are not related to each other. There is no other family history of metabolic disease. The father has a son from a previous relationship who is healthy. The couple\'s daughter was confirmed to have two disease-causing variants in the phenylalanine hydroxylase gene, one inherited from each parent.',
 ex:[
  {"t":"pedigree","title":"Family pedigree","people":[{"id":"ex","g":1,"x":1,"sex":"f"},{"id":"fa","g":1,"x":2,"sex":"m"},{"id":"mo","g":1,"x":3,"sex":"f"},{"id":"hb","g":2,"x":1.5,"sex":"m"},{"id":"da","g":2,"x":2.5,"sex":"f","a":1,"p":1}],"couples":[{"m":"fa","f":"ex","kids":["hb"]},{"m":"fa","f":"mo","kids":["da"]}]}
 ],
 ask:'What is the chance their next child will be affected?',
 c:[
  ['1 in 8', 'Not correct for two carriers.'],
  ['2 in 3', 'The chance that an unaffected sibling is a carrier.'],
  ['Nearly zero', 'The risk is the same in every pregnancy.'],
  ['1 in 4', 'Both parents must be carriers of this autosomal recessive disease, so each child has a 25% risk.'],
  ['1 in 2', 'Autosomal dominant pattern, which does not fit unaffected parents.'],
  ["1 in 16", "This would apply if each parent had a 1 in 4 chance of passing the variant; carriers pass it half the time."]
 ],
 a:3,
 x:'PKU is from deficient phenylalanine hydroxylase (or its cofactor tetrahydrobiopterin). Phenylalanine builds up and tyrosine becomes essential. Newborn screening and a low-phenylalanine diet prevent intellectual disability. Avoid aspartame.',
 k:'Two carrier parents of an autosomal recessive disease: 1 in 4 chance per child of being affected; an unaffected sibling has a 2 in 3 chance of being a carrier.'
},
{
 id:'bc5', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 25-year-old woman of Ashkenazi Jewish descent comes to the clinic because of fatigue, easy bruising, nosebleeds and episodes of severe bone pain in her thighs for 2 years. She feels full after eating small amounts. She has no neurologic symptoms. Her cousin has a similar condition. She works as a graduate student in chemistry. She has had no fever, night sweats or weight loss. She has had no jaundice. She does not drink alcohol. Her parents are not related, but both families come from the same small region. She had normal development and has normal school performance. Temperature is 36.9°C. She has bruises on her arms and legs. The spleen is very large, reaching the pelvis, and the liver is enlarged. Hemoglobin is 9.8 g/dL, white cells 3,200/mm³ and platelets 54,000/mm³. An x-ray of the femur shows widening of the lower end in a flask shape. Bone marrow biopsy shows large macrophages with cytoplasm that looks like crinkled tissue paper.',
 ask:'Which substance builds up in her cells?',
 c:[
  ['Galactocerebroside', 'Krabbe disease: globoid cells and nerve damage.'],
  ['GM2 ganglioside', 'Tay-Sachs: cherry-red spot, no organ enlargement.'],
  ['Dermatan and heparan sulfate', 'Hurler and Hunter syndromes.'],
  ['Sphingomyelin', 'Niemann-Pick disease: foam cells, a cherry-red spot, infancy onset.'],
  ['Glucocerebroside', 'Gaucher disease: β-glucocerebrosidase deficiency, the most common lysosomal storage disease. Treated with enzyme replacement.'],
  ["Ceramide trihexoside", "Ceramide trihexoside builds up in Fabry disease, causing pain in the hands and feet and kidney disease, not a large spleen and bone crises."],
  ["Sulfatide", "Sulfatides build up in metachromatic leukodystrophy, which affects nerves and white matter, not the spleen and bones."]
 ],
 a:4,
 x:'Gaucher cells are lipid-laden macrophages. Features include hepatosplenomegaly, low blood counts, bone pain, avascular necrosis of the femur and an Erlenmeyer flask deformity of the distal femur.',
 k:'Gaucher disease: glucocerebrosidase deficiency, hepatosplenomegaly, bone crises, and tissue-paper macrophages.'
},
{
 id:'gi3', s:'Gastrointestinal', d:'Physiology',
 q:'In a study of digestive physiology, healthy volunteers swallow a tube that collects duodenal fluid, and a gallbladder ultrasound is done. On the control day each volunteer eats a standard high-fat, high-protein meal, and gallbladder emptying and pancreatic secretions are measured over 2 hours. On a second day, the same volunteers receive an oral drug 1 hour before the same meal. The drug blocks a receptor found on gallbladder smooth muscle and pancreatic acinar cells. The results are shown.',
 ex:[
  {"t":"bar","title":"Response to a fatty meal (% of control)","cats":["Gallbladder contraction","Pancreatic enzyme output","Pancreatic bicarbonate output"],"series":[{"name":"Control","vals":[100,100,100]},{"name":"With drug","vals":[18,25,92]}],"y":{"label":"Response (% of control)","min":0,"max":120,"step":20}}
 ],
 ask:'Which hormone\'s receptor does the drug most likely block?',
 c:[
  ['Cholecystokinin', 'Made by I cells in the duodenum in response to fat and protein; contracts the gallbladder and stimulates pancreatic enzymes.'],
  ['Secretin', 'Mainly drives pancreatic bicarbonate, which barely changed.'],
  ['Gastrin', 'Stimulates stomach acid.'],
  ['Motilin', 'Drives fasting gut contractions.'],
  ['Somatostatin', 'Inhibits secretion broadly; blocking it would increase responses.'],
  ["Ghrelin", "Ghrelin stimulates hunger and is not released by fat in the small bowel."]
 ],
 a:0,
 x:'CCK also relaxes the sphincter of Oddi and slows gastric emptying. Secretin from S cells responds to acid in the duodenum and stimulates bicarbonate. Glucose-dependent insulinotropic peptide (GIP) from K cells raises insulin.',
 k:'Cholecystokinin (I cells) responds to fat and protein: contracts the gallbladder and stimulates pancreatic enzymes. Secretin stimulates bicarbonate.'
},
{
 id:'ne5', s:'Neurology', d:'Physiology',
 q:'In a neurophysiology experiment, a squid giant axon is placed in seawater and impaled with a recording electrode. A brief stimulus is applied at 1 ms, and an action potential is recorded. A toxin isolated from a marine organism is then added to the bath and the stimulus is repeated. Resting membrane potential is unchanged by the toxin. The recordings before and after the toxin are shown.',
 ex:[
  {"t":"line","title":"Membrane potential after a stimulus at 1 ms","x":{"label":"Time (ms)","min":0,"max":8,"step":1},"y":{"label":"Membrane potential (mV)","min":-90,"max":40,"step":20},"series":[{"name":"Before toxin","pts":[[0,-70],[1,-70],[1.2,-55],[1.5,30],[1.8,10],[2.3,-60],[2.8,-80],[4,-74],[5,-70],[8,-70]]},{"name":"After toxin","dash":true,"pts":[[0,-70],[1,-70],[1.2,-55],[1.5,30],[2,25],[3,15],[4,5],[5,-10],[6,-35],[7,-55],[8,-65]]}]}
 ],
 ask:'Which channel does the toxin most likely block?',
 c:[
  ['Ligand-gated chloride channels', 'Would affect inhibitory input, not the action potential shape.'],
  ['Voltage-gated potassium channels', 'Delayed rectifier K+ channels repolarize the cell. Blocking them (as with tetraethylammonium) prolongs the action potential and removes the after-hyperpolarization.'],
  ['Voltage-gated sodium channels', 'Blocking them (as with tetrodotoxin) would prevent the upstroke entirely.'],
  ['Voltage-gated calcium channels', 'Mainly trigger release at terminals.'],
  ['Na+/K+-ATPase', 'Acts slowly to maintain gradients, not repolarization.'],
  ["Ligand-gated nicotinic acetylcholine receptors", "Blocking nicotinic receptors would cause weakness without the prolonged action potentials seen here."]
 ],
 a:1,
 x:'The upstroke is unchanged (sodium channels work), but repolarization is slow and there is no undershoot below resting potential. Potassium efflux through delayed rectifier channels normally causes both.',
 k:'Sodium influx makes the action potential upstroke; potassium efflux repolarizes and causes the after-hyperpolarization. Potassium channel blockers prolong the action potential.'
},
{
 id:'gi4', s:'Gastrointestinal', d:'Microbiology',
 q:'A 44-year-old man comes to the clinic because of 2 months of burning pain in his upper abdomen. The pain comes 2–3 hours after meals and wakes him at night around 2 AM, and eating or taking an antacid relieves it. He has gained 2 kg. He has had no vomiting, black stools or trouble swallowing. He grew up in Guatemala and moved to the US 10 years ago. He takes no NSAIDs or aspirin, does not smoke and drinks alcohol rarely. He works as a restaurant cook and lives with his wife and two children. His father had \'stomach ulcers\'. He has tried over-the-counter antacids for a month, which help for a few hours. He has never had an endoscopy. He has had no fever, jaundice or weight loss. He drinks two cups of coffee a day. He has had no change in bowel habits. He takes no herbal remedies. Temperature is 36.8°C, pulse is 76/min and blood pressure is 124/78 mm Hg. There is mild tenderness in the upper abdomen without guarding. Stool is negative for blood. Hemoglobin is normal. Upper endoscopy shows a 1-cm clean-based ulcer in the first part of the duodenum. Biopsies of the stomach antrum show chronic inflammation with curved, rod-shaped organisms on the surface of the mucosa. A breath test after he drinks labeled urea shows labeled carbon dioxide.',
 labs:[['Hemoglobin','14.6 g/dL'], ['Mean corpuscular volume','88 fL'], ['Calcium','9.4 mg/dL'], ['Fasting gastrin','Normal'], ['Lipase','Normal']],
 ask:'Which enzyme of the organism most directly allows it to survive in the stomach?',
 c:[
  ['β-lactamase', 'Breaks down penicillins; not needed to survive acid.'],
  ['Catalase', 'Many bacteria make it, including H. pylori, but it protects against hydrogen peroxide from immune cells, not stomach acid.'],
  ['Urease', 'Breaks urea into ammonia and carbon dioxide; the ammonia buffers acid around the bacterium. The same reaction is the basis of the urea breath test and the rapid urease test on biopsies.'],
  ['IgA protease', 'Used by Neisseria, Haemophilus and Streptococcus pneumoniae to colonize mucosa.'],
  ['Coagulase', 'A virulence factor of Staphylococcus aureus.'],
  ["Flagella alone", "Flagella help it swim through mucus, but without urease the bacteria cannot survive the acid long enough to reach the lining."]
 ],
 a:2,
 x:'Pain that improves with eating and wakes him at night fits a duodenal ulcer, and the biopsy and breath test show Helicobacter pylori, a curved, flagellated gram-negative rod. It causes most duodenal ulcers by increasing gastrin and acid output. It also raises the risk of gastric adenocarcinoma and MALT lymphoma. Treat with a proton pump inhibitor plus antibiotics (for example bismuth quadruple therapy), then confirm eradication.',
 k:'H. pylori survives stomach acid using urease, which makes ammonia; urease is the basis of the urea breath test. It causes most duodenal ulcers.'
},
{
 id:'gi5', s:'Gastrointestinal', d:'Pathology',
 q:'A 24-year-old woman comes to the clinic because of 8 months of crampy pain in her right lower abdomen, diarrhea 4–5 times a day without blood, and a 7-kg weight loss. She has had painful sores in her mouth and a painful opening near her anus that drains pus. She smokes half a pack a day. She takes no medications. She works as a dental hygienist. She has had joint pain in her knees and ankles during flares. Her cousin has \'colitis\'. She has not traveled recently and has not taken antibiotics in the past year. She has no eye pain or rash on her shins. She has had no blood in her stool. She has no history of tuberculosis exposure, and an interferon-gamma release assay was negative last year. Temperature is 37.8°C, pulse is 92/min and blood pressure is 108/68 mm Hg. There are shallow ulcers inside her lower lip. A tender, sausage-shaped mass is felt in the right lower abdomen. There is a draining tract next to the anus. Colonoscopy shows a normal rectum, scattered deep linear ulcers with a cobblestone pattern in the cecum and terminal ileum, and normal mucosa in between. Biopsies show inflammation through the full thickness of the bowel wall and noncaseating granulomas. CT shows thickening of the last 40 cm of the ileum.',
 labs:[['Hemoglobin','10.8 g/dL'], ['Mean corpuscular volume','84 fL'], ['Albumin','3.0 g/dL'], ['CRP','6.8 mg/dL'], ['Fecal calprotectin','High'], ['Stool studies','No pathogens, C. difficile negative']],
 ask:'If her disease continues in its current location, which laboratory abnormality is most likely to develop?',
 c:[
  ['Positive p-ANCA with a high alkaline phosphatase', 'Suggests primary sclerosing cholangitis, which is much more common with ulcerative colitis.'],
  ['Low serum iron from duodenal loss', 'Iron is absorbed in the duodenum, which is not affected here.'],
  ['Low folate as the main deficiency', 'Folate is absorbed mostly in the jejunum.'],
  ['Low vitamin B12 with high methylmalonic acid', 'The terminal ileum absorbs vitamin B12 bound to intrinsic factor. Inflammation or resection there causes B12 deficiency and megaloblastic anemia.'],
  ['High serum gastrin', 'Seen with gastrinomas, PPI use or atrophic gastritis.'],
  ["Low vitamin A from bile loss", "Bile acid loss can lower fat-soluble vitamins, but the ileal disease first causes B12 deficiency."]
 ],
 a:3,
 x:'Skip lesions, cobblestoning, full-thickness inflammation, noncaseating granulomas, fistulas and mouth ulcers make this Crohn disease, which is worsened by smoking. Ileal disease also disrupts bile acid reabsorption, causing fat malabsorption, gallstones and calcium oxalate kidney stones.',
 k:'Crohn disease of the terminal ileum causes vitamin B12 deficiency and bile acid loss (fat malabsorption, gallstones, oxalate stones).'
},
{
 id:'gi6', s:'Gastrointestinal', d:'Pathology',
 q:'A 52-year-old man comes to the clinic because of fatigue, joint pain in his hands and loss of sex drive for 2 years. Last year he was diagnosed with diabetes and now takes insulin. He drinks 2 beers a week. He takes no supplements or iron. His brother has "too much iron". Temperature is 36.8°C and blood pressure is 128/80 mm Hg. His skin has a gray-bronze tone even on areas not exposed to the sun. The second and third metacarpophalangeal joints of both hands are bony and tender. The liver edge is firm and palpable 4 cm below the costal margin. Testes are small. ALT is 68 U/L. Serum iron is 230 µg/dL, transferrin saturation is 78% and ferritin is 2,400 ng/mL. Liver biopsy shows heavy iron deposits in hepatocytes and early fibrosis. Genetic testing shows homozygosity for the C282Y mutation of HFE.',
 ask:'Low levels of which protein best explain why he absorbs too much iron?',
 c:[
  ['Ceruloplasmin', 'Low in Wilson disease, a copper disorder.'],
  ['Transferrin', 'Carries iron in the blood; it is highly saturated, not deficient.'],
  ['Ferritin', 'The storage form of iron, which is very high here.'],
  ['Erythropoietin', 'Controls red cell production, not iron absorption directly.'],
  ['Hepcidin', 'Normally made by the liver when iron stores are full; it degrades ferroportin to limit iron absorption. HFE mutations lower hepcidin, so the gut keeps absorbing iron.'],
  ["Divalent metal transporter 1", "DMT1 brings iron into gut cells; its level is not the primary defect in this disease."]
 ],
 a:4,
 x:'Hereditary hemochromatosis (autosomal recessive HFE C282Y) causes iron overload in the liver (cirrhosis and hepatocellular carcinoma), pancreas (diabetes), skin (bronzing), heart (cardiomyopathy), pituitary (hypogonadism) and joints. Treat with repeated phlebotomy.',
 k:'Hemochromatosis: HFE mutation lowers hepcidin, increasing ferroportin and iron absorption. Very high transferrin saturation and ferritin; treat with phlebotomy.'
},
{
 id:'ps2', s:'Psychiatry', d:'Pharmacology',
 q:'A 34-year-old woman is brought to the emergency department because of 6 hours of agitation, sweating, diarrhea and shaking. She has major depressive disorder treated with sertraline for 2 years. After a dental extraction yesterday her dentist prescribed tramadol, and she took the maximum dose. She also takes sumatriptan for migraines and used it this morning. She does not use other drugs. Temperature is 39.4°C, pulse is 126/min, respirations are 22/min and blood pressure is 164/98 mm Hg. She is restless and confused. Her pupils are dilated, her skin is moist and flushed, and bowel sounds are hyperactive. Reflexes are brisk, especially in the legs, with sustained rhythmic jerking of the ankles when they are flexed and spontaneous jerking of the eyes. Muscle tone is increased in the legs more than the arms. Creatine kinase is mildly raised.',
 ask:'If supportive care and benzodiazepines are not enough, which drug should be given, and how does it work?',
 c:[
  ['Cyproheptadine, a serotonin 5-HT2A receptor antagonist', 'Serotonin syndrome is treated by stopping serotonergic drugs, sedation with benzodiazepines, cooling, and cyproheptadine if needed.'],
  ['Naloxone, an opioid receptor antagonist', 'Reverses opioid sedation; tramadol\'s serotonin effects are not opioid-mediated.'],
  ['Dantrolene, which blocks calcium release from the sarcoplasmic reticulum', 'Used for malignant hyperthermia; not effective for serotonin syndrome.'],
  ['Physostigmine, an acetylcholinesterase inhibitor', 'Reverses anticholinergic toxicity, which causes dry skin and absent bowel sounds.'],
  ['Bromocriptine, a dopamine D2 agonist', 'Used for neuroleptic malignant syndrome; it can worsen serotonin toxicity.'],
  ["Ondansetron, a 5-HT3 receptor antagonist", "5-HT3 receptor blockade treats nausea but does not reverse the muscle and nervous system effects of serotonin syndrome."]
 ],
 a:0,
 x:'Sertraline plus tramadol (which blocks serotonin reuptake) and a triptan caused serotonin syndrome: altered mental status, autonomic overactivity (fever, sweating, diarrhea, tachycardia) and neuromuscular hyperactivity with clonus, worst in the legs. It develops within hours, unlike neuroleptic malignant syndrome, which develops over days with "lead-pipe" rigidity and slow reflexes.',
 k:'Serotonin syndrome: clonus, hyperreflexia, hyperthermia, diarrhea and agitation within hours of combining serotonergic drugs. Treat with cyproheptadine (5-HT2A antagonist).'
},
{
 id:'ps3', s:'Psychiatry', d:'Pharmacology',
 q:'A 22-year-old man is brought to the emergency department by his mother because his neck has been twisted to the left and his eyes have been stuck looking upward for 1 hour. He is frightened and in pain. Two days ago he was admitted for a first episode of psychosis, with 8 months of hearing voices, believing his neighbors were spying on him, and withdrawing from friends. He was started on haloperidol and discharged. He takes no other medications and his urine drug screen is negative. Temperature is 37.0°C, pulse is 104/min and blood pressure is 134/82 mm Hg. His head is turned and tilted to the left with sustained contraction of the right sternocleidomastoid muscle, and both eyes are deviated upward. He is alert and answers questions appropriately. There is no rigidity elsewhere and no fever.',
 ask:'Which drug is most appropriate now, and what is its mechanism?',
 c:[
  ['Valbenazine, a VMAT2 inhibitor', 'Treats tardive dyskinesia, which appears after months to years.'],
  ['Benztropine, a muscarinic receptor antagonist', 'Acute dystonia follows D2 blockade in the striatum, which leaves acetylcholine relatively unopposed. An anticholinergic (or diphenhydramine) relieves it within minutes.'],
  ['Increasing the haloperidol dose', 'Would worsen the dystonia.'],
  ['Dantrolene, a ryanodine receptor blocker', 'For malignant hyperthermia and sometimes neuroleptic malignant syndrome, which would bring fever and generalized rigidity.'],
  ['Propranolol, a β-adrenergic antagonist', 'Treats akathisia (inner restlessness), which appears days to weeks after starting the drug.'],
  ["Amantadine, an NMDA antagonist and dopamine releaser", "Amantadine can treat parkinsonism from antipsychotics, but an acute twisting of the neck responds fastest to an anticholinergic drug."]
 ],
 a:1,
 x:'Extrapyramidal effects of high-potency first-generation antipsychotics follow a typical timeline: acute dystonia within hours to days, akathisia and parkinsonism within days to weeks, and tardive dyskinesia after months. Young men are at highest risk of acute dystonia. Switching to a second-generation antipsychotic lowers the risk.',
 k:'Acute dystonia (torticollis, oculogyric crisis) within days of starting a potent D2 blocker: treat with benztropine or diphenhydramine.'
},
{
 id:'gp3', s:'General principles', d:'Pharmacology',
 q:'A 34-year-old man comes to the clinic because of 3 days of unsteady walking, double vision and slurred speech. He has had focal seizures with impaired awareness since a motorcycle crash 6 years ago. His seizures were controlled with phenytoin 300 mg a day until 2 months ago, when he had two breakthrough seizures and his dose was raised to 400 mg a day. He has not missed doses, and he takes no other prescription drugs or supplements. He works as a warehouse clerk, drinks two beers on weekends and does not use drugs. He has had no fever, headache or recent illness. He has had no recent illness that kept him from eating, and his weight has not changed. He does not take antacids, valproate, isoniazid or fluconazole. He works day shifts and takes his dose every morning. He has had no rash or fever. His seizures have stopped since the dose increase. Temperature is 36.8°C, pulse is 74/min and blood pressure is 126/78 mm Hg. He has coarse horizontal nystagmus on looking to either side, a wide-based unsteady gait and poor finger-to-nose testing on both sides. His gums are thickened and overgrow his teeth. Strength and sensation are normal. Serum albumin and liver tests are normal. His serum phenytoin concentrations at steady state on each dose are shown.',
 ex:[
  {"t":"line","title":"Steady-state serum phenytoin concentration by daily dose","x":{"label":"Daily dose (mg)","min":0,"max":450,"step":50},"y":{"label":"Phenytoin (μg/mL)","min":0,"max":45,"step":5},"series":[{"name":"Patient","dots":true,"pts":[[200,6],[300,13],[400,38]]},{"name":"Upper end of usual range (20 μg/mL)","dash":true,"pts":[[0,20],[450,20]]}]}
 ],
 labs:[['Albumin','4.2 g/dL'], ['AST / ALT','24 / 26 U/L'], ['Creatinine','0.9 mg/dL'], ['Phenytoin, free fraction','10% (normal)']],
 ask:'Which property of this drug best explains the change in his serum concentration?',
 c:[
  ['It induces its own metabolism over several weeks', 'Autoinduction (as with carbamazepine) would lower the concentration over time, not raise it out of proportion to the dose.'],
  ['Displacement from albumin raises the free fraction', 'His albumin is normal and he takes no displacing drugs. Displacement raises the free fraction but does not explain a large rise in total concentration.'],
  ['Its liver enzymes become saturated, so a fixed amount is removed per hour', 'Correct. Phenytoin follows first-order kinetics at low concentrations but zero-order (saturable) kinetics in the usual dose range. Once the enzymes are saturated, a small dose increase causes a large rise in concentration and toxicity: nystagmus, ataxia and slurred speech.'],
  ['It is cleared mainly by the kidneys, and clearance falls at high doses', 'Phenytoin is cleared mainly by liver metabolism (CYP2C9 and CYP2C19), and his kidney and liver tests are normal.'],
  ['Its volume of distribution falls as the dose rises', 'Volume of distribution does not depend on dose here; a smaller volume would also raise all concentrations in proportion, not just at the top dose.'],
  ["It forms an active metabolite with a longer half-life", "An active metabolite could add to the effect but would not explain the disproportionate rise in the parent drug's level."]
 ],
 a:2,
 x:'Going from 200 to 300 mg raised the level by about 7 μg/mL, but going from 300 to 400 mg raised it by 25. That disproportionate rise is the signature of saturable (zero-order) elimination. Phenytoin, ethanol and high-dose aspirin are the classic drugs that switch to zero-order kinetics in the usual dose range. Half-life is not constant in zero-order kinetics; it lengthens as concentration rises.',
 k:'Phenytoin, ethanol and high-dose aspirin follow zero-order kinetics: a constant amount is eliminated per unit time, so small dose increases can cause large rises in concentration.'
},
{
 id:'gp4', s:'General principles', d:'Pharmacology',
 q:'A pharmacology student studies an isolated strip of guinea pig ileum suspended in an oxygenated organ bath at 37°C. The strip is attached to a force transducer, and increasing concentrations of acetylcholine are added to the bath. The strength of contraction is recorded at each concentration and expressed as a percentage of the largest contraction the tissue can make. The bath is then washed out, the tissue is allowed to recover for 30 minutes, and the experiment is repeated after an unknown drug X is added to the bath at a fixed concentration. A third run is done with a higher fixed concentration of drug X. Between runs, contraction in response to a high concentration of potassium chloride stays the same, showing that the muscle itself is not damaged. The student notes that the effect of drug X disappears completely after the bath is washed several times. Tetrodotoxin, which blocks nerve conduction, does not change the response to acetylcholine. The results are shown.',
 ex:[
  {"t":"line","title":"Ileum contraction in response to acetylcholine","x":{"label":"log [acetylcholine] (M)","min":-9,"max":-3,"step":1},"y":{"label":"Contraction (% of maximum)","min":0,"max":100,"step":20},"series":[{"name":"Acetylcholine alone","pts":[[-9,2],[-8,10],[-7.5,30],[-7,55],[-6.5,80],[-6,93],[-5,99],[-4,100]]},{"name":"With drug X (low)","dash":true,"pts":[[-8,2],[-7,10],[-6.5,30],[-6,55],[-5.5,80],[-5,93],[-4,99],[-3,100]]},{"name":"With drug X (high)","dash":true,"pts":[[-7,2],[-6,10],[-5.5,30],[-5,55],[-4.5,80],[-4,93],[-3,99]]}]}
 ],
 ask:'Drug X is most likely which of the following?',
 c:[
  ['Neostigmine', 'A cholinesterase inhibitor that slows breakdown of acetylcholine. It would shift the curve to the left (more potent), not to the right.'],
  ['Pancuronium', 'Blocks nicotinic receptors at the skeletal neuromuscular junction. Ileal smooth muscle contracts through M3 muscarinic receptors.'],
  ['Phenoxybenzamine', 'An irreversible (noncompetitive) α-adrenergic antagonist. Irreversible antagonists lower the maximum response, and it acts on α receptors, not on muscarinic receptors in the ileum.'],
  ['Atropine', 'Correct. Atropine is a reversible, competitive muscarinic antagonist. The curves shift to the right in parallel with the same maximum, and more antagonist shifts them further. Washing removes it.'],
  ['Hexamethonium', 'Blocks nicotinic receptors in autonomic ganglia. Acetylcholine acts directly on muscarinic receptors on the smooth muscle, and tetrodotoxin showed nerves are not needed for the response.'],
  ["Edrophonium", "Edrophonium inhibits acetylcholinesterase, which would increase, not block, the effect of acetylcholine."]
 ],
 a:3,
 x:'A competitive antagonist binds the same site as the agonist reversibly. Enough agonist can outcompete it, so the maximum (efficacy) is unchanged while potency falls (higher EC50): a parallel rightward shift. A noncompetitive or irreversible antagonist lowers the maximum response. A partial agonist alone produces a lower maximum.',
 k:'Competitive antagonists shift the dose-response curve to the right without lowering the maximum; noncompetitive antagonists lower the maximum.'
},
{
 id:'gp5', s:'General principles', d:'Pathology',
 q:'A 61-year-old man is admitted to the coronary care unit with crushing chest pain that began 6 hours earlier while he was shoveling snow. He has hypertension, hyperlipidemia and type 2 diabetes and smokes 1 pack a day. He takes lisinopril, metformin and atorvastatin. He works as a bus driver and lives with his wife. An ECG on arrival showed ST elevation in leads V1 through V4, and troponin I was 18 ng/mL. Reperfusion could not be performed because of a delay in transfer, and he was treated with aspirin, heparin, a β-blocker and a statin. His pain resolved over the first day. On day 3 he suddenly becomes short of breath and loses consciousness. Temperature before the event was 37.9°C, pulse was 98/min and blood pressure was 104/66 mm Hg. Resuscitation is unsuccessful. At autopsy, the anterior wall of the left ventricle is soft and yellow-tan with a red-brown rim, and there is a rupture of the interventricular septum. A section from the center of the infarct is examined under the microscope. He had felt well enough to walk in the hallway on day 2. He had no chest pain after day 1, and his ECG on day 2 showed evolving Q waves. He had no arrhythmias on the monitor before the collapse. His wife says he was in good spirits. He had no fever before day 2.',
 labs:[['Troponin I (day 1)','Peak 48 ng/mL'], ['White cells (day 2)','13,400/mm³'], ['Echocardiogram (day 1)','Large anterior akinetic area; ejection fraction 35%; no septal defect']],
 ask:'Which of the following findings is most likely in this section?',
 c:[
  ['Cells dissolved into a liquid mass filled with foamy macrophages', 'This is liquefactive necrosis, typical of the brain after an infarct or of abscesses. Heart infarcts show coagulative necrosis.'],
  ['Wavy myocyte fibers with no inflammatory cells', 'Wavy fibers appear in the first hours, before neutrophils arrive. By day 3 neutrophils are abundant.'],
  ['Granulation tissue with new capillaries and fibroblasts', 'Granulation tissue fills in from about day 7 to 2 weeks.'],
  ['Dense collagen scar with few cells', 'A mature scar forms after about 2 months.'],
  ['Myocytes with preserved outlines but no nuclei, with many neutrophils between them', 'Correct. Days 1–3 after an infarct show coagulative necrosis (ghost cells that keep their shape but lose nuclei) with a dense neutrophil infiltrate. Neutrophil enzymes soften the wall, which is why rupture risk rises from about day 3.'],
  ["Fibrin and macrophages with hemosiderin around a healing infarct", "Hemosiderin-laden macrophages and granulation tissue appear weeks after the injury, not 2 days after."]
 ],
 a:4,
 x:'Timeline of myocardial infarction: 0–4 hours, few changes (wavy fibers at the edge); 4–24 hours, coagulative necrosis begins with edema and early neutrophils; 1–3 days, extensive neutrophils; 3–7 days, macrophages clear the debris and the wall is softest (rupture of free wall, septum or papillary muscle); 1–2 weeks, granulation tissue; after 2 months, scar. Low-grade fever in the first days is common.',
 k:'Ischemic injury in the heart causes coagulative necrosis. Neutrophils peak at 1–3 days, macrophages soften the wall at 3–7 days (rupture risk), and a scar forms by 2 months.'
},
{
 id:'gp6', s:'General principles', d:'Pathology',
 q:'A research group studies how a cancer drug kills cultured human lymphoma cells. Cells are grown in medium with or without the drug for 24 hours. Under the microscope, treated cells shrink, their chromatin clumps tightly against the nuclear membrane, and they break into small membrane-bound fragments that neighboring cells engulf. There is no swelling of the cells and no release of their contents into the medium. DNA from treated cells, run on an agarose gel, forms a ladder of fragments in multiples of about 180 base pairs. Further tests show that cytochrome c moves from the mitochondria into the cytoplasm within 4 hours of adding the drug. In a second set of experiments, the cells are first engineered to overproduce one protein, and the drug then has almost no effect on survival. Overproducing a different protein that blocks Fas ligand signaling does not protect the cells. The results are shown.',
 ex:[
  {"t":"bar","title":"Cell survival after 24 hours","cats":["No drug","Drug","Drug + overproduced protein","Drug + Fas pathway blocker"],"series":[{"name":"Living cells (%)","vals":[96,22,90,25]}],"y":{"label":"Living cells (%)","min":0,"max":100,"step":20}}
 ],
 ask:'The protective protein most likely acts by which of the following mechanisms?',
 c:[
  ['Preventing release of cytochrome c from mitochondria', 'Correct. BCL-2 (and BCL-xL) keep the outer mitochondrial membrane closed by blocking BAX and BAK. With BCL-2 overproduced, cytochrome c stays in the mitochondria, caspase 9 is not activated and the intrinsic pathway of apoptosis stops. Follicular lymphoma overexpresses BCL-2 through t(14;18).'],
  ['Activating caspase 8', 'Caspase 8 starts the extrinsic pathway and would promote, not prevent, apoptosis.'],
  ['Blocking binding of Fas ligand to its receptor', 'This would block the extrinsic pathway, which the experiment shows is not involved.'],
  ['Phosphorylating the retinoblastoma protein', 'Rb phosphorylation by cyclin-dependent kinases moves cells from G1 to S. It controls division, not cell death.'],
  ['Increasing production of p53', 'p53 promotes apoptosis by increasing BAX and other pro-death proteins, so more p53 would increase cell death.'],
  ["Cleaving procaspase 3", "Cleaving caspase 3 starts apoptosis; a protective protein would prevent it."]
 ],
 a:0,
 x:'Shrinkage, chromatin condensation, membrane-bound fragments (apoptotic bodies), no inflammation and a DNA ladder identify apoptosis. Cytochrome c release means the intrinsic (mitochondrial) pathway: DNA damage or loss of growth signals activate BAX and BAK, cytochrome c leaves the mitochondria and activates caspase 9 and then caspase 3. BCL-2 holds this pathway closed.',
 k:'The intrinsic apoptosis pathway depends on cytochrome c release from mitochondria, which BCL-2 blocks; overexpression of BCL-2 (as in follicular lymphoma) lets damaged cells survive.'
},
{
 id:'gp7', s:'General principles', d:'Biochemistry',
 q:'A 67-year-old man is brought to the clinic by his daughter because of 2 months of fatigue, aching legs and bleeding gums when he brushes his teeth. Since his wife died 8 months ago he has lived alone and eats mostly white bread, canned meat, crackers and coffee. He has lost 5 kg. A cut on his hand from 6 weeks ago has not healed. He has hypertension treated with amlodipine and takes no supplements. He drinks two glasses of whiskey each evening and does not smoke. He has had no fever, nosebleeds, blood in his stool or dark urine. His dentures fit poorly. He has not taken aspirin or blood thinners. He has had no joint swelling. He has had no weight loss apart from the 5 kg, no fever and no night sweats. His teeth have not been cleaned in years. He takes no other medications. Temperature is 36.7°C, pulse is 88/min and blood pressure is 128/76 mm Hg. His gums are swollen, purple and bleed easily, and several teeth are loose. There are small bleeding spots around hair follicles on his legs, and many hairs are coiled. There are large bruises on his thighs. The cut on his hand is open with pale tissue. Hemoglobin is 11.2 g/dL with normal red cell size, platelets are 240,000/mm³, and PT and PTT are normal.',
 labs:[['Ferritin','28 ng/mL'], ['Folate','Low-normal'], ['Vitamin B12','Normal'], ['Albumin','3.2 g/dL'], ['Plasma ascorbic acid','Undetectable']],
 ask:'The impaired wound healing is mainly caused by failure of which step?',
 c:[
  ['Cleavage of propeptides from procollagen outside the cell', 'Procollagen peptidase defects cause some forms of Ehlers-Danlos syndrome. This step does not need vitamin C.'],
  ['Hydroxylation of proline and lysine residues in procollagen', 'Correct. Prolyl and lysyl hydroxylases need vitamin C (ascorbate). Without hydroxylation, collagen triple helices are unstable, so vessel walls, gums and healing wounds are weak. This is scurvy.'],
  ['γ-Carboxylation of clotting factors', 'This needs vitamin K. His PT is normal, so clotting factor production is intact.'],
  ['Glycosylation of hydroxylysine residues', 'This occurs after hydroxylation and does not need vitamin C.'],
  ['Cross-linking of collagen by lysyl oxidase', 'Lysyl oxidase needs copper. Copper deficiency (or Menkes disease) impairs cross-linking.'],
  ["Secretion of procollagen through the Golgi", "Secretion is not the step that needs vitamin C."]
 ],
 a:1,
 x:'Collagen synthesis: inside the cell, procollagen α chains are made, then proline and lysine are hydroxylated (needs vitamin C), hydroxylysine is glycosylated, and three chains form a triple helix. Outside the cell, propeptides are cleaved, and lysyl oxidase (needs copper) cross-links the fibrils. Scurvy causes bleeding gums, perifollicular hemorrhages, corkscrew hairs, bruising and poor wound healing, often in older adults with poor diets or people with alcohol use disorder.',
 k:'Vitamin C is a cofactor for prolyl and lysyl hydroxylase; deficiency (scurvy) weakens collagen, causing bleeding gums, perifollicular hemorrhages, corkscrew hairs and poor wound healing.'
},
{
 id:'gp8', s:'General principles', d:'Genetics',
 q:'A 29-year-old woman comes to the clinic for genetic counseling after being diagnosed with invasive breast cancer. Her family history is shown. Her own medical history includes an osteosarcoma of the left femur treated with surgery and chemotherapy at age 14. She works as a veterinary technician, does not smoke and drinks alcohol rarely. She has never been pregnant. She takes no medications other than her cancer treatment. She is the first in her family to have genetic counseling. Her tumor is estrogen receptor positive. She has a 9-year-old niece. Her brother\'s oncologist recommended she see a genetic counselor. She does not smoke. She has had two CT scans for her osteosarcoma follow-up. She asks whether her two nieces should be tested. Temperature is 36.8°C, pulse is 76/min and blood pressure is 118/72 mm Hg. There is a 2-cm mass in the right breast and a healed surgical scar on the left thigh. There are no café-au-lait spots, skin tags or freckling in the armpits. Testing for BRCA1 and BRCA2 variants is negative. Germline sequencing finds a pathogenic variant in one copy of a gene; tumor tissue has lost the other copy.',
 ex:[
  {"t":"record","title":"Family history","sections":[{"h":"Relatives","rows":[["Mother","Adrenocortical carcinoma at 35, died at 36"],["Maternal uncle","Brain tumor (glioblastoma) at 30"],["Maternal grandfather","Leukemia at 41"],["Brother, 25","Soft-tissue sarcoma at 19, now in remission"],["Father","Healthy at 62"]]}]}
 ],
 labs:[['Hemoglobin','13.2 g/dL'], ['Germline TP53 sequencing','Pathogenic variant in one copy'], ['Tumor HER2','Amplified']],
 ask:'The normal protein made by this gene does which of the following?',
 c:[
  ['Corrects base mismatches after DNA replication', 'Mismatch repair genes (MLH1, MSH2) cause Lynch syndrome: colon, endometrial and ovarian cancers.'],
  ['Repairs double-strand DNA breaks by homologous recombination', 'This is the job of BRCA1 and BRCA2, which tested negative.'],
  ['Stops the cell cycle at the G1/S checkpoint after DNA damage', 'Correct. This is Li-Fraumeni syndrome from a germline TP53 variant. p53 senses DNA damage, increases p21 to stop cells at G1/S so they can repair, and triggers apoptosis if the damage is too great.'],
  ['Inactivates Ras by speeding up its GTP hydrolysis', 'Neurofibromin (NF1) does this. NF1 causes café-au-lait spots and neurofibromas, which she does not have.'],
  ['Targets β-catenin for destruction', 'APC does this; germline APC variants cause familial adenomatous polyposis.'],
  ["Moves the cell from G2 to mitosis by activating cyclin B-CDK1", "This step pushes the cell into mitosis, the opposite of a tumor suppressor's job."]
 ],
 a:2,
 x:'Li-Fraumeni syndrome (autosomal dominant, germline TP53) causes many cancers at young ages: sarcomas, breast cancer, brain tumors, adrenocortical carcinoma and leukemia (the SBLA cancers). Like other tumor suppressors, both copies must be lost (Knudson two-hit model); a germline variant supplies the first hit in every cell.',
 k:'Germline TP53 variants cause Li-Fraumeni syndrome (sarcoma, breast, brain, leukemia, adrenal cancers at young ages); p53 halts the cell cycle at G1/S via p21 and triggers apoptosis.'
},
{
 id:'gp9', s:'General principles', d:'Microbiology',
 q:'An infection control team investigates a hospital outbreak. Over 3 months, carbapenem-resistant bacteria were grown from the blood or urine of 7 patients in the same intensive care unit. The patients were 54 to 81 years old and all had central venous or urinary catheters. None had traveled abroad. Isolates were identified as Klebsiella pneumoniae (4), Escherichia coli (2) and Enterobacter cloacae (1). Typing by whole-genome sequencing shows that the Klebsiella isolates are not closely related to one another, and neither are the E. coli isolates. However, every isolate carries the same 60-kilobase circular DNA molecule, separate from the chromosome, that contains a carbapenemase gene and genes needed to form a sex pilus. Resistance can be transferred in the laboratory by mixing a resistant isolate with a susceptible E. coli strain on a filter; transfer requires cell-to-cell contact, is not blocked by adding DNase to the medium, and does not occur when the two strains are separated by a membrane that bacteriophages can pass through. The isolate data are shown. Infection control audits found poor hand hygiene among staff during night shifts.',
 ex:[
  {"t":"table","title":"Outbreak isolates","head":["Patient","Organism","Source","Meropenem","Carbapenemase gene"],"rows":[["1","K. pneumoniae","Blood","Resistant","Present"],["2","E. coli","Urine","Resistant","Present"],["3","K. pneumoniae","Urine","Resistant","Present"],["4","E. cloacae","Blood","Resistant","Present"],["5","K. pneumoniae","Blood","Resistant","Present"],["6","E. coli","Urine","Resistant","Present"],["7","K. pneumoniae","Urine","Resistant","Present"]]}
 ],
 labs:[['Isolates with the same plasmid','7 of 7'], ['Clonal relatedness by sequencing','Unrelated strains'], ['Transfer across phage-permeable membrane','None']],
 ask:'Which process most likely spread resistance among these organisms?',
 c:[
  ['Point mutation in a penicillin-binding protein', 'Mutations arise separately in each strain and would not give unrelated organisms the same 60-kb plasmid.'],
  ['Generalized transduction', 'Transfer by a bacteriophage. Phages could pass through the membrane, yet no transfer occurred across it.'],
  ['Transformation', 'Uptake of free DNA from the environment. DNase would destroy the free DNA and block it.'],
  ['Conjugation', 'Correct. A self-transmissible plasmid carrying genes for a sex pilus is passed from one bacterium to another through direct contact. It is not affected by DNase and does not pass through a filter that only phages can cross.'],
  ['Transposition alone', 'Transposons move genes within a cell (for example from a plasmid to the chromosome). They do not by themselves move DNA between cells.'],
  ["Specialized transduction", "Specialized transduction moves genes next to the phage insertion site, such as toxin genes, not plasmids carrying resistance."]
 ],
 a:3,
 x:'Unrelated strains of different species sharing the same plasmid point to horizontal gene transfer of the plasmid, not spread of one clone. The three transfer mechanisms are told apart by simple tests: transformation is blocked by DNase; transduction passes through filters that let phages through but not bacteria; conjugation needs direct contact through a sex pilus. Carbapenemase plasmids (for example KPC) spread this way among Enterobacteriaceae.',
 k:'Conjugation transfers plasmids, often carrying resistance genes, between bacteria through a sex pilus by direct contact; it is DNase-resistant and needs cell-to-cell contact.'
},
{
 id:'gp10', s:'General principles', d:'Pharmacology',
 q:'A 72-year-old woman is admitted to the hospital with fever and confusion. She lives in an assisted living facility and has hypertension, osteoarthritis and mild cognitive impairment. She takes amlodipine and acetaminophen. She weighs 60 kg. She had a urinary tract infection 2 months ago treated with nitrofurantoin. She has no drug allergies. A urine culture is also growing a gram-negative rod. She is allergic to sulfa drugs. She has had no recent antibiotics. The pharmacist confirms that the drug is not removed by dialysis, which she does not receive. The team plans to give the loading dose over 30 minutes. Temperature is 39.2°C, pulse is 112/min and blood pressure is 96/58 mm Hg. Blood cultures grow a gram-negative rod, and the infectious disease team chooses an IV antibiotic. The pharmacist reviews the drug\'s properties: its volume of distribution is 0.3 L/kg, its half-life is 2.5 hours in patients with normal kidney function, it is 10% bound to plasma proteins, and it is eliminated unchanged by the kidneys. The team wants to reach a peak plasma concentration of 20 mg/L as quickly as possible, without waiting for steady state, so a single loading dose is planned before regular dosing. Her serum creatinine is 1.4 mg/dL, and the estimated creatinine clearance is 35 mL/min. The pharmacist notes that her maintenance doses will need to be adjusted, but asks the team to calculate the first dose.',
 labs:[['White cells','18,600/mm³'], ['Lactate','3.2 mmol/L'], ['Albumin','3.4 g/dL'], ['Creatinine clearance (estimated)','35 mL/min']],
 ask:'What is the most appropriate loading dose?',
 c:[
  ['120 mg', 'This uses a wrong volume. It may come from adjusting the loading dose for kidney function, which is not needed.'],
  ['180 mg', 'This is half the needed dose and would reach only about 10 mg/L.'],
  ['72 mg', 'This divides rather than multiplies by the volume of distribution.'],
  ['1,200 mg', 'This uses total body water rather than the drug\'s own volume of distribution.'],
  ['360 mg', 'Correct. Loading dose = target concentration × volume of distribution ÷ bioavailability. Vd = 0.3 L/kg × 60 kg = 18 L; 20 mg/L × 18 L = 360 mg. IV bioavailability is 1.'],
  ["36 mg", "This uses only a tenth of the volume of distribution."]
 ],
 a:4,
 x:'The loading dose depends only on how much drug is needed to fill the volume of distribution, so it is not reduced in kidney failure. The maintenance dose depends on clearance (maintenance dose = target concentration × clearance × dosing interval ÷ bioavailability), so it must be lowered when kidney function is poor. Without a loading dose, it takes about 4–5 half-lives to reach steady state.',
 k:'Loading dose = target concentration × Vd ÷ F and is not changed in kidney disease; maintenance dose depends on clearance and must be reduced when clearance falls.'
},
{
 id:'gp11', s:'General principles', d:'Pathology',
 q:'A 44-year-old man comes to the clinic because of 2 months of swelling of his legs and foamy urine. He has injected heroin for 15 years and has had repeated skin abscesses on his arms and legs that needed drainage, the most recent 1 month ago. He has chronic hepatitis C. He lives in a shelter, smokes a pack a day and drinks alcohol on most days. He has had no blood in his urine, rash or joint pain. He has been treated for infective endocarditis once, 5 years ago. He has had no joint pain, rash or eye problems. He has no history of tuberculosis. He has not had fever or night sweats. He does not take NSAIDs. His last HIV test was 6 months ago. Temperature is 37.3°C, pulse is 88/min and blood pressure is 124/78 mm Hg. There are scars and several draining sinus tracts over both forearms and thighs, pitting edema to the knees and a palpably enlarged liver. The tongue is normal in size. Serum albumin is 2.1 g/dL, cholesterol is 310 mg/dL and creatinine is 1.6 mg/dL. Urine protein is 8 g per 24 hours with no red cells. Serum and urine protein electrophoresis show no monoclonal band. A kidney biopsy shows pale pink, glassy material in the glomeruli and vessel walls that turns apple-green under polarized light after Congo red staining.',
 labs:[['Hepatitis C RNA','Positive'], ['Hepatitis B surface antigen','Negative'], ['HIV test','Negative'], ['C3 and C4','Normal'], ['Cryoglobulins','Negative']],
 ask:'The deposited material is most likely derived from which of the following?',
 c:[
  ['Serum amyloid A, an acute phase protein', 'Correct. Long-standing inflammation or infection (here, years of skin abscesses) raises serum amyloid A, which deposits as AA amyloid, mostly in the kidneys, liver and spleen.'],
  ['Amyloid-β precursor protein', 'Forms plaques in the brain in Alzheimer disease.'],
  ['Immunoglobulin light chains', 'AL amyloid comes from a plasma cell clone, such as myeloma. There is no monoclonal protein, and AL often enlarges the tongue.'],
  ['Transthyretin', 'ATTR amyloid (normal or mutant transthyretin) mainly affects the heart and nerves of older adults.'],
  ['β2-microglobulin', 'Deposits in joints and carpal tunnel in people on long-term dialysis.'],
  ["Calcitonin", "Calcitonin forms amyloid in medullary thyroid cancer, not in chronic inflammatory disease."],
  ["Islet amyloid polypeptide", "Amylin deposits in the pancreatic islets in type 2 diabetes and does not affect the kidneys."]
 ],
 a:0,
 x:'Amyloid is misfolded protein in β-pleated sheets that stains with Congo red and shows apple-green birefringence under polarized light. Kidney amyloid presents as nephrotic syndrome. The precursor depends on the cause: chronic inflammation (rheumatoid arthritis, inflammatory bowel disease, chronic infections like skin-popping abscesses, osteomyelitis, familial Mediterranean fever) gives AA; plasma cell disorders give AL.',
 k:'Chronic inflammatory conditions cause AA amyloidosis from serum amyloid A, often presenting as nephrotic syndrome; Congo red shows apple-green birefringence.'
},
{
 id:'gp12', s:'General principles', d:'Histology',
 q:'A 31-year-old man and his 30-year-old wife come to a fertility clinic because they have not conceived after 3 years of regular intercourse without contraception. Her evaluation is normal. He has had a wet cough with thick sputum nearly every day since childhood, repeated sinus infections that needed two sinus operations, and repeated middle ear infections as a child that caused mild hearing loss. He works as a high school chemistry teacher, has never smoked and drinks alcohol rarely. He takes no medications. Sweat chloride testing in childhood was normal. Temperature is 36.8°C, pulse is 70/min and blood pressure is 120/76 mm Hg. Crackles are heard over both lower lungs. The heart sounds are loudest on the right side of the chest. Testes are normal in size. Semen analysis shows a normal sperm count, but none of the sperm swim. Chest x-ray shows the heart and stomach bubble on the right side and thick-walled, dilated bronchi in the lower lobes. A nasal biopsy is examined with electron microscopy.',
 ask:'Which structural defect is most likely seen?',
 c:[
  ['Loss of keratin intermediate filaments', 'Keratin defects cause skin blistering diseases such as epidermolysis bullosa simplex.'],
  ['Missing dynein arms on the microtubule doublets of cilia', 'Correct. This is primary ciliary dyskinesia (Kartagener syndrome when situs inversus is present). Dynein is the motor protein that makes cilia and sperm tails beat. Without it, mucus is not cleared and sperm cannot swim.'],
  ['Absent CFTR chloride channels in the epithelial membrane', 'Cystic fibrosis also causes bronchiectasis and male infertility, but through absent vas deferens (no sperm in semen), not immotile sperm. Sweat chloride was normal.'],
  ['Defective tight junctions between epithelial cells', 'Tight junctions seal epithelia; their defects do not cause immotile cilia or situs inversus.'],
  ['Absent microvilli on the epithelial surface', 'Microvilli are for absorption, not motility. Absent microvilli cause intestinal malabsorption (microvillus inclusion disease).'],
  ["Thick, dehydrated mucus from defective chloride transport", "Thick mucus is the problem in cystic fibrosis; cilia themselves are normal there."]
 ],
 a:1,
 x:'Motile cilia and sperm flagella share a 9+2 microtubule arrangement. Dynein arms use ATP to slide neighboring doublets past each other. Primary ciliary dyskinesia (usually autosomal recessive) causes chronic sinusitis, bronchiectasis, otitis media, male infertility with immotile sperm, reduced female fertility and ectopic pregnancy, and situs inversus in about half (cilia in the embryo set left-right orientation).',
 k:'Primary ciliary dyskinesia is a dynein arm defect causing bronchiectasis, sinusitis, immotile sperm and, in Kartagener syndrome, situs inversus.'
},
{
 id:'gp13', s:'General principles', d:'Pathology',
 q:'A 57-year-old man comes to the clinic because of a cough that brings up white sputum most mornings for 3 years. He has smoked 1 pack a day for 40 years. He works as a long-haul truck driver and lives with his wife. He has had no blood in his sputum, weight loss, fever or night sweats. He takes no medications. His father died of lung cancer at 70. He received an influenza vaccine this year. His lung examination does not change after bronchodilators. He has had no fever, hemoptysis or chest pain. He has no occupational asbestos exposure. His wife says he coughs most mornings. He uses no inhalers. He has tried to quit smoking twice. He drinks alcohol rarely. His blood pressure has been normal. Temperature is 36.8°C, pulse is 80/min, respirations are 16/min and oxygen saturation is 95% on room air. There are scattered wheezes and rhonchi that clear with coughing. There is no clubbing or lymph node enlargement. Spirometry shows mild airflow obstruction. A chest CT shows thickened bronchial walls but no mass. Bronchoscopy is performed because of a small area of irregular mucosa in the right main bronchus. A biopsy shows that the normal lining of the bronchus has been replaced by mature stratified squamous epithelium. The cells are uniform with normal nuclei, and the basement membrane is intact. No cilia or goblet cells are seen in the biopsied area.',
 labs:[['FEV1/FVC','0.66'], ['FEV1','76% of predicted'], ['Sputum cytology','No malignant cells'], ['Hemoglobin','16.8 g/dL']],
 ask:'Which statement best describes this change?',
 c:[
  ['It results from irreversible injury to the basal stem cells', 'Metaplasia comes from reprogramming of stem cells and is reversible when the stimulus is removed.'],
  ['It is carcinoma in situ', 'Carcinoma in situ has full-thickness atypical cells. These cells are normal.'],
  ['It is an adaptive change that can reverse if he stops smoking', 'Correct. This is squamous metaplasia: one mature cell type (ciliated columnar) is replaced by another (squamous) that better withstands smoke. It is reversible, but the new cells lose cilia, so mucus clearance falls, and persistent injury can lead to dysplasia and cancer.'],
  ['It is hyperplasia of the normal bronchial lining', 'Hyperplasia is more cells of the same type. Here the cell type has changed.'],
  ['It is dysplasia and will progress to invasive cancer within months', 'Dysplasia means disordered growth with atypical nuclei and loss of maturation. These cells are uniform and normal.'],
  ["It is anaplasia", "Anaplasia means loss of differentiation, a feature of cancer, not a change from one mature cell type to another."]
 ],
 a:2,
 x:'Cellular adaptations: hypertrophy (bigger cells), hyperplasia (more cells), atrophy (smaller cells) and metaplasia (one adult cell type replaced by another). Common metaplasias: bronchial squamous metaplasia in smokers, Barrett esophagus (squamous to intestinal columnar) with acid reflux, and cervical squamous metaplasia at the transformation zone. Vitamin A deficiency also causes squamous metaplasia. Metaplasia is a step on the path to dysplasia and cancer if the stimulus continues.',
 k:'Metaplasia is a reversible replacement of one mature cell type by another (for example ciliated columnar to squamous in smokers); persistent injury can lead to dysplasia and carcinoma.'
},
{
 id:'gp14', s:'General principles', d:'Microbiology',
 q:'A 19-year-old college student is brought to the emergency department by his roommate because of 8 hours of fever, severe muscle aches, vomiting and a spreading rash. He lives in a dormitory, plays on the rugby team and had not been ill before today. He has not received any vaccines since age 11 because his family declined them. He takes no medications and does not use drugs. Temperature is 39.8°C, pulse is 136/min, respirations are 28/min and blood pressure is 76/40 mm Hg. He is drowsy but answers questions. His neck is mildly stiff. There are purple, nonblanching spots and larger patches of bleeding into the skin over his legs, trunk and arms. His hands and feet are cold and mottled. Platelets are 42,000/mm³, PT and PTT are prolonged, fibrinogen is low and D-dimer is very high. A Gram stain of a skin scraping shows gram-negative diplococci. Despite fluids and antibiotics, his blood pressure remains low and requires vasopressors.',
 ask:'Which bacterial component is mainly responsible for his shock and abnormal clotting?',
 c:[
  ['Peptidoglycan', 'Gram-negative bacteria have a thin peptidoglycan layer. Lipoteichoic acid and peptidoglycan from gram-positive bacteria can cause shock, but endotoxin is the main driver here.'],
  ['Polysaccharide capsule', 'The capsule helps the organism avoid phagocytosis and is the vaccine target, but it does not itself cause shock.'],
  ['IgA protease', 'Helps colonize the mucosa by cleaving IgA. It does not cause shock.'],
  ['Lipid A of lipooligosaccharide in the outer membrane', 'Correct. Neisseria meningitidis sheds large amounts of endotoxin. Lipid A binds Toll-like receptor 4 on macrophages, which release TNF-α, IL-1 and IL-6, causing fever, vasodilation, shock and tissue factor release that triggers disseminated intravascular coagulation.'],
  ['A superantigen that links MHC II to T-cell receptors', 'Superantigens (from Staphylococcus aureus and Streptococcus pyogenes) cause toxic shock syndrome. Neisseria does not make them.'],
  ["Exotoxin A", "Exotoxin A is made by Pseudomonas and inhibits elongation factor 2; it does not drive shock and clotting in meningococcal disease."]
 ],
 a:3,
 x:'Meningococcemia can kill within hours. Endotoxin (lipid A) is part of the outer membrane of gram-negative bacteria and is released when they grow or die. It activates macrophages through TLR4 and CD14, activates the complement and clotting systems, and causes shock, DIC and purpura fulminans. Bleeding into the adrenal glands can cause adrenal failure (Waterhouse-Friderichsen syndrome). Close contacts need prophylaxis with rifampin, ciprofloxacin or ceftriaxone.',
 k:'Endotoxin (lipid A) of gram-negative bacteria activates macrophages through TLR4, causing fever, septic shock and DIC, as in meningococcemia.'
},
{
 id:'gp15', s:'General principles', d:'Pharmacology',
 q:'A 63-year-old man comes to the emergency department because of 4 days of severe aching in his thighs and shoulders, weakness climbing stairs and dark urine. Ten days ago he was diagnosed with community-acquired pneumonia and started a 2-week course of an oral antibiotic. His cough has improved. He has hyperlipidemia, hypertension and gout. For 5 years he has taken simvastatin 40 mg, amlodipine and allopurinol without problems. He works as a pharmacist\'s assistant, drinks one beer a day and does not smoke. He has not exercised hard or fallen. Temperature is 37.1°C, pulse is 92/min and blood pressure is 134/82 mm Hg. His thigh and upper arm muscles are tender, and hip and shoulder strength is 4/5. Reflexes and sensation are normal. Creatine kinase is 24,000 U/L (normal under 200), creatinine is 1.9 mg/dL (it was 1.0 last year), and urine dipstick is positive for blood with no red cells on microscopy. TSH is normal.',
 ask:'Which antibiotic did he most likely receive?',
 c:[
  ['Rifampin', 'Induces CYP3A4 and would lower simvastatin levels.'],
  ['Azithromycin', 'A macrolide that, unlike clarithromycin and erythromycin, barely inhibits CYP3A4.'],
  ['Doxycycline', 'Not a meaningful CYP3A4 inhibitor.'],
  ['Amoxicillin', 'Not a CYP inhibitor and does not interact with statins.'],
  ['Clarithromycin', 'Correct. Clarithromycin strongly inhibits CYP3A4, which breaks down simvastatin. Statin levels rise sharply, causing myopathy and rhabdomyolysis.'],
  ["Ciprofloxacin", "Ciprofloxacin inhibits CYP1A2, not CYP3A4, so it does not raise simvastatin levels much; its typical muscle-related harm is tendon rupture."]
 ],
 a:4,
 x:'Simvastatin, lovastatin and atorvastatin are cleared by CYP3A4; pravastatin and rosuvastatin are not. Strong CYP3A4 inhibitors include clarithromycin, erythromycin, azole antifungals (ketoconazole, itraconazole), HIV protease inhibitors (ritonavir), grapefruit juice, and verapamil or diltiazem (moderate). Common inducers include rifampin, carbamazepine, phenytoin, phenobarbital and St John\'s wort.',
 k:'Clarithromycin and erythromycin inhibit CYP3A4 and can raise simvastatin levels enough to cause rhabdomyolysis; azithromycin does not.'
},
{
 id:'gp16', s:'General principles', d:'Microbiology',
 q:'A microbiology laboratory tests how three antibiotics affect a clinical isolate of Enterococcus faecalis from a patient with infective endocarditis. The patient is a 74-year-old man with a prosthetic aortic valve who had a colonoscopy 6 weeks ago, has had fevers for 3 weeks and has a new murmur. Bacteria in the early log phase of growth are added to broth at about 1 million colony-forming units per milliliter, and each antibiotic is added at 4 times its minimum inhibitory concentration. A control tube receives no antibiotic. Samples are removed every 4 hours for 24 hours, diluted, and spread on agar plates, and colonies are counted the next day. The infectious disease team wants a regimen that actively kills the organism, because the immune system has little access to bacteria inside heart valve vegetations. The results are shown.',
 ex:[
  {"t":"line","title":"Living bacteria over 24 hours","x":{"label":"Hours","min":0,"max":24,"step":4},"y":{"label":"log10 CFU/mL","min":2,"max":10,"step":1},"series":[{"name":"No drug","pts":[[0,6],[4,7.2],[8,8.4],[12,9],[16,9.2],[20,9.2],[24,9.2]]},{"name":"Drug A","dash":true,"pts":[[0,6],[4,6.1],[8,6],[12,5.9],[16,5.9],[20,5.8],[24,5.8]]},{"name":"Drug B","dash":true,"pts":[[0,6],[4,6],[8,5.8],[12,5.7],[16,5.6],[20,5.6],[24,5.5]]},{"name":"Drug A + drug C","dots":true,"pts":[[0,6],[4,4.8],[8,3.8],[12,3],[16,2.6],[20,2.4],[24,2.2]]}]}
 ],
 ask:'Drug A is ampicillin. Which drug is most likely drug C?',
 c:[
  ['Gentamicin', 'Correct. Alone, ampicillin only inhibits enterococci (bacteriostatic). It damages the cell wall, letting the aminoglycoside get inside to the ribosome. Together they kill more than 99.9% (a fall of more than 3 log10) — synergy.'],
  ['Erythromycin', 'Bacteriostatic and often antagonistic with cell wall drugs.'],
  ['Ceftriaxone', 'Enterococci are naturally resistant to cephalosporins on their own (although ceftriaxone plus ampicillin is used for some strains, it acts by saturating different penicillin-binding proteins).'],
  ['Vancomycin', 'Also a cell wall drug and bacteriostatic against enterococci alone; it does not produce this synergy with ampicillin.'],
  ['Tetracycline', 'Bacteriostatic. Combining two bacteriostatic drugs does not produce killing like this.'],
  ["Chloramphenicol", "Chloramphenicol is bacteriostatic and inhibits the 50S subunit; it would not act synergistically with ampicillin."]
 ],
 a:0,
 x:'Bactericidal activity is defined as a 3-log10 (99.9%) fall in viable bacteria within 24 hours. Enterococci are hard to kill: β-lactams and vancomycin alone are bacteriostatic against them. Aminoglycosides cannot cross the enterococcal cell wall on their own, but a cell wall-active drug opens the way. Killing matters most in endocarditis, meningitis and neutropenia, where host defenses are weak.',
 k:'Against enterococci, a cell wall drug (ampicillin) plus an aminoglycoside (gentamicin) is synergistic and bactericidal; either alone is only bacteriostatic.'
},
{
 id:'gp17', s:'General principles', d:'Pharmacology',
 q:'A drug company tests a new sedative in animals before human trials. Groups of 20 mice each receive a single dose at one of several levels. At each dose, the researchers record the percentage of mice that lose their righting reflex within 30 minutes (the desired effect) and, in a separate set of groups, the percentage that die within 24 hours. The drug is given by the same route in both sets of experiments, and the animals are matched for age, weight and sex. A second compound, which the company is also considering, has a median effective dose of 5 mg/kg and a median lethal dose of 50 mg/kg. The company\'s safety committee asks for the therapeutic index of the new sedative so that the two compounds can be compared before a choice is made. The pharmacologist also notes that the dose-response curve for death is steep, so a small overdose could cause many deaths. The results for the new sedative are shown.',
 ex:[
  {"t":"line","title":"Quantal dose-response curves for the new sedative","x":{"label":"Dose (mg/kg)","min":0,"max":120,"step":20},"y":{"label":"Mice responding (%)","min":0,"max":100,"step":20},"series":[{"name":"Loss of righting reflex","pts":[[0,0],[5,10],[10,50],[15,80],[20,95],[30,100]]},{"name":"Death","dash":true,"pts":[[40,0],[60,10],[80,50],[90,75],[100,95],[110,100]]}]}
 ],
 ask:'Which statement about the new sedative is correct?',
 c:[
  ['Its therapeutic index is 70, the difference between the median lethal and effective doses', 'The index is a ratio, not a difference.'],
  ['Its therapeutic index is 8, which is smaller than that of the second compound', 'Correct. Therapeutic index = TD50 (or LD50) ÷ ED50 = 80 ÷ 10 = 8. The second compound\'s index is 50 ÷ 5 = 10, so it has the wider margin.'],
  ['Its therapeutic index cannot be calculated without knowing its efficacy', 'Quantal curves give ED50 and LD50 directly; efficacy (maximum effect) is not needed.'],
  ['Its therapeutic index is 0.125, so it is unsafe', 'This divides ED50 by LD50, the reverse of the formula.'],
  ['It is more potent than the second compound', 'Potency is judged by ED50. The new drug\'s ED50 (10 mg/kg) is higher than the second compound\'s (5 mg/kg), so it is less potent.'],
  ["Its therapeutic window is wider because it is more efficacious", "Efficacy does not set the therapeutic window; the ratio of toxic to effective dose does."]
 ],
 a:1,
 x:'Quantal dose-response curves show the percentage of a population that reaches a defined effect at each dose. The median effective dose (ED50) and median toxic or lethal dose (TD50, LD50) are read at 50%. Therapeutic index = TD50 ÷ ED50; a higher index means a safer drug. Drugs with narrow indexes, such as digoxin, lithium, warfarin, phenytoin, theophylline and aminoglycosides, need drug level monitoring.',
 k:'Therapeutic index = TD50 (or LD50) ÷ ED50; the larger the index, the safer the drug. Potency is compared by ED50.'
},
{
 id:'gp18', s:'General principles', d:'Immunology',
 q:'Researchers study how white cells leave blood vessels during inflammation. Using a microscope, they watch small venules in the thin mesentery of anesthetized mice. Two hours after a bacterial product is injected into the abdomen, they count the neutrophils that roll slowly along the vessel wall, the neutrophils that stick firmly and stop, and the neutrophils that have moved out of the vessel into the surrounding tissue. Before the injection, separate groups of mice receive one of three blocking antibodies or a control antibody. Blood neutrophil counts are the same in all groups, and blood flow speed in the venules does not differ between groups. The mice are the same strain, age and sex, and the bacterial product is from the same batch. Antibody X is directed against a molecule on endothelial cells. The results are shown.',
 ex:[
  {"t":"table","title":"Neutrophils per 100 μm of venule","head":["Group","Rolling","Firmly attached","In tissue"],"rows":[["Control antibody","42","18","30"],["Antibody X","3","1","2"],["Antibody Y","44","2","3"],["Antibody Z","40","24","3"]]}
 ],
 ask:'Antibody X most likely binds which of the following?',
 c:[
  ['Sialyl Lewis X', 'This ligand is on the neutrophil, not on endothelial cells.'],
  ['Interleukin-8', 'A chemokine that guides neutrophils once they are out of the vessel. Blocking it would not stop rolling.'],
  ['E-selectin', 'Correct. Selectins on activated endothelium (E-selectin, P-selectin) bind sialyl Lewis X on neutrophils and cause the first step, rolling. Without rolling, the later steps cannot happen.'],
  ['ICAM-1', 'Binds the integrin LFA-1 (CD11a/CD18) for firm adhesion. Blocking it would leave rolling intact but stop firm attachment, like antibody Y.'],
  ['PECAM-1 (CD31)', 'Needed for transmigration between endothelial cells. Blocking it would leave rolling and attachment intact but stop movement into tissue, like antibody Z.'],
  ["L-selectin", "L-selectin is on leukocytes, not on endothelial cells activated by cytokines."]
 ],
 a:2,
 x:'Leukocyte extravasation: (1) margination and rolling, through selectins on endothelium binding sialyl Lewis X on leukocytes; (2) activation and tight binding, through integrins on leukocytes (LFA-1, Mac-1) binding ICAM-1 on endothelium; (3) transmigration (diapedesis), through PECAM-1; (4) migration toward chemokines and bacterial products (IL-8, C5a, LTB4, N-formyl peptides). Leukocyte adhesion deficiency type 1 (absent CD18) blocks step 2; type 2 (absent sialyl Lewis X) blocks step 1.',
 k:'Rolling uses selectins binding sialyl Lewis X; firm adhesion uses integrins (LFA-1) binding ICAM-1; transmigration uses PECAM-1.'
},
{
 id:'gp19', s:'General principles', d:'Pharmacology',
 q:'In a physiology laboratory, an anesthetized dog has catheters in a femoral artery to record blood pressure and heart rate and in a femoral vein for giving drugs. The animal is breathing on a ventilator, and its temperature is kept at 37°C. After baseline readings, a single dose of drug 1 is given, and readings are recorded at peak effect. Once the readings return to baseline, a long-acting drug 2 is given, and 30 minutes later the same dose of drug 1 is repeated. Drug 2 alone causes a small fall in blood pressure and a slight rise in heart rate. The vagus nerves have been cut on both sides before the experiment to remove reflex changes in heart rate from the brainstem. The investigator notes that drug 1 is a naturally occurring hormone released from the adrenal medulla. The results are shown. Before drug 1 is given, the animal\'s arterial blood gas and temperature are normal, and anesthesia depth does not change during the experiment. Drug 2 was given 30 minutes earlier and has a long-lasting effect because it binds its receptors covalently. A third agent, norepinephrine, is also tested after drug 2 and produces a much smaller rise in pressure than before drug 2.',
 ex:[
  {"t":"table","title":"Responses to drug 1","head":["Measure","Baseline","Drug 1 alone","Drug 1 after drug 2"],"rows":[["Systolic blood pressure (mm Hg)","120","170","118"],["Diastolic blood pressure (mm Hg)","80","78","56"],["Mean arterial pressure (mm Hg)","93","109","77"],["Heart rate (/min)","90","140","150"]]}
 ],
 ask:'Drug 2 is most likely which of the following?',
 c:[
  ['Hexamethonium', 'A ganglionic blocker. Epinephrine acts directly on vascular receptors, so the ganglia are not involved.'],
  ['Atropine', 'Blocks muscarinic receptors and would not change the vascular response to epinephrine; the vagi are already cut.'],
  ['Metoprolol', 'Blocking β1 would stop the rise in heart rate, which did not happen.'],
  ['Phenoxybenzamine', 'Correct. Drug 1 is epinephrine. An α-blocker removes its α1 vasoconstriction, leaving β2 vasodilation unopposed, so mean pressure falls (epinephrine reversal) while β1 still raises the heart rate.'],
  ['Propranolol', 'Blocking β1 and β2 would leave α1 effects unopposed: blood pressure would rise more and heart rate would not rise.'],
  ["Phentolamine", "Phentolamine also blocks α receptors, but reversibly; drug 2 binds its receptors covalently."]
 ],
 a:3,
 x:'Epinephrine acts on α1 (vasoconstriction), β1 (heart rate and contractility) and β2 (vasodilation in skeletal muscle). At moderate doses it raises systolic pressure and heart rate while diastolic pressure stays similar. After α-blockade, only β effects remain: β2 vasodilation lowers diastolic and mean pressure. Phenoxybenzamine (irreversible) or phentolamine (reversible) cause this. This is also why pheochromocytoma is treated with an α-blocker before a β-blocker.',
 k:'After an α-blocker, epinephrine lowers blood pressure (epinephrine reversal) because unopposed β2 vasodilation remains, while β1 still raises heart rate.'
},
{
 id:'bc6', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 14-month-old boy is brought to the emergency department because he was very hard to wake this morning and then had a seizure. For 2 days he has had vomiting and diarrhea from a stomach virus going around his day care and has eaten almost nothing. He had been healthy, with normal growth and development. His newborn screening results were never followed up after the family moved from another state. An older brother died suddenly at 18 months during a similar illness, and the death was thought to be sudden infant death. He is up to date on vaccinations. The parents are healthy and not related. His growth has been at the 40th percentile. He eats three meals and two snacks a day when well. He takes no medications and has had no accidental ingestions; the family has no diabetes medicines at home. He has not had a fever above 38.5°C. He has had no rash, cough or ear pain. Temperature is 37.9°C, pulse is 150/min and respirations are 32/min. He is lethargic with dry mucous membranes. The liver edge is palpable 4 cm below the right costal margin. Muscle tone is low. His laboratory results are shown. An infusion of 10% dextrose is started, and he wakes up within 30 minutes.',
 labs:[['Glucose','28 mg/dL'], ['Urine ketones','Negative'], ['Serum β-hydroxybutyrate','Low'], ['Ammonia','110 μmol/L (normal under 50)'], ['AST','140 U/L'], ['ALT','128 U/L'], ['Bicarbonate','17 mEq/L'], ['Plasma acylcarnitines','High octanoylcarnitine (C8)'], ['Lactate','2.2 mmol/L'], ['Insulin','Undetectable'], ['Free fatty acids','High'], ['Creatine kinase','420 U/L']],
 ask:'Which process is deficient in this child?',
 c:[
  ['Conversion of ammonia to urea in the liver', 'A urea cycle defect raises ammonia much higher and does not cause severe hypoglycemia; his mild ammonia rise is from liver stress.'],
  ['Use of ketones by the brain', 'Ketones are not being made in the first place, as shown by their absence in urine and blood.'],
  ['Release of glucose from glycogen by glucose-6-phosphatase', 'Von Gierke disease causes fasting hypoglycemia with high lactate, uric acid and triglycerides, and ketones are usually present.'],
  ['Transport of long-chain fatty acids into mitochondria by carnitine', 'Carnitine shuttle defects also cause hypoketotic hypoglycemia, but acylcarnitines would be low or show long-chain species, not C8.'],
  ['Breakdown of medium-chain fatty acids in mitochondria', 'Correct. This is medium-chain acyl-CoA dehydrogenase (MCAD) deficiency. During fasting he cannot break fatty acids down to acetyl-CoA, so he makes no ketones and cannot power gluconeogenesis: hypoketotic hypoglycemia. C8 acylcarnitine builds up.'],
  ["Breakdown of very long-chain fatty acids in peroxisomes", "Peroxisomal disorders cause low muscle tone, seizures and liver problems from birth, not episodes of hypoglycemia without ketones after fasting."]
 ],
 a:4,
 x:'In fasting, the liver uses β-oxidation of fatty acids for energy and makes ketones from the acetyl-CoA. β-oxidation also supplies the ATP and NADH that gluconeogenesis needs. MCAD deficiency (autosomal recessive, the most common fatty acid oxidation disorder) is silent until a fast or illness, then causes vomiting, lethargy, hypoketotic hypoglycemia, liver dysfunction and sometimes sudden death. Treatment: avoid fasting and give glucose during illness.',
 k:'MCAD deficiency causes hypoketotic hypoglycemia during fasting or illness, with high C8 acylcarnitine; it can mimic sudden infant death.'
},
{
 id:'bc7', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 3-day-old boy in the newborn nursery is evaluated because he is breathing fast and has stopped feeding. He was born at term after an uncomplicated pregnancy and fed well for the first day. Since then he has become sleepy and vomited several feeds. His mother\'s two brothers died in the first week of life of an unknown illness. His mother is healthy but has always avoided meat, saying it gives her headaches. Temperature is 36.9°C, pulse is 164/min and respirations are 68/min. He is lethargic and responds only to painful stimuli. The fontanelle is flat. Lungs are clear and heart sounds are normal. Tone is reduced. Blood cultures and a lumbar puncture are normal. His laboratory results are shown.',
 labs:[['Glucose','82 mg/dL'], ['Arterial pH','7.48'], ['PaCO2','28 mm Hg'], ['Bicarbonate','21 mEq/L'], ['Ammonia','620 μmol/L (normal under 50)'], ['BUN','2 mg/dL'], ['Plasma citrulline','Very low'], ['Urine orotic acid','Very high']],
 ask:'Which enzyme is most likely deficient?',
 c:[
  ['Ornithine transcarbamylase', 'Correct. OTC deficiency is X-linked (affected uncles; a carrier mother who avoids protein). Carbamoyl phosphate cannot combine with ornithine, so it spills into pyrimidine synthesis and makes orotic acid. Citrulline is low and ammonia is very high.'],
  ['Uridine monophosphate synthase', 'Hereditary orotic aciduria causes megaloblastic anemia and orotic acid in the urine, but no hyperammonemia.'],
  ['Carbamoyl phosphate synthetase I', 'Also causes hyperammonemia with low citrulline, but orotic acid is low or normal because carbamoyl phosphate is not made. It is autosomal recessive.'],
  ['Propionyl-CoA carboxylase', 'Propionic acidemia causes hyperammonemia with a severe metabolic acidosis and ketosis. This baby has respiratory alkalosis.'],
  ['Argininosuccinate synthetase', 'Citrullinemia: citrulline is very high, not low.'],
  ["N-acetylglutamate synthase", "NAGS deficiency also causes high ammonia, but orotic acid stays normal because carbamoyl phosphate is not made."]
 ],
 a:0,
 x:'Ammonia stimulates breathing, so urea cycle defects cause respiratory alkalosis, while organic acidemias cause metabolic acidosis. Urea is low. Orotic acid separates OTC deficiency (high) from CPS I deficiency (normal). Treatment: stop protein, give dextrose, ammonia scavengers (sodium benzoate, phenylbutyrate) and dialysis if severe.',
 k:'Hyperammonemia with respiratory alkalosis, low BUN, low citrulline and high urine orotic acid means ornithine transcarbamylase deficiency, the most common urea cycle disorder (X-linked).'
},
{
 id:'bc8', s:'Biochem & genetics', d:'Genetics',
 q:'A 38-year-old man comes to the clinic because of 1 year of clumsiness, fidgety movements and irritability. His wife says he has become impulsive, has lost interest in his hobbies and was recently fired from his job as an accountant for making careless errors. He has dropped things and sometimes makes jerky, dance-like movements of his hands and face that he seems unaware of. His father had similar problems that began at age 48 and died in a nursing home at 61; his paternal grandmother was said to have become \'odd\' in her 60s. He has two children, ages 10 and 7. He takes no medications and does not use drugs. He has no history of rheumatic fever or recent strep throat, and he does not take any drugs that block dopamine. His brain MRI has no strokes. His thyroid tests are normal. His wife says he has had trouble sleeping and has lost 5 kg. He has never had a stroke or seizure. Vital signs are normal. He has brief, irregular, flowing movements of the fingers, face and trunk. He cannot keep his tongue out for more than a few seconds. Eye movements are slow to start. Memory is mildly impaired. MRI shows atrophy of the caudate nuclei. Genetic testing results for the family are shown.',
 ex:[
  {"t":"pedigree","title":"Family pedigree","people":[{"id":"g1","g":1,"x":1,"sex":"m"},{"id":"g2","g":1,"x":2,"sex":"f","a":1,"d":1,"note":"onset ~62"},{"id":"fa","g":2,"x":2,"sex":"m","a":1,"d":1,"note":"onset 48"},{"id":"mo","g":2,"x":3,"sex":"f"},{"id":"pt","g":3,"x":2,"sex":"m","a":1,"p":1,"note":"onset 37"},{"id":"wi","g":3,"x":3,"sex":"f"},{"id":"k1","g":4,"x":2,"sex":"u","note":"age 10"},{"id":"k2","g":4,"x":3,"sex":"u","note":"age 7"}],"couples":[{"m":"g1","f":"g2","kids":["fa"]},{"m":"fa","f":"mo","kids":["pt"]},{"m":"pt","f":"wi","kids":["k1","k2"]}]},
  {"t":"table","title":"CAG repeat number in the HTT gene","head":["Person","Age at symptom onset","Repeats on longer copy"],"rows":[["Paternal grandmother","About 62","41"],["Father","48","44"],["Patient","37","51"]]}
 ],
 labs:[['TSH','Normal'], ['Ceruloplasmin','Normal'], ['Vitamin B12','Normal'], ['Smear for acanthocytes','None seen']],
 ask:'Which phenomenon explains the pattern seen in this family?',
 c:[
  ['Incomplete penetrance', 'Means some people with the variant never get the disease. Every carrier here was affected.'],
  ['Anticipation, from expansion of an unstable repeat when passed through the father', 'Correct. Huntington disease is autosomal dominant with a CAG repeat in HTT. The repeat tends to grow when passed on, especially through sperm, so symptoms start earlier and are more severe in each generation.'],
  ['Variable expressivity from a mitochondrial variant', 'Mitochondrial disorders pass only from mothers. Here it passed from father to son.'],
  ['Germline mosaicism', 'Means a parent carries the variant only in some of their eggs or sperm; it explains affected children of unaffected parents.'],
  ['Genomic imprinting', 'Means only one parent\'s copy is expressed, as in Prader-Willi and Angelman syndromes; it does not explain earlier onset with growing repeat size.'],
  ["Uniparental disomy", "Uniparental disomy causes disease when both copies of a chromosome come from one parent, as in Prader-Willi syndrome, not earlier onset in each generation."]
 ],
 a:1,
 x:'Trinucleotide repeat disorders show anticipation. Huntington disease (CAG, chromosome 4, expands through fathers) causes chorea, behavior change and dementia with caudate atrophy and loss of GABA neurons. Other repeat diseases: fragile X (CGG, expands through mothers), myotonic dystrophy (CTG, expands through mothers, congenital form), Friedreich ataxia (GAA, autosomal recessive).',
 k:'Huntington disease is an autosomal dominant CAG repeat disorder that shows anticipation, mainly when passed through the father; caudate atrophy and chorea are typical.'
},
{
 id:'bc9', s:'Biochem & genetics', d:'Genetics',
 q:'A 22-year-old man comes to the clinic because of painless loss of vision in his right eye over 2 weeks, followed 6 weeks later by the same in his left eye. He now cannot read or recognize faces but can see around the edges of his vision. He has no eye pain, and colors look washed out. He works as a delivery driver, smokes half a pack a day and drinks alcohol on weekends. He takes no medications. He has had no numbness, weakness or bladder problems. His mother\'s brother lost his vision in his 20s, and his mother\'s sister has a son with the same problem. His mother and his own sister have normal vision. He has had no hearing loss, heart rhythm problems or seizures. He has not taken ethambutol, linezolid or methanol. His vitamin B12 and folate are normal. He drinks about 10 alcoholic drinks a week and has been trying to quit smoking. He has had no eye pain with movement and no numbness or weakness in his arms or legs. Visual acuity is counting fingers in both eyes, with large central blind spots. The optic discs look swollen with small twisting blood vessels around them, and there is no leakage on dye testing. MRI of the brain and orbits is normal. Genetic testing finds a point variant in a gene for a subunit of complex I of the electron transport chain.',
 labs:[['Vitamin B12','Normal'], ['Folate','Normal'], ['Lactate','1.2 mmol/L'], ['Aquaporin-4 antibodies','Negative']],
 ex:[{"t":"pedigree","title":"Family pedigree (vision loss)","people":[{"id":"g1","g":1,"x":2,"sex":"m"},{"id":"g2","g":1,"x":3,"sex":"f"},{"id":"fa","g":2,"x":1,"sex":"m"},{"id":"mo","g":2,"x":2,"sex":"f"},{"id":"un","g":2,"x":3,"sex":"m","a":1},{"id":"au","g":2,"x":4,"sex":"f"},{"id":"ah","g":2,"x":5,"sex":"m"},{"id":"pt","g":3,"x":1,"sex":"m","a":1,"p":1},{"id":"si","g":3,"x":2,"sex":"f"},{"id":"co","g":3,"x":4.5,"sex":"m","a":1}],"couples":[{"m":"g1","f":"g2","kids":["mo","un","au"]},{"m":"fa","f":"mo","kids":["pt","si"]},{"m":"ah","f":"au","kids":["co"]}]}],
 ask:'Which statement about inheritance of this condition is correct?',
 c:[
  ['His sister\'s children cannot inherit the variant', 'His sister, like his mother, almost certainly carries the variant and can pass it to all her children.'],
  ['Every person who carries the variant will lose vision', 'Penetrance in LHON is incomplete and higher in men; many carriers, like his mother and sister, never lose vision.'],
  ['All of his children will be unaffected by his variant', 'Correct. This is Leber hereditary optic neuropathy, a mitochondrial disorder. Mitochondria pass only through the egg, so an affected man does not pass the variant on.'],
  ['All of his daughters will be carriers', 'This describes X-linked recessive inheritance. A mitochondrial variant is not passed by men at all.'],
  ['Half of his sons will be affected', 'This describes autosomal dominant inheritance, which would allow father-to-son transmission.'],
  ["A quarter of his children will be affected", "A quarter is the risk for autosomal recessive conditions; this one is mitochondrial and is not passed through fathers."]
 ],
 a:2,
 x:'Mitochondrial inheritance: passed from a mother to all her children; never from a father. Disease severity varies because cells hold a mixture of normal and variant mitochondria (heteroplasmy). Examples: LHON (bilateral painless central vision loss in young men), MELAS (myopathy, lactic acidosis, stroke-like episodes) and MERRF (myoclonic epilepsy, ragged red fibers).',
 k:'Mitochondrial disorders such as Leber hereditary optic neuropathy pass only from mothers to all their children; affected men do not transmit them. Severity varies with heteroplasmy.'
},
{
 id:'bc10', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 10-day-old girl is brought to the emergency department because of vomiting after every feed for 4 days, yellow skin and poor weight gain. She is breastfed every 2–3 hours. She was born at term after an uncomplicated pregnancy and weighed 3.4 kg at birth; she now weighs 3.0 kg. Her newborn screening result has not come back yet because the family moved soon after birth. Her parents are healthy and have no other children. Temperature is 36.2°C, pulse is 172/min and respirations are 52/min. She is lethargic and jaundiced. The liver is firm and palpable 4 cm below the right costal margin. There are white opacities in the lenses of both eyes on red reflex testing. Blood glucose is 38 mg/dL, total bilirubin is 16 mg/dL with a direct fraction of 6 mg/dL, ALT is 210 U/L and PT is prolonged. Urine tests positive for reducing substances but negative for glucose on dipstick. Blood cultures grow Escherichia coli.',
 ask:'Which enzyme is most likely deficient?',
 c:[
  ['Galactokinase', 'Galactokinase deficiency causes cataracts from galactitol, but babies are otherwise well, with no liver failure or sepsis.'],
  ['Glucose-6-phosphatase', 'Von Gierke disease causes hypoglycemia and a large liver but no cataracts or reducing sugars in urine.'],
  ['Aldolase B', 'Hereditary fructose intolerance causes similar liver injury and hypoglycemia, but only after fructose or sucrose is introduced, not in a breastfed newborn.'],
  ['Galactose-1-phosphate uridyltransferase', 'Correct. Classic galactosemia: galactose from breast milk lactose builds up as galactose-1-phosphate, which damages the liver, kidneys and brain. Galactitol causes cataracts. These babies are prone to E. coli sepsis. Stop all lactose at once.'],
  ['Lactase', 'Lactase deficiency causes diarrhea and bloating, not liver failure, cataracts or sepsis.'],
  ["Uridine diphosphate galactose-4-epimerase", "Epimerase deficiency is very rare and usually mild, without the severe liver disease and cataracts seen here."]
 ],
 a:3,
 x:'Reducing substances in urine with a negative glucose dipstick (which tests only glucose) point to another sugar, here galactose. Classic galactosemia is autosomal recessive and presents in the first weeks of milk feeding with vomiting, jaundice, liver failure, cataracts, hypoglycemia and E. coli sepsis. Even with a galactose-free diet, many have learning problems and ovarian failure later.',
 k:'Classic galactosemia (GALT deficiency) causes vomiting, jaundice, liver failure, cataracts and E. coli sepsis in milk-fed newborns; remove all galactose and lactose.'
},
{
 id:'bc11', s:'Biochem & genetics', d:'Genetics',
 q:'A 34-year-old man comes to the clinic after his 58-year-old father had a heart attack. His father has had high cholesterol since his 30s, and his paternal uncle died of a heart attack at 46. The patient feels well and runs 3 times a week. He works as a firefighter, does not smoke and drinks alcohol rarely. He eats a diet that he describes as healthy. He takes no medications. His 6-year-old son is healthy. He has had no chest pain, shortness of breath or calf pain when walking. He has no thyroid, liver or kidney disease. He drinks no sugary drinks and his weight is stable. His mother had a normal cholesterol level at her last check. His 6-year-old son has had no cholesterol test. His sister, age 38, has \'borderline\' cholesterol and takes no medicine. He has no tendon pain. Temperature is 36.7°C, pulse is 62/min and blood pressure is 122/76 mm Hg. BMI is 24. There are firm, yellow nodules on the Achilles tendons and on the tendons over the knuckles of both hands, and gray-white rings at the edges of both corneas. Heart sounds are normal and there are no bruits. TSH, fasting glucose, liver tests and urine protein are normal. His fasting lipid panel is shown.',
 labs:[['Total cholesterol','390 mg/dL'], ['LDL cholesterol','310 mg/dL'], ['HDL cholesterol','48 mg/dL'], ['Triglycerides','140 mg/dL'], ['Fasting plasma appearance','Clear'], ['Glucose, fasting','90 mg/dL'], ['Hemoglobin A1c','5.3%'], ['Lipoprotein(a)','Normal']],
 ask:'This condition most likely results from a defect in which of the following?',
 c:[
  ['Microsomal triglyceride transfer protein', 'Its absence causes abetalipoproteinemia with very low lipids and fat malabsorption.'],
  ['Apolipoprotein E', 'ApoE2 homozygosity causes dysbetalipoproteinemia with high remnants and palmar xanthomas; cholesterol and triglycerides are both high.'],
  ['Lipoprotein lipase', 'LPL deficiency raises chylomicrons and triglycerides (milky plasma) and causes pancreatitis, not high LDL.'],
  ['HMG-CoA reductase overactivity', 'Overactive cholesterol synthesis is not the cause; statins inhibit this enzyme and are the first treatment.'],
  ['The receptor that removes LDL from the blood', 'Correct. Familial hypercholesterolemia is usually caused by variants in the LDL receptor gene (autosomal dominant). The liver cannot take up LDL, so LDL rises from birth, causing tendon xanthomas and early coronary disease.'],
  ["Apolipoprotein B-48", "Apo B-48 is used in chylomicrons; its loss causes fat malabsorption, not high LDL."]
 ],
 a:4,
 x:'Familial hypercholesterolemia affects about 1 in 250 people in its heterozygous form (LDL often 190–400 mg/dL) and causes coronary disease in the 30s to 50s. Homozygotes have LDL above 500 and may have heart attacks in childhood. Variants in APOB (which binds the receptor) and gain-of-function variants in PCSK9 (which degrades the receptor) cause the same picture. Treatment: high-intensity statins, ezetimibe and PCSK9 inhibitors; test first-degree relatives, including children.',
 k:'Familial hypercholesterolemia is an autosomal dominant LDL receptor defect causing very high LDL, tendon xanthomas, corneal arcus and early coronary disease.'
},
{
 id:'bc12', s:'Biochem & genetics', d:'Genetics',
 q:'A 4-year-old boy is brought to the clinic because he is always hungry. He sneaks food from the pantry and has taken food from the trash. He was very floppy and fed poorly as a newborn and needed tube feeding for 6 weeks. He walked at 2 years and spoke his first words at 2½ years. He has temper tantrums, especially around food, and picks at his skin. His parents are healthy and not related, and his older sister is developing normally. He is fully vaccinated. Weight is above the 97th percentile and height is at the 10th percentile. His mother had a normal pregnancy, but she noted he moved less in the womb than her daughter had. He had trouble sucking and needed special nipples. He has no seizures and walks without falling. His parents describe him as affectionate and stubborn. He sleeps well but snores. He enjoys puzzles. He has had no seizures, and his hearing and vision screens were normal. He takes no medications. Temperature is 36.8°C, pulse is 98/min and blood pressure is 102/64 mm Hg. He has almond-shaped eyes, a narrow forehead, a thin upper lip, and small hands and feet. Both testes are undescended, and the penis and scrotum are small. Muscle tone is mildly low. Chromosome analysis shows a small deletion on chromosome 15q11–q13. Methylation testing confirms which parent\'s copy is missing.',
 labs:[['Glucose','92 mg/dL'], ['TSH','Normal'], ['IGF-1','Low for age']],
 ask:'This deletion most likely involves the chromosome inherited from which parent, and why does it cause disease?',
 c:[
  ['The father; the mother\'s copy of this region is normally silenced', 'Correct. This is Prader-Willi syndrome. Genes in 15q11–q13 are imprinted: only the father\'s copy is active. Losing the father\'s copy (by deletion, or two maternal copies by uniparental disomy) leaves no working copy.'],
  ['The father; the deletion is X-linked recessive', 'Chromosome 15 is an autosome.'],
  ['The mother; the father\'s copy of this region is normally silenced', 'Loss of the mother\'s active copy (UBE3A) causes Angelman syndrome: happy demeanor, seizures, ataxia and severe speech delay.'],
  ['Either parent; the region is needed in two copies (haploinsufficiency)', 'A deletion from the mother would cause Angelman syndrome, not Prader-Willi. The parent of origin matters.'],
  ['The mother; mitochondrial DNA is passed only from mothers', 'Chromosome 15 is nuclear DNA, not mitochondrial.'],
  ["The mother; the region is needed for mitochondrial function", "This region is not mitochondrial; the disease depends on which parent's copy of chromosome 15 is lost."]
 ],
 a:0,
 x:'Imprinting means a gene is expressed from only one parent\'s copy because the other is methylated and silenced. Prader-Willi syndrome (missing paternal 15q11–q13): neonatal hypotonia and poor feeding, then insatiable hunger and obesity, short stature, small hands and feet, hypogonadism and mild intellectual disability. About 70% are paternal deletions and 25% maternal uniparental disomy. Angelman syndrome is the mirror image (missing maternal UBE3A).',
 k:'Prader-Willi syndrome results from loss of the paternal 15q11–q13 region (deletion or maternal uniparental disomy); losing the maternal copy causes Angelman syndrome.'
},
{
 id:'ne6', s:'Neurology', d:'Anatomy',
 q:'A 28-year-old woman comes to the clinic because of 5 days of double vision when she looks to either side. Eighteen months ago she had blurred vision and pain on moving her right eye that improved over 6 weeks without treatment. Last year she had numbness of her left leg for 3 weeks. She also says that bending her neck forward sends an electric feeling down her back. She works as a graphic designer, does not smoke and drinks alcohol socially. She takes an oral contraceptive. Her symptoms get worse after a hot shower. She has had no fever, rash, joint pain or dry eyes and mouth. She has not traveled outside the country and has no tick bites. She has had no bladder urgency or constipation. Her maternal aunt has multiple sclerosis and uses a cane. She sleeps 7 hours a night but feels tired most afternoons. Temperature is 36.8°C, pulse is 72/min and blood pressure is 116/72 mm Hg. When she looks to the right, her left eye does not move inward past the midline, and her right eye shows jerking nystagmus as it moves outward. When she looks to the left, the opposite happens. Both eyes move inward normally when she focuses on a near object. The right pupil constricts less than the left when light is swung from the left eye to the right. Reflexes are brisk in the legs, and the toes point upward on plantar stimulation on both sides. MRI shows several oval white-matter lesions perpendicular to the lateral ventricles.',
 labs:[['Vitamin B12','Normal'], ['Antinuclear antibodies','Negative'], ['CSF oligoclonal bands','Present (not in serum)'], ['CSF white cells','6/mm³']],
 ask:'Damage to which structure best explains her eye movement findings?',
 c:[
  ['Abducens nerve on both sides', 'Would stop each eye from moving outward. Here outward movement works, with nystagmus.'],
  ['Medial longitudinal fasciculus on both sides', 'Correct. This is bilateral internuclear ophthalmoplegia. The MLF carries signals from the abducens nucleus on one side to the opposite oculomotor nucleus so that the eyes move together. A lesion stops the eye on the side of the lesion from moving inward on side gaze; convergence is spared because it uses a different pathway.'],
  ['Paramedian pontine reticular formation', 'A lesion would stop both eyes from looking toward that side (horizontal gaze palsy).'],
  ['Oculomotor nerve on both sides', 'Would also cause ptosis, dilated pupils, and loss of convergence. Convergence is normal.'],
  ['Frontal eye fields', 'A lesion causes the eyes to deviate toward the side of the lesion, not this pattern.'],
  ["Right abducens nucleus", "A lesion of the abducens nucleus stops both eyes from looking to that side; here each eye moves outward normally and only inward movement fails."]
 ],
 a:1,
 x:'Multiple sclerosis lesions are separated in time and space: optic neuritis, sensory symptoms, Lhermitte sign, Uhthoff phenomenon (worse with heat) and internuclear ophthalmoplegia. Bilateral INO in a young person strongly suggests MS; in older people a unilateral INO is more often a stroke. CSF shows oligoclonal bands.',
 k:'Internuclear ophthalmoplegia comes from a lesion in the medial longitudinal fasciculus: the eye on the side of the lesion cannot adduct on lateral gaze, the other eye has nystagmus, and convergence is spared. Bilateral INO suggests multiple sclerosis.'
},
{
 id:'ne7', s:'Neurology', d:'Anatomy',
 q:'A 19-year-old man is brought to the emergency department 2 hours after he was hit on the right side of his head by a baseball during a game. He lost consciousness for about 1 minute, then woke, said he was fine, and walked to the dugout. Over the last 30 minutes he has developed a worsening headache, vomited twice and become very sleepy. He has no medical problems and takes no medications. He does not use alcohol or drugs. He plays catcher for his college baseball team and was not wearing a helmet when he was hit. He has no history of seizures or bleeding problems, and he takes no aspirin or other blood thinners. His teammates say he was talking normally and joking for about an hour after the injury before he became quiet. He has not had a recent illness. Temperature is 36.9°C, pulse is 52/min, respirations are 10/min and irregular, and blood pressure is 172/96 mm Hg. He opens his eyes only to pain and mumbles words. The right pupil is 6 mm and reacts sluggishly; the left is 3 mm and reactive. He moves his right arm and leg normally to pain, but his left arm and leg move weakly. There is a swollen bruise above and in front of the right ear. A noncontrast head CT shows a lens-shaped collection of blood next to the right temporal bone that does not cross the skull suture lines, and a fracture of the thin part of the temporal bone.',
 labs:[['Hemoglobin','14.8 g/dL'], ['Platelets','248,000/mm³'], ['PT / INR','12 s / 1.0'], ['Glucose','108 mg/dL']],
 ask:'Which vessel was most likely torn?',
 c:[
  ['Berry aneurysm of the circle of Willis', 'Causes subarachnoid bleeding with a sudden thunderclap headache, not a lens-shaped collection after trauma.'],
  ['Lenticulostriate arteries', 'Rupture causes deep brain bleeds in the basal ganglia, usually from chronic hypertension.'],
  ['Middle meningeal artery', 'Correct. This is an epidural hematoma. The artery runs under the pterion, where the skull is thin. Arterial bleeding strips the dura from the skull, forming a biconvex collection limited by sutures. The lucid interval is classic. The rising pressure is pushing the temporal lobe under the tentorium (dilated right pupil, Cushing reflex).'],
  ['Superior sagittal sinus', 'A tear here would bleed along the midline, not over the temporal bone.'],
  ['Bridging veins between the cortex and dural sinuses', 'These tear in subdural hematomas, which are crescent-shaped, cross sutures and are common in older adults and people who drink heavily.'],
  ["Anterior cerebral artery branches", "A torn cerebral artery causes bleeding into the brain or under the arachnoid, not a lens-shaped collection after a temporal skull fracture."]
 ],
 a:2,
 x:'Epidural hematoma: skull fracture at the pterion, middle meningeal artery (a branch of the maxillary artery), lucid interval, then rapid decline. Biconvex on CT and does not cross sutures. Needs urgent surgery. Uncal herniation compresses the oculomotor nerve on the same side (dilated pupil) and can compress the opposite cerebral peduncle against the tentorium.',
 k:'Epidural hematoma is from a torn middle meningeal artery after temporal bone fracture: lens-shaped on CT, does not cross sutures, often with a lucid interval.'
},
{
 id:'ne8', s:'Neurology', d:'Immunology',
 q:'A 42-year-old man comes to the emergency department because of 5 days of tingling in his feet and hands followed by weakness that started in his legs and has spread upward. Today he cannot climb stairs and has trouble lifting his arms to comb his hair. He has had a dull ache in his lower back. Three weeks ago he had 4 days of bloody diarrhea after eating undercooked chicken at a barbecue. He works as a high school math teacher. He has hypertension treated with lisinopril. He received an influenza vaccine 4 months ago. He has had no recent surgery, tick bites or travel outside the country, and he has not eaten home-canned foods. He does not drink alcohol heavily and has no diabetes. His symptoms have worsened each day. He has had trouble urinating since yesterday, and his heart races when he stands. His wife says his voice has become weaker. Temperature is 37.0°C, pulse ranges from 58 to 122/min, respirations are 20/min and blood pressure swings from 98/60 to 168/100 mm Hg. Strength is 3/5 in the legs and 4/5 in the arms. Reflexes are absent everywhere. Sensation to vibration is mildly reduced in the toes. He has mild weakness of both sides of his face. Forced vital capacity is 2.1 L (55% of predicted). Cerebrospinal fluid results are shown.',
 labs:[['CSF opening pressure','14 cm H2O'], ['CSF white cells','2/mm³'], ['CSF protein','182 mg/dL (normal 15–45)'], ['CSF glucose','64 mg/dL (serum 98 mg/dL)'], ['CSF Gram stain','No organisms'], ['Glucose','102 mg/dL'], ['Potassium','4.1 mEq/L'], ['Creatine kinase','Normal'], ['Stool culture (3 weeks ago)','Campylobacter jejuni']],
 ask:'Which process is most likely responsible for his weakness?',
 c:[
  ['Antibodies against acetylcholine receptors at the neuromuscular junction', 'Myasthenia gravis causes fatigable weakness with normal reflexes and sensation, and the CSF is normal.'],
  ['Direct viral invasion of anterior horn cells', 'Poliomyelitis causes asymmetric weakness without sensory symptoms, and the CSF shows many white cells.'],
  ['T-cell attack on myelin in the central nervous system', 'Multiple sclerosis affects the brain and spinal cord, giving brisk reflexes, not absent ones.'],
  ['Antibodies against bacterial sugars that cross-react with peripheral nerve gangliosides', 'Correct. This is Guillain-Barré syndrome after Campylobacter jejuni infection. Molecular mimicry causes immune attack on peripheral nerve myelin or axons: rising weakness, lost reflexes, autonomic swings and high CSF protein with few cells.'],
  ['A toxin that blocks acetylcholine release', 'Botulism causes descending weakness starting with the eyes and throat, with dilated pupils and normal sensation.'],
  ["Low serum potassium from diarrhea", "Low potassium can cause weakness but not lost reflexes with rising protein and normal cells in the spinal fluid."],
  ["Ticks attached to the scalp releasing a neurotoxin", "Tick paralysis causes rising weakness too, but it recovers within hours of removing the tick and has normal spinal fluid protein."]
 ],
 a:3,
 x:'Guillain-Barré syndrome: ascending symmetric weakness with areflexia over days to weeks, often 1–4 weeks after Campylobacter, cytomegalovirus, Epstein-Barr virus or Zika infection. CSF shows albuminocytologic dissociation (high protein, normal cell count). Danger signs: falling vital capacity and autonomic instability. Treatment: IV immunoglobulin or plasma exchange; steroids do not help.',
 k:'Guillain-Barré syndrome follows infection (often Campylobacter) and causes ascending weakness, areflexia, autonomic instability and high CSF protein with normal cells; watch vital capacity.'
},
{
 id:'ne9', s:'Neurology', d:'Biochemistry',
 q:'A 51-year-old man is brought to the emergency department by police after he was found confused in a park. He is known to the staff from previous visits for alcohol intoxication. He says he is at a bus station and cannot say the date. He has been drinking about a liter of vodka a day for years and eats little. He has no known other medical conditions and takes no medications. He was discharged from a detoxification program 3 weeks ago and resumed drinking a week later. He has had vomiting off and on for several days. He has no known liver disease, and he has not had a seizure. He is not taking any medications and has not used drugs. He has no history of head injury. Temperature is 36.2°C, pulse is 102/min and blood pressure is 112/70 mm Hg. He is thin. When he looks to either side, both eyes jerk, and he cannot move his right eye outward fully. He walks with a wide, staggering gait and cannot stand with his feet together. There is no asterixis. Fingerstick glucose is 64 mg/dL. Blood alcohol level is 40 mg/dL. Head CT shows no bleeding. The emergency physician plans to give an IV infusion of 5% dextrose for his low glucose and asks the nurse to give another drug first.',
 labs:[['Sodium','134 mEq/L'], ['Potassium','3.3 mEq/L'], ['Magnesium','1.4 mg/dL'], ['AST / ALT','112 / 48 U/L'], ['Mean corpuscular volume','104 fL'], ['Ammonia','Normal']],
 ask:'The drug given first is a cofactor for which enzyme?',
 c:[
  ['Pyruvate carboxylase', 'Needs biotin.'],
  ['Alanine aminotransferase', 'Needs pyridoxine (vitamin B6).'],
  ['Lysyl oxidase', 'Needs copper, not thiamine.'],
  ['Methylmalonyl-CoA mutase', 'Needs vitamin B12.'],
  ['Pyruvate dehydrogenase', 'Correct. Thiamine (vitamin B1) as thiamine pyrophosphate is a cofactor for pyruvate dehydrogenase, α-ketoglutarate dehydrogenase, branched-chain ketoacid dehydrogenase and transketolase. Giving glucose without thiamine can worsen Wernicke encephalopathy by pushing glucose metabolism through these thiamine-dependent steps.'],
  ["Propionyl-CoA carboxylase", "Propionyl-CoA carboxylase needs biotin, not thiamine."]
 ],
 a:4,
 x:'Wernicke encephalopathy: confusion, ophthalmoplegia (often sixth nerve palsy and nystagmus) and ataxia from thiamine deficiency, usually in heavy drinkers or people with malnutrition or long vomiting. The mammillary bodies and areas around the third ventricle are damaged. Without treatment it can progress to Korsakoff syndrome, with permanent memory loss and confabulation. Give IV thiamine before or with glucose.',
 k:'Give thiamine before glucose to people at risk of Wernicke encephalopathy; thiamine pyrophosphate is a cofactor for pyruvate dehydrogenase, α-ketoglutarate dehydrogenase and transketolase.'
},
{
 id:'ne10', s:'Neurology', d:'Anatomy',
 q:'A 24-year-old man is brought to the emergency department 1 hour after he was stabbed in the back during a fight outside a bar. He says he cannot move his right leg. He has no medical problems, takes no medications and drank four beers this evening. He works as a delivery driver and lives with his girlfriend. He has had no previous back problems. He takes no medications and has no allergies. He did not hit his head and has had no loss of consciousness. He feels no pain or numbness in his arms or chest. He urinated without difficulty after arrival. Temperature is 36.8°C, pulse is 98/min, respirations are 18/min and blood pressure is 128/80 mm Hg. There is a 2-cm stab wound just to the right of the midline over the 10th thoracic vertebra, with no active bleeding. Breath sounds are equal and the abdomen is soft. Arm strength is normal. His neurologic findings in the legs are shown. Rectal tone is normal. CT shows a knife track ending at the right side of the spinal canal at T10 with a small amount of blood in the canal.',
 ex:[
  {"t":"table","title":"Neurologic examination of the legs","head":["Finding","Right leg","Left leg"],"rows":[["Strength","0/5","5/5"],["Knee and ankle reflexes","Increased (on recheck at 3 days)","Normal"],["Plantar response","Toes go up","Toes go down"],["Vibration and joint position","Lost","Normal"],["Pain and temperature","Normal","Lost below the T12 level"]]}
 ],
 labs:[['Hemoglobin','14.2 g/dL'], ['Blood alcohol','90 mg/dL'], ['Urinalysis','Normal']],
 ask:'Which statement best explains the pattern of sensory loss?',
 c:[
  ['Pain and temperature fibers cross within 1–2 segments of entering the cord, while vibration and position fibers ascend on the same side', 'Correct. This is Brown-Séquard syndrome (hemisection of the cord). The dorsal columns and the corticospinal tract on the injured side are cut, giving same-side weakness and loss of vibration and position. The spinothalamic tract carries fibers from the opposite side, so pain and temperature are lost on the other side starting a little below the injury.'],
  ['The injury damaged the anterior spinal artery', 'Anterior cord syndrome causes weakness and pain and temperature loss on both sides with vibration spared.'],
  ['Both pain and position fibers cross in the medulla', 'Only the dorsal column pathway crosses in the medulla; spinothalamic fibers cross in the spinal cord.'],
  ['The corticospinal tract carries pain fibers', 'The corticospinal tract carries motor commands.'],
  ['The injury damaged only the dorsal root on the left', 'A dorsal root injury causes loss in one dermatome only, not everything below a level.'],
  ["The injury damaged the dorsal columns on both sides", "Damage to both dorsal columns would cause loss of vibration and position on both sides, not loss of pain on one side and position on the other."]
 ],
 a:0,
 x:'Spinal tracts: dorsal columns (fine touch, vibration, position) ascend on the same side and cross in the medulla; the lateral spinothalamic tract (pain and temperature) crosses in the anterior white commissure within 1–2 levels; the lateral corticospinal tract (motor) has already crossed in the medulla. Hemisection: same-side weakness and dorsal column loss below the lesion, opposite-side pain and temperature loss starting 1–2 levels below. Reflexes may be absent at first (spinal shock) and then become brisk.',
 k:'Brown-Séquard syndrome: same-side weakness and loss of vibration and position, opposite-side loss of pain and temperature beginning 1–2 levels below the lesion.'
},
{
 id:'ne11', s:'Neurology', d:'Microbiology',
 q:'A 72-year-old man is brought to the emergency department by his wife because of 1 day of fever, severe headache and confusion. He has had a kidney transplant for 6 years and takes tacrolimus, mycophenolate and prednisone. Over the past week he has eaten soft cheese from a farmers\' market and deli turkey sandwiches. He has had no rash, cough or diarrhea, and he has not traveled. He received a pneumococcal vaccine 3 years ago. He lives with his wife and is a retired accountant. He has had no recent ear infection, sinus infection, head injury or neurosurgery. His wife has had no symptoms. His transplant kidney has worked well, and his last tacrolimus level was in range. He has not had seizures. He has no pets, and he has not been around anyone with a rash. Temperature is 39.1°C, pulse is 112/min and blood pressure is 142/86 mm Hg. He is oriented to person only. His neck is stiff, and bending it causes his hips and knees to flex. There is no rash. Head CT shows no mass. Lumbar puncture results are shown. A Gram stain of the CSF shows a few short gram-positive rods, some in chains. Culture is pending, and the organism later shows tumbling movement in broth at room temperature.',
 labs:[['CSF opening pressure','28 cm H2O'], ['CSF white cells','860/mm³ (70% neutrophils)'], ['CSF protein','164 mg/dL'], ['CSF glucose','30 mg/dL (serum 118 mg/dL)'], ['White cells (blood)','14,200/mm³'], ['Creatinine','1.4 mg/dL (baseline 1.3)'], ['Glucose','118 mg/dL'], ['Blood cultures','Gram-positive rods (preliminary)']],
 ask:'Which antibiotic must be part of his treatment to cover this organism?',
 c:[
  ['Acyclovir alone', 'Treats herpes simplex encephalitis; this CSF shows bacterial meningitis (many neutrophils, low glucose).'],
  ['Ampicillin', 'Correct. Listeria monocytogenes causes meningitis in people over 50, newborns, pregnant women and people with weak cell-mediated immunity. It is naturally resistant to cephalosporins, so ampicillin must be added.'],
  ['Metronidazole', 'Covers anaerobes and Clostridioides difficile, not Listeria.'],
  ['Vancomycin alone', 'Covers resistant pneumococcus, but it is not reliable against Listeria and would leave it untreated.'],
  ['Ceftriaxone alone', 'Covers pneumococcus and meningococcus, but cephalosporins do not work against Listeria.'],
  ["Trimethoprim-sulfamethoxazole alone", "This combination covers Listeria in people allergic to penicillin, but it is not the usual first choice and does not cover pneumococcus alone."]
 ],
 a:1,
 x:'Bacterial meningitis CSF: high pressure, many neutrophils, high protein and low glucose. Listeria is a gram-positive rod with tumbling motility that grows in the cold (refrigerated deli meats, soft cheeses, unpasteurized milk) and lives inside cells, so T-cell immunity controls it. Empiric meningitis treatment in adults over 50 or with weak immunity: vancomycin plus ceftriaxone plus ampicillin.',
 k:'Add ampicillin for meningitis in adults over 50, newborns, pregnant women and people with weak cell-mediated immunity, to cover Listeria, which resists cephalosporins.'
},
{
 id:'ne12', s:'Neurology', d:'Pathology',
 q:'A 58-year-old man comes to the clinic because of 8 months of weakness in his right hand. He has trouble turning keys and buttoning his shirt. More recently his left leg has become stiff and he trips on curbs. His wife says his speech has become slurred and he sometimes chokes on liquids. He has noticed muscle twitching in his arms. He has had no numbness, pain, bladder problems or double vision. He works as an electrician and has no family history of neurologic disease. He takes no medications. He has had no recent infection, and his weight has dropped 4 kg over the past 6 months because chewing tires him. He takes no statins. He has never had neck surgery or radiation. His wife says he laughs or cries suddenly at times without feeling that emotion. He sleeps well and has no memory problems. Vital signs are normal. There is wasting of the small muscles of the right hand and the tongue, with twitching of the tongue at rest. Strength is 3/5 in right hand muscles and 4/5 in the left leg. Reflexes are brisk in all four limbs, including the weak, wasted right arm, and the jaw jerk is brisk. The toes go up on both sides. Sensation is normal everywhere. Eye movements and bladder function are normal. MRI of the brain and cervical spine is normal.',
 labs:[['Creatine kinase','280 U/L (mildly high)'], ['Vitamin B12','Normal'], ['TSH','Normal'], ['Calcium','9.4 mg/dL'], ['Electromyography','Widespread denervation with fasciculations in arm, leg and tongue muscles']],
 ask:'Which cells are most likely degenerating?',
 c:[
  ['Dopaminergic neurons in the substantia nigra', 'Their loss causes Parkinson disease, with rigidity, tremor and slowness but no weakness or wasting.'],
  ['Oligodendrocytes in the brain and spinal cord', 'Demyelination in multiple sclerosis does not cause wasting and fasciculations.'],
  ['Upper motor neurons in the motor cortex and lower motor neurons in the brainstem and spinal cord', 'Correct. This is amyotrophic lateral sclerosis. Signs of both upper motor neuron damage (brisk reflexes, upward toes, stiffness) and lower motor neuron damage (wasting, twitching) in several regions, with normal sensation.'],
  ['Schwann cells', 'Peripheral nerve demyelination reduces reflexes and causes sensory symptoms.'],
  ['Dorsal root ganglion cells', 'Damage would cause loss of sensation and reflexes, not brisk reflexes with normal sensation.'],
  ["Lower motor neurons only, in the spinal cord", "Loss of lower motor neurons alone would not cause brisk reflexes and up-going toes."]
 ],
 a:2,
 x:'ALS combines upper and lower motor neuron signs. Sensation, eye movements and bladder function are spared. Some familial cases involve SOD1 or C9orf72 variants. Riluzole (reduces glutamate release) and edaravone modestly slow progression. Death is usually from respiratory failure within 3–5 years.',
 k:'Amyotrophic lateral sclerosis destroys upper and lower motor neurons, giving wasting and fasciculations together with brisk reflexes and Babinski signs, with normal sensation.'
},
{
 id:'ne13', s:'Neurology', d:'Pharmacology',
 q:'A 7-year-old girl is brought to the clinic because her teacher has noticed that she \'zones out\' many times each day. During these spells, which last 5 to 10 seconds, she stops talking mid-sentence, stares and sometimes flutters her eyelids, then carries on as if nothing happened. She does not fall, and she is not confused afterward. Her grades have slipped this year. She was born at term, met developmental milestones on time and has had no head injury or febrile seizures. Her father had similar spells as a child that stopped in his teens. She takes no medications. Vital signs and neurologic examination are normal. During the visit she is asked to breathe quickly and deeply for 3 minutes; after 90 seconds she stops and stares, unresponsive, for 8 seconds. An EEG recorded at the same time shows generalized 3-per-second spike-and-wave discharges that start and stop suddenly. The family asks for the treatment with the fewest side effects for her condition.',
 ask:'The drug most appropriate for her works by which mechanism?',
 c:[
  ['Binding the synaptic vesicle protein SV2A', 'Levetiracetam acts this way; it is not the first choice for absence seizures.'],
  ['Increasing the frequency of chloride channel opening at GABAA receptors', 'Benzodiazepines act this way and are used for acute prolonged seizures, not long-term absence treatment.'],
  ['Irreversibly inhibiting GABA transaminase', 'Vigabatrin acts this way and is used for infantile spasms; it can worsen absence seizures.'],
  ['Blocking T-type calcium channels in thalamic neurons', 'Correct. This is childhood absence epilepsy. Ethosuximide blocks T-type calcium channels that drive the rhythmic thalamocortical firing behind the spike-and-wave pattern. It is the first choice for absence seizures alone.'],
  ['Blocking voltage-gated sodium channels', 'Phenytoin and carbamazepine act this way; they do not help and can worsen absence seizures.'],
  ["Blocking AMPA glutamate receptors", "AMPA blockers such as perampanel treat focal seizures; they are not first choice for absence seizures."]
 ],
 a:3,
 x:'Absence seizures: brief staring spells many times a day in school-age children, triggered by hyperventilation, with 3-Hz spike-and-wave on EEG. Ethosuximide is first line; valproate also works and covers other generalized seizure types but has more side effects (liver injury, weight gain, birth defects). Carbamazepine, oxcarbazepine, phenytoin, gabapentin and vigabatrin can make absence seizures worse.',
 k:'Childhood absence seizures (3-Hz spike and wave, triggered by hyperventilation) are treated with ethosuximide, which blocks thalamic T-type calcium channels.'
},
{
 id:'ne14', s:'Neurology', d:'Anatomy',
 q:'A 49-year-old woman comes to the emergency department because of a severe headache behind her left eye and drooping of her left eyelid that began 12 hours ago. She also has double vision that goes away when she covers one eye. She has hypertension treated with amlodipine and smokes a pack a day. She works as a hospital administrator. Her mother died suddenly of a \'brain bleed\' at 52. She does not have diabetes. Temperature is 36.9°C, pulse is 84/min and blood pressure is 158/94 mm Hg. Her left eyelid covers most of the pupil. When the lid is lifted, the left eye rests down and out. It cannot move up, down or inward. The left pupil is 7 mm and does not react to light; the right is 3 mm and reactive. The rest of the neurologic examination is normal, and there is no neck stiffness. A noncontrast head CT shows no bleeding.',
 ask:'Which lesion most likely explains these findings?',
 c:[
  ['Horner syndrome from a carotid dissection', 'Horner syndrome causes mild ptosis with a small pupil, not a dilated one, and eye movements are normal.'],
  ['A lesion of the medial longitudinal fasciculus', 'Causes failure of adduction only on side gaze, without ptosis or pupil changes.'],
  ['Microvascular ischemia of the oculomotor nerve from diabetes', 'Ischemia damages the center of the nerve and usually spares the pupil. She also does not have diabetes.'],
  ['A lesion of the trochlear nerve', 'Would cause trouble looking down and in, with vertical double vision, but no ptosis or dilated pupil.'],
  ['An aneurysm of the posterior communicating artery pressing on the oculomotor nerve', 'Correct. The pupil-constricting fibers run on the outside of the oculomotor nerve, so compression from an aneurysm affects the pupil early. A painful third nerve palsy with a dilated pupil needs urgent vessel imaging; rupture would cause subarachnoid hemorrhage.'],
  ["A lesion of the abducens nerve from raised intracranial pressure", "Abducens palsy causes the eye to turn in and double vision on looking to the side, not a dilated pupil with a drooping lid."]
 ],
 a:4,
 x:'Oculomotor nerve palsy: eye down and out (unopposed lateral rectus and superior oblique), ptosis (levator palpebrae) and, if the outer parasympathetic fibers are involved, a dilated pupil that does not react. Compressive causes (posterior communicating artery aneurysm, uncal herniation) affect the pupil; ischemic causes (diabetes, hypertension) usually spare it. A family history of brain bleeds raises concern for aneurysms.',
 k:'A painful oculomotor palsy with a dilated pupil suggests compression, classically a posterior communicating artery aneurysm; diabetic ischemic palsies usually spare the pupil.'
},
{
 id:'ne15', s:'Neurology', d:'Pathology',
 q:'A 76-year-old woman is brought to the clinic by her son because of 3 years of worsening memory. At first she repeated questions and misplaced her keys. Now she has gotten lost driving to her church, forgets to pay bills and recently left the stove on. She has trouble finding words and no longer cooks. She has no hallucinations, tremor or falls, and her personality is unchanged. She has hypertension treated with lisinopril. She retired as a bookkeeper. Her mother had \'senility\' in her 80s. She does not drink alcohol. Vital signs are normal. She scores 18 of 30 on a cognitive screening test, losing points mostly for recall of words and orientation to date. Gait, strength and reflexes are normal, with no rigidity. Vitamin B12, TSH and syphilis testing are normal. MRI shows diffuse brain atrophy, most marked in both hippocampi, with mild white-matter changes. She dies 6 years later of pneumonia, and her brain is examined at autopsy.',
 ask:'Which finding is most likely at autopsy?',
 c:[
  ['Extracellular plaques of amyloid-β and intracellular tangles of hyperphosphorylated tau in the cortex and hippocampus', 'Correct. Alzheimer disease causes slowly progressive memory loss first, then language, visual-spatial and executive problems, with hippocampal atrophy. Plaques (amyloid-β from amyloid precursor protein) and neurofibrillary tangles (tau) are its hallmarks.'],
  ['Multiple small infarcts with a stepwise history', 'Vascular dementia progresses in steps after strokes, with focal signs; her decline was steady.'],
  ['Spongiform change with neuron loss and no inflammation', 'Prion disease (Creutzfeldt-Jakob) causes rapidly progressive dementia over months with myoclonus.'],
  ['Round inclusions of tau (Pick bodies) in the frontal and temporal lobes', 'Frontotemporal dementia causes early personality and behavior change, with memory relatively spared at first.'],
  ['Round intracytoplasmic inclusions of α-synuclein in cortical neurons', 'Lewy body dementia, with early visual hallucinations, fluctuating alertness and parkinsonism.'],
  ["Demyelinating plaques in the periventricular white matter", "Plaques of demyelination occur in multiple sclerosis in younger people, not slowly worsening memory loss in old age."]
 ],
 a:0,
 x:'Alzheimer disease is the most common cause of dementia. Risk factors: age, family history, APOE ε4 and Down syndrome (APP on chromosome 21). Early-onset familial forms involve APP, presenilin 1 or presenilin 2. Loss of acetylcholine neurons in the nucleus basalis of Meynert explains the modest benefit from cholinesterase inhibitors such as donepezil.',
 k:'Alzheimer disease causes gradual memory-first dementia with hippocampal atrophy; pathology shows extracellular amyloid-β plaques and intracellular tau neurofibrillary tangles.'
},
{
 id:'ps4', s:'Psychiatry', d:'Pharmacology',
 q:'A 26-year-old man is brought to the emergency department from a psychiatric unit because of fever and confusion. He was admitted 4 days ago with a first episode of psychosis, hearing voices and believing his neighbors were spying on him. He was agitated and received several intramuscular doses of haloperidol, and he was started on oral haloperidol. He has no other medical history and does not use drugs; his urine drug screen on admission was negative. Over the last day he has become stiff, sweaty and less responsive. His mother says he had been working at a coffee shop and stopped going about 2 months ago. He has never had a reaction like this to any medicine. He has no family history of reactions to anesthesia. He received no antidepressants, lithium or metoclopramide. He has no fever history before admission. Temperature is 40.4°C, pulse is 128/min, respirations are 24/min and blood pressure ranges from 150/96 to 186/110 mm Hg. He is mute and stares, responding only to pain. His limbs are rigid throughout, like a lead pipe, with no tremor. Reflexes are normal, and there is no clonus. Pupils are 4 mm and reactive. His skin is sweaty. Laboratory results are shown.',
 labs:[['Creatine kinase','28,000 U/L'], ['White cells','16,800/mm³'], ['Creatinine','1.8 mg/dL'], ['Potassium','5.4 mEq/L'], ['Urine dipstick','Positive for blood, no red cells on microscopy'], ['Sodium','146 mEq/L'], ['Calcium','8.4 mg/dL'], ['Iron','Low'], ['Thyroid tests','Normal'], ['Lumbar puncture','Normal cell count and protein'], ['Blood cultures','No growth']],
 ask:'Which mechanism most directly caused this reaction?',
 c:[
  ['A defect in the skeletal muscle ryanodine receptor triggered by anesthetic gases', 'Malignant hyperthermia happens during anesthesia with volatile agents or succinylcholine.'],
  ['Blockade of dopamine D2 receptors in the hypothalamus and basal ganglia', 'Correct. This is neuroleptic malignant syndrome. Strong D2 blockade disrupts temperature control in the hypothalamus and causes severe rigidity through the basal ganglia. High fever, lead-pipe rigidity, altered mental status, unstable blood pressure and very high creatine kinase are typical.'],
  ['Excess serotonin activity in the brainstem', 'Serotonin syndrome causes clonus, hyperreflexia, diarrhea and dilated pupils, and comes on within hours of a serotonergic drug.'],
  ['Withdrawal of GABA activity', 'Alcohol or benzodiazepine withdrawal causes tremor, agitation and seizures, not lead-pipe rigidity.'],
  ['Blockade of muscarinic receptors', 'Anticholinergic toxicity causes dry, hot skin, dilated pupils and urinary retention, without severe rigidity.'],
  ["Toxic accumulation of the drug from impaired kidney clearance", "High drug levels can raise the risk, but the reaction itself comes from dopamine blockade."]
 ],
 a:1,
 x:'Neuroleptic malignant syndrome usually starts within the first 2 weeks of a high-potency antipsychotic or a dose increase, and can also follow sudden withdrawal of levodopa. Treatment: stop the drug, cool, give fluids, and use dantrolene (blocks calcium release from the ryanodine receptor) and bromocriptine (a dopamine agonist).',
 k:'Neuroleptic malignant syndrome from D2 blockade causes fever, lead-pipe rigidity, confusion, autonomic instability and very high creatine kinase; treat with dantrolene and bromocriptine.'
},
{
 id:'ps5', s:'Psychiatry', d:'Pharmacology',
 q:'A 31-year-old man comes to an addiction clinic asking for treatment of his opioid use disorder. He has used oxycodone pills bought on the street for 3 years, most recently about 120 mg a day, and his last dose was 3 hours ago. He wants to start treatment today because he was fired from his job as a warehouse manager. He has no other medical problems and takes no medications. He smokes cigarettes and drinks alcohol occasionally. He has never used injection drugs. Temperature is 36.8°C, pulse is 76/min and blood pressure is 124/78 mm Hg. Pupils are 2 mm. He is calm and alert, and he has no yawning, sweating, runny nose or goosebumps. A urine drug screen is positive for oxycodone only. The clinician gives a first dose of sublingual buprenorphine in the clinic. Thirty minutes later he has severe abdominal cramps, vomiting, sweating, yawning, a runny nose, goosebumps and dilated pupils. Pulse is 112/min and blood pressure is 152/94 mm Hg.',
 ask:'What best explains his reaction?',
 c:[
  ['Buprenorphine is a pure μ antagonist like naloxone', 'Buprenorphine is a partial agonist, not a pure antagonist; that is why it treats withdrawal once withdrawal has started.'],
  ['He had an allergic reaction to buprenorphine', 'An allergy would cause hives, swelling or wheezing, not the classic signs of opioid withdrawal.'],
  ['Buprenorphine displaced oxycodone from μ receptors but activates them only partly', 'Correct. Buprenorphine is a partial μ agonist with very high receptor affinity. Given while a full agonist is still on the receptors, it pushes the full agonist off and provides less activation, causing precipitated withdrawal. It should be started only once mild to moderate withdrawal has begun.'],
  ['His dose of buprenorphine was too high and caused overdose', 'Overdose causes small pupils and slow breathing. He has dilated pupils and fast heart rate.'],
  ['Buprenorphine is metabolized to a stimulant', 'Buprenorphine has no stimulant metabolite.'],
  ["Buprenorphine is converted to naloxone in the liver", "Naloxone is sometimes added to buprenorphine tablets, but buprenorphine itself is not converted to naloxone."]
 ],
 a:2,
 x:'Opioid withdrawal: yawning, tearing, runny nose, goosebumps, dilated pupils, cramps, diarrhea and vomiting; it is miserable but rarely dangerous. Buprenorphine has a ceiling effect on breathing suppression, making it safer than methadone (a full agonist). It is usually combined with naloxone to discourage injection. Naltrexone (an antagonist) is started only after full detoxification.',
 k:'Buprenorphine is a high-affinity partial μ agonist; giving it while a full agonist is still on the receptors precipitates withdrawal, so start it once withdrawal has begun.'
},
{
 id:'ps6', s:'Psychiatry', d:'Pharmacology',
 q:'A 56-year-old man had surgery for a broken hip after a fall 2 days ago. Tonight he is shaking, sweating and pulling at his IV line. He says spiders are crawling on the walls. His wife says he drinks about 10 beers a day and has had \'the shakes\' in the morning for years. His last drink was the evening before his fall. He has cirrhosis from alcohol with ascites that is controlled with spironolactone. He takes no other medications. His nursing chart is shown. He was a roofer until his fall and lives with his wife in a small house. He has been hospitalized for alcohol withdrawal once before, 3 years ago, when he had a seizure. He has no history of head injury other than this fall. On examination he is agitated and disoriented to time and place. He has a coarse tremor of his hands, and his skin is sweaty. There is no asterixis. Fingerstick glucose is 102 mg/dL. Sodium, potassium and magnesium are normal. Head CT shows no bleeding. The team wants to give a sedative that will not build up in his body given his liver disease.',
 ex:[
  {"t":"record","title":"Nursing record since admission","sections":[{"h":"Vital signs","rows":[["Day 0, 8 PM","Temperature 37.0°C, pulse 84/min, blood pressure 132/80 mm Hg"],["Day 1, 8 AM","Temperature 37.3°C, pulse 98/min, blood pressure 146/88 mm Hg, mild tremor, anxious"],["Day 2, 10 PM","Temperature 38.4°C, pulse 128/min, blood pressure 172/104 mm Hg, confused, sees insects"]]},{"h":"Notes","rows":[["Day 1","Brief generalized seizure at 2 PM, lasting 1 minute"],["Day 2","Oriented to person only; pulled out IV twice"]]}]}
 ],
 labs:[['Hemoglobin','11.9 g/dL'], ['Platelets','92,000/mm³'], ['Albumin','2.8 g/dL'], ['INR','1.6'], ['AST / ALT','148 / 62 U/L'], ['Phosphate','2.0 mg/dL']],
 ask:'Which drug is most appropriate?',
 c:[
  ['Haloperidol alone', 'Antipsychotics alone do not treat the underlying withdrawal and lower the seizure threshold.'],
  ['Disulfiram', 'Causes unpleasant reactions to alcohol to discourage drinking. It has no role in withdrawal and is risky in liver disease.'],
  ['Naltrexone', 'Reduces cravings for long-term treatment of alcohol use disorder; it does not treat withdrawal.'],
  ['Lorazepam', 'Correct. This is alcohol withdrawal delirium (delirium tremens), which usually begins 48–96 hours after the last drink. Benzodiazepines treat it. Lorazepam (like oxazepam and temazepam) is cleared by glucuronidation without active metabolites, so it is preferred in liver disease and in older patients.'],
  ['Chlordiazepoxide', 'A long-acting benzodiazepine with active metabolites made by liver oxidation; it builds up in cirrhosis.'],
  ["Clonidine", "Clonidine eases autonomic symptoms of withdrawal but does not prevent seizures or delirium."]
 ],
 a:3,
 x:'Alcohol withdrawal timeline: tremor, anxiety and sweating within 6–24 hours; hallucinations with a clear mind at 12–48 hours; seizures at 12–48 hours; delirium tremens (confusion, fever, fast heart rate, high blood pressure) at 48–96 hours, which can be fatal. Give thiamine as well. Benzodiazepines work because alcohol and benzodiazepines both enhance GABAA receptors.',
 k:'Alcohol withdrawal delirium starts 2–4 days after the last drink; treat with benzodiazepines, choosing lorazepam, oxazepam or temazepam in liver disease or older adults.'
},
{
 id:'ps7', s:'Psychiatry', d:'Physiology',
 q:'A 17-year-old girl is admitted to the hospital because of a weight of 38 kg (BMI 14.2), dizziness and fainting at school. For 18 months she has eaten fewer than 600 calories a day, runs 10 km daily and says she is \'still too big around the thighs\'. She has not had a period in 10 months. She does not make herself vomit or use laxatives. She is a top student and on the cross-country team. Her parents say she cuts food into tiny pieces and leaves the table right after meals. She weighs herself several times a day. She has had no vomiting, diarrhea or laxative use, and her teeth are normal. Her older sister has an anxiety disorder. Temperature is 35.6°C, pulse is 42/min and blood pressure is 82/50 mm Hg. She has fine, soft hair on her arms and back, dry skin, and cold hands and feet. A nutrition plan is started with 1,800 calories a day by mouth. On day 3 she becomes weak, short of breath and confused, and her legs swell. Pulse is 118/min. There are crackles at both lung bases. Laboratory results from admission and day 3 are shown.',
 ex:[
  {"t":"table","title":"Laboratory results","head":["Test","Admission","Day 3"],"rows":[["Glucose (mg/dL)","64","142"],["Potassium (mEq/L)","3.6","2.8"],["Magnesium (mg/dL)","1.9","1.3"],["Phosphate (mg/dL)","3.1","0.9"],["Creatine kinase (U/L)","120","2,400"]]}
 ],
 labs:[['Sodium (admission)','136 mEq/L'], ['Calcium (admission)','9.0 mg/dL'], ['Albumin (admission)','3.9 g/dL'], ['ECG on day 3','Sinus tachycardia, QTc 486 ms']],
 ask:'Which process most directly explains the fall in her phosphate level?',
 c:[
  ['Phosphate is lost in diarrhea from the new diet', 'She has no diarrhea, and gut losses would not fit the pattern with potassium and magnesium shifting together.'],
  ['Vitamin D toxicity from supplements', 'Vitamin D excess raises phosphate.'],
  ['High parathyroid hormone increases phosphate loss in urine', 'Nothing suggests hyperparathyroidism, and her calcium is not noted to be high.'],
  ['Her kidneys stopped reabsorbing phosphate from Fanconi syndrome', 'There is no glucose or amino acid loss to suggest Fanconi syndrome; the timing points to refeeding.'],
  ['Insulin released with feeding moves phosphate into cells to make ATP and phosphorylated sugars', 'Correct. This is refeeding syndrome. Carbohydrate triggers insulin, which drives phosphate, potassium and magnesium into cells as metabolism restarts. Total body phosphate is already depleted, so serum levels crash, causing weakness, heart failure, breathing failure, rhabdomyolysis and confusion.'],
  ["Magnesium deficiency blocking PTH release", "Low magnesium can lower PTH and calcium, but it does not explain a sharp fall in phosphate when feeding starts."]
 ],
 a:4,
 x:'Anorexia nervosa: restricted eating, intense fear of weight gain, distorted body image and low weight. Complications include bradycardia, hypotension, hypothermia, amenorrhea from low GnRH, lanugo, osteoporosis and refeeding syndrome. To prevent refeeding syndrome, start calories low, increase slowly and check and replace phosphate, potassium and magnesium daily.',
 k:'Refeeding syndrome: after starvation, insulin from new carbohydrate shifts phosphate, potassium and magnesium into cells, causing dangerous hypophosphatemia, heart failure and weakness.'
},
{
 id:'ps8', s:'Psychiatry', d:'Pharmacology',
 q:'A 47-year-old woman is brought to the emergency department by her husband because of 3 days of nausea, diarrhea, shaky hands and unsteady walking. Today she has become confused. She has had bipolar I disorder for 20 years, controlled with lithium. Her lithium level has been stable for years at 0.8 mEq/L. Two weeks ago her primary care physician started a new drug for high blood pressure. She also began taking over-the-counter ibuprofen 3 times a day for knee pain last week. She works as a florist and does not drink alcohol. Temperature is 37.1°C, pulse is 64/min and blood pressure is 128/80 mm Hg. She is disoriented to date. She has a coarse tremor of both hands, slurred speech and an unsteady, wide-based gait. Reflexes are brisk, and there is jerking of her arms when they are held out. Serum lithium is 2.6 mEq/L, sodium is 133 mEq/L and creatinine is 1.5 mg/dL (it was 0.9 six months ago). An ECG shows flattened T waves.',
 ask:'Which blood pressure drug most likely contributed to her toxicity?',
 c:[
  ['Hydrochlorothiazide', 'Correct. Thiazides cause mild volume loss, so the proximal tubule reabsorbs more sodium and, with it, lithium. NSAIDs (ibuprofen) and ACE inhibitors also lower lithium clearance. Together they raised her level into the toxic range.'],
  ['Doxazosin', 'An α1 blocker that does not change lithium clearance.'],
  ['Amlodipine', 'Does not meaningfully change lithium clearance.'],
  ['Hydralazine', 'Does not change lithium handling by the kidney.'],
  ['Metoprolol', 'Does not raise lithium levels.'],
  ["Atenolol", "Beta-blockers do not change lithium clearance."]
 ],
 a:0,
 x:'Lithium has a narrow therapeutic range (about 0.6–1.2 mEq/L) and is handled by the kidney like sodium. Anything that lowers sodium or volume, or lowers kidney blood flow, raises lithium: thiazides, NSAIDs, ACE inhibitors, angiotensin receptor blockers, dehydration and low-salt diets. Toxicity causes nausea, diarrhea, coarse tremor, ataxia, confusion, myoclonus and seizures. Severe toxicity is treated with hemodialysis. Long-term effects include nephrogenic diabetes insipidus and hypothyroidism.',
 k:'Thiazides, NSAIDs and ACE inhibitors raise lithium levels by increasing proximal tubule reabsorption or lowering kidney blood flow; toxicity causes coarse tremor, ataxia and confusion.'
},
{
 id:'ps9', s:'Psychiatry', d:'Pharmacology',
 q:'A 34-year-old man with schizophrenia comes to the clinic for a follow-up visit. Since age 20 he has heard voices and believed that the government monitors him through his television. He has tried risperidone, olanzapine and haloperidol, each at full doses for at least 8 weeks, without relief. Four months ago he was started on a different antipsychotic, and for the first time the voices have faded. He now lives in a group home and volunteers at an animal shelter. He smokes a pack a day. Today he reports a sore throat and fever since yesterday. Temperature is 38.6°C, pulse is 104/min and blood pressure is 118/74 mm Hg. He has drooling at night that began with the new drug. There are white patches and ulcers on his tonsils and gums. The rest of the examination is normal. His white cell count is shown.',
 labs:[['White cells','1,400/mm³'], ['Absolute neutrophil count','180/mm³'], ['Hemoglobin','14.1 g/dL'], ['Platelets','236,000/mm³'], ['Absolute neutrophil count 2 weeks ago','2,900/mm³']],
 ask:'Which drug most likely caused this complication?',
 c:[
  ['Quetiapine', 'Causes sedation and weight gain but rarely agranulocytosis; it is not the choice for treatment-resistant schizophrenia.'],
  ['Clozapine', 'Correct. Clozapine works for treatment-resistant schizophrenia but can cause agranulocytosis, so the neutrophil count must be checked regularly. Drooling, sedation, seizures, myocarditis, weight gain and constipation are other effects.'],
  ['Lithium', 'Raises the white cell count rather than lowering it.'],
  ['Ziprasidone', 'Known for QT prolongation, not agranulocytosis.'],
  ['Aripiprazole', 'A partial D2 agonist with few metabolic effects; it does not cause agranulocytosis.'],
  ["Olanzapine", "Olanzapine causes weight gain and metabolic problems but rarely causes this blood count change."],
  ["Haloperidol", "Haloperidol causes movement side effects but very rarely affects neutrophil counts."]
 ],
 a:1,
 x:'Treatment-resistant schizophrenia means no response to at least two antipsychotics at adequate doses for an adequate time; clozapine is the only drug proven better in this group and also lowers suicide risk. Its absolute neutrophil count must be monitored weekly at first, then less often. Agranulocytosis with fever needs the drug stopped at once and urgent evaluation for infection.',
 k:'Clozapine is used for treatment-resistant schizophrenia and can cause agranulocytosis, requiring regular neutrophil count monitoring; it also causes drooling, seizures and myocarditis.'
},
{
 id:'ps10', s:'Psychiatry', d:'Physiology',
 q:'A 19-year-old college student comes to the clinic because she falls asleep during lectures and while studying, even after 9 hours of sleep at night. This has happened for 2 years and is getting worse. She sometimes falls asleep in the middle of a conversation. When she laughs hard, her knees buckle and her jaw goes slack for a few seconds, although she stays fully awake. She sometimes cannot move for a minute just after waking and has seen frightening shapes in her room as she falls asleep. She does not snore. She drinks two cups of coffee a day, takes no medications and does not use drugs. Her BMI is 22. Her grades have dropped from A\'s to C\'s. She has had two minor car accidents in the past year after dozing at red lights. She has no depression, and she enjoys her classes. She has never worked night shifts. She goes to bed at 11 PM and wakes at 8 AM. Vital signs and examination are normal. An overnight sleep study shows no breathing pauses. The next day she takes five scheduled naps. Her results are shown.',
 ex:[
  {"t":"table","title":"Daytime nap test","head":["Nap","Time to fall asleep (minutes)","Reached REM sleep?"],"rows":[["1","3","Yes, after 4 minutes"],["2","2","Yes, after 6 minutes"],["3","5","No"],["4","2","Yes, after 3 minutes"],["5","4","Yes, after 5 minutes"]]}
 ],
 labs:[['Hemoglobin','13.6 g/dL'], ['TSH','Normal'], ['Urine drug screen','Negative'], ['Mean sleep latency on nap test','3.2 minutes (normal over 10)']],
 ask:'Her condition is most likely caused by loss of neurons that make which substance?',
 c:[
  ['Acetylcholine in the nucleus basalis of Meynert', 'Loss contributes to Alzheimer disease.'],
  ['Serotonin in the raphe nuclei', 'Serotonin affects sleep and mood, but its loss is not the cause of narcolepsy.'],
  ['Orexin (hypocretin) in the lateral hypothalamus', 'Correct. This is narcolepsy type 1 with cataplexy. Loss of orexin neurons, likely autoimmune and linked to HLA-DQB1*06:02, lets REM sleep intrude into wakefulness: sleep attacks, cataplexy, sleep paralysis and hallucinations at sleep onset.'],
  ['Dopamine in the substantia nigra', 'Loss causes Parkinson disease.'],
  ['Melatonin in the pineal gland', 'Melatonin helps set the sleep-wake clock; its loss does not cause cataplexy or REM sleep at sleep onset.'],
  ["Histamine in the tuberomammillary nucleus", "Histamine neurons help keep people awake, but this disease, with cataplexy and low spinal fluid levels, comes from loss of a different neuropeptide."]
 ],
 a:2,
 x:'Narcolepsy: excessive daytime sleepiness plus REM intrusion. The nap test shows a mean sleep latency of 8 minutes or less and two or more naps with REM at sleep onset. CSF orexin is low in type 1. Treatment: scheduled naps, modafinil or stimulants for sleepiness, and sodium oxybate or antidepressants for cataplexy.',
 k:'Narcolepsy with cataplexy results from loss of orexin (hypocretin) neurons in the lateral hypothalamus; nap testing shows short sleep latency with REM at sleep onset.'
},
{
 id:'ps11', s:'Psychiatry', d:'Behavioral science',
 q:'An 82-year-old woman is evaluated on the medical ward on day 3 of a hospital stay for pneumonia because the night nurse says she has been \'not herself\'. Last night she tried to climb out of bed, pulled at her oxygen tubing and talked to her dead husband. This morning she was calm and knew where she was, but by afternoon she cannot keep her attention on the conversation and falls asleep mid-sentence. Before admission she lived alone, managed her own bills and drove. She has hypertension and an overactive bladder. Her home medications are lisinopril and oxybutynin. In the hospital she started ceftriaxone and azithromycin, and she has received diphenhydramine each night for sleep. Temperature is 37.4°C, pulse is 94/min and blood pressure is 136/80 mm Hg. Her mouth is dry and her bladder is palpable. She cannot name the months backward. There are no focal neurologic signs. Glucose, sodium and calcium are normal.',
 ask:'Which statement about her condition is most accurate?',
 c:[
  ['It rarely resolves once it starts', 'Delirium usually improves when its causes are treated, though it can last for weeks in older adults.'],
  ['It is most likely the start of Alzheimer disease', 'Dementia comes on over months to years with intact attention early on. She was independent before admission.'],
  ['Her alertness is usually normal, unlike in dementia', 'Alertness changes and fluctuates in delirium; it is usually normal in early dementia.'],
  ['Its main feature is a fluctuating loss of attention, and her medications are a likely cause that can be removed', 'Correct. This is delirium: sudden onset, fluctuating attention and alertness, often worse at night. Diphenhydramine and oxybutynin are anticholinergic and commonly cause delirium in older adults, with dry mouth and urinary retention.'],
  ['An antipsychotic should be given before looking for a cause', 'Treat the causes first. Antipsychotics are reserved for dangerous agitation.'],
  ["It is best treated by adding a sleeping pill", "Sedatives such as benzodiazepines often worsen this condition in older adults, except in alcohol withdrawal."]
 ],
 a:3,
 x:'Delirium is acute confusion with impaired attention and fluctuating course, caused by illness, drugs (anticholinergics, benzodiazepines, opioids), infections, metabolic problems, urinary retention, constipation, pain and sleep loss. Prevention: avoid harmful drugs, keep glasses and hearing aids on, maintain day-night cycles and encourage mobility. EEG shows diffuse slowing.',
 k:'Delirium is an acute, fluctuating disturbance of attention and awareness; in older adults look for anticholinergic drugs (diphenhydramine, oxybutynin), infection and retention.'
},
{
 id:'mu1', s:'Multisystem', d:'Pharmacology',
 q:'A 19-year-old woman is brought to the emergency department by her roommate 10 hours after she swallowed most of a bottle of extra-strength acetaminophen following a breakup. The roommate found the empty bottle and a note. The patient says she took about 40 tablets of 500 mg each. She weighs 55 kg. She vomited twice but otherwise feels well. She has no medical problems, takes an oral contraceptive and drinks alcohol on weekends. She is a nursing student. She has had no fever, confusion or yellow skin. She weighs 55 kg, and the dose she took was about 360 mg/kg. She lives in a campus apartment and has no history of liver disease. She took no other drugs or alcohol today. She has no history of previous suicide attempts. She regrets taking the pills and wants treatment. She ate breakfast and lunch normally yesterday. Temperature is 36.9°C, pulse is 92/min and blood pressure is 118/72 mm Hg. She is alert and tearful. The abdomen is soft with mild tenderness under the right ribs. There is no jaundice or confusion. Her laboratory results are shown; the acetaminophen level is above the treatment line on the standard nomogram for the time since ingestion. A psychiatry consult is requested.',
 labs:[['Acetaminophen','150 μg/mL (10 hours after ingestion)'], ['AST','86 U/L'], ['ALT','94 U/L'], ['Total bilirubin','1.0 mg/dL'], ['INR','1.2'], ['Creatinine','0.8 mg/dL'], ['Salicylate and ethanol','Not detected'], ['Glucose','92 mg/dL'], ['Bicarbonate','23 mEq/L'], ['Urine pregnancy test','Negative']],
 ask:'The antidote she should receive works mainly by which mechanism?',
 c:[
  ['Speeding up kidney excretion of acetaminophen', 'Acetaminophen is cleared mainly by the liver; alkalinizing the urine helps salicylate, not acetaminophen.'],
  ['Competing with acetaminophen at its receptor', 'Acetaminophen toxicity does not occur through a receptor.'],
  ['Binding acetaminophen in the gut so it is not absorbed', 'Activated charcoal does this, but it is useful only within about 1–2 hours of ingestion.'],
  ['Blocking CYP2E1 so that no toxic metabolite is formed', 'Fomepizole blocks alcohol dehydrogenase, not CYP2E1; N-acetylcysteine does not block CYP enzymes.'],
  ['Replenishing glutathione, which binds the toxic metabolite NAPQI', 'Correct. N-acetylcysteine supplies cysteine to rebuild glutathione. Glutathione detoxifies NAPQI, the reactive product of CYP2E1 metabolism that destroys liver cells around the central veins.'],
  ["Chelating iron released from damaged liver cells", "Chelation treats iron poisoning, not acetaminophen poisoning."]
 ],
 a:4,
 x:'Normally acetaminophen is conjugated by glucuronidation and sulfation; a small amount becomes NAPQI and is neutralized by glutathione. In overdose the conjugation pathways saturate, more NAPQI forms and glutathione runs out. Liver injury peaks at 72–96 hours, with very high transaminases and centrilobular (zone 3) necrosis. N-acetylcysteine works best within 8 hours but is still given later. Chronic alcohol use and fasting increase risk.',
 k:'In acetaminophen overdose, NAPQI depletes glutathione and causes centrilobular liver necrosis; N-acetylcysteine restores glutathione and works best within 8 hours.'
},
{
 id:'mu2', s:'Multisystem', d:'Biochemistry',
 q:'A 45-year-old firefighter is brought to the emergency department after being trapped for 15 minutes in a burning apartment, where furniture, carpets and plastics were burning. He was wearing breathing equipment that ran out of air. He has a headache and is confused, and he vomited in the ambulance. He has no medical problems and takes no medications. Temperature is 37.2°C, pulse is 128/min, respirations are 30/min and blood pressure is 88/50 mm Hg. Pulse oximetry shows 98% on a non-rebreather mask. There is soot around his mouth and nose. His skin is flushed, with no burns. Venous blood in the line looks bright red. He has a brief generalized seizure. His laboratory results are shown.',
 labs:[['Arterial pH','7.12'], ['PaO2','380 mm Hg on oxygen'], ['Bicarbonate','10 mEq/L'], ['Anion gap','26 mEq/L'], ['Lactate','14 mmol/L'], ['Carboxyhemoglobin','9%'], ['Venous oxygen saturation','88% (normal about 70%)']],
 ask:'Which drug best treats the main toxic process?',
 c:[
  ['Hydroxocobalamin', 'Correct. Burning plastics release hydrogen cyanide. Cyanide blocks cytochrome c oxidase (complex IV), so cells cannot use oxygen: lactic acidosis, high venous oxygen saturation and bright red venous blood. Hydroxocobalamin binds cyanide to form cyanocobalamin, which is excreted.'],
  ['Fomepizole', 'Treats methanol and ethylene glycol poisoning by blocking alcohol dehydrogenase.'],
  ['Methylene blue', 'Treats methemoglobinemia by reducing iron back to the ferrous state.'],
  ['Atropine', 'Treats organophosphate poisoning by blocking muscarinic receptors.'],
  ['Deferoxamine', 'Chelates iron in iron overdose.'],
  ["Sodium thiosulfate given alone as first choice", "Thiosulfate helps by turning cyanide into thiocyanate, but it works slowly; hydroxocobalamin acts faster and is first choice in smoke inhalation."]
 ],
 a:0,
 x:'Smoke from burning synthetic materials contains both carbon monoxide and cyanide. His carboxyhemoglobin is only modestly high, but his lactate is very high and venous blood is nearly as saturated as arterial blood, meaning tissues are not taking up oxygen: cyanide. Another option is sodium thiosulfate (helps rhodanese convert cyanide to thiocyanate). Nitrites create methemoglobin, which binds cyanide, but worsen oxygen delivery in someone with CO poisoning.',
 k:'Cyanide blocks complex IV (cytochrome c oxidase), causing severe lactic acidosis with high venous oxygen saturation; treat with hydroxocobalamin, especially in smoke inhalation.'
},
{
 id:'mu3', s:'Multisystem', d:'Pharmacology',
 q:'A 38-year-old farm worker is brought to the emergency department 1 hour after he was found confused in a field that had just been sprayed. He was working without gloves or a mask. His coworkers say he had been vomiting and sweating heavily, and he lost control of his bladder and bowels. He has no medical problems and takes no medications. Temperature is 37.0°C, pulse is 44/min, respirations are 28/min, blood pressure is 86/50 mm Hg and oxygen saturation is 86% on room air. His pupils are pinpoint. He is drooling, tearing and sweating, and his clothing is wet. Wheezes and crackles are heard throughout both lungs, with large amounts of secretions. There is twitching of the muscles of his arms and chest, and his grip is weak. Red cell cholinesterase activity is 18% of normal. His clothes are removed and his skin is washed.',
 ask:'Which combination of drugs is most appropriate?',
 c:[
  ['Epinephrine and diphenhydramine', 'Used for anaphylaxis. They do not reverse cholinergic toxicity.'],
  ['Atropine and pralidoxime', 'Correct. This is organophosphate poisoning, which irreversibly inhibits acetylcholinesterase. Atropine blocks the muscarinic effects (secretions, bronchospasm, bradycardia). Pralidoxime reactivates the enzyme before it \'ages\', which helps the nicotinic effects (muscle weakness) that atropine cannot reverse.'],
  ['Naloxone and flumazenil', 'Reverse opioids and benzodiazepines; pinpoint pupils here are from excess acetylcholine, not opioids.'],
  ['Neostigmine and glycopyrrolate', 'Neostigmine is another cholinesterase inhibitor and would worsen the poisoning.'],
  ['Physostigmine and atropine', 'Physostigmine is a cholinesterase inhibitor and would worsen his condition.'],
  ["Glucagon and calcium", "Glucagon and calcium treat beta-blocker and calcium channel blocker overdose, not poisoning with too much acetylcholine."]
 ],
 a:1,
 x:'Muscarinic excess (DUMBBELLS): diarrhea, urination, miosis, bradycardia, bronchospasm and bronchorrhea, emesis, lacrimation, salivation and sweating. Nicotinic excess: fasciculations and weakness, including the breathing muscles. Atropine is given in repeated doses until secretions dry; the goal is dry lungs, not a particular pupil size. Responders must avoid skin contact.',
 k:'Organophosphate poisoning causes muscarinic and nicotinic excess; treat with atropine (muscarinic) and pralidoxime (reactivates acetylcholinesterase to reverse weakness).'
},
{
 id:'mu4', s:'Multisystem', d:'Physiology',
 q:'A 34-year-old woman is brought to the emergency department 5 hours after she swallowed a large number of tablets from a bottle of aspirin after an argument with her partner. She has ringing in her ears, nausea and has vomited several times. She feels hot and is breathing fast. She has migraines and takes no regular medications. She works as a dental assistant. Temperature is 38.2°C, pulse is 118/min, respirations are 32/min and deep, and blood pressure is 112/70 mm Hg. She is anxious but oriented. Her skin is flushed and sweaty. Lungs are clear. The rest of the examination is normal. Serum salicylate is 68 mg/dL. Her arterial blood gas and electrolytes are shown.',
 labs:[['Arterial pH','7.47'], ['PaCO2','22 mm Hg'], ['Bicarbonate','15 mEq/L'], ['Sodium','140 mEq/L'], ['Chloride','104 mEq/L'], ['Lactate','4.2 mmol/L'], ['Glucose','88 mg/dL']],
 ask:'Which best describes her acid-base status?',
 c:[
  ['Metabolic alkalosis from vomiting', 'Metabolic alkalosis would raise bicarbonate; hers is low.'],
  ['Non-anion gap metabolic acidosis', 'Her anion gap is 140 − (104 + 15) = 21, which is high.'],
  ['Respiratory alkalosis and anion gap metabolic acidosis', 'Correct. Salicylates stimulate the respiratory center directly (respiratory alkalosis) and uncouple oxidative phosphorylation, raising lactate and ketoacids (anion gap of 21 mEq/L). The expected PaCO2 for a bicarbonate of 15 would be about 30 mm Hg; hers is far lower, so a separate respiratory alkalosis is present.'],
  ['Metabolic acidosis with appropriate respiratory compensation', 'Compensation never brings the pH above normal. Her pH is alkalemic and PaCO2 is lower than Winters formula predicts.'],
  ['Respiratory acidosis', 'Her PaCO2 is low, not high.'],
  ["Respiratory alkalosis alone", "Breathing fast explains the low PCO2, but the low bicarbonate with a high anion gap shows a second, metabolic acidosis."]
 ],
 a:2,
 x:'Salicylate toxicity typically shows early respiratory alkalosis followed by an anion gap metabolic acidosis; adults often have both at once. Uncoupling also raises heat production (fever). Treatment: activated charcoal, sodium bicarbonate to alkalinize the blood and urine (traps the ionized salicylate and increases excretion), glucose, and hemodialysis if levels are very high, mental status is altered or there is kidney failure or pulmonary edema.',
 k:'Salicylate poisoning causes a mixed respiratory alkalosis and anion gap metabolic acidosis, with tinnitus, fever and vomiting; urine alkalinization speeds its excretion.'
},
{
 id:'mu5', s:'Multisystem', d:'Physiology',
 q:'A 67-year-old man is admitted to the intensive care unit with fever, confusion and low blood pressure. He had a kidney stone removed 2 days ago and now has flank pain. He has type 2 diabetes and benign prostatic hyperplasia and takes metformin and tamsulosin. His wife says he became confused overnight. He received an influenza and pneumococcal vaccine this year. His last hemoglobin A1c was 7.6%. He has had no cough or diarrhea. His surgeon placed no stent at the time of stone removal. He has not had recent chest pain. He lives with his wife and is a retired mail carrier. Temperature is 39.4°C, pulse is 124/min, respirations are 26/min and blood pressure is 78/38 mm Hg after 3 L of IV fluid. His hands and feet are warm and flushed, and capillary refill is brisk. He is oriented to person only. Urine output has been 15 mL/h for 3 hours. Urine and blood cultures grow Escherichia coli. Lactate is 5.8 mmol/L. A central venous catheter and an arterial line are placed, and hemodynamic measurements are taken. His values and those of three other ICU patients with low blood pressure are shown.',
 ex:[
  {"t":"table","title":"Hemodynamic measurements","head":["Patient","Cardiac output (L/min)","Systemic vascular resistance","Pulmonary capillary wedge pressure (mm Hg)"],"rows":[["A","2.4","High","26"],["B","2.6","High","4"],["C","8.6","Low","6"],["D","2.8","Low","5"],["E","2.5","High","19"],["F","5.2","Normal","10"]]}
 ],
 labs:[['White cells','22,400/mm³'], ['Creatinine','2.2 mg/dL (baseline 1.0)'], ['Platelets','108,000/mm³'], ['Procalcitonin','High'], ['CT abdomen','Obstructing 7-mm stone in the left ureter with hydronephrosis']],
 ask:'Which patient\'s values most likely belong to this man?',
 c:[
  ['Patient B', 'High resistance, low output and low wedge pressure mean hypovolemic shock, such as bleeding or severe dehydration.'],
  ['Patient D', 'Low resistance with low output fits neurogenic shock (loss of sympathetic tone, often with bradycardia) or adrenal crisis, not this patient\'s high output state.'],
  ['Patient A', 'High resistance, low output and high wedge pressure mean cardiogenic shock, such as after a large heart attack.'],
  ['Patient C', 'Correct. Septic shock early on: vasodilation lowers systemic vascular resistance, cardiac output rises to compensate, and filling pressures are low or normal. Warm extremities fit this pattern.'],
  ['Patient E', 'Low output with high resistance and a moderately raised wedge pressure fits obstructive shock, such as cardiac tamponade, where filling is blocked. This man has a warm, high-output picture instead.'],
  ['Patient F', 'Normal output, resistance and wedge pressure do not fit shock; this man is hypotensive with signs of poor organ perfusion.']
 ],
 a:3,
 x:'Shock types by numbers: hypovolemic (low wedge, low output, high resistance); cardiogenic (high wedge, low output, high resistance); obstructive (tamponade, massive pulmonary embolus, tension pneumothorax: low output, high resistance, variable wedge); distributive (septic, anaphylactic, neurogenic: low resistance, output often high). Late sepsis can also depress heart function. Treatment of septic shock: early antibiotics, source control (here, relieve any obstruction), fluids and norepinephrine.',
 k:'Septic (distributive) shock lowers systemic vascular resistance with high cardiac output and low wedge pressure; cardiogenic shock has high wedge pressure and low output.'
},
{
 id:'mu6', s:'Multisystem', d:'Microbiology',
 q:'A 9-year-old boy is brought to the emergency department in North Carolina in June because of 4 days of fever, severe headache and muscle aches, followed by a rash. The rash began on his wrists and ankles 2 days ago and has spread to his trunk, palms and soles. He went camping with his scout troop in the woods 10 days ago, and his mother removed a tick from his scalp afterward. He has no medical problems and his vaccinations are up to date. Temperature is 39.6°C, pulse is 128/min and blood pressure is 92/54 mm Hg. He is sleepy but answers questions. There are small red spots that do not fade with pressure on his wrists, ankles, palms, soles and trunk, and some have become purple. The hands and feet are swollen. There is no neck stiffness. Laboratory results show sodium 129 mEq/L, platelets 62,000/mm³ and AST 110 U/L. His parents ask whether the antibiotic chosen is safe for children.',
 ask:'Which treatment is most appropriate?',
 c:[
  ['Amoxicillin', 'Treats early Lyme disease in children, but β-lactams do not work against Rickettsia, which lives inside cells.'],
  ['Azithromycin', 'Not reliable against Rickettsia rickettsii.'],
  ['Ceftriaxone', 'Would cover meningococcemia, which can look similar, but it does not treat Rickettsia.'],
  ['Supportive care only, since the infection resolves on its own', 'Untreated Rocky Mountain spotted fever is often fatal.'],
  ['Doxycycline', 'Correct. This is Rocky Mountain spotted fever from Rickettsia rickettsii, carried by Dermacentor ticks. Doxycycline is the drug of choice at any age; a short course does not cause meaningful tooth staining. Delay raises the risk of death.'],
  ["Chloramphenicol as first choice for all ages", "Chloramphenicol is an older option for pregnancy in some regions, but doxycycline is first choice, even in young children."]
 ],
 a:4,
 x:'Rocky Mountain spotted fever: fever, headache and a rash that begins on the wrists and ankles and spreads toward the trunk, including the palms and soles. Rickettsia infects endothelial cells, causing vasculitis, leakage (edema, low sodium), low platelets and organ damage. It is most common in the southeastern and south-central United States. Rashes on the palms and soles also occur with secondary syphilis, coxsackievirus A (hand-foot-mouth) and meningococcemia.',
 k:'Rocky Mountain spotted fever (Rickettsia rickettsii) causes fever and a rash that spreads from wrists and ankles to the trunk, palms and soles; treat with doxycycline at any age.'
},
{
 id:'mu7', s:'Multisystem', d:'Microbiology',
 q:'A 17-year-old boy comes to the clinic because of 1 week of fever, sore throat and extreme tiredness. Two days ago an urgent care clinic prescribed amoxicillin for presumed strep throat, although the rapid strep test was negative. Yesterday he developed an itchy red rash over his trunk and arms. He plays on the high school football team and has a girlfriend. He has no medical problems and takes no other medications. He has had no rash before taking the amoxicillin. He has no allergies. He has had no headache or neck stiffness. His girlfriend had a sore throat 3 weeks ago. He has had no abdominal pain other than mild fullness in his upper left belly. He plans to play in a football game this Friday. He has no history of mononucleosis. Temperature is 38.6°C, pulse is 98/min and blood pressure is 116/70 mm Hg. His tonsils are large and covered with gray-white exudate, and there are small red spots on the soft palate. There are enlarged, tender lymph nodes at the back and front of his neck. The spleen tip is palpable 3 cm below the left costal margin. There is a red, flat and raised rash on his trunk and arms. Laboratory results are shown.',
 labs:[['White cells','14,600/mm³ (62% lymphocytes, 18% atypical lymphocytes)'], ['Hemoglobin','14.2 g/dL'], ['Platelets','148,000/mm³'], ['AST','92 U/L'], ['ALT','118 U/L'], ['Heterophile antibody test','Positive'], ['Rapid strep test','Negative'], ['Bilirubin, total','1.4 mg/dL'], ['EBV viral capsid antigen IgM','Positive']],
 ask:'In addition to supportive care, which advice is most important?',
 c:[
  ['Avoid contact sports for at least 3–4 weeks because of the risk of splenic rupture', 'Correct. This is infectious mononucleosis from Epstein-Barr virus. The spleen enlarges and can rupture with minor trauma, usually in the first 3 weeks. The rash is a typical reaction to amoxicillin or ampicillin in this infection and is not a true penicillin allergy.'],
  ['He is now allergic to all penicillins for life', 'The rash is caused by the interaction between EBV and the drug and usually does not mean lasting allergy.'],
  ['Begin high-dose corticosteroids for all patients', 'Steroids are reserved for complications such as airway obstruction, severe hemolysis or low platelets.'],
  ['Finish the full course of amoxicillin', 'The illness is viral; amoxicillin will not help and should be stopped.'],
  ['Start acyclovir to shorten the illness', 'Antiviral drugs do not meaningfully change the course of mononucleosis.'],
  ["Avoid alcohol for 6 months because of the risk of hepatitis", "Mild liver test changes are common but recover quickly; the main activity restriction is because of the enlarged spleen."]
 ],
 a:0,
 x:'EBV infects B cells through CD21. The atypical lymphocytes are cytotoxic T cells responding to infected B cells. Classic features: fever, exudative pharyngitis, posterior cervical lymph node swelling, splenomegaly, mild liver inflammation and fatigue. The heterophile (Monospot) test detects antibodies that clump sheep or horse red cells. EBV is linked to Burkitt lymphoma, Hodgkin lymphoma, nasopharyngeal carcinoma and post-transplant lymphoproliferative disease.',
 k:'Infectious mononucleosis (EBV) causes fever, exudative pharyngitis, posterior neck lymph nodes, splenomegaly and atypical lymphocytes; avoid contact sports because of splenic rupture risk.'
},
{
 id:'mu8', s:'Multisystem', d:'Biochemistry',
 q:'A 52-year-old man is evaluated in the clinic because of 6 months of a rash, diarrhea and forgetfulness. The rash is on the backs of his hands, his forearms and a band around his neck, and it gets worse after he works outside. He has 4 to 6 loose stools a day. His wife says he has become irritable and forgets conversations. Eighteen months ago he had a small-bowel tumor removed, but he has since developed liver lesions. He has episodes of facial flushing several times a day, sometimes with wheezing. He takes no medications and drinks alcohol rarely. He has not had kidney stones or bone pain. He has had episodes of wheezing that were treated with an albuterol inhaler. His wife says his flushing episodes are triggered by red wine and stress. He has had swelling of his legs for 2 months. He has not traveled outside the country. He lives with his wife and is a retired mail carrier. Temperature is 36.8°C, pulse is 92/min and blood pressure is 118/72 mm Hg. There is a dark, scaly, thickened rash on sun-exposed skin of the hands, forearms and neck with sharp borders. A soft systolic murmur is heard at the left lower sternal border that gets louder when he breathes in. The liver is enlarged and nodular. Urine 5-hydroxyindoleacetic acid is very high.',
 ex:[
  {"t":"img","title":"Face and neck","src":"images/pellagra-neck.jpg","alt":"Dark, thick, scaly skin with a sharp border around the neck and on the face, in a patient whose eyes are covered for privacy.","credit":"Koch K (Southern African journal of HIV medicine, 2017), <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5842981\" target=\"_blank\" rel=\"noopener\">PubMed Central (found with Open-i)</a> (resized)"}
 ],
 labs:[['Albumin','3.0 g/dL'], ['Hemoglobin','11.6 g/dL'], ['Echocardiogram','Thickened, retracted tricuspid valve with regurgitation; normal left-sided valves']],
 ask:'His skin, bowel and memory symptoms are most likely caused by a deficiency of which substance?',
 c:[
  ['Vitamin C', 'Deficiency causes scurvy, with bleeding gums and perifollicular hemorrhages.'],
  ['Niacin (vitamin B3)', 'Correct. A carcinoid tumor that has spread to the liver diverts tryptophan into serotonin. Tryptophan is also used to make niacin, so niacin runs short: pellagra, with dermatitis on sun-exposed skin, diarrhea and dementia.'],
  ['Pyridoxine (vitamin B6)', 'Deficiency causes neuropathy, seizures and sideroblastic anemia.'],
  ['Thiamine (vitamin B1)', 'Deficiency causes beriberi and Wernicke encephalopathy, not a sun-exposed rash.'],
  ['Riboflavin (vitamin B2)', 'Deficiency causes cracks at the corners of the mouth and a red tongue.'],
  ["Vitamin E", "Vitamin E deficiency causes nerve damage and hemolysis, not a rash on sun-exposed skin with diarrhea."]
 ],
 a:1,
 x:'Carcinoid syndrome appears when serotonin from liver metastases reaches the general circulation: flushing, diarrhea, wheezing and right-sided heart valve disease (tricuspid regurgitation, pulmonic stenosis). Niacin forms NAD and NADP. Pellagra causes the 3 Ds (dermatitis, diarrhea, dementia; a fourth D is death). Other causes: diets based on corn, Hartnup disease (loss of tryptophan transport), isoniazid and alcohol use disorder.',
 k:'Pellagra (niacin deficiency) causes dermatitis on sun-exposed skin, diarrhea and dementia; carcinoid syndrome and Hartnup disease cause it by using up or losing tryptophan.'
},
{
 id:'mu9', s:'Multisystem', d:'Biochemistry',
 q:'A 2-year-old boy is brought to the clinic because of 2 months of crankiness, poor appetite, constipation and belly pain. He has stopped saying several words he used before. The family lives in a house built in 1925 that they are renovating; the boy plays on the floor where old paint is being sanded off windowsills, and he often puts things in his mouth. He was born at term and his growth has been normal. His vaccinations are up to date. His older brother, age 7, is healthy, and his mother is 12 weeks pregnant. The family dog is well. The family\'s tap water comes from the city. He eats paint chips from the window sills when his parents are not watching. He has had no seizures or vomiting. His mother is concerned because her pregnancy is in the first trimester. Their house has not been inspected for lead. Temperature is 36.8°C, pulse is 110/min and blood pressure is 96/60 mm Hg. He is pale. The abdomen is mildly tender. There are gray-blue lines along his gums. A peripheral blood smear shows small, microcytic red cells with fine blue dots throughout the cytoplasm. Laboratory results are shown. An x-ray of his knees shows dense bands at the ends of the long bones.',
 ex:[
  {"t":"img","title":"Peripheral blood smear","src":"images/basophilic-stippling.jpg","alt":"Blood smear with several red cells containing fine blue dots throughout the cytoplasm.","credit":"Prof. Erhabor Osaro, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Basophilic_stippling_2.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 labs:[['Hemoglobin','9.2 g/dL'], ['Mean corpuscular volume','68 fL'], ['Ferritin','Normal'], ['Blood lead','58 μg/dL (reference under 3.5)'], ['Zinc protoporphyrin','Very high'], ['Urine δ-aminolevulinic acid','High'], ['Reticulocytes','2%'], ['Hemoglobin electrophoresis','Normal'], ['Urinalysis','Mild glucose and amino acids']],
 ask:'Which two enzymes are inhibited to produce this anemia?',
 c:[
  ['Uroporphyrinogen decarboxylase and ferrochelatase', 'Uroporphyrinogen decarboxylase deficiency causes porphyria cutanea tarda, with blistering on sun-exposed skin.'],
  ['Ribonucleotide reductase and thymidylate synthase', 'These are DNA synthesis enzymes; their inhibition causes megaloblastic anemia.'],
  ['δ-Aminolevulinic acid dehydratase and ferrochelatase', 'Correct. Lead blocks ALA dehydratase (so ALA builds up) and ferrochelatase (so protoporphyrin cannot take up iron and binds zinc instead). Lead also blocks the enzyme that breaks down ribosomal RNA, causing basophilic stippling.'],
  ['Glucose-6-phosphate dehydrogenase and pyruvate kinase', 'Their deficiencies cause hemolytic anemias, not microcytic anemia with high protoporphyrin.'],
  ['δ-Aminolevulinic acid synthase and porphobilinogen deaminase', 'ALA synthase is reduced in pyridoxine deficiency, and porphobilinogen deaminase is low in acute intermittent porphyria.'],
  ["Heme oxygenase and biliverdin reductase", "These enzymes break down heme rather than build it."]
 ],
 a:2,
 x:'Lead poisoning in children: belly pain, constipation, irritability, developmental regression, lead lines in the gums and bones, microcytic anemia with basophilic stippling, and in severe cases encephalopathy. Adults get wrist or foot drop from neuropathy and kidney damage. Sources: old paint, old pipes, some imported cosmetics and remedies. Treatment depends on level: remove the source, and chelate with succimer (oral) or, for very high levels, dimercaprol and calcium EDTA.',
 k:'Lead inhibits ALA dehydratase and ferrochelatase, causing microcytic anemia with basophilic stippling, high zinc protoporphyrin and high urine ALA; old paint is the main source in children.'
},
{
 id:'mu10', s:'Multisystem', d:'Microbiology',
 q:'A 28-year-old man comes to the emergency department because of fever, shaking chills and headache for 3 days. The fevers come every day, with chills followed by heavy sweating. He returned 10 days ago from a 3-week trip to visit family in Nigeria. He did not take the antimalarial pills that were recommended. He works as an IT consultant and has no medical problems. Temperature is 40.1°C, pulse is 120/min and blood pressure is 102/64 mm Hg. He is drowsy but oriented. His sclerae are yellow. The spleen tip is palpable. Laboratory results show hemoglobin 9.8 g/dL, platelets 46,000/mm³, total bilirubin 4.2 mg/dL, creatinine 1.9 mg/dL and glucose 62 mg/dL. A thin blood smear shows that 8% of red cells contain small, delicate rings, some cells with two rings and some with two dots of chromatin in a ring. There are banana-shaped forms. Red cells are normal in size.',
 ex:[
  {"t":"img","title":"Thin blood smear","src":"images/falciparum-ring-forms.jpg","alt":"Thin blood smear with many red cells containing small, delicate ring-shaped parasites; some red cells hold two rings.","credit":"CDC Public Health Image Library (ID 4885), Public domain, via <a href=\"https://commons.wikimedia.org/wiki/File:Plasmodium_falciparum_rings_form_parasites4885_lores.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 ask:'Which feature of this parasite most directly explains its severity?',
 c:[
  ['It causes fevers every 72 hours', 'P. malariae has a 72-hour cycle and tends to be mild, sometimes causing nephrotic syndrome.'],
  ['It infects only young red cells (reticulocytes)', 'This applies to P. vivax and limits the parasite level.'],
  ['It enlarges infected red cells and creates Schüffner dots', 'Typical of P. vivax and P. ovale.'],
  ['Infected red cells stick to blood vessel walls in the brain, kidneys and other organs', 'Correct. Plasmodium falciparum puts sticky proteins (PfEMP1) on red cells, which bind the endothelium and block small vessels, leading to cerebral malaria, kidney failure and acidosis. It can infect red cells of any age, so very high parasite levels occur.'],
  ['It forms dormant liver stages (hypnozoites) that cause relapses', 'P. vivax and P. ovale form hypnozoites; P. falciparum does not.'],
  ["Its mature stages circulate freely and are easily seen in the blood", "Mature stages of this species are rarely seen in blood smears because they are stuck in small vessels; free circulation would not explain organ damage."]
 ],
 a:3,
 x:'P. falciparum: crescent (banana) gametocytes, multiple rings per cell, high parasite counts, and severe complications (cerebral malaria, severe anemia, kidney failure, low glucose, acute respiratory distress syndrome). Severe malaria is treated with IV artesunate. Sickle cell trait, G6PD deficiency and loss of the Duffy antigen (for P. vivax) give partial protection.',
 k:'Plasmodium falciparum causes severe malaria because infected red cells adhere to vessel walls in organs; smears show multiple ring forms and banana-shaped gametocytes.'
},
{
 id:'mu11', s:'Multisystem', d:'Microbiology',
 q:'A 24-year-old man comes to the clinic because of 1 week of fever, sore throat, muscle aches, a rash on his trunk and painful sores in his mouth. He has had swollen glands in his neck. He has sex with men and has had three new partners in the past 2 months; he uses condoms sometimes. He had a negative HIV test 6 months ago. He has not taken pre-exposure prophylaxis. He works as a bartender and takes no medications. He has had diarrhea for 4 days. He has had no tick bites. He uses condoms inconsistently and has not been vaccinated against hepatitis B. He has had no headache or neck stiffness. He drinks alcohol socially and uses no drugs. He has never had a sexually transmitted infection diagnosed. Temperature is 38.7°C, pulse is 104/min and blood pressure is 118/72 mm Hg. There are shallow ulcers on his gums and inner cheeks, enlarged lymph nodes in his neck and armpits, and a faint pink rash of flat and raised spots on his chest and back. The palms and soles are spared. The spleen is not enlarged. A rapid strep test and a heterophile antibody test are negative. His HIV test results are shown.',
 labs:[['HIV-1/2 antigen/antibody combination test','Reactive'], ['HIV-1/HIV-2 antibody differentiation test','Negative'], ['HIV-1 RNA','2,400,000 copies/mL'], ['CD4 count','410/mm³'], ['Rapid plasma reagin','Nonreactive'], ['White cells','3,200/mm³ (lymphocytes 18%)'], ['Platelets','118,000/mm³'], ['AST / ALT','78 / 92 U/L'], ['Monospot','Negative'], ['Hepatitis B surface antigen','Negative']],
 ask:'Which statement best explains his test results?',
 c:[
  ['He has HIV-2 infection', 'HIV-2 would give a positive HIV-2 antibody result; HIV-1 RNA would be undetectable.'],
  ['He has chronic HIV infection with AIDS', 'His CD4 count is above 200, and the antibody test would be positive in chronic infection.'],
  ['The combination test is a false positive because the antibody test is negative', 'A very high HIV RNA level confirms the infection.'],
  ['He has secondary syphilis', 'The syphilis test is negative, and the rash spares the palms and soles.'],
  ['He has acute HIV infection, with p24 antigen and viral RNA present before antibodies have formed', 'Correct. In the first weeks of infection, viral levels are very high and p24 antigen is detectable, but antibodies have not yet formed. The combination test detects p24; the antibody test is still negative. He is highly infectious and should start antiretroviral therapy.'],
  ["He has a cross-reacting antibody from a recent vaccine", "Vaccines do not cause a positive p24 antigen and a high viral load."]
 ],
 a:4,
 x:'Acute retroviral syndrome looks like mononucleosis: fever, sore throat, mouth ulcers, lymph node swelling and rash, 2–4 weeks after exposure. The window period is shortest for RNA tests, then p24 antigen, then antibodies. Current testing starts with a 4th-generation antigen/antibody test; a reactive result is followed by an antibody differentiation test and, if that is negative, an RNA test.',
 k:'Acute HIV infection causes a mononucleosis-like illness; p24 antigen and HIV RNA are positive before antibodies form, so a 4th-generation test can be reactive while antibody tests are negative.'
},
{
 id:'mu12', s:'Multisystem', d:'Microbiology',
 q:'A 29-year-old man comes to the clinic because of 2 weeks of a rash on his body, palms and soles, along with fatigue, low-grade fever and sore throat. He has also noticed patchy hair loss on his scalp. Two months ago he had a painless sore on his penis that healed on its own after about 3 weeks. He has had several male and female sexual partners in the past year. He works as a chef and takes no medications. He had a sore throat that has improved. He has had no headache, vision changes or hearing loss. He has had no joint pain. He has never been treated for syphilis. He has no drug allergies. He has noticed some weight loss and night sweats over 2 weeks. Temperature is 37.9°C, pulse is 88/min and blood pressure is 122/78 mm Hg. There are copper-colored, scaly spots on his trunk, palms and soles. There are flat, moist, gray-white raised patches around his anus and white patches in his mouth. Lymph nodes are enlarged in his neck, armpits and groin. There are moth-eaten patches of hair loss on his scalp. Neurologic and eye examinations are normal. Laboratory results are shown.',
 labs:[['Rapid plasma reagin','Reactive, 1:128'], ['Treponema pallidum particle agglutination','Reactive'], ['HIV antigen/antibody test','Negative'], ['ALT','64 U/L'], ['White cells','9,800/mm³'], ['Alkaline phosphatase','260 U/L'], ['Urinalysis','Normal'], ['Chlamydia and gonorrhea (urine and rectal)','Negative'], ['Hepatitis B and C','Negative']],
 ask:'Which is the most appropriate treatment, and what reaction may follow the first dose?',
 c:[
  ['Single intramuscular dose of benzathine penicillin G; fever, chills and muscle aches within 24 hours from release of bacterial products', 'Correct. This is secondary syphilis. Benzathine penicillin G treats primary, secondary and early latent syphilis. The Jarisch-Herxheimer reaction is caused by cytokines released when many spirochetes die; it is managed with fever reducers and does not mean allergy.'],
  ['Oral doxycycline for 7 days; tooth staining', 'Doxycycline for 14 days is an option only for people with penicillin allergy.'],
  ['Oral amoxicillin for 7 days; a rash from penicillin allergy', 'Oral amoxicillin is not the standard treatment for syphilis.'],
  ['Ceftriaxone single dose; anaphylaxis', 'A single dose of ceftriaxone treats gonorrhea, not syphilis.'],
  ['Intravenous penicillin G for 14 days; seizures', 'IV penicillin is needed for neurosyphilis and eye or ear syphilis, which he does not have.'],
  ["Single oral dose of azithromycin; nausea", "Azithromycin is not reliable for syphilis because of resistance, and nausea is not the reaction expected after the first dose."]
 ],
 a:0,
 x:'Stages of syphilis: primary (painless chancre), secondary (weeks to months later: rash on palms and soles, condylomata lata, mucous patches, patchy hair loss, lymph node swelling, sometimes hepatitis or nephrotic syndrome), latent (no symptoms), tertiary (gummas, aortitis, tabes dorsalis, general paresis). Nontreponemal tests (RPR, VDRL) track activity; treponemal tests usually stay positive for life.',
 k:'Secondary syphilis causes a rash on the palms and soles, condylomata lata and mucous patches; treat with one dose of IM benzathine penicillin G and warn about the Jarisch-Herxheimer reaction.'
},
{
 id:'mu13', s:'Multisystem', d:'Genetics',
 q:'A 17-year-old girl is brought to the clinic because of 6 months of worsening school performance, mood swings and a tremor that makes her handwriting messy. Her mother says she has become impulsive and cries easily. Over the past month her speech has become slurred and she drools. She had an episode of jaundice and tiredness at age 14 that was attributed to a viral hepatitis, although viral tests were negative. Her parents are healthy and are first cousins. She takes no medications, does not drink alcohol and does not use drugs. Her school counselor noticed she has been crying in class and wondered about depression. She has had no seizures. She has had no abdominal pain or vomiting. She has never had a seizure. She is not taking any herbal supplements. Her uncle had \'liver trouble\' as a teenager. Temperature is 36.8°C, pulse is 86/min and blood pressure is 112/70 mm Hg. She has a coarse tremor of both arms that worsens when she holds them out, like the flapping of wings. Her face is fixed in a slight smile. There is a golden-brown ring at the edge of each cornea on slit-lamp examination. The spleen tip is palpable. Laboratory results are shown.',
 labs:[['Hemoglobin','10.4 g/dL with a high reticulocyte count'], ['ALT','88 U/L'], ['AST','104 U/L'], ['Alkaline phosphatase','40 U/L (low)'], ['Serum ceruloplasmin','8 mg/dL (normal 20–40)'], ['24-hour urine copper','420 μg (normal under 40)'], ['Bilirubin, indirect','2.4 mg/dL'], ['Direct Coombs test','Negative'], ['Albumin','3.2 g/dL'], ['INR','1.4']],
 ask:'The underlying defect involves which process?',
 c:[
  ['Conjugation of bilirubin in the liver', 'Gilbert and Crigler-Najjar syndromes cause unconjugated bilirubin elevation without neurologic or copper findings.'],
  ['Loading copper onto ceruloplasmin and excreting copper into bile by a liver transporter', 'Correct. This is Wilson disease, an autosomal recessive defect in ATP7B. Copper builds up in the liver and then spills into the brain (basal ganglia), cornea (Kayser-Fleischer rings) and red cells (hemolysis).'],
  ['Breakdown of very long-chain fatty acids in peroxisomes', 'Adrenoleukodystrophy causes white matter disease and adrenal failure in boys.'],
  ['Iron absorption regulated by hepcidin', 'Hemochromatosis causes iron overload with liver disease, diabetes and skin darkening, not Kayser-Fleischer rings.'],
  ['Absorption of copper from the intestine', 'Defective intestinal absorption (ATP7A, Menkes disease) causes copper deficiency with kinky hair and poor growth in infant boys.'],
  ["Iron overload from a mutated HFE protein", "Hemochromatosis affects iron, not copper, and does not cause the brown rings in the cornea."]
 ],
 a:1,
 x:'Wilson disease presents from childhood to young adulthood with liver disease, psychiatric symptoms or movement disorders (tremor, dystonia, parkinsonism, slurred speech). Ceruloplasmin is usually low and urine copper high. Treatment: chelation (penicillamine, trientine), zinc (blocks copper absorption) and liver transplantation for liver failure. Siblings should be screened.',
 k:'Wilson disease (autosomal recessive ATP7B defect) causes copper buildup in the liver, brain and cornea, with low ceruloplasmin, high urine copper, Kayser-Fleischer rings and Coombs-negative hemolysis.'
},
{
 id:'mu14', s:'Multisystem', d:'Pathology',
 q:'A 2-year-old boy is brought to a field clinic in a region affected by a long drought. For 3 months his family has had very little food. He was breastfed until 6 months ago, when his younger sister was born, and since then he has eaten mostly thin maize porridge. He has had diarrhea on and off. His mother says he has become apathetic and irritable and no longer plays. His weight-for-height is below the 3rd percentile, but his mother says he looks \'fat\' because his legs and face are puffy. Temperature is 36.2°C, pulse is 118/min and respirations are 30/min. He has pitting edema of the feet, legs and face, a swollen abdomen and an enlarged, smooth liver. His hair is thin, dull, easily pulled out and has reddish stripes. There are patches of peeling, darkened skin on his legs, like flaking paint. Muscle mass is reduced. Serum albumin is 1.8 g/dL. Urine protein is negative.',
 ask:'Which statement best explains his edema and enlarged liver?',
 c:[
  ['His heart is failing from thiamine deficiency', 'Wet beriberi causes high-output heart failure, not low albumin, skin and hair changes or fatty liver.'],
  ['He has too few total calories, with muscle and fat wasting but no edema', 'This is marasmus. Marasmus causes severe wasting without edema.'],
  ['Too little protein lowers albumin and the liver cannot make apolipoproteins to export fat', 'Correct. This is kwashiorkor: low protein with relatively more carbohydrate. Low albumin lowers plasma oncotic pressure (edema), and lack of apolipoproteins traps triglycerides in the liver (fatty liver).'],
  ['He has a viral hepatitis', 'Hepatitis would not explain low albumin with edema, skin and hair changes in a child with protein-poor diet.'],
  ['He has lost protein in his urine', 'His urine protein is negative, ruling out nephrotic syndrome.'],
  ["He has kwashiorkor from low thiamine", "Thiamine deficiency causes wet beriberi with heart failure, not a fatty liver with low albumin."]
 ],
 a:2,
 x:'Severe acute malnutrition has two classic forms. Marasmus is total calorie deficiency: severe wasting of muscle and fat, \'old man\' face, no edema. Kwashiorkor is protein deficiency with some carbohydrate: edema, swollen abdomen, fatty liver, skin rash with peeling, depigmented hair (flag sign), apathy. Both are prone to infections, low glucose, low temperature and refeeding syndrome.',
 k:'Kwashiorkor (protein deficiency) causes edema from low albumin, fatty liver from lack of apolipoproteins, skin peeling and hair changes; marasmus (calorie deficiency) causes wasting without edema.'
},
{
 id:'mu15', s:'Multisystem', d:'Biochemistry',
 q:'A 46-year-old man is brought to the emergency department because he has blurred vision and says it looks like he is \'in a snowstorm\'. He has a headache, nausea and abdominal pain. His roommate says that 24 hours ago they ran out of vodka and the patient drank a bottle of windshield washer fluid from the garage. He has alcohol use disorder and has been treated for alcohol withdrawal twice. He takes no medications. Temperature is 36.9°C, pulse is 108/min, respirations are 30/min and deep, and blood pressure is 128/80 mm Hg. Pupils are dilated and react poorly. The optic discs are swollen. He is alert and oriented. There is no tremor. Laboratory results are shown.',
 labs:[['Sodium','140 mEq/L'], ['Chloride','102 mEq/L'], ['Bicarbonate','8 mEq/L'], ['Glucose','90 mg/dL'], ['BUN','14 mg/dL'], ['Measured serum osmolality','330 mOsm/kg'], ['Serum ethanol','Not detected'], ['Lactate','2.0 mmol/L'], ['Urine','No crystals']],
 ask:'Which drug best stops further toxicity, and how does it work?',
 c:[
  ['Thiamine, which is a cofactor for pyruvate dehydrogenase', 'Thiamine helps ethylene glycol metabolism and Wernicke encephalopathy, but it does not block methanol toxicity.'],
  ['Naltrexone, which blocks opioid receptors', 'Used for long-term treatment of alcohol use disorder, not poisoning.'],
  ['Disulfiram, which inhibits aldehyde dehydrogenase', 'Would trap toxic formaldehyde and worsen injury.'],
  ['Fomepizole, which inhibits alcohol dehydrogenase', 'Correct. Methanol is converted by alcohol dehydrogenase to formaldehyde and then to formic acid, which damages the optic nerve and causes an anion gap acidosis. Fomepizole blocks the first step so methanol is cleared unchanged, often with hemodialysis.'],
  ['N-acetylcysteine, which restores glutathione', 'Treats acetaminophen poisoning.'],
  ["Ethanol infusion, which competes for aldehyde dehydrogenase", "Ethanol is used when fomepizole is not available, but it competes for alcohol dehydrogenase, not aldehyde dehydrogenase."]
 ],
 a:3,
 x:'Calculated osmolality = 2 × 140 + 90/18 + 14/2.8 = 290 mOsm/kg. The osmolar gap is 40 mOsm/kg, meaning an unmeasured osmole. The anion gap is 140 − (102 + 8) = 30. Methanol (windshield fluid, solvents) damages the retina and optic nerve; ethylene glycol (antifreeze) forms oxalate crystals and causes kidney failure. Both are treated with fomepizole (or ethanol) and dialysis.',
 k:'Methanol and ethylene glycol cause a high anion gap acidosis with an osmolar gap; methanol damages vision. Fomepizole inhibits alcohol dehydrogenase to stop toxic metabolites.'
},
{
 id:'mu16', s:'Multisystem', d:'Physiology',
 q:'An 18-month-old boy is brought to the clinic because he has not started walking and his legs look bowed. He was exclusively breastfed until 12 months and now drinks breast milk and eats some rice and vegetables. He has not received any vitamin supplements. The family moved from a sunny country 1 year ago to a northern city, and the boy spends most of his time indoors; his mother wears full-body covering. He was born at term after an uncomplicated pregnancy. His vaccinations are up to date. He drinks about 800 mL of breast milk a day and eats some rice. He has not had any fractures. His mother is healthy and takes no supplements. His father works long shifts. He has had no seizures or muscle spasms. He has an older sister who walked at 12 months. He has had several colds this winter. Temperature is 36.8°C, pulse is 112/min. He has bowed legs, thickened wrists and ankles, a row of bumps along both sides of his chest where the ribs meet the cartilage, and a soft skull that dents on pressure. His front fontanelle is still open and wide. Teeth are late to come in. An x-ray of the wrists shows widened, cupped and frayed growth plates. His laboratory results are shown.',
 labs:[['Calcium','8.2 mg/dL'], ['Phosphate','2.4 mg/dL (low for age)'], ['Alkaline phosphatase','1,240 U/L (high)'], ['Parathyroid hormone','High'], ['25-hydroxyvitamin D','6 ng/mL (low)'], ['Magnesium','2.0 mg/dL'], ['Creatinine','0.3 mg/dL'], ['1,25-dihydroxyvitamin D','Normal to high']],
 ask:'Which process explains his low phosphate?',
 c:[
  ['A primary defect in kidney phosphate reabsorption', 'X-linked hypophosphatemic rickets causes low phosphate with normal PTH and normal 25-hydroxyvitamin D. His diet and sun exposure point to nutritional deficiency.'],
  ['Low PTH reduces phosphate absorption', 'PTH is high in nutritional rickets, not low.'],
  ['Fibroblast growth factor 23 is overproduced by a tumor', 'Tumor-induced osteomalacia causes low phosphate with normal vitamin D and occurs mainly in adults.'],
  ['Phosphate is lost in diarrhea', 'He has no diarrhea, and gut losses would not explain the high PTH.'],
  ['High parathyroid hormone increases phosphate excretion by the kidneys', 'Correct. In vitamin D deficiency, low calcium absorption triggers secondary hyperparathyroidism. PTH keeps calcium near normal by releasing bone and reducing proximal tubule phosphate reabsorption, so phosphate falls. Without enough calcium and phosphate, new bone is not mineralized (rickets).'],
  ["Excess dietary phosphate binding calcium", "High phosphate intake would raise, not lower, serum phosphate."]
 ],
 a:4,
 x:'Vitamin D (from the skin with sunlight or from diet) is hydroxylated in the liver to 25-hydroxyvitamin D (best measure of stores) and in the kidney to 1,25-dihydroxyvitamin D (active). Breast milk is low in vitamin D, so breastfed infants need supplements, especially with dark skin or little sun exposure. Rickets in children causes bowed legs, rachitic rosary, craniotabes and wide wrists; in adults, deficiency causes osteomalacia.',
 k:'Nutritional rickets: vitamin D deficiency causes secondary hyperparathyroidism, which lowers phosphate, raises alkaline phosphatase and leaves new bone unmineralized.'
},
{
 id:'mu17', s:'Multisystem', d:'Microbiology',
 q:'A 64-year-old woman is brought to the emergency department because of 2 days of jaw stiffness and trouble swallowing. Today she has painful spasms of her back and abdomen that arch her body backward, triggered by noise or touch. Ten days ago she stepped on a rusty nail while gardening barefoot; she cleaned the wound herself. She grew up in a rural area abroad and is not sure about her childhood vaccines; she has not had a booster as an adult. She has hypertension treated with amlodipine. Temperature is 37.8°C, pulse is 118/min and blood pressure is 164/96 mm Hg. She cannot open her mouth more than 1 cm. Her face is fixed in a grimace with raised eyebrows. Her neck and abdominal muscles are rigid, and spasms occur when the room door slams. She is fully alert. There is a small, healing puncture wound on the sole of her right foot with some redness.',
 ask:'The toxin responsible blocks the release of neurotransmitters from which cells?',
 c:[
  ['Inhibitory interneurons (Renshaw cells) in the spinal cord, which release glycine and GABA', 'Correct. Tetanospasmin from Clostridium tetani travels backward along motor nerves to the spinal cord and cleaves synaptobrevin in inhibitory interneurons. Without inhibition, motor neurons fire freely, causing rigidity and spasms.'],
  ['Sensory neurons in the dorsal root ganglia', 'Tetanus toxin does not mainly affect sensory neurons; sensation is normal.'],
  ['Purkinje cells of the cerebellum', 'Tetanus does not cause ataxia; the problem is lost inhibition in the spinal cord.'],
  ['Sympathetic preganglionic neurons only', 'Autonomic instability does occur, but rigidity comes from loss of motor inhibition.'],
  ['Motor neurons at the neuromuscular junction, which release acetylcholine', 'This is the action of botulinum toxin, which causes flaccid paralysis.'],
  ["Inhibitory neurons in the cerebral cortex", "The toxin travels back along motor nerves and acts on spinal inhibitory neurons, not mainly in the cortex."]
 ],
 a:0,
 x:'Tetanus: trismus (lockjaw), risus sardonicus, opisthotonos and painful spasms triggered by stimuli, with a clear mind. Treatment: human tetanus immune globulin (neutralizes unbound toxin), tetanus vaccine (the illness does not give immunity), wound cleaning, metronidazole, benzodiazepines for spasms, and airway support. Prevention: tetanus vaccine boosters every 10 years, and after dirty wounds if more than 5 years since the last dose.',
 k:'Tetanus toxin blocks release of glycine and GABA from spinal inhibitory interneurons, causing lockjaw, rigidity and spasms; treat with tetanus immune globulin, vaccine, wound care and benzodiazepines.'
},
{
 id:'mu18', s:'Multisystem', d:'Pharmacology',
 q:'An 81-year-old woman is brought to the emergency department because of 3 days of nausea, vomiting, poor appetite and confusion. She told her daughter that lights have yellow-green halos around them. She has heart failure with reduced ejection fraction and atrial fibrillation and takes digoxin, furosemide, lisinopril, metoprolol and apixaban. One week ago her cardiologist added amiodarone to control her rhythm. She lives alone and has lost 3 kg this month. Temperature is 36.6°C, pulse is 48/min and irregular, and blood pressure is 108/64 mm Hg. She is oriented to person only. There are faint crackles at both lung bases. Laboratory results show creatinine 1.9 mg/dL (1.2 a month ago), potassium 6.1 mEq/L and digoxin level 3.8 ng/mL (target 0.5–0.9). An ECG shows a slow ventricular rate with frequent premature ventricular beats and scooped ST segments.',
 ask:'Why is her potassium high?',
 c:[
  ['Amiodarone causes potassium to leave the kidneys', 'Amiodarone raised digoxin levels by blocking P-glycoprotein and reducing clearance. It does not directly raise potassium.'],
  ['Digoxin blocks the sodium-potassium ATPase, so potassium stays outside cells', 'Correct. Digoxin\'s main action is inhibition of Na+/K+-ATPase in heart muscle, which raises calcium inside cells (stronger contraction). In toxicity, blocking the pump throughout the body leaves potassium in the blood. Hyperkalemia in digoxin toxicity signals severe poisoning and calls for digoxin-specific antibody fragments.'],
  ['Apixaban causes hemolysis', 'Apixaban does not cause hemolysis.'],
  ['Metoprolol moves potassium into cells', 'β-blockers can mildly raise potassium by blocking β2-driven uptake, but not to this degree in this setting.'],
  ['Furosemide prevents potassium excretion', 'Loop diuretics lower potassium; low potassium makes digoxin toxicity worse.'],
  ["Low aldosterone from the heart failure", "Heart failure usually raises aldosterone, which lowers potassium."]
 ],
 a:1,
 x:'Digoxin toxicity: nausea, vomiting, confusion, yellow vision, and almost any arrhythmia (bradycardia, atrial tachycardia with block, bidirectional ventricular tachycardia). Risk factors: kidney failure, older age, low potassium or magnesium, high calcium, and drugs that raise levels (amiodarone, verapamil, quinidine, macrolides). Treat severe toxicity with digoxin immune Fab. Digoxin immune Fab also corrects the hyperkalemia by restoring pump function.',
 k:'Digoxin inhibits Na+/K+-ATPase; toxicity causes nausea, confusion, yellow vision, arrhythmias and hyperkalemia. Amiodarone and kidney failure raise levels; treat with digoxin immune Fab.'
},
{
 id:'mu19', s:'Multisystem', d:'Pharmacology',
 q:'A 26-year-old woman is brought to the emergency department 2 hours after her roommate found her drowsy with an empty bottle of pills. The bottle had been prescribed for nerve pain from a back injury. She has depression and back pain. She works as a dental hygienist. Temperature is 38.0°C, pulse is 132/min, respirations are 12/min and blood pressure is 82/48 mm Hg. She responds only to pain. Pupils are 7 mm. Her skin is warm, flushed and dry. Bowel sounds are absent and her bladder is distended. During the examination she has a brief generalized seizure. An ECG is shown in the table. Fingerstick glucose is 106 mg/dL. Serum acetaminophen and salicylate levels are undetectable.',
 ex:[
  {"t":"table","title":"ECG findings","head":["Measure","Patient","Normal"],"rows":[["Rhythm","Sinus tachycardia","Sinus"],["QRS duration","148 ms","Under 120 ms"],["QT interval","Prolonged","—"],["Lead aVR","Tall terminal R wave","Small or absent terminal R"]]}
 ],
 ask:'Which treatment should be given first for the wide QRS complex?',
 c:[
  ['Naloxone', 'Reverses opioids. Her dilated pupils and dry skin point to anticholinergic toxicity, not opioids.'],
  ['Flumazenil', 'Reverses benzodiazepines and can trigger seizures in tricyclic poisoning.'],
  ['Intravenous sodium bicarbonate', 'Correct. This is tricyclic antidepressant poisoning (amitriptyline is used for nerve pain). Tricyclics block fast sodium channels in the heart, widening the QRS and causing ventricular arrhythmias. Sodium bicarbonate provides sodium to overcome the block and raises pH, which reduces drug binding to the channels.'],
  ['Physostigmine', 'Reverses anticholinergic effects but can cause asystole and seizures in tricyclic poisoning.'],
  ['Amiodarone', 'Prolongs QT and can worsen sodium-channel toxicity.'],
  ["Lidocaine", "Lidocaine can treat ventricular arrhythmias later, but the first step for a wide QRS from sodium channel blockade is sodium bicarbonate."]
 ],
 a:2,
 x:'Tricyclic overdose causes the 3 Cs: convulsions, coma and cardiotoxicity (wide QRS, tall R in aVR, ventricular arrhythmias), plus anticholinergic signs (hot, dry, flushed skin, dilated pupils, urinary retention, absent bowel sounds) and hypotension from α1 blockade. A QRS over 100 ms predicts seizures, and over 160 ms predicts ventricular arrhythmias. Treat with bicarbonate, benzodiazepines for seizures, and airway support.',
 k:'Tricyclic antidepressant overdose blocks cardiac sodium channels (wide QRS, tall R in aVR) and causes anticholinergic signs and seizures; give IV sodium bicarbonate.'
},
{
 id:'mu20', s:'Multisystem', d:'Genetics',
 q:'A newborn boy is examined in the nursery. He was born at 38 weeks\' gestation to a 42-year-old woman whose prenatal care began late, at 26 weeks. The pregnancy was complicated by excess amniotic fluid. Since birth he has vomited every feeding, with green vomit. He has passed meconium. His mother has two healthy children, ages 12 and 10. His mother had no screening tests during the pregnancy. The family history is otherwise unremarkable. He has not had seizures. He had a normal hearing screen. The mother has a healthy 12-year-old and a 10-year-old. She did not take any medications during pregnancy except iron. The baby was 3.1 kg at birth. He has not had any bile-stained vomit until today. He was born by vaginal delivery after 10 hours of labor. Temperature is 36.8°C, pulse is 148/min and respirations are 48/min. He has low muscle tone, eyes that slant upward with skin folds at the inner corners, a flat face, small ears, a single crease across each palm and a wide gap between the first and second toes. There is a soft murmur at the left lower sternal border. The upper abdomen is full, and the lower abdomen is flat. An abdominal x-ray shows two large gas bubbles in the upper abdomen and no gas beyond them. Echocardiography shows a defect where the atrial and ventricular septa meet and a single common atrioventricular valve.',
 labs:[['Glucose','62 mg/dL'], ['TSH','Mildly high'], ['White cells','24,000/mm³'], ['Platelets','118,000/mm³']],
 ask:'Which mechanism is most likely responsible for his condition?',
 c:[
  ['A balanced Robertsonian translocation in his father', 'Translocation explains about 4% of cases and is not related to maternal age. It is possible but less likely here.'],
  ['Uniparental disomy of chromosome 21', 'Uniparental disomy does not add an extra chromosome copy.'],
  ['A new point variant in a gene on chromosome 21', 'Down syndrome is caused by an extra copy of chromosome 21 material, not a point variant.'],
  ['Failure of chromosomes to separate during meiosis in his mother', 'Correct. This is Down syndrome (trisomy 21), most often from maternal meiotic nondisjunction, usually in meiosis I, and the risk rises with maternal age. Duodenal atresia (double-bubble sign) and atrioventricular septal defect are typical.'],
  ['Mosaicism from an error after fertilization', 'Explains about 1–2% of cases and often causes milder features.'],
  ["Failure of chromosomes to separate during meiosis in his father", "Paternal nondisjunction happens but causes only about 1 in 20 cases; most extra copies come from the mother, especially at older maternal age."]
 ],
 a:3,
 x:'Down syndrome features: low tone, flat facial profile, upslanting eyes with epicanthal folds, single palmar crease, sandal gap, intellectual disability, heart defects (atrioventricular septal defect most typical), duodenal atresia, Hirschsprung disease, early Alzheimer disease, hypothyroidism, atlantoaxial instability and leukemia (ALL and AML). Prenatal screening: low PAPP-A and high hCG in the first trimester, with increased nuchal translucency; second-trimester quad screen shows low AFP, high hCG, low estriol and high inhibin A.',
 k:'Down syndrome is usually caused by maternal meiotic nondisjunction (risk rises with maternal age); duodenal atresia and atrioventricular septal defects are typical.'
},
{
 id:'et1', s:'Ethics & communication', d:'Ethics',
 q:'A 34-year-old woman is admitted to the hospital with heavy vaginal bleeding from uterine fibroids. She has felt weak and short of breath for 2 days. She is a Jehovah\'s Witness and has signed a card, which she carries in her wallet, refusing blood transfusion. She is a lawyer, lives with her husband and has no children. She has no other medical problems. She has discussed this decision with her husband before and wrote an advance directive 2 years ago refusing blood. The hospital has a bloodless medicine program. Her platelet count is 260,000/mm³ and INR is 1.0. Her surgeon estimates that surgery will lose about 500 mL of blood. She asks whether a cell-saver device can be used during surgery, which her faith allows. She is calm and asks the team to respect her wishes. She has a sister who is also a Jehovah\'s Witness. Temperature is 36.8°C, pulse is 118/min and blood pressure is 96/60 mm Hg. She is alert and oriented, answers questions clearly and can explain the risks of refusing blood, including death, in her own words. Hemoglobin is 5.8 g/dL. The gynecologist recommends a red cell transfusion before urgent surgery. The patient again declines transfusion but agrees to IV iron, erythropoietin and surgery using techniques that limit blood loss. Her husband, who is not a Jehovah\'s Witness, privately asks the team to give her blood \'if it comes to that\'. The team has spoken with her alone, without her husband or members of her congregation present.',
 ask:'Which is the most appropriate action?',
 c:[
  ['Ask for an ethics consultation before respecting her refusal', 'An ethics consult can help in unclear cases, but a capable adult\'s clear refusal does not need one before being honored.'],
  ['Transfuse her if she loses consciousness, since consent is then implied', 'Implied consent in emergencies applies only when the patient\'s wishes are unknown. Her refusal is known and documented.'],
  ['Follow her husband\'s request because he is her legal next of kin', 'A surrogate decides only when the patient lacks capacity, and then must follow the patient\'s known wishes.'],
  ['Seek a court order to allow transfusion', 'Courts generally do not override a capable adult\'s refusal of treatment (exceptions sometimes considered in pregnancy).'],
  ['Respect her refusal and use all acceptable alternatives to transfusion', 'Correct. An adult with decision-making capacity can refuse any treatment, even lifesaving treatment. The team confirmed her choice was informed and voluntary. Her husband cannot override it.'],
  ["Give the transfusion because her life is at risk", "A capable adult can refuse life-saving treatment; her risk of death does not override that right."]
 ],
 a:4,
 x:'Autonomy lets adults with capacity accept or refuse treatment. Capacity is decision-specific and assessed by the physician: the patient understands the information, appreciates how it applies to them, reasons about options and communicates a stable choice. Speaking with the patient alone helps make sure the choice is free of pressure.',
 k:'A competent adult may refuse any treatment, including lifesaving blood transfusion; family members cannot override that decision.'
},
{
 id:'et2', s:'Ethics & communication', d:'Ethics',
 q:'A 7-year-old boy is brought to the emergency department after being hit by a car while riding his bicycle. He has a broken femur and a lacerated spleen. His mother tells the team that her husband\'s family elders will \'hold the doctors responsible\'. The boy\'s grandmother, who is not a Jehovah\'s Witness, pleads with the team to save him. The parents have no history of neglecting the boy\'s care, and his vaccinations are up to date. The surgeons estimate that without blood his chance of dying in the next hour is over 50%. The boy has no medical problems and no allergies. A hospital chaplain is available. The emergency physician has already called the on-call hospital lawyer, who has not yet answered. The child\'s pediatrician, reached by phone, confirms the parents have always been caring. Temperature is 36.2°C, pulse is 152/min and blood pressure is 70/40 mm Hg despite 2 boluses of IV saline. Hemoglobin is 5.9 g/dL and falling. The surgeons plan an urgent operation and say he will likely die without a blood transfusion. His parents arrive and say that the family are Jehovah\'s Witnesses and refuse blood products for their son. They agree to the surgery and all other treatments. They are calm, loving and clearly understand that he could die. The boy is drowsy and cannot take part in the discussion. The hospital\'s legal office can be reached by phone, but a court hearing cannot be arranged for several hours. The surgeons ask what to do.',
 labs:[['Platelets','160,000/mm³'], ['INR','1.3'], ['Lactate','5.8 mmol/L']],
 ask:'Which is the most appropriate action?',
 c:[
  ['Give the transfusion needed to save his life, while respecting the parents\' wishes in all other ways', 'Correct. Parents may refuse treatment for their children only when it does not put the child at serious risk. In an emergency that threatens the child\'s life, physicians give lifesaving treatment and involve the legal process afterward, if needed.'],
  ['Respect the parents\' refusal because parents make medical decisions for their children', 'Parents\' authority is limited by the child\'s best interest. Children cannot yet choose for themselves, so the law protects their life.'],
  ['Transfer him to another hospital whose staff may agree with the parents', 'Transfer of an unstable child is unsafe and does not address the duty to treat.'],
  ['Ask the boy what he wants', 'A drowsy 7-year-old cannot make this decision.'],
  ['Wait for a court order before giving blood', 'Delay would likely cost the child his life. In true emergencies, treatment is given first.'],
  ["Give the transfusion only after both parents agree", "Waiting for agreement would delay life-saving care; the physician may treat a child in an emergency without parental consent."]
 ],
 a:0,
 x:'Adults may refuse lifesaving treatment for themselves on religious grounds, but parents may not refuse it for their children. In non-emergencies (for example, a planned operation that may need blood), the team should seek a court order if the parents refuse. Physicians should still use blood-sparing techniques where possible and treat the family with respect.',
 k:'Parents cannot refuse lifesaving treatment for a minor; in an emergency, give the treatment, and seek a court order when time allows.'
},
{
 id:'et3', s:'Ethics & communication', d:'Ethics',
 q:'A 29-year-old man comes for a scheduled psychotherapy visit with his psychiatrist. He has a history of depression and impulsive anger and was arrested 2 years ago for assault. He has been taking sertraline. During the visit he says he found out that his former girlfriend is dating his coworker. He says, calmly, that he has bought a gun, knows where she lives and plans to \'make her pay\' this weekend. He names her and her street. He refuses to agree to a safety plan or a voluntary admission and leaves before the session ends. He has not threatened anyone else and has no suicidal thoughts. He works as a car mechanic. The psychiatrist has his contact information and knows the former girlfriend\'s full name. The psychiatrist is concerned about confidentiality, since the patient did not agree to have any information shared. He has missed his last two medication refills and stopped seeing his therapist regularly. He told the psychiatrist the gun is in his truck. He has no other mental health history apart from depression and impulsive anger. The psychiatrist is in a state that has a duty-to-protect law. The former girlfriend has a restraining order against him, which he called \'just paper\'. He has no history of psychosis. He has not used drugs or alcohol today. He is not psychotic and is oriented. He has no history of suicide attempts. The psychiatrist has treated him for 18 months and has never before heard him threaten anyone.',
 ask:'Which is the most appropriate next step?',
 c:[
  ['Increase his sertraline dose', 'Medication changes do not address the immediate danger.'],
  ['Notify the police and take reasonable steps to warn his former girlfriend', 'Correct. When a patient makes a serious threat of violence against an identifiable person, the duty to protect that person outweighs confidentiality. The physician should warn the person and notify the police.'],
  ['Schedule an earlier follow-up appointment and discuss it then', 'The threat is specific and imminent. Waiting could put the woman at serious risk.'],
  ['Keep the information confidential, as he did not consent to disclosure', 'Confidentiality has limits. A serious, specific threat against a named person creates a duty to protect.'],
  ['Call his employer to warn the coworker', 'There is no threat against the coworker, and disclosure should go only to those who need it to prevent harm.'],
  ["Contact his psychiatrist and let them decide whether to warn", "The duty to protect applies to the physician who learned of the threat; passing it on would delay action."]
 ],
 a:1,
 x:'Exceptions to confidentiality include serious risk of harm to others (duty to warn or protect), suicide risk, child and elder abuse, reportable infectious diseases, gunshot and stab wounds in many states, and impaired drivers in some states. Disclosure should be limited to what is needed to prevent harm. The patient may also be admitted involuntarily if they are a danger to others.',
 k:'When a patient threatens serious harm to an identifiable person, the duty to protect requires warning that person and notifying the police, despite confidentiality.'
},
{
 id:'et4', s:'Ethics & communication', d:'Behavioral science',
 q:'A 68-year-old man is admitted to the hospital with pneumonia. On day 2, he is given a dose of IV ceftriaxone. A nurse then notices that his allergy band says \'cephalosporins: hives\'. The physician had missed this on the chart. The patient developed mild itching and a few hives on his chest, which resolved after a dose of diphenhydramine. He had no trouble breathing and his blood pressure remained normal. He is now comfortable and alert. He is a retired schoolteacher who reads his chart notes on the patient portal. His daughter is visiting. The physician considers how to discuss what happened. The hospital has a policy for reporting medication errors through its patient safety system.',
 ask:'Which is the most appropriate statement by the physician to the patient?',
 c:[
  ['Say nothing because there was no lasting harm', 'Patients have a right to know about errors that affected their care, even without lasting harm.'],
  ['\'You had a mild reaction to the antibiotic, which can happen to anyone.\'', 'This is misleading; it hides that the reaction was caused by an error.'],
  ['\'I want to tell you about a mistake. You received an antibiotic you are allergic to, which caused your hives. I\'m sorry. Here\'s what we\'re doing to make sure it doesn\'t happen again.\'', 'Correct. Errors should be disclosed honestly and promptly, whether or not harm occurred, with an apology, an explanation of what happened and what is being done to prevent it. Reporting through the safety system is also appropriate.'],
  ['\'Let\'s not talk about this until the risk management office has reviewed it.\'', 'Risk management should be informed, but delaying honest disclosure to the patient is not appropriate.'],
  ['\'The nurse should have checked your allergy band before giving the medicine.\'', 'Blaming another team member is unprofessional and does not take responsibility.'],
  ["'An error was made by the pharmacy, which we are investigating.'", "Blaming another department avoids responsibility and does not include an apology or a plan."]
 ],
 a:2,
 x:'Disclosing medical errors builds trust and is expected by professional guidelines. It should include what happened, the consequences, an apology, and what will be done to prevent it from happening again. Errors should also be reported through the institution\'s safety system to fix the underlying causes (systems approach, root cause analysis).',
 k:'Disclose medical errors to patients promptly and honestly, with an apology and a plan to prevent recurrence, even when no lasting harm resulted.'
},
{
 id:'et5', s:'Ethics & communication', d:'Ethics',
 q:'An 84-year-old woman is in the intensive care unit after a large stroke 5 days ago. She is on a ventilator and does not respond to voice or pain. The neurologist expects that she will not regain consciousness. She has no advance directive and did not name a health care proxy. Her husband died 3 years ago. Her three adult children are at her bedside. The eldest son says his mother told him many times that she would \'never want to be kept alive by machines\'. Her daughter agrees. Her younger son, who lives abroad and has not seen her in years, insists that everything be done. Her niece, who lived with her and cared for her for the past 2 years, also says she would not want to be on machines. The team must decide how to proceed with treatment decisions. The patient\'s own physician of 20 years recalls that she once said she would want \'everything done\' only if she could recover. The neurologist explains that she has a very low chance of meaningful recovery. The younger son says he cannot accept that until he arrives in 3 days. The team has met with the family twice. The patient\'s pastor says she spoke about being ready to die when the time came. The patient\'s living daughter has a durable power of attorney for finances but not for health care. The hospital\'s ethics committee is available. The younger son has not spoken with his mother in 6 years and says he feels guilty about it.',
 ask:'Whose input should guide the decision?',
 c:[
  ['The niece, because she knows the patient best', 'A niece ranks below adult children in the usual surrogate order, though her knowledge of the patient\'s wishes is valuable information.'],
  ['A court-appointed guardian must be sought immediately', 'Court involvement is a last resort when surrogates cannot be identified or cannot agree after reasonable effort.'],
  ['The younger son, because he wants all treatment continued', 'No single child outranks the others, and the guide is the patient\'s wishes, not a surrogate\'s preference.'],
  ['The adult children, deciding together based on what their mother would have wanted', 'Correct. Without an advance directive or a named proxy, most states set an order of surrogates: spouse, then adult children, then parents, then siblings. The surrogates should use substituted judgment, choosing what the patient would have chosen. The team can help the children reach consensus; an ethics consult may help if they cannot agree.'],
  ['The physician alone, since the family disagrees', 'Physicians guide and advise, but surrogates make decisions for patients who lack capacity.'],
  ["The hospital ethics committee, which should decide for her", "An ethics committee can help the family settle disagreements but does not make the decision."]
 ],
 a:3,
 x:'Hierarchy of decision-makers: patient with capacity; advance directive (living will) or durable power of attorney for health care; then surrogates in order (spouse, adult children, parents, adult siblings, other relatives). Surrogates use substituted judgment (what the patient would have wanted). When the patient\'s wishes are unknown, the best-interest standard applies.',
 k:'Without an advance directive or a named proxy, surrogates (spouse, then adult children, then parents, then siblings) decide based on what the patient would have wanted.'
},
{
 id:'et6', s:'Ethics & communication', d:'Ethics',
 q:'A 71-year-old man with metastatic pancreatic cancer is admitted to the hospital with severe pain. He has decided to stop chemotherapy and has chosen comfort care. He has decision-making capacity. Despite increasing doses of oral morphine, his pain remains 8 out of 10. The team plans to start IV morphine and increase the dose until his pain is controlled. His daughter worries that higher doses might slow his breathing and \'hasten his death\'. The patient says that being comfortable is his top priority, even if it shortens his life. His wife agrees with his decision. His respiratory rate is 16/min and oxygen saturation is 95% on room air. He has a signed do-not-resuscitate order.',
 ask:'Which statement best describes the ethics of increasing his morphine?',
 c:[
  ['It is a form of physician-assisted suicide and should not be done', 'Physician-assisted suicide means providing the means for a patient to end their life on purpose. Treating pain is not this.'],
  ['It should be avoided; the morphine dose should stay the same', 'Leaving severe pain untreated at the end of life violates beneficence.'],
  ['It is euthanasia and is illegal in the United States', 'Euthanasia means intentionally ending life. Here the intent is pain relief.'],
  ['It is acceptable only if the daughter agrees', 'The patient has capacity and has made his own decision.'],
  ['It is appropriate because the intent is to relieve pain, even if it may shorten life', 'Correct. Under the principle of double effect, a treatment intended to relieve suffering is ethical even if a foreseen but unintended effect is earlier death. Opioids given carefully for pain at the end of life rarely shorten life.'],
  ["It should be done only after a psychiatric evaluation", "A psychiatric evaluation is not needed to give pain medicine at the end of life."]
 ],
 a:4,
 x:'Doctrine of double effect: an action with a good intended effect (pain relief) and a bad foreseen effect (possible earlier death) is acceptable if the bad effect is not the means to the good effect and the good outweighs the bad. Palliative care aims to relieve suffering for people with serious illness, and patients with capacity can choose comfort-focused care.',
 k:'Giving opioids to relieve severe pain at the end of life is ethical under the principle of double effect, even if a foreseen effect is shortening life.'
},
{
 id:'et7', s:'Ethics & communication', d:'Ethics',
 q:'A 76-year-old man with type 2 diabetes is admitted with a foot ulcer that has become infected and has spread to the bone. The surgeon recommends a below-knee amputation to prevent spread of the infection and says he may die without it. The patient refuses. He lives alone, is a retired engineer, and has no history of dementia. He has had a fever for 2 days. On questioning, he says he understands that he has a bad infection and that the doctors want to take off his leg. When asked what might happen if he does not have the surgery, he says the infection \'will just go away with the antibiotics, as it always has\'. He cannot say why the doctors are worried. He answers the date correctly. His daughter says he has been more confused since the fever began, and that he was fully independent a month ago. A urine test shows no infection. His glucose has been 250–320 mg/dL. He has refused surgery once before, 2 years ago, for a toe infection that healed with antibiotics. A psychiatrist is asked to see him. When the surgeon explains again, he repeats the explanation accurately, but says, \'That won\'t happen to me.\' His daughter believes he should have surgery. The team wonders whether his refusal can be accepted. He has never had a psychiatric illness. He says that his late wife died after an amputation and that he will \'never go through that\'.',
 labs:[['White cells','17,200/mm³'], ['CRP','22 mg/dL'], ['Sodium','134 mEq/L'], ['Creatinine','1.4 mg/dL']],
 ask:'Which element of decision-making capacity is most clearly missing?',
 c:[
  ['Appreciation of how the information applies to his own situation', 'Correct. He can repeat facts (understanding) but does not accept that his infection could kill him or need surgery. Capacity requires understanding, appreciation, reasoning and communication of a choice.'],
  ['Age-appropriate memory', 'Age alone does not determine capacity.'],
  ['Agreement with the physician\'s recommendation', 'Capacity does not require agreeing with the doctor. People with capacity can make choices others disagree with.'],
  ['Ability to communicate a choice', 'He clearly states a choice: he refuses surgery.'],
  ['Orientation to time and place', 'Orientation is not itself an element of capacity, and he is oriented.'],
  ["Understanding of the medical words used by the physician", "He can repeat the facts accurately; the problem is that he does not apply them to himself."]
 ],
 a:0,
 x:'Capacity is assessed for each decision and can change with illness, such as infection-related confusion. The four elements: understanding the relevant information; appreciating how it applies to oneself; reasoning about options and consequences; and expressing a consistent choice. If capacity is lacking, a surrogate decides using substituted judgment. Competence is a legal determination made by a court.',
 k:'Decision-making capacity requires understanding, appreciation, reasoning and communicating a choice; a patient who repeats facts but denies they apply to them lacks appreciation.'
},
{
 id:'et8', s:'Ethics & communication', d:'Behavioral science',
 q:'A 54-year-old woman comes to the clinic to discuss the results of a biopsy of a lung mass. The biopsy shows small cell lung cancer, and staging scans show spread to the liver and bones. She has smoked for 35 years. She is a bank manager, married and has two adult children. She comes alone today. She has been anxious since the biopsy and slept poorly. She has no other medical problems. Before the physician begins, she says, \'I\'ve been dreading this all week.\' The physician has reserved enough time in a private room and wants to deliver the news well.',
 ask:'Which is the most appropriate first statement by the physician?',
 c:[
  ['\'Don\'t worry, we have very good treatments.\'', 'False reassurance is inappropriate and dismisses her worry.'],
  ['\'Before we go over the results, can you tell me what you understand so far about why we did the biopsy?\'', 'Correct. Breaking bad news starts with finding out what the patient already knows and how much she wants to know, after setting up a private setting. This guides how the news is delivered.'],
  ['\'Would you like me to call your husband to share the results with him first?\'', 'Her information belongs to her. Disclosure to family requires her permission and should not come before telling her.'],
  ['\'Let\'s talk about the results at your next visit when you are less anxious.\'', 'Delaying news she is expecting usually increases anxiety.'],
  ['\'You have stage IV small cell lung cancer that has spread to the liver and bones.\'', 'Giving the full diagnosis without preparation or checking what she understands can overwhelm her.'],
  ["'I'm afraid the results are not good. Do you want to know more?'", "This warns her that bad news is coming but skips asking what she already understands."]
 ],
 a:1,
 x:'A common framework for breaking bad news (SPIKES): Setting (private, enough time, sit down); Perception (what does the patient understand?); Invitation (how much do they want to know?); Knowledge (give a warning shot, then the news in plain language, in small pieces); Emotions (respond with empathy, allow silence); Strategy and Summary (next steps and follow-up).',
 k:'When breaking bad news, first ask what the patient already understands and how much they want to know, then give information in plain language and respond to emotions.'
},
{
 id:'et9', s:'Ethics & communication', d:'Ethics',
 q:'A 41-year-old surgeon is scheduled to perform an operation at 8 AM. At 7:30 AM, a resident colleague notices that the surgeon smells strongly of alcohol, has slurred speech and is unsteady while scrubbing in. The resident has noticed the surgeon arriving late and smelling of alcohol several times in the past month. The surgeon has a reputation for excellent technical skills and is the resident\'s supervisor. The patient is already in the operating room under anesthesia. The resident is afraid of retaliation and asks a senior nurse what to do. The hospital has a confidential physician health program.',
 ask:'Which is the most appropriate action?',
 c:[
  ['Say nothing because it is not the resident\'s place to question a supervisor', 'Physicians have a duty to report impaired colleagues, regardless of rank.'],
  ['Call the patient\'s family to warn them', 'The immediate step is to stop the impaired surgeon from operating through the hospital\'s chain of command.'],
  ['Prevent the surgeon from operating now by alerting the chief of surgery or person in charge, and report the concern through the proper channels', 'Correct. Patient safety comes first. An impaired physician must be stopped from caring for patients, and the concern should be reported to the appropriate authority (department chief, physician health program). This protects patients and helps the surgeon get treatment.'],
  ['Report the surgeon directly to the police', 'This is not a criminal matter at this stage. Internal reporting and the state medical board are the right routes.'],
  ['Confront the surgeon privately after the operation', 'Waiting would expose the patient to danger now.'],
  ["Ask a nurse to tell the surgeon that the resident is concerned", "Using a go-between delays the response; the resident should alert the person in charge directly to stop the surgery."]
 ],
 a:2,
 x:'Physician impairment from alcohol, drugs, or illness threatens patients. Steps: remove the physician from patient care right away, report through the appropriate channels (chief of service, physician health program; the state licensing board if required), and help the colleague get treatment. Most impaired physicians recover well with treatment and monitoring.',
 k:'If a colleague appears impaired, protect patients first by stopping them from providing care, then report through the proper channels, such as the department chief or physician health program.'
},
{
 id:'et10', s:'Ethics & communication', d:'Ethics',
 q:'An 82-year-old woman is brought to the clinic by her son, who is her caregiver, for a routine follow-up. She has mild dementia and hypertension. She lives with her son, who has managed her finances since her husband died. Today she seems withdrawn and avoids eye contact. She has lost 5 kg since her last visit 3 months ago. When the son steps out to take a phone call, she quietly says she is \'afraid to make him angry\'. On examination, there are bruises of different colors on her upper arms in the shape of fingers, and a healing scrape on her forehead. Her son says she \'falls a lot\'. She has missed two previous appointments. Her blood pressure medicine bottle, brought to the visit, is still full though it should be nearly empty. Her mental status today is similar to her last visit. She has lost weight even though her son says he cooks for her. Her pill organizer is empty for days at a time. When the physician returns alone to the room, she says her son \'gets angry when I ask about my money\' and that he has taken her checkbook. She is oriented and can describe her son\'s behavior clearly. Her daughter lives in another state and calls once a month. Her son has no criminal record known to the clinic. A neighbor once called the police about shouting from the home.',
 labs:[['Albumin','3.0 g/dL'], ['Hemoglobin','11.4 g/dL'], ['Sodium','141 mEq/L']],
 ask:'Which is the most appropriate next step?',
 c:[
  ['Wait for clearer evidence at the next visit', 'Reporting requires only reasonable suspicion, not proof. Delay could lead to more harm.'],
  ['Confront the son about the bruises in front of her', 'This may put her at greater risk and is not the right way to investigate.'],
  ['Increase the dose of her blood pressure medicine', 'Her blood pressure is not the main concern, and she is not taking her current medicine.'],
  ['Report the concern to Adult Protective Services', 'Correct. Signs of physical abuse and neglect in an older adult (bruises of different ages in a grip pattern, weight loss, missed medicines, fear of the caregiver) must be reported. Physicians in most states are mandatory reporters of suspected elder abuse.'],
  ['Ask her to decide whether to report, since she has mild dementia', 'Elder abuse reporting does not require the patient\'s permission in most states, and she may be too frightened to agree.'],
  ["Admit her to the hospital to keep her away from her son", "Admission is not needed for a stable patient; reporting starts a proper investigation."]
 ],
 a:3,
 x:'Elder abuse includes physical, emotional, sexual and financial abuse, and neglect. Risk factors: dementia, social isolation, a caregiver under strain or with substance use or financial dependence on the patient. Clues: unexplained injuries, delays in care, poor hygiene, weight loss, missed medicines and fear of the caregiver. Interview the patient alone when possible, document findings and report.',
 k:'Report suspected elder abuse or neglect to Adult Protective Services; reasonable suspicion is enough, and patient consent is not required in most states.'
},
{
 id:'et11', s:'Ethics & communication', d:'Behavioral science',
 q:'A 58-year-old man who moved from Vietnam 2 years ago is admitted to the hospital with new heart failure. He speaks only Vietnamese. His 12-year-old granddaughter, who speaks English and Vietnamese, has been translating for him during the admission. The team needs to discuss his diagnosis, an upcoming procedure (cardiac catheterization), its risks and the need for informed consent. He also has a new finding on his chest x-ray that could be cancer, which needs to be discussed. The hospital has professional medical interpreters available in person and by phone or video at all hours. The patient says he trusts his granddaughter and prefers she translate.',
 ask:'Which is the most appropriate way to communicate with the patient?',
 c:[
  ['Use a smartphone translation app', 'Apps are not reliable enough for medical consent discussions.'],
  ['Speak slowly and loudly in English and use gestures', 'He does not speak English. This will not give him the information he needs.'],
  ['Ask a nurse who speaks a little Vietnamese to interpret', 'Staff should interpret only if they are qualified as medical interpreters.'],
  ['Continue with the granddaughter, since the patient prefers it', 'Family members, especially children, may misunderstand, leave things out or change difficult news. A professional interpreter is needed for consent.'],
  ['Use a professional medical interpreter for the discussion', 'Correct. Professional interpreters are trained in medical terminology, accuracy and confidentiality. Children should not interpret, especially for consent or bad news, which can burden them and lead to errors or filtered information. The patient can have his granddaughter present for support.'],
  ["Ask the patient's adult son to interpret over the phone", "Family members may filter or change information and are not trained medical interpreters."]
 ],
 a:4,
 x:'Patients with limited English proficiency have a right to qualified interpreters, which improves understanding, safety and satisfaction. When using an interpreter, speak directly to the patient (not to the interpreter), use short sentences, and check understanding by asking the patient to explain back (teach-back).',
 k:'Use a professional medical interpreter for patients with limited English proficiency, particularly for consent and serious news; avoid using family members, especially children.'
},
{
 id:'et12', s:'Ethics & communication', d:'Behavioral science',
 q:'A 36-year-old woman comes to the clinic because of 3 days of a runny nose, sore throat, mild cough and congestion. She has no fever or shortness of breath. Her two children had similar symptoms last week and have recovered. She has asthma that is well controlled with an inhaled steroid. She is an accountant and has a big deadline this week. She asks for an antibiotic, saying, \'Last time I had a cold, the antibiotic was the only thing that worked.\' Temperature is 37.2°C, pulse is 78/min, and oxygen saturation is 98% on room air. She has a red throat without exudate, clear nasal discharge and no sinus tenderness. Lungs are clear. There are no enlarged lymph nodes. The physician believes she has a viral upper respiratory infection.',
 ask:'Which is the most appropriate response?',
 c:[
  ['\'It sounds like you really need to feel better this week. Can you tell me more about what worries you most about this illness?\'', 'Correct. Exploring her concerns and expectations helps the physician address what she really needs (feeling well enough for work) and explain why antibiotics won\'t help a viral infection, while offering symptom relief.'],
  ['\'Antibiotics don\'t work for colds. There\'s nothing I can do.\'', 'This dismisses her concerns. Symptom relief and a plan for follow-up can be offered.'],
  ['\'You should know better than to ask for antibiotics for a cold.\'', 'This is judgmental and harms the relationship.'],
  ['\'Sure, I\'ll prescribe an antibiotic to be safe.\'', 'Antibiotics do not help viral infections and cause side effects and resistance.'],
  ['\'I\'ll give you a prescription you can fill if you don\'t feel better in a week.\'', 'A delayed prescription can be reasonable for some conditions, such as some ear infections, but not for a typical cold.'],
  ["'If you're still sick in 3 days, I'll call in an antibiotic.'", "A delayed prescription for a viral cold is still not appropriate and avoids discussing her real concerns."]
 ],
 a:0,
 x:'When patients ask for treatments that are not indicated, the physician should explore their reasons and concerns (open-ended questions and empathy), explain the reasoning clearly, offer alternatives that help (symptom relief, a note for work, safety-net advice about when to return) and avoid prescribing unnecessary treatment.',
 k:'When a patient requests an unnecessary treatment, explore their concerns, explain why it would not help, and offer alternatives rather than simply prescribing or refusing.'
},
{
 id:'et13', s:'Ethics & communication', d:'Ethics',
 q:'A 3-month-old boy is brought to the emergency department by his mother because he has been crying for hours and is not moving his right leg. She says he rolled off a couch yesterday. He was born at term and has had no medical problems. His vaccinations are up to date. His mother is 19 and lives with her boyfriend, who is not the child\'s father. Temperature is 36.8°C, pulse is 168/min. He is irritable and cries when his right thigh is touched. There are bruises on his ears and a small bruise on the left side of his chest. An x-ray shows a spiral fracture of the right femur and healing fractures of two ribs on the left. The mother says she does not know how the rib injuries happened. A skeletal survey is ordered.',
 ask:'Which is the most appropriate next step?',
 c:[
  ['Confront the mother and ask her to admit to abuse', 'Accusatory questioning is not the physician\'s role and may make the situation worse.'],
  ['Report suspected child abuse to child protective services', 'Correct. A spiral femur fracture in a non-walking infant, rib fractures of different ages, and bruises on the ears are highly suggestive of physical abuse. Physicians must report reasonable suspicion; proof is not needed. The child should be kept safe, often by admitting him while the evaluation continues.'],
  ['Wait for the skeletal survey before deciding whether to report', 'The findings already justify reporting; further tests support the evaluation but should not delay it.'],
  ['Ask the mother\'s consent before reporting', 'Reporting is mandatory and does not require parental consent.'],
  ['Discharge him home with a splint and follow-up in 1 week', 'Sending him home could expose him to further harm.'],
  ["Admit him to the hospital without telling the mother why", "Hiding concerns from the parent is not needed; reporting is mandatory, and the hospital can keep him safe while child protective services investigate."]
 ],
 a:1,
 x:'Red flags for abuse: injuries that don\'t match the history or the child\'s developmental stage (a 3-month-old cannot roll off a couch and break a femur in a spiral pattern), multiple fractures of different ages, posterior rib fractures, metaphyseal corner fractures, bruises on the ears, neck or trunk in infants, retinal hemorrhages and delay in seeking care. Rule out bone disorders such as osteogenesis imperfecta.',
 k:'Physicians must report suspected child abuse to child protective services; reasonable suspicion is enough, and parental consent is not needed.'
},
{
 id:'et14', s:'Ethics & communication', d:'Ethics',
 q:'A 63-year-old man with amyotrophic lateral sclerosis has been on a ventilator at home through a tracheostomy for 8 months. He is fully alert and communicates with an eye-tracking device. He has discussed his situation with his wife, his children and his palliative care team over several weeks. He now asks that the ventilator be removed, knowing he will die shortly afterward. He is not depressed on careful evaluation by a psychiatrist and has decision-making capacity. His family supports his decision, though they are sad. One of his nurses is uncomfortable with the request and says it is \'the same as killing him\'. The physician wants to proceed in an ethically sound way.',
 ask:'Which statement is most accurate?',
 c:[
  ['Withdrawing the ventilator is euthanasia and is not allowed', 'Euthanasia means a physician acts to cause death. Stopping a treatment the patient no longer wants is not euthanasia.'],
  ['Once started, life support cannot ethically be stopped', 'Ethically and legally, there is no difference between withholding and withdrawing treatment.'],
  ['Withdrawing a treatment at a capable patient\'s request is ethically the same as not starting it, and it is permitted', 'Correct. Capable patients can refuse or stop any treatment, including life support. Death results from the underlying disease. The team should provide sedation and other comfort measures. Staff who object can step aside if others can provide care.'],
  ['The nurse\'s objection means the request must be refused', 'Clinicians with moral objections may withdraw from care, but they cannot block the patient\'s right to refuse treatment.'],
  ['A court order is needed before the ventilator is removed', 'Court involvement is not required for a capable adult\'s decision to stop treatment.'],
  ["Withdrawing the ventilator is allowed only if he is terminally ill", "A capable patient may refuse treatment whether or not the illness is terminal."]
 ],
 a:2,
 x:'Withholding and withdrawing life-sustaining treatment are considered ethically equivalent. Patients with capacity, or surrogates for those without, can decline any treatment. When ventilator support is withdrawn, palliative sedation and opioids to relieve breathlessness are appropriate. Conscientious objection is allowed but must not abandon the patient; care should be transferred.',
 k:'A capable patient may refuse or stop any treatment, including a ventilator; withholding and withdrawing treatment are ethically equivalent, and this is not euthanasia.'
},
{
 id:'gi7', s:'Gastrointestinal', d:'Physiology',
 q:'A 42-year-old woman comes to the clinic because of 1 year of trouble swallowing both solids and liquids. Food feels stuck behind her breastbone, and she often brings up undigested food from hours earlier, especially when lying down. She has lost 7 kg. She raises her arms and stands up straight to help food go down. She has had night-time coughing fits. She has not had heartburn. She grew up in Ohio and has never traveled to South or Central America. She works as a school librarian, does not smoke and drinks alcohol rarely. She has had no fever or night sweats. Her mother had \'stomach problems\' and could only eat soft foods in her later years. She has tried omeprazole for 2 months without benefit. She has had no chest pain with exercise, and an ECG last year was normal. Temperature is 36.8°C, pulse is 76/min and blood pressure is 118/74 mm Hg. Examination is normal. A barium swallow shows a widened esophagus that narrows smoothly at the bottom like a bird\'s beak. Upper endoscopy shows retained food but no tumor at the junction with the stomach, and the scope passes through with gentle pressure. Esophageal manometry results are shown.',
 ex:[
  {"t":"table","title":"Esophageal manometry","head":["Measure","Patient","Normal"],"rows":[["Lower esophageal sphincter resting pressure (mm Hg)","52","10–35"],["Lower sphincter relaxation with swallowing","Absent","Complete"],["Peristalsis in esophageal body","Absent; simultaneous low-amplitude pressures","Coordinated waves"]]}
 ],
 labs:[['Hemoglobin','12.8 g/dL'], ['Albumin','3.6 g/dL'], ['Trypanosoma cruzi antibodies','Negative'], ['Chest x-ray','Air-fluid level behind the heart']],
 ask:'Which finding is most likely on biopsy of the esophageal wall?',
 c:[
  ['Many eosinophils in the epithelium', 'Eosinophilic esophagitis causes food getting stuck, usually with rings on endoscopy, in young men with allergies, and manometry is typically normal.'],
  ['Replacement of smooth muscle by fibrous tissue', 'Systemic sclerosis causes fibrosis and atrophy of esophageal smooth muscle, with a weak, low-pressure lower sphincter and severe reflux.'],
  ['Intestinal metaplasia of the lower esophagus', 'Barrett esophagus results from long-term acid reflux, which she does not have.'],
  ['Loss of inhibitory neurons in the myenteric plexus', 'Correct. This is achalasia. Neurons of the myenteric (Auerbach) plexus that release nitric oxide and VIP normally relax the lower sphincter. When they are lost, the sphincter cannot relax and peristalsis fails.'],
  ['Infiltrating adenocarcinoma at the gastroesophageal junction', 'Cancer can mimic achalasia (pseudoachalasia), but endoscopy showed no tumor.'],
  ["Herpes simplex virus inclusions in squamous cells", "Herpes esophagitis causes painful swallowing with small punched-out ulcers, not years of trouble swallowing solids and liquids."]
 ],
 a:3,
 x:'Primary achalasia is idiopathic, likely autoimmune damage to myenteric neurons. Secondary achalasia occurs in Chagas disease (Trypanosoma cruzi) and with cancers at the gastroesophageal junction. Symptoms: difficulty swallowing both solids and liquids from the start, regurgitation, weight loss. Treatment: pneumatic dilation, surgical myotomy, endoscopic myotomy or botulinum toxin injection. Achalasia raises the risk of squamous cell carcinoma of the esophagus.',
 k:'Achalasia results from loss of inhibitory (NO and VIP) neurons in the myenteric plexus, so the lower esophageal sphincter fails to relax and peristalsis is lost; barium shows a bird\'s-beak narrowing.'
},
{
 id:'gi8', s:'Gastrointestinal', d:'Anatomy',
 q:'A 3-day-old boy in the newborn nursery has not passed any stool since birth. Over the past day his abdomen has become swollen and he has vomited green material twice. He was born at term after an uncomplicated pregnancy and weighed 3.5 kg. He has fed eagerly. His parents are healthy; his 6-year-old sister is well. Temperature is 37.0°C, pulse is 152/min and respirations are 44/min. He has distinctive facial features, with a flat face and upslanting eyes. The abdomen is distended and tympanic with active bowel sounds. The anus is in the normal position. On rectal examination, the rectum feels tight and empty, and when the finger is removed there is an explosive release of gas and liquid stool. A contrast enema shows a narrow rectum and sigmoid colon with a wide colon above it. A suction biopsy of the rectum is performed.',
 ask:'Which finding is most likely on the rectal biopsy, and why?',
 c:[
  ['Thick, sticky meconium blocking the ileum', 'Meconium ileus is caused by cystic fibrosis; the biopsy would show normal ganglion cells.'],
  ['A twisted segment of bowel around its mesentery', 'Midgut volvulus causes bilious vomiting but not a tight empty rectum with an explosive stool release.'],
  ['A thin membrane covering the anal opening', 'An imperforate anus is visible on examination; his anus is normal.'],
  ['Absent ganglion cells, because they were destroyed by an autoimmune process after birth', 'Autoimmune destruction of enteric neurons is the mechanism in achalasia, not this congenital condition.'],
  ['Absent ganglion cells, because neural crest cells failed to migrate to the end of the bowel', 'Correct. This is Hirschsprung disease. Neural crest cells move down the gut from mouth to anus during weeks 5–12. If they stop short, the end of the bowel has no ganglion cells, cannot relax and acts like a blockage. It is more common in Down syndrome.'],
  ["A narrowed pylorus from muscle hypertrophy", "Pyloric stenosis causes projectile vomiting without bile at 2 to 6 weeks of age, not failure to pass meconium."]
 ],
 a:4,
 x:'Hirschsprung disease: delayed passage of meconium (more than 48 hours), abdominal distension, bilious vomiting, tight empty rectum with a squirt sign. Biopsy shows no ganglion cells in the submucosal and myenteric plexuses, with thick nerve fibers and increased acetylcholinesterase staining. Associated with RET variants and Down syndrome. Treatment: surgical removal of the aganglionic segment. Complication: enterocolitis.',
 k:'Hirschsprung disease is caused by failure of neural crest cells to migrate to the distal colon, leaving an aganglionic segment that cannot relax; rectal biopsy shows absent ganglion cells.'
},
{
 id:'gi9', s:'Gastrointestinal', d:'Physiology',
 q:'A 5-week-old boy is brought to the emergency department because of 5 days of forceful vomiting after every feed. The vomit is milk without green color, and it sometimes shoots across the room. He seems hungry right after vomiting and wants to feed again. He was born at term and is his parents\' first child. He is formula fed. His mother took erythromycin for a skin infection during the last month of pregnancy. He has had no diarrhea, fever or blood in his vomit. He has been urinating less, with 2 wet diapers in the last day. His growth was normal until this week. He has been formula fed since birth and has not had changes in his formula. His parents are healthy. His mother had normal prenatal care, and he passed meconium on his first day. He has not had a fever or diarrhea, and he has had no rash. Temperature is 36.8°C, pulse is 162/min and respirations are 30/min. He has lost 300 g since his last check. His mucous membranes are dry, and the fontanelle is sunken. Waves of movement can be seen across the upper abdomen after a feed, and a firm, olive-sized mass is felt in the upper abdomen just right of the midline. Ultrasound shows a thick, long pylorus. His laboratory results are shown.',
 labs:[['Sodium','132 mEq/L'], ['Potassium','2.9 mEq/L'], ['Chloride','84 mEq/L'], ['Bicarbonate','36 mEq/L'], ['Venous pH','7.53'], ['Urine chloride','Low'], ['BUN','24 mg/dL'], ['Creatinine','0.5 mg/dL'], ['Glucose','72 mg/dL'], ['Urine pH','5.5 (paradoxical aciduria)']],
 ask:'Which process best explains his low potassium?',
 c:[
  ['Volume loss activates aldosterone, which increases potassium secretion by the kidney', 'Correct. Vomiting stomach acid causes metabolic alkalosis and volume loss. The renin-angiotensin-aldosterone system increases sodium reabsorption in exchange for potassium (and hydrogen) in the collecting duct, so potassium is lost in the urine. Alkalosis also shifts potassium into cells.'],
  ['Potassium is lost directly in large amounts in the vomit', 'Stomach fluid has only modest potassium. Most of the loss is through the kidneys.'],
  ['The pylorus secretes potassium into the stomach', 'The pylorus has no special potassium secretion.'],
  ['Low insulin moves potassium out of cells', 'Low insulin would raise potassium, not lower it.'],
  ['Diarrhea with potassium-rich stool', 'He has no diarrhea.'],
  ["Excess bicarbonate in the urine carries potassium with it", "Bicarbonate in the urine does add to potassium loss, but aldosterone is the main driver of continued potassium loss."]
 ],
 a:0,
 x:'Hypertrophic pyloric stenosis presents at 2–8 weeks with projectile non-bilious vomiting, a palpable olive and visible peristalsis. It is more common in firstborn boys and with erythromycin exposure in early infancy. The classic electrolyte pattern is hypochloremic, hypokalemic metabolic alkalosis with low urine chloride (chloride-responsive). Rehydrate and correct electrolytes before surgical pyloromyotomy.',
 k:'Pyloric stenosis causes hypochloremic, hypokalemic metabolic alkalosis; aldosterone driven by volume loss causes kidney potassium loss.'
},
{
 id:'gi10', s:'Gastrointestinal', d:'Pathology',
 q:'A 27-year-old man comes to the clinic because of 2 days of severe left flank pain that comes in waves and spreads to his groin, with blood in his urine. He has had Crohn disease for 9 years, involving the terminal ileum. Three years ago, 90 cm of his terminal ileum was removed because of a stricture. Since then he has had 4 to 5 loose, greasy stools a day. He takes adalimumab and a vitamin B12 injection monthly. He works as an IT technician, does not smoke and drinks little water. Temperature is 36.9°C, pulse is 98/min and blood pressure is 132/84 mm Hg. He is restless and cannot find a comfortable position. There is tenderness at the left costovertebral angle. A CT scan shows a 5-mm stone in the left ureter and two small stones in the right kidney. Urine shows envelope-shaped crystals.',
 ask:'Which mechanism most likely explains his kidney stones?',
 c:[
  ['Infection with urease-producing bacteria forms struvite stones', 'Struvite (coffin-lid crystals) forms with Proteus infections.'],
  ['Unabsorbed fat binds calcium in the gut, leaving more oxalate free to be absorbed', 'Correct. After ileal resection, bile acids are not reabsorbed, so fat is not absorbed. Fat binds calcium, so calcium cannot bind oxalate; free oxalate is absorbed in the colon and forms calcium oxalate stones (enteric hyperoxaluria). Dehydration from diarrhea adds to the risk.'],
  ['A defect in cystine reabsorption forms cystine stones', 'Cystinuria is inherited and forms hexagonal crystals.'],
  ['Low urine pH from bicarbonate loss forms uric acid stones', 'Uric acid stones are possible with diarrhea, but envelope-shaped crystals are calcium oxalate.'],
  ['High vitamin D from injections increases calcium absorption', 'He receives B12, not vitamin D, and malabsorption usually lowers vitamin D.'],
  ["High uric acid from cell turnover forms uric acid stones", "His stones are calcium oxalate, and cell turnover is not increased."]
 ],
 a:1,
 x:'Terminal ileum disease or resection causes loss of bile acids (fat malabsorption, gallstones from lower bile acid pool), vitamin B12 deficiency, and enteric hyperoxaluria with calcium oxalate stones. Crohn disease features: transmural inflammation, skip lesions, noncaseating granulomas, fistulas and strictures, most often in the terminal ileum.',
 k:'Ileal disease or resection causes fat malabsorption; fat binds calcium, so more oxalate is absorbed in the colon, causing calcium oxalate kidney stones.'
},
{
 id:'gi11', s:'Gastrointestinal', d:'Microbiology',
 q:'A 32-year-old woman comes to the clinic for routine prenatal care at 10 weeks\' gestation in her second pregnancy. She feels well. She was born in Vietnam and moved to the United States at age 20. She does not know her vaccination history. Her mother died of liver cancer at 58. She works as a nail salon owner, does not drink alcohol and has never used injection drugs. She has had one sexual partner, her husband, for 10 years. Temperature is 36.8°C, pulse is 80/min and blood pressure is 112/68 mm Hg. Examination is normal, with no jaundice or enlarged liver or spleen. ALT is 28 U/L. Her hepatitis B results are shown. She asks what this means for her and her baby.',
 ex:[
  {"t":"table","title":"Hepatitis B tests","head":["Test","Result"],"rows":[["HBsAg","Positive"],["Anti-HBs","Negative"],["Anti-HBc IgM","Negative"],["Anti-HBc total","Positive"],["HBeAg","Positive"],["HBV DNA","2.8 × 10⁸ IU/mL"]]}
 ],
 ask:'Which statement about her infection is most accurate?',
 c:[
  ['She should avoid breastfeeding to prevent transmission', 'Breastfeeding is not a significant route if the baby receives vaccine and immune globulin.'],
  ['She had hepatitis B in the past and has cleared it', 'Cleared infection shows anti-HBs and anti-HBc with negative HBsAg.'],
  ['She has chronic hepatitis B with high viral replication, and her newborn should receive hepatitis B vaccine and immune globulin within 12 hours of birth', 'Correct. HBsAg with negative IgM anti-HBc (and total anti-HBc positive) means chronic infection. HBeAg and very high DNA mean high replication and high transmission risk. Antiviral treatment (tenofovir) in the third trimester and vaccine plus immune globulin for the baby greatly lower transmission.'],
  ['She was vaccinated against hepatitis B and is immune', 'Vaccination produces anti-HBs only, with negative HBsAg and anti-HBc.'],
  ['She has acute hepatitis B infection', 'Acute infection would show IgM anti-HBc.'],
  ["She has chronic hepatitis B, and her newborn needs antiviral therapy after birth", "Newborns are protected by vaccine and immune globulin, not antiviral drugs."]
 ],
 a:2,
 x:'Hepatitis B serology: HBsAg means current infection (acute or chronic). Anti-HBs means immunity. IgM anti-HBc means recent infection (also present during the window period when HBsAg has cleared but anti-HBs is not yet detectable). HBeAg means high infectivity. Infection at birth becomes chronic in about 90% of cases, versus about 5% in adults. Chronic infection raises the risk of cirrhosis and hepatocellular carcinoma, even without cirrhosis.',
 k:'HBsAg positive with IgG (not IgM) anti-HBc means chronic hepatitis B; HBeAg indicates high infectivity. Babies of infected mothers need vaccine and immune globulin within 12 hours.'
},
{
 id:'gi12', s:'Gastrointestinal', d:'Pathology',
 q:'A 38-year-old man comes to the clinic because of 4 months of itching all over his body and fatigue. He has noticed his urine is darker and his stools paler. He has had ulcerative colitis for 12 years, controlled with mesalamine. He works as a pharmacist, does not drink alcohol and has never used injection drugs. He has had no fever, abdominal pain or weight loss. He has had two colonoscopies in the past 5 years that showed mild inactive colitis without dysplasia. He takes no herbal products. His itching is worse at night. He has had no recent travel or contact with sick people. He does not take acetaminophen regularly. He has no family history of liver disease. He has lost 1 kg over 4 months. He has no tattoos and has never had a blood transfusion. Temperature is 36.9°C, pulse is 76/min and blood pressure is 124/78 mm Hg. His sclerae are yellow, and there are scratch marks on his arms and legs. The liver edge is palpable and nontender. His laboratory results are shown. Antinuclear and anti-mitochondrial antibodies are negative; perinuclear antineutrophil cytoplasmic antibody (p-ANCA) is positive. Magnetic resonance cholangiography shows alternating narrowed and widened segments in the bile ducts inside and outside the liver, like a string of beads.',
 labs:[['Total bilirubin','3.2 mg/dL (direct 2.6)'], ['Alkaline phosphatase','620 U/L'], ['γ-Glutamyl transferase','480 U/L'], ['AST','68 U/L'], ['ALT','74 U/L'], ['IgG4','Normal'], ['Hemoglobin','13.6 g/dL'], ['Platelets','198,000/mm³'], ['INR','1.1'], ['Albumin','3.8 g/dL'], ['Hepatitis B and C tests','Negative']],
 ask:'He is at greatest risk of which complication?',
 c:[
  ['Hepatitis C infection', 'Not related to sclerosing cholangitis.'],
  ['Gastric adenocarcinoma', 'Not specifically related to sclerosing cholangitis or ulcerative colitis.'],
  ['Iron overload', 'Hemochromatosis causes liver disease, diabetes and skin darkening, with high ferritin, not bile duct strictures.'],
  ['Cholangiocarcinoma', 'Correct. This is primary sclerosing cholangitis, strongly associated with ulcerative colitis. Inflammation and fibrosis of the bile ducts cause strictures. It raises the risk of cholangiocarcinoma, gallbladder cancer and colon cancer.'],
  ['Hepatic encephalopathy from portal vein clots', 'Portal vein thrombosis is not the main danger in this condition.'],
  ["Pancreatic adenocarcinoma", "Chronic pancreatitis raises this risk, but his liver and bile duct disease with colitis points most strongly to bile duct cancer."]
 ],
 a:3,
 x:'Primary sclerosing cholangitis: more common in men, associated with ulcerative colitis in about 70%, cholestatic liver tests, p-ANCA, beaded bile ducts on imaging and onion-skin fibrosis around ducts on biopsy. It progresses to cirrhosis. In contrast, primary biliary cholangitis affects middle-aged women, involves small ducts inside the liver and is associated with anti-mitochondrial antibodies.',
 k:'Primary sclerosing cholangitis (associated with ulcerative colitis, p-ANCA, beaded bile ducts) causes cholestasis and greatly raises the risk of cholangiocarcinoma.'
},
{
 id:'gi13', s:'Gastrointestinal', d:'Physiology',
 q:'A 46-year-old man comes to the clinic because of 6 months of burning upper abdominal pain and 3 months of watery diarrhea. The pain improves with food at first, then returns. He has had two ulcers on endoscopy despite taking omeprazole, including one in the second part of the duodenum, beyond the bulb. Helicobacter pylori testing is negative, and he does not take NSAIDs or aspirin. He has had kidney stones twice. His father had a \'pituitary tumor\'. He works as a carpenter and does not smoke. He has had no vomiting of blood or black stools. He has lost 4 kg. His sister had a \'calcium problem\' that needed neck surgery. He has had no flushing or wheezing. He drinks alcohol rarely and does not use drugs. He has no family history of stomach cancer. He has tried over-the-counter famotidine and bismuth without relief. His appetite is normal, but he avoids large meals because they make the pain worse an hour later. Temperature is 36.8°C, pulse is 82/min and blood pressure is 128/80 mm Hg. There is mild epigastric tenderness. Serum calcium is 11.4 mg/dL. Endoscopy shows large gastric folds and multiple ulcers. His omeprazole is stopped for a week, and tests are performed. Results are shown.',
 ex:[
  {"t":"table","title":"Gastrin tests","head":["Test","Result"],"rows":[["Fasting serum gastrin","1,240 pg/mL (normal under 100)"],["Gastric pH","1.2"],["Serum gastrin 10 minutes after IV secretin","1,620 pg/mL"]]}
 ],
 labs:[['PTH','98 pg/mL (high)'], ['Phosphate','2.3 mg/dL'], ['Prolactin','62 ng/mL (high)'], ['Hemoglobin','12.9 g/dL']],
 ask:'Which statement best explains the response to secretin?',
 c:[
  ['High gastrin is caused by omeprazole', 'PPIs raise gastrin, but they were stopped for a week, and the stomach pH is very low, which would suppress normal gastrin.'],
  ['The tumor makes secretin', 'Gastrinomas make gastrin; secretin is used to test them.'],
  ['Secretin stimulates acid release from parietal cells', 'Secretin reduces acid; its main role is to release bicarbonate from the pancreas.'],
  ['High gastrin is caused by atrophic gastritis', 'In atrophic gastritis, gastrin is high because acid is absent; his stomach pH is very low.'],
  ['Secretin stimulates gastrin release from tumor cells, whereas it normally inhibits gastrin release from G cells', 'Correct. This is Zollinger-Ellison syndrome from a gastrinoma. Normal G cells are suppressed by secretin, but gastrinoma cells release more gastrin. Very high gastrin with acid in the stomach confirms it. With high calcium and a family history of pituitary tumor, MEN1 is likely.'],
  ["The tumor is in the gastric antrum and makes somatostatin", "Somatostatin tumors lower gastric acid and cause gallstones and diabetes, not ulcers with very high gastrin."]
 ],
 a:4,
 x:'Gastrinomas are usually in the duodenum or pancreas (the gastrinoma triangle). Clues: multiple or unusual ulcers, ulcers that do not heal with PPIs, diarrhea (acid inactivates pancreatic enzymes and damages the gut lining) and thick gastric folds. MEN1 (menin variant): parathyroid hyperplasia, pancreatic and duodenal tumors (gastrinoma, insulinoma), and pituitary tumors.',
 k:'Zollinger-Ellison syndrome: gastrinoma causes refractory or unusual ulcers and diarrhea; gastrin rises paradoxically after secretin. Check for MEN1 (high calcium, pituitary tumor).'
},
{
 id:'gi14', s:'Gastrointestinal', d:'Pathology',
 q:'A 66-year-old man comes to the clinic because of 4 months of fatigue and shortness of breath when climbing stairs. He has not seen blood in his stool, and his bowel habits are unchanged. He has had no abdominal pain. He has lost 3 kg. He has never had a colonoscopy. He works as a retired mail carrier and eats red meat most days. He smokes a pack a day. He takes no aspirin or NSAIDs. His brother had colon cancer at 70. He has had mild tiredness and has fallen asleep at his grandson\'s ball games. He has not had night sweats. He had a polyp removed 15 years ago during a sigmoidoscopy but was not told the result. He has not had any change in his appetite. He takes amlodipine for hypertension. His last cholesterol test was normal. He does not take aspirin, warfarin or other blood thinners. His wife says he looks pale. Temperature is 36.8°C, pulse is 96/min and blood pressure is 128/76 mm Hg. He is pale. A vague, firm mass is felt in the right lower abdomen. A stool test for blood is positive. Hemoglobin is 8.6 g/dL, mean corpuscular volume is 70 fL and ferritin is 6 ng/mL. Colonoscopy shows a large, bulky mass in the cecum that bleeds easily. Biopsy shows adenocarcinoma. Tumor testing shows loss of APC function and an activating KRAS variant, with normal mismatch repair proteins.',
 labs:[['White cells','8,200/mm³'], ['Platelets','448,000/mm³'], ['CEA','12 ng/mL (high)'], ['Albumin','3.4 g/dL'], ['Liver tests','Normal']],
 ask:'Which sequence of events most likely led to this cancer?',
 c:[
  ['Loss of APC, then KRAS activation in an adenoma, then loss of TP53', 'Correct. Most colon cancers follow the adenoma-carcinoma (chromosomal instability) pathway: loss of APC allows a small adenoma to form, KRAS activation helps it grow, and loss of TP53 leads to invasive cancer.'],
  ['Mismatch repair defect, then many unrepaired mutations', 'This is the microsatellite instability pathway (Lynch syndrome or sporadic MLH1 silencing), but his mismatch repair proteins are normal.'],
  ['Inflammation from ulcerative colitis causing flat dysplasia', 'He has no inflammatory bowel disease.'],
  ['A germline variant in STK11 leading to hamartomas', 'Peutz-Jeghers syndrome causes hamartomatous polyps and mucocutaneous pigmentation.'],
  ['A germline TP53 variant causing many early cancers', 'Li-Fraumeni syndrome causes a wide range of cancers at young ages.'],
  ["Hypermethylation of the MLH1 promoter in a serrated polyp", "The serrated pathway also leads to cancer, mainly on the right side, but this left-sided cancer in an adenoma fits the classic sequence."]
 ],
 a:0,
 x:'Right-sided colon cancers often present with iron deficiency anemia from slow, hidden bleeding, while left-sided cancers cause changes in bowel habits, obstruction and blood in the stool. Iron deficiency anemia in an older man or a postmenopausal woman needs evaluation of the colon. Streptococcus gallolyticus (bovis) bacteremia and endocarditis are associated with colon cancer.',
 k:'Most colon cancers follow the adenoma-carcinoma sequence (APC loss, then KRAS activation, then TP53 loss); right-sided cancers often present with iron deficiency anemia.'
},
{
 id:'gi15', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 22-year-old man comes to the clinic because his friends noticed that his eyes were yellow after he fasted for a religious holiday. He felt fine apart from mild tiredness. The yellowing went away after he resumed eating, but he says it also happened once before when he had the flu. He has no abdominal pain, dark urine or pale stools. He takes no medications or supplements and does not drink alcohol. He works as a college student. His brother had a similar episode. Temperature is 36.8°C, pulse is 70/min and blood pressure is 118/72 mm Hg. His sclerae are slightly yellow today, as he has not eaten since yesterday. The liver and spleen are normal in size. His laboratory results are shown.',
 labs:[['Total bilirubin','3.0 mg/dL'], ['Direct bilirubin','0.2 mg/dL'], ['AST','22 U/L'], ['ALT','18 U/L'], ['Alkaline phosphatase','74 U/L'], ['Hemoglobin','15.1 g/dL'], ['Reticulocyte count','1%'], ['LDH and haptoglobin','Normal']],
 ask:'Which is the most likely cause?',
 c:[
  ['Hemolysis of red cells', 'His hemoglobin, reticulocytes, LDH and haptoglobin are normal.'],
  ['Mildly reduced activity of UDP-glucuronosyltransferase', 'Correct. Gilbert syndrome is a common, harmless condition with reduced UGT1A1 activity. Unconjugated bilirubin rises mildly during fasting, stress, illness or exercise. Liver tests and blood counts are otherwise normal.'],
  ['Defective excretion of conjugated bilirubin into bile', 'Dubin-Johnson syndrome raises conjugated (direct) bilirubin and gives the liver a dark color.'],
  ['Blockage of the bile duct by a gallstone', 'Would raise conjugated bilirubin and alkaline phosphatase and often cause pain.'],
  ['Complete absence of UDP-glucuronosyltransferase', 'Crigler-Najjar type 1 causes severe jaundice and kernicterus in newborns.'],
  ["Rotor syndrome", "Rotor syndrome raises conjugated bilirubin, not unconjugated bilirubin, and is not triggered by fasting."]
 ],
 a:1,
 x:'Bilirubin from heme breakdown is unconjugated and carried by albumin to the liver, where UGT1A1 conjugates it. Conjugated bilirubin is excreted into bile. Unconjugated hyperbilirubinemia: hemolysis, Gilbert syndrome, Crigler-Najjar syndrome, newborn jaundice. Conjugated hyperbilirubinemia: Dubin-Johnson and Rotor syndromes, biliary obstruction, hepatitis. Gilbert syndrome needs no treatment.',
 k:'Gilbert syndrome (mildly reduced UGT1A1) causes mild unconjugated hyperbilirubinemia during fasting, illness or stress, with otherwise normal liver tests and no hemolysis.'
},
{
 id:'gi16', s:'Gastrointestinal', d:'Microbiology',
 q:'A 74-year-old woman in a rehabilitation facility develops 8 to 10 watery stools a day with lower abdominal cramps and fever. She was admitted 3 weeks ago after a hip fracture repair and received clindamycin for a wound infection 10 days ago. She also takes omeprazole for reflux, which was started in the hospital. She has hypertension and osteoporosis. She has had no bloody stools or vomiting. Temperature is 38.4°C, pulse is 104/min and blood pressure is 112/70 mm Hg. The abdomen is mildly distended and tender in the lower quadrants, without rebound. Bowel sounds are active. White cells are 22,000/mm³, and creatinine is 1.6 mg/dL (it was 0.9 at admission). A stool test detects toxin genes of a gram-positive, spore-forming anaerobic rod. Colonoscopy, if done, would show yellow-white plaques on the colon lining.',
 ex:[
  {"t":"img","title":"Colonoscopy in a similar patient","src":"images/pseudomembranous-colitis.jpg","alt":"Colonoscopy view of red, inflamed colon lining covered with many raised yellow-white plaques.","credit":"Samir, <a href=\"https://creativecommons.org/licenses/by/3.0\" target=\"_blank\" rel=\"noopener\">CC BY 3.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Pseudomembranous_colitis_1.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 ask:'Which treatment is most appropriate?',
 c:[
  ['Loperamide alone', 'Slowing the gut may worsen toxin damage, and it does not treat the infection.'],
  ['Intravenous vancomycin', 'IV vancomycin does not reach the colon lumen well.'],
  ['Oral vancomycin or fidaxomicin', 'Correct. This is Clostridioides difficile infection. Oral vancomycin stays in the gut and works where the bacteria are. Fidaxomicin is an alternative with fewer recurrences. Stop the triggering antibiotic and review PPI use if possible.'],
  ['Oral clindamycin', 'Clindamycin is one of the antibiotics most likely to cause this infection.'],
  ['Alcohol-based hand sanitizer for staff as the main measure', 'Alcohol does not kill C. difficile spores; staff should wash hands with soap and water and use contact precautions.'],
  ["Oral metronidazole as first-line for a severe case", "Metronidazole is no longer first choice and is less effective in severe disease."]
 ],
 a:2,
 x:'C. difficile toxins A and B damage the colon lining, causing pseudomembranous colitis. Risk factors: antibiotics (clindamycin, fluoroquinolones, cephalosporins, penicillins), hospitalization, older age and acid suppression. A white count over 15,000 or creatinine over 1.5 mg/dL means severe disease. Fulminant disease (shock, ileus, toxic megacolon) needs oral vancomycin plus IV metronidazole and possibly surgery. Recurrent cases may need fecal microbiota transplantation.',
 k:'C. difficile infection after antibiotics causes watery diarrhea and pseudomembranes; treat with oral vancomycin or fidaxomicin, and use soap and water because alcohol does not kill spores.'
},
{
 id:'gi17', s:'Gastrointestinal', d:'Anatomy',
 q:'A 58-year-old man is brought to the emergency department after vomiting bright red blood and clots twice in the past hour and passing a black, sticky stool. For 2 months he has had burning upper abdominal pain that improves with meals but returns 2–3 hours later and wakes him at night. He takes ibuprofen several times a day for knee osteoarthritis. He works as a carpenter, smokes a pack a day and drinks two beers a day. He has no liver disease. Temperature is 36.7°C, pulse is 122/min and blood pressure is 88/56 mm Hg. He is pale and sweaty. There is mild epigastric tenderness. There are no spider angiomas or an enlarged spleen. Hemoglobin is 7.4 g/dL. After IV fluids and blood, an urgent endoscopy shows a deep ulcer on the back wall of the first part of the duodenum, with a visible vessel spurting blood at its base. Helicobacter pylori testing is positive.',
 ask:'Which artery is most likely bleeding?',
 c:[
  ['Left gastric artery', 'Runs along the lesser curvature of the stomach; it bleeds from ulcers on the lesser curve of the stomach.'],
  ['Superior mesenteric artery', 'Supplies the bowel from the distal duodenum onward and is not behind the duodenal bulb.'],
  ['Splenic artery', 'Runs along the upper edge of the pancreas, not behind the duodenal bulb.'],
  ['Gastroduodenal artery', 'Correct. The gastroduodenal artery runs behind the first part of the duodenum. Ulcers on the back wall of the duodenal bulb can erode into it and cause major bleeding.'],
  ['Short gastric arteries', 'Supply the upper greater curvature of the stomach; they are not near the duodenum.'],
  ["Right gastroepiploic artery", "This artery runs along the greater curvature of the stomach and is not behind the duodenal bulb."]
 ],
 a:3,
 x:'Ulcer location predicts the bleeding vessel: posterior duodenal bulb, gastroduodenal artery; lesser curvature of the stomach, left gastric artery. Anterior duodenal ulcers are more likely to perforate (free air under the diaphragm). Duodenal ulcer pain improves with food; gastric ulcer pain often worsens with food. Main causes: H. pylori and NSAIDs.',
 k:'Posterior duodenal ulcers can erode into the gastroduodenal artery and cause severe bleeding; anterior duodenal ulcers tend to perforate.'
},
{
 id:'gi18', s:'Gastrointestinal', d:'Anatomy',
 q:'A 2-year-old boy is brought to the emergency department because he passed a large amount of dark red, painless stool this morning, and again an hour ago. He has otherwise been well, with no vomiting, abdominal pain or fever. He was born at term and has had no medical problems. He takes no medications and has not eaten anything red. His vaccinations are up to date. Temperature is 36.9°C, pulse is 142/min and blood pressure is 86/50 mm Hg. He is pale but playful. The abdomen is soft, nontender and not distended. There is maroon stool in the diaper. Hemoglobin is 7.8 g/dL. Upper endoscopy and colonoscopy are normal. A nuclear scan with technetium-99m pertechnetate shows a spot of uptake in the right lower abdomen in addition to the stomach.',
 ask:'This structure is a remnant of which embryonic structure, and why does it bleed?',
 c:[
  ['The ductus arteriosus; it contains muscle', 'Becomes the ligamentum arteriosum and is unrelated to the bowel.'],
  ['The ductus venosus; it contains venous tissue', 'The ductus venosus becomes the ligamentum venosum in the liver.'],
  ['The urachus; it contains bladder tissue', 'A patent urachus connects the bladder to the umbilicus and leaks urine.'],
  ['The allantois; it contains pancreatic tissue', 'The allantois becomes the urachus. Pancreatic tissue can occur in a Meckel diverticulum but does not take up pertechnetate.'],
  ['The vitelline (omphalomesenteric) duct; it contains acid-secreting gastric tissue that ulcerates nearby small bowel', 'Correct. Meckel diverticulum is a true diverticulum from failed closure of the vitelline duct. Pertechnetate is taken up by gastric mucosa. Acid from gastric tissue in the diverticulum ulcerates the neighboring ileum, causing painless bleeding.'],
  ["The vitelline duct; it contains pancreatic tissue that releases enzymes", "Some remnants hold pancreatic tissue, but painless bleeding comes from acid made by gastric tissue."]
 ],
 a:4,
 x:'Meckel diverticulum rule of 2s: about 2% of people, about 2 feet from the ileocecal valve, about 2 inches long, may contain 2 types of tissue (gastric, pancreatic), and often causes symptoms by age 2. It can cause painless bleeding, intussusception, volvulus or diverticulitis that mimics appendicitis. It is a true diverticulum (all layers of the bowel wall).',
 k:'Meckel diverticulum comes from a persistent vitelline duct; ectopic gastric mucosa causes painless rectal bleeding in young children and shows on a pertechnetate scan.'
},
{
 id:'hm10', s:'Heme & onc', d:'Pharmacology',
 q:'A 16-year-old boy with sickle cell disease comes to the clinic for a follow-up visit after his third hospital admission this year for severe pain crises in his back and legs. Last year he had acute chest syndrome, with fever, chest pain and a new lung infiltrate, and needed a blood transfusion. He misses school often. He takes folic acid and penicillin was stopped at age 5. His vaccinations are up to date, including pneumococcal vaccines. He plays the trumpet in the school band. Temperature is 36.9°C, pulse is 84/min and blood pressure is 112/68 mm Hg. His sclerae are slightly yellow. The spleen is not palpable. Hemoglobin is 7.9 g/dL, reticulocytes are 11% and hemoglobin F is 4%. His hematologist recommends a daily oral drug to reduce the number of crises.',
 ask:'The recommended drug reduces crises mainly by which mechanism?',
 c:[
  ['Increasing production of fetal hemoglobin, which does not polymerize with sickle hemoglobin', 'Correct. Hydroxyurea raises hemoglobin F. HbF has γ chains instead of β chains, so it does not take part in HbS polymerization and dilutes HbS inside red cells. It reduces pain crises, acute chest syndrome and transfusions.'],
  ['Inhibiting platelet aggregation', 'Antiplatelet drugs have not been shown to reduce sickle cell crises.'],
  ['Increasing red cell production by stimulating erythropoietin receptors', 'Erythropoietin does not reduce sickling and is not standard treatment.'],
  ['Chelating excess iron from transfusions', 'Iron chelators (deferasirox) treat iron overload but do not prevent crises.'],
  ['Correcting the glutamate-to-valine substitution in the β chain', 'Gene therapies are being developed, but hydroxyurea does not change the gene.'],
  ["Blocking P-selectin on endothelium", "Crizanlizumab works this way and reduces crises, but it is not hydroxyurea's mechanism."]
 ],
 a:0,
 x:'Sickle cell disease: a point variant in the β-globin gene replaces glutamate with valine at position 6. Deoxygenated HbS polymerizes, causing sickling, hemolysis and blocked vessels. Complications: pain crises, acute chest syndrome, stroke, splenic loss of function (infections with encapsulated bacteria), aplastic crisis with parvovirus B19, priapism, avascular necrosis and kidney papillary necrosis. Hydroxyurea also lowers neutrophils, which may reduce inflammation.',
 k:'Hydroxyurea increases fetal hemoglobin, which does not polymerize with HbS, reducing pain crises and acute chest syndrome in sickle cell disease.'
},
{
 id:'hm11', s:'Heme & onc', d:'Genetics',
 q:'A 52-year-old woman comes to the clinic because of 3 months of fatigue, night sweats and a feeling of fullness in her left upper abdomen after small meals. She has lost 4 kg. She has had no fevers, bleeding or infections. She works as an accountant, does not smoke and drinks alcohol occasionally. Temperature is 37.0°C, pulse is 88/min and blood pressure is 124/76 mm Hg. The spleen is firm and palpable 10 cm below the left costal margin. There are no enlarged lymph nodes. Her blood count and smear findings are shown. Leukocyte alkaline phosphatase is low. A bone marrow biopsy is very cellular with increased myeloid cells and 3% blasts.',
 labs:[['White cells','168,000/mm³'], ['Differential','Neutrophils, bands, metamyelocytes, myelocytes; 2% blasts; basophils 6%; eosinophils 4%'], ['Hemoglobin','10.6 g/dL'], ['Platelets','520,000/mm³'], ['Uric acid','8.4 mg/dL']],
 ask:'The most effective treatment targets the product of which genetic abnormality?',
 c:[
  ['A fusion of PML on chromosome 15 with RARA on chromosome 17', 'Causes acute promyelocytic leukemia, treated with all-trans retinoic acid.'],
  ['A fusion of the BCR gene on chromosome 22 with the ABL1 gene on chromosome 9', 'Correct. This is chronic myeloid leukemia. The t(9;22) translocation (Philadelphia chromosome) creates BCR-ABL1, a tyrosine kinase that is always on. Imatinib and other tyrosine kinase inhibitors block it.'],
  ['A translocation of BCL2 to the immunoglobulin heavy chain gene', 't(14;18) causes follicular lymphoma.'],
  ['A translocation of MYC to the immunoglobulin heavy chain gene', 't(8;14) causes Burkitt lymphoma.'],
  ['A JAK2 V617F point variant', 'Common in polycythemia vera, essential thrombocythemia and myelofibrosis. These have high leukocyte alkaline phosphatase or different blood counts.'],
  ["A fusion of ETV6 with RUNX1", "This fusion occurs in childhood acute lymphoblastic leukemia, not in a disease with high white counts and basophils in an older adult."]
 ],
 a:1,
 x:'Chronic myeloid leukemia: very high white count with cells at all stages of maturity, basophilia, splenomegaly, low leukocyte alkaline phosphatase (unlike a leukemoid reaction). Untreated, it progresses to a blast crisis that behaves like acute leukemia. Tyrosine kinase inhibitors (imatinib, dasatinib, nilotinib) have made it a chronic, manageable disease.',
 k:'Chronic myeloid leukemia is driven by the BCR-ABL1 fusion from t(9;22) (Philadelphia chromosome), a constantly active tyrosine kinase that imatinib inhibits.'
},
{
 id:'hm12', s:'Heme & onc', d:'Pathology',
 q:'A 23-year-old woman comes to the clinic because of a painless lump in her neck that she noticed 2 months ago. She has had drenching night sweats, fevers that come and go, and has lost 5 kg. She says her neck lump aches after she drinks alcohol. She has had itching all over her body. She is a graduate student and takes no medications. She had infectious mononucleosis at age 16. Temperature is 38.1°C, pulse is 92/min and blood pressure is 114/70 mm Hg. There is a firm, rubbery, nontender 3-cm lymph node above the left collarbone and several smaller nodes in the neck. The liver and spleen are not enlarged. Chest x-ray shows a widened mediastinum. A lymph node biopsy shows bands of fibrous tissue dividing the node into nodules, with many lymphocytes, eosinophils and plasma cells and a few large cells with two mirror-image nuclei with prominent nucleoli.',
 ex:[
  {"t":"img","title":"Lymph node biopsy (H&E stain)","src":"images/reed-sternberg-cell.jpg","alt":"Lymph node tissue with many small lymphocytes surrounding a large cell with two mirror-image nuclei and prominent nucleoli.","credit":"Ed Uthman, MD, <a href=\"https://creativecommons.org/licenses/by-sa/2.0\" target=\"_blank\" rel=\"noopener\">CC BY-SA 2.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Hodgkin_Disease%2C_Reed-Sternberg_Cell.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 ask:'The large cells are most likely positive for which markers?',
 c:[
  ['CD3 and CD4', 'T-cell markers; Reed-Sternberg cells are derived from B cells but usually lose B- and T-cell markers.'],
  ['CD20 and BCL-6 with a starry-sky pattern', 'Burkitt lymphoma has a starry-sky pattern; it is CD20 positive.'],
  ['CD15 and CD30', 'Correct. These are Reed-Sternberg cells of classic Hodgkin lymphoma. The description fits the nodular sclerosis type, the most common, often in young women with a mediastinal mass.'],
  ['CD34 and myeloperoxidase', 'Markers of myeloid blasts in acute myeloid leukemia.'],
  ['CD5 and CD23', 'Typical of chronic lymphocytic leukemia or small lymphocytic lymphoma.'],
  ["CD10 and BCL-2", "These markers point to follicular lymphoma, which shows small cleaved cells in follicles, not large owl-eyed cells in an inflammatory background."]
 ],
 a:2,
 x:'Classic Hodgkin lymphoma: young adults and older adults (bimodal), contiguous lymph node spread, B symptoms (fever, night sweats, weight loss), pain after alcohol, itching. Reed-Sternberg cells are few, surrounded by many reactive inflammatory cells. EBV is linked to the mixed cellularity type. Treatment is very effective (chemotherapy with or without radiation), but long-term risks include second cancers and heart disease.',
 k:'Classic Hodgkin lymphoma shows Reed-Sternberg cells (CD15+, CD30+) among reactive cells; nodular sclerosis is the most common type, often with a mediastinal mass in young women.'
},
{
 id:'hm13', s:'Heme & onc', d:'Pathology',
 q:'A 9-year-old boy is brought to the clinic because of 3 days of tiredness, pale skin and yellow eyes after a cold. He has had two similar episodes before. His father had his spleen removed as a teenager and had gallstones at age 30. The boy plays soccer and takes no medications. His vaccinations are up to date. Temperature is 37.4°C, pulse is 112/min and blood pressure is 102/64 mm Hg. He is pale with yellow sclerae. The spleen tip is palpable 3 cm below the left costal margin. His laboratory results are shown. A peripheral smear shows many small, round red cells without the central pale area.',
 ex:[
  {"t":"img","title":"Peripheral blood smear","src":"images/spherocytes-smear.jpg","alt":"Blood smear with many small, round red cells that lack the normal central pale area.","credit":"Joan-Lluis Vives-Corrons, Elena Krishnevskaya, <a href=\"https://creativecommons.org/licenses/by/4.0\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Peripheral_blood_smear_stained_with_MGG_from_a_patient_with_hereditary_spherocytosis.png\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 labs:[['Hemoglobin','8.4 g/dL'], ['Mean corpuscular volume','82 fL'], ['Mean corpuscular hemoglobin concentration','38 g/dL (high)'], ['Reticulocytes','9%'], ['Indirect bilirubin','3.2 mg/dL'], ['Direct antiglobulin (Coombs) test','Negative'], ['Eosin-5-maleimide binding by flow cytometry','Reduced']],
 ask:'The underlying defect most likely involves which component of the red cell?',
 c:[
  ['The β-globin chain of hemoglobin', 'Variants in β-globin cause sickle cell disease or β-thalassemia, not spherocytes.'],
  ['Glucose-6-phosphate dehydrogenase', 'Causes episodic hemolysis with bite cells and Heinz bodies after oxidant stress.'],
  ['Antibodies coating the red cell surface', 'Autoimmune hemolytic anemia also causes spherocytes but has a positive Coombs test.'],
  ['Proteins that anchor the membrane to the cytoskeleton, such as ankyrin or spectrin', 'Correct. This is hereditary spherocytosis, usually autosomal dominant. Defective membrane-cytoskeleton links lead to loss of membrane, so cells become spheres. They are trapped and destroyed in the spleen.'],
  ['CD55 and CD59 anchored by GPI', 'Their loss in paroxysmal nocturnal hemoglobinuria causes complement-mediated hemolysis in the blood vessels.'],
  ["Band 3 protein linked to hemoglobin precipitation", "Band 3 problems can cause spherocytosis, but hemoglobin precipitates (Heinz bodies) come from oxidative damage, not from this disease."]
 ],
 a:3,
 x:'Hereditary spherocytosis: anemia, jaundice, splenomegaly, gallstones (pigment), high MCHC, spherocytes, negative Coombs test and increased osmotic fragility (or reduced eosin-5-maleimide binding). Parvovirus B19 can cause an aplastic crisis. Splenectomy improves anemia but increases risk of infections with encapsulated bacteria; vaccinate before surgery.',
 k:'Hereditary spherocytosis comes from defects in ankyrin, spectrin or band 3, giving spherocytes, high MCHC, Coombs-negative hemolysis and splenomegaly.'
},
{
 id:'hm14', s:'Heme & onc', d:'Pharmacology',
 q:'A 38-year-old man comes to the emergency department because of 1 week of easy bruising, bleeding gums and fatigue. Today he had a nosebleed that would not stop for an hour. He has had no fevers. He works as a chef and takes no medications. Temperature is 37.2°C, pulse is 106/min and blood pressure is 122/74 mm Hg. He is pale with bruises on his arms and legs and oozing from his gums. The liver and spleen are not enlarged. His laboratory results are shown. The bone marrow is filled with abnormal promyelocytes with heavy granules and many needle-shaped crystals (Auer rods), some in bundles. Genetic testing confirms a translocation between chromosomes 15 and 17.',
 ex:[
  {"t":"img","title":"Bone marrow smear","src":"images/promyelocyte-auer-rods.jpg","alt":"Abnormal promyelocytes with heavy purple granules; one cell contains bundles of needle-shaped Auer rods.","credit":"The Armed Forces Institute of Pathology (AFIP), <a href=\"https://creativecommons.org/publicdomain/mark/1.0/\" target=\"_blank\" rel=\"noopener\">Public domain</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:Faggot_cell_in_AML-M3.jpg\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 labs:[['White cells','3,800/mm³ with abnormal promyelocytes'], ['Hemoglobin','8.2 g/dL'], ['Platelets','18,000/mm³'], ['PT','19 seconds (normal 11–13)'], ['Fibrinogen','82 mg/dL (low)'], ['D-dimer','Very high']],
 ask:'Which drug should be started urgently, and how does it work?',
 c:[
  ['Heparin alone to stop the DIC', 'Heparin is not the main treatment; correcting the leukemia is.'],
  ['Hydroxyurea to lower the white count', 'Not the urgent treatment; the white count is not high.'],
  ['Imatinib, which blocks a tyrosine kinase', 'Used for chronic myeloid leukemia (BCR-ABL1).'],
  ['Rituximab, which targets CD20 on B cells', 'Used for B-cell lymphomas and leukemias; promyelocytes are myeloid cells.'],
  ['All-trans retinoic acid, which allows the abnormal promyelocytes to mature', 'Correct. This is acute promyelocytic leukemia. The PML-RARA fusion blocks maturation of promyelocytes. ATRA overcomes the block so the cells mature into neutrophils. It also rapidly improves the life-threatening coagulopathy (DIC). Arsenic trioxide is combined with it.'],
  ["Arsenic trioxide alone as the only treatment", "Arsenic trioxide also treats this leukemia, but retinoic acid should be started urgently as soon as it is suspected, often together with arsenic."]
 ],
 a:4,
 x:'Acute promyelocytic leukemia (AML with t(15;17)) presents with DIC and bleeding, from tissue factor and other substances released by promyelocyte granules. It is a medical emergency, but with ATRA and arsenic it has one of the best cure rates among leukemias. Watch for differentiation syndrome (fever, breathing trouble, fluid buildup) after starting treatment.',
 k:'Acute promyelocytic leukemia (t(15;17), PML-RARA) presents with DIC; all-trans retinoic acid and arsenic trioxide allow promyelocytes to mature and should be started urgently.'
},
{
 id:'im8', s:'Immunology', d:'Immunology',
 q:'A 24-year-old woman comes to the clinic because of repeated episodes of swelling of her face, hands and feet since her teens. The swellings are not itchy, have no hives, last 2 to 4 days and go away on their own. Some episodes follow minor trauma, such as dental work. She has had three episodes of severe crampy abdominal pain with vomiting that resolved after 2 days; one led to an operation in which the surgeon found only swollen bowel. Antihistamines and steroids do not help. Her father had similar swellings, and her paternal aunt died of throat swelling. She started an oral contraceptive 6 months ago, and attacks have become more frequent. She works as a graphic designer. Vital signs and examination are normal today. C4 level is low, and C1 esterase inhibitor function is 18% of normal.',
 ask:'Excess of which mediator causes her swelling?',
 c:[
  ['Bradykinin', 'Correct. This is hereditary angioedema (autosomal dominant C1 esterase inhibitor deficiency). Without C1 inhibitor, kallikrein is not controlled and makes too much bradykinin, which makes blood vessels leak. Since histamine is not the cause, there are no hives and antihistamines do not help.'],
  ['Leukotriene C4', 'Leukotrienes cause bronchospasm and are involved in aspirin-exacerbated respiratory disease.'],
  ['C5a', 'C5a draws neutrophils and degranulates mast cells, but swelling in this condition is driven by bradykinin.'],
  ['Histamine', 'Histamine-driven swelling (allergic angioedema) comes with hives and itching and responds to antihistamines and epinephrine.'],
  ['Interleukin-5', 'Drives eosinophil production.'],
  ["Prostaglandin E2", "Prostaglandins cause fever and pain but not attacks of swelling without itching or hives."]
 ],
 a:0,
 x:'Hereditary angioedema: recurrent nonpitting swelling without hives, abdominal attacks and potentially fatal throat swelling. Triggers: trauma, stress, estrogen. Low C4 even between attacks. Treatment of attacks: C1 inhibitor concentrate, icatibant (bradykinin B2 receptor blocker) or ecallantide (kallikrein inhibitor). ACE inhibitors cause angioedema by the same mediator (ACE breaks down bradykinin) and should be avoided.',
 k:'Hereditary angioedema (C1 esterase inhibitor deficiency) causes bradykinin-mediated swelling without hives and low C4; ACE inhibitors and estrogen can worsen it.'
},
{
 id:'im9', s:'Immunology', d:'Immunology',
 q:'A 34-year-old woman receives a red cell transfusion after heavy bleeding during a cesarean delivery. Within 5 minutes of starting the transfusion she becomes flushed, wheezes and feels faint. She has had frequent sinus infections and two episodes of giardia diarrhea. She has celiac disease. She has never had a transfusion before. Temperature is 37.0°C, pulse is 132/min, respirations are 28/min, blood pressure is 74/40 mm Hg and oxygen saturation is 88% on room air. There are hives on her chest and swelling of her lips. Wheezes are heard throughout both lungs. The transfusion is stopped, and she is treated with epinephrine and recovers. Blood typing and crossmatch are confirmed correct, the direct antiglobulin test is negative, and there is no hemolysis.',
 ask:'Which finding would most likely explain this reaction?',
 c:[
  ['Antibodies against donor white cell HLA antigens', 'Cause febrile non-hemolytic reactions, with fever and chills but not anaphylaxis.'],
  ['Undetectable serum IgA with anti-IgA antibodies', 'Correct. People with selective IgA deficiency can make antibodies against IgA. When they receive blood products containing IgA, anaphylaxis follows. Her repeated sinus infections, giardiasis and celiac disease fit IgA deficiency. Future transfusions should use washed products or blood from IgA-deficient donors.'],
  ['Antibodies in donor plasma against her white cells', 'Cause transfusion-related acute lung injury, with breathing trouble and fever but not hives or wheezing.'],
  ['Bacteria contaminating the blood product', 'Cause fever and septic shock, usually from platelets stored at room temperature.'],
  ['Antibodies against donor ABO antigens', 'Would cause acute hemolysis with fever, back pain, and a positive Coombs test, which did not happen.'],
  ["Antibodies against donor platelet antigens", "Antibodies against platelet antigens cause post-transfusion purpura days later, not shock within minutes."]
 ],
 a:1,
 x:'Selective IgA deficiency is the most common primary immunodeficiency. Most people have no symptoms, but some have sinus and lung infections, giardiasis, autoimmune disease (celiac disease) and anaphylaxis to blood products. Other transfusion reactions: acute hemolytic (ABO mismatch), febrile non-hemolytic (cytokines), allergic (hives), transfusion-related acute lung injury, transfusion-associated circulatory overload and delayed hemolytic reaction.',
 k:'Anaphylaxis during transfusion suggests IgA deficiency with anti-IgA antibodies; use washed products or IgA-deficient donor blood in the future.'
},
{
 id:'im10', s:'Immunology', d:'Immunology',
 q:'A 27-year-old woman at 28 weeks\' gestation in her second pregnancy comes to the clinic for a routine visit. Her blood type is O, Rh(D) negative. Her first child, born 3 years ago, was Rh(D) positive. She did not receive any injections during or after that pregnancy because she gave birth at home in a rural area. Her current partner is the same as the father of her first child; his blood type is A, Rh(D) positive. She feels well and has felt the baby move normally. She works as a teacher. Vital signs and examination are normal. An antibody screen is positive for anti-D at a titer of 1:64. Doppler ultrasound shows a high peak blood flow speed in the fetal middle cerebral artery, and there is fluid in the fetal abdomen.',
 ask:'What is the mechanism of the fetal disease?',
 c:[
  ['Antibodies against blood group A cause severe hemolysis', 'ABO incompatibility (mother O, baby A) is usually mild, because A and B antigens are weak on fetal red cells and naturally occurring anti-A is mainly IgM.'],
  ['Maternal IgM against Rh(D) crosses the placenta', 'IgM is too large to cross the placenta.'],
  ['Maternal IgG against Rh(D) crosses the placenta and causes destruction of fetal red cells', 'Correct. This is hemolytic disease of the fetus and newborn. During her first delivery, fetal Rh(D)-positive cells entered her circulation and she made anti-D. IgG crosses the placenta, coating fetal red cells and causing hemolysis, severe anemia and hydrops.'],
  ['Fetal antibodies attack maternal red cells', 'The fetus does not make antibodies against the mother.'],
  ['Maternal T cells destroy fetal red cells', 'Hemolysis here is caused by antibodies, not T cells.'],
  ["Maternal IgG against Kell antigens suppressing fetal red cell production", "Anti-Kell antibodies can cause fetal anemia, but this mother is Rh negative after an Rh-positive pregnancy without prophylaxis."]
 ],
 a:2,
 x:'Prevention: give Rh(D) immune globulin to Rh-negative mothers at about 28 weeks and within 72 hours after the birth of an Rh-positive baby, and after any event that may mix fetal and maternal blood (miscarriage, procedures, trauma). It clears fetal cells before the mother\'s immune system responds. Once she has made anti-D, the immune globulin no longer helps. Severe fetal anemia may need transfusion in the womb.',
 k:'Rh hemolytic disease occurs when an Rh-negative mother makes IgG anti-D that crosses the placenta in later pregnancies; Rh(D) immune globulin prevents her from becoming sensitized.'
},
{
 id:'im11', s:'Immunology', d:'Immunology',
 q:'A 5-month-old girl is brought to the clinic because of chronic diarrhea, poor weight gain and a persistent white coating in her mouth that has not responded to treatment. She has had two episodes of pneumonia; the last was caused by Pneumocystis jirovecii. Her parents are first cousins. A brother died at 6 months of a severe infection. She received a rotavirus vaccine at 2 and 4 months, and her diarrhea started soon after. Temperature is 37.9°C, pulse is 148/min and respirations are 44/min. Weight is below the 3rd percentile. There is white plaque on her tongue and inner cheeks. The tonsils cannot be seen, and no lymph nodes can be felt. Chest x-ray shows no thymic shadow. Laboratory results show a total lymphocyte count of 280/mm³ with very low T, B and natural killer cells, and very low immunoglobulins. Red cell adenosine deaminase activity is absent.',
 ask:'Toxic buildup of which substance causes her immune cell loss?',
 c:[
  ['Galactose-1-phosphate in the liver', 'Galactosemia causes liver failure and E. coli sepsis, not lymphocyte loss.'],
  ['Hydrogen peroxide in neutrophils', 'Buildup of reactive oxygen species is not the problem here; NADPH oxidase defects cause chronic granulomatous disease.'],
  ['Uric acid in all tissues', 'Seen in Lesch-Nyhan syndrome, which does not cause immunodeficiency.'],
  ['Deoxyadenosine and dATP in lymphocytes', 'Correct. Adenosine deaminase deficiency is an autosomal recessive form of severe combined immunodeficiency. Without ADA, deoxyadenosine builds up and becomes dATP, which inhibits ribonucleotide reductase and kills dividing lymphocytes.'],
  ['Ammonia in the blood', 'Urea cycle defects cause high ammonia and brain injury.'],
  ["Orotic acid in the urine", "Orotic acid builds up in urea cycle and pyrimidine disorders and does not destroy lymphocytes."]
 ],
 a:3,
 x:'Severe combined immunodeficiency: infections in early infancy with viruses, fungi (thrush), Pneumocystis, and live vaccines, plus chronic diarrhea and failure to thrive. Causes include X-linked IL-2 receptor γ chain defects (the most common) and ADA deficiency. Live vaccines are dangerous. Treatment: hematopoietic stem cell transplant; ADA deficiency can also be treated with enzyme replacement or gene therapy.',
 k:'Adenosine deaminase deficiency causes severe combined immunodeficiency through toxic buildup of dATP, which inhibits ribonucleotide reductase in lymphocytes.'
},
{
 id:'cv14', s:'Cardiovascular', d:'Pathology',
 q:'A 64-year-old man is brought to the emergency department because of sudden, severe, tearing chest pain that began 1 hour ago and spreads to his back between his shoulder blades. He has had poorly controlled hypertension for 20 years and often skips his medications. He smokes a pack a day and uses cocaine occasionally, most recently 2 days ago. He works as a truck driver. His father died suddenly at 60 of what was called a heart attack. He has no known heart valve disease and has never been told his aorta is enlarged. He is 180 cm tall with normal arm span and no joint laxity. He has had no fever, cough or abdominal pain. He takes no blood thinners. He says the pain is the worst he has ever felt and came on at full strength. He has no history of kidney disease or prior heart surgery. He lives alone and called an ambulance himself. He has never had an aortic imaging study. Temperature is 36.9°C, pulse is 108/min, and blood pressure is 182/104 mm Hg in the right arm and 136/80 mm Hg in the left arm. He is sweaty and anxious. A soft early diastolic murmur is heard at the right upper sternal border. Lungs are clear. The ECG shows left ventricular hypertrophy without ST elevation. Troponin is normal. Chest x-ray shows a widened mediastinum. CT angiography shows a flap within the ascending aorta that extends into the aortic arch.',
 ex:[
  {"t":"audio","title":"Heart sounds","src":"audio/aortic-regurgitation.mp3","where":"Stethoscope at the right upper sternal border, sitting up and leaning forward.","credit":"Simulated for this app, not a patient recording (MIT License)"},
  {"t":"img","title":"Chest x-ray (arrow marks the width of the mediastinum)","src":"images/aortic-dissection-cxr.jpg","alt":"Chest x-ray with a widened mediastinum, marked by a double-headed arrow.","credit":"Alashqar A et al. (Oxford medical case reports, 2025), <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, via <a href=\"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12296392\" target=\"_blank\" rel=\"noopener\">PubMed Central (found with Open-i)</a> (resized)"}
 ],
 labs:[['Hemoglobin','13.6 g/dL'], ['Creatinine','1.3 mg/dL'], ['D-dimer','Very high'], ['Lactate','2.4 mmol/L']],
 ask:'Which change in the aortic wall most likely made this possible?',
 c:[
  ['Inflammation of the vasa vasorum from tertiary syphilis', 'Causes aneurysms of the ascending aorta with tree-bark wall, not this acute dissection in a man with hypertension.'],
  ['Granulomatous inflammation of the aortic arch', 'Takayasu arteritis affects young Asian women, causing weak arm pulses.'],
  ['A congenital narrowing beyond the left subclavian artery', 'Coarctation causes a difference in blood pressure between the arms and legs, usually discovered in young people.'],
  ['Atherosclerotic plaque in the abdominal aorta', 'Atherosclerosis mostly causes abdominal aortic aneurysms, not dissection of the ascending aorta.'],
  ['Degeneration of the media with loss of smooth muscle and elastic fibers', 'Correct. This is a type A aortic dissection. Long-standing hypertension causes thickening of the small vessels that feed the aortic wall (vasa vasorum), leading to degeneration of the media. Blood then splits the media layers through a tear in the intima.'],
  ["Cystic changes from a defect in fibrillin-1 alone", "Marfan syndrome also causes medial degeneration, but he has no tall stature or lens dislocation; high blood pressure is the main cause at his age."]
 ],
 a:4,
 x:'Aortic dissection: sudden tearing chest pain spreading to the back, blood pressure difference between the arms, aortic regurgitation murmur, widened mediastinum. Risk factors: hypertension (most common), connective tissue diseases (Marfan, Ehlers-Danlos), bicuspid aortic valve, cocaine, pregnancy. Type A (ascending aorta) requires surgery; type B (descending only) is usually treated with medicines to lower heart rate and blood pressure (β-blockers first).',
 k:'Aortic dissection arises from degeneration of the aortic media (mainly from hypertension); type A dissections need emergency surgery.'
},
{
 id:'cv15', s:'Cardiovascular', d:'Physiology',
 q:'A 48-year-old woman is brought to the emergency department because of 2 days of worsening shortness of breath and lightheadedness. She was diagnosed with metastatic breast cancer 6 months ago and is receiving chemotherapy. She has had a dry cough. Temperature is 37.2°C, pulse is 126/min, respirations are 26/min and blood pressure is 86/62 mm Hg. Her systolic blood pressure falls by 18 mm Hg when she breathes in. Jugular veins are distended to the angle of the jaw. Heart sounds are quiet and distant. The lungs are clear. ECG shows sinus tachycardia with low-voltage QRS complexes that change in height from beat to beat. Echocardiography shows a large fluid collection around the heart with collapse of the right atrium and right ventricle during diastole.',
 ask:'Which best explains her low blood pressure?',
 c:[
  ['Pressure around the heart limits filling of all chambers during diastole, so stroke volume falls', 'Correct. This is cardiac tamponade. Fluid in the pericardium raises pressure around the heart. The chambers cannot fill, so stroke volume and cardiac output fall. Pressures equalize across the chambers in diastole.'],
  ['Blood is leaking backward across the aortic valve', 'Aortic regurgitation causes a wide pulse pressure and a diastolic murmur.'],
  ['The left ventricle cannot contract normally', 'Contraction is usually normal in tamponade; the problem is filling.'],
  ['Fluid in the lungs blocks oxygen exchange', 'Her lungs are clear.'],
  ['Loss of vascular tone from sepsis', 'She has no signs of infection, and her neck veins are distended, unlike in septic shock.'],
  ["Slow heart rate from vagal stimulation", "A vagal reflex causes slow pulse and low blood pressure, but not distended neck veins or a pulse that falls during inspiration."]
 ],
 a:0,
 x:'Beck triad: low blood pressure, distended neck veins and muffled heart sounds. Pulsus paradoxus (systolic fall more than 10 mm Hg on inspiration) occurs because during inspiration the right ventricle fills more and pushes the septum to the left, reducing left ventricular filling. Electrical alternans is the beat-to-beat swing of the QRS as the heart moves in the fluid. Treatment: pericardiocentesis.',
 k:'Cardiac tamponade limits diastolic filling, causing hypotension, distended neck veins, muffled heart sounds, pulsus paradoxus and electrical alternans; treat with pericardiocentesis.'
},
{
 id:'cv16', s:'Cardiovascular', d:'Anatomy',
 q:'A 6-month-old boy is brought to the clinic because his lips turn blue when he cries or feeds, and twice he became very blue, breathed fast and then limp for a minute. His mother says he improves when she holds him with his knees pressed to his chest. He was born at term after an uncomplicated pregnancy. He is growing at the 20th percentile. Temperature is 36.8°C, pulse is 132/min, respirations are 38/min and oxygen saturation is 84% on room air. There is a harsh systolic ejection murmur at the left upper sternal border and a single second heart sound. Chest x-ray shows a boot-shaped heart with reduced lung markings. Echocardiography shows a large ventricular septal defect, an aorta that sits over both ventricles, narrowing of the right ventricular outflow tract and a thick right ventricular wall.',
 ex:[
  {"t":"audio","title":"Heart sounds","src":"audio/tetralogy-murmur.mp3","where":"Stethoscope at the left upper sternal border.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 ask:'Which embryologic event most likely caused this condition?',
 c:[
  ['Failure of the aorticopulmonary septum to spiral', 'Causes transposition of the great arteries.'],
  ['Displacement of the infundibular septum toward the front and top', 'Correct. This is tetralogy of Fallot. When the septum that divides the outflow tracts shifts forward and upward, it narrows the pulmonary outflow, leaves a ventricular septal defect, and places the aorta over both ventricles. Right ventricular hypertrophy follows.'],
  ['Failure of the aorticopulmonary septum to form', 'Causes a single great artery (persistent truncus arteriosus).'],
  ['Failure of the ductus arteriosus to close', 'Causes a patent ductus arteriosus with a continuous murmur.'],
  ['Failure of the endocardial cushions to fuse', 'Causes atrioventricular septal defects, as in Down syndrome.'],
  ["Failure of the foramen ovale to close", "A patent foramen ovale usually causes no symptoms and does not cause cyanosis with a boot-shaped heart."]
 ],
 a:1,
 x:'Tetralogy of Fallot: pulmonary stenosis (right ventricular outflow obstruction), right ventricular hypertrophy, overriding aorta and ventricular septal defect. Severity of outflow obstruction determines cyanosis. Tet spells (hypercyanotic episodes) are relieved by squatting or knee-chest positioning, which raises systemic vascular resistance and pushes more blood to the lungs. It is associated with 22q11 deletion.',
 k:'Tetralogy of Fallot results from anterosuperior displacement of the infundibular septum; squatting increases systemic resistance and reduces right-to-left shunting.'
},
{
 id:'cv17', s:'Cardiovascular', d:'Microbiology',
 q:'A 32-year-old man comes to the emergency department because of 1 week of fever, chills, cough and pain in his chest when he breathes in. He injects heroin daily and often reuses needles. He has hepatitis C. He has no other medical problems. Temperature is 39.6°C, pulse is 118/min, respirations are 24/min and blood pressure is 108/66 mm Hg. There are needle marks on both arms. A holosystolic murmur is heard at the left lower sternal border that gets louder when he breathes in. The jugular venous pulse shows large waves during systole. The liver is mildly enlarged and pulses. There are small painless red spots on his palms. Chest x-ray shows several round lesions in both lungs, some with central cavities. Three sets of blood cultures grow gram-positive cocci in clusters that are coagulase positive.',
 ex:[
  {"t":"audio","title":"Heart sounds","src":"audio/holosystolic-murmur.mp3","where":"Stethoscope at the left lower sternal border.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 ask:'Which valve is most likely infected, and which organism is responsible?',
 c:[
  ['Tricuspid valve; Candida albicans', 'Fungal endocarditis can occur in people who inject drugs, but the cultures show gram-positive cocci in clusters.'],
  ['Pulmonic valve; Staphylococcus epidermidis', 'S. epidermidis is coagulase negative and usually infects prosthetic valves.'],
  ['Tricuspid valve; Staphylococcus aureus', 'Correct. Injection drug use causes right-sided endocarditis, most often on the tricuspid valve, most often from S. aureus (coagulase positive). Infected clots break off and lodge in the lungs (septic emboli), causing round cavitating lesions.'],
  ['Mitral valve; viridans streptococci', 'Viridans streptococci cause subacute endocarditis on abnormal valves, often after dental work. They are catalase negative and grow in chains.'],
  ['Aortic valve; Enterococcus faecalis', 'Enterococci are gram-positive cocci in pairs and chains, often after gut or urinary procedures.'],
  ["Aortic valve; Staphylococcus aureus", "Staphylococcus aureus is the right organism, but septic lung emboli point to a right-sided valve."],
  ["Tricuspid valve; Pseudomonas aeruginosa", "Pseudomonas does occur in people who inject drugs, but Staphylococcus aureus is much more common."]
 ],
 a:2,
 x:'Infective endocarditis: fever plus a new murmur, positive blood cultures, embolic signs (Janeway lesions are painless on the palms and soles; Osler nodes are painful on the fingers; splinter hemorrhages; Roth spots in the retina). Tricuspid regurgitation murmur increases on inspiration (Carvallo sign). S. aureus causes acute destructive disease. Empiric treatment for people who inject drugs: vancomycin.',
 k:'In people who inject drugs, endocarditis usually affects the tricuspid valve and is caused by Staphylococcus aureus; septic pulmonary emboli are common.'
},
{
 id:'cv18', s:'Cardiovascular', d:'Pathology',
 q:'A 66-year-old man is evaluated in the hospital because of 2 days of sharp chest pain that worsens when he lies flat and improves when he sits forward. He also has fever and joint aches. Three weeks ago he had a large anterior myocardial infarction treated with a stent. He takes aspirin, clopidogrel, metoprolol, lisinopril and atorvastatin. He has been feeling well until now. Since the infarction he has been walking 20 minutes a day in a cardiac rehabilitation program and had felt well until now. He has had no recent cough, sore throat or diarrhea. He has no history of kidney disease, lupus or cancer, and he has never had radiation. He has not missed any doses of his medications. He is a retired engineer and lives with his wife, who also notes that he has had no cough or sputum. His pain is not affected by eating and is not reproduced by pressing on his chest. He has had no leg swelling or recent travel. Temperature is 38.2°C, pulse is 96/min and blood pressure is 128/80 mm Hg. A scratchy, three-part sound is heard over the left sternal border, louder when he leans forward. The lungs are clear. ECG shows ST elevation in most leads with PR depression and old Q waves in V1–V4. Troponin is falling and below the level a week ago. Echocardiography shows a small pericardial effusion and no new wall motion problem. ESR is 78 mm/h.',
 labs:[['White cells','11,800/mm³'], ['Hemoglobin','13.1 g/dL'], ['Creatinine','1.0 mg/dL'], ['BUN','18 mg/dL'], ['CRP','8.2 mg/dL']],
 ask:'Which is the most likely cause of his symptoms?',
 c:[
  ['Bacterial infection of the pericardium', 'Purulent pericarditis is rare and typically occurs with pneumonia or sepsis.'],
  ['Rupture of the free wall of the left ventricle', 'Rupture usually occurs 3–7 days after infarction and causes sudden tamponade and shock.'],
  ['Ventricular aneurysm', 'Causes persistent ST elevation in the infarct area and heart failure, not fever and a rub.'],
  ['An autoimmune reaction against heart antigens released by the infarction', 'Correct. This is post-myocardial infarction pericarditis (Dressler syndrome), which appears weeks after an infarction or heart surgery. It is thought to be immune-mediated. Treatment: aspirin or NSAIDs, colchicine.'],
  ['A new myocardial infarction', 'Diffuse ST elevation with PR depression, falling troponin and pain that changes with position point to pericarditis, not a new infarction.'],
  ["Pulmonary embolism after bed rest", "Pulmonary embolism causes sudden breathlessness and low oxygen, not positional chest pain with a rub and fever weeks after a heart attack."]
 ],
 a:3,
 x:'Pericarditis after an infarction: early (within days) from inflammation over the dead tissue, and late (weeks; Dressler syndrome) from an immune reaction. ECG: widespread ST elevation and PR depression. Other causes: viral infection, uremia, autoimmune disease (SLE), cancer and radiation.',
 k:'Dressler syndrome is an autoimmune pericarditis that occurs weeks after myocardial infarction or heart surgery, with fever, pleuritic chest pain, a friction rub and diffuse ST elevation.'
},
{
 id:'cv19', s:'Cardiovascular', d:'Physiology',
 q:'A physiologist studies an isolated dog heart preparation in which venous return to the right side and the resistance against which the left ventricle pumps can be set independently. The heart rate is held at 90/min with a pacemaker. Left ventricular end-diastolic volume is changed in steps by changing the venous filling pressure, and stroke volume is measured at each step. The experiment is repeated after an infusion of drug Q, with heart rate and resistance kept the same. In a third run, the coronary perfusion is reduced to simulate ischemia. The investigator also notes that drug Q increases calcium entry into heart muscle cells during each beat, and that intracellular cAMP rises. The results are shown.',
 ex:[
  {"t":"line","title":"Stroke volume vs left ventricular end-diastolic volume","x":{"label":"End-diastolic volume (mL)","min":60,"max":200,"step":20},"y":{"label":"Stroke volume (mL)","min":0,"max":140,"step":20},"series":[{"name":"Control","pts":[[60,20],[80,45],[100,65],[120,78],[140,86],[160,90],[180,92],[200,93]]},{"name":"Drug Q","dash":true,"pts":[[60,32],[80,62],[100,88],[120,104],[140,114],[160,120],[180,122],[200,123]]},{"name":"Ischemia","dots":true,"pts":[[60,12],[80,28],[100,40],[120,48],[140,53],[160,55],[180,56],[200,56]]}]}
 ],
 ask:'Drug Q is most likely which of the following?',
 c:[
  ['Verapamil', 'Blocks L-type calcium channels, reducing calcium entry and contractility.'],
  ['Metoprolol', 'A β1 blocker would lower contractility and shift the curve down.'],
  ['Nitroglycerin', 'Mainly dilates veins and lowers preload; it would move the heart along the same curve, not shift it.'],
  ['Furosemide', 'Lowers preload by removing fluid, moving along the curve rather than shifting it.'],
  ['Dobutamine', 'Correct. A β1 agonist raises cAMP, which increases calcium entry and release in heart cells, so contractility rises. The Frank-Starling curve shifts upward: more stroke volume at each filling volume.'],
  ["Digoxin", "Digoxin raises calcium in heart cells by blocking the sodium-potassium pump, but it does not raise cAMP."]
 ],
 a:4,
 x:'Frank-Starling law: more filling (preload) stretches muscle fibers and increases stroke volume, up to a point. Positive inotropes (catecholamines, digoxin, milrinone) shift the curve up; negative inotropes and heart failure or ischemia shift it down. Changing preload alone moves along the same curve.',
 k:'Positive inotropes such as dobutamine shift the Frank-Starling curve upward (more stroke volume at the same preload); changing preload alone moves along the curve.'
},
{
 id:'cv20', s:'Cardiovascular', d:'Pharmacology',
 q:'A 3-day-old girl born at 28 weeks\' gestation is in the neonatal intensive care unit. She was weaned from the ventilator yesterday but now needs more oxygen and has had episodes of slow heart rate. Her mother had no prenatal care and did not receive steroids before delivery. Temperature is 36.8°C, pulse is 168/min, respirations are 62/min and blood pressure is 52/22 mm Hg. Her pulses are bounding in all four limbs. A continuous murmur, like the sound of machinery, is heard below the left clavicle, and the heart\'s apex beat is strong. Chest x-ray shows increased lung vascular markings and an enlarged heart. Echocardiography shows a vessel connecting the aorta and pulmonary artery, with blood flowing from the aorta to the pulmonary artery, and an enlarged left atrium.',
 ex:[
  {"t":"audio","title":"Heart sounds","src":"audio/pda-continuous.mp3","where":"Stethoscope below the left clavicle.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 ask:'Which drug is most appropriate to close this vessel, and how does it work?',
 c:[
  ['Indomethacin, which inhibits prostaglandin synthesis', 'Correct. The ductus arteriosus is kept open by prostaglandin E2. In premature infants it often fails to close. Indomethacin or ibuprofen inhibit cyclooxygenase, lower prostaglandins and help it close; acetaminophen is another option.'],
  ['Furosemide, which removes excess fluid', 'Can help with fluid overload but does not close the ductus.'],
  ['Digoxin, which strengthens heart contraction', 'Does not close the ductus.'],
  ['Alprostadil, a prostaglandin E1 analog', 'Keeps the ductus open; it is used in infants whose circulation depends on the ductus, such as transposition.'],
  ['Nitric oxide, which dilates pulmonary vessels', 'Used for pulmonary hypertension of the newborn; it would increase flow to the lungs but not close the ductus.'],
  ["Ibuprofen, which strengthens contraction of the ductus", "Ibuprofen also closes the ductus, but by inhibiting prostaglandin synthesis, not by direct contraction."]
 ],
 a:0,
 x:'Patent ductus arteriosus: continuous machine-like murmur, bounding pulses, wide pulse pressure. Left-to-right shunting floods the lungs and overloads the left heart. Risk factors: prematurity, congenital rubella. If untreated, pulmonary hypertension can reverse the shunt (Eisenmenger syndrome), causing cyanosis of the lower body only (differential cyanosis).',
 k:'Indomethacin or ibuprofen inhibit prostaglandin synthesis to close a patent ductus arteriosus in premature infants; alprostadil (PGE1) keeps it open.'
},
{
 id:'cv21', s:'Cardiovascular', d:'Pathology',
 q:'A 3-year-old boy is brought to the clinic because of 6 days of high fever that does not respond to acetaminophen or ibuprofen. He is very irritable. Two days ago his eyes became red without discharge, and his lips are red and cracked. His hands and feet are swollen, and a rash has spread over his trunk. He goes to day care. His vaccinations are up to date. He is of Japanese descent. His older brother had a cold 2 weeks ago, and the family has not traveled. He has not been around anyone with measles, and his vaccinations include two doses of the measles, mumps and rubella vaccine. He has not taken antibiotics. He has had loose stools twice a day and has not wanted to walk because his feet hurt. His older sister had chickenpox last month, but he received two doses of varicella vaccine. He has not been given antibiotics. His parents have given him acetaminophen and ibuprofen every 6 hours. Temperature is 39.8°C, pulse is 156/min. Both eyes are red, sparing the area around the iris. His tongue is red with bumps. There is a 2-cm swollen lymph node on the right side of his neck. There is a red, raised rash on his trunk and groin. His palms and soles are red and swollen. Laboratory results show white cells 17,800/mm³, platelets 520,000/mm³, ESR 92 mm/h and CRP 14 mg/dL. Throat culture is negative.',
 labs:[['Hemoglobin','10.6 g/dL'], ['Albumin','2.9 g/dL'], ['ALT','68 U/L'], ['Urinalysis','Sterile pyuria (white cells, no bacteria)']],
 ask:'Which complication is the main reason for urgent treatment?',
 c:[
  ['Inflammation of the kidney glomeruli', 'Kidney involvement is not a main feature; it is typical of IgA vasculitis (Henoch-Schönlein purpura).'],
  ['Aneurysms of the coronary arteries', 'Correct. This is Kawasaki disease, a medium-vessel vasculitis in young children. Without treatment, about 25% develop coronary artery aneurysms, which can cause heart attacks. IV immunoglobulin and aspirin given within 10 days reduce this risk greatly.'],
  ['Retinal detachment', 'Not a complication of Kawasaki disease; the eye involvement is a self-limited conjunctivitis.'],
  ['Aortic stenosis', 'Not a complication of Kawasaki disease.'],
  ['Rheumatic heart disease', 'Follows group A streptococcal pharyngitis; his throat culture is negative.'],
  ["Kidney failure from vasculitis", "Kidney involvement is uncommon in this disease, and coronary aneurysms are the complication that early immune globulin prevents."]
 ],
 a:1,
 x:'Kawasaki disease criteria: fever for 5 days or more plus 4 of 5 (CRASH): conjunctivitis without discharge, rash, adenopathy (cervical, usually one side), strawberry tongue and red cracked lips, hand and foot changes (swelling, then peeling). Echocardiography is needed at diagnosis and follow-up. Aspirin is one of the few uses of aspirin in children (risk of Reye syndrome).',
 k:'Kawasaki disease is a medium-vessel vasculitis of young children whose main danger is coronary artery aneurysms; treat with IV immunoglobulin and aspirin.'
},
{
 id:'rn9', s:'Renal', d:'Physiology',
 q:'A 67-year-old man is brought to the clinic by his wife because of 1 week of confusion, headaches and nausea. He has had a cough for 2 months and has lost 6 kg. He has smoked 2 packs a day for 45 years. He takes no medications and does not drink large amounts of water or beer. He worked as a roofer. He lives alone and has lost interest in cooking. He has had no vomiting or diarrhea. He takes no diuretics, antidepressants or seizure drugs. He has had no head injury. He does not have heart failure, cirrhosis or kidney disease. His daughter says he coughed up streaks of blood twice last month. He has never had a seizure. His appetite has been poor, and he has been eating mostly toast and tea. He drinks about 1.5 L of fluid a day. He has not had chest pain. Temperature is 36.9°C, pulse is 82/min and blood pressure is 128/80 mm Hg, without change on standing. He is oriented to person and place but not to date. His mucous membranes are moist, neck veins are normal and there is no edema. Breath sounds are reduced over the right upper lung. Chest x-ray shows a mass near the right hilum. TSH and morning cortisol are normal. His laboratory results are shown.',
 labs:[['Sodium','118 mEq/L'], ['Potassium','4.0 mEq/L'], ['BUN','6 mg/dL'], ['Uric acid','2.4 mg/dL'], ['Serum osmolality','248 mOsm/kg'], ['Urine osmolality','560 mOsm/kg'], ['Urine sodium','62 mEq/L'], ['Glucose','96 mg/dL'], ['Creatinine','0.8 mg/dL'], ['TSH','2.1 μU/mL'], ['Calcium','9.4 mg/dL']],
 ask:'Which best explains his urine findings?',
 c:[
  ['He is volume depleted and conserving water', 'Volume depletion causes low urine sodium (under 20) and high BUN.'],
  ['His tumor produces parathyroid hormone-related protein', 'Causes high calcium, more typical of squamous cell lung cancer.'],
  ['The tumor releases antidiuretic hormone, so the collecting ducts keep reabsorbing water despite low serum osmolality', 'Correct. This is the syndrome of inappropriate ADH (SIADH), often from small cell lung cancer. ADH inserts aquaporin 2 channels in the collecting duct, so urine is concentrated even though the blood is dilute. Mild volume expansion increases sodium excretion.'],
  ['He is losing salt through his kidneys from adrenal failure', 'His cortisol is normal, and he has normal potassium and blood pressure.'],
  ['He is drinking too much water', 'Primary polydipsia makes very dilute urine (osmolality under 100), not concentrated urine.'],
  ["He has low cortisol, which raises ADH release", "Cortisol deficiency can cause hyponatremia, but his morning cortisol is normal and he has a lung tumor."]
 ],
 a:2,
 x:'SIADH: hyponatremia with low serum osmolality, inappropriately concentrated urine (over 100 mOsm/kg), urine sodium over 40 mEq/L, normal volume, low BUN and low uric acid, with normal thyroid and adrenal function. Causes: small cell lung cancer, brain injury or infection, lung disease, drugs (SSRIs, carbamazepine, cyclophosphamide), pain and nausea. Treatment: fluid restriction, salt tablets, vaptans; hypertonic saline for severe symptoms; correct sodium slowly to avoid osmotic demyelination.',
 k:'SIADH causes euvolemic hyponatremia with concentrated urine and high urine sodium; small cell lung cancer is a classic cause.'
},
{
 id:'rn10', s:'Renal', d:'Pathology',
 q:'A 72-year-old woman is admitted to the hospital with sepsis from a urinary tract infection. On arrival her blood pressure was 72/40 mm Hg, and it stayed low for 6 hours despite fluids, until norepinephrine was started. She received IV gentamicin and piperacillin-tazobactam and a CT scan with IV contrast. She has hypertension and type 2 diabetes. Her baseline creatinine is 0.9 mg/dL. Over 3 days her urine output falls to 300 mL a day, even after her blood pressure returns to normal. Temperature is 37.4°C, pulse is 88/min and blood pressure is 124/70 mm Hg. Her neck veins are mildly distended, and there is mild ankle edema. Urine microscopy shows many muddy brown granular casts and renal tubular epithelial cells. Her laboratory results are shown.',
 labs:[['Creatinine','4.2 mg/dL'], ['BUN','58 mg/dL'], ['BUN-to-creatinine ratio','14'], ['Urine sodium','54 mEq/L'], ['Fractional excretion of sodium','3.4%'], ['Urine osmolality','310 mOsm/kg']],
 ask:'Which is the most likely cause of her kidney injury?',
 c:[
  ['Acute interstitial nephritis from piperacillin', 'Typically causes fever, rash, eosinophilia and white cell casts.'],
  ['Prerenal azotemia from low blood flow', 'Prerenal injury keeps tubules intact: FENa under 1%, concentrated urine, BUN-to-creatinine ratio over 20, and no casts.'],
  ['Rapidly progressive glomerulonephritis', 'Would show red cell casts and blood in the urine.'],
  ['Acute tubular necrosis', 'Correct. Prolonged low blood pressure, an aminoglycoside and IV contrast all injure tubular cells. Damaged tubules cannot reabsorb sodium or concentrate urine, so urine sodium and fractional sodium excretion are high and urine is isosmotic. Muddy brown casts are typical.'],
  ['Obstruction of the urinary tract', 'Would show hydronephrosis on imaging; casts are not typical.'],
  ["Contrast-induced vasospasm alone without tubular injury", "Contrast can reduce kidney blood flow, but muddy brown casts show tubular cell death."]
 ],
 a:3,
 x:'Acute tubular necrosis is the most common cause of hospital-acquired acute kidney injury. Ischemic ATN affects the straight part of the proximal tubule and the thick ascending limb in the medulla (lowest oxygen supply). Toxic causes: aminoglycosides, contrast, myoglobin, cisplatin, ethylene glycol. Phases: initiation, maintenance (low urine output, high potassium, acidosis) and recovery (high urine output with risk of low potassium).',
 k:'Acute tubular necrosis shows muddy brown casts, FENa over 2%, urine sodium over 40 and isosmotic urine, unlike prerenal injury (FENa under 1%, concentrated urine).'
},
{
 id:'rn11', s:'Renal', d:'Anatomy',
 q:'A 14-year-old girl is brought to the emergency department after a car crash in which she was a back-seat passenger wearing only a lap belt. She has abdominal pain. She has Turner syndrome, diagnosed at age 8, and takes growth hormone and low-dose estrogen. Temperature is 36.8°C, pulse is 112/min and blood pressure is 108/66 mm Hg. There is a bruise across her lower abdomen from the belt. The abdomen is tender in the middle. Urinalysis shows blood. A CT scan shows a kidney that crosses the midline in front of the spine, with the lower poles of the right and left kidneys joined by an isthmus of kidney tissue, which has a small tear. The kidney sits lower than normal. There is no other organ injury.',
 ex:[
  {"t":"img","title":"CT of the abdomen","src":"images/horseshoe-kidney-ct.jpg","alt":"Axial CT of the abdomen with kidney tissue crossing the midline in front of the aorta and spine, joining the lower poles of both kidneys.","credit":"James Heilman, MD, <a href=\"https://creativecommons.org/licenses/by-sa/4.0\" target=\"_blank\" rel=\"noopener\">CC BY-SA 4.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:HorseshoeKid2.png\" target=\"_blank\" rel=\"noopener\">Wikimedia Commons</a> (resized)"}
 ],
 ask:'Which structure most likely kept this kidney from rising to its normal position during development?',
 c:[
  ['The ureteric bud', 'Forms the collecting system, ureter and calyces; it does not block ascent.'],
  ['The superior mesenteric artery', 'Lies higher; it compresses the left renal vein in nutcracker syndrome but does not hold back a horseshoe kidney.'],
  ['The urachus', 'Connects the bladder to the umbilicus and is unrelated to kidney position.'],
  ['The celiac trunk', 'Lies much higher, at the level of T12.'],
  ['The inferior mesenteric artery', 'Correct. In a horseshoe kidney, the lower poles fuse. As the fused kidney rises from the pelvis during fetal development, the isthmus is caught under the inferior mesenteric artery and cannot rise further. Horseshoe kidney is common in Turner syndrome and makes the kidney more vulnerable to trauma.'],
  ["The common iliac artery", "The kidneys ascend past the common iliac arteries without being trapped by them; the fused horseshoe kidney is caught under the inferior mesenteric artery."]
 ],
 a:4,
 x:'The kidneys develop from the metanephros in the pelvis and rise to the lumbar region between weeks 6 and 9. Horseshoe kidney occurs in about 1 in 500 people and in many with Turner syndrome or trisomy 18. It is often found by chance but raises the risk of hydronephrosis, kidney stones, infection and, rarely, Wilms tumor.',
 k:'A horseshoe kidney forms when the lower poles fuse; its ascent is stopped by the inferior mesenteric artery. It is common in Turner syndrome.'
},
{
 id:'rn12', s:'Renal', d:'Immunology',
 q:'A 23-year-old man comes to the emergency department because he coughed up blood twice today. For 2 weeks he has had fatigue, a cough and dark, cola-colored urine. He smokes a pack a day and works as a house painter, using spray solvents. He has had no sinus problems, rash or joint pain. Temperature is 37.3°C, pulse is 102/min, respirations are 24/min, blood pressure is 156/94 mm Hg and oxygen saturation is 90% on room air. Crackles are heard over both lungs. There is mild ankle edema. Chest x-ray shows patchy opacities in both lungs. Creatinine is 4.6 mg/dL; it was normal 2 months ago. Urinalysis shows 3+ blood, 2+ protein and red cell casts. ANCA tests are negative. A kidney biopsy shows crescents in most glomeruli. Immunofluorescence is shown in the table.',
 ex:[
  {"t":"table","title":"Kidney biopsy immunofluorescence","head":["Stain","Pattern"],"rows":[["IgG","Smooth linear staining along glomerular basement membranes"],["C3","Linear, weaker"],["IgA","Negative"],["IgM","Negative"]]}
 ],
 ask:'The patient\'s antibodies are directed against which target?',
 c:[
  ['The noncollagenous domain of the α3 chain of type IV collagen', 'Correct. This is anti-glomerular basement membrane disease (Goodpasture syndrome when lungs are involved). Antibodies bind type IV collagen in glomerular and alveolar basement membranes, causing rapidly progressive glomerulonephritis and lung bleeding. Smoking and solvents can expose the lung target.'],
  ['Double-stranded DNA', 'Lupus nephritis shows granular deposits of many immunoglobulin types (full-house pattern).'],
  ['Proteinase 3 in neutrophils', 'Granulomatosis with polyangiitis; ANCA would be positive and immunofluorescence shows little immune deposit.'],
  ['Streptococcal antigens', 'Post-streptococcal glomerulonephritis shows granular lumpy-bumpy deposits.'],
  ['The phospholipase A2 receptor on podocytes', 'Membranous nephropathy causes nephrotic syndrome with granular subepithelial deposits.'],
  ["Myeloperoxidase in neutrophils", "Anti-MPO antibodies cause microscopic polyangiitis, which shows no linear immunoglobulin along the basement membrane."]
 ],
 a:0,
 x:'Rapidly progressive (crescentic) glomerulonephritis by immunofluorescence: linear (anti-GBM disease), granular (immune complex: lupus, post-infectious, IgA nephropathy), or pauci-immune (ANCA vasculitis). Anti-GBM disease is a type II hypersensitivity reaction. Treatment: plasma exchange to remove antibodies, steroids and cyclophosphamide.',
 k:'Anti-GBM (Goodpasture) disease: antibodies against the α3 chain of type IV collagen cause linear IgG deposits, crescentic glomerulonephritis and lung bleeding.'
},
{
 id:'rp17', s:'Reproductive', d:'Anatomy',
 q:'A 15-year-old boy is brought to the emergency department 3 hours after he woke with sudden, severe pain in his left testis. He has vomited twice. He has had no fever or urinary symptoms, has never been sexually active and had no injury. He has had brief, similar episodes of pain twice in the past month that went away on their own. He plays basketball and takes no medications. Temperature is 37.1°C, pulse is 108/min and blood pressure is 128/78 mm Hg. The left testis is swollen, very tender, sits higher than the right and lies horizontally. Stroking the inner left thigh does not cause the left testis to rise. Lifting the testis does not relieve the pain. Urinalysis is normal. Doppler ultrasound shows no blood flow to the left testis.',
 ask:'Which anatomic finding most likely predisposed him to this condition?',
 c:[
  ['An undescended testis in the inguinal canal', 'An undescended testis can twist, but his testis is in the scrotum.'],
  ['The tunica vaginalis attached high on the spermatic cord, allowing the testis to rotate freely', 'Correct. This is testicular torsion. In the bell-clapper deformity the tunica vaginalis surrounds the testis and epididymis completely, so the testis hangs freely and can twist on the spermatic cord, cutting off blood supply. Surgery is needed within about 6 hours to save the testis, and both sides are fixed.'],
  ['Infection of the epididymis from the urethra', 'Epididymitis causes gradual pain with fever, urinary symptoms and preserved blood flow; lifting the testis eases the pain.'],
  ['A patent processus vaginalis allowing bowel into the scrotum', 'Causes an indirect inguinal hernia, not torsion.'],
  ['Dilated veins of the pampiniform plexus', 'A varicocele causes a dull ache and a \'bag of worms\' feel, not acute pain.'],
  ["A hydrocele from fluid in the tunica vaginalis", "A hydrocele causes painless swelling that glows when light is shone through it, not sudden severe pain with a high-riding testis."]
 ],
 a:1,
 x:'Testicular torsion: sudden severe pain, nausea and vomiting, a high-riding horizontal testis and an absent cremasteric reflex. It is most common in adolescents. Do not delay surgery for imaging when the diagnosis is clear. Torsion of the appendix testis causes a small tender blue dot at the top of the testis and a normal reflex.',
 k:'Testicular torsion (bell-clapper deformity) causes sudden pain with a high-riding testis and an absent cremasteric reflex; it needs surgery within about 6 hours.'
},
{
 id:'rp18', s:'Reproductive', d:'Physiology',
 q:'A 51-year-old woman comes to the clinic because of 8 months of irregular periods, followed by no period for the last 5 months. She has had sudden waves of heat over her face and chest, several times a day, with sweating that wakes her at night. She also has vaginal dryness and pain during intercourse. Her mood has been more irritable. She has never smoked, and she takes no medications. She works as a pharmacist. She has two children. Her mother had a hip fracture at 70. Temperature is 36.8°C, pulse is 74/min and blood pressure is 124/78 mm Hg. Her vaginal tissue is thin, pale and dry. A pregnancy test is negative. TSH is normal. Her hormone levels are shown.',
 ex:[
  {"t":"table","title":"Hormone levels","head":["Hormone","Patient","Typical early follicular phase"],"rows":[["FSH (mIU/mL)","88","3–10"],["LH (mIU/mL)","52","2–10"],["Estradiol (pg/mL)","Under 20","30–100"],["Inhibin B","Undetectable","Present"]]}
 ],
 ask:'Which best explains her very high FSH?',
 c:[
  ['The hypothalamus has stopped releasing GnRH', 'Would cause low FSH and LH (hypothalamic amenorrhea).'],
  ['A pituitary tumor is producing FSH', 'FSH-secreting tumors are very rare. Low estradiol with high FSH and typical symptoms points to ovarian failure.'],
  ['The ovaries have run out of follicles, so estrogen and inhibin no longer suppress FSH', 'Correct. This is menopause. As follicles are used up, the ovaries make little estradiol and inhibin. Without this negative feedback, the pituitary releases large amounts of FSH (and LH).'],
  ['Androgen excess from the ovaries', 'Polycystic ovary syndrome raises the LH-to-FSH ratio, with normal or high estrogen.'],
  ['High prolactin is suppressing GnRH', 'High prolactin lowers FSH and LH.'],
  ["Her thyroid hormone is low, raising TRH", "Low thyroid hormone raises TSH and sometimes prolactin, but it does not cause very high FSH."]
 ],
 a:2,
 x:'Menopause is diagnosed clinically after 12 months without periods, at an average age of 51. Symptoms: hot flashes, night sweats, vaginal dryness, sleep and mood changes. Long-term effects: bone loss (osteoporosis), higher cardiovascular risk. Hormone therapy is the most effective treatment for hot flashes; women with a uterus need a progestin with estrogen to protect the endometrium. Premature ovarian insufficiency is the same picture before age 40.',
 k:'In menopause, loss of ovarian follicles lowers estradiol and inhibin, so FSH and LH rise sharply; FSH is the best marker.'
},
{
 id:'rp19', s:'Reproductive', d:'Anatomy',
 q:'A 58-year-old man comes to the clinic because he noticed a soft swelling above his left testis over the past 2 months. It is not painful but feels heavy by the end of the day. He has also had blood in his urine twice and a dull ache in his left flank. He has lost 5 kg. He has smoked a pack a day for 35 years. He works as a factory supervisor. Temperature is 37.3°C, pulse is 84/min and blood pressure is 148/90 mm Hg. In the left scrotum there is a soft mass like a \'bag of worms\' above the testis that does not get smaller when he lies down. The testes are normal. A firm mass is felt in the left flank. Hemoglobin is 17.8 g/dL. Urinalysis shows red cells. CT shows a 7-cm mass in the left kidney with a tumor extending into the left renal vein.',
 ask:'Which explains why the scrotal swelling appeared on the left side?',
 c:[
  ['Left-sided varicoceles are caused by inguinal hernias', 'A hernia is a separate problem; it would often get smaller lying down and would contain bowel.'],
  ['The tumor spread to the left testis through lymph vessels', 'Testicular lymph drains to the para-aortic nodes; tumor spread does not cause a varicocele.'],
  ['The left testicular vein drains directly into the inferior vena cava', 'This describes the right testicular vein.'],
  ['The left testicular vein drains into the left renal vein, which is blocked by the tumor', 'Correct. The left gonadal vein drains into the left renal vein at a right angle, while the right drains directly into the inferior vena cava. A left kidney tumor growing into the renal vein raises pressure in the left testicular vein, causing a varicocele that does not drain when lying down.'],
  ['The left testicular artery arises from the left renal artery', 'The testicular arteries arise from the aorta.'],
  ["The left testicular artery is compressed by the tumor", "Arterial compression would cause pain or atrophy, not dilated veins that fill when he stands."]
 ],
 a:3,
 x:'Renal cell carcinoma: classic triad of blood in the urine, flank pain and a flank mass, though few patients have all three. It can produce erythropoietin (polycythemia), PTHrP (high calcium), renin and ACTH. It invades the renal vein and inferior vena cava. Smoking and obesity are risk factors; von Hippel-Lindau disease causes clear cell carcinoma (VHL gene loss). A new left varicocele in an older man, or one that does not drain lying down, needs evaluation for a kidney mass.',
 k:'The left testicular vein drains into the left renal vein, so a left renal tumor invading that vein can cause a left varicocele that does not empty when lying down.'
},
{
 id:'en10', s:'Endocrine', d:'Pathology',
 q:'A 42-year-old woman comes to the clinic because of 2 weeks of pain in the front of her neck that spreads to her jaw and ears, with fever, palpitations and anxiety. Three weeks before that, she had a sore throat and runny nose. She has lost 2 kg. She has had no changes in her vision. She takes no medications, supplements or iodine-containing products. She works as a dental office manager. Temperature is 38.0°C, pulse is 108/min and blood pressure is 134/78 mm Hg. The thyroid is slightly enlarged, firm and very tender to touch. There is no eye bulging or skin changes on the shins. She has a fine tremor. Her laboratory results are shown.',
 ex:[
  {"t":"table","title":"Thyroid tests","head":["Test","Patient","Normal"],"rows":[["TSH (μU/mL)","Under 0.01","0.4–4.0"],["Free T4 (ng/dL)","3.1","0.8–1.8"],["ESR (mm/h)","86","Under 20"],["Thyroid-stimulating immunoglobulin","Negative","Negative"],["24-hour radioactive iodine uptake","2%","10–30%"]]}
 ],
 ask:'Which statement best describes the course of her condition?',
 c:[
  ['She is taking thyroid hormone without telling her doctor', 'Factitious thyrotoxicosis also has low uptake, but the gland is small and painless, with a low thyroglobulin and normal ESR.'],
  ['It will progress to permanent hypothyroidism in most patients', 'Most patients regain normal function; permanent hypothyroidism occurs in a minority.'],
  ['A single nodule makes hormone independent of TSH', 'A toxic adenoma shows a \'hot\' nodule with high uptake and no pain.'],
  ['Antibodies stimulate the TSH receptor, so the gland makes too much hormone', 'Graves disease shows high iodine uptake, positive stimulating antibodies and no pain.'],
  ['Stored thyroid hormone leaks from inflamed follicles, often followed by a period of low thyroid function and then recovery', 'Correct. This is subacute granulomatous (de Quervain) thyroiditis, often after a viral infection. Damaged follicles release stored hormone (thyrotoxicosis with low iodine uptake), then hormone runs short for a while (hypothyroid phase) before most people recover. NSAIDs and β-blockers treat symptoms.'],
  ["A pituitary tumor secreting excess TSH", "A TSH-secreting tumor causes high TSH with high thyroid hormone, not low uptake on a scan with a painful gland."]
 ],
 a:4,
 x:'Thyrotoxicosis with low radioactive iodine uptake: subacute thyroiditis (painful, high ESR, granulomas with giant cells on biopsy), painless or postpartum thyroiditis (lymphocytic), iodine-induced, and taking excess thyroid hormone. High uptake: Graves disease (diffuse), toxic multinodular goiter and toxic adenoma (patchy or focal). Antithyroid drugs do not help when hormone release comes from damage rather than overproduction.',
 k:'Subacute (de Quervain) thyroiditis follows viral illness and causes a painful thyroid, high ESR and thyrotoxicosis with low iodine uptake, then a hypothyroid phase and usually recovery.'
},
{
 id:'en11', s:'Endocrine', d:'Physiology',
 q:'A 34-year-old woman is brought to the emergency department after her coworkers found her confused and sweating at her desk. A fingerstick glucose was 34 mg/dL, and she recovered quickly after IV dextrose. She has had similar episodes of shakiness, sweating and confusion over 3 months, mostly before lunch or after exercise. She has gained 6 kg because she eats frequently to prevent them. She works as a nurse in a diabetes clinic. She has no diabetes and takes no prescribed medications. Her mother has type 2 diabetes and uses insulin and glipizide. She has not had weight loss, and her episodes improve within minutes of eating candy. She has no kidney or liver disease. She does not drink alcohol. Her blood pressure has been normal at work screenings. She has no family history of kidney stones, pituitary tumors or ulcers. Her calcium level is normal. She was tested twice in the past year at her workplace and had low glucose both times. Her husband says she becomes confused when she skips breakfast. Temperature is 36.8°C, pulse is 96/min and blood pressure is 118/74 mm Hg. Examination is normal. During a supervised fast, she develops symptoms after 18 hours, and blood is drawn. The results are shown.',
 ex:[
  {"t":"table","title":"Results during symptoms","head":["Test","Patient","Expected with fasting in a healthy person"],"rows":[["Glucose (mg/dL)","38","Above 55"],["Insulin (μU/mL)","28 (high)","Under 3"],["C-peptide (ng/mL)","4.2 (high)","Under 0.6"],["Proinsulin","High","Low"],["β-hydroxybutyrate","Low","High"],["Sulfonylurea screen","Negative","Negative"]]}
 ],
 labs:[['Calcium','9.4 mg/dL'], ['Prolactin','Normal'], ['Cortisol, 8 AM','18 μg/dL']],
 ask:'Which is the most likely cause of her low glucose?',
 c:[
  ['An insulin-producing tumor of the pancreatic islets', 'Correct. Insulinoma: high insulin, high C-peptide and high proinsulin during low glucose, with a negative sulfonylurea screen. Insulin suppresses ketone production, so β-hydroxybutyrate is low.'],
  ['Non-islet cell tumor producing IGF-2', 'Causes low glucose with low insulin and low C-peptide.'],
  ['Adrenal insufficiency', 'Causes low glucose with appropriately low insulin, along with low blood pressure and fatigue.'],
  ['Secret use of a sulfonylurea', 'Would cause high insulin and C-peptide, but the screen is negative.'],
  ['Secret injection of insulin', 'Injected insulin raises insulin but suppresses the body\'s own C-peptide, which would be low.'],
  ["Reactive hypoglycemia after meals", "Reactive hypoglycemia happens a few hours after eating, not after fasting, and insulin is not high during low glucose."],
  ["A glucagon-secreting tumor", "Glucagonomas raise glucose and cause a migrating rash and weight loss, not fasting hypoglycemia."]
 ],
 a:0,
 x:'Whipple triad: symptoms of low glucose, documented low glucose, and relief with glucose. C-peptide is released with insulin from proinsulin in equal amounts, so it separates the body\'s own insulin (high C-peptide) from injected insulin (low C-peptide). Insulinomas are usually small, benign and single; multiple tumors suggest MEN1. Treatment is surgical removal.',
 k:'Hypoglycemia with high insulin, high C-peptide and high proinsulin and a negative sulfonylurea screen indicates insulinoma; injected insulin gives low C-peptide.'
},
{
 id:'en12', s:'Endocrine', d:'Pathology',
 q:'A 46-year-old man comes to the clinic because his wedding ring no longer fits and his shoe size has increased by two sizes over 5 years. He has headaches, sweats a lot and snores loudly. His wife says his face has changed. He has had pain in his knees and hands. He has hypertension and was diagnosed with type 2 diabetes a year ago. He works as a bus driver. Temperature is 36.9°C, pulse is 78/min and blood pressure is 152/94 mm Hg. He has a large jaw with gaps between his lower teeth, a prominent brow, a large nose and tongue, thick oily skin and large hands and feet. Visual field testing shows loss of the outer halves of the vision in both eyes. Hemoglobin A1c is 7.8%. MRI shows a 2-cm pituitary mass rising above the sella.',
 ask:'Which test is best to confirm the diagnosis?',
 c:[
  ['Thyroid-stimulating hormone', 'TSH-secreting tumors are rare and do not cause these features.'],
  ['Insulin-like growth factor 1 level, followed by growth hormone measurement after an oral glucose load', 'Correct. This is acromegaly from a growth hormone-secreting pituitary adenoma. IGF-1 (made in the liver in response to GH) is high and stable through the day. Normally glucose suppresses GH; in acromegaly it does not.'],
  ['A single random growth hormone level', 'GH is released in pulses, so a single level can be misleading.'],
  ['Morning cortisol', 'Tests for adrenal problems, not GH excess.'],
  ['Prolactin level alone', 'Some tumors make both, but prolactin alone does not confirm acromegaly.'],
  ["MRI of the pituitary as the first test", "Imaging comes after the hormone excess is confirmed, since many people have small harmless pituitary findings."]
 ],
 a:1,
 x:'Acromegaly in adults (after growth plates close) causes enlarged hands, feet, jaw and tongue, coarse features, sweating, joint pain, sleep apnea, high blood pressure, diabetes and an enlarged heart (the main cause of death). Before growth plates close, GH excess causes gigantism. A large tumor can press on the optic chiasm (bitemporal hemianopia). Treatment: surgery; somatostatin analogs (octreotide), GH receptor antagonist (pegvisomant).',
 k:'Acromegaly is screened with IGF-1 and confirmed by failure of an oral glucose load to suppress growth hormone; a large adenoma can cause bitemporal hemianopia.'
},
{
 id:'en13', s:'Endocrine', d:'Biochemistry',
 q:'A 12-day-old infant is brought to the emergency department because of 2 days of vomiting, poor feeding and sleepiness. The baby was born at term after an uncomplicated pregnancy. At birth, the external genitalia looked unusual: a large clitoris-like structure and fused, wrinkled labial folds with no testes felt. The pediatrician had sent tests, but results were not yet available. Temperature is 36.4°C, pulse is 184/min, respirations are 48/min and blood pressure is 52/28 mm Hg. The baby is lethargic, with dry mucous membranes and a sunken fontanelle. The skin of the genitals is darker than elsewhere. Pelvic ultrasound shows a uterus and ovaries. Karyotype is 46,XX. The laboratory results are shown.',
 labs:[['Sodium','124 mEq/L'], ['Potassium','7.2 mEq/L'], ['Glucose','48 mg/dL'], ['17-hydroxyprogesterone','Very high'], ['Cortisol','Low'], ['Renin','Very high']],
 ask:'Which enzyme is most likely deficient?',
 c:[
  ['11β-hydroxylase', 'Also causes virilization and low cortisol, but 11-deoxycorticosterone builds up and acts like aldosterone, causing high blood pressure and low potassium.'],
  ['17α-hydroxylase', 'Causes low androgens (no virilization in girls; undervirilized boys) and high blood pressure from mineralocorticoid excess.'],
  ['21-hydroxylase', 'Correct. This is congenital adrenal hyperplasia, the salt-wasting form. Without 21-hydroxylase, the adrenal cannot make cortisol or aldosterone. ACTH rises, and precursors (17-hydroxyprogesterone) are pushed into androgens, which virilize a 46,XX baby. Lack of aldosterone causes low sodium, high potassium and shock.'],
  ['Aromatase', 'Aromatase deficiency can virilize a female fetus, but it does not cause salt wasting or high 17-hydroxyprogesterone.'],
  ['5α-reductase', 'Affects 46,XY individuals; it does not cause salt wasting.'],
  ["3β-hydroxysteroid dehydrogenase", "This deficiency causes salt wasting too, but genetic females are only mildly virilized, and 17-hydroxypregnenolone, not 17-hydroxyprogesterone, rises."]
 ],
 a:2,
 x:'21-hydroxylase deficiency is the most common cause of congenital adrenal hyperplasia and is on newborn screening. Girls have ambiguous genitalia at birth; boys look normal and may present with a salt-wasting crisis at 1–2 weeks. Treatment: hydrocortisone and fludrocortisone, with salt supplements in infancy. Milder (non-classic) forms present later with early pubic hair, acne, hirsutism or irregular periods.',
 k:'21-hydroxylase deficiency causes low cortisol and aldosterone with high 17-hydroxyprogesterone, virilization of 46,XX infants and a salt-wasting crisis (low sodium, high potassium) at 1–2 weeks.'
},
{
 id:'bs9', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A randomized controlled trial tests whether a new oral drug lowers the risk of stroke in 6,000 adults with atrial fibrillation who cannot take anticoagulants. Patients are assigned by computer to the new drug or to aspirin, and both patients and doctors are unaware of the assignment. After 2 years, strokes are counted by a committee that does not know which drug each patient received. Few patients drop out, and the analysis includes everyone according to the group to which they were assigned. The results are shown. The investigators conclude that the new drug reduces stroke risk. The trial enrolled adults aged 65 to 90 at 120 hospitals in 14 countries. The mean age was 76 years, and 44% were women. Patients with recent stroke, severe kidney disease or a bleeding disorder were excluded. Adherence was similar in both groups (about 88%). The trial was funded by the company that makes the new drug, and the steering committee included independent academic investigators. The new drug is taken twice daily and costs about 10 times as much as aspirin. Over 2 years, 9% of patients in each group stopped their assigned drug early, and these patients were analyzed in their original groups. The prespecified primary outcome was stroke; bleeding and death were secondary outcomes.',
 ex:[
  {"t":"table","title":"Trial results","head":["Outcome","New drug (n = 3,000)","Aspirin (n = 3,000)","Relative risk (95% confidence interval)","p value"],"rows":[["Stroke","90","120","0.75 (0.58–0.98)","0.03"],["Major bleeding","60","54","1.11 (0.77–1.60)","0.58"],["Death from any cause","150","156","0.96 (0.77–1.20)","0.73"]]}
 ],
 ask:'Which statement about these results is most accurate?',
 c:[
  ['The new drug reduces death from any cause', 'The confidence interval includes 1 and the p value is 0.73.'],
  ['There is a 3% chance that the new drug truly reduces stroke', 'A p value of 0.03 means that if there were truly no difference, results at least this extreme would occur 3% of the time. It is not the probability that the drug works.'],
  ['The new drug increases major bleeding by 11%', 'The point estimate is 1.11, but the confidence interval includes 1, so the difference could be due to chance.'],
  ['The reduction in stroke is statistically significant, and the difference in major bleeding is not', 'Correct. The 95% confidence interval for stroke (0.58–0.98) does not include 1, matching p under 0.05. The bleeding interval (0.77–1.60) includes 1, so no significant difference was shown.'],
  ['The absolute risk reduction for stroke is 25%', 'The relative risk reduction is 25%. The absolute risk reduction is 4% − 3% = 1%, so the number needed to treat is 100.'],
  ["The new drug should not be used because bleeding increased", "The bleeding difference was not significant; the decision should weigh the confirmed stroke benefit against the uncertain bleeding signal."]
 ],
 a:3,
 x:'A 95% confidence interval for a ratio (relative risk, odds ratio, hazard ratio) that includes 1, or for a difference that includes 0, means the result is not statistically significant at the 0.05 level. Statistical significance does not mean clinical importance. Intention-to-treat analysis preserves randomization.',
 k:'A 95% confidence interval for a relative risk that excludes 1 means p < 0.05; one that includes 1 means no significant difference. The p value is not the probability that the hypothesis is true.'
},
{
 id:'bs10', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators want to know whether long-term use of a common acid-reducing drug increases the risk of hip fracture in older adults. They identify 1,200 adults aged 65 or older who were admitted to five hospitals with a hip fracture over 3 years. For each one, they choose two people of the same age, sex and neighborhood who did not have a hip fracture, from the same health system\'s records. They then review pharmacy records from the previous 5 years to find out who in each group had taken the drug for more than a year. They also collect data on smoking, alcohol, body weight and steroid use. The results show that long-term use was more common among people with hip fracture. Some participants were asked to recall their past drug use when pharmacy records were incomplete. Among people with hip fracture, 380 of 1,200 (32%) had taken the drug for more than a year, compared with 520 of 2,400 controls (22%). The investigators adjusted for smoking, alcohol, weight and steroid use, and the association remained. They note that people with more illnesses may be more likely to be prescribed acid-reducing drugs. Pharmacy records were complete for 92% of cases and 90% of controls. Interviewers who asked about past drug use were told which participants had fractures. The investigators conclude that long-term use of the drug is associated with a 60% higher odds of hip fracture.',
 labs:[['Cases with long-term use','380 of 1,200'], ['Controls with long-term use','520 of 2,400'], ['Adjusted measure of association','1.6 (95% CI 1.3–1.9)']],
 ask:'Which study design is this, and which measure of association should be reported?',
 c:[
  ['Randomized controlled trial; number needed to treat', 'The investigators did not assign the drug.'],
  ['Prospective cohort study; relative risk', 'A cohort study starts with exposure and follows people forward to see who develops the outcome.'],
  ['Cross-sectional study; prevalence ratio', 'Measures exposure and outcome at the same time point, giving prevalence.'],
  ['Retrospective cohort study; relative risk', 'A retrospective cohort selects people by past exposure and uses records to find later outcomes.'],
  ['Case-control study; odds ratio', 'Correct. Participants were chosen by outcome (hip fracture or not) and then compared for past exposure. Because the investigators set the number of cases and controls, incidence and relative risk cannot be calculated; the odds ratio estimates the relative risk when the outcome is rare.'],
  ["Nested case-control study; hazard ratio", "A nested design also uses an odds ratio; hazard ratios need time-to-event data from follow-up of a cohort."]
 ],
 a:4,
 x:'Case-control studies are efficient for rare outcomes and diseases with long latency. They are prone to recall bias (when exposure is recalled by participants, cases may remember differently) and selection bias. Matching on age and sex controls for those confounders. Cohort studies give incidence and relative risk and are better for rare exposures.',
 k:'A case-control study selects people by outcome and looks back at exposure; the odds ratio is reported. A cohort study selects by exposure and measures relative risk.'
},
{
 id:'bs11', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A blood test for a heart muscle protein is used to diagnose myocardial infarction in patients with chest pain in an emergency department. The laboratory reports the result as a number, and a cutoff is used to call it positive. Currently, the cutoff is 40 ng/L. The distributions of test values in patients with and without myocardial infarction, confirmed by later testing, are shown. The department director proposes lowering the cutoff to 20 ng/L so that fewer heart attacks will be missed. A cardiologist worries that this will lead to more unnecessary admissions and tests.',
 ex:[
  {"t":"line","title":"Distribution of test values","x":{"label":"Test value (ng/L)","min":0,"max":120,"step":20},"y":{"label":"Number of patients","min":0,"max":100,"step":20},"series":[{"name":"No myocardial infarction","pts":[[0,10],[10,60],[20,90],[30,60],[40,25],[50,8],[60,2],[70,0]]},{"name":"Myocardial infarction","dash":true,"pts":[[10,0],[20,3],[30,10],[40,28],[50,45],[60,55],[70,48],[80,30],[90,15],[100,5],[110,0]]},{"name":"Current cutoff (40)","dots":true,"pts":[[40,0],[40,100]]},{"name":"Proposed cutoff (20)","dots":true,"pts":[[20,0],[20,100]]}]}
 ],
 ask:'What will be the effect of lowering the cutoff to 20 ng/L?',
 c:[
  ['Sensitivity will increase, specificity will decrease, and negative predictive value will increase', 'Correct. A lower cutoff calls more people positive: more true positives (higher sensitivity, fewer false negatives) but also more false positives (lower specificity). With fewer false negatives, a negative result becomes more reliable (higher NPV).'],
  ['Sensitivity will decrease and specificity will increase', 'This is the effect of raising the cutoff.'],
  ['Positive predictive value will increase', 'More false positives lower the positive predictive value.'],
  ['Prevalence of myocardial infarction will increase', 'Prevalence depends on the population, not the test cutoff.'],
  ['Both sensitivity and specificity will increase', 'With overlapping distributions, changing the cutoff trades one against the other.'],
  ["Negative predictive value will decrease", "Fewer false negatives at a lower cutoff raise, not lower, the negative predictive value."]
 ],
 a:0,
 x:'Sensitivity = true positives ÷ all with disease; specificity = true negatives ÷ all without disease. Moving the cutoff toward the healthy group increases sensitivity and decreases specificity. Highly sensitive tests are good for ruling out disease when negative (SnNout); highly specific tests are good for ruling in when positive (SpPin). Predictive values also depend on prevalence.',
 k:'Lowering a test\'s cutoff toward the healthy distribution increases sensitivity and NPV but decreases specificity and PPV.'
},
{
 id:'bs12', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A county health department tracks type 2 diabetes in its adult population of 200,000. On January 1, 2024, there were 20,000 adults with diabetes. During 2024, 2,000 adults were newly diagnosed. During the same year, 1,000 adults with diabetes died and 200 moved away; the overall population size stayed about the same. In 2025 a new drug becomes widely available that does not cure diabetes but greatly reduces deaths from its complications. At the same time, a community program successfully reduces the number of new diagnoses by encouraging weight loss and exercise. The health director asks how these two changes will affect the counts over the next 5 years. Over the same year, 300 adults were found to have had diabetes before 2024 that had never been diagnosed; they were added to the registry. The county\'s population is aging, and the health department expects the number of adults over 65 to grow by 20% over the next decade. The state\'s average prevalence is 9%. The health department also wants to know how to count adults who move into the county already diagnosed with diabetes, which averaged 400 a year in recent years. A planning committee will use the numbers to decide how many diabetes educators to hire. The committee chair asks whether prevalence or incidence is the better guide for planning services for people who already have the disease.',
 labs:[['Adults in county','200,000'], ['Adults with diabetes on January 1, 2024','20,000'], ['New diagnoses in 2024','2,000'], ['Deaths among adults with diabetes in 2024','1,000'], ['Moved away','200']],
 ask:'Which statement is most accurate?',
 c:[
  ['The 2024 incidence was 10 per 1,000', 'Incidence = new cases ÷ population at risk = 2,000 ÷ 180,000 ≈ 11 per 1,000 adults at risk per year.'],
  ['The drug tends to increase prevalence, and the prevention program decreases incidence', 'Correct. Prevalence is roughly incidence × duration. A drug that prolongs survival without curing the disease lengthens duration, raising prevalence. Fewer new diagnoses lower incidence (and, over time, prevalence).'],
  ['The drug decreases prevalence, and the prevention program has no effect on incidence', 'Longer survival keeps more people with the disease in the population, raising prevalence.'],
  ['The drug lowers incidence of diabetes', 'The drug does not prevent new cases.'],
  ['Prevalence in 2024 was 1%', 'Prevalence on January 1 was 20,000 ÷ 200,000 = 10%.'],
  ["The prevention program will lower prevalence immediately", "Lowering incidence reduces prevalence slowly as existing cases die or are cured, not immediately."]
 ],
 a:1,
 x:'Incidence counts new cases over a period among people at risk (those without the disease). Prevalence counts all existing cases at a point in time (point prevalence) or over a period. Prevalence rises with more new cases or longer duration (longer survival, no cure) and falls with cure, death or emigration of cases. In a steady state, prevalence ≈ incidence × average duration.',
 k:'Prevalence ≈ incidence × duration: treatments that prolong survival without cure raise prevalence, while prevention lowers incidence.'
},
{
 id:'bs13', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators follow 10,000 adults who work in construction for 10 years to study the link between occupational silica dust exposure and lung cancer. At the start, none has lung cancer. Based on job records, 2,000 are classified as having high silica exposure and 8,000 as having low or no exposure. Smoking rates are similar in both groups. Over 10 years, 60 of the high-exposure workers and 80 of the low-exposure workers develop lung cancer. The researchers want to describe both how strongly silica exposure is associated with lung cancer and how many cases among exposed workers could be prevented by removing the exposure. A union official asks for the number of exposed workers who must have their exposure removed to prevent one case of lung cancer over 10 years. Workers were followed through company health records and a state cancer registry, and only 3% were lost to follow-up in each group. Lung cancers were confirmed by biopsy. The two groups were similar in age and sex. The company provided respirators to all workers starting in the fifth year, but use was not recorded. A union official notes that 18 of the cases among high-exposure workers occurred in the first 3 years. Workers who left the company were followed through the state registry. The study was approved by an ethics board, and workers gave consent for use of their records.',
 labs:[['High exposure: lung cancer','60 of 2,000'], ['Low or no exposure: lung cancer','80 of 8,000'], ['Smokers in high-exposure group','32%'], ['Smokers in low-exposure group','31%']],
 ask:'What is the attributable risk among the exposed workers?',
 c:[
  ['3.0', 'This is the relative risk (3% ÷ 1%), a ratio rather than a difference.'],
  ['3%', 'This is the risk among the exposed alone.'],
  ['2%', 'Correct. Risk in exposed = 60 ÷ 2,000 = 3%. Risk in unexposed = 80 ÷ 8,000 = 1%. Attributable risk = 3% − 1% = 2%. The number needed to harm is 1 ÷ 0.02 = 50.'],
  ['1%', 'This is the risk among the unexposed.'],
  ['67%', 'This is the attributable risk percent: (3% − 1%) ÷ 3%, the fraction of cases among exposed workers due to the exposure.'],
  ["33%", "This is 1 divided by the relative risk, the share of the exposed workers' risk that would remain without exposure, not the attributable risk."]
 ],
 a:2,
 x:'In a cohort study: risk in exposed = a ÷ (a + b); risk in unexposed = c ÷ (c + d). Relative risk = ratio of the two. Attributable risk (risk difference) = difference. Attributable risk percent = (RR − 1) ÷ RR. Number needed to harm = 1 ÷ attributable risk. Here relative risk is 3, attributable risk 2%, attributable risk percent 67%, and number needed to harm 50.',
 k:'Attributable risk is the difference in risk between exposed and unexposed groups; its reciprocal is the number needed to harm. Relative risk is their ratio.'
},
{
 id:'cv22', s:'Cardiovascular', d:'Pharmacology',
 q:'A 61-year-old man comes to the heart failure clinic for a follow-up visit. Fourteen months ago he had a large anterior myocardial infarction treated with a stent in the left anterior descending artery. Since then he has become short of breath after walking one block or climbing one flight of stairs, and he sleeps on three pillows. He has not had chest pain, fainting or palpitations. He was admitted twice in the past 6 months for fluid overload. He also has type 2 diabetes, hypertension, stage 3 chronic kidney disease and gout. His medications are aspirin, atorvastatin, carvedilol 25 mg twice daily, lisinopril 20 mg daily, furosemide 40 mg twice daily, spironolactone 25 mg daily, metformin and allopurinol. He took all doses as prescribed and follows a low-salt diet. He is a retired high school chemistry teacher, lives with his wife and walks his dog twice a day. He quit smoking after his heart attack and drinks one beer on weekends. His brother had a heart attack at 58. Five years ago he had swelling of his lips and tongue after a wasp sting that resolved with epinephrine; he has never had swelling while taking lisinopril. Temperature is 36.7°C, pulse is 64/min and regular, respirations are 18/min and blood pressure is 112/70 mm Hg without orthostatic change. Body mass index is 31. Jugular venous pressure is 9 cm H2O. There are fine crackles at both lung bases and 1+ ankle edema. A third heart sound is heard at the apex. His most recent results are shown. The cardiologist recommends replacing one of his current drugs with a combination pill that blocks angiotensin receptors and inhibits the enzyme that breaks down natriuretic peptides.',
 ex:[
  {"t":"record","title":"Recent results","sections":[{"h":"Echocardiogram (2 weeks ago)","rows":[["Left ventricular ejection fraction","28% (was 30% one year ago)"],["Wall motion","Anterior and apical wall akinesis"],["Valves","Mild functional mitral regurgitation"]]},{"h":"Blood tests (today)","rows":[["Sodium","136 mEq/L"],["Potassium","4.6 mEq/L"],["Creatinine","1.5 mg/dL (eGFR 48 mL/min/1.73 m²)"],["NT-proBNP","2,450 pg/mL"],["Hemoglobin A1c","7.4%"]]},{"h":"ECG","rows":[["Rhythm","Sinus rhythm, rate 64/min"],["QRS duration","104 ms"],["Other","Q waves in V1–V4"]]}]},
  {"t":"audio","title":"Heart sounds","src":"audio/s3-gallop.mp3","where":"Bell of the stethoscope at the apex, lying on the left side.","credit":"Simulated for this app, not a patient recording (MIT License)"}
 ],
 ask:'Before the new combination drug is started, which change is required, and why?',
 c:[
  ['Stop carvedilol, because β-blockers and neprilysin inhibitors cannot be combined', 'β-blockers are continued; they lower mortality in heart failure with reduced ejection fraction.'],
  ['No change is needed; the new drug can be added to all current drugs', 'Adding it to lisinopril is contraindicated because of the angioedema risk.'],
  ['Stop furosemide, because the new drug will remove all excess fluid', 'Natriuretic peptides cause some sodium loss, but loop diuretics are still needed for congestion; the dose may be adjusted.'],
  ['Stop lisinopril at least 36 hours before the first dose, because using both together greatly raises the risk of angioedema from bradykinin', 'Correct. The new drug is sacubitril-valsartan. Sacubitril inhibits neprilysin, which breaks down natriuretic peptides and also bradykinin. ACE also breaks down bradykinin, so taking an ACE inhibitor with neprilysin inhibition lets bradykinin build up and can cause life-threatening angioedema. A 36-hour washout is required.'],
  ['Stop spironolactone, because the combination will cause dangerous hyperkalemia', 'Potassium should be watched, but mineralocorticoid antagonists are continued with sacubitril-valsartan in heart failure with reduced ejection fraction.'],
  ["Stop lisinopril and start the new drug the same day", "Starting the new drug without a 36-hour gap raises the risk of angioedema because both drugs raise bradykinin."]
 ],
 a:3,
 x:'Drugs that lower mortality in heart failure with reduced ejection fraction: an ARNI (sacubitril-valsartan) or ACE inhibitor or ARB, an evidence-based β-blocker (carvedilol, metoprolol succinate, bisoprolol), a mineralocorticoid receptor antagonist, and an SGLT2 inhibitor. Sacubitril-valsartan is preferred over an ACE inhibitor in symptomatic patients. His wasp-sting reaction was allergic (histamine), not bradykinin angioedema, so it is not a reason to avoid the drug. He also has diabetes and kidney disease, making an SGLT2 inhibitor a good next addition.',
 k:'Sacubitril (a neprilysin inhibitor) must never be given with an ACE inhibitor; stop the ACE inhibitor 36 hours before starting sacubitril-valsartan because of bradykinin-mediated angioedema.'
},
{
 id:'rs18', s:'Respiratory', d:'Histology',
 q:'A 38-year-old man comes to the clinic because of 2 years of worsening shortness of breath. He used to run 5 km three times a week but now must stop after 1 km. He has a mild morning cough with little sputum. He has never smoked cigarettes or used vaping products, and he does not use drugs. He works as an electrician and has no known exposure to asbestos or industrial dust. He was treated for \'prolonged newborn jaundice\' as an infant. Two years ago his liver enzymes were mildly high on a life insurance physical, and he was told to cut back on alcohol, which he drinks only a few times a month. His father died at 52 of \'emphysema and cirrhosis\' although he smoked only lightly, and a paternal aunt had a liver transplant. He takes an albuterol inhaler that helps a little. Temperature is 36.8°C, pulse is 88/min, respirations are 20/min and oxygen saturation is 93% on room air. He breathes out through pursed lips. The chest is hyperresonant, with reduced breath sounds at both bases. The liver edge is firm and palpable 2 cm below the right costal margin, and the spleen tip is palpable. There is no clubbing, jaundice or edema. His test results are shown. Because of his liver findings, a liver biopsy is performed.',
 ex:[
  {"t":"table","title":"Lung function tests","head":["Measure","Patient (% predicted)"],"rows":[["FEV1","48%"],["FVC","86%"],["FEV1/FVC","0.47"],["Total lung capacity","124%"],["Residual volume","168%"],["Diffusing capacity (DLCO)","52%"],["FEV1 after albuterol","52% (small change)"]]},
  {"t":"record","title":"Other results","sections":[{"h":"Blood","rows":[["AST","62 U/L"],["ALT","78 U/L"],["Platelets","138,000/mm³"],["Serum α1-antitrypsin","38 mg/dL (normal 100–200)"]]},{"h":"Imaging","rows":[["Chest CT","Emphysema with loss of whole lobules, most severe in both lower lobes; no masses"],["Liver ultrasound","Coarse, nodular liver; mild splenomegaly"]]}]}
 ],
 ask:'Which finding is most likely on the liver biopsy?',
 c:[
  ['Mallory-Denk bodies and fat droplets in hepatocytes around central veins', 'Alcohol-related liver disease; he drinks little, and this would not explain emphysema in a never-smoker.'],
  ['Ground-glass hepatocytes containing viral surface antigen', 'Chronic hepatitis B; it does not cause emphysema.'],
  ['Dark brown granules of iron in hepatocytes that stain with Prussian blue', 'Hemochromatosis causes liver disease and diabetes, not early emphysema with a low α1-antitrypsin level.'],
  ['Granulomas destroying small bile ducts', 'Primary biliary cholangitis affects middle-aged women with cholestasis and anti-mitochondrial antibodies.'],
  ['Round, pink globules inside periportal hepatocytes that stain with PAS and resist diastase', 'Correct. This is α1-antitrypsin deficiency (usually the PiZZ genotype). The misfolded Z protein cannot leave the endoplasmic reticulum of hepatocytes, so it builds up as PAS-positive, diastase-resistant globules, injuring the liver. Low levels in the blood leave the lungs unprotected from neutrophil elastase, causing panacinar emphysema in the lower lobes.'],
  ["Bridging fibrosis with lymphocytes around portal tracts and positive anti-smooth muscle antibodies", "This is autoimmune hepatitis, which would not explain the lung disease."]
 ],
 a:4,
 x:'α1-antitrypsin is a protease inhibitor made in the liver. Emphysema in a young person or a never-smoker, lower-lobe predominance, panacinar pattern, unexplained liver disease or neonatal cholestasis should prompt testing. Smoking greatly speeds lung damage. Treatment: smoking avoidance, IV α1-antitrypsin replacement (helps the lungs, not the liver), vaccination and, if needed, lung or liver transplant. Inheritance is autosomal codominant, so first-degree relatives should be tested.',
 k:'α1-antitrypsin deficiency causes panacinar lower-lobe emphysema in young people and liver disease from misfolded protein trapped in the ER, seen as PAS-positive, diastase-resistant globules in hepatocytes.'
},
{
 id:'rn13', s:'Renal', d:'Physiology',
 q:'A 23-year-old woman comes to the clinic because of 1 year of leg cramps, tiredness, and tingling in her hands, worse after long runs. She runs on her college cross-country team and has had two episodes in which her calves locked up during races. She also craves salty snacks and urinates at night twice. She has had no vomiting, diarrhea, headaches, palpitations or weight change. Her periods are regular. She says she eats a balanced diet and takes only a daily multivitamin. A teammate had an eating disorder, and her coach asked her privately about laxatives and diuretics; she denied using either. Her parents are not related. Her older brother has had \'low potassium\' found on blood tests but has never been evaluated. Temperature is 36.7°C, pulse is 62/min and blood pressure is 102/64 mm Hg, without orthostatic change. Body mass index is 21. She has no tooth erosion, calluses on her knuckles or swelling of the salivary glands. Tapping in front of her ear makes the corner of her mouth twitch. The rest of the examination is normal. Her blood and urine results are shown. A urine drug screen for diuretics, sent twice on separate days without notice, is negative both times. Renal ultrasound is normal, without stones or calcification.',
 ex:[
  {"t":"table","title":"Blood and urine results","head":["Test","Patient","Normal"],"rows":[["Serum potassium (mEq/L)","2.9","3.5–5.0"],["Serum bicarbonate (mEq/L)","32","22–28"],["Serum magnesium (mg/dL)","1.1","1.7–2.2"],["Serum calcium (mg/dL)","9.4","8.5–10.5"],["Plasma renin activity","High","—"],["Plasma aldosterone","High","—"],["Urine chloride (mEq/L)","64","Under 20 suggests vomiting"],["Urine calcium-to-creatinine ratio","0.02 (low)","0.1–0.2"],["Urine diuretic screen","Negative (twice)","—"]]}
 ],
 ask:'A defect in which transporter best explains these findings?',
 c:[
  ['Sodium-chloride cotransporter in the distal convoluted tubule', 'Correct. This is Gitelman syndrome. Loss of NCC function acts like a lifelong thiazide: salt wasting raises renin and aldosterone, which drive potassium and hydrogen loss (hypokalemic metabolic alkalosis). Like thiazides, it lowers urine calcium and causes low magnesium.'],
  ['H+-ATPase in α-intercalated cells', 'Its failure causes distal renal tubular acidosis, a metabolic acidosis.'],
  ['Sodium-potassium-2-chloride cotransporter in the thick ascending limb', 'Bartter syndrome acts like a loop diuretic: similar alkalosis and low potassium, but urine calcium is high, and it usually presents in infancy or childhood.'],
  ['Epithelial sodium channel (gain of function) in the collecting duct', 'Liddle syndrome causes hypertension with low renin and low aldosterone.'],
  ['Sodium-hydrogen exchanger in the proximal tubule', 'Proximal tubule defects tend to cause acidosis, not alkalosis.'],
  ["Mineralocorticoid receptor (gain of function)", "Constant receptor activation causes high blood pressure with low renin, not low blood pressure with high renin."]
 ],
 a:0,
 x:'Approach to hypokalemic metabolic alkalosis: low urine chloride (under 20 mEq/L) means vomiting or past diuretic use; high urine chloride with low or normal blood pressure means current diuretics, Bartter syndrome or Gitelman syndrome; high urine chloride with high blood pressure means mineralocorticoid excess (primary aldosteronism, Cushing syndrome, licorice, Liddle syndrome). Negative diuretic screens point to a tubular disorder. Low urine calcium and low magnesium separate Gitelman from Bartter. Treatment: potassium and magnesium supplements, liberal salt, sometimes amiloride or spironolactone.',
 k:'Gitelman syndrome (NCC defect in the distal convoluted tubule) mimics thiazide use: hypokalemic metabolic alkalosis, low magnesium and low urine calcium, with high renin and aldosterone and normal blood pressure.'
},
{
 id:'gi19', s:'Gastrointestinal', d:'Histology',
 q:'A 56-year-old man comes to the clinic because of 8 months of watery, greasy diarrhea, 4 to 6 times a day, and a 14-kg weight loss despite eating normally. For 5 years before that he had pain and swelling that came and went in his knees, wrists and ankles; he was treated with NSAIDs and, for 6 months, methotrexate for presumed seronegative arthritis without benefit. Over the last 2 months his wife has noticed that he forgets recent conversations, and he has had trouble seeing objects that move up and down. He has had intermittent low-grade fevers. He worked for 30 years on a dairy farm, does not smoke and drinks alcohol rarely. He has not traveled outside the country. He takes no medications now. Temperature is 37.9°C, pulse is 92/min and blood pressure is 106/64 mm Hg. He is thin, with darkened skin on his face and arms. There are enlarged, nontender lymph nodes in the neck and armpits. The abdomen is mildly distended and soft. The knees are warm without effusions. When he chews, his eyes move in slow rhythmic convergence. Upward and downward gaze is limited. His laboratory results are shown. Tissue transglutaminase IgA is negative with a normal total IgA, and stool cultures, ova and parasite testing and Clostridioides difficile testing are negative. Upper endoscopy shows pale yellow, shaggy patches in the duodenum, and biopsies are taken.',
 labs:[['Hemoglobin','10.1 g/dL'], ['Mean corpuscular volume','84 fL'], ['Albumin','2.4 g/dL'], ['CRP','5.6 mg/dL'], ['Fecal fat','Increased on quantitative testing'], ['D-xylose absorption','Low'], ['Vitamin D, 25-hydroxy','11 ng/mL'], ['INR','1.5']],
 ask:'Which finding is most likely on the duodenal biopsy?',
 c:[
  ['Villous atrophy with crypt hyperplasia and intraepithelial lymphocytes', 'Celiac disease; his tissue transglutaminase test is negative with normal IgA.'],
  ['Lamina propria packed with foamy macrophages containing PAS-positive material', 'Correct. This is Whipple disease, from Tropheryma whipplei, a gram-positive actinomycete. Infected macrophages fill the lamina propria and block lymphatics, causing fat malabsorption. It is classically seen in middle-aged White men with farm or soil exposure. Arthritis often comes years before the diarrhea; brain involvement causes memory loss and oculomasticatory myorhythmia.'],
  ['Pear-shaped trophozoites attached to the surface of the villi', 'Giardiasis; stool studies are negative, and giardiasis does not cause arthritis or brain findings.'],
  ['Absent plasma cells in the lamina propria', 'Seen in common variable immunodeficiency.'],
  ['Clear vacuoles in enterocytes with no β-lipoprotein in the blood', 'Abetalipoproteinemia presents in childhood with acanthocytes and very low lipids.'],
  ["Granulomas with acid-fast bacilli in the lamina propria", "Mycobacterium avium complex can look similar but stains acid-fast and usually affects people with advanced HIV."]
 ],
 a:1,
 x:'Whipple disease affects many organs: joints, gut, lymph nodes, heart (culture-negative endocarditis), skin (darkening) and brain. Immunosuppressants given for presumed arthritis can make it worse. Diagnosis: duodenal biopsy with PAS-positive macrophages, confirmed by PCR. Treatment: ceftriaxone followed by trimethoprim-sulfamethoxazole for about a year; without treatment it is fatal.',
 k:'Whipple disease (Tropheryma whipplei) causes arthritis, malabsorption, lymph node swelling and neurologic signs; duodenal biopsy shows PAS-positive foamy macrophages in the lamina propria.'
},
{
 id:'ne16', s:'Neurology', d:'Anatomy',
 q:'A 54-year-old man is brought to the emergency department 2 hours after sudden dizziness, vomiting and trouble walking began while he was lifting heavy boxes at work. He felt a sharp pain on the right side of his neck a day earlier while turning his head quickly during a chiropractic adjustment. He has hypertension treated with amlodipine and smokes half a pack a day. He works as a warehouse supervisor and drinks two beers on weekends. He has no history of migraine or stroke. Temperature is 36.9°C, pulse is 88/min, respirations are 16/min and blood pressure is 164/92 mm Hg. He is alert and oriented, and language is normal. His voice is hoarse, and he coughs when sipping water. The right side of the palate does not rise when he says \'ah\', and the uvula deviates to the left. The right pupil is 2 mm and the left is 4 mm; the right eyelid droops slightly, and the right side of his face is dry. There is nystagmus beating to the left. Pinprick and temperature sensation are lost on the right side of the face and on the left arm, trunk and leg. Light touch, vibration and joint position are normal everywhere. Strength is 5/5 in all limbs. Finger-to-nose testing is clumsy on the right, and he falls to the right when he tries to walk. The tongue protrudes in the midline. Reflexes are symmetric. A noncontrast head CT shows no bleeding. His results are shown.',
 ex:[
  {"t":"record","title":"Imaging","sections":[{"h":"MRI brain","rows":[["Diffusion-weighted images","Acute infarct in the right lateral medulla and a small area of the right inferior cerebellar hemisphere"]]},{"h":"CT angiography of the neck","rows":[["Right vertebral artery","Tapered narrowing with an intimal flap at the C1–C2 level (dissection)"],["Left vertebral artery","Normal"],["Carotid arteries","Normal"]]}]}
 ],
 ask:'Which branch was most likely cut off by the dissection, and which structure explains the loss of pain and temperature on his left body?',
 c:[
  ['Right anterior spinal artery; the right medial lemniscus', 'Medial medullary syndrome causes opposite-side weakness, opposite-side loss of vibration and position, and same-side tongue deviation. His strength, proprioception and tongue are normal.'],
  ['Right posterior cerebral artery; the right thalamus', 'Thalamic stroke causes opposite-side sensory loss of all types and often visual field loss.'],
  ['Right posterior inferior cerebellar artery; the right lateral spinothalamic tract, which carries fibers that crossed from the left side', 'Correct. This is lateral medullary (Wallenberg) syndrome. The spinothalamic tract in the lateral medulla carries pain and temperature from the opposite body. The spinal trigeminal nucleus and tract cause loss on the same side of the face. The nucleus ambiguus (hoarseness, poor swallowing), descending sympathetic fibers (Horner syndrome), vestibular nuclei (vertigo, nystagmus) and inferior cerebellar peduncle (same-side ataxia) are also involved.'],
  ['Basilar artery; both corticospinal tracts', 'Would cause weakness or locked-in syndrome.'],
  ['Right anterior inferior cerebellar artery; the left spinothalamic tract in the pons', 'Lateral pontine syndrome also causes facial paralysis and hearing loss, which he does not have.'],
  ["Right superior cerebellar artery; the right cerebellar hemisphere", "This artery supplies the upper cerebellum; it does not explain the hoarseness, trouble swallowing and loss of pain on the face."]
 ],
 a:2,
 x:'Vertebral artery dissection, often after neck trauma or manipulation, is a common cause of stroke in younger adults and can block the PICA. Crossed sensory loss (face on one side, body on the other) points to the brainstem. The nucleus ambiguus symptoms are specific to the PICA territory. Medial structures (corticospinal tract, medial lemniscus, hypoglossal nerve) are spared.',
 k:'Lateral medullary (Wallenberg) syndrome from PICA or vertebral occlusion: same-side facial pain and temperature loss, opposite-side body pain and temperature loss, hoarseness and dysphagia, Horner syndrome, vertigo and same-side ataxia, with strength spared.'
},
{
 id:'ps12', s:'Psychiatry', d:'Behavioral science',
 q:'A 71-year-old man comes to the clinic for a routine visit to refill his blood pressure medicine. His wife of 45 years died of pancreatic cancer 7 months ago. Since then he has lost 8 kg, wakes at 3 AM most nights and cannot get back to sleep, and has stopped going to his woodworking club and church. He says he feels \'like a burden\' to his daughter, who lives 2 hours away, and that \'nothing will get better at my age\'. He has trouble concentrating on the newspaper. He has hypertension, type 2 diabetes and chronic back pain from a fall at work. His medications are lisinopril, metformin and oxycodone 5 mg as needed, which he has been taking \'a few more\' of lately. He drinks 4 or 5 glasses of whiskey each evening, up from 1 glass before his wife died. He is a retired police officer and keeps his service handgun at home. His brother died by suicide at 50. His daughter calls him every Sunday, but he has not visited her since the funeral. He has never seen a mental health professional. Temperature is 36.7°C, pulse is 76/min and blood pressure is 142/86 mm Hg. He is well groomed but speaks slowly and makes little eye contact. His mood is \'empty\', and his affect is constricted. He denies hallucinations. He is oriented, and memory testing is normal. A depression screening questionnaire score is 19 (moderately severe). Hemoglobin A1c is 7.2%, and TSH, vitamin B12 and sodium are normal.',
 ask:'Which is the most appropriate next step by the physician?',
 c:[
  ['Start an SSRI and schedule a follow-up visit in 6 weeks', 'Treatment is needed, but safety must be assessed first, and follow-up should be much sooner.'],
  ['Prescribe a sleeping pill to help with his early waking', 'Sedatives with alcohol and opioids raise overdose risk and do not treat depression.'],
  ['Refer him to a grief support group and refill his medications', 'Support groups can help but do not address immediate risk; refilling opioids without a safety assessment is unsafe.'],
  ['Ask him directly whether he has had thoughts of ending his life, whether he has a plan, and about access to his handgun', 'Correct. He has many risk factors for completed suicide: older White man, recently widowed, major depression, heavy alcohol use, access to opioids and a firearm, chronic pain, a family history of suicide and feeling like a burden. Asking directly does not increase risk; it is needed to judge his immediate safety and plan care, including removing the gun and limiting medication supply.'],
  ['Reassure him that grief after the death of a spouse usually improves with time', 'His symptoms (weight loss, early waking, hopelessness, feeling like a burden) at 7 months fit major depression, not normal grief. Reassurance alone misses a dangerous situation.'],
  ["Admit him to the psychiatric unit involuntarily now", "Involuntary admission needs an assessment of risk first, which starts with asking him directly."]
 ],
 a:3,
 x:'Suicide risk factors: male sex, older age, previous attempts (strongest), depression and other psychiatric illness, alcohol or drug use, access to firearms (the most lethal method in the US), chronic illness and pain, recent loss, living alone, family history. Older men have the highest rate of completed suicide. Ask about ideation, plan, intent, means and preparation. Firearm removal and safety planning lower risk. Persistent complex bereavement or depression after loss should be treated.',
 k:'Ask directly about suicidal thoughts, plans and access to firearms in high-risk patients; asking does not increase risk. Older men who are widowed, depressed, drinking and have a gun are at very high risk.'
},
{
 id:'en14', s:'Endocrine', d:'Physiology',
 q:'A 29-year-old woman comes to the clinic because a home pregnancy test was positive this morning. Her last menstrual period began 6 weeks ago. Three years ago she was diagnosed with Graves disease, with weight loss, a fast heart rate and bulging eyes, and she was treated with radioactive iodine. Four months after treatment she became tired and cold and gained weight, and she was started on levothyroxine. On a dose of 100 μg daily her TSH has been normal for 2 years; her last TSH, 4 months ago, was 1.8 μU/mL. She takes her levothyroxine every morning on an empty stomach, 1 hour before breakfast, and she started a prenatal vitamin with iron and calcium last week, which she takes with breakfast. She has not had nausea or vomiting. She works as an elementary school teacher, does not smoke and does not drink alcohol. This is her first pregnancy. She has had no palpitations, heat intolerance, weight loss or neck swelling. Her mother has hypothyroidism, and her sister has celiac disease. She has not had any iodine contrast studies. Temperature is 36.8°C, pulse is 72/min and blood pressure is 112/70 mm Hg. Her eyes are slightly prominent without redness. The thyroid is not palpable. Transvaginal ultrasound shows a single living intrauterine pregnancy of 6 weeks. Her thyroid tests today are shown.',
 ex:[
  {"t":"table","title":"Thyroid tests","head":["Test","4 months ago","Today","Pregnancy target"],"rows":[["TSH (μU/mL)","1.8","4.6","Under 2.5 in the first trimester"],["Free T4 (ng/dL)","1.3","1.0","Normal range"],["TSH receptor-stimulating antibodies","—","Positive (low level)","—"]]}
 ],
 ask:'Which change in pregnancy most directly explains why she needs more levothyroxine?',
 c:[
  ['Her prenatal vitamin increases levothyroxine absorption', 'Iron and calcium reduce absorption, so she should take them at least 4 hours apart from levothyroxine. This adds to the problem but is not caused by pregnancy itself.'],
  ['The placenta converts T4 into the more active T3', 'The placenta mainly converts T4 into inactive reverse T3 (by type 3 deiodinase), which contributes, but the main effect is higher binding globulin.'],
  ['hCG suppresses the pituitary\'s production of TSH', 'hCG weakly stimulates the TSH receptor and lowers TSH in normal pregnancy; it does not explain a higher dose requirement.'],
  ['Graves disease antibodies block the thyroid gland', 'Her gland was ablated; she depends entirely on levothyroxine. Her stimulating antibodies matter for the fetus (risk of fetal hyperthyroidism), not her dose.'],
  ['Estrogen increases liver production of thyroxine-binding globulin, so more T4 is bound and less is free', 'Correct. Rising estrogen raises thyroxine-binding globulin, so more hormone is needed to keep the free level normal. Placental enzymes also break down T4, and the fetus depends on maternal T4 early in pregnancy. Most women need a dose increase of about 25–30% as soon as pregnancy is confirmed.'],
  ["Faster clearance of levothyroxine by the kidneys in pregnancy", "Higher kidney blood flow in pregnancy has a minor effect; the main change is more binding protein and placental breakdown of T4."]
 ],
 a:4,
 x:'In pregnancy, total T4 and T3 rise because thyroxine-binding globulin rises; free levels stay about normal in healthy women. Untreated maternal hypothyroidism early in pregnancy is linked to lower IQ in children, miscarriage and preeclampsia. TSH receptor antibodies from past Graves disease can cross the placenta even after ablation, so the fetus should be monitored. Hormone-binding globulins also rise with oral estrogen.',
 k:'Pregnancy raises levothyroxine needs because estrogen increases thyroxine-binding globulin; increase the dose by about 25–30% when pregnancy is confirmed and separate it from iron and calcium.'
},
{
 id:'hm15', s:'Heme & onc', d:'Pathology',
 q:'A 71-year-old man comes to the clinic because of 3 weeks of increasing tiredness, shortness of breath when he climbs stairs and yellowing of his eyes. Two years ago a routine blood count showed a high lymphocyte count, and he was told he had a \'slow-growing blood condition\' that needed only monitoring. He has had no fevers, night sweats or bleeding. He has hypertension and takes amlodipine. He started no new medications, and he has not traveled. He is a retired accountant who lives with his wife and plays golf twice a week, although he stopped last week because he felt too tired. He drinks one glass of wine with dinner and has never smoked. His brother had a \'lymphoma\' at 75. Temperature is 37.0°C, pulse is 104/min, respirations are 18/min and blood pressure is 132/76 mm Hg. His conjunctivae are pale and his sclerae are yellow. There are painless, rubbery lymph nodes 1–2 cm across in the neck, armpits and groin. The spleen tip is palpable 4 cm below the left costal margin. There is no rash or bruising. His blood count and smear are shown. Urine is dark, and a dipstick shows bilirubin-negative urine with high urobilinogen.',
 labs:[['Hemoglobin','7.6 g/dL (11.8 g/dL six months ago)'], ['Mean corpuscular volume','104 fL'], ['Reticulocytes','12%'], ['White cells','46,000/mm³ (88% small mature lymphocytes)'], ['Platelets','168,000/mm³'], ['Peripheral smear','Many fragile lymphocytes broken during slide preparation; many small round red cells without central pallor; polychromasia'], ['Indirect bilirubin','3.8 mg/dL'], ['LDH','520 U/L'], ['Haptoglobin','Undetectable'], ['Direct antiglobulin (Coombs) test','Positive for IgG; negative for C3'], ['Flow cytometry of blood lymphocytes','B cells expressing CD5, CD19, CD20 (dim) and CD23']],
 ask:'Where are his red cells mainly being destroyed, and by what mechanism?',
 c:[
  ['In the spleen, by macrophages that bind IgG on the red cells and remove pieces of membrane', 'Correct. He has chronic lymphocytic leukemia complicated by warm autoimmune hemolytic anemia. IgG-coated red cells are caught by Fc receptors on splenic macrophages, which remove bits of membrane (making spherocytes) or engulf whole cells. This is extravascular hemolysis.'],
  ['In the liver, by IgM antibodies that fix complement at cold temperatures', 'Cold agglutinin disease is IgM and C3-positive, often with symptoms in cold fingers and ears.'],
  ['In the bone marrow, by leukemic cells crowding out red cell precursors', 'Marrow crowding lowers reticulocytes; his reticulocytes are high, meaning the marrow is responding.'],
  ['Inside blood vessels, by complement that forms membrane attack complexes', 'Intravascular hemolysis is typical of IgM cold agglutinin disease with strong complement activation or of ABO-incompatible transfusion; his Coombs test is negative for C3.'],
  ['Inside red cells, by oxidant damage to hemoglobin', 'Oxidant hemolysis (G6PD deficiency) causes bite cells and Heinz bodies with a negative Coombs test.'],
  ['In small vessels, by shearing on fibrin strands', 'Microangiopathic hemolysis causes schistocytes and a negative Coombs test.']
 ],
 a:0,
 x:'Chronic lymphocytic leukemia is the most common leukemia in older adults in Western countries: small mature B cells (CD5+, CD23+) and smudge cells on the smear. Autoimmune complications include warm autoimmune hemolytic anemia and immune thrombocytopenia. Other complications: hypogammaglobulinemia with infections and transformation to aggressive lymphoma (Richter transformation). Warm AIHA is treated with corticosteroids, with rituximab or treatment of the leukemia if needed. The high MCV here reflects many large reticulocytes.',
 k:'Chronic lymphocytic leukemia can cause warm autoimmune hemolytic anemia: IgG-coated red cells are removed by splenic macrophages (extravascular hemolysis), producing spherocytes and a positive direct Coombs test.'
},
{
 id:'im12', s:'Immunology', d:'Immunology',
 q:'A 7-month-old boy is brought to the clinic because of a skin infection on his thigh that has not healed after 4 weeks of antibiotics. He has had three similar infections, along with an infection of the gums. At birth his umbilical cord did not separate until he was 5 weeks old, and the stump became red and swollen. He was born at term after an uncomplicated pregnancy. His parents are first cousins. An older sister is healthy; a brother died at 10 months of \'blood poisoning\'. He has received routine vaccines without problems and has had normal responses to colds. He feeds well but is at the 15th percentile for weight. Temperature is 37.8°C, pulse is 128/min and respirations are 32/min. On the right thigh there is a 4-cm area of red, hard, painful skin with a shallow ulcer. The ulcer has no pus despite its size. The gums are red, swollen and bleed easily. There are no enlarged lymph nodes, and the liver and spleen are normal size. Laboratory results are shown. A biopsy of the edge of the ulcer shows bacteria and inflammation in the dermis with almost no neutrophils in the tissue, although blood vessels in the area are packed with neutrophils.',
 labs:[['White cells','46,000/mm³'], ['Neutrophils','78% (absolute 35,900/mm³)'], ['Lymphocytes','18%'], ['Hemoglobin','11.2 g/dL'], ['Platelets','380,000/mm³'], ['IgG, IgA, IgM','Normal for age'], ['Dihydrorhodamine test','Normal'], ['Wound culture','Staphylococcus aureus and Pseudomonas aeruginosa']],
 ask:'Flow cytometry of his neutrophils is most likely to show absence of which molecule?',
 c:[
  ['Sialyl Lewis X, the selectin ligand', 'Leukocyte adhesion deficiency type 2 blocks rolling; it also causes the rare Bombay blood type, short stature and intellectual disability.'],
  ['CD18, the β2 integrin subunit', 'Correct. Leukocyte adhesion deficiency type 1 (autosomal recessive) removes CD18, so neutrophils cannot form integrins such as LFA-1 to bind ICAM-1 and stick firmly to endothelium. They cannot leave the blood, so the blood count is very high but infected tissue has no pus. Delayed cord separation and gum disease are classic.'],
  ['gp91phox, a subunit of NADPH oxidase', 'Chronic granulomatous disease causes abscesses with pus and granulomas, and the dihydrorhodamine test is abnormal; his is normal.'],
  ['CD55 and CD59', 'Their loss causes paroxysmal nocturnal hemoglobinuria, a complement-mediated hemolysis.'],
  ['Myeloperoxidase', 'Myeloperoxidase deficiency is common and usually mild, with occasional Candida infections; pus forms normally.'],
  ['CD40 ligand on T cells', 'Hyper-IgM syndrome causes low IgG and IgA with high IgM and Pneumocystis infections.']
 ],
 a:1,
 x:'Neutrophil steps: rolling (selectins and sialyl Lewis X), firm adhesion (integrins with CD18 binding ICAM-1), transmigration (PECAM-1), chemotaxis, phagocytosis and killing (NADPH oxidase, myeloperoxidase). LAD-1 causes delayed umbilical cord separation (over 30 days), recurrent bacterial skin and mucosal infections without pus, poor wound healing, periodontitis and very high neutrophil counts. Hematopoietic stem cell transplant can cure it.',
 k:'Leukocyte adhesion deficiency type 1 (absent CD18) causes delayed cord separation, infections without pus and very high blood neutrophil counts, because neutrophils cannot adhere firmly and leave vessels.'
},
{
 id:'ms15', s:'Musculoskeletal', d:'Pathology',
 q:'A 74-year-old woman comes to the emergency department because of 2 days of pain, swelling and warmth in her right knee. She has been unable to put full weight on it. She had a similar, milder episode in her left wrist a year ago that settled after a week of naproxen. She has hypertension, chronic kidney disease stage 3 and hypothyroidism. She has also had high calcium on two blood tests, which her doctor planned to investigate. Her medications are amlodipine, levothyroxine and omeprazole; she does not take a diuretic or aspirin. She lives alone, gardens daily and walks a small dog. She drinks wine occasionally and eats little red meat. She had a total hip replacement on the left 6 years ago. Her mother had \'arthritis in the knees\' late in life. She has noticed no change in her weight, bowel habits or energy. She has had no recent injury, skin infection or urinary symptoms. Temperature is 37.8°C, pulse is 94/min and blood pressure is 146/82 mm Hg. The right knee is warm, swollen and tender with a large effusion and limited motion. There are no tophi, skin breaks or rash. Other joints are normal. Her results are shown. Arthrocentesis yields cloudy yellow fluid.',
 labs:[['White cells (blood)','10,800/mm³'], ['ESR','58 mm/h'], ['Uric acid','6.2 mg/dL'], ['Calcium','10.9 mg/dL'], ['Phosphate','2.4 mg/dL'], ['Magnesium','1.6 mg/dL'], ['PTH','92 pg/mL (high)'], ['Creatinine','1.3 mg/dL'], ['Knee x-ray','Thin line of calcification in the meniscus and articular cartilage'], ['Synovial fluid white cells','22,000/mm³ (85% neutrophils)'], ['Synovial fluid Gram stain','No organisms']],
 ask:'Under polarized light, the synovial fluid is most likely to show which crystals?',
 c:[
  ['Maltese cross-shaped crystals', 'Cholesterol or lipid liquid crystals; they are not the cause of acute inflammatory arthritis like this.'],
  ['Large numbers of bacteria within neutrophils', 'Septic arthritis must be ruled out, but the Gram stain is negative and the culture is pending.'],
  ['Rhomboid-shaped crystals that are weakly positively birefringent (blue when parallel to the compensator axis)', 'Correct. This is acute calcium pyrophosphate crystal arthritis (pseudogout). Chondrocalcinosis on x-ray and her hyperparathyroidism and low magnesium are risk factors. Calcium pyrophosphate crystals are rhomboid and weakly positively birefringent.'],
  ['Shiny coin-like clumps seen only with special stains', 'Basic calcium phosphate (hydroxyapatite) crystals are too small for light microscopy; they cause Milwaukee shoulder.'],
  ['Needle-shaped crystals that are strongly negatively birefringent (yellow when parallel)', 'Monosodium urate crystals of gout; her uric acid is normal and the knee is more typical of pseudogout in an older woman with chondrocalcinosis.'],
  ['Flat, notched rectangular plates', 'Cholesterol crystals in chronic effusions, such as in rheumatoid arthritis.']
 ],
 a:2,
 x:'Calcium pyrophosphate deposition disease: most often in the knees and wrists of older adults. Risk factors: aging, osteoarthritis, hyperparathyroidism, hemochromatosis, hypomagnesemia, hypophosphatasia and hypothyroidism. A young person with chondrocalcinosis should be checked for these. Treatment of attacks: joint aspiration and steroid injection, NSAIDs, colchicine or oral steroids. Mnemonic: gout crystals are yellow parallel (negative); pseudogout crystals are blue parallel (positive).',
 k:'Pseudogout (calcium pyrophosphate deposition) causes rhomboid, weakly positively birefringent crystals and chondrocalcinosis; look for hyperparathyroidism, low magnesium and hemochromatosis.'
},
{
 id:'sk11', s:'Skin', d:'Histology',
 q:'A 52-year-old woman comes to the clinic because of 2 months of painful mouth sores that make it hard to eat and, for 3 weeks, blisters on her chest, back and scalp that break easily and leave raw, crusted areas. The blisters do not itch much but hurt. She has lost 5 kg because eating is painful. She has hypothyroidism treated with levothyroxine and takes no other medications, supplements or new products. She has not been sick, and she has never had cold sores or genital herpes. She works as a high school chemistry teacher and lives with her husband. She does not smoke or drink alcohol. Her family is of Ashkenazi Jewish ancestry. Temperature is 37.4°C, pulse is 96/min and blood pressure is 118/72 mm Hg. There are shallow, painful erosions on her gums, inner cheeks and soft palate. On the trunk and scalp there are many flaccid blisters and larger eroded patches with crusts. Gentle sideways pressure on normal-appearing skin next to a blister causes the top layer to slide off. The eyes and genitals are not involved. Results of a biopsy from the edge of a new blister and of blood tests are shown.',
 ex:[
  {"t":"record","title":"Biopsy and blood results","sections":[{"h":"Light microscopy","rows":[["Blister location","Just above the basal layer of the epidermis"],["Epidermal cells","Separated from each other and rounded, floating in the blister"],["Basal layer","Attached to the basement membrane, like a row of tombstones"],["Dermis","Mild inflammation with a few eosinophils"]]},{"h":"Direct immunofluorescence","rows":[["Pattern","IgG and C3 in a net-like pattern between keratinocytes throughout the epidermis"]]},{"h":"Blood","rows":[["Hemoglobin","11.6 g/dL"],["Albumin","3.0 g/dL"],["Herpes simplex PCR of blister fluid","Negative"]]}]}
 ],
 ask:'Her antibodies most directly target a protein in which structure?',
 c:[
  ['Hemidesmosomes, which anchor basal cells to the basement membrane', 'Antibodies against hemidesmosome proteins (BP180, BP230) cause bullous pemphigoid: tense blisters below the epidermis with linear staining and little mouth involvement.'],
  ['Tight junctions between the outermost keratinocytes', 'Tight junctions are not the target in blistering autoimmune diseases.'],
  ['Tissue transglutaminase in the dermal papillae', 'Dermatitis herpetiformis shows granular IgA at the tips of dermal papillae with itchy grouped blisters.'],
  ['Desmosomes, which link neighboring keratinocytes through desmoglein 3 (and desmoglein 1)', 'Correct. This is pemphigus vulgaris. IgG against desmogleins in desmosomes separates keratinocytes from each other (acantholysis) above the basal layer, causing flaccid blisters, mouth erosions and a positive Nikolsky sign. This is a type II hypersensitivity reaction.'],
  ['Gap junctions made of connexins', 'Gap junctions allow small molecules to pass between cells; they are not targeted in pemphigus.'],
  ['Type VII collagen anchoring fibrils in the dermis', 'Targeted in epidermolysis bullosa acquisita, which causes blisters below the basement membrane at sites of trauma.']
 ],
 a:3,
 x:'Cell junctions: tight junctions (claudins, occludins) seal spaces; adherens junctions (cadherins with actin); desmosomes (desmogleins with keratin intermediate filaments) give strength between cells; gap junctions (connexins) allow communication; hemidesmosomes (integrins, BP180) anchor basal cells to the basement membrane. Pemphigus vulgaris often starts in the mouth and can be fatal without treatment from fluid loss and infection. Treatment: corticosteroids and rituximab. Some drugs (penicillamine, captopril) can trigger pemphigus.',
 k:'Pemphigus vulgaris: IgG against desmoglein 3 in desmosomes causes acantholysis above the basal layer, flaccid blisters, mouth erosions, a positive Nikolsky sign and net-like intercellular immunofluorescence.'
},
{
 id:'bc13', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 19-year-old man is brought to the emergency department because of sudden weakness of his left arm and leg and slurred speech that began 2 hours ago. He has no headache. He has had poor vision since childhood and wears thick glasses for nearsightedness; at 14 the lenses in both eyes were found to be displaced downward. He had a blood clot in his right leg at 17 after a long car trip and took warfarin for 6 months. He has mild learning difficulties and finished high school with extra help. He works as a stock clerk. He does not smoke or use drugs. His parents are second cousins. A younger sister has similar eye problems. He takes no medications or vitamins. Temperature is 36.8°C, pulse is 76/min and blood pressure is 124/76 mm Hg. He is 191 cm tall and thin, with long arms and fingers. His chest bone is sunken. His joints are not unusually flexible. The skin over his cheeks is flushed. Left arm and leg strength is 2/5, with a left facial droop sparing the forehead. Heart sounds are normal, with no murmur. MRI shows an acute infarct in the right middle cerebral artery territory. Echocardiography shows a normal aortic root and no shunt. His laboratory results are shown.',
 labs:[['Plasma total homocysteine','182 μmol/L (normal under 15)'], ['Plasma methionine','High'], ['Plasma cystine','Low'], ['Vitamin B12','Normal'], ['Folate','Normal'], ['Methylmalonic acid','Normal'], ['Factor V Leiden and prothrombin gene','Not detected'], ['LDL cholesterol','98 mg/dL']],
 ask:'Which enzyme is most likely deficient, and which treatment may lower his homocysteine?',
 c:[
  ['Methylenetetrahydrofolate reductase; high-dose folate', 'Severe MTHFR deficiency raises homocysteine with low or normal methionine.'],
  ['Fibrillin-1; β-blocker to protect the aorta', 'Marfan syndrome has upward lens displacement, a dilated aortic root and normal homocysteine.'],
  ['Cystathionase; vitamin C', 'Cystathionase deficiency causes harmless cystathioninuria, not clots.'],
  ['Methylmalonyl-CoA mutase; low-protein diet', 'Causes methylmalonic acidemia with metabolic acidosis in infancy.'],
  ['Cystathionine β-synthase; high-dose pyridoxine (vitamin B6)', 'Correct. This is classic homocystinuria (autosomal recessive). Homocysteine cannot combine with serine to make cystathionine, so homocysteine and methionine build up and cystine falls. About half respond to B6, the enzyme\'s cofactor. Others are treated with a low-methionine diet, betaine and cysteine supplements.'],
  ['Methionine synthase; vitamin B12 injections', 'Methionine synthase defects or B12 deficiency raise homocysteine but lower methionine, and methylmalonic acid is often high with B12 deficiency.']
 ],
 a:4,
 x:'Homocystinuria can look like Marfan syndrome (tall, long limbs, sunken chest) but differs in key ways: downward lens displacement, intellectual disability, blood clots (arterial and venous) and normal joints and aortic root. High homocysteine damages endothelium. Patients must avoid nitrous oxide anesthesia, which worsens homocysteine, and need anticoagulation planning around surgery.',
 k:'Classic homocystinuria (cystathionine β-synthase deficiency) causes a Marfan-like body, downward lens dislocation, intellectual disability and thrombosis, with high homocysteine and methionine; some respond to vitamin B6.'
},
{
 id:'gp20', s:'General principles', d:'Histology',
 q:'A 14-month-old girl is brought to the clinic because she is not yet sitting without support or babbling. Her parents also say her face has become \'coarse\' over several months and her gums have grown over her teeth. She has had many ear infections and two pneumonias. She was born at term with a weight of 2.4 kg and had dislocated hips and clubfeet at birth. She has had stiffness of her fingers and shoulders. Her parents are healthy and not related, and her 4-year-old brother is developing normally. Temperature is 37.1°C, pulse is 128/min and respirations are 36/min. She is below the 3rd percentile for length. Her facial features are coarse, with a flat nasal bridge, thick lips and an enlarged tongue. The gums are thickened. Her corneas are clear. A soft systolic murmur is heard. The liver is palpable 3 cm below the right costal margin. Her finger joints and shoulders have limited movement. The spine has a small hump at the junction of the chest and lower back. Urine screening for glycosaminoglycans is normal. Hearing testing shows a mild loss on both sides, and an echocardiogram shows thickened mitral valve leaflets with mild leakage. A skeletal survey shows broad ribs and beak-shaped vertebrae in the upper lumbar spine. Her test results are shown, along with an electron microscopy finding from cultured skin fibroblasts.',
 ex:[
  {"t":"table","title":"Enzyme activity","head":["Lysosomal enzyme","Inside cultured fibroblasts","In plasma"],"rows":[["β-hexosaminidase","Very low","Very high"],["Arylsulfatase A","Very low","Very high"],["α-L-iduronidase","Very low","Very high"],["Acid phosphatase (not targeted by the same tag)","Normal","Normal"]]},
  {"t":"record","title":"Electron microscopy of fibroblasts","sections":[{"h":"Finding","rows":[["Cytoplasm","Many dense membrane-bound inclusions filled with undigested material"]]}]}
 ],
 ask:'Which step in protein processing is most likely defective?',
 c:[
  ['Adding phosphate to mannose residues on lysosomal enzymes in the Golgi apparatus', 'Correct. This is I-cell disease (mucolipidosis type II), from absent N-acetylglucosamine-1-phosphotransferase. Without mannose-6-phosphate tags, lysosomal enzymes are not sorted to lysosomes; they are secreted into the blood instead, and undigested material fills inclusion bodies.'],
  ['Hydroxylating proline residues in collagen', 'Defective in scurvy; it does not affect lysosomal enzyme sorting.'],
  ['Transporting proteins from the cytoplasm into peroxisomes', 'Peroxisome import defects cause Zellweger syndrome, with liver and brain disease and very long-chain fatty acid buildup.'],
  ['Adding ubiquitin to misfolded proteins for destruction by proteasomes', 'Proteasome defects do not explain lysosomal enzymes being lost into the plasma.'],
  ['Making a single lysosomal enzyme, α-L-iduronidase', 'A single enzyme defect (Hurler syndrome) would leave other lysosomal enzymes normal and cause glycosaminoglycans in urine and corneal clouding.'],
  ['Removing the signal peptide in the rough endoplasmic reticulum', 'Signal peptidase defects would affect many secreted and membrane proteins, not only lysosomal enzymes.']
 ],
 a:0,
 x:'Protein trafficking: proteins made in the rough ER are modified in the Golgi. Lysosomal enzymes receive mannose-6-phosphate in the cis-Golgi, which binds receptors that send them to lysosomes. In I-cell disease, enzymes go out of the cell by default. Features: coarse facial features, gum overgrowth, joint stiffness, clubfeet, growth failure and early death, with high plasma lysosomal enzymes.',
 k:'I-cell disease is a failure to add mannose-6-phosphate to lysosomal enzymes in the Golgi, so enzymes are secreted into blood and cells fill with inclusion bodies; it causes coarse features and gum overgrowth.'
},
{
 id:'mu21', s:'Multisystem', d:'Microbiology',
 q:'A 36-year-old man is brought to the emergency department by his sister because of 2 weeks of worsening headache, fever and nausea. Over the last 2 days he has become confused and sleepy, and his vision has become blurred. He has HIV that was diagnosed 5 years ago; he stopped antiretroviral therapy 18 months ago after losing his job and insurance. He has had painful swallowing and white patches in his mouth for a month. He lives with his sister, works occasionally in landscaping and has a pet parrot. He has not traveled outside the country. He smokes half a pack a day and uses marijuana. Temperature is 38.4°C, pulse is 104/min, respirations are 18/min and blood pressure is 138/84 mm Hg. He is oriented to person only. There is white plaque on the palate that scrapes off. His neck is mildly stiff. Both optic discs are swollen. There are a few small skin-colored bumps with a central dip on his face. No focal weakness is found. A noncontrast head CT shows no mass or bleeding. His laboratory results and a lumbar puncture are shown.',
 labs:[['CD4 count','28/mm³'], ['HIV RNA','480,000 copies/mL'], ['Sodium','131 mEq/L'], ['Serum cryptococcal antigen','Positive, high titer'], ['CSF opening pressure','38 cm H2O (normal 10–20)'], ['CSF white cells','22/mm³ (mostly lymphocytes)'], ['CSF protein','86 mg/dL'], ['CSF glucose','32 mg/dL (serum 96 mg/dL)'], ['CSF India ink stain','Round yeast with wide clear halos'], ['CSF Gram stain','No bacteria']],
 ask:'In addition to repeated lumbar punctures to lower the pressure, which initial treatment is most appropriate?',
 c:[
  ['Fluconazole alone, with antiretroviral therapy started the same day', 'Fluconazole alone is weaker for induction, and immediate antiretrovirals raise the risk of IRIS in cryptococcal meningitis.'],
  ['Liposomal amphotericin B with flucytosine, delaying antiretroviral therapy for several weeks', 'Correct. This is cryptococcal meningitis. Induction with amphotericin B (binds ergosterol and forms pores) and flucytosine (converted to 5-fluorouracil inside fungal cells) is followed by fluconazole. Starting antiretrovirals right away raises the risk of deadly immune reconstitution inflammatory syndrome, so they are started 4–6 weeks later.'],
  ['Intravenous dexamethasone with fluconazole', 'Steroids worsen outcomes in HIV-associated cryptococcal meningitis.'],
  ['Ceftriaxone, vancomycin and ampicillin', 'Treat bacterial meningitis; the CSF shows encapsulated yeast.'],
  ['Caspofungin', 'Echinocandins have no useful activity against Cryptococcus.'],
  ['Pyrimethamine, sulfadiazine and leucovorin', 'Treat toxoplasmosis, which causes ring-enhancing brain masses.']
 ],
 a:1,
 x:'Cryptococcus neoformans is an encapsulated yeast found in soil and bird (especially pigeon) droppings. It causes meningitis when CD4 counts fall below 100. Very high opening pressure is common and is a main cause of death and vision loss; it is treated with repeated lumbar punctures. The capsule is seen with India ink and detected by antigen tests. Skin lesions can look like molluscum contagiosum.',
 k:'Cryptococcal meningitis in advanced HIV causes headache, high CSF pressure and encapsulated yeast on India ink; treat with amphotericin B plus flucytosine, drain CSF, and delay antiretrovirals several weeks.'
},
{
 id:'bs14', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A research team studies whether drinking coffee is linked to pancreatic cancer. They enroll 400 adults with newly diagnosed pancreatic cancer from 12 hospitals and 400 adults of similar age and sex without cancer, who were admitted to the same hospitals for other conditions such as fractures and hernias. Trained interviewers use a structured questionnaire to ask about coffee drinking over the previous 10 years, as well as smoking, alcohol, diet, diabetes and family history. People who drink 3 or more cups a day are classified as heavy coffee drinkers. The crude results suggest a strong link. Response rates were 92% among cases and 88% among controls, and interviewers did not know the study hypothesis. About 60% of the cases and 30% of the controls were current or former smokers. Because heavy coffee drinkers in this population are much more likely to smoke, and smoking is a known cause of pancreatic cancer, the team then analyzes the data separately for smokers and nonsmokers. The results are shown. A journal reviewer comments that the control patients were chosen from the same hospitals and asks whether any of their conditions might be related to coffee. The investigators reply that patients with digestive disorders were excluded from the control group.',
 ex:[
  {"t":"table","title":"Heavy coffee drinking among cases and controls","head":["Group","Cases (heavy / not heavy)","Controls (heavy / not heavy)","Odds ratio"],"rows":[["All participants","220 / 180","140 / 260","2.3"],["Smokers only","180 / 60","90 / 30","1.0"],["Nonsmokers only","40 / 120","50 / 230","1.5 (95% CI 0.9–2.4)"]]}
 ],
 ask:'Which conclusion is best supported by these results?',
 c:[
  ['Recall bias explains all of the crude association', 'Recall bias may play some role, but the stratified results show that smoking explains most of it.'],
  ['Smoking is an effect modifier, because the odds ratios differ between smokers and nonsmokers', 'Effect modification means the association is truly different in subgroups. Here neither subgroup shows a significant association; the main finding is that the crude result is explained by smoking.'],
  ['Smoking confounds the crude association; within smokers and nonsmokers, coffee is not significantly associated with pancreatic cancer', 'Correct. The crude odds ratio of 2.3 shrinks to about 1.0 in smokers and 1.5 (with a confidence interval including 1) in nonsmokers. Smoking is linked to both coffee drinking and cancer and is not on the path between them, so it is a confounder.'],
  ['The odds ratio of 2.3 is the best estimate of the effect of coffee', 'The crude estimate is distorted by smoking; the stratified estimates are better.'],
  ['Coffee drinking causes pancreatic cancer through its effect on smoking', 'Coffee does not cause smoking; smoking is not on the causal path between coffee and cancer.'],
  ['Coffee protects against pancreatic cancer among smokers', 'An odds ratio of about 1.0 shows no association, not protection.']
 ],
 a:2,
 x:'A confounder is linked to both the exposure and the outcome and is not an intermediate step. It can be handled in design (randomization, restriction, matching) or analysis (stratification, multivariable adjustment). When stratum-specific estimates are similar to each other but differ from the crude estimate, the factor is a confounder. When stratum-specific estimates differ meaningfully from each other, the factor is an effect modifier. Choosing hospital controls whose conditions are linked to the exposure would cause selection bias (Berkson bias).',
 k:'A confounder is associated with both exposure and outcome; stratifying by it changes the crude association. Different stratum results that are each real suggest effect modification.'
},
{
 id:'et15', s:'Ethics & communication', d:'Behavioral science',
 q:'A 46-year-old man comes to the clinic for a follow-up visit for high blood pressure and fatty liver disease. He drinks 6 to 8 beers most nights and more on weekends. Last month he was stopped by police for speeding after drinking but was below the legal limit. His wife has told him she is worried. He has tried to cut back twice for a few days but \'it didn\'t stick\'. He says he enjoys drinking with his friends after work and that it helps him relax, but adds, \'I know I probably drink more than I should. I just don\'t know if I can stop, and I\'m not sure I want to.\' He has never had withdrawal symptoms or a seizure. He takes lisinopril. He works as a construction foreman and has two teenage children. He smokes a pack a day and is not interested in quitting today. He has no history of depression and denies thoughts of self-harm. On a screening questionnaire, he scores in the range that suggests harmful drinking. He says his father \'drank himself to death\' at 58. Temperature is 36.8°C, pulse is 84/min and blood pressure is 148/94 mm Hg. Body mass index is 31. The liver edge is palpable and smooth. There are no tremors or spider angiomas. His laboratory results are shown. The physician has 10 minutes left in the visit and wants to help him move toward change.',
 labs:[['AST','78 U/L'], ['ALT','52 U/L'], ['γ-Glutamyl transferase','186 U/L'], ['Mean corpuscular volume','101 fL'], ['Platelets','168,000/mm³'], ['Triglycerides','310 mg/dL']],
 ask:'Which response by the physician is most appropriate?',
 c:[
  ['\'Your liver tests show damage, so you need to stop drinking completely starting today.\'', 'Confrontation and direct orders tend to increase resistance in someone who is ambivalent.'],
  ['\'Many people drink like you do; it\'s probably fine if you cut back a little on weekends.\'', 'This minimizes a serious problem and gives inaccurate reassurance.'],
  ['\'Why haven\'t you been able to stop drinking on your own?\'', '\'Why\' questions can sound judgmental and lead to defensiveness.'],
  ['\'It sounds like part of you enjoys drinking and part of you is worried about where it\'s heading. What concerns you most about it?\'', 'Correct. He is in the contemplation stage of change, feeling ambivalent. Motivational interviewing reflects both sides of the ambivalence with empathy and invites him to state his own reasons to change, which strengthens motivation.'],
  ['\'Let\'s schedule you for an inpatient detoxification program this week.\'', 'He is not yet ready for action, and he has no history of withdrawal requiring inpatient care.'],
  ['\'I\'ll prescribe disulfiram so that drinking makes you sick.\'', 'Disulfiram needs a committed, motivated patient and is not a first step for someone undecided about change.']
 ],
 a:3,
 x:'Stages of change: precontemplation (not considering change), contemplation (ambivalent), preparation (planning soon), action (making changes), maintenance (keeping them up) and relapse. Motivational interviewing uses open questions, affirmations, reflections and summaries, and helps patients resolve ambivalence in their own words. His labs (AST-to-ALT ratio over 2, high GGT, high MCV) fit alcohol-related liver injury.',
 k:'For an ambivalent patient (contemplation stage), use motivational interviewing: reflect both sides of the ambivalence and ask open questions to draw out the patient\'s own reasons for change.'
},
{
 id:'rp20', s:'Reproductive', d:'Histology',
 q:'A 61-year-old woman comes to the clinic because of vaginal bleeding for 2 months. Her periods stopped at age 51, and she has not had any bleeding since until now. She has also noticed breast tenderness and a feeling of fullness in her lower abdomen. She has never taken hormone therapy and uses no creams or supplements. She has type 2 diabetes treated with metformin and hypertension treated with losartan. She has two children. Her last cervical screening, 2 years ago, was normal. She works as a librarian, does not smoke and drinks alcohol rarely. Her mother had colon cancer at 72. Temperature is 36.8°C, pulse is 78/min and blood pressure is 136/82 mm Hg. Body mass index is 29. The breasts are mildly tender without masses. Pelvic examination shows a small amount of blood from the cervical opening and a firm, smooth, mobile 9-cm mass in the right adnexa. The vaginal lining is pink and moist, not thin. Transvaginal ultrasound shows a solid right ovarian mass and an endometrium thickened to 16 mm. An endometrial biopsy shows complex hyperplasia without atypia. The ovarian mass is removed. Microscopy shows sheets of cells with pale, grooved \'coffee-bean\' nuclei arranged around small spaces filled with pink material. Her blood test results are shown.',
 labs:[['Estradiol','98 pg/mL (high for postmenopausal)'], ['FSH','6 mIU/mL (low for postmenopausal)'], ['Inhibin B','Very high'], ['CA-125','28 U/mL'], ['α-fetoprotein','Normal'], ['β-hCG','Negative'], ['Hemoglobin A1c','7.0%']],
 ask:'Which ovarian cell type is this tumor most likely derived from, and why is the endometrium thickened?',
 c:[
  ['Germ cells; the tumor makes hCG', 'Choriocarcinoma or other germ cell tumors make hCG or AFP, which are normal here.'],
  ['Theca cells and fibroblasts; the tumor makes androgens', 'Thecomas can make estrogen, and fibromas are hormonally inactive (and can cause Meigs syndrome), but coffee-bean nuclei and Call-Exner bodies are granulosa features.'],
  ['Sertoli-Leydig cells; the tumor makes testosterone', 'Sertoli-Leydig cell tumors cause virilization, not estrogen effects.'],
  ['Surface epithelial cells; the tumor makes CA-125, which stimulates the endometrium', 'Serous carcinoma comes from surface epithelium; CA-125 is a marker, not a hormone, and her CA-125 is normal.'],
  ['Granulosa cells; the tumor makes estrogen, which stimulates the endometrium', 'Correct. This is an adult granulosa cell tumor, a sex cord-stromal tumor. Call-Exner bodies (small spaces with pink material) and coffee-bean nuclei are typical. The tumor makes estrogen (causing endometrial hyperplasia, bleeding and breast tenderness) and inhibin, which suppresses FSH and is a tumor marker.'],
  ['Metastatic stomach cells; the tumor makes mucin', 'Krukenberg tumors show signet-ring cells and usually affect both ovaries.']
 ],
 a:4,
 x:'Ovarian tumor groups: surface epithelial (most common; serous, mucinous, endometrioid, clear cell), germ cell (teratoma, dysgerminoma, yolk sac, choriocarcinoma) and sex cord-stromal (granulosa cell, thecoma, fibroma, Sertoli-Leydig). Estrogen from a granulosa cell tumor causes early puberty in girls and abnormal bleeding with endometrial hyperplasia or cancer in older women. Inhibin is used for monitoring after surgery.',
 k:'Adult granulosa cell tumors make estrogen (causing postmenopausal bleeding and endometrial hyperplasia) and inhibin; histology shows coffee-bean nuclei and Call-Exner bodies.'
},
{
 "id": "bs15",
 "s": "Biostatistics & epidemiology",
 "d": "Biostatistics",
 "q": "A third-year medical student is preparing for a journal club and reads the abstract shown. Her preceptor, a family physician, has many patients over 65 with high blood pressure and asks whether the results should change her practice. The student notes that the trial was paid for by the company that makes the drug and that the authors report receiving consulting fees from the company. She also finds that 640 people were screened and 236 were excluded, most because they already had heart failure or kidney disease. The preceptor points out that her clinic patients are, on average, older and have more medical problems than the people enrolled. She asks the student to explain to the group what the numbers mean for an individual patient, and how many patients she would have to treat for one to benefit. The student recalls that the absolute risk reduction is the difference in event rates between groups, and that the number needed to treat is its reciprocal.",
 "ex": [
 {
 "t": "record",
 "title": "Abstract",
 "sections": [
 {
 "h": "Title",
 "text": "Drug Z versus placebo added to usual therapy in older adults with hypertension: a randomized, double-blind trial"
 },
 {
 "h": "Methods",
 "text": "Adults aged 65–80 with systolic blood pressure of 150 mm Hg or more despite two drugs were randomly assigned to drug Z or placebo and followed for 3 years. The primary outcome was stroke, heart attack or cardiovascular death. Analysis was by intention to treat."
 },
 {
 "h": "Results",
 "text": "404 participants were randomized (202 per group); 96% completed follow-up. The primary outcome occurred in 24 of 202 (11.9%) with placebo and 16 of 202 (7.9%) with drug Z (hazard ratio 0.66; 95% CI 0.35–1.24; p = 0.19). Systolic blood pressure fell 9 mm Hg more with drug Z. Dizziness was more common with drug Z (14% vs 6%)."
 },
 {
 "h": "Conclusion",
 "text": "Drug Z lowered blood pressure and reduced cardiovascular events by one third in older adults."
 }
 ]
 }
 ],
 "ask": "Which statement about this study is most accurate?",
 "c": [
 [
 "The reduction in the primary outcome is not statistically significant, so the abstract's conclusion about events overstates the findings",
 "Correct. The confidence interval for the hazard ratio (0.35–1.24) includes 1, and p = 0.19. The trial may have been too small to detect a benefit, but it did not show one. Only the blood pressure effect is clearly shown."
 ],
 [
 "The trial shows that about 25 patients must be treated for 3 years to prevent one event",
 "The absolute difference is 4% (11.9% minus 7.9%), which gives 25, but because the difference is not significant, this estimate is not reliable and cannot be used to claim benefit."
 ],
 [
 "Drug Z reduced events by one third, a clinically important benefit shown by the trial",
 "A one-third relative reduction is the point estimate, but the interval includes no effect and even harm."
 ],
 [
 "Because the analysis was by intention to treat, the result proves drug Z has no effect",
 "Intention to treat keeps the benefit of randomization; a nonsignificant result in a small trial does not prove the drug has no effect (a possible type II error)."
 ],
 [
 "Industry funding means the results must be false",
 "Funding is a possible source of bias to keep in mind, but it does not make the results false."
 ],
 [
 "The results apply directly to the preceptor's older, sicker patients",
 "The excluded people (with heart failure or kidney disease) resemble her patients, which limits how far the results can be generalized (external validity)."
 ]
 ],
 "a": 0,
 "x": "Read the results, not just the conclusion. A confidence interval for a ratio that crosses 1 (or a p value above 0.05) means the difference could be due to chance. Small trials risk type II error. Relative risk reductions sound larger than absolute ones. Also judge external validity: whether the trial population looks like your patients.",
 "k": "A hazard ratio whose 95% CI includes 1 is not statistically significant; an abstract's conclusion can overstate nonsignificant results."
 },
{
 "id": "bs16",
 "s": "Biostatistics & epidemiology",
 "d": "Biostatistics",
 "q": "A pulmonologist reviews the abstract shown before deciding whether to recommend the supplement to her patients with chronic obstructive pulmonary disease. She notices that the study began with 5,000 participants and that the follow-up rate differed between groups. In the methods section, the authors explain that participants who stopped responding to the yearly questionnaire were treated as having no hospitalization. Participants who took the supplement were more often college educated, more likely to exercise and less likely to smoke at the start. The authors adjusted for age, sex and smoking status at enrollment but not for later changes in smoking. The pulmonologist also notes that many people who left the study in the nonsupplement group did so after moving into nursing homes, and the authors did not report reasons for loss in the supplement group. A colleague says the large sample size makes the results trustworthy. The pulmonologist decides to look for the most serious threat to the study's internal validity before discussing it at a departmental meeting.",
 "ex": [
 {
 "t": "record",
 "title": "Abstract",
 "sections": [
 {
 "h": "Title",
 "text": "Vitamin D supplement use and hospitalization in adults with COPD: a prospective cohort study"
 },
 {
 "h": "Methods",
 "text": "Adults with COPD reported supplement use at enrollment and were followed for 6 years by yearly questionnaire and hospital records. Hazard ratios were adjusted for age, sex and smoking status at enrollment."
 },
 {
 "h": "Results",
 "text": "Of 5,000 participants, 2,100 used the supplement. Follow-up was complete for 92% of users and 61% of nonusers. Hospitalization for COPD occurred in 14% of users and 22% of nonusers (adjusted hazard ratio 0.62; 95% CI 0.54–0.71)."
 },
 {
 "h": "Conclusion",
 "text": "Vitamin D supplements may reduce hospitalization in COPD."
 }
 ]
 }
 ],
 "ask": "Which problem is most likely to have biased the results?",
 "c": [
 [
 "Recall bias in reporting supplement use",
 "Supplement use was recorded at enrollment, before any outcome, so later outcomes could not change how people remembered their use."
 ],
 [
 "Unequal loss to follow-up, with sicker nonusers more likely to drop out and be counted as not hospitalized",
 "Correct. Attrition bias: 39% of nonusers were lost, often when they moved into nursing homes, and missing people were counted as having no hospitalization. Losses that differ between groups and relate to the outcome bias the comparison."
 ],
 [
 "Lead-time bias",
 "Lead-time bias applies to screening tests that find disease earlier; this study does not compare times of diagnosis."
 ],
 [
 "Too few participants to detect a difference",
 "The study is large, and the confidence interval is narrow; the problem is bias, not chance."
 ],
 [
 "The Hawthorne effect from being observed",
 "Both groups were observed the same way, so the Hawthorne effect would not create a difference between them."
 ],
 [
 "Measurement bias from using hospital records",
 "Hospital records are an objective source used for both groups; the main problem is the missing data, which was handled differently from the true outcome."
 ]
 ],
 "a": 1,
 "x": "Attrition bias is a form of selection bias in prospective studies: when people lost to follow-up differ between groups in ways related to the outcome, the remaining comparison is distorted. Also consider healthy-user bias here: supplement users were more educated, exercised more and smoked less, which can cause residual confounding even after adjustment.",
 "k": "Unequal, outcome-related loss to follow-up in a cohort study (attrition bias) can create a false association."
 },
{
 "id": "bs17",
 "s": "Biostatistics & epidemiology",
 "d": "Biostatistics",
 "q": "An infectious disease physician is asked to decide whether her hospital should switch from a 14-day course of an intravenous antibiotic to a 7-day oral course for uncomplicated gram-negative bloodstream infections. She reads the abstract of a trial designed to answer this question. The trial was designed as a noninferiority study; before it began, the investigators and an expert panel agreed that a difference of up to 10 percentage points in treatment failure would be clinically acceptable given the advantages of oral therapy, such as no IV line, shorter hospital stays and fewer line infections. Patients were enrolled at 18 hospitals, and those with abscesses, neutropenia or infected devices were excluded. The physician also checks the per-protocol analysis, which gives similar results. Her pharmacy committee asks her to summarize the result in one sentence. A committee member who is not a physician asks whether 'noninferior' means the oral course is better.",
 "ex": [
 {
 "t": "record",
 "title": "Abstract",
 "sections": [
 {
 "h": "Title",
 "text": "Seven days of oral therapy versus 14 days of intravenous therapy for uncomplicated gram-negative bacteremia: a randomized noninferiority trial"
 },
 {
 "h": "Methods",
 "text": "Adults with uncomplicated gram-negative bacteremia who were stable on day 3 were randomly assigned to 7 days of an oral antibiotic or 14 days of an intravenous antibiotic. Primary outcome: treatment failure at 90 days (death, relapse or new complications). Prespecified noninferiority margin: 10 percentage points."
 },
 {
 "h": "Results",
 "text": "Treatment failure: 12.0% with oral therapy and 10.5% with intravenous therapy (difference 1.5 percentage points; 95% CI −3.8 to 6.8). Line infections occurred in 0% and 3% of patients, respectively."
 }
 ]
 }
 ],
 "ask": "Which conclusion is best supported?",
 "c": [
 [
 "The oral course is superior, because it caused fewer line infections",
 "Fewer line infections is a secondary benefit; superiority on the primary outcome would need an interval entirely below 0."
 ],
 [
 "The trial is inconclusive, because the confidence interval includes 0",
 "In a noninferiority trial, crossing 0 is expected; the key comparison is with the margin."
 ],
 [
 "The oral course is noninferior, because the upper end of the confidence interval for the difference is below the 10-point margin",
 "Correct. In a noninferiority trial, the whole confidence interval for the excess failure rate must lie below the margin. The upper limit (6.8) is below 10, so the oral course is not unacceptably worse."
 ],
 [
 "The oral course is inferior, because its failure rate is higher",
 "A 1.5-point higher point estimate is within the agreed margin and the interval excludes a difference of 10 points."
 ],
 [
 "The two treatments are equivalent within 1.5 percentage points",
 "1.5 is the point estimate; the interval shows the true difference could be up to 6.8 points."
 ],
 [
 "No conclusion is possible without a placebo group",
 "A placebo group would be unethical in bacteremia; noninferiority trials compare a new treatment against an effective standard."
 ]
 ],
 "a": 2,
 "x": "Noninferiority trials ask whether a new treatment is not worse than the standard by more than a prespecified margin. Look at the confidence interval for the difference: if its worse limit stays inside the margin, noninferiority is shown. Per-protocol and intention-to-treat analyses should agree, because intention to treat can make treatments look more similar.",
 "k": "Noninferiority is shown when the entire confidence interval for the difference lies on the acceptable side of the prespecified margin."
 },
{
 "id": "bs18",
 "s": "Biostatistics & epidemiology",
 "d": "Biostatistics",
 "q": "A 58-year-old man with type 2 diabetes brings a printed advertisement to his clinic visit and asks whether he should switch to the advertised drug. He has had diabetes for 8 years and takes metformin and a sulfonylurea. His most recent hemoglobin A1c was 7.4%. He has no history of heart attack, stroke or kidney disease. He walks 30 minutes a day, does not smoke and takes atorvastatin and lisinopril. His blood pressure today is 128/78 mm Hg, and his estimated glomerular filtration rate is 82 mL/min. He says the advertisement makes the drug sound like it will 'cut his heart risk in half.' The physician reads the small print, which describes the trial behind the claim. The trial enrolled adults with type 2 diabetes and established cardiovascular disease and followed them for 3 years. His 10-year cardiovascular risk calculated in the clinic is about 9%. He asks whether the drug is worth the higher cost. The physician wants to explain the claim in absolute terms and to consider whether the trial population matches this patient.",
 "ex": [
 {
 "t": "record",
 "title": "Advertisement",
 "sections": [
 {
 "h": "Headline",
 "text": "CUTS THE RISK OF HEART-RELATED DEATH BY 50%!*"
 },
 {
 "h": "Body",
 "text": "Ask your doctor about drug G, the once-daily tablet that helps you control blood sugar and protect your heart."
 },
 {
 "h": "*Small print",
 "text": "In a 3-year trial of 6,000 adults with type 2 diabetes and established cardiovascular disease, cardiovascular death occurred in 2.0% of patients taking drug G and 4.0% of patients taking placebo, both added to usual care. Common side effects: genital yeast infections (6% vs 1%), urinary tract infections."
 }
 ]
 }
 ],
 "ask": "Which statement best describes the evidence behind the advertisement's claim?",
 "c": [
 [
 "Half of all patients who take drug G avoid a heart-related death",
 "The 50% applies to the risk of death, which was small to begin with; it does not mean half of patients are spared."
 ],
 [
 "The number needed to treat is 2",
 "This is the reciprocal of the relative risk reduction (0.5), not of the absolute risk reduction."
 ],
 [
 "The number needed to harm for genital yeast infection is 50",
 "The absolute increase is 5% (6% minus 1%), so the number needed to harm is 20, not 50."
 ],
 [
 "The absolute risk reduction is 2 percentage points over 3 years, about 50 people treated to prevent one death, in a population at higher risk than this patient",
 "Correct. 4.0% minus 2.0% is an absolute reduction of 2%, so NNT = 1/0.02 = 50. The 50% figure is a relative reduction, and the trial enrolled people with known cardiovascular disease, whose baseline risk is higher than his."
 ],
 [
 "His benefit would be larger than in the trial, because his A1c is above target",
 "Benefit depends mainly on baseline cardiovascular risk, which is lower for him than for trial participants."
 ],
 [
 "The claim cannot be judged without a p value",
 "The absolute and relative risks can be compared and judged clinically from the numbers given; the p value adds information about chance, but the main issue here is how the result is framed."
 ]
 ],
 "a": 3,
 "x": "Advertisements usually report relative risk reductions, which sound large. Convert to absolute terms: ARR = control rate − treatment rate; NNT = 1/ARR. Benefit depends on baseline risk, so results from high-risk trial groups overstate benefit for lower-risk patients. Do the same for harms: NNH = 1/absolute risk increase.",
 "k": "A relative risk reduction overstates benefit when baseline risk is low; translate to ARR and NNT and check that the trial population matches the patient."
 },
{
 "id": "cv23",
 "s": "Cardiovascular",
 "d": "Pharmacology",
 "q": "A cardiologist is visited by a pharmaceutical representative who leaves a glossy leaflet for a new oral anticoagulant for atrial fibrillation. The cardiologist's practice has many older patients with atrial fibrillation, and several have kidney disease or a history of falls. She reads the leaflet, which is shown, and then reviews the trial publication. The trial enrolled 14,000 patients with atrial fibrillation and at least one stroke risk factor and compared the new drug with warfarin. Patients with creatinine clearance below 30 mL/min were excluded. Time in the therapeutic range for warfarin was 58%, lower than in most well-run anticoagulation clinics. The primary efficacy outcome was stroke or systemic embolism, and the primary safety outcome was major bleeding. Results are reported per 100 patient-years. The representative emphasizes that the drug is 'superior to warfarin.' The leaflet uses large type for the relative reductions and small type for the absolute event rates. The cardiologist wants to judge which claim in the leaflet is best supported by the data before discussing it with her partners.",
 "ex": [
 {
 "t": "record",
 "title": "Advertising leaflet",
 "sections": [
 {
 "h": "Claims",
 "text": "1. Superior stroke prevention compared with warfarin. 2. Less major bleeding than warfarin. 3. Safe in all patients with kidney disease. 4. No monitoring needed."
 },
 {
 "h": "Trial results (per 100 patient-years)",
 "text": "Stroke or systemic embolism: 1.3 vs 1.6 (hazard ratio 0.81; 95% CI 0.66–0.99). Major bleeding: 3.4 vs 3.6 (hazard ratio 0.94; 95% CI 0.82–1.08). Intracranial bleeding: 0.3 vs 0.7 (hazard ratio 0.43; 95% CI 0.30–0.62). Gastrointestinal bleeding: 1.5 vs 1.0 (hazard ratio 1.50; 95% CI 1.19–1.89)."
 }
 ]
 }
 ],
 "ask": "Which claim in the leaflet is best supported by the trial results?",
 "c": [
 [
 "Less major bleeding than warfarin",
 "The confidence interval for major bleeding (0.82–1.08) includes 1, so no difference was shown; gastrointestinal bleeding was actually higher."
 ],
 [
 "Safe in all patients with kidney disease",
 "Patients with severe kidney disease were excluded, so the trial says nothing about them."
 ],
 [
 "No monitoring needed",
 "Routine INR checks are not needed, but kidney function and adherence still need monitoring, and the trial did not test a no-monitoring strategy."
 ],
 [
 "Lower gastrointestinal bleeding than warfarin",
 "Gastrointestinal bleeding was higher with the new drug (hazard ratio 1.50, interval above 1)."
 ],
 [
 "Superior stroke prevention compared with warfarin, although the absolute difference is small and warfarin control in the trial was below average",
 "Correct. The hazard ratio of 0.81 has a confidence interval that excludes 1 (0.66–0.99), so the difference is statistically significant. The absolute reduction is 0.3 events per 100 patient-years, and poor warfarin control may have made warfarin look worse."
 ],
 [
 "Fewer intracranial bleeds, because the new drug is a direct factor Xa inhibitor with no interaction with any food or drug",
 "Fewer intracranial bleeds is supported by the data, but the mechanism claim is wrong: direct oral anticoagulants interact with strong CYP3A4 and P-glycoprotein inhibitors and inducers."
 ]
 ],
 "a": 4,
 "x": "When reading promotional material, match each claim to the primary data: a hazard ratio is significant only if its confidence interval excludes 1. Check who was excluded, how the comparator performed (time in therapeutic range for warfarin) and absolute differences. Secondary outcomes can show harm hidden by composite outcomes.",
 "k": "Judge drug claims against the trial's confidence intervals, exclusions and comparator quality; a significant hazard ratio has a CI that excludes 1."
 },
{
 "id": "et16",
 "s": "Ethics & communication",
 "d": "Ethics",
 "q": "A 72-year-old woman admitted for pneumonia receives a 10-fold overdose of intravenous insulin on the medical ward and develops a blood glucose of 31 mg/dL with confusion. She is treated with intravenous dextrose and recovers fully. A review of the event finds the following. The physician wrote the order in the electronic record as '10 units/hr', but a free-text comment field also showed '100 units in 100 mL', and the pharmacy prepared the bag correctly. The nurse programmed the infusion pump at 100 units/hr instead of 10, reading the wrong number from the order screen. The pump has a drug library with dose limits, but the hospital's pumps had not been updated, so no alert appeared. The nurse was caring for seven patients that night, two more than usual, because of staff illness. A second nurse check is required for insulin infusions, but the second nurse was busy and signed the check without looking at the pump. This was the third insulin pump error in the hospital this year. The nurse is upset and asks whether she will be fired. The patient's family has been told about the error. The hospital's patient safety committee meets the next week to review the root cause analysis. Committee members propose several possible actions, and the chief medical officer asks which one would be most effective at preventing a repeat.",
 "ask": "Which action by the hospital is most likely to prevent similar errors in the future?",
 "c": [
 [
 "Fire the nurse who programmed the pump",
 "Punishing individuals for system errors discourages reporting and does not fix the conditions that led to the error; a just culture holds people accountable for reckless behavior, not honest mistakes."
 ],
 [
 "Require all nurses to complete an online module on insulin safety",
 "Education is a weak intervention on its own, because it relies on memory and attention under the same pressures that caused the error."
 ],
 [
 "Add a third nurse check for insulin infusions",
 "Adding more manual checks is weak when the existing double check already failed under workload pressure."
 ],
 [
 "Remind staff to be more careful during busy shifts",
 "Reminders and warnings are the weakest kind of fix and do not change the system."
 ],
 [
 "Stop using insulin infusions on the medical ward",
 "This would remove a needed treatment from patients and is not proportionate to the problem."
 ],
 [
 "Update the pump drug library with hard dose limits for insulin and redesign the order screen so the infusion rate is shown in one clear place",
 "Correct. The error came from several weak points in the system (the Swiss cheese model). Forcing functions and automated checks, such as hard dose limits, are the strongest fixes, and removing confusing information from the screen addresses the original cause."
 ]
 ],
 "a": 5,
 "x": "Patient safety favors system fixes over blame. Intervention strength: strongest are forcing functions, automation and standardization (pump hard limits, removing confusing order text); intermediate are checklists and staffing changes; weakest are education, reminders and new policies. A root cause analysis looks for latent conditions, such as understaffing and outdated pumps, as well as the active error.",
 "k": "After a medical error, prefer strong system fixes (forcing functions, automation, standardization) over education, reminders or blaming individuals."
 },
{
 "id": "et17",
 "s": "Ethics & communication",
 "d": "Behavioral science",
 "q": "An internal medicine resident is reviewing a patient safety event from the previous week. A 64-year-old man was admitted with a gastrointestinal bleed. During the day, the team learned that his potassium was 2.9 mEq/L and planned to recheck it at 10 PM after giving oral potassium. At the evening sign-out, the day intern gave a quick verbal list of 18 patients to the night intern in a noisy hallway while being paged. The potassium recheck was not mentioned, and the written sign-out list had not been updated since the morning. The 10 PM potassium was 2.6 mEq/L, but no one saw the result until morning rounds. Overnight the patient had runs of ventricular ectopy on telemetry, which resolved after potassium replacement in the morning. He was not harmed. The night intern says she had no way of knowing about the pending test. The program director asks the residents to suggest a change. Several residents say they are too busy at sign-out to give more detail. The hospital has no standard sign-out format. Residents use a mix of handwritten notes, printed lists and memory. Interns rotate every 4 weeks, and night coverage is shared among several teams with about 60 patients in total. A similar missed result occurred on another team last month.",
 "ask": "Which change is most likely to prevent this kind of event?",
 "c": [
 [
 "A standardized, structured handoff with a written summary, an action list with pending results and a read-back by the receiver, done in a quiet place",
 "Correct. Communication failures at handoffs are a leading cause of preventable harm. Structured handoff tools that include illness severity, an action list, situation awareness and contingency plans, plus synthesis by the receiver, reduce errors."
 ],
 [
 "Require the day intern to stay until all pending results are back",
 "This extends duty hours, increases fatigue and does not address how information is passed on."
 ],
 [
 "Ask the night intern to review every chart in detail on arrival",
 "Reviewing 18 charts at the start of the night is impractical and does not guarantee pending tasks are found."
 ],
 [
 "Discipline the day intern for leaving out the potassium",
 "Blaming one person does not fix the lack of a standard process, which would allow the same error with anyone."
 ],
 [
 "Have the laboratory call every abnormal result to the attending physician",
 "Calling every abnormal value would overload the attending; this was a handoff failure, although critical-value calls are useful for dangerous results."
 ],
 [
 "Stop overnight laboratory testing",
 "Testing overnight is sometimes needed; removing it would harm patients."
 ]
 ],
 "a": 0,
 "x": "Handoffs are high-risk moments. Standardized formats (such as I-PASS: illness severity, patient summary, action list, situation awareness and contingency planning, synthesis by receiver) with written and verbal parts, in a quiet setting, reduce preventable adverse events. This was a near miss with no harm, but it should still be reported and studied.",
 "k": "Structured, standardized handoffs with an action list and receiver read-back reduce communication errors at sign-out."
 },
{
 "id": "et18",
 "s": "Ethics & communication",
 "d": "Ethics",
 "q": "A second-year resident is about to give a dose of intravenous vancomycin to a 46-year-old woman with cellulitis when she notices that the label on the bag shows another patient's name. The other patient, in the next room, has the same last name and a similar first name. The resident stops and does not give the drug. She checks the patient's wristband, confirms the mismatch and calls the pharmacy, which sends the correct bag within 30 minutes. The patient receives her own dose without harm. The patient did not notice anything. The resident's senior tells her that, since nothing happened, there is no need to report it and that reports 'only create paperwork and get people in trouble.' The hospital has an anonymous online safety reporting system, and staff are encouraged to report events without fear of punishment. Two weeks earlier, a nurse on the same unit had nearly given the wrong patient a blood thinner because of a similar name mix-up. The unit is busy, and the resident has four new admissions waiting. She is worried that reporting might reflect badly on the pharmacy technician, whom she likes. The resident wonders what she should do next.",
 "ask": "Which is the most appropriate next step for the resident?",
 "c": [
 [
 "Do nothing, because the patient was not harmed",
 "Near misses show system weaknesses as clearly as harmful errors; ignoring them misses the chance to prevent future harm."
 ],
 [
 "Report the near miss through the hospital's safety reporting system",
 "Correct. A near miss is an error caught before it reaches the patient. Reporting it lets the hospital find patterns (two name mix-ups on one unit) and fix the system, such as name alerts or separating patients with similar names."
 ],
 [
 "Tell the patient that a serious error was made and apologize",
 "Disclosure is required for errors that reach the patient. This error was caught before reaching her; reporting, not disclosure, is the key step, although some hospitals encourage telling patients about near misses too."
 ],
 [
 "Report the pharmacist to the state board of pharmacy",
 "The cause appears to be a system problem with similar names; reporting to a licensing board is for misconduct or impairment."
 ],
 [
 "Write an incident note in the patient's medical record describing the error",
 "Incident reports are kept separate from the medical record; the chart should document only the clinical facts of care."
 ],
 [
 "Wait to see whether it happens again before reporting",
 "A similar event already occurred; waiting allows further risk."
 ]
 ],
 "a": 1,
 "x": "Adverse event: harm from medical care. Near miss: an error that is caught before it reaches the patient. Both should be reported in a just culture that focuses on system fixes. Patient identification errors are prevented by using two identifiers, name alerts and barcode scanning.",
 "k": "Near misses should be reported through the safety reporting system so system weaknesses can be fixed before harm occurs."
 },
{
 "id": "et19",
 "s": "Ethics & communication",
 "d": "Ethics",
 "q": "A family physician in a small group practice is approached by a sales representative from a company that makes a new brand-name drug for overactive bladder. The representative invites the physician and her spouse to a dinner at an expensive restaurant, followed by a weekend at a resort, where a company-paid speaker will give a one-hour talk about the drug. The company will also pay the physician $2,000 to attend an 'advisory board' meeting, which consists of answering a few questions about her prescribing habits. The physician currently prescribes a generic drug for most patients with this condition, and it works well for them. She has also been asked by her practice to recommend which overactive bladder drug should be on the practice's preferred list. The representative mentions that physicians who attend often 'come away very enthusiastic' about the drug. The physician wants to keep learning about new treatments but is worried about how accepting might affect her judgment. Her practice has no written policy about industry gifts. The generic drug costs patients about $10 a month, while the new drug costs about $400 a month and has not been compared directly with the generic in a published trial. Some of her colleagues already attend these events.",
 "ask": "Which is the most appropriate response by the physician?",
 "c": [
 [
 "Accept, because she can still make independent decisions",
 "Studies show that even small gifts influence prescribing, often without physicians realizing it."
 ],
 [
 "Accept the dinner and talk but decline the resort weekend",
 "An expensive dinner for her and her spouse is still a gift of substantial value meant to influence prescribing."
 ],
 [
 "Decline the dinner, resort weekend and advisory board payment, and learn about the drug from independent sources",
 "Correct. Gifts and payments that are not tied to genuine services create a conflict of interest that can bias prescribing, especially when she will influence the practice's drug list. Independent evidence, such as published trials and guidelines, is a better source."
 ],
 [
 "Accept the payment but donate it to charity",
 "Donating the money does not remove the influence of the relationship, and the 'advisory board' is not a genuine service."
 ],
 [
 "Accept, as long as she tells her patients about it",
 "Disclosure alone does not remove the conflict of interest, and the gifts are inappropriate in the first place."
 ],
 [
 "Refuse to meet with any representative again and ban the drug from the practice's list",
 "Refusing the gifts is appropriate, but the drug should be judged on its evidence, not banned because of how it is marketed."
 ]
 ],
 "a": 2,
 "x": "Conflicts of interest arise when a secondary interest (money, gifts) could improperly influence a primary duty (patient welfare). Acceptable: modest educational materials that benefit patients and fair payment for genuine services at market value. Unacceptable: lavish meals, travel and leisure, payments for little or no work, or gifts tied to prescribing.",
 "k": "Decline industry gifts and payments not tied to genuine services; they create conflicts of interest that bias prescribing."
 },
{
 "id": "gi20",
 "s": "Gastrointestinal",
 "d": "Biochemistry",
 "q": "A 61-year-old man comes to the clinic because of 6 months of episodes of facial flushing and watery diarrhea. The flushing lasts a few minutes, spreads from his face to his upper chest and is sometimes set off by drinking wine or eating aged cheese. He has four to six loose stools a day, sometimes waking him at night, with crampy abdominal pain. He has also had wheezing and has lost 6 kg. Over the past 2 months he has developed a rough, dark red rash on the backs of his hands and his neck that worsens in the sun, and his wife says he has become forgetful. He takes no medications and drinks little alcohol. Temperature is 36.9°C, pulse is 96/min and blood pressure is 118/72 mm Hg. A holosystolic murmur is heard at the left lower sternal border that gets louder when he breathes in. The liver is enlarged and nodular. There is a scaly, hyperpigmented rash on the backs of his hands and a ring of rash around his neck. CT shows a small mass in the terminal ileum and many lesions in the liver. He eats a varied diet with meat and vegetables. His father died of a heart attack at 70. His laboratory results are shown.",
 "labs": [
 [
 "Albumin",
 "3.2 g/dL"
 ],
 [
 "AST / ALT",
 "64 / 58 U/L"
 ],
 [
 "Alkaline phosphatase",
 "240 U/L"
 ],
 [
 "24-hour urine 5-hydroxyindoleacetic acid",
 "Very high"
 ],
 [
 "Chromogranin A",
 "High"
 ],
 [
 "Hemoglobin",
 "12.8 g/dL"
 ]
 ],
 "ask": "His rash and memory problems are most likely caused by reduced production of which substance?",
 "c": [
 [
 "Melatonin, because the pineal gland lacks serotonin",
 "Melatonin is made from serotonin, but its deficiency causes sleep problems, not a sun-sensitive rash."
 ],
 [
 "Thiamine pyrophosphate, because of poor absorption from the diseased ileum",
 "Thiamine is absorbed mainly in the jejunum, and deficiency causes neuropathy, heart failure or Wernicke encephalopathy, not a photosensitive rash."
 ],
 [
 "Vitamin B12, because of terminal ileal disease",
 "B12 deficiency can cause memory loss and is linked to ileal disease, but it does not cause a scaly rash on sun-exposed skin."
 ],
 [
 "Nicotinamide adenine dinucleotide (NAD+), because tryptophan is diverted to serotonin",
 "Correct. This is carcinoid syndrome from a small bowel neuroendocrine tumor with liver metastases. The tumor uses large amounts of tryptophan to make serotonin, leaving less to make niacin and NAD+, causing pellagra (dermatitis, diarrhea and dementia)."
 ],
 [
 "Dopamine, because tyrosine is diverted to the tumor",
 "Carcinoid tumors use tryptophan, not tyrosine; dopamine deficiency causes movement problems."
 ],
 [
 "Zinc-dependent enzymes, because of zinc loss in diarrhea",
 "Zinc deficiency causes a rash around the mouth and anus with hair loss, not a rash limited to sun-exposed skin."
 ]
 ],
 "a": 3,
 "x": "Carcinoid syndrome usually requires liver metastases (so serotonin bypasses liver breakdown). Features: flushing, diarrhea, wheezing and right-sided valve disease (tricuspid regurgitation, pulmonic stenosis). Tryptophan is normally used partly to make niacin; diverting it to serotonin causes pellagra. Diagnose with urine 5-HIAA; treat with somatostatin analogs such as octreotide.",
 "k": "Carcinoid syndrome diverts tryptophan to serotonin, which can cause niacin deficiency (pellagra: dermatitis, diarrhea, dementia)."
 },
{
 "id": "hm16",
 "s": "Heme & onc",
 "d": "Pharmacology",
 "q": "A 34-year-old woman comes to the clinic because of 4 months of tiredness and episodes of dark, cola-colored urine, mostly in the morning. Two months ago she had a clot in a vein of her liver that was treated in the hospital, and she still takes an anticoagulant. She has had episodes of abdominal pain and trouble swallowing. She has no history of autoimmune disease, recent infections or new medications besides the anticoagulant. She does not drink alcohol and has no family history of anemia. Temperature is 36.8°C, pulse is 102/min and blood pressure is 118/74 mm Hg. Her conjunctivae are pale and her sclerae slightly yellow. The liver edge is palpable 2 cm below the costal margin. There is no lymph node enlargement or rash. Her laboratory results are shown. A peripheral smear shows no spherocytes or schistocytes. Flow cytometry of her red cells and neutrophils shows that a large share of cells lack CD55 and CD59. Bone marrow biopsy shows a mildly hypocellular marrow without cancer cells. Her hematologist recommends a monoclonal antibody given by infusion every 2 weeks and a vaccine to be given at least 2 weeks before the first dose.",
 "labs": [
 [
 "Hemoglobin",
 "8.6 g/dL"
 ],
 [
 "Reticulocyte count",
 "6%"
 ],
 [
 "White cells",
 "3,400/mm³"
 ],
 [
 "Platelets",
 "98,000/mm³"
 ],
 [
 "LDH",
 "1,480 U/L"
 ],
 [
 "Haptoglobin",
 "Undetectable"
 ],
 [
 "Indirect bilirubin",
 "2.6 mg/dL"
 ],
 [
 "Direct antiglobulin (Coombs) test",
 "Negative"
 ],
 [
 "Urinalysis",
 "Positive for blood; no red cells on microscopy"
 ]
 ],
 "ask": "The recommended drug works by which mechanism, and which vaccine is required?",
 "c": [
 [
 "Blocks CD20 on B cells, reducing autoantibodies; pneumococcal vaccine",
 "Rituximab treats antibody-mediated hemolysis, but this hemolysis is Coombs negative and caused by complement acting on defective cells."
 ],
 [
 "Inhibits C1 esterase, stopping the classical pathway; influenza vaccine",
 "C1 esterase inhibitor treats hereditary angioedema; this disease is driven by the alternative complement pathway on cells lacking protective proteins."
 ],
 [
 "Stimulates thrombopoietin receptors to raise platelet counts; hepatitis B vaccine",
 "Thrombopoietin receptor agonists raise platelets in immune thrombocytopenia but do not stop complement-mediated hemolysis."
 ],
 [
 "Restores the GPI anchor on red cells; varicella vaccine",
 "No drug restores the GPI anchor; only stem cell transplant can replace the abnormal clone."
 ],
 [
 "Blocks cleavage of complement C5, preventing the membrane attack complex; meningococcal vaccine",
 "Correct. This is paroxysmal nocturnal hemoglobinuria: loss of GPI-anchored CD55 and CD59 leaves red cells exposed to complement. Eculizumab binds C5 and stops formation of the membrane attack complex. Blocking C5 raises the risk of Neisseria infection, so meningococcal vaccination is required."
 ],
 [
 "Blocks interleukin-6 signaling to reduce inflammation; Haemophilus influenzae type b vaccine",
 "IL-6 blockade treats rheumatoid arthritis and cytokine release syndrome, not complement-mediated hemolysis."
 ]
 ],
 "a": 4,
 "x": "PNH: acquired PIGA mutation in a stem cell causes loss of GPI-anchored proteins (CD55 and CD59, which normally block complement on cell surfaces). Features: Coombs-negative intravascular hemolysis, hemoglobinuria, cytopenias and venous clots in unusual sites (hepatic, cerebral, abdominal veins). Terminal complement deficiency (natural or from C5 blockers) predisposes to Neisseria infections.",
 "k": "PNH is treated with C5 inhibitors (eculizumab), which require meningococcal vaccination because terminal complement protects against Neisseria."
 },
{
 "id": "ps13",
 "s": "Psychiatry",
 "d": "Physiology",
 "q": "A 19-year-old college student comes to the student health clinic because of 2 weeks of tiredness, muscle cramps and palpitations. She says she has been studying hard for exams. She is a competitive swimmer and says she is 'careful' about what she eats. On questioning, she admits that for the past year she has had episodes, several times a week, of eating large amounts of food in a short time while feeling unable to stop, after which she feels ashamed. She does not describe what she does afterward. She lives with two roommates and says she often eats alone late at night. She has felt more anxious and low in mood this semester and worries constantly about her weight and body shape, although her coach says her weight is normal for her sport. She takes no medications or supplements and denies using diuretics or laxatives. Her periods are regular. Temperature is 36.7°C, pulse is 104/min and blood pressure is 106/68 mm Hg. Body mass index is 22. Both cheeks are swollen just in front of the ears. There are small calluses on the backs of her right index and middle fingers. The inner surfaces of her upper front teeth show worn enamel. An ECG shows U waves. Her laboratory results are shown.",
 "labs": [
 [
 "Sodium",
 "136 mEq/L"
 ],
 [
 "Potassium",
 "2.8 mEq/L"
 ],
 [
 "Chloride",
 "88 mEq/L"
 ],
 [
 "Bicarbonate",
 "34 mEq/L"
 ],
 [
 "Amylase",
 "Mildly high (salivary)"
 ],
 [
 "Magnesium",
 "1.7 mg/dL"
 ],
 [
 "Arterial pH",
 "7.50"
 ],
 [
 "PaCO2",
 "46 mm Hg"
 ]
 ],
 "ask": "Which urine finding would be most expected?",
 "c": [
 [
 "High urine chloride",
 "High urine chloride with metabolic alkalosis suggests diuretic use or a mineralocorticoid excess, which she denies and which does not fit her other findings."
 ],
 [
 "Low urine potassium",
 "With vomiting, aldosterone is high and bicarbonate is excreted, so urine potassium is usually high, not low, during active vomiting."
 ],
 [
 "Very dilute urine with osmolality under 100 mOsm/kg",
 "Dilute urine occurs with excess water intake or diabetes insipidus; volume depletion from vomiting causes concentrated urine."
 ],
 [
 "Large amounts of glucose",
 "Glucosuria suggests diabetes or a proximal tubule defect, not purging."
 ],
 [
 "High urine pH with a positive anion gap from distal renal tubular acidosis",
 "Distal renal tubular acidosis causes a metabolic acidosis with low bicarbonate, the opposite of her blood gas."
 ],
 [
 "Low urine chloride",
 "Correct. She has bulimia nervosa with self-induced vomiting (parotid swelling, knuckle calluses, enamel erosion). Loss of stomach acid causes metabolic alkalosis with volume and chloride depletion, so the kidneys conserve chloride and urine chloride is low (under 20 mEq/L). This is a saline-responsive alkalosis."
 ]
 ],
 "a": 5,
 "x": "Metabolic alkalosis is split by urine chloride: low urine chloride (under 20 mEq/L) with volume depletion means vomiting, gastric suction or remote diuretic use and responds to saline; high urine chloride means current diuretic use, Bartter or Gitelman syndrome, or mineralocorticoid excess. Bulimia signs: parotid enlargement, Russell sign (knuckle calluses), dental erosion, often normal weight.",
 "k": "Vomiting causes a chloride-depleted metabolic alkalosis with low urine chloride that responds to saline."
 }
];

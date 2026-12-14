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
 q:'A 64-year-old man comes to the clinic for a follow-up visit 2 weeks after a medication change. He has heart failure with reduced ejection fraction (ejection fraction 30%) from an anterior myocardial infarction 3 years ago. He gets short of breath after one flight of stairs and sleeps on two pillows. He takes lisinopril, carvedilol, furosemide and atorvastatin. At his last visit spironolactone was added to reduce his risk of death. He also has type 2 diabetes and takes metformin. He does not smoke and drinks alcohol rarely. Temperature is 36.8°C, pulse is 62/min, respirations are 16/min and blood pressure is 108/68 mm Hg. Jugular venous pressure is 7 cm H2O. There are faint crackles at both lung bases and trace ankle edema. An ECG shows sinus rhythm with old Q waves in V1–V4 and peaked T waves.',
 labs:[['Sodium','136 mEq/L'], ['Potassium','6.0 mEq/L (was 4.6 before the change)'], ['Bicarbonate','21 mEq/L'], ['BUN','28 mg/dL'], ['Creatinine','1.4 mg/dL (was 1.2)'], ['Glucose','142 mg/dL']],
 ask:'The newly added drug most likely caused the change in potassium by acting at which site?',
 c:[
  ['Collecting duct principal cells, mineralocorticoid receptor', 'Spironolactone blocks aldosterone at principal cells, reducing ENaC and ROMK activity, so less K+ is secreted. Added to an ACE inhibitor, hyperkalemia is a real risk.'],
  ['Proximal tubule, carbonic anhydrase', 'Acetazolamide\'s site. It causes hypokalemia and a metabolic acidosis.'],
  ['Early distal tubule, Na-Cl cotransporter', 'The thiazide site. Thiazides also lower potassium.'],
  ['Collecting duct, V2 receptor', 'The ADH receptor. Vaptans block it and cause free-water loss, not hyperkalemia.'],
  ['Thick ascending limb, Na-K-2Cl cotransporter', 'Furosemide\'s site. Loop diuretics cause hypokalemia, not hyperkalemia.']
 ],
 a:0,
 k:'Potassium-sparing diuretics (spironolactone, eplerenone, amiloride, triamterene) plus an ACE inhibitor or ARB: monitor potassium.'
},
{
 id:'rn1', s:'Renal', d:'Pharmacology',
 q:'A 31-year-old woman comes to the clinic because of 4 months of excessive thirst and urination. She now urinates every 1–2 hours, including several times a night, and carries a large water bottle everywhere. She has bipolar I disorder that has been stable on lithium for 6 years; her last lithium level was in the therapeutic range. She takes no other medications. She does not smoke or drink alcohol. Her mother has type 2 diabetes. Temperature is 37.0°C, pulse is 84/min and blood pressure is 118/74 mm Hg. Her mucous membranes are slightly dry. The rest of the examination, including a neurologic examination, is normal. Fingerstick glucose is 96 mg/dL. She is admitted for a supervised water deprivation test.',
 ex:[
  {"t":"table","title":"Water deprivation test","head":["Time","Serum sodium (mEq/L)","Serum osmolality (mOsm/kg)","Urine osmolality (mOsm/kg)"],"rows":[["Start","146","298","110"],["After 6 hours without water","149","306","120"],["1 hour after desmopressin","149","305","135"]]}
 ],
 ask:'Which is the most likely diagnosis?',
 c:[
  ['Osmotic diuresis from hyperglycemia', 'Urine osmolality would be high, not dilute.'],
  ['Nephrogenic diabetes insipidus', 'Little response to desmopressin means the collecting duct can\'t respond to ADH. Lithium enters principal cells through ENaC and downregulates aquaporin-2. Amiloride, which blocks lithium entry, and thiazides are used.'],
  ['SIADH', 'Causes concentrated urine and hyponatremia, the opposite picture.'],
  ['Primary polydipsia', 'Serum sodium would be low-normal and urine would concentrate with water deprivation.'],
  ['Central diabetes insipidus', 'Urine osmolality would rise by more than 50% after desmopressin.']
 ],
 a:1,
 k:'After desmopressin, central DI concentrates urine and nephrogenic DI does not. Causes of nephrogenic DI: lithium, demeclocycline, hypercalcemia, hypokalemia.'
},
{
 id:'bc1', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 4-month-old girl is brought to the emergency department because she was hard to wake this morning. Her parents say she has been irritable, sweaty and shaky about 2–3 hours after each feeding for several weeks, and she settles when fed. She was born at term after an uncomplicated pregnancy. She is breastfed every 3 hours during the day but slept 6 hours last night for the first time. Her weight is at the 15th percentile and her length at the 40th. She has full cheeks and a protruding abdomen. Temperature is 36.6°C, pulse is 168/min and respirations are 44/min. The liver edge is firm and palpable 6 cm below the right costal margin; the spleen is not enlarged. Muscle tone and heart examination are normal. A glucagon injection given in the emergency department does not raise her blood glucose.',
 labs:[['Glucose','38 mg/dL'], ['Lactate','6.8 mmol/L (high)'], ['Uric acid','8.9 mg/dL (high)'], ['Triglycerides','520 mg/dL'], ['Urine ketones','Small'], ['AST / ALT','88 / 74 U/L'], ['Creatine kinase','Normal']],
 ask:'A deficiency of which enzyme is the most likely cause?',
 c:[
  ['Lysosomal acid α-glucosidase', 'Pompe disease (type II): cardiomegaly and hypotonia, with normal glucose.'],
  ['Muscle glycogen phosphorylase', 'McArdle disease (type V): exercise cramps and myoglobinuria, no liver involvement.'],
  ['Glucose-6-phosphatase', 'Von Gierke disease (glycogen storage disease type I). Glucose-6-phosphate can\'t be released as free glucose from glycogenolysis or gluconeogenesis, causing fasting hypoglycemia, lactic acidosis, hyperuricemia and hypertriglyceridemia. Treat with frequent feeds and cornstarch; avoid fructose and galactose.'],
  ['Debranching enzyme', 'Cori disease (type III): milder, with normal lactate.'],
  ['Aldolase B', 'Hereditary fructose intolerance: symptoms start when fructose or sucrose enters the diet.']
 ],
 a:2,
 k:'Fasting hypoglycemia + high lactate + hepatomegaly → glucose-6-phosphatase deficiency.'
},
{
 id:'ne1', s:'Neurology', d:'Microbiology',
 q:'An 18-year-old college freshman is brought to the emergency department by his roommate because of fever, severe headache and confusion that began 10 hours ago. He lives in a crowded dormitory and his roommate says he seemed well yesterday. He has no medical problems and takes no medications. His immunizations were up to date through childhood, but he did not receive the vaccines recommended before college. Temperature is 39.8°C, pulse is 124/min, respirations are 24/min and blood pressure is 92/54 mm Hg. He is drowsy and oriented only to person. Flexing his neck causes his hips and knees to flex. There are scattered petechiae and small purpura on his legs and trunk. Lumbar puncture shows an opening pressure of 34 cm H2O, a white cell count of 2,400/mm³ (95% neutrophils), glucose of 18 mg/dL and protein of 240 mg/dL. Gram stain of the cerebrospinal fluid shows gram-negative diplococci. Empiric antibiotics and fluids are started.',
 ask:'His roommate, who is well, asks what he should do. Which is the most appropriate prophylaxis for the roommate?',
 c:[
  ['Vaccination alone', 'A vaccine doesn\'t protect quickly enough. Close contacts need antibiotics.'],
  ['Vancomycin', 'Part of empiric treatment for meningitis (for resistant pneumococcus), not prophylaxis.'],
  ['Amoxicillin', 'Doesn\'t clear nasopharyngeal carriage of N. meningitidis.'],
  ['Rifampin', 'Close contacts of meningococcal disease get rifampin, ciprofloxacin or one dose of ceftriaxone to clear carriage.'],
  ['Doxycycline', 'Not used for meningococcal prophylaxis.']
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
  ['Left middle cerebral artery, superior division', 'Supplies the lateral motor cortex for the face and arm, and Broca area in the dominant hemisphere, causing expressive aphasia.']
 ],
 a:4,
 k:'MCA: face and arm. ACA: leg. Dominant MCA: aphasia. Non-dominant MCA: hemineglect.'
},
{
 id:'en1', s:'Endocrine', d:'Immunology',
 q:'A 32-year-old woman comes to the clinic because of 3 months of weight loss of 6 kg despite a good appetite, palpitations, frequent loose stools and feeling hot when others are comfortable. Her periods have become lighter. Her friends say her eyes look "staring", and her eyes feel gritty. She has no neck pain and has not been sick recently. She takes no medications or supplements. Her aunt has vitiligo. Temperature is 37.4°C, pulse is 112/min and regular, and blood pressure is 138/62 mm Hg. Both eyes protrude, with lid retraction and lid lag. The thyroid is diffusely enlarged, smooth and non-tender, with a bruit. Her hands have a fine tremor. The skin over both shins is thickened, raised and orange-peel textured. Reflexes are brisk.',
 labs:[['TSH','Under 0.01 µU/mL'], ['Free T4','4.1 ng/dL'], ['Radioactive iodine uptake','Diffusely increased']],
 ask:'Which mechanism is responsible for her disease?',
 c:[
  ['Antibodies that stimulate the TSH receptor', 'Graves disease, a type II hypersensitivity. The same immune process activates fibroblasts behind the eyes and in the shins, causing ophthalmopathy and pretibial myxedema.'],
  ['Antibodies against thyroid peroxidase destroying follicles', 'Hashimoto thyroiditis, which usually causes hypothyroidism.'],
  ['Granulomatous inflammation after a viral infection', 'Subacute (de Quervain) thyroiditis: a painful, tender gland.'],
  ['A TSH-secreting pituitary adenoma', 'TSH would be high, not suppressed.'],
  ['An autonomous hyperfunctioning nodule', 'Toxic adenoma: a single nodule and no eye or skin changes.']
 ],
 a:0,
 k:'Only Graves disease causes ophthalmopathy and pretibial myxedema.'
},
{
 id:'hm1', s:'Heme & onc', d:'Biochemistry',
 q:'A 25-year-old man comes to the emergency department because his urine has turned dark brown and his eyes have become yellow over the past day. Three days ago he started trimethoprim-sulfamethoxazole for a urinary tract infection after a urethral catheter was placed for a knee operation. He feels tired and short of breath on stairs. He has had similar but milder episodes as a child after eating fava beans. His family emigrated from southern Italy. Temperature is 37.2°C, pulse is 108/min and blood pressure is 122/70 mm Hg. His sclerae are icteric and his conjunctivae are pale. The spleen tip is palpable. A peripheral smear shows red cells with "bites" taken out of them, and a supravital stain shows small dark inclusions inside red cells.',
 labs:[['Hemoglobin','8.4 g/dL'], ['Reticulocytes','7%'], ['LDH','780 U/L'], ['Haptoglobin','Undetectable'], ['Indirect bilirubin','4.6 mg/dL'], ['Direct Coombs test','Negative'], ['Urinalysis','Positive for blood, no red cells']],
 ask:'Reduced activity of which enzyme is the most likely cause?',
 c:[
  ['Uroporphyrinogen decarboxylase', 'Porphyria cutanea tarda: blistering photosensitivity.'],
  ['Glucose-6-phosphate dehydrogenase', 'G6PD makes NADPH in the pentose phosphate pathway. NADPH keeps glutathione reduced; without it, oxidant stress (sulfa drugs, primaquine, dapsone, fava beans, infection) denatures hemoglobin into Heinz bodies, which splenic macrophages bite out. X-linked recessive.'],
  ['Spectrin', 'Hereditary spherocytosis causes spherocytes, and spectrin is a structural protein, not an enzyme.'],
  ['Pyruvate kinase', 'Causes hemolysis without Heinz bodies, and isn\'t triggered by oxidant drugs.'],
  ['Ferrochelatase', 'Inhibited in lead poisoning; linked to sideroblastic anemia.']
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
  ['Panacinar emphysema', 'Seen with alpha-1 antitrypsin deficiency: lower lobes, younger patients.'],
  ['Idiopathic pulmonary fibrosis', 'Restrictive: FEV1/FVC normal or high and TLC decreased.'],
  ['Centriacinar emphysema', 'Smoking destroys respiratory bronchioles, mostly in the upper lobes. Lost alveolar walls lower DLCO, and lost elastic recoil traps air, raising TLC.'],
  ['Chronic bronchitis', 'Obstructive, but DLCO is usually normal.'],
  ['Asthma', 'DLCO is normal or high, and the obstruction reverses with a bronchodilator.']
 ],
 a:2,
 k:'Obstructive pattern + low DLCO → emphysema.'
},
{
 id:'gi1', s:'Gastrointestinal', d:'Immunology',
 q:'A 27-year-old woman comes to the clinic because of 1 year of bloating, gas and loose, bulky stools that float, along with fatigue. She has lost 4 kg without trying. Her periods are regular. For several months she has had an intensely itchy rash of small blisters on her elbows, knees and buttocks. She has autoimmune thyroiditis and takes levothyroxine. Her sister has type 1 diabetes. She does not smoke and drinks alcohol socially. Temperature is 36.8°C, pulse is 88/min and blood pressure is 106/68 mm Hg. Her conjunctivae are pale. The abdomen is mildly distended and soft, with active bowel sounds. There are grouped, excoriated vesicles on the extensor surfaces of both elbows and knees.',
 labs:[['Hemoglobin','9.6 g/dL'], ['MCV','74 fL'], ['Ferritin','6 ng/mL'], ['Tissue transglutaminase IgA','Strongly positive'], ['Duodenal biopsy','Villous atrophy, crypt hyperplasia, many intraepithelial lymphocytes']],
 ask:'Which HLA type is most strongly associated with her condition?',
 c:[
  ['HLA-B51', 'Behçet disease.'],
  ['HLA-DR4', 'Rheumatoid arthritis.'],
  ['HLA-B27', 'Seronegative spondyloarthropathies.'],
  ['HLA-DQ2 or DQ8', 'Celiac disease. Tissue transglutaminase modifies gliadin so it binds DQ2/DQ8 and activates T cells. The rash is dermatitis herpetiformis. Screen with IgA anti-tTG while the patient is eating gluten.'],
  ['HLA-DR2 (DR15)', 'Multiple sclerosis and Goodpasture syndrome.']
 ],
 a:3,
 k:'Celiac disease affects the distal duodenum and proximal jejunum, so iron and folate are malabsorbed. Long-term risk: enteropathy-associated T-cell lymphoma.'
},
{
 id:'hm2', s:'Heme & onc', d:'Pharmacology',
 q:'A 58-year-old woman comes to the anticoagulation clinic for a routine check. She has had a mechanical mitral valve for 8 years and takes warfarin. Her INR has been stable between 2.5 and 3.5 for the past year; at her last visit 4 weeks ago it was 2.8. Two weeks ago, after her grandson was diagnosed with tuberculosis, she had a positive interferon-gamma release assay and a normal chest x-ray. She was started on daily rifampin for latent tuberculosis. Her warfarin dose has not changed, and she has not changed her diet or missed doses. She also takes metoprolol. She feels well. Temperature is 36.7°C, pulse is 72/min and blood pressure is 124/76 mm Hg. A crisp mechanical click is heard. There is no bruising or bleeding.',
 ask:'What will most likely happen to her INR, and why?',
 c:[
  ['It rises, because rifampin displaces warfarin from albumin', 'Not the main mechanism; rifampin works through enzyme induction.'],
  ['It stays the same', 'This is a major, well-known interaction.'],
  ['It rises, because rifampin inhibits CYP2C9', 'Rifampin induces these enzymes; it doesn\'t inhibit them.'],
  ['It falls, because rifampin increases vitamin K absorption', 'Not a known effect.'],
  ['It falls, because rifampin induces CYP enzymes', 'Rifampin strongly induces CYP2C9 and CYP3A4, speeding warfarin metabolism. The INR falls and the warfarin dose must go up, then back down when rifampin stops.']
 ],
 a:4,
 k:'CYP inducers: rifampin, carbamazepine, phenytoin, St John\'s wort, chronic alcohol. Inhibitors: azole antifungals, macrolides (not azithromycin), amiodarone, grapefruit juice.'
},
{
 id:'bs1', s:'Biostats & ethics', d:'Biostatistics',
 q:'A health department pilots a new rapid blood test for hepatitis C in community clinics. To evaluate it, 1,000 adults attending the clinics are tested with the rapid test, and everyone also has the standard laboratory RNA test, which is treated as the reference. Staff running the rapid test do not know the RNA results. Of the 200 people with infection by the RNA test, 180 have a positive rapid test. Of the 800 people without infection, 760 have a negative rapid test. A clinic director wants to know how much to trust a positive rapid result when talking with patients.',
 ask:'What is the positive predictive value of the rapid test in this population?',
 c:[
  ['About 82%', 'PPV = true positives / all positives = 180 / (180 + 40) = 81.8%.'],
  ['About 97%', 'That\'s the negative predictive value: 760 / (760 + 20) = 97.4%.'],
  ['90%', 'That\'s sensitivity: 180 / 200.'],
  ['95%', 'That\'s specificity: 760 / 800.'],
  ['18%', 'Not a standard measure for these numbers.']
 ],
 a:0,
 k:'PPV and NPV change with prevalence; sensitivity and specificity don\'t.'
},
{
 id:'rn2', s:'Renal', d:'Pathology',
 q:'A 5-year-old boy is brought to the clinic because his eyes have been puffy for a week, worst in the morning, and now his legs and scrotum are swollen. His shoes no longer fit. His urine looks foamy but not red. Two weeks ago he had a mild cold. He has no medical problems and takes no medications. His growth has been normal. Temperature is 36.9°C, pulse is 96/min and blood pressure is 98/60 mm Hg. He has swelling around both eyes, pitting edema of the legs to the knees, scrotal swelling and shifting dullness of the abdomen. There is no rash or joint swelling.',
 labs:[['Urine protein','4+, no blood'], ['Urine protein-to-creatinine ratio','6.2'], ['Serum albumin','1.6 g/dL'], ['Total cholesterol','390 mg/dL'], ['Creatinine','0.3 mg/dL'], ['C3','Normal']],
 ask:'A kidney biopsy, if done, would most likely show normal glomeruli on light microscopy with effacement of podocyte foot processes on electron microscopy. Which is the most appropriate treatment?',
 c:[
  ['Cyclophosphamide as first-line', 'Reserved for frequent relapses or steroid resistance.'],
  ['Corticosteroids', 'Minimal change disease, the most common nephrotic syndrome in children. It responds well to steroids, so children are usually treated without a biopsy.'],
  ['Plasma exchange', 'Used for anti-GBM disease.'],
  ['Antibiotics for post-streptococcal disease', 'That\'s a nephritic picture, with blood in the urine and low complement.'],
  ['Dialysis', 'Kidney function is usually preserved.']
 ],
 a:1,
 k:'Child with nephrotic syndrome and normal light microscopy → minimal change disease → steroids.'
},
{
 id:'gi2', s:'Gastrointestinal', d:'Microbiology',
 q:'A local health department investigates an outbreak. Four coworkers ate lunch together at a restaurant at 12:30 PM. By 2:30 PM all four had sudden nausea, repeated vomiting and stomach cramps. Two had a few loose stools later. None had fever or bloody stools, and all felt well by the next morning. All four had fried rice; one also had chicken and one had a salad. The restaurant cooks large batches of rice in the morning, leaves it at room temperature, and stir-fries portions to order. Similar illnesses have not occurred among people who ate at the restaurant without rice. The patients had normal vital signs when examined except for mild tachycardia, and stool cultures are pending.',
 ask:'Which organism is most likely responsible?',
 c:[
  ['Clostridium perfringens', 'Reheated meats; watery diarrhea after 8–16 hours.'],
  ['Campylobacter jejuni', 'Undercooked poultry; bloody diarrhea after 2–5 days.'],
  ['Bacillus cereus', 'Spores survive cooking, then make a heat-stable emetic toxin while the rice sits warm. Preformed toxin means a short incubation.'],
  ['Vibrio parahaemolyticus', 'Raw or undercooked shellfish.'],
  ['Salmonella enteritidis', 'Eggs and poultry; fever and diarrhea after 12–72 hours.']
 ],
 a:2,
 k:'Vomiting 1–6 hours after eating (preformed toxin): Staphylococcus aureus (mayonnaise, custard) or Bacillus cereus (rice).'
},
{
 id:'ps1', s:'Psychiatry', d:'Pharmacology',
 q:'A 45-year-old woman is brought to the emergency department because of a sudden, severe headache at the back of her head that began 1 hour ago at a wine tasting, where she ate several aged cheeses and cured sausage. She also has palpitations, sweating and nausea. She has major depressive disorder that did not improve with two SSRIs, and she started phenelzine 2 months ago with good effect. She takes no other medications. She does not smoke. Temperature is 37.6°C, pulse is 118/min, respirations are 20/min and blood pressure is 220/120 mm Hg. She is anxious and sweating, with dilated pupils. There is no muscle rigidity, clonus or hyperthermia. Neurologic examination is otherwise normal. A noncontrast head CT shows no bleeding.',
 ask:'Which mechanism best explains her symptoms?',
 c:[
  ['Dopamine receptor blockade', 'The mechanism of antipsychotics.'],
  ['Alcohol inhibits phenelzine metabolism', 'Not the cause of this reaction.'],
  ['Histamine release from mast cells', 'Scombroid poisoning causes flushing and is linked to fish.'],
  ['Tyramine is not broken down and releases stored norepinephrine', 'MAO-A in the gut normally breaks down dietary tyramine. With MAO inhibited, tyramine reaches nerve terminals and displaces norepinephrine, causing a hypertensive crisis.'],
  ['Excess serotonin from blocked reuptake', 'Serotonin syndrome needs another serotonergic drug, and causes clonus and hyperthermia.']
 ],
 a:3,
 k:'MAOI + tyramine (aged cheese, cured meats, tap beer, some wines) → hypertensive crisis. Treat with phentolamine.'
},
{
 id:'ne3', s:'Neurology', d:'Pathology',
 q:'A 67-year-old man is brought to the clinic by his wife because over 18 months he has become slower and less steady. He takes a long time to button his shirt, his handwriting has become small, and his face shows little expression. His right hand shakes when it is resting in his lap, but the shaking stops when he reaches for a cup. He has constipation and has lost his sense of smell. His wife says he shouts and kicks in his sleep. He has hypertension treated with lisinopril and has never taken antipsychotic or antiemetic drugs. Vital signs are normal. He has a resting "pill-rolling" tremor of the right hand, rigidity of both arms with a ratchet-like quality when the wrist is moved, and slow finger tapping. He walks with small shuffling steps, reduced arm swing and turns slowly. Memory testing is normal.',
 ask:'Which finding is most expected in his brain at autopsy?',
 c:[
  ['Pick bodies in the frontal and temporal lobes', 'Frontotemporal dementia.'],
  ['Atrophy of the caudate nucleus', 'Huntington disease: chorea, autosomal dominant CAG repeat.'],
  ['Neurofibrillary tangles and amyloid plaques in the hippocampus', 'Alzheimer disease.'],
  ['Spongiform change in the cortex', 'Prion disease: rapidly progressive dementia with myoclonus.'],
  ['Loss of pigmented neurons in the substantia nigra pars compacta, with Lewy bodies', 'Parkinson disease: dopaminergic neurons are lost, and Lewy bodies contain α-synuclein.']
 ],
 a:4,
 k:'Parkinson disease, TRAP: tremor at rest, rigidity, akinesia or bradykinesia, postural instability.'
},
{
 id:'rs2', s:'Respiratory', d:'Microbiology',
 q:'A 38-year-old man comes to the emergency department because of 3 weeks of dry cough, low-grade fevers and shortness of breath that has worsened to the point that he is breathless walking across a room. He was diagnosed with HIV 2 years ago but stopped antiretroviral therapy and has not seen a doctor since. He has lost 7 kg. He smokes half a pack a day. Temperature is 38.1°C, pulse is 110/min, respirations are 28/min and oxygen saturation is 91% at rest, falling to 82% after walking 20 meters. There is white plaque on his tongue that scrapes off. The lungs sound nearly clear. Chest x-ray shows faint bilateral haziness, and CT shows diffuse ground-glass opacities.',
 labs:[['CD4 count','90/µL'], ['Arterial PaO2 on room air','62 mm Hg'], ['LDH','520 U/L'], ['Bronchoalveolar lavage, silver stain','Clusters of cup- and disc-shaped cysts']],
 ask:'Which organism is responsible?',
 c:[
  ['Pneumocystis jirovecii', 'A fungus. Treat with TMP-SMX, adding steroids if the patient is hypoxic. Prophylaxis starts when CD4 is below 200.'],
  ['Histoplasma capsulatum', 'Small yeasts inside macrophages; Ohio and Mississippi River valleys.'],
  ['Cryptococcus neoformans', 'Usually meningitis; India ink shows a thick capsule.'],
  ['Mycobacterium avium complex', 'Usually CD4 below 50, with disseminated disease rather than this picture.'],
  ['Streptococcus pneumoniae', 'Lobar consolidation and a faster course.']
 ],
 a:0,
 k:'In HIV: CD4 below 200 → TMP-SMX to prevent Pneumocystis. CD4 below 100 with positive Toxoplasma IgG → TMP-SMX also covers Toxoplasma.'
},
{
 id:'en2', s:'Endocrine', d:'Physiology',
 q:'A 19-year-old woman is brought to the emergency department because of 1 day of vomiting, abdominal pain and drowsiness. She has had type 1 diabetes since age 9. She had a stomach virus 3 days ago and stopped her insulin because she was not eating. She has been very thirsty and urinating often. Temperature is 37.4°C, pulse is 124/min, respirations are 30/min and deep, and blood pressure is 94/58 mm Hg. Her breath smells fruity. Her mucous membranes are dry and capillary refill is slow. The abdomen is diffusely tender without rebound. She is drowsy but answers questions. An ECG shows sinus tachycardia with slightly peaked T waves.',
 labs:[['Glucose','540 mg/dL'], ['Arterial pH','7.12'], ['Bicarbonate','9 mEq/L'], ['Sodium','131 mEq/L'], ['Potassium','5.4 mEq/L'], ['Chloride','95 mEq/L'], ['Serum β-hydroxybutyrate','Very high'], ['Creatinine','1.3 mg/dL']],
 ask:'Which statement about her potassium is correct?',
 c:[
  ['She needs a potassium binder', 'Potassium will fall once insulin starts.'],
  ['Total body potassium is depleted despite the high serum level', 'Without insulin, and with hyperosmolality, potassium shifts out of cells and is lost in the urine. Insulin drives it back in, so serum potassium falls fast. Add potassium to fluids once it is 3.3–5.2, and hold insulin if it is below 3.3.'],
  ['The high potassium comes from kidney failure', 'It comes from potassium shifting out of cells.'],
  ['Insulin will raise her potassium further', 'Insulin lowers serum potassium.'],
  ['Total body potassium is increased', 'The serum level is high, but body stores are low.']
 ],
 a:1,
 k:'DKA: high serum potassium, low total body potassium. Replace it before it drops.'
},
{
 id:'hm3', s:'Heme & onc', d:'Pathology',
 q:'A 68-year-old man comes to the clinic because of 3 months of low back pain that is worse at night, fatigue and constipation. He has also been thirsty and urinating more often. He had pneumonia twice this year. He has hypertension treated with amlodipine. He does not smoke. Temperature is 36.8°C, pulse is 90/min and blood pressure is 142/84 mm Hg. He is pale. There is point tenderness over the L2 and L3 vertebrae. The rest of the examination is normal. A peripheral smear shows red cells stacked in long chains like coins. An x-ray of the skull shows multiple small "punched-out" lytic lesions without surrounding sclerosis.',
 labs:[['Hemoglobin','9.5 g/dL'], ['Calcium','12.4 mg/dL'], ['Creatinine','2.1 mg/dL'], ['Total protein','9.8 g/dL'], ['Albumin','3.2 g/dL'], ['Alkaline phosphatase','Normal'], ['Urine dipstick protein','Trace']],
 ask:'Which test result would best support the diagnosis?',
 c:[
  ['High PTH', 'The hypercalcemia of myeloma suppresses PTH.'],
  ['High alkaline phosphatase with osteoblastic lesions', 'Fits prostate cancer metastases. Myeloma lesions are lytic, and alkaline phosphatase is often normal.'],
  ['An M spike on serum protein electrophoresis', 'Multiple myeloma, a cancer of monoclonal plasma cells. CRAB: hypercalcemia, renal injury, anemia, bone lesions. Confirm with a bone marrow biopsy showing clonal plasma cells.'],
  ['A BCR-ABL fusion', 'Chronic myeloid leukemia.'],
  ['A positive direct Coombs test', 'Autoimmune hemolytic anemia.']
 ],
 a:2,
 k:'Rouleaux + CRAB features → multiple myeloma. Bence Jones protein = free light chains in urine.'
},
{
 id:'ms2', s:'Musculoskeletal', d:'Genetics',
 q:'A 20-year-old college basketball player is referred to the clinic after a preparticipation examination. He is 203 cm tall with an arm span of 215 cm. He has worn glasses since childhood for severe nearsightedness. He had a spontaneous pneumothorax at age 17. His father died suddenly at age 42 while shoveling snow. He takes no medications and does not use drugs. Pulse is 68/min and blood pressure is 124/64 mm Hg. He has long, thin fingers (he can overlap his thumb and fifth finger around his wrist), a sunken chest, flat feet, and joints that bend back further than normal. There is a soft early diastolic murmur at the left sternal border. Slit-lamp examination shows both lenses displaced upward and outward. Echocardiography shows dilation of the aortic root to 4.6 cm.',
 ask:'A mutation in which gene is most likely?',
 c:[
  ['FGFR3', 'Achondroplasia: short limbs.'],
  ['COL3A1', 'Vascular Ehlers-Danlos syndrome: fragile vessels and hollow organs.'],
  ['COL1A1', 'Osteogenesis imperfecta: fractures and blue sclerae.'],
  ['FBN1 (fibrillin-1)', 'Marfan syndrome, autosomal dominant. The biggest risk is aortic dissection; beta-blockers or ARBs slow root dilation.'],
  ['Cystathionine β-synthase', 'Homocystinuria: lenses displaced down and in, intellectual disability, blood clots.']
 ],
 a:3,
 k:'Lens dislocation: Marfan goes up and out; homocystinuria goes down and in.'
},
{
 id:'cv3', s:'Cardiovascular', d:'Pathology',
 q:'A 78-year-old man comes to the office after fainting while climbing the stairs to his third-floor apartment. He was unconscious for a few seconds and woke without confusion. For 6 months he has had chest tightness when walking uphill that goes away within minutes of rest, and he now stops after two blocks because of shortness of breath. He has hypertension and hyperlipidemia, treated with lisinopril and atorvastatin. He has never had rheumatic fever. He smoked for 20 years and quit 30 years ago. Temperature is 36.7°C, pulse is 76/min and blood pressure is 118/86 mm Hg. A harsh crescendo-decrescendo systolic murmur is heard best at the right upper sternal border and radiates to both carotid arteries; the second heart sound is soft and single. Carotid pulses are weak and delayed. There are no crackles or edema. ECG shows left ventricular hypertrophy. Serum calcium and phosphate are normal.',
 ask:'Which process most likely caused this patient\'s valve disease?',
 c:[
  ['Metastatic calcification from high serum calcium', 'Needs high serum calcium or phosphate, and affects normal tissue such as the kidneys and lungs.'],
  ['Commissural fusion after group A streptococcal infection', 'Rheumatic heart disease fuses commissures, but it nearly always involves the mitral valve and shows up at a younger age.'],
  ['Destruction of the leaflets by bacterial vegetations', 'Endocarditis destroys leaflets and causes regurgitation, usually with fever.'],
  ['Myxomatous degeneration of the valve leaflets', 'Causes mitral valve prolapse, with a midsystolic click.'],
  ['Dystrophic calcification of a trileaflet valve', 'Calcium deposits in injured tissue while serum calcium stays normal. This is the usual cause of aortic stenosis after about age 70.']
 ],
 a:4,
 x:'Exertional syncope and angina, a crescendo-decrescendo murmur radiating to the carotids, and weak, delayed carotid pulses point to aortic stenosis. In older adults the usual cause is age-related calcific disease: years of mechanical stress injure the cusps, lipid and inflammatory cells collect, and calcium deposits on the damaged tissue.',
 k:'Aortic stenosis in older adults comes from dystrophic calcification of a once-normal trileaflet valve. Look for syncope, angina and dyspnea on exertion, with weak, delayed carotid pulses.'
},
{
 id:'rn3', s:'Renal', d:'Physiology',
 q:'A 23-year-old man is brought to the emergency department by his roommate because of 1 day of nausea, vomiting and diffuse abdominal pain, and increasing drowsiness. He has had type 1 diabetes since age 10. He lost his job last month, his insurance lapsed, and he ran out of insulin 3 days ago. He has been very thirsty. He drinks alcohol on weekends but not in the past week, and he does not use drugs. Temperature is 37.2°C, pulse is 118/min, respirations are 30/min and deep, and blood pressure is 96/60 mm Hg. His breath smells fruity. Mucous membranes are dry. The abdomen is soft with mild diffuse tenderness. He is drowsy but follows commands. Serum β-hydroxybutyrate is very high and serum osmolality is 312 mOsm/kg.',
 labs:[['Sodium','134 mEq/L'], ['Potassium','5.4 mEq/L'], ['Chloride','98 mEq/L'], ['Bicarbonate','10 mEq/L'], ['Glucose','520 mg/dL'], ['Arterial pH','7.21'], ['PaCO2','24 mm Hg']],
 ask:'Which best describes this patient\'s acid-base status?',
 c:[
  ['Anion gap metabolic acidosis with appropriate respiratory compensation', 'The measured PaCO2 of 24 falls in the expected range of 21 to 25.'],
  ['Non-anion gap metabolic acidosis with appropriate respiratory compensation', 'The anion gap is 26, not normal.'],
  ['Anion gap metabolic acidosis with a second, respiratory acidosis', 'A second respiratory acidosis would leave PaCO2 above 25 mm Hg.'],
  ['Primary respiratory alkalosis with metabolic compensation', 'The patient is acidemic, so the primary process can\'t be an alkalosis.'],
  ['Anion gap metabolic acidosis with a second, metabolic alkalosis', 'Vomiting can add a metabolic alkalosis, but the gap rose by 14 and bicarbonate fell by 14, so nothing is hiding.']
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
  ['Conversion of methylmalonyl-CoA to succinyl-CoA', 'Needs vitamin B12.'],
  ['Transamination of alanine to pyruvate', 'Transaminases such as ALT use pyridoxal phosphate, the active form of vitamin B6.'],
  ['Methylation of homocysteine to methionine', 'Needs vitamin B12 and folate. B12 deficiency causes neuropathy too, but the timing fits the drug.'],
  ['Oxidative decarboxylation of pyruvate to acetyl-CoA', 'Needs thiamine (B1). Heavy drinking is a distractor here.'],
  ['Carboxylation of pyruvate to oxaloacetate', 'Needs biotin.']
 ],
 a:1,
 x:'Nine months of a single drug for latent tuberculosis means isoniazid. Isoniazid binds pyridoxal and speeds its loss in urine, causing vitamin B6 deficiency and a stocking-pattern neuropathy. Pyridoxal phosphate is the cofactor for transaminases (ALT, AST), for ALA synthase in heme synthesis, and for making GABA, serotonin and the catecholamines.',
 k:'Isoniazid depletes vitamin B6 and causes peripheral neuropathy. Give pyridoxine with isoniazid, especially to people with alcohol use, diabetes, malnutrition, HIV or pregnancy.'
},
{
 id:'cv4', s:'Cardiovascular', d:'Pharmacology',
 q:'A 72-year-old woman comes to the clinic because of 2 weeks of intermittent palpitations, fatigue and mild shortness of breath when she walks her dog. She has had no chest pain or fainting. She has hypertension and type 2 diabetes, treated with lisinopril and metformin. She has no history of stroke, heart failure or bleeding. She drinks two glasses of wine on weekends and does not smoke. Temperature is 36.8°C, pulse is about 110/min and irregularly irregular, respirations are 16/min and blood pressure is 138/84 mm Hg. The first heart sound varies in intensity. The lungs are clear, and there is no edema. Thyroid examination is normal. TSH, electrolytes and kidney function are normal. Echocardiography shows a mildly enlarged left atrium and an ejection fraction of 60%. Her rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"afib","seed":11}
 ],
 ask:'In addition to controlling her heart rate, which treatment is most important to prevent the most serious complication of this rhythm?',
 c:[
  ['Amiodarone', 'A rhythm-control drug. It does not remove the need for anticoagulation.'],
  ['Clopidogrel', 'Antiplatelet drugs are for arterial platelet-rich clots such as coronary stents, not the stasis clots of atrial fibrillation.'],
  ['Apixaban', 'Her CHA2DS2-VASc score is 4 (age 65–74, female sex, hypertension and diabetes). Atrial fibrillation lets blood stagnate in the left atrial appendage, and the clots that form can travel to the brain. A direct oral anticoagulant greatly lowers stroke risk.'],
  ['Digoxin', 'Controls rate at rest but does nothing to prevent clots.'],
  ['Aspirin alone', 'Antiplatelet therapy alone prevents far fewer strokes in atrial fibrillation than anticoagulation and still causes bleeding.']
 ],
 a:2,
 x:'The strip shows an irregularly irregular rhythm with no P waves and a wavy baseline: atrial fibrillation. Rate control relieves symptoms, but the main threat is a stroke from a left atrial thrombus. Risk is estimated with CHA2DS2-VASc (heart failure, hypertension, age 75 or older counts double, diabetes, prior stroke counts double, vascular disease, age 65–74, female sex).',
 k:'Atrial fibrillation causes stasis in the left atrial appendage. Anticoagulate patients with an elevated CHA2DS2-VASc score to prevent embolic stroke.'
},
{
 id:'cv5', s:'Cardiovascular', d:'Physiology',
 q:'A 68-year-old man comes to the emergency department because he has had two episodes of lightheadedness this week; during one he fell in his kitchen and bruised his hip. He did not lose bladder control or bite his tongue and recovered right away. He has hypertension treated with hydrochlorothiazide and has never taken β-blockers, calcium channel blockers or digoxin. Two years ago an ECG showed right bundle branch block. Temperature is 36.7°C, pulse is 48/min, respirations are 14/min and blood pressure is 124/70 mm Hg. He is alert. There is a bruise over the left hip. Heart sounds are regular with occasional pauses. Electrolytes, TSH and troponin are normal. His rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"mobitz2","rate":72}
 ],
 ask:'Where is the conduction block most likely located, and what is the best management?',
 c:[
  ['Accessory pathway; catheter ablation', 'An accessory pathway shortens the PR interval and makes a delta wave; it does not drop beats.'],
  ['AV node; observe, since it is usually benign', 'That describes Mobitz type I (Wenckebach), where the PR interval lengthens before a dropped beat.'],
  ['AV node; stop a beta-blocker', 'He takes no AV nodal blocking drugs, and the pattern is not nodal.'],
  ['Below the AV node in the His-Purkinje system; permanent pacemaker', 'The PR interval stays the same before the dropped beat and the QRS is wide, so the block is infranodal. It can progress suddenly to complete heart block.'],
  ['Sinoatrial node; atropine only', 'A sinus pause would drop the P wave as well. Here the P wave is present but not conducted.']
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
  ['Left anterior descending artery', 'Causes ST elevation in V1–V4 (anterior wall).'],
  ['Left circumflex artery', 'Causes lateral changes in I, aVL, V5 and V6.'],
  ['Right coronary artery', 'Supplies the inferior wall in most people, and the SA and AV nodes. That explains the bradycardia, and right ventricular involvement explains low blood pressure with high neck veins and clear lungs.']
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
  ['Urgent hemodialysis', 'Removes potassium definitively but takes time to arrange.'],
  ['Intravenous insulin with glucose', 'Shifts potassium into cells within 15–30 minutes, but does not directly stabilize the membrane.'],
  ['Sodium polystyrene sulfonate', 'Removes potassium through the gut over hours.']
 ],
 a:0,
 x:'Tall, narrow, peaked T waves are an early ECG sign of hyperkalemia. As potassium rises further the P wave flattens, the QRS widens and a sine-wave pattern can lead to ventricular fibrillation. Calcium is given first to stabilize the myocardium, then insulin with glucose and albuterol to shift potassium into cells, then dialysis or binders to remove it.',
 k:'Hyperkalemia with ECG changes: give IV calcium first to stabilize cardiac membranes, then shift potassium into cells, then remove it.'
},
{
 id:'cv8', s:'Cardiovascular', d:'Pharmacology',
 q:'A 24-year-old man comes to the clinic because of episodes of a racing heartbeat since his teens. The episodes start and stop suddenly, last 10–30 minutes and sometimes make him lightheaded. He can sometimes stop them by bearing down. He has never fainted. He takes no medications, drinks coffee daily and does not use drugs. His uncle had a "heart rhythm operation". Between episodes he feels well. Temperature is 36.8°C, pulse is 72/min and regular, and blood pressure is 122/76 mm Hg. Heart and lung examinations are normal. Echocardiography is normal. His resting rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"wpw","rate":70}
 ],
 ask:'If he develops atrial fibrillation, which drug should be avoided?',
 c:[
  ['Catheter ablation of the pathway', 'The definitive treatment.'],
  ['Verapamil', 'Blocking the AV node sends more atrial impulses down the accessory pathway, which can cause a very fast ventricular rate and ventricular fibrillation.'],
  ['Ibutilide', 'A class III drug that can be used for pre-excited atrial fibrillation.'],
  ['Procainamide', 'Slows conduction in the accessory pathway, so it is a preferred drug for pre-excited atrial fibrillation.'],
  ['Synchronized cardioversion', 'Appropriate if he is unstable.']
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
  ['Amlodipine', 'A dihydropyridine calcium channel blocker; it does not prolong the QT interval.'],
  ['Azithromycin', 'Macrolides block cardiac potassium (IKr) channels, which lengthens repolarization and the QT interval. Low potassium and magnesium add to the risk of torsades de pointes.'],
  ['Metformin', 'Not associated with QT prolongation.'],
  ['Lisinopril', 'Tends to raise potassium and does not prolong QT.']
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
  ['Dilated cardiomyopathy', 'The loop shifts right with a larger volume and a smaller stroke volume, not a taller loop.'],
  ['Aortic regurgitation', 'Would greatly enlarge end-diastolic volume and remove the isovolumetric relaxation phase.'],
  ['Mitral stenosis', 'Lowers left ventricular filling, so end-diastolic volume and pressure fall.'],
  ['Aortic stenosis', 'The ventricle must generate a much higher pressure to open the stiff valve, so the loop gets taller with a similar stroke volume, and the hypertrophied wall raises diastolic pressure.'],
  ['Mitral regurgitation', 'Blood leaks back to the atrium during systole, so there is no true isovolumetric contraction and end-diastolic volume increases.']
 ],
 a:3,
 x:'The new loop peaks above 200 mm Hg while stroke volume (width) stays about 65 mL. A high systolic pressure is needed to eject through a narrowed aortic valve (pressure overload). Concentric hypertrophy then stiffens the ventricle, raising diastolic pressures along the bottom of the loop.',
 k:'Aortic stenosis makes the pressure-volume loop taller (high systolic pressure, similar stroke volume) with a raised diastolic limb from concentric hypertrophy.'
},
{
 id:'cv11', s:'Cardiovascular', d:'Pathology',
 q:'A 17-year-old boy is brought to the emergency department after collapsing during a basketball game. A coach used an automated defibrillator, which delivered one shock, and he regained consciousness. He has had chest pain and lightheadedness with hard exercise for a year but did not tell anyone. He takes no medications and denies using stimulants. His father died suddenly at age 35, and a cousin has a "thick heart". Temperature is 36.8°C, pulse is 88/min and blood pressure is 118/70 mm Hg. The carotid pulse rises briskly and has two peaks. There is a harsh crescendo-decrescendo systolic murmur at the left lower sternal border that does not radiate to the neck. The murmur gets louder when he stands up from squatting and during Valsalva, and softer with sustained handgrip. ECG shows left ventricular hypertrophy with deep, narrow Q waves in the lateral leads. Echocardiography shows a septum 24 mm thick.',
 ask:'Which finding is most likely on cardiac biopsy?',
 c:[
  ['Granulomas with giant cells', 'Sarcoid or giant cell myocarditis.'],
  ['Fibrofatty replacement of the right ventricle', 'Arrhythmogenic right ventricular cardiomyopathy, which does not cause this murmur.'],
  ['Amyloid deposits', 'Restrictive cardiomyopathy in older adults.'],
  ['Lymphocytic infiltrate with myocyte necrosis', 'Viral myocarditis, usually after a viral illness.'],
  ['Myofiber disarray with interstitial fibrosis', 'Hypertrophic cardiomyopathy: disorganized, hypertrophied myocytes, usually from autosomal dominant mutations in sarcomere proteins such as β-myosin heavy chain or myosin-binding protein C.']
 ],
 a:4,
 x:'Standing lowers venous return, so the left ventricle is smaller and the outflow tract narrows more against the thickened septum; the murmur grows louder. Handgrip raises afterload, keeps the ventricle fuller and softens the murmur. Hypertrophic cardiomyopathy is the classic cause of sudden cardiac death in young athletes.',
 k:'Hypertrophic cardiomyopathy: autosomal dominant sarcomere mutations, myofiber disarray, and an outflow murmur that gets louder with less preload (standing, Valsalva).'
},
{
 id:'cv12', s:'Cardiovascular', d:'Physiology',
 q:'A 71-year-old woman comes to the emergency department because of 3 days of palpitations, fatigue and mild shortness of breath. She had rheumatic fever as a child and has mild mitral stenosis. She also has COPD and uses an albuterol inhaler. She does not drink alcohol. Temperature is 36.9°C, pulse is 150/min and regular, respirations are 20/min, blood pressure is 128/78 mm Hg and oxygen saturation is 94% on room air. Neck veins show rapid flutter-like pulsations. There is a soft low-pitched diastolic rumble at the apex. There are scattered wheezes. Carotid massage briefly slows the ventricular rate and reveals regular sawtooth waves. TSH is normal. Her rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"flutter","ratio":2}
 ],
 ask:'Where does the abnormal circuit driving this rhythm most commonly run?',
 c:[
  ['Around the tricuspid annulus in the right atrium', 'Typical atrial flutter is a macro-reentrant loop in the right atrium through the cavotricuspid isthmus, which is the target of ablation.'],
  ['In the ventricular septum', 'Ventricular tachycardia makes wide QRS complexes.'],
  ['Around the pulmonary veins in the left atrium', 'The usual trigger site for atrial fibrillation.'],
  ['Within the AV node', 'AV nodal reentry causes a narrow-complex tachycardia with hidden P waves, not sawtooth waves.'],
  ['Through an accessory pathway', 'Causes AV reentrant tachycardia, without flutter waves.']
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
  ['Corynebacterium diphtheriae', 'Its toxin can cause myocarditis, with a pharyngeal pseudomembrane.'],
  ['Trypanosoma cruzi', 'Chagas disease causes cardiomyopathy and conduction disease, but in people from Latin America.'],
  ['Rickettsia rickettsii', 'Rocky Mountain spotted fever: rash starting on the wrists and ankles, not a single expanding ring.']
 ],
 a:1,
 x:'P waves and QRS complexes march at their own rates with no relationship: third-degree (complete) AV block with a slow, wide escape rhythm. After erythema migrans in a tick-endemic area, this points to Lyme carditis, which usually resolves with IV ceftriaxone and sometimes a temporary pacemaker.',
 k:'Lyme carditis can cause any degree of AV block, including complete heart block, weeks after erythema migrans.'
},
{
 id:'rs3', s:'Respiratory', d:'Physiology',
 q:'A 26-year-old woman comes to the clinic because of episodes of wheezing, chest tightness and coughing over 6 months. Symptoms are worse at night, when she wakes about twice a week, and when she runs outdoors on cold mornings. She had eczema as a child, and she sneezes when near cats. She takes no medications. She has never smoked. Her mother has hay fever. Today she has had symptoms since a cold 1 week ago. Temperature is 36.9°C, pulse is 96/min, respirations are 22/min and oxygen saturation is 95% on room air. She speaks in full sentences. There are scattered high-pitched expiratory wheezes in both lungs and a prolonged expiratory phase. There is no clubbing. Her flow-volume loop at this visit is shown beside a normal loop. Repeat testing 15 minutes after inhaled albuterol shows FEV1 increased by 18%.',
 ex:[
  {"t":"line","title":"Flow-volume loops","x":{"label":"Volume exhaled from total lung capacity (L)","min":0,"max":6,"step":1},"y":{"label":"Flow (L/s)","min":-6,"max":10,"step":2},"series":[{"name":"Normal","pts":[[0,0],[0.3,8],[0.7,9],[1.5,7.5],[2.5,5.5],[3.5,3.2],[4.5,1],[4.8,0],[4.5,-3.5],[3.5,-5],[2.4,-5.2],[1.2,-4.6],[0.3,-2.5],[0,0]]},{"name":"Patient","dash":true,"pts":[[0.6,0],[0.8,5],[1.1,5.4],[1.6,3.6],[2.2,2.2],[3,1.1],[3.6,0.4],[3.8,0],[3.6,-3.2],[2.8,-4.6],[2,-4.8],[1.2,-4.2],[0.7,-2],[0.6,0]]}]}
 ],
 ask:'Which set of changes is most consistent with her loop?',
 c:[
  ['Normal FEV1/FVC, decreased total lung capacity', 'Restriction: the loop is narrow but tall with a normal shape.'],
  ['Flattened inspiratory limb only', 'A variable extrathoracic obstruction such as vocal cord paralysis.'],
  ['Decreased FEV1/FVC, increased residual volume', 'Obstruction: low peak flow, a scooped-out expiratory limb and air trapping that shifts the loop toward higher lung volumes.'],
  ['Flattened inspiratory and expiratory limbs', 'A fixed upper airway obstruction such as tracheal stenosis.'],
  ['Increased FEV1/FVC with decreased compliance', 'Seen with pulmonary fibrosis.']
 ],
 a:2,
 x:'The patient loop has a low peak flow and a concave expiratory limb as small airways narrow during forced expiration. It starts and ends at higher lung volumes because air is trapped. Asthma is a reversible obstruction: FEV1 improves by at least 12% after a bronchodilator.',
 k:'Obstructive disease: low FEV1/FVC, a scooped expiratory flow-volume curve, and air trapping (high residual volume).'
},
{
 id:'rs4', s:'Respiratory', d:'Physiology',
 q:'A 61-year-old woman develops sudden shortness of breath and sharp right-sided chest pain that worsens with breathing on day 5 after a right hip replacement. She has been mostly in bed because of pain. She has breast cancer treated with tamoxifen and is obese (BMI 34). She received a reduced dose of prophylactic heparin because of oozing from the wound. Temperature is 37.8°C, pulse is 112/min, respirations are 28/min, blood pressure is 118/74 mm Hg and oxygen saturation is 89% on room air. The lungs are clear. The right calf is swollen and tender. Heart sounds are normal. ECG shows sinus tachycardia. Arterial blood is drawn while she breathes room air at sea level.',
 labs:[['Arterial pH','7.48'], ['PaCO2','32 mm Hg'], ['PaO2','62 mm Hg']],
 ask:'What is her alveolar-arterial (A-a) oxygen gradient? (Assume FiO2 0.21, barometric pressure 760 mm Hg, water vapor 47 mm Hg and respiratory quotient 0.8.)',
 c:[
  ['About 10 mm Hg', 'A normal value for a young adult; her gradient is much wider.'],
  ['About 88 mm Hg', 'Results from forgetting to subtract PaCO2/0.8.'],
  ['About 150 mm Hg', 'This is the inspired oxygen pressure, not the gradient.'],
  ['About 48 mm Hg', 'PAO2 = 0.21 × (760 − 47) − 32/0.8 = 150 − 40 = 110 mm Hg. A-a gradient = 110 − 62 = 48 mm Hg.'],
  ['About 20 mm Hg', 'Roughly normal for her age; the calculation gives far more.']
 ],
 a:3,
 x:'A raised A-a gradient means oxygen is not getting from alveoli into blood normally, as with V/Q mismatch, shunt or diffusion problems. In pulmonary embolism, blocked arteries create dead space and divert flow to other regions, causing V/Q mismatch. Hypoxemia drives hyperventilation, producing respiratory alkalosis.',
 k:'A-a gradient = [FiO2 × (Patm − 47) − PaCO2/0.8] − PaO2. It is raised by V/Q mismatch (such as pulmonary embolism), shunt and diffusion defects, and normal in hypoventilation and high altitude.'
},
{
 id:'rs5', s:'Respiratory', d:'Physiology',
 q:'Three members of a family are brought to the emergency department on a cold January morning. They woke with headaches, nausea and confusion; the family dog was found lethargic. They heat their house with an old gas furnace that a technician called "overdue for service". The mother, age 38, has a throbbing headache and is drowsy but follows commands. She has no medical problems. Temperature is 36.9°C, pulse is 112/min, respirations are 22/min and blood pressure is 128/80 mm Hg. Pulse oximetry reads 99% on room air. Her skin and lips are pink. Arterial PaO2 is 98 mm Hg. A blood sample is sent to a research laboratory, where its oxygen-hemoglobin dissociation curve is compared with a normal curve at the same hemoglobin concentration.',
 ex:[
  {"t":"line","title":"Oxygen content of blood vs PO2","x":{"label":"PO2 (mm Hg)","min":0,"max":100,"step":20},"y":{"label":"Oxygen content (mL O2/dL)","min":0,"max":22,"step":4},"series":[{"name":"Normal blood","pts":[[0,0],[10,3],[20,7],[27,10],[35,13],[40,15],[50,17],[60,18.4],[80,19.4],[100,19.8]]},{"name":"Patient","dash":true,"pts":[[0,0],[5,3],[10,6],[15,7.8],[20,8.6],[30,9.4],[40,9.7],[60,9.9],[100,10]]}]}
 ],
 ask:'Which best explains the patient curve?',
 c:[
  ['Methemoglobinemia from nitrates', 'Also shifts left and lowers content, but pulse oximetry tends to read about 85% and the blood is chocolate-colored.'],
  ['Cyanide inhibiting cytochrome oxidase', 'Blocks oxygen use in mitochondria; the dissociation curve is normal and venous blood stays highly oxygenated.'],
  ['Lower hemoglobin concentration from anemia', 'Anemia lowers maximum content but does not shift the curve left.'],
  ['Increased 2,3-bisphosphoglycerate', 'Shifts the curve right, helping oxygen release.'],
  ['Carbon monoxide bound to hemoglobin', 'CO occupies binding sites, lowering oxygen content, and keeps the remaining sites holding oxygen more tightly (left shift), so less is released in tissues. PaO2 and the standard pulse oximeter stay normal.']
 ],
 a:4,
 x:'The patient curve reaches only half the normal oxygen content and is shifted to the left. Carbon monoxide binds hemoglobin about 240 times more avidly than oxygen. A standard pulse oximeter cannot tell carboxyhemoglobin from oxyhemoglobin; co-oximetry is needed. Treat with 100% oxygen, or hyperbaric oxygen if severe.',
 k:'Carbon monoxide lowers oxygen content and shifts the dissociation curve left, while PaO2 and standard pulse oximetry stay normal.'
},
{
 id:'rs6', s:'Respiratory', d:'Pathology',
 q:'A 34-year-old woman comes to the clinic because of 2 months of dry cough, fatigue, mild shortness of breath and aching in her ankles. Three weeks ago tender red bumps appeared on both shins. She also has blurred vision and redness in her right eye. She is a schoolteacher, has never smoked, has not traveled and has no known exposure to tuberculosis. Temperature is 37.6°C, pulse is 84/min and oxygen saturation is 96% on room air. There are tender, warm, red nodules on both shins. The right eye is red with cells in the anterior chamber. The lungs are clear. Chest x-ray shows bilateral hilar lymphadenopathy with clear lung fields. An interferon-gamma release assay is negative.',
 labs:[['Calcium','11.3 mg/dL'], ['PTH','8 pg/mL (low)'], ['1,25-dihydroxyvitamin D','High'], ['Angiotensin-converting enzyme','High']],
 ask:'A transbronchial biopsy is most likely to show which finding?',
 c:[
  ['Noncaseating granulomas', 'Sarcoidosis. Activated macrophages in granulomas express 1α-hydroxylase, making calcitriol and raising calcium, which suppresses PTH.'],
  ['Small round blue cells', 'Small cell carcinoma, a central mass in a smoker.'],
  ['Caseating granulomas with acid-fast bacilli', 'Tuberculosis. Its granulomas have central caseous necrosis.'],
  ['Ferruginous bodies', 'Asbestosis, with lower-lobe fibrosis and pleural plaques.'],
  ['Eosinophils with Charcot-Leyden crystals', 'Asthma or eosinophilic lung disease.']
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
  ['Uniform cells in nests with salt-and-pepper chromatin', 'Bronchial carcinoid, in younger patients, sometimes causing flushing and diarrhea.'],
  ['Small cells with scant cytoplasm and neuroendocrine markers such as chromogranin', 'Small cell carcinoma, which can secrete ADH (SIADH) or ACTH and cause Lambert-Eaton syndrome.'],
  ['Large pleomorphic cells without differentiation', 'Large cell carcinoma, peripheral, sometimes producing hCG.'],
  ['Glands with mucin and TTF-1 staining', 'Adenocarcinoma, usually peripheral and the most common lung cancer in nonsmokers.'],
  ['Keratin pearls and intercellular bridges', 'Squamous cell carcinoma, also central in smokers, but it makes PTH-related peptide (hypercalcemia), not ADH.']
 ],
 a:1,
 x:'Low serum sodium and osmolality with inappropriately concentrated urine and high urine sodium in a euvolemic patient is SIADH. In a heavy smoker with a central mass, the source is small cell carcinoma, a neuroendocrine tumor of Kulchitsky cells.',
 k:'Small cell lung cancer: central, smokers, neuroendocrine markers, and paraneoplastic SIADH, ACTH (Cushing) or Lambert-Eaton syndrome.'
},
{
 id:'rs8', s:'Respiratory', d:'Genetics',
 q:'A 3-year-old boy is brought to the clinic because of his fourth pneumonia in 18 months and a cough that produces thick sputum most mornings. His parents say his stools are bulky, greasy and very foul-smelling, and they float. He had a bowel blockage at birth that needed surgery. He eats well but is below the 5th percentile for weight and the 25th for height. His parents notice he tastes salty when they kiss him. Temperature is 37.9°C, pulse is 120/min, respirations are 34/min and oxygen saturation is 93% on room air. There is clubbing of the fingers. Coarse crackles are heard over both upper lobes. Nasal polyps are seen. Sputum culture grows Pseudomonas aeruginosa. Sweat chloride is 82 mmol/L on two tests.',
 ask:'The most common mutation in his disease causes which defect?',
 c:[
  ['Lack of α1-antitrypsin secretion', 'Causes emphysema and liver disease in adults.'],
  ['Absent dynein arms in cilia', 'Primary ciliary dyskinesia: infections and infertility, sometimes situs inversus, with normal sweat chloride.'],
  ['A misfolded protein that is broken down before it reaches the cell surface', 'The ΔF508 deletion in CFTR causes misfolding; the protein is retained in the endoplasmic reticulum and degraded.'],
  ['Deficient surfactant production', 'Neonatal respiratory distress in premature infants.'],
  ['A channel that reaches the surface but cannot open', 'A gating mutation, such as G551D, which responds to ivacaftor. Less common than ΔF508.']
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
  ['Collagen deposition in the interstitium', 'Pulmonary fibrosis, a restrictive pattern.'],
  ['Mucous gland hyperplasia from irritants', 'Chronic bronchitis, a productive cough in smokers.'],
  ['Thickened bronchial walls with eosinophils', 'Asthma, which is reversible and episodic.'],
  ['Unopposed neutrophil elastase destroying alveolar walls', 'α1-antitrypsin deficiency. Without this protease inhibitor, elastase breaks down elastin throughout the acinus, causing panacinar emphysema in the lower lobes at a young age.'],
  ['Permanent bronchial dilation after infection', 'Bronchiectasis, with large volumes of foul sputum.']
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
  ['Lower hematocrit', 'Erythropoietin from the kidney raises hematocrit over weeks.'],
  ['Lower red cell 2,3-BPG', '2,3-BPG rises, helping oxygen unload.'],
  ['Lower minute ventilation', 'Ventilation keeps rising over the first days (ventilatory acclimatization) as the kidneys correct the alkalosis that was holding it back.'],
  ['Higher arterial pH', 'pH is highest right after arrival, from hyperventilation. Over days the kidneys excrete bicarbonate, so pH falls back toward normal.'],
  ['Higher pulmonary artery pressure', 'Hypoxic vasoconstriction of pulmonary arteries raises pulmonary pressure, which persists and can cause right ventricular hypertrophy.']
 ],
 a:4,
 x:'Low inspired oxygen drives peripheral chemoreceptors and ventilation, causing respiratory alkalosis. Acclimatization brings renal bicarbonate loss (pH falls toward normal), more 2,3-BPG, more erythropoietin and red cells, more capillaries and mitochondria. Hypoxic pulmonary vasoconstriction is sustained, so pulmonary artery pressure stays high.',
 k:'High altitude: hyperventilation and respiratory alkalosis, renal bicarbonate loss, more 2,3-BPG and red cells, and sustained hypoxic pulmonary vasoconstriction.'
},
{
 id:'rs11', s:'Respiratory', d:'Pathology',
 q:'A female infant is born at 29 weeks\' gestation by emergency cesarean delivery because of maternal preeclampsia with severe features. The mother is 34, has type 1 diabetes with poor glucose control during pregnancy, and was not in labor. Delivery was performed within 6 hours of the decision, and no medications were given to the mother before delivery other than magnesium sulfate and antihypertensives. The infant weighs 1,250 g. Apgar scores are 5 and 7. Within an hour she has grunting, nasal flaring, intercostal retractions and a respiratory rate of 72/min, with cyanosis that improves only partly with oxygen. Breath sounds are decreased in both lungs. Chest x-ray shows diffuse fine ground-glass opacities with air bronchograms and low lung volumes.',
 ask:'Which treatment given to the mother 48 hours before delivery would most likely have reduced the risk of this condition?',
 c:[
  ['Betamethasone', 'Antenatal corticosteroids speed type II pneumocyte maturation and surfactant production.'],
  ['Magnesium sulfate', 'Given before early preterm birth to protect the fetal brain, not the lungs.'],
  ['Indomethacin', 'A tocolytic that can close the fetal ductus arteriosus.'],
  ['Insulin', 'Maternal diabetes delays surfactant production; insulin given to the mother does not cross the placenta.'],
  ['Thyroxine', 'Not used to promote lung maturation.']
 ],
 a:0,
 x:'Neonatal respiratory distress syndrome comes from too little surfactant (dipalmitoylphosphatidylcholine) from type II pneumocytes. Without it, surface tension collapses alveoli at the end of expiration. Risk is higher with prematurity, maternal diabetes (fetal insulin suppresses surfactant) and cesarean delivery without labor. A lecithin-sphingomyelin ratio below 1.5 in amniotic fluid predicts it.',
 k:'Neonatal respiratory distress syndrome: surfactant deficiency in premature infants. Antenatal steroids speed lung maturity.'
},
{
 id:'rs12', s:'Respiratory', d:'Pathology',
 q:'A 68-year-old man comes to the clinic because of 3 years of slowly worsening shortness of breath and a dry cough. He worked for 30 years as a pipe fitter in a navy shipyard, where he cut and fitted insulation around boilers and pipes. He smoked a pack a day for 20 years and quit 15 years ago. Temperature is 36.8°C, pulse is 86/min and oxygen saturation is 92% on room air. There is clubbing of the fingers. Fine "Velcro" crackles are heard at both lung bases. Pulmonary function tests show a restrictive pattern with a low DLCO. Chest CT shows interstitial fibrosis in the lower lobes and calcified plaques on the diaphragmatic and lateral pleura. A biopsy shows golden-brown, beaded rods in the interstitium that stain with Prussian blue.',
 ask:'Which tumor is he at greatest risk of developing?',
 c:[
  ['Hepatic angiosarcoma', 'Linked to vinyl chloride and arsenic.'],
  ['Bronchogenic carcinoma', 'Lung cancer is the most common cancer in asbestos-exposed people, and smoking multiplies the risk.'],
  ['Nasopharyngeal carcinoma', 'Linked to Epstein-Barr virus.'],
  ['Malignant mesothelioma', 'Strongly linked to asbestos, but rarer than lung carcinoma even in exposed workers.'],
  ['Bladder urothelial carcinoma', 'Linked to aromatic amines and smoking.']
 ],
 a:1,
 x:'Asbestosis causes lower-lobe fibrosis and calcified pleural plaques; biopsy may show ferruginous (asbestos) bodies, golden-brown rods with a beaded look. Mesothelioma is the tumor most specific to asbestos, but bronchogenic carcinoma is more common.',
 k:'Asbestos exposure: lower-lobe fibrosis and pleural plaques. Lung carcinoma is the most common resulting cancer; mesothelioma is the most specific.'
},
{
 id:'rs13', s:'Respiratory', d:'Physiology',
 q:'A 24-year-old man is brought to the emergency department 20 minutes after being stabbed in the right side of his chest. He is very short of breath and anxious. He takes no medications. Temperature is 36.4°C, pulse is 136/min, respirations are 34/min, blood pressure is 78/50 mm Hg and oxygen saturation is 84% on a non-rebreather mask. There is a 2-cm wound in the right fifth intercostal space at the midaxillary line. Breath sounds are absent on the right, and the right chest is hyperresonant and moves poorly with breathing. The trachea is shifted to the left and the neck veins are distended. Heart sounds are normal and not muffled. The abdomen is soft. A bedside ultrasound shows no fluid around the heart.',
 ask:'Which mechanism best explains his low blood pressure?',
 c:[
  ['Loss of blood volume from a lacerated lung', 'Hemorrhage would flatten the neck veins.'],
  ['Vagal reflex from pain', 'Would cause bradycardia, not tachycardia.'],
  ['Rising intrathoracic pressure compressing the great veins and lowering venous return', 'Tension pneumothorax: a one-way valve lets air into the pleural space on each breath. Pressure builds, shifts the mediastinum and kinks and compresses the venae cavae, so preload and cardiac output fall.'],
  ['Septic vasodilation', 'Too soon after injury and does not explain the chest findings.'],
  ['Pericardial blood compressing the ventricles', 'Cardiac tamponade also causes hypotension and distended neck veins, but breath sounds would be present and the trachea midline.']
 ],
 a:2,
 x:'Absent breath sounds, hyperresonance and tracheal deviation away from the injured side, with shock and distended neck veins, are tension pneumothorax. Treat right away with needle decompression and then a chest tube, without waiting for imaging.',
 k:'Tension pneumothorax: tracheal shift away, hyperresonance, absent breath sounds and obstructive shock from reduced venous return. Decompress immediately.'
},
{
 id:'rs14', s:'Respiratory', d:'Microbiology',
 q:'A 58-year-old man is brought to the emergency department because of 3 days of high fever, dry cough and shortness of breath, along with watery diarrhea and increasing confusion. He returned 5 days ago from a convention at a large hotel with a pool and hot tub. He smokes a pack a day, drinks 4 beers a night and has type 2 diabetes. Temperature is 40.1°C, pulse is 92/min, respirations are 26/min, blood pressure is 118/70 mm Hg and oxygen saturation is 89% on room air. He is oriented to person only. Crackles are heard over the right lower lobe. The abdomen is soft. Chest x-ray shows consolidation of the right lower lobe. Sputum Gram stain shows many neutrophils but few organisms.',
 labs:[['Sodium','128 mEq/L'], ['AST / ALT','96 / 84 U/L'], ['Creatinine','1.6 mg/dL'], ['Phosphorus','1.9 mg/dL']],
 ask:'Which test is best to confirm the most likely cause?',
 c:[
  ['Growth on blood agar', 'Legionella needs buffered charcoal yeast extract agar with cysteine and iron.'],
  ['India ink stain of sputum', 'Detects Cryptococcus.'],
  ['Cold agglutinin titer', 'Suggests Mycoplasma, usually milder walking pneumonia in young people.'],
  ['Urine antigen test', 'Legionella pneumophila: an intracellular gram-negative rod spread by aerosolized water. The urine antigen detects serogroup 1, the most common.'],
  ['Acid-fast stain of sputum', 'For tuberculosis.']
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
  ['Lower alveolar PO2', 'A high V/Q makes alveolar PO2 higher at the apex.'],
  ['Higher blood flow per unit volume', 'Gravity sends more blood to the base.'],
  ['Higher ventilation per unit volume', 'Basal alveoli are smaller and on a steeper part of the compliance curve, so they are ventilated more.'],
  ['Higher alveolar PCO2', 'PCO2 is lower at the apex.'],
  ['Higher ventilation-perfusion ratio', 'Both fall toward the apex, but blood flow falls more, so V/Q is highest at the apex (about 3) and lowest at the base (about 0.6).']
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
  ['Rituximab', 'An anti-CD20 antibody for B-cell lymphomas.'],
  ['Imatinib', 'Targets BCR-ABL and c-KIT.'],
  ['Trastuzumab', 'Targets HER2, used mainly in breast and gastric cancer.'],
  ['Vemurafenib', 'Targets BRAF V600E, as in melanoma.']
 ],
 a:0,
 x:'Adenocarcinoma is the most common lung cancer overall and in people who never smoked; it is usually peripheral. Testing for driver mutations (EGFR, ALK, ROS1, KRAS, BRAF) guides therapy. ALK rearrangements respond to drugs such as alectinib.',
 k:'Lung adenocarcinoma: peripheral, most common in nonsmokers, TTF-1 and mucin positive. EGFR mutations respond to EGFR tyrosine kinase inhibitors.'
},
{
 id:'rs17', s:'Respiratory', d:'Pathology',
 q:'A 48-year-old man is admitted to the intensive care unit with severe acute pancreatitis after a weekend of heavy drinking. He has severe epigastric pain radiating to the back, and his lipase is 12 times normal. He receives large volumes of IV fluids. On day 2 he becomes severely short of breath. He has no history of heart disease. Temperature is 38.4°C, pulse is 122/min, respirations are 34/min and blood pressure is 102/64 mm Hg. Oxygen saturation is 86% on a non-rebreather mask. Diffuse crackles are heard in both lungs. Jugular venous pressure is not raised. He is intubated; PaO2 is 58 mm Hg on 60% oxygen. Chest x-ray shows bilateral patchy opacities. Echocardiography shows normal left ventricular size and function and no valve disease. BNP is normal.',
 ask:'Which finding would most likely be seen in his lungs at this stage?',
 c:[
  ['Thickened arterioles with plexiform lesions', 'Pulmonary arterial hypertension.'],
  ['Hyaline membranes lining the alveoli', 'Acute respiratory distress syndrome. Endothelial and epithelial injury lets protein-rich fluid leak in, and fibrin and necrotic cells form hyaline membranes.'],
  ['Collapsed alveoli from a plugged bronchus', 'Atelectasis from mucus.'],
  ['Neutrophils filling one lobe', 'Lobar pneumonia.'],
  ['Hemosiderin-laden macrophages', 'Seen in chronic left heart failure.']
 ],
 a:1,
 x:'ARDS is acute hypoxemic respiratory failure with bilateral opacities not explained by heart failure. Triggers include sepsis, pneumonia, aspiration, pancreatitis and trauma. Neutrophils release proteases and free radicals that damage the alveolar-capillary membrane (diffuse alveolar damage). Low tidal volume ventilation improves survival.',
 k:'ARDS: diffuse alveolar damage with hyaline membranes and protein-rich edema after injuries such as sepsis or pancreatitis, with normal heart function.'
},
{
 id:'ms3', s:'Musculoskeletal', d:'Pathology',
 q:'A 56-year-old man comes to the emergency department at 4 AM because he woke with severe pain in his right big toe; even the bed sheet touching it is unbearable. He had a similar but milder episode in the same toe 2 years ago that went away in a week. He drinks 6 beers a day and ate a large steak dinner last night. He has hypertension, and his doctor started a new blood pressure pill 2 weeks ago in addition to amlodipine. He also has obesity (BMI 33) and takes no other drugs. Temperature is 37.9°C, pulse is 98/min and blood pressure is 146/90 mm Hg. The first metatarsophalangeal joint of the right foot is red, hot, swollen and exquisitely tender. There are no skin breaks or other affected joints. Serum uric acid is 9.4 mg/dL and creatinine is 1.0 mg/dL. The joint is aspirated.',
 ex:[
  {"t":"table","title":"Synovial fluid analysis","head":["Test","Result"],"rows":[["Appearance","Cloudy, yellow"],["White cells","28,000/mm³, 85% neutrophils"],["Gram stain","No organisms"],["Polarized light microscopy","Needle-shaped crystals, yellow when parallel to the compensator axis"]]}
 ],
 ask:'Which new drug most likely triggered this attack?',
 c:[
  ['Doxazosin', 'An α1 blocker that does not change urate.'],
  ['Losartan', 'Losartan slightly increases uric acid excretion.'],
  ['Hydrochlorothiazide', 'Thiazides reduce uric acid excretion by competing for the same proximal tubule transporters, raising serum urate.'],
  ['Amlodipine', 'Not linked to gout.'],
  ['Spironolactone', 'Not a usual cause of hyperuricemia.']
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
  ['Calcium oxalate', 'Seen in kidney stones and ethylene glycol poisoning.'],
  ['Basic calcium phosphate', 'Causes calcific tendinitis; not birefringent on routine microscopy.'],
  ['Cholesterol', 'Flat plates with notched corners in chronic effusions.'],
  ['Calcium pyrophosphate dihydrate', 'Rhomboid, weakly positively birefringent crystals (blue when parallel). The cartilage calcification is chondrocalcinosis.'],
  ['Monosodium urate', 'Needle-shaped and negatively birefringent.']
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
  ['Urate tophi', 'Chronic gout.'],
  ['Osteophytes at the joint margin', 'Osteoarthritis, affecting distal and proximal interphalangeal joints (Heberden and Bouchard nodes).'],
  ['Neutrophils digesting cartilage after bacterial infection', 'Septic arthritis, usually one joint.'],
  ['Pannus of inflamed, proliferating synovium', 'Rheumatoid arthritis. Synovial fibroblasts, macrophages and lymphocytes form pannus, which releases TNF-α, IL-1, IL-6 and enzymes that erode cartilage and bone.']
 ],
 a:4,
 x:'Symmetric small-joint arthritis of the hands with long morning stiffness and anti-CCP antibodies (highly specific) is rheumatoid arthritis, associated with HLA-DR4. Methotrexate is first-line; TNF inhibitors are added when needed (screen for latent TB first).',
 k:'Rheumatoid arthritis: symmetric MCP, PIP and wrist synovitis sparing the DIP joints; anti-CCP is specific; pannus erodes cartilage and bone.'
},
{
 id:'ms6', s:'Musculoskeletal', d:'Immunology',
 q:'A 24-year-old man comes to the clinic because of 1 year of low back pain and stiffness in his lower back and buttocks. The stiffness is worst when he wakes and after sitting for long periods, lasts more than an hour each morning, and improves with exercise and a hot shower; rest makes it worse. Ibuprofen helps a lot. Six months ago he had a painful red left eye with sensitivity to light and blurred vision that an ophthalmologist treated with steroid drops. He has no diarrhea, rash or urinary symptoms. He takes no other medications. Vital signs are normal. There is tenderness over both sacroiliac joints and the left Achilles tendon insertion. His clinic chart is shown.',
 ex:[
  {"t":"record","title":"Clinic chart","sections":[{"h":"Examination","rows":[["Modified Schober test","2 cm increase (normal at least 5 cm)"],["Chest expansion","2 cm (normal at least 5 cm)"],["Sacroiliac joints","Tender on both sides"]]},{"h":"Results","rows":[["Pelvic x-ray","Erosions and sclerosis of both sacroiliac joints"],["ESR","38 mm/h"],["Rheumatoid factor","Negative"]]}]}
 ],
 ask:'Which gene is most strongly associated with his disease?',
 c:[
  ['HLA-B27', 'Ankylosing spondylitis and the other seronegative spondyloarthritides (reactive, psoriatic and inflammatory bowel disease arthritis).'],
  ['HLA-B51', 'Behçet disease.'],
  ['HLA-DQ2', 'Celiac disease.'],
  ['HLA-DR4', 'Rheumatoid arthritis.'],
  ['HLA-DR3', 'Type 1 diabetes, SLE, Graves disease.']
 ],
 a:0,
 x:'Inflammatory back pain in a young man (better with activity, worse with rest), limited spinal motion, bilateral sacroiliitis and anterior uveitis are ankylosing spondylitis. Late changes include a fused "bamboo spine". NSAIDs are first-line, then TNF or IL-17 inhibitors.',
 k:'Ankylosing spondylitis: HLA-B27, inflammatory back pain, bilateral sacroiliitis, reduced spinal mobility and anterior uveitis.'
},
{
 id:'ms7', s:'Musculoskeletal', d:'Genetics',
 q:'A 5-year-old boy is brought to the clinic because his kindergarten teacher noticed that he falls more than other children and can\'t keep up on the playground. He walked at 18 months and has always run awkwardly. He walks on his toes. His parents say he pushes on his thighs with his hands to stand up from the floor. He has mild learning difficulties. His mother\'s brother used a wheelchair by age 12 and died at 19 of heart and breathing problems. Vital signs are normal. He has weakness of the hips and shoulders, a waddling gait and an exaggerated lower back curve. His calves are large and firm. Reflexes are reduced at the knees. Sensation is normal.',
 labs:[['Creatine kinase','15,000 U/L'], ['AST / ALT','210 / 180 U/L']],
 ask:'Which mutation is most likely?',
 c:[
  ['A CTG repeat expansion in DMPK', 'Myotonic dystrophy: grip that cannot release, cataracts, frontal balding.'],
  ['A frameshift deletion in the dystrophin gene', 'Duchenne muscular dystrophy. Frameshift deletions produce no functional dystrophin, which links the cytoskeleton to the extracellular matrix, so fibers tear and are replaced by fat and fibrous tissue (pseudohypertrophy).'],
  ['An in-frame deletion in the dystrophin gene', 'Becker dystrophy: a shorter but partly working protein, milder and later onset.'],
  ['Deletion of SMN1', 'Spinal muscular atrophy: a floppy infant with tongue fasciculations and normal CK.'],
  ['A GAA repeat in frataxin', 'Friedreich ataxia.']
 ],
 a:1,
 x:'Using the hands to climb up the legs (Gowers sign) shows proximal weakness. Duchenne is X-linked recessive, so it affects boys and passes through carrier mothers. Dilated cardiomyopathy and respiratory failure are common causes of death.',
 k:'Duchenne muscular dystrophy: X-linked frameshift deletion in dystrophin, Gowers sign, calf pseudohypertrophy and very high CK.'
},
{
 id:'ms8', s:'Musculoskeletal', d:'Immunology',
 q:'A 31-year-old woman comes to the clinic because of drooping eyelids and double vision for 2 months. Both get worse toward the evening and after reading, and improve after rest. Lately her jaw tires when chewing steak, and her voice becomes nasal after talking for a long time. She has had no numbness. She has hypothyroidism treated with levothyroxine. Vital signs are normal. She has bilateral ptosis that worsens after she looks upward for 60 seconds, and an ice pack placed over her eyelids for 2 minutes improves it. Eye movements are weak in several directions without a pattern of a single nerve. Neck flexion is weak. Reflexes and sensation are normal. Chest CT shows an enlarged anterior mediastinal mass. Repetitive nerve stimulation is performed.',
 ex:[
  {"t":"bar","title":"Compound muscle action potential amplitude with repeated nerve stimulation at 3 per second","cats":["1st","2nd","3rd","4th","5th"],"series":[{"name":"Patient","vals":[100,82,70,64,62]}],"y":{"label":"Amplitude (% of first response)","min":0,"max":120,"step":20},"x":{"label":"Stimulus"}}
 ],
 ask:'What is the target of the antibodies causing her disease?',
 c:[
  ['Acetylcholinesterase', 'Blocking the enzyme would increase, not decrease, acetylcholine signaling.'],
  ['Myelin of peripheral nerves', 'Guillain-Barré syndrome: ascending weakness and lost reflexes.'],
  ['Postsynaptic nicotinic acetylcholine receptors', 'Myasthenia gravis. Fewer working receptors mean that, as acetylcholine release falls with repeated stimuli, more endplates fail to reach threshold, so the response decreases.'],
  ['Synaptobrevin', 'The target of botulinum toxin, not antibodies.'],
  ['Presynaptic voltage-gated calcium channels', 'Lambert-Eaton syndrome: strength improves with repeated use and the response increases with fast stimulation.']
 ],
 a:2,
 x:'Fatigable weakness of eye, bulbar and limb muscles with a decrementing response to repeated stimulation is myasthenia gravis. Many patients have a thymoma or thymic hyperplasia. Treat with pyridostigmine, immunosuppression and sometimes thymectomy.',
 k:'Myasthenia gravis: antibodies to postsynaptic nicotinic ACh receptors, fatigable ptosis and diplopia, and a decremental response on repetitive stimulation.'
},
{
 id:'ms9', s:'Musculoskeletal', d:'Pathology',
 q:'A 15-year-old boy is brought to the clinic because of 2 months of deep, aching pain above his left knee that now wakes him at night and does not improve with ibuprofen. He noticed swelling in the same area 2 weeks ago. He plays soccer but recalls no injury. He had surgery for a malignant eye tumor in infancy, and his father had the same eye tumor. Temperature is 37.0°C. There is a firm, tender, fixed mass over the lower thigh just above the knee, with warm skin and dilated veins over it. Knee motion is slightly limited. Alkaline phosphatase is 420 U/L and LDH is raised. An x-ray of the distal femur shows a destructive lesion in the metaphysis with a sunburst pattern of new bone and lifting of the periosteum.',
 ask:'Which condition increases the risk of this tumor?',
 c:[
  ['EWS-FLI1 translocation', 'The t(11;22) of Ewing sarcoma, which arises in the diaphysis with onion-skin layering.'],
  ['Multiple hereditary exostoses', 'Raises the risk of chondrosarcoma.'],
  ['Neurofibromatosis type 2', 'Associated with schwannomas and meningiomas.'],
  ['Hereditary retinoblastoma', 'Germline RB1 mutation raises the risk of osteosarcoma. Paget disease of bone and prior radiation are other risk factors.'],
  ['Long-term steroid use', 'Causes avascular necrosis and osteoporosis.']
 ],
 a:3,
 x:'Osteosarcoma is the most common primary bone cancer in teenagers. It occurs in the metaphysis of long bones near the knee, and lifts the periosteum (Codman triangle) with a sunburst pattern of new bone. Tumor cells make osteoid.',
 k:'Osteosarcoma: teenagers, metaphysis near the knee, Codman triangle and sunburst pattern. Risks include hereditary retinoblastoma, Li-Fraumeni, Paget disease and radiation.'
},
{
 id:'ms10', s:'Musculoskeletal', d:'Pathology',
 q:'A 70-year-old man comes to the clinic because of 1 year of aching pain in his pelvis and right thigh, worse at night. He says his hats no longer fit and his wife has noticed he is turning up the television. He has had no weight loss, fever or night sweats. He takes no medications. Vital signs are normal. His forehead is prominent. His right thigh bone feels bowed and the overlying skin is warm. Hearing is reduced on both sides, with a conductive and sensorineural pattern. An x-ray of the pelvis shows thickened, coarse trabeculae and cortical thickening of the right femur and pelvis; a skull x-ray shows patchy, cotton-wool areas of increased density.',
 labs:[['Calcium','9.6 mg/dL'], ['Phosphorus','3.7 mg/dL'], ['Alkaline phosphatase','610 U/L'], ['PTH','42 pg/mL']],
 ask:'Bone biopsy would most likely show which feature?',
 c:[
  ['Thin trabeculae with otherwise normal mineralization', 'Osteoporosis, with normal labs.'],
  ['Sheets of plasma cells', 'Multiple myeloma, with hypercalcemia and normal alkaline phosphatase.'],
  ['Brown tumors with osteoclasts and hemorrhage', 'Hyperparathyroidism, with high calcium and PTH.'],
  ['Wide unmineralized osteoid seams', 'Osteomalacia, with low calcium or phosphate.'],
  ['Mosaic pattern of lamellar bone with irregular cement lines', 'Paget disease of bone: cycles of overactive osteoclasts then disorganized osteoblast activity create thick but weak bone.']
 ],
 a:4,
 x:'Isolated high alkaline phosphatase with normal calcium, phosphate and PTH in an older adult with an enlarging skull and hearing loss (from nerve compression) points to Paget disease. Complications include high-output heart failure from bone arteriovenous shunts and osteosarcoma. Bisphosphonates are the treatment.',
 k:'Paget disease of bone: isolated high alkaline phosphatase, enlarging skull, hearing loss, and a mosaic bone pattern. Treat with bisphosphonates.'
},
{
 id:'ms11', s:'Musculoskeletal', d:'Anatomy',
 q:'A 38-year-old man is brought to the emergency department after falling 2 meters off a ladder onto his outstretched right arm. He has severe pain in the middle of his upper arm. Temperature is 36.8°C, pulse is 104/min and blood pressure is 138/84 mm Hg. The right upper arm is swollen and deformed midway between the shoulder and elbow. Radial pulse is normal. He cannot extend his wrist or fingers at the metacarpophalangeal joints, and the wrist hangs down when the forearm is held out palm down. Elbow extension is strong. Finger abduction and thumb opposition are normal. He has numbness over the back of his hand between the thumb and index finger. An x-ray shows a displaced fracture of the middle of the humeral shaft.',
 ask:'Which nerve is injured?',
 c:[
  ['Radial nerve', 'Runs in the radial groove along the mid-shaft of the humerus and supplies the wrist and finger extensors.'],
  ['Axillary nerve', 'Injured in surgical neck fractures or shoulder dislocation; weak deltoid.'],
  ['Ulnar nerve', 'Claw hand, injured at the medial epicondyle.'],
  ['Median nerve', 'Weak thumb opposition and lateral finger flexion, injured in supracondylar fractures.'],
  ['Musculocutaneous nerve', 'Weak elbow flexion and numbness of the lateral forearm.']
 ],
 a:0,
 x:'Wrist drop with numbness over the first dorsal web space after a mid-shaft humeral fracture is radial nerve injury. Triceps is often spared because its branches leave above the groove.',
 k:'Mid-shaft humeral fracture injures the radial nerve: wrist drop and numbness of the dorsal first web space.'
},
{
 id:'ms12', s:'Musculoskeletal', d:'Immunology',
 q:'A 52-year-old woman comes to the clinic because of 3 months of increasing weakness. She now has trouble climbing stairs, getting out of low chairs and lifting her arms to brush her hair. She has no double vision or trouble swallowing. She has noticed a purple rash on her upper eyelids and a red rash over her upper chest that worsens in the sun. She has lost 5 kg and has felt bloated. She takes no medications, including statins. Vital signs are normal. There is a violet rash on both upper eyelids with mild swelling, a red rash on the upper chest in a V shape, and scaly red-purple bumps over the knuckles. Hip and shoulder strength is 3/5; hand grip and reflexes are normal. Pelvic examination shows a firm, fixed right adnexal mass.',
 labs:[['Creatine kinase','4,200 U/L'], ['Aldolase','High'], ['ANA','Positive'], ['Anti-Mi-2','Positive'], ['Muscle biopsy','Inflammation around fascicles with atrophy at the edges of fascicles']],
 ask:'Which cancer is she most likely to have?',
 c:[
  ['Small cell lung cancer only', 'Linked to Lambert-Eaton syndrome; dermatomyositis has a broader list.'],
  ['Ovarian cancer', 'Dermatomyositis is a paraneoplastic syndrome in some adults, most often with ovarian, lung, stomach and colon cancers, so age-appropriate cancer screening is done.'],
  ['Renal cell carcinoma', 'Linked to polycythemia and hypercalcemia.'],
  ['Thymoma', 'Associated with myasthenia gravis.'],
  ['Pheochromocytoma', 'Linked to MEN 2.']
 ],
 a:1,
 x:'Heliotrope rash and Gottron papules with symmetric proximal weakness and a high CK are dermatomyositis. Biopsy shows perimysial inflammation and perifascicular atrophy (CD4 T cells and complement against capillaries). Antibodies include anti-Jo-1 (with interstitial lung disease) and anti-Mi-2.',
 k:'Dermatomyositis: heliotrope rash, Gottron papules, proximal weakness, perifascicular atrophy. Screen for cancer, especially ovarian.'
},
{
 id:'ms13', s:'Musculoskeletal', d:'Pathology',
 q:'A 22-year-old man is brought to the emergency department by friends who found him on the floor of his bedroom after a night of heavy drinking and cocaine use. He had been lying on his left side for an estimated 14 hours. He now has severe aching in his left thigh and arm. He takes no medications. Temperature is 37.4°C, pulse is 112/min and blood pressure is 108/66 mm Hg. Mucous membranes are dry. The left thigh and arm are swollen, firm and tender; distal pulses are present. His urine is dark brown. Urinalysis is strongly positive for blood, but microscopy shows no red cells; there are pigmented granular casts.',
 labs:[['Creatine kinase','48,000 U/L'], ['Potassium','6.2 mEq/L'], ['Calcium','7.4 mg/dL'], ['Phosphorus','6.8 mg/dL'], ['Creatinine','2.4 mg/dL'], ['Urine dipstick','Large blood']],
 ask:'What most directly causes the kidney injury?',
 c:[
  ['Calcium oxalate crystals from ethylene glycol', 'Would cause an anion gap acidosis and envelope-shaped crystals.'],
  ['Hemoglobin from intravascular hemolysis', 'Serum would be pink and CK normal.'],
  ['Myoglobin precipitating in tubules and damaging tubular cells', 'Rhabdomyolysis. Myoglobin forms casts and its heme iron causes oxidative injury, worsened by low blood volume and acidic urine.'],
  ['Uric acid crystals from tumor lysis', 'Seen after chemotherapy.'],
  ['Immune complexes in the glomeruli', 'Glomerulonephritis would show red cells and casts in the urine.']
 ],
 a:2,
 x:'A positive dipstick for blood with no red cells means myoglobin or hemoglobin; the huge CK points to muscle breakdown. Injured muscle releases potassium and phosphate and binds calcium (early hypocalcemia). Treat with large volumes of IV fluid.',
 k:'Rhabdomyolysis: very high CK, dipstick blood without red cells, high potassium and phosphate, low calcium, and acute tubular injury from myoglobin. Give aggressive IV fluids.'
},
{
 id:'ms14', s:'Musculoskeletal', d:'Anatomy',
 q:'A 58-year-old house painter comes to the clinic because of 3 months of aching pain on the outside of his right shoulder. The pain is worse when he reaches overhead to paint ceilings and when he lies on that side at night. He has had no injury. He takes ibuprofen. Vital signs are normal. There is tenderness over the front of the shoulder below the acromion. Pain occurs when he raises his arm out to the side between 60 and 120 degrees, but not below or above that range. He has trouble starting abduction from his side against resistance. External and internal rotation strength are normal. Holding his arm in abduction with the thumb pointing down and pressing it downward reproduces his pain. Sensation and reflexes are normal.',
 ask:'Which muscle is most likely injured?',
 c:[
  ['Teres minor', 'Externally rotates and adducts.'],
  ['Infraspinatus', 'Externally rotates the arm.'],
  ['Subscapularis', 'Internally rotates.'],
  ['Supraspinatus', 'Starts the first 15 degrees of abduction and is the rotator cuff muscle most often injured, impinged under the acromion.'],
  ['Deltoid', 'Abducts from 15 to 90 degrees; supplied by the axillary nerve.']
 ],
 a:3,
 x:'A painful arc and weak initiation of abduction suggest supraspinatus tendinopathy or tear from impingement, common in people who work overhead. The supraspinatus is supplied by the suprascapular nerve.',
 k:'Supraspinatus starts abduction (first 15 degrees) and is the rotator cuff muscle most often injured.'
},
{
 id:'sk1', s:'Skin', d:'Immunology',
 q:'A 52-year-old woman comes to the clinic because of painful sores in her mouth for 6 weeks that make eating difficult, and, more recently, blisters on her chest and back. The blisters are fragile, break easily and leave raw, painful areas that crust over. She has lost 3 kg. She takes no new medications. Temperature is 37.2°C and other vital signs are normal. There are shallow, painful erosions on the gums, palate and inner cheeks. On the trunk there are flaccid blisters and several large, raw eroded patches. Gently rubbing normal-looking skin next to a blister makes the top layer slide off. A biopsy from the edge of a blister shows separation of keratinocytes just above the basal layer, with a single row of basal cells remaining attached to the basement membrane.',
 ask:'Direct immunofluorescence of a skin biopsy would most likely show which pattern?',
 c:[
  ['IgM in vessel walls', 'Seen in some vasculitis.'],
  ['IgG and C3 in a line along the basement membrane', 'Bullous pemphigoid: tense blisters, usually in older adults, sparing the mouth.'],
  ['No immunoglobulin deposits', 'Seen with non-immune blistering such as erythema multiforme.'],
  ['Granular IgA at the tips of dermal papillae', 'Dermatitis herpetiformis, linked to celiac disease.'],
  ['IgG in a net-like pattern around epidermal cells', 'Pemphigus vulgaris: antibodies against desmoglein 3 (and 1) separate keratinocytes from each other (acantholysis), making flaccid intraepidermal blisters.']
 ],
 a:4,
 x:'Mouth involvement, flaccid blisters and a positive Nikolsky sign are pemphigus vulgaris, a type II hypersensitivity. Biopsy shows a split just above the basal layer, with basal cells still attached like a row of tombstones.',
 k:'Pemphigus vulgaris: anti-desmoglein IgG, flaccid intraepidermal blisters with mouth involvement, Nikolsky sign, net-like immunofluorescence.'
},
{
 id:'sk2', s:'Skin', d:'Immunology',
 q:'An 81-year-old man in a nursing home is evaluated because of 1 month of intense itching followed by blisters on his thighs, groin and lower abdomen. Before the blisters appeared he had itchy, hive-like red patches. He has Parkinson disease, dementia and hypertension and takes carbidopa-levodopa and amlodipine. Vital signs are normal. There are many tense, dome-shaped blisters 1–3 cm across filled with clear fluid, some on red, swollen skin and some on normal-appearing skin, on the inner thighs, groin and lower abdomen. A few have broken and are crusted but heal without scars. His mouth is not affected. Rubbing nearby skin does not separate it. Biopsy shows a blister beneath the epidermis with many eosinophils, and immunofluorescence shows linear IgG and C3 along the basement membrane.',
 ask:'What does the autoantibody in his disease target?',
 c:[
  ['Hemidesmosome protein BP180 (type XVII collagen)', 'Bullous pemphigoid: antibodies at the dermal-epidermal junction activate complement and eosinophils, separating the whole epidermis to form a tense subepidermal blister.'],
  ['Double-stranded DNA', 'Systemic lupus erythematosus.'],
  ['Type VII collagen', 'Epidermolysis bullosa acquisita.'],
  ['Tissue transglutaminase', 'Celiac disease and dermatitis herpetiformis.'],
  ['Desmoglein 3', 'Pemphigus vulgaris, with fragile blisters and mouth sores.']
 ],
 a:0,
 x:'Bullous pemphigoid is the most common autoimmune blistering disease in older adults. Immunofluorescence shows linear IgG and C3 along the basement membrane. Blisters are tense because the whole epidermis forms the roof.',
 k:'Bullous pemphigoid: antibodies to hemidesmosomes (BP180, BP230), tense subepidermal blisters in older adults, little mouth involvement, linear basement membrane staining.'
},
{
 id:'sk3', s:'Skin', d:'Pathology',
 q:'A 33-year-old man comes to the clinic because of a rash on his elbows, knees and scalp that has come and gone for 3 years and worsened after a stressful job change. It itches mildly. Over the past few months his fingers have become swollen and painful, especially the end joints. He drinks 4 beers a day and smokes. His father had a similar rash. He takes no medications. Vital signs are normal. There are sharply outlined, thick, red plaques with silvery-white scale on the elbows, knees, lower back and behind the ears and scalp margin. Scraping a plaque produces tiny bleeding points. Several fingernails have small pits and one has yellow-brown discoloration lifting from the nail bed. The right third finger is diffusely swollen. A skin biopsy is performed.',
 ask:'Which histologic finding is most expected?',
 c:[
  ['Atypical melanocytes in the dermis', 'Melanoma.'],
  ['Thickened epidermis with parakeratosis and neutrophil collections in the stratum corneum', 'Psoriasis: rapid keratinocyte turnover keeps nuclei in the scale (parakeratosis), the granular layer thins, and neutrophils collect as Munro microabscesses.'],
  ['Spongiosis with eosinophils', 'Eczema or contact dermatitis.'],
  ['Acantholysis above the basal layer', 'Pemphigus vulgaris.'],
  ['Interface dermatitis with dead keratinocytes', 'Lichen planus or erythema multiforme.']
 ],
 a:1,
 x:'Silvery-scaled plaques on extensor surfaces with nail pitting and bleeding points when scale is removed (Auspitz sign) are psoriasis. It is driven by Th17 and Th1 cytokines (IL-17, IL-23, TNF-α), which are targets for biologic drugs. Some patients develop psoriatic arthritis.',
 k:'Psoriasis: silvery plaques on extensor surfaces, nail pitting, epidermal thickening with parakeratosis and Munro microabscesses; IL-17 and IL-23 drive it.'
},
{
 id:'sk4', s:'Skin', d:'Pathology',
 q:'A 47-year-old man comes to the clinic because his wife noticed a new mole on his upper back that has grown over 6 months. It sometimes itches and bled once. He has fair skin, red hair and freckles, had several blistering sunburns as a teenager, and works outdoors as a landscaper. His sister had a melanoma removed. He takes no medications. Vital signs are normal. On the upper back there is a 9-mm asymmetric lesion with irregular, notched borders and several shades of brown, black and blue-gray, with a small raised area. There are no palpable lymph nodes in the armpits or neck. The lesion is removed with a narrow margin and sent to pathology.',
 ex:[
  {"t":"table","title":"Pathology report","head":["Feature","Finding"],"rows":[["Diagnosis","Atypical melanocytes invading the dermis"],["Thickness from granular layer (Breslow depth)","2.6 mm"],["Ulceration","Present"],["Margins","Clear"]]}
 ],
 ask:'Which feature in the report best predicts his prognosis?',
 c:[
  ['Age at diagnosis', 'Less important than the depth of the tumor.'],
  ['Color variation', 'A warning sign for diagnosis, not prognosis.'],
  ['Breslow depth', 'The depth of invasion is the most important predictor of spread to lymph nodes and survival.'],
  ['Clear margins', 'Shows the excision removed the visible tumor, not its metastatic risk.'],
  ['Diameter on the skin surface', 'Size helps raise suspicion but does not set the prognosis.']
 ],
 a:2,
 x:'The ABCDE warning signs (asymmetry, border irregularity, color variation, diameter over 6 mm, evolution) suggest melanoma. Once the diagnosis is made, the depth of invasion (and ulceration) determines the stage. Melanomas with a BRAF V600E mutation can be treated with BRAF inhibitors.',
 k:'Melanoma prognosis depends mainly on Breslow depth (thickness of invasion), with ulceration also worsening outlook.'
},
{
 id:'sk5', s:'Skin', d:'Pathology',
 q:'A 70-year-old retired farmer comes to the clinic because of a slowly growing bump on the side of his nose that he first noticed a year ago. It recently started bleeding in the center and doesn\'t heal. He did not use sunscreen for most of his life. He had a kidney transplant 10 years ago and takes tacrolimus and prednisone. Vital signs are normal. On the left side of his nose there is a 9-mm pearly, translucent papule with rolled edges, small branching blood vessels over its surface, and a central crusted ulcer. There are no palpable lymph nodes. He has many rough, scaly patches on his forehead and the backs of his hands. A biopsy of the nose lesion shows nests of dark-staining basaloid cells with a palisading row of nuclei at the edges.',
 ask:'How is this tumor most likely to behave?',
 c:[
  ['It often spreads early to lymph nodes', 'Typical of melanoma.'],
  ['It produces keratin pearls', 'A feature of squamous cell carcinoma.'],
  ['It arises from actinic keratosis and often metastasizes', 'Squamous cell carcinoma can arise from actinic keratosis; its metastatic rate is low but higher than basal cell.'],
  ['It invades locally but rarely spreads to distant sites', 'Basal cell carcinoma: the most common skin cancer. It can destroy nearby tissue but almost never metastasizes.'],
  ['It usually regresses on its own', 'Keratoacanthoma can regress.']
 ],
 a:3,
 x:'A pearly papule with rolled borders and telangiectasias on sun-exposed skin of the upper face is basal cell carcinoma. Histology shows nests of basaloid cells with peripheral palisading. Hedgehog pathway mutations (PTCH1) are common.',
 k:'Basal cell carcinoma: pearly papule with rolled edges and telangiectasias, palisading nests; invades locally, rarely metastasizes.'
},
{
 id:'sk6', s:'Skin', d:'Immunology',
 q:'A 29-year-old woman comes to the clinic because of an itchy rash on her left wrist for 2 days. It began as redness and has developed small, weeping blisters. Three days before the rash started, she began wearing a new costume-jewelry bracelet. Last year she had a similar itchy rash under the metal button of her jeans. She has seasonal allergies but no asthma and takes no medications. Vital signs are normal. There is a sharply outlined band of red, swollen skin with tiny vesicles and crusting around the left wrist exactly where the bracelet sits. The rest of her skin is normal. A biopsy is not needed, but patch testing later shows a reaction to nickel at 72 hours.',
 ask:'Which mechanism causes this reaction?',
 c:[
  ['Immune complexes in vessel walls', 'Type III hypersensitivity.'],
  ['IgG against skin cell surface proteins', 'Type II hypersensitivity.'],
  ['IgE on mast cells releasing histamine within minutes', 'Type I hypersensitivity, like hives.'],
  ['Direct toxic damage from the metal', 'An irritant reaction would not need prior sensitization or take days.'],
  ['Sensitized T cells releasing cytokines 48–72 hours after contact', 'Type IV (delayed) hypersensitivity: nickel acts as a hapten; Langerhans cells present it to T cells, which return on re-exposure.']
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
  ['Sulfonamide antibiotic', 'Drugs more often cause Stevens-Johnson syndrome, with mucosal involvement and skin peeling.'],
  ['Streptococcus pyogenes', 'Causes scarlet fever or erysipelas.'],
  ['Parvovirus B19', 'Causes a slapped-cheek rash.'],
  ['Borrelia burgdorferi', 'Causes erythema migrans, a single expanding ring.']
 ],
 a:0,
 x:'Erythema multiforme minor: targetoid lesions on the extremities, including palms and soles, after HSV infection (or Mycoplasma). Stevens-Johnson syndrome and toxic epidermal necrolysis are separate, drug-induced conditions with mucosal involvement and epidermal detachment.',
 k:'Erythema multiforme: target lesions on the extremities, most often triggered by herpes simplex virus.'
},
{
 id:'sk8', s:'Skin', d:'Pathology',
 q:'A 16-year-old girl comes to the clinic with her mother because of dark, velvety patches on the back of her neck and in her armpits that have spread over a year. Her mother thinks it is dirt that won\'t wash off. Her periods have been irregular since they began at age 12, coming every 2–3 months, and she has acne. Her father has type 2 diabetes. She drinks several sodas a day. BMI is 34. Blood pressure is 132/84 mm Hg. There is thick, dark, velvety skin with small skin tags on the back and sides of the neck and in both armpits. There is mild coarse hair on the upper lip and chin. The thyroid is normal.',
 ask:'Which finding is most likely on further testing?',
 c:[
  ['Low cortisol', 'Addison disease darkens skin creases and scars, without velvety thickening.'],
  ['High fasting insulin', 'Acanthosis nigricans in a young person usually reflects insulin resistance; high insulin activates IGF-1 receptors on keratinocytes and fibroblasts.'],
  ['Low TSH', 'Hyperthyroidism does not cause this.'],
  ['High serum iron', 'Hemochromatosis gives a bronze color.'],
  ['Positive ANA', 'Seen in lupus and other autoimmune diseases.']
 ],
 a:1,
 x:'Acanthosis nigricans is linked to obesity, type 2 diabetes and polycystic ovary syndrome. In an older adult with sudden widespread lesions, a hidden gastric adenocarcinoma should be considered.',
 k:'Acanthosis nigricans: velvety dark skin in folds, usually from insulin resistance; sudden onset in an older adult may signal visceral cancer.'
},
{
 id:'sk9', s:'Skin', d:'Immunology',
 q:'A 26-year-old man comes to the clinic because of an extremely itchy rash on his elbows, knees, upper back and buttocks for 6 months. The itching is so intense he scratches until he bleeds. He also has bloating, gas and loose stools for about a year and has lost 3 kg. He has type 1 diabetes. He takes insulin. Vital signs are normal. There are groups of small blisters and many scratched, crusted papules on the outer elbows, knees and buttocks. He is mildly pale. A skin biopsy shows small collections of neutrophils at the tips of the dermal papillae, and immunofluorescence shows granular IgA in the same location. Hemoglobin is 11.4 g/dL with a low ferritin, and tissue transglutaminase IgA is positive.',
 ask:'Which treatment will control both his rash and gut symptoms over time?',
 c:[
  ['Topical antifungal cream', 'Not fungal.'],
  ['A lactose-free diet', 'Would ease secondary lactose intolerance but not the cause.'],
  ['A gluten-free diet', 'Dermatitis herpetiformis is the skin form of celiac disease: IgA against transglutaminase deposits in the papillae. Removing gluten treats both.'],
  ['Oral prednisone', 'Not the main treatment.'],
  ['Valacyclovir', 'The name sounds herpes-like, but no virus is involved.']
 ],
 a:2,
 x:'Dapsone relieves the itch quickly, but a strict gluten-free diet is the long-term treatment. Celiac disease is associated with HLA-DQ2 and DQ8 and an increased risk of enteropathy-associated T-cell lymphoma.',
 k:'Dermatitis herpetiformis: itchy grouped vesicles on extensor surfaces, granular IgA in dermal papillae, linked to celiac disease. Treat with a gluten-free diet (and dapsone).'
},
{
 id:'sk10', s:'Skin', d:'Pathology',
 q:'A 66-year-old man comes to the clinic for a skin check. He worked outdoors as a roofer for 40 years and rarely used sunscreen. He has fair skin. He takes lisinopril for hypertension. Vital signs are normal. On his forehead, bald scalp, ears and the backs of his hands there are many rough, scaly, pink-brown patches 3–10 mm across that feel like sandpaper and are easier to feel than see. None are tender, bleeding or thick. His skin shows diffuse wrinkling and blotchy pigmentation. A biopsy of one patch shows atypical keratinocytes in the lower part of the epidermis with overlying parakeratosis, without invasion of the dermis.',
 ask:'Which cancer can these lesions progress to?',
 c:[
  ['Kaposi sarcoma', 'Caused by HHV-8, mostly in immunosuppressed people.'],
  ['Basal cell carcinoma', 'Arises on its own, not from these lesions.'],
  ['Melanoma', 'Arises from melanocytes.'],
  ['Squamous cell carcinoma', 'Actinic keratoses are precancerous lesions with atypical keratinocytes; a small share progress to squamous cell carcinoma.'],
  ['Merkel cell carcinoma', 'A rare neuroendocrine skin cancer linked to polyomavirus.']
 ],
 a:3,
 x:'Actinic keratosis comes from UV damage (UVB causes pyrimidine dimers and TP53 mutations). Treat with cryotherapy or topical 5-fluorouracil. Squamous cell carcinoma is also linked to immunosuppression, arsenic and chronic wounds (Marjolin ulcer).',
 k:'Actinic keratosis: rough, scaly sun-damaged patches that can progress to squamous cell carcinoma.'
},
{
 id:'rp2', s:'Reproductive', d:'Physiology',
 q:'A 21-year-old woman comes to the clinic because her periods have been irregular since they started at age 13, coming every 2–3 months, and she has not had one in 4 months. She is not sexually active. She has acne on her face and back that has not improved with topical treatments, and she shaves dark hair on her chin every few days. She has gained 10 kg over 2 years. Her mother has type 2 diabetes. She takes no medications. BMI is 33 and blood pressure is 134/86 mm Hg. There is coarse dark hair on the upper lip, chin, chest and lower abdomen, and dark velvety skin in the armpits. There is no clitoral enlargement or deepening of the voice. A urine pregnancy test is negative. Pelvic ultrasound shows enlarged ovaries with more than 20 small follicles arranged around the edge of each ovary.',
 ex:[
  {"t":"table","title":"Hormone results","head":["Test","Result","Reference"],"rows":[["LH","22 mIU/mL","2–15"],["FSH","6 mIU/mL","3–10"],["Total testosterone","78 ng/dL","15–70"],["Prolactin","12 ng/mL","under 25"],["17-hydroxyprogesterone","Normal",""],["TSH","2.1 µU/mL","0.4–4.0"]]}
 ],
 ask:'Which long-term risk is most increased if she does not ovulate for years?',
 c:[
  ['Osteoporosis', 'Estrogen levels are normal or high in this condition, which protects bone.'],
  ['Ovarian germ cell tumor', 'Not linked to polycystic ovary syndrome.'],
  ['Breast fibroadenoma', 'Not linked to this condition.'],
  ['Cervical squamous cell carcinoma', 'Caused by HPV.'],
  ['Endometrial carcinoma', 'Without ovulation there is no progesterone, so estrogen stimulates the endometrium unopposed, causing hyperplasia and raising cancer risk.']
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
  ['Placental syncytiotrophoblast', 'Makes hCG and later progesterone only in pregnancy.'],
  ['Anterior pituitary gonadotrophs', 'Make LH (hormone R, which surges just before ovulation) and FSH.'],
  ['Granulosa cells of the dominant follicle', 'Make estradiol in the follicular phase (hormone P).'],
  ['Adrenal cortex', 'Makes small amounts of sex steroids, without a cyclic peak.']
 ],
 a:0,
 x:'Hormone P is estradiol (rises with follicle growth, peaks just before ovulation, small second rise in the luteal phase). Hormone R is LH (surge on day 13–14 triggers ovulation). Hormone Q is progesterone from the corpus luteum, which keeps the endometrium secretory. Without hCG from a pregnancy, the corpus luteum regresses and progesterone falls, bringing menstruation.',
 k:'Progesterone from the corpus luteum peaks about 7 days after ovulation (day 21 of a 28-day cycle). Measuring it then confirms ovulation.'
},
{
 id:'rp4', s:'Reproductive', d:'Genetics',
 q:'A 16-year-old girl is brought to the clinic because she has not started menstruating. She has always been the shortest in her class and does not have breast development. She had swelling of the hands and feet as a newborn. She does well in school but has trouble with math and spatial tasks. She takes no medications. She is 142 cm tall (below the 3rd percentile). Blood pressure is 122/76 mm Hg. She has a broad chest with widely spaced nipples, folds of skin on the sides of her neck, a low hairline at the back, and short fourth metacarpals. There is no breast tissue; pubic hair is sparse. FSH and LH are very high and estradiol is low. Pelvic ultrasound shows a small uterus and streak-like ovaries.',
 ask:'Which cardiovascular finding is she most likely to have?',
 c:[
  ['Tetralogy of Fallot', 'Associated with 22q11 deletion.'],
  ['Bicuspid aortic valve or coarctation of the aorta', 'Turner syndrome (45,X) is linked to these left-sided defects; coarctation may show as stronger arm pulses than leg pulses.'],
  ['Supravalvular aortic stenosis', 'Williams syndrome.'],
  ['Mitral valve prolapse with aortic root dilation', 'Typical of Marfan syndrome.'],
  ['Endocardial cushion defect', 'Down syndrome.']
 ],
 a:1,
 x:'Turner syndrome: short stature, lack of puberty from streak ovaries (high FSH and LH, low estrogen), webbed neck, lymphedema at birth and horseshoe kidney. Most commonly from nondisjunction in the father. Growth hormone and estrogen replacement are used.',
 k:'Turner syndrome (45,X): short stature, primary amenorrhea with high FSH, and bicuspid aortic valve or coarctation of the aorta.'
},
{
 id:'rp5', s:'Reproductive', d:'Genetics',
 q:'A 32-year-old man comes to the clinic with his wife because they have been unable to conceive after 2 years of regular intercourse without contraception. She has had a normal evaluation. He has a low sex drive and occasional trouble keeping an erection. He needed extra help in school with reading. He takes no medications and does not use anabolic steroids. He is 191 cm tall with long legs relative to his trunk (arm span exceeds height). He has sparse facial and body hair, mild breast enlargement on both sides, and a female pattern of fat distribution. Both testes are small (about 3 mL) and firm. The penis is normal. Semen analysis on two occasions shows no sperm.',
 ex:[
  {"t":"table","title":"Hormone results","head":["Test","Result","Reference"],"rows":[["Testosterone","180 ng/dL","300–1,000"],["LH","28 mIU/mL","2–9"],["FSH","45 mIU/mL","2–10"],["Inhibin B","Undetectable",""]]}
 ],
 ask:'Which karyotype is most likely?',
 c:[
  ['46,XY with a Y microdeletion', 'Causes low sperm count but normal hormones and body shape.'],
  ['45,X', 'Turner syndrome, in phenotypic females.'],
  ['47,XXY', 'Klinefelter syndrome: seminiferous tubules scar, so inhibin falls and FSH rises; Leydig cells fail, so testosterone falls and LH rises.'],
  ['47,XYY', 'Tall but with normal fertility and hormones.'],
  ['46,XX with SRY translocation', 'A male with a similar picture but usually short.']
 ],
 a:2,
 x:'Primary hypogonadism (high LH and FSH, low testosterone) with tall stature, gynecomastia and small firm testes is Klinefelter syndrome. Extra X chromosomes form Barr bodies. Risks include breast cancer, osteoporosis and some learning difficulties.',
 k:'Klinefelter syndrome (47,XXY): small firm testes, infertility, gynecomastia, tall stature; low testosterone with high LH and FSH.'
},
{
 id:'rp6', s:'Reproductive', d:'Pathology',
 q:'A 27-year-old man comes to the clinic because he noticed a firm, painless lump in his left testis while showering 3 weeks ago. He has had a dull ache in his lower abdomen recently. He had surgery as a toddler to bring his left testis down into the scrotum. He takes no medications. Vital signs are normal. There is a 2-cm hard, nontender mass in the lower pole of the left testis that cannot be separated from it. It does not light up when a flashlight is held against the scrotum. The right testis is normal. There are no enlarged lymph nodes in the groin. Scrotal ultrasound shows a solid, irregular mass within the testis. CT of the abdomen shows enlarged lymph nodes beside the aorta.',
 ex:[
  {"t":"table","title":"Serum tumor markers","head":["Marker","Result","Reference"],"rows":[["α-fetoprotein (AFP)","1,850 ng/mL","under 10"],["β-hCG","Under 2 mIU/mL","under 2"],["Lactate dehydrogenase","Mildly raised",""]]}
 ],
 ask:'Which tumor type is most likely?',
 c:[
  ['Leydig cell tumor', 'A sex cord-stromal tumor that makes androgens or estrogens; Reinke crystals.'],
  ['Choriocarcinoma', 'Makes very high hCG, sometimes causing hyperthyroidism or gynecomastia.'],
  ['Classic seminoma', 'AFP is never raised in pure seminoma.'],
  ['Yolk sac tumor', 'Makes AFP. Histology shows Schiller-Duval bodies, which look like primitive glomeruli. Often part of a mixed germ cell tumor in adults.'],
  ['Testicular lymphoma', 'Most common in men over 60.']
 ],
 a:3,
 x:'A painless testicular mass that does not transilluminate is cancer until proven otherwise, and is removed through the groin. A raised AFP means a nonseminomatous component, such as yolk sac tumor or embryonal carcinoma. Do not biopsy through the scrotum.',
 k:'Testicular germ cell tumors: AFP points to yolk sac tumor (Schiller-Duval bodies); very high hCG points to choriocarcinoma; pure seminoma does not raise AFP.'
},
{
 id:'rp7', s:'Reproductive', d:'Genetics',
 q:'A 24-year-old woman comes to the emergency department at 11 weeks\' gestation by her last period because of vaginal bleeding for 2 days. She has had severe nausea and vomiting for 3 weeks and cannot keep food down; she has lost 4 kg. She also has palpitations and heat intolerance. This is her first pregnancy. Temperature is 37.3°C, pulse is 114/min and blood pressure is 152/96 mm Hg. Her uterus is soft and enlarged to the size expected at 16 weeks. No fetal heart tones are heard. Speculum examination shows dark blood from the cervical opening and a few grape-like cysts. Urine shows 2+ protein. Serum β-hCG is 250,000 mIU/mL; TSH is low and free T4 is mildly high. Ultrasound shows a "snowstorm" pattern filling the uterus with no fetus or amniotic sac, and large cysts on both ovaries. The uterine contents are removed by suction.',
 ask:'Which genetic finding is most likely in the tissue?',
 c:[
  ['69,XXY with chromosomes from both parents', 'A partial mole: two sperm fertilize one normal egg; some fetal parts are present.'],
  ['46,XX with chromosomes from both parents', 'A normal female conceptus.'],
  ['45,X', 'A common cause of miscarriage, not a molar pregnancy.'],
  ['47,XX,+21', 'Down syndrome; not a mole.'],
  ['46,XX with all chromosomes from the father', 'Complete hydatidiform mole: one sperm fertilizes an egg that lost its own nucleus, then duplicates. There is no fetal tissue and villi are swollen with diffuse trophoblast growth.']
 ],
 a:4,
 x:'Complete moles make very high hCG, which causes severe vomiting and can stimulate the TSH receptor (hyperthyroidism) and theca lutein cysts. After removal, hCG is followed to zero because complete moles carry a 15–20% risk of persistent disease and a small risk of choriocarcinoma.',
 k:'Complete hydatidiform mole: 46,XX all paternal, no fetus, very high hCG, snowstorm ultrasound. Follow hCG after evacuation.'
},
{
 id:'rp8', s:'Reproductive', d:'Pathology',
 q:'A 31-year-old woman at 34 weeks\' gestation in her first pregnancy comes to the clinic because of a headache for 1 day that did not improve with acetaminophen, along with spots in her vision and pain under her right ribs. Her face and hands have become swollen over a week. Her blood pressure was normal at her first prenatal visit. She has no history of kidney disease or hypertension. Temperature is 36.9°C, pulse is 92/min and blood pressure is 164/108 mm Hg, and 166/110 mm Hg 4 hours later. There is swelling of the face, hands and legs. Reflexes are brisk with 2 beats of clonus. The right upper abdomen is tender. Fetal heart rate is 140/min, and ultrasound shows a fetus small for its age.',
 labs:[['Urine protein-to-creatinine ratio','0.9'], ['Platelets','92,000/mm³'], ['AST','140 U/L'], ['ALT','128 U/L'], ['LDH','620 U/L'], ['Creatinine','1.1 mg/dL'], ['Smear','A few schistocytes']],
 ask:'What is the underlying cause of her condition?',
 c:[
  ['Abnormal remodeling of maternal spiral arteries by trophoblasts', 'Preeclampsia: shallow trophoblast invasion leaves narrow spiral arteries, the placenta becomes ischemic and releases antiangiogenic factors such as soluble FLT-1 that damage maternal endothelium.'],
  ['Autoimmune destruction of platelets', 'Would not cause hypertension and liver injury.'],
  ['Excess catecholamines from an adrenal tumor', 'Pheochromocytoma is rare and causes episodic symptoms.'],
  ['Cardiomyopathy of pregnancy', 'Causes heart failure, usually near or after delivery.'],
  ['Pre-existing kidney disease', 'She would have had protein in the urine or high blood pressure earlier.']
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
  ['Abdominal cavity', 'Very rare.'],
  ['Ovary', 'A rare site.'],
  ['Cervix', 'A rare site.']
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
  ['Ovarian serous cystadenoma', 'A clear, fluid-filled tumor, not cyclical pain.'],
  ['Adenomyosis', 'Endometrial tissue inside the uterine muscle, causing an enlarged, soft uterus.'],
  ['Endometriosis', 'Endometrial glands and stroma outside the uterus bleed cyclically. Ovarian "chocolate cysts" are endometriomas.'],
  ['Pelvic inflammatory disease', 'Fever and cervical motion tenderness, without chocolate cysts.'],
  ['Leiomyomas', 'Benign smooth muscle tumors causing heavy bleeding and an irregular uterus.']
 ],
 a:2,
 x:'Retrograde menstruation is the leading theory. Cyclic pain, painful intercourse and bowel symptoms, and infertility are typical. Treat with NSAIDs and hormonal suppression (continuous contraceptives, progestins, GnRH analogs) or surgery.',
 k:'Endometriosis: ectopic endometrial tissue causing cyclic pelvic pain, dyspareunia, infertility and ovarian chocolate cysts.'
},
{
 id:'rp11', s:'Reproductive', d:'Physiology',
 q:'A 16-year-old is brought to the clinic because she has not had a menstrual period. She has always been raised as a girl and identifies as female. Breast development began at age 11 and is now complete. She has had surgery as a child for what was thought to be bilateral inguinal hernias. She takes no medications. She is 175 cm tall. Vital signs are normal. Breasts are fully developed (Tanner stage 5), but pubic and armpit hair is very sparse (Tanner stage 1). External genitalia are female. The vagina is short and ends blindly; no cervix is seen. Firm, oval masses are felt in both inguinal canals. Pelvic ultrasound shows no uterus or ovaries.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["Karyotype","46,XY"],["Testosterone","Above the normal male range"],["LH","High"],["Estradiol","Normal female range"]]}
 ],
 ask:'What is the most likely cause?',
 c:[
  ['Turner syndrome', '45,X, short stature and no breast development.'],
  ['5α-reductase deficiency', 'Ambiguous genitalia at birth that virilize at puberty; no breast development.'],
  ['Müllerian agenesis', '46,XX with normal pubic hair and ovaries.'],
  ['Androgen receptor defect', 'Androgen insensitivity: the testes make testosterone and anti-Müllerian hormone, so there is no uterus, but tissues cannot respond to androgens. Testosterone is converted to estrogen, causing breast development.'],
  ['21-hydroxylase deficiency', 'Virilizes 46,XX females.']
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
  ['Finasteride', 'Inhibits 5α-reductase type 2, lowering dihydrotestosterone, the main driver of prostate growth. Also lowers PSA by about half.']
 ],
 a:4,
 x:'Benign prostatic hyperplasia arises in the transition zone around the urethra. Dihydrotestosterone drives growth of stromal and glandular cells. Combining an α1 blocker and a 5α-reductase inhibitor works better than either alone.',
 k:'BPH: transition-zone nodular growth driven by DHT. 5α-reductase inhibitors (finasteride) shrink the gland; α1 blockers (tamsulosin) relax smooth muscle.'
},
{
 id:'rp13', s:'Reproductive', d:'Pharmacology',
 q:'A 48-year-old woman comes to the clinic because she found a lump in her left breast while showering 1 month ago. She has had no nipple discharge or skin changes. Her periods are still regular. Her mother had breast cancer at 60. She takes no medications. Vital signs are normal. There is a 2.5-cm hard, irregular, nontender mass in the upper outer left breast and a 1-cm firm lymph node in the left armpit. Mammography shows a spiculated mass with microcalcifications. Core biopsy shows invasive ductal carcinoma that is estrogen receptor negative and progesterone receptor negative; HER2 is amplified on in situ hybridization. A baseline echocardiogram shows an ejection fraction of 62%. Her oncologist plans chemotherapy combined with a monoclonal antibody against the amplified receptor.',
 ask:'Which serious adverse effect of that antibody should be monitored during treatment?',
 c:[
  ['Decline in left ventricular function', 'Trastuzumab blocks HER2 signaling that heart muscle cells use to survive stress, causing a usually reversible cardiomyopathy. Echocardiograms are done during treatment.'],
  ['Pulmonary fibrosis', 'Linked to bleomycin and busulfan.'],
  ['Peripheral neuropathy', 'Linked to vincristine, taxanes and platinum drugs.'],
  ['Hyperglycemia', 'Not a typical effect of trastuzumab.'],
  ['Hemorrhagic cystitis', 'Linked to cyclophosphamide and ifosfamide.']
 ],
 a:0,
 x:'HER2 (ERBB2) is a receptor tyrosine kinase; amplification predicts response to trastuzumab, a monoclonal antibody. Unlike anthracycline cardiotoxicity, trastuzumab cardiotoxicity is not dose-dependent and often recovers when the drug is stopped.',
 k:'HER2-positive breast cancer is treated with trastuzumab, which can cause reversible cardiomyopathy; monitor heart function.'
},
{
 id:'rp14', s:'Reproductive', d:'Microbiology',
 q:'A 38-year-old woman comes to the clinic because of vaginal bleeding after intercourse for 3 months and a watery, blood-tinged discharge. She has not had cervical cancer screening in 15 years and never received the HPV vaccine. She has had 8 lifetime sexual partners. She smokes a pack a day and has HIV that is well controlled with antiretroviral therapy. Vital signs are normal. Speculum examination shows a 3-cm friable, ulcerated mass on the cervix that bleeds when touched. The rest of the pelvic examination is normal, with no spread to the pelvic side walls. Biopsy of the mass shows invasive squamous cell carcinoma, and testing of the tumor detects HPV type 16 DNA.',
 ask:'Which viral proteins most directly drove this cancer?',
 c:[
  ['HBx from hepatitis B virus', 'Linked to liver cancer.'],
  ['E6 and E7 from HPV 16 or 18', 'E6 helps degrade p53 and E7 inactivates Rb, removing two key brakes on the cell cycle.'],
  ['Large T antigen from polyomavirus', 'Linked to Merkel cell carcinoma.'],
  ['Tax from HTLV-1', 'Linked to adult T-cell leukemia.'],
  ['LMP-1 from Epstein-Barr virus', 'Linked to nasopharyngeal carcinoma and some lymphomas.']
 ],
 a:1,
 x:'High-risk HPV infects the transformation zone of the cervix. Precancerous lesions (cervical intraepithelial neoplasia) are found by Pap smears and HPV testing and can be treated before cancer forms. The HPV vaccine prevents infection. Advanced cervical cancer can block the ureters and cause kidney failure.',
 k:'High-risk HPV (16, 18) causes cervical cancer: E6 inactivates p53 and E7 inactivates Rb. Screening and vaccination prevent it.'
},
{
 id:'rp15', s:'Reproductive', d:'Physiology',
 q:'A 17-year-old boy is brought to the clinic because he has not gone through puberty. His friends shave and their voices have deepened, but he has no facial or body hair and his voice is high-pitched. He is otherwise healthy and does well in school. He says he has never been able to smell coffee or perfume. He had surgery for a cleft lip as an infant. His maternal uncle had a similar problem. He takes no medications. He is 175 cm tall with long arms and legs. There is no facial, armpit or pubic hair. Testes are 3 mL each, and the penis is small. There is no breast enlargement. Visual fields are normal.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["Testosterone","Low"],["LH","Low"],["FSH","Low"],["MRI of the brain","Olfactory bulbs not seen; pituitary normal"]]}
 ],
 ask:'Which process failed during his embryonic development?',
 c:[
  ['Development of the anterior pituitary from Rathke pouch', 'Would affect several pituitary hormones.'],
  ['SRY expression', 'Would cause a female appearance.'],
  ['Migration of GnRH neurons from the olfactory placode to the hypothalamus', 'Kallmann syndrome: GnRH neurons start in the nose area and travel with olfactory nerves; when migration fails, the patient lacks both smell and GnRH.'],
  ['Seminiferous tubule formation', 'Would cause primary hypogonadism with high LH and FSH.'],
  ['Descent of the testes', 'Cryptorchidism does not cause low LH and FSH or anosmia.']
 ],
 a:2,
 x:'Low testosterone with low LH and FSH is hypogonadotropic (secondary) hypogonadism. With anosmia, it is Kallmann syndrome, most often from KAL1 (ANOS1) mutations. Treatment is testosterone, or pulsatile GnRH or gonadotropins for fertility.',
 k:'Kallmann syndrome: failed migration of GnRH neurons with olfactory neurons, causing anosmia and hypogonadotropic hypogonadism (low LH, FSH and sex hormones).'
},
{
 id:'rp16', s:'Reproductive', d:'Physiology',
 q:'A 29-year-old woman comes to the clinic 3 months after the vaginal delivery of her second child. Her delivery was complicated by a retained placenta and severe bleeding; she lost about 2.5 L of blood and received 6 units of red cells. Since then she has been unable to breastfeed because no milk came in, and her periods have not returned. She feels very tired, cold all the time and lightheaded when standing, and has gained 3 kg. Her pubic and armpit hair is thinning. Temperature is 36.1°C, pulse is 58/min and blood pressure is 96/60 mm Hg, falling to 84/52 mm Hg when she stands. Her skin is pale and dry, and her reflexes relax slowly. She urinates a normal amount.',
 labs:[['Sodium','131 mEq/L'], ['Potassium','4.2 mEq/L'], ['Glucose','64 mg/dL'], ['Free T4','Low'], ['TSH','Low-normal'], ['8 AM cortisol','2.4 µg/dL'], ['Prolactin','Low']],
 ask:'Which structure was damaged?',
 c:[
  ['Ovaries', 'Would not explain lack of milk and fatigue.'],
  ['Posterior pituitary', 'Would cause diabetes insipidus, which is less common here.'],
  ['Hypothalamus', 'Not typically injured by blood loss.'],
  ['Anterior pituitary', 'Sheehan syndrome: the pituitary enlarges in pregnancy and, with severe blood loss, can infarct. Prolactin, gonadotropins, TSH and ACTH fall.'],
  ['Adrenal cortex', 'Would not explain failure of lactation.']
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
  ['0.25', 'Results from dividing by renal blood flow incorrectly.'],
  ['0.10', 'Would need a renal plasma flow of 1,200 mL/min.'],
  ['0.12', 'Results from using renal blood flow (1,000 mL/min) instead of plasma flow.'],
  ['0.40', 'Would need a GFR of 240 mL/min.'],
  ['0.20', 'GFR = (60 × 2)/1 = 120 mL/min. Renal plasma flow = (6 × 2)/0.02 = 600 mL/min. Filtration fraction = 120/600 = 0.20.']
 ],
 a:4,
 x:'Inulin is filtered but neither reabsorbed nor secreted, so its clearance equals GFR. PAH is filtered and secreted so completely that its clearance estimates renal plasma flow. Renal blood flow = RPF/(1 − hematocrit) = 600/0.6 = 1,000 mL/min.',
 k:'Clearance = (urine concentration × urine flow)/plasma concentration. Inulin clearance is GFR, PAH clearance is renal plasma flow, and filtration fraction = GFR/RPF (normally about 20%).'
},
{
 id:'rn5', s:'Renal', d:'Immunology',
 q:'An 8-year-old boy is brought to the clinic because his urine has looked like cola for 2 days and his eyes are puffy in the mornings. He has also had a headache. Three weeks ago he had a sore throat with fever that went away without antibiotics. He takes no medications. Temperature is 37.0°C, pulse is 90/min and blood pressure is 138/90 mm Hg, high for his age. There is swelling around both eyes and mild ankle edema. The throat is normal. There is no rash or joint swelling. He is urinating less than usual.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["Urinalysis","Red cell casts, 2+ protein"],["Serum C3","Low"],["Anti-streptolysin O and anti-DNase B","Raised"],["Creatinine","1.1 mg/dL"]]}
 ],
 ask:'Which finding is expected on electron microscopy of a kidney biopsy?',
 c:[
  ['Subepithelial immune complex "humps"', 'Poststreptococcal glomerulonephritis: immune complexes deposit on the outer side of the basement membrane and activate complement.'],
  ['Effacement of podocyte foot processes only', 'Minimal change disease, a nephrotic syndrome without red cell casts.'],
  ['Splitting of the basement membrane', 'Alport syndrome, with hearing loss and eye problems.'],
  ['Mesangial IgA deposits', 'IgA nephropathy, with blood in the urine during or within days of an infection.'],
  ['Linear IgG along the basement membrane', 'Anti-GBM disease, often with lung bleeding.']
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
  ['Bladder outlet obstruction', 'Unrelated to the new drug.'],
  ['Tubular necrosis from drug toxicity', 'ACE inhibitors are not directly toxic to tubules.']
 ],
 a:1,
 x:'Renal artery stenosis (atherosclerotic in older adults, fibromuscular dysplasia in younger women) lowers kidney perfusion and activates renin. ACE inhibitors and ARBs can cause acute kidney injury when both kidneys are affected.',
 k:'In bilateral renal artery stenosis, ACE inhibitors or ARBs can sharply lower GFR by removing angiotensin II constriction of efferent arterioles.'
},
{
 id:'rn7', s:'Renal', d:'Physiology',
 q:'A 35-year-old woman comes to the clinic because of left flank pain and blood in her urine from a kidney stone she passed last week, her third stone in 2 years. She has dry eyes and a dry mouth that have made it hard to eat crackers without water, and she has had swelling of the glands in front of her ears. She has also felt weak with muscle cramps. She takes no medications. Vital signs are normal. Her eyes are red, with reduced tear production on testing. Strength is 4/5 in her legs. Anti-Ro (SSA) and anti-La (SSB) antibodies are positive. Abdominal x-ray shows small calcifications in both kidneys. Urine pH is 6.5, and remains above 5.5 after a dose of ammonium chloride.',
 labs:[['Sodium','138 mEq/L'], ['Potassium','2.9 mEq/L'], ['Chloride','114 mEq/L'], ['Bicarbonate','15 mEq/L'], ['Arterial pH','7.30']],
 ask:'Which nephron segment is defective?',
 c:[
  ['Proximal tubule bicarbonate reabsorption', 'Type 2 RTA: urine can still be acidified below 5.5 once serum bicarbonate falls.'],
  ['Thick ascending limb Na-K-2Cl cotransport', 'Bartter syndrome, which causes metabolic alkalosis.'],
  ['α-intercalated cells of the collecting duct secreting H+', 'Type 1 (distal) RTA: the kidney cannot acidify urine, so urine pH stays above 5.5, potassium is wasted and calcium phosphate stones form.'],
  ['Distal convoluted tubule Na-Cl cotransport', 'Gitelman syndrome, also an alkalosis.'],
  ['Aldosterone action in principal cells', 'Type 4 RTA, with high potassium.']
 ],
 a:2,
 x:'The anion gap is 138 − (114 + 15) = 9: a normal anion gap (hyperchloremic) acidosis. Distal RTA is linked to autoimmune diseases such as Sjögren and lupus, amphotericin B and obstructive uropathy. Alkaline urine and high urine calcium favor calcium phosphate stones.',
 k:'Type 1 (distal) RTA: normal anion gap acidosis, urine pH above 5.5, hypokalemia and calcium phosphate stones. Associated with Sjögren syndrome and amphotericin B.'
},
{
 id:'rn8', s:'Renal', d:'Genetics',
 q:'A 38-year-old man comes to the clinic because of dull pain in both flanks for several months and an episode of red urine last week after playing basketball. He has had headaches. He takes no medications. His mother needed dialysis at age 55, and his maternal uncle died suddenly of a brain hemorrhage at age 46. Blood pressure is 158/96 mm Hg. Both flanks are full and lumpy, and both kidneys are easily felt. A soft midsystolic click is heard at the apex. The liver edge is palpable. Urinalysis shows red cells and 1+ protein. Serum creatinine is 1.5 mg/dL. Ultrasound shows enlarged kidneys, each with many cysts of various sizes.',
 ask:'Which other finding is most likely in this patient?',
 c:[
  ['Retinal hemangioblastomas', 'Von Hippel-Lindau disease.'],
  ['Pancreatic insufficiency', 'Cystic fibrosis.'],
  ['Hearing loss', 'Alport syndrome.'],
  ['Liver cysts', 'Autosomal dominant polycystic kidney disease (PKD1 or PKD2) often causes liver cysts. Other associations are berry aneurysms and mitral valve prolapse.'],
  ['Angiomyolipomas with seizures', 'Tuberous sclerosis.']
 ],
 a:3,
 x:'Enlarged kidneys with many cysts, hypertension (from renin), blood in the urine and a family history of kidney failure and brain hemorrhage point to ADPKD. Polycystin defects alter ciliary signaling. Tolvaptan slows cyst growth.',
 k:'ADPKD: bilateral enlarged cystic kidneys, hypertension, liver cysts, berry aneurysms and mitral valve prolapse.'
},
{
 id:'en3', s:'Endocrine', d:'Physiology',
 q:'A 44-year-old woman comes to the clinic because her blood pressure remains high despite taking lisinopril, amlodipine and chlorthalidone at full doses; she says she takes them every day. She has had muscle weakness, cramps in her legs and frequent urination at night for several months. She does not use licorice, decongestants or NSAIDs. Her pressure was first found to be high at age 36. Blood pressure is 168/102 mm Hg in both arms, and pulse is 76/min. There is no edema, abdominal bruit, moon face or stretch marks. ECG shows U waves. Her chlorthalidone was stopped and replaced with another drug 4 weeks before the tests below were drawn. CT shows a 1.5-cm nodule in the left adrenal gland.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result","Reference"],"rows":[["Potassium","2.8 mEq/L","3.5–5.0"],["Bicarbonate","31 mEq/L","22–28"],["Sodium","143 mEq/L","136–146"],["Plasma aldosterone","34 ng/dL","under 15"],["Plasma renin activity","Suppressed",""]]}
 ],
 ask:'Which finding is expected?',
 c:[
  ['High plasma renin', 'Renin is suppressed in primary disease; high renin suggests renal artery stenosis.'],
  ['Hyponatremia', 'Sodium is normal or high.'],
  ['Low urine potassium', 'Potassium is wasted in the urine.'],
  ['Marked peripheral edema', 'Escape from sodium retention (aldosterone escape) prevents edema.'],
  ['Hypertension that improves with spironolactone', 'Blocking mineralocorticoid receptors corrects the potassium and lowers pressure. Primary hyperaldosteronism (Conn syndrome) is often from an adrenal adenoma or bilateral hyperplasia.']
 ],
 a:4,
 x:'High aldosterone with low renin means the adrenal is making aldosterone on its own. Aldosterone increases ENaC and potassium and hydrogen secretion, causing hypertension, hypokalemia and metabolic alkalosis. An adenoma is removed; bilateral hyperplasia is treated with spironolactone or eplerenone.',
 k:'Primary hyperaldosteronism: hypertension, hypokalemia, metabolic alkalosis, high aldosterone with suppressed renin, no edema.'
},
{
 id:'en4', s:'Endocrine', d:'Physiology',
 q:'A 39-year-old woman comes to the clinic because of weight gain of 12 kg over a year, mostly around her abdomen and face, along with easy bruising, weakness climbing stairs and irregular periods. She has had acne and some new facial hair. She feels depressed and sleeps poorly. She takes no medications, including steroid creams, inhalers or injections. Blood pressure is 158/96 mm Hg. Her face is round and red, with a fat pad between the shoulder blades and above the collarbones. There are wide, purple stretch marks on the abdomen and thighs, and bruises on her arms. Her arms and legs are thin compared with her trunk, and her hip strength is 4/5. Fasting glucose is 138 mg/dL and potassium is 3.8 mEq/L. Tests are done in steps.',
 ex:[
  {"t":"table","title":"Test results","head":["Test","Result"],"rows":[["24-hour urine free cortisol","3 times the upper limit of normal"],["Plasma ACTH","High"],["Low-dose dexamethasone suppression","Cortisol not suppressed"],["High-dose dexamethasone suppression","Cortisol suppressed by more than 50%"]]}
 ],
 ask:'What is the most likely source of excess cortisol?',
 c:[
  ['Pituitary corticotroph adenoma', 'Cushing disease. ACTH is high and still partly responds to negative feedback, so high-dose dexamethasone suppresses it.'],
  ['Exogenous glucocorticoid use', 'ACTH would be low, and she takes no medications.'],
  ['Adrenal adenoma', 'ACTH would be low.'],
  ['Adrenal carcinoma', 'ACTH would be low; often with androgen excess.'],
  ['Small cell lung cancer making ACTH', 'Ectopic ACTH is high but does not suppress with high-dose dexamethasone.']
 ],
 a:0,
 x:'Confirm hypercortisolism (urine cortisol, late-night salivary cortisol or low-dose dexamethasone test), then check ACTH. High ACTH means a pituitary or ectopic source; the high-dose test or pituitary MRI and petrosal sinus sampling separates them.',
 k:'Cushing disease (pituitary ACTH adenoma): high ACTH that suppresses with high-dose dexamethasone. Ectopic ACTH does not suppress; adrenal sources have low ACTH.'
},
{
 id:'en5', s:'Endocrine', d:'Pathology',
 q:'A 41-year-old woman comes to the clinic because of episodes of pounding headache, heavy sweating, a racing heartbeat and anxiety that come on suddenly several times a week and last 15–30 minutes. She has lost 4 kg and has had tremors. Between episodes her blood pressure is about 150/94 mm Hg. During one episode in the clinic it is 220/124 mm Hg and her pulse is 132/min; she is pale and sweating. She takes no medications and does not use stimulants. Her father had a "thyroid cancer" and kidney stones. Fasting glucose is 128 mg/dL. Plasma free metanephrines are 6 times the upper limit of normal. CT shows a 4-cm mass in the right adrenal gland. Surgery is planned.',
 ask:'Before surgery, which drug should be started first?',
 c:[
  ['Spironolactone', 'For aldosterone excess.'],
  ['Phenoxybenzamine', 'An irreversible α-blocker given 1–2 weeks before surgery to control blood pressure; β-blockers are added afterward if needed.'],
  ['Propranolol', 'Starting a β-blocker first leaves α1 receptors unopposed, which can cause severe hypertension.'],
  ['Hydrochlorothiazide', 'Does not address catecholamine excess.'],
  ['Octreotide', 'For carcinoid and acromegaly.']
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
  ['APC', 'Familial adenomatous polyposis.'],
  ['MEN1 (menin)', 'MEN 1: parathyroid, pituitary and pancreatic tumors.'],
  ['RET', 'MEN 2: medullary thyroid carcinoma, pheochromocytoma, and either hyperparathyroidism (2A) or mucosal neuromas with a marfanoid build (2B). Family members are tested, and carriers have the thyroid removed early.'],
  ['VHL', 'Von Hippel-Lindau: hemangioblastomas, renal cell carcinoma, pheochromocytoma.'],
  ['BRAF', 'Papillary thyroid carcinoma.']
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
  ['Her results are normal', 'Fasting glucose of 126 mg/dL or more, or 200 or more at 2 hours, is diabetes.'],
  ['She has insulin resistance with compensatory high insulin', 'That describes subject 2, who has prediabetes (impaired fasting glucose and impaired glucose tolerance).'],
  ['She has an insulinoma', 'Would cause low glucose with high insulin and C-peptide.'],
  ['She has an absolute lack of insulin from loss of β cells', 'No insulin or C-peptide with high glucose means β cells are gone, as in type 1 diabetes. She is at risk of ketoacidosis.'],
  ['She is injecting insulin', 'Would give high insulin with low C-peptide.']
 ],
 a:3,
 x:'Subject 1 is normal. Subject 2 has a fasting glucose of 100–125 and a 2-hour value of 140–199: prediabetes with insulin resistance. Subject 3 meets diabetes criteria with no insulin or C-peptide, so the cause is β-cell destruction.',
 k:'Diabetes: fasting glucose 126 mg/dL or more, or 2-hour OGTT 200 or more. Absent C-peptide shows no endogenous insulin (type 1); C-peptide also separates injected insulin from insulinoma.'
},
{
 id:'en8', s:'Endocrine', d:'Pathology',
 q:'A 36-year-old woman comes to the clinic because of 4 months of fatigue, weight loss of 6 kg, poor appetite, nausea and dizziness when she stands up. She craves salty chips. Her friends say she looks tanned, though she has not been in the sun. Her periods have become irregular. She has hypothyroidism from Hashimoto thyroiditis and takes levothyroxine. She has no history of tuberculosis and does not take steroids. Temperature is 36.8°C, pulse is 104/min and blood pressure is 88/56 mm Hg, falling to 76/48 mm Hg when she stands. Her skin is darker, especially in the creases of her palms, over the knuckles, in a recent scar and on her gums. There are white patches of vitiligo on her hands. Armpit and pubic hair is sparse.',
 labs:[['Sodium','128 mEq/L'], ['Potassium','5.9 mEq/L'], ['Glucose','62 mg/dL'], ['8 AM cortisol','2 µg/dL'], ['ACTH','Very high']],
 ask:'What is the most common cause of this condition in high-income countries?',
 c:[
  ['Pituitary tumor', 'Secondary insufficiency: ACTH would be low and there would be no darkening or high potassium.'],
  ['Meningococcal bleeding into the adrenals', 'Waterhouse-Friderichsen syndrome, sudden and severe.'],
  ['Tuberculosis of the adrenals', 'The most common cause worldwide.'],
  ['Stopping long-term steroids', 'Also lowers ACTH.'],
  ['Autoimmune destruction of the adrenal cortex', 'Primary adrenal insufficiency (Addison disease). Loss of cortisol and aldosterone causes low sodium, high potassium and low pressure; high ACTH (from POMC, which also makes MSH) darkens skin.']
 ],
 a:4,
 x:'High potassium and skin darkening separate primary from secondary adrenal insufficiency. Treat with hydrocortisone and fludrocortisone, and increase the dose during illness.',
 k:'Addison disease: autoimmune adrenal destruction, low cortisol and aldosterone, high ACTH with hyperpigmentation, low sodium and high potassium.'
},
{
 id:'en9', s:'Endocrine', d:'Physiology',
 q:'A 52-year-old woman comes to the clinic after passing a kidney stone last month, her second in 3 years. Over the past year she has also felt down and tired, had trouble concentrating, been constipated and been thirsty and urinating often. She has had aching in her bones. She takes no vitamin D, calcium supplements, lithium or thiazide diuretics. Her family has no history of high calcium. Vital signs are normal. Examination is normal; no neck mass is felt. A bone density scan shows osteoporosis, worst at the forearm.',
 labs:[['Calcium','11.8 mg/dL'], ['Phosphorus','2.2 mg/dL'], ['PTH','118 pg/mL'], ['24-hour urine calcium','High']],
 ask:'Which cause is most likely?',
 c:[
  ['Parathyroid adenoma', 'Primary hyperparathyroidism, most often a single adenoma. High PTH raises calcium and lowers phosphate (less reabsorbed in the proximal tubule).'],
  ['Vitamin D toxicity', 'Would suppress PTH and raise phosphate.'],
  ['Breast cancer metastases', 'Would suppress PTH.'],
  ['Chronic kidney disease', 'Causes secondary hyperparathyroidism with low or normal calcium and high phosphate.'],
  ['Familial hypocalciuric hypercalcemia', 'Urine calcium would be low.']
 ],
 a:0,
 x:'Symptoms of hypercalcemia: stones, bones, abdominal groans and psychiatric moans. Bone can show osteitis fibrosa cystica. Treat with surgery when symptoms or complications are present.',
 k:'Primary hyperparathyroidism: high calcium, low phosphate, high (not suppressed) PTH, high urine calcium; usually a single adenoma.'
},
{
 id:'hm4', s:'Heme & onc', d:'Pathology',
 q:'Two women come to the same clinic on the same day because of fatigue and shortness of breath with exertion. Patient 1 is a 34-year-old woman with very heavy menstrual periods from uterine fibroids for 2 years; she craves ice and has brittle, spoon-shaped nails. Patient 2 is a 46-year-old woman with rheumatoid arthritis that has been poorly controlled for 3 years; she has swollen, tender hand joints and morning stiffness, and her periods stopped 2 years ago. Neither has blood in her stool or takes NSAIDs regularly. Both have pale conjunctivae. Their blood results are shown.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Patient 1","Patient 2"],"rows":[["Hemoglobin (g/dL)","9.1","9.4"],["MCV (fL)","71","78"],["Serum iron","Low","Low"],["Total iron-binding capacity","High","Low"],["Ferritin","Low","High"],["Clinical setting","Heavy periods","Rheumatoid arthritis"]]}
 ],
 ask:'What mainly causes the anemia in patient 2?',
 c:[
  ['Blood loss', 'Patient 1 fits iron deficiency from blood loss.'],
  ['Hepcidin blocking iron release from macrophages and gut absorption', 'Anemia of chronic disease: IL-6 raises hepcidin, which degrades ferroportin and traps iron in storage (high ferritin).'],
  ['Vitamin B12 deficiency', 'Causes macrocytic anemia.'],
  ['Defective globin chain synthesis', 'Thalassemia: iron studies are normal or iron is high.'],
  ['Lead inhibiting heme synthesis', 'Causes basophilic stippling and ringed sideroblasts.']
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
  ['Low dietary folate', 'Folate deficiency causes megaloblastic anemia but normal methylmalonic acid and no nerve damage.'],
  ['Methotrexate', 'Blocks folate metabolism.'],
  ['Antibodies against intrinsic factor or parietal cells', 'Pernicious anemia: autoimmune gastritis destroys parietal cells, so vitamin B12 cannot be absorbed in the ileum.'],
  ['Alcohol-related liver disease', 'Causes macrocytosis without megaloblastic changes or high methylmalonic acid.'],
  ['Hypothyroidism', 'Mild macrocytosis only.']
 ],
 a:2,
 x:'B12 is a cofactor for methylmalonyl-CoA mutase (raised MMA) and methionine synthase (raised homocysteine). Lack of B12 damages the dorsal columns and corticospinal tracts (subacute combined degeneration). Autoimmune disorders such as vitiligo and thyroiditis often coexist.',
 k:'Pernicious anemia: B12 deficiency with high MMA and homocysteine, megaloblastic anemia and subacute combined degeneration of the spinal cord.'
},
{
 id:'hm6', s:'Heme & onc', d:'Pharmacology',
 q:'A 67-year-old man is on day 7 after a total knee replacement. He received IV unfractionated heparin starting on the day of surgery for clot prevention. He had heparin once before, during a heart catheterization 4 years ago. Today his left calf is swollen and painful, and a red, tender skin patch has developed around a heparin injection site. He has no bleeding. Temperature is 37.4°C, pulse is 92/min and blood pressure is 134/78 mm Hg. The left calf is 3 cm larger around than the right. Ultrasound shows a clot in the left popliteal vein. His platelet count was 260,000/mm³ before surgery, 248,000/mm³ on day 2 and 95,000/mm³ today. PT and fibrinogen are normal. He has no signs of infection, and he has received no other new drugs.',
 ask:'What is the mechanism of this complication?',
 c:[
  ['Antibodies against GPIIb/IIIa', 'Seen in immune thrombocytopenia, which causes bleeding.'],
  ['Direct inhibition of platelet production', 'Not how heparin acts.'],
  ['Consumption of platelets by sepsis', 'No signs of infection.'],
  ['IgG against heparin-platelet factor 4 complexes activating platelets', 'Heparin-induced thrombocytopenia type 2: antibodies activate platelets, which are then removed, and the activation causes clots.'],
  ['Dilution from IV fluids', 'Would not cause clotting.']
 ],
 a:3,
 x:'A platelet fall of more than 50% 5–10 days after starting heparin, with new clots, is HIT. Stop all heparin, including flushes, and give a non-heparin anticoagulant such as argatroban, bivalirudin or fondaparinux.',
 k:'Heparin-induced thrombocytopenia: antibodies to heparin-PF4 activate platelets, lowering the count 5–10 days in and causing clots. Stop heparin; use argatroban.'
},
{
 id:'hm7', s:'Heme & onc', d:'Physiology',
 q:'A 7-year-old boy is brought to the emergency department because his right knee became swollen and very painful after he fell from his bicycle onto grass this afternoon. He has had several similar episodes in the same knee and one in his left elbow. As a toddler he had a large bruise on his forehead after a minor bump, and he bled for a long time after a tooth was pulled. He does not have nosebleeds or bleeding gums. He takes no medications. His mother\'s brother has a "bleeding disorder" and walks with a limp. Temperature is 37.1°C, pulse is 110/min and blood pressure is 104/64 mm Hg. The right knee is warm, tense and swollen, held bent, and painful to move. There are a few large bruises on his legs but no petechiae. His coagulation results are shown.',
 ex:[
  {"t":"table","title":"Coagulation tests","head":["Test","Result","Reference"],"rows":[["Platelets","250,000/mm³","150,000–400,000"],["Bleeding time","Normal",""],["PT","12 s","11–15"],["PTT","62 s","25–40"],["PTT after mixing with normal plasma","33 s",""]]}
 ],
 ask:'Which factor is most likely deficient?',
 c:[
  ['Fibrinogen', 'Would prolong PT, PTT and thrombin time.'],
  ['Factor VII', 'Would prolong the PT.'],
  ['Von Willebrand factor', 'Would prolong the bleeding time and cause mucosal bleeding.'],
  ['Factor XII', 'Prolongs PTT without causing bleeding.'],
  ['Factor VIII', 'Hemophilia A, X-linked recessive: prolonged PTT that corrects with normal plasma, normal PT and platelets, and bleeding into joints and muscles.']
 ],
 a:4,
 x:'Correction on mixing means a missing factor rather than an inhibitor. Hemophilia B (factor IX) looks the same; factor assays separate them. Treat with factor VIII concentrate or emicizumab; desmopressin helps mild cases.',
 k:'Hemophilia A: X-linked factor VIII deficiency; long PTT that corrects with mixing, normal PT and bleeding time, and joint bleeds.'
},
{
 id:'hm8', s:'Heme & onc', d:'Pathology',
 q:'A 34-year-old woman is brought to the emergency department by her husband because of 2 days of fever, headache, and episodes of confusion and slurred speech that come and go. This morning she noticed purple spots on her legs. She has had no diarrhea. She takes an oral contraceptive. She had a similar but milder episode 2 years ago that resolved after a hospital treatment. Temperature is 38.3°C, pulse is 108/min and blood pressure is 148/88 mm Hg. She is pale and her sclerae are slightly yellow. There are petechiae on her legs. She is oriented to person only, with mild weakness of the right hand that improves over an hour.',
 labs:[['Hemoglobin','7.8 g/dL'], ['Platelets','18,000/mm³'], ['Smear','Many schistocytes'], ['LDH','1,450 U/L'], ['Creatinine','1.6 mg/dL'], ['PT and PTT','Normal']],
 ask:'Which deficiency causes her disorder?',
 c:[
  ['ADAMTS13', 'Thrombotic thrombocytopenic purpura: without this protease, very large von Willebrand multimers build up and form platelet clots in small vessels. Usually autoantibodies against ADAMTS13.'],
  ['Protein C', 'Venous clots and warfarin skin necrosis.'],
  ['Factor V Leiden', 'Causes venous clots.'],
  ['Glycoprotein Ib', 'Bernard-Soulier syndrome, with large platelets and bleeding.'],
  ['Antithrombin', 'Causes venous clots, not hemolysis.']
 ],
 a:0,
 x:'Microangiopathic hemolysis (schistocytes, high LDH) with low platelets and normal clotting times separates TTP from DIC. Fever, neurologic and kidney problems can occur. Treat urgently with plasma exchange, steroids and sometimes caplacizumab; platelet transfusion can worsen it.',
 k:'TTP: ADAMTS13 deficiency, schistocytes, low platelets, normal PT and PTT, neurologic and kidney findings. Treat with plasma exchange.'
},
{
 id:'hm9', s:'Heme & onc', d:'Pathology',
 q:'A 29-year-old woman at 37 weeks\' gestation is admitted in labor. Two hours later she develops sudden severe abdominal pain and a rigid, tender uterus, with dark vaginal bleeding. She has used cocaine during the pregnancy. Fetal heart rate drops, and she has an emergency cesarean delivery. During surgery and afterward she bleeds from her IV sites, the incision and her gums, and blood oozes from a urinary catheter. Temperature is 37.4°C, pulse is 132/min and blood pressure is 84/52 mm Hg. There are bruises and petechiae over her arms and chest. Her coagulation results are shown.',
 ex:[
  {"t":"table","title":"Coagulation tests","head":["Test","Result"],"rows":[["Platelets","42,000/mm³"],["PT","24 s (long)"],["PTT","58 s (long)"],["Fibrinogen","Low"],["D-dimer","Very high"],["Smear","Schistocytes"]]}
 ],
 ask:'What is the underlying process?',
 c:[
  ['Dilution from transfusion', 'Possible, but does not explain the high D-dimer and schistocytes.'],
  ['Widespread activation of clotting that uses up platelets and factors', 'Disseminated intravascular coagulation: tissue factor from the placenta triggers clotting throughout the body, consuming factors and platelets, while fibrinolysis raises D-dimer.'],
  ['Vitamin K deficiency', 'Long PT first, normal platelets and D-dimer.'],
  ['Liver failure', 'Low factors, but D-dimer is usually not this high.'],
  ['Autoantibodies against ADAMTS13', 'TTP: normal PT and PTT.']
 ],
 a:1,
 x:'DIC is triggered by obstetric complications, sepsis, trauma, cancer and acute promyelocytic leukemia. Treat the cause and replace what is missing (platelets, plasma, cryoprecipitate for fibrinogen).',
 k:'DIC: low platelets and fibrinogen, long PT and PTT, high D-dimer and schistocytes; triggers include placental abruption, sepsis and APL.'
},
{
 id:'im2', s:'Immunology', d:'Immunology',
 q:'A 26-year-old woman comes to the clinic because of 3 months of painful, swollen finger joints and wrists, fatigue and low-grade fevers. She has had a red rash across her cheeks and nose that spares the folds beside her nose and worsens in the sun, as well as painless sores on the roof of her mouth. Over 2 weeks her ankles have become swollen and her urine foamy. She takes no medications. Her family is from Jamaica. Temperature is 37.9°C, pulse is 94/min and blood pressure is 152/96 mm Hg. There is a red rash over the cheeks and bridge of the nose, ulcers on the hard palate, and tender swelling of several finger joints and both wrists without deformity. There is a soft friction rub at the left sternal border and pitting edema of both ankles. Urine shows 3+ protein and red cell casts.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["ANA","Positive, 1:1,280"],["Anti-double-stranded DNA","Positive"],["C3 and C4","Low"],["Platelets","92,000/mm³"]]}
 ],
 ask:'What causes her kidney disease?',
 c:[
  ['T cells attacking tubular cells', 'Acute interstitial nephritis.'],
  ['Antibodies to glomerular basement membrane collagen', 'Goodpasture syndrome.'],
  ['Immune complexes deposited in glomeruli', 'Lupus nephritis: complexes of DNA and antibody deposit and activate complement (type III hypersensitivity), lowering C3 and C4.'],
  ['IgA deposits in the mesangium', 'IgA nephropathy.'],
  ['Amyloid deposits', 'Would cause nephrotic syndrome without red cell casts.']
 ],
 a:2,
 x:'Systemic lupus erythematosus affects mostly young women. Anti-dsDNA titers track kidney disease activity and are specific; anti-Smith is the most specific antibody. Diffuse proliferative glomerulonephritis is the most common serious form.',
 k:'SLE kidney disease is a type III hypersensitivity: immune complexes in glomeruli with low complement and anti-dsDNA antibodies.'
},
{
 id:'im3', s:'Immunology', d:'Immunology',
 q:'A 2-day-old girl in the newborn nursery has twitching of her arms and face followed by a 30-second seizure. She was born at term after an uncomplicated pregnancy. On examination she has widely spaced eyes, small low-set ears, a small jaw, a short groove above her lip, and an opening in the roof of her mouth. A loud harsh murmur is heard, and she becomes blue when crying. Echocardiography shows a single great artery leaving both ventricles. Serum calcium is 6.4 mg/dL, phosphorus is high, and PTH is undetectable. A chest x-ray shows no thymic shadow. Fluorescence in situ hybridization shows a small deletion on chromosome 22.',
 ask:'Which infections is she most at risk of?',
 c:[
  ['None; immunity is normal', 'Missing thymus means T-cell deficiency.'],
  ['Catalase-positive organisms from defective phagocyte killing', 'Chronic granulomatous disease.'],
  ['Neisseria from complement deficiency', 'Terminal complement (C5–C9) deficiency.'],
  ['Viral and fungal infections from lack of T cells', 'DiGeorge syndrome: the third and fourth pharyngeal pouches fail to develop, so the thymus and parathyroids are missing. Low T cells allow viral, fungal and Pneumocystis infections.'],
  ['Encapsulated bacteria from lack of antibodies only', 'X-linked agammaglobulinemia, which starts after 6 months.']
 ],
 a:3,
 x:'22q11.2 deletion syndrome: cardiac defects (truncus arteriosus, tetralogy of Fallot), abnormal face, thymic absence, cleft palate and low calcium from missing parathyroids. Severity of the immune defect varies.',
 k:'DiGeorge (22q11.2 deletion): failed third and fourth pharyngeal pouches; no thymus (T-cell deficiency) and no parathyroids (hypocalcemia), plus heart defects.'
},
{
 id:'im4', s:'Immunology', d:'Immunology',
 q:'A 9-month-old boy is brought to the clinic because he has had three middle ear infections and a pneumonia since he was 6 months old. The pneumonia was caused by Streptococcus pneumoniae and needed hospital care. Last month he had giardia diarrhea. He was well for the first 6 months of life. He has received all routine vaccines except rotavirus. His mother\'s brother died of repeated infections as a child. He is at the 10th percentile for weight. His tonsils are barely visible, and no lymph nodes can be felt in the neck, armpits or groin. Both eardrums are red and bulging. His laboratory results are shown.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["IgG, IgA, IgM","All very low"],["CD19+ B cells","Almost absent"],["CD3+ T cells","Normal"]]}
 ],
 ask:'Which gene is most likely mutated?',
 c:[
  ['NADPH oxidase', 'Chronic granulomatous disease.'],
  ['Adenosine deaminase', 'Severe combined immunodeficiency: T cells also absent.'],
  ['WAS', 'Wiskott-Aldrich: eczema and low platelets.'],
  ['CD40 ligand', 'Hyper-IgM syndrome: high IgM, low others, with Pneumocystis risk.'],
  ['BTK (Bruton tyrosine kinase)', 'X-linked agammaglobulinemia: B cells fail to mature past the pre-B stage. Infections begin after maternal IgG fades at about 6 months.']
 ],
 a:4,
 x:'Absent B cells, lymphoid tissue and all antibody classes in a boy, with an affected maternal uncle, point to X-linked agammaglobulinemia. Treat with regular IV immunoglobulin. Avoid live vaccines.',
 k:'Bruton (X-linked) agammaglobulinemia: BTK mutation, absent B cells and all immunoglobulins, infections with encapsulated bacteria after 6 months.'
},
{
 id:'im5', s:'Immunology', d:'Pharmacology',
 q:'A 19-year-old man is brought to the emergency department by friends 15 minutes after he ate a cookie at a party that, unknown to him, contained peanuts. He has a known peanut allergy but did not bring his epinephrine autoinjector. Within 10 minutes he developed itchy hives, swelling of his lips and tongue, a hoarse voice, chest tightness and lightheadedness. He has asthma treated with inhaled fluticasone. Temperature is 37.0°C, pulse is 132/min, respirations are 28/min, blood pressure is 74/40 mm Hg and oxygen saturation is 89% on room air. He is anxious and flushed with raised hives over his trunk. His lips and tongue are swollen, and there is inspiratory stridor and diffuse expiratory wheezing.',
 ask:'Which drug should be given first, and how does it help?',
 c:[
  ['Intramuscular epinephrine, which constricts blood vessels and opens the airways', 'α1 effects raise blood pressure and reduce swelling; β2 effects relax bronchial smooth muscle and stabilize mast cells.'],
  ['IV famotidine', 'An H2 blocker that adds little in the emergency.'],
  ['Oral diphenhydramine', 'Treats itching and hives but not shock or airway narrowing.'],
  ['IV methylprednisolone', 'Acts over hours.'],
  ['Inhaled albuterol', 'Helps wheezing only.']
 ],
 a:0,
 x:'Anaphylaxis is a type I hypersensitivity: allergen cross-links IgE on mast cells and basophils, releasing histamine, tryptase and leukotrienes. Serum tryptase may be raised. Patients should carry an epinephrine autoinjector.',
 k:'Anaphylaxis: IgE-mediated mast cell release. Give IM epinephrine first.'
},
{
 id:'im6', s:'Immunology', d:'Immunology',
 q:'A 45-year-old man with kidney failure from IgA nephropathy receives a kidney transplant from a deceased donor. He had two blood transfusions and a failed first kidney transplant 8 years ago. Because the organ became available urgently, the final crossmatch result was not yet available when surgery began. He received induction with antithymocyte globulin, tacrolimus and steroids. Within 10 minutes of the vascular clamps being removed, the transplanted kidney, initially pink and firm, turns blue, mottled and soft, and produces no urine. A biopsy taken in the operating room shows clots in small arteries and glomerular capillaries with neutrophils lining the vessel walls.',
 ask:'What caused this rejection?',
 c:[
  ['Donor T cells attacking recipient tissues', 'Graft-versus-host disease, mainly after bone marrow transplants.'],
  ['Preformed antibodies in the recipient against donor antigens', 'Hyperacute rejection: antibodies to ABO or HLA antigens bind endothelium, activate complement and cause clotting in the graft within minutes.'],
  ['Slow intimal thickening of graft arteries', 'Chronic rejection, over months to years.'],
  ['Recipient CD8 T cells recognizing donor MHC class I', 'Acute cellular rejection, over weeks.'],
  ['Calcineurin inhibitor toxicity', 'Damages kidneys over time.']
 ],
 a:1,
 x:'Hyperacute rejection is a type II hypersensitivity and is prevented by crossmatching. The graft must be removed.',
 k:'Hyperacute rejection: preformed recipient antibodies (ABO or HLA) cause graft thrombosis within minutes; prevented by crossmatch.'
},
{
 id:'im7', s:'Immunology', d:'Immunology',
 q:'A 3-year-old boy is brought to the clinic for evaluation of repeated infections. At age 1 he had a skin abscess on his neck that grew Staphylococcus aureus; at 2 he had a liver abscess, also S. aureus; and this year he had pneumonia from Aspergillus. Each infection needed drainage and long courses of antibiotics. He has had no trouble with common colds or viral infections. His mother\'s brother died of a fungal infection as a child. His growth is at the 10th percentile. There are scars from previous abscesses and enlarged lymph nodes in his neck. His neutrophil count is normal, and immunoglobulin levels are normal. A dihydrorhodamine flow cytometry test is performed on him, his mother and a healthy control.',
 ex:[
  {"t":"bar","title":"Dihydrorhodamine (DHR) flow cytometry after neutrophil stimulation","cats":["Healthy control","Patient","Patient's mother"],"series":[{"name":"Neutrophils showing oxidative burst (%)","vals":[98,2,52]}],"y":{"label":"Neutrophils with oxidative burst (%)","min":0,"max":100,"step":20}}
 ],
 ask:'Which enzyme is defective?',
 c:[
  ['Lysosomal trafficking regulator', 'Chédiak-Higashi syndrome: albinism and giant granules.'],
  ['Myeloperoxidase', 'Usually mild, with Candida infections; the DHR test is normal.'],
  ['NADPH oxidase', 'Chronic granulomatous disease: neutrophils cannot make superoxide to kill catalase-positive organisms (S. aureus, Aspergillus, Serratia, Burkholderia, Nocardia). The mother\'s half-normal result shows she is an X-linked carrier.'],
  ['Adenosine deaminase', 'Severe combined immunodeficiency.'],
  ['LFA-1 integrin (CD18)', 'Leukocyte adhesion deficiency: very high neutrophil counts and delayed cord separation.']
 ],
 a:2,
 x:'Catalase-positive organisms break down their own hydrogen peroxide, so neutrophils that cannot make their own reactive oxygen cannot kill them. The test of choice is the DHR flow cytometry assay (older: nitroblue tetrazolium). Prophylaxis uses TMP-SMX and itraconazole; interferon-γ helps.',
 k:'Chronic granulomatous disease: NADPH oxidase defect, infections with catalase-positive organisms, abnormal DHR test; often X-linked.'
},
{
 id:'bs3', s:'Biostats & ethics', d:'Biostatistics',
 q:'A biotechnology company develops a new blood test for pancreatic cancer that measures a panel of circulating proteins. To evaluate it, researchers enroll 1,000 adults aged 50–80 who were referred for a pancreatic mass or for unexplained weight loss and new diabetes. Each person has the blood test and then a biopsy or surgical specimen, which serves as the reference standard. Pathologists reading the biopsies do not know the blood test results. The results are shown.',
 ex:[
  {"t":"table","title":"Results","head":["","Cancer on biopsy","No cancer on biopsy"],"rows":[["Test positive","90","45"],["Test negative","10","855"]]}
 ],
 ask:'What is the specificity of the test?',
 c:[
  ['67%', 'That is the positive predictive value: 90/(90 + 45).'],
  ['90%', 'That is the sensitivity: 90/(90 + 10).'],
  ['99%', 'That is the negative predictive value: 855/(855 + 10), about 98.8%.'],
  ['95%', 'Specificity = true negatives/(true negatives + false positives) = 855/(855 + 45) = 95%.'],
  ['10%', 'That is the false-negative rate.']
 ],
 a:3,
 x:'Sensitivity is about people with the disease (how many test positive); specificity is about people without it (how many test negative). A highly specific test rules a disease in when positive (SpPIn); a highly sensitive test rules it out when negative (SnNOut).',
 k:'Specificity = TN/(TN + FP). Sensitivity = TP/(TP + FN). Predictive values depend on prevalence; sensitivity and specificity do not.'
},
{
 id:'bs4', s:'Biostats & ethics', d:'Biostatistics',
 q:'Investigators run a double-blind, placebo-controlled randomized trial of a new drug that lowers lipoprotein(a). They enroll 2,000 adults aged 55–75 who have diabetes or a previous heart attack and an LDL already below 100 mg/dL on statins. Participants are randomly assigned 1:1 to monthly injections of the drug or placebo and followed for 5 years. The primary outcome is the first heart attack or stroke. Fewer than 2% of participants are lost to follow-up, and the analysis is by intention to treat.',
 ex:[
  {"t":"bar","title":"Heart attack or stroke within 5 years","cats":["Placebo (n = 1,000)","New drug (n = 1,000)"],"series":[{"name":"Events (%)","vals":[10,6]}],"y":{"label":"Patients with an event (%)","min":0,"max":12,"step":2}}
 ],
 ask:'How many patients must be treated for 5 years to prevent one event?',
 c:[
  ['40', 'That is the relative risk reduction expressed as a percent.'],
  ['4', 'That is the absolute risk reduction in percentage points, not the NNT.'],
  ['10', 'Results from using the control rate alone.'],
  ['17', 'Results from dividing by the treated group rate (1/0.06).'],
  ['25', 'Absolute risk reduction = 10% − 6% = 4% = 0.04. Number needed to treat = 1/0.04 = 25.']
 ],
 a:4,
 x:'Relative risk = 0.06/0.10 = 0.6, so the relative risk reduction is 40%. Absolute risk reduction is 4 percentage points. Number needed to treat = 1/ARR. A relative reduction can sound large even when the absolute benefit is small.',
 k:'Number needed to treat = 1/absolute risk reduction. Relative risk reduction = 1 − relative risk.'
},
{
 id:'bs5', s:'Biostats & ethics', d:'Biostatistics',
 q:'Epidemiologists want to know whether working with aniline dyes raises the risk of bladder cancer. They identify 200 people with newly diagnosed bladder cancer from hospital records in an industrial region and 400 people without bladder cancer from the same hospitals\' outpatient clinics, matched for age, sex and smoking status. Trained interviewers ask every participant about their jobs over their lifetime and whether they worked with dyes. The results are shown.',
 ex:[
  {"t":"table","title":"Exposure to aniline dyes","head":["","Bladder cancer","No bladder cancer"],"rows":[["Exposed","60","40"],["Not exposed","140","360"]]}
 ],
 ask:'Which measure of association should be reported, and what is its value?',
 c:[
  ['Odds ratio of about 3.9', 'OR = (a × d)/(b × c) = (60 × 360)/(40 × 140) = 21,600/5,600 ≈ 3.9.'],
  ['Odds ratio of about 0.26', 'The inverse, from mixing up the cells.'],
  ['Attributable risk of 30%', 'Also needs incidence.'],
  ['Prevalence ratio of 1.5', 'Not the right measure for this design.'],
  ['Relative risk of 3.0', 'Relative risk needs incidence, which a case-control study cannot measure.']
 ],
 a:0,
 x:'This is a case-control study: people are chosen by outcome and asked about past exposure. It is efficient for rare diseases but prone to recall bias. The odds ratio approximates the relative risk when the disease is rare.',
 k:'Case-control studies report odds ratios: OR = ad/bc. Cohort studies and trials report relative risk.'
},
{
 id:'bs6', s:'Biostats & ethics', d:'Biostatistics',
 q:'A country introduces a low-dose CT screening program for lung cancer in adults who smoke heavily. Ten years later, health officials compare outcomes with the 10 years before the program. Cancers are now found at an average of 2.5 years earlier than before. Five-year survival measured from the date of diagnosis has risen from 15% to 30%. However, the age-adjusted number of lung cancer deaths per 100,000 people in the screened age group has not changed, and smoking rates were stable over both periods.',
 ask:'Which bias best explains the apparent improvement?',
 c:[
  ['Confounding', 'A third variable linked to both exposure and outcome.'],
  ['Lead-time bias', 'Screening finds the cancer earlier, so survival is measured from an earlier starting point even though death occurs at the same time.'],
  ['Recall bias', 'Applies to questions about past exposures.'],
  ['Observer bias', 'Arises when outcome assessors know group assignment.'],
  ['Selection bias', 'Not supported here, since the whole population was compared.']
 ],
 a:1,
 x:'Survival from diagnosis can rise without anyone living longer. Comparing mortality rates in the whole population, ideally in a randomized trial, avoids lead-time bias. Length-time bias, a related problem, means screening picks up slower-growing tumors.',
 k:'Lead-time bias: earlier diagnosis lengthens measured survival without delaying death. Use mortality rates to judge screening.'
},
{
 id:'bs7', s:'Biostats & ethics', d:'Biostatistics',
 q:'A university group runs a randomized trial of a new non-opioid pain drug after knee surgery. They enroll 40 patients (20 per group), based on what they could recruit in 6 months, without a sample size calculation. The average pain score is 1.2 points lower (on a 10-point scale) with the drug than with placebo, but the difference is not statistically significant (p = 0.18). A pharmaceutical company then runs a larger trial of 600 patients with the same design and finds the drug lowers the pain score by 1.1 points (p < 0.001). Experts agree a 1-point difference matters to patients.',
 ask:'Which best describes the first trial?',
 c:[
  ['Its p-value was too low', 'A p-value of 0.18 is above the usual 0.05 cutoff.'],
  ['It made a type I error', 'A type I error is finding an effect that is not there.'],
  ['It probably made a type II error because of low power', 'With a small sample, the study failed to detect a real effect.'],
  ['It proved the drug does not work', 'Failing to reject the null hypothesis is not proof of no effect.'],
  ['It had too high a specificity', 'Specificity describes tests, not trials.']
 ],
 a:2,
 x:'Power = 1 − β, the chance of detecting a real effect. It rises with sample size, effect size and a higher α. Calculating sample size before a study keeps power at about 80% or more.',
 k:'Type II error (β): missing a real effect, usually from too small a sample. Power = 1 − β.'
},
{
 id:'bs8', s:'Biostats & ethics', d:'Ethics',
 q:'A 17-year-old girl comes to the clinic alone and asks for a prescription for oral contraceptives. She has had one sexual partner, her boyfriend of 6 months who is 18, and they use condoms most of the time. She says the relationship is consensual and she feels safe. She asks that her parents not be told because they would be very upset; her mother is the person who usually brings her to appointments and is listed on her insurance. She has no history of blood clots, migraines with aura or high blood pressure, and she does not smoke. Blood pressure is 112/70 mm Hg. A urine pregnancy test is negative. She lives in a state that follows standard US rules on minors\' consent.',
 ask:'What should the doctor do?',
 c:[
  ['Require a parent\'s consent first', 'Not needed for contraception in most states.'],
  ['Tell her parents but prescribe the pill', 'Breaks confidentiality without a safety reason.'],
  ['Refer her to an ethics committee', 'Not necessary for routine care.'],
  ['Prescribe the contraceptive and keep her visit confidential', 'In most US states, minors can consent to contraception, sexually transmitted infection care and prenatal care without a parent, and their privacy should be protected.'],
  ['Refuse because she is a minor', 'Would deny appropriate care.']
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
  ['Pyridostigmine', 'Blocks acetylcholinesterase, which would shift the curve left.'],
  ['Phenoxybenzamine', 'An irreversible α antagonist; irreversible antagonists lower the maximum response, like drug Y.'],
  ['Bethanechol', 'A muscarinic agonist.'],
  ['A partial agonist', 'Would lower the maximum effect on its own.'],
  ['Atropine', 'A competitive (reversible) muscarinic antagonist: the curve shifts right (higher EC50) and enough acetylcholine still reaches the full response.']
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
  ['Half-life 16 hours; volume of distribution 10 L', 'Doesn\'t fit the curve or the calculation.'],
  ['Half-life 4 hours; volume of distribution 20 L', 'At 4 hours the level is about 22.6, not 16.'],
  ['Half-life 12 hours; volume of distribution 20 L', 'At 12 hours it is 11.3, which is less than half.'],
  ['Half-life 8 hours; volume of distribution 40 L', 'Would need an initial concentration of 16 mg/L.']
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
  ['It acts as an allosteric activator', 'Would lower Km or raise Vmax.'],
  ['It binds irreversibly to the active site', 'Would lower Vmax.']
 ],
 a:1,
 x:'Without inhibitor, −1/Km = −2, so Km = 0.5 mM; with inhibitor −1/Km = −1, so Km = 1 mM. Vmax = 1/0.5 = 2 µmol/min in both. Competitive inhibitors look like the substrate (for example methotrexate and dihydrofolate).',
 k:'Competitive inhibitors raise Km, leave Vmax unchanged, and their Lineweaver-Burk lines cross at the y-axis.'
},
{
 id:'bc3', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 2-year-old boy is brought to the clinic because he bites his lips and fingers so badly that he has open sores, and his parents have padded his crib. He also has writhing, twisting movements of his arms and legs and still cannot sit without support. He seemed normal until about 6 months of age. His parents have seen orange, sand-like crystals in his diapers. His mother\'s brother had a similar condition. He takes no medications. Vital signs are normal. There are healing wounds on his lower lip and fingertips. Muscle tone is increased with brisk reflexes and slow, writhing movements. Serum uric acid is 11.8 mg/dL, and the urine uric acid-to-creatinine ratio is very high.',
 ask:'Which enzyme is deficient?',
 c:[
  ['Xanthine oxidase', 'Deficiency would lower uric acid.'],
  ['Phenylalanine hydroxylase', 'PKU: intellectual disability and musty odor.'],
  ['Hypoxanthine-guanine phosphoribosyltransferase (HGPRT)', 'Lesch-Nyhan syndrome, X-linked recessive: purines cannot be salvaged, so de novo synthesis and uric acid rise, causing gout, self-injury and dystonia.'],
  ['Adenosine deaminase', 'Causes severe combined immunodeficiency.'],
  ['Ornithine transcarbamylase', 'High ammonia and orotic acid.']
 ],
 a:2,
 x:'HGPRT converts hypoxanthine and guanine back into nucleotides. Without it, PRPP builds up and drives purine synthesis, and the excess purines become uric acid. Allopurinol lowers uric acid but does not prevent the neurologic disease.',
 k:'Lesch-Nyhan syndrome: X-linked HGPRT deficiency; hyperuricemia, self-mutilation, dystonia and intellectual disability.'
},
{
 id:'bc4', s:'Biochem & genetics', d:'Genetics',
 q:'A couple comes to a genetics clinic before planning another pregnancy. Their 3-year-old daughter has phenylketonuria found on newborn screening; she follows a special diet and is developing normally. Neither parent has the disease, and both have normal phenylalanine levels. They are not related to each other. There is no other family history of metabolic disease. The father has a son from a previous relationship who is healthy. The couple\'s daughter was confirmed to have two disease-causing variants in the phenylalanine hydroxylase gene, one inherited from each parent.',
 ex:[
  {"t":"table","title":"Family details","head":["Person","Status"],"rows":[["Mother","Unaffected"],["Father","Unaffected"],["First child (daughter)","Affected with PKU"]]}
 ],
 ask:'What is the chance their next child will be affected?',
 c:[
  ['1 in 2', 'Autosomal dominant pattern, which does not fit unaffected parents.'],
  ['Nearly zero', 'The risk is the same in every pregnancy.'],
  ['1 in 8', 'Not correct for two carriers.'],
  ['1 in 4', 'Both parents must be carriers of this autosomal recessive disease, so each child has a 25% risk.'],
  ['2 in 3', 'The chance that an unaffected sibling is a carrier.']
 ],
 a:3,
 x:'PKU is from deficient phenylalanine hydroxylase (or its cofactor tetrahydrobiopterin). Phenylalanine builds up and tyrosine becomes essential. Newborn screening and a low-phenylalanine diet prevent intellectual disability. Avoid aspartame.',
 k:'Two carrier parents of an autosomal recessive disease: 1 in 4 chance per child of being affected; an unaffected sibling has a 2 in 3 chance of being a carrier.'
},
{
 id:'bc5', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 25-year-old woman of Ashkenazi Jewish descent comes to the clinic because of fatigue, easy bruising, nosebleeds and episodes of severe bone pain in her thighs for 2 years. She feels full after eating small amounts. She has no neurologic symptoms. Her cousin has a similar condition. Temperature is 36.9°C. She has bruises on her arms and legs. The spleen is very large, reaching the pelvis, and the liver is enlarged. Hemoglobin is 9.8 g/dL, white cells 3,200/mm³ and platelets 54,000/mm³. An x-ray of the femur shows widening of the lower end in a flask shape. Bone marrow biopsy shows large macrophages with cytoplasm that looks like crinkled tissue paper.',
 ask:'Which substance builds up in her cells?',
 c:[
  ['Sphingomyelin', 'Niemann-Pick disease: foam cells, a cherry-red spot, infancy onset.'],
  ['GM2 ganglioside', 'Tay-Sachs: cherry-red spot, no organ enlargement.'],
  ['Dermatan and heparan sulfate', 'Hurler and Hunter syndromes.'],
  ['Galactocerebroside', 'Krabbe disease: globoid cells and nerve damage.'],
  ['Glucocerebroside', 'Gaucher disease: β-glucocerebrosidase deficiency, the most common lysosomal storage disease. Treated with enzyme replacement.']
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
  ['Gastrin', 'Stimulates stomach acid.'],
  ['Secretin', 'Mainly drives pancreatic bicarbonate, which barely changed.'],
  ['Somatostatin', 'Inhibits secretion broadly; blocking it would increase responses.'],
  ['Motilin', 'Drives fasting gut contractions.']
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
  ['Voltage-gated calcium channels', 'Mainly trigger release at terminals.'],
  ['Voltage-gated potassium channels', 'Delayed rectifier K+ channels repolarize the cell. Blocking them (as with tetraethylammonium) prolongs the action potential and removes the after-hyperpolarization.'],
  ['Na+/K+-ATPase', 'Acts slowly to maintain gradients, not repolarization.'],
  ['Ligand-gated chloride channels', 'Would affect inhibitory input, not the action potential shape.'],
  ['Voltage-gated sodium channels', 'Blocking them (as with tetrodotoxin) would prevent the upstroke entirely.']
 ],
 a:1,
 x:'The upstroke is unchanged (sodium channels work), but repolarization is slow and there is no undershoot below resting potential. Potassium efflux through delayed rectifier channels normally causes both.',
 k:'Sodium influx makes the action potential upstroke; potassium efflux repolarizes and causes the after-hyperpolarization. Potassium channel blockers prolong the action potential.'
},
{
 id:'gi4', s:'Gastrointestinal', d:'Microbiology',
 q:'A 44-year-old man comes to the clinic because of 2 months of burning pain in his upper abdomen. The pain comes 2–3 hours after meals and wakes him at night around 2 AM, and eating or taking an antacid relieves it. He has gained 2 kg. He has had no vomiting, black stools or trouble swallowing. He grew up in Guatemala and moved to the US 10 years ago. He takes no NSAIDs or aspirin, does not smoke and drinks alcohol rarely. Temperature is 36.8°C, pulse is 76/min and blood pressure is 124/78 mm Hg. There is mild tenderness in the upper abdomen without guarding. Stool is negative for blood. Hemoglobin is normal. Upper endoscopy shows a 1-cm clean-based ulcer in the first part of the duodenum. Biopsies of the stomach antrum show chronic inflammation with curved, rod-shaped organisms on the surface of the mucosa. A breath test after he drinks labeled urea shows labeled carbon dioxide.',
 ask:'Which enzyme of the organism most directly allows it to survive in the stomach?',
 c:[
  ['Coagulase', 'A virulence factor of Staphylococcus aureus.'],
  ['IgA protease', 'Used by Neisseria, Haemophilus and Streptococcus pneumoniae to colonize mucosa.'],
  ['Urease', 'Breaks urea into ammonia and carbon dioxide; the ammonia buffers acid around the bacterium. The same reaction is the basis of the urea breath test and the rapid urease test on biopsies.'],
  ['β-lactamase', 'Breaks down penicillins; not needed to survive acid.'],
  ['Catalase', 'Many bacteria make it, including H. pylori, but it protects against hydrogen peroxide from immune cells, not stomach acid.']
 ],
 a:2,
 x:'Pain that improves with eating and wakes him at night fits a duodenal ulcer, and the biopsy and breath test show Helicobacter pylori, a curved, flagellated gram-negative rod. It causes most duodenal ulcers by increasing gastrin and acid output. It also raises the risk of gastric adenocarcinoma and MALT lymphoma. Treat with a proton pump inhibitor plus antibiotics (for example bismuth quadruple therapy), then confirm eradication.',
 k:'H. pylori survives stomach acid using urease, which makes ammonia; urease is the basis of the urea breath test. It causes most duodenal ulcers.'
},
{
 id:'gi5', s:'Gastrointestinal', d:'Pathology',
 q:'A 24-year-old woman comes to the clinic because of 8 months of crampy pain in her right lower abdomen, diarrhea 4–5 times a day without blood, and a 7-kg weight loss. She has had painful sores in her mouth and a painful opening near her anus that drains pus. She smokes half a pack a day. She takes no medications. Temperature is 37.8°C, pulse is 92/min and blood pressure is 108/68 mm Hg. There are shallow ulcers inside her lower lip. A tender, sausage-shaped mass is felt in the right lower abdomen. There is a draining tract next to the anus. Colonoscopy shows a normal rectum, scattered deep linear ulcers with a cobblestone pattern in the cecum and terminal ileum, and normal mucosa in between. Biopsies show inflammation through the full thickness of the bowel wall and noncaseating granulomas. CT shows thickening of the last 40 cm of the ileum.',
 ask:'If her disease continues in its current location, which laboratory abnormality is most likely to develop?',
 c:[
  ['Positive p-ANCA with a high alkaline phosphatase', 'Suggests primary sclerosing cholangitis, which is much more common with ulcerative colitis.'],
  ['High serum gastrin', 'Seen with gastrinomas, PPI use or atrophic gastritis.'],
  ['Low serum iron from duodenal loss', 'Iron is absorbed in the duodenum, which is not affected here.'],
  ['Low vitamin B12 with high methylmalonic acid', 'The terminal ileum absorbs vitamin B12 bound to intrinsic factor. Inflammation or resection there causes B12 deficiency and megaloblastic anemia.'],
  ['Low folate as the main deficiency', 'Folate is absorbed mostly in the jejunum.']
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
  ['Erythropoietin', 'Controls red cell production, not iron absorption directly.'],
  ['Ceruloplasmin', 'Low in Wilson disease, a copper disorder.'],
  ['Ferritin', 'The storage form of iron, which is very high here.'],
  ['Transferrin', 'Carries iron in the blood; it is highly saturated, not deficient.'],
  ['Hepcidin', 'Normally made by the liver when iron stores are full; it degrades ferroportin to limit iron absorption. HFE mutations lower hepcidin, so the gut keeps absorbing iron.']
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
  ['Dantrolene, which blocks calcium release from the sarcoplasmic reticulum', 'Used for malignant hyperthermia; not effective for serotonin syndrome.'],
  ['Bromocriptine, a dopamine D2 agonist', 'Used for neuroleptic malignant syndrome; it can worsen serotonin toxicity.'],
  ['Naloxone, an opioid receptor antagonist', 'Reverses opioid sedation; tramadol\'s serotonin effects are not opioid-mediated.'],
  ['Physostigmine, an acetylcholinesterase inhibitor', 'Reverses anticholinergic toxicity, which causes dry skin and absent bowel sounds.']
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
  ['Propranolol, a β-adrenergic antagonist', 'Treats akathisia (inner restlessness), which appears days to weeks after starting the drug.'],
  ['Benztropine, a muscarinic receptor antagonist', 'Acute dystonia follows D2 blockade in the striatum, which leaves acetylcholine relatively unopposed. An anticholinergic (or diphenhydramine) relieves it within minutes.'],
  ['Valbenazine, a VMAT2 inhibitor', 'Treats tardive dyskinesia, which appears after months to years.'],
  ['Increasing the haloperidol dose', 'Would worsen the dystonia.'],
  ['Dantrolene, a ryanodine receptor blocker', 'For malignant hyperthermia and sometimes neuroleptic malignant syndrome, which would bring fever and generalized rigidity.']
 ],
 a:1,
 x:'Extrapyramidal effects of high-potency first-generation antipsychotics follow a typical timeline: acute dystonia within hours to days, akathisia and parkinsonism within days to weeks, and tardive dyskinesia after months. Young men are at highest risk of acute dystonia. Switching to a second-generation antipsychotic lowers the risk.',
 k:'Acute dystonia (torticollis, oculogyric crisis) within days of starting a potent D2 blocker: treat with benztropine or diphenhydramine.'
}
];

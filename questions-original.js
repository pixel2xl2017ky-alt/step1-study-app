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
 q:'A 64-year-old man with heart failure with reduced ejection fraction takes lisinopril, carvedilol and furosemide. Spironolactone is added. Two weeks later his serum potassium is 6.0 mEq/L. Where does the newly added drug act to cause this finding?',
 c:[
  ['Collecting duct principal cells, mineralocorticoid receptor', 'Spironolactone blocks aldosterone at principal cells, reducing ENaC and ROMK activity, so less K+ is secreted. Added to an ACE inhibitor, hyperkalemia is a real risk.'],
  ['Thick ascending limb, Na-K-2Cl cotransporter', 'Furosemide\'s site. Loop diuretics cause hypokalemia, not hyperkalemia.'],
  ['Collecting duct, V2 receptor', 'The ADH receptor. Vaptans block it and cause free-water loss, not hyperkalemia.'],
  ['Early distal tubule, Na-Cl cotransporter', 'The thiazide site. Thiazides also lower potassium.'],
  ['Proximal tubule, carbonic anhydrase', 'Acetazolamide\'s site. It causes hypokalemia and a metabolic acidosis.']
 ],
 a:0,
 k:'Potassium-sparing diuretics (spironolactone, eplerenone, amiloride, triamterene) plus an ACE inhibitor or ARB: monitor potassium.'
},
{
 id:'rn1', s:'Renal', d:'Pharmacology',
 q:'A 31-year-old woman with bipolar disorder treated with lithium for 6 years has polyuria and thirst. Serum sodium is 146 mEq/L and urine osmolality is 120 mOsm/kg. After water deprivation and desmopressin, urine osmolality rises only to 135 mOsm/kg. What is the most likely diagnosis?',
 c:[
  ['Osmotic diuresis from hyperglycemia', 'Urine osmolality would be high, not dilute.'],
  ['Nephrogenic diabetes insipidus', 'Little response to desmopressin means the collecting duct can\'t respond to ADH. Lithium enters principal cells through ENaC and downregulates aquaporin-2. Amiloride, which blocks lithium entry, and thiazides are used.'],
  ['Central diabetes insipidus', 'Urine osmolality would rise by more than 50% after desmopressin.'],
  ['Primary polydipsia', 'Serum sodium would be low-normal and urine would concentrate with water deprivation.'],
  ['SIADH', 'Causes concentrated urine and hyponatremia, the opposite picture.']
 ],
 a:1,
 k:'After desmopressin, central DI concentrates urine and nephrogenic DI does not. Causes of nephrogenic DI: lithium, demeclocycline, hypercalcemia, hypokalemia.'
},
{
 id:'bc1', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 4-month-old girl has a protruding abdomen and episodes of irritability and sweating 2–3 hours after feeds. The liver is enlarged. Glucose is 38 mg/dL, and lactate, uric acid and triglycerides are all elevated. Glucagon does not raise her blood glucose. Which enzyme is deficient?',
 c:[
  ['Lysosomal acid α-glucosidase', 'Pompe disease (type II): cardiomegaly and hypotonia, with normal glucose.'],
  ['Debranching enzyme', 'Cori disease (type III): milder, with normal lactate.'],
  ['Glucose-6-phosphatase', 'Von Gierke disease (glycogen storage disease type I). Glucose-6-phosphate can\'t be released as free glucose from glycogenolysis or gluconeogenesis, causing fasting hypoglycemia, lactic acidosis, hyperuricemia and hypertriglyceridemia. Treat with frequent feeds and cornstarch; avoid fructose and galactose.'],
  ['Aldolase B', 'Hereditary fructose intolerance: symptoms start when fructose or sucrose enters the diet.'],
  ['Muscle glycogen phosphorylase', 'McArdle disease (type V): exercise cramps and myoglobinuria, no liver involvement.']
 ],
 a:2,
 k:'Fasting hypoglycemia + high lactate + hepatomegaly → glucose-6-phosphatase deficiency.'
},
{
 id:'ne1', s:'Neurology', d:'Microbiology',
 q:'An 18-year-old college student living in a dormitory has fever, headache, neck stiffness and a petechial rash on the legs. CSF Gram stain shows gram-negative diplococci. What is the most appropriate prophylaxis for the student\'s roommate?',
 c:[
  ['Vancomycin', 'Part of empiric treatment for meningitis (for resistant pneumococcus), not prophylaxis.'],
  ['Vaccination alone', 'A vaccine doesn\'t protect quickly enough. Close contacts need antibiotics.'],
  ['Amoxicillin', 'Doesn\'t clear nasopharyngeal carriage of N. meningitidis.'],
  ['Rifampin', 'Close contacts of meningococcal disease get rifampin, ciprofloxacin or one dose of ceftriaxone to clear carriage.'],
  ['Doxycycline', 'Not used for meningococcal prophylaxis.']
 ],
 a:3,
 k:'Neisseria meningitidis: gram-negative diplococcus that ferments maltose and glucose; petechial rash; can cause Waterhouse-Friderichsen syndrome.'
},
{
 id:'ne2', s:'Neurology', d:'Pathology',
 q:'A 70-year-old right-handed man with atrial fibrillation suddenly develops weakness of the right face and arm, with the leg less affected. He understands speech, but his own speech is slow, effortful and halting. Occlusion of which artery is most likely?',
 c:[
  ['Left anterior cerebral artery', 'Would cause leg weakness more than arm.'],
  ['Basilar artery', 'Causes locked-in syndrome or bilateral brainstem signs.'],
  ['Right middle cerebral artery', 'Would affect the left side of the body.'],
  ['Left posterior cerebral artery', 'Causes contralateral homonymous hemianopia with macular sparing.'],
  ['Left middle cerebral artery, superior division', 'Supplies the lateral motor cortex for the face and arm, and Broca area in the dominant hemisphere, causing expressive aphasia.']
 ],
 a:4,
 k:'MCA: face and arm. ACA: leg. Dominant MCA: aphasia. Non-dominant MCA: hemineglect.'
},
{
 id:'en1', s:'Endocrine', d:'Immunology',
 q:'A 32-year-old woman has weight loss, palpitations, heat intolerance and a diffusely enlarged, non-tender thyroid. She also has proptosis and thickened, raised skin on her shins. TSH is suppressed and free T4 is high. What is the mechanism of her disease?',
 c:[
  ['Antibodies that stimulate the TSH receptor', 'Graves disease, a type II hypersensitivity. The same immune process activates fibroblasts behind the eyes and in the shins, causing ophthalmopathy and pretibial myxedema.'],
  ['A TSH-secreting pituitary adenoma', 'TSH would be high, not suppressed.'],
  ['An autonomous hyperfunctioning nodule', 'Toxic adenoma: a single nodule and no eye or skin changes.'],
  ['Antibodies against thyroid peroxidase destroying follicles', 'Hashimoto thyroiditis, which usually causes hypothyroidism.'],
  ['Granulomatous inflammation after a viral infection', 'Subacute (de Quervain) thyroiditis: a painful, tender gland.']
 ],
 a:0,
 k:'Only Graves disease causes ophthalmopathy and pretibial myxedema.'
},
{
 id:'hm1', s:'Heme & onc', d:'Biochemistry',
 q:'A 25-year-old man is treated with trimethoprim-sulfamethoxazole for a urinary tract infection. Three days later he has dark urine and jaundice. A peripheral smear shows bite cells, and supravital staining shows Heinz bodies. Reduced activity of which enzyme is most likely?',
 c:[
  ['Pyruvate kinase', 'Causes hemolysis without Heinz bodies, and isn\'t triggered by oxidant drugs.'],
  ['Glucose-6-phosphate dehydrogenase', 'G6PD makes NADPH in the pentose phosphate pathway. NADPH keeps glutathione reduced; without it, oxidant stress (sulfa drugs, primaquine, dapsone, fava beans, infection) denatures hemoglobin into Heinz bodies, which splenic macrophages bite out. X-linked recessive.'],
  ['Spectrin', 'Hereditary spherocytosis causes spherocytes, and spectrin is a structural protein, not an enzyme.'],
  ['Uroporphyrinogen decarboxylase', 'Porphyria cutanea tarda: blistering photosensitivity.'],
  ['Ferrochelatase', 'Inhibited in lead poisoning; linked to sideroblastic anemia.']
 ],
 a:1,
 k:'Oxidant drug → episodic hemolysis with bite cells and Heinz bodies → G6PD deficiency.'
},
{
 id:'rs1', s:'Respiratory', d:'Pathology',
 q:'A 66-year-old man with a 50 pack-year smoking history has progressive shortness of breath. Pulmonary function tests show FEV1/FVC of 0.55, increased total lung capacity and decreased diffusing capacity (DLCO). Which pattern of lung damage is most likely?',
 c:[
  ['Idiopathic pulmonary fibrosis', 'Restrictive: FEV1/FVC normal or high and TLC decreased.'],
  ['Asthma', 'DLCO is normal or high, and the obstruction reverses with a bronchodilator.'],
  ['Centriacinar emphysema', 'Smoking destroys respiratory bronchioles, mostly in the upper lobes. Lost alveolar walls lower DLCO, and lost elastic recoil traps air, raising TLC.'],
  ['Panacinar emphysema', 'Seen with alpha-1 antitrypsin deficiency: lower lobes, younger patients.'],
  ['Chronic bronchitis', 'Obstructive, but DLCO is usually normal.']
 ],
 a:2,
 k:'Obstructive pattern + low DLCO → emphysema.'
},
{
 id:'gi1', s:'Gastrointestinal', d:'Immunology',
 q:'A 27-year-old woman has bloating, diarrhea and iron deficiency anemia. She also has an itchy, blistering rash on her elbows and knees. Duodenal biopsy shows villous atrophy, crypt hyperplasia and intraepithelial lymphocytes. Which HLA type is most strongly associated with her condition?',
 c:[
  ['HLA-DR2 (DR15)', 'Multiple sclerosis and Goodpasture syndrome.'],
  ['HLA-DR4', 'Rheumatoid arthritis.'],
  ['HLA-B51', 'Behçet disease.'],
  ['HLA-DQ2 or DQ8', 'Celiac disease. Tissue transglutaminase modifies gliadin so it binds DQ2/DQ8 and activates T cells. The rash is dermatitis herpetiformis. Screen with IgA anti-tTG while the patient is eating gluten.'],
  ['HLA-B27', 'Seronegative spondyloarthropathies.']
 ],
 a:3,
 k:'Celiac disease affects the distal duodenum and proximal jejunum, so iron and folate are malabsorbed. Long-term risk: enteropathy-associated T-cell lymphoma.'
},
{
 id:'hm2', s:'Heme & onc', d:'Pharmacology',
 q:'A 58-year-old woman on stable warfarin for a mechanical heart valve is started on rifampin for latent tuberculosis. Her INR was 2.8. What will most likely happen to her INR, and why?',
 c:[
  ['It falls, because rifampin increases vitamin K absorption', 'Not a known effect.'],
  ['It rises, because rifampin inhibits CYP2C9', 'Rifampin induces these enzymes; it doesn\'t inhibit them.'],
  ['It rises, because rifampin displaces warfarin from albumin', 'Not the main mechanism; rifampin works through enzyme induction.'],
  ['It stays the same', 'This is a major, well-known interaction.'],
  ['It falls, because rifampin induces CYP enzymes', 'Rifampin strongly induces CYP2C9 and CYP3A4, speeding warfarin metabolism. The INR falls and the warfarin dose must go up, then back down when rifampin stops.']
 ],
 a:4,
 k:'CYP inducers: rifampin, carbamazepine, phenytoin, St John\'s wort, chronic alcohol. Inhibitors: azole antifungals, macrolides (not azithromycin), amiodarone, grapefruit juice.'
},
{
 id:'im1', s:'Immunology', d:'Immunology',
 q:'A 9-month-old boy has had pneumonia twice and repeated ear infections from encapsulated bacteria since age 6 months. His tonsils are very small and no lymph nodes are palpable. IgG, IgA and IgM are all markedly low. Flow cytometry shows almost no CD19+ cells. Which defect is most likely?',
 c:[
  ['Bruton tyrosine kinase', 'X-linked agammaglobulinemia: B cells can\'t mature past the pre-B stage. Infections start once maternal IgG wanes at about 6 months. Treat with IVIG.'],
  ['CD40 ligand', 'Hyper-IgM syndrome: IgM is normal or high and B cells are present.'],
  ['NADPH oxidase', 'Chronic granulomatous disease: catalase-positive infections with normal immunoglobulins.'],
  ['Deletion at 22q11', 'DiGeorge syndrome: a T-cell problem with hypocalcemia and heart defects.'],
  ['Adenosine deaminase', 'SCID: both T and B cells are affected, with earlier onset and opportunistic infections.']
 ],
 a:0,
 k:'Boy, infections after 6 months, absent B cells, all antibody classes low → BTK defect.'
},
{
 id:'rp1', s:'Reproductive', d:'Genetics',
 q:'A 16-year-old girl has not started menstruating. She is short, with a broad chest, widely spaced nipples and a webbed neck. Breast development is minimal. FSH and LH are high. Which karyotype is most likely?',
 c:[
  ['47,XXY', 'Klinefelter syndrome, in a phenotypic male.'],
  ['45,X', 'Turner syndrome. Ovarian failure (streak ovaries) causes primary amenorrhea with high FSH and LH. Also linked to bicuspid aortic valve, coarctation of the aorta and horseshoe kidney.'],
  ['46,XX with 21-hydroxylase deficiency', 'Presents with ambiguous genitalia at birth and salt wasting.'],
  ['47,XXX', 'Usually tall with normal puberty and fertility.'],
  ['46,XY with an androgen receptor defect', 'Androgen insensitivity: normal breast development, often tall, absent uterus, no webbed neck.']
 ],
 a:1,
 k:'Turner syndrome is the most common cause of primary amenorrhea from gonadal failure.'
},
{
 id:'ms1', s:'Musculoskeletal', d:'Pathology',
 q:'A 52-year-old man wakes with a red, hot, very painful right big toe after a weekend of heavy drinking. He takes hydrochlorothiazide. Joint aspiration is most likely to show which crystals?',
 c:[
  ['No crystals, gram-positive cocci in clusters', 'Septic arthritis must be excluded, but this history points to gout.'],
  ['Cholesterol crystals', 'Seen in chronic effusions, not this acute picture.'],
  ['Needle-shaped, negatively birefringent', 'Monosodium urate (gout): yellow when parallel to the compensator. Alcohol and thiazides raise uric acid. Acute attacks: NSAIDs, colchicine or steroids. Long-term: allopurinol or febuxostat.'],
  ['Rhomboid, weakly positively birefringent', 'Calcium pyrophosphate (pseudogout), usually in the knee.'],
  ['Envelope-shaped calcium oxalate', 'Found in urine with ethylene glycol poisoning.']
 ],
 a:2,
 k:'Podagra (first MTP joint) is the classic first gout attack.'
},
{
 id:'bs1', s:'Biostats & ethics', d:'Biostatistics',
 q:'A new screening test is given to 1,000 people. Of the 200 who have the disease, 180 test positive. Of the 800 who don\'t, 760 test negative. What is the positive predictive value?',
 c:[
  ['95%', 'That\'s specificity: 760 / 800.'],
  ['90%', 'That\'s sensitivity: 180 / 200.'],
  ['18%', 'Not a standard measure for these numbers.'],
  ['About 82%', 'PPV = true positives / all positives = 180 / (180 + 40) = 81.8%.'],
  ['About 97%', 'That\'s the negative predictive value: 760 / (760 + 20) = 97.4%.']
 ],
 a:3,
 k:'PPV and NPV change with prevalence; sensitivity and specificity don\'t.'
},
{
 id:'bs2', s:'Biostats & ethics', d:'Ethics',
 q:'A 16-year-old girl asks her doctor for oral contraceptives. She is sexually active with one partner of the same age and asks that her parents not be told. What is the most appropriate response?',
 c:[
  ['Require a pregnancy test and parental notice first', 'Neither is required.'],
  ['Refuse until a parent gives consent', 'In the US, minors can consent to contraception without a parent.'],
  ['Call her parents to discuss it', 'Breaks confidentiality without a reason such as danger to her.'],
  ['Report to child protective services', 'Consensual activity with a peer isn\'t reportable on its own; check state law on age gaps.'],
  ['Prescribe contraception and keep it confidential', 'Minors can consent to contraception, STI care and prenatal care. Encourage talking with a parent without requiring it, and counsel on condoms for STI prevention.']
 ],
 a:4,
 k:'Minors can usually consent on their own for emergencies, contraception, STIs, pregnancy care and some substance use treatment (varies by state), and emancipated minors for everything.'
},
{
 id:'cv2', s:'Cardiovascular', d:'Pathology',
 q:'A 74-year-old man has fainted twice while climbing stairs. He has a harsh crescendo-decrescendo systolic murmur at the right upper sternal border radiating to the carotids, a soft single S2, and weak, delayed carotid pulses. What is the most likely diagnosis?',
 c:[
  ['Aortic stenosis', 'Usually age-related calcification, or a bicuspid valve in younger people. Syncope, angina and dyspnea; once symptoms begin, survival is short without valve replacement.'],
  ['Aortic regurgitation', 'A diastolic decrescendo murmur with wide pulse pressure.'],
  ['Mitral regurgitation', 'Holosystolic, at the apex, radiating to the axilla.'],
  ['Ventricular septal defect', 'Holosystolic at the left lower sternal border.'],
  ['Hypertrophic cardiomyopathy', 'Murmur at the left sternal border that gets louder with Valsalva; carotid upstroke is brisk.']
 ],
 a:0,
 k:'Pulsus parvus et tardus (weak, late carotid pulse) is the pulse of aortic stenosis.'
},
{
 id:'rn2', s:'Renal', d:'Pathology',
 q:'A 5-year-old boy has puffy eyes and leg swelling. Urinalysis shows 4+ protein and no blood. Serum albumin is low and cholesterol is high. A kidney biopsy is normal on light microscopy; electron microscopy shows effacement of podocyte foot processes. What is the most appropriate treatment?',
 c:[
  ['Cyclophosphamide as first-line', 'Reserved for frequent relapses or steroid resistance.'],
  ['Corticosteroids', 'Minimal change disease, the most common nephrotic syndrome in children. It responds well to steroids, so children are usually treated without a biopsy.'],
  ['Antibiotics for post-streptococcal disease', 'That\'s a nephritic picture, with blood in the urine and low complement.'],
  ['Dialysis', 'Kidney function is usually preserved.'],
  ['Plasma exchange', 'Used for anti-GBM disease.']
 ],
 a:1,
 k:'Child with nephrotic syndrome and normal light microscopy → minimal change disease → steroids.'
},
{
 id:'gi2', s:'Gastrointestinal', d:'Microbiology',
 q:'Four people develop nausea and vomiting 2 hours after sharing reheated fried rice at a restaurant. None has fever, and all recover within a day. Which organism is most likely responsible?',
 c:[
  ['Campylobacter jejuni', 'Undercooked poultry; bloody diarrhea after 2–5 days.'],
  ['Salmonella enteritidis', 'Eggs and poultry; fever and diarrhea after 12–72 hours.'],
  ['Bacillus cereus', 'Spores survive cooking, then make a heat-stable emetic toxin while the rice sits warm. Preformed toxin means a short incubation.'],
  ['Clostridium perfringens', 'Reheated meats; watery diarrhea after 8–16 hours.'],
  ['Vibrio parahaemolyticus', 'Raw or undercooked shellfish.']
 ],
 a:2,
 k:'Vomiting 1–6 hours after eating (preformed toxin): Staphylococcus aureus (mayonnaise, custard) or Bacillus cereus (rice).'
},
{
 id:'ps1', s:'Psychiatry', d:'Pharmacology',
 q:'A 45-year-old woman taking phenelzine for depression goes to a wine tasting with aged cheeses. An hour later she has a severe occipital headache, sweating and blood pressure of 220/120 mm Hg. What is the mechanism?',
 c:[
  ['Histamine release from mast cells', 'Scombroid poisoning causes flushing and is linked to fish.'],
  ['Excess serotonin from blocked reuptake', 'Serotonin syndrome needs another serotonergic drug, and causes clonus and hyperthermia.'],
  ['Dopamine receptor blockade', 'The mechanism of antipsychotics.'],
  ['Tyramine is not broken down and releases stored norepinephrine', 'MAO-A in the gut normally breaks down dietary tyramine. With MAO inhibited, tyramine reaches nerve terminals and displaces norepinephrine, causing a hypertensive crisis.'],
  ['Alcohol inhibits phenelzine metabolism', 'Not the cause of this reaction.']
 ],
 a:3,
 k:'MAOI + tyramine (aged cheese, cured meats, tap beer, some wines) → hypertensive crisis. Treat with phentolamine.'
},
{
 id:'ne3', s:'Neurology', d:'Pathology',
 q:'A 67-year-old man has a resting tremor of the right hand that disappears when he reaches for objects, slow movements, a shuffling gait and cogwheel rigidity. Which finding is expected at autopsy?',
 c:[
  ['Pick bodies in the frontal and temporal lobes', 'Frontotemporal dementia.'],
  ['Neurofibrillary tangles and amyloid plaques in the hippocampus', 'Alzheimer disease.'],
  ['Atrophy of the caudate nucleus', 'Huntington disease: chorea, autosomal dominant CAG repeat.'],
  ['Spongiform change in the cortex', 'Prion disease: rapidly progressive dementia with myoclonus.'],
  ['Loss of pigmented neurons in the substantia nigra pars compacta, with Lewy bodies', 'Parkinson disease: dopaminergic neurons are lost, and Lewy bodies contain α-synuclein.']
 ],
 a:4,
 k:'Parkinson disease, TRAP: tremor at rest, rigidity, akinesia or bradykinesia, postural instability.'
},
{
 id:'rs2', s:'Respiratory', d:'Microbiology',
 q:'A 38-year-old man with untreated HIV has 3 weeks of dry cough and worsening shortness of breath, and his oxygen saturation drops with exertion. CD4 count is 90/µL. Chest CT shows bilateral diffuse ground-glass opacities. Silver stain of bronchoalveolar lavage fluid shows disc-shaped cysts. Which organism is responsible?',
 c:[
  ['Pneumocystis jirovecii', 'A fungus. Treat with TMP-SMX, adding steroids if the patient is hypoxic. Prophylaxis starts when CD4 is below 200.'],
  ['Mycobacterium avium complex', 'Usually CD4 below 50, with disseminated disease rather than this picture.'],
  ['Streptococcus pneumoniae', 'Lobar consolidation and a faster course.'],
  ['Cryptococcus neoformans', 'Usually meningitis; India ink shows a thick capsule.'],
  ['Histoplasma capsulatum', 'Small yeasts inside macrophages; Ohio and Mississippi River valleys.']
 ],
 a:0,
 k:'In HIV: CD4 below 200 → TMP-SMX to prevent Pneumocystis. CD4 below 100 with positive Toxoplasma IgG → TMP-SMX also covers Toxoplasma.'
},
{
 id:'en2', s:'Endocrine', d:'Physiology',
 q:'A 19-year-old woman with type 1 diabetes has vomiting, abdominal pain and deep, rapid breathing. Glucose is 540 mg/dL, pH 7.12, bicarbonate 9 mEq/L, serum ketones positive and potassium 5.4 mEq/L. Which statement about her potassium is correct?',
 c:[
  ['The high potassium comes from kidney failure', 'It comes from potassium shifting out of cells.'],
  ['Total body potassium is depleted despite the high serum level', 'Without insulin, and with hyperosmolality, potassium shifts out of cells and is lost in the urine. Insulin drives it back in, so serum potassium falls fast. Add potassium to fluids once it is 3.3–5.2, and hold insulin if it is below 3.3.'],
  ['Total body potassium is increased', 'The serum level is high, but body stores are low.'],
  ['She needs a potassium binder', 'Potassium will fall once insulin starts.'],
  ['Insulin will raise her potassium further', 'Insulin lowers serum potassium.']
 ],
 a:1,
 k:'DKA: high serum potassium, low total body potassium. Replace it before it drops.'
},
{
 id:'hm3', s:'Heme & onc', d:'Pathology',
 q:'A 68-year-old man has back pain, fatigue and constipation. Calcium is 12.4 mg/dL, creatinine 2.1 mg/dL and hemoglobin 9.5 g/dL. The smear shows red cells stacked like coins. Skull x-ray shows punched-out lytic lesions. Which test result best supports the diagnosis?',
 c:[
  ['High PTH', 'The hypercalcemia of myeloma suppresses PTH.'],
  ['A BCR-ABL fusion', 'Chronic myeloid leukemia.'],
  ['An M spike on serum protein electrophoresis', 'Multiple myeloma, a cancer of monoclonal plasma cells. CRAB: hypercalcemia, renal injury, anemia, bone lesions. Confirm with a bone marrow biopsy showing clonal plasma cells.'],
  ['High alkaline phosphatase with osteoblastic lesions', 'Fits prostate cancer metastases. Myeloma lesions are lytic, and alkaline phosphatase is often normal.'],
  ['A positive direct Coombs test', 'Autoimmune hemolytic anemia.']
 ],
 a:2,
 k:'Rouleaux + CRAB features → multiple myeloma. Bence Jones protein = free light chains in urine.'
},
{
 id:'ms2', s:'Musculoskeletal', d:'Genetics',
 q:'A 20-year-old basketball player is tall, with long fingers, a sunken chest and hypermobile joints. Eye exam shows both lenses displaced upward and outward. Echocardiography shows aortic root dilation. A mutation in which gene is most likely?',
 c:[
  ['COL1A1', 'Osteogenesis imperfecta: fractures and blue sclerae.'],
  ['FGFR3', 'Achondroplasia: short limbs.'],
  ['Cystathionine β-synthase', 'Homocystinuria: lenses displaced down and in, intellectual disability, blood clots.'],
  ['FBN1 (fibrillin-1)', 'Marfan syndrome, autosomal dominant. The biggest risk is aortic dissection; beta-blockers or ARBs slow root dilation.'],
  ['COL3A1', 'Vascular Ehlers-Danlos syndrome: fragile vessels and hollow organs.']
 ],
 a:3,
 k:'Lens dislocation: Marfan goes up and out; homocystinuria goes down and in.'
},
{
 id:'cv3', s:'Cardiovascular', d:'Pathology',
 q:'A 78-year-old man comes to the office after fainting while climbing the stairs to his apartment. For 6 months he has had chest tightness when walking uphill that goes away with rest. He has hypertension and hyperlipidemia. Blood pressure is 118/86 mm Hg and pulse is 76/min. A harsh crescendo-decrescendo systolic murmur is heard best at the right upper sternal border and radiates to both carotid arteries. Carotid pulses are weak and delayed. ECG shows left ventricular hypertrophy. Serum calcium is normal.',
 ask:'Which process most likely caused this patient\'s valve disease?',
 c:[
  ['Metastatic calcification from high serum calcium', 'Needs high serum calcium or phosphate, and affects normal tissue such as the kidneys and lungs.'],
  ['Myxomatous degeneration of the valve leaflets', 'Causes mitral valve prolapse, with a midsystolic click.'],
  ['Commissural fusion after group A streptococcal infection', 'Rheumatic heart disease fuses commissures, but it nearly always involves the mitral valve and shows up at a younger age.'],
  ['Destruction of the leaflets by bacterial vegetations', 'Endocarditis destroys leaflets and causes regurgitation, usually with fever.'],
  ['Dystrophic calcification of a trileaflet valve', 'Calcium deposits in injured tissue while serum calcium stays normal. This is the usual cause of aortic stenosis after about age 70.']
 ],
 a:4,
 x:'Exertional syncope and angina, a crescendo-decrescendo murmur radiating to the carotids, and weak, delayed carotid pulses point to aortic stenosis. In older adults the usual cause is age-related calcific disease: years of mechanical stress injure the cusps, lipid and inflammatory cells collect, and calcium deposits on the damaged tissue.',
 k:'Aortic stenosis in older adults comes from dystrophic calcification of a once-normal trileaflet valve. Look for syncope, angina and dyspnea on exertion, with weak, delayed carotid pulses.'
},
{
 id:'rn3', s:'Renal', d:'Physiology',
 q:'A 23-year-old man is brought to the emergency department with 1 day of nausea, vomiting and diffuse abdominal pain. He has had type 1 diabetes since age 10 and ran out of insulin 3 days ago. He is drowsy and breathing deeply and rapidly. Blood pressure is 96/60 mm Hg, pulse is 118/min and respirations are 30/min.',
 labs:[['Sodium','134 mEq/L'], ['Potassium','5.4 mEq/L'], ['Chloride','98 mEq/L'], ['Bicarbonate','10 mEq/L'], ['Glucose','520 mg/dL'], ['Arterial pH','7.21'], ['PaCO2','24 mm Hg']],
 ask:'Which best describes this patient\'s acid-base status?',
 c:[
  ['Anion gap metabolic acidosis with appropriate respiratory compensation', 'The measured PaCO2 of 24 falls in the expected range of 21 to 25.'],
  ['Anion gap metabolic acidosis with a second, respiratory acidosis', 'A second respiratory acidosis would leave PaCO2 above 25 mm Hg.'],
  ['Non-anion gap metabolic acidosis with appropriate respiratory compensation', 'The anion gap is 26, not normal.'],
  ['Primary respiratory alkalosis with metabolic compensation', 'The patient is acidemic, so the primary process can\'t be an alkalosis.'],
  ['Anion gap metabolic acidosis with a second, metabolic alkalosis', 'Vomiting can add a metabolic alkalosis, but the gap rose by 14 and bicarbonate fell by 14, so nothing is hiding.']
 ],
 a:0,
 x:'The pH and bicarbonate are both low, so the main problem is a metabolic acidosis. The anion gap is 134 − (98 + 10) = 26 mEq/L, from ketoacids in diabetic ketoacidosis. Winters formula gives the expected PaCO2: 1.5 × 10 + 8 = 23, give or take 2. The measured 24 mm Hg is in range, so breathing is compensating as expected.',
 k:'In a metabolic acidosis, expected PaCO2 = 1.5 × bicarbonate + 8 ± 2 (Winters formula). A measured PaCO2 outside that range means a second respiratory disorder.'
},
{
 id:'ne4', s:'Neurology', d:'Pharmacology',
 q:'A 46-year-old man has had numbness and burning in both feet for 3 weeks. Four months ago he had a positive interferon-gamma release assay at a work screening. His chest x-ray was normal and he started a 9-month course of a single oral drug. He drinks 4 or 5 beers a day. Pinprick and vibration sense are reduced in both feet up to the ankles, and ankle reflexes are absent.',
 ask:'The cofactor most likely depleted in this patient is needed for which reaction?',
 c:[
  ['Carboxylation of pyruvate to oxaloacetate', 'Needs biotin.'],
  ['Transamination of alanine to pyruvate', 'Transaminases such as ALT use pyridoxal phosphate, the active form of vitamin B6.'],
  ['Oxidative decarboxylation of pyruvate to acetyl-CoA', 'Needs thiamine (B1). Heavy drinking is a distractor here.'],
  ['Conversion of methylmalonyl-CoA to succinyl-CoA', 'Needs vitamin B12.'],
  ['Methylation of homocysteine to methionine', 'Needs vitamin B12 and folate. B12 deficiency causes neuropathy too, but the timing fits the drug.']
 ],
 a:1,
 x:'Nine months of a single drug for latent tuberculosis means isoniazid. Isoniazid binds pyridoxal and speeds its loss in urine, causing vitamin B6 deficiency and a stocking-pattern neuropathy. Pyridoxal phosphate is the cofactor for transaminases (ALT, AST), for ALA synthase in heme synthesis, and for making GABA, serotonin and the catecholamines.',
 k:'Isoniazid depletes vitamin B6 and causes peripheral neuropathy. Give pyridoxine with isoniazid, especially to people with alcohol use, diabetes, malnutrition, HIV or pregnancy.'
},
{
 id:'cv4', s:'Cardiovascular', d:'Pharmacology',
 q:'A 72-year-old woman comes to the clinic because of 2 weeks of intermittent palpitations and fatigue. She has hypertension and type 2 diabetes. Blood pressure is 138/84 mm Hg and pulse is about 110/min and irregularly irregular. The lungs are clear. Her rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"afib","seed":11}
 ],
 ask:'In addition to controlling her heart rate, which treatment is most important to prevent the most serious complication of this rhythm?',
 c:[
  ['Digoxin', 'Controls rate at rest but does nothing to prevent clots.'],
  ['Clopidogrel', 'Antiplatelet drugs are for arterial platelet-rich clots such as coronary stents, not the stasis clots of atrial fibrillation.'],
  ['Apixaban', 'Her CHA2DS2-VASc score is 4 (age 65–74, female sex, hypertension and diabetes). Atrial fibrillation lets blood stagnate in the left atrial appendage, and the clots that form can travel to the brain. A direct oral anticoagulant greatly lowers stroke risk.'],
  ['Amiodarone', 'A rhythm-control drug. It does not remove the need for anticoagulation.'],
  ['Aspirin alone', 'Antiplatelet therapy alone prevents far fewer strokes in atrial fibrillation than anticoagulation and still causes bleeding.']
 ],
 a:2,
 x:'The strip shows an irregularly irregular rhythm with no P waves and a wavy baseline: atrial fibrillation. Rate control relieves symptoms, but the main threat is a stroke from a left atrial thrombus. Risk is estimated with CHA2DS2-VASc (heart failure, hypertension, age 75 or older counts double, diabetes, prior stroke counts double, vascular disease, age 65–74, female sex).',
 k:'Atrial fibrillation causes stasis in the left atrial appendage. Anticoagulate patients with an elevated CHA2DS2-VASc score to prevent embolic stroke.'
},
{
 id:'cv5', s:'Cardiovascular', d:'Physiology',
 q:'A 68-year-old man has had two episodes of lightheadedness this week, one of which caused him to fall. He takes no medications. Pulse is 48/min and blood pressure is 124/70 mm Hg. His rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"mobitz2","rate":72}
 ],
 ask:'Where is the conduction block most likely located, and what is the best management?',
 c:[
  ['AV node; stop a beta-blocker', 'He takes no AV nodal blocking drugs, and the pattern is not nodal.'],
  ['Accessory pathway; catheter ablation', 'An accessory pathway shortens the PR interval and makes a delta wave; it does not drop beats.'],
  ['AV node; observe, since it is usually benign', 'That describes Mobitz type I (Wenckebach), where the PR interval lengthens before a dropped beat.'],
  ['Below the AV node in the His-Purkinje system; permanent pacemaker', 'The PR interval stays the same before the dropped beat and the QRS is wide, so the block is infranodal. It can progress suddenly to complete heart block.'],
  ['Sinoatrial node; atropine only', 'A sinus pause would drop the P wave as well. Here the P wave is present but not conducted.']
 ],
 a:3,
 x:'The strip shows P waves at a regular rate, a constant PR interval in conducted beats, and some P waves with no QRS after them: second-degree AV block, Mobitz type II. The wide QRS points to disease in the His-Purkinje system. Atropine works on the AV node and helps little here.',
 k:'Mobitz II: constant PR, then a sudden dropped QRS. The block is below the AV node, can progress to complete heart block, and needs a pacemaker.'
},
{
 id:'cv6', s:'Cardiovascular', d:'Pathology',
 q:'A 58-year-old man with diabetes has crushing substernal chest pain and nausea that began 40 minutes ago. Blood pressure is 92/60 mm Hg and pulse is 54/min. The jugular venous pressure is raised and the lungs are clear. ST elevation is present in leads II, III and aVF, and lead II is shown.',
 ex:[
  {"t":"ecg","rhythm":"stemi","rate":56}
 ],
 ask:'Which artery is most likely occluded?',
 c:[
  ['Left anterior descending artery', 'Causes ST elevation in V1–V4 (anterior wall).'],
  ['Left circumflex artery', 'Causes lateral changes in I, aVL, V5 and V6.'],
  ['Left main coronary artery', 'Usually causes widespread ST depression with ST elevation in aVR, and is often catastrophic.'],
  ['Posterior descending artery from the left circumflex', 'In left-dominant circulation this is possible, but it would not explain the right ventricular signs and nodal bradycardia as well.'],
  ['Right coronary artery', 'Supplies the inferior wall in most people, and the SA and AV nodes. That explains the bradycardia, and right ventricular involvement explains low blood pressure with high neck veins and clear lungs.']
 ],
 a:4,
 x:'ST elevation in II, III and aVF means an inferior infarction, usually from the right coronary artery. The RCA also supplies the AV node in most people (bradycardia, AV block) and the right ventricle. Right ventricular infarction causes hypotension with raised neck veins and clear lungs; such patients depend on preload, so nitrates can drop pressure sharply.',
 k:'Inferior ST elevation (II, III, aVF) means right coronary artery occlusion. Watch for bradycardia and right ventricular infarction, and avoid nitrates when the right ventricle is involved.'
},
{
 id:'cv7', s:'Cardiovascular', d:'Physiology',
 q:'A 66-year-old man on dialysis for end-stage kidney disease missed two sessions. He feels weak. Blood pressure is 150/90 mm Hg and pulse is 70/min. Serum potassium is 7.1 mEq/L. His rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"peakedT","rate":70}
 ],
 ask:'Which treatment acts first to protect his heart?',
 c:[
  ['Intravenous calcium gluconate', 'Raises the threshold potential of cardiac cells, restoring the gap between resting and threshold potentials. It works within minutes but does not lower potassium.'],
  ['Urgent hemodialysis', 'Removes potassium definitively but takes time to arrange.'],
  ['Intravenous insulin with glucose', 'Shifts potassium into cells within 15–30 minutes, but does not directly stabilize the membrane.'],
  ['Inhaled albuterol', 'Shifts potassium into cells through β2 receptors, also slower than calcium.'],
  ['Sodium polystyrene sulfonate', 'Removes potassium through the gut over hours.']
 ],
 a:0,
 x:'Tall, narrow, peaked T waves are an early ECG sign of hyperkalemia. As potassium rises further the P wave flattens, the QRS widens and a sine-wave pattern can lead to ventricular fibrillation. Calcium is given first to stabilize the myocardium, then insulin with glucose and albuterol to shift potassium into cells, then dialysis or binders to remove it.',
 k:'Hyperkalemia with ECG changes: give IV calcium first to stabilize cardiac membranes, then shift potassium into cells, then remove it.'
},
{
 id:'cv8', s:'Cardiovascular', d:'Pharmacology',
 q:'A 24-year-old man has had episodes of a racing heartbeat since his teens. Between episodes he feels well. Pulse is 72/min. His resting rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"wpw","rate":70}
 ],
 ask:'If he develops atrial fibrillation, which drug should be avoided?',
 c:[
  ['Procainamide', 'Slows conduction in the accessory pathway, so it is a preferred drug for pre-excited atrial fibrillation.'],
  ['Verapamil', 'Blocking the AV node sends more atrial impulses down the accessory pathway, which can cause a very fast ventricular rate and ventricular fibrillation.'],
  ['Catheter ablation of the pathway', 'The definitive treatment.'],
  ['Synchronized cardioversion', 'Appropriate if he is unstable.'],
  ['Ibutilide', 'A class III drug that can be used for pre-excited atrial fibrillation.']
 ],
 a:1,
 x:'A short PR interval and a slurred upstroke of the QRS (delta wave) show ventricular pre-excitation through an accessory pathway (bundle of Kent): Wolff-Parkinson-White pattern. The pathway has no decremental conduction like the AV node does. AV nodal blockers (adenosine, calcium channel blockers, beta-blockers, digoxin) must be avoided in pre-excited atrial fibrillation.',
 k:'Wolff-Parkinson-White: short PR, delta wave. In atrial fibrillation, avoid AV nodal blockers; use procainamide or cardioversion.'
},
{
 id:'cv9', s:'Cardiovascular', d:'Pharmacology',
 q:'A 52-year-old woman fainted at home. She recently started a new medication. Serum potassium is 3.4 mEq/L and magnesium is 1.4 mEq/L. Her rhythm strip between episodes is shown, and a monitor later captures the second strip.',
 ex:[
  {"t":"ecg","rhythm":"longqt","rate":62,"title":"Strip 1, between episodes (lead II)"},
  {"t":"ecg","rhythm":"torsades","title":"Strip 2, during an episode (lead II)"}
 ],
 ask:'Which newly started drug most likely caused this?',
 c:[
  ['Amlodipine', 'A dihydropyridine calcium channel blocker; it does not prolong the QT interval.'],
  ['Metformin', 'Not associated with QT prolongation.'],
  ['Azithromycin', 'Macrolides block cardiac potassium (IKr) channels, which lengthens repolarization and the QT interval. Low potassium and magnesium add to the risk of torsades de pointes.'],
  ['Levothyroxine', 'Can cause tachycardia or atrial fibrillation, not QT prolongation.'],
  ['Lisinopril', 'Tends to raise potassium and does not prolong QT.']
 ],
 a:2,
 x:'Strip 1 shows a long QT interval; strip 2 shows polymorphic ventricular tachycardia twisting around the baseline, torsades de pointes. Drugs that block IKr include class IA and III antiarrhythmics, macrolides, fluoroquinolones, antipsychotics such as haloperidol, methadone, ondansetron and some antidepressants. Treat with IV magnesium sulfate.',
 k:'QT-prolonging drugs (antiarrhythmics, macrolides, fluoroquinolones, antipsychotics, methadone, ondansetron) plus low potassium or magnesium can trigger torsades de pointes. Treat with IV magnesium.'
},
{
 id:'cv10', s:'Cardiovascular', d:'Physiology',
 q:'A researcher records left ventricular pressure-volume loops in a patient before and after a heart condition develops over several years.',
 ex:[
  {"t":"line","title":"Left ventricular pressure-volume loops","x":{"label":"Left ventricular volume (mL)","min":0,"max":200,"step":25},"y":{"label":"Left ventricular pressure (mm Hg)","min":0,"max":240,"step":40},"series":[{"name":"Before","pts":[[50,6],[70,7],[100,9],[120,10],[120,80],[115,118],[100,124],[80,120],[55,100],[50,90],[50,6]]},{"name":"After","dash":true,"pts":[[55,10],[80,12],[105,15],[120,18],[120,110],[115,200],[100,215],[80,205],[62,180],[55,160],[55,10]]}]}
 ],
 ask:'Which condition most likely explains the change?',
 c:[
  ['Aortic regurgitation', 'Would greatly enlarge end-diastolic volume and remove the isovolumetric relaxation phase.'],
  ['Dilated cardiomyopathy', 'The loop shifts right with a larger volume and a smaller stroke volume, not a taller loop.'],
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
 q:'A 17-year-old basketball player collapses during a game and is resuscitated. His father died suddenly at age 35. On examination a harsh systolic murmur along the left sternal border gets louder when he stands up from squatting and softer with handgrip.',
 ask:'Which finding is most likely on cardiac biopsy?',
 c:[
  ['Lymphocytic infiltrate with myocyte necrosis', 'Viral myocarditis, usually after a viral illness.'],
  ['Granulomas with giant cells', 'Sarcoid or giant cell myocarditis.'],
  ['Amyloid deposits', 'Restrictive cardiomyopathy in older adults.'],
  ['Fibrofatty replacement of the right ventricle', 'Arrhythmogenic right ventricular cardiomyopathy, which does not cause this murmur.'],
  ['Myofiber disarray with interstitial fibrosis', 'Hypertrophic cardiomyopathy: disorganized, hypertrophied myocytes, usually from autosomal dominant mutations in sarcomere proteins such as β-myosin heavy chain or myosin-binding protein C.']
 ],
 a:4,
 x:'Standing lowers venous return, so the left ventricle is smaller and the outflow tract narrows more against the thickened septum; the murmur grows louder. Handgrip raises afterload, keeps the ventricle fuller and softens the murmur. Hypertrophic cardiomyopathy is the classic cause of sudden cardiac death in young athletes.',
 k:'Hypertrophic cardiomyopathy: autosomal dominant sarcomere mutations, myofiber disarray, and an outflow murmur that gets louder with less preload (standing, Valsalva).'
},
{
 id:'cv12', s:'Cardiovascular', d:'Physiology',
 q:'A 71-year-old woman with a history of rheumatic fever has 3 days of palpitations. Pulse is 150/min and regular. Her rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"flutter","ratio":2}
 ],
 ask:'Where does the abnormal circuit driving this rhythm most commonly run?',
 c:[
  ['Around the tricuspid annulus in the right atrium', 'Typical atrial flutter is a macro-reentrant loop in the right atrium through the cavotricuspid isthmus, which is the target of ablation.'],
  ['Through an accessory pathway', 'Causes AV reentrant tachycardia, without flutter waves.'],
  ['Around the pulmonary veins in the left atrium', 'The usual trigger site for atrial fibrillation.'],
  ['In the ventricular septum', 'Ventricular tachycardia makes wide QRS complexes.'],
  ['Within the AV node', 'AV nodal reentry causes a narrow-complex tachycardia with hidden P waves, not sawtooth waves.']
 ],
 a:0,
 x:'Sawtooth flutter waves at about 300/min with 2:1 conduction give a regular ventricular rate near 150/min. Typical flutter is a counterclockwise reentrant circuit in the right atrium that passes through the isthmus between the tricuspid valve and inferior vena cava.',
 k:'Atrial flutter: sawtooth waves near 300/min, often 2:1 conduction (rate about 150). The circuit runs through the right atrial cavotricuspid isthmus.'
},
{
 id:'cv13', s:'Cardiovascular', d:'Pathology',
 q:'A 45-year-old man who hikes in Connecticut has fatigue and lightheadedness. Three weeks ago he had an expanding red rash with central clearing on his thigh. Pulse is 38/min. His rhythm strip is shown.',
 ex:[
  {"t":"ecg","rhythm":"av3"}
 ],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Corynebacterium diphtheriae', 'Its toxin can cause myocarditis, with a pharyngeal pseudomembrane.'],
  ['Borrelia burgdorferi', 'Lyme disease. Erythema migrans is followed weeks later by early disseminated disease, which can cause AV block, facial nerve palsy and meningitis.'],
  ['Coxsackievirus B', 'Causes myocarditis after a viral illness, without this rash.'],
  ['Trypanosoma cruzi', 'Chagas disease causes cardiomyopathy and conduction disease, but in people from Latin America.'],
  ['Rickettsia rickettsii', 'Rocky Mountain spotted fever: rash starting on the wrists and ankles, not a single expanding ring.']
 ],
 a:1,
 x:'P waves and QRS complexes march at their own rates with no relationship: third-degree (complete) AV block with a slow, wide escape rhythm. After erythema migrans in a tick-endemic area, this points to Lyme carditis, which usually resolves with IV ceftriaxone and sometimes a temporary pacemaker.',
 k:'Lyme carditis can cause any degree of AV block, including complete heart block, weeks after erythema migrans.'
},
{
 id:'rs3', s:'Respiratory', d:'Physiology',
 q:'A 26-year-old woman has episodes of wheezing and chest tightness, worse at night and after running in cold air. Between episodes her examination is normal. Her flow-volume loop during a symptomatic visit is shown with a normal loop for comparison.',
 ex:[
  {"t":"line","title":"Flow-volume loops","x":{"label":"Volume exhaled from total lung capacity (L)","min":0,"max":6,"step":1},"y":{"label":"Flow (L/s)","min":-6,"max":10,"step":2},"series":[{"name":"Normal","pts":[[0,0],[0.3,8],[0.7,9],[1.5,7.5],[2.5,5.5],[3.5,3.2],[4.5,1],[4.8,0],[4.5,-3.5],[3.5,-5],[2.4,-5.2],[1.2,-4.6],[0.3,-2.5],[0,0]]},{"name":"Patient","dash":true,"pts":[[0.6,0],[0.8,5],[1.1,5.4],[1.6,3.6],[2.2,2.2],[3,1.1],[3.6,0.4],[3.8,0],[3.6,-3.2],[2.8,-4.6],[2,-4.8],[1.2,-4.2],[0.7,-2],[0.6,0]]}]}
 ],
 ask:'Which set of changes is most consistent with her loop?',
 c:[
  ['Normal FEV1/FVC, decreased total lung capacity', 'Restriction: the loop is narrow but tall with a normal shape.'],
  ['Increased FEV1/FVC with decreased compliance', 'Seen with pulmonary fibrosis.'],
  ['Decreased FEV1/FVC, increased residual volume', 'Obstruction: low peak flow, a scooped-out expiratory limb and air trapping that shifts the loop toward higher lung volumes.'],
  ['Flattened inspiratory limb only', 'A variable extrathoracic obstruction such as vocal cord paralysis.'],
  ['Flattened inspiratory and expiratory limbs', 'A fixed upper airway obstruction such as tracheal stenosis.']
 ],
 a:2,
 x:'The patient loop has a low peak flow and a concave expiratory limb as small airways narrow during forced expiration. It starts and ends at higher lung volumes because air is trapped. Asthma is a reversible obstruction: FEV1 improves by at least 12% after a bronchodilator.',
 k:'Obstructive disease: low FEV1/FVC, a scooped expiratory flow-volume curve, and air trapping (high residual volume).'
},
{
 id:'rs4', s:'Respiratory', d:'Physiology',
 q:'A 61-year-old woman has sudden shortness of breath and pleuritic chest pain 5 days after a hip replacement. Respirations are 28/min and pulse is 112/min. She is breathing room air at sea level.',
 labs:[['Arterial pH','7.48'], ['PaCO2','32 mm Hg'], ['PaO2','62 mm Hg']],
 ask:'What is her alveolar-arterial (A-a) oxygen gradient? (Assume FiO2 0.21, barometric pressure 760 mm Hg, water vapor 47 mm Hg and respiratory quotient 0.8.)',
 c:[
  ['About 150 mm Hg', 'This is the inspired oxygen pressure, not the gradient.'],
  ['About 88 mm Hg', 'Results from forgetting to subtract PaCO2/0.8.'],
  ['About 10 mm Hg', 'A normal value for a young adult; her gradient is much wider.'],
  ['About 48 mm Hg', 'PAO2 = 0.21 × (760 − 47) − 32/0.8 = 150 − 40 = 110 mm Hg. A-a gradient = 110 − 62 = 48 mm Hg.'],
  ['About 20 mm Hg', 'Roughly normal for her age; the calculation gives far more.']
 ],
 a:3,
 x:'A raised A-a gradient means oxygen is not getting from alveoli into blood normally, as with V/Q mismatch, shunt or diffusion problems. In pulmonary embolism, blocked arteries create dead space and divert flow to other regions, causing V/Q mismatch. Hypoxemia drives hyperventilation, producing respiratory alkalosis.',
 k:'A-a gradient = [FiO2 × (Patm − 47) − PaCO2/0.8] − PaO2. It is raised by V/Q mismatch (such as pulmonary embolism), shunt and diffusion defects, and normal in hypoventilation and high altitude.'
},
{
 id:'rs5', s:'Respiratory', d:'Physiology',
 q:'A family is found confused in a house heated by a faulty furnace in winter. The mother has a headache and is drowsy. Pulse oximetry reads 99%. Her arterial PaO2 is 98 mm Hg. A researcher compares the oxygen-hemoglobin dissociation curve of her blood with a normal curve.',
 ex:[
  {"t":"line","title":"Oxygen content of blood vs PO2","x":{"label":"PO2 (mm Hg)","min":0,"max":100,"step":20},"y":{"label":"Oxygen content (mL O2/dL)","min":0,"max":22,"step":4},"series":[{"name":"Normal blood","pts":[[0,0],[10,3],[20,7],[27,10],[35,13],[40,15],[50,17],[60,18.4],[80,19.4],[100,19.8]]},{"name":"Patient","dash":true,"pts":[[0,0],[5,3],[10,6],[15,7.8],[20,8.6],[30,9.4],[40,9.7],[60,9.9],[100,10]]}]}
 ],
 ask:'Which best explains the patient curve?',
 c:[
  ['Increased 2,3-bisphosphoglycerate', 'Shifts the curve right, helping oxygen release.'],
  ['Methemoglobinemia from nitrates', 'Also shifts left and lowers content, but pulse oximetry tends to read about 85% and the blood is chocolate-colored.'],
  ['Cyanide inhibiting cytochrome oxidase', 'Blocks oxygen use in mitochondria; the dissociation curve is normal and venous blood stays highly oxygenated.'],
  ['Lower hemoglobin concentration from anemia', 'Anemia lowers maximum content but does not shift the curve left.'],
  ['Carbon monoxide bound to hemoglobin', 'CO occupies binding sites, lowering oxygen content, and keeps the remaining sites holding oxygen more tightly (left shift), so less is released in tissues. PaO2 and the standard pulse oximeter stay normal.']
 ],
 a:4,
 x:'The patient curve reaches only half the normal oxygen content and is shifted to the left. Carbon monoxide binds hemoglobin about 240 times more avidly than oxygen. A standard pulse oximeter cannot tell carboxyhemoglobin from oxyhemoglobin; co-oximetry is needed. Treat with 100% oxygen, or hyperbaric oxygen if severe.',
 k:'Carbon monoxide lowers oxygen content and shifts the dissociation curve left, while PaO2 and standard pulse oximetry stay normal.'
},
{
 id:'rs6', s:'Respiratory', d:'Pathology',
 q:'A 34-year-old Black woman has 2 months of dry cough, fatigue and tender red nodules on both shins. Chest x-ray shows bilateral hilar lymphadenopathy. Serum calcium is 11.3 mg/dL and PTH is low.',
 ask:'A transbronchial biopsy is most likely to show which finding?',
 c:[
  ['Noncaseating granulomas', 'Sarcoidosis. Activated macrophages in granulomas express 1α-hydroxylase, making calcitriol and raising calcium, which suppresses PTH.'],
  ['Ferruginous bodies', 'Asbestosis, with lower-lobe fibrosis and pleural plaques.'],
  ['Small round blue cells', 'Small cell carcinoma, a central mass in a smoker.'],
  ['Eosinophils with Charcot-Leyden crystals', 'Asthma or eosinophilic lung disease.'],
  ['Caseating granulomas with acid-fast bacilli', 'Tuberculosis. Its granulomas have central caseous necrosis.']
 ],
 a:0,
 x:'Bilateral hilar lymphadenopathy, erythema nodosum and hypercalcemia in a young Black woman are classic for sarcoidosis. Other features include uveitis, a raised ACE level and restrictive lung disease. Many cases resolve; steroids are used for organ-threatening disease.',
 k:'Sarcoidosis: noncaseating granulomas, bilateral hilar lymphadenopathy, erythema nodosum, and hypercalcemia from granuloma 1α-hydroxylase making calcitriol.'
},
{
 id:'rs7', s:'Respiratory', d:'Pathology',
 q:'A 63-year-old man with a 45 pack-year smoking history has 1 month of confusion and nausea. He appears euvolemic. A chest CT shows a large central mass near the hilum.',
 labs:[['Serum sodium','121 mEq/L'], ['Serum osmolality','255 mOsm/kg'], ['Urine osmolality','610 mOsm/kg'], ['Urine sodium','58 mEq/L']],
 ask:'A biopsy of the mass is most likely to show which features?',
 c:[
  ['Glands with mucin and TTF-1 staining', 'Adenocarcinoma, usually peripheral and the most common lung cancer in nonsmokers.'],
  ['Small cells with scant cytoplasm and neuroendocrine markers such as chromogranin', 'Small cell carcinoma, which can secrete ADH (SIADH) or ACTH and cause Lambert-Eaton syndrome.'],
  ['Uniform cells in nests with salt-and-pepper chromatin', 'Bronchial carcinoid, in younger patients, sometimes causing flushing and diarrhea.'],
  ['Keratin pearls and intercellular bridges', 'Squamous cell carcinoma, also central in smokers, but it makes PTH-related peptide (hypercalcemia), not ADH.'],
  ['Large pleomorphic cells without differentiation', 'Large cell carcinoma, peripheral, sometimes producing hCG.']
 ],
 a:1,
 x:'Low serum sodium and osmolality with inappropriately concentrated urine and high urine sodium in a euvolemic patient is SIADH. In a heavy smoker with a central mass, the source is small cell carcinoma, a neuroendocrine tumor of Kulchitsky cells.',
 k:'Small cell lung cancer: central, smokers, neuroendocrine markers, and paraneoplastic SIADH, ACTH (Cushing) or Lambert-Eaton syndrome.'
},
{
 id:'rs8', s:'Respiratory', d:'Genetics',
 q:'A 3-year-old boy has had repeated pneumonias and bulky, greasy stools. He is below the 5th percentile for weight. Sweat chloride is 82 mmol/L.',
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
 q:'A 42-year-old man who has never smoked has worsening shortness of breath. His brother had liver cirrhosis in his 30s. Chest imaging shows hyperinflation with loss of lung tissue that is worst in the lower lobes.',
 ask:'Which mechanism best explains his lung disease?',
 c:[
  ['Collagen deposition in the interstitium', 'Pulmonary fibrosis, a restrictive pattern.'],
  ['Thickened bronchial walls with eosinophils', 'Asthma, which is reversible and episodic.'],
  ['Mucous gland hyperplasia from irritants', 'Chronic bronchitis, a productive cough in smokers.'],
  ['Unopposed neutrophil elastase destroying alveolar walls', 'α1-antitrypsin deficiency. Without this protease inhibitor, elastase breaks down elastin throughout the acinus, causing panacinar emphysema in the lower lobes at a young age.'],
  ['Permanent bronchial dilation after infection', 'Bronchiectasis, with large volumes of foul sputum.']
 ],
 a:3,
 x:'Misfolded α1-antitrypsin (PiZZ) builds up in hepatocytes, causing PAS-positive globules and cirrhosis, and too little reaches the lungs to block elastase. Smoking speeds the damage. Smoking-related emphysema, in contrast, is centriacinar and worst in the upper lobes.',
 k:'α1-antitrypsin deficiency: panacinar emphysema of the lower lobes in young adults plus liver disease from retained misfolded protein.'
},
{
 id:'rs10', s:'Respiratory', d:'Physiology',
 q:'A healthy 30-year-old climber flies from sea level to a city at 4,000 m and spends 3 weeks there.',
 ask:'Which change is expected after 3 weeks compared with the first hour after arrival?',
 c:[
  ['Lower minute ventilation', 'Ventilation keeps rising over the first days (ventilatory acclimatization) as the kidneys correct the alkalosis that was holding it back.'],
  ['Lower red cell 2,3-BPG', '2,3-BPG rises, helping oxygen unload.'],
  ['Lower hematocrit', 'Erythropoietin from the kidney raises hematocrit over weeks.'],
  ['Higher arterial pH', 'pH is highest right after arrival, from hyperventilation. Over days the kidneys excrete bicarbonate, so pH falls back toward normal.'],
  ['Higher pulmonary artery pressure', 'Hypoxic vasoconstriction of pulmonary arteries raises pulmonary pressure, which persists and can cause right ventricular hypertrophy.']
 ],
 a:4,
 x:'Low inspired oxygen drives peripheral chemoreceptors and ventilation, causing respiratory alkalosis. Acclimatization brings renal bicarbonate loss (pH falls toward normal), more 2,3-BPG, more erythropoietin and red cells, more capillaries and mitochondria. Hypoxic pulmonary vasoconstriction is sustained, so pulmonary artery pressure stays high.',
 k:'High altitude: hyperventilation and respiratory alkalosis, renal bicarbonate loss, more 2,3-BPG and red cells, and sustained hypoxic pulmonary vasoconstriction.'
},
{
 id:'rs11', s:'Respiratory', d:'Pathology',
 q:'A baby is born at 29 weeks by emergency cesarean delivery. Within an hour she has grunting, nasal flaring and retractions. Chest x-ray shows diffuse ground-glass opacities with air bronchograms.',
 ask:'Which treatment given to the mother 48 hours before delivery would most likely have reduced this risk?',
 c:[
  ['Betamethasone', 'Antenatal corticosteroids speed type II pneumocyte maturation and surfactant production.'],
  ['Thyroxine', 'Not used to promote lung maturation.'],
  ['Magnesium sulfate', 'Given before early preterm birth to protect the fetal brain, not the lungs.'],
  ['Indomethacin', 'A tocolytic that can close the fetal ductus arteriosus.'],
  ['Insulin', 'Maternal diabetes delays surfactant production; insulin given to the mother does not cross the placenta.']
 ],
 a:0,
 x:'Neonatal respiratory distress syndrome comes from too little surfactant (dipalmitoylphosphatidylcholine) from type II pneumocytes. Without it, surface tension collapses alveoli at the end of expiration. Risk is higher with prematurity, maternal diabetes (fetal insulin suppresses surfactant) and cesarean delivery without labor. A lecithin-sphingomyelin ratio below 1.5 in amniotic fluid predicts it.',
 k:'Neonatal respiratory distress syndrome: surfactant deficiency in premature infants. Antenatal steroids speed lung maturity.'
},
{
 id:'rs12', s:'Respiratory', d:'Pathology',
 q:'A 68-year-old retired shipyard pipe fitter has progressive breathlessness. Chest CT shows lower-lobe interstitial fibrosis and calcified plaques on the diaphragmatic pleura.',
 ask:'Which tumor is he at greatest risk of developing?',
 c:[
  ['Malignant mesothelioma', 'Strongly linked to asbestos, but rarer than lung carcinoma even in exposed workers.'],
  ['Bronchogenic carcinoma', 'Lung cancer is the most common cancer in asbestos-exposed people, and smoking multiplies the risk.'],
  ['Nasopharyngeal carcinoma', 'Linked to Epstein-Barr virus.'],
  ['Hepatic angiosarcoma', 'Linked to vinyl chloride and arsenic.'],
  ['Bladder urothelial carcinoma', 'Linked to aromatic amines and smoking.']
 ],
 a:1,
 x:'Asbestosis causes lower-lobe fibrosis and calcified pleural plaques; biopsy may show ferruginous (asbestos) bodies, golden-brown rods with a beaded look. Mesothelioma is the tumor most specific to asbestos, but bronchogenic carcinoma is more common.',
 k:'Asbestos exposure: lower-lobe fibrosis and pleural plaques. Lung carcinoma is the most common resulting cancer; mesothelioma is the most specific.'
},
{
 id:'rs13', s:'Respiratory', d:'Physiology',
 q:'A 24-year-old man is stabbed in the right chest. He is short of breath. Blood pressure is 78/50 mm Hg and pulse is 136/min. Breath sounds are absent on the right, the right chest is hyperresonant, the trachea is shifted to the left and the neck veins are distended.',
 ask:'Which mechanism best explains his low blood pressure?',
 c:[
  ['Loss of blood volume from a lacerated lung', 'Hemorrhage would flatten the neck veins.'],
  ['Vagal reflex from pain', 'Would cause bradycardia, not tachycardia.'],
  ['Rising intrathoracic pressure compressing the great veins and lowering venous return', 'Tension pneumothorax: a one-way valve lets air into the pleural space on each breath. Pressure builds, shifts the mediastinum and kinks and compresses the venae cavae, so preload and cardiac output fall.'],
  ['Pericardial blood compressing the ventricles', 'Cardiac tamponade also causes hypotension and distended neck veins, but breath sounds would be present and the trachea midline.'],
  ['Septic vasodilation', 'Too soon after injury and does not explain the chest findings.']
 ],
 a:2,
 x:'Absent breath sounds, hyperresonance and tracheal deviation away from the injured side, with shock and distended neck veins, are tension pneumothorax. Treat right away with needle decompression and then a chest tube, without waiting for imaging.',
 k:'Tension pneumothorax: tracheal shift away, hyperresonance, absent breath sounds and obstructive shock from reduced venous return. Decompress immediately.'
},
{
 id:'rs14', s:'Respiratory', d:'Microbiology',
 q:'A 58-year-old man who smokes has 3 days of high fever, dry cough, watery diarrhea and confusion. He recently stayed in a hotel with a large hot tub. Serum sodium is 128 mEq/L. Sputum Gram stain shows many neutrophils but few organisms.',
 ask:'Which test is best to confirm the most likely cause?',
 c:[
  ['Cold agglutinin titer', 'Suggests Mycoplasma, usually milder walking pneumonia in young people.'],
  ['Growth on blood agar', 'Legionella needs buffered charcoal yeast extract agar with cysteine and iron.'],
  ['Acid-fast stain of sputum', 'For tuberculosis.'],
  ['Urine antigen test', 'Legionella pneumophila: an intracellular gram-negative rod spread by aerosolized water. The urine antigen detects serogroup 1, the most common.'],
  ['India ink stain of sputum', 'Detects Cryptococcus.']
 ],
 a:3,
 x:'Pneumonia with high fever, diarrhea, confusion and hyponatremia after exposure to water systems suggests Legionnaires disease. It stains poorly on Gram stain (silver stain shows it). Treat with a macrolide such as azithromycin or a fluoroquinolone.',
 k:'Legionella: pneumonia with diarrhea, confusion and hyponatremia after contaminated water aerosols. Urine antigen; grows on charcoal yeast extract agar.'
},
{
 id:'rs15', s:'Respiratory', d:'Physiology',
 q:'In a physiology experiment, a healthy volunteer lies supine and then stands. Ventilation and blood flow are measured from the base to the apex of the lung while upright.',
 ask:'Compared with the base, which is true at the apex of the upright lung?',
 c:[
  ['Higher blood flow per unit volume', 'Gravity sends more blood to the base.'],
  ['Lower alveolar PO2', 'A high V/Q makes alveolar PO2 higher at the apex.'],
  ['Higher alveolar PCO2', 'PCO2 is lower at the apex.'],
  ['Higher ventilation per unit volume', 'Basal alveoli are smaller and on a steeper part of the compliance curve, so they are ventilated more.'],
  ['Higher ventilation-perfusion ratio', 'Both fall toward the apex, but blood flow falls more, so V/Q is highest at the apex (about 3) and lowest at the base (about 0.6).']
 ],
 a:4,
 x:'Because the apex is ventilated well relative to its blood flow, alveolar gas there has a higher PO2 and lower PCO2. That oxygen-rich environment is one reason reactivated tuberculosis favors the apices.',
 k:'In the upright lung, ventilation and perfusion both rise toward the base, but perfusion rises more, so V/Q is highest at the apex.'
},
{
 id:'rs16', s:'Respiratory', d:'Pathology',
 q:'A 52-year-old woman who has never smoked has a cough. Imaging shows a 3-cm mass in the periphery of the left upper lobe. Biopsy shows malignant glands that make mucin and stain for TTF-1. Molecular testing finds a deletion in exon 19 of a receptor tyrosine kinase gene.',
 ask:'Which targeted drug is most appropriate?',
 c:[
  ['Osimertinib', 'An EGFR tyrosine kinase inhibitor. EGFR mutations are common in lung adenocarcinoma, especially in nonsmokers and women.'],
  ['Trastuzumab', 'Targets HER2, used mainly in breast and gastric cancer.'],
  ['Vemurafenib', 'Targets BRAF V600E, as in melanoma.'],
  ['Rituximab', 'An anti-CD20 antibody for B-cell lymphomas.'],
  ['Imatinib', 'Targets BCR-ABL and c-KIT.']
 ],
 a:0,
 x:'Adenocarcinoma is the most common lung cancer overall and in people who never smoked; it is usually peripheral. Testing for driver mutations (EGFR, ALK, ROS1, KRAS, BRAF) guides therapy. ALK rearrangements respond to drugs such as alectinib.',
 k:'Lung adenocarcinoma: peripheral, most common in nonsmokers, TTF-1 and mucin positive. EGFR mutations respond to EGFR tyrosine kinase inhibitors.'
},
{
 id:'rs17', s:'Respiratory', d:'Pathology',
 q:'A 48-year-old man is admitted with severe acute pancreatitis. On day 2 he becomes severely short of breath. PaO2 is 58 mm Hg on 60% oxygen. Chest x-ray shows bilateral opacities. Echocardiography shows normal left ventricular function.',
 ask:'Which finding would most likely be seen in his lungs at this stage?',
 c:[
  ['Neutrophils filling one lobe', 'Lobar pneumonia.'],
  ['Hyaline membranes lining the alveoli', 'Acute respiratory distress syndrome. Endothelial and epithelial injury lets protein-rich fluid leak in, and fibrin and necrotic cells form hyaline membranes.'],
  ['Thickened arterioles with plexiform lesions', 'Pulmonary arterial hypertension.'],
  ['Hemosiderin-laden macrophages', 'Seen in chronic left heart failure.'],
  ['Collapsed alveoli from a plugged bronchus', 'Atelectasis from mucus.']
 ],
 a:1,
 x:'ARDS is acute hypoxemic respiratory failure with bilateral opacities not explained by heart failure. Triggers include sepsis, pneumonia, aspiration, pancreatitis and trauma. Neutrophils release proteases and free radicals that damage the alveolar-capillary membrane (diffuse alveolar damage). Low tidal volume ventilation improves survival.',
 k:'ARDS: diffuse alveolar damage with hyaline membranes and protein-rich edema after injuries such as sepsis or pancreatitis, with normal heart function.'
},
{
 id:'ms3', s:'Musculoskeletal', d:'Pathology',
 q:'A 56-year-old man wakes at night with severe pain in his right big toe. The joint is red, hot and swollen. He drinks 6 beers a day and started a new blood pressure pill 2 weeks ago.',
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
 q:'A 74-year-old woman with hyperparathyroidism has a hot, swollen right knee. An x-ray shows a thin line of calcium in the knee cartilage. Synovial fluid shows rhomboid crystals that are blue when parallel to the compensator axis.',
 ask:'Which crystal is most likely present?',
 c:[
  ['Basic calcium phosphate', 'Causes calcific tendinitis; not birefringent on routine microscopy.'],
  ['Calcium oxalate', 'Seen in kidney stones and ethylene glycol poisoning.'],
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
 q:'A 45-year-old woman has had painful swelling of the small joints of both hands for 4 months, with 2 hours of morning stiffness. The second and third MCP joints and the wrists are swollen and tender. The distal interphalangeal joints are spared. Anti-cyclic citrullinated peptide antibodies are positive.',
 ask:'Which structure drives the joint destruction in her disease?',
 c:[
  ['Urate tophi', 'Chronic gout.'],
  ['Enthesitis at tendon insertions', 'Seronegative spondyloarthritis.'],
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
 q:'A 24-year-old man has 1 year of low back pain and stiffness that is worse in the morning and improves with exercise. He once had a painful red eye with light sensitivity.',
 ex:[
  {"t":"record","title":"Clinic chart","sections":[{"h":"Examination","rows":[["Modified Schober test","2 cm increase (normal at least 5 cm)"],["Chest expansion","2 cm (normal at least 5 cm)"],["Sacroiliac joints","Tender on both sides"]]},{"h":"Results","rows":[["Pelvic x-ray","Erosions and sclerosis of both sacroiliac joints"],["ESR","38 mm/h"],["Rheumatoid factor","Negative"]]}]}
 ],
 ask:'Which gene is most strongly associated with his disease?',
 c:[
  ['HLA-B27', 'Ankylosing spondylitis and the other seronegative spondyloarthritides (reactive, psoriatic and inflammatory bowel disease arthritis).'],
  ['HLA-DR3', 'Type 1 diabetes, SLE, Graves disease.'],
  ['HLA-B51', 'Behçet disease.'],
  ['HLA-DQ2', 'Celiac disease.'],
  ['HLA-DR4', 'Rheumatoid arthritis.']
 ],
 a:0,
 x:'Inflammatory back pain in a young man (better with activity, worse with rest), limited spinal motion, bilateral sacroiliitis and anterior uveitis are ankylosing spondylitis. Late changes include a fused "bamboo spine". NSAIDs are first-line, then TNF or IL-17 inhibitors.',
 k:'Ankylosing spondylitis: HLA-B27, inflammatory back pain, bilateral sacroiliitis, reduced spinal mobility and anterior uveitis.'
},
{
 id:'ms7', s:'Musculoskeletal', d:'Genetics',
 q:'A 5-year-old boy walks on his toes and falls often. To stand up from the floor he pushes on his thighs with his hands. His calves are large and firm. Serum creatine kinase is 15,000 U/L. His maternal uncle used a wheelchair by age 12.',
 ask:'Which mutation is most likely?',
 c:[
  ['An in-frame deletion in the dystrophin gene', 'Becker dystrophy: a shorter but partly working protein, milder and later onset.'],
  ['A frameshift deletion in the dystrophin gene', 'Duchenne muscular dystrophy. Frameshift deletions produce no functional dystrophin, which links the cytoskeleton to the extracellular matrix, so fibers tear and are replaced by fat and fibrous tissue (pseudohypertrophy).'],
  ['A CTG repeat expansion in DMPK', 'Myotonic dystrophy: grip that cannot release, cataracts, frontal balding.'],
  ['A GAA repeat in frataxin', 'Friedreich ataxia.'],
  ['Deletion of SMN1', 'Spinal muscular atrophy: a floppy infant with tongue fasciculations and normal CK.']
 ],
 a:1,
 x:'Using the hands to climb up the legs (Gowers sign) shows proximal weakness. Duchenne is X-linked recessive, so it affects boys and passes through carrier mothers. Dilated cardiomyopathy and respiratory failure are common causes of death.',
 k:'Duchenne muscular dystrophy: X-linked frameshift deletion in dystrophin, Gowers sign, calf pseudohypertrophy and very high CK.'
},
{
 id:'ms8', s:'Musculoskeletal', d:'Immunology',
 q:'A 31-year-old woman has drooping eyelids and double vision that get worse through the day. Chewing a steak tires her jaw. Repeated nerve stimulation in an experiment-style test is shown.',
 ex:[
  {"t":"bar","title":"Compound muscle action potential amplitude with repeated nerve stimulation at 3 per second","cats":["1st","2nd","3rd","4th","5th"],"series":[{"name":"Patient","vals":[100,82,70,64,62]}],"y":{"label":"Amplitude (% of first response)","min":0,"max":120,"step":20},"x":{"label":"Stimulus"}}
 ],
 ask:'What is the target of the antibodies causing her disease?',
 c:[
  ['Acetylcholinesterase', 'Blocking the enzyme would increase, not decrease, acetylcholine signaling.'],
  ['Presynaptic voltage-gated calcium channels', 'Lambert-Eaton syndrome: strength improves with repeated use and the response increases with fast stimulation.'],
  ['Postsynaptic nicotinic acetylcholine receptors', 'Myasthenia gravis. Fewer working receptors mean that, as acetylcholine release falls with repeated stimuli, more endplates fail to reach threshold, so the response decreases.'],
  ['Synaptobrevin', 'The target of botulinum toxin, not antibodies.'],
  ['Myelin of peripheral nerves', 'Guillain-Barré syndrome: ascending weakness and lost reflexes.']
 ],
 a:2,
 x:'Fatigable weakness of eye, bulbar and limb muscles with a decrementing response to repeated stimulation is myasthenia gravis. Many patients have a thymoma or thymic hyperplasia. Treat with pyridostigmine, immunosuppression and sometimes thymectomy.',
 k:'Myasthenia gravis: antibodies to postsynaptic nicotinic ACh receptors, fatigable ptosis and diplopia, and a decremental response on repetitive stimulation.'
},
{
 id:'ms9', s:'Musculoskeletal', d:'Pathology',
 q:'A 15-year-old boy has 2 months of deep pain above his left knee that wakes him at night. An x-ray of the distal femur shows a destructive lesion in the metaphysis with a sunburst pattern and lifting of the periosteum.',
 ask:'Which condition increases the risk of this tumor?',
 c:[
  ['Multiple hereditary exostoses', 'Raises the risk of chondrosarcoma.'],
  ['Long-term steroid use', 'Causes avascular necrosis and osteoporosis.'],
  ['EWS-FLI1 translocation', 'The t(11;22) of Ewing sarcoma, which arises in the diaphysis with onion-skin layering.'],
  ['Hereditary retinoblastoma', 'Germline RB1 mutation raises the risk of osteosarcoma. Paget disease of bone and prior radiation are other risk factors.'],
  ['Neurofibromatosis type 2', 'Associated with schwannomas and meningiomas.']
 ],
 a:3,
 x:'Osteosarcoma is the most common primary bone cancer in teenagers. It occurs in the metaphysis of long bones near the knee, and lifts the periosteum (Codman triangle) with a sunburst pattern of new bone. Tumor cells make osteoid.',
 k:'Osteosarcoma: teenagers, metaphysis near the knee, Codman triangle and sunburst pattern. Risks include hereditary retinoblastoma, Li-Fraumeni, Paget disease and radiation.'
},
{
 id:'ms10', s:'Musculoskeletal', d:'Pathology',
 q:'A 70-year-old man has bone pain in his pelvis and says his hats no longer fit. He has some hearing loss.',
 labs:[['Calcium','9.6 mg/dL'], ['Phosphorus','3.7 mg/dL'], ['Alkaline phosphatase','610 U/L'], ['PTH','42 pg/mL']],
 ask:'Bone biopsy would most likely show which feature?',
 c:[
  ['Brown tumors with osteoclasts and hemorrhage', 'Hyperparathyroidism, with high calcium and PTH.'],
  ['Thin trabeculae with otherwise normal mineralization', 'Osteoporosis, with normal labs.'],
  ['Sheets of plasma cells', 'Multiple myeloma, with hypercalcemia and normal alkaline phosphatase.'],
  ['Wide unmineralized osteoid seams', 'Osteomalacia, with low calcium or phosphate.'],
  ['Mosaic pattern of lamellar bone with irregular cement lines', 'Paget disease of bone: cycles of overactive osteoclasts then disorganized osteoblast activity create thick but weak bone.']
 ],
 a:4,
 x:'Isolated high alkaline phosphatase with normal calcium, phosphate and PTH in an older adult with an enlarging skull and hearing loss (from nerve compression) points to Paget disease. Complications include high-output heart failure from bone arteriovenous shunts and osteosarcoma. Bisphosphonates are the treatment.',
 k:'Paget disease of bone: isolated high alkaline phosphatase, enlarging skull, hearing loss, and a mosaic bone pattern. Treat with bisphosphonates.'
},
{
 id:'ms11', s:'Musculoskeletal', d:'Anatomy',
 q:'A 38-year-old man falls off a ladder and fractures the middle of his right humeral shaft. He cannot extend his wrist or fingers, and he has numbness over the back of his hand between the thumb and index finger.',
 ask:'Which nerve is injured?',
 c:[
  ['Radial nerve', 'Runs in the radial groove along the mid-shaft of the humerus and supplies the wrist and finger extensors.'],
  ['Ulnar nerve', 'Claw hand, injured at the medial epicondyle.'],
  ['Axillary nerve', 'Injured in surgical neck fractures or shoulder dislocation; weak deltoid.'],
  ['Median nerve', 'Weak thumb opposition and lateral finger flexion, injured in supracondylar fractures.'],
  ['Musculocutaneous nerve', 'Weak elbow flexion and numbness of the lateral forearm.']
 ],
 a:0,
 x:'Wrist drop with numbness over the first dorsal web space after a mid-shaft humeral fracture is radial nerve injury. Triceps is often spared because its branches leave above the groove.',
 k:'Mid-shaft humeral fracture injures the radial nerve: wrist drop and numbness of the dorsal first web space.'
},
{
 id:'ms12', s:'Musculoskeletal', d:'Immunology',
 q:'A 52-year-old woman has trouble climbing stairs and lifting her arms to brush her hair. She has a purple rash on her upper eyelids and scaly red bumps over her knuckles. Creatine kinase is 4,200 U/L.',
 ask:'Which cancer should be looked for in this patient?',
 c:[
  ['Thymoma', 'Associated with myasthenia gravis.'],
  ['Ovarian cancer', 'Dermatomyositis is a paraneoplastic syndrome in some adults, most often with ovarian, lung, stomach and colon cancers, so age-appropriate cancer screening is done.'],
  ['Pheochromocytoma', 'Linked to MEN 2.'],
  ['Renal cell carcinoma', 'Linked to polycythemia and hypercalcemia.'],
  ['Small cell lung cancer only', 'Linked to Lambert-Eaton syndrome; dermatomyositis has a broader list.']
 ],
 a:1,
 x:'Heliotrope rash and Gottron papules with symmetric proximal weakness and a high CK are dermatomyositis. Biopsy shows perimysial inflammation and perifascicular atrophy (CD4 T cells and complement against capillaries). Antibodies include anti-Jo-1 (with interstitial lung disease) and anti-Mi-2.',
 k:'Dermatomyositis: heliotrope rash, Gottron papules, proximal weakness, perifascicular atrophy. Screen for cancer, especially ovarian.'
},
{
 id:'ms13', s:'Musculoskeletal', d:'Pathology',
 q:'A 22-year-old man is found down after a night of heavy drinking and lies on the floor for many hours. His urine is dark, but microscopy shows no red cells.',
 labs:[['Creatine kinase','48,000 U/L'], ['Potassium','6.2 mEq/L'], ['Calcium','7.4 mg/dL'], ['Phosphorus','6.8 mg/dL'], ['Creatinine','2.4 mg/dL'], ['Urine dipstick','Large blood']],
 ask:'What most directly causes the kidney injury?',
 c:[
  ['Hemoglobin from intravascular hemolysis', 'Serum would be pink and CK normal.'],
  ['Uric acid crystals from tumor lysis', 'Seen after chemotherapy.'],
  ['Myoglobin precipitating in tubules and damaging tubular cells', 'Rhabdomyolysis. Myoglobin forms casts and its heme iron causes oxidative injury, worsened by low blood volume and acidic urine.'],
  ['Calcium oxalate crystals from ethylene glycol', 'Would cause an anion gap acidosis and envelope-shaped crystals.'],
  ['Immune complexes in the glomeruli', 'Glomerulonephritis would show red cells and casts in the urine.']
 ],
 a:2,
 x:'A positive dipstick for blood with no red cells means myoglobin or hemoglobin; the huge CK points to muscle breakdown. Injured muscle releases potassium and phosphate and binds calcium (early hypocalcemia). Treat with large volumes of IV fluid.',
 k:'Rhabdomyolysis: very high CK, dipstick blood without red cells, high potassium and phosphate, low calcium, and acute tubular injury from myoglobin. Give aggressive IV fluids.'
},
{
 id:'ms14', s:'Musculoskeletal', d:'Anatomy',
 q:'A 58-year-old house painter has pain on the outside of the right shoulder when lifting his arm. Pain is worst between 60 and 120 degrees of abduction, and he has trouble starting abduction from his side against resistance.',
 ask:'Which muscle is most likely injured?',
 c:[
  ['Subscapularis', 'Internally rotates.'],
  ['Deltoid', 'Abducts from 15 to 90 degrees; supplied by the axillary nerve.'],
  ['Teres minor', 'Externally rotates and adducts.'],
  ['Supraspinatus', 'Starts the first 15 degrees of abduction and is the rotator cuff muscle most often injured, impinged under the acromion.'],
  ['Infraspinatus', 'Externally rotates the arm.']
 ],
 a:3,
 x:'A painful arc and weak initiation of abduction suggest supraspinatus tendinopathy or tear from impingement, common in people who work overhead. The supraspinatus is supplied by the suprascapular nerve.',
 k:'Supraspinatus starts abduction (first 15 degrees) and is the rotator cuff muscle most often injured.'
},
{
 id:'sk1', s:'Skin', d:'Immunology',
 q:'A 52-year-old woman has painful sores in her mouth for 6 weeks and now has fragile blisters on her trunk that break easily and leave raw areas. Gently rubbing normal-looking skin makes the top layer slide off.',
 ask:'Direct immunofluorescence of a skin biopsy would most likely show which pattern?',
 c:[
  ['IgM in vessel walls', 'Seen in some vasculitis.'],
  ['IgG and C3 in a line along the basement membrane', 'Bullous pemphigoid: tense blisters, usually in older adults, sparing the mouth.'],
  ['Granular IgA at the tips of dermal papillae', 'Dermatitis herpetiformis, linked to celiac disease.'],
  ['No immunoglobulin deposits', 'Seen with non-immune blistering such as erythema multiforme.'],
  ['IgG in a net-like pattern around epidermal cells', 'Pemphigus vulgaris: antibodies against desmoglein 3 (and 1) separate keratinocytes from each other (acantholysis), making flaccid intraepidermal blisters.']
 ],
 a:4,
 x:'Mouth involvement, flaccid blisters and a positive Nikolsky sign are pemphigus vulgaris, a type II hypersensitivity. Biopsy shows a split just above the basal layer, with basal cells still attached like a row of tombstones.',
 k:'Pemphigus vulgaris: anti-desmoglein IgG, flaccid intraepidermal blisters with mouth involvement, Nikolsky sign, net-like immunofluorescence.'
},
{
 id:'sk2', s:'Skin', d:'Immunology',
 q:'An 81-year-old man in a nursing home has itchy, tense blisters filled with clear fluid on his thighs and lower abdomen. His mouth is not affected. Rubbing nearby skin does not separate it.',
 ask:'What does the autoantibody in his disease target?',
 c:[
  ['Hemidesmosome protein BP180 (type XVII collagen)', 'Bullous pemphigoid: antibodies at the dermal-epidermal junction activate complement and eosinophils, separating the whole epidermis to form a tense subepidermal blister.'],
  ['Type VII collagen', 'Epidermolysis bullosa acquisita.'],
  ['Double-stranded DNA', 'Systemic lupus erythematosus.'],
  ['Desmoglein 3', 'Pemphigus vulgaris, with fragile blisters and mouth sores.'],
  ['Tissue transglutaminase', 'Celiac disease and dermatitis herpetiformis.']
 ],
 a:0,
 x:'Bullous pemphigoid is the most common autoimmune blistering disease in older adults. Immunofluorescence shows linear IgG and C3 along the basement membrane. Blisters are tense because the whole epidermis forms the roof.',
 k:'Bullous pemphigoid: antibodies to hemidesmosomes (BP180, BP230), tense subepidermal blisters in older adults, little mouth involvement, linear basement membrane staining.'
},
{
 id:'sk3', s:'Skin', d:'Pathology',
 q:'A 33-year-old man has well-demarcated red plaques with silvery scale on his elbows, knees and scalp. Scraping a plaque causes pinpoint bleeding. His fingernails have small pits.',
 ask:'Which histologic finding is most expected?',
 c:[
  ['Spongiosis with eosinophils', 'Eczema or contact dermatitis.'],
  ['Thickened epidermis with parakeratosis and neutrophil collections in the stratum corneum', 'Psoriasis: rapid keratinocyte turnover keeps nuclei in the scale (parakeratosis), the granular layer thins, and neutrophils collect as Munro microabscesses.'],
  ['Atypical melanocytes in the dermis', 'Melanoma.'],
  ['Interface dermatitis with dead keratinocytes', 'Lichen planus or erythema multiforme.'],
  ['Acantholysis above the basal layer', 'Pemphigus vulgaris.']
 ],
 a:1,
 x:'Silvery-scaled plaques on extensor surfaces with nail pitting and bleeding points when scale is removed (Auspitz sign) are psoriasis. It is driven by Th17 and Th1 cytokines (IL-17, IL-23, TNF-α), which are targets for biologic drugs. Some patients develop psoriatic arthritis.',
 k:'Psoriasis: silvery plaques on extensor surfaces, nail pitting, epidermal thickening with parakeratosis and Munro microabscesses; IL-17 and IL-23 drive it.'
},
{
 id:'sk4', s:'Skin', d:'Pathology',
 q:'A 47-year-old fair-skinned man has a new mole on his back. It is 9 mm wide with irregular borders and several shades of brown and black. An excision is done.',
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
 q:'A 70-year-old retired farmer has a slowly growing, pearly bump with rolled edges and small dilated blood vessels on the side of his nose. It has started to bleed in the center.',
 ask:'How is this tumor most likely to behave?',
 c:[
  ['It arises from actinic keratosis and often metastasizes', 'Squamous cell carcinoma can arise from actinic keratosis; its metastatic rate is low but higher than basal cell.'],
  ['It often spreads early to lymph nodes', 'Typical of melanoma.'],
  ['It usually regresses on its own', 'Keratoacanthoma can regress.'],
  ['It invades locally but rarely spreads to distant sites', 'Basal cell carcinoma: the most common skin cancer. It can destroy nearby tissue but almost never metastasizes.'],
  ['It produces keratin pearls', 'A feature of squamous cell carcinoma.']
 ],
 a:3,
 x:'A pearly papule with rolled borders and telangiectasias on sun-exposed skin of the upper face is basal cell carcinoma. Histology shows nests of basaloid cells with peripheral palisading. Hedgehog pathway mutations (PTCH1) are common.',
 k:'Basal cell carcinoma: pearly papule with rolled edges and telangiectasias, palisading nests; invades locally, rarely metastasizes.'
},
{
 id:'sk6', s:'Skin', d:'Immunology',
 q:'A 29-year-old woman has an itchy, weeping rash in a sharp line around her wrist where she began wearing a new metal bracelet 3 days ago.',
 ask:'Which mechanism causes this reaction?',
 c:[
  ['Immune complexes in vessel walls', 'Type III hypersensitivity.'],
  ['IgE on mast cells releasing histamine within minutes', 'Type I hypersensitivity, like hives.'],
  ['IgG against skin cell surface proteins', 'Type II hypersensitivity.'],
  ['Direct toxic damage from the metal', 'An irritant reaction would not need prior sensitization or take days.'],
  ['Sensitized T cells releasing cytokines 48–72 hours after contact', 'Type IV (delayed) hypersensitivity: nickel acts as a hapten; Langerhans cells present it to T cells, which return on re-exposure.']
 ],
 a:4,
 x:'Allergic contact dermatitis to nickel, poison ivy (urushiol) or other agents is a type IV reaction, appearing 1–3 days after contact. Skin shows spongiosis (fluid between keratinocytes). Patch testing confirms the trigger.',
 k:'Allergic contact dermatitis (nickel, poison ivy) is a type IV delayed hypersensitivity mediated by T cells, appearing 48–72 hours after exposure.'
},
{
 id:'sk7', s:'Skin', d:'Microbiology',
 q:'A 22-year-old woman has target-shaped lesions with dusky centers on her palms, soles and forearms. A week ago she had a cold sore on her lip. She feels otherwise well and has no mouth sores.',
 ask:'What is the most likely trigger of her rash?',
 c:[
  ['Herpes simplex virus', 'The most common trigger of erythema multiforme, an immune reaction to the virus.'],
  ['Borrelia burgdorferi', 'Causes erythema migrans, a single expanding ring.'],
  ['Streptococcus pyogenes', 'Causes scarlet fever or erysipelas.'],
  ['Sulfonamide antibiotic', 'Drugs more often cause Stevens-Johnson syndrome, with mucosal involvement and skin peeling.'],
  ['Parvovirus B19', 'Causes a slapped-cheek rash.']
 ],
 a:0,
 x:'Erythema multiforme minor: targetoid lesions on the extremities, including palms and soles, after HSV infection (or Mycoplasma). Stevens-Johnson syndrome and toxic epidermal necrolysis are separate, drug-induced conditions with mucosal involvement and epidermal detachment.',
 k:'Erythema multiforme: target lesions on the extremities, most often triggered by herpes simplex virus.'
},
{
 id:'sk8', s:'Skin', d:'Pathology',
 q:'A 16-year-old girl with obesity has dark, velvety thickening of the skin on the back of her neck and in her armpits. Her menstrual periods are irregular.',
 ask:'Which finding is most likely on further testing?',
 c:[
  ['Positive ANA', 'Seen in lupus and other autoimmune diseases.'],
  ['High fasting insulin', 'Acanthosis nigricans in a young person usually reflects insulin resistance; high insulin activates IGF-1 receptors on keratinocytes and fibroblasts.'],
  ['Low TSH', 'Hyperthyroidism does not cause this.'],
  ['High serum iron', 'Hemochromatosis gives a bronze color.'],
  ['Low cortisol', 'Addison disease darkens skin creases and scars, without velvety thickening.']
 ],
 a:1,
 x:'Acanthosis nigricans is linked to obesity, type 2 diabetes and polycystic ovary syndrome. In an older adult with sudden widespread lesions, a hidden gastric adenocarcinoma should be considered.',
 k:'Acanthosis nigricans: velvety dark skin in folds, usually from insulin resistance; sudden onset in an older adult may signal visceral cancer.'
},
{
 id:'sk9', s:'Skin', d:'Immunology',
 q:'A 26-year-old man has intensely itchy small blisters grouped on his elbows, knees and buttocks. He also has bloating and loose stools. Biopsy shows neutrophils at the tips of the dermal papillae.',
 ask:'Which treatment will control both his rash and gut symptoms over time?',
 c:[
  ['Valacyclovir', 'The name sounds herpes-like, but no virus is involved.'],
  ['Topical antifungal cream', 'Not fungal.'],
  ['A gluten-free diet', 'Dermatitis herpetiformis is the skin form of celiac disease: IgA against transglutaminase deposits in the papillae. Removing gluten treats both.'],
  ['Oral prednisone', 'Not the main treatment.'],
  ['A lactose-free diet', 'Would ease secondary lactose intolerance but not the cause.']
 ],
 a:2,
 x:'Dapsone relieves the itch quickly, but a strict gluten-free diet is the long-term treatment. Celiac disease is associated with HLA-DQ2 and DQ8 and an increased risk of enteropathy-associated T-cell lymphoma.',
 k:'Dermatitis herpetiformis: itchy grouped vesicles on extensor surfaces, granular IgA in dermal papillae, linked to celiac disease. Treat with a gluten-free diet (and dapsone).'
},
{
 id:'sk10', s:'Skin', d:'Pathology',
 q:'A 66-year-old man who worked outdoors for decades has several rough, scaly, sandpaper-like patches on his forehead and the backs of his hands.',
 ask:'Which cancer can these lesions progress to?',
 c:[
  ['Kaposi sarcoma', 'Caused by HHV-8, mostly in immunosuppressed people.'],
  ['Melanoma', 'Arises from melanocytes.'],
  ['Basal cell carcinoma', 'Arises on its own, not from these lesions.'],
  ['Squamous cell carcinoma', 'Actinic keratoses are precancerous lesions with atypical keratinocytes; a small share progress to squamous cell carcinoma.'],
  ['Merkel cell carcinoma', 'A rare neuroendocrine skin cancer linked to polyomavirus.']
 ],
 a:3,
 x:'Actinic keratosis comes from UV damage (UVB causes pyrimidine dimers and TP53 mutations). Treat with cryotherapy or topical 5-fluorouracil. Squamous cell carcinoma is also linked to immunosuppression, arsenic and chronic wounds (Marjolin ulcer).',
 k:'Actinic keratosis: rough, scaly sun-damaged patches that can progress to squamous cell carcinoma.'
},
{
 id:'rp2', s:'Reproductive', d:'Physiology',
 q:'A 21-year-old woman with irregular periods every 2–3 months since menarche has acne and dark hair on her chin and lower abdomen. BMI is 33. Pelvic ultrasound shows enlarged ovaries with many small peripheral follicles.',
 ex:[
  {"t":"table","title":"Hormone results","head":["Test","Result","Reference"],"rows":[["LH","22 mIU/mL","2–15"],["FSH","6 mIU/mL","3–10"],["Total testosterone","78 ng/dL","15–70"],["Prolactin","12 ng/mL","under 25"],["17-hydroxyprogesterone","Normal",""],["TSH","2.1 µU/mL","0.4–4.0"]]}
 ],
 ask:'Which long-term risk is most increased if she does not ovulate for years?',
 c:[
  ['Cervical squamous cell carcinoma', 'Caused by HPV.'],
  ['Osteoporosis', 'Estrogen levels are normal or high in this condition, which protects bone.'],
  ['Ovarian germ cell tumor', 'Not linked to polycystic ovary syndrome.'],
  ['Breast fibroadenoma', 'Not linked to this condition.'],
  ['Endometrial carcinoma', 'Without ovulation there is no progesterone, so estrogen stimulates the endometrium unopposed, causing hyperplasia and raising cancer risk.']
 ],
 a:4,
 x:'Polycystic ovary syndrome: anovulation, androgen excess and polycystic ovaries, often with a high LH-to-FSH ratio and insulin resistance. Androgens are converted to estrone in fat. Treatment includes weight loss, combined oral contraceptives (protect the endometrium), metformin, and letrozole or clomiphene for fertility.',
 k:'Polycystic ovary syndrome: anovulation, hyperandrogenism, high LH-to-FSH ratio and insulin resistance. Unopposed estrogen raises endometrial cancer risk.'
},
{
 id:'rp3', s:'Reproductive', d:'Physiology',
 q:'Daily hormone levels are measured in a healthy 28-year-old woman with 28-day cycles. The graph shows one cycle, with day 1 as the first day of menstruation.',
 ex:[
  {"t":"line","title":"Serum hormones across one menstrual cycle (relative units)","x":{"label":"Day of cycle","min":1,"max":28,"step":3},"y":{"label":"Relative level","min":0,"max":10,"step":2},"series":[{"name":"Hormone P","pts":[[1,1.2],[4,1.6],[7,2.2],[10,3.6],[12,5.8],[13,4.6],[14,3],[16,2.4],[19,3.6],[22,4.6],[25,3.4],[28,1.3]]},{"name":"Hormone Q","dash":true,"pts":[[1,0.3],[10,0.3],[13,0.5],[15,1.5],[18,5.2],[21,8.4],[23,7.8],[26,3.4],[28,0.6]]},{"name":"Hormone R","pts":[[1,1.2],[10,1.4],[12,2.2],[13,8.8],[14,9.4],[15,4],[17,1.2],[28,1]]}],"marks":[{"x":21,"y":8.4,"label":"X"}]}
 ],
 ask:'Hormone Q peaks at point X. Which structure is the main source of hormone Q at that time?',
 c:[
  ['Corpus luteum', 'After ovulation the corpus luteum makes progesterone, which peaks about a week after ovulation (day 21).'],
  ['Placental syncytiotrophoblast', 'Makes hCG and later progesterone only in pregnancy.'],
  ['Granulosa cells of the dominant follicle', 'Make estradiol in the follicular phase (hormone P).'],
  ['Anterior pituitary gonadotrophs', 'Make LH (hormone R, which surges just before ovulation) and FSH.'],
  ['Adrenal cortex', 'Makes small amounts of sex steroids, without a cyclic peak.']
 ],
 a:0,
 x:'Hormone P is estradiol (rises with follicle growth, peaks just before ovulation, small second rise in the luteal phase). Hormone R is LH (surge on day 13–14 triggers ovulation). Hormone Q is progesterone from the corpus luteum, which keeps the endometrium secretory. Without hCG from a pregnancy, the corpus luteum regresses and progesterone falls, bringing menstruation.',
 k:'Progesterone from the corpus luteum peaks about 7 days after ovulation (day 21 of a 28-day cycle). Measuring it then confirms ovulation.'
},
{
 id:'rp4', s:'Reproductive', d:'Genetics',
 q:'A 16-year-old girl has not started menstruating. She is 142 cm tall (below the 3rd percentile), with a broad chest, widely spaced nipples and a low posterior hairline. Breast development has not begun. FSH is very high.',
 ask:'Which cardiovascular finding is she most likely to have?',
 c:[
  ['Mitral valve prolapse with aortic root dilation', 'Typical of Marfan syndrome.'],
  ['Bicuspid aortic valve or coarctation of the aorta', 'Turner syndrome (45,X) is linked to these left-sided defects; coarctation may show as stronger arm pulses than leg pulses.'],
  ['Tetralogy of Fallot', 'Associated with 22q11 deletion.'],
  ['Endocardial cushion defect', 'Down syndrome.'],
  ['Supravalvular aortic stenosis', 'Williams syndrome.']
 ],
 a:1,
 x:'Turner syndrome: short stature, lack of puberty from streak ovaries (high FSH and LH, low estrogen), webbed neck, lymphedema at birth and horseshoe kidney. Most commonly from nondisjunction in the father. Growth hormone and estrogen replacement are used.',
 k:'Turner syndrome (45,X): short stature, primary amenorrhea with high FSH, and bicuspid aortic valve or coarctation of the aorta.'
},
{
 id:'rp5', s:'Reproductive', d:'Genetics',
 q:'A 32-year-old man is evaluated because he and his wife have been unable to conceive for 2 years. He is tall with long legs, sparse body hair and mild breast enlargement. His testes are small and firm. Semen analysis shows no sperm.',
 ex:[
  {"t":"table","title":"Hormone results","head":["Test","Result","Reference"],"rows":[["Testosterone","180 ng/dL","300–1,000"],["LH","28 mIU/mL","2–9"],["FSH","45 mIU/mL","2–10"],["Inhibin B","Undetectable",""]]}
 ],
 ask:'Which karyotype is most likely?',
 c:[
  ['46,XX with SRY translocation', 'A male with a similar picture but usually short.'],
  ['47,XYY', 'Tall but with normal fertility and hormones.'],
  ['47,XXY', 'Klinefelter syndrome: seminiferous tubules scar, so inhibin falls and FSH rises; Leydig cells fail, so testosterone falls and LH rises.'],
  ['45,X', 'Turner syndrome, in phenotypic females.'],
  ['46,XY with a Y microdeletion', 'Causes low sperm count but normal hormones and body shape.']
 ],
 a:2,
 x:'Primary hypogonadism (high LH and FSH, low testosterone) with tall stature, gynecomastia and small firm testes is Klinefelter syndrome. Extra X chromosomes form Barr bodies. Risks include breast cancer, osteoporosis and some learning difficulties.',
 k:'Klinefelter syndrome (47,XXY): small firm testes, infertility, gynecomastia, tall stature; low testosterone with high LH and FSH.'
},
{
 id:'rp6', s:'Reproductive', d:'Pathology',
 q:'A 27-year-old man noticed a painless, firm lump in his left testis. It does not light up when a flashlight is held against the scrotum.',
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
 q:'A 24-year-old woman at 11 weeks of pregnancy has vaginal bleeding and severe nausea. Her uterus is the size expected at 16 weeks. Serum β-hCG is 250,000 mIU/mL. Ultrasound shows a "snowstorm" pattern with no fetus. The uterine contents are removed.',
 ask:'Which genetic finding is most likely in the tissue?',
 c:[
  ['46,XX with chromosomes from both parents', 'A normal female conceptus.'],
  ['69,XXY with chromosomes from both parents', 'A partial mole: two sperm fertilize one normal egg; some fetal parts are present.'],
  ['47,XX,+21', 'Down syndrome; not a mole.'],
  ['45,X', 'A common cause of miscarriage, not a molar pregnancy.'],
  ['46,XX with all chromosomes from the father', 'Complete hydatidiform mole: one sperm fertilizes an egg that lost its own nucleus, then duplicates. There is no fetal tissue and villi are swollen with diffuse trophoblast growth.']
 ],
 a:4,
 x:'Complete moles make very high hCG, which causes severe vomiting and can stimulate the TSH receptor (hyperthyroidism) and theca lutein cysts. After removal, hCG is followed to zero because complete moles carry a 15–20% risk of persistent disease and a small risk of choriocarcinoma.',
 k:'Complete hydatidiform mole: 46,XX all paternal, no fetus, very high hCG, snowstorm ultrasound. Follow hCG after evacuation.'
},
{
 id:'rp8', s:'Reproductive', d:'Pathology',
 q:'A 31-year-old woman at 34 weeks of her first pregnancy has a headache and swollen hands and face. Blood pressure is 164/108 mm Hg on two readings 4 hours apart. Urine protein-to-creatinine ratio is 0.9. Platelets are 92,000/mm³ and AST is 140 U/L.',
 ask:'What is the underlying cause of her condition?',
 c:[
  ['Abnormal remodeling of maternal spiral arteries by trophoblasts', 'Preeclampsia: shallow trophoblast invasion leaves narrow spiral arteries, the placenta becomes ischemic and releases antiangiogenic factors such as soluble FLT-1 that damage maternal endothelium.'],
  ['Pre-existing kidney disease', 'She would have had protein in the urine or high blood pressure earlier.'],
  ['Autoimmune destruction of platelets', 'Would not cause hypertension and liver injury.'],
  ['Cardiomyopathy of pregnancy', 'Causes heart failure, usually near or after delivery.'],
  ['Excess catecholamines from an adrenal tumor', 'Pheochromocytoma is rare and causes episodic symptoms.']
 ],
 a:0,
 x:'New hypertension after 20 weeks with proteinuria or organ damage is preeclampsia; with severe features (pressure 160/110 or more, low platelets, liver injury, headache) delivery is planned. HELLP (hemolysis, elevated liver enzymes, low platelets) may develop. Magnesium sulfate prevents seizures (eclampsia).',
 k:'Preeclampsia: abnormal spiral artery remodeling, placental ischemia and maternal endothelial injury. Give magnesium to prevent seizures; delivery is the cure.'
},
{
 id:'rp9', s:'Reproductive', d:'Pathology',
 q:'A 28-year-old woman has sudden severe lower abdominal pain and light vaginal bleeding. Her last period was 7 weeks ago. She had pelvic inflammatory disease 3 years ago. Blood pressure is 88/56 mm Hg and pulse is 124/min. β-hCG is 3,400 mIU/mL. Transvaginal ultrasound shows an empty uterus and free fluid in the pelvis.',
 ask:'What is the most likely site of the pregnancy?',
 c:[
  ['Ovary', 'A rare site.'],
  ['Ampulla of the fallopian tube', 'The most common site of ectopic pregnancy. Scarring from earlier infection slows the embryo, which implants in the tube and can rupture.'],
  ['Inside the uterus, too early to see', 'At an hCG of 3,400, an intrauterine pregnancy should be visible on transvaginal ultrasound.'],
  ['Cervix', 'A rare site.'],
  ['Abdominal cavity', 'Very rare.']
 ],
 a:1,
 x:'Pain, bleeding, a positive pregnancy test, an empty uterus and signs of bleeding into the abdomen point to a ruptured ectopic pregnancy, which needs urgent surgery. Risk factors include past pelvic inflammatory disease (Chlamydia), previous ectopic pregnancy, tubal surgery and IVF. A stable, unruptured ectopic can be treated with methotrexate.',
 k:'Ectopic pregnancy usually occurs in the ampulla of the fallopian tube. Pelvic inflammatory disease scarring is a major risk factor.'
},
{
 id:'rp10', s:'Reproductive', d:'Pathology',
 q:'A 30-year-old woman has severe cramping pain that starts a few days before each period, pain during intercourse and painful bowel movements during menses. She has been unable to conceive for 2 years. Laparoscopy shows dark brown cysts on both ovaries and "powder-burn" spots on the pelvic lining.',
 ask:'What is the most likely diagnosis?',
 c:[
  ['Ovarian serous cystadenoma', 'A clear, fluid-filled tumor, not cyclical pain.'],
  ['Adenomyosis', 'Endometrial tissue inside the uterine muscle, causing an enlarged, soft uterus.'],
  ['Endometriosis', 'Endometrial glands and stroma outside the uterus bleed cyclically. Ovarian "chocolate cysts" are endometriomas.'],
  ['Leiomyomas', 'Benign smooth muscle tumors causing heavy bleeding and an irregular uterus.'],
  ['Pelvic inflammatory disease', 'Fever and cervical motion tenderness, without chocolate cysts.']
 ],
 a:2,
 x:'Retrograde menstruation is the leading theory. Cyclic pain, painful intercourse and bowel symptoms, and infertility are typical. Treat with NSAIDs and hormonal suppression (continuous contraceptives, progestins, GnRH analogs) or surgery.',
 k:'Endometriosis: ectopic endometrial tissue causing cyclic pelvic pain, dyspareunia, infertility and ovarian chocolate cysts.'
},
{
 id:'rp11', s:'Reproductive', d:'Physiology',
 q:'A 16-year-old with a female appearance has never menstruated. Breasts are fully developed but pubic and armpit hair is sparse. The vagina ends blindly and no uterus is seen on ultrasound. Masses are felt in both inguinal canals.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["Karyotype","46,XY"],["Testosterone","Above the normal male range"],["LH","High"],["Estradiol","Normal female range"]]}
 ],
 ask:'What is the most likely cause?',
 c:[
  ['Müllerian agenesis', '46,XX with normal pubic hair and ovaries.'],
  ['21-hydroxylase deficiency', 'Virilizes 46,XX females.'],
  ['5α-reductase deficiency', 'Ambiguous genitalia at birth that virilize at puberty; no breast development.'],
  ['Androgen receptor defect', 'Androgen insensitivity: the testes make testosterone and anti-Müllerian hormone, so there is no uterus, but tissues cannot respond to androgens. Testosterone is converted to estrogen, causing breast development.'],
  ['Turner syndrome', '45,X, short stature and no breast development.']
 ],
 a:3,
 x:'Androgen insensitivity syndrome is X-linked. The undescended testes carry a risk of cancer and are removed after puberty.',
 k:'Androgen insensitivity (46,XY): female appearance with breasts, little body hair, blind vagina, no uterus, inguinal testes, and high testosterone.'
},
{
 id:'rp12', s:'Reproductive', d:'Pharmacology',
 q:'A 66-year-old man has to strain to start urinating, a weak stream and gets up three times a night to urinate. Rectal examination shows a smooth, rubbery, symmetrically enlarged prostate. PSA is mildly raised.',
 ask:'He is started on a drug that reduces prostate size over months by blocking conversion of testosterone. Which drug is it?',
 c:[
  ['Tamsulosin', 'An α1A blocker that relaxes prostate smooth muscle within days, without shrinking the gland.'],
  ['Flutamide', 'An androgen receptor blocker used in prostate cancer.'],
  ['Leuprolide', 'A GnRH agonist used for prostate cancer.'],
  ['Tadalafil', 'A PDE-5 inhibitor that helps urinary symptoms modestly.'],
  ['Finasteride', 'Inhibits 5α-reductase type 2, lowering dihydrotestosterone, the main driver of prostate growth. Also lowers PSA by about half.']
 ],
 a:4,
 x:'Benign prostatic hyperplasia arises in the transition zone around the urethra. Dihydrotestosterone drives growth of stromal and glandular cells. Combining an α1 blocker and a 5α-reductase inhibitor works better than either alone.',
 k:'BPH: transition-zone nodular growth driven by DHT. 5α-reductase inhibitors (finasteride) shrink the gland; α1 blockers (tamsulosin) relax smooth muscle.'
},
{
 id:'rp13', s:'Reproductive', d:'Pharmacology',
 q:'A 48-year-old woman has a 2.5-cm invasive ductal carcinoma of the breast. Testing shows it is estrogen receptor negative and progesterone receptor negative, and HER2 is amplified.',
 ask:'Which serious adverse effect should be monitored when treating with the targeted antibody for this tumor?',
 c:[
  ['Decline in left ventricular function', 'Trastuzumab blocks HER2 signaling that heart muscle cells use to survive stress, causing a usually reversible cardiomyopathy. Echocardiograms are done during treatment.'],
  ['Peripheral neuropathy', 'Linked to vincristine, taxanes and platinum drugs.'],
  ['Hyperglycemia', 'Not a typical effect of trastuzumab.'],
  ['Pulmonary fibrosis', 'Linked to bleomycin and busulfan.'],
  ['Hemorrhagic cystitis', 'Linked to cyclophosphamide and ifosfamide.']
 ],
 a:0,
 x:'HER2 (ERBB2) is a receptor tyrosine kinase; amplification predicts response to trastuzumab, a monoclonal antibody. Unlike anthracycline cardiotoxicity, trastuzumab cardiotoxicity is not dose-dependent and often recovers when the drug is stopped.',
 k:'HER2-positive breast cancer is treated with trastuzumab, which can cause reversible cardiomyopathy; monitor heart function.'
},
{
 id:'rp14', s:'Reproductive', d:'Microbiology',
 q:'A 38-year-old woman has bleeding after intercourse. She has not had cervical screening in 15 years. Biopsy of a cervical mass shows invasive squamous cell carcinoma.',
 ask:'Which viral proteins most directly drove this cancer?',
 c:[
  ['LMP-1 from Epstein-Barr virus', 'Linked to nasopharyngeal carcinoma and some lymphomas.'],
  ['E6 and E7 from HPV 16 or 18', 'E6 helps degrade p53 and E7 inactivates Rb, removing two key brakes on the cell cycle.'],
  ['Tax from HTLV-1', 'Linked to adult T-cell leukemia.'],
  ['HBx from hepatitis B virus', 'Linked to liver cancer.'],
  ['Large T antigen from polyomavirus', 'Linked to Merkel cell carcinoma.']
 ],
 a:1,
 x:'High-risk HPV infects the transformation zone of the cervix. Precancerous lesions (cervical intraepithelial neoplasia) are found by Pap smears and HPV testing and can be treated before cancer forms. The HPV vaccine prevents infection. Advanced cervical cancer can block the ureters and cause kidney failure.',
 k:'High-risk HPV (16, 18) causes cervical cancer: E6 inactivates p53 and E7 inactivates Rb. Screening and vaccination prevent it.'
},
{
 id:'rp15', s:'Reproductive', d:'Physiology',
 q:'A 17-year-old boy has not gone through puberty. He has no beard or body hair, small testes and a high-pitched voice. He cannot smell coffee or perfume.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["Testosterone","Low"],["LH","Low"],["FSH","Low"],["MRI of the brain","Olfactory bulbs not seen; pituitary normal"]]}
 ],
 ask:'Which process failed during his embryonic development?',
 c:[
  ['Descent of the testes', 'Cryptorchidism does not cause low LH and FSH or anosmia.'],
  ['SRY expression', 'Would cause a female appearance.'],
  ['Migration of GnRH neurons from the olfactory placode to the hypothalamus', 'Kallmann syndrome: GnRH neurons start in the nose area and travel with olfactory nerves; when migration fails, the patient lacks both smell and GnRH.'],
  ['Seminiferous tubule formation', 'Would cause primary hypogonadism with high LH and FSH.'],
  ['Development of the anterior pituitary from Rathke pouch', 'Would affect several pituitary hormones.']
 ],
 a:2,
 x:'Low testosterone with low LH and FSH is hypogonadotropic (secondary) hypogonadism. With anosmia, it is Kallmann syndrome, most often from KAL1 (ANOS1) mutations. Treatment is testosterone, or pulsatile GnRH or gonadotropins for fertility.',
 k:'Kallmann syndrome: failed migration of GnRH neurons with olfactory neurons, causing anosmia and hypogonadotropic hypogonadism (low LH, FSH and sex hormones).'
},
{
 id:'rp16', s:'Reproductive', d:'Physiology',
 q:'A 29-year-old woman had heavy bleeding and needed a large transfusion during delivery 3 months ago. Since then she has been unable to breastfeed and her periods have not returned. She feels tired and cold.',
 ask:'Which structure was damaged?',
 c:[
  ['Adrenal cortex', 'Would not explain failure of lactation.'],
  ['Ovaries', 'Would not explain lack of milk and fatigue.'],
  ['Posterior pituitary', 'Would cause diabetes insipidus, which is less common here.'],
  ['Anterior pituitary', 'Sheehan syndrome: the pituitary enlarges in pregnancy and, with severe blood loss, can infarct. Prolactin, gonadotropins, TSH and ACTH fall.'],
  ['Hypothalamus', 'Not typically injured by blood loss.']
 ],
 a:3,
 x:'Failure to lactate is often the first sign. Hypothyroidism explains feeling cold and tired, and loss of ACTH can cause adrenal insufficiency. Replace cortisol before thyroid hormone to avoid adrenal crisis.',
 k:'Sheehan syndrome: postpartum pituitary infarction after severe bleeding; failure to lactate and amenorrhea are early signs.'
},
{
 id:'rn4', s:'Renal', d:'Physiology',
 q:'In a renal physiology lab, a volunteer receives a steady infusion of inulin and para-aminohippuric acid (PAH). After an equilibration period, plasma and urine samples are collected.',
 ex:[
  {"t":"table","title":"Measurements","head":["Measurement","Value"],"rows":[["Urine flow","2 mL/min"],["Plasma inulin","1 mg/mL"],["Urine inulin","60 mg/mL"],["Plasma PAH","0.02 mg/mL"],["Urine PAH","6 mg/mL"],["Hematocrit","40%"]]}
 ],
 ask:'What is the filtration fraction?',
 c:[
  ['0.40', 'Would need a GFR of 240 mL/min.'],
  ['0.25', 'Results from dividing by renal blood flow incorrectly.'],
  ['0.10', 'Would need a renal plasma flow of 1,200 mL/min.'],
  ['0.12', 'Results from using renal blood flow (1,000 mL/min) instead of plasma flow.'],
  ['0.20', 'GFR = (60 × 2)/1 = 120 mL/min. Renal plasma flow = (6 × 2)/0.02 = 600 mL/min. Filtration fraction = 120/600 = 0.20.']
 ],
 a:4,
 x:'Inulin is filtered but neither reabsorbed nor secreted, so its clearance equals GFR. PAH is filtered and secreted so completely that its clearance estimates renal plasma flow. Renal blood flow = RPF/(1 − hematocrit) = 600/0.6 = 1,000 mL/min.',
 k:'Clearance = (urine concentration × urine flow)/plasma concentration. Inulin clearance is GFR, PAH clearance is renal plasma flow, and filtration fraction = GFR/RPF (normally about 20%).'
},
{
 id:'rn5', s:'Renal', d:'Immunology',
 q:'An 8-year-old boy has cola-colored urine and puffy eyes. Three weeks ago he had a sore throat. Blood pressure is 138/90 mm Hg.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["Urinalysis","Red cell casts, 2+ protein"],["Serum C3","Low"],["Anti-streptolysin O and anti-DNase B","Raised"],["Creatinine","1.1 mg/dL"]]}
 ],
 ask:'Which finding is expected on electron microscopy of a kidney biopsy?',
 c:[
  ['Subepithelial immune complex "humps"', 'Poststreptococcal glomerulonephritis: immune complexes deposit on the outer side of the basement membrane and activate complement.'],
  ['Mesangial IgA deposits', 'IgA nephropathy, with blood in the urine during or within days of an infection.'],
  ['Effacement of podocyte foot processes only', 'Minimal change disease, a nephrotic syndrome without red cell casts.'],
  ['Linear IgG along the basement membrane', 'Anti-GBM disease, often with lung bleeding.'],
  ['Splitting of the basement membrane', 'Alport syndrome, with hearing loss and eye problems.']
 ],
 a:0,
 x:'Nephritic syndrome (blood and red cell casts, hypertension, edema, mild proteinuria) 2–4 weeks after a group A streptococcal throat or skin infection is poststreptococcal glomerulonephritis, a type III hypersensitivity. Light microscopy shows enlarged, hypercellular glomeruli. Most children recover fully.',
 k:'Poststreptococcal glomerulonephritis: nephritic syndrome weeks after strep infection, low C3, and subepithelial humps on electron microscopy.'
},
{
 id:'rn6', s:'Renal', d:'Pharmacology',
 q:'A 68-year-old man with hypertension that is hard to control has a bruit over his upper abdomen. He is started on lisinopril. Two weeks later his serum creatinine has risen from 1.1 to 2.0 mg/dL.',
 ask:'What best explains the rise in creatinine?',
 c:[
  ['Tubular necrosis from drug toxicity', 'ACE inhibitors are not directly toxic to tubules.'],
  ['Loss of angiotensin II constriction of the efferent arterioles', 'With bilateral renal artery stenosis, GFR depends on angiotensin II squeezing the efferent arteriole to keep glomerular pressure up. Blocking it lowers GFR.'],
  ['Constriction of the afferent arterioles', 'ACE inhibitors do not do this; NSAIDs reduce afferent dilation.'],
  ['Bladder outlet obstruction', 'Unrelated to the new drug.'],
  ['Allergic interstitial nephritis', 'Would cause fever, rash and eosinophils in the urine.']
 ],
 a:1,
 x:'Renal artery stenosis (atherosclerotic in older adults, fibromuscular dysplasia in younger women) lowers kidney perfusion and activates renin. ACE inhibitors and ARBs can cause acute kidney injury when both kidneys are affected.',
 k:'In bilateral renal artery stenosis, ACE inhibitors or ARBs can sharply lower GFR by removing angiotensin II constriction of efferent arterioles.'
},
{
 id:'rn7', s:'Renal', d:'Physiology',
 q:'A 35-year-old woman with Sjögren syndrome has kidney stones. Urine pH is 6.5 even after an acid load.',
 labs:[['Sodium','138 mEq/L'], ['Potassium','2.9 mEq/L'], ['Chloride','114 mEq/L'], ['Bicarbonate','15 mEq/L'], ['Arterial pH','7.30']],
 ask:'Which nephron segment is defective?',
 c:[
  ['Thick ascending limb Na-K-2Cl cotransport', 'Bartter syndrome, which causes metabolic alkalosis.'],
  ['Distal convoluted tubule Na-Cl cotransport', 'Gitelman syndrome, also an alkalosis.'],
  ['α-intercalated cells of the collecting duct secreting H+', 'Type 1 (distal) RTA: the kidney cannot acidify urine, so urine pH stays above 5.5, potassium is wasted and calcium phosphate stones form.'],
  ['Aldosterone action in principal cells', 'Type 4 RTA, with high potassium.'],
  ['Proximal tubule bicarbonate reabsorption', 'Type 2 RTA: urine can still be acidified below 5.5 once serum bicarbonate falls.']
 ],
 a:2,
 x:'The anion gap is 138 − (114 + 15) = 9: a normal anion gap (hyperchloremic) acidosis. Distal RTA is linked to autoimmune diseases such as Sjögren and lupus, amphotericin B and obstructive uropathy. Alkaline urine and high urine calcium favor calcium phosphate stones.',
 k:'Type 1 (distal) RTA: normal anion gap acidosis, urine pH above 5.5, hypokalemia and calcium phosphate stones. Associated with Sjögren syndrome and amphotericin B.'
},
{
 id:'rn8', s:'Renal', d:'Genetics',
 q:'A 38-year-old man has flank pain and blood in his urine. Blood pressure is 158/96 mm Hg. Both kidneys are large and lumpy on examination. His mother needed dialysis at age 55 and his uncle died of a brain hemorrhage.',
 ask:'Which other finding is most likely in this patient?',
 c:[
  ['Retinal hemangioblastomas', 'Von Hippel-Lindau disease.'],
  ['Hearing loss', 'Alport syndrome.'],
  ['Pancreatic insufficiency', 'Cystic fibrosis.'],
  ['Liver cysts', 'Autosomal dominant polycystic kidney disease (PKD1 or PKD2) often causes liver cysts. Other associations are berry aneurysms and mitral valve prolapse.'],
  ['Angiomyolipomas with seizures', 'Tuberous sclerosis.']
 ],
 a:3,
 x:'Enlarged kidneys with many cysts, hypertension (from renin), blood in the urine and a family history of kidney failure and brain hemorrhage point to ADPKD. Polycystin defects alter ciliary signaling. Tolvaptan slows cyst growth.',
 k:'ADPKD: bilateral enlarged cystic kidneys, hypertension, liver cysts, berry aneurysms and mitral valve prolapse.'
},
{
 id:'en3', s:'Endocrine', d:'Physiology',
 q:'A 44-year-old woman has high blood pressure despite three drugs. She has muscle weakness and cramps.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result","Reference"],"rows":[["Potassium","2.8 mEq/L","3.5–5.0"],["Bicarbonate","31 mEq/L","22–28"],["Sodium","143 mEq/L","136–146"],["Plasma aldosterone","34 ng/dL","under 15"],["Plasma renin activity","Suppressed",""]]}
 ],
 ask:'Which finding is expected?',
 c:[
  ['Hyponatremia', 'Sodium is normal or high.'],
  ['High plasma renin', 'Renin is suppressed in primary disease; high renin suggests renal artery stenosis.'],
  ['Marked peripheral edema', 'Escape from sodium retention (aldosterone escape) prevents edema.'],
  ['Low urine potassium', 'Potassium is wasted in the urine.'],
  ['Hypertension that improves with spironolactone', 'Blocking mineralocorticoid receptors corrects the potassium and lowers pressure. Primary hyperaldosteronism (Conn syndrome) is often from an adrenal adenoma or bilateral hyperplasia.']
 ],
 a:4,
 x:'High aldosterone with low renin means the adrenal is making aldosterone on its own. Aldosterone increases ENaC and potassium and hydrogen secretion, causing hypertension, hypokalemia and metabolic alkalosis. An adenoma is removed; bilateral hyperplasia is treated with spironolactone or eplerenone.',
 k:'Primary hyperaldosteronism: hypertension, hypokalemia, metabolic alkalosis, high aldosterone with suppressed renin, no edema.'
},
{
 id:'en4', s:'Endocrine', d:'Physiology',
 q:'A 39-year-old woman has gained weight around her abdomen, with purple stretch marks, easy bruising and high blood pressure. She takes no medications. Tests are done in steps.',
 ex:[
  {"t":"table","title":"Test results","head":["Test","Result"],"rows":[["24-hour urine free cortisol","3 times the upper limit of normal"],["Plasma ACTH","High"],["Low-dose dexamethasone suppression","Cortisol not suppressed"],["High-dose dexamethasone suppression","Cortisol suppressed by more than 50%"]]}
 ],
 ask:'What is the most likely source of excess cortisol?',
 c:[
  ['Pituitary corticotroph adenoma', 'Cushing disease. ACTH is high and still partly responds to negative feedback, so high-dose dexamethasone suppresses it.'],
  ['Adrenal carcinoma', 'ACTH would be low; often with androgen excess.'],
  ['Exogenous glucocorticoid use', 'ACTH would be low, and she takes no medications.'],
  ['Small cell lung cancer making ACTH', 'Ectopic ACTH is high but does not suppress with high-dose dexamethasone.'],
  ['Adrenal adenoma', 'ACTH would be low.']
 ],
 a:0,
 x:'Confirm hypercortisolism (urine cortisol, late-night salivary cortisol or low-dose dexamethasone test), then check ACTH. High ACTH means a pituitary or ectopic source; the high-dose test or pituitary MRI and petrosal sinus sampling separates them.',
 k:'Cushing disease (pituitary ACTH adenoma): high ACTH that suppresses with high-dose dexamethasone. Ectopic ACTH does not suppress; adrenal sources have low ACTH.'
},
{
 id:'en5', s:'Endocrine', d:'Pathology',
 q:'A 41-year-old woman has episodes of pounding headache, sweating and palpitations. During one episode her blood pressure is 220/124 mm Hg. Plasma free metanephrines are high. A 4-cm adrenal mass is found.',
 ask:'Before surgery, which drug should be started first?',
 c:[
  ['Hydrochlorothiazide', 'Does not address catecholamine excess.'],
  ['Phenoxybenzamine', 'An irreversible α-blocker given 1–2 weeks before surgery to control blood pressure; β-blockers are added afterward if needed.'],
  ['Propranolol', 'Starting a β-blocker first leaves α1 receptors unopposed, which can cause severe hypertension.'],
  ['Octreotide', 'For carcinoid and acromegaly.'],
  ['Spironolactone', 'For aldosterone excess.']
 ],
 a:1,
 x:'Pheochromocytoma is a catecholamine-secreting tumor of adrenal medulla chromaffin cells. It is linked to MEN 2A and 2B, von Hippel-Lindau disease and neurofibromatosis type 1. Histology shows nests of cells (zellballen) staining for chromogranin.',
 k:'Pheochromocytoma: episodic headache, sweating, palpitations and hypertension with high metanephrines. Give an α-blocker (phenoxybenzamine) before any β-blocker.'
},
{
 id:'en6', s:'Endocrine', d:'Genetics',
 q:'A 34-year-old man has a hard thyroid nodule. Fine-needle aspiration shows cells in an amyloid background that stain for calcitonin. His father had a thyroid cancer and an adrenal tumor.',
 ask:'Which gene is most likely mutated?',
 c:[
  ['VHL', 'Von Hippel-Lindau: hemangioblastomas, renal cell carcinoma, pheochromocytoma.'],
  ['BRAF', 'Papillary thyroid carcinoma.'],
  ['RET', 'MEN 2: medullary thyroid carcinoma, pheochromocytoma, and either hyperparathyroidism (2A) or mucosal neuromas with a marfanoid build (2B). Family members are tested, and carriers have the thyroid removed early.'],
  ['MEN1 (menin)', 'MEN 1: parathyroid, pituitary and pancreatic tumors.'],
  ['APC', 'Familial adenomatous polyposis.']
 ],
 a:2,
 x:'Medullary thyroid carcinoma arises from parafollicular C cells, which make calcitonin. Its stroma contains amyloid made from calcitonin. RET is a receptor tyrosine kinase proto-oncogene.',
 k:'Medullary thyroid carcinoma: C cells, calcitonin, amyloid stroma. With pheochromocytoma it suggests MEN 2 from a RET mutation.'
},
{
 id:'en7', s:'Endocrine', d:'Physiology',
 q:'Researchers give 75 g of oral glucose to three adults after an overnight fast and measure plasma glucose and insulin.',
 ex:[
  {"t":"line","title":"Plasma glucose after a 75-g oral glucose load","x":{"label":"Minutes after glucose","min":0,"max":120,"step":30},"y":{"label":"Plasma glucose (mg/dL)","min":50,"max":350,"step":50},"series":[{"name":"Subject 1","pts":[[0,85],[30,140],[60,125],[90,105],[120,95]],"dots":true},{"name":"Subject 2","dash":true,"pts":[[0,112],[30,190],[60,205],[90,185],[120,168]],"dots":true},{"name":"Subject 3","pts":[[0,160],[30,250],[60,300],[90,295],[120,280]],"dots":true}]},
  {"t":"table","title":"Fasting insulin","head":["Subject","Fasting insulin"],"rows":[["1","Normal"],["2","High"],["3","Undetectable; C-peptide undetectable"]]}
 ],
 ask:'Which statement about subject 3 is most accurate?',
 c:[
  ['She is injecting insulin', 'Would give high insulin with low C-peptide.'],
  ['Her results are normal', 'Fasting glucose of 126 mg/dL or more, or 200 or more at 2 hours, is diabetes.'],
  ['She has insulin resistance with compensatory high insulin', 'That describes subject 2, who has prediabetes (impaired fasting glucose and impaired glucose tolerance).'],
  ['She has an absolute lack of insulin from loss of β cells', 'No insulin or C-peptide with high glucose means β cells are gone, as in type 1 diabetes. She is at risk of ketoacidosis.'],
  ['She has an insulinoma', 'Would cause low glucose with high insulin and C-peptide.']
 ],
 a:3,
 x:'Subject 1 is normal. Subject 2 has a fasting glucose of 100–125 and a 2-hour value of 140–199: prediabetes with insulin resistance. Subject 3 meets diabetes criteria with no insulin or C-peptide, so the cause is β-cell destruction.',
 k:'Diabetes: fasting glucose 126 mg/dL or more, or 2-hour OGTT 200 or more. Absent C-peptide shows no endogenous insulin (type 1); C-peptide also separates injected insulin from insulinoma.'
},
{
 id:'en8', s:'Endocrine', d:'Pathology',
 q:'A 36-year-old woman has fatigue, weight loss, nausea and dizziness when standing. Her skin is darker, especially in the creases of her palms and her gums. Blood pressure is 88/56 mm Hg.',
 labs:[['Sodium','128 mEq/L'], ['Potassium','5.9 mEq/L'], ['Glucose','62 mg/dL'], ['8 AM cortisol','2 µg/dL'], ['ACTH','Very high']],
 ask:'What is the most common cause of this condition in high-income countries?',
 c:[
  ['Stopping long-term steroids', 'Also lowers ACTH.'],
  ['Pituitary tumor', 'Secondary insufficiency: ACTH would be low and there would be no darkening or high potassium.'],
  ['Tuberculosis of the adrenals', 'The most common cause worldwide.'],
  ['Meningococcal bleeding into the adrenals', 'Waterhouse-Friderichsen syndrome, sudden and severe.'],
  ['Autoimmune destruction of the adrenal cortex', 'Primary adrenal insufficiency (Addison disease). Loss of cortisol and aldosterone causes low sodium, high potassium and low pressure; high ACTH (from POMC, which also makes MSH) darkens skin.']
 ],
 a:4,
 x:'High potassium and skin darkening separate primary from secondary adrenal insufficiency. Treat with hydrocortisone and fludrocortisone, and increase the dose during illness.',
 k:'Addison disease: autoimmune adrenal destruction, low cortisol and aldosterone, high ACTH with hyperpigmentation, low sodium and high potassium.'
},
{
 id:'en9', s:'Endocrine', d:'Physiology',
 q:'A 52-year-old woman has a kidney stone and has been feeling down and constipated.',
 labs:[['Calcium','11.8 mg/dL'], ['Phosphorus','2.2 mg/dL'], ['PTH','118 pg/mL'], ['24-hour urine calcium','High']],
 ask:'Which cause is most likely?',
 c:[
  ['Parathyroid adenoma', 'Primary hyperparathyroidism, most often a single adenoma. High PTH raises calcium and lowers phosphate (less reabsorbed in the proximal tubule).'],
  ['Vitamin D toxicity', 'Would suppress PTH and raise phosphate.'],
  ['Chronic kidney disease', 'Causes secondary hyperparathyroidism with low or normal calcium and high phosphate.'],
  ['Breast cancer metastases', 'Would suppress PTH.'],
  ['Familial hypocalciuric hypercalcemia', 'Urine calcium would be low.']
 ],
 a:0,
 x:'Symptoms of hypercalcemia: stones, bones, abdominal groans and psychiatric moans. Bone can show osteitis fibrosa cystica. Treat with surgery when symptoms or complications are present.',
 k:'Primary hyperparathyroidism: high calcium, low phosphate, high (not suppressed) PTH, high urine calcium; usually a single adenoma.'
},
{
 id:'hm4', s:'Heme & onc', d:'Pathology',
 q:'Two patients have a microcytic anemia.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Patient 1","Patient 2"],"rows":[["Hemoglobin (g/dL)","9.1","9.4"],["MCV (fL)","71","78"],["Serum iron","Low","Low"],["Total iron-binding capacity","High","Low"],["Ferritin","Low","High"],["Clinical setting","Heavy periods","Rheumatoid arthritis"]]}
 ],
 ask:'What mainly causes the anemia in patient 2?',
 c:[
  ['Blood loss', 'Patient 1 fits iron deficiency from blood loss.'],
  ['Hepcidin blocking iron release from macrophages and gut absorption', 'Anemia of chronic disease: IL-6 raises hepcidin, which degrades ferroportin and traps iron in storage (high ferritin).'],
  ['Defective globin chain synthesis', 'Thalassemia: iron studies are normal or iron is high.'],
  ['Lead inhibiting heme synthesis', 'Causes basophilic stippling and ringed sideroblasts.'],
  ['Vitamin B12 deficiency', 'Causes macrocytic anemia.']
 ],
 a:1,
 x:'Iron deficiency: low iron, high TIBC (more transferrin), low ferritin. Anemia of chronic disease: low iron, low or normal TIBC, high ferritin (an acute-phase reactant). Iron is present but locked away.',
 k:'Anemia of chronic disease: inflammation raises hepcidin, which blocks ferroportin; iron and TIBC are low and ferritin is high.'
},
{
 id:'hm5', s:'Heme & onc', d:'Pathology',
 q:'A 60-year-old woman has tingling in her feet, unsteady gait and fatigue. She also has vitiligo. Vibration and position sense are reduced in her legs and the Romberg test is positive.',
 labs:[['Hemoglobin','8.9 g/dL'], ['MCV','118 fL'], ['Smear','Hypersegmented neutrophils'], ['Methylmalonic acid','High'], ['Homocysteine','High']],
 ask:'What is the most likely cause?',
 c:[
  ['Hypothyroidism', 'Mild macrocytosis only.'],
  ['Alcohol-related liver disease', 'Causes macrocytosis without megaloblastic changes or high methylmalonic acid.'],
  ['Antibodies against intrinsic factor or parietal cells', 'Pernicious anemia: autoimmune gastritis destroys parietal cells, so vitamin B12 cannot be absorbed in the ileum.'],
  ['Methotrexate', 'Blocks folate metabolism.'],
  ['Low dietary folate', 'Folate deficiency causes megaloblastic anemia but normal methylmalonic acid and no nerve damage.']
 ],
 a:2,
 x:'B12 is a cofactor for methylmalonyl-CoA mutase (raised MMA) and methionine synthase (raised homocysteine). Lack of B12 damages the dorsal columns and corticospinal tracts (subacute combined degeneration). Autoimmune disorders such as vitiligo and thyroiditis often coexist.',
 k:'Pernicious anemia: B12 deficiency with high MMA and homocysteine, megaloblastic anemia and subacute combined degeneration of the spinal cord.'
},
{
 id:'hm6', s:'Heme & onc', d:'Pharmacology',
 q:'A 67-year-old man receives unfractionated heparin after knee replacement. On day 7 his platelet count has fallen from 260,000 to 95,000/mm³ and his calf is swollen with a new deep vein clot.',
 ask:'What is the mechanism of this complication?',
 c:[
  ['Direct inhibition of platelet production', 'Not how heparin acts.'],
  ['Antibodies against GPIIb/IIIa', 'Seen in immune thrombocytopenia, which causes bleeding.'],
  ['Dilution from IV fluids', 'Would not cause clotting.'],
  ['IgG against heparin-platelet factor 4 complexes activating platelets', 'Heparin-induced thrombocytopenia type 2: antibodies activate platelets, which are then removed, and the activation causes clots.'],
  ['Consumption of platelets by sepsis', 'No signs of infection.']
 ],
 a:3,
 x:'A platelet fall of more than 50% 5–10 days after starting heparin, with new clots, is HIT. Stop all heparin, including flushes, and give a non-heparin anticoagulant such as argatroban, bivalirudin or fondaparinux.',
 k:'Heparin-induced thrombocytopenia: antibodies to heparin-PF4 activate platelets, lowering the count 5–10 days in and causing clots. Stop heparin; use argatroban.'
},
{
 id:'hm7', s:'Heme & onc', d:'Physiology',
 q:'A 7-year-old boy has a swollen, painful knee after a minor fall. He has had several such episodes. His mother\'s brother had the same problem.',
 ex:[
  {"t":"table","title":"Coagulation tests","head":["Test","Result","Reference"],"rows":[["Platelets","250,000/mm³","150,000–400,000"],["Bleeding time","Normal",""],["PT","12 s","11–15"],["PTT","62 s","25–40"],["PTT after mixing with normal plasma","33 s",""]]}
 ],
 ask:'Which factor is most likely deficient?',
 c:[
  ['Factor XII', 'Prolongs PTT without causing bleeding.'],
  ['Fibrinogen', 'Would prolong PT, PTT and thrombin time.'],
  ['Von Willebrand factor', 'Would prolong the bleeding time and cause mucosal bleeding.'],
  ['Factor VII', 'Would prolong the PT.'],
  ['Factor VIII', 'Hemophilia A, X-linked recessive: prolonged PTT that corrects with normal plasma, normal PT and platelets, and bleeding into joints and muscles.']
 ],
 a:4,
 x:'Correction on mixing means a missing factor rather than an inhibitor. Hemophilia B (factor IX) looks the same; factor assays separate them. Treat with factor VIII concentrate or emicizumab; desmopressin helps mild cases.',
 k:'Hemophilia A: X-linked factor VIII deficiency; long PTT that corrects with mixing, normal PT and bleeding time, and joint bleeds.'
},
{
 id:'hm8', s:'Heme & onc', d:'Pathology',
 q:'A 34-year-old woman has fever, confusion and purple spots on her legs. She has had no recent diarrhea.',
 labs:[['Hemoglobin','7.8 g/dL'], ['Platelets','18,000/mm³'], ['Smear','Many schistocytes'], ['LDH','1,450 U/L'], ['Creatinine','1.6 mg/dL'], ['PT and PTT','Normal']],
 ask:'Which deficiency causes her disorder?',
 c:[
  ['ADAMTS13', 'Thrombotic thrombocytopenic purpura: without this protease, very large von Willebrand multimers build up and form platelet clots in small vessels. Usually autoantibodies against ADAMTS13.'],
  ['Factor V Leiden', 'Causes venous clots.'],
  ['Antithrombin', 'Causes venous clots, not hemolysis.'],
  ['Glycoprotein Ib', 'Bernard-Soulier syndrome, with large platelets and bleeding.'],
  ['Protein C', 'Venous clots and warfarin skin necrosis.']
 ],
 a:0,
 x:'Microangiopathic hemolysis (schistocytes, high LDH) with low platelets and normal clotting times separates TTP from DIC. Fever, neurologic and kidney problems can occur. Treat urgently with plasma exchange, steroids and sometimes caplacizumab; platelet transfusion can worsen it.',
 k:'TTP: ADAMTS13 deficiency, schistocytes, low platelets, normal PT and PTT, neurologic and kidney findings. Treat with plasma exchange.'
},
{
 id:'hm9', s:'Heme & onc', d:'Pathology',
 q:'A 29-year-old woman has a placental abruption during labor. She begins bleeding from IV sites and her gums.',
 ex:[
  {"t":"table","title":"Coagulation tests","head":["Test","Result"],"rows":[["Platelets","42,000/mm³"],["PT","24 s (long)"],["PTT","58 s (long)"],["Fibrinogen","Low"],["D-dimer","Very high"],["Smear","Schistocytes"]]}
 ],
 ask:'What is the underlying process?',
 c:[
  ['Autoantibodies against ADAMTS13', 'TTP: normal PT and PTT.'],
  ['Widespread activation of clotting that uses up platelets and factors', 'Disseminated intravascular coagulation: tissue factor from the placenta triggers clotting throughout the body, consuming factors and platelets, while fibrinolysis raises D-dimer.'],
  ['Dilution from transfusion', 'Possible, but does not explain the high D-dimer and schistocytes.'],
  ['Vitamin K deficiency', 'Long PT first, normal platelets and D-dimer.'],
  ['Liver failure', 'Low factors, but D-dimer is usually not this high.']
 ],
 a:1,
 x:'DIC is triggered by obstetric complications, sepsis, trauma, cancer and acute promyelocytic leukemia. Treat the cause and replace what is missing (platelets, plasma, cryoprecipitate for fibrinogen).',
 k:'DIC: low platelets and fibrinogen, long PT and PTT, high D-dimer and schistocytes; triggers include placental abruption, sepsis and APL.'
},
{
 id:'im2', s:'Immunology', d:'Immunology',
 q:'A 26-year-old woman has painful swollen joints, a rash on her cheeks that spares the folds beside her nose, mouth ulcers and swelling of her ankles. Urine shows protein and red cell casts.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["ANA","Positive, 1:1,280"],["Anti-double-stranded DNA","Positive"],["C3 and C4","Low"],["Platelets","92,000/mm³"]]}
 ],
 ask:'What causes her kidney disease?',
 c:[
  ['Amyloid deposits', 'Would cause nephrotic syndrome without red cell casts.'],
  ['T cells attacking tubular cells', 'Acute interstitial nephritis.'],
  ['Immune complexes deposited in glomeruli', 'Lupus nephritis: complexes of DNA and antibody deposit and activate complement (type III hypersensitivity), lowering C3 and C4.'],
  ['Antibodies to glomerular basement membrane collagen', 'Goodpasture syndrome.'],
  ['IgA deposits in the mesangium', 'IgA nephropathy.']
 ],
 a:2,
 x:'Systemic lupus erythematosus affects mostly young women. Anti-dsDNA titers track kidney disease activity and are specific; anti-Smith is the most specific antibody. Diffuse proliferative glomerulonephritis is the most common serious form.',
 k:'SLE kidney disease is a type III hypersensitivity: immune complexes in glomeruli with low complement and anti-dsDNA antibodies.'
},
{
 id:'im3', s:'Immunology', d:'Immunology',
 q:'A 2-day-old baby has twitching and a seizure. She has a cleft palate, widely set eyes and a heart murmur. Serum calcium is 6.4 mg/dL. Chest x-ray shows no thymic shadow.',
 ask:'Which infections is she most at risk of?',
 c:[
  ['Neisseria from complement deficiency', 'Terminal complement (C5–C9) deficiency.'],
  ['Encapsulated bacteria from lack of antibodies only', 'X-linked agammaglobulinemia, which starts after 6 months.'],
  ['Catalase-positive organisms from defective phagocyte killing', 'Chronic granulomatous disease.'],
  ['Viral and fungal infections from lack of T cells', 'DiGeorge syndrome: the third and fourth pharyngeal pouches fail to develop, so the thymus and parathyroids are missing. Low T cells allow viral, fungal and Pneumocystis infections.'],
  ['None; immunity is normal', 'Missing thymus means T-cell deficiency.']
 ],
 a:3,
 x:'22q11.2 deletion syndrome: cardiac defects (truncus arteriosus, tetralogy of Fallot), abnormal face, thymic absence, cleft palate and low calcium from missing parathyroids. Severity of the immune defect varies.',
 k:'DiGeorge (22q11.2 deletion): failed third and fourth pharyngeal pouches; no thymus (T-cell deficiency) and no parathyroids (hypocalcemia), plus heart defects.'
},
{
 id:'im4', s:'Immunology', d:'Immunology',
 q:'A 9-month-old boy has had three ear infections and a pneumonia with Streptococcus pneumoniae since age 6 months. His tonsils are very small and no lymph nodes are felt. His mother\'s brother died of infections as a child.',
 ex:[
  {"t":"table","title":"Results","head":["Test","Result"],"rows":[["IgG, IgA, IgM","All very low"],["CD19+ B cells","Almost absent"],["CD3+ T cells","Normal"]]}
 ],
 ask:'Which gene is most likely mutated?',
 c:[
  ['NADPH oxidase', 'Chronic granulomatous disease.'],
  ['CD40 ligand', 'Hyper-IgM syndrome: high IgM, low others, with Pneumocystis risk.'],
  ['WAS', 'Wiskott-Aldrich: eczema and low platelets.'],
  ['Adenosine deaminase', 'Severe combined immunodeficiency: T cells also absent.'],
  ['BTK (Bruton tyrosine kinase)', 'X-linked agammaglobulinemia: B cells fail to mature past the pre-B stage. Infections begin after maternal IgG fades at about 6 months.']
 ],
 a:4,
 x:'Absent B cells, lymphoid tissue and all antibody classes in a boy, with an affected maternal uncle, point to X-linked agammaglobulinemia. Treat with regular IV immunoglobulin. Avoid live vaccines.',
 k:'Bruton (X-linked) agammaglobulinemia: BTK mutation, absent B cells and all immunoglobulins, infections with encapsulated bacteria after 6 months.'
},
{
 id:'im5', s:'Immunology', d:'Pharmacology',
 q:'A 19-year-old man eats a cookie with peanuts. Within 10 minutes he has hives, a swollen tongue, wheezing and lightheadedness. Blood pressure is 74/40 mm Hg.',
 ask:'Which drug should be given first, and how does it help?',
 c:[
  ['Intramuscular epinephrine, which constricts blood vessels and opens the airways', 'α1 effects raise blood pressure and reduce swelling; β2 effects relax bronchial smooth muscle and stabilize mast cells.'],
  ['IV methylprednisolone', 'Acts over hours.'],
  ['Oral diphenhydramine', 'Treats itching and hives but not shock or airway narrowing.'],
  ['Inhaled albuterol', 'Helps wheezing only.'],
  ['IV famotidine', 'An H2 blocker that adds little in the emergency.']
 ],
 a:0,
 x:'Anaphylaxis is a type I hypersensitivity: allergen cross-links IgE on mast cells and basophils, releasing histamine, tryptase and leukotrienes. Serum tryptase may be raised. Patients should carry an epinephrine autoinjector.',
 k:'Anaphylaxis: IgE-mediated mast cell release. Give IM epinephrine first.'
},
{
 id:'im6', s:'Immunology', d:'Immunology',
 q:'A 45-year-old man receives a kidney transplant from a deceased donor. Within minutes of restoring blood flow, the kidney turns blue and mottled.',
 ask:'What caused this rejection?',
 c:[
  ['Donor T cells attacking recipient tissues', 'Graft-versus-host disease, mainly after bone marrow transplants.'],
  ['Preformed antibodies in the recipient against donor antigens', 'Hyperacute rejection: antibodies to ABO or HLA antigens bind endothelium, activate complement and cause clotting in the graft within minutes.'],
  ['Slow intimal thickening of graft arteries', 'Chronic rejection, over months to years.'],
  ['Calcineurin inhibitor toxicity', 'Damages kidneys over time.'],
  ['Recipient CD8 T cells recognizing donor MHC class I', 'Acute cellular rejection, over weeks.']
 ],
 a:1,
 x:'Hyperacute rejection is a type II hypersensitivity and is prevented by crossmatching. The graft must be removed.',
 k:'Hyperacute rejection: preformed recipient antibodies (ABO or HLA) cause graft thrombosis within minutes; prevented by crossmatch.'
},
{
 id:'im7', s:'Immunology', d:'Immunology',
 q:'A 3-year-old boy has had a liver abscess, two skin abscesses and pneumonia from Aspergillus. Neutrophil count is normal.',
 ex:[
  {"t":"bar","title":"Dihydrorhodamine (DHR) flow cytometry after neutrophil stimulation","cats":["Healthy control","Patient","Patient's mother"],"series":[{"name":"Neutrophils showing oxidative burst (%)","vals":[98,2,52]}],"y":{"label":"Neutrophils with oxidative burst (%)","min":0,"max":100,"step":20}}
 ],
 ask:'Which enzyme is defective?',
 c:[
  ['Adenosine deaminase', 'Severe combined immunodeficiency.'],
  ['Lysosomal trafficking regulator', 'Chédiak-Higashi syndrome: albinism and giant granules.'],
  ['NADPH oxidase', 'Chronic granulomatous disease: neutrophils cannot make superoxide to kill catalase-positive organisms (S. aureus, Aspergillus, Serratia, Burkholderia, Nocardia). The mother\'s half-normal result shows she is an X-linked carrier.'],
  ['LFA-1 integrin (CD18)', 'Leukocyte adhesion deficiency: very high neutrophil counts and delayed cord separation.'],
  ['Myeloperoxidase', 'Usually mild, with Candida infections; the DHR test is normal.']
 ],
 a:2,
 x:'Catalase-positive organisms break down their own hydrogen peroxide, so neutrophils that cannot make their own reactive oxygen cannot kill them. The test of choice is the DHR flow cytometry assay (older: nitroblue tetrazolium). Prophylaxis uses TMP-SMX and itraconazole; interferon-γ helps.',
 k:'Chronic granulomatous disease: NADPH oxidase defect, infections with catalase-positive organisms, abnormal DHR test; often X-linked.'
},
{
 id:'bs3', s:'Biostats & ethics', d:'Biostatistics',
 q:'A new blood test for pancreatic cancer is evaluated in 1,000 adults who also undergo biopsy.',
 ex:[
  {"t":"table","title":"Results","head":["","Cancer on biopsy","No cancer on biopsy"],"rows":[["Test positive","90","45"],["Test negative","10","855"]]}
 ],
 ask:'What is the specificity of the test?',
 c:[
  ['10%', 'That is the false-negative rate.'],
  ['99%', 'That is the negative predictive value: 855/(855 + 10), about 98.8%.'],
  ['67%', 'That is the positive predictive value: 90/(90 + 45).'],
  ['95%', 'Specificity = true negatives/(true negatives + false positives) = 855/(855 + 45) = 95%.'],
  ['90%', 'That is the sensitivity: 90/(90 + 10).']
 ],
 a:3,
 x:'Sensitivity is about people with the disease (how many test positive); specificity is about people without it (how many test negative). A highly specific test rules a disease in when positive (SpPIn); a highly sensitive test rules it out when negative (SnNOut).',
 k:'Specificity = TN/(TN + FP). Sensitivity = TP/(TP + FN). Predictive values depend on prevalence; sensitivity and specificity do not.'
},
{
 id:'bs4', s:'Biostats & ethics', d:'Biostatistics',
 q:'In a randomized trial, 2,000 adults with high cardiovascular risk receive a new drug or placebo for 5 years.',
 ex:[
  {"t":"bar","title":"Heart attack or stroke within 5 years","cats":["Placebo (n = 1,000)","New drug (n = 1,000)"],"series":[{"name":"Events (%)","vals":[10,6]}],"y":{"label":"Patients with an event (%)","min":0,"max":12,"step":2}}
 ],
 ask:'How many patients must be treated for 5 years to prevent one event?',
 c:[
  ['17', 'Results from dividing by the treated group rate (1/0.06).'],
  ['40', 'That is the relative risk reduction expressed as a percent.'],
  ['10', 'Results from using the control rate alone.'],
  ['4', 'That is the absolute risk reduction in percentage points, not the NNT.'],
  ['25', 'Absolute risk reduction = 10% − 6% = 4% = 0.04. Number needed to treat = 1/0.04 = 25.']
 ],
 a:4,
 x:'Relative risk = 0.06/0.10 = 0.6, so the relative risk reduction is 40%. Absolute risk reduction is 4 percentage points. Number needed to treat = 1/ARR. A relative reduction can sound large even when the absolute benefit is small.',
 k:'Number needed to treat = 1/absolute risk reduction. Relative risk reduction = 1 − relative risk.'
},
{
 id:'bs5', s:'Biostats & ethics', d:'Biostatistics',
 q:'Researchers find 200 people with bladder cancer and 400 people without it, matched for age and sex. They ask everyone about past work with aniline dyes.',
 ex:[
  {"t":"table","title":"Exposure to aniline dyes","head":["","Bladder cancer","No bladder cancer"],"rows":[["Exposed","60","40"],["Not exposed","140","360"]]}
 ],
 ask:'Which measure of association should be reported, and what is its value?',
 c:[
  ['Odds ratio of about 3.9', 'OR = (a × d)/(b × c) = (60 × 360)/(40 × 140) = 21,600/5,600 ≈ 3.9.'],
  ['Odds ratio of about 0.26', 'The inverse, from mixing up the cells.'],
  ['Relative risk of 3.0', 'Relative risk needs incidence, which a case-control study cannot measure.'],
  ['Prevalence ratio of 1.5', 'Not the right measure for this design.'],
  ['Attributable risk of 30%', 'Also needs incidence.']
 ],
 a:0,
 x:'This is a case-control study: people are chosen by outcome and asked about past exposure. It is efficient for rare diseases but prone to recall bias. The odds ratio approximates the relative risk when the disease is rare.',
 k:'Case-control studies report odds ratios: OR = ad/bc. Cohort studies and trials report relative risk.'
},
{
 id:'bs6', s:'Biostats & ethics', d:'Biostatistics',
 q:'A new screening program for lung cancer is introduced. Five-year survival measured from diagnosis rises from 15% to 30%, but the number of lung cancer deaths per 100,000 people stays the same.',
 ask:'Which bias best explains the apparent improvement?',
 c:[
  ['Confounding', 'A third variable linked to both exposure and outcome.'],
  ['Lead-time bias', 'Screening finds the cancer earlier, so survival is measured from an earlier starting point even though death occurs at the same time.'],
  ['Selection bias', 'Not supported here, since the whole population was compared.'],
  ['Recall bias', 'Applies to questions about past exposures.'],
  ['Observer bias', 'Arises when outcome assessors know group assignment.']
 ],
 a:1,
 x:'Survival from diagnosis can rise without anyone living longer. Comparing mortality rates in the whole population, ideally in a randomized trial, avoids lead-time bias. Length-time bias, a related problem, means screening picks up slower-growing tumors.',
 k:'Lead-time bias: earlier diagnosis lengthens measured survival without delaying death. Use mortality rates to judge screening.'
},
{
 id:'bs7', s:'Biostats & ethics', d:'Biostatistics',
 q:'A trial of 40 patients finds that a new pain drug lowers pain scores more than placebo, but the difference is not statistically significant (p = 0.18). A later trial of 600 patients finds a significant benefit of the same size.',
 ask:'Which best describes the first trial?',
 c:[
  ['It proved the drug does not work', 'Failing to reject the null hypothesis is not proof of no effect.'],
  ['It made a type I error', 'A type I error is finding an effect that is not there.'],
  ['It probably made a type II error because of low power', 'With a small sample, the study failed to detect a real effect.'],
  ['It had too high a specificity', 'Specificity describes tests, not trials.'],
  ['Its p-value was too low', 'A p-value of 0.18 is above the usual 0.05 cutoff.']
 ],
 a:2,
 x:'Power = 1 − β, the chance of detecting a real effect. It rises with sample size, effect size and a higher α. Calculating sample size before a study keeps power at about 80% or more.',
 k:'Type II error (β): missing a real effect, usually from too small a sample. Power = 1 − β.'
},
{
 id:'bs8', s:'Biostats & ethics', d:'Ethics',
 q:'A 17-year-old girl asks a doctor for oral contraceptives and asks that her parents not be told. She is otherwise healthy.',
 ask:'What should the doctor do?',
 c:[
  ['Refuse because she is a minor', 'Would deny appropriate care.'],
  ['Refer her to an ethics committee', 'Not necessary for routine care.'],
  ['Require a parent\'s consent first', 'Not needed for contraception in most states.'],
  ['Prescribe the contraceptive and keep her visit confidential', 'In most US states, minors can consent to contraception, sexually transmitted infection care and prenatal care without a parent, and their privacy should be protected.'],
  ['Tell her parents but prescribe the pill', 'Breaks confidentiality without a safety reason.']
 ],
 a:3,
 x:'The doctor can encourage her to talk with her parents but should not require it. Confidentiality can be broken when there is a serious risk to the patient or others, such as suspected abuse or a plan for suicide.',
 k:'Minors can consent to contraception, STI treatment, prenatal care and substance use treatment without parental consent; protect their confidentiality.'
},
{
 id:'ph1', s:'General principles', d:'Pharmacology',
 q:'In a pharmacology lab, isolated guinea pig ileum is exposed to increasing concentrations of acetylcholine, alone and in the presence of two other drugs, X and Y.',
 ex:[
  {"t":"line","title":"Contraction of ileum vs acetylcholine concentration","x":{"label":"log [acetylcholine] (M)","min":-9,"max":-3,"step":1},"y":{"label":"Contraction (% of maximum)","min":0,"max":100,"step":20},"series":[{"name":"Acetylcholine alone","pts":[[-9,2],[-8,10],[-7.5,25],[-7,50],[-6.5,75],[-6,90],[-5,99],[-4,100],[-3,100]]},{"name":"With drug X","dash":true,"pts":[[-9,0],[-7,3],[-6,10],[-5.5,25],[-5,50],[-4.5,75],[-4,90],[-3,99]]},{"name":"With drug Y","pts":[[-9,1],[-8,5],[-7.5,12],[-7,25],[-6.5,38],[-6,45],[-5,49],[-4,50],[-3,50]]}]}
 ],
 ask:'Which drug could act like drug X?',
 c:[
  ['Bethanechol', 'A muscarinic agonist.'],
  ['Phenoxybenzamine', 'An irreversible α antagonist; irreversible antagonists lower the maximum response, like drug Y.'],
  ['A partial agonist', 'Would lower the maximum effect on its own.'],
  ['Pyridostigmine', 'Blocks acetylcholinesterase, which would shift the curve left.'],
  ['Atropine', 'A competitive (reversible) muscarinic antagonist: the curve shifts right (higher EC50) and enough acetylcholine still reaches the full response.']
 ],
 a:4,
 x:'A competitive antagonist increases EC50 without changing efficacy (Emax). A noncompetitive or irreversible antagonist lowers Emax (drug Y). Potency is shown by EC50; efficacy by the maximum response.',
 k:'Competitive antagonists shift the dose-response curve right with the same maximum; noncompetitive antagonists lower the maximum.'
},
{
 id:'ph2', s:'General principles', d:'Pharmacology',
 q:'A drug is given as a single IV dose and its plasma concentration is measured over time.',
 ex:[
  {"t":"line","title":"Plasma drug concentration after an IV dose","x":{"label":"Hours after dose","min":0,"max":24,"step":4},"y":{"label":"Plasma concentration (mg/L)","min":0,"max":40,"step":10},"series":[{"name":"Drug","dots":true,"pts":[[0,32],[2,26.9],[4,22.6],[6,19],[8,16],[12,11.3],[16,8],[20,5.7],[24,4]]}]}
 ],
 ask:'The dose was 640 mg. What are its half-life and volume of distribution?',
 c:[
  ['Half-life 8 hours; volume of distribution 20 L', 'Concentration halves from 32 to 16 mg/L in 8 hours. Vd = dose/initial concentration = 640 mg/32 mg/L = 20 L.'],
  ['Half-life 8 hours; volume of distribution 40 L', 'Would need an initial concentration of 16 mg/L.'],
  ['Half-life 4 hours; volume of distribution 20 L', 'At 4 hours the level is about 22.6, not 16.'],
  ['Half-life 16 hours; volume of distribution 10 L', 'Doesn\'t fit the curve or the calculation.'],
  ['Half-life 12 hours; volume of distribution 20 L', 'At 12 hours it is 11.3, which is less than half.']
 ],
 a:0,
 x:'The curve falls by the same fraction per unit time: first-order elimination. Clearance = 0.693 × Vd/half-life = 0.693 × 20/8 ≈ 1.7 L/h. With repeated dosing, steady state is reached after about 4–5 half-lives (here about 32–40 hours).',
 k:'Vd = dose/initial plasma concentration. Half-life is the time for the level to halve. Steady state takes about 4–5 half-lives.'
},
{
 id:'bc2', s:'Biochem & genetics', d:'Biochemistry',
 q:'A biochemist measures the rate of an enzyme reaction at different substrate concentrations, with and without an inhibitor. The results are plotted as a double-reciprocal (Lineweaver-Burk) plot.',
 ex:[
  {"t":"line","title":"Lineweaver-Burk plot","x":{"label":"1/[S] (1/mM)","min":-2,"max":4,"step":1},"y":{"label":"1/V (min/µmol)","min":0,"max":3,"step":0.5},"series":[{"name":"No inhibitor","pts":[[-2,0],[0,0.5],[4,1.5]]},{"name":"With inhibitor","dash":true,"pts":[[-1,0],[0,0.5],[4,2.5]]}]}
 ],
 ask:'Which statement about the inhibitor is correct?',
 c:[
  ['It binds irreversibly to the active site', 'Would lower Vmax.'],
  ['It raises Km without changing Vmax', 'The y-intercept (1/Vmax) is unchanged and the x-intercept (−1/Km) moves toward zero: competitive inhibition. High substrate can overcome it.'],
  ['It acts as an allosteric activator', 'Would lower Km or raise Vmax.'],
  ['It lowers Vmax without changing Km', 'That would raise the y-intercept with the same x-intercept (noncompetitive).'],
  ['It lowers both Km and Vmax', 'Uncompetitive inhibition: parallel lines.']
 ],
 a:1,
 x:'Without inhibitor, −1/Km = −2, so Km = 0.5 mM; with inhibitor −1/Km = −1, so Km = 1 mM. Vmax = 1/0.5 = 2 µmol/min in both. Competitive inhibitors look like the substrate (for example methotrexate and dihydrofolate).',
 k:'Competitive inhibitors raise Km, leave Vmax unchanged, and their Lineweaver-Burk lines cross at the y-axis.'
},
{
 id:'bc3', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 2-year-old boy bites his lips and fingers and has writhing movements. He has developmental delay. His diaper has orange crystals.',
 ask:'Which enzyme is deficient?',
 c:[
  ['Xanthine oxidase', 'Deficiency would lower uric acid.'],
  ['Ornithine transcarbamylase', 'High ammonia and orotic acid.'],
  ['Hypoxanthine-guanine phosphoribosyltransferase (HGPRT)', 'Lesch-Nyhan syndrome, X-linked recessive: purines cannot be salvaged, so de novo synthesis and uric acid rise, causing gout, self-injury and dystonia.'],
  ['Adenosine deaminase', 'Causes severe combined immunodeficiency.'],
  ['Phenylalanine hydroxylase', 'PKU: intellectual disability and musty odor.']
 ],
 a:2,
 x:'HGPRT converts hypoxanthine and guanine back into nucleotides. Without it, PRPP builds up and drives purine synthesis, and the excess purines become uric acid. Allopurinol lowers uric acid but does not prevent the neurologic disease.',
 k:'Lesch-Nyhan syndrome: X-linked HGPRT deficiency; hyperuricemia, self-mutilation, dystonia and intellectual disability.'
},
{
 id:'bc4', s:'Biochem & genetics', d:'Genetics',
 q:'A couple has a daughter with phenylketonuria. Neither parent has the disease. They ask about the chance that their next child will be affected.',
 ex:[
  {"t":"table","title":"Family details","head":["Person","Status"],"rows":[["Mother","Unaffected"],["Father","Unaffected"],["First child (daughter)","Affected with PKU"]]}
 ],
 ask:'What is the chance their next child will be affected?',
 c:[
  ['1 in 2', 'Autosomal dominant pattern, which does not fit unaffected parents.'],
  ['2 in 3', 'The chance that an unaffected sibling is a carrier.'],
  ['1 in 8', 'Not correct for two carriers.'],
  ['1 in 4', 'Both parents must be carriers of this autosomal recessive disease, so each child has a 25% risk.'],
  ['Nearly zero', 'The risk is the same in every pregnancy.']
 ],
 a:3,
 x:'PKU is from deficient phenylalanine hydroxylase (or its cofactor tetrahydrobiopterin). Phenylalanine builds up and tyrosine becomes essential. Newborn screening and a low-phenylalanine diet prevent intellectual disability. Avoid aspartame.',
 k:'Two carrier parents of an autosomal recessive disease: 1 in 4 chance per child of being affected; an unaffected sibling has a 2 in 3 chance of being a carrier.'
},
{
 id:'bc5', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 25-year-old Ashkenazi Jewish woman has fatigue, easy bruising and bone pain. Her spleen is very enlarged. Bone marrow shows macrophages with cytoplasm that looks like crinkled tissue paper.',
 ask:'Which substance builds up in her cells?',
 c:[
  ['Sphingomyelin', 'Niemann-Pick disease: foam cells, a cherry-red spot, infancy onset.'],
  ['Galactocerebroside', 'Krabbe disease: globoid cells and nerve damage.'],
  ['Dermatan and heparan sulfate', 'Hurler and Hunter syndromes.'],
  ['GM2 ganglioside', 'Tay-Sachs: cherry-red spot, no organ enlargement.'],
  ['Glucocerebroside', 'Gaucher disease: β-glucocerebrosidase deficiency, the most common lysosomal storage disease. Treated with enzyme replacement.']
 ],
 a:4,
 x:'Gaucher cells are lipid-laden macrophages. Features include hepatosplenomegaly, low blood counts, bone pain, avascular necrosis of the femur and an Erlenmeyer flask deformity of the distal femur.',
 k:'Gaucher disease: glucocerebrosidase deficiency, hepatosplenomegaly, bone crises, and tissue-paper macrophages.'
},
{
 id:'gi3', s:'Gastrointestinal', d:'Physiology',
 q:'Researchers measure the response of the gallbladder and pancreas to a fatty meal in healthy volunteers before and after giving a drug that blocks one hormone receptor.',
 ex:[
  {"t":"bar","title":"Response to a fatty meal (% of control)","cats":["Gallbladder contraction","Pancreatic enzyme output","Pancreatic bicarbonate output"],"series":[{"name":"Control","vals":[100,100,100]},{"name":"With drug","vals":[18,25,92]}],"y":{"label":"Response (% of control)","min":0,"max":120,"step":20}}
 ],
 ask:'Which hormone\'s receptor does the drug most likely block?',
 c:[
  ['Cholecystokinin', 'Made by I cells in the duodenum in response to fat and protein; contracts the gallbladder and stimulates pancreatic enzymes.'],
  ['Somatostatin', 'Inhibits secretion broadly; blocking it would increase responses.'],
  ['Motilin', 'Drives fasting gut contractions.'],
  ['Secretin', 'Mainly drives pancreatic bicarbonate, which barely changed.'],
  ['Gastrin', 'Stimulates stomach acid.']
 ],
 a:0,
 x:'CCK also relaxes the sphincter of Oddi and slows gastric emptying. Secretin from S cells responds to acid in the duodenum and stimulates bicarbonate. Glucose-dependent insulinotropic peptide (GIP) from K cells raises insulin.',
 k:'Cholecystokinin (I cells) responds to fat and protein: contracts the gallbladder and stimulates pancreatic enzymes. Secretin stimulates bicarbonate.'
},
{
 id:'ne5', s:'Neurology', d:'Physiology',
 q:'A neuron is studied with a voltage clamp. A toxin is added and the membrane potential response to a stimulus is recorded.',
 ex:[
  {"t":"line","title":"Membrane potential after a stimulus at 1 ms","x":{"label":"Time (ms)","min":0,"max":8,"step":1},"y":{"label":"Membrane potential (mV)","min":-90,"max":40,"step":20},"series":[{"name":"Before toxin","pts":[[0,-70],[1,-70],[1.2,-55],[1.5,30],[1.8,10],[2.3,-60],[2.8,-80],[4,-74],[5,-70],[8,-70]]},{"name":"After toxin","dash":true,"pts":[[0,-70],[1,-70],[1.2,-55],[1.5,30],[2,25],[3,15],[4,5],[5,-10],[6,-35],[7,-55],[8,-65]]}]}
 ],
 ask:'Which channel does the toxin most likely block?',
 c:[
  ['Na+/K+-ATPase', 'Acts slowly to maintain gradients, not repolarization.'],
  ['Voltage-gated potassium channels', 'Delayed rectifier K+ channels repolarize the cell. Blocking them (as with tetraethylammonium) prolongs the action potential and removes the after-hyperpolarization.'],
  ['Ligand-gated chloride channels', 'Would affect inhibitory input, not the action potential shape.'],
  ['Voltage-gated calcium channels', 'Mainly trigger release at terminals.'],
  ['Voltage-gated sodium channels', 'Blocking them (as with tetrodotoxin) would prevent the upstroke entirely.']
 ],
 a:1,
 x:'The upstroke is unchanged (sodium channels work), but repolarization is slow and there is no undershoot below resting potential. Potassium efflux through delayed rectifier channels normally causes both.',
 k:'Sodium influx makes the action potential upstroke; potassium efflux repolarizes and causes the after-hyperpolarization. Potassium channel blockers prolong the action potential.'
}
];

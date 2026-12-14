// Practice questions written for this app. MIT License, like the rest of the app.
// Not yet reviewed by a physician or medical educator.
//
// Format of one question:
//   id    short unique ID, shown in the app (for example 'cv3')
//   s     organ system, d  discipline
//   q     the patient case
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
  ['Thick ascending limb, Na-K-2Cl cotransporter', 'Furosemide\'s site. Loop diuretics cause hypokalemia, not hyperkalemia.'],
  ['Early distal tubule, Na-Cl cotransporter', 'The thiazide site. Thiazides also lower potassium.'],
  ['Collecting duct principal cells, mineralocorticoid receptor', 'Spironolactone blocks aldosterone at principal cells, reducing ENaC and ROMK activity, so less K+ is secreted. Added to an ACE inhibitor, hyperkalemia is a real risk.'],
  ['Proximal tubule, carbonic anhydrase', 'Acetazolamide\'s site. It causes hypokalemia and a metabolic acidosis.'],
  ['Collecting duct, V2 receptor', 'The ADH receptor. Vaptans block it and cause free-water loss, not hyperkalemia.']
 ],
 a:2,
 k:'Potassium-sparing diuretics (spironolactone, eplerenone, amiloride, triamterene) plus an ACE inhibitor or ARB: monitor potassium.'
},
{
 id:'rn1', s:'Renal', d:'Pharmacology',
 q:'A 31-year-old woman with bipolar disorder treated with lithium for 6 years has polyuria and thirst. Serum sodium is 146 mEq/L and urine osmolality is 120 mOsm/kg. After water deprivation and desmopressin, urine osmolality rises only to 135 mOsm/kg. What is the most likely diagnosis?',
 c:[
  ['Central diabetes insipidus', 'Urine osmolality would rise by more than 50% after desmopressin.'],
  ['Nephrogenic diabetes insipidus', 'Little response to desmopressin means the collecting duct can\'t respond to ADH. Lithium enters principal cells through ENaC and downregulates aquaporin-2. Amiloride, which blocks lithium entry, and thiazides are used.'],
  ['Primary polydipsia', 'Serum sodium would be low-normal and urine would concentrate with water deprivation.'],
  ['SIADH', 'Causes concentrated urine and hyponatremia, the opposite picture.'],
  ['Osmotic diuresis from hyperglycemia', 'Urine osmolality would be high, not dilute.']
 ],
 a:1,
 k:'After desmopressin, central DI concentrates urine and nephrogenic DI does not. Causes of nephrogenic DI: lithium, demeclocycline, hypercalcemia, hypokalemia.'
},
{
 id:'bc1', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 4-month-old girl has a protruding abdomen and episodes of irritability and sweating 2–3 hours after feeds. The liver is enlarged. Glucose is 38 mg/dL, and lactate, uric acid and triglycerides are all elevated. Glucagon does not raise her blood glucose. Which enzyme is deficient?',
 c:[
  ['Glucose-6-phosphatase', 'Von Gierke disease (glycogen storage disease type I). Glucose-6-phosphate can\'t be released as free glucose from glycogenolysis or gluconeogenesis, causing fasting hypoglycemia, lactic acidosis, hyperuricemia and hypertriglyceridemia. Treat with frequent feeds and cornstarch; avoid fructose and galactose.'],
  ['Lysosomal acid α-glucosidase', 'Pompe disease (type II): cardiomegaly and hypotonia, with normal glucose.'],
  ['Debranching enzyme', 'Cori disease (type III): milder, with normal lactate.'],
  ['Muscle glycogen phosphorylase', 'McArdle disease (type V): exercise cramps and myoglobinuria, no liver involvement.'],
  ['Aldolase B', 'Hereditary fructose intolerance: symptoms start when fructose or sucrose enters the diet.']
 ],
 a:0,
 k:'Fasting hypoglycemia + high lactate + hepatomegaly → glucose-6-phosphatase deficiency.'
},
{
 id:'ne1', s:'Neurology', d:'Microbiology',
 q:'An 18-year-old college student living in a dormitory has fever, headache, neck stiffness and a petechial rash on the legs. CSF Gram stain shows gram-negative diplococci. What is the most appropriate prophylaxis for the student\'s roommate?',
 c:[
  ['Amoxicillin', 'Doesn\'t clear nasopharyngeal carriage of N. meningitidis.'],
  ['Rifampin', 'Close contacts of meningococcal disease get rifampin, ciprofloxacin or one dose of ceftriaxone to clear carriage.'],
  ['Vancomycin', 'Part of empiric treatment for meningitis (for resistant pneumococcus), not prophylaxis.'],
  ['Doxycycline', 'Not used for meningococcal prophylaxis.'],
  ['Vaccination alone', 'A vaccine doesn\'t protect quickly enough. Close contacts need antibiotics.']
 ],
 a:1,
 k:'Neisseria meningitidis: gram-negative diplococcus that ferments maltose and glucose; petechial rash; can cause Waterhouse-Friderichsen syndrome.'
},
{
 id:'ne2', s:'Neurology', d:'Pathology',
 q:'A 70-year-old right-handed man with atrial fibrillation suddenly develops weakness of the right face and arm, with the leg less affected. He understands speech, but his own speech is slow, effortful and halting. Occlusion of which artery is most likely?',
 c:[
  ['Left anterior cerebral artery', 'Would cause leg weakness more than arm.'],
  ['Left middle cerebral artery, superior division', 'Supplies the lateral motor cortex for the face and arm, and Broca area in the dominant hemisphere, causing expressive aphasia.'],
  ['Right middle cerebral artery', 'Would affect the left side of the body.'],
  ['Left posterior cerebral artery', 'Causes contralateral homonymous hemianopia with macular sparing.'],
  ['Basilar artery', 'Causes locked-in syndrome or bilateral brainstem signs.']
 ],
 a:1,
 k:'MCA: face and arm. ACA: leg. Dominant MCA: aphasia. Non-dominant MCA: hemineglect.'
},
{
 id:'en1', s:'Endocrine', d:'Immunology',
 q:'A 32-year-old woman has weight loss, palpitations, heat intolerance and a diffusely enlarged, non-tender thyroid. She also has proptosis and thickened, raised skin on her shins. TSH is suppressed and free T4 is high. What is the mechanism of her disease?',
 c:[
  ['Antibodies that stimulate the TSH receptor', 'Graves disease, a type II hypersensitivity. The same immune process activates fibroblasts behind the eyes and in the shins, causing ophthalmopathy and pretibial myxedema.'],
  ['Antibodies against thyroid peroxidase destroying follicles', 'Hashimoto thyroiditis, which usually causes hypothyroidism.'],
  ['An autonomous hyperfunctioning nodule', 'Toxic adenoma: a single nodule and no eye or skin changes.'],
  ['Granulomatous inflammation after a viral infection', 'Subacute (de Quervain) thyroiditis: a painful, tender gland.'],
  ['A TSH-secreting pituitary adenoma', 'TSH would be high, not suppressed.']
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
  ['Ferrochelatase', 'Inhibited in lead poisoning; linked to sideroblastic anemia.'],
  ['Uroporphyrinogen decarboxylase', 'Porphyria cutanea tarda: blistering photosensitivity.']
 ],
 a:1,
 k:'Oxidant drug → episodic hemolysis with bite cells and Heinz bodies → G6PD deficiency.'
},
{
 id:'rs1', s:'Respiratory', d:'Pathology',
 q:'A 66-year-old man with a 50 pack-year smoking history has progressive shortness of breath. Pulmonary function tests show FEV1/FVC of 0.55, increased total lung capacity and decreased diffusing capacity (DLCO). Which pattern of lung damage is most likely?',
 c:[
  ['Centriacinar emphysema', 'Smoking destroys respiratory bronchioles, mostly in the upper lobes. Lost alveolar walls lower DLCO, and lost elastic recoil traps air, raising TLC.'],
  ['Panacinar emphysema', 'Seen with alpha-1 antitrypsin deficiency: lower lobes, younger patients.'],
  ['Chronic bronchitis', 'Obstructive, but DLCO is usually normal.'],
  ['Idiopathic pulmonary fibrosis', 'Restrictive: FEV1/FVC normal or high and TLC decreased.'],
  ['Asthma', 'DLCO is normal or high, and the obstruction reverses with a bronchodilator.']
 ],
 a:0,
 k:'Obstructive pattern + low DLCO → emphysema.'
},
{
 id:'gi1', s:'Gastrointestinal', d:'Immunology',
 q:'A 27-year-old woman has bloating, diarrhea and iron deficiency anemia. She also has an itchy, blistering rash on her elbows and knees. Duodenal biopsy shows villous atrophy, crypt hyperplasia and intraepithelial lymphocytes. Which HLA type is most strongly associated with her condition?',
 c:[
  ['HLA-B27', 'Seronegative spondyloarthropathies.'],
  ['HLA-DR4', 'Rheumatoid arthritis.'],
  ['HLA-DQ2 or DQ8', 'Celiac disease. Tissue transglutaminase modifies gliadin so it binds DQ2/DQ8 and activates T cells. The rash is dermatitis herpetiformis. Screen with IgA anti-tTG while the patient is eating gluten.'],
  ['HLA-B51', 'Behçet disease.'],
  ['HLA-DR2 (DR15)', 'Multiple sclerosis and Goodpasture syndrome.']
 ],
 a:2,
 k:'Celiac disease affects the distal duodenum and proximal jejunum, so iron and folate are malabsorbed. Long-term risk: enteropathy-associated T-cell lymphoma.'
},
{
 id:'hm2', s:'Heme & onc', d:'Pharmacology',
 q:'A 58-year-old woman on stable warfarin for a mechanical heart valve is started on rifampin for latent tuberculosis. Her INR was 2.8. What will most likely happen to her INR, and why?',
 c:[
  ['It rises, because rifampin inhibits CYP2C9', 'Rifampin induces these enzymes; it doesn\'t inhibit them.'],
  ['It falls, because rifampin induces CYP enzymes', 'Rifampin strongly induces CYP2C9 and CYP3A4, speeding warfarin metabolism. The INR falls and the warfarin dose must go up, then back down when rifampin stops.'],
  ['It rises, because rifampin displaces warfarin from albumin', 'Not the main mechanism; rifampin works through enzyme induction.'],
  ['It falls, because rifampin increases vitamin K absorption', 'Not a known effect.'],
  ['It stays the same', 'This is a major, well-known interaction.']
 ],
 a:1,
 k:'CYP inducers: rifampin, carbamazepine, phenytoin, St John\'s wort, chronic alcohol. Inhibitors: azole antifungals, macrolides (not azithromycin), amiodarone, grapefruit juice.'
},
{
 id:'im1', s:'Immunology', d:'Immunology',
 q:'A 9-month-old boy has had pneumonia twice and repeated ear infections from encapsulated bacteria since age 6 months. His tonsils are very small and no lymph nodes are palpable. IgG, IgA and IgM are all markedly low. Flow cytometry shows almost no CD19+ cells. Which defect is most likely?',
 c:[
  ['Bruton tyrosine kinase', 'X-linked agammaglobulinemia: B cells can\'t mature past the pre-B stage. Infections start once maternal IgG wanes at about 6 months. Treat with IVIG.'],
  ['CD40 ligand', 'Hyper-IgM syndrome: IgM is normal or high and B cells are present.'],
  ['Adenosine deaminase', 'SCID: both T and B cells are affected, with earlier onset and opportunistic infections.'],
  ['Deletion at 22q11', 'DiGeorge syndrome: a T-cell problem with hypocalcemia and heart defects.'],
  ['NADPH oxidase', 'Chronic granulomatous disease: catalase-positive infections with normal immunoglobulins.']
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
  ['46,XY with an androgen receptor defect', 'Androgen insensitivity: normal breast development, often tall, absent uterus, no webbed neck.'],
  ['47,XXX', 'Usually tall with normal puberty and fertility.'],
  ['46,XX with 21-hydroxylase deficiency', 'Presents with ambiguous genitalia at birth and salt wasting.']
 ],
 a:1,
 k:'Turner syndrome is the most common cause of primary amenorrhea from gonadal failure.'
},
{
 id:'ms1', s:'Musculoskeletal', d:'Pathology',
 q:'A 52-year-old man wakes with a red, hot, very painful right big toe after a weekend of heavy drinking. He takes hydrochlorothiazide. Joint aspiration is most likely to show which crystals?',
 c:[
  ['Rhomboid, weakly positively birefringent', 'Calcium pyrophosphate (pseudogout), usually in the knee.'],
  ['Needle-shaped, negatively birefringent', 'Monosodium urate (gout): yellow when parallel to the compensator. Alcohol and thiazides raise uric acid. Acute attacks: NSAIDs, colchicine or steroids. Long-term: allopurinol or febuxostat.'],
  ['Envelope-shaped calcium oxalate', 'Found in urine with ethylene glycol poisoning.'],
  ['Cholesterol crystals', 'Seen in chronic effusions, not this acute picture.'],
  ['No crystals, gram-positive cocci in clusters', 'Septic arthritis must be excluded, but this history points to gout.']
 ],
 a:1,
 k:'Podagra (first MTP joint) is the classic first gout attack.'
},
{
 id:'bs1', s:'Biostats & ethics', d:'Biostatistics',
 q:'A new screening test is given to 1,000 people. Of the 200 who have the disease, 180 test positive. Of the 800 who don\'t, 760 test negative. What is the positive predictive value?',
 c:[
  ['90%', 'That\'s sensitivity: 180 / 200.'],
  ['95%', 'That\'s specificity: 760 / 800.'],
  ['About 82%', 'PPV = true positives / all positives = 180 / (180 + 40) = 81.8%.'],
  ['About 97%', 'That\'s the negative predictive value: 760 / (760 + 20) = 97.4%.'],
  ['18%', 'Not a standard measure for these numbers.']
 ],
 a:2,
 k:'PPV and NPV change with prevalence; sensitivity and specificity don\'t.'
},
{
 id:'bs2', s:'Biostats & ethics', d:'Ethics',
 q:'A 16-year-old girl asks her doctor for oral contraceptives. She is sexually active with one partner of the same age and asks that her parents not be told. What is the most appropriate response?',
 c:[
  ['Refuse until a parent gives consent', 'In the US, minors can consent to contraception without a parent.'],
  ['Prescribe contraception and keep it confidential', 'Minors can consent to contraception, STI care and prenatal care. Encourage talking with a parent without requiring it, and counsel on condoms for STI prevention.'],
  ['Call her parents to discuss it', 'Breaks confidentiality without a reason such as danger to her.'],
  ['Report to child protective services', 'Consensual activity with a peer isn\'t reportable on its own; check state law on age gaps.'],
  ['Require a pregnancy test and parental notice first', 'Neither is required.']
 ],
 a:1,
 k:'Minors can usually consent on their own for emergencies, contraception, STIs, pregnancy care and some substance use treatment (varies by state), and emancipated minors for everything.'
},
{
 id:'cv2', s:'Cardiovascular', d:'Pathology',
 q:'A 74-year-old man has fainted twice while climbing stairs. He has a harsh crescendo-decrescendo systolic murmur at the right upper sternal border radiating to the carotids, a soft single S2, and weak, delayed carotid pulses. What is the most likely diagnosis?',
 c:[
  ['Aortic stenosis', 'Usually age-related calcification, or a bicuspid valve in younger people. Syncope, angina and dyspnea; once symptoms begin, survival is short without valve replacement.'],
  ['Hypertrophic cardiomyopathy', 'Murmur at the left sternal border that gets louder with Valsalva; carotid upstroke is brisk.'],
  ['Mitral regurgitation', 'Holosystolic, at the apex, radiating to the axilla.'],
  ['Aortic regurgitation', 'A diastolic decrescendo murmur with wide pulse pressure.'],
  ['Ventricular septal defect', 'Holosystolic at the left lower sternal border.']
 ],
 a:0,
 k:'Pulsus parvus et tardus (weak, late carotid pulse) is the pulse of aortic stenosis.'
},
{
 id:'rn2', s:'Renal', d:'Pathology',
 q:'A 5-year-old boy has puffy eyes and leg swelling. Urinalysis shows 4+ protein and no blood. Serum albumin is low and cholesterol is high. A kidney biopsy is normal on light microscopy; electron microscopy shows effacement of podocyte foot processes. What is the most appropriate treatment?',
 c:[
  ['Corticosteroids', 'Minimal change disease, the most common nephrotic syndrome in children. It responds well to steroids, so children are usually treated without a biopsy.'],
  ['Plasma exchange', 'Used for anti-GBM disease.'],
  ['Cyclophosphamide as first-line', 'Reserved for frequent relapses or steroid resistance.'],
  ['Antibiotics for post-streptococcal disease', 'That\'s a nephritic picture, with blood in the urine and low complement.'],
  ['Dialysis', 'Kidney function is usually preserved.']
 ],
 a:0,
 k:'Child with nephrotic syndrome and normal light microscopy → minimal change disease → steroids.'
},
{
 id:'gi2', s:'Gastrointestinal', d:'Microbiology',
 q:'Four people develop nausea and vomiting 2 hours after sharing reheated fried rice at a restaurant. None has fever, and all recover within a day. Which organism is most likely responsible?',
 c:[
  ['Bacillus cereus', 'Spores survive cooking, then make a heat-stable emetic toxin while the rice sits warm. Preformed toxin means a short incubation.'],
  ['Clostridium perfringens', 'Reheated meats; watery diarrhea after 8–16 hours.'],
  ['Salmonella enteritidis', 'Eggs and poultry; fever and diarrhea after 12–72 hours.'],
  ['Campylobacter jejuni', 'Undercooked poultry; bloody diarrhea after 2–5 days.'],
  ['Vibrio parahaemolyticus', 'Raw or undercooked shellfish.']
 ],
 a:0,
 k:'Vomiting 1–6 hours after eating (preformed toxin): Staphylococcus aureus (mayonnaise, custard) or Bacillus cereus (rice).'
},
{
 id:'ps1', s:'Psychiatry', d:'Pharmacology',
 q:'A 45-year-old woman taking phenelzine for depression goes to a wine tasting with aged cheeses. An hour later she has a severe occipital headache, sweating and blood pressure of 220/120 mm Hg. What is the mechanism?',
 c:[
  ['Tyramine is not broken down and releases stored norepinephrine', 'MAO-A in the gut normally breaks down dietary tyramine. With MAO inhibited, tyramine reaches nerve terminals and displaces norepinephrine, causing a hypertensive crisis.'],
  ['Excess serotonin from blocked reuptake', 'Serotonin syndrome needs another serotonergic drug, and causes clonus and hyperthermia.'],
  ['Dopamine receptor blockade', 'The mechanism of antipsychotics.'],
  ['Alcohol inhibits phenelzine metabolism', 'Not the cause of this reaction.'],
  ['Histamine release from mast cells', 'Scombroid poisoning causes flushing and is linked to fish.']
 ],
 a:0,
 k:'MAOI + tyramine (aged cheese, cured meats, tap beer, some wines) → hypertensive crisis. Treat with phentolamine.'
},
{
 id:'ne3', s:'Neurology', d:'Pathology',
 q:'A 67-year-old man has a resting tremor of the right hand that disappears when he reaches for objects, slow movements, a shuffling gait and cogwheel rigidity. Which finding is expected at autopsy?',
 c:[
  ['Loss of pigmented neurons in the substantia nigra pars compacta, with Lewy bodies', 'Parkinson disease: dopaminergic neurons are lost, and Lewy bodies contain α-synuclein.'],
  ['Atrophy of the caudate nucleus', 'Huntington disease: chorea, autosomal dominant CAG repeat.'],
  ['Neurofibrillary tangles and amyloid plaques in the hippocampus', 'Alzheimer disease.'],
  ['Pick bodies in the frontal and temporal lobes', 'Frontotemporal dementia.'],
  ['Spongiform change in the cortex', 'Prion disease: rapidly progressive dementia with myoclonus.']
 ],
 a:0,
 k:'Parkinson disease, TRAP: tremor at rest, rigidity, akinesia or bradykinesia, postural instability.'
},
{
 id:'rs2', s:'Respiratory', d:'Microbiology',
 q:'A 38-year-old man with untreated HIV has 3 weeks of dry cough and worsening shortness of breath, and his oxygen saturation drops with exertion. CD4 count is 90/µL. Chest CT shows bilateral diffuse ground-glass opacities. Silver stain of bronchoalveolar lavage fluid shows disc-shaped cysts. Which organism is responsible?',
 c:[
  ['Pneumocystis jirovecii', 'A fungus. Treat with TMP-SMX, adding steroids if the patient is hypoxic. Prophylaxis starts when CD4 is below 200.'],
  ['Mycobacterium avium complex', 'Usually CD4 below 50, with disseminated disease rather than this picture.'],
  ['Histoplasma capsulatum', 'Small yeasts inside macrophages; Ohio and Mississippi River valleys.'],
  ['Cryptococcus neoformans', 'Usually meningitis; India ink shows a thick capsule.'],
  ['Streptococcus pneumoniae', 'Lobar consolidation and a faster course.']
 ],
 a:0,
 k:'In HIV: CD4 below 200 → TMP-SMX to prevent Pneumocystis. CD4 below 100 with positive Toxoplasma IgG → TMP-SMX also covers Toxoplasma.'
},
{
 id:'en2', s:'Endocrine', d:'Physiology',
 q:'A 19-year-old woman with type 1 diabetes has vomiting, abdominal pain and deep, rapid breathing. Glucose is 540 mg/dL, pH 7.12, bicarbonate 9 mEq/L, serum ketones positive and potassium 5.4 mEq/L. Which statement about her potassium is correct?',
 c:[
  ['Total body potassium is depleted despite the high serum level', 'Without insulin, and with hyperosmolality, potassium shifts out of cells and is lost in the urine. Insulin drives it back in, so serum potassium falls fast. Add potassium to fluids once it is 3.3–5.2, and hold insulin if it is below 3.3.'],
  ['Total body potassium is increased', 'The serum level is high, but body stores are low.'],
  ['She needs a potassium binder', 'Potassium will fall once insulin starts.'],
  ['The high potassium comes from kidney failure', 'It comes from potassium shifting out of cells.'],
  ['Insulin will raise her potassium further', 'Insulin lowers serum potassium.']
 ],
 a:0,
 k:'DKA: high serum potassium, low total body potassium. Replace it before it drops.'
},
{
 id:'hm3', s:'Heme & onc', d:'Pathology',
 q:'A 68-year-old man has back pain, fatigue and constipation. Calcium is 12.4 mg/dL, creatinine 2.1 mg/dL and hemoglobin 9.5 g/dL. The smear shows red cells stacked like coins. Skull x-ray shows punched-out lytic lesions. Which test result best supports the diagnosis?',
 c:[
  ['An M spike on serum protein electrophoresis', 'Multiple myeloma, a cancer of monoclonal plasma cells. CRAB: hypercalcemia, renal injury, anemia, bone lesions. Confirm with a bone marrow biopsy showing clonal plasma cells.'],
  ['High alkaline phosphatase with osteoblastic lesions', 'Fits prostate cancer metastases. Myeloma lesions are lytic, and alkaline phosphatase is often normal.'],
  ['High PTH', 'The hypercalcemia of myeloma suppresses PTH.'],
  ['A positive direct Coombs test', 'Autoimmune hemolytic anemia.'],
  ['A BCR-ABL fusion', 'Chronic myeloid leukemia.']
 ],
 a:0,
 k:'Rouleaux + CRAB features → multiple myeloma. Bence Jones protein = free light chains in urine.'
},
{
 id:'ms2', s:'Musculoskeletal', d:'Genetics',
 q:'A 20-year-old basketball player is tall, with long fingers, a sunken chest and hypermobile joints. Eye exam shows both lenses displaced upward and outward. Echocardiography shows aortic root dilation. A mutation in which gene is most likely?',
 c:[
  ['FBN1 (fibrillin-1)', 'Marfan syndrome, autosomal dominant. The biggest risk is aortic dissection; beta-blockers or ARBs slow root dilation.'],
  ['COL3A1', 'Vascular Ehlers-Danlos syndrome: fragile vessels and hollow organs.'],
  ['Cystathionine β-synthase', 'Homocystinuria: lenses displaced down and in, intellectual disability, blood clots.'],
  ['FGFR3', 'Achondroplasia: short limbs.'],
  ['COL1A1', 'Osteogenesis imperfecta: fractures and blue sclerae.']
 ],
 a:0,
 k:'Lens dislocation: Marfan goes up and out; homocystinuria goes down and in.'
},
{
 id:'cv3', s:'Cardiovascular', d:'Pathology',
 q:'A 78-year-old man comes to the office after fainting while climbing the stairs to his apartment. For 6 months he has had chest tightness when walking uphill that goes away with rest. He has hypertension and hyperlipidemia. Blood pressure is 118/86 mm Hg and pulse is 76/min. A harsh crescendo-decrescendo systolic murmur is heard best at the right upper sternal border and radiates to both carotid arteries. Carotid pulses are weak and delayed. ECG shows left ventricular hypertrophy. Serum calcium is normal.',
 ask:'Which process most likely caused this patient\'s valve disease?',
 c:[
  ['Commissural fusion after group A streptococcal infection', 'Rheumatic heart disease fuses commissures, but it nearly always involves the mitral valve and shows up at a younger age.'],
  ['Myxomatous degeneration of the valve leaflets', 'Causes mitral valve prolapse, with a midsystolic click.'],
  ['Destruction of the leaflets by bacterial vegetations', 'Endocarditis destroys leaflets and causes regurgitation, usually with fever.'],
  ['Dystrophic calcification of a trileaflet valve', 'Calcium deposits in injured tissue while serum calcium stays normal. This is the usual cause of aortic stenosis after about age 70.'],
  ['Metastatic calcification from high serum calcium', 'Needs high serum calcium or phosphate, and affects normal tissue such as the kidneys and lungs.']
 ],
 a:3,
 x:'Exertional syncope and angina, a crescendo-decrescendo murmur radiating to the carotids, and weak, delayed carotid pulses point to aortic stenosis. In older adults the usual cause is age-related calcific disease: years of mechanical stress injure the cusps, lipid and inflammatory cells collect, and calcium deposits on the damaged tissue.',
 k:'Aortic stenosis in older adults comes from dystrophic calcification of a once-normal trileaflet valve. Look for syncope, angina and dyspnea on exertion, with weak, delayed carotid pulses.'
},
{
 id:'rn3', s:'Renal', d:'Physiology',
 q:'A 23-year-old man is brought to the emergency department with 1 day of nausea, vomiting and diffuse abdominal pain. He has had type 1 diabetes since age 10 and ran out of insulin 3 days ago. He is drowsy and breathing deeply and rapidly. Blood pressure is 96/60 mm Hg, pulse is 118/min and respirations are 30/min.',
 labs:[['Sodium','134 mEq/L'], ['Potassium','5.4 mEq/L'], ['Chloride','98 mEq/L'], ['Bicarbonate','10 mEq/L'], ['Glucose','520 mg/dL'], ['Arterial pH','7.21'], ['PaCO2','24 mm Hg']],
 ask:'Which best describes this patient\'s acid-base status?',
 c:[
  ['Non-anion gap metabolic acidosis with appropriate respiratory compensation', 'The anion gap is 26, not normal.'],
  ['Anion gap metabolic acidosis with a second, respiratory acidosis', 'A second respiratory acidosis would leave PaCO2 above 25 mm Hg.'],
  ['Anion gap metabolic acidosis with appropriate respiratory compensation', 'The measured PaCO2 of 24 falls in the expected range of 21 to 25.'],
  ['Anion gap metabolic acidosis with a second, metabolic alkalosis', 'Vomiting can add a metabolic alkalosis, but the gap rose by 14 and bicarbonate fell by 14, so nothing is hiding.'],
  ['Primary respiratory alkalosis with metabolic compensation', 'The patient is acidemic, so the primary process can\'t be an alkalosis.']
 ],
 a:2,
 x:'The pH and bicarbonate are both low, so the main problem is a metabolic acidosis. The anion gap is 134 − (98 + 10) = 26 mEq/L, from ketoacids in diabetic ketoacidosis. Winters formula gives the expected PaCO2: 1.5 × 10 + 8 = 23, give or take 2. The measured 24 mm Hg is in range, so breathing is compensating as expected.',
 k:'In a metabolic acidosis, expected PaCO2 = 1.5 × bicarbonate + 8 ± 2 (Winters formula). A measured PaCO2 outside that range means a second respiratory disorder.'
},
{
 id:'ne4', s:'Neurology', d:'Pharmacology',
 q:'A 46-year-old man has had numbness and burning in both feet for 3 weeks. Four months ago he had a positive interferon-gamma release assay at a work screening. His chest x-ray was normal and he started a 9-month course of a single oral drug. He drinks 4 or 5 beers a day. Pinprick and vibration sense are reduced in both feet up to the ankles, and ankle reflexes are absent.',
 ask:'The cofactor most likely depleted in this patient is needed for which reaction?',
 c:[
  ['Methylation of homocysteine to methionine', 'Needs vitamin B12 and folate. B12 deficiency causes neuropathy too, but the timing fits the drug.'],
  ['Transamination of alanine to pyruvate', 'Transaminases such as ALT use pyridoxal phosphate, the active form of vitamin B6.'],
  ['Oxidative decarboxylation of pyruvate to acetyl-CoA', 'Needs thiamine (B1). Heavy drinking is a distractor here.'],
  ['Carboxylation of pyruvate to oxaloacetate', 'Needs biotin.'],
  ['Conversion of methylmalonyl-CoA to succinyl-CoA', 'Needs vitamin B12.']
 ],
 a:1,
 x:'Nine months of a single drug for latent tuberculosis means isoniazid. Isoniazid binds pyridoxal and speeds its loss in urine, causing vitamin B6 deficiency and a stocking-pattern neuropathy. Pyridoxal phosphate is the cofactor for transaminases (ALT, AST), for ALA synthase in heme synthesis, and for making GABA, serotonin and the catecholamines.',
 k:'Isoniazid depletes vitamin B6 and causes peripheral neuropathy. Give pyridoxine with isoniazid, especially to people with alcohol use, diabetes, malnutrition, HIV or pregnancy.'
}
];

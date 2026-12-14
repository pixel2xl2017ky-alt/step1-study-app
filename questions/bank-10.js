// Question bank, batch 10. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc80', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 58-year-old woman had Roux-en-Y gastric bypass 9 years ago. She has had numbness in her feet and an unsteady gait for 6 months. She also takes high-dose zinc supplements for "immune support." Exam shows loss of vibration and position sense in the legs, a positive Romberg sign and spastic gait. B12 and methylmalonic acid were normal after B12 injections. Labs are shown.',
 labs:[['Hemoglobin','10.1 g/dL'],['MCV','98 fL'],['WBC','2,900/µL'],['Serum copper','Low'],['Ceruloplasmin','Low'],['Serum zinc','High']],
 ask:'Which mechanism best explains her deficiency?',
 c:[
  ['Iron overload displaces copper from ceruloplasmin', 'Not the mechanism.'],
  ['ATP7A mutation blocks copper absorption', 'Menkes disease is congenital in boys.'],
  ['Copper is lost through the kidneys because of ATP7B mutation', 'ATP7B defects (Wilson disease) cause copper overload.'],
  ['Zinc blocks intrinsic factor', 'Not the mechanism.'],
  ['Zinc induces intestinal metallothionein, which traps copper in enterocytes, on top of reduced absorption after bypass', 'Correct. Copper deficiency (after bariatric surgery or with excess zinc) causes a myelopathy resembling B12 deficiency (dorsal columns), anemia and neutropenia. Copper is a cofactor for cytochrome c oxidase, superoxide dismutase, lysyl oxidase (collagen cross-linking), dopamine β-hydroxylase and ceruloplasmin (ferroxidase). Zinc upregulates metallothionein, which binds copper and is lost when cells slough.'],
  ['Folate deficiency causes low ceruloplasmin', 'Not related.']
 ], a:4,
 k:'Copper deficiency (bariatric surgery, excess zinc via metallothionein): myelopathy like B12, anemia, neutropenia; cofactor for lysyl oxidase, cytochrome c oxidase.'
},
{
 id:'bc81', s:'Biochem & genetics', d:'Genetics',
 q:'A 35-year-old woman of Ashkenazi Jewish descent has a mother who had ovarian cancer at 52 and a maternal aunt with breast cancer at 41. She is healthy. Genetic counseling is arranged, and testing shows a pathogenic BRCA1 variant. She asks how the gene normally prevents cancer.',
 ask:'Which statement about BRCA1 is most accurate?',
 c:[
  ['It is an oncogene activated by amplification', 'BRCA genes are tumor suppressors.'],
  ['It is a tumor suppressor that repairs double-strand DNA breaks by homologous recombination; a second hit in breast or ovarian cells allows cancer', 'Correct. BRCA1 (chr 17) and BRCA2 (chr 13) are tumor suppressors needed for homologous recombination repair. Carriers inherit one defective allele (autosomal dominant inheritance of risk); cancer needs loss of the second (two-hit). Risks: breast (~60–70% lifetime for BRCA1), ovarian (~40%), and for BRCA2 also male breast, prostate and pancreatic cancer. PARP inhibitors exploit the repair defect (synthetic lethality). Options: enhanced screening (MRI), risk-reducing salpingo-oophorectomy and mastectomy.'],
  ['It repairs base mismatches', 'That is mismatch repair (Lynch).'],
  ['It repairs pyrimidine dimers', 'That is nucleotide excision repair.'],
  ['It encodes a cell cycle cyclin', 'Not correct.'],
  ['Inheritance is autosomal recessive', 'Cancer risk is inherited in a dominant pattern.']
 ], a:1,
 k:'BRCA1/2: tumor suppressors, homologous recombination repair; AD risk, two-hit; breast/ovarian (BRCA2: male breast, prostate, pancreas); PARP inhibitors.'
},
{
 id:'bc82', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 40-year-old woman on long-term home parenteral nutrition after small bowel loss develops fatigue, muscle pain and weakness. Echocardiogram shows a dilated left ventricle with ejection fraction 30%. Her nails have whitened. Thyroid function shows a mildly high TSH with low T3. Coronary arteries are normal.',
 ask:'Which trace element deficiency best explains these findings, and which enzyme depends on it?',
 c:[
  ['Zinc; carbonic anhydrase', 'Zinc deficiency causes dermatitis, alopecia and poor wound healing.'],
  ['Copper; lysyl oxidase', 'Copper deficiency causes myelopathy and anemia.'],
  ['Iodine; thyroid peroxidase', 'This would not cause cardiomyopathy.'],
  ['Chromium; insulin signaling', 'Chromium deficiency causes glucose intolerance.'],
  ['Manganese; arginase', 'Not typical.'],
  ['Selenium; glutathione peroxidase', 'Correct. Selenium is part of selenocysteine in glutathione peroxidase (antioxidant) and deiodinases (T4 → T3 conversion). Deficiency, seen with long-term parenteral nutrition, malabsorption or selenium-poor soil (Keshan disease), causes cardiomyopathy, myopathy and white nails. Excess selenium causes hair and nail loss and a garlic breath odor.']
 ], a:5,
 k:'Selenium: glutathione peroxidase, deiodinases; deficiency (TPN, Keshan) → cardiomyopathy, myopathy, white nails.'
},
{
 id:'bc83', s:'Biochem & genetics', d:'Pharmacology',
 q:'A 5-year-old girl has a tonsillectomy and is sent home with codeine for pain. Two days later she is found very drowsy with slow, shallow breathing and pinpoint pupils. She recovers after naloxone. Genetic testing later shows she has three functional copies of a liver enzyme gene. Her mother, who has the same genotype, had a similar reaction after a cesarean delivery.',
 ask:'Which mechanism explains her reaction?',
 c:[
  ['Deficient plasma cholinesterase prolongs codeine', 'Pseudocholinesterase affects succinylcholine.'],
  ['Low TPMT activity', 'TPMT affects thiopurines.'],
  ['G6PD deficiency causing hemolysis', 'Not related to opioid toxicity.'],
  ['Slow N-acetylation raises codeine levels', 'Acetylation affects isoniazid, hydralazine and procainamide.'],
  ['Ultrarapid CYP2D6 activity converts codeine to morphine faster than usual', 'Correct. Codeine is a prodrug converted to morphine by CYP2D6. Gene duplications cause ultrarapid metabolism with morphine toxicity (respiratory depression, death in children and breastfed infants), while poor metabolizers get little pain relief. Codeine and tramadol are contraindicated in children under 12 and after tonsillectomy in those under 18. Pharmacogenomic variants also affect tamoxifen (CYP2D6), clopidogrel (CYP2C19), warfarin (CYP2C9, VKORC1) and thiopurines (TPMT).'],
  ['Poor CYP2D6 activity causes codeine accumulation', 'Codeine itself is weak; toxicity comes from excess morphine.']
 ], a:4,
 k:'CYP2D6 ultrarapid metabolizers → codeine → excess morphine → respiratory depression; avoid codeine/tramadol in children.'
},
{
 id:'bc84', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 45-year-old man with chronic heavy alcohol use is brought in after a weekend binge with little food. He is confused and sweaty. Labs are shown. A medical student asks why alcohol causes these specific changes.',
 labs:[['Glucose','42 mg/dL'],['Lactate','5.2 mmol/L'],['β-hydroxybutyrate','High'],['Uric acid','9.8 mg/dL'],['Triglycerides','420 mg/dL']],
 ask:'Which change underlies most of these abnormalities?',
 c:[
  ['Increased NAD+ levels activate gluconeogenesis', 'NAD+ is depleted.'],
  ['Increased insulin secretion', 'Insulin is low.'],
  ['Ethanol directly inhibits glycogen phosphorylase', 'The main cause is NADH excess and depleted glycogen.'],
  ['Thiamine deficiency blocks glycolysis', 'Thiamine deficiency raises lactate but does not explain all.'],
  ['A high NADH/NAD+ ratio from ethanol oxidation in the liver', 'Correct. Alcohol dehydrogenase and acetaldehyde dehydrogenase both reduce NAD+ to NADH. Excess NADH drives pyruvate → lactate and oxaloacetate → malate (blocking gluconeogenesis → fasting hypoglycemia), favors glycerol-3-phosphate and fatty acid synthesis (fatty liver, hypertriglyceridemia), and favors β-hydroxybutyrate over acetoacetate. Lactate competes with urate for renal excretion (hyperuricemia, gout).'],
  ['Increased fatty acid oxidation', 'High NADH inhibits fatty acid oxidation.']
 ], a:4,
 k:'Ethanol metabolism → ↑ NADH/NAD+ → hypoglycemia (↓ gluconeogenesis), lactic acidosis, fatty liver, ↑ TG, ↑ β-OHB, hyperuricemia.'
},
{
 id:'bc85', s:'Biochem & genetics', d:'Genetics',
 q:'A newborn has trisomy 21. DNA polymorphism analysis shows that the extra chromosome 21 came from the mother, and that the two maternal copies are different (heterozygous) at markers near the centromere. The mother is 41 years old.',
 ask:'At which stage did the error most likely occur?',
 c:[
  ['Meiosis I in the mother, when homologous chromosomes failed to separate', 'Correct. Nondisjunction in meiosis I sends both homologs (different at centromeric markers) into one gamete. Meiosis II nondisjunction sends identical sister chromatids (homozygous at centromeric markers). Most trisomy 21 is maternal meiosis I nondisjunction, and the risk increases with maternal age because oocytes are arrested in prophase I for decades.'],
  ['Meiosis II in the mother', 'This would give identical centromeric markers.'],
  ['Robertsonian translocation', 'Translocation Down syndrome is not linked to maternal age and has 46 chromosomes.'],
  ['Meiosis I in the father', 'The extra chromosome is maternal.'],
  ['Mitosis after fertilization', 'This would cause mosaicism.'],
  ['Uniparental disomy', 'UPD has normal chromosome number.']
 ], a:0,
 k:'Nondisjunction: meiosis I → heterozygous (different homologs); meiosis II → identical chromatids; trisomy 21 mostly maternal meiosis I, ↑ with age.'
},
{
 id:'bc86', s:'Biochem & genetics', d:'Biochemistry',
 q:'A biochemist measures the velocity of an enzyme at several substrate concentrations with and without an inhibitor that binds a site distinct from the active site and binds equally well to free enzyme and enzyme-substrate complex. Results are plotted on a Lineweaver-Burk (double reciprocal) graph.',
 ex:[{t:'line',title:'Lineweaver-Burk plot',x:{label:'1/[S] (1/mM)',min:-1,max:4,step:1},y:{label:'1/V (min/µmol)',min:0,max:6},series:[{name:'No inhibitor',pts:[[-1,0],[0,1],[1,2],[2,3],[3,4],[4,5]]},{name:'Inhibitor',dash:true,pts:[[-1,0],[0,1.5],[1,3],[2,4.5],[3,6]]}]}],
 ask:'How does this inhibitor change the kinetic constants?',
 c:[
  ['Km decreases and Vmax stays the same', 'Not a standard pattern.'],
  ['Vmax increases', 'Inhibitors do not increase Vmax.'],
  ['Km increases and Vmax stays the same', 'That is competitive inhibition.'],
  ['The inhibition is overcome by high substrate', 'Noncompetitive inhibition is not overcome.'],
  ['Vmax decreases and Km stays the same; the lines cross on the x-axis', 'Correct. Noncompetitive inhibitors bind an allosteric site and reduce the amount of active enzyme, lowering Vmax (higher y-intercept, 1/Vmax) without changing Km (same x-intercept, −1/Km). Raising substrate does not overcome them. Competitive inhibitors raise Km with no change in Vmax (lines cross on the y-axis). Uncompetitive inhibitors bind only ES and lower both (parallel lines).'],
  ['Both Km and Vmax decrease (parallel lines)', 'That is uncompetitive inhibition.']
 ], a:4,
 k:'Noncompetitive inhibition: ↓ Vmax, Km unchanged, lines cross on x-axis; competitive: ↑ Km, same Vmax, cross on y-axis.'
},
{
 id:'bs79', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital wants to reduce catheter-associated urinary tract infections on a medical floor. The team first tests a daily nurse-driven checklist on one unit for 2 weeks, measures catheter-days and infection rates, finds that night-shift adherence is poor, modifies the checklist and tests it again on the same unit before spreading it hospital-wide.',
 ask:'Which quality improvement method does this best describe?',
 c:[
  ['Case-control study', 'Not an observational comparison.'],
  ['Plan-Do-Study-Act (PDSA) cycles', 'Correct. PDSA cycles test small changes rapidly: Plan the change and predicted result, Do it on a small scale, Study the data, Act by adopting, adapting or abandoning it, then repeat. QI uses process measures (checklist adherence), outcome measures (infection rate) and balancing measures (unintended effects, e.g., urinary retention).'],
  ['Six Sigma alone', 'Six Sigma reduces variation using DMAIC, not rapid small cycles.'],
  ['Root cause analysis', 'RCA investigates why an adverse event happened.'],
  ['Randomized controlled trial', 'There is no randomization.'],
  ['Failure mode and effects analysis', 'FMEA looks ahead to identify risks before a process is used.']
 ], a:1,
 k:'PDSA: Plan, Do, Study, Act; small rapid tests of change; measure process, outcome and balancing measures.'
},
{
 id:'bs80', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 70-year-old patient receives a tenfold overdose of IV insulin after a verbal order of "10 units" was entered as "100 units" in the electronic record and given without a second check. The patient has a hypoglycemic seizure but recovers. The hospital convenes a team of staff from pharmacy, nursing, medicine and informatics to review the event.',
 ask:'What is the main goal of this review?',
 c:[
  ['Report the event to the police', 'Not appropriate.'],
  ['Find and punish the nurse who gave the drug', 'A blame-free systems approach is used.'],
  ['Calculate statistical power for a trial', 'Not related.'],
  ['Identify system and process factors that allowed the error, rather than blaming individuals, and design changes to prevent recurrence', 'Correct. Root cause analysis is a retrospective, systems-focused review of a sentinel or serious event (interviews, timeline, cause-and-effect "fishbone" diagram, "5 whys"). Findings lead to stronger fixes such as forcing functions, independent double checks for high-alert drugs (insulin, anticoagulants) and standardizing verbal orders with read-back.'],
  ['Prospectively predict failure points in a new process', 'That is FMEA.'],
  ['Hide the event from the patient', 'Errors must be disclosed.']
 ], a:3,
 k:'Root cause analysis: retrospective, systems focus, fishbone/5 whys; leads to forcing functions, double checks, read-back.'
},
{
 id:'bs81', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A patient allergic to penicillin receives ampicillin. Investigation shows that the allergy was recorded on paper but not entered in the electronic record, the pharmacy alert was overridden because alerts fire very often, the nurse did not ask the patient about allergies, and the patient was sedated and could not speak.',
 ask:'Which concept best describes how this error occurred?',
 c:[
  ['Anchoring bias', 'Anchoring is fixation on an initial diagnosis.'],
  ['Hindsight bias', 'Hindsight bias is judging decisions after the fact.'],
  ['The Swiss cheese model, in which holes in several defensive layers line up to allow harm', 'Correct. Reason\'s Swiss cheese model shows that adverse events usually result when latent conditions (system weaknesses such as alert fatigue, poor documentation) and active failures (frontline errors) align across multiple layers of defense. Fixes target the layers, such as reducing low-value alerts and verifying allergies at each step.'],
  ['A near miss', 'The patient received the drug, so it was not a near miss.'],
  ['Normalization of deviance only', 'This contributes but does not describe the multilayer failure.'],
  ['Hawthorne effect', 'This is behavior change when observed.']
 ], a:2,
 k:'Swiss cheese model: latent conditions + active failures align across defenses; fixes target system layers (alert fatigue, documentation).'
},
{
 id:'bs82', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Before a knee replacement, the surgical team pauses in the operating room. The circulating nurse confirms the patient\'s identity, the procedure, the side marked on the skin, antibiotic timing and the availability of implants. Every team member is encouraged to speak up if something is wrong.',
 ask:'What type of error does this practice mainly prevent?',
 c:[
  ['Medication interactions in clinic', 'Not related.'],
  ['Hospital-acquired pneumonia', 'Not related.'],
  ['Wrong-site, wrong-procedure and wrong-patient surgery', 'Correct. The universal protocol (pre-procedure verification, site marking, and a time-out immediately before incision) and surgical safety checklists reduce wrong-site surgery and other errors and improve team communication. Such events are "never events" and are reviewed by root cause analysis.'],
  ['Postoperative delirium', 'Not the target.'],
  ['Falls on the ward', 'Not related.'],
  ['Retained surgical instruments only', 'Counts address retained objects.']
 ], a:2,
 k:'Universal protocol (verification, site marking, time-out) prevents wrong-site/procedure/patient surgery.'
},
{
 id:'bs83', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital plots the weekly rate of central-line bloodstream infections. A center line shows the mean, with upper and lower limits set at 3 standard deviations. After a new insertion bundle starts in week 20, eight consecutive weekly points fall below the center line, though none are outside the limits.',
 ex:[{t:'line',title:'Central-line infections per 1,000 line-days',x:{label:'Week',min:0,max:30,step:5},y:{label:'Rate',min:0,max:4},series:[{name:'Weekly rate',dots:true,pts:[[1,2.1],[3,1.6],[5,2.4],[7,1.9],[9,2.2],[11,1.7],[13,2.5],[15,2],[17,1.8],[19,2.3],[21,1.4],[22,1.2],[23,1.5],[24,1.1],[25,1.3],[26,1],[27,1.2],[28,0.9]]},{name:'Center line',dash:true,pts:[[0,2],[30,2]]},{name:'Upper limit',dash:true,pts:[[0,3.4],[30,3.4]]},{name:'Lower limit',dash:true,pts:[[0,0.6],[30,0.6]]}]}],
 ask:'How should this pattern be interpreted?',
 c:[
  ['The chart proves causation', 'It suggests change; other factors should be considered.'],
  ['It is common-cause variation because no points are outside the limits', 'A run of 8 points on one side signals a shift.'],
  ['It indicates special-cause variation, suggesting a real improvement after the bundle', 'Correct. Statistical process control charts separate common-cause (random) variation from special-cause variation. Rules for special cause include a point outside control limits or a run of about 8 consecutive points on one side of the center line (a shift). Run charts plot data over time with a median line and use similar run rules.'],
  ['Control limits are the target values', 'Limits reflect process variation, not targets.'],
  ['The process is out of control because points are near the lower limit', 'Points are within limits; the run is the signal.'],
  ['The data must be analyzed with a t-test instead', 'Control charts are suited for time-series QI data.']
 ], a:2,
 k:'Control chart: special-cause variation = point beyond limits or run of ~8 on one side; common-cause = random within limits.'
},
{
 id:'bs84', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A public health student compares population pyramids from two countries. Country X has a wide base that narrows steadily toward the top. Country Y has a narrow base, a bulge in middle age groups, and relatively wide upper bars.',
 ex:[{t:'bar',title:'Percent of population by age group',cats:['0–14','15–29','30–44','45–59','60–74','75+'],series:[{name:'Country X',vals:[40,27,17,10,5,1]},{name:'Country Y',vals:[14,16,20,22,18,10]}],y:{label:'% of population',min:0,max:45}}],
 ask:'Which conclusion is best supported?',
 c:[
  ['Country X has an aging population', 'Its population is young.'],
  ['Country Y has the higher birth rate', 'Its narrow base indicates low births.'],
  ['Country X has high birth and death rates, while Country Y has low fertility and an aging population with more chronic disease burden', 'Correct. An expansive pyramid (wide base) reflects high fertility and mortality, typical of low-income countries with many children and a high dependency ratio of young people. A constrictive pyramid (narrow base, older population) reflects low fertility and long life expectancy, with growing needs for chronic disease and elder care.'],
  ['Country Y will grow fastest', 'Low fertility suggests slow growth or decline.'],
  ['Both have stable populations with equal age structure', 'They differ.'],
  ['Country X has a longer life expectancy', 'Few older people suggest lower life expectancy.']
 ], a:2,
 k:'Population pyramids: expansive (wide base) = high fertility/mortality; constrictive (narrow base) = low fertility, aging, chronic disease.'
},
{
 id:'bs85', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A health ministry must choose between two programs with equal costs. Program A prevents deaths in young children from diarrheal disease. Program B improves quality of life in adults with chronic arthritis. Analysts combine years of life lost from early death with years lived with disability.',
 ask:'Which measure combines these two components into one number of healthy life lost?',
 c:[
  ['Number needed to treat', 'Not a burden measure.'],
  ['Incidence rate', 'Does not combine death and disability.'],
  ['Case fatality rate', 'Measures disease severity.'],
  ['Quality-adjusted life years gained', 'QALYs measure benefit gained, weighted by quality.'],
  ['Crude mortality rate', 'This does not include disability.'],
  ['Disability-adjusted life years (DALYs)', 'Correct. DALYs = years of life lost (premature death) + years lived with disability (weighted by severity); one DALY is one lost year of healthy life, used for global burden of disease. QALYs measure years of life gained adjusted for quality (1 = perfect health) and are used in cost-effectiveness analysis ($ per QALY). Life expectancy is the average expected years of life.']
 ], a:5,
 k:'DALY = YLL + YLD (burden lost); QALY = years × quality weight (benefit gained; cost per QALY).'
},
{
 id:'cv132', s:'Cardiovascular', d:'Pathology',
 q:'A 29-year-old man who is 198 cm tall with long fingers and a history of lens dislocation has sudden tearing chest pain radiating to his back. BP is 168/90 mm Hg in the right arm and 128/74 mm Hg in the left. CT angiography shows a dissection flap starting in the ascending aorta. He dies during surgery. Histology of the aortic wall is examined.',
 ask:'Which histologic finding is expected in the aortic media?',
 c:[
  ['Fibrinoid necrosis', 'Seen in malignant hypertension and vasculitis.'],
  ['Atherosclerotic plaque with calcification', 'Atherosclerosis causes abdominal aneurysms in older adults.'],
  ['Hyaline arteriolosclerosis', 'Seen in small arterioles with hypertension or diabetes.'],
  ['Fragmented elastic fibers with pools of mucoid ground substance (cystic medial degeneration)', 'Correct. In Marfan syndrome (FBN1, fibrillin-1), defective microfibrils weaken elastic fibers and increase TGF-β signaling, causing cystic medial degeneration: elastic fragmentation, smooth muscle loss and mucoid pools. This leads to aortic root dilation and type A dissection. β-blockers or ARBs (losartan) slow dilation; elective root repair is done when diameter reaches set thresholds.'],
  ['Granulomatous inflammation with giant cells', 'That is giant cell or Takayasu arteritis.'],
  ['Endarteritis obliterans of the vasa vasorum', 'That is syphilitic aortitis.']
 ], a:3,
 k:'Marfan: FBN1, ↑ TGF-β, cystic medial degeneration → aortic root dilation and dissection; β-blocker/losartan.'
},
{
 id:'cv133', s:'Cardiovascular', d:'Physiology',
 q:'A physiology class reviews fetal circulation. Blood from the placenta has the highest oxygen saturation of any fetal vessel (about 80%). It reaches the heart after bypassing much of the liver, and then much of it passes directly to the left atrium. A newborn with a cyanotic heart defect later depends on one of these fetal pathways remaining open.',
 ask:'Which pathway carries the most oxygenated blood from the IVC to the left heart?',
 c:[
  ['Ductus venosus to IVC, then through the foramen ovale to the left atrium', 'Correct. Oxygenated blood flows in the umbilical vein, bypasses the liver via the ductus venosus into the IVC, and is directed by the crista dividens through the foramen ovale to the left atrium, then the LV and aorta to supply the heart and brain. SVC blood goes to the RV, pulmonary artery and ductus arteriosus to the descending aorta. At birth, lung expansion lowers pulmonary resistance, LA pressure rises and the foramen ovale closes; the ductus arteriosus closes with high O2 and low prostaglandins.'],
  ['Pulmonary veins to the left atrium', 'Fetal lungs receive little blood.'],
  ['Ductus arteriosus to the ascending aorta', 'The ductus enters distal to the arch vessels.'],
  ['Hepatic portal vein to the right atrium only', 'Most oxygenated blood bypasses the liver.'],
  ['Umbilical arteries to the left atrium', 'Umbilical arteries carry deoxygenated blood to the placenta.'],
  ['SVC to the right ventricle to the ductus arteriosus', 'This carries less oxygenated blood to the lower body.']
 ], a:0,
 k:'Fetal circulation: umbilical vein → ductus venosus → IVC → foramen ovale → LA → LV → aorta (head/heart); SVC → RV → PA → ductus arteriosus.'
},
{
 id:'cv134', s:'Cardiovascular', d:'Microbiology',
 q:'A 52-year-old man who grew up in rural Bolivia in a mud-walled house has palpitations, dyspnea and leg swelling. ECG shows right bundle branch block and left anterior fascicular block with frequent ventricular ectopy. Echocardiography shows a dilated LV with an apical aneurysm. He also has trouble swallowing, and barium swallow shows a dilated esophagus. Serology is positive.',
 ask:'How was this infection most likely acquired?',
 c:[
  ['Ingestion of contaminated water', 'Not the usual route.'],
  ['Inhalation of bird droppings', 'That causes psittacosis or histoplasmosis.'],
  ['Feces of a reduviid ("kissing") bug rubbed into a bite wound or mucosa', 'Correct. Chagas disease is caused by Trypanosoma cruzi, transmitted by triatomine bugs that live in cracks of poor-quality housing; transfusion and congenital routes also occur. Acute disease may show a unilateral eyelid swelling (Romaña sign). Chronic disease causes dilated cardiomyopathy with apical aneurysm and conduction disease, megaesophagus and megacolon (destroyed myenteric neurons). Benznidazole or nifurtimox treats it.'],
  ['Bite of an Anopheles mosquito', 'That transmits malaria.'],
  ['Bite of a tsetse fly', 'That transmits African sleeping sickness (T. brucei).'],
  ['Bite of a sandfly', 'That transmits leishmaniasis.']
 ], a:2,
 k:'Chagas (T. cruzi, triatomine bug feces): dilated cardiomyopathy with apical aneurysm, RBBB, megaesophagus/megacolon; benznidazole/nifurtimox.'
},
{
 id:'cv135', s:'Cardiovascular', d:'Biochemistry',
 q:'A 6-year-old boy has recurrent episodes of severe abdominal pain. He has crops of yellow papules on his buttocks and elbows, and his liver and spleen are enlarged. Funduscopy shows creamy white retinal vessels. A blood sample left in the refrigerator overnight forms a creamy layer on top over clear plasma. Lipase was elevated during the last pain episode.',
 labs:[['Triglycerides','4,800 mg/dL'],['Total cholesterol','320 mg/dL'],['LDL','Normal'],['Post-heparin lipase activity','Absent']],
 ask:'What is the main risk this child faces, and what treatment is central?',
 c:[
  ['Hemolysis; splenectomy', 'Not the main issue.'],
  ['Tendon xanthomas; PCSK9 inhibitors', 'That is familial hypercholesterolemia.'],
  ['Acute pancreatitis; a very low-fat diet', 'Correct. Familial chylomicronemia (type I) is caused by lipoprotein lipase or ApoC-II deficiency (autosomal recessive). Chylomicrons cannot be cleared, causing very high triglycerides, a creamy plasma layer, eruptive xanthomas, lipemia retinalis, hepatosplenomegaly and recurrent pancreatitis. Atherosclerosis risk is not markedly increased. Treatment: diet very low in long-chain fat (medium-chain triglycerides can be used).'],
  ['Corneal opacities; LCAT replacement', 'That is LCAT deficiency.'],
  ['Premature coronary disease; statins', 'Coronary risk is not the main problem, and statins do little for chylomicrons.'],
  ['Neuropathy; vitamin E', 'That is abetalipoproteinemia.']
 ], a:2,
 k:'Type I hyperchylomicronemia: LPL or ApoC-II deficiency; TG >1,000, creamy layer, eruptive xanthomas, pancreatitis; very low-fat diet.'
},
{
 id:'cv136', s:'Cardiovascular', d:'Anatomy',
 q:'A 45-year-old woman with rheumatic mitral stenosis has had difficulty swallowing solid food for 2 months and recent hoarseness. Chest x-ray shows straightening of the left heart border and a double density behind the heart. Barium swallow shows a smooth extrinsic indentation of the mid-esophagus. Echocardiography shows a markedly enlarged left atrium.',
 ask:'Why does left atrial enlargement compress the esophagus?',
 c:[
  ['The left ventricle forms the posterior surface', 'The LV forms the apex and left border.'],
  ['The left atrium is the most posterior heart chamber and lies directly in front of the esophagus', 'Correct. The left atrium forms most of the base (posterior surface) of the heart and is separated from the esophagus only by the pericardium (oblique sinus). Enlargement (mitral stenosis, regurgitation) can cause dysphagia and compress the left recurrent laryngeal nerve (Ortner syndrome). This anatomy also allows transesophageal echocardiography to view the LA and its appendage clearly.'],
  ['The aortic arch compresses the esophagus at the diaphragm', 'Not the mechanism here.'],
  ['The right atrium is posterior and compresses the esophagus', 'The right atrium forms the right border.'],
  ['The right ventricle lies behind the esophagus', 'The RV is the most anterior chamber.'],
  ['Pulmonary arteries compress the esophagus', 'Not typical.']
 ], a:1,
 k:'Left atrium = most posterior chamber, next to esophagus; LA enlargement → dysphagia, hoarseness (Ortner); TEE views LA well.'
},
{
 id:'cv137', s:'Cardiovascular', d:'Physiology',
 q:'A 54-year-old woman had a mastectomy with axillary lymph node dissection and radiation 3 years ago. Her right arm has become progressively swollen and heavy. The swelling is non-pitting, and the skin is thickened with a peau d\'orange texture. She has no heart, kidney or liver disease. Venous ultrasound is normal.',
 ask:'Which Starling force change best explains the edema?',
 c:[
  ['Reduced lymphatic drainage leaves filtered fluid and protein in the interstitium, raising interstitial oncotic pressure', 'Correct. Normally slightly more fluid is filtered than reabsorbed, and lymphatics return the excess plus protein. Lymphatic obstruction (surgery, radiation, tumor, filariasis) causes lymphedema that is protein rich, becomes non-pitting and fibrotic, and increases risk of cellulitis and lymphangiosarcoma (Stewart-Treves). Treatment is compression and decongestive therapy.'],
  ['Increased capillary permeability from inflammation', 'Not the main mechanism.'],
  ['Decreased plasma oncotic pressure', 'Low albumin causes generalized edema.'],
  ['Increased plasma oncotic pressure', 'This would reduce edema.'],
  ['Decreased interstitial hydrostatic pressure', 'Interstitial pressure rises in edema.'],
  ['Increased capillary hydrostatic pressure from venous obstruction', 'Venous ultrasound is normal.']
 ], a:0,
 k:'Lymphedema: lymphatic obstruction (axillary dissection, radiation, filariasis), protein-rich non-pitting edema; Stewart-Treves angiosarcoma risk.'
},
{
 id:'cv138', s:'Cardiovascular', d:'Pathology',
 q:'A 44-year-old Black woman has had episodes of lightheadedness and one syncopal event. ECG shows complete heart block with a junctional escape rhythm. She has a history of bilateral hilar adenopathy found on a chest x-ray 5 years ago. Cardiac MRI shows patchy late gadolinium enhancement in the basal septum. FDG-PET shows active myocardial inflammation.',
 ask:'Which histologic finding is expected in an endomyocardial biopsy?',
 c:[
  ['Aschoff bodies with Anitschkow cells', 'That is rheumatic carditis.'],
  ['Caseating granulomas with acid-fast bacilli', 'That is tuberculosis.'],
  ['Noncaseating granulomas with epithelioid macrophages and giant cells', 'Correct. Cardiac sarcoidosis affects the conduction system (basal septum) and causes heart block, ventricular arrhythmias, sudden death and heart failure. Biopsy shows noncaseating granulomas (patchy, so sensitivity is low). Treatment: corticosteroids, pacemaker or ICD.'],
  ['Amyloid deposits with apple-green birefringence', 'That is cardiac amyloidosis.'],
  ['Myocyte disarray', 'That is hypertrophic cardiomyopathy.'],
  ['Eosinophilic infiltrates with necrosis', 'That is eosinophilic myocarditis.']
 ], a:2,
 k:'Cardiac sarcoidosis: basal septum granulomas → heart block, VT, sudden death; noncaseating granulomas; steroids, pacing/ICD.'
},
{
 id:'cv139', s:'Cardiovascular', d:'Pathology',
 q:'A 71-year-old man has coronary angiography through the femoral artery. Two weeks later he has painful purple discoloration of several toes with palpable pedal pulses, a lacy violaceous rash on his thighs, and rising creatinine. Labs show eosinophilia and low complement levels. Skin biopsy shows needle-shaped clefts in small arteries.',
 ask:'What is the most likely diagnosis?',
 c:[
  ['Contrast-associated nephropathy', 'This does not cause blue toes or livedo.'],
  ['Thrombotic thrombocytopenic purpura', 'No hemolysis or thrombocytopenia.'],
  ['Polyarteritis nodosa', 'PAN is a vasculitis without cholesterol clefts.'],
  ['Cholesterol crystal embolization from disrupted aortic plaques', 'Correct. Cholesterol embolization syndrome follows catheterization, vascular surgery or anticoagulation in patients with atherosclerosis. Crystals lodge in small arteries (skin: blue toes, livedo reticularis; kidney: AKI; gut; retina: Hollenhorst plaques), dissolving during tissue processing to leave biconvex clefts. Eosinophilia, eosinophiluria and low complement are common. Treatment is supportive with statins.'],
  ['Femoral artery thrombosis', 'Pedal pulses are palpable.'],
  ['Warfarin skin necrosis', 'He was not started on warfarin, and that causes necrosis of fatty areas.']
 ], a:3,
 k:'Cholesterol embolization: after angiography/vascular surgery; blue toes with pulses, livedo, AKI, eosinophilia, ↓ complement, cholesterol clefts.'
},
{
 id:'cv140', s:'Cardiovascular', d:'Physiology',
 q:'A 30-year-old man loses about 1.5 liters of blood from a gunshot wound. His BP falls from 124/78 to 90/60 mm Hg. Over the next hour, before transfusion, several compensatory hormonal responses occur to restore volume and pressure.',
 ask:'Which sequence best describes the renin-angiotensin response?',
 c:[
  ['Low renal perfusion and β1 stimulation release renin; angiotensin II constricts efferent arterioles and arterioles and stimulates aldosterone and ADH', 'Correct. Renin release from juxtaglomerular cells is triggered by low afferent arteriolar pressure, low NaCl at the macula densa and sympathetic β1 stimulation. Renin converts angiotensinogen to angiotensin I; ACE (lungs) makes angiotensin II, which acts via AT1 to constrict vessels (efferent > afferent, preserving GFR), increase proximal Na+ reabsorption, release aldosterone and ADH, and stimulate thirst.'],
  ['ACE inactivates angiotensin II', 'ACE converts angiotensin I to II.'],
  ['High NaCl at the macula densa stimulates renin', 'Low NaCl stimulates renin.'],
  ['ANP increases to raise blood pressure', 'ANP falls with low volume.'],
  ['Aldosterone increases potassium reabsorption', 'Aldosterone increases K+ secretion.'],
  ['Angiotensin II dilates efferent arterioles', 'It constricts efferent arterioles.']
 ], a:0,
 k:'Hypovolemia → renin (↓ perfusion, ↓ macula densa NaCl, β1) → AT II (vasoconstriction, efferent > afferent, aldosterone, ADH, thirst).'
},
{
 id:'cv141', s:'Cardiovascular', d:'Pathology',
 q:'A 50-year-old man has dyspnea and leg swelling. He has diabetes, hypogonadism and bronzed skin. Echocardiogram shows biventricular dilation with reduced ejection fraction. Cardiac MRI shows markedly reduced T2* signal in the myocardium. Liver enzymes are mildly elevated. Transferrin saturation is 88%, and ferritin is 3,400 ng/mL.',
 ask:'Which treatment can improve his cardiac function?',
 c:[
  ['Increase dietary vitamin C', 'Vitamin C increases iron absorption.'],
  ['Penicillamine', 'This chelates copper.'],
  ['Iron supplements', 'He is iron overloaded.'],
  ['Serial phlebotomy to remove excess iron', 'Correct. Hereditary hemochromatosis (HFE C282Y) causes iron deposition in myocytes, leading initially to diastolic dysfunction (restrictive) and later dilated cardiomyopathy and arrhythmias. Low T2* on MRI indicates myocardial iron. Phlebotomy (or chelation with deferoxamine/deferasirox when anemia prevents phlebotomy) can reverse cardiac dysfunction if started early.'],
  ['Heart transplant only, because damage is irreversible', 'Iron cardiomyopathy can improve with iron removal.'],
  ['Corticosteroids', 'Not indicated.']
 ], a:3,
 k:'Hemochromatosis cardiomyopathy: restrictive then dilated, low T2* on MRI; reversible with phlebotomy/chelation.'
},
{
 id:'cv142', s:'Cardiovascular', d:'Pharmacology',
 q:'A 62-year-old man of East Asian descent has a drug-eluting coronary stent placed after an MI and is started on aspirin and clopidogrel. Four months later he has stent thrombosis. Testing shows he is homozygous for a loss-of-function allele of a liver enzyme.',
 ask:'Which explanation and alternative are most appropriate?',
 c:[
  ['Switch to warfarin alone', 'Not appropriate for stent thrombosis prevention.'],
  ['He metabolizes clopidogrel too quickly to toxic levels', 'Poor metabolizers make too little active drug.'],
  ['Add omeprazole to increase clopidogrel effect', 'Omeprazole reduces activation.'],
  ['He cannot convert the clopidogrel prodrug to its active form via CYP2C19; switch to ticagrelor or prasugrel', 'Correct. Clopidogrel is a prodrug activated by CYP2C19; poor metabolizers (common in East Asian populations) have less P2Y12 inhibition and more stent thrombosis. Prasugrel (also a prodrug, but less CYP2C19-dependent) or ticagrelor (direct, reversible P2Y12 antagonist) are alternatives. Omeprazole inhibits CYP2C19 and can reduce clopidogrel effect.'],
  ['He has aspirin resistance from COX-2 overexpression', 'The genetic finding points to clopidogrel.'],
  ['Clopidogrel acts on GPIIb/IIIa', 'Clopidogrel blocks the P2Y12 ADP receptor.']
 ], a:3,
 k:'Clopidogrel: prodrug activated by CYP2C19; poor metabolizers → stent thrombosis; use ticagrelor/prasugrel; omeprazole interacts.'
},
{
 id:'cv143', s:'Cardiovascular', d:'Physiology',
 q:'A 58-year-old man collapses at a shopping mall 1 hour after onset of chest pressure. A bystander starts CPR, and the automated external defibrillator analyzes a chaotic, irregular waveform without QRS complexes and advises a shock. After one shock, a pulse returns. Angiography shows an occluded left anterior descending artery.',
 ex:[{t:'ecg',title:'AED rhythm strip',rhythm:'vfib'}],
 ask:'Which mechanism best explains this early arrhythmia?',
 c:[
  ['Papillary muscle rupture', 'This causes acute mitral regurgitation days later.'],
  ['Sinus node dysfunction', 'Not the cause of VF.'],
  ['Pericarditis', 'Pericarditis does not cause VF arrest.'],
  ['Ischemia causes heterogeneous depolarization and conduction slowing, allowing reentry and ventricular fibrillation', 'Correct. Most sudden cardiac deaths result from ventricular fibrillation, usually from coronary artery disease, often in the first hour of an acute MI. Ischemic myocytes lose K+ (raising extracellular K+), partially depolarize and conduct slowly and unevenly, creating multiple reentrant wavelets. Early defibrillation is the key determinant of survival; ICDs prevent sudden death in high-risk patients.'],
  ['Cardiac tamponade from free wall rupture', 'Rupture occurs days later with pulseless electrical activity.'],
  ['Complete heart block from AV nodal ischemia', 'The rhythm is VF, not a slow escape rhythm.']
 ], a:3,
 k:'Sudden cardiac death: VF from ischemia (first hour of MI), reentry from heterogeneous depolarization; early defibrillation, ICD.'
},
{
 id:'en102', s:'Endocrine', d:'Pathology',
 q:'A 64-year-old man who smokes has confusion, constipation and polyuria for 2 weeks. Chest CT shows a central cavitating lung mass. Bone scan shows no metastases. Labs are shown.',
 labs:[['Calcium','14.2 mg/dL'],['Phosphate','2.2 mg/dL'],['PTH','8 pg/mL (low)'],['PTHrP','High'],['1,25-(OH)2 vitamin D','Low-normal'],['Creatinine','1.6 mg/dL']],
 ask:'What is the mechanism of his hypercalcemia, and what is the best first treatment?',
 c:[
  ['Familial hypocalciuric hypercalcemia; observation', 'PTH would be normal or high.'],
  ['Osteolytic metastases; radiation', 'No bone metastases.'],
  ['Milk-alkali syndrome; stop calcium', 'Not consistent.'],
  ['Primary hyperparathyroidism; parathyroidectomy', 'PTH is suppressed.'],
  ['Tumor PTH-related peptide acts on PTH receptors in bone and kidney; give IV normal saline, then a bisphosphonate or calcitonin', 'Correct. Humoral hypercalcemia of malignancy (most common mechanism) occurs with squamous cell cancers (lung, head and neck), renal and breast cancers. PTHrP raises bone resorption and renal calcium reabsorption, suppressing PTH. Other mechanisms: osteolytic metastases (myeloma, breast), calcitriol production (lymphomas) and rarely ectopic PTH. Treatment: aggressive saline, calcitonin (rapid, short), zoledronic acid or denosumab.'],
  ['Calcitriol made by lymphoma cells; glucocorticoids', 'Calcitriol is not high.']
 ], a:4,
 k:'Hypercalcemia of malignancy: PTHrP (squamous cell), low PTH; osteolysis (myeloma), calcitriol (lymphoma); saline, calcitonin, bisphosphonate.'
},
{
 id:'en103', s:'Endocrine', d:'Pharmacology',
 q:'A 48-year-old woman with type 2 diabetes takes metformin and empagliflozin. She had a laparoscopic cholecystectomy 2 days ago and has eaten little since. She now has nausea, vomiting and rapid breathing. Labs are shown.',
 labs:[['Glucose','182 mg/dL'],['pH','7.14'],['Bicarbonate','9 mEq/L'],['Anion gap','26'],['β-hydroxybutyrate','6.2 mmol/L'],['Lactate','1.4 mmol/L']],
 ask:'Which mechanism best explains why her glucose is only mildly high?',
 c:[
  ['Renal tubular acidosis from empagliflozin', 'The anion gap is high from ketones.'],
  ['SGLT2 inhibition causes continued urinary glucose loss while low insulin and high glucagon drive ketogenesis', 'Correct. SGLT2 inhibitors (-gliflozins) block proximal tubule glucose reabsorption. In stress, fasting or insulin reduction, they cause euglycemic DKA: glucose is near normal because it is lost in urine, but low insulin/glucagon ratio promotes lipolysis and ketone production; SGLT2 inhibitors also raise glucagon. Hold them 3 days before surgery. Other effects: genital mycotic infections, UTIs, volume depletion; benefits in heart failure and CKD.'],
  ['Alcoholic ketoacidosis', 'No alcohol use.'],
  ['Metformin-associated lactic acidosis', 'Lactate is normal.'],
  ['Starvation ketosis', 'Starvation ketosis does not cause severe acidosis.'],
  ['Hyperosmolar hyperglycemic state', 'HHS has very high glucose without significant ketosis.']
 ], a:1,
 k:'SGLT2 inhibitors: euglycemic DKA (fasting/surgery), genital infections, UTI, volume loss; hold 3 days before surgery.'
},
{
 id:'en104', s:'Endocrine', d:'Behavioral science',
 q:'A 34-year-old woman with obesity (BMI 41), prediabetes and hypertension comes for a visit. She says she avoided coming in for 3 years because a previous clinician blamed every symptom on her weight and made comments in front of staff. She wants help but feels ashamed.',
 ask:'What is the most appropriate approach?',
 c:[
  ['Refer her directly to surgery without discussion', 'Shared decision-making is needed.'],
  ['Avoid discussing weight to prevent discomfort', 'Obesity is a treatable disease and should be discussed with consent.'],
  ['Use the term "morbidly obese" in her chart summary', 'Person-first, nonjudgmental language is preferred.'],
  ['Weigh her in the hallway', 'Weigh privately.'],
  ['Explain that her health problems are entirely due to her weight', 'This repeats the stigma.'],
  ['Acknowledge her experience, ask permission before discussing weight, use person-first language and set shared goals', 'Correct. Weight stigma is common in health care and leads to avoidance, poorer outcomes and less trust. Good practice: ask permission to discuss weight, use neutral person-first language ("person with obesity"), focus on health goals rather than blame, use appropriately sized equipment, and offer evidence-based treatment (lifestyle, GLP-1 receptor agonists, bariatric surgery when indicated).']
 ], a:5,
 k:'Weight stigma harms care; ask permission, person-first language, shared goals, offer evidence-based obesity treatment.'
},
{
 id:'en105', s:'Endocrine', d:'Pharmacology',
 q:'A 72-year-old woman has severe osteoporosis (T-score −3.6) with two vertebral fractures despite 4 years of alendronate. Her physician starts a daily subcutaneous injection that, given intermittently, increases bone formation more than resorption.',
 ask:'Which drug is this, and which adverse effect or limit applies?',
 c:[
  ['Raloxifene, a SERM; increases DVT risk', 'Raloxifene is antiresorptive.'],
  ['Teriparatide, a PTH analog; can cause transient hypercalcemia and is usually limited to about 2 years', 'Correct. Intermittent PTH (teriparatide) or PTHrP analog (abaloparatide) stimulates osteoblasts more than osteoclasts (anabolic), increasing bone mass; continuous PTH causes resorption. Side effects: transient hypercalcemia, orthostasis. Osteosarcoma was seen in rats, so it is avoided in Paget disease, prior radiation and open epiphyses. Romosozumab (anti-sclerostin) is another anabolic option.'],
  ['Zoledronic acid; osteonecrosis of the jaw', 'This is an IV bisphosphonate (antiresorptive).'],
  ['Calcitonin; cancer risk', 'Calcitonin is weak and not anabolic.'],
  ['Denosumab, a RANKL antibody; rebound fractures when stopped', 'Denosumab is antiresorptive.'],
  ['Continuous PTH infusion; increased bone formation', 'Continuous PTH causes resorption.']
 ], a:1,
 k:'Teriparatide (intermittent PTH analog): anabolic, ~2-year limit; transient hypercalcemia; avoid with osteosarcoma risk (Paget, radiation).'
},
{
 id:'en106', s:'Endocrine', d:'Pharmacology',
 q:'A 19-year-old college student with type 1 diabetes uses a basal-bolus regimen. Fasting glucose is controlled, but glucose rises to 260 mg/dL 2 hours after meals. She injects her mealtime insulin as she finishes eating. Her physician reviews insulin types.',
 ex:[{t:'line',title:'Insulin action profiles (schematic)',x:{label:'Hours after injection',min:0,max:24,step:4},y:{label:'Relative effect',min:0,max:10},series:[{name:'Rapid (lispro)',pts:[[0,0],[0.5,5],[1.5,9],[3,4],[5,0.5],[6,0]]},{name:'Regular',pts:[[0,0],[1,3],[3,7],[6,3],[8,0.5],[10,0]]},{name:'NPH',pts:[[0,0],[2,2],[6,6],[10,4],[16,1],[18,0]]},{name:'Glargine',dash:true,pts:[[0,0],[2,3],[4,3.5],[24,3.5]]}]}],
 ask:'Which change best improves her post-meal glucose?',
 c:[
  ['Increase NPH at night', 'This does not address postmeal peaks.'],
  ['Add a sulfonylurea', 'Sulfonylureas need functioning β cells.'],
  ['Stop basal insulin', 'Basal insulin is required in type 1 diabetes.'],
  ['Switch the mealtime insulin to glargine', 'Glargine is basal with no peak.'],
  ['Inject regular insulin after meals', 'Regular insulin is slower.'],
  ['Give rapid-acting insulin 0–15 minutes before eating', 'Correct. Rapid-acting analogs (lispro, aspart, glulisine) have amino acid changes that reduce hexamer formation, so they act in ~15 minutes, peak at 1–2 hours and last 3–5 hours; giving them before meals matches the meal glucose rise. Regular insulin starts in 30–60 minutes. NPH is intermediate with a peak. Long-acting glargine and detemir give flat basal coverage; degludec lasts >40 hours.']
 ], a:5,
 k:'Insulin: rapid (lispro/aspart/glulisine) 15 min onset, give before meals; regular 30–60 min; NPH intermediate; glargine/detemir/degludec basal.'
},
{
 id:'en107', s:'Endocrine', d:'Pathology',
 q:'A 40-year-old woman had bilateral adrenalectomy 3 years ago for Cushing disease that persisted after pituitary surgery. She takes hydrocortisone and fludrocortisone. She now has increasing skin darkening, headaches and loss of her peripheral vision. ACTH is 2,800 pg/mL. MRI shows a 2.5-cm pituitary mass extending above the sella.',
 ask:'What is the most likely explanation?',
 c:[
  ['Sheehan syndrome', 'That is pituitary infarction after delivery.'],
  ['Loss of cortisol negative feedback allowed the corticotroph adenoma to grow and secrete large amounts of ACTH and POMC-derived MSH', 'Correct. Nelson syndrome (corticotroph tumor progression) occurs after bilateral adrenalectomy for Cushing disease. Without cortisol feedback, the residual ACTH adenoma enlarges, causing hyperpigmentation (ACTH and MSH from POMC), mass effects (bitemporal hemianopia, headache) and very high ACTH. Treatment: pituitary surgery or radiation; prophylactic pituitary radiation can reduce risk.'],
  ['Excess hydrocortisone dosing', 'Excess glucocorticoids would suppress ACTH.'],
  ['Primary adrenal insufficiency from autoimmunity', 'Her adrenals were removed, and this does not explain the mass.'],
  ['Prolactinoma', 'Prolactinomas do not cause hyperpigmentation.'],
  ['Ectopic ACTH from small cell carcinoma', 'The source is a pituitary mass.']
 ], a:1,
 k:'Nelson syndrome: after bilateral adrenalectomy for Cushing disease, ACTH adenoma grows → hyperpigmentation, mass effects, very high ACTH.'
},
{
 id:'en108', s:'Endocrine', d:'Histology',
 q:'A histology student examines the endocrine pancreas. In an islet of Langerhans, immunostaining shows cells in the center producing one hormone, cells at the periphery producing a second hormone, and scattered cells producing a third that inhibits the other two by paracrine signaling.',
 ask:'Which statement about islet cells is most accurate?',
 c:[
  ['β cells (insulin) are central, α cells (glucagon) are peripheral and δ cells make somatostatin', 'Correct. β cells are most numerous and central; α cells are peripheral; δ cells (somatostatin) are scattered and inhibit insulin and glucagon. Blood flows from the center to the periphery, so insulin reaches α cells and suppresses glucagon. PP cells make pancreatic polypeptide. Islets come from endoderm (pancreatic buds). In type 1 diabetes, β cells are selectively destroyed.'],
  ['δ cells produce glucagon', 'δ cells make somatostatin.'],
  ['α cells are central and produce insulin', 'α cells make glucagon and are peripheral.'],
  ['Blood flows from periphery to center', 'Flow is from β-cell core outward.'],
  ['β cells produce somatostatin', 'β cells make insulin and amylin.'],
  ['Islets are derived from neural crest', 'Islets come from endoderm.']
 ], a:0,
 k:'Islets: β (insulin, central), α (glucagon, peripheral), δ (somatostatin, paracrine inhibition); core-to-mantle blood flow.'
},
{
 id:'en109', s:'Endocrine', d:'Pathology',
 q:'A 42-year-old woman has palpitations, weight loss and tremor. TSH is suppressed and free T4 is high. The thyroid gland is normal on exam and ultrasound, and radioactive iodine uptake over the neck is very low. Thyroglobulin is high, which argues against exogenous thyroid hormone. Pelvic exam reveals a left adnexal mass, and whole-body uptake imaging shows tracer concentrated in the pelvis.',
 ask:'What is the most likely cause?',
 c:[
  ['TSH-secreting pituitary adenoma', 'TSH would be normal or high.'],
  ['Struma ovarii, a teratoma containing functioning thyroid tissue', 'Correct. Struma ovarii is a monodermal mature teratoma made mostly of thyroid tissue; it rarely causes hyperthyroidism. Low neck uptake with high thyroglobulin points to an ectopic source rather than thyroiditis or factitious use (which has low thyroglobulin). Treatment is surgical removal.'],
  ['Factitious thyrotoxicosis', 'Thyroglobulin would be low.'],
  ['Subacute thyroiditis', 'Thyroiditis would cause a tender gland and no pelvic uptake.'],
  ['Graves disease', 'Graves causes diffusely high neck uptake.'],
  ['Choriocarcinoma with hCG excess', 'This causes high hCG and diffuse thyroid uptake.']
 ], a:1,
 k:'Low neck uptake thyrotoxicosis: thyroiditis, factitious (low thyroglobulin), struma ovarii (pelvic uptake), iodine load.'
},
{
 id:'en110', s:'Endocrine', d:'Physiology',
 q:'A 22-year-old man with type 1 diabetes has had fever, cough and vomiting for 2 days and skipped insulin because he was not eating. He is drowsy with deep, rapid breathing and a fruity breath odor. BP is 98/60 mm Hg. Chest x-ray shows a right lower lobe infiltrate.',
 labs:[['Glucose','540 mg/dL'],['Sodium','129 mEq/L'],['Potassium','5.8 mEq/L'],['Bicarbonate','8 mEq/L'],['Anion gap','28'],['pH','7.08']],
 ask:'Before starting insulin infusion, which statement about his potassium is most accurate?',
 c:[
  ['Total body potassium is depleted even though serum potassium is high, so potassium will fall with insulin and must be monitored and replaced', 'Correct. In DKA, insulin deficiency and acidosis shift K+ out of cells, and osmotic diuresis wastes K+, so total body stores are low. Insulin moves K+ back into cells. If K+ is <3.3 mEq/L, replace it before insulin. Treatment: IV fluids, insulin, K+ replacement, and treatment of the trigger (here pneumonia). Pseudohyponatremia results from hyperglycemia.'],
  ['Bicarbonate should be given routinely', 'Bicarbonate is only for very severe acidosis.'],
  ['Insulin should be stopped once glucose reaches 250', 'Continue insulin with dextrose until the anion gap closes.'],
  ['Potassium will rise further with insulin', 'Insulin lowers serum K+.'],
  ['The sodium of 129 means true hyponatremia needing hypertonic saline', 'Correct the sodium for glucose.'],
  ['He has excess total body potassium and needs a binder', 'Total body K+ is depleted.']
 ], a:0,
 k:'DKA: serum K+ high but total body K+ low; insulin drops K+; replace K+ (hold insulin if <3.3); continue insulin until gap closes; treat trigger.'
},
{
 id:'en111', s:'Endocrine', d:'Biochemistry',
 q:'A student studying DKA measures ketones in a patient. The urine nitroprusside test is only weakly positive, but serum β-hydroxybutyrate is very high. After treatment begins, the nitroprusside test becomes more strongly positive even as the patient improves.',
 ask:'Which explanation is correct?',
 c:[
  ['The patient is getting worse', 'The rising test reflects conversion, not worsening.'],
  ['Nitroprusside detects acetoacetate, not β-hydroxybutyrate; as NADH falls with treatment, β-hydroxybutyrate is converted back to acetoacetate', 'Correct. In hepatic mitochondria, fatty acid β-oxidation produces acetyl-CoA → HMG-CoA → acetoacetate, which is reduced to β-hydroxybutyrate when NADH is high (DKA, alcohol). Nitroprusside reacts with acetoacetate (and acetone) only. Measuring serum β-hydroxybutyrate is more accurate. The liver cannot use ketones because it lacks succinyl-CoA:3-ketoacid CoA transferase (thiophorase).'],
  ['Ketones are made in muscle mitochondria', 'Ketogenesis occurs in the liver.'],
  ['β-hydroxybutyrate is converted into glucose by the liver', 'Ketones are not gluconeogenic.'],
  ['Acetone is the main ketone in DKA', 'β-hydroxybutyrate is the main ketone.'],
  ['Nitroprusside detects only β-hydroxybutyrate', 'It detects acetoacetate.']
 ], a:1,
 k:'Ketogenesis: liver mitochondria (HMG-CoA synthase); high NADH favors β-OHB; nitroprusside detects acetoacetate only; liver lacks thiophorase.'
},
{
 id:'et107', s:'Ethics & communication', d:'Ethics',
 q:'A 58-year-old woman tells her new primary care physician that her previous physician in the same practice dismissed her chest pain, made condescending remarks and did not order tests. She wants the new physician to agree that the other doctor is incompetent. The new physician reviews the chart, which shows a normal stress test was ordered and completed.',
 ask:'What is the most appropriate response?',
 c:[
  ['Transfer her to another practice', 'Not needed.'],
  ['Refuse to discuss it', 'Her concerns should be heard.'],
  ['Agree that the colleague is incompetent', 'Judging without facts is unprofessional.'],
  ['Defend the colleague and say she misunderstood', 'This dismisses her experience.'],
  ['Listen and acknowledge her feelings, address her current concerns, avoid judging the colleague without full facts, and explain how she can give feedback to the practice', 'Correct. When a patient complains about a colleague, the physician should listen empathetically, avoid criticizing or defending the colleague without full information, focus on the patient\'s care, and direct the complaint to the proper channel (practice manager, patient relations). If there is evidence of impairment or dangerous practice, the physician has a duty to report it.'],
  ['Report the colleague to the state medical board immediately', 'There is no evidence of misconduct requiring board report.']
 ], a:4,
 k:'Complaints about colleagues: listen, acknowledge, don\'t judge without facts, focus on care, direct to proper channel; report true impairment or danger.'
},
{
 id:'et108', s:'Ethics & communication', d:'Ethics',
 q:'A 45-year-old uninsured man is seen in the emergency department with chest pain. An acute MI is ruled out, but he has newly diagnosed hypertension and diabetes. He says he cannot afford medications or follow-up and asks whether he should just skip treatment.',
 ask:'What is the most appropriate response?',
 c:[
  ['Prescribe the newest brand-name drugs', 'Cost would prevent adherence.'],
  ['Admit him to the hospital for free medications', 'Not appropriate use of admission.'],
  ['Discuss low-cost generic options, connect him with a social worker for charity care, community health centers and insurance eligibility', 'Correct. Physicians should address cost barriers directly: choose inexpensive generics ($4 lists), refer to financial counselors and social work, community health centers (sliding-scale fees), and help with Medicaid or marketplace enrollment. EMTALA requires emergency screening and stabilization regardless of ability to pay.'],
  ['Give him free samples indefinitely', 'Samples are not a sustainable plan.'],
  ['Tell him treatment is unnecessary', 'Treatment is necessary.'],
  ['Refuse follow-up because of nonpayment', 'Not ethical.']
 ], a:2,
 k:'Uninsured patients: address costs (generics, social work, community health centers, insurance enrollment); EMTALA covers emergency care.'
},
{
 id:'et109', s:'Ethics & communication', d:'Ethics',
 q:'A 30-year-old woman who is undocumented brings her 4-year-old son to a clinic with a high fever and ear pain. She hesitates to give her address and asks whether the clinic will report her immigration status. The boy needs antibiotics and follow-up.',
 ask:'What is the most appropriate response?',
 c:[
  ['Ask about her immigration status for the chart', 'Not relevant to care.'],
  ['Refuse care until she provides an address', 'Care should not be withheld.'],
  ['Reassure her that the visit is about her son\'s health, that clinicians do not report immigration status, and provide full care', 'Correct. Physicians have a duty to care for patients regardless of immigration status and should not act as immigration agents. Fear of reporting keeps families from care. Medical information is protected; emergency care is required under EMTALA, and many states fund care for children regardless of status.'],
  ['Treat only if she pays in cash first', 'Not appropriate.'],
  ['Refer her to the emergency department because the clinic cannot see her', 'There is no reason to refuse.'],
  ['Report her to immigration authorities', 'Not part of the physician\'s role.']
 ], a:2,
 k:'Undocumented patients: provide care, reassure confidentiality, physicians do not enforce immigration law.'
},
{
 id:'et110', s:'Ethics & communication', d:'Behavioral science',
 q:'A 52-year-old woman with newly diagnosed stage II breast cancer tells her oncologist she wants to treat it with a special diet, high-dose vitamin C infusions and herbal remedies instead of surgery and chemotherapy. She has decision-making capacity. She says her friend was cured this way.',
 ask:'What is the most appropriate response?',
 c:[
  ['Ignore her request and schedule surgery', 'This violates autonomy.'],
  ['Tell her you will no longer treat her', 'Abandonment is unethical.'],
  ['Seek a court order to force treatment', 'Competent adults may refuse.'],
  ['Refer her for a psychiatric evaluation', 'Disagreement is not incapacity.'],
  ['Agree that alternative treatment is equally effective', 'This is inaccurate.'],
  ['Explore her beliefs and fears, explain the expected benefit of standard therapy and the lack of evidence for the alternatives, and keep the relationship open', 'Correct. A capable patient can refuse treatment, but informed refusal requires understanding risks and benefits. Physicians should explore reasons (fear, prior experiences), correct misinformation respectfully, discuss complementary therapies that can be used alongside standard care, check for harmful interactions and offer continued follow-up.']
 ], a:5,
 k:'Patient choosing alternative medicine: explore beliefs, give accurate information, respect informed refusal, stay engaged; check interactions.'
},
{
 id:'et111', s:'Ethics & communication', d:'Ethics',
 q:'A 49-year-old man with metastatic pancreatic cancer that progressed on two lines of chemotherapy reads about an experimental drug in a phase II trial. He asks his oncologist to get him the drug. He does not meet the trial\'s eligibility criteria because of liver metastases.',
 ask:'What is the most appropriate response?',
 c:[
  ['Discuss the limits of the evidence, look for other trials he qualifies for, and explore expanded-access (compassionate use) if available, while discussing palliative care goals', 'Correct. Physicians should help patients access appropriate trials and explain that phase II drugs have uncertain benefit and risk. Expanded access programs (and Right to Try laws) can provide investigational drugs outside trials for serious conditions when no alternatives exist, with sponsor agreement. Discussions should include goals of care and palliative care.'],
  ['Change his records so he qualifies', 'Falsifying data is unethical.'],
  ['Tell him there are no options and stop discussing it', 'Other pathways and goals should be discussed.'],
  ['Enroll him in the trial despite ineligibility', 'Eligibility criteria protect patients and data integrity.'],
  ['Obtain the drug from an overseas website', 'Unregulated sources are unsafe.'],
  ['Promise that the drug will work', 'Benefit is uncertain.']
 ], a:0,
 k:'Investigational drug requests: explain uncertainty, seek eligible trials or expanded access, discuss goals and palliative care; never falsify eligibility.'
},
{
 id:'et112', s:'Ethics & communication', d:'Ethics',
 q:'A 38-year-old woman with treatment-resistant depression has failed several antidepressants. Her psychiatrist considers prescribing a drug approved for another condition, which has supportive evidence from small trials for her situation.',
 ask:'Which statement about off-label prescribing is most accurate?',
 c:[
  ['Manufacturers can freely advertise off-label uses', 'Manufacturer promotion is restricted.'],
  ['It is illegal for physicians', 'Physicians may prescribe off-label.'],
  ['Disclosure of off-label status is not needed', 'Patients should be informed.'],
  ['It is legal and common when supported by evidence; the physician should explain that the use is off-label, the evidence and the risks', 'Correct. FDA approval covers labeled indications, but physicians may prescribe for other uses when supported by evidence and sound judgment (e.g., gabapentin for neuropathic pain, many pediatric uses). Informed consent should include the off-label status, expected benefit, uncertainty and side effects. Manufacturers may not promote off-label uses.'],
  ['It requires IRB approval', 'Routine off-label prescribing is not research.'],
  ['It is allowed only in children', 'It is used in all age groups.']
 ], a:3,
 k:'Off-label prescribing: legal with evidence; disclose off-label status, evidence and risks; manufacturers cannot promote it.'
},
{
 id:'et113', s:'Ethics & communication', d:'Ethics',
 q:'A 66-year-old man in a rural area has a follow-up visit for heart failure by video. Before starting, the physician reviews the requirements for this type of visit. The patient asks whether his wife can sit in and whether the visit is private.',
 ask:'Which practice is most appropriate?',
 c:[
  ['Assume the standard of care is lower for telehealth', 'The same standard applies.'],
  ['Confirm identity and location, obtain consent for telehealth, use a secure platform, ask whom he wants present, and explain limits such as the inability to do a full exam', 'Correct. Telemedicine follows the same standards of care, confidentiality and consent as in-person visits. Physicians should verify identity and location (licensing and emergency planning), use HIPAA-compliant platforms, document consent, respect the patient\'s choices about who is present and arrange in-person care when needed.'],
  ['Refuse to let his wife join', 'The patient may choose to include her.'],
  ['Use any public social media video app', 'Use a secure platform.'],
  ['Skip consent because it is a follow-up', 'Consent should be documented as required.'],
  ['Record the visit without telling him', 'Recording needs consent.']
 ], a:1,
 k:'Telemedicine: same standard of care; verify identity/location, consent, secure platform, patient chooses who is present.'
},
{
 id:'et114', s:'Ethics & communication', d:'Behavioral science',
 q:'An 86-year-old man with severe hearing loss is being told about a new diagnosis of bladder cancer. His daughter starts answering for him. He nods but seems confused. He does not have his hearing aids today. He reads well.',
 ask:'What is the most appropriate way to communicate with him?',
 c:[
  ['Use complex medical terms to be precise', 'Plain language is preferred.'],
  ['Shout so he can hear', 'Shouting distorts speech.'],
  ['Speak only to the daughter', 'The patient should be addressed directly.'],
  ['Face him in a quiet, well-lit room, speak slowly in a low pitch, use a pocket amplifier or written notes, and check understanding with teach-back while addressing him directly', 'Correct. For hearing loss: reduce background noise, face the patient so he can lip-read, speak clearly and slowly at a lower pitch (do not shout), use assistive devices or written communication, and confirm understanding with teach-back. Speak to the patient, not the family member, unless he chooses otherwise.'],
  ['Postpone telling him about the diagnosis indefinitely', 'He has a right to the information.'],
  ['Assume his nodding means he understands', 'Nodding does not confirm understanding.']
 ], a:3,
 k:'Hearing loss: face patient, quiet room, slow low-pitched speech, amplifier/written notes, teach-back; address the patient directly.'
},
{
 id:'et115', s:'Ethics & communication', d:'Ethics',
 q:'A pharmaceutical representative visits a family medicine clinic and offers to provide a catered lunch for the staff, free samples of a new brand-name diabetes drug, and an all-expenses-paid trip to a resort "educational conference" for the physician.',
 ask:'Which offer should the physician decline?',
 c:[
  ['The paid resort trip', 'Correct. Gifts from industry can influence prescribing even when small. Professional guidelines allow modest gifts that benefit patients (e.g., educational materials) and samples used for patients, but reject gifts with substantial value such as paid travel and leisure, cash or gifts tied to prescribing. Industry payments to physicians are publicly reported (Open Payments). Many institutions also restrict meals.'],
  ['Reading the drug\'s package insert', 'Not a gift.'],
  ['A pen with the drug logo', 'Many institutions discourage it, but it is far less concerning than paid travel.'],
  ['Educational brochures for patients', 'Educational items for patients are generally acceptable.'],
  ['A textbook for the clinic library', 'Modest educational gifts are often acceptable.'],
  ['Free samples given to patients in need', 'Samples for patients are allowed, though they may influence choices.']
 ], a:0,
 k:'Industry gifts: decline substantial value (paid travel, cash); modest patient-benefit items may be allowed; payments are publicly reported.'
},
{
 id:'et116', s:'Ethics & communication', d:'Ethics',
 q:'A third-year medical student is asked by the resident to obtain consent for a central line and to introduce herself as "Doctor" to make the patient feel comfortable. The patient asks the student whether she has done this many times.',
 ask:'What is the most appropriate response by the student?',
 c:[
  ['Introduce herself as a medical student, be honest about her experience, and involve the supervising physician for the consent discussion', 'Correct. Students must identify themselves accurately; patients have the right to know who is caring for them and to refuse student involvement. Informed consent for procedures should be obtained by someone able to answer questions about the procedure, usually the person performing it. Honesty supports trust.'],
  ['Refuse to talk to the patient', 'She can participate honestly.'],
  ['Obtain consent alone without answering questions', 'Consent requires answering questions.'],
  ['Introduce herself as "Doctor" as instructed', 'Misrepresentation is dishonest.'],
  ['Say she has done many procedures', 'Lying is unethical.'],
  ['Have the patient sign without explanation', 'Consent requires understanding.']
 ], a:0,
 k:'Students: identify themselves accurately, be honest about experience; consent by someone able to explain the procedure.'
},
{
 id:'gi119', s:'Gastrointestinal', d:'Histology',
 q:'A histology student examines the base of small intestinal crypts and sees pyramid-shaped cells with large, bright eosinophilic apical granules. These cells are most numerous in the ileum. A research paper links mutations affecting these cells\' function and autophagy (NOD2, ATG16L1) to a chronic inflammatory bowel disease.',
 ask:'What do these cells secrete?',
 c:[
  ['Secretin', 'S cells make secretin.'],
  ['Defensins, lysozyme and other antimicrobial peptides', 'Correct. Paneth cells at crypt bases secrete α-defensins, lysozyme and phospholipase A2 to control gut bacteria, and support intestinal stem cells. Defects (NOD2, ATG16L1) are linked to ileal Crohn disease. Goblet cells make mucus; enteroendocrine cells make hormones (CCK, secretin, GIP); M cells sample antigen over Peyer patches.'],
  ['Intrinsic factor', 'Gastric parietal cells make it.'],
  ['IgA', 'Plasma cells make IgA; epithelium transports it.'],
  ['Mucin', 'Goblet cells secrete mucus.'],
  ['Bicarbonate-rich mucus', 'Brunner glands secrete this in the duodenum.']
 ], a:1,
 k:'Paneth cells: crypt bases, eosinophilic granules, defensins and lysozyme; NOD2/ATG16L1 defects in Crohn disease.'
},
{
 id:'gi120', s:'Gastrointestinal', d:'Pathology',
 q:'A 52-year-old woman has severe itching, fatigue and dry eyes and mouth. Exam shows hyperpigmented skin, xanthelasma and hepatomegaly. Ultrasound shows normal bile ducts. Labs show alkaline phosphatase 620 U/L, GGT 480 U/L, bilirubin 1.4 mg/dL, total cholesterol 310 mg/dL and positive antimitochondrial antibodies. Liver biopsy shows lymphocytic destruction of small intrahepatic bile ducts with granulomas.',
 ask:'What is the first-line treatment, and what complication should be screened for?',
 c:[
  ['Ursodeoxycholic acid; osteoporosis and fat-soluble vitamin deficiency', 'Correct. Primary biliary cholangitis is an autoimmune destruction of small intrahepatic bile ducts in middle-aged women (AMA against pyruvate dehydrogenase E2), with pruritus, fatigue, hypercholesterolemia and xanthomas, and associations with Sjögren and Hashimoto. Ursodiol slows progression; obeticholic acid is second-line. Cholestasis reduces vitamin D/A/E/K absorption, and osteoporosis is common.'],
  ['Corticosteroids; colorectal cancer', 'Steroids treat autoimmune hepatitis; colon cancer screening is linked to PSC with UC.'],
  ['Phlebotomy; hepatocellular carcinoma', 'That treats hemochromatosis.'],
  ['Antivirals; HCC', 'Not viral.'],
  ['ERCP stenting; cholangiocarcinoma', 'Large ducts are normal; that fits PSC.'],
  ['Cholecystectomy; gallbladder cancer', 'Not indicated.']
 ], a:0,
 k:'PBC: middle-aged women, AMA+, small intrahepatic duct destruction with granulomas, pruritus, ↑ cholesterol; ursodiol; screen bone density, ADEK.'
},
{
 id:'gi121', s:'Gastrointestinal', d:'Microbiology',
 q:'Six coworkers develop nausea and vomiting about 2 hours after sharing fried rice that had been left at room temperature overnight after cooking and then reheated briefly. They have no fever and recover within 24 hours. Cultures of the leftover rice grow a gram-positive spore-forming rod.',
 ask:'Which mechanism explains the rapid onset?',
 c:[
  ['Shiga toxin cleaving rRNA', 'That causes bloody diarrhea and HUS.'],
  ['Invasion of colonic mucosa', 'Invasive organisms cause fever and bloody diarrhea.'],
  ['Toxin made in the gut after germination of spores', 'This describes the diarrheal form and C. perfringens.'],
  ['Heat-labile toxin activating adenylyl cyclase', 'That is ETEC or cholera.'],
  ['A heat-stable emetic toxin (cereulide) was preformed in the food', 'Correct. Bacillus cereus spores survive cooking; germinating in rice kept warm, they make cereulide, a heat-stable emetic toxin, causing vomiting within 1–6 hours. A diarrheal form (heat-labile enterotoxin produced in the gut) causes watery diarrhea after 8–16 hours. S. aureus also causes rapid vomiting from preformed heat-stable enterotoxin (mayonnaise, custard).'],
  ['Neurotoxin blocking acetylcholine release', 'That is botulism.']
 ], a:4,
 k:'B. cereus: reheated rice; emetic (cereulide, preformed heat-stable, 1–6 h) or diarrheal (8–16 h).'
},
{
 id:'gi122', s:'Gastrointestinal', d:'Immunology',
 q:'A 60-year-old woman with vitiligo and Hashimoto thyroiditis has fatigue and tingling feet. Hemoglobin is 9.2 g/dL, MCV 118 fL, and B12 is low. Serum gastrin is markedly elevated. Endoscopy shows thin gastric body mucosa with loss of rugae while the antrum looks normal. Biopsy shows loss of parietal cells with intestinal metaplasia and enterochromaffin-like cell hyperplasia.',
 ask:'Which statement best explains the high gastrin?',
 c:[
  ['A gastrinoma in the pancreas', 'Gastrinoma causes high acid and ulcers.'],
  ['Kidney failure reducing gastrin clearance', 'Not the main cause here.'],
  ['Antibodies stimulating G cells', 'Not the mechanism.'],
  ['PPI use', 'No PPI use described; the cause is autoimmune.'],
  ['H. pylori infection of the antrum', 'The antrum is spared here.'],
  ['Loss of acid from parietal cell destruction removes somatostatin-mediated feedback on antral G cells', 'Correct. Autoimmune metaplastic atrophic gastritis (type A) targets parietal cells in the body/fundus (antibodies to H+/K+-ATPase and intrinsic factor), causing achlorhydria, pernicious anemia and hypergastrinemia. Gastrin stimulates ECL cells, raising the risk of gastric carcinoid tumors; risk of gastric adenocarcinoma also rises. H. pylori gastritis affects the antrum first.']
 ], a:5,
 k:'Autoimmune gastritis: anti-parietal cell/IF, body/fundus atrophy, achlorhydria → ↑ gastrin, pernicious anemia, ECL hyperplasia/carcinoid.'
},
{
 id:'gi123', s:'Gastrointestinal', d:'Pathology',
 q:'Two patients have gallstones removed. Patient 1 is a 42-year-old woman with obesity who lost weight rapidly after bariatric surgery; her stones are pale yellow and radiolucent. Patient 2 is a 28-year-old man with sickle cell disease; his stones are small, black and radiopaque.',
 ask:'Which statement best explains the difference in stone types?',
 c:[
  ['Patient 2 has stones from high bile acids', 'Hemolysis is the cause.'],
  ['Patient 1 has brown stones from infection', 'Her stones are cholesterol.'],
  ['Fibrates protect against cholesterol stones', 'Fibrates increase cholesterol stone risk.'],
  ['Cholesterol stones are usually radiopaque', 'Most cholesterol stones are radiolucent.'],
  ['Both patients have cholesterol stones', 'Patient 2 has pigment stones.'],
  ['Patient 1 has cholesterol supersaturation of bile; patient 2 has excess unconjugated bilirubin from chronic hemolysis forming calcium bilirubinate', 'Correct. Cholesterol stones (most common) form when bile has excess cholesterol relative to bile acids and lecithin, or with gallbladder stasis: female, obesity, pregnancy, estrogen, rapid weight loss, fibrates, Native American ancestry. Black pigment stones come from hemolysis or cirrhosis; brown pigment stones form in infected bile ducts (bacterial β-glucuronidase, parasites).']
 ], a:5,
 k:'Cholesterol stones: obesity, female, estrogen, rapid weight loss, fibrates; radiolucent. Black pigment: hemolysis/cirrhosis; brown: biliary infection.'
},
{
 id:'gi124', s:'Gastrointestinal', d:'Physiology',
 q:'A physiologist collects saliva from volunteers at low and high flow rates. At high flow (during chewing), saliva has higher sodium and chloride and lower potassium than at rest, but it remains hypotonic to plasma. A volunteer who takes an anticholinergic drug produces very little saliva.',
 ask:'Which explanation best accounts for the hypotonic saliva?',
 c:[
  ['Aldosterone increases salivary sodium', 'Aldosterone increases Na+ reabsorption, lowering salivary sodium.'],
  ['Saliva is hypertonic at high flow', 'It remains hypotonic.'],
  ['Acinar cells secrete hypotonic fluid directly', 'Acinar fluid is isotonic.'],
  ['Ducts secrete water', 'Ducts are water-impermeable.'],
  ['Ductal cells reabsorb Na+ and Cl− more than water because the ducts are relatively impermeable to water', 'Correct. Acinar cells make an isotonic plasma-like fluid; ductal cells reabsorb Na+ and Cl− and secrete K+ and HCO3−, and because ducts are water-impermeable, saliva becomes hypotonic. At high flow, there is less time for modification, so saliva is closer to plasma. Salivary secretion is driven mainly by parasympathetic (M3) stimulation; anticholinergics cause dry mouth. Saliva contains α-amylase, lingual lipase and IgA.'],
  ['Sympathetic stimulation is the main driver of watery saliva', 'Parasympathetic is the main driver.']
 ], a:4,
 k:'Saliva: isotonic acinar fluid, ducts reabsorb Na/Cl and secrete K/HCO3 (water-impermeable) → hypotonic; high flow → closer to plasma; parasympathetic M3.'
},
{
 id:'gi125', s:'Gastrointestinal', d:'Anatomy',
 q:'Two patients are seen in a colorectal clinic. Patient 1 has painless bright red blood on toilet paper with soft bulging masses inside the anal canal that are not tender. Patient 2 has an exquisitely painful, bluish lump at the anal verge that appeared suddenly after straining.',
 ask:'Which statement about the anatomy of these lesions is most accurate?',
 c:[
  ['Patient 1\'s lesions drain to superficial inguinal nodes', 'Above the line drains to internal iliac nodes.'],
  ['Patient 1\'s lesions arise above the pectinate line with visceral innervation; patient 2\'s arise below it with somatic (pudendal) innervation', 'Correct. Internal hemorrhoids (above the pectinate line) are covered by columnar mucosa with visceral innervation, so they are painless and bleed; they drain to the superior rectal vein (portal system). External hemorrhoids (below) are covered by squamous epithelium with somatic innervation (inferior rectal branch of pudendal nerve), so thrombosis is painful; they drain to the inferior rectal vein (caval system). Above the line: adenocarcinoma, internal iliac nodes; below: squamous cell carcinoma, superficial inguinal nodes.'],
  ['External hemorrhoids drain to the portal system', 'They drain to the systemic circulation.'],
  ['Internal hemorrhoids are covered by squamous epithelium', 'They are covered by columnar epithelium.'],
  ['Both lesions are above the pectinate line', 'External hemorrhoids are below it.'],
  ['Patient 2\'s lesions are painless', 'External thrombosed hemorrhoids are very painful.']
 ], a:1,
 k:'Pectinate line: above = internal hemorrhoids (painless, columnar, portal drainage, internal iliac nodes); below = external (painful, pudendal, superficial inguinal).'
},
{
 id:'gi126', s:'Gastrointestinal', d:'Pathology',
 q:'A 44-year-old woman has 18 hours of constant right upper quadrant pain after a fatty meal, with nausea and fever of 38.6°C. She stops inhaling during deep palpation under the right costal margin. WBC is 15,400/µL. Bilirubin and alkaline phosphatase are normal. Ultrasound shows gallstones, a thickened gallbladder wall, pericholecystic fluid and a sonographic Murphy sign.',
 ask:'What is the main initiating mechanism of this condition?',
 c:[
  ['A stone obstructs the cystic duct, causing gallbladder distension, inflammation and possible secondary infection', 'Correct. Acute calculous cholecystitis follows cystic duct obstruction: distension, chemical inflammation (lysolecithin) and ischemia, with secondary bacterial infection (E. coli, Klebsiella, Enterococcus). Bilirubin is usually normal because the common bile duct is open. HIDA scan shows non-filling of the gallbladder. Treatment: antibiotics and early cholecystectomy. Acalculous cholecystitis occurs in critically ill patients.'],
  ['Gallstone ileus from a fistula', 'That causes small bowel obstruction.'],
  ['Sphincter of Oddi dysfunction', 'Not the cause.'],
  ['A stone in the common bile duct with jaundice', 'That is choledocholithiasis/cholangitis; bilirubin is normal here.'],
  ['Viral infection of the gallbladder', 'Not typical.'],
  ['Pancreatic duct obstruction', 'That causes pancreatitis.']
 ], a:0,
 k:'Acute cholecystitis: cystic duct obstruction, RUQ pain, fever, Murphy sign, normal bilirubin; ultrasound/HIDA; cholecystectomy.'
},
{
 id:'gi127', s:'Gastrointestinal', d:'Microbiology',
 q:'About 30 people develop crampy abdominal pain and watery diarrhea 10–12 hours after a banquet that served a large pot of beef stew cooked the day before and kept warm for hours. There is no vomiting or fever, and illness resolves within 24 hours. Anaerobic cultures of the stew grow a gram-positive spore-forming rod.',
 ask:'Which statement about this illness is most accurate?',
 c:[
  ['Spores survive cooking, germinate as food cools slowly, and the organism releases an enterotoxin in the gut during sporulation', 'Correct. Clostridium perfringens food poisoning comes from meat dishes kept warm; spores survive cooking and bacteria multiply. Once ingested, they sporulate in the gut and release an enterotoxin that disrupts tight junctions, causing watery diarrhea 8–16 hours later. The same organism causes gas gangrene through α-toxin (lecithinase). Type C causes necrotizing enteritis (pigbel).'],
  ['It is caused by a virus', 'Cultures show bacteria.'],
  ['A preformed heat-stable toxin causes vomiting within 2 hours', 'That fits S. aureus or emetic B. cereus.'],
  ['It is caused by a neurotoxin that blocks acetylcholine release', 'That is botulism.'],
  ['The illness requires antibiotics', 'It is self-limited.'],
  ['The organism invades the mucosa causing bloody diarrhea', 'Not with C. perfringens food poisoning.']
 ], a:0,
 k:'C. perfringens food poisoning: reheated meat/stew, watery diarrhea 8–16 h, enterotoxin released during sporulation; self-limited.'
},
{
 id:'gi128', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 58-year-old woman with long-standing diabetes has early satiety, nausea and vomiting of undigested food hours after meals. A gastric emptying study shows 60% retention at 4 hours. She starts a drug that blocks D2 receptors and increases acetylcholine release in the gut. After 3 months, she develops involuntary lip smacking and tongue movements.',
 ask:'Which drug is she taking?',
 c:[
  ['Metoclopramide', 'Correct. Metoclopramide is a D2 antagonist (and 5-HT4 agonist) that increases gastric emptying and is used for diabetic gastroparesis and nausea. Because it crosses the blood-brain barrier, it causes extrapyramidal effects (dystonia, parkinsonism) and tardive dyskinesia (boxed warning; avoid >12 weeks). It is contraindicated in bowel obstruction and Parkinson disease. Domperidone does not cross the BBB as much.'],
  ['Ondansetron', 'This is a 5-HT3 antagonist without prokinetic action.'],
  ['Loperamide', 'This slows motility.'],
  ['Erythromycin', 'This is a motilin agonist without dopamine effects.'],
  ['Octreotide', 'This is a somatostatin analog.'],
  ['Bethanechol', 'This is a muscarinic agonist used for urinary retention.']
 ], a:0,
 k:'Metoclopramide: D2 antagonist/5-HT4 agonist prokinetic; gastroparesis; EPS, tardive dyskinesia; avoid in obstruction and Parkinson.'
},
{
 id:'gi129', s:'Gastrointestinal', d:'Histology',
 q:'A pathologist studies liver tissue from a patient with chronic hepatitis C. Electron microscopy shows a perisinusoidal space between hepatocytes and the sinusoid endothelium. Within it are cells containing lipid droplets with vitamin A that, when activated by injury, change into myofibroblast-like cells that deposit collagen.',
 ask:'Which cells drive the fibrosis, and in which space do they reside?',
 c:[
  ['Pit cells (NK cells) in the sinusoids', 'Not fibrogenic.'],
  ['Hepatocytes in the central vein', 'Hepatocytes form plates.'],
  ['Hepatic stellate (Ito) cells in the space of Disse', 'Correct. Stellate cells store vitamin A in the space of Disse. With chronic injury, signals such as TGF-β from Kupffer cells activate them into myofibroblasts that produce collagen, leading to fibrosis and cirrhosis. Sinusoidal endothelium is fenestrated with no basement membrane; Kupffer cells are resident macrophages in sinusoids.'],
  ['Kupffer cells in the bile canaliculi', 'Kupffer cells are sinusoidal macrophages.'],
  ['Cholangiocytes in the portal tracts', 'These line bile ducts.'],
  ['Endothelial cells in the space of Mall', 'Not the fibrogenic cell.']
 ], a:2,
 k:'Hepatic stellate (Ito) cells: vitamin A storage in space of Disse; activated by TGF-β → myofibroblasts → fibrosis.'
},
{
 id:'gp126', s:'General principles', d:'Biochemistry',
 q:'A researcher studies the aorta and lungs of mice lacking an enzyme needed to cross-link a stretchy extracellular protein rich in glycine, proline and lysine-derived desmosine. Separately, a 45-year-old man who never smoked has panlobular emphysema at the lung bases and liver disease.',
 ask:'Which statement best links these findings?',
 c:[
  ['Elastin is heavily glycosylated', 'Elastin is not glycosylated.'],
  ['Fibrillin breaks down elastin', 'Fibrillin is a scaffold.'],
  ['Collagen is degraded by α1-antitrypsin', 'α1-AT is a protease inhibitor.'],
  ['Lysyl oxidase is zinc-dependent', 'It requires copper.'],
  ['Elastin requires vitamin C for hydroxylation', 'Hydroxylation is important for collagen; elastin has little hydroxylysine.'],
  ['Elastin, cross-linked by lysyl oxidase (copper-dependent), is broken down by elastase, which α1-antitrypsin normally inhibits', 'Correct. Elastin is a hydrophobic protein, nonglycosylated, rich in proline, glycine and lysine, cross-linked by lysyl oxidase via desmosine. It is supported by fibrillin microfibrils (defective in Marfan). Neutrophil elastase is normally inhibited by α1-antitrypsin; deficiency (PiZZ) causes panacinar basal emphysema and liver disease from misfolded protein retained in hepatocytes.']
 ], a:5,
 k:'Elastin: Gly/Pro/Lys, desmosine cross-links (lysyl oxidase, Cu), fibrillin scaffold; elastase inhibited by α1-AT (deficiency → panacinar emphysema, liver disease).'
},
{
 id:'gp127', s:'General principles', d:'Pharmacology',
 q:'Two patients are treated for parasitic infections. Patient 1 is a 30-year-old man with Schistosoma mansoni from Egypt. Patient 2 is a 7-year-old child with pinworm causing nighttime perianal itching. Each receives a different oral drug.',
 ask:'Which statement about these drugs is most accurate?',
 c:[
  ['Mebendazole is used for schistosomiasis', 'Praziquantel treats schistosomes.'],
  ['Both act on glutamate-gated chloride channels', 'That is ivermectin.'],
  ['Praziquantel blocks microtubules', 'That is benzimidazoles.'],
  ['Praziquantel increases calcium permeability causing worm paralysis; mebendazole blocks worm microtubule assembly', 'Correct. Praziquantel raises Ca2+ permeability in trematodes and cestodes (schistosomes, flukes, tapeworms, cysticercosis), causing contraction and paralysis. Benzimidazoles (mebendazole, albendazole) bind β-tubulin and inhibit microtubule polymerization, used for most nematodes (pinworm, Ascaris, hookworm, Trichinella) and some cestodes (neurocysticercosis, echinococcus). Ivermectin opens glutamate-gated Cl− channels (Strongyloides, Onchocerca). Pyrantel pamoate is a depolarizing neuromuscular blocker.'],
  ['Mebendazole is safe in the first trimester of pregnancy', 'It is generally avoided in early pregnancy.'],
  ['Praziquantel is first-line for pinworm', 'Benzimidazoles or pyrantel are used for pinworm.']
 ], a:3,
 k:'Praziquantel (↑ Ca2+ permeability): flukes and tapeworms; mebendazole/albendazole (β-tubulin): nematodes; ivermectin (Cl− channels): Strongyloides, Onchocerca.'
},
{
 id:'gp128', s:'General principles', d:'Microbiology',
 q:'A microbiology lab receives a blood culture growing gram-positive cocci. The technician adds hydrogen peroxide to a colony and sees bubbles. A second test shows the organism clots rabbit plasma. A second isolate, from a urine culture of a sexually active young woman, makes bubbles with peroxide but does not clot plasma and is resistant to novobiocin.',
 ask:'Which organisms are these?',
 c:[
  ['Staphylococcus aureus and Staphylococcus saprophyticus', 'Correct. Catalase (bubbles with H2O2) separates staphylococci (positive) from streptococci and enterococci (negative). Coagulase identifies S. aureus. Coagulase-negative staphylococci: S. epidermidis (novobiocin sensitive; biofilms on catheters and prosthetics) and S. saprophyticus (novobiocin resistant; UTI in young women). Catalase-positive organisms are important in chronic granulomatous disease.'],
  ['Streptococcus agalactiae and S. saprophyticus', 'The first is catalase negative.'],
  ['Streptococcus pyogenes and Enterococcus', 'Streptococci and enterococci are catalase negative.'],
  ['S. aureus and S. epidermidis', 'The urine isolate is novobiocin resistant.'],
  ['S. epidermidis and S. aureus', 'S. epidermidis is coagulase negative and novobiocin sensitive.'],
  ['Micrococcus and S. aureus', 'Not consistent.']
 ], a:0,
 k:'Catalase+ = staph; coagulase+ = S. aureus; CoNS: S. epidermidis (novobiocin S, devices) vs S. saprophyticus (novobiocin R, UTI).'
},
{
 id:'gp129', s:'General principles', d:'Biochemistry',
 q:'Researchers grow human fibroblasts in culture. The cells divide about 50 times and then stop permanently, although they remain metabolically active. Their chromosome ends have shortened with each division. Introducing an enzyme that adds TTAGGG repeats allows unlimited division. Most cancer cells express this enzyme.',
 ask:'Which statement about this enzyme is most accurate?',
 c:[
  ['Senescent cells undergo apoptosis immediately', 'Senescent cells remain alive but do not divide.'],
  ['Telomerase is a reverse transcriptase with an RNA template that extends the 3\' ends of chromosomes', 'Correct. DNA polymerase cannot fully replicate the lagging-strand chromosome end, so telomeres shorten each division until cells undergo replicative senescence (the Hayflick limit), mediated by p53 and p16/Rb. Telomerase (an RNA-dependent DNA polymerase) maintains telomeres in germ cells, stem cells and most cancers, allowing limitless replication, a hallmark of cancer. Short telomeres are linked to aging and dyskeratosis congenita.'],
  ['Telomerase is a DNA-dependent RNA polymerase', 'It uses RNA to make DNA.'],
  ['Telomeres lengthen with each division', 'They shorten.'],
  ['Telomerase is active in most adult somatic cells', 'Most somatic cells have little activity.'],
  ['Telomerase works on the 5\' end', 'It extends the 3\' end.']
 ], a:1,
 k:'Telomerase: RNA-template reverse transcriptase adding TTAGGG to 3\' ends; senescence (Hayflick limit) without it; active in stem, germ and cancer cells.'
},
{
 id:'gp130', s:'General principles', d:'Pathology',
 q:'A pathologist compares two uterine smooth muscle tumors. Tumor A is a well-circumscribed 4-cm mass of uniform spindle cells with rare mitoses. Tumor B is a 12-cm soft mass with hemorrhage, necrosis, marked nuclear pleomorphism, 15 mitoses per 10 high-power fields and invasion into surrounding myometrium.',
 ask:'Which feature most reliably establishes that tumor B is malignant?',
 c:[
  ['Large size alone', 'Benign tumors can be large.'],
  ['Location in the uterus', 'Location does not establish behavior.'],
  ['Spindle-shaped cells', 'Both have spindle cells.'],
  ['Presence of a capsule', 'Capsules suggest benign tumors.'],
  ['Invasion into surrounding tissue (and metastasis)', 'Correct. Malignancy is defined by invasion and metastasis. Supportive features include anaplasia (pleomorphism, high N:C ratio, hyperchromasia), frequent and abnormal mitoses, necrosis and rapid growth. Benign tumors are well differentiated, encapsulated, slow growing and do not invade (leiomyoma vs leiomyosarcoma).'],
  ['Estrogen responsiveness', 'Both may respond to estrogen.']
 ], a:4,
 k:'Malignancy = invasion and metastasis; supported by anaplasia, mitoses, necrosis; benign = well differentiated, encapsulated, no invasion.'
},
{
 id:'gp131', s:'General principles', d:'Pharmacology',
 q:'A 25-year-old traveler is going to a region where Plasmodium falciparum is chloroquine-resistant. A second patient returned from an area with chloroquine-sensitive P. vivax and has been treated for the blood stage. The physician reviews how chloroquine works and why resistance develops.',
 ask:'Which statement about chloroquine is most accurate?',
 c:[
  ['It forms free radicals with heme iron', 'That is artemisinins.'],
  ['It kills liver hypnozoites', 'Primaquine does that.'],
  ['It blocks mitochondrial electron transport', 'That is atovaquone.'],
  ['Resistance comes from altered β-tubulin', 'That is benzimidazole resistance in worms.'],
  ['It blocks heme polymerization into hemozoin in the parasite food vacuole; resistance comes from a membrane pump (PfCRT) that removes the drug', 'Correct. Chloroquine accumulates in the acidic food vacuole and prevents detoxification of heme from digested hemoglobin, killing blood-stage parasites. Resistance involves PfCRT mutations. It does not kill liver hypnozoites (primaquine needed for vivax/ovale). Side effects: retinopathy with long-term use, pruritus, G6PD hemolysis (less than primaquine). Resistant falciparum is treated with artemisinin combinations or atovaquone-proguanil.'],
  ['It inhibits dihydrofolate reductase', 'That is pyrimethamine and proguanil.']
 ], a:4,
 k:'Chloroquine: blocks heme polymerization (hemozoin); resistance via PfCRT efflux; no liver-stage activity; retinopathy.'
},
{
 id:'gp132', s:'General principles', d:'Pharmacology',
 q:'An oncology pharmacist reviews three patients. One with acute lymphoblastic leukemia developed foot drop and constipation on a vinca alkaloid. Another with breast cancer on a taxane developed neuropathy and neutropenia. A third has gout and is given a drug that inhibits neutrophil microtubule polymerization; he develops diarrhea.',
 ask:'Which statement about these drugs is most accurate?',
 c:[
  ['Paclitaxel blocks microtubule polymerization', 'Taxanes stabilize microtubules.'],
  ['Colchicine inhibits xanthine oxidase', 'That is allopurinol.'],
  ['Vincristine blocks microtubule polymerization; paclitaxel stabilizes microtubules preventing breakdown; colchicine blocks tubulin polymerization in neutrophils', 'Correct. Vinca alkaloids (vincristine, vinblastine) bind β-tubulin and inhibit assembly, causing M-phase arrest; vincristine causes neurotoxicity (neuropathy, constipation/ileus), vinblastine more myelosuppression. Taxanes stabilize polymerized microtubules (neuropathy, myelosuppression, hypersensitivity). Colchicine prevents neutrophil migration and inflammasome activation; GI upset is common. Griseofulvin and mebendazole also act on microtubules.'],
  ['Vincristine stabilizes microtubules', 'Vincristine prevents assembly.'],
  ['Vincristine\'s main toxicity is myelosuppression', 'Vincristine is mainly neurotoxic.'],
  ['All three act in S phase', 'Microtubule drugs act in M phase.']
 ], a:2,
 k:'Microtubule drugs: vincristine/vinblastine (↓ polymerization; neurotoxic/myelosuppressive), taxanes (stabilize), colchicine, griseofulvin, mebendazole.'
},
{
 id:'gp133', s:'General principles', d:'Microbiology',
 q:'A lab technician plates three throat and sputum isolates on sheep blood agar. Isolate 1 produces a clear zone around colonies. Isolate 2 produces a greenish zone. Isolate 3 produces no change. Isolate 2 is sensitive to optochin and dissolves in bile.',
 ask:'Which statement about these isolates is most accurate?',
 c:[
  ['Optochin sensitivity identifies Enterococcus', 'It identifies S. pneumoniae.'],
  ['Isolate 1 shows α-hemolysis', 'A clear zone is β-hemolysis.'],
  ['Isolate 3 is Streptococcus pyogenes', 'S. pyogenes is β-hemolytic.'],
  ['Isolate 1 shows β-hemolysis (complete lysis), isolate 2 is Streptococcus pneumoniae (α-hemolysis, partial oxidation of hemoglobin), and isolate 3 is γ-hemolytic', 'Correct. α-hemolysis (green, partial): S. pneumoniae (optochin sensitive, bile soluble) and viridans streptococci (optochin resistant, bile insoluble). β-hemolysis (clear): S. aureus, S. pyogenes (bacitracin sensitive), S. agalactiae (bacitracin resistant, CAMP+), Listeria. γ (none): Enterococcus (grows in bile and 6.5% NaCl) and S. gallolyticus.'],
  ['Isolate 2 is a viridans streptococcus', 'Viridans are optochin resistant and bile insoluble.'],
  ['Green hemolysis means complete red-cell lysis', 'Green reflects partial lysis.']
 ], a:3,
 k:'Hemolysis: α (green; S. pneumoniae optochin S/bile soluble vs viridans), β (clear; S. aureus, GAS bacitracin S, GBS bacitracin R), γ (Enterococcus).'
},
{
 id:'gp134', s:'General principles', d:'Physiology',
 q:'A 74-year-old man with dementia is found outdoors on a winter morning. He is drowsy and shivering has stopped. Core temperature is 29°C. Heart rate is 38/min and BP 84/50 mm Hg. ECG shows sinus bradycardia, prolonged intervals and a positive deflection at the junction of the QRS complex and ST segment. Potassium is 4.2 mEq/L.',
 ask:'Which statement about his condition is most accurate?',
 c:[
  ['Atropine reliably corrects hypothermic bradycardia', 'Bradycardia responds to rewarming.'],
  ['He can be pronounced dead before rewarming', 'Resuscitation continues until rewarmed.'],
  ['Moderate-to-severe hypothermia slows cardiac conduction, produces Osborn (J) waves and raises the risk of ventricular fibrillation with rough handling', 'Correct. Hypothermia: mild 32–35°C (shivering, tachycardia), moderate 28–32°C (shivering stops, confusion, bradycardia, Osborn waves), severe <28°C (coma, VF/asystole). Cold shifts the oxyhemoglobin curve left. Treatment: gentle handling, passive and active rewarming (warm IV fluids, forced air, extracorporeal for severe). Resuscitation continues until the patient is rewarmed ("not dead until warm and dead").'],
  ['Hypothermia shifts the oxygen-hemoglobin curve to the right', 'Cold shifts it left.'],
  ['Osborn waves indicate hyperkalemia', 'They indicate hypothermia.'],
  ['Shivering increases as temperature falls below 30°C', 'Shivering stops in moderate hypothermia.']
 ], a:2,
 k:'Hypothermia: moderate 28–32°C (no shivering, bradycardia, Osborn J waves), VF risk; left O2 curve shift; rewarm, gentle handling.'
},
{
 id:'gp135', s:'General principles', d:'Pathology',
 q:'A 32-year-old electrician touches a high-voltage line. He has a small entry burn on his right hand and an exit burn on his left foot. He was briefly unconscious. Over the next day, his right forearm becomes tense and painful, his urine turns dark, and CK rises to 48,000 U/L.',
 ask:'Which statement about this injury is most accurate?',
 c:[
  ['Rhabdomyolysis is treated with fluid restriction', 'Aggressive fluids are needed.'],
  ['Small skin wounds can hide extensive deep muscle damage, leading to rhabdomyolysis, compartment syndrome and arrhythmias', 'Correct. Electrical current follows low-resistance tissues (nerves, vessels, muscle), heating them and causing deep necrosis out of proportion to skin burns. Complications: arrhythmias (VF with AC current, asystole with high voltage/lightning), rhabdomyolysis with myoglobinuric AKI, compartment syndrome needing fasciotomy, cataracts and neuropathy. Treat with aggressive IV fluids and cardiac monitoring.'],
  ['Skin burn size predicts total tissue injury', 'Skin burns underestimate injury.'],
  ['Dark urine is from bilirubin', 'It is from myoglobin.'],
  ['Bone has the lowest resistance to current', 'Bone has high resistance.'],
  ['Arrhythmias do not occur after electrical injury', 'Arrhythmias are a major risk.']
 ], a:1,
 k:'Electrical injury: deep muscle necrosis beyond skin burns, rhabdomyolysis/AKI, compartment syndrome, arrhythmias; fluids, monitoring, fasciotomy.'
},
{
 id:'gp136', s:'General principles', d:'Pathology',
 q:'A pathologist examines two vessel clots at autopsy. Clot 1, from the femoral vein, is attached to the vessel wall and shows alternating pale layers of platelets and fibrin with darker layers of red cells. Clot 2, removed from a heart chamber after death, is gelatinous, not attached, and has a "chicken fat" upper layer over a dark red lower layer.',
 ask:'Which statement best distinguishes these clots?',
 c:[
  ['Lines of Zahn form after death', 'They form in life.'],
  ['Clot 2 shows lines of Zahn', 'It shows gravity layering.'],
  ['Clot 2 formed in flowing blood', 'Its gravity layering indicates postmortem.'],
  ['Clot 1 is an antemortem thrombus with lines of Zahn; clot 2 is a postmortem clot', 'Correct. Lines of Zahn (alternating platelets/fibrin and RBCs) form in flowing blood and indicate a thrombus formed during life, attached to the wall. Postmortem clots are rubbery, unattached and show layering by gravity ("chicken fat" plasma over "currant jelly" red cells). Thrombi can embolize; an embolus is any intravascular mass carried to a distant site (thrombus, fat, air, amniotic fluid, cholesterol, tumor).'],
  ['Both clots are emboli', 'Clot 1 is attached at its origin.'],
  ['Clot 1 is a fat embolus', 'Fat emboli contain fat droplets.']
 ], a:3,
 k:'Thrombus in life: attached, lines of Zahn; postmortem clot: unattached, chicken fat/currant jelly; embolus = mass carried distantly.'
},
{
 id:'gp137', s:'General principles', d:'Pathology',
 q:'A 40-year-old worker is exposed to a high whole-body dose of ionizing radiation in an industrial accident. Within 2 hours he has nausea and vomiting. Over the next 2 weeks, his lymphocyte count falls within days, followed by neutropenia and thrombocytopenia with bleeding and infections. He also develops diarrhea and hair loss.',
 ask:'Which statement best explains the order of these effects?',
 c:[
  ['Radiation mainly causes single-base mismatches', 'Double-strand breaks and free radicals are the main damage.'],
  ['Red cells fall first because they are short-lived', 'RBCs live 120 days; lymphocytes fall first.'],
  ['Neurons are most sensitive to radiation', 'Neurons are relatively resistant except at very high doses.'],
  ['Radiation damage is greatest in nondividing cells', 'Dividing cells are most sensitive.'],
  ['Tissues with the most rapidly dividing cells, such as lymphocytes, marrow and gut epithelium, are damaged first because radiation damages DNA mainly through free radicals and double-strand breaks', 'Correct. Ionizing radiation causes DNA double-strand breaks directly and via hydroxyl radicals from water. Rapidly dividing cells are most sensitive. Acute radiation syndrome: prodrome (nausea, vomiting), then hematopoietic (lymphocytes fall first; absolute lymphocyte count predicts dose), gastrointestinal and, at highest doses, neurovascular syndromes. Late effects: cancers (leukemia, thyroid), fibrosis, cataracts.'],
  ['Hair loss happens first', 'Hair loss comes later.']
 ], a:4,
 k:'Acute radiation syndrome: free radicals and DSBs; dividing cells most sensitive; lymphocytes fall first (dose marker), then marrow, GI, neurovascular.'
}
);

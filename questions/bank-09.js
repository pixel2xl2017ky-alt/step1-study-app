// Question bank, batch 09. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc72', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 29-year-old woman planning pregnancy asks about vitamins. Her first child was born with an open spinal defect in the lower back. She takes valproate for epilepsy. Her neurologist and obstetrician meet to plan her care. A biochemistry student asks why folate in particular protects the developing neural tube.',
 ask:'Which statement best explains folate\'s role in neural tube development?',
 c:[
  ['Folate provides one-carbon units for thymidine and purine synthesis, which rapidly dividing neural tube cells need when the tube closes in weeks 3–4', 'Correct. Tetrahydrofolate carries one-carbon units for synthesis of thymidylate (via thymidylate synthase) and purines, and for methionine regeneration. The neural tube closes by day 28, often before pregnancy is known, so folic acid supplementation should start before conception: 0.4 mg daily for most women and a higher dose (4 mg) for those with a prior affected pregnancy or on certain antiseizure drugs like valproate. Valproate and carbamazepine raise neural tube defect risk.'],
  ['Folate is needed for heme synthesis in the embryo', 'Heme synthesis uses B6, not folate.'],
  ['Folate is a cofactor for collagen cross-linking in the spine', 'This describes vitamin C and copper.'],
  ['Folate is needed for myelin formation in the spinal cord', 'B12 is more closely tied to myelin; neural tube closure depends on cell division.'],
  ['Folate supplementation is effective only when started in the second trimester', 'The tube closes in the first month.'],
  ['Folate blocks valproate absorption', 'Folate does not block valproate absorption.']
 ], a:0,
 k:'Folate: one-carbon donor for thymidylate and purines; neural tube closes by day 28; 0.4 mg preconception (4 mg if prior NTD or valproate/carbamazepine).'
},
{
 id:'bc73', s:'Biochem & genetics', d:'Genetics',
 q:'A couple of Ashkenazi Jewish descent who plan to have children ask about genetic testing. Neither has known genetic disease. Their physician explains that some recessive conditions are more common in certain ancestral groups, and that guidelines now also support offering a broad panel to everyone. She orders carrier testing.',
 ask:'Which statement about carrier screening is most accurate?',
 c:[
  ['If both partners carry a pathogenic variant for the same recessive disease, each pregnancy has a 25% chance of an affected child', 'Correct. Carrier screening identifies healthy people who carry one variant for an autosomal recessive (or X-linked) disease. Higher carrier rates in some groups (Tay-Sachs, Canavan, Gaucher, familial dysautonomia in Ashkenazi Jewish people; sickle cell in people of African ancestry; thalassemias in Mediterranean and Asian people; cystic fibrosis in people of Northern European ancestry) led to ancestry-based screening, but expanded panels are now offered to all. Carrier couples have a 1/4 risk per pregnancy and can consider prenatal diagnosis or IVF with preimplantation testing.'],
  ['If both are carriers, 50% of children will be affected', 'The risk is 25%; 50% will be carriers.'],
  ['If one partner is a carrier, every child will be affected', 'Both partners must carry a variant for a recessive disease.'],
  ['Carrier screening is only useful after a child is affected', 'It is meant to inform decisions before or early in pregnancy.'],
  ['Ancestry-based screening detects all carriers', 'Expanded panels find carriers missed by ancestry-based screening.'],
  ['A carrier will develop mild symptoms of the disease', 'Most carriers of recessive diseases are healthy.']
 ], a:0,
 k:'Carrier screening: AR diseases more common in some ancestries (Tay-Sachs, Gaucher in Ashkenazi; sickle cell; thalassemia; CF); expanded panels offered to all; carrier couple → 25% risk per pregnancy.'
},
{
 id:'bc74', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 35-year-old man who follows an extreme bodybuilding diet has eaten about 20 raw egg whites a day for a year. He has hair loss, a scaly red rash around his eyes, nose and mouth, numbness in his hands, depression and muscle aches. Urine organic acid testing shows increased 3-hydroxyisovalerate and propionate metabolites.',
 ask:'Which statement best explains his deficiency?',
 c:[
  ['Raw eggs contain thiaminase, destroying vitamin B1', 'Thiaminase is in raw fish, not eggs.'],
  ['Excess protein causes zinc toxicity', 'Zinc is not the problem here.'],
  ['Egg whites bind riboflavin', 'Avidin binds biotin.'],
  ['Avidin in raw egg whites binds biotin, a cofactor for carboxylase enzymes', 'Correct. Biotin (B7) is a cofactor for carboxylases that add CO2: pyruvate carboxylase (pyruvate → oxaloacetate), acetyl-CoA carboxylase (fatty acid synthesis), propionyl-CoA carboxylase and 3-methylcrotonyl-CoA carboxylase. Avidin in raw egg whites binds biotin and blocks absorption (cooking denatures it). Deficiency causes alopecia, periorificial dermatitis, conjunctivitis, neurologic symptoms and organic aciduria.'],
  ['Egg whites block vitamin B12 absorption', 'This is not how egg whites affect vitamins.'],
  ['Raw eggs cause Salmonella infection leading to malabsorption', 'This does not explain the organic acid pattern.']
 ], a:3,
 k:'Biotin (B7): carboxylase cofactor (pyruvate, acetyl-CoA, propionyl-CoA, 3-MCC); deficiency from raw egg whites (avidin) → alopecia, periorificial dermatitis, neurologic signs.'
},
{
 id:'bc75', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 24-year-old man comes to the emergency department with a severe headache, nausea and blurred vision for 2 days. He has been taking several over-the-counter supplements for acne, including a high-dose vitamin A product, and he recently ate polar bear liver on an Arctic trip. Temperature is 37.0°C, BP 126/78 mm Hg. Funduscopy shows bilateral papilledema. Neurologic exam is otherwise normal. His skin is dry and peeling on the palms. CT of the head is normal and lumbar puncture shows an opening pressure of 32 cm H2O with normal CSF composition. Liver enzymes are mildly elevated.',
 labs:[['AST','68 U/L'],['ALT','82 U/L'],['Calcium','10.9 mg/dL'],['Glucose','92 mg/dL']],
 ask:'Which additional effect is most likely if this exposure occurred during early pregnancy?',
 c:[
  ['Neural tube defects from impaired one-carbon metabolism', 'That is folate deficiency or valproate.'],
  ['Craniofacial, cardiac and CNS malformations from excess retinoic acid signaling', 'Correct. Vitamin A (and synthetic retinoids such as isotretinoin) acts through nuclear retinoic acid receptors that control HOX gene patterning. Excess causes acute toxicity (raised intracranial pressure, nausea, skin peeling) and chronic toxicity (hepatotoxicity, hypercalcemia, bone pain). In pregnancy it is strongly teratogenic: microtia, cleft palate, conotruncal heart defects and CNS anomalies. Isotretinoin requires two negative pregnancy tests and two forms of contraception.'],
  ['Limb shortening (phocomelia)', 'That is thalidomide.'],
  ['Ebstein anomaly of the tricuspid valve', 'That is lithium.'],
  ['Discolored teeth and inhibited bone growth', 'That is tetracycline.'],
  ['Clear cell adenocarcinoma of the vagina in daughters', 'That is diethylstilbestrol.']
 ], a:1,
 k:'Hypervitaminosis A: pseudotumor cerebri, skin peeling, hepatotoxicity, hypercalcemia; teratogen (craniofacial, cardiac, CNS) via retinoic acid/HOX genes.'
},
{
 id:'bc76', s:'Biochem & genetics', d:'Genetics',
 q:'A 38-year-old woman brings her two children for evaluation. She has a few café-au-lait macules and several small soft skin nodules on her trunk and has never had complications. Her 12-year-old son has more than 10 café-au-lait macules, axillary freckling, iris Lisch nodules and a large plexiform neurofibroma of the thigh. Her 8-year-old daughter has an optic pathway glioma causing vision loss. Genetic testing shows that all three carry the same pathogenic NF1 variant on chromosome 17.',
 ask:'Which genetic principle best explains the different severity among these family members?',
 c:[
  ['Germline mosaicism in the mother', 'The mother herself carries the variant constitutively.'],
  ['Anticipation', 'Anticipation (worse in each generation) occurs with trinucleotide repeat expansions, not NF1 point variants.'],
  ['Incomplete penetrance', 'Penetrance is the share of carriers who show any phenotype; all three are affected.'],
  ['Locus heterogeneity', 'Locus heterogeneity means variants in different genes cause the same phenotype; here all share one variant.'],
  ['Genomic imprinting', 'Imprinting depends on which parent passes the allele; it does not explain NF1 variability.'],
  ['Variable expressivity', 'Correct. Variable expressivity means people with the same genotype show different degrees or types of features. Neurofibromatosis type 1 is autosomal dominant with nearly complete penetrance but highly variable expressivity, even within one family. NF1 encodes neurofibromin, a GTPase-activating protein that turns off Ras; loss leads to increased Ras signaling and tumors.']
 ], a:5,
 k:'NF1: autosomal dominant, chromosome 17, neurofibromin (Ras GAP); full penetrance but variable expressivity.'
},
{
 id:'bc77', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 19-year-old man with cystic fibrosis has had steatorrhea for years because he often skips his pancreatic enzyme capsules. Over the past year he has developed an unsteady gait and numb feet. Exam shows loss of vibration and position sense in the feet, absent ankle reflexes, a positive Romberg sign and limited upward gaze. His hemoglobin is 11.8 g/dL, and a peripheral smear shows some acanthocytes. Serum B12 and methylmalonic acid are normal.',
 labs:[['Hemoglobin','11.8 g/dL'],['Vitamin B12','520 pg/mL'],['Methylmalonic acid','Normal'],['Prothrombin time','14.5 s'],['Fecal elastase','Low']],
 ask:'The deficient nutrient most directly protects neurons by which mechanism?',
 c:[
  ['It is a cofactor for transketolase in the pentose pathway', 'That is thiamine.'],
  ['It forms rhodopsin in retinal rods', 'That is vitamin A, which causes night blindness rather than ataxia.'],
  ['It is a cofactor for methylmalonyl-CoA mutase', 'That is B12; methylmalonic acid is normal here.'],
  ['It hydroxylates proline in collagen', 'That is vitamin C.'],
  ['It is a lipid-soluble antioxidant that stops free-radical peroxidation of membrane fatty acids', 'Correct. Vitamin E (α-tocopherol) protects polyunsaturated fatty acids in cell membranes from oxidation. Deficiency, seen with fat malabsorption (cystic fibrosis, cholestasis, abetalipoproteinemia), causes spinocerebellar degeneration and dorsal column loss resembling B12 deficiency but with normal methylmalonic acid, plus hemolytic anemia and acanthocytes. The mildly long PT reflects coexisting vitamin K malabsorption.'],
  ['It carboxylates glutamate residues on clotting factors', 'That is vitamin K.']
 ], a:4,
 k:'Vitamin E deficiency (fat malabsorption): spinocerebellar ataxia, dorsal column loss, hemolysis/acanthocytes; normal MMA distinguishes it from B12.'
},
{
 id:'bc78', s:'Biochem & genetics', d:'Genetics',
 q:'A newborn boy weighing 4.9 kg is born at 39 weeks. Exam shows macroglossia, an umbilical hernia (omphalocele), ear creases and asymmetric overgrowth of the right leg. On day 1 he becomes jittery, and point-of-care glucose is 28 mg/dL. Insulin is detectable at the time of hypoglycemia. Methylation studies of chromosome 11p15 show loss of methylation at an imprinting control region on the maternal allele, causing overexpression of the growth factor IGF2.',
 ask:'Which surveillance does this child most need during early childhood?',
 c:[
  ['Annual ophthalmology exam for lens dislocation', 'That is Marfan or homocystinuria.'],
  ['Regular abdominal ultrasound and serum AFP to detect Wilms tumor and hepatoblastoma', 'Correct. Beckwith-Wiedemann syndrome is an imprinting disorder of 11p15 (IGF2 overexpression, CDKN1C loss, or paternal uniparental disomy). Features include macrosomia, macroglossia, omphalocele, hemihyperplasia and neonatal hypoglycemia from islet hyperplasia. Embryonal tumor risk is raised, especially Wilms tumor and hepatoblastoma, so screening uses abdominal ultrasound every 3 months until about age 7–8 and AFP in early childhood.'],
  ['Serial thyroid ultrasounds for medullary carcinoma', 'That fits MEN2 with RET mutations.'],
  ['Brain MRI for subependymal giant cell astrocytoma', 'That fits tuberous sclerosis.'],
  ['Hearing tests for sensorineural deafness', 'That fits Alport or congenital CMV.'],
  ['Annual echocardiography for aortic root dilation', 'That is Marfan or Loeys-Dietz surveillance.']
 ], a:1,
 k:'Beckwith-Wiedemann (11p15 imprinting, IGF2 excess): macrosomia, macroglossia, omphalocele, hemihyperplasia, hypoglycemia; screen for Wilms tumor and hepatoblastoma.'
},
{
 id:'bc79', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 16-year-old boy is referred for enlarged, orange-yellow tonsils noted at a sports physical. He also has mild splenomegaly and decreased pain and temperature sensation in the hands. His father had premature coronary artery disease. A fasting lipid panel is shown. Genetic testing reveals biallelic loss-of-function variants in a transporter that moves cellular cholesterol and phospholipids onto apolipoprotein A-I.',
 labs:[['Total cholesterol','98 mg/dL'],['HDL cholesterol','3 mg/dL'],['LDL cholesterol','62 mg/dL'],['Triglycerides','190 mg/dL'],['Apolipoprotein A-I','Very low']],
 ask:'Which process is defective in this patient?',
 c:[
  ['Transfer of cholesteryl esters from HDL to LDL by CETP', 'CETP deficiency raises HDL.'],
  ['Hydrolysis of chylomicron triglyceride by lipoprotein lipase', 'That causes chylomicronemia and pancreatitis.'],
  ['Assembly of chylomicrons with ApoB-48 in enterocytes', 'That is abetalipoproteinemia (MTP), with very low LDL and fat malabsorption.'],
  ['Efflux of free cholesterol from peripheral cells to lipid-poor ApoA-I to form nascent HDL', 'Correct. Tangier disease is caused by ABCA1 mutations. ABCA1 loads cholesterol and phospholipids onto ApoA-I to make nascent HDL; without it, ApoA-I is cleared quickly, HDL is nearly absent, and cholesteryl esters build up in macrophages (orange tonsils, splenomegaly, neuropathy).'],
  ['Esterification of cholesterol on HDL by LCAT', 'LCAT deficiency causes corneal opacities and renal disease, and ApoA-I is the LCAT activator.'],
  ['Hepatic uptake of LDL by the LDL receptor', 'That causes familial hypercholesterolemia with high LDL.']
 ], a:3,
 k:'Tangier disease: ABCA1 defect, absent HDL, orange tonsils, splenomegaly, neuropathy.'
},
{
 id:'bs73', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A new oral anticoagulant was approved after phase III trials that enrolled 14,000 patients, mostly younger than 80 years, for a median of 18 months. Two years after marketing, roughly 2 million patients have used the drug. A national health-system database study now finds a rare idiosyncratic liver injury in about 1 in 25,000 users, a rate that was not seen in the trials. The manufacturer adds a warning to the label.',
 ask:'This finding is best described as coming from which phase of drug development?',
 c:[
  ['Phase III', 'Phase III compares the drug with standard care in hundreds to thousands of patients before approval.'],
  ['Phase 0 microdosing study', 'Phase 0 uses tiny doses to study pharmacokinetics.'],
  ['Phase I', 'Phase I tests safety and pharmacokinetics in a small number of healthy volunteers.'],
  ['Preclinical study', 'Preclinical studies use cells and animals.'],
  ['Phase IV (postmarketing surveillance)', 'Correct. Phase IV studies follow a drug after approval in large, diverse populations over long periods. They detect rare adverse effects (here about 1 in 25,000, which a 14,000-person trial would likely miss) and effects in groups excluded from trials. Rule of three: to have a 95% chance of seeing at least one event with rate 1/n, about 3n people must be exposed.'],
  ['Phase II', 'Phase II tests efficacy and dosing in a few hundred patients with the disease.']
 ], a:4,
 k:'Phase IV = postmarketing surveillance, detects rare/long-term adverse effects (rule of three: need ~3n subjects for 1/n events).'
},
{
 id:'bs74', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 4-month-old infant is brought to a clinic 6 hours after routine vaccination because of a seizure lasting 2 minutes. She had a fever of 39.4°C. She is now alert, feeding well and has a normal exam. The pediatrician believes the seizure was probably febrile and coincidental but wants to report it. A resident asks how national systems use such reports.',
 ask:'Which statement best describes a passive vaccine adverse event reporting system?',
 c:[
  ['It has high sensitivity because every adverse event is reported', 'Underreporting is a major limitation.'],
  ['Reports are only accepted from vaccine manufacturers', 'Anyone can report.'],
  ['Only events confirmed to be caused by vaccines should be reported', 'Clinicians should report clinically important events even if causation is uncertain.'],
  ['It is a randomized trial with an unvaccinated control group', 'It is observational and has no control group.'],
  ['It calculates the exact incidence of each adverse event', 'There is no reliable denominator, so incidence cannot be calculated.'],
  ['It collects voluntary reports from anyone and is useful for detecting safety signals, but it cannot establish that a vaccine caused an event', 'Correct. Passive surveillance systems (such as the US Vaccine Adverse Event Reporting System) accept reports from clinicians, manufacturers and the public. They are good at generating hypotheses about rare or unexpected events, but they suffer from underreporting, reporting bias and lack of a denominator or comparison group, so causality must be tested with active surveillance or controlled studies.']
 ], a:5,
 k:'Passive surveillance (e.g., vaccine adverse event reports): signal detection; underreporting, no denominator, cannot show causation.'
},
{
 id:'bs75', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'During an influenza season, investigators follow 2,000 vaccinated and 2,000 unvaccinated adults in a long-term care network. Laboratory-confirmed influenza occurs in 40 vaccinated and 160 unvaccinated residents. Baseline age, frailty and comorbidities are similar between groups.',
 ex:[{t:'table',title:'Laboratory-confirmed influenza',head:['Group','Residents'],rows:[['Vaccinated','2,000'],['Unvaccinated','2,000']]}],
 ask:'What is the vaccine efficacy?',
 c:[
  ['6%', 'That is the absolute risk reduction.'],
  ['4.0', 'That is the risk ratio of unvaccinated to vaccinated.'],
  ['25%', 'That is the relative risk, not the efficacy.'],
  ['80%', 'This reflects a calculation error.'],
  ['17', 'That is the number needed to vaccinate (1/0.06) to prevent one case.'],
  ['75%', 'Correct. Risk in vaccinated = 40/2,000 = 2%; in unvaccinated = 160/2,000 = 8%. Relative risk = 0.25. Vaccine efficacy = (risk unvaccinated − risk vaccinated) / risk unvaccinated = (8 − 2)/8 = 75%, which equals 1 − RR (the relative risk reduction).']
 ], a:5,
 k:'Vaccine efficacy = (ARU − ARV)/ARU = 1 − RR (a relative risk reduction).'
},
{
 id:'bs76', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A 32-year-old man is diagnosed with acute hepatitis A after eating at a restaurant. Two other patients from the same week have similar illnesses. The infectious disease physician informs the patient that the case will be reported to the local health department, and the patient objects, saying he does not want the government to have his medical information.',
 ask:'What is the most appropriate response?',
 c:[
  ['Ask the patient to report himself', 'Clinicians and laboratories carry the duty to report.'],
  ['Notify the patient\'s employer instead of the health department', 'Disclosing to employers is not permitted.'],
  ['Honor the patient\'s request and not report', 'Reporting is required by law.'],
  ['Explain that hepatitis A is a reportable disease and the report will be made as required by law to protect public health', 'Correct. Notifiable disease reporting is a legal exception to confidentiality. Reporting is mandatory regardless of the patient\'s wishes, and only the minimum necessary information is shared. Health departments use these reports for passive and active surveillance, outbreak detection and contact tracing (here, possibly an infected food handler).'],
  ['Report only if the patient signs a consent form', 'Consent is not required for mandatory reporting.'],
  ['Report the restaurant but omit the patient\'s case', 'The case report is what the law requires.']
 ], a:3,
 k:'Notifiable diseases must be reported to public health without patient consent; share only the minimum necessary.'
},
{
 id:'bs77', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A city health department maps hospitalizations for poorly controlled asthma in children. Rates are 4 times higher in a neighborhood near a highway and a bus depot, where most housing is older rental units with mold and pests, and where the median household income is the lowest in the city. Clinic visits are lower there, and few pharmacies are within walking distance.',
 ask:'These factors are best described as which of the following?',
 c:[
  ['Effect modification by genetic polymorphisms', 'No genetic factors are described.'],
  ['Ecological fallacy', 'This would be the error of applying group-level findings to individuals, which is not what is described.'],
  ['Confounding by indication', 'Confounding by indication occurs when the reason for a treatment is linked to the outcome.'],
  ['Lead-time bias', 'Lead-time bias relates to earlier detection in screening.'],
  ['Social determinants of health', 'Correct. Social determinants of health are the conditions where people are born, live, work and age: economic stability, neighborhood and built environment, education, social context, and health care access. Here, air pollution, poor housing, low income and limited access to care drive asthma morbidity.'],
  ['Hawthorne effect', 'That is behavior change when people know they are observed.']
 ], a:4,
 k:'Social determinants of health: economic stability, environment, housing, education, social context and access to care.'
},
{
 id:'bs78', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A health system reviews outcomes from its hospitals. Among patients with similar insurance, income and stage of disease, Black patients with early-stage lung cancer receive surgical resection less often than White patients. Chart review shows that physicians documented "patient declined" more often for Black patients without documenting the content of the counseling given.',
 ask:'Which intervention addresses the most likely cause of this disparity?',
 c:[
  ['Increasing lung cancer screening in White patients', 'This would widen the gap.'],
  ['Excluding race from all medical records', 'Without race data, disparities cannot be measured.'],
  ['Adjusting for insurance status', 'Insurance was already similar.'],
  ['Referring all patients to a single surgeon', 'This does not address the cause.'],
  ['Requiring Black patients to sign refusal forms', 'This places the burden on patients and does not address how care is offered.'],
  ['A system that tracks each patient\'s treatment plan with nurse navigators and feedback of results by race to clinicians', 'Correct. Disparities that persist after adjusting for access and disease suggest differences in how care is offered, including implicit bias and communication gaps. Interventions with evidence include real-time tracking of care milestones, patient navigators, and transparent reporting of outcomes by race to clinicians.']
 ], a:5,
 k:'Health disparities persisting after adjusting for access suggest bias in care delivery; tracking, navigation and race-stratified feedback reduce them.'
},
{
 id:'cv120', s:'Cardiovascular', d:'Physiology',
 q:'A 34-year-old woman who emigrated from Guatemala has had worsening dyspnea on exertion for a year and, recently, hemoptysis. She is 26 weeks pregnant. Exam shows a loud S1, an opening snap after S2 and a low-pitched diastolic rumble at the apex in the left lateral decubitus position. Right heart catheterization is performed.',
 ex:[{t:'table',title:'Catheterization (mm Hg)',head:['Site','Pressure'],rows:[['Right atrium (mean)','8'],['Pulmonary artery','52/28'],['Pulmonary capillary wedge (mean)','26'],['Left ventricle','118/6'],['Aorta','118/72']]}],
 ask:'Which finding best explains the gap between wedge pressure and left ventricular diastolic pressure?',
 c:[
  ['Aortic regurgitation fills the LV during diastole', 'LV diastolic pressure would rise, not stay low.'],
  ['A narrowed mitral orifice creates a diastolic pressure gradient between left atrium and left ventricle', 'Correct. Wedge pressure estimates left atrial pressure. In mitral stenosis, LA pressure exceeds LV end-diastolic pressure because flow across the small valve needs a gradient. Pregnancy raises volume and heart rate, shortening diastole, which raises the gradient and causes pulmonary edema. Most cases are rheumatic.'],
  ['Pulmonary veno-occlusive disease elevates capillary pressure', 'Veno-occlusive disease would not produce an opening snap or rumble.'],
  ['A left-to-right shunt raises pulmonary flow', 'A shunt does not create an LA–LV gradient.'],
  ['Left ventricular systolic failure raises LV end-diastolic pressure', 'LV diastolic pressure is normal (6 mm Hg).'],
  ['Constrictive pericarditis equalizes diastolic pressures', 'Equalization would make RA, wedge and LV diastolic pressures similar.']
 ], a:1,
 k:'Mitral stenosis: PCWP (LA) > LVEDP; tachycardia and pregnancy worsen the gradient.'
},
{
 id:'cv121', s:'Cardiovascular', d:'Pharmacology',
 q:'A 78-year-old man taking an oral anticoagulant for atrial fibrillation falls and hits his head. He is drowsy, and CT shows an acute subdural hematoma with midline shift. His medication works by directly binding the active site of factor Xa without needing antithrombin. INR is 1.4, and the last dose was 4 hours ago. Neurosurgery plans urgent evacuation.',
 ask:'Which agent most specifically reverses this drug?',
 c:[
  ['Vitamin K', 'Vitamin K reverses warfarin slowly; Xa inhibitors are not vitamin K–dependent.'],
  ['Protamine sulfate', 'Protamine reverses unfractionated heparin and partly LMWH.'],
  ['Fresh frozen plasma alone', 'Plasma does not effectively reverse direct Xa inhibitors.'],
  ['Idarucizumab', 'This antibody fragment reverses dabigatran.'],
  ['Aminocaproic acid', 'This antifibrinolytic does not neutralize Xa inhibitors.'],
  ['Andexanet alfa, a recombinant inactive factor Xa decoy that binds the drug', 'Correct. Direct Xa inhibitors (apixaban, rivaroxaban, edoxaban) are reversed by andexanet alfa, a modified factor Xa that lacks catalytic activity and binds the drug. If unavailable, four-factor prothrombin complex concentrate is used. Dabigatran (direct thrombin inhibitor) is reversed by idarucizumab.']
 ], a:5,
 k:'Direct Xa inhibitor reversal: andexanet alfa (or 4F-PCC); dabigatran: idarucizumab; heparin: protamine; warfarin: vitamin K + PCC.'
},
{
 id:'cv122', s:'Cardiovascular', d:'Pathology',
 q:'A fetal ultrasound at 28 weeks shows several echogenic masses within the ventricular walls of the fetal heart. After birth, the infant has hypopigmented ash-leaf macules on the trunk. Brain MRI shows cortical tubers and subependymal nodules. Echocardiography confirms multiple well-circumscribed intramural masses with no outflow obstruction.',
 ask:'What is the most likely natural course of the cardiac masses?',
 c:[
  ['They usually regress spontaneously during early childhood', 'Correct. Cardiac rhabdomyomas are the most common primary cardiac tumor in children and are strongly associated with tuberous sclerosis (TSC1 hamartin, TSC2 tuberin; loss leads to mTOR activation). They are hamartomas of "spider cells" and often regress, so treatment is needed only for obstruction or arrhythmia (mTOR inhibitors such as everolimus can shrink them).'],
  ['They need urgent resection in every infant', 'Most regress; surgery is for hemodynamic compromise.'],
  ['They progress to angiosarcoma', 'Malignant change is not expected.'],
  ['They cause embolic strokes from a pedunculated left atrial mass', 'That is a myxoma, the most common primary cardiac tumor in adults.'],
  ['They calcify and cause constrictive physiology', 'That is not their course.'],
  ['They metastasize to the lungs', 'They are benign hamartomas.']
 ], a:0,
 k:'Cardiac rhabdomyoma: most common pediatric primary cardiac tumor, tuberous sclerosis (mTOR), usually regresses.'
},
{
 id:'cv123', s:'Cardiovascular', d:'Pathology',
 q:'A 24-year-old man has had headaches and cold feet. BP in the right arm is 168/92 mm Hg and in the thigh 110/70 mm Hg. Femoral pulses are weak and delayed compared with radial pulses. A systolic murmur is heard over the back between the scapulae. Chest x-ray shows notching of the inferior borders of the posterior ribs and a "3" sign of the aortic contour.',
 ask:'Which structures are responsible for the rib notching?',
 c:[
  ['Hypertrophied intercostal muscles', 'Muscles do not erode bone.'],
  ['Dilated pulmonary arteries', 'Pulmonary arteries are not adjacent to ribs.'],
  ['Enlarged intercostal arteries carrying collateral flow from the subclavian arteries to the descending aorta', 'Correct. In postductal (adult-type) coarctation, flow bypasses the narrowing through internal thoracic → intercostal arteries, which dilate and erode the lower borders of ribs 3–8. Associations: bicuspid aortic valve, Turner syndrome, berry aneurysms. Complications include hypertension, aortic dissection, heart failure and intracranial hemorrhage.'],
  ['Dilated azygos vein', 'Venous dilation does not erode ribs.'],
  ['Enlarged bronchial arteries', 'Bronchial collaterals are seen in chronic lung disease and pulmonary atresia.'],
  ['Thoracic duct dilation', 'The thoracic duct does not cause rib notching.']
 ], a:2,
 k:'Coarctation: arm > leg BP, radiofemoral delay, rib notching from intercostal collaterals; Turner, bicuspid valve.'
},
{
 id:'cv124', s:'Cardiovascular', d:'Physiology',
 q:'A 17-year-old basketball player has a systolic murmur at the left sternal border. His uncle died suddenly at age 30. Echocardiography shows asymmetric septal hypertrophy with systolic anterior motion of the mitral valve. The physician checks how the murmur changes with bedside maneuvers.',
 ex:[{t:'table',title:'Bedside maneuvers',head:['Maneuver','Effect on preload/afterload'],rows:[['Valsalva (strain)','↓ preload'],['Standing from squat','↓ preload'],['Squatting','↑ preload and afterload'],['Passive leg raise','↑ preload'],['Handgrip','↑ afterload']]}],
 ask:'Which maneuver makes this murmur loudest?',
 c:[
  ['Passive leg raise', 'Increased venous return reduces obstruction.'],
  ['Lying supine after standing', 'This raises venous return and softens the murmur.'],
  ['Squatting', 'Squatting increases preload and afterload, softening the HCM murmur.'],
  ['Handgrip', 'Higher afterload increases LV size and reduces obstruction.'],
  ['Valsalva strain phase', 'Correct. In hypertrophic cardiomyopathy, the outflow obstruction worsens as LV volume falls, pulling the septum and mitral leaflet closer. Valsalva and standing reduce preload and increase the murmur. Squatting, leg raise and handgrip increase LV volume or afterload and soften it. HCM is usually autosomal dominant (β-myosin heavy chain, myosin-binding protein C).'],
  ['Phenylephrine infusion', 'Raising afterload reduces the gradient.']
 ], a:4,
 k:'HCM murmur ↑ with ↓ preload (Valsalva, standing) and ↓ afterload; ↓ with squatting, handgrip, leg raise.'
},
{
 id:'cv125', s:'Cardiovascular', d:'Anatomy',
 q:'A 69-year-old man with a history of smoking and hypertension has had a hoarse voice for 2 months. He has no throat pain. Laryngoscopy shows a paralyzed left vocal cord fixed in the paramedian position. CT angiography shows a 6.2-cm saccular aneurysm of the aortic arch distal to the left subclavian artery origin.',
 ask:'Which nerve is most likely compressed?',
 c:[
  ['External branch of the superior laryngeal nerve', 'This supplies cricothyroid; injury changes pitch and does not paralyze the cord.'],
  ['Right recurrent laryngeal nerve', 'The right RLN hooks under the right subclavian artery.'],
  ['Left phrenic nerve', 'Phrenic injury paralyzes the hemidiaphragm.'],
  ['Left vagus above the arch', 'High vagal injury would also affect pharyngeal muscles and the palate.'],
  ['Left recurrent laryngeal nerve, which loops under the aortic arch near the ligamentum arteriosum', 'Correct. The left recurrent laryngeal nerve hooks around the aortic arch lateral to the ligamentum arteriosum, so arch aneurysms, left atrial enlargement (Ortner syndrome), and lung or mediastinal tumors can compress it. The right RLN loops under the right subclavian artery. RLN supplies all intrinsic laryngeal muscles except cricothyroid.'],
  ['Hypoglossal nerve', 'This affects the tongue.']
 ], a:4,
 k:'Left RLN loops under the aortic arch: hoarseness from arch aneurysm, LA enlargement, mediastinal tumor.'
},
{
 id:'cv126', s:'Cardiovascular', d:'Pathology',
 q:'A 58-year-old woman develops sudden dyspnea and pleuritic chest pain 9 days after a total knee replacement. She has metastatic breast cancer treated with tamoxifen. Heart rate is 118/min, BP 104/68 mm Hg, SpO2 89% on room air. Her left calf is swollen. CT angiography shows a filling defect in the right lower lobe pulmonary artery.',
 ask:'Which set of factors best explains this event?',
 c:[
  ['Fat embolism from long-bone fracture', 'Fat embolism occurs in 1–3 days with petechiae and confusion.'],
  ['Septic embolism from tricuspid endocarditis', 'No fever or drug use; septic emboli are multiple peripheral nodules.'],
  ['Atrial fibrillation with left atrial thrombus', 'Left-sided thrombi go to the systemic circulation, not the lungs.'],
  ['Paradoxical embolism across a patent foramen ovale', 'That causes systemic emboli such as stroke.'],
  ['Amniotic fluid embolism', 'Not applicable.'],
  ['Stasis from immobility, endothelial injury from surgery, and hypercoagulability from cancer and tamoxifen', 'Correct. Virchow triad: stasis, endothelial injury and hypercoagulability. Most pulmonary emboli come from deep veins of the leg above the knee. Tamoxifen (a SERM with estrogen-like effects on the liver) raises clotting factor production. Prevention after major orthopedic surgery uses LMWH or a direct oral anticoagulant.']
 ], a:5,
 k:'Virchow triad: stasis, endothelial injury, hypercoagulability; most PEs come from proximal leg DVTs.'
},
{
 id:'cv127', s:'Cardiovascular', d:'Physiology',
 q:'A researcher studies isolated rat ventricular myocytes. After an action potential, a small calcium influx through L-type channels triggers a much larger calcium release from the sarcoplasmic reticulum. Adding ryanodine at blocking concentrations abolishes the large calcium transient and contraction, even though the L-type current is preserved.',
 ex:[{t:'line',title:'Intracellular calcium after stimulation',x:{label:'Time (ms)',min:0,max:500,step:100},y:{label:'[Ca2+]i (nM)',min:0,max:1000},series:[{name:'Control',pts:[[0,100],[25,900],[50,800],[100,550],[200,250],[300,130],[400,105],[500,100]]},{name:'Ryanodine',dash:true,pts:[[0,100],[25,180],[50,170],[100,140],[200,110],[300,100],[500,100]]}]}],
 ask:'Which process is blocked?',
 c:[
  ['Calcium binding to troponin C', 'The calcium transient itself is lost, which is upstream of troponin.'],
  ['SERCA uptake of calcium into the SR', 'Blocking SERCA would prolong, not abolish, the transient.'],
  ['Phospholamban phosphorylation', 'This regulates SERCA, not release.'],
  ['Calcium-induced calcium release through RyR2 channels', 'Correct. In cardiac muscle, Ca2+ entering through L-type (dihydropyridine) channels opens ryanodine receptor 2 on the SR (calcium-induced calcium release). Calcium then binds troponin C, moving tropomyosin off myosin-binding sites. Relaxation needs SERCA (regulated by phospholamban) and the Na+/Ca2+ exchanger. In skeletal muscle, the dihydropyridine receptor is mechanically coupled to RyR1.'],
  ['Opening of L-type calcium channels', 'The L-type current is preserved.'],
  ['Na+/Ca2+ exchanger extrusion', 'This removes calcium after the transient.']
 ], a:3,
 k:'Cardiac E-C coupling: L-type Ca2+ entry triggers RyR2 Ca2+ release (CICR) → troponin C; relaxation via SERCA and NCX.'
},
{
 id:'cv128', s:'Cardiovascular', d:'Biochemistry',
 q:'A 47-year-old man has yellow-orange creases in his palms and tender yellow nodules on his elbows. He has hypothyroidism and gained weight recently. His father had coronary disease at 52. Lipoprotein electrophoresis shows a broad beta band. Genotyping reveals ApoE2/E2.',
 labs:[['Total cholesterol','340 mg/dL'],['Triglycerides','390 mg/dL'],['VLDL cholesterol/TG ratio','High'],['HDL','38 mg/dL'],['TSH','12 mU/L']],
 ask:'Which process is impaired in this patient?',
 c:[
  ['LDL receptor function', 'That is familial hypercholesterolemia with tendon xanthomas and isolated LDL elevation.'],
  ['Hepatic uptake of chylomicron remnants and IDL via ApoE binding to its receptors', 'Correct. Familial dysbetalipoproteinemia (type III) is caused by ApoE2 homozygosity, which binds poorly to LDL and remnant receptors. Remnants accumulate, raising cholesterol and triglycerides roughly equally. Palmar xanthomas are characteristic and tuberoeruptive xanthomas occur. A second hit such as hypothyroidism, obesity or diabetes is usually needed.'],
  ['Lipoprotein lipase hydrolysis of chylomicrons', 'That is type I, with eruptive xanthomas and pancreatitis.'],
  ['ABCA1-mediated cholesterol efflux', 'That is Tangier disease with very low HDL.'],
  ['Hepatic VLDL overproduction', 'That is type IV.'],
  ['MTP-mediated ApoB assembly', 'That is abetalipoproteinemia.']
 ], a:1,
 k:'Type III dysbetalipoproteinemia: ApoE2/E2, ↑ remnants (chol and TG), palmar and tuberoeruptive xanthomas.'
},
{
 id:'cv129', s:'Cardiovascular', d:'Pathology',
 q:'A 52-year-old woman who works as a hairdresser has aching, heavy legs at the end of the day. She has had three pregnancies, and her mother had similar problems. Exam shows dilated, tortuous superficial veins over the medial thigh and calf, mild ankle edema, and brown discoloration near the medial malleolus. Duplex ultrasound shows reflux at the saphenofemoral junction.',
 ask:'What is the underlying cause of these findings?',
 c:[
  ['Right heart failure', 'Heart failure causes bilateral pitting edema without saphenous reflux.'],
  ['Atherosclerotic narrowing of the femoral artery', 'Arterial disease causes claudication, pallor and lateral/toe ulcers.'],
  ['Lymphatic obstruction', 'Lymphedema lacks varicosities and hemosiderin staining.'],
  ['Arteriovenous fistula', 'No thrill or bruit is described.'],
  ['Vasculitis of medium-sized arteries', 'There is no inflammation or nodules.'],
  ['Incompetent venous valves causing reflux and raised venous pressure in superficial veins', 'Correct. Varicose veins arise from valve incompetence, often at the saphenofemoral junction in the great saphenous vein, with risk factors of age, female sex, pregnancy, prolonged standing, obesity and family history. Chronic venous hypertension causes edema, hemosiderin staining, stasis dermatitis and medial-malleolus ulcers. They rarely embolize.']
 ], a:5,
 k:'Varicose veins: valve incompetence (saphenofemoral); stasis changes and ulcers at medial malleolus; rarely embolize.'
},
{
 id:'cv130', s:'Cardiovascular', d:'Physiology',
 q:'A 60-year-old man with lung cancer has worsening dyspnea. Heart rate is 122/min, BP 92/70 mm Hg. Jugular veins are distended, and heart sounds are faint. With the arterial line in place, systolic pressure falls by 18 mm Hg during each inspiration. ECG shows low voltage with electrical alternans.',
 ask:'What mechanism best explains the inspiratory fall in systolic pressure?',
 c:[
  ['Mitral regurgitation worsening on inspiration', 'Not applicable.'],
  ['Reduced venous return during inspiration', 'Inspiration increases venous return to the right heart.'],
  ['Inspiratory vagal slowing of the heart', 'Sinus arrhythmia does not cause an 18 mm Hg fall.'],
  ['Inspiratory increase in right ventricular filling pushes the septum into the left ventricle inside a fixed pericardial space', 'Correct. Pulsus paradoxus (>10 mm Hg drop on inspiration) is classic for cardiac tamponade. Pericardial fluid limits total heart volume, so increased RV filling during inspiration bows the septum left, reducing LV filling and stroke volume (ventricular interdependence). It also occurs in severe asthma, COPD and constrictive pericarditis (less common).'],
  ['Increased afterload from aortic stiffening', 'This is not related.'],
  ['Kussmaul sign from right ventricular infarction', 'Kussmaul sign is a JVP rise, not a BP fall, and is more typical of constriction.']
 ], a:3,
 k:'Pulsus paradoxus (>10 mm Hg inspiratory SBP drop): tamponade via ventricular interdependence; also severe asthma/COPD.'
},
{
 id:'cv131', s:'Cardiovascular', d:'Pathology',
 q:'A 41-year-old woman has episodes in which her fingers turn white, then blue, then red when she is cold or upset. She also has tight, thickened skin on her fingers, heartburn and small telangiectasias on her face. Fingertip ulcers have appeared this winter. Nailfold capillaroscopy shows dilated and dropped-out capillaries. Antinuclear antibody is positive in a centromere pattern.',
 ask:'Which drug is first-line to reduce the frequency of her episodes?',
 c:[
  ['High-dose prednisone', 'Steroids do not treat vasospasm and raise scleroderma renal crisis risk.'],
  ['Propranolol', 'β-blockers can worsen vasospasm.'],
  ['Sumatriptan', 'Triptans cause vasoconstriction.'],
  ['A dihydropyridine calcium channel blocker such as nifedipine', 'Correct. Raynaud phenomenon is arterial vasospasm causing white (ischemia), blue (cyanosis), then red (reactive hyperemia). Secondary Raynaud with digital ulcers suggests systemic sclerosis (here limited cutaneous/CREST with anti-centromere). First-line therapy is a dihydropyridine CCB; PDE-5 inhibitors and prostacyclin analogs are added for ulcers.'],
  ['Ergotamine', 'Ergots cause vasoconstriction.'],
  ['Verapamil', 'Non-dihydropyridines act mainly on the heart and are less useful.']
 ], a:3,
 k:'Raynaud: white–blue–red vasospasm; secondary with CREST/anti-centromere; treat with dihydropyridine CCB.'
},
{
 id:'en93', s:'Endocrine', d:'Pathology',
 q:'A 52-year-old man has bone pain, fatigue and a hard 3-cm mass in the left lower neck. He has had two kidney stones this year. A pathologic fracture of the right femur occurred after a minor fall. Labs are shown. Surgery finds a firm gray-white parathyroid mass adherent to the thyroid and recurrent laryngeal nerve. Histology shows thick fibrous bands, capsular invasion and vascular invasion.',
 labs:[['Calcium','15.1 mg/dL'],['Phosphate','1.9 mg/dL'],['PTH','1,210 pg/mL'],['Alkaline phosphatase','420 U/L'],['Creatinine','1.6 mg/dL']],
 ask:'Which feature most reliably distinguishes this tumor from a parathyroid adenoma?',
 c:[
  ['High serum PTH', 'Adenomas also cause high PTH.'],
  ['Presence of kidney stones', 'Stones occur with adenomas.'],
  ['Hypercalcemia with low phosphate', 'Present in all primary hyperparathyroidism.'],
  ['Invasion of adjacent structures, vessels or capsule, or metastasis', 'Correct. Parathyroid carcinoma is rare (<1% of primary hyperparathyroidism) and presents with very high calcium (often >14 mg/dL), very high PTH, a palpable neck mass and combined bone and kidney disease (osteitis fibrosa cystica). The diagnosis rests on invasion or metastasis. It is linked to CDC73 (HRPT2, parafibromin) mutations, as in hyperparathyroidism–jaw tumor syndrome.'],
  ['Chief cell predominance', 'Both are usually chief cell tumors.'],
  ['Single gland involvement', 'Adenomas are also single-gland lesions.']
 ], a:3,
 k:'Parathyroid carcinoma: very high Ca/PTH, palpable mass, bone + kidney disease; diagnosed by invasion/metastasis; CDC73.'
},
{
 id:'en94', s:'Endocrine', d:'Immunology',
 q:'A 32-year-old woman has had fatigue, salt craving and weight loss for 4 months. Her skin is darker in the palmar creases and gums. She has had type 1 diabetes since 14, and her diabetes insulin needs have dropped. She was recently diagnosed with Hashimoto thyroiditis. She also has patches of depigmented skin on her hands.',
 labs:[['Sodium','128 mEq/L'],['Potassium','5.9 mEq/L'],['Morning cortisol','2 µg/dL'],['ACTH','480 pg/mL'],['21-hydroxylase antibodies','Positive']],
 ask:'Which description best fits this condition?',
 c:[
  ['IPEX syndrome due to FOXP3 mutation', 'IPEX affects infant boys with enteropathy, diabetes and eczema.'],
  ['MEN type 1', 'MEN1 involves tumors of parathyroid, pituitary and pancreas, not autoimmune failure.'],
  ['Congenital adrenal hyperplasia', 'CAH presents in infancy or with virilization.'],
  ['Autoimmune polyglandular syndrome type 2, a polygenic HLA-linked disorder of adults combining Addison disease with thyroid disease and/or type 1 diabetes', 'Correct. APS-2 (Schmidt syndrome) is the most common autoimmune polyendocrine syndrome, usually in women aged 20–40, associated with HLA-DR3/DR4. It combines primary adrenal insufficiency with autoimmune thyroid disease and/or type 1 diabetes, often with vitiligo. Falling insulin needs in a patient with T1DM can signal Addison disease. APS-1 is due to AIRE mutations in children with candidiasis, hypoparathyroidism and Addison disease.'],
  ['Secondary adrenal insufficiency', 'ACTH is high and potassium is high, which indicate primary failure.'],
  ['APS type 1 due to AIRE mutation', 'APS-1 starts in childhood with chronic mucocutaneous candidiasis and hypoparathyroidism.']
 ], a:3,
 k:'APS-2: adult, HLA-DR3/DR4, Addison + autoimmune thyroid ± T1DM, vitiligo; APS-1: AIRE, candidiasis, hypoparathyroidism, Addison.'
},
{
 id:'en95', s:'Endocrine', d:'Physiology',
 q:'A 49-year-old man has a routine visit. He has no symptoms. He is 175 cm tall and weighs 104 kg; waist circumference is 112 cm. BP is 142/90 mm Hg. Exam shows velvety dark skin on the back of the neck. Ultrasound done earlier for abdominal pain showed a bright, echogenic liver.',
 labs:[['Fasting glucose','118 mg/dL'],['Triglycerides','240 mg/dL'],['HDL','34 mg/dL'],['ALT','62 U/L'],['Fasting insulin','High']],
 ask:'Which mechanism best links his visceral fat to the lipid pattern?',
 c:[
  ['Increased LDL receptor expression raises TG', 'LDL receptor activity does not raise TG.'],
  ['Insulin resistance in adipose tissue increases free fatty acid flow to the liver, which makes more VLDL', 'Correct. Metabolic syndrome (central obesity, high TG, low HDL, high BP, high fasting glucose) is driven by insulin resistance. Insulin normally suppresses hormone-sensitive lipase; resistance increases lipolysis, sending FFAs to the liver, which raises VLDL production and causes fatty liver. CETP exchange with TG-rich VLDL lowers HDL. Lifestyle change (weight loss and exercise) is the main treatment.'],
  ['Excess insulin directly blocks hepatic VLDL secretion', 'Insulin resistance increases VLDL output.'],
  ['Increased adiponectin secretion from visceral fat', 'Adiponectin is reduced in obesity.'],
  ['Increased lipoprotein lipase activity in muscle lowers HDL', 'LPL activity is reduced, not increased.'],
  ['Primary ApoC-II deficiency', 'That causes severe chylomicronemia in childhood.']
 ], a:1,
 k:'Metabolic syndrome: insulin resistance → ↑ lipolysis → FFAs to liver → ↑ VLDL (high TG), low HDL, NAFLD; ↓ adiponectin.'
},
{
 id:'en96', s:'Endocrine', d:'Pharmacology',
 q:'A 29-year-old woman has palpitations, tremor, heat intolerance and an 8-kg weight loss. Heart rate is 124/min. She has proptosis and a diffuse goiter with a bruit. TSH is undetectable, and free T4 is high. Thyroid-stimulating immunoglobulin is positive. She is started on methimazole, and her physician also prescribes propranolol for symptom control while waiting for methimazole to work.',
 ask:'Which statement best explains why her heart rate is so high?',
 c:[
  ['Thyroid hormone increases β1-adrenergic receptor expression in the heart, increasing sensitivity to catecholamines', 'Correct. T3 acts on nuclear receptors to upregulate β1 receptors and myosin heavy chain α, and increases Na+/K+-ATPase. This raises heart rate, contractility and cardiac output even with normal catecholamine levels. Propranolol blocks these effects and also inhibits peripheral 5′-deiodinase, reducing T4 → T3 conversion.'],
  ['Thyroid hormone raises circulating epinephrine levels', 'Catecholamine levels are usually normal or low.'],
  ['Thyroid hormone binds β1 receptors directly', 'It acts through nuclear receptors.'],
  ['Thyroid hormone blocks vagal tone at the sinus node', 'This is not the main mechanism.'],
  ['Thyroid hormone lowers cardiac Na+/K+-ATPase', 'Thyroid hormone increases it.'],
  ['TSI antibodies stimulate cardiac TSH receptors', 'TSI acts on thyroid TSH receptors.']
 ], a:0,
 k:'T3 upregulates cardiac β1 receptors → tachycardia; propranolol controls symptoms and ↓ T4→T3 conversion.'
},
{
 id:'en97', s:'Endocrine', d:'Pharmacology',
 q:'A 66-year-old man with small cell lung cancer has confusion and nausea. He is euvolemic. Serum sodium is 119 mEq/L, serum osmolality 252 mOsm/kg, urine osmolality 540 mOsm/kg and urine sodium 62 mEq/L. Fluid restriction has not raised his sodium, and he declines a vasopressin receptor antagonist because of cost. His oncologist prescribes an older antibiotic.',
 ask:'How does this antibiotic help his hyponatremia?',
 c:[
  ['It interferes with ADH action in the collecting duct, causing nephrogenic diabetes insipidus', 'Correct. Demeclocycline, a tetracycline, impairs ADH signaling in principal cells (reduced cAMP and aquaporin-2 insertion), causing free water loss. It is used for chronic SIADH (here from small cell carcinoma, which makes ectopic ADH). Side effects: nephrotoxicity, photosensitivity. Vaptans (tolvaptan, conivaptan) block V2 receptors directly.'],
  ['It blocks V2 receptors directly', 'That is the action of vaptans.'],
  ['It inhibits ADH secretion from the posterior pituitary', 'The tumor makes ADH ectopically, and demeclocycline acts on the kidney.'],
  ['It increases aldosterone secretion', 'It does not act through aldosterone.'],
  ['It kills bacteria that produce ADH-like peptides', 'This is not the mechanism.'],
  ['It inhibits the Na-K-2Cl cotransporter', 'That is a loop diuretic.']
 ], a:0,
 k:'Demeclocycline treats chronic SIADH by causing nephrogenic DI (↓ ADH action); vaptans block V2 directly.'
},
{
 id:'en98', s:'Endocrine', d:'Physiology',
 q:'A researcher treats cultured cells with different hormones and measures signaling. Cells exposed to glucagon show a rise in intracellular cAMP within seconds. Cells exposed to insulin show no change in cAMP but show autophosphorylation of a membrane receptor on tyrosine residues and activation of PI3K and MAP kinase pathways.',
 ask:'Which other hormone signals mainly through the same pathway as glucagon?',
 c:[
  ['Atrial natriuretic peptide', 'ANP uses receptor guanylyl cyclase (cGMP).'],
  ['IGF-1', 'IGF-1 uses a receptor tyrosine kinase like insulin.'],
  ['Growth hormone', 'GH uses JAK-STAT.'],
  ['Prolactin', 'Prolactin uses JAK-STAT.'],
  ['Oxytocin', 'Oxytocin uses Gq (IP3/calcium).'],
  ['Cortisol', 'Cortisol acts through nuclear receptors.'],
  ['Parathyroid hormone', 'Correct. Hormones using Gs → adenylyl cyclase → cAMP include FSH, LH, ACTH, TSH, CRH, hCG, ADH (V2), MSH, PTH, calcitonin, histamine (H2) and glucagon (mnemonic FLAT ChAMPs CHuG). Insulin, IGF-1 and growth factors use intrinsic receptor tyrosine kinases; GH, prolactin and cytokines use JAK-STAT; steroids and thyroid hormone use nuclear receptors.']
 ], a:6,
 k:'cAMP (Gs) hormones: FSH, LH, ACTH, TSH, CRH, hCG, ADH-V2, MSH, PTH, calcitonin, glucagon; insulin/IGF-1: RTK; GH/prolactin: JAK-STAT.'
},
{
 id:'en99', s:'Endocrine', d:'Physiology',
 q:'A 31-year-old woman at 28 weeks of gestation has a 1-hour glucose challenge of 168 mg/dL, followed by an abnormal 3-hour oral glucose tolerance test. Her BMI was 33 before pregnancy. Diet changes do not control her glucose, and she starts insulin. She asks why her baby might grow too large.',
 ask:'Which mechanism best explains the risk of fetal macrosomia?',
 c:[
  ['Maternal ketones increase fetal lipogenesis', 'Ketones are not the main driver.'],
  ['Placental lactogen acts as a fetal growth hormone', 'hPL causes maternal insulin resistance.'],
  ['Maternal thyroid hormone excess', 'Not related to this case.'],
  ['Fetal hypoglycemia increases growth hormone', 'The fetus is hyperglycemic.'],
  ['Maternal glucose crosses the placenta, stimulating fetal insulin secretion, which acts as a growth factor', 'Correct. Glucose crosses the placenta by facilitated diffusion, but insulin does not. Fetal hyperglycemia causes fetal β-cell hyperplasia and hyperinsulinemia, which promotes growth and fat storage (Pedersen hypothesis). After birth, the infant is at risk of hypoglycemia as maternal glucose is lost, and also of shoulder dystocia, polycythemia and respiratory distress. Human placental lactogen drives maternal insulin resistance.'],
  ['Maternal insulin crosses the placenta', 'Insulin does not cross the placenta.']
 ], a:4,
 k:'Gestational diabetes: glucose (not insulin) crosses placenta → fetal hyperinsulinemia → macrosomia, neonatal hypoglycemia.'
},
{
 id:'en100', s:'Endocrine', d:'Pharmacology',
 q:'A 72-year-old man with type 2 diabetes and chronic kidney disease (eGFR 28 mL/min) is found confused and sweaty at home. Fingerstick glucose is 38 mg/dL. He takes an oral agent that closes ATP-sensitive potassium channels on pancreatic β cells. He recovers with IV dextrose but becomes hypoglycemic again 6 hours later despite eating.',
 ask:'Which drug is he most likely taking?',
 c:[
  ['Acarbose', 'α-Glucosidase inhibitors delay carbohydrate absorption.'],
  ['Metformin', 'Metformin rarely causes hypoglycemia; it lowers hepatic gluconeogenesis.'],
  ['Empagliflozin', 'SGLT2 inhibitors cause glucosuria with little hypoglycemia.'],
  ['Glyburide', 'Correct. Sulfonylureas close K-ATP channels, depolarizing β cells, which opens calcium channels and triggers insulin release, regardless of glucose. Long-acting drugs (glyburide) with renally cleared active metabolites cause prolonged hypoglycemia in elderly and CKD patients; recurrent hypoglycemia can be treated with octreotide, which blocks insulin secretion. Other effects: weight gain, disulfiram-like reaction with first-generation agents.'],
  ['Sitagliptin', 'DPP-4 inhibitors raise insulin glucose-dependently with little hypoglycemia.'],
  ['Pioglitazone', 'PPAR-γ agonists improve insulin sensitivity without causing hypoglycemia alone.']
 ], a:3,
 k:'Sulfonylureas close β-cell K-ATP channels → insulin release; prolonged hypoglycemia in CKD/elderly (glyburide); octreotide for recurrence.'
},
{
 id:'en101', s:'Endocrine', d:'Anatomy',
 q:'A 54-year-old woman undergoes left adrenalectomy for an aldosterone-producing adenoma. During the procedure, the surgeon ligates the adrenal vein. A student notes that the left and right adrenal veins drain differently, which matters during adrenal vein sampling to localize aldosterone sources.',
 ask:'Where does the left adrenal vein drain?',
 c:[
  ['Into the portal vein', 'Adrenal blood bypasses the liver.'],
  ['Into the splenic vein', 'Not correct.'],
  ['Into the hemiazygos vein', 'Not correct.'],
  ['Into the left renal vein', 'Correct. The left adrenal (suprarenal) vein drains into the left renal vein, along with the left gonadal vein. The short right adrenal vein enters the IVC directly, making it harder to cannulate during adrenal vein sampling. Arterial supply comes from superior (inferior phrenic), middle (aorta) and inferior (renal) suprarenal arteries.'],
  ['Into the left gonadal vein', 'The gonadal vein also drains into the renal vein.'],
  ['Directly into the inferior vena cava', 'That is the right adrenal vein.']
 ], a:3,
 k:'Left adrenal and gonadal veins → left renal vein; right adrenal and gonadal veins → IVC.'
},
{
 id:'et98', s:'Ethics & communication', d:'Ethics',
 q:'A 3-year-old boy is brought to clinic for a routine visit by his mother. He weighed at the 50th percentile a year ago and is now below the 3rd percentile. He has severe diaper dermatitis, untreated dental caries and has missed every vaccine since age 1. The mother says she works two jobs and that the boy stays with various relatives. She is tearful but cooperative. There are no bruises or fractures.',
 ask:'What is the most appropriate next step?',
 c:[
  ['Remove the child from the mother\'s care yourself', 'Physicians report; protective services decide on placement.'],
  ['Report suspected neglect to child protective services and arrange medical evaluation and support for the family', 'Correct. Neglect (failure to provide food, medical care, hygiene, supervision) is the most common form of child maltreatment. Physicians are mandated reporters when they have reasonable suspicion; proof and parental agreement are not required. Reporting is not punitive and can connect the family with services, while the child gets nutritional and medical care.'],
  ['Counsel the mother and schedule a follow-up in 6 months', 'Failure to thrive with medical neglect needs prompt action.'],
  ['Wait for evidence of physical abuse before reporting', 'Neglect is reportable without physical abuse.'],
  ['Report only if the mother gives permission', 'Permission is not needed for mandated reporting.'],
  ['Call the police to arrest the mother', 'Reporting goes to child protective services.']
 ], a:1,
 k:'Child neglect is the most common maltreatment; physicians must report reasonable suspicion to CPS without parental permission.'
},
{
 id:'et99', s:'Ethics & communication', d:'Ethics',
 q:'A second-year resident is told by a nurse that a dose of IV vancomycin he ordered for a patient with reduced kidney function seems too high. He is busy and replies loudly at the nurses\' station that she should "just give what\'s ordered." The nurse is upset and tells the attending physician. On review, the dose was in fact excessive for the patient\'s creatinine clearance.',
 ask:'What is the most appropriate way for the resident to handle this situation now?',
 c:[
  ['Thank the nurse privately, apologize for his tone, correct the dose and discuss how to raise concerns in future', 'Correct. Team members who raise safety concerns should be supported, which encourages a culture of safety. Disagreements should be handled privately and respectfully, and the patient\'s safety comes first. Tools such as "CUS" (concerned, uncomfortable, safety issue) help staff speak up.'],
  ['Request that the nurse not be assigned to his patients', 'This avoids the real issue.'],
  ['Report the nurse for questioning a physician\'s order', 'She acted appropriately.'],
  ['Ignore the matter because no harm occurred', 'A near miss should be addressed.'],
  ['Ask the attending to reprimand the nurse', 'This discourages safety concerns.'],
  ['Keep the dose because the order is already written', 'Patient safety takes priority.']
 ], a:0,
 k:'Respond to safety concerns from team members with respect and in private; correct the error and support speaking up.'
},
{
 id:'et100', s:'Ethics & communication', d:'Ethics',
 q:'An 82-year-old widow with mild cognitive impairment comes in with her nephew, who recently became joint holder of her bank account. She seems withdrawn and has lost weight. When seen alone, she says her nephew has been taking money for his own use and told her not to tell anyone, but she asks the physician not to tell anyone because he is "all she has." She has decision-making capacity for this conversation.',
 ask:'What is the most appropriate next step?',
 c:[
  ['Report suspected elder financial abuse to adult protective services according to state law, while explaining this to her', 'Correct. Financial exploitation is a common type of elder abuse, often by family. Most states require physicians to report suspected elder abuse (rules vary on capacity and consent), and the physician should support her, plan for safety, and explain the steps. Interviewing the patient alone is a key step.'],
  ['Admit her to the hospital for safety', 'There is no medical need for admission.'],
  ['Respect her wishes and keep it confidential', 'Most jurisdictions require reporting; confidentiality has legal exceptions.'],
  ['Contact her bank to freeze the account', 'This is not the physician\'s role.'],
  ['Have the nephew declared her legal guardian', 'That would worsen exploitation.'],
  ['Confront the nephew in the waiting room', 'Confrontation can increase risk to the patient.']
 ], a:0,
 k:'Elder abuse includes financial exploitation; interview alone and report to adult protective services per state law.'
},
{
 id:'et101', s:'Ethics & communication', d:'Behavioral science',
 q:'A 45-year-old veteran has a routine visit. He mentions that he has been drinking more since a divorce 3 months ago and that he keeps a loaded handgun in his nightstand. He denies thoughts of suicide or harming others. He has two teenage children who visit on weekends.',
 ask:'What is the most appropriate counseling about the firearm?',
 c:[
  ['Tell him he must give up the gun to continue care', 'This is coercive.'],
  ['Report him to the police', 'There is no threat to report.'],
  ['Hospitalize him involuntarily', 'He has no suicidal or homicidal ideation.'],
  ['Contact his ex-wife about the firearm', 'This breaches confidentiality.'],
  ['Discuss safe storage: unloaded, locked, with ammunition stored separately, or temporary storage outside the home', 'Correct. Firearm access is a major risk factor for suicide, which is often impulsive, and for unintentional injury of children. Lethal means counseling (safe storage or temporary removal) is evidence-based and fits within medical care, particularly with risk factors such as divorce and alcohol use. Screening for depression and alcohol use disorder is also indicated.'],
  ['Avoid the topic because firearm ownership is a legal right', 'Physicians can counsel on safe storage.']
 ], a:4,
 k:'Lethal means counseling: safe storage or temporary removal of firearms reduces suicide and unintentional injury.'
},
{
 id:'et102', s:'Ethics & communication', d:'Ethics',
 q:'A 27-year-old woman with three children requests tubal sterilization after the birth of her fourth child. She is married, and her husband disagrees with her decision. She has decision-making capacity, understands that the procedure is meant to be permanent, and has heard about long-acting reversible contraception options. She has public insurance, which requires a signed consent form at least 30 days before the procedure.',
 ask:'What is the most appropriate response?',
 c:[
  ['Refuse because she is younger than 30', 'Age alone is not a reason to refuse a competent adult.'],
  ['Require a psychiatric evaluation first', 'There are no concerns about capacity.'],
  ['Perform it immediately without the waiting period', 'The waiting period is legally required for publicly funded procedures.'],
  ['Require the husband\'s written consent', 'Spousal consent is not required.'],
  ['Offer the procedure only if she has two more children', 'There is no such requirement.'],
  ['Proceed with her informed consent according to the required waiting period; spousal consent is not required', 'Correct. A competent adult can consent to sterilization alone. Counseling should cover permanence, alternatives (LARC, vasectomy for her partner), failure rates and regret risk, which is higher in younger patients. Federal rules for publicly funded sterilization require age ≥21 and a 30-day waiting period between consent and surgery.']
 ], a:5,
 k:'Competent adults consent to sterilization alone; no spousal consent; publicly funded: age ≥21, 30-day wait.'
},
{
 id:'et103', s:'Ethics & communication', d:'Behavioral science',
 q:'A 61-year-old man waits 75 minutes past his appointment time because an earlier patient had a medical emergency. When the physician enters the room, the patient says angrily, "This is ridiculous. My time is valuable too."',
 ask:'What is the most appropriate initial response?',
 c:[
  ['"If you\'re unhappy, you can see another doctor."', 'This is dismissive.'],
  ['"The front desk overbooks the schedule."', 'Blaming staff is unprofessional.'],
  ['"I was here on time; the delay wasn\'t my fault."', 'This is defensive.'],
  ['"Another patient had a heart attack, so you will have to understand."', 'This shares another patient\'s information and dismisses the complaint.'],
  ['"I\'m sorry you had to wait so long. I know your time is important. Let\'s make sure we cover what you came in for today."', 'Correct. An apology and acknowledgment of the patient\'s feelings (without excessive detail or blame) defuses anger and preserves the relationship. The physician should not reveal details of other patients. Then focus on the patient\'s concerns.'],
  ['Ignore the comment and start the history', 'This ignores his feelings.']
 ], a:4,
 k:'For an angry, waiting patient: apologize, acknowledge feelings, keep other patients confidential, refocus on their needs.'
},
{
 id:'et104', s:'Ethics & communication', d:'Ethics',
 q:'A 16-year-old girl with mild persistent asthma comes alone to a clinic in a state that recognizes the mature minor doctrine. She lives with her parents. She asks for a change in her inhaler because her current one causes hoarseness and says she does not want her parents involved this time. She is articulate, understands the risks and benefits, and the change is low risk.',
 ask:'What is the most appropriate action?',
 c:[
  ['Require a court order', 'Not needed for low-risk care.'],
  ['Refuse care until a parent consents', 'In a state with the mature minor doctrine, she may consent to low-risk care.'],
  ['Declare her emancipated', 'Emancipation is a legal status, not a clinical decision.'],
  ['Call her parents immediately', 'This breaches her confidentiality unnecessarily.'],
  ['Assess her maturity and, if she understands the treatment, provide care with her consent', 'Correct. Under the mature minor doctrine, a minor who shows understanding can consent to low-risk treatment. Laws vary by state. Separately, minors can consent without parents for contraception, STI care, prenatal care and substance use treatment in most states. Encouraging parental involvement is still good practice.'],
  ['Treat her only if her asthma is severe', 'Severity is not the criterion.']
 ], a:4,
 k:'Mature minor doctrine: a mature adolescent may consent to low-risk care (varies by state); encourage but do not require parental involvement.'
},
{
 id:'et105', s:'Ethics & communication', d:'Ethics',
 q:'A 34-year-old man with schizophrenia is under a court order for assisted outpatient treatment after repeated hospitalizations during relapses when he stopped medication. At a visit, he says he wants to stop his long-acting injectable antipsychotic because of weight gain. He is calm, not currently dangerous, and is able to explain the risks and benefits of stopping.',
 ask:'What is the most appropriate approach?',
 c:[
  ['Stop the medication because he has capacity', 'The court order still applies.'],
  ['Discharge him from the clinic', 'This is abandonment.'],
  ['Discuss his concerns and side-effect options within the terms of the court order, and seek a review through legal channels if needed', 'Correct. Court-ordered treatment is a legal limit on autonomy, used when a patient meets criteria (e.g., history of nonadherence with serious harm). Physicians should still respect the patient, address side effects (e.g., switch agents, add metformin, lifestyle), and involve him in decisions within the order. The order can be revisited through the courts.'],
  ['Force the injection without discussion', 'His concerns should be addressed.'],
  ['Hospitalize him involuntarily for refusing', 'He is not currently dangerous.'],
  ['Ignore his concerns because of the court order', 'Side effects should be managed.']
 ], a:2,
 k:'Court-ordered treatment limits autonomy, but clinicians still address concerns and side effects within its terms.'
},
{
 id:'et106', s:'Ethics & communication', d:'Ethics',
 q:'A 40-year-old incarcerated man is brought to the emergency department in handcuffs with chest pain. Correctional officers stay in the room. The physician considers whether to provide the same workup as for other patients and how to protect his privacy during the history.',
 ask:'What is the most appropriate approach?',
 c:[
  ['Treat without consent because he is incarcerated', 'Incarceration does not remove the right to refuse.'],
  ['Provide the same standard of care as any patient and ask officers to step out of earshot when safety allows', 'Correct. Prisoners have a constitutional right to adequate medical care. Physicians should give the same quality of care, protect privacy and confidentiality as much as safety allows, and obtain informed consent. Prisoners can refuse treatment if they have capacity. Research on prisoners requires extra protections.'],
  ['Defer evaluation until he returns to the prison clinic', 'Chest pain needs prompt evaluation.'],
  ['Limit the workup to save costs', 'Prisoners are entitled to adequate care.'],
  ['Let the officers decide on treatment', 'Medical decisions belong to the patient and physician.'],
  ['Discuss his history in front of the officers', 'Privacy should be protected when possible.']
 ], a:1,
 k:'Prisoners: same standard of care, right to consent/refuse, privacy as safety allows.'
},
{
 id:'gi108', s:'Gastrointestinal', d:'Histology',
 q:'A pathology student reviews a biopsy taken during upper endoscopy from a 45-year-old man with dyspepsia. The section shows villi lined by columnar cells with goblet cells. Beneath the muscularis mucosae, in the submucosa, there are coiled tubular glands with pale-staining mucous cells whose ducts open into the crypts. The pathologist says the location of these glands tells the student exactly which segment of bowel was sampled.',
 ask:'What is the main function of these submucosal glands?',
 c:[
  ['Absorbing bile acids', 'Bile acids are absorbed in the terminal ileum.'],
  ['Presenting antigens to lymphocytes', 'That is the role of M cells over Peyer patches.'],
  ['Producing secretin', 'S cells in the duodenal mucosa make secretin.'],
  ['Secreting alkaline mucus rich in bicarbonate to neutralize gastric acid', 'Correct. Brunner glands are found only in the duodenal submucosa. They secrete alkaline mucus that protects the duodenum from acid chyme. Hypertrophy of Brunner glands can occur with chronic acid exposure, as in peptic ulcer disease. The jejunum has plicae circulares and tall villi; the ileum has Peyer patches.'],
  ['Secreting intrinsic factor', 'Gastric parietal cells make intrinsic factor.'],
  ['Producing pepsinogen', 'Chief cells in gastric glands make pepsinogen.']
 ], a:3,
 k:'Brunner glands: duodenal submucosa, alkaline bicarbonate mucus; hypertrophy with peptic ulcer disease.'
},
{
 id:'gi109', s:'Gastrointestinal', d:'Pharmacology',
 q:'A 58-year-old woman receiving cisplatin for ovarian cancer is given an antiemetic before each infusion. The drug blocks a ligand-gated ion channel receptor on vagal afferents in the gut and in the chemoreceptor trigger zone. After the third cycle, she develops constipation and headache, and an ECG shows a QTc of 492 ms.',
 ask:'Which drug is she most likely receiving?',
 c:[
  ['Prochlorperazine', 'This is a D2 antagonist phenothiazine.'],
  ['Ondansetron', 'Correct. Ondansetron and other "-setrons" block 5-HT3 receptors (the only serotonin receptor that is an ion channel). Chemotherapy releases serotonin from enterochromaffin cells, which stimulates vagal afferents. Side effects: headache, constipation and QT prolongation. Aprepitant (NK1 antagonist) and dexamethasone are added for highly emetogenic regimens.'],
  ['Dronabinol', 'This is a cannabinoid receptor agonist.'],
  ['Aprepitant', 'Aprepitant blocks NK1 (G protein–coupled) receptors.'],
  ['Metoclopramide', 'Metoclopramide is a D2 antagonist (also prokinetic), with risk of extrapyramidal effects.'],
  ['Scopolamine', 'This muscarinic antagonist is used for motion sickness.']
 ], a:1,
 k:'Ondansetron: 5-HT3 (ligand-gated channel) antagonist; headache, constipation, QT prolongation.'
},
{
 id:'gi110', s:'Gastrointestinal', d:'Pathology',
 q:'A 32-year-old woman who has taken combined oral contraceptives for 12 years has sudden right upper quadrant pain and lightheadedness. BP is 92/58 mm Hg. Hemoglobin falls from 12.8 to 9.6 g/dL over 6 hours. CT shows a 7-cm well-defined liver mass with fresh hemorrhage and blood in the peritoneum. She has no cirrhosis or viral hepatitis. Biopsy of the resected lesion shows sheets of benign hepatocytes without portal tracts or bile ducts.',
 ask:'What is the most likely diagnosis?',
 c:[
  ['Hepatocellular carcinoma', 'HCC usually arises in cirrhosis and shows atypia.'],
  ['Hepatocellular adenoma', 'Correct. Hepatic adenomas are linked to oral contraceptives and anabolic steroids. They lack portal tracts and can rupture with hemorrhage (especially in pregnancy) or rarely turn malignant. Treatment: stop estrogen; resect if >5 cm or in men. Hemangiomas are the most common benign liver tumor but rarely bleed, and biopsy is avoided because of bleeding risk. Focal nodular hyperplasia has a central stellate scar.'],
  ['Hepatic metastasis', 'Metastases are usually multiple.'],
  ['Angiosarcoma', 'Angiosarcoma is malignant vascular (vinyl chloride, arsenic).'],
  ['Focal nodular hyperplasia', 'FNH has a central scar with bile ducts and rarely bleeds.'],
  ['Cavernous hemangioma', 'Hemangiomas are vascular spaces, not hepatocytes, and rarely rupture.']
 ], a:1,
 k:'Hepatic adenoma: OCP/anabolic steroids, no portal tracts, rupture risk; hemangioma: most common, avoid biopsy; FNH: central scar.'
},
{
 id:'gi111', s:'Gastrointestinal', d:'Physiology',
 q:'A 45-year-old woman had resection of most of her small intestine, including the terminal ileum and ileocecal valve, after a mesenteric infarction. Remaining jejunum is 90 cm, attached to the colon. Over the next months she has watery diarrhea, weight loss and oxalate kidney stones. She also develops macrocytic anemia.',
 ask:'Which mechanism best explains her kidney stones?',
 c:[
  ['High urine uric acid from cell turnover', 'Not the main mechanism.'],
  ['Cystine excretion from a transport defect', 'Cystinuria is inherited.'],
  ['Unabsorbed fat binds calcium in the gut, freeing oxalate to be absorbed in the colon', 'Correct. With ileal resection, bile acids are lost, causing fat malabsorption. Fatty acids bind calcium, leaving oxalate free to be absorbed by the colon (enteric hyperoxaluria), which causes calcium oxalate stones. Bile acids reaching the colon also cause diarrhea. B12 malabsorption follows ileal loss. Treatment includes a low-fat, low-oxalate diet and calcium with meals.'],
  ['Low urine citrate from alkalosis', 'Diarrhea causes metabolic acidosis, which lowers citrate, but enteric hyperoxaluria is the main cause.'],
  ['Hypercalciuria from high vitamin D', 'Vitamin D absorption is reduced.'],
  ['Urease-producing bacteria in urine', 'That causes struvite stones.']
 ], a:2,
 k:'Ileal resection: bile acid loss → fat binds calcium → free oxalate absorbed in colon → calcium oxalate stones; B12 deficiency.'
},
{
 id:'gi112', s:'Gastrointestinal', d:'Microbiology',
 q:'A 34-year-old man returns from a year in rural Mexico with 2 weeks of fever and right upper quadrant pain. He had bloody diarrhea 3 months ago that resolved. Temperature is 38.9°C, and the liver is tender. Ultrasound shows a single 6-cm hypoechoic lesion in the right lobe. Aspiration produces brown, odorless "anchovy paste" fluid without neutrophils or bacteria on Gram stain. Serology is positive.',
 ask:'Which finding in his earlier stool would most likely have been seen?',
 c:[
  ['Acid-fast oocysts', 'That is Cryptosporidium.'],
  ['Eggs with a lateral spine', 'That is Schistosoma mansoni.'],
  ['Larvae in stool', 'That fits Strongyloides.'],
  ['Trophozoites containing ingested red blood cells', 'Correct. Entamoeba histolytica causes flask-shaped colonic ulcers and dysentery, then can reach the liver through the portal vein, forming an abscess with anchovy-paste fluid. Cysts have up to 4 nuclei, and trophozoites with ingested RBCs are diagnostic. Treatment: metronidazole, then a luminal agent (paromomycin or iodoquinol) to clear cysts.'],
  ['Cysts with 2 nuclei and flagellated trophozoites shaped like a pear', 'That describes Giardia, which does not invade.'],
  ['Gram-negative curved rods', 'That fits Campylobacter.']
 ], a:3,
 k:'Amebic liver abscess: E. histolytica, anchovy-paste fluid, trophozoites with RBCs; metronidazole + luminal agent.'
},
{
 id:'gi113', s:'Gastrointestinal', d:'Pathology',
 q:'A 29-year-old woman has abdominal pain and swelling for 3 weeks. She has polycythemia vera with a JAK2 V617F mutation and takes oral contraceptives. Exam shows tender hepatomegaly and ascites. Doppler ultrasound shows absent flow in the hepatic veins. Liver biopsy shows centrilobular congestion and necrosis.',
 ask:'Which statement best describes this condition?',
 c:[
  ['Hepatic venous outflow obstruction causing congestive liver injury, ascites with high serum-ascites albumin gradient and high ascitic protein', 'Correct. Budd-Chiari syndrome results from hepatic vein or IVC thrombosis, often from myeloproliferative neoplasms (JAK2), OCP use, pregnancy or hypercoagulable states. Findings: painful hepatomegaly, ascites (SAAG ≥1.1, protein ≥2.5 g/dL), and centrilobular congestion ("nutmeg liver"). The caudate lobe often enlarges because it drains directly into the IVC. JVD is absent, unlike right heart failure.'],
  ['Sinusoidal obstruction from bone marrow transplant conditioning', 'Veno-occlusive disease affects small hepatic venules after conditioning.'],
  ['Right heart failure with JVD', 'Heart failure raises JVP; here hepatic veins are thrombosed.'],
  ['Portal vein thrombosis with normal liver size', 'Portal vein thrombosis does not cause centrilobular congestion.'],
  ['Primary biliary cholangitis', 'PBC causes cholestasis, not venous obstruction.'],
  ['Autoimmune hepatitis', 'There is no interface hepatitis.']
 ], a:0,
 k:'Budd-Chiari: hepatic vein thrombosis (JAK2 MPN, OCPs), painful hepatomegaly, ascites, nutmeg liver, caudate enlargement, no JVD.'
},
{
 id:'gi114', s:'Gastrointestinal', d:'Biochemistry',
 q:'A healthy 10-year-old boy has a routine urinalysis that shows a positive copper reduction test for reducing sugars, while the glucose oxidase dipstick is negative. He has no symptoms, eats a normal diet including fruit, and growth is normal. Further testing shows fructose in the urine.',
 ask:'Which enzyme is most likely deficient?',
 c:[
  ['Glucose-6-phosphatase', 'This is von Gierke disease.'],
  ['Galactokinase', 'This causes galactosuria and cataracts.'],
  ['Aldose reductase', 'This converts glucose to sorbitol.'],
  ['Galactose-1-phosphate uridyltransferase', 'This causes classic galactosemia.'],
  ['Fructokinase', 'Correct. Essential fructosuria is a benign autosomal recessive deficiency of fructokinase. Fructose is not phosphorylated in the liver, so it appears in blood and urine; some is handled by hexokinase. Hereditary fructose intolerance (aldolase B deficiency) causes hypoglycemia, vomiting and liver damage after fructose because fructose-1-phosphate traps phosphate.'],
  ['Aldolase B', 'That causes hereditary fructose intolerance with symptoms.']
 ], a:4,
 k:'Essential fructosuria: fructokinase deficiency, benign, fructose in urine; HFI: aldolase B, hypoglycemia and liver failure.'
},
{
 id:'gi115', s:'Gastrointestinal', d:'Anatomy',
 q:'A 41-year-old man is in the operating room after a motorcycle crash with a deep liver laceration. Bleeding continues despite packing. The surgeon places a finger through an opening behind the free edge of the lesser omentum and compresses the hepatoduodenal ligament between thumb and finger, and the bleeding slows dramatically.',
 ask:'Which structures are being compressed?',
 c:[
  ['Gastroduodenal artery', 'This runs behind the duodenum.'],
  ['Proper hepatic artery, portal vein and common bile duct', 'Correct. The Pringle maneuver compresses the hepatoduodenal ligament, which contains the portal triad, by placing a finger through the epiploic foramen (of Winslow), connecting the greater sac to the lesser sac. Persistent bleeding during a Pringle maneuver suggests injury to the hepatic veins or IVC, which are not in the ligament.'],
  ['Left gastric artery and vein', 'These are in the hepatogastric ligament.'],
  ['Splenic artery and vein', 'These run along the pancreas.'],
  ['Superior mesenteric artery and vein', 'These lie behind the pancreas.'],
  ['Hepatic veins and inferior vena cava', 'These are not in the hepatoduodenal ligament; bleeding from them continues.']
 ], a:1,
 k:'Pringle maneuver: compress hepatoduodenal ligament (portal triad) through the epiploic foramen; ongoing bleed = hepatic veins/IVC.'
},
{
 id:'gi116', s:'Gastrointestinal', d:'Immunology',
 q:'A 24-year-old woman has fatigue, joint aches and jaundice for 2 months. She has Hashimoto thyroiditis. She takes no medications or herbal products and drinks rarely. Viral hepatitis serologies are negative. Liver biopsy shows lymphocytes and plasma cells eroding the limiting plate around portal tracts (interface hepatitis).',
 labs:[['ALT','620 U/L'],['AST','540 U/L'],['Total bilirubin','4.2 mg/dL'],['IgG','2,800 mg/dL'],['Anti–smooth muscle antibody','Positive'],['Antimitochondrial antibody','Negative']],
 ask:'What is the most appropriate initial treatment?',
 c:[
  ['Ursodeoxycholic acid', 'This treats primary biliary cholangitis (AMA-positive).'],
  ['Tenofovir', 'This treats hepatitis B.'],
  ['Penicillamine', 'This treats Wilson disease.'],
  ['Observation only', 'Untreated disease progresses to cirrhosis.'],
  ['Prednisone with or without azathioprine', 'Correct. Autoimmune hepatitis type 1 (most common, young women) has ANA and anti–smooth muscle antibodies, high IgG and interface hepatitis with plasma cells. Type 2 (children) has anti-LKM1. Treatment is corticosteroids, often with azathioprine as a steroid-sparing agent. Untreated, it progresses to cirrhosis.'],
  ['Phlebotomy', 'This treats hemochromatosis.']
 ], a:4,
 k:'Autoimmune hepatitis: young woman, anti–smooth muscle/ANA, ↑ IgG, interface hepatitis with plasma cells; steroids ± azathioprine.'
},
{
 id:'gi117', s:'Gastrointestinal', d:'Genetics',
 q:'A 36-year-old man had a total colectomy at age 22 for hundreds of adenomatous colon polyps. He also has multiple osteomas of the jaw, epidermoid cysts and a desmoid tumor of the abdominal wall. Testing confirmed a pathogenic APC variant. His sister, age 15, and brother, age 10, have not been tested.',
 ask:'Which screening plan is most appropriate for his siblings?',
 c:[
  ['Begin colonoscopy at age 45', 'That is average-risk screening.'],
  ['No testing until symptoms appear', 'Cancer can develop before symptoms.'],
  ['Screen only the sister, because males are less often affected', 'Autosomal dominant conditions affect both sexes equally.'],
  ['Begin colonoscopy at 40 or 10 years before the youngest case', 'That fits a first-degree relative with sporadic colorectal cancer.'],
  ['Offer APC genetic testing; if positive, begin colonoscopy (or sigmoidoscopy) around age 10–12, repeated yearly', 'Correct. Gardner syndrome is a variant of familial adenomatous polyposis (APC on chromosome 5q, autosomal dominant) with osteomas, soft-tissue tumors and desmoids. At-risk relatives should have targeted genetic testing. Carriers need endoscopic surveillance starting at 10–12 years and eventual prophylactic colectomy; noncarriers follow average-risk screening.'],
  ['Annual fecal occult blood tests from age 30', 'Inadequate for FAP carriers.']
 ], a:4,
 k:'FAP/Gardner (APC, AD): test at-risk relatives; carriers start colonoscopy at ~10–12 yr; osteomas, desmoids, epidermoid cysts.'
},
{
 id:'gi118', s:'Gastrointestinal', d:'Physiology',
 q:'A 60-year-old man had a truncal vagotomy decades ago for refractory peptic ulcer disease. A researcher studies his gastric acid secretion during sham feeding (chewing and spitting food). Normally, vagal stimulation increases acid both directly through acetylcholine on parietal cells and indirectly through gastrin. The researcher notes that the vagus releases a different neurotransmitter, not acetylcholine, onto G cells.',
 ask:'Which neurotransmitter do vagal fibers release onto G cells?',
 c:[
  ['Vasoactive intestinal peptide', 'VIP relaxes smooth muscle and stimulates secretion.'],
  ['Acetylcholine', 'ACh acts on parietal and ECL cells, not on G cells.'],
  ['Gastrin-releasing peptide', 'Correct. Vagal fibers release GRP onto G cells, stimulating gastrin release, which is why atropine does not block vagally mediated gastrin release. Vagal ACh acts directly on parietal cells (M3) and on enterochromaffin-like cells to release histamine. Vagotomy abolishes the cephalic phase of acid secretion.'],
  ['Somatostatin', 'Somatostatin inhibits gastrin release.'],
  ['Nitric oxide', 'NO relaxes smooth muscle.'],
  ['Histamine', 'Histamine comes from ECL cells.']
 ], a:2,
 k:'Vagus → GRP → G cells (gastrin); vagal ACh acts on parietal (M3) and ECL cells; atropine does not block vagal gastrin release.'
},
{
 id:'gp115', s:'General principles', d:'Microbiology',
 q:'An outbreak of postoperative wound infections at a hospital is traced to surgical instruments that were cleaned with an alcohol-based disinfectant between cases instead of being autoclaved. Cultures from the instruments grow a gram-positive rod that forms spores. An infection control team reviews which methods kill spores.',
 ask:'Which method reliably kills bacterial spores?',
 c:[
  ['Boiling for 1 minute', 'Many spores survive boiling.'],
  ['Autoclaving with pressurized steam at 121°C', 'Correct. Spores (Bacillus, Clostridium) resist heat, drying and most chemicals because of a dipicolinic acid–calcium core and keratin-like coat. Sterilization kills spores: autoclaving, ethylene oxide, hydrogen peroxide plasma and high-level agents (glutaraldehyde with long contact). Alcohols, chlorhexidine and quaternary ammonium compounds are not sporicidal. Spore-forming C. difficile requires soap-and-water handwashing.'],
  ['Ultraviolet light for 1 minute', 'Short UV exposure does not reliably kill spores.'],
  ['70% isopropyl alcohol', 'Alcohol denatures proteins but does not kill spores.'],
  ['Chlorhexidine', 'Chlorhexidine is not sporicidal.'],
  ['Quaternary ammonium compounds', 'These are not sporicidal.']
 ], a:1,
 k:'Spores need sterilization: autoclave, ethylene oxide, H2O2 plasma, glutaraldehyde; alcohol/chlorhexidine/quats are not sporicidal.'
},
{
 id:'gp116', s:'General principles', d:'Behavioral science',
 q:'An 81-year-old woman tells her physician she worries she has dementia. She falls asleep at 9 PM, wakes at 4 AM, and wakes 2–3 times each night. She now takes slightly longer to recall names but remembers them later, manages her finances and drives without problems. Montreal Cognitive Assessment score is 27/30. Her daughter notes no change in daily function.',
 ask:'Which finding is most consistent with normal aging?',
 c:[
  ['Decreased slow-wave (N3) and REM sleep with earlier sleep timing and more awakenings', 'Correct. Normal aging brings less N3 and REM sleep, more nighttime awakenings, earlier bedtimes (phase advance) and longer sleep latency. Cognition shows slower processing and mild word-finding delays with preserved function. Dementia involves decline in function or more than one cognitive domain. Depression, alcohol use and medications should be considered for sleep problems.'],
  ['Later sleep timing (phase delay)', 'Phase delay is typical of adolescents.'],
  ['Increased REM sleep', 'REM decreases with age.'],
  ['Progressive memory loss with getting lost driving', 'This suggests dementia.'],
  ['Inability to manage finances', 'Loss of function suggests dementia.'],
  ['Increased slow-wave sleep', 'N3 sleep decreases with age.']
 ], a:0,
 k:'Normal aging: ↓ N3 and REM, phase advance, more awakenings, slower processing with intact function.'
},
{
 id:'gp117', s:'General principles', d:'Pharmacology',
 q:'A 28-year-old man is newly diagnosed with HIV. He starts a single-tablet regimen of bictegravir, tenofovir alafenamide and emtricitabine. Two months later, his viral load is undetectable. He mentions that he takes an antacid containing magnesium and aluminum at the same time as his pills for heartburn.',
 ask:'Which step does bictegravir block, and how does the antacid interact with it?',
 c:[
  ['CCR5 binding; antacids block CYP3A4', 'That is maraviroc.'],
  ['Cleavage of Gag-Pol polyproteins; antacids have no effect', 'That is protease inhibitors.'],
  ['Reverse transcription of RNA into DNA; antacids increase absorption', 'That is the NRTI/NNRTI target, and antacids reduce absorption of INSTIs.'],
  ['Viral fusion via gp41; antacids increase metabolism', 'That is enfuvirtide.'],
  ['Insertion of viral DNA into host chromosomes; polyvalent cations chelate the drug and reduce absorption', 'Correct. Integrase strand-transfer inhibitors ("-tegravirs": raltegravir, dolutegravir, bictegravir) block integration of proviral DNA. They bind magnesium in the integrase active site, so antacids, iron and calcium supplements chelate them and must be separated in time. Side effects include weight gain and raised CK; dolutegravir slightly raises creatinine by blocking tubular secretion.'],
  ['Capsid assembly; antacids raise gastric pH and prevent dissolution', 'Capsid inhibitors (lenacapavir) are a different class.']
 ], a:4,
 k:'Integrase inhibitors (-tegravir) block proviral integration; chelated by Mg/Al/Ca/Fe; weight gain, ↑ CK.'
},
{
 id:'gp118', s:'General principles', d:'Pathology',
 q:'A pathologist compares tissues from two patients. The first, a 70-year-old man with long-standing hypertension, has a heart weighing 620 g with thick left ventricular walls; myocytes are enlarged with "boxcar" nuclei but are not increased in number. The second, a 35-year-old woman in the third trimester of pregnancy, has an enlarged uterus.',
 ask:'Which statement best explains the difference between the cardiac and the uterine changes?',
 c:[
  ['Cardiac myocytes are permanent cells that enlarge without dividing, whereas uterine smooth muscle shows both hypertrophy and hyperplasia', 'Correct. Hypertrophy is an increase in cell size from more structural proteins and organelles; hyperplasia is an increase in cell number and needs cells that can divide. Cardiac and skeletal muscle are permanent cells and respond by hypertrophy only. The pregnant uterus enlarges through both, driven by estrogen. Benign prostatic hyperplasia and endometrial hyperplasia are hyperplasias.'],
  ['The uterus enlarges only by hypertrophy', 'Both occur in pregnancy.'],
  ['Both are irreversible', 'Pregnancy-related changes reverse after birth.'],
  ['Both changes are forms of metaplasia', 'Metaplasia is replacement of one cell type with another.'],
  ['Cardiac myocytes undergo hyperplasia in response to pressure overload', 'Adult myocytes do not divide significantly.'],
  ['Cardiac changes are atrophy from ischemia', 'Atrophy reduces size.']
 ], a:0,
 k:'Hypertrophy = ↑ cell size (permanent cells such as myocytes); hyperplasia = ↑ cell number (dividing cells); pregnant uterus = both.'
},
{
 id:'gp119', s:'General principles', d:'Biochemistry',
 q:'A researcher studies collagen in several tissues of a mouse. In one tissue, collagen forms a sheet-like network rather than fibrils and is a target of autoantibodies in a human disease causing hematuria and hemoptysis. In another tissue, collagen forms a fine meshwork supporting lymph node and bone marrow cells.',
 ask:'Which pair of collagen types correctly matches these tissues?',
 c:[
  ['Type I in basement membranes; type II in reticular fibers', 'Type I is in bone and skin; type II is in cartilage.'],
  ['Type III in basement membranes; type I in reticular fibers', 'These are reversed.'],
  ['Type IV in basement membranes; type III in reticular fibers', 'Correct. Type IV collagen forms basement membranes (glomerulus, lung, lens) and is targeted in Goodpasture syndrome (α3 chain) and mutated in Alport syndrome. Type III collagen forms reticulin in lymphoid organs, marrow, blood vessels and granulation tissue; it is defective in vascular Ehlers-Danlos. Type I is bone, skin and tendon (osteogenesis imperfecta); type II is cartilage and vitreous.'],
  ['Type V in basement membranes; type II in reticular fibers', 'Type V is associated with classic Ehlers-Danlos.'],
  ['Type IV in both tissues', 'Reticular fibers are type III.'],
  ['Type II in basement membranes; type IV in reticular fibers', 'These are reversed and incorrect.']
 ], a:2,
 k:'Collagen: I bone/skin/tendon; II cartilage/vitreous; III reticulin/vessels/granulation tissue; IV basement membrane (Goodpasture, Alport).'
},
{
 id:'gp120', s:'General principles', d:'Immunology',
 q:'A 55-year-old man is admitted with community-acquired pneumonia. On day 2, labs show the results below. A medical student asks why some liver proteins rise during infection while others fall.',
 labs:[['C-reactive protein','186 mg/L'],['Ferritin','1,050 ng/mL'],['Fibrinogen','620 mg/dL'],['Albumin','2.9 g/dL'],['Transferrin','Low'],['Serum iron','Low']],
 ask:'Which cytokine is the main driver of these changes?',
 c:[
  ['IL-5', 'IL-5 stimulates eosinophils.'],
  ['IL-6', 'Correct. IL-6 (with IL-1 and TNF-α) drives hepatic synthesis of positive acute phase reactants (CRP, ferritin, fibrinogen, hepcidin, serum amyloid A, haptoglobin) and reduces negative ones (albumin, transferrin, transthyretin). Hepcidin lowers serum iron by trapping iron in macrophages, which underlies anemia of chronic disease. Fibrinogen raises the ESR.'],
  ['IL-4', 'IL-4 drives Th2 and IgE responses.'],
  ['IFN-α', 'IFN-α has antiviral effects.'],
  ['IL-10', 'IL-10 is anti-inflammatory.'],
  ['IL-2', 'IL-2 stimulates T-cell growth.']
 ], a:1,
 k:'IL-6 drives acute phase: ↑ CRP, ferritin, fibrinogen, hepcidin, SAA; ↓ albumin, transferrin.'
},
{
 id:'gp121', s:'General principles', d:'Pharmacology',
 q:'A 42-year-old woman with HIV has taken a regimen containing ritonavir-boosted darunavir for 6 years. She now has fat accumulation over her upper back and abdomen with thinning of the face and limbs. Fasting glucose is 128 mg/dL. She also takes a statin and an inhaled steroid for asthma.',
 ask:'Why is a small dose of ritonavir included in her regimen?',
 c:[
  ['It prevents lipodystrophy', 'PIs cause lipodystrophy.'],
  ['It induces CYP3A4, lowering toxicity', 'It inhibits CYP3A4.'],
  ['It inhibits integrase', 'That is the "-tegravir" class.'],
  ['It strongly inhibits CYP3A4, raising levels of the other protease inhibitor', 'Correct. Protease inhibitors ("-navirs") block HIV protease, preventing cleavage of Gag-Pol polyproteins into mature proteins. Low-dose ritonavir (or cobicistat) is a booster that inhibits CYP3A4. This also raises levels of other drugs metabolized by CYP3A4, such as simvastatin and inhaled fluticasone (risk of Cushing syndrome). PIs cause lipodystrophy and hyperglycemia; indinavir causes kidney stones.'],
  ['It blocks reverse transcriptase', 'It is a protease inhibitor.'],
  ['It prevents viral entry via CCR5', 'That is maraviroc.']
 ], a:3,
 k:'Ritonavir/cobicistat boost PIs by inhibiting CYP3A4 (interactions: statins, fluticasone); PIs cause lipodystrophy, hyperglycemia.'
},
{
 id:'gp122', s:'General principles', d:'Microbiology',
 q:'A microbiology lab receives a stool sample from a 30-year-old man with bloody diarrhea after a picnic. The sample is plated on several media. One plate grows colorless (non–lactose-fermenting) colonies with black centers. Another plate is a medium used to isolate a different pathogen from throat swabs and contains tellurite.',
 ask:'Which statement about these culture media is most accurate?',
 c:[
  ['BCYE agar grows Shigella', 'BCYE is for Legionella.'],
  ['MacConkey agar turns Salmonella pink', 'Salmonella does not ferment lactose and stays colorless.'],
  ['Löwenstein-Jensen agar selects for Corynebacterium', 'It is used for M. tuberculosis.'],
  ['Tellurite agar is used for Bordetella', 'Bordetella grows on Bordet-Gengou or Regan-Lowe.'],
  ['Hektoen or xylose-lysine-deoxycholate agar distinguishes Salmonella (H2S, black centers) from Shigella; tellurite agar selects for Corynebacterium diphtheriae', 'Correct. Selective media favor certain organisms; differential media show distinguishing traits. Salmonella makes H2S (black colonies) and is non-lactose fermenting; Shigella makes no H2S. Other examples: Thayer-Martin (Neisseria gonorrhoeae), Bordet-Gengou or Regan-Lowe (Bordetella), BCYE (Legionella), Löwenstein-Jensen (Mycobacterium tuberculosis), MacConkey (lactose fermenters pink), EMB (E. coli green sheen), Sabouraud (fungi).'],
  ['Thayer-Martin agar is used for stool pathogens', 'Thayer-Martin is for Neisseria.']
 ], a:4,
 k:'Media: XLD/Hektoen (Salmonella H2S+), tellurite (diphtheria), Thayer-Martin (gonorrhea), BCYE (Legionella), L-J (TB), Bordet-Gengou (pertussis).'
},
{
 id:'gp123', s:'General principles', d:'Physiology',
 q:'A 19-year-old army recruit collapses during a midday march in hot, humid weather. He is confused and combative. Rectal temperature is 41.8°C. His skin is hot and dry. Heart rate is 140/min, BP 88/50 mm Hg. Labs show high creatine kinase, elevated creatinine and prolonged PT. He had no medications or drugs.',
 ask:'What is the most appropriate immediate treatment?',
 c:[
  ['Wrap him in warm blankets to slow cooling', 'Cooling should be rapid.'],
  ['Rapid cooling by cold-water immersion', 'Correct. Exertional heat stroke (core temperature >40°C with CNS dysfunction) is an emergency. The goal is rapid cooling to ~39°C within 30 minutes, best achieved by cold-water immersion or evaporative cooling. Complications: rhabdomyolysis, acute kidney injury, DIC, liver injury. Antipyretics do not work because the hypothalamic set point is normal. Dantrolene is for malignant hyperthermia.'],
  ['Bromocriptine', 'Used in neuroleptic malignant syndrome.'],
  ['Oral fluids and rest in shade only', 'Inadequate for heat stroke.'],
  ['Acetaminophen', 'Antipyretics do not lower temperature in heat stroke.'],
  ['Dantrolene', 'Used for malignant hyperthermia; not shown to help heat stroke.']
 ], a:1,
 k:'Heat stroke: >40°C + CNS dysfunction; rapid cold-water immersion; antipyretics ineffective (normal set point); rhabdo, AKI, DIC.'
},
{
 id:'gp124', s:'General principles', d:'Pharmacology',
 q:'A 50-year-old man with chronic hepatitis C genotype 1a and compensated cirrhosis is started on a 12-week regimen of sofosbuvir and velpatasvir. He also takes amiodarone for atrial fibrillation. His pharmacist calls the physician with a safety concern.',
 ask:'Which statement about this regimen is most accurate?',
 c:[
  ['Sofosbuvir inhibits the NS3/4A protease', 'That is "-previr" drugs.'],
  ['Sofosbuvir is a nucleotide inhibitor of the NS5B RNA polymerase, and combining it with amiodarone can cause severe bradycardia', 'Correct. HCV direct-acting antivirals: NS5B polymerase inhibitors (sofosbuvir, "-buvir"), NS5A inhibitors (velpatasvir, ledipasvir, "-asvir"), and NS3/4A protease inhibitors (glecaprevir, "-previr"). They cure >95% of cases. Sofosbuvir with amiodarone can cause symptomatic bradycardia. Check hepatitis B status first because DAAs can reactivate HBV.'],
  ['The regimen needs ribavirin and interferon for all patients', 'Modern DAAs are interferon-free.'],
  ['The regimen has no notable drug interactions', 'Amiodarone interaction is serious.'],
  ['Velpatasvir inhibits reverse transcriptase', 'HCV has no reverse transcriptase.'],
  ['Hepatitis B reactivation is not a concern', 'HBV can reactivate; screen first.']
 ], a:1,
 k:'HCV DAAs: -buvir (NS5B), -asvir (NS5A), -previr (NS3/4A); sofosbuvir + amiodarone → bradycardia; screen for HBV.'
},
{
 id:'gp125', s:'General principles', d:'Pathology',
 q:'A 62-year-old man has a resected colon adenocarcinoma. The pathology report states that the tumor cells form few glands and show marked nuclear pleomorphism and frequent mitoses. The tumor invades through the muscularis propria into pericolic fat, 3 of 18 lymph nodes contain tumor, and CT shows no distant metastases.',
 ask:'Which statement about this report is most accurate?',
 c:[
  ['Stage is based on nuclear pleomorphism', 'Stage is anatomic extent.'],
  ['The lymph node and invasion findings define stage, which predicts prognosis better than the grade', 'Correct. Grade describes how much tumor cells resemble normal tissue (differentiation, mitoses). Stage (TNM) describes size/depth (T), node spread (N) and metastasis (M), and has more prognostic value. Here, T3 N1 M0 is stage III, which usually gets adjuvant chemotherapy.'],
  ['Grade is based on lymph node spread', 'Grade is based on histology.'],
  ['Stage cannot be determined without metastases', 'Stage is assigned with or without metastases.'],
  ['Poorly differentiated tumors are low grade', 'Poor differentiation means high grade.'],
  ['Grade predicts prognosis better than stage', 'Stage is the stronger predictor for most cancers.']
 ], a:1,
 k:'Grade = differentiation (histology); stage = TNM extent, stronger prognostic factor.'
}
);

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
}
);

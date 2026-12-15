// Question bank, batch 08. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc65', s:'Biochem & genetics', d:'Biochemistry',
 q:'Two boys are evaluated in a metabolic genetics clinic. Boy A is 2 years old, the child of parents who are second cousins, and has an older sister with an identical illness who died at 8 years. He has markedly coarse facial features with a depressed nasal bridge, thick lips, macroglossia and gingival hypertrophy, bilateral dense corneal clouding evident to the naked eye, a liver palpable 6 cm and a spleen 5 cm below the costal margins, umbilical and inguinal herniae, progressive stiffening of all joints with claw hands and limited shoulder abduction, a thoracolumbar gibbus with an anteroinferior beaking of the vertebral bodies on radiography, and loss of the words he had acquired at 18 months. Boy B is 5 years old and has similarly coarse features, macroglossia, hepatosplenomegaly, joint stiffness, pebbly ivory papules over the scapular region, and progressive high-frequency hearing loss; his cognition is mildly impaired with marked hyperactivity and aggressive, destructive behavior, but repeated slit-lamp examinations show entirely clear corneas. His maternal uncle had an identical illness and died at 20, and two of his mother\'s brothers were said to have been similarly affected, with no affected females in the pedigree. Quantitative urinary glycosaminoglycan analysis in both boys shows markedly increased dermatan sulfate and heparan sulfate with normal keratan sulfate, and radiographic skeletal survey in both shows dysostosis multiplex.',
 labs:[['Boy A: corneas','Densely clouded'],['Boy A: parents','Second cousins'],['Boy A: affected sibling','Sister'],['Boy B: corneas','Clear'],['Boy B: behavior','Hyperactive, aggressive'],['Boy B: affected relatives','Maternal uncles only'],['Urine dermatan sulfate (both)','Markedly elevated'],['Urine heparan sulfate (both)','Markedly elevated'],['Urine keratan sulfate (both)','Normal'],['Skeletal survey (both)','Dysostosis multiplex']],
 ask:'Which enzyme is deficient in Boy B?',
 c:[
  ['N-acetylglucosamine-1-phosphotransferase', 'This is I-cell disease.'],
  ['Hexosaminidase A', 'This causes Tay-Sachs.'],
  ['Arylsulfatase A', 'This causes metachromatic leukodystrophy.'],
  ['α-L-iduronidase', 'This is Hurler syndrome (Boy A), with corneal clouding.'],
  ['Glucocerebrosidase', 'This causes Gaucher disease.'],
  ['Iduronate-2-sulfatase', 'Correct. Hunter syndrome (MPS II) is X-linked recessive iduronate-2-sulfatase deficiency, with milder disease, aggressive behavior and no corneal clouding. Hurler syndrome (MPS I, Boy A) is autosomal recessive α-L-iduronidase deficiency with corneal clouding, gargoylism, hepatosplenomegaly, airway obstruction and developmental delay. Both store dermatan and heparan sulfate. "Hunters need to see (clearly) to aim for the X."']
 ], a:5,
 k:'Hurler (MPS I): AR α-L-iduronidase, corneal clouding, gargoylism. Hunter (MPS II): X-linked iduronate-2-sulfatase, no corneal clouding, aggressive behavior.'
},
{
 id:'bc66', s:'Biochem & genetics', d:'Genetics',
 q:'Population geneticists genotype 2,000 unrelated adults drawn from a single large, randomly mating population for two single nucleotide polymorphisms that lie 18 kilobases apart on the short arm of chromosome 6, within a region of low historical recombination. At the first site, allele A has a frequency of 0.30 and the alternative allele a frequency of 0.70; at the second site, allele B has a frequency of 0.20 and the alternative allele 0.80. Haplotypes are determined directly by long-read sequencing of individual chromosomes rather than inferred statistically, so there is no phasing error, and the genotyping call rate exceeds 99.8% with no deviation from Hardy-Weinberg equilibrium at either site considered separately. If alleles at the two sites were transmitted independently of one another, that is, if the two sites were in equilibrium with respect to each other, the expected frequency of chromosomes carrying both A and B would be the product of the two allele frequencies, 0.30 multiplied by 0.20, or 6%. The investigators instead observe the A-B haplotype on 15% of chromosomes, with correspondingly reduced frequencies of two of the other three haplotypes, a difference far outside the sampling error for this sample size. The same pattern is seen in two independent replication cohorts from the same population, and the excess diminishes progressively as the physical distance between the pair of markers examined is increased.',
 labs:[['Participants','2,000 unrelated adults'],['Distance between markers','18 kilobases'],['Frequency of allele A','0.30'],['Frequency of allele B','0.20'],['Expected A-B haplotype frequency','6%'],['Observed A-B haplotype frequency','15%'],['Haplotype determination','Direct, by long-read sequencing'],['Hardy-Weinberg at each site','Satisfied'],['Replication cohorts','Two, same pattern'],['Effect of greater marker distance','Excess diminishes']],
 ask:'Which concept best explains this finding?',
 c:[
  ['Locus heterogeneity', 'This means mutations in different genes cause the same phenotype.'],
  ['Hardy-Weinberg equilibrium', 'This concerns genotype frequencies at one locus.'],
  ['Genetic drift in a single family', 'The study is of unrelated individuals in a population.'],
  ['Independent assortment', 'Independent assortment would produce about 6% AB.'],
  ['Linkage disequilibrium: certain alleles at nearby loci occur together more often than expected by chance', 'Correct. Linkage disequilibrium is the nonrandom association of alleles at different loci in a population. Expected AB frequency = 0.30 × 0.20 = 0.06; the observed 0.15 is much higher. It often occurs when loci are close and have not been separated by recombination over generations, or from selection or population history. It is measured in populations, unlike linkage, which is measured within families.'],
  ['Variable expressivity', 'This refers to different severity among people with the same genotype.']
 ], a:4,
 k:'Linkage disequilibrium: alleles at nearby loci co-occur more than expected (observed haplotype frequency > product of allele frequencies); measured in populations.'
},
{
 id:'bc67', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 46-year-old man with a 20-year history of alcohol use disorder, drinking approximately 1 litre of spirits daily, presents with 4 weeks of progressive exertional dyspnea, orthopnea, bilateral leg swelling and palpitations. For the past 2 years he has eaten almost exclusively polished white rice and has consumed no meat, fish, legumes, whole grains or fortified cereal, and he takes no supplement; he has lost 8 kg. He also describes 6 months of burning dysesthesia of both feet with numbness ascending to the mid-calf and progressive difficulty climbing stairs and rising from a chair. Examination shows a temperature of 36.8°C, pulse 124/min and regular, blood pressure 104/52 mm Hg with a wide pulse pressure, respirations 24/min, elevated jugular venous pressure to the angle of the jaw, a hyperdynamic precordium with a third heart sound, bibasilar crackles, tender hepatomegaly and pitting edema to the thighs. Strikingly, his hands and feet are warm and well perfused with bounding pulses and brisk capillary refill despite the heart failure. Neurologic examination shows symmetric distal sensory loss to pinprick and vibration in a stocking distribution, absent ankle reflexes with reduced knee reflexes, and symmetric proximal weakness of 4−/5 in the hip flexors. Echocardiography shows a dilated left ventricle with an ejection fraction of 40% but a calculated cardiac output of 9.2 L/min and a low systemic vascular resistance. His lactate is 4.8 mmol/L with a normal anion gap bicarbonate deficit and normal renal and hepatic synthetic function.',
 labs:[['Pulse','124/min'],['Blood pressure','104/52 mm Hg'],['Cardiac output','9.2 L/min'],['Systemic vascular resistance','Low'],['Ejection fraction','40%'],['Extremities','Warm, bounding pulses'],['Lactate','4.8 mmol/L'],['Ankle reflexes','Absent'],['Erythrocyte transketolase activation','Markedly increased'],['Diet','Polished white rice only']],
 ask:'Deficiency of which vitamin best explains these findings?',
 c:[
  ['Thiamine (vitamin B1)', 'Correct. Thiamine (as thiamine pyrophosphate) is a cofactor for pyruvate dehydrogenase, α-ketoglutarate dehydrogenase, transketolase and branched-chain ketoacid dehydrogenase. Deficiency impairs ATP production in high-demand tissues. Dry beriberi causes symmetric peripheral neuropathy; wet beriberi causes high-output heart failure with peripheral vasodilation and edema. Lactate rises as pyruvate cannot enter the TCA cycle. Low RBC transketolase activity confirms it.'],
  ['Vitamin C', 'This causes scurvy.'],
  ['Cobalamin (vitamin B12)', 'This causes megaloblastic anemia and dorsal column disease.'],
  ['Niacin (vitamin B3)', 'This causes pellagra.'],
  ['Riboflavin (vitamin B2)', 'This causes cheilosis and corneal changes.'],
  ['Pyridoxine (vitamin B6)', 'This causes neuropathy and sideroblastic anemia, not heart failure.']
 ], a:0,
 k:'Thiamine (B1): PDH, α-KGDH, transketolase, BCKDH. Dry beriberi = neuropathy; wet = high-output HF; Wernicke-Korsakoff. Low RBC transketolase.'
},
{
 id:'bc68', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 24-year-old woman presents with 2 months of soreness of the mouth and eyes. For the past 3 years she has followed a severely restricted self-imposed diet, avoiding all dairy products, all meat, eggs, liver, nuts, green vegetables and fortified cereals, eating mainly white rice, apples and a non-fortified rice beverage, and she takes no supplements. Examination shows symmetric painful fissuring and maceration at both angles of the mouth with crusting, cracked and peeling vermilion of both lips, and a tongue that is smooth, depapillated and a striking magenta-purple colour rather than the pale beefy red seen in other deficiencies. She has bilateral conjunctival injection, photophobia and a gritty sensation, and slit-lamp examination shows fine superficial vessels extending from the limbus into the normally avascular peripheral cornea for 1 to 2 mm circumferentially, with no ulceration and no Bitot spots. There is a greasy, scaly, erythematous eruption in both nasolabial folds and over the alae nasi extending to the eyebrows and the scrotal and vulvar skin. She has mild normocytic anemia with a reticulocyte count of 1.0%. She has no dementia, no diarrhea and no photosensitive dermatitis of the sun-exposed forearms and neck, no peripheral neuropathy, no night blindness and no bleeding gums. Vitamin B12, folate, niacin metabolites, zinc, vitamin A and vitamin C are measured and are normal. A functional assay of the activity of a red cell flavoprotein enzyme, measured with and without added flavin adenine dinucleotide, shows a markedly increased activity coefficient.',
 labs:[['Angular stomatitis','Present, bilateral'],['Tongue','Magenta, depapillated'],['Corneal findings','Superficial neovascularization'],['Dermatitis','Seborrheic, nasolabial and genital'],['Niacin metabolites','Normal'],['Vitamin B12 and folate','Normal'],['Zinc','Normal'],['Vitamin A','Normal'],['Red cell glutathione reductase activity coefficient','Markedly increased'],['Photosensitive dermatitis','Absent']],
 ask:'Deficiency of which vitamin best explains these findings?',
 c:[
  ['Niacin (vitamin B3)', 'Pellagra causes photosensitive dermatitis, diarrhea and dementia.'],
  ['Vitamin C', 'Scurvy causes bleeding gums and corkscrew hairs.'],
  ['Riboflavin (vitamin B2)', 'Correct. Riboflavin is the precursor of FAD and FMN, cofactors for oxidation-reduction reactions (e.g., succinate dehydrogenase in complex II, glutathione reductase). Deficiency causes angular cheilitis, cheilosis, magenta glossitis, corneal vascularization, seborrheic dermatitis and normocytic anemia. Low red cell glutathione reductase activity confirms it. Sources include dairy, eggs and meat.'],
  ['Vitamin A', 'This causes night blindness and dry eyes.'],
  ['Thiamine (vitamin B1)', 'This causes beriberi and Wernicke encephalopathy.'],
  ['Biotin (vitamin B7)', 'This causes dermatitis, alopecia and enteritis.']
 ], a:2,
 k:'Riboflavin (B2) → FAD/FMN; deficiency: cheilosis, angular stomatitis, magenta tongue, corneal vascularization, seborrheic dermatitis; ↓RBC glutathione reductase.'
},
{
 id:'bc69', s:'Biochem & genetics', d:'Genetics',
 q:'A couple attends preconception counseling. They are first cousins: the husband\'s mother and the wife\'s mother are sisters, so the couple share one pair of grandparents. Both are 27 years old, in good health, and have never had a pregnancy. A detailed four-generation pedigree constructed by the genetic counselor documents no known inherited condition, no intellectual disability, no childhood death, no recurrent pregnancy loss, no congenital anomaly and no hearing or vision impairment on either side of the family, and the shared grandparents both lived into their eighties without known illness; the family originates from a village in which marriage between relatives has been common for several generations. Neither partner has had carrier screening. The counselor explains how degrees of relatedness are quantified, noting that first cousins share on average one-eighth of their genomes identical by descent, and that the consequence is an increased probability that both partners carry the same rare recessive allele inherited from one of their shared grandparents, with their child then homozygous for it. She contrasts the background risk of a serious congenital or genetic condition in the general population with the modest absolute increase conferred by this degree of relatedness, notes that the increase applies to autosomal recessive conditions and to multifactorial traits but not to autosomal dominant or de novo conditions, and recommends expanded carrier screening for both partners together with standard preconception folic acid.',
 labs:[['Relationship','First cousins'],['Shared ancestors','One pair of grandparents'],['Proportion of genome shared','About 1/8'],['Coefficient of inbreeding for offspring','1/16'],['Family history of genetic disease','None documented'],['Generations of pedigree reviewed','Four'],['Prior carrier screening','None'],['Background risk of serious anomaly','About 3%'],['Additional absolute risk','About 2–3%'],['Risk category affected','Autosomal recessive and multifactorial']],
 ask:'Which statement best explains their increased risk?',
 c:[
  ['Consanguinity causes new mutations in the parents\' germ cells', 'It does not increase mutation rates.'],
  ['First cousins share half of their genes, so every child will be affected', 'First-degree relatives share half; first cousins share about 1/8.'],
  ['Their risk is the same as any other couple', 'Their risk is modestly higher.'],
  ['First cousins share about 1/8 of their genes, so both are more likely to carry the same rare recessive allele inherited from a common ancestor', 'Correct. Consanguinity raises the chance that both parents carry the same rare recessive allele from a shared ancestor. First cousins share about 12.5% of their genes; their child has about 1/16 of the genome homozygous by descent. The absolute added risk of a serious birth defect or genetic disorder is about 2–3% above the general population background risk of about 3%. Counseling and carrier screening are offered.'],
  ['Consanguinity mainly raises the risk of autosomal dominant disorders', 'It mainly raises the risk of autosomal recessive disorders.'],
  ['Consanguinity mainly increases the risk of chromosomal trisomies', 'Trisomies relate mainly to maternal age, not relatedness.']
 ], a:3,
 k:'Consanguinity ↑ risk of autosomal recessive disease (shared rare alleles); first cousins share ~1/8 of genes; ~2–3% added risk over ~3% baseline; offer carrier screening.'
},
{
 id:'bc70', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 35-year-old man began isoniazid 300 mg daily 4 months ago for latent tuberculosis identified on pre-employment screening with a positive interferon-gamma release assay and a normal chest radiograph. He was not prescribed any vitamin supplement and his diet is adequate but monotonous. He now reports 6 weeks of increasing fatigue, exertional dyspnea on climbing two flights, and symmetric burning numbness and tingling of both feet that has spread to the mid-calf, worse at night. Examination shows conjunctival pallor, no jaundice, no hepatosplenomegaly, no glossitis and no cheilosis; there is symmetric reduction of pinprick and vibration sense to the mid-shin with absent ankle jerks and preserved power. Laboratory studies show a hemoglobin of 8.6 g/dL with a mean corpuscular volume of 72 fL and a markedly raised red cell distribution width, a reticulocyte count of 1.2%, a serum iron of 210 µg/dL with a transferrin saturation of 72% and a ferritin of 640 ng/mL, a normal vitamin B12, folate, lead level and hemoglobin electrophoresis, and no evidence of hemolysis. The peripheral smear shows a dimorphic population of hypochromic microcytic and normochromic cells with basophilic stippling. A bone marrow aspirate shows erythroid hyperplasia with dysplastic normoblasts, and a Prussian blue stain reveals iron-laden mitochondria forming a complete ring around the nucleus in 38% of erythroid precursors.',
 labs:[['Hemoglobin','8.6 g/dL'],['Mean corpuscular volume','72 fL'],['Reticulocyte count','1.2%'],['Serum iron','210 µg/dL'],['Transferrin saturation','72%'],['Ferritin','640 ng/mL'],['Vitamin B12 and folate','Normal'],['Blood lead level','Normal'],['Peripheral smear','Dimorphic, basophilic stippling'],['Prussian blue stain','Ringed sideroblasts in 38%']],
 ask:'Which step in heme synthesis is most directly impaired?',
 c:[
  ['Porphobilinogen deaminase', 'Deficiency causes acute intermittent porphyria.'],
  ['δ-Aminolevulinic acid synthase, which needs pyridoxal phosphate', 'Correct. Isoniazid depletes vitamin B6 (pyridoxine). Pyridoxal phosphate is the cofactor for ALA synthase, the rate-limiting first step of heme synthesis in mitochondria. Low heme causes microcytic, sideroblastic anemia with iron building up in mitochondria (ringed sideroblasts) and high serum iron. B6 is also needed for transamination and neurotransmitter synthesis, so deficiency causes neuropathy and seizures. Give B6 with isoniazid.'],
  ['Uroporphyrinogen decarboxylase', 'Deficiency causes porphyria cutanea tarda.'],
  ['δ-ALA dehydratase', 'Lead inhibits this enzyme.'],
  ['Globin chain synthesis', 'This is impaired in thalassemia, which lacks ringed sideroblasts.'],
  ['Ferrochelatase, which inserts iron into protoporphyrin', 'Lead inhibits this; B6 is not its cofactor.']
 ], a:1,
 k:'Vitamin B6 (isoniazid): cofactor for ALA synthase → sideroblastic anemia (ringed sideroblasts, high iron), neuropathy, seizures; supplement with INH.'
},
{
 id:'bc71', s:'Biochem & genetics', d:'Genetics',
 q:'A 36-year-old woman, gravida 3 para 2, presents at 16 weeks and 2 days of gestation for prenatal care. She declined first-trimester combined screening because she presented late to care, and she now requests a serum screening test rather than cell-free DNA analysis, which is not covered by her insurance. Gestational age has been confirmed by an ultrasound at 15 weeks showing a biparietal diameter and femur length concordant with her last menstrual period to within 3 days, and the scan showed a single live fetus with normal amniotic fluid volume, an intact cranium and spine on the views obtained, no abdominal wall defect, and a nuchal fold measurement at the upper limit of normal. She is a non-smoker, is not diabetic, weighs 68 kg, has no family history of congenital anomaly or aneuploidy, takes a prenatal vitamin with folic acid and has had no bleeding. Her two previous children are healthy. A maternal serum quadruple screen is drawn, measuring alpha-fetoprotein, total human chorionic gonadotropin, unconjugated estriol and inhibin A, with each analyte reported as a multiple of the gestational-age-specific median and combined with her age to produce a risk estimate. The laboratory reports a pattern of analytes that, combined with her age-related prior risk, yields an adjusted risk above the screen-positive threshold, and she is counselled about diagnostic confirmation by amniocentesis.',
 ex:[{t:'table',title:'Quad screen (multiples of the median)',head:['Marker','Result'],rows:[['Alpha-fetoprotein','0.6 (low)'],['β-hCG','2.3 (high)'],['Unconjugated estriol','0.6 (low)'],['Inhibin A','2.1 (high)']]}],
 labs:[['Gestational age','16 weeks 2 days, ultrasound confirmed'],['Maternal age','36 years'],['Alpha-fetoprotein','0.68 MoM'],['Total human chorionic gonadotropin','2.3 MoM'],['Unconjugated estriol','0.62 MoM'],['Inhibin A','2.1 MoM'],['Nuchal fold','Upper limit of normal'],['Maternal weight','68 kg'],['Diabetes','Absent'],['Fetal number','One']],
 ask:'Which condition is most likely suggested by this pattern?',
 c:[
  ['Trisomy 21 (Down syndrome)', 'Correct. The quad screen pattern for trisomy 21 is low AFP, high hCG, low estriol and high inhibin A ("HI" for Down: hCG and Inhibin high). Trisomy 18 shows all four low (or inhibin normal). Neural tube defects and abdominal wall defects raise AFP. A positive screen is followed by cell-free DNA testing or diagnostic testing (amniocentesis).'],
  ['Twin pregnancy', 'Twins raise AFP and other markers.'],
  ['Open neural tube defect', 'This raises AFP.'],
  ['Trisomy 18 (Edwards syndrome)', 'Trisomy 18 shows low AFP, low hCG and low estriol.'],
  ['Normal pregnancy', 'All markers would be near 1.0 MoM.'],
  ['Gastroschisis', 'This raises AFP.']
 ], a:0,
 k:'Quad screen: trisomy 21 → ↓AFP, ↑hCG, ↓estriol, ↑inhibin A; trisomy 18 → all ↓; NTD/abdominal wall defect → ↑AFP; confirm with cfDNA or amniocentesis.'
},
{
 id:'bs66', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators study 600 adults to see how daily sodium intake relates to systolic blood pressure. They fit a linear regression model with systolic blood pressure (mm Hg) as the outcome and sodium intake (grams per day) as the predictor, adjusting for age and body mass index.',
 ex:[{t:'table',title:'Regression results',head:['Term','Coefficient','95% CI','p-value'],rows:[['Intercept','98.0','',''],['Sodium (g/day)','2.4','1.1 to 3.7','<0.001'],['Age (years)','0.5','0.4 to 0.6','<0.001'],['BMI (kg/m²)','0.9','0.6 to 1.2','<0.001']]}],
 ask:'Which statement best interprets the sodium coefficient?',
 c:[
  ['People eating sodium have a blood pressure of 2.4 mm Hg', 'The coefficient is a change per unit, not an absolute value.'],
  ['Each additional gram of sodium multiplies the odds of hypertension by 2.4', 'This describes a logistic regression odds ratio.'],
  ['Each additional gram of sodium per day is associated with a 2.4 mm Hg higher systolic pressure, holding age and BMI constant', 'Correct. In linear regression, the coefficient (slope) is the expected change in the outcome for a one-unit increase in the predictor, holding other variables in the model constant. The confidence interval excludes 0, matching p < 0.001. Regression shows association, not causation, and an observational study can still be confounded by unmeasured factors.'],
  ['Sodium explains 2.4% of the variation in blood pressure', 'Variance explained is given by R², not the coefficient.'],
  ['The correlation between sodium and blood pressure is 2.4', 'Correlation coefficients range from −1 to +1.'],
  ['Sodium causes a 2.4 mm Hg rise in blood pressure for each gram', 'Observational regression does not prove causation.']
 ], a:2,
 k:'Linear regression coefficient: change in outcome per 1-unit increase in predictor, others held constant; CI excluding 0 ↔ p < 0.05; association, not causation.'
},
{
 id:'bs67', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A lab measures fasting glucose in 10,000 healthy adults. The values follow a normal (bell-shaped) distribution with a mean of 90 mg/dL and a standard deviation of 8 mg/dL. The lab sets its reference range to include the middle 95% of healthy people.',
 ex:[{t:'line',title:'Fasting glucose in healthy adults',x:{label:'Glucose (mg/dL)',min:66,max:114,step:8},y:{label:'Relative frequency',min:0,max:10},series:[{name:'Distribution',pts:[[66,0.1],[74,1.3],[82,6],[90,10],[98,6],[106,1.3],[114,0.1]]}]}],
 ask:'Which reference range will the lab report, and what share of healthy people will fall outside it?',
 c:[
  ['66–114 mg/dL; about 0.3% outside', 'This is ±3 SD (99.7%).'],
  ['74–106 mg/dL; about 5% of healthy people will fall outside it', 'Correct. In a normal distribution, about 68% of values fall within ±1 SD, 95% within ±2 SD and 99.7% within ±3 SD. The 95% range is 90 ± 2(8) = 74–106 mg/dL (more precisely ±1.96 SD). By definition, about 5% of healthy people (2.5% on each side) will have results outside the reference range.'],
  ['82–98 mg/dL; about 32% outside', 'This is ±1 SD (68%).'],
  ['74–106 mg/dL; nobody healthy will fall outside it', 'About 5% of healthy people fall outside a 95% range.'],
  ['86–94 mg/dL; about 5% outside', 'This uses ±½ SD.'],
  ['74–106 mg/dL; about 2.5% will fall outside it', '2.5% is outside on each side, 5% in total.']
 ], a:1,
 k:'Normal distribution: ±1 SD 68%, ±2 SD 95%, ±3 SD 99.7%; a 95% reference range labels ~5% of healthy people abnormal.'
},
{
 id:'bs68', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital quality department reviews the hospital length of stay for all 500 consecutive adults admitted with community-acquired pneumonia over one year, with no exclusions and complete data for every admission. The raw data show that the single most frequently occurring length of stay is 3 days, recorded in 112 patients, and that the bulk of the distribution lies between 3 and 5 days, accounting for 68% of admissions. A minority of patients, however, had complicated courses: 22 patients developed empyema requiring decortication, mechanical ventilation or prolonged rehabilitation and stayed between 30 and 60 days, with the longest stay being 71 days, and these long stays are genuine values rather than data-entry errors, confirmed by chart review. There are no stays shorter than 1 day and no negative or missing values, so the distribution is bounded on the left at 1 and has no corresponding upper bound. A histogram with 1-day bins shows a sharp peak at 3 days, a steep fall to 7 days, and a long thin tail extending to the right across the 30 to 71 day range; a normal quantile-quantile plot departs markedly from the diagonal at the upper end, and a Shapiro-Wilk test rejects normality. The arithmetic mean is 6.8 days, the 50th percentile is 4 days, and the department must decide which measure of central tendency to publish and to use for benchmarking against other hospitals.',
 ex:[{t:'bar',title:'Length of stay (pneumonia)',cats:['1–3','4–6','7–9','10–20','21–40','41–60'],series:[{name:'Patients',vals:[180,200,60,35,17,8]}],y:{label:'Number of patients',min:0,max:220}}],
 labs:[['Admissions analyzed','500'],['Most frequent length of stay','3 days (112 patients)'],['Proportion staying 3–5 days','68%'],['Complicated stays','22 patients, 30–71 days'],['Arithmetic mean','6.8 days'],['50th percentile','4 days'],['Lower bound','1 day'],['Upper bound','None'],['Normality test','Rejected'],['Histogram shape','Long right tail']],
 ask:'Which order best describes the mean, median and mode for these data?',
 c:[
  ['The mode is highest, the median is in between and the mean is lowest', 'This is the order in a negatively skewed distribution.'],
  ['The mean is highest, the mode is in between and the median is lowest', 'The mode is at the peak, below the median in right skew.'],
  ['The median is highest, the mode is in between and the mean is lowest', 'Extreme high values pull the mean up, not down.'],
  ['All three are equal', 'This is true for a symmetric normal distribution.'],
  ['The median is highest, the mean is in between and the mode is lowest', 'The mean is pulled furthest toward the tail.'],
  ['The mean is highest, the median is in between and the mode is lowest', 'Correct. In a positively (right) skewed distribution, the long tail of high values pulls the mean upward, so mean > median > mode. In a negatively (left) skewed distribution the order is reversed. The median is a better summary of a skewed distribution because it is less affected by extreme values.']
 ], a:5,
 k:'Right (positive) skew: mean > median > mode (tail pulls mean). Left skew: mean < median < mode. Median better for skewed data.'
},
{
 id:'bs69', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Two independent research groups set out to estimate the mean low-density lipoprotein cholesterol concentration among adults aged 40 to 65 years living in the same city, using identical protocols: the same simple random sampling frame drawn from the municipal register, the same 12-hour fasting requirement, the same accredited central laboratory with a direct LDL assay, the same exclusion of participants on lipid-lowering therapy, and the same single measurement per participant. Group A enrolls 100 adults and Group B enrolls 900 adults. Response rates are similar at 82% and 80%, the age and sex distributions of both samples closely match the municipal census, and neither group has missing outcome data. Both groups find a sample mean of approximately 128 mg/dL and both report a sample standard deviation of 30 mg/dL, with a histogram in each case that is approximately normal and shows no evidence of skew or outliers; a Shapiro-Wilk test is non-significant in both samples. A reviewer asks each group to report, in addition to the mean and standard deviation, the precision with which the population mean has been estimated, and to state how increasing the sample size ninefold has affected the spread of individual measurements as opposed to the spread of the estimate of the mean itself.',
 labs:[['Group A sample size','100'],['Group B sample size','900'],['Sample standard deviation (both)','30 mg/dL'],['Sample mean (both)','About 128 mg/dL'],['Group A standard error','3 mg/dL'],['Group B standard error','1 mg/dL'],['Distribution shape','Approximately normal'],['Missing outcome data','None'],['Sampling method','Simple random'],['Measurements per participant','One']],
 ask:'How does the standard error of the mean in Group B compare with Group A?',
 c:[
  ['It is the same, because the SD is the same', 'SEM depends on sample size.'],
  ['It cannot be compared without the means', 'SEM depends on SD and n only.'],
  ['It is one-ninth as large', 'SEM falls with the square root of n, not n itself.'],
  ['It is one-third as large (1 mg/dL vs 3 mg/dL)', 'Correct. Standard error of the mean = SD/√n. Group A: 30/√100 = 3; Group B: 30/√900 = 1. The SEM measures how precisely the sample mean estimates the population mean and shrinks as sample size grows. The SD describes the spread of individual values and does not shrink with larger samples. A 95% CI is roughly mean ± 1.96 × SEM.'],
  ['It is 30 mg/dL in both groups', '30 is the SD, not the SEM.'],
  ['It is three times larger', 'Larger samples give smaller SEMs.']
 ], a:3,
 k:'SEM = SD/√n; shrinks with larger n (precision of the mean); SD describes spread of individuals; 95% CI ≈ mean ± 1.96 SEM.'
},
{
 id:'bs70', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Two studies estimate the average reduction in hemoglobin A1c produced by the same oral antidiabetic drug over 24 weeks, using the same protocol, the same eligibility criteria, the same central laboratory and the same analysis plan. Study 1 enrolled 50 patients and reported a mean reduction of 1.0 percentage point with a 95% confidence interval from 0.4 to 1.6, that is, a half-width of 0.6. Study 2 used identical methods in 800 similar patients from the same source population and reported a mean reduction of 0.9 percentage points. The standard deviation of the within-patient change in hemoglobin A1c was 2.1 percentage points in Study 1 and 2.2 in Study 2, so the variability of individual responses is essentially the same in both, and both studies had complete follow-up with no missing outcome data and used the same two-sided 95% confidence level. Neither study was stopped early and neither used any adjustment for covariates. A systematic reviewer preparing a forest plot must predict, before extracting the numbers, how the width of Study 2\'s confidence interval will compare with that of Study 1, and is reminded that the precision of an estimated mean depends on the standard deviation divided by the square root of the sample size, so that a sixteenfold increase in sample size halves the standard error twice over.',
 labs:[['Study 1 sample size','50'],['Study 2 sample size','800'],['Ratio of sample sizes','16'],['Study 1 mean reduction','1.0 percentage point'],['Study 1 95% CI','0.4 to 1.6'],['Study 2 mean reduction','0.9 percentage points'],['Standard deviation of change (both)','About 2.1'],['Confidence level (both)','95%'],['Missing outcome data','None'],['Early stopping','None']],
 ask:'How would Study 2\'s 95% confidence interval most likely compare with Study 1\'s?',
 c:[
  ['It would be the same width, because the SD is similar', 'Width also depends on sample size.'],
  ['It would be wider, because more patients add variability', 'More patients increase precision.'],
  ['It would be 16 times narrower', 'Width falls with the square root of sample size.'],
  ['It would be about half as wide', 'This would require a 4-fold increase in sample size.'],
  ['It would be about one-quarter as wide, because a larger sample gives a smaller standard error', 'Correct. CI width ≈ 2 × 1.96 × SD/√n. Increasing n 16-fold (50 to 800) cuts the standard error by √16 = 4, so the interval is about one-quarter as wide (roughly 0.75% to 1.05%). Narrower intervals mean more precise estimates. Higher confidence levels (99% vs 95%) and greater variability widen intervals.'],
  ['It would include 0 because the mean is smaller', 'With n = 800, the CI would be narrow and well above 0.']
 ], a:4,
 k:'CI width ∝ SD/√n; larger n → narrower CI (16× n → ¼ width); higher confidence level or more variability → wider CI.'
},
{
 id:'bs71', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A research team is designing a two-arm, parallel-group, randomized, double-blind, placebo-controlled trial of a new drug intended to prevent new-onset atrial fibrillation in the first 7 days after coronary artery bypass grafting. The statistician tabulates every quantity that must be fixed before the required number of participants can be computed: the expected proportion developing atrial fibrillation in the control arm, taken from the center\'s registry as 30%; the proportion expected in the treatment arm, which determines the absolute difference the trial is designed to detect; the two-sided type I error rate, set at 0.05; the statistical power, set at 90%; the allocation ratio, set at 1 to 1; and an allowance for loss to follow-up, set at 5%. The outcome is binary and will be ascertained by continuous telemetry in all patients, so measurement variability is minimal and no repeated measures or clustering are involved. The team is under financial and recruitment pressure and wants the trial to be as small as it can be while still being able to answer the question reliably, and the statistician is asked to explain which single change to the assumptions above would increase, and which would decrease, the number of patients required, holding everything else constant. Four candidate modifications to the design assumptions are put forward for consideration at the protocol meeting.',
 ex:[{t:'table',title:'Planning assumptions',head:['Factor','Value'],rows:[['Expected AF rate with placebo','30%'],['Expected AF rate with drug','20%'],['Significance level (α)','0.05, two-sided'],['Desired power','80%']]}],
 labs:[['Design','Two-arm parallel randomized'],['Control arm event rate','30%'],['Two-sided alpha','0.05'],['Power','90%'],['Allocation ratio','1:1'],['Loss to follow-up allowance','5%'],['Outcome type','Binary'],['Ascertainment','Continuous telemetry'],['Clustering','None'],['Repeated measures','None']],
 ask:'Which change would require more patients in the trial?',
 c:[
  ['Choosing an outcome that is more common', 'More common outcomes need fewer patients.'],
  ['Using a one-sided test instead of two-sided', 'A one-sided test needs fewer patients.'],
  ['Lowering the desired power from 80% to 70%', 'Lower power needs fewer patients.'],
  ['Raising α from 0.05 to 0.10', 'A larger α needs fewer patients.'],
  ['Expecting a smaller difference between groups, such as 30% vs 25%', 'Correct. Required sample size increases when the expected effect size is smaller, when power is set higher (e.g., 90%), when α is set lower (e.g., 0.01), and when the outcome is more variable or rarer. Larger expected differences need fewer patients.'],
  ['Expecting a larger difference between groups, such as 30% vs 10%', 'A larger effect needs fewer patients.']
 ], a:4,
 k:'Sample size ↑ with smaller effect size, higher power, lower α, more variability, rarer outcomes.'
},
{
 id:'bs72', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A journal club compares two published randomized trials. The first enrolled 40,000 adults with hypertension and compared a new antihypertensive with an established thiazide over 2 years, with the primary outcome being the change in office systolic blood pressure. The new drug lowered systolic pressure by 1.5 mm Hg more than the comparator, with a 95% confidence interval of 1.0 to 2.0 mm Hg and a p value below 0.001; the trial was not powered for and did not report any difference in stroke, myocardial infarction or death. The new drug costs 10 times as much per month, requires monthly laboratory monitoring, and caused discontinuation for adverse effects in 14% of patients compared with 4% on the comparator. The second trial enrolled 120 adults with chronic musculoskeletal pain and compared a non-opioid analgesic with placebo over 8 weeks, with the primary outcome being the change in a validated 0 to 10 numeric pain rating scale whose published minimal clinically important difference is 2 points. The analgesic reduced pain scores by 3.0 points more than placebo, with a 95% confidence interval from −0.5 to 6.5 and a p value of 0.09; the drug is inexpensive, generic and well tolerated, and the trial reported that its sample size was based on feasibility rather than a formal power calculation. Both trials were well conducted with complete follow-up and prespecified analyses.',
 labs:[['Trial 1 sample size','40,000'],['Trial 1 effect','−1.5 mm Hg (1.0 to 2.0)'],['Trial 1 p value','<0.001'],['Trial 1 relative cost','10× comparator'],['Trial 1 discontinuation for adverse effects','14% vs 4%'],['Trial 2 sample size','120'],['Trial 2 effect','−3.0 points (−0.5 to 6.5)'],['Trial 2 p value','0.09'],['Minimal important difference, pain scale','2 points'],['Trial 2 sample size basis','Feasibility']],
 ask:'Which statement best interprets these results?',
 c:[
  ['The first drug should replace the standard because p < 0.001', 'A 1.5 mm Hg difference has little clinical value given cost and side effects.'],
  ['A smaller p-value means a larger effect', 'p-values don\'t measure effect size.'],
  ['The first result is statistically significant but probably not clinically important; the second may be clinically important but is imprecise and not statistically significant', 'Correct. Statistical significance shows that a result is unlikely due to chance; clinical significance depends on whether the effect size matters to patients. Very large studies can detect tiny, unimportant differences. Small studies may miss real, important effects (low power); a wide CI that includes both no effect and a large effect calls for a larger study.'],
  ['Both results are clinically and statistically significant', 'The second is not statistically significant.'],
  ['The first trial is biased because it is too large', 'Large size increases precision, not bias.'],
  ['The second drug has been proven ineffective', 'Failure to reject the null does not prove no effect.']
 ], a:2,
 k:'Statistical significance ≠ clinical significance; huge samples detect trivial effects; small samples can miss important effects (wide CI).'
},
{
 id:'cv108', s:'Cardiovascular', d:'Immunology',
 q:'A 58-year-old man started on a new antibiotic for osteomyelitis 3 weeks ago now has fever, an itchy rash, chest discomfort and shortness of breath. ECG shows sinus tachycardia with nonspecific ST-T changes. Echocardiography shows a mildly reduced ejection fraction. Endomyocardial biopsy is done.',
 ex:[{t:'table',title:'Endomyocardial biopsy',head:['Feature','Finding'],rows:[['Infiltrate','Interstitial lymphocytes, macrophages and many eosinophils'],['Myocytes','Focal damage'],['Granulomas','Absent'],['Giant cells','Absent']]}],
 labs:[['Troponin I','2.4 ng/mL (high)'],['Eosinophils','1,900/mm³'],['CRP','88 mg/L'],['Viral PCR panel','Negative']],
 ask:'Which is the most appropriate first step in management?',
 c:[
  ['Start broad-spectrum antibiotics for bacterial myocarditis', 'The picture is a drug reaction, not infection.'],
  ['Stop the suspected drug and give corticosteroids', 'Correct. Hypersensitivity (eosinophilic) myocarditis is a drug-induced, T cell-mediated reaction (sulfonamides, β-lactams, minocycline, clozapine, anticonvulsants). It causes fever, rash, peripheral eosinophilia and myocardial injury, with eosinophils in the myocardium. Treatment: stop the offending drug and give corticosteroids. Other eosinophilic causes include eosinophilic granulomatosis with polyangiitis, hypereosinophilic syndrome and parasites.'],
  ['Arrange heart transplant evaluation', 'This is premature for a reversible drug reaction.'],
  ['Give IV immunoglobulin for viral myocarditis', 'Viral PCR is negative and biopsy shows eosinophils.'],
  ['Start an antiparasitic drug for Chagas disease', 'There is no exposure history.'],
  ['Begin anticoagulation for myocardial infarction', 'There is no coronary occlusion pattern.']
 ], a:1,
 k:'Hypersensitivity myocarditis: drug-induced (sulfonamides, β-lactams, clozapine, minocycline), fever, rash, eosinophilia, eosinophils on biopsy; stop drug, corticosteroids.'
},
{
 id:'cv109', s:'Cardiovascular', d:'Physiology',
 q:'A 66-year-old man comes to the cardiology clinic for evaluation of exertional dyspnea 8 months after an anterior ST-elevation myocardial infarction that was treated with primary percutaneous coronary intervention of the left anterior descending artery. He can walk two blocks on flat ground before stopping for breath but has no chest pain, orthopnea, paroxysmal nocturnal dyspnea or syncope. He takes aspirin, ticagrelor, atorvastatin, metoprolol succinate, lisinopril and empagliflozin, and he has stopped smoking. He has gained no weight and reports no ankle swelling. Temperature is 36.8 C, pulse is 70/min and regular, respirations are 16/min, and blood pressure is 112/70 mm Hg. The apical impulse is displaced laterally to the anterior axillary line and is sustained. There is a soft S3, no murmur and no pericardial rub; the lungs are clear and jugular venous pressure is 7 cm of water with no peripheral edema. ECG shows sinus rhythm at 70/min with Q waves in leads V1 through V4 and no acute ST changes. Cardiac magnetic resonance imaging is performed for precise quantification of chamber volumes and scar burden. The study shows akinesis of the anteroseptal and apical segments with transmural late gadolinium enhancement in that territory, no left ventricular thrombus, normal right ventricular size and function, and no significant valvular regurgitation. The reported end-diastolic volume is 200 mL and the end-systolic volume is 140 mL, and these values along with his measured heart rate are used to derive his stroke volume, ejection fraction and cardiac output for the clinic note.',
 ex:[{t:'table',title:'Cardiac MRI',head:['Measure','Value'],rows:[['LV end-diastolic volume','200 mL'],['LV end-systolic volume','140 mL'],['Heart rate','70/min']]}],
 labs:[['Left ventricular end-diastolic volume','200 mL'],['Left ventricular end-systolic volume','140 mL'],['Heart rate','70/min'],['Late gadolinium enhancement','Transmural, anteroseptal and apical'],['Right ventricular ejection fraction','54% (>=50)'],['B-type natriuretic peptide','410 pg/mL (<100)'],['Creatinine','1.1 mg/dL (0.6-1.2)'],['Hemoglobin','13.6 g/dL (13.5-17.5)'],['Potassium','4.4 mEq/L (3.5-5.0)'],['Mitral regurgitation','Mild']],
 ask:'What are his stroke volume, ejection fraction and cardiac output?',
 c:[
  ['80 mL, 40% and 5.6 L/min', 'Stroke volume is 200 − 140 = 60 mL.'],
  ['60 mL, 30% and 8.4 L/min', 'Cardiac output is SV × HR = 4.2 L/min.'],
  ['60 mL, 43% and 4.2 L/min', 'This divides SV by ESV instead of EDV.'],
  ['60 mL, 30% and 4.2 L/min', 'Correct. Stroke volume = EDV − ESV = 200 − 140 = 60 mL. Ejection fraction = SV/EDV = 60/200 = 30% (normal ≥55%). Cardiac output = SV × HR = 60 × 70 = 4,200 mL/min = 4.2 L/min. A reduced EF indicates systolic dysfunction (HFrEF), common after a large infarct.'],
  ['200 mL, 100% and 14 L/min', 'This uses EDV as stroke volume.'],
  ['140 mL, 70% and 9.8 L/min', 'This uses ESV as stroke volume.']
 ], a:3,
 k:'SV = EDV − ESV; EF = SV/EDV (normal ≥55%); CO = SV × HR.'
},
{
 id:'cv110', s:'Cardiovascular', d:'Pathology',
 q:'A 61-year-old man had mediastinal radiation for Hodgkin lymphoma 20 years ago. Over 8 months he has developed fatigue, an enlarged abdomen with fluid, leg swelling and exertional shortness of breath. Exam shows elevated jugular venous pressure that rises further with inspiration, a sharp early diastolic sound after S2, and hepatomegaly with ascites. Lung fields are clear. CT shows a thickened, calcified pericardium. Cardiac catheterization shows a rapid early diastolic dip followed by a plateau in ventricular pressure.',
 ask:'Which mechanism best explains his findings?',
 c:[
  ['A stiff pericardium limits ventricular filling in mid-to-late diastole, equalizing diastolic pressures', 'Correct. Constrictive pericarditis results from a thickened, fibrotic and often calcified pericardium (prior radiation, cardiac surgery, TB in endemic areas, viral pericarditis). Early diastolic filling is rapid and then abruptly halted (pericardial knock, "dip and plateau" or square root sign). JVP rises with inspiration (Kussmaul sign) because the rigid shell blocks the increased venous return. Right-sided congestion dominates. Treatment is pericardiectomy.'],
  ['Severe tricuspid regurgitation', 'This causes a holosystolic murmur and pulsatile liver.'],
  ['Pulmonary hypertension from lung fibrosis', 'This would not cause pericardial calcification.'],
  ['Amyloid infiltration stiffens the myocardium', 'Restrictive cardiomyopathy has a thick myocardium, not pericardium.'],
  ['Left ventricular systolic failure', 'His lungs are clear and the problem is filling.'],
  ['Fluid in the pericardial sac compresses the heart throughout diastole', 'This is tamponade, with pulsus paradoxus and no knock.']
 ], a:0,
 k:'Constrictive pericarditis: rigid pericardium (radiation, surgery, TB, viral); pericardial knock, Kussmaul sign, dip-and-plateau, right-sided congestion; pericardiectomy.'
},
{
 id:'cv111', s:'Cardiovascular', d:'Genetics',
 q:'A 6-year-old boy is referred to the pediatric clinic for short stature and a heart murmur. He was born at term weighing 3.2 kg after a pregnancy complicated by polyhydramnios and increased nuchal translucency on first-trimester ultrasound; amniocentesis was declined. He fed poorly as an infant and had recurrent vomiting requiring thickened feeds. He has easy bruising and had prolonged bleeding after a tongue laceration at age 3. His development is normal apart from mild articulation difficulty, and he attends a mainstream classroom with support for mathematics. His mother, who is 149 cm tall, has a similar facial appearance and a history of pulmonary valve stenosis repaired in childhood, and she had two miscarriages. Temperature is 36.8 C, pulse is 92/min, respirations are 20/min, and blood pressure is 102/64 mm Hg in both arms with no radiofemoral delay. His height is below the third percentile and his weight is at the tenth. He has a webbed neck with a low posterior hairline, hypertelorism with downslanting palpebral fissures and bilateral ptosis, low-set posteriorly rotated ears with thickened helices, a high-arched palate, a broad chest with widely spaced nipples and pectus excavatum inferiorly with carinatum superiorly, and cubitus valgus. Both testes are impalpable in the scrotum and are located in the inguinal canals. There is a grade 3/6 harsh crescendo-decrescendo systolic ejection murmur at the left second intercostal space with an early systolic ejection click that softens with inspiration, and the pulmonic component of the second sound is delayed and soft. Echocardiography shows a thickened, doming, dysplastic pulmonic valve with a peak gradient of 44 mm Hg, mild right ventricular hypertrophy, and asymmetric septal hypertrophy. Karyotype is 46,XY with normal microarray.',
 labs:[['Peak pulmonic valve gradient','44 mm Hg (<10)'],['Pulmonic valve morphology','Thickened, dysplastic, doming'],['Karyotype','46,XY'],['Chromosomal microarray','Normal'],['Height percentile','<3rd'],['Platelet count','182,000/mm3 (150,000-450,000)'],['Partial thromboplastin time','41 s (25-35)'],['Factor XI activity','48% (65-150)'],['Growth hormone stimulation test','Normal peak'],['IGF-1','Low-normal for age']],
 ask:'Which genetic mechanism most likely underlies his condition?',
 c:[
  ['Loss of an X chromosome (45,X)', 'This is Turner syndrome; his karyotype is 46,XY.'],
  ['Microdeletion of 22q11', 'DiGeorge causes conotruncal defects, hypocalcemia and thymic aplasia.'],
  ['Microdeletion of 7q11.23 including elastin', 'Williams syndrome causes supravalvular aortic stenosis.'],
  ['Fibrillin-1 mutation', 'Marfan syndrome causes tall stature and aortic root dilation.'],
  ['Trisomy 21', 'Down syndrome causes endocardial cushion defects.'],
  ['Gain-of-function mutation in a RAS-MAPK pathway gene such as PTPN11', 'Correct. Noonan syndrome (autosomal dominant, often PTPN11, also SOS1, RAF1, KRAS) is a RASopathy. Features resemble Turner syndrome (webbed neck, short stature, wide-spaced eyes) but affect both sexes with a normal karyotype. Pulmonic stenosis with a dysplastic valve and hypertrophic cardiomyopathy are typical. Other features: cryptorchidism, bleeding problems, mild learning issues.']
 ], a:5,
 k:'Noonan syndrome: AD RAS-MAPK (PTPN11); Turner-like features with normal karyotype in both sexes; pulmonic stenosis, HCM, cryptorchidism, bleeding.'
},
{
 id:'cv112', s:'Cardiovascular', d:'Physiology',
 q:'A 67-year-old man is admitted 6 hours after the start of crushing chest pain. ECG shows ST elevation in V1–V5. He is confused, his skin is cool and mottled, and urine output is low. Blood pressure is 80/50 mm Hg and heart rate 118/min. Crackles are heard throughout both lungs. A pulmonary artery catheter is placed.',
 ex:[{t:'table',title:'Hemodynamics',head:['Measure','Value','Normal'],rows:[['Cardiac index','1.6 L/min/m²','2.5–4.0'],['PCWP','28 mm Hg','6–12'],['Systemic vascular resistance','1,900 dyn·s/cm⁵','800–1,200'],['Mixed venous O2 saturation','48%','65–75%']]}],
 ask:'Which type of shock best fits this pattern?',
 c:[
  ['Septic shock', 'SVR would be low and cardiac output often high.'],
  ['Cardiogenic shock from pump failure', 'Correct. Cardiogenic shock (e.g., large anterior MI) shows low cardiac output, high PCWP (backed-up left-sided pressure causing pulmonary edema), high SVR (compensatory vasoconstriction) and low mixed venous O2 from increased tissue extraction. Hypovolemic shock has low PCWP. Distributive (septic) shock has low SVR and often high cardiac output. Obstructive shock (tamponade, massive PE) has low output with high right-sided pressures.'],
  ['Obstructive shock from massive pulmonary embolism', 'PCWP is usually normal or low, with high right-sided pressures.'],
  ['Hypovolemic shock', 'PCWP would be low.'],
  ['Anaphylactic shock', 'SVR would be low with flushing and wheeze.'],
  ['Neurogenic shock', 'SVR would be low with bradycardia.']
 ], a:1,
 k:'Cardiogenic shock: ↓CO, ↑PCWP (pulmonary edema), ↑SVR, ↓SvO2. Hypovolemic: ↓PCWP. Distributive: ↓SVR.'
},
{
 id:'cv113', s:'Cardiovascular', d:'Pathology',
 q:'A 26-year-old man has had sharp chest pain for 2 days that worsens when he lies flat or takes a deep breath and improves when he sits up and leans forward. He had a cold 10 days ago. Exam shows a scratchy, three-part sound heard best at the left sternal border with the patient leaning forward. His blood pressure is normal without pulsus paradoxus.',
 ex:[{t:'ecg',rhythm:'sinus',rate:96}],
 labs:[['Troponin I','Normal'],['CRP','42 mg/L'],['ECG','Diffuse concave ST elevation in most leads with PR depression; PR elevation in aVR']],
 ask:'Which is the most appropriate treatment?',
 c:[
  ['Antibiotics for bacterial pericarditis', 'This is a viral picture.'],
  ['Emergent cardiac catheterization', 'Diffuse ST elevation with PR depression and normal troponin suggests pericarditis, not STEMI.'],
  ['Thrombolytic therapy', 'This is dangerous in pericarditis (risk of hemopericardium).'],
  ['An NSAID plus colchicine', 'Correct. Acute pericarditis is usually viral (coxsackievirus B) or idiopathic. It causes pleuritic, positional chest pain relieved by leaning forward, a friction rub and diffuse ST elevation with PR depression (unlike regional ST elevation in MI). Treat with NSAIDs (or aspirin) plus colchicine, which lowers recurrence. Other causes include uremia, autoimmune disease, post-MI (Dressler), radiation and cancer.'],
  ['Pericardiocentesis', 'There is no tamponade.'],
  ['High-dose glucocorticoids as first line', 'Steroids are second line and raise recurrence risk.']
 ], a:3,
 k:'Acute pericarditis: viral (coxsackie B), positional pleuritic pain, friction rub, diffuse ST elevation + PR depression; NSAIDs + colchicine.'
},
{
 id:'cv114', s:'Cardiovascular', d:'Biochemistry',
 q:'A 72-year-old woman comes to the clinic because of easy bruising and bleeding from her gums when she brushes her teeth. She has taken warfarin for 6 years for nonvalvular atrial fibrillation, and her INR has been stable between 2.2 and 2.8 at monthly checks for the past year on a dose of 4 mg daily. Three weeks ago she was treated for pyelonephritis with a 10-day course of trimethoprim-sulfamethoxazole. During the illness she had little appetite and ate almost nothing for a week, in particular avoiding the spinach and broccoli that are usually part of her diet, and she also took acetaminophen several times daily for fever. She has had no melena, hematemesis, hematuria, falls or head trauma, and she has not changed her warfarin dose. Temperature is 36.8 C, pulse is 78/min and irregularly irregular, respirations are 16/min, and blood pressure is 128/74 mm Hg. There are scattered ecchymoses 2 to 6 cm in diameter over both forearms and the right flank, and petechiae are absent. The gingivae ooze blood when gently probed. There is no hepatosplenomegaly, no joint swelling and no neurologic deficit. Laboratory studies show a markedly prolonged prothrombin time and INR with a mildly prolonged activated partial thromboplastin time, a normal platelet count, a normal fibrinogen and a normal thrombin time. Mixing her plasma with normal plasma corrects the prothrombin time. A functional assay shows factor VII activity disproportionately reduced relative to factor II, and plasma concentrations of des-gamma-carboxy prothrombin are elevated.',
 labs:[['INR','8.4 (2.0-3.0 on warfarin)'],['Prothrombin time','62 s (11-15)'],['Activated partial thromboplastin time','48 s (25-35)'],['Platelet count','226,000/mm3 (150,000-450,000)'],['Fibrinogen','318 mg/dL (200-400)'],['Thrombin time','15 s (14-19)'],['Factor VII activity','6% (50-150)'],['Factor II activity','22% (50-150)'],['Hemoglobin','11.4 g/dL (12-16)'],['Mixing study','Corrects']],
 ask:'Which step does warfarin block?',
 c:[
  ['Reduction of vitamin K epoxide back to active vitamin K, which is needed for γ-carboxylation of factors II, VII, IX and X', 'Correct. Warfarin inhibits vitamin K epoxide reductase (VKORC1). Active vitamin K is needed for γ-carboxylation of glutamate residues on factors II, VII, IX, X and proteins C and S, which lets them bind calcium and phospholipids. Factor VII has the shortest half-life, so PT/INR rises first. Antibiotics (killing gut bacteria that make vitamin K), poor diet and CYP2C9 inhibitors raise INR. Reverse with vitamin K and prothrombin complex concentrate if bleeding is serious.'],
  ['Direct inhibition of factor Xa', 'This describes apixaban and rivaroxaban.'],
  ['Direct inhibition of thrombin', 'This describes dabigatran.'],
  ['Inhibition of plasminogen activation', 'This describes tranexamic acid.'],
  ['Activation of antithrombin', 'This describes heparin.'],
  ['Blocking of the platelet P2Y12 receptor', 'This describes clopidogrel.']
 ], a:0,
 k:'Warfarin: inhibits VKORC1 → no γ-carboxylation of II, VII, IX, X, C, S; PT/INR (VII shortest half-life); antibiotics/diet/CYP2C9 inhibitors ↑ INR; reverse with vitamin K + PCC.'
},
{
 id:'cv115', s:'Cardiovascular', d:'Anatomy',
 q:'A 38-year-old woman is brought to the emergency department because of sudden right arm weakness and difficulty speaking that began 50 minutes ago while she was straining to lift a heavy box onto a high shelf. She returned 3 days ago from an 11-hour flight during which she did not leave her seat, and since then her left calf has been swollen, tight and tender. She takes a combined oral contraceptive and does not smoke. She has no history of atrial fibrillation, hypertension, diabetes, hyperlipidemia, migraine with aura or prior stroke, and no family history of thrombophilia or early stroke. Temperature is 36.9 C, pulse is 78/min and regular, respirations are 16/min, and blood pressure is 124/78 mm Hg. She is alert with expressive aphasia, right facial droop sparing the forehead, right arm weakness graded 2/5 proximally and 1/5 distally, and mild right leg weakness. Cardiac examination shows a regular rhythm with no murmur. The left calf is 3.5 cm larger in circumference than the right with pitting edema and tenderness over the popliteal fossa. Noncontrast head CT shows no hemorrhage and CT angiography shows an occlusion of the left middle cerebral artery M2 branch. Compression ultrasonography confirms a noncompressible left popliteal vein. Telemetry over 72 hours and a 30-day ambulatory monitor show no atrial fibrillation. Carotid and vertebral imaging shows no stenosis or dissection, and a hypercoagulable panel is unremarkable. Transthoracic echocardiography with agitated saline contrast shows no left-sided source of thrombus but, during the release phase of a Valsalva maneuver, opacification of the right atrium followed within three cardiac cycles by the appearance of more than 20 microbubbles in the left atrium; transesophageal imaging with color Doppler confirms a 4-mm channel with left-to-right flow at rest between overlapping septal structures, with no secundum defect and no atrial septal aneurysm.',
 labs:[['Bubble study','More than 20 bubbles in left atrium within 3 beats'],['Channel size on transesophageal echo','4 mm, tunnel-like'],['Atrial septal aneurysm','Absent'],['30-day ambulatory monitor','No atrial fibrillation'],['Carotid and vertebral imaging','No stenosis or dissection'],['Hypercoagulable panel','Unremarkable'],['D-dimer','3,400 ng/mL (<500)'],['Left leg ultrasound','Noncompressible popliteal vein'],['CT angiography','Left MCA M2 occlusion'],['Hemoglobin','13.0 g/dL (12-16)']],
 ask:'Which developmental failure explains the route of her embolus?',
 c:[
  ['Failure of the membranous ventricular septum to form', 'This causes a VSD.'],
  ['Failure of the endocardial cushions to fuse', 'This causes atrioventricular septal defects.'],
  ['Failure of the aorticopulmonary septum to spiral', 'This causes transposition of the great arteries.'],
  ['Excessive resorption of the septum primum', 'This causes an ostium secundum atrial septal defect.'],
  ['Persistence of the ductus arteriosus', 'A PDA connects the aorta and pulmonary artery.'],
  ['Failure of the septum primum and septum secundum to fuse after birth', 'Correct. A patent foramen ovale results from incomplete fusion of the septum primum and septum secundum. Normally, rising left atrial pressure after birth presses them together. Maneuvers that raise right atrial pressure (Valsalva, coughing, straining) can open a PFO, allowing a venous clot (e.g., DVT) to cross into systemic circulation: paradoxical embolism, causing stroke. PFO is present in about 25% of adults.']
 ], a:5,
 k:'PFO: failed fusion of septum primum and secundum; ↑RA pressure (Valsalva) → right-to-left paradoxical embolism (DVT → stroke); ~25% of adults.'
},
{
 id:'cv116', s:'Cardiovascular', d:'Physiology',
 q:'A 22-year-old man is brought to the trauma bay 40 minutes after diving headfirst into shallow water at a lake and striking the bottom with the crown of his head. Bystanders pulled him from the water floating face down and he was immediately unable to move. He was placed in a cervical collar and transported on a backboard. He is awake, fully oriented and complaining only of neck pain and an inability to feel or move his limbs; he denies abdominal or chest pain and has not vomited. He drank two beers earlier in the day. Temperature is 36.1 C, pulse is 48/min and regular, respirations are 24/min and shallow with paradoxical abdominal breathing, and blood pressure is 76/40 mm Hg. Strikingly, his skin below the clavicles is warm, dry and pink with good capillary refill and visible superficial veins rather than cool and clammy, and his jugular veins are flat. There is no external hemorrhage, no scalp laceration, no pelvic instability and no long bone deformity. Breath sounds are equal, the chest wall is stable, the abdomen is soft and non-distended, and focused assessment with sonography for trauma shows no free fluid in the peritoneum, pelvis or pericardium. Chest and pelvic radiographs are normal. Neurologic examination shows flaccid quadriparesis with no voluntary movement below the elbows, absent sensation below a sensory level at the clavicles, absent deep tendon reflexes in all four limbs, absent bulbocavernosus reflex and priapism. He receives 2 L of crystalloid with only a transient rise in blood pressure to 84/48 mm Hg and no change in heart rate. Magnetic resonance imaging shows cord contusion and edema at the C5 level with a burst fracture of the C5 vertebral body.',
 labs:[['Pulse','48/min'],['Blood pressure','76/40 mm Hg'],['Skin below injury','Warm, dry, pink'],['Jugular venous pressure','Flat'],['FAST examination','Negative'],['Hemoglobin','14.4 g/dL (13.5-17.5)'],['Lactate','1.8 mmol/L (0.5-2.2)'],['Base deficit','-1 mEq/L (-2 to +2)'],['Response to 2 L crystalloid','Transient, heart rate unchanged'],['MRI','C5 cord contusion, burst fracture']],
 ask:'Which mechanism best explains his hypotension and bradycardia?',
 c:[
  ['Pump failure from a myocardial contusion', 'Cardiogenic shock causes cool skin and high filling pressures.'],
  ['Tension pneumothorax compressing the heart', 'This causes tachycardia and distended neck veins.'],
  ['Histamine release causing anaphylaxis', 'There is no allergen, rash or wheeze.'],
  ['Hidden blood loss causing hypovolemic shock', 'Hypovolemia causes tachycardia and cool, clammy skin.'],
  ['Loss of sympathetic outflow below the injury with unopposed vagal tone to the heart', 'Correct. Neurogenic shock follows spinal cord injury above T6. Sympathetic fibers leave the cord from T1–L2, so a high cervical injury cuts off sympathetic tone: arterioles and veins dilate (low SVR, warm, dry skin, venous pooling) and cardiac accelerator fibers (T1–T4) are lost, leaving vagal input unopposed (bradycardia). Treatment: fluids, vasopressors with α and β activity (e.g., norepinephrine), and atropine for symptomatic bradycardia.'],
  ['Release of cytokines causing septic shock', 'There is no infection, and septic shock causes tachycardia.']
 ], a:4,
 k:'Neurogenic shock: cord injury above T6 → loss of sympathetic tone → ↓SVR, warm dry skin, bradycardia (unopposed vagus); fluids, norepinephrine, atropine.'
},
{
 id:'cv117', s:'Cardiovascular', d:'Pathology',
 q:'A 28-year-old woman comes to the clinic because of occasional palpitations and atypical chest discomfort. The palpitations are brief skipped-beat sensations occurring a few times a week, often at rest, and the chest discomfort is a sharp left-sided pain lasting seconds, unrelated to exertion and not relieved or worsened by position. She has no dyspnea, syncope or exertional limitation, and she exercises regularly without symptoms. She takes no medications and drinks no caffeine. She is thin with a body mass index of 18 kg/m2, has mild pectus excavatum and straightening of the thoracic spine, and has hypermobile finger joints without lens dislocation, arachnodactyly or aortic root dilation. Her mother has a similar murmur. Temperature is 36.8 C, pulse is 70/min and regular, respirations are 14/min, and blood pressure is 106/64 mm Hg. Cardiac auscultation at the apex in the left lateral decubitus position shows a normal first heart sound followed by a high-pitched non-ejection click in mid systole, after which a medium-pitched crescendo murmur extends to the second heart sound. When she stands from a squatting position the click moves earlier, closer to the first heart sound, and the murmur becomes longer and somewhat louder; during sustained Valsalva strain the same changes occur; and when she squats or when her legs are passively raised the click moves later in systole and the murmur shortens. Handgrip makes the murmur louder without moving the click earlier. Echocardiography shows billowing of both mitral leaflets more than 2 mm above the annular plane into the left atrium during systole with thickened, redundant leaflets measuring 6 mm, mild posteriorly directed mitral regurgitation, a normal left ventricular size and function, and a normal aortic root.',
 labs:[['Leaflet displacement above annulus','4 mm (<2)'],['Leaflet thickness','6 mm (<5)'],['Mitral regurgitation','Mild'],['Left ventricular ejection fraction','64% (>=55)'],['Aortic root diameter','28 mm (<40)'],['Click timing on standing','Moves earlier'],['Click timing on squatting','Moves later'],['Holter monitor','Rare premature atrial and ventricular beats'],['TSH','1.7 microU/mL (0.4-4.0)'],['Hemoglobin','12.6 g/dL (12-16)']],
 ask:'Which histologic change in the valve is most characteristic of this condition?',
 c:[
  ['Dystrophic calcification of the valve', 'This is calcific aortic stenosis.'],
  ['Infiltration by amyloid', 'Amyloid causes restrictive cardiomyopathy.'],
  ['Myxomatous degeneration with accumulation of proteoglycans and weakening of collagen', 'Correct. Mitral valve prolapse results from myxomatous degeneration: excess proteoglycans (mucopolysaccharides) and disrupted collagen and elastic fibers make the leaflets thick, floppy and redundant. It causes a midsystolic click and late systolic murmur. Maneuvers that reduce LV volume (standing, Valsalva) make the click earlier; increasing volume (squatting) delays it. It is linked to Marfan syndrome, Ehlers-Danlos and polycystic kidney disease. Complications include severe MR, endocarditis and arrhythmias.'],
  ['Fibrous thickening and fusion of the commissures', 'This is rheumatic mitral stenosis.'],
  ['Aschoff bodies with Anitschkow cells', 'These are in rheumatic carditis.'],
  ['Sterile vegetations of fibrin and platelets', 'This is nonbacterial thrombotic endocarditis.']
 ], a:2,
 k:'MVP: myxomatous degeneration (proteoglycans, weak collagen); midsystolic click + late systolic murmur; standing/Valsalva → earlier click; Marfan, EDS, ADPKD.'
},
{
 id:'cv118', s:'Cardiovascular', d:'Histology',
 q:'In a histology laboratory session, second-year students are given two hematoxylin and eosin sections of arteries taken at autopsy from a 54-year-old man, along with parallel sections stained with Verhoeff-Van Gieson elastic stain, and are asked to identify each vessel class and relate its structure to its hemodynamic role. Specimen 1 has a lumen 22 mm in diameter and a tunica media 2 mm thick composed of 45 concentric fenestrated sheets of densely staining elastic material alternating with layers of smooth muscle cells and extracellular matrix; the internal and external elastic laminae cannot be distinguished from the other lamellae, and the adventitia contains numerous small vessels that penetrate the outer third of the media. Specimen 2 has a lumen 4 mm in diameter and a tunica media composed of 25 tightly packed circumferential layers of smooth muscle with sparse intervening elastic fibers, bounded on its luminal side by a single prominent wavy internal elastic lamina that appears as a bright undulating band and on its outer side by a thinner, less continuous external elastic lamina; adventitial vasa vasorum are few. A third unlabeled section shown for comparison has a media of only two smooth muscle layers and a lumen of 40 micrometers. The instructor asks the students which specimen expands during systole and recoils during diastole to sustain forward flow and arterial pressure between beats, and which chiefly distributes blood to organs.',
 labs:[['Specimen 1 lumen diameter','22 mm'],['Specimen 1 elastic lamellae','45 concentric sheets'],['Specimen 1 vasa vasorum','Numerous, outer third of media'],['Specimen 2 lumen diameter','4 mm'],['Specimen 2 media','25 smooth muscle layers'],['Specimen 2 internal elastic lamina','Single prominent wavy band'],['Specimen 2 external elastic lamina','Thin, discontinuous'],['Third specimen lumen','40 micrometers'],['Third specimen media','2 smooth muscle layers'],['Elastic stain','Verhoeff-Van Gieson']],
 ask:'Which statement best describes Specimen 1?',
 c:[
  ['It is an elastic artery, like the aorta, whose recoil maintains pressure and flow during diastole', 'Correct. Elastic (conducting) arteries such as the aorta, pulmonary trunk and common carotid have many elastic lamellae in the media. They stretch during systole and recoil in diastole (Windkessel effect), smoothing flow. Muscular (distributing) arteries such as the femoral and coronary arteries have mostly smooth muscle and distinct internal and external elastic laminae; they control distribution of blood. Arterioles are the main resistance vessels.'],
  ['It is an arteriole that controls resistance', 'Arterioles have only 1–2 smooth muscle layers.'],
  ['It is a muscular artery that controls blood distribution', 'This describes Specimen 2.'],
  ['It is a lymphatic vessel', 'Lymphatics have thin walls and valves.'],
  ['It is a large vein with a thick adventitia', 'Veins have a thin media and thick adventitia.'],
  ['It is a capillary with a single endothelial layer', 'Capillaries lack a media.']
 ], a:0,
 k:'Elastic arteries (aorta, pulmonary trunk): many elastic lamellae, recoil in diastole (Windkessel). Muscular arteries: smooth muscle media, distinct IEL/EEL, distribution. Arterioles: resistance.'
},
{
 id:'cv119', s:'Cardiovascular', d:'Pathology',
 q:'A 34-year-old man comes to the clinic because of 8 months of progressive shortness of breath on exertion, which now limits him to one flight of stairs, together with an uncomfortable awareness of his own heartbeat when lying on his left side. He has had no chest pain, syncope or orthopnea. He is 198 cm tall with an arm span greater than his height, long thin fingers with positive thumb and wrist signs, a high-arched narrow palate with crowded teeth, pectus carinatum and scoliosis, and he had surgical repair of a dislocated lens at age 16. His mother is tall and had aortic surgery at 40. Temperature is 36.8 C, pulse is 76/min and regular, respirations are 18/min, and blood pressure is 150/50 mm Hg in both arms. The carotid pulses are bounding with a rapid upstroke and quick collapse, his head nods subtly with each beat, and capillary pulsations are visible in the nail beds; a to-and-fro murmur is audible over the femoral artery with light compression. The apical impulse is hyperdynamic and displaced to the anterior axillary line in the sixth intercostal space. There is a high-pitched blowing decrescendo diastolic murmur immediately after the second heart sound, heard best at the left sternal border with the patient sitting forward in full expiration, along with a mid-systolic flow murmur at the base and a low-pitched diastolic rumble at the apex. Echocardiography shows an aortic root dilated to 5.2 cm at the sinuses of Valsalva with effacement of the sinotubular junction, severe central aortic regurgitation with a pressure half-time of 180 ms and holodiastolic flow reversal in the descending aorta, a dilated left ventricle with an end-diastolic diameter of 68 mm, and an ejection fraction of 52%.',
 labs:[['Blood pressure','150/50 mm Hg (pulse pressure 100)'],['Aortic root diameter','5.2 cm (<4.0)'],['Aortic regurgitation pressure half-time','180 ms (<200 = severe)'],['Descending aortic flow','Holodiastolic reversal'],['Left ventricular end-diastolic diameter','68 mm (<58)'],['Left ventricular ejection fraction','52% (>=55)'],['B-type natriuretic peptide','240 pg/mL (<100)'],['Homocysteine','9 micromol/L (5-15)'],['Rapid plasma reagin','Negative'],['Genetic testing','FBN1 pathogenic variant']],
 ask:'Which mechanism best explains his wide pulse pressure?',
 c:[
  ['Stiff, calcified aortic valve narrowing the outflow', 'This is aortic stenosis, with a narrow pulse pressure.'],
  ['Pericardial constriction limiting filling', 'This would not widen pulse pressure.'],
  ['Increased stroke volume ejected in systole and backflow into the ventricle in diastole', 'Correct. In chronic aortic regurgitation, blood leaks back into the LV in diastole, lowering diastolic pressure, and the volume-overloaded LV ejects a large stroke volume, raising systolic pressure. This widens pulse pressure, causing bounding pulses, head bobbing (de Musset) and other signs. Aortic root dilation (Marfan syndrome from fibrillin-1 defects with cystic medial degeneration, bicuspid valve, syphilis, aging) separates the leaflets. Eccentric hypertrophy develops.'],
  ['Mitral valve leaflet prolapse', 'This causes a systolic murmur.'],
  ['Increased peripheral resistance raising diastolic pressure', 'Diastolic pressure is low here.'],
  ['Reduced stroke volume from systolic failure', 'Stroke volume is increased in chronic AR.']
 ], a:2,
 k:'Aortic regurgitation: ↑SV + diastolic backflow → wide pulse pressure, bounding pulse, head bobbing; decrescendo diastolic murmur; aortic root dilation (Marfan, cystic medial degeneration).'
},
{
 id:'en83', s:'Endocrine', d:'Pharmacology',
 q:'A 46-year-old woman with Cushing disease is seen in the endocrine clinic while awaiting repeat pituitary surgery. Her first transsphenoidal operation 5 months ago removed a 5-mm corticotroph adenoma but did not achieve remission: her late-night salivary cortisol, 24-hour urinary free cortisol and 1-mg dexamethasone suppression testing all remain clearly abnormal, and she continues to have proximal myopathy, wide violaceous abdominal striae, easy bruising, poorly controlled hypertension, hypokalemia and new-onset diabetes with a hemoglobin A1c of 8.0%. The next operation is scheduled in 10 weeks and her endocrinologist wants to lower circulating cortisol in the interim rather than wait. Because she declines parenteral therapy and has limited access to other agents, she is started on an oral imidazole antifungal agent at a dose well above that used for mycoses, and is counselled about monitoring liver enzymes every 2 weeks because of a risk of idiosyncratic hepatotoxicity, and about its potent inhibition of hepatic CYP3A4, which requires review of all her other medications. During the visit she mentions that her husband was treated with the same drug years ago for chronic mucocutaneous candidiasis at high dose and developed tender bilateral breast enlargement, loss of libido and reduced body hair, all of which resolved when the drug was stopped, and she asks whether the two effects share a mechanism. Over the following 6 weeks her urinary free cortisol falls by 60%, her potassium normalizes and her glycemic control improves, while her serum testosterone and DHEA-sulfate also fall.',
 labs:[['24-hour urinary free cortisol (before)','320 mcg (<50)'],['24-hour urinary free cortisol (after 6 weeks)','128 mcg'],['Late-night salivary cortisol','Elevated'],['1-mg dexamethasone suppression cortisol','14 mcg/dL (<1.8)'],['ACTH','68 pg/mL (10-60)'],['Potassium (before/after)','3.1 / 4.0 mEq/L (3.5-5.0)'],['Hemoglobin A1c','8.0% (<5.7)'],['ALT (monitoring)','52 U/L (10-40)'],['Testosterone (on therapy)','Fallen below baseline'],['DHEA-sulfate (on therapy)','Fallen below baseline']],
 ask:'Which mechanism explains how this drug lowers cortisol and causes the husband\'s side effects?',
 c:[
  ['It inhibits 5α-reductase', 'This describes finasteride.'],
  ['It blocks glucocorticoid receptors', 'This describes mifepristone.'],
  ['It blocks mineralocorticoid receptors', 'This describes spironolactone, which also causes gynecomastia but does not lower cortisol.'],
  ['It inhibits cytochrome P450 enzymes in steroid synthesis, including side-chain cleavage and 17α-hydroxylase/17,20-lyase', 'Correct. Ketoconazole inhibits fungal 14α-demethylase but also human CYP enzymes in steroidogenesis (desmolase/side-chain cleavage, 17α-hydroxylase, 17,20-lyase, 11β-hydroxylase). This lowers cortisol and androgen synthesis, so it is used for hypercortisolism; in men low testosterone causes gynecomastia and low libido. It also strongly inhibits CYP3A4 (drug interactions) and can cause hepatotoxicity. Other steroidogenesis inhibitors: metyrapone (11β-hydroxylase), osilodrostat.'],
  ['It suppresses ACTH release by acting as a somatostatin analog', 'This describes pasireotide.'],
  ['It activates dopamine D2 receptors on corticotrophs', 'Cabergoline has a limited role and does not cause these effects.']
 ], a:3,
 k:'Ketoconazole: inhibits human steroidogenic CYPs (side-chain cleavage, 17α-hydroxylase/17,20-lyase) → ↓cortisol, ↓androgens (gynecomastia); CYP3A4 inhibitor; hepatotoxic.'
},
{
 id:'en84', s:'Endocrine', d:'Pathology',
 q:'A 57-year-old woman comes to the clinic because of 9 months of progressive symptoms. She was found to have new diabetes 7 months ago with a fasting glucose of 188 mg/dL and a hemoglobin A1c of 8.4%, which was unexpected given a body mass index of 23 kg/m2 and no family history. Over the same period she has had bulky, pale, greasy, foul-smelling stools that float and leave an oily film, occurring three to five times daily and worse after fatty meals, with 9 kg of weight loss despite a preserved appetite. Six months ago she underwent laparoscopic cholecystectomy for symptomatic cholelithiasis with multiple small stones found in a poorly contracting gallbladder, and her diarrhea did not improve afterward. She has no flushing, wheezing, peptic ulcer symptoms, heartburn or rash. She takes no pancreatic enzymes, metformin or acid-suppressing medication. Temperature is 36.8 C, pulse is 84/min, respirations are 16/min, and blood pressure is 118/72 mm Hg. She appears thin with temporal wasting; the abdomen is soft with a healed port site and no palpable mass or hepatomegaly. Laboratory studies show hyperglycemia with a low-normal C-peptide, a markedly elevated 72-hour fecal fat, and a low serum carotene and vitamin D consistent with fat malabsorption. Gastric analysis shows a basal acid output near zero with a fasting gastric pH of 6.9 despite no proton pump inhibitor use, and her fasting serum gastrin is low. Contrast-enhanced CT shows a 4-cm hypoenhancing mass in the head of the pancreas with upstream pancreatic ductal dilation and three arterially enhancing hepatic lesions. Endoscopic ultrasound-guided biopsy of the pancreatic mass shows a well-differentiated grade 2 neuroendocrine tumor with a Ki-67 of 8%, positive for chromogranin A and synaptophysin.',
 labs:[['Hemoglobin A1c','8.4% (<5.7)'],['Fasting C-peptide','0.7 ng/mL (0.8-3.1)'],['72-hour fecal fat','32 g/day (<7)'],['Fasting gastric pH','6.9 (1.5-3.5)'],['Basal acid output','Near zero'],['Fasting gastrin','Low'],['25-hydroxyvitamin D','11 ng/mL (30-100)'],['Serum carotene','Low'],['Chromogranin A','Markedly elevated'],['Ki-67 index','8% (grade 2)']],
 ask:'Which hormone is the tumor most likely secreting?',
 c:[
  ['Serotonin', 'Carcinoid causes flushing and diarrhea.'],
  ['Somatostatin', 'Correct. Somatostatinoma (from delta cells) causes the inhibitory syndrome: diabetes (inhibits insulin), gallstones (inhibits CCK and gallbladder contraction), steatorrhea (inhibits pancreatic enzymes and secretin), and achlorhydria (inhibits gastrin and acid). Tumors are often large and malignant at diagnosis, in the pancreas or duodenum.'],
  ['Insulin', 'Insulinoma causes hypoglycemia.'],
  ['Glucagon', 'Glucagonoma causes necrolytic migratory erythema and DVT.'],
  ['Vasoactive intestinal peptide', 'VIPoma causes watery diarrhea and hypokalemia.'],
  ['Gastrin', 'Gastrinoma causes high acid and ulcers.']
 ], a:1,
 k:'Somatostatinoma: delta cells; diabetes, gallstones, steatorrhea, achlorhydria (inhibitory syndrome).'
},
{
 id:'en85', s:'Endocrine', d:'Biochemistry',
 q:'In a cell signaling experiment, investigators add four hormones to cultured cells and track where the receptor is and how quickly the response begins. Hormone W causes a response within seconds by raising cAMP. Hormone X binds a receptor in the cytoplasm that moves into the nucleus after binding. Hormone Y binds a receptor already in the nucleus. Hormone Z activates a receptor tyrosine kinase.',
 ex:[{t:'table',title:'Observations',head:['Hormone','Receptor location','Response time'],rows:[['W','Cell membrane','Seconds'],['X','Cytoplasm → nucleus','Hours'],['Y','Nucleus','Hours'],['Z','Cell membrane','Minutes']]}],
 ask:'Which hormone is most likely cortisol?',
 c:[
  ['Hormone Z, which activates a receptor tyrosine kinase', 'This describes insulin and growth factors.'],
  ['Hormone Z, because cortisol uses JAK-STAT signaling', 'JAK-STAT is used by GH, prolactin and cytokines.'],
  ['Hormone W, which raises cAMP', 'This describes peptide hormones like glucagon or ACTH.'],
  ['Hormone Y, which binds a nuclear receptor', 'This pattern fits thyroid hormone.'],
  ['Hormone X, which binds a cytoplasmic receptor that releases heat shock proteins and moves to the nucleus to alter gene transcription', 'Correct. Steroid hormones are lipid-soluble and cross the membrane. Glucocorticoid, mineralocorticoid, androgen and progesterone receptors sit in the cytoplasm bound to heat shock proteins; hormone binding releases them, and the complex moves to the nucleus to bind hormone response elements on DNA. Thyroid hormone, vitamin D and retinoic acid receptors are already in the nucleus (Hormone Y). Effects take hours because new proteins must be made.'],
  ['Hormone W, because cortisol acts in seconds', 'Cortisol acts mainly through slow genomic effects.']
 ], a:4,
 k:'Steroid receptors (glucocorticoid, mineralocorticoid, androgen, progesterone): cytoplasmic with HSPs → nucleus. Thyroid, vitamin D, retinoid receptors: nuclear. Peptides: membrane (cAMP, RTK, JAK-STAT).'
},
{
 id:'en86', s:'Endocrine', d:'Physiology',
 q:'A 35-year-old woman is referred after routine laboratory studies obtained for a life insurance physical showed a serum calcium of 10.9 mg/dL, and a repeat measurement 6 weeks later showed 11.1 mg/dL. She is entirely asymptomatic: she has never had a kidney stone, renal colic or hematuria, has no bone pain, fractures or height loss, no abdominal pain, constipation, nausea, polyuria or polydipsia, and no fatigue, depression or cognitive complaints. She takes no calcium supplements, no vitamin D beyond a standard multivitamin, no thiazide diuretic and no lithium. Reviewing old records, she has had calcium values between 10.7 and 11.2 mg/dL on every measurement going back 11 years, including one at age 24. Her father, one sister and a paternal aunt have all been told they have \'slightly high calcium\' that was investigated and never caused problems, and her father underwent an unsuccessful neck exploration at another hospital in his forties, after which his calcium was unchanged. Temperature is 36.8 C, pulse is 70/min, respirations are 14/min, and blood pressure is 118/74 mm Hg. Examination is normal with no palpable neck mass, no band keratopathy on slit-lamp examination and no bone tenderness. Laboratory studies show mild hypercalcemia with an inappropriately normal rather than suppressed intact parathyroid hormone, a normal phosphate, normal 25-hydroxyvitamin D and normal creatinine. A 24-hour urine collection shows low calcium excretion, and the calculated calcium-to-creatinine clearance ratio is 0.006. Neck ultrasonography shows no parathyroid enlargement, sestamibi scanning shows no focus of uptake, and bone densitometry shows normal density at the spine, hip and distal radius.',
 labs:[['Calcium','11.1 mg/dL (8.5-10.2)'],['Ionized calcium','1.48 mmol/L (1.1-1.4)'],['Intact parathyroid hormone','56 pg/mL (15-65)'],['Phosphate','3.2 mg/dL (2.5-4.5)'],['25-hydroxyvitamin D','40 ng/mL (30-100)'],['Magnesium','2.4 mg/dL (1.7-2.2)'],['24-hour urine calcium','68 mg (100-300)'],['Calcium-creatinine clearance ratio','0.006 (<0.01)'],['Neck ultrasound and sestamibi','No parathyroid lesion'],['Bone density T-scores','Normal at all sites']],
 ask:'Which mechanism best explains her findings?',
 c:[
  ['Excess vitamin D intake', 'PTH would be suppressed and vitamin D level high.'],
  ['Tumor secretion of PTHrP', 'PTH would be suppressed.'],
  ['Activating mutation of the calcium-sensing receptor', 'This causes autosomal dominant hypocalcemia.'],
  ['Thiazide diuretic use', 'She takes no medications.'],
  ['A parathyroid adenoma secreting excess PTH', 'Primary hyperparathyroidism usually has high urine calcium.'],
  ['An inactivating mutation in the calcium-sensing receptor raises the calcium set point in the parathyroid and kidney', 'Correct. Familial hypocalciuric hypercalcemia (autosomal dominant, loss-of-function CaSR mutation) means parathyroid cells need higher calcium to suppress PTH, and the kidney reabsorbs more calcium. Result: mild hypercalcemia, normal or mildly high PTH and low urine calcium (Ca/Cr clearance ratio <0.01). It is benign and needs no surgery, so it must be distinguished from primary hyperparathyroidism, which has high urine calcium.']
 ], a:5,
 k:'FHH: AD inactivating CaSR → mild hypercalcemia, normal/↑PTH, low urine calcium (Ca/Cr clearance <0.01); benign; no parathyroidectomy.'
},
{
 id:'en87', s:'Endocrine', d:'Pathology',
 q:'A 9-year-old girl is brought to the emergency department because of abdominal pain, vomiting and rapid breathing. For 3 weeks her parents have noticed that she drinks water constantly, including getting up two or three times a night, urinates frequently in large volumes, and has begun wetting the bed after 6 years of being reliably dry. She has lost 4 kg over the same period despite eating ravenously, and her schoolteacher noted that she seems tired and irritable. Today she developed diffuse abdominal pain with five episodes of non-bloody vomiting and has become progressively drowsy. Her grandmother has Hashimoto thyroiditis and an aunt has celiac disease; there is no family history of diabetes. Temperature is 36.8 C, pulse is 136/min, respirations are 34/min and deep and sighing, and blood pressure is 96/58 mm Hg. She is lethargic but rousable and oriented to person and place, with dry mucous membranes, sunken eyes, poor skin turgor and a capillary refill time of 4 seconds; her breath has a distinctly fruity, acetone-like odor. The abdomen is diffusely tender without guarding or rebound and bowel sounds are hypoactive. Laboratory studies show a glucose of 486 mg/dL, an arterial pH of 7.08, a bicarbonate of 6 mEq/L, an anion gap of 28 mEq/L, a beta-hydroxybutyrate of 8.4 mmol/L and 4+ urine ketones, with a serum sodium of 130 mEq/L, a potassium of 5.2 mEq/L with total body depletion, and a hemoglobin A1c of 11.4%. Her C-peptide is 0.1 ng/mL and glutamic acid decarboxylase 65, islet antigen 2 and zinc transporter 8 autoantibodies are all strongly positive, with HLA typing showing DR3/DR4 heterozygosity.',
 labs:[['Glucose','486 mg/dL (70-100)'],['Arterial pH','7.08 (7.35-7.45)'],['Bicarbonate','6 mEq/L (22-28)'],['Anion gap','28 mEq/L (8-12)'],['Beta-hydroxybutyrate','8.4 mmol/L (<0.6)'],['Hemoglobin A1c','11.4% (<5.7)'],['Fasting C-peptide','0.1 ng/mL (0.8-3.1)'],['GAD65 antibody','Strongly positive'],['IA-2 and ZnT8 antibodies','Positive'],['HLA typing','DR3/DR4 heterozygous']],
 ask:'Which histologic finding would be expected in her pancreatic islets early in the disease?',
 c:[
  ['Iron deposition in islets', 'This is hemochromatosis.'],
  ['Calcifications from chronic pancreatitis', 'This causes diabetes in adults with alcohol use.'],
  ['Fatty replacement of exocrine pancreas from cystic fibrosis', 'CF-related diabetes is a different process.'],
  ['Amyloid deposits in islets', 'Islet amyloid (amylin) is typical of type 2 diabetes.'],
  ['Infiltration of islets by lymphocytes (insulitis) with selective loss of beta cells', 'Correct. Type 1 diabetes is T cell-mediated autoimmune destruction of beta cells, with lymphocytic infiltration of islets (insulitis) and autoantibodies (GAD65, insulin, IA-2, ZnT8). Alpha and delta cells are spared. It is linked to HLA-DR3 and DR4 and other autoimmune diseases. Absolute insulin deficiency leads to diabetic ketoacidosis.'],
  ['Islet cell hyperplasia', 'This is seen in infants of diabetic mothers.']
 ], a:4,
 k:'Type 1 DM: autoimmune insulitis (T cells), beta-cell loss; GAD65/insulin/IA-2/ZnT8 antibodies; HLA-DR3/DR4; low C-peptide; DKA.'
},
{
 id:'en88', s:'Endocrine', d:'Histology',
 q:'In a histology laboratory, students examine a hematoxylin and eosin section of a normal human anterior pituitary gland at high power and are asked to classify its parenchymal cells by their staining characteristics and to relate each class to its secretory products. They identify cords and nests of epithelial cells separated by a rich network of fenestrated sinusoidal capillaries, with three morphologically distinct populations. The first, comprising roughly 40% of cells and concentrated in the lateral wings of the gland, has abundant cytoplasm packed with granules that stain intensely pink-red with eosin; electron microscopy of this group shows dense membrane-bound granules 350 to 700 nm in diameter. The second, comprising roughly 10% and concentrated medially and in the mucoid wedge, has cytoplasm filled with granules that stain blue-purple and are strongly positive on periodic acid-Schiff staining because their products are glycosylated. The third population has scant, pale, poorly granulated cytoplasm that takes up little dye of either kind. Immunohistochemistry on serial sections is then used to assign specific hormones to each population. The instructor next projects a section from a resected pituitary macroadenoma taken from a 48-year-old man with enlarging hands and feet requiring repeated ring resizing, frontal bossing, prognathism with increased interdental spacing, macroglossia, obstructive sleep apnea, carpal tunnel syndrome and new type 2 diabetes, whose IGF-1 was three times the upper limit of normal; the tumor is composed almost entirely of a monotonous sheet of cells of one of the three staining classes, and the students are asked which hormones that class produces.',
 labs:[['Acidophil proportion','~40% of anterior pituitary cells'],['Acidophil granule diameter','350-700 nm'],['Basophil proportion','~10%'],['Basophil PAS staining','Strongly positive'],['Chromophobe cytoplasm','Scant, poorly granulated'],['Capillary type','Fenestrated sinusoids'],['Patient IGF-1','3x upper limit of normal'],['Patient GH nadir after glucose','4.2 ng/mL (<1)'],['Tumor size','2.6 cm macroadenoma'],['Tumor staining class','Acidophilic, monotonous']],
 ask:'Which hormones are made by acidophils?',
 c:[
  ['Growth hormone and prolactin', 'Correct. Acidophils make GH (somatotrophs) and prolactin (lactotrophs). Basophils make the glycoprotein and POMC hormones: FSH, LH, ACTH and TSH ("B-FLAT": Basophils - FSH, LH, ACTH, TSH). The patient\'s acromegaly comes from a GH-secreting (acidophil) adenoma. The anterior pituitary derives from Rathke pouch (oral ectoderm).'],
  ['FSH and LH', 'These are made by basophils.'],
  ['Melatonin and serotonin', 'These are made by the pineal gland and enterochromaffin cells.'],
  ['ADH and oxytocin', 'These are made in the hypothalamus and released from the posterior pituitary.'],
  ['TSH and growth hormone', 'TSH is made by basophils.'],
  ['ACTH and TSH', 'These are made by basophils.']
 ], a:0,
 k:'Anterior pituitary: acidophils = GH, prolactin; basophils = FSH, LH, ACTH, TSH (B-FLAT). Posterior pituitary releases ADH, oxytocin.'
},
{
 id:'en89', s:'Endocrine', d:'Physiology',
 q:'An 11-year-old girl is evaluated for muscle cramps and tingling around her mouth. She is short with a round face, obesity and short fourth and fifth fingers on both hands. Her mother is also short with the same hand features but has normal blood calcium. Tapping in front of the girl\'s ear causes twitching of her facial muscles.',
 labs:[['Calcium','6.9 mg/dL'],['Phosphate','7.1 mg/dL'],['PTH','420 pg/mL (very high)'],['Creatinine','0.5 mg/dL'],['Magnesium','2.0 mg/dL'],['Urine cAMP after PTH infusion','No rise']],
 ask:'Which mechanism best explains her lab findings?',
 c:[
  ['Calcium-sensing receptor activation', 'This would lower PTH.'],
  ['Vitamin D deficiency', 'Phosphate would be low, not high.'],
  ['Autoimmune destruction of the parathyroid glands', 'PTH would be low.'],
  ['End-organ resistance to PTH from a defect in the Gs alpha protein that couples the PTH receptor to adenylyl cyclase', 'Correct. Pseudohypoparathyroidism type 1A results from a GNAS mutation inherited from the mother (imprinting), causing kidney and bone resistance to PTH: low calcium, high phosphate and high PTH, with no cAMP response to PTH. Albright hereditary osteodystrophy (short stature, round face, obesity, short 4th/5th metacarpals) is present. When the mutation is inherited from the father, patients have Albright features without hormone resistance (pseudopseudohypoparathyroidism), like her mother.'],
  ['Chronic kidney disease', 'Creatinine is normal.'],
  ['Low magnesium blocking PTH release', 'Magnesium is normal and PTH is high.']
 ], a:3,
 k:'Pseudohypoparathyroidism 1A: maternal GNAS (Gsα) defect → PTH resistance (↓Ca, ↑phosphate, ↑PTH, no urinary cAMP rise) + Albright osteodystrophy; paternal = pseudopseudo (no resistance).'
},
{
 id:'en90', s:'Endocrine', d:'Pathology',
 q:'A 64-year-old man with a body mass index of 38 kg/m2 had type 2 diabetes diagnosed 18 years before his death, and his longitudinal course is reviewed at a clinicopathologic conference. For the first 4 years, dietary change and metformin alone kept his hemoglobin A1c between 6.4% and 6.9%, and a fasting C-peptide measured at diagnosis was elevated at 4.8 ng/mL with a markedly raised HOMA insulin resistance index, indicating compensatory hyperinsulinemia. By year 6 his A1c had drifted to 7.8% and a sulfonylurea was added with initial benefit; by year 10 a glucagon-like peptide 1 receptor agonist was added; and by year 13, despite adherence confirmed by refill records and a 9-kg weight loss, his A1c reached 9.1% and basal insulin was started, followed by prandial insulin at year 15. Serial fasting C-peptide values document the trajectory: 4.8 ng/mL at diagnosis, 3.1 at year 6, 1.4 at year 13 and 0.5 at year 17, with a progressive fall in the insulinogenic index on repeated mixed-meal testing. He never had islet autoantibodies and never had ketoacidosis. He died of an inferior myocardial infarction. At autopsy, the pancreas is grossly unremarkable, but microscopy of the islets shows marked reduction in islet cell mass with deposition of pink, amorphous, acellular extracellular material between capillaries and endocrine cells, compressing and replacing them; the material stains salmon-pink with Congo red and shows apple-green birefringence under cross-polarized light, and immunostaining shows no lymphocytic infiltrate.',
 labs:[['Fasting C-peptide at diagnosis','4.8 ng/mL (0.8-3.1)'],['Fasting C-peptide at year 13','1.4 ng/mL'],['Fasting C-peptide at year 17','0.5 ng/mL'],['HOMA-IR at diagnosis','Markedly elevated'],['Hemoglobin A1c at diagnosis','6.6% (<5.7)'],['Hemoglobin A1c at year 13','9.1%'],['Islet autoantibodies','Negative throughout'],['History of ketoacidosis','None'],['Congo red staining','Salmon-pink, apple-green birefringence'],['Islet lymphocytic infiltrate','Absent']],
 ask:'Which statement best explains the material in his islets?',
 c:[
  ['It is hemosiderin from iron overload', 'Hemosiderin stains with Prussian blue, not Congo red.'],
  ['It is amyloid formed from amylin co-secreted with insulin by beta cells, which contributes to progressive beta-cell loss', 'Correct. Type 2 diabetes involves insulin resistance plus progressive beta-cell dysfunction. Islet amyloid polypeptide (amylin) is co-secreted with insulin; in type 2 diabetes it aggregates into amyloid deposits in islets, which may contribute to beta-cell failure and the need for escalating treatment. Type 1 diabetes shows insulitis instead.'],
  ['It is immune complexes from autoimmune insulitis', 'This is not the finding in type 2 diabetes.'],
  ['It is AL amyloid from light chains', 'AL amyloid comes from plasma cell disorders.'],
  ['It is glycogen from hyperglycemia', 'Glycogen does not show apple-green birefringence.'],
  ['It is AA amyloid from chronic inflammation', 'AA amyloid is from serum amyloid A in chronic inflammation.']
 ], a:1,
 k:'Type 2 DM: insulin resistance + progressive beta-cell failure; islet amyloid from amylin (IAPP), Congo red apple-green birefringence. Type 1: insulitis.'
},
{
 id:'en91', s:'Endocrine', d:'Pharmacology',
 q:'A 68-year-old woman with postmenopausal osteoporosis, a lumbar spine T-score of -3.0 and a prior distal radius fracture is started on a weekly oral nitrogen-containing agent. She is instructed to take it on first waking, with 240 mL of plain water and nothing else, to remain fully upright and not to eat, drink or take other medications for at least 30 minutes, and she follows these instructions carefully; she has no reflux, dysphagia or esophageal stricture, and her creatinine clearance and serum calcium and vitamin D are normal and repleted before starting. Over 4 years her bone mineral density rises by 7% at the spine and 3% at the hip and she sustains no new fractures. In the fifth year of continuous therapy she develops a dull, aching pain in the anterolateral aspect of the left thigh that comes on with walking and has been present for 10 weeks, with no history of trauma or fall. Plain radiographs of both femora show focal periosteal and endosteal thickening of the lateral cortex of the left femoral diaphysis with a transverse lucent line in the thickened cortex that does not cross the medulla, and the right femur shows early similar cortical beaking; magnetic resonance imaging shows marrow and periosteal edema at that site. She mentions that her dentist, who is planning extraction of a cracked molar, specifically asked how long she has been taking the drug and whether it has ever been given intravenously, and said that a decision about timing would depend on the answer.',
 labs:[['Lumbar spine T-score at start','-3.0'],['Bone density change at spine over 4 years','+7%'],['Duration of therapy','5 years, continuous'],['Left femur radiograph','Lateral cortical thickening with transverse lucency'],['Right femur radiograph','Early lateral cortical beaking'],['MRI','Periosteal and marrow edema at the lucency'],['Calcium','9.4 mg/dL (8.5-10.2)'],['25-hydroxyvitamin D','42 ng/mL (30-100)'],['Creatinine clearance','72 mL/min (>35 required)'],['C-telopeptide (bone resorption marker)','Suppressed']],
 ask:'Which mechanism best explains how this drug works?',
 c:[
  ['It activates PTH receptors intermittently', 'This describes teriparatide.'],
  ['It increases calcium absorption in the gut', 'This describes calcitriol.'],
  ['It binds hydroxyapatite and is taken up by osteoclasts, inhibiting farnesyl pyrophosphate synthase and causing osteoclast apoptosis', 'Correct. Nitrogen-containing bisphosphonates (alendronate, risedronate, zoledronic acid) bind bone mineral and are absorbed by resorbing osteoclasts, where they inhibit farnesyl pyrophosphate synthase in the mevalonate pathway, disrupting osteoclast function. They are poorly absorbed and can cause pill esophagitis (hence the dosing rules). Rare long-term effects: atypical femoral fractures and osteonecrosis of the jaw (especially after dental procedures, high IV doses in cancer).'],
  ['It binds RANKL and blocks osteoclast formation', 'This describes denosumab.'],
  ['It binds sclerostin to increase bone formation', 'This describes romosozumab.'],
  ['It activates estrogen receptors in bone', 'This describes raloxifene.']
 ], a:2,
 k:'Bisphosphonates: bind hydroxyapatite, inhibit osteoclast farnesyl pyrophosphate synthase; take upright with water (esophagitis); osteonecrosis of jaw, atypical femur fractures.'
},
{
 id:'en92', s:'Endocrine', d:'Physiology',
 q:'A 29-year-old nurse comes to the clinic because of 2 months of palpitations, a 9-kg weight loss, heat intolerance, loose stools, insomnia and anxiety. She mentions in passing that she is getting married in 6 weeks and has been anxious about fitting into her dress, and that she had been \'carrying extra weight\' since college. She works on a medical floor and has ready access to the medication room. She specifically denies taking any thyroid medication, diet pill, herbal preparation or weight-loss supplement when asked directly, and she denies neck pain, recent viral illness, pregnancy, iodinated contrast exposure and amiodarone use. Temperature is 37.0 C, pulse is 118/min and regular, respirations are 16/min, and blood pressure is 138/62 mm Hg. She has warm moist skin, a fine postural tremor of the outstretched hands, brisk reflexes with rapid relaxation and mild lid lag from sympathetic overactivity, but the thyroid gland is not enlarged, not tender and has no nodule or bruit, and there is no true proptosis, no diplopia, no periorbital edema and no pretibial myxedema. Thyroid studies show an undetectable thyroid-stimulating hormone with an elevated free thyroxine and a total triiodothyronine that is elevated out of proportion to the thyroxine. Thyrotropin receptor antibodies are negative and the erythrocyte sedimentation rate and C-reactive protein are normal. A 24-hour radioactive iodine uptake measured over the neck is 1.2%, uniformly low throughout both lobes with no focal areas, and thyroid ultrasonography shows a normal-sized gland with normal echotexture and markedly reduced parenchymal vascularity on color Doppler. Her serum thyroglobulin is 0.6 ng/mL, and a stool assay for thyroid hormone is strongly positive.',
 labs:[['TSH','<0.01 microU/mL (0.4-4.0)'],['Free T4','3.1 ng/dL (0.8-1.8)'],['Total T3','320 ng/dL (80-200)'],['Thyroglobulin','0.6 ng/mL (1.4-29)'],['24-hour radioiodine uptake','1.2% (10-30)'],['Thyrotropin receptor antibody','Negative'],['Erythrocyte sedimentation rate','8 mm/h (0-15)'],['Thyroid ultrasound','Normal, reduced vascularity'],['Stool thyroid hormone assay','Strongly positive'],['Beta-hCG','Negative']],
 ask:'Which explanation best fits her findings?',
 c:[
  ['She has a toxic adenoma', 'This shows a hot nodule with suppressed tissue around it.'],
  ['She has Graves disease', 'Uptake would be high and diffuse with positive antibodies.'],
  ['She has a TSH-secreting pituitary adenoma', 'TSH would be normal or high.'],
  ['She has subacute granulomatous thyroiditis', 'This causes a tender thyroid, high ESR and high thyroglobulin.'],
  ['She has painless (silent) thyroiditis', 'Thyroglobulin would be high from gland destruction.'],
  ['She is taking thyroid hormone, which suppresses TSH and thyroid activity, so thyroglobulin is low', 'Correct. Exogenous thyroid hormone (factitious thyrotoxicosis) suppresses TSH, so the gland is inactive: low radioactive iodine uptake and low thyroglobulin, without goiter. Other low-uptake causes (subacute thyroiditis, painless thyroiditis) release stored hormone with high thyroglobulin. Graves disease has high diffuse uptake and TSH receptor antibodies. A toxic nodule shows focal uptake.']
 ], a:5,
 k:'Factitious thyrotoxicosis: ↓TSH, ↑T4, low RAI uptake, LOW thyroglobulin (vs thyroiditis: high thyroglobulin; Graves: high uptake, TRAb).'
},
{
 id:'et88', s:'Ethics & communication', d:'Ethics',
 q:'A 52-year-old man with type 2 diabetes mellitus, treated with basal-bolus insulin, has been a patient at a four-physician primary care practice for 6 years. Over the past 18 months he has missed 9 of 14 scheduled appointments without cancelling, has not completed any of the laboratory or retinal screening orders placed for him, and has repeatedly declined referral to diabetes education. At his last two visits he was verbally abusive to the front-desk staff: he raised his voice, called a receptionist \'useless\' in front of other patients when told he had arrived 40 minutes late, and slammed the check-in clipboard on the counter. He has not threatened anyone, has not been physically aggressive, and shows no evidence of a psychiatric disorder, cognitive impairment, intoxication or a disability that would explain the behavior; a depression screen last year was negative. His physician has spoken with him once about the staff interactions, with no change. The physician now feels the therapeutic relationship is no longer workable and wishes to end it. The patient\'s current prescriptions include insulin glargine and insulin lispro with refills that will be exhausted in 3 weeks, and his most recent hemoglobin A1c was 10.2%; abrupt loss of insulin would place him at risk of ketoacidosis. He lives in a county with four other primary care practices accepting new patients, two of which are within 15 minutes, and his insurance is accepted by three of them. The practice has no written policy on discharging patients, and the physician asks the practice manager what steps are required.',
 labs:[['Hemoglobin A1c','10.2%'],['Current therapy','basal-bolus insulin'],['Refills remaining','3 weeks'],['Missed appointments','9 of 14 in 18 months'],['Staff interactions','verbally abusive at last two visits'],['Threats or violence','none'],['Psychiatric or cognitive impairment','none identified'],['Depression screen','negative'],['Alternative practices','four in county, two within 15 minutes'],['Practice discharge policy','none in writing']],
 ask:'What is the most appropriate way for the physician to end the relationship?',
 c:[
  ['Give written notice, continue care for a reasonable transition period (often about 30 days), help him find a new physician and transfer records', 'Correct. Physicians may end a relationship for reasons such as repeated nonadherence or abusive behavior, but they must avoid abandonment. This requires advance written notice, continued urgent care and prescriptions for a reasonable period, help finding another physician and transfer of records. Ending care in the middle of an acute crisis, or for discriminatory reasons, is not acceptable.'],
  ['Discharge him only after reporting him to the medical board', 'There is no reason for a board report.'],
  ['Continue as his physician indefinitely because doctors may not end relationships', 'Physicians may end relationships properly.'],
  ['Tell him verbally at the next visit and refuse further contact', 'Written notice and a transition period are needed.'],
  ['Stop seeing him immediately and cancel his insulin', 'This is abandonment and is dangerous.'],
  ['Ask the front desk to refuse his calls without telling him', 'This is abandonment without notice.']
 ], a:0,
 k:'Ending a patient relationship: written notice, interim care (~30 days) including prescriptions, help find new physician, transfer records; avoid abandonment and discrimination.'
},
{
 id:'et89', s:'Ethics & communication', d:'Ethics',
 q:'A 31-year-old woman who works in corporate sales comes to an urgent care clinic on a Thursday afternoon with 4 days of nasal congestion, clear rhinorrhea, sneezing, a scratchy sore throat and an intermittent dry cough that is now becoming slightly productive of clear sputum. She reports feeling tired but has continued to work and exercise, has had no fever at any point (temperature at home 37.1°C and 37.0°C in clinic), no shaking chills, no shortness of breath, no pleuritic chest pain, no facial pain or maxillary tenderness, no unilateral purulent discharge and no double-sickening pattern. She has no asthma, chronic lung disease, immunosuppression, pregnancy or recent hospitalization, and she is up to date on influenza vaccination; a rapid influenza and SARS-CoV-2 test performed today is negative. On examination her vital signs are normal with a respiratory rate of 14/min and an oxygen saturation of 99%, her oropharynx is mildly erythematous without exudate or tonsillar enlargement, there is no cervical adenopathy, the tympanic membranes are normal, the sinuses are non-tender, and her lungs are clear to auscultation bilaterally with no wheeze, crackles or rhonchi. She says that she \'always gets antibiotics for this\' from her previous doctor, that these episodes never clear up without them, and that she has an important multi-day client trip next Tuesday that she cannot miss. She asks directly for \'a Z-pack\', adding that she has one left over at home from last winter and will take that if the clinician will not write for one.',
 labs:[['Symptom duration','4 days'],['Temperature','37.0°C'],['Respiratory rate','14/min'],['Oxygen saturation','99%'],['Lung examination','clear bilaterally'],['Pharynx','mild erythema, no exudate'],['Sinus tenderness','absent'],['Influenza / SARS-CoV-2 test','negative'],['Comorbidities','none'],['Patient\'s request','azithromycin course']],
 ask:'What is the most appropriate response?',
 c:[
  ['Refuse and end the visit', 'This misses her concerns and offers no care.'],
  ['Order a chest x-ray to reassure her', 'This is not indicated.'],
  ['Prescribe a delayed antibiotic prescription to fill if she feels worse in 2 days', 'Delayed prescribing is used in some infections like otitis, but not for clear viral colds.'],
  ['Refer her to another physician who might prescribe', 'This avoids the conversation.'],
  ['Explain that this is a viral cold that antibiotics won\'t help, discuss the harms, and offer symptom relief and a plan if she gets worse', 'Correct. Physicians should not prescribe treatment that is not medically indicated. Explore her concerns (her trip), explain that antibiotics do not treat viral infections and may cause side effects, C. difficile and resistance, and offer effective symptom care and clear return precautions. This respects autonomy while following nonmaleficence and good stewardship.'],
  ['Prescribe azithromycin to keep her satisfied', 'Unneeded antibiotics cause harm and resistance.']
 ], a:4,
 k:'Patient requests antibiotics for viral illness: explore concerns, explain lack of benefit and harms, offer symptom care and return precautions; don\'t prescribe nonindicated treatment.'
},
{
 id:'et90', s:'Ethics & communication', d:'Ethics',
 q:'A 38-year-old man comes to an urgent care clinic for back pain that he says began after lifting boxes. He says ibuprofen and acetaminophen "do nothing" and that only one specific brand-name opioid helps. He says he lost his last prescription and cannot reach his regular doctor. His exam shows full range of motion and no neurologic deficits. The state prescription monitoring database shows opioid prescriptions from four different prescribers in the past 3 months.',
 ask:'What is the most appropriate response?',
 c:[
  ['Call the police', 'Seeking medications is not by itself a crime requiring police.'],
  ['Prescribe a short opioid course because pain is subjective', 'The database pattern suggests misuse.'],
  ['Prescribe the requested opioid but at a lower dose', 'This does not address the concern.'],
  ['Refuse to see him and ask him to leave', 'He should still receive care and screening.'],
  ['Tell him he is a drug addict and must leave', 'This is stigmatizing and unprofessional.'],
  ['Share your concern about the database findings in a nonjudgmental way, decline to prescribe opioids, offer other pain treatment and screen for opioid use disorder', 'Correct. Signs of possible misuse include multiple prescribers, requests for specific drugs, lost prescriptions and pain out of proportion to findings. The physician should discuss the concern honestly and respectfully, avoid prescribing opioids, offer nonopioid treatment, screen for opioid use disorder and offer treatment (buprenorphine, methadone, naltrexone) and naloxone if appropriate. Calling police is not appropriate unless a crime like forgery has occurred.']
 ], a:5,
 k:'Suspected opioid misuse: check PDMP, discuss concerns nonjudgmentally, don\'t prescribe, offer nonopioid care, screen for OUD, offer treatment and naloxone.'
},
{
 id:'et91', s:'Ethics & communication', d:'Behavioral science',
 q:'A 55-year-old woman comes to her primary care clinic to discuss whether she should begin a statin. She has no history of atherosclerotic cardiovascular disease, diabetes or familial hypercholesterolemia. Her blood pressure averages 138/84 mm Hg on home readings, she has never smoked, her total cholesterol is 232 mg/dL, HDL cholesterol 48 mg/dL and LDL cholesterol 152 mg/dL, and her estimated 10-year risk of a first myocardial infarction or stroke using a pooled cohort equation is 10%. She is physically active, eats reasonably well and has no family history of premature coronary disease. Her physician explains that in large randomized trials a moderate-intensity statin reduces the risk of such events by about 25%, and she immediately looks puzzled. She says, \'So I go from a 100% chance of trouble to a 75% chance?\' and adds that her neighbor told her statins \'cut your risk by a quarter\', which she had understood to mean that a quarter of people taking them avoid a heart attack they would otherwise certainly have had. She also mentions that she has read about muscle aches and new diabetes with statins, that she dislikes taking daily pills, and that she wants to understand what she is actually buying before she decides. She is numerate in ordinary terms, manages a small bookkeeping business, and says she finds percentages confusing when they are stacked on top of one another. The physician wants to express the expected benefit in a way that conveys the size of the effect accurately and lets her weigh it against the burdens and possible harms of daily therapy.',
 labs:[['10-year ASCVD risk','10%'],['Total cholesterol','232 mg/dL'],['LDL cholesterol','152 mg/dL'],['HDL cholesterol','48 mg/dL'],['Blood pressure','138/84 mm Hg'],['Smoking','never'],['Diabetes','absent'],['Relative risk reduction with statin','~25%'],['Absolute risk reduction','2.5 percentage points'],['Number needed to treat','40 over 10 years']],
 ask:'Which statement best communicates her expected benefit?',
 c:[
  ['"The drug cuts your risk by 25%."', 'Relative risk alone overstates the benefit and caused her confusion.'],
  ['"Only 2.5% benefit, so it\'s not worth it."', 'Whether it is worth it is her decision after understanding the numbers.'],
  ['"Statistics are complicated; just trust me and take it."', 'This is paternalistic and does not support informed choice.'],
  ['"Out of 100 women like you, about 10 would have a heart attack or stroke in 10 years without the drug and about 7 or 8 with it."', 'Correct. A 25% relative risk reduction on a 10% baseline risk gives an absolute risk reduction of 2.5% (10% → 7.5%), or a number needed to treat of 40 over 10 years. Presenting absolute numbers with a common denominator (natural frequencies, icon arrays) helps patients understand risk better than relative risk alone, which tends to overstate benefit.'],
  ['"Your risk goes from 100% to 75%."', 'This is incorrect.'],
  ['"The drug will prevent your heart attack."', 'Most people would not have had an event; this overstates benefit.']
 ], a:3,
 k:'Communicate risk with absolute numbers and common denominators (e.g., 10 → 7.5 per 100); relative risk overstates benefit; ARR 2.5% → NNT 40.'
},
{
 id:'et92', s:'Ethics & communication', d:'Ethics',
 q:'A 49-year-old man was found on screening to have a prostate-specific antigen of 7.8 ng/mL, and a subsequent MRI-targeted biopsy showed Gleason 3+4=7 (grade group 2) adenocarcinoma in 4 of 12 cores, confined to the gland on imaging with no nodal or bone involvement. His urologist, a high-volume robotic surgeon, recommended radical prostatectomy at the time the results were given and described it as the best way to \'get it all out\', mentioning briefly that radiation \'is also out there\'. The patient returns 3 weeks later for a follow-up visit, having read extensively in the interval. He says he has learned that external beam radiotherapy and brachytherapy are considered standard alternatives with broadly comparable long-term cancer outcomes for his risk group, and that the side-effect profiles differ, with surgery carrying more early incontinence and radiation more bowel and late urinary effects. He is 49, sexually active, employed as an airline pilot, and is particularly concerned about continence and erectile function and about the recovery time away from work. He asks, somewhat apologetically and while looking at the floor, whether he could see a radiation oncologist for a second opinion before deciding, and says twice that he does not want the urologist to think he distrusts him or to be offended, and that he is worried about \'losing his place in line\' for surgery, which is currently scheduled in 5 weeks. The urologist is the only prostate surgeon in the practice and a radiation oncology group is located in the same building.',
 labs:[['PSA','7.8 ng/mL'],['Biopsy','Gleason 3+4=7, grade group 2'],['Cores positive','4 of 12'],['Staging','organ-confined, no nodal or bone disease'],['Age','49 years'],['Occupation','airline pilot'],['Stated priorities','continence, erectile function, recovery time'],['Surgery scheduled','in 5 weeks'],['Radiation oncology','same building'],['Patient\'s concern','that physician will be offended']],
 ask:'What is the most appropriate response by the urologist?',
 c:[
  ['Tell him insurance does not cover second opinions', 'This is not a reason to discourage him and may be untrue.'],
  ['Support the request, offer to send his records and suggest names of radiation oncologists', 'Correct. Patients have the right to seek second opinions, especially for serious, elective decisions with several reasonable options. Supporting the request respects autonomy and builds trust. The physician should help by sharing records and referrals and remain available to continue care.'],
  ['Tell him a second opinion is unnecessary because surgery is best', 'This discourages informed decision-making.'],
  ['Schedule surgery right away to avoid delay', 'There is time to make an informed choice in most prostate cancers.'],
  ['Refuse to release his records to another physician', 'Patients have a right to their records.'],
  ['Agree but tell him he must find another urologist for future care', 'Seeking a second opinion is not grounds to end the relationship.']
 ], a:1,
 k:'Second opinions: support them, share records, give referrals, stay available; part of informed decision-making and autonomy.'
},
{
 id:'et93', s:'Ethics & communication', d:'Ethics',
 q:'A 42-year-old woman with a 20-year history of bipolar II disorder, fibromyalgia, irritable bowel syndrome and chronic migraine calls her primary care physician\'s office and then comes in person to request a complete copy of her medical record: all office visit notes, laboratory and imaging reports, consultant letters and medication lists from the past 12 years. She explains that she has been referred to a new rheumatologist at an academic center 3 hours away, that her previous referrals have gone badly because records arrived incomplete, and that she wants to read the record herself and bring an organized binder to the appointment. She is articulate, employed as a paralegal, has decision-making capacity, and is not in crisis; she denies suicidal ideation and her mood has been stable for 2 years on lamotrigine. The physician, reviewing the chart before responding, notes that several notes written by himself and by two former partners contain phrases such as \'difficult patient\', \'somatizing\', \'drug-seeking behavior suspected\' and \'poor historian\', and one note from 6 years ago documents a disagreement in which she raised her voice in the waiting room. He is concerned that reading these characterizations will upset her, damage the therapeutic relationship and possibly prompt a complaint, and he wonders whether he may provide a summary instead, withhold the notes that contain the pejorative language, ask her to explain why she needs them, or require that she review them only in his presence. The practice\'s electronic record can release the full chart within days for a modest per-page fee; there are no separately maintained psychotherapy process notes.',
 labs:[['Request','complete record, 12 years'],['Reason given','new specialist referral'],['Capacity','intact'],['Psychiatric stability','stable 2 years on lamotrigine'],['Suicidal ideation','denied'],['Notes containing pejorative language','several'],['Separately kept psychotherapy notes','none'],['Time to produce record','within days'],['Fee','modest per-page'],['Danger to life or safety','none identified']],
 ask:'What is the most appropriate response?',
 c:[
  ['Require a court order', 'No court order is needed for a patient\'s own records.'],
  ['Refuse because the notes may upset her', 'Upsetting content is not a valid reason to deny access.'],
  ['Provide the records in a timely way; offer to go over them with her', 'Correct. Under HIPAA, patients have a right to access and receive copies of their records, generally within 30 days, and may be charged a reasonable cost-based fee. Access can be denied only in narrow cases (e.g., a licensed professional determines access is reasonably likely to endanger life or physical safety), not because content may upset the patient. Offering to review the notes together helps. Psychotherapy notes kept separately are an exception.'],
  ['Provide only lab results and not notes', 'She has a right to her full designated record set.'],
  ['Release them only to the new specialist, not to her', 'She may request her own copy.'],
  ['Edit the notes before releasing them', 'Altering records is unethical and illegal.']
 ], a:2,
 k:'Patients have a right to their medical records (HIPAA, ~30 days, reasonable fee); deny only if danger to life/safety; psychotherapy notes excepted; never alter records.'
},
{
 id:'et94', s:'Ethics & communication', d:'Ethics',
 q:'A 34-year-old man underwent an uncomplicated laparoscopic appendectomy for acute appendicitis and was discharged on postoperative day 1. Two requests for his medical information arrive at the surgeon\'s office on the same morning. The first comes from a billing clerk in the hospital\'s revenue cycle department, who telephones and then emails asking the office to transmit \'the entire medical record\' so that the claim can be submitted to the patient\'s commercial insurer, saying she wants everything \'just to be safe\' in case the payer requests documentation; the chart in question contains, in addition to the operative note, admission history and discharge summary, a detailed psychiatric history including two prior hospitalizations for bipolar disorder, documentation of HIV seropositive status with viral load and CD4 results, and consultation notes from a federally assisted substance use disorder treatment program the patient attended 3 years ago. The claim itself requires the procedure performed, the diagnosis codes, the dates of service, the operating surgeon and the anesthesia record. The second request comes from an intensivist at an affiliated hospital where the patient has just been admitted overnight with hypotension and fever, who asks for the complete record, including the psychiatric and infectious disease information, to guide his management; the patient is obtunded and cannot be asked. The practice manager, who is new in post, asks the compliance officer whether both requests should be handled the same way, noting that the patient signed a general authorization at registration for \'treatment, payment and health care operations\'.',
 labs:[['Procedure','laparoscopic appendectomy'],['Billing request','entire record, for claim submission'],['Information needed for claim','procedure, diagnosis codes, dates'],['Chart contents','psychiatric history, HIV status, SUD program notes'],['Substance use records','federally assisted program (Part 2)'],['Treatment request','intensivist, affiliated hospital'],['Patient\'s condition','obtunded, cannot consent now'],['Registration authorization','general TPO authorization'],['Requesting clerk\'s reason','\'just to be safe\''],['Applicable standard','minimum necessary for payment']],
 ask:'Which response best follows privacy rules for the billing request?',
 c:[
  ['Send the full record but remove only the HIV status', 'The full record exceeds what billing needs.'],
  ['Refuse to send any information without written authorization', 'Payment disclosures are allowed without authorization, limited to the minimum.'],
  ['Send the full record to the ICU physician but nothing to billing', 'Billing may receive the minimum needed.'],
  ['Send the entire record because billing is part of health care operations', 'Payment disclosures must be limited to the minimum necessary.'],
  ['Send only the information needed for the claim, such as the procedure, diagnosis codes and dates', 'Correct. The HIPAA minimum necessary standard requires that uses and disclosures of protected health information for payment and operations be limited to the minimum needed. It does not apply to disclosures to providers for treatment, so the ICU physician can receive what is needed for care. Substance use disorder treatment records have extra federal protections (42 CFR Part 2).'],
  ['Ask the patient\'s family for permission', 'Family permission is not the standard.']
 ], a:4,
 k:'HIPAA minimum necessary: limit PHI for payment/operations to what is needed; not applied to treatment disclosures; SUD records have extra protection (Part 2).'
},
{
 id:'et95', s:'Ethics & communication', d:'Behavioral science',
 q:'A 9-month-old boy is brought by his father for a well-child visit. He was born at term after an uncomplicated pregnancy, is exclusively formula fed with the recent introduction of pureed and soft table foods, and is growing along the 50th percentile for length and weight with a head circumference at the 55th. His father reports that in the past 6 weeks the boy has begun crawling rapidly on hands and knees, pulls himself to standing on the coffee table and the dishwasher door, cruises two or three steps along furniture, and has started climbing onto the bottom step of the staircase; he transfers objects hand to hand, has a developing pincer grasp with which he picks up dropped cereal, and puts every object he encounters into his mouth, including coins, bottle caps and a button he found under the sofa. He babbles \'mama\' and \'dada\' nonspecifically, waves bye-bye, and over the past 3 weeks has begun crying and clinging whenever either parent leaves the room and becomes wary and quiet when the grandmother he sees monthly picks him up. The family lives in a 1954 two-story house with a hardwood staircase and no gates, painted several times before 1978, with an unfenced in-ground swimming pool in the yard covered by a floating tarpaulin, a water heater set at 140°F, and cleaning products stored in an unlatched cabinet under the kitchen sink. He rides in a rear-facing car seat. His immunizations are up to date and he has no medical problems. The father asks what to expect and what to prepare for before the 12-month visit.',
 labs:[['Age','9 months'],['Growth','50th percentile length and weight'],['Gross motor','crawls, pulls to stand, cruises'],['Fine motor','developing pincer grasp, mouths objects'],['Language','nonspecific mama/dada, waves bye-bye'],['Social','separation and stranger wariness, new'],['Home','1954 two-story, no stair gates'],['Pool','in-ground, unfenced, tarpaulin cover'],['Water heater','140°F'],['Car seat','rear-facing']],
 ask:'Which anticipatory guidance is most appropriate at this visit?',
 c:[
  ['Install stair gates, keep small objects and chemicals out of reach, fence the pool, keep the car seat rear-facing and expect separation anxiety', 'Correct. Anticipatory guidance prepares families for upcoming development and risks. At 9–12 months, infants crawl, cruise and explore by mouth, so injury prevention (stairs, choking hazards, poisons, water safety, hot water heater at <120°F, rear-facing car seat) is key. Separation anxiety and stranger anxiety are normal at this age. Lead screening may be relevant in older homes.'],
  ['Give honey to soothe teething', 'Honey is avoided under 12 months (botulism).'],
  ['Switch the car seat to forward-facing', 'Infants should remain rear-facing as long as possible.'],
  ['Separation anxiety at this age suggests an anxiety disorder', 'Separation anxiety is normal at 9–18 months.'],
  ['Begin toilet training now', 'Toilet training usually begins around 2–3 years.'],
  ['Teach him to read by 12 months', 'This is not a developmental expectation.']
 ], a:0,
 k:'Anticipatory guidance 9–12 months: childproofing (stairs, choking, poisons), pool fencing, rear-facing car seat, water heater <120°F; normal separation/stranger anxiety; no honey <12 months.'
},
{
 id:'et96', s:'Ethics & communication', d:'Ethics',
 q:'A 34-year-old woman comes to the emergency department with a forearm fracture she says came from falling down stairs. She has bruises of different ages on her upper arms and neck. When her partner steps out, she quietly admits that her partner hurt her. She asks the physician not to tell anyone, says she is not ready to leave and is afraid of what will happen if police are called. She has no children, has decision-making capacity, and the state does not require reporting of intimate partner violence for competent adults.',
 ask:'What is the most appropriate next step?',
 c:[
  ['Tell her she must leave the relationship today', 'Pressure may harm trust; she decides when she is ready.'],
  ['Discuss the abuse in front of her partner to show support', 'Abuse should be discussed privately.'],
  ['Do nothing beyond treating the fracture', 'Safety assessment and resources are essential.'],
  ['Call the police immediately despite her refusal', 'Competent adults generally choose whether to report, unless law requires it.'],
  ['Confront the partner when he returns', 'This could put her at greater risk.'],
  ['Respect her wishes not to report, document the injuries, assess her safety and offer resources and a safety plan', 'Correct. For competent adult victims of intimate partner violence, physicians generally respect confidentiality and autonomy unless state law mandates reporting (some states require reporting of certain injuries, such as weapon injuries). The physician should ask privately, document carefully, assess immediate danger (escalating violence, weapons, strangulation), provide hotline and shelter information and help create a safety plan. Mandatory reporting applies to child and elder abuse.']
 ], a:5,
 k:'IPV in competent adult: private screening, document, assess danger (strangulation, weapons), resources and safety plan; respect autonomy unless state mandates reporting; mandatory for child/elder abuse.'
},
{
 id:'et97', s:'Ethics & communication', d:'Ethics',
 q:'A 79-year-old man with moderate Alzheimer disease lives with his 76-year-old wife, who is his only caregiver. At his visit, she looks exhausted and tearful. She says he wakes several times a night, wanders and sometimes does not recognize her. She has stopped seeing friends, has lost weight and says, "I love him, but I can\'t keep doing this." The patient is clean, well fed and shows no signs of injury.',
 ask:'What is the most appropriate next step by the physician?',
 c:[
  ['Focus only on the patient because the wife is not the patient', 'Caregiver well-being directly affects the patient.'],
  ['Acknowledge her stress, screen her for depression and offer support such as respite care, adult day programs, home help and caregiver support groups', 'Correct. Caregiver strain is common in dementia care and raises the risk of caregiver depression, illness and, in some cases, neglect or abuse. The physician should recognize and validate the caregiver\'s stress, screen for depression and burnout, and connect the family with services: respite care, adult day programs, home health aides, social work and support groups. There is no sign of abuse requiring a report.'],
  ['Tell her she must place him in a nursing home now', 'This is one option, but the family should decide with support.'],
  ['Report the wife to Adult Protective Services for possible neglect', 'There are no signs of neglect or abuse.'],
  ['Reassure her that this is normal and will pass', 'Dementia progresses; she needs support, not false reassurance.'],
  ['Start the patient on a sedating antipsychotic so he sleeps', 'Antipsychotics raise mortality in dementia and are not first line.']
 ], a:1,
 k:'Caregiver strain in dementia: validate, screen caregiver for depression, offer respite care, adult day programs, home help, support groups, social work.'
},
{
 id:'gi97', s:'Gastrointestinal', d:'Pathology',
 q:'A 14-year-old girl is brought to the emergency department because of 8 hours of crampy periumbilical pain and four episodes of bilious vomiting. She has had three similar self-limited episodes over the past 2 years, each lasting several hours. She has also had intermittent dark stools and was found to be iron deficient at a sports physical last year. She takes no medications. Her parents mention that she has had dark brown-blue freckles on her lips, inside her mouth and on her fingertips since early childhood that have not changed in size. Her father has similar spots on his lips, underwent a small-bowel resection in his thirties, and was diagnosed with pancreatic adenocarcinoma at age 50; a paternal aunt had breast cancer at 38. Temperature is 37.2 C, pulse is 104/min and blood pressure is 110/68 mm Hg. She is at the 40th percentile for height and weight. Numerous 1- to 4-mm dark blue-brown macules are present on the vermilion border of the lips, the buccal mucosa and the volar fingertips; the macules do not blanch. The abdomen is mildly distended with hyperactive bowel sounds and periumbilical tenderness without guarding. CT of the abdomen shows a 5-cm segment of jejunojejunal intussusception with a 2.5-cm intraluminal polyp at the lead point and mild proximal dilation. Push enteroscopy after reduction shows multiple pedunculated polyps ranging from 5 mm to 3 cm throughout the jejunum and proximal ileum. Histology of a resected polyp shows arborizing bands of smooth muscle arising from the muscularis mucosae covered by normal-appearing intestinal epithelium with no dysplasia.',
 labs:[['Hemoglobin','10.4 g/dL (12-16)'],['Mean corpuscular volume','72 fL (80-100)'],['Ferritin','6 ng/mL (12-150)'],['Iron saturation','8% (20-50)'],['Platelet count','452,000/mm3 (150,000-450,000)'],['Leukocyte count','11,400/mm3 (4,500-11,000)'],['Albumin','3.8 g/dL (3.5-5.0)'],['Fecal occult blood','Positive'],['Lipase','38 U/L (14-60)'],['CA 19-9','12 U/mL (<37)']],
 ask:'Which statement about her condition is most accurate?',
 c:[
  ['It is caused by PTEN mutation with hamartomas, macrocephaly and trichilemmomas', 'This is Cowden syndrome.'],
  ['It is a mismatch repair defect with few polyps', 'This is Lynch syndrome.'],
  ['It is caused by APC mutation with thousands of adenomas', 'This is FAP.'],
  ['It is an autosomal dominant syndrome of hamartomatous polyps from STK11 mutation, with increased risk of several cancers', 'Correct. Peutz-Jeghers syndrome (autosomal dominant, STK11/LKB1) causes hamartomatous polyps throughout the GI tract (especially the small bowel), with a characteristic tree-like smooth muscle core, and mucocutaneous hyperpigmentation of the lips, mouth, hands and genitalia. Polyps can cause intussusception and bleeding. There is a raised risk of colorectal, breast, pancreatic, stomach, small bowel and ovarian/testicular cancers.'],
  ['It is caused by SMAD4 mutation with juvenile polyps in the colon', 'This is juvenile polyposis.'],
  ['It is a sporadic inflammatory polyp with no cancer risk', 'This is inherited with cancer risk.']
 ], a:3,
 k:'Peutz-Jeghers: AD STK11; hamartomatous small-bowel polyps (arborizing smooth muscle), mucocutaneous pigmentation; intussusception; ↑ colorectal, breast, pancreas, gonadal cancers.'
},
{
 id:'gi98', s:'Gastrointestinal', d:'Microbiology',
 q:'A cruise ship carrying 2,340 passengers and 980 crew members departs on a 7-day voyage. On the third day, the ship\'s physician reports that 214 passengers and 38 crew members have developed illness within a 36-hour window. The typical patient describes abrupt onset of nausea followed by forceful vomiting, watery non-bloody diarrhea, diffuse abdominal cramps, myalgias and a low-grade fever. Most people recover within 48 hours without specific therapy, although several elderly passengers require intravenous fluids for orthostatic dizziness. The outbreak began among passengers who ate at a single buffet station where a crew member had worked while recovering from similar symptoms two days earlier. Alcohol-based hand sanitizer dispensers were installed at every dining entrance and were used heavily throughout the voyage. Environmental swabs collected from stair railings, elevator buttons and cabin bathroom surfaces are positive 4 days after cleaning with a quaternary ammonium product. Stool specimens from 12 affected passengers are tested; all 12 are positive for the same agent by reverse transcriptase polymerase chain reaction, and bacterial culture and ova and parasite examination are negative in each. Volunteer challenge data cited by the investigating public health team indicate that as few as 18 viral particles can cause infection, and that the agent remains viable on dry surfaces for 1 to 2 weeks and tolerates chlorine concentrations used in routine water treatment. Attack rates are highest among passengers sharing cabins with an index case.',
 labs:[['Hemoglobin','15.1 g/dL (13.5-17.5)'],['Leukocyte count','8,200/mm3 (4,500-11,000)'],['Sodium','131 mEq/L (135-145)'],['Potassium','3.2 mEq/L (3.5-5.0)'],['Chloride','97 mEq/L (98-107)'],['Bicarbonate','20 mEq/L (22-28)'],['Urea nitrogen','26 mg/dL (7-18)'],['Creatinine','1.3 mg/dL (0.6-1.2)'],['Stool leukocytes','Negative'],['Stool culture','No pathogens isolated']],
 ask:'Which statement about the virus is most accurate?',
 c:[
  ['It is a segmented double-stranded RNA virus mainly affecting young children', 'This describes rotavirus.'],
  ['It is a DNA virus that remains latent', 'Norovirus is an RNA virus without latency.'],
  ['It is a nonenveloped, single-stranded positive-sense RNA virus that resists alcohol, so handwashing with soap and bleach cleaning are needed', 'Correct. Norovirus (Caliciviridae) is the most common cause of acute gastroenteritis outbreaks in adults: cruise ships, nursing homes, restaurants. It is nonenveloped, very infectious at low doses, stable on surfaces and relatively resistant to alcohol sanitizers; soap and water and chlorine bleach are more effective. Illness lasts 1–3 days. Immunity is short-lived and strains vary.'],
  ['It causes bloody diarrhea with hemolytic uremic syndrome', 'This describes Shiga toxin-producing E. coli.'],
  ['It is an enveloped virus easily killed by alcohol gels', 'Norovirus is nonenveloped and resists alcohol.'],
  ['It is a bacterium producing a heat-stable toxin', 'This would be a bacterial cause, and RT-PCR found a virus.']
 ], a:2,
 k:'Norovirus: nonenveloped +ssRNA (Calicivirus); outbreaks (cruise ships, nursing homes); low infectious dose, surface-stable, alcohol-resistant → soap and bleach; 1–3 days.'
},
{
 id:'gi99', s:'Gastrointestinal', d:'Histology',
 q:'In an immunology laboratory, investigators study how orally administered antigens reach the mucosal immune system. Adult mice are gavaged with a harmless soluble protein covalently linked to a fluorescent label, and segments of duodenum, jejunum, terminal ileum and colon are harvested 1 hour later for confocal microscopy. Fluorescence in the terminal ileum is concentrated not in ordinary absorptive enterocytes but in a population of flattened epithelial cells that sit in the epithelium directly over large lymphoid aggregates spanning the mucosa and submucosa, where the overlying villi are blunted and goblet cells are sparse. On electron microscopy these cells have short irregular microfolds rather than a dense brush border of microvilli, a thin glycocalyx, and a deep basolateral invagination forming a pocket packed with lymphocytes, dendritic cells and occasional macrophages. Vesicles containing labeled protein are seen crossing the cell from the apical to the basolateral surface within 20 minutes of gavage. In a second experiment, mice engineered to lack this cell population through conditional deletion of a transcription factor required for their differentiation show preserved villous architecture and normal nutrient absorption, but after oral immunization with attenuated Salmonella they generate markedly less antigen-specific secretory immunoglobulin A in intestinal washes and fewer germinal centers in the lymphoid aggregates than wild-type littermates. These knockout mice also resist oral but not intraperitoneal Salmonella challenge, and comparable resistance is seen with oral Shigella and Yersinia challenge.',
 labs:[['Ileal fluorescence (wild type)','High, confined to overlying epithelium'],['Ileal fluorescence (knockout)','Low'],['Antigen-specific intestinal IgA (wild type)','1,840 ng/mL'],['Antigen-specific intestinal IgA (knockout)','210 ng/mL'],['Serum IgG response to oral antigen (knockout)','Reduced 6-fold'],['Serum IgG response to injected antigen (knockout)','Normal'],['Germinal centers per lymphoid aggregate (wild type)','4.2'],['Germinal centers per lymphoid aggregate (knockout)','0.6'],['Oral Salmonella LD50 (knockout)','20-fold higher than wild type'],['Intraperitoneal Salmonella LD50 (knockout)','Unchanged']],
 ask:'Which statement best describes these cells?',
 c:[
  ['They are enterochromaffin cells that secrete serotonin', 'These are endocrine cells.'],
  ['They are absorptive enterocytes with a brush border', 'M cells lack typical microvilli.'],
  ['They are Paneth cells that secrete defensins', 'Paneth cells are at crypt bases.'],
  ['They are plasma cells secreting IgA directly into the lumen', 'Plasma cells are in the lamina propria; IgA crosses epithelium via poly-Ig receptor.'],
  ['They are M cells over Peyer patches that transport luminal antigens to underlying immune cells', 'Correct. Peyer patches are organized lymphoid follicles in the ileum (GALT). Overlying M (microfold) cells take up antigens and microbes by transcytosis and deliver them to dendritic cells and lymphocytes, stimulating B cells to class switch to IgA (with TGF-β), which is secreted across the epithelium with secretory component. Some pathogens (Salmonella, Shigella, Yersinia, poliovirus) exploit M cells to invade.'],
  ['They are goblet cells that secrete mucus', 'Goblet cells make mucin and are not specialized antigen transporters.']
 ], a:4,
 k:'Peyer patches (ileum GALT): M cells transcytose antigens → dendritic cells/lymphocytes → IgA class switch (TGF-β); exploited by Salmonella, Shigella, Yersinia.'
},
{
 id:'gi100', s:'Gastrointestinal', d:'Pathology',
 q:'A gastroenterology teaching session compares two patients newly diagnosed with colorectal adenocarcinoma, both of whom had never been screened, in order to draw out how tumor location determines presentation. Patient A is a 68-year-old man referred by his cardiologist after 4 months of progressive fatigue, exertional dyspnea on climbing one flight and new angina; he had attributed the tiredness to age. He specifically denies any change in stool caliber, frequency or consistency, has no visible blood in the stool, no tenesmus and no crampy pain, and his bowels open once daily as they always have. He is pale with a soft systolic flow murmur, his hemoglobin is 7.6 g/dL with a mean corpuscular volume of 68 fL and a ferritin of 5 ng/mL, and a fecal immunochemical test is strongly positive. Colonoscopy shows a large, bulky, fungating, exophytic mass with a friable surface filling much of the cecum and extending to the ileocecal valve, through which the scope passes easily without resistance, and a CT shows no obstruction. Patient B is a 64-year-old woman with 3 months of crampy left lower quadrant pain relieved by passing stool, constipation alternating with loose stools, a progressive reduction in stool caliber to thin pencil-like stools, and bright red blood streaked through and mixed within the stool, with mucus; she has had two episodes of obstipation with distension that resolved spontaneously, and her hemoglobin is 12.4 g/dL with a normal mean corpuscular volume. Colonoscopy shows a circumferential, annular, ulcerated napkin-ring lesion in the sigmoid colon, through which the adult colonoscope cannot be advanced, and barium enema shows a classic apple-core stricture.',
 labs:[['Patient A hemoglobin','7.6 g/dL, MCV 68 fL'],['Patient A ferritin','5 ng/mL'],['Patient A fecal immunochemical test','strongly positive'],['Patient A bowel habit','unchanged'],['Patient A lesion','bulky exophytic cecal mass, no obstruction'],['Patient B hemoglobin','12.4 g/dL, normal MCV'],['Patient B stool caliber','progressively narrowed'],['Patient B bleeding','bright red, mixed with stool'],['Patient B lesion','annular sigmoid stricture'],['Patient B barium enema','apple-core appearance']],
 ask:'Which statement best explains the difference in presentation?',
 c:[
  ['Both patients have the same tumor biology with random symptoms', 'Location explains the patterns.'],
  ['Right-sided tumors are benign polyps without invasive potential', 'Both are malignant.'],
  ['Left-sided cancers cause no symptoms until metastasis', 'Left-sided cancers often cause obstructive symptoms.'],
  ['Right-sided cancers grow as bulky exophytic masses in a wide colon with liquid stool, causing occult bleeding; left-sided cancers form napkin-ring lesions in a narrow colon with solid stool, causing obstruction', 'Correct. Right (ascending) colon cancers are often polypoid, bleed slowly and present with iron deficiency anemia; obstruction is rare because the lumen is wide and contents are liquid. Left (descending, sigmoid) cancers are often annular ("apple core"), narrowing the lumen and causing changes in bowel habits, thin stools and visible blood. Iron deficiency anemia in an older adult needs colonoscopy.'],
  ['Patient A\'s anemia is from vitamin B12 malabsorption in the terminal ileum', 'Occult blood and iron deficiency point to bleeding.'],
  ['Right-sided cancers cause obstruction more often because the cecum is narrow', 'The cecum is wide.']
 ], a:3,
 k:'Right colon cancer: exophytic, occult bleeding → iron deficiency anemia. Left colon: annular "apple core," obstruction, pencil stools, change in bowel habits, hematochezia.'
},
{
 id:'gi101', s:'Gastrointestinal', d:'Physiology',
 q:'Three adult patients with jaundice are evaluated in the same week and their urine and serum studies are compared to teach bilirubin handling. Patient A is a 24-year-old woman with hereditary spherocytosis who presents with fatigue, scleral icterus and dark urine after a viral illness; her spleen is palpable 4 cm below the costal margin and she has a history of pigmented gallstones requiring cholecystectomy at age 19. Patient B is a 68-year-old man with 6 weeks of painless progressive jaundice, generalized pruritus, a 9-kg weight loss and new-onset diabetes; his stools have become pale and putty-colored and his urine is the color of tea. A non-tender distended gallbladder is palpable, and CT shows a 3-cm hypoattenuating mass in the pancreatic head with dilation of both the common bile duct and the pancreatic duct. Patient C is a 31-year-old man with 10 days of malaise, anorexia, nausea, right upper quadrant tenderness and jaundice 4 weeks after eating raw shellfish; his transaminases are in the thousands and IgM antibody to hepatitis A virus is positive. For each patient, serum total and direct bilirubin, urine bilirubin and urine urobilinogen are measured, and stool color is recorded. Patient A has an elevated unconjugated fraction with absent urine bilirubin and markedly increased urine urobilinogen; Patient B has a predominantly conjugated hyperbilirubinemia with strongly positive urine bilirubin, pale stools and urobilinogen that is undetectable in the urine; Patient C has a mixed picture with positive urine bilirubin and urobilinogen that is present but variable.',
 ex:[{t:'table',title:'Bilirubin studies',head:['Test','Patient A','Patient B','Patient C'],rows:[['Unconjugated bilirubin','High','Normal','High'],['Conjugated bilirubin','Normal','High','High'],['Urine bilirubin','Absent','Present','Present'],['Urine urobilinogen','High','Absent','Normal or high']]}],
 labs:[['A: total bilirubin','4.8 mg/dL (direct 0.3)'],['A: urine bilirubin','Negative'],['A: urine urobilinogen','Markedly increased'],['B: total bilirubin','16.4 mg/dL (direct 12.1)'],['B: urine bilirubin','Strongly positive'],['B: urine urobilinogen','Absent'],['B: alkaline phosphatase','642 U/L (36-120)'],['C: total bilirubin','9.2 mg/dL (direct 5.6)'],['C: ALT','2,840 U/L (10-40)'],['C: urine urobilinogen','Present']],
 ask:'Why is urine urobilinogen absent in Patient B?',
 c:[
  ['The liver cannot conjugate bilirubin', 'Conjugated bilirubin is high.'],
  ['Urobilinogen is destroyed by stomach acid', 'Urobilinogen forms in the colon.'],
  ['Excess hemolysis uses up urobilinogen', 'Hemolysis raises urobilinogen.'],
  ['Conjugated bilirubin is bound to albumin', 'Unconjugated bilirubin is albumin-bound.'],
  ['The kidneys cannot filter urobilinogen', 'There is no urobilinogen to filter.'],
  ['Bile cannot reach the intestine, so gut bacteria cannot convert bilirubin to urobilinogen', 'Correct. Bilirubin from heme breakdown is conjugated in the liver (UGT1A1), excreted into bile and converted by gut bacteria to urobilinogen; some is reabsorbed and excreted in urine, and the rest becomes stercobilin (brown stool). In obstruction, conjugated bilirubin backs up into blood and urine (dark urine), but none reaches the gut, so stools are pale and urobilinogen is absent. Hemolysis (Patient A) raises unconjugated bilirubin and urobilinogen; unconjugated bilirubin is albumin-bound and not in urine.']
 ], a:5,
 k:'Bilirubin: conjugated in liver → bile → gut bacteria → urobilinogen (some in urine) → stercobilin. Obstruction: ↑conjugated, urine bilirubin, pale stool, no urobilinogen. Hemolysis: ↑unconjugated, ↑urobilinogen.'
},
{
 id:'gi102', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 7-month-old boy is brought to the clinic because of recurrent vomiting, poor feeding, sweating and lethargy. He was born at term after an uncomplicated pregnancy and thrived while exclusively breastfed, tracking along the 50th percentile for weight. One month ago his parents began offering pureed fruits, apple juice and a sweetened cereal. Within 20 to 40 minutes of these foods he becomes pale, clammy and limp, vomits once or twice, and then recovers over an hour; he has no symptoms after breast milk or after plain rice cereal and vegetables. He has now dropped to the 15th percentile for weight. His parents noticed he turns his head away from sweet foods. Temperature is 36.8 C, pulse is 142/min, respirations are 34/min, and blood pressure is 82/48 mm Hg. He is irritable, with mild scleral icterus and a liver edge palpable 4 cm below the right costal margin. There is no splenomegaly, cataract or dysmorphism, and his neurologic examination is normal between episodes. In the clinic he is given 120 mL of apple juice under observation; 30 minutes later he becomes pale, sweaty and difficult to rouse. A point-of-care glucose is 38 mg/dL, and blood is drawn before dextrose is given. Urinalysis shows a positive reducing substance test with a negative glucose oxidase dipstick. Newborn screening, including for galactosemia, was normal. Molecular testing later confirms biallelic pathogenic variants in the gene encoding the aldolase isoform expressed in liver, kidney and small intestine.',
 labs:[['Glucose (symptomatic)','38 mg/dL (70-100)'],['Serum phosphate','1.8 mg/dL (4.5-6.5 infant)'],['Uric acid','9.4 mg/dL (2-5.5 child)'],['Lactate','4.6 mmol/L (0.5-2.2)'],['Serum bicarbonate','17 mEq/L (22-28)'],['ALT','168 U/L (10-40)'],['Total bilirubin','2.6 mg/dL (0.2-1.2)'],['INR','1.5 (0.9-1.1)'],['Urine reducing substances','Positive'],['Urine glucose oxidase dipstick','Negative']],
 ask:'Which mechanism best explains his hypoglycemia?',
 c:[
  ['Lack of lactase in the brush border', 'Lactase deficiency causes diarrhea, not hypoglycemia.'],
  ['Fructose-1-phosphate builds up and traps phosphate, inhibiting glycogenolysis and gluconeogenesis', 'Correct. Hereditary fructose intolerance (autosomal recessive) is aldolase B deficiency. Fructokinase converts fructose to fructose-1-phosphate, which accumulates and sequesters phosphate, lowering ATP and inhibiting glycogen phosphorylase and gluconeogenesis, causing hypoglycemia after fructose, sucrose or sorbitol. Liver and kidney damage follow. Uric acid rises from AMP breakdown. Treat by removing fructose, sucrose and sorbitol. Essential fructosuria (fructokinase deficiency) is benign.'],
  ['Glucose-6-phosphatase deficiency blocks glucose release', 'Von Gierke disease causes fasting hypoglycemia regardless of fruit.'],
  ['Excess insulin secretion after a carbohydrate meal', 'This is not linked specifically to fructose.'],
  ['Galactose-1-phosphate builds up from GALT deficiency', 'This is galactosemia, triggered by milk, not fruit.'],
  ['Fructokinase deficiency causes fructose to spill into urine', 'This is essential fructosuria, which is harmless.']
 ], a:1,
 k:'Hereditary fructose intolerance: aldolase B deficiency → fructose-1-P traps phosphate → ↓glycogenolysis/gluconeogenesis → hypoglycemia, liver failure after fruit/sucrose; ↑uric acid. Essential fructosuria = benign.'
},
{
 id:'gi103', s:'Gastrointestinal', d:'Pathology',
 q:'A 58-year-old man with alcohol-related cirrhosis is brought to the emergency department by his daughter because of 2 days of mild diffuse abdominal pain, decreased appetite and new confusion. He was discharged 5 weeks ago after a hospitalization for tense ascites treated with large-volume paracentesis, and he takes furosemide and spironolactone. He stopped drinking 6 months ago. He has not had hematemesis, melena or dysuria, and he has not started any new medications. His daughter says he has been sleeping through most of the day and was unsure of the month this morning. Temperature is 38.2 C, pulse is 104/min, respirations are 18/min, and blood pressure is 102/64 mm Hg. He is somnolent but rousable and oriented to person only. There are spider angiomas over the upper chest and palmar erythema. The abdomen is distended with shifting dullness and mild diffuse tenderness without guarding or rebound. Asterixis is present on wrist extension. There is 1+ pitting edema to the mid shins. Chest radiograph shows no infiltrate, and urinalysis shows no pyuria or bacteriuria. Diagnostic paracentesis is performed at the bedside and 60 mL of slightly cloudy straw-colored fluid is withdrawn and sent for cell count with differential, albumin, total protein, Gram stain and bedside inoculation into blood culture bottles. The ascitic fluid total protein is 1.1 g/dL and the serum-ascites albumin gradient is 1.8 g/dL. Gram stain shows no organisms.',
 labs:[['Ascitic neutrophil count','640/mm3 (<250)'],['Ascitic total nucleated cells','980/mm3'],['Ascitic total protein','1.1 g/dL'],['Serum-ascites albumin gradient','1.8 g/dL (>=1.1 = portal hypertension)'],['Albumin','2.4 g/dL (3.5-5.0)'],['Total bilirubin','3.6 mg/dL (0.2-1.2)'],['INR','1.7 (0.9-1.1)'],['Creatinine','1.5 mg/dL (0.6-1.2)'],['Sodium','128 mEq/L (135-145)'],['Ammonia','92 mcg/dL (19-60)']],
 ask:'Which statement about this complication is most accurate?',
 c:[
  ['It is usually a single-organism infection from gut bacteria translocating into low-protein ascites, diagnosed by ≥250 neutrophils/mm³', 'Correct. Spontaneous bacterial peritonitis occurs in cirrhosis with ascites, usually from gram-negative gut bacteria (E. coli, Klebsiella) translocating across the bowel wall. Low ascitic protein (<1 g/dL) means few opsonins and higher risk. Diagnosis is an ascitic neutrophil count ≥250/mm³. Treat with a third-generation cephalosporin (cefotaxime/ceftriaxone) and IV albumin to prevent kidney failure; long-term prophylaxis may be needed. It can trigger hepatic encephalopathy.'],
  ['It is caused by a perforated bowel with many organisms', 'Secondary peritonitis is polymicrobial with a surgical source.'],
  ['It is most often caused by anaerobes', 'Gram-negative aerobic gut bacteria are most common.'],
  ['The serum-ascites albumin gradient of 1.8 indicates an exudate from cancer', 'A SAAG ≥1.1 indicates portal hypertension.'],
  ['It is best treated with paracentesis alone without antibiotics', 'Antibiotics are essential.'],
  ['It requires a positive Gram stain for diagnosis', 'Gram stain is often negative.']
 ], a:0,
 k:'SBP: cirrhosis + low-protein ascites; gram-negative gut bacteria; ascitic PMN ≥250; cefotaxime/ceftriaxone + albumin; SAAG ≥1.1 = portal hypertension.'
},
{
 id:'gi104', s:'Gastrointestinal', d:'Anatomy',
 q:'Three patients with acute liver injury are compared at a morbidity conference. Patient 1 is a 66-year-old man who had an out-of-hospital cardiac arrest with 22 minutes of cardiopulmonary resuscitation and a systolic blood pressure below 70 mm Hg for an hour after return of circulation. Two days later his ALT is 3,480 U/L and AST is 4,120 U/L with an LDH of 5,600 U/L; the values fall by more than half each day over the following week as his hemodynamics normalize, and his bilirubin peaks at only 2.8 mg/dL. Patient 2 is a 30-year-old woman who ingested 25 g of acetaminophen in a suicide attempt and presents 20 hours later with vomiting, right upper quadrant tenderness, an ALT of 6,200 U/L, an INR of 3.2 and an acetaminophen level above the treatment line; she is given N-acetylcysteine. Patient 3 is a 45-year-old man with acute hepatitis B whose biopsy, obtained for an unrelated reason, shows lymphocytic inflammation and spotty hepatocyte necrosis concentrated in the parenchyma immediately surrounding the portal triads with relative sparing of the areas adjacent to the central veins. Liver biopsies from patients 1 and 2 both show coagulative necrosis of hepatocytes in a band surrounding the central vein, with preservation of the hepatocytes nearest the portal tracts, and the pathologist asks the group to explain the zonal distribution in terms of the oxygen gradient along the sinusoid and the distribution of drug-metabolizing enzymes within the lobule.',
 labs:[['Patient 1 ALT','3,480 U/L (10-40)'],['Patient 1 LDH','5,600 U/L (100-250)'],['Patient 1 total bilirubin','2.8 mg/dL (0.2-1.2)'],['Patient 2 ALT','6,200 U/L (10-40)'],['Patient 2 INR','3.2 (0.9-1.1)'],['Patient 2 acetaminophen level','Above treatment line'],['Patient 2 arterial pH','7.28 (7.35-7.45)'],['Patient 3 ALT','1,140 U/L (10-40)'],['Patient 3 HBsAg','Positive'],['Patient 3 anti-HBc IgM','Positive']],
 ask:'Which zone is most damaged in the first two patients, and why?',
 c:[
  ['All zones equally, because the liver has a dual blood supply', 'Damage is zonal in these conditions.'],
  ['Zone 3, because it is closest to the portal triad', 'Zone 3 is around the central vein.'],
  ['Zone 3 (centrilobular), because it receives the least oxygen and has the most cytochrome P450', 'Correct. Blood flows from portal triads (zone 1) toward the central vein (zone 3). Zone 3 hepatocytes get the least oxygen, so they are most vulnerable to ischemia (shock liver), and they have the highest CYP450 activity, so drugs like acetaminophen are converted there to toxic metabolites (NAPQI). Zone 1 (periportal) is affected first by viral hepatitis and ingested toxins like cocaine. Zone 2 is affected by yellow fever.'],
  ['Zone 2 (midzonal), because it has the most bile ducts', 'Zone 2 is affected by yellow fever.'],
  ['Zone 1, because it contains the most CYP450', 'CYP450 is highest in zone 3.'],
  ['Zone 1 (periportal), because it receives blood first', 'Zone 1 is better oxygenated and is hit by viral hepatitis.']
 ], a:2,
 k:'Hepatic lobule: zone 1 periportal (viral hepatitis, ingested toxins); zone 2 (yellow fever); zone 3 centrilobular (lowest O2, most CYP450: ischemia, acetaminophen, alcohol).'
},
{
 id:'gi105', s:'Gastrointestinal', d:'Microbiology',
 q:'A 32-year-old man presents with 3 weeks of gastrointestinal symptoms that began 8 days after he returned from a 5-day backpacking trip in the Rocky Mountains, during which he and two companions drank untreated water directly from a clear mountain stream and a beaver-dammed pond, having run out of purification tablets. One companion has similar symptoms. He describes marked upper abdominal bloating and distension that worsens through the day, frequent eructation with a sulfurous taste, copious foul-smelling flatus, and three to five bulky, pale, greasy stools a day that float, are difficult to flush and leave an oily film; there is no blood, mucus, tenesmus or urgency. He has had crampy periumbilical pain relieved by passing flatus, has lost 4 kg, and has become lactose intolerant since the illness began. He has had no fever at any point, no rigors, no arthralgia and no rash. On examination his temperature is 36.8°C, he appears thin with mild temporal wasting, his abdomen is distended and tympanitic with hyperactive bowel sounds and no tenderness or organomegaly, and rectal examination shows pale greasy stool negative for occult blood. Laboratory studies show no eosinophilia, a normal white cell count and C-reactive protein, a hemoglobin of 14.1 g/dL, and a 72-hour fecal fat of 16 g/day; serum immunoglobulins are normal, and tissue transglutaminase IgA is negative. A stool enzyme immunoassay for a specific protozoal antigen is positive. Direct microscopy of a fresh stool specimen shows motile, pear-shaped, bilaterally symmetric binucleate flagellated organisms 14 µm long with two large nuclei and median bodies producing the appearance of a face with two eyes, together with numerous oval, thick-walled cysts 10 µm long containing four nuclei. Duodenal biopsy shows organisms adherent to the epithelial surface with mild villous blunting and no invasion of the mucosa.',
 labs:[['Fecal fat (72 hours)','16 g/day'],['Stool antigen immunoassay','positive'],['Stool microscopy','binucleate pear-shaped flagellates and 4-nucleate cysts'],['Fecal occult blood','negative'],['Eosinophil count','normal'],['C-reactive protein','normal'],['Serum immunoglobulins','normal'],['Tissue transglutaminase IgA','negative'],['Duodenal biopsy','surface-adherent organisms, no invasion'],['Temperature','36.8°C']],
 ask:'Which statement about this organism is most accurate?',
 c:[
  ['It is an acid-fast oocyst causing severe diarrhea in AIDS', 'This describes Cryptosporidium.'],
  ['It invades the colon, causing flask-shaped ulcers and bloody diarrhea', 'This describes Entamoeba histolytica.'],
  ['It invades the liver and forms abscesses', 'This describes amebic liver abscess.'],
  ['It is a bacterium producing Shiga toxin', 'Microscopy shows a protozoan.'],
  ['It is a tapeworm causing B12 deficiency', 'This is Diphyllobothrium latum.'],
  ['It attaches to the duodenal and jejunal mucosa with a ventral sucking disk, causing malabsorption without invasion', 'Correct. Giardia lamblia (duodenalis) is a flagellated protozoan spread by cysts in untreated water (campers, daycares, travelers). Trophozoites attach to small intestinal epithelium with a ventral disk, causing fat malabsorption: bloating, flatulence and greasy, foul stools without blood or fever. People with IgA deficiency are at risk of chronic infection. Treat with metronidazole, tinidazole or nitazoxanide.']
 ], a:5,
 k:'Giardia: untreated water (campers), cysts; trophozoites with ventral disk, no invasion; fatty foul diarrhea, bloating; IgA deficiency risk; metronidazole/tinidazole/nitazoxanide.'
},
{
 id:'gi106', s:'Gastrointestinal', d:'Physiology',
 q:'A 54-year-old woman underwent distal (Billroth II) gastrectomy with gastrojejunostomy 2 months ago for a bleeding, non-healing prepyloric ulcer that had failed medical therapy and endoscopic treatment; the pylorus was resected. She has recovered from surgery but has developed a distressing cluster of post-prandial symptoms. Within 15 to 20 minutes of eating, and most reliably after sweetened foods such as fruit juice, pastries or sweetened tea, she develops crampy periumbilical pain, audible borborygmi, marked bloating and an urgent explosive watery diarrhea, together with palpitations, facial flushing, sweating, lightheadedness and a need to lie down; her heart rate during one such episode in clinic rose from 78 to 118/min and her systolic pressure fell by 22 mm Hg, with symptoms abating over 45 minutes if she remains recumbent. Separately, on perhaps two days a week, approximately 2 hours after a carbohydrate-rich meal she becomes tremulous, sweaty, anxious and confused, with one episode of near-syncope at work; a capillary glucose measured by her daughter during such an episode was 48 mg/dL, and the symptoms resolved promptly with orange juice. She has had no fever, melena, dysphagia, jaundice or weight gain, though she has lost 6 kg since surgery and now avoids eating before leaving the house. On examination she is thin with a well-healed midline scar, a soft non-tender abdomen and normal bowel sounds. Upper endoscopy shows a widely patent gastrojejunal anastomosis with no ulcer, stricture, bezoar or afferent loop obstruction, and a gastric emptying study shows accelerated emptying with 78% of the solid meal leaving the stomach within 30 minutes. An oral glucose provocation test reproduces both the early and the late symptoms with a corresponding rise and then fall in plasma glucose and a delayed, exaggerated insulin peak.',
 labs:[['Gastric emptying at 30 min','78% of solid meal'],['Capillary glucose during late episode','48 mg/dL'],['Heart rate during early episode','118/min (from 78)'],['Systolic pressure fall','22 mm Hg'],['Hematocrit rise after meal','present'],['Endoscopy','patent anastomosis, no ulcer or obstruction'],['Weight change','−6 kg since surgery'],['Glucose provocation','reproduces early and late symptoms'],['Insulin peak','delayed and exaggerated'],['Pylorus','resected at surgery']],
 ask:'Which mechanism best explains her early symptoms after eating?',
 c:[
  ['Anastomotic leak with peritonitis', 'This causes fever and acute abdomen soon after surgery.'],
  ['Bacterial overgrowth in an afferent loop', 'Afferent loop syndrome causes pain relieved by bilious vomiting.'],
  ['Vitamin B12 deficiency from loss of parietal cells', 'This causes anemia and neuropathy years later.'],
  ['Rapid entry of hyperosmolar food into the small bowel draws fluid into the lumen and releases vasoactive gut hormones', 'Correct. Dumping syndrome follows gastric surgery that removes the pyloric barrier. Early dumping (15–30 minutes): hyperosmolar chyme rapidly enters the jejunum, drawing fluid into the bowel (cramps, diarrhea, bloating), reducing plasma volume and releasing vasoactive peptides (tachycardia, flushing, lightheadedness). Late dumping (1–3 hours): rapid glucose absorption triggers an exaggerated insulin surge, causing reactive hypoglycemia. Treat with small, frequent meals low in simple sugars, separating liquids from solids.'],
  ['Bile reflux into the remaining stomach', 'Bile reflux gastritis causes burning pain and bilious vomiting.'],
  ['An exaggerated insulin surge causing low glucose', 'This explains late dumping, not early symptoms.']
 ], a:3,
 k:'Dumping syndrome: early (15–30 min) = hyperosmolar chyme → fluid shift + vasoactive peptides; late (1–3 h) = insulin surge → hypoglycemia; small, frequent, low-sugar meals.'
},
{
 id:'gi107', s:'Gastrointestinal', d:'Pathology',
 q:'A 63-year-old man with cirrhosis from chronic hepatitis B has had right upper quadrant pain, early satiety and 7 kg of weight loss over 3 months. He previously had stable compensated cirrhosis but now has new ascites. Ultrasound shows a 6-cm liver mass. Multiphase CT shows the mass enhances brightly in the arterial phase and becomes darker than surrounding liver in the delayed venous phase (washout). The portal vein contains tumor thrombus.',
 labs:[['Alpha-fetoprotein','1,850 ng/mL'],['Albumin','2.9 g/dL'],['Bilirubin','2.1 mg/dL']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is hepatocellular carcinoma, which can be diagnosed by typical imaging in a cirrhotic liver without biopsy', 'Correct. HCC arises mainly in cirrhosis (hepatitis B, hepatitis C, alcohol, MASLD, hemochromatosis); hepatitis B can cause it even without cirrhosis, and aflatoxin is another risk. It is supplied by the hepatic artery, so it enhances in the arterial phase with venous washout; in cirrhosis this pattern is diagnostic. AFP is often high. It tends to invade the portal or hepatic veins. Patients with cirrhosis are screened with ultrasound (± AFP) every 6 months.'],
  ['It is cholangiocarcinoma, best diagnosed by AFP', 'Cholangiocarcinoma has normal AFP and different imaging.'],
  ['It is a metastasis, the most common liver tumor in noncirrhotic livers', 'Metastases are common, but this pattern in cirrhosis with high AFP indicates HCC.'],
  ['It is a hemangioma, which needs no treatment', 'Hemangiomas show peripheral nodular enhancement and normal AFP.'],
  ['It is a hepatic adenoma linked to oral contraceptives', 'Adenomas occur in young women without cirrhosis.'],
  ['It is focal nodular hyperplasia with a central scar', 'FNH is benign and occurs in noncirrhotic livers.']
 ], a:0,
 k:'HCC: cirrhosis (HBV, HCV, alcohol, MASLD), HBV even without cirrhosis, aflatoxin; arterial enhancement + washout; ↑AFP; portal vein invasion; screen cirrhosis with US every 6 months.'
},
{
 id:'gp103', s:'General principles', d:'Pathology',
 q:'In an inflammation experiment, investigators inject different mediators into the skin of volunteers and record the main effect of each within 30 minutes. Mediator 1 causes immediate itching and a wheal from venular leak. Mediator 2 causes pain and vascular leak and is broken down by ACE. Mediator 3 strongly attracts neutrophils. Mediator 4 causes fever when given systemically and raises acute-phase proteins.',
 ex:[{t:'table',title:'Main effects observed',head:['Mediator','Effect'],rows:[['1','Itch, wheal, venular permeability'],['2','Pain, permeability; degraded by ACE'],['3','Neutrophil chemotaxis'],['4','Fever, acute-phase response']]}],
 ask:'Which set of mediators best matches 1, 2, 3 and 4?',
 c:[
  ['Bradykinin, histamine, IL-6, leukotriene B4', 'The first two and last two are swapped.'],
  ['Leukotriene B4, bradykinin, histamine, IL-1', 'Histamine is not a main neutrophil chemoattractant.'],
  ['Histamine, bradykinin, leukotriene B4, IL-6', 'Correct. Histamine (mast cells) causes arteriolar dilation and venular permeability (wheal, itch). Bradykinin causes pain and permeability and is degraded by ACE (explaining ACE-inhibitor angioedema and cough). Neutrophil chemoattractants include LTB4, C5a, IL-8 and bacterial peptides. IL-1, IL-6 and TNF-α cause fever and acute-phase protein production (CRP, fibrinogen).'],
  ['Prostaglandin E2, serotonin, C3b, IL-10', 'C3b is an opsonin; IL-10 is anti-inflammatory.'],
  ['Histamine, leukotriene C4, IL-8, TGF-β', 'LTC4 causes bronchoconstriction; TGF-β is anti-inflammatory.'],
  ['Serotonin, prostacyclin, C5a, IL-4', 'Prostacyclin is not degraded by ACE; IL-4 does not cause fever.']
 ], a:2,
 k:'Inflammatory mediators: histamine (permeability, itch), bradykinin (pain, permeability; ACE breaks down), chemotaxis (LTB4, C5a, IL-8), fever/acute phase (IL-1, IL-6, TNF-α).'
},
{
 id:'gp104', s:'General principles', d:'Microbiology',
 q:'A laboratory tests two antibiotics against a bloodstream isolate of Pseudomonas aeruginosa. For drug 1, an aminoglycoside, the minimum inhibitory concentration is 2 µg/mL and the minimum bactericidal concentration is 2 µg/mL; killing curves show that raising the concentration to eight times the minimum inhibitory concentration kills bacteria much faster, and regrowth is delayed for several hours after the drug is removed. For drug 2, a beta-lactam, raising the concentration above four times the minimum inhibitory concentration does not speed killing further, and bacteria regrow promptly once the drug falls below the minimum inhibitory concentration.',
 ask:'Which dosing strategy best fits these results?',
 c:[
  ['Give both as a single large daily dose', 'The beta-lactam would spend too much of the interval below the MIC, allowing regrowth.'],
  ['Choose drug 2 alone, since its minimum bactericidal concentration is lower', 'The data give no minimum bactericidal concentration for drug 2, and the comparison does not establish superiority.'],
  ['Give both drugs as frequent small doses to keep levels just above the minimum inhibitory concentration', 'That wastes the concentration-dependent killing of the aminoglycoside and raises its toxicity risk.'],
  ['Give drug 1 as a continuous infusion at twice the minimum inhibitory concentration', 'Continuous low-level aminoglycoside exposure maximizes toxicity while giving up peak-dependent killing.'],
  ['Give drug 1 as a high once-daily dose and drug 2 as frequent doses or a prolonged infusion', 'Aminoglycosides show concentration-dependent killing and a long post-antibiotic effect, so efficacy tracks the peak-to-MIC ratio and once-daily dosing both works and limits toxicity. Beta-lactams kill in a time-dependent way with little post-antibiotic effect against gram-negative rods, so efficacy tracks the time above the MIC, favoring frequent or extended infusions.'],
  ['Alternate the two drugs on different days to prevent resistance', 'Alternating days leaves intervals with no active drug and is not a recognized strategy.']
 ], a:4,
 k:'Aminoglycosides kill in a concentration-dependent way with a long post-antibiotic effect (once-daily dosing, peak/MIC), while beta-lactams are time-dependent (frequent dosing or extended infusion, time above MIC).'
},
{
 id:'gp105', s:'General principles', d:'Pharmacology',
 q:'Two patients treated with related antifungal agents are compared. The first is a 45-year-old woman with four culture-confirmed episodes of Candida albicans vulvovaginitis in the past year, treated this time with oral fluconazole 150 mg repeated on days 1, 4 and 7 followed by weekly suppression. She also takes simvastatin 40 mg daily for hyperlipidemia, which she has tolerated for 3 years without symptoms. Ten days after starting the antifungal she develops diffuse aching and tenderness in both thighs and shoulders with difficulty rising from a chair and dark-colored urine; her creatine kinase is 4,820 U/L, her creatinine has risen from 0.8 to 1.3 mg/dL, and urinalysis shows blood on dipstick with no red cells on microscopy. Her thyroid function is normal and she has taken no new exercise, alcohol or other medication. The second is a 58-year-old man with acute myeloid leukemia and prolonged neutropenia who develops invasive pulmonary aspergillosis with a halo sign on CT and a positive serum galactomannan, treated with intravenous and then oral voriconazole. Three days into therapy he reports that colors appear abnormally bright and objects have a shimmering yellow-green tinge, worst in the 30 minutes after each dose, with formal testing showing altered color discrimination and photopsia but a normal fundus; 2 weeks later he develops a painful erythematous eruption on the face, neck and dorsal hands after sitting near a sunny window, and his voriconazole trough is 6.2 mcg/mL.',
 labs:[['Patient 1 creatine kinase','4,820 U/L (30-200)'],['Patient 1 creatinine','1.3 mg/dL (0.6-1.2), baseline 0.8'],['Patient 1 urinalysis','Blood on dipstick, no red cells'],['Patient 1 TSH','1.9 microU/mL (0.4-4.0)'],['Patient 2 serum galactomannan','Positive (index 1.8)'],['Patient 2 chest CT','Halo sign, right upper lobe'],['Patient 2 color discrimination','Impaired'],['Patient 2 fundoscopic examination','Normal'],['Patient 2 voriconazole trough','6.2 mcg/mL (1-5.5)'],['Patient 2 absolute neutrophil count','180/mm3 (1,800-7,000)']],
 ask:'Which mechanism explains how these antifungal drugs work?',
 c:[
  ['They inhibit β-glucan synthesis', 'This describes echinocandins.'],
  ['They inhibit fungal cytochrome P450 14α-demethylase, blocking conversion of lanosterol to ergosterol', 'Correct. Azoles (fluconazole, itraconazole, voriconazole, posaconazole, ketoconazole) inhibit fungal 14α-demethylase, so ergosterol is not made. They also inhibit human CYP enzymes (especially CYP3A4), raising levels of drugs like statins (myopathy), warfarin and calcineurin inhibitors. Voriconazole is first line for invasive aspergillosis and causes visual disturbances, photosensitivity and hepatotoxicity. Fluconazole treats Candida and cryptococcal meningitis maintenance.'],
  ['They inhibit squalene epoxidase', 'This describes terbinafine.'],
  ['They bind ergosterol and form pores', 'This describes amphotericin B and nystatin.'],
  ['They interfere with microtubule function', 'This describes griseofulvin.'],
  ['They are converted to 5-fluorouracil', 'This describes flucytosine.']
 ], a:1,
 k:'Azoles: inhibit fungal 14α-demethylase (lanosterol → ergosterol); inhibit human CYP3A4 (statin myopathy, warfarin); voriconazole: aspergillosis, visual changes, photosensitivity.'
},
{
 id:'gp106', s:'General principles', d:'Histology',
 q:'Researchers study transport inside the long axons of cultured sensory neurons. They label mitochondria and synaptic vesicle precursors with fluorescent markers and track their movement. Vesicles and mitochondria move from the cell body toward the axon terminal at up to 1 µm per second along microtubules, and endocytosed material and damaged mitochondria move from the terminal back toward the cell body. A drug that prevents microtubule polymerization stops both directions of movement. A mutation that disables one motor protein stops only movement toward the terminal, while a mutation in a second motor protein stops movement toward the cell body; neurons with the second mutation also fail to deliver a virus applied at the terminal to the nucleus.',
 ask:'Which statement best describes these motor proteins?',
 c:[
  ['Dynein moves cargo toward the terminal, and kinesin moves cargo toward the cell body', 'The directions are reversed.'],
  ['Both motors move along intermediate filaments such as neurofilaments', 'Motor proteins move along microtubules or actin, not intermediate filaments.'],
  ['Kinesin and dynein both move cargo toward the cell body at different speeds', 'The mutations showed one motor per direction.'],
  ['Transport depends on diffusion, and the motors only anchor organelles', 'Active, directed transport at 1 µm/s is far faster than diffusion along an axon.'],
  ['Both motors move along actin filaments, which the drug depolymerized', 'The drug prevented microtubule polymerization.'],
  ['Kinesin moves cargo toward the plus ends of microtubules (anterograde, toward the terminal); dynein moves cargo toward the minus ends (retrograde, toward the cell body), the route used by viruses such as rabies and herpes simplex and by tetanus toxin', 'Correct. Axonal microtubules have plus ends pointing toward the terminal. Kinesins carry vesicles, organelles and proteins anterograde; cytoplasmic dynein carries endosomes, growth factor signals, old organelles and some pathogens retrograde. Microtubule drugs (vincristine, colchicine, taxanes) disrupt transport, explaining peripheral neuropathy. Dynein also drives ciliary and flagellar beating (defective in primary ciliary dyskinesia), while myosin moves along actin filaments.'],
  ['Myosin moves cargo toward the terminal, and kinesin moves cargo toward the cell body', 'Myosin uses actin, and kinesin moves mainly toward the terminal.']
 ], a:5,
 k:'Axonal transport on microtubules: kinesin anterograde (+ end, to terminal); dynein retrograde (− end; rabies, HSV, tetanus toxin); vincristine/taxanes disrupt → neuropathy; myosin on actin.'
},
{
 id:'gp107', s:'General principles', d:'Pathology',
 q:'A pathology conference compares lung biopsies from two patients with granulomatous disease. Patient A is a 34-year-old man who emigrated 8 months ago from a country with a tuberculosis incidence of 240 per 100,000 and has 3 months of productive cough, drenching night sweats, a 9-kg weight loss and intermittent hemoptysis; his chest CT shows an upper lobe cavity with surrounding tree-in-bud nodularity and mediastinal adenopathy, his interferon-gamma release assay is positive, and sputum acid-fast smear is positive with cultures growing Mycobacterium tuberculosis. His transbronchial biopsy shows rounded nodules with central amorphous, granular, eosinophilic necrosis resembling soft cheese, rimmed by plump epithelioid macrophages with abundant pink cytoplasm, multinucleate giant cells with peripherally arranged nuclei, and a cuff of lymphocytes, with acid-fast bacilli demonstrated on Ziehl-Neelsen staining within the necrotic zone. Patient B is a 41-year-old woman with 4 months of dry cough and dyspnea, bilateral symmetric hilar and right paratracheal lymphadenopathy on chest radiograph, anterior uveitis diagnosed by an ophthalmologist, an elevated serum angiotensin-converting enzyme level and a calcium of 10.9 mg/dL; her biopsy shows compact, well-circumscribed aggregates of epithelioid macrophages and multinucleate giant cells containing stellate inclusions, with a sparse surrounding lymphocytic rim and no central necrosis whatever, and stains and cultures for mycobacteria and fungi are negative. The discussant notes that both lesions are built from the same cellular machinery and asks which cytokine axis drives macrophage transformation into epithelioid and giant cells and which cytokine maintains the structure, pointing out that patients given tumor necrosis factor antagonists may reactivate latent tuberculosis.',
 labs:[['Patient A interferon-gamma release assay','Positive'],['Patient A sputum acid-fast smear','Positive'],['Patient A culture','M. tuberculosis'],['Patient A biopsy','Central caseous necrosis, AFB present'],['Patient B hilar nodes','Bilateral, symmetric'],['Patient B serum ACE','Elevated'],['Patient B calcium','10.9 mg/dL (8.5-10.2)'],['Patient B biopsy','Compact non-necrotizing granulomas'],['Patient B stains and cultures','Negative for mycobacteria and fungi'],['Both biopsies','Epithelioid macrophages and giant cells']],
 ask:'Which signaling pathway is most important for forming these lesions?',
 c:[
  ['Th1 cells release interferon-γ, which activates macrophages to become epithelioid cells and giant cells; macrophages release TNF-α to maintain the granuloma', 'Correct. Granulomatous inflammation is a type of chronic inflammation driven by Th1 cells. Macrophages present antigen and release IL-12, which drives Th1 differentiation; Th1 cells release IFN-γ, activating macrophages into epithelioid cells that fuse into giant cells. TNF-α keeps granulomas intact, which is why TNF inhibitors can reactivate latent TB. Caseating granulomas suggest TB or fungi; noncaseating suggest sarcoidosis, Crohn disease or foreign bodies.'],
  ['Neutrophils release proteases that form abscesses', 'This describes acute suppurative inflammation.'],
  ['Immune complexes deposit and activate complement', 'This is type III hypersensitivity.'],
  ['Complement C5a recruits neutrophils', 'This drives acute inflammation.'],
  ['Th2 cells release IL-4 and IL-5 to recruit eosinophils', 'This describes allergic and parasitic responses.'],
  ['IgE binding to mast cells releases histamine', 'This is type I hypersensitivity.']
 ], a:0,
 k:'Granulomas: IL-12 → Th1 → IFN-γ → epithelioid macrophages/giant cells; TNF-α maintains (anti-TNF reactivates TB). Caseating: TB, fungi; noncaseating: sarcoidosis, Crohn, foreign body.'
},
{
 id:'gp108', s:'General principles', d:'Pharmacology',
 q:'A 61-year-old woman is in the intensive care unit on the eighth postoperative day after emergency laparotomy with small bowel resection and anastomosis for a perforated obstruction. She has a right internal jugular central venous catheter in place for 9 days, has received total parenteral nutrition since surgery, and has completed 7 days of piperacillin-tazobactam for intra-abdominal contamination. She develops a temperature of 38.8 C with rigors and a leukocyte count of 17,400/mm3 without an identifiable new source: her chest radiograph is clear, her urine culture is negative, her abdominal CT shows no collection or anastomotic leak, and her wound is clean. Two sets of blood cultures drawn 1 hour apart grow budding yeast that do not form germ tubes in serum at 3 hours and are identified by mass spectrometry as Candida glabrata; susceptibility testing shows a fluconazole minimum inhibitory concentration of 32 mcg/mL in the resistant range with a voriconazole MIC also elevated by cross-resistance. Dilated funduscopic examination shows no chorioretinitis and transesophageal echocardiography shows no vegetation. She is started on an intravenous antifungal given once daily as a 1-hour infusion, and her catheter is removed with the tip growing the same organism. During the first two infusions she develops facial and truncal flushing with warmth and mild pruritus beginning about 20 minutes into the infusion, without urticaria, wheeze, angioedema or hypotension and with a normal tryptase; the reaction does not recur when the infusion time is extended to 2 hours, consistent with a non-IgE-mediated histamine-release phenomenon rather than true anaphylaxis.',
 labs:[['Blood cultures','Budding yeast, germ tube negative'],['Species identification','Candida glabrata'],['Fluconazole MIC','32 mcg/mL (resistant)'],['Voriconazole MIC','Elevated (cross-resistance)'],['Catheter tip culture','Same organism'],['Funduscopic examination','No chorioretinitis'],['Transesophageal echocardiography','No vegetation'],['Tryptase during flushing','Normal'],['Reaction with 2-hour infusion','Absent'],['Leukocyte count','17,400/mm3 (4,500-11,000)']],
 ask:'Which mechanism best explains this drug\'s antifungal effect?',
 c:[
  ['It disrupts fungal microtubules', 'This describes griseofulvin.'],
  ['It inhibits squalene epoxidase', 'This describes terbinafine.'],
  ['It inhibits fungal DNA and RNA synthesis after conversion to 5-FU', 'This describes flucytosine.'],
  ['It inhibits 14α-demethylase in ergosterol synthesis', 'This describes azoles.'],
  ['It inhibits synthesis of β-(1,3)-D-glucan in the fungal cell wall', 'Correct. Echinocandins (caspofungin, micafungin, anidulafungin) inhibit β-glucan synthase, weakening the fungal cell wall. They are first-line for candidemia (including fluconazole-resistant species like C. glabrata) and are also used for invasive aspergillosis. They are given IV, have few drug interactions, and can cause histamine-related flushing with rapid infusion. They are not used for Cryptococcus, which has little β-glucan.'],
  ['It binds ergosterol and forms membrane pores', 'This describes amphotericin B.']
 ], a:4,
 k:'Echinocandins (caspofungin, micafungin): inhibit β-glucan synthesis (cell wall); candidemia incl. C. glabrata, aspergillosis; IV; histamine-like flushing; not for Cryptococcus.'
},
{
 id:'gp109', s:'General principles', d:'Microbiology',
 q:'A 40-year-old man from southern Ohio comes to the clinic because of 3 weeks of fever to 38.6 C, a dry cough, pleuritic chest discomfort, drenching night sweats, myalgias and a 4-kg weight loss. He is an avid recreational caver and 5 weeks ago spent 2 days exploring a limestone cave system housing a large bat colony, crawling through passages heavily coated with guano; two of the four people in his party have developed similar symptoms. He is immunocompetent with a normal HIV test and no immunosuppressive medication. Temperature is 38.4 C, pulse is 96/min, respirations are 20/min, and blood pressure is 122/74 mm Hg; oxygen saturation is 94% on room air. He has scattered crackles in both mid-lung zones, no oral lesions, no hepatosplenomegaly and no skin lesions; two tender erythematous nodules are present on the shins. Chest radiograph shows bilateral patchy reticulonodular infiltrates with prominent bilateral hilar and mediastinal lymphadenopathy, and CT confirms necrotic mediastinal nodes with early calcification. Bronchoalveolar lavage fluid is divided and cultured in parallel on Sabouraud agar at 25 C and on brain-heart infusion agar with blood at 37 C. The room-temperature culture grows a slow-growing white to buff cottony mold whose lactophenol blue preparation shows septate hyphae bearing small smooth microconidia and large thick-walled macroconidia 8 to 15 micrometers across studded with prominent finger-like tubercular projections. The 37 C culture grows small, smooth, cream-colored yeast-like colonies composed of budding cells 2 to 4 micrometers in diameter. A transbronchial biopsy stained with Gomori methenamine silver shows clusters of small oval yeasts within the cytoplasm of alveolar macrophages, and urine Histoplasma antigen is positive.',
 labs:[['Culture at 25 C','Buff cottony mold, tuberculate macroconidia'],['Culture at 37 C','Small budding yeast colonies'],['Yeast size in tissue','2-4 micrometers, intracellular'],['Tissue stain','Gomori methenamine silver positive'],['Urine Histoplasma antigen','Positive'],['Chest CT','Reticulonodular infiltrates, necrotic hilar nodes'],['HIV antibody','Negative'],['Oxygen saturation','94% on room air'],['Exposure','Bat guano, cave, 5 weeks prior'],['Co-exposed contacts ill','2 of 4']],
 ask:'Which concept best explains the different growth forms?',
 c:[
  ['Budding with pseudohyphae at body temperature', 'This describes Candida, which is not a thermally dimorphic endemic fungus.'],
  ['Contamination of the sample by two species', 'Both forms are the same fungus at different temperatures.'],
  ['Thermal dimorphism: the fungus grows as a mold in the environment and as a yeast in body tissue', 'Correct. Endemic fungi (Histoplasma, Blastomyces, Coccidioides, Paracoccidioides, Sporothrix, Talaromyces) are dimorphic: "mold in the cold, yeast in the heat" (Coccidioides forms spherules in tissue). Spores from the mold form are inhaled. Histoplasma capsulatum is found in the Ohio and Mississippi river valleys in bird and bat droppings (caves) and lives inside macrophages. Treatment is itraconazole, or amphotericin B for severe disease.'],
  ['Spore formation under stress like Bacillus', 'Bacterial endospores are a different process.'],
  ['Hyphal invasion of blood vessels', 'This describes Aspergillus and Mucor in tissue.'],
  ['Antigenic variation of surface proteins', 'This allows immune evasion, not form change.']
 ], a:2,
 k:'Dimorphic fungi: mold at 25°C (environment), yeast at 37°C (tissue; Coccidioides = spherules). Histoplasma: Ohio/Mississippi valleys, bird/bat droppings, intracellular in macrophages.'
},
{
 id:'gp110', s:'General principles', d:'Physiology',
 q:'A 48-year-old man experiencing homelessness is found at 6 AM lying against a building wall after a night during which the temperature fell to -8 C with freezing rain; his clothing is soaked through and he is wearing canvas shoes. He is confused, slurring his words and unable to give a coherent history, repeatedly saying he is hot and having removed his jacket, a phenomenon the paramedics recognize as paradoxical undressing. He is not shivering at all, although a shopkeeper who saw him at 2 AM reported that he was shaking violently then. His core esophageal temperature is 30.0 C. Pulse is 44/min, respirations are 10/min, and blood pressure is 88/50 mm Hg. He has generalized muscular rigidity with hyporeflexia and mydriasis. The distal three fingers of the right hand and the great toes bilaterally are waxy white, hard and insensate with no capillary refill, and do not blanch under pressure. His glucose is 78 mg/dL and his ethanol level, while present at 110 mg/dL, is judged insufficient alone to explain his findings; his thyroid-stimulating hormone and cortisol are normal, excluding myxedema coma and adrenal crisis. The ECG shows sinus bradycardia at 44/min with a prolonged PR interval and a distinct positive deflection at the J point. Arterial blood gas analysis shows a pH of 7.29 with a PaO2 of 82 mm Hg, and the measured oxyhemoglobin dissociation curve is shifted to the left, so that hemoglobin releases less oxygen to tissues at any given PO2. Serial measurements over 4 hours of passive external rewarming alone raise his core temperature by only 0.4 C per hour.',
 labs:[['Core temperature','30.0 C (36.5-37.5)'],['Shivering','Absent (present earlier in the night)'],['Pulse','44/min'],['ECG','Sinus bradycardia, long PR, J-point deflection'],['Glucose','78 mg/dL (70-100)'],['Ethanol','110 mg/dL'],['TSH and cortisol','Normal'],['Arterial pH','7.29 (7.35-7.45)'],['Oxyhemoglobin dissociation curve','Shifted left'],['Rewarming rate, passive external','0.4 C/hour']],
 ask:'Which statement best explains his lack of shivering?',
 c:[
  ['Shivering is prevented by vasodilation', 'Vasoconstriction, not dilation, occurs early.'],
  ['Shivering is blocked by high catecholamines', 'Catecholamines increase heat production.'],
  ['His hypothalamic set point has been raised', 'A raised set point is fever.'],
  ['Below about 32°C, the body\'s heat-producing responses, including shivering, start to fail', 'Correct. In mild hypothermia (32–35°C) the body shivers and vasoconstricts. In moderate (28–32°C) and severe (<28°C) hypothermia, shivering stops, metabolism slows, and patients develop confusion, bradycardia, arrhythmias (risk of ventricular fibrillation) and Osborn (J) waves. Rewarming is passive for mild cases and active (warm fluids, warm air, extracorporeal) for severe ones. Frostbite causes ice crystal formation and vascular injury; rewarm rapidly in warm water.'],
  ['He has increased thyroid hormone release', 'Thyroid hormone would raise heat production.'],
  ['His muscles are paralyzed by a toxin', 'There is no history of a toxin.']
 ], a:3,
 k:'Hypothermia: mild 32–35°C (shivering), moderate/severe <32°C (no shivering, bradycardia, Osborn J waves, VF risk); active rewarming; frostbite: rapid warm-water rewarming.'
},
{
 id:'gp111', s:'General principles', d:'Pharmacology',
 q:'A 45-year-old man who had a kidney transplant 3 months ago has fever, cough and diarrhea. Blood PCR shows a high viral load of a herpesvirus that causes owl\'s eye inclusions. He is started on an IV drug that is first phosphorylated by a viral kinase (UL97). Two weeks later his white count has fallen. Another clinic patient was treated with a related drug for shingles, which is first phosphorylated by viral thymidine kinase.',
 labs:[['WBC','1,900/mm³'],['Neutrophils','900/mm³'],['Creatinine','1.4 mg/dL']],
 ask:'Which statement best compares the two drugs?',
 c:[
  ['Ganciclovir needs thymidine kinase; acyclovir needs UL97', 'The kinases are reversed.'],
  ['Ganciclovir (activated by UL97 kinase) causes bone marrow suppression; acyclovir (activated by thymidine kinase) can cause crystal nephropathy', 'Correct. Both are guanosine analogs that, once phosphorylated, inhibit viral DNA polymerase and act as chain terminators. Acyclovir/valacyclovir need HSV/VZV thymidine kinase; resistance usually comes from TK mutations, and high IV doses can cause crystalline nephropathy (hydrate well). Ganciclovir/valganciclovir need CMV UL97 kinase and cause leukopenia, neutropenia and thrombocytopenia. Foscarnet and cidofovir do not need viral kinase activation and are used for resistant cases.'],
  ['Both drugs block viral uncoating', 'This describes amantadine.'],
  ['Ganciclovir does not need any phosphorylation', 'This describes foscarnet and cidofovir.'],
  ['Both drugs inhibit viral neuraminidase', 'This describes oseltamivir.'],
  ['Acyclovir causes bone marrow suppression more than ganciclovir', 'Ganciclovir is much more marrow toxic.']
 ], a:1,
 k:'Acyclovir (HSV/VZV TK) → crystal nephropathy; ganciclovir (CMV UL97) → myelosuppression; both guanosine analogs inhibit viral DNA polymerase; foscarnet/cidofovir need no viral kinase.'
},
{
 id:'gp112', s:'General principles', d:'Histology',
 q:'In a cell biology lab, students examine electron micrographs of intestinal epithelium. Near the apical surface they see a band where adjacent membranes appear fused, preventing passage of dyes between cells. Below this is a belt of actin linked to cadherins. Further down are button-like plaques with intermediate filaments. At the base, cells attach to the basement membrane with similar plaques that bind integrins. Elsewhere, tiny channels connect the cytoplasm of neighboring cells.',
 ask:'Which junction is responsible for preventing passage of dyes between cells?',
 c:[
  ['Desmosomes made of desmogleins and keratin', 'Desmosomes give strong adhesion, not a seal.'],
  ['Adherens junctions made of E-cadherin and actin', 'These provide adhesion, not a seal.'],
  ['Focal adhesions with actin and integrins', 'These anchor cells to the matrix.'],
  ['Hemidesmosomes made of integrins', 'These anchor cells to the basement membrane.'],
  ['Gap junctions made of connexins', 'Gap junctions allow passage of small molecules between cells.'],
  ['Tight junctions (zonula occludens), made of claudins and occludins', 'Correct. Tight junctions near the apical surface seal the paracellular space and maintain polarity; they are made of claudins and occludins (targeted by Clostridium perfringens enterotoxin). Adherens junctions (zonula adherens) link cadherins to actin; loss of E-cadherin promotes metastasis. Desmosomes (macula adherens) link cadherins (desmogleins) to keratin (pemphigus target). Hemidesmosomes link integrins to the basement membrane (bullous pemphigoid target). Gap junctions (connexins) allow small molecules to pass between cells.']
 ], a:5,
 k:'Cell junctions: tight (claudins/occludins, seal), adherens (E-cadherin-actin), desmosomes (desmoglein-keratin, pemphigus), hemidesmosomes (integrins, pemphigoid), gap (connexins).'
},
{
 id:'gp113', s:'General principles', d:'Pathology',
 q:'A 45-year-old woman has a surgical incision on her abdomen that was closed with sutures. A pathologist examines biopsies of the healing wound at several times. On day 3, the wound has neutrophils replaced by macrophages and early granulation tissue. By day 5, granulation tissue fills the wound with many new capillaries and fibroblasts. By week 4, there is dense collagen with few cells. At 3 months, the scar is stronger but only about 70–80% as strong as normal skin.',
 ask:'Which growth factor most strongly stimulates the new capillaries seen on day 5?',
 c:[
  ['Vascular endothelial growth factor (VEGF)', 'Correct. Angiogenesis in granulation tissue is driven mainly by VEGF (and FGF-2), released by macrophages and hypoxic cells. TGF-β drives fibroblast migration, collagen synthesis and fibrosis; PDGF recruits and activates fibroblasts and smooth muscle cells; EGF stimulates epithelial growth; metalloproteinases (zinc-dependent) remodel collagen from type III to type I. Healing needs vitamin C (collagen hydroxylation), zinc and adequate oxygen.'],
  ['Erythropoietin', 'EPO stimulates red cell production.'],
  ['Epidermal growth factor', 'EGF mainly stimulates epithelial cells.'],
  ['Tumor necrosis factor-α', 'TNF drives inflammation, not mainly angiogenesis.'],
  ['Interleukin-10', 'IL-10 is anti-inflammatory.'],
  ['TGF-β', 'TGF-β mainly drives fibrosis and collagen deposition.']
 ], a:0,
 k:'Wound healing: VEGF/FGF (angiogenesis), TGF-β (fibrosis, collagen), PDGF (fibroblasts), EGF (epithelium), MMPs (type III → type I collagen remodeling; zinc); scar ~70–80% strength by 3 months.'
},
{
 id:'gp114', s:'General principles', d:'Pharmacology',
 q:'A 71-year-old woman with severe chronic obstructive pulmonary disease on triple inhaled therapy and home oxygen comes to the clinic in late January, during a documented community outbreak of influenza A(H3N2), because of 24 hours of fever to 38.9 C, diffuse myalgias, severe frontal headache, dry cough, sore throat and profound fatigue that began abruptly while she was watching television. She did not receive this season\'s influenza vaccine. Two grandchildren with similar illness visited 3 days ago. Temperature is 38.7 C, pulse is 104/min, respirations are 24/min, and blood pressure is 128/76 mm Hg; oxygen saturation is 90% on her usual 2 L of oxygen, down from her baseline of 94%. She has scattered expiratory wheezes with a prolonged expiratory phase and no focal consolidation, and her chest radiograph shows hyperinflation without infiltrate. A nasopharyngeal swab tested by reverse transcriptase polymerase chain reaction is positive for influenza A and negative for influenza B, SARS-CoV-2 and respiratory syncytial virus. Because she is within 48 hours of symptom onset and is at high risk for complications, she is started on an oral agent 75 mg twice daily for 5 days, with a dose check against her creatinine clearance of 54 mL/min. Her physician explains that the drug is a sialic acid analogue that binds the active site of a viral surface glycoprotein that normally cleaves terminal sialic acid residues from host cell glycoconjugates and from the virion\'s own glycoproteins, so that newly assembled virions remain tethered to the infected cell surface and to one another and cannot be released to infect neighboring cells.',
 labs:[['Nasopharyngeal PCR','Influenza A positive'],['Influenza B / SARS-CoV-2 / RSV','Negative'],['Time from symptom onset','24 hours'],['Oxygen saturation','90% on 2 L (baseline 94%)'],['Chest radiograph','Hyperinflation, no infiltrate'],['Creatinine clearance','54 mL/min'],['Influenza vaccination this season','Not received'],['Temperature','38.7 C'],['Leukocyte count','6,800/mm3 (4,500-11,000)'],['Household contacts ill','2 grandchildren']],
 ask:'Which viral protein does this drug inhibit?',
 c:[
  ['M2 ion channel', 'This is the target of amantadine.'],
  ['Neuraminidase', 'Correct. Oseltamivir (oral) and zanamivir (inhaled) inhibit influenza A and B neuraminidase, which cleaves sialic acid so new virions can leave the cell. They work best within 48 hours of symptoms but are recommended for hospitalized and high-risk patients regardless of timing. Baloxavir inhibits the cap-dependent endonuclease. Amantadine and rimantadine (M2 ion channel inhibitors) are no longer used because of widespread resistance.'],
  ['Cap-dependent endonuclease', 'This is the target of baloxavir.'],
  ['RNA-dependent RNA polymerase', 'This is targeted by favipiravir and remdesivir in other viruses.'],
  ['Hemagglutinin', 'Hemagglutinin binds sialic acid for entry; no approved drug targets it here.'],
  ['Reverse transcriptase', 'This is an HIV target.']
 ], a:1,
 k:'Oseltamivir/zanamivir: neuraminidase inhibitors (block virion release); best <48 h but give to high-risk/hospitalized. Baloxavir: cap-dependent endonuclease. Amantadine: M2 (resistance).'
},
{
 id:'hm81', s:'Heme & onc', d:'Pathology',
 q:'A 46-year-old man is evaluated for 4 months of fatigue, cough, itchy rash, numb feet and shortness of breath on exertion. He has not traveled outside the country, takes no medications, has no asthma and has no pets. Pulse is 102/min. Crackles are heard at both lung bases, and there is a soft holosystolic murmur at the apex. The spleen is palpable. Echocardiography shows thickening of the left ventricular apex with an apical thrombus and restricted filling. Stool examinations for ova and parasites and Strongyloides serology are negative on several occasions. Bone marrow biopsy shows increased eosinophils with increased mast cells. Molecular testing of blood finds a fusion gene created by an interstitial deletion on chromosome 4q12, producing a constitutively active tyrosine kinase.',
 labs:[['Leukocyte count','28,000/µL'],['Absolute eosinophil count','16,400/µL'],['Hemoglobin','11.9 g/dL'],['Platelets','148,000/µL'],['Serum tryptase','Elevated'],['Serum vitamin B12','Markedly elevated'],['Troponin I','Elevated'],['BCR-ABL1','Not detected']],
 ask:'Which treatment targets the cause of his disease?',
 c:[
  ['Ruxolitinib, a JAK1/2 inhibitor', 'JAK inhibitors are used in JAK2-driven neoplasms such as myelofibrosis and polycythemia vera.'],
  ['Midostaurin for KIT D816V systemic mastocytosis', 'Tryptase can rise in PDGFRA disease, but the fusion gene points to imatinib-responsive disease; KIT D816V is usually imatinib resistant.'],
  ['All-trans retinoic acid', 'ATRA targets PML-RARA in acute promyelocytic leukemia.'],
  ['Imatinib, which inhibits the FIP1L1-PDGFRA tyrosine kinase', 'Correct. Persistent eosinophilia over 1,500/µL with organ damage and no secondary cause (parasites, drugs, allergy, other cancers) is hypereosinophilic syndrome. The myeloid neoplasm with FIP1L1-PDGFRA fusion (4q12 deletion), mostly in men, often has high tryptase and B12 and responds dramatically to low-dose imatinib. Eosinophil granule proteins (major basic protein, eosinophil cationic protein) damage the endocardium, causing Loeffler endocarditis, mural thrombi and restrictive cardiomyopathy, as well as lung, skin and nerve injury.'],
  ['Mepolizumab, an anti-IL-5 antibody, alone', 'Anti-IL-5 therapy helps some idiopathic cases but does not target the PDGFRA fusion kinase.'],
  ['Hydroxyurea, which inhibits ribonucleotide reductase', 'Hydroxyurea can lower counts but does not target the cause.'],
  ['Ivermectin for Strongyloides infection', 'Repeated testing for Strongyloides is negative, and a clonal fusion gene is present.']
 ], a:3,
 k:'Hypereosinophilic syndrome: eosinophils >1,500 with organ damage (Loeffler endocarditis, restrictive CM, thrombi, lung, skin, nerves); FIP1L1-PDGFRA (4q12) → imatinib. Exclude Strongyloides.'
},
{
 id:'hm82', s:'Heme & onc', d:'Biochemistry',
 q:'A 15-year-old boy with beta-thalassemia major diagnosed at 8 months of age has received packed red cell transfusions every 3 to 4 weeks for his entire life to maintain a pre-transfusion hemoglobin above 9 g/dL, amounting to an estimated cumulative load well above 200 mL/kg of red cells. He was started on an oral iron-removing medication at age 6 but admits that he takes it perhaps twice a week because it upsets his stomach and he dislikes the taste, and he has missed several monitoring visits. Over the past year he has become increasingly tired, with reduced exercise tolerance at school. His parents are concerned that he has not grown in 2 years and has no signs of puberty. Three months ago he was found to have new-onset diabetes mellitus requiring insulin, and he has noticed that his skin, especially on the face and forearms, has taken on a bronze-gray hue. He denies chest pain but has had episodes of palpitations and two brief syncopal events while playing. On examination he is short for age with Tanner stage 1 genitalia, a firm liver edge palpable 4 cm below the costal margin, generalized hyperpigmentation and no stigmata of chronic liver disease. His cardiac examination reveals an irregularly irregular pulse during one episode captured on telemetry as atrial fibrillation. Cardiac MRI with T2* mapping shows a myocardial T2* of 11 ms, consistent with moderate cardiac iron loading, with a left ventricular ejection fraction of 48% and mild left ventricular dilation. Liver MRI estimates a hepatic iron concentration of 14 mg/g dry weight, and endocrine testing shows hypogonadotropic hypogonadism and a low IGF-1.',
 labs:[['Ferritin','4,860 ng/mL'],['Transferrin saturation','96%'],['Cardiac T2*','11 ms (normal >20)'],['Left ventricular ejection fraction','48%'],['Hepatic iron concentration','14 mg/g dry weight'],['Hemoglobin A1c','8.4%'],['LH/FSH','low'],['Testosterone','low'],['IGF-1','low for age'],['ALT','84 U/L']],
 ask:'Which treatment approach is most appropriate for his iron overload?',
 c:[
  ['Increasing dietary iron restriction alone', 'Diet is a minor source compared with transfusions.'],
  ['Erythropoietin injections', 'This would not remove iron.'],
  ['Iron chelation therapy, such as deferoxamine, deferasirox or deferiprone', 'Correct. Each unit of transfused blood adds about 200–250 mg of iron, which the body cannot excrete. Iron overload damages the heart (cardiomyopathy, arrhythmias, the main cause of death), liver, pancreas (diabetes) and pituitary (hypogonadism). Chelators bind iron for excretion: deferoxamine (subcutaneous or IV; also used for acute iron poisoning), deferasirox and deferiprone (oral; deferiprone can cause agranulocytosis). Phlebotomy is not possible in transfusion-dependent anemia.'],
  ['Vitamin C supplements', 'Vitamin C increases iron absorption and toxicity.'],
  ['Stopping transfusions', 'He depends on transfusions to survive.'],
  ['Regular phlebotomy', 'He is anemic and needs transfusions; phlebotomy is used in hemochromatosis.']
 ], a:2,
 k:'Transfusional iron overload: heart (main cause of death), liver, pancreas, pituitary; chelation with deferoxamine, deferasirox, deferiprone (agranulocytosis).'
},
{
 id:'hm83', s:'Heme & onc', d:'Pathology',
 q:'A 68-year-old man comes for a routine annual physical examination and has no complaints. Laboratory studies ordered as part of his visit show a total serum protein of 8.9 g/dL with an albumin of 4.1 g/dL, prompting further evaluation. On careful review of systems he denies bone pain, back pain, fractures, fatigue beyond what he attributes to his age, weight loss, night sweats, recurrent sinopulmonary or urinary infections, paresthesias, carpal tunnel symptoms, easy bruising, orthostatic lightheadedness, foamy urine or peripheral edema. He takes atorvastatin and lisinopril, has never been transfused, has no family history of hematologic malignancy, and has no history of radiation or benzene exposure. On examination his vital signs are normal, there is no pallor, no macroglossia, no periorbital purpura, no hepatosplenomegaly, no lymphadenopathy and no bone tenderness over the skull, sternum, ribs, spine or pelvis; the neurologic examination including vibration and position sense is normal. Serum protein electrophoresis shows a discrete, narrow-based spike in the gamma region quantified at 1.4 g/dL, and immunofixation identifies it as IgG with kappa light chain restriction; the uninvolved immunoglobulins IgA and IgM are within normal limits. Serum free light chain assay shows an elevated kappa with a kappa-to-lambda ratio of 2.4. A 24-hour urine collection contains 60 mg of total protein with no detectable monoclonal light chain by urine immunofixation. A skeletal survey and low-dose whole-body CT show no lytic lesions, osteopenia or fractures, and a bone marrow aspirate and biopsy show 6% clonal plasma cells with normal trilineage hematopoiesis and no amyloid on Congo red staining.',
 labs:[['Total protein','8.9 g/dL'],['Albumin','4.1 g/dL'],['M protein','1.4 g/dL IgG kappa'],['Kappa/lambda ratio','2.4'],['Marrow plasma cells','6%'],['Hemoglobin','14.2 g/dL'],['Calcium','9.5 mg/dL'],['Creatinine','1.0 mg/dL'],['Skeletal survey','no lytic lesions'],['Congo red','negative']],
 ask:'Which is the most appropriate management?',
 c:[
  ['Repeat testing only if he develops symptoms', 'Periodic monitoring is recommended.'],
  ['Start bisphosphonates for lytic lesions', 'There are no lytic lesions.'],
  ['Begin plasmapheresis', 'There is no hyperviscosity.'],
  ['Monitor periodically with blood tests, since about 1% per year progress to myeloma or a related disorder', 'Correct. Monoclonal gammopathy of undetermined significance (MGUS): M protein <3 g/dL, clonal marrow plasma cells <10%, and no CRAB features (hypercalcemia, renal insufficiency, anemia, bone lesions) or other myeloma-defining events. It is common in older adults and progresses to multiple myeloma or related conditions at about 1% per year. It is monitored, not treated.'],
  ['Start chemotherapy for multiple myeloma', 'He lacks CRAB features and has <10% plasma cells.'],
  ['Perform autologous stem cell transplant', 'This is for multiple myeloma.']
 ], a:3,
 k:'MGUS: M protein <3 g/dL, plasma cells <10%, no CRAB; ~1%/year progression to myeloma; monitor, no treatment.'
},
{
 id:'hm84', s:'Heme & onc', d:'Physiology',
 q:'A 66-year-old man is given an IV drug for an acute ischemic stroke 2 hours after symptom onset. The drug converts an inactive plasma protein into an active enzyme that breaks down fibrin. A physiology class discusses the normal system that limits clot growth and dissolves clots, and its natural inhibitors.',
 ex:[{t:'table',title:'Fibrinolytic system',head:['Component','Role'],rows:[['Plasminogen','Inactive precursor'],['tPA (endothelium)','Converts plasminogen → plasmin, mainly on fibrin'],['Plasmin','Cleaves fibrin → fibrin degradation products, D-dimer'],['PAI-1','Inhibits tPA'],['α2-antiplasmin','Inhibits free plasmin']]}],
 ask:'Which product of the system is measured to detect breakdown of cross-linked fibrin?',
 c:[
  ['Prothrombin fragment, formed by plasmin', 'This reflects thrombin generation.'],
  ['Thrombomodulin, cleaved from fibrin', 'Thrombomodulin activates protein C on endothelium.'],
  ['Fibrinogen, which rises during fibrinolysis', 'Fibrinogen falls with consumption.'],
  ['Factor XIII, released from platelets', 'Factor XIIIa cross-links fibrin; it is not a breakdown product.'],
  ['D-dimer, formed when plasmin cleaves cross-linked fibrin', 'Correct. Tissue plasminogen activator (alteplase, tenecteplase) converts plasminogen to plasmin, which digests fibrin. Cleaving fibrin that has been cross-linked by factor XIIIa produces D-dimer, a sensitive marker of clot formation and breakdown (DVT, PE, DIC), with high sensitivity but low specificity. Fibrinolysis is regulated by PAI-1 and α2-antiplasmin. Tranexamic acid and aminocaproic acid block plasminogen activation.'],
  ['Antithrombin, released by plasmin', 'Antithrombin inhibits thrombin and factor Xa.']
 ], a:4,
 k:'Fibrinolysis: tPA converts plasminogen → plasmin → cleaves cross-linked fibrin → D-dimer; inhibited by PAI-1, α2-antiplasmin; TXA blocks plasminogen activation.'
},
{
 id:'hm85', s:'Heme & onc', d:'Pathology',
 q:'A 3-year-old boy is brought to a pediatric clinic because of a tender lump on the left side of his head that his mother first noticed 6 weeks ago and that has slowly enlarged. He has also had persistent foul-smelling discharge from both ears for 4 months, treated repeatedly with topical and oral antibiotics for presumed otitis externa and media without lasting improvement, and tympanostomy tubes placed 2 months ago did not resolve it. For the past 3 months he has had a greasy, scaly, yellow-brown rash on the scalp and behind the ears that was diagnosed as seborrheic dermatitis, together with a similar eruption in the inguinal folds and axillae that has not responded to antifungal or barrier creams; in places the rash has small petechiae and crusted erosions. Over the past 2 months his parents report that he drinks constantly, carries a bottle everywhere, has begun wetting the bed after a year of dryness, and passes large volumes of pale urine. He has lost weight and his growth has crossed two percentile lines. On examination there is a 3 cm firm, tender swelling over the left parietal bone with a palpable rim and a soft center, bilateral otorrhea with granulation tissue in both canals, the described seborrheic and petechial rash, hepatomegaly 3 cm below the costal margin, and cervical lymphadenopathy. Skull radiographs show several sharply marginated, punched-out lytic lesions of the calvarium with beveled edges and no sclerotic rim. Biopsy of the parietal lesion shows sheets of large mononuclear cells with abundant eosinophilic cytoplasm and reniform, longitudinally grooved \'coffee bean\' nuclei, admixed with numerous eosinophils, lymphocytes and scattered multinucleated giant cells. Electron microscopy of the lesional cells shows rod-shaped cytoplasmic organelles with a central striated core and a terminal bulbous dilation resembling a tennis racket.',
 ex:[{t:'table',title:'Immunohistochemistry',head:['Marker','Result'],rows:[['CD1a','Positive'],['S-100','Positive'],['Langerin (CD207)','Positive'],['BRAF V600E','Positive']]}],
 labs:[['Serum sodium','151 mEq/L'],['Serum osmolality','308 mOsm/kg'],['Urine osmolality','98 mOsm/kg'],['Response to desmopressin','urine osmolality rises to 560'],['Skull radiographs','punched-out lytic lesions, beveled edges'],['Biopsy immunostains','CD1a+, S-100+, langerin+'],['Electron microscopy','Birbeck granules'],['Hemoglobin','9.8 g/dL'],['Platelets','118,000/mm³'],['BRAF V600E','positive']],
 ask:'Which cell type has proliferated?',
 c:[
  ['Plasma cells', 'Myeloma causes lytic lesions in older adults with M protein.'],
  ['Osteoclasts', 'Osteoclasts are not CD1a+ or langerin+.'],
  ['Neuroblastoma cells', 'Neuroblastoma is a small round blue cell tumor with high catecholamines.'],
  ['Hemophagocytic macrophages', 'HLH involves activated macrophages eating blood cells.'],
  ['Mast cells', 'Mast cells are CD117+ and tryptase+.'],
  ['Langerhans cells, a type of dendritic antigen-presenting cell', 'Correct. Langerhans cell histiocytosis is a clonal proliferation of Langerhans cells (CD1a+, S-100+, langerin+) with Birbeck granules (tennis-racket shaped on EM), often with BRAF V600E. Presentations range from single lytic bone lesions (eosinophilic granuloma) to multisystem disease with skull lesions, diabetes insipidus (pituitary involvement), exophthalmos and skin rash. It is treated as a myeloid neoplasm.']
 ], a:5,
 k:'Langerhans cell histiocytosis: CD1a+, S-100+, langerin+, Birbeck granules, BRAF V600E; lytic skull lesions, DI, rash, otitis; eosinophilic granuloma.'
},
{
 id:'hm86', s:'Heme & onc', d:'Pharmacology',
 q:'A 28-year-old woman, gravida 3 para 3, has a spontaneous vaginal delivery of a 4,100 g infant at 40 weeks after a labor augmented with oxytocin that included a second stage of 3 hours. The placenta delivers spontaneously and appears intact. Within 10 minutes of delivery she has brisk, continuous vaginal bleeding, and the estimated blood loss reaches 900 mL by 20 minutes and 1,400 mL by 40 minutes. On examination the uterine fundus is palpated above the umbilicus and feels soft and boggy, firming only transiently with vigorous bimanual massage before relaxing again. Careful inspection with adequate lighting and retraction shows no cervical or vaginal laceration and no hematoma, manual exploration of the uterine cavity finds no retained placental fragments and confirms an intact uterus, and the placenta is re-examined and found complete. She receives continued fundal massage, a second intravenous oxytocin infusion, intramuscular methylergonovine and rectal misoprostol, with only partial response. Her vital signs show a heart rate of 122/min and a blood pressure of 94/58 mm Hg, and two units of packed red cells are ordered. She has no personal or family history of venous thromboembolism, no thrombophilia, no seizure disorder and no renal impairment, and she is not on hormonal therapy. Within 3 hours of delivery the obstetric team administers an intravenous agent that reduces mortality from bleeding in postpartum hemorrhage when given early, and that is also used for heavy menstrual bleeding, dental extraction in hemophilia and major trauma, because it prevents the enzymatic breakdown of formed clot rather than promoting coagulation.',
 labs:[['Estimated blood loss','1,400 mL'],['Heart rate','122/min'],['Blood pressure','94/58 mm Hg'],['Hemoglobin','7.6 g/dL (11.8 antepartum)'],['Platelets','186,000/mm³'],['Fibrinogen','240 mg/dL'],['INR','1.2'],['aPTT','31 s'],['D-dimer','elevated'],['Uterine tone','soft, boggy']],
 ask:'Which mechanism best explains how this drug works?',
 c:[
  ['It replaces vitamin K-dependent clotting factors', 'This describes prothrombin complex concentrate.'],
  ['It releases von Willebrand factor from endothelium', 'This describes desmopressin.'],
  ['It neutralizes heparin', 'This describes protamine.'],
  ['It activates plasminogen to dissolve clots', 'This describes tPA.'],
  ['It blocks lysine-binding sites on plasminogen, preventing it from binding fibrin and being activated to plasmin', 'Correct. Tranexamic acid (and aminocaproic acid) are lysine analogs that inhibit fibrinolysis by blocking plasminogen binding to fibrin. Early use reduces death from bleeding in trauma and postpartum hemorrhage (within 3 hours). It also treats heavy menstrual bleeding and bleeding in hemophilia during dental work. Risks include thrombosis; avoid in active clotting.'],
  ['It contracts uterine smooth muscle', 'This describes oxytocin and ergot drugs.']
 ], a:4,
 k:'Tranexamic acid: lysine analog blocking plasminogen binding to fibrin → ↓fibrinolysis; postpartum hemorrhage and trauma (within 3 h), heavy menses; thrombosis risk.'
},
{
 id:'hm87', s:'Heme & onc', d:'Pathology',
 q:'A 74-year-old man with no prior bleeding history has developed large, spreading bruises on his arms and trunk over 3 weeks and a painful swelling of his right thigh after minor trauma. He has had no joint bleeding as a child or with past surgeries, including a hernia repair 5 years ago. He takes no anticoagulants or antiplatelet drugs. He was recently diagnosed with bullous pemphigoid. Platelet count is normal. A mixing study is done: his plasma is mixed 1:1 with normal plasma and the aPTT is measured immediately and after 2 hours at 37°C.',
 labs:[['PT/INR','12.8 s / 1.0'],['aPTT','78 s (normal 25–35)'],['aPTT, 1:1 mix immediately','48 s'],['aPTT, 1:1 mix after 2 h incubation','70 s'],['Factor VIII activity','3%'],['Factor IX activity','normal'],['Fibrinogen','normal'],['Lupus anticoagulant','negative']],
 ask:'Which explains his bleeding?',
 c:[
  ['Vitamin K deficiency', 'PT would be prolonged.'],
  ['Inherited hemophilia A from an F8 mutation', 'Would cause lifelong bleeding and the aPTT would correct with mixing.'],
  ['An autoantibody (inhibitor) against factor VIII, shown by an aPTT that fails to correct, especially after incubation, in a mixing study', 'Correct. Acquired hemophilia A: autoantibodies (usually IgG) against factor VIII in older adults, associated with autoimmune disease, cancer, pregnancy/postpartum, or idiopathic. Presents with extensive soft tissue and muscle bleeding (less often hemarthrosis), isolated prolonged aPTT, low factor VIII. Mixing study: factor deficiency corrects with normal plasma; an inhibitor does not (time-dependent for factor VIII inhibitors). Treat with bypassing agents (recombinant VIIa, aPCC) or recombinant porcine VIII, plus immunosuppression (steroids, rituximab).'],
  ['Disseminated intravascular coagulation', 'PT prolonged, low fibrinogen and platelets.'],
  ['Lupus anticoagulant', 'Causes clotting, not bleeding, and is negative.'],
  ['Von Willebrand disease', 'Mucosal bleeding; mixing usually corrects.']
 ], a:2,
 k:'Acquired hemophilia A: anti-factor VIII autoantibody in older adults (autoimmune, cancer, postpartum); isolated ↑aPTT that does not correct on mixing; bypassing agents + immunosuppression.'
},
{
 id:'hm88', s:'Heme & onc', d:'Behavioral science',
 q:'A 15-year-old girl with beta-thalassemia major has required packed red cell transfusions every 3 weeks since infancy and has, until this year, attended every appointment with her mother. She has always been frightened of needles, and as a small child had to be held for blood draws. Over the past 6 months she has cancelled or failed to attend four transfusion appointments, twice presenting only when she became symptomatic with a hemoglobin of 6.4 g/dL, and she has begun refusing to let the nurses use her preferred antecubital vein. At today\'s visit she is cooperative and chatty until the nurse opens the intravenous start kit on the bedside table; she then becomes quiet, pale and clammy, says the room is \'going dark\', and her heart rate falls from 88 to 52/min with a blood pressure of 86/50 mm Hg before she is laid flat with her legs raised, after which she recovers fully within 2 minutes without losing consciousness. She has had three similar near-faints during previous cannulation attempts. Speaking with her alone, she becomes tearful and says that she hates being the only one of her friends who \'has to live at the hospital\', that she is embarrassed by the bruises and marks on her arms when her class changes for physical education, and that she has started wearing long sleeves in warm weather. She says she wants the transfusions but dreads the moment of the needle for days beforehand and cannot sleep the night before. She denies sadness most of the day, anhedonia, hopelessness, self-harm or suicidal thoughts, is doing well academically, and has supportive friends. Her growth, development and adherence to oral chelation are otherwise good, and her mother asks what the team can do.',
 labs:[['Heart rate during episode','52/min'],['Blood pressure during episode','86/50 mm Hg'],['Recovery','full within 2 minutes, supine'],['Hemoglobin today','8.2 g/dL'],['Missed appointments','4 in 6 months'],['Depression screen (PHQ-9)','3 (minimal)'],['Suicidal ideation','denied'],['School performance','good'],['Ferritin','1,420 ng/mL'],['Chelation adherence','good by pill count']],
 ask:'Which approach by the care team is most appropriate?',
 c:[
  ['Give a benzodiazepine before every transfusion as the main treatment', 'Behavioral therapy is first line; sedatives are not a long-term solution.'],
  ['Discuss her concerns only with her parents', 'Adolescents should be included directly in their care.'],
  ['Have her parents hold her down for each IV', 'Restraint increases fear and damages trust.'],
  ['Acknowledge her fear, involve her in planning, use numbing cream and distraction, teach coping skills and refer for cognitive behavioral therapy with gradual exposure', 'Correct. Needle phobia (blood-injection-injury type specific phobia) can cause a vasovagal response and lead to missed care. Effective approaches include validating feelings, giving the adolescent control (choosing site, timing), topical anesthetics, distraction, applied tension techniques for fainting, and CBT with gradual exposure. Adolescent psychosocial concerns (body image, peer acceptance) should also be addressed, often with a psychologist or social worker.'],
  ['Stop transfusions until she is older', 'She depends on transfusions.'],
  ['Tell her that missing transfusions is dangerous and she must stop being afraid', 'This is dismissive and unlikely to help.']
 ], a:3,
 k:'Needle phobia (blood-injection-injury, vasovagal): validate, give control, topical anesthetic, distraction, applied tension, CBT with gradual exposure; address teen psychosocial concerns.'
},
{
 id:'hm89', s:'Heme & onc', d:'Pathology',
 q:'A 58-year-old man with a 40-pack-year smoking history is admitted to the intensive care unit with a 4-day history of fever, productive cough and pleuritic right-sided chest pain, and is found to have a dense right lower lobe consolidation with a small parapneumonic effusion and bacteremia with Streptococcus pneumoniae. He is hypotensive on admission requiring norepinephrine, with a lactate of 4.2 mmol/L, and receives ceftriaxone, azithromycin and, for his refractory shock, a stress dose of hydrocortisone; he has also had two doses of filgrastim ordered in error by a covering physician. On hospital day 2 his white blood cell count is 62,000/mm³ and the intensive care team asks the hematology service whether he has an undiagnosed leukemia. He has no history of weight loss, night sweats, bone pain or easy bruising preceding this illness, no prior abnormal counts on a complete blood count performed 8 months ago, and no family history of hematologic malignancy. On examination he is febrile and tachypneic with bronchial breath sounds at the right base; the spleen is not palpable and there is no hepatomegaly, lymphadenopathy, gum hypertrophy, leukemia cutis or sternal tenderness. The peripheral blood smear reviewed by the hematologist shows a striking predominance of mature segmented neutrophils and band forms, with occasional metamyelocytes and rare myelocytes, exhibiting prominent coarse dark azurophilic (toxic) granulation, pale blue cytoplasmic inclusions at the cell margin consistent with Döhle bodies, and numerous cytoplasmic vacuoles; there are no blasts, no Auer rods, no basophilia, no eosinophilia and no dysplastic changes, and the platelet count and red cell morphology are unremarkable.',
 labs:[['WBC','62,000/mm³'],['Differential','88% neutrophils and bands, 0% blasts'],['Basophils','0%'],['Platelets','268,000/mm³'],['Leukocyte alkaline phosphatase score','high'],['BCR-ABL1 PCR','negative'],['Smear','toxic granulation, Döhle bodies, vacuoles'],['Spleen','not palpable'],['Blood cultures','S. pneumoniae'],['Lactate','4.2 mmol/L']],
 ask:'Which finding best distinguishes this condition from chronic myeloid leukemia?',
 c:[
  ['High leukocyte alkaline phosphatase with no BCR-ABL1 fusion', 'Correct. A leukemoid reaction is a very high white count (often >50,000) from a strong reaction to infection, inflammation or some tumors. Neutrophils show toxic changes and LAP is high, without basophilia or splenomegaly, and BCR-ABL1 is negative. CML has low LAP, basophilia, splenomegaly and the BCR-ABL1 fusion (Philadelphia chromosome). The leukemoid reaction resolves when the cause is treated.'],
  ['Absence of blasts', 'Chronic-phase CML also has few blasts.'],
  ['Normal platelet count', 'Platelet counts vary in both.'],
  ['Presence of bands and metamyelocytes', 'Both conditions can show left-shifted granulocytes.'],
  ['A very high white cell count', 'Both can have very high counts.'],
  ['Elevated LDH', 'LDH is nonspecific.']
 ], a:0,
 k:'Leukemoid reaction vs CML: leukemoid has toxic granulation, high LAP, no basophilia, no BCR-ABL1; CML has low LAP, basophilia, splenomegaly, BCR-ABL1.'
},
{
 id:'im51', s:'Immunology', d:'Immunology',
 q:'A 26-year-old nurse has a tuberculin skin test as part of preplacement screening for a hospital job on a pulmonary ward. She was born in the United States, has never received BCG, and has no known exposure to tuberculosis, although she worked for 6 months in a homeless shelter during nursing school. She feels entirely well, with no cough, fever, night sweats or weight loss. Zero point one milliliter of purified protein derivative containing 5 tuberculin units is injected intradermally into the volar surface of the left forearm, raising a 6-mm wheal. Nothing is visible at 6 hours. At 48 hours, employee health measures a firm, raised, indurated area 14 mm across transverse to the long axis of the arm, surrounded by a larger zone of faint erythema that is not counted; the area is slightly itchy but not painful or blistered. A chest radiograph is normal, and she is referred for treatment of latent infection. She asks why the reaction took 2 days to appear, why her arm is firm rather than swollen and red like a bee sting, and whether this means she is infectious to the patients she cares for. Her colleague, who was born abroad and received BCG as an infant, had a 12-mm reaction last year and was told it might be a false positive, and she asks why the interpretation differs between them.',
 labs:[['Induration at 48 hours','14 mm'],['Erythema','26 mm (not measured for reading)'],['Reaction at 6 hours','None'],['Chest radiograph','Normal'],['Sputum smear','Not indicated'],['HIV antigen/antibody','Negative'],['White blood cells','6,400/mm³'],['BCG vaccination','Never received'],['Interferon-gamma release assay','Positive'],['Symptoms','None']],
 ask:'Which immune process produces the induration?',
 c:[
  ['Immune complexes deposit in vessel walls', 'This is type III hypersensitivity (Arthus).'],
  ['Sensitized CD4+ Th1 cells release cytokines that recruit and activate macrophages at the site', 'Correct. The tuberculin skin test is a type IV (delayed-type) hypersensitivity reaction. Memory Th1 cells from prior TB exposure recognize PPD presented by antigen-presenting cells and release IFN-γ and other cytokines, recruiting macrophages and lymphocytes. Induration peaks at 48–72 hours. For health care workers, ≥10 mm is positive; she needs a chest x-ray to rule out active TB and then treatment for latent infection. IGRAs avoid BCG cross-reaction.'],
  ['IgE on mast cells releases histamine within minutes', 'This is type I hypersensitivity.'],
  ['Natural killer cells kill PPD-coated cells', 'NK cells are not the main drivers of DTH.'],
  ['IgG antibodies bind PPD on skin cells and activate complement', 'This describes type II hypersensitivity.'],
  ['Neutrophils form an abscess at the injection site', 'This would indicate infection, not DTH.']
 ], a:1,
 k:'TST: type IV DTH; memory Th1 → IFN-γ → macrophage recruitment; read at 48–72 h; ≥10 mm positive for health care workers; IGRA avoids BCG cross-reaction.'
},
{
 id:'im52', s:'Immunology', d:'Immunology',
 q:'A 26-year-old man with acute myeloid leukemia in first remission needs an allogeneic stem cell transplant. HLA typing is done on him, his parents and his three siblings. The HLA genes on chromosome 6 are inherited as a block (haplotype). His mother has haplotypes a and b; his father has haplotypes c and d. The patient is a/c.',
 ex:[{t:'table',title:'HLA haplotypes',head:['Person','Haplotypes'],rows:[['Patient','a / c'],['Mother','a / b'],['Father','c / d'],['Sibling 1','a / d'],['Sibling 2','b / c'],['Sibling 3','a / c']]}],
 ask:'Which statement about donor matching is correct?',
 c:[
  ['Sibling 1 is a full match because he shares haplotype a', 'He shares only one haplotype.'],
  ['Sibling 2 is a full match because she shares haplotype c', 'She shares only one haplotype.'],
  ['Each sibling has a 50% chance of being a full match', 'The chance is 25%.'],
  ['The mother is a full match because she has haplotype a', 'Parents share only one haplotype.'],
  ['HLA genes assort independently, so siblings rarely match', 'They are linked and inherited as haplotypes.'],
  ['Sibling 3 is an HLA-identical match; each sibling has a 25% chance of matching, and parents are at most half-matched (haploidentical)', 'Correct. HLA class I (A, B, C) and II (DR, DQ, DP) genes are tightly linked on chromosome 6 and inherited as haplotypes, one from each parent. Each sibling has a 1 in 4 chance of being HLA-identical, 1 in 2 of being haploidentical and 1 in 4 of sharing no haplotype. Parents and children are haploidentical. A matched sibling is preferred to reduce graft-versus-host disease and rejection; haploidentical or unrelated donors are alternatives.']
 ], a:5,
 k:'HLA (chr 6) inherited as haplotypes: sibling 25% identical, 50% haploidentical, 25% no match; parents/children haploidentical; matched sibling preferred.'
},
{
 id:'im53', s:'Immunology', d:'Immunology',
 q:'A 61-year-old man who received an orthotopic heart transplant 7 years ago for ischemic cardiomyopathy reports 5 months of progressive fatigue and breathlessness climbing one flight of stairs, with two episodes of near-syncope while mowing the lawn. He has had no chest pain at any point, which his cardiologist attributes to the denervated graft. He had two episodes of acute cellular rejection in the first year, both treated with pulse corticosteroids, and has been maintained on tacrolimus, mycophenolate and prednisone with good adherence; his cytomegalovirus serology was donor-positive and recipient-negative and he had one episode of viremia in year 2. Examination shows a resting pulse of 96/min that rises little with exercise, jugular venous distension, an S3 and bibasilar crackles. Echocardiography shows an ejection fraction of 34%, down from 58% a year ago, with restrictive filling. Coronary angiography shows diffuse, concentric, longitudinal narrowing involving the entire length of all three vessels with pruning of distal branches rather than discrete focal plaques, and intravascular ultrasound shows circumferential intimal thickening. Endomyocardial biopsy shows no cellular rejection and C4d staining is negative. He asks whether stents or bypass surgery can fix the narrowing and what the finding means for the long-term survival of his graft.',
 labs:[['Ejection fraction','34% (was 58%)'],['Endomyocardial biopsy','No cellular rejection'],['C4d staining','Negative'],['Donor-specific antibodies','Weakly positive class II'],['Tacrolimus trough','7.8 ng/mL'],['LDL cholesterol','96 mg/dL on statin'],['CMV PCR','Not detected'],['Creatinine','1.6 mg/dL'],['Intravascular ultrasound','Circumferential intimal thickening'],['BNP','780 pg/mL']],
 ask:'Which mechanism best explains these findings?',
 c:[
  ['Hyperacute rejection', 'This occurs within minutes of reperfusion.'],
  ['Chronic rejection from ongoing immune injury to graft vessels, causing intimal smooth muscle proliferation and fibrosis', 'Correct. Chronic rejection develops over months to years from repeated T cell and antibody-mediated injury (indirect allorecognition), with cytokines driving smooth muscle proliferation in vessel walls. In hearts it causes cardiac allograft vasculopathy (diffuse concentric coronary narrowing); in kidneys, interstitial fibrosis and vascular narrowing; in lungs, bronchiolitis obliterans; in liver, vanishing bile ducts. It responds poorly to treatment.'],
  ['Typical atherosclerosis with focal plaques', 'The narrowing is diffuse and concentric.'],
  ['Cytomegalovirus myocarditis', 'This would cause inflammation, not diffuse vessel narrowing.'],
  ['Graft-versus-host disease', 'GVHD involves donor immune cells attacking host tissues.'],
  ['Acute cellular rejection', 'Acute rejection occurs earlier and shows lymphocytic infiltrates.']
 ], a:1,
 k:'Chronic rejection: months–years; vascular smooth muscle proliferation/fibrosis; heart = allograft vasculopathy, lung = bronchiolitis obliterans, kidney = fibrosis, liver = vanishing bile ducts.'
},
{
 id:'im54', s:'Immunology', d:'Immunology',
 q:'A rheumatology clinic reviews HLA typing results obtained for research consent on four patients seen the same week. Patient 1 is a 24-year-old man with 3 years of low back and buttock stiffness worst in the morning and after inactivity, relieved by exercise and NSAIDs, with reduced lumbar flexion, bilateral sacroiliac tenderness, two prior episodes of painful unilateral anterior uveitis and a normal rheumatoid factor. Patient 2 is a 50-year-old woman with 8 months of symmetric swelling of the metacarpophalangeal and proximal interphalangeal joints with 2 hours of morning stiffness, nodules over the olecranon, erosions on hand radiographs and a strongly positive anti-cyclic citrullinated peptide antibody. Patient 3 is a 19-year-old who presented 4 years ago with diabetic ketoacidosis requiring insulin, is positive for glutamic acid decarboxylase antibodies, and 2 years later developed iron deficiency and diarrhea with positive tissue transglutaminase IgA and villous atrophy on duodenal biopsy. Patient 4 is a 31-year-old man from Turkey with recurrent oral and genital ulcers and uveitis. The fellow is asked which disease associations the typing results support and how strong each association is. Patient 4 has had two negative tests for rheumatoid factor and antinuclear antibody, and a pustule formed at the site of his blood draw two days after his last visit, which the fellow is asked to interpret alongside the typing results for the other three patients.',
 ex:[{t:'table',title:'HLA results',head:['Patient','HLA allele'],rows:[['1','B27'],['2','DR4'],['3','DR3 and DQ2']]}],
 ask:'Which statement about these associations is most accurate?',
 c:[
  ['HLA-B51 is linked to celiac disease', 'B51 is linked to Behçet disease.'],
  ['HLA-DR4 is linked to ankylosing spondylitis', 'DR4 is linked to rheumatoid arthritis.'],
  ['HLA-B27 is required for diagnosing ankylosing spondylitis', 'Many people with B27 never develop the disease, and some patients lack it.'],
  ['HLA-DR3 is linked to multiple sclerosis', 'DR2 is linked to MS.'],
  ['HLA-B27 is linked to seronegative spondyloarthropathies; DR4 to rheumatoid arthritis; DR3 to type 1 diabetes and celiac disease', 'Correct. HLA-B27 (MHC class I): ankylosing spondylitis, reactive arthritis, psoriatic arthritis, IBD-associated arthritis (PAIR). DR4: rheumatoid arthritis, type 1 diabetes. DR3: type 1 diabetes, Graves disease, SLE, celiac disease. DQ2/DQ8: celiac disease. DR2 (DR15): multiple sclerosis, Goodpasture. B51: Behçet disease. HLA associations raise risk but are not diagnostic.'],
  ['HLA class I molecules present antigen to CD4+ T cells', 'Class I presents to CD8+ T cells.']
 ], a:4,
 k:'HLA: B27 (spondyloarthropathies, PAIR), DR4 (RA, T1D), DR3 (T1D, Graves, SLE, celiac), DQ2/DQ8 (celiac), DR2 (MS, Goodpasture), B51 (Behçet).'
},
{
 id:'im55', s:'Immunology', d:'Pharmacology',
 q:'A 38-year-old man who received a deceased-donor kidney transplant 4 years ago has had progressive hand tremor, headaches and hypertension requiring three agents, and his creatinine has drifted from 1.3 to 1.9 mg/dL over 18 months. A graft biopsy shows arteriolar hyalinosis with striped interstitial fibrosis and no evidence of rejection or BK nephropathy, consistent with chronic calcineurin inhibitor toxicity. Donor-specific antibodies are absent. His team plans to withdraw tacrolimus and start a monthly intravenous fusion protein that binds CD80 and CD86 on antigen-presenting cells, thereby preventing the second signal that naive T cells need; mycophenolate and low-dose prednisone will continue. Before the first infusion they review his pretransplant virology, confirming that his Epstein-Barr virus viral capsid antigen IgG was positive at the time of listing, and they counsel him that his once-monthly infusions must be given in a monitored setting. They also explain which complication this class of drug carries, why his serologic status matters so much for the decision, and what symptoms should prompt him to call the transplant office. They also review how the new drug differs from his previous regimen in its effect on the kidney, and why it must be avoided altogether in a recipient whose serology for this virus is negative.',
 labs:[['Creatinine','1.9 mg/dL'],['Estimated GFR','41 mL/min/1.73 m²'],['Tacrolimus trough','8.4 ng/mL'],['Donor-specific antibodies','Not detected'],['BK virus PCR','Not detected'],['EBV VCA IgG (pretransplant)','Positive'],['EBV DNA (blood)','Not detected'],['Urine protein-creatinine ratio','0.4'],['Graft biopsy','Arteriolar hyalinosis, striped fibrosis'],['Blood pressure','152/94 mm Hg on three agents']],
 ask:'Why does the team check his EBV status?',
 c:[
  ['The drug blocks T-cell costimulation and carries a risk of post-transplant lymphoproliferative disorder, highest in EBV-negative recipients', 'Correct. Belatacept is a CTLA-4–Ig fusion protein that binds CD80/86 (B7) on antigen-presenting cells, blocking the CD28 costimulatory signal (signal 2) needed for full T-cell activation. It avoids calcineurin inhibitor nephrotoxicity but raises the risk of post-transplant lymphoproliferative disorder (especially CNS PTLD), so it is contraindicated in EBV-seronegative patients. Abatacept is a similar drug used for rheumatoid arthritis.'],
  ['The drug depletes B cells via CD20', 'This describes rituximab.'],
  ['The drug only works in EBV-positive patients', 'Efficacy is unrelated to EBV status.'],
  ['The drug inhibits calcineurin', 'He is being switched away from calcineurin inhibitors.'],
  ['The drug activates latent EBV directly', 'The concern is loss of T-cell control of EBV-infected B cells.'],
  ['The drug blocks IL-2 receptors', 'This describes basiliximab.']
 ], a:0,
 k:'Belatacept: CTLA-4-Ig binds CD80/86 → blocks CD28 costimulation; avoids CNI nephrotoxicity; PTLD risk, contraindicated in EBV-seronegative recipients.'
},
{
 id:'mu63', s:'Multisystem', d:'Physiology',
 q:'A 10-month-old girl has had vomiting and watery diarrhea for 3 days and is drinking poorly. She weighed 9.0 kg at a visit last week and weighs 8.1 kg today. She is lethargic, her eyes are sunken, she has no tears, her mucous membranes are dry, capillary refill is 4 seconds and her anterior fontanelle is sunken. She has had one wet diaper in 12 hours.',
 labs:[['Sodium','138 mEq/L'],['Potassium','3.2 mEq/L'],['Bicarbonate','14 mEq/L'],['BUN','30 mg/dL'],['Urine specific gravity','1.030']],
 ask:'Why are infants more vulnerable to dehydration than adults?',
 c:[
  ['They have more intracellular fluid than adults', 'Infants have relatively more extracellular fluid.'],
  ['Their kidneys concentrate urine better than adults', 'Infant kidneys concentrate urine less well.'],
  ['Their thirst mechanism is absent', 'Thirst exists but they depend on caregivers to drink.'],
  ['They lose less water through the skin', 'They lose more through their larger relative surface area.'],
  ['They have lower metabolic rates', 'Infants have higher metabolic rates.'],
  ['They have a higher body water content and turnover, a larger surface area relative to weight, and depend on others for fluids', 'Correct. Infants have higher total body water (~70–75%), higher metabolic rate and fluid turnover, more insensible loss from a larger surface area, and immature renal concentrating ability; they also cannot get fluids themselves. Her 10% weight loss indicates severe dehydration (lethargy, sunken fontanelle, delayed refill). Severe dehydration needs IV isotonic boluses; mild-moderate dehydration is treated with oral rehydration solution, which uses sodium-glucose cotransport (SGLT1).']
 ], a:5,
 k:'Infants: high body water and turnover, high surface area, immature concentrating ability, depend on caregivers; 10% weight loss = severe; ORS uses SGLT1; IV boluses for severe.'
},
{
 id:'mu64', s:'Multisystem', d:'Microbiology',
 q:'A 34-year-old man from a rural county in northern New Mexico presents with 3 days of fever to 39.8°C, violent chills, severe headache, myalgia and profound weakness. Five days before the illness began he spent an afternoon clearing out a storage shed heavily infested with wood rats, sweeping accumulated nesting material and droppings, and he was bitten repeatedly by small insects around the ankles and waist; in the same week his dog carried a dead prairie dog into the yard, and he noted several dead prairie dogs at a nearby colony where the burrows had recently fallen silent. Examination shows a temperature of 39.6°C, pulse 128/min, blood pressure 92/58 mm Hg, respirations 24/min and a toxic appearance with somnolence. In the right groin there is an exquisitely tender, firm, matted mass of lymph nodes measuring 5 cm, so painful that he will not permit the hip to be flexed, with overlying erythema, warmth and surrounding edema but no fluctuance and no draining sinus. There is a small papule with a central crust on the right calf. The lungs are clear and a chest radiograph is normal. Laboratory studies show leukocytosis with a marked left shift and toxic granulation, thrombocytopenia, an elevated creatinine, a lactate of 4.2 mmol/L and prolonged coagulation times. Aspirate of the inguinal node shows numerous gram-negative coccobacilli that on Wright-Giemsa stain demonstrate prominent bipolar staining, resembling closed safety pins.',
 labs:[['Temperature','39.6°C'],['Blood pressure','92/58 mm Hg'],['Inguinal node','5 cm, exquisitely tender'],['White blood cells','24,800/mm³ with left shift'],['Platelet count','92,000/mm³'],['Lactate','4.2 mmol/L'],['International normalized ratio','1.8'],['Chest radiograph','Normal'],['Node aspirate','Bipolar-staining gram-negative coccobacilli'],['Exposure','Rodent-infested shed, dead prairie dogs']],
 ask:'Which statement about this organism is most accurate?',
 c:[
  ['It is spread by deer mice droppings and causes pulmonary edema', 'This describes hantavirus.'],
  ['It is a spirochete spread by ticks that causes a target rash', 'This is Lyme disease.'],
  ['It is spread by flea bites from rodents and causes very painful buboes, sepsis and possibly pneumonia that spreads between people', 'Correct. Yersinia pestis (plague) is spread by fleas from rodents (prairie dogs, rats) in the southwestern US. Bubonic plague causes very painful buboes; it can progress to septicemic plague (with DIC and necrosis) or secondary pneumonic plague, which spreads by respiratory droplets. Bipolar "safety pin" staining is typical. Treat with streptomycin or gentamicin (or doxycycline, fluoroquinolone); alert the lab.'],
  ['It causes painless buboes after sexual contact', 'This describes lymphogranuloma venereum.'],
  ['It is a gram-positive rod forming a black eschar', 'This describes anthrax.'],
  ['It is spread by skinning rabbits and causes an ulcer with a node', 'This is tularemia; there is no ulcer here and the exposure is rodents and fleas.']
 ], a:2,
 k:'Plague: Y. pestis, fleas from rodents (SW US prairie dogs); painful bubo, septicemic and pneumonic forms; bipolar "safety pin" rods; streptomycin/gentamicin.'
},
{
 id:'mu65', s:'Multisystem', d:'Microbiology',
 q:'A third-year medical student sticks herself in the finger with a hollow-bore needle while drawing blood from a 44-year-old man admitted with pneumonia. The source patient is known to have HIV infection with a viral load of 85,000 copies/mL, hepatitis B surface antigen negative, and hepatitis C antibody positive with detectable RNA. The student completed the hepatitis B vaccine series in childhood and her hepatitis B surface antibody titer last year was protective. She washes the site with soap and water and reports to occupational health 40 minutes after the injury. Her own baseline HIV, hepatitis B and hepatitis C tests are drawn.',
 ask:'Which is the most appropriate management?',
 c:[
  ['Give hepatitis B immune globulin and a vaccine booster, and begin antiretroviral prophylaxis', 'A documented protective surface antibody titer means neither immune globulin nor a booster is needed.'],
  ['Observe only, because the risk after a needle-stick is too low to justify treatment', 'The risk from a hollow-bore needle with a high source viral load is high enough to warrant prophylaxis.'],
  ['Give ribavirin and pegylated interferon to prevent hepatitis C', 'Prophylaxis against hepatitis C is not effective or recommended; monitoring with RNA testing is.'],
  ['Start a three-drug antiretroviral regimen as soon as possible and continue it for 4 weeks, with no hepatitis C prophylaxis but scheduled follow-up testing for hepatitis C RNA', 'Post-exposure prophylaxis for HIV should begin within hours and runs for 4 weeks, usually with tenofovir-emtricitabine plus an integrase inhibitor. No prophylaxis exists for hepatitis C; the approach is serial RNA testing so that early infection can be treated. Her documented hepatitis B immunity means no further action for hepatitis B.'],
  ['Give a single dose of antiretroviral therapy now and repeat it only if her 6-week HIV test is positive', 'A single dose does not prevent infection; a full 4-week course is required.'],
  ['Wait for the student’s baseline HIV test to return before starting any prophylaxis', 'Delaying for baseline results lowers the effectiveness of prophylaxis, which is time-critical.']
 ], a:3,
 k:'Needle-stick with HIV-positive source: start 4 weeks of three-drug antiretroviral prophylaxis within hours; no prophylaxis for hepatitis C (serial RNA testing instead), and nothing further for documented hepatitis B immunity.'
},
{
 id:'mu66', s:'Multisystem', d:'Genetics',
 q:'A genetics clinic compares three unrelated teenagers, all of whom are tall and thin with long limbs, arachnodactyly and an anterior chest wall deformity. Patient A is a 16-year-old girl with an arm span exceeding her height, pectus excavatum, scoliosis, a high-arched palate with dental crowding, and lens dislocation that on slit-lamp examination is superior and temporal with an intact zonular remnant. Echocardiography shows an aortic root diameter at the sinuses of Valsalva of 4.4 cm with mild aortic regurgitation and mitral valve prolapse. Her intellect is normal and she is in advanced mathematics. Patient B is a 16-year-old boy with pectus carinatum, a marfanoid habitus and generalized osteoporosis with a lumbar Z score of −3.1 and two vertebral compression fractures; his lens dislocation is inferior and nasal, his full-scale IQ is 62, he has a malar flush and coarse fair hair, and he suffered an extensive femoral deep vein thrombosis with pulmonary embolism at age 16 while recovering from a minor operation. His aortic root is normal. Patient C is a 15-year-old girl with velvety, markedly hyperextensible skin that can be stretched 4 cm from the forearm, a Beighton score of 8 of 9, atrophic cigarette-paper scars over both knees, easy bruising, and recurrent shoulder and patellar subluxation; her eyes and aortic root are normal. Patient B\'s plasma and urine studies show a marked abnormality of a sulfur-containing amino acid.',
 labs:[['Patient A: lens dislocation','Superior and temporal'],['Patient A: aortic root','4.4 cm'],['Patient B: lens dislocation','Inferior and nasal'],['Patient B: full-scale IQ','62'],['Patient B: plasma homocysteine','Markedly elevated'],['Patient B: plasma methionine','Elevated'],['Patient B: thrombotic event','Deep vein thrombosis at 16'],['Patient B: lumbar Z score','−3.1'],['Patient C: Beighton score','8/9'],['Patient C: eye and aorta','Normal']],
 ask:'Which treatment is most appropriate for Patient B\'s condition?',
 c:[
  ['A high-protein, high-methionine diet', 'Methionine raises homocysteine further.'],
  ['Losartan and β-blockers to slow aortic root growth', 'This is for Marfan syndrome.'],
  ['Enzyme replacement with iduronidase', 'This treats Hurler syndrome.'],
  ['Copper replacement', 'This is used in Menkes disease.'],
  ['Vitamin C supplements', 'This treats scurvy.'],
  ['Vitamin B6 (pyridoxine), with a methionine-restricted diet and betaine if needed', 'Correct. Homocystinuria (autosomal recessive, usually cystathionine β-synthase deficiency) causes high homocysteine: marfanoid body, downward (inferonasal) lens dislocation, intellectual disability, osteoporosis and thrombosis. Some patients respond to B6 (the CBS cofactor); others need a low-methionine diet, cysteine supplements and betaine (helps remethylate homocysteine). Marfan syndrome (Patient A, fibrillin-1, AD) has upward (superotemporal) lens dislocation and aortic root disease. Ehlers-Danlos (Patient C) involves collagen defects.']
 ], a:5,
 k:'Homocystinuria (CBS deficiency, AR): marfanoid, downward lens dislocation, ID, thrombosis, osteoporosis; B6, ↓methionine diet, betaine, cysteine. Marfan: upward lens, aortic root. EDS: skin/joints.'
},
{
 id:'mu67', s:'Multisystem', d:'Biochemistry',
 q:'A 52-year-old woman is evaluated for 6 months of unsteady walking and numbness in both feet. She had a sleeve gastrectomy 4 years ago and takes a zinc-containing supplement in large doses for recurrent mouth ulcers. Examination shows reduced vibration and position sense to the knees, a positive Romberg sign and brisk knee reflexes with absent ankle jerks. Hemoglobin is 9.4 g/dL with a mean corpuscular volume of 101 fL and the smear shows occasional ring sideroblasts; the white cell count is 2,800/mm³ with neutropenia. Serum vitamin B12 and methylmalonic acid, folate and vitamin E levels are normal. Magnetic resonance imaging of the cervical cord shows increased signal in the dorsal columns.',
 ask:'Which deficiency best explains these findings?',
 c:[
  ['Copper, whose absorption is blocked by excess zinc', 'Excess zinc induces enterocyte metallothionein, which binds copper and keeps it in cells that are shed, so copper absorption fails. Copper deficiency produces a myeloneuropathy that mimics subacute combined degeneration, with anemia, neutropenia and ring sideroblasts, and normal B12 studies.'],
  ['Folate, from reduced dietary intake', 'Folate is normal, and folate deficiency does not cause dorsal column disease or neutropenia.'],
  ['Thiamine, from poor intake after surgery', 'Thiamine deficiency causes a peripheral neuropathy with heart failure or Wernicke encephalopathy, not dorsal column signal change with cytopenias.'],
  ['Vitamin E, from fat malabsorption', 'Vitamin E is normal, and its deficiency causes hemolysis with spinocerebellar signs.'],
  ['Iron, from reduced gastric acid', 'Iron deficiency gives microcytosis, not macrocytosis with ring sideroblasts and neurologic signs.'],
  ['Vitamin B12, from loss of intrinsic factor', 'B12 and methylmalonic acid levels are normal here.']
 ], a:0,
 k:'High-dose zinc blocks copper absorption: copper deficiency causes a B12-like myeloneuropathy with dorsal column signs plus anemia, neutropenia and ring sideroblasts, with normal B12 and methylmalonic acid.'
},
{
 id:'ms72', s:'Musculoskeletal', d:'Histology',
 q:'In a muscle physiology laboratory, students examine high-resolution longitudinal electron micrographs of the same skeletal muscle fiber fixed at rest and again at the peak of a strong tetanic contraction, with a calibrated scale bar on each image. In the resting micrograph they identify the dense transverse Z lines, the pale region on either side of the Z line that lacks thick filaments, the dark region occupying the centre of the sarcomere, and the paler central zone within that dark region in which no overlap between thick and thin filaments is seen; in cross-section through this central zone only thick filaments are present, while cross-sections through the flanking parts of the dark region show each thick filament surrounded by six thin filaments in hexagonal array. They measure, in the resting fiber, a Z-line-to-Z-line distance of 2.6 µm, a dark central region of 1.6 µm, a pale central zone within it of 0.6 µm, and a pale region flanking each Z line of 0.5 µm. In the contracted fiber, the Z-line-to-Z-line distance has fallen to 1.9 µm, the pale region flanking the Z line has narrowed to 0.15 µm, the pale central zone has disappeared entirely, and the dark central region measures 1.6 µm, unchanged. Electron microscopy of isolated filaments confirms that neither filament type alters in length under these conditions, and that the thick filaments themselves measure 1.6 µm in both states.',
 ex:[{t:'table',title:'Band lengths (micrometers)',head:['Band','At rest','Contracted'],rows:[['Sarcomere (Z to Z)','2.5','2.0'],['A band','1.6','1.6'],['I band','0.9','0.4'],['H zone','0.5','0.0']]}],
 labs:[['Resting Z-to-Z distance','2.6 µm'],['Contracted Z-to-Z distance','1.9 µm'],['Resting dark central region','1.6 µm'],['Contracted dark central region','1.6 µm'],['Resting pale central zone','0.6 µm'],['Contracted pale central zone','Absent'],['Resting pale region at Z line','0.5 µm'],['Contracted pale region at Z line','0.15 µm'],['Isolated thick filament length','1.6 µm in both states'],['Filament length change','None']],
 ask:'Which statement best explains why the A band length did not change?',
 c:[
  ['Myosin filaments shorten during contraction', 'Filaments slide; they do not shorten.'],
  ['The A band contains only actin, which does not move', 'The A band contains myosin (and overlapping actin).'],
  ['The A band is anchored to the Z line', 'Thin filaments attach to Z lines.'],
  ['The A band equals the length of the thick myosin filaments, which do not shorten as thin filaments slide over them', 'Correct. In the sliding filament model, actin (thin) filaments slide past myosin (thick) filaments toward the M line. The A band is the length of the thick filaments and stays constant. The I band (thin filaments only) and H zone (thick filaments only) shorten, and Z lines move closer together. "HIZ shrinkage": H zone, I band and Z-to-Z distance shorten; the A band is always the same.'],
  ['Titin prevents the A band from moving', 'Titin gives elasticity but does not explain constant A band length.'],
  ['Calcium binds the A band and stabilizes it', 'Calcium binds troponin on thin filaments.']
 ], a:3,
 k:'Sliding filaments: A band (myosin length) constant; H zone, I band and Z–Z distance shorten during contraction (HIZ shrinks).'
},
{
 id:'ms73', s:'Musculoskeletal', d:'Pathology',
 q:'A 67-year-old man has had constant lower thoracic and lumbar back pain for 3 months that is worse at night and on movement and not relieved by rest, together with profound fatigue, 7 kg of weight loss and two episodes of radiographically confirmed pneumococcal pneumonia in 6 months requiring admission. He has no fever now, no night sweats and no urinary or bowel disturbance, and there is no history of trauma, malignancy or tuberculosis. Examination shows pallor, tenderness on percussion over the T11 and L1 spinous processes, no neurologic deficit in the limbs, no lymphadenopathy and no hepatosplenomegaly. Laboratory studies show a hemoglobin of 8.2 g/dL with a normal mean corpuscular volume, a markedly elevated erythrocyte sedimentation rate of 112 mm/h, a creatinine of 2.1 mg/dL with bland urine sediment, a corrected calcium of 11.6 mg/dL, an albumin of 3.0 g/dL with a total protein of 10.4 g/dL producing a wide globulin gap, and an alkaline phosphatase of 68 U/L that is squarely within the reference range. The peripheral blood film shows normochromic red cells aggregated in linear stacks resembling piles of coins, with a markedly increased background staining. Radiographs of the skull, spine, pelvis and long bones show numerous round, sharply marginated, uniformly sized lucencies that appear as if punched out of the bone, with no surrounding rim of reactive sclerosis, no periosteal new bone and no cortical expansion, together with generalized osteopenia and a wedge compression deformity of T12. A technetium-99m methylene diphosphonate bone scan performed before the radiographs was reported as showing no abnormal uptake apart from faint activity at the T12 fracture.',
 labs:[['Hemoglobin','8.2 g/dL'],['Erythrocyte sedimentation rate','112 mm/h'],['Corrected calcium','11.6 mg/dL'],['Creatinine','2.1 mg/dL'],['Total protein','10.4 g/dL'],['Albumin','3.0 g/dL'],['Alkaline phosphatase','68 U/L'],['Peripheral film','Rouleaux formation'],['Radiographs','Punched-out lucencies, no sclerosis'],['Bone scan','No abnormal uptake']],
 ask:'Which mechanism best explains the bone lesions and why the bone scan is normal?',
 c:[
  ['Tumor cells form new bone, causing sclerotic lesions', 'Myeloma lesions are lytic; prostate cancer is blastic.'],
  ['Amyloid deposits replace bone', 'Amyloid can occur but does not cause punched-out lesions.'],
  ['Myeloma cells increase RANKL and decrease osteoprotegerin and suppress osteoblasts, so bone is destroyed without new bone formation', 'Correct. Multiple myeloma causes CRAB features: hypercalcemia, renal failure, anemia and bone lesions. Myeloma cells and the marrow environment raise RANKL and IL-6, lower OPG and inhibit osteoblasts (via DKK1). Lesions are purely lytic, so bone scans (which detect osteoblast activity) are often negative; skeletal survey, CT or MRI is used instead. Bisphosphonates or denosumab reduce skeletal events.'],
  ['High osteoblast activity makes lesions bright on bone scan', 'Osteoblast activity is suppressed.'],
  ['Infection of the bone (osteomyelitis)', 'Multiple punched-out lesions with M spike indicate myeloma.'],
  ['PTHrP is the main cause of bone loss', 'Local osteoclast activation drives myeloma lesions.']
 ], a:2,
 k:'Myeloma bone disease: ↑RANKL, IL-6, ↓OPG, DKK1 suppresses osteoblasts → purely lytic punched-out lesions; bone scan often negative; use skeletal survey/CT/MRI; bisphosphonates.'
},
{
 id:'ms74', s:'Musculoskeletal', d:'Anatomy',
 q:'A 34-year-old woman who gave birth to her first child 10 weeks ago has had pain at the base of the right thumb and along the radial border of the wrist for 6 weeks. The pain is sharp, radiates proximally into the forearm and distally into the thumb, and is reliably provoked by lifting her infant under the arms with the wrists extended and thumbs abducted, by pinching, by opening jars and by wringing out a cloth; it is relieved by rest and by avoiding thumb use. She has noticed a slight swelling over the wrist and occasional creaking with thumb movement. She has no numbness or tingling in any digit, no night symptoms and no neck pain, and she has not sustained a fall or wrist injury. Examination shows localized swelling and marked tenderness over the radial styloid approximately 1 to 2 cm proximal to the thumb carpometacarpal joint, with a palpable thickening of the overlying sheath and crepitus on thumb extension; the first dorsal compartment tendons are tender along their course while the thumb carpometacarpal joint line itself is not tender and the grind test is negative. Thumb and wrist range of motion is full and strength is preserved apart from pain-limited pinch. With the thumb flexed into the palm and enclosed by the fingers in a fist, passive ulnar deviation of the wrist by the examiner reproduces sharp pain precisely over the radial styloid. Tinel and Phalen tests at the wrist are negative, sensation is intact in all digits, and radiographs of the wrist and thumb show no fracture, no scaphoid abnormality and no arthritic change at the first carpometacarpal joint.',
 labs:[['Onset','6 weeks, 10 weeks postpartum'],['Site of tenderness','Radial styloid, first dorsal compartment'],['Provoking activities','Lifting infant, pinching, wringing'],['Thumb carpometacarpal grind test','Negative'],['Ulnar deviation with thumb in fist','Reproduces pain'],['Numbness or tingling','Absent'],['Tinel and Phalen','Negative'],['Crepitus on thumb extension','Present'],['Radiographs','Normal'],['Pinch strength','Limited by pain']],
 ask:'Inflammation of the tendons of which muscles is most likely?',
 c:[
  ['Flexor carpi radialis', 'This is on the volar wrist.'],
  ['Abductor pollicis longus and extensor pollicis brevis in the first dorsal compartment', 'Correct. De Quervain tenosynovitis is inflammation of the abductor pollicis longus and extensor pollicis brevis tendons as they pass through the first dorsal compartment over the radial styloid. It is common in new parents (lifting infants) and with repetitive thumb use. The Finkelstein test (thumb in fist with ulnar deviation) reproduces pain. Treat with splinting, NSAIDs and steroid injection.'],
  ['Flexor pollicis longus', 'This causes trigger thumb when inflamed.'],
  ['Flexor digitorum superficialis and profundus', 'These flexor tendons pass through the carpal tunnel.'],
  ['Extensor carpi ulnaris', 'This is on the ulnar side.'],
  ['Extensor pollicis longus at Lister tubercle', 'This is the third compartment; it can rupture after distal radius fracture.']
 ], a:1,
 k:'De Quervain tenosynovitis: APL + EPB in first dorsal compartment; new parents, repetitive thumb use; positive Finkelstein test; splint, NSAIDs, steroid injection.'
},
{
 id:'ms75', s:'Musculoskeletal', d:'Pathology',
 q:'A 74-year-old man has had progressive deep, boring low back and bilateral hip pain for 2 months that is worse at night, wakes him from sleep and is not relieved by rest or acetaminophen. For several years he has had a weak, hesitant urinary stream, terminal dribbling and nocturia three times a night, which he attributed to his age. He has lost 6 kg and feels fatigued. Examination shows tenderness on percussion over the lower lumbar spinous processes and both sacroiliac regions with no neurologic deficit, no saddle anesthesia and intact sphincter tone; digital rectal examination shows an asymmetrically enlarged prostate with a hard, craggy, nodular right lobe and loss of the median sulcus, fixed to underlying tissue. Laboratory studies show a hemoglobin of 10.4 g/dL with a leukoerythroblastic peripheral blood film containing nucleated red cells and immature granulocytes, a calcium of 9.1 mg/dL, a normal creatinine, an alkaline phosphatase of 680 U/L with a raised bone-specific fraction and a normal gamma-glutamyl transferase, and a prostate-specific antigen of 240 ng/mL. Radiographs of the lumbar spine and pelvis show multiple ill-defined areas of increased density, including diffuse sclerosis of the L3 vertebral body producing an ivory vertebra, and patchy sclerotic foci throughout both iliac bones and the proximal femora, with no lytic lesions and no vertebral collapse. A technetium-99m methylene diphosphonate bone scan shows numerous intensely avid foci in the lumbar spine, pelvis, ribs and proximal femora. Serum protein electrophoresis shows no monoclonal protein and the skeletal survey shows no punched-out lesions.',
 labs:[['Prostate-specific antigen','240 ng/mL'],['Alkaline phosphatase','680 U/L (bone fraction raised)'],['Calcium','9.1 mg/dL'],['Hemoglobin','10.4 g/dL'],['Peripheral film','Leukoerythroblastic'],['Radiographs','Multiple sclerotic lesions, ivory vertebra'],['Lytic lesions','None'],['Bone scan','Multiple avid foci'],['Serum protein electrophoresis','No monoclonal protein'],['Digital rectal examination','Hard craggy nodular prostate']],
 ask:'Which mechanism best explains the appearance of his bone lesions?',
 c:[
  ['Paget disease of bone with high bone turnover', 'High PSA and a hard prostate indicate cancer.'],
  ['Hypercalcemia from PTHrP', 'Calcium is normal.'],
  ['Osteoporosis from aging', 'Osteoporosis causes thinning, not sclerotic lesions.'],
  ['Tumor cells activate osteoclasts, causing lytic lesions', 'His lesions are sclerotic.'],
  ['Tumor cells release factors (such as endothelin-1 and BMPs) that stimulate osteoblasts to form new bone', 'Correct. Prostate cancer metastases to bone are typically osteoblastic (sclerotic) because tumor cells secrete osteoblast-stimulating factors (endothelin-1, BMPs, PSA-related growth factors). This raises alkaline phosphatase and causes strong bone scan uptake. Spread to the lumbar spine is aided by Batson venous plexus. Other cancers causing blastic lesions include small cell lung cancer and some breast cancers; myeloma and renal cell cancer cause lytic lesions.'],
  ['Infection spreading from the prostate', 'Infection causes lytic or destructive lesions, not dense ones.']
 ], a:4,
 k:'Prostate cancer bone metastases: osteoblastic (sclerotic) via endothelin-1, BMPs; ↑ALP, hot bone scan; Batson plexus to lumbar spine. Myeloma/RCC: lytic.'
},
{
 id:'ms76', s:'Musculoskeletal', d:'Immunology',
 q:'A 63-year-old man has taken procainamide 1 g four times daily for 8 months for recurrent symptomatic ventricular tachycardia after an inferior myocardial infarction, having failed amiodarone because of thyroid dysfunction. Over the past 6 weeks he has developed symmetric pain and morning stiffness in the metacarpophalangeal and proximal interphalangeal joints of both hands, both wrists and both knees, with 40 minutes of stiffness and mild soft tissue swelling but no erosions; daily low-grade fevers to 38.1°C; marked fatigue; and for the past week sharp retrosternal chest pain that is worse lying flat and on deep inspiration and is clearly relieved by sitting forward, with a pericardial friction rub audible at the left sternal border and a small pericardial effusion on echocardiography without tamponade physiology. He has also had pleuritic left-sided chest pain with a small pleural effusion. Examination shows no malar rash, no discoid lesions, no photosensitive eruption, no oral ulcers, no alopecia, no Raynaud phenomenon and no digital ischemia. Neurologic examination is entirely normal with no seizure, psychosis or neuropathy, and urinalysis shows no proteinuria, no hematuria and no cellular casts with a normal creatinine. Serologic testing shows a strongly positive antinuclear antibody at 1:1280 in a homogeneous pattern, a strongly positive anti-histone antibody, a negative anti-double-stranded DNA antibody, a negative anti-Smith antibody, and normal C3 and C4 complement concentrations. His medication list is otherwise unchanged, and a pharmacogenetic study is performed.',
 labs:[['Drug and duration','Procainamide, 8 months'],['Antinuclear antibody','1:1280 homogeneous'],['Anti-histone antibody','Positive'],['Anti-double-stranded DNA','Negative'],['Anti-Smith antibody','Negative'],['C3 and C4','Normal'],['Urinalysis','Normal'],['Neurologic examination','Normal'],['Pericardial rub','Present'],['Skin findings','None']],
 ask:'Which factor most increases the risk of this reaction?',
 c:[
  ['HLA-B27', 'This is linked to spondyloarthropathies.'],
  ['Fast acetylator status', 'Fast acetylators have lower risk.'],
  ['Complement deficiency', 'Complement is normal here.'],
  ['Female sex and young age', 'This is typical of SLE, not drug-induced lupus.'],
  ['Slow acetylator status (N-acetyltransferase variant)', 'Correct. Drug-induced lupus is linked to procainamide, hydralazine, isoniazid, minocycline, methyldopa and TNF-α inhibitors. Slow acetylators clear procainamide and hydralazine more slowly and are at higher risk. Typical features: arthralgias, serositis, fever, positive ANA and anti-histone antibodies (>95%), with rare kidney or CNS involvement, normal complement and negative anti-dsDNA. It resolves after stopping the drug.'],
  ['CYP2D6 ultrarapid metabolism', 'This is not the key factor for these drugs.']
 ], a:4,
 k:'Drug-induced lupus: procainamide, hydralazine, isoniazid, minocycline, anti-TNF; slow acetylators; anti-histone +, anti-dsDNA −, normal complement, rare renal/CNS; resolves off drug.'
},
{
 id:'ms77', s:'Musculoskeletal', d:'Microbiology',
 q:'A 26-year-old man had an open fracture of his lower leg in a farm accident 2 days ago. The wound was contaminated with soil. He now has severe pain out of proportion to the exam, swelling and bronze-to-purple skin discoloration with blisters around the wound. Crackling is felt under the skin. He is tachycardic and hypotensive. Wound fluid Gram stain shows large gram-positive rods with few white cells. X-ray shows gas in the soft tissues.',
 labs:[['Hemoglobin','9.4 g/dL (falling)'],['Creatine kinase','14,000 U/L'],['Free hemoglobin in plasma','High']],
 ask:'Which toxin is most responsible for the tissue destruction and hemolysis?',
 c:[
  ['Toxin A and B, which glucosylate Rho GTPases', 'These are C. difficile toxins.'],
  ['Exotoxin A, which inhibits EF-2', 'This is from Pseudomonas.'],
  ['Tetanospasmin, which blocks inhibitory neurotransmitter release', 'This is tetanus toxin from C. tetani.'],
  ['Botulinum toxin, which blocks acetylcholine release', 'This causes flaccid paralysis.'],
  ['Streptolysin O, which forms membrane pores', 'This is from group A strep.'],
  ['Alpha toxin, a lecithinase (phospholipase C) that destroys cell membranes', 'Correct. Clostridium perfringens, a spore-forming anaerobic gram-positive rod in soil, causes gas gangrene (clostridial myonecrosis) in contaminated wounds. Its alpha toxin (lecithinase) breaks down membrane phospholipids, causing muscle necrosis, hemolysis and shock. Few white cells are seen because the toxin destroys them. Treatment: urgent surgical debridement, high-dose penicillin plus clindamycin (to reduce toxin production), and sometimes hyperbaric oxygen. C. perfringens also causes food poisoning from reheated meat.']
 ], a:5,
 k:'Gas gangrene: C. perfringens (soil, contaminated wounds); alpha toxin (lecithinase) → myonecrosis, hemolysis; crepitus, bronze skin; debridement, penicillin + clindamycin.'
},
{
 id:'ms78', s:'Musculoskeletal', d:'Pathology',
 q:'A 64-year-old man has a slowly enlarging, painless mass deep in his left thigh that he has noticed for a year. MRI shows a 14-cm mass within the muscle compartment with mostly fat signal but thick septa and nodular areas that do not suppress like fat. A second patient, a 45-year-old woman, has a soft, mobile, 3-cm mass under the skin of her back that has been unchanged for years.',
 ex:[{t:'table',title:'Comparison',head:['Feature','Patient 1 (thigh)','Patient 2 (back)'],rows:[['Depth','Deep, intramuscular','Subcutaneous'],['Size','14 cm','3 cm'],['MRI','Thick septa, nodules','Uniform fat'],['Genetics','MDM2 amplification','None']]}],
 ask:'Which statement about Patient 1\'s tumor is most accurate?',
 c:[
  ['It is a benign lipoma that needs no follow-up', 'Size, depth and nodular areas suggest sarcoma.'],
  ['It is a rhabdomyosarcoma, the most common sarcoma in adults', 'Rhabdomyosarcoma is the most common sarcoma in children.'],
  ['It is a liposarcoma, a malignant tumor of fat cells that is often large, deep and shows MDM2 amplification', 'Correct. Liposarcoma is one of the most common soft tissue sarcomas in adults, often in the deep thigh or retroperitoneum. Well-differentiated and dedifferentiated types have MDM2 amplification; myxoid liposarcoma has t(12;16). Lipoblasts (cells with lipid vacuoles indenting the nucleus) are characteristic. Lipomas, the most common soft tissue tumor, are small, soft, superficial and benign (Patient 2). Large, deep, growing masses need biopsy.'],
  ['It is a hemangioma', 'MRI shows fat signal, not vascular.'],
  ['It is a desmoid tumor that metastasizes widely', 'Desmoids are locally aggressive but do not metastasize.'],
  ['It is a lymphoma of the muscle', 'Lymphoma would not show fat signal.']
 ], a:2,
 k:'Liposarcoma: deep, large adult soft tissue sarcoma (thigh, retroperitoneum); MDM2 amplification; lipoblasts. Lipoma: small, soft, superficial, benign.'
},
{
 id:'ms79', s:'Musculoskeletal', d:'Anatomy',
 q:'A 2-month-old girl, the first child of her parents, is seen for a well-child visit. She was delivered by cesarean section at 39 weeks for frank breech presentation after an uncomplicated pregnancy with normal amniotic fluid volume, and her mother was treated in a harness as an infant for the same condition. She feeds and grows normally and has no other anomaly. Examination with the infant relaxed and supine on a firm surface shows asymmetry of the thigh and gluteal skin creases, with one extra deep crease on the left, and when both hips and knees are flexed to 90 degrees with the feet together on the table the left knee is visibly lower than the right. Abduction of the flexed left hip is limited to 55 degrees compared with 80 degrees on the right. With the hip flexed and the thigh grasped, gentle adduction combined with posteriorly directed pressure on the left produces a palpable clunk as the femoral head displaces posteriorly out of the acetabulum, and subsequent abduction with anteriorly directed pressure over the greater trochanter produces a second palpable clunk as the head reduces back into the socket; these are palpable rather than audible and are distinct from benign high-pitched ligamentous clicks. The right hip is stable with no clunk. There is no leg length discrepancy with the hips extended, no spinal dimple or hair tuft, no torticollis, no foot deformity and a normal neurologic examination with symmetric tone and reflexes.',
 labs:[['Age','2 months'],['Birth presentation','Frank breech'],['Birth order','Firstborn'],['Family history','Mother treated in infancy'],['Skin creases','Asymmetric, extra crease on left'],['Knee heights with hips flexed','Left lower'],['Left hip abduction','55° (80° right)'],['Adduction with posterior pressure','Palpable clunk out'],['Abduction with anterior pressure','Palpable clunk in'],['Neurologic examination','Normal']],
 ask:'Which statement about this condition is most accurate?',
 c:[
  ['It is septic arthritis needing urgent drainage', 'She has no fever or irritability.'],
  ['It is developmental dysplasia of the hip; ultrasound is the preferred imaging before about 4–6 months, and treatment is a harness that holds the hips flexed and abducted', 'Correct. Developmental dysplasia of the hip is abnormal development of the acetabulum and femoral head, with risk factors of female sex, breech position, first-born and family history. Barlow (dislocation with adduction and posterior pressure) and Ortolani (relocation with abduction) tests detect instability. Ultrasound is used in early infancy because the femoral head is not yet ossified; x-rays are used after 4–6 months. A Pavlik harness keeps the hips flexed and abducted. Untreated, it leads to limp and early arthritis.'],
  ['It is Legg-Calvé-Perthes disease', 'This is avascular necrosis in children aged 4–10.'],
  ['It is slipped capital femoral epiphysis', 'SCFE occurs in obese adolescents.'],
  ['It is transient synovitis after a viral infection', 'This occurs in older children with a limp.'],
  ['Plain x-rays are best in the first months of life', 'Ultrasound is preferred before the femoral head ossifies.']
 ], a:1,
 k:'DDH: female, breech, firstborn, family history; Barlow (dislocate) and Ortolani (relocate); ultrasound before 4–6 months; Pavlik harness.'
},
{
 id:'ne90', s:'Neurology', d:'Anatomy',
 q:'A 66-year-old man with a 20-year history of hypertension treated inconsistently and a 30-pack-year smoking history wakes one morning with numbness involving the entire left side of his body. He describes the left side of his face, his left arm, the left half of his trunk, and his left leg as feeling \'like they belong to someone else\' and \'asleep\', with a sharp vertical demarcation at the midline including a clear split down the middle of his tongue and lips. He has had no weakness, no clumsiness, no difficulty speaking or understanding, no visual loss or double vision, no vertigo, no dysphagia, no headache and no neglect of his left side; he dressed and fed himself normally that morning. On examination 6 hours later his blood pressure is 186/102 mm Hg and he is alert and fully oriented. Strength is 5 out of 5 throughout with normal tone and no pronator drift, coordination and rapid alternating movements are normal, gait is normal, deep tendon reflexes are symmetric and plantar responses flexor. Language, naming, repetition, reading, writing, calculation and praxis are intact, visual fields are full to confrontation and there is no extinction to double simultaneous visual stimulation. Sensory testing, however, shows markedly reduced pinprick, temperature discrimination, light touch, vibration and joint position sense over the entire left hemibody and the left side of the face, with impaired two-point discrimination and graphesthesia on the left. MRI shows a 10 mm area of restricted diffusion without cortical involvement, and vessel imaging shows no large-artery stenosis or occlusion. Two months later he develops a continuous, severe, burning and lancinating pain in the same distribution, intensely exacerbated by light touch from bedsheets and by cool air.',
 labs:[['Blood pressure','186/102 mm Hg'],['Motor examination','5/5 throughout'],['Sensory loss','entire left hemibody and face, all modalities'],['Cortical signs','absent (language, praxis, fields normal)'],['Extinction','absent'],['Reflexes / plantars','symmetric / flexor'],['MRI','10 mm infarct, no cortical involvement'],['Vessel imaging','no large-artery stenosis'],['Delayed symptom','burning pain with allodynia at 2 months'],['Risk factors','hypertension, 30 pack-years']],
 ask:'Which structure was most likely damaged?',
 c:[
  ['The left spinal cord at C2', 'This would cause a Brown-Séquard pattern, not facial numbness.'],
  ['The right medial geniculate nucleus', 'This relays hearing.'],
  ['The right lateral geniculate nucleus', 'This would cause a visual field defect.'],
  ['The ventral posterior nuclei of the right thalamus (VPL and VPM)', 'Correct. A small lacunar infarct of the thalamus (from hypertensive disease of penetrating arteries) can cause a pure sensory stroke on the opposite side. The VPL relays body sensation (spinothalamic tract and dorsal columns/medial lemniscus); the VPM relays face sensation (trigeminal) and taste. Weeks later, some patients develop severe central pain (Dejerine-Roussy thalamic pain syndrome). The LGN relays vision, the MGN hearing and the VL motor signals.'],
  ['The right internal capsule posterior limb', 'This usually causes pure motor stroke.'],
  ['The left postcentral gyrus', 'This would cause right-sided findings.']
 ], a:3,
 k:'Thalamus: VPL (body sensation), VPM (face, taste), LGN (vision), MGN (hearing), VL (motor); lacunar thalamic stroke → contralateral pure sensory loss; later Dejerine-Roussy pain.'
},
{
 id:'ne91', s:'Neurology', d:'Physiology',
 q:'A 35-year-old woman had a severe head injury in a bicycle crash 3 months ago with a fracture through the base of the anterior skull. She now says food tastes bland and she cannot smell smoke or coffee. Testing shows she can still detect sweet, salty, sour and bitter on her tongue, but she cannot identify flavors such as strawberry or vanilla. A neuroscience class discusses the pathways for smell and taste.',
 ask:'Which feature of the olfactory pathway explains her injury and its special status among the senses?',
 c:[
  ['Olfactory nerve fibers pass through the cribriform plate and reach the cortex without first relaying in the thalamus', 'Correct. Olfactory receptor neurons send axons through the cribriform plate of the ethmoid bone to the olfactory bulb; shearing of these fibers in anterior skull base fractures causes anosmia. Smell is the only sense that reaches the primary cortex (piriform cortex) without passing through the thalamus. Flavor depends mostly on smell. Taste travels via CN VII (anterior 2/3 of the tongue), IX (posterior 1/3) and X to the nucleus solitarius and then the VPM of the thalamus. Olfactory receptor neurons are replaced by basal stem cells.'],
  ['Smell is carried by the facial nerve', 'Smell is carried by CN I.'],
  ['Her taste buds are damaged', 'Her basic taste is intact.'],
  ['Smell enters the brainstem at the nucleus solitarius', 'Taste does; smell goes to the olfactory bulb.'],
  ['Olfactory signals relay in the VPM of the thalamus', 'Taste, not smell, relays in the VPM.'],
  ['Olfactory neurons cannot regenerate', 'They are among the few neurons replaced throughout life.']
 ], a:0,
 k:'Smell: CN I through cribriform plate → olfactory bulb → piriform cortex, no thalamic relay; anosmia after anterior skull base fracture. Taste: VII, IX, X → solitary nucleus → VPM.'
},
{
 id:'ne92', s:'Neurology', d:'Pathology',
 q:'A 27-year-old woman has had recurrent headaches since the age of 15. Each attack is unilateral, alternating sides between attacks, pulsating in quality, builds over an hour to a severity she rates 8 out of 10, and lasts 12 to 24 hours if untreated. The pain is aggravated by walking up stairs and by routine physical activity; during attacks she is nauseated, has vomited on several occasions, and finds light and sound intolerable, so she lies in a dark, quiet room with a cold cloth over her eyes and cannot work. She also describes cutaneous allodynia of the scalp during attacks, so that brushing her hair or wearing earrings is painful. In roughly a third of attacks the headache is preceded by a visual disturbance: a small shimmering spot appears just off center in one visual field and expands over 20 minutes into an arc of zigzag, flickering lines with a scintillating leading edge and an area of greyed-out vision behind it, which drifts across the field and resolves completely before the headache begins. She has no weakness, dysphasia, vertigo or diplopia with the aura. Attacks number two or three a month and cluster reliably in the 2 days before and the first day of menstruation; her mother and sister have similar headaches. She takes no hormonal contraception. On examination between attacks her blood pressure is 112/70 mm Hg, funduscopy is normal with no papilledema, and the cranial nerve, motor, sensory, cerebellar and gait examinations are entirely normal, with no scalp tenderness or temporal artery abnormality.',
 labs:[['Attack duration','12-24 hours untreated'],['Headache character','unilateral, pulsating, 8/10'],['Associated features','nausea, photophobia, phonophobia'],['Effect of activity','aggravates pain'],['Aura','visual, 20 minutes, fully reversible'],['Aura features','scintillating zigzag with scotoma'],['Attack frequency','2-3 per month'],['Menstrual relationship','clusters perimenstrually'],['Family history','mother and sister affected'],['Interictal examination','entirely normal']],
 ask:'Which mechanism is most closely linked to the headache pain in this condition?',
 c:[
  ['Sustained contraction of scalp muscles', 'This was the old explanation for tension headache.'],
  ['Inflammation of the temporal artery', 'This is giant cell arteritis in older adults.'],
  ['Raised intracranial pressure from a mass', 'Her exam is normal and headaches are long-standing.'],
  ['Hypothalamic activation causing short, repeated attacks around the eye', 'This describes cluster headache.'],
  ['Activation of the trigeminovascular system with release of CGRP and substance P causing meningeal vasodilation and inflammation', 'Correct. Migraine involves activation of trigeminal nerve fibers around meningeal vessels, releasing calcitonin gene-related peptide (CGRP) and substance P, which cause vasodilation and neurogenic inflammation. Aura is thought to result from cortical spreading depression. Acute treatment: NSAIDs, triptans (5-HT1B/1D agonists), gepants (CGRP receptor blockers). Prevention: β-blockers, topiramate, amitriptyline, CGRP monoclonal antibodies. Estrogen-containing contraceptives are avoided in migraine with aura because of stroke risk.'],
  ['Compression of the trigeminal nerve root by a vessel', 'This causes trigeminal neuralgia.']
 ], a:4,
 k:'Migraine: trigeminovascular activation, CGRP/substance P; aura = cortical spreading depression; triptans, gepants, NSAIDs; prevention β-blockers, topiramate, amitriptyline, anti-CGRP; avoid estrogen with aura.'
},
{
 id:'ne93', s:'Neurology', d:'Immunology',
 q:'A 24-year-old woman is brought in after 2 weeks of new anxiety, insomnia, hallucinations and bizarre behavior. Yesterday she had a seizure. Today she has repetitive mouth and limb movements, fluctuating consciousness, a fast heart rate and swings in blood pressure. She had a mild flu-like illness a week before the symptoms began. CSF shows mild lymphocytic pleocytosis. Pelvic MRI shows a mass in the right ovary with fat and calcifications.',
 labs:[['CSF WBC','28/mm³ (lymphocytes)'],['CSF antibodies','Positive for anti-NMDA receptor (GluN1)'],['HSV PCR','Negative']],
 ask:'Which treatment approach is most appropriate?',
 c:[
  ['Observe because it will resolve without treatment', 'Early treatment improves outcomes.'],
  ['Remove the ovarian tumor and give immunotherapy (steroids, IVIG or plasma exchange)', 'Correct. Anti-NMDA receptor encephalitis is an autoimmune encephalitis, often in young women, frequently linked to ovarian teratomas that contain neural tissue expressing NMDA receptors. It causes psychiatric symptoms, seizures, dyskinesias (especially orofacial), decreased consciousness and autonomic instability. Antibodies against the GluN1 subunit cause receptor internalization. Tumor removal plus first-line immunotherapy (steroids, IVIG, plasma exchange), then rituximab if needed, leads to recovery in most patients.'],
  ['Start antipsychotics alone for a new psychotic disorder', 'This misses the autoimmune cause; antipsychotics may worsen symptoms.'],
  ['Begin electroconvulsive therapy', 'This is not first-line treatment.'],
  ['Give IV acyclovir alone for HSV encephalitis', 'HSV PCR is negative and NMDA antibodies are positive.'],
  ['Start chemotherapy for metastatic cancer', 'The teratoma is usually benign and treated surgically.']
 ], a:1,
 k:'Anti-NMDA receptor encephalitis: young women, ovarian teratoma; psychiatric symptoms, seizures, orofacial dyskinesias, autonomic instability; remove tumor + steroids/IVIG/PLEX ± rituximab.'
},
{
 id:'ne94', s:'Neurology', d:'Microbiology',
 q:'A 10-month-old boy is brought to the emergency department with 2 days of fever to 39.8°C, progressive irritability with inconsolable high-pitched crying, refusal of feeds and four episodes of vomiting, and for the past 6 hours increasing lethargy. His parents have declined all childhood immunizations on philosophical grounds, and he has never received any vaccine. He attends a home day care with four other children, one of whom had a febrile illness last week. He was born at term with an uncomplicated course, has grown normally, has had two previous episodes of otitis media, and has had no recurrent skin infections, thrush, chronic diarrhea or failure to thrive; there is no family history of immunodeficiency and he has not had a splenectomy. On examination he is febrile at 39.6°C with a heart rate of 178/min, is lethargic and arouses only to painful stimulus with a weak cry, and has a tense, bulging anterior fontanelle with resistance to passive neck flexion; there are no petechiae or purpura, no focal neurologic deficit and no papilledema. After blood cultures and dexamethasone, a lumbar puncture is performed. Gram stain of the cerebrospinal fluid shows numerous neutrophils and small, pleomorphic gram-negative coccobacilli, some appearing almost filamentous. The organism grows well on chocolate agar but fails to grow on sheep blood agar except in tiny colonies immediately adjacent to a cross-streak of Staphylococcus aureus, and growth is supported only when both hemin and nicotinamide adenine dinucleotide are supplied; latex agglutination of the cerebrospinal fluid is positive for a specific capsular antigen.',
 labs:[['CSF white cells','4,200/µL, 92% neutrophils'],['CSF glucose','18 mg/dL (serum 96)'],['CSF protein','220 mg/dL'],['Gram stain','pleomorphic gram-negative coccobacilli'],['Growth on chocolate agar','yes'],['Growth on blood agar','only as satellites near S. aureus'],['Growth factor requirement','hemin (X) and NAD (V)'],['CSF latex agglutination','positive for capsular antigen'],['Immunization status','none received'],['Immune workup','no features of immunodeficiency']],
 ask:'Which virulence factor of this organism is the target of the vaccine he did not receive?',
 c:[
  ['A toxin that inhibits protein synthesis', 'This describes diphtheria toxin.'],
  ['M protein that resists phagocytosis', 'This is a group A strep factor.'],
  ['A polyribosylribitol phosphate (PRP) polysaccharide capsule, conjugated to a protein in the vaccine', 'Correct. Haemophilus influenzae type b causes meningitis, epiglottitis, septic arthritis and pneumonia in unvaccinated children. It needs factors X (hemin) and V (NAD+) to grow; on blood agar it grows only near S. aureus, which releases NAD+ and lyses red cells (satellite growth). Its type b PRP capsule blocks phagocytosis. The Hib vaccine conjugates PRP to a protein to produce a T cell-dependent response in infants. Treat with ceftriaxone; dexamethasone reduces hearing loss.'],
  ['Lipooligosaccharide endotoxin', 'This is a virulence factor, but not the vaccine target.'],
  ['IgA protease', 'This aids colonization but is not in the vaccine.'],
  ['Pili that undergo antigenic variation', 'This is a Neisseria gonorrhoeae feature.']
 ], a:2,
 k:'H. influenzae type b: PRP capsule (conjugate vaccine), needs factors X and V (satellite growth near S. aureus); meningitis, epiglottitis in unvaccinated; ceftriaxone + dexamethasone.'
},
{
 id:'ne95', s:'Neurology', d:'Pathology',
 q:'A 35-year-old man who smokes a pack a day and drinks two beers most evenings presents with 3 weeks of nightly attacks of head pain. Each attack begins abruptly, almost always 60 to 90 minutes after he falls asleep, waking him from sleep, and consists of an excruciating, boring, stabbing pain localized strictly behind and around the right eye and over the right temple, which he rates 10 out of 10 and describes as \'a hot poker\'. The pain plateaus within 10 minutes, lasts about 45 minutes and then resolves completely, leaving him exhausted. During an attack his right eye waters profusely and becomes red, his right nostril first blocks and then runs clear fluid, his right upper eyelid droops and the right pupil appears small, and the right side of his forehead sweats; the left side is entirely unaffected. He cannot lie still, pacing the bedroom, rocking and pressing his fist into the orbit, which he contrasts with the migraines his sister has, during which she lies motionless in the dark. He has no nausea and no vomiting; photophobia, when present, is confined to the right side. Attacks have occurred once or twice nightly and a drink of alcohol in the evening reliably precipitates one. He had an identical 6-week run of nightly attacks last autumn at almost exactly the same time of year, with a full year of complete freedom in between. On examination between attacks he is well, with a normal neurologic examination apart from a subtle residual right ptosis and miosis; MRI of the brain with pituitary views is normal.',
 labs:[['Attack duration','~45 minutes'],['Attack timing','60-90 minutes after sleep onset, nightly'],['Pain location','strictly right periorbital and temporal'],['Autonomic features','right lacrimation, conjunctival injection, rhinorrhea'],['Partial Horner','right ptosis and miosis'],['Behavior during attack','restless, pacing'],['Nausea and vomiting','absent'],['Alcohol','reliably triggers attacks'],['Previous bout','6 weeks, same season last year'],['MRI with pituitary views','normal']],
 ask:'Which treatment is most effective for stopping an individual attack?',
 c:[
  ['Oral acetaminophen', 'This is too slow and weak for cluster attacks.'],
  ['Lying still in a dark, quiet room', 'This helps migraine; cluster patients are restless.'],
  ['Opioids', 'Opioids are not effective and are not recommended.'],
  ['Breathing 100% oxygen through a face mask, or a subcutaneous triptan', 'Correct. Cluster headache is more common in men and smokers: severe unilateral orbital or temporal pain lasting 15–180 minutes, often at the same time of day, occurring in clusters of weeks to months, with ipsilateral autonomic signs (tearing, redness, rhinorrhea, ptosis, miosis) and restlessness. The hypothalamus is thought to drive the timing. Acute treatment: high-flow oxygen or subcutaneous sumatriptan. Prevention: verapamil (first line) plus short steroid bridges.'],
  ['Carbamazepine', 'This treats trigeminal neuralgia.'],
  ['Indomethacin', 'This treats paroxysmal hemicrania, which has shorter, more frequent attacks.']
 ], a:3,
 k:'Cluster headache: men, smokers; unilateral orbital pain 15–180 min, nightly clusters, ipsilateral tearing/rhinorrhea/Horner, restlessness; acute 100% O2 or SC sumatriptan; prevent with verapamil.'
},
{
 id:'ne96', s:'Neurology', d:'Anatomy',
 q:'Two patients with cerebellar disease are examined on the same ward round. Patient A is a 52-year-old man who has drunk a liter of fortified wine daily for 20 years and eats poorly; over the past 8 months his family has noticed that he walks \'like a sailor\', setting his feet far apart and lurching from side to side, and he has fallen six times, always backward or sideways and never at rest while seated. On examination he cannot stand with his feet together even with his eyes open, and he takes several corrective steps when asked to stand still; tandem gait is impossible. Seated with his trunk supported, however, his finger-to-nose testing is accurate with no terminal tremor, rapid alternating movements of both hands are normal, heel-to-shin testing performed supine is performed smoothly and accurately on both sides, and there is no nystagmus or dysarthria. Patient B is a 60-year-old woman with atrial fibrillation who 3 days ago developed sudden clumsiness of her left hand. On examination her gait deviates consistently toward the left and she tends to fall to the left, and when she reaches for the examiner\'s finger with her left hand the limb oscillates increasingly as it approaches the target and then overshoots past it, with a similar breakdown of rapid alternating movements and inaccurate left heel-to-shin testing; her right limbs are entirely normal, she has coarse nystagmus with fast phases to the left, and her speech is mildly scanning. Truncal stability when seated is preserved.',
 labs:[['Patient A gait','wide-based, lurching'],['Patient A limb coordination','normal, seated'],['Patient A nystagmus / dysarthria','absent'],['Patient A history','chronic heavy alcohol use, poor diet'],['Patient A falls','backward and sideways'],['Patient B onset','sudden, 3 days ago'],['Patient B limb findings','left intention tremor, dysmetria'],['Patient B falls','toward the left'],['Patient B nystagmus','fast phase to the left'],['Patient B truncal stability (seated)','preserved']],
 ask:'Which statement best localizes the lesions?',
 c:[
  ['Both patients have lesions in the dorsal columns', 'Dorsal column lesions cause sensory ataxia without intention tremor.'],
  ['Patient A has a hemisphere lesion; Patient B has a vermis lesion', 'The localizations are reversed.'],
  ['Patient B has a lesion of the left motor cortex', 'This would cause right-sided weakness.'],
  ['Patient A has a basal ganglia lesion', 'Basal ganglia lesions cause rigidity or abnormal movements.'],
  ['Patient B has a right cerebellar hemisphere lesion', 'Cerebellar hemisphere lesions cause ipsilateral signs.'],
  ['Patient A has a midline (vermis) lesion causing truncal ataxia; Patient B has a left cerebellar hemisphere lesion causing ipsilateral limb ataxia', 'Correct. The vermis (midline) controls axial and truncal muscles; lesions (e.g., alcohol-related anterior vermis degeneration) cause truncal ataxia and wide-based gait with relatively spared limbs. The cerebellar hemispheres control coordination of the limbs on the same side; lesions cause ipsilateral dysmetria, intention tremor and dysdiadochokinesia, with falls toward the side of the lesion. Cerebellar output crosses twice, so effects are ipsilateral.']
 ], a:5,
 k:'Cerebellar vermis → truncal ataxia, wide-based gait (alcohol); hemisphere → ipsilateral limb dysmetria, intention tremor, dysdiadochokinesia, fall toward lesion.'
},
{
 id:'ne97', s:'Neurology', d:'Physiology',
 q:'A 74-year-old man has had worsening walking for a year. His wife says he walks with short, shuffling, wide-based steps as if his feet are stuck to the floor. Over the past 6 months he has had urinary urgency with accidents and has become forgetful and slow to respond. He has no tremor. MRI shows enlarged ventricles out of proportion to cortical atrophy. Lumbar puncture shows a normal opening pressure. After removal of 40 mL of CSF, his walking improves noticeably over the next day.',
 ask:'Which statement best describes this condition?',
 c:[
  ['It is normal pressure hydrocephalus, in which ventricular enlargement stretches periventricular fibers and can improve with CSF shunting', 'Correct. Normal pressure hydrocephalus is a communicating hydrocephalus in older adults, likely from reduced CSF absorption at the arachnoid granulations. Classic triad: magnetic gait ("wobbly"), urinary incontinence ("wet") and cognitive decline ("wacky"). Opening pressure is normal or intermittently high. Ventricular enlargement stretches periventricular corona radiata fibers serving the legs and bladder. Improvement after a large-volume tap predicts benefit from a ventriculoperitoneal shunt.'],
  ['It is idiopathic intracranial hypertension', 'This occurs in young women with high pressure and papilledema.'],
  ['It is Alzheimer disease with ex vacuo ventricular enlargement', 'Ventricles are enlarged out of proportion to atrophy, and gait improves after tapping.'],
  ['It is vascular dementia with no specific treatment', 'The tap response suggests a treatable cause.'],
  ['It is obstructive hydrocephalus from a tumor', 'Opening pressure is normal and no mass is seen.'],
  ['It is Parkinson disease', 'He has no tremor, and improvement after CSF removal points to NPH.']
 ], a:0,
 k:'NPH: wet, wobbly, wacky (incontinence, magnetic gait, dementia); enlarged ventricles, normal opening pressure; improves with large-volume tap → VP shunt.'
},
{
 id:'ne98', s:'Neurology', d:'Pathology',
 q:'A 62-year-old woman presents with 3 months of attacks of facial pain. Each attack is an abrupt, electric shock-like or stabbing pain of extreme intensity in the right cheek, upper lip and along the right lower jaw and gum, lasting 1 to 3 seconds and often repeating in volleys over a minute; she rates the pain 10 out of 10 and says it makes her freeze mid-sentence and grimace. She has 30 to 50 such paroxysms a day. The attacks are triggered with great reliability by chewing, brushing her teeth, washing the right side of her face, applying makeup, talking, and by a cool breeze striking the cheek; she has stopped eating solid food, has lost 5 kg, and has not brushed her right upper teeth for weeks. Between attacks she is entirely free of pain and of any background ache or burning. She has had no rash, no ear or jaw joint pain, no facial swelling, no fever, no visual symptoms, no weakness or numbness anywhere, and no limb symptoms or gait disturbance; she has no history of multiple sclerosis, trauma, dental extraction in the affected quadrant or shingles. Two courses of antibiotics prescribed for presumed dental infection and a root canal on a right upper molar produced no change. On examination she is afebrile and well; her facial sensation to light touch, pinprick and temperature is entirely normal and symmetric in all three trigeminal divisions, the corneal reflexes are brisk and equal, masseter and temporalis bulk and power are normal with no jaw deviation, there is no facial weakness or hearing loss, and the remainder of the cranial nerve, motor, sensory, cerebellar and gait examination is normal. MRI of the brain with thin high-resolution sequences through the posterior fossa shows a loop of the superior cerebellar artery in contact with and distorting the right trigeminal nerve root a few millimeters from its entry into the pons, with no demyelinating plaque and no mass.',
 labs:[['Attack duration','1-3 seconds, in volleys'],['Attack frequency','30-50 per day'],['Distribution','right V2 and V3'],['Triggers','chewing, brushing, breeze, talking'],['Interictal pain','none'],['Facial sensation','normal in all divisions'],['Corneal reflex','brisk and symmetric'],['Masticatory power','normal, no jaw deviation'],['MRI','superior cerebellar artery compressing right trigeminal root'],['Demyelinating plaque','absent']],
 ask:'Which drug is the first-line treatment, and how does it work?',
 c:[
  ['Carbamazepine, which blocks voltage-gated sodium channels and reduces repetitive neuronal firing', 'Correct. Trigeminal neuralgia causes paroxysms of brief, stabbing pain in the V2/V3 distribution triggered by light touch, often from vascular compression of the nerve root causing focal demyelination. Carbamazepine (or oxcarbazepine) is first line; it stabilizes inactivated sodium channels. Side effects include hyponatremia (SIADH), agranulocytosis/aplastic anemia, SJS/TEN (HLA-B*15:02), and CYP induction. Microvascular decompression is an option. In a young patient, trigeminal neuralgia should prompt evaluation for MS.'],
  ['Sumatriptan, which activates 5-HT1B/1D receptors', 'This treats migraine and cluster headache.'],
  ['Oxygen therapy', 'This treats cluster headache.'],
  ['Opioids', 'They are not effective for trigeminal neuralgia.'],
  ['Prednisone', 'Steroids are used for giant cell arteritis.'],
  ['Indomethacin', 'This treats paroxysmal hemicrania.']
 ], a:0,
 k:'Trigeminal neuralgia: seconds-long shocks in V2/V3, triggered by touch; vascular compression; carbamazepine (Na⁺ channel blocker; hyponatremia, agranulocytosis, SJS with HLA-B*15:02); MS in young patients.'
},
{
 id:'ne99', s:'Neurology', d:'Anatomy',
 q:'In a neuroscience lab, students study the basal ganglia circuits using a diagram. They are told that a patient with Parkinson disease has slow movements and rigidity, while a patient with Huntington disease has involuntary dance-like movements. Both disorders affect the balance between two pathways from the striatum to the thalamus.',
 ex:[{t:'table',title:'Basal ganglia pathways',head:['Pathway','Route','Net effect on movement'],rows:[['Direct','Striatum → GPi (inhibits) → thalamus released','Increases movement'],['Indirect','Striatum → GPe → STN → GPi (excites) → thalamus inhibited','Decreases movement'],['Dopamine (substantia nigra)','D1 excites direct; D2 inhibits indirect','Net increase in movement']]}],
 ask:'Which change best explains the slow movement in Parkinson disease?',
 c:[
  ['Loss of upper motor neurons in the cortex', 'This causes spastic weakness.'],
  ['Loss of indirect pathway neurons in the striatum', 'This happens in Huntington disease and causes chorea.'],
  ['Excess dopamine overactivates the direct pathway', 'This would increase movement.'],
  ['Loss of dopamine reduces direct pathway activity and releases the indirect pathway, increasing GPi inhibition of the thalamus', 'Correct. Dopamine from the substantia nigra pars compacta excites the direct pathway (D1) and inhibits the indirect pathway (D2), both of which promote movement. In Parkinson disease, loss of dopaminergic neurons weakens the direct pathway and strengthens the indirect pathway, so GPi output to the thalamus increases and movement is reduced (bradykinesia, rigidity). In Huntington disease, early loss of striatal neurons in the indirect pathway reduces GPi output, causing chorea.'],
  ['Damage to the subthalamic nucleus reducing GPi output', 'This causes hemiballismus.'],
  ['Cerebellar degeneration', 'This causes ataxia, not bradykinesia.']
 ], a:3,
 k:'Basal ganglia: direct pathway (D1) ↑ movement; indirect (D2 inhibited) ↓ movement. Parkinson: ↓dopamine → ↑GPi inhibition → bradykinesia. Huntington: indirect loss → chorea. STN lesion → hemiballismus.'
},
{
 id:'ps54', s:'Psychiatry', d:'Pharmacology',
 q:'A 34-year-old man with major depressive disorder has responded well to sertraline 100 mg daily for 4 months; his mood, sleep and energy are back to normal. He now reports delayed ejaculation and decreased libido, which began about 3 weeks after starting the drug and are straining his relationship. He has no erectile difficulty with morning erections, no diabetes or vascular disease and no other medications. He wants to continue treatment because his depression was severe. Testosterone and prolactin levels are normal.',
 ask:'Which explanation and change are most appropriate?',
 c:[
  ['The symptoms come from low testosterone caused by depression; start testosterone replacement', 'Testosterone is normal, and the timing points to the drug.'],
  ['Increased serotonin signaling (especially at 5-HT2 receptors) inhibits sexual function; switching to or adding bupropion, which acts on dopamine and norepinephrine, is a reasonable option', 'Correct. Sexual side effects (low libido, delayed ejaculation, anorgasmia) are common with SSRIs and SNRIs and often persist. Serotonin inhibits dopamine-mediated sexual drive and spinal ejaculatory reflexes. Options include lowering the dose, switching to or adding bupropion (a norepinephrine-dopamine reuptake inhibitor without sexual side effects), switching to mirtazapine or vortioxetine, or adding a PDE-5 inhibitor if erectile dysfunction is present. Stopping abruptly risks relapse and discontinuation symptoms.'],
  ['The side effects show that the depression has returned; double the sertraline dose', 'Higher serotonergic doses would likely worsen sexual side effects.'],
  ['Sertraline blocks D2 receptors, raising prolactin; add cabergoline', 'Sertraline does not block D2 receptors, and prolactin is normal.'],
  ['Stop sertraline immediately, since depression treatment is no longer needed', 'He should continue treatment for at least 6–12 months after remission, and abrupt stopping causes discontinuation symptoms.'],
  ['Add trazodone to block 5-HT2 receptors and treat delayed ejaculation', 'Trazodone is sedating and carries a risk of priapism; it is not the preferred approach.'],
  ['Switch to paroxetine, which has fewer sexual side effects', 'Paroxetine has among the highest rates of sexual side effects.']
 ], a:1,
 k:'SSRI sexual dysfunction (↓libido, delayed ejaculation): serotonin inhibits dopamine-mediated function; options: lower dose, switch/add bupropion, mirtazapine, vortioxetine; continue treatment 6–12 mo.'
},
{
 id:'ps55', s:'Psychiatry', d:'Behavioral science',
 q:'An 8-year-old girl has refused to attend school for 6 weeks, since her grandmother, who lived with the family, died suddenly of a stroke in the home. On each school morning she complains of stomachache and headache beginning about an hour before departure, cries, clings to the door frame and says she is certain that something terrible will happen to her mother while she is away: that she will be in a car accident or will die as her grandmother did. If she is driven to school she becomes frantic in the car park and on two occasions vomited; the school nurse has sent her home four times. She will no longer sleep in her own bed and insists on sleeping on the floor of her parents\' room, follows her mother from room to room including waiting outside the bathroom door, and will not stay with her aunt, whom she previously liked, for even an hour. She has nightmares two or three times a week about being lost and unable to find her mother. On weekends and school holidays, when her mother is at home, she plays normally with neighborhood children, laughs, eats well and shows no somatic complaints whatsoever. A full pediatric evaluation including examination, complete blood count, metabolic panel, celiac serologies and urinalysis found no medical illness, and growth is along the 50th percentile. She was a healthy child who attended school without difficulty through the previous year.',
 labs:[['Duration of school refusal','6 weeks'],['Precipitant','Death of grandmother'],['Somatic symptoms on school days','Headache, abdominal pain'],['Somatic symptoms on weekends','None'],['Fear content','Harm befalling mother'],['Sleeping alone','Refused'],['Nightmares of separation','2–3 per week'],['Complete blood count','Normal'],['Celiac serologies','Negative'],['Growth percentile','50th']],
 ask:'Which is the most appropriate first-line treatment?',
 c:[
  ['A benzodiazepine before school each day', 'Benzodiazepines are not recommended in children.'],
  ['Cognitive behavioral therapy with gradual exposure and a plan for prompt return to school', 'Correct. Separation anxiety disorder is excessive fear about separation from attachment figures beyond what is expected for age, lasting at least 4 weeks in children: worry about harm to caregivers, school refusal, physical complaints, reluctance to sleep alone and nightmares. It can follow a loss or stressor. First-line treatment is CBT with gradual exposure and parent involvement, aiming for a quick return to school. SSRIs are added for severe cases.'],
  ['Allowing her to stay home until the fears fade', 'Avoidance reinforces anxiety.'],
  ['Home schooling permanently', 'This reinforces avoidance.'],
  ['An antipsychotic', 'There is no psychosis.'],
  ['A stimulant', 'This is for ADHD.']
 ], a:1,
 k:'Separation anxiety disorder: excessive fear of separation (≥4 weeks in children), school refusal, somatic complaints; CBT with exposure, quick school return; SSRIs if severe.'
},
{
 id:'ps56', s:'Psychiatry', d:'Behavioral science',
 q:'A 22-year-old woman is referred by her dermatologist after asking for a fourth procedure on her nose, which she believes is "crooked and enormous." She spends 4–5 hours each day checking it in mirrors and car windows, comparing it with photographs of others, and arranging her hair to hide it. She has stopped going to classes because she thinks people stare at her. Two previous cosmetic procedures did not reduce her distress. She eats normally and has no concerns about her weight or body shape. She has no hallucinations. On examination, her nose appears normal, and her physician sees no visible defect. She acknowledges that friends say her nose looks fine but says she is "pretty sure" they are being polite.',
 ask:'Which statement best describes her condition and its management?',
 c:[
  ['Delusional disorder, somatic type; start an antipsychotic first', 'Appearance preoccupation with repetitive checking is classified as body dysmorphic disorder, even with poor insight.'],
  ['Illness anxiety disorder; schedule regular visits and limit testing', 'Illness anxiety is fear of having a serious disease, not concern about appearance.'],
  ['Body dysmorphic disorder, an obsessive-compulsive related disorder; treat with cognitive behavioral therapy and an SSRI, and avoid further cosmetic procedures, which rarely help', 'Correct. Body dysmorphic disorder is preoccupation with perceived defects in appearance that others do not see or that are minor, with repetitive behaviors (mirror checking, grooming, comparing, reassurance seeking) and distress or impairment. Insight varies; when beliefs are held with conviction it is specified "with absent insight/delusional beliefs" rather than diagnosed as a psychotic disorder. Treatment is CBT with exposure and response prevention and SSRIs, often at high doses. Suicide risk is elevated. Cosmetic procedures usually do not relieve the distress.'],
  ['Factitious disorder; confront her about seeking procedures', 'She is not faking symptoms to assume a sick role.'],
  ['Normal concern about appearance; proceed with the procedure she requests', 'Hours of daily checking with impairment is not normal, and surgery rarely helps.'],
  ['Social anxiety disorder; start propranolol before classes', 'Her avoidance stems from the appearance preoccupation, not fear of scrutiny in general.'],
  ['Anorexia nervosa; begin nutritional rehabilitation', 'She has no weight or shape concerns and eats normally.']
 ], a:2,
 k:'Body dysmorphic disorder: preoccupation with unseen/minor appearance flaws + repetitive checking; OCD-related; CBT (ERP) + SSRI; cosmetic procedures rarely help; ↑suicide risk.'
},
{
 id:'ps57', s:'Psychiatry', d:'Physiology',
 q:'A 5-year-old boy is brought to the clinic because about once a week, roughly 90 minutes after falling asleep, he sits up in bed screaming, with wide eyes, rapid breathing, sweating and a racing heart. He does not respond when his parents try to comfort him, and he seems not to recognize them. After about 10 minutes he settles and goes back to sleep. In the morning he has no memory of the episode. Episodes are more frequent when he is overtired. He is developing normally, has no daytime symptoms and snores only during colds. His father had similar episodes as a child. Examination is normal.',
 ask:'Which statement best describes these episodes?',
 c:[
  ['They are sleep terrors, a disorder of arousal from deep slow-wave (N3) sleep in the first third of the night, with amnesia; reassurance, safety measures and adequate sleep are usually enough', 'Correct. Sleep terrors and sleepwalking are NREM parasomnias, partial arousals from N3 sleep, which is concentrated early in the night and most abundant in children. The child is hard to wake, has autonomic arousal and does not remember the event. They often run in families and are triggered by sleep deprivation, fever or stress, and most children outgrow them. Nightmares, in contrast, arise from REM sleep in the last part of the night; the child wakes fully, is easily comforted and recalls a frightening dream.'],
  ['They represent REM sleep behavior disorder', 'REM behavior disorder occurs in older adults, often before synucleinopathies.'],
  ['They are nightmares from REM sleep, and he will remember the dream', 'He cannot be woken or comforted and has no recall, unlike nightmares.'],
  ['They are hypnagogic hallucinations from narcolepsy', 'Narcolepsy causes daytime sleepiness and REM intrusion at sleep onset.'],
  ['They are a sign of obstructive sleep apnea that requires surgery', 'He snores only with colds and has no daytime symptoms.'],
  ['They are nocturnal seizures that require an anticonvulsant', 'His episodes have the timing and features of a parasomnia; a seizure would be considered if episodes were stereotyped, frequent or occurred at any time of night.'],
  ['They are panic attacks that need an SSRI', 'Panic attacks wake the person fully, with memory of the event.']
 ], a:0,
 k:'Sleep terrors/sleepwalking: NREM N3 arousal disorders, first third of night, unresponsive, amnesia, familial; reassure. Nightmares: REM, late night, fully awake, recall.'
},
{
 id:'ps58', s:'Psychiatry', d:'Pathology',
 q:'A 58-year-old woman with schizophrenia diagnosed at age 24 has taken haloperidol 10 mg daily for the past 12 years, after earlier trials of chlorpromazine and fluphenazine. Her positive symptoms have been well controlled for a decade, she lives independently and works part time, and she has had no hospitalization in 9 years. Over the past year her sister has noticed near-continuous movements of her mouth: repetitive lip smacking and puckering, lateral jaw deviation and tongue thrusting that occasionally pushes food out of her mouth, together with slow writhing movements of the fingers of both hands and intermittent toe curling. The movements are absent during sleep, lessen markedly when she is asked to perform a demanding arithmetic task, and worsen when she is distracted or anxious. They did not begin abruptly and there is no fever, rigidity or autonomic instability. She has no tremor at rest, no cogwheel rigidity and no bradykinesia. Six months ago another physician prescribed benztropine for the movements and they became noticeably worse, prompting her to stop it. She does not use alcohol or stimulants, has never taken metoclopramide or prochlorperazine, and has no family history of Huntington disease. She is distressed by how the movements look at work but remains clear that she does not want her psychiatric symptoms to return.',
 labs:[['Duration of antipsychotic exposure','12 years'],['Abnormal Involuntary Movement Scale','18'],['Movements during sleep','Absent'],['Response to distraction','Worsen'],['Response to anticholinergic','Worsened'],['Rigidity or bradykinesia','Absent'],['Temperature','36.7°C'],['Creatine kinase','84 U/L'],['Thyroid-stimulating hormone','1.9 mU/L'],['Family history of chorea','None']],
 ask:'Which treatment is most appropriate for these movements?',
 c:[
  ['Levodopa', 'This would worsen psychosis and dyskinesias.'],
  ['Increasing the haloperidol dose', 'This may mask TD temporarily but worsens it long term.'],
  ['Benztropine', 'Anticholinergics can worsen tardive dyskinesia.'],
  ['Propranolol', 'This treats akathisia.'],
  ['A VMAT2 inhibitor such as valbenazine or deutetrabenazine, and consider switching to clozapine or another lower-risk antipsychotic', 'Correct. Tardive dyskinesia is a late effect of long-term dopamine D2 blockade, thought to involve receptor upregulation and supersensitivity. It causes involuntary orofacial and limb movements that can be permanent. Treatment: VMAT2 inhibitors (valbenazine, deutetrabenazine) reduce presynaptic dopamine release; switching to a lower-risk antipsychotic (clozapine, quetiapine) can help. Anticholinergics (benztropine) can worsen TD.'],
  ['Dantrolene', 'This treats neuroleptic malignant syndrome.']
 ], a:4,
 k:'Tardive dyskinesia: long-term D2 blockade, orofacial/limb movements; VMAT2 inhibitors (valbenazine, deutetrabenazine), switch to clozapine/quetiapine; anticholinergics worsen it.'
},
{
 id:'rn77', s:'Renal', d:'Immunology',
 q:'A 54-year-old man has had swelling of his legs and face for 2 months and foamy urine. He has no rash, joint pain or recent infections. Age-appropriate cancer screening is up to date and normal. A kidney biopsy is done.',
 ex:[{t:'table',title:'Kidney biopsy',head:['Method','Finding'],rows:[['Light microscopy','Diffusely thickened capillary walls'],['Silver stain','Spikes projecting from GBM'],['Immunofluorescence','Granular IgG and C3 along capillary loops'],['Electron microscopy','Subepithelial deposits']]}],
 labs:[['Urine protein','9.2 g/day'],['Albumin','2.1 g/dL'],['Cholesterol','380 mg/dL'],['C3, C4','Normal'],['Hepatitis B and C serology','Negative'],['ANA','Negative'],['Anti-PLA2R antibodies','Positive, high titer']],
 ask:'Which mechanism best explains the deposits?',
 c:[
  ['Antibodies against type IV collagen produce linear IgG deposits', 'This is anti-GBM disease with linear staining.'],
  ['Post-streptococcal complexes form subepithelial humps', 'PSGN is nephritic with low C3.'],
  ['Autoantibodies bind a podocyte antigen and form immune complexes in place beneath the podocytes', 'Correct. Primary membranous nephropathy is the most common cause of nephrotic syndrome in white adults. Most cases have autoantibodies (IgG4) against the phospholipase A2 receptor on podocytes, forming immune complexes in situ in the subepithelial space; the GBM grows around them (spikes). IF shows granular IgG and C3. Anti-PLA2R levels track disease activity. Secondary causes include SLE, hepatitis B/C, solid tumors and drugs (NSAIDs, penicillamine).'],
  ['IgA immune complexes deposit in the mesangium', 'This is IgA nephropathy.'],
  ['Cryoglobulins deposit in capillary lumens', 'This is cryoglobulinemic GN with low complement.'],
  ['Podocyte injury without immune deposits', 'This describes minimal change disease or FSGS.']
 ], a:2,
 k:'Membranous nephropathy: anti-PLA2R (IgG4) in situ subepithelial complexes, spike-and-dome, granular IF; adult nephrotic; secondary SLE, HBV/HCV, tumors, NSAIDs.'
},
{
 id:'rn78', s:'Renal', d:'Physiology',
 q:'A 5-year-old boy is referred for failure to thrive, with a weight and height both below the third percentile having fallen from the 25th, long-standing constipation, recurrent painful cramps in the calves and hands, a craving for salty foods, and polyuria with nocturnal enuresis and a fluid intake of 3.5 litres a day. His mother\'s pregnancy was complicated by marked polyhydramnios from 26 weeks requiring two amnioreductions, and he was born at 34 weeks. His parents are first cousins and a maternal cousin died in infancy with a similar presentation. He takes no medication, including no diuretic, laxative or licorice, and there is no vomiting; a urine diuretic screen is negative and his stool is formed. Examination shows a thin, tired-looking boy with dry mucous membranes, a blood pressure of 96/58 mm Hg, which is at the 50th percentile for age and height and therefore entirely normal, no edema, no dysmorphic features, normal external genitalia and normal neurologic examination apart from brisk reflexes. Laboratory studies show a sodium of 134 mEq/L, a potassium of 2.5 mEq/L, a chloride of 88 mEq/L, a bicarbonate of 34 mEq/L, a magnesium of 2.0 mg/dL, a calcium of 9.8 mg/dL and a creatinine of 0.4 mg/dL, with an arterial pH of 7.49. Plasma renin activity is markedly elevated at 28 ng/mL/h and aldosterone is 68 ng/dL, both well above the reference range. Urine studies show a chloride of 72 mEq/L, a calcium-to-creatinine ratio of 0.42 mg/mg which is well above the age-specific upper limit, and renal ultrasonography shows bilateral medullary nephrocalcinosis.',
 labs:[['Potassium','2.5 mEq/L'],['Bicarbonate','34 mEq/L'],['Arterial pH','7.49'],['Magnesium','2.0 mg/dL'],['Blood pressure','96/58 mm Hg (50th percentile)'],['Plasma renin activity','28 ng/mL/h'],['Aldosterone','68 ng/dL'],['Urine chloride','72 mEq/L'],['Urine calcium-to-creatinine ratio','0.42 mg/mg'],['Renal ultrasonography','Medullary nephrocalcinosis']],
 ask:'Which transporter defect best explains these findings?',
 c:[
  ['Na-Cl cotransporter in the distal convoluted tubule', 'This is Gitelman syndrome with low urine calcium and low magnesium.'],
  ['Aldosterone-secreting adrenal adenoma', 'This causes hypertension and low renin.'],
  ['Loss of the aquaporin-2 channel', 'This causes nephrogenic DI without hypokalemic alkalosis.'],
  ['Gain of function in the collecting duct ENaC', 'This is Liddle syndrome, with hypertension and low aldosterone.'],
  ['Proximal tubule bicarbonate transport defect', 'This causes metabolic acidosis.'],
  ['Na-K-2Cl cotransporter in the thick ascending limb', 'Correct. Bartter syndrome (autosomal recessive) is a defect in thick ascending limb salt reabsorption (NKCC2 or associated channels). It mimics a loop diuretic: salt wasting, volume contraction with high renin and aldosterone, hypokalemic metabolic alkalosis, normal blood pressure, and high urine calcium (from loss of the lumen-positive voltage that drives paracellular Ca reabsorption). It often presents early, with polyhydramnios. Gitelman syndrome (NCC defect in the DCT) mimics a thiazide: low urine calcium and low magnesium.']
 ], a:5,
 k:'Bartter: AR NKCC2 (TAL) defect = loop diuretic; hypokalemic alkalosis, high renin/aldo, normal BP, hypercalciuria, polyhydramnios. Gitelman (NCC/DCT) = thiazide; hypocalciuria, hypomagnesemia.'
},
{
 id:'rn79', s:'Renal', d:'Pathology',
 q:'A newborn boy delivered at 35 weeks is noted in the first hours of life to have a weak, dribbling urinary stream; his mother reports that the urine comes out drop by drop rather than in an arc. On examination his abdomen is distended and a firm, smooth, globular mass is palpable extending three fingerbreadths above the pubic symphysis, dull to percussion, which decreases slightly in size after gentle suprapubic pressure produces a trickle of urine. The pregnancy had been followed closely because a 22-week ultrasound showed bilateral hydronephrosis with dilated tortuous ureters, a thick-walled bladder with a dilated proximal urethra, and an amniotic fluid index of 3 cm; serial scans showed progressive oligohydramnios. He has no abdominal wall laxity or undescended testes, and the external genitalia and anus are normal. Within 20 minutes of birth he develops grunting, intercostal retractions and cyanosis requiring intubation and high-frequency ventilation, and a chest radiograph shows small-volume lungs with bell-shaped thorax and a right pneumothorax requiring a chest tube. A urethral catheter passed with some difficulty drains 90 mL of urine and the abdominal mass resolves. A voiding cystourethrogram performed on day 2 demonstrates a markedly dilated, elongated posterior urethra with an abrupt caliber change to a narrow anterior urethra, a trabeculated bladder with multiple diverticula, and grade IV vesicoureteral reflux bilaterally. Renal ultrasound confirms bilateral hydroureteronephrosis with thinned, echogenic cortices and small cortical cysts.',
 labs:[['Creatinine day 1','1.1 mg/dL (maternal)'],['Creatinine day 4','2.4 mg/dL'],['Potassium','6.1 mEq/L'],['Bicarbonate','16 mEq/L'],['Arterial pH','7.18'],['PaCO₂','62 mm Hg'],['Amniotic fluid index','3 cm (normal 8-24)'],['Bladder residual','90 mL'],['VCUG','dilated posterior urethra, grade IV reflux'],['Chest film','pulmonary hypoplasia, pneumothorax']],
 ask:'Which statement best explains his findings?',
 c:[
  ['A patent urachus', 'This causes urine leakage at the umbilicus.'],
  ['Ureteropelvic junction obstruction on both sides', 'UPJ obstruction does not affect the bladder or urethra.'],
  ['Failure of the ureteric bud to form', 'This causes renal agenesis.'],
  ['Prune belly syndrome with absent abdominal muscles', 'This has absent abdominal wall muscles.'],
  ['Neurogenic bladder from spina bifida', 'Imaging shows a urethral obstruction.'],
  ['Folds of tissue in the posterior urethra block urine outflow, causing back pressure on the bladder, ureters and kidneys', 'Correct. Posterior urethral valves are the most common cause of bladder outlet obstruction in male newborns. Obstruction causes a thick-walled, trabeculated bladder, vesicoureteral reflux, bilateral hydronephrosis and kidney damage. Low fetal urine output causes oligohydramnios and pulmonary hypoplasia (Potter sequence). Treatment is valve ablation, but many boys develop chronic kidney disease.']
 ], a:5,
 k:'Posterior urethral valves: male newborns; bladder outlet obstruction → thick bladder, VUR, bilateral hydronephrosis, oligohydramnios, pulmonary hypoplasia; valve ablation; CKD risk.'
},
{
 id:'rn80', s:'Renal', d:'Physiology',
 q:'A 19-year-old man is found to have a blood pressure of 172/104 mm Hg at a pre-participation sports physical, confirmed on three separate occasions over 2 weeks with an appropriately sized cuff in both arms and on ambulatory monitoring, which shows a 24-hour mean of 164/100 mm Hg with preserved nocturnal dipping. He is asymptomatic and physically fit. His father developed hypertension at 24 and had a hemorrhagic stroke at 41, a paternal aunt was diagnosed at 26, and a paternal grandfather died suddenly at 44; no affected family member has had a renal or adrenal tumour. He takes no medication, uses no decongestant, no anabolic steroid, no stimulant and no herbal preparation, and specifically denies licorice and chewing tobacco, with a negative urine screen for glycyrrhizic acid metabolites. Examination shows no Cushingoid features, no abdominal or flank bruit, no radiofemoral delay, no neurofibromas and normal fundi apart from mild arteriolar narrowing. Laboratory studies show a potassium of 2.8 mEq/L on repeated sampling without a tourniquet, a bicarbonate of 31 mEq/L, a sodium of 143 mEq/L, a normal creatinine, a normal thyroid-stimulating hormone, normal plasma metanephrines and a normal overnight dexamethasone suppression test; plasma renin activity is suppressed at 0.2 ng/mL/h and serum aldosterone is also low at 2 ng/dL, giving a low aldosterone-to-renin ratio, and the 24-hour urinary free cortisol and the cortisol-to-cortisone metabolite ratio are normal. CT of the adrenals and renal artery duplex are normal. A 4-week trial of spironolactone 100 mg daily produces no change in blood pressure or potassium, whereas amiloride 10 mg twice daily normalizes both within 2 weeks.',
 labs:[['Blood pressure','172/104 mm Hg, confirmed'],['Potassium','2.8 mEq/L'],['Bicarbonate','31 mEq/L'],['Plasma renin activity','0.2 ng/mL/h'],['Serum aldosterone','2 ng/dL'],['Urinary free cortisol','Normal'],['Cortisol-to-cortisone metabolite ratio','Normal'],['Adrenal CT','Normal'],['Response to spironolactone','None'],['Response to amiloride','Blood pressure and potassium normalized']],
 ask:'Which mechanism best explains his condition?',
 c:[
  ['A gain-of-function mutation keeps epithelial sodium channels (ENaC) in the collecting duct active, independent of aldosterone', 'Correct. Liddle syndrome (autosomal dominant) results from mutations in ENaC subunits that prevent their removal from the cell membrane, increasing sodium reabsorption and potassium and hydrogen secretion. It mimics hyperaldosteronism (hypertension, hypokalemia, metabolic alkalosis) but renin and aldosterone are both low. Spironolactone does not work because aldosterone is not driving it; amiloride or triamterene block ENaC directly.'],
  ['Loss of function of the NKCC2 transporter', 'Bartter syndrome causes normal blood pressure.'],
  ['Deficiency of 11β-hydroxysteroid dehydrogenase 2', 'This (apparent mineralocorticoid excess) responds to spironolactone.'],
  ['An aldosterone-producing adrenal adenoma', 'Aldosterone would be high.'],
  ['Glucocorticoid-remediable aldosteronism', 'Aldosterone would be high.'],
  ['Renal artery stenosis activating renin', 'Renin would be high.']
 ], a:0,
 k:'Liddle syndrome: AD ENaC gain of function → HTN, hypokalemia, alkalosis with LOW renin and LOW aldosterone; treat with amiloride/triamterene (not spironolactone).'
},
{
 id:'rn81', s:'Renal', d:'Immunology',
 q:'A 14-year-old boy is brought to the clinic because of dark urine and puffy eyelids for 2 weeks. He has had no sore throat or skin infection in the past 2 months. He had similar dark urine for a few days last year that went away on its own. He takes no medications. Blood pressure is 148/94 mm Hg. There is mild periorbital and ankle edema. Examination of the fundi shows scattered yellow-white deposits near the macula. Urinalysis shows 3+ protein, 3+ blood and red blood cell casts. A kidney biopsy is performed. Light microscopy shows a membranoproliferative pattern with thickened capillary walls and mesangial hypercellularity. Immunofluorescence shows bright C3 staining along capillary walls with no IgG, IgA, IgM or C1q. Electron microscopy shows ribbon-like, very dense deposits within the glomerular basement membrane itself.',
 labs:[['Serum C3','28 mg/dL (normal 90–180)'],['Serum C4','24 mg/dL (normal 10–40)'],['Antistreptolysin O titer','Normal'],['Antinuclear antibodies','Negative'],['Hepatitis B and C serology','Negative'],['Serum creatinine','1.4 mg/dL'],['24-hour urine protein','3.6 g']],
 ask:'Which mechanism most likely underlies this disease?',
 c:[
  ['Classical pathway activation by anti-dsDNA immune complexes', 'Lupus nephritis lowers both C3 and C4 and shows "full house" immunoglobulin staining.'],
  ['A mutation in type IV collagen α5 chains causing splitting of the GBM', 'Alport syndrome shows basket-weave GBM on EM with normal complement.'],
  ['Antibodies against type IV collagen in the glomerular basement membrane', 'Anti-GBM disease shows linear IgG, not C3-only staining.'],
  ['Immune complexes of hepatitis C antigen with cryoglobulins in subendothelial deposits', 'Immunoglobulin-associated MPGN would stain for IgG/IgM; hepatitis serology is negative.'],
  ['An autoantibody (C3 nephritic factor) that stabilizes the alternative pathway C3 convertase (C3bBb), causing uncontrolled C3 activation', 'Correct. C3 glomerulopathy, including dense deposit disease, results from dysregulation of the alternative complement pathway. C3 nephritic factor is an IgG autoantibody that binds and stabilizes C3bBb so it resists breakdown by factor H, causing continuous C3 consumption. Biopsy shows C3 deposits without immunoglobulin; in dense deposit disease, EM shows dense ribbons inside the GBM. Low C3 with normal C4 points to the alternative pathway. Associations include partial lipodystrophy and drusen-like retinal deposits.'],
  ['Immune complexes of streptococcal antigens deposited beneath the podocytes', 'Poststreptococcal GN shows subepithelial humps and IgG with C3; ASO is normal and there was no recent infection.'],
  ['Mesangial deposits of galactose-deficient IgA1', 'IgA nephropathy shows mesangial IgA and usually normal complement.']
 ], a:4,
 k:'C3 glomerulopathy/dense deposit disease: C3 nephritic factor stabilizes C3bBb → alternative pathway activation; C3-only IF, ↓C3 with normal C4; dense ribbons in GBM.'
},
{
 id:'rn82', s:'Renal', d:'Pathology',
 q:'A 63-year-old man undergoes CT of the abdomen for 3 months of mechanical low back pain that began after moving furniture. The imaging shows no vertebral abnormality but incidentally reveals a well-circumscribed 5 cm mass arising from the cortex of the lower pole of the right kidney. The mass is homogeneous, enhances avidly in the corticomedullary phase, and contains a central stellate area of low attenuation radiating toward the periphery like the spokes of a wheel; there is no macroscopic fat, no calcification, no perinephric stranding, no renal vein thrombus and no retroperitoneal lymphadenopathy. He has never had hematuria, flank pain, fever, night sweats or weight loss, and he has no family history of kidney tumors, tuberous sclerosis or von Hippel-Lindau disease. He has smoked occasionally in the past and his blood pressure is well controlled on amlodipine. On examination there is no palpable flank mass, no varicocele and no supraclavicular adenopathy. Laboratory studies including hemoglobin, calcium, liver enzymes and urinalysis are normal, and chest CT shows no pulmonary nodules. Because imaging features cannot reliably exclude malignancy, he undergoes a partial nephrectomy with a 1 cm margin. The resected specimen shows a well-demarcated, unencapsulated tumor with a homogeneous mahogany brown cut surface and a central fibrous scar, with no hemorrhage or necrosis. Histologic sections show nests and tubules of uniform round cells with densely eosinophilic granular cytoplasm, round regular nuclei with evenly dispersed chromatin and small central nucleoli, set in a loose hypocellular stroma; mitoses are absent. Electron microscopy shows the cytoplasm packed with mitochondria.',
 ex:[{t:'table',title:'Pathology',head:['Feature','Finding'],rows:[['Cells','Large eosinophilic cells with granular cytoplasm'],['Electron microscopy','Cytoplasm packed with mitochondria'],['Origin','Intercalated cells of collecting duct'],['Invasion','None']]}],
 labs:[['Tumor size','5 cm'],['Hemoglobin','14.6 g/dL'],['Calcium','9.6 mg/dL'],['Creatinine','1.0 mg/dL'],['Urinalysis','no blood or protein'],['LDH','182 U/L'],['Alkaline phosphatase','72 U/L'],['Chest CT','no nodules'],['Cut surface','mahogany brown with central scar'],['Electron microscopy','mitochondria-rich cytoplasm']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is Wilms tumor of childhood', 'This occurs in young children.'],
  ['It is papillary renal cell carcinoma', 'Papillary RCC forms papillae with foamy macrophages.'],
  ['It is clear cell renal cell carcinoma linked to VHL', 'Clear cell RCC has clear cytoplasm and is golden yellow.'],
  ['It is a benign oncocytoma, which can look like renal cell carcinoma on imaging and is often removed for diagnosis', 'Correct. Renal oncocytoma is a benign tumor from collecting duct intercalated cells, made of large eosinophilic cells packed with mitochondria (granular pink cytoplasm), often brown with a central scar. It is usually found incidentally and does not metastasize. Because it is hard to distinguish from chromophobe or other RCC on imaging, it is often resected.'],
  ['It is angiomyolipoma linked to tuberous sclerosis', 'AML contains fat, vessels and smooth muscle.'],
  ['It is urothelial carcinoma of the renal pelvis', 'The mass is in the cortex, not the pelvis.']
 ], a:3,
 k:'Renal oncocytoma: benign, from intercalated cells; eosinophilic cells packed with mitochondria, mahogany brown, central scar; often resected because it mimics RCC.'
},
{
 id:'rn83', s:'Renal', d:'Microbiology',
 q:'A 32-year-old man returns from a whitewater rafting trip in Hawaii after heavy rains. Ten days later he has high fever, severe muscle pain in his calves, headache and red eyes without discharge. He initially improves, then becomes jaundiced with dark urine and decreased urine output. Exam shows conjunctival suffusion and calf tenderness.',
 labs:[['Creatinine','4.2 mg/dL'],['Bilirubin','11.8 mg/dL'],['ALT','92 U/L'],['Platelets','48,000/mm³'],['CK','2,800 U/L'],['Urinalysis','Protein, granular casts']],
 ask:'Which statement about the cause of his illness is most accurate?',
 c:[
  ['It is a gram-negative rod spread by flea bites', 'This is plague.'],
  ['It is a spirochete shed in animal urine that enters through skin or mucous membranes from contaminated water', 'Correct. Leptospirosis (Leptospira interrogans) is acquired from water or soil contaminated with urine of infected animals (rats, dogs), especially after flooding or freshwater sports in tropical areas. It causes fever, myalgias (calves), conjunctival suffusion and headache; severe Weil disease adds jaundice, kidney failure (interstitial nephritis and tubular injury) and bleeding. Treat with doxycycline or penicillin/ceftriaxone.'],
  ['It is a virus spread by mosquitoes causing hemorrhagic fever', 'Dengue and yellow fever don\'t fit the water exposure and calf pain.'],
  ['It is a protozoan in red blood cells spread by ticks', 'This is babesiosis.'],
  ['It is hepatitis A spread by contaminated food', 'Hepatitis A does not cause kidney failure and calf pain.'],
  ['It is a fluke that penetrates skin in fresh water and lives in bladder veins', 'This is schistosomiasis.']
 ], a:1,
 k:'Leptospirosis: animal urine in water (flooding, rafting); fever, calf myalgia, conjunctival suffusion; Weil disease = jaundice + AKI + bleeding; doxycycline/penicillin.'
},
{
 id:'rn84', s:'Renal', d:'Physiology',
 q:'A 9-year-old girl is brought to the clinic because of muscle cramps, frequent urination and two episodes of kidney stones over the past year. Her parents are first cousins. She has been thirsty and wakes at night to urinate. She takes no medications. Height is at the 15th percentile. Blood pressure is 102/64 mm Hg. Chvostek sign is present. Renal ultrasonography shows bright medullary echoes consistent with medullary nephrocalcinosis in both kidneys. Genetic testing later finds a homozygous loss-of-function variant in a gene encoding a tight junction protein expressed in the thick ascending limb of the loop of Henle.',
 labs:[['Serum sodium','139 mEq/L'],['Serum potassium','4.0 mEq/L'],['Serum bicarbonate','25 mEq/L'],['Serum calcium','8.9 mg/dL'],['Serum magnesium','0.9 mg/dL (normal 1.5–2.0)'],['Serum creatinine','0.9 mg/dL (high for age)'],['PTH','98 pg/mL (normal 10–65)'],['24-hour urine calcium','6.8 mg/kg (normal <4)'],['Fractional excretion of magnesium','14% (expected <2% when serum magnesium is low)'],['Urine osmolality after overnight fluid restriction','360 mOsm/kg']],
 ask:'Which process in the thick ascending limb is most directly impaired?',
 c:[
  ['Transcellular calcium reabsorption through TRPV5 channels regulated by PTH', 'TRPV5-mediated calcium transport is in the distal convoluted tubule, not the TAL.'],
  ['Activation of the calcium-sensing receptor on the basolateral membrane', 'Gain of function of the calcium-sensing receptor lowers TAL cation reabsorption, but it causes hypocalcemia with low PTH, not this picture with high PTH.'],
  ['Na⁺-K⁺-2Cl⁻ cotransport across the apical membrane', 'NKCC2 loss (Bartter syndrome) causes hypokalemic metabolic alkalosis; her potassium and bicarbonate are normal.'],
  ['Apical magnesium entry through TRPM6 channels', 'TRPM6 is in the distal convoluted tubule and intestine; its loss causes hypomagnesemia with secondary hypocalcemia, but not hypercalciuria or nephrocalcinosis.'],
  ['Apical potassium recycling through ROMK channels', 'ROMK loss is another Bartter type, with salt wasting and hypokalemic alkalosis (or transient hyperkalemia in newborns).'],
  ['Basolateral chloride exit through ClC-Kb channels', 'ClC-Kb loss causes classic Bartter syndrome with hypokalemic alkalosis.'],
  ['Paracellular reabsorption of magnesium and calcium, driven by the lumen-positive voltage, through cation-selective tight junction channels (claudin-16 and claudin-19)', 'Correct. In the thick ascending limb, NKCC2 and potassium recycling through ROMK create a lumen-positive voltage. That voltage pushes Mg²⁺ and Ca²⁺ between cells through tight junction pores made of claudin-16 (paracellin-1) and claudin-19. The TAL reabsorbs most filtered magnesium (about 60–70%), so loss of these claudins causes familial hypomagnesemia with hypercalciuria and nephrocalcinosis. The medullary calcium deposits and progressive damage impair concentrating ability, and chronic kidney disease can follow.']
 ], a:6,
 k:'TAL Mg²⁺/Ca²⁺ reabsorption is paracellular (lumen-positive voltage, claudin-16/19); loss → familial hypomagnesemia, hypercalciuria, nephrocalcinosis. TAL reabsorbs most filtered Mg.'
},
{
 id:'rn85', s:'Renal', d:'Pathology',
 q:'A 4-year-old girl is brought to the emergency department because she has not passed urine for 18 hours. Nine days ago, two days after a family visit to a petting zoo where she fed goats and calves and ate a hamburger at the snack bar, she developed crampy abdominal pain and watery diarrhea that became grossly bloody by the second day and lasted 3 days. She never had a high fever, and the diarrhea resolved; she seemed to be recovering until 2 days ago, when she became progressively pale, listless and irritable, with puffiness around her eyes. Her parents also noticed small purple spots and bruises on her shins that she does not remember bumping. She has received no antibiotics or antimotility agents. On examination her temperature is 36.9°C, heart rate 136/min, blood pressure 118/78 mm Hg (above the 95th percentile for age), and she is pale with scleral icterus, periorbital edema and scattered petechiae and small ecchymoses over both lower legs. The abdomen is soft and mildly tender without hepatosplenomegaly, and she is drowsy but has no focal neurologic deficit or seizure activity. Peripheral blood smear shows numerous schistocytes and helmet cells with polychromasia and markedly reduced platelets. The direct antiglobulin test is negative and coagulation studies including prothrombin time, activated partial thromboplastin time and fibrinogen are normal. Stool culture on sorbitol-MacConkey agar grows a sorbitol-non-fermenting Escherichia coli, and stool Shiga toxin immunoassay is positive. ADAMTS13 activity sent at presentation later returns at 62%.',
 labs:[['Hemoglobin','6.8 g/dL'],['Platelets','38,000/mm³'],['Schistocytes','numerous'],['LDH','2,240 U/L'],['Haptoglobin','<10 mg/dL'],['Total bilirubin','2.8 mg/dL (indirect)'],['Creatinine','3.4 mg/dL'],['Direct antiglobulin test','negative'],['PT/aPTT/fibrinogen','normal'],['ADAMTS13 activity','62%']],
 ask:'Which mechanism best explains her kidney failure?',
 c:[
  ['Antibodies against ADAMTS13 allow large vWF multimers', 'This is acquired TTP, more common in adults with neurologic symptoms.'],
  ['Disseminated intravascular coagulation consumes clotting factors', 'PT and aPTT are normal.'],
  ['Shiga toxin damages glomerular endothelial cells, causing microthrombi that consume platelets and shear red cells', 'Correct. Hemolytic uremic syndrome follows infection with Shiga toxin-producing E. coli (O157:H7, from undercooked beef, petting zoos, produce). Shiga toxin inactivates the 60S ribosome in endothelial cells (Gb3 receptors are dense in glomeruli), causing thrombotic microangiopathy: microangiopathic hemolytic anemia with schistocytes, thrombocytopenia and acute kidney injury. Coagulation tests are normal and DAT is negative. Treatment is supportive (dialysis if needed); antibiotics may increase toxin release.'],
  ['Autoantibodies against red cells cause hemolysis', 'DAT is negative.'],
  ['Dehydration from diarrhea causes prerenal failure only', 'Hemolysis, schistocytes and low platelets indicate HUS.'],
  ['IgA immune complexes deposit in the mesangium', 'This causes IgA nephropathy without hemolysis.']
 ], a:2,
 k:'HUS: Shiga toxin E. coli O157:H7 → endothelial damage (Gb3) → MAHA (schistocytes), thrombocytopenia, AKI; normal PT/aPTT, DAT−; supportive care; avoid antibiotics.'
},
{
 id:'rp86', s:'Reproductive', d:'Anatomy',
 q:'A 3-day-old boy born at 39 weeks by spontaneous vaginal delivery is examined before discharge. The pregnancy was uncomplicated; the mother took prenatal vitamins and no other medications, and she denies alcohol or tobacco use. Birth weight was 3,350 g. On examination the infant is vigorous and well perfused, with a normal palate, normal anus, and no dysmorphic facial features. Genital examination shows a urethral meatus opening on the ventral surface of the penis just proximal to the corona, a ventral curvature of the penile shaft that becomes obvious when the shaft is gently stretched, and a dorsally hooded foreskin that is deficient on the ventral side. Both testes are palpable in the scrotum. The scrotum is normally rugated and symmetric, and there is no bifid appearance. The urinary stream, observed during the examination, is directed downward and is otherwise forceful and continuous. A second newborn boy in the adjacent bassinet has a urethral meatus opening on the dorsal surface of the penis together with a lower abdominal wall defect through which the posterior bladder wall is exposed and continuously weeping urine. The neonatologist asks the medical student to explain the embryologic basis of the first infant\'s finding and to counsel the parents about why circumcision should be deferred until a pediatric urologist has evaluated him.',
 labs:[['Sodium','139 mEq/L (135-145)'],['Potassium','4.6 mEq/L (3.5-5.0)'],['Chloride','104 mEq/L (98-107)'],['Bicarbonate','22 mEq/L (22-28)'],['Creatinine','0.4 mg/dL (0.3-1.0)'],['Glucose','68 mg/dL (60-100)'],['17-hydroxyprogesterone','62 ng/dL (<200)'],['Testosterone','168 ng/dL (newborn surge 75-400)'],['Karyotype','46,XY'],['Renal ultrasound','Normal kidneys, no hydronephrosis']],
 ask:'Which statement best explains Baby A\'s condition?',
 c:[
  ['Persistence of the urachus', 'This causes urine leakage at the umbilicus.'],
  ['Failure of the processus vaginalis to close', 'This causes hernia or hydrocele.'],
  ['Failure of the labioscrotal swellings to fuse', 'This affects the scrotum.'],
  ['Abnormal positioning of the genital tubercle', 'This causes epispadias (Baby B).'],
  ['Failure of the urethral folds to fuse on the ventral side of the penis', 'Correct. Hypospadias (ventral urethral opening) results from incomplete fusion of the urethral folds, often from low androgen effect during development. It is more common than epispadias and is often linked to chordee and cryptorchidism; circumcision is delayed because the foreskin is used in repair. Epispadias (dorsal opening) results from faulty positioning of the genital tubercle and is linked to bladder exstrophy (Baby B).'],
  ['Excess DHT action on the penis', 'Hypospadias is linked to reduced androgen action.']
 ], a:4,
 k:'Hypospadias: ventral opening, failed urethral fold fusion (↓androgen effect); chordee, cryptorchidism; delay circumcision. Epispadias: dorsal, genital tubercle malposition, bladder exstrophy.'
},
{
 id:'rp87', s:'Reproductive', d:'Pathology',
 q:'A 58-year-old man comes to his primary care physician because of a lump under his left nipple that he first noticed 2 months ago while showering. The lump has not changed in size, is not tender, and has not been associated with any discharge, but over the past 3 weeks he has noticed that the nipple itself appears pulled inward. He takes no medications, drinks two beers on weekends, and has no history of liver disease, marijuana use or testicular problems. His mother died of ovarian cancer at 62, his maternal grandmother had ovarian cancer, his sister was diagnosed with breast cancer at 41, and a maternal uncle had pancreatic cancer. On examination the left breast contains a 2-cm hard, immobile mass fixed to the overlying skin directly beneath the areola, with flattening and retraction of the nipple. A single 1.5-cm firm, nontender node is palpable in the left axilla. The right breast and both testes are normal, and there is no gynecomastia, palmar erythema or spider angiomata. Mammography shows a spiculated subareolar mass, and ultrasound-guided core biopsy demonstrates invasive ductal carcinoma, grade 2, that is estrogen receptor positive and HER2 negative. He is referred for genetic counseling before surgery.',
 labs:[['Hemoglobin','14.6 g/dL (13.5-17.5)'],['Leukocytes','7,100/mm3 (4,500-11,000)'],['Platelets','248,000/mm3 (150,000-400,000)'],['AST','26 U/L (10-40)'],['ALT','24 U/L (10-40)'],['Alkaline phosphatase','84 U/L (36-120)'],['Total bilirubin','0.8 mg/dL (0.1-1.0)'],['Calcium','9.6 mg/dL (8.5-10.2)'],['Testosterone','420 ng/dL (300-1,000)'],['Estradiol','28 pg/mL (10-40)']],
 ask:'Which inherited mutation most increases this man\'s risk of breast cancer?',
 c:[
  ['MLH1', 'This causes Lynch syndrome.'],
  ['BRCA2', 'Correct. Male breast cancer is rare (about 1% of breast cancers) and usually invasive ductal, ER-positive, often presenting as a firm subareolar mass with nipple retraction. Risk factors: BRCA2 mutations (greatest), BRCA1, Klinefelter syndrome, high estrogen (cirrhosis, obesity), radiation and family history. BRCA2 carriers also have higher risks of prostate and pancreatic cancer.'],
  ['RET', 'This causes MEN2.'],
  ['CDH1', 'This raises risk of lobular breast cancer and diffuse gastric cancer, but not most in male breast cancer.'],
  ['APC', 'This causes familial adenomatous polyposis.'],
  ['NF1', 'This causes neurofibromatosis type 1.']
 ], a:1,
 k:'Male breast cancer: subareolar mass, nipple retraction, ER+ invasive ductal; BRCA2 (biggest risk), Klinefelter, high estrogen; BRCA2 also prostate/pancreas.'
},
{
 id:'rp88', s:'Reproductive', d:'Histology',
 q:'During a histology laboratory session, students examine a hematoxylin and eosin section of an ovary removed prophylactically from a 25-year-old woman on day 11 of a regular 28-day menstrual cycle. Under low power they identify a surface layer of cuboidal epithelium, a dense fibrous tunica albuginea beneath it, a cortex containing follicles at several stages of development embedded in a cellular spindle-cell stroma, and a vascular medulla. Within the cortex, numerous small structures lie immediately beneath the tunica, each consisting of a primary oocyte surrounded by a single layer of flattened squamous cells. Deeper in the cortex, a larger structure shows an oocyte encircled by several concentric layers of cuboidal cells, separated from the oocyte by a thick, homogeneous, strongly eosinophilic glycoprotein coat through which slender cytoplasmic processes pass. The largest structure in the section measures 18 mm and contains a single large fluid-filled cavity; the oocyte sits eccentrically on a mound of cells projecting into the cavity and is immediately surrounded by a radiating corona of cells, while the wall of the cavity is lined by a stratified layer of cells resting on a basement membrane, outside of which lies a layer of spindled and then more loosely arranged vascularized cells. No corpus luteum is present in this section.',
 labs:[['Cycle day','11'],['Estradiol','240 pg/mL (follicular 20-150)'],['LH','6.8 mIU/mL (follicular 2.4-12.6)'],['FSH','5.4 mIU/mL (follicular 3.5-12.5)'],['Progesterone','0.6 ng/mL (luteal 5-20)'],['Inhibin B','120 pg/mL (follicular 40-200)'],['Anti-mullerian hormone','3.1 ng/mL (1.0-4.0)'],['Dominant follicle diameter','18 mm (preovulatory 18-24)'],['Endometrial thickness','9 mm'],['Testosterone','38 ng/dL (15-70)']],
 ask:'In the largest follicle, which cells convert androgens to estrogen?',
 c:[
  ['Corpus luteum cells', 'The corpus luteum forms after ovulation.'],
  ['Leydig cells', 'These are testicular cells.'],
  ['The oocyte', 'The oocyte does not make most estrogen.'],
  ['Granulosa cells, under FSH stimulation, using aromatase on androgens made by theca cells', 'Correct. The two-cell, two-gonadotropin model: LH stimulates theca interna cells to make androgens from cholesterol; FSH stimulates granulosa cells to convert those androgens to estradiol by aromatase. Follicle stages: primordial (flat cells), primary (cuboidal granulosa, zona pellucida), secondary (antrum begins), Graafian (large antrum, cumulus oophorus, corona radiata). The oocyte is arrested in prophase I until the LH surge.'],
  ['Stromal cells outside the follicle', 'These are not the main source.'],
  ['Theca interna cells, under LH stimulation', 'Theca cells make androgens.']
 ], a:3,
 k:'Ovarian follicles: primordial → primary (zona pellucida) → secondary (antrum) → Graafian. LH → theca androgens; FSH → granulosa aromatase → estradiol. Oocyte arrested in prophase I.'
},
{
 id:'rp89', s:'Reproductive', d:'Pharmacology',
 q:'A 72-year-old man has prostate adenocarcinoma with metastases to the lumbar spine and pelvis. PSA is 86 ng/mL. He has moderate back pain but no weakness or numbness. His oncologist plans androgen deprivation with a long-acting drug given by injection every 3 months that is a synthetic analog of a hypothalamic peptide. The oncologist also prescribes a daily oral drug to be started 1 week before the first injection and continued for the first several weeks, explaining that it prevents a dangerous problem that could otherwise occur during the first 2 weeks of treatment. Three months later his testosterone is in the castrate range, PSA has fallen to 3 ng/mL, and he reports hot flashes and loss of libido.',
 ask:'Why is the oral drug given at the start of treatment, and how does it work?',
 c:[
  ['The oral drug inhibits aromatase so estrogen does not rise during the flare', 'Aromatase inhibitors are used in breast cancer, not to prevent flare.'],
  ['The injected drug is a GnRH antagonist that causes immediate androgen withdrawal, and the oral drug prevents hot flashes', 'Antagonists cause no flare; the oral drug is not for hot flashes.'],
  ['The oral drug is a long-acting estrogen that suppresses LH before the injection works', 'Estrogens can suppress LH but carry clot risk and are not the standard flare blockers.'],
  ['The oral drug inhibits CYP17 to stop adrenal androgen production, which the injection increases', 'Abiraterone inhibits CYP17 and is used for advanced disease, but the reason here is the initial flare.'],
  ['The oral drug inhibits 5α-reductase, preventing conversion of the injected drug into DHT', 'The injected drug is a peptide, not an androgen; 5α-reductase inhibitors treat BPH.'],
  ['The injected GnRH agonist (leuprolide) first stimulates LH release and causes a testosterone surge ("flare") that can worsen bone pain or cause cord compression; the oral drug (bicalutamide or flutamide) blocks androgen receptors during this period', 'Correct. Continuous exposure to a GnRH agonist first stimulates gonadotrophs (flare), then downregulates and desensitizes pituitary GnRH receptors, so LH and testosterone fall to castrate levels within weeks. During the flare, an androgen receptor antagonist protects against tumor growth. GnRH antagonists (degarelix, relugolix) lower testosterone immediately without a flare. Side effects of androgen deprivation include hot flashes, loss of libido, osteoporosis, metabolic syndrome and anemia.'],
  ['The oral drug blocks the injected drug from binding pituitary receptors until levels stabilize', 'That would block the treatment itself.']
 ], a:5,
 k:'Prostate cancer ADT: GnRH agonist (leuprolide) continuous → initial LH/testosterone flare then suppression; add AR antagonist (flutamide, bicalutamide) for flare; GnRH antagonists no flare; abiraterone CYP17.'
},
{
 id:'rp90', s:'Reproductive', d:'Pathology',
 q:'A 71-year-old man is referred to urology because of painless enlargement of the right testis that he first noticed 2 months ago. Over the same period he has had drenching night sweats three or four times a week and has lost 5 kg without trying. He denies fever, dysuria, urethral discharge, trauma or prior sexually transmitted infection. He has hypertension treated with amlodipine and had an inguinal hernia repair 20 years ago. On examination the right testis is diffusely firm and enlarged to roughly twice normal size without a discrete nodule, does not transilluminate, and is nontender; careful palpation of the left testis reveals a separate 1-cm firm area. There is no inguinal or supraclavicular lymphadenopathy, the liver and spleen are not enlarged, and there are no skin lesions. Scrotal ultrasound shows diffuse hypoechoic infiltration replacing both testes with increased vascularity and no calcifications or cystic areas. Serum alpha-fetoprotein and beta-hCG are within normal limits. Right radical inguinal orchiectomy is performed, and histologic sections show sheets of large atypical lymphoid cells with vesicular nuclei and prominent nucleoli that permeate between seminiferous tubules while sparing the tubular lumens; the cells are CD20 positive, CD3 negative, and show a high proliferation index.',
 labs:[['Hemoglobin','11.8 g/dL (13.5-17.5)'],['Leukocytes','8,200/mm3 (4,500-11,000)'],['Platelets','196,000/mm3 (150,000-400,000)'],['Lactate dehydrogenase','488 U/L (120-250)'],['Alpha-fetoprotein','3 ng/mL (<10)'],['Beta-hCG','Less than 2 mIU/mL (<5)'],['Creatinine','1.1 mg/dL (0.6-1.2)'],['Calcium','9.5 mg/dL (8.5-10.2)'],['Uric acid','7.8 mg/dL (3.5-7.2)'],['Beta-2 microglobulin','3.9 mg/L (0.8-2.2)']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is a yolk sac tumor with high AFP', 'AFP is normal and the patient is older.'],
  ['It is a Leydig cell tumor with Reinke crystals', 'The tumor is CD20+ lymphoid.'],
  ['It is testicular lymphoma, the most common testicular tumor in men over 60, often bilateral and usually diffuse large B-cell type', 'Correct. Primary testicular lymphoma (usually DLBCL) is the most common testicular malignancy in older men, often bilateral, with B symptoms and normal germ cell markers. It can spread to the CNS and the other testis, so treatment includes R-CHOP, CNS prophylaxis and radiation to the opposite testis. Germ cell tumors occur mainly in men aged 15–35.'],
  ['It is metastatic prostate cancer', 'The cells are lymphoid.'],
  ['It is a seminoma, the most common tumor at this age', 'Seminomas peak in men aged 25–45.'],
  ['It is choriocarcinoma with high hCG', 'hCG is normal.']
 ], a:2,
 k:'Testicular lymphoma: most common testicular cancer >60, often bilateral, DLBCL (CD20+), normal AFP/hCG; R-CHOP + CNS prophylaxis.'
},
{
 id:'rp91', s:'Reproductive', d:'Microbiology',
 q:'A 36-year-old man comes to a travel medicine clinic because of genital lesions that have slowly enlarged over the past 2 months. He returned 4 months ago from an 8-month engineering assignment in rural Papua New Guinea, where he had unprotected intercourse with several local partners. The lesions began as firm painless nodules and have progressively ulcerated; they do not hurt, but they bleed readily when he dries himself after bathing, and he has noticed a swelling in the right groin. He has had no fever, night sweats, weight loss, urethral discharge, dysuria, rash on the palms or soles, oral ulcers or joint pain. He takes no medications and has no history of sexually transmitted infection. On examination the vital signs are normal. Over the dorsal and lateral shaft of the penis there are three well-demarcated, raised ulcers measuring 1 to 3 cm with beefy-red, granular, highly vascular bases and rolled borders; they bleed with gentle swabbing and are entirely nontender. There is no undermined ulcer edge and no vesicle. In the right inguinal region there is a 3-cm firm subcutaneous swelling that is continuous with the skin and represents a granulomatous mass rather than a true enlarged lymph node, and no groove sign is present. A crushed tissue smear from the ulcer base stained with Giemsa shows clusters of dark, bipolar-staining intracytoplasmic rods within large mononuclear cells.',
 labs:[['Giemsa crush preparation','Donovan bodies within macrophages'],['Dark-field microscopy','No spirochetes'],['Rapid plasma reagin','Nonreactive'],['Treponemal antibody','Negative'],['HSV PCR of ulcer','Negative'],['Chlamydia trachomatis L-serovar NAAT','Negative'],['HIV antigen/antibody','Negative'],['Haemophilus ducreyi culture','No growth'],['Leukocytes','7,600/mm3 (4,500-11,000)'],['Hemoglobin','14.9 g/dL (13.5-17.5)']],
 ask:'Which organism is most likely responsible?',
 c:[
  ['Klebsiella granulomatis', 'Correct. Granuloma inguinale (donovanosis) is caused by Klebsiella (formerly Calymmatobacterium) granulomatis in tropical areas. It causes painless, beefy-red, friable ulcers that grow slowly and pseudobuboes (subcutaneous granulomas). Donovan bodies (bipolar rods inside macrophages) are seen on Giemsa or Wright stain. Treat with azithromycin. Untreated, it can cause scarring and genital lymphedema.'],
  ['Haemophilus ducreyi', 'Chancroid ulcers are painful with true buboes.'],
  ['Chlamydia trachomatis L1–L3', 'LGV causes painful lymph nodes after a small ulcer.'],
  ['Treponema pallidum', 'Syphilis chancres are clean-based and RPR would usually be reactive.'],
  ['Yersinia pestis', 'Plague causes painful buboes and sepsis.'],
  ['Herpes simplex virus', 'HSV causes painful vesicles.']
 ], a:0,
 k:'Granuloma inguinale: Klebsiella granulomatis (tropics); painless beefy-red friable ulcers, pseudobuboes, Donovan bodies; azithromycin.'
},
{
 id:'rp92', s:'Reproductive', d:'Microbiology',
 q:'A 34-year-old man comes to the emergency department because of 2 days of fever to 39.4 C with shaking chills, burning with urination, urinary frequency every 30 to 60 minutes, and a deep aching pain between the scrotum and the anus that worsens when he sits. Over the past several hours he has had progressive difficulty initiating his stream and now feels that he cannot empty his bladder at all. He has no flank pain, no urethral discharge and no penile lesions. He began a relationship with a new sexual partner 6 weeks ago and reports inconsistent condom use. He has no history of urinary tract infection, instrumentation, prostate biopsy or diabetes, and takes no medications. On examination he appears uncomfortable, with a temperature of 39.2 C, pulse 108/min and blood pressure 126/76 mm Hg. The abdomen is soft with suprapubic fullness and tenderness to palpation, and bladder ultrasound shows 420 mL of retained urine. The external genitalia are normal, both testes and epididymides are nontender, and there is no inguinal adenopathy. A single gentle digital rectal examination reveals a markedly tender, warm, edematous and boggy prostate; the examiner stops immediately and does not massage the gland or express prostatic secretions.',
 labs:[['Temperature','39.2 C (36.5-37.5)'],['Leukocytes','17,400/mm3 (4,500-11,000)'],['Neutrophils','84% (40-70)'],['Urinalysis leukocyte esterase','Positive'],['Urinalysis nitrites','Positive'],['Urine microscopy','60-80 leukocytes/hpf, gram-negative rods'],['Creatinine','1.1 mg/dL (0.6-1.2)'],['Prostate-specific antigen','18.6 ng/mL (<4)'],['Blood cultures','Gram-negative rods, 2 of 2 bottles'],['Nucleic acid amplification (urine)','Negative for gonorrhea and chlamydia']],
 ask:'Which statement about this condition is most accurate?',
 c:[
  ['The high PSA indicates he needs a prostate biopsy now', 'PSA rises with inflammation; recheck after treatment.'],
  ['It is epididymitis', 'The prostate, not the epididymis, is tender.'],
  ['It is chronic pelvic pain syndrome without infection', 'He has fever and a positive culture.'],
  ['It is benign prostatic hyperplasia', 'BPH does not cause fever or a tender prostate.'],
  ['It is prostate adenocarcinoma', 'Cancer is usually painless and occurs in older men.'],
  ['It is acute bacterial prostatitis, most often from gram-negative rods like E. coli, and prostate massage should be avoided because it can spread infection', 'Correct. Acute bacterial prostatitis causes fever, dysuria, frequency, obstructive symptoms and perineal pain with a tender, boggy prostate. In older men it is usually from E. coli and other gram-negative rods; in younger sexually active men, N. gonorrhoeae and C. trachomatis should also be considered. Vigorous massage can cause bacteremia. Treat with a fluoroquinolone or TMP-SMX for several weeks. PSA rises temporarily and should not be used for cancer screening during infection.']
 ], a:5,
 k:'Acute bacterial prostatitis: fever, dysuria, perineal pain, tender boggy prostate; E. coli (older), consider STI (young); avoid massage; fluoroquinolone/TMP-SMX for weeks; PSA transiently high.'
},
{
 id:'rp93', s:'Reproductive', d:'Pathology',
 q:'A 66-year-old Black man has a PSA of 9.8 ng/mL on screening, up from 4.1 two years ago. He has mild urinary hesitancy. Digital rectal exam shows a hard nodule in the posterior part of the prostate. MRI shows a suspicious lesion in the peripheral zone, and targeted biopsy is done.',
 ex:[{t:'table',title:'Biopsy',head:['Feature','Finding'],rows:[['Glands','Small, crowded glands infiltrating stroma'],['Basal cell layer','Absent (p63 and high-molecular-weight keratin negative)'],['Nuclei','Prominent nucleoli'],['AMACR','Positive'],['Gleason score','4 + 3 = 7']]}],
 ask:'Which statement about this cancer is most accurate?',
 c:[
  ['It does not depend on androgens', 'Most prostate cancers are androgen dependent at first.'],
  ['Malignant glands keep a prominent basal cell layer', 'The basal layer is lost in cancer.'],
  ['It is usually a squamous cell carcinoma', 'Most are adenocarcinomas.'],
  ['It spreads mainly to the liver with lytic lesions', 'It spreads mainly to bone with blastic lesions.'],
  ['It arises most often in the peripheral zone, is androgen-dependent, and lacks the basal cell layer of benign glands', 'Correct. Prostate adenocarcinoma usually arises in the peripheral (posterior) zone, where it can be felt on rectal exam; BPH arises in the transition zone. Malignant glands lack a basal cell layer (p63/HMWK negative) and are AMACR positive. Risk factors: age, Black ancestry, family history, BRCA2. Grading uses Gleason score. Advanced disease is treated with androgen deprivation (GnRH agonists/antagonists, androgen receptor blockers). Bone metastases are osteoblastic.'],
  ['It arises in the transition zone and causes early urinary obstruction', 'This describes BPH.']
 ], a:4,
 k:'Prostate adenocarcinoma: peripheral zone (palpable), no basal cells (p63−), AMACR+; Gleason grading; androgen dependent (ADT); blastic bone mets; risk: age, Black ancestry, BRCA2.'
},
{
 id:'rp94', s:'Reproductive', d:'Immunology',
 q:'A 41-year-old man and his 34-year-old wife come to a fertility clinic after 12 months of regular unprotected intercourse without conception. He underwent bilateral vasectomy 6 years ago during his first marriage; after remarrying, he had a microsurgical vasovasostomy 1 year ago. The operative report documents healthy-appearing vasal ends, copious clear vasal fluid containing motile sperm at the testicular end, and patency confirmed by saline irrigation into the bladder, with a tension-free two-layer anastomosis. Postoperative semen analyses at 3, 6 and 12 months have all shown the return of sperm. He has no history of mumps orchitis, testicular torsion, varicocele, chemotherapy, anabolic steroid use, chronic illness or genital infection, takes no medications, and does not use hot tubs or saunas. His wife has regular ovulatory cycles, a normal hysterosalpingogram and a normal ovarian reserve evaluation; she had one prior spontaneous pregnancy with a previous partner. On examination he is well virilized, with bilateral 20-mL testes of normal consistency, palpable and nontender epididymides, a palpable vas on each side with a small firm anastomotic nodule, and no varicocele. Repeat semen analysis shows an adequate concentration of sperm, but a large proportion are bound head-to-head and tail-to-tail in dense clumps, with markedly reduced progressive motility and impaired penetration on a cervical mucus interaction test.',
 labs:[['Semen volume','3.0 mL (>1.5)'],['Sperm concentration','48 million/mL (>15)'],['Progressive motility','18% (>32)'],['Normal morphology','6% (>4)'],['Sperm agglutination','Marked, head-to-head and tail-to-tail'],['Immunobead test, IgG','72% of sperm bound (<20)'],['Mixed antiglobulin reaction','68% (<10)'],['Testosterone','540 ng/dL (300-1,000)'],['FSH','4.1 mIU/mL (1.5-12.4)'],['Leukocytes in semen','0.2 million/mL (<1.0)']],
 ask:'Which mechanism best explains his infertility?',
 c:[
  ['Klinefelter syndrome', 'This causes azoospermia and small testes.'],
  ['Sperm antigens normally hidden behind the blood-testis barrier were exposed to the immune system after vasectomy, producing antisperm antibodies', 'Correct. Sertoli cell tight junctions form the blood-testis barrier, which hides developing sperm (which appear after immune tolerance forms) from the immune system. Vasectomy, trauma, torsion or infection can expose sperm antigens, leading to antisperm antibodies that cause agglutination and poor motility, reducing fertility. Options include intrauterine insemination or IVF with ICSI.'],
  ['Persistent blockage of the vas deferens', 'Sperm are present, so the vas is open.'],
  ['Sertoli cell-only syndrome', 'This causes absent sperm.'],
  ['Varicocele raising scrotal temperature', 'This affects sperm production, not agglutination.'],
  ['Low FSH from pituitary suppression', 'His count is normal.']
 ], a:1,
 k:'Antisperm antibodies: vasectomy/trauma breaches blood-testis barrier (Sertoli tight junctions) → agglutination, poor motility; IUI or IVF with ICSI.'
},
{
 id:'rs79', s:'Respiratory', d:'Pharmacology',
 q:'A 32-year-old woman has severe allergic asthma since childhood, with four exacerbations requiring oral corticosteroids and one requiring hospital admission in the past year despite treatment with high-dose inhaled corticosteroid, a long-acting beta-2 agonist, a long-acting muscarinic antagonist and a leukotriene receptor antagonist, with adherence confirmed by pharmacy refill records and inhaler technique checked and correct. Her symptoms are reliably triggered by house dust and by visiting homes with cats, and skin prick testing shows large wheals to Dermatophagoides pteronyssinus and to cat dander, with specific IgE to both confirmed by serologic assay; she has perennial allergic rhinitis and eczema. Her pre-bronchodilator forced expiratory volume in 1 second is 62% of predicted with 18% reversibility after bronchodilator, her fractional exhaled nitric oxide is 64 ppb, her blood eosinophil count is 320/mm³, and her total serum IgE is 480 IU/mL with a body weight of 68 kg, placing her within the approved dosing table. Chest CT shows no bronchiectasis, Aspergillus-specific IgE and precipitins are negative, a sweat chloride is normal, vocal cord function is normal on laryngoscopy during a symptomatic episode, and she has no gastro-esophageal reflux and is not obese. She is started on a humanized monoclonal antibody given subcutaneously every 4 weeks at a dose calculated from both her body weight and her total IgE concentration, and is observed in the clinic for 2 hours after each of the first three injections and asked to carry an adrenaline autoinjector because of a small risk of anaphylaxis that can occur hours after dosing.',
 labs:[['Total serum IgE','480 IU/mL'],['Body weight','68 kg'],['Blood eosinophil count','320/mm³'],['Fractional exhaled nitric oxide','64 ppb'],['FEV1','62% of predicted'],['Bronchodilator reversibility','18%'],['Specific IgE','Dust mite and cat dander positive'],['Aspergillus studies','Negative'],['Dosing basis','Weight and total IgE'],['Observation after injection','2 hours']],
 ask:'Which mechanism best explains how this drug works?',
 c:[
  ['It blocks the IL-4 receptor alpha chain', 'This describes dupilumab.'],
  ['It blocks leukotriene receptors', 'This describes montelukast.'],
  ['It binds free IgE so it cannot attach to Fc epsilon receptors on mast cells and basophils', 'Correct. Omalizumab is a humanized monoclonal antibody against the Fc region of free IgE, preventing it from binding FcεRI on mast cells and basophils, which also downregulates the receptors. It is used for severe allergic asthma with high IgE and chronic urticaria. Other biologics: mepolizumab/reslizumab (anti-IL-5), benralizumab (anti-IL-5 receptor), dupilumab (anti-IL-4Rα) and tezepelumab (anti-TSLP).'],
  ['It inhibits phosphodiesterase', 'This describes theophylline or roflumilast.'],
  ['It stabilizes mast cell membranes', 'This describes cromolyn.'],
  ['It blocks IL-5 to reduce eosinophils', 'This describes mepolizumab.']
 ], a:2,
 k:'Omalizumab: anti-IgE (binds free IgE) → no FcεRI binding; severe allergic asthma, chronic urticaria; dosed by weight + IgE. Anti-IL-5: mepolizumab; anti-IL-4Rα: dupilumab.'
},
{
 id:'rs80', s:'Respiratory', d:'Pathology',
 q:'A 69-year-old man who worked for 30 years installing insulation in ships has had chest pain, shortness of breath and 8 kg weight loss for 4 months. He never smoked. Chest CT shows a thick, nodular rind of tissue encasing the right lung, a large right pleural effusion and calcified plaques on the diaphragm. Pleural biopsy is done.',
 ex:[{t:'table',title:'Pleural biopsy',head:['Feature','Finding'],rows:[['Pattern','Malignant cells with epithelioid and spindle areas invading fat'],['Calretinin','Positive'],['WT1, cytokeratin 5/6','Positive'],['CEA, TTF-1','Negative'],['Electron microscopy','Long, slender microvilli']]}],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is benign pleural plaque disease', 'Plaques are benign, but biopsy shows invasive malignant cells.'],
  ['It is lung adenocarcinoma spreading to the pleura', 'CEA and TTF-1 are negative and calretinin is positive.'],
  ['It is caused mainly by cigarette smoking', 'Mesothelioma is not linked to smoking.'],
  ['It is tuberculous pleurisy', 'TB shows caseating granulomas.'],
  ['It is a small cell carcinoma', 'Small cell is central with neuroendocrine markers.'],
  ['It is malignant mesothelioma, linked to asbestos exposure, with a long latency and poor prognosis; smoking does not raise its risk', 'Correct. Malignant mesothelioma arises from pleural mesothelial cells, decades after asbestos exposure (shipbuilding, insulation, roofing). It encases the lung with a pleural rind and hemorrhagic effusion. It is calretinin, WT1 and cytokeratin 5/6 positive and has long microvilli on EM (adenocarcinoma has short microvilli and is CEA/TTF-1 positive). Smoking is not a risk factor for mesothelioma, though it multiplies asbestos-related lung cancer risk, which remains more common than mesothelioma in asbestos workers.']
 ], a:5,
 k:'Mesothelioma: asbestos, decades of latency, pleural rind, hemorrhagic effusion; calretinin, WT1, CK5/6+; long microvilli; not smoking-related. Asbestosis + smoking → lung cancer most common.'
},
{
 id:'rs81', s:'Respiratory', d:'Physiology',
 q:'Researchers study the control of breathing in anesthetized, spontaneously breathing dogs. Minute ventilation is measured while the gases the animals breathe, and the fluid bathing the ventral surface of the medulla, are changed. Breathing a gas mixture that raises arterial PCO2 from 40 to 50 mm Hg increases ventilation about fourfold, and most of this response persists after both carotid sinus nerves and both vagus nerves are cut. Breathing 10% oxygen (arterial PO2 45 mm Hg) at constant PCO2 doubles ventilation in intact animals, but this response disappears after the carotid sinus nerves are cut. Perfusing the ventral medullary surface with artificial cerebrospinal fluid of lower pH (with arterial blood gases held constant) increases ventilation, whereas infusing HCl into the blood at constant PCO2 increases ventilation mainly in animals with intact carotid sinus nerves.',
 ex:[{t:'table',title:'Change in minute ventilation',head:['Stimulus','Carotid sinus nerves intact','Carotid sinus nerves cut'],rows:[['PaCO2 40 → 50 mm Hg','×4.0','×3.2'],['PaO2 95 → 45 mm Hg (PaCO2 constant)','×2.0','×1.0'],['Lower pH of fluid on medullary surface','×2.5','×2.4'],['Blood HCl infusion (PaCO2 constant)','×1.8','×1.1']]}],
 ask:'Which statement best explains these results?',
 c:[
  ['Pulmonary stretch receptors in the vagus nerves drive the CO2 response', 'The CO2 response persisted after vagotomy.'],
  ['Blood H⁺ crosses the blood-brain barrier freely and acts mainly on central chemoreceptors', 'HCl infusion acted mainly through the carotid bodies, showing that H⁺ does not reach the CSF easily.'],
  ['Low oxygen stimulates ventilation by lowering cerebrospinal fluid pH', 'Hypoxemia acts on the carotid bodies; CSF pH reflects CO2.'],
  ['Central chemoreceptors in the medulla respond to the H⁺ of cerebrospinal fluid, which follows CO2 because CO2 crosses the blood-brain barrier and H⁺ does not; peripheral chemoreceptors in the carotid bodies sense low PO2 and blood H⁺', 'Correct. Central chemoreceptors near the ventral medulla drive most of the normal response to CO2: CO2 diffuses into CSF, forms carbonic acid and lowers pH. Blood H⁺ and HCO3⁻ cross the barrier poorly, so metabolic acids act mainly through the carotid bodies (glossopharyngeal nerve), which also provide the entire response to hypoxemia (mainly below a PaO2 of about 60 mm Hg). In chronic CO2 retention, CSF bicarbonate rises and the central response blunts, leaving hypoxic drive more important.'],
  ['The CO2 response depends entirely on the carotid bodies', 'Most of the CO2 response persisted after carotid sinus nerve section.'],
  ['Central chemoreceptors respond directly to low arterial PO2, and carotid bodies respond only to CO2', 'The hypoxic response disappeared when the carotid sinus nerves were cut.'],
  ['Aortic bodies are the main sensors of hypoxemia in these animals', 'Cutting the carotid sinus nerves removed the hypoxic response.']
 ], a:3,
 k:'Control of breathing: central chemoreceptors (medulla) sense CSF H⁺ from CO2 (most of CO2 drive); peripheral (carotid bodies, CN IX) sense ↓PaO2 (<60), ↑PaCO2, blood H⁺.'
},
{
 id:'rs82', s:'Respiratory', d:'Microbiology',
 q:'A 15-year-old boy has had a cough for 4 weeks. For the first 10 days he had coryza, sneezing, mild sore throat and a low-grade fever, resembling an ordinary cold, and then the cough changed character. He now has paroxysms of 15 to 25 forceful coughs in a single expiration, during which he cannot draw breath and his face becomes dusky, followed by a sudden loud, high-pitched inspiratory gasp; the paroxysms occur 10 to 15 times a day, are worse at night, and are frequently followed by vomiting of clear mucus. He has broken blood vessels in both conjunctivae and has lost 3 kg. Between paroxysms he feels entirely well, is afebrile, and his chest examination is normal with no tachypnea, no wheeze and no crackles. His parents stopped all vaccinations at age 4 after reading material online, so he has had no pertussis-containing booster, and his 8-week-old cousin, whom he visited twice in the past fortnight, has now been admitted with apnea. Examination shows a temperature of 36.8°C, oxygen saturation of 98%, scattered petechiae above the clavicles and subconjunctival hemorrhages. Chest radiography shows mild perihilar infiltration with no consolidation. A nasopharyngeal swab polymerase chain reaction is positive for a small gram-negative coccobacillus and negative for respiratory viruses and Mycoplasma. The white cell count is 28,000/mm³ with 75% lymphocytes, all small and mature in appearance with no blasts and no atypical reactive forms, and the platelet count, hemoglobin and blood film are otherwise unremarkable.',
 labs:[['Illness duration','4 weeks'],['Catarrhal phase','First 10 days'],['Paroxysms per day','10–15'],['Post-tussive vomiting','Frequent'],['Temperature','36.8°C'],['White blood cells','28,000/mm³'],['Lymphocytes','75%, small and mature'],['Blasts or atypical lymphocytes','None'],['Nasopharyngeal PCR','Positive'],['Vaccination','Stopped at age 4']],
 ask:'Which mechanism best explains his lymphocytosis?',
 c:[
  ['The toxin ADP-ribosylates Gs, permanently activating it', 'This is cholera toxin and E. coli heat-labile toxin.'],
  ['Viral infection of lymphocytes causes them to multiply', 'Pertussis is bacterial; lymphocytes are not infected.'],
  ['A superantigen activates T cells', 'This is toxic shock syndrome toxin.'],
  ['The toxin cleaves SNARE proteins', 'This is tetanus and botulinum toxin.'],
  ['Pertussis toxin ADP-ribosylates the Gi protein, raising cAMP and blocking lymphocyte movement out of the blood', 'Correct. Bordetella pertussis, a gram-negative coccobacillus, causes whooping cough: catarrhal, paroxysmal (whoop, post-tussive vomiting) and convalescent stages. Pertussis toxin ADP-ribosylates Gi, so adenylyl cyclase is not inhibited and cAMP rises; this impairs chemokine signaling, so lymphocytes cannot leave the blood (lymphocytosis). Tracheal cytotoxin damages ciliated cells. Treat with a macrolide (azithromycin) and give prophylaxis to close contacts; immunity wanes, so Tdap boosters are given to adolescents and pregnant women.'],
  ['The toxin inactivates elongation factor 2', 'This is diphtheria toxin.']
 ], a:4,
 k:'Pertussis: toxin ADP-ribosylates Gi → ↑cAMP, lymphocytosis; catarrhal → paroxysmal (whoop) → convalescent; azithromycin + contact prophylaxis; Tdap for teens and pregnancy.'
},
{
 id:'rs83', s:'Respiratory', d:'Histology',
 q:'In a histology practical, students are given three sections cut from different levels of the airway of a healthy adult lung, each stained with hematoxylin and eosin, with adjacent sections stained with periodic acid-Schiff for mucin and with elastic van Gieson, and with immunostains for a secretoglobin and for a surfactant apoprotein. Section 1 shows a lumen lined by tall pseudostratified ciliated columnar epithelium containing abundant periodic acid-Schiff-positive goblet cells, resting on a thick basement membrane, with submucosal seromucous glands, a complete spiral band of smooth muscle and discontinuous plates of hyaline cartilage in the wall. Section 2 shows a smaller airway lined by a single layer of ciliated cuboidal cells with no goblet cells and no submucosal glands and no cartilage anywhere in the wall, but with a relatively thick and continuous layer of smooth muscle; interspersed among the ciliated cells are dome-shaped non-ciliated cells with apical secretory granules that stain for the secretoglobin, and no alveoli open directly from the lumen at any point along the section. Section 3 shows a very thin wall lined almost entirely by extremely attenuated squamous cells, among which lie occasional plump cuboidal cells containing osmiophilic lamellar inclusions that stain for the surfactant apoprotein, with a dense capillary network sharing a fused basement membrane with the lining epithelium and no smooth muscle. The students are asked which section represents the final segment of the conducting zone, where gas exchange has not yet begun.',
 labs:[['Section 1 epithelium','Pseudostratified ciliated columnar with goblet cells'],['Section 1 cartilage','Present'],['Section 2 epithelium','Ciliated cuboidal, no goblet cells'],['Section 2 cartilage','Absent'],['Section 2 smooth muscle','Thick and continuous'],['Section 2 alveoli opening from lumen','None'],['Section 2 secretoglobin staining','Positive in dome-shaped cells'],['Section 3 lining','Attenuated squamous cells'],['Section 3 lamellar inclusions','Present in cuboidal cells'],['Section 3 smooth muscle','Absent']],
 ask:'Which section most likely comes from a terminal bronchiole?',
 c:[
  ['Section 2, the last part of the conducting zone with cuboidal epithelium, smooth muscle, club cells and no cartilage', 'Correct. The trachea and bronchi have pseudostratified ciliated columnar epithelium, goblet cells and cartilage. Bronchioles lack cartilage and goblet cells decrease, with more smooth muscle (bronchoconstriction occurs here). Terminal bronchioles end the conducting zone and have ciliated cuboidal cells and club cells. Cilia extend to the respiratory bronchioles; goblet cells end at the terminal bronchioles. Alveoli have type I (flat, gas exchange) and type II (cuboidal, surfactant in lamellar bodies) pneumocytes.'],
  ['None, because terminal bronchioles have no epithelium', 'They are lined by cuboidal epithelium.'],
  ['Section 3, with flat cells and lamellar bodies', 'This describes alveoli.'],
  ['Section 1, because it has cilia', 'Cilia continue past the bronchi.'],
  ['Section 3, because it has smooth muscle', 'Alveoli have little smooth muscle.'],
  ['Section 1, with cartilage and goblet cells', 'This describes a bronchus.']
 ], a:0,
 k:'Airway: bronchi (pseudostratified ciliated columnar, goblet, cartilage) → bronchioles (no cartilage, smooth muscle) → terminal bronchioles (cuboidal, club cells, end of conducting zone) → alveoli (type I, type II).'
},
{
 id:'rs84', s:'Respiratory', d:'Pathology',
 q:'A 63-year-old man who has smoked two packs of cigarettes a day for 40 years, an 80 pack-year history, presents with 3 months of cough, 9 kg of weight loss and progressive fatigue, and 6 weeks of bilateral breast tenderness with visible enlargement that he finds embarrassing. Examination shows temporal wasting, bilateral tender subareolar glandular breast tissue measuring 4 cm on each side distinct from fatty tissue, no galactorrhea, normal testicular volume with no mass, no palpable lymphadenopathy, no clubbing and reduced breath sounds over the left upper zone. Chest CT shows a 7 cm mass in the periphery of the left upper lobe with a thick irregular wall and a large central area of low attenuation consistent with necrosis, abutting but not invading the chest wall, with no endobronchial component visible and no mediastinal or hilar lymphadenopathy above 1 cm; there is no bone lesion and PET shows intense uptake in the mass alone. Laboratory studies show a beta human chorionic gonadotropin of 420 mIU/mL, an estradiol of 68 pg/mL, a normal prolactin, a normal thyroid-stimulating hormone, a normal liver panel, a normal testosterone and a normal alpha-fetoprotein, and testicular ultrasonography is normal with no intratesticular mass or microlithiasis. CT-guided core biopsy shows sheets and nests of large, highly pleomorphic cells with abundant cytoplasm, vesicular nuclei and prominent nucleoli, with brisk mitotic activity and geographic necrosis; there is no gland formation, no intracytoplasmic or extracellular mucin on mucicarmine and periodic acid-Schiff with diastase, no keratinization, no intercellular bridges and no rosettes. Immunohistochemistry is negative for TTF-1 and napsin A, negative for p40 and cytokeratin 5/6, and negative for synaptophysin, chromogranin and CD56, with a Ki-67 of 80%.',
 labs:[['Smoking history','80 pack-years'],['Mass size and site','7 cm, peripheral left upper lobe'],['Beta human chorionic gonadotropin','420 mIU/mL'],['Testicular ultrasonography','Normal'],['Mucin stains','Negative'],['Keratinization and bridges','Absent'],['TTF-1 and napsin A','Negative'],['p40 and cytokeratin 5/6','Negative'],['Neuroendocrine markers','Negative'],['Ki-67','80%']],
 ask:'Which statement about this tumor is most accurate?',
 c:[
  ['It is a carcinoid tumor with salt-and-pepper chromatin', 'Neuroendocrine markers are negative.'],
  ['It is adenocarcinoma with TTF-1 and mucin', 'TTF-1 and mucin are negative.'],
  ['It is squamous cell carcinoma with keratin pearls', 'There is no keratin and p40 is negative.'],
  ['It is a large cell carcinoma, a poorly differentiated non-small cell cancer diagnosed by excluding other types, with a poor prognosis', 'Correct. Large cell carcinoma is an undifferentiated non-small cell lung cancer, strongly linked to smoking, usually peripheral and large. It lacks glandular, squamous or neuroendocrine differentiation on stains (a diagnosis of exclusion). It can secrete β-hCG, causing gynecomastia. It has a poor prognosis and is less responsive to chemotherapy; surgery is used when possible.'],
  ['It is a benign hamartoma', 'This is an aggressive malignant tumor.'],
  ['It is a small cell carcinoma with chromogranin positivity', 'Chromogranin is negative and cells are large.']
 ], a:3,
 k:'Large cell lung carcinoma: smokers, peripheral, undifferentiated (diagnosis of exclusion), may secrete β-hCG (gynecomastia), poor prognosis.'
},
{
 id:'rs85', s:'Respiratory', d:'Physiology',
 q:'A 45-year-old woman presents with 6 months of progressive fatigue, breathlessness on climbing one flight of stairs, palpitations and lightheadedness on standing. For 3 years she has had heavy menstrual bleeding lasting 8 days each cycle with the passage of clots and the need to change protection hourly on the heaviest 3 days, and she has recently begun chewing ice compulsively. She has no cough, no fever, no chest pain, no orthopnea, no leg swelling and no history of lung or heart disease, has never smoked, takes no medication, has not travelled, and lives in a modern home with electric heating and no fuel-burning appliance. Examination shows marked conjunctival and palmar crease pallor, koilonychia of several fingernails, angular cheilitis, a smooth tongue, a pulse of 104/min, a blood pressure of 108/66 mm Hg, respirations of 16/min and a soft ejection systolic murmur at the left sternal edge with no diastolic component. The jugular venous pressure is not elevated, the chest is clear to auscultation with normal expansion and resonance, there is no clubbing, cyanosis or peripheral edema, and the chest radiograph is normal. Pulse oximetry on room air reads 98% and is unchanged on exertion. An arterial blood gas drawn on room air and a complete blood count with co-oximetry are obtained simultaneously, showing a normal arterial partial pressure of oxygen and a normal arterial oxygen saturation with a markedly reduced hemoglobin concentration and a carboxyhemoglobin of 0.8%, and a trainee is asked which component of arterial oxygen transport is most reduced.',
 labs:[['Hemoglobin','6.8 g/dL'],['Mean corpuscular volume','66 fL'],['Ferritin','4 ng/mL'],['Arterial PaO2','96 mm Hg'],['Arterial oxygen saturation','98%'],['Pulse oximetry','98% on room air'],['Carboxyhemoglobin','0.8%'],['Methemoglobin','0.4%'],['Arterial pH','7.41'],['Chest radiograph','Normal']],
 ask:'Which value is most reduced in her arterial blood?',
 c:[
  ['Alveolar-arterial gradient', 'The A-a gradient is normal.'],
  ['Hemoglobin O2 saturation', 'SaO2 is normal.'],
  ['PaCO2', 'PaCO2 is normal.'],
  ['Total oxygen content', 'Correct. O2 content ≈ (1.34 × Hb × SaO2) + (0.003 × PaO2). With Hb 7 g/dL: 1.34 × 7 × 0.98 + 0.003 × 96 ≈ 9.5 mL O2/dL, about half of normal (~20 mL/dL). PaO2 depends on lung function and inspired O2 and is normal; SaO2 depends on PaO2 and hemoglobin\'s binding and is also normal. Anemia lowers O2 content and delivery without changing PaO2 or SaO2. Carbon monoxide lowers SaO2 (by co-oximetry) and content with normal PaO2.'],
  ['Dissolved oxygen', 'Dissolved O2 depends on PaO2, which is normal.'],
  ['PaO2', 'PaO2 is normal because her lungs work normally.']
 ], a:3,
 k:'O2 content = 1.34 × Hb × SaO2 + 0.003 × PaO2. Anemia: ↓content, normal PaO2 and SaO2. CO poisoning: ↓SaO2 (co-oximetry) and content, normal PaO2.'
},
{
 id:'rs86', s:'Respiratory', d:'Anatomy',
 q:'During a right upper lobectomy for a resectable carcinoma, the attending surgeon pauses to examine the hilar structures with a surgical resident, using the exposed field and a set of preoperative CT images displayed on the monitor. At the right hilum the main bronchus is identified as the most posterior and most superior of the three principal structures, with the right pulmonary artery lying immediately anterior to it and the eparterial upper lobe bronchus arising above the level of the artery; the superior and inferior pulmonary veins are the most anterior and most inferior structures, lying in front of and below the artery. The resident then reviews the left hilum on the imaging, where the left pulmonary artery arches over the left main bronchus and lies superior to it before passing behind it, with the pulmonary veins again the most anterior and inferior structures. The surgeon notes that the azygos vein arches over the right hilum from behind to enter the superior vena cava while the aortic arch arches over the left hilum, that the phrenic nerve runs anterior to the hilum on each side while the vagus nerve runs posterior to it, and that the right main bronchus is shorter, wider and more vertically oriented than the left, which is why aspirated material preferentially enters the right lung. The resident is asked to state the relationship of the pulmonary artery to the main bronchus at each hilum in a form that can be recalled intraoperatively.',
 labs:[['Right bronchus position','Posterior and superior'],['Right pulmonary artery','Anterior to bronchus'],['Left pulmonary artery','Superior to bronchus'],['Pulmonary veins (both sides)','Anterior and inferior'],['Right upper lobe bronchus','Eparterial'],['Vessel arching over right hilum','Azygos vein'],['Vessel arching over left hilum','Aortic arch'],['Phrenic nerve','Anterior to hilum'],['Vagus nerve','Posterior to hilum'],['Right main bronchus','Shorter, wider, more vertical']],
 ask:'Which statement best summarizes the relationship of the pulmonary artery to the main bronchus?',
 c:[
  ['The artery is anterior to the bronchus on the right and superior to it on the left', 'Correct. The mnemonic RALS: Right Anterior, Left Superior, describes the position of the pulmonary artery relative to the main bronchus. The right main bronchus is shorter, wider and more vertical (aspiration). Pulmonary veins are anterior and inferior on both sides. The right upper lobe bronchus (eparterial) arises above the pulmonary artery.'],
  ['The artery is superior on the right and anterior on the left', 'This reverses RALS.'],
  ['The veins are the most superior structures on both sides', 'The veins are inferior.'],
  ['The artery is posterior to the bronchus on both sides', 'The bronchus is posterior.'],
  ['The artery is inferior to the bronchus on both sides', 'The veins are inferior.'],
  ['The artery is medial to the bronchus on both sides', 'This does not describe the relationship.']
 ], a:0,
 k:'Hilum: pulmonary artery Right Anterior, Left Superior to bronchus (RALS); veins anterior and inferior; right bronchus wider, more vertical.'
},
{
 id:'sk50', s:'Skin', d:'Pathology',
 q:'A 27-year-old woman at 24 weeks of gestation comes to clinic because of a lump on her gum that appeared 3 weeks ago and has grown rapidly from the size of a pinhead to 1 cm. It bleeds profusely when she brushes her teeth or eats hard food, and twice has bled for 10 minutes requiring pressure with gauze. It does not hurt. She has noticed bleeding from her gums generally during this pregnancy and her last dental cleaning was 2 years ago. Examination shows a bright red, moist, friable, pedunculated nodule arising from the interdental papilla between the lower left premolars, with a slightly eroded surface and a collarette of scale at the base; the adjacent gingiva is inflamed with plaque at the gumline. It blanches minimally with pressure and bleeds on gentle probing. A year ago she developed a similar red nodule on the right index finger 2 weeks after a paper cut; it was excised and reportedly showed lobular capillary proliferation. She has no other skin lesions, no fever, and a normal platelet count and coagulation studies. She asks whether this is cancer, whether it must be removed during pregnancy, and whether it will come back.',
 labs:[['Gestational age','24 weeks'],['Lesion size','1 cm, pedunculated'],['Growth','Rapid over 3 weeks'],['Bleeding','Profuse with minor trauma'],['Pain','Absent'],['Platelets','232,000/mm³'],['INR','1.0'],['Prior similar lesion','Finger, after minor cut'],['Prior histology','Lobular capillary proliferation'],['Oral hygiene','Plaque and gingivitis present']],
 ask:'Which statement about this lesion is most accurate?',
 c:[
  ['It is a cherry angioma that increases with age', 'Cherry angiomas are small, stable papules.'],
  ['It is a pyogenic granuloma, a benign proliferation of capillaries that often follows minor injury or pregnancy and may shrink after delivery', 'Correct. Pyogenic granuloma (lobular capillary hemangioma) is a benign, rapidly growing, friable vascular lesion on skin or mucosa that bleeds easily and often ulcerates. Triggers include minor trauma and pregnancy hormones (granuloma gravidarum on the gums). Despite the name it is neither infectious nor granulomatous. It may regress after pregnancy; otherwise it is removed by excision or curettage.'],
  ['It is a melanoma that must be widely excised', 'It is a benign vascular lesion.'],
  ['It is Kaposi sarcoma caused by HHV-8', 'Kaposi sarcoma forms violaceous plaques in immunosuppressed patients.'],
  ['It is bacillary angiomatosis from Bartonella', 'This occurs in AIDS and responds to antibiotics.'],
  ['It is a bacterial abscess needing antibiotics', 'It is not infectious despite its name.']
 ], a:1,
 k:'Pyogenic granuloma: benign rapidly growing friable capillary lesion; trauma, pregnancy (gums); bleeds easily; not infectious or granulomatous; may regress postpartum.'
},
{
 id:'sk51', s:'Skin', d:'Microbiology',
 q:'A 3-year-old boy who attends a daycare center is brought in during late August with 2 days of fever to 38.6°C, irritability, drooling and refusal to eat or drink more than a few sips. His mother reports that he cried when offered orange juice. Examination shows 6 to 10 shallow, 2- to 4-mm yellow-gray ulcers with erythematous halos on the anterior tongue, buccal mucosa and labial mucosa, sparing the posterior pharynx and tonsils, and a small number of oval gray-white vesicles with surrounding erythema on the palms, the lateral borders of the fingers, the soles and the buttocks; a few vesicles are also present around the mouth. The lesions are not pruritic. He is alert, has moist conjunctivae but tacky oral mucosa, a capillary refill of 2 seconds, and no neck stiffness or neurologic findings. Five other children in his room and a teacher have had similar mouth sores and hand lesions in the past 2 weeks, and the center has been cleaning toys and reinforcing hand hygiene. He received all scheduled vaccines. His mother asks whether this is herpes, whether antibiotics or an antiviral are needed, when he can return to daycare, and whether his newborn sister is at risk.',
 labs:[['Temperature','38.6°C'],['Oral lesions','Anterior, sparing tonsillar pillars'],['Acral lesions','Palms, soles, buttocks'],['Pruritus','Absent'],['White blood cells','9,600/mm³'],['Hydration','Tacky mucosa, capillary refill 2 s'],['Neck stiffness','Absent'],['Season','Late summer'],['Daycare contacts','Five children, one teacher'],['Vaccinations','Up to date']],
 ask:'Which statement about the cause is most accurate?',
 c:[
  ['It is caused by measles with Koplik spots', 'Measles causes a spreading maculopapular rash and Koplik spots.'],
  ['It is caused by herpes simplex virus with latency in ganglia', 'HSV gingivostomatitis affects gums and lips, not palms and soles.'],
  ['It is caused by a bacterial toxin', 'This is a viral illness.'],
  ['It is caused by secondary syphilis', 'Syphilis can involve palms and soles but not in a daycare outbreak in toddlers.'],
  ['It is caused by varicella with lesions in different stages', 'Varicella spreads over the trunk, not mainly hands and feet.'],
  ['It is caused by a nonenveloped positive-sense RNA enterovirus, most often coxsackievirus A, spread by fecal-oral and respiratory routes', 'Correct. Hand-foot-mouth disease is caused by enteroviruses (coxsackievirus A16, A6; enterovirus 71), which are picornaviruses: nonenveloped, single-stranded positive-sense RNA. It spreads in summer and fall among young children by fecal-oral, respiratory and contact routes. It causes oral ulcers and vesicles on hands, feet and buttocks. It is usually self-limited; enterovirus 71 can rarely cause brainstem encephalitis. Coxsackie A also causes herpangina; coxsackie B causes myocarditis and pericarditis.']
 ], a:5,
 k:'Hand-foot-mouth disease: coxsackie A16/A6, EV71 (picornavirus, +ssRNA, nonenveloped); oral ulcers + palm/sole vesicles; summer/fall; self-limited.'
},
{
 id:'sk52', s:'Skin', d:'Pathology',
 q:'A 38-year-old man who stopped antiretroviral therapy 2 years ago comes to clinic with skin lesions and breathlessness. Over 3 months he has developed more than 20 purple-red macules, plaques and nodules on both legs, the tip of the nose, and the hard palate; they are nontender, do not blanch under a glass slide, and several on the shins have become confluent with surrounding brawny edema of the ankles. He has also developed a dry cough and breathlessness climbing one flight, and has lost 6 kg. Examination shows oral lesions on the hard palate and gingiva, pitting edema of both feet, and reduced breath sounds at the left base. Chest radiography shows bilateral perihilar reticulonodular opacities with a small left pleural effusion, and bronchoscopy shows raised red-violet plaques on the tracheobronchial mucosa. A punch biopsy of a leg nodule shows a dermal proliferation of bland spindle cells forming slit-like vascular channels containing extravasated erythrocytes, with hemosiderin deposition, plasma cells and hyaline globules; immunohistochemistry for a latency-associated nuclear antigen is positive. His CD4 count is 60/mm³ with a viral load of 240,000 copies/mL, and the team discusses restarting antiretroviral therapy and whether chemotherapy is needed for his visceral disease. He asks whether the lesions will go away if he restarts his medication, whether the ones in his mouth and lungs are the same disease, and whether the condition can be passed to his partner.',
 labs:[['CD4 count','60/mm³'],['HIV viral load','240,000 copies/mL'],['Hemoglobin','10.4 g/dL'],['Albumin','3.1 g/dL'],['Chest radiograph','Perihilar reticulonodular opacities, effusion'],['Bronchoscopy','Violaceous endobronchial plaques'],['Biopsy','Spindle cells, slit-like vessels, extravasated RBCs'],['Latency-associated nuclear antigen','Positive'],['Bartonella serology','Negative'],['Weight change','−6 kg']],
 ask:'Which virus is responsible for this tumor?',
 c:[
  ['Epstein-Barr virus', 'EBV causes lymphomas and oral hairy leukoplakia.'],
  ['HTLV-1', 'This causes adult T-cell leukemia.'],
  ['Cytomegalovirus', 'CMV causes retinitis and colitis.'],
  ['Bartonella henselae', 'This bacterium causes bacillary angiomatosis, which looks similar but has neutrophils and responds to antibiotics.'],
  ['Human herpesvirus 8 (Kaposi sarcoma-associated herpesvirus)', 'Correct. Kaposi sarcoma is an endothelial-derived tumor caused by HHV-8, most common in people with advanced HIV/AIDS, transplant recipients, older Mediterranean men and in parts of Africa. It forms violaceous patches, plaques and nodules on skin and mucosa and can involve lungs and GI tract. Histology: spindle cells with slit-like vessels and red cell extravasation. Treatment: antiretroviral therapy to restore immunity, plus chemotherapy for extensive disease. HHV-8 also causes primary effusion lymphoma and multicentric Castleman disease.'],
  ['Human papillomavirus', 'HPV causes warts and cervical cancer.']
 ], a:4,
 k:'Kaposi sarcoma: HHV-8; AIDS (low CD4), transplant, older Mediterranean men; violaceous plaques/nodules incl. palate; spindle cells, slit vessels; ART ± chemo. Bacillary angiomatosis = Bartonella.'
},
{
 id:'sk53', s:'Skin', d:'Microbiology',
 q:'A 4-year-old boy is brought to the clinic because of spreading sores around his nose and mouth for 5 days. They began as small red spots after a cold with a runny nose, then became blisters that broke, leaving moist erosions covered with honey-colored crusts. Several children at his day care have similar sores. He has no fever and is eating normally. On examination, there are clustered erosions with golden-yellow crusts around the nares and on the chin, and a few on his forearm where he scratched. There are no intact large blisters, and the rest of his skin and mucous membranes are normal. Nearby lymph nodes are mildly enlarged.',
 ask:'Which statement about his condition is most accurate?',
 c:[
  ['It is contact dermatitis from his nasal secretions, treated with a topical steroid', 'Honey-colored crusts and spread among children indicate infection.'],
  ['It is staphylococcal scalded skin syndrome, which requires IV antibiotics', 'SSSS causes fever, diffuse tender erythema and widespread superficial sloughing.'],
  ['It is a fungal infection, treated with topical clotrimazole', 'Fungal infections cause scaly annular patches.'],
  ['Untreated streptococcal impetigo commonly leads to acute rheumatic fever', 'Skin streptococcal infections can lead to glomerulonephritis, but rheumatic fever follows pharyngitis.'],
  ['It is nonbullous impetigo, a superficial epidermal infection usually caused by Staphylococcus aureus and sometimes Streptococcus pyogenes; it spreads easily and is treated with topical mupirocin for limited disease', 'Correct. Impetigo is the most common bacterial skin infection in young children, invading the superficial epidermis through minor breaks such as around the nose. Nonbullous impetigo forms vesicles that rupture and leave honey-colored crusts; bullous impetigo comes from S. aureus exfoliative toxin acting locally on desmoglein 1. Limited disease is treated with topical mupirocin or retapamulin; extensive disease with oral antibiotics such as cephalexin. Streptococcal impetigo can be followed by poststreptococcal glomerulonephritis, but not by rheumatic fever.'],
  ['It is herpes labialis from HSV-1, treated with acyclovir', 'HSV causes grouped vesicles on a red base without honey-colored crusts in a contagious day care outbreak pattern.'],
  ['It is cellulitis of the deep dermis, treated with IV vancomycin', 'Cellulitis is a deeper, poorly demarcated, warm red swelling.']
 ], a:4,
 k:'Impetigo: S. aureus ± S. pyogenes, superficial epidermis; honey-colored crusts (nonbullous) or bullae (exfoliative toxin); topical mupirocin; strep → PSGN but not rheumatic fever.'
},
{
 id:'sk54', s:'Skin', d:'Microbiology',
 q:'A 79-year-old woman who has lived in a nursing home for 2 years has had intense generalized itching for 4 weeks that is much worse at night and prevents sleep; she has been treated unsuccessfully with an oral antihistamine and a moisturizing cream. Two care assistants and three other residents on the same corridor have developed similar nocturnal itching in the past 6 weeks, and one has been treated for eczema. Examination shows excoriated erythematous papules and small crusts over the trunk and limbs, with thin, wavy, gray-white lines 3 to 8 mm long ending in a tiny vesicle in the finger web spaces, on the flexor wrists, around the umbilicus and waistband, under both breasts and on the medial thighs; the head, neck and back are spared. There is secondary impetiginization on the right forearm. Dermoscopy of a line shows a dark triangular structure at the leading end, and skin scraping of two burrows mounted in mineral oil shows a single eight-legged mite 0.4 mm across together with several oval eggs and brown fecal pellets. The facility director asks who must be treated, how the outbreak should be managed, and when residents can return to communal activities.',
 labs:[['Itching','Nocturnal, 4 weeks'],['Burrows','Finger webs, wrists, waist, inframammary'],['Head and neck','Spared'],['Skin scraping','Mite, eggs and scybala seen'],['Dermoscopy','Triangular structure at burrow end'],['Secondary infection','Impetiginized excoriation, right forearm'],['Contacts affected','Two staff, three residents'],['Prior treatment','Antihistamine, emollient (no benefit)'],['White blood cells','7,100/mm³'],['Eosinophils','480/µL']],
 ask:'Which is the most appropriate treatment?',
 c:[
  ['Topical corticosteroids alone', 'Steroids relieve itch but do not kill mites.'],
  ['Antifungal cream', 'Scabies is not a fungal infection.'],
  ['Topical permethrin for the patient and all close contacts at the same time, plus washing bedding and clothes in hot water', 'Correct. Scabies is caused by the mite Sarcoptes scabiei, which burrows into the stratum corneum. It causes intense nocturnal itching and burrows in finger webs, wrists, waist, genitals and breasts. It spreads by close contact, causing outbreaks in nursing homes. Treat the patient and all contacts at once with topical permethrin (or oral ivermectin, especially for outbreaks or crusted scabies), and wash linens. Itching can persist for weeks after cure.'],
  ['Oral antibiotics', 'Scabies is not bacterial.'],
  ['Treat only the patient with symptoms', 'All close contacts need treatment at the same time.'],
  ['Oral antihistamines alone', 'These do not eliminate mites.']
 ], a:2,
 k:'Scabies: Sarcoptes scabiei burrows (finger webs, wrists, waist); nocturnal itch; outbreaks in nursing homes; permethrin or ivermectin for patient and all contacts; wash linens.'
}
);

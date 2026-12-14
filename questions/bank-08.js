// Question bank, batch 08. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc65', s:'Biochem & genetics', d:'Biochemistry',
 q:'Two boys are evaluated in a genetics clinic. Boy A, age 2, has coarse facial features, corneal clouding, an enlarged liver and spleen, stiff joints, a gibbus deformity of the spine and developmental regression. His parents are second cousins, and he has an affected sister. Boy B, age 5, has similar coarse features and hepatosplenomegaly with milder intellectual disability and aggressive behavior, but clear corneas; his maternal uncle had the same condition. Both have high dermatan sulfate and heparan sulfate in the urine.',
 ask:'Which enzyme is deficient in Boy B?',
 c:[
  ['N-acetylglucosamine-1-phosphotransferase', 'This is I-cell disease.'],
  ['Hexosaminidase A', 'This causes Tay-Sachs.'],
  ['α-L-iduronidase', 'This is Hurler syndrome (Boy A), with corneal clouding.'],
  ['Arylsulfatase A', 'This causes metachromatic leukodystrophy.'],
  ['Iduronate-2-sulfatase', 'Correct. Hunter syndrome (MPS II) is X-linked recessive iduronate-2-sulfatase deficiency, with milder disease, aggressive behavior and no corneal clouding. Hurler syndrome (MPS I, Boy A) is autosomal recessive α-L-iduronidase deficiency with corneal clouding, gargoylism, hepatosplenomegaly, airway obstruction and developmental delay. Both store dermatan and heparan sulfate. "Hunters need to see (clearly) to aim for the X."'],
  ['Glucocerebrosidase', 'This causes Gaucher disease.']
 ], a:4,
 k:'Hurler (MPS I): AR α-L-iduronidase, corneal clouding, gargoylism. Hunter (MPS II): X-linked iduronate-2-sulfatase, no corneal clouding, aggressive behavior.'
},
{
 id:'bc66', s:'Biochem & genetics', d:'Genetics',
 q:'Population geneticists study two nearby gene variants on chromosome 6 in 2,000 unrelated adults. Allele A at the first site has a frequency of 0.30 and allele B at the second site has a frequency of 0.20. If the two sites were inherited independently, the AB haplotype would be expected in 6% of chromosomes. They find the AB haplotype in 15% of chromosomes.',
 ask:'Which concept best explains this finding?',
 c:[
  ['Independent assortment', 'Independent assortment would produce about 6% AB.'],
  ['Hardy-Weinberg equilibrium', 'This concerns genotype frequencies at one locus.'],
  ['Locus heterogeneity', 'This means mutations in different genes cause the same phenotype.'],
  ['Genetic drift in a single family', 'The study is of unrelated individuals in a population.'],
  ['Linkage disequilibrium: certain alleles at nearby loci occur together more often than expected by chance', 'Correct. Linkage disequilibrium is the nonrandom association of alleles at different loci in a population. Expected AB frequency = 0.30 × 0.20 = 0.06; the observed 0.15 is much higher. It often occurs when loci are close and have not been separated by recombination over generations, or from selection or population history. It is measured in populations, unlike linkage, which is measured within families.'],
  ['Variable expressivity', 'This refers to different severity among people with the same genotype.']
 ], a:4,
 k:'Linkage disequilibrium: alleles at nearby loci co-occur more than expected (observed haplotype frequency > product of allele frequencies); measured in populations.'
},
{
 id:'bc67', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 46-year-old man with alcohol use disorder who eats mostly white rice and little else has had increasing shortness of breath, swelling of his legs and palpitations for a month. He also has burning and numbness in his feet and weakness of his legs. Exam shows tachycardia, elevated jugular venous pressure, bilateral pitting edema, warm extremities and decreased ankle reflexes. Echocardiography shows a dilated heart with high cardiac output.',
 labs:[['Lactate','4.8 mmol/L'],['Erythrocyte transketolase activity','Low'],['Hemoglobin','12.8 g/dL']],
 ask:'Deficiency of which vitamin best explains these findings?',
 c:[
  ['Vitamin C', 'This causes scurvy.'],
  ['Cobalamin (vitamin B12)', 'This causes megaloblastic anemia and dorsal column disease.'],
  ['Riboflavin (vitamin B2)', 'This causes cheilosis and corneal changes.'],
  ['Thiamine (vitamin B1)', 'Correct. Thiamine (as thiamine pyrophosphate) is a cofactor for pyruvate dehydrogenase, α-ketoglutarate dehydrogenase, transketolase and branched-chain ketoacid dehydrogenase. Deficiency impairs ATP production in high-demand tissues. Dry beriberi causes symmetric peripheral neuropathy; wet beriberi causes high-output heart failure with peripheral vasodilation and edema. Lactate rises as pyruvate cannot enter the TCA cycle. Low RBC transketolase activity confirms it.'],
  ['Pyridoxine (vitamin B6)', 'This causes neuropathy and sideroblastic anemia, not heart failure.'],
  ['Niacin (vitamin B3)', 'This causes pellagra.']
 ], a:3,
 k:'Thiamine (B1): PDH, α-KGDH, transketolase, BCKDH. Dry beriberi = neuropathy; wet = high-output HF; Wernicke-Korsakoff. Low RBC transketolase.'
},
{
 id:'bc68', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 24-year-old woman with a severely restricted diet that avoids dairy and meat has had sore, cracked corners of her mouth and a sore, magenta-colored tongue for 2 months. Her eyes are red and sensitive to light, and slit-lamp exam shows blood vessels growing into the cornea. She also has a greasy, scaly rash beside her nose. A lab tests the activity of a red cell enzyme that uses FAD as a cofactor.',
 ask:'Deficiency of which vitamin best explains these findings?',
 c:[
  ['Vitamin C', 'Scurvy causes bleeding gums and corkscrew hairs.'],
  ['Biotin (vitamin B7)', 'This causes dermatitis, alopecia and enteritis.'],
  ['Riboflavin (vitamin B2)', 'Correct. Riboflavin is the precursor of FAD and FMN, cofactors for oxidation-reduction reactions (e.g., succinate dehydrogenase in complex II, glutathione reductase). Deficiency causes angular cheilitis, cheilosis, magenta glossitis, corneal vascularization, seborrheic dermatitis and normocytic anemia. Low red cell glutathione reductase activity confirms it. Sources include dairy, eggs and meat.'],
  ['Vitamin A', 'This causes night blindness and dry eyes.'],
  ['Thiamine (vitamin B1)', 'This causes beriberi and Wernicke encephalopathy.'],
  ['Niacin (vitamin B3)', 'Pellagra causes photosensitive dermatitis, diarrhea and dementia.']
 ], a:2,
 k:'Riboflavin (B2) → FAD/FMN; deficiency: cheilosis, angular stomatitis, magenta tongue, corneal vascularization, seborrheic dermatitis; ↓RBC glutathione reductase.'
},
{
 id:'bc69', s:'Biochem & genetics', d:'Genetics',
 q:'A couple comes for preconception counseling. They are first cousins: their mothers are sisters. Neither has any known genetic disease, and there is no family history of inherited conditions. They ask how being related affects their chance of having a child with a recessive disorder. A genetic counselor draws their shared ancestry.',
 ask:'Which statement best explains their increased risk?',
 c:[
  ['Consanguinity mainly raises the risk of autosomal dominant disorders', 'It mainly raises the risk of autosomal recessive disorders.'],
  ['Consanguinity mainly increases the risk of chromosomal trisomies', 'Trisomies relate mainly to maternal age, not relatedness.'],
  ['Consanguinity causes new mutations in the parents\' germ cells', 'It does not increase mutation rates.'],
  ['First cousins share half of their genes, so every child will be affected', 'First-degree relatives share half; first cousins share about 1/8.'],
  ['Their risk is the same as any other couple', 'Their risk is modestly higher.'],
  ['First cousins share about 1/8 of their genes, so both are more likely to carry the same rare recessive allele inherited from a common ancestor', 'Correct. Consanguinity raises the chance that both parents carry the same rare recessive allele from a shared ancestor. First cousins share about 12.5% of their genes; their child has about 1/16 of the genome homozygous by descent. The absolute added risk of a serious birth defect or genetic disorder is about 2–3% above the general population background risk of about 3%. Counseling and carrier screening are offered.']
 ], a:5,
 k:'Consanguinity ↑ risk of autosomal recessive disease (shared rare alleles); first cousins share ~1/8 of genes; ~2–3% added risk over ~3% baseline; offer carrier screening.'
},
{
 id:'bc70', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 35-year-old man started isoniazid for latent tuberculosis 4 months ago, without a vitamin supplement. He now has fatigue and numbness and tingling in his feet. A complete blood count shows anemia. A bone marrow aspirate is stained with Prussian blue.',
 labs:[['Hemoglobin','9.4 g/dL'],['MCV','72 fL'],['Serum iron','High'],['Ferritin','High'],['Transferrin saturation','68%'],['Bone marrow','Ringed sideroblasts (iron-laden mitochondria around nucleus)']],
 ask:'Which step in heme synthesis is most directly impaired?',
 c:[
  ['Globin chain synthesis', 'This is impaired in thalassemia, which lacks ringed sideroblasts.'],
  ['Porphobilinogen deaminase', 'Deficiency causes acute intermittent porphyria.'],
  ['Uroporphyrinogen decarboxylase', 'Deficiency causes porphyria cutanea tarda.'],
  ['δ-ALA dehydratase', 'Lead inhibits this enzyme.'],
  ['δ-Aminolevulinic acid synthase, which needs pyridoxal phosphate', 'Correct. Isoniazid depletes vitamin B6 (pyridoxine). Pyridoxal phosphate is the cofactor for ALA synthase, the rate-limiting first step of heme synthesis in mitochondria. Low heme causes microcytic, sideroblastic anemia with iron building up in mitochondria (ringed sideroblasts) and high serum iron. B6 is also needed for transamination and neurotransmitter synthesis, so deficiency causes neuropathy and seizures. Give B6 with isoniazid.'],
  ['Ferrochelatase, which inserts iron into protoporphyrin', 'Lead inhibits this; B6 is not its cofactor.']
 ], a:4,
 k:'Vitamin B6 (isoniazid): cofactor for ALA synthase → sideroblastic anemia (ringed sideroblasts, high iron), neuropathy, seizures; supplement with INH.'
},
{
 id:'bc71', s:'Biochem & genetics', d:'Genetics',
 q:'A 36-year-old woman at 16 weeks of gestation has a second-trimester serum screen. Ultrasound confirms the gestational age. She declined first-trimester screening. Her results are compared with the expected pattern for several conditions.',
 ex:[{t:'table',title:'Quad screen (multiples of the median)',head:['Marker','Result'],rows:[['Alpha-fetoprotein','0.6 (low)'],['β-hCG','2.3 (high)'],['Unconjugated estriol','0.6 (low)'],['Inhibin A','2.1 (high)']]}],
 ask:'Which condition is most likely suggested by this pattern?',
 c:[
  ['Normal pregnancy', 'All markers would be near 1.0 MoM.'],
  ['Open neural tube defect', 'This raises AFP.'],
  ['Trisomy 21 (Down syndrome)', 'Correct. The quad screen pattern for trisomy 21 is low AFP, high hCG, low estriol and high inhibin A ("HI" for Down: hCG and Inhibin high). Trisomy 18 shows all four low (or inhibin normal). Neural tube defects and abdominal wall defects raise AFP. A positive screen is followed by cell-free DNA testing or diagnostic testing (amniocentesis).'],
  ['Gastroschisis', 'This raises AFP.'],
  ['Trisomy 18 (Edwards syndrome)', 'Trisomy 18 shows low AFP, low hCG and low estriol.'],
  ['Twin pregnancy', 'Twins raise AFP and other markers.']
 ], a:2,
 k:'Quad screen: trisomy 21 → ↓AFP, ↑hCG, ↓estriol, ↑inhibin A; trisomy 18 → all ↓; NTD/abdominal wall defect → ↑AFP; confirm with cfDNA or amniocentesis.'
},
{
 id:'bs66', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Investigators study 600 adults to see how daily sodium intake relates to systolic blood pressure. They fit a linear regression model with systolic blood pressure (mm Hg) as the outcome and sodium intake (grams per day) as the predictor, adjusting for age and body mass index.',
 ex:[{t:'table',title:'Regression results',head:['Term','Coefficient','95% CI','p-value'],rows:[['Intercept','98.0','',''],['Sodium (g/day)','2.4','1.1 to 3.7','<0.001'],['Age (years)','0.5','0.4 to 0.6','<0.001'],['BMI (kg/m²)','0.9','0.6 to 1.2','<0.001']]}],
 ask:'Which statement best interprets the sodium coefficient?',
 c:[
  ['Each additional gram of sodium multiplies the odds of hypertension by 2.4', 'This describes a logistic regression odds ratio.'],
  ['Sodium causes a 2.4 mm Hg rise in blood pressure for each gram', 'Observational regression does not prove causation.'],
  ['The correlation between sodium and blood pressure is 2.4', 'Correlation coefficients range from −1 to +1.'],
  ['People eating sodium have a blood pressure of 2.4 mm Hg', 'The coefficient is a change per unit, not an absolute value.'],
  ['Each additional gram of sodium per day is associated with a 2.4 mm Hg higher systolic pressure, holding age and BMI constant', 'Correct. In linear regression, the coefficient (slope) is the expected change in the outcome for a one-unit increase in the predictor, holding other variables in the model constant. The confidence interval excludes 0, matching p < 0.001. Regression shows association, not causation, and an observational study can still be confounded by unmeasured factors.'],
  ['Sodium explains 2.4% of the variation in blood pressure', 'Variance explained is given by R², not the coefficient.']
 ], a:4,
 k:'Linear regression coefficient: change in outcome per 1-unit increase in predictor, others held constant; CI excluding 0 ↔ p < 0.05; association, not causation.'
},
{
 id:'bs67', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A lab measures fasting glucose in 10,000 healthy adults. The values follow a normal (bell-shaped) distribution with a mean of 90 mg/dL and a standard deviation of 8 mg/dL. The lab sets its reference range to include the middle 95% of healthy people.',
 ex:[{t:'line',title:'Fasting glucose in healthy adults',x:{label:'Glucose (mg/dL)',min:66,max:114,step:8},y:{label:'Relative frequency',min:0,max:10},series:[{name:'Distribution',pts:[[66,0.1],[74,1.3],[82,6],[90,10],[98,6],[106,1.3],[114,0.1]]}]}],
 ask:'Which reference range will the lab report, and what share of healthy people will fall outside it?',
 c:[
  ['74–106 mg/dL; about 5% of healthy people will fall outside it', 'Correct. In a normal distribution, about 68% of values fall within ±1 SD, 95% within ±2 SD and 99.7% within ±3 SD. The 95% range is 90 ± 2(8) = 74–106 mg/dL (more precisely ±1.96 SD). By definition, about 5% of healthy people (2.5% on each side) will have results outside the reference range.'],
  ['82–98 mg/dL; about 32% outside', 'This is ±1 SD (68%).'],
  ['86–94 mg/dL; about 5% outside', 'This uses ±½ SD.'],
  ['74–106 mg/dL; nobody healthy will fall outside it', 'About 5% of healthy people fall outside a 95% range.'],
  ['74–106 mg/dL; about 2.5% will fall outside it', '2.5% is outside on each side, 5% in total.'],
  ['66–114 mg/dL; about 0.3% outside', 'This is ±3 SD (99.7%).']
 ], a:0,
 k:'Normal distribution: ±1 SD 68%, ±2 SD 95%, ±3 SD 99.7%; a 95% reference range labels ~5% of healthy people abnormal.'
},
{
 id:'bs68', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital reviews length of stay for 500 patients admitted with pneumonia. Most patients stay 3 to 5 days, but a small number with complications stay 30 to 60 days. The histogram has a long tail to the right.',
 ex:[{t:'bar',title:'Length of stay (pneumonia)',cats:['1–3','4–6','7–9','10–20','21–40','41–60'],series:[{name:'Patients',vals:[180,200,60,35,17,8]}],y:{label:'Number of patients',min:0,max:220}}],
 ask:'Which order best describes the mean, median and mode for these data?',
 c:[
  ['The mean is highest, the median is in between and the mode is lowest', 'Correct. In a positively (right) skewed distribution, the long tail of high values pulls the mean upward, so mean > median > mode. In a negatively (left) skewed distribution the order is reversed. The median is a better summary of a skewed distribution because it is less affected by extreme values.'],
  ['The median is highest, the mean is in between and the mode is lowest', 'The mean is pulled furthest toward the tail.'],
  ['The mean is highest, the mode is in between and the median is lowest', 'The mode is at the peak, below the median in right skew.'],
  ['The mode is highest, the median is in between and the mean is lowest', 'This is the order in a negatively skewed distribution.'],
  ['The median is highest, the mode is in between and the mean is lowest', 'Extreme high values pull the mean up, not down.'],
  ['All three are equal', 'This is true for a symmetric normal distribution.']
 ], a:0,
 k:'Right (positive) skew: mean > median > mode (tail pulls mean). Left skew: mean < median < mode. Median better for skewed data.'
},
{
 id:'bs69', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Two research groups estimate the mean LDL cholesterol in adults in their city. Both find a standard deviation of 30 mg/dL in their samples. Group A samples 100 adults. Group B samples 900 adults.',
 ask:'How does the standard error of the mean in Group B compare with Group A?',
 c:[
  ['It is three times larger', 'Larger samples give smaller SEMs.'],
  ['It cannot be compared without the means', 'SEM depends on SD and n only.'],
  ['It is one-ninth as large', 'SEM falls with the square root of n, not n itself.'],
  ['It is one-third as large (1 mg/dL vs 3 mg/dL)', 'Correct. Standard error of the mean = SD/√n. Group A: 30/√100 = 3; Group B: 30/√900 = 1. The SEM measures how precisely the sample mean estimates the population mean and shrinks as sample size grows. The SD describes the spread of individual values and does not shrink with larger samples. A 95% CI is roughly mean ± 1.96 × SEM.'],
  ['It is 30 mg/dL in both groups', '30 is the SD, not the SEM.'],
  ['It is the same, because the SD is the same', 'SEM depends on sample size.']
 ], a:3,
 k:'SEM = SD/√n; shrinks with larger n (precision of the mean); SD describes spread of individuals; 95% CI ≈ mean ± 1.96 SEM.'
},
{
 id:'bs70', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Two studies estimate the average reduction in HbA1c with the same diabetes drug. Study 1 enrolled 50 patients and reported a mean reduction of 1.0% (95% CI 0.4% to 1.6%). Study 2 used the same methods in 800 similar patients and reported a mean reduction of 0.9%. The standard deviation of the change was similar in both studies.',
 ask:'How would Study 2\'s 95% confidence interval most likely compare with Study 1\'s?',
 c:[
  ['It would be the same width, because the SD is similar', 'Width also depends on sample size.'],
  ['It would be wider, because more patients add variability', 'More patients increase precision.'],
  ['It would be about one-quarter as wide, because a larger sample gives a smaller standard error', 'Correct. CI width ≈ 2 × 1.96 × SD/√n. Increasing n 16-fold (50 to 800) cuts the standard error by √16 = 4, so the interval is about one-quarter as wide (roughly 0.75% to 1.05%). Narrower intervals mean more precise estimates. Higher confidence levels (99% vs 95%) and greater variability widen intervals.'],
  ['It would include 0 because the mean is smaller', 'With n = 800, the CI would be narrow and well above 0.'],
  ['It would be 16 times narrower', 'Width falls with the square root of sample size.'],
  ['It would be about half as wide', 'This would require a 4-fold increase in sample size.']
 ], a:2,
 k:'CI width ∝ SD/√n; larger n → narrower CI (16× n → ¼ width); higher confidence level or more variability → wider CI.'
},
{
 id:'bs71', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A research team is planning a randomized trial of a new drug to prevent atrial fibrillation after cardiac surgery. The statistician lists the factors needed to calculate the required number of patients. The team wants to keep the trial as small as possible while still answering the question.',
 ex:[{t:'table',title:'Planning assumptions',head:['Factor','Value'],rows:[['Expected AF rate with placebo','30%'],['Expected AF rate with drug','20%'],['Significance level (α)','0.05, two-sided'],['Desired power','80%']]}],
 ask:'Which change would require more patients in the trial?',
 c:[
  ['Using a one-sided test instead of two-sided', 'A one-sided test needs fewer patients.'],
  ['Expecting a smaller difference between groups, such as 30% vs 25%', 'Correct. Required sample size increases when the expected effect size is smaller, when power is set higher (e.g., 90%), when α is set lower (e.g., 0.01), and when the outcome is more variable or rarer. Larger expected differences need fewer patients.'],
  ['Expecting a larger difference between groups, such as 30% vs 10%', 'A larger effect needs fewer patients.'],
  ['Raising α from 0.05 to 0.10', 'A larger α needs fewer patients.'],
  ['Choosing an outcome that is more common', 'More common outcomes need fewer patients.'],
  ['Lowering the desired power from 80% to 70%', 'Lower power needs fewer patients.']
 ], a:1,
 k:'Sample size ↑ with smaller effect size, higher power, lower α, more variability, rarer outcomes.'
},
{
 id:'bs72', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A large trial in 40,000 adults finds that a new blood pressure drug lowers systolic pressure by 1.5 mm Hg more than the standard drug (95% CI 1.0 to 2.0; p < 0.001). It costs 10 times as much and has more side effects. A smaller trial of 120 patients finds that another drug lowers pain scores by 3 points on a 10-point scale compared with placebo (95% CI −0.5 to 6.5; p = 0.09).',
 ask:'Which statement best interprets these results?',
 c:[
  ['The first result is statistically significant but probably not clinically important; the second may be clinically important but is imprecise and not statistically significant', 'Correct. Statistical significance shows that a result is unlikely due to chance; clinical significance depends on whether the effect size matters to patients. Very large studies can detect tiny, unimportant differences. Small studies may miss real, important effects (low power); a wide CI that includes both no effect and a large effect calls for a larger study.'],
  ['The first trial is biased because it is too large', 'Large size increases precision, not bias.'],
  ['Both results are clinically and statistically significant', 'The second is not statistically significant.'],
  ['A smaller p-value means a larger effect', 'p-values don\'t measure effect size.'],
  ['The first drug should replace the standard because p < 0.001', 'A 1.5 mm Hg difference has little clinical value given cost and side effects.'],
  ['The second drug has been proven ineffective', 'Failure to reject the null does not prove no effect.']
 ], a:0,
 k:'Statistical significance ≠ clinical significance; huge samples detect trivial effects; small samples can miss important effects (wide CI).'
},
{
 id:'cv108', s:'Cardiovascular', d:'Immunology',
 q:'A 58-year-old man started on a new antibiotic for osteomyelitis 3 weeks ago now has fever, an itchy rash, chest discomfort and shortness of breath. ECG shows sinus tachycardia with nonspecific ST-T changes. Echocardiography shows a mildly reduced ejection fraction. Endomyocardial biopsy is done.',
 ex:[{t:'table',title:'Endomyocardial biopsy',head:['Feature','Finding'],rows:[['Infiltrate','Interstitial lymphocytes, macrophages and many eosinophils'],['Myocytes','Focal damage'],['Granulomas','Absent'],['Giant cells','Absent']]}],
 labs:[['Troponin I','2.4 ng/mL (high)'],['Eosinophils','1,900/mm³'],['CRP','88 mg/L'],['Viral PCR panel','Negative']],
 ask:'Which is the most appropriate first step in management?',
 c:[
  ['Stop the suspected drug and give corticosteroids', 'Correct. Hypersensitivity (eosinophilic) myocarditis is a drug-induced, T cell-mediated reaction (sulfonamides, β-lactams, minocycline, clozapine, anticonvulsants). It causes fever, rash, peripheral eosinophilia and myocardial injury, with eosinophils in the myocardium. Treatment: stop the offending drug and give corticosteroids. Other eosinophilic causes include eosinophilic granulomatosis with polyangiitis, hypereosinophilic syndrome and parasites.'],
  ['Arrange heart transplant evaluation', 'This is premature for a reversible drug reaction.'],
  ['Start broad-spectrum antibiotics for bacterial myocarditis', 'The picture is a drug reaction, not infection.'],
  ['Begin anticoagulation for myocardial infarction', 'There is no coronary occlusion pattern.'],
  ['Give IV immunoglobulin for viral myocarditis', 'Viral PCR is negative and biopsy shows eosinophils.'],
  ['Start an antiparasitic drug for Chagas disease', 'There is no exposure history.']
 ], a:0,
 k:'Hypersensitivity myocarditis: drug-induced (sulfonamides, β-lactams, clozapine, minocycline), fever, rash, eosinophilia, eosinophils on biopsy; stop drug, corticosteroids.'
},
{
 id:'cv109', s:'Cardiovascular', d:'Physiology',
 q:'A 66-year-old man with a prior anterior myocardial infarction has cardiac MRI to assess his heart function. His heart rate is 70/min.',
 ex:[{t:'table',title:'Cardiac MRI',head:['Measure','Value'],rows:[['LV end-diastolic volume','200 mL'],['LV end-systolic volume','140 mL'],['Heart rate','70/min']]}],
 ask:'What are his stroke volume, ejection fraction and cardiac output?',
 c:[
  ['200 mL, 100% and 14 L/min', 'This uses EDV as stroke volume.'],
  ['60 mL, 30% and 4.2 L/min', 'Correct. Stroke volume = EDV − ESV = 200 − 140 = 60 mL. Ejection fraction = SV/EDV = 60/200 = 30% (normal ≥55%). Cardiac output = SV × HR = 60 × 70 = 4,200 mL/min = 4.2 L/min. A reduced EF indicates systolic dysfunction (HFrEF), common after a large infarct.'],
  ['80 mL, 40% and 5.6 L/min', 'Stroke volume is 200 − 140 = 60 mL.'],
  ['60 mL, 43% and 4.2 L/min', 'This divides SV by ESV instead of EDV.'],
  ['60 mL, 30% and 8.4 L/min', 'Cardiac output is SV × HR = 4.2 L/min.'],
  ['140 mL, 70% and 9.8 L/min', 'This uses ESV as stroke volume.']
 ], a:1,
 k:'SV = EDV − ESV; EF = SV/EDV (normal ≥55%); CO = SV × HR.'
},
{
 id:'cv110', s:'Cardiovascular', d:'Pathology',
 q:'A 61-year-old man had mediastinal radiation for Hodgkin lymphoma 20 years ago. Over 8 months he has developed fatigue, an enlarged abdomen with fluid, leg swelling and exertional shortness of breath. Exam shows elevated jugular venous pressure that rises further with inspiration, a sharp early diastolic sound after S2, and hepatomegaly with ascites. Lung fields are clear. CT shows a thickened, calcified pericardium. Cardiac catheterization shows a rapid early diastolic dip followed by a plateau in ventricular pressure.',
 ask:'Which mechanism best explains his findings?',
 c:[
  ['A stiff pericardium limits ventricular filling in mid-to-late diastole, equalizing diastolic pressures', 'Correct. Constrictive pericarditis results from a thickened, fibrotic and often calcified pericardium (prior radiation, cardiac surgery, TB in endemic areas, viral pericarditis). Early diastolic filling is rapid and then abruptly halted (pericardial knock, "dip and plateau" or square root sign). JVP rises with inspiration (Kussmaul sign) because the rigid shell blocks the increased venous return. Right-sided congestion dominates. Treatment is pericardiectomy.'],
  ['Severe tricuspid regurgitation', 'This causes a holosystolic murmur and pulsatile liver.'],
  ['Left ventricular systolic failure', 'His lungs are clear and the problem is filling.'],
  ['Fluid in the pericardial sac compresses the heart throughout diastole', 'This is tamponade, with pulsus paradoxus and no knock.'],
  ['Amyloid infiltration stiffens the myocardium', 'Restrictive cardiomyopathy has a thick myocardium, not pericardium.'],
  ['Pulmonary hypertension from lung fibrosis', 'This would not cause pericardial calcification.']
 ], a:0,
 k:'Constrictive pericarditis: rigid pericardium (radiation, surgery, TB, viral); pericardial knock, Kussmaul sign, dip-and-plateau, right-sided congestion; pericardiectomy.'
},
{
 id:'cv111', s:'Cardiovascular', d:'Genetics',
 q:'A 6-year-old boy is evaluated for short stature and a heart murmur. Exam shows a webbed neck, low-set posteriorly rotated ears, widely spaced eyes with drooping lids, a broad chest with pectus excavatum and undescended testes. A systolic ejection murmur with an ejection click is heard at the left upper sternal border. Echocardiography shows a thickened, dysplastic pulmonic valve with stenosis. Karyotype is 46,XY.',
 ask:'Which genetic mechanism most likely underlies his condition?',
 c:[
  ['Microdeletion of 7q11.23 including elastin', 'Williams syndrome causes supravalvular aortic stenosis.'],
  ['Gain-of-function mutation in a RAS-MAPK pathway gene such as PTPN11', 'Correct. Noonan syndrome (autosomal dominant, often PTPN11, also SOS1, RAF1, KRAS) is a RASopathy. Features resemble Turner syndrome (webbed neck, short stature, wide-spaced eyes) but affect both sexes with a normal karyotype. Pulmonic stenosis with a dysplastic valve and hypertrophic cardiomyopathy are typical. Other features: cryptorchidism, bleeding problems, mild learning issues.'],
  ['Trisomy 21', 'Down syndrome causes endocardial cushion defects.'],
  ['Loss of an X chromosome (45,X)', 'This is Turner syndrome; his karyotype is 46,XY.'],
  ['Microdeletion of 22q11', 'DiGeorge causes conotruncal defects, hypocalcemia and thymic aplasia.'],
  ['Fibrillin-1 mutation', 'Marfan syndrome causes tall stature and aortic root dilation.']
 ], a:1,
 k:'Noonan syndrome: AD RAS-MAPK (PTPN11); Turner-like features with normal karyotype in both sexes; pulmonic stenosis, HCM, cryptorchidism, bleeding.'
},
{
 id:'cv112', s:'Cardiovascular', d:'Physiology',
 q:'A 67-year-old man is admitted 6 hours after the start of crushing chest pain. ECG shows ST elevation in V1–V5. He is confused, his skin is cool and mottled, and urine output is low. Blood pressure is 80/50 mm Hg and heart rate 118/min. Crackles are heard throughout both lungs. A pulmonary artery catheter is placed.',
 ex:[{t:'table',title:'Hemodynamics',head:['Measure','Value','Normal'],rows:[['Cardiac index','1.6 L/min/m²','2.5–4.0'],['PCWP','28 mm Hg','6–12'],['Systemic vascular resistance','1,900 dyn·s/cm⁵','800–1,200'],['Mixed venous O2 saturation','48%','65–75%']]}],
 ask:'Which type of shock best fits this pattern?',
 c:[
  ['Anaphylactic shock', 'SVR would be low with flushing and wheeze.'],
  ['Neurogenic shock', 'SVR would be low with bradycardia.'],
  ['Cardiogenic shock from pump failure', 'Correct. Cardiogenic shock (e.g., large anterior MI) shows low cardiac output, high PCWP (backed-up left-sided pressure causing pulmonary edema), high SVR (compensatory vasoconstriction) and low mixed venous O2 from increased tissue extraction. Hypovolemic shock has low PCWP. Distributive (septic) shock has low SVR and often high cardiac output. Obstructive shock (tamponade, massive PE) has low output with high right-sided pressures.'],
  ['Obstructive shock from massive pulmonary embolism', 'PCWP is usually normal or low, with high right-sided pressures.'],
  ['Hypovolemic shock', 'PCWP would be low.'],
  ['Septic shock', 'SVR would be low and cardiac output often high.']
 ], a:2,
 k:'Cardiogenic shock: ↓CO, ↑PCWP (pulmonary edema), ↑SVR, ↓SvO2. Hypovolemic: ↓PCWP. Distributive: ↓SVR.'
},
{
 id:'cv113', s:'Cardiovascular', d:'Pathology',
 q:'A 26-year-old man has had sharp chest pain for 2 days that worsens when he lies flat or takes a deep breath and improves when he sits up and leans forward. He had a cold 10 days ago. Exam shows a scratchy, three-part sound heard best at the left sternal border with the patient leaning forward. His blood pressure is normal without pulsus paradoxus.',
 ex:[{t:'ecg',rhythm:'sinus',rate:96}],
 labs:[['Troponin I','Normal'],['CRP','42 mg/L'],['ECG','Diffuse concave ST elevation in most leads with PR depression; PR elevation in aVR']],
 ask:'Which is the most appropriate treatment?',
 c:[
  ['High-dose glucocorticoids as first line', 'Steroids are second line and raise recurrence risk.'],
  ['Antibiotics for bacterial pericarditis', 'This is a viral picture.'],
  ['Emergent cardiac catheterization', 'Diffuse ST elevation with PR depression and normal troponin suggests pericarditis, not STEMI.'],
  ['Thrombolytic therapy', 'This is dangerous in pericarditis (risk of hemopericardium).'],
  ['Pericardiocentesis', 'There is no tamponade.'],
  ['An NSAID plus colchicine', 'Correct. Acute pericarditis is usually viral (coxsackievirus B) or idiopathic. It causes pleuritic, positional chest pain relieved by leaning forward, a friction rub and diffuse ST elevation with PR depression (unlike regional ST elevation in MI). Treat with NSAIDs (or aspirin) plus colchicine, which lowers recurrence. Other causes include uremia, autoimmune disease, post-MI (Dressler), radiation and cancer.']
 ], a:5,
 k:'Acute pericarditis: viral (coxsackie B), positional pleuritic pain, friction rub, diffuse ST elevation + PR depression; NSAIDs + colchicine.'
},
{
 id:'cv114', s:'Cardiovascular', d:'Biochemistry',
 q:'A 72-year-old woman takes warfarin for atrial fibrillation. Her INR has been stable at 2.5. She is started on a 10-day antibiotic course for a urinary tract infection and eats very little during the illness. A week later she has bruising and gum bleeding.',
 labs:[['INR','6.8'],['aPTT','44 s (mildly prolonged)'],['Platelets','240,000/mm³'],['Hemoglobin','11.9 g/dL']],
 ask:'Which step does warfarin block?',
 c:[
  ['Inhibition of plasminogen activation', 'This describes tranexamic acid.'],
  ['Reduction of vitamin K epoxide back to active vitamin K, which is needed for γ-carboxylation of factors II, VII, IX and X', 'Correct. Warfarin inhibits vitamin K epoxide reductase (VKORC1). Active vitamin K is needed for γ-carboxylation of glutamate residues on factors II, VII, IX, X and proteins C and S, which lets them bind calcium and phospholipids. Factor VII has the shortest half-life, so PT/INR rises first. Antibiotics (killing gut bacteria that make vitamin K), poor diet and CYP2C9 inhibitors raise INR. Reverse with vitamin K and prothrombin complex concentrate if bleeding is serious.'],
  ['Activation of antithrombin', 'This describes heparin.'],
  ['Blocking of the platelet P2Y12 receptor', 'This describes clopidogrel.'],
  ['Direct inhibition of factor Xa', 'This describes apixaban and rivaroxaban.'],
  ['Direct inhibition of thrombin', 'This describes dabigatran.']
 ], a:1,
 k:'Warfarin: inhibits VKORC1 → no γ-carboxylation of II, VII, IX, X, C, S; PT/INR (VII shortest half-life); antibiotics/diet/CYP2C9 inhibitors ↑ INR; reverse with vitamin K + PCC.'
},
{
 id:'cv115', s:'Cardiovascular', d:'Anatomy',
 q:'A 38-year-old woman has sudden weakness of her right arm and difficulty speaking that began while she was straining to lift a heavy box. She returned from a long international flight 3 days ago and has a swollen, tender left calf. She has no history of atrial fibrillation or hypertension. Transthoracic echocardiography with agitated saline shows bubbles crossing from the right atrium to the left atrium within three beats after a Valsalva maneuver.',
 ask:'Which developmental failure explains the route of her embolus?',
 c:[
  ['Failure of the membranous ventricular septum to form', 'This causes a VSD.'],
  ['Excessive resorption of the septum primum', 'This causes an ostium secundum atrial septal defect.'],
  ['Failure of the septum primum and septum secundum to fuse after birth', 'Correct. A patent foramen ovale results from incomplete fusion of the septum primum and septum secundum. Normally, rising left atrial pressure after birth presses them together. Maneuvers that raise right atrial pressure (Valsalva, coughing, straining) can open a PFO, allowing a venous clot (e.g., DVT) to cross into systemic circulation: paradoxical embolism, causing stroke. PFO is present in about 25% of adults.'],
  ['Failure of the endocardial cushions to fuse', 'This causes atrioventricular septal defects.'],
  ['Failure of the aorticopulmonary septum to spiral', 'This causes transposition of the great arteries.'],
  ['Persistence of the ductus arteriosus', 'A PDA connects the aorta and pulmonary artery.']
 ], a:2,
 k:'PFO: failed fusion of septum primum and secundum; ↑RA pressure (Valsalva) → right-to-left paradoxical embolism (DVT → stroke); ~25% of adults.'
},
{
 id:'cv116', s:'Cardiovascular', d:'Physiology',
 q:'A 22-year-old man is brought in after a diving accident in shallow water. He cannot move his arms or legs and has no sensation below the clavicles. His blood pressure is 76/40 mm Hg and his heart rate is 48/min. His skin is warm, dry and pink below the level of injury. He has no signs of bleeding, and a FAST exam is negative. MRI shows a cervical spinal cord injury at C5.',
 ask:'Which mechanism best explains his hypotension and bradycardia?',
 c:[
  ['Histamine release causing anaphylaxis', 'There is no allergen, rash or wheeze.'],
  ['Loss of sympathetic outflow below the injury with unopposed vagal tone to the heart', 'Correct. Neurogenic shock follows spinal cord injury above T6. Sympathetic fibers leave the cord from T1–L2, so a high cervical injury cuts off sympathetic tone: arterioles and veins dilate (low SVR, warm, dry skin, venous pooling) and cardiac accelerator fibers (T1–T4) are lost, leaving vagal input unopposed (bradycardia). Treatment: fluids, vasopressors with α and β activity (e.g., norepinephrine), and atropine for symptomatic bradycardia.'],
  ['Release of cytokines causing septic shock', 'There is no infection, and septic shock causes tachycardia.'],
  ['Tension pneumothorax compressing the heart', 'This causes tachycardia and distended neck veins.'],
  ['Pump failure from a myocardial contusion', 'Cardiogenic shock causes cool skin and high filling pressures.'],
  ['Hidden blood loss causing hypovolemic shock', 'Hypovolemia causes tachycardia and cool, clammy skin.']
 ], a:1,
 k:'Neurogenic shock: cord injury above T6 → loss of sympathetic tone → ↓SVR, warm dry skin, bradycardia (unopposed vagus); fluids, norepinephrine, atropine.'
},
{
 id:'cv117', s:'Cardiovascular', d:'Pathology',
 q:'A 28-year-old thin woman has occasional palpitations and atypical chest pain. Auscultation shows a mid-systolic click followed by a late systolic murmur at the apex. When she stands up from squatting, the click moves earlier toward S1 and the murmur gets longer. When she squats, the click moves later. Echocardiography shows billowing of both mitral leaflets into the left atrium during systole with mild regurgitation.',
 ask:'Which histologic change in the valve is most characteristic of this condition?',
 c:[
  ['Fibrous thickening and fusion of the commissures', 'This is rheumatic mitral stenosis.'],
  ['Myxomatous degeneration with accumulation of proteoglycans and weakening of collagen', 'Correct. Mitral valve prolapse results from myxomatous degeneration: excess proteoglycans (mucopolysaccharides) and disrupted collagen and elastic fibers make the leaflets thick, floppy and redundant. It causes a midsystolic click and late systolic murmur. Maneuvers that reduce LV volume (standing, Valsalva) make the click earlier; increasing volume (squatting) delays it. It is linked to Marfan syndrome, Ehlers-Danlos and polycystic kidney disease. Complications include severe MR, endocarditis and arrhythmias.'],
  ['Aschoff bodies with Anitschkow cells', 'These are in rheumatic carditis.'],
  ['Infiltration by amyloid', 'Amyloid causes restrictive cardiomyopathy.'],
  ['Sterile vegetations of fibrin and platelets', 'This is nonbacterial thrombotic endocarditis.'],
  ['Dystrophic calcification of the valve', 'This is calcific aortic stenosis.']
 ], a:1,
 k:'MVP: myxomatous degeneration (proteoglycans, weak collagen); midsystolic click + late systolic murmur; standing/Valsalva → earlier click; Marfan, EDS, ADPKD.'
},
{
 id:'cv118', s:'Cardiovascular', d:'Histology',
 q:'In a histology lab, students compare two arteries from an autopsy. Specimen 1 has a thick tunica media made of many concentric fenestrated sheets of elastic tissue alternating with smooth muscle. Specimen 2 has a tunica media made mostly of smooth muscle layers, with a prominent internal elastic lamina and a thinner external elastic lamina.',
 ask:'Which statement best describes Specimen 1?',
 c:[
  ['It is a lymphatic vessel', 'Lymphatics have thin walls and valves.'],
  ['It is a capillary with a single endothelial layer', 'Capillaries lack a media.'],
  ['It is a muscular artery that controls blood distribution', 'This describes Specimen 2.'],
  ['It is a large vein with a thick adventitia', 'Veins have a thin media and thick adventitia.'],
  ['It is an arteriole that controls resistance', 'Arterioles have only 1–2 smooth muscle layers.'],
  ['It is an elastic artery, like the aorta, whose recoil maintains pressure and flow during diastole', 'Correct. Elastic (conducting) arteries such as the aorta, pulmonary trunk and common carotid have many elastic lamellae in the media. They stretch during systole and recoil in diastole (Windkessel effect), smoothing flow. Muscular (distributing) arteries such as the femoral and coronary arteries have mostly smooth muscle and distinct internal and external elastic laminae; they control distribution of blood. Arterioles are the main resistance vessels.']
 ], a:5,
 k:'Elastic arteries (aorta, pulmonary trunk): many elastic lamellae, recoil in diastole (Windkessel). Muscular arteries: smooth muscle media, distinct IEL/EEL, distribution. Arterioles: resistance.'
},
{
 id:'cv119', s:'Cardiovascular', d:'Pathology',
 q:'A 34-year-old tall man has had increasing shortness of breath on exertion. He is 198 cm tall with long arms and fingers, a high-arched palate and a history of a lens dislocation. Exam shows a bounding pulse, a wide pulse pressure (BP 150/50 mm Hg), head bobbing with each heartbeat and a high-pitched, blowing decrescendo diastolic murmur at the left sternal border. Echocardiography shows a dilated aortic root at 5.2 cm with severe regurgitation.',
 ask:'Which mechanism best explains his wide pulse pressure?',
 c:[
  ['Increased stroke volume ejected in systole and backflow into the ventricle in diastole', 'Correct. In chronic aortic regurgitation, blood leaks back into the LV in diastole, lowering diastolic pressure, and the volume-overloaded LV ejects a large stroke volume, raising systolic pressure. This widens pulse pressure, causing bounding pulses, head bobbing (de Musset) and other signs. Aortic root dilation (Marfan syndrome from fibrillin-1 defects with cystic medial degeneration, bicuspid valve, syphilis, aging) separates the leaflets. Eccentric hypertrophy develops.'],
  ['Stiff, calcified aortic valve narrowing the outflow', 'This is aortic stenosis, with a narrow pulse pressure.'],
  ['Reduced stroke volume from systolic failure', 'Stroke volume is increased in chronic AR.'],
  ['Pericardial constriction limiting filling', 'This would not widen pulse pressure.'],
  ['Increased peripheral resistance raising diastolic pressure', 'Diastolic pressure is low here.'],
  ['Mitral valve leaflet prolapse', 'This causes a systolic murmur.']
 ], a:0,
 k:'Aortic regurgitation: ↑SV + diastolic backflow → wide pulse pressure, bounding pulse, head bobbing; decrescendo diastolic murmur; aortic root dilation (Marfan, cystic medial degeneration).'
},
{
 id:'en83', s:'Endocrine', d:'Pharmacology',
 q:'A 46-year-old woman with Cushing disease is waiting for repeat pituitary surgery after a first operation did not cure her. In the meantime, her endocrinologist starts an oral antifungal drug to lower her cortisol. She is warned about liver injury and drug interactions. Her husband, who was given the same drug years ago for a fungal infection, developed breast enlargement and low libido.',
 ask:'Which mechanism explains how this drug lowers cortisol and causes the husband\'s side effects?',
 c:[
  ['It blocks mineralocorticoid receptors', 'This describes spironolactone, which also causes gynecomastia but does not lower cortisol.'],
  ['It activates dopamine D2 receptors on corticotrophs', 'Cabergoline has a limited role and does not cause these effects.'],
  ['It blocks glucocorticoid receptors', 'This describes mifepristone.'],
  ['It inhibits cytochrome P450 enzymes in steroid synthesis, including side-chain cleavage and 17α-hydroxylase/17,20-lyase', 'Correct. Ketoconazole inhibits fungal 14α-demethylase but also human CYP enzymes in steroidogenesis (desmolase/side-chain cleavage, 17α-hydroxylase, 17,20-lyase, 11β-hydroxylase). This lowers cortisol and androgen synthesis, so it is used for hypercortisolism; in men low testosterone causes gynecomastia and low libido. It also strongly inhibits CYP3A4 (drug interactions) and can cause hepatotoxicity. Other steroidogenesis inhibitors: metyrapone (11β-hydroxylase), osilodrostat.'],
  ['It inhibits 5α-reductase', 'This describes finasteride.'],
  ['It suppresses ACTH release by acting as a somatostatin analog', 'This describes pasireotide.']
 ], a:3,
 k:'Ketoconazole: inhibits human steroidogenic CYPs (side-chain cleavage, 17α-hydroxylase/17,20-lyase) → ↓cortisol, ↓androgens (gynecomastia); CYP3A4 inhibitor; hepatotoxic.'
},
{
 id:'en84', s:'Endocrine', d:'Pathology',
 q:'A 57-year-old woman has new diabetes, foul-smelling greasy stools and 9 kg of weight loss. She had her gallbladder removed for gallstones 6 months ago. Her stomach acid is low. CT shows a 4-cm mass in the head of the pancreas with liver lesions. Biopsy shows a well-differentiated neuroendocrine tumor.',
 labs:[['Glucose (fasting)','186 mg/dL'],['Fecal fat','24 g/day'],['Gastrin','Low-normal'],['Plasma hormone level','Very high (inhibitory peptide)']],
 ask:'Which hormone is the tumor most likely secreting?',
 c:[
  ['Gastrin', 'Gastrinoma causes high acid and ulcers.'],
  ['Serotonin', 'Carcinoid causes flushing and diarrhea.'],
  ['Insulin', 'Insulinoma causes hypoglycemia.'],
  ['Vasoactive intestinal peptide', 'VIPoma causes watery diarrhea and hypokalemia.'],
  ['Glucagon', 'Glucagonoma causes necrolytic migratory erythema and DVT.'],
  ['Somatostatin', 'Correct. Somatostatinoma (from delta cells) causes the inhibitory syndrome: diabetes (inhibits insulin), gallstones (inhibits CCK and gallbladder contraction), steatorrhea (inhibits pancreatic enzymes and secretin), and achlorhydria (inhibits gastrin and acid). Tumors are often large and malignant at diagnosis, in the pancreas or duodenum.']
 ], a:5,
 k:'Somatostatinoma: delta cells; diabetes, gallstones, steatorrhea, achlorhydria (inhibitory syndrome).'
},
{
 id:'en85', s:'Endocrine', d:'Biochemistry',
 q:'In a cell signaling experiment, investigators add four hormones to cultured cells and track where the receptor is and how quickly the response begins. Hormone W causes a response within seconds by raising cAMP. Hormone X binds a receptor in the cytoplasm that moves into the nucleus after binding. Hormone Y binds a receptor already in the nucleus. Hormone Z activates a receptor tyrosine kinase.',
 ex:[{t:'table',title:'Observations',head:['Hormone','Receptor location','Response time'],rows:[['W','Cell membrane','Seconds'],['X','Cytoplasm → nucleus','Hours'],['Y','Nucleus','Hours'],['Z','Cell membrane','Minutes']]}],
 ask:'Which hormone is most likely cortisol?',
 c:[
  ['Hormone Y, which binds a nuclear receptor', 'This pattern fits thyroid hormone.'],
  ['Hormone W, which raises cAMP', 'This describes peptide hormones like glucagon or ACTH.'],
  ['Hormone W, because cortisol acts in seconds', 'Cortisol acts mainly through slow genomic effects.'],
  ['Hormone Z, because cortisol uses JAK-STAT signaling', 'JAK-STAT is used by GH, prolactin and cytokines.'],
  ['Hormone X, which binds a cytoplasmic receptor that releases heat shock proteins and moves to the nucleus to alter gene transcription', 'Correct. Steroid hormones are lipid-soluble and cross the membrane. Glucocorticoid, mineralocorticoid, androgen and progesterone receptors sit in the cytoplasm bound to heat shock proteins; hormone binding releases them, and the complex moves to the nucleus to bind hormone response elements on DNA. Thyroid hormone, vitamin D and retinoic acid receptors are already in the nucleus (Hormone Y). Effects take hours because new proteins must be made.'],
  ['Hormone Z, which activates a receptor tyrosine kinase', 'This describes insulin and growth factors.']
 ], a:4,
 k:'Steroid receptors (glucocorticoid, mineralocorticoid, androgen, progesterone): cytoplasmic with HSPs → nucleus. Thyroid, vitamin D, retinoid receptors: nuclear. Peptides: membrane (cAMP, RTK, JAK-STAT).'
},
{
 id:'en86', s:'Endocrine', d:'Physiology',
 q:'A 35-year-old woman is found to have mildly high calcium on routine labs. She has no kidney stones, bone pain or symptoms. Her father and sister also have "slightly high calcium" that has never caused problems. A neck ultrasound is normal.',
 labs:[['Calcium','10.9 mg/dL'],['PTH','62 pg/mL (upper-normal)'],['Phosphate','3.0 mg/dL'],['24-h urine calcium','40 mg/day (low)'],['Calcium:creatinine clearance ratio','0.005 (low)'],['25-OH vitamin D','32 ng/mL']],
 ask:'Which mechanism best explains her findings?',
 c:[
  ['Thiazide diuretic use', 'She takes no medications.'],
  ['Excess vitamin D intake', 'PTH would be suppressed and vitamin D level high.'],
  ['A parathyroid adenoma secreting excess PTH', 'Primary hyperparathyroidism usually has high urine calcium.'],
  ['Activating mutation of the calcium-sensing receptor', 'This causes autosomal dominant hypocalcemia.'],
  ['An inactivating mutation in the calcium-sensing receptor raises the calcium set point in the parathyroid and kidney', 'Correct. Familial hypocalciuric hypercalcemia (autosomal dominant, loss-of-function CaSR mutation) means parathyroid cells need higher calcium to suppress PTH, and the kidney reabsorbs more calcium. Result: mild hypercalcemia, normal or mildly high PTH and low urine calcium (Ca/Cr clearance ratio <0.01). It is benign and needs no surgery, so it must be distinguished from primary hyperparathyroidism, which has high urine calcium.'],
  ['Tumor secretion of PTHrP', 'PTH would be suppressed.']
 ], a:4,
 k:'FHH: AD inactivating CaSR → mild hypercalcemia, normal/↑PTH, low urine calcium (Ca/Cr clearance <0.01); benign; no parathyroidectomy.'
},
{
 id:'en87', s:'Endocrine', d:'Pathology',
 q:'A 9-year-old girl has had increased thirst, frequent urination, bedwetting after being dry for years, and 4 kg weight loss over 3 weeks despite a big appetite. Today she has abdominal pain, vomiting and deep, rapid breathing. Her breath smells fruity. Her grandmother has Hashimoto thyroiditis.',
 labs:[['Glucose','482 mg/dL'],['pH','7.12'],['Bicarbonate','8 mEq/L'],['β-hydroxybutyrate','6.2 mmol/L'],['C-peptide','Very low'],['GAD65 antibodies','Positive'],['Insulin autoantibodies','Positive']],
 ask:'Which histologic finding would be expected in her pancreatic islets early in the disease?',
 c:[
  ['Calcifications from chronic pancreatitis', 'This causes diabetes in adults with alcohol use.'],
  ['Iron deposition in islets', 'This is hemochromatosis.'],
  ['Islet cell hyperplasia', 'This is seen in infants of diabetic mothers.'],
  ['Amyloid deposits in islets', 'Islet amyloid (amylin) is typical of type 2 diabetes.'],
  ['Fatty replacement of exocrine pancreas from cystic fibrosis', 'CF-related diabetes is a different process.'],
  ['Infiltration of islets by lymphocytes (insulitis) with selective loss of beta cells', 'Correct. Type 1 diabetes is T cell-mediated autoimmune destruction of beta cells, with lymphocytic infiltration of islets (insulitis) and autoantibodies (GAD65, insulin, IA-2, ZnT8). Alpha and delta cells are spared. It is linked to HLA-DR3 and DR4 and other autoimmune diseases. Absolute insulin deficiency leads to diabetic ketoacidosis.']
 ], a:5,
 k:'Type 1 DM: autoimmune insulitis (T cells), beta-cell loss; GAD65/insulin/IA-2/ZnT8 antibodies; HLA-DR3/DR4; low C-peptide; DKA.'
},
{
 id:'en88', s:'Endocrine', d:'Histology',
 q:'In a histology lab, students examine a section of a normal anterior pituitary stained with hematoxylin and eosin. They see three groups of cells: cells with pink cytoplasmic granules (acidophils), cells with blue-purple granules (basophils) and pale cells with few granules (chromophobes). The instructor then shows a section of a pituitary tumor from a patient with large hands, a prominent jaw and diabetes.',
 ask:'Which hormones are made by acidophils?',
 c:[
  ['ADH and oxytocin', 'These are made in the hypothalamus and released from the posterior pituitary.'],
  ['ACTH and TSH', 'These are made by basophils.'],
  ['FSH and LH', 'These are made by basophils.'],
  ['TSH and growth hormone', 'TSH is made by basophils.'],
  ['Melatonin and serotonin', 'These are made by the pineal gland and enterochromaffin cells.'],
  ['Growth hormone and prolactin', 'Correct. Acidophils make GH (somatotrophs) and prolactin (lactotrophs). Basophils make the glycoprotein and POMC hormones: FSH, LH, ACTH and TSH ("B-FLAT": Basophils - FSH, LH, ACTH, TSH). The patient\'s acromegaly comes from a GH-secreting (acidophil) adenoma. The anterior pituitary derives from Rathke pouch (oral ectoderm).']
 ], a:5,
 k:'Anterior pituitary: acidophils = GH, prolactin; basophils = FSH, LH, ACTH, TSH (B-FLAT). Posterior pituitary releases ADH, oxytocin.'
},
{
 id:'en89', s:'Endocrine', d:'Physiology',
 q:'An 11-year-old girl is evaluated for muscle cramps and tingling around her mouth. She is short with a round face, obesity and short fourth and fifth fingers on both hands. Her mother is also short with the same hand features but has normal blood calcium. Tapping in front of the girl\'s ear causes twitching of her facial muscles.',
 labs:[['Calcium','6.9 mg/dL'],['Phosphate','7.1 mg/dL'],['PTH','420 pg/mL (very high)'],['Creatinine','0.5 mg/dL'],['Magnesium','2.0 mg/dL'],['Urine cAMP after PTH infusion','No rise']],
 ask:'Which mechanism best explains her lab findings?',
 c:[
  ['Autoimmune destruction of the parathyroid glands', 'PTH would be low.'],
  ['Calcium-sensing receptor activation', 'This would lower PTH.'],
  ['Chronic kidney disease', 'Creatinine is normal.'],
  ['Vitamin D deficiency', 'Phosphate would be low, not high.'],
  ['Low magnesium blocking PTH release', 'Magnesium is normal and PTH is high.'],
  ['End-organ resistance to PTH from a defect in the Gs alpha protein that couples the PTH receptor to adenylyl cyclase', 'Correct. Pseudohypoparathyroidism type 1A results from a GNAS mutation inherited from the mother (imprinting), causing kidney and bone resistance to PTH: low calcium, high phosphate and high PTH, with no cAMP response to PTH. Albright hereditary osteodystrophy (short stature, round face, obesity, short 4th/5th metacarpals) is present. When the mutation is inherited from the father, patients have Albright features without hormone resistance (pseudopseudohypoparathyroidism), like her mother.']
 ], a:5,
 k:'Pseudohypoparathyroidism 1A: maternal GNAS (Gsα) defect → PTH resistance (↓Ca, ↑phosphate, ↑PTH, no urinary cAMP rise) + Albright osteodystrophy; paternal = pseudopseudo (no resistance).'
},
{
 id:'en90', s:'Endocrine', d:'Pathology',
 q:'A 64-year-old man with obesity had type 2 diabetes for 18 years. Early on, diet and metformin kept his glucose in range, but over the years he needed a sulfonylurea, then a GLP-1 agonist, and finally insulin. He dies of a myocardial infarction. At autopsy, his pancreatic islets contain pink, amorphous extracellular material that shows apple-green birefringence under polarized light after Congo red staining.',
 ask:'Which statement best explains the material in his islets?',
 c:[
  ['It is immune complexes from autoimmune insulitis', 'This is not the finding in type 2 diabetes.'],
  ['It is hemosiderin from iron overload', 'Hemosiderin stains with Prussian blue, not Congo red.'],
  ['It is amyloid formed from amylin co-secreted with insulin by beta cells, which contributes to progressive beta-cell loss', 'Correct. Type 2 diabetes involves insulin resistance plus progressive beta-cell dysfunction. Islet amyloid polypeptide (amylin) is co-secreted with insulin; in type 2 diabetes it aggregates into amyloid deposits in islets, which may contribute to beta-cell failure and the need for escalating treatment. Type 1 diabetes shows insulitis instead.'],
  ['It is glycogen from hyperglycemia', 'Glycogen does not show apple-green birefringence.'],
  ['It is AA amyloid from chronic inflammation', 'AA amyloid is from serum amyloid A in chronic inflammation.'],
  ['It is AL amyloid from light chains', 'AL amyloid comes from plasma cell disorders.']
 ], a:2,
 k:'Type 2 DM: insulin resistance + progressive beta-cell failure; islet amyloid from amylin (IAPP), Congo red apple-green birefringence. Type 1: insulitis.'
},
{
 id:'en91', s:'Endocrine', d:'Pharmacology',
 q:'A 68-year-old woman with osteoporosis (T-score −3.0) starts a weekly oral drug. She is told to take it first thing in the morning with a full glass of plain water, stay upright for 30 minutes and not eat until then. After 5 years of therapy, she has new dull thigh pain, and a radiograph shows thickening of the lateral cortex of the femoral shaft. Her dentist also asks about the drug before planning a tooth extraction.',
 ask:'Which mechanism best explains how this drug works?',
 c:[
  ['It increases calcium absorption in the gut', 'This describes calcitriol.'],
  ['It activates estrogen receptors in bone', 'This describes raloxifene.'],
  ['It binds hydroxyapatite and is taken up by osteoclasts, inhibiting farnesyl pyrophosphate synthase and causing osteoclast apoptosis', 'Correct. Nitrogen-containing bisphosphonates (alendronate, risedronate, zoledronic acid) bind bone mineral and are absorbed by resorbing osteoclasts, where they inhibit farnesyl pyrophosphate synthase in the mevalonate pathway, disrupting osteoclast function. They are poorly absorbed and can cause pill esophagitis (hence the dosing rules). Rare long-term effects: atypical femoral fractures and osteonecrosis of the jaw (especially after dental procedures, high IV doses in cancer).'],
  ['It binds sclerostin to increase bone formation', 'This describes romosozumab.'],
  ['It binds RANKL and blocks osteoclast formation', 'This describes denosumab.'],
  ['It activates PTH receptors intermittently', 'This describes teriparatide.']
 ], a:2,
 k:'Bisphosphonates: bind hydroxyapatite, inhibit osteoclast farnesyl pyrophosphate synthase; take upright with water (esophagitis); osteonecrosis of jaw, atypical femur fractures.'
},
{
 id:'en92', s:'Endocrine', d:'Physiology',
 q:'A 29-year-old nurse has palpitations, weight loss, heat intolerance and anxiety for 2 months. She wants to lose weight before her wedding. Exam shows tachycardia, a fine tremor and no goiter, eye findings or neck tenderness. Radioactive iodine uptake is very low throughout the thyroid.',
 labs:[['TSH','<0.01 mU/L'],['Free T4','3.4 ng/dL (high)'],['T3','High'],['Thyroglobulin','Low'],['TSH receptor antibodies','Negative'],['ESR','8 mm/h']],
 ask:'Which explanation best fits her findings?',
 c:[
  ['She has a toxic adenoma', 'This shows a hot nodule with suppressed tissue around it.'],
  ['She has a TSH-secreting pituitary adenoma', 'TSH would be normal or high.'],
  ['She is taking thyroid hormone, which suppresses TSH and thyroid activity, so thyroglobulin is low', 'Correct. Exogenous thyroid hormone (factitious thyrotoxicosis) suppresses TSH, so the gland is inactive: low radioactive iodine uptake and low thyroglobulin, without goiter. Other low-uptake causes (subacute thyroiditis, painless thyroiditis) release stored hormone with high thyroglobulin. Graves disease has high diffuse uptake and TSH receptor antibodies. A toxic nodule shows focal uptake.'],
  ['She has painless (silent) thyroiditis', 'Thyroglobulin would be high from gland destruction.'],
  ['She has subacute granulomatous thyroiditis', 'This causes a tender thyroid, high ESR and high thyroglobulin.'],
  ['She has Graves disease', 'Uptake would be high and diffuse with positive antibodies.']
 ], a:2,
 k:'Factitious thyrotoxicosis: ↓TSH, ↑T4, low RAI uptake, LOW thyroglobulin (vs thyroiditis: high thyroglobulin; Graves: high uptake, TRAb).'
},
{
 id:'et88', s:'Ethics & communication', d:'Ethics',
 q:'A 52-year-old man with diabetes has repeatedly missed appointments, ignored advice and was verbally rude to front-desk staff at his last two visits. His primary care physician feels the relationship is no longer working and wants to stop being his doctor. The patient currently has an insulin prescription that will run out in 3 weeks.',
 ask:'What is the most appropriate way for the physician to end the relationship?',
 c:[
  ['Discharge him only after reporting him to the medical board', 'There is no reason for a board report.'],
  ['Tell him verbally at the next visit and refuse further contact', 'Written notice and a transition period are needed.'],
  ['Ask the front desk to refuse his calls without telling him', 'This is abandonment without notice.'],
  ['Continue as his physician indefinitely because doctors may not end relationships', 'Physicians may end relationships properly.'],
  ['Give written notice, continue care for a reasonable transition period (often about 30 days), help him find a new physician and transfer records', 'Correct. Physicians may end a relationship for reasons such as repeated nonadherence or abusive behavior, but they must avoid abandonment. This requires advance written notice, continued urgent care and prescriptions for a reasonable period, help finding another physician and transfer of records. Ending care in the middle of an acute crisis, or for discriminatory reasons, is not acceptable.'],
  ['Stop seeing him immediately and cancel his insulin', 'This is abandonment and is dangerous.']
 ], a:4,
 k:'Ending a patient relationship: written notice, interim care (~30 days) including prescriptions, help find new physician, transfer records; avoid abandonment and discrimination.'
},
{
 id:'et89', s:'Ethics & communication', d:'Ethics',
 q:'A 31-year-old woman has had a runny nose, sore throat and mild cough for 4 days. She has no fever and her exam shows mild nasal congestion and clear lungs. She says, "I always get antibiotics for this, and I have an important work trip next week. Please just give me a Z-pack."',
 ask:'What is the most appropriate response?',
 c:[
  ['Order a chest x-ray to reassure her', 'This is not indicated.'],
  ['Prescribe azithromycin to keep her satisfied', 'Unneeded antibiotics cause harm and resistance.'],
  ['Prescribe a delayed antibiotic prescription to fill if she feels worse in 2 days', 'Delayed prescribing is used in some infections like otitis, but not for clear viral colds.'],
  ['Refer her to another physician who might prescribe', 'This avoids the conversation.'],
  ['Explain that this is a viral cold that antibiotics won\'t help, discuss the harms, and offer symptom relief and a plan if she gets worse', 'Correct. Physicians should not prescribe treatment that is not medically indicated. Explore her concerns (her trip), explain that antibiotics do not treat viral infections and may cause side effects, C. difficile and resistance, and offer effective symptom care and clear return precautions. This respects autonomy while following nonmaleficence and good stewardship.'],
  ['Refuse and end the visit', 'This misses her concerns and offers no care.']
 ], a:4,
 k:'Patient requests antibiotics for viral illness: explore concerns, explain lack of benefit and harms, offer symptom care and return precautions; don\'t prescribe nonindicated treatment.'
},
{
 id:'et90', s:'Ethics & communication', d:'Ethics',
 q:'A 38-year-old man comes to an urgent care clinic for back pain that he says began after lifting boxes. He says ibuprofen and acetaminophen "do nothing" and that only one specific brand-name opioid helps. He says he lost his last prescription and cannot reach his regular doctor. His exam shows full range of motion and no neurologic deficits. The state prescription monitoring database shows opioid prescriptions from four different prescribers in the past 3 months.',
 ask:'What is the most appropriate response?',
 c:[
  ['Tell him he is a drug addict and must leave', 'This is stigmatizing and unprofessional.'],
  ['Prescribe the requested opioid but at a lower dose', 'This does not address the concern.'],
  ['Refuse to see him and ask him to leave', 'He should still receive care and screening.'],
  ['Call the police', 'Seeking medications is not by itself a crime requiring police.'],
  ['Prescribe a short opioid course because pain is subjective', 'The database pattern suggests misuse.'],
  ['Share your concern about the database findings in a nonjudgmental way, decline to prescribe opioids, offer other pain treatment and screen for opioid use disorder', 'Correct. Signs of possible misuse include multiple prescribers, requests for specific drugs, lost prescriptions and pain out of proportion to findings. The physician should discuss the concern honestly and respectfully, avoid prescribing opioids, offer nonopioid treatment, screen for opioid use disorder and offer treatment (buprenorphine, methadone, naltrexone) and naloxone if appropriate. Calling police is not appropriate unless a crime like forgery has occurred.']
 ], a:5,
 k:'Suspected opioid misuse: check PDMP, discuss concerns nonjudgmentally, don\'t prescribe, offer nonopioid care, screen for OUD, offer treatment and naloxone.'
},
{
 id:'et91', s:'Ethics & communication', d:'Behavioral science',
 q:'A 55-year-old woman asks whether she should take a statin. Her 10-year risk of a heart attack or stroke is estimated at 10%. Her physician tells her the drug lowers that risk by 25%. The patient says, "So I go from a 100% chance of trouble to 75%?" The physician wants to explain the benefit clearly.',
 ask:'Which statement best communicates her expected benefit?',
 c:[
  ['"Only 2.5% benefit, so it\'s not worth it."', 'Whether it is worth it is her decision after understanding the numbers.'],
  ['"The drug will prevent your heart attack."', 'Most people would not have had an event; this overstates benefit.'],
  ['"Out of 100 women like you, about 10 would have a heart attack or stroke in 10 years without the drug and about 7 or 8 with it."', 'Correct. A 25% relative risk reduction on a 10% baseline risk gives an absolute risk reduction of 2.5% (10% → 7.5%), or a number needed to treat of 40 over 10 years. Presenting absolute numbers with a common denominator (natural frequencies, icon arrays) helps patients understand risk better than relative risk alone, which tends to overstate benefit.'],
  ['"Statistics are complicated; just trust me and take it."', 'This is paternalistic and does not support informed choice.'],
  ['"Your risk goes from 100% to 75%."', 'This is incorrect.'],
  ['"The drug cuts your risk by 25%."', 'Relative risk alone overstates the benefit and caused her confusion.']
 ], a:2,
 k:'Communicate risk with absolute numbers and common denominators (e.g., 10 → 7.5 per 100); relative risk overstates benefit; ARR 2.5% → NNT 40.'
},
{
 id:'et92', s:'Ethics & communication', d:'Ethics',
 q:'A 49-year-old man was diagnosed with prostate cancer, and his urologist recommended radical prostatectomy. At a follow-up visit, he says he has read that radiation is another option and asks whether he can see another specialist for a second opinion before deciding. He worries the urologist will be offended.',
 ask:'What is the most appropriate response by the urologist?',
 c:[
  ['Tell him a second opinion is unnecessary because surgery is best', 'This discourages informed decision-making.'],
  ['Tell him insurance does not cover second opinions', 'This is not a reason to discourage him and may be untrue.'],
  ['Agree but tell him he must find another urologist for future care', 'Seeking a second opinion is not grounds to end the relationship.'],
  ['Support the request, offer to send his records and suggest names of radiation oncologists', 'Correct. Patients have the right to seek second opinions, especially for serious, elective decisions with several reasonable options. Supporting the request respects autonomy and builds trust. The physician should help by sharing records and referrals and remain available to continue care.'],
  ['Refuse to release his records to another physician', 'Patients have a right to their records.'],
  ['Schedule surgery right away to avoid delay', 'There is time to make an informed choice in most prostate cancers.']
 ], a:3,
 k:'Second opinions: support them, share records, give referrals, stay available; part of informed decision-making and autonomy.'
},
{
 id:'et93', s:'Ethics & communication', d:'Ethics',
 q:'A 42-year-old woman with a long psychiatric and medical history asks her primary care physician for a complete copy of her medical record, including office notes and lab results, so she can bring it to a new specialist and read it herself. The physician worries that some notes describe her behavior in ways that may upset her.',
 ask:'What is the most appropriate response?',
 c:[
  ['Require a court order', 'No court order is needed for a patient\'s own records.'],
  ['Provide only lab results and not notes', 'She has a right to her full designated record set.'],
  ['Provide the records in a timely way; offer to go over them with her', 'Correct. Under HIPAA, patients have a right to access and receive copies of their records, generally within 30 days, and may be charged a reasonable cost-based fee. Access can be denied only in narrow cases (e.g., a licensed professional determines access is reasonably likely to endanger life or physical safety), not because content may upset the patient. Offering to review the notes together helps. Psychotherapy notes kept separately are an exception.'],
  ['Edit the notes before releasing them', 'Altering records is unethical and illegal.'],
  ['Release them only to the new specialist, not to her', 'She may request her own copy.'],
  ['Refuse because the notes may upset her', 'Upsetting content is not a valid reason to deny access.']
 ], a:2,
 k:'Patients have a right to their medical records (HIPAA, ~30 days, reasonable fee); deny only if danger to life/safety; psychotherapy notes excepted; never alter records.'
},
{
 id:'et94', s:'Ethics & communication', d:'Ethics',
 q:'A hospital billing clerk needs to submit a claim for a patient\'s appendectomy. The clerk asks the surgeon\'s office to send the patient\'s entire medical record, including psychiatric history, HIV status and past substance use treatment notes, "just to be safe." Separately, a physician treating the patient in the ICU asks for the complete record to guide care.',
 ask:'Which response best follows privacy rules for the billing request?',
 c:[
  ['Send the full record but remove only the HIV status', 'The full record exceeds what billing needs.'],
  ['Send the full record to the ICU physician but nothing to billing', 'Billing may receive the minimum needed.'],
  ['Send only the information needed for the claim, such as the procedure, diagnosis codes and dates', 'Correct. The HIPAA minimum necessary standard requires that uses and disclosures of protected health information for payment and operations be limited to the minimum needed. It does not apply to disclosures to providers for treatment, so the ICU physician can receive what is needed for care. Substance use disorder treatment records have extra federal protections (42 CFR Part 2).'],
  ['Ask the patient\'s family for permission', 'Family permission is not the standard.'],
  ['Send the entire record because billing is part of health care operations', 'Payment disclosures must be limited to the minimum necessary.'],
  ['Refuse to send any information without written authorization', 'Payment disclosures are allowed without authorization, limited to the minimum.']
 ], a:2,
 k:'HIPAA minimum necessary: limit PHI for payment/operations to what is needed; not applied to treatment disclosures; SUD records have extra protection (Part 2).'
},
{
 id:'et95', s:'Ethics & communication', d:'Behavioral science',
 q:'At a 9-month well-child visit, a father says his son has started crawling, pulls himself up on furniture, puts everything in his mouth and has begun crying when his parents leave the room. The family lives in an older house with stairs and has a swimming pool. The father asks what to expect before the next visit at 12 months.',
 ask:'Which anticipatory guidance is most appropriate at this visit?',
 c:[
  ['Switch the car seat to forward-facing', 'Infants should remain rear-facing as long as possible.'],
  ['Separation anxiety at this age suggests an anxiety disorder', 'Separation anxiety is normal at 9–18 months.'],
  ['Teach him to read by 12 months', 'This is not a developmental expectation.'],
  ['Install stair gates, keep small objects and chemicals out of reach, fence the pool, keep the car seat rear-facing and expect separation anxiety', 'Correct. Anticipatory guidance prepares families for upcoming development and risks. At 9–12 months, infants crawl, cruise and explore by mouth, so injury prevention (stairs, choking hazards, poisons, water safety, hot water heater at <120°F, rear-facing car seat) is key. Separation anxiety and stranger anxiety are normal at this age. Lead screening may be relevant in older homes.'],
  ['Begin toilet training now', 'Toilet training usually begins around 2–3 years.'],
  ['Give honey to soothe teething', 'Honey is avoided under 12 months (botulism).']
 ], a:3,
 k:'Anticipatory guidance 9–12 months: childproofing (stairs, choking, poisons), pool fencing, rear-facing car seat, water heater <120°F; normal separation/stranger anxiety; no honey <12 months.'
},
{
 id:'et96', s:'Ethics & communication', d:'Ethics',
 q:'A 34-year-old woman comes to the emergency department with a forearm fracture she says came from falling down stairs. She has bruises of different ages on her upper arms and neck. When her partner steps out, she quietly admits that her partner hurt her. She asks the physician not to tell anyone, says she is not ready to leave and is afraid of what will happen if police are called. She has no children, has decision-making capacity, and the state does not require reporting of intimate partner violence for competent adults.',
 ask:'What is the most appropriate next step?',
 c:[
  ['Respect her wishes not to report, document the injuries, assess her safety and offer resources and a safety plan', 'Correct. For competent adult victims of intimate partner violence, physicians generally respect confidentiality and autonomy unless state law mandates reporting (some states require reporting of certain injuries, such as weapon injuries). The physician should ask privately, document carefully, assess immediate danger (escalating violence, weapons, strangulation), provide hotline and shelter information and help create a safety plan. Mandatory reporting applies to child and elder abuse.'],
  ['Confront the partner when he returns', 'This could put her at greater risk.'],
  ['Discuss the abuse in front of her partner to show support', 'Abuse should be discussed privately.'],
  ['Call the police immediately despite her refusal', 'Competent adults generally choose whether to report, unless law requires it.'],
  ['Do nothing beyond treating the fracture', 'Safety assessment and resources are essential.'],
  ['Tell her she must leave the relationship today', 'Pressure may harm trust; she decides when she is ready.']
 ], a:0,
 k:'IPV in competent adult: private screening, document, assess danger (strangulation, weapons), resources and safety plan; respect autonomy unless state mandates reporting; mandatory for child/elder abuse.'
},
{
 id:'et97', s:'Ethics & communication', d:'Ethics',
 q:'A 79-year-old man with moderate Alzheimer disease lives with his 76-year-old wife, who is his only caregiver. At his visit, she looks exhausted and tearful. She says he wakes several times a night, wanders and sometimes does not recognize her. She has stopped seeing friends, has lost weight and says, "I love him, but I can\'t keep doing this." The patient is clean, well fed and shows no signs of injury.',
 ask:'What is the most appropriate next step by the physician?',
 c:[
  ['Tell her she must place him in a nursing home now', 'This is one option, but the family should decide with support.'],
  ['Focus only on the patient because the wife is not the patient', 'Caregiver well-being directly affects the patient.'],
  ['Report the wife to Adult Protective Services for possible neglect', 'There are no signs of neglect or abuse.'],
  ['Start the patient on a sedating antipsychotic so he sleeps', 'Antipsychotics raise mortality in dementia and are not first line.'],
  ['Acknowledge her stress, screen her for depression and offer support such as respite care, adult day programs, home help and caregiver support groups', 'Correct. Caregiver strain is common in dementia care and raises the risk of caregiver depression, illness and, in some cases, neglect or abuse. The physician should recognize and validate the caregiver\'s stress, screen for depression and burnout, and connect the family with services: respite care, adult day programs, home health aides, social work and support groups. There is no sign of abuse requiring a report.'],
  ['Reassure her that this is normal and will pass', 'Dementia progresses; she needs support, not false reassurance.']
 ], a:4,
 k:'Caregiver strain in dementia: validate, screen caregiver for depression, offer respite care, adult day programs, home help, support groups, social work.'
},
{
 id:'gi97', s:'Gastrointestinal', d:'Pathology',
 q:'A 14-year-old girl has crampy abdominal pain and vomiting. Imaging shows a small-bowel intussusception with a polyp at the lead point. She has dark brown-blue freckles on her lips, inside her mouth and on her fingers that have been present since early childhood. Her father had similar spots and was diagnosed with pancreatic cancer at 50. Endoscopy shows multiple polyps in the jejunum. A resected polyp shows branching smooth muscle bands covered by normal mucosa.',
 ask:'Which statement about her condition is most accurate?',
 c:[
  ['It is a sporadic inflammatory polyp with no cancer risk', 'This is inherited with cancer risk.'],
  ['It is caused by SMAD4 mutation with juvenile polyps in the colon', 'This is juvenile polyposis.'],
  ['It is caused by APC mutation with thousands of adenomas', 'This is FAP.'],
  ['It is an autosomal dominant syndrome of hamartomatous polyps from STK11 mutation, with increased risk of several cancers', 'Correct. Peutz-Jeghers syndrome (autosomal dominant, STK11/LKB1) causes hamartomatous polyps throughout the GI tract (especially the small bowel), with a characteristic tree-like smooth muscle core, and mucocutaneous hyperpigmentation of the lips, mouth, hands and genitalia. Polyps can cause intussusception and bleeding. There is a raised risk of colorectal, breast, pancreatic, stomach, small bowel and ovarian/testicular cancers.'],
  ['It is a mismatch repair defect with few polyps', 'This is Lynch syndrome.'],
  ['It is caused by PTEN mutation with hamartomas, macrocephaly and trichilemmomas', 'This is Cowden syndrome.']
 ], a:3,
 k:'Peutz-Jeghers: AD STK11; hamartomatous small-bowel polyps (arborizing smooth muscle), mucocutaneous pigmentation; intussusception; ↑ colorectal, breast, pancreas, gonadal cancers.'
},
{
 id:'gi98', s:'Gastrointestinal', d:'Microbiology',
 q:'On the third day of a cruise, more than 200 passengers and crew develop sudden vomiting, watery non-bloody diarrhea, abdominal cramps and low-grade fever. Most recover within 2 days. Hand sanitizer stations with alcohol gel were widely used. Stool testing of several patients finds a virus by RT-PCR. Investigators note that very few virus particles are needed to cause infection and that the virus survives on surfaces for days.',
 ask:'Which statement about the virus is most accurate?',
 c:[
  ['It is a segmented double-stranded RNA virus mainly affecting young children', 'This describes rotavirus.'],
  ['It is a nonenveloped, single-stranded positive-sense RNA virus that resists alcohol, so handwashing with soap and bleach cleaning are needed', 'Correct. Norovirus (Caliciviridae) is the most common cause of acute gastroenteritis outbreaks in adults: cruise ships, nursing homes, restaurants. It is nonenveloped, very infectious at low doses, stable on surfaces and relatively resistant to alcohol sanitizers; soap and water and chlorine bleach are more effective. Illness lasts 1–3 days. Immunity is short-lived and strains vary.'],
  ['It is a DNA virus that remains latent', 'Norovirus is an RNA virus without latency.'],
  ['It is an enveloped virus easily killed by alcohol gels', 'Norovirus is nonenveloped and resists alcohol.'],
  ['It is a bacterium producing a heat-stable toxin', 'This would be a bacterial cause, and RT-PCR found a virus.'],
  ['It causes bloody diarrhea with hemolytic uremic syndrome', 'This describes Shiga toxin-producing E. coli.']
 ], a:1,
 k:'Norovirus: nonenveloped +ssRNA (Calicivirus); outbreaks (cruise ships, nursing homes); low infectious dose, surface-stable, alcohol-resistant → soap and bleach; 1–3 days.'
}
);

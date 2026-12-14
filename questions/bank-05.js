// Question bank, batch 05. Same format as questions-original.js; see tools/topic_map.tsv for the topic of each id.
// Written for this app (MIT License). Not yet reviewed by a physician.
window.ORIGINAL_QUESTIONS=window.ORIGINAL_QUESTIONS||[];
window.ORIGINAL_QUESTIONS.push(
{
 id:'bc43', s:'Biochem & genetics', d:'Genetics',
 q:'A newborn girl is small for gestational age. Prenatal ultrasound showed growth restriction, polyhydramnios and a heart defect. On examination she has a small jaw, a prominent back of the head, low-set malformed ears, and clenched fists with the index finger overlapping the third finger and the fifth finger overlapping the fourth. Her feet have rounded soles ("rocker-bottom"). Echocardiogram shows a ventricular septal defect. Her mother is 42 years old.',
 labs:[['Karyotype','47,XX,+18'],['Maternal first-trimester screen (earlier)','Low hCG, low PAPP-A'],['Maternal second-trimester screen','Low AFP, low hCG, low estriol, normal inhibin A']],
 ask:'Which statement best describes this condition?',
 c:[
  ['A microdeletion on chromosome 22q11', 'DiGeorge syndrome causes conotruncal defects, hypocalcemia and thymic hypoplasia.'],
  ['A balanced Robertsonian translocation in the mother', 'Robertsonian translocations involve acrocentric chromosomes (13, 14, 15, 21, 22).'],
  ['Trisomy 13, with holoprosencephaly and cleft lip as key features', 'Patau syndrome causes cleft lip/palate, polydactyly and holoprosencephaly.'],
  ['Trisomy 21, with high hCG and inhibin on screening', 'Down syndrome screening shows high hCG and inhibin.'],
  ['Monosomy X, with lymphedema of hands and feet', 'Turner syndrome causes lymphedema, webbed neck and coarctation.'],
  ['Trisomy 18, usually from maternal meiotic nondisjunction; most affected infants die within the first year', 'Correct. Edwards syndrome (trisomy 18): micrognathia, prominent occiput, low-set ears, clenched hands with overlapping fingers, rocker-bottom feet, VSD, intellectual disability. Screening shows low hCG, PAPP-A, AFP and estriol (all low, normal inhibin). Risk rises with maternal age. Most infants die within the first year.']
 ], a:5,
 k:'Trisomy 18 (Edwards): micrognathia, prominent occiput, clenched hands with overlapping fingers, rocker-bottom feet, VSD; screening: all markers low (hCG, PAPP-A, AFP, estriol), normal inhibin; death usually in first year.'
},
{
 id:'bc44', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 14-month-old boy has a large liver, mild muscle weakness and episodes of low blood sugar when he goes too long without eating, though less severe than in some related disorders. His growth is slow. Liver biopsy shows glycogen with abnormal, short outer branches (limit dextrin-like structure). Unlike a child with glucose-6-phosphatase deficiency, his lactate and uric acid are normal, and a glucagon injection after a meal raises his glucose but glucagon after a long fast does not.',
 labs:[['Fasting glucose','48 mg/dL'],['Lactate','1.2 mmol/L (normal)'],['Uric acid','4.8 mg/dL (normal)'],['ALT','210 U/L'],['Creatine kinase','420 U/L'],['Triglycerides','260 mg/dL']],
 ask:'Deficiency of which enzyme best explains these findings?',
 c:[
  ['Branching enzyme', 'Andersen disease produces long unbranched glycogen and early cirrhosis.'],
  ['Muscle glycogen phosphorylase', 'McArdle disease causes exercise cramps and myoglobinuria without hepatomegaly.'],
  ['Liver glycogen phosphorylase', 'Hers disease causes mild hypoglycemia and hepatomegaly but normal glycogen structure.'],
  ['Glucose-6-phosphatase', 'Von Gierke disease causes severe hypoglycemia with high lactate, uric acid and triglycerides.'],
  ['Debranching enzyme (alpha-1,6-glucosidase)', 'Correct. Cori disease (GSD III) prevents removal of branch points, so glycogen with short outer chains (limit dextrin) builds up in liver and muscle. Glycogen phosphorylase can still release glucose from outer branches, so hypoglycemia is milder, and gluconeogenesis is intact, so lactate and uric acid are normal. Muscle involvement raises CK.'],
  ['Lysosomal acid alpha-glucosidase', 'Pompe disease causes cardiomegaly and hypotonia without hypoglycemia.']
 ], a:4,
 k:'GSD III (Cori): debranching enzyme deficiency → limit dextrin–like glycogen, hepatomegaly, milder hypoglycemia, myopathy (↑CK); normal lactate and uric acid (gluconeogenesis intact).'
},
{
 id:'bc45', s:'Biochem & genetics', d:'Genetics',
 q:'A newborn boy has a cleft lip and palate, very small eyes, an extra finger on each hand, and a scalp defect at the crown with no skin. Brain MRI shows a single forebrain ventricle without separation of the hemispheres. Echocardiogram shows a ventricular septal defect. Abdominal ultrasound shows enlarged, cystic kidneys. Karyotype is performed.',
 labs:[['Karyotype','47,XY,+13'],['Maternal first-trimester screen (earlier)','Low hCG, low PAPP-A']],
 ask:'Which developmental mechanism best explains the brain finding?',
 c:[
  ['Failure of the forebrain (prosencephalon) to divide into two hemispheres, linked to disrupted Sonic hedgehog signaling', 'Correct. Patau syndrome (trisomy 13): holoprosencephaly, cleft lip/palate, microphthalmia, polydactyly, cutis aplasia, congenital heart disease and polycystic kidneys. Holoprosencephaly results from failed midline cleavage of the prosencephalon (SHH pathway). Most infants die in the first year.'],
  ['Agenesis of the cerebellar vermis with cystic fourth ventricle', 'This is Dandy-Walker malformation.'],
  ['Failure of neuronal migration to the cortex', 'This causes lissencephaly or heterotopias.'],
  ['Herniation of the cerebellar vermis through the foramen magnum', 'This is a Chiari malformation.'],
  ['Obstruction of CSF at the cerebral aqueduct', 'This causes hydrocephalus with enlarged lateral ventricles.'],
  ['Failure of the neural tube to close at the cranial end', 'This causes anencephaly.']
 ], a:0,
 k:'Trisomy 13 (Patau): holoprosencephaly (SHH), cleft lip/palate, microphthalmia, polydactyly, cutis aplasia, heart defects, polycystic kidneys. Screening: low hCG, low PAPP-A.'
},
{
 id:'bc46', s:'Biochem & genetics', d:'Biochemistry',
 q:'In a study of liver cells, researchers feed rats a high-carbohydrate meal and measure fatty acid synthesis. Synthesis rises sharply after the meal. Adding a drug that blocks the transport of citrate out of mitochondria stops synthesis. Synthesis is also reduced when cytosolic NADPH production by the pentose phosphate pathway is blocked. The first committed step requires biotin and is stimulated by citrate and insulin but inhibited by glucagon through AMP-activated and protein kinase A phosphorylation.',
 ask:'Which enzyme catalyzes the rate-limiting step of this pathway?',
 c:[
  ['Hormone-sensitive lipase', 'This breaks down stored triglycerides.'],
  ['Carnitine palmitoyltransferase I', 'CPT-1 is the rate-limiting step of fatty acid oxidation.'],
  ['Acetyl-CoA carboxylase, which converts acetyl-CoA to malonyl-CoA', 'Correct. Fatty acid synthesis occurs in the cytosol. Acetyl-CoA leaves mitochondria as citrate (citrate shuttle). Acetyl-CoA carboxylase (biotin) makes malonyl-CoA (rate-limiting; activated by insulin and citrate, inhibited by glucagon, epinephrine and AMPK). Fatty acid synthase uses NADPH (from pentose phosphate pathway and malic enzyme). Malonyl-CoA also inhibits CPT-1, blocking fatty acid oxidation.'],
  ['HMG-CoA reductase', 'This is the rate-limiting step of cholesterol synthesis.'],
  ['Citrate synthase', 'Citrate synthase starts the TCA cycle.'],
  ['Pyruvate carboxylase', 'This enzyme uses biotin for gluconeogenesis, making oxaloacetate.']
 ], a:2,
 k:'Fatty acid synthesis: cytosol, citrate shuttle, acetyl-CoA carboxylase (biotin, rate-limiting, ↑insulin/citrate, ↓glucagon/AMPK) → malonyl-CoA; fatty acid synthase uses NADPH. Malonyl-CoA inhibits CPT-1.'
},
{
 id:'bc47', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 2-year-old boy is brought to the emergency department after a viral illness with vomiting and poor eating for 2 days. He is lethargic and has a large liver. He also has weak muscles. Blood glucose is very low and his urine has no ketones. His plasma shows very low free carnitine levels and low acylcarnitines. His muscle biopsy shows fat droplets in muscle fibers.',
 labs:[['Glucose','32 mg/dL'],['Urine ketones','Negative'],['Ammonia','95 μmol/L (high)'],['AST','180 U/L'],['Creatine kinase','1,200 U/L'],['Free carnitine','Very low']],
 ask:'Which step in metabolism is most directly impaired?',
 c:[
  ['Uptake of glucose into muscle', 'GLUT4 defects do not cause hypoketotic hypoglycemia.'],
  ['Medium-chain acyl-CoA dehydrogenation', 'MCAD deficiency raises C8 acylcarnitines; carnitine is low secondarily but acylcarnitines are high.'],
  ['Conversion of acetyl-CoA to ketone bodies by HMG-CoA synthase', 'This would not lower carnitine or cause fat in muscle.'],
  ['Transport of long-chain fatty acids into mitochondria for beta-oxidation', 'Correct. Long-chain fatty acyl-CoA cannot cross the inner mitochondrial membrane without carnitine (CPT-1, translocase, CPT-2). In carnitine deficiency (often from a defective carnitine transporter), fasting causes hypoketotic hypoglycemia because beta-oxidation cannot supply acetyl-CoA for ketones and energy for gluconeogenesis. Muscle weakness, cardiomyopathy and fat in muscle occur. Treat with carnitine and avoid fasting.'],
  ['Breakdown of glycogen to glucose', 'Glycogen storage diseases cause ketotic or lactic hypoglycemia, not fat in muscle.'],
  ['The urea cycle', 'Mild hyperammonemia is secondary; the primary defect is fatty acid transport.']
 ], a:3,
 k:'Carnitine deficiency: long-chain fatty acids cannot enter mitochondria → hypoketotic hypoglycemia with fasting, myopathy, cardiomyopathy, fatty muscle, mild hyperammonemia. Treat carnitine, avoid fasting.'
},
{
 id:'bc48', s:'Biochem & genetics', d:'Genetics',
 q:'A 3-week-old girl is evaluated because her cry sounds high-pitched and mewing, like a cat. She had a low birth weight and feeds poorly. Examination shows a small head, round face, widely spaced eyes, epicanthal folds and low-set ears. Hypotonia is present. Echocardiogram shows a ventricular septal defect. Standard karyotype and FISH are performed.',
 labs:[['Karyotype','46,XX,del(5)(p15.2)'],['FISH','Loss of 5p terminal region']],
 ask:'Which genetic change best explains her findings?',
 c:[
  ['A deletion on chromosome 4p', 'Wolf-Hirschhorn syndrome has a "Greek warrior helmet" face.'],
  ['A deletion of part of the short arm of chromosome 5', 'Correct. Cri-du-chat syndrome results from a deletion of 5p (5p−): high-pitched cat-like cry, microcephaly, round face, hypertelorism, epicanthal folds, intellectual disability and congenital heart disease (VSD). Most are new deletions.'],
  ['A deletion on chromosome 7q11.23', 'This causes Williams syndrome.'],
  ['A deletion on chromosome 22q11', 'This causes DiGeorge/velocardiofacial syndrome.'],
  ['Loss of paternal 15q11–13', 'This causes Prader-Willi syndrome.'],
  ['Trisomy 18', 'Trisomy 18 shows clenched hands and rocker-bottom feet.']
 ], a:1,
 k:'Cri-du-chat: 5p deletion → cat-like cry, microcephaly, hypertelorism, epicanthal folds, intellectual disability, VSD.'
},
{
 id:'bc49', s:'Biochem & genetics', d:'Biochemistry',
 q:'A 30-year-old man takes part in a supervised fasting study. Blood is drawn at intervals while he drinks only water for 5 days. His glucose falls slightly in the first day and then stays stable. His insulin falls, and glucagon rises. By day 3, the level of one class of fuels in the blood has risen many-fold and his brain is using it for a large share of its energy. His breath has a fruity smell.',
 ex:[{t:'line',title:'Blood fuels during fasting',x:{label:'Days of fasting',min:0,max:5,step:1},y:{label:'Concentration (mmol/L)',min:0,max:8,step:1},series:[{name:'Glucose',pts:[[0,5],[1,4.2],[2,4],[3,3.8],[4,3.8],[5,3.7]]},{name:'Ketone bodies',dash:true,pts:[[0,0.1],[1,0.6],[2,2.2],[3,4.5],[4,5.6],[5,6.2]]},{name:'Free fatty acids',pts:[[0,0.5],[1,0.9],[2,1.2],[3,1.4],[4,1.5],[5,1.5]]}]}],
 ask:'Which statement best explains the rise in this fuel?',
 c:[
  ['Ketones are produced in the cytosol by HMG-CoA reductase', 'HMG-CoA reductase is for cholesterol synthesis; ketogenesis uses mitochondrial HMG-CoA synthase.'],
  ['High insulin stimulates fatty acid oxidation', 'Insulin is low during fasting and inhibits lipolysis.'],
  ['The liver makes ketones and uses them for its own energy', 'The liver lacks thiophorase and cannot use ketones.'],
  ['Low insulin and high glucagon release fatty acids, which the liver oxidizes; the acetyl-CoA is converted to ketone bodies because oxaloacetate is used for gluconeogenesis', 'Correct. In fasting, lipolysis supplies fatty acids. Liver beta-oxidation produces acetyl-CoA faster than the TCA cycle can use it (oxaloacetate is diverted to gluconeogenesis). HMG-CoA synthase (mitochondrial) is the rate-limiting step of ketogenesis. Ketones fuel brain and muscle, sparing protein. The liver cannot use ketones because it lacks succinyl-CoA:acetoacetate CoA transferase (thiophorase).'],
  ['Muscle protein is converted directly to ketones', 'Most amino acids feed gluconeogenesis; ketones mainly come from fat.'],
  ['Red blood cells produce ketones from glucose', 'Red cells use glucose by glycolysis; they cannot make ketones.']
 ], a:3,
 k:'Ketogenesis: liver mitochondria, HMG-CoA synthase; fasting (↓insulin, ↑glucagon) → fatty acid oxidation; oxaloacetate diverted to gluconeogenesis. Brain uses ketones in prolonged fasting; liver cannot (no thiophorase).'
},
{
 id:'bc50', s:'Biochem & genetics', d:'Genetics',
 q:'A 4-year-old girl has a heart murmur and developmental delay. She is very friendly and talkative with strangers, loves music and has a wide mouth, full lips and puffy eyes. She is anxious and has trouble with drawing and puzzles. Echocardiogram shows narrowing of the aorta just above the aortic valve. As an infant she had high blood calcium. FISH testing shows a microdeletion on chromosome 7 that includes the elastin gene.',
 labs:[['Calcium (infancy)','12.4 mg/dL'],['Calcium (now)','9.8 mg/dL'],['FISH','Deletion 7q11.23 (ELN)']],
 ask:'Which feature is most directly explained by loss of one copy of the elastin gene?',
 c:[
  ['Aortic root dilation', 'This is seen in Marfan syndrome (fibrillin-1).'],
  ['Friendly, talkative personality', 'This is linked to other deleted genes.'],
  ['Hypercalcemia in infancy', 'This is thought to relate to vitamin D sensitivity, not elastin.'],
  ['Tetralogy of Fallot', 'This is typical of 22q11 deletion.'],
  ['Intellectual disability', 'This involves other genes in the region.'],
  ['Supravalvular aortic stenosis', 'Correct. Williams syndrome (7q11.23 deletion including ELN): elfin facies, very friendly personality, intellectual disability with relative strength in verbal skills and weakness in visuospatial skills, infant hypercalcemia (increased sensitivity to vitamin D), and supravalvular aortic stenosis from elastin haploinsufficiency.']
 ], a:5,
 k:'Williams syndrome: 7q11.23 deletion (ELN); elfin facies, extreme friendliness, intellectual disability (good verbal, poor visuospatial), infant hypercalcemia, supravalvular aortic stenosis (elastin).'
},
{
 id:'bs46', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Researchers compare two blood tests for detecting sepsis in emergency department patients. For each test, they calculate sensitivity and specificity at many different cutoff values and plot the results. Test A\'s curve bows close to the upper left corner, and test B\'s curve lies near the diagonal line. The area under the curve (AUC) is 0.91 for test A and 0.56 for test B.',
 ex:[{t:'line',title:'ROC curves',x:{label:'1 − specificity (false positive rate)',min:0,max:1,step:0.2},y:{label:'Sensitivity',min:0,max:1,step:0.2},series:[{name:'Test A',pts:[[0,0],[0.05,0.55],[0.1,0.75],[0.2,0.87],[0.4,0.95],[0.7,0.99],[1,1]]},{name:'Test B',dash:true,pts:[[0,0],[0.2,0.25],[0.4,0.46],[0.6,0.66],[0.8,0.83],[1,1]]},{name:'Chance',dots:true,pts:[[0,0],[1,1]]}]}],
 ask:'Which statement best interprets these results?',
 c:[
  ['Test B is better because its curve is closer to a straight line', 'A curve near the diagonal shows poor discrimination.'],
  ['The AUC is the positive predictive value of each test', 'AUC does not depend on prevalence; predictive values do.'],
  ['Test A discriminates between patients with and without sepsis much better than test B, which performs barely better than chance', 'Correct. ROC curves plot sensitivity against 1 − specificity across cutoffs. The area under the curve measures overall discrimination: 1.0 is perfect, 0.5 is no better than chance. The best cutoff lies near the upper left corner. Moving the cutoff trades sensitivity for specificity.'],
  ['Test A is better only if the prevalence of sepsis is high', 'ROC analysis does not depend on prevalence.'],
  ['Both tests have equal accuracy because they share the same end points', 'All curves pass through (0,0) and (1,1); what matters is the area.'],
  ['Test B has the higher specificity at every cutoff', 'Test A has fewer false positives at matching sensitivity.']
 ], a:2,
 k:'ROC curve: sensitivity vs 1 − specificity across cutoffs. AUC 0.5 = chance, 1.0 = perfect. Closer to upper left = better test. Independent of prevalence.'
},
{
 id:'bs47', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A clinic screens adults for HIV infection. Test 1, an antigen/antibody immunoassay, has sensitivity 99.7% and specificity 99%. Test 2, an antibody differentiation assay, has sensitivity 98% and specificity 99.9%. The clinic is debating two strategies. In strategy 1, everyone gets both tests and is called positive if either test is positive. In strategy 2, everyone gets test 1, and only those who test positive get test 2; patients are called positive only if both are positive.',
 ask:'Compared with either test alone, what is the main effect of strategy 2?',
 c:[
  ['Sensitivity increases and specificity decreases', 'This describes parallel testing (strategy 1).'],
  ['Specificity increases (fewer false positives), at the cost of slightly lower sensitivity', 'Correct. Serial testing (positive only if both tests are positive) increases specificity and positive predictive value but lowers sensitivity; it is used to confirm a diagnosis. Parallel testing (positive if either is positive, strategy 1) increases sensitivity and negative predictive value but lowers specificity; it is used when missing disease is costly.'],
  ['Negative predictive value increases more than positive predictive value', 'Serial testing mainly increases PPV.'],
  ['Both sensitivity and specificity increase', 'Combining tests trades one measure for the other.'],
  ['Neither measure changes because the tests are independent', 'Combining tests changes overall sensitivity and specificity.'],
  ['The prevalence of HIV in the population decreases', 'Testing strategies do not change true prevalence.']
 ], a:1,
 k:'Serial testing (both must be positive): ↑specificity and PPV, ↓sensitivity (confirmation). Parallel testing (either positive): ↑sensitivity and NPV, ↓specificity (screening).'
},
{
 id:'bs48', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A hospital tests two new point-of-care hemoglobin meters against a reference laboratory analyzer. A single blood sample with a true hemoglobin of 12.0 g/dL (by the reference method) is measured 6 times on each meter. Meter X gives 13.1, 13.0, 13.2, 13.1, 13.0 and 13.1 g/dL. Meter Y gives 11.2, 12.9, 12.1, 11.5, 12.6 and 11.7 g/dL (mean 12.0).',
 ask:'Which statement best describes the two meters?',
 c:[
  ['Meter X is precise but not accurate (systematic error); meter Y is accurate on average but not precise (random error)', 'Correct. Precision (reliability) is how close repeated results are to each other; it is reduced by random error. Accuracy (validity) is how close results are to the true value; it is reduced by systematic error (bias). Meter X has a consistent bias of about +1.1; meter Y averages the true value but scatters widely.'],
  ['Meter Y is more reliable because its mean is correct', 'Reliability refers to reproducibility, which is poor for meter Y.'],
  ['Meter X is accurate and precise', 'Its results are consistently about 1 g/dL too high.'],
  ['Meter Y is precise but not accurate', 'Meter Y varies widely; its mean is correct.'],
  ['Both meters are equally accurate', 'Meter X has systematic bias.'],
  ['Meter X has random error and meter Y has systematic error', 'This is reversed.']
 ], a:0,
 k:'Precision = reproducibility (↓ by random error). Accuracy = closeness to truth (↓ by systematic error/bias). A test can be precise but inaccurate (consistent bias).'
},
{
 id:'bs49', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Two radiologists independently read the same 200 chest radiographs for the presence of pneumonia. Their results are shown in the table. The study team wants to know how well the two readers agree beyond what would be expected by chance.',
 ex:[{t:'table',title:'Reader agreement',head:['','Reader 2: pneumonia','Reader 2: no pneumonia','Total'],rows:[['Reader 1: pneumonia','40','10','50'],['Reader 1: no pneumonia','20','130','150'],['Total','60','140','200']]}],
 ask:'Which statistic best measures this, and what does its value indicate here?',
 c:[
  ['Sensitivity of reader 2, about 80%', 'Neither reader is a gold standard here.'],
  ['Kappa of 0.85, indicating near-perfect agreement', '0.85 is the observed agreement, not kappa.'],
  ['Chi-square test p value', 'Chi-square tests association, not agreement.'],
  ['Percent agreement of 85%, which already corrects for chance', 'Simple percent agreement does not correct for chance.'],
  ['Cohen kappa, about 0.63, indicating substantial agreement beyond chance', 'Correct. Observed agreement = (40 + 130)/200 = 0.85. Expected agreement by chance = (50×60 + 150×140)/200² = (3,000 + 21,000)/40,000 = 0.60. Kappa = (0.85 − 0.60)/(1 − 0.60) = 0.625 (about 0.63), which is substantial agreement. Kappa measures inter-rater reliability.'],
  ['Pearson correlation coefficient', 'Correlation is for continuous variables, not categorical agreement.']
 ], a:4,
 k:'Cohen kappa = (observed − expected agreement)/(1 − expected); measures inter-rater reliability beyond chance. 0 = chance; >0.6 substantial; 1 = perfect.'
},
{
 id:'bs50', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'Researchers develop a new 10-item questionnaire to measure depression in teenagers. Two weeks apart, the same teenagers give very similar scores (test-retest correlation 0.92). However, when scores are compared with a full structured psychiatric interview by experienced clinicians, the questionnaire misses many teens with depression and labels many anxious teens as depressed. Items mostly ask about worry and nervousness.',
 ask:'Which statement best describes this questionnaire?',
 c:[
  ['It is reliable but has poor validity because it does not measure the intended condition', 'Correct. Reliability is consistency of results on repetition (test-retest, inter-rater). Validity is whether a test measures what it intends to measure (compared with a gold standard: criterion validity; covers the concept: content validity). A test can be reliable without being valid, but not valid without being reliable.'],
  ['Its problem is random error', 'The error is systematic: it measures anxiety rather than depression.'],
  ['It has high sensitivity for depression', 'It misses many depressed teens.'],
  ['It has poor reliability because the scores change over 2 weeks', 'The test-retest correlation is high.'],
  ['It is valid but unreliable', 'Its results are consistent (reliable) but do not agree with the gold standard.'],
  ['It is both reliable and valid', 'Its agreement with the gold standard is poor.']
 ], a:0,
 k:'Reliability = reproducibility (test-retest, inter-rater). Validity = measures what it claims (vs gold standard). Reliable tests can be invalid; a valid test must be reliable.'
},
{
 id:'bs51', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'A city tracks tuberculosis in a group of 10,000 people who are free of TB on January 1. Over the year, 40 people develop new TB. Twenty people with old, already diagnosed TB live in the city but were excluded from the group. During the year, 1,000 people moved away halfway through the year and contributed only half a year each of follow-up.',
 ask:'What is the incidence rate of TB in this group?',
 c:[
  ['44 per 10,000 person-years', 'This uses 9,000 person-years, omitting the half years of those who moved.'],
  ['4 per 100', 'This overstates the rate by tenfold.'],
  ['60 per 10,000 person-years', 'This incorrectly adds the 20 existing cases.'],
  ['40 per 10,000 person-years', 'This ignores the reduced follow-up from those who moved.'],
  ['About 42 per 10,000 person-years', 'Correct. Incidence rate = new cases / person-time at risk. Person-time = 9,000 × 1 year + 1,000 × 0.5 year = 9,500 person-years. Rate = 40 / 9,500 ≈ 4.2 per 1,000 = 42 per 10,000 person-years. Existing cases are excluded because they are not at risk of becoming new cases.'],
  ['20 per 10,000 person-years', 'This counts only half of the new cases.']
 ], a:4,
 k:'Incidence rate = new cases / person-time at risk (exclude existing cases; count partial follow-up). Prevalence = existing cases / total population at a point in time.'
},
{
 id:'bs52', s:'Biostatistics & epidemiology', d:'Biostatistics',
 q:'On June 1, a county health survey examines all 5,000 residents of a small town for hepatitis C. On that day, 150 residents have chronic hepatitis C, including 30 who were diagnosed in the past year. Over the following year, a new curative oral treatment becomes widely available, and new infections continue to occur at the same rate as before.',
 ask:'What is the point prevalence on June 1, and how will the new treatment most likely affect prevalence over time?',
 c:[
  ['3%; prevalence will rise because more people are diagnosed', 'A cure removes cases; it does not add new ones.'],
  ['3%; prevalence will fall because cured patients leave the pool of existing cases', 'Correct. Point prevalence = existing cases / total population at one time = 150 / 5,000 = 3%. Prevalence ≈ incidence × average duration. A cure shortens duration, lowering prevalence even if incidence stays the same. Treatments that prolong survival without cure raise prevalence.'],
  ['30%; prevalence will fall', '150/5,000 is 3%, not 30%.'],
  ['3%; incidence will fall because of treatment', 'New infections continue at the same rate.'],
  ['0.6%; prevalence will not change', '0.6% counts only cases diagnosed in the past year (30/5,000).'],
  ['0.6%; incidence will rise', 'This mixes up the definitions.']
 ], a:1,
 k:'Point prevalence = existing cases / population at one time. Prevalence ≈ incidence × duration. Cure ↓ duration → ↓ prevalence; life-prolonging (not curative) therapy ↑ prevalence.'
},
{
 id:'cv72', s:'Cardiovascular', d:'Histology',
 q:'In a cell biology experiment, cultured human umbilical vein endothelial cells are stimulated with thrombin. Within minutes, the cells release a large multimeric glycoprotein and P-selectin appears on their surface. Electron microscopy before stimulation shows rod-shaped cytoplasmic granules with internal tubular striations. In a separate patient, desmopressin given before dental surgery raises plasma levels of the same glycoprotein and shortens bleeding time.',
 ask:'Which granules are described, and what do they store?',
 c:[
  ['Lamellar bodies, which store surfactant', 'Lamellar bodies are in type II pneumocytes.'],
  ['Birbeck granules, which store langerin', 'Birbeck granules are in Langerhans cells.'],
  ['Weibel-Palade bodies, which store von Willebrand factor and P-selectin', 'Correct. Weibel-Palade bodies are rod-shaped endothelial storage granules containing vWF and P-selectin. Thrombin, histamine and desmopressin (V2 receptor) trigger release. vWF mediates platelet adhesion (GpIb) and carries factor VIII; P-selectin starts leukocyte rolling. Desmopressin is used in mild von Willebrand disease and hemophilia A.'],
  ['Zymogen granules, which store digestive enzymes', 'These are in pancreatic acinar cells.'],
  ['Platelet dense granules, which store ADP and serotonin', 'Dense granules are in platelets, not endothelium.'],
  ['Platelet alpha granules, which store fibrinogen and PF4', 'Alpha granules contain vWF too but are in platelets.']
 ], a:2,
 k:'Weibel-Palade bodies: endothelial rod-shaped granules with vWF and P-selectin; released by thrombin, histamine, desmopressin. vWF binds platelet GpIb and stabilizes factor VIII.'
},
{
 id:'cv73', s:'Cardiovascular', d:'Pathology',
 q:'A 72-year-old woman has had a new throbbing headache over her right temple for 3 weeks, pain in her jaw when chewing, and stiffness and aching in her shoulders and hips in the mornings. Yesterday she had 10 minutes of blurred vision in her right eye. The right temporal artery is firm, tender and has a weak pulse. A biopsy is planned.',
 labs:[['ESR','98 mm/h'],['CRP','72 mg/L'],['Hemoglobin','10.9 g/dL'],['Platelets','480,000/μL'],['Creatine kinase','Normal']],
 ask:'What is the most appropriate next step, and what will the biopsy most likely show?',
 c:[
  ['Wait for biopsy results before starting treatment', 'Delay risks permanent vision loss; biopsy remains useful for days after steroids begin.'],
  ['Start aspirin alone; biopsy will show fibrinoid necrosis', 'Fibrinoid necrosis is typical of polyarteritis nodosa.'],
  ['Start a triptan for migraine', 'New headache in an older adult with high ESR suggests GCA.'],
  ['Start methotrexate alone; biopsy will show immune complex deposits', 'GCA is a T-cell–mediated granulomatous vasculitis.'],
  ['Order a lumbar puncture; biopsy will show normal arteries', 'The presentation fits GCA.'],
  ['Start high-dose corticosteroids immediately; biopsy will likely show granulomatous inflammation of the artery wall with giant cells and a fragmented internal elastic lamina', 'Correct. Giant cell (temporal) arteritis affects large and medium arteries (carotid branches) in people over 50; associated with polymyalgia rheumatica. Risk: irreversible blindness from ophthalmic artery occlusion, so give steroids before the biopsy. Biopsy shows segmental granulomatous vasculitis with giant cells and elastic lamina fragmentation; skip lesions can cause a negative biopsy.']
 ], a:5,
 k:'Giant cell arteritis: age >50, temporal headache, jaw claudication, vision loss, PMR, ↑ESR. Give steroids immediately (prevent blindness), then biopsy: granulomatous inflammation, giant cells, fragmented internal elastic lamina; skip lesions.'
},
{
 id:'cv74', s:'Cardiovascular', d:'Physiology',
 q:'A 19-year-old college basketball player has a systolic murmur found at a preparticipation exam. His uncle died suddenly at age 30. The murmur is a harsh crescendo-decrescendo sound at the left lower sternal border. During the strain phase of a Valsalva maneuver, the murmur becomes louder. Squatting makes it softer. Echocardiogram shows asymmetric thickening of the interventricular septum and anterior movement of the mitral valve during systole.',
 ask:'Why does the murmur become louder during the strain phase of the Valsalva maneuver?',
 c:[
  ['Increased venous return stretches the left ventricle and increases flow', 'Valsalva strain decreases venous return.'],
  ['Increased afterload pushes more blood across the outflow tract', 'Increased afterload (handgrip) softens the HCM murmur.'],
  ['Higher heart rate during strain increases calcified valve flow', 'This is not the mechanism; his valve is not calcified.'],
  ['Reduced venous return lowers left ventricular volume, so the septum and mitral leaflet move closer and obstruct outflow more', 'Correct. In hypertrophic cardiomyopathy, outflow obstruction worsens when LV volume falls: Valsalva strain, standing up, nitrates, dehydration. Squatting, leg raise and handgrip increase preload or afterload and soften the murmur. Most other murmurs (aortic stenosis, mitral regurgitation) soften with Valsalva because less blood flows across the valve. Mitral valve prolapse also gets louder and its click earlier.'],
  ['Increased right-sided flow adds to the murmur', 'Valsalva decreases right-sided flow.'],
  ['The aortic valve becomes stenotic during strain', 'The obstruction is subvalvular and dynamic.']
 ], a:3,
 k:'HCM murmur ↑ with ↓LV volume (Valsalva strain, standing) and ↓ with ↑preload/afterload (squatting, handgrip, leg raise). MVP also louder/earlier click with Valsalva. Most other murmurs soften with Valsalva.'
},
{
 id:'cv75', s:'Cardiovascular', d:'Immunology',
 q:'A 3-year-old boy has had a fever of 39.5°C (103.1°F) for 6 days that does not respond to antipyretics. He has red eyes without discharge, cracked red lips, a strawberry tongue, a widespread red rash, a swollen lymph node on one side of his neck, and red, swollen hands and feet. He is irritable. Echocardiogram shows mild dilation of a coronary artery.',
 labs:[['White cells','16,800/μL'],['Platelets','520,000/μL'],['ESR','82 mm/h'],['CRP','95 mg/L'],['Albumin','2.9 g/dL'],['ALT','82 U/L'],['Streptococcal rapid antigen','Negative']],
 ask:'Which treatment is most appropriate, and what is its main goal?',
 c:[
  ['Intravenous immunoglobulin with aspirin, to lower the risk of coronary artery aneurysms', 'Correct. Kawasaki disease is a medium-vessel vasculitis in young children (especially of Asian descent): fever ≥5 days plus conjunctivitis, mucositis (strawberry tongue, cracked lips), rash, cervical lymph node, and hand/foot changes (later peeling). Untreated, coronary aneurysms can cause MI. IVIG given early cuts aneurysm risk; aspirin is used despite the Reye risk in children.'],
  ['High-dose corticosteroids alone, to treat Reye syndrome', 'Steroids are second-line; Reye syndrome is a risk of aspirin, not the target.'],
  ['Intramuscular penicillin, to prevent rheumatic heart disease', 'The strep test is negative and the features fit Kawasaki disease.'],
  ['Ibuprofen alone, to treat fever', 'NSAIDs do not prevent aneurysms.'],
  ['Antiviral therapy for measles', 'Measles causes cough, coryza, Koplik spots and a descending rash.'],
  ['Warfarin alone, to prevent emboli', 'Anticoagulation is used only for large aneurysms.']
 ], a:0,
 k:'Kawasaki disease: CRASH and burn (conjunctivitis, rash, adenopathy, strawberry tongue, hands/feet, fever ≥5 d); coronary aneurysms. Treat IVIG + aspirin early.'
},
{
 id:'cv76', s:'Cardiovascular', d:'Genetics',
 q:'A 34-year-old man from Southeast Asia passes out while resting after a night with fever from a flu-like illness. His father died suddenly in his sleep at age 40. His physical exam is normal, and echocardiogram shows a structurally normal heart. ECG during the fever shows the pattern shown. Genetic testing finds a loss-of-function mutation in a cardiac sodium channel gene.',
 ex:[{t:'record',title:'ECG description',sections:[{h:'Findings',rows:[['Rhythm','Sinus, 88/min'],['Leads V1–V2','Coved ST elevation ≥2 mm with downsloping ST into an inverted T wave'],['Pattern','Pseudo–right bundle branch block'],['QTc','420 ms']]}]}],
 ask:'Which condition is most likely, and what is the most effective prevention of sudden death?',
 c:[
  ['Wolff-Parkinson-White syndrome; ablation of an accessory pathway', 'WPW shows a short PR and delta wave.'],
  ['Acute pericarditis; NSAIDs', 'Pericarditis gives diffuse ST elevation with PR depression.'],
  ['Long QT syndrome; a beta-blocker', 'The QTc is normal.'],
  ['Hypertrophic cardiomyopathy; septal reduction', 'The echocardiogram is normal.'],
  ['Arrhythmogenic right ventricular cardiomyopathy; heart transplant', 'ARVC shows epsilon waves and right ventricular fibrofatty change.'],
  ['Brugada syndrome; an implantable cardioverter-defibrillator', 'Correct. Brugada syndrome is usually autosomal dominant (SCN5A loss of function), more common in Asian men. ECG shows coved ST elevation in V1–V3 with pseudo-RBBB; fever and sodium channel blockers unmask it. Risk is ventricular fibrillation and sudden death, often at night. Prevention: ICD; treat fever; avoid sodium channel blockers.']
 ], a:5,
 k:'Brugada syndrome: SCN5A loss of function, AD, Asian men; coved ST elevation V1–V3 (pseudo-RBBB), unmasked by fever and sodium channel blockers; VF/sudden death. ICD.'
},
{
 id:'cv77', s:'Cardiovascular', d:'Pathology',
 q:'A 26-year-old woman from Japan has had fatigue, night sweats and joint aches for months, and now has aching in her left arm when she uses it, such as when brushing her hair. Her left radial pulse is weak, and blood pressure is 140/80 mm Hg in the right arm and 96/60 mm Hg in the left. A bruit is heard over the left subclavian artery. Angiography shows long, smooth narrowing of the left subclavian artery and thickening of the aortic arch wall.',
 labs:[['ESR','64 mm/h'],['CRP','30 mg/L'],['Hemoglobin','10.8 g/dL'],['ANA','Negative'],['ANCA','Negative']],
 ask:'Which process most likely caused her arterial narrowing?',
 c:[
  ['Giant cell arteritis of the temporal artery', 'GCA occurs after age 50.'],
  ['Thoracic outlet compression of the subclavian artery', 'This is positional and does not cause systemic symptoms or a high ESR.'],
  ['Atherosclerotic plaque', 'Atherosclerosis is unlikely in a young woman with systemic inflammation.'],
  ['Fibromuscular dysplasia', 'FMD causes a "string of beads" pattern in renal and carotid arteries without inflammation.'],
  ['Granulomatous inflammation of the aorta and its major branches, causing wall thickening and stenosis', 'Correct. Takayasu arteritis is a large-vessel granulomatous vasculitis in young women (often of Asian descent) under 40. It affects the aortic arch and branches ("pulseless disease"): weak upper-extremity pulses, arm claudication, blood pressure difference between arms, bruits, and fever and weight loss. ESR is high. Treat with steroids.'],
  ['Immune complex necrotizing vasculitis of medium arteries', 'This is polyarteritis nodosa, which spares the aorta.']
 ], a:4,
 k:'Takayasu arteritis: large-vessel granulomatous vasculitis, young Asian women <40; aortic arch and branches → weak pulses, arm claudication, BP difference, bruits; ↑ESR. Steroids.'
},
{
 id:'cv78', s:'Cardiovascular', d:'Physiology',
 q:'A 68-year-old man with chest discomfort has an ECG showing a QRS of 150 ms, broad notched R waves in leads I and V6 and deep S waves in V1. On auscultation, the second heart sound is single during inspiration and splits during expiration. The heart sound recording is analyzed.',
 ex:[{t:'ecg',title:'Lead V6',rhythm:'lbbb',rate:72}],
 ask:'Which mechanism explains the abnormal splitting of S2?',
 c:[
  ['Delayed activation of the right ventricle, which widens splitting during inspiration', 'This describes right bundle branch block (wide, persistent splitting).'],
  ['Delayed activation of the left ventricle closes the aortic valve after the pulmonic valve; inspiration delays P2 so the sounds merge', 'Correct. In paradoxical (reversed) splitting, A2 follows P2. Causes: left bundle branch block, severe aortic stenosis, hypertrophic cardiomyopathy, right ventricular pacing. Inspiration delays P2 toward A2, so the split narrows; on expiration it widens. Normal splitting: P2 follows A2, wider on inspiration.'],
  ['Pulmonary hypertension causing a loud single S2', 'Pulmonary hypertension makes P2 loud.'],
  ['Early closure of the aortic valve from mitral regurgitation', 'This causes wide splitting with A2 early.'],
  ['A left-to-right shunt at the atrial level that fixes the split', 'ASD causes fixed splitting.'],
  ['Mitral stenosis causing an opening snap', 'An opening snap follows S2 but is not split S2.']
 ], a:1,
 k:'Paradoxical splitting (A2 after P2; split on expiration): LBBB, aortic stenosis, HCM, RV pacing. Wide splitting: RBBB, pulmonic stenosis. Fixed splitting: ASD.'
},
{
 id:'cv79', s:'Cardiovascular', d:'Biochemistry',
 q:'A 48-year-old man with heterozygous familial hypercholesterolemia had a heart attack last year. Despite maximum-dose atorvastatin and ezetimibe, his LDL is 145 mg/dL. His cardiologist adds a subcutaneous monoclonal antibody every 2 weeks. Three months later his LDL is 52 mg/dL. The drug binds a protease that normally attaches to the LDL receptor and directs it to lysosomes for destruction.',
 labs:[['LDL before antibody','145 mg/dL'],['LDL after 3 months','52 mg/dL'],['Triglycerides','140 mg/dL'],['HDL','42 mg/dL'],['ALT','30 U/L']],
 ask:'Which mechanism explains the large fall in LDL?',
 c:[
  ['Blocking intestinal cholesterol absorption via NPC1L1', 'This is ezetimibe.'],
  ['Activating PPAR-alpha to raise lipoprotein lipase activity', 'This is fibrates, mainly lowering triglycerides.'],
  ['Blocking PCSK9 lets more LDL receptors recycle to the hepatocyte surface and clear LDL from the blood', 'Correct. PCSK9 binds the LDL receptor and targets it for lysosomal degradation. Monoclonal antibodies (alirocumab, evolocumab) or siRNA (inclisiran) block PCSK9, increasing LDL receptors and LDL clearance (about 50–60% lower LDL). Statins increase PCSK9 levels, so the combination works well. Gain-of-function PCSK9 mutations cause familial hypercholesterolemia.'],
  ['Inhibiting HMG-CoA reductase', 'This describes statins.'],
  ['Binding bile acids in the gut', 'This describes bile acid sequestrants.'],
  ['Inhibiting ATP citrate lyase', 'This is bempedoic acid.']
 ], a:2,
 k:'PCSK9 inhibitors (alirocumab, evolocumab; inclisiran siRNA): ↑LDL receptor recycling → ↓LDL ~50–60%. Used in FH and high-risk patients on statins.'
},
{
 id:'cv80', s:'Cardiovascular', d:'Anatomy',
 q:'A 2-day-old boy has cyanosis and a loud single second heart sound. A holosystolic murmur is heard along the left sternal border. Bounding pulses are present. Echocardiogram shows a single large arterial vessel arising from both ventricles above a ventricular septal defect, giving rise to the coronary, pulmonary and systemic arteries. FISH testing shows a microdeletion of chromosome 22q11.',
 labs:[['Oxygen saturation','84%'],['Calcium','7.0 mg/dL'],['Thymus','Absent on ultrasound']],
 ask:'Failure of which developmental process best explains the heart defect?',
 c:[
  ['Failure of the septum primum to fuse with endocardial cushions', 'This causes an ostium primum ASD.'],
  ['Failure of the endocardial cushions in trisomy 21', 'This causes atrioventricular septal defects.'],
  ['Failure of the aorticopulmonary septum to spiral', 'This causes transposition of the great arteries (two separate vessels).'],
  ['Failure of neural crest–derived aorticopulmonary (conotruncal) septum to form', 'Correct. Persistent truncus arteriosus results from failure of the truncal ridges (neural crest) to form and spiral into the aorticopulmonary septum, leaving one vessel over a VSD. Other conotruncal defects: transposition of the great arteries (septum fails to spiral) and tetralogy of Fallot (anterosuperior septum displaced). Associated with 22q11 deletion (DiGeorge).'],
  ['Anterosuperior displacement of the infundibular septum', 'This causes tetralogy of Fallot with separate aorta and pulmonary artery.'],
  ['Failure of the ductus arteriosus to close', 'PDA causes a continuous machine-like murmur.']
 ], a:3,
 k:'Conotruncal defects (neural crest): truncus arteriosus (no AP septum), transposition (septum fails to spiral), tetralogy of Fallot (anterosuperior septum displaced). Associated with 22q11 deletion.'
},
{
 id:'cv81', s:'Cardiovascular', d:'Pathology',
 q:'A 52-year-old man has had fever, weight loss, muscle aches and abdominal pain after meals for 2 months. He also has new hypertension, a foot drop on the right, and tender red nodules on his legs. He is hepatitis B surface antigen–positive. Angiography of the mesenteric and renal arteries shows multiple small aneurysms and narrowings. The lungs are normal.',
 labs:[['ESR','78 mm/h'],['Creatinine','1.8 mg/dL'],['HBsAg','Positive'],['ANCA','Negative'],['Eosinophils','2%'],['Urinalysis','Protein 1+, no red cell casts']],
 ask:'Which feature best characterizes this vasculitis?',
 c:[
  ['Eosinophil-rich granulomatous inflammation with asthma', 'This describes eosinophilic granulomatosis with polyangiitis.'],
  ['Large-vessel granulomatous inflammation in young women', 'This describes Takayasu arteritis.'],
  ['IgA immune complex deposition in small vessels', 'This is IgA vasculitis.'],
  ['Transmural fibrinoid necrosis of medium-sized arteries in lesions of different ages, sparing the lungs', 'Correct. Polyarteritis nodosa is an immune complex medium-vessel vasculitis, linked to hepatitis B. It affects renal, mesenteric, nerve and skin arteries but spares lungs. Lesions of different ages, fibrinoid necrosis and "string of pearls" microaneurysms. Causes hypertension, mononeuritis multiplex, abdominal pain. ANCA-negative. Treat with steroids, cyclophosphamide and HBV antivirals.'],
  ['Granulomatous inflammation of the upper and lower respiratory tract', 'This describes granulomatosis with polyangiitis.'],
  ['Segmental thrombosing vasculitis in smokers', 'This is thromboangiitis obliterans (Buerger disease).']
 ], a:3,
 k:'Polyarteritis nodosa: medium-vessel, immune complex, HBV; fibrinoid necrosis, lesions of different ages, microaneurysms; renal, mesenteric, nerve (mononeuritis), skin; spares lungs; ANCA negative.'
},
{
 id:'cv82', s:'Cardiovascular', d:'Physiology',
 q:'A 32-year-old woman has mild shortness of breath with exercise. Examination shows a soft systolic ejection murmur at the left upper sternal border and a widely split second heart sound that does not change with breathing. ECG shows incomplete right bundle branch block. Echocardiogram shows a defect in the middle of the atrial septum with flow from left to right and an enlarged right atrium and ventricle.',
 labs:[['Oxygen saturation','98%'],['Qp:Qs (pulmonary to systemic flow ratio)','2.1'],['Right ventricular systolic pressure','34 mm Hg']],
 ask:'Which mechanism explains why the split in S2 stays fixed?',
 c:[
  ['Right ventricular outflow obstruction', 'Pulmonic stenosis widens the split but it still varies with breathing.'],
  ['The left-to-right shunt keeps right ventricular volume high in both phases of breathing, so pulmonic valve closure stays delayed', 'Correct. In an atrial septal defect (usually ostium secundum), shunted blood adds to right heart volume. During inspiration more systemic venous blood enters the RA but the shunt falls, and during expiration the shunt rises; RV volume stays high either way, so P2 is always late. The systolic murmur is from increased flow across the pulmonic valve, not the ASD itself.'],
  ['Blood flows across the ASD itself, producing the murmur and the split', 'The low-pressure atrial flow is silent; the murmur is across the pulmonic valve.'],
  ['Pulmonary hypertension delays pulmonic closure permanently', 'RV pressure is only mildly elevated.'],
  ['Eisenmenger reversal of the shunt', 'Oxygen saturation is normal and the shunt is left to right.'],
  ['Left bundle branch block delays aortic closure', 'This causes paradoxical splitting.']
 ], a:1,
 k:'ASD: fixed, wide splitting of S2 (RV volume always high), pulmonic flow murmur, RV enlargement, incomplete RBBB. Untreated large shunts can cause pulmonary hypertension and Eisenmenger syndrome.'
},
{
 id:'cv83', s:'Cardiovascular', d:'Pathology',
 q:'A 45-year-old man has had bloody nasal discharge, sinus pain and crusting for 3 months, and now has coughing up blood and dark urine. He has a saddle-shaped deformity of his nose. Chest CT shows several cavitating nodules. Urinalysis shows red cell casts. Kidney biopsy shows a crescentic glomerulonephritis with little or no immune deposits on immunofluorescence. Lung biopsy shows necrotizing granulomas and vasculitis of small vessels.',
 labs:[['Creatinine','3.1 mg/dL'],['PR3-ANCA (c-ANCA)','Strongly positive'],['MPO-ANCA','Negative'],['Anti-GBM','Negative'],['Complement C3','Normal']],
 ask:'Which diagnosis is most likely?',
 c:[
  ['Microscopic polyangiitis', 'MPA lacks granulomas and upper airway disease and is usually MPO-ANCA.'],
  ['Goodpasture syndrome', 'Anti-GBM is negative, and immunofluorescence would be linear.'],
  ['Granulomatosis with polyangiitis', 'Correct. GPA (Wegener) is a small-vessel necrotizing granulomatous vasculitis of the upper airway (sinusitis, saddle nose, nasal ulcers), lungs (cavitating nodules, hemoptysis) and kidneys (pauci-immune crescentic GN). PR3-ANCA (c-ANCA) is typical. Treat with steroids plus rituximab or cyclophosphamide.'],
  ['Sarcoidosis', 'Sarcoid granulomas are noncaseating without vasculitis.'],
  ['Eosinophilic granulomatosis with polyangiitis', 'EGPA has asthma and eosinophilia.'],
  ['Polyarteritis nodosa', 'PAN spares the lungs and is ANCA-negative.']
 ], a:2,
 k:'GPA: necrotizing granulomas + small-vessel vasculitis of upper airway, lungs (cavitating nodules) and kidneys (pauci-immune crescentic GN); PR3-ANCA (c-ANCA); saddle nose.'
},
{
 id:'en54', s:'Endocrine', d:'Pharmacology',
 q:'A 29-year-old woman has had no periods for 8 months and a milky discharge from both nipples. She is not pregnant and takes no medicines. Visual fields are normal. MRI shows a 7-mm pituitary mass. Her physician prescribes an oral drug that acts on receptors in the pituitary to suppress the hormone causing her symptoms and shrink the tumor.',
 labs:[['Prolactin','160 ng/mL (high)'],['beta-hCG','Negative'],['TSH','2.0 mU/L'],['LH','Low'],['Estradiol','Low']],
 ask:'Which drug class and mechanism are being used?',
 c:[
  ['A GnRH agonist', 'This would not lower prolactin.'],
  ['A somatostatin analog', 'Octreotide is used for acromegaly and TSH-secreting tumors.'],
  ['A growth hormone receptor antagonist', 'Pegvisomant treats acromegaly.'],
  ['A glucocorticoid receptor antagonist', 'Mifepristone treats Cushing syndrome hyperglycemia.'],
  ['A dopamine D2 receptor agonist (cabergoline or bromocriptine), mimicking the inhibitory signal from the hypothalamus to lactotrophs', 'Correct. Dopamine from the hypothalamus tonically inhibits prolactin release through D2 receptors. Prolactinomas respond to dopamine agonists (cabergoline preferred), which lower prolactin, shrink the tumor and restore ovulation. High prolactin suppresses GnRH, causing amenorrhea and low estrogen.'],
  ['A dopamine D2 antagonist', 'Antagonists (antipsychotics, metoclopramide) raise prolactin.']
 ], a:4,
 k:'Prolactinoma: amenorrhea, galactorrhea (↓GnRH). Treat with dopamine agonists (cabergoline > bromocriptine). Dopamine inhibits prolactin via D2.'
},
{
 id:'en55', s:'Endocrine', d:'Pathology',
 q:'A 17-year-old college freshman living in a dorm has a fever of 40°C (104°F), headache and vomiting. Within hours he develops a widespread purple rash that does not blanch, and his blood pressure falls to 70/40 mm Hg despite fluids. CSF shows gram-negative diplococci. He dies despite treatment. Autopsy shows bilateral massive hemorrhage of both adrenal glands.',
 labs:[['Sodium','128 mEq/L'],['Potassium','5.9 mEq/L'],['Glucose','52 mg/dL'],['Platelets','24,000/μL'],['Fibrinogen','80 mg/dL'],['Cortisol','Low for stress']],
 ask:'Which mechanism best explains the adrenal hemorrhage?',
 c:[
  ['Endotoxin-driven DIC and shock causing hemorrhagic necrosis of the adrenals, with acute adrenal failure', 'Correct. Waterhouse-Friderichsen syndrome is acute bilateral adrenal hemorrhage, most often from Neisseria meningitidis sepsis (lipooligosaccharide endotoxin), with DIC and shock. Adrenal failure worsens hypotension, hyponatremia, hyperkalemia and hypoglycemia. Give antibiotics and stress-dose hydrocortisone.'],
  ['Autoimmune destruction of the adrenal cortex', 'Autoimmune Addison disease develops over months to years.'],
  ['Adrenal metastases from lung cancer', 'Metastases do not cause sudden hemorrhage in a young man with meningitis.'],
  ['Exogenous steroid withdrawal', 'He took no steroids.'],
  ['ACTH deficiency from pituitary apoplexy', 'This would not cause hyperkalemia.'],
  ['Tuberculous infection of the adrenals', 'TB adrenalitis is chronic.']
 ], a:0,
 k:'Waterhouse-Friderichsen syndrome: bilateral adrenal hemorrhage from sepsis (usually N meningitidis) with DIC and shock → acute adrenal insufficiency. Antibiotics + hydrocortisone.'
},
{
 id:'en56', s:'Endocrine', d:'Physiology',
 q:'A 41-year-old woman has had type 1 diabetes for 25 years and uses an insulin pump with tight control. Her husband found her confused and sweaty at night twice this month, but she says she no longer feels shaky or has a racing heart when her glucose is low, as she used to. Her continuous glucose monitor shows frequent nighttime readings below 54 mg/dL. She takes no beta-blockers.',
 labs:[['Hemoglobin A1c','5.9%'],['C-peptide','Undetectable'],['Creatinine','0.9 mg/dL']],
 ask:'Which mechanism best explains her loss of warning symptoms?',
 c:[
  ['Peripheral neuropathy affecting sweat glands', 'She still sweats; the problem is the central threshold.'],
  ['Excess glucagon release at night', 'Glucagon response is impaired in long-standing type 1 diabetes.'],
  ['Insulin antibodies that release insulin at night', 'This is rare and does not explain loss of warning symptoms.'],
  ['Adrenal insufficiency', 'This could cause hypoglycemia but is not the cause of unawareness.'],
  ['Increased hepatic gluconeogenesis', 'This would raise glucose.'],
  ['Repeated hypoglycemia lowers the glucose threshold that triggers the sympathoadrenal (epinephrine) response', 'Correct. Hypoglycemia unawareness: recurrent hypoglycemia blunts the autonomic (adrenergic and cholinergic) response, so neuroglycopenic symptoms (confusion) appear before warning symptoms. Long-standing type 1 diabetes also loses the glucagon response. Strictly avoiding hypoglycemia for 2–3 weeks can restore awareness; beta-blockers can also mask symptoms.']
 ], a:5,
 k:'Hypoglycemia unawareness: recurrent lows lower the threshold for sympathoadrenal response; long-standing T1DM also loses glucagon response. Avoid lows to restore awareness. Beta-blockers mask adrenergic symptoms.'
},
{
 id:'en57', s:'Endocrine', d:'Histology',
 q:'A histology slide of a normal adrenal gland shows three layers in the cortex. The outermost layer has small cells in round clusters. The middle and widest layer has large pale cells in long columns, filled with lipid droplets. The inner layer has smaller cells in a network. In an experiment, a rat given dexamethasone for 2 weeks shows marked thinning of the middle and inner layers but a normal outer layer.',
 ask:'Why is the outermost layer spared?',
 c:[
  ['It lacks steroid-producing enzymes', 'It makes aldosterone using aldosterone synthase.'],
  ['It makes androgens under LH control', 'Adrenal androgens come from the reticularis under ACTH.'],
  ['It makes cortisol independent of ACTH', 'It makes aldosterone, not cortisol.'],
  ['It makes aldosterone mainly under control of angiotensin II and potassium, not ACTH', 'Correct. Adrenal cortex: zona glomerulosa (outer, aldosterone; regulated by renin-angiotensin and K+), zona fasciculata (middle, cortisol; ACTH), zona reticularis (inner, androgens; ACTH). Dexamethasone suppresses ACTH, so fasciculata and reticularis atrophy. This is why secondary adrenal insufficiency does not cause hyperkalemia.'],
  ['It makes cortisol under ACTH control', 'Cortisol is made in the fasciculata.'],
  ['It is part of the medulla and makes catecholamines', 'The medulla is in the center and is derived from neural crest.']
 ], a:3,
 k:'Adrenal cortex "GFR": glomerulosa (aldosterone, AT II/K+), fasciculata (cortisol, ACTH), reticularis (androgens, ACTH). Medulla: catecholamines (neural crest). Exogenous steroids → fasciculata/reticularis atrophy.'
},
{
 id:'en58', s:'Endocrine', d:'Pathology',
 q:'A 58-year-old woman with severe asthma has taken prednisone daily for 2 years. She stopped it suddenly 4 days ago when she ran out during a trip. She now has vomiting, abdominal pain, weakness and dizziness when standing. Her blood pressure is 78/50 mm Hg and does not improve with fluids. She has a round face and thin skin, but her skin is not darker than usual.',
 labs:[['Sodium','129 mEq/L'],['Potassium','4.4 mEq/L'],['Glucose','58 mg/dL'],['Cortisol (morning)','1.5 μg/dL (low)'],['ACTH','Low'],['Eosinophils','8%']],
 ask:'Which mechanism explains her crisis, and why is her potassium normal?',
 c:[
  ['A pituitary tumor making excess ACTH', 'ACTH is low.'],
  ['Adrenal hemorrhage from sepsis', 'No sepsis or DIC is described.'],
  ['Hypothyroidism causing low blood pressure', 'Hypothyroidism does not cause this acute crisis.'],
  ['Autoimmune destruction of all three zones of the adrenal cortex', 'Primary adrenal insufficiency would cause high ACTH, hyperpigmentation and hyperkalemia.'],
  ['Long-term steroids suppressed CRH and ACTH, so the adrenal fasciculata atrophied; aldosterone is preserved because it depends on angiotensin II', 'Correct. Chronic glucocorticoids suppress the hypothalamic-pituitary-adrenal axis. Abrupt withdrawal causes adrenal crisis (hypotension, hypoglycemia, hyponatremia, vomiting). Because ACTH is low (secondary/tertiary insufficiency), there is no hyperpigmentation, and the renin-angiotensin system keeps aldosterone working, so potassium is normal. Treat with IV hydrocortisone; taper steroids rather than stopping them.'],
  ['Excess aldosterone from an adrenal adenoma', 'This would cause hypertension and hypokalemia.']
 ], a:4,
 k:'Adrenal crisis after steroid withdrawal: HPA suppression (↓ACTH) → fasciculata atrophy; no hyperpigmentation, normal K+ (aldosterone intact). Treat IV hydrocortisone; taper steroids.'
},
{
 id:'en59', s:'Endocrine', d:'Physiology',
 q:'A 66-year-old man has been in the intensive care unit for 10 days with severe pneumonia and septic shock. He has no history of thyroid disease and is not on amiodarone or contrast agents. Routine labs show abnormal thyroid tests. He has no goiter. He recovers over the next 6 weeks, and his thyroid tests return to normal without treatment.',
 labs:[['TSH','0.9 mU/L (normal)'],['Free T4','0.9 ng/dL (low-normal)'],['Total T3','45 ng/dL (low)'],['Reverse T3','High'],['Albumin','2.4 g/dL']],
 ask:'Which mechanism best explains these thyroid test results?',
 c:[
  ['Illness and cytokines reduce peripheral conversion of T4 to T3 by type 1 deiodinase and increase conversion to reverse T3', 'Correct. Euthyroid sick syndrome (nonthyroidal illness): during severe illness, starvation or surgery, cytokines and cortisol reduce 5\'-deiodinase activity, lowering T3 and raising reverse T3; TSH is usually normal. In severe illness T4 may also fall. It is an adaptive response; no thyroid hormone treatment is needed.'],
  ['Excess iodine blocking hormone release', 'He received no iodine load.'],
  ['Thyroid hormone resistance', 'This causes high T4 and T3 with normal or high TSH.'],
  ['Primary hypothyroidism from autoimmune thyroiditis', 'TSH would be high.'],
  ['Central hypothyroidism from a pituitary tumor', 'Reverse T3 would not be high, and the tests normalized with recovery.'],
  ['Low thyroid-binding globulin alone', 'Low TBG lowers total T4 and T3 but not free hormones or raise reverse T3.']
 ], a:0,
 k:'Euthyroid sick syndrome: severe illness → ↓5\'-deiodinase → ↓T3, ↑reverse T3, normal TSH (± ↓T4 when severe). Adaptive; do not treat.'
},
{
 id:'en60', s:'Endocrine', d:'Biochemistry',
 q:'A 6-year-old boy has rapid growth, pubic hair and acne. His penis is enlarged but his testes are small for his pubertal stage. Blood pressure is 142/94 mm Hg, high for his age. Bone age is 10 years. Plasma renin is suppressed. A steroid precursor whose level is very high has strong mineralocorticoid activity of its own.',
 labs:[['Potassium','3.2 mEq/L'],['Plasma renin activity','Low'],['Aldosterone','Low'],['Cortisol','Low-normal'],['11-deoxycorticosterone','High'],['11-deoxycortisol','Markedly high'],['17-hydroxyprogesterone','Mildly high']],
 ask:'Deficiency of which enzyme best explains his findings?',
 c:[
  ['17-alpha-hydroxylase', 'This causes hypertension but with low androgens and undervirilization in boys.'],
  ['11-beta-hydroxylase', 'Correct. 11-beta-hydroxylase deficiency blocks conversion of 11-deoxycortisol to cortisol and 11-deoxycorticosterone (DOC) to corticosterone. Low cortisol raises ACTH, causing adrenal hyperplasia and excess androgens (virilization). DOC is a mineralocorticoid, so there is hypertension, hypokalemia and low renin and aldosterone.'],
  ['21-hydroxylase', '21-hydroxylase deficiency causes salt wasting or normal blood pressure with high 17-OH progesterone and low DOC.'],
  ['3-beta-hydroxysteroid dehydrogenase', 'This causes salt wasting and ambiguous genitalia in boys.'],
  ['Aldosterone synthase', 'This causes salt wasting with high renin.'],
  ['Cholesterol side-chain cleavage enzyme', 'This blocks all steroid synthesis.']
 ], a:1,
 k:'CAH: 21-hydroxylase (salt wasting, virilization, ↑17-OHP); 11-beta-hydroxylase (virilization + hypertension from ↑DOC, ↓renin, ↑11-deoxycortisol); 17-alpha-hydroxylase (hypertension, ↓androgens).'
},
{
 id:'en61', s:'Endocrine', d:'Pathology',
 q:'A 55-year-old man has a CT scan of the abdomen for kidney stones. It shows a 2.5-cm, round, smooth mass in the left adrenal gland with low density (8 Hounsfield units). He has no symptoms other than flank pain. He has mild hypertension controlled with one drug. He asks whether he needs surgery.',
 labs:[['Potassium','4.2 mEq/L'],['Glucose','98 mg/dL'],['Plasma metanephrines','Normal'],['Overnight 1-mg dexamethasone suppression test','Cortisol 1.2 μg/dL (suppressed)'],['Aldosterone-to-renin ratio','Normal']],
 ask:'What is the most appropriate interpretation and plan?',
 c:[
  ['It is a pheochromocytoma and needs alpha-blockade before surgery', 'Metanephrines are normal.'],
  ['It is causing Cushing syndrome', 'Cortisol suppresses with dexamethasone.'],
  ['This is most likely a nonfunctioning benign adenoma; no surgery is needed, with consideration of follow-up', 'Correct. Adrenal incidentalomas are common. Evaluation asks two questions: is it functioning (dexamethasone suppression test for cortisol, metanephrines for pheochromocytoma, aldosterone/renin if hypertensive or hypokalemic) and could it be malignant (size >4 cm, high density, irregular, growth)? A small, lipid-rich (<10 HU), nonfunctioning mass is a benign adenoma.'],
  ['It is likely an adrenocortical carcinoma and should be removed now', 'Size <4 cm and low density favor a benign adenoma.'],
  ['It is an aldosterone-producing adenoma', 'The aldosterone-to-renin ratio and potassium are normal.'],
  ['A biopsy should be done first', 'Biopsy is rarely needed and is avoided until pheochromocytoma is excluded.']
 ], a:2,
 k:'Adrenal incidentaloma: test function (dexamethasone suppression, metanephrines, aldosterone/renin if hypertensive) and assess malignancy (>4 cm, >10 HU, irregular, growth). Small lipid-rich nonfunctioning mass = benign adenoma.'
},
{
 id:'en62', s:'Endocrine', d:'Pharmacology',
 q:'A 48-year-old man had surgery for a growth hormone–secreting pituitary adenoma 6 months ago, but his IGF-1 remains elevated and he still has headaches and sweating. MRI shows residual tumor in the cavernous sinus. His physician starts a monthly injection of a drug that mimics a hypothalamic hormone that inhibits GH release. Three months later IGF-1 falls, but he develops gallstones.',
 labs:[['IGF-1 before drug','620 ng/mL (high)'],['IGF-1 after 3 months','280 ng/mL'],['Glucose','110 mg/dL'],['Oral glucose tolerance test GH','Not suppressed before drug']],
 ask:'Which drug did he receive, and why did gallstones develop?',
 c:[
  ['Pegvisomant; it blocks hepatic bile secretion', 'Pegvisomant is a GH receptor antagonist and is not linked to gallstones in this way.'],
  ['Bromocriptine; it increases cholesterol secretion', 'This is not its mechanism.'],
  ['Desmopressin; it causes water retention', 'Desmopressin treats central diabetes insipidus.'],
  ['Cabergoline; it causes bile duct obstruction', 'Cabergoline is a dopamine agonist and does not cause gallstones.'],
  ['Leuprolide; it lowers estrogen', 'GnRH agonists treat prostate cancer and are not used for acromegaly.'],
  ['A somatostatin analog (octreotide); it inhibits cholecystokinin release and gallbladder contraction, causing bile stasis', 'Correct. Octreotide and lanreotide bind somatostatin receptors (SSTR2/5) to inhibit GH (and TSH, insulin, glucagon, gut hormones). Uses: acromegaly, carcinoid syndrome, VIPoma, variceal bleeding. Side effects: gallstones (↓CCK), steatorrhea, nausea, and glucose changes.']
 ], a:5,
 k:'Octreotide/lanreotide (somatostatin analogs): ↓GH, TSH, insulin, glucagon, gut hormones. Uses: acromegaly, carcinoid, VIPoma, variceal bleeding. Adverse: gallstones (↓CCK), steatorrhea.'
},
{
 id:'en63', s:'Endocrine', d:'Physiology',
 q:'A 44-year-old woman had a total thyroidectomy for papillary thyroid cancer yesterday. Today she has numbness around her mouth and tingling in her fingers. Tapping in front of her ear causes twitching of the corner of her mouth. Inflating a blood pressure cuff above systolic pressure for 3 minutes causes her wrist and fingers to flex. ECG shows a prolonged QT interval.',
 labs:[['Total calcium','6.9 mg/dL'],['Ionized calcium','0.85 mmol/L (low)'],['Phosphate','5.6 mg/dL'],['PTH','4 pg/mL (low)'],['Magnesium','1.9 mg/dL'],['Albumin','4.0 g/dL']],
 ask:'Which mechanism best explains her symptoms?',
 c:[
  ['High calcium blocking nerve conduction', 'Her calcium is low.'],
  ['Low magnesium causing PTH resistance', 'Magnesium is normal.'],
  ['Low extracellular calcium lowers the threshold of nerve sodium channels, making nerves fire spontaneously', 'Correct. After thyroidectomy, removal or injury of the parathyroid glands causes hypoparathyroidism: low calcium, high phosphate, low PTH. Low calcium increases neuronal excitability (less calcium screening of sodium channels), causing perioral numbness, Chvostek sign (facial twitch), Trousseau sign (carpal spasm), tetany, seizures and long QT. Treat with IV calcium.'],
  ['Thyroid storm from manipulation of the gland', 'Thyroid storm causes fever and tachycardia.'],
  ['Injury to the recurrent laryngeal nerve', 'This causes hoarseness, not tetany.'],
  ['Hungry bone syndrome with high PTH', 'PTH is low, showing hypoparathyroidism.']
 ], a:2,
 k:'Post-thyroidectomy hypocalcemia (hypoparathyroidism): ↓Ca, ↑phosphate, ↓PTH; ↑neuronal excitability → perioral numbness, Chvostek, Trousseau, tetany, long QT. Treat IV calcium.'
},
{
 id:'et59', s:'Ethics & communication', d:'Ethics',
 q:'A 31-year-old woman at 39 weeks of gestation is in labor. Fetal heart monitoring shows recurrent late decelerations and minimal variability. Her obstetrician recommends an emergency cesarean delivery, explaining that the baby is at risk of brain injury or death. The patient is alert, understands the risks, and repeats them back accurately. She declines surgery because of a previous traumatic surgical experience. Her husband asks the team to perform the surgery anyway.',
 ask:'What is the most appropriate action by the physician?',
 c:[
  ['Tell her she has lost the right to refuse because she is in labor', 'Labor does not remove decision-making capacity.'],
  ['Respect her decision while continuing to discuss options, offer support and alternatives, and document the informed refusal', 'Correct. A pregnant patient with decision-making capacity can refuse any treatment, including a cesarean for fetal benefit. The fetus does not have rights that override hers. The physician should keep explaining, address her fears, involve support (for example, anesthesia, a counselor, ethics consultation) and document carefully, but must not force surgery.'],
  ['Obtain a court order to perform the cesarean', 'Courts generally uphold the right of capable pregnant patients to refuse.'],
  ['Proceed with surgery because the husband consents', 'A spouse cannot override a capable patient.'],
  ['Sedate her and perform the surgery to save the fetus', 'This would be battery.'],
  ['Transfer her care to another physician immediately and leave', 'Abandoning the patient in an emergency is inappropriate.']
 ], a:1,
 k:'A pregnant patient with capacity may refuse treatment, even if it endangers the fetus. Keep counseling, explore reasons, involve support, document; do not force treatment or rely on family consent.'
},
{
 id:'et60', s:'Ethics & communication', d:'Behavioral science',
 q:'A 63-year-old man with hypertension comes for follow-up. His blood pressure is 168/98 mm Hg despite three medicines. Pharmacy records show he has refilled them only about half as often as prescribed. When asked, he says he takes them "most days." He lives alone, recently lost his job, and has a high copay for one of the drugs.',
 ask:'What is the most appropriate next step?',
 c:[
  ['Ask open-ended, nonjudgmental questions about how he takes his medicines and what makes it hard to take them', 'Correct. Nonadherence is common and has many causes: cost, side effects, complex regimens, beliefs, depression and forgetting. Explore barriers without blame ("Many people find it hard to take medicines every day. What gets in the way for you?") before changing treatment. Then simplify regimens, choose cheaper drugs, and use reminders.'],
  ['Add a fourth antihypertensive drug', 'Adding drugs before addressing nonadherence adds cost and risk.'],
  ['Discharge him from the practice for nonadherence', 'This is inappropriate and abandons the patient.'],
  ['Refer him for renal artery imaging for resistant hypertension', 'Resistant hypertension can only be diagnosed after adherence is confirmed.'],
  ['Tell him he must take his medicines or he will have a stroke', 'Fear-based lectures are less effective than exploring barriers.'],
  ['Ask his family to supervise his medicines without asking him', 'This violates his autonomy and confidentiality.']
 ], a:0,
 k:'Nonadherence: explore barriers with open, nonjudgmental questions (cost, side effects, complexity, beliefs, depression) before escalating therapy; then simplify and address barriers.'
},
{
 id:'et61', s:'Ethics & communication', d:'Ethics',
 q:'A 24-year-old woman asks her primary care physician for emergency contraception after unprotected intercourse 36 hours ago. The physician has a sincere moral objection to providing it. The clinic has other physicians and a pharmacy nearby, and the patient has no other medical problems.',
 ask:'What is the most appropriate action by the physician?',
 c:[
  ['Delay the referral until he can discuss it with an ethics committee', 'Delay could make the medicine less effective.'],
  ['Tell her that no one at the clinic can help her', 'This is false and obstructs care.'],
  ['Require her to undergo a pregnancy test first and return in 1 week', 'This delays time-sensitive care.'],
  ['Tell her respectfully that he does not provide this, and promptly refer her to a clinician or pharmacy who will, without delay or judgment', 'Correct. Physicians may decline to provide services that conflict with their beliefs (conscientious objection), but they must not obstruct care: they should inform the patient, refer promptly (time matters for emergency contraception) and treat the patient respectfully. In an emergency with no alternative, they must provide care.'],
  ['Refuse and tell her that emergency contraception is wrong', 'Imposing personal views on a patient is unprofessional.'],
  ['Provide the medicine despite his objection', 'He may object if he ensures timely access elsewhere.']
 ], a:3,
 k:'Conscientious objection: physicians may decline but must inform, refer promptly without delay or judgment, and provide care in emergencies when no alternative exists.'
},
{
 id:'et62', s:'Ethics & communication', d:'Ethics',
 q:'A 78-year-old woman has been a patient of her family physician for 20 years. After a successful recovery from pneumonia, she brings a box of homemade cookies to thank the physician and the office staff. A few months later, she offers him an expensive watch and asks whether he could see her before other patients in the future.',
 ask:'What is the most appropriate way to respond to these gifts?',
 c:[
  ['End the physician-patient relationship', 'A gift offer does not justify ending care.'],
  ['Accept both gifts to avoid offending her', 'The watch is expensive and comes with an expectation of special treatment.'],
  ['Accept the watch and give her priority appointments', 'This is inappropriate and unfair to other patients.'],
  ['Decline both gifts because physicians may not accept any gifts', 'Small gifts of gratitude are acceptable.'],
  ['Accept the watch but donate it to charity without telling her', 'This is not transparent and still accepts the gift.'],
  ['Accept the cookies graciously but decline the watch, explaining kindly that it is too valuable and that she will be cared for the same way regardless', 'Correct. Small, token gifts that show gratitude (cookies, a card) can be accepted, especially when shared with staff. Expensive gifts, gifts linked to an expectation of special treatment, or gifts that may strain the patient financially should be declined politely. Care must not depend on gifts.']
 ], a:5,
 k:'Patient gifts: small tokens of gratitude are acceptable; decline expensive gifts or those tied to special treatment. Care must not depend on gifts.'
},
{
 id:'et63', s:'Ethics & communication', d:'Ethics',
 q:'A 40-year-old divorced internist has been treating a 38-year-old man for hypertension for 2 years. At his latest visit, the patient says he has developed feelings for her and asks her to dinner. She finds him attractive and is also single.',
 ask:'What is the most appropriate response by the physician?',
 c:[
  ['Accept the invitation since both are single adults', 'He is a current patient.'],
  ['Ignore the comment and change the subject', 'Clear boundaries should be stated respectfully.'],
  ['Transfer his care and begin dating him the same day', 'Ending care only to start a relationship right away is still inappropriate.'],
  ['Report him to the medical board', 'The patient has done nothing wrong by asking.'],
  ['Decline the invitation, explaining that a romantic relationship with a current patient is not appropriate', 'Correct. Romantic or sexual relationships with current patients are unethical because of the power imbalance and risk of exploitation. If a physician wishes to pursue a relationship, the professional relationship must end first, and even then caution is required; relationships with former psychiatric patients are generally never appropriate. A chaperone and clear boundaries help.'],
  ['Continue as his physician and date him privately', 'Mixing roles is unethical.']
 ], a:4,
 k:'Romantic relationships with current patients are unethical (power imbalance). Decline clearly and kindly; maintain boundaries. Former psychiatric patients: generally never.'
},
{
 id:'et64', s:'Ethics & communication', d:'Behavioral science',
 q:'A 52-year-old woman with newly diagnosed early-stage breast cancer, curable with surgery and radiation, comes to her oncology visit with printouts from a website. It claims that high-dose vitamin C infusions and a special alkaline diet cure cancer and that "chemo and surgery spread tumors." She says she wants to try the website\'s plan instead of surgery. She is anxious and says her best friend died after chemotherapy.',
 ask:'What is the most appropriate response?',
 c:[
  ['Tell her the website is nonsense and she must have surgery', 'Dismissive responses reduce trust.'],
  ['Ask her family to convince her without her knowledge', 'Violates confidentiality and autonomy.'],
  ['Thank her for sharing, explore what she read and her fears with empathy, then explain the evidence clearly and correct misinformation respectfully, and keep the door open while supporting her decision-making', 'Correct. Responding to health misinformation: stay curious and nonjudgmental (ask what she read and why it appeals to her), acknowledge emotions (her friend\'s death), give clear evidence in plain language with absolute numbers (high cure rate with standard therapy), explain risks of delay, and address safe complementary approaches. A capable patient may decide, but should be fully informed. Ridicule or dismissal damages trust and pushes patients away.'],
  ['Refuse to see her again unless she accepts surgery', 'Abandonment is inappropriate.'],
  ['Agree to her plan to preserve the relationship', 'Fails to inform her of the risks.'],
  ['Refer her to a psychiatrist because her belief is irrational', 'Anxiety and misinformation are not a psychiatric emergency.']
 ], a:2,
 k:'Health misinformation: explore and empathize, correct respectfully with clear evidence and risks, support informed choice, avoid ridicule.'
},
{
 id:'et65', s:'Ethics & communication', d:'Ethics',
 q:'A family physician\'s 16-year-old daughter has had a sore throat and fever for 2 days. The physician thinks she may have strep throat and considers writing her an antibiotic prescription at home without a throat swab. The daughter\'s pediatrician offers same-day sick visits. Two months later, the physician\'s brother asks her to prescribe him an opioid for chronic back pain because he cannot get an appointment with his own doctor soon.',
 ask:'Which approach is most appropriate?',
 c:[
  ['Prescribe both but document carefully', 'Documentation does not fix the conflict.'],
  ['Treat both because she knows them best', 'Familiarity can impair objectivity.'],
  ['Treat the daughter for strep and refer the brother', 'Her pediatrician can see her today, so there is no need to prescribe for her at home without testing.'],
  ['Refuse to discuss any health issues with family members', 'General advice is fine; formal treatment is the concern.'],
  ['Prescribe the opioid but not the antibiotic', 'Controlled substances for family members should especially be avoided.'],
  ['Arrange for both relatives to be seen by their own clinicians; treating family is acceptable only for minor problems or emergencies, and not for controlled substances or long-term conditions', 'Correct. Physicians should generally not treat themselves or close family members because objectivity, confidentiality and complete exams may suffer. Exceptions: emergencies or isolated minor short-term problems when no one else is available. Prescribing controlled substances and managing chronic conditions for family members should be avoided.']
 ], a:5,
 k:'Treating family/self: generally avoid; acceptable only in emergencies or minor short-term problems without alternatives. Never prescribe controlled substances or manage chronic illness for family.'
},
{
 id:'et66', s:'Ethics & communication', d:'Ethics',
 q:'A second-year resident posts on her public social media account about "a crazy night in the ER." The post describes a 34-year-old man brought in after a motorcycle crash on a named highway at 2 AM, mentions his unusual tattoo, and includes a photo of the trauma bay with a monitor showing part of a name. She did not include the patient\'s full name. A colleague sees the post.',
 ask:'What is the most appropriate action?',
 c:[
  ['The post should be removed because the details can identify the patient; the resident should report it to the privacy office as required by policy', 'Correct. Protected health information includes any detail that can identify a patient (date, location, age, unique features, images), not just names. Posting it publicly violates confidentiality and HIPAA. The post should be removed promptly and handled through institutional processes. Professional online behavior is expected even on personal accounts.'],
  ['The patient should be asked to approve the post after the fact', 'Consent after the fact does not undo the breach, and the post serves no clinical purpose.'],
  ['The resident should be reported to the police', 'This is a professional and privacy matter.'],
  ['The post is fine because the full name was not used', 'Identifiable details still breach confidentiality.'],
  ['The colleague should post a comment publicly criticizing her', 'Public shaming is not appropriate; use proper channels.'],
  ['The post is acceptable if her account is set to private', 'Privacy settings do not make sharing PHI acceptable.']
 ], a:0,
 k:'Social media: identifiable details (date, place, age, features, images) = PHI even without name. Remove, report per policy. Maintain professionalism on personal accounts.'
},
{
 id:'et67', s:'Ethics & communication', d:'Ethics',
 q:'A family physician\'s 54-year-old sister calls her at home asking for a prescription for an antibiotic for a sinus infection and for "a few more" of the sleeping pills her own doctor stopped. Later, the physician\'s husband asks her to manage his newly diagnosed diabetes so he does not have to see another doctor. The physician also has insomnia and has considered writing herself a prescription for a benzodiazepine.',
 ask:'What is the most appropriate approach?',
 c:[
  ['Write herself the benzodiazepine prescription if she keeps a record', 'Self-prescribing controlled substances is inappropriate.'],
  ['Refuse to discuss health matters with relatives at all', 'Giving general advice and helping them find care is appropriate.'],
  ['Treat family members as long as she charges them a fee', 'Payment does not resolve the conflicts.'],
  ['Avoid treating family members and herself except in emergencies or for minor short-term problems when no one else is available, and help them find their own physicians; do not prescribe controlled substances to family or self', 'Correct. Treating oneself or family risks loss of objectivity, incomplete histories and exams, avoidance of sensitive topics, blurred consent and poor documentation. Exceptions: emergencies or isolated settings, and minor short-term problems. Ongoing care and controlled substances (opioids, benzodiazepines, stimulants) should not be prescribed to family or self. Physicians with health problems should get their own care.'],
  ['Manage her husband\'s diabetes long-term to save time', 'Ongoing care should be by an independent physician.'],
  ['Prescribe both medicines for her sister because she knows her history well', 'Overriding another physician\'s decision and prescribing a controlled drug is inappropriate.']
 ], a:3,
 k:'Treating self/family: avoid except emergencies or minor short-term care; no ongoing care or controlled substances; help them find their own physicians.'
},
{
 id:'et68', s:'Ethics & communication', d:'Behavioral science',
 q:'A 72-year-old man comes for a visit 2 months after his wife of 45 years died. He has been sad, cries when he thinks about her, and sometimes thinks he hears her voice calling him. He sleeps less and eats a bit less, but he still sees his grandchildren and has started volunteering. He feels guilty that he did not notice her symptoms sooner but does not feel worthless. He has no thoughts of harming himself.',
 ask:'Which statement best describes his condition?',
 c:[
  ['He has adjustment disorder', 'Bereavement is not usually labeled adjustment disorder when it is a typical reaction.'],
  ['This is normal grief, and supportive care with follow-up is appropriate', 'Correct. Normal grief can include sadness, crying, sleep and appetite changes, guilt about the death, and brief illusions or hearing the deceased\'s voice. It comes in waves tied to reminders and improves over time while functioning continues. Prolonged grief disorder: intense yearning for at least 12 months with impairment. Major depression: pervasive worthlessness, suicidality, psychomotor slowing.'],
  ['He has a psychotic disorder because he hears her voice', 'Brief experiences of the deceased are common in normal grief.'],
  ['He has major depressive disorder and needs an antidepressant', 'He lacks worthlessness, pervasive anhedonia or suicidal thoughts.'],
  ['He needs hospitalization for safety', 'He has no suicidal thoughts.'],
  ['He has prolonged grief disorder', 'This requires at least 12 months.']
 ], a:1,
 k:'Normal grief: waves of sadness, guilt about the death, brief illusions of the deceased, preserved functioning, improves over time. Prolonged grief: ≥12 months, impairing. MDD: worthlessness, suicidality, global anhedonia.'
},
{
 id:'gi65', s:'Gastrointestinal', d:'Physiology',
 q:'Researchers record pressure along the stomach and small intestine of healthy volunteers using a manometry catheter. During fasting, a band of strong contractions starts in the stomach and moves down to the ileum about every 90–120 minutes, sweeping undigested material and bacteria forward. Plasma levels of a hormone released by duodenal M cells peak just before each wave. Eating a meal abolishes the pattern. Erythromycin given intravenously triggers an identical wave.',
 ex:[{t:'line',title:'Fasting duodenal motor activity and hormone level',x:{label:'Time (minutes)',min:0,max:240,step:30},y:{label:'Relative level',min:0,max:100,step:20},series:[{name:'Contraction intensity',pts:[[0,10],[60,20],[90,90],[100,10],[150,15],[190,25],[205,95],[215,10],[240,10]]},{name:'Hormone level',dash:true,pts:[[0,20],[60,40],[85,85],[100,25],[150,30],[195,80],[215,25],[240,20]]}]}],
 ask:'Which hormone triggers this pattern, and why does erythromycin reproduce it?',
 c:[
  ['Secretin; erythromycin mimics secretin', 'Secretin stimulates pancreatic bicarbonate.'],
  ['Gastrin; erythromycin increases acid secretion', 'Gastrin stimulates acid; it does not drive the MMC.'],
  ['Cholecystokinin; erythromycin stimulates CCK release', 'CCK is released after meals and slows gastric emptying.'],
  ['Ghrelin; erythromycin blocks ghrelin receptors', 'Ghrelin stimulates hunger and is not the MMC trigger.'],
  ['Motilin; erythromycin is an agonist at motilin receptors', 'Correct. The migrating motor complex (MMC) is a fasting pattern that clears the gut ("housekeeper"); it is triggered by motilin from duodenal M cells and stopped by feeding. Erythromycin and azithromycin stimulate motilin receptors and are used for gastroparesis. Loss of the MMC contributes to small intestinal bacterial overgrowth.'],
  ['Somatostatin; erythromycin inhibits somatostatin', 'Somatostatin inhibits motility.']
 ], a:4,
 k:'Migrating motor complex: fasting, every 90–120 min, driven by motilin (duodenal M cells); feeding stops it. Erythromycin is a motilin agonist (gastroparesis). Loss → SIBO.'
},
{
 id:'gi66', s:'Gastrointestinal', d:'Microbiology',
 q:'A 28-year-old man has fever, crampy abdominal pain and bloody diarrhea 3 days after a barbecue where he ate undercooked chicken. Stool culture at 42°C on selective media grows comma- or S-shaped gram-negative rods that are oxidase positive. Three weeks later, he develops tingling in his feet followed by weakness that spreads up his legs to his arms. Reflexes are absent.',
 labs:[['CSF protein','140 mg/dL'],['CSF white cells','2/μL'],['Nerve conduction','Slowed conduction, demyelinating pattern']],
 ask:'Which mechanism best explains his weakness?',
 c:[
  ['Hemolytic uremic syndrome affecting nerves', 'HUS affects kidneys and blood and follows Shiga toxin–producing E coli.'],
  ['A toxin that blocks acetylcholine release', 'Botulinum toxin causes descending paralysis with cranial nerve signs.'],
  ['Direct bacterial invasion of the spinal cord', 'There are no white cells in the CSF.'],
  ['Antibodies against bacterial lipooligosaccharide that cross-react with gangliosides on peripheral nerves (molecular mimicry)', 'Correct. Campylobacter jejuni (from poultry, unpasteurized milk) is a common cause of bloody diarrhea; it grows at 42°C and is comma-shaped and oxidase positive. It is the most common infectious trigger of Guillain-Barré syndrome (ascending weakness, areflexia, albuminocytologic dissociation in CSF) and is also linked to reactive arthritis.'],
  ['Spinal epidural abscess', 'This causes fever, back pain and cord compression.'],
  ['Thiamine deficiency from diarrhea', 'This does not cause a demyelinating ascending paralysis.']
 ], a:3,
 k:'Campylobacter jejuni: poultry, comma/S-shaped, oxidase +, grows at 42°C; bloody diarrhea; triggers Guillain-Barré (molecular mimicry with gangliosides) and reactive arthritis.'
},
{
 id:'gi67', s:'Gastrointestinal', d:'Anatomy',
 q:'A 2-week-old girl suddenly begins vomiting bright green fluid. She had been feeding well. Her abdomen is mildly distended and she is irritable. An upper GI contrast study shows the duodenojejunal junction on the right side of the spine and a "corkscrew" appearance of the duodenum. At surgery, fibrous bands are seen crossing over the duodenum from the cecum, which sits in the right upper quadrant.',
 ask:'Failure of which developmental process explains these findings?',
 c:[
  ['Incomplete 270-degree counterclockwise rotation of the midgut around the superior mesenteric artery', 'Correct. Malrotation results from failure of normal midgut rotation during return to the abdomen (weeks 10–12). The cecum ends up high, with Ladd bands across the duodenum (obstruction), and a narrow mesentery that can twist (midgut volvulus), causing bilious vomiting and bowel ischemia. It is a surgical emergency (Ladd procedure).'],
  ['Persistence of the vitelline duct', 'Meckel diverticulum causes painless bleeding.'],
  ['Failure of recanalization of the duodenum', 'Duodenal atresia causes a "double bubble" in the first days of life.'],
  ['Hypertrophy of the pyloric muscle', 'Pyloric stenosis causes nonbilious projectile vomiting.'],
  ['Failure of neural crest migration into the colon', 'Hirschsprung disease causes failure to pass meconium.'],
  ['Failure of the lateral body wall folds to close', 'This causes gastroschisis.']
 ], a:0,
 k:'Malrotation: incomplete 270° counterclockwise midgut rotation around SMA → high cecum, Ladd bands, narrow mesentery → midgut volvulus; bilious vomiting in infant = emergency.'
},
{
 id:'gi68', s:'Gastrointestinal', d:'Pathology',
 q:'A 76-year-old man with aortic stenosis has had several episodes of painless dark red blood in his stool over 6 months, and iron deficiency anemia. Upper endoscopy is normal. Colonoscopy shows several small, flat, bright red lesions with branching vessels in the cecum and ascending colon. He has had no weight loss. Blood tests show a reduced level of the largest multimers of a blood protein.',
 labs:[['Hemoglobin','8.8 g/dL'],['MCV','74 fL'],['Ferritin','9 ng/mL'],['Platelets','260,000/μL'],['von Willebrand factor high-molecular-weight multimers','Reduced']],
 ask:'Which statement best explains his bleeding?',
 c:[
  ['A bleeding colon cancer', 'No mass was seen.'],
  ['Dilated, thin-walled submucosal vessels in the right colon bleed, made worse by loss of large vWF multimers from shear stress across the stenotic aortic valve', 'Correct. Angiodysplasia (vascular ectasia) occurs in older adults, mostly in the cecum and ascending colon (high wall tension). It causes painless, intermittent bleeding and iron deficiency. Heyde syndrome links it with aortic stenosis: shear stress breaks down large vWF multimers (acquired von Willebrand disease). Valve replacement can stop the bleeding.'],
  ['Inflammation of colonic diverticula', 'Diverticular bleeding is painless but usually a single larger bleed; diverticula are seen in the sigmoid.'],
  ['Ischemic colitis at the splenic flexure', 'Ischemic colitis causes pain and occurs at watershed areas.'],
  ['Internal hemorrhoids', 'Hemorrhoids cause bright red blood on toilet paper.'],
  ['Ulcerative colitis', 'This begins in the rectum with diarrhea.']
 ], a:1,
 k:'Angiodysplasia: cecum/right colon, older adults, painless intermittent bleeding, iron deficiency. Heyde syndrome: aortic stenosis + angiodysplasia (acquired vWD from shear stress).'
},
{
 id:'gi69', s:'Gastrointestinal', d:'Biochemistry',
 q:'A 3-day-old boy has deep jaundice that keeps rising despite phototherapy. His parents are first cousins. He has no hemolysis. His stool is normally colored and urine is pale. By day 10 he develops lethargy and abnormal muscle tone, and an MRI shows signal changes in the basal ganglia. Liver biopsy shows normal structure. Phenobarbital does not lower his bilirubin.',
 labs:[['Total bilirubin','26 mg/dL'],['Direct bilirubin','0.3 mg/dL'],['Hemoglobin','16 g/dL'],['Reticulocytes','1.5%'],['Coombs test','Negative'],['UGT1A1 activity','Absent']],
 ask:'Which defect best explains his findings?',
 c:[
  ['Red cell destruction from ABO incompatibility', 'Coombs test is negative and there is no hemolysis.'],
  ['Obstruction of bile ducts', 'Biliary atresia causes conjugated bilirubin, pale stools and dark urine.'],
  ['Defective hepatic uptake and storage of conjugated bilirubin', 'Rotor syndrome causes mild conjugated hyperbilirubinemia.'],
  ['Defective excretion of conjugated bilirubin into bile', 'Dubin-Johnson syndrome causes conjugated hyperbilirubinemia.'],
  ['Mildly reduced UGT1A1 activity worsened by stress', 'This describes Gilbert syndrome, which is mild.'],
  ['Absent UDP-glucuronosyltransferase activity, so unconjugated bilirubin cannot be conjugated and builds up in the brain', 'Correct. Crigler-Najjar type 1 (autosomal recessive, absent UGT1A1) causes severe unconjugated hyperbilirubinemia and kernicterus (basal ganglia). Phenobarbital does not help (no enzyme to induce). Treat with phototherapy and plasmapheresis; liver transplant is curative. Type 2 has some enzyme activity and responds to phenobarbital.']
 ], a:5,
 k:'Crigler-Najjar type 1: absent UGT1A1 → severe unconjugated hyperbilirubinemia, kernicterus; no response to phenobarbital; liver transplant. Type 2: partial, responds to phenobarbital. Gilbert: mild ↓UGT.'
},
{
 id:'gi70', s:'Gastrointestinal', d:'Physiology',
 q:'A 52-year-old woman with type 1 diabetes for 30 years has nausea, early fullness, bloating and vomiting of food eaten many hours earlier. Her glucose control has become erratic, with unexpected lows after meals. She also has numbness in her feet and dizziness when standing. Upper endoscopy shows retained food but no obstruction. A gastric emptying scan shows 60% of a meal remaining at 4 hours (normal <10%).',
 labs:[['Hemoglobin A1c','9.1%'],['TSH','1.8 mU/L'],['Calcium','9.4 mg/dL']],
 ask:'Which mechanism best explains her delayed gastric emptying?',
 c:[
  ['Hypothyroidism', 'TSH is normal.'],
  ['High gastrin levels slowing emptying', 'Gastrin mainly stimulates acid.'],
  ['Hypercalcemia', 'Calcium is normal.'],
  ['Excess motilin release', 'Motilin speeds emptying.'],
  ['Damage to vagal and enteric neurons and interstitial cells of Cajal from long-standing hyperglycemia', 'Correct. Diabetic gastroparesis is an autonomic neuropathy: vagal and enteric nerve damage and loss of interstitial cells of Cajal (pacemaker cells) slow gastric emptying. Food arrives in the intestine unpredictably, causing post-meal hypoglycemia with insulin. Treat with small low-fat meals, glucose control, metoclopramide (D2 antagonist) or erythromycin (motilin agonist).'],
  ['Mechanical obstruction of the pylorus by a peptic ulcer scar', 'Endoscopy showed no obstruction.']
 ], a:4,
 k:'Diabetic gastroparesis: autonomic neuropathy (vagus, enteric neurons, ICC loss) → delayed emptying, early satiety, erratic glucose. Treat small meals, metoclopramide, erythromycin.'
},
{
 id:'gi71', s:'Gastrointestinal', d:'Pathology',
 q:'A 74-year-old woman has sudden crampy left-sided abdominal pain followed within 24 hours by bloody diarrhea. She had an episode of low blood pressure from dehydration 2 days ago. She has atrial fibrillation and vascular disease. Her abdomen is mildly tender on the left, without peritoneal signs. CT shows thickening of the colon wall at the splenic flexure. Colonoscopy shows patchy pale and hemorrhagic mucosa from the splenic flexure to the sigmoid, with sparing of the rectum.',
 labs:[['White cells','12,800/μL'],['Lactate','1.6 mmol/L'],['Hemoglobin','12.1 g/dL'],['Stool culture','Negative']],
 ask:'Why are these sites most affected?',
 c:[
  ['They have the highest wall tension', 'High wall tension is a feature of the cecum.'],
  ['They are supplied only by the celiac trunk', 'The celiac trunk supplies the foregut.'],
  ['They are watershed areas at the ends of the arterial territories of the superior and inferior mesenteric arteries, which are most vulnerable to low flow', 'Correct. Ischemic colitis (colonic ischemia) usually results from low flow (hypotension, dehydration, atherosclerosis) and affects watershed areas: splenic flexure (SMA–IMA, Griffiths point) and rectosigmoid junction (IMA–hypogastric, Sudeck point). The rectum is usually spared because of its dual blood supply. Most cases resolve with supportive care.'],
  ['They are where diverticula are found', 'Diverticula are not the cause here.'],
  ['They drain into the portal vein first', 'Venous drainage is not the explanation.'],
  ['They have the most lymphoid tissue', 'Lymphoid tissue is not the reason.']
 ], a:2,
 k:'Ischemic colitis: low-flow ischemia of watershed areas (splenic flexure, rectosigmoid); pain then bloody diarrhea in older adults; rectum spared (dual supply). Usually supportive care.'
},
{
 id:'gi72', s:'Gastrointestinal', d:'Microbiology',
 q:'A 35-year-old man has watery diarrhea, abdominal cramps, nausea and low-grade fever that began 18 hours after eating raw oysters at a seaside restaurant in summer. Several other diners became ill. Stool culture on thiosulfate-citrate-bile salts-sucrose agar grows a curved gram-negative rod that needs salt to grow. He has no liver disease and recovers in 3 days without antibiotics.',
 ask:'Which organism is most likely?',
 c:[
  ['Vibrio vulnificus', 'V vulnificus causes septicemia and wound infection, especially in liver disease.'],
  ['Campylobacter jejuni', 'Campylobacter comes from poultry and grows at 42°C.'],
  ['Vibrio parahaemolyticus', 'Correct. Vibrio parahaemolyticus is a halophilic (salt-requiring) curved gram-negative rod in warm seawater; raw or undercooked shellfish cause self-limited watery diarrhea. Vibrio vulnificus, also from oysters and seawater, causes severe sepsis and bullous skin lesions in people with liver disease (iron overload). Vibrio cholerae causes rice-water stool without fever.'],
  ['Salmonella Typhi', 'Typhoid causes prolonged fever and rose spots.'],
  ['Norovirus', 'Norovirus is also linked to shellfish but is a virus and would not grow in culture.'],
  ['Vibrio cholerae', 'Cholera does not require salt and causes profuse rice-water diarrhea.']
 ], a:2,
 k:'Vibrio parahaemolyticus: halophilic, raw shellfish, self-limited watery diarrhea. V vulnificus: oysters/seawater wounds → sepsis and bullae in liver disease. V cholerae: rice-water stools.'
},
{
 id:'gi73', s:'Gastrointestinal', d:'Histology',
 q:'A 61-year-old woman has a screening colonoscopy. In the ascending colon, there is a 1.5-cm flat lesion covered by a mucus cap, with indistinct borders. Histology shows crypts with a saw-tooth outline along their length, and crypts that are dilated and branched at the base in an L-shape, without dysplasia of the usual adenomatous type. Molecular testing shows a BRAF mutation and CpG island hypermethylation.',
 ask:'Which statement best describes this lesion?',
 c:[
  ['It is a hyperplastic polyp with no malignant potential', 'Hyperplastic polyps are small, left-sided and lack basal crypt dilation.'],
  ['It is a sessile serrated lesion, a precursor to cancer through the serrated pathway with BRAF mutation and CpG methylation', 'Correct. Sessile serrated lesions are flat, often right-sided, with a mucus cap and are easy to miss. Histology shows serrated crypts with dilation at the base. They progress through BRAF mutation and CpG island methylation (CIMP), sometimes silencing MLH1 (microsatellite instability). They should be removed. Small left-sided hyperplastic polyps have little malignant potential.'],
  ['It is a hamartomatous polyp', 'Hamartomas occur in Peutz-Jeghers and juvenile polyposis.'],
  ['It is an inflammatory pseudopolyp', 'These form in inflammatory bowel disease.'],
  ['It is a tubular adenoma from APC mutation', 'Tubular adenomas show dysplasia and arise through the APC pathway.'],
  ['It is a carcinoid tumor', 'Carcinoids are submucosal neuroendocrine tumors.']
 ], a:1,
 k:'Sessile serrated lesion: right colon, flat with mucus cap, serrated crypts with basal dilation; serrated pathway (BRAF, CIMP, MLH1 silencing/MSI). Remove. Hyperplastic polyps: small, left-sided, low risk.'
},
{
 id:'gi74', s:'Gastrointestinal', d:'Pathology',
 q:'A 79-year-old man with atrial fibrillation who stopped his anticoagulant has sudden severe periumbilical pain for 4 hours. He is writhing in pain, but his abdomen is soft with little tenderness. He vomited once and had a bowel movement. CT angiography shows an abrupt cutoff of the superior mesenteric artery a few centimeters from its origin.',
 labs:[['White cells','21,000/μL'],['Lactate','5.4 mmol/L'],['Bicarbonate','17 mEq/L'],['Amylase','180 U/L'],['ECG','Atrial fibrillation, rate 118/min']],
 ask:'Which feature best explains the mismatch between his severe pain and soft abdomen?',
 c:[
  ['He has ischemic colitis', 'Ischemic colitis causes milder pain and bloody diarrhea from low flow.'],
  ['He has pancreatitis', 'Amylase is only mildly high, and CT shows SMA occlusion.'],
  ['He has a perforated ulcer', 'Perforation causes a rigid abdomen and free air.'],
  ['The bowel is ischemic but not yet transmurally infarcted, so the parietal peritoneum is not yet inflamed', 'Correct. Acute mesenteric ischemia (often an embolus from atrial fibrillation lodging in the SMA) causes "pain out of proportion to the exam" because visceral ischemic pain precedes peritoneal irritation. Lactate rises and leukocytosis occurs. Delays lead to infarction, perforation and death; treat with revascularization and resection of dead bowel.'],
  ['He has chronic mesenteric ischemia', 'Chronic ischemia causes postprandial pain and weight loss.'],
  ['His pain is psychogenic', 'Severe pain with high lactate points to ischemia.']
 ], a:3,
 k:'Acute mesenteric ischemia: SMA embolus (AF) or thrombosis; pain out of proportion to exam, ↑lactate, leukocytosis; CT angiography; emergent revascularization.'
},
{
 id:'gi75', s:'Gastrointestinal', d:'Anatomy',
 q:'A newborn boy with features of Down syndrome begins vomiting green fluid within hours after his first feeding. His abdomen is not distended. Prenatal ultrasound showed polyhydramnios. An abdominal radiograph shows two air-filled bubbles in the upper abdomen and no gas in the rest of the bowel.',
 ask:'Failure of which developmental process best explains these findings?',
 c:[
  ['Hypertrophy of the pyloric muscle', 'Pyloric stenosis presents at 2–6 weeks with nonbilious vomiting and a single bubble.'],
  ['Incomplete rotation of the midgut', 'Malrotation causes bilious vomiting, but the radiograph often shows some distal gas.'],
  ['An in utero vascular accident in the jejunum', 'Jejunal atresia causes multiple dilated loops ("triple bubble" or more).'],
  ['Failure of neural crest migration to the rectum', 'Hirschsprung disease causes distension and failure to pass meconium.'],
  ['Failure of the duodenal lumen to recanalize after the solid-cord stage', 'Correct. Duodenal atresia results from failed recanalization of the duodenum (weeks 8–10). It causes bilious vomiting (obstruction usually below the ampulla), polyhydramnios (fetus cannot swallow fluid past the block) and a "double bubble" (stomach and proximal duodenum). It is strongly associated with Down syndrome. Jejunal and ileal atresia are caused instead by vascular accidents.'],
  ['Failure of the foregut to separate from the trachea', 'Tracheoesophageal fistula causes drooling and choking with first feeds.']
 ], a:4,
 k:'Duodenal atresia: failed recanalization; bilious vomiting, polyhydramnios, double bubble; associated with Down syndrome. Jejunal/ileal atresia: vascular accident.'
},
{
 id:'gp68', s:'General principles', d:'Pathology',
 q:'A 46-year-old man is being treated for pulmonary tuberculosis with a four-drug regimen. After 2 months he notices blurred vision and that red and green colors look washed out. Visual acuity is 20/60 in both eyes, with central scotomas. Fundus exam is normal. His physician stops one of the drugs and his vision gradually improves. That drug inhibits arabinosyl transferase, blocking cell wall carbohydrate synthesis.',
 labs:[['Creatinine','1.8 mg/dL'],['ALT','30 U/L'],['Uric acid','7.2 mg/dL']],
 ask:'Which drug most likely caused his vision changes, and why may his kidney function have increased the risk?',
 c:[
  ['Streptomycin; it causes ototoxicity', 'Streptomycin causes hearing loss and nephrotoxicity.'],
  ['Isoniazid; it causes optic atrophy through mycolic acid inhibition', 'Isoniazid inhibits mycolic acid synthesis; optic neuritis is uncommon.'],
  ['Isoniazid; it causes pyridoxine deficiency', 'Isoniazid causes neuropathy and hepatitis.'],
  ['Pyrazinamide; it causes hyperuricemia', 'Pyrazinamide causes gout and hepatitis.'],
  ['Rifampin; it turns tears orange', 'Rifampin stains fluids orange-red but does not cause optic neuritis.'],
  ['Ethambutol; it is cleared by the kidneys, so reduced function raises levels and the risk of optic neuritis', 'Correct. Ethambutol inhibits arabinosyl transferase (arabinogalactan synthesis). It causes dose-related optic neuritis with decreased acuity, central scotoma and red-green color blindness, usually reversible after stopping. It is renally cleared, so dose adjustment is needed in kidney disease. Monitor vision.']
 ], a:5,
 k:'Ethambutol: inhibits arabinosyl transferase; optic neuritis (↓acuity, central scotoma, red-green color loss), renally cleared. RIPE toxicities: rifampin (orange fluids, CYP induction), isoniazid (neuropathy, hepatitis), pyrazinamide (hyperuricemia, hepatitis).'
},
{
 id:'gp69', s:'General principles', d:'Histology',
 q:'Researchers expose cultured human fibroblasts to ionizing radiation and follow the cell cycle. The cells stop dividing and accumulate in G1. In the arrested cells, a nuclear protein becomes stabilized and turns on transcription of an inhibitor of cyclin-dependent kinases. Cells with a mutation in the gene for this nuclear protein keep dividing after radiation and gather many chromosome breaks.',
 ask:'Which pathway explains the normal G1 arrest?',
 c:[
  ['p53 induces p21, which inhibits CDK2/4-cyclin complexes so Rb stays hypophosphorylated and holds E2F', 'Correct. DNA damage activates ATM/ATR, which stabilize p53. p53 induces p21 (CDK inhibitor), which blocks cyclin D–CDK4/6 and cyclin E–CDK2. Rb stays unphosphorylated and binds E2F, stopping G1→S. If damage cannot be repaired, p53 triggers apoptosis (BAX). Loss of p53 (Li-Fraumeni) lets damaged cells divide.'],
  ['Rb phosphorylation by CDK4 releases E2F to block S phase', 'Phosphorylating Rb releases E2F and promotes S phase.'],
  ['BCL-2 overexpression blocks the cell cycle', 'BCL-2 blocks apoptosis, not the cell cycle.'],
  ['MYC activation drives cells into G0', 'MYC promotes proliferation.'],
  ['Cyclin B–CDK1 activation arrests cells in G1', 'Cyclin B–CDK1 drives G2→M.'],
  ['Telomerase activation arrests cells in G1', 'Telomerase maintains telomeres.']
 ], a:0,
 k:'G1 checkpoint: DNA damage → ATM → p53 → p21 → ↓CDK → Rb unphosphorylated holds E2F → arrest; irreparable damage → apoptosis. Loss of p53 or Rb → uncontrolled proliferation.'
},
{
 id:'gp70', s:'General principles', d:'Pharmacology',
 q:'A 58-year-old man is admitted with fever, cough and confusion. He is hospitalized with community-acquired pneumonia. Cerebrospinal fluid is normal. His physician considers several beta-lactam antibiotics of the same class. One version is given orally for skin infections; another is used for surgical prophylaxis; a third reaches the CSF and is used for meningitis and gonorrhea; a fourth covers Pseudomonas; and a fifth covers methicillin-resistant Staphylococcus aureus.',
 ask:'Which drug in this class covers MRSA, and why?',
 c:[
  ['Cefepime, because it is resistant to all beta-lactamases', 'Cefepime covers Pseudomonas but not MRSA.'],
  ['Cefazolin, because it is first-generation', 'Cefazolin covers MSSA, not MRSA.'],
  ['Ceftaroline, because it binds the altered penicillin-binding protein (PBP2a) of MRSA', 'Correct. Cephalosporin generations: 1st (cefazolin, cephalexin: gram-positive, surgical prophylaxis), 2nd (cefoxitin, cefuroxime: + some gram-negatives, anaerobes), 3rd (ceftriaxone: CSF, gonorrhea; ceftazidime: Pseudomonas), 4th (cefepime: Pseudomonas and gram-positive), 5th (ceftaroline: MRSA via PBP2a binding, not Pseudomonas). No cephalosporin covers enterococci or Listeria.'],
  ['Ceftazidime, because it covers Pseudomonas', 'Ceftazidime has weak gram-positive activity.'],
  ['Ceftriaxone, because it penetrates the CSF', 'CSF penetration is unrelated to MRSA coverage.'],
  ['Cefoxitin, because it covers anaerobes', 'Cefoxitin covers some anaerobes, not MRSA.']
 ], a:2,
 k:'Cephalosporins: 1st cefazolin (prophylaxis), 2nd cefoxitin/cefuroxime, 3rd ceftriaxone (CSF, gonorrhea)/ceftazidime (Pseudomonas), 4th cefepime, 5th ceftaroline (MRSA via PBP2a). None cover Listeria or enterococci (LAME).'
},
{
 id:'gp71', s:'General principles', d:'Physiology',
 q:'In a pharmacology laboratory, a dog is given an intravenous infusion of a catecholamine that stimulates beta-1 and beta-2 receptors equally but has almost no alpha activity. Measurements before and during the infusion are shown.',
 ex:[{t:'table',title:'Hemodynamic effects',head:['Measure','Baseline','During infusion'],rows:[['Heart rate (/min)','90','150'],['Systolic BP (mm Hg)','120','130'],['Diastolic BP (mm Hg)','80','55'],['Mean arterial pressure (mm Hg)','93','80'],['Cardiac output (L/min)','2.5','4.0'],['Systemic vascular resistance','Baseline','Markedly reduced']]}],
 ask:'Which effect best explains the fall in diastolic blood pressure?',
 c:[
  ['Dopamine D1 receptor stimulation in the kidney', 'The drug does not act on D1.'],
  ['Alpha-1 stimulation causing venodilation', 'The drug has no alpha activity, and alpha-1 constricts.'],
  ['Muscarinic stimulation of the heart', 'This would slow the heart.'],
  ['Reflex baroreceptor-mediated vasoconstriction', 'Vasoconstriction would raise diastolic pressure.'],
  ['Beta-2–mediated dilation of skeletal muscle arterioles, which lowers systemic vascular resistance', 'Correct. Isoproterenol is a nonselective beta agonist: beta-1 increases heart rate and contractility (higher pulse pressure and cardiac output); beta-2 dilates skeletal muscle vessels, lowering SVR and diastolic pressure, so mean pressure falls slightly. Reflex tachycardia adds to the direct effect. Used rarely for bradyarrhythmias such as torsades from bradycardia.'],
  ['Beta-1 stimulation lowering cardiac output', 'Beta-1 raises cardiac output.']
 ], a:4,
 k:'Isoproterenol: beta-1 = beta-2 agonist; ↑HR, ↑contractility, ↑CO; beta-2 vasodilation → ↓SVR and ↓diastolic BP, small ↓MAP. Used for bradycardia/torsades.'
},
{
 id:'gp72', s:'General principles', d:'Microbiology',
 q:'A microbiology class compares several bacteria that cause human disease. Organism A cannot be grown on standard agar and must be cultured in living cells; it has two forms, a small infectious elementary body and a larger replicating reticulate body. Researchers find that, unlike most bacteria, it cannot make its own ATP and steals ATP from the host cell. Organism B, spread by ticks, also grows only in host cells and causes a rash that starts on the wrists and ankles.',
 ask:'Which feature best explains why these organisms must live inside host cells?',
 c:[
  ['They are too large to survive outside cells', 'Size is not the reason.'],
  ['They need iron that only host cells can provide', 'Many bacteria need iron, but this does not make them obligately intracellular.'],
  ['They make toxins that require host enzymes to activate', 'Toxin activation is not the reason.'],
  ['They cannot make enough of their own ATP and depend on host cell energy', 'Correct. Obligate intracellular bacteria (Chlamydia, Rickettsia, Coxiella) cannot make enough ATP or certain metabolites and must grow in host cells. Chlamydia has elementary bodies (infectious) and reticulate bodies (replicating) and lacks classic peptidoglycan. Rickettsia rickettsii (Rocky Mountain spotted fever) causes a rash spreading from wrists and ankles to the trunk.'],
  ['They lack a cell wall and need host membranes', 'Mycoplasma lacks a cell wall but grows outside cells.'],
  ['They are killed by oxygen', 'Obligate anaerobes are killed by oxygen; this is unrelated.']
 ], a:3,
 k:'Obligate intracellular bacteria (Rickettsia, Chlamydia, Coxiella): cannot make own ATP. Chlamydia: elementary (infectious) and reticulate (replicating) bodies. Facultative: Salmonella, Listeria, Mycobacterium, Legionella, Francisella, Brucella, Yersinia.'
},
{
 id:'gp73', s:'General principles', d:'Pharmacology',
 q:'A 66-year-old man in the intensive care unit has a ventilator-associated pneumonia with a gram-negative rod that produces extended-spectrum beta-lactamase. He is started on a broad-spectrum beta-lactam that is always given with cilastatin. On day 4 he has a generalized seizure. He has kidney failure and a history of a prior stroke.',
 labs:[['Creatinine','3.2 mg/dL'],['Glucose','108 mg/dL'],['Sodium','138 mEq/L'],['Calcium','9.0 mg/dL']],
 ask:'Which antibiotic did he receive, and why is cilastatin added?',
 c:[
  ['Imipenem; cilastatin inhibits renal dehydropeptidase I, which otherwise breaks down imipenem in the kidney', 'Correct. Imipenem is a carbapenem (broad gram-positive, gram-negative including ESBL producers, and anaerobes). Cilastatin blocks renal dehydropeptidase I, increasing imipenem levels in urine and preventing nephrotoxic metabolites. Carbapenems can lower the seizure threshold, especially imipenem, at high levels, with kidney failure or prior CNS disease. Meropenem has lower seizure risk and does not need cilastatin.'],
  ['Cefepime; cilastatin increases CSF penetration', 'Cefepime is not given with cilastatin.'],
  ['Ertapenem; cilastatin extends its half-life', 'Ertapenem is not given with cilastatin.'],
  ['Piperacillin; cilastatin is a beta-lactamase inhibitor', 'Tazobactam, not cilastatin, is paired with piperacillin.'],
  ['Aztreonam; cilastatin blocks beta-lactamases', 'Aztreonam is a monobactam not given with cilastatin.'],
  ['Meropenem; cilastatin prevents seizures', 'Meropenem does not need cilastatin, and cilastatin does not prevent seizures.']
 ], a:0,
 k:'Imipenem + cilastatin (inhibits renal dehydropeptidase I). Carbapenems: broad coverage incl. ESBL and anaerobes; seizures (imipenem > meropenem), especially with renal failure. Ertapenem lacks Pseudomonas coverage.'
},
{
 id:'gp74', s:'General principles', d:'Pathology',
 q:'A 44-year-old woman with HIV has taken an older antiretroviral regimen for several years. She now has fatigue, nausea, abdominal pain and rapid breathing. Her liver is enlarged. Liver biopsy shows small fat droplets in hepatocytes. Muscle biopsy shows ragged red fibers. Her physician explains that one class of her drugs can also inhibit a human polymerase.',
 labs:[['Lactate','7.8 mmol/L'],['pH','7.24'],['Bicarbonate','14 mEq/L'],['Anion gap','22'],['ALT','98 U/L'],['CD4','520/μL']],
 ask:'Which mechanism best explains her findings?',
 c:[
  ['Opportunistic infection of the liver', 'The CD4 count is high.'],
  ['Blockade of CCR5 on T cells', 'Maraviroc blocks CCR5 and does not cause mitochondrial injury.'],
  ['Inhibition of HIV protease leading to fat redistribution', 'Protease inhibitors cause lipodystrophy and hyperglycemia, not lactic acidosis.'],
  ['Inhibition of HIV integrase causing weight gain', 'Integrase inhibitors cause weight gain and insomnia.'],
  ['Allosteric inhibition of reverse transcriptase causing rash', 'NNRTIs cause rash and hepatotoxicity.'],
  ['Inhibition of mitochondrial DNA polymerase gamma, causing mitochondrial dysfunction', 'Correct. Nucleoside reverse transcriptase inhibitors (especially older ones such as stavudine, didanosine and zidovudine) also inhibit mitochondrial DNA polymerase gamma. This causes lactic acidosis, hepatic steatosis (microvesicular), myopathy, neuropathy, pancreatitis and lipoatrophy. Newer NRTIs (tenofovir, abacavir, emtricitabine) have less mitochondrial toxicity.']
 ], a:5,
 k:'NRTIs inhibit mitochondrial DNA polymerase gamma → lactic acidosis, microvesicular steatosis, myopathy, neuropathy, pancreatitis, lipoatrophy (worst with older NRTIs).'
},
{
 id:'gp75', s:'General principles', d:'Histology',
 q:'A pathologist uses immunohistochemistry to find the origin of several poorly differentiated tumors. Tumor 1 from the lung stains for a cytoskeletal protein typical of epithelial cells. Tumor 2 from the thigh stains for a protein typical of mesenchymal cells. Tumor 3 from the uterus stains for a protein of muscle cells. Tumor 4 from the brain stains for a protein typical of astrocytes. Tumor 5 from the adrenal stains for a protein typical of neurons.',
 ask:'Which protein class is being used, and which marker best matches tumor 4?',
 c:[
  ['Intermediate filaments; desmin', 'Desmin marks muscle (tumor 3).'],
  ['Intermediate filaments; glial fibrillary acidic protein (GFAP)', 'Correct. Intermediate filaments are cell-type specific: cytokeratin (epithelial cells), vimentin (mesenchymal cells: fibroblasts, endothelium, many sarcomas), desmin (muscle), GFAP (astrocytes, glial tumors), neurofilaments (neurons), and lamins (nuclear envelope). They help identify tumor origin.'],
  ['Microfilaments; actin', 'Actin is in all cells.'],
  ['Intermediate filaments; vimentin', 'Vimentin marks mesenchymal cells (tumor 2).'],
  ['Intermediate filaments; cytokeratin', 'Cytokeratin marks epithelium (tumor 1).'],
  ['Microtubules; tubulin', 'Tubulin is in all cells and does not identify cell type.']
 ], a:1,
 k:'Intermediate filament markers: cytokeratin (epithelium), vimentin (mesenchyme), desmin (muscle), GFAP (astrocytes/glia), neurofilaments (neurons), lamins (nucleus).'
},
{
 id:'gp76', s:'General principles', d:'Pharmacology',
 q:'A 54-year-old woman with a history of anaphylaxis to penicillin, including throat swelling and low blood pressure, develops a complicated urinary tract infection with Pseudomonas aeruginosa. Her physician wants a beta-lactam drug that does not cross-react with penicillins and has good activity against aerobic gram-negative rods. The chosen drug binds penicillin-binding protein 3.',
 ask:'Which drug is most appropriate, and what is its spectrum?',
 c:[
  ['Piperacillin-tazobactam; tazobactam prevents allergy', 'Piperacillin is a penicillin.'],
  ['Aztreonam; it covers gram-negative rods including Pseudomonas but has no activity against gram-positive bacteria or anaerobes', 'Correct. Aztreonam is a monobactam that binds PBP3 and resists most beta-lactamases. It is used in patients with severe penicillin allergy because it has no meaningful cross-reactivity (except with ceftazidime, which shares a side chain). It covers only aerobic gram-negative rods, including Pseudomonas.'],
  ['Vancomycin; it covers Pseudomonas', 'Vancomycin covers only gram-positive bacteria.'],
  ['Cefepime; it is safe because it is a fourth-generation drug', 'Cephalosporins carry a small cross-reactivity risk with severe penicillin allergy.'],
  ['Aztreonam; it covers MRSA and anaerobes', 'Aztreonam does not cover gram-positive or anaerobic organisms.'],
  ['Imipenem; it has no cross-reactivity with penicillins', 'Carbapenems carry a small cross-reactivity risk.']
 ], a:1,
 k:'Aztreonam: monobactam, binds PBP3; aerobic gram-negative rods incl. Pseudomonas; no gram-positive/anaerobe activity; safe in penicillin allergy (cross-reacts with ceftazidime side chain).'
},
{
 id:'gp77', s:'General principles', d:'Biochemistry',
 q:'A 60-year-old man has a heart attack and the blocked coronary artery is opened with a stent 4 hours later. Researchers measuring markers in his blood find that some heart muscle damage increased after blood flow returned. In animal studies of the same process, giving superoxide dismutase and catalase during reperfusion reduces the size of the damaged area. Neutrophils accumulate in the reperfused tissue.',
 ask:'Which process best explains the extra injury after blood flow returns?',
 c:[
  ['Reactive oxygen species generated when oxygen returns to damaged cells, with lipid peroxidation of membranes and calcium overload', 'Correct. Reperfusion injury: returning oxygen is converted to free radicals (superoxide, hydrogen peroxide, hydroxyl radical) by damaged mitochondria, xanthine oxidase and neutrophils. Radicals cause lipid peroxidation, protein and DNA damage. Calcium overload and complement activation add injury. Defenses: superoxide dismutase, catalase, glutathione peroxidase, vitamins C and E.'],
  ['Coagulative necrosis from ongoing ischemia only', 'The injury increased after reperfusion.'],
  ['Apoptosis triggered by loss of growth factors', 'This is a different process.'],
  ['Release of catecholamines causing vasospasm', 'This is not the main cause of reperfusion injury.'],
  ['Continued lack of ATP from the blocked artery', 'The artery has been opened.'],
  ['Deposition of calcium in normal tissues from hypercalcemia', 'This is metastatic calcification.']
 ], a:0,
 k:'Reperfusion injury: free radicals (from mitochondria, xanthine oxidase, neutrophils) → lipid peroxidation, protein/DNA damage; plus calcium overload, inflammation. Defenses: SOD, catalase, glutathione peroxidase, antioxidant vitamins.'
},
{
 id:'gp78', s:'General principles', d:'Microbiology',
 q:'A 70-year-old man had a total knee replacement 8 months ago. He now has persistent knee pain and a low-grade fever, and the joint is warm. Joint fluid culture grows Staphylococcus epidermidis. Despite 6 weeks of intravenous antibiotics to which the organism is sensitive in laboratory testing, the infection returns after treatment stops. Electron microscopy of the removed implant shows bacteria clustered in a thick layer of extracellular material.',
 ask:'Which feature best explains why antibiotics failed?',
 c:[
  ['The antibiotic could not reach the joint', 'Antibiotics reach the joint; biofilm limits their effect.'],
  ['The organism acquired a mecA gene during treatment', 'Laboratory testing showed sensitivity.'],
  ['The organism forms spores', 'Staphylococci do not form spores.'],
  ['The patient is immunodeficient', 'Nothing suggests immunodeficiency.'],
  ['The organism makes an exotoxin that destroys antibiotics', 'This is not the mechanism.'],
  ['The bacteria form a biofilm of extracellular polysaccharide on the implant, which shields them and contains slow-growing tolerant cells', 'Correct. Biofilms are communities of bacteria in a self-made matrix (polysaccharide, DNA, protein) attached to surfaces such as prosthetic joints, catheters and heart valves. Antibiotics penetrate poorly, and many cells are dormant (persister cells), so infections recur. Staph epidermidis, Staph aureus and Pseudomonas are common. Removal of the device is often needed.']
 ], a:5,
 k:'Biofilms (S epidermidis, S aureus, Pseudomonas, viridans strep on devices/valves): extracellular matrix + persister cells → antibiotic tolerance; often need device removal.'
},
{
 id:'gp79', s:'General principles', d:'Pharmacology',
 q:'A 66-year-old woman has a perforated colon with fecal peritonitis. Cultures grow Escherichia coli and Bacteroides fragilis. She is started on gentamicin for the gram-negative rod. Her physician notes that gentamicin alone will not treat the second organism and adds metronidazole. In the laboratory, gentamicin requires an oxygen-dependent transport process to enter bacterial cells.',
 ask:'Why is gentamicin ineffective against Bacteroides fragilis?',
 c:[
  ['Gentamicin only works against gram-positive bacteria', 'Gentamicin is mainly used for gram-negatives.'],
  ['Bacteroides makes beta-lactamase that destroys gentamicin', 'Gentamicin is not a beta-lactam.'],
  ['Aminoglycosides need oxygen-dependent uptake into bacteria, which anaerobes lack', 'Correct. Aminoglycosides (gentamicin, tobramycin, amikacin) bind the 30S subunit, causing misreading of mRNA and blocking initiation. They are bactericidal, concentration-dependent, and enter cells through an oxygen-dependent transport system, so they do not work against anaerobes. Toxicities: nephrotoxicity, ototoxicity, neuromuscular blockade, teratogenicity. Beta-lactams increase their uptake (synergy).'],
  ['Bacteroides has a thick capsule that blocks all antibiotics', 'Metronidazole penetrates easily.'],
  ['Bacteroides lacks a 30S ribosomal subunit', 'All bacteria have 30S subunits.'],
  ['Gentamicin cannot cross gram-negative outer membranes', 'Gentamicin works against aerobic gram-negative bacteria.']
 ], a:2,
 k:'Aminoglycosides: 30S, misreading, bactericidal, concentration-dependent; O2-dependent uptake → no anaerobe activity. Toxicity: nephro, oto, neuromuscular blockade, teratogen. Synergy with beta-lactams.'
},
{
 id:'hm54', s:'Heme & onc', d:'Biochemistry',
 q:'A 63-year-old man with metastatic pancreatic cancer has lost 14 kg in 3 months, including much of his muscle mass, even though he is eating close to his usual amount with nutritional supplements. His temporal muscles are wasted. His physician explains that this weight loss is different from simple starvation, in which the body tends to spare muscle protein.',
 labs:[['Albumin','2.6 g/dL'],['CRP','68 mg/L'],['Hemoglobin','10.1 g/dL'],['TNF-alpha','High'],['IL-6','High']],
 ask:'Which mechanism best explains the loss of muscle?',
 c:[
  ['Insulin excess causing muscle breakdown', 'Insulin is anabolic.'],
  ['Malabsorption of protein only', 'Malabsorption may add to weight loss but does not explain cytokine-driven muscle loss.'],
  ['Hyperthyroidism', 'There are no signs of thyroid excess.'],
  ['Tumor and immune cytokines (TNF-alpha, IL-1, IL-6) activate the ubiquitin-proteasome pathway in muscle and increase fat breakdown', 'Correct. Cancer cachexia is driven by cytokines (TNF-alpha, IL-6, IL-1) and tumor factors (proteolysis-inducing factor). They activate the ubiquitin-proteasome pathway in muscle, increase lipolysis, cause anorexia and raise energy use. Unlike starvation, it is not reversed by feeding alone.'],
  ['Increased growth hormone', 'GH promotes protein synthesis.'],
  ['Decreased food intake alone', 'He is eating near his usual amount; cachexia is not reversed by eating.']
 ], a:3,
 k:'Cancer cachexia: TNF-alpha, IL-1, IL-6 (and tumor factors) → ubiquitin-proteasome muscle breakdown, lipolysis, anorexia; not reversed by nutrition alone.'
},
{
 id:'hm55', s:'Heme & onc', d:'Pathology',
 q:'A 6-day-old boy born at home is brought in for bleeding from the umbilical stump and blood in his stool. His parents declined all newborn injections. He is exclusively breastfed. He appears well otherwise. There is no family history of bleeding disorders.',
 labs:[['Hemoglobin','12.4 g/dL'],['Platelets','280,000/μL'],['PT','48 s (high)'],['aPTT','70 s (high)'],['Fibrinogen','Normal'],['Factor VIII','Normal']],
 ask:'Which mechanism best explains his bleeding?',
 c:[
  ['Liver failure from biliary atresia', 'He is otherwise well, without jaundice.'],
  ['X-linked factor VIII deficiency', 'Factor VIII is normal, and PT would be normal in hemophilia.'],
  ['Von Willebrand disease', 'This prolongs bleeding time and sometimes aPTT, but not PT.'],
  ['Disseminated intravascular coagulation', 'Fibrinogen and platelets are normal, and he is well.'],
  ['Lack of gamma-carboxylation of factors II, VII, IX and X because the newborn has very little vitamin K', 'Correct. Vitamin K deficiency bleeding of the newborn: little vitamin K crosses the placenta, breast milk is low in it, and the newborn gut is sterile (no bacterial vitamin K). Without vitamin K, factors II, VII, IX, X and proteins C and S cannot be gamma-carboxylated. PT and aPTT are prolonged; platelets are normal. Prevented by vitamin K at birth.'],
  ['Immune destruction of platelets from maternal antibodies', 'Platelets are normal.']
 ], a:4,
 k:'Vitamin K deficiency bleeding (newborn): low placental transfer, low breast milk content, sterile gut → ↓factors II, VII, IX, X, C, S; ↑PT and aPTT, normal platelets. Prevent with vitamin K at birth.'
},
{
 id:'hm56', s:'Heme & onc', d:'Pharmacology',
 q:'A 24-year-old man with a testicular germ cell tumor receives a chemotherapy regimen including a drug derived from a plant (podophyllotoxin). In the laboratory, the drug traps an enzyme on DNA after the enzyme has cut both strands, so the breaks cannot be resealed. Cells are arrested in late S and G2 phases. Years later, survivors treated with this drug have an increased rate of a certain blood cancer with rearrangements of the 11q23 region.',
 ask:'Which enzyme is targeted by this drug?',
 c:[
  ['Topoisomerase I', 'Irinotecan and topotecan inhibit topoisomerase I.'],
  ['Ribonucleotide reductase', 'Hydroxyurea inhibits ribonucleotide reductase.'],
  ['DNA polymerase', 'Cytarabine inhibits DNA polymerase.'],
  ['Thymidylate synthase', '5-FU inhibits thymidylate synthase.'],
  ['Tubulin polymerization', 'Vinca alkaloids inhibit tubulin polymerization.'],
  ['Topoisomerase II', 'Correct. Etoposide (and teniposide) inhibit topoisomerase II, stabilizing the cleaved DNA complex and causing double-strand breaks; they act in late S and G2. Uses: testicular cancer, small cell lung cancer, lymphomas. Toxicities: myelosuppression, alopecia, and secondary AML with 11q23 (KMT2A) rearrangements.']
 ], a:5,
 k:'Etoposide/teniposide: topoisomerase II inhibitors (late S/G2); testicular, small cell lung cancer; myelosuppression, secondary AML (11q23). Irinotecan/topotecan: topoisomerase I.'
},
{
 id:'hm57', s:'Heme & onc', d:'Pathology',
 q:'A 4-year-old girl has fatigue, pallor, bone pain and easy bruising for 3 weeks. She has swollen lymph nodes and a large liver and spleen. Blood count shows anemia and thrombocytopenia with many large immature cells. Bone marrow shows more than 90% blasts with scant cytoplasm. Flow cytometry shows the blasts are positive for TdT, CD10 and CD19. Cytogenetics shows a translocation t(12;21).',
 labs:[['Hemoglobin','6.8 g/dL'],['Platelets','22,000/μL'],['White cells','38,000/μL (80% blasts)'],['Uric acid','8.9 mg/dL'],['LDH','1,200 U/L']],
 ask:'Which statement best describes this disease?',
 c:[
  ['Chronic lymphocytic leukemia', 'CLL affects older adults with mature CD5+ B cells.'],
  ['T-cell ALL with a mediastinal mass', 'T-ALL occurs in adolescents and is CD3+, not CD19+.'],
  ['Precursor B-cell acute lymphoblastic leukemia, the most common childhood cancer, with a favorable prognosis linked to t(12;21)', 'Correct. ALL is the most common cancer in children (peak ages 2–5), more common in Down syndrome. B-ALL blasts are TdT+, CD10+, CD19+. Good prognosis: t(12;21) (ETV6-RUNX1) and hyperdiploidy; poor: t(9;22) Philadelphia. CNS and testes are sanctuary sites needing intrathecal therapy. Tumor lysis can raise uric acid.'],
  ['Burkitt lymphoma', 'Burkitt cells are TdT-negative with t(8;14).'],
  ['Acute myeloid leukemia with Auer rods', 'AML blasts are myeloperoxidase-positive and TdT-negative.'],
  ['Chronic myeloid leukemia', 'CML has t(9;22) and mature myeloid cells.']
 ], a:2,
 k:'B-ALL: children 2–5, TdT+, CD10+, CD19+; good prognosis t(12;21), hyperdiploidy; poor t(9;22). Associated with Down syndrome. CNS/testes sanctuary sites.'
},
{
 id:'hm58', s:'Heme & onc', d:'Immunology',
 q:'A 38-year-old man with AML receives an allogeneic stem cell transplant from his HLA-matched sister. Three weeks later he develops an itchy red rash on his palms, soles and ears, profuse watery diarrhea and jaundice. Skin biopsy shows dying keratinocytes in the basal layer with lymphocytes next to them. His blood counts are recovering.',
 labs:[['Total bilirubin','4.6 mg/dL'],['Alkaline phosphatase','380 U/L'],['ALT','90 U/L'],['Stool volume','2.5 L/day'],['Stool C difficile','Negative'],['Chimerism','Mostly donor']],
 ask:'Which cells are causing this reaction?',
 c:[
  ['Donor T cells that recognize the recipient\'s tissues as foreign', 'Correct. Graft-versus-host disease occurs when immunocompetent donor T cells (in stem cell, bone marrow, or nonirradiated blood products) attack host tissues: skin (rash on palms, soles), gut (diarrhea) and liver (cholestasis). Even HLA-matched siblings differ in minor histocompatibility antigens. Treat with steroids; prevent with immunosuppression and irradiated blood products for at-risk patients.'],
  ['Donor B cells making antibodies against recipient red cells', 'This can cause hemolysis but not this pattern.'],
  ['Recipient T cells attacking the donor marrow', 'This would cause graft rejection with falling counts.'],
  ['Preformed recipient antibodies against donor HLA', 'This causes hyperacute rejection of solid organs.'],
  ['Drug reaction to chemotherapy', 'This would not explain the biopsy findings in three organs.'],
  ['Cytomegalovirus infection of the gut and liver', 'CMV can cause diarrhea and hepatitis, but the skin biopsy and timing fit GVHD.']
 ], a:0,
 k:'GVHD: donor T cells attack host (skin rash on palms/soles, diarrhea, cholestatic liver injury); after allogeneic stem cell transplant or non-irradiated blood. Graft-versus-tumor effect is beneficial.'
},
{
 id:'hm59', s:'Heme & onc', d:'Pathology',
 q:'A 40-year-old woman has bleeding gums, fever and fatigue for 2 weeks. She has bruises and petechiae. Peripheral smear shows many abnormal promyelocytes with heavy granules and several cells containing bundles of needle-like red rods. Bone marrow confirms a myeloid leukemia, and testing shows t(15;17). Her coagulation tests are abnormal.',
 labs:[['White cells','3,200/μL'],['Hemoglobin','8.0 g/dL'],['Platelets','18,000/μL'],['PT','19 s'],['Fibrinogen','90 mg/dL'],['D-dimer','Very high'],['Myeloperoxidase stain','Strongly positive']],
 ask:'Which treatment targets the molecular defect in this disease?',
 c:[
  ['Rituximab, which targets CD20', 'Rituximab treats B-cell lymphomas.'],
  ['Hydroxyurea alone', 'Hydroxyurea lowers counts but does not target PML-RARA.'],
  ['Imatinib, which blocks BCR-ABL tyrosine kinase', 'Imatinib treats CML with t(9;22).'],
  ['Intrathecal methotrexate', 'This treats CNS involvement in ALL.'],
  ['All-trans retinoic acid (with arsenic trioxide), which helps the abnormal promyelocytes mature', 'Correct. Acute promyelocytic leukemia (AML M3) has t(15;17), creating the PML-RARA fusion that blocks differentiation at the promyelocyte stage. Cells contain many Auer rods (faggot cells) and release procoagulants, causing DIC. ATRA and arsenic trioxide drive differentiation and cure most patients. Watch for differentiation syndrome.'],
  ['Bortezomib, a proteasome inhibitor', 'Bortezomib treats multiple myeloma.']
 ], a:4,
 k:'APL (AML M3): t(15;17) PML-RARA, Auer rods, DIC. Treat ATRA + arsenic trioxide (differentiation); risk of differentiation syndrome. MPO-positive blasts in AML.'
},
{
 id:'hm60', s:'Heme & onc', d:'Biochemistry',
 q:'A 16-year-old boy with osteosarcoma receives a high-dose intravenous infusion of a folate antagonist. Twenty-four hours after the infusion begins, he receives a second drug, a reduced form of folate, every 6 hours. Blood levels of the first drug are checked daily, and he is given intravenous fluids with bicarbonate to keep his urine alkaline.',
 labs:[['Creatinine','0.8 mg/dL'],['Urine pH','7.8'],['White cells (day 7)','4,200/μL'],['ALT','60 U/L']],
 ask:'Why does the second drug protect normal cells without simply canceling the effect of the first?',
 c:[
  ['It blocks methotrexate uptake into tumor cells', 'This is not how leucovorin works.'],
  ['It is folinic acid, which supplies reduced folate downstream of dihydrofolate reductase, rescuing normal cells that take it up after the tumor has been exposed', 'Correct. Methotrexate inhibits dihydrofolate reductase, blocking production of tetrahydrofolate needed for purine and thymidine synthesis. Leucovorin (folinic acid) is already reduced, so it bypasses DHFR and restores folate in normal cells (marrow, gut) when given after a set exposure time. Alkaline urine and hydration prevent methotrexate crystal nephropathy. Glucarpidase can break down methotrexate in kidney failure.'],
  ['It is mesna, which binds toxic metabolites in the bladder', 'Mesna protects against cyclophosphamide hemorrhagic cystitis.'],
  ['It inhibits thymidylate synthase', 'This is 5-FU, and it would add toxicity.'],
  ['It is dexrazoxane, which chelates iron in the heart', 'Dexrazoxane protects against anthracycline cardiotoxicity.'],
  ['It is folic acid, which must be reduced by DHFR', 'Folic acid needs DHFR, which is blocked.']
 ], a:1,
 k:'Methotrexate: DHFR inhibitor. Leucovorin (folinic acid) rescue bypasses DHFR in normal cells; alkalinize urine and hydrate. Glucarpidase cleaves MTX in renal failure. Leucovorin enhances 5-FU.'
},
{
 id:'hm61', s:'Heme & onc', d:'Physiology',
 q:'In a coagulation laboratory, plasma from four patients is tested. Patient 1 lacks factor VII: the prothrombin time is long but the activated partial thromboplastin time is normal. Patient 2 lacks factor IX: aPTT is long and PT is normal. Patient 3 lacks factor X: both are long. Patient 4 lacks factor XII: aPTT is very long, but the patient has never had abnormal bleeding.',
 ex:[{t:'table',title:'Coagulation results',head:['Patient','Missing factor','PT','aPTT','Clinical bleeding'],rows:[['1','VII','Prolonged','Normal','Yes'],['2','IX','Normal','Prolonged','Yes'],['3','X','Prolonged','Prolonged','Yes'],['4','XII','Normal','Very prolonged','No']]}],
 ask:'Which statement best explains why patient 4 does not bleed?',
 c:[
  ['Factor XII deficiency is offset by a rise in factor VIII', 'This is not the mechanism.'],
  ['The aPTT result is a laboratory error', 'The test is correct; the factor is not needed in vivo.'],
  ['Factor XII is part of the common pathway', 'The common pathway is X, V, II and fibrinogen.'],
  ['In the body, clotting starts with tissue factor and factor VII, and thrombin then activates factor XI directly, so factor XII is not needed', 'Correct. The aPTT tests the intrinsic pathway (XII, XI, IX, VIII) and common pathway (X, V, II, fibrinogen); the PT tests the extrinsic (VII) and common pathways. In vivo, tissue factor–VIIa starts clotting, and thrombin feeds back to activate XI, V and VIII. So factor XII (and prekallikrein, HMWK) deficiency prolongs the aPTT without bleeding.'],
  ['Factor XII is required only for platelet plug formation', 'Platelet plugs depend on vWF and GpIb, not factor XII.'],
  ['Patient 4 has an inhibitor that blocks bleeding', 'Inhibitors cause bleeding.']
 ], a:3,
 k:'PT = extrinsic (VII) + common (X, V, II, I); aPTT = intrinsic (XII, XI, IX, VIII) + common. In vivo clotting starts with TF–VIIa; XII deficiency prolongs aPTT without bleeding.'
},
{
 id:'hm62', s:'Heme & onc', d:'Pathology',
 q:'A 52-year-old man from southern Japan has a skin rash, enlarged lymph nodes and a high calcium level. His spleen is enlarged. Peripheral smear shows lymphocytes with markedly lobulated nuclei that look like flower petals. Flow cytometry shows the abnormal cells are CD4+ and CD25+. He received multiple blood transfusions as a child, and his mother was from the same area.',
 labs:[['White cells','62,000/μL'],['Calcium','13.2 mg/dL'],['LDH','860 U/L'],['PTH','Low'],['HTLV-1 antibody','Positive']],
 ask:'Which statement best describes this disease?',
 c:[
  ['Multiple myeloma', 'Myeloma involves plasma cells.'],
  ['Mycosis fungoides', 'Mycosis fungoides is a CD4 skin lymphoma with cerebriform (Sézary) cells but is not linked to HTLV-1.'],
  ['Adult T-cell leukemia/lymphoma caused by a retrovirus whose Tax protein drives T-cell proliferation', 'Correct. HTLV-1 (endemic in Japan, the Caribbean, West Africa) is spread by breastfeeding, blood and sex. Its Tax protein activates host genes (IL-2, IL-2R) and inactivates p53. Adult T-cell leukemia/lymphoma features CD4+ "flower cells," skin lesions, lymphadenopathy, lytic bone lesions and hypercalcemia (PTHrP, RANKL). HTLV-1 also causes tropical spastic paraparesis.'],
  ['Hairy cell leukemia', 'Hairy cell leukemia is a B-cell neoplasm (CD11c, TRAP+) with marrow fibrosis.'],
  ['Burkitt lymphoma', 'Burkitt is a B-cell lymphoma with t(8;14).'],
  ['Chronic lymphocytic leukemia', 'CLL cells are CD5+ B cells with smudge cells.']
 ], a:2,
 k:'Adult T-cell leukemia/lymphoma: HTLV-1 (Japan, Caribbean), Tax protein; CD4+ CD25+ "flower cells," skin lesions, lymphadenopathy, hypercalcemia, lytic bone lesions. HTLV-1 also causes tropical spastic paraparesis.'
},
{
 id:'im35', s:'Immunology', d:'Immunology',
 q:'A 6-year-old girl has had several serious bacterial infections: pneumonia from Streptococcus pneumoniae twice, meningitis from Haemophilus influenzae, and sepsis from Neisseria meningitidis. She also has a form of glomerulonephritis with immune complex deposits. Her antibody levels and white cell counts are normal. Complement testing shows very low CH50 and AH50.',
 labs:[['IgG','Normal'],['C3','Undetectable'],['C4','Normal'],['CH50','Very low'],['AH50','Very low'],['Neutrophil count','Normal']],
 ask:'Which functions are lost because of her deficiency?',
 c:[
  ['Neutrophil oxidative killing', 'This is chronic granulomatous disease.'],
  ['Opsonization of encapsulated bacteria and clearance of immune complexes, along with membrane attack complex formation', 'Correct. C3 is the meeting point of all complement pathways. Its cleavage product C3b opsonizes bacteria and helps clear immune complexes; without it, C5–C9 (MAC) cannot form. C3 deficiency causes severe, recurrent pyogenic infections (encapsulated organisms) and immune complex diseases such as glomerulonephritis.'],
  ['Only membrane attack complex formation, causing isolated Neisseria infections', 'Terminal (C5–C9) deficiencies cause only Neisseria infections.'],
  ['Protection of red cells from complement lysis', 'This is DAF/CD59 deficiency in PNH.'],
  ['Antibody production', 'Antibody levels are normal.'],
  ['Control of C1 activation, causing angioedema', 'This is C1 esterase inhibitor deficiency.']
 ], a:1,
 k:'C3 deficiency: loss of C3b opsonization and immune complex clearance + no MAC → severe recurrent pyogenic infections (encapsulated bacteria) and immune complex GN. Low CH50 and AH50.'
},
{
 id:'im36', s:'Immunology', d:'Immunology',
 q:'A researcher studies the complement system in serum from healthy donors. When sheep red cells coated with antibody are added, complement is activated starting with C1q binding. When bacterial cell walls (lipopolysaccharide) are added without antibody, complement is activated without using C1, C2 or C4; it requires factor B, factor D and properdin. When yeast mannan is added, a third pathway begins with a lectin binding sugar residues.',
 ask:'Which statement best compares the classical and alternative pathways?',
 c:[
  ['The classical pathway requires factor B', 'Factor B is part of the alternative pathway.'],
  ['The alternative pathway produces a different membrane attack complex', 'All pathways form the same C5b-9 MAC.'],
  ['Both pathways require antibody binding to start', 'The alternative pathway does not require antibody.'],
  ['The classical pathway is triggered by IgM or IgG bound to antigen; the alternative pathway is triggered directly by microbial surfaces and spontaneous C3 hydrolysis', 'Correct. Classical: antigen–antibody complexes (IgM, IgG) activate C1, which cleaves C4 and C2 (C3 convertase C4b2a). Alternative: spontaneous C3 hydrolysis plus microbial surfaces, factor B and D (C3 convertase C3bBb, stabilized by properdin). Lectin: mannose-binding lectin binds microbial sugars and uses MASPs to cleave C4 and C2. All converge on C3.'],
  ['The classical pathway is triggered by mannose-binding lectin', 'MBL triggers the lectin pathway.'],
  ['The alternative pathway uses C1q, C2 and C4', 'These are classical pathway components.']
 ], a:3,
 k:'Complement: classical (IgM/IgG + C1 → C4b2a), alternative (spontaneous C3, microbial surfaces, factor B/D, properdin → C3bBb), lectin (MBL → C4b2a). All converge on C3 → C5 → MAC.'
},
{
 id:'im37', s:'Immunology', d:'Immunology',
 q:'A 26-year-old man had his spleen removed after a car crash 3 years ago. He did not receive any vaccines afterward. He now has fever and chills that began 12 hours ago and has rapidly become confused with low blood pressure and a purple rash. Blood culture grows gram-positive lancet-shaped diplococci. Peripheral smear shows red cells containing small, round, dark purple nuclear remnants.',
 labs:[['White cells','24,000/μL'],['Platelets','42,000/μL'],['Lactate','6.0 mmol/L'],['Smear','Howell-Jolly bodies, target cells']],
 ask:'Why is he especially vulnerable to this infection?',
 c:[
  ['The spleen is the only site of antibody class switching', 'Class switching occurs in all secondary lymphoid organs.'],
  ['The spleen is the main source of neutrophils', 'Neutrophils come from bone marrow.'],
  ['The spleen is needed for T-cell maturation', 'T cells mature in the thymus.'],
  ['The spleen makes complement proteins', 'Complement is mostly made by the liver.'],
  ['The spleen produces lysozyme in secretions', 'Lysozyme is in tears and saliva.'],
  ['The spleen removes opsonized encapsulated bacteria and is a major site of IgM production against capsules', 'Correct. The spleen filters blood, clears bacteria coated with C3b and antibody, and its marginal zone B cells make IgM against polysaccharide capsules. After splenectomy, patients risk overwhelming sepsis from encapsulated organisms (S pneumoniae, H influenzae type b, N meningitidis, Salmonella). Howell-Jolly bodies show loss of splenic filtering. Vaccinate and give urgent antibiotics for fever.']
 ], a:5,
 k:'Asplenia: loss of filtering of opsonized encapsulated bacteria and marginal zone IgM → overwhelming sepsis (S pneumoniae, Hib, N meningitidis, Salmonella). Howell-Jolly bodies, target cells. Vaccinate.'
},
{
 id:'im38', s:'Immunology', d:'Immunology',
 q:'In an immunology experiment, an IgG antibody against a bacterial toxin is digested with papain, producing three fragments. Two identical fragments still bind the toxin but cannot activate complement or bind phagocyte receptors. The third fragment does not bind the toxin but binds C1q and receptors on macrophages and crosses the placenta when injected into pregnant animals.',
 ask:'Which statement best describes the third fragment?',
 c:[
  ['It is the J chain that links IgM pentamers', 'IgG has no J chain.'],
  ['It contains only light chains', 'Light chains are part of Fab.'],
  ['It is the secretory component that protects IgA', 'Secretory component is attached to IgA.'],
  ['It is a Fab fragment containing the variable regions', 'Fab binds antigen.'],
  ['It is the Fc fragment, made of the constant regions of the heavy chains, which determines effector functions', 'Correct. Papain cleaves IgG into two Fab fragments (light chain + VH and CH1; antigen binding, with the hypervariable regions forming the paratope) and one Fc fragment (CH2 and CH3 of both heavy chains). Fc binds complement (C1q), Fc receptors on phagocytes and NK cells (opsonization, ADCC), FcRn (placental transfer) and determines isotype.'],
  ['It contains the hypervariable regions that bind antigen', 'Hypervariable regions are in Fab.']
 ], a:4,
 k:'Antibody: Fab (light chain + VH/CH1; antigen binding, idiotype) and Fc (CH2/CH3 heavy chains; complement, Fc receptors, placental transfer, isotype). Papain → 2 Fab + Fc.'
},
{
 id:'im39', s:'Immunology', d:'Biochemistry',
 q:'A 44-year-old woman with lupus nephritis is started on an immunosuppressant that is a prodrug converted to an acid that reversibly inhibits inosine monophosphate dehydrogenase. Her physician explains that lymphocytes are especially affected because, unlike most other cells, they depend heavily on one route to make guanine nucleotides. Several weeks later she has diarrhea and a mild drop in white cells.',
 labs:[['White cells','3,400/μL'],['Creatinine','1.1 mg/dL'],['Urine protein','Improved'],['Pregnancy test','Negative']],
 ask:'Why are lymphocytes more affected than other cells?',
 c:[
  ['Lymphocytes rely on the de novo purine synthesis pathway rather than the salvage pathway for guanine nucleotides', 'Correct. Mycophenolate mofetil inhibits IMP dehydrogenase, which converts IMP to xanthosine monophosphate on the way to GMP. Lymphocytes depend on de novo purine synthesis, so their proliferation is blocked. Side effects: GI upset, marrow suppression, infections (CMV), teratogenicity (pregnancy test and contraception required). It is used for transplant rejection and lupus nephritis.'],
  ['Lymphocytes depend on dihydrofolate reductase', 'This is the target of methotrexate.'],
  ['Lymphocytes depend on thymidylate synthase', 'This is the target of 5-FU.'],
  ['Lymphocytes rely on calcineurin for nucleotide synthesis', 'Calcineurin regulates IL-2 transcription.'],
  ['Lymphocytes lack the de novo pathway and use only salvage', 'The reverse is true.'],
  ['Lymphocytes lack purine nucleoside phosphorylase', 'PNP deficiency causes a T-cell immunodeficiency, but that is not how the drug acts.']
 ], a:0,
 k:'Mycophenolate: inhibits IMP dehydrogenase (↓GMP) → lymphocytes depend on de novo purine synthesis. Adverse: GI upset, myelosuppression, CMV, teratogen. Used for transplant, lupus nephritis.'
},
{
 id:'mu45', s:'Multisystem', d:'Microbiology',
 q:'A 32-year-old woman returns from a trip to Puerto Rico with high fever, severe headache, pain behind the eyes, and bone and muscle pain so intense that she can barely move. On day 5 her fever breaks, but she develops abdominal pain, vomiting and bleeding gums. Her blood pressure is low and her abdomen shows fluid. She had a similar but milder illness 2 years ago after a trip to Thailand.',
 labs:[['Platelets','28,000/μL'],['Hematocrit','52% (baseline 40%)'],['White cells','2,400/μL'],['AST','280 U/L'],['Albumin','2.6 g/dL'],['Tourniquet test','Positive']],
 ask:'Which mechanism best explains the severity of this second infection?',
 c:[
  ['Reactivation of a latent virus in the liver', 'Dengue does not become latent.'],
  ['A bacterial superinfection', 'The pattern fits severe dengue.'],
  ['Autoimmune destruction of platelets alone', 'This does not explain plasma leakage.'],
  ['Toxin produced by the mosquito', 'Mosquitoes transmit the virus; they do not produce a toxin.'],
  ['Non-neutralizing antibodies from the earlier infection with a different serotype enhance viral entry into monocytes (antibody-dependent enhancement)', 'Correct. Dengue virus (flavivirus, Aedes mosquitoes) has 4 serotypes. A second infection with a different serotype can cause severe dengue: antibodies bind but do not neutralize, aiding entry into Fc receptor–bearing cells. Cytokines cause plasma leakage (high hematocrit, low albumin, effusions), thrombocytopenia and bleeding, often when fever ends. Supportive care with careful fluids; avoid NSAIDs.'],
  ['Lack of any immune memory from the first infection', 'Prior infection produced antibodies that worsened this one.']
 ], a:4,
 k:'Dengue: flavivirus, Aedes; fever, retro-orbital pain, severe myalgia ("breakbone"); severe dengue with second serotype (antibody-dependent enhancement) → plasma leak (↑Hct), thrombocytopenia, bleeding. Avoid NSAIDs.'
},
{
 id:'mu46', s:'Multisystem', d:'Genetics',
 q:'A 7-year-old boy has seizures that began as infantile spasms. He has learning difficulties. Examination shows several white, leaf-shaped patches on his trunk and small red-brown papules across his nose and cheeks. A rough, thickened skin patch is on his lower back. Brain MRI shows calcified nodules along the ventricles and cortical tubers. Echocardiogram in infancy showed cardiac masses that have since shrunk. Kidney ultrasound shows several fat-containing tumors.',
 ask:'Which mechanism best explains the tumors in many organs?',
 c:[
  ['Loss of VHL, which stabilizes HIF', 'This is von Hippel-Lindau disease.'],
  ['Loss of hamartin or tuberin function, which leads to unchecked mTOR signaling and cell growth', 'Correct. Tuberous sclerosis is autosomal dominant (TSC1 hamartin, TSC2 tuberin), with variable expression. The TSC1/2 complex normally inhibits mTOR through Rheb. Loss causes hamartomas: cortical tubers, subependymal nodules and giant cell astrocytoma, cardiac rhabdomyomas, renal angiomyolipomas, facial angiofibromas, ash-leaf spots, shagreen patches and seizures. mTOR inhibitors (everolimus, sirolimus) shrink lesions.'],
  ['Activating GNAQ mutation in a facial nerve distribution', 'This is Sturge-Weber syndrome.'],
  ['Loss of a DNA repair gene', 'TSC genes regulate growth signaling.'],
  ['Loss of neurofibromin, which increases Ras activity', 'This is neurofibromatosis type 1.'],
  ['Loss of merlin, a cytoskeletal protein', 'This is neurofibromatosis type 2.']
 ], a:1,
 k:'Tuberous sclerosis (TSC1 hamartin/TSC2 tuberin, AD): ↑mTOR → cortical tubers, SEGA, cardiac rhabdomyoma, renal angiomyolipoma, facial angiofibromas, ash-leaf spots, shagreen patch, seizures. Treat mTOR inhibitors.'
},
{
 id:'mu47', s:'Multisystem', d:'Pathology',
 q:'A 38-year-old African American woman has a dry cough, mild shortness of breath and fatigue for 4 months. She also has blurred vision with eye pain and redness, and raised purple plaques on her nose and cheeks. Chest radiograph shows enlarged lymph nodes at both lung hila and reticular opacities. Transbronchial biopsy shows tight clusters of epithelioid macrophages and multinucleated giant cells without central necrosis. Fungal and mycobacterial stains are negative.',
 labs:[['Calcium','11.2 mg/dL'],['PTH','Low'],['1,25-dihydroxyvitamin D','High'],['ACE level','High'],['24-h urine calcium','High']],
 ask:'Which mechanism best explains her high calcium?',
 c:[
  ['Excess PTH from a parathyroid adenoma', 'PTH is low.'],
  ['PTH-related peptide from a lung cancer', 'PTHrP would lower calcitriol.'],
  ['Vitamin D intoxication from supplements', 'This would raise 25-hydroxyvitamin D, not mainly calcitriol from granulomas.'],
  ['Macrophages in the granulomas express 1-alpha-hydroxylase and convert vitamin D to its active form without normal feedback', 'Correct. Sarcoidosis is a multisystem disease with noncaseating granulomas (CD4 Th1), most often in lungs and hilar nodes, skin (lupus pernio, erythema nodosum), eyes (uveitis), heart and nerves. Granuloma macrophages make calcitriol, increasing gut calcium absorption and suppressing PTH. ACE is often high. Treat with corticosteroids.'],
  ['Lytic bone lesions from metastases', 'No malignancy is described.'],
  ['Increased renal calcium reabsorption from thiazides', 'She takes no thiazides, and urine calcium is high.']
 ], a:3,
 k:'Sarcoidosis: noncaseating granulomas (lungs/hilar nodes, skin, eyes, heart); ↑ACE; hypercalcemia from macrophage 1-alpha-hydroxylase (↑calcitriol, ↓PTH). Steroids.'
},
{
 id:'mu48', s:'Multisystem', d:'Microbiology',
 q:'A 26-year-old woman had a mild illness with low fever, a fine itchy rash, joint pain and red eyes without discharge while living in Brazil during her first trimester of pregnancy. Her baby is born with a very small head, a sloping forehead and overlapping skull bones. Brain imaging shows calcifications at the gray-white junction and thin cortex. The baby also has stiff joints and eye abnormalities.',
 labs:[['Infant head circumference','<3rd percentile'],['Infant IgM (flavivirus panel)','Positive for one virus'],['Maternal toxoplasma IgM','Negative'],['Infant CMV PCR','Negative']],
 ask:'Which organism most likely caused the infant\'s findings?',
 c:[
  ['Dengue virus', 'Dengue does not cause congenital microcephaly.'],
  ['Rubella virus', 'Rubella causes cataracts, deafness and PDA.'],
  ['Treponema pallidum', 'Congenital syphilis causes rash, snuffles and bone changes.'],
  ['Cytomegalovirus', 'CMV causes periventricular calcifications and hearing loss; PCR is negative.'],
  ['Toxoplasma gondii', 'Toxoplasma causes diffuse calcifications, hydrocephalus and chorioretinitis; IgM is negative.'],
  ['Zika virus, a flavivirus spread by Aedes mosquitoes and sexual contact that infects neural progenitor cells', 'Correct. Zika virus causes a mild illness in adults (rash, conjunctivitis, arthralgia) but congenital Zika syndrome when acquired in pregnancy: severe microcephaly, subcortical calcifications, eye damage and joint contractures. It infects neural progenitor cells. It is spread by Aedes mosquitoes, sex and from mother to fetus. It is also linked to Guillain-Barré syndrome.']
 ], a:5,
 k:'Zika: flavivirus (Aedes, sexual, vertical); mild adult illness; congenital Zika syndrome: severe microcephaly, subcortical calcifications, eye damage, contractures; Guillain-Barré association.'
},
{
 id:'mu49', s:'Multisystem', d:'Physiology',
 q:'An 84-year-old woman comes for a check-up. She has lost 5 kg over the past year without trying, feels exhausted, walks slowly, and her grip strength is weak. She rarely leaves the house. She takes several medicines. Her physician notes she is at high risk for falls and hospitalization. She asks which changes in her body are a normal part of aging.',
 ask:'Which change is a normal part of aging?',
 c:[
  ['Increased hepatic drug clearance', 'Drug clearance generally decreases.'],
  ['An increase in total body water', 'Total body water decreases with age.'],
  ['A gradual decline in glomerular filtration rate, lung elasticity and muscle mass', 'Correct. Normal aging includes decreased GFR (often with stable creatinine because of less muscle), reduced lung elastic recoil (higher residual volume), loss of muscle mass (sarcopenia), lower bone mass, decreased thirst, slower drug clearance, and reduced sleep efficiency. Frailty (weight loss, exhaustion, slow walking, weakness, low activity) is a syndrome of reduced reserve and is not inevitable.'],
  ['A rise in lean body mass', 'Lean mass decreases and fat increases.'],
  ['Depression is an expected part of aging', 'Depression is common but not normal and should be treated.'],
  ['Severe memory loss that impairs daily activities', 'This suggests dementia, not normal aging.']
 ], a:2,
 k:'Normal aging: ↓GFR, ↓lung elastic recoil (↑RV), sarcopenia, ↓bone mass, ↓total body water, ↓drug clearance, ↓thirst. Dementia and depression are not normal. Frailty: weight loss, exhaustion, slowness, weakness, low activity.'
},
{
 id:'mu50', s:'Multisystem', d:'Biochemistry',
 q:'A 35-year-old woman from a remote mountain region with no access to iodized salt has a large, smooth swelling in the front of her neck. Her 2-year-old son has coarse facial features, a large tongue, an umbilical hernia, hearing loss and delayed development. She had no prenatal care. Her son was not screened at birth.',
 labs:[['Mother TSH','12 mU/L (high)'],['Mother free T4','0.7 ng/dL (low)'],['Mother anti-TPO','Negative'],['Child TSH','85 mU/L'],['Child free T4','Very low'],['Urine iodine (mother)','Very low']],
 ask:'Which mechanism best explains the mother\'s goiter?',
 c:[
  ['Low iodine reduces thyroid hormone synthesis, so TSH rises and stimulates thyroid growth', 'Correct. Iodine is needed to make T3 and T4 (iodination of thyroglobulin by thyroid peroxidase). Deficiency lowers thyroid hormone, raising TSH, which causes thyroid enlargement (endemic goiter). Deficiency in pregnancy causes congenital hypothyroidism (formerly cretinism): intellectual disability, deafness, short stature, macroglossia, umbilical hernia. Prevention: iodized salt.'],
  ['A TSH-secreting pituitary tumor', 'T4 would be high.'],
  ['TSH receptor–stimulating antibodies', 'This is Graves disease with high hormone levels.'],
  ['Autoimmune destruction of the thyroid', 'Anti-TPO is negative.'],
  ['Thyroid cancer', 'A smooth diffuse goiter with low T4 and iodine deficiency fits endemic goiter.'],
  ['Excess iodine blocking hormone release', 'Her iodine is low.']
 ], a:0,
 k:'Iodine deficiency: ↓T3/T4 → ↑TSH → goiter. In pregnancy → congenital hypothyroidism (intellectual disability, deafness, macroglossia, umbilical hernia). Prevent with iodized salt.'
},
{
 id:'ms48', s:'Musculoskeletal', d:'Anatomy',
 q:'A 30-year-old man is in a head-on car crash and his knee strikes the dashboard. He has severe hip pain. His right leg is shortened, flexed, adducted and internally rotated. He cannot lift his foot or move his toes upward, and has numbness on the top of the foot and lateral leg. Hamstring strength is reduced. Radiographs show the femoral head behind the acetabulum.',
 ask:'Which nerve has most likely been injured, and why?',
 c:[
  ['The sciatic nerve, which lies directly behind the hip joint where the femoral head is displaced', 'Correct. Posterior hip dislocation (most common, from dashboard injury) causes a shortened, adducted, internally rotated limb and can injure the sciatic nerve (common fibular division is most vulnerable: foot drop, sensory loss on dorsum of foot). Prompt reduction also lowers the risk of avascular necrosis of the femoral head.'],
  ['The lateral femoral cutaneous nerve', 'This causes only thigh numbness.'],
  ['The tibial nerve at the knee', 'This causes loss of plantar flexion, not foot drop.'],
  ['The superior gluteal nerve', 'This causes a Trendelenburg gait.'],
  ['The femoral nerve, which runs in front of the hip', 'Femoral nerve injury causes weak knee extension.'],
  ['The obturator nerve, which crosses the medial thigh', 'Obturator injury weakens hip adduction.']
 ], a:0,
 k:'Posterior hip dislocation (dashboard): shortened, adducted, internally rotated leg; sciatic nerve injury (fibular part → foot drop). Anterior dislocation: abducted, externally rotated.'
},
{
 id:'ms49', s:'Musculoskeletal', d:'Pathology',
 q:'A 5-year-old boy has had 6 fractures from minor falls. His sclerae are blue-gray, his teeth are discolored and fragile, and he has mild hearing loss. His mother also had many fractures as a child and now wears hearing aids. Radiographs show thin bones with several healed fractures. A child protective services report was considered but the family history and exam suggested another cause.',
 labs:[['Calcium','9.6 mg/dL'],['Phosphate','4.8 mg/dL'],['Alkaline phosphatase','Normal for age'],['25-hydroxyvitamin D','34 ng/mL']],
 ask:'Which molecular defect best explains his condition?',
 c:[
  ['Defective osteoclast function', 'This causes osteopetrosis with dense bones.'],
  ['Vitamin D deficiency', 'Vitamin D is normal.'],
  ['A defect in fibrillin-1', 'This causes Marfan syndrome.'],
  ['A defect in type III collagen', 'This causes vascular Ehlers-Danlos syndrome.'],
  ['FGFR3 gain of function', 'This causes achondroplasia.'],
  ['A mutation in the gene for type I collagen (COL1A1 or COL1A2), often causing abnormal glycine substitutions in the triple helix', 'Correct. Osteogenesis imperfecta is usually autosomal dominant, with defective or reduced type I collagen. Features: multiple fractures with minor trauma, blue sclerae (thin collagen shows the choroid), dentinogenesis imperfecta, and hearing loss (abnormal middle ear bones). It can be mistaken for child abuse. Calcium, phosphate and ALP are normal.']
 ], a:5,
 k:'Osteogenesis imperfecta: type I collagen (COL1A1/2), AD; multiple fractures, blue sclerae, dentinogenesis imperfecta, hearing loss; normal labs; can mimic child abuse.'
},
{
 id:'ms50', s:'Musculoskeletal', d:'Histology',
 q:'A histology student examines three tissue sections. Section A from the knee joint surface has chondrocytes in a glassy matrix without visible fibers and no perichondrium on its free surface. Section B from the external ear has chondrocytes with many dark, branching fibers in the matrix. Section C from an intervertebral disc has rows of chondrocytes between thick bundles of fibers with no perichondrium.',
 ask:'Which statement correctly matches the cartilage type and its main collagen?',
 c:[
  ['All three contain mainly type I collagen', 'Type II is the main collagen in hyaline and elastic cartilage.'],
  ['A is fibrocartilage, B is hyaline cartilage, C is elastic cartilage', 'This mismatches the descriptions.'],
  ['B is fibrocartilage with type I collagen', 'The ear contains elastic cartilage.'],
  ['A is hyaline cartilage (type II collagen), B is elastic cartilage (type II collagen and elastin), C is fibrocartilage (type I and type II collagen)', 'Correct. Hyaline cartilage (joint surfaces, trachea, costal cartilage, growth plate) has type II collagen. Elastic cartilage (ear, epiglottis) adds elastic fibers. Fibrocartilage (intervertebral disc annulus, menisci, pubic symphysis) contains abundant type I collagen and lacks perichondrium. Cartilage is avascular and heals poorly.'],
  ['A is elastic cartilage with type III collagen', 'Type III collagen is in reticular fibers and blood vessels.'],
  ['C is hyaline cartilage with type IV collagen', 'Type IV collagen is in basement membranes.']
 ], a:3,
 k:'Cartilage: hyaline (type II; joints, trachea, growth plate), elastic (type II + elastin; ear, epiglottis), fibrocartilage (type I + II; discs, menisci, symphysis). Avascular.'
},
{
 id:'ms51', s:'Musculoskeletal', d:'Pathology',
 q:'A newborn boy has short arms and legs with a normal-length trunk, a large head with a prominent forehead, and a flat nasal bridge. His fingers are short and the hands have a "trident" shape. His parents are of average height, and his father is 46 years old. Radiographs show short, thick long bones with flared ends.',
 ask:'Which mechanism best explains this condition?',
 c:[
  ['Defective membranous ossification', 'Membranous ossification is normal.'],
  ['A loss-of-function mutation in FGFR3', 'The mutation is activating.'],
  ['Defective type I collagen', 'This causes osteogenesis imperfecta.'],
  ['Hypothyroidism', 'Congenital hypothyroidism causes proportionate growth failure.'],
  ['A gain-of-function mutation in fibroblast growth factor receptor 3 that inhibits chondrocyte proliferation in the growth plate', 'Correct. Achondroplasia is autosomal dominant with full penetrance, but most cases are new mutations, linked to older paternal age. Activating FGFR3 mutations inhibit endochondral ossification (long bones), while membranous ossification (skull) is normal, so the head is large. Intelligence and lifespan are usually normal.'],
  ['Growth hormone deficiency', 'GH deficiency causes proportionate short stature.']
 ], a:4,
 k:'Achondroplasia: FGFR3 gain of function (AD, mostly new mutations, older fathers) → ↓endochondral ossification; short limbs, normal trunk, macrocephaly, trident hands; normal intelligence.'
},
{
 id:'ms52', s:'Musculoskeletal', d:'Immunology',
 q:'A 28-year-old woman has joint pain in her hands and wrists, a red rash across her cheeks and nose that spares the folds, mouth ulcers and fatigue. Her urine shows protein and red cell casts. She has had two miscarriages. Several laboratory tests are shown.',
 labs:[['ANA','Positive 1:640, homogeneous'],['Anti-dsDNA','High'],['Anti-Smith','Positive'],['C3','Low'],['C4','Low'],['Antiphospholipid antibodies','Positive'],['Platelets','92,000/μL']],
 ask:'Which statement best links her laboratory results to disease activity?',
 c:[
  ['Antiphospholipid antibodies explain the kidney disease', 'They explain clotting and miscarriage.'],
  ['Rising anti-dsDNA and falling complement levels reflect immune complex activity, especially lupus nephritis', 'Correct. SLE: ANA is sensitive; anti-dsDNA and anti-Smith are specific. Anti-dsDNA levels and low C3/C4 (complement consumed by immune complexes) track disease activity and nephritis. Anti-histone suggests drug-induced lupus. Antiphospholipid antibodies cause clotting and pregnancy loss. Anti-Ro (SSA) can cause neonatal heart block.'],
  ['Anti-Smith levels rise with each flare', 'Anti-Smith is specific but does not track activity.'],
  ['Low complement shows a complement deficiency only', 'Low C3 and C4 here reflect consumption.'],
  ['ANA titer best tracks disease activity', 'ANA is sensitive but not used to monitor activity.'],
  ['Anti-histone antibodies are expected in her case', 'These suggest drug-induced lupus.']
 ], a:1,
 k:'SLE labs: ANA (sensitive), anti-dsDNA and anti-Smith (specific); anti-dsDNA and low C3/C4 track activity/nephritis. Anti-histone = drug-induced. Antiphospholipid = clots, miscarriage. Anti-Ro = neonatal heart block.'
},
{
 id:'ms53', s:'Musculoskeletal', d:'Anatomy',
 q:'An 81-year-old woman falls at home and cannot get up. Her left leg is shortened and externally rotated. Radiographs show a displaced fracture of the femoral neck inside the joint capsule. The orthopedic surgeon recommends replacing the femoral head rather than fixing the fracture with screws.',
 ask:'Why is replacement preferred over fixation for this fracture?',
 c:[
  ['The femoral artery is compressed by the fracture', 'The femoral artery is not usually injured.'],
  ['The obturator nerve is usually injured by the fracture', 'Nerve injury is not the reason.'],
  ['The main blood supply to the femoral head, the medial circumflex femoral artery, is often torn by a displaced intracapsular fracture, risking avascular necrosis', 'Correct. The femoral head is supplied mainly by retinacular branches of the medial circumflex femoral artery, which run along the femoral neck. Displaced intracapsular fractures disrupt them, causing avascular necrosis and nonunion, so older patients usually get arthroplasty. The artery of the ligamentum teres contributes little in adults.'],
  ['The fracture is outside the capsule and heals well', 'Intertrochanteric (extracapsular) fractures heal well; this fracture is intracapsular.'],
  ['The artery of the ligamentum teres is the main blood supply in adults', 'This artery is important in children but minor in adults.'],
  ['The lateral circumflex femoral artery mainly supplies the head', 'The medial circumflex is the main supply.']
 ], a:2,
 k:'Displaced femoral neck (intracapsular) fracture → disrupts medial circumflex femoral artery → AVN and nonunion; elderly get arthroplasty. Intertrochanteric fractures heal better.'
},
{
 id:'ms54', s:'Musculoskeletal', d:'Pathology',
 q:'A 9-year-old boy with sickle cell disease has fever and severe pain and swelling in his right lower leg for 5 days that is not improving with fluids and pain medicine as a pain crisis would. The area is warm and tender. MRI shows bone marrow edema and a fluid collection in the tibia. Bone biopsy culture grows a gram-negative rod that does not ferment lactose and produces hydrogen sulfide.',
 labs:[['White cells','22,000/μL'],['ESR','92 mm/h'],['CRP','140 mg/L'],['Hemoglobin','7.4 g/dL'],['Blood culture','Same organism']],
 ask:'Why are patients with sickle cell disease especially prone to infection with this organism?',
 c:[
  ['Sickle cells carry the bacteria into the bone', 'Bacteria are not carried inside red cells.'],
  ['They lack the ability to make IgG', 'Antibody production is normal.'],
  ['Hydroxyurea suppresses their immune system', 'This is not the main reason.'],
  ['They have excess neutrophils that harbor the bacteria', 'Neutrophil count is not the reason.'],
  ['Their red cells release iron that the bacteria use exclusively', 'This is not the main explanation.'],
  ['Functional asplenia and bone infarcts provide poor defense against encapsulated organisms and dead bone for the bacteria to seed', 'Correct. Staphylococcus aureus is the most common cause of osteomyelitis overall, but Salmonella is particularly common in sickle cell disease. Splenic autoinfarction impairs clearance of encapsulated bacteria, and bone infarcts and gut microinfarcts allow seeding. Other osteomyelitis associations: Pseudomonas (puncture through a sneaker, IV drug use), Pasteurella (cat/dog bites), Staph epidermidis (prosthetics).']
 ], a:5,
 k:'Osteomyelitis: S aureus most common; Salmonella in sickle cell (asplenia, bone infarcts); Pseudomonas (sneaker puncture, IVDU); Pasteurella (bites); S epidermidis (prosthetics). MRI best imaging.'
},
{
 id:'ms55', s:'Musculoskeletal', d:'Microbiology',
 q:'A 54-year-old man with diabetes cut his leg on a fence 2 days ago. He now has severe pain in the leg far out of proportion to the small red area, fever and confusion. The skin over the area is dusky with blisters, and there is crackling under the skin. His blood pressure is 82/50 mm Hg. CT shows gas tracking along the fascia. At surgery, the fascia is gray and easily separated from muscle ("dishwater" fluid), and cultures grow several organisms including anaerobes.',
 labs:[['White cells','28,000/μL'],['Sodium','128 mEq/L'],['Creatinine','2.4 mg/dL'],['Glucose','380 mg/dL'],['CRP','280 mg/L'],['Creatine kinase','2,900 U/L']],
 ask:'What is the most important treatment, and why?',
 c:[
  ['Intravenous antibiotics alone and reassess in 48 hours', 'Delaying surgery greatly increases mortality.'],
  ['Urgent surgical debridement of the dead fascia plus broad-spectrum antibiotics, because infection spreads rapidly along fascial planes with poor blood supply', 'Correct. Necrotizing fasciitis spreads along fascia, destroying it and thrombosing vessels, so antibiotics cannot reach well. Type I is polymicrobial (anaerobes, gram-negatives, especially in diabetes); type II is group A strep (± S aureus). Signs: pain out of proportion, rapid spread, bullae, crepitus, shock. Treat with emergency surgery and antibiotics such as vancomycin + piperacillin-tazobactam + clindamycin (blocks toxin production).'],
  ['Intravenous immunoglobulin alone', 'IVIG may be adjunctive in strep toxic shock but is not primary treatment.'],
  ['Incision and drainage of a superficial abscess', 'The infection is deep and spreading.'],
  ['Oral antibiotics and leg elevation', 'This is inadequate for a life-threatening infection.'],
  ['Hyperbaric oxygen therapy alone', 'This is not a substitute for surgery.']
 ], a:1,
 k:'Necrotizing fasciitis: pain out of proportion, rapid spread, bullae, crepitus, shock; type I polymicrobial (diabetes), type II group A strep. Emergency debridement + broad antibiotics (with clindamycin).'
},
{
 id:'ne59', s:'Neurology', d:'Genetics',
 q:'A 7-month-old girl cannot sit without support and has stopped kicking her legs. She was born at term after normal movement during pregnancy and was feeding well until 3 months. Exam shows profound symmetric proximal weakness of the limbs, absent deep tendon reflexes, fine fasciculations of the tongue and a bell-shaped chest with paradoxical breathing. She smiles, tracks faces and responds to sound; sensation appears normal. Creatine kinase is normal. Her parents are healthy and not related. Genetic testing shows homozygous deletion of exon 7 of a gene on chromosome 5q13, and she has two copies of a nearly identical neighboring gene.',
 ask:'Which statement best describes her disease and its treatment?',
 c:[
  ['Demyelination of peripheral nerves from PMP22 duplication', 'Charcot-Marie-Tooth presents later with sensory loss.'],
  ['Upper motor neuron degeneration with spasticity', 'She has lower motor neuron signs.'],
  ['Autosomal recessive loss of SMN1 causes degeneration of anterior horn motor neurons; therapies such as nusinersen (antisense oligonucleotide altering SMN2 splicing) or gene replacement increase SMN protein', 'Correct. Spinal muscular atrophy: AR SMN1 deletion (survival motor neuron); SMN2 copy number modifies severity (more copies, milder). Lower motor neuron loss causes hypotonia ("floppy baby"), areflexia, tongue fasciculations, normal cognition and sensation. Type 1 (Werdnig-Hoffmann) presents by 6 months. Nusinersen (intrathecal ASO promoting exon 7 inclusion in SMN2), risdiplam (oral SMN2 splicing modifier) and onasemnogene (AAV9 SMN1 gene therapy) have transformed outcomes. Newborn screening detects it.'],
  ['Autoantibodies at the neuromuscular junction', 'Infant botulism or myasthenia would show ptosis and fatigability.'],
  ['Dystrophin loss causing muscle fiber necrosis', 'CK would be very high; onset later.'],
  ['Trinucleotide repeat expansion with anticipation', 'Myotonic dystrophy; not this deletion.']
 ], a:2,
 k:'SMA: AR SMN1 deletion (SMN2 copies modify severity); anterior horn loss → hypotonia, areflexia, tongue fasciculations, normal cognition; nusinersen, risdiplam, gene therapy.'
},
{
 id:'ne60', s:'Neurology', d:'Physiology',
 q:'A 25-year-old woman spends a night in a sleep laboratory. Her EEG is recorded through the night. The technician identifies several stages: one with low-voltage, high-frequency waves and rapid eye movements with almost no muscle tone; one with sleep spindles and K complexes; and one with high-amplitude, slow waves. Her hypnogram shows that the slow-wave stage is most common early in the night and the stage with eye movements lengthens toward morning.',
 ex:[{t:'table',title:'EEG features by stage',head:['Stage','Main EEG feature','% of night'],rows:[['Awake, eyes closed','Alpha waves','<5'],['N1','Theta waves','5'],['N2','Sleep spindles, K complexes','45'],['N3','Delta waves','25'],['REM','Beta-like, sawtooth waves','25']]}],
 ask:'Which statement about these stages is correct?',
 c:[
  ['Dreaming, penile and clitoral tumescence and loss of skeletal muscle tone occur mainly in REM sleep, while sleepwalking and night terrors arise from N3', 'Correct. REM sleep: desynchronized beta-like EEG, rapid eye movements (PPRF), atonia, vivid dreams, variable pulse and BP, erections; it lengthens later in the night. N3 (slow-wave, delta): deepest sleep, when sleepwalking, night terrors and bedwetting occur; it decreases with age. N2 has the largest share. Benzodiazepines reduce N3 and REM.'],
  ['Sleepwalking occurs during REM sleep', 'Sleepwalking occurs during N3.'],
  ['N3 increases toward morning', 'N3 is most prominent early in the night.'],
  ['REM sleep shows high-amplitude delta waves', 'Delta waves define N3.'],
  ['N2 has the least time of all stages', 'N2 takes the largest share of sleep.'],
  ['Alpha waves mark deep sleep', 'Alpha waves occur when awake with eyes closed.']
 ], a:0,
 k:'Sleep EEG: awake (beta/alpha), N1 (theta), N2 (spindles, K complexes, most time), N3 (delta; sleepwalking, night terrors, enuresis), REM (beta-like, atonia, dreams, erections; ↑ toward morning).'
},
{
 id:'ne61', s:'Neurology', d:'Immunology',
 q:'A 36-year-old woman has severe vision loss in both eyes over a week, followed by weakness and numbness of both legs and loss of bladder control. Before that, she had 2 weeks of hiccups and nausea that would not stop. MRI shows a long spinal cord lesion spanning 5 vertebral segments and swelling of both optic nerves. The brain has few lesions. CSF shows neutrophils, and oligoclonal bands are absent.',
 labs:[['Aquaporin-4 IgG','Positive'],['MOG antibody','Negative'],['CSF white cells','60/μL (30% neutrophils)'],['Oligoclonal bands','Absent']],
 ask:'Which process best explains her disease?',
 c:[
  ['Antibodies against acetylcholine receptors', 'This is myasthenia gravis.'],
  ['T cells attacking oligodendrocyte myelin in multiple brain plaques', 'This describes MS; she has few brain lesions and no oligoclonal bands.'],
  ['Antibodies against ganglioside GQ1b', 'These cause Miller Fisher syndrome.'],
  ['Vitamin B12 deficiency causing dorsal column damage', 'This causes subacute combined degeneration without optic neuritis this severe.'],
  ['Antibodies against the aquaporin-4 water channel on astrocyte foot processes, causing complement-mediated astrocyte damage and secondary demyelination', 'Correct. Neuromyelitis optica spectrum disorder: anti-AQP4 IgG targets astrocytes, causing severe optic neuritis, longitudinally extensive transverse myelitis (≥3 segments) and area postrema syndrome (intractable hiccups, vomiting). CSF may have neutrophils and lacks oligoclonal bands. Treat attacks with steroids or plasma exchange; prevent with rituximab, eculizumab. Some MS drugs worsen NMO.'],
  ['JC virus infection of oligodendrocytes', 'This is PML.']
 ], a:4,
 k:'NMO: anti-aquaporin-4 IgG (astrocytes); optic neuritis, long transverse myelitis (≥3 segments), area postrema syndrome (hiccups, vomiting); no oligoclonal bands. Treat steroids/plasma exchange; rituximab, eculizumab.'
},
{
 id:'ne62', s:'Neurology', d:'Pathology',
 q:'A 72-year-old man has had memory and attention that fluctuate from day to day for a year. He sees detailed, vivid people and animals in his house that are not there. He has a slow shuffling walk and stiff arms. His wife says he acts out his dreams, punching and kicking in his sleep, which began years before the memory problems. After he was given haloperidol for the hallucinations, he became very rigid and confused.',
 ask:'Which pathologic finding is most likely in his cortex?',
 c:[
  ['Neurofibrillary tangles of hyperphosphorylated tau and amyloid plaques', 'This is Alzheimer disease, which does not cause early hallucinations and REM behavior disorder.'],
  ['Round tau inclusions (Pick bodies) in frontal and temporal neurons', 'This is frontotemporal dementia with personality and language changes.'],
  ['Spongiform change with prion protein', 'Creutzfeldt-Jakob disease progresses rapidly with myoclonus.'],
  ['Round eosinophilic cytoplasmic inclusions of alpha-synuclein in cortical neurons', 'Correct. Dementia with Lewy bodies: fluctuating cognition, visual hallucinations, parkinsonism and REM sleep behavior disorder; dementia begins before or within a year of parkinsonism. Cortical Lewy bodies contain alpha-synuclein. Patients are very sensitive to antipsychotics (severe rigidity, confusion). Cholinesterase inhibitors help.'],
  ['Multiple small infarcts', 'Vascular dementia has stepwise decline.'],
  ['Atrophy of the caudate nucleus', 'This is Huntington disease.']
 ], a:3,
 k:'Dementia with Lewy bodies: fluctuating cognition, visual hallucinations, parkinsonism, REM sleep behavior disorder; cortical alpha-synuclein Lewy bodies; antipsychotic sensitivity.'
},
{
 id:'ne63', s:'Neurology', d:'Anatomy',
 q:'A 58-year-old man has a lump in the right side of his neck. Surgery to remove an enlarged lymph node high in the neck near the angle of the jaw is performed. After surgery, he has slurred speech. When he sticks out his tongue, it deviates to the right. The right side of the tongue is wasted and shows fasciculations. Taste and tongue sensation are normal.',
 ask:'Which nerve was injured?',
 c:[
  ['The right facial nerve', 'CN VII controls facial muscles and anterior tongue taste.'],
  ['The left hypoglossal nerve', 'A left LMN lesion would cause deviation to the left.'],
  ['The right glossopharyngeal nerve', 'CN IX carries taste and sensation from the posterior tongue and the gag reflex.'],
  ['The right vagus nerve', 'CN X causes uvula deviation away from the lesion and hoarseness.'],
  ['The right lingual nerve', 'This carries sensation and taste, not motor function.'],
  ['The right hypoglossal nerve (CN XII)', 'Correct. CN XII innervates the intrinsic and most extrinsic tongue muscles (except palatoglossus, CN X). The genioglossus pushes the tongue forward and toward the opposite side, so with a lower motor neuron lesion the tongue deviates toward the weak side, with atrophy and fasciculations. Taste comes from CN VII, IX and X; general sensation from CN V3 and IX.']
 ], a:5,
 k:'CN XII LMN lesion: tongue deviates toward the lesion (genioglossus pushes away), with atrophy and fasciculations. CN X lesion: uvula deviates away. CN V3/VII/IX: sensation and taste.'
},
{
 id:'ne64', s:'Neurology', d:'Microbiology',
 q:'A 37-year-old man with untreated HIV has headache, confusion and weakness of his left arm for 2 weeks, along with low-grade fever. He has cats at home. MRI shows multiple ring-enhancing lesions with surrounding swelling at the gray-white junction and in the basal ganglia. He is not on any prophylaxis.',
 labs:[['CD4 count','42/μL'],['Toxoplasma IgG','Positive'],['CSF EBV PCR','Negative'],['Serum cryptococcal antigen','Negative']],
 ask:'What is the most appropriate next step?',
 c:[
  ['Start fluconazole for cryptococcal disease', 'Cryptococcal antigen is negative.'],
  ['Start acyclovir for herpes encephalitis', 'HSV causes temporal lobe encephalitis, not ring lesions.'],
  ['Immediate brain biopsy before treatment', 'Biopsy is reserved for failure of empiric therapy.'],
  ['Start whole-brain radiation for lymphoma', 'Lymphoma is usually a single lesion and EBV PCR is negative.'],
  ['Start pyrimethamine, sulfadiazine and leucovorin, and repeat imaging in about 2 weeks to confirm response', 'Correct. Toxoplasma gondii (from cat feces or undercooked meat) reactivates in AIDS (CD4 <100), causing multiple ring-enhancing lesions. With positive IgG, empiric treatment (pyrimethamine + sulfadiazine + leucovorin to prevent marrow toxicity) is started; improvement confirms the diagnosis. If no response, biopsy for lymphoma. Prophylaxis with TMP-SMX when CD4 <100 and IgG positive.'],
  ['Lumbar puncture as the first step', 'Mass effect makes lumbar puncture risky.']
 ], a:4,
 k:'CNS toxoplasmosis (CD4 <100): multiple ring-enhancing lesions; treat pyrimethamine + sulfadiazine + leucovorin; response confirms; biopsy if none (vs CNS lymphoma: single lesion, EBV+). Prophylaxis TMP-SMX.'
},
{
 id:'ne65', s:'Neurology', d:'Pathology',
 q:'A 57-year-old man has had striking personality changes over 2 years. He has become rude to strangers, makes inappropriate sexual comments, overeats sweets and spends money recklessly. He shows little concern about these changes. His memory for recent events and his ability to find his way are relatively preserved. MRI shows marked atrophy of the frontal and anterior temporal lobes with a "knife-edge" appearance.',
 ask:'Which finding would most likely be seen on autopsy?',
 c:[
  ['Neurofibrillary tangles and amyloid plaques in the hippocampus', 'This is Alzheimer disease with early memory loss.'],
  ['Alpha-synuclein Lewy bodies in cortical neurons', 'This is Lewy body dementia with hallucinations.'],
  ['Round, silver-staining inclusions of tau protein in neurons of the frontal and temporal lobes', 'Correct. Frontotemporal dementia (Pick disease is one type) begins earlier than Alzheimer disease, with disinhibition, apathy, compulsive behaviors, hyperorality and language problems, while memory is spared early. Atrophy of the frontal and temporal lobes; inclusions can be tau (Pick bodies) or TDP-43 (also in ALS). Can be linked to C9orf72 mutations.'],
  ['Loss of dopaminergic neurons in the substantia nigra', 'This is Parkinson disease.'],
  ['Spongiform vacuoles with prion protein', 'Creutzfeldt-Jakob disease is rapidly progressive.'],
  ['Demyelinated plaques in white matter', 'This is multiple sclerosis.']
 ], a:2,
 k:'Frontotemporal dementia: early behavioral change (disinhibition, apathy, hyperorality) or language deficits; memory spared early; frontal/temporal atrophy; Pick bodies (tau) or TDP-43.'
},
{
 id:'ne66', s:'Neurology', d:'Physiology',
 q:'A 45-year-old woman has a pupillary exam. Shining a light in her right eye causes both pupils to constrict. Shining a light in her left eye causes neither pupil to constrict much. When the light is swung from the right eye to the left eye, both pupils dilate. Both pupils are equal in size in room light, and each eye moves normally. She has had pain on eye movement in the left eye.',
 ask:'Where is the lesion?',
 c:[
  ['Left optic nerve (afferent limb), causing a left relative afferent pupillary defect', 'Correct. Pupillary light reflex: optic nerve (afferent) → pretectal nuclei → both Edinger-Westphal nuclei → CN III (efferent) → ciliary ganglion → sphincter pupillae. Light in either eye normally constricts both pupils. An afferent defect (optic neuritis, often MS) reduces both responses when the affected eye is lit; the swinging flashlight test shows dilation (Marcus Gunn pupil). Efferent (CN III) lesions cause a fixed dilated pupil on that side regardless of which eye is lit.'],
  ['Left Edinger-Westphal nucleus', 'This would affect only the left pupil\'s constriction.'],
  ['Left sympathetic chain', 'Horner syndrome causes a small pupil with ptosis.'],
  ['Left oculomotor nerve (efferent limb)', 'With a CN III lesion, the left pupil would not constrict whichever eye is lit, while the right would.'],
  ['Right optic nerve', 'Light in the right eye produces normal responses.'],
  ['Optic chiasm', 'Chiasmal lesions cause bitemporal field loss without a unilateral pupil defect.']
 ], a:0,
 k:'Pupillary light reflex: CN II afferent → pretectal → bilateral Edinger-Westphal → CN III efferent. RAPD (Marcus Gunn) = afferent (optic nerve) lesion; swinging flashlight → paradoxical dilation.'
},
{
 id:'ne67', s:'Neurology', d:'Biochemistry',
 q:'A 5-month-old boy has become irritable and stiff, with fevers without infection and feeding problems. He has lost milestones he had achieved. Examination shows increased tone, optic atrophy and an absent startle response. Nerve conduction studies show slowed conduction. MRI shows white matter disease. Brain biopsy shows multinucleated macrophages filled with lipid ("globoid cells"). His parents are cousins.',
 labs:[['CSF protein','High'],['Galactocerebrosidase activity','Absent'],['Arylsulfatase A','Normal'],['Hexosaminidase A','Normal']],
 ask:'Accumulation of which substance best explains the damage?',
 c:[
  ['Cerebroside sulfate', 'Metachromatic leukodystrophy (arylsulfatase A) causes accumulation of sulfatide.'],
  ['Sphingomyelin', 'Niemann-Pick disease causes hepatosplenomegaly and a cherry-red spot.'],
  ['Glucocerebroside', 'Gaucher disease affects macrophages in bone, liver and spleen.'],
  ['Galactocerebroside and the toxic metabolite psychosine, which destroy myelin-forming cells', 'Correct. Krabbe disease (autosomal recessive) is a deficiency of galactocerebrosidase (beta-galactosidase), causing accumulation of galactocerebroside and psychosine that kills oligodendrocytes and Schwann cells. Features: irritability, spasticity, developmental regression, optic atrophy, peripheral neuropathy and globoid cells. Stem cell transplant before symptoms can help.'],
  ['GM2 ganglioside', 'Tay-Sachs disease (hexosaminidase A) causes a cherry-red spot without neuropathy.'],
  ['Very-long-chain fatty acids', 'Adrenoleukodystrophy is X-linked with adrenal insufficiency.']
 ], a:3,
 k:'Krabbe disease: galactocerebrosidase deficiency → galactocerebroside and psychosine → destroy oligodendrocytes/Schwann cells; globoid cells, peripheral neuropathy, optic atrophy, developmental regression.'
},
{
 id:'ne68', s:'Neurology', d:'Anatomy',
 q:'A 34-year-old man has double vision after a bicycle crash in which he hit his head. The double vision is vertical and worse when looking down and toward his nose, such as when reading or walking down stairs. He keeps his head tilted toward his left shoulder because this relieves the double vision. When he looks to the left, his right eye drifts upward.',
 ask:'Which nerve is most likely injured?',
 c:[
  ['The right abducens nerve', 'CN VI palsy causes horizontal diplopia and inability to abduct.'],
  ['The right trochlear nerve (CN IV)', 'Correct. CN IV supplies the superior oblique, which depresses the eye when adducted and intorts it. A lesion causes the affected eye to drift up (hypertropia), worse when looking down and inward (reading, stairs). Patients tilt the head away from the affected side to compensate. CN IV is the only cranial nerve that exits the back of the brainstem and has the longest intracranial course, so it is vulnerable to head trauma.'],
  ['The medial longitudinal fasciculus', 'An MLF lesion causes internuclear ophthalmoplegia (impaired adduction).'],
  ['The left abducens nerve', 'This would cause horizontal diplopia.'],
  ['The left trochlear nerve', 'With a left CN IV lesion, the patient tilts the head to the right.'],
  ['The right oculomotor nerve', 'CN III palsy causes a "down and out" eye with ptosis and a dilated pupil.']
 ], a:1,
 k:'CN IV (superior oblique: depress adducted eye, intort) palsy: affected eye up, vertical diplopia worse looking down/in (stairs, reading); head tilt away from lesion. Vulnerable to head trauma.'
},
{
 id:'ps37', s:'Psychiatry', d:'Behavioral science',
 q:'A 32-year-old woman has worried for a year that she has a brain tumor after reading about a celebrity who died of one. She has no symptoms other than occasional mild headaches after long workdays, which resolve with rest. She checks her pupils in the mirror several times a day and has had two normal MRI scans. Reassurance from her physician relieves her for only a few days. She is otherwise functioning at work.',
 ask:'Which diagnosis best fits her presentation?',
 c:[
  ['Conversion disorder', 'Conversion disorder causes neurologic symptoms.'],
  ['Delusional disorder, somatic type', 'She can be reassured briefly, so the belief is not fixed.'],
  ['Generalized anxiety disorder', 'Her worry is focused on one illness, not many areas.'],
  ['Factitious disorder', 'She is not producing symptoms.'],
  ['Illness anxiety disorder', 'Correct. Illness anxiety disorder: preoccupation with having or getting a serious illness for at least 6 months, with no or only mild symptoms, high anxiety about health and excessive checking or avoidance. It differs from somatic symptom disorder, in which distressing physical symptoms are the main focus. Treatment: CBT, regular visits with one physician, and SSRIs.'],
  ['Somatic symptom disorder', 'Her symptoms are minimal; the focus is fear of having an illness.']
 ], a:4,
 k:'Illness anxiety disorder: preoccupation with having serious illness ≥6 months with minimal symptoms; checking/reassurance seeking. Somatic symptom disorder: distressing symptoms are the focus.'
},
{
 id:'ps38', s:'Psychiatry', d:'Behavioral science',
 q:'Two patients are seen in a hospital. Patient 1, a 29-year-old nurse, has had repeated episodes of low blood sugar. Tests show very high insulin with low C-peptide, and syringes are found in her bag. She has no lawsuit, insurance claim or other outside benefit, and she seems to enjoy the attention of being a patient. Patient 2, a 35-year-old man facing criminal charges, says he has severe back pain that keeps him from going to court, but he moves freely when he thinks no one is watching and becomes uncooperative when examined.',
 ask:'Which diagnoses best fit patient 1 and patient 2?',
 c:[
  ['Conversion disorder for both', 'Conversion symptoms are not intentional.'],
  ['Malingering for patient 1 and factitious disorder for patient 2', 'This is reversed.'],
  ['Illness anxiety disorder for patient 2', 'Patient 2 is faking symptoms for external gain.'],
  ['Factitious disorder imposed on another for patient 1', 'She is producing illness in herself.'],
  ['Somatic symptom disorder for both', 'Their symptoms are deliberately produced.'],
  ['Factitious disorder for patient 1 and malingering for patient 2', 'Correct. Both involve intentionally producing or faking symptoms. Factitious disorder (Munchausen) is driven by the wish to be in the sick role, with no external reward; it is more common in health care workers. Malingering is for external gain (avoiding work or court, money, drugs) and symptoms stop when the gain is achieved. In somatic symptom and conversion disorders, symptoms are not intentional.']
 ], a:5,
 k:'Intentional symptoms: factitious disorder (sick role, no external gain; insulin with low C-peptide) vs malingering (external gain). Not intentional: somatic symptom, conversion, illness anxiety.'
},
{
 id:'ps39', s:'Psychiatry', d:'Pathology',
 q:'A 40-year-old man with depression and insomnia was started on an antidepressant at bedtime that blocks 5-HT2 receptors and inhibits serotonin reuptake weakly, and also blocks alpha-1 adrenergic receptors and H1 receptors. Three weeks later, he comes to the emergency department with a painful erection lasting 5 hours that is not related to sexual activity. The penis is rigid but the glans is soft.',
 labs:[['Cavernosal blood gas','pH 7.10, PO2 20 mm Hg (ischemic)'],['Hemoglobin','14.5 g/dL'],['Hemoglobin electrophoresis','Normal']],
 ask:'Which mechanism most likely caused his priapism?',
 c:[
  ['Serotonin excess causing hyperreflexia', 'This describes serotonin syndrome.'],
  ['Dopamine blockade raising prolactin', 'Hyperprolactinemia lowers libido; it does not cause priapism.'],
  ['Sickled red cells blocking venous outflow', 'His hemoglobin electrophoresis is normal.'],
  ['Alpha-1 receptor blockade prevents the sympathetic contraction that drains blood from the corpora cavernosa, so blood stays trapped', 'Correct. Trazodone blocks alpha-1 receptors, preventing detumescence (normally sympathetic). This causes low-flow (ischemic) priapism, a urologic emergency requiring aspiration and an alpha agonist (phenylephrine). Trazodone also causes sedation (H1, used for insomnia) and orthostatic hypotension. Other causes of priapism: sickle cell disease, PDE-5 inhibitors, other alpha blockers.'],
  ['Muscarinic blockade', 'Trazodone has weak anticholinergic effects; these do not cause priapism.'],
  ['Increased nitric oxide release from nerves', 'This is the mechanism of normal erection, not drug-related priapism here.']
 ], a:3,
 k:'Trazodone: 5-HT2 and alpha-1 antagonist, weak SERT inhibitor, H1 blocker; used for insomnia. Alpha-1 blockade → ischemic priapism (emergency: aspiration + phenylephrine), orthostatic hypotension.'
},
{
 id:'ps40', s:'Psychiatry', d:'Behavioral science',
 q:'A 23-year-old woman is admitted after cutting her forearms during an argument with her boyfriend, who threatened to leave. She has a long history of intense, unstable relationships in which she first idealizes and then devalues partners, chronic feelings of emptiness, impulsive spending and binge drinking, and rapid mood swings lasting hours. On the unit, she tells one nurse she is "the only one who understands me" and calls another nurse "evil."',
 ask:'Which treatment has the best evidence for her condition?',
 c:[
  ['No treatment because personality disorders do not change', 'Borderline personality disorder often improves with therapy and time.'],
  ['Dialectical behavior therapy', 'Correct. Borderline personality disorder: unstable relationships, self-image and mood; impulsivity; fear of abandonment; recurrent self-harm or suicidal behavior; chronic emptiness; intense anger; and splitting (seeing people as all good or all bad). It is more common in women. Dialectical behavior therapy (DBT), which teaches emotion regulation and distress tolerance, is first-line; medicines treat specific symptoms.'],
  ['Lithium alone as the main therapy', 'Medicines are adjuncts, not the main treatment.'],
  ['Exposure therapy for phobia', 'This is used for specific phobias.'],
  ['Long-term benzodiazepines', 'These can worsen impulsivity and dependence.'],
  ['Electroconvulsive therapy', 'ECT is not a treatment for personality disorders.']
 ], a:1,
 k:'Borderline personality disorder: unstable relationships/mood/self-image, impulsivity, self-harm, fear of abandonment, splitting. Treatment: dialectical behavior therapy.'
},
{
 id:'ps41', s:'Psychiatry', d:'Behavioral science',
 q:'A 28-year-old man is evaluated in prison after assaulting a store clerk. He has a long record of theft, fraud and fighting, and lies easily to the evaluator to get favors. He shows no remorse and blames the victims. As a teenager he set fires, was cruel to animals and was repeatedly suspended from school for fighting and truancy. He is charming at first meeting.',
 ask:'Which statement best describes the diagnosis?',
 c:[
  ['Antisocial personality disorder, which requires age 18 or older and evidence of conduct disorder before age 15', 'Correct. Antisocial personality disorder (cluster B): pervasive disregard for and violation of others\' rights, deceit, impulsivity, aggression, irresponsibility and lack of remorse. It requires age ≥18 and conduct disorder before 15. It is more common in men and associated with substance use and incarceration.'],
  ['Conduct disorder, because he is still young', 'Conduct disorder is diagnosed in those under 18.'],
  ['Borderline personality disorder', 'BPD centers on unstable relationships and fear of abandonment.'],
  ['Paranoid personality disorder', 'Paranoid PD involves distrust and suspicion.'],
  ['Narcissistic personality disorder', 'Narcissism centers on grandiosity and need for admiration.'],
  ['Oppositional defiant disorder', 'ODD involves defiance and anger toward authority without serious violation of others\' rights.']
 ], a:0,
 k:'Antisocial PD: ≥18 years, conduct disorder before 15; disregard for others\' rights, deceit, aggression, no remorse; more common in men. Under 18 = conduct disorder.'
},
{
 id:'rn50', s:'Renal', d:'Physiology',
 q:'A 34-year-old woman has had profuse watery diarrhea for 5 days after a trip abroad. She feels weak and dizzy when standing. Her blood pressure is 96/60 mm Hg. Her laboratory values are shown.',
 labs:[['Sodium','136 mEq/L'],['Potassium','2.9 mEq/L'],['Chloride','114 mEq/L'],['Bicarbonate','14 mEq/L'],['Arterial pH','7.28'],['PCO2','29 mm Hg'],['Urine anion gap (Na + K − Cl)','−30 (negative)']],
 ask:'Which statement best describes her acid-base disorder?',
 c:[
  ['Mixed metabolic acidosis and respiratory acidosis', 'The PCO2 fits expected compensation.'],
  ['Metabolic alkalosis from vomiting', 'Her bicarbonate is low.'],
  ['Normal anion gap (hyperchloremic) metabolic acidosis from loss of bicarbonate in stool, with a negative urine anion gap showing appropriate renal ammonium excretion', 'Correct. Anion gap = 136 − (114 + 14) = 8 (normal). Diarrhea loses bicarbonate, and chloride is retained. Expected PCO2 = 1.5 × 14 + 8 = 29, so compensation is appropriate. A negative urine anion gap means the kidney is excreting NH4+ (as NH4Cl) normally, pointing to GI loss; a positive urine anion gap suggests renal tubular acidosis.'],
  ['High anion gap metabolic acidosis from lactic acid', 'The anion gap is normal.'],
  ['Distal renal tubular acidosis', 'RTA has a positive urine anion gap.'],
  ['Respiratory acidosis', 'PCO2 is low.']
 ], a:2,
 k:'Normal anion gap acidosis: diarrhea, RTA, acetazolamide, saline. Urine anion gap (Na + K − Cl): negative = GI loss (NH4+ excreted); positive = RTA. Winter formula for compensation.'
},
{
 id:'rn51', s:'Renal', d:'Biochemistry',
 q:'A 16-year-old boy has his third kidney stone in 3 years. His brother also has stones. Urine microscopy shows flat, hexagonal crystals. The stones are faintly visible on plain radiographs. A sodium cyanide-nitroprusside test of the urine is positive. Urine amino acid analysis shows high levels of four amino acids.',
 labs:[['Urine pH','5.8'],['Serum calcium','9.4 mg/dL'],['Uric acid','4.6 mg/dL'],['Urine cystine','High'],['Urine ornithine, lysine, arginine','High']],
 ask:'Which defect best explains his stones?',
 c:[
  ['Infection with a urease-producing bacterium', 'This causes struvite stones.'],
  ['Hyperparathyroidism', 'Calcium is normal.'],
  ['Excess uric acid production', 'Uric acid stones are radiolucent and rhomboid.'],
  ['Defective reabsorption of cystine and dibasic amino acids (ornithine, lysine, arginine) in the proximal tubule', 'Correct. Cystinuria is autosomal recessive (SLC3A1/SLC7A9 transporter), causing loss of cystine, ornithine, lysine and arginine (COLA) in urine. Cystine is poorly soluble in acidic urine, forming hexagonal crystals and stones. Treat with high fluid intake, urine alkalinization, and chelating agents (penicillamine, tiopronin) that make soluble disulfides.'],
  ['Excess oxalate absorption from the gut', 'Oxalate stones form envelope or dumbbell shapes.'],
  ['Defective intracellular breakdown of cystine in lysosomes', 'This is cystinosis, which causes Fanconi syndrome and renal failure.']
 ], a:3,
 k:'Cystinuria: AR defect in PCT reabsorption of cystine, ornithine, lysine, arginine (COLA); hexagonal crystals; nitroprusside test +; treat fluids, alkalinization, penicillamine/tiopronin.'
},
{
 id:'rn52', s:'Renal', d:'Pathology',
 q:'A 58-year-old woman with long-standing poorly controlled diabetes has fever, flank pain and gross hematuria. She has taken large amounts of NSAIDs for arthritis. She passes small pieces of tissue in her urine. CT shows calyceal irregularity and cavities where some renal papillae should be. Urine culture grows E coli.',
 labs:[['Creatinine','2.1 mg/dL'],['White cells','15,800/μL'],['Hemoglobin A1c','10.2%'],['Urinalysis','Red cells, white cells, tissue fragments']],
 ask:'Why are the renal papillae particularly vulnerable to necrosis?',
 c:[
  ['The papillae contain glomeruli that are attacked by antibodies', 'Glomeruli are in the cortex.'],
  ['The papillae are damaged by high calcium deposits', 'Nephrocalcinosis is a different process.'],
  ['The papillae have a marginal blood supply from the vasa recta and low oxygen, so ischemia from diabetes, NSAIDs (less vasodilating prostaglandins) or infection causes necrosis', 'Correct. Renal papillary necrosis causes: diabetes, analgesic (NSAID) use, sickle cell disease or trait, acute pyelonephritis and obstruction ("SAAD papa"). NSAIDs reduce prostaglandin-mediated vasodilation of the medulla. Sloughed papillae can cause hematuria and obstruction.'],
  ['The papillae have the highest blood flow in the kidney', 'The cortex receives most blood flow; the medulla receives less.'],
  ['The papillae are the main site of renin release', 'Renin comes from juxtaglomerular cells.'],
  ['The papillae are directly attacked by E coli toxins only', 'Infection contributes, but ischemia is the key mechanism.']
 ], a:2,
 k:'Renal papillary necrosis: sickle cell, acute pyelonephritis, analgesics (NSAIDs), diabetes, obstruction; medullary hypoxia/vasa recta ischemia; sloughed papillae → hematuria, obstruction.'
},
{
 id:'rn53', s:'Renal', d:'Microbiology',
 q:'A 52-year-old man received a kidney transplant 10 months ago. He takes tacrolimus, mycophenolate and prednisone. He feels well, but his creatinine has risen from 1.2 to 2.0 mg/dL over 2 months. Urine cytology shows "decoy cells" with enlarged nuclei containing glassy inclusions. Biopsy shows tubular cells with intranuclear viral inclusions and interstitial inflammation; immunostaining for SV40 large T antigen is positive.',
 labs:[['Tacrolimus level','Therapeutic'],['Plasma viral PCR','High copies of a polyomavirus'],['Donor-specific antibodies','Negative']],
 ask:'What is the most appropriate management?',
 c:[
  ['Reduce the immunosuppression so the immune system can control the virus', 'Correct. BK virus (polyomavirus) is latent in the urinary tract and reactivates with immunosuppression, causing BK nephropathy (rising creatinine, decoy cells, SV40 staining) and hemorrhagic cystitis after stem cell transplant. There is no reliable antiviral; the main treatment is lowering immunosuppression. JC virus, a related polyomavirus, causes PML.'],
  ['Increase immunosuppression to treat rejection', 'This would worsen viral nephropathy; there is no evidence of rejection.'],
  ['Remove the transplanted kidney immediately', 'This is not first-line.'],
  ['Start ganciclovir', 'Ganciclovir treats CMV, not BK virus.'],
  ['Start fluconazole', 'This is an antifungal.'],
  ['Start acyclovir', 'Acyclovir treats herpes simplex and varicella.']
 ], a:0,
 k:'BK virus (polyomavirus): reactivates in kidney transplant → nephropathy (decoy cells, SV40+, rising creatinine); hemorrhagic cystitis after stem cell transplant. Treat by reducing immunosuppression.'
},
{
 id:'rn54', s:'Renal', d:'Physiology',
 q:'A 70-year-old woman with heart failure has been taking increasing doses of furosemide for leg swelling. Her edema has improved, but she now feels weak and has muscle cramps. Her blood pressure is 102/64 mm Hg. Her laboratory values are shown.',
 labs:[['Sodium','134 mEq/L'],['Potassium','2.9 mEq/L'],['Chloride','88 mEq/L'],['Bicarbonate','36 mEq/L'],['Arterial pH','7.52'],['PCO2','47 mm Hg'],['Urine chloride','60 mEq/L (on diuretic)']],
 ask:'Which mechanism best explains her metabolic alkalosis?',
 c:[
  ['Increased respiratory rate lowering PCO2', 'PCO2 is high (compensation).'],
  ['Volume contraction activates renin-angiotensin-aldosterone, increasing H+ and K+ secretion in the collecting duct and bicarbonate reabsorption in the proximal tubule', 'Correct. Loop and thiazide diuretics cause "contraction alkalosis": loss of NaCl and water raises angiotensin II (↑proximal Na+/H+ exchange and HCO3− reabsorption) and aldosterone (↑distal H+ and K+ secretion). Increased sodium delivery to the distal tubule also increases K+ and H+ loss. Hypokalemia worsens alkalosis. Urine chloride is high while the diuretic acts.'],
  ['Loss of bicarbonate in the urine', 'This would cause acidosis.'],
  ['Primary hyperaldosteronism with high blood pressure', 'Her blood pressure is low, and the cause is diuretic use.'],
  ['Inhibition of carbonic anhydrase', 'Acetazolamide causes acidosis.'],
  ['Loss of gastric acid from vomiting', 'She has not been vomiting.']
 ], a:1,
 k:'Contraction alkalosis (loop/thiazide diuretics): ↓volume → ↑AT II (PCT HCO3− reabsorption) + ↑aldosterone (H+/K+ secretion); ↑distal Na delivery. Hypokalemia perpetuates.'
},
{
 id:'rn55', s:'Renal', d:'Immunology',
 q:'A 44-year-old woman received a deceased-donor kidney transplant 5 weeks ago. She missed several doses of her tacrolimus while traveling. She now has a low-grade fever, tenderness over the graft and less urine. Her creatinine has risen from 1.1 to 2.4 mg/dL. Biopsy shows lymphocytes invading the renal tubules (tubulitis) and the interstitium, with some lymphocytes in the walls of small arteries. Staining for C4d in peritubular capillaries is negative.',
 labs:[['Tacrolimus level','Low'],['Donor-specific antibodies','Negative'],['BK virus PCR','Negative'],['Urine culture','Negative']],
 ask:'Which mechanism best explains this rejection?',
 c:[
  ['Preformed antibodies against donor antigens causing immediate thrombosis', 'This is hyperacute rejection, which occurs within minutes.'],
  ['Slow fibrosis and vascular narrowing over years', 'This describes chronic rejection.'],
  ['Donor T cells attacking the recipient', 'This is graft-versus-host disease.'],
  ['Calcineurin inhibitor toxicity', 'Tacrolimus levels are low, and the biopsy shows rejection.'],
  ['Donor-specific antibodies binding endothelium', 'C4d and donor-specific antibodies are negative.'],
  ['Recipient CD8+ T cells recognizing donor MHC class I on graft cells, with CD4+ T cell help', 'Correct. Acute cellular rejection occurs weeks to months after transplant, especially with low immunosuppression. Host T cells (via direct and indirect allorecognition) attack the graft, causing tubulitis, interstitial infiltrates and endarteritis. It responds to steroids and increased immunosuppression. Antibody-mediated rejection shows C4d staining and donor-specific antibodies.']
 ], a:5,
 k:'Acute cellular rejection: weeks–months, T cells (CD8 vs donor MHC I), tubulitis, interstitial infiltrate, endarteritis; responds to steroids. Antibody-mediated: C4d+, DSA+. Hyperacute: minutes, preformed antibodies. Chronic: years, fibrosis.'
},
{
 id:'rn56', s:'Renal', d:'Physiology',
 q:'A 22-year-old woman has a panic attack before an exam. She is breathing rapidly and feels lightheaded, with tingling around her mouth and in her fingers. Her hands cramp into spasms. Her arterial blood gas and labs are shown.',
 labs:[['Arterial pH','7.56'],['PCO2','24 mm Hg'],['Bicarbonate','21 mEq/L'],['Total calcium','9.4 mg/dL (normal)'],['Ionized calcium','Low'],['Albumin','4.2 g/dL']],
 ask:'Which mechanism explains her tingling and hand spasms despite a normal total calcium?',
 c:[
  ['Alkalemia causes calcium loss in the urine', 'Urinary loss is not the cause.'],
  ['Hyperkalemia from hyperventilation', 'Alkalosis tends to lower potassium.'],
  ['Low albumin levels', 'Albumin is normal.'],
  ['Low PTH from anxiety', 'PTH is not suppressed by anxiety.'],
  ['Alkalemia makes albumin bind more calcium, lowering the ionized (free) calcium level', 'Correct. In acute respiratory alkalosis (hyperventilation from anxiety, pain, early salicylate toxicity, high altitude, PE), H+ leaves albumin, freeing negative binding sites that bind calcium. Total calcium is unchanged, but ionized calcium falls, increasing nerve excitability (perioral numbness, carpopedal spasm). Rebreathing slowly or treating the anxiety corrects it.'],
  ['Low magnesium from hyperventilation', 'Magnesium is not affected.']
 ], a:4,
 k:'Respiratory alkalosis (hyperventilation): ↑albumin binding of Ca2+ → ↓ionized calcium → perioral tingling, carpopedal spasm; total calcium normal.'
},
{
 id:'rn57', s:'Renal', d:'Pathology',
 q:'A 26-year-old woman has fever of 39.2°C (102.6°F), shaking chills, nausea and right flank pain for 2 days, after a few days of burning with urination. There is tenderness at the right costovertebral angle. Urinalysis shows many white cells, bacteria and white blood cell casts. Urine culture grows a gram-negative rod that ferments lactose.',
 labs:[['White cells','17,200/μL'],['Creatinine','0.9 mg/dL'],['Urine nitrite','Positive'],['Urine leukocyte esterase','Positive'],['Pregnancy test','Negative']],
 ask:'Which finding best distinguishes this from a bladder infection alone?',
 c:[
  ['Positive leukocyte esterase', 'This is seen in cystitis too.'],
  ['Burning with urination', 'Dysuria is typical of cystitis.'],
  ['Bacteria in the urine', 'Bacteriuria occurs in cystitis.'],
  ['Positive nitrite test', 'Nitrites are positive in cystitis too.'],
  ['White blood cell casts, which form in renal tubules and show inflammation in the kidney', 'Correct. Acute pyelonephritis is usually an ascending infection (E coli with P fimbriae) causing fever, flank pain and costovertebral angle tenderness. White cell casts show tubular/interstitial inflammation (also seen in interstitial nephritis), unlike cystitis, which has pyuria without casts. Neutrophilic infiltration of the interstitium and tubules, mostly the cortex.'],
  ['Red cell casts', 'Red cell casts suggest glomerulonephritis.']
 ], a:4,
 k:'Acute pyelonephritis: fever, flank pain, CVA tenderness; WBC casts (renal origin); ascending E coli (P fimbriae); neutrophils in interstitium/tubules. Cystitis: pyuria without casts.'
},
{
 id:'rn58', s:'Renal', d:'Behavioral science',
 q:'A 7-year-old boy wets the bed 4–5 nights a week. He has never had a long dry period at night. He is dry during the day. His father wet the bed until age 9. Physical examination is normal, and urinalysis shows normal specific gravity with no glucose or protein. His parents are frustrated and have been punishing him in the mornings. He is embarrassed and avoids sleepovers.',
 ask:'What is the most appropriate first-line management?',
 c:[
  ['Order a renal ultrasound and voiding cystourethrogram', 'Imaging is not needed with a normal exam and urinalysis.'],
  ['Continue punishment to motivate him', 'Punishment worsens shame and does not help.'],
  ['Have him drink large amounts of water before bed to train his bladder', 'Evening fluids should be limited.'],
  ['Reassure the family, stop punishment, and start behavioral treatment with a bedwetting alarm', 'Correct. Primary nocturnal enuresis (never consistently dry) is common, runs in families and usually resolves with time. Enuresis is diagnosed at age 5 or older. Rule out diabetes, UTI and constipation. First-line: education, positive reinforcement, limiting evening fluids and a bedwetting alarm (most effective long-term). Desmopressin is useful for short-term needs such as sleepovers. Punishment is harmful.'],
  ['Refer to a urologist for surgery', 'There is no structural problem.'],
  ['Start imipramine as first-line therapy', 'Imipramine is a second-line option with cardiac risks.']
 ], a:3,
 k:'Nocturnal enuresis (≥5 years): rule out UTI, diabetes, constipation; first-line education + bedwetting alarm; desmopressin for short-term use; avoid punishment.'
},
{
 id:'rp58', s:'Reproductive', d:'Physiology',
 q:'Endometrial biopsies are taken from a healthy 28-year-old woman with regular 28-day cycles at two times. Biopsy A, on day 9, shows straight, narrow glands with many mitoses in a compact stroma. Biopsy B, on day 22, shows coiled glands with secretions in their lumens, glycogen vacuoles, and edematous stroma with spiral arteries. The hormone levels across her cycle are shown.',
 ex:[{t:'line',title:'Ovarian hormones during the cycle',x:{label:'Cycle day',min:0,max:28,step:4},y:{label:'Relative level',min:0,max:100,step:20},series:[{name:'Estradiol',pts:[[0,10],[6,20],[12,90],[14,40],[20,60],[24,50],[28,10]]},{name:'Progesterone',dash:true,pts:[[0,5],[12,5],[14,10],[18,60],[21,95],[25,50],[28,5]]}]}],
 ask:'Which statement best explains the difference between the two biopsies?',
 c:[
  ['Testosterone drives endometrial secretion', 'Androgens do not cause these changes.'],
  ['Progesterone drives the proliferative phase; estrogen drives the secretory phase', 'This is reversed.'],
  ['FSH acts directly on the endometrium to cause secretion', 'FSH acts on the ovary, not the endometrium.'],
  ['hCG from the placenta causes both changes', 'hCG is made only in pregnancy.'],
  ['The secretory phase varies in length the most between women', 'The follicular (proliferative) phase varies; the luteal phase is fixed at about 14 days.'],
  ['Estrogen in the follicular phase drives proliferation; progesterone from the corpus luteum after ovulation converts the endometrium to a secretory state', 'Correct. Proliferative phase (estrogen from growing follicles): glands and stroma proliferate, straight glands, mitoses. After ovulation (LH surge), the corpus luteum makes progesterone: coiled glands, secretions, edema, spiral arteries (secretory phase, fixed at 14 days). Without pregnancy, falling progesterone causes menstruation. Progesterone also raises body temperature and thickens cervical mucus.']
 ], a:5,
 k:'Endometrium: proliferative phase (estrogen; straight glands, mitoses; variable length) → ovulation → secretory phase (progesterone from corpus luteum; coiled glands, secretions, spiral arteries; fixed 14 days).'
},
{
 id:'rp59', s:'Reproductive', d:'Pathology',
 q:'A 36-year-old woman has her fourth cesarean delivery. She had placenta previa diagnosed during pregnancy. After the baby is delivered, the placenta will not separate from the uterine wall, and attempts to remove it cause massive bleeding. An emergency hysterectomy is performed. Pathology shows placental villi attached directly to the uterine muscle without an intervening layer of decidua.',
 labs:[['Hemoglobin (before surgery)','11.2 g/dL'],['Hemoglobin (after surgery)','6.8 g/dL'],['Platelets','110,000/μL'],['Fibrinogen','140 mg/dL']],
 ask:'Which abnormality best explains her condition?',
 c:[
  ['Defective decidua basalis at the site of prior cesarean scars, allowing the placenta to attach abnormally deep into the myometrium', 'Correct. Placenta accreta spectrum: the decidua basalis is missing or defective, so villi attach to (accreta), invade (increta) or go through (percreta) the myometrium. Risk factors: prior cesarean or uterine surgery and placenta previa. It causes massive bleeding at delivery, often requiring hysterectomy.'],
  ['Premature separation of a normally placed placenta', 'This is placental abruption.'],
  ['Retained placental fragments from a succenturiate lobe', 'Succenturiate lobes separate normally but may leave fragments.'],
  ['Malignant transformation of trophoblast', 'This is choriocarcinoma.'],
  ['Infection of the membranes', 'Chorioamnionitis causes fever and tenderness.'],
  ['Failure of the uterus to contract after delivery', 'Uterine atony does not prevent placental separation.']
 ], a:0,
 k:'Placenta accreta spectrum (accreta → increta → percreta): defective decidua basalis; risk = prior cesarean + placenta previa; massive postpartum bleeding, hysterectomy.'
},
{
 id:'rp60', s:'Reproductive', d:'Pharmacology',
 q:'A 63-year-old postmenopausal woman has had a lumpectomy for estrogen receptor–positive breast cancer. Her oncologist recommends an oral drug for 5 years that blocks the enzyme converting androstenedione and testosterone to estrogens in fat and other peripheral tissues. Before starting, a bone density scan is ordered.',
 labs:[['ER','Positive'],['PR','Positive'],['HER2','Negative'],['DEXA T-score','−1.8'],['FSH','High (postmenopausal)']],
 ask:'Why is bone density checked before this treatment?',
 c:[
  ['They increase the risk of venous thrombosis by acting on the liver', 'This is a risk of tamoxifen and raloxifene.'],
  ['Aromatase inhibitors lower estrogen levels further, increasing bone loss and fracture risk', 'Correct. Letrozole, anastrozole and exemestane inhibit aromatase, the main source of estrogen after menopause (peripheral conversion of androgens). They are used for hormone receptor–positive breast cancer in postmenopausal women. Side effects: bone loss (osteoporosis), joint pain and hot flashes. Unlike tamoxifen, they do not increase endometrial cancer or clot risk. Letrozole is also used for ovulation induction.'],
  ['They cause hypercalcemia from PTH release', 'This is not an effect of aromatase inhibitors.'],
  ['They block vitamin D activation', 'This is not their mechanism.'],
  ['They act as estrogen agonists on bone and cause bone overgrowth', 'This misdescribes the drugs; SERMs like raloxifene act as agonists on bone.'],
  ['They block the estrogen receptor in the endometrium, causing cancer', 'Tamoxifen is an endometrial agonist and raises endometrial cancer risk.']
 ], a:1,
 k:'Aromatase inhibitors (letrozole, anastrozole, exemestane): block peripheral estrogen synthesis; ER+ breast cancer in postmenopausal women; adverse: osteoporosis, arthralgia, hot flashes; no endometrial cancer or clot risk (unlike tamoxifen).'
},
{
 id:'rp61', s:'Reproductive', d:'Microbiology',
 q:'A 30-year-old woman has intense vulvar itching and burning and a thick, white, clumpy discharge without odor. She recently finished a course of amoxicillin for a sinus infection. She has type 2 diabetes with poor control. The vulva is red and swollen. Vaginal pH is 4.2. A potassium hydroxide prep of the discharge shows branching filaments and budding cells.',
 labs:[['Hemoglobin A1c','9.6%'],['Whiff test','Negative'],['Saline wet mount','No clue cells, no motile organisms']],
 ask:'Which treatment is most appropriate?',
 c:[
  ['Intramuscular ceftriaxone', 'This treats gonorrhea.'],
  ['Oral metronidazole', 'This treats bacterial vaginosis and trichomoniasis.'],
  ['Oral fluconazole or a topical azole', 'Correct. Vulvovaginal candidiasis (Candida albicans): thick white "cottage cheese" discharge, itching, redness, normal pH (<4.5), pseudohyphae and budding yeast on KOH. Risk factors: antibiotics (kill protective lactobacilli), diabetes, pregnancy, immunosuppression, high-estrogen states. Treat with a topical azole or a single dose of oral fluconazole; sexual partners need no treatment.'],
  ['Oral doxycycline', 'This treats chlamydia.'],
  ['Topical estrogen', 'This treats atrophic vaginitis.'],
  ['Oral acyclovir', 'This treats genital herpes.']
 ], a:2,
 k:'Candida vaginitis: thick white discharge, itching, pH <4.5, pseudohyphae on KOH; risk: antibiotics, diabetes, pregnancy, immunosuppression. Treat azoles (fluconazole).'
},
{
 id:'rp62', s:'Reproductive', d:'Pathology',
 q:'A 30-year-old woman at 34 weeks of gestation has pain in the upper right abdomen, nausea and malaise for 1 day. Her blood pressure is 158/104 mm Hg, and urine shows 2+ protein. She is tender under the right rib cage. A peripheral smear shows fragmented red cells (schistocytes).',
 labs:[['Hemoglobin','9.4 g/dL'],['LDH','780 U/L'],['Haptoglobin','Low'],['AST','320 U/L'],['ALT','280 U/L'],['Platelets','68,000/μL'],['PT','Normal'],['Fibrinogen','Normal']],
 ask:'Which condition is most likely, and what is the definitive treatment?',
 c:[
  ['Viral hepatitis; supportive care', 'Hepatitis does not cause hemolysis and low platelets with hypertension.'],
  ['Acute fatty liver of pregnancy; vitamin K', 'AFLP causes liver failure with hypoglycemia and coagulopathy.'],
  ['Intrahepatic cholestasis of pregnancy; ursodeoxycholic acid', 'This causes itching and high bile acids without hemolysis.'],
  ['HELLP syndrome; delivery of the baby', 'Correct. HELLP (hemolysis, elevated liver enzymes, low platelets) is a severe form of preeclampsia. Abnormal placental spiral artery remodeling leads to endothelial dysfunction, microangiopathic hemolysis (schistocytes), liver damage (periportal necrosis, capsular hematoma) and platelet consumption. Right upper quadrant pain reflects stretching of the liver capsule. Delivery is definitive; give magnesium sulfate for seizure prevention and treat severe hypertension.'],
  ['Disseminated intravascular coagulation; fresh frozen plasma', 'PT and fibrinogen are normal.'],
  ['Thrombotic thrombocytopenic purpura; plasma exchange', 'TTP is less likely with hypertension and proteinuria in late pregnancy.']
 ], a:3,
 k:'HELLP: severe preeclampsia with hemolysis (schistocytes), ↑liver enzymes, ↓platelets; RUQ pain (capsule stretch, hematoma). Definitive treatment: delivery; magnesium for seizure prophylaxis.'
},
{
 id:'rp63', s:'Reproductive', d:'Physiology',
 q:'A 45-year-old man had a radical prostatectomy for prostate cancer, during which nerves running alongside the prostate were damaged. Afterward he cannot achieve an erection. Another patient, a 30-year-old man with a spinal cord injury, can have erections from touch but cannot ejaculate. A physiology lecturer explains the autonomic control of the male sexual response.',
 ask:'Which statement best describes the autonomic control of erection and ejaculation?',
 c:[
  ['Emission is controlled by the parasympathetic system', 'Emission is sympathetic.'],
  ['Erection depends on alpha-1 receptor stimulation', 'Alpha-1 stimulation causes detumescence.'],
  ['Erection is sympathetic and ejaculation is parasympathetic', 'This is reversed.'],
  ['Both erection and ejaculation are controlled only by the pudendal nerve', 'The pudendal nerve controls only the somatic part of ejaculation.'],
  ['Erection is mainly parasympathetic (pelvic splanchnic nerves, nitric oxide), emission is sympathetic (hypogastric nerve), and ejaculation is somatic (pudendal nerve)', 'Correct. "Point, squeeze and shoot": Point = parasympathetic (S2–S4 pelvic splanchnic nerves; NO → cGMP → smooth muscle relaxation and erection). Squeeze = sympathetic (T11–L2 hypogastric nerve; emission of semen into the urethra). Shoot = somatic pudendal nerve (bulbospongiosus contraction, ejaculation). Cavernous nerves near the prostate are vulnerable during surgery.'],
  ['Nitric oxide decreases cGMP to cause erection', 'NO increases cGMP.']
 ], a:4,
 k:'Male sexual response: erection = parasympathetic (pelvic splanchnics, NO/cGMP; "point"); emission = sympathetic (hypogastric; "squeeze"); ejaculation = somatic pudendal ("shoot"). PDE-5 inhibitors preserve cGMP.'
},
{
 id:'rp64', s:'Reproductive', d:'Histology',
 q:'A 44-year-old woman has bloody discharge from one nipple for 2 months. There is no palpable mass and no skin changes. Gentle pressure near the areola at the 3 o\'clock position produces the discharge. Mammogram is normal. Ultrasound shows a small mass inside a dilated duct below the nipple. Excision shows a branching growth with fibrovascular cores covered by both an epithelial layer and an outer myoepithelial layer.',
 ask:'Which diagnosis is most likely?',
 c:[
  ['Paget disease of the breast', 'Paget disease causes eczematous nipple changes.'],
  ['Papillary carcinoma', 'Papillary carcinoma lacks the myoepithelial layer.'],
  ['Intraductal papilloma', 'Correct. Intraductal papilloma is a benign growth in a large lactiferous duct beneath the nipple, the most common cause of bloody nipple discharge. Papillae with fibrovascular cores are lined by epithelial and myoepithelial cells; the myoepithelial layer distinguishes it from papillary carcinoma. Usually excised; slight increase in cancer risk.'],
  ['Fibroadenoma', 'Fibroadenomas are mobile masses without nipple discharge.'],
  ['Duct ectasia', 'Duct ectasia causes thick discharge and periareolar inflammation in older women.'],
  ['Galactorrhea from a prolactinoma', 'Galactorrhea is milky and from both breasts.']
 ], a:2,
 k:'Intraductal papilloma: large duct beneath nipple, bloody nipple discharge; fibrovascular cores with epithelial + myoepithelial layers (absent in papillary carcinoma).'
},
{
 id:'rp65', s:'Reproductive', d:'Pathology',
 q:'A 19-year-old woman at 37 weeks of gestation in her first pregnancy has a generalized tonic-clonic seizure at home. She had a headache and saw flashing lights earlier in the day. In the emergency department, her blood pressure is 170/110 mm Hg, and urine shows 3+ protein. She has no history of seizures. The seizure has stopped by arrival.',
 labs:[['Platelets','130,000/μL'],['AST','60 U/L'],['Creatinine','1.1 mg/dL'],['Glucose','92 mg/dL'],['Sodium','137 mEq/L']],
 ask:'Which drug should be given first to prevent further seizures, and what must be monitored?',
 c:[
  ['Phenytoin; serum phenytoin levels', 'Magnesium is superior for eclampsia.'],
  ['Labetalol alone; heart rate', 'Labetalol treats hypertension but does not prevent seizures.'],
  ['Levetiracetam; kidney function', 'Levetiracetam is not first-line for eclampsia.'],
  ['Diazepam alone; blood glucose', 'Benzodiazepines are not first-line for preventing eclamptic seizures.'],
  ['Valproic acid; liver enzymes', 'Valproate is teratogenic and not used.'],
  ['Magnesium sulfate; deep tendon reflexes, respiratory rate and urine output, because toxicity causes loss of reflexes and respiratory depression', 'Correct. Eclampsia is preeclampsia with seizures. Magnesium sulfate is first-line to prevent and treat seizures (it blocks NMDA receptors and calcium channels). Monitor reflexes (lost first with toxicity), breathing and urine output (renal excretion). Calcium gluconate reverses toxicity. Also lower severe blood pressure (labetalol, hydralazine, nifedipine) and plan delivery.']
 ], a:5,
 k:'Eclampsia: preeclampsia + seizures. Magnesium sulfate first-line; monitor reflexes, respiration, urine output; reverse toxicity with calcium gluconate. Control BP; deliver.'
},
{
 id:'rp66', s:'Reproductive', d:'Anatomy',
 q:'Two men are seen in an oncology clinic. Patient 1, age 28, has a firm, painless mass in his right testis; orchiectomy shows a seminoma. Patient 2, age 70, has a squamous cell carcinoma of the skin of the scrotum after years of exposure to soot as a chimney sweep. Imaging is ordered to look for spread to lymph nodes.',
 ask:'Which lymph nodes would most likely receive the first spread in each patient?',
 c:[
  ['Para-aortic nodes for both', 'Scrotal skin drains to inguinal nodes.'],
  ['Para-aortic (retroperitoneal) nodes for the testis, and superficial inguinal nodes for the scrotum', 'Correct. The testes descend from the posterior abdominal wall, so their lymph drains along the gonadal vessels to the para-aortic nodes near the renal vessels. Scrotal skin, like other perineal skin, drains to the superficial inguinal nodes. The ovaries likewise drain to para-aortic nodes.'],
  ['Internal iliac nodes for the testis and deep inguinal nodes for the scrotum', 'The testis drains to para-aortic nodes.'],
  ['External iliac nodes for both', 'This does not match either drainage.'],
  ['Superficial inguinal nodes for both', 'Testicular lymph follows the gonadal vessels to the para-aortic nodes.'],
  ['Superficial inguinal nodes for the testis and para-aortic nodes for the scrotum', 'This is reversed.']
 ], a:1,
 k:'Lymphatic drainage: testes/ovaries → para-aortic (follow gonadal vessels); scrotum, vulva, lower vagina, anal canal below pectinate line → superficial inguinal.'
},
{
 id:'rp67', s:'Reproductive', d:'Pathology',
 q:'A 32-year-old woman has had three pregnancy losses after 10 weeks of gestation. She also had a deep vein thrombosis 2 years ago while taking an oral contraceptive. She has mild livedo reticularis on her legs. Tests are performed on two occasions 12 weeks apart.',
 labs:[['Platelets','110,000/μL'],['aPTT','48 s (prolonged, not corrected by mixing)'],['Lupus anticoagulant','Positive (twice)'],['Anticardiolipin IgG','High (twice)'],['Anti-beta-2 glycoprotein I','Positive'],['VDRL','Falsely positive']],
 ask:'Which statement best describes her condition and treatment during pregnancy?',
 c:[
  ['Antiphospholipid syndrome causing placental thrombosis; treat with heparin (usually low-molecular-weight) plus low-dose aspirin', 'Correct. Antiphospholipid syndrome: clots (venous, arterial) and/or pregnancy morbidity with persistent antibodies (lupus anticoagulant, anticardiolipin, anti-beta-2 glycoprotein I). Lupus anticoagulant prolongs the aPTT in the lab but causes clotting in the body. False-positive VDRL can occur. It may be primary or with SLE. In pregnancy use heparin plus aspirin; warfarin is teratogenic.'],
  ['Factor V Leiden; no treatment needed', 'Antibody tests explain her findings.'],
  ['Syphilis causing pregnancy losses; treat with penicillin', 'The VDRL is a false positive from anticardiolipin antibodies.'],
  ['Immune thrombocytopenia; treat with steroids alone', 'Thrombocytopenia is mild and part of APS.'],
  ['Antiphospholipid syndrome; treat with warfarin during pregnancy', 'Warfarin is teratogenic.'],
  ['A bleeding disorder from factor deficiency; treat with fresh frozen plasma', 'The aPTT does not correct with mixing, showing an inhibitor; she clots rather than bleeds.']
 ], a:0,
 k:'Antiphospholipid syndrome: thrombosis + pregnancy loss; lupus anticoagulant (↑aPTT, not corrected by mixing), anticardiolipin (false + VDRL), anti-β2GPI. Pregnancy: LMWH + aspirin; avoid warfarin.'
},
{
 id:'rs53', s:'Respiratory', d:'Microbiology',
 q:'A 45-year-old man from Wisconsin who works clearing land near a river has had cough, fever and weight loss for 2 months. He also has raised, crusted, warty skin lesions on his face and arm, and a painful lytic lesion in his tibia. Chest radiograph shows a mass-like consolidation. Biopsy of a skin lesion shows large yeasts (8–15 μm) with thick, double-contoured walls and single broad-based buds.',
 labs:[['White cells','12,400/μL'],['HIV','Negative'],['Urine antigen','Positive for a dimorphic fungus']],
 ask:'Which organism is most likely?',
 c:[
  ['Paracoccidioides brasiliensis', 'This forms "ship\'s wheel" multiple buds and occurs in Latin America.'],
  ['Cryptococcus neoformans', 'Cryptococcus has a thick capsule and narrow-based buds.'],
  ['Coccidioides immitis', 'Coccidioides forms spherules filled with endospores.'],
  ['Blastomyces dermatitidis', 'Correct. Blastomyces is found in soil near the Great Lakes and Mississippi and Ohio River basins. It causes pneumonia that can mimic cancer and spreads to skin (verrucous lesions), bone (lytic) and prostate. It forms large yeasts with broad-based budding and thick walls. Treat with itraconazole; amphotericin B for severe disease.'],
  ['Sporothrix schenckii', 'Sporothrix causes lymphocutaneous nodules after plant injuries.'],
  ['Histoplasma capsulatum', 'Histoplasma forms tiny yeasts inside macrophages.']
 ], a:3,
 k:'Blastomyces: Great Lakes/Ohio-Mississippi; pneumonia, verrucous skin lesions, lytic bone lesions, prostate; large yeast, thick wall, broad-based single bud. Itraconazole.'
},
{
 id:'rs54', s:'Respiratory', d:'Physiology',
 q:'A 70-year-old man with severe COPD is brought in with worsening shortness of breath. His baseline arterial blood gas shows chronic CO2 retention. Paramedics gave him high-flow oxygen by non-rebreather mask on the way. On arrival he is drowsy and hard to wake. His blood gases before and after oxygen are shown.',
 labs:[['Baseline pH','7.37'],['Baseline PaCO2','56 mm Hg'],['Baseline PaO2','52 mm Hg'],['Arrival pH','7.22'],['Arrival PaCO2','82 mm Hg'],['Arrival PaO2','180 mm Hg'],['Bicarbonate','33 mEq/L']],
 ask:'Which mechanism best explains his rising CO2 after high-flow oxygen?',
 c:[
  ['Metabolic alkalosis causing compensatory hypoventilation alone', 'His bicarbonate is chronic compensation; the change came after oxygen.'],
  ['High oxygen worsens V/Q mismatch by releasing hypoxic vasoconstriction, and the Haldane effect releases CO2 from hemoglobin, with some reduced hypoxic drive', 'Correct. In chronic CO2 retainers, central chemoreceptors adapt to high CO2 (CSF bicarbonate rises), so peripheral hypoxic drive matters more. High oxygen raises PaCO2 mainly by releasing hypoxic vasoconstriction (more blood to poorly ventilated areas, more dead space) and by the Haldane effect, with a smaller role for reduced respiratory drive. Target saturation 88–92% with controlled oxygen.'],
  ['Increased CO2 production from fever', 'He has no fever, and CO2 rose too quickly.'],
  ['Oxygen toxicity directly damaging the lungs within an hour', 'Oxygen toxicity takes much longer.'],
  ['Oxygen stimulating central chemoreceptors', 'Oxygen does not stimulate central chemoreceptors.'],
  ['Pulmonary embolism increasing dead space', 'No embolism is suggested; the change followed oxygen.']
 ], a:1,
 k:'Oxygen-induced hypercapnia in COPD: loss of hypoxic vasoconstriction (↑V/Q mismatch), Haldane effect, ± ↓hypoxic drive. Central chemoreceptors adapt to chronic CO2. Target SpO2 88–92%.'
},
{
 id:'rs55', s:'Respiratory', d:'Pathology',
 q:'A 29-year-old woman has worsening shortness of breath with exercise and fainted twice while climbing stairs. Her mother died of a similar illness at 40. Examination shows a loud second heart sound at the left upper sternal border, a right ventricular heave and swollen ankles. Echocardiogram shows a dilated right ventricle with normal left heart function. Right heart catheterization shows a mean pulmonary artery pressure of 52 mm Hg with normal wedge pressure.',
 labs:[['Pulmonary capillary wedge pressure','9 mm Hg'],['BNP','620 pg/mL'],['V/Q scan','No mismatched defects'],['HIV','Negative'],['Genetic test','BMPR2 mutation']],
 ask:'Which mechanism best explains her disease?',
 c:[
  ['Loss of BMPR2 signaling, which normally restrains smooth muscle growth, leading to proliferation and remodeling of small pulmonary arteries', 'Correct. Heritable pulmonary arterial hypertension is often due to BMPR2 loss-of-function (autosomal dominant, incomplete penetrance). Vascular smooth muscle and endothelial proliferation cause medial hypertrophy, intimal fibrosis and plexiform lesions, raising pulmonary vascular resistance and causing right heart failure (cor pulmonale). Treatments: endothelin receptor antagonists (bosentan), PDE-5 inhibitors (sildenafil), prostacyclin analogs.'],
  ['Left heart failure raising pulmonary venous pressure', 'Wedge pressure is normal.'],
  ['Hypoxic vasoconstriction from COPD', 'Nothing suggests COPD.'],
  ['A left-to-right shunt from an atrial septal defect', 'The echocardiogram shows no shunt.'],
  ['Chronic blood clots in the pulmonary arteries', 'The V/Q scan shows no defects.'],
  ['Collagen deposition in the alveolar walls', 'This describes interstitial lung disease.']
 ], a:0,
 k:'PAH: BMPR2 loss of function (heritable) → smooth muscle/endothelial proliferation, plexiform lesions, ↑PVR, right heart failure. Treat bosentan, sildenafil, prostacyclins.'
},
{
 id:'rs56', s:'Respiratory', d:'Histology',
 q:'A premature boy born at 28 weeks has grunting, nasal flaring and retractions minutes after birth. Chest radiograph shows a "ground-glass" appearance with air bronchograms. He dies despite treatment, and autopsy shows collapsed alveoli lined by pink membranes. Electron microscopy of lung tissue from normal term infants shows cuboidal cells containing stacked lamellar bodies.',
 labs:[['Arterial pH','7.18'],['PaO2','40 mm Hg on oxygen'],['PaCO2','62 mm Hg'],['Amniotic L/S ratio (prenatal)','1.2 (low)']],
 ask:'Which cells normally make the substance he lacked, and what is its function?',
 c:[
  ['Goblet cells, which secrete surfactant', 'Goblet cells make mucus in airways.'],
  ['Alveolar macrophages, which secrete surfactant', 'Macrophages clear debris.'],
  ['Club cells, which secrete surfactant and detoxify drugs', 'Club cells contribute some surfactant-like proteins but are not the main source.'],
  ['Ciliated columnar cells, which clear surfactant', 'These cells clear mucus.'],
  ['Type II pneumocytes, which secrete surfactant (mainly dipalmitoylphosphatidylcholine) that lowers alveolar surface tension and prevents collapse', 'Correct. Type II pneumocytes (cuboidal, lamellar bodies) make surfactant starting around 20 weeks, with mature levels by about 35 weeks. Surfactant lowers surface tension (most in small alveoli), preventing collapse (law of Laplace). They also regenerate type I cells. Neonatal respiratory distress syndrome: lecithin-sphingomyelin ratio <1.5. Maternal steroids before delivery speed maturation.'],
  ['Type I pneumocytes, which secrete mucus', 'Type I cells are thin and form the gas exchange surface.']
 ], a:4,
 k:'Type II pneumocytes: cuboidal, lamellar bodies, make surfactant (DPPC; ↓surface tension), regenerate type I cells. NRDS: surfactant deficiency; L/S ratio <1.5; maternal steroids.'
},
{
 id:'rs57', s:'Respiratory', d:'Microbiology',
 q:'A 32-year-old Filipino man who moved to Arizona 3 months ago has fever, dry cough, chest pain and tender red nodules on his shins after a dust storm. He then develops a headache and neck stiffness. Chest radiograph shows a patchy infiltrate with hilar adenopathy. Lung biopsy shows large spherules filled with small endospores.',
 labs:[['Eosinophils','12%'],['CSF white cells','320/μL (lymphocytes)'],['CSF glucose','30 mg/dL'],['CSF complement-fixing antibodies','Positive'],['HIV','Negative']],
 ask:'Which organism is most likely, and which treatment is appropriate for his meningitis?',
 c:[
  ['Histoplasma capsulatum; itraconazole', 'Histoplasma forms small intracellular yeasts.'],
  ['Aspergillus fumigatus; voriconazole', 'Aspergillus forms hyphae branching at acute angles.'],
  ['Coccidioides immitis; fluconazole (often lifelong for meningitis)', 'Correct. Coccidioides lives in the soil of the US Southwest and Mexico (San Joaquin Valley, Arizona) and is spread by dust (earthquakes, storms). It forms spherules with endospores in tissue. It causes pneumonia with erythema nodosum or arthralgias ("valley fever"), and disseminates more often in Filipino and African American people, pregnancy and immunosuppression, to skin, bone and meninges. Meningitis is treated with fluconazole.'],
  ['Blastomyces dermatitidis; itraconazole', 'Blastomyces forms broad-based buds.'],
  ['Mycobacterium tuberculosis; four-drug therapy', 'The biopsy shows spherules, not acid-fast bacilli.'],
  ['Cryptococcus neoformans; amphotericin B plus flucytosine', 'Cryptococcus has a capsule and narrow buds.']
 ], a:2,
 k:'Coccidioides: Southwest US dust, spherules with endospores; valley fever (pneumonia, erythema nodosum, arthralgia); dissemination in Filipino/African American, pregnant, immunosuppressed; meningitis → fluconazole.'
},
{
 id:'rs58', s:'Respiratory', d:'Physiology',
 q:'A 55-year-old man has slowly worsening shortness of breath and dry cough for 2 years. He has clubbing and fine crackles at both lung bases. CT shows reticular opacities and honeycombing at the lung bases and periphery. Pulmonary function tests are shown.',
 ex:[{t:'table',title:'Pulmonary function tests',head:['Test','Result','% predicted'],rows:[['FEV1','2.0 L','62%'],['FVC','2.3 L','56%'],['FEV1/FVC','0.87','High-normal'],['Total lung capacity','3.8 L','58%'],['DLCO','—','40%']]}],
 ask:'Which statement best explains his FEV1/FVC ratio?',
 c:[
  ['Weakness of breathing muscles explains the findings', 'Neuromuscular disease is extrinsic restriction with normal DLCO.'],
  ['Increased compliance makes expiration faster', 'Fibrosis lowers compliance.'],
  ['Airway obstruction lowers FEV1 more than FVC', 'That causes a low ratio, as in COPD.'],
  ['DLCO is high because the alveolar walls are thick', 'Thick walls lower DLCO.'],
  ['Hyperinflation raises TLC', 'TLC is reduced.'],
  ['Stiff lungs reduce all volumes, while increased elastic recoil and radial traction keep the airways open, so FEV1 falls proportionally less than FVC', 'Correct. Restrictive lung disease (idiopathic pulmonary fibrosis here) lowers TLC, FVC and FEV1. Because FEV1 falls less than FVC, the ratio is normal or high (>80%). Intrinsic (parenchymal) restriction has low DLCO from thickened alveolar walls; extrinsic restriction (obesity, neuromuscular disease, chest wall) has normal DLCO.']
 ], a:5,
 k:'Restrictive disease: ↓TLC, ↓FVC, ↓FEV1, FEV1/FVC normal or ↑ (>80%). Intrinsic (fibrosis): ↓DLCO. Extrinsic (obesity, neuromuscular, chest wall): normal DLCO.'
},
{
 id:'rs59', s:'Respiratory', d:'Pathology',
 q:'A 66-year-old man with alcohol use disorder dies of pneumonia 4 days after symptoms began. He had fever, rigors, cough with rust-colored sputum and pleuritic chest pain. Chest radiograph showed consolidation of the entire right lower lobe. At autopsy, the right lower lobe is firm, dry and gray-brown, and microscopy shows alveoli packed with fibrin and disintegrating neutrophils, with few red cells.',
 ask:'Which stage of lobar pneumonia is described at autopsy?',
 c:[
  ['Congestion', 'Congestion shows engorged vessels and edema without dense exudate.'],
  ['Gray hepatization', 'Correct. Lobar pneumonia (most often Streptococcus pneumoniae) goes through stages: congestion (days 1–2; vascular engorgement, edema, bacteria), red hepatization (days 3–4; red cells, neutrophils and fibrin fill alveoli; liver-like red lung), gray hepatization (days 5–7; red cells break down, leaving fibrin and neutrophils; gray-brown and dry), and resolution (enzymes digest exudate, macrophages clear it).'],
  ['Red hepatization', 'Red hepatization shows many intact red cells.'],
  ['Organization with fibrosis', 'This occurs if resolution fails.'],
  ['Abscess formation', 'An abscess is a cavity with necrotic debris and pus.'],
  ['Resolution', 'Resolution shows clearing of exudate by macrophages.']
 ], a:1,
 k:'Lobar pneumonia stages: congestion (edema, bacteria) → red hepatization (RBCs, neutrophils, fibrin) → gray hepatization (RBC breakdown, fibrin + neutrophils) → resolution.'
},
{
 id:'rs60', s:'Respiratory', d:'Pharmacology',
 q:'A 34-year-old woman has asthma and nasal polyps. Whenever she takes aspirin or ibuprofen, she develops wheezing, nasal congestion and facial flushing within an hour. Her physician adds an oral drug that blocks the receptor for cysteinyl leukotrienes (LTC4, LTD4, LTE4), and her asthma improves.',
 labs:[['Eosinophils','9%'],['Total IgE','Mildly high'],['FEV1','72% predicted']],
 ask:'Which mechanism explains why NSAIDs worsen her asthma, and why this drug helps?',
 c:[
  ['NSAIDs increase prostaglandin E2; montelukast blocks PGE2', 'NSAIDs lower PGE2.'],
  ['NSAIDs cause IgE-mediated mast cell release; montelukast blocks histamine', 'This is not IgE-mediated, and montelukast does not block histamine.'],
  ['Blocking cyclooxygenase shifts arachidonic acid toward the lipoxygenase pathway, producing more leukotrienes; montelukast blocks their receptor', 'Correct. Aspirin-exacerbated respiratory disease (Samter triad: asthma, nasal polyps, NSAID sensitivity): COX-1 inhibition lowers protective PGE2 and diverts arachidonic acid to 5-lipoxygenase, raising cysteinyl leukotrienes, which cause bronchoconstriction, mucus and swelling. Montelukast and zafirlukast block the CysLT1 receptor; zileuton inhibits 5-lipoxygenase.'],
  ['NSAIDs inhibit 5-lipoxygenase; montelukast restores it', 'NSAIDs inhibit COX, not lipoxygenase.'],
  ['NSAIDs block beta-2 receptors; montelukast stimulates them', 'Neither drug acts on beta receptors.'],
  ['NSAIDs increase IgE production; montelukast blocks IgE', 'Omalizumab, not montelukast, targets IgE.']
 ], a:2,
 k:'Aspirin-exacerbated respiratory disease: COX inhibition shunts arachidonic acid to 5-LOX → ↑cysteinyl leukotrienes. Montelukast/zafirlukast block CysLT1; zileuton blocks 5-LOX.'
},
{
 id:'rs61', s:'Respiratory', d:'Physiology',
 q:'A 48-year-old man had a tracheostomy 6 months ago after a long ICU stay. He now has noisy breathing (stridor) on both breathing in and out, and shortness of breath with exertion. His flow-volume loop is flattened on both the inspiratory and expiratory limbs, with a box-like shape. Bronchoscopy shows a narrowing in the trachea at the old tracheostomy site.',
 ex:[{t:'line',title:'Flow-volume loop',x:{label:'Volume (L from TLC)',min:0,max:5,step:1},y:{label:'Flow (L/s)',min:-6,max:8,step:2},series:[{name:'Normal',dash:true,pts:[[0,0],[0.3,8],[1,6.5],[2,4.5],[3,2.5],[4,0.5],[4.5,0],[4,-4],[2.5,-5],[1,-4],[0,0]]},{name:'Patient',pts:[[0,0],[0.3,2.5],[1,2.5],[2,2.5],[3,2.3],[4,0.5],[4.5,0],[4,-2.5],[2.5,-2.5],[1,-2.5],[0,0]]}]}],
 ask:'Which abnormality is shown?',
 c:[
  ['Normal loop', 'Both limbs are clearly flattened.'],
  ['Variable extrathoracic obstruction', 'This flattens only the inspiratory limb.'],
  ['Restrictive lung disease', 'Restriction shows a narrow loop with reduced volumes but normal shape.'],
  ['Fixed upper airway obstruction, which limits flow equally in inspiration and expiration', 'Correct. A fixed obstruction (tracheal stenosis, goiter compressing the trachea) flattens both limbs because the narrowing does not change with breathing. A variable extrathoracic obstruction (vocal cord paralysis) flattens the inspiratory limb; a variable intrathoracic obstruction (tracheomalacia, tumor in the lower trachea) flattens the expiratory limb. COPD gives a scooped expiratory limb.'],
  ['COPD', 'COPD causes a concave (scooped) expiratory limb with large volumes.'],
  ['Variable intrathoracic obstruction', 'This flattens only the expiratory limb.']
 ], a:3,
 k:'Flow-volume loops: fixed upper airway obstruction → both limbs flattened; variable extrathoracic → inspiratory flattened; variable intrathoracic → expiratory flattened; COPD → scooped expiratory; restriction → narrow loop.'
},
{
 id:'sk34', s:'Skin', d:'Pharmacology',
 q:'A 35-year-old woman has chronic eczema. For thick plaques on her elbows and knees, her dermatologist prescribes a strong topical corticosteroid ointment. For a patch on her eyelids, a mild cream is prescribed instead. After months of using the strong ointment on her face against advice, she develops thin, shiny skin with visible small blood vessels and stretch marks on her cheeks.',
 ask:'Which statement best explains choosing a mild steroid for the face?',
 c:[
  ['Thin skin of the face, eyelids and skin folds absorbs steroids more, raising the risk of atrophy, telangiectasia, striae and perioral dermatitis', 'Correct. Topical corticosteroids range from low potency (hydrocortisone) to super-high (clobetasol). Absorption is greater in thin skin (face, eyelids, genitals, folds), with occlusion and in infants, so low-potency agents are used there. Side effects: skin atrophy, striae, telangiectasia, acne/rosacea, perioral dermatitis, glaucoma/cataract near eyes, and HPA suppression with heavy use. Ointments penetrate better than creams.'],
  ['Creams penetrate better than ointments', 'Ointments generally penetrate better.'],
  ['The face absorbs less steroid, so a mild one is enough', 'The face absorbs more.'],
  ['Mild steroids work faster on the face', 'Potency is chosen for safety.'],
  ['Strong steroids cause hyperpigmentation only', 'They cause atrophy and telangiectasias.'],
  ['Strong steroids cannot be absorbed through the skin', 'They can be absorbed and cause systemic effects.']
 ], a:0,
 k:'Topical steroids: low potency for face, eyelids, folds, infants (higher absorption); high potency for thick skin. Adverse: atrophy, striae, telangiectasia, perioral dermatitis, HPA suppression.'
},
{
 id:'sk35', s:'Skin', d:'Pathology',
 q:'A 45-year-old fair-skinned woman has had redness of her cheeks, nose and chin for several years that worsens with hot drinks, spicy food, alcohol, sun and stress. She now has small red bumps and pustules on her cheeks but no blackheads. Visible small blood vessels are present across her nose. Her eyes often feel gritty. Her brother has a bulbous, thickened nose.',
 ask:'Which diagnosis is most likely?',
 c:[
  ['Carcinoid syndrome', 'Carcinoid causes episodic flushing with diarrhea and wheezing.'],
  ['Systemic lupus erythematosus malar rash', 'The malar rash spares the nasolabial folds and lacks pustules.'],
  ['Perioral dermatitis', 'This occurs around the mouth, often after topical steroids.'],
  ['Seborrheic dermatitis', 'This causes greasy scaling in the nasolabial folds and scalp.'],
  ['Rosacea', 'Correct. Rosacea is a chronic inflammatory condition of central facial skin in adults (often fair-skinned): flushing triggered by heat, alcohol, spicy food and sun; persistent redness; telangiectasias; papules and pustules without comedones; ocular symptoms; and rhinophyma (thickened nose) in men. Treatment: trigger avoidance, topical metronidazole or ivermectin, oral doxycycline.'],
  ['Acne vulgaris', 'Acne has comedones and usually starts in adolescence.']
 ], a:4,
 k:'Rosacea: central facial flushing (heat, alcohol, spicy food, sun), erythema, telangiectasia, papules/pustules without comedones, ocular symptoms, rhinophyma. Treat metronidazole, ivermectin, doxycycline.'
},
{
 id:'sk36', s:'Skin', d:'Physiology',
 q:'Three patients are treated in a burn unit. Patient 1 has a red, painful sunburn without blisters. Patient 2 has blisters with a moist, red, very painful base that blanches with pressure after a hot water scald. Patient 3 has a white, leathery, dry area after a house fire that is not painful to pinprick and does not blanch.',
 ask:'Which statement correctly describes the depth of patient 3\'s burn and its healing?',
 c:[
  ['Superficial partial-thickness burn that heals from hair follicles', 'This describes patient 2.'],
  ['Partial-thickness burn that is very painful', 'Patient 3 has no pain because nerves are destroyed.'],
  ['Deep burn involving muscle and bone', 'This is a fourth-degree burn.'],
  ['Superficial burn of the epidermis that heals without scarring', 'This describes patient 1.'],
  ['First-degree burn that needs only moisturizer', 'This is a severe burn.'],
  ['Full-thickness burn through the epidermis and dermis, destroying nerve endings and skin appendages; it needs grafting', 'Correct. Superficial (first degree): epidermis only, red and painful, heals in days. Superficial partial-thickness (second degree): into papillary dermis, blisters, very painful, blanches, heals from appendages. Deep partial-thickness: reticular dermis, less painful, may need grafting. Full-thickness (third degree): through dermis, white/leathery, painless (nerves destroyed), needs grafting. Fourth degree involves muscle or bone.']
 ], a:5,
 k:'Burns: superficial (epidermis, red, painful), superficial partial (papillary dermis, blisters, very painful, blanches), deep partial (reticular dermis), full thickness (white/leathery, painless, graft), 4th degree (muscle/bone).'
},
{
 id:'sk37', s:'Skin', d:'Pathology',
 q:'A 16-year-old boy has had pimples on his face, chest and back for 2 years. Examination shows open and closed comedones, inflamed red papules and pustules, and a few deep nodules on his cheeks. He has tried over-the-counter benzoyl peroxide with little benefit. His dermatologist explains that four processes cause acne and chooses therapy to target them.',
 ask:'Which set of processes best describes acne pathogenesis?',
 c:[
  ['Allergic reaction to food', 'Food allergy does not cause acne.'],
  ['Autoimmune destruction of sebaceous glands', 'Sebaceous glands are overactive, not destroyed.'],
  ['Fungal overgrowth from Malassezia only', 'Malassezia causes folliculitis and seborrheic dermatitis.'],
  ['Androgen-driven sebum production, abnormal keratinization blocking the follicle, Cutibacterium acnes growth and inflammation', 'Correct. Acne arises in the pilosebaceous unit: androgens increase sebum, follicular hyperkeratinization creates comedones, C acnes multiplies in the blocked follicle, and inflammation produces papules, pustules and nodules. Treatments target these: retinoids (keratinization), benzoyl peroxide and antibiotics (bacteria), hormonal therapy (androgen), and isotretinoin for severe nodular acne (all four; teratogenic).'],
  ['Viral infection of hair follicles', 'Acne is not viral.'],
  ['Deficiency of androgens', 'Androgens increase sebum and acne.']
 ], a:3,
 k:'Acne: ↑sebum (androgens), follicular hyperkeratinization (comedones), C acnes, inflammation. Treat retinoids, benzoyl peroxide, antibiotics, hormonal therapy; isotretinoin for severe (teratogenic).'
},
{
 id:'sk38', s:'Skin', d:'Microbiology',
 q:'A 2-year-old unvaccinated girl has had fever, cough, runny nose and red, watery eyes for 3 days. Today, a red blotchy rash started at her hairline and is spreading downward to her trunk. On day 2, small white spots on a red base were seen on the inside of her cheeks. Her older brother, also unvaccinated, recently returned from a trip abroad.',
 labs:[['White cells','4,200/μL'],['Serum IgM (paramyxovirus)','Positive']],
 ask:'Which supplement is recommended to reduce complications, and which complication is a leading cause of death?',
 c:[
  ['Zinc; diarrhea only', 'Zinc helps in diarrheal disease but is not the measles recommendation.'],
  ['Vitamin D; encephalitis', 'Vitamin D is not recommended.'],
  ['Iron; anemia', 'Iron is not recommended for measles.'],
  ['Vitamin A; Reye syndrome', 'Reye syndrome follows aspirin use with influenza or varicella.'],
  ['Vitamin A; pneumonia', 'Correct. Measles (rubeola, paramyxovirus) causes the 3 Cs (cough, coryza, conjunctivitis), Koplik spots (white spots on buccal mucosa) and a rash that spreads from the head down. Pneumonia is the most common cause of death. Other complications: encephalitis, and subacute sclerosing panencephalitis years later. Vitamin A reduces severity and death. Measles also causes "immune amnesia" (loss of memory B and T cells).'],
  ['Vitamin C; myocarditis', 'Myocarditis is not the main cause of death.']
 ], a:4,
 k:'Measles: cough, coryza, conjunctivitis, Koplik spots, cephalocaudal rash; pneumonia (main cause of death), encephalitis, SSPE; vitamin A reduces mortality; immune amnesia.'
}
);
